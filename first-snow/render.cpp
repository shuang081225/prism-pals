#include<bits/stdc++.h>
using namespace std;
const int W=1536,H=1024;
unsigned char base[H][W][3],p[H][W][3];
double a;
void glow(double x,double y,double r,double opacity,double ratio=1,int color=0){
 x*=2.56;y*=2.56;r*=2.56;
 for(int j=max(0,int(y-3*r*ratio));j<min(double(H),y+3*r*ratio);j++)
 for(int i=max(0,int(x-3*r));i<min(double(W),x+3*r);i++){
 double dx=(i-x)/r,dy=(j-y)/(r*ratio),v=opacity*exp(-.5*(dx*dx+dy*dy));
 for(int k=0;k<3;k++){auto &b=p[j][i][k];b=round(b+v*((color?255-19*k:239+8*k)-b));}
 }}
#include "hair.h"
#include "ap.h"
int main(){
 if (fread(base,1,sizeof base,stdin)!=sizeof base || !out) return 1;
setup();
 for(int f=0;f<240;f++){
 a=f*M_PI/120;memcpy(p,base,sizeof p);
movehair();
 for(auto [x,y]:vector<pair<int,int>>{{165,97},{409,96},{447,165},{388,245},{205,236},{180,278},{395,171},{181,169}}){
 double k=pow(.5+.5*cos(a*2+x*1.7),20);
 glow(x,y,5,.28*k,1,1);glow(x,y,.49,k,10);glow(x,y,4,k,.12);}
 mt19937 g(188);auto R=[&](){return g()/4294967296.;};
 for(int i=0;i<254;i++){
 int d=i<155?0:i<233?1:2;
 double q=R(),s=R()*6.28,t=fmod(f/240.+R(),1.),x=R()*700-50,y=R()*550-70;
 double span=(d==0?140:d==1?360:560)*(.7+.6*q);
 if(d==2)y=-70+540*t;else y+=span*(t-.5);
 x+=span*.18*(t-.5)+9*sin(a+s)+5*sin(a*2+s)+3*sin(a*3+s*2)+6*sin(a);
 y+=4*sin(a*2+s);
 double r=(d==0?.39:d==1?.8:2.1)*(.76+1.18*R()),alpha=(.53+.38*R())*(.87+.13*cos(a*3+s))*min(1.,min(t,1-t)*9);
 if(d==0)alpha*=clamp((abs(x-291)-175)/43.+(110-y)/170.,0.,1.);
 double dist=min(hypot((x-222)/58,(y-131)/43),hypot((x-363)/58,(y-128)/43));
 alpha*=.05+.95*clamp((dist-.87)*2.,0.,1.);
 if(d==2)alpha*=.68;
 glow(x,y,r*1.9,.22*alpha);glow(x,y,r,alpha,1.16);if(d!=2)glow(x,y,r*.6,alpha);
 }
save(f);
 fwrite(p,1,sizeof p,stdout);
 }}
