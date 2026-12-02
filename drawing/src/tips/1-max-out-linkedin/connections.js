// reader gets: below 500 your profile shows an exact number and looks new; at 500 it says 500+
const card=(x,y,label)=>{
  rect(x,y,420,520);
  ell(x+110,y+110,120,120,{strokeWidth:2.4});
  line(x+190,y+80,x+370,y+82,{strokeWidth:2});line(x+190,y+130,x+330,y+128,{strokeWidth:2});
  line(x+40,y+230,x+380,y+232,{strokeWidth:2});line(x+40,y+290,x+380,y+288,{strokeWidth:2});
  text(label,x+210,y+440,46);
};
card(220,170,'___ connections');
highlight(1176,146,468,568);
card(1200,170,'500+ connections');
text('an exact number',430,780,52);
text('looks like you just signed up',430,850,48);
arrow([[690,420],[900,360],[1130,420]],{strokeWidth:2.6,stroke:BLUE});
text('at least 500',910,300,56);
signature();
