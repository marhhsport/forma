const $=id=>document.getElementById(id),icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
for(let i=0;i<27;i++)$('waves').innerHTML+='<path d="M-20 '+(145+i*8)+' C200 '+(120+i*14)+' 165 '+(475-i*5)+' 510 310 S1180 '+(520-i*15)+' 1460 '+(160+i*9)+'"/>'
function theme(dark){document.body.classList.toggle('dark',dark);$('theme').innerHTML=icon(dark?'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1':'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z')}
theme(true);$('theme').onclick=()=>theme(!document.body.classList.contains('dark'))
const groups=[
['Аудио','MP3 WAV FLAC M4A AAC OGG OPUS','MP3 WAV OGG','#8551f6','M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4'],
['Видео','MP4 MOD MOV WEBM MKV','MP4 WEBM MKV MOV MP3 WAV','#3989f5','M5 4H19Q22 4 22 7V17Q22 20 19 20H5Q2 20 2 17V7Q2 4 5 4M10 9v6l5-3Z'],
['Изображения','JPG PNG WEBP GIF BMP AVIF','JPG PNG WEBP PDF','#14ad82','M5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 5 3M4 17l5-5 4 4 4-5 4 4M10 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0'],
['Документы','PDF DOCX TXT MD','PDF DOCX TXT','#f58a39','M5 3Q5 2 7 2H14L20 8V20Q20 22 18 22H7Q5 22 5 20ZM14 2V8H20M9 12H16M9 16H15']]
const dialog=document.querySelector('dialog'),show=html=>{document.querySelector('article').innerHTML=html;dialog.showModal()}
const info=([name,a,b],i)=>'<h2>'+name+'</h2>Исходный файл · '+a+'<br>Результат · '+b+'<small>'+['Доступность кодеков зависит от браузера.','MOD — видео с камеры MPEG-2. Для MOD доступны MP4, MOV, MKV, MP3 и WAV. Можно извлечь звук в MP3 или WAV. Нужна поддержка кодеков браузером.','У анимации сохраняется первый кадр. Прозрачный фон в JPG и PDF станет белым.','Переносится только текст, без оформления и картинок. Распознавание сканов недоступно.'][i]+'</small>'
groups.forEach((g,i)=>{const btn=document.createElement('button');btn.innerHTML='<i style="color:'+g[3]+'">'+icon(g[4])+'</i><div>'+g[0]+'<small>'+g[1].split(' ').slice(0,3).join(', ')+', …</small></div><b>›</b>';btn.onclick=()=>show(info(g,i)+'<button class="primary" id="browse">Выбрать файл</button>');$('cards').append(btn)})
$('formats').onclick=()=>show(groups.map(info).join(''))
$('help').onclick=()=>show('<h2>Как это работает?</h2><ol><li>Выберите один файл или перетащите его в рамку.</li><li>Выберите формат и нажмите «Конвертировать».</li><li>Когда обработка завершится, скачайте файл.</li></ol><small>Оставьте вкладку открытой. Большим файлам может не хватить памяти. Для видео рекомендуем Chrome или Edge.</small>')
dialog.onclick=e=>{if(e.target.id==='browse'){dialog.close();$('file').click()}}
let file,index,url,busy=false
const reset=()=>{if(url)URL.revokeObjectURL(url);$('save').hidden=true;$('go').hidden=false;$('msg').textContent=''}
$('pick').onclick=$('reset').onclick=()=>$('file').click()
$('file').accept='.'+groups.map(g=>g[1]).join(' ').toLowerCase().split(' ').join(',.')+',.jpeg'
$('file').onchange=e=>{load(e.target.files[0]);e.target.value=''}
$('target').onchange=reset
window.ondragover=e=>{e.preventDefault();$('drop').classList.add('over')}
window.ondragleave=()=>$('drop').classList.remove('over')
window.ondrop=e=>{e.preventDefault();window.ondragleave();load(e.dataTransfer.files[0])}
function load(f){
 if(!f||busy)return
 reset();const ext=f.name.split('.').pop().toUpperCase().replace(/^JPEG$/,'JPG')
 index=groups.findIndex(g=>g[1].split(' ').includes(ext));file=f
 $('queue').hidden=index<0;$('start').hidden=index>=0
 if(index<0){$('msg').textContent='Формат не поддерживается. Выберите другой файл.';return}
 $('filename').textContent=f.name;$('size').textContent=(f.size/1048576).toFixed(2)+' МБ'+(index===3?' · Только текст, без оформления':ext==='GIF'?' · Только первый кадр':'')
 $('target').replaceChildren(...groups[index][2].split(' ').filter(t=>t!==ext&&!(ext==='MOD'&&t==='WEBM')).map(t=>new Option(t,t)))
}
$('go').onclick=async()=>{
 reset();busy=true;const button=$('go')
 button.disabled=$('target').disabled=$('reset').disabled=true;button.textContent='Обработка…'
 try{
 const t=$('target').value,blob=await convert(file,index,t,p=>button.textContent='Обработка · '+Math.round(p*100)+'%')
 if(!blob?.size)throw Error()
 url=URL.createObjectURL(blob);$('save').href=url;$('save').download=file.name.replace(/\.[^.]+$/,'')+'.'+t.toLowerCase();$('save').hidden=false;button.hidden=true
 }catch(e){console.error(e);$('msg').textContent=e.user|| (index<2?'Не удалось прочитать файл или обработать кодек. Попробуйте другой формат в Chrome или Edge.':'Не удалось прочитать файл. Проверьте формат и содержимое.')}
 finally{busy=false;button.disabled=$('target').disabled=$('reset').disabled=false;button.textContent='Конвертировать'}
}
function fail(user){throw Object.assign(Error(user),{user})}
let registered=false
export async function convert(f,i,t,progress=()=>{}){
 if(i===1&&/\.mod$/i.test(f.name)){
  const worker=new Worker(new URL('./mod-worker.js',import.meta.url))
  try{return await new Promise((resolve,reject)=>{
   const error=user=>reject(Object.assign(Error(user),{user}))
   const unavailable='Не удалось загрузить модуль MOD. Проверьте подключение и файлы сайта.'
   worker.onerror=()=>error('Ошибка модуля MOD. Проверьте файлы сайта и доступную память.')
   worker.onmessage=({data})=>{
    if(data.error)return error(data.error==='core'?unavailable:'Не удалось преобразовать MOD. Проверьте, что это видео MPEG-2 с камеры. Для MP3 и WAV нужна звуковая дорожка.')
    if(data.out)resolve(new Blob([data.out],{type:{MP4:'video/mp4',WEBM:'video/webm',MOV:'video/quicktime',MKV:'video/x-matroska',WAV:'audio/wav',MP3:'audio/mpeg'}[t]}))
    else if(Number.isFinite(data.progress))progress(data.progress)
   }
   worker.postMessage({file:f,target:t})
  })}finally{worker.terminate()}
 }
 if(i===2){
 const im=await createImageBitmap(f),c=document.createElement('canvas');c.width=im.width;c.height=im.height
 const ctx=c.getContext('2d');if(['JPG','PDF'].includes(t)){ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height)}
 ctx.drawImage(im,0,0);im.close()
 if(t==='PDF'){const {jsPDF}=await import('./lib.js'),p=new jsPDF({orientation:c.width>c.height?'l':'p'}),r=Math.min(p.internal.pageSize.width/c.width,p.internal.pageSize.height/c.height);p.addImage(c.toDataURL('image/jpeg',.95),'JPEG',0,0,c.width*r,c.height*r);return p.output('blob')}
 const mime='image/'+(t==='JPG'?'jpeg':t.toLowerCase()),out=await new Promise(r=>c.toBlob(r,mime,.94));if(out?.type!==mime)fail('Браузер не поддерживает этот формат.');return out
 }
 const m=await import('./lib.js')
 if(i===3)return documentFile(f,t,m)
 if(t==='MP3'&&!registered){m.registerMp3Encoder();registered=true}
 const F={MP3:m.Mp3OutputFormat,WAV:m.WavOutputFormat,OGG:m.OggOutputFormat,MP4:m.Mp4OutputFormat,WEBM:m.WebMOutputFormat,MKV:m.MkvOutputFormat,MOV:m.MovOutputFormat}[t]
 const input=new m.Input({source:new m.BlobSource(f),formats:m.ALL_FORMATS})
 try{
 const output=new m.Output({format:new F(),target:new m.BufferTarget()}),video=['MP4','WEBM','MKV','MOV'].includes(t)
 if(video&&!await input.getPrimaryVideoTrack())fail('В файле нет видеодорожки.')
 if(!video&&!await input.getPrimaryAudioTrack())fail('В файле нет звуковой дорожки.')
 const job=await m.Conversion.init({input,output,video:{discard:!video},audio:t==='OGG'?{codec:'opus'}:{}})
 if(!job.isValid||job.discardedTracks.some(x=>!['discarded_by_user','max_track_count_of_type_reached','max_track_count_reached'].includes(x.reason)))throw Error('codec')
 job.onProgress=progress;await job.execute();return new Blob([output.target.buffer],{type:output.format.mimeType})
 }finally{input.dispose()}
}
async function documentFile(f,t,m){
 let text=''
 if(/\.docx$/i.test(f.name)){
 const key='word/document.xml',xml=m.unzipSync(new Uint8Array(await f.arrayBuffer()),{filter:x=>x.name===key&&x.originalSize<30000000})[key]
 const doc=new DOMParser().parseFromString(m.strFromU8(xml),'application/xml')
 text=Array.from(doc.getElementsByTagNameNS('*','p'),p=>p.textContent).join('\n')
 }else if(/\.pdf$/i.test(f.name)){
 const pdf=await import('./pdf.min.mjs');pdf.GlobalWorkerOptions.workerSrc='./pdf.worker.min.mjs'
 const d=await pdf.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise
 try{for(let n=1;n<=d.numPages;n++){let page=await d.getPage(n);text+=(await page.getTextContent()).items.map(x=>x.str+(x.hasEOL?'\n':' ')).join('')+'\n'}}finally{await d.destroy()}
 }else text=await f.text()
 if(!text.trim())fail('Текст не найден. Для сканов требуется распознавание текста.')
 if(t==='TXT')return new Blob([text],{type:'text/plain;charset=utf-8'})
 if(t==='DOCX'){
 const lines=text.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').split(/\r?\n/).map(x=>'<w:p><w:r><w:t xml:space="preserve">'+x+'</w:t></w:r></w:p>').join('')
 const zip=m.zipSync({'[Content_Types].xml':m.strToU8('<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),'_rels/.rels':m.strToU8('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'),'word/document.xml':m.strToU8('<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+lines+'</w:body></w:document>')})
 return new Blob([zip],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})
 }
 const p=new m.jsPDF(),bytes=new Uint8Array(await(await fetch('DejaVuSans.ttf')).arrayBuffer())
 let binary='';for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192))
 p.addFileToVFS('font.ttf',btoa(binary));p.addFont('font.ttf','Local','normal');p.setFont('Local');p.setFontSize(12)
 let y=20;for(const line of p.splitTextToSize(text,170)){if(y>278){p.addPage();y=20}p.text(line,20,y);y+=6}
 return p.output('blob')
}
