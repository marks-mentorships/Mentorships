// reader gets: four steps, and the last one (the takeaway) is what makes it an analyst project
const xs=[60,550,1040,1530], y=260, w=410, h=420;
highlight(xs[3]-15,y-15,w+30,h+30);
['question','sql','dashboard','takeaway'].forEach((t,i)=>text(t,xs[i]+w/2,190,60));
xs.forEach(x=>rect(x,y,w,h));
// 1 question
text('do flash sales',xs[0]+w/2,430,44);text('save you money?',xs[0]+w/2,495,44);
// 2 sql
['with sales as (','  select ...','),','select ...','from sales'].forEach((t,i)=>text(t,xs[1]+40,350+i*62,44,'start'));
// 3 dashboard
rect(xs[2]+30,y+30,150,110);text('N',xs[2]+105,y+105,56);
[0,1,2,3].forEach(i=>rect(xs[2]+40+i*85,y+380-[90,140,110,170][i],55,[90,140,110,170][i],{fill:'#ddd',fillStyle:'solid',strokeWidth:2.4}));
line(xs[2]+30,y+382,xs[2]+w-30,y+382,{strokeWidth:2.4});
// 4 takeaway
text('3 to 5 findings',xs[3]+w/2,420,48);text('+ what I would',xs[3]+w/2,490,48);text('recommend',xs[3]+w/2,550,48);
arrow([[xs[0]+w+8,470],[xs[0]+w+45,455],[xs[1]-10,470]],{strokeWidth:2.6});
arrow([[xs[1]+w+8,470],[xs[1]+w+45,455],[xs[2]-10,470]],{strokeWidth:2.6});
arrow([[xs[2]+w+8,470],[xs[2]+w+45,455],[xs[3]-10,470]],{strokeWidth:3,stroke:BLUE});
text('no takeaway = homework',1000,850,58);
signature();
