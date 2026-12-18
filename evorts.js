'use strict';
function surface(w,h){
  let cv=document.createElement('canvas'); cv.width=w;cv.height=h;return cv.getContext('2d');
}
function wordmark(c,x,y,width,color,reg=true){
  c.save();
  c.translate(x,y);c.scale(width/1000,width/1000); c.rotate(-.117);c.transform(1,0,-.09,1,0,0);
  c.fillStyle=c.strokeStyle=color;c.textAlign='center';c.textBaseline='alphabetic'; c.lineJoin='round';
  c.font='400 420px Brush'; const m=c.measureText('Evorts');
  c.save();c.scale(965/m.width,1.04);c.lineWidth=9;c.strokeText('Evorts',-8,96);c.fillText('Evorts',-8,96);c.restore();
  c.beginPath();c.moveTo(-428,190);c.bezierCurveTo(-185,110,132,105,310,155);c.bezierCurveTo(365,171,365,196,303,207);c.bezierCurveTo(95,150,-195,172,-428,200);c.quadraticCurveTo(-452,200,-428,190);c.fill();
  if(reg){ c.font='700 75px UI';c.fillText('®',486,-58); }
  c.restore();
}
function createLogo(){
  const c=surface(900,480); wordmark(c,440,231,844,'#fff5dd');return c.canvas.toDataURL();
}
function star(c,x,y,s,n=4){
  c.save();c.translate(x,y);c.beginPath();
  for(let i=0;i<=n*2;i++){const a=Math.PI*i/n, r=i%2?s*.31:s;c.lineTo(r*Math.sin(a),r*Math.cos(a));}c.fill();c.restore();
}
function botanical(c,kind,X,Y,k){
  c.save();c.translate(X,Y);c.scale(k,k);
  const path=(d,fill=false)=>{const p=new Path2D(d);if(fill)c.fill(p);else c.stroke(p)};
  c.lineWidth=6;c.lineCap='round';c.lineJoin='round';
  if(!kind){
    path('M-39 7 Q0 -16 11 -69 Q4 -45 37 0');
    path('M10 -67 Q-27 -87 -59 -46 Q-15 -31 10 -67Z',true);
    for(const [x,y,r] of [[-41,27,-.4],[36,22,.25]]){
      c.save();c.translate(x,y);c.rotate(r); c.lineWidth=6;
      path('M-6 -31 C-48 -43 -49 11 -23 30 Q0 46 19 35 C45 16 45 -45 11 -32 Q2 -30 -6 -31Z');
      path('M-13 -19 Q-29 -16 -26 3 M-4 -20 Q2 -17 9 -20'); c.restore()
    }
  }else if(kind===3){
   c.rotate(.23);
   for(let [x,y] of [[-32,-16],[0,-17],[32,-16],[-16,11],[16,11],[0,38]]){
    c.beginPath();c.arc(x,y,15,0,Math.PI*2);c.stroke()
   }
   path('M-3 -32 Q-21 -69 -56 -57 Q-33 -30 -3 -32 M3 -32 Q15 -72 48 -68 Q43 -42 3 -32',true)
  }else if(kind===4){
    path('M4 -44 C-52 -38 -24 0 -62 20 Q-76 40 -48 50 C52 91 89 -36 4 -44Z');
    path('M3 -43 Q-5 -81 -52 -78 Q-38 -45 3 -43',true);
    path('M33 -13 Q47 24 2 37');
  }else if(kind===5){
    path('M-1 -33 C-76 -70 -94 19 -3 68 C86 27 81 -60 -1 -33Z');
    path('M-6 -36 Q23 -75 60 -59 Q37 -27 -6 -36',true);
    path('M-3 -32 C42 -18 13 43 -3 68 M-43 -17 Q-52 -6 -45 9')
  }else{
    c.rotate(kind===1?-.32:.42);
    path('M-5 -30 C-67 -48 -91 37 -24 59 C60 85 95 -31 24 -31Z');path('M-4 -30 Q-6 -57 34 -69 M-2 -41 Q-19 -77 -63 -68 Q-45 -35 -2 -41',true);
    path('M-42 -3 Q-51 9 -44 22');path('M-4 -25 Q-7 -41 25 -71')
  }
  c.restore()
}
function printWrap(f,i){
  const res=narrow.matches?.5:.75;
  const c=surface(4096*res,2048*res),w=4096,h=2048,x=2048,y=1024;
  c.scale(res,res);const cream='#fff2d4', gold='#efbe76',base=f.ink;
  c.fillStyle=base;c.fillRect(0,0,w,h);
  c.textAlign='center';c.fillStyle=cream;c.strokeStyle=cream;
  const line=(text,X,Y,font,spacing=0)=>{
    c.save();c.font=font;c.letterSpacing=spacing+'px';c.fillText(text,X+spacing/2,Y);c.restore()
  };
  // Gilt edges of the lacquered band
  for(let s of [-1,1]){
    for(let [offset,size,col] of [[678,17,cream],[645,4,gold],[620,2,gold]]){
      c.fillStyle=col;c.fillRect(0,y+s*offset-size/2,w,size);
    }
  }
  c.fillStyle=cream;
  line('CRAFT  SODA',x,y-490,'700 47px UI',11);
  for(let s of [-1,1]) {star(c,x+s*289,y-507,22);c.fillRect(x+s*431-82,y-508,164,3)}
  wordmark(c,x,y-91,1440,cream);
  botanical(c,i,x,y+300,1.03);
  line(f.en.toUpperCase(),x,y+489,'400 131px Head',10);
  line('330 ml    •    11.2 FL OZ',x,y+571,'700 42px UI',5);
  for(let s of [-1,1]){
    star(c,x+s*198,y+300,22);star(c,x+s*249,y+274,12);
    for(let a of [-1,1]){star(c,x+s*795,y+a*430,27);star(c,x+s*842,y+a*384,14)}
  }
  for(let cx of [0,w]) {
    wordmark(c,cx,561,588,cream);
    line(f.name,cx,870,'700 77px UI');
    line('БЕЗАЛКОГОЛЬНЫЙ НАПИТОК',cx,980,'700 34px UI',4);
    f.back.forEach((t,j)=>line(t,cx,1083+j*62,'700 42px UI'));
    line('ПОДАВАТЬ ОХЛАЖДЁННЫМ',cx,1420,'700 32px UI',5);
    line('330 мл',cx,1560,'700 57px UI');
    [411,1641].forEach(z=>star(c,cx,z,18));
  }
  for(let xx of [1024,3072]){
    c.save(); c.translate(xx,y); c.rotate(-Math.PI/2);
    line('E V O R T S     ✦     C R A F T   S O D A',0,9,'700 39px UI');
    for(let j of [-1,1])c.fillRect(-470,j*80,940,2);
    c.restore()
  }
  const tex=new THREE.CanvasTexture(c.canvas);tex.anisotropy=2;tex.wrapS=THREE.RepeatWrapping;return tex;
}
function beads(){
  const w=2048,h=1440,data=new Uint8Array(w*h*4);let seed=42;
  const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
  for(let i=0;i<62_000;i++){
    const r= .48+Math.pow(rnd(),7)*(i<39000?3.7:i<60700?8.5:16);
    const x=rnd()*w,y=rnd()*h, stretch=1+rnd()*.32;
    for(let j=Math.floor(y-r*stretch);j<=y+r*stretch;j++)
      for(let k=Math.floor(x-r);k<=x+r;k++){
        const a=(k-x)/r,b=(j-y)/(r*stretch), d=a*a+b*b;
        if(d>=1||j<0||j>=h)continue;
        const l=((k+w)%w+j*w)*4;
        if(data[l+2]>r*15)continue;
        data[l]=(a*.5+.5)*255;data[l+1]=(b*.5+.5)*255;
        data[l+2]=Math.min(255,15*r);
        data[l+3]=Math.min(255,255*r*.31)*Math.min(1,(1-d)*r);
      }
  }
  const tex=new THREE.DataTexture(data,w,h);tex.generateMipmaps=true;tex.minFilter=THREE.LinearMipMapLinearFilter;tex.magFilter=THREE.LinearFilter;tex.wrapS=THREE.RepeatWrapping;tex.needsUpdate=true;return tex;
}
// A spun profile. Each row defines height, radius and depth of the mould flutes.
function lathe(rows,parts,grooves){
  const pos=[],uv=[],idx=[],norm=[];
  const len=rows.length;
  for(let j=0;j<len;j++){
    const [y,r,cut=0]=rows[j];
    for(let i=0;i<=parts;i++){
      const a=(i/parts-.5)*2*Math.PI;
      const fl=Math.pow(.5+.5*Math.cos(a*grooves),2);
      const R=r-cut*fl;
      pos.push(Math.sin(a)*R,y,Math.cos(a)*R);
      uv.push(i/parts,(y+2.15)/4.3);
      if(i>0&&j>0){const v=i+j*(parts+1);idx.push(v-parts-2,v-parts-1,v,v-parts-2,v,v-1)}
    }
  }
  const g=new THREE.BufferGeometry();g.setIndex(idx);
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();
  const n=g.attributes.normal;
  for(let j=0;j<len;j++){
    const a=j*(parts+1),b=a+parts;
    const nn=new THREE.Vector3().fromBufferAttribute(n,a).add(new THREE.Vector3().fromBufferAttribute(n,b)).normalize();
    n.setXYZ(a,nn.x,nn.y,nn.z);n.setXYZ(b,nn.x,nn.y,nn.z);
  }
  return g;
}
const glassProfile=[
 [-1.99,.001],[-2.002,.59],[-2.044,.76],[-2.055,.855],[-2.049,.907],[-2.03,.95],[-2.0,.977],[-1.966,.994],[-1.922,1],[-1.88,1.001],[-1.863,.995],[-1.85,.989],
 [-1.835,.99],[-1.816,.998],[-1.80,1],[-1.78,1,.005],[-1.747,1,.02],[-1.72,1,.025],[-1.62,.997,.026],[-1.40,.99,.026],[-1.26,.985,.023],[-1.21,.983,.016],[-1.18,.983,.004],[-1.15,.982],[-1.12,.982],[-1.105,.979],[-1.086,.972],[-1.06,.971],
 [-1.034,.976],[-1.024,.978],[-.99,.978],[-.82,.976],[-.41,.968],[0,.966],[.45,.969],[.78,.978],[.962,.98],[1.013,.979],[1.028,.974],[1.037,.972],[1.056,.975],[1.076,.982],[1.101,.986],
 [1.146,.988,.003],[1.18,.99,.019],[1.24,.991,.024],[1.37,.993,.024],[1.434,.99,.024],[1.473,.983,.024],[1.51,.972,.023],[1.548,.955,.022],[1.59,.927,.02],[1.64,.885,.017],[1.68,.843,.01],[1.71,.808,.003],[1.75,.778],[1.775,.768],[1.806,.766],[1.82,.782],[1.83,.792],[1.85,.793],[1.864,.782],[1.87,.762],[1.89,.756],[1.909,.768],[1.922,.777],[1.94,.778],[1.959,.767],[1.97,.76],[1.986,.769],[2.02,.767],[2.038,.756],[2.045,.735],[2.041,.695],[2.027,.685],[1.925,.683],[1.85,.001]];
