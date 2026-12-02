// reader gets: three versions of the same line; the middle one you can defend
const cols=[[70,'too safe',['Assisted with a','supplier dashboard']],[720,'sweet spot',['Built 5 Power BI','dashboards covering','92 components from','26 suppliers']],[1370,'bluff gets called',['Built the company\'s','supply-chain BI','platform']]];
highlight(700,230,600,470);
cols.forEach(([x,t,ls],i)=>{
  text(t,x+280,190,60);
  rect(x,260,560,400);
  ls.forEach((l,j)=>text(l,x+280,(ls.length===2?430:ls.length===3?385:350)+j*68,46));
});
text('defend it for 10 minutes',1000,890,54,'middle',BLUE);
arrow([[1000,830],[1010,780],[1000,690]],{strokeWidth:2.8,stroke:BLUE});
signature();
