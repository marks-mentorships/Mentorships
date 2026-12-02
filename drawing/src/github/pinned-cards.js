// glance: four tutorial repos every candidate has vs one repo with data nobody else can get
text('pinned repos',150,90,56,'start');
const names=['titanic','netflix eda','iris','superstore'];
names.forEach((n,i)=>{
  const x=150+(i%2)*430, y=190+Math.floor(i/2)*330;
  rect(x,y,380,270,{strokeWidth:2.8});
  text(n,x+190,y+110,54);
  line(x+50,y+160,x+330,y+158,{strokeWidth:2});
  line(x+50,y+210,x+250,y+212,{strokeWidth:2});
});
text('x 1,000 candidates',500,880,52,'middle','#666');
text('vs',1020,520,64);
// the only-me repo
highlight(1150,160,730,610);
rect(1180,190,670,550);
text('skytrax reviews',1515,290,62);
line(1230,330,1800,328,{strokeWidth:2});
text('160K+ airline reviews',1515,430,54);
text('scraped by me',1515,510,54);
text('26 parallel Airflow tasks',1515,610,50);
text('site now shut down',1515,700,46,'middle','#666');
text('nobody can recreate it',1515,930,58);
arrow([[1515,855],[1560,820],[1535,782]],{strokeWidth:2.6,stroke:BLUE});
signature();