const lidProfile=[
 [1.862,.001],[1.862,.786],[1.864,.806],[1.874,.821],[1.886,.823],[1.897,.819],[1.902,.81],[1.908,.806],[1.917,.809],[1.928,.818,.006],[1.94,.82,.014],[2.006,.82,.014],[2.018,.817,.005],[2.03,.81],[2.053,.808],[2.066,.799],[2.08,.784],[2.086,.757],[2.086,.73],[2.081,.716],[2.066,.704],[2.06,.681],[2.06,.667],[2.069,.65],[2.071,.61],[2.07,.001]];
const vert=`
varying vec2 vUv; varying vec3 vN,vEye,vPos;
void main(){
  vUv=uv; vN=normalMatrix*normal; vPos=position;
  vec4 mv=modelViewMatrix*vec4(position,1.0);
  vEye=-mv.xyz;
  gl_Position=projectionMatrix*mv;
}`;
const frag=`
varying vec2 vUv; varying vec3 vN,vEye,vPos;
uniform sampler2D decal, water;
uniform float cap, variety, time, drain;
uniform vec3 liquid;
float sat(float v){return clamp(v,0.,1.);}
float sq(float x){return x*x;}
float noise(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
}
float bell(float x,float pos,float width){return exp(-sq((x-pos)/width));}
float bar(float x,float center,float wid,float blur){
 return 1.-smoothstep(wid,wid+blur,abs(x-center));
}
float band(float x,float a,float b,float blur){return smoothstep(a-blur,a,x)*(1.-smoothstep(b,b+blur,x));}
void main(){
 vec3 V=normalize(vEye),N=normalize(vN);
 float y=vPos.y;float u=vUv.x;
 vec2 lUV=vec2(u,(y+.016)/3.078+.5);
 vec4 D=texture2D(water,vUv);
 vec2 p=D.rg*2.-1.;
 float grain=noise(floor(vUv*vec2(4200.,2800.)))-.5;
 float wet=D.a;
 float big=smoothstep(.15,.85,D.b);
 float w=1.-smoothstep(1.024,1.03,abs(y+.016));
 float label=w*(1.-cap);
 float nv=clamp(dot(N,V),0.,1.);
 float facing=nv;
 float rim=pow(1.-nv,3.);
 vec3 R=reflect(-V,N);
 float ax=atan(R.x,R.z), ay=asin(clamp(R.y,-.999,.999));
 float mild=sin(u*98.+y*10.)*.009+sin(y*26.+u*70.)*.003+sin(y*2.-u*19.)*.018;
 ax+=mild*(1.-label)+grain*.007;
 float X=ax+ay*.16, Y=ay;
 // The virtual studio has two soft boxes, a strip, flags and an overhead reflector.
 float soft=bell(X,-1.1,.49)*bell(Y,.35,1.1);
 float leftbox=bar(X,-1.34,.114,.091)*band(Y,-.72,.74,.18);
 float strip=bar(X,-1.61,.025,.03)*band(Y,-.68,.92,.12);
 float rightbox=bar(X,1.70,.07,.058)*band(Y,-.67,.88,.21);
 float card=bar(X,1.23,.2,.09)*band(Y,-.52,1.03,.28);
 float window=bar(X,-.65,.20,.07)*band(Y,.18,.65,.045);
 float glint=bell(X,2.47,.17)*(.29+.65*bell(Y,.06,.45))+bell(X,-2.66,.16)*.78;
 float overhead=bar(Y,.91,.12,.19)*(.08+bell(X,-.7,1.65))+.6*bell(Y,1.44,.09);
 float bounce=bell(Y,-.8,.22)*(.23+.59*bell(X,.86,.65));
 float spec=soft*.17+leftbox*.55+strip*.43+rightbox*.64+card*.13+window*.22+glint*.95+overhead+bounce;
 float specDot=bell(X,-1.42,.25)*bell(Y,.42,.31)+bell(X,1.71,.14)*bell(Y,.51,.4);
 vec3 lightCol=vec3(1.,.99,.97);
 vec3 col;
 if(cap>.5){
   float v=.32+.12*cos(X*3.+Y*2.)+.18*cos(X*7.)+.08*grain+.16*cos(X*11.-Y)+.16*cos(X*1.2);
   v+=soft*.53+card*.6+leftbox*.45+rightbox*.54+glint*.59+.26*overhead;
   v+=.8*bell(Y,.48,.12)+.8*bell(Y,-.18,.032)+.4*bell(Y,-.67,.26);
   col=mix(vec3(.16,.05,.016),vec3(.99,.71,.32),sat(v*1.25));
   col=mix(col,vec3(1.,.98,.83),smoothstep(.71,1.15,v));
   if(y>2.04)col*=.91+.13*N.y;
   col+=.045*grain;
 }else{
   float edge=1.-smoothstep(.04,.28,nv);
   float a=atan(V.x,V.z);
   float x=sin((u-.5)*6.283-a);
   float trans=.17+.27*pow(abs(x),2.)+.24*bell(x,.5,.22)+.07*sin(y*4.+x*3.);
   trans*=.67+.27*abs(N.x)+.3*abs(N.y);
   trans+=.24*bell(y,-1.74,.14)+.14*bell(y,1.48,.13);
   trans*=.35+.65*smoothstep(.09,.28,nv);
   col=vec3(.055,.009,.007)+liquid*trans;
   col+=liquid*(.44*bell(nv,.26,.07)+.14*bell(nv,.45,.08));
   col*=1.-.64*bell(y,-1.11,.054)-.62*bell(y,1.088,.055);
   // Heavy glass foot, meniscus and rolled rim
   float glass=max(1.-smoothstep(-1.94,-1.82,y),smoothstep(1.70,1.75,y));
   float edgeFlare=bell(y,-1.885,.022)+bell(y,-1.992,.025)+bell(y,1.788,.018)+bell(y,1.734,.012);
   col=mix(col,vec3(.06,.014,.011)+liquid*(.28+.19*sin(y*80.+N.y*3.+x*6.)+.2*abs(x)),glass);
   col+=vec3(1.,.77,.46)*edgeFlare*(.2+.24*sin(x*13.+2.*y)+.17*grain);
   col+=liquid*.64*bell(y,-1.957,.038)*(.72+.18*cos(x*43.));
   col+=liquid*.65*bell(y,1.659,.015);
   float foam=bell(y,1.67,.032);
   col+=vec3(.95,.62,.22)*foam*smoothstep(.13,.36,grain);
   col+=liquid*grain*.036;
   float level=mix(1.69,-1.58,drain);
   
   float dy=-vEye.y+sin(11.*u+time*3.)*.017+sin(12.*u-time*4.)*.011;
   float empty=smoothstep(level-.02,level+.025,dy)*smoothstep(0.,.08,drain);
   vec3 clearGlass=vec3(.075,.16,.205)+vec3(.22,.31,.38)*nv*.77+liquid*(.085+.1*abs(N.y));
   col=mix(col,clearGlass*(.7+edgeFlare*.48),empty*.91);
   col+=liquid*.42*bell(dy,level,.026)*smoothstep(.0,.08,drain);
   vec3 paint=texture2D(decal,lUV).rgb;
   float light=.35+.63*pow(nv,.68)+.08*(-N.x+.55*N.y)+.068*soft;
   paint*=light;paint+=grain*.034;
   col=mix(col,paint,label);
   col+=lightCol*(spec*(.74-.60*label)+specDot*.48*(1.-label*.72))*(.55+rim*.35+nv*.25);
   col+=lightCol*(.25*rim+.35*edge*bell(X,2.6,.29))*(1.-label*.6);
   col+=vec3(.98,.45,.25)*rim*.22;
   if(wet>.001){
     float d=dot(p,p);
     float gl=bell(p.x,-.27,.235)*bell(p.y,.37,.21)+.57*bell(p.x,.46,.18)*bell(p.y,.18,.16);
     float shine=pow(sat(-p.y+.06),2.)*sat(1.2-d);
     float shade=sat(.22+p.y*.49+d*.23);
     vec3 bead=col*(1.-shade*.84)+lightCol*(gl*(1.+.6*big)+shine*.78+.09*sat(d-.2));
     col=mix(col,bead,wet*(.78+.22*big)*(1.-.38*label));
   }
 }
 gl_FragColor=vec4(col,1.);
}`;
function makeJar(canvas,flavors){
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:false});
  renderer.setClearColor(0x000000,0);
  const camera=new THREE.PerspectiveCamera(29,1,1,24);
  camera.position.z=10.5;
  const scene=new THREE.Scene(),tilt=new THREE.Group(),jar=new THREE.Group();
  scene.add(tilt);tilt.add(jar);
  const tex=[], water=beads();
  let selected=0;
  const uniforms={drain:{value:0},decal:{value:(tex[0]=printWrap(flavors[0],0))},water:{value:water},time:{value:0},liquid:{value:new THREE.Vector3(...flavors[0].liquid)},variety:{value:0}};
  function add(profile,parts,flutes,cap){
    const m=new THREE.ShaderMaterial({vertexShader:vert,fragmentShader:frag,side:THREE.DoubleSide,uniforms:{...uniforms,cap:{value:cap}}});
    const obj=new THREE.Mesh(lathe(profile,parts,flutes),m);jar.add(obj);return obj;
  }
  const body=add(glassProfile,432,32,0),lid=add(lidProfile,864,144,1);
  lid.geometry.translate(0,-1.98,0);
  // Preserve model-space positions in the lid shader.
  lid.material.vertexShader=vert.replace('vPos=position;','vPos=position+vec3(0.,1.98,0.);');
  let size=0;
  return {
    select(i){ if(selected===i)return;selected=i;
      uniforms.decal.value=tex[i]||(tex[i]=printWrap(flavors[i],i));
      uniforms.liquid.value.set(...flavors[i].liquid);uniforms.variety.value=i; },
    prepare(i){if(!tex[i])tex[i]=printWrap(flavors[i],i);renderer.initTexture(tex[i])},
    draw({spin,roll,pitch,open,t,fly=0,drain=0,pixels}){
      const s=Math.min(1440,Math.round(pixels*Math.min(narrow.matches?1.8:2.25,Math.max(1.28,window.devicePixelRatio))));
      if(size!==s && s>1){size=s;renderer.setSize(s,s,false)}
      uniforms.drain.value=drain;uniforms.time.value=t;camera.position.z=10.5+open*.84;tilt.rotation.set(pitch,0,roll,'ZXY');
      jar.rotation.y=spin;
      lid.visible=fly<.999;
      lid.position.y=1.98+.53*open+.17*fly;lid.position.x=.17*open+fly*1.35;
      lid.scale.setScalar(1-fly*fly);
      lid.rotation.set(.23*open+fly*2.7,-open*4.8,-.18*open-fly*.48);
      renderer.render(scene,camera);
      if(fly>.9){
        const mouth=tilt.localToWorld(new THREE.Vector3(-.69,2.044,.08)).project(camera);
        return [(1+mouth.x)*.5,(1-mouth.y)*.5]
      }
    }
  }
}

