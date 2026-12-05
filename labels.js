// Label core: rows -> 4x2in vector PDF. Needs globals: jspdf, JsBarcode, qrcode (browser or node).
(function(root){
const PW=288,PH=144,M=8,QRS=56,RC=62,BM=1,BH=30;
const DEFAULT_LOGO={url:"data:image/png;base64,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",ar:400/254};
const fix=x=>{if(x==null)return"";let t=String(x).trim().replace(/â€“/g,"–").replace(/â€”/g,"—").replace(/â€™/g,"’").replace(/â€œ/g,"“");try{t=decodeURIComponent(escape(t))}catch(e){}return t};
function fmtDate(v){
  let year,month,day;
  if(v instanceof Date&&!Number.isNaN(v.getTime())){year=v.getFullYear();month=v.getMonth()+1;day=v.getDate()}
  else if(typeof v==="number"&&Number.isFinite(v)&&v>=1){
    const d=new Date(Date.UTC(1899,11,30)+Math.floor(v)*864e5);
    year=d.getUTCFullYear();month=d.getUTCMonth()+1;day=d.getUTCDate();
  }else{
    const text=fix(v);
    let match=text.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:$|[T\s])/);
    if(match){year=+match[1];month=+match[2];day=+match[3]}
    else{
      match=text.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})(?:$|[T\s])/);
      if(!match)return text.replace(/(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})(?:[T\s].*)?$/,"$1");
      const first=+match[1],second=+match[2];
      year=+match[3];
      if(first>12){day=first;month=second}
      else if(second>12){month=first;day=second}
      else{day=first;month=second}
    }
  }
  return String(day).padStart(2,"0")+"-"+String(month).padStart(2,"0")+"-"+String(year).padStart(4,"0");
}
function cellText(v){return typeof v==="number"?(Number.isInteger(v)?v.toFixed(0):String(v)):v}
function rowsFromSheet(aoa){return aoa.slice(1).filter(v=>v.some(x=>x!==""&&x!=null)).map(v=>({awb:fix(cellText(v[0]))||fix(cellText(v[1])),order:fix(cellText(v[1])),receiver:fix(v[2]),a1:fix(v[3]),a2:fix(v[4]),a3:fix(v[5]),pin:fix(cellText(v[6])),tel:fix(cellText(v[7])),courier:fix(v[8]),date:fmtDate(v[9]),otype:fix(v[10])}))}
function code128(t){const o={};JsBarcode(o,t,{format:"CODE128"});return o.encodings.map(e=>e.data).join("")}
function build(rows,logo){
  logo=logo||root.Labels.DEFAULT_LOGO;
  const doc=new root.jspdf.jsPDF({unit:"pt",format:[PW,PH],orientation:"landscape",compress:true});
  const W=(t,s,f)=>{doc.setFont(f||"helvetica","bold");doc.setFontSize(s);return doc.getTextWidth(t)};
  const T=(t,s,x,y,f)=>{doc.setFont(f||"helvetica","bold");doc.setFontSize(s);doc.text(t,x,y)};
  const wrap=(text,s,mw)=>{const o=[];let c="";for(const w of String(text).split(" ")){const t=(c+" "+w).trim();if(W(t,s)<=mw)c=t;else{if(c)o.push(c);c=w}}if(c)o.push(c);return o};
  const wrapName=(n,s,mw)=>{const o=[];let c="";for(const p of n.replace(/_/g," _").split(" ")){const t=c+(c&&!p.startsWith("_")?" ":"")+p;if(W(t,s)<=mw)c=t;else{if(c)o.push(c);c=p}}if(c)o.push(c);return o.map(x=>x.replace(" _","_"))};
  rows.forEach((r,idx)=>{
    if(idx)doc.addPage([PW,PH],"landscape");
    doc.setFillColor(0,0,0);doc.setDrawColor(0,0,0);
    const lh=22;doc.addImage(logo.url,"PNG",M,6,lh*logo.ar,lh);
    if(r.courier){const cw=W(r.courier,10);doc.setLineWidth(1.4);doc.roundedRect(PW-M-cw-10,6,cw+10,16,4,4,"S");T(r.courier,10,PW-M-cw-5,18)}
    const rx=PW-M-RC,lw=rx-M-8;
    const mods=code128(r.awb),n=mods.length,mw=Math.min(BM,lw/n),tw=n*mw;
    for(let i=0;i<n;){if(mods[i]==="1"){let j=i;while(j<n&&mods[j]==="1")j++;doc.rect(M+i*mw,32,(j-i)*mw,BH,"F");i=j}else i++}
    doc.setFont("helvetica","bold");doc.setFontSize(10);doc.text(r.awb,M+tw/2,32+BH+10,{align:"center"});
    doc.setLineWidth(1);doc.line(M,76,rx-6,76);
    const a23=[r.a2,r.a3].filter(Boolean).join(", ");
    const tel=r.tel.startsWith("+")?r.tel:"+91-"+r.tel;
    const last=[r.pin?"PIN "+r.pin:"",r.tel?"Mobile: "+tel:""].filter(Boolean).join("   ");
    const y0=85;let rs=null,rl;
    for(const t of [10,9.5,9,8.5,8,7.5,7]){const L=wrap(r.receiver,t,lw);if(L.length===1&&W(L[0],t)<=lw){rs=t;rl=L;break}}
    if(rs===null){rs=8;rl=wrapName(r.receiver,rs,lw);while(rl.some(x=>W(x,rs)>lw)&&rs>5)rs-=.5}
    let fs=4.5,al=[];
    for(const f of [8,7.5,7,6.5,6,5.5,5,4.5]){fs=f;al=wrap(r.a1,f,lw);if(a23)al.push(a23);al=al.flatMap(l=>wrap(l,f,lw));al.push(last);
      const yend=y0+10+(rl.length-1)*(rs+1)+rs+2+(al.length-1)*(f+1.2);if(al.every(l=>W(l,f)<=lw)&&yend<=PH-9)break}
    let y=y0;T("SHIP TO",6,M,y);y+=10;rl.forEach(l=>{T(l,rs,M,y);y+=rs+1});y+=1;al.forEach(l=>{T(l,fs,M,y);y+=fs+1.2});
    T("ORDER NO",6.5,rx,36);let os=12;while(W(r.order,os)>RC&&os>7)os-=.5;T(r.order,os,rx,36+os+2);
    const q=root.qrcode(0,"M");q.addData(r.order);q.make();const N=q.getModuleCount(),ms=QRS/N,qt=36+os+8;
    for(let i=0;i<N;i++){for(let j=0;j<N;){if(q.isDark(i,j)){let k=j;while(k<N&&q.isDark(i,k))k++;doc.rect(rx+j*ms-.02,qt+i*ms-.02,(k-j)*ms+.04,ms+.04,"F");j=k}else j++}}
    T(r.date,7,rx,qt+QRS+9);T(r.otype,6.5,rx,qt+QRS+17);
  });
  return doc;
}
// make logo from an uploaded image: crop whitespace, pure black, transparent bg
function processLogo(img){const c=document.createElement("canvas");c.width=img.naturalWidth;c.height=img.naturalHeight;const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0);
  const d=g.getImageData(0,0,c.width,c.height),p=d.data;let x0=c.width,y0=c.height,x1=0,y1=0;
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const i=(y*c.width+x)*4;if(p[i]<245||p[i+1]<245||p[i+2]<245){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
  const w=x1-x0+1,h=y1-y0+1,sc=Math.min(1,600/w),o=document.createElement("canvas");o.width=Math.round(w*sc);o.height=Math.round(h*sc);
  const og=o.getContext("2d");og.drawImage(c,x0,y0,w,h,0,0,o.width,o.height);const od=og.getImageData(0,0,o.width,o.height),q=od.data;
  for(let i=0;i<q.length;i+=4){const l=.3*q[i]+.59*q[i+1]+.11*q[i+2];q[i]=q[i+1]=q[i+2]=0;q[i+3]=l<170?255:0}
  og.putImageData(od,0,0);return{url:o.toDataURL("image/png"),ar:o.width/o.height}}
root.Labels={build,rowsFromSheet,processLogo,DEFAULT_LOGO};
if(typeof module!=="undefined")module.exports=root.Labels;
})(typeof window!=="undefined"?window:globalThis);
