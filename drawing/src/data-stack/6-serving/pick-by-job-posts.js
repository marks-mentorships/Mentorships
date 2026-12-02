// reader gets: pick the BI tool in three checks: job posts first, then who can open it, then your laptop
const bw=460,bh=480,gap=80,x0=60,by=250;
const bx=i=>x0+i*(bw+gap);
['read 20 job posts','who can open it','your laptop'].forEach((t,i)=>{text(t,bx(i)+bw/2,170,56);rect(bx(i),by,bw,bh);});
// step 1: tally of 15
highlight(bx(0)+20,by+40,bw-40,230);
for(let g=0;g<3;g++){const gx=bx(0)+55+g*115;for(let k=0;k<4;k++)line(gx+k*20,by+70,gx+k*20+2,by+230,{strokeWidth:4});line(gx-12,by+200,gx+72,by+100,{strokeWidth:4});}
text('power bi: 15 of 20',bx(0)+bw/2,by+360,46);
text('count tool names',bx(0)+bw/2,by+430,46);
// step 2: browser with a link
rect(bx(1)+60,by+60,bw-120,200); line(bx(1)+60,by+110,bx(1)+bw-60,by+110,{strokeWidth:2});
rect(bx(1)+100,by+170,50,70,{strokeWidth:2.4}); rect(bx(1)+170,by+140,50,100,{strokeWidth:2.4}); rect(bx(1)+240,by+190,50,50,{strokeWidth:2.4});
text('public link',bx(1)+bw/2,by+360,52);
text('not a screenshot',bx(1)+bw/2,by+430,46);
// step 3: laptop
rect(bx(2)+110,by+60,bw-220,150); line(bx(2)+70,by+240,bx(2)+bw-70,by+240,{strokeWidth:3});
text('mac',bx(2)+bw/2,by+155,60);
text('power bi desktop',bx(2)+bw/2,by+360,46);
text('windows only',bx(2)+bw/2,by+430,46);
// arrows between steps and to the pick
arrow([[bx(0)+bw+8,by+240],[bx(0)+bw+40,by+236],[bx(1)-10,by+240]],{strokeWidth:2.6});
arrow([[bx(1)+bw+8,by+240],[bx(1)+bw+40,by+236],[bx(2)-10,by+240]],{strokeWidth:2.6});
arrow([[bx(2)+bw+12,by+240],[bx(2)+bw+50,by+228],[1700,by+240]],{strokeWidth:3,stroke:BLUE});
text('pick one',1715,by+262,58,'start');
signature();
