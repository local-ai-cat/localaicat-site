(function (root) {
  // The one source for the Cadet's pixels (cadet-pixels.json beside this file, the same file the app and
  // MEOW BOY read). node scripts/sync-cadet-pixels.mjs copies it in here; its test fails when they differ.
  const source = /*cadet-pixels:begin*/{"id":"space-cadet-pixels","version":1,"about":"The one source for the Space Cadet's pixels: bodies, accessories and badges, for the website, the app, MEOW BOY and a Game Boy build. Each row is a string; each letter is a colour role, '.' is transparent. Roles: H helmet, F fur, D eyes and outline, C accent, A the accessory's ink (its 'ink' says which colour the app uses: gear, glasses or neck; the website uses gear for all). Accessory 'at' is in pixels from the body's top-left corner and may be negative (hats sit above the helmet). Every layer obeys the pure-mode rules in RULES.md: at most 3 roles in any 8x8 tile of one layer.","roles":{"H":"helmet","F":"fur","D":"eyes","C":"accent","A":"ink"},"bodies":{"16":{"about":"Our Space Cadet: the website's pixels (cadet-model.js), roles written out. MEOW BOY shows it at 2x (each pixel 2x2) on the 160x144 screen. Eyes and badge come from the expression and badge layers.","frame":{"width":24,"height":24,"bodyAt":[4,8]},"rows":["....HHHHHHHH....","..HH........HH..",".H............H.",".H............H.","H...FF....FF...H","H...FFF..FFF...H","H...FFFFFFFF...H","H...F..FF..F...H","H...F..FF..F...H","H...FFFFFFFF...H","H...FFFFFFFF...H","H..............H",".HH..........HH.","...HHHHHHHHHH...","....H......H....","....HHHHHHHH...."],"expressions":{"awake":{"at":[5,7],"rows":["DD..DD","DD..DD"]},"wink":{"at":[5,7],"rows":["DD..FF","DD..DD"]},"sleepy":{"at":[5,7],"rows":["FF..FF","DD..DD"]}},"badges":{"pip":{"at":[7,14],"rows":["CC"]},"stripe":{"at":[5,14],"rows":["CCCCCC"]}}},"32":{"about":"On the shelf (musa, 9 Dec 23:05: \"that's fucking adorable but … that's not our space cadet … Put that one in our folder somewhere\"). Not used by MEOW BOY; the 16x16 Cadet is ours, shown at 2x on the 160x144 screen.","frame":{"width":48,"height":48,"bodyAt":[8,16]},"rows":["............HHHHHHHH............","..........HHH......HHH..........","........HHH..........HHH........",".......HH..H...........HH.......","......HH..H.............HH......","......H..................H......",".....H..HF............F...H.....",".....H..FFF..........FFF..H.....","....H...FHFF........FFHF...H....","....H...FHHFFFFFFFFFFHHF...H....","....H..FFFFFFFFFFFFFFFFFF..H....","....H..FFFFFFFFFFFFFFFFFF..H....","...HH..FFFHDDFFFFFFHDDFFF..HH...","....H..FFFDDDFFFFFFDDDFFF..H....","....H..FFFDDDFFFFFFDDDFFF..H....","....H..FFFFFFFFDDFFFFFFFF..H....","....H..FFFFFFFDFFDFFFFFFF..H....",".....H..FFFFFFFDDFFFFFFF..H.....",".....H...FFFFFFFFFFFFFF...H.....","......H....FFFFFFFFFF....H......","......HH................HH......",".......HH..............HH.......","........HHH..........HHH........","..........HHH......HHH..........","............HHHHHHHH............","..........HHHHHHHHHHHH..........","........DDHHHHHHHHHHHHDD........","......DDHHHHHHHHHHHHHHHHDD......",".....DHHHHHHHHHHHHHHHHHHHHD.....",".....DHHHHDHHHHHHHHHHDHHHHD.....",".....DHHHHDHHHHHHHHHHDHHHHD.....",".....DHHHHDHHHHHHHHHHDHHHHD....."],"badges":{"pip":{"at":[15,28],"rows":["CC","CC"]},"stripe":{"at":[11,28],"rows":["CCCCCCCCCC"]}},"shelf":true}},"accessories":[{"16":{"at":[2,-5],"rows":["..AAAAAAAA..",".AAAHHHHAAA.","AAAAHHHHAAAA","AAAAAAAAAAAA","..DDDDDDDD.."]},"32":{"at":[7,-5],"rows":["....AAAAAAAAAA....","..AAAAAAAAAAAAAA..",".AAAAAAACCAAAAAAA.",".AAAAAACDDCAAAAAA.",".AAAAAAACCAAAAAAA.","AAAAAAAAAAAAAAAAAA","..DDDDDDDDDDDDDD.."]},"id":"captain","slot":"headwear","label":"Captain","ink":"gear"},{"16":{"at":[1,-6],"rows":["....AAAAAA....","..AADDDDDDAA..",".ADDDDHHDDDDA.","ADDDDDHHDDDDDA","AADDHDDDDHDDAA","..AAAAAAAAAA.."]},"32":{"at":[5,-6],"rows":["........AAAAAA........",".....AAADDDDDDAAA.....","...AADDDDDDDDDDDDAA...",".AADDDDDDDHHDDDDDDDAA.","ADDDDDDDDHHHHDDDDDDDDA","ADDDDDDDDDHHDDDDDDDDDA","AADDDDDDDHDDHDDDDDDDAA",".AAAAAAAAAAAAAAAAAAAA."]},"id":"pirate","slot":"headwear","label":"Pirate hat","ink":"gear"},{"16":{"at":[3,-5],"rows":["....AA....","....AA....","..AAAAAA..",".AAAAAAAA.","ACCCCCCCCA"]},"32":{"at":[8,-6],"rows":[".......AA.......","......AAAA......","....AAAAAAAA....","..AAAAAAAAAAAA..",".AAAAAAAAAAAAAA.",".AAAAAAAAAAAAAA.","CCCCCCCCCCCCCCCC","CDCDCDCDCDCDCDCD"]},"id":"beanie","slot":"headwear","label":"Beanie","ink":"gear"},{"16":{"at":[2,-6],"rows":["......A.....",".....AAA....","....AAHA....","....AAAAA...","...AAAAAAA..","AAAAAAAAAAAA"]},"32":{"at":[6,-11],"rows":[".............A......","............AA......","...........AAA......","..........AAAA......",".........AAAHA......","........AAAAAA......","........AAAAAAA.....",".......AAAHAAAA.....",".......AAAAAAAAA....","......AAAAAAAAAA....","....AAAAAAAAAAAAAA..","AAAAAAAAAAAAAAAAAAAA","..CCCCCCCCCCCCCCCC.."]},"id":"wizard","slot":"headwear","label":"Wizard","ink":"gear"},{"16":{"at":[4,-5],"rows":["A..AA..A","A..AA..A","AAAAAAAA","AHCAACHA","AAAAAAAA"]},"32":{"at":[9,-5],"rows":["A.....AA.....A","AA...AAAA...AA","AAA.AAAAAA.AAA","AAAAAAAAAAAAAA","AACAAAHHAAACAA","AAAAAAAAAAAAAA"]},"id":"crown","slot":"headwear","label":"Crown","ink":"gear"},{"16":{"at":[3,-6],"rows":["A...AA...A","A.A.AA.A.A","AAAAAAAAAA","AHCAAAACHA","AAAACCAAAA",".AAAAAAAA."]},"32":{"at":[7,-8],"rows":["..H.....AA.....H..",".HHH...AAAA...HHH.","..H.A..AAAA..A.H..","....AA.AAAA.AA....","A...AAAAAAAAAA...A","AA.AAAAAAAAAAAA.AA","AAAAAACAAAACAAAAAA","AAAAAAAAAAAAAAAAAA",".AAAAAAAAAAAAAAAA."]},"id":"galactic","slot":"headwear","label":"Galactic crown","ink":"gear"},{"16":{"at":[8,-4],"rows":[".AAA.","AACAA",".AAA.","..H.."]},"32":{"at":[16,-6],"rows":["..A...A..",".AAA.AAA.",".AAAAAAA.","..AACAA..",".AAAAAAA.",".AAA.AAA.","..A.D.A..","....D...."]},"id":"flower","slot":"headwear","label":"Flower","ink":"gear"},{"16":{"at":[7,-5],"rows":["ACC","ACC",".H.",".H.",".H."]},"32":{"at":[14,-8],"rows":[".CCC.","CCHCC",".CCC.","..A..","..A..","..A..","..A..",".AAA.","AAAAA"]},"id":"antenna","slot":"headwear","label":"Antenna","ink":"gear"},{"16":{"at":[4,-6],"rows":["..AAAA..","..AAAA..","..AAAA..","..CCCC..","..AAAA..","AAAAAAAA"]},"id":"tophat","slot":"headwear","label":"Top hat","ink":"gear","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[5,-6],"rows":["..CC..","..AA..",".ACCA.",".AAAA.","ACCCCA","AAAAAA"]},"id":"party","slot":"headwear","label":"Party hat","ink":"gear","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[3,-3],"rows":[".AAAAAAAA.","A........A",".AAAAAAAA."]},"id":"halo","slot":"headwear","label":"Halo","ink":"gear","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[3,-6],"rows":["CCCC..CCCC","....HH....","...AAAA...","..AAAAAA..",".AAAAAAAA.","AACCCCCCAA"]},"id":"propeller","slot":"headwear","label":"Propeller cap","ink":"gear","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[1,-5],"rows":["....AAAAAA....","...AAAAAAAA...","...ADDDDDDA...","A..AAAAAAAA..A",".AAAAAAAAAAAA."]},"id":"cowboy","slot":"headwear","label":"Cowboy hat","ink":"gear","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[3,-6],"rows":["..HHHHHH..",".HHHHHHHH.",".HHHHHHHH.","..HHHHHH..","..HHHHHH..","..AAAAAA.."]},"id":"chef","slot":"headwear","label":"Chef hat","ink":"gear","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[3,-5],"rows":[".AA....AA.",".AC....CA.",".AC....CA.",".AC....CA.",".AA....AA."]},"id":"bunny","slot":"headwear","label":"Bunny ears","ink":"gear","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[10,-3],"rows":["AA..AA","AACCAA","AA..AA"]},"id":"hairbow","slot":"headwear","label":"Hair bow","ink":"gear","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[8,6],"rows":["...D","DDD.","DDD."]},"32":{"at":[18,8],"rows":[".....D","....D.","...D..","DDDDD.","DDDDD.","DDDDD.","DDDDD.",".DDD.."]},"id":"patch","slot":"eyewear","label":"Eyepatch","ink":"eyes"},{"16":{"at":[4,7],"rows":["DDDDDDDD",".CD..CD."]},"32":{"at":[9,11],"rows":["DDDDDDDDDDDDDD","DCDDD....DCDDD","DDDDD....DDDDD",".DDD......DDD."]},"id":"shades","slot":"eyewear","label":"Shades","ink":"eyes"},{"16":{"at":[4,6],"rows":[".AA..AA.","A..AA..A","A......A",".AA..AA."]},"32":{"at":[9,11],"rows":[".AAA......AAA.","A...A....A...A","A...AAAAAA...A","A...A....A...A",".AAA......AAA."]},"id":"goggles","slot":"eyewear","label":"Glasses","ink":"glasses"},{"16":{"at":[8,6],"rows":[".AA.","A..A","A..A",".AAA","...A"]},"32":{"at":[18,11],"rows":[".AAA..","A...A.","A...A.","A...A.",".AAA..","....A.",".....A",".....A"]},"id":"monocle","slot":"eyewear","label":"Monocle","ink":"glasses"},{"16":{"at":[4,6],"rows":["DDDDDDDD","DAADDAAD","DAADDAAD",".DD..DD."]},"id":"tinted","slot":"eyewear","label":"Tinted glasses","ink":"glasses","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[4,6],"rows":["AAAAAAAA","A......A","AC.....A"]},"id":"g2","slot":"eyewear","label":"G2 glasses","ink":"glasses","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[4,6],"rows":["DDDDDDDD","D..DD..D","DDDDDDDD"]},"id":"mask","slot":"eyewear","label":"Mask","ink":"eyes","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[5,11],"rows":["AAAAAA","....AA"]},"32":{"at":[9,24],"rows":["AAAAAAAAAAAAAA","ACACACACACACAC","..........AAA.","..........ACA.","...........AA."]},"id":"scarf","slot":"neckwear","label":"Scarf","ink":"neck"},{"16":{"at":[5,11],"rows":["AA..AA",".AAAA."]},"32":{"at":[12,24],"rows":["AA....AA","AAA..AAA","AAACCAAA","AAA..AAA","AA....AA"]},"id":"bow","slot":"neckwear","label":"Bow tie","ink":"neck"},{"16":{"at":[6,11],"rows":["A..A",".CC."]},"32":{"at":[13,25],"rows":["A....A",".A..A.","..AA..",".CCCC.",".CHHC.",".CCCC.","..CC.."]},"id":"medal","slot":"neckwear","label":"Medal","ink":"neck"},{"16":{"at":[4,11],"rows":["A......A",".AAAAAA."]},"32":{"at":[9,24],"rows":["A............A",".A..........A.","..AA......AA..","....AAAAAA....","......HH......",".....H........"]},"id":"chain","slot":"neckwear","label":"Moon chain","ink":"neck"},{"16":{"at":[6,11],"rows":["AAAA",".AA."]},"id":"tie","slot":"neckwear","label":"Tie","ink":"neck","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[4,11],"rows":["AAAAAAAA","...CC..."]},"id":"bell","slot":"neckwear","label":"Bell collar","ink":"neck","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[4,11],"rows":["ACACACAC",".CACACA."]},"id":"lei","slot":"neckwear","label":"Flower lei","ink":"neck","new":"2026-12-09, Gouache: boxy style, 16 only"},{"16":{"at":[4,11],"rows":["A......A","AA....AA"]},"id":"headphones","slot":"neckwear","label":"Headphones","ink":"neck","new":"2026-12-09, Gouache: boxy style, 16 only"}]}/*cadet-pixels:end*/;
  const body = source.bodies['16'];
  const presets = {
    classic: {name:'Cadet',helmet:'#e9e3ff',fur:'#b798ed',eyes:'#211a32',accent:'#7bd8c2'},
    moon: {name:'Luna',helmet:'#d8edff',fur:'#93b9d7',eyes:'#20324a',accent:'#f1d593'},
    peach: {name:'Peaches',helmet:'#f6e9f5',fur:'#ecaeaa',eyes:'#3d2346',accent:'#b39eef'},
    citrus: {name:'Pip',helmet:'#e5efd9',fur:'#e5c976',eyes:'#25342a',accent:'#8cc8ac'},
    mint: {name:'Matcha',helmet:'#e1f5ec',fur:'#91c8aa',eyes:'#163e38',accent:'#e9c9e4'},
    dusk: {name:'Nova',helmet:'#e8d5f7',fur:'#ac83b8',eyes:'#34213f',accent:'#f6c787'},
    ember: {name:'Ember',helmet:'#ffe5d1',fur:'#d89670',eyes:'#40283b',accent:'#97c8e1'},
    ghost: {name:'Ghost',helmet:'#eeeef8',fur:'#c4c1dd',eyes:'#3a3653',accent:'#c1dfa2'}
  };
  // The rails offer every accessory in the source, in its order, labelled from it; the site keeps its own
  // words where it already had them.
  const siteLabels = {headwear:{none:'No hat'},eyewear:{none:'Bare face',goggles:'Goggles'},neckwear:{none:'No extra'}};
  const options = {headwear:{none:'No hat'},eyewear:{none:'Bare face'},neckwear:{none:'No extra'}};
  const stamps = {headwear:{},eyewear:{},neckwear:{}};
  for (const accessory of source.accessories) {
    if (!Object.hasOwn(options, accessory.slot)) continue;
    options[accessory.slot][accessory.id] = siteLabels[accessory.slot][accessory.id] || accessory.label;
    stamps[accessory.slot][accessory.id] = accessory['16'];
  }
  const outfits = {
    pirate: {label:'Space pirate',palette:'ember',headwear:'pirate',eyewear:'patch',neckwear:'scarf',gear:'#e6a3b4'},
    wizard: {label:'Moon wizard',palette:'dusk',headwear:'wizard',eyewear:'none',neckwear:'medal',gear:'#ac95ec'},
    captain: {label:'First officer',palette:'moon',headwear:'captain',eyewear:'none',neckwear:'medal',gear:'#f1d593'},
    royal: {label:'Royal orbit',palette:'peach',headwear:'crown',eyewear:'monocle',neckwear:'bow',gear:'#f1d593'},
    garden: {label:'Flower power',palette:'mint',headwear:'flower',eyewear:'none',neckwear:'none',gear:'#edaecb'},
    cosy: {label:'Cosy explorer',palette:'ghost',headwear:'beanie',eyewear:'none',neckwear:'scarf',gear:'#a7d5bf'}
  };
  function defaults() {
    return {...presets.classic,expression:'awake',badge:'pip',motion:true,headwear:'none',eyewear:'none',neckwear:'none',gear:'#f1d593'};
  }
  function normalize(input) {
    const value = defaults();
    if (!input || typeof input !== 'object') return value;
    for (const key of ['helmet','fur','eyes','accent','gear']) {
      if (/^#[0-9a-f]{6}$/i.test(input[key] || '')) value[key] = input[key];
    }
    if (typeof input.name === 'string') value.name = [...input.name.trim()].slice(0,24).join('') || 'Cadet';
    if (Object.hasOwn(body.expressions, input.expression)) value.expression = input.expression;
    if (input.badge === 'none' || Object.hasOwn(body.badges, input.badge)) value.badge = input.badge;
    for (const category of Object.keys(options)) {
      if (Object.hasOwn(options[category], input[category])) value[category] = input[category];
    }
    if (typeof input.motion === 'boolean') value.motion = input.motion;
    return value;
  }
  function wearOutfit(input, id) {
    const current = normalize(input), outfit = outfits[id];
    if (!outfit) return current;
    return normalize({...current,...presets[outfit.palette],...outfit,name:current.name});
  }
  // The master uses layout coordinates, not a raster resolution limit.
  const rig = {"id":"space-cadet-v1","version":1,"artboard":{"width":768,"height":768},"body":{"x":128,"y":256,"width":512,"height":512},"anchors":{"crown":{"x":384,"y":256},"eyes":{"x":384,"y":480},"collar":{"x":384,"y":608},"feet":{"x":384,"y":768},"tether":{"x":608,"y":512}},"slots":{"headwear":{"anchor":"crown","bounds":{"x":128,"y":0,"width":512,"height":256},"order":1},"eyewear":{"anchor":"eyes","bounds":{"x":256,"y":448,"width":256,"height":160},"order":2},"neckwear":{"anchor":"collar","bounds":{"x":256,"y":608,"width":256,"height":64},"order":3}},"profiles":{"pixel":{"columns":24,"rows":24,"unit":32,"sampling":"nearest"},"image":{"sampling":"smooth","sourceResolution":"independent","allowedSampling":["smooth","nearest"]},"g2":{"width":48,"height":48,"tones":2,"minimumFilledBlock":2,"separateExport":true}}};
  function freezeTree(value) {
    if (value && typeof value === 'object') { Object.values(value).forEach(freezeTree); Object.freeze(value); }
    return value;
  }
  freezeTree(rig);
  function framePixels(input) {
    const source = normalizeDrawing(input);
    if (!source) throw new Error('Use a 16 or 24 cell pixel design. Image assets use the master artboard instead.');
    if (source.length === rig.profiles.pixel.columns) return source;
    const unit = rig.profiles.pixel.unit;
    const output = Array.from({length:rig.profiles.pixel.rows},()=>Array(rig.profiles.pixel.columns).fill(null));
    source.forEach((row,y)=>row.forEach((colour,x)=>{output[y+rig.body.y/unit][x+rig.body.x/unit]=colour;}));
    return output;
  }
  function accessoryErrors(asset) {
    const errors = [];
    if (!asset || typeof asset !== 'object') return ['Accessory must be an object.'];
    if (asset.rig !== rig.id) errors.push('Accessory uses a different rig.');
    if (typeof asset.id !== 'string' || !/^[a-z][a-z0-9-]{0,63}$/.test(asset.id)) errors.push('Accessory needs a stable id.');
    const slot = rig.slots[asset.slot];
    if (!slot || !Object.hasOwn(rig.slots,asset.slot)) return [...errors,'Unknown accessory slot.'];
    const frame = asset.frame;
    if (!frame || !['x','y','width','height'].every(key=>Number.isFinite(frame[key])) || frame.width<=0 || frame.height<=0) return [...errors,'Accessory needs a finite positive frame.'];
    const bounds = slot.bounds;
    if (frame.x<bounds.x || frame.y<bounds.y || frame.x+frame.width>bounds.x+bounds.width || frame.y+frame.height>bounds.y+bounds.height) errors.push('Accessory exceeds its attachment region.');
    if (asset.kind === 'pixel') {
      const unit = asset.pixelUnit ?? rig.profiles.pixel.unit;
      if (!Number.isInteger(unit) || unit < 1 || rig.artboard.width % unit !== 0) return [...errors,'Invalid pixel unit.'];
      if (!['x','y','width','height'].every(key=>Number.isInteger(frame[key]/unit))) errors.push('Pixel accessories must align to the pixel profile.');
      if (!Array.isArray(asset.rows) || !asset.rows.length || asset.rows.length>rig.artboard.height/unit || asset.rows.length*unit!==frame.height || asset.rows.some(row=>typeof row!=='string'||row.length*unit!==frame.width||!/^[.AHDFC]+$/.test(row))) errors.push('Invalid pixel rows or colour roles.');
    } else if (asset.kind === 'image') {
      if (asset.sampling !== undefined && !rig.profiles.image.allowedSampling.includes(asset.sampling)) errors.push('Unknown image sampling.');
      // Source pixel density is independent of placement. No 24px cap on real assets.
      if (!asset.source || ![asset.source.width,asset.source.height].every(n=>Number.isInteger(n)&&n>0)) errors.push('Image assets need source dimensions.');
    } else errors.push('Use a pixel or image accessory.');
    return errors;
  }
  function accessoryFrame(slotName, offset, size) {
    const slot = rig.slots[slotName];
    if (!slot || !Object.hasOwn(rig.slots,slotName)) throw new Error('Unknown accessory slot.');
    const anchor=rig.anchors[slot.anchor];
    return {x:anchor.x+offset.x,y:anchor.y+offset.y,width:size.width,height:size.height};
  }
  function accessoryRects(asset, appearance) {
    const errors=accessoryErrors(asset);
    if(errors.length)throw new Error(errors.join(' '));
    if(asset.kind!=='pixel')throw new Error('Image accessories render as image layers.');
    const c=normalize(appearance),unit=asset.pixelUnit ?? rig.profiles.pixel.unit;
    const ink={A:c.gear,H:c.helmet,D:c.eyes,F:c.fur,C:c.accent};
    return asset.rows.flatMap((row,y)=>[...row].flatMap((role,x)=>ink[role]?[{x:asset.frame.x+x*unit,y:asset.frame.y+y*unit,width:unit,height:unit,fill:ink[role]}]:[]));
  }
  function overlayAccessory(input, asset, appearance) {
    const errors=accessoryErrors(asset);
    if(errors.length)throw new Error(errors.join(' '));
    if(asset.kind!=='pixel')throw new Error('Image accessories render as image layers; do not rasterize them into the pixel cat.');
    if ((asset.pixelUnit ?? rig.profiles.pixel.unit)!==rig.profiles.pixel.unit) throw new Error('High-density pixels render as separate layers with accessoryRects.');
    const output=framePixels(input), c=normalize(appearance),unit=rig.profiles.pixel.unit;
    const ink={A:c.gear,H:c.helmet,D:c.eyes,F:c.fur,C:c.accent};
    asset.rows.forEach((row,y)=>[...row].forEach((role,x)=>{if(ink[role])output[asset.frame.y/unit+y][asset.frame.x/unit+x]=ink[role];}));
    return output;
  }
  // Painted from the source in its order: the body's rows, the eye expression, the badge, then the hat,
  // eyewear and neck stamps. Every A cell is the gear colour (the site has no separate glasses or neck ink).
  function grid(input, blink = false) {
    const c = normalize(input);
    const hasHat = c.headwear !== 'none';
    const top = hasHat ? body.frame.bodyAt[1] : 0, left = hasHat ? body.frame.bodyAt[0] : 0;
    const dimension = hasHat ? body.frame.width : body.rows.length;
    const out = Array.from({length:dimension},()=>Array(dimension).fill(null));
    const ink = {A:c.gear,H:c.helmet,D:c.eyes,F:c.fur,C:c.accent};
    function paint(rows, xOrigin, yOrigin) {
      rows.forEach((row,y) => [...row].forEach((role,x) => {
        if (ink[role]) out[top+yOrigin+y][left+xOrigin+x] = ink[role];
      }));
    }
    function stamp(layer, slot) {
      const unit=rig.profiles.pixel.unit, [xOrigin,yOrigin]=layer.at;
      const asset={rig:rig.id,id:'built-in',slot,kind:'pixel',rows:layer.rows,frame:{x:rig.body.x+xOrigin*unit,y:rig.body.y+yOrigin*unit,width:layer.rows[0].length*unit,height:layer.rows.length*unit}};
      const errors=accessoryErrors(asset);
      if(errors.length)throw new Error(errors.join(' '));
      paint(layer.rows, xOrigin, yOrigin);
    }
    paint(body.rows, 0, 0);
    const eyes = body.expressions[blink ? 'sleepy' : c.expression] || body.expressions.awake;
    paint(eyes.rows, eyes.at[0], eyes.at[1]);
    if (c.badge !== 'none') paint(body.badges[c.badge].rows, body.badges[c.badge].at[0], body.badges[c.badge].at[1]);
    for (const slot of ['headwear','eyewear','neckwear']) {
      if (c[slot] !== 'none') stamp(stamps[slot][c[slot]], slot);
    }
    return out;
  }
  const size = 16;
  function blankDrawing() { return Array.from({length:size},()=>Array(size).fill(null)); }
  function normalizeDrawing(input) {
    if (!Array.isArray(input) || ![16,24].includes(input.length) || input.some(row=>!Array.isArray(row)||row.length!==input.length)) return null;
    return input.map(row=>row.map(color=>typeof color==='string'&&/^#[0-9a-f]{6}$/i.test(color)?color:null));
  }
  function validBirthday(value) {
    if (typeof value !== 'string' || !/^[1-9][0-9]{3}-[0-9]{2}-[0-9]{2}$/.test(value)) return false;
    const date = new Date(value + 'T00:00:00Z');
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10) === value;
  }
  function normalizeDesign(input) {
    const raw = input && typeof input === 'object' ? input : {};
    const appearance = normalize(raw.appearance || raw);
    const drawing = normalizeDrawing(raw.drawing);
    return {appearance,drawing,birthday:validBirthday(raw.birthday)?raw.birthday:null,mode:raw.mode==='drawing'&&drawing?'drawing':'cadet'};
  }
  function stroke(input, from, to, color) {
    const output = normalizeDrawing(input) || blankDrawing();
    if (color !== null && !/^#[0-9a-f]{6}$/i.test(color || '')) return output;
    if (![from?.x,from?.y,to?.x,to?.y].every(Number.isFinite)) return output;
    const bound = n=>Math.max(0,Math.min(output.length-1,Math.round(n)));
    let x=bound(from.x),y=bound(from.y),endX=bound(to.x),endY=bound(to.y);
    const dx=Math.abs(endX-x),dy=-Math.abs(endY-y),sx=x<endX?1:-1,sy=y<endY?1:-1;
    let error=dx+dy;
    while (true) {
      output[y][x]=color;
      if(x===endX&&y===endY)break;
      const twice=2*error;
      if(twice>=dy){error+=dy;x+=sx;}
      if(twice<=dx){error+=dx;y+=sy;}
    }
    return output;
  }
  function serializeDesign(input) {
    const d=normalizeDesign(input),freehand=d.mode==='drawing';
    const pixels=freehand?d.drawing:grid(d.appearance);
    return {schemaVersion:3,theme:'space-cadet',width:pixels.length,height:pixels.length,...d,motion:!freehand&&d.appearance.motion,pixels};
  }
  function serialize(input) { return serializeDesign({appearance:input}); }
  root.CadetModel = {rig,framePixels,accessoryErrors,accessoryFrame,accessoryRects,overlayAccessory,presets,options,outfits,defaults,normalize,wearOutfit,grid,serialize,blankDrawing,normalizeDrawing,normalizeDesign,validBirthday,stroke,serializeDesign};
})(globalThis);
