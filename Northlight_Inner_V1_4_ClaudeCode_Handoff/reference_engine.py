"""Pure executable reference for V1.4 additions. Not the actual game's engine.
All state is serializable; mutations return copies. UI never calls transitions on render.
"""
from pathlib import Path
from fractions import Fraction
from copy import deepcopy
import json
P=Path(__file__).parent
C=json.loads((P/'INNER_V1_4_RUNTIME_CONFIG.json').read_text());G=C['gull'];W=C['water'];T=json.loads((P/'task_windows.json').read_text())
def absmin(day,minute): return day*1440+minute
BASE_EXIT=absmin(24,1020); REVIEW25=absmin(25,450); REVIEW26=absmin(26,450); MEASURE=absmin(25,960)
class InvalidAction(ValueError): pass

def fact_at(sc,t):
    found=[f for f in G['scenarios'][sc] if absmin(f['day'],f['minute'])<=t]
    return found[-1] if found else None

def start_gull(sc='A_NORMAL',t=absmin(24,980)):
    if sc not in G['scenarios'] or t<absmin(24,980): raise InvalidAction('invalid entry')
    s=dict(configId=C['id'],scenario=sc,minute=t,node='H0_HOLDING',waitCount=0,phase='H0_REVIEW',evidence=[],committed=[],exitMinute=None,viewMinute=None,arrivalForecast=None,nextReview=None,events=[])
    return observe(s)

def observe(s):
    s=deepcopy(s);f=fact_at(s['scenario'],s['minute'])
    if s['node']=='H0_HOLDING' and f and f['evidenceId'] not in [r['id'] for r in s['evidence']]:
        s['evidence'].append({'id':f['evidenceId'],'observedAt':s['minute'],'authoredAt':absmin(f['day'],f['minute']),'node':s['node'],'source':f['source'],'observations':f['observations'],'unknowns':f['unknowns'],'materialChange':f['materialChange']})
    return s

def options(s,*,position=True,propulsion=True,crew=True,holding=True):
    if s['node']!='H0_HOLDING' or s['phase']!='H0_REVIEW':return []
    f=fact_at(s['scenario'],s['minute']);day,m=divmod(s['minute'],1440);opts=[]
    if f and f['mainAvailable'] and position and propulsion and crew and holding:opts.append('PROCEED')
    can=day==24 and s['waitCount']<G['maxActiveWaitRoundsDay24'] and m+G['waitStepMinutes']<=G['activeWaitEndMinuteDay24']
    if can and holding:opts.append('WAIT20')
    if not can and holding and day==24:opts.append('HOLD_OVERNIGHT')
    if holding and day==25:opts.append('HOLD_DAY25')
    return opts

def commit(s,key,action,**guards):
    if key in s['committed']: return deepcopy(s)
    if action not in options(s,**guards):raise InvalidAction(action)
    n=deepcopy(s);start=n['minute'];n['committed'].append(key)
    if action=='WAIT20':
        n['minute']+=G['waitStepMinutes'];n['waitCount']+=1;n=observe(n)
    elif action=='HOLD_OVERNIGHT' or action=='HOLD_DAY25':
        n['phase']='HELD';n['nextReview']=REVIEW25 if action=='HOLD_OVERNIGHT' else REVIEW26
        # Do not skip remaining day/night scenes; review transition advances to next review.
    elif action=='PROCEED':
        e=start+G['holdingToEntranceMinutes'];x=e+G['mainTransitMinutes']
        if not all(fact_at(n['scenario'],v)['mainAvailable'] for v in (e,x)):raise InvalidAction('unsupported mid-leg change')
        n['events'] += [{'kind':'APPROACH','start':start,'end':e,'to':'E0_ENTRANCE'},{'kind':'TRANSIT','start':e,'end':x,'to':'X0_EXIT'}]
        n.update(minute=x,node='X0_EXIT',exitMinute=x,phase='TRANSITED',arrivalForecast=x+W['baselineForecast']['remainingTravelAtExitMinutes'],nextReview=None)
    if action!='PROCEED':n['events'].append({'kind':action,'start':start,'end':n['minute'],'to':n['node']})
    return n

def review(s,key):
    if key in s['committed']:return deepcopy(s)
    if s['phase']!='HELD' or s['nextReview']!=REVIEW25:raise InvalidAction('review not due within D24–25')
    n=deepcopy(s);old=n['minute'];n.update(minute=max(old,n['nextReview']),phase='H0_REVIEW',nextReview=None);n['committed'].append(key);n['events'].append({'kind':'HELD_TO_REVIEW','start':old,'end':n['minute'],'to':n['node']});return observe(n)

def onward(s,key):
    if key in s['committed']:return deepcopy(s)
    if s['node']!='X0_EXIT':raise InvalidAction('not at exit')
    n=deepcopy(s);old=n['minute'];n['minute']=max(old,n['exitMinute']+G['exitToViewMinutes']);n.update(node='W0_CAPE_VIEW',viewMinute=n['minute']);n['committed'].append(key);n['events'].append({'kind':'ONWARD','start':old,'end':n['minute'],'to':n['node']});return n

