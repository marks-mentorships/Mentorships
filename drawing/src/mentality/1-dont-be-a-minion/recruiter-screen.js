// a recruiter's screen: hundreds of identical profiles
person(270,900,{pose:'point',mood:'unsure',look:1,s:0.62,to:[560,430]});
highlight(690,85,540,95);
text('minion profiles',960,160,64);
rect(560,200,800,460);
for(let r=0;r<3;r++)for(let c=0;c<5;c++){const x=580+c*154,y=222+r*140;
  rect(x,y,130,120,{strokeWidth:2});ell(x+65,y+36,36,36,{strokeWidth:1.8});
  line(x+22,y+78,x+108,y+78,{strokeWidth:1.6});line(x+22,y+98,x+108,y+98,{strokeWidth:1.6});}
line(960,660,960,730,{strokeWidth:3}); line(820,735,1100,735,{strokeWidth:3});
rect(1550,250,360,300);
ell(1730,330,80,80,{strokeWidth:2.4}); text('SQL · Python',1730,440,44); text('Power BI',1730,500,44);
text('same headline',1730,200,52);
arrow([[1245,260],[1400,235],[1530,330]],{stroke:BLUE,strokeWidth:2.6});
text('same Titanic notebook, same portfolio template',1000,820,50);
text("interchangeable people don't get picked",1000,890,50,'middle','#666');
signature();
