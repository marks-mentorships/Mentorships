// one application in flight is life or death; ten in flight, each is just one hand
text('one in flight',500,160,66); text('ten in flight',1485,160,66);
rect(370,260,260,340); ell(500,350,80,80,{strokeWidth:2.4}); text('!',500,520,110);
text('every email:',500,690,50); text('life or death',500,760,50);
highlight(1120,235,730,370);
for(let r=0;r<2;r++)for(let c=0;c<5;c++){const x=1150+c*140,y=260+r*180; rect(x,y,110,140,{strokeWidth:2.4});ell(x+55,y+45,34,34,{strokeWidth:1.8});line(x+20,y+95,x+90,y+95,{strokeWidth:1.6});}
text('each one is just one hand',1485,700,52);
arrow([[690,440],[800,410],[1090,430]],{stroke:BLUE,strokeWidth:3}); text('build a pipeline',890,360,50,'middle',BLUE);
signature();
