// reader gets: a 15-minute chat gets you the team, the culture, initiative, sometimes a referral
highlight(1290,150,660,170);
ell(1000,500,460,300);
text('15-minute',1000,490,60);text('coffee chat',1000,560,60);
const box=(cx,cy,main,sub)=>{rect(cx-310,cy-80,620,160);text(main,cx,cy-5,56);text(sub,cx,cy+50,42);};
box(380,235,'the team','stack, first month');
box(380,765,'the culture','is this the job for me?');
box(1620,235,'initiative','most candidates skip it');
box(1620,765,'sometimes a referral','a good word to the manager');
arrow([[800,430],[740,360],[700,320]],{strokeWidth:2.4});
arrow([[800,570],[740,640],[700,690]],{strokeWidth:2.4});
arrow([[1200,430],[1260,360],[1300,320]],{strokeWidth:2.4});
arrow([[1200,570],[1260,640],[1300,690]],{strokeWidth:2.4,stroke:BLUE});
signature();
