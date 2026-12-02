// at a glance: school lets all top 30 in, work has one offer and people judging
text('school',480,110,64); text('real world',1480,110,64);
line(1000,60,1000,860,{strokeWidth:2});
const s=52,g=14;
for(let r=0;r<3;r++)for(let i=0;i<10;i++){const x=110+i*(s+g),y=230+r*(s+g);rect(x,y,s,s,{strokeWidth:2.4});
  curve([[x+10,y+28],[x+22,y+40],[x+42,y+12]],{strokeWidth:2.4});}
text('top 30 by score',480,520,56); text('everyone can make it',480,600,48,'middle','#666');
const xs=[1110,1240,1370,1500,1630,1760];
highlight(xs[2]-14,216,s+98,s+98);
xs.forEach(x=>rect(x,230,s+70,s+70,{strokeWidth:2.4}));
text('1 offer',1480,520,64);
arrow([[xs[2]+60,330],[xs[2]+70,420],[xs[2]+90,460]],{strokeWidth:2.4,stroke:BLUE});
text('people judge who they believe',1480,640,46,'middle','#666');
signature();
