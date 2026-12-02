// the take-home sat in the company's public repo: that is initiative, not nosy
rect(100,230,480,410); text('public repo',340,310,56);
rect(170,380,340,130); text('take-home',340,465,56);
text('blame yourself first',340,780,54,'middle',BLUE);
arrow([[340,730],[330,690],[340,655]],{stroke:BLUE,strokeWidth:2.8});
arrow([[610,440],[680,420],[770,440]],{strokeWidth:2.8}); text('found it',690,380,46);
person(1000,850,{s:0.75,mood:'happy',look:1,pose:'rest'});
text('did it early',1000,185,56);
arrow([[1170,500],[1250,440],[1340,390]],{strokeWidth:2.8});
arrow([[1170,520],[1250,580],[1340,600]],{strokeWidth:2.8});
text('nosy?',1580,400,70); line(1440,380,1720,360,{strokeWidth:4});
highlight(1400,520,420,120);
text('initiative',1610,610,70);
signature();
