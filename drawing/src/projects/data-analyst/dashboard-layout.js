// reader gets: most important number top-left and big, details below/right, colour only where it means something
text('one question per page',1000,80,58);
rect(260,120,1480,740);
highlight(285,150,440,300);
rect(300,165,380,260); text('the number',490,290,64); text('top-left, big',490,360,44,'middle','#666');
['date','region','segment'].forEach((t,i)=>{const x=900+i*270;rect(x,160,220,76);text(t,x+110,214,46);});
text('filters people use',1280,290,40,'middle','#666');
// bars: all grey, one blue
const hs=[140,190,160,230,150,180];
hs.forEach((h,i)=>rect(330+i*110,830-h,70,h,{fill:i===3?BLUE:'#ddd',fillStyle:'solid',strokeWidth:2.6}));
line(310,832,1000,832,{strokeWidth:2.6});
text('colour means something',320,540,50,'start',BLUE);
arrow([[760,556],[720,580],[712,600]],{strokeWidth:2.6,stroke:BLUE});
// line chart
line(1080,830,1700,830,{strokeWidth:2.6});line(1080,830,1080,500,{strokeWidth:2.6});
curve([[1110,780],[1240,700],[1370,740],[1510,620],[1660,650]],{strokeWidth:3.2});
text('details below and right',1390,470,46,'middle','#666');
signature();
