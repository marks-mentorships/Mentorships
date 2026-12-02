// glance: a recruiter has seen 50 identical minion headlines; the 51st only-me headline is the one that stops them
text('what a recruiter scrolls through',150,80,54,'start');
const rx=150, rw=1450;
function row(y,h,lines,ty){
  rect(rx,y,rw,h,{strokeWidth:2.6});
  ell(rx+85,y+h/2,80,80,{strokeWidth:2.4});            // photo
  line(rx+160,y+34,rx+400,y+36,{strokeWidth:2.4});     // name squiggle
  lines.forEach((l,i)=>text(l,rx+160,y+ty+i*58,46,'start'));
}
const mm='Aspiring Data Analyst | SQL · Python · Power BI';
row(130,150,[mm],105); row(300,150,[mm],105); row(470,150,[mm],105);
text('· · ·',rx+rw/2,690,64);
text('x 50 headlines like this',rx+rw/2+150,700,46,'start','#666');
// the 51st
highlight(rx-20,760,rw+40,260);
row(780,220,['L6 Analytics Engineer @Infinite Lambda |','Building @XomData, vutrinh'],110);
text('the 51st',rx+rw+40,830,52,'start');
arrow([[rx+rw+200,930],[rx+rw+150,960],[rx+rw+40,925]],{strokeWidth:2.6,stroke:BLUE});
text('stops here',rx+rw+215,1000,48,'middle',BLUE);
signature();
