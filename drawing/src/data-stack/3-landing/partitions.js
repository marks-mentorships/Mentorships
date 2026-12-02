// one folder per load date: a bad day is one folder to delete and reload
const x=90, y0=180, dy=120;
text('raw/',x,y0,60,'start');
text('reviews/',x+90,y0+dy,60,'start');
line(x+30,y0+25,x+30,y0+dy-20,{strokeWidth:2}); 
const days=['2026-11-01','2026-11-02','2026-11-03'];
line(x+120,y0+dy+25,x+120,y0+dy*4-25,{strokeWidth:2});
highlight(x+160,y0+dy*4-62,1060,80);
days.forEach((d,i)=>{const y=y0+dy*(i+2);
  line(x+120,y-18,x+160,y-18,{strokeWidth:2});
  text('load_date='+d+'/',x+180,y,50,'start');
  text('part-0.parquet',x+900,y,44,'start','#666');});
arrow([[1500,y0+dy*4+100],[1440,y0+dy*4+50],[1340,y0+dy*4+10]],{strokeWidth:3,stroke:BLUE});
text('bad day?',1520,y0+dy*4+140,56,'start',BLUE);
text('delete one folder, reload it',90,y0+dy*5+80,50,'start');
text('append only, never overwrite',90,y0+dy*5+160,40,'start','#666');
signature();