const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const flavors=[{"en":"Cherry Cola","name":"Вишнёвая кола","ink":"#d61923","liquid":[0.89,0.068,0.014],"back":["Кислая вишня, ваниль","и тёмная карамель."],"fruit":[0,1,2,3,2],"note":"Сначала — кислинка спелой вишни. За ней раскрывается тёмная карамель, а в послевкусии остаётся мягкая ваниль.","serve":"Подавайте с крупным кубиком льда и парой замороженных вишен.","metrics":[4,3,2],"theme":"#b10720","key":"cherry","tag":"Вишня и тёмная карамель","profile":[["Вишня","Спелая, с кислинкой. С неё начинается первый глоток.",10],["Карамель","Тёмная карамель даёт коле глубину и лёгкую горчинку.",13],["Ваниль","Мягкое послевкусие, как у вишнёвого мороженого.",9]],"intro":"Заморозьте вишню в кубиках сока. Пока лёд тает, кола становится насыщеннее.","recipe":{"title":"Вишнёвый лёд","ingredients":[["Cherry Cola",210,"мл"],["Вишнёвый сок",60,"мл"],["Вишня без косточки",4,"шт."]],"steps":["Разложите вишню по форме для льда. Залейте соком и заморозьте.","Положите кубики в стакан и медленно налейте охлаждённую колу."]},"art":[10,0],"recipeArt":[10,6,0]},{"en":"Orange Cream","name":"Мандарин и ваниль","ink":"#dc5209","liquid":[1.79,0.65,0.054],"back":["Сочный мандарин, цедра","и сливочная ваниль."],"fruit":[4,4,4,3,3],"note":"Мандариновый сок и чуть горькая цедра встречаются с нежной ванилью. Вкус напоминает фруктовый пломбир.","serve":"Попробуйте с шариком ванильного мороженого в высоком стакане.","metrics":[5,2,2],"theme":"#ce4109","key":"orange","tag":"Мандарин и ваниль","profile":[["Мандарин","Свежий сок с ярким ароматом только что снятой кожуры.",11],["Цедра","Тонкая горчинка уравновешивает сладость мандарина.",4],["Ваниль","Сливочная нота напоминает растаявший пломбир.",9]],"intro":"Шарик пломбира медленно тает в мандариновой газировке и образует густую пенку.","recipe":{"title":"Мандариновый флоат","ingredients":[["Orange Cream",180,"мл"],["Ванильный пломбир",60,"г"],["Дольки мандарина",2,"шт."]],"steps":["Наполните высокий стакан охлаждённой газировкой на две трети.","Добавьте шарик пломбира и дольки мандарина. Подавайте с длинной ложкой."]},"art":[11,4],"recipeArt":[4,9,11]},{"en":"Lime Mint","name":"Лайм и мята","ink":"#147044","liquid":[0.88,1.22,0.19],"back":["Лайм, мята и лёгкая","горчинка цедры."],"fruit":[5,5,3,3,5],"note":"Сочная кислинка лайма сменяется прохладой мяты. В финале — лёгкая горчинка свежей цедры.","serve":"Разомните веточку мяты в ладонях и добавьте в стакан с колотым льдом.","metrics":[2,5,5],"theme":"#166344","key":"lime","tag":"Лайм и свежая мята","profile":[["Лайм","Сильная кислинка с первых пузырьков.",5],["Мята","Прохлада свежего листа раскрывается после цитруса.",8],["Цедра","В конце остаётся лёгкая горчинка лаймовой кожуры.",5]],"intro":"Свежая мята, дольки лайма и гора колотого льда. Подавайте сразу, пока лёд хрустит.","recipe":{"title":"Мятный краш","ingredients":[["Lime Mint",200,"мл"],["Колотый лёд",80,"г"],["Мята",5,"лист."],["Дольки лайма",2,"шт."]],"steps":["Слегка разотрите листья мяты. Выжмите лайм в стакан и добавьте мяту.","Засыпьте колотый лёд и влейте газировку. Аккуратно перемешайте."]},"art":[8,5],"recipeArt":[5,8,7]},{"en":"Berry Pop","name":"Ежевика и малина","ink":"#6523a3","liquid":[0.76,0.04,1.08],"back":["Малина, ежевика","и капля лайма."],"fruit":[14,15,14,3,15],"note":"Первой чувствуется малина. За её сладостью проступает терпкая ежевика, а в конце — лёгкая лаймовая кислинка.","serve":"Заморозьте целые ягоды и положите их в стакан вместо льда.","metrics":[3,4,3],"theme":"#582292","key":"berry","tag":"Ежевика и малина","profile":[["Ежевика","Плотный, чуть терпкий вкус тёмных ягод.",14],["Малина","Малиновый сок добавляет мягкую сладость.",15],["Цитрус","Капля лайма подчёркивает кислинку ягод.",5]],"intro":"Вместо кубиков льда — замороженная ежевика и малина. Капля лайма сделает вкус ягод ярче.","recipe":{"title":"Ягодный иней","ingredients":[["Berry Pop",220,"мл"],["Ежевика",30,"г"],["Малина",30,"г"],["Сок лайма",5,"мл"]],"steps":["Заморозьте половину ягод. Оставшиеся разомните на дне стакана с соком лайма.","Добавьте замороженные ягоды и залейте холодной газировкой."]},"art":[14,15],"recipeArt":[14,15,5]},{"en":"Mango Sun","name":"Манго и маракуйя","ink":"#d08304","liquid":[2.15,1.2,0.04],"back":["Спелое манго, маракуйя","и тонкая нота лайма."],"fruit":[16,17,16,3,17],"note":"Сладкая мякоть манго смягчает кислинку маракуйи. Лайм оставляет во рту ощущение свежести.","serve":"Добавьте мякоть маракуйи, дроблёный лёд и дольку лайма.","metrics":[4,3,4],"theme":"#bd6801","key":"mango","tag":"Манго и маракуйя","profile":[["Манго","Густая сладость спелого золотистого манго.",16],["Маракуйя","Яркий тропический аромат и тонкая кислинка.",17],["Лайм","Немного цедры освежает послевкусие.",5]],"intro":"Сочная маракуйя и свежий лайм под шапкой колотого льда.","recipe":{"title":"Манго со льдом","ingredients":[["Mango Sun",200,"мл"],["Мякоть маракуйи",25,"г"],["Колотый лёд",70,"г"],["Дольки лайма",2,"шт."]],"steps":["Смешайте мякоть маракуйи с соком одной дольки лайма на каждую порцию.","Добавьте лёд и влейте Mango Sun. Украсьте край стакана оставшимся лаймом."]},"art":[16,17],"recipeArt":[17,16,5]},{"en":"Peach Rose","name":"Персик и роза","ink":"#db4776","liquid":[1.95,0.36,0.48],"back":["Белый персик, роза","и нежная малина."],"fruit":[18,19,19,15,18],"note":"Нежный аромат розы, сочный белый персик и немного малины. Вкус мягкий, с едва заметной кислинкой.","serve":"Нарежьте персик тонкими ломтиками и добавьте горсть охлаждённой малины.","metrics":[4,1,3],"theme":"#bd356a","key":"peach","tag":"Персик и роза","profile":[["Персик","Первый глоток напоминает сок белого персика.",18],["Роза","Цветочная нота раскрывается, когда пузырьки лопаются.",19],["Малина","Лёгкая кислинка уравновешивает сладость персика.",15]],"intro":"Свежая малина, прозрачный лёд и тонкие ломтики персика в розовой газировке.","recipe":{"title":"Персиковый сад","ingredients":[["Peach Rose",220,"мл"],["Персик",50,"г"],["Малина",25,"г"],["Лёд",60,"г"]],"steps":["Нарежьте персик тонкими ломтиками. Разложите их вдоль стенок стакана.","Добавьте лёд и малину. Медленно налейте Peach Rose, чтобы ломтики остались у стекла."]},"art":[18,19],"recipeArt":[18,19,15]}];
const html=document.documentElement,hero=$('.hero'), product=$('#product'),grip=$('#grip'),words=$$('.word>span'),fruits=$$('.fruit'),library=$$('#library img'), reduced=matchMedia('(prefers-reduced-motion: reduce)'),narrow=matchMedia('(max-width:760px)');
const pi=Math.PI,clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x)),ease=x=>1-Math.pow(1-clamp(x),4),lerp=(a,b,t)=>a+(b-a)*t;
let model,current=0,desired=0,spin=0,velocity=0,drag=null,turn=null,change=null;
let initialScroll=0,followY=NaN;
let width,height,size,small,mouseX=0,mouseY=0,mx=0,my=0,begin=0,prev=0,frameId=0,pending=true,detailY,detailX,detailSize,offset=0;
function measure(){
 width=document.documentElement.clientWidth;size=product.offsetWidth;small=narrow.matches;
 height=hero?.offsetHeight||innerHeight;
 if(isHome){
 detailX=width*(small?.5:.277);
 detailSize=small?Math.min(width*1.03,420):Math.min(size,$('#taste').offsetHeight*.83);
 detailY=height+(small?detailSize*.545:$('#taste').offsetHeight*.532);
 words.forEach(w=>w.style.setProperty('--stretch',w.parentElement.clientWidth/w.offsetWidth));
 measureTrack()}else measureInside();
 requestDraw()
}
function applyFlavor(i){
 $('#profileLink').href=linkTo(slugs[i]);
 current=i;const f=flavors[i];html.dataset.flavor=i;
 $('meta[name=theme-color]').content=f.theme;
 words.forEach((w,k)=>w.textContent=f.en.toUpperCase().split(' ')[k]);
 if(i===0)words[1].innerHTML='COL<span style="margin-left:.024em">A</span>';
 fruits.forEach((n,j)=>{n.firstElementChild.src=library[f.fruit[j]].src});
 $('#index').textContent='0'+(i+1);$('.rail i').style.transform='translateX('+100*i+'%)';
 $('#flavTitle').textContent=f.name;$('#notes').textContent=f.note;$('#serve').textContent=f.serve;
 $('.metrics').innerHTML=['Сладость','Кислинка','Свежесть'].map((m,k)=>'<div>'+m+'<span class="meter" aria-label="'+f.metrics[k]+' из 5">'+Array.from({length:5},(_,j)=>'<i class="'+(j<f.metrics[k]?'on':'')+'"></i>').join('')+'</span></div>').join('');
 $$('[data-choice]').forEach(n=>n.setAttribute('aria-current',n.dataset.choice==i));
 model?.select(i);measure()
}
function texture(){
 const c=surface(180,180),d=c.createImageData(180,180);
 for(let j=0;j<d.data.length;j+=4){d.data[j]=d.data[j+1]=d.data[j+2]=Math.random()*255;d.data[j+3]=255}c.putImageData(d,0,0);
 html.style.setProperty('--grain','url('+c.canvas.toDataURL()+')');
 const arr=[[8,71,10],[9,73,4],[12,24,7],[14,20,3],[27,29,12],[25,32,5],[29,68,6],[32,79,12],[34,77,4],[41,19,7],[46,27,4],[64,17,9],[66,22,4],[66,72,8],[67,74,4],[74,79,13],[71,82,5],[88,28,8],[89,24,4],[93,21,15],[84,69,6],[82,73,4],[5,82,5]];
 arr.forEach(([x,y,d],j)=>{const a=document.createElement('b');a.style.cssText='left:'+x+'%;top:'+y+'%;opacity:'+(j%3===0?.81:.59)+';width:'+(d/14)+'vmin;aspect-ratio:1';$$('.fizz').forEach(div=>div.append(a.cloneNode()))})
}
function switchTo(i,dir){
 desired=(i+flavors.length)%flavors.length;
 if(reduced.matches){applyFlavor(desired);requestDraw();return}
 if(change||desired===current)return;
 change={next:desired,start:performance.now(),dir:dir||(desired===(current+1)%flavors.length?1:-1),swapped:false,from:spin%(2*pi)};
 turn=null;velocity=0;drag=null;requestDraw();fx('swish')
}
function rotate(delta=2*pi){
 if(change||drag)return;
 if(reduced.matches&&delta===2*pi)delta=pi;
 velocity=0;turn={start:performance.now(),from:spin,delta,duration:reduced.matches?1:Math.abs(delta)>pi?1470:430}; requestDraw()
}
function requestDraw(){pending=true;if(begin&&!frameId)frameId=requestAnimationFrame(draw)}
function draw(now){
 frameId=0;
 const dt=Math.max(.001,Math.min(.046,(now-prev)/1000));prev=now;
 const rawY=Math.max(0,scrollY),still=reduced.matches;
 // Filter touch scroll samples only when the model is pinned. Avoid lag at anchors.
 const follow=small&&isHome&&!still&&!play&&!playHead&&Math.abs(rawY-followY)<sceneH;
 followY=follow?lerp(followY,rawY,1-Math.exp(-dt/.046)):rawY;
 if(Math.abs(followY-rawY)<.15)followY=rawY;
 const scroll=followY,r=scroll/height;
 
 const progress=smooth(scroll/Math.max(height,detailY-(small?detailSize*.545:height*.5)));
 const t=still?0:(now-begin)/1000;
 const enter=still||initialScroll>height*.05?1:ease((now-begin)/1230);
 const move=1-Math.exp(-dt*4.6);
 mx+=(mouseX-mx)*move;my+=(mouseY-my)*move;
 if(!drag&&Math.abs(velocity)>.0005){spin+=velocity*dt;velocity*=Math.exp(-dt*5.7)}
 if(turn){let p=clamp((now-turn.start)/turn.duration);spin=turn.from+turn.delta*(p>.999?1:smooth(p));if(p>=1)turn=null}
 if(!isHome){drawInside(scroll,t,still,enter);queueNext(still);return}
 let anim=0,sign=1,fade=1,extra=0;
 if(change){
   let p=clamp((now-change.start)/940);sign=change.dir;
   if(p>=.42&&!change.swapped){
    change.swapped=true;
    const clone=$('.wash').cloneNode();clone.style.background=getComputedStyle($('.wash')).background;$('.wash').after(clone);
    clone.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'}).finished.then(()=>clone.remove());
    applyFlavor(change.next);
   }
   const side=p<.42?smooth(p/.42):1-ease((p-.42)/.58);
   anim=p<.42?-side:side;fade=1-side;extra=side;
   spin=p<.42?lerp(change.from,sign*pi,side):-sign*pi*side;
   if(p===1){change=null;spin=0;if(current!==desired)switchTo(desired)}
 }
 const float=still?0:Math.sin(t*1.42)*.006;
 let x=lerp(width*(small?.5:.541),detailX,progress);
 let cy=Math.min(scroll,height)+lerp(height*.5,detailY-height,progress);
 if(!small)cy=lerp(height*.49+Math.min(scroll,height),detailY,progress);
 const s=lerp(size,detailSize,progress);
 const roll=lerp(-.228,.115,progress)+.012*Math.sin(t*.91)-.05*mx-.33*(1-enter)-extra*.17*sign;
 const pitch=.015+my*.107+.024*Math.sin(t*.76)+.09*progress;
 const opening=0;
 let scale=s/size*(.55+.45*enter)*(1-.16*extra);
 x+=mx*size*.012;cy+=s*float+(1-enter)*height*.42;
 if(scroll<height*1.1){
 $('#headline').style.transform='translate3d('+((1-enter)*-5+anim*sign*12)+'%, '+(r*(still?0:25))+'%,0) scale('+(1.08-.08*enter-.075*progress)+')';
 $('#headline').style.opacity=fade*enter*(1-smooth(r*1.7));
 $('.tasteBody').style.opacity=.2+.8*fade;
 fruits.forEach((el,j)=>{
  let w=[1.2,.95,1.72,.6,1.27][j], k=j===0||j===3||j===4?-1:1;
  let dx=-mx*24*w+k*(1-enter+extra)*width*.28;
  let dy=-my*21*w+(still?0:Math.sin(t*1.25+j*1.9)*9*w)+scroll*.17*w+(j%2?1:-1)*(1-enter+extra)*height*.45;
  el.style.transform='translate3d('+dx+'px,'+dy+'px,0) rotate('+((still?0:Math.sin(t*.67+j*2)*5)+anim*80*k+(1-enter)*64)+'deg)';el.style.opacity=fade*enter;
 });
 $('.fizz').style.transform='translate('+(-mx*20)+'px,'+(-my*22+float*900)+'px)';
 }
 const angle=spin+mx*.24+.044*Math.sin(t*.72)-(1-enter)*2.65+(still?0:2*pi*progress);
 if(!renderTrack(scroll,t,still,dt))showJar({x,cy:cy-scroll,scale,roll,pitch,open:opening,t,angle,i:current});
 queueNext(still);
}
function queueNext(still){
 if(isHome&&phase>=pathEnd()+.04&&!change)return;
 pending=false;if((!still&&!modal.open)||turn||change||(!drag&&Math.abs(velocity)>.005))frameId=requestAnimationFrame(draw);
}
function connect(){
 window.addEventListener('resize',measure);
 window.addEventListener('scroll',requestDraw,{passive:true}); reduced.addEventListener('change',()=>{mouseX=mouseY=mx=my=0;requestDraw()});
 window.addEventListener('pointermove',ev=>{
   if(drag||reduced.matches||ev.pointerType!=='mouse')return;
   mouseX=ev.clientX/width*2-1;mouseY=ev.clientY/height*2-1;requestDraw();
 });
 document.documentElement.addEventListener('pointerleave',()=>{mouseX=mouseY=0});
 grip.addEventListener('pointerdown',e=>{
   if(change||drag||e.button!==0)return;
   grip.setPointerCapture(e.pointerId);turn=null;velocity=0;drag={id:e.pointerId,x:e.clientX,y:e.clientY,touch:e.pointerType!=='mouse',from:spin,lastX:e.clientX,time:e.timeStamp,moved:false}
 });
 grip.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  let dx=e.clientX-drag.x,coef=6.7/Math.min(size*.68,490);
  if(drag.scrolling)return;
  if(drag.touch&&!drag.moved){
    const dy=Math.abs(e.clientY-drag.y);
    if(Math.max(Math.abs(dx),dy)<9)return;
    if(dy*1.25>=Math.abs(dx)){drag.scrolling=drag.moved=true;return}
  }
  if(Math.abs(dx)>3)drag.moved=true;
  spin=drag.from+dx*coef;velocity=Math.max(-8,Math.min(8,(e.clientX-drag.lastX)*coef*1000/Math.max(10,e.timeStamp-drag.time)));
  drag.lastX=e.clientX;drag.time=e.timeStamp;requestDraw()
 });
 function endDrag(e){if(!drag||drag.id!==e.pointerId)return;
  if(e.timeStamp-drag.time>80||reduced.matches||e.type==='pointercancel')velocity=0;
  let tapped=!drag.moved&&e.type==='pointerup';drag=null;if(tapped)rotate();requestDraw()}
 ['pointerup','pointercancel','lostpointercapture'].forEach(a=>grip.addEventListener(a,endDrag));
 if(isHome){$('#spin').onclick=()=>rotate();$('.prev').onclick=()=>switchTo(desired-1,-1);$('.next').onclick=$('.tasteNext').onclick=()=>switchTo(desired+1,1)}
 document.addEventListener('keydown',e=>{
  if($('#overlay').open||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='Escape')return
  if(e.target===grip&&(e.key===' '||e.key==='Enter')){e.preventDefault();rotate();return}
  if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&(e.target===grip||scrollY<height*1.6)){
    e.preventDefault();let d=e.key==='ArrowRight'?1:-1;
    if(e.target===grip)rotate(d*pi/3);else if(isHome)switchTo(desired+d,d)
  }
 })
}
function staticProduct(){
  html.classList.add("flat");
  const imgs=bottles;
  const img=new Image();img.id='staticProduct';img.alt='Стеклянная банка Evorts';
  $('#glass').style.display='none';$('#bottle').prepend(img);img.src=imgs[0];
  if($('#spin'))$('#spin').style.display='none';grip.style.display='none';
  return {select(i){img.src=imgs[i]},draw({roll}){img.style.transform='rotate('+(-roll)+'rad)'}};
}
async function start(){
 await Promise.all(['Brush','Head','UI'].map(f=>document.fonts.load((f==='UI'?'700 ':'')+'42px '+f)));
 const logo=createLogo();$$('.logo').forEach(el=>el.src=logo);
 texture();
 try{
   if(!window.WebGLRenderingContext)throw new Error();
   model=makeJar($('#glass'),flavors);
 }catch(e){model=staticProduct()}
 $('#glass').addEventListener('webglcontextlost',()=>{model=staticProduct();model.select(current);requestDraw()},{once:true});
 if(isHome){initTrack();applyFlavor(0);warmGlass()}else{initInside();measure()}
 connect();initialScroll=scrollY;begin=prev=performance.now();draw(begin);document.body.classList.add('ready');
 initUI()
}

