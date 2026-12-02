// reader gets: use every weekly invitation, an unused one is a free introduction thrown away
text('around 70 invitations a week (check yours)',1000,100,54);
const env=(x,y)=>{rect(x,y,160,100,{strokeWidth:2.6});line(x,y,x+80,y+55,{strokeWidth:2.2});line(x+160,y,x+80,y+55,{strokeWidth:2.2});};
highlight(170,190,1380,150);
for(let i=0;i<6;i++)env(200+i*230,215);
text('...',1650,300,90);
text('use all of them, every week',860,430,56);
env(300,600);
line(290,590,470,710,{strokeWidth:4});line(470,590,290,710,{strokeWidth:4});
text('unused invitation',380,790,50);
arrow([[520,650],[700,625],[900,650]],{strokeWidth:2.6,stroke:BLUE});
text('a free introduction thrown away',940,665,56,'start');
signature();
