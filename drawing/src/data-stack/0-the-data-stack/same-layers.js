// same six layers, laptop vs cloud
const xs=[50,380,710,1040,1370,1700], w=270, h=170;
highlight(40,150,1930,80);
['source','ingestion','landing','warehouse','transformation','serving'].forEach((t,i)=>text(t,xs[i]+w/2,205,48));
const row=(y,cells)=>cells.forEach((c,i)=>{ if(!c)return; const x=xs[i];
  rect(x,y,w,h); text(c[0],x+w/2,y+(c[1]?78:100),46); if(c[1])text(c[1],x+w/2,y+125,28,'middle','#666');
  if(i<5&&cells[i+1])arrow([[x+w+8,y+h/2],[x+w+30,y+h/2-8],[x+w+54,y+h/2]],{strokeWidth:2.4});});
text('on a laptop',60,345,56,'start');
row(380,[['CFPB API','complaints'],['dlt','+ PyArrow'],['landing/','Parquet files'],['DuckDB'],['dbt'],['dashboards']]);
text('prefect runs it, github actions checks it',60,620,40,'start','#666');
text('in the cloud',60,735,56,'start');
row(770,[['scraper','AirlineQuality.com'],['Airflow','26 parallel tasks'],['S3','raw/ processed/'],['Snowflake'],['dbt']]);
text('airflow runs it, terraform builds it',60,1010,40,'start','#666');
arrow([[1000,630],[1010,680],[1005,725]],{strokeWidth:2.6,stroke:BLUE});
text('same layers',1130,690,46,'start',BLUE);
signature();
