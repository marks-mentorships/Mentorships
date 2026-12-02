const bubble=(cx,cy,w,h,tx,ty,lines,size,fill=true)=>{
  lines=[].concat(lines);
  ell(cx,cy,w,h,fill?{fill:'#fff',fillStyle:'solid'}:{});
  const a=Math.atan2((ty-cy)/(h/2),(tx-cx)/(w/2)), sx=cx+w/2*Math.cos(a), sy=cy+h/2*Math.sin(a);
  curve([[sx,sy],[(sx+tx)/2+8,(sy+ty)/2-8],[tx,ty]],{strokeWidth:2.4});
  lines.forEach((s,i)=>text(s,cx,cy+size*0.35+(i-(lines.length-1)/2)*size*1.2,size));
};
// reader gets: clear answers up front mean the recruiter never has to chase you
text('clear answers, up front',620,90,56);
highlight(190,160,930,720);
['salary expectations','visa','start date','location'].forEach((t,i)=>{
  const y=210+i*170;
  rect(250,y,100,100,{strokeWidth:2.8});
  line(268,y+55,298,y+85,{strokeWidth:5});line(298,y+85,345,y+10,{strokeWidth:5});
  text(t,400,y+72,64,'start');
});
arrow([[1130,520],[1230,500],[1330,520]],{strokeWidth:2.6,stroke:BLUE});
person(1600,860,{pose:'rest',mood:'happy',look:-1,s:0.6});
bubble(1590,180,520,150,1600,410,'no chasing',52);
text('recruiter',1600,935,46);
signature();
