export const vertexShader = `
varying vec2 vUv; uniform float uTime; uniform float uProgress;
void main(){vUv=uv;vec3 p=position;p.z+=sin(p.x*3.+uTime*.16)*cos(p.y*2.+uTime*.11)*.025*uProgress;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
export const fragmentShader = `
precision highp float;varying vec2 vUv;uniform float uTime;uniform float uProgress;uniform float uMode;uniform vec2 uMouse;uniform vec2 uResolution;uniform float uHover;uniform float uTopic;
vec2 hash(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i).x,hash(i+vec2(1,0)).x,f.x),mix(hash(i+vec2(0,1)).x,hash(i+vec2(1,1)).x,f.x),f.y);}
float cells(vec2 p){vec2 i=floor(p),f=fract(p);float a=8.,b=8.;for(int y=-1;y<=1;y++){for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));vec2 o=hash(i+g);o=.5+.42*sin(uTime*.16+6.2831*o);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b){b=d;}}}return b-a;}
void main(){float aspect=uResolution.x/uResolution.y;vec2 uv=vUv;vec2 q=(uv-uMouse)*vec2(aspect,1.);float d=length(q);float lens=(1.-smoothstep(.10,.17,d))*uHover;vec2 p=uv*vec2(aspect,1.);float n=noise(p*7.+uTime*.025);float c=cells(p*(25.-uProgress*10.)+n*.8);float edge=1.-smoothstep(.015,.07,c);float ripple=sin(d*72.-uTime*1.5)*exp(-d*6.);vec3 base=mix(vec3(.34,.20,.13),vec3(.77,.52,.34),n);float light=pow(max(0.,1.-length((uv-uMouse)*vec2(aspect,.7))*.7),3.);base+=light*.12;base+=edge*vec3(.15,.115,.08);float alpha=lens*.68+uProgress*.035;
if(uMode>0.5&&uMode<1.5){alpha=.13+.07*sin(uTime*.2);base=vec3(.85,.72,.53)*(light+max(0.,ripple)*.25);}
if(uMode>1.5){alpha=.28;base=vec3(.86,.73,.57)*pow(light,1.5)+vec3(.11,.07,.05)*n;}
if(uMode>2.5){vec2 cellUV=p*(10.+uTopic*3.)+vec2(sin(p.y*3.+uTime*.11),cos(p.x*2.+uTime*.09))*.25;float membrane=cells(cellUV);float rim=1.-smoothstep(.005,.095,membrane);float inner=smoothstep(.02,.44,membrane);float micro=noise(p*190.);base=mix(vec3(.34,.19,.13),vec3(.74,.49,.33),inner);base+=rim*vec3(.23,.20,.16)+micro*.055;base+=light*.09;alpha=.95;}
gl_FragColor=vec4(base,clamp(alpha,0.,.98));}`;
