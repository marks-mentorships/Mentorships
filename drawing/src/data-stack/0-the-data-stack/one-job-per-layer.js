// each layer has one concern; business logic belongs in the dbt model
const col=(x,title,does,not)=>{rect(x,150,560,520);text(title,x+280,235,60);line(x+40,265,x+520,263,{strokeWidth:2});
  text('does',x+40,345,38,'start','#666');text(does,x+40,410,50,'start');
  if(not){text('not',x+40,520,38,'start','#666');text(not,x+40,585,50,'start');line(x+36,570,x+36+not.length*26,566,{strokeWidth:3.5});}};
highlight(715,370,500,60);
col(50,'ingestion','extract + load','cleaning');
col(720,'dbt model','join, rename, logic','extraction');
col(1390,'dashboard','charts, filters','business logic');
text('revenue = qty * price',1670,780,46,'middle');
text('(defined here? move it)',1670,840,36,'middle','#666');
arrow([[1380,790],[1100,860],[1000,700]],{strokeWidth:3,stroke:BLUE});
text('a review catches mixed layers first',720,960,50,'start','#666');
signature();
