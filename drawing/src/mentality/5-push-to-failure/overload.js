// at a glance: add a little more load every week, not the same weight forever
text('progressive overload',1000,110,60);
const base=860,w=400,xs=[110,570,1030,1490],hs=[160,300,440,580];
const lab=['moderate weight','harder problem','unfamiliar tool','not-sure ticket'];
highlight(xs[3]-12,base-hs[3]-12,w+24,hs[3]+24);
for(let i=0;i<4;i++){
  rect(xs[i],base-hs[i],w,hs[i]);
  text(lab[i],xs[i]+w/2,base-hs[i]+70,44);
}
text("you've outgrown it",xs[0]+w/2,base-hs[0]-30,44,'middle','#666');
line(100,base+20,1900,base+18,{strokeWidth:2.4});
arrow([[xs[0]+w/2+40,base-hs[0]-120],[xs[2]-20,base-hs[2]-120],[xs[3]-30,base-hs[3]+60]],{strokeWidth:3,stroke:BLUE});
text('a little more, every week',700,230,54,'middle',BLUE);
signature();
