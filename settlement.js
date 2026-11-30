/* Completed-game village placement. OpenLayers and all boundary data are local. */
'use strict';
(() => {
 const byId = id => document.getElementById(id);
 const words = {
  title:['Your village','Köyün'],back:['Results','Karne'],map:['Scandinavia','İskandinavya'],
  overview:['Show region','Bölgeyi göster'],area:['Each cell covers 1 km².','Her kare 1 km² alan kaplar.'],
  footprint:['Map footprint: 10 × 10 km.','Haritadaki boyut: 10 × 10 km.'],
  choose:['Use the mouse wheel or pinch to zoom. Click or tap land anywhere inside the map bounds to place your village.','Fare tekerleğiyle veya iki parmakla yakınlaştır. Köyünü yerleştirmek için harita sınırları içindeki karaya tıkla ya da dokun.'],
  invalid:['The entire village must fit on land inside the permitted region. Choose an inland location.','Köyün tamamı izin verilen bölgedeki karaya sığmalı. Kıyıdan daha içeride bir yer seç.'],
  loading:['Preparing your village and map…','Köyün ve harita hazırlanıyor…'],
  error:['The map could not be loaded. Check the connection and try again.','Harita yüklenemedi. Bağlantını kontrol edip tekrar dene.'],
  tiles:['Detailed map tiles are unavailable. The regional outline map can still be used.','Ayrıntılı harita yüklenemedi. Bölgenin sınır haritasını kullanabilirsin.'],
  label:['Enter your village name','Köyünün ismini yaz'],placeholder:['Village name','Köy adı'],
  save:['Name village','Köyü isimlendir'],cancel:['Back to map','Haritaya dön'],
  badName:['Use 1–28 characters and include a letter or number.','1–28 karakter kullan ve en az bir harf veya rakam ekle.'],
  change:['Change location','Konumu değiştir'],rename:['Rename','İsmi değiştir'],
  done:['Your village has found its home.','Köyün yeni yuvasını buldu.'],new:['Choose difficulty','Zorluk seç'],
  retry:['Try again','Tekrar dene'],village:['Village','Köy'],forest:['Forest','Orman'],farm:['Farmland','Tarla'],water:['Water','Su'],mountain:['Mountains','Dağ'],road:['Road','Yol'],mine:['Mine','Maden']
 };
 const text = key => words[key][window.TownxelI18n?.language === 'tr' ? 1 : 0];
 let map, countries, imageLayer, frameSource, marker, snapshot, boardURL, candidate, named=false, lastFocus, resizeObserver, generation=0;
 let statusKey='loading';
 const region = [4,53.5,32,71.8];
 const projection='EPSG:3035'; // ETRS89 / LAEA Europe: equal-area meters.
 const side=10000;
 const root=document.createElement('section');root.id='villageAtlas';root.hidden=true;
 root.innerHTML=`<header class="atlas-header"><button id="atlasBack" type="button"></button><button id="atlasHome" type="button" aria-label="Home"><img alt="Townxel"></button><button id="atlasLanguage" type="button"></button></header>
 <div class="atlas-layout"><aside class="village-sidebar"><h1 id="atlasTitle"></h1><canvas id="villagePreview" width="600" height="360"></canvas><div id="villageNameLabel" data-no-translate></div><ul id="villageAreaList"></ul><p class="village-area-note" id="villageAreaNote"></p></aside>
 <section class="atlas-map-panel"><div class="atlas-map-toolbar"><h2 id="atlasMapTitle"></h2><button id="atlasOverview" type="button"></button></div><div id="villageMap" tabindex="0"></div><p class="atlas-status" id="atlasStatus" role="status" aria-live="polite"></p><div class="atlas-actions"><button id="atlasChange" type="button" hidden></button><button id="atlasRename" type="button" hidden></button><button id="atlasRetry" type="button" hidden></button><button id="atlasNew" type="button"></button></div>
 <div id="villageNaming" hidden><form class="name-dialog" id="villageNameForm" role="dialog" aria-modal="true" aria-labelledby="villageNamePrompt"><div class="name-sign"><img id="nameTableArt" alt="" hidden><span id="nameSignText" data-no-translate></span></div><div><label id="villageNamePrompt" for="villageNameInput"></label><input id="villageNameInput" maxlength="28" autocomplete="off" required><p id="nameError" role="alert"></p><div class="name-actions"><button id="saveVillageName" type="submit"></button><button id="cancelVillageName" type="button"></button></div></div></form></div></section></div>`;
 document.body.append(root);
 byId('atlasHome').querySelector('img').src=window.TOWNXEL_CONFIG.logo;
 const art=byId('nameTableArt');art.onload=()=>{art.hidden=false;};art.onerror=()=>{art.hidden=true;};art.src=window.TOWNXEL_CONFIG.nameTable || 'assets/nametable.png';
 function success(s){return !!s?.finished&&!s.gaveUp&&s.turn>=16&&Array.isArray(s.board)&&s.board.length===10;}
 function areas(board){const counts={};for(const row of board)for(const type of row)if(type)counts[type]=(counts[type]||0)+1;return Object.entries(counts).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));}
 function updateLabels(){
  const ids={atlasBack:'back',atlasTitle:'title',atlasMapTitle:'map',atlasOverview:'overview',villageNamePrompt:'label',saveVillageName:'save',cancelVillageName:'cancel',atlasChange:'change',atlasRename:'rename',atlasNew:'new',atlasRetry:'retry'};
  for(const [id,key] of Object.entries(ids))byId(id).textContent=text(key);
  byId('atlasLanguage').textContent=window.TownxelI18n?.language==='tr'?'TR | EN':'EN | TR';
  byId('atlasLanguage').setAttribute('aria-label',window.TownxelI18n?.language==='tr'?'Switch to English':'Türkçeye geç');
  byId('villageAreaNote').textContent=text('area')+' '+text('footprint');
  byId('villageNameInput').placeholder=text('placeholder');byId('villagePreview').setAttribute('aria-label',text('title'));
  byId('villageMap').setAttribute('aria-label',text('map'));
  if(snapshot){byId('villageAreaList').replaceChildren(...areas(snapshot.board).map(([type,count])=>{const li=document.createElement('li'),img=document.createElement('img'),label=document.createElement('span'),value=document.createElement('strong');img.src=window.TOWNXEL_CONFIG.tiles[type];img.alt='';label.textContent=words[type]?text(type):type;value.textContent=count+' km²';li.append(img,label,value);return li;}));}
  setStatus(statusKey);updateSign();
  const result=byId('placeVillage');if(result)result.textContent=window.TownxelI18n?.language==='tr'?'Köyünü haritaya yerleştir':'Place your village';
 }
 function setStatus(key,error=false){statusKey=key;byId('atlasStatus').textContent=text(key);byId('atlasStatus').dataset.error=String(error||key==='invalid'||key==='error');}
 function updateSign(){byId('nameSignText').textContent=byId('villageNameInput').value.trim()||text('placeholder');}
 function loadImage(url){return new Promise(resolve=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>resolve(null);img.src=url;});}
 async function renderVillage(board){
  const types=[...new Set(board.flat().filter(Boolean))];const sprites=Object.fromEntries(await Promise.all(types.map(async t=>[t,await loadImage(window.TOWNXEL_CONFIG.tiles[t])])));
  const canvas=document.createElement('canvas');canvas.width=canvas.height=600;const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
  const colors={forest:'#5c8645',farm:'#c7a648',village:'#b98b5e',water:'#74acba',mountain:'#73766c',road:'#8d8063'};
  for(let y=0;y<10;y++)for(let x=0;x<10;x++){const type=board[y][x];ctx.fillStyle=type?colors[type]||'#b8a574':'#b8c386';ctx.fillRect(x*60,y*60,60,60);if(type&&sprites[type])ctx.drawImage(sprites[type],x*60,y*60,60,60);ctx.strokeStyle='#6b704533';ctx.strokeRect(x*60+.5,y*60+.5,59,59);}
  const preview=byId('villagePreview'),p=preview.getContext('2d');p.clearRect(0,0,600,360);p.imageSmoothingEnabled=false;p.save();p.translate(300,30);p.transform(.48,.24,-.48,.24,0,0);p.fillStyle='#3b2c1b';p.fillRect(0,12,600,600);p.drawImage(canvas,0,0);p.restore();return canvas.toDataURL('image/png');
 }
 function footprint(center){return [center[0]-side/2,center[1]-side/2,center[0]+side/2,center[1]+side/2];}
 function rectCorners(e){return [[e[0],e[1]],[e[2],e[1]],[e[2],e[3]],[e[0],e[3]]];}
 // Reject any coastline or hole boundary that enters the square, not just its center.
 function segmentHitsRect(a,b,e){let low=0,high=1;const dx=b[0]-a[0],dy=b[1]-a[1];for(const [p,q] of [[-dx,a[0]-e[0]],[dx,e[2]-a[0]],[-dy,a[1]-e[1]],[dy,e[3]-a[1]]]){if(p===0){if(q<0)return false;}else{const r=q/p;if(p<0)low=Math.max(low,r);else high=Math.min(high,r);if(low>high)return false;}}return true;}
 function polygonContainsRect(poly,e){if(!rectCorners(e).every(p=>poly.intersectsCoordinate(p)))return false;for(const ring of poly.getCoordinates())for(let i=1;i<ring.length;i++)if(segmentHitsRect(ring[i-1],ring[i],e))return false;return true;}
 function validLocation(center){
  const ll=ol.proj.transform(center,projection,'EPSG:4326');if(ll[0]<region[0]||ll[0]>region[2]||ll[1]<region[1]||ll[1]>region[3])return false;
  const extent=footprint(center);if(!rectCorners(extent).every(p=>{const c=ol.proj.transform(p,projection,'EPSG:4326');return c[0]>=region[0]&&c[0]<=region[2]&&c[1]>=region[1]&&c[1]<=region[3];}))return false;
  return countries.getFeatures().filter(f=>f.get('placeable')).some(f=>{const g=f.getGeometry();return (g.getType()==='MultiPolygon'?g.getPolygons():[g]).some(p=>polygonContainsRect(p,extent));});
 }
 function drawFootprint(center,valid){frameSource.clear();if(!center)return;const feature=new ol.Feature(ol.geom.Polygon.fromExtent(footprint(center)));feature.setStyle(new ol.style.Style({stroke:new ol.style.Stroke({color:valid?'#34623c':'#c13b32',width:3}),fill:new ol.style.Fill({color:valid?'#a7d97a44':'#d94d4144'})}));frameSource.addFeature(feature);}
 function overview(){if(map)map.getView().fit(ol.proj.transformExtent([4,54,32,71.5],'EPSG:4326',projection),{padding:[30,30,30,30],duration:250});}
 function setVillage(center){
  candidate=center.slice();named=false;byId('villageNameLabel').textContent='';if(marker)map.removeOverlay(marker);marker=null;
  const source=new ol.source.ImageStatic({url:boardURL,projection,imageExtent:footprint(center),interpolate:false});
  if(imageLayer)map.removeLayer(imageLayer);imageLayer=new ol.layer.Image({source,zIndex:5});map.addLayer(imageLayer);drawFootprint(center,true);
  map.getView().fit(footprint(center),{padding:[100,100,100,100],maxZoom:12,duration:300});byId('atlasChange').hidden=false;byId('atlasRename').hidden=false;openNaming();
 }
 function lockBackground(lock){for(const id of ['villageMap','atlasOverview','atlasChange','atlasRename','atlasNew'])byId(id).inert=lock;}
 function openNaming(){byId('villageNaming').hidden=false;lockBackground(true);byId('nameError').textContent='';updateSign();setTimeout(()=>byId('villageNameInput').focus(),30);}
 function closeNaming(){byId('villageNaming').hidden=true;lockBackground(false);byId('atlasRename').focus();}
 function cleanName(value){return value.normalize('NFC').replace(/[\u0000-\u001f\u007f<>]/g,'').replace(/\s+/g,' ').trim();}
 function setName(value){const name=cleanName(value);if(!name||Array.from(name).length>28||!/[\p{L}\p{N}]/u.test(name)){byId('nameError').textContent=text('badName');return false;}
  byId('villageNameInput').value=name;named=true;closeNaming();byId('villageNameLabel').textContent=name;setStatus('done');if(marker)map.removeOverlay(marker);
  const label=document.createElement('div');label.className='atlas-marker';label.dataset.noTranslate='';label.textContent=name;marker=new ol.Overlay({element:label,position:[candidate[0],candidate[1]+side/2],positioning:'bottom-center',offset:[0,-8],stopEvent:false});map.addOverlay(marker);return true;
 }
 async function createMap(token){
  if(!window.ol||!window.proj4)throw new Error('Map library unavailable');
  proj4.defs(projection,'+proj=laea +lat_0=52 +lon_0=10 +x_0=4321000 +y_0=3210000 +ellps=GRS80 +units=m +no_defs');ol.proj.proj4.register(proj4);
  const response=await fetch('assets/scandinavia.geojson');if(!response.ok)throw new Error('Boundary data unavailable');const json=await response.json();if(token!==generation||root.hidden)return;
  if(map){map.setTarget(undefined);map.dispose();}imageLayer=null;marker=null;
  countries=new ol.source.Vector({features:new ol.format.GeoJSON().readFeatures(json,{dataProjection:'EPSG:4326',featureProjection:projection}),wrapX:false});
  const osm=new ol.source.OSM({wrapX:false,maxZoom:14});let mapTilesLoaded=false;osm.on('tileloadend',()=>{mapTilesLoaded=true;});osm.on('tileloaderror',()=>{if(!mapTilesLoaded&&statusKey==='choose')setStatus('tiles');});
  const countryLayer=new ol.layer.Vector({source:countries,style:f=>new ol.style.Style({fill:new ol.style.Fill({color:f.get('placeable')?'rgba(193,197,147,.23)':'rgba(93,101,94,.35)'}),stroke:new ol.style.Stroke({color:'#716242',width:1}),text:new ol.style.Text({text:f.get('name'),font:'15px Georgia',fill:new ol.style.Fill({color:'#352b1c'}),stroke:new ol.style.Stroke({color:'#f6ebcd',width:3}),overflow:false})})});
  frameSource=new ol.source.Vector({wrapX:false});
  map=new ol.Map({target:'villageMap',interactions:ol.interaction.defaults.defaults({onFocusOnly:false,mouseWheelZoom:true,pinchZoom:true,pinchRotate:false,altShiftDragRotate:false}),layers:[new ol.layer.Tile({source:osm}),countryLayer,new ol.layer.Vector({source:frameSource,zIndex:6})],view:new ol.View({projection,center:ol.proj.transform([17,63],'EPSG:4326',projection),zoom:4,minZoom:3,maxZoom:13,extent:ol.proj.transformExtent(region,'EPSG:4326',projection),multiWorld:false,enableRotation:false,smoothExtentConstraint:false,smoothResolutionConstraint:false,showFullExtent:false}),controls:ol.control.defaults.defaults({attributionOptions:{collapsible:false}}).extend([new ol.control.ScaleLine()])});
  map.on('pointermove',e=>{if(!e.dragging&&!candidate&&byId('villageNaming').hidden)drawFootprint(e.coordinate,validLocation(e.coordinate));});
  map.on('singleclick',e=>{if(!byId('villageNaming').hidden||named)return;if(!validLocation(e.coordinate)){setStatus('invalid',true);drawFootprint(e.coordinate,false);return;}setVillage(e.coordinate);});
  resizeObserver?.disconnect();resizeObserver=new ResizeObserver(()=>{if(map&&!root.hidden)map.updateSize();});resizeObserver.observe(byId('villageMap'));
  map.updateSize();overview();setStatus('choose');byId('atlasRetry').hidden=true;
 }
 async function open(s){
  if(!success(s))return false;const token=++generation;lastFocus=document.activeElement;snapshot=JSON.parse(JSON.stringify(s));candidate=null;named=false;boardURL=null;
  const dialog=byId('dialog');if(dialog.open)dialog.close();byId('gameScreen').hidden=true;byId('menuScreen').hidden=true;byId('reportBug').hidden=true;byId('language').hidden=true;document.body.dataset.screen='atlas';root.hidden=false;
  byId('villageNameInput').value='';byId('villageNameLabel').textContent='';byId('atlasChange').hidden=true;byId('atlasRename').hidden=true;byId('atlasRetry').hidden=true;byId('villageNaming').hidden=true;lockBackground(false);statusKey='loading';updateLabels();byId('atlasBack').focus();
  try{boardURL=await renderVillage(snapshot.board);if(token!==generation||root.hidden)return false;await createMap(token);}catch(error){if(token===generation&&!root.hidden){setStatus('error',true);byId('atlasRetry').hidden=false;}}return true;
 }
 function hide(){if(root.hidden)return;++generation;root.hidden=true;byId('language').hidden=false;resizeObserver?.disconnect();if(map){map.setTarget(undefined);map.dispose();map=null;}candidate=null;snapshot=null;}
 byId('villageNameInput').addEventListener('input',()=>{byId('nameError').textContent='';updateSign();});
 byId('villageNameForm').onsubmit=e=>{e.preventDefault();setName(byId('villageNameInput').value);};
 byId('cancelVillageName').onclick=closeNaming;byId('atlasRename').onclick=openNaming;byId('atlasOverview').onclick=overview;
 byId('atlasChange').onclick=()=>{candidate=null;named=false;if(imageLayer){map.removeLayer(imageLayer);imageLayer=null;}if(marker){map.removeOverlay(marker);marker=null;}frameSource.clear();byId('villageNameLabel').textContent='';byId('atlasRename').hidden=true;byId('atlasChange').hidden=true;setStatus('choose');};
 byId('atlasLanguage').onclick=()=>byId('language').click();byId('atlasHome').onclick=()=>window.TownxelMenus.show('home');byId('atlasNew').onclick=()=>window.TownxelMenus.show('start');byId('atlasRetry').onclick=()=>open(snapshot);
 byId('atlasBack').onclick=()=>{hide();window.TownxelMenus.show('game');window.Townxel.showResults();};
 byId('villageNaming').addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeNaming();}if(e.key==='Tab'){const nodes=[byId('villageNameInput'),byId('saveVillageName'),byId('cancelVillageName'),byId('atlasLanguage')];const i=nodes.indexOf(document.activeElement);e.preventDefault();nodes[(i+(e.shiftKey?-1:1)+nodes.length)%nodes.length].focus();}});
 document.addEventListener('townxel-language-change',updateLabels);
 window.TownxelAtlas={open,hide,success,areas,footprint,polygonContainsRect,segmentHitsRect,cleanName};
})();
