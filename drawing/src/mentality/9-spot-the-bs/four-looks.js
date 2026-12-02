// four looks before you react, then decide
text('before you react',1000,130,60);
const B=['the claim','background','incentives','my check'], Q=['evidence?','done it?','their gain?','holds up?'];
highlight(1010,295,380,270);
B.forEach((t,i)=>{const x=130+i*460; rect(x,320,360,220); text(t,x+180,445,i==1?50:56); text(Q[i],x+180,640,52);
  if(i<3) arrow([[x+385,430],[x+420,425],[x+450,430]],{strokeWidth:2.6});});
arrow([[1690,690],[1705,735],[1690,775]],{stroke:BLUE,strokeWidth:2.8});
text('then decide',1690,850,56,'middle',BLUE);
signature();
