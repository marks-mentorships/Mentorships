// reader gets: a lakehouse is four pieces you assemble; the table format is what turns files into tables
const x=720,w=640,h=140,g=40,y0=170;
const layers=[['query engine','trino'],['catalogue',''],['table format','iceberg'],['storage','minio + parquet']];
highlight(x-18,y0+2*(h+g)-14,w+36,h+28);
layers.forEach(([n,t],i)=>{const y=y0+i*(h+g); rect(x,y,w,h);
  text(n,x-50,y+h/2+18,56,'end');
  if(t)text(t,x+w/2,y+h/2+20,64); else text('where tables live',x+w/2,y+h/2+16,50); });
// what the table format adds
const tx=1500;
arrow([[tx-12,y0+2*(h+g)+h/2-6],[tx-60,y0+2*(h+g)+h/2-4],[x+w+22,y0+2*(h+g)+h/2]],{stroke:BLUE,strokeWidth:2.8});
text('transactions',tx,y0+2*(h+g)+h/2-30,52,'start'); text('schema',tx,y0+2*(h+g)+h/2+30,52,'start'); text('time travel',tx,y0+2*(h+g)+h/2+90,52,'start');
signature();
