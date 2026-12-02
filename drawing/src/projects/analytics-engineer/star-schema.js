// reader gets: one fact table in the middle, dimensions around it, and the grain written down
const cx=1000;
highlight(740,525,520,120);
rect(700,330,600,320);
text('fct_',cx,420,64);
line(730,450,1270,448,{strokeWidth:2.4});
text('grain:',cx,520,48);text('one row per review',cx,600,52);
// [dim centre x, y], arrow [from], [via], [to]
const dims=[
 [[230,170],[[410,185],[540,250],[696,360]]],
 [[1000,110],[[1000,178],[1008,250],[1000,326]]],
 [[1770,170],[[1590,185],[1460,250],[1304,360]]],
 [[330,800],[[510,780],[600,700],[696,620]]],
 [[1670,800],[[1490,780],[1400,700],[1304,620]]]];
dims.forEach(([[x,y],pts])=>{rect(x-180,y-65,360,130);text('dim_',x,y+22,60);arrow(pts,{strokeWidth:2.4});});
text('surrogate keys',1000,880,52,'middle',BLUE);
arrow([[1000,830],[1010,780],[1000,690]],{strokeWidth:2.6,stroke:BLUE});
signature();
