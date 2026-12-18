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
function beads(density=1){
  const w=Math.round(2048*density),h=Math.round(1440*density),data=new Uint8Array(w*h*4);let seed=42;
  const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
  for(let i=0;i<62_000*density;i++){
    const r= .48+Math.pow(rnd(),7)*density*(i<39000*density?3.7:i<60700*density?8.5:16);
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
// Shared by the jar, the moving jet and the highball.
const sodaShading=`
uniform vec3 liquid;
vec3 sodaBase(float intensity){return vec3(.055,.009,.007)+liquid*intensity;}
`;
const frag=`
varying vec2 vUv; varying vec3 vN,vEye,vPos;
uniform sampler2D decal, water;
uniform float cap, variety, time, drain;
${sodaShading}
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
   col=sodaBase(trans);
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
   vec3 clearGlass=vec3(.135,.044,.033)+vec3(.481,.33,.262)*nv*.54+liquid*(.061+.036*abs(N.y));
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
 const rawY=isHome&&play?playbackScroll(now):Math.max(0,scrollY),still=reduced.matches;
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
 pending=false;if((!still&&!modal.open)||play||turn||change||(!drag&&Math.abs(velocity)>.005))frameId=requestAnimationFrame(draw);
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
 setupNav()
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
let play=false,playHead=0,pausedAt=null,playStart=0;
function parkScene(q){
 followY=trackTop+q*sceneH;
 window.scrollTo({top:followY,behavior:'instant'})
}
// During playback, use the render clock while both layers stay pinned.
// Move the document only at the boundary or on handoff to a gesture.
function playbackScroll(now){
 playHead=clamp((now-playStart)/1000*.45/3)*3;
 if(playHead>=3)autoplayScene(true);
 return trackTop+(play?playHead:3)*sceneH
}
function autoplayScene(stop=false){
 const control=$('.replay');
 if(play||stop){
  if(play)parkScene(playHead);
  play=false;
  if(stop)playHead=0;
  pausedAt=playHead?(performance.now()-begin)/1000:null;
  control.classList.remove('playing');
  control.setAttribute('aria-label',playHead?'Продолжить':'Воспроизвести сцену');
  $('.playText').textContent=playHead?'Продолжить':'Повторить';return
 }
 const from=playHead&&Math.abs(playHead-phase)<.05?playHead:0;
 pausedAt=null;
 playHead=from;
 playStart=performance.now()-from*1000/.45;
 parkScene(from);
 play=true;requestDraw();
 control.classList.add('playing');control.setAttribute('aria-label','Пауза');$('.playText').textContent='Пауза';

}
function measureTrack(){
 trackTop=track.offsetTop;sceneH=$('.cinema').offsetHeight;
 track.style.height=pathEnd()*sceneH+'px';
}
function initTrack(){
 const stop=()=>{
   if(play||pausedAt!==null)autoplayScene(true)
 };
 $('.replay').onclick=()=>autoplayScene();
 glassHandle.addEventListener('pointercancel',stop);
 window.addEventListener('wheel',stop,{passive:true});
 window.addEventListener('touchstart',e=>{if(!e.target.closest('.replay,#turnGlass'))stop()},{passive:true});
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.replay,#turnGlass'))stop()});
 document.addEventListener('keydown',e=>{if(!e.target.closest('.replay,#turnGlass'))stop()});
 function watch(){
   const skip=reduced.matches||html.classList.contains('flat');
   const q=html.classList.contains('flat')?0:2;
   if(skip)parkScene(q);else autoplayScene()
 }
 $('.pourLink').onclick=e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();stop();
   if(location.hash!=='#pour')history.pushState(null,'','#pour');
   watch()
 };
 if(location.hash==='#pour')requestAnimationFrame(watch);

 function go(n){
   if(!reduced.matches&&!html.classList.contains('flat')&&n===2&&shotTime>2.45){
     playHead=1.26;phase=1.26;autoplayScene();return
   }
   window.scrollTo({top:n===-1?height:trackTop+n*sceneH,behavior:reduced.matches?'instant':'smooth'})
 }
 dots.forEach((b,j)=>b.onclick=()=>go(html.classList.contains("flat")&&j>=4?j-3:j));
 $$('[data-step]').forEach(b=>b.onclick=()=>go(Math.min(pathEnd()-1,Math.max(0,Math.round(phase)))+Number(b.dataset.step)));
 document.addEventListener('keydown',e=>{
   if(modal.open||e.altKey||e.ctrlKey||e.metaKey||e.target===grip||e.target===glassHandle||phase<-.3||phase>pathEnd()-.6)return;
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
 const previousPhase=phase;
 phase=(scroll-trackTop)/sceneH;
 if(previousPhase<=.73&&phase>.73&&phase<1.25)fx('open');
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

const glassHandle=$('#turnGlass'),liquidCanvas=$('#pouring'),popWords=$$('.soundWords div');
let drawingPour=false;
function resetPour(){
 if(!drawingPour)return;liquidCanvas.style.display='none';glassHandle.hidden=true;drawingPour=false;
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
   pourRender({sz:glassSize(),srcX:.17,srcY:-.32,t:0,q:1.88,fill:.5})
 }catch(e){console.error('Highball',e);html.classList.add('flat');measureTrack()}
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
function pourFrame(q,t,mouthX,mouthY,params){
 const cv=liquidCanvas;
 const sz=glassSize(),dx=glassX();
 const out=ramp(q,3.015,3.48),intro=ramp(q,1.045,1.322);
 const y0=glassTop()+sceneH*(1-intro+out)*.54;
 const fill=clamp(params.heightInGlass);
 if(!drawingPour){cv.style.display='block';drawingPour=true}
 glassHandle.hidden=intro<.94||out>.08;
 glassHandle.style.width=sz*.58+'px';glassHandle.style.height=sz*1.04+'px';
 glassHandle.style.transform='translate3d('+(dx-.29*sz)+'px,'+(y0-.05*sz)+'px,0)';
 cv.style.width=sz*.86+'px';cv.style.height=sz*2.64+'px';
 cv.style.transform='translate3d('+(dx-.43*sz)+'px,'+(y0-1.55*sz)+'px,0)';cv.style.opacity=intro*(1-out);
 pourRender({sz,srcX:(mouthX-dx)/sz,srcY:(mouthY-y0)/sz,t,q,fill})
}

// The glass gets a separate hit area. Leave vertical touch gestures to the page.
function glassControl(){
 const handle=$('#turnGlass');
 let drag=null,angle=0,target=0,inertia=0,tilt=0,look=0,hover=0,liquidAngle=0,prior=0,suppressClick=false;
 let tapKick=0;
 function nudge(dir){
   target+=dir*.58;inertia=0;tapKick=dir*1.6;requestDraw()
 }
 handle.addEventListener('pointerdown',e=>{
   if(drag||e.button!==0||!e.isPrimary)return;
   suppressClick=false;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,stamp:e.timeStamp,from:target,state:'pending',speed:0};
   handle.setPointerCapture(e.pointerId);inertia=0
 });
 handle.addEventListener('pointermove',e=>{
   if(!drag){
     if(e.pointerType==='mouse'){
       const r=handle.getBoundingClientRect();
       hover=((e.clientX-r.left)/r.width-.5)*.24;
       look=(.5-(e.clientY-r.top)/r.height)*.152
     }
     return
   }
   if(drag.id!==e.pointerId||drag.state==='scroll')return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(drag.state==='pending'){
     if(Math.max(Math.abs(dx),Math.abs(dy))<(e.pointerType==='mouse'?3:9))return;
     suppressClick=true;
     if(e.pointerType!=='mouse'&&Math.abs(dx)<Math.abs(dy)*1.28){drag.state='scroll';return}
     drag.state='turn';hover=0
   }
   const factor=5.1/glassSize();
   target=drag.from+dx*factor;
   look=Math.max(-.10,Math.min(.167,-dy*1.24/glassSize()+Math.abs(dx)*.0011));
   drag.speed=lerp(drag.speed,Math.min(4,Math.max(-4,(e.clientX-drag.last)*factor*1000/Math.max(8,e.timeStamp-drag.stamp))),.44);
   drag.last=e.clientX;drag.stamp=e.timeStamp;requestDraw()
 });
 function end(e){
   if(!drag||e.pointerId!==drag.id)return;
   if(e.type==='pointerup'&&drag.state==='turn'&&e.timeStamp-drag.stamp<85&&!reduced.matches)inertia=drag.speed;
   drag=null;look=hover=0;requestDraw()
 }
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])handle.addEventListener(evt,end);
 handle.addEventListener('pointerleave',()=>{if(!drag)hover=look=0});
 handle.addEventListener('click',e=>{
   if(!suppressClick||e.detail===0)nudge(target>0?-1:1);
   suppressClick=false
 });
 handle.addEventListener('keydown',e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault();e.stopPropagation();nudge(e.key==='ArrowLeft'?-1:1)
   }
 });
 return (q,active)=>{
   const now=performance.now(),dt=Math.max(.001,Math.min(.045,(now-prior)/1000));prior=now;
   if(q<1.13||q>3.43){target=angle=liquidAngle=tilt=look=hover=inertia=tapKick=0}
   const reducedMotion=reduced.matches,old=angle;
   if(!drag&&Math.abs(inertia)>.001){target+=inertia*dt;inertia*=Math.exp(-dt*6.6)}
   const idle=reducedMotion||drag||!active?0:.075*Math.sin(now*.00124);
   angle=lerp(angle,target+hover+idle,reducedMotion?1:1-Math.exp(-dt*(drag?36:12)));
   liquidAngle=lerp(liquidAngle,angle,reducedMotion?1:1-Math.exp(-dt*6.5));
   tilt=lerp(tilt,look,reducedMotion?1:1-Math.exp(-dt*9));
   const kick=tapKick+Math.max(-.48,Math.min(.48,(angle-old)*2.1));tapKick=0;
   return {angle,liquidAngle,tilt,kick,dt}
 }
}

// Crystal highball. Coordinates are in glass heights, +Y up. The jar and
// highball cameras share an exact, projected point at the lower rim.
function setupPour(){
 const T=THREE,V=T.Vector3, scene=new T.Scene(),distance=4.1;
 const view=new T.PerspectiveCamera(2*Math.atan(1.32/distance)*180/Math.PI,.86/2.64,.08,9);
 view.projectionMatrix.elements[9]=1.46/2.64;
 view.projectionMatrixInverse.copy(view.projectionMatrix).invert();
 const renderer=new T.WebGLRenderer({canvas:liquidCanvas,alpha:true,antialias:false,powerPreference:'low-power'});
 const bake={"size":[0.21,0.186,0.203,0.181],"fps":40,"track":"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"};
 const bytes=Uint8Array.from(atob(bake.track),s=>s.charCodeAt(0));
 const track=new Int16Array(bytes.buffer),stride=1+7*bake.size.length;
 const norm=1/32767;
 const textures=[13,6,7,5].map(i=>{
   const im=library[i],map=new T.Texture(im);
   map.flipY=false;
   if(im.naturalWidth)map.needsUpdate=true;
   else im.addEventListener('load',()=>{map.needsUpdate=true;requestDraw()},{once:true});
   return map
 });
 const glassDrops=beads(.625);
 const control=glassControl();
 let impulse=0,velocity=0;
 const U={
   slope:{value:0},swirl:{value:0},
   clock:{value:0},h:{value:.083},head:{value:0},flow:{value:0},hit:{value:0},swash:{value:0},
   liquid:{value:new V()},limeAge:{value:-1},limeCenter:{value:new T.Vector2()},
   drink:{value:textures[0]},frost:{value:textures[1]},condensation:{value:glassDrops}
 };
 const common=`
 uniform float clock,h,head,flow,hit,swash,slope,swirl;
 ${sodaShading}
 uniform float limeAge;
 uniform vec2 limeCenter;
 #define tint sodaBase(.103)
 #define honey sodaBase(.689)
 #define light sodaBase(.962)
 #define foam mix(vec3(1.,.955,.889),min(sodaBase(.91),vec3(1.)),.225)
 uniform sampler2D drink,frost,condensation;
 varying vec3 w,n,p;
 varying vec2 st;
 float sat(float a){return clamp(a,0.,1.);}
 float sq(float a){return a*a;}
 float bell(float a,float m,float d){return exp(-sq((a-m)/d));}
 float hash(vec2 v){vec3 a=fract(vec3(v.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float fb(vec2 v){
    vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
 }
 float strip(float a,float x,float size,float soft){return 1.-smoothstep(size,size+soft,abs(a-x));}
 vec3 studio(vec3 r){
    float a=atan(r.x,r.z)+r.y*.13;
    float b=r.y;
    float f=bell(b,.13,.89);
    float box=strip(a,-1.37,.096,.042)*.68+strip(a,-1.66,.015,.027)*.8+strip(a,1.61,.042,.063)*.83;
    float k=box*f+bell(a,-2.59,.17)*.86+bell(a,2.52,.086)*1.23+bell(a,1.26,.245)*.24;
    k+=bell(b,.84,.12)*.67+bell(b,-.76,.087)*.39+bell(a,-.94,.41)*bell(b,.41,.33)*.27;
    return vec3(1.,.946,.826)*k+vec3(.998,.918,.82)*(bell(a,1.85,.088)*.53+bell(b,.41,.018)*.32);
 }
 float film(vec2 a){return hash(floor(a*vec2(2221.,1849.)))-.5;}
 // Propagating gravity waves and a capillary rise at the wall.
 float wave(vec2 x){
    float d=length(x-vec2(hit,.017)), r=length(x);
    float crest=.016*sin(61.*d-15.*clock)*exp(-5.*d)+.007*cos(32.*x.x-10.*clock+sin(28.*x.y));
    float rad=length(x-limeCenter);
    float splash=.0;
    if(limeAge>=0.)splash=exp(-6.*limeAge)*smoothstep(.0,.042,limeAge)*(.064*bell(rad,.082+.41*limeAge,.047)-.028*cos(48.*rad-25.*limeAge));
    return splash+slope*x.x+swash*crest+flow*(.025*bell(d,.061,.027)-.019*bell(d,0.,.031))+.009*smoothstep(.192+.04*h,.215+.04*h,r);
 }
 float froth(vec2 pos){
   float k=fb(pos*32.+vec2(clock*.47,clock*.63));
   return head*(.53+.21*k+.086*sin(83.*pos.y+clock*4.)+.51*smoothstep(.13,.244,length(pos))+.32*flow*bell(length(pos-vec2(hit,.017)),.064,.061));
 }
 `;
 const vertex=(motion='')=>common+`
 void main(){
   p=position;st=uv;
   n=mat3(modelMatrix)*normal;
   w=(modelMatrix*vec4(position,1.)).xyz;
   ${motion}
   gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
 }`;
 const fragment=body=>common+`
 void main(){
   vec3 N=normalize(n);
   vec3 eye=normalize(cameraPosition-w),R=reflect(-eye,N);
   float nv=abs(dot(N,eye)),edge=pow(1.-sat(nv),3.);
   float grain=film(w.xy);
   ${body}
 }`;
 function part(name,geom,order,frag,options={}){
   const obj=new T.Mesh(geom,new T.ShaderMaterial({
    uniforms:{...U,...options.uniforms},vertexShader:(options.uniforms?.lip?'uniform vec3 lip;uniform float duration,beginJet,endJet;':'')+vertex(options.motion),fragmentShader:fragment(frag),
    transparent:true,depthWrite:!!options.depth,side:options.side??T.FrontSide
   }));
   obj.name=name;obj.renderOrder=order;obj.frustumCulled=false;scene.add(obj);return obj
 }
 // Closed spun wall with fire-polished rim, a thick inset heel and 32 flutes.
 const profile=[[.012,.0001],[.012,.154],[.009,.182],[.004,.185],[.002,.189],[.002,.202],
 [.005,.209],[.009,.215],[.015,.219],[.024,.221],[.036,.221],[.061,.222],[.069,.222],
 [.074,.221],[.077,.222],[.081,.223],[.086,.223,.001],[.114,.225,.005],[.18,.228,.009],
 [.27,.232,.008],[.35,.234,.006],[.396,.236,.001],[.422,.237],[.664,.247],[.941,.258],
 [.984,.26],[.992,.2606],[.996,.26],[.998,.258],[1,.255],[1,.252],[.998,.249],[.995,.2478],
 [.991,.2475],[.985,.248],[.959,.251],[.92,.251],[.64,.24],[.41,.231],[.202,.222],
 [.133,.219],[.113,.217],[.103,.215],[.095,.211],[.089,.203],[.085,.194],[.083,.18],[.083,.0001]];
 const wall=lathe(profile,320,32);
 // The back wall and contents render once. The front crystal bends that
 // image in screen space, including the live jet, ice and foam.
 const inside=new T.WebGLRenderTarget(1,1,{depthBuffer:true,stencilBuffer:false});
 if(renderer.capabilities.isWebGL2)inside.samples=2;
 const frontScene=new T.Scene();
 const pass=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
   uniforms:{behind:{value:inside.texture}},
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:'varying vec2 v;uniform sampler2D behind;void main(){gl_FragColor=texture2D(behind,v);}',
   depthTest:false,depthWrite:false,blending:T.NoBlending
 }));
 pass.frustumCulled=false;frontScene.add(pass);
 const backing=part('Highball · inner and back wall',wall,1,`
    float u=st.x, y=p.y;
    vec3 env=studio(R);
    float band=bell(y,.993,.006)+.6*bell(y,.082,.008);
    float v=dot(env,vec3(.33));
    float dark=bell(u,.05,.055)+bell(u,.92,.059);
    vec3 c=vec3(.115,.032,.014)+vec3(1.,.85,.63)*(band*.73+.26*(1.-nv))+.63*env;
    c+=light*.09*(.7+sin(u*59.));
    gl_FragColor=vec4(c,clamp(.11+.29*v+.19*dark+band*.49+.11*edge,.0,.85));
 `,{side:T.BackSide});
 const logo=surface(1024,552);
 wordmark(logo,508,271,935,'#fff4d7');
 const enamel=new T.CanvasTexture(logo.canvas);enamel.anisotropy=2;
 const optical={behind:{value:inside.texture},resolution:{value:new T.Vector2()},enamel:{value:enamel}};
 const shell=part('Highball · optical wall',lathe(profile.slice(0,35),320,32),13,`
    float y=p.y,u=st.x;
    float foot=1.-smoothstep(.076,.095,y);
    float lip=smoothstep(.982,.996,y);
    float cuts=smoothstep(.079,.126,y)*(1.-smoothstep(.34,.448,y));
    float rib=cos(201.06193*u);
    float wet=smoothstep(.097,.13,y)*(1.-smoothstep(.96,.992,y));
    vec4 D=texture2D(condensation,vec2(u*2.,y*.998));
    float drop=D.a*smoothstep(.009,.26,D.b)*wet;
    vec2 bead=D.rg*2.-1.;
    vec3 radial=normalize(vec3(w.x,0.,w.z));
    float grazing=1.-sat(dot(radial,eye));
    float bend=.009*sin(17.*y+u*7.)+.006*sin(70.*u+y*4.)+.002*grain;
    vec3 surf=normalize(N+vec3(bend+bead.x*drop*.37,bead.y*drop*.41,0.));
    vec3 r=reflect(-eye,surf);
    vec3 env=studio(r);
    float a=atan(r.x,r.z);
    float spec=dot(env,vec3(.31,.47,.22));
    float flank=abs(radial.x);
    float z=dot(N,radial);
    vec2 coord=gl_FragCoord.xy/resolution;
    
    float dx=-.046*radial.x*(.12+grazing)+.035*(surf.x-radial.x)+bend*.18;
    dx+=.009*bead.x*drop;
    float dy=(.004+.009*grazing)*surf.y+.002*bead.y*drop;
    vec4 body=texture2D(behind,coord+vec2(dx,dy));
    vec3 bounce=mix(vec3(.245,.068,.033),light,.31+.18*radial.x);
    float wall=bell(flank,.951,.028)+.41*bell(flank,.885,.019);
    float stripe=bell(flank,.79,.025)+bell(flank,.62,.11)*.25;
    float flags=.35*bell(flank,.847,.046)+.26*bell(flank,.60,.084)+.12*bell(flank,.23,.19);
    float beam=bell(a,-1.37,.062)*.44+bell(a,1.60,.027)*.57;
    vec3 white=vec3(1.,.967,.87);
    vec3 base=mix(vec3(.068,.017,.012),bounce,.36+.25*nv);
    float f=.052+.81*pow(grazing,2.45)+.22*flags+.18*cuts;
    float sparkle=bell(length(bead-vec2(-.31,.46)),.0,.252);
    float rings=bell(y,.995,.0022)+.71*bell(y,.985,.0018)+bell(y,.079,.0026)+.71*bell(y,.012,.0035);
    float cutshine=cuts*(.54*pow(sat(rib),7.)+.51*pow(sat(-rib),10.))*(.31+.57*flank);
    if(foot>.0){
      float band=bell(y,.038,.017);
      float caustic=band*(.29+.71*pow(sin(u*44.+.36),2.));
      base=mix(base,vec3(.063,.031,.024)+bounce*(.59*caustic+.16)+white*(.25*band+.29*caustic+.31*bell(y,.021,.003)+.32*bell(y,.069,.003)),foot);
      f+=foot*.73;
      env*=.65;
    }
    f=clamp(f+.31*wall+.34*lip+.37*drop+.26*rings,.0,.982);
    vec3 highlights=env*(.37+.25*lip+.22*flank)+white*(.45*beam+.43*wall+.072*stripe+.31*cutshine);
    highlights+=white*rings*(.29+.34*pow(cos(u*36.+1.),2.)+.15*spec);
    highlights+=white*drop*(.76*sparkle+.45*bell(bead.y,-.62,.19)+.18*bell(bead.y,.74,.24));
    highlights+=white*.042*grain;
    float total=sat(f+.64*spec+.34*wall+.43*cutshine+.37*rings);
    vec3 c=body.rgb*(1.-total)+base*total+highlights;
    float alpha=body.a*(1.-total)+total;
    // Screen-printed cream enamel follows the actual cylindrical UVs.
    vec2 decalUV=vec2(.5+(u-.5)/.283,.5+(y-.577)/.219);
    if(all(greaterThan(decalUV,vec2(0.)))&&all(lessThan(decalUV,vec2(1.)))&&z>.8){
      vec4 paint=texture2D(enamel,decalUV);
      float density=paint.a*.974;
      vec3 ink=paint.rgb*(.64+.38*nv+.1*grain)+.39*highlights;
      c=mix(c,ink,density);alpha=mix(alpha,1.,density);
    }
    gl_FragColor=vec4(c,alpha);
 `,{uniforms:optical});
 shell.material.fragmentShader='uniform sampler2D behind,enamel;uniform vec2 resolution;\n'+shell.material.fragmentShader;
 shell.material.blending=T.NoBlending;shell.material.transparent=false;
 frontScene.add(shell);
 // Contact shadow, dispersed light reflected by the foot.
 const shadow=part('Refracted light',new T.PlaneGeometry(.84,.235),0,`
    float d=length(vec2(p.x*3.74,p.y*14.8));
    float band=bell(d,.92,.118);
    gl_FragColor=vec4(mix(vec3(.063,.009,.003),light,band*.63),exp(-d*d*1.36)*.91);
 `);
 shadow.position.set(0,-.052,.04);
 // Carve rounded, slightly uneven corners into four independent ice meshes.
 function cubeGeometry(size,k){
   const g=new T.BoxGeometry(size,size,size,14,14,14);
   const pos=g.attributes.position,normal=g.attributes.normal;
   const a=new V(),b=new V(),r=.022+k*.001,half=size*.5-r;
   for(let j=0;j<pos.count;j++){
     a.fromBufferAttribute(pos,j);b.copy(a).clampScalar(-half,half);a.sub(b).normalize();
     const x=b.x*31+k,y=b.y*35,z=b.z*37;
     const wav=Math.cos(x*2.5+y)*Math.sin(z+x)*.0016+.0022*Math.sin(z*2.-y)*Math.cos(y+x);
     b.addScaledVector(a,r+wav);
     pos.setXYZ(j,b.x,b.y,b.z);
     a.x+=.062*Math.sin(y*3.5+z);a.y+=.068*Math.sin(z*3.-x);a.z+=.056*Math.cos(x*2.5-y);
     a.normalize();normal.setXYZ(j,a.x,a.y,a.z)
   }
   return g
 }
 const iceMat=`
   vec3 normalFace=normalize(cross(dFdx(w),dFdy(w)));
   vec2 a=vec2(dot(p,vec3(3.1,.53,1.65)),dot(p,vec3(-.3,3.04,.64)));
   float k=fb(a*17.);
   vec2 tc=.5+a*.81;
   tc+=.012*vec2(k,fb(a*23.))-.006;
   vec3 sampleIce=texture2D(frost,clamp(tc,.17,.83)).rgb;
   float fog=dot(sampleIce,vec3(.35,.4,.25));
   vec3 cut=normalize(mix(N,normalFace,.28)+vec3(fog-.5,k-.5,0.)*.067);
   vec3 env=studio(reflect(-eye,cut));
   float frostLine=bell(k,.5,.016)*smoothstep(.49,.84,fb(a*6.));
   float vein=bell(abs(a.x+.42*a.y)+.018*k,.085,.0024)*fb(a*9.);
   vec3 box=abs(p);
   float side=1.-sat(dot(cut,eye));
   float width=length(max(box-.057,vec3(0.)));
   vec3 color=mix(vec3(.124,.036,.017),vec3(.976,.936,.84),sat(fog*.85+.17*cut.y+.08*grain));
   color*=.71+.27*k+.17*sin(7.*cut.y);
   color+=env*.54+vec3(.625,.55,.425)*side*side+.6*vein+.32*frostLine;
   color+=vec3(.48,.42,.35)*bell(width,.039,.0035)*(.29+.71*k);
   float wet=smoothstep(-.007,.021,h+wave(w.xz)-w.y);
   color=mix(color,mix(tint,light,.05+fog*.52)+.37*env+frostLine*.25+color*.33,wet*.97);
   color=mix(color,foam*(.6+.4*fog),bell(w.y,h+wave(w.xz),.009)*.58*smoothstep(.007,.025,head));
   gl_FragColor=vec4(color,.97-.05*nv);
 `;
 const ice=bake.size.map((size,k)=>part('Hand-cut ice '+(1+k),cubeGeometry(size,k),3,iceMat,{depth:true,uniforms:{frost:{value:textures[1+k%2]}}}));
 // A slice has two cut faces, a pith ring and a rounded peel. Only its pulp
 // uses the fruit image from the hero. The outer peel catches studio light.
 const outline=new T.Shape();
 outline.moveTo(-1,0);outline.lineTo(1,0);outline.absarc(0,0,1,0,Math.PI,false);outline.closePath();
 const limeGeometry=new T.ExtrudeGeometry(outline,{curveSegments:28,depth:.33,bevelThickness:.035,bevelSize:.028,bevelSegments:4});
 limeGeometry.translate(0,-.46,-.165);
 const slice=part('Lime · peel, pith and flesh',limeGeometry,4,`
   vec2 local=vec2(p.x,p.y+.46);
   float r=length(local);
   vec2 tc=vec2(.414,.396)+vec2(.319,-.306)*local.x+vec2(.257,.217)*local.y;
   vec3 pulp=texture2D(flesh,tc).rgb;
   float cell=fb(local*55.);
   float peel=fb(vec2(atan(local.y,local.x)*89.,p.z*93.));
   float pit=smoothstep(.84,.925,r);
   vec3 lime=mix(pulp,vec3(.963,.991,.648)*(.83+.24*cell),pit);
   vec3 green=mix(vec3(.13,.32,.018),vec3(.59,.784,.047),.26+.69*peel);
   lime=mix(lime,green,smoothstep(.946,.994,r));
   lime=mix(lime,vec3(.997,.989,.736),.81*(1.-smoothstep(.007,.035,local.y)));
   float lit=.73+.39*dot(N,normalize(vec3(-.62,.69,.56)));
   vec3 col=lime*lit+studio(R)*.25+.11*grain+vec3(.18,.178,.062)*smoothstep(.76,.91,peel);
   float wet=1.-smoothstep(h-.027,h+.016,w.y);
   col=mix(col,col*.65+light*.24,wet);
   gl_FragColor=vec4(col,1.);
 `,{depth:true,uniforms:{flesh:{value:textures[3]}}});
 slice.material.fragmentShader='uniform sampler2D flesh;\n'+slice.material.fragmentShader;
 let entryAngle=0;
 function garnish(q,h,angle){
   // Gravity is slowed for the product shot. Evaluate against scene time
   // for deterministic pauses and scrubbing in either direction.
   const f=(q-2.475)/.235,fall=clamp(f),age=Math.max(0,(q-2.71)/.45);
   const rise=1.59*(1.-fall*fall);
   slice.visible=q>=2.475;
   const damp=Math.exp(-6.4*age),bob=-.092*Math.sin(18.*age)*damp;
   const drift=1.-ramp(f,.34,1.);
   const tilt=-.62-.33*Math.sin(12.*age)*damp;
   // Clear the travelling lip on wide screens. Carry the horizontal
   // velocity into the liquid, then slow under drag on the surface.
   const cx=-.305+.242*fall+.132*(1.-Math.exp(-3.51*age));
   slice.position.set(cx,h+.053+rise+bob+.013*drift,.023+.018*Math.sin(age*10.)*damp);
   slice.rotation.set(-.43+drift*.94+.21*damp*Math.sin(17.*age),-.26+drift*3.9,tilt+2.37*(1.-fall),'YXZ');
   // Turning the glass can only carry the slice after it touches down.
   if(f<1.)entryAngle=angle;
   const rot=(angle-entryAngle)*ramp(age,0.,.085);
   orbit.setFromAxisAngle(up,rot);
   slice.position.applyQuaternion(orbit);slice.quaternion.premultiply(orbit);
   slice.position.y+=slice.position.x*U.slope.value;
   slice.scale.setScalar(.142);
   U.limeAge.value=q<2.71?-1:age;
   U.limeCenter.value.set(slice.position.x,slice.position.z);
   return age
 }
 const other=new T.Quaternion();
 const orbit=new T.Quaternion(),up=new V(0,1,0);
 function setIce(time){
    const cursor=clamp(time*bake.fps/(track.length/stride-1))*(track.length/stride-1);
    let a=Math.floor(cursor),f=cursor-a;
    a*=stride;const b=Math.min(track.length-stride,a+stride);
    const value=i=>lerp(track[a+i],track[b+i],f)*norm;
    ice.forEach((obj,k)=>{
      const i=1+7*k;
      obj.position.set(value(i),value(i+1),value(i+2)).applyQuaternion(orbit);
      const set=(q,j)=>q.set(track[j+i+3]*norm,track[j+i+4]*norm,track[j+i+5]*norm,track[j+i+6]*norm).normalize();
      set(obj.quaternion,a).slerp(set(other,b),f).premultiply(orbit)
    });
    return value(0)
 }
 // Concentric rings form closed fluid and foam volumes. The same displaced
 // interface drives the meniscus, the bases of the bubbles and the foam skirt.
 function fluidGeometry(){
    const rings=[[0,.0001],[0,1],[.03,1],[.3,1],[.7,1],[.93,1],[1,1]];
    for(let j=23;j>=0;j--)rings.push([1,Math.max(.0001,j/24)]);
    return lathe(rings,112,0)
 }
 const liquidMotion=`
   float rise=wave(p.xz*(.214+.04*h))*smoothstep(.085,.2,h);
   w.y=mix(.083,h+rise,p.y);
   w.xz=p.xz*(.214+.040*w.y);
 `;
 const liquid=part('Soda · displaced volume',fluidGeometry(),6,`
   float x=w.x,y=w.y;
   float dist=max(0.,h+wave(w.xz)-y);
   float side=abs(N.y);
   float rim=1.-nv;
   float radius=.214+.04*y;
   float s=.5+x/(2.*radius)+.054*sin(swirl*1.6+x*4.);
   vec2 warp=vec2(fb(w.xy*19.+clock*.91),fb(w.yz*13.-clock*.86))-.5;
   vec2 uv=vec2(.07+s*.86,.17+(.925-y)*.905);
   uv+=.021*warp*(1.+swash)+.006*vec2(sin(25.*y+clock*1.43),cos(35.*x-clock*1.63));
   vec3 src=texture2D(drink,clamp(uv,.16,.989)).rgb;
   float br=dot(src,vec3(.58,.32,.1));
   float sparkle=smoothstep(.52,.99,br);
   float beam=bell(x,-.166,.054)+.75*bell(x,.184,.042)+.62*bell(y,.113,.039);
   float depth=clamp(w.z/radius,0.,1.);
   vec3 col=sodaBase(.112+.44*br+.153*beam+.124*rim-.084*depth);
   col+=sparkle*light*.46+pow(rim,4.)*light*.27;
   col+=.026*grain+.14*light*(1.-smoothstep(.003,.032,dist));
   col*=.84+.24*beam+.28*br;
   col+=studio(R)*.17*smoothstep(.42,.92,side);
   col+=foam*flow*.32*exp(-9.*dist-33.*abs(w.x-hit));
   float alpha=mix(.385,.935,smoothstep(.028,.218,dist));
   col+=light*pow(.63*beam,1.45)*(.24+.34*br);
   col+=vec3(.017)*sparkle;
   gl_FragColor=vec4(col,alpha);
 `,{motion:liquidMotion});
 const foamMotion=`
   vec2 a=p.xz*(.214+.04*h);
   w.y=h+wave(a)+mix(-.004,froth(a),p.y);
   w.xz=p.xz*(.2144+.04*w.y);
 `;
 const foamCap=part('Foam · crown and collar',fluidGeometry(),8,`
   float u=atan(w.x,w.z)/6.283185+.5;
   float v=p.y;
   vec2 uv=vec2(u*1.74-.37,.139-.137*v);
   uv+=.0035*vec2(sin(clock*1.4+w.y*75.),sin(w.x*118.+clock*1.06));
   float top=smoothstep(.65,.95,v);
   vec3 f=texture2D(drink,clamp(uv,vec2(.002,.002),vec2(.998,.139))).rgb;
   float grainy=dot(f,vec3(.48,.36,.16));
   float clustering=fb(w.xz*69.-clock*.25);
   vec3 base=mix(honey*.73,foam,.43+.57*smoothstep(.0,.59,v));
   vec3 col=base*(.58+.74*grainy+.115*grain)+foam*(clustering-.41)*.19;
   col+=vec3(.23,.26,.26)*smoothstep(.77,.96,grainy)+.056*studio(R);
   col*=.85+.18*nv+.14*top;
   gl_FragColor=vec4(col,(.69+.3*smoothstep(.015,.28,v))*smoothstep(.0,.005,head));
 `,{motion:foamMotion});
 // Free jet with gravity, continuity of flux and a true moving cross section.
 // p.y tracks the flight time, not the distance down the centre line.
 const jetU={lip:{value:new V()},duration:{value:0},beginJet:{value:0},endJet:{value:0}};
 const jetMotion=`
    float c=mix(beginJet,endJet,p.y);
    float tau=c*duration;
    float vy=.71+67.2*tau;
    float s=tau*32.-clock*4.;
    float r=.037*sqrt(flow)*pow(1.37/(vy+.66),.39);
    r*=1.+.082*sin(s*3.2)+.065*sin(s*7.+p.x*2.)+.047*cos(s*5.3+p.z*5.);
    r*=mix(.78,1.,smoothstep(.0,.12,c));
    float x=mix(lip.x,hit,c)+sin(c*3.14159)*.0032*cos(s*1.8);
    float y=lip.y-.71*tau-33.6*tau*tau;
    vec2 dx=normalize(vec2(duration*vy,-(lip.x-hit)));
    w=vec3(vec2(x,y)+dx*p.x*r,.017*c+p.z*r);
    n=normalize(vec3(p.x,-p.x*(lip.x-hit)/max(.071,duration*vy),p.z));
 `;
 const jetRings=[[0,.001]];
 for(let j=0;j<=88;j++)jetRings.push([j/88,1]);
 jetRings.push([1,.001]);
 const jet=part('Gravity jet',lathe(jetRings,20,0),5,`
    float d=p.x;
    vec2 a=vec2(p.x*2.2,p.y*9.-clock*8.);
    float grainJet=fb(a)*.56+.32*fb(a*2.7)+.12*fb(a*8.);
    float x=clamp(d+(grainJet-.5)*.47,-1.,1.);
    float refractLight=pow(abs(x),2.8);
    vec3 col=sodaBase(.114+refractLight*.35+grainJet*.43);
    col+=light*(.065+.154*refractLight);
    col+=studio(R)*(.33+.4*grainJet)+.16*foam*bell(x,.12,.041)*grainJet;
    col+=foam*(bell(x,-.76,.109)*.89+bell(x,.74,.066)*.95+.18*bell(x,-.18,.093))*grainJet;
    col+=.062*grain;
    gl_FragColor=vec4(col,.948);
 `,{side:T.DoubleSide,motion:jetMotion,uniforms:jetU});
 // Droplets, foam cells and rising CO2 share a sphere shader. Particle sizes
 // are measured in world units so the head keeps its scale as the screen changes.
 const P={...U,pixels:{value:500},impactY:{value:0},fizz:{value:0}};
 let seed=871;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 function particles(name,count,order,mode){
   const shape=new T.BufferGeometry(),seeds=[];
   for(let i=0;i<count;i++)seeds.push(rand(),rand(),rand());
   shape.setAttribute('position',new T.Float32BufferAttribute(seeds,3));
   const m=new T.ShaderMaterial({uniforms:P,transparent:true,depthWrite:false,
   vertexShader:common+`
    uniform float pixels,impactY,fizz;
    varying vec3 shell;
    void main(){
      vec3 a=position;
      float phase=a.x*6.283185;
      float r=.0011+.0059*pow(a.y,4.);
      float fade=1.;
      vec3 pos=vec3(0.);
      if(${mode}==0){
        // Rising bubbles travel at different velocities as their radius varies.
        float z=fract(a.z+clock*(.16+.27*a.y));
        float y=.084+z*.814;
        float theta=phase*.5-1.57+.16*sin(swirl+phase)+.046*sin(9.*y+a.x*48.+clock*2.);
        pos=vec3(sin(theta)*(.21+.04*y),y,cos(theta)*(.21+.04*y));
        fade=fizz*smoothstep(.0,.024,h-y)*smoothstep(.0,.022,y-.083);
      }else if(${mode}==1){
        float d=sqrt(a.z)*(.209+.04*h);
        vec2 xy=vec2(cos(phase+swirl*.6),sin(phase+swirl*.6))*d;
        xy+=vec2(.004*cos(clock*.6+phase),.004*sin(clock*.67+phase))*swash;
        float y=h+wave(xy)+froth(xy);
        pos=vec3(xy.x,y-.001,xy.y);
        r*=1.1;
        fade=smoothstep(.0001,.016,head)*(.71+.26*sin(clock*3.+a.x*84.));
      }else if(${mode}==3){
        float t=max(0.,limeAge-.058*a.x);
        float flight=.164+.202*a.y;
        float u=sat(t/flight);
        float spread=.057+u*(.047+.084*a.z);
        vec2 point=limeCenter+spread*vec2(cos(phase),sin(phase));
        pos=vec3(point.x,h+.02+4.*u*(1.-u)*(.073+.178*a.y),point.y);
        fade=smoothstep(.0,.071,u)*(1.-smoothstep(.68,1.,u));
        r=.003+.009*a.z;
      }else{
        float u=fract(a.z+clock*(2.9+a.x*1.8));
        float v=1.3+2.31*a.y;
        float time=2.*u*v/67.2;
        float d=.016+time*(.38+a.z*.85);
        pos=vec3(hit+d*cos(phase),impactY+time*(v-33.6*time),.017+d*sin(phase));
        r*=1.16;
        fade=flow*(1.-smoothstep(.76,1.,u))*smoothstep(.05,.22,u)*smoothstep(.09,.141,h);
      }
      shell=vec3(fade,a.y,a.z);
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      gl_PointSize=clamp(r*2.*pixels,1.25,30.);
    }`,
   fragmentShader:common+`
    varying vec3 shell;
    void main(){
      vec2 d=gl_PointCoord*2.-1.;
      float r=length(d);if(r>=1.||shell.x<.009)discard;
      float arc=bell(r,.72,.16);
      float lightPt=bell(length(d-vec2(-.32,-.41)),.0,.29);
      vec3 col=mix(honey,foam,.54+.42*d.y)*(.8+.22*d.y)+vec3(lightPt);
      float a=(.24+.71*arc+.56*lightPt)*shell.x;
      if(${mode}==1){
        col=mix(honey*.68,foam,clamp(.65+.3*d.y+.29*arc+.28*shell.z,0.,1.))+lightPt*.46;
        a=shell.x;
      }
      gl_FragColor=vec4(col,sat(a)*(1.-smoothstep(.75,1.,r)));
    }`});
   const pts=new T.Points(shape,m);pts.name=name;pts.renderOrder=order;pts.frustumCulled=false;scene.add(pts);return pts
 }
 const gas=particles('Carbonation',905,7,0);
 const cells=particles('Foam · individual bubbles',1750,9,1);
 const splash=particles('Splash droplets',72,10,2);
 const burst=particles('Lime impact',42,11,3);
 let prevSize=0;
 return function render({sz,srcX,srcY,t,q,fill}){
   const s=Math.ceil(Math.min(small?660:965,sz*Math.min(small?1.78:2.1,Math.max(1.55,devicePixelRatio))));
   if(s!==prevSize){renderer.setSize(Math.ceil(s*.86),Math.ceil(s*2.64),false);prevSize=s;P.pixels.value=s;renderer.getDrawingBufferSize(optical.resolution.value);inside.setSize(optical.resolution.value.x,optical.resolution.value.y)}
   const elapsed=(q-1.33)/.45;
   const turn=control(q,pausedAt===null);
   shell.rotation.y=backing.rotation.y=turn.angle;
   U.swirl.value=turn.liquidAngle;
   orbit.setFromAxisAngle(up,turn.liquidAngle);
   const sin=.329+turn.tilt+.029*ramp(q,2.48,3.01),cos=Math.sqrt(1-sin*sin);
   view.position.set(0,.5+sin*distance,cos*distance);view.lookAt(0,.5,0);
   const h=setIce(elapsed);
   let dt=pausedAt===null?turn.dt:0;
   velocity=Math.max(-2,Math.min(2,velocity+turn.kick));
   if(q<2.51||reduced.matches)impulse=velocity=0;
   while(dt>.000001){
     const step=Math.min(dt,1/120);
     velocity-=step*(191*impulse+4.35*velocity);impulse+=step*velocity;dt-=step;
   }
   U.slope.value=impulse;
   for(const cube of ice){
     const above=ramp(cube.position.y-h,-.19,-.094);
     cube.position.y+=above*impulse*cube.position.x*.9;
     cube.rotateZ(above*impulse*.61)
   }
   const age=garnish(q,h,turn.liquidAngle);
   const pulse=age>0?Math.sin(age*19.)*Math.exp(-age*6.7):0;
   for(const c of ice)if(c.position.y>h-.18){
     c.position.y+=.028*pulse;
     c.rotateZ(-.15*pulse)
   }
   burst.visible=age>0&&age<.44;
   const head=.016*ramp(age,0,.09)*Math.exp(-age*3.)+ramp(elapsed,.162,.81)*(.012+.044*Math.exp(-Math.max(0,elapsed-2.29)*1.64));
   const flow=ramp(q,1.33,1.54)*(1-ramp(q,2.333,2.481))*(.71+.29*Math.sqrt(4.*fill*(1.-fill)));
   const strength=ramp(elapsed,.144,.47)*(1-ramp(elapsed,2.4,3.47));
   const hit=-.013+.026*Math.sin(elapsed*4.3);
   U.clock.value=t;U.h.value=h;U.head.value=head;U.flow.value=flow;U.hit.value=hit;U.swash.value=strength;
   U.liquid.value.fromArray(flavors[current].liquid);
   const start=.5+(.512-srcY)/(cos+(.512-srcY)*sin/distance);
   const impact=Math.max(h+head*.62,.083);
   const duration=(Math.sqrt(.71**2+134.4*Math.max(.001,start-impact))-.71)/67.2;
   jetU.lip.value.set((srcX+.014)*(1.-(start-.5)*sin/distance),start,0);
   jetU.duration.value=duration;
   jetU.beginJet.value=clamp((elapsed-2.56)/duration);
   jetU.endJet.value=clamp(elapsed/duration);
   P.impactY.value=impact;P.fizz.value=ramp(elapsed,.15,.3);
   jet.visible=elapsed>0&&jetU.beginJet.value<1&&jetU.endJet.value>0&&flow>.0003;
   splash.visible=flow>.005;gas.visible=liquid.visible=h>.084;
   cells.visible=foamCap.visible=head>.0005;
   // Compile both late-arriving effects in the hidden initial render.
   if(!drawingPour)slice.visible=burst.visible=true;
   renderer.setRenderTarget(inside);
   renderer.render(scene,view);
   renderer.setRenderTarget(null);
   renderer.render(frontScene,view)
 }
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