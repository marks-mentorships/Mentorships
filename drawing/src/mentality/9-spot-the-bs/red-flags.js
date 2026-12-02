// six red flags
text('red flags',1000,130,64);
const F=['X is dead','nobody talks','perfect screenshot','title = argument','guaranteed results','rage bait'];
highlight(100,525,580,260);
F.forEach((t,i)=>{const x=120+(i%3)*600, y=200+Math.floor(i/3)*340; 
  rect(x,y,560,220);
  line(x+35,y+30,x+35,y+85,{strokeWidth:3}); line(x+35,y+30,x+70,y+45,{strokeWidth:3}); line(x+70,y+45,x+35,y+60,{strokeWidth:3});
  text(t,x+280,y+135,i==2?46:50);});
signature();
