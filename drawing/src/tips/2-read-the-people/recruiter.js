const bubble=(cx,cy,w,h,tx,ty,lines,size,fill=true)=>{
  lines=[].concat(lines);
  ell(cx,cy,w,h,fill?{fill:'#fff',fillStyle:'solid'}:{});
  const a=Math.atan2((ty-cy)/(h/2),(tx-cx)/(w/2)), sx=cx+w/2*Math.cos(a), sy=cy+h/2*Math.sin(a);
  curve([[sx,sy],[(sx+tx)/2+8,(sy+ty)/2-8],[tx,ty]],{strokeWidth:2.4});
  lines.forEach((s,i)=>text(s,cx,cy+size*0.35+(i-(lines.length-1)/2)*size*1.2,size));
};
// reader gets: tech talk loses a recruiter, plain English with the result keeps them
line(1000,150,1000,1000,{strokeWidth:2});
text('tech talk',520,95,60);
highlight(1180,30,600,100);
text('plain English',1480,95,60);
person(200,880,{pose:'rest',mood:'neutral',s:0.5,look:1});
person(800,880,{pose:'rest',mood:'unsure',s:0.5,look:-1});
person(1150,880,{pose:'rest',mood:'neutral',s:0.5,look:1});
person(1750,880,{pose:'rest',mood:'happy',s:0.5,look:-1});
bubble(520,290,760,250,210,500,['incremental models,','slim CI...'],50);
bubble(1480,330,760,300,1160,500,['I built a pipeline,','160,000 airline reviews,','turned into dashboards'],44);
text('you',200,940,46);text('recruiter',800,940,46);text('you',1150,940,46);text('recruiter',1750,940,46);
signature();
