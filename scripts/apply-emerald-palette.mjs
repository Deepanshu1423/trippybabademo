import {readFile,writeFile} from 'node:fs/promises';
const files=['src/app/globals.css','src/app/refinements.css','src/app/home-redesign.css'];
const paletteColor=(token)=>{
 let hex=token.slice(1),alpha='';
 if(hex.length===3||hex.length===4){alpha=hex.length===4?hex[3].repeat(2):'';hex=hex.slice(0,3).split('').map(c=>c+c).join('');}
 else if(hex.length===8){alpha=hex.slice(6);hex=hex.slice(0,6);}
 const r=parseInt(hex.slice(0,2),16),g=parseInt(hex.slice(2,4),16),b=parseInt(hex.slice(4,6),16);
 const max=Math.max(r,g,b),min=Math.min(r,g,b),light=(max+min)/2;
 let base;
 if(min>246)base='FFFFFF';
 else if(light>239)base='F8F7F2';
 else if(light>190)base='DFEAE4';
 else if(r>b*1.22&&r>g*1.1&&r>140)base='C6A36B';
 else if(light>100)base='526760';
 else if(max-min<35&&light<85)base='192D28';
 else base='103D35';
 return '#'+base+alpha;
};
for(const file of files){let css=await readFile(file,'utf8');css=css.replace(/#[\da-fA-F]{3,8}\b/g,paletteColor).replaceAll("'Inter', sans-serif","'Manrope', sans-serif");await writeFile(file,css);}
console.log('Existing styles aligned to Luxury Emerald palette.');
