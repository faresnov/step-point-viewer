const number='[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[EeDd][+-]?\\d+)?';
export function parsePoints(text){
 const clean=text.replace(/\/\*[\s\S]*?\*\//g,'');
 const re=new RegExp("#(\\d+)\\s*=\\s*CARTESIAN_POINT\\s*\\(\\s*'(?:[^']|'')*'\\s*,\\s*\\(\\s*("+number+")\\s*,\\s*("+number+")\\s*,\\s*("+number+")\\s*\\)\\s*\\)\\s*;","gi");
 return [...clean.matchAll(re)].map(m=>({id:m[1],xyz:m.slice(2,5).map(s=>Number(s.replace(/d/i,'e')))})).filter(p=>p.xyz.every(Number.isFinite));
}
export function bounds(points){if(!points.length)return null;return [0,1,2].map(i=>{let min=Infinity,max=-Infinity;for(const p of points){min=Math.min(min,p.xyz[i]);max=Math.max(max,p.xyz[i]);}return{min,max,extent:max-min}});}
export function project(xyz,center,yaw,pitch){const [x,y,z]=xyz.map((v,i)=>v-center[i]),a=x*Math.cos(yaw)-z*Math.sin(yaw),b=x*Math.sin(yaw)+z*Math.cos(yaw);return [a,y*Math.cos(pitch)-b*Math.sin(pitch),y*Math.sin(pitch)+b*Math.cos(pitch)];}
