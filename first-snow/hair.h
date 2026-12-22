unsigned char mask[650][990];
float bg[650][990][3];
struct Dot{int x,y;};
vector<Dot> fillzone;
void setup(){
 FILE *file=fopen("mask.bin","rb"); if(!file || fread(mask,1,sizeof mask,file)!=sizeof mask) exit(1); fclose(file);
 for(int y=0;y<650;y++)for(int x=0;x<990;x++){
 if(mask[y][x]>8)fillzone.push_back({x,y});
 for(int k=0;k<3;k++)bg[y][x][k]=base[y][x+240][k];}
 for(int n=0;n<310;n++)for(auto [x,y]:fillzone)for(int k=0;k<3;k++){
 float &b=bg[y][x][k];b+=1.73*((bg[y][x+1][k]+bg[y][x-1][k]+bg[y+1][x][k]+bg[max(0,y-1)][x][k])*.25-b);}
}
void movehair(){
 for(int y=0;y<510;y++)for(int x=12;x<970;x++){
 bool top=y<130&&(x<300||x>590);
 int root=top?(x<300?258:744):x<300?(y<380?151:185):x<490?370:x<730?594:864;
 double sign=x<300||x>=490&&x<730?-1:1;
 double t=clamp((top?hypot(double(x-root),(y-(x<300?115:140))*.68)-22:(x-root)*sign)/ (top?125.:85.),0.,1.);
 if(!t)continue;
 double b=2*a-(x>490?.59:0)-t*.68-(top?0:y*.013);
 double wind=.71*sin(b)+.32*sin(3*a-.8*t+.4)+.16*sin(5*a-t*2);
 double dx=t*(top?19:6)*wind,dy=t*(top?9:12)*(.79*sin(b-.78)+.29*sin(3*a-t*1.2))*sign;
 if(top)dy*=clamp((y+3)/49.,0.,1.);
 double u=x-dx,v=y-dy;
 if(u<0||u>=989||v<0)continue;
 int i=u,j=v;
 if(!mask[y][x]&&!mask[j][i]&&!mask[j+1][i]&&!mask[j][i+1]&&!mask[j+1][i+1])continue;
 double m=mask[y][x]/255.,mix[3]={},total=0;
 for(int l=0;l<2;l++)for(int r=0;r<2;r++){
 double w=(1-abs(u-i-r))*(1-abs(v-j-l))*mask[j+l][i+r]/255.;
 total+=w;
 for(int k=0;k<3;k++)mix[k]+=w*base[j+l][i+r+240][k];}
 for(int k=0;k<3;k++){
 double src=base[y][x+240][k];
 p[y][x+240][k]=round(mix[k]+(1-total)*src+max(0.,m-total)*(bg[y][x][k]-src));}
 }}
