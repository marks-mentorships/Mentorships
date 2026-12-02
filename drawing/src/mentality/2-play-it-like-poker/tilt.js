// one hand is one hand: after a loss, tilt or keep making good decisions
person(300,880,{pose:'think',mood:'unsure',look:1,s:0.6});
text('rejection',300,370,60);
highlight(780,590,740,310);
rect(800,170,700,250); text('tilt',1150,250,64); text('lower standards',1150,325,48); text('freeze up',1150,390,48);
rect(800,610,700,270); text('keep playing',1150,700,64); text('good decisions',1150,775,48); text('over many hands',1150,835,48);
arrow([[520,600],[640,430],[780,310]],{strokeWidth:2.8});
arrow([[520,640],[640,700],[780,730]],{stroke:BLUE,strokeWidth:2.8});
text('one hand',1760,470,70); text('is one hand',1760,550,70);
signature();
