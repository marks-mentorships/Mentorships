// at a glance: ten easy reps change nothing, the last reps you can't finish are where you grow
text('10 comfortable reps',460,110,56); text("push until you can't",1440,110,56);
const sw=66,gp=14,y=300;
highlight(1100+7*(sw+gp)-14,y-24,3*(sw+gp)+2,sw+48);
for(let i=0;i<10;i++){
  rect(80+i*(sw+gp),y,sw,sw); text(String(i+1),80+i*(sw+gp)+sw/2,y+50,38);
  rect(1100+i*(sw+gp),y,sw,sw);
  if(i<9) text(String(i+1),1100+i*(sw+gp)+sw/2,y+50,38);
}
line(1100+9*(sw+gp)+12,y+12,1100+9*(sw+gp)+sw-12,y+sw-12,{strokeWidth:4});
line(1100+9*(sw+gp)+sw-12,y+12,1100+9*(sw+gp)+12,y+sw-12,{strokeWidth:4});
text('same weight',480,y+190,50); text('exactly where you are',480,y+270,46,'middle','#666');
text('growth',1100+8.5*(sw+gp)+sw/2,y+190,54);
arrow([[1100+8.5*(sw+gp)+30,y+160],[1100+8.5*(sw+gp)+40,y+120],[1100+8.5*(sw+gp)+30,y+95]],{strokeWidth:2.4,stroke:BLUE});
text('then rest, then go again',1440,y+420,54);
line(1000,200,1000,y+520,{strokeWidth:2});
signature();
