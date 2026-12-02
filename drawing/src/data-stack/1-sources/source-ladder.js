// the 5-step source ladder: higher = harder and more original
const steps=[['static files','kaggle csv'],['open data','cfpb complaints'],['APIs','coinbase prices'],['web crawling','airlinequality.com'],['your own data','a club, a shop, an app']];
const w=380, base=930;
highlight(50+4*w-5,base-760-5,w+10,150);
steps.forEach(([a,b],i)=>{const x=50+i*w,h=200+i*140;
  rect(x,base-h,w,h); text('level '+(i+1),x+24,base-h+48,32,'start','#666'); text(a,x+w/2,base-h+112,46); text(b,x+w/2,base-h+160,28,'middle','#666');});
arrow([[110,420],[420,330],[900,195]],{strokeWidth:3,stroke:BLUE});
text('harder, more original',100,500,50,'start',BLUE);
signature();
