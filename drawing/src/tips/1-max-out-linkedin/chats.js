const bubble=(cx,cy,w,h,tx,ty,lines,size,fill=true)=>{
  lines=[].concat(lines);
  ell(cx,cy,w,h,fill?{fill:'#fff',fillStyle:'solid'}:{});
  const a=Math.atan2((ty-cy)/(h/2),(tx-cx)/(w/2)), sx=cx+w/2*Math.cos(a), sy=cy+h/2*Math.sin(a);
  curve([[sx,sy],[(sx+tx)/2+8,(sy+ty)/2-8],[tx,ty]],{strokeWidth:2.4});
  lines.forEach((s,i)=>text(s,cx,cy+size*0.35+(i-(lines.length-1)/2)*size*1.2,size));
};
// reader gets: ask about their work in a coffee chat; 2 a week is about 100 conversations a year
person(300,880,{pose:'think',mood:'unsure',look:1,s:0.6});
person(1000,880,{pose:'rest',mood:'happy',look:-1,s:0.6});
bubble(700,210,740,200,320,425,['how did you get','into it?'],50);
text('you',300,950,46);text('someone in the role',1000,950,46);
text('2 chats a week',1590,300,60);
arrow([[1590,350],[1600,420],[1590,490]],{strokeWidth:2.6,stroke:BLUE});
highlight(1300,530,580,110);
text('about 100 a year',1590,610,60);
text("that's a network",1590,760,54);
signature();
