// reader gets: the order, ask, chat, thank, interview, then tell them how it went
text('coffee chat, start to finish',1000,120,60);
text('before the interview',620,345,50);
line(90,380,1150,380,{strokeWidth:2.6});line(90,380,90,405,{strokeWidth:2.6});line(1150,380,1150,405,{strokeWidth:2.6});
const steps=[['ask'],['15-minute','chat'],['thank','them'],['the','interview'],['tell them','how it went']];
highlight(470,480,340,240);
steps.forEach((ls,i)=>{
  const x=90+i*380;
  rect(x,500,300,200);
  ls.forEach((s,j)=>text(s,x+150,(ls.length===1?615:585)+j*60,48));
  if(i<4)arrow([[x+310,600],[x+345,590],[x+375,600]],{strokeWidth:2.4,stroke:i===3?BLUE:INK});
});
signature();
