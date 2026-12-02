// at a glance: push, fail, rest, go again: the failed rep is the point
text('resilience is getting back under the bar',1000,110,56);
const cy=380, xs=[340,1000,1660];
highlight(xs[1]-210,cy-110,420,220);
['push','fail','rest'].forEach((t,i)=>{ ell(xs[i],cy,360,190); text(t,xs[i],cy+22,72); });
arrow([[xs[0]+190,cy],[xs[0]+300,cy-30],[xs[1]-205,cy]],{strokeWidth:2.6});
arrow([[xs[1]+190,cy],[xs[1]+300,cy-30],[xs[2]-205,cy]],{strokeWidth:2.6});
arrow([[xs[2],cy+105],[xs[2]-100,cy+360],[1000,cy+380],[xs[0]+100,cy+360],[xs[0]+10,cy+115]],{strokeWidth:3,stroke:BLUE});
text('go again',1000,cy+320,60,'middle',BLUE);
text('the point',xs[1],cy-150,54);
signature();
