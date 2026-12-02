// glance: a visitor from your resume gives you about 30 seconds: who you are, what you build, 1-2 projects worth opening
text('someone clicks through from your resume',1000,110,60);
highlight(1550-215,245,430,400)                       // the thing worth opening
line(150,480,1760,476,{strokeWidth:3.4});
arrow([[1700,476],[1760,478],[1830,477]],{strokeWidth:3.4});
const stops=[[450,'who you are','photo + bio'],[1000,'what you build','profile README'],[1550,'1-2 projects','pinned repos']];
highlight(1550-215,245,430,400);                       // the thing worth opening
stops.forEach(([x,a,b],i)=>{
  ell(x,476,70,70,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});
  text(String(i+1),x,500,52);
  text(a,x,320,58);
  text(b,x,600,46,'middle','#666');
});
text('about 30 seconds',1000,820,58,'middle',BLUE);
curve([[150,720],[600,780],[1000,730],[1400,780],[1700,725]],{strokeWidth:2.6,stroke:BLUE});
signature();
