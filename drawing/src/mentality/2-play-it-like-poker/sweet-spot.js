// too safe loses, too risky loses; the sweet spot is a claim you can defend
text('too safe',400,260,64); text('sweet spot',1000,260,64); text('too risky',1600,260,64);
highlight(715,340,570,290);
rect(140,360,520,240); rect(740,360,520,240); rect(1340,360,520,240);
text('assisted with',400,450,56); text('dashboards',400,530,56);
text('built',1000,450,56); text('dashboards',1000,530,56);
text('architected the',1600,450,56); text('data platform',1600,530,56);
text('no call',400,700,54,'middle','#666'); text('bluff called',1600,700,54,'middle','#666');
text('could you defend it for 10 minutes?',1000,800,56,'middle',BLUE);
arrow([[1000,740],[1004,690],[1000,640]],{stroke:BLUE,strokeWidth:2.8});
signature();
