// at a glance: begging says nobody wants me, proving says you miss out
text('begging',500,110,64); text('proving',1500,110,64);
highlight(1020,200,880,310);
rect(100,220,800,270); rect(1040,220,840,270);
text('please, any role,',500,340,60); text('any salary',500,420,60);
text('160K airline reviews,',1460,340,60); text('modelled in dbt',1460,420,60);
line(150,250,850,460,{strokeWidth:2.4}); line(850,250,150,460,{strokeWidth:2.4});
text('"nobody wants me"',500,640,60);
text('they miss out',1460,640,60);
arrow([[500,520],[470,560],[500,590]].map(p=>p),{strokeWidth:2.4});
arrow([[1460,520],[1490,560],[1460,590]],{strokeWidth:2.4,stroke:BLUE});
text("what the hiring manager reads",1000,800,46,'middle','#666');
signature();
