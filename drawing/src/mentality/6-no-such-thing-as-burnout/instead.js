// at a glance: every feeling has a fix that is not slowing down
text('slow down',700,130,70); line(520,108,880,120,{strokeWidth:5});
text('do this',1450,130,70);
const rows=[['tired','sleep more, scroll less'],['bored','push harder'],['unmotivated','start the smallest step'],['overwhelmed','write a plan']];
highlight(830,440,370,110);
rows.forEach((r,i)=>{
  const y=330+i*170;
  text(r[0],130,y+30,64,'start');
  arrow([[620,y+10],[680,y-8],[760,y+12]],{strokeWidth:2.6});
  text(r[1],850,y+30,58,'start');
});
signature();
