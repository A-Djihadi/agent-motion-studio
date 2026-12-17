import { Film, duration } from './films/main/Film';
import type React from 'react';
export const FILMS:Record<string,{component:React.FC;duration:number;fps:number;width?:number;height?:number}>={
 main:{component:Film,duration,fps:30},portrait:{component:Film,duration,fps:30,width:1080,height:1920}
};
