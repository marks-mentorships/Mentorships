// run the same job twice: plain insert doubles the rows, upsert on the key does not
const stack=(x,y,vals,w=200)=>vals.forEach((v,i)=>{rect(x,y+i*80,w,80,{strokeWidth:2.6});text(v,x+w/2,y+i*80+56,44);});
const ids=['101','102','103'];
text('plain insert',500,150,60); text('upsert on order_id',1500,150,60);
text('run 1',250,255,40,'middle','#666'); text('run 2',580,255,40,'middle','#666');
text('run 1',1240,255,40,'middle','#666'); text('run 2',1570,255,40,'middle','#666');
highlight(465,535,230,260);
stack(150,290,ids); stack(480,290,ids.concat(ids));
stack(1140,290,ids); stack(1470,290,ids);
text('6 rows',580,880,56); text('3 rows',1570,880,56);
ell(1570,860,260,100,{stroke:BLUE,strokeWidth:3});
text('duplicates',720,700,46,'start','#666');
line(1000,160,1000,900,{strokeWidth:2,strokeLineDash:[12,14],roughness:1});
text('same orders, loaded twice',1000,970,40,'middle','#666');
signature();
