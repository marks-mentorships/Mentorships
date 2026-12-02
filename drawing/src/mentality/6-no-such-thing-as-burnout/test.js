// at a glance: if you can sleep, train and scroll, it isn't burnout
text('run the test',1000,110,60);
const rows=['sleep 8 hours','gym 4 times a week','scroll TikTok'], ys=[300,480,660];
rows.forEach((r,i)=>{
  text(r,130,ys[i],62,'start');
  curve([[960,ys[i]-20],[995,ys[i]+15],[1070,ys[i]-60]],{strokeWidth:5});
});
curve([[1150,230],[1210,330],[1210,560],[1150,700]],{strokeWidth:3});
highlight(1270,370,640,130);
text('not burnout',1590,465,76);
text('tired, bored or unmotivated',1590,580,46,'middle','#666');
signature();
