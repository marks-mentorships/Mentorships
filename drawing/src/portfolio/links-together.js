// glance: LinkedIn, GitHub and the portfolio link to each other and must tell one story: same titles, same dates
highlight(720,520,560,230);
const n=[['linkedin',1000,160],['github',400,800],['portfolio',1600,800]];
n.forEach(([t,x,y])=>{ell(x,y,520,150,{strokeWidth:3});text(t,x,y+20,62);});
// linkedin -> github, and back
arrow([[860,235],[690,430],[540,725]],{strokeWidth:2.6});
arrow([[330,725],[420,420],[740,200]],{strokeWidth:2.6});
// linkedin -> portfolio, and back
arrow([[1140,235],[1310,430],[1460,725]],{strokeWidth:2.6});
arrow([[1670,725],[1580,420],[1260,200]],{strokeWidth:2.6});
text('same titles',1000,615,60); text('same dates',1000,700,60);
signature();
