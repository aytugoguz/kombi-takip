/* Sayaç: 8 eşit aralıklı tambur. Güvenilir rakamlardan aralığı bul, her hücreyi ayrı eşikle temizle. */
function oku8Hazirla(src){
 const H=200,sc=H/src.height,W=Math.round(src.width*sc);
 const a=document.createElement('canvas');a.width=W;a.height=H;const x=a.getContext('2d');x.drawImage(src,0,0,W,H);
 const p=x.getImageData(0,0,W,H).data,n=W*H,m=new Uint8Array(n),hist=new Array(256).fill(0);
 for(let i=0;i<n;i++){const v=Math.min(p[i*4],p[i*4+1],p[i*4+2]);m[i]=v;hist[v]++}
 const otsu=(h,tot)=>{let s=0;for(let i=0;i<256;i++)s+=i*h[i];let sB=0,wB=0,best=-1,T=128;for(let t=0;t<256;t++){wB+=h[t];if(!wB)continue;const wF=tot-wB;if(!wF)break;sB+=t*h[t];const mB=sB/wB,mF=(s-sB)/wF,bb=wB*wF*(mB-mF)**2;if(bb>best){best=bb;T=t}}return T};
 const T=otsu(hist,n),dk=i=>m[i]<=T;
 const run=arr=>{let bs=0,bl=0,cs=-1;for(let i=0;i<=arr.length;i++){if(i<arr.length&&arr[i]){if(cs<0)cs=i}else if(cs>=0){if(i-cs>bl){bl=i-cs;bs=cs}cs=-1}}return[bs,bs+bl]};
 const rf=[];for(let y=0;y<H;y++){let c=0;for(let i=0;i<W;i++)if(dk(y*W+i))c++;rf.push(c/W>0.45)}
 let[y0,y1]=run(rf);if(y1-y0<H*0.15){y0=0;y1=H}
 const cf=[];for(let i=0;i<W;i++){let c=0;for(let y=y0;y<y1;y++)if(dk(y*W+i))c++;cf.push(c/(y1-y0)>0.5)}
 let x0=cf.indexOf(true),x1=cf.lastIndexOf(true)+1;if(x0<0||x1-x0<W*0.3){x0=0;x1=W}
 const w=x1-x0,h=y1-y0,g=new Uint8Array(w*h),rg=new Int16Array(w*h);for(let y=0;y<h;y++)for(let i=0;i<w;i++){const o=((y+y0)*W+i+x0)*4;g[y*w+i]=m[(y+y0)*W+i+x0];rg[y*w+i]=p[o]-p[o+1]}
 /* yerel eşik (parlak rakam / koyu zemin) */
 const I=new Float64Array((w+1)*(h+1));for(let y=0;y<h;y++){let rs=0;for(let i=0;i<w;i++){rs+=g[y*w+i];I[(y+1)*(w+1)+i+1]=I[y*(w+1)+i+1]+rs}}
 const R=Math.max(10,Math.round(h*0.25)),t=new Uint8Array(w*h);
 for(let y=0;y<h;y++)for(let i=0;i<w;i++){const ya=Math.max(0,y-R),yb=Math.min(h,y+R+1),xa=Math.max(0,i-R),xb=Math.min(w,i+R+1);
  const mean=(I[yb*(w+1)+xb]-I[ya*(w+1)+xb]-I[yb*(w+1)+xa]+I[ya*(w+1)+xa])/((yb-ya)*(xb-xa));t[i+y*w]=g[y*w+i]>mean+10?1:0}
 /* bileşenler */
 const lab=new Int32Array(w*h),comps=[];let L=0;const st=[];
 for(let i=0;i<w*h;i++){if(!t[i]||lab[i])continue;L++;let miny=1e9,maxy=-1,minx=1e9,maxx=-1,cnt=0;st.push(i);lab[i]=L;
  while(st.length){const j=st.pop(),yy=(j/w)|0,xx=j%w;cnt++;if(yy<miny)miny=yy;if(yy>maxy)maxy=yy;if(xx<minx)minx=xx;if(xx>maxx)maxx=xx;
   for(const k of[j-1,j+1,j-w,j+w]){if(k<0||k>=w*h)continue;if((k===j-1&&xx===0)||(k===j+1&&xx===w-1))continue;if(t[k]&&!lab[k]){lab[k]=L;st.push(k)}}}
  comps.push({L,miny,maxy,minx,maxx,cnt,cx:(minx+maxx)/2})}
 const ok=comps.filter(c=>c.minx>2&&c.maxx<w-3).filter(c=>{const ch=c.maxy-c.miny+1,cw=c.maxx-c.minx+1;return ch>=h*0.4&&ch<=h*0.95&&cw/ch>=0.25&&cw/ch<=0.85&&c.cnt>ch*cw*0.15&&c.miny>0&&c.maxy<h-1}).sort((a,b)=>a.cx-b.cx);
 return {g,rg,w,h,ok,T}
}
function oku8Hucreler(d){
 const {g,w,h,ok}=d;if(ok.length<3)return null;
 /* aralık: ardışık farkların en küçüklerinin medyanı; sonra en küçük kareler */
 const df=[];for(let i=1;i<ok.length;i++)df.push(ok[i].cx-ok[i-1].cx);
 const sd=[...df].sort((a,b)=>a-b);let p=sd[Math.floor(sd.length/2)];
 const small=df.filter(v=>v>0.6*p&&v<1.4*p);if(small.length)p=small.reduce((a,b)=>a+b)/small.length;
 if(p<w/14||p>w/5)return null;
 const k=ok.map(c=>Math.round((c.cx-ok[0].cx)/p));
 let n=ok.length,sk=0,sc=0,skk=0,skc=0;ok.forEach((c,i)=>{sk+=k[i];sc+=c.cx;skk+=k[i]*k[i];skc+=k[i]*c.cx});
 const den=n*skk-sk*sk;if(den){p=(n*skc-sk*sc)/den}const a=(sc-p*sk)/n;
 const kmin=Math.min(...k),kmax=Math.max(...k);if(kmax-kmin>7)return null;
 /* 8 hücre: bant içinde kalan ve tüm güvenilir rakamları kapsayan başlangıç */
 /* en soldaki güvenilir rakam = ilk tambur (baştaki 0) */let best={s:kmin};if(a+(kmin+7)*p-p*0.5>w+p*0.3)best={s:Math.max(kmax-7,kmin-7)};
 const cells=[];for(let j=0;j<8;j++)cells.push(a+(best.s+j)*p);
 const md=arr=>{const z=[...arr].sort((u,v)=>u-v);return z[Math.floor(z.length/2)]};
 const dh=md(ok.map(c=>c.maxy-c.miny+1)),yA=Math.max(0,Math.round(md(ok.map(c=>c.miny))-dh*0.12)),yB=Math.min(h,Math.round(md(ok.map(c=>c.maxy))+dh*0.12)+1);
 return {cells,p,yA,yB}
}
function oku8Temiz(d,cells,p,yA,yB){
 const {g,w}=d,G=d.g,h=yB-yA,cw=Math.round(p),out=document.createElement('canvas'),P=20,DH=80,sc=DH/h,ow=Math.round(cw*sc);
 out.width=8*ow+2*P;out.height=DH+2*P;const ox=out.getContext('2d');ox.fillStyle='#fff';ox.fillRect(0,0,out.width,out.height);
 const tek=[];
 cells.forEach((c,j)=>{const xa=Math.max(0,Math.round(c-p*0.45)),xb=Math.min(w,Math.round(c+p*0.45));const cwid=xb-xa;if(cwid<4){tek.push(null);return}
  /* hücreye özel: aydınlatma farkını çıkar (yerel ortalama), sonra Otsu */
  const J=new Float64Array((cwid+1)*(h+1));for(let y=0;y<h;y++){let rs=0;for(let i=0;i<cwid;i++){rs+=G[(y+yA)*w+xa+i];J[(y+1)*(cwid+1)+i+1]=J[y*(cwid+1)+i+1]+rs}}
  const Rr=Math.max(3,Math.round(cwid*0.7)),dv=new Float32Array(cwid*h);let mx=1;
  for(let y=0;y<h;y++)for(let i=0;i<cwid;i++){const ya=Math.max(0,y-Rr),yb=Math.min(h,y+Rr+1),xa2=Math.max(0,i-Rr),xb2=Math.min(cwid,i+Rr+1);
   const mean=(J[yb*(cwid+1)+xb2]-J[ya*(cwid+1)+xb2]-J[yb*(cwid+1)+xa2]+J[ya*(cwid+1)+xa2])/((yb-ya)*(xb2-xa2));const v=G[(y+yA)*w+xa+i]-mean;dv[y*cwid+i]=v;if(v>mx)mx=v}
  const hs=new Array(256).fill(0),q8=new Uint8Array(cwid*h);for(let i=0;i<cwid*h;i++){const v=Math.max(0,Math.min(255,Math.round(dv[i]/mx*255)));q8[i]=v;hs[v]++}
  let s=0,tot=cwid*h;for(let i=0;i<256;i++)s+=i*hs[i];let sB=0,wB=0,bst=-1,T=128;for(let t=0;t<256;t++){wB+=hs[t];if(!wB)continue;const wF=tot-wB;if(!wF)break;sB+=t*hs[t];const mB=sB/wB,mF=(s-sB)/wF,bb=wB*wF*(mB-mF)**2;if(bb>bst){bst=bb;T=t}}
  T=Math.max(T,Math.round(255*5/mx));
  const bK=new Uint8Array(cwid*h);for(let i=0;i<cwid*h;i++)bK[i]=q8[i]>T?1:0;
  /* ham Otsu maskesi */
  const hr=new Array(256).fill(0);for(let y=0;y<h;y++)for(let i=0;i<cwid;i++)hr[G[(y+yA)*w+xa+i]]++;
  let s2=0;for(let i=0;i<256;i++)s2+=i*hr[i];let sB2=0,wB2=0,bs2=-1,T2=128;for(let t=0;t<256;t++){wB2+=hr[t];if(!wB2)continue;const wF=tot-wB2;if(!wF)break;sB2+=t*hr[t];const mB=sB2/wB2,mF=(s2-sB2)/wF,bb=wB2*wF*(mB-mF)**2;if(bb>bs2){bs2=bb;T2=t}}
  const bH=new Uint8Array(cwid*h);for(let y=0;y<h;y++)for(let i=0;i<cwid;i++)bH[y*cwid+i]=G[(y+yA)*w+xa+i]>T2?1:0;
  /* rakam benzerliği: en büyük bileşenin yüksekliği ve doluluk oranı */
  const puan=m=>{const lb=new Int32Array(cwid*h);let L2=0,best=0;const st2=[];
   for(let i=0;i<cwid*h;i++){if(!m[i]||lb[i])continue;L2++;let miny=1e9,maxy=-1,minx=1e9,maxx=-1,cnt=0;st2.push(i);lb[i]=L2;
    while(st2.length){const q=st2.pop(),yy=(q/cwid)|0,xx=q%cwid;cnt++;if(yy<miny)miny=yy;if(yy>maxy)maxy=yy;if(xx<minx)minx=xx;if(xx>maxx)maxx=xx;
     for(const k of[q-1,q+1,q-cwid,q+cwid]){if(k<0||k>=cwid*h)continue;if((k===q-1&&xx===0)||(k===q+1&&xx===cwid-1))continue;if(m[k]&&!lb[k]){lb[k]=L2;st2.push(k)}}}
    const ch=maxy-miny+1,ww=maxx-minx+1,fill=cnt/(ch*ww);if(ch<h*0.5||ww>cwid*0.9)continue;
    const sc=(ch/h)*(fill<0.55?1:0.3)*(fill>0.12?1:0.5);if(sc>best)best=sc}
   return best};
  let kr=0;for(let y=0;y<h;y++)for(let i=0;i<cwid;i++)kr+=d.rg[(y+yA)*w+xa+i];kr/=cwid*h;
  if(kr>25){const t2=bK.slice();for(let y=0;y<h;y++)for(let i=0;i<cwid;i++){if(bK[y*cwid+i])continue;if((i>0&&bK[y*cwid+i-1])||(i<cwid-1&&bK[y*cwid+i+1])||(y>0&&bK[(y-1)*cwid+i])||(y<h-1&&bK[(y+1)*cwid+i]))t2[y*cwid+i]=1}bK.set(t2)}
  const b=kr>25?bK:(puan(bH)>=puan(bK)*0.9?bH:bK);
  /* merkeze yakın, büyük bileşenleri tut; kenara değen ince parçaları at */
  const lab=new Int32Array(cwid*h),info=[];let L=0;const st=[];
  for(let i=0;i<cwid*h;i++){if(!b[i]||lab[i])continue;L++;let miny=1e9,maxy=-1,minx=1e9,maxx=-1,cnt=0;st.push(i);lab[i]=L;
   while(st.length){const q=st.pop(),yy=(q/cwid)|0,xx=q%cwid;cnt++;if(yy<miny)miny=yy;if(yy>maxy)maxy=yy;if(xx<minx)minx=xx;if(xx>maxx)maxx=xx;
    for(const k of[q-1,q+1,q-cwid,q+cwid]){if(k<0||k>=cwid*h)continue;if((k===q-1&&xx===0)||(k===q+1&&xx===cwid-1))continue;if(b[k]&&!lab[k]){lab[k]=L;st.push(k)}}}
   info[L]={miny,maxy,minx,maxx,cnt}}
  const keep=new Uint8Array(L+1);let ana=0,anaN=0;
  for(let l=1;l<=L;l++){const f=info[l],ch=f.maxy-f.miny+1,ww=f.maxx-f.minx+1;
   const dokunur=(f.minx===0||f.maxx===cwid-1)&&ww<cwid*0.35;const ust=f.miny===0&&ch<h*0.5,alt=f.maxy===h-1&&ch<h*0.5;
   if(!dokunur&&!ust&&!alt&&f.cnt>h*0.15&&ch>h*0.2){keep[l]=1;if(f.cnt>anaN){anaN=f.cnt;ana=l}}}
  const cv=document.createElement('canvas');cv.width=cwid;cv.height=h;const cx=cv.getContext('2d'),id=cx.createImageData(cwid,h);
  let var_=false;for(let i=0;i<cwid*h;i++){const on=lab[i]&&keep[lab[i]];if(on)var_=true;const v=on?0:255;id.data[i*4]=id.data[i*4+1]=id.data[i*4+2]=v;id.data[i*4+3]=255}
  cx.putImageData(id,0,0);ox.drawImage(cv,P+j*ow,P,Math.round(cwid*sc),DH);tek.push(var_?cv:null)});
 return {line:out,tek}
}
async function oku8(cv,worker){
 const d=oku8Hazirla(cv),hc=oku8Hucreler(d);if(!hc)return null;
 const {line,tek}=oku8Temiz(d,hc.cells,hc.p,hc.yA,hc.yB);
 await worker.setParameters({tessedit_char_whitelist:'0123456789',tessedit_pageseg_mode:'7'});
 const r=await worker.recognize(line);let dg=(r.data.text||'').replace(/\D/g,'');
 if(dg.length!==8){ /* hücre hücre oku */
  await worker.setParameters({tessedit_pageseg_mode:'8'});let s='';
  for(const c of tek){if(!c){s+='?';continue}const o=document.createElement('canvas');o.width=c.width+40;o.height=c.height+40;const x=o.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,o.width,o.height);x.drawImage(c,20,20);
   const q=await worker.recognize(o);const v=(q.data.text||'').replace(/\D/g,'');s+=v?v[0]:'?'}
  await worker.setParameters({tessedit_pageseg_mode:'7'});dg=s}
 return {dg,img:line}
}