function initUI(){
 setupNav();
 $('#sound').onclick=toggleAudio;
 if(!isHome)return;
 let popped=false;
 window.addEventListener('scroll',()=>{
   if(scrollY>trackTop+sceneH*.73&&!popped){fx('open');popped=true}
   if(scrollY<trackTop+sceneH*.56)popped=false
 },{passive:true});
}
let enabled=false,ac;
function toggleAudio(){
 try{
  ac=ac||new(window.AudioContext||window.webkitAudioContext)();
  if(ac.state==='suspended')ac.resume();
  enabled=!enabled;
  $('#sound').setAttribute('aria-pressed',enabled);
  $('#sound').title=(enabled?'Выключить':'Включить')+' звук';$('#sound').setAttribute('aria-label',$('#sound').title);
  if(enabled)fx('open')
 }catch(e){$('#sound').hidden=true}
}
function fx(what){
 if(!enabled)return;
 const t=ac.currentTime;
 function note(hz,end,vol,duration,delay=0){
  const tone=ac.createOscillator(),gain=ac.createGain(),s=t+delay;
  tone.frequency.setValueAtTime(hz,s);tone.frequency.exponentialRampToValueAtTime(end,s+duration);
  gain.gain.setValueAtTime(.0001,s);gain.gain.exponentialRampToValueAtTime(vol,s+.007);gain.gain.exponentialRampToValueAtTime(.0001,s+duration);
  tone.connect(gain);gain.connect(ac.destination);tone.start(s);tone.stop(s+duration+.01)
 }
 if(what==='click'){note(520,840,.045,.1);return}
 let pop=what==='open',len=pop?.83:.55;
 const b=ac.createBuffer(1,Math.floor(ac.sampleRate*len),ac.sampleRate),p=b.getChannelData(0);
 for(let i=0;i<p.length;i++){let f=i/p.length;p[i]=(Math.random()*2-1)*(pop?Math.pow(1-f,3)*.035:.045*Math.sin(f*pi)**2)}
 const source=ac.createBufferSource(),filter=ac.createBiquadFilter();filter.type='bandpass';filter.frequency.setValueAtTime(pop?7200:260,t);filter.frequency.exponentialRampToValueAtTime(pop?3000:1450,t+len);
 source.buffer=b;source.connect(filter);filter.connect(ac.destination);source.start();
 if(pop){note(800,150,.13,.14);for(let n=0;n<16;n++){const h=530+Math.random()*2400;note(h,h*1.6,.008,.038,.06+Math.random()*.59)}}
 else note(130,320,.045,.37,.09)
}

