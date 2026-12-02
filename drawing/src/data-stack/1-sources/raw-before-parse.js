// save the raw html first, so a broken parser means re-parse not re-scrape
const bx=(x,y,w,h,a,b)=>{rect(x,y,w,h);text(a,x+w/2,y+(b?h/2-2:h/2+16),50);if(b)text(b,x+w/2,y+h/2+44,30,'middle','#666');};
const ar=(x1,x2,y)=>arrow([[x1,y],[(x1+x2)/2,y-8],[x2,y]],{strokeWidth:2.6});
const y=200,h=170;
highlight(540,y-20,400,h+40);
bx(50,y,360,h,'website','airlinequality.com');
bx(550,y,380,h,'raw html','page_0412.html');
bx(1090,y,360,h,'parser','beautifulsoup');
bx(1590,y,340,h,'rows','review_id, text');
ar(415,545,y+h/2); ar(935,1085,y+h/2); ar(1455,1585,y+h/2);
// parser broke: scribble cross
line(1380,y-30,1470,y+40,{strokeWidth:5}); line(1470,y-30,1380,y+40,{strokeWidth:5});
text('layout changed',1270,y-55,40,'middle','#666');
arrow([[740,y+h+20],[790,610],[990,690],[1190,610],[1270,y+h+25]],{strokeWidth:3,stroke:BLUE});
text('re-parse, no re-scrape',1000,800,56,'middle',BLUE);
text('without the saved page: scrape 160K reviews again',1000,900,40,'middle','#666');
signature();
