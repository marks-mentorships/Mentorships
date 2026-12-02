// at a glance: real burnout looks like a banker's schedule, not a slow week
text('tired is not burnout',1000,110,60);
rect(120,230,700,520); text('normal',470,320,60);
['tired','bored','unmotivated'].forEach((t,i)=>text(t,470,450+i*95,64));
highlight(1130,210,780,560);
rect(1150,230,740,520); text('real burnout',1520,320,60);
text('investment banking analyst',1520,390,44,'middle','#666');
['80-100 hour weeks','no weekends','a few hours of sleep'].forEach((t,i)=>text(t,1520,500+i*95,56));
text('vs',975,490,60);
signature();
