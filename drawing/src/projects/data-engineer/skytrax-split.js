// reader gets: one project split into repos, each going deep on a single role
const cols=[
 [60,'DE half','extract_load',['160K+ reviews','26 parallel tasks','S3 · Snowflake','Terraform']],
 [720,'AE half','transformation',['star schema','5 dims + 1 fact','slim CI on PRs','OIDC, no AWS key']],
 [1380,'streaming','local_streaming_pipeline',['live Coinbase prices','Kafka · Spark or Flink','ClickHouse','one ./run.sh']]];
text('one project, one repo per role',1000,90,58);
highlight(200,165,280,90);
cols.forEach(([x,role,repo,lines])=>{
  text(role,x+280,230,60);
  rect(x,290,560,560);
  text(repo,x+280,370,repo.length>16?36:46);
  line(x+30,405,x+530,403,{strokeWidth:2.2});
  lines.forEach((t,i)=>text(t,x+280,500+i*85,44));
});
arrow([[625,560],[670,545],[715,560]],{strokeWidth:3,stroke:BLUE});
text('same data',670,930,46,'middle',BLUE);
curve([[670,890],[674,740],[670,610]],{strokeWidth:2.4,stroke:BLUE});
signature();
