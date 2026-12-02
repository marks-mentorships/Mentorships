// at a glance: you can't out-school them, but three prep steps climb to the offer
text("you can't out-school them. you can out-prepare them.",1000,100,56);
const base=800, w=520, xs=[150,700,1250], hs=[200,330,460], labels=['their tech stack','networked first','2 days Snowflake'];
highlight(xs[2]-10,base-hs[2]-190,w+20,150);
text('offer',xs[2]+w/2,base-hs[2]-80,80);
for(let i=0;i<3;i++){
  rect(xs[i],base-hs[i],w,hs[i]);
  text(labels[i],xs[i]+w/2,base-hs[i]+100,52);
}
arrow([[xs[0]+w/2,base-hs[0]-60],[xs[1]-40,base-hs[1]-120],[xs[1]+w/2,base-hs[1]-70]],{strokeWidth:2.4,stroke:BLUE});
signature();
