// familiar where it makes you easy to read, different in substance
line(1000,120,1004,900,{strokeWidth:2});
text('look familiar',500,130,72); text('so you are easy to read',500,205,46,'middle','#666');
text('be different',1500,130,72); highlight(1330,160,340,80); text('in substance',1500,215,50);
['single-column resume','professional photo','standard section names'].forEach((t,i)=>{rect(150,290+i*125,700,90);text(t,500,350+i*125,50);});
['projects you build','problems you solve','numbers you produce'].forEach((t,i)=>{rect(1150,290+i*125,700,90);text(t,1500,350+i*125,50);});
text('neon skill bars',500,770,54); line(280,752,720,748,{strokeWidth:3.2}); text('not different',500,870,46,'middle','#666');
text('a dataset you scraped',1500,770,54); ell(1500,757,720,130,{stroke:BLUE,strokeWidth:2.8}); text('yourself',1500,880,46,'middle','#666');
signature();
