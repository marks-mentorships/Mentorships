// reader gets: one script run by hand is not a pipeline; a DAG with parallel tasks, retries and a landing zone is
rect(80,80,420,150);text('one script',290,160,56);text('run by hand',290,208,38,'middle','#666');
line(60,70,520,240,{strokeWidth:4});line(60,240,520,70,{strokeWidth:4});
text('not a pipeline',580,170,52,'start');
// dag
highlight(540,390,330,540);
rect(80,560,300,200);text('airflow',230,655,56);text('schedule',230,715,40,'middle','#666');
[0,1,2,3].forEach(i=>{const y=410+i*135;
  rect(560,y,290,100);text(i<3?'task':'...',705,y+66,52);
  arrow([[380,660],[470,(660+y+50)/2],[558,y+50]],{strokeWidth:2.2});
  arrow([[850,y+50],[920,(y+50+650)/2],[1040,650]],{strokeWidth:2.2});});
rect(1050,540,330,220);text('s3',1215,640,64);text('raw, by date',1215,700,40,'middle','#666');
rect(1560,540,330,220);text('snowflake',1725,665,54);
arrow([[1385,650],[1470,640],[1555,650]],{strokeWidth:2.8});
text('26 in parallel',705,975,52);
arrow([[860,445],[960,420],[940,350],[800,400]],{strokeWidth:2.4,stroke:BLUE});
text('retry',1000,350,50,'start',BLUE);
text('backfills',230,840,50,'middle');
signature();
