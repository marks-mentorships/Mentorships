// six cards are face up: anyone can check them, so never bluff them
text('never bluff these',720,150,64); highlight(410,95,620,80);
['employers','job titles','dates','degrees','GPA','certifications'].forEach((t,i)=>{const x=90+(i%3)*440,y=230+Math.floor(i/3)*270;
  rect(x,y,400,220); text(t,x+200,y+128,52);});
text('bluff here',1700,150,64);
rect(1550,230,300,360);
for(let i=0;i<9;i++) line(1575,260+i*38,1825,300+i*38-30,{strokeWidth:1.6,roughness:0.8});
text('how you frame',1700,670,50); text('your work',1700,730,50);
text('anyone can check',730,850,56,'middle',BLUE); arrow([[730,800],[732,765],[730,740]],{stroke:BLUE,strokeWidth:2.8});
signature();
