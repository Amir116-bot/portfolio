/* ===== Admin panel =====
   Open the site with  index.html#admin  to see the "Edit" button.
   Saving downloads a new index.html: replace the old one on your host. */
(function(){
const PF=window.PF,h=PF.h;
const U={
ar:{edit:'تعديل',cancel:'إلغاء',save:'حفظ (تنزيل index.html)',addSec:'+ إضافة قسم',addItem:'+ إضافة عنصر',addLink:'+ إضافة رابط',del:'حذف',photo:'تغيير الصورة',name:'الاسم',job:'المسمى',bio:'نبذة',sec:'عنوان القسم',ti:'العنوان',su:'التاريخ / المكان',de:'الوصف',lab:'اسم الرابط',url:'الرابط (https://…)',links:'الروابط',confirm:'متأكد من الحذف؟',saved:'تم تنزيل index.html. ارفعه مكان الملف القديم في الاستضافة ليظهر التعديل للزوار.'},
en:{edit:'Edit',cancel:'Cancel',save:'Save (download index.html)',addSec:'+ Add section',addItem:'+ Add item',addLink:'+ Add link',del:'Delete',photo:'Change photo',name:'Name',job:'Title',bio:'Bio',sec:'Section title',ti:'Title',su:'Date / place',de:'Description',lab:'Link label',url:'URL (https://…)',links:'Links',confirm:'Delete this?',saved:'index.html downloaded. Upload it over the old file on your host to publish the changes.'}};
const t=k=>U[PF.lang][k];
const A=window.PFAdmin={editing:false,draft:null,busy:'',enabled:location.hash==='#admin'};
window.addEventListener('hashchange',()=>{A.enabled=location.hash==='#admin';if(!A.enabled)A.editing=false;PF.render()});

A.bar=()=>{if(!A.enabled)return null;
 return A.editing?[h('button',{onclick:()=>{A.editing=false;A.draft=null;PF.render()}},t('cancel')),h('button',{class:'pri',onclick:save},t('save'))]
 :h('button',{class:'pri',onclick:()=>{A.draft=JSON.parse(JSON.stringify(PF.S));A.editing=true;A.busy='';PF.render()}},t('edit'))};

function bi(label,o,multi){const mk=l=>{const i=h(multi?'textarea':'input',{class:'in',dir:l==='ar'?'rtl':'ltr',placeholder:l==='ar'?'عربي':'English',rows:multi?3:null});i.value=o[l]||'';i.oninput=()=>{o[l]=i.value};return i};
 return h('label',{class:'f'},h('span',{},label),h('div',{class:'two'},mk('ar'),mk('en')))}
function mv(arr,i,d){const j=i+d;if(j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]];PF.render()}
function rm(arr,i){if(confirm(t('confirm'))){arr.splice(i,1);PF.render()}}
function pick(file){if(!file)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,480/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);A.draft.profile.photo=c.toDataURL('image/jpeg',.82);PF.render()};im.src=r.result};r.readAsDataURL(file)}

A.editor=()=>{const D=A.draft,p=D.profile;
 const fi=h('input',{type:'file',accept:'image/*',style:'display:none',onchange:e=>pick(e.target.files[0])});
 return h('div',{},
  h('div',{class:'box'},
   h('div',{class:'row'},p.photo&&h('img',{class:'ph',style:'width:80px;height:80px',src:p.photo,alt:''}),fi,h('button',{onclick:()=>fi.click()},t('photo')),p.photo&&h('button',{class:'dng',onclick:()=>{p.photo='';PF.render()}},t('del'))),
   bi(t('name'),p.name),bi(t('job'),p.title),bi(t('bio'),p.bio,true),
   h('b',{},t('links')),
   D.links.map((l,i)=>{const a=h('input',{class:'in',placeholder:t('lab')});a.value=l.label;a.oninput=()=>{l.label=a.value};
    const b=h('input',{class:'in',dir:'ltr',placeholder:t('url')});b.value=l.url;b.oninput=()=>{l.url=b.value};
    return h('div',{class:'row',style:'margin:6px 0'},h('div',{style:'flex:1;min-width:120px'},a),h('div',{style:'flex:2;min-width:160px'},b),h('button',{class:'sm dng',onclick:()=>rm(D.links,i)},'✕'))}),
   h('button',{class:'sm',onclick:()=>{D.links.push({label:'',url:'https://'});PF.render()}},t('addLink'))),
  D.sections.map((s,si)=>h('div',{class:'box'},
   h('div',{class:'row sp'},h('b',{},'#'+(si+1)),h('div',{class:'row'},h('button',{class:'sm',onclick:()=>mv(D.sections,si,-1)},'↑'),h('button',{class:'sm',onclick:()=>mv(D.sections,si,1)},'↓'),h('button',{class:'sm dng',onclick:()=>rm(D.sections,si)},t('del')))),
   bi(t('sec'),s.title),
   s.items.map((it,ii)=>h('div',{class:'item ed'},
    h('div',{class:'row',style:'justify-content:flex-end'},h('button',{class:'sm',onclick:()=>mv(s.items,ii,-1)},'↑'),h('button',{class:'sm',onclick:()=>mv(s.items,ii,1)},'↓'),h('button',{class:'sm dng',onclick:()=>rm(s.items,ii)},t('del'))),
    bi(t('ti'),it.title),bi(t('su'),it.sub),bi(t('de'),it.desc,true))),
   h('button',{class:'sm',onclick:()=>{s.items.push({title:{ar:'',en:''},sub:{ar:'',en:''},desc:{ar:'',en:''}});PF.render()}},t('addItem')))),
  h('button',{class:'pri',onclick:()=>{D.sections.push({title:{ar:'',en:''},items:[]});PF.render()}},t('addSec')));
};

function build(d){
 const json=JSON.stringify(d).replace(/</g,'\\u003c');
 const name=(d.profile.name.en||d.profile.name.ar||'Portfolio').replace(/[<>&]/g,'');
 return '<!DOCTYPE html>\n<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+name+'</title><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="style.css"></head><body><div id="app"></div>\n<script id="state" type="application/json">'+json+'<\/script>\n<script id="main">'+document.getElementById('main').textContent+'<\/script>\n<script src="admin.js"><\/script>\n</body></html>';
}
function save(){
 const blob=new Blob([build(A.draft)],{type:'text/html'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='index.html';document.body.append(a);a.click();a.remove();
 PF.S=A.draft;A.editing=false;A.draft=null;A.busy=t('saved');PF.render();
}
if(A.enabled)PF.render();
})();
