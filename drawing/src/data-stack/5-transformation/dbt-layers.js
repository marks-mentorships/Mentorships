// reader gets: raw tables move through staging and intermediate into marts, and only marts feed the dashboard
const bw=340,bh=120,gap=80,x0=200;
const cx=i=>x0+i*(bw+gap);
const heads=[['raw','source tables'],['staging','rename, cast'],['intermediate','join, dedupe'],['marts','facts, dimensions']];
heads.forEach(([h,s],i)=>{text(h,cx(i)+bw/2,150,64);text(s,cx(i)+bw/2,215,46);});
highlight(cx(3)-20,300,bw+40,520);
const r1=340, r2=640;
const box=(i,y,t)=>{rect(cx(i),y,bw,bh);text(t,cx(i)+bw/2,y+bh/2+16,50);};
box(0,r1,'raw_reviews'); box(1,r1,'stg_reviews'); box(2,r1,'int_reviews'); box(3,r1,'fct_reviews');
box(0,r2,'raw_airlines'); box(1,r2,'stg_airlines'); box(3,r2,'dim_airlines');
const hy=y=>y+bh/2;
for(let i=0;i<3;i++) arrow([[cx(i)+bw+8,hy(r1)],[cx(i)+bw+gap/2,hy(r1)+4],[cx(i+1)-10,hy(r1)]],{strokeWidth:2.6});
arrow([[cx(0)+bw+8,hy(r2)],[cx(0)+bw+gap/2,hy(r2)+4],[cx(1)-10,hy(r2)]],{strokeWidth:2.6});
arrow([[cx(1)+bw+8,hy(r2)],[cx(2)+bw/2,hy(r2)+24],[cx(3)-10,hy(r2)]],{strokeWidth:2.6});
signature();
