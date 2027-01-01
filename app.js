'use strict';
function parseRows(input){
 const lines=String(input||'').split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
 if(!lines.length)return[];
 const isMd=lines.some(l=>l.includes('|'));
 let rows=lines.map(line=>{
   if(isMd){return line.replace(/^\||\|$/g,'').split('|').map(c=>c.trim());}
   const delim=line.includes('\t')?'\t':',';
   return line.split(delim).map(c=>c.trim().replace(/^"|"$/g,''));
 });
 rows=rows.filter(r=>!r.every(c=>/^:?-{2,}:?$/.test(c)));
 const width=Math.max(...rows.map(r=>r.length));
 return rows.map(r=>Array.from({length:width},(_,i)=>(r[i]||'').replace(/\|/g,'\\|')));
}
function formatMarkdownTable(input){
 const rows=parseRows(input);if(!rows.length)return'';
 const widths=rows[0].map((_,i)=>Math.max(3,...rows.map(r=>r[i].length)));
 const render=r=>'| '+r.map((c,i)=>c.padEnd(widths[i])).join(' | ')+' |';
 return [render(rows[0]),'| '+widths.map(w=>'-'.repeat(w)).join(' | ')+' |',...rows.slice(1).map(render)].join('\n');
}
if(typeof module!=='undefined')module.exports={parseRows,formatMarkdownTable};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id);
 const run=()=>{$('output').value=formatMarkdownTable($('input').value);};
 $('format').onclick=run;$('input').oninput=run;
 $('copy').onclick=async()=>{await navigator.clipboard.writeText($('output').value);$('status').textContent='Copied.';};
}
