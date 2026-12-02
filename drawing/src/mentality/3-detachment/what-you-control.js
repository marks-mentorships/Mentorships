// put your energy into what you control, not the hiring decision
ell(600,450,900,660,{strokeWidth:3.2});
highlight(395,205,420,90); text('you control',600,275,70);
['quality of your work','your profiles','your preparation'].forEach((t,i)=>text(t,600,410+i*110,56));
text('you do not control',1550,230,64);
['hiring decision','role closed','budget changed','someone internal'].forEach((t,i)=>text(t,1550,350+i*100,52));
line(1160,150,1164,800,{strokeWidth:2});
text('put your energy here',600,910,56,'middle',BLUE); arrow([[600,860],[603,830],[600,790]],{stroke:BLUE,strokeWidth:2.8});
signature();
