// raw rows plus three metadata columns: when, from where, which run
const cols=[['review_id',200],['text',320],['_loaded_at',400],['_source',420],['_run_id',280]];
const rows=[['7001','great crew','2026-11-03 02:00','airlinequality.com','run_0412'],['7002','late again','2026-11-03 02:00','airlinequality.com','run_0412'],['7003','ok flight','2026-11-04 02:00','airlinequality.com','run_0413']];
const x=60,y=240,rh=100,tw=cols.reduce((a,c)=>a+c[1],0);
text('raw.reviews',x+tw/2,170,60);
const mx=x+520; highlight(mx-5,y-5,tw-520+10,rh*4+10);
rect(x,y,tw,rh*4); line(x,y+rh,x+tw,y+rh,{strokeWidth:2.4});
let cx=x; cols.forEach(([n,w],i)=>{if(i)line(cx,y,cx,y+rh*4,{strokeWidth:2});
  text(n,cx+w/2,y+66,42,'middle','#666'); rows.forEach((r,j)=>text(r[i],cx+w/2,y+rh*(j+1)+66,38)); cx+=w;});
arrow([[mx+700,y+rh*4+170],[mx+640,y+rh*4+100],[mx+600,y+rh*4+30]],{strokeWidth:3,stroke:BLUE});
text('who, when, which run',mx+720,y+rh*4+200,56,'start',BLUE);
text('two numbers disagree? start here',x,y+rh*4+200,46,'start','#666');
signature();
