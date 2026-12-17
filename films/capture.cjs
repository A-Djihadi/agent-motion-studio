const {chromium}=require('playwright'), {spawn}=require('node:child_process'), {once}=require('node:events');
const [id,width,height,duration]=process.argv.slice(2).map(Number);
(async()=>{
 const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try {
 const page=await browser.newPage({viewport:{width,height}});
 await page.setContent('<style>body{margin:0;overflow:hidden}</style>');
 if(id===4){const fs=require('node:fs');const p='node_modules/three/build/';
 const core='data:text/javascript;base64,'+fs.readFileSync(p+'three.core.js').toString('base64');
 await page.addScriptTag({type:'importmap',content:JSON.stringify({imports:{'./three.core.js':core,three:core}})});
 const source=fs.readFileSync(p+'three.module.js','utf8').replaceAll('./three.core.js',core);
 await page.evaluate(async s=>{window.THREE=await import(URL.createObjectURL(new Blob([s],{type:'text/javascript'})))},source);
 }else await page.addScriptTag({path:'node_modules/gsap/dist/gsap.min.js'});
 await page.addScriptTag({path:__dirname+'/scene.js'});await page.waitForFunction(()=>window.draw!==undefined,null,{timeout:3000});
 const enc=spawn('ffmpeg',['-v','error','-f','image2pipe','-framerate','30','-i','-','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','16',process.argv[6]],{stdio:['pipe','inherit','inherit']});
 const done=once(enc,'exit');
 for(let f=0;f<duration*30;f++){
  const data=await page.evaluate(t=>window.draw(t),f/30);
  const b=data?Buffer.from(data.split(',')[1],'base64'):await page.screenshot({type:'jpeg',quality:96});
  if(!enc.stdin.write(b))await once(enc.stdin,'drain');
 }
 enc.stdin.end();if((await done)[0])throw Error('ffmpeg');
 }finally{await browser.close()}
})();
