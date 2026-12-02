// reader gets: one story, told three ways, depending on who is across the table
highlight(740,60,520,130);
rect(760,80,480,90);
text('same story',1000,145,64);
const who=[[450,['will you make my','life easier?'],'hiring manager'],[1000,['can you do','the work?'],'engineer'],[1550,['do you get','the business?'],'director']];
who.forEach(([cx,ls,role])=>{
  arrow([[1000,180],[(1000+cx)/2,230],[cx,300]],{strokeWidth:2.4});
  text(ls[0],cx,370,48);text(ls[1],cx,425,48);
  person(cx,900,{pose:'rest',mood:'neutral',s:0.5,look:0});
  text(role,cx,960,50);
});
signature();
