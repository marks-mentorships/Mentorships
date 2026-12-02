// reader gets: a rested brain beats one more hour of notes
text('a rested brain beats one more hour of notes',1000,110,56);
line(420,400,1580,520,{strokeWidth:4});
line(1000,460,900,700);line(1000,460,1100,700);line(760,700,1240,700,{strokeWidth:3});
line(420,400,330,640,{strokeWidth:2});line(420,400,510,640,{strokeWidth:2});
curve([[300,640],[420,690],[540,640]],{strokeWidth:3});
line(1580,520,1490,760,{strokeWidth:2});line(1580,520,1670,760,{strokeWidth:2});
curve([[1460,760],[1580,810],[1700,760]],{strokeWidth:3});
[0,1,2].forEach(i=>rect(365+i*4,585+i*18,100,34,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'}));
ell(1580,722,96,64,{strokeWidth:3});
curve([[1555,722],[1568,708],[1580,722],[1592,708],[1605,722]],{strokeWidth:2.2});
text('zzz',1680,590,60);
text('one more hour of notes',420,790,50);
highlight(1330,830,500,80);
text('a rested brain',1580,885,54);
arrow([[1850,590],[1800,650],[1750,700]],{strokeWidth:2.6,stroke:BLUE});
text('wins',1870,570,56);
signature();
