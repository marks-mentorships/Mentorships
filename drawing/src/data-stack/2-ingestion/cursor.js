// incremental load: only rows newer than the saved cursor
const rows=[['101','2026-11-01'],['102','2026-11-02'],['103','2026-11-03'],['104','2026-11-03'],['105','2026-11-04']];
const x=60,y=250,rh=95,c1=150,c2=380;
text('source: orders',x+265,175,56);
highlight(x-10,y+rh*3-5,c1+c2+20,rh*3+10);
rect(x,y,c1+c2,rh*6);
line(x,y+rh,x+c1+c2,y+rh,{strokeWidth:2.4}); line(x+c1,y,x+c1,y+rh*6,{strokeWidth:2});
text('id',x+c1/2,y+66,40,'middle','#666'); text('updated_at',x+c1+c2/2,y+66,40,'middle','#666');
rows.forEach((r,i)=>{text(r[0],x+c1/2,y+rh*(i+1)+66,42);text(r[1],x+c1+c2/2,y+rh*(i+1)+66,42);});
line(x-20,y+rh*3,x+c1+c2+20,y+rh*3,{strokeWidth:3.5,strokeLineDash:[18,10],roughness:1});
text('saved cursor: 2026-11-02',680,y+rh*3-20,48,'start',BLUE);
arrow([[675,y+rh*3-45],[650,y+rh*3-25],[x+c1+c2+30,y+rh*3-2]],{strokeWidth:3,stroke:BLUE});
text('run 2 loads these',680,y+rh*4+55,48,'start');
arrow([[1100,y+rh*4+35],[1190,y+rh*4+15],[1280,y+rh*4+25]],{strokeWidth:3});
rect(1300,y+rh*3-40,520,rh*3+80);
text('your platform',1560,y+rh*3+25,46); text('103  104  105',1560,y+rh*4+70,50); text('3 new rows',1560,y+rh*5+60,36,'middle','#666');
text('next cursor: 2026-11-04',1060,935,50,'middle','#666');
signature();
