// reader gets: unique + not_null is only the bottom step; the top step is a test only your data needs
const steps=['unique, not_null','relationships','accepted_values','source freshness','custom test'];
highlight(1545,160,380,110);
steps.forEach((t,i)=>{const x=80+i*370, y=700-i*130, h=900-y;
  rect(x,y,350,h,{fill:'#fff',fillStyle:'solid'});
  text(t,x+175,y+62,38);
});
text('the floor',255,960,52,'middle','#666');
text('not the ceiling',1700,110,52,'middle','#666');
arrow([[250,640],[700,380],[1000,200],[1515,195]],{strokeWidth:3,stroke:BLUE});
text('a rule only',1735,420,44,'middle','#666');text('your data has',1735,480,44,'middle','#666');
signature();
