/* RELAX PORTER prototype — content data (facts from family-inada.com/lineup/relaxporter/ and its FAQ) */
window.RP_IMG = 'assets/images/product/';
window.RP_STOCK = 'assets/images/stock/';

// Lineup: 2 colourways + 2 optional accessories
window.RP_LINEUP = [
  { id:'beige', kind:'color', swatch:'#D9CFC0', badge:'color',
    img:['color-beige.webp','life-indoor-beige.webp'], fit:'contain',
    gallery:['color-beige.webp','life-indoor-beige.webp','colors-pair.webp','chair-mode.webp'],
    price:'msrp', specs:['model','colors','weight','sizeOpen'] },
  { id:'brown', kind:'color', swatch:'#5A3E2B', badge:'color',
    img:['color-brown.webp','life-outdoor-brown.webp'], fit:'contain',
    gallery:['color-brown.webp','life-outdoor-brown.webp','colors-pair.webp','scene-outdoor.webp'],
    price:'msrp', specs:['model','colors','weight','sizeOpen'] },
  { id:'outdoor', kind:'option', badge:'option',
    img:['option-outdoor-set.webp','scene-outdoor.webp'], fit:'contain',
    gallery:['option-outdoor-set.webp','scene-outdoor.webp','scene-car.webp'],
    specs:['outdoorContents'] },
  { id:'table', kind:'option', badge:'option',
    img:['option-side-table.webp','life-indoor-beige.webp'], fit:'contain',
    gallery:['option-side-table.webp','life-indoor-beige.webp'],
    specs:['tableMount'] }
];

// Signature features (3 reasons + 2WAY)
window.RP_FEATURES = [
  { id:'massage', img:'life-indoor-beige.webp', pos:'50% 50%', num:'01' },
  { id:'twoway', img:'chair-mode.webp', img2:'mat-mode.webp', num:'02', modes:true },
  { id:'fold', img:'fold-carry.webp', pos:'50% 50%', num:'03', fit:'contain' },
  { id:'spaces', img:'life-outdoor-brown.webp', pos:'50% 50%', num:'04' }
];

window.RP_EQUIP = [
  { id:'pocket', img:'equip-pocket.webp', tag:'standard' },
  { id:'remote', img:'equip-remote.webp', tag:'standard' },
  { id:'bag', img:'equip-bag.webp', tag:'included' },
  { id:'hammock', img:'equip-hammock.webp', tag:'standard' }
];

window.RP_SPACES = [
  { id:'outdoor', img:'scene-outdoor.webp' },
  { id:'car', img:'scene-car.webp' },
  { id:'balcony', img:'scene-balcony.webp' },
  { id:'living', img:'life-indoor-beige.webp' }
];

window.RP_MATERIALS = [
  { id:'wood', img:'kumiko-woodcraft.webp' },
  { id:'stone', img:'kamikochi-forest-floor.webp' },
  { id:'sand', img:'ryoanji-sand-garden.webp' }
];

window.RP_SPECS = ['price','model','power','consumption','frequency','ratedTime','class','generic','approval','kneadSpeed','moveSpeed','range','courses','sizeOpen','sizeFolded','sizeMat','weight','cover','contents','package','maker'];

window.RP_FAQ = [1,2,3,4,5,7,8,10,11,14,15];
