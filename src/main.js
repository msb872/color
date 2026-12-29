
import './style.css';

const $ = (s, r=document) => r.querySelector(s);
function readStoredPalettes(){try{const value=JSON.parse(localStorage.getItem('cp-palettes')||'[]');return Array.isArray(value)?value:[];}catch{return [];}}
const state = { image:null, imageUrl:'', palette:[], saved:readStoredPalettes(), compareA:null, compareB:null, lang:localStorage.getItem('cp-lang')||'fa', theme:localStorage.getItem('cp-theme')||'dark', eyedrop:false };
const fa = {
 brand:'COLOR PRO', sub:'آزمایشگاه حرفه‌ای رنگ', navAnalyze:'تحلیل تصویر', navPalettes:'پالت‌های ذخیره‌شده', navCompare:'مقایسه تصاویر', navAbout:'درباره برنامه',
 uploadTitle:'تصویرت را وارد کن', uploadDesc:'یک تصویر را بکش و رها کن یا از دستگاه انتخاب کن', choose:'انتخاب تصویر', count:'تعداد رنگ‌ها', extract:'استخراج رنگ‌ها',
 empty:'هنوز تصویری انتخاب نشده', emptyHint:'برای شروع، یک تصویر بارگذاری کن.', palette:'پالت استخراج‌شده', models:'اطلاعات رنگ', harmony:'هارمونی رنگ', saved:'پالت‌های من',
 save:'ذخیره پالت', json:'خروجی JSON', png:'خروجی PNG', sample:'نمونه‌برداری از تصویر', compare:'مقایسه تصاویر', imageA:'تصویر اول', imageB:'تصویر دوم',
 compareHint:'دو تصویر انتخاب کن تا پالت رنگی آن‌ها را کنار هم ببینی.', noSaved:'هنوز پالتی ذخیره نکرده‌ای.', light:'روشن', dark:'تیره', language:'English',
 copied:'کپی شد', savedOk:'پالت ذخیره شد', removed:'پالت حذف شد', noImage:'ابتدا تصویر انتخاب کن.', error:'خواندن تصویر ممکن نشد.',
 pick:'روی تصویر کلیک کن تا رنگ همان نقطه استخراج شود.', complementary:'مکمل', analogous:'هم‌جوار', triadic:'سه‌گانه', split:'مکمل شکسته',
 percent:'سهم تقریبی', name:'نام', date:'تاریخ', delete:'حذف', clear:'پاک‌سازی', aboutText:'Color Pro یک ابزار مستقل برای استخراج، بررسی و مدیریت رنگ‌های تصاویر است. پردازش تصاویر به‌صورت محلی روی دستگاه انجام می‌شود.',
 footer:'پردازش تصاویر روی دستگاه شما انجام می‌شود؛ فایل‌ها به سرور ارسال نمی‌شوند.'
};
const en = {
 brand:'COLOR PRO', sub:'Professional Color Lab', navAnalyze:'Image analysis', navPalettes:'Saved palettes', navCompare:'Compare images', navAbout:'About',
 uploadTitle:'Import an image', uploadDesc:'Drop an image here or choose it from your device', choose:'Choose image', count:'Color count', extract:'Extract colors',
 empty:'No image selected', emptyHint:'Upload an image to get started.', palette:'Extracted palette', models:'Color details', harmony:'Color harmony', saved:'My palettes',
 save:'Save palette', json:'Export JSON', png:'Export PNG', sample:'Sample a pixel', compare:'Compare images', imageA:'Image one', imageB:'Image two',
 compareHint:'Choose two images to compare their color palettes.', noSaved:'No saved palettes yet.', light:'Light', dark:'Dark', language:'فارسی',
 copied:'Copied', savedOk:'Palette saved', removed:'Palette removed', noImage:'Choose an image first.', error:'Could not read this image.',
 pick:'Click the image to sample its color.', complementary:'Complementary', analogous:'Analogous', triadic:'Triadic', split:'Split complementary',
 percent:'Approx. share', name:'Name', date:'Date', delete:'Delete', clear:'Clear', aboutText:'Color Pro is an offline-first tool to extract, inspect and manage image colors. Image processing happens locally on your device.',
 footer:'Images are processed on your device; files are not uploaded.'
};
const t = k => (state.lang==='fa'?fa:en)[k]||k;
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderShell(){
 document.documentElement.lang=state.lang; document.documentElement.dir=state.lang==='fa'?'rtl':'ltr'; document.body.dataset.theme=state.theme;
 $('#app').innerHTML=`<div class="app-shell">
 <aside class="sidebar"><div class="brand"><div class="brand-mark"><i></i><i></i><i></i><i></i></div><div><b>${t('brand')}</b><small>${t('sub')}</small></div></div>
 <nav><button class="nav-item active" data-view="analyze"><span>◈</span>${t('navAnalyze')}</button><button class="nav-item" data-view="saved"><span>▦</span>${t('navPalettes')} <em>${state.saved.length}</em></button><button class="nav-item" data-view="compare"><span>◫</span>${t('navCompare')}</button><button class="nav-item" data-view="about"><span>ⓘ</span>${t('navAbout')}</button></nav>
 <div class="sidebar-bottom"><div class="privacy"><span class="privacy-dot"></span><span>${t('footer')}</span></div><div class="sidebar-actions"><button id="langBtn" class="small-btn">${t('language')}</button><button id="themeBtn" class="small-btn">${state.theme==='dark'?'☼':'☾'} ${state.theme==='dark'?t('light'):t('dark')}</button></div></div></aside>
 <main class="main"><header class="topbar"><div><div class="eyebrow">COLOR INTELLIGENCE / 02.0</div><h1 id="pageTitle">${t('navAnalyze')}</h1></div><div class="top-actions"><span class="status-pill"><i></i> ${state.lang==='fa'?'آفلاین و خصوصی':'Offline & private'}</span><button class="icon-btn mobile-theme" id="themeBtn2" aria-label="Theme">◐</button></div></header>
 <section id="view" class="view"></section><footer class="mobile-footer">COLOR PRO <span>•</span> ${state.lang==='fa'?'آزمایشگاه رنگ':'Color Lab'}</footer></main></div>`;
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>navigate(b.dataset.view));
 $('#themeBtn').onclick=toggleTheme; $('#themeBtn2').onclick=toggleTheme; $('#langBtn').onclick=toggleLang;
 navigate('analyze');
}
function toggleTheme(){state.theme=state.theme==='dark'?'light':'dark';localStorage.setItem('cp-theme',state.theme);renderShell();}
function toggleLang(){state.lang=state.lang==='fa'?'en':'fa';localStorage.setItem('cp-lang',state.lang);renderShell();}
function navigate(view){
 document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
 $('#pageTitle').textContent=t(({analyze:'navAnalyze',saved:'navPalettes',compare:'navCompare',about:'navAbout'})[view]);
 if(view==='analyze') renderAnalyze(); if(view==='saved') renderSaved(); if(view==='compare') renderCompare(); if(view==='about') renderAbout();
}
function renderAnalyze(){
 $('#view').innerHTML=`<div class="workspace">
 <section class="upload-card panel"><div class="section-heading"><div><span class="kicker">01 / IMPORT</span><h2>${t('uploadTitle')}</h2><p>${t('uploadDesc')}</p></div><span class="step-icon">↥</span></div>
 <label class="dropzone" id="dropzone"><input type="file" id="imageFile" accept="image/*" hidden><div class="upload-symbol">＋</div><b>${t('choose')}</b><span>${state.lang==='fa'?'JPG، PNG، WEBP و سایر تصاویر':'JPG, PNG, WEBP and other images'}</span></label>
 <div class="controls-row"><label class="count-control">${t('count')} <input id="colorCount" type="number" min="2" max="30" value="8"></label><button id="extractBtn" class="primary-btn" ${state.image?'':'disabled'}>${t('extract')} <span>↗</span></button></div></section>
 <section class="image-stage panel"><div class="section-heading"><div><span class="kicker">02 / CANVAS</span><h2>${state.image?esc(state.image.name):t('empty')}</h2><p>${state.image?t('pick'):t('emptyHint')}</p></div>${state.image?'<button id="sampleBtn" class="ghost-btn">⌖ '+t('sample')+'</button>':''}</div>
 <div class="preview-wrap ${state.image?'has-image':''}" id="previewWrap">${state.image?'<img id="previewImage" alt="Preview">':'<div class="empty-art"><div class="art-circle c1"></div><div class="art-circle c2"></div><div class="art-circle c3"></div><span>COLOR<br>STUDIO</span></div>'}</div></section>
 </div><section class="results-area" id="resultsArea">${state.palette.length?resultsMarkup():emptyResults()}</section>`;
 const input=$('#imageFile'),drop=$('#dropzone');
 input.onchange=e=>{if(e.target.files[0])loadImage(e.target.files[0]);};
 drop.ondragover=e=>{e.preventDefault();drop.classList.add('dragging')}; drop.ondragleave=()=>drop.classList.remove('dragging');
 drop.ondrop=e=>{e.preventDefault();drop.classList.remove('dragging');if(e.dataTransfer.files[0])loadImage(e.dataTransfer.files[0]);};
 $('#extractBtn').onclick=extract;
 if(state.image){$('#previewImage').src=state.imageUrl;$('#sampleBtn').onclick=()=>{state.eyedrop=!state.eyedrop;$('#sampleBtn').classList.toggle('selected',state.eyedrop);};$('#previewImage').onclick=samplePixel;}
 bindResults();
}
function emptyResults(){return `<div class="empty-results"><span>◌</span><b>${state.lang==='fa'?'نتایج تحلیل اینجا نمایش داده می‌شوند':'Analysis results will appear here'}</b><small>${state.lang==='fa'?'پس از انتخاب تصویر، استخراج رنگ را بزنید.':'Select an image and extract its colors.'}</small></div>`;}
function loadImage(file){
 if(!file.type.startsWith('image/')){alert(t('error'));return;}
 if(state.imageUrl)URL.revokeObjectURL(state.imageUrl);
 state.image=file;state.imageUrl=URL.createObjectURL(file);state.palette=[];renderAnalyze();
}
function extract(){
 if(!state.image){alert(t('noImage'));return;}
 const img=$('#previewImage'); if(!img||!img.complete){alert(t('error'));return;}
 const count=Math.max(2,Math.min(30,Number($('#colorCount').value)||8));
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});
 const scale=Math.min(1,180/Math.max(img.naturalWidth,img.naturalHeight));canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
 ctx.drawImage(img,0,0,canvas.width,canvas.height);
 const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
 const pixels=[];for(let i=0;i<data.length;i+=4*2){if(data[i+3]>100)pixels.push([data[i],data[i+1],data[i+2]]);}
 state.palette=quantize(pixels,count);renderAnalyze();
}
function quantize(pixels,k){
 let buckets=[pixels];const variance=arr=>{let sums=[0,0,0],sq=[0,0,0];arr.forEach(p=>p.forEach((v,i)=>{sums[i]+=v;sq[i]+=v*v;}));return sq.map((v,i)=>v/arr.length-(sums[i]/arr.length)**2);};
 while(buckets.length<k){let idx=-1,best=-1,axis=0; buckets.forEach((b,i)=>{if(b.length<2)return;const v=variance(b),a=v.indexOf(Math.max(...v));if(v[a]*b.length>best){best=v[a]*b.length;idx=i;axis=a;}});if(idx<0)break;
 const b=buckets.splice(idx,1)[0].sort((x,y)=>x[axis]-y[axis]),mid=Math.floor(b.length/2);buckets.push(b.slice(0,mid),b.slice(mid));}
 return buckets.map(b=>{const avg=[0,0,0];b.forEach(p=>p.forEach((v,i)=>avg[i]+=v));return {rgb:avg.map(v=>Math.round(v/b.length)),share:b.length/pixels.length*100};}).sort((a,b)=>b.share-a.share);
}
function rgbHex([r,g,b]){return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();}
function rgbHsl([r,g,b]){r/=255;g/=255;b/=255;const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;let h=0,s=0,l=(max+min)/2;if(d){s=d/(1-Math.abs(2*l-1));switch(max){case r:h=((g-b)/d)%6;break;case g:h=(b-r)/d+2;break;default:h=(r-g)/d+4;}h*=60;if(h<0)h+=360;}return [Math.round(h),Math.round(s*100),Math.round(l*100)];}
function rgbHsv([r,g,b]){r/=255;g/=255;b/=255;const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;let h=0;if(d){if(max===r)h=((g-b)/d)%6;else if(max===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360;}return [Math.round(h),Math.round(max===0?0:d/max*100),Math.round(max*100)];}
function rgbCmyk([r,g,b]){const R=r/255,G=g/255,B=b/255,K=1-Math.max(R,G,B);if(K>=1)return [0,0,0,100];return [Math.round((1-R-K)/(1-K)*100),Math.round((1-G-K)/(1-K)*100),Math.round((1-B-K)/(1-K)*100),Math.round(K*100)];}
function details(rgb){return {hex:rgbHex(rgb),rgb:`rgb(${rgb.join(', ')})`,hsl:`hsl(${rgbHsl(rgb).join(', ')})`,hsv:`hsv(${rgbHsv(rgb).join(', ')})`,cmyk:`cmyk(${rgbCmyk(rgb).join(', ')})`};}
function resultsMarkup(){return `<div class="results-head"><div><span class="kicker">03 / ANALYSIS</span><h2>${t('palette')}</h2></div><div class="result-actions"><button class="ghost-btn" id="saveBtn">＋ ${t('save')}</button><button class="ghost-btn" id="jsonBtn">↓ JSON</button><button class="ghost-btn" id="pngBtn">▧ PNG</button><button class="ghost-btn" id="svgBtn">◇ SVG</button><button class="ghost-btn" id="cssBtn">⧉ CSS</button><button class="ghost-btn" id="pdfBtn">▤ PDF</button></div></div>
 <div class="palette-grid">${state.palette.map((c,i)=>{const d=details(c.rgb);return `<article class="color-card"><button class="swatch" style="--swatch:${d.hex}" data-copy="${d.hex}" aria-label="Copy ${d.hex}"><span class="swatch-index">${String(i+1).padStart(2,'0')}</span><span class="copy-hint">⧉</span></button><div class="color-meta"><b>${d.hex}</b><span>${t('percent')} ${c.share.toFixed(1)}%</span><div class="share-track"><i style="width:${c.share}%"></i></div></div></article>`;}).join('')}</div>
 <div class="detail-layout"><section class="panel detail-panel"><div class="section-heading"><div><span class="kicker">04 / COLOR DATA</span><h2>${t('models')}</h2></div></div><div class="model-table">${state.palette.map((c,i)=>{const d=details(c.rgb);return `<div class="model-row"><span class="model-color" style="background:${d.hex}"></span><b>${d.hex}</b><span>${d.rgb}</span><span>${d.hsl}</span><span>${d.hsv}</span><span>${d.cmyk}</span><button class="copy-btn" data-copy="${d.hex}">⧉</button></div>`;}).join('')}</div></section>
 <section class="panel harmony-panel"><div class="section-heading"><div><span class="kicker">05 / COLOR THEORY</span><h2>${t('harmony')}</h2></div></div><div id="harmonyContent">${harmonyMarkup()}</div></section></div>`;}
function harmonyMarkup(){if(!state.palette.length)return '';const base=rgbHsl(state.palette[0].rgb);const modes=[['complementary',[0,180]],['analogous',[-30,0,30]],['triadic',[0,120,240]],['split',[-150,0,150]]];return modes.map(([key,angles])=>`<div class="harmony-group"><label>${t(key)}</label><div class="harmony-swatches">${angles.map(a=>{const h=(base[0]+a+360)%360;return `<span style="background:hsl(${h} ${base[1]}% ${base[2]}%)" title="HSL ${h} ${base[1]}% ${base[2]}%"></span>`}).join('')}</div></div>`).join('');}
function bindResults(){
 document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copyText(b.dataset.copy));
 if($('#saveBtn'))$('#saveBtn').onclick=savePalette;
 if($('#jsonBtn'))$('#jsonBtn').onclick=exportJSON;
 if($('#pngBtn'))$('#pngBtn').onclick=exportPNG;
 if($('#svgBtn'))$('#svgBtn').onclick=exportSVG;
 if($('#cssBtn'))$('#cssBtn').onclick=copyCSS;
 if($('#pdfBtn'))$('#pdfBtn').onclick=printPalette;
}
async function copyText(text){try{await navigator.clipboard.writeText(text);}catch{const x=document.createElement('textarea');x.value=text;document.body.append(x);x.select();document.execCommand('copy');x.remove();}toast(t('copied'));}
function savePalette(){const item={id:Date.now(),name:state.image?.name||'Palette',date:new Date().toLocaleString(),colors:state.palette};state.saved.unshift(item);localStorage.setItem('cp-palettes',JSON.stringify(state.saved));toast(t('savedOk'));renderShell();}
function exportJSON(){download('color-pro-palette.json',JSON.stringify({source:state.image?.name,createdAt:new Date().toISOString(),colors:state.palette.map(c=>({ ...details(c.rgb),rgbValues:c.rgb,sharePercent:Number(c.share.toFixed(2))}))},null,2),'application/json');}
function exportPNG(){const c=document.createElement('canvas'),ctx=c.getContext('2d');c.width=1200;c.height=260;ctx.fillStyle=getComputedStyle(document.body).getPropertyValue('--panel').trim()||'#fff';ctx.fillRect(0,0,c.width,c.height);const w=1200/state.palette.length;state.palette.forEach((p,i)=>{ctx.fillStyle=rgbHex(p.rgb);ctx.fillRect(i*w,0,w,190);ctx.fillStyle=state.theme==='dark'?'#fff':'#111827';ctx.font='bold 22px sans-serif';ctx.fillText(rgbHex(p.rgb),i*w+18,225);});c.toBlob(b=>download('color-pro-palette.png',b,'image/png'));}
function paletteCSS(){return ':root {\\n'+state.palette.map((p,i)=>'  --color-'+(i+1)+': '+rgbHex(p.rgb)+';').join('\\n')+'\\n}';}
function copyCSS(){copyText(paletteCSS());}
function exportSVG(){
 const w=1200,h=330,n=state.palette.length,cell=w/n;
 const blocks=state.palette.map((p,i)=>{const hex=rgbHex(p.rgb),x=i*cell;return '<rect x="'+x+'" y="0" width="'+cell+'" height="220" fill="'+hex+'"/><text x="'+(x+18)+'" y="260" font-size="22" font-family="Arial" fill="'+(rgbHsl(p.rgb)[2]>55?'#172033':'#ffffff')+'">'+hex+'</text><text x="'+(x+18)+'" y="292" font-size="15" font-family="Arial" fill="#7b8495">'+p.share.toFixed(1)+'%</text>';}).join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" fill="'+(state.theme==='dark'?'#121a2c':'#ffffff')+'"/>'+blocks+'</svg>';
 download('color-pro-palette.svg',svg,'image/svg+xml');
}
function printPalette(){
 const rows=state.palette.map((p,i)=>{const d=details(p.rgb);return '<tr><td><span style="display:inline-block;width:34px;height:22px;background:'+d.hex+';vertical-align:middle;border:1px solid #aaa"></span></td><td>'+d.hex+'</td><td>'+d.rgb+'</td><td>'+d.hsl+'</td><td>'+p.share.toFixed(1)+'%</td></tr>';}).join('');
 const w=window.open('','_blank');if(!w){toast(state.lang==='fa'?'اجازه بازشدن پنجره چاپ را بدهید':'Allow the print window');return;}
 w.document.write('<!doctype html><html lang="'+state.lang+'"><meta charset="utf-8"><title>COLOR PRO</title><style>body{font-family:Arial,sans-serif;padding:30px;color:#172033}h1{font-size:24px}table{border-collapse:collapse;width:100%;margin-top:24px}td,th{border:1px solid #ddd;padding:12px;text-align:left;font-size:13px}th{background:#f2f4f8}</style><h1>COLOR PRO · '+(state.lang==='fa'?'گزارش پالت رنگ':'Color palette report')+'</h1><p>'+new Date().toLocaleString()+'</p><table><thead><tr><th>Color</th><th>HEX</th><th>RGB</th><th>HSL</th><th>Share</th></tr></thead><tbody>'+rows+'</tbody></table><script>window.onload=()=>window.print()<\\/script></html>');
 w.document.close();
}
function download(name,data,type){const blob=data instanceof Blob?data:new Blob([data],{type});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
function samplePixel(e){if(!state.eyedrop)return;const img=e.currentTarget,rect=img.getBoundingClientRect(),x=Math.round((e.clientX-rect.left)/rect.width*img.naturalWidth),y=Math.round((e.clientY-rect.top)/rect.height*img.naturalHeight),c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const ctx=c.getContext('2d');ctx.drawImage(img,0,0);const rgb=[...ctx.getImageData(x,y,1,1).data].slice(0,3);state.palette.unshift({rgb,share:0});state.palette=state.palette.slice(0,30);state.eyedrop=false;renderAnalyze();toast(rgbHex(rgb));}
function renderSaved(){
 $('#view').innerHTML=`<div class="page-intro"><span class="kicker">YOUR COLLECTION</span><h2>${t('saved')}</h2><p>${state.lang==='fa'?'پالت‌های ذخیره‌شده روی همین دستگاه نگهداری می‌شوند.':'Saved palettes stay on this device.'}</p></div>${state.saved.length?`<div class="saved-grid">${state.saved.map(p=>`<article class="saved-card panel"><div class="saved-strip">${p.colors.map(c=>`<i style="background:${rgbHex(c.rgb)}"></i>`).join('')}</div><div class="saved-info"><b>${esc(p.name)}</b><small>${esc(p.date)}</small></div><div class="saved-buttons"><button data-load="${p.id}" class="ghost-btn">${state.lang==='fa'?'مشاهده':'Open'}</button><button data-delete="${p.id}" class="danger-btn">${t('delete')}</button></div></article>`).join('')}</div>`:`<div class="empty-results"><span>▦</span><b>${t('noSaved')}</b></div>`}`;
 document.querySelectorAll('[data-load]').forEach(b=>b.onclick=()=>{const p=state.saved.find(x=>x.id==b.dataset.load);state.palette=p.colors;renderShell();});
 document.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{state.saved=state.saved.filter(x=>x.id!=b.dataset.delete);localStorage.setItem('cp-palettes',JSON.stringify(state.saved));renderShell();toast(t('removed'));});
}
function renderCompare(){
 $('#view').innerHTML=`<div class="page-intro"><span class="kicker">SIDE BY SIDE / 06</span><h2>${t('compare')}</h2><p>${t('compareHint')}</p></div><div class="compare-grid"><section class="panel compare-card"><h3>${t('imageA')}</h3><label class="dropzone compact"><input type="file" id="compareA" accept="image/*" hidden><b>＋ ${t('choose')}</b></label><div id="comparePreviewA" class="compare-preview"></div><div id="comparePaletteA" class="mini-palette"></div></section><section class="panel compare-card"><h3>${t('imageB')}</h3><label class="dropzone compact"><input type="file" id="compareB" accept="image/*" hidden><b>＋ ${t('choose')}</b></label><div id="comparePreviewB" class="compare-preview"></div><div id="comparePaletteB" class="mini-palette"></div></section></div>`;
 ['A','B'].forEach(side=>$('#compare'+side).onchange=e=>{const f=e.target.files[0];if(!f)return;const url=URL.createObjectURL(f),img=new Image();img.onload=()=>{const c=document.createElement('canvas'),ctx=c.getContext('2d');c.width=100;c.height=100;ctx.drawImage(img,0,0,100,100);const d=ctx.getImageData(0,0,100,100).data,p=[];for(let i=0;i<d.length;i+=8)p.push([d[i],d[i+1],d[i+2]]);const pal=quantize(p,6);$('#comparePreview'+side).innerHTML=`<img src="${url}" alt="">` ;$('#comparePalette'+side).innerHTML=pal.map(x=>`<i title="${rgbHex(x.rgb)}" style="background:${rgbHex(x.rgb)}"></i>`).join('');};img.src=url;});
}
function renderAbout(){$('#view').innerHTML=`<div class="about-card panel"><div class="brand-mark large"><i></i><i></i><i></i><i></i></div><span class="kicker">COLOR INTELLIGENCE / 2.0</span><h2>COLOR PRO</h2><p>${t('aboutText')}</p><div class="about-stats"><div><b>100%</b><small>${state.lang==='fa'?'پردازش محلی':'Local processing'}</small></div><div><b>5</b><small>${state.lang==='fa'?'مدل رنگی':'Color models'}</small></div><div><b>PWA</b><small>${state.lang==='fa'?'قابل نصب':'Installable'}</small></div></div></div>`;}
function toast(msg){let el=$('#toast');if(!el){el=document.createElement('div');el.id='toast';el.className='toast';document.body.append(el);}el.textContent=msg;el.classList.add('show');clearTimeout(window._toastTimer);window._toastTimer=setTimeout(()=>el.classList.remove('show'),1800);}
renderShell();
if('serviceWorker'in navigator && location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
