// reader gets: same data, but each mentee picked one airline and one question, so no two projects look alike
rect(700,70,600,150);text('skytrax warehouse',1000,165,56);
text('airline reviews analysis',60,150,50,'start');
line(50,115,560,175,{strokeWidth:4});line(50,175,560,115,{strokeWidth:4});
text('the minion title',60,230,44,'start','#666');
highlight(70,610,1860,190);
const cols=[['delta','what drives','satisfaction by','cabin class'],['frontier','how it compares','with other','ultra-low-cost'],['spirit','why reviews','stay low','']];
cols.forEach((c,i)=>{const x=110+i*640,cx=x+280;
  rect(x,400,560,480);
  text(c[0],cx,480,64);
  line(x+40,510,x+520,508,{strokeWidth:2.4});
  text('one question',cx,570,40,'middle','#666');
  [c[1],c[2],c[3]].forEach((t,j)=>text(t,cx,665+j*58+(c[3]?0:29),46));
  text('mode dashboard',cx,850,38,'middle','#666');
  arrow([[1000,225],[cx>1000?cx-120:cx>900?cx:cx+120,320],[cx,395]],{strokeWidth:2.6});
});
signature();
