// reader gets: each role picks a different tool and a different thing that counts
text('role',330,150,56); text('tool',1030,150,56); text('what counts',1660,150,56);
const rows=[['data analyst','the one in job posts','the dashboard'],['analytics engineer','mode or metabase','the model'],['data engineer','metabase in docker','one chart']];
highlight(1480,415,360,130);
rows.forEach(([r,t,c],i)=>{const y=210+i*220;
  text(r,330,y+95,58);
  arrow([[600,y+75],[645,y+70],[695,y+75]],{strokeWidth:2.6});
  rect(710,y+10,640,130); text(t,1030,y+92,52);
  arrow([[1370,y+75],[1410,y+70],[1460,y+75]],{strokeWidth:2.6});
  text(c,1660,y+92,56);});
signature();