/* birden çok karenin sonuçlarını hane hane çoğunluk oyuyla birleştir */
function oyla(list){const out=[];for(let i=0;i<8;i++){const c={};for(const d of list){const ch=d[i];if(ch&&ch!=='?')c[ch]=(c[ch]||0)+1}
 let b='?',n=0;for(const k in c)if(c[k]>n){n=c[k];b=k}out.push(b)}return out.join('')}
function deklansor(){try{navigator.vibrate&&navigator.vibrate(40)}catch(e){}
 try{const A=window.AudioContext||window.webkitAudioContext;const ac=deklansor.ac||(deklansor.ac=new A());const t=ac.currentTime;
  const n=ac.createBufferSource(),len=Math.floor(ac.sampleRate*0.09),buf=ac.createBuffer(1,len,ac.sampleRate),dd=buf.getChannelData(0);
  for(let i=0;i<len;i++){const e=i<len*0.35?1:Math.max(0,1-(i-len*0.35)/(len*0.65));dd[i]=(Math.random()*2-1)*e*(i<len*0.12||i>len*0.45?1:0.35)}
  n.buffer=buf;const g=ac.createGain();g.gain.value=0.5;const f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=1200;n.connect(f);f.connect(g);g.connect(ac.destination);n.start(t)}catch(e){}}
