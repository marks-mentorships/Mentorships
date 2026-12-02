// wait for a ticket vs flag it and offer to fix
text('wait for the ticket',480,110,60); text('flag it, offer',1480,110,60);
curve([[1000,170],[985,420],[1010,650],[1000,900]],{strokeWidth:2.4});
person(400,820,{s:0.65,mood:'unsure',look:1});
rect(620,520,230,120); text('ticket?',735,600,56);
highlight(1230,170,660,250);
ell(1560,290,620,215);
text('I noticed X,',1560,285,56); text('I can take it',1560,350,56);
person(1130,820,{s:0.65,mood:'happy',look:1,pose:'point',to:[1470,640]});
rect(1480,560,340,140); text('broken test',1650,650,52,'middle',BLUE);
signature();
