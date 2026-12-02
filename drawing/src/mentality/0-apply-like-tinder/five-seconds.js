// a resume gets about 5 seconds, so the best stuff goes at the top
ell(330,380,260,260); line(330,380,330,290,{strokeWidth:2.6}); line(330,380,395,410,{strokeWidth:2.6});
text('about 5 seconds',330,600,60);
highlight(680,285,640,185);
rect(700,130,600,740);
ell(1000,205,90,90,{strokeWidth:2.4});
text('strongest achievement',1000,365,46); text('only-me advantage',1000,435,46);
for(let i=0;i<4;i++) line(780,540+i*80,1220,542+i*80,{strokeWidth:2});
arrow([[480,330],[580,290],[675,350]],{stroke:BLUE,strokeWidth:2.8});
text('cut these:',1580,300,56);
['typos','broken links','empty github'].forEach((t,i)=>{const y=400+i*100; text(t,1440,y,52,'start'); line(1430,y-20,1560+t.length*18,y-18,{strokeWidth:2});});
signature();
