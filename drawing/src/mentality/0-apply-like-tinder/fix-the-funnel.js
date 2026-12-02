// no matches? find the weak stage of the funnel and fix that one
const stages=['applications','replies','interviews','offers'], ws=[760,620,480,340], cx=500;
stages.forEach((s,i)=>{const y=150+i*190; rect(cx-ws[i]/2,y,ws[i],120); text(s,cx,y+78,56);
  if(i<3) arrow([[cx,y+128],[cx+3,y+155],[cx,y+182]],{strokeWidth:2.4});});
text('if it is low, fix:',1380,120,58);
highlight(960,255,520,70);
const fixes=['first 5 seconds','fit + keywords','interview prep'];
fixes.forEach((f,i)=>{const c=305+i*190; text(f,1000,c+16,52,'start');
  arrow([[950,c+4],[915,c+14],[870,c]],{strokeWidth:2.2});});
text('30-50 applications',1350,830,54,'middle',BLUE);
text('and you know which stage broke',1350,895,46);
signature();
