// private columns stay on your machine; the public copy has hashed ids only
const tbl=(x,y,cols,rows,hdr)=>{const rh=100;let cx=x;const tw=cols.reduce((a,b)=>a+b,0);
  rect(x,y,tw,rh*(rows.length+1));line(x,y+rh,x+tw,y+rh,{strokeWidth:2.4});
  cols.forEach((cw,i)=>{if(i)line(cx,y,cx,y+rh*(rows.length+1),{strokeWidth:2});
    text(hdr[i],cx+cw/2,y+66,36,'middle','#666');
    rows.forEach((r,j)=>text(r[i],cx+cw/2,y+rh*(j+1)+66,38));cx+=cw;});};
text('raw, stays private',530,170,50);
tbl(20,220,[220,200,360,240],[['4821','Jane Doe','jane@example.com','2026-09-01'],['4822','Sam Roe','sam@example.com','2026-09-03']],['member_id','name','email','joined']);
// strike the columns that must not be published
[[240,440],[440,800]].forEach(([a,b])=>{line(a+30,235,b-30,305,{strokeWidth:3.5});line(b-30,235,a+30,305,{strokeWidth:3.5});});
text('drop',340,590,46,'middle','#666'); text('drop',620,590,46,'middle','#666');
highlight(1320,230,210,320);
text('safe to publish',1550,170,50);
tbl(1300,220,[250,260],[['a91f3c','2026-09-01'],['07be52','2026-09-03']],['member_id','joined']);
arrow([[1060,390],[1130,350],[1280,390]],{strokeWidth:3,stroke:BLUE});
text('hash the id',1150,310,46,'middle',BLUE);
text('never publish personal data',1000,860,56);
signature();
