exports.id=527,exports.ids=[527],exports.modules={5447:(a,b,c)=>{"use strict";c.d(b,{default:()=>u});var d=c(21124),e=c(38301),f=c(85607),g=c(79002);c(90448);let h=`
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`,i=`
layout(location = 0) in vec2 aSegment;
uniform mat3 uForward;
uniform vec2 uResolution;
uniform float uUnit;
uniform vec2 uCenter;
uniform vec4 uShape[SLOTS];
uniform vec4 uFrame[SLOTS];
uniform float uReach;
uniform float uSplit;
flat out int vSlot;
out vec2 vPlane;
void main() {
  vec4 shape = uShape[gl_InstanceID];
  vec2 origin = uCenter + uFrame[gl_InstanceID].xy;
  float angle = aSegment.x * 6.2831853;
  vec2 direction = vec2(cos(angle), sin(angle));
  vec3 inner = uForward * vec3(origin + direction * shape.x, 1.0);
  vec3 outer = uForward * vec3(origin + direction * (shape.x + 0.01), 1.0);
  float pixels = length(outer.xy / outer.z - inner.xy / inner.z) * 100.0 * uUnit;
  float band = uReach / max(pixels, 1e-3) + uSplit * shape.x;
  vec2 plane = origin + direction * max(shape.x + aSegment.y * band, 0.0);
  vec3 screen = uForward * vec3(plane, 1.0);
  gl_Position = vec4(screen.xy * (2.0 * uUnit / uResolution), 0.0, screen.z);
  vPlane = plane;
  vSlot = gl_InstanceID;
}`,j=`
uniform vec2 uResolution;
uniform vec2 uScale;
uniform float uUnit;
uniform mat3 uInverse;
uniform vec2 uCenter;
uniform int uCount;
uniform vec4 uShape[SLOTS];
uniform vec4 uFrame[SLOTS];
uniform vec4 uTint[SLOTS];
uniform vec4 uHover;
uniform vec2 uBounds;
uniform float uSplit;
uniform float uOpacity;

out vec4 fragColor;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float angleOf(vec2 v) {
  vec2 a = abs(v);
  float t = min(a.x, a.y) / max(max(a.x, a.y), 1e-6);
  float r = t * (0.5 + 0.1738 * (1.0 - t));
  return a.y > a.x ? 1.0 - r : r;
}

float nearness(vec2 plane) {
  vec2 offset = plane - uHover.xy;
  return uHover.z * exp(-dot(offset, offset) * uHover.w);
}

vec3 prismOf(vec3 tint) {
  return mix(tint, vec3(dot(tint, vec3(0.3333))), 0.65) * 0.85;
}

vec4 toneMap(vec3 light) {
  float peak = max(max(light.r, light.g), light.b);
  if (peak <= 0.0) return vec4(0.0);
  float level = 1.0 - exp(-peak);
  vec3 color = mix(light * (level / peak), vec3(level), smoothstep(1.4, 3.6, peak) * 0.4);
  return vec4(color, level);
}
`,k=(a,b)=>["#version 300 es","precision highp float;","#define SLOTS 15",...b.map(a=>`#define ${a}`),a].join("\n"),l={glow:`
uniform vec4 uHalo;
uniform vec3 uRange;

float haloOf(float d) {
  float fall = exp(-d * uHalo.y);
  float tight = fall * fall;
  tight *= tight;
  float window = clamp(1.0 - (d - uRange.x) * uRange.y, 0.0, 1.0);
  return (uHalo.z * tight + uHalo.w * fall) * window * window;
}

void main() {
  vec3 projected = uInverse * vec3((gl_FragCoord.xy * uScale - 0.5 * uResolution) / uUnit, 1.0);
  vec2 plane = projected.xy / projected.z;
  vec2 base = plane - uCenter;
  float reach = length(base);
  if (projected.z <= 0.0 || reach < uBounds.x || reach > uBounds.y) {
    fragColor = vec4(0.0);
    return;
  }
  float boost = 1.0 + 1.6 * nearness(plane);
  float limit = uRange.z + uSplit;
  vec3 light = vec3(0.0);
  float alpha = 0.0;

  for (int i = 0; i < SLOTS; i++) {
    if (i >= uCount) break;
    vec4 shape = uShape[i];
    vec4 frame = uFrame[i];
    vec2 w = base - frame.xy;
    float len = length(w);
    float d = abs(len - shape.x);
    if (d > limit) continue;
    float a = angleOf(vec2(dot(w, frame.zw), frame.z * w.y - frame.w * w.x));
    if (a > shape.w) continue;
    float energy = shape.y * max(exp(-shape.z * a * a * a) - 0.002, 0.0) * boost;
    vec3 tint = uTint[i].rgb;
#ifdef PRISM
    float offset = uSplit * shape.x;
    vec3 halo = vec3(haloOf(abs(len - shape.x - offset)), haloOf(d), haloOf(abs(len - shape.x + offset)));
#else
    vec3 halo = vec3(haloOf(d));
#endif
#ifdef LIGHT
    float layer = clamp(energy * dot(halo, vec3(0.3333)), 0.0, 1.0);
    light = tint * layer + light * (1.0 - layer);
    alpha = layer + alpha * (1.0 - layer);
#else
#ifdef PRISM
    tint = prismOf(tint);
#endif
    light += tint * energy * halo;
#endif
  }
#ifdef LIGHT
  fragColor = vec4(light, alpha);
#elif defined(PACKED)
  fragColor = vec4(1.0 - exp(-light), 1.0);
#else
  fragColor = vec4(light, 1.0);
#endif
}`,compose:`
uniform sampler2D uGlow;
uniform float uGrain;
uniform float uTime;

void main() {
  vec4 glow = texture(uGlow, gl_FragCoord.xy / uResolution);
  float grain = 1.0;
  if (uGrain > 0.0) grain += uGrain * (hash(gl_FragCoord.xy + fract(uTime * 7.31) * 413.0) - 0.5) * 1.8;
  float dither = (hash(gl_FragCoord.xy) - 0.5) / 255.0;
#ifdef LIGHT
  float alpha = clamp(glow.a * grain, 0.0, 1.0);
  if (alpha <= 0.0) {
    fragColor = vec4(0.0);
    return;
  }
  vec3 ink = glow.rgb * grain;
  alpha = clamp(alpha + dither, 0.0, 1.0);
  fragColor = vec4(min(ink, vec3(alpha)), alpha) * uOpacity;
#else
#ifdef PACKED
  vec3 light = -log(1.0 - min(glow.rgb, vec3(0.9995))) * grain;
#else
  vec3 light = glow.rgb * grain;
#endif
  vec4 color = toneMap(light);
  if (color.a <= 0.0) {
    fragColor = vec4(0.0);
    return;
  }
  float alpha = clamp(color.a + dither, 0.0, 1.0);
  fragColor = vec4(min(color.rgb, vec3(alpha)), alpha) * uOpacity;
#endif
}`,line:`
flat in int vSlot;
in vec2 vPlane;
uniform float uWidth;

float coverage(float pixels, float halfWidth) {
  return clamp(max(halfWidth, 0.5) - pixels + 0.5, 0.0, 1.0) * min(halfWidth * 2.0, 1.0);
}

void main() {
  vec4 shape = uShape[vSlot];
  vec4 frame = uFrame[vSlot];
  vec4 tint = uTint[vSlot];
  vec2 w = vPlane - uCenter - frame.xy;
  float len = length(w);
  float stretch = 1.0 / max(length(vec2(dFdx(len), dFdy(len))), 1e-6);
  float a = angleOf(vec2(dot(w, frame.zw), frame.z * w.y - frame.w * w.x));
  float near = nearness(vPlane);
  float energy = shape.y * max(exp(-shape.z * a * a * a) - 0.002, 0.0) * (1.0 + 1.6 * near) * step(a, shape.w);
  float halfWidth = uWidth * (1.0 + 0.45 * near) * max(1.0 - a, 0.5) * tint.w;
  float pixels = abs(len - shape.x) * stretch;
#ifdef PRISM
  float offset = uSplit * shape.x;
  vec3 core = vec3(
    coverage(abs(len - shape.x - offset) * stretch, halfWidth),
    coverage(pixels, halfWidth),
    coverage(abs(len - shape.x + offset) * stretch, halfWidth)
  );
#else
  vec3 core = vec3(coverage(pixels, halfWidth));
#endif
#ifdef LIGHT
  float hot = core.g * clamp(1.0 - pixels / max(halfWidth * 0.35, 0.3), 0.0, 1.0);
  float layer = energy * max(max(core.r, core.g), core.b);
  if (layer <= 0.0) discard;
#ifdef PRISM
  vec3 color = clamp(1.0 - (1.0 - tint.rgb) * core * 1.4, 0.0, 1.0);
#else
  vec3 color = tint.rgb;
#endif
  color = mix(color, vec3(1.0), hot * 0.7);
  fragColor = vec4(color * layer, layer) * uOpacity;
#else
#ifdef PRISM
  vec4 color = toneMap(prismOf(tint.rgb) * energy * core * 1.7);
#else
  vec4 color = toneMap(tint.rgb * energy * core * 1.7);
#endif
  if (color.a <= 0.0) discard;
  fragColor = color * uOpacity;
#endif
}`},m=["glow","compose","line"],n=["pulse","ripple","breathe"],o=(a,b,c)=>Math.min(c,Math.max(b,a)),p=(a,b,c)=>{let d=o((c-a)/(b-a),0,1);return d*d*(3-2*d)},q=a=>a<=.04045?a/12.92:Math.pow((a+.055)/1.055,2.4),r=a=>{let b=String(a||"").trim(),c=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(b);if(c){let a=3===c[1].length?c[1].replace(/./g,a=>a+a):c[1];return[0,2,4].map(b=>parseInt(a.slice(b,b+2),16)/255)}let d=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(b);if(d)return[d[1],d[2],d[3]].map(a=>o(parseFloat(a)/255,0,1));if("undefined"!=typeof document){let a=document.createElement("canvas").getContext("2d");if(a){a.fillStyle="#000000",a.fillStyle=b;let c=String(a.fillStyle);if("#000000"!==c||/^(#0{3}|#0{6}|black)$/i.test(b))return r(c)}}return[.66,.33,.97]},s=(a,b,c)=>{let d=a.createShader(b);return d?(a.shaderSource(d,c),a.compileShader(d),d):null},t=({color:a="#A855F7",colorTwo:b="#6366F1",ringCount:c=6,motion:f="pulse",speed:g=1,lineThickness:t=2,glow:u=1,baseRadius:v=.35,radiusStep:w=.1,expansion:x=.1,taper:y=1.5,rotation:z=0,spin:A=0,tilt:B=0,dispersion:C=0,grain:D=0,opacity:E=1,followMouse:F=!1,mouseInfluence:G=.2,hoverScale:H=1.2,hoverIntensity:I=1,parallax:J=.05,clickBurst:K=!0,intro:L=!0,theme:M="dark",maxDevicePixelRatio:N=2,className:O="",style:P})=>{let Q=(0,e.useRef)(null),R=(0,e.useRef)(null),S=(0,e.useRef)(null),T=(0,e.useRef)(0),[U,V]=(0,e.useState)(0),W="light"===M,X=r(a),Y=r(b),Z={color:W?X:X.map(q),colorTwo:W?Y:Y.map(q),ringCount:o(Math.round(c),1,12),motion:n.includes(f)?f:"pulse",speed:Math.max(0,g),lineThickness:Math.max(.25,t),glow:o(u,0,3),baseRadius:Math.max(.01,v),radiusStep:Math.max(0,w),expansion:x,taper:Math.max(.5,y),rotation:z*Math.PI/180,spin:A,tilt:o(B,-80,80),dispersion:o(C,0,1),grain:o(D,0,1),opacity:o(E,0,1),followMouse:F,mouseInfluence:G,hoverScale:Math.max(.5,H),hoverIntensity:Math.max(0,I),parallax:J,clickBurst:K,intro:L,light:W,maxRatio:o(N,.5,3)},$=(0,e.useRef)(Z);return $.current=Z,(0,e.useEffect)(()=>{S.current?.()}),(0,e.useEffect)(()=>{let a=Q.current,b=R.current;if(!a||!b)return;cancelAnimationFrame(T.current),T.current=0;let c=b.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"default"});if(!c)return;let d=c.getExtension("KHR_parallel_shader_compile"),e=new Map,f=a=>!d||a.jobs.every(a=>!a||c.getProgramParameter(a.program,d.COMPLETION_STATUS_KHR)),g=a=>{a.programs=a.jobs.map(a=>a&&((a,b)=>{let{program:c,vertex:d,fragment:e}=b,f=a.getProgramParameter(c,a.LINK_STATUS);if(!f&&!a.isContextLost()){let b=[d,e].filter(b=>!a.getShaderParameter(b,a.COMPILE_STATUS));b.length?b.forEach(b=>console.error(a.getShaderInfoLog(b))):console.error(a.getProgramInfoLog(c))}if(a.deleteShader(d),a.deleteShader(e),!f)return a.deleteProgram(c),null;let g={},h=a.getProgramParameter(c,a.ACTIVE_UNIFORMS);for(let b=0;b<h;b++){let d=a.getActiveUniform(c,b);d&&(g[d.name.replace(/\[0\]$/,"")]=a.getUniformLocation(c,d.name))}return{program:c,uniforms:g}})(c,a)),a.jobs=[],a.pending=!1},n=a=>{let b=a.join(","),f=e.get(b);return!f&&(f={jobs:m.map(b=>((a,b,c)=>{let d=s(a,a.VERTEX_SHADER,b),e=s(a,a.FRAGMENT_SHADER,c),f=d&&e?a.createProgram():null;return d&&e&&f?(a.attachShader(f,d),a.attachShader(f,e),a.linkProgram(f),{program:f,vertex:d,fragment:e}):(d&&a.deleteShader(d),e&&a.deleteShader(e),null)})(c,k("line"===b?i:h,a),k(`${j}${l[b]}`,a))),programs:[],pending:!0},e.set(b,f),d||g(f)),f};if(!d&&n([]).programs.includes(null))return;let q=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=c.createVertexArray(),t=c.createVertexArray(),u=c.createBuffer(),v=new Float32Array(516);for(let a=0;a<=128;a++)v.set([a/128,-1,a/128,1],4*a);c.bindVertexArray(t),c.bindBuffer(c.ARRAY_BUFFER,u),c.bufferData(c.ARRAY_BUFFER,v,c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0),c.bindVertexArray(null);let w=c.createTexture(),x=c.createFramebuffer(),y={width:0,height:0},z=!!c.getExtension("EXT_color_buffer_float"),A=new Float32Array(60),B=new Float32Array(60),C=new Float32Array(60),D={width:1,height:1,ratio:1,unit:1},E={x:0,y:0,inside:!1,touch:!1},F={x:0,y:0,vx:0,vy:0,hover:0,hoverVelocity:0},G=[],H=$.current.intro&&$.current.speed>0&&!q&&0===U,I=1.6*!H,J=0,K=0,L=0,M=!0,N="hidden"!==document.visibilityState,O=!1,P=null,W=$.current,X=a=>{let b=$.current,c=[];b.light&&c.push("LIGHT"),b.dispersion>0&&c.push("PRISM"),z||c.push("PACKED");let d=n(c);return a&&d.pending&&f(d)&&g(d),d.pending||(P=d,W=b),d.pending},Y=()=>{let d=$.current,e=a.getBoundingClientRect(),f=Math.min(window.devicePixelRatio||1,d.maxRatio),g=Math.max(1,Math.round(e.width*f)),h=Math.max(1,Math.round(e.height*f));(b.width!==g||b.height!==h)&&(b.width=g,b.height=h),Object.assign(D,{width:g,height:h,ratio:f,unit:Math.max(1,Math.min(g,h))});let i=Math.max(1,Math.ceil(g/2)),j=Math.max(1,Math.ceil(h/2));if(y.width===i&&y.height===j)return;Object.assign(y,{width:i,height:j});let k=a=>{c.bindTexture(c.TEXTURE_2D,w),c.texImage2D(c.TEXTURE_2D,0,a?c.RGBA16F:c.RGBA8,i,j,0,c.RGBA,a?c.HALF_FLOAT:c.UNSIGNED_BYTE,null),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.bindFramebuffer(c.FRAMEBUFFER,x),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,w,0);let b=c.checkFramebufferStatus(c.FRAMEBUFFER)===c.FRAMEBUFFER_COMPLETE;return c.bindFramebuffer(c.FRAMEBUFFER,null),b};k(z)||(z=!1,k(!1))},Z=(a,b,c)=>{let d=c>1?b/(c-1):0;if("ripple"===a.motion){let d=c*a.radiusStep+a.expansion,e=3.45*Math.max(1,c)*.32,f=I/e+b/c,g=f-Math.floor(f),h=I-g*e>=-1e-4||!H?p(0,.12,g)*(1-p(.62,1,g)):0,i=g*Math.max(1,c-1);return{radius:a.baseRadius+g*d,life:h,virtual:i,mix:g,opening:1}}if("breathe"===a.motion){let c=Math.sin(I/4*Math.PI*2-.55*b),e=H?p(.12*b,.12*b+.9,I):1;return{radius:a.baseRadius+b*a.radiusStep+.5*a.expansion*(1+c),life:(.78+.22*c)*e,virtual:b,mix:d,opening:1}}let e=I-.5*b,f=(e%3.45+3.45)%3.45,g=H&&e<0?0:(a=>Math.min(p(0,.7,a),1-p(.5,3.25,a)))(f);return{radius:a.baseRadius+b*a.radiusStep+(1-Math.pow(1-f/3.45,2))*a.expansion,life:g,virtual:b,mix:d,opening:H&&e<3.45?p(0,.9,e):1}},_=()=>{if(!P)return;let a=W,d=a.ringCount,e=F.hover,f=+!q,g=1+(a.hoverScale-1)*e*f,h=F.x*f,i=F.y*f,j=((a,b)=>{let c=a*Math.PI/180,d=b*Math.PI/180,e=Math.cos(c),f=Math.sin(c),g=Math.cos(d),h=Math.sin(d),i=[g,h*f,0,0,e,0,h*e/2.6,-f/2.6,1];return{forward:i,inverse:(a=>{let[b,c,d,e,f,g,h,i,j]=a,k=f*j-g*i,l=g*h-e*j,m=e*i-f*h,n=b*k+c*l+d*m;return[k,d*i-c*j,c*g-d*f,l,b*j-d*h,d*e-b*g,m,c*h-b*i,b*f-c*e].map(a=>a/n)})(i)}})(a.tilt-i*a.parallax*260,h*a.parallax*260),k=a.followMouse?[h*a.mouseInfluence,i*a.mouseInfluence]:[0,0],l=a.spin*I*.6,m=0,n=1/0,p=0,s=0,u=(b,c,d,e,f,g,h,i)=>{if(c<=.002)return;let j=10*b*d*d*d;A.set([b,c,j,j>6.2?Math.cbrt(6.2/j):2],4*m),B.set([f,g,Math.cos(e),Math.sin(e)],4*m),C.set([a.color[0]+(a.colorTwo[0]-a.color[0])*h,a.color[1]+(a.colorTwo[1]-a.color[1])*h,a.color[2]+(a.colorTwo[2]-a.color[2])*h,i],4*m),n=Math.min(n,b),p=Math.max(p,b),s=Math.max(s,Math.hypot(f,g)),m++};for(let b=0;b<d;b++){let c=Z(a,b,d),e=c.radius*g,f=c.life;for(let a of G){let b=J-a.start,c=(a.radius+.9*b)*g,d=Math.pow(Math.max(0,1-b/1.1),1.5),h=(c-e)/.08;e+=.04*Math.exp(-h*h)*d,f=Math.min(1.6,f+.9*Math.exp(-h*h*1.6)*d)}u(e,f,Math.pow(a.taper,c.virtual)/Math.max(.08,c.opening),a.rotation+l*(b%2?-1:1)*(1+.15*b),b*a.parallax*h,b*a.parallax*i,c.mix,1)}for(let b of G){let c=J-b.start,d=Math.pow(Math.max(0,1-c/1.1),1.5);u((b.radius+.9*c)*g,1.5*d,.85,a.rotation,0,0,o(c/1.1,0,1),1.15)}if(c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,b.width,b.height),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),!m)return;let[v,z,H]=P.programs;if(!v||!z||!H)return;let K=(a.light?.3:1)*(1-.45*a.dispersion),L=.012+.033*a.glow,M=.5*Math.min(1,a.glow)*K,N=.9*a.glow*K,O=4.5*L+.008,Q=.03*a.dispersion,R=O+Q*p+s+.01,S=a.lineThickness*D.ratio,T=S*(1+.45*a.hoverIntensity)*1.15+1.5,U=((a,b,c)=>{let d=a[6]*b+a[7]*c+a[8];return[(a[0]*b+a[1]*c+a[2])/d,(a[3]*b+a[4]*c+a[5])/d,d]})(j.inverse,E.x,E.y),V=d=>{let f=d.uniforms;return c.useProgram(d.program),c.uniform2f(f.uResolution,b.width,b.height),c.uniform1f(f.uUnit,D.unit),c.uniform2f(f.uCenter,k[0],k[1]),c.uniform1i(f.uCount,m),c.uniform4fv(f.uShape,A),c.uniform4fv(f.uFrame,B),c.uniform4fv(f.uTint,C),c.uniform4f(f.uHover,U[0]-k[0],U[1]-k[1],e*a.hoverIntensity,1/.03),c.uniform1f(f.uSplit,Q),c.uniform1f(f.uOpacity,a.opacity),f};c.bindVertexArray(r),c.bindFramebuffer(c.FRAMEBUFFER,x),c.viewport(0,0,y.width,y.height),c.clear(c.COLOR_BUFFER_BIT);let X=V(v);c.uniform2f(X.uScale,b.width/y.width,b.height/y.height),c.uniformMatrix3fv(X.uInverse,!0,j.inverse),c.uniform2f(X.uBounds,Math.max(0,n-R),p+R),c.uniform4f(X.uHalo,0,1/L,M,N),c.uniform3f(X.uRange,.45*O,1/(.55*O),O),c.drawArrays(c.TRIANGLES,0,3),c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,b.width,b.height);let Y=V(z);c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,w),c.uniform1i(Y.uGlow,0),c.uniform1f(Y.uGrain,a.grain),c.uniform1f(Y.uTime,J),c.drawArrays(c.TRIANGLES,0,3);let $=V(H);c.uniformMatrix3fv($.uForward,!0,j.forward),c.uniform1f($.uReach,T),c.uniform1f($.uWidth,S),c.enable(c.BLEND),a.light?c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA):c.blendFuncSeparate(c.ONE,c.ONE_MINUS_SRC_COLOR,c.ONE,c.ONE_MINUS_SRC_ALPHA),c.bindVertexArray(t),c.drawArraysInstanced(c.TRIANGLE_STRIP,0,258,m),c.disable(c.BLEND),c.bindVertexArray(null)},aa=a=>{if(K=0,O)return;let b=X(!0);if(!P){L=Math.max(L,a),M&&N&&(K=requestAnimationFrame(aa));return}let c=$.current,d=o((a-L)/1e3||0,0,.05);L=Math.max(L,a),J+=d,q||(I+=d*c.speed);let e=E.inside?E.x/Math.max(1e-6,D.width/D.unit):0,f=E.inside?E.y/Math.max(1e-6,D.height/D.unit):0,g=2*Math.sqrt(70)*.9,h=Math.max(1,Math.ceil(d/(1/240))),i=d/h;for(let a=0;a<h;a++){F.vx+=(70*(e-F.x)-g*F.vx)*i,F.vy+=(70*(f-F.y)-g*F.vy)*i,F.x+=F.vx*i,F.y+=F.vy*i;let a=+!!E.inside;F.hoverVelocity+=(40*(a-F.hover)-2*Math.sqrt(40)*F.hoverVelocity)*i,F.hover+=F.hoverVelocity*i}for(let a=G.length-1;a>=0;a--)J-G[a].start>1.1&&G.splice(a,1);H&&I>(c.ringCount+2)*.5+3.45&&(H=!1),_();let j=Math.abs(F.vx)+Math.abs(F.vy)+Math.abs(F.hoverVelocity)>1e-4||Math.abs(!!E.inside-F.hover)>.001;(c.speed>0&&!q||j||G.length>0||H||b)&&M&&N&&(K=requestAnimationFrame(aa))},ab=()=>{!K&&!O&&M&&N&&(L=performance.now(),K=requestAnimationFrame(aa))},ac=()=>{Y(),X(!1),_(),ab()};S.current=ac;let ad=b=>{let c=a.getBoundingClientRect(),d=b.clientX>=c.left&&b.clientX<=c.right&&b.clientY>=c.top&&b.clientY<=c.bottom,e=Math.max(1,Math.min(c.width,c.height));return{x:(b.clientX-c.left-c.width/2)/e,y:(c.top+c.height/2-b.clientY)/e,inside:d}},ae=a=>{if("touch"===a.pointerType&&!E.touch)return;let b=ad(a);E.x=b.x,E.y=b.y,E.inside=b.inside,ab()},af=a=>{let b=ad(a);if(!b.inside)return;E.x=b.x,E.y=b.y,E.inside=!0,E.touch="touch"===a.pointerType;let c=$.current;c.clickBurst&&!q&&(G.push({start:J,radius:Math.max(.04,.45*c.baseRadius)}),G.length>3&&G.shift()),ab()},ag=a=>{"touch"===a.pointerType&&(E.touch=!1,E.inside=!1,ab())},ah=()=>{E.inside=!1,ab()};window.addEventListener("pointermove",ae,{passive:!0}),window.addEventListener("pointerdown",af,{passive:!0}),window.addEventListener("pointerup",ag,{passive:!0}),window.addEventListener("pointercancel",ag,{passive:!0}),document.documentElement.addEventListener("pointerleave",ah);let ai=a=>{a.preventDefault(),O=!0,cancelAnimationFrame(K),K=0},aj=()=>V(a=>a+1);b.addEventListener("webglcontextlost",ai),b.addEventListener("webglcontextrestored",aj);let ak=new ResizeObserver(ac);ak.observe(a);let al=new IntersectionObserver(a=>{M=a.some(a=>a.isIntersecting),ab()});al.observe(a);let am=()=>{N="hidden"!==document.visibilityState,ab()};return document.addEventListener("visibilitychange",am),Y(),X(!1),ab(),()=>{if(cancelAnimationFrame(K),S.current=null,ak.disconnect(),al.disconnect(),window.removeEventListener("pointermove",ae),window.removeEventListener("pointerdown",af),window.removeEventListener("pointerup",ag),window.removeEventListener("pointercancel",ag),document.documentElement.removeEventListener("pointerleave",ah),document.removeEventListener("visibilitychange",am),b.removeEventListener("webglcontextlost",ai),b.removeEventListener("webglcontextrestored",aj),!c.isContextLost()){c.deleteVertexArray(r),c.deleteTexture(w),c.deleteFramebuffer(x),c.deleteVertexArray(t),c.deleteBuffer(u);let a=()=>{!(O||c.isContextLost())&&(e.forEach((a,b)=>{(!a.pending||f(a))&&(a.jobs.forEach(a=>{a&&(c.deleteShader(a.vertex),c.deleteShader(a.fragment),c.deleteProgram(a.program))}),a.programs.forEach(a=>a&&c.deleteProgram(a.program)),e.delete(b))}),e.size&&requestAnimationFrame(a))};a()}let a=()=>{T.current=0,b.isConnected||c.isContextLost()||c.getExtension("WEBGL_lose_context")?.loseContext()};b.isConnected?T.current=requestAnimationFrame(a):a()}},[U]),(0,d.jsx)("div",{ref:Q,className:`magic-rings${O?` ${O}`:""}`,style:P,children:(0,d.jsx)("canvas",{ref:R,className:"magic-rings__canvas","aria-hidden":"true"})})};function u(){let[a,b]=(0,e.useState)(!0);return(0,d.jsx)(f.N,{children:a&&(0,d.jsxs)(g.P.div,{initial:{clipPath:"circle(150% at 50% 50%)",opacity:1},exit:{clipPath:"circle(0% at 50% 50%)",opacity:.95},transition:{duration:1,ease:[.77,0,.175,1]},"aria-hidden":"true",className:"fixed inset-0 z-[9999] bg-[#030303] flex items-center justify-center select-none overflow-hidden",children:[(0,d.jsx)("div",{className:"absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none",children:(0,d.jsx)(t,{color:"#d3b8b8",colorTwo:"#ef4444",motion:"pulse",ringCount:6,speed:1,lineThickness:2.5,glow:1.5,hoverScale:1.2,clickBurst:!0,intro:!0,theme:"dark",className:"w-full h-full"})}),(0,d.jsx)("div",{className:"relative z-10 pointer-events-none flex flex-col items-center gap-2",children:(0,d.jsxs)(g.P.div,{initial:{opacity:0,scale:.9,y:12},animate:{opacity:1,scale:1,y:0},transition:{delay:.4,duration:.8,ease:"easeOut"},className:"text-center",children:[(0,d.jsx)("h1",{className:"font-syne font-bold text-2xl sm:text-3xl tracking-[0.25em] uppercase text-[#f1eee8] drop-shadow-[0_0_24px_rgba(239,68,68,0.45)]",children:"Dhruvi Modiya"}),(0,d.jsx)("p",{className:"font-mono text-[10px] sm:text-[11px] tracking-[0.4em] uppercase text-[#d3b8b8]/80 mt-1",children:"Frontend Engineer • 2025"})]})}),(0,d.jsxs)(g.P.div,{initial:{opacity:0},animate:{opacity:.6},transition:{delay:.7,duration:.6},className:"absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[9px] sm:text-[10px] tracking-[0.3em] text-[#888] uppercase pointer-events-none flex items-center gap-2",children:[(0,d.jsx)("span",{className:"w-1.5 h-1.5 rounded-full bg-[#ef4444] animate-ping"}),(0,d.jsx)("span",{children:"INITIALIZING EXPERIENCE"})]})]},"splash")})}},6203:(a,b,c)=>{Promise.resolve().then(c.bind(c,67959)),Promise.resolve().then(c.bind(c,8932)),Promise.resolve().then(c.bind(c,14049)),Promise.resolve().then(c.bind(c,93073)),Promise.resolve().then(c.bind(c,82858))},8932:(a,b,c)=>{"use strict";c.d(b,{MotionProvider:()=>e});var d=c(97954);let e=(0,d.registerClientReference)(function(){throw Error("Attempted to call MotionProvider() from the server but MotionProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"/Users/dhruvi.modiya/Documents/Projects/portfolio/components/providers/MotionProvider.tsx","MotionProvider");(0,d.registerClientReference)(function(){throw Error("Attempted to call useMotion() from the server but useMotion is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"/Users/dhruvi.modiya/Documents/Projects/portfolio/components/providers/MotionProvider.tsx","useMotion")},14049:(a,b,c)=>{"use strict";c.d(b,{default:()=>d});let d=(0,c(97954).registerClientReference)(function(){throw Error("Attempted to call the default export of \"/Users/dhruvi.modiya/Documents/Projects/portfolio/components/ui/MotionToggle.tsx\" from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"/Users/dhruvi.modiya/Documents/Projects/portfolio/components/ui/MotionToggle.tsx","default")},16953:(a,b,c)=>{"use strict";c.r(b),c.d(b,{default:()=>l,metadata:()=>k,viewport:()=>j});var d=c(75338);c(82704);var e=c(8932),f=c(67959),g=c(93073),h=c(14049),i=c(82858);let j={themeColor:"#030303"},k={title:"Dhruvi Modiya | Frontend Engineer",description:"Frontend Engineer with nearly 2 years of experience building scalable SaaS applications using React.js, Next.js, and TypeScript. Specializing in reusable UI architecture, complex state management, and responsive web experiences.",metadataBase:new URL("https://dhruvi.dev"),openGraph:{title:"Dhruvi Modiya | Frontend Engineer",description:"Frontend Engineer building scalable SaaS applications using React.js, Next.js, and TypeScript.",type:"website"},twitter:{card:"summary_large_image",title:"Dhruvi Modiya | Frontend Engineer"}};function l({children:a}){return(0,d.jsx)("html",{lang:"en",suppressHydrationWarning:!0,children:(0,d.jsx)("body",{children:(0,d.jsx)(e.MotionProvider,{children:(0,d.jsxs)(f.LenisProvider,{children:[(0,d.jsx)("a",{className:"skip-link",href:"#main",children:"Skip to content"}),(0,d.jsx)(g.default,{}),(0,d.jsx)(h.default,{}),(0,d.jsx)(i.default,{}),a]})})})})}},21389:(a,b,c)=>{"use strict";c.d(b,{LenisProvider:()=>h,x:()=>g});var d=c(21124),e=c(38301);c(25259);let f=(0,e.createContext)(null);function g(){return(0,e.useContext)(f)}function h({children:a}){let b=(0,e.useRef)(null);return(0,d.jsx)(f.Provider,{value:b.current,children:a})}},30411:(a,b,c)=>{"use strict";c.d(b,{default:()=>g});var d=c(21124),e=c(38301),f=c(68242);function g(){let a=(0,e.useRef)(null),{motionEnabled:b}=(0,f.y)();return(0,d.jsx)("div",{ref:a,className:"scroll-progress","aria-hidden":"true"})}},59347:(a,b,c)=>{Promise.resolve().then(c.bind(c,21389)),Promise.resolve().then(c.bind(c,68242)),Promise.resolve().then(c.bind(c,75979)),Promise.resolve().then(c.bind(c,30411)),Promise.resolve().then(c.bind(c,5447))},67959:(a,b,c)=>{"use strict";c.d(b,{LenisProvider:()=>e});var d=c(97954);(0,d.registerClientReference)(function(){throw Error("Attempted to call useLenis() from the server but useLenis is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"/Users/dhruvi.modiya/Documents/Projects/portfolio/components/providers/LenisProvider.tsx","useLenis");let e=(0,d.registerClientReference)(function(){throw Error("Attempted to call LenisProvider() from the server but LenisProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"/Users/dhruvi.modiya/Documents/Projects/portfolio/components/providers/LenisProvider.tsx","LenisProvider")},68242:(a,b,c)=>{"use strict";c.d(b,{MotionProvider:()=>g,y:()=>h});var d=c(21124),e=c(38301);let f=(0,e.createContext)({motionEnabled:!0,toggleMotion:()=>{}});function g({children:a}){let[b,c]=(0,e.useState)(!0),g=(0,e.useCallback)(()=>{c(a=>{let b=!a;return document.documentElement.setAttribute("data-motion",b?"on":"off"),b})},[]);return(0,d.jsx)(f.Provider,{value:{motionEnabled:b,toggleMotion:g},children:a})}function h(){return(0,e.useContext)(f)}},75680:(a,b,c)=>{Promise.resolve().then(c.t.bind(c,54160,23)),Promise.resolve().then(c.t.bind(c,31603,23)),Promise.resolve().then(c.t.bind(c,68495,23)),Promise.resolve().then(c.t.bind(c,75170,23)),Promise.resolve().then(c.t.bind(c,77526,23)),Promise.resolve().then(c.t.bind(c,78922,23)),Promise.resolve().then(c.t.bind(c,29234,23)),Promise.resolve().then(c.t.bind(c,12263,23)),Promise.resolve().then(c.bind(c,82146))},75979:(a,b,c)=>{"use strict";c.d(b,{default:()=>h});var d=c(21124),e=c(53519),f=c(30887),g=c(68242);function h(){let{motionEnabled:a,toggleMotion:b}=(0,g.y)();return(0,d.jsxs)("button",{className:"motion-toggle","aria-label":a?"Disable animations":"Enable animations","aria-pressed":!a,onClick:b,children:[a?(0,d.jsx)(e.A,{size:9}):(0,d.jsx)(f.A,{size:9}),(0,d.jsxs)("span",{children:["MOTION ",a?"ON":"OFF"]})]})}},82704:()=>{},82858:(a,b,c)=>{"use strict";c.d(b,{default:()=>d});let d=(0,c(97954).registerClientReference)(function(){throw Error("Attempted to call the default export of \"/Users/dhruvi.modiya/Documents/Projects/portfolio/components/ui/SplashScreen.tsx\" from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"/Users/dhruvi.modiya/Documents/Projects/portfolio/components/ui/SplashScreen.tsx","default")},88832:(a,b,c)=>{Promise.resolve().then(c.t.bind(c,81170,23)),Promise.resolve().then(c.t.bind(c,23597,23)),Promise.resolve().then(c.t.bind(c,36893,23)),Promise.resolve().then(c.t.bind(c,89748,23)),Promise.resolve().then(c.t.bind(c,6060,23)),Promise.resolve().then(c.t.bind(c,7184,23)),Promise.resolve().then(c.t.bind(c,69576,23)),Promise.resolve().then(c.t.bind(c,73041,23)),Promise.resolve().then(c.t.bind(c,51384,23))},90448:()=>{},93073:(a,b,c)=>{"use strict";c.d(b,{default:()=>d});let d=(0,c(97954).registerClientReference)(function(){throw Error("Attempted to call the default export of \"/Users/dhruvi.modiya/Documents/Projects/portfolio/components/ui/ScrollProgress.tsx\" from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"/Users/dhruvi.modiya/Documents/Projects/portfolio/components/ui/ScrollProgress.tsx","default")}};