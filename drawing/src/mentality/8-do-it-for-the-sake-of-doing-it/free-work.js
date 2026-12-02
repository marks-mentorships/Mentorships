// what I did for free, and what came back (no invoice)
text('free, no invoice',400,110,56);
const L=['Substack posts','Xóm Data posts','collabs','resume reviews','mentoring'];
L.forEach((t,i)=>{rect(120,170+i*130,560,100);text(t,400,245+i*130,56);});
arrow([[760,500],[900,450],[1090,500]],{stroke:BLUE,strokeWidth:3.2});
text('came back later',925,410,48,'middle',BLUE);
text('never planned',1500,110,56);
highlight(1180,150,640,640);
const R=['skills','people know my work','friends who vouch','community'];
R.forEach((t,i)=>{rect(1210,190+i*150,580,110);text(t,1500,265+i*150,52);});
signature();
