import type { Locale, Text } from './content.ts';
import { escape, value } from './layout.ts';

const brandLanes: { id:string; title:Text; names:readonly string[] }[] = [
  {
    id:'residential',
    title:['Residential','家用'],
    names:['Daikin','Mitsubishi Electric','Mitsubishi Heavy Industries','Fujitsu General / AIRSTAGE',
      'Panasonic','LG','Samsung','Toshiba','Carrier','Hitachi','ActronAir','Temperzone','Rinnai',
      'Haier','Hisense','Midea','Gree','TCL','Kelvinator','Westinghouse','Kaden',
      'Braemar','Breezair','Coolair','Bonaire','Brivis']
  },
  {
    id:'central-plant',
    title:['Commercial','商用'],
    names:['Trane','York','Smardt','Climaveneta','Dunnair','Air Change','Fan Coil Industries',
      'Thermal IQ','Armcor','Climate Wizard','Aira']
  }
];

type BrandLogo = readonly [file:string,width:number,height:number,background?:'dark'];
const brandLogos: Readonly<Partial<Record<string,BrandLogo>>> = {
  Daikin:['daikin.svg',298,63],
  'Mitsubishi Electric':['mitsubishi-electric.webp',320,105],
  'Mitsubishi Heavy Industries':['mitsubishi-heavy-industries.webp',620,245],
  'Fujitsu General / AIRSTAGE':['fujitsu-airstage.webp',680,114],
  Panasonic:['panasonic.webp',300,51],
  LG:['lg.webp',225,99],
  Samsung:['samsung.webp',287,52],
  Toshiba:['toshiba.webp',230,77],
  Carrier:['carrier.webp',267,112],
  Hitachi:['hitachi.webp',343,57],
  ActronAir:['actronair.webp',320,54],
  Temperzone:['temperzone.webp',300,59],
  Rinnai:['rinnai.webp',126,32],
  Haier:['haier.webp',536,287],
  Hisense:['hisense.webp',190,30],
  Midea:['midea.webp',300,160],
  Gree:['gree.webp',320,102],
  TCL:['tcl.svg',68,24],
  Kelvinator:['kelvinator.webp',300,40],
  Westinghouse:['westinghouse.webp',300,65],
  Kaden:['kaden.webp',320,81,'dark'],
  Braemar:['braemar.webp',300,86],
  Breezair:['breezair.webp',320,81],
  Coolair:['coolair.webp',320,69],
  Bonaire:['bonaire.webp',320,54],
  Brivis:['brivis.webp',250,118],
  'Climate Wizard':['climate-wizard.webp',291,88],
  Aira:['aira.webp',320,95],
  Trane:['trane.webp',320,107],
  York:['york.webp',608,133],
  Smardt:['smardt.webp',320,58],
  Climaveneta:['climaveneta.webp',320,68],
  Dunnair:['dunnair.webp',320,110],
  'Air Change':['air-change.webp',320,57],
  'Fan Coil Industries':['fan-coil-industries.webp',280,56],
  'Thermal IQ':['thermal-iq.webp',316,63,'dark'],
  Armcor:['armcor.webp',320,139]
};

export function homeBrands(locale:Locale) {
  const text = (en:string,zh:string)=>value([en,zh],locale);
  const lanes = brandLanes.map(lane=>{
    const titleId = 'home-brands-' + lane.id;
    const tiles = lane.names.map(name=>{
      const logo = brandLogos[name];
      const label = escape(name);
      const mark = logo
        ? `<span class="home-brands-logo${logo[3] === 'dark' ? ' home-brands-logo-dark' : ''}"><img src="/assets/brands/${logo[0]}" width="${logo[1]}" height="${logo[2]}" alt="${label}" loading="lazy" decoding="async"></span>`
        : `<span class="home-brands-name" lang="en">${label}</span>`;
      return `<li><div class="home-brands-tile">${mark}</div></li>`;
    }).join('');
    return `<section class="home-brands-lane">
      <h3 class="home-brands-lane-title" id="${titleId}">${value(lane.title,locale)}</h3>
      <div class="home-brands-viewport" tabindex="0" role="region" aria-labelledby="${titleId}">
        <ul class="home-brands-track">${tiles}</ul>
      </div>
    </section>`;
  }).join('');

  const title = locale === 'zh'
    ? '<span>暖通设备</span><em>品牌与供应商</em>'
    : '<em>Brands &amp; Suppliers</em> for Our HVAC Services';

  return `<section class="home-brands" id="brands" data-nav-tone="light" aria-labelledby="home-brands-title">
    <div class="home-brands-content">
      <h2 class="wrap home-brands-heading" id="home-brands-title">${title}</h2>
      <p id="home-brands-motion-hint" hidden>${text('Tap a row or press Space while it is focused to pause or resume the movement.','点按品牌轨道，或在聚焦后按空格键，可暂停或继续滚动。')}</p>
      <div class="home-brands-stage">${lanes}</div>
    </div>
  </section>`;
}
