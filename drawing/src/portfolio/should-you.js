// glance: any one of three things is true, build the site; none of them, build projects first
text('any one of these true?',420,90,58);
const qs=[['3+ projects',230],['you write',410],['presentation matters',590]];
qs.forEach(([t,y])=>{ell(420,y,720,125,{strokeWidth:2.6});text(t,420,y+18,52);});
text('(analytics, BI, consulting)',420,700,44,'middle','#666');
highlight(1230,300,640,280);
rect(1260,330,580,220);
text('build the site',1550,455,64);
arrow([[790,230],[960,290],[1240,400]],{strokeWidth:2.6});
arrow([[790,410],[980,420],[1240,440]],{strokeWidth:2.6});
arrow([[790,590],[960,540],[1240,480]],{strokeWidth:2.6});
text('yes',960,360,48);
// none of them
ell(420,860,720,125,{strokeWidth:2.6}); text('none of them',420,878,52);
arrow([[790,860],[1000,900],[1240,860]],{strokeWidth:3,stroke:BLUE});
rect(1260,760,580,200); text('projects first',1550,880,60);
signature();