const slug=html.dataset.page, isHome=slug==='index', slugs=flavors.map(f=>f.key);
const linkTo=name=>document.documentElement.hasAttribute('data-single')?'?page='+name:name+'.html';
const bottles=['assets/bottle0.webp','assets/bottle1.webp','assets/bottle2.webp','assets/bottle3.webp','assets/bottle4.webp','assets/bottle5.webp'];
const shadow=$('.shadow'), track=$('#journey'), films=$$('.slide'), skies=$$('.sky'), fog=$$('.fog img'),partners=$$('.partners img'),dots=$$('[data-jump]');
const finaleIndex=flavors.length+1, pathEnd=()=>finaleIndex+(html.classList.contains("flat")?1:4);
let trackTop=0,sceneH=0,sceneIndex=-1,phase=0,rendered=-1;
const ramp=(x,a,b)=>smooth((x-a)/(b-a));
const mixPose=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
function showJar({x,cy,scale=1,roll=0,pitch=.02,open=0,t,angle=0,i=0,dark=1,fly=0,drain=0}){
 if(rendered!==i){model.select(i);rendered=i}
 product.style.transform='translate3d('+(x-size/2)+'px,'+(cy-size/2)+'px,0) scale('+scale+')';
 grip.style.transform='rotate('+(-roll)+'rad)';
 const bob=reduced.matches?0:Math.sin(t*1.42)*.006;
 shadow.style.opacity=dark;
 shadow.style.transform='translateY('+(-bob*size)+'px) scale('+(1-bob*6)+')';
 return model.draw({pixels:size,spin:angle,roll,pitch,open,t,fly,drain});
}
let play=0,playHead=0,pausedAt=null;
function autoplayScene(stop=false){
 const control=$('.replay');
 if(play||stop){
  cancelAnimationFrame(play);play=0;
  pausedAt=playHead?(performance.now()-begin)/1000:null;
  control.classList.remove('playing');
  control.setAttribute('aria-label',playHead?'Продолжить':'Воспроизвести сцену');
  $('.playText').textContent=playHead?'Продолжить':'Повторить';return
 }
 const from=playHead&&Math.abs(playHead-phase)<.05?playHead:0;
 pausedAt=null;
 const start=performance.now();
 control.classList.add('playing');control.setAttribute('aria-label','Пауза');$('.playText').textContent='Пауза';
 function frame(n){
   const elapsed=(n-start)/1000;
   const e=from+elapsed*.45;
   const q=Math.min(3,e);
   playHead=q;
   window.scrollTo({top:trackTop+q*sceneH,behavior:'instant'});
   if(q<3)play=requestAnimationFrame(frame);else{playHead=0;autoplayScene(true)}
 }
 play=requestAnimationFrame(frame)
}
function measureTrack(){
 trackTop=track.offsetTop;sceneH=$('.cinema').offsetHeight;
 track.style.height=pathEnd()*sceneH+'px';
}
function initTrack(){
 const stop=()=>{
   playHead=0;
   if(play||pausedAt!==null)autoplayScene(true)
 };
 $('.replay').onclick=()=>autoplayScene();
 window.addEventListener('wheel',stop,{passive:true});
 window.addEventListener('touchstart',e=>{if(!e.target.closest('.replay'))stop()},{passive:true});
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.replay'))stop()});
 document.addEventListener('keydown',e=>{if(!e.target.closest('.replay'))stop()});
 function watch(){
   const skip=reduced.matches||html.classList.contains('flat');
   const q=skip&&!html.classList.contains('flat')?2:0;
   window.scrollTo({top:trackTop+q*sceneH,behavior:'instant'});
   if(!skip)autoplayScene()
 }
 $('.pourLink').onclick=e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();stop();
   if(location.hash!=='#pour')history.pushState(null,'','#pour');
   watch()
 };
 if(location.hash==='#pour')requestAnimationFrame(watch);

 function go(n){
   if(!html.classList.contains('flat')&&n===2&&shotTime>2.45){
     window.scrollTo({top:trackTop+sceneH*1.26,behavior:'instant'});
     playHead=1.26;phase=1.26;autoplayScene();return
   }
   window.scrollTo({top:n===-1?height:trackTop+n*sceneH,behavior:reduced.matches?'instant':'smooth'})
 }
 dots.forEach((b,j)=>b.onclick=()=>go(html.classList.contains("flat")&&j>=4?j-3:j));
 $$('[data-step]').forEach(b=>b.onclick=()=>go(Math.min(pathEnd()-1,Math.max(0,Math.round(phase)))+Number(b.dataset.step)));
 document.addEventListener('keydown',e=>{
   if(modal.open||e.altKey||e.ctrlKey||e.metaKey||e.target===grip||phase<-.3||phase>pathEnd()-.6)return;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(Math.round(phase)+(e.key==='ArrowLeft'?-1:1))}
 })
}
const propSets=[[6,7,6,7],[10,0,2,3],[11,4,9,11],[5,8,8,5],[14,15,14,3],[17,16,6,5],[18,19,15,19],[15,8,11,7]];
const layouts=[
 [[46,21,17,-20],[91,82,24,12],[4,89,13,-30],[35,80,7,22]],
 [[12,29,25,-20],[43,67,16,24],[3,86,20,45],[87,10,9,-65]],
 [[50,74,19,-37],[87,25,24,19],[91,85,18,0],[34,10,11,45]],
 [[42,76,19,-28],[12,20,21,24],[4,79,16,-14],[87,10,9,16]],
 [[48,71,18,-41],[88,30,20,13],[96,78,15,55],[36,9,7,-24]],
 [[43,58,18,-14],[12,24,24,16],[2,86,17,50],[86,11,8,21]],
 [[49,71,20,-21],[88,33,23,29],[95,81,15,-18],[34,10,9,28]],
 [[14,22,18,-20],[86,69,18,40],[14,78,11,-40],[92,21,9,30]]
];
function renderTrack(scroll,t,still,dt){
 phase=(scroll-trackTop)/sceneH;
 const flat=html.classList.contains('flat');
 const shot=advancePour(phase,dt,still||flat);
 if(pausedAt!==null)t=pausedAt;
 $('.replay').hidden=flat||(!play&&!playHead&&phase<.42)||phase>3.18;
 // Keep the empty jar and the next sealed product separate in the cut.
 const cut=flat?1:ramp(Math.abs(shot-3.43),.015,.233);
 product.style.opacity=cut<1?cut:'';
 const q=phase<0||flat?phase:Math.max(0,phase-3);
 const ob=Math.min(pathEnd()-1,Math.max(0,Math.round(phase)))+(flat&&phase>=.5?3:0);
 if(phase<=-.99){resetPour();product.style.visibility='';return false}
 if(phase>pathEnd()+.04){product.style.visibility='hidden';resetPour();return true}
 product.style.visibility='';
 if(dots[ob]&&!dots[ob].matches('[aria-current=true]')){
   dots.forEach((b,j)=>b.setAttribute('aria-current',j===ob));
   const end=$('[data-step="1"]');end.setAttribute('aria-label',ob===dots.length-1?'К вопросам':'Следующая сцена');end.classList.toggle('toFaq',ob===dots.length-1);
 }
 const a=clamp(q/finaleIndex)*finaleIndex, lo=Math.min(finaleIndex-1,Math.floor(a)),step=ramp(a-lo,.075,.925);
 const n=Math.min(finaleIndex,Math.round(a)), dist=a-n;
 if(sceneIndex!==n){
   sceneIndex=n;
   films.forEach((f,j)=>{f.inert=j!==n;f.setAttribute('aria-hidden',j!==n)});
   fog.forEach((img,j)=>img.src=library[propSets[n][j]].src);
 }
 const dir=n%2===0?1:-1;
 const come=ramp(q,-.85,-.03);
 const fade=(1-ramp(Math.abs(dist),.11,.45))*(n===0&&!flat?1-ramp(phase,.12,.58):1);
 films[0].inert=flat?n!==0:phase>.42;
 films.forEach((f,j)=>{
   const on=j===n;f.style.visibility=on?'visible':'hidden';if(!on)return;
   f.style.opacity=fade;
   f.style.transform=still?'none':'translate3d('+dir*dist*31+'%,'+((1-come)*19-dist*6)+'%,0) scale('+(1-.16*Math.abs(dist))+')';
 });
 skies.forEach((s,j)=>{s.style.opacity=j===lo?1:j===lo+1?step:0});
 const finale=ramp(a,finaleIndex-.46,finaleIndex);
 partners.forEach((img,j)=>{
   const d=[-2.5,2.5,-1.5,1.5,.5][j];
   const offset=small?39:45;
   img.style.transform='translate3d('+(offset*finale*d)+'%,'+((1-finale)*38+Math.sin(1.34*t+d)*1.6+d*d*1.35)+'%,0) rotate('+(d*finale*6+1.6*Math.sin(t))+'deg)';
 });
 fog.forEach((img,j)=>{
   let [px,py,w,angle]=layouts[n][j];
   if(small){px=[15,87,3,95][j];py=[20,39,45,65][j];w*=1.28}
   const d=(j%2?1:-1);
   const pxl=Math.min(width,sceneH*1.53)*w/100;
   img.style.width=pxl+'px';
   img.style.opacity=fade;
   img.style.transform='translate3d('+(width*px/100-pxl/2+mx*13*d+dist*d*width*.34)+'px,'+(sceneH*py/100-pxl/2+my*17+Math.sin(t*1.3+j)*10-dist*sceneH*.3)+'px,0) rotate('+(angle+dist*92+Math.sin(t+j)*8)+'deg)';
 });
 $('.cinema .fizz').style.transform='translate3d('+mx*22+'px,'+(-dist*140+12*Math.sin(t))+'px,0)';
 if(q>finaleIndex+1.04)return true;
 const u=Math.min(width*.67,sceneH*1.02),s=Math.min(width*1.14,sceneH*.51);
 const frames=small?[
    [.5,.265,s,-.21,.04],[.5,.265,s,.21,-.055],[.5,.265,s,-.19,.04],[.5,.265,s,.18,-.045],[.5,.265,s,-.21,.04],[.5,.265,s,.21,-.055],[.5,.265,s,-.19,.04],
    [.413,.43,Math.min(width*.51,sceneH*.52),.06,.085]
 ]:[
    [.741,.545,Math.min(width*.91,sceneH*1.41),-.34,-.065],
    [.293,.48,u,.205,.032],[.716,.48,u,-.22,-.07],[.298,.48,u,.22,.025],
    [.71,.48,u,-.20,.045],[.29,.48,u,.205,.03],[.71,.48,u,-.22,.025],
    [.5-.225*Math.min(.355,sceneH*.60/width),.45,Math.min(width*.38,sceneH*.66),.047,.045]
 ];
 const rest=mixPose(frames[lo],frames[lo+1],step);
 const pourPose=thePour(shot,rest,t,still);
 const [cx,yy,sz,lean,tilt]=pourPose.pose;
 const join=ramp(q,small?-.47:-.91,-.055);
 const free=1-ramp(shot,.76,1.28)*(1-ramp(shot,2.7,3.12));
 const x=lerp(detailX,cx*width,join)+mx*size*.012*free;
 const cy=lerp(detailY-scroll,(yy+Math.max(0,-phase))*sceneH,join)+Math.sin(t*1.42)*sz*.006*free;
 const scale=lerp(detailSize,sz,join)/size;
 const angle=spin+free*(mx*.24+.044*Math.sin(t*.72))+(still?0:pi*2*(join+lo+step));
 const roll=lerp(.115,lean,join)+free*(-.05*mx+.012*Math.sin(t*.91));
 const pitch=lerp(.105,tilt,join)+free*(.096*my+.021*Math.sin(t*.76));
 const mouth=showJar({x,cy,scale,angle,roll,pitch,open:pourPose.open,fly:pourPose.fly,drain:pourPose.drain,t,i:n===0?current:n===finaleIndex?0:n-1,dark:1-join*.87});
 if(pourPose.active&&!html.classList.contains("flat")){
   const lip=mouth||[.5-.365*Math.sin(roll)-.108*Math.cos(roll),.5-.365*Math.cos(roll)+.108*Math.sin(roll)];
   pourFrame(shot,t,x+(lip[0]-.5)*scale*size,cy+(lip[1]-.5)*scale*size,pourPose)
 }
 return true
}
function hydrate(){
 $$('[data-photo]').forEach(img=>img.src=library[+img.dataset.photo].src);
 $$('[data-bottle]').forEach(img=>img.src=bottles[+img.dataset.bottle]);
}

