import unittest,json,re,hashlib,xml.etree.ElementTree as ET
from pathlib import Path
P=Path(__file__).parent;pre='Northlight_SherrardSound_D24_D25_'; cat=json.loads((P/(pre+'Bilingual_Strings.json')).read_text());outer_path=P/cat['alignedOuterCatalog'];outer=json.loads(outer_path.read_text());cfg=json.loads((P/'INNER_V1_4_RUNTIME_CONFIG.json').read_text());rows=cat['strings'];ids={r['id'] for r in rows};refs={r['id'] for r in cat['reusedOuterStringIds']};texts={l:(P/(pre+f'Full_Player_Script_{l}.md')).read_text() for l in ['CN','EN']};ph=lambda s:sorted(set(re.findall(r'\{\{(\w+)\}\}',s)))
class Structure(unittest.TestCase):
 def test_unique(self):self.assertEqual(len(ids),len(rows));self.assertEqual(len(refs),len(cat['reusedOuterStringIds']));self.assertFalse(ids&refs);self.assertEqual((len(ids),len(refs)),(cat['newInnerStringCount'],cat['reusedOuterStringCount']))
 def test_outer_byte_identical(self):self.assertEqual(outer_path.read_bytes(),(P/'outer_v3_3'/outer_path.name).read_bytes());self.assertTrue(refs<={r['id'] for r in outer['strings']})
 def test_nonempty_and_placeholders(self):
  for r in rows:self.assertTrue(r['zh'].strip() and r['en'].strip(),r['id']);self.assertEqual(ph(r['zh']),ph(r['en']),r['id']);self.assertEqual(ph(r['zh']),r['placeholders'],r['id'])
 def test_script_id_coverage(self):
  for l,t in texts.items():self.assertEqual(set(re.findall(r'`\[(NL_[A-Z0-9_]+)\]`',t)),ids|(refs-{'NL_D23_BRIDGE_H2_CHALK_001'}),l)
 def test_scenes(self):
  manifest=json.loads((P/'scene_manifest.json').read_text());expected=[r['id'] for r in manifest['scenes']];self.assertEqual(len(expected),19)
  for t in texts.values():self.assertEqual(re.findall(r'^### `(SS-D\d+-\d+)`',t,re.M),expected)
 def test_modified_strings_match(self):
  ch=json.loads((P/'changed_strings_v14.json').read_text());d={r['id']:r for r in rows}
  for i in ch:
   for l,k in [('CN','zh'),('EN','en')]:self.assertIn(d[i][k],texts[l],i)
 def test_no_dev_leak(self):
  for r in rows:
   for k in ('zh','en'):self.assertNotRegex(r[k],r'仅开发注释|DEV NOTE ONLY|NL_(?:SS_)?D(?:23|24|25)_[A-Z0-9_]+')
 def test_facts(self):
  for sc,items in cfg['gull']['scenarios'].items():
   self.assertEqual(len({f['evidenceId'] for f in items}),len(items));self.assertEqual(sorted((f['day'],f['minute']) for f in items),[(f['day'],f['minute']) for f in items]);self.assertTrue(all(f['observations']['zh'] and f['observations']['en'] and f['source'] for f in items));self.assertTrue(all(f['mainAvailable']==(f['innerMarkVisible'] and f['approachPositionVerified']) for f in items))
 def test_config(self):self.assertEqual(cfg['status'],'IMPLEMENTATION_DEFAULT');self.assertFalse(cfg['teamApproved']);self.assertEqual(cfg['features']['GULL-01'],'ENABLED');self.assertEqual(cfg['features']['WATER-01'],'ENABLED');self.assertFalse(cfg['gull']['localAlternativeEnabled']);self.assertIsNone(cfg['gull']['photographySolarDeadline']);self.assertEqual(cfg['water']['baselineForecast']['remainingTravelAtExitMinutes'],4980)
 def test_approved_shared_ids(self):self.assertTrue({'NL_D25_06_002','NL_D25_06_009','NL_D24_03_013','NL_D24_03_014'}<=refs)
 def test_assets_and_files(self):
  ET.parse(P/'gull_schematic.svg');self.assertTrue(all((P/n).is_file() for n in ['IMPLEMENTATION_RULES.md','ASSET_MANIFEST.md','TASK_CREW_MATRIX_SOURCE.md','task_windows.json','CLAUDE_CODE_START_PROMPT.md','DECISIONS_CN.md','README_START_HERE.md']))
if __name__=='__main__':unittest.main(verbosity=2)
