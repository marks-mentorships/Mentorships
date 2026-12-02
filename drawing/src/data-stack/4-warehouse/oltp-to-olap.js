// reader gets: the app database stays untouched; ingestion copies data out and analytics runs in the warehouse
// left: oltp
rect(120,280,520,340); text('postgres',380,390,70); text('oltp',380,460,54);
text('one order at a time',380,560,46);
text('the app writes here',380,230,50);
// right: olap
highlight(1300,270,580,360);
rect(1320,280,540,340); text('snowflake',1590,390,70); text('olap',1590,460,54);
text('millions of rows',1590,560,46);
text('you analyse here',1590,230,50);
// ingestion
arrow([[680,430],[880,390],[1080,430],[1270,440]],{stroke:BLUE,strokeWidth:3.2});
text('ingestion',980,350,58);
text('copy out',980,520,46);
// the thing you must not do
arrow([[930,880],[700,850],[520,760],[440,650]],{strokeWidth:2.6,roughness:2.2});
text('analytics straight on the app',1280,905,50);
line(620,780,680,840,{strokeWidth:5}); line(680,780,620,840,{strokeWidth:5});
text('slows the app',460,930,50);
signature();