def cape_view(s,*,explore=True):return bool(explore and s['node']=='W0_CAPE_VIEW' and s['viewMinute'] is not None and s['viewMinute']//1440==24 and G['viewAvailable'][s['scenario']])
def capture(state,photo,*,view,camera=True):
    n=deepcopy(state)
    if photo in n['photos']:return n
    if not view or not camera or n['film']<=0:raise InvalidAction('capture unavailable')
    n['film']-=1;n['photos'].append(photo);return n

def remaining_hours(s,t):
    return None if s['arrivalForecast'] is None else Fraction(max(0,s['arrivalForecast']-t),60)

def plans(v,h,*,assigned=True,pending=True,deferrable=True,within=True,verified=True):
    if not assigned:return dict(state='UNASSIGNED',feasible=[])
    if not verified or v is None or h is None:return dict(state='ASSIGNED_DATA_INSUFFICIENT',feasible=[])
    if v<0 or h<0:raise InvalidAction('invalid inputs')
    ongoing=Fraction(W['ongoingUseLPerDay'])*Fraction(h)/24;c=W['oneOffCleaning']['estimatedUseL'] if pending and within else 0
    normal=Fraction(v)-ongoing-c;wider=Fraction(v)-ongoing if c and deferrable else None
    valid=[k for k,r in [('NORMAL',normal),('WIDER_MARGIN',wider)] if r is not None and r>=W['minimumArrivalReserveL']]
    return dict(state=['VERIFIED_NO_FEASIBLE_PLAN','VERIFIED_SINGLE_PLAN','VERIFIED_TWO_PLANS'][len(valid)],feasible=valid,normal=normal,wider=wider)

def confirm_plan(p,mode,version,current_version):
    if version!=current_version or mode not in p['feasible']:raise InvalidAction('invalid/stale plan')
    return {'state':'RESOLVED','mode':mode,'version':version,'batchDeferred':mode=='WIDER_MARGIN','actualWaterDebitL':0}

def start_water(v=800,t=MEASURE):return {'stockL':float(v),'minute':t,'cleaned':False,'committed':[]}
def accrue_water(s,t,key):
    n=deepcopy(s)
    if key in n['committed']:return n
    if t<n['minute']:raise InvalidAction('clock reversal')
    n['stockL']=max(0,n['stockL']-float(Fraction(t-n['minute'],60)*9));n['minute']=t;n['committed'].append(key);return n

def clean(s,key,*,actual_work_completed):
    n=deepcopy(s)
    if n['cleaned'] or key in n['committed']:return n
    if not actual_work_completed or n['stockL']<60:raise InvalidAction('not actually completed or insufficient stock')
    n['stockL']-=60;n['cleaned']=True;n['committed'].append(key);return n

def review_flags(*,signed_eta,new_eta,predicted_now,measured_now,projected_reserve,material_change=False):
    f=[]
    if signed_eta is not None and new_eta is not None and new_eta-signed_eta>=360:f.append('ETA_LATER_6H')
    if predicted_now is not None and measured_now is not None and predicted_now-measured_now>=50:f.append('SAME_TIME_SHORTFALL_50L')
    if projected_reserve is not None and projected_reserve<120:f.append('BELOW_TARGET')
    if material_change or signed_eta is not None and new_eta is None:f.append('MATERIAL_CHANGE')
    return f

def mandatory(h2,sc):return 'FREE' if h2 and sc else 'LOCKED_DUAL_CHOOSE' if not h2 and not sc else 'LOCKED_SINGLE'
def repair_opening(h2_repaired,h2_known,s1,s2):
    if s2 and not s1 or h2_repaired and not h2_known:raise InvalidAction('invalid stage history')
    if h2_repaired and s2:return 'BOTH_RESOLVED'
    if not h2_repaired and not s2:return 'BOTH_OPEN'
    if not h2_repaired:return 'HOLD_ONLY_KNOWN' if h2_known else 'HOLD_ONLY_UNKNOWN'
    return 'SEA_ONLY_PARTIAL' if s1 else 'SEA_ONLY_NOT_STARTED'
def due_handoff(dual_selected,unresolved,existing):
    n=deepcopy(existing);n['overdueQueue']=sorted(set(n.get('overdueQueue',[]))|set(unresolved))
    other={'HOLD2':'SEA_CHEST','SEA_CHEST':'HOLD2'}.get(dual_selected)
    if other in unresolved and not n.get('lostPrepWindow'):
        n['lostPrepWindow']={'id':'SS_D26_LOST_PREP_WINDOW','deferredCore':other,'lostWindowMinutes':60,'receivingPrepOutstanding':True,'actualDelayApplied':False}
    return n

def board(fixed,eligible,free_count,needs_six=False):
    out=list(dict.fromkeys(fixed));target=6 if needs_six else 5
    if free_count>=2:
        for id in T['priority']:
            if len(out)>=target:break
            if id in eligible and id not in out:out.append(id)
    return out

def radio_at(t,received):
    rows=[x for x in C['localRadio']['records'] if x['id'] in received and absmin(x['day'],x['minute'])<=t]
    active=[x for x in rows if 'endMinute' in x and t<absmin(x['day'],x['endMinute']) and not any(y.get('supersedes')==x['id'] for y in rows)]
    return {'archivedIds':[x['id'] for x in rows],'activeIds':[x['id'] for x in active],'aliasVerified':'E25-ALIAS' in [x['id'] for x in rows],'updateReceived':'E25-LOCAL-02' in [x['id'] for x in rows]}
