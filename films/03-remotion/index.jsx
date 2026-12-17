import React from 'react';
import {registerRoot,Composition,useCurrentFrame,useVideoConfig,spring} from 'remotion';
const metrics=[['Dénivelé positif',850,'m'],['Distance',124,'km'],['Couverture hors-ligne',100,'%']];
function Numbers(){
 const f=useCurrentFrame(),{width:w,height:h,fps}=useVideoConfig(),v=w<h;
 const i=Math.floor(f/120),t=f%120,p=spring({frame:t,fps,config:{mass:3,stiffness:65,damping:28},durationInFrames:86,overshootClamping:true});
 const [label,target,unit]=metrics[i]||metrics[0],value=Math.round(target*p);
 const number=i===1?(value/10).toFixed(1).replace('.',','):(i===0?'+':'')+value;
 return <svg width={w} height={h} style={{background:'#faf7ed',fontFamily:'Arial,sans-serif',color:'#122f37'}} fill="#122f37">
 {[[-80,h-100],[w+80,60]].map(([x,y])=><g key={x} transform={`translate(${x} ${y}) rotate(-25)`} fill="none" stroke="#d8d6c6">{Array.from({length:34},(_,k)=><path key={k} d="M-320 0Q-510 -415 0 -300T350 0T0 310T-320 0Z" transform={`scale(${.12+k*.044})`} strokeWidth={k%4?1.4:3}/>)}</g>)}
 <g textAnchor="middle" transform={`translate(${w/2} ${h/2})`}>
 <text y={-h*.32} fontSize="62" letterSpacing="-3" fontWeight="bold">Kairn</text>
 {i<3?<g transform={`translate(0 ${30*(1-p)-Math.max(0,t-108)**2*.56})`} opacity={Math.min(1,(120-t)/10)}>
 <text y="-155" fontSize="55">{label}</text><text y="95" fontWeight="bold" fontSize={v?203:255} letterSpacing="-9">{number}<tspan fontSize="94" letterSpacing="-3"> {unit}</tspan></text>
 {Array.from({length:61},(_,k)=><rect key={k} x={12*k-363} y={191-Math.sin(k*.21)*14-40*Math.exp(-((k-42)**2)/35)} width="6" rx="3" height={k%5?39:69} fill={k<=60*p?'#d4491e':'#d8d6c6'}/>)}
 </g>:<g transform={`scale(${.93+.07*p})`}><path d="M-102 -90 L-20 -205 L13 -156 L38 -186 L99 -90Z" fill="#d4491e"/><text y="55" fontSize={v?64:94} letterSpacing="-3">Le sentier, même sans barre.</text></g>}
 </g></svg>
}
registerRoot(()=> <>{['Paysage','Portrait'].map((id,i)=><Composition key={id} id={id} width={i?1080:1920} height={i?1920:1080} durationInFrames={450} fps={30} component={Numbers}/>)}</>);
