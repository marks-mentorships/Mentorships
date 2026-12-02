const bubble=(cx,cy,w,h,tx,ty,lines,size,fill=true)=>{
  lines=[].concat(lines);
  ell(cx,cy,w,h,fill?{fill:'#fff',fillStyle:'solid'}:{});
  const a=Math.atan2((ty-cy)/(h/2),(tx-cx)/(w/2)), sx=cx+w/2*Math.cos(a), sy=cy+h/2*Math.sin(a);
  curve([[sx,sy],[(sx+tx)/2+8,(sy+ty)/2-8],[tx,ty]],{strokeWidth:2.4});
  lines.forEach((s,i)=>text(s,cx,cy+size*0.35+(i-(lines.length-1)/2)*size*1.2,size));
};
// reader gets: ask for 15 minutes and ask about their work, not the interview questions
person(260,880,{pose:'wave',mood:'happy',look:1,s:0.6});
person(860,880,{pose:'rest',mood:'neutral',look:-1,s:0.6});
bubble(600,200,560,200,280,415,['would you have','15 minutes?'],52);
text('you',260,950,46);text('someone on the team',860,950,46);
text('ask about',1560,250,56);
highlight(1230,340,640,110);
line(1280,390,1310,425,{strokeWidth:6,stroke:BLUE});line(1310,425,1360,350,{strokeWidth:6,stroke:BLUE});
text('their work',1400,420,60,'start');
line(1285,570,1345,630,{strokeWidth:6});line(1345,570,1285,630,{strokeWidth:6});
text('interview questions',1400,620,56,'start');
signature();
