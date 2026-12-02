// reader gets: one fact table at the grain of one review, surrounded by the dimensions it points to
text('grain: one row per review',1000,120,64);
highlight(560,60,880,90);
// fact
const fx=740,fy=230,fw=520,fh=440;
rect(fx,fy,fw,fh); text('fct_reviews',fx+fw/2,fy+70,64);
line(fx+20,fy+95,fx+fw-20,fy+95,{strokeWidth:2});
['review_id','airline_key','date_key','traveller_key','route_key','rating'].forEach((c,i)=>text(c,fx+50,fy+160+i*50,46,'start'));
// dims
const dw=400,dh=170;
const dims=[['dim_airlines','airline_key',130,230],['dim_dates','date_key',1470,230],['dim_travellers','traveller_key',130,500],['dim_routes','route_key',1470,500]];
dims.forEach(([n,k,x,y])=>{rect(x,y,dw,dh);text(n,x+dw/2,y+70,54);text(k,x+dw/2,y+130,46);});
// arrows from dims into the fact
arrow([[130+dw+10,300],[620,300],[fx-12,330]],{strokeWidth:2.6,stroke:BLUE});
arrow([[1470-10,300],[1370,300],[fx+fw+12,330]],{strokeWidth:2.6});
arrow([[130+dw+10,590],[620,600],[fx-12,570]],{strokeWidth:2.6});
arrow([[1470-10,590],[1370,600],[fx+fw+12,570]],{strokeWidth:2.6});
text('key = join',320,790,50);
signature();
