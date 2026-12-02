// at a glance: the pitch is three beats, and the middle one is only yours
text('the pitch, in three beats',1000,110,56);
const bw=520,bh=200,y=250,xs=[70,740,1410];
const head=['who you are','only-me fact','what it means'];
const l1=['a data analyst','SQL since','6 years of SQL'], l2=['','high school','1,000+ problems'];
highlight(xs[1]-20,y-20,bw+40,bh+40);
for(let i=0;i<3;i++){
  rect(xs[i],y,bw,bh);
  text(head[i],xs[i]+bw/2,y+bh/2+20,60);
  text(l1[i],xs[i]+bw/2,y+bh+130,52);
  if(l2[i]) text(l2[i],xs[i]+bw/2,y+bh+200,52);
}
for(let i=0;i<2;i++) arrow([[xs[i]+bw+20,y+bh/2],[xs[i]+bw+75,y+bh/2-25],[xs[i]+bw+130,y+bh/2]],{strokeWidth:2.6});
signature();
