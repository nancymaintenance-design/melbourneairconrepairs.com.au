from pathlib import Path
from PIL import Image
import shutil,json
root=Path.cwd()
originals=root/'design-assets/image-originals'
originals.mkdir(parents=True,exist_ok=True)
assets=[{"slug":"hvac-plant-room","key":"image-service-hero","prompt":"Commercial plant-room hero: clear silver ducts, teal circulation pumps, chiller and warm natural side light, quiet dark left area for headline. 16:9 native detailed architectural photograph, no labels, logos, glowing lines or diagrams.","source":"C:\\Users\\UFTR\\.codex\\generated_images\\01a2589e-9329-70c0-bf13-ab50a5c6bfbe\\exec-2bfe2730-f5a3-433b-b5dd-499f8f120f23.png"},{"slug":"hvac-split-service","key":"image-split-service","prompt":"Residential wall split with its front cover realistically lifted, visible mesh filters and evaporator fins. Clean interior, natural daylight, complete indoor unit, no diagram, text, exploded parts or invented case claim.","source":"C:\\Users\\UFTR\\.codex\\generated_images\\01a2589e-9329-70c0-bf13-ab50a5c6bfbe\\exec-f58994f4-7492-4fcf-9178-c8ae1aea3994.png"},{"slug":"hvac-ducted-zoning","key":"image-ducted-zoning","prompt":"Residential roof space through a service hatch: supported ducted indoor unit, insulated ducts, supply plenum and motorised zone dampers. Crisp credible equipment, no text, labels, arrows or glowing flow.","source":"C:\\Users\\UFTR\\.codex\\generated_images\\01a2589e-9329-70c0-bf13-ab50a5c6bfbe\\exec-67550495-704f-4d07-92a2-13e28678f40b.png"},{"slug":"hvac-hydronic-detail","key":"image-hydronic-detail","prompt":"Chilled-water pipe branch with intact black insulation, two mechanical gauges, valve and flange, teal pump at edge. Natural light, clear materials, no words, diagrams or numerical telemetry.","source":"C:\\Users\\UFTR\\.codex\\generated_images\\01a2589e-9329-70c0-bf13-ab50a5c6bfbe\\exec-8dfa148c-4652-4d85-8a7e-a66f0b7d2709.png"},{"slug":"hvac-condensate","key":"image-condensate","prompt":"A residential high-wall split with modest condensate drips from one corner, subtle wall water mark and tasteful living-room setting. Symptom illustration only, sharp natural lighting, no labels or repair instructions.","source":"C:\\Users\\UFTR\\.codex\\generated_images\\01a2589e-9329-70c0-bf13-ab50a5c6bfbe\\exec-285a4b2d-79b9-4c9b-8b51-d002efbff84f.png"}]
for a in assets:
 p=Path(a['source']); target=originals/(a['slug']+'.png')
 shutil.copy2(p,target)
 im=Image.open(target).convert('RGB'); out=root/'public/assets/images'/(a['slug']+'.webp')
 im.save(out,'WEBP',quality=92,method=6)
 a.update({'original':str(target),'webp':str(out),'width':im.width,'height':im.height,'bytes':out.stat().st_size,'mode':'built-in image_gen'})
(root.parent/'reports/image-generation-core.json').write_text(json.dumps(assets,ensure_ascii=False,indent=2),encoding='utf-8')
print('Saved',len(assets),'core assets')

