// three ingestion patterns side by side; start with batch
const lane=(y,name,sub)=>{text(name,60,y+10,66,'start');text(sub,60,y+65,34,'start','#666');};
const sep=y=>line(60,y,1940,y,{strokeWidth:2,strokeLineDash:[12,14],roughness:1});
// batch
highlight(640,140,830,200);
lane(230,'batch','dlt, Airbyte');
['mon','tue','wed'].forEach((d,i)=>{const x=680+i*260;rect(x,170,200,140);text(d,x+100,222,46);
  line(x+30,250,x+170,250,{strokeWidth:2});line(x+30,275,x+170,275,{strokeWidth:2});line(x+30,300,x+110,300,{strokeWidth:2});});
text('once a day',1670,290,46,'start','#666');
arrow([[1650,190],[1600,235],[1500,235]],{strokeWidth:3,stroke:BLUE});
text('start here',1670,175,56,'start',BLUE);
sep(380);
// cdc
lane(520,'CDC','Fivetran, Debezium');
[['insert','105'],['update','103'],['delete','101']].forEach(([a,b],i)=>{const x=680+i*300;rect(x,450,260,130);text(a,x+130,505,46);text(b,x+130,555,36,'middle','#666');});
text('change log',1610,525,46,'start','#666');
sep(660);
// streaming
lane(800,'streaming','Kafka, Kinesis');
const dots=[...Array(15).keys()];
dots.forEach(i=>ell(700+i*58,800+Math.sin(i*0.9)*28,26,26,{fill:INK,fillStyle:'solid',strokeWidth:1.5}));
arrow([[1570,822],[1610,825],[1650,818]],{strokeWidth:2.6});
text('every second',1665,830,46,'start','#666');
signature();
