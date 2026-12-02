// reader gets: raw -> staging -> intermediate -> marts -> BI, and each layer has exactly one job
const bx=[[50,300],[430,400],[950,400],[1470,480]], y=330,h=330;
const names=['sources','stg_','int_','fct_ / dim_'], jobs=['raw tables','rename, cast','joins, logic','what BI reads'];
highlight(430,y+h+40,1520,90);
bx.forEach(([x,w],i)=>{rect(x,y,w,h);text(names[i],x+w/2,y+150,i===3?58:64);line(x+30,y+190,x+w-30,y+188,{strokeWidth:2.2});text(jobs[i],x+w/2,y+260,46);});
text('staging',630,y-40,46,'middle','#666');text('intermediate',1150,y-40,46,'middle','#666');text('marts',1710,y-40,46,'middle','#666');
[[352,430],[832,950],[1352,1470]].forEach(([a,b],i)=>arrow([[a,y+h/2],[(a+b)/2,y+h/2-14],[b-6,y+h/2]],{strokeWidth:2.8,stroke:i===2?BLUE:INK}));
text('one job per layer',1190,y+h+105,58);
signature();
