// glance: keywords are what you share with everyone; the six kinds of only-me fact are what you don't
text('keywords: everyone has them',1000,100,60);
text('your angle: only you have it',1000,190,60);
const cx=1000, cy=600;
ell(cx,cy,400,230,{strokeWidth:3.4});
text('only-me',cx,cy-5,64); text('facts',cx,cy+65,64);
const L=[['a number',400,350],['something people use',400,600],['a community you run',400,850]];
const R=[['data nobody has',1600,350],['an unusual path',1600,600],['an obsession',1600,850]];
highlight(110,290,580,120);                         // the number: first thing a recruiter can check
[...L,...R].forEach(([t,x,y])=>{ell(x,y,620,125,{strokeWidth:2.6});text(t,x,y+18,50);});
arrow([[cx-200,cy-60],[cx-330,cy-200],[cx-300,350]],{strokeWidth:2.8,stroke:BLUE});
arrow([[cx-200,cy+10],[cx-260,cy+5],[cx-310,cy]]); arrow([[cx-190,cy+60],[cx-300,cy+200],[cx-290,850]]);
arrow([[cx+200,cy-60],[cx+330,cy-200],[cx+290,350]]);
arrow([[cx+200,cy+10],[cx+260,cy+5],[cx+310,cy]]); arrow([[cx+190,cy+60],[cx+300,cy+200],[cx+290,850]]);
signature();
