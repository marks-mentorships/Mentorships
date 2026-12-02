// glance: my profile README has five parts in order, and scheduled workflows keep it fresh on their own
text('profile README, top to bottom',150,90,56,'start');
const x=150,w=720,y0=150,bh=165;
const parts=['header','about me + links','experience','tech stack','stats'];
highlight(x+8,y0+bh+8,w-16,bh-16);               // about me: the lineage diagram built from my own activity
parts.forEach((p,i)=>{
  rect(x,y0+i*bh,w,bh,{strokeWidth:2.8});
  text((i+1)+'.',x+60,y0+i*bh+bh/2+18,54);
  text(p,x+w/2+30,y0+i*bh+bh/2+18,56);
});
// the workflows
rect(1300,330,600,230,{strokeWidth:3});
text('8 scheduled',1600,430,60); text('GitHub Actions',1600,505,56);
text('it updates itself',1600,270,52,'middle','#666');
arrow([[1290,420],[1100,385],[890,410]],{strokeWidth:3,stroke:BLUE});
text('redraws nightly',1090,335,46,'middle',BLUE);
arrow([[1550,575],[1400,790],[890,880]],{strokeWidth:2.6});
text('every 2 hours',1250,940,46,'middle','#666');
signature();
