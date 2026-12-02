// glance: a duty line says nothing; a good Experience bullet is action + tool + result, and the result carries a number
text('responsible for building dashboards.',1000,150,60);
line(330,128,1670,134,{strokeWidth:3.4});               // struck out
text('a duty, not a result',1000,235,46,'middle','#666');
const y=400,h=190;
highlight(1320,y-20,600,h+40);
rect(100,y,400,h); rect(600,y,640,h); rect(1340,y,560,h);
text('built',300,y+118,64); text('Power BI + SQL Server',920,y+112,52); text('~6 hours/week saved',1620,y+110,48);
text('+',550,y+112,80); text('+',1290,y+112,80);
text('action',300,y+h+75,50,'middle','#666'); text('tool',920,y+h+75,50,'middle','#666'); text('result',1620,y+h+75,50,'middle','#666');
text('a bullet someone remembers',700,910,58);
arrow([[1620,765],[1635,725],[1620,695]],{strokeWidth:2.8,stroke:BLUE});
text('a number',1620,820,46,'middle',BLUE);
signature();
