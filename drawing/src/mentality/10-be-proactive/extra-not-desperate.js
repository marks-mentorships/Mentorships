// desperate asks for reassurance, proactive offers value
text('desperate',500,110,64); text('proactive',1500,110,64);
curve([[1000,170],[985,420],[1010,650],[1000,900]],{strokeWidth:2.4});
person(290,810,{s:0.65,mood:'unsure',look:1});
person(1280,810,{s:0.65,mood:'happy',look:1});
ell(720,300,440,200); text('please,',720,290,54); text('any update?',720,355,54);
highlight(1440,185,500,230);
ell(1690,300,480,200); text('I noticed this,',1690,290,50); text('here\'s a fix',1690,355,50);
text('asks reassurance',500,885,56); text('offers value',1500,885,56);
signature();
