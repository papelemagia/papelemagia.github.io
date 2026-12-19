window.__sleep=ms=>new Promise(r=>setTimeout(r,ms));
window.__setv=(el,v)=>{const p=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(p,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));el.dispatchEvent(new Event('blur',{bubbles:true}));};
window.__clickText=async(sel,txt,tries=20)=>{for(let i=0;i<tries;i++){const el=[...document.querySelectorAll(sel)].find(e=>e.offsetParent&&e.textContent.trim().includes(txt));if(el){el.click();return true}await __sleep(300)}return false};
window.__card=async function(slug,title,intro,base){
 const name=title.replace(' Personalizado Lembrancinha Festa Infantil - Lote com 10','');
 const m=intro.match(/Conteúdo de cada unidade: (.*)\.$/); const cont=m?m[1]:null;
 const bmp=await createImageBitmap(await (await fetch(base+slug+'.jpg')).blob());
 const c=document.createElement('canvas');c.width=1000;c.height=1000;const x=c.getContext('2d');
 x.fillStyle='#fdf0f3';x.fillRect(0,0,1000,1000);const W='#7a1f3d';
 x.fillStyle=W;x.font='bold 30px Arial';x.textAlign='center';x.fillText('PAPEL E MAGIA · LEMBRANCINHAS PERSONALIZADAS',500,62);
 x.font='bold 54px Arial';const words=name.split(' ');let lines=[],cur='';for(const w of words){const t=cur?cur+' '+w:w;if(x.measureText(t).width>880){lines.push(cur);cur=w}else cur=t}lines.push(cur);
 let y=140;for(const l of lines){x.fillText(l,500,y);y+=62}
 const S=430, px=(1000-S)/2, py=y-10; const sc=Math.max(S/bmp.width,S/bmp.height);const sw=S/sc,sh=S/sc;
 x.save();x.beginPath();x.roundRect(px,py,S,S,28);x.clip();x.drawImage(bmp,(bmp.width-sw)/2,(bmp.height-sh)/2,sw,sh,px,py,S,S);x.restore();
 x.fillStyle=W;x.beginPath();x.arc(px+S-10,py+20,78,0,7);x.fill();x.fillStyle='#fff';x.font='bold 30px Arial';x.fillText('LOTE',px+S-10,py+8);x.font='bold 44px Arial';x.fillText('10 un.',px+S-10,py+52);
 let by=py+S+60; x.textAlign='left'; const items=['10 unidades por lote','Personalizado com o tema e o nome','Produção: 7 dias úteis após aprovar a arte']; if(cont) items.splice(1,0,'Cada unidade: '+cont);
 for(const it of items){x.fillStyle=W;x.beginPath();x.arc(110,by-12,10,0,7);x.fill();x.fillStyle='#3a1020';let f=34;x.font=f+'px Arial';while(x.measureText(it).width>800&&f>24){f--;x.font=f+'px Arial'}x.fillText(it,140,by);by+=54}
 x.textAlign='center';x.fillStyle=W;x.font='bold 30px Arial';x.fillText('Após a compra, envie o tema e o nome pelo chat',500,960);
 return await new Promise(r=>c.toBlob(r,'image/jpeg',0.9));
};
window.__desc=function(text){const ed=document.querySelector('.ProseMirror');ed.focus();const html=text.split('\n\n').map(p=>'<p>'+p.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<br>')+'</p>').join('');const dt=new DataTransfer();dt.setData('text/html',html);dt.setData('text/plain',text);ed.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));return ed.innerText.length};
window.__up=async function(files){const inp=document.querySelector('input[type=file][accept*=".jpg"]');const dt=new DataTransfer();files.forEach(f=>dt.items.add(f));inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));};
window.__fetchFile=async(url,name)=>new File([await (await fetch(url)).blob()],name,{type:'image/jpeg'});
// stage 1: images + title + open category search
window.__stage1=async function(files,title,catQuery){
 await __up(files); await __sleep(2500);
 const ti=[...document.querySelectorAll('input')].find(i=>i.closest('div')&&/\/(255|300)/.test(i.parentElement.parentElement.textContent)&&i.type==='text');
 ti.focus(); __setv(ti,title); await __sleep(800);
 return 'ok';
};
