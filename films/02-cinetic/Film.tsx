import React from 'react';
import {AbsoluteFill,useCurrentFrame,useVideoConfig} from 'remotion';
import {Ground,fonts,at,ease,Words} from '../../kit';
const T={press:45,saved:150,rise:180,walk:300,mark:420,lockup:525,end:600};
export const duration=T.end,JOINS=[T.saved,T.walk,T.mark,T.lockup];
const ink='#142F39',orange='#d84815',snow='#F4F5F7';
// One surface, sampled along the path and on either side of the ridge.
function terrain(x:number,z:number){return 34*Math.sin(6*x+z*2)+20*Math.sin(13*x-3*z)+8*Math.cos(21*x+z*4)+128*x+94*Math.exp(-((x-.81)**2)*72-z*z*2)}
const samples=Array.from({length:101},(_,i)=>i/100);
function Relief({f,v}:{f:number;v:boolean}){
 const up=at(f,T.saved-15,84,ease.out),back=at(f,T.mark-8,80,ease.out);
 const tilt=up-back,progress=at(f,T.rise-20,110,ease.out);
 const fly=at(f,152,42,ease.out)-at(f,211,70,ease.out);
 const scale=(v?.72:1.04)*(1+.095*Math.sin(f/82)+.1*tilt+.55*fly);
 const cross=at(f,283,45,ease.out)-at(f,361,60,ease.out);
 const pan=(v?95:220)*fly*Math.cos((f-155)/35)+(v?-52:-167)*cross;
 const yaw=at(f,44,74,ease.out)-at(f,120,40,ease.out);
 const point=(x:number,z:number)=>[(x-.5)*948+z*(99+48*Math.cos(f/82)-210*yaw-177*cross),z*(204-86*tilt)-(terrain(x,z)-88)*(.23+.91*tilt)+14*Math.sin(f/44)];
 const path=(z:number)=>'M'+samples.map(x=>point(x,z).join(',')).join(' L');
 const trace=(x:number)=>point(x,.36*Math.sin(8*x)-.22*Math.sin(14*x));
 const [x,y]=trace(1),lit=at(f,T.mark+24,22,ease.out);
 return <g transform={`translate(${pan} 0) scale(${scale} ${scale*(1-.33*fly)})`}>
 {Array.from({length:41},(_,i)=>{const z=(i-20)/20;return <path key={i} d={path(z)} fill="none" stroke={i%5?'#9eb1b9':'#56737e'} strokeWidth={i%5?1.6:2.7}/>})}
 <path d={'M'+samples.map(x=>trace(x).join(',')).join(' L')} fill="none" stroke={orange} strokeWidth="11" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={.9*(1-progress)}/>
 <circle cx={trace(0)[0]} cy={trace(0)[1]} r="14" fill={ink}/>
 <g transform={`translate(${x} ${y})`}><circle r={22+lit*(26+11*Math.cos(f/9))} fill={orange} opacity={lit*.17}/><circle r="20" fill={lit>.1?orange:ink} stroke="white" strokeWidth="6"/></g></g>
}
function Control({f,v}:{f:number;v:boolean}){
 const progress=at(f,T.press,100,ease.out),alt=at(f,T.rise,75,ease.out),time=at(f,T.walk,73,ease.out);
 const label=f<T.press?'Télécharger la carte':f<T.saved?`Téléchargement · ${Math.floor(progress*100)} %`:f<T.rise?'Carte enregistrée':f<T.walk?`Dénivelé  +${Math.round(850*alt)} m`:f<T.mark?`Marche  ${Math.floor(time*220/60)} h ${String(Math.floor(time*220)%60).padStart(2,'0')}`:'Hors-ligne';
 const press=at(f,39,7,ease.out)-at(f,46,16,ease.out);
 return <g transform={`translate(0 ${v?440:365}) scale(${1-press*.06})`}>
 <rect x="-360" y="-68" width="720" height="136" rx="68" fill={ink}/>
 {f>=T.press&&f<T.saved&&<rect x="-267" y="43" width={534*progress} height="5" rx="3" fill="#ff936b"/>}
 {f>=T.mark&&<circle cx="-176" r={13+3*Math.sin(f/7)} fill="#ff8844"/>}
 <text fill="white" textAnchor="middle" y="15" fontSize="49" fontWeight="500" letterSpacing="-1.6">{label}</text></g>
}
export const Film=()=>{
 const f=useCurrentFrame(),{width:w,height:h}=useVideoConfig(),v=w<h;
 return <AbsoluteFill style={{fontFamily:fonts.inter,color:ink}}><Ground color={snow}/>
 <div style={{position:'absolute',top:v?370:101,width:w,textAlign:'center',fontSize:f<T.lockup?69:60,fontWeight:530,letterSpacing:'-.04em'}}>
 {f<T.lockup?<Words text="Kairn" start={-5} arrive="rise"/>:<Words text="Le sentier, même sans barre." start={T.lockup} arrive="rise"/>}</div>
 <svg width={w} height={h} style={{position:'absolute'}}><g transform={`translate(${w/2} ${h/2})`}><Relief f={f} v={v}/><Control f={f} v={v}/></g></svg></AbsoluteFill>
};
