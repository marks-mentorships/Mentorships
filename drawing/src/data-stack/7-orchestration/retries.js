// reader gets: retries with growing waits rescue a flaky call; a call that stays down fails the run and alerts you
const w=180,h=130;
const xs=[330,600,950,1390];
const lab=['try 1','retry 1','retry 2','retry 3'];
const xmark=(cx,cy)=>{line(cx-22,cy-22,cx+22,cy+22,{strokeWidth:5});line(cx+22,cy-22,cx-22,cy+22,{strokeWidth:5});};
const tick=(cx,cy)=>{line(cx-24,cy,cx-6,cy+20,{strokeWidth:5});line(cx-6,cy+20,cx+28,cy-24,{strokeWidth:5});};
function lane(y,n,okAt,name){
  text(name,290,y+h/2+16,56,'end');
  for(let i=0;i<n;i++){rect(xs[i],y,w,h);text(lab[i],xs[i]+w/2,y+48,46);
    if(i===okAt)tick(xs[i]+w/2,y+96); else xmark(xs[i]+w/2,y+94);
    if(i<n-1){arrow([[xs[i]+w+10,y+h/2],[(xs[i]+w+xs[i+1])/2,y+h/2-14],[xs[i+1]-12,y+h/2]],{strokeWidth:2.4});}}
}
text('wait longer each time',900,150,56);
lane(250,3,2,'flaky api');
lane(600,4,-1,'api down');
highlight(xs[2]-14,250-14,w+28,h+28);
text('pipeline goes on',xs[2]+w+170,250+h/2+16,50,'start');
arrow([[xs[2]+w+10,250+h/2],[xs[2]+w+60,250+h/2-6],[xs[2]+w+130,250+h/2]],{strokeWidth:2.4});
arrow([[xs[3]+w+10,600+h/2],[xs[3]+w+50,600+h/2-8],[xs[3]+w+100,600+h/2]],{strokeWidth:3,stroke:BLUE});
text('run fails',1850,600+h/2-20,50,'middle'); text('alert sent',1850,600+h/2+40,50,'middle',BLUE);
signature();
