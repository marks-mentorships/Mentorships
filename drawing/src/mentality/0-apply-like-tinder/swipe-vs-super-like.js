// most applications are swipes (fire and forget); a few roles get a super like (hours of effort)
text('swipe',480,150,70); text('super like',1440,150,70);
line(1000,190,1004,880,{strokeWidth:2});
const cw=100,ch=130,g=30,x0=110,y0=260;
for(let r=0;r<3;r++)for(let c=0;c<6;c++){const x=x0+c*(cw+g),y=y0+r*(ch+g);
  rect(x,y,cw,ch,{strokeWidth:2.4}); ell(x+cw/2,y+40,34,34,{strokeWidth:1.8});
  line(x+20,y+84,x+cw-20,y+84,{strokeWidth:1.6}); line(x+20,y+104,x+cw-20,y+104,{strokeWidth:1.6});}
text('most of your applications',470,790,50); text('a few minutes each',470,860,50,'middle','#666');
highlight(1225,215,430,520);
rect(1250,240,380,470);
ell(1440,320,70,70,{strokeWidth:2.4});
text('tailored resume',1440,460,46); text('referral',1440,540,46); text('reach out',1440,620,46);
text('your top 5-10 roles',1440,790,50); text('hours each',1440,860,50,'middle','#666');
arrow([[1860,520],[1760,500],[1680,470]],{stroke:BLUE,strokeWidth:2.6}); text('real effort',1830,580,46,'middle',BLUE);
signature();
