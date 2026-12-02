// reader gets: dbt tests catch a duplicate id and an impossible rating before the dashboard ever sees them
const hd=['review_id','airline_key','rating'];
const rows=[['101','a1','8'],['102','a2','9'],['102','a2','9'],['104','a3','11']];
const x0=120,cw=250,rh=100,y0=250;
text('fct_reviews',x0+cw*1.5,130,64);
hd.forEach((h,i)=>text(h,x0+cw*i+cw/2,y0-25,46));
highlight(x0-10,y0+rh-10,cw*3+20,2*rh+20);
rows.forEach((r,j)=>{const y=y0+j*rh; rect(x0,y,cw*3,rh);
  line(x0+cw,y+8,x0+cw,y+rh-8,{strokeWidth:1.8}); line(x0+2*cw,y+8,x0+2*cw,y+rh-8,{strokeWidth:1.8});
  r.forEach((v,i)=>text(v,x0+cw*i+cw/2,y+66,54));});
ell(x0+2*cw+cw/2,y0+3*rh+rh/2,130,90,{stroke:BLUE,strokeWidth:2.8});
// tests
const tx=1130;
text('unique',tx,y0+rh+110,60,'start'); text('on review_id',tx,y0+rh+170,46,'start');
text('rating 1 to 10',tx,y0+3*rh+60,60,'start'); text('custom test',tx,y0+3*rh+120,46,'start');
arrow([[tx-30,y0+rh+110],[x0+3*cw+90,y0+rh+90],[x0+3*cw+14,y0+2*rh-10]],{strokeWidth:2.6});
arrow([[tx-30,y0+3*rh+50],[x0+3*cw+90,y0+3*rh+55],[x0+3*cw+14,y0+3*rh+50]],{strokeWidth:2.6});
// bottom: build stops
text('dbt build',300,930,60); 
arrow([[470,910],[620,915],[780,910]],{strokeWidth:2.6});
line(860,880,920,940,{strokeWidth:5}); line(920,880,860,940,{strokeWidth:5});
arrow([[990,910],[1130,915],[1270,910]],{strokeWidth:2.6,roughness:2.2});
text('dashboard',1480,930,60);
text('never sees it',1480,990,46);
signature();
