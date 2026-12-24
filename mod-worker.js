importScripts('ffmpeg-core.js')
self.onmessage=async({data:{file,target}})=>{
 try{
 const parts=await Promise.all(['mod-core-00','mod-core-01'].map(async name=>{
   const r=await fetch(name)
   if(!r.ok)throw Error('core')
   return r.arrayBuffer()
 }))
 const core=await createFFmpegCore({wasmBinary:new Uint8Array(await new Blob(parts).arrayBuffer())})
 core.setProgress(({progress})=>{if(progress>0&&progress<=1)postMessage({progress})})
 const path='result.'+target.toLowerCase()
 core.FS.writeFile('camera.mod',new Uint8Array(await file.arrayBuffer()))
 const audio=['MP3','WAV'].includes(target)
 const args=audio?['-map','0:a:0','-vn','-c:a',target==='MP3'?'libmp3lame':'pcm_s16le']:
 ['-map','0:v:0','-map','0:a:0?','-vf','scale=trunc(iw/2)*2:trunc(ih/2)*2','-pix_fmt','yuv420p','-c:v','libx264','-preset','ultrafast','-crf','20','-c:a','aac']
 if(core.exec('-protocol_whitelist','file','-f','mpeg','-i','camera.mod',...args,path)!==0)throw Error('convert')
 const out=core.FS.readFile(path)
 postMessage({out},[out.buffer])
 }catch(e){postMessage({error:e.message||'convert'})}
}