const liquidCanvas=$('#pouring'),popWords=$$('.soundWords div');
let drawingPour=false;
const palettes=[['#2b0306','#600f08','#bd3d0c','#fca339','#ffdb95','#ffe7c2'],['#9b3202','#ec6803','#ffad07','#ffca28','#ffe688','#fff5d5'],['#3c5a19','#86a924','#bbd747','#daed82','#f3ffac','#fffde4']];
function resetPour(){
 if(!drawingPour)return;liquidCanvas.style.display='none';drawingPour=false;
 popWords.forEach(el=>el.style.opacity=0)
}
// Sum circular segments of the inner wall below a horizontal free surface.
function volumeAt(angle,level){
 const sn=Math.sin(angle),cs=Math.cos(angle);
 let v=0;
 for(let i=0;i<80;i++){
   const y=-1.83+3.874*(i+.5)/80;
   const r=.919-.235*ramp(y,1.4,1.78);
   const u=(level-y*cs)/(r*Math.max(sn,1e-6));
   if(u>=1)v+=Math.PI*r*r;
   else if(u>-1)v+=r*r*(Math.acos(-u)+u*Math.sqrt(1-u*u));
 }
 return v;
}
const rimY=a=>2.044*Math.cos(a)-.69*Math.sin(a);
const pourAngle=1.79;
function planeAt(angle,volume){
 let lo=-2.4,hi=2.4;
 for(let j=0;j<14;j++){
   const m=(lo+hi)*.5;
   if(volumeAt(angle,m)<volume)lo=m;else hi=m;
 }
 return (lo+hi)*.5;
}
// Precompute at load time. Tilt follows discharged volume, then the small
// residue settles back into the base as the jar returns to vertical.
function buildLevels(){
 const full=volumeAt(0,1.69),residue=volumeAt(pourAngle,rimY(pourAngle));
 const curve=[],settle=[];
 for(let j=0;j<=96;j++){
   const a=j*pourAngle/96;
   const head=.127*ramp(a,.42,.78)*(1-ramp(a,1.55,pourAngle));
   const h=rimY(a)+head;
   const fraction=clamp((full-volumeAt(a,h))/(full-residue));
   curve.push([a,fraction>0?h:planeAt(a,full),fraction]);
   settle.push(planeAt(a,residue));
 }
 return {curve,settle}
}
const glassSize=()=>Math.min(sceneH*.436,width*(small?.80:.323));
const glassX=()=>width*(small?.308:.542);
const glassTop=()=>sceneH*(small?.862:.876)-glassSize();
let levels,shotTime=0,lastPhase=0,rewindAt=null;
// When the finger stops, finish the active pour without moving the document.
// Explicit pause, scrubbing back, and reduced motion take priority.
function advancePour(q,dt,manual){
 const back=q<lastPhase-.0001;
 if(manual||play||playHead||q<.82||q>=3||Math.abs(q-lastPhase)>1){
   shotTime=q;rewindAt=null;
 }else{
   // A backward gesture scrubs from the pose that is actually on screen.
   // Do not restart or reverse for a one-pixel bounce after a completed pour.
   if(back&&!rewindAt&&shotTime>lastPhase+.001)rewindAt=[lastPhase,shotTime];
   if(rewindAt){
     const [start,pose]=rewindAt;
     if(q>start+.012||q<=.82)rewindAt=null;
     else shotTime=q+(pose-start)*clamp((q-.82)/Math.max(.001,start-.82));
   }
   if(!rewindAt)shotTime=q>=1.32&&!back?Math.min(3,Math.max(q,shotTime+dt*.435)):q;
 }
 lastPhase=q;
 return shotTime
}
function warmGlass(){
 if(html.classList.contains('flat'))return;
 levels=buildLevels();
 try{
   pourRender=setupPour();
   pourRender({sz:glassSize(),srcX:.17,srcY:-.32,t:0,q:1,fill:0})
 }catch(e){html.classList.add('flat');measureTrack()}
}
function thePour(q,rest,t,still){
 if(html.classList.contains('flat')||!levels)return {active:false,pose:rest,open:0,fly:0,drain:0};
 const compact=small;
 const p0=compact?[.50,.40,Math.min(width*1.14,sceneH*.73),.10,.055]:[.705,.495,Math.min(width*.60,sceneH*.98),.085,.06];
 const tip=ramp(q,.97,1.34),leave=ramp(q,2.50,3.015);
 const pourSize=compact?Math.min(width*.676,sceneH*.516):Math.min(width*.48,sceneH*.635);
 const f=clamp((q-1.33)/1.17);
 const target=smooth(f);
 const {curve,settle}=levels;
 let i=1;
 while(i<96&&curve[i][2]<target)i++;
 const u=(target-curve[i-1][2])/Math.max(1e-6,curve[i][2]-curve[i-1][2]);
 // Ease into and out of the spill to keep the angular speed finite at the ends.
 const tiltIndex=lerp(22,lerp(i-1,i,u),ramp(f,0,.18));
 const pos=lerp(.10*96/pourAngle,lerp(tiltIndex,96,ramp(f,.81,1)),tip);
 const k=Math.min(95,Math.floor(pos));
 let [angle,level,heightInGlass]=mixPose(curve[k],curve[k+1],pos-k);
 const sz=glassSize();
 // Same perspective projection as the jar at full cap lift. Use the exact
 // projected lip from the rendered mesh for the shader source each frame.
 const reach=2.044*Math.sin(angle)+.69*Math.cos(angle);
 const anchorX=glassX()+sz*.176;
 const anchorY=glassTop()-sz*(.242+.078*ramp(angle,.6,1.56))-Math.max(0,sceneH*.436-sz)*.55;
 const pour=[(anchorX+reach*.1716*pourSize)/width,(anchorY+rimY(angle)*.1716*pourSize)/sceneH,pourSize,angle,0];
 const restAfter=compact?[.739,.338,Math.min(width*.81,sceneH*.56),-.19,.06]:[.79,.48,Math.min(width*.42,sceneH*.87),-.12,.06];
 const uncapped=ramp(q,.55,.98);
 const fly=ramp(q,1,1.34);
 const base=mixPose(rest,p0,ramp(q,.02,.78));
 const pose=mixPose(mixPose(base,pour,tip),restAfter,leave);
 if(leave>0){
   const r=Math.min(96,Math.abs(pose[3])*96/pourAngle),j=Math.min(95,Math.floor(r));
   level=lerp(settle[j],settle[j+1],r-j);
 }
 const end=ramp(q,3.03,3.87);
 const active=q>1.03&&q<3.53;
 if(!active)resetPour();
 const opened=q<3.43?uncapped:0;
 if(q>.1&&q<3.5){
   popWords.forEach((el,j)=>{
     let alpha=j===0?ramp(q,.42,.8)*(1-ramp(q,1.17,1.58)):j===1?ramp(q,1.33,1.8)*(1-ramp(q,2.3,2.68)):ramp(q,2.45,2.87)*(1-ramp(q,3.10,3.43));
     el.style.opacity=alpha;el.style.transform='scale('+(.69+.31*alpha)+') rotate('+(-6*(1-alpha)-2.5+Math.sin(t*1.7)*1.3)+'deg)';
   });
 }else popWords.forEach(el=>el.style.opacity=0);
 return {active,pose:mixPose(pose,rest,end),open:opened,fly:q<3.43?fly:0,drain:q<3.43?(1.69-level)/3.27:0,heightInGlass,tip,leave}
}
let pourRender;
const pourShader=`
varying vec2 uv0;
uniform sampler2D soda, glass, chip, cube;
uniform vec2 span,source;
uniform float time, fill, flow, lead, tail, kind;
float sat(float v){return clamp(v,0.,1.);}
float sq(float a){return a*a;}
float hash(vec2 p){vec3 u=fract(vec3(p.xyx)*.1031);u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);}
float fb(vec2 p){
 vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+vec2(1.)),f.x),f.y);
}
vec3 tone(vec3 col){
 if(kind<.5)return col*vec3(.86,.64,.65);
 float v=dot(col,vec3(.49,.39,.12));
 if(kind<1.5)return vec3(1.45,.52,.06)*sqrt(v)+col.g*.6;
 if(kind>4.5)return vec3(1.16,.33,.51)*sqrt(v)+col.g*.56;
 if(kind>3.5)return vec3(1.45,.89,.06)*sqrt(v)+col.g*.55;
 if(kind>2.5)return vec3(.56,.08,.79)*sqrt(v)+col.g*.6;
 return vec3(.73,.97,.20)*sqrt(v)+col.g*.57+vec3(.017,.12,.07);
}
float bubbles(vec2 p,float freq){
 vec2 v=p*freq;
 vec2 id=floor(v);
 float r=hash(id);
 vec2 d=fract(v)-.5+.29*vec2(cos(37.*r),sin(r*42.));
 float rad=.035+.155*pow(r,4.);
 return (1.-smoothstep(rad-.055,rad+.02,length(d)))*(.52+.48*sat(d.y/rad));
}
vec4 ice(sampler2D pic, vec2 p,float turn,float size){
 float c=cos(turn),s=sin(turn);
 vec2 tex=.5+mat2(c,s,-s,c)*p/size;
 if(any(greaterThan(abs(tex-.5),vec2(.5))))return vec4(0.);
 return texture2D(pic,tex);
}
void main(){
 // Coordinate space measured in glass heights, down is positive.
 vec2 p=vec2((uv0.x-.5)*span.x,(1.-uv0.y)*span.y-1.42);
 float x=p.x,y=p.y, a=abs(x);
 if(a>.33||y>1.1||(y<0.&&(flow<=0.||y<source.y-.02||x<-.07||x>source.x+.066))){gl_FragColor=vec4(0.);return;}
 float h=.866-fill*.707;
 float ripple=.003*sin(x*74.-time*6.)+.002*sin(x*109.+time*4.)+.003*(fb(vec2(x*98.,time*3.))-.5);
 float curve=sqrt(max(0.,1.-sq(x/.22)));
 float impact=exp(-sq(x/.062));
 float top=h+.018*curve+ripple*(flow+.35)-(.013+.019*sin(x*24.-time*5.))*impact*flow;
 float radius=.238-.047*y;
 float edge=radius-a;
 float bottom=.853+.029*curve;
 vec3 col=vec3(.05,.074,.114);
 float alpha=.69*exp(-sq((y-.968)/.041))*exp(-sq(x/.246));
 vec2 gUV=vec2(.5+x/.644,y);
 vec4 g=vec4(0.);
 if(abs(x)<.281&&y>=.0&&y<1.){
    g=texture2D(glass,gUV);
    g.a*=(1.-smoothstep(.249-y*.041,.256-y*.040,a))*smoothstep(.002,.007,y)*(1.-smoothstep(.99,.996,y));
 }
 bool inside=edge>0.&&y>.035&&y<bottom;
 if(inside){
   col=vec3(.17,.254,.32)+.33*vec3(.5,.7,1.)*pow(a/radius,4.);
   alpha=.67;
   // Ice rests on the base, then floats, constrained by the meniscus.
   float base=min(.752,h+.112), bob=sin(time*2.35)*.007*flow;
   vec4 c1=ice(cube,p-vec2(-.085,base+bob),.47+.4*fill,.256);
   vec4 c2=ice(chip,p-vec2(.092,min(.70,h+.061)-bob),-1.31-fill*.21,.245);
   vec4 c3=ice(cube,p-vec2(-.041+fill*.038,min(.543,h+.027)+bob),.08+fill*.56,.23);
   float vis=.70;
   col=mix(col,c1.rgb,vis*c1.a);col=mix(col,c2.rgb,vis*c2.a);col=mix(col,c3.rgb,vis*c3.a);
   alpha=max(alpha,.95*max(c1.a,max(c2.a,c3.a)));
   if(y>top&&fill>.0001){
     float d=y-top;
     float u=.5+x/(radius*2.04);
     vec2 st=vec2(u,.115+(y-.15)*.987);
     st.y-=min(.21,(1.-fill)*.24);
     st.y=max(.145,st.y);
     st.x+=.004*sin(66.*y+4.*time)*flow;
     st+=.025*flow*exp(-d*10.)*vec2(fb(p*26.-time*2.)-.5,fb(p*34.+time*3.)-.5);
     vec3 drink=tone(texture2D(soda,st).rgb);
     float beerLine=.014+.023*flow+.004*fb(70.*p);
     float t=d/beerLine;
     vec2 head=vec2(.12+.73*u+.022*flow*sin(56.*p.y-time*4.),.023+.085*t);
     vec3 foam=tone(texture2D(soda,head).rgb)*1.24+.15;
     float rising=bubbles(vec2(x,y+time*.093),46.)+.8*bubbles(vec2(x,y+time*.166),87.);
     drink+=vec3(.65,.46,.21)*rising;
     drink+=.22*flow*vec3(1.,.51,.1)*exp(-d*12.)*exp(-sq(x/.089));
     col=mix(foam,drink,smoothstep(.72,1.3,t));
     col*=1.-.44*pow(a/radius,9.);
     alpha=1.;
   }
 }
 float centre=-.008+.009*sin(time*4.);
 if(flow>0.&&abs(x)<.165&&y>h-.149&&y<h+.02){
    for(int k=0;k<23;k++){
       float j=float(k);
       float r=hash(vec2(j,7.)),v=fract(time*(1.63+r)+j*.372);
       float cy=h-flow*(.16+.31*r)*v*(1.-v);
       float cx=centre+(v*.15+.018)*sin(j*3.47);
       float ds=length((p-vec2(cx,cy))*vec2(1.,.72+v*.54));
       float m=(1.-smoothstep(.002*r,.002*r+.004,ds))*flow;
       col=mix(col,tone(vec3(.87,.41,.13))+.55*smoothstep(.001,.0035,ds),m);alpha=max(alpha,m);
    }
 }
 if(flow>0.&&y>=source.y-.01&&y<=top+.012){
   float dy=y-source.y;
   float len=max(.018,h-source.y);
   // Ballistic trajectory. Gravity increases vertical speed and narrows the jet.
   float tv=sat(dy/len),v=(sqrt(.025+tv)-.158114)/.85435;
   float z=clamp(v,0.,1.);
   float run=time*2.94;
   float axis=mix(source.x+.014,centre,z);
   float bend=fb(vec2(z*13.-run*2.,1.))-.5;
   axis+=.005*bend*sin(z*3.14159);
   float rad=(.041-.020*sqrt(z))*sqrt(flow)*(.91+.25*fb(vec2(z*16.-run*4.,1.8))+.09*sin(z*37.-run*7.));
   rad*=mix(.55,1.,smoothstep(-.01,.014,dy));
   float dist=(x-axis)/rad;
   if(abs(dist)<1.02&&z<=lead&&z>=tail){
     vec2 f=vec2(dist*1.35,z*7.-run*3.);
     float n1=fb(f),n2=fb(2.71*f),n3=fb(f*7.1);
     float nx=clamp(dist+(n1-.5)*.51+(n2-.5)*.26+(n3-.5)*.11,-1.,1.);
     float depth=sqrt(max(0.,1.-nx*nx));
     float glint=exp(-sq((nx+.64)/.095))+.62*exp(-sq((nx-.91)/.07))+.39*exp(-sq((nx-.21)/.051));
     float transmission=pow(1.-depth*.91,1.35);
     vec3 liquid=tone(texture2D(soda,vec2(.13+.22*nx+.32*n1,.46+.11*n2+.04*n3)).rgb);
     vec3 jet=liquid*.53+tone(vec3(.77,.24,.046))*(.29+1.47*transmission);
     jet+=vec3(1.,.96,.87)*glint*(.27+.79*n2)+vec3(.56,.38,.19)*bubbles(vec2(nx*3.,z*23.-run*7.),4.);
     jet+=pow(abs(dist),12.)*vec3(.61,.46,.26);
     float op=smoothstep(-.01,.004,dy)*(1.-smoothstep(.88,1.02,abs(dist)))*(1.-smoothstep(top-.009,top+.011,y));
     col=mix(col,jet,op);alpha=max(alpha,op);
   }
 }
 if(flow>0.&&tail==0.&&lead>=1.&&y>source.y-.019&&y<h&&abs(x-source.x)<.22){
    for(int j=0;j<7;j++){
      float r=hash(vec2(17.,float(j))),v=fract(float(j)*.173+time*(1.4+r));
      float u=v*v;vec2 dp=p-vec2(source.x-(.135+.063*r)*v,source.y+u*(h-source.y));
      float d=length(dp*vec2(1.,.56));
      float m=flow*(1.-smoothstep(.007*r,.007*r+.003,d))*smoothstep(.0,.28,v);
      col=mix(col,tone(vec3(1.,.39,.14))+.5*smoothstep(.002,.006,d),m);alpha=max(alpha,m);
    }
 }
 if(tail>.65&&tail<1.){
    float dropT=(tail-.65)/.35;
    vec2 dist=p-source-vec2(-.136*dropT,(top-source.y)*dropT*dropT);
    float mask=1.-smoothstep(.009,.015,length(dist*vec2(1.,.72)));
    col=mix(col,tone(vec3(.86,.27,.12))+.17,mask);alpha=max(alpha,mask);
 }
 if(g.a>.003){
   // Retain refracted detail in the thick base, side walls, and front rim.
   float rim=smoothstep(.0,.018,y-.036);
   float rimTop=1.-smoothstep(.057,.071,y);
   float wall=smoothstep(-.032,.006,a-radius);
   float foot=smoothstep(.865,.923,y);
   float contrast=sat(3.*(g.b-.63));
   float pure=max(max(wall,foot),rimTop*(y<.036&&inside?.24:1.));
   float power=mix(y>top?.1:.37,1.,pure);
   if(y<.038&&flow>0.&&abs(x)<.19)power*=.09;
   col=mix(col,g.rgb,g.a*power);
   col+=g.a*(1.-pure)*contrast*contrast*vec3(.12,.145,.16);
   alpha=max(alpha,g.a*(inside?1.:.96));
 }
 gl_FragColor=vec4(col*alpha,alpha);
}`;
function setupPour(){
 const renderer=new THREE.WebGLRenderer({canvas:liquidCanvas,alpha:true,antialias:false,powerPreference:'low-power'});
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,3);
 camera.position.z=1;
 const uniforms={};
 for(let name of ['time','fill','kind','flow','lead','tail'])uniforms[name]={value:0};
 for(let name of ['span','source'])uniforms[name]={value:new THREE.Vector2()};
 for(const [name,n] of [['soda',13],['glass',12],['chip',6],['cube',7]]){
   const image=library[n],tex=new THREE.Texture(image);tex.flipY=false;
   if(image.naturalWidth)tex.needsUpdate=true;else image.addEventListener('load',()=>{tex.needsUpdate=true;requestDraw()},{once:true});
   uniforms[name]={value:tex}
 }
 const mat=new THREE.ShaderMaterial({vertexShader:'varying vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }',fragmentShader:pourShader,uniforms});
 scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat));
 let prevSize=0;
 return function({sz,srcX,srcY,t,q,fill}){
   const s=Math.ceil(Math.min(small?620:910,sz*Math.min(small?1.55:2.0,Math.max(1.5,devicePixelRatio))));
   if(s!==prevSize){renderer.setSize(Math.ceil(s*1.52),Math.ceil(s*2.55),false);prevSize=s}
   uniforms.span.value.set(1.52,2.55);uniforms.source.value.set(srcX,srcY);
   uniforms.fill.value=fill;uniforms.time.value=t;uniforms.kind.value=current;
   uniforms.flow.value=ramp(q,1.33,1.55)*(1-ramp(q,2.34,2.50));
   uniforms.lead.value=ramp(q,1.33,1.42);uniforms.tail.value=ramp(q,2.415,2.50);
   renderer.render(scene,camera)
 }
}
function pourFrame(q,t,mouthX,mouthY,params){
 const cv=liquidCanvas;
 const sz=glassSize(),dx=glassX();
 const out=ramp(q,3.015,3.48),intro=ramp(q,1.045,1.322);
 const y0=glassTop()+sceneH*(1-intro+out)*.54;
 const fill=params.heightInGlass*ramp(q,1.42,1.515);
 if(!drawingPour){cv.style.display='block';drawingPour=true}
 cv.style.width=sz*1.52+'px';cv.style.height=sz*2.55+'px';
 cv.style.transform='translate3d('+(dx-.76*sz)+'px,'+(y0-1.42*sz)+'px,0)';cv.style.opacity=intro*(1-out);
 pourRender({sz,srcX:(mouthX-dx)/sz,srcY:(mouthY-y0)/sz,t,q,fill})
}

