// obsessed: you look up and it is 2 a.m., nobody asked
text('nobody asked',520,150,56,'middle',BLUE);
arrow([[520,190],[525,225],[520,255]],{stroke:BLUE,strokeWidth:2.4});
person(520,880,{s:0.8,mood:'happy',pose:'point',look:1,to:[980,560]});
rect(1000,380,420,300); text('Parquet',1210,500,64);
line(1050,570,1370,568,{strokeWidth:2}); line(1050,620,1300,622,{strokeWidth:2});
highlight(1500,290,320,440);
ell(1660,460,260,260);
[0,90,180,270].forEach(a=>{const r=a*Math.PI/180;line(1660+105*Math.sin(r),460-105*Math.cos(r),1660+122*Math.sin(r),460-122*Math.cos(r),{strokeWidth:2});});
line(1660,460,1660,375,{strokeWidth:3.4}); line(1660,460,1725,423,{strokeWidth:3.4});
text('2 a.m.',1660,690,64);
text('time flies',1660,210,56);
signature();
