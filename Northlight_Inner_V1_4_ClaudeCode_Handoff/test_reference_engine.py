import unittest,json
from fractions import Fraction
from reference_engine import *
class Nav(unittest.TestCase):
 def test_default(self):
  s=start_gull();self.assertEqual(options(s),['PROCEED','WAIT20']);s=commit(s,'p','PROCEED');self.assertEqual(s['exitMinute'],BASE_EXIT);s=onward(s,'o');self.assertEqual(s['viewMinute'],absmin(24,1065));self.assertTrue(cape_view(s));self.assertEqual(remaining_hours(s,MEASURE),60)
 def test_wait_once(self):
  s=commit(start_gull(),'w1','WAIT20');self.assertEqual(s['minute'],absmin(24,1000));self.assertFalse(s['evidence'][-1]['materialChange']);self.assertEqual(commit(s,'w1','WAIT20'),s);self.assertEqual(commit(s,'p','PROCEED')['exitMinute'],absmin(24,1040))
 def test_two_waits(self):
  s=commit(commit(start_gull(),'w1','WAIT20'),'w2','WAIT20');self.assertEqual(options(s),['PROCEED','HOLD_OVERNIGHT']);self.assertEqual(onward(commit(s,'p','PROCEED'),'o')['viewMinute'],absmin(24,1105))
 def test_b_recovery(self):
  s=start_gull('B_TEMPORARY');self.assertNotIn('PROCEED',options(s));s=commit(s,'w1','WAIT20');self.assertNotIn('PROCEED',options(s));s=commit(s,'w2','WAIT20');self.assertTrue(s['evidence'][-1]['materialChange']);self.assertEqual(remaining_hours(commit(s,'p','PROCEED'),MEASURE),Fraction(182,3))
 def test_c_recovery(self):
  s=start_gull('C_RECOVER_NEXT_DAY');s=commit(commit(s,'w1','WAIT20'),'w2','WAIT20');self.assertEqual(options(s),['HOLD_OVERNIGHT']);s=review(commit(s,'h','HOLD_OVERNIGHT'),'r');self.assertEqual(s['minute'],REVIEW25);s=commit(s,'p','PROCEED');self.assertEqual(s['exitMinute'],absmin(25,490));self.assertEqual(remaining_hours(s,MEASURE),Fraction(451,6));self.assertFalse(cape_view(onward(s,'o')))
 def test_c_persist(self):
  s=start_gull('C_PERSIST_NEXT_DAY',absmin(24,1020));s=review(commit(s,'h','HOLD_OVERNIGHT'),'r');self.assertEqual(options(s),['HOLD_DAY25']);s=commit(s,'h2','HOLD_DAY25');self.assertEqual(s['nextReview'],REVIEW26);self.assertIsNone(remaining_hours(s,MEASURE));self.assertEqual(s['node'],'H0_HOLDING')
 def test_a_voluntary_hold(self):
  s=start_gull(t=absmin(24,1020));s=review(commit(s,'h','HOLD_OVERNIGHT'),'r');self.assertEqual(commit(s,'p','PROCEED')['exitMinute']-BASE_EXIT,910)
 def test_late_arrival(self):
  s=start_gull('B_TEMPORARY',absmin(24,1001));self.assertEqual(options(s),['HOLD_OVERNIGHT']);self.assertEqual(len(s['evidence']),1);self.assertEqual(s['evidence'][0]['observedAt'],absmin(24,1001));self.assertNotEqual(s['evidence'][0]['observedAt'],s['evidence'][0]['authoredAt'])
 def test_guard(self):
  s=start_gull();self.assertNotIn('PROCEED',options(s,propulsion=False));self.assertRaises(InvalidAction,commit,s,'p','PROCEED',crew=False)
 def test_serialization(self):
  s=commit(start_gull(),'w','WAIT20');self.assertEqual(s,json.loads(json.dumps(s)));self.assertEqual(commit(s,'w','WAIT20'),s)
 def test_photo(self):
  s={'film':1,'photos':[]};n=capture(s,'P',view=True);self.assertEqual(n,{'film':0,'photos':['P']});self.assertEqual(capture(n,'P',view=True),n);self.assertRaises(InvalidAction,capture,n,'P2',view=True);self.assertRaises(InvalidAction,capture,s,'P2',view=False)
