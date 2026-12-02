const bubble=(cx,cy,w,h,tx,ty,lines,size,fill=true)=>{
  lines=[].concat(lines);
  ell(cx,cy,w,h,fill?{fill:'#fff',fillStyle:'solid'}:{});
  const a=Math.atan2((ty-cy)/(h/2),(tx-cx)/(w/2)), sx=cx+w/2*Math.cos(a), sy=cy+h/2*Math.sin(a);
  curve([[sx,sy],[(sx+tx)/2+8,(sy+ty)/2-8],[tx,ty]],{strokeWidth:2.4});
  lines.forEach((s,i)=>text(s,cx,cy+size*0.35+(i-(lines.length-1)/2)*size*1.2,size));
};
// reader gets: the interviewer quietly asks "would I enjoy a Monday standup with this person?"
person(400,880,{pose:'think',mood:'unsure',look:1,s:0.6});
person(1500,880,{pose:'wave',mood:'happy',look:-1,s:0.6});
highlight(430,160,520,70);
ell(690,210,860,250,{fill:false});
ell(500,365,50,40,{strokeWidth:2.4});ell(450,420,30,26,{strokeWidth:2.2});
text('would I enjoy a Monday',690,195,52);text('standup with this person?',690,255,52);
text('interviewer',400,950,46);text('you',1500,950,46);
text('small talk',1630,260,56,'middle');text('answers it',1630,320,56,'middle');
arrow([[1480,270],[1330,230],[1150,225]],{strokeWidth:2.6,stroke:BLUE});
signature();
