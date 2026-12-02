// reader gets: a DAG: a daily trigger, parallel scrape tasks, then dbt, then the dashboard refresh
ell(190,500,290,140); text('6am daily',190,516,52);
const sx=470,sw=330,sh=100;
highlight(sx-30,170,sw+60,640);
const sy=[220,370,620,740];
[['scrape_1',220],['scrape_2',370],['scrape_26',700]].forEach(([n,y])=>{rect(sx,y,sw,sh);text(n,sx+sw/2,y+66,54);});
text('...',sx+sw/2,610,80);
text('26 in parallel',sx+sw/2,130,50);
const dx=960,dw=300; rect(dx,450,dw,110); text('dbt_build',dx+dw/2,518,54);
const rx=1350,rw=560; rect(rx,450,rw,110); text('refresh_dashboard',rx+rw/2,518,54);
// trigger to scrapes
[270,420,750].forEach(y=>arrow([[340,500],[400,(500+y+50)/2],[sx-14,y+50]],{strokeWidth:2.4}));
// scrapes to dbt
[270,420,750].forEach(y=>arrow([[sx+sw+14,y+50],[dx-110,(500+y)/2+30],[dx-14,505]],{strokeWidth:2.4,stroke:INK}));
text('waits for all',(sx+sw+dx)/2,880,50,'middle',BLUE);
arrow([[dx+dw+12,505],[dx+dw+55,500],[rx-14,505]],{strokeWidth:2.8});
signature();
