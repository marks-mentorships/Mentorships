// reader gets: oltp keeps a row together, olap keeps a column together, so sum(revenue) touches one column
const hdr=['order_id','month','revenue'];
const rows=[['123','jan','120'],['124','jan','80'],['125','feb','200'],['126','feb','50']];
text('row-oriented (oltp)',480,120,60); text('column-oriented (olap)',1460,120,60);
// left: one box per row
const lx=140, ly=270, rh=100, rg=24, cw=220;
hdr.forEach((h,i)=>text(h,lx+cw*i+cw/2,225,46));
rows.forEach((r,j)=>{const y=ly+j*(rh+rg); rect(lx,y,cw*3,rh);
  line(lx+cw,y+8,lx+cw,y+rh-8,{strokeWidth:1.8}); line(lx+2*cw,y+8,lx+2*cw,y+rh-8,{strokeWidth:1.8});
  r.forEach((v,i)=>text(v,lx+cw*i+cw/2,y+68,54));});
text('whole row together',lx+cw*1.5,ly+4*(rh+rg)+60,50);
arrow([[lx+cw*3+110,ly+rh/2+30],[lx+cw*3+50,ly+rh/2+14],[lx+cw*3+14,ly+rh/2+4]],{stroke:BLUE,strokeWidth:2.6});
text('order 123',lx+cw*3+40,ly+rh/2+90,50,'start',BLUE);
// right: one box per column
const rx=1140, cw2=200, cg=30, ch=4*rh+3*rg;
highlight(rx+2*(cw2+cg)-14,ly-14,cw2+28,ch+28);
hdr.forEach((h,i)=>{const x=rx+i*(cw2+cg); text(h,x+cw2/2,225,46); rect(x,ly,cw2,ch);
  for(let j=1;j<4;j++)line(x+8,ly+j*(rh+rg)-rg/2,x+cw2-8,ly+j*(rh+rg)-rg/2,{strokeWidth:1.8});
  rows.forEach((r,j)=>text(r[i],x+cw2/2,ly+j*(rh+rg)+68,54));});
text('sum(revenue) reads this one',1560,ly+4*(rh+rg)+60,50);
signature();
