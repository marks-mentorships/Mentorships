const bubble=(cx,cy,w,h,tx,ty,lines,size,fill=true)=>{
  lines=[].concat(lines);
  ell(cx,cy,w,h,fill?{fill:'#fff',fillStyle:'solid'}:{});
  const a=Math.atan2((ty-cy)/(h/2),(tx-cx)/(w/2)), sx=cx+w/2*Math.cos(a), sy=cy+h/2*Math.sin(a);
  curve([[sx,sy],[(sx+tx)/2+8,(sy+ty)/2-8],[tx,ty]],{strokeWidth:2.4});
  lines.forEach((s,i)=>text(s,cx,cy+size*0.35+(i-(lines.length-1)/2)*size*1.2,size));
};
// reader gets: ask about them, people enjoy talking about their work
person(260,880,{pose:'rest',mood:'happy',look:1,s:0.6});
person(1550,880,{pose:'rest',mood:'happy',look:-1,s:0.6});
bubble(640,190,700,200,290,410,['how long have you','been on the team?'],48);
highlight(640,420,760,170);
bubble(1010,505,720,200,330,470,['what are you working','on right now?'],48,false);
text('people enjoy',1550,190,50);text('talking about their work',1550,245,50);
arrow([[1550,290],[1560,350],[1550,410]],{strokeWidth:2.6,stroke:BLUE});
text('you',260,950,46);text('them',1550,950,46);
signature();