const insideTabs=$$('.chapter'),insideArt=$$('.air img');
const arrow='<svg class="icon"><use href="#arr"/></svg>';
let panels=[],insideColor=0,expanded=false,flip=false,cap=0,noteIndex=0,animStart=0,portions=1,answer=[];
const serves=flavors.map(f=>f.recipe);
function useColor(i,animate=true){
 if(animate&&i!==insideColor&&!reduced.matches){animStart=performance.now();fx('swish')}
 html.dataset.flavor=insideColor=current=i;
 $('meta[name=theme-color]').content=flavors[i].theme;
 requestDraw()
}
function renderRecipe(){
 let id=Math.max(0,slugs.indexOf(location.hash.slice(1)));useColor(id);
 const r=serves[id];
 $$('[data-recipe]').forEach((a,i)=>a.setAttribute('aria-current',i===id));
 insideArt.forEach((img,j)=>img.src=library[flavors[id].recipeArt[j]].src);
 $('#recipe').innerHTML='<h2>'+r.title+'</h2><div class="portions">Порции <button aria-label="Убрать порцию" id="less">−</button><output></output><button aria-label="Добавить порцию" id="more">+</button></div><div class="ingredients"></div><ol>'+r.steps.map(t=>'<li>'+t+'</li>').join('')+'</ol><a class="textLink" href="'+linkTo(slugs[id])+'">О вкусе '+arrow+'</a>';
 function update(n){
   portions=Math.min(8,Math.max(1,n));
   $('output').textContent=portions;
   $('#less').disabled=portions<=1;$('#more').disabled=portions>=8;
   $('.ingredients').innerHTML=r.ingredients.map(([name,amount,unit])=>'<p><span>'+name+'</span><b>'+amount*portions+' '+unit+'</b></p>').join('')
 }
 update(portions);
 $('#more').onclick=()=>update(portions+1);$('#less').onclick=()=>update(portions-1);
 measure()
}
const questions=[
 ['Какой вкус ближе?',['Терпкий ягодный','Мягкий сладкий','Кислый и свежий']],
 ['Что добавим в стакан?',['Ягоды','Шарик пломбира','Лёд и лайм']],
 ['Что хочется поймать в послевкусии?',['Карамель','Ваниль','Мяту','Лесные ягоды','Маракуйю','Аромат розы']]
];
function suggest(picks){
 const points=flavors.map(()=>0);
 const sets=[[[0,3],[1,5],[2,4]],[[0,3,5],[1,4],[2,4]]];
 picks.forEach((v,n)=>{
  if(n<2)for(let k of sets[n][v])points[k]+=n===0?3:2;
  else points[v]+=4;
 });
 const top=Math.max(...points);
 return picks.length===3&&points[picks[2]]===top?picks[2]:points.indexOf(top)
}
function renderQuestion(){
 const n=answer.length,panel=$('#questions');
 const selected=suggest(answer);panel.classList.toggle('lastQuestion',n===2);
 if(n<3){
  useColor(selected);
  panel.innerHTML='<div class="qcount">Вопрос '+(n+1)+' из 3</div><h2 tabindex="-1">'+questions[n][0]+'</h2>'+questions[n][1].map((s,i)=>'<button data-answer="'+i+'">'+s+arrow+'</button>').join('')+(n?'<button class="back">Назад</button>':'');
  $$('[data-answer]').forEach(btn=>btn.onclick=()=>{answer.push(+btn.dataset.answer);fx('click');renderQuestion()});
  if(n)$('.back').onclick=()=>{answer.pop();renderQuestion()}
 }else{
   useColor(selected);
   const f=flavors[selected];panel.innerHTML='<div class="qcount">Ваш вкус</div><h2 tabindex="-1">'+f.en+'</h2><p>'+f.note+'</p><a class="primary" href="'+linkTo(slugs[selected])+'">Открыть вкус '+arrow+'</a><button class="back">Пройти ещё раз</button>';
   $('.back').onclick=()=>{answer=[];renderQuestion()}
 }
 insideArt.forEach((img,j)=>img.src=library[flavors[selected].recipeArt[j]].src);
 if(!reduced.matches)panel.animate([{opacity:.1,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'});
 measure();if(n)$('#questions h2').focus({preventScroll:true})
}
function initInside(){
 useColor(Math.max(0,slugs.indexOf(slug)),false);
 if(slug==='recipes'){renderRecipe();window.addEventListener('hashchange',()=>{if(slugs.includes(location.hash.slice(1))||!location.hash)renderRecipe()})}
 if(slug==='match'){
   const a=$('.actions .finder');a.textContent='К коллекции';a.href=linkTo('index');renderQuestion()
 }
 if(slug==='design'){
   $('#part0').onclick=()=>{expanded=!expanded;$('#part0').innerHTML=(expanded?'Закрыть крышку':'Открыть крышку')+' '+arrow;fx(expanded?'open':'click');requestDraw()};
   $('#part1').onclick=()=>{flip=!flip;$('#part1').innerHTML=(flip?'Вернуть этикетку':'Показать оборот')+' '+arrow;rotate(pi)};
   $('#part2').onclick=()=>rotate();
 }
 $$('.note').forEach((n,j)=>n.onclick=()=>{
  noteIndex=j;$$('.note').forEach((b,k)=>b.setAttribute('aria-pressed',j===k));rotate(2*pi);fx('click');measure()
 });
}
function measureInside(){
 panels=insideTabs.map(el=>[el.offsetTop,el.offsetHeight]);
}
function drawInside(scroll,t,still,enter){
 const profile=slugs.includes(slug),design=slug==='design';
 let p=0,sz=Math.min(width*.60,height*.85),x=.713,y=.51,z=-.21,pitch=.06,opening=0;
 const stageH=panels[0][1];
 for(let j=1;j<panels.length;j++)p+=ramp(scroll,panels[j-1][0],panels[j][0]);
 const idx=Math.min(Math.floor(p),Math.max(0,panels.length-2)),delta=p-idx;
 const mobileJar=Math.min(width*1.04,height*.51,465);
 let cy=stageH*.53;
 if(design||profile){
    let frames;
    if(small){
      frames=[[.5,102+mobileJar*.41,mobileJar,-.25],[.5,mobileJar*.47,mobileJar,.18],[.5,mobileJar*.47,mobileJar,-.12]];
    }else if(design){
      frames=[[.723,panels[0][1]*.792,Math.min(width*.94,height*1.36),-.18],[.73,panels[1][1]*.498,Math.min(width*.88,height*1.28),.13],[.716,panels[2][1]*.196,Math.min(width*.89,height*1.43),-.17]]
    }else{
      frames=[[.719,panels[0][1]*.53,Math.min(width*.66,height*.89),-.225],[.274,panels[1][1]*.5,Math.min(width*.60,height*.86),.18],[.704,panels[2][1]*.55,Math.min(width*.63,height*.88),-.18]]
    }
    const f=mixPose(frames[idx],frames[idx+1],delta);
    x=f[0];sz=f[2];z=f[3];cy=f[1]+(small?lerp(panels[idx][0],panels[idx+1][0],delta):Math.min(scroll,panels.at(-1)[0]));
    if(design){
      cap=still?Number(expanded):lerp(cap,Number(expanded),.095);
      opening=cap*(1-ramp(p,.12,.87));
    }else opening=ramp(p,1.56,2);
 }else if(small){
   x=.5;sz=mobileJar*.91;cy=98+mobileJar*.38;
 }
 const warp=still?1:clamp((performance.now()-animStart)/900);
 const drift=Math.sin(t*1.26)*7;
 const angle=spin+mx*.24+.05*Math.sin(t*.92)+(still?0:pi*2*p)-(1-enter)*2.65-(1-ease(warp))*2*pi;
 const roll=z+Math.sin(.85*t)*.018-mx*.074-.28*(1-enter)-Math.sin(warp*pi)*.17;
 const scale=sz/size*(.65+.35*enter)*(1-.12*Math.sin(warp*pi));
 showJar({x:width*x+mx*size*.012,cy:cy+drift+(1-enter)*height*.3,scale,roll,pitch:pitch+my*.15+.04*Math.sin(t),open:opening,t,angle,i:insideColor,dark:design?.1:.6});
 insideArt.forEach((img,j)=>{
   img.style.transform='translate3d('+(-mx*33+j*3)+'px,'+(-my*22+Math.sin(t*1.1+j*2)*9+scroll*.14)+'px,0) rotate('+(Math.sin(t+j)*8+j*32+scroll*.08)+'deg)'
 });
 const film=$('.insideBack');film.style.transform='translateY('+Math.min(scroll,panels.at(-1)[0])+'px)';
}

const modal=$('#overlay'),panel=$('#panel');
const launchers=$$('#choose,#menu,.allFlavors');
const navItems=[['index','Главная'],['recipes','Рецепты'],['design','О банке'],['match','Подобрать вкус'],['#contacts','Контакты']];
const showLinks=navItems.map(([s,title])=>'<a href="'+(s.startsWith('#')?s:linkTo(s))+'">'+title+'</a>').join('');
function openCollection(){
  if(modal.open)return;
  if(play)autoplayScene(true);
  const items=flavors.map((f,i)=>{
    const node=document.createElement('a');
    node.href=linkTo(f.key);node.className='cover cover'+i;
    node.setAttribute('aria-label',f.en+' — '+f.name);
    node.style.setProperty('--pos',i);
    node.style.setProperty('--slant',i%2?'11deg':'-11deg');
    node.innerHTML='<span class="packshot"><img alt="" class="fruitDetail"><img alt="" class="miniBottle"></span><span class="coverTitle">'+f.en.replace(' ',' <br>')+'</span><span class="flavorArrow">'+arrow+'</span>';
    node.querySelector('.miniBottle').src=bottles[i];
    node.querySelector('.fruitDetail').src=library[f.art[0]].src;
    if(f.key===slug)node.setAttribute('aria-current','page');
    return node
  });
  panel.innerHTML='<div class="collectionHeader"><a class="brand" href="'+linkTo('index')+'" aria-label="Evorts — главная"><img class="logo" alt="Evorts"></a><h2 id="modalTitle">Коллекция вкусов</h2></div><div class="flavorList"></div><div class="menuLinks">'+showLinks+'<button class="switchAudio">'+(enabled?'Выключить':'Включить')+' звук</button></div>';
  panel.querySelector('.logo').src=$('header .logo').src;
  $('.flavorList').append(...items);
  $('.switchAudio').onclick=()=>{toggleAudio();$('.switchAudio').textContent=(enabled?'Выключить':'Включить')+' звук'};
  launchers.forEach(b=>b.setAttribute('aria-expanded','true'));
  html.style.overflow='hidden';modal.showModal();modal.scrollTop=0;$('.cross').focus({preventScroll:true});
  fx('click')
}
function setupNav(){
 launchers.forEach(b=>b.onclick=openCollection);
 $('.cross').onclick=()=>modal.close();
 modal.addEventListener('click',e=>{
   const a=e.target.closest('a');if(!a)return;
   if(a.hash==='#contacts'){
      e.preventDefault();modal.close();
      requestAnimationFrame(()=>{$('#contacts').scrollIntoView();history.replaceState(null,'','#contacts')});
   }else modal.close()
 });
 modal.addEventListener('close',()=>{
    launchers.forEach(b=>b.setAttribute('aria-expanded','false'));
    html.style.overflow='';measure()
 });
 let resetStatus;
 $$('.copyEmail').forEach(button=>button.onclick=async()=>{
    let ok=false;
    try{await navigator.clipboard.writeText(button.dataset.copy);ok=true}catch{
      const temp=document.createElement('textarea');temp.value=button.dataset.copy;
      temp.style.cssText='position:fixed;top:0;left:-1000px;opacity:0';document.body.append(temp);temp.select();
      try{ok=document.execCommand('copy')}catch{}temp.remove();button.focus({preventScroll:true})
    }
    const status=$('#copyStatus');
    status.textContent=ok?'Адрес скопирован':'Выделите адрес и скопируйте его';
    button.classList.toggle('copied',ok);
    clearTimeout(resetStatus);resetStatus=setTimeout(()=>{status.textContent='';$$('.copyEmail').forEach(btn=>btn.classList.remove('copied'))},2400);
 });
 const footer=$('#contacts');
 if(location.hash==='#contacts')requestAnimationFrame(()=>{
   if(location.hash==='#contacts')footer.scrollIntoView({behavior:'instant',block:'start'});
 });
 let busy=false;
 function capMotion(){
   busy=false;
   const box=footer.getBoundingClientRect();
   if(box.top<innerHeight&&box.bottom>0){
     const u=reduced.matches?.5:clamp((innerHeight-box.top)/(innerHeight+box.height));
     footer.style.setProperty('--turn',(-37+u*44)+'deg');
     footer.style.setProperty('--drift',((.5-u)*82)+'px');
   }
 }
 function update(){if(!busy){busy=true;requestAnimationFrame(capMotion)}}
 window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);capMotion()
}

hydrate();start();