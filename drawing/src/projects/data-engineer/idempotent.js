// reader gets: run the same day twice; append doubles the rows, an idempotent load keeps the count
text('same day, run twice',1000,90,60);
const cell=(x,y,v,o)=>{rect(x,y,110,110,o);text(v,x+55,y+75,56);};
// row 1: append
text('append',60,330,60,'start');
['1','2','3','1','2','3'].forEach((v,i)=>cell(520+i*140,270,v));
line(520+3*140-10,260,520+3*140-10,400,{strokeWidth:2.4,strokeLineDash:[10,10]});
text('run 1',520+1.5*140-10,250,40,'middle','#666');text('run 2',520+4.5*140-10,250,40,'middle','#666');
text('3 duplicates',520+4.5*140-10,445,44,'middle','#666');
text('6 rows',1620,350,64,'start');
// row 2: idempotent
highlight(1560,560,380,120);
text('idempotent',60,620,60,'start');
['1','2','3'].forEach((v,i)=>cell(520+i*140,560,v));
text('run 1 and run 2',520+1.5*140-10,535,40,'middle','#666');
text('3 rows',1620,640,64,'start');
arrow([[1150,640],[1060,625],[950,620]],{strokeWidth:2.8,stroke:BLUE});
text('same as run 1',1160,650,52,'start',BLUE);
signature();
