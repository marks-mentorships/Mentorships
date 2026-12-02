// glance: a template is where you start; the sections only you added are what make the site stop looking like it
// left: the template page, thousands of forks
for(let k=2;k>=1;k--) rect(150+k*22,190-k*22,520,640,{strokeWidth:2});
rect(150,190,520,640,{fill:'#fff',fillStyle:'solid'});
text('your name',410,290,60);
for(let i=0;i<3;i++){ rect(210,360+i*140,400,100,{strokeWidth:2.4}); line(240,410+i*140,520,408+i*140,{strokeWidth:2}); }
text('the template',410,910,58);
text('thousands of forks',410,980,46,'middle','#666');
arrow([[760,500],[850,455],[960,500]],{strokeWidth:3,stroke:BLUE});
text('then add',860,400,50,'middle',BLUE);
// right: yours
const bx=1030,bw=840;
highlight(bx+80,330,bw-160,520);
rect(bx,160,bw,730);
text('your name',bx+bw/2,270,60);
const adds=['data-flow diagram','SQL editor','testimonials IDE'];
adds.forEach((a,i)=>{ rect(bx+120,360+i*170,bw-240,130,{strokeWidth:2.8}); text(a,bx+bw/2,445+i*170,54); });
text('one section at a time',bx+bw/2,960,52);
signature();
