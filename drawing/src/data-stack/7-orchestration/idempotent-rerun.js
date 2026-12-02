// reader gets: an idempotent task gives the same result when run twice for one date; an appending one doubles rows
const x0=100,x1=1120,cw=320,rh=100,y0=290;
const hdr=['run_date','order_id'];
function table(x,rows,title){
  text(title,x+cw,140,64);
  hdr.forEach((h,i)=>text(h,x+cw*i+cw/2,y0-25,46));
  rows.forEach((r,j)=>{const y=y0+j*rh; rect(x,y,cw*2,rh); line(x+cw,y+8,x+cw,y+rh-8,{strokeWidth:1.8});
    r.forEach((v,i)=>text(v,x+cw*i+cw/2,y+66,52));});
}
const two=[['2026-03-03','1001'],['2026-03-03','1002']];
table(x0,[...two,...two],'append');
table(x1,two,'replace that date');
highlight(x1-14,y0-14,cw*2+28,2*rh+28);
// run labels on left table
text('run 1',x0+cw*2+40,y0+rh+20,46,'start'); text('run 2',x0+cw*2+40,y0+3*rh+20,46,'start');
text('4 rows: duplicates',x0+cw,y0+4*rh+90,56);
text('2 rows: same result',x1+cw,y0+2*rh+90,56,'middle',BLUE);
text('run twice for the same date',1000,900,50);
signature();
