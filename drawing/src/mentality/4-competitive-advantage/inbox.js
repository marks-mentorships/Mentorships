// at a glance: five .edu addresses and one gmail, same offer
text('same offer, different inbox',1000,120,56);
const w=250,h=170,g=50,x0=125,y0=300;
highlight(x0+5*(w+g)-20,y0-20,w+40,h+40);
for(let i=0;i<6;i++){
  const x=x0+i*(w+g);
  rect(x,y0,w,h);
  line(x,y0,x+w/2,y0+h*0.55,{strokeWidth:2.4}); line(x+w/2,y0+h*0.55,x+w,y0,{strokeWidth:2.4});
  text(i<5?'.edu':'gmail.com',x+w/2,y0+h+80,i<5?56:50);
}
line(x0,y0+h+130,x0+5*w+4*g,y0+h+128,{strokeWidth:2});
text('five .edu addresses',x0+(5*w+4*g)/2,y0+h+220,54);
text('mine',x0+5*(w+g)+w/2,y0+h+220,54);
arrow([[x0+5*(w+g)+w/2,y0+h+330],[x0+5*(w+g)+w/2+10,y0+h+280],[x0+5*(w+g)+w/2,y0+h+240]],{strokeWidth:2.4,stroke:BLUE});
text('not the school',x0+5*(w+g)+w/2,y0+h+400,50,'middle',BLUE);
signature();
