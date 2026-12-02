// reader gets: the logic lives in the mart; the dashboard only reads it
const hd=['airline_key','month','rating'];
const rows=[['a1','jan','8'],['a2','jan','6'],['a1','feb','9'],['a2','feb','7']];
const x0=100,cw=240,rh=100,y0=330;
text('fct_reviews',x0+cw*1.5,170,64); text('logic lives here',x0+cw*1.5,240,50);
highlight(x0-16,y0-60,cw*3+32,rh*5+40);
hd.forEach((h,i)=>text(h,x0+cw*i+cw/2,y0-10,46));
rows.forEach((r,j)=>{const y=y0+30+j*rh-30+30; rect(x0,y,cw*3,rh-14);
  line(x0+cw,y+6,x0+cw,y+rh-20,{strokeWidth:1.8}); line(x0+2*cw,y+6,x0+2*cw,y+rh-20,{strokeWidth:1.8});
  r.forEach((v,i)=>text(v,x0+cw*i+cw/2,y+62,52));});
// sql arrow
arrow([[880,520],[1000,490],[1130,520]],{strokeWidth:3.2,stroke:BLUE});
text('sql',1005,450,58);
// dashboard
const dx=1190,dy=250,dw=700,dh=520;
text('dashboard',dx+dw/2,170,64); text('only reads',dx+dw/2,230,50);
rect(dx,dy,dw,dh); line(dx,dy+80,dx+dw,dy+80,{strokeWidth:2});
text('avg rating by month',dx+dw/2,dy+58,46);
const base=dy+dh-90;
rect(dx+170,base-7*32,130,7*32); rect(dx+400,base-8*32,130,8*32);
text('7',dx+235,base-7*32-14,50); text('8',dx+465,base-8*32-14,50);
text('jan',dx+235,base+56,46); text('feb',dx+465,base+56,46);
line(dx+110,base,dx+590,base,{strokeWidth:2.4});
signature();
