// reader gets: four things worth preparing, then stop
highlight(60,160,660,190);
const box=(cx,cy,main,sub)=>{rect(cx-320,cy-85,640,170);text(main,cx,cy-5,56);text(sub,cx,cy+50,42);};
box(390,255,'2 or 3 stories','problem, what I did, result');
box(390,620,'fundamentals','SQL, the stack in the job post');
box(1610,255,'company and team','and who interviews you');
box(1610,620,'2 or 3 questions','to ask them');
person(1000,900,{pose:'rest',mood:'happy',look:0,s:0.55});
arrow([[720,255],[820,300],[920,470]],{strokeWidth:2.4});
arrow([[720,640],[790,680],[880,700]],{strokeWidth:2.4});
arrow([[1280,255],[1180,300],[1080,470]],{strokeWidth:2.4});
arrow([[1280,640],[1210,680],[1120,700]],{strokeWidth:2.4,stroke:BLUE});
text('you',1000,960,46);
signature();
