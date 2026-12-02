// reader gets: a good bullet is action + tool + scope + result
text('Refactored a 300GB+ RTB bidding dbt model:',100,260,64,'start');
text('anti-joins, pruned upstream deps, tuned DISTKEY and SORTKEY',100,380,64,'start');
highlight(130,470,1260,100);
text('- cutting storage 100GB and runtime 50%',150,540,64,'start');
line(100,282,455,283,{strokeWidth:2.6});line(540,282,775,283,{strokeWidth:2.6});line(1170,282,1265,283,{strokeWidth:2.6});
text('action',280,125,56);text('scope',660,125,56);text('tool',1218,125,56);
arrow([[280,148],[282,172],[280,198]],{strokeWidth:2.4});arrow([[660,148],[662,172],[660,198]],{strokeWidth:2.4});arrow([[1218,148],[1220,172],[1218,198]],{strokeWidth:2.4});
text('result',780,720,60,'middle',BLUE);
arrow([[780,675],[784,630],[780,590]],{strokeWidth:2.8,stroke:BLUE});
text('+ a number wherever it is honest',1000,880,50,'middle','#666');
signature();
