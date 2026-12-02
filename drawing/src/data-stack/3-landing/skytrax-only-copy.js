// skytrax: scraped reviews land in S3, then COPY INTO Snowflake; the source site is gone
const bx=(x,y,w,h,a,b)=>{rect(x,y,w,h);text(a,x+w/2,y+(b?h/2-4:h/2+16),50);if(b)text(b,x+w/2,y+h/2+42,32,'middle','#666');};
const ar=(x1,x2,y,o={})=>arrow([[x1,y],[(x1+x2)/2,y-8],[x2,y]],Object.assign({strokeWidth:2.6},o));
const y=300,h=170;
bx(50,y,330,h,'website','airlinequality.com');
line(70,y-20,360,y+h+20,{strokeWidth:5}); line(360,y-20,70,y+h+20,{strokeWidth:5});
text('shut down',215,y+h+95,46,'middle','#666');
bx(520,y,300,h,'scraper','BeautifulSoup');
ar(385,515,y+h/2); ar(825,955,y+h/2);
// S3 with two prefixes
rect(960,y-90,480,h+180); text('S3',1200,y-30,60);
highlight(990,y+10,420,70);
text('raw/',1200,y+62,50); text('processed/',1200,y+150,50);
text('COPY INTO',1530,y+h/2-35,34,'middle','#666'); ar(1445,1620,y+h/2+10); 
bx(1640,y,310,h,'Snowflake');
arrow([[1180,y+h+230],[1200,y+h+160],[1200,y+h+100]],{strokeWidth:3,stroke:BLUE});
text('raw/ is the only copy left',1000,y+h+290,56,'start',BLUE);
signature();
