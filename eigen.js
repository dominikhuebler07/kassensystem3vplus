// Eigenständige Version: alles wird direkt auf diesem Handy gespeichert.
{
const alsText=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});
async function sichern({filename,data}){
 const typ=filename.endsWith('.csv')?'text/csv':'application/json',f=new File([data],filename,{type:typ});
 if(/iPhone|iPad|Android/.test(navigator.userAgent)&&navigator.canShare?.({files:[f]}))return navigator.share({files:[f]});
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}
window.sichern=sichern;
window.claude={use:async n=>({
 db:{doc:()=>({set:async()=>{}}),collection(){const q={orderBy:()=>q,limit:()=>q,onSnapshot(){}};return q}},
 assets:{upload:async b=>({id:await alsText(b)})},
 downloads:{save:sichern}})[n]||null};
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