class Water(unittest.TestCase):
 def test_examples(self):
  for h,a,b,k in [(60,200,260,2),(68,128,188,2),(72,92,152,1),(80,20,80,0),(96,-124,-64,0)]:
   p=plans(800,h);self.assertEqual((p['normal'],p['wider'],len(p['feasible'])),(a,b,k))
 def test_route_link(self):
  s=commit(commit(commit(start_gull('B_TEMPORARY'),'w1','WAIT20'),'w2','WAIT20'),'p','PROCEED');self.assertEqual(plans(800,remaining_hours(s,MEASURE))['normal'],194)
 def test_recovered_water(self):
  s=commit(review(commit(start_gull('C_RECOVER_NEXT_DAY',absmin(24,1020)),'h','HOLD_OVERNIGHT'),'r'),'p','PROCEED');p=plans(800,remaining_hours(s,MEASURE));self.assertEqual(p['feasible'],['WIDER_MARGIN']);self.assertEqual(p['wider'],Fraction(247,2))
 def test_unknown(self):self.assertEqual(plans(800,None)['state'],'ASSIGNED_DATA_INSUFFICIENT');self.assertEqual(plans(800,60,assigned=False)['state'],'UNASSIGNED')
 def test_no_batch(self):self.assertEqual(plans(740,60,pending=False)['feasible'],['NORMAL']);self.assertIsNone(plans(800,60,deferrable=False)['wider']);self.assertIsNone(plans(800,60,within=False)['wider'])
 def test_threshold(self):self.assertEqual(plans(800,Fraction(620,9))['normal'],120);self.assertEqual(plans(800,Fraction(620,9)+Fraction(1,60))['feasible'],['WIDER_MARGIN'])
 def test_confirmation(self):
  p=plans(800,60);self.assertEqual(confirm_plan(p,'NORMAL',1,1)['actualWaterDebitL'],0);self.assertRaises(InvalidAction,confirm_plan,p,'NORMAL',1,2);self.assertRaises(InvalidAction,confirm_plan,plans(800,96),'NORMAL',1,1)
 def test_ledger(self):
  s=start_water();n=accrue_water(s,MEASURE+40,'40');self.assertEqual(n['stockL'],794);self.assertEqual(accrue_water(n,MEASURE+40,'40'),n);n=clean(n,'clean',actual_work_completed=True);self.assertEqual(n['stockL'],734);self.assertEqual(clean(n,'clean',actual_work_completed=True),n)
 def test_review(self):self.assertEqual(review_flags(signed_eta=1000,new_eta=1360,predicted_now=800,measured_now=750,projected_reserve=119,material_change=True),['ETA_LATER_6H','SAME_TIME_SHORTFALL_50L','BELOW_TARGET','MATERIAL_CHANGE'])
class Shared(unittest.TestCase):
 def test_lock(self):self.assertEqual([mandatory(a,b) for a,b in [(True,True),(True,False),(False,True),(False,False)]],['FREE','LOCKED_SINGLE','LOCKED_SINGLE','LOCKED_DUAL_CHOOSE'])
 def test_opening(self):
  states=set()
  for h2,known in [(False,False),(False,True),(True,True)]:
   for s1,s2 in [(False,False),(True,False),(True,True)]:states.add(repair_opening(h2,known,s1,s2))
  self.assertEqual(len(states),6);self.assertRaises(InvalidAction,repair_opening,False,False,False,True)
 def test_overdue(self):
  n=due_handoff('HOLD2',['SEA_CHEST'],{});self.assertEqual(n['lostPrepWindow']['lostWindowMinutes'],60);self.assertEqual(n,due_handoff('HOLD2',['SEA_CHEST'],n));self.assertNotIn('lostPrepWindow',due_handoff(None,['HOLD2'],{}))
 def test_board(self):
  self.assertEqual(board(['C','D'],['24-O1','24-O3','24-O4','24-O2'],4),['C','D','24-O1','24-O3','24-O4']);self.assertEqual(board(['C','D'],['24-O1'],1),['C','D']);self.assertEqual(len(board(list('abcdefg'),['24-O1'],4)),7)
 def test_radio(self):
  r=radio_at(absmin(25,540),['E25-LOCAL-01','E25-LOCAL-02','E25-ALIAS']);self.assertFalse(r['updateReceived']);self.assertEqual(r['activeIds'],['E25-LOCAL-01']);r=radio_at(absmin(25,990),['E25-LOCAL-01','E25-LOCAL-02','E25-ALIAS']);self.assertEqual(r['activeIds'],['E25-LOCAL-02']);self.assertTrue(r['aliasVerified']);self.assertFalse(radio_at(absmin(25,1020),['E25-LOCAL-02'])['activeIds'])
if __name__=='__main__':unittest.main(verbosity=2)
