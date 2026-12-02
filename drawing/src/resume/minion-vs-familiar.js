// reader gets: the minion resume is a loud two-column design; the good one looks familiar and wins on numbers
const scrib=(x,y,w,n,gap=44)=>{for(let i=0;i<n;i++)line(x,y+i*gap,x+w-(i%3===2?120:0),y+i*gap+2,{strokeWidth:2.2});};
// left: minion
rect(190,110,620,760);
rect(190,110,220,760);
ell(300,210,110,110);
[0,1,2,3].forEach(i=>{const y=340+i*80;rect(215,y,170,30,{strokeWidth:2.2});rect(215,y,[130,100,150,70][i],30,{fill:'#ccc',fillStyle:'solid',stroke:'none'});});
text('objective:',440,190,40,'start','#666');scrib(440,225,340,3);
scrib(440,400,340,10,46);
text('minion resume',500,950,56);
// right: familiar
highlight(1100,420,150,90);highlight(1100,540,160,90);highlight(1100,660,150,90);
rect(1090,110,620,760);
text('your name',1400,185,52);
line(1140,215,1660,213,{strokeWidth:2.2});
text('company · what it does · scale',1400,262,34,'middle','#666');
[['300GB+','refactored dbt model, cut'],['100GB','storage and runtime'],['50%','built tests, cut cost']].forEach(([n,t],i)=>{
  const y=430+i*120;text(n,1120,y+50,48,'start');line(1340,y+30,1680,y+32,{strokeWidth:2.2});line(1340,y+70,1600,y+72,{strokeWidth:2.2});});
text('familiar layout',1300,950,56);
text('vs',950,500,64);
signature();
