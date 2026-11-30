import fs from 'fs';
const html=fs.readFileSync('index.html','utf8');
fs.writeFileSync('worker.js',`const HTML=${JSON.stringify(html)};
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json'}});
export default{async fetch(req,env){
 const u=new URL(req.url);
 if(u.pathname==='/api/sort'&&req.method==='POST'){
  try{const {titles,buckets}=await req.json();const T=titles.slice(0,40).map(t=>String(t).slice(0,120));const B=(buckets||[]).slice(0,30);
   const prompt='Assign each chat title to the best bucket from: '+JSON.stringify(B)+'. If none fit, use "Unsorted". Titles:\\n'+T.map((t,i)=>i+': '+t).join('\\n')+'\\nReturn ONLY a JSON array of '+T.length+' bucket-name strings in order.';
   let err;for(const M of ['@cf/meta/llama-3.3-70b-instruct-fp8-fast','@cf/meta/llama-4-scout-17b-16e-instruct']){try{
    const o=await env.AI.run(M,{max_tokens:900,messages:[{role:'user',content:prompt}]});
    const txt=String(o.response||(o.choices&&o.choices[0]&&o.choices[0].message.content)||'');const m=txt.match(/\\[[\\s\\S]*\\]/);
    const arr=JSON.parse(m[0]);return J({result:arr.map(x=>B.includes(x)?x:'Unsorted')});}catch(e){err=String(e.message||e)}}
   return J({error:err||'no result'},502);
  }catch(e){return J({error:String(e.message||e)},500)}}
 return new Response(HTML,{headers:{'content-type':'text/html;charset=utf-8','cache-control':'no-store'}});
}};`);
