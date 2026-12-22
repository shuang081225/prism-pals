#include<zlib.h>
using B=vector<unsigned char>;
FILE* out=fopen("FirstSnow.png","wb");
void num(B &b,unsigned x){for(int j=24;j>=0;j-=8)b.push_back(x>>j);}
void chunk(string name,B b){
 B h;num(h,b.size());h.insert(h.end(),name.begin(),name.end());
 auto c=crc32(0,h.data()+4,4);c=crc32(c,b.data(),b.size());
 fwrite(h.data(),1,8,out);fwrite(b.data(),1,b.size(),out);h.clear();num(h,c);fwrite(h.data(),1,4,out);}
unsigned char prior[H][W][3];
void save(int f){
 static int seq=0;
 if(!f){fwrite("\211PNG\r\n\032\n",1,8,out);B b;num(b,W);num(b,H);b.insert(b.end(),{8,6,0,0,0});chunk("IHDR",b);chunk("sRGB",{0});b.clear();num(b,240);num(b,0);chunk("acTL",b);}
 B b;num(b,seq++);num(b,W);num(b,H);num(b,0);num(b,0);b.insert(b.end(),{0,1,0,30,0,(unsigned char)(f>0)});chunk("fcTL",b);
 B raw(H*(4*W+1));int n=0;
 for(int j=0;j<H;j++){n++;for(int i=0;i<W;i++){
 if(!f||memcmp(p[j][i],prior[j][i],3)){memcpy(&raw[n],p[j][i],3);raw[n+3]=255;}
 n+=4;}}
 memcpy(prior,p,sizeof p);b.clear();if(f)num(b,seq++);
 unsigned long sz=compressBound(raw.size());int off=b.size();b.resize(off+sz);compress2(b.data()+off,&sz,raw.data(),raw.size(),2);b.resize(off+sz);chunk(f?"fdAT":"IDAT",move(b));if(f==239){chunk("IEND",{});fclose(out);}
}
