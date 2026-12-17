// Anodised enamel, two brass fasteners and a breathing signal.
const T=window.THREE,W=innerWidth,H=innerHeight;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(W<H?38:29,W/H,.1,80);
const gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
gl.setSize(1080,1080);camera.aspect=1;camera.fov=29;camera.updateProjectionMatrix();
const sheet=document.createElement('canvas');sheet.width=W;sheet.height=H;
const ctx=sheet.getContext('2d'),bg=ctx.createLinearGradient(0,0,W,H);
bg.addColorStop(0,'#adbfc3');bg.addColorStop(.55,'#f3efe7');bg.addColorStop(1,'#bcc7c5');
const enamel=0x143843, ivory=0xfff5dc,red=0xef4e20;
function part(g,color,x,y,z,metalness=.1){const obj=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:.43,metalness}));obj.position.set(x,y,z);scene.add(obj);return obj}
function rod(radius,length,color,y,z=0){return part(new T.CylinderGeometry(radius,radius,length,64),color,0,y,z,.32)}
rod(.139,3.8,enamel,-.32);rod(.146,.26,ivory,-.94);rod(.151,.12,red,-.89);
rod(.157,.17,enamel,1.56);rod(.159,.033,ivory,1.655);
const light=rod(.151,.27,red,1.81);light.material.emissive.set(0xff4205);
rod(.157,.045,enamel,1.96);
function plate(points,color,x,y,z,depth,bevel){const path=new T.Shape(points.map(p=>new T.Vector2(...p)));path.closePath();return part(new T.ExtrudeGeometry(path,{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:5}),color,x,y,z)}
const arrow=[[-1.28,-.43],[.93,-.43],[1.4,0],[.93,.43],[-1.28,.43]];
plate(arrow,enamel,0,.79,.16,.13,.048);
plate([[-.31,-.16],[-.07,.2],[.02,.06],[.12,.18],[.34,-.16]],ivory,-.79,.79,.34,.01,.012);
for(let i=0;i<2;i++)plate([[-.14,-.24],[0,-.24],[.24,0],[0,.24],[-.14,.24],[.09,0]],i?red:ivory,.49+i*.35,.79,.34,.01,.009);
for(const dy of [-.26,.26])part(new T.SphereGeometry(.052,20,14),0xd6ac6a,0,.79+dy,.337,.65);
for(let i=0;i<3;i++){const o=part(new T.DodecahedronGeometry(.57-i*.103,1),[0x475865,0x89969a,0xc0bcb2][i],.04-i*.03,-2.01+i*.26,0);o.scale.set(1.37,.4,.92);o.rotation.y=i*1.3}
scene.add(new T.HemisphereLight(0xfffcf8,0x9cadbd,1.8));
for(const [x,y,z,p] of [[-4,5,4,2.4],[4,2,-3,3]]){let sun=new T.DirectionalLight(0xfff1de,p);sun.position.set(x,y,z);scene.add(sun)}
window.draw=t=>{const a=.97*Math.sin(t*.32-1.26),r=(W<H?10.3:10.45)+.28*Math.cos(.6*t);
 camera.position.set(Math.sin(a)*r,1.1*Math.cos(.35*t),Math.cos(a)*r);camera.lookAt(0,-.1,0);
 const pulse=(1+Math.cos(2*Math.PI*t/2.5))*.5;light.material.emissiveIntensity=.1+1.6*pulse;
 gl.render(scene,camera);ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(W/2,H/2+452);ctx.scale(1,.16);let shadow=ctx.createRadialGradient(0,0,1,0,0,290);shadow.addColorStop(0,'#18344566');shadow.addColorStop(1,'#18344500');ctx.fillStyle=shadow;ctx.fillRect(-300,-300,600,600);ctx.restore();
 ctx.drawImage(gl.domElement,W/2-540,H/2-540);
 const pos=light.position.clone().project(camera),x=W/2+540*pos.x,y=H/2-540*pos.y;
 const glow=ctx.createRadialGradient(x,y,0,x,y,125);glow.addColorStop(0,`rgba(255,172,49,${.6*pulse})`);glow.addColorStop(1,'#ff630000');ctx.fillStyle=glow;ctx.fillRect(x-125,y-125,250,250);
 return sheet.toDataURL('image/jpeg',.97)};
