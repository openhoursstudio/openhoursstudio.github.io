import{B as Vo,C as Ho,D as No,E as Go,F as qo,G as Yo,a as ho,b as vo,c as mo,d as go,e as uo,g as Ot,h as wo,i as xo,j as yo,k as bo,l as Bo,m as zo,n as ko,o as Qo,p as To,q as Mo,r as It,s as Oo,t as Do,u as ut,v as $e,w as we,x as Uo,y as Lo,z as Ro}from"./shared-VANOXMGP.js";import{a as Io,b as Eo,c as gt,d as Co}from"./shared-MXR7S33Q.js";import{a as Po,b as So,f as Fo,g as Et}from"./shared-JKMYXL47.js";import{a as lo,c as co,d as fo,e as W,f as mt,g as _e,h as Ao,i as po}from"./shared-K2MT5EZJ.js";import{a as Qt,c as Wt,f as jt,g as at,h as Jt}from"./shared-ULS3ZWYU.js";import{C as so,F as ht,G as Be,J as ro,L as Z,M as Tt,N as Oe,P as Mt,Q as io,R as vt,S as no,a as We,c as At,d as je,e as Kt,f as ke,g as Zt,h as Y,i as Ke,j as Fe,k as le,n as st,o as _t,p as $t,q as pt,r as $,s as eo,t as He,u as dt,v as to,w as oo,x as ce,y as ao}from"./shared-63BJBOTS.js";import{b as be,d as R,f as Me,i as Xt,k as Ze}from"./shared-ZYLOECWV.js";import{a as ze}from"./shared-QA6ZRUG5.js";import{fa as Se,h as Ht,hc as me,i as ye,l as Ve,la as Nt,na as ct,pa as Gt,sa as qt,wa as Yt,xb as ft,yb as pe}from"./shared-4WGKZ4YV.js";import"./shared-UMM5QLAE.js";function Wo(t){if(!t||t.byteLength<24)return null;let e=new DataView(t),a=8+e.getUint32(4,!0);return e.getUint32(0)!==1263096881||a<16||a>t.byteLength-8?null:t.slice(a)}function jo(t,e,a,o,s){let r=new Uint8Array(t.xyz.length);if(!e||!s)return{...t,guide:r};let f=t.xyz.length/3,d=[e,s],m=f,A=d.map(({attributes:{rig:x}},g)=>{let n=new Uint16Array(x.count);for(let p=0;p<x.count;p++){if(!g&&x.getX(p)<16)continue;let c=x.getY(p);(c===10||c===12||c===13)&&(n[p]=m++)}return n});if(m>=65535||m===f)return{...t,guide:r};let v=new Float32Array(3*m),i=new Int8Array(3*m),l=new Uint8Array(4*m),h=new Uint8Array(3*m);v.set(t.xyz),i.set(t.normals),l.set(t.skin);let u=Array.from(t.indices),w=[];for(let[x,g]of d.entries()){let{rig:n,position:p,normal:c,tint:y,guide:b}=g.attributes,B=A[x],k=g.index.array;for(let T=0;T<B.length;T++){let I=B[T];if(!I)continue;let V=p.getX(T),z=p.getY(T),E=p.getZ(T);v[3*I]=x?V:E-.95,v[3*I+1]=x?z+.046:(z-.764)/.93+.81,v[3*I+2]=x?-E-.025:V-2.28;let Q=c.array;i[3*I]=Q[3*T+(x?0:2)],i[3*I+1]=Q[3*T+1],i[3*I+2]=x?-Q[3*T+2]:Q[3*T],h.set(b.array.subarray(T*3,T*3+3),3*I),l[4*I]=n.getY(T)+20,l.set(y.array.subarray(T*4,T*4+3),4*I+1)}let O=[];for(let[T,I,V]of[[0,o,!1],[a,t.close||0,!0]]){let z=u.length;for(let S=T;S<T+I;S+=3){let P=t.indices[S],N=l[4*P];N>=12||N===7&&l[4*P+1]!==218||u.push(P,t.indices[S+1],t.indices[S+2])}let E=g.userData,Q=V&&E.near?E.end:0,M=Q?E.near:E.short,D=0;for(let S=Q;S<Q+M;S+=3){let P=B[k[S]];if(!P)continue;let N=B[k[S+1]],F=B[k[S+2]];if(!N||!F)return{...t,guide:r};u.push(P,N,F),D++}if(!D)return{...t,guide:r};O.push({offset:z,count:u.length-z})}w.push(O)}return{xyz:v,normals:i,skin:l,guide:h,ranges:w,indices:new Uint16Array(u),close:t.close}}var Jo=`
varying vec4 eyes;
uniform sampler2D houseMap;
uniform bool houseReady;
${ho}
${vo}
${mo}
// Shade the same scan under paper and the cooler street window. The
// street path is linear until the mist and final display transform.
vec3 underCanopy(vec3 p,vec3 N,vec3 V,vec3 L,vec3 key,vec3 fill,vec3 rim,float part){
  float id=floor(palette.z+.5);
  float door=max(0.,dot(N,normalize(vec3(.68,.038,.65))));
  float angle=max(0.,dot(N,V));
  vec2 uv=palette.xy,tile=vec2(mod(id,3.),floor(id/3.));
  vec3 ink=texture2D(houseMap,(tile+clamp(uv,.007,.993))/vec2(3.,2.)).rgb;
  // The bob tucks back under the cheek. Carry a dark side strand over
  // the trimmed portion of the original neck scan as the walker bows.
  if(abs(uv.x-.5)>.178&&uv.y>.58){
    float root=id==3.?.226:uv.x>.5?.333:.251;
    float shadow=smoothstep(root-.045,root+.053,abs(uv.x-.5))*smoothstep(.583,.764,uv.y);
    ink=mix(ink,min(ink,vec3(.147,.124,.109)),shadow);
  }
  vec3 glint=eyeSurface(ink,p,N,V,L,tile,id);
  float wrap=smoothstep(-.61,.88,dot(N,L));
  vec3 paper=id==3.?vec3(.119,.036,.026):vec3(.029,.086,.083);
  vec3 silk=paper*smoothstep(-.23,.84,N.y);
  float cheek=smoothstep(.26,.55,uv.y)*(1.-smoothstep(.68,.87,uv.y));
  vec3 keyColour=mix(vec3(1.,.91,.84),key,.27);
  vec3 wash=vec3(.241,.224,.228)+.42*fill+keyColour*wrap*.62
            +vec3(.124,.189,.214)*door+silk;
  float spec=clamp(dot(N,normalize(L+V)),0.,1.);
  float edge=(1.-angle)*(1.-angle);
  vec3 c=ink*ink*wash*(.77+.26*cheek);
  c+=keyColour*(.046*pow(spec,23.)+.023*pow(spec,65.))*(.21+.79*cheek);
  c+=.044*edge*rim+.057*vec3(1.,.43,.27)*ink*cheek;
  float hood=smoothstep(.18,.725,uv.y);
  float shadow=smoothstep(.7,.822,uv.y);
  vec3 pigment=sqrt(max(vec3(0.),c))*(.753+.16*hood-.21*shadow)+glint;
  pigment+=ink*vec3(.071,.016,.009)*hood*(1.-shadow);
  float jaw=smoothstep(.706,.862,uv.y)*(1.-smoothstep(.12,.28,abs(uv.x-.5)));
  float under=1.-smoothstep(-.62,.12,N.y);
  pigment*=1.-jaw*(.089+.231*under);
  // A gentle warm/cool split on the two planes, retaining the original
  // shadow along the far ear and the nape under the hair.
  pigment+=ink*cheek*(vec3(.051,.011,.002)*wrap+vec3(.0,.019,.047)*door);
  vec3 outHair=styleHair(pigment,ink,uv,id,p,N,V,L,keyColour,rim,part-20.,eyes.xyz);
  return outHair*outHair;
}
`;function wt(t){let{xyz:e,normals:a,indices:o,near:s,skin:r,dye:f,uv:d}=t,m=e.length/3,A=Math.min(65535-m,r?720:950),v={...t,close:0};if(A<=0)return v;let i=new Map,l=new Int32Array(s),h=new Int32Array(s),u=new Int32Array(128);for(let z=0;z<s;z++){let E=o[z],Q=o[z%3===2?z-2:z+1],M=E*3,D=Q*3,S=(e[M+1]+e[D+1])*.5;if(S<.66)continue;let P=r?r[4*E]:0;if(r){if(r[4*Q]!==P||!(P===1||P===3||P===7||P===8||P===9||P===11||P===22)||P===7&&(r[4*E+3]>=128||r[4*Q+3]>=128))continue}else if(!d[2*E]||!d[2*Q])continue;let N=Math.min(E,Q)*65536+Math.max(E,Q),F=i.get(N);if(F===void 0){i.set(N,z);continue}if(F<0){i.set(N,-1);continue}if(i.set(N,-z-1),o[F]!==Q)continue;let G=(a[M]*a[D]+a[M+1]*a[D+1]+a[M+2]*a[D+2])/16129;if(G<.28||G>.996)continue;let q=e[D]-e[M],oe=e[D+1]-e[M+1],X=e[D+2]-e[M+2],ae=q*q+oe*oe+X*X;if(ae<9e-6||ae>.016)continue;let L=r?P===22||P===7:S>1.37,K=Math.min(127,Math.floor(3100*(P===22?1.9:L?1:P===9?.36:.16)*Math.sqrt(ae*(1-G))));K&&(l[z]=F,h[z]=u[K],u[K]=z)}function w(z,E,Q){let M=o[z%3===0?z+2:z-1]*3,D=e[E]-e[M],S=e[E+1]-e[M+1],P=e[E+2]-e[M+2],N=e[Q]-e[M],F=e[Q+1]-e[M+1],G=e[Q+2]-e[M+2],q=S*G-P*F,oe=P*N-D*G,X=D*F-S*N;return(q*q+oe*oe+X*X)/Math.max(D*D+S*S+P*P,N*N+F*F+G*G)}let x=new Float32Array(A),g=new Int32Array(s/3),n=new Uint16Array(2*A),p=0;for(let z=127;z>0&&p<A;z--)for(let E=u[z];E&&p<A;E=h[E]){let Q=l[E],M=Math.floor(E/3),D=Math.floor(Q/3);if(M===D||g[M]||g[D])continue;let S=o[E],P=o[Q];if(i.get(Math.min(S,P)*65536+Math.max(S,P))!==-E-1)continue;let N=Math.min(w(E,3*S,3*P),w(Q,3*S,3*P));N<1e-6||(x[p]=.39*Math.sqrt(N),n[p*2]=S,n[p*2+1]=P,g[M]=(m+p)*3+E%3,g[D]=(m+p)*3+Q%3,p++)}if(!p)return v;function c(z,E){if(!z)return;let Q=new z.constructor((m+p)*E);return Q.set(z),Q}let y=c(e,3),b=c(a,3),B=c(f,3),k=c(d,2),O=c(r,4);for(let z=0;z<p;z++){let E=n[2*z],Q=n[2*z+1],M=m+z,D=E*3,S=Q*3,P=M*3,N=0,F=0,G=0;for(let L=0;L<3;L++){let j=e[S+L]-e[D+L];N+=j*a[D+L],F+=j*a[S+L];let K=a[D+L]+a[S+L];G+=K*K}let q=127/Math.sqrt(G),oe=Math.min(x[z],e[D+1]>1.37?.0016:.0032),X=N*N+F*F,ae=Math.min(.125/16129,oe/(127*Math.sqrt(2*X)));for(let L=0;L<3;L++){let j=a[D+L],K=a[S+L];y[P+L]=.5*(e[D+L]+e[S+L])+ae*(F*K-N*j),b[P+L]=Math.round((j+K)*q),B&&(B[P+L]=f[D+L]+f[S+L]+1>>1)}if(O)if(O[4*M]=r[4*E],r[4*E]===22){let L=r[4*E+3],j=r[4*Q+3],K=(r[4*E+1]+r[4*Q+1]<<3)+((L>>4)+(j>>4)+1>>1),te=(r[4*E+2]+r[4*Q+2]<<3)+((L&15)+(j&15)+1>>1);O[4*M+1]=K>>4,O[4*M+2]=te>>4,O[4*M+3]=(K&15)*16+(te&15)}else for(let L=1;L<4;L++)O[4*M+L]=r[4*E+L]+r[4*Q+L]+1>>1;else for(let L=0;L<2;L++)k[2*M+L]=d[2*E+L]+d[2*Q+L]+1>>1}let T=s+6*p,I=new Uint16Array(o.length+T);I.set(o);let V=o.length;for(let z=0;z<s;z+=3){let E=g[z/3],Q=E%3,M=o[z+Q],D=o[z+(Q+1)%3],S=o[z+(Q+2)%3];if(E){let P=Math.floor(E/3);I[V++]=M,I[V++]=P,I[V++]=S,I[V++]=P}else I[V++]=M;I[V++]=D,I[V++]=S}return{...t,xyz:y,normals:b,uv:k,dye:B,skin:O,indices:I,close:T}}var Xo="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HwAYACAAHwAgACcAGAAZACEAGAAhACAAGQAaACIAGQAiACEAGgAbACMAGgAjACIAGwAcACQAGwAkACMAHAAdACUAHAAlACQAHQAeACYAHQAmACUAHgAfACcAHgAnACYAJwAgACgAJwAoAC8AIAAhACkAIAApACgAIQAiACoAIQAqACkAIgAjACsAIgArACoAIwAkACwAIwAsACsAJAAlAC0AJAAtACwAJQAmAC4AJQAuAC0AJgAnAC8AJgAvAC4ALwAoADAALwAwADcAKAApADEAKAAxADAAKQAqADIAKQAyADEAKgArADMAKgAzADIAKwAsADQAKwA0ADMALAAtADUALAA1ADQALQAuADYALQA2ADUALgAvADcALgA3ADYAMQA4ADAAMgA4ADEAMwA4ADIANAA4ADMANQA4ADQANgA4ADUANwA4ADYAMAA4ADcAPwA5AEAAPwBAAEcAOQA6AEEAOQBBAEAAOgA7AEIAOgBCAEEAOwA8AEMAOwBDAEIAPAA9AEQAPABEAEMAPQA+AEUAPQBFAEQAPgACAEYAPgBGAEUAAgA/AEcAAgBHAEYARwBAAEgARwBIAE8AQABBAEkAQABJAEgAQQBCAEoAQQBKAEkAQgBDAEsAQgBLAEoAQwBEAEwAQwBMAEsARABFAE0ARABNAEwARQBGAE4ARQBOAE0ARgBHAE8ARgBPAE4ATwBIAFAATwBQAFcASABJAFEASABRAFAASQBKAFIASQBSAFEASgBLAFMASgBTAFIASwBMAFQASwBUAFMATABNAFUATABVAFQATQBOAFYATQBWAFUATgBPAFcATgBXAFYAVwBQAFgAVwBYAF8AUABRAFkAUABZAFgAUQBSAFoAUQBaAFkAUgBTAFsAUgBbAFoAUwBUAFwAUwBcAFsAVABVAF0AVABdAFwAVQBWAF4AVQBeAF0AVgBXAF8AVgBfAF4AXwBYAGAAXwBgAGcAWABZAGEAWABhAGAAWQBaAGIAWQBiAGEAWgBbAGMAWgBjAGIAWwBcAGQAWwBkAGMAXABdAGUAXABlAGQAXQBeAGYAXQBmAGUAXgBfAGcAXgBnAGYAZwBgAGgAZwBoAG8AYABhAGkAYABpAGgAYQBiAGoAYQBqAGkAYgBjAGsAYgBrAGoAYwBkAGwAYwBsAGsAZABlAG0AZABtAGwAZQBmAG4AZQBuAG0AZgBnAG8AZgBvAG4AaQBwAGgAagBwAGkAawBwAGoAbABwAGsAbQBwAGwAbgBwAG0AbwBwAG4AaABwAG8AdwBxAHgAdwB4AH8AcQByAHkAcQB5AHgAcgBzAHoAcgB6AHkAcwB0AHsAcwB7AHoAdAB1AHwAdAB8AHsAdQB2AH0AdQB9AHwAdgA7AH4AdgB+AH0AOwB3AH8AOwB/AH4AfwB4AIAAfwCAAIcAeAB5AIEAeACBAIAAeQB6AIIAeQCCAIEAegB7AIMAegCDAIIAewB8AIQAewCEAIMAfAB9AIUAfACFAIQAfQB+AIYAfQCGAIUAfgB/AIcAfgCHAIYAhwCAAIgAhwCIAI8AgACBAIkAgACJAIgAgQCCAIoAgQCKAIkAggCDAIsAggCLAIoAgwCEAIwAgwCMAIsAhACFAI0AhACNAIwAhQCGAI4AhQCOAI0AhgCHAI8AhgCPAI4AjwCIAJAAjwCQAJcAiACJAJEAiACRAJAAiQCKAJIAiQCSAJEAigCLAJMAigCTAJIAiwCMAJQAiwCUAJMAjACNAJUAjACVAJQAjQCOAJYAjQCWAJUAjgCPAJcAjgCXAJYAlwCQAJgAlwCYAJ8AkACRAJkAkACZAJgAkQCSAJoAkQCaAJkAkgCTAJsAkgCbAJoAkwCUAJwAkwCcAJsAlACVAJ0AlACdAJwAlQCWAJ4AlQCeAJ0AlgCXAJ8AlgCfAJ4AnwCYAKAAnwCgAKcAmACZAKEAmAChAKAAmQCaAKIAmQCiAKEAmgCbAKMAmgCjAKIAmwCcAKQAmwCkAKMAnACdAKUAnAClAKQAnQCeAKYAnQCmAKUAngCfAKcAngCnAKYAoQCoAKAAogCoAKEAowCoAKIApACoAKMApQCoAKQApgCoAKUApwCoAKYAoACoAKcArwCpALAArwCwALcAqQCqALEAqQCxALAAqgCrALIAqgCyALEAqwCsALMAqwCzALIArACtALQArAC0ALMArQCuALUArQC1ALQArgBzALYArgC2ALUAcwCvALcAcwC3ALYAtwCwALgAtwC4AL8AsACxALkAsAC5ALgAsQCyALoAsQC6ALkAsgCzALsAsgC7ALoAswC0ALwAswC8ALsAtAC1AL0AtAC9ALwAtQC2AL4AtQC+AL0AtgC3AL8AtgC/AL4AvwC4AMAAvwDAAMcAuAC5AMEAuADBAMAAuQC6AMIAuQDCAMEAugC7AMMAugDDAMIAuwC8AMQAuwDEAMMAvAC9AMUAvADFAMQAvQC+AMYAvQDGAMUAvgC/AMcAvgDHAMYAxwDAAMgAxwDIAM8AwADBAMkAwADJAMgAwQDCAMoAwQDKAMkAwgDDAMsAwgDLAMoAwwDEAMwAwwDMAMsAxADFAM0AxADNAMwAxQDGAM4AxQDOAM0AxgDHAM8AxgDPAM4AzwDIANAAzwDQANcAyADJANEAyADRANAAyQDKANIAyQDSANEAygDLANMAygDTANIAywDMANQAywDUANMAzADNANUAzADVANQAzQDOANYAzQDWANUAzgDPANcAzgDXANYA1wDQANgA1wDYAN8A0ADRANkA0ADZANgA0QDSANoA0QDaANkA0gDTANsA0gDbANoA0wDUANwA0wDcANsA1ADVAN0A1ADdANwA1QDWAN4A1QDeAN0A1gDXAN8A1gDfAN4A2QDgANgA2gDgANkA2wDgANoA3ADgANsA3QDgANwA3gDgAN0A3wDgAN4A2ADgAN8AAQA/AAIAPgADAAIAOgB3ADsAdgA8ADsAcgCvAHMArgB0AHMA+gDhAAYA+gAGAAUA4QDiAAcA4QAHAAYA4gDjAAAA4gAAAAcA4wDkAAEA4wABAAAA5ADlAD8A5AA/AAEA5QDmADkA5QA5AD8A5gDnADoA5gA6ADkA5wDoAHcA5wB3ADoA6ADpAHEA6ABxAHcA6QDqAHIA6QByAHEA6gDrAK8A6gCvAHIA6wDsAKkA6wCpAK8A7ADtAKoA7ACqAKkA7QDuAKsA7QCrAKoA7gDvAKwA7gCsAKsA7wDwAK0A7wCtAKwA8ADxAK4A8ACuAK0A8QDyAHQA8QB0AK4A8gDzAHUA8gB1AHQA8wD0AHYA8wB2AHUA9AD1ADwA9AA8AHYA9QD2AD0A9QA9ADwA9gD3AD4A9gA+AD0A9wD4AAMA9wADAD4A+AD5AAQA+AAEAAMA+QD6AAUA+QAFAAQAFAH7AOEAFAHhAPoA+wD8AOIA+wDiAOEA/QAVAfwA/AAVAeIA4gAVAeMA4wAVAf0A/QD+AOQA/QDkAOMA/gD/AOUA/gDlAOQAAAEWAf8A/wAWAeUA5QAWAeYA5gAWAQABAAEBAecAAAHnAOYAAQECAegAAQHoAOcAAwEXAQIBAgEXAegA6AAXAekA6QAXAQMBAwEEAeoAAwHqAOkABAEFAesABAHrAOoABQEGAewABQHsAOsABgEHAe0ABgHtAOwACgELAfEACgHxAPAACwEMAfIACwHyAPEADAENAfMADAHzAPIADQEOAfQADQH0APMADgEPAfUADgH1APQADwEQAfYADwH2APUAEAERAfcAEAH3APYAEQESAfgAEQH4APcAEgETAfkAEgH5APgAEwEUAfoAEwH6APkAMQEYAfsAMQH7ABQBGAEZAfwAGAH8APsAGQEaAf0AGQH9APwAGgEbAf4AGgH+AP0AGwEcAf8AGwH/AP4AHAEdAQABHAEAAf8AHQEeAQEBHQEBAQABHgEfAQIBHgECAQEBHwEgAQMBHwEDAQIBIAEhAQQBIAEEAQMBIQEiAQUBIQEFAQQBIgEjAQYBIgEGAQUBIwEkAQcBIwEHAQYBJAElAQgBJAEIAQcBJQEmAQkBJQEJAQgBJgEnAQoBJgEKAQkBJwEoAQsBJwELAQoBKAEpAQwBKAEMAQsBKQEqAQ0BKQENAQwBKgErAQ4BKgEOAQ0BKwEsAQ8BKwEPAQ4BLAEtARABLAEQAQ8BLQEuAREBLQERARABLgEvARIBLgESAREBLwEwARMBLwETARIBMAExARQBMAEUARMBPgExATABPgEyARgBPgEYATEBMgEZARgBMgEzARoBMgEaARkBMwEbARoBMwE0ARwBMwEcARsBNAEdARwBNAE1AR4BNAEeAR0BNQEfAR4BNQE2ASABNQEgAR8BNgEhASABNgE3ASIBNgEiASEBNwEjASIBNwE4ASQBNwEkASMBOAElASQBOAE5ASYBOAEmASUBOQEnASYBOQE6ASgBOQEoAScBOgEpASgBOgE7ASoBOgEqASkBOwErASoBOwE8ASwBOwEsASsBPAEtASwBPAE9AS4BPAEuAS0BPQEvAS4BPQE+ATABPQEwAS8BMwEyAT4BPgE9ATwBPAE7AToBOgE5ATgBOAE3ATYBNgE1ATQBNAEzAT4BPgE8AToBOgE4ATYBNgE0AT4BPgE6ATYBBwFGAT8BBwE/Ae0A7QA/AUAB7QBAAe4A7gBAAUEB7gBBAe8A7wBBAUIB7wBCAfAA8ABCAQoBQgFDAQoBCgFDAUQBCgFEAQkBCQFEAUUBCQFFAQgBCAFFAUYBCAFGAQcBRgFOAUcBRgFHAT8BPwFHAUgBPwFIAUABQAFIAUkBQAFJAUEBQQFJAUoBQQFKAUIBQgFKAUsBQgFLAUMBQwFLAUwBQwFMAUQBRAFMAU0BRAFNAUUBRQFNAU4BRQFOAUYBTgFWAU8BTgFPAUcBRwFPAVABRwFQAUgBSAFQAVEBSAFRAUkBSQFRAVIBSQFSAUoBSgFSAVMBSgFTAUsBSwFTAVQBSwFUAUwBTAFUAVUBTAFVAU0BTQFVAVYBTQFWAU4BVgFeAVcBVgFXAU8BTwFXAVgBTwFYAVABUAFYAVkBUAFZAVEBUQFZAVoBUQFaAVIBUgFaAVsBUgFbAVMBUwFbAVwBUwFcAVQBVAFcAV0BVAFdAVUBVQFdAV4BVQFeAVYBXgFmAV8BXgFfAVcBVwFfAWABVwFgAVgBWAFgAWEBWAFhAVkBWQFhAWIBWQFiAVoBWgFiAWMBWgFjAVsBWwFjAWQBWwFkAVwBXAFkAWUBXAFlAV0BXQFlAWYBXQFmAV4BZgFuAWcBZgFnAV8BXwFnAWgBXwFoAWABYAFoAWkBYAFpAWEBYQFpAWoBYQFqAWIBYgFqAWsBYgFrAWMBYwFrAWwBYwFsAWQBZAFsAW0BZAFtAWUBZQFtAW4BZQFuAWYBaAFnAW8BaQFoAW8BagFpAW8BawFqAW8BbAFrAW8BbQFsAW8BbgFtAW8BZwFuAW8B",Ko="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GAAhABkAGQAhACIAGQAiABoAGgAiACMAGgAjABsAGwAjACQAGwAkABwAHAAkACUAHAAlAB0AHQAlACYAHQAmAB4AHgAmACcAHgAnAB8AJwAvACgAJwAoACAAIAAoACkAIAApACEAIQApACoAIQAqACIAIgAqACsAIgArACMAIwArACwAIwAsACQAJAAsAC0AJAAtACUAJQAtAC4AJQAuACYAJgAuAC8AJgAvACcALwA3ADAALwAwACgAKAAwADEAKAAxACkAKQAxADIAKQAyACoAKgAyADMAKgAzACsAKwAzADQAKwA0ACwALAA0ADUALAA1AC0ALQA1ADYALQA2AC4ALgA2ADcALgA3AC8ANwA/ADgANwA4ADAAMAA4ADkAMAA5ADEAMQA5ADoAMQA6ADIAMgA6ADsAMgA7ADMAMwA7ADwAMwA8ADQANAA8AD0ANAA9ADUANQA9AD4ANQA+ADYANgA+AD8ANgA/ADcAOQA4AEAAOgA5AEAAOwA6AEAAPAA7AEAAPQA8AEAAPgA9AEAAPwA+AEAAOAA/AEAARwBPAEgARwBIAEEAQQBIAEkAQQBJAEIAQgBJAEoAQgBKAEMAQwBKAEsAQwBLAEQARABLAEwARABMAEUARQBMAE0ARQBNAEYARgBNAE4ARgBOAAIAAgBOAE8AAgBPAEcATwBXAFAATwBQAEgASABQAFEASABRAEkASQBRAFIASQBSAEoASgBSAFMASgBTAEsASwBTAFQASwBUAEwATABUAFUATABVAE0ATQBVAFYATQBWAE4ATgBWAFcATgBXAE8AVwBfAFgAVwBYAFAAUABYAFkAUABZAFEAUQBZAFoAUQBaAFIAUgBaAFsAUgBbAFMAUwBbAFwAUwBcAFQAVABcAF0AVABdAFUAVQBdAF4AVQBeAFYAVgBeAF8AVgBfAFcAXwBnAGAAXwBgAFgAWABgAGEAWABhAFkAWQBhAGIAWQBiAFoAWgBiAGMAWgBjAFsAWwBjAGQAWwBkAFwAXABkAGUAXABlAF0AXQBlAGYAXQBmAF4AXgBmAGcAXgBnAF8AZwBvAGgAZwBoAGAAYABoAGkAYABpAGEAYQBpAGoAYQBqAGIAYgBqAGsAYgBrAGMAYwBrAGwAYwBsAGQAZABsAG0AZABtAGUAZQBtAG4AZQBuAGYAZgBuAG8AZgBvAGcAbwB3AHAAbwBwAGgAaABwAHEAaABxAGkAaQBxAHIAaQByAGoAagByAHMAagBzAGsAawBzAHQAawB0AGwAbAB0AHUAbAB1AG0AbQB1AHYAbQB2AG4AbgB2AHcAbgB3AG8AdwB/AHgAdwB4AHAAcAB4AHkAcAB5AHEAcQB5AHoAcQB6AHIAcgB6AHsAcgB7AHMAcwB7AHwAcwB8AHQAdAB8AH0AdAB9AHUAdQB9AH4AdQB+AHYAdgB+AH8AdgB/AHcAeQB4AIAAegB5AIAAewB6AIAAfAB7AIAAfQB8AIAAfgB9AIAAfwB+AIAAeAB/AIAAhwCPAIgAhwCIAIEAgQCIAIkAgQCJAIIAggCJAIoAggCKAIMAgwCKAIsAgwCLAIQAhACLAIwAhACMAIUAhQCMAI0AhQCNAIYAhgCNAI4AhgCOAEMAQwCOAI8AQwCPAIcAjwCXAJAAjwCQAIgAiACQAJEAiACRAIkAiQCRAJIAiQCSAIoAigCSAJMAigCTAIsAiwCTAJQAiwCUAIwAjACUAJUAjACVAI0AjQCVAJYAjQCWAI4AjgCWAJcAjgCXAI8AlwCfAJgAlwCYAJAAkACYAJkAkACZAJEAkQCZAJoAkQCaAJIAkgCaAJsAkgCbAJMAkwCbAJwAkwCcAJQAlACcAJ0AlACdAJUAlQCdAJ4AlQCeAJYAlgCeAJ8AlgCfAJcAnwCnAKAAnwCgAJgAmACgAKEAmAChAJkAmQChAKIAmQCiAJoAmgCiAKMAmgCjAJsAmwCjAKQAmwCkAJwAnACkAKUAnAClAJ0AnQClAKYAnQCmAJ4AngCmAKcAngCnAJ8ApwCvAKgApwCoAKAAoACoAKkAoACpAKEAoQCpAKoAoQCqAKIAogCqAKsAogCrAKMAowCrAKwAowCsAKQApACsAK0ApACtAKUApQCtAK4ApQCuAKYApgCuAK8ApgCvAKcArwC3ALAArwCwAKgAqACwALEAqACxAKkAqQCxALIAqQCyAKoAqgCyALMAqgCzAKsAqwCzALQAqwC0AKwArAC0ALUArAC1AK0ArQC1ALYArQC2AK4ArgC2ALcArgC3AK8AtwC/ALgAtwC4ALAAsAC4ALkAsAC5ALEAsQC5ALoAsQC6ALIAsgC6ALsAsgC7ALMAswC7ALwAswC8ALQAtAC8AL0AtAC9ALUAtQC9AL4AtQC+ALYAtgC+AL8AtgC/ALcAuQC4AMAAugC5AMAAuwC6AMAAvAC7AMAAvQC8AMAAvgC9AMAAvwC+AMAAuAC/AMAAxwDPAMgAxwDIAMEAwQDIAMkAwQDJAMIAwgDJAMoAwgDKAMMAwwDKAMsAwwDLAMQAxADLAMwAxADMAMUAxQDMAM0AxQDNAMYAxgDNAM4AxgDOAIMAgwDOAM8AgwDPAMcAzwDXANAAzwDQAMgAyADQANEAyADRAMkAyQDRANIAyQDSAMoAygDSANMAygDTAMsAywDTANQAywDUAMwAzADUANUAzADVAM0AzQDVANYAzQDWAM4AzgDWANcAzgDXAM8A1wDfANgA1wDYANAA0ADYANkA0ADZANEA0QDZANoA0QDaANIA0gDaANsA0gDbANMA0wDbANwA0wDcANQA1ADcAN0A1ADdANUA1QDdAN4A1QDeANYA1gDeAN8A1gDfANcA3wDnAOAA3wDgANgA2ADgAOEA2ADhANkA2QDhAOIA2QDiANoA2gDiAOMA2gDjANsA2wDjAOQA2wDkANwA3ADkAOUA3ADlAN0A3QDlAOYA3QDmAN4A3gDmAOcA3gDnAN8A5wDvAOgA5wDoAOAA4ADoAOkA4ADpAOEA4QDpAOoA4QDqAOIA4gDqAOsA4gDrAOMA4wDrAOwA4wDsAOQA5ADsAO0A5ADtAOUA5QDtAO4A5QDuAOYA5gDuAO8A5gDvAOcA7wD3APAA7wDwAOgA6ADwAPEA6ADxAOkA6QDxAPIA6QDyAOoA6gDyAPMA6gDzAOsA6wDzAPQA6wD0AOwA7AD0APUA7AD1AO0A7QD1APYA7QD2AO4A7gD2APcA7gD3AO8A9wD/APgA9wD4APAA8AD4APkA8AD5APEA8QD5APoA8QD6APIA8gD6APsA8gD7APMA8wD7APwA8wD8APQA9AD8AP0A9AD9APUA9QD9AP4A9QD+APYA9gD+AP8A9gD/APcA+QD4AAAB+gD5AAAB+wD6AAAB/AD7AAAB/QD8AAAB/gD9AAAB/wD+AAAB+AD/AAABAQACAEcARgACAAMAQgBDAIcAhgBDAEQAggCDAMcAxgCDAIQAGgEFAAYAGgEGAAEBAQEGAAcAAQEHAAIBAgEHAAAAAgEAAAMBAwEAAAEAAwEBAAQBBAEBAEcABAFHAAUBBQFHAEEABQFBAAYBBgFBAEIABgFCAAcBBwFCAIcABwGHAAgBCAGHAIEACAGBAAkBCQGBAIIACQGCAAoBCgGCAMcACgHHAAsBCwHHAMEACwHBAAwBDAHBAMIADAHCAA0BDQHCAMMADQHDAA4BDgHDAMQADgHEAA8BDwHEAMUADwHFABABEAHFAMYAEAHGABEBEQHGAIQAEQGEABIBEgGEAIUAEgGFABMBEwGFAIYAEwGGABQBFAGGAEQAFAFEABUBFQFEAEUAFQFFABYBFgFFAEYAFgFGABcBFwFGAAMAFwEDABgBGAEDAAQAGAEEABkBGQEEAAUAGQEFABoBNAEaAQEBNAEBARsBGwEBAQIBGwECARwBHAECAQMBHAEDAR0BHQEDAR4BAwEEAR4BHgEEAQUBHgEFAR8BHwEFAQYBHwEGASABIAEGAQcBIAEHASEBIQEHAQgBIQEIASIBIgEIAQkBIgEJASMBIwEJAQoBIwEKASQBJAEKAQsBJAELASUBJQELAQwBJQEMASYBJgEMAQ0BJgENAScBJwENAQ4BJwEOASgBKAEOAQ8BKAEPASkBLAESARMBLAETAS0BLQETARQBLQEUAS4BLgEUARUBLgEVAS8BLwEVARYBLwEWATABMAEWARcBMAEXATEBMQEXARgBMQEYATIBMgEYARkBMgEZATMBMwEZARoBMwEaATQBTgE0ARsBTgEbATUBNQEbARwBNQEcATYBNgEcAR0BNgEdATcBNwEdAR4BNwEeATgBOAEeAR8BOAEfATkBOQEfASABOQEgAToBOgEgASEBOgEhATsBOwEhASIBOwEiATwBPAEiASMBPAEjAT0BPQEjASQBPQEkAT4BPgEkASUBPgElAT8BPwElASYBPwEmAUABQAEmAScBQAEnAUEBQQEnASgBQQEoAUIBQgEoASkBQgEpAUMBQwEpASoBQwEqAUQBRAEqASsBRAErAUUBRQErASwBRQEsAUYBRgEsAS0BRgEtAUcBRwEtAS4BRwEuAUgBSAEuAS8BSAEvAUkBSQEvATABSQEwAUoBSgEwATEBSgExAUsBSwExATIBSwEyAUwBTAEyATMBTAEzAU0BTQEzATQBTQE0AU4BWwFNAU4BWwFOATUBWwE1AU8BTwE1ATYBTwE2ATcBTwE3AVABUAE3ATgBUAE4ATkBUAE5AVEBUQE5AToBUQE6ATsBUQE7AVIBUgE7ATwBUgE8AT0BUgE9AVMBUwE9AT4BUwE+AT8BUwE/AVQBVAE/AUABVAFAAUEBVAFBAVUBVQFBAUIBVQFCAUMBVQFDAVYBVgFDAUQBVgFEAUUBVgFFAVcBVwFFAUYBVwFGAUcBVwFHAVgBWAFHAUgBWAFIAUkBWAFJAVkBWQFJAUoBWQFKAUsBWQFLAVoBWgFLAUwBWgFMAU0BWgFNAVsBWwFPAVwBTwFQAVwBUAFRAVwBUQFSAVwBUgFTAVwBUwFUAVwBVAFVAVwBVQFWAVwBVgFXAVwBVwFYAVwBWAFZAVwBWQFaAVwBWgFbAVwBDwFkAV0BDwFdASkBKQFdAV4BKQFeASoBKgFeAV8BKgFfASsBKwFfAWABKwFgASwBLAFgAWEBLAFhARIBEgFhAREBYQFiAREBEQFiAWMBEQFjARABEAFjAWQBEAFkAQ8BZAFsAWUBZAFlAV0BXQFlAWYBXQFmAV4BXgFmAWcBXgFnAV8BXwFnAWgBXwFoAWABYAFoAWkBYAFpAWEBYQFpAWoBYQFqAWIBYgFqAWsBYgFrAWMBYwFrAWwBYwFsAWQBbAF0AW0BbAFtAWUBZQFtAW4BZQFuAWYBZgFuAW8BZgFvAWcBZwFvAXABZwFwAWgBaAFwAXEBaAFxAWkBaQFxAXIBaQFyAWoBagFyAXMBagFzAWsBawFzAXQBawF0AWwBdAF8AXUBdAF1AW0BbQF1AXYBbQF2AW4BbgF2AXcBbgF3AW8BbwF3AXgBbwF4AXABcAF4AXkBcAF5AXEBcQF5AXoBcQF6AXIBcgF6AXsBcgF7AXMBcwF7AXwBcwF8AXQBfAGEAX0BfAF9AXUBdQF9AX4BdQF+AXYBdgF+AX8BdgF/AXcBdwF/AYABdwGAAXgBeAGAAYEBeAGBAXkBeQGBAYIBeQGCAXoBegGCAYMBegGDAXsBewGDAYQBewGEAXwBhAGMAYUBhAGFAX0BfQGFAYYBfQGGAX4BfgGGAYcBfgGHAX8BfwGHAYgBfwGIAYABgAGIAYkBgAGJAYEBgQGJAYoBgQGKAYIBggGKAYsBggGLAYMBgwGLAYwBgwGMAYQBjAGUAY0BjAGNAYUBhQGNAY4BhQGOAYYBhgGOAY8BhgGPAYcBhwGPAZABhwGQAYgBiAGQAZEBiAGRAYkBiQGRAZIBiQGSAYoBigGSAZMBigGTAYsBiwGTAZQBiwGUAYwBjgGNAZUBjwGOAZUBkAGPAZUBkQGQAZUBkgGRAZUBkwGSAZUBlAGTAZUBjQGUAZUBlgGZAZoBlgGaAZcBlwGaAZsBlwGbAZgBmQGcAZ0BmQGdAZoBmgGdAZ4BmgGeAZsBnAGfAaABnAGgAZ0BnQGgAaEBnQGhAZ4BogGlAaYBogGmAaMBowGmAacBowGnAaQBpQGoAakBpQGpAaYBpgGpAaoBpgGqAacBqAGrAawBqAGsAakBqQGsAa0BqQGtAaoBrgGxAbIBrgGyAa8BrwGyAbMBrwGzAbABsQG0AbUBsQG1AbIBsgG1AbYBsgG2AbMBtAG3AbgBtAG4AbUBtQG4AbkBtQG5AbYBugG9Ab4BugG+AbsBuwG+Ab8BuwG/AbwBvQHAAcEBvQHBAb4BvgHBAcIBvgHCAb8BwAHDAcQBwAHEAcEBwQHEAcUBwQHFAcIBxgHJAcoBxgHKAccBxwHKAcsBxwHLAcgByQHMAc0ByQHNAcoBygHNAc4BygHOAcsBzAHPAdABzAHQAc0BzQHQAdEBzQHRAc4B";function Zo(t,e){let{skin:a,indices:o,xyz:s,normals:r,near:f}=t,d=[],m=new Uint8Array(a.length/4);for(let x=f;x<e;x++)m[o[x]]=1;let A=x=>a[4*x]===9||a[4*x]===5&&(a[4*x+1]===218||a[4*x+1]===237),v=0;for(let x=0;x<f;x+=3)A(o[x])&&(v+=3);for(let x=0;x<m.length;x++)A(x)&&!m[x]&&d.push(x);if(v!==4800||d.length<834)return t;let i=new Uint16Array(v),l=0;function h(x,g,n,p){let c=atob(x),y=b=>c.charCodeAt(b)|c.charCodeAt(b+1)<<8;for(let b=0;b<n;b++){let B=d[g+b];for(let O=0;O<3;O++)s[3*B+O]=(y(9*b+2*O)<<16>>16)/12e3,r[3*B+O]=c.charCodeAt(9*b+6+O);let k=b>=406;a[4*B]=p,a[4*B+1]=k?237:218,a[4*B+2]=k?183:151,a[4*B+3]=k?152:119}for(let b=9*n;b<c.length;b+=2)i[l++]=d[g+y(b)]}h(Xo,0,368,9),h(Ko,368,466,5);function u(x,g){let n=x;for(let p=x;p<g;p+=3)A(o[p])||(o[n++]=o[p],o[n++]=o[p+1],o[n++]=o[p+2]);return o.set(i,n),n+i.length}u(0,f);let w=u(e,o.length);return{...t,close:w-e,indices:o.subarray(0,w)}}var rt=new Int16Array([8,-11,124,19,-336,-337,-222,4,288,-227,3,287,4,-20,119,1,-320,-339,-195,0,153,-200,0,150,-1,-25,112,-11,-292,-334,-167,1,65,-171,1,61,-6,-24,105,-16,-256,-324,-137,2,29,-142,1,26,-11,-18,96,-13,-212,-307,-107,0,18,-112,0,15,-15,-10,83,-5,-163,-280,-79,0,12,-82,0,10,-18,-2,64,4,-110,-240,-53,1,4,-54,0,6,-20,2,40,10,-53,-184,-26,0,-8,-27,0,-3,-21,4,13,10,4,-113,0,0,-13,0,0,-13,-21,4,-16,6,61,-32,26,-1,-13,27,0,-16,-20,4,-43,-1,117,53,52,-1,-22,54,1,-21,-18,5,-67,-10,169,136,80,-1,-47,82,1,-39,-17,6,-87,-17,217,213,108,0,-70,110,2,-62,-14,6,-103,-22,258,281,136,2,-87,140,4,-81,-12,2,-114,-24,290,338,164,5,-124,170,7,-115,-8,-4,-119,-23,310,384,194,11,-192,200,13,-182,-5,-11,-120,-20,313,416,225,22,-275,230,24,-267,-1,-16,-116,-14,301,429,253,39,-390,257,40,-377,2,-16,-110,-9,275,421,268,61,-603,273,61,-574,6,-10,-103,-5,240,390,266,85,-914,273,85,-880,10,-1,-95,-5,200,337,246,110,-1188,253,111,-1176,13,9,-86,-8,161,267,215,132,-1278,221,132,-1294,16,16,-73,-13,122,187,178,144,-1179,183,143,-1200,18,19,-55,-17,81,104,136,142,-1004,139,139,-1009,20,18,-30,-17,34,24,87,125,-820,89,121,-817,20,15,2,-9,-22,-51,34,98,-613,31,93,-616,20,13,37,6,-86,-118,-25,64,-369,-32,62,-379,18,13,71,25,-155,-179,-91,33,-122,-100,35,-129,17,13,99,41,-221,-231,-158,16,101,-167,18,96,15,12,118,50,-276,-275,-213,12,290,-221,13,282,13,8,127,49,-315,-307,-241,13,406,-249,12,398,11,-1,128,37,-335,-327,-241,10,401,-248,8,397]);var Ie=(t,e,a)=>{let o=Math.max(0,Math.min(1,(a-t)/(e-t)));return o*o*(3-2*o)};function Ue(t,e){let a=t*32,o=Math.floor(a),s=a-o,r=rt[(o-1&31)*12+e],f=rt[(o&31)*12+e],d=rt[(o+1&31)*12+e],m=rt[(o+2&31)*12+e];return .001*(f+.5*s*(d-r+s*(2*r-5*f+4*d-m+s*(3*(f-d)+m-r))))}function _o(t,e,a,o,s,r){let f=Ie(.54,.66,e)*(1-Ie(.915,.99,e)),d=Ue(e,a+2),m=Ie(.29,.54,e)*(1-Ie(.56,.69,e))+.62*(1-Ie(0,.09,e)+Ie(.88,.96,e)),A=d*(d<0?.56:.83)*(s+m*(1-s)),v=A<0?-.205:.097,i=Math.sin(A),l=1-Math.cos(A),h=(e-.25-Ie(.67,.86,e))*o,u=1-.66*(1-s)*(1-Ie(.8,.93,e)),w=Ue(e,a)*o*u,x=h+f*(w-h)+(1-f)*(.09*i+v*l),g=v*i-.09*l,n=Ue(e,a+1)*s,p=g+f*Math.max(.012*s,n-g);return t.set(p,x,A,r),p+Math.sqrt(.754**2-(x-r)**2)-.754}function $o(t,e,a){let o=.754+a-e.x,s=e.w-e.y,r=Math.hypot(o,s),f=(r*r+.357**2-.397**2)/(2*r),d=Math.sqrt(Math.max(0,.357**2+.03**2-f*f)),m=(f*o+d*s)/r,A=(f*s-d*o)/r;t.set(m+.092+e.x,A+e.y,Math.atan2(A,m)+Math.atan2(.03,.357),Math.atan2(s-A,o-m)-Math.atan2(.03,.397))}function ea(t,e){let a=Math.max(0,.018-Math.abs(t-e));return Math.min(t,e)-a*a/.072}function ta(){let t=new ze,e=new ze,a=new ze,o=new ze,s=new ze,r=new ze,f=-1,d,m;return{uniforms:{torso:{value:t},sleeve:{value:e},bootR:{value:a},bootL:{value:o},kneeR:{value:s},kneeL:{value:r}},pose(A,v,i){let l=Ie(.04,.4,i)-Ie(1.92,2.38,i);if(A===f&&d===v&&l===m)return;f=A,d=v,m=l;let h=1-l,u=v?1.17:1.11,w=A/u+.5*v,x=w-Math.floor(w),g=Ue(x,2)*h,n=.08*Math.sin(g),p=_o(a,x,6,1.1*u,h,-n),c=_o(o,(x+.5)%1,9,1.1*u,h,n),y=ea(ea(p,c),(Ue(x,1)-.025)*h);$o(s,a,y),$o(r,o,y);let b=Math.tanh((a.y-o.y)*4.2);t.set(Ue(x,0)*h+.019*b*l,y,Ue(x,3)*h-.58*g,g),e.set((.1+.93*Ue(x,4))*h,.64*Ue(x,5)*h,x*2*Math.PI,l)}}}var oa=`
void fittedSleeve(inout vec3 v,inout vec3 n,vec3 shoulder,vec3 hinge,
                  float opening,float reach,float pitch,float wave) {
  // The lower 90 mm carry the cuff. Keep this end exactly rigid with
  // the hand, and pin the cap into the rotating shoulder panel.
  float y=v.y-hinge.y;
  vec3 upper=v, nu=n;
  float pin=1.-smoothstep(.157,.299,y);
  pivot(upper.xy,nu.xy,shoulder.xy,opening*pin);
  pivot(upper.yz,nu.yz,shoulder.yz,reach*pin);
  if(y>=.17){v=upper;n=nu;return;}
  mat2 a=turn(opening),b=turn(reach),f=turn(pitch),g=turn(wave);
  vec3 joint=hinge-shoulder;
  joint.xy=a*joint.xy;
  joint.yz=b*joint.yz;
  joint+=shoulder;
  vec3 lower=v-hinge,nl=n;
  lower.yz=f*lower.yz; nl.yz=f*nl.yz;
  lower.xy=g*lower.xy; nl.xy=g*nl.xy;
  lower+=joint;
  if(y<=-.17){v=lower;n=nl;return;}

  vec3 a0=normalize(vec3(-.1746,-1.,.20635));
  vec3 a1=normalize(vec3(.015,-1.,-.27));
  vec3 axis0=vec3(1.,0.,0.),axis1=axis0;
  a0.xy=a*a0.xy; a0.yz=b*a0.yz;
  axis0.xy=a*axis0.xy; axis0.yz=b*axis0.yz;
  a1.yz=f*a1.yz; a1.xy=g*a1.xy;
  axis1.xy=g*axis1.xy;

  // The arc is tangent to both shafts. Its distance from the joint
  // depends on flexion, so a straight sleeve has no artificial bend.
  float h=clamp(-y/.142,-1.,1.);
  vec3 sum=a1+a0,delta=a1-a0;
  float c=max(.14,.5*length(sum));
  float s=max(.001,.5*length(delta));
  vec3 mid=sum*(.5/c),inside=delta*(.5/s);
  float theta=h*atan(s,c);
  vec2 cs=vec2(cos(theta),sin(theta));
  vec3 tangent=cs.x*mid+cs.y*inside;
  float radius=.147*c/s;
  vec3 center=joint+radius*cs.y*mid+.147*((1.-c*cs.x)/s)*inside;
  center+=max(0.,abs(y)-.142)*1.036*(y>0.?-a0:a1);

  // Rotate each ring without collapsing its cross-section. Compress
  // only cloth inside the crook when the opening is smaller than its
  // thickness. Keep the outer elbow taut as it rounds the corner.
  vec3 bx=mix(axis0,axis1,.5+.5*h);
  bx=normalize(bx-tangent*dot(tangent,bx));
  vec3 bz=cross(tangent,bx);
  vec3 line=hinge+y*(y>0.?vec3(.1746,1.,-.20635):vec3(-.015,1.,.27));
  vec3 offset=bx*(v.x-line.x)+bz*(v.z-line.z);
  vec3 radial=cs.x*inside-cs.y*mid;
  float crease=max(0.,dot(offset,radial));
  offset-=radial*max(0.,crease-.51*radius)*.78;
  vec3 roll=normalize(bx*n.x-tangent*n.y+bz*n.z);
  float hard=smoothstep(.129,.17,abs(y));
  v=mix(center+offset,y>0.?upper:lower,hard);
  n=normalize(mix(roll,y>0.?nu:nl,hard));
}
`;var aa=`
void flexDigit(inout vec3 p,inout vec3 n,vec2 axis,float angle){
  float c=cos(angle),s=sin(angle);
  mat2 joint=mat2(c,-s,s,c);
  p.yz=joint*(p.yz-axis)+axis;
  n.yz=joint*n.yz;
}
void swingDigits(inout vec3 p,inout vec3 n,float wave,float t){
  if(p.y>.788)return;
  // Work distal to proximal so each child rotates about the parent
  // phalanx. The little finger folds the farthest in the resting pose.
  float y=p.y;
  float thumb=smoothstep(-.216,-.198,p.x)*smoothstep(.71,.73,y);
  float f=clamp((p.x+.249)*26.,-1.,1.);
  float root=.744+.005*f*f-.002*f;
  float span=.075-.012*f*f+.006*f;
  float u=(root-y)/span;
  float lag=sin(7.4*t+1.42*f);
  float close=mix(.92-.21*f,.317+.084*lag-.026*f,wave)*(1.-thumb);
  flexDigit(p,n,vec2(root-.735*span,-.071),.265*close*smoothstep(.68,.85,u));
  flexDigit(p,n,vec2(root-.453*span,-.072),.512*close*smoothstep(.38,.56,u));
  flexDigit(p,n,vec2(root,-.073),.413*close*smoothstep(-.05,.16,u));
  p.x-=f*max(0.,u)*mix(.013,.0026+.002*lag,wave);
  // Opposition: the thumb swings inwards across the thenar pad.
  float oppose=thumb*(1.-smoothstep(.747,.786,y));
  p.x-=oppose*(.014-.012*wave);
  p.z+=oppose*(.019-.015*wave);
}
void umbrellaPressure(inout vec3 p,float load){
  // The outer ridges tense as the walker bows. Contact vertices and
  // the heel of the hand stay fixed to the shaft and cuff respectively.
  float u=(p.y-1.111)/.144;
  vec2 radial=p.xz-vec2(.188-.025*u,-.268+.032*u);
  float pad=length(radial)-(.016+.002*u);
  p.xz-=radial*(.024*load*smoothstep(.003,.013,pad)*(1.-smoothstep(.019,.031,pad)));
}

void commuterCut(inout vec3 p,vec3 rest,float zone,vec3 ink){
  if(zone==7.&&ink.r>.78&&ink.r<.9&&abs(rest.x)<.057){
    // Taper the six-sided neck into the collar under the jaw.
    p.x*=.81+.085*smoothstep(1.47,1.53,rest.y);
    p.z=mix(p.z,-.091,.14);
  }
  if(zone==1.||zone==3.||zone==8.||zone==9.){
    float outside=smoothstep(.072,.246,abs(rest.x));
    float seam=smoothstep(1.23,1.34,rest.y)*(1.-smoothstep(1.39,1.437,rest.y));
    // A raglan slope at the shoulder, slimmer through the sleeve, with
    // the cuff, free hand and elbow still on one continuous arm axis.
    float pin=zone==1.?smoothstep(1.135,1.314,rest.y):1.;
    p.x-=sign(rest.x)*.033*pin*outside;
    if(zone==3.)p.x+=.011*smoothstep(1.208,1.344,rest.y);
    if(zone==1. && rest.y>1.195){
      float scarf=float((ink.r>.61&&ink.g<.29)||(ink.r<.14&&ink.b>.34));
      p.y-=scarf*.009*smoothstep(1.273,1.414,rest.y);
      p.x+=rest.x*.054*(1.-scarf)*smoothstep(1.195,1.319,rest.y);
    }
    p.y-=.013*seam*outside;
    if(zone==1.&&((ink.r>.61&&ink.g<.29)||(ink.r<.14&&ink.b>.34))){
      p.x*=.9;
      p.y+=.013*smoothstep(1.344,1.43,rest.y);
    }
  }
  if(zone==11.)p.x*=.92;
}
`,sa=`
float hemShade(float d,float width){
  float x=d/width;
  return 1./(1.+x*x);
}
vec3 raincoat(vec3 colour,vec3 p,float zone,vec3 coat,float rim,float day){
  bool red=(coat.r>.60&&coat.g<.3)||(day>.5&&coat.r<.14&&coat.b>.34);
  float x=abs(p.x);
  float y=p.y;
  float front=1.-smoothstep(-.144,-.018,p.z);
  // Tension folds converge at the armhole. Softer diagonal compression
  // folds gather at the elbow instead of stopping at a cylindrical seam.
  if(zone==3.||zone==8.||(zone==1.&&!red&&p.x>.166&&y>.965)){
    float arm=x-.228;
    float hem=y-1.075;
    float crease=hem-.61*arm+.353*p.z+.009*sin(49.*p.z);
    float band=hemShade(hem,.078);
    float fold=.5+.5*cos(126.*crease+1.16*sin(79.*hem+13.*p.z));
    float cuff=zone==1.?1.134:.856;
    float edge=hemShade(y-cuff,.013);
    float hollow=1.-smoothstep(.077,.132,abs(arm));
    colour*=.85+.14*rim-band*(.09+.28*fold*fold)*hollow-.18*edge;
    float crook=hemShade(crease+.02,.009)+.62*hemShade(crease-.026,.005);
    colour*=1.-.111*crook*hollow;
    colour+=vec3(.012,.009,.007)*band*(1.-fold);
  }else if(zone==1.&&!red){
    // AO and contact where the two layers of scarf cross the yoke.
    float knot=hemShade(y-1.361,.064)*hemShade(x,.148);
    float lapel=x-(y-1.113)*.466;
    float welt=hemShade(lapel,.006)*smoothstep(1.14,1.177,y);
    float strap=p.x+(y-1.165)*.775;
    float hem=hemShade(y-1.211,.008);
    float shadow=hemShade(strap-.017,.022);
    float end=hemShade(p.x+.068,.052)*smoothstep(.997,1.048,y);
    float tension=hemShade(y-1.052,.078)*(.48+.52*cos(91.*y+23.*x));
    float occ=.52*knot+.24*welt+.18*hem+.26*shadow+.42*end;
    colour*=max(.31,1.-front*occ-.29*tension);
    if(coat.g<.209&&coat.r<.34){
      float edge=hemShade(abs(strap)-.014,.0022);
      float stitch=smoothstep(.29,.63,cos(835.*y))*(1.-smoothstep(.002,.005,fwidth(y)));
      colour+=edge*(.009+.031*stitch)*vec3(1.,.48,.21);
    }
  }
  if(red||zone==11.){
    float flow=y*162.+6.*sin(19.*p.x+4.*y)+37.*p.z;
    if(zone==11.)flow=179.*p.x-27.*y+3.*sin(21.*y);
    float fold=.5+.5*cos(flow);
    colour*=.79+.12*fold-.16*fold*fold*fold;
    colour*=1.-.37*hemShade(y-1.364,.031);
    colour+=vec3(.022,.007,.005)*fold;
  }else if(coat.b>coat.r){
    colour*=mix(vec3(.48,.589,.69),vec3(.76,.81,.82),day);
  }
  return colour;
}

vec3 streetHand(vec3 c,vec3 p,float zone,vec3 ink,vec3 n,vec3 v,vec3 key){
  // Rest-space finger pads and transverse folds stay with the skin as
  // the wave changes angle. Fade subpixel creases outside close shots.
  float span=fwidth(p.y);
  float fine=1.-smoothstep(.0011,.0038,span);
  float light=max(0.,dot(n,key));
  float grazing=1.-abs(dot(n,v));
  c*=.678+.225*light;
  c+=vec3(.027,.008,.006)*grazing;
  if(zone==9.){
    float x=p.x+.249;
    float s=p.y-.754;
    float palm=1.-smoothstep(.032,.045,abs(x));
    float web=hemShade(s+.014,.012)*palm;
    float arc=hemShade(s-.005-7.*x*x-.16*x,.00086);
    float thumb=hemShade(x-.013+.72*s-24.*s*s,.001);
    float saddle=hemShade(x-.022,.016)*hemShade(s-.017,.021);
    float heart=hemShade(s-.016+7.*x*x+.14*x,.0012)*hemShade(x+.009,.019);
    float crease=(arc+.86*thumb+heart)*palm*hemShade(s-.016,.029);
    float f=clamp(x*26.,-1.,1.);
    float u=(.744+.005*f*f-.002*f-p.y)/(.075-.012*f*f+.006*f);
    float middle=hemShade(u-.45,.02)+.49*hemShade(u-.41,.011)+.82*hemShade(u-.735,.014);
    float tip=smoothstep(.71,1.,u);
    c*=1.-.248*web-.273*crease*fine-.218*middle*fine;
    c+=vec3(.046,.009,.004)*(saddle+.84*tip+.56*hemShade(u-.46,.18));
    c*=.74+.26*smoothstep(.0,.03,.817-p.y);
  }else{
    vec2 offset=p.xz-vec2(.188,-.268)-vec2(-.025,.032)*((p.y-1.111)/.144);
    float shaft=length(offset);
    c*=.44+.56*smoothstep(.016,.039,shaft);
    if(ink.r>.91){
      float sheen=pow(max(.0,dot(n,normalize(v+key))),31.);
      c+=vec3(.04,.025,.023)+vec3(.164,.116,.096)*sheen;
    }else{
      // The flexor creases and the dorsal joint follow the changing
      // radius of the hand. Attenuate the minute folds in long shots.
      float fingers=smoothstep(-.004,.015,-offset.y);
      float joint=offset.x-.023-.29*(offset.y+.021);
      float folds=hemShade(joint,.00063)+.58*hemShade(joint-.002,.00044);
      float between=abs(fract((p.y-1.196)*57.5)-.5);
      c*=1.-fingers*(.21*folds*fine+.32*hemShade(between-.5,.099));
      c+=vec3(.048,.009,.006)*hemShade(joint,.008)*fingers;
      c*=.62+.38*smoothstep(1.178,1.215,p.y);
    }
  }
  return c;
}
`;var xt=Math.PI*2;function ra(t,e){return Math.max(0,Math.min(1,(t-(e?.51:1.66))/(e?2.77:3.06)))}function ia(t,e){let a=ra(t,e),o=e?.73/2.77:-.48/3.06;return Math.asin(o*(1-Math.cos(xt*a))/1.1)}function et(t,e,a=0){let o=ra(t,a),s=a?.73:-.48,r=(a?.33:-.58)+s*(o-Math.sin(xt*o)/xt),f=a?2.77:3.06,d=s/(f*1.1),m=0;if(o>0)for(let v=0;v<8;v++){let i=d*(1-Math.cos(xt*o*Ja[v]));m+=Xa[v]*(1-Math.sqrt(1-i*i))}let A=(a?-14.05:-3.6)+1.1*(t-o*f*m);return e.set(r,a?1.49:1.42,A)}var Ja=[.01985507175123,.10166676129319,.23723379504184,.40828267875218,.59171732124782,.76276620495816,.89833323870681,.98014492824877],Xa=[.050614268145188,.111190517226687,.156853322938944,.181341891689181,.181341891689181,.156853322938944,.111190517226687,.050614268145188];function na(t,e,a,o,s,r){if(!(e instanceof ArrayBuffer)||e.byteLength<8||!a.footTime)return!1;let f=new DataView(e),d=f.getUint16(4,!0),m=f.getUint16(6,!0),A=xo(e,1263747377,13,d,m);if(!A)return!1;let v=new le,i=new Float32Array(d*3),l=new Int8Array(d*3),h=new Uint8Array(d*4);for(let k=0,O=8;k<d;k++,O+=13){for(let T=0;T<3;T++)i[3*k+T]=f.getInt16(O+2*T,!0)/12e3,l[3*k+T]=f.getInt8(O+6+T);for(let T=0;T<4;T++)h[4*k+T]=f.getUint8(O+9+T)}let u=Zo(wt({xyz:i,normals:l,skin:h,near:m*3,indices:A}),A.length),w=s&&It(s),x=Wo(r),g=jo(u,w,A.length,m*3,x&&It(x));v.setAttribute("guide",new Y(g.guide,3,!0)),v.setIndex(new Y(g.indices,1)),v.setAttribute("position",new Y(g.xyz,3)),v.setAttribute("normal",new Y(g.normals,3,!0)),v.setAttribute("skin",new Y(g.skin,4)),v.boundingSphere=new Fe(new R(0,1,-1.6),13.76);let n=a.afterRain??{value:0},p=ta(),c=zo(),y=new R,b=new Z({uniforms:{...a,...p.uniforms,...c.uniforms,...yo(),greet:a.greet??{value:-1},afterRain:n,meetHeight:{value:0},laneYaw:{value:0},nightLine:Qt.walker,dayLine:Qt.morning,chest:{value:y}},side:ye,vertexShader:`
      uniform vec4 torso,sleeve,bootR,bootL,kneeR,kneeL;
      ${Qo}
      ${bo}
      ${Mo}
      ${uo}
      ${ko}
      ${aa}
      uniform vec4 nightLine,dayLine;
      uniform float footTime,greet,afterRain;
      uniform float meetHeight,laneYaw;
      uniform vec3 chest;
      attribute vec4 skin;
      varying vec3 p,N,coat,local;
      flat varying float part;
      varying float fade;
      mat2 turn(float a){
        float c=cos(a),s=sin(a);
        return mat2(c,s,-s,c);
      }

      // The wrist turns before the elbow unbends. The umbrella is carried
      // through the torso bend, then settles with the weight of the canopy.
      float gesture(float start,float ready,float release,float end){
        return smoothstep(start,ready,greet)*(1.-smoothstep(release,end,greet));
      }
      void pivot(inout vec2 p,inout vec2 n,vec2 centre,float angle){
        mat2 m=turn(angle);
        p=m*(p-centre)+centre;
        n=m*n;
      }
      ${oa}
      void main(){
        float t=clamp(footTime,0.,13.15);
        float stepAngle=sleeve.z;
        float path=chest.z;
        float side=1.-2.*afterRain;
        float pause=sleeve.w;
        float regard=gesture(.061,.407,1.78,2.26);
        float face=-side*clamp(atan(cameraPosition.x-chest.x,max(.1,cameraPosition.z-path)),-.79,.79);
        float listen=gesture(.07,.51,1.73,2.18);
        float bow=gesture(.48,.909,1.01,1.49);
        if(afterRain>.5)bow=1.18*gesture(.17,.53,.68,1.19);
        float lift=torso.y+.003*pause*sin(4.*greet);
        float lean=torso.x;
        vec3 v=position,n=normal;
        local=position;
        float zone=skin.x;
        part=zone;
        palette=patchUV(skin.yzw/255.,3.+2.*afterRain);
        if(part>=30.){
          palette.z=3.+afterRain;
          eyes=vec4(0.);
        }
        if(zone==22.)zone=7.;
        coat=skin.yzw/255.;
        if(afterRain>.5){
          // A second cut of the same articulated figure. Short honey trench,
          // dark indigo scarf, dark hair and opposite umbrella hand.
          if(zone==1.||zone==3.||zone==8.){
            if(zone==1.){
              float cut=1.-smoothstep(.54,.98,v.y);
              v.y+=.171*cut;
              v.z*=1.+.11*cut;
            }
            if(coat.b>coat.r)coat*=vec3(1.92,1.27,.69);
            else if(coat.r>.61&&coat.g<.27)coat=vec3(.098,.24,.37);
          }else if(zone==11.){
            coat=coat.g>.38 ? vec3(.78,.77,.59) : vec3(.109,.27,.39);
          }else if(part==7.&&coat.r<.3&&(v.z>-.179||v.y>1.583)){
            coat=vec3(.35,.341,.326);
            v.x*=1.06;
            v.y-=.074*(1.-smoothstep(1.46,1.63,v.y));
          }
        }
        streetDrape(v,n,zone);
        if(zone==2.){
          vec4 boot=v.x<0. ? bootR : bootL;
          vec4 knee=v.x<0. ? kneeR : kneeL;
          if(v.y<.108){
            pivot(v.yz,n.yz,vec2(.092,0.),boot.z);
            v.yz+=boot.xy;
          }else{
            float upper=smoothstep(.334,.564,v.y);
            mat2 hinge=turn(mix(knee.z,knee.w,upper));
            v.yz=hinge*(v.yz-vec2(.449,-.03))+knee.xy;
            n.yz=hinge*n.yz;
            v.x+=lean*smoothstep(.15,.84,position.y);
          }
        }else{
          if(zone==1.){
            // Follow the thigh beneath each side. The centre of the coat
            // bridges the two knees instead of clipping the advancing leg.
            float hem=clamp((.846-v.y)/.312,0.,1.);
            float dr=kneeR.y-bootR.w,dl=kneeL.y-bootL.w;
            float drape=mix(dr,dl,smoothstep(-.148,.148,v.x));
            float bridge=mix(min(dr,dl),max(dr,dl),smoothstep(-.064,.064,v.z));
            float centre=1.-smoothstep(0.,.175,abs(v.x));
            v.z+=hem*.8*mix(drape,bridge,centre);
          }else if(zone==3. || zone==8. || zone==9.){
            float raise=gesture(.14,.62,1.61,2.19);
            float bend=gesture(.19,.65,1.68,2.11);
            float beat=8.6-2.32*afterRain;
            float wave=gesture(.49,.68,1.44,1.78)*sin((greet-.59)*beat);
            if(afterRain>.5){
              raise=.75*gesture(.49,.97,1.47,2.01);
              bend=gesture(.55,.95,1.55,1.96);
            }
            vec3 elbow=vec3(-.253,1.075,.008);
            vec3 shoulder=vec3(-.209,1.327,-.044);
            float abduction=-.57*raise;
            float swingArm=sleeve.x+.52*raise;
            if(zone==3.){
              fittedSleeve(v,n,shoulder,elbow,abduction,swingArm,
                swingArm+sleeve.y+2.12*bend,.11*bend+.24*wave);
            }else{
              // Two joint chain: preserve the elbow's position under the
              // upper arm transform, rotate the forearm independently.
              if(zone==9.){
                swingDigits(v,n,bend,greet);
                float past=sin((greet-.67)*beat);
                float rest=1.-bend;
                pivot(v.xz,n.xz,vec2(-.249,-.066),1.07*rest);
                pivot(v.xy,n.xy,vec2(-.249,.808),(.098*past-.047)*bend);
              }
              v-=elbow;
              pivot(v.yz,n.yz,vec2(0.),swingArm+sleeve.y+2.12*bend);
              pivot(v.xy,n.xy,vec2(0.),.11*bend+.24*wave);
              elbow-=shoulder;
              elbow.xy=turn(abduction)*elbow.xy;
              elbow.yz=turn(swingArm)*elbow.yz;
              v+=elbow+shoulder;
            }
          }else if(zone==4.){
            v.z+=.027*sin(stepAngle-.53);
            v.y+=.008*sin(2.*stepAngle-.68);
          }else if(zone==7.||zone>=12.){
            float joint=zone==7.?2.:zone==12.?7.:zone==13.?3.:zone-6.;
            vec3 q=vec3(v.x,v.y-1.554,-v.z-.124),nn=vec3(n.xy,-n.z);
            vec4 line=mix(nightLine,dayLine,afterRain);
            float lateral=sign(q.x);
            float blink=max(blinkCycle(t,3.91*afterRain)*(1.-regard),
              blinkAt(greet,mix(.862,.517,afterRain)+.004*lateral));
            float smile=.082+gesture(.09,.435,1.37,2.26)*.55;
            float notice=gesture(.036,.203,.336,.641);
            float brow=.037+.53*notice*(1.+.22*lateral)+.085*regard-.13*bow;
            // The saccade leads the neck. As the head catches up, leave
            // both pupils facing the visitor, not twice the turn angle.
            float look=gesture(.0,.122,1.688,1.829);
            float incline=meetHeight;
            float aimY=look*incline;
            if(joint==7.){
              float dx=.00136*glance(t)*(1.-regard)+
                  .00326*face*(look-.69*regard)+.00023*side*notice;
              q.x+=dx;
              q.z-=.41*dx*lateral;
              q.y+=.0061*aimY-.00125*bow+.00023*notice;
            }
            if(part==14.){
              // A wider inner root, a small arch and a finer descending
              // tail. Stretch around the middle of each existing brow.
              float x=abs(q.x);
              float core=smoothstep(.012,.022,x)*(1.-smoothstep(.034,.051,x));
              q.y+=(q.y-.010)*(.57+.19*core)-.0037+
                    .0011*smoothstep(.020,.036,x)-.0019*smoothstep(.035,.052,x);
              q.z+=.00047;
            }
            vec4 mood = vec4(blink,.153+.205*bow+.209*smile-.092*notice,brow,smile);
            vec3 shift = part==22. ? retarget(q,line,mood):vec3(0.);
            if(part>=30.){
              vec2 target=vec2(.0032*glance(t)*(1.-regard)+.009*face*(look-.69*regard),
                               -.019*aimY+.002*bow);
              mood.w*=.58;
              articulate(q,nn,line,mood,part-20.,target,t);
              q*=portraitScale(palette.z)*.939;
              q.y+=.006;
            }else expression(q,nn,joint,line,mood);
            q+=shift;
            if(part==12.||part==15.||part==16.||part==20.){
              // Taper the outer corners without shrinking the iris.
              float r=abs(q.x)-.031;
              q.x-=lateral*r*.118*smoothstep(.006,.016,abs(r));
            }
            v=vec3(q.x,q.y+1.554,-q.z-.124);
            n=vec3(nn.xy,-nn.z);
            float track=face*(regard-.46*listen)+side*laneYaw*regard;
            float rise=.047*gesture(1.056,1.254,1.453,1.871);
            pivot(v.xz,n.xz,vec2(0.,-.085),track+.014*side*glance(t-.16)*(1.-regard));
            pivot(v.yz,n.yz,vec2(1.447,-.085),-.115*bow+.017*regard+.52*regard*incline+
              rise+.013*sin(stepAngle+.25)*(1.-pause));
            pivot(v.xy,n.xy,vec2(0.,1.456),-.054*listen-.019*notice);
          }
          if(zone==5. || zone==6.){
            // Counter-rotate the canopy at the grip as the passer nods.
            vec3 grip=vec3(.16,1.23,-.24);
            float follow=gesture(.63,.975,1.04,1.41);
            if(afterRain>.5)follow=1.18*gesture(.21,.58,.72,1.29);
            if(zone==5.&&(skin.y==218.||skin.y==237.)) umbrellaPressure(v,follow);
            pivot(v.xy,n.xy,grip.xy,.025*sin(stepAngle-.59)+.038*sin(t*1.21)-.058*listen);
            pivot(v.yz,n.yz,grip.yz,-.114+.023*sin(stepAngle-.5)+.084*follow);
          }
          float turnRibs=torso.z+.46*face*listen;
          float spine=zone==1.||zone==4. ? smoothstep(.88,1.33,v.y) : 1.;
          if(zone==1.){
            // The umbrella arm follows the rib cage all the way to
            // the grip, even where its elbow dips to waist height.
            float arm=smoothstep(.126,.177,local.x)*smoothstep(.973,1.038,local.y);
            spine=mix(spine,1.,arm);
          }
          pivot(v.yz,n.yz,vec2(1.01,-.015),-.204*bow*spine);
          pivot(v.xz,n.xz,vec2(0.),mix(torso.w,turnRibs,spine));
          v.y+=lift;
          v.x+=lean;
        }
        commuterCut(v,local,part,coat);
        // Author facing down the lane, then approach the oncoming visitor.
        v.xz*=vec2(-side,-1.);
        n.xz*=vec2(-side,-1.);
        // Rotate the whole stride, including the shoes, hand, shaft and
        // canopy. The sign is reversed because the walking axis is +Z.
        mat2 heading=turn(-laneYaw);
        v.xz=heading*v.xz;
        n.xz=heading*n.xz;
        v.y*=chest.y/1.42;
        p=v+vec3(chest.x,0.,path);N=n;
        fade=smoothstep(.6,1.02,cameraPosition.z-path);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
`,fragmentShader:o+`
      ${To}
      ${Bo}
      ${sa}
      ${Jo}
      uniform float afterRain,greet;
      uniform vec4 knit[4];
      varying vec3 p,N,coat,local;
      flat varying float part;
      varying float fade;
      void main(){
        // World distance controls both passes. Dither instead of alpha blending
        // so the front of the canopy never shows through the back.
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(fade<=grain)discard;
        vec3 v=normalize(cameraPosition-p),n=normalize(N);
        if(dot(v,n)<0.)n=-n;

        float rim=pow(1.-clamp(dot(v,n),0.,1.),2.25);
        vec3 key=normalize(vec3(-.82,.37,.47));
        vec3 cold=normalize(vec3(.71,.4,-.59));
        vec3 fill=indirect(p,n);
        float vending=exp(-.32*(p.z-2.89)*(p.z-2.89));
        float edge=max(0.,dot(n,key));
        float cool=max(0.,dot(n,cold));
        vec3 gold=vec3(1.,.4,.169);
        vec3 cyan=vec3(.11,.52,.74);
        vec3 amber=mix(gold,vec3(.61,.87,1.),vending*.8);
        vec3 light=vec3(.24,.23,.217)+fill+.78*amber*edge+cyan*cool;
        vec3 c=coat*coat*light;
        float polish=pow(max(0.,dot(reflect(-v,n),key)),19.);
        if(part==32.){
          vec3 oral=mouthLight(p,n,v,key);
          c=oral*oral;
        }else if(part>=30.){
          c=underCanopy(p,n,v,key,amber,fill,cyan,part);
        }else if(part>5.5&&part<6.5){
          // Inked radial seams and double gold keyline on lacquered washi.
          vec2 uv=local.xz-vec2(.03,-.118);
          float a=atan(uv.y,uv.x)*16.;
          float fold=.5+.5*cos(a);
          float radius=length(uv)+.008*(1.-fold);
          float seams=pow(fold,13.);
          float band=1.-smoothstep(.002,.008,abs(abs(radius-.529)-.01));
          float red=1.-.5*seams-.48*smoothstep(.54,.564,radius);
          c=vec3(.74,.021,.011)*(.56+.48*edge+.31*fold)*red;
          c+=vec3(.33,.105,.026)*band;
          float lit=smoothstep(.19,.53,radius)*max(0.,-n.y);
          c+=vec3(.41,.018,.008)*lit;
          if(afterRain>.5){
            // Ivory scales on the turquoise parasol, overlaid on both
            // sides of the canopy and visible from the low wet mirror.
            float petal=smoothstep(.38,.41,radius+.037*fold)
                       *(1.-smoothstep(.451,.468,radius+.037*fold));
            c=mix(vec3(.015,.29,.32),vec3(.94,.79,.52),max(petal,.94*band));
            c*=red*(.59+.43*edge+.37*fold+.44*lit);
          }
          c+=.12*fill+.29*rim*cyan+.46*polish*amber;
        }else if(part>11.5||(part>6.5&&part<7.5)||(part>8.5&&part<9.5)||((part<1.5||part==5.||part>7.5)&&coat.r>.82&&coat.g>.49&&coat.b>.39)){
          // Warm transmitted light under the umbrella and a bounce from
          // shop windows soften the facial shadow without lifting the hair.
          c+=coat*coat*vec3(.255,.112,.059);
          c+=.071*amber*polish+.053*rim*cyan;
          if(part==5.||part==9.){
            // Fingers wrap the umbrella shaft in local space, so the
            // contact shadow follows both the grip and the canopy sway.
            vec3 pad=coat;
            if(houseReady){
              vec2 tile=vec2(afterRain,1.);
              vec3 cheek=texture2D(houseMap,(tile+vec2(.39,.582)+.016*sin(local.xy*105.))/vec2(3.,2.)).rgb;
              pad=mix(coat,cheek,.73);
            }
            vec3 hand=palmLight(pad,n,v,key,mix(amber,vec3(.96,.853,.799),.59),cyan,.5);
            hand+=vec3(.039,.029,.038)+pad*.053;
            c=streetHand(mix(c,hand*hand,.90),local,part,coat,n,v,key);
          }
          if((part>6.5&&part<7.5)||part>=12.){
            vec3 q=vec3(local.x,local.y-1.554,-local.z-.124);
            if(part==22.||(coat.r>.47&&coat.g<.85&&part!=12.&&part!=20.)){
              vec3 wrap=skinLight(p,q,n,v,key,amber,part==22.?faceInk(q):coat,amber*.74,
                 vec3(.21,.169,.15)+.49*fill+.42*cyan*cool,grain,part==22.?2.:float(part==13.||part==17.),palette.z);
              // The washi canopy is above the head. Its tinted
              // transmission is strongest at the temples, then gives
              // way to reflected street light beneath the jaw.
              vec3 paper=mix(vec3(.121,.026,.012),vec3(.009,.085,.082),afterRain);
              float sky=smoothstep(-.34,.74,n.y);
              float jaw=smoothstep(.11,.94,-n.y);
              c=wrap*wrap*(1.-.094*sky+paper*sky)+.058*rim*cyan;
              c+=jaw*(.061*fill+.012*cyan);
              if(part==22.){
                // The canopy casts a soft fringe below the hairline.
                // Keep these masks in rest space so nodding and speaking
                // move the shadow with the cheek and upper eyelid.
                float side=abs(q.x);
                float front=smoothstep(.026,.057,q.z);
                float brow=smoothstep(.018,.067,q.y+.31*side);
                float socket=softSpot((vec2(side,q.y)-vec2(.031,-.008))*vec2(50.,84.));
                float cheek=softSpot((vec2(side,q.y)-vec2(.042,-.037))*vec2(46.,69.));
                float chin=1.-smoothstep(-.117,-.079,q.y);
                float lip=softSpot((vec2(side,q.y)-vec2(.004,-.066))*vec2(48.,108.));
                c*=1.-.36*brow-.23*chin-front*(.19*socket+.17*lip);
                // Soft tissue just underneath the lifted brow. Its shadow
                // connects the fibre cards to the skin without a dark outline.
                float arch=softSpot((vec2(side,q.y)-vec2(.032,.006))*vec2(48.,177.));
                c*=1.-.265*front*arch;
                // Side light falls away into the jaw behind the nose.
                // A little cool fill from the vending machine survives
                // across the cheek without making the far eye luminous.
                float plane=clamp(.5+(.5-afterRain)*q.x*13.,.0,1.);
                float halo=softSpot((vec2(side,q.y)-vec2(.018,-.06))*vec2(69.,94.));
                c*=.73+.255*plane;
                c+=vec3(.027,-.004,-.001)*cheek*front;
                c+=vec3(.014,.021,.033)*(1.-plane)*front;
                c=mix(c,vec3(.298,.091,.059),.183*halo*front);
                c+=vec3(.031,.079,.096)*rim*cool*(.36+.64*front);
              }else if(part==7.){
                if(coat.r>.96)c=vec3(.314,.159,.043)*(.72+.58*edge)+.42*polish*amber;
                else c*=.44+.28*smoothstep(-.06,-.017,q.y);
              }else if(part==15.||part==16.){
                float x=(abs(q.x)-.031)*62.5;
                float pad=max(0.,1.-x*x);
                float y=(q.y+.0106)*1000.-1.13*x;
                // The fold and thin wet lower margin share the animated
                // lid mesh. Keep the crease warm under either canopy.
                float line=part==15.?y-6.43*pad:y+3.91*pad;
                float filterWidth=max(.35,fwidth(line));
                float fold=1.-smoothstep(.2,1.17+filterWidth*.47,abs(line));
                c=mix(c,c*vec3(1.09,1.23,1.24)+vec3(.025,.012,.008),pad*.69);
                if(part==15.)c*=1.-.23*fold*pad;
                else c+=vec3(.051,.027,.021)*pad*fold;
              }else if(part==13.||part==17.){
                // Roll the outer vermilion into the skin, soften the
                // corners and put a moist highlight on the lower lip.
                float corners=smoothstep(.013,.024,abs(q.x));
                float line=1.-smoothstep(.0004,.0034,abs(q.y+.065));
                float glint=pow(max(0.,dot(n,normalize(v+key))),24.);
                float lipPad=1.-smoothstep(.012,.024,abs(q.x));
                float relief=(.57+.43*cos(1894.*q.x+1.26*sin(741.*q.y)))*
                   (1.-smoothstep(.0005,.0023,fwidth(q.x)));
                c*=1.-.23*line-.078*relief;
                c+=vec3(.072,.028,.021)*(1.-line)+.065*corners*amber;
                c=mix(c,vec3(.259,.081,.049),.81*(1.-lipPad));
                if(part==13.)c+=vec3(.081,.049,.041)*glint;
              }
            }else if(part==12.||part==20.){
              vec3 wet=eyeLight(coat,part==20.?14.:7.,q,n,v,key);
              float upper=smoothstep(-.012,-.006,q.y);
              float corner=smoothstep(.005,.016,abs(abs(q.x)-.031));
              c=wet*wet*(.78-.35*upper)*(1.-.56*corner);
              // A broad cool shopfront reflected below the tiny lantern.
              if(part==12.){
                vec2 spot=vec2(abs(q.x)-.03045,q.y+.0102)*1000.;
                spot.x*=sign(q.x)*(2.*afterRain-1.);
                vec2 strip=(spot-vec2(1.4+.9*v.x,-1.38+.43*v.y))*vec2(.51,2.12);
                c+=vec3(.023,.056,.072)*softSpot(strip);
              }
            }else{
              vec3 hair=locks(coat,q,n,v,key,amber,cyan,.5);
              if(part==7.||part==14.) c=hair*hair+.067*cyan*rim;
              if(part==7.){
                // Separate the sweep of the fringe from the flat scalp.
                float row=q.y+.48*abs(q.x)-.27*q.z;
                float strand=2432.*row+4.8*sin(47.*q.x)+1.75*sin(77.*q.z+115.*q.y);
                float fine=1.-smoothstep(.6,3.1,fwidth(strand));
                float lustre=hemShade(row-.072-.014*v.x,.008);
                c*=1.+.136*fine*sin(strand);
                c+=vec3(.043,.025,.017)*lustre*(.34+.66*edge);
              }else if(part==14.){
                float across=coat.r*3.75;
                float ends=smoothstep(.26,.52,abs(across-.47));
                float strand=coat.g*64.-14.*across+sin(29.*coat.g);
                float weight=(1.-smoothstep(1.,3.4,fwidth(strand)))*sin(strand);
                float fringe=smoothstep(.21,.52,abs(across-.5)+.043*weight);
                vec3 skin=vec3(.293,.112,.062)*(.64+.29*edge);
                c=mix(c,skin,.15*ends+.68*fringe+.033);
                c*=1.+.26*weight;
              }else if(part==15.){
                c=mix(c,vec3(.131,.039,.019),.24);
              }
            }
          }
        }else{
          if(part==1.||part==3.||part==8.||part==11.)
            c=raincoat(tailoring(c,local,n,v,key,amber),local,part,coat,rim,afterRain);
          float pleats=sin(91.*local.x+2.*sin(12.*local.y));
          c*=1.+.13*pleats*smoothstep(.98,1.2,1.9-local.y);
          if(part>1.5&&part<2.5)c*=1.-.78*smoothstep(.34,.586,local.y-.171*afterRain);
          if(part>10.5){
            float fold=92.*local.x+6.*sin(11.*local.y);
            float yarn=1108.*local.x+.86*sin(263.*local.y);
            float visible=1.-smoothstep(.8,2.7,fwidth(yarn));
            c*=.84+.15*sin(fold)+.089*visible*cos(yarn);
            c+=rim*vec3(.066,.022,.011);
          }
          c+=rim*(.036+.32*cool)*cyan+.143*polish*amber;
          c+=vec3(.22,.049,.014)*rim*max(0.,-n.x);
        }
        if(part==1.||part==3.||part==8.||part==11.){
          // Worn wool and a brushed hem. The fibre field and its fading
          // threshold are evaluated in garment space, even on the wave.
          vec2 grainUV=vec2(local.x+.337*local.z,local.y-.61*local.z);
          float rib=part==11.?grainUV.x*826.:dot(grainUV,vec2(374.,-285.));
          float textureWeight=1.-smoothstep(.9,3.4,fwidth(rib));
          float strand=sin(rib+.39*sin(81.*local.y));
          float speckle=fract(37.492*fract(dot(floor(grainUV*1337.),vec2(.317,.6457))));
          c*=1.+textureWeight*(.068*strand+.32*(speckle-.5));
          float sideShadow=hemShade(abs(local.x)-.172,.036)*hemShade(local.y-1.24,.14);
          c*=1.-.33*sideShadow;
          c+=vec3(.023,.035,.045)*pow(rim,1.2);
        }
        if(part==11. && local.y>1.265){
          // Broad soft shadow of the actual nod on the scarf. Use the same
          // two timing envelopes as the neck without a shadow-map pass.
          float dip=afterRain>.5?smoothstep(.17,.53,greet)*(1.-smoothstep(.68,1.19,greet)):
            smoothstep(.48,.909,greet)*(1.-smoothstep(1.01,1.49,greet));
          float rise=smoothstep(1.30,1.483,local.y+.039*dip);
          float throat=1.-smoothstep(.019,.117,abs(local.x)+.38*abs(local.z+.145));
          c*=1.-rise*(.17+throat*(.26+.37*dip));
        }
        c*=.52+.48*smoothstep(.0,.22,p.y);
        gl_FragColor=vec4(mist(c,p),1.);
        #include <colorspace_fragment>
      }
    `}),B=new $(v,b);return B.layers.enable(1),B.onBeforeRender=(k,O,T)=>{let I=a.footTime.value;et(I,y,n.value);let V=I>=0&&I<13.1&&T.position.z-y.z>.6;V&&(b.uniforms.laneYaw.value=ia(I,n.value),b.uniforms.meetHeight.value=me.clamp(Math.atan2(Math.abs(T.position.y)-y.y-.108,T.position.z-y.z),-.17,.14),p.pose(I,n.value,b.uniforms.greet.value),c.pose(I,n.value,b.uniforms.greet.value,p.uniforms));let z=A.length>m*3&&T.layers.mask===2,E=g.close&&T.layers.mask!==2&&T.position.distanceToSquared(y)<3.4*3.4;if(V&&!z&&g.ranges&&b.uniforms.houseReady.value){let M=g.ranges[n.value>.5?1:0][E?1:0];v.setDrawRange(M.offset,M.count);return}let Q=E?A.length:z?m*3:0;v.setDrawRange(Q,V?E?g.close:z?A.length-Q:m*3:0)},t.add(B),!0}var Ct={greet:["\u624B\u3092\u632F\u308B","Wave hello","\u3053\u3093\u3070\u3093\u306F\u3002","Good evening."],pet:["\u732B\u3092\u306A\u3067\u308B","Pet the cat","\u306B\u3083\u3042\u3002","Meow."],lamp:["\u63D0\u706F\u3092\u63FA\u3089\u3059","Nudge the lantern"],splash:["\u6C34\u305F\u307E\u308A\u306B\u89E6\u308C\u308B","Touch the puddle"],cheers:["\u4E00\u7DD2\u306B\u4E7E\u676F","Join the toast","\u4E7E\u676F\uFF01","Kanpai!"],beerTap:["\u30B0\u30E9\u30B9\u3092\u9CF4\u3089\u3059","Tap the glass"]},Ka=[["\u3044\u3089\u3063\u3057\u3083\u3044\u307E\u305B\u3002","Welcome in."],["\u304A\u597D\u304D\u306A\u5E2D\u3078\u3069\u3046\u305E\u3002","Have a seat anywhere you like."]],Ne=[[.36,2.28,"\u4ECA\u65E5\u3082\u3001\u304A\u75B2\u308C\u3055\u307E\u3002","Long day, huh?"],[2.47,4.88,"\u3084\u3063\u3071\u308A\u3001\u3053\u3053\u306F\u843D\u3061\u7740\u304F\u306D\u3002","I always feel at home here."],[7.07,8.93,"\u3046\u3093\u3001\u672C\u5F53\u306B\u306D\u3002","Yeah, me too."],[9.23,11.85,"\u3042\u3001\u3053\u306E\u5375\u713C\u304D\u3001\u304A\u3044\u3057\u3044\u3088\u3002","Oh, try this tamagoyaki. It\u2019s so good."]],Za="a,button,header,input,textarea,select,summary,dialog,.shop-copy,.demo-handset,.shop-edit,[role=button],[role=tab]",Dt={greet:2.45,pet:1.5,lamp:3.8,splash:1.5,cheers:2.5,beerTap:2.55},la=t=>me.smoothstep(t,0,1);function ca(t,e,a,o,s,r){let f=document.createElement("button");f.type="button",f.className="bh-invite",f.hidden=!0;let d=document.createElement("span"),m=document.createElement("div");m.className="bh-whisper",m.setAttribute("role","status"),m.setAttribute("aria-atomic","true"),f.append(d);let A=document.createElement("div");A.className="bh-line",document.body.append(f,m,A);function v(C){let H=C>=Ne.length?Ka[C-Ne.length][b()]:C>=0?Ne[C][2+b()]:"";A.textContent!==H&&(A.textContent=H)}let i=new vt,l=new R,h=new st(new R(0,1,0),0),u=new R,w=new R,x=o.splashHit=new R(0,0,-1),g=new R(-2.4,.71,.76),n=new R(1.81,1.326,.942),p=new R(.62,1.164,.226),c={},y=C=>{Wt(C,o.time),document.dispatchEvent(new CustomEvent("bh-encounter",{detail:C}))},b=()=>+(document.documentElement.lang==="en"),B=[{step:0},{step:0}],k="",O="",T=!1,I=!1,V=-1,z=0,E=!1,Q,M=-1,D=0,S=-1,P=0,N=null,F=!1,G=!1,q=t.dataset;document.addEventListener("visibilitychange",()=>{document.hidden&&at()}),document.addEventListener("motion",at);function oe(C){k=C,f.hidden=!C,f.classList.toggle("bh-dawn-hello",V===3),C?(f.dataset.act=C,d.textContent=Ct[C][b()]):delete f.dataset.act}function X(C){O=C,m.textContent=C==="greet"&&o.afterRain?["\u304A\u306F\u3088\u3046\u3054\u3056\u3044\u307E\u3059\u3002","Good morning."][b()]:C?Ct[C][2+b()]:"",f.classList.toggle("answered",!!C)}document.addEventListener("langchange",()=>{oe(k),X(O)});let ae=C=>{if(!C||!G||document.hidden||!t.classList.contains("painted")||!document.body.classList.contains("play")||!e.closest(".night-run"))return;let H=o.time;if(!(H-c[C]<(C==="lamp"?.5:C==="splash"?.16:C==="beerTap"?.64:Dt[C]))){if(C==="splash"){if(!i.ray.intersectPlane(h,l)||Math.abs(l.x)>2.04||l.distanceTo(a.position)>9)return;x.set(l.x,l.z,0)}c[C]=H,C==="cheers"&&v(-1),C==="greet"&&(B[o.afterRain].waved=!0),Ct[C].length>2&&C===k&&X(C),y(C==="greet"&&o.afterRain?"morning":C),r()}};function L(C,H){i.setFromCamera({x:2*C-1,y:1-2*H},a)}function j(C,H=.93){return w.copy(C).project(a),w.z>=-1&&w.z<=1&&Math.abs(w.x)<H&&Math.abs(w.y)<.92}function K(C){if(!G||C.target.closest(Za)||!t.classList.contains("painted"))return"";let H=t.getBoundingClientRect(),ee=(C.clientX-H.left)/H.width,ie=(C.clientY-H.top)/H.height;if(ee<0||ee>1||ie<0||ie>1)return"";L(ee,ie);let ue=(se,ve,Xe)=>{w.copy(se).project(a);let De=H.height*a.projectionMatrix.elements[5]/(2*a.position.distanceTo(se));return w.z<1&&w.z>=-1&&Math.abs((ee-.5-w.x*.5)*H.width)<Math.max(ve*De,24)&&Math.abs((ie-.5+w.y*.5)*H.height)<Math.max(Xe*De,24)};return F&&ue(u,.53,.87)?"greet":I&&z>.338&&z<.46&&q.neko==="ready"&&ue(g,.26,.31)?"pet":I&&z>.1&&z<.881&&ue(s.position,.56,.92)?"lamp":k==="cheers"&&ue(n,.76,.49)?"cheers":k==="beerTap"&&ue(p,.079,.14)?"beerTap":T&&ie>.49&&i.ray.intersectPlane(h,l)&&Math.abs(l.x)<1.92&&l.distanceTo(a.position)<9?"splash":""}f.addEventListener("click",()=>{k==="splash"&&L(.5,.775),ae(k)});let te=null;document.addEventListener("pointerdown",C=>{te=C.isPrimary&&C.button===0?[C.clientX,C.clientY,scrollY,k]:null},{passive:!0}),document.addEventListener("pointercancel",()=>te=null,{passive:!0}),document.addEventListener("click",C=>{let H=te;te=null,!(!H||H[3]!==k||Math.hypot(H[0]-C.clientX,H[1]-C.clientY)>10||Math.abs(scrollY-H[2])>5)&&ae(K(C))});function ge(C){N!==C&&(N=C,document.body.toggleAttribute("data-contact",!!C))}document.addEventListener("pointermove",C=>{C.pointerType==="mouse"&&ge(G&&K(C)),te&&Math.hypot(C.clientX-te[0],C.clientY-te[1])>10&&(te=null)},{passive:!0});function he(){v(-1),k&&oe(""),O&&X(""),ge(""),G=F=!1}function Ye(C,H,ee,ie){if(C<1.19&&(Q=void 0),!C){at(),P=0,S=-1,delete c.greet,B[0]={step:0},B[1]={step:0},he();return}for(let J in Dt){let _=o.time-c[J];o[J]=_>=0&&_<Dt[J]?_:-1}x.z=o.splash,z=C,V=ee,I=H<0&&C<.956,T=I||ee%2===1;let ue=+(ee===3);ue!==o.afterRain&&(o.greet=-1,delete c.greet),o.afterRain=ue;let se=B[ue];if(I&&C>.072||ee===3&&H>6.74){let J=o.greet,_=1-la((J-.04)/.36)+la((J-1.92)/.46);se.step=Math.min(14,se.step+ie*_)}o.foot=se.step,et(o.foot,u,ue);let ve=H<0&&C>=1.001&&C<1.308&&q.kanpai==="ready";if(E&&!ve&&at(),ve&&!E&&(o.chat=0,D=0),E=ve,o.chat=(o.chat??0)+ie,E&&C>1.001)for(;D<Ne.length&&o.chat>=Ne[D][0];)o.chat-Ne[D][0]<.3&&o.cheers<0&&y("talk"+D),D++;let Xe=H<0&&C>=1.308&&C<1.48&&q.bartender==="ready";Xe&&Q===void 0&&(Q=o.time,y("host"));let De=o.time-Q;M=Xe&&De<2.55?De<1.13?0:1:-1;let ne=ee===2&&H>3.53&&H<3.97?2:ee===4&&H>8.14&&H<8.54?4:0,U=(ee===2||ee===4)&&q[ee===2?"hotaru":"kaede"]==="ready"?ee:0;ne&&U===ne&&P===ne&&S!==ne&&(y(ne===2?"welcome":"coffee"),S=ne),P=U,U||(S=-1),Jt(o.time)}function Le(C){G=!0,F=(I||V===3)&&q.amagasa==="ready"&&a.position.z-u.z>1.45&&j(u,.97);let H=B[o.afterRain],ee=D-1;v(M>=0?Ne.length+M:E&&ee>=0&&o.chat<Ne[ee][1]&&o.cheers<0&&z<1.301&&o.idle>.29?ee:-1);let ie=F&&(z>.072&&z<.221||V===3)?"greet":I&&z>.345&&z<.449&&q.neko==="ready"&&j(g)?"pet":I&&z>.45&&z<.59?"splash":I&&z>=.59&&z<.878&&j(s.position)?"lamp":E&&z>1.004&&z<1.345&&j(n)?"cheers":C<0&&z>1.542&&z<1.806&&j(p)?"beerTap":"";(ie!==k||ie&&f.classList.contains("bh-dawn-hello")!==(V===3))&&(oe(ie),ge("")),O&&(ie!==O||o.time-c[O]>1.46)&&X(""),F&&k==="greet"&&!H.waved&&H.step>=(V===3?.27:1.3)&&a.position.z-u.z<9.6&&ae("greet")}return{tick:Ye,show:Le,off:he}}var pa=new WeakMap,Pt=(t,e,a)=>t+(e-t)*a;function _a(t){let e;return t.map(([a,o,s,r,f,d,m,A])=>{let v=f-o,i=d-s,l=m-r,h=Math.atan2(-v,-l);if(e!==void 0){let u=h-e;h=e+Math.atan2(Math.sin(u),Math.cos(u))}return e=h,[a,o,s,r,h,Math.atan2(i,Math.hypot(v,l)),Math.hypot(v,i,l),A]})}function $a(t,e,a){for(let o=0;o<3;o++){let s=t[0],r=t[768],f=a*2+1,d=s*f;e[0]=s;for(let m=1;m<768;m++){let A=m-a-1,v=m+a,i=v>768?2*r-t[2*768-v]:t[v],l=A<0?2*s-t[-A]:t[A];d+=i-l,e[m]=d/f}e[768]=r,t.set(e)}}function es(t){let e=t[0][0],a=t.at(-1)[0]-e,o=a===1,s=_a(o?t.map(([A,v,i,...l])=>[A,v,Pt(t[0][2],t.at(-1)[2],A*A*(3-2*A)),...l]):t),r=new Float64Array(769*7),f=new Float64Array(769),d=new Float64Array(769),m=o?[34,55,32]:a<1?[17,23,17]:[12,16,15];for(let A=1;A<=7;A++){let v=0;for(let i=0;i<=768;i++){let l=e+a*i/768;for(;v<s.length-2&&l>s[v+1][0];)v++;let h=s[v],u=s[v+1],w=s[v-1]||h,x=s[v+2]||u,g=u[0]-h[0],n=(l-h[0])/g,p=(u[A]-w[A])*g/(u[0]-w[0]),c=(x[A]-h[A])*g/(x[0]-h[0]);f[i]=Pt(h[A],u[A],n*n*(3-2*n))+n*(1-n)*(p*(1-n)-c*n)}$a(f,d,m[A<4?0:A<=5?1:2]);for(let i=0;i<=768;i++)r[i*7+A-1]=f[i]}return pa.set(t,r),r}function St(t,e,a,o=0){let s=pa.get(t)||es(t),r=t[0][0],f=t.at(-1)[0]-r,d=Math.min(1,Math.max(-o,e-r)/f)*768,m=Math.max(0,Math.min(767,Math.floor(d))),A=d-m,v=m*7,i=l=>Pt(s[v+l],s[v+l+7],A);return a.position.set(i(0),i(1),i(2)),a.rotation.set(i(4),i(3),0,"YXZ"),a.fov=i(6),a.updateProjectionMatrix(),i(5)}var fa=t=>[[0,.45,4.53,10.64,-.4,2.22,3.8,57],[.115,.16,2.25,7.88,-.34,2.16,1.39,55],[.188,.02,1.49,5.84,t?-.78:-1.32,1.37,2.14,52],[.269,-.63,1.31,3.92,-1.92,1.41,2.74,t?54:47],[.323,-.79,1.255,3.37,-1.93,1.42,2.76,t?52:42],[.389,-.49,1.13,3.11,t?-1.86:-1.66,.92,1.23,54],[.458,-.075,.389,2.64,-.22,.075,-.09,57],[.501,.132,.286,2.205,.062,.125,-.63,52],[.551,.371,.485,1.89,.373,.634,-1.67,48],[.628,.31,1.27,1.52,t?1.54:1.16,1.18,-1.73,50],[.666,t?.57:.26,1.37,1.32,t?1.65:1.23,1.23,-1.82,47],[.732,t?1.17:-.105,t?.86:1.75,t?1.45:-.64,t?1.36:-.072,t?.86:1.75,-5,43],[.807,t?1.352:.126,t?.82:1.84,t?.883:-.935,t?1.29:.125,t?.97:1.84,-5,42],[.849,t?.88:.28,t?1.215:1.715,t?-.915:-1.656,t?1.65:1.355,1.618,-4.54,47],[.879,.537,1.47,-2.252,2.16,1.68,-4.14,53],[.901,.672,1.543,-3.106,2.86,1.705,-3.895,56],[.925,1.243,1.525,-3.622,3.45,1.57,-3.75,t?62:58],[.956,2.28,1.49,-3.75,4,1.49,-3.75,t?67:60]],Aa=t=>[[.956,1.77,1.65,3.55,t?1.99:2.29,1.437,.42,t?64:58],[1.067,1.523,1.558,3.186,1.817,1.36,.901,t?60:48],[1.165,1.197,1.486,2.914,1.763,1.348,.914,t?63:44],[1.239,.469,1.48,2.772,t?1.927:1.863,1.411,.726,t?61:48],[1.319,-.266,1.51,2.455,.57,1.414,-.66,t?44:38],[1.368,-.493,1.511,2.214,.38,1.42,-.903,t?32:27],[1.419,-.686,1.5,1.973,.333,1.35,-.76,t?37:32],[1.483,-.509,1.473,1.543,.217,1.218,.09,t?49:44],[1.543,-.126,1.368,1.061,.253,1.13,.183,t?52:42],[1.574,.047,1.32,t?.947:.817,t?.292:.317,1.146,.203,t?51:38],[1.61,.182,1.277,t?1.043:.79,t?.332:.445,1.147,.197,t?52:38],[1.636,.306,1.247,t?.917:.786,t?.545:.625,1.165,.165,t?52:38],[1.675,.476,1.225,.796,t?.656:.735,1.179,.147,t?51:38],[1.727,.656,1.192,.657,t?.622:.718,1.174,.158,t?48:37],[1.816,1.116,1.336,1.035,t?.59:.68,1.244,.053,t?52:42],[1.95,1.789,1.52,1.956,.33,1.424,-.331,t?58:49],[2.13,2.13,1.62,2.67,.12,1.469,-.409,t?60:51]],ts=[[fa(!1),Aa(!1)],[fa(!0),Aa(!0)]];function it(t,e,a,o=!1){return St(ts[+a][+(o||e>=.956)],e,t,o?.077:0)}function da(t,e,a){let o=new R,s=new R,r=new vt,f=new R(-2.39,.148,2.72),d=new R(.958016,0,.286715),m=new st().setFromNormalAndCoplanarPoint(d,f.clone().addScaledVector(d,.483)),A=new st(new R(0,0,1),-1.691),v=new Fe(new R(.32,.969,.33),.117),i=new Fe(new R(0,.049,0),.084),l=(h,u=0)=>document.dispatchEvent(new CustomEvent("shop-"+h,{detail:u}));document.addEventListener("click",h=>{if(h.target.closest("button,a,input,dialog,.shop-copy,.demo-handset,header,summary")||!t.classList.contains("painted")||!a.closest(".night-run"))return;let u=t.getBoundingClientRect(),w=(h.clientX-u.left)/u.width,x=(h.clientY-u.top)/u.height;if(w<0||w>1||x<0||x>1)return;r.setFromCamera({x:w*2-1,y:1-2*x},e);let g=r.ray,n=+a.dataset.travel,p=+a.dataset.walk;if(n>.222&&n<.36&&g.intersectPlane(m,o)){s.copy(o).sub(f);let c=Math.round((.286715*s.x-.958016*s.z)/.109)+4,y=Math.floor((s.y-.958)/.291);c>=0&&c<9&&y>=0&&y<3&&l("drink",1+(y*3+Math.floor(c/2))%4)}else if(p>3.83&&p<4.2&&g.intersectPlane(A,o)){let c=Math.round((o.x+1.213)/.306),y=Math.round((1.558-o.y)/.113);y>=0&&y<5&&c>=0&&c<2&&l("dish",y*2+c)}else p>4.44&&p<5.55&&g.intersectsSphere(v)?l("queue"):p>8.85&&p<9.96&&g.intersectsSphere(i)?l("stamp"):p>2.96&&p<3.36&&w>.1&&w<.9?l("door",1):p>7.38&&p<7.76&&w>.1&&w<.9?l("door",2):p>11.78&&p<12.15?l("door",3):p>16.12&&p<16.51?l("door",4):p>13.12&&p<14.26&&g.intersectsSphere(new Fe(new R(0,.37,0),.24))?l("petal"):p>17.55&&p<18.62&&g.intersectsSphere(new Fe(new R(0,.092,0),.16))&&l("play")})}function os(t){let e=document.createElement("canvas");e.height=e.width=512;let a=e.getContext("2d");a.translate(256,256);for(let[o,s]of[[225,5],[208,2]])a.beginPath(),a.arc(0,0,o,0,Math.PI*2),a.strokeStyle="#fff3d4",a.lineWidth=s,a.stroke();return t?(a.font='bold 270px "Yu Mincho", "Hiragino Mincho ProN", serif',a.textAlign="center",a.textBaseline="middle",a.fillStyle="#fff3d4",a.fillText(t,0,9),new ce(e)):(a.scale(4.63,4.63),a.translate(-32,-29),a.fillStyle="#fff3d4",a.fill(new Path2D("M0 5 32 9 64 5 58 15 32 18 6 15ZM7 23H18L19 17 28 18 27 23H37L36 18 45 17 46 23H57L54 31H47L51 54H41L37 31H27L23 54H13L17 31H10Z"),"evenodd"),a.beginPath(),a.arc(32,41,5,0,Math.PI*2),a.fillStyle="#ff352e",a.fill(),new ce(e))}function yt(t,e,a,o=[1,1,1]){let s=new ke,r={mark:{value:os(a)},tint:{value:new R(...o)},grain:{value:e},ratio:{value:1},t:{value:0}},f=new Z({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:`
    uniform float t,ratio;
    varying vec2 cloth;
    varying float fold, facing, innerEdge;
    void main(){
      float side=gl_InstanceID==0?-1.:1.;
      float slide=smoothstep(.846,.951,t);
      float open=smoothstep(.966,1.154,t);
      float lift=1.-uv.y;
      float u=uv.x;
      // The top edge is restrained, while the two free hems bend into the room.
      float arc=sin(1.48*lift);
      float wind=sin(4.2*lift+t*14.+side)*arc;
      // A gust runs across both halves, with delayed return at the free edge.
      float gust=sin(28.*(t-.91)-2.3*lift+.37*side)*smoothstep(.85,.96,t);
      float curl=sin(51.*(t-.95)-4.*lift+2.7*u+side);
      wind+=lift*(.94*gust+.26*curl);
      float phase=u*19.+lift*.86+side*.16+wind*.44+open*arc*2.;
      float wave=sin(phase)+.36*sin(phase*1.97+1.55);
      float depth=1.+.013*wave+.024*wind*open+.19*open*arc-.18*open;
      float seam=side*(open*(1.67+.36*arc+wind*.126)-.003);
      float x=side*u*1.45+seam+2.72*(1.-slide)+.054*wind*open;
      float y=(uv.y-.5)*2.65+(.008+.042*open)*wave*lift+.061*wind*open+.15*(1.-slide);
      gl_Position=vec4(x,y,0.,depth);
      cloth=vec2(side*u*1.45*ratio,(uv.y-.5)*2.65);
      fold=wave;facing=cos(phase)+.71*cos(phase*1.97+1.55);
      innerEdge=u*ratio;
    }
  `,fragmentShader:`
    uniform sampler2D mark,grain;
    uniform vec3 tint;
    uniform float t,ratio;
    varying vec2 cloth;
    varying float fold,facing,innerEdge;
    void main(){
      vec2 uv=cloth/min(1.,ratio*1.24);
      vec4 crest=texture2D(mark,uv*.86+.5);
      float dye=texture2D(grain,cloth*.66).r;
      float thread=texture2D(grain,cloth*vec2(4.,.48)).r;
      float fleck=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float light=.79-.167*fold+.166*facing;
      float weave=sin(cloth.x*976.)*sin(cloth.y*843.)*.037;
      light+=weave*(1.-smoothstep(.0012,.004,max(fwidth(cloth.x),fwidth(cloth.y))));
      vec3 base=mix(vec3(.029,.086,.124),vec3(.11,.24,.31),dye);
      base*=tint;
      float stitch=(1.-smoothstep(.0008,.0028,abs(innerEdge-.016)));
      vec3 c=mix(base,crest.rgb,crest.a*.91)*(light+.31*(thread-.25))+.055*stitch;
      c*=max(.25,.98-.31*dot(uv*.61,uv*.61));
      c+=vec3(.7,.117,.045)*exp(-innerEdge*14.)*(.22+smoothstep(.935,1.12,t));
      c+=vec3(.31,.065,.028)*pow(max(0.,-.7*facing),3.)*max(0.,.39-cloth.y*.28);
      c+=vec3(.16,.42,.49)*pow(max(0.,.64*facing),4.)*.26;
      gl_FragColor=vec4(c+(fleck-.5)*.043,1.);
    }
  `}),d=new Be(1,1,58,18);f.side=ye;let m=new He(d,f,2);return m.frustumCulled=!1,s.add(m),{warm(A){return t.compileAsync(s,A)},paint(A,v,i=!1){v<=.846||(r.t.value=v,r.ratio.value=A.aspect,t.autoClear=i,t.render(s,A),t.autoClear=!0)}}}var bt=`
vec3 glassSeed(vec2 cell){
  vec3 a=fract(cell.xyx*vec3(.1031,.11369,.13787));
  a+=dot(a,a.yzx+33.33);
  return fract((a.xxy+a.yzz)*a.zyx);
}
// XY is a normal perturbation, Z catches the little lower meniscus,
// W clears a trace in the condensation. Keep tracks on the moving leaf.
vec4 rainOnPane(vec2 st,float seconds,float rain,float pixel){
  float weight=rain*(1.-smoothstep(.003,.012,pixel));
  if(weight<=.001)return vec4(0.);
  vec2 cell=st*vec2(47.,43.);
  vec3 seed=glassSeed(floor(cell));
  vec2 d=(fract(cell)-.5-(seed.xy-.5)*.61)*vec2(1.,.86);
  float r=length(d);
  float cap=(1.-smoothstep(.022,.14,r))*smoothstep(.46,.76,seed.z);
  // Each runner grows, breaks loose and decelerates independently.
  // Stagger the start height to avoid horizontal bands across the pane.
  vec2 lane=st*vec2(9.1,1.52);
  lane.y+=fract(floor(lane.x)*.671);
  vec3 a=glassSeed(floor(lane)+24.);
  float t=fract(seconds*(.123+.116*a.y)+a.z);
  float fall=t*t*(3.-2.*t);
  vec2 q=fract(lane)-vec2(.18+.64*a.x,.915-.84*fall);
  q.x+=.022*sin(st.y*43.+a.y*12.)+.037*sin(st.y*17.+a.z);
  q.y*=3.98;
  float run=smoothstep(.02,.14,t)*(1.-smoothstep(.78,.985,t));
  float head=run*(1.-smoothstep(.009,.059,length(q)));
  float wake=run*(1.-smoothstep(.008,.041,abs(q.x)))*
             smoothstep(-.01,.08,q.y)*(1.-smoothstep(.12,1.5,q.y));
  float glint=cap*max(0.,.52-5.*d.y)+head*max(0.,.7-14.*q.y);
  return weight*vec4(d*cap*.54+q*head*1.8,glint,.78*wake+head);
}
// Refract into a 6 mm sheet, cross the cavity and return from the
// second sheet. Clamp only the air gap at the glazing stop.
vec2 glassPath(vec3 view){
  vec2 tangent=-view.zy;
  float c=abs(view.x);
  float glassZ=sqrt(1.-(1.-c*c)/(1.52*1.52));
  return tangent*(.006/(1.52*glassZ)+.012/max(.21,c));
}
float paneReflectance(float cosine){
  float grazing=1.-clamp(cosine,0.,1.);
  return .04258+.95742*grazing*grazing*grazing*grazing*grazing;
}
vec3 glassReturn(vec3 p,vec3 ray,vec2 path,float haze,float fresnel,float lamp,float sun){
  float side=sign(p.x);
  float across=max(.14,-side*ray.x);
  // Two distinct images of the narrow strip under each opposite eave.
  // Apertures are broad enough to share the window field.
  vec3 street=windowImage(p,ray,haze,fresnel);
  float t=(abs(p.x)+2.53)/across;
  vec2 q=p.zy+ray.zy*t;
  float bay=q.x-(side>0.?8.:8.68);
  float aperture=1.-smoothstep(1.24,1.53,abs(mod(bay+1.925,3.85)-1.925));
  float w=.026+.006*t+.052*haze;
  vec2 bands=(q.y-2.79+vec2(0.,path.y*2.)) / w;
  vec2 shine=1./(1.+bands*bands);
  vec3 tube=mix(vec3(.5,1.2,1.56),vec3(1.83,.72,.19),step(.0,sin(bay*1.632)));
  street+=tube*aperture*dot(shine,vec2(.74,.29))*(1.-smoothstep(9.,22.,t));
  // The red paper lantern is in front of the far wall. Intersect
  // its silhouette separately so it moves with the actual pendulum.
  vec2 mark=p.zy+ray.zy*((lamp-p.x)/(-side*across))-vec2(-5.,1.87);
  vec2 offset=mark*vec2(2.54,1.62);
  float halo=dot(offset,offset);
  float red=1.-smoothstep(.56,1.45,halo);
  street=mix(street,vec3(1.64,.112,.028)*(.84+.16*cos(mark.y*161.)),red);
  street+=vec3(.18,.048,.009)/(.3+halo);
  return (1.-.51*sun)*street*(.155+.72*fresnel)*(1.-.44*haze);
}
`;function ha(t){let e=new eo(new Uint8Array([128,128,128,255]),1,1);e.needsUpdate=!0;let a={value:e};return t.loadAsync("assets/bh/pine.webp").then(o=>{o.colorSpace=ft,o.wrapS=o.wrapT=Se,o.anisotropy=2,o.minFilter=ct,a.value=o,e.dispose()}).catch(()=>{}),a}var Ge=`
uniform sampler2D pine;
vec3 carvedPine(vec3 tint,vec3 pos,vec3 normal,vec3 eye,bool upright,float openSky){
  if(textureSize(pine,0).x<2)return tint;
  // Turn the grain with the joinery. On a horizontal surface the
  // transverse axis follows depth rather than collapsing to a line.
  vec3 axis=abs(normal);
  bool top=axis.y>max(axis.x,axis.z);
  bool endGrain=!top && axis.z>axis.x;
  vec3 across=endGrain?vec3(1.,0.,0.):vec3(0.,0.,1.);
  vec3 along=top?vec3(1.,0.,0.):vec3(0.,1.,0.);
  vec2 face=vec2(pos.z+(top?0.:pos.x*.76),pos.y+(top?pos.x:0.));
  vec2 st=upright?face.yx:face;
  vec3 texel=texture2D(pine,st*vec2(.792,1.04)).rgb;
  float albedo=dot(texel,vec3(.299,.587,.114))-.502;
  vec2 slope=(texel.rb-texel.gg)*vec2(.2222,.4);
  float rough=clamp(.362-.232*albedo,.21,.495);
  vec3 bump=upright?along*slope.x+across*slope.y:across*slope.x+along*slope.y;
  vec3 n=normalize(normal+1.42*(bump-normal*dot(normal,bump)));
  float tilt=dot(n-normal,vec3(-.32,.86,.38));
  vec3 r=reflect(-eye,n);
  float strip=r.y-.24;
  float band=rough*rough;
  float lustre=band*band/(strip*strip+band*band);
  vec3 dyed=tint*max(vec3(.12),1.+albedo*vec3(1.17,1.34,1.54)+tilt*.82);
  return dyed+vec3(.044,.025,.012)*lustre*(.72+.42*openSky)*(.88+.58*albedo);
}
`;function as(t,e,a,o,s){if(o<.9)return!1;let r=t.position,f=2.469*e-r.x;if(e*f<=0||Math.abs(r.z-a)>.69||r.y<.32||r.y>2.1)return!1;t.updateMatrixWorld();for(let d=0;d<4;++d){if(s.set(d&1?1:-1,d&2?1:-1,0).unproject(t).sub(r),s.x*e<=0)return!1;let m=f/s.x,A=r.y+m*s.y;if(Math.abs(r.z-a+m*s.z)>.69||A<.32||A>2.1)return!1}return!0}async function ss(){let t=await fetch("assets/bh/koshi.bin");if(!t.ok)throw Error("Door model unavailable");let e=new DataView(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(!e.byteLength||e.byteLength%33)throw Error("Incomplete doors");let a=[],o=[],s=[];for(let f=0;f<e.byteLength;f+=11){for(let d=0;d<3;d++)a.push(e.getInt16(f+2*d,!0)/1e4),o.push(e.getInt8(f+6+d)/126);s.push(e.getInt8(f+9),e.getInt8(f+10))}for(let f of[0,1,2,2,1,3])a.push(f%2?.87:-.87,f>1?2.23:.19,-.034),o.push(0,0,1),s.push(4,0);let r=new le;for(let[f,d,m]of[["position",a,3],["normal",o,3],["rail",s,2]])r.setAttribute(f,new Ke(d,m));return r}async function va(t,e,a){let o=await ss(),s=new ke,r=new be,f,d={room:{value:null},cedar:{value:a.cedar},pine:a.pine,noise:{value:e},pixels:{value:r},slide:{value:0},rack:{value:0},blend:{value:0},tone:{value:new je},stain:{value:new je},sun:{value:0},seconds:{value:0},lamp:{value:1.33},rain:{value:1}},m=new Z({uniforms:d,side:ye,transparent:!0,forceSinglePass:!0,vertexShader:`
    attribute vec2 rail;
    uniform float slide;
    varying float finish;
    varying vec3 p,N,eye,street;
    void main(){
      p=position;
      finish=rail.x;
      vec3 pos=p;
      pos.x+=rail.y*.793*slide;
      street=(modelMatrix*vec4(pos,1.)).xyz;
      vec4 mv=modelViewMatrix*vec4(pos,1.);
      N=normalMatrix*normal;
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying float finish;
    varying vec3 p,N,eye,street;
    uniform sampler2D room,noise,cedar;
    uniform vec2 pixels;
    uniform vec3 tone,stain;
    uniform float slide,blend,sun,seconds,lamp,rain,rack;
    ${ut}
    ${bt}
    ${Ge}
    void main(){
      vec2 uv=gl_FragCoord.xy/pixels;
      float lead=pow(1.-slide,1.3);
      // The room camera already tracks the eye. No edge stretching or
      // second zoom on the pane, including the last pixel at the cut.
      vec2 pane=uv;
      vec2 pixelSpan=fwidth(p.xy);
      float edge=smoothstep(.72,.86,abs(p.x));
      vec3 n=normalize(N),v=normalize(eye);
      float rim=pow(max(0.,1.-abs(dot(n,v))),3.);
      vec3 r=reflect(-v,n);
      vec3 c;
      if(finish>3.5){
        c=texture2D(room,pane).rgb;
        // Rack from the moving cedar to the counter. The shallow blur
        // only runs on the exposed opening, using the existing grab.
        if(rack>0.){
          vec2 d=vec2(rack)/pixels;
          c=.32*c+.17*(texture2D(room,pane+d).rgb+texture2D(room,pane-d).rgb+
                 texture2D(room,pane+vec2(d.x,-d.y)).rgb+texture2D(room,pane+vec2(-d.x,d.y)).rgb);
        }
        // Adapt to tungsten on the dark side of the sill. Fade the
        // recessed jamb shadow independently from the leaf's travel.
        float gap=max(.0,.793*slide-abs(p.x));
        float shadow=1.-smoothstep(.0,.105,gap);
        c*=1.-lead*(.13+.06*sun+.18*edge+.095*shadow);
        c+=lead*(.028+.043*shadow)*tone;
      }else if(finish>2.5){
        float width=max(pixelSpan.x,pixelSpan.y);
        float rib=sin(447.*p.x)*(1.-smoothstep(.003,.011,pixelSpan.x));
        vec3 view=normalize(cameraPosition-street);
        float side=sign(street.x);
        vec2 path=glassPath(view);
        float frost=texture2D(noise,p.xy*vec2(3.1,.81)).r;
        vec4 water=rainOnPane(p.xy,seconds,rain,width);
        float end=min(abs(abs(p.x)-.786),abs(abs(p.x)-.062));
        float joint=min(abs(p.y-1.11),abs(p.y-1.899));
        float cavity=1.-smoothstep(.006,.087,min(end,joint));
        float haze=clamp(.12+.22*frost+.24*cavity-.14*water.w,0.,.65);
        float reflectivity=paneReflectance(abs(view.x));
        vec3 normal=normalize(vec3(-side,water.y,side*(water.x+.019*rib)));
        vec3 ray=reflect(-view,normal);
        // Screen transmission uses the captured room. The outdoor radiance
        // stays in world space, independent of which leaf slides past it.
        vec2 slope=vec2(rib*.005,0.)+water.xy*.16+path*vec2(side,1.)*.039;
        vec2 offset=vec2(.0019+.0071*haze,.0027)*(.44+lead);
        vec2 st=pane+slope*(.48+lead);
        vec3 behind=texture2D(room,st+offset).rgb;
        behind=mix(behind,texture2D(room,st-offset).rgb,.48);
        vec3 sky=mix(vec3(.039,.135,.17),vec3(.41,.249,.136),sun);
        vec3 image=glassReturn(street,ray,path,haze,reflectivity,lamp,sun);
        // A recessed surface receives a short, soft shadow from the grille.
        float lattice=abs(mod(abs(p.x)-.092+.0415+.009,.083)-.0415);
        float shade=1.-smoothstep(.006,.016+pixelSpan.x,lattice);
        float rimLight=smoothstep(.002,.068,end);
        vec3 clear=behind*vec3(.94,.959,.971)*(.96-.24*reflectivity);
        c=mix(clear,sky,haze*.71)+sqrt(max(vec3(0.),image))*.46;
        c+=vec3(.21,.317,.35)*reflectivity+.092*water.z+.018*water.w+.012*rib;
        c*=.84+.16*rimLight;
        c*=1.-.205*shade;
      }else{
        float x=abs(p.x);
        float rail=min(min(abs(p.y-.28),abs(p.y-.626)),min(abs(p.y-1.11),min(abs(p.y-1.899),abs(p.y-2.154))));
        float post=min(abs(x-.034),abs(x-.815));
        // Alder cross rails and vertical cedar have separate end grain.
        bool along=post>.033 && (rail<.03 || p.y>2.2 || p.y<.24);
        vec2 st=along?p.xy:p.yx;
        float fibre=texture2D(noise,st*vec2(.18,4.36)).r;
        vec4 patina=texture2D(cedar,st*vec2(.49,2.45)+vec2(.117,fibre*.036));
        float varnish=patina.a;
        vec3 key=normalize(vec3(-.57,.84,.63));
        float spec=pow(max(0.,dot(r,key)),mix(36.,13.,patina.b));
        float lip=abs(n.x)+abs(n.y);
        vec3 wood=mix(vec3(.097,.048,.021),vec3(.50,.247,.117),.36*fibre+.64*varnish);
        wood=mix(wood,stain*(.16+.42*fibre+.6*varnish),.68);
        float head=smoothstep(.7,2.03,p.y);
        c=wood*(.38+.46*max(0.,dot(n,key))+.143*head)+.044*rim;
        float warm=1./(1.+dot(street-vec3(lamp,1.87,-5.),street-vec3(lamp,1.87,-5.)));
        c+=wood*warm*vec3(.64,.25,.11);
        if(finish>1.5)c*=.34;
        else if(finish>.5){
          float band=1./(1.+pow(13.*abs(r.y-.067),2.));
          float paten=clamp(.34+.42*patina.g+.13*varnish-.24*patina.b,0.,1.);
          c=vec3(.76,.439,.16)*paten*(.72+.85*lip)+.15*rim;
          c+=vec3(.86,.65,.33)*(.57*band+.077*head)+vec3(.12,.19,.245)*max(0.,r.y);
        }
        c+=vec3(.87,.64,.34)*(spec+.095*lip);
        // Directional reveal shade along the mullions and a small offset
        // contact on the lacquer plate from the raised 32 mm brass pull.
        float recess=1.-smoothstep(.027,.065,p.z);
        float shade=min(smoothstep(.016,.085,rail),smoothstep(.026,.094,post));
        float handle=length(max(vec2(0.),abs(p.xy-vec2(sign(p.x)*.115+.023,1.099))-vec2(.011,.137)));
        c*=1.-.46*recess*(1.-shade);
        c*=1.-.57*(1.-smoothstep(.001,.03,handle))*(1.-smoothstep(.073,.107,p.z));
        c*=.67+.33*smoothstep(.0,.14,2.235-p.y);
        // Feet darken the threshold. Palms wear the lacquer at handle height.
        float grain=patina.r;
        float touch=exp(-19.*(p.y-1.11)*(p.y-1.11));
        float toe=1.-smoothstep(.01,.29,p.y+.094*grain);
        float rubbed=smoothstep(.28,.92,.53*grain+.47*varnish)*touch;
        c*=1.-.48*toe;
        c+=vec3(.18,.091,.027)*rubbed*(.32+.76*lip+.3*spec);
        c+=tone*(.035+.08*smoothstep(1.3,2.1,p.y));
        if(finish<.5)c=carvedPine(c,p.zyx,normalize(vec3(1.,0.,0.)),v.zyx,!along,.74);
      }
      gl_FragColor=vec4(c,blend);
    }`}),A=new $(o,m),v=new R;s.add(A);function i(l,h){t.domElement.dataset.slider=l.toFixed(3),document.dispatchEvent(new CustomEvent("slider",{detail:{slide:l,z:h}}))}return{capture(l,[h,u],w){return as(l,h,u,w,v)?(i(1,u),!1):(t.getDrawingBufferSize(r),(!f||f.image.width!==r.x||f.image.height!==r.y)&&(f?.dispose(),f=new oo(r.x,r.y),f.magFilter=f.minFilter=Nt,d.room.value=f),t.copyFramebufferToTexture(f),!0)},paint(l,[h,u,w,x],g,n){A.rotation.y=-h*Math.PI/2,A.position.set(2.435*h,0,u),d.tone.value.set(w),d.stain.value.set(x).convertLinearToSRGB(),d.slide.value=W(g,.16,.9),d.blend.value=W(g,0,.2);let p=t.domElement,c=d.slide.value;d.rack.value=p.dataset.quality==="eco"?0:Math.min(2.2,r.x*.0028,r.y*.0028)*(1-W(g,.23,.74)),i(c,u),d.sun.value=n,d.seconds.value=a?.living?.time??0,d.rain.value=1-(a?.living?.afterRain??0),d.lamp.value=a?.living?.lampX??1.33;let y=t.autoClear;try{t.autoClear=!1,t.clearDepth(),t.render(s,l)}finally{t.autoClear=y}}}}var Ee=[[1,-3.75,16738342,9848365],[-1,-7.4,16728609,9772561],[1,-14.42,15508578,5255710],[-1,-18.95,16752518,3500118],[1,-22.12,16755560,2108481],[-1,-26.65,16763778,6305829]];function rs([t,e],a){let o=[[0,t*2.28,1.49,e,t*4,1.49,e,60,0],[.135,t*1.46,1.51,e+.015,t*3.69,1.55,e-.08,60,.002],[.246,t*.521,1.57,e-.11,t*2.82,1.67,e-1.04,59,.006*t]];if(!a)return[...o,[.5,0,1.55,e-.6,.45,1.72,e-4.3,55,.01],[.745,-.18,1.41,e-1.6,.01,1.48,-30,54,.002],[1,.06,1.59,e-2.65,.17,2.24,-32,53,0]];let[s,r]=a;return[...o,[.412,.028*t,1.576,e+.303*(r-e),.47*t,1.19,e+.303*(r-e)-3.37,54,.009*t],[.551,-.158*t,1.536,e+.666*(r-e),s*1.89,1.682,r-1.21,54,-.003*t],[.691,s*.157,1.57,r+.478,2.61*s,1.816,r-.255,57,-.009*t],[.789,.674*s,1.55,r+.14,2.71*s,1.74,r,59,-.006*t],[.91,1.64*s,1.5,r+.015,3.8*s,1.53,r,60,0],[1,2.28*s,1.49,r,4*s,1.49,r,60,0]]}var is=Ee.map((t,e)=>rs(t,Ee[e+1])),ns=t=>t-.008*Math.sin(Math.PI*4*t),ls=t=>fo(t,.879,.956);function ma(t,e,[a,o],s,r=!1){if(s>=1)return 0;let f=1-s,d=r?f:f*W(f,0,.34),m=Math.sin(e.rotation.y+a*Math.PI/2),A=a*(e.position.z-o),v=Math.min(1,t.aspect/.85),i=r?0:.18*d;return t.translateZ(i),t.translateX(v*.135*Math.tanh(A*1.42)*d),t.rotation.reorder("YXZ"),t.rotation.y+=v*m*.34*d,t.rotation.x+=.46*e.rotation.x*d,r||(t.fov+=4.2*d,t.updateProjectionMatrix()),i}function ga(t,e,a,o,s){let r=gt(),f=yt(t,r),d={},m={2:0,4:0,6:0,8:0,10:0},A=0,v=-1,i,l=a.clone();va(t,r,e).then(b=>{i=b,o.dataset.rail="ready",s()}).catch(()=>{o.dataset.rail="cloth"});let h=()=>new Promise(b=>window.requestIdleCallback?requestIdleCallback(b,{timeout:350}):setTimeout(b,30)),u={2:()=>import("./shared-E4XFWL2W.js"),4:()=>import("./shared-GXZF2YRF.js"),6:()=>import("./shared-GPQTXVSI.js"),8:()=>import("./shared-G5PD3ZLM.js"),10:()=>import("./shared-M27264VS.js")},w=!1,x=!1;async function g(b){for(let B of b){let k=co[B];try{let O=await u[B]();await h();let T=await O[k](h),I=a.clone();T.pose(I,.45,o.clientWidth<=720);let V=t.getRenderTarget(),z;try{t.setRenderTarget(B===10||o.dataset.quality==="eco"?null:e.optics.film),z=t.compileAsync(T.scene,I)}finally{t.setRenderTarget(V)}await z,d[B]=T,o.dataset[k]="ready",s(B)}catch(O){console.warn("Using shop still",k,O)}}}function n(b){w||(w=!0,g([2,4])),b>4&&!x&&(x=!0,g([6,8,10]))}function p(b,B,k,O,T=1){if(O.aspect=a.aspect,b===0){let E=B<0?.956:2.13-.19*W(B,0,.62)+.19*W(B,.62,1),Q=B<0?it(O,.879+.077*T,k,!0):it(O,E,k),M=ma(O,a,Ee[0],T,B<0);return e.paint(O,E,Q+M,0,!!i)}if(!d[b])return!1;let I=Math.min(B,1-B),V=I*(1-W(I,0,.09)),z=b===2?po(B)+(B>.5?V:0):b===10?B-(B<.5?V:0):B+(B<.5?-V:V);return d[b].pose(O,z,k,m[b]),ma(O,a,Ee[b/2],T),e.optics.detail(d[b].scene,O,b,z),!0}function c(b,B,k){let O=ls(b),T=!!i&&o.dataset.bar==="ready";if(T&&O>0&&O<1&&(p(0,-1,B,l,O),!i.capture(a,Ee[0],O)))return;let I=e.paint(a,b,k,0,T);return T&&O>0&&O<1&&i.paint(a,Ee[0],O,0),I}function y(b,B,k,O){let T=_e(b),I=Ao(b,T),V=O&&v===T?Math.max(0,Math.min(.15,(k-A)/1e3)):0;if(A=k,v=O?T:-1,!(T%2)){T>0&&(m[T]+=V);let F=p(T,I,B,a);return F||t.clear(),!i&&T<10&&I>.91&&f.paint(a,.846+.112*W(I,.91,1)),!i&&T>0&&I<.12&&f.paint(a,.958+.205*W(I,0,.12)),F}let z=(T-1)/2,E=ns(I),Q=St(is[z],E,a);B&&(a.fov+=7,a.updateProjectionMatrix());let M=E<.31,D=M?1-E/.31:(E-.675)/.325,S=M?z:z+1,P=W(b,6,24.9);D>0&&i&&d[S*2]&&(m[S*2]+=V);let N=D>0&&Ee[S]&&i&&p(S*2,M?1:0,B,l,D);return N&&!i.capture(a,Ee[S],D)||(e.paint(a,mt(b),Q,P,!0,E),N&&i.paint(a,Ee[S],D,P),!i&&Ee[S]&&D>.58&&f.paint(a,M?1.163-.205*W(D,.58,1):.846+.112*W(D,.58,1))),!0}return{prepare:n,paint:y,firstDoor:c}}function ua(t){let e=document.createElement("canvas");e.width=256,e.height=128;let a=e.getContext("2d");a.fillStyle="#fff";let{position:o,kind:s}=t.geometry.attributes;for(let f=0;f<o.count;f+=4)if(!(s.getX(f)!==4||o.getX(f)>0||Math.abs(o.getZ(f)+1.01)>.74))for(let d of[-1,1]){a.beginPath();for(let m=0;m<4;m++){let A=f+m,v=.46+d*(o.getX(A)+2.38),i=o.getZ(A)+1.01+.19*v,l=o.getY(A)-.48*v;a.lineTo(64+64*(d+1)+72*i,116-82*l)}a.closePath(),a.fill()}let r=new ce(e);return r.flipY=!1,r}var wa=`
uniform sampler2D bamboo;
float leaves(vec3 p,float clock){
  if(p.y>1.65 || abs(p.x)<2.57 || abs(p.x)>3.04)return 0.;
  float side=sign(p.x);
  float start=side>0.?8.68:8.;
  int index=int(clamp(floor((start-p.z)/3.85+.5),0.,10.));
  // Plant locations in yokocho.js. Negative bank 2,5,6,9. Positive 3,4,6,7.
  if((((side>0.?216:612)>>index)&1)==0)return 0.;
  float centre=start-3.85*float(index)+((index&1)==0?-1.31:1.18);
  float wind=sin((p.z-.087)*5.+clock*19.+p.y+.22)*smoothstep(.19,1.21,p.y);
  float depth=abs(p.x)-2.84;
  vec2 q=vec2(p.z-centre-.19*depth-.037*wind,p.y+.48*depth-.01*side*wind);
  if(abs(q.x)>.78)return 0.;
  vec2 pixel=vec2(64.+64.*(side+1.)+72.*q.x,116.-82.*q.y);
  float alpha=textureLod(bamboo,pixel/vec2(256.,128.),1.12).a;
  return alpha*(1.-smoothstep(.61,.75,abs(q.x)))*smoothstep(.08,.31,p.y);
}
`,xa=`
float castFrom(vec2 receiver,vec2 source,vec2 caster){
  vec2 atCanopy=mix(receiver,source,1.78/3.58)-caster;
  float separation=dot(source-receiver,source-receiver);
  float penumbra=.073+.008*min(22.,separation);
  return (1.-smoothstep(.565-penumbra,.565+penumbra,length(atCanopy)))*
         (1.-smoothstep(7.,29.,separation));
}
float kasaShadow(vec2 receiver,vec2 caster,float morning){
  vec2 lamp=mix(vec2(1.24,2.3),vec2(1.24,-14.),morning);
  return max(castFrom(receiver,lamp,caster),castFrom(receiver,vec2(-1.28,-7.3),caster));
}
// Project warm window light and a moving silhouette through the timber
// grilles. Match the lit quadrants of shop-atlas and the indoor clock.
float latticeLight(vec2 p,float clock,float footprint){
  float x=abs(p.x);
  if(x<.62||x>2.55)return 0.;
  float side=sign(p.x);
  float dz=p.y-(side>0.?8.68:8.);
  float bay=floor((dz+1.925)/3.85);
  int index=int(clamp(-bay,0.,10.));
  if((((side>0.?1740:1622)>>index)&1)==0)return 0.;
  float depth=2.85-x;
  float z=(dz-bay*3.85)*1.19/(1.19+depth);
  float shift=fract(bay*.347+side*.17+clock*.321);
  float guest=smoothstep(.115,.37+.11*depth,abs(z*side-(shift-.5)*12.));
  float stripe=abs(mod(z+.57,1.14)-.57);
  float filterWidth=.024+depth*.087+min(.25,footprint);
  float gap=smoothstep(.0,filterWidth,stripe);
  float soft=mix(gap,.86,smoothstep(.01,.245,filterWidth));
  return (.175+.825*guest)*soft*(1.-smoothstep(.84,1.27,abs(z)))*
    smoothstep(.62,1.28,x)*(1.-smoothstep(2.12,2.55,x))*
    (1.-smoothstep(1.53,1.92,abs(dz-3.85*bay)));
}
`;function ya(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d"),a=173;function o(){return a=Math.imul(1664525,a)+1013904223>>>0,a/4294967296}function s(i,l,h,u,w){e.fillStyle=w,e.fillRect(i,l,h,u)}function r(i,l,h,u){e.fillStyle=u,e.beginPath(),e.arc(i,l,h,0,2*Math.PI),e.fill()}function f(i,l,h,u){let w=e.createRadialGradient(i,l,0,i,l,h);w.addColorStop(0,u),w.addColorStop(1,"transparent"),r(i,l,h,w)}function d(i,l,h){e.save(),e.translate(i,l);for(let u=0;u<19;u++){e.save(),e.rotate((o()-.5)*1.48);let w=37+o()*46;s(0,-w,1,w,"#667044");for(let x=0;x<6;x++)e.fillStyle=["#758443","#3c5332","#698065","#1f443b"][u%4],e.beginPath(),e.ellipse(x%2?4:-3,-w*.41-x*4,3,8,x%2?.65:-.65,0,Math.PI*2),e.fill();if(u%3!==1)for(let x=0;x<18;x++){let g=x*2.4,n=Math.sqrt(x)*1.45;r(Math.cos(g)*n,-w+Math.sin(g)*n,1.3+2*o(),x%4===0?"#ffc786":h)}e.restore()}s(-17,-34,34,34,"#514539"),s(-15,-34,9,33,"#938170"),s(-19,-35,38,4,"#bfaa86"),s(-12,-21,24,10,"#dbc692"),s(-8,-18,16,1,"#443a30"),s(-6,-16,12,1,"#443a30"),e.restore()}let m=["#cb5746","#d9ae78","#274260","#953934","#79a799","#d5c8ab"];function A(i,l,h){e.save(),e.translate(i,l),e.rotate((o()-.5)*.064),s(-2,-1,52,51,"#130b08"),s(0,0,48,48,m[h%6]);let u=h%2?"#22283b":"#fff4ce";if(h%4===0)r(23,25,18,"#101821"),r(23,25,5,u),r(23,25,1,"#461b17");else if(h%4===1)for(let w=0;w<8;w++)s(7+w*4,12+Math.sin(w*.5)*8,2,18,u);else if(h%4===2){r(30,17,10,"#f97836");for(let w=0;w<16;w++)s(w*3,37-o()*12,3,11,"#141b30")}else for(let w=0;w<6;w++)r(11+w%3*13,16+Math.floor(w/3)*14,6,w===4?"#fff9df":u);e.font="bold 4px Georgia",e.fillStyle=u,e.fillText(["NEON","\u591C\u306E\u97F3","TOKYO","AM 04"][h%4],4,6),s(36,2,9,1,u),s(0,45,48,2,u),e.restore()}for(let i=0;i<=1;i++){e.save(),e.translate(i*512,0),e.beginPath(),e.rect(0,0,512,512),e.clip(),s(0,0,512,512,i?"#132435":"#23342a");for(let l of[132,247,362,477]){if(f(71,l-55,102,"#ba6936"),f(319,l-51,154,i?"#a25433":"#ce854c"),s(0,l-101,512,5,"#f9b371"),i){for(let h=0;h<512;h+=3)s(h,l-62-o()*9,1+o(),76,m[Math.floor(o()*6)]);for(let h=0;h<8;h++)A(7+63*h,l-48,h+Math.floor(l/115)*3)}else for(let h=0;h<7;h++)d(44+72*h,l,["#fff7d7","#ef6652","#eab590","#e99ea8"][Math.floor(o()*4)]);s(0,l,512,15,"#321814"),s(0,l,512,3,"#b96d3f")}for(let l of[56,208,374]){let h=l===208?110:75;s(l,0,2,h,"#190e0a"),f(l,h,113,"#ff9946b0"),r(l,h,11,"#ffefb4"),e.fillStyle="#241918",e.beginPath(),e.arc(l,h-3,24,Math.PI,Math.PI*2),e.fill(),s(l-24,h-4,48,3,"#d78241")}e.restore()}let v=new ce(t);return v.colorSpace=pe,v.anisotropy=2,v}var ba=`
vec3 rainMark(vec2 road,float time,float footprint,float pool){
  // Give each impact a new position, interval and initial phase. Its
  // envelope dies before reaching a cell boundary or changing the seed.
  vec2 tile=road*2.13;
  vec2 id=floor(tile);
  vec3 seed=fract(vec3(id.xyx)*vec3(.1031,.0973,.11369));
  seed+=dot(seed,seed.yzx+33.33);
  seed=fract((seed.xxy+seed.yzz)*seed.zyx);
  float tick=time*(.84+.74*seed.z)+seed.x;
  vec2 jitter=fract(seed.xy+floor(tick)*vec2(.75487767,.56984029));
  vec2 offset=(fract(tile)-.5-(jitter-.5)*.308)/2.13;
  float radius=length(offset);
  float age=fract(tick);
  float front=.157*age*(1.45-.45*age);
  float dist=front-radius;
  float envelope=smoothstep(.0,.075,age)*(1.-smoothstep(.32,.95,age))
    *(1.-smoothstep(.117,.156,radius))*(.10+.9*pool);
  // The returning trough is broader and weaker than the leading crest.
  // Filter in world units, before specular projection at a grazing angle.
  float limit=1.-smoothstep(.008,.038,footprint);
  float wave=sin((dist+.004)*135.)*
    smoothstep(-.023,.001,dist)*(1.-smoothstep(.012,.064,dist));
  float a=envelope*limit*wave;
  return vec3(offset*(a/(radius+.004)),a);
}
vec3 wetImage(sampler2D source,vec4 projected,mat4 projector,vec3 V,
              vec2 slope,float distanceToEye,float spread,bool low){
  // First order change of a reflected view direction when the water
  // normal tilts. Project the actual reflected ray, including roll, so
  // circular ripples stay anchored during a turn or a reverse scrub.
  vec3 d=vec3(V.y*slope.x,dot(V.xz,slope),V.y*slope.y);
  vec4 ray=projected+projector*vec4(d*(2.*distanceToEye),0.);
  vec2 raw=.5+.5*projected.xy/max(.001,projected.w);
  vec2 bent=.5+.5*ray.xy/max(.001,ray.w);
  // A small overscan in the existing target supplies real outside
  // neighbours. Reduce the kernel only when it exhausts this margin.
  vec2 margin=min(raw,1.-raw);
  vec2 uv=raw+clamp(bent-raw,-margin*.68,margin*.68);
  vec2 offset=vec2(.0016,.0025+spread);
  offset=min(offset,.37*min(uv,1.-uv));
  vec3 core=texture2D(source,uv).rgb;
  vec3 inner=.5*(texture2D(source,uv+offset).rgb+texture2D(source,uv-offset).rgb);
  vec3 outColor=mix(core,inner,.21+.39*smoothstep(.0,.026,spread));
  if(!low){
    vec3 outer=.5*(texture2D(source,uv+2.6*offset).rgb+texture2D(source,uv-2.6*offset).rgb);
    outColor=mix(outColor,outer,.22*smoothstep(.001,.027,spread));
  }
  return outColor;
}
float waterReturn(float eye,float pool,float roughness,float cover){
  // Water / air interface. The artistic floor accounts for unresolved
  // broad light in the low-dynamic-range image of the signs.
  float x=1.-clamp(eye,0.,1.);
  float fresnel=.0204+.9796*x*x*x*x*x;
  float glass=.31+.37*pool;
  float strength=mix(glass,.98,fresnel);
  return strength*(1.-.77*roughness)*mix(cover,1.,.77*pool);
}
`;function Ba(t){let e=new We(1,1,{colorSpace:pe,depthTexture:new ao(1,1,qt),generateMipmaps:!0,minFilter:ct}),a=new ke,o={image:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new be},optics:{value:new ze},compact:{value:!1},display:{value:!1},lane:{value:!1}},s=new $(new Be(2,2),new Z({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 uv0;
      void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
      varying vec2 uv0;
      uniform sampler2D image,depth;
      uniform vec2 pixel;
      uniform vec4 optics;
      uniform bool compact,display,lane;
      // Linear in diopters, so a change of focus has a consistent speed
      // between the counter and the far wall. Negative on the near side.
      float defocus(vec2 st){
        return 1.-optics.z*mix(optics.x,optics.y,texture2D(depth,st).r);
      }
      void main(){
        float delta=defocus(uv0);
        float radius=min(1.,max(0.,abs(delta)-.087)*1.48)*optics.w;
        vec3 clean=textureLod(image,uv0,0.).rgb;
        // Suppress sub-pixel glints on wet edges without blurring the
        // rest of a label. Reuse the film mip chain instead of MSAA targets.
        float edge=smoothstep(.03,.24,fwidth(delta));
        float energy=fwidth(dot(clean,vec3(.2126,.7152,.0722)));
        float aa=min(.56,.41*edge+.29*smoothstep(.134,.46,energy));
        vec3 col=mix(clean,textureLod(image,uv0,1.).rgb,aa);
        if(radius>.48){
          // Use the prefiltered cone for large offsets. Reject nearer,
          // sharply focused silhouettes rather than smearing them into light.
          float level=max(0.,log2(max(radius,1.))-(compact?1.12:1.55));
          vec3 sum=textureLod(image,uv0,level).rgb;
          float norm=1.;
          for(int i=0;i<12;i++){
            if(compact && i>=5)break;
            float k=float(i)+.5;
            vec2 iris=vec2(cos(2.39996323*k),sin(2.39996323*k))*sqrt(k/(compact?5.:12.));
            vec2 st=uv0+pixel*radius*iris;
            float other=defocus(st);
            float mask=smoothstep(.04,.31,abs(other));
            float keep=delta>0.?smoothstep(.0,.22,other):mix(.15,1.,mask);
            vec3 c=textureLod(image,st,level).rgb;
            vec3 meter=min(c,vec3(1.65));
            float w=keep*(1.+dot(meter*meter,vec3(2.65,2.38,1.26)));
            sum+=c*w; norm+=w;
          }
          col=mix(col,sum/norm,smoothstep(.48,1.65,radius));
        }
        if(lane){
          // Soft spill around bright paper and tube lights from the
          // existing linear mip pyramid. No feedback across a reverse
          // scroll. Do not pick up lettering or overlay UI as a source.
          float level=log2(.019/max(pixel.x,pixel.y));
          vec3 veil=textureLod(image,uv0,max(1.,level)).rgb;
          if(!compact)veil=mix(veil,textureLod(image,uv0,level+1.38).rgb,.34);
          float hot=max(veil.r,max(veil.g,veil.b));
          float scatter=smoothstep(.16,.88,hot)*.096;
          vec3 key=min(veil,vec3(2.4))*vec3(1.12,.89,.76);
          float luma=dot(col,vec3(.213,.715,.072));
          vec2 axis=uv0-.5;
          float aperture=1.-.19*dot(axis,axis);
          // Protect wet midtones. Keep the blacks cool while rolling
          // highlights toward warm paper rather than clipping one channel.
          float toe=smoothstep(.009,.24,luma);
          col*=aperture*mix(.779,1.154,toe);
          col+=scatter*key*(1.-min(col,vec3(1.)));
          col=col/(1.+.225*max(vec3(0.),col-.36));
        }
        // Kaede has an authored display response. The other sets provide
        // linear radiance, including the wet street's secondary reflections.
        vec3 shoulder=max(vec3(0.),col-.79);
        col-=shoulder*shoulder/(.229+shoulder);
        if(!display)col=sRGBTransferOETF(vec4(max(col,vec3(0.)),1.)).rgb;
        gl_FragColor=vec4(col,1.);
      }`}));s.frustumCulled=!1,a.add(s);let r=t.domElement,f=new R,d=new R;function m(i,l,h,u){return i.getWorldDirection(f),Math.max(.09,d.set(l,h,u).sub(i.position).dot(f))}function A(i,l,h,u,w=!1){if(r.dataset.quality==="eco"){t.render(i,l);return}let x=o.compact.value,g=Math.min(x?4.1:15.5,(x?.0058:.0092)*Math.min(e.width,e.height));o.display.value=w,o.optics.value.set(1/l.near,1/l.far,h,u*g);try{t.setRenderTarget(e),t.render(i,l)}finally{t.setRenderTarget(null)}t.render(a,l)}let v=(i,l,h)=>1/((1-h)/i+h/l);return{film:e,warm:i=>t.compileAsync(a,i),resize(i,l,h){let u=!h&&i*l<=26e5&&t.extensions.has("EXT_color_buffer_float"),w=u?Yt:Gt;w!==e.texture.type&&(e.dispose(),e.texture.type=w,e.texture.colorSpace=u?ft:pe),e.setSize(i,l),o.compact.value=h,o.pixel.value.set(1/i,1/l)},street(i,l,h,u,w,x,g,n){let p=x?.greet??-1,c=0,y=u;if(p>0&&p<2.45&&g>=0&&g<13.1){let{x:V,y:z,z:E}=n;y=m(l,V,z+.104,E+.164),c=W(p,0,.29)*(1-W(p,1.86,2.43))*W(l.position.z-E,.64,1.25)*(1-W(y,7,9.5))}if(o.lane.value=!0,w!==void 0){let V=W(w,.23,.39)*(1-W(w,.6,.736));A(i,l,v(u,y,c),V*.43);return}let b=W(h,.165,.265)*(1-W(h,.333,.425)),B=W(h,.36,.484)*(1-W(h,.505,.615)),k=W(h,.573,.733)*(1-W(h,.805,.89)),O=v(u,m(l,-1.92,1.41,2.76),b);O=v(O,m(l,.075,.016,.84),B),O=v(O,m(l,1.33,1.86,-4.59),k);let T=t.domElement.dataset.message==="ready"?W(h,.547,.637)*(1-W(h,.664,.758)):0;O=v(O,m(l,1.79,1.515,-1.61),T);let I=(1-.48*T)*W(h,.075,.182)*(1-W(h,.816,.877))*(.29+b*.48+B*.51+k*.74);A(i,l,v(O,y,c),I)},detail(i,l,h,u){o.lane.value=!1;let w=W(u,.17,.42)*(1-W(u,.672,.88)),x,g;if(h===2){x=m(l,.317,.966,.335);let n=W(u,.055,.148)*(1-W(u,.175,.247));x=v(x,m(l,-1.034,1.32,1.69),n),g=.83*w+.55*n}else if(h===4)x=m(l,0,.062,0),g=w*.93;else if(h===6)x=m(l,0,.329,.092),g=w;else if(h===8)x=m(l,0,.09,0),g=w*.82;else{t.render(i,l);return}A(i,l,x,g,h===4)}}}var za=`
uniform sampler2D panorama;
uniform bool compact;
uniform float beerTap;
uniform float guestTime;
vec3 roomLight(vec3 d, float lod) {
  vec2 uv=vec2(atan(d.x,-d.z+1.e-6)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;
  vec3 rgb=textureLod(panorama,uv,lod).rgb;
  // Expand bright sources and retain the deep shadows between them.
  return rgb*rgb*(.62+1.12*rgb*rgb);
}
vec3 hashCell(vec2 a) {
  vec3 r=fract(a.xyx*vec3(.1031,.103,.0973));
  r+=dot(r,r.yzx+33.33);
  return fract((r.xxy+r.yzz)*r.zyx);
}
// One cap per jittered cell. The upper and lower lobes roll in opposite
// directions as the viewer crosses the glass. All coordinates are in metres.
vec3 moisture(vec2 uv, float scale, float view) {
  vec2 cell=uv*scale;
  vec3 seed=hashCell(floor(cell));
  vec2 o=(fract(cell)-.5-(seed.xy-.5)*.49)/(.035+.164*seed.z*seed.z);
  o.y*=.82;
  float t=dot(o,o);
  float mask=(1.-smoothstep(.59,1.15,t))*smoothstep(.23,.89,seed.z);
  float h=disk(o-vec2(view*.23,.49),9.)+.36*disk(o+vec2(.09,.45),4.);
  return vec3(mask*(h-.25-.29*t),o*mask);
}

float sparkle(vec2 uv) {
  vec2 id=floor(uv);
  vec3 seed=hashCell(id);
  vec2 d=(fract(uv)-.5-(seed.xy-.5)*.67);
  float r=length(d)*mix(13.,6.,seed.z);
  return smoothstep(.45,.94,seed.z)*(disk(d+vec2(.0,.053),217.)+.43*strip(r-.72,.19)-.39*strip(r,.46));
}

// The clink releases streams of CO2 at the bottom of the glass. Follow
// their fronts through the drink rather than brightening the entire image.
float cascade(vec2 uv, float t){
  float h=uv.y-1.058;
  float lane=floor(uv.x*114.);
  vec3 seed=hashCell(vec2(lane,1.8));
  float front=t*(.107+.058*seed.x);
  float plume=smoothstep(-.016,.013,front-h)*(1.-smoothstep(.02,.11,front-h));
  vec2 offset=vec2(uv.x+.0016*sin(h*95.+lane+3.*t),h-front);
  float fizz=sparkle(offset*vec2(114.,157.));
  return plume*(.08+.17*seed.z+1.38*fizz);
}

vec3 coldGlass(vec3 N,vec3 V,float dist) {
  vec2 local=p.xz-vec2(.62,.226);
  vec2 radial=local/max(length(local),.0001);
  float a=atan(local.x,local.y+1.e-6);
  vec2 uv=vec2(a*.053,p.y);
  float fine=1.-smoothstep(.68,1.91,dist);
  float pulse=0.;
  if(beerTap>=0. && beerTap<2.5)
    pulse=sin(beerTap*16.)*exp(-2.35*beerTap);
  vec3 bead=vec3(0.);
  if(fine>.001 && kind==5.) {
    bead=moisture(uv,85.,V.x);
    if(!compact)bead+=moisture(uv+vec2(.71,.2),206.,V.x)*.59;
    // A trickle pulls water from the capillary film, briefly clearing its
    // track. Phase varies per meridian. The reset is hidden below the heel.
    float id=floor(uv.x*39.);
    vec3 seed=hashCell(vec2(id,4.17));
    float phase=fract(guestTime*(.116+.036*seed.y)+seed.x);
    float below=p.y-1.236+.203*phase*phase;
    float x=fract(uv.x*39.)-.28-.44*seed.z+.036*sin(p.y*143.+id);
    float path=strip(x,.071)*smoothstep(-.002,.009,below)*(1.-smoothstep(.012,.059,below));
    vec2 drop=vec2(x*8.21,below*208.);
    float mask=(1.-smoothstep(.69,1.15,dot(drop,drop)))*smoothstep(1.059,1.07,p.y)*smoothstep(.1,.23,phase);
    float lit=disk(drop-vec2(.12,.47),15.)+.5*disk(drop+vec2(.12,.56),9.);
    bead=bead*(1.-.94*path)+vec3(lit-.38,drop)*mask;
    bead*=fine;
  }
  vec3 normal=normalize(N+vec3(radial.y*bead.y,bead.z,-radial.x*bead.y)*.23);
  float mu=clamp(dot(normal,V),0.,1.);
  float F=.043+.957*pow(1.-mu,5.);
  vec3 reflection=roomLight(reflect(-V,normal),mix(3.2,1.63,fine));
  float facing=abs(dot(radial,normalize(V.xz+vec2(.0001))));
  float border=1.-smoothstep(.13,.36,facing);
  vec3 shine=reflection*(.35+F)+pow(reflection,vec3(3.))*.13;
  vec3 colour=vec3(0.);
  if(kind==6.) {
    vec2 coord=mix(uv,p.xz,step(.83,normal.y));
    float pores=texture2D(noise,coord*38.).r;
    float froth=texture2D(noise,coord*9.).r;
    float wave=pulse*sin(a*3.+beerTap*2.)*.38;
    vec3 ivory=mix(vec3(.87,.65,.41),vec3(1.,.96,.84),smoothstep(1.23,1.254,p.y));
    float micro=smoothstep(.22,.62,texture2D(noise,coord*128.).r);
    float skin=.71+.17*pores+.14*froth+.1*normal.y-.23*border+.13*micro;
    if(fine>.001)skin+=.28*fine*sparkle(coord*219.);
    colour=ivory*(skin+wave*.28)+shine*.22;
  } else {
  // Two Snell interfaces through the local circular cross-section. The
  // liquid and thick clear foot have different optical paths and IORs.
  float ior=kind==13.?1.51:1.34;
  vec3 entry=vec3(radial.x,0.,radial.y);
  vec3 ray=refract(-V,entry,1./ior);
  float chord=max(0.,-2.*dot(entry,ray)/max(dot(ray.xz,ray.xz),.01));
  vec3 back=normalize(entry+chord*vec3(ray.x,0.,ray.z));
  vec3 outDir=refract(ray,-back,ior);
  if(dot(outDir,outDir)<.001)outDir=reflect(-V,normal);
  vec3 behind=roomLight(outDir,mix(3.7,2.24,fine));
  if(kind==13.) {
    float groove=pow(.5+.5*cos(p.y*584.+.7*normal.y),3.);
    vec3 baseGlass=mix(behind*vec3(.26,.41,.58),vec3(.65,.53,.38),step(1.19,p.y));
    float foot=strip(p.y-1.052,.0016)+.61*strip(p.y-1.043,.0007);
    colour=baseGlass+.62*shine+.17*reflection+groove*vec3(.27,.2,.1)+vec3(.04,.04,.05);
    colour+=vec3(.54,.25,.042)*foot*(.22+.78*sin(8.*a+V.x)*sin(8.*a+V.x));
  } else {
  float depth=clamp(chord*.5,0.,1.);
  float height=smoothstep(1.06,1.24,p.y);
  vec3 absorption=exp(-vec3(1.,1.72,5.75)*depth);

  float caustic=exp(-abs(facing-.41)*24.);
  float heel=exp(-abs(p.y-1.071)*76.);
  // Backscatter under the head and a concentrated amber edge by the wall.
  vec3 c=absorption*(.13+mix(behind,vec3(dot(behind,vec3(.5,.4,.1))),.72)*.89+vec3(.65,.74,.12)*height);
  c+=mix(vec3(.25,.099,.009),vec3(.57,.4,.032),height)*(.72+.21*sin(a*3.+V.x));
  c+=vec3(.85,.51,.065)*(.35*caustic+heel*.58+.35*exp(-abs(p.y-1.227)*69.));
  if(fine>.001){
    // Use the same clock as the regulars, even as the viewer steps back.
    vec2 stream=uv*vec2(101.,88.);
    stream.y-=guestTime*(3.71+1.08*sin(floor(stream.x)*8.));
    float bubbles=sparkle(stream);
    if(!compact)bubbles+=.54*sparkle((uv-vec2(0.,guestTime*.021))*182.);
    c+=vec3(1.,.88,.55)*fine*bubbles*.49;
    if(beerTap>=0. && beerTap<2.5){
      float clink=cascade(uv,beerTap);
      if(!compact)clink+=.54*cascade(uv+vec2(.052,0.),beerTap*1.233);
      c+=vec3(1.,.79,.34)*clink*fine;
    }
    c+=bead.x*vec3(.92,.9,.82);
  }
  float cap=p.y-1.232+texture2D(noise,uv*34.).r*.006-.006*pulse*sin(a);
  float collar=smoothstep(-.009,.001,cap);
  c=mix(c,vec3(.84,.61,.28),collar*.87);
  c+=vec3(.25,.19,.08)*strip(cap+.005,.0011)*(.56+.41*sin(46.*a));
  c*=1.-.89*border;
  c+=vec3(.87,.64,.39)*strip(facing-.249,.023);
  vec2 crest=vec2(a*.69,(p.y-1.159)*12.)+.5;
  float ink=texture2D(printMap,(vec2(3.,0.)+clamp(crest,.005,.995))*.25).a;
  c=mix(c,vec3(1.,.917,.73)*(.69+.31*mu),ink*.79);
  colour=c+shine*(.51-.34*ink)+F*vec3(.24,.28,.32);
  }
  }
  return colour;
}

vec3 bottleGlass(vec3 N,vec3 V,float dist) {
  float mu=clamp(dot(N,V),0.,1.);
  float F=.042+.958*pow(1.-mu,4.7);
  float thin=1.-smoothstep(.1,.77,mu);
  vec3 reflection=roomLight(reflect(-V,N),mix(2.45,4.3,smoothstep(.71,3.2,dist)));
  vec3 trans=roomLight(refract(-V,N,.69),3.7);
  float neck=smoothstep(1.23,1.31,p.y);
  vec3 tint=base*base*1.42+base*.16;
  vec3 c=base*(.14+.09*neck)+tint*(.27+.39*neck+.93*thin)*(.29+trans*.75);
  c+=reflection*(.27+.83*F)+pow(reflection,vec3(3.))*.12;
  // Backlit glass gets warm at its shoulder and again at the thick punt.
  float stripe=strip(N.x-.72,.055)+.33*strip(N.x+.53,.136);
  c+=base*vec3(1.07,.89,.41)*(.25+.75*thin)*(.55+.47*stripe);
  c+=vec3(.52,.26,.069)*stripe*(.24+.77*abs(N.y));
  c+=vec3(.81,.31,.062)*strip(p.y-1.045,.004)*(.24+.76*stripe);
  return c+vec3(.12,.19,.19)*F;
}
`;function ka(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),a=["#f5e6bf","#bb1e15","#073548","#f4e3bf","#ca141c","#131d30","#9ae2da","#faefce"];["\u5BB5","\u6885\u9152","\u84BC\u6708","\u7D14\u7C73","\u73C8\u7432","\u591C","\u30E9\u30E0\u30CD","\u304A\u8336","\u713C\u304D\u9CE5","\u3060\u3057\u5DFB","\u51B7\u3084\u5974","\u679D\u8C46","\u51B7\u305F\u3044\u98F2\u307F\u3082\u306E","BEYOND HOURS"].forEach((s,r)=>{e.save(),e.translate(r%4*256,Math.floor(r/4)*256),e.fillStyle=a[r]||(r===12?"#a50009":r===13?"#122331":"#f5d490"),e.fillRect(0,0,256,256);let d=[1,2,4,5,12,13].includes(r)?"#fff4d8":"#210f0e";if(e.fillStyle=d,e.textAlign="center",e.textBaseline="middle",e.strokeStyle=r===0?"#ab6814":d,e.lineWidth=2,e.strokeRect(7,7,242,242),r>=4&&r<8){let m=r-4,A=["KISSATEN","MIDNIGHT","RAMUNE","SENCHA"][m],v=["#301810","#bc4831","#187590","#398052"][m],i=e.createLinearGradient(0,0,0,245);i.addColorStop(0,"#fff4cf33"),i.addColorStop(.52,"#fff4cf00"),i.addColorStop(1,"#000d273f"),e.fillStyle=i,e.fillRect(0,0,256,256),e.save(),e.globalAlpha=.37,e.lineWidth=2,e.strokeStyle=v;for(let l=0;l<252;l+=24)for(let h=0;h<300;h+=48)for(let u=5;u<=23;u+=6)e.beginPath(),e.arc(h+(l%48?24:0),l,u,Math.PI,2*Math.PI),e.stroke();e.restore(),e.fillStyle=v,e.fillRect(0,10,256,24),e.fillStyle="#fff6e3",e.font="bold 17px Georgia",e.fillText(A,128,22),e.fillStyle=a[r],e.fillRect(82,39,92,155),e.strokeStyle=d,e.lineWidth=1.5,e.strokeRect(82,39,92,155),e.fillStyle=d,e.font="900 "+Math.min(82,Math.floor(128/s.length))+'px "Yu Mincho",serif',Array.from(s).forEach((l,h)=>e.fillText(l,128,115+(h-(s.length-1)*.5)*(130/s.length))),e.fillStyle=v,e.beginPath(),e.arc(180,177,20,0,2*Math.PI),e.fill(),e.fillStyle="#fff0de",e.font="bold 22px serif",e.fillText("\u5BB5",180,176),e.fillStyle=v,e.fillRect(0,207,256,31),e.fillStyle="#ffecc6",e.font="bold 17px serif",e.fillText("\u6771\u4EAC  \u2022  "+["\u6DF1\u714E\u308A","\u7121\u7CD6","\u70AD\u9178","\u56FD\u7523\u8336\u8449"][m],128,223)}else if(r>=12)e.font=r===12?"bold 25px serif":"bold 22px sans-serif",e.scale(1,r===12?2.1:5),e.fillText(s,128,r===12?62:26);else if(r===0)e.fillStyle="#be1d14",e.beginPath(),e.arc(128,78,51,0,Math.PI*2),e.fill(),e.font="900 96px serif",e.fillStyle="#fff4d8",e.fillText(s,128,79),e.fillStyle=d,e.font="bold 30px Georgia",e.fillText("Y O I",128,161),e.font="bold 16px serif",e.fillText("TOKYO   \u2022   LAGER",128,195),e.fillStyle="#b30f12",e.fillRect(38,216,180,4);else{let m=s.length;e.scale(r>7?1.86:1,1),e.font="900 "+Math.min(112,Math.floor(186/m))+'px "Yu Mincho",serif',[...s].forEach((A,v)=>e.fillText(A,r>7?68:128,107+(v-(m-1)/2)*(176/m))),e.font="bold 16px serif",e.fillText(r>7?"\u30FB":"\u6771 \u4EAC",r>7?68:128,224)}e.restore()}),e.translate(640,896),e.fillStyle=e.strokeStyle="white",e.textAlign="center",e.textBaseline="middle",e.lineWidth=5;for(let s of[94,105])e.beginPath(),e.arc(0,0,s,0,Math.PI*2),e.stroke();return e.font='900 134px "Yu Mincho",serif',e.fillText("\u5BB5",0,-6),e.translate(256,0),e.lineWidth=3,e.beginPath(),e.arc(0,-19,82,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,-19,75,0,Math.PI*2),e.stroke(),e.font='900 98px "Yu Mincho",serif',e.fillText("\u5BB5",0,-19),e.font="bold 20px Georgia",e.fillText("Y O I   \u2022   T O K Y O",0,91),t}var Ta=new Zt(new R(-2,1,.5),new R(2.5,1.83,3.9));function cs(t,e){let{position:a,ink:o}=t.attributes,s=t.index.array,r=new R,f=new R,d=new R,{min:m,max:A}=Ta,v=e;for(let i=e-3;i>=0;i-=3){let l=s[i],h=o.getX(l);if(h!==5&&h!==6&&h!==15&&h!==16){r.fromBufferAttribute(a,l),f.fromBufferAttribute(a,s[i+1]).sub(r),d.fromBufferAttribute(a,s[i+2]).sub(r);let u=f.cross(d);if(d.set(u.x>0?A.x:m.x,u.y>0?A.y:m.y,u.z>0?A.z:m.z),u.dot(d.sub(r))<-.01*u.length())continue}if(v-=3,v!==i)for(let u=0;u<3;u++){let w=s[v+u];s[v+u]=s[i+u],s[i+u]=w}}return v}async function fs(){let t=we("bounce"),e=await fetch("assets/bh/yoi.bin");if(!e.ok)throw Error("Bar model unavailable");let a=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),o=new DataView(a);if(o.getUint32(0)!==1498368305)throw Error("Invalid model");let s=4,r=0,f=(i=1)=>{let l=0,h=0;for(let c=0,y=s;c<i;c++){let b=o.getUint32(y,!0),B=o.getUint32(y+4,!0);if(y+=8+b*16+B*4,y>a.byteLength)throw Error("Truncated Yoi batch");l+=b,h+=B}let u=l<65536?new Uint16Array(h):new Uint32Array(h),w=new le,x=new Float32Array(l*3),g=new Int8Array(l*3),n=new Uint8Array(l*2),p=new Uint8Array(l*4);for(let c=0,y=0,b=0;c<i;c++){let B=o.getUint32(s,!0),k=o.getUint32(s+4,!0);s+=8,c===1&&(r=b);for(let T=y;T<y+B;T++,s+=16){for(let I=0;I<3;I++)x[T*3+I]=o.getInt16(s+2*I,!0)/4e3,g[T*3+I]=o.getInt8(s+6+I);for(let I=0;I<2;I++)n[T*2+I]=o.getUint8(s+9+I);for(let I=0;I<4;I++)p[T*4+I]=o.getUint8(s+11+I)}let O=new Uint32Array(a,s,k);if(y===0)u.set(O);else for(let T=0;T<k;T++)u[b+T]=O[T]+y;s+=k*4,b+=k,y+=B}return w.setAttribute("position",new Y(x,3)),w.setAttribute("normal",new Y(g,3,!0)),w.setAttribute("uv",new Y(n,2,!0)),w.setAttribute("ink",new Y(p,4)),w.setIndex(new Y(u,1)),w.computeBoundingSphere(),w},d=[f(),f(),f(2),r];if(s!==a.byteLength)throw Error("Bad batch lengths");let m=await t,A=m?.byteLength>=16&&new DataView(m).getUint32(0,!0)===a.byteLength&&m.byteLength===16+3*(d[0].attributes.position.count+d[1].attributes.position.count+d[2].attributes.position.count),v=4;for(let i of d.slice(0,3)){let l=i.attributes.position.count,h=A?new Uint8Array(m,v,3*l):new Uint8Array(l*3);if(!A)for(let u=0;u<h.length;u+=3)h[u]=255;i.setAttribute("visibilityField",new Y(h,3,!0)),v+=l*3}return d}function As(){let t=new ce(ka());return t.anisotropy=4,t}var Qa=`
attribute vec4 ink;
attribute vec3 visibilityField;
uniform float beerTap;
varying vec3 ambient;
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
void main(){
 ambient=visibilityField;p=position; n=normal; base=ink.yzw/255.; st=uv; kind=ink.x;
 // Hand-cut dashimaki. Each slice leans slightly differently, with a
 // scalloped upper edge. Carry its garnish through the same deformation.
 if(kind==15. || kind==16.){
   float up=smoothstep(1.049,1.084,p.y);
   float plateX=p.x<0.?-1.37:(p.x<1.?.255:1.454);
   float slice=floor((p.x-plateX-.13*(p.y-1.067))/.049+.5);
   float salt=5.6*plateX+1.9*slice;
   float local=p.x-plateX-slice*.049;
   p.y+=up*(.0016*sin(salt)+.0011*sin(local*157.+salt)+.0007*cos(p.z*241.+salt));
   p.z+=.0035*cos(salt)+local*.144*sin(salt);
   p.x+=up*.0016*sin(p.z*166.+salt);
   if(kind==16.)p.y+=.0021*sin(201.*p.x+161.*p.z)+.0007;
 }
 // The rising head tips against the lip, restoring under gravity. Keep the
 // walls fixed, with the foam and lager bonded at their shared interface.
 if(beerTap>=0. && beerTap<2.5 && (kind==5. || kind==6.)){
   float amount=smoothstep(1.19,1.23,p.y)*(1.-.59*smoothstep(1.24,1.26,p.y));
   float tilt=.12*sin(beerTap*16.)*exp(-2.35*beerTap);
   p.y+=amount*(tilt*(p.x-.62)+.0029*sin(1.257*beerTap));
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,ps=`
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
uniform sampler2D noise,printMap,sumi;
varying vec3 ambient;
uniform float time;
uniform bool mirror,outside;
${No}
${Po}
${Fo}
${Et}
float disk(vec2 v,float scale){return exp(-dot(v,v)*scale);}
float strip(float x,float w){return 1.-smoothstep(w,w*1.6,abs(x));}
${za}
${Ot}
void main(){
 if(mirror && p.y<1.028)discard;
 vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);
 float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
 float distanceToEye=length(cameraPosition-p);
 float lane=mod(p.x+.66,1.32)-.66;
 vec3 delta=vec3(-lane,2.045-p.y,-.43-p.z);
 vec3 L=normalize(delta);
 float lamp=(.45+.55*max(0.,dot(N,L)))/(.7+.59*dot(delta,delta));
 float wash=smoothstep(.6,1.6,p.y)*(1.-smoothstep(2.5,3.4,p.y));
 float shelf=smoothstep(1.48,1.86,-p.z);
 float shelfBand=fract((p.y-.86)/.45);
 float hot=exp(-abs(shelfBand-.865)*3.25);
 float cool=exp(-abs(p.x+3.33)*.71);
 float key=max(0.,dot(N,normalize(vec3(-.72,.35,.72))));
 vec2 wood=vec2(p.x+p.z,p.y+.014*p.z);
 float rot=texture2D(noise,wood*.75).r;
 float grit=texture2D(noise,wood*12.).r;
 vec3 albedo=base;
 vec3 glow=vec3(1.,.51,.24);
 vec3 teal=vec3(.11,.68,.78);
 vec3 irradiance=vec3(.16,.095,.105)+vec3(1.,.64,.36)*lamp*(.71+.28*wash);
 irradiance+=glow*shelf*(.23+hot*.67)*wash+teal*(.14+cool*.74)*key;
 irradiance+=glow*.21*exp(-abs(p.y-.91)*7.);
 if(outside){
   irradiance=vec3(.65,.39,.39)+teal*(.26+.26*key)+glow*.22*wash;
 }
 vec3 c=albedo*irradiance;
 float sheen=pow(max(0.,dot(R,L)),36.);
 // Long strip lights reflected by the glass, a warm key and blue rim.
 float ribbon=strip(R.x+.54,.042)*.7+strip(R.x+.71,.012)+strip(R.x-.72,.025);
 float broad=strip(R.x-.34,.14)*.45;
 vec3 reflection=teal*(ribbon+.12)*max(0.,-R.x)+glow*((ribbon+broad)*max(0.,R.x)+sheen);
 reflection+=vec3(.99,.88,.61)*strip(R.y-.43,.087)*.27*smoothstep(.57,.98,R.x);
 if(kind>=20.){
   float i=kind-20.;
   vec2 offset=vec2(mod(i,4.),3.-floor(i/4.));
   vec3 paper=texture2D(printMap,(offset+mix(vec2(.012),vec2(.988),st))*.25).rgb;
   c=paper*(outside?vec3(.98,1.,1.):(irradiance+vec3(.15,.13,.09)))*(.88+.21*grit);
   if(i>=8. && i<12.)c=paper*vec3(.71,.46,.25)*(.64+.36*sin(st.y*2.6));
   if(i<4.){
     // Light follows the bottle shoulder. The paper at the seam picks up
     // a copper grazing edge from the bar, never a glass-like highlight.
     float curl=smoothstep(.0,.51,abs(st.x-.5));
     float roll=.78+.28*max(0.,dot(V,N))-.32*curl;
     c*=roll;
     c+=paper*vec3(.33,.167,.05)*(.52+.48*curl)*(.35+.65*hot);
     c+=vec3(.152,.081,.033)*strip(min(st.y,1.-st.y),.012)*grit;
   }
   c+=.07*reflection;
 }else if(kind==1.){
   vec2 grain=mix(wood,wood.yx,step(.6,abs(N.y)));
   float fibre=texture2D(sumi,grain*vec2(.59,2.1)+rot*.034).a;
   c*=.28+1.01*fibre+.18*grit;
   c+=glow*.052*strip(R.y-.27,.026)*fibre;
   c+=glow*.19*sheen*(.51+rot)+edge*.085*teal;
   if(shelf>.5){
     float trim=strip(p.z+1.78,.009)*strip(shelfBand-.035,.006);
     c+=vec3(.53,.31,.071)*trim*(.57+.43*rot);
   }
   // Thin speckled cork over a dark brass coaster. The glass sits inside
   // the darker wet ring. Its heel focuses a small crescent of amber light.
   if(p.y>1.03 && p.y<1.036 && abs(p.x-.62)<.086 && abs(p.z-.226)<.086){
     vec2 at=p.xz-vec2(.62,.226);
     float r=length(at);
     float dry=texture2D(noise,p.xz*21.86).r;
     float wet=smoothstep(.050,.056,r)*(1.-smoothstep(.058,.066,r+.002*dry));
     c=vec3(.201,.072,.029)*(.41+.8*dry+.22*fibre)*(1.-.47*wet);
     c+=vec3(.43,.26,.131)*strip(r-.079,.00057)*(.71+.31*grit);
     c+=vec3(.66,.294,.045)*strip(r-.056,.0034)*smoothstep(.017,.05,at.y)*dry;
     c+=wet*reflection*.37;
   }
 }else if(kind==3.){
   c=albedo*(.14*irradiance+reflection*1.36+vec3(.17)*edge+.11*rot);
   if(!outside && p.z>-.74 && p.y>1.) c+=albedo*roomLight(R,2.6)*.64;
 }else if(kind==4.){
   if(shelf<.1 && !outside && !mirror)c=bottleGlass(N,V,distanceToEye);
   else {
     // Inexpensive image of the top strip and the next bay on each of
     // the 108 back-bar bottles. Only near bottles sample the panorama.
     float shoulder=max(0.,N.y);
     float lip=strip(N.x-.59,.055)+strip(N.x+.78,.030);
     float backLit=(.19+.79*hot+.26*shoulder);
     c=albedo*(.26+.77*edge+.43*key)+reflection*.62;
     c+=vec3(.87,.56,.23)*(lip*.4+.54*shoulder)*backLit;
     c+=vec3(.09,.33,.38)*edge*max(0.,-N.x);
   }
 }else if(kind==5. || kind==6. || kind==13.){
   if(mirror)c=kind==5.?vec3(.93,.4,.042)+reflection*.41:albedo*.72;
   else c=coldGlass(N,V,distanceToEye);
 }else if(kind==12.){
   c=albedo*(.32+.51*lamp+.42*abs(dot(N,L)));
 }else if(kind==15.){
   vec2 cut=(st-.5)*vec2(2.15,2.14);
   cut.x-=.113*cut.y;
   float r=pow(pow(abs(cut.x),2.85)+pow(abs(cut.y),2.85),1./2.85);
   float crinkle=texture2D(noise,p.xy*28.+p.z*8.).r;
   float fleck=texture2D(noise,p.xz*32.).r;
   float pores=texture2D(noise,(p.xz+p.yz)*61.).r;
   vec2 centre=cut+vec2(.11*sin(113.*p.x),.136*sin(37.*p.z));
   float spiral=length(centre*vec2(.88,1.19));
   float curve=mix(spiral,r,smoothstep(.27,.97,r));
   float layer=curve*34.8+3.51*crinkle+1.24*sin(10.*cut.x+61.*p.z)+atan(centre.y,centre.x+.0001);
   float foldLine=pow(.5+.5*cos(layer),2.16)*(.37+.56*pores);
   float sear=texture2D(noise,p.xz*11.5).r*.69+.21*fleck+.17*pores;
   float skin=1.-smoothstep(.64,.99,abs(N.z));
   vec3 fold=mix(vec3(1.14,.881,.355),vec3(.941,.515,.12),foldLine);
   fold+=vec3(.03,.19,.119)*smoothstep(.6,.8,pores);
   vec3 toast=mix(vec3(.509,.113,.026),vec3(1.026,.732,.155),smoothstep(.29,.53,sear));
   float turn=smoothstep(.51,.99,abs(cut.x));
   c=mix(fold,toast,skin)*(.64+.28*key+.27*max(0.,N.y)+.141*crinkle);
   c*=1.-.22*turn*(1.-smoothstep(1.065,1.089,p.y));
   c*=.43+.57*smoothstep(1.047,1.064,p.y);
   c*=.84+.27*pores;
   // Through-light on the thin edge, dark occlusion under the scallions.
   c+=vec3(.93,.54,.16)*turn*(.21+.17*edge);
   c+=vec3(1.,.86,.58)*skin*smoothstep(.51,.77,pores)*(.19+.5*sheen+.19*edge);
   c*=1.-.21*disk(cut*vec2(.75,1.)-vec2(0.,.96),6.4);
 }else if(kind==16.){
   c=mix(vec3(.146,.31,.035),vec3(.752,.923,.361),smoothstep(.06,.97,abs(N.y)));
   c*=.69+.36*max(N.y,0.)+.21*key+.15*edge;
   c+=.44*reflection+vec3(.21,.305,.079)*strip(p.y-1.089,.0008);
 }else if(kind==17.){
   vec2 d=vec2(p.x-(p.x<0.?-1.37:(p.x<1.?.255:1.454)),p.z-.21);
   float r=length(d);
   float glaze=texture2D(noise,p.xz*27.).r;
   float wheel=sin(876.*r+2.8*glaze);
   vec2 polar=vec2(atan(d.x,d.y+.0001),r);
   float bloom=smoothstep(.43,.8,texture2D(noise,d*4.).r);
   float indent=1.-smoothstep(.002,.005,abs(r-.088-.004*sin(polar.x*3.)));
   float petals=indent*pow(.5+.5*sin(polar.x*30.),2.);
   c=mix(base*.36,vec3(.081,.432,.365),.15+.54*bloom+.23*glaze);
   c+=vec3(.312,.302,.16)*petals+vec3(.043,.067,.046)*wheel;
   c+=.29*reflection;
   c+=vec3(.69,.41,.13)*strip(r-.113,.0016);
   c+=vec3(.74,.67,.42)*smoothstep(.77,.85,glaze);
   c+=vec3(.108,.379,.34)*strip(r-.105,.00064);
   c+=vec3(.67,.38,.127)*strip(r-.11,.00052);
   c+=vec3(.23,.47,.42)*strip(r-.116,.0031)*glaze;
   if(!compact && distanceToEye<1.27)c+=roomLight(R,2.81)*(.21+.23*glaze);
   c*=.27+.73*smoothstep(.04,.087,length(d*vec2(.82,1.53)));
 }else if(kind==14.){
   float ribs=.81+.19*pow(abs(sin(atan(N.x,N.z)*16.)),4.);
   c=mix(vec3(.9,.22,.016),vec3(1.58,1.13,.62),exp(-abs(p.y-1.113)*28.))*ribs;
 }else if(kind==7. || kind==8.){
   c+=reflection*(kind==7.?.54:.19)+edge*.09;
   c*=.81+.38*grit;
 }else if(kind==9. || (kind==11. && p.z>-.95 && abs(p.x)<3.)){
   float paper=texture2D(sumi,vec2(p.x+p.z,p.y)*vec2(2.4,1.71)).b;
   float ribs=.805+.112*sin(p.y*277.+paper*.86)+.084*paper;
   float flame=1.-smoothstep(.0,.32,abs(p.y-(kind==9.?2.11:2.205)));
   c=mix(base*.44,base*1.18+glow*.4,flame)*ribs*(.84+.29*grit);
   if(kind==9. && N.z>0.){
     vec2 uv=vec2(atan(N.x,N.z)*.67,(p.y-2.11)*3.)+.5;
     float stamp=texture2D(printMap,(vec2(2.,0.)+clamp(uv,.005,.995))*.25).a;
     c*=1.-.86*stamp;
   }
 }else if(kind==10.){
   c=albedo*1.24;
   if(!outside && p.x< -3.5)c=vec3(.084,.42,.49)*(.48+.59*rot);
 }else if(kind==11.){
   c=base*(shelf>.5?(.15+.87*hot):.44);
   if(shelf>.5 && p.z< -2.1){
     // The frosted backing loses light behind each bottle and toward the
     // corners of each bay. Align the falloff with the real Blender grid.
     float bay=mod(p.x+.33,.66)-.33;
     float shadow=strip(mod(bay,.143)-.0715,.046)*step(abs(bay),.288);
     c*=1.-.39*shadow*(1.-smoothstep(.41,.83,shelfBand));
     c+=vec3(.62,.3,.088)*exp(-abs(shelfBand-.89)*17.)*(.68+.44*rot);
   }
   if(p.x>3.55){
     vec2 glass=p.zy+vec2(R.z,R.y)*.035;
     float mist=texture2D(sumi,glass*vec2(.63,.26)).b;
     float water=moisture(glass,26.,V.z).x;
     c=vec3(.084,.46,.58)*(.15+.65*rot+.26*mist)*(.51+.49*wash);
     c+=vec3(.04,.148,.19)*water;
     vec2 reflection=vec2(p.z+.43,p.y-2.06)-vec2(V.z,V.y)*.8;
     c+=vec3(.49,.12,.02)*disk(reflection,4.)*(.46+.39*mist);
     // Defocused street lamps behind the wet shoji. Parallax is measured
     // against the pane, so moving sideways changes what each sash reveals.
     vec2 street=p.zy-V.zy*.84;
     vec2 lane=street-vec2(-.56,1.64);
     float hanging=mod(street.x+.195,.39)-.195;
     float run=texture2D(noise,p.zy*vec2(12.7,.69)).r;
     float diffusion=.54+.26*mist+.24*run;
     float lamps=disk(vec2(hanging,lane.y+.095*sin(street.x*9.)),28.);
     c+=vec3(.92,.22,.06)*lamps*exp(-abs(lane.x)*1.4)*diffusion;
     c+=vec3(.14,.36,.47)*disk((lane-vec2(1.8,-.24))*vec2(1.82,.66),3.)*diffusion;
     c+=vec3(.085,.191,.24)*smoothstep(.62,.81,run)*mist;
     c+=vec3(.41,.123,.043)*disk(reflection-vec2(.43,-.29),8.);
     // The indigo noren shades the warm lantern return, while the cold
     // lights on the far side of the paper remain visible through it.
     if(p.y>1.83 && p.y<2.55){
       float fringe=cottonShade(p.zy,time);
       c+=vec3(.163,.078,.038)*fringe*wash*(.48+.52*mist);
     }
   }
   // Silhouettes in the soft reflection stand in for the back row of bottles.
   if(mirror && shelf>.5){
     float bay=mod(p.x+.33,.66)-.33;
     float bottle=abs(mod(bay,.143)-.0715);
     float shape=.044-.025*smoothstep(.53,.69,shelfBand);
     c*=1.-.86*strip(bottle,shape)*(1.-smoothstep(.74,.82,shelfBand))*step(abs(bay),.28);
   }
 }
 if(!outside){
   float poolLight=exp(-lane*lane*5.);
   float bay=mod(p.x+.33,.66)-.33;
   c*=1.-.26*shelf*(1.-smoothstep(.01,.4,abs(abs(bay)-.33)));
   c*=1.-shelf*.37*(1.-poolLight);
   if(car.y>0.){
     if(p.x>3.61 && kind==11.){
       vec3 passing=windowLight(p);
       float along=(car.x-p.z)*car.z;
       float body=car.y*smoothstep(.0,.44,along)*(1.-smoothstep(3.55,4.,along));
       c*=1.-body*.65*(1.-smoothstep(1.38,1.69,p.y));
       c+=passing*(.88+.22*grit);
     }else if(p.x>-.6){
       c+=shaft(p)*railLight(p)*(.25+.55*max(N.x,0.)+edge*.38);
     }
   }
   if(p.y<.03){
     vec2 foot=vec2(mod(p.x,.902)-.451,p.z-.957);
     c+=vec3(.18,.059,.013)*disk(vec2(lane,p.z-.53),2.6);
     c*=1.-.86*disk(foot,12.);
   }
   if(p.z>.47 && p.z<.64)c+=glow*.34*exp(-abs(p.y-.863)*11.)*(.66+.34*rot);
   c*=1.-.38*shelf*exp(-abs(shelfBand-.14)*12.);
   // Occlusion and the aperture to the shoji are integrated offline in Blender.
   float aperture=ambient.y;
   float strength=kind==9. || kind==14. || kind==11. ? .19 : .61;
   c*=mix(1.,ambient.x,strength);
   // One diffuse bounce returned by the real shelf, floor and lantern
   // geometry. Do not light the lamp filament with its own energy.
   float receiver=kind==9.||kind==11.||kind==14.||kind==10.?0.:1.;
   if(receiver>0.){
     vec3 scatter=barSpill(p,N,ambient,poolLight,strength);
     c+=scatter*(.194+.71*albedo)*(.94+.106*grit);
   }
   c+=vec3(.061,.242,.329)*aperture*(.27+.50*edge)*(.87+.22*grit);
   float fade=1.-smoothstep(2.7,4.0,abs(p.x))*.64;
   c*=fade*(.76+.24*smoothstep(.02,.85,p.y));
   c+=vec3(.86,.073,.013)*disk(vec2(p.x-2.7,p.y-1.61),.91)*.16;
   c+=vec3(.016,.36,.43)*disk(vec2(p.z-.21,p.y-1.7),.72)*smoothstep(2.64,3.61,p.x)*.61;
   c+=vec3(.015,.057,.069)*min(1.,distanceToEye*.2);
   if(p.y<.93 && p.z<.31) c+=glow*exp(-abs(p.y-.91)*9.)*.45*(.23+.77*poolLight);
   if(p.y>1.03 && p.y<1.46) c+=glow*.21*disk(p.xz-vec2(1.44,-.24),7.);
   if(kind==8.)c*=cushionContact(p);
 } else {
   // Project the viewed point onto the vending cabinet's flat front glass.
   vec3 side=vec3(.286715,0.,-.958016),front=vec3(.958016,0.,.286715);
   vec3 d=p-vec3(-2.39,.148,2.72);
   vec3 local=d+V*(.506-dot(front,d))/max(.05,dot(front,V));
   vec2 pane=vec2(dot(local,side),local.y-1.37);
   // The LED strip runs behind each can. Round off their lithographed
   // labels and put specular bands on the clear lacquer above the print.
   float width=dot(side,d);
   float slot=mod(width+.0545,.109)-.0545;
   float row=mod(d.y-1.008+.082,.291)-.082;
   if(kind>=24. && kind<28.){
     float limb=smoothstep(.3,.99,abs(slot)*25.64);
     float top=smoothstep(.02,.183,row);
     float lobe=dot(V,side)*.016;
     float foil=strip(slot-.021-lobe,.0022)+strip(slot+.029-lobe,.0009);
     c*=vec3(.91,.96,1.)*(.72+.42*top-.46*limb);
     c+=vec3(.48,.72,.85)*limb*.28+vec3(.9,.98,1.)*foil*(.08+.22*top);
     c+=vec3(.84,1.,1.)*strip(row-.177,.0015)*.45;
     c*=.69+.31*smoothstep(.019,.038,row);
   }
   if(kind==10. && dot(front,d)>.36 && d.y>.91 && abs(width)<.509){
     if(dot(front,d)<.39){
       float grille=strip(mod(d.y,.011)-.0055,.00062);
       float shadow=(1.-smoothstep(.01,.085,abs(slot)))*smoothstep(-.04,.09,row);
       c=mix(vec3(.148,.3,.37),vec3(.76,1.16,1.19),smoothstep(-.045,.179,row));
       c*=1.-.31*shadow-.071*grille;
       c*=.48+.52*smoothstep(.0,.085,.513-abs(width));
     } else if(row>-.047 && row<.002){
       c=mix(vec3(.91,.34,.029),vec3(1.41,1.12,.57),strip(row+.019,.004));
     }
   }
   if(abs(pane.x)<.505 && abs(pane.y)<.446 && dot(V,front)>.05 && dot(front,d)>.3){
     vec2 ray=vec2(dot(V,side),V.y);
     float streak=pane.x-.34*pane.y+ray.x*1.6;
     float rain=0.;
     if(distanceToEye<2.8){
       vec3 dew=moisture(pane,47.,ray.x);
       rain=dew.x*(1.-smoothstep(2.1,2.8,distanceToEye));
       streak+=.063*dew.y;
     }
     float fog=texture2D(noise,pane*.64).r;
     vec3 coolGlass=vec3(.45,.87,1.);
     c*=.81+.12*dot(N,V)+.08*fog;
     c+=coolGlass*(.04+strip(streak-.2,.071)*.091+strip(streak-.09,.009)*.31+.041*fog);
     c+=vec3(.93,.18,.07)*disk(vec2(streak+.41,pane.y*1.38-.12),11.)*.22;
     // Neighboring lanterns and narrow timber verticals reflected in the
     // cover glass slide across labels with parallax as the camera passes.
     vec2 back=pane+ray*1.13;
     float timber=strip(mod(back.x,.113)-.0565,.012);
     float flare=disk((back-vec2(-.29,.01))*vec2(1.21,.56),36.);
     c+=vec3(1.,.51,.17)*flare*(.33-.19*timber);
     c+=coolGlass*strip(streak+.29,.04)*(.12+.19*rain);
     c+=coolGlass*.59*rain;
   }
   // Powder-coat chips accumulate around the cabinet seal. Keep paper
   // labels, price tags and cans behind the pane intact.
   if(dot(front,d)<.46 && kind<8. && base.r>base.g*1.43) {
     float rail=abs(dot(side,d));
     float wear=1.-smoothstep(.004,.042,abs(rail-.579));
     float drip=texture2D(noise,vec2(rail*6.44,local.y*.43)).r;
     float rust=wear*smoothstep(.35,.76,grit+.18*rot)*(.24+.54*drip);
     c=mix(c,vec3(.269,.156,.098)+.48*edge,rust);
     c*=.76+.24*smoothstep(.16,.59,local.y-.21*drip);
   }
   c*=.53+.47*ambient.x;
   c=mix(c,vec3(.014,.093,.122),smoothstep(3.,16.,distanceToEye));
 }
 gl_FragColor=vec4(c,1.);
 if(outside){
   gl_FragColor=sRGBTransferEOTF(gl_FragColor);
   #include <colorspace_fragment>
 }
}`,ds=`
varying vec3 p,n,base;
uniform mat4 reflectionVP;
uniform sampler2D noise,reflected,lightMap,sumi;
uniform sampler2D urushi;
uniform float grainMix;
${Go}
${So}
${Et}
${Yo}
${Ot}
float pool(vec2 v,float k){return exp(-dot(v,v)*k);}
void main(){
 vec3 V=normalize(cameraPosition-p);
 float fresnel=pow(1.-clamp(dot(V,n),0.,1.),2.);
 float age=texture2D(noise,p.xz*vec2(.45,1.3)).r;
 float line=texture2D(noise,p.xz*vec2(.54,18.)+.31*age).r;
 float fibre=texture2D(noise,p.xz*vec2(1.7,44.)+.91*line).r;
 float board=fract(p.z*3.47+.62);
 float cedar=texture2D(sumi,p.xz*vec2(.48,2.2)+vec2(.11*floor(p.z*3.47+.62),line*.006)).a;
 float gloss=texture2D(sumi,p.xz*vec2(.81,3.8)).b;
 // One sample of Poly Haven's Wood Table. Only the across-grain
 // normal is needed for the broad anisotropic reflection.
 vec3 scan=texture2D(urushi,p.xz*vec2(.852,-.81)+vec2(.23,.71)).rgb;
 float slope=(scan.r-.502)*grainMix;
 float rough=(scan.b-.502)*grainMix;
 float stain=1.+clamp((scan.g-.387)*2.21,-.54,.57)*grainMix;
 line=mix(line,scan.g,grainMix*.43);
 // Catch fine polishing arcs around the beer coaster and a faded trace
 // of a previous glass. Modulate specular spread more than the albedo.
 vec2 ring=p.xz-vec2(.457,.309);
 float mark=abs(length(ring)+.00092*(fibre-.5)-.047);
 float ghost=(1.-smoothstep(.0004,.0029+fwidth(mark),mark))*
   smoothstep(.33,.63,gloss*.43+line*.82)*(1.-smoothstep(.0012,.004,fwidth(mark)));
 float scuff=smoothstep(.48,.78,texture2D(noise,p.xz*vec2(3.57,71.3)+fibre*.072).r)*
   smoothstep(.925,1.03,p.y)*smoothstep(.195,.44,p.z);
 float use=ghost*.57+scuff*.43;
 float ripple=.0035*line+.0017*fibre+.002*(cedar-.52)+.004*use;
 vec3 baked=texture2D(lightMap,vec2(p.x/6.+.5,(.5-p.z)/1.1)).rgb;
 vec4 q=reflectionVP*vec4(p,1.);
 vec2 uv=q.xy/q.w*.5+.5+vec2(.4,1.)*(ripple-.0026)+vec2(.002,.028)*slope;
 vec3 image=texture2D(reflected,uv).rgb*.58;
 vec2 spread=vec2(.001,.003+ripple*1.4+.0047*gloss+.01*use)*clamp(1.+2.08*rough,.44,1.69);
 image+=.21*(texture2D(reflected,uv+spread).rgb+texture2D(reflected,uv-spread).rgb);
 vec3 wood=vec3(.47,.149,.045)*(.27+line*.41+.24*age+.2*fibre);
 vec2 d=vec2(mod(p.x+.66,1.32)-.66,p.z+.22);
 wood+=vec3(.31,.123,.023)*pool(d,4.)*line;
 float glow=candlePool(p.xz);
 wood+=vec3(.764,.359,.071)*glow;
 vec2 caustic=p.xz-vec2(.62,.226);
 float tear=caustic.x-.16*caustic.y+.013*(fibre-.47);
 float spot=pool((caustic-vec2(.003,.138))*vec2(1.85,.94),82.);
 float arc=caustic.y-.191;
 float fold=abs(tear)-6.2*arc*arc-.003;
 float cusp=exp(-88.*abs(fold))*spot;
 wood+=vec3(1.,.34,.055)*spot*(.25+.64*fibre);
 wood*=(.64+.77*cedar)*stain;
 wood=mix(wood,vec3(.49,.233,.132),use*.36);
 image*=(1.-.43*use)*clamp(1.-1.4*rough,.44,1.42);
 wood*=.69+.31*smoothstep(.0,.011,min(board,1.-board));
 vec3 c=wood*(baked*baked*1.18)+image*(.165+.46*fresnel)*(.28+.72*baked.r);
 c+=vec3(1.,.56,.16)*(cusp*.86+spot*.18)*(.32+.76*line)*smoothstep(.08,.098,caustic.y);
 c+=vec3(.97,.63,.36)*pow(max(0.,dot(reflect(-V,n),normalize(vec3(-d.x,1.09,-p.z-.43)))),48.)*(.18+.32*cedar)*baked;
 if(car.y>0.)c+=(shaft(p)*railLight(p)*(.41+.41*fibre)+paperTrail(p,car)*(.61+.36*gloss))*baked;
 if(n.y<.9)c=wood*.48+vec3(.48,.22,.07)*max(0.,n.y);
 else if(p.y>1.02){
   c*=woodContact(p);
   if(p.z<-.235)c*=passShade(p,vec2(.17,.32),.146);
 }
 gl_FragColor=vec4(c,1.);
}`,hs=`
varying vec2 v;
uniform sampler2D plate,zBuffer;
uniform float focus,near,far;
uniform vec2 pixel;
uniform vec3 lamps[5];
uniform bool compact;
void main(){
 float z=texture2D(zBuffer,v).r;
 float metres=near*far/(far-z*(far-near));
 float coc=smoothstep(.03,1.,abs(metres-focus)/max(.18,metres));

 vec3 light=vec3(0.);
 float blurLimit=min(compact?4.35:14.,(compact?.0068:.011)/max(pixel.x,pixel.y));
 float radius=mix(.42,blurLimit,coc)*smoothstep(.0,.85,1.4/focus);
 float level=max(0.,log2(max(radius,1.))-.77);
 vec3 c=textureLod(plate,v,level).rgb;
 float weight=1.;
 // In focus the taps are subpixel. Keep a single sample instead.
 vec3 centre=c;
 if(radius>.7){
   for(int i=0;i<10;i++){
     if(compact && i>=6)break;
     float x=float(i)+.5;
     vec2 axis=vec2(cos(2.4*x),sin(2.4*x))*sqrt(x/(compact?6.:10.));
     vec3 col=textureLod(plate,v+axis*pixel*radius,level).rgb;
     float w=1.+col.r*col.r*2.;
     light+=max(vec3(0.),col-.64);
     c+=col*w;weight+=w;
   }
   c=mix(centre,c/weight+light*(compact?.061:.037),smoothstep(.7,1.25,radius));
 }
 // Existing plate mip levels serve as a low-frequency halation mask.
 vec3 bloom=textureLod(plate,v,compact?4.7:5.2).rgb;
 c+=max(bloom-vec3(.46,.51,.63),vec3(.0))*vec3(.30,.19,.05);
 float mist=0.;
 for(int i=0;i<5;i++){
   vec2 d=(v-lamps[i].xy)*vec2(pixel.y/pixel.x,1.)*lamps[i].z;
   float f=1./(1.+6.*dot(d,d));
   mist+=f*f;
 }
 c+=vec3(1.,.23,.035)*.224*mist;
 vec2 q=v-.5;
 float shadow=1.-smoothstep(.072,.55,dot(q,q))*.56;
 c=pow(max(c,vec3(.0)),vec3(1.11,1.105,1.05))*shadow;
 // Preserve hot paper highlights but roll off the red channel in the mids.
 float luma=dot(c,vec3(.23,.68,.09));
 c=mix(c,vec3(luma),.09);
 c+=vec3(-.011,.013,.024)*(1.-smoothstep(.0,.37,luma));
 c+=vec3(.005,.019,.023)*(1.-smoothstep(.0,.34,c.r));
 c-=.8*max(c-.86,vec3(0.))*smoothstep(.86,1.42,c);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 c+=(grain-.5)*.021;
 gl_FragColor=vec4(c,1.);
}`;async function Ma(t,e,a,o){let s=we("kanpai"),[[r,f,d,m],A,v]=await Promise.all([fs(),new Oe().loadAsync("assets/bh/counter-light.webp"),new Oe().loadAsync("assets/bh/counter-shadow.webp")]);A.wrapS=Se;let i={panorama:{value:A},sumi:a,compact:{value:!1},noise:{value:e},printMap:{value:As()},car:{value:new R(0,0,1)},time:{value:0},mirror:{value:!1},guestTime:{value:0},occupied:{value:!1},seatTiltA:{value:new Float32Array(4)},seatTiltB:{value:new Float32Array(4)},cheers:{value:-1},beerTap:{value:-1}};function l(M){return new Z({uniforms:{...i,outside:{value:M}},vertexShader:Qa,fragmentShader:ps})}let h=new $(r,l(!0));h.layers.enable(1),h.layers.enable(2);let u=new ke,w=new ke,x=new We(1,1),g=Array.from({length:5},()=>new R),n=new Ze;n.layers.set(1);let p=new Me,c=new R,y=l(!1),b=cs(d,m),B=new $(d,y);B.layers.enable(1);let k={value:new Float32Array(4)},O=qo(u,"House bartender"),T=new $(f,new Z({uniforms:{noise:{value:e},reflected:{value:x.texture},lightMap:{value:v},urushi:{value:e},grainMix:{value:0},sumi:a,car:i.car,reflectionVP:{value:p},occupied:i.occupied,hands:k,vessel:O.uniform},vertexShader:Qa,fragmentShader:ds})),I=wo(i);new Oe().loadAsync("assets/bh/urushi.webp").then(M=>{M.wrapS=M.wrapT=Se,M.anisotropy=2,T.material.uniforms.urushi.value=M,T.material.uniforms.grainMix.value=1}).catch(()=>{}),u.add(B,T,I);let V=Vo(u,i,t.domElement),z;s.then(M=>{let D=u.children.length;Oo(u,M,i)?(z=u.children[D],i.seatTiltA.value=z.material.uniforms.loadA.value,i.seatTiltB.value=z.material.uniforms.loadB.value,t.domElement.dataset.kanpai="ready"):t.domElement.dataset.kanpai="base"}).catch(()=>{t.domElement.dataset.kanpai="base"});let E={lamps:{value:g},plate:{value:o.texture},zBuffer:{value:o.depthTexture},focus:{value:3},near:{value:.06},far:{value:68},pixel:{value:new be},compact:{value:!1}},Q=new $(new Be(2,2),new Z({uniforms:E,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:hs}));return Q.frustumCulled=!1,w.add(Q),{vending:h,warm(M){return Promise.all([t.compileAsync(u,M),t.compileAsync(w,M)])},resize(M,D,S){let P=S?.29:.42;x.setSize(Math.ceil(M*P),Math.ceil(D*P)),E.compact.value=i.compact.value=S,E.pixel.value.set(1/M,1/D)},paint(M,D,S,P){i.guestTime.value=P?.chat??0,V(D,P),O.pose(),i.cheers.value=P?.cheers??-1,i.beerTap.value=P?.beerTap??-1,i.time.value=D+(P?.time??0)*.053,I.count=i.compact.value?10:15;let N=(D-1.248)*62;i.car.value.set(N,me.smoothstep(D,1.172,1.232)*(1-me.smoothstep(D,1.291,1.365)),1),P&&(i.car.value.y*=1-me.smoothstep(P.idle,.12,.76)),P&&P.power>i.car.value.y&&i.car.value.set(P.car,P.power,P.direction);let F=me.smoothstep(D,1.539,1.649),G=me.smoothstep(D,1.408,1.54)*(1-me.smoothstep(D,1.75,1.834));M.getWorldDirection(c);let q=me.smoothstep(D,1.285,1.338)*(1-me.smoothstep(D,1.415,1.468));if(q>0&&t.domElement.dataset.bartender==="ready"){let j=(.38-M.position.x)*c.x+(1.56-M.position.y)*c.y+(-.92-M.position.z)*c.z;S=me.lerp(S,Math.max(.25,j),q)}let oe=(.62-M.position.x)*c.x+(1.166-M.position.y)*c.y+(.26-M.position.z)*c.z,X=(.255-M.position.x)*c.x+(1.095-M.position.y)*c.y+(.21-M.position.z)*c.z,ae=me.lerp(X,oe,F);E.focus.value=1/((1-G)/S+G/Math.max(.15,ae)),E.near.value=M.near,E.far.value=M.far,M.updateMatrixWorld();for(let j=0;j<g.length;j++){let K=g[j].set((j-2)*1.32,2.11+j%2*.095,-.43),te=K.distanceTo(M.position);K.project(M),K.z>1?K.set(-4,-4,30):K.set(K.x*.5+.5,K.y*.5+.5,2.3*te/M.projectionMatrix.elements[5])}n.position.copy(M.position),n.position.y=2.06-M.position.y,M.getWorldDirection(c),c.y*=-1,n.lookAt(c.add(n.position)),n.projectionMatrix.copy(M.projectionMatrix),n.updateMatrixWorld(),p.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),z&&(z.visible=!1),i.mirror.value=!0,t.setRenderTarget(x),d.setDrawRange(m,d.index.count-m),t.render(u,n);let L=Ta.containsPoint(M.position)?b:0;d.setDrawRange(L,d.index.count-L),z&&(z.visible=D<1.51||D>1.894,z.userData.background=D>1.23&&D<1.932,i.occupied.value=z.visible,z.visible&&z.userData.preparePose(),Ho(k.value,z,i.cheers.value)),i.mirror.value=!1,t.setRenderTarget(o),t.render(u,M),t.setRenderTarget(null),t.render(w,M)}}}var Je=Eo+`
uniform float dawn;
${Do}
vec3 mist(vec3 c,vec3 p){
 float d=distance(cameraPosition,p);
 float f=smoothstep(3.,36.,d);
 float sky=1.-smoothstep(1.7,9.,p.y);
 float glow=exp(-.027*dot(p.xy-vec2(-1.,1.),p.xy-vec2(-1.,1.)));
 vec3 air=vec3(.001,.004,.008)+vec3(.002,.034,.055)*sky+vec3(.003,.028,.043)*glow;
 air+=dawn*dawn*vec3(.37,.105,.038)*glow;
 return mix(c,air,min(.9998,f*1.04));
}
`;function Oa(t,e,a,o,s,r){return new Z({uniforms:{...s,noise:{value:o},shops:{value:t},displayPaper:{value:ya()},signs:{value:e},grain:{value:a},decals:{value:r}},vertexColors:!0,vertexShader:`
    uniform float travel;
    attribute float kind;
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    void main(){
      vPos=position;vNormal=normal;vTint=color;style=kind;vUV=uv;
      if(kind>3.5 && kind<4.5) vPos.xz+=vec2(.022,.037)*sin(vPos.z*5.+travel*19.+vPos.y)*smoothstep(.41,1.43,vPos.y);
      if(kind==5. && vPos.y<2.1) vPos.x-=sign(vPos.x)*(.046+.039*sin(vPos.z*4.86+travel*21.));
      gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`,fragmentShader:Je+ut+bt+wa+Ge+`
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    uniform sampler2D shops,signs,grain,noise,decals,sumi,displayPaper;
    uniform float afterRain;
    void main(){
      vec3 p=vPos,n=normalize(vNormal);
      vec3 c;
      float lamp=pow(max(0.,cos(p.z*1.632-1.6)),4.);
      float frost=pow(max(0.,sin(p.z*.86-.8)),4.);
      vec3 v=normalize(cameraPosition-p);
      float rim=pow(1.-clamp(dot(n,v),0.,1.),4.);
      vec3 toLamp=lampCentre()-p;
      float bounce=max(0.,dot(n,normalize(toLamp)))/(.54+dot(toLamp,toLamp));
      float shade=visibility(p+n*.024);
      // Tangent coordinates follow the physical facade, so precipitation
      // slides down the glass instead of with the camera or the shop atlas.
      float span=max(fwidth(p.z),fwidth(p.y));
      float paneShadow=0.;
      if(style<1.5||style>8.5) paneShadow=leaves(p,travel);
      vec4 drops=vec4(0.);
      vec3 reflection=vec3(0.);
      vec2 shiftUV=vec2(0.);
      float fresnel=0.;
      if((style>.5&&style<1.5)||style>8.5){
        drops=rainOnPane(p.zy,travel/.24,1.-afterRain,span);
        vec2 offset=glassPath(v);
        vec3 warped=normalize(n+vec3(0.,drops.y,drops.x));
        fresnel=paneReflectance(abs(v.x));
        vec3 ray=reflect(-v,warped);
        reflection=glassReturn(p,ray,offset,.36-.12*drops.w,fresnel,lampX,dawn);
        // Map tangent metres to the aperture. The shaded inside stop
        // prevents a grazing view from seeing an adjacent atlas tile.
        shiftUV=(offset+drops.xy*.26)*vec2(sign(p.x)/3.64,1./2.46);
      }
      if(style>8.5){
        // The stock sits a little behind wet glass. The drift is limited
        // at grazing angles so neither half can sample the neighbouring shop.
        float pane=step(9.5,style);
        float moisture=texture2D(sumi,p.zy*vec2(2.67,.4)).b;
        float reeds=sin(p.z*197.)*(1.-smoothstep(.003,.02,fwidth(p.z)));
        vec2 drift=vec2(-v.z*sign(p.x),-v.y)*vec2(.078,.12)/(.46+abs(v.x))+shiftUV;
        vec2 st=clamp((vUV-.5)*vec2(.855,.593)+.5+drift+vec2(.0019,.00043)*reeds+.005*(moisture-.5),.014,.986);
        vec3 display=texture2D(displayPaper,vec2(.5*(pane+st.x),st.y)).rgb;
        vec2 paneEdge=min(vUV,1.-vUV);
        float edge=smoothstep(.014,.22,min(paneEdge.x,paneEdge.y));
        vec3 ray=reflect(-v,n);
        float band=exp(-15.*abs(ray.z+.28*sin(1.52*p.z)+.02*reeds));
        float shade=exp(-11.*abs(ray.y-.33));
        float spots=.5+.5*cos(5.14*p.z+.42);
        c=display*vec3(1.16,.81,.574)*(.12+.84*edge)*(.7+.5*moisture)*(.32+.94*spots);
        c+=vec3(.11,.047,.016)*spots*edge*smoothstep(.52,.86,st.y);
        c=c*(1.-.32*fresnel)+reflection*(1.-.44*moisture);
        c+=vec3(.01,.024,.031)*(.2+.9*moisture);
        c+=vec3(.061,.16,.24)*(.28*rim+.34*band)+vec3(.16,.072,.028)*shade;
      }else if(style>7.5){
        // A wrapped cable reads as a continuous silhouette. The wood edge
        // pass would otherwise brighten every join of a sagging span.
        c=vec3(.004,.006,.008)+(.11+.78*max(0.,n.y))*
          (vec3(.014,.026,.034)+vec3(.087,.035,.018)*dawn+indirect(p,n)*.09);
      }else if(style>6.5){
        float ribs=sin(p.y*306.)*(1.-smoothstep(.004,.012,fwidth(p.y)));
        float middle=1.-smoothstep(.0,.49,abs(vUV.y-.5));
        float warmth=.21+.52*max(0.,dot(n,v))+.42*middle+.086*ribs;
        c=vTint*warmth*(.69+.38*texture2D(grain,p.xy*3.).r);
        c+=vec3(.39,.094,.018)*vTint.g*middle;
      }else if(style>4.5){
        c=texture2D(decals,vUV).rgb;
        if(style>5.5){
          c=c*1.48+vec3(.012,.035,.064);
        }else if(p.y<2.25){
          float crease=sin(31.*p.z+.28*sin(23.*travel+p.y));
          float weave=texture2D(grain,p.zy*5.).r;
          c*=vec3(1.,.79,.65)*(.51+.19*crease+.56*weave+.17*shade);
        }else{
          c*=1.24+.18*cos(p.z*9.);
        }
      }else if(style>3.5){
        float leaf=texture2D(noise,p.yz*2.).r;
        c=vTint*(.048+.34*shade+.15*lamp)*(.31+leaf)+vec3(.018,.034,.028)*rim*leaf;
      }else if(style>2.5)c=vTint*2.1;
      else if(style>1.5){
        float pulse=.95+.05*sin(17.*travel+p.z);
        vec2 edge=min(vUV,1.-vUV);
        c=texture2D(signs,vUV).rgb*(1.46*pulse+.12*shade);
        float side=fract(vUV.x*16.);
        float lip=smoothstep(.01,.12,edge.y)*smoothstep(.0,.121,min(side,1.-side));
        c*=.39+.51*lip+.13*cos((vUV.y-.5)*5.97);
        c+=vec3(.11,.043,.016)*pow(1.-abs(n.z),2.);
      }else if(style>.5){
        float top=fract(vUV.y*2.);
        float inset=smoothstep(.0,.13,min(top,1.-top));
        vec2 quadrant=floor(vUV*2.)*.5;
        vec2 behind=clamp(vUV+.482*shiftUV,quadrant+.008,quadrant+.492);
        vec3 shop=texture2D(shops,behind).rgb;
        c=shop*vec3(1.,.68,.54)*(.52+1.12*smoothstep(.15,1.24,p.y))*(.48+.38*inset+.14*shade);
        // Moist panes carry dim sliding reflections from across the lane.
        float bay=fract(vUV.x*2.);
        vec3 ray=reflect(-v,n);
        vec2 wetUV=p.zy*vec2(1.7,.73);
        float wet=texture2D(sumi,wetUV).b;
        float condensation=texture2D(noise,p.zy*vec2(4.8,.24)).r;
        float film=(1.-smoothstep(.0,.13,min(bay,1.-bay)))*.52+
              (1.-smoothstep(.08,.27,top))*.4;
        c*=1.-film*.52*smoothstep(.33,.63,condensation+.16*wet);
        // Muted activity behind a few lit panes. Silhouettes move under
        // the reflections and the grille, never on top of the glass.
        if(vUV.y>.5 && p.y<2.14 && p.y>1.01){
          float bayIndex=floor((p.z-(p.x>0.?8.68:8.)+1.925)/3.85);
          float shift=fract(bayIndex*.347+sign(p.x)*.17+travel*.321);
          vec2 person=vec2((bay-.5)*3.64-(shift-.5)*12.,p.y-1.55);
          person+=shiftUV*vec2(3.64,2.46);
          person.x+=v.z*.17*sign(p.x);
          person.y+=.022*cos(shift*132.)+.037*cos(shift*26.);
          float head=length(person*vec2(1.23,1.))-.15;
          float shoulders=length(vec2(person.x*1.16,max(0.,person.y+.396)))-.29;
          c*=.24+.76*smoothstep(-.056,.094,min(head,shoulders));
        }
        float level=sin(p.z*1.72+ray.z*3.1+wet*.13);
        float glint=exp(-19.*abs(level-.36));
        c*=.63+.29*inset+.17*wet;
        c*=.47+.53*smoothstep(.02,.096,min(bay,1.-bay));
        c*=1.-.49*fresnel;
        c+=reflection*(1.-.21*wet-.27*condensation+.177*drops.w);
        c+=vec3(.016,.081,.12)*glint*(.2+rim*.62);
        c+=vec3(.002,.047,.061)*frost*rim;
        c+=vec3(.38,.048,.014)*bounce*(.11+.95*rim);
      }else{
        vec2 st=vec2(p.x+p.z,p.y+.13*p.x);
        float wood=step(vTint.b*1.41,vTint.r);
        vec2 grainUV=mix(st,st.yx,step(.6,abs(n.y)));
        float age=texture2D(noise,st*.92).r;
        // Wet feet, a dry overhang, runoff along uprights, and polish
        // restricted to exposed corners. Measure edge width in metres.
        vec2 faceSpan=vec2(length(vec2(dFdx(vUV.x),dFdy(vUV.x))),
                           length(vec2(dFdx(vUV.y),dFdy(vUV.y))));
        float footprint=max(length(dFdx(p)),length(dFdy(p)));
        vec2 boundary=min(vUV,1.-vUV)*footprint/max(vec2(.0001),faceSpan);
        float cut=1.-smoothstep(.002,.021+footprint,min(boundary.x,boundary.y));
        float rain=texture2D(noise,st*vec2(2.76,.18)+vec2(.07,1.)*age*.19).r;
        float tide=1.-smoothstep(.11,.84,p.y+.23*rain-.16*age);
        float damp=tide*.59+.55*smoothstep(.44,.8,rain)*(1.-abs(n.y));
        float scuff=cut*smoothstep(.41,.78,rain*.59+age*.54)*(1.-smoothstep(.009,.051,footprint));
        float fibre=texture2D(sumi,grainUV.yx*vec2(.61,2.1)+age*.017).a;
        float rough=texture2D(grain,st*vec2(.72,.19)).r;
        vec3 l=normalize(vec3(-sign(p.x)*.83,1.,.51));
        float highlight=pow(max(0.,dot(n,normalize(l+v))),mix(46.,18.,wood));
        float ao=.24+.76*smoothstep(.01,1.15,p.y);
        float sill=smoothstep(1.85,2.54,abs(p.x));
        vec3 toward=vec3(sign(p.x)*2.65-p.x,2.77-p.y,0.);
        float shop=1./(.31+dot(toward,toward));
        float spill=shop*max(0.,dot(n,normalize(toward))+.18);
        float seam=abs(mod(p.z-(p.x>0.?8.68:8.)+1.925,3.85)-1.925);
        ao*=1.-sill*.38*smoothstep(1.43,1.83,seam);
        ao*=1.-sill*.32*(1.-smoothstep(.0,.33,abs(p.y-2.95)));
        vec3 light=vec3(.047,.074,.106)+vec3(.11,.494,.62)*max(0.,dot(l,n))*(.32+frost);
        light+=vec3(1.,.096,.037)*(.11+lamp)*max(0.,dot(n,normalize(vec3(-sign(p.x)*.7,-.53,1.))));
        light+=vec3(1.,.317,.081)*(.55*spill+.21*shop)*sill;
        float patina=mix(.21+rough*2.,.09+1.47*fibre+.24*age,wood);
        vec3 diffuse=indirect(p,n);
        vec3 timber=vTint*(1.-.29*damp);
        timber=mix(timber,mix(vec3(.18,.087,.042),vec3(.31,.155,.069),wood),.54*scuff);
        vec3 edgeColour=mix(vec3(.26,.205,.135),vec3(.24,.119,.052),wood);
        c=timber*(light*patina*ao*(.42+.58*shade)+diffuse*(.82+.31*patina));
        c+=edgeColour*scuff*(.27+.42*shade);
        c+=diffuse*(.036+.201*damp+.071*rim);
        c+=vec3(.068,.14,.18)*damp*highlight;
        c+=highlight*vec3(.12,.43,.58)*rough*(.23+.77*shade);
        c+=vec3(.55,.06,.02)*pow(max(0.,dot(n,normalize(v+vec3(-.2,.24,-.6)))),16.)*rough*lamp;
        c+=vec3(.03,.095,.124)*rim*(.36+.6*age)*(.3+.7*shade);
        c+=vec3(.93,.18,.045)*bounce*(.29*vTint+.038*rough);
        if(wood>.5 && abs(p.x)>2.1)c=carvedPine(c,p,n,v,abs(n.y)<.4&&p.y<2.74,shade);
      }
      c*=1.-vec3(.27,.36,.38)*paneShadow;
      c+=vec3(.13,.201,.224)*drops.z+vec3(.029,.014,.008)*drops.w;
      // Preserve the warm key and soften clipped lightbox whites before haze.
      float hot=max(0.,max(c.r,max(c.g,c.b))-.72);
      c*=1./(1.+.41*hot);
      c*=.74+.26*smoothstep(.03,.55,p.y);
      gl_FragColor=vec4(mist(c,p),1.);
      #include <colorspace_fragment>
    }`})}function Ia(t,e,a,o){let s=new At,r=new so(1.69,3.54,24,1,!1);for(let[f,d]of t){let m=new Z({transparent:!0,blending:Ve,side:Ht,depthWrite:!1,uniforms:{time:a,dawn:o,source:{value:new R(f,3.58,d)},grain:{value:e},compact:{value:!1}},vertexShader:`
     varying vec3 endPoint;
     void main(){vec4 world=modelMatrix*vec4(position,1.);endPoint=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,fragmentShader:`
    uniform vec3 source;
    uniform float time,dawn;
    uniform bool compact;
    uniform sampler2D grain;
    varying vec3 endPoint;
    void main(){
      vec3 view=endPoint-cameraPosition;
      float d=length(view);
      vec3 dir=view/d;
      vec3 delta=source-cameraPosition;
      // Bound the integration by a sphere through apex and base rim.
      vec3 center=delta-vec3(0.,2.174,0.);
      vec3 ortho=cross(center,dir);
      float start=max(0.,dot(center,dir)-sqrt(max(0.,4.73-dot(ortho,ortho))));
      // Intersect the viewing ray with the actual cone. The back face
      // supplies the exit, so the pass never samples beyond a practical.
      float a=1.-1.22791*dir.y*dir.y;
      float b=dot(dir,delta)-1.22791*dir.y*delta.y;
      float c=dot(delta,delta)-1.22791*delta.y*delta.y;
      float root=sqrt(max(0.,b*b-a*c));
      if(a>.0001)start=max(start,(b-root)/a);
      if(dir.y<-.0001)start=max(start,delta.y/dir.y);
      if(dir.y>.0001)start=max(start,(delta.y-3.54)/dir.y);
      float sum=0.;
      float jitter=.38+.24*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float stepLen=max(0.,d-start)/(compact?5.:9.);
      for(int i=0;i<9;i++){
       if(compact&&i>=5)break;
       vec3 p=dir*(d-(float(i)+jitter)*stepLen)-delta;
       float h=-p.y;
       float width=dot(p.xz,p.xz)/max(.0001,h*h*.224);
       float cone=max(0.,1.-width);
       float beam=smoothstep(.0,.23,h)*cone*cone/(.20+h*h*.41);
       sum+=beam;
      }
      float core=length(cross(delta,dir));
      float bloom=.033/(.07+core*core);
      // Taper the optical veil with actual path length. A constant
      // bloom inside the cone produced a hard triangular silhouette.
      vec3 fogPoint=cameraPosition+dir*((d+start)*.5);
      vec2 wind=vec2(.034,-.047)*time;
      float density=.69+.67*texture2D(grain,fogPoint.xy*.174+fogPoint.zy*.092+wind).r;
      float scatter=(sum*stepLen*.215+bloom*.61*smoothstep(.0,.75,d-start))*
        density*(1.-.58*dawn)*smoothstep(.012,.19,3.58-endPoint.y)*smoothstep(.14,1.92,d);
      gl_FragColor=vec4(vec3(.34,.87,1.)*scatter,1.);
    }`}),A=new $(r,m);A.position.set(f,1.81,d),s.add(A)}return s}function Ea(t,e,a,o,s,r,f,d,m){let A=new Ze,v=yt(e,a),i=Ba(e),l,h,u=!1;A.layers.set(1),t.traverse(c=>c.layers.enable(1));let w=new We(1,1,{depthBuffer:!0,generateMipmaps:!1}),x=new Me,g={pavement:{value:a},walkingMark:{value:new R},roadScan:{value:a},roadWeight:{value:0},iron:{value:d},image:{value:w.texture},mirrorVP:{value:x},...r.uniforms,noise:{value:f},compact:{value:!1}};new Oe().loadAsync("assets/bh/asphalt.webp").then(c=>{c.wrapS=c.wrapT=Se,c.anisotropy=2,g.roadScan.value=c,g.roadWeight.value=1}).catch(()=>{});let n=new Z({uniforms:g,vertexShader:`
    varying vec3 ground;
    varying vec4 projected;
    uniform mat4 mirrorVP;
    void main(){
     vec4 w=modelMatrix*vec4(position,1.);
     ground=w.xyz;projected=mirrorVP*w;
     gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:Je+`
   varying vec3 ground;
   varying vec4 projected;
   uniform sampler2D pavement,image,noise,iron,sumi,roadScan;
   uniform float footTime,afterRain,roadWeight;
   uniform vec3 walkingMark;
   uniform vec2 bystanders;
   uniform vec3 splashHit;
   uniform bool compact;
   uniform mat4 mirrorVP;
   ${go}
   ${ba}
   ${xa}
   void main(){
     vec2 st=ground.xz*.52;
     float height=texture2D(pavement,st).r;
     vec2 slope=vec2(texture2D(pavement,st+vec2(.002,0.)).r,texture2D(pavement,st+vec2(0.,.002)).r)-height;
     float damp=texture2D(noise,st*.23+.46).r;
     float aggregate=texture2D(pavement,st*3.47+damp*.072).r;
     vec3 pebble=texture2D(sumi,ground.xz*.78+vec2(.036,.021)*damp).rgb;
     vec2 micro=pebble.rg-.5;
     float pooling=texture2D(noise,vec2(.36,.22)*ground.xz+.81).r;
     float pool=smoothstep(.365,.66,damp*.49+pooling*.48+.11*height-.13*pebble.b);
     float roughWet=clamp(.19+.61*pebble.b+.25*aggregate-.41*pool,.03,.87);
     // Relief and the chipped lip of a cast iron cover, repeated along the
     // sewer axis. Keep the UV derivatives continuous at the rim.
     vec2 lid=vec2(ground.x-.075,mod(ground.z+3.46,8.6)-4.3);
     float dist=length(lid);
     float ironwork=1.-smoothstep(.343,.354,dist);
     vec2 reliefUV=clamp(lid*vec2(.64,-.64)+vec2(.25,.75),vec2(.006,.503),vec2(.494,.997));
     float relief=texture2D(iron,reliefUV).r*ironwork;
     vec2 bevel=clamp(vec2(dFdx(relief),dFdy(relief)),vec2(-.5),vec2(.5));
     float close=1.-smoothstep(3.,10.,distance(cameraPosition,ground));
     // Poly Haven Asphalt 01, photographed over 2.1 m. Read its tangent
     // XY normal and the variation around 196/255 dry roughness. The
     // aggregate disappears underwater and never crosses onto iron.
     vec3 grain=texture2D(roadScan,ground.xz/2.1).rgb-vec3(.502,.498,.502);
     float film=roadWeight*close*(1.-ironwork);
     float exposed=film*(1.-.91*pool);
     float slopeVariance=dot(grain.xy,grain.xy);
     float tooth=clamp(2.25*grain.b+2.1*slopeVariance,-.32,.46);
     roughWet=clamp(roughWet+tooth*exposed,.03,.89);
     vec2 tilt=grain.xy*1.84*exposed;
     pool=mix(pool,.24+.61*relief,ironwork);
     // Pool boundaries stay locked to the stone in both directions.
     // Inside a low spot the water bridges many high-frequency grains.
     float glass=smoothstep(.32,.87,pool)*(1.-ironwork);
     float meniscus=4.*glass*(1.-glass);
     roughWet=mix(roughWet,.047+.06*pebble.b,.88*glass);
     float footprint=max(length(dFdx(ground.xz)),length(dFdy(ground.xz)));
     float attenuation=close*(1.-ironwork)*(1.-afterRain);
     vec3 ring=rainMark(ground.xz,travel/.24,footprint,.18+.82*pool)*attenuation;
     vec2 gritSlope=(.066*slope+.047*micro*roughWet)*(1.-.86*glass);
     vec2 bend=gritSlope*close+.021*tilt+.014*bevel*close;
     bend+=.061*ring.xy;
     float glint=ring.z*ring.z*(.33+.67*glass);
     if(splashHit.z>=0. && splashHit.z<1.5){
       // The crest travels in street metres. The reflected image bends in
       // opposite directions on either side of the impact.
       vec2 d=ground.xz-splashHit.xy;
       float rad=length(d),age=splashHit.z;
       float front=rad-.87*age;
       float train=1.-smoothstep(.025,.24,abs(front+.053));
       float force=train*(1.-smoothstep(.12,1.5,age))*(.48+.72*pool);
       float a=force*sin(front*64.+.72*aggregate);
       bend+=a*d/(rad+.03)*.107;
       glint+=max(a,0.)*max(a,0.)*(.45+.68*pebble.b);
     }
     float distanceToEye=length(cameraPosition-ground);
     vec3 V=(cameraPosition-ground)/max(.01,distanceToEye);
     vec3 N=normalize(vec3(tilt.x+ring.x*.115,1.,tilt.y+ring.y*.115));
     float grit=mix(height,aggregate,.34);
     float blurWidth=.047*roughWet*roughWet+.011*roughWet;
     vec3 reflectance=wetImage(image,projected,mirrorVP,V,bend,distanceToEye,blurWidth,compact);
     float wet=waterReturn(dot(N,V),pool,roughWet,smoothstep(.032,.32,grit));
     wet*=.86+.19*smoothstep(.27,.65,aggregate)+.035*meniscus;
     float edge=1.-smoothstep(1.975,2.34,abs(ground.x));
     vec3 c=vec3(.018,.031,.043)*height*height+reflectance*wet;
     // Diffuse horizon and two far practicals beyond the mirrored set.
     vec3 panorama=streetBounce(N);
     c+=panorama*(.003+.006*height)*(.93-.47*pool);
     vec3 capturedLights=streetLights(reflect(-V,N),mix(47.,7.,roughWet));
     c+=capturedLights*(.031+.53*wet)*(.37+.63*pool);
     vec3 bounce=indirect(ground,vec3(0.,1.,0.));
     c+=bounce*(.018+.25*grit+.18*roughWet)*(1.-.64*pool);
     float sheen=pow(max(0.,1.-abs(ground.x-.45*sin(ground.z))*.42),4.);
     c+=vec3(.012,.118,.185)*sheen*height*height;
     // Red shop spill on the side of walking traffic, broken by the stones.
     vec2 lampside=vec2(abs(ground.x)-1.71,mod(ground.z-2.12*sign(ground.x),3.85)-1.925);
     float splash=exp(-dot(lampside,lampside)*1.58);
     c+=vec3(.205,.042,.008)*splash*(.18+grit+micro.x*.48);
     c*=.57+.68*pebble.b+.17*pool;
     float lamps=sin(.433*(ground.z-2.3)+1.57);
     float spot=pow(max(0.,lamps*lamps),5.)/(1.+3.*pow(abs(ground.x-lamps*1.24),2.));
     c+=vec3(.018,.19,.24)*spot*height*height;
     float shade=visibility(ground);
     float canopy=0.;
     if(footTime>=0. && footTime<13.1){
       float path=walkingMark.z;
       vec2 caster=walkingMark.xz+vec2(mix(.034,-.034,afterRain),-.118);
       canopy=kasaShadow(ground.xz,caster,afterRain)*smoothstep(.6,1.02,cameraPosition.z-path);
     }
     // Block the sky and direct lamp, keeping the mirror image alive.
     float grille=latticeLight(ground.xz,travel,footprint);
     c+=vec3(.155,.059,.018)*grille*(grit+.19)*(.99-.71*pool);
     vec3 reflected=reflectance*wet;
     c-=max(vec3(0.),c-reflected)*canopy*vec3(.25,.48,.56);
     shade*=1.-.68*canopy;
     vec2 foot=(ground.xz-lampCentre().xz-vec2(.39,-.61))*vec2(1.38,1.06);
     float silhouette=1.-smoothstep(.47,1.19,length(foot));
     // Keep the near-grazing reflection in shade. Only darken the direct light.
     c*=.59+.41*shade;
     c+=vec3(.018,.056,.073)*shade*height*(.18+edge);
     c+=vec3(.085,.012,.003)*exp(-dot(foot,foot)*.29)*height;
     c*=1.-.49*silhouette;
     // Blue drink-case spill, a broken paint edge and dark expansion joints.
     vec2 vendor=(ground.xz-vec2(-1.95,2.83))*vec2(.84,1.17);
     c+=vec3(.04,.21,.33)*grit/((1.+dot(vendor,vendor))*(1.+dot(vendor,vendor)));
     float wear=smoothstep(.12,.49,grit+damp*.19+micro.x*.29-pebble.b*.074);
     float line=abs(abs(ground.x)-1.81+(aggregate-.28)*.023+(damp-.55)*.018);
     float aa=min(.047,fwidth(line)*.7);
     float paint=(1.-smoothstep(.054-aa,.059+aa,line))*wear;
     float joint=abs(mod(ground.z+.26+height*.021+damp*.064,5.51)-2.755);
     c*=1.-.62*(1.-smoothstep(.002,.016,joint))*close;
     c*=mix(1.,.53+1.6*aggregate,close*(1.-pool*.62));
     c+=vec3(.187,.207,.19)*paint*(.32+grit+spot*1.26+.27*splash);
     // Broken glitter under the high cool key. Mip-filtered normals and
     // a bounded microfacet peak keep the puddle edge stable on phones.
     vec3 skyDir=normalize(vec3(.38,.92,-2.1));
     float alignment=clamp(dot(N,normalize(V+skyDir)),0.,1.);
     float spread=.069+.26*roughWet;
     float spec=spread*spread/max(.001,1.-alignment*alignment+spread*spread);
     float scatter=spec*spec*exposed*(.17+.83*shade);
     c*=1.-exposed*clamp(tooth*.72+.071,-.22,.39);
     c+=vec3(.042,.139,.179)*scatter*(.47+.53*spot);
     // A narrow damp seam catches light around the manhole casting.
     float radius=dist-.362+.0028*grain.x;
     float seam=(1.-smoothstep(.002,.012,abs(radius)))*film;
     c*=1.-.69*seam;
     c+=reflectance*film*.56*(1.-smoothstep(.001,.005,abs(radius-.011)));
     c=mix(c,c*(.112+.89*relief)+vec3(.064,.094,.1)*relief*(.37+grit),ironwork);
     // Oxidation accumulates in the recessed grooves. Raised sections are
     // burnished by tyres and remain cooler and smoother than the iron rim.
     float oxide=ironwork*close*smoothstep(.37,.68,pebble.b*.49+damp*.45+.22*grit)
        *(1.-smoothstep(.12,.79,relief));
     c=mix(c,vec3(.129,.047,.016)*(.38+grit),oxide*.77);
     c+=vec3(.31,.44,.49)*max(0.,dot(bevel,vec2(.5,-.88)))*close;
     // Contact shadows beneath the parked wheels and damp curb.
     vec2 cycle=vec2(abs(ground.x)-1.78,ground.z+(ground.x<0.?1.34:10.51));
     cycle.y=abs(cycle.y)-.54;
     float contact=exp(-44.*dot(cycle,cycle))+.52*exp(-dot(cycle*vec2(3.71,1.31),cycle*vec2(3.71,1.31)));
     c*=1.-.576*contact;
     if(abs(ground.x)> .8){
       bool call=ground.x<0.;
       vec2 shoe=ground.xz-(call?vec2(-1.58,-12.62):vec2(1.82,-1.65));
       if(dot(shoe,shoe)<1.2){
         float yaw=call?.91:-.77;
         mat2 inverseYaw=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
         shoe=inverseYaw*shoe;
         vec2 a=(shoe-(call?vec2(-.203,-.075):vec2(-.079,.026)))*vec2(10.,6.);
         vec2 b=(shoe-(call?vec2(.198,.018):vec2(.05,.045)))*vec2(10.,6.);
         c*=1.-(call?bystanders.y:bystanders.x)*(.57*exp(-min(dot(a,a),dot(b,b)))+.34*exp(-4.9*dot(shoe,shoe)));
       }
     }
     if(footTime>=0. && footTime<13.1){
       float path=walkingMark.z;
       vec2 offset=ground.xz-walkingMark.xz;
       float visibility=smoothstep(.6,1.02,cameraPosition.z-path);
       // Soft occlusion in the pool of light below the moving umbrella.
       c*=1.-visibility*(.19*exp(-4.*dot(offset,offset))+.36*exp(-dot(offset*vec2(21.,6.),offset)));
     }
     // A wet crest picks up the local paper lamp or shop sign colour.
     c+=glint*(vec3(.042,.083,.117)+reflectance*.51);
     c+=reflectance*.11*meniscus*close*smoothstep(.24,.58,aggregate);
     c*=.14+.86*edge;
     gl_FragColor=vec4(mist(c,ground),1.);
     #include <colorspace_fragment>
   }`}),p=new $(new Be(6.6,49),n);return p.rotation.x=-Math.PI*.5,p.position.z=-10,t.add(p),{optics:i,cedar:r.uniforms.sumi.value,pine:r.uniforms.pine,warmStreet(c){let y=e.getRenderTarget();try{return e.setRenderTarget(w),e.compileAsync(t,c)}finally{e.setRenderTarget(y)}},warm(c){return Promise.all([this.warmStreet(c),v.warm(c),i.warm(c)])},async prepareBar(c){let y=await Ma(e,f,r.uniforms.sumi,i.film);if(await y.warm(c.clone()),h&&y.resize(...h),t.add(y.vending,m),await this.warmStreet(c),r.invalidate(),!u&&!e.getContext().isContextLost()){let b=c.clone(),B=e.getRenderTarget();b.position.set(0,1.48,7.8),b.lookAt(0,1.46,-3.5),b.layers.set(0);let k=new We(1,1);try{r.bake(h?g.compact.value:e.domElement.clientWidth<=720),e.setRenderTarget(k),e.render(t,b)}finally{e.setRenderTarget(B),k.dispose()}}l=y},resize(c,y,b){h=[c,y,b],i.resize(...h),l?.resize(...h);let B=b?.29:.43;w.setSize(Math.max(96,Math.round(c*B)),Math.max(128,Math.round(y*B))),g.compact.value=b;for(let k of s.children)k.material.uniforms.compact.value=b},paint(c,y,b,B=0,k=!1,O){if((y>=.87||O!=null)&&this.prepareCaller?.(),y>=.956)return l&&l.paint(c,y,b,this.living),(!k&&y<=1.17||!l)&&v.paint(c,y,!l),!!l;u=!0,r.bake(g.compact.value),g.travel.value=(this.living?.time??0)*.24,g.dawn.value=B,g.railTime.value=this.living?.rail??0,g.afterRain.value=this.living?.afterRain??0,g.greet.value=this.living?.greet??-1,g.pet.value=this.living?.pet??-1,g.lampX.value=this.living?.lampX??1.33,this.living?.splashHit&&g.splashHit.value.copy(this.living.splashHit),g.footTime.value=(O==null||g.afterRain.value>0)&&e.domElement.dataset.amagasa==="ready"?this.living?.foot??0:-1,et(g.footTime.value,g.walkingMark.value,g.afterRain.value),A.position.copy(c.position),A.position.y*=-1,A.rotation.set(-c.rotation.x,c.rotation.y,-c.rotation.z,c.rotation.order),A.projectionMatrix.copy(c.projectionMatrix);let T=A.projectionMatrix.elements;T[0]*=.934,T[5]*=.892,A.projectionMatrixInverse.copy(A.projectionMatrix).invert(),A.updateMatrixWorld(),x.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),p.visible=o.visible=s.visible=!1,e.setRenderTarget(w),e.render(t,A),e.setRenderTarget(null),p.visible=o.visible=s.visible=!0,i.street(t,c,y,b,O,this.living,g.footTime.value,g.walkingMark.value),k||v.paint(c,y)}}}function vs(t){t.save(),t.translate(256,256),t.fillStyle="#131313",t.fillRect(-256,-256,512,512);let e=(a,o,s)=>{t.strokeStyle=s,t.lineWidth=o,t.beginPath(),t.arc(0,0,a,0,Math.PI*2),t.stroke()};e(236,15,"#bababa"),e(219,4,"#878787"),e(190,43,"#474747"),e(166,6,"#cccccc"),e(111,6,"#bcbcbc"),e(26,7,"#bcbcbc"),e(10,10,"#eaeaea");for(let a=0;a<30;a++)t.rotate(Math.PI/15),t.fillStyle="#dcdcdc",a%6===0&&(t.beginPath(),t.moveTo(0,29),t.bezierCurveTo(-43,46,-47,105,-11,99),t.lineTo(0,86),t.lineTo(11,99),t.bezierCurveTo(47,105,43,46,0,29),t.fill()),a%2===0&&(t.beginPath(),t.moveTo(0,117),t.lineTo(-24,152),t.quadraticCurveTo(-9,161,0,147),t.quadraticCurveTo(9,161,24,152),t.closePath(),t.fill()),t.strokeStyle="#ededed",t.lineWidth=7,t.beginPath(),t.moveTo(-17,182),t.quadraticCurveTo(0,181,0,201),t.quadraticCurveTo(0,181,17,182),t.stroke();for(let a of[-190,190])t.fillStyle="#151515",t.fillRect(a-15,-28,30,56),t.fillStyle="#c8c8c8",t.fillRect(a-13,-3,26,6);t.restore()}function Ca(){let t=document.createElement("canvas");t.width=2048,t.height=2048;let e=t.getContext("2d");e.scale(2,2),vs(e),e.textAlign="center",e.textBaseline="middle";for(let o of[!1,!0]){let s=o?96:0;e.fillStyle=o?"#083637":"#b01009",e.fillRect(512,s,512,96),e.strokeStyle=e.fillStyle=o?"#f8d69c":"#ffeed0",e.lineWidth=2,e.strokeRect(520,s+7,496,82),e.font=o?"bold 53px Georgia, serif":'bold 61px "Yu Mincho", serif',e.fillText(o?"Kaede & Kettle":"\u9EBA \u5C4B \u307B \u305F \u308B",768,s+50,440);let r=o?768:512;e.fillStyle=o?"#09373c":"#97211c",e.fillRect(r,192,256,140),e.fillStyle="#ffebcc",e.font='bold 67px "Yu Mincho", serif',[...o?"\u73C8\u7432":"\u4E2D\u83EF\u305D\u3070"].forEach((f,d)=>e.fillText(f,r+(o?96:32)+64*d,261,53));for(let f of[207,316])e.fillRect(r,f,256,2)}for(let o=0;o<4;o++){let s=512+128*o;e.fillStyle=o===0?"#cb1905":"#0048aa",e.fillRect(s,332,128,84),e.fillStyle="#fcfcff",e.font="bold 22px sans-serif",e.fillText(o===0?"\u3042\u305F\u305F\u304B\u3044":"\u3064\u3081\u305F\u3044",s+64,350),e.font="bold 46px sans-serif",e.fillText(["\xA5140","\xA5130","\xA5160","\xA5150"][o],s+64,388)}e.fillStyle="#0e1920",e.fillRect(512,416,512,96),e.fillStyle="#8ff9fb",e.font="bold 58px monospace",e.fillText("\xA5 0",572,467),e.fillStyle="#ffd859",e.font="bold 39px sans-serif",e.fillText("\u53D6\u51FA\u53E3",708,454),e.font="bold 18px sans-serif",e.fillText("P I C K   U P",708,492),e.fillStyle="#061427",e.fillRect(784,416,240,96),e.fillStyle="#c90f03",e.fillRect(784,416,120,96),e.fillStyle="#074bb0",e.fillRect(904,416,120,96),e.fillStyle="#ffefcb",e.font="bold 22px sans-serif",e.fillText("\u3042\u305F\u305F\u304B\u3044",844,450),e.fillText("\u3064\u3081\u305F\u3044",964,450),e.font="bold 18px monospace",e.fillText("H O T",844,488),e.fillText("C O L D",964,488);for(let[o,s,r,f]of[[0,"\u82B1 \u65E5 \u548C","#643d38","#ffe9c9"],[1,"ONKEI   RECORDS","#16233b","#ffc892"],[3,"\u7D14\u55AB\u8336\u3000\u671D\u9727","#34281f","#ffe7b3"],[2,"P R O P A G A N D A","#551a20","#ffc989"]]){let d=o===3?914:512+o*134;e.fillStyle=r,e.fillRect(0,d,1024,134),e.strokeStyle=e.fillStyle=f,e.lineWidth=2,e.strokeRect(12,d+7,1e3,120),e.font=o===0?'700 92px "Yu Mincho",serif':"700 76px Georgia,serif",e.fillText(s,512,d+(o===3?55:68),940)}let a=new ce(t);return a.colorSpace=pe,a.anisotropy=2,a}var Ce=(t,e,a,o)=>[(t+1)/1024,1-(e+o-1)/1024,(t+a-1)/1024,1-(e+1)/1024];function Ut(t,e,a,o){let s=a>0,r=(d,m,A,v,i,l)=>{let h=a*A,u=o+a*(d-v*.5),w=u+a*v;t.face([h,m,u],[h,m,w],[h,m+i,w],[h,m+i,u],16777215,5,l)},f=s?6833718:5513499;t.box(a*2.67,2.48,o,.15,.46,2.48,f),r(0,2.271,2.588,2.378,.415,o<-25?Ce(0,914,1024,110):o<-16?Ce(0,s?646:512,1024,134):o>-6?Ce(0,780,1024,134):Ce(512,s?96:0,512,96)),t.box(a*2.664,.18,o,.68,.06,1.91,8484723);for(let d of[-1,1]){t.box(a*2.64,1.21,o+d*.862,.136,2.1,.097,f),e.box(a*2.675,.44,o+d*.4,.145,.48,.809,f);for(let m=0;m<5;m++)e.box(a*2.666,1.46,o+d*(.063+m*.16),.066,1.55,.023,f);e.rod([a*2.559,.886,o+d*.108],[a*2.559,1.241,o+d*.108],.017,15448425)}if(!(o<-16||o>-6)){t.rod([a*2.491,2.202,o-1.026],[a*2.491,2.202,o+1.026],.027,f);for(let d=0;d<4;d++)r((d-1.5)*.417,1.593+.015*Math.cos(d*4),2.489-.012*d,.404,.622,Ce((s?768:512)+d*64,192,64,140))}}function Da(t){let e=(o,s,r)=>[-2.39+.286715*o+.958016*r,.148+s,2.72-.958016*o+.286715*r],a=(o,s,r,f,d,m)=>{let A=o-f*.5,v=o+f*.5;t.face(e(A,s,r),e(v,s,r),e(v,s+d,r),e(A,s+d,r),16777215,6,m)};for(let o=0;o<3;o++){let s=1.008+o*.291;for(let r=0;r<9;r++){let f=(o*3+Math.floor(r/2))%4;a((r-4)*.109,s-.001,.483,.089,.041,Ce(512+128*f,332,128,84))}}a(.257,.727,.388,.144,.052,Ce(512,416,120,96)),a(-.021,.319,.395,.216,.063,Ce(632,416,152,96)),a(-.21,.583,.333,.549,.237,Ce(784,416,240,96)),t.rod(e(.404,.755,.378),e(.404,.755,.389),.029,14867385,12),a(.404,.736,.39,.01,.038,Ce(516,420,9,83));for(let o=0;o<9;o++){let s=.234+o*.032;t.face(e(-.581,s,-.223),e(-.581,s,.151),e(-.581,s+.013,.151),e(-.581,s+.013,-.223),2364181)}return t.finish()}function Pa(t,e,a,o,s){let r=new Z({uniforms:{dawn:e,travel:o,railTime:s,noise:{value:a}},vertexShader:`
      attribute float kind;
      uniform float railTime;
      varying vec3 p;
      varying vec2 grid;
      varying float part;
      void main(){
        p=position;grid=uv;part=kind;
        // A whole consist slides on the same elevated track, with the
        // turnaround outside both views. Time never follows scroll velocity.
        if(kind>=5.)p.x+=mod(railTime*1.83+5.8,34.)-8.;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 p;
      varying vec2 grid;
      varying float part;
      uniform float dawn, travel;
      uniform sampler2D noise;
      void main(){
        float light=smoothstep(.23,1.,dawn);
        float haze=exp(-max(0.,p.y)*.28);
        vec3 c;
        if(part<.5){
          float strand=texture2D(noise,p.xy*vec2(.014,.138)+vec2(.045*dawn+.0012*travel,.002*travel)).r;
          vec2 sun=p.xy-vec2(.47,1.08+2.42*light);
          float r=length(sun);
          float rim=exp(-r*.36);
          vec3 sky=mix(vec3(.032,.132,.209),vec3(.94,.395,.19),
            exp(-abs(p.y-2.85)*.31)*(.65+.39*strand));
          sky+=vec3(.9,.53,.27)*rim;
          sky+=vec3(.59,.181,.045)*exp(-abs(sun.y)*2.)*exp(-abs(sun.x)*.46);
          sky+=vec3(.6,.81,1.)*(1.-smoothstep(.546,.612,r));
          c=mix(vec3(.004,.027,.059)+haze*vec3(.0,.076,.095),sky,light);
          c=mix(c,vec3(.002,.011,.021),smoothstep(10.,28.,p.y));
        }else if(part>3.5){
          // Steel viaduct, catenary and the early commuter service.
          float city=1.-smoothstep(-25.,-9.,cameraPosition.z);
          vec3 steel=vec3(.012,.032,.047)+vec3(.121,.049,.037)*light;
          c=steel;
          if(part<4.5){
            float rib=1.-smoothstep(.035,.105,abs(fract(p.x*3.3)-.5));
            float edge=smoothstep(.8,1.,grid.y);
            c*=.71+.42*rib+.59*edge;
          }else if(part<5.5){
            vec2 uv=grid;
            float y=uv.y;
            float panel=fract(uv.x*4.);
            vec2 aa=max(fwidth(vec2(panel,y)),vec2(.004));
            float x=abs(panel-.5);
            float door=smoothstep(.301-aa.x,.301+aa.x,x);
            float seam=abs(x-.315);
            float trim=smoothstep(.002,.026+aa.x,seam);
            float rim=smoothstep(.38,.462,y)*(1.-smoothstep(.79,.84,y));
            float edge=mix(.261,.43,door);
            float glass=rim*trim*smoothstep(.007,.027+aa.x,x)*
              (1.-smoothstep(edge-aa.x*.6,edge+aa.x*.6,x));
            float stripe=smoothstep(.19,.22,y)*(1.-smoothstep(.31,.34,y));
            vec3 shell=steel*(1.26+1.17*y+.22*door);
            shell=mix(shell,vec3(.048,.244,.213),stripe);
            shell*=.68+.32*trim;
            float seed=fract(sin(17.32*floor(uv.x*16.))*95.63);
            float people=1.-smoothstep(.034,.086,length(vec2((fract(uv.x*16.)-.5)*.26,y-.51-.17*seed)));
            vec3 inside=mix(vec3(.41,.84,1.),vec3(1.,.685,.323),seed);
            inside*=(.52+.39*y)*(.91-.62*people-.24*door);
            c=mix(shell,inside,glass);
            c+=vec3(.48,.3,.145)*smoothstep(.957,1.,y)*light;
          }else if(part<6.5){
            c=steel*.72;
          }else if(part<7.5){
            c=vec3(1.54,.98,.63);
          }else c=vec3(1.,.04,.008);
          vec3 air=mix(vec3(.003,.075,.098),vec3(.39,.148,.077),light);
          c=mix(c,air,.31+.53*(1.-city));
        }else{
          float depth=clamp((-p.z-30.)*.079,.08,.93);
          vec2 index=floor(grid);
          float seed=fract(sin(dot(index,vec2(23.32,17.92))+floor(p.z*2.+.5))*7452.);
          vec2 w=abs(fract(grid)-.5);
          vec2 aa=min(vec2(.29),fwidth(grid)*.65);
          vec2 win=1.-smoothstep(vec2(.31,.259)-aa,vec2(.31,.259)+aa,w);
          float farField=smoothstep(-18.,3.,cameraPosition.z);
          float lamps=win.x*win.y*step(.61+light*.15,seed)*(1.-farField*.8);
          lamps*=.35+.59*seed;
          c=vec3(.004,.014,.025)+depth*vec3(.009,.051,.07);
          c+=light*(vec3(.044,.014,.009)+depth*vec3(.27,.094,.048));
          if(part<1.5){
            float column=fract(sin(147.38*index.x+floor(p.z*2.))*226.6);
            float blinds=smoothstep(.33,.51,w.y)*.45;
            float terrace=step(.73,fract(grid.y*.5+.27));
            c*=.81+.21*column-.19*blinds+.038*terrace;
            c+=vec3(.015,.032,.055)*win.x*win.y;
            c+=mix(vec3(.125,.482,.68),vec3(1.,.51,.18),step(.77,seed))*lamps*(.66-.42*depth);
            c+=vec3(.071,.047,.015)*light*step(.949,fract(grid.x*.125));
          }else if(part>2.5){
            float blink=smoothstep(.47,.98,cos(11.*travel+floor(p.x)));
            c+=vec3(.95,.047,.012)*(.22+.74*blink);
          }
          c=mix(c,vec3(.005,.074,.096)+light*vec3(.27,.072,.028),
            min(1.,haze*.63+depth*.18));
        }
        float halo=length(p.xy-vec2(.48,2.9));
        c+=vec3(.55,.189,.042)*exp(-halo*1.52)*light;
        float ground=1.-smoothstep(.1,2.4,p.y);
        c+=ground*light*vec3(.21,.084,.032)*exp(-abs(p.x-.24)*.88);
        c=mix(c,vec3(.006,.091,.119),
          (1.-light)*smoothstep(-15.,2.,cameraPosition.z)*.73*exp(-abs(p.y-1.6)*.27));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),f=t(r),d=(i,l,h,u,w,x,g=1,n=1)=>{let p=i-u/2,c=i+u/2;f.face([p,l,h],[c,l,h],[c,l+w,h],[p,l+w,h],16777215,x,[0,0,g,n])};[[-4.56,-40,1.66,6.11],[-2.8,-42,1.87,8.92],[-1.28,-41,1.48,4.76],[-.23,-42,.81,2.46],[.82,-41,1.46,2.09],[2.1,-40,1.37,5.25],[3.7,-42,2.14,6.73],[6.04,-41,2.81,9.33],[-3.23,-36,1.95,4.35],[-1.84,-35,1.02,3.54],[-.83,-36,1.13,1.82],[.04,-35,.66,1.09],[.91,-37,1.28,1.76],[1.87,-35,.79,3.61],[2.77,-37,1.05,4.36],[-2.28,-32,1.31,2.86],[-1.44,-32.3,.57,1.63],[-.71,-32.4,.91,1.05],[.21,-33,1.28,.72],[1.15,-32.2,.89,1.38],[2.38,-31.9,1.64,2.19]].forEach(([i,l,h,u],w)=>{d(i,0,l,h,u,1,Math.ceil(h*(w%2?7:10)),Math.ceil(u*(w%2?5:6))),d(i,u,l,h+.021,.026,2),d(i-h*.18,u,l,h*.32,u*.051,2),w%3===0&&(d(i,u,l,.015,.443,2),d(i,u+.44,l,.036,.034,3))});let A=-31.59;d(0,.915,A,15,.175,4),d(0,1.078,A+.01,15,.022,4),d(0,1.618,A,15,.008,4);for(let i=-2;i<=2;i++){let l=i*2.88+.86;d(l,0,A,.132,.915,4),d(l,.77,A+.002,.35,.14,4),d(l,1.084,A+.02,.026,.66,4),d(l,1.646,A+.02,.285,.024,4),d(l-.102,1.617,A+.02,.021,.038,4)}for(let i=0;i<7;i++){let l=-.98-1.96*i;d(l,1.134,A-.035,1.935,.323,5),d(l,1.09,A-.049,1.948,.049,6),d(l,1.452,A-.05,1.83,.029,6);for(let h of[-1,1])d(l+h*.46,1.48,A-.05,.42,.038,6);(i===0||i===6)&&d(l+(i===0?.944:-.944),1.235,A-.02,.044,.036,i===0?7:8)}d(0,0,-46,78,52,0);let v=f.finish();return v.renderOrder=1,v}function Sa(t,e,a,o){if(!(e instanceof ArrayBuffer)||e.byteLength<84)return!1;let s=new DataView(e);if(s.getUint32(0)!==1431784241)return!1;let r=[],f=4,d=0,m=10;for(let n=0;n<20;n++){if(f+4>e.byteLength)return!1;let p=s.getInt16(f,!0)/960,c=s.getUint16(f+2,!0);if(p>=m||p<-31||!c||c>512)return!1;m=p,r.push({z:p,size:c,start:d*6}),f+=4+c*28,d+=c}if(f!==e.byteLength)return!1;let A=new le,v=new Float32Array(d*12),i=new Uint8Array(d*16),l=new Uint8Array(d*8),h=new Uint16Array(d*6);f=4;let u=0;for(let n of r){f+=4;for(let p=0;p<n.size;p++,u++,f+=28){if(s.getUint8(f+3)>10)return!1;let c=u*4;h.set([c,c+1,c+2,c,c+2,c+3],u*6),l.set([0,0,1,0,1,1,0,1],u*8);for(let y=0;y<4;y++){let b=(c+y)*3,B=f+4+y*6;v[b]=s.getInt16(B,!0)/8e3,v[b+1]=s.getInt16(B+2,!0)/4e3,v[b+2]=s.getInt16(B+4,!0)/960;for(let k=0;k<4;k++)i[(c+y)*4+k]=s.getUint8(f+k)}}}A.setAttribute("position",new Y(v,3)),A.setAttribute("uv",new Y(l,2)),A.setAttribute("finish",new Y(i,4)),A.setIndex(new Y(h,1)),A.computeVertexNormals();let w=new Z({uniforms:a,side:ye,vertexShader:`
      attribute vec4 finish;
      varying vec3 p,N;
      varying vec4 pigment;
      varying vec2 st;
      void main(){
        p=position; N=normal; st=uv; pigment=vec4(finish.rgb/255.,finish.w);
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:o+Ge+`
      uniform sampler2D sumi;
      varying vec3 p,N;
      varying vec4 pigment;
      varying vec2 st;
      // Fall back to the mean on subpixel fins and wire guards.
      float grooves(float phase, float span){
        return cos(phase)*(1.-smoothstep(.86,3.16,span));
      }
      void main(){
        vec3 v=normalize(cameraPosition-p), n=normalize(N);
        if(dot(n,v)<0.) n=-n;
        vec3 r=reflect(-v,n);
        float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
        vec2 s=vec2(p.z+p.x,p.y);
        vec2 grad=fwidth(s);
        vec4 worn=texture2D(sumi,s*vec2(.58,.225));
        float type=floor(pigment.w+.5);
        float hot=max(0.,cos(1.632*p.z-1.74));
        float sparkle=exp(-8.*abs(r.y+.38));
        vec3 sun=vec3(.136,.238,.34)+vec3(.445,.117,.032)*dawn;
        vec3 lit=sun*(.39+.59*visibility(p+n*.025));
        lit*=.81+.34*n.y+.16*n.z;
        lit+=vec3(.97,.25,.079)*(.38+.57*hot)*(.88-.33*n.y-.21*n.z)*exp(-1.58*max(0.,p.y-3.2));
        vec3 tint=pigment.rgb*pigment.rgb;
        vec3 color=tint*lit*(.69+.39*worn.r+.2*worn.b);
        color+=indirect(p,n)*pigment.rgb*.64;
        if(type==6. || type>=9.){
          vec2 uv=st + vec2(v.z*.033,.032*v.y);
          float lens=1.-dot(uv-.5,uv-.5)*1.73;
          float blur=.53+.47*max(0.,lens);
          float curtain=grooves(49.*s.x+sin(s.y*2.5)*.63,49.*grad.x);
          if(type==6.){
            float mullion=grooves(st.y*50.265,fwidth(st.y)*50.265);
            float fine=grooves(st.x*100.53,fwidth(st.x)*100.53);
            blur*=.91-.37*smoothstep(.48,.98,max(mullion,fine));
          }else if(type==10.){
            // A short walk past the curtain, once every ~19s. Offset each
            // household by its bay rather than moving all windows in unison.
            float phase=travel*.218+(p.x<0.?.05:.58)+(p.z< -9.?.27:0.);
            vec2 q=uv-vec2(fract(phase)*8.-.64,.719+.014*sin(phase*178.));
            float head=length(q*vec2(1.43,1.));
            float shoulders=length(vec2(q.x*1.52,max(0.,q.y+.32)));
            float shadow=min(head-.105,shoulders-.224);
            blur*=(.78+.125*curtain)*(.21+.79*smoothstep(-.052,.098,shadow));
          }else{
            blur*=.64+.13*curtain;
          }
          color+=tint*blur*(type==9.?.47:.74)*(1.-.65*dawn)*(.72+.4*worn.b);
        }else if(type==8.){
          vec2 g=st-.5;
          float radius=length(g);
          float lines=grooves(radius*119.,fwidth(radius)*119.);
          float mesh=grooves(g.x*147.,fwidth(g.x)*147.);
          float fanBlade=smoothstep(.24,.78,sin(3.*atan(g.y,g.x+.00001)+radius*3.8+travel*18.));
          color*=mix(.23+.082*fanBlade+.12*lines+.085*mesh,1.,smoothstep(.45,.48,radius));
          color+=vec3(.06,.042,.029)*(1.-smoothstep(.065,.081,radius));
        }else if(type==2.){
          vec2 stripes=cos(80.*s)*(1.-smoothstep(vec2(.8),vec2(3.),80.*grad));
          color*=.87+.24*worn.r-.41*smoothstep(.32,.99,max(stripes.x,stripes.y));
        }else if(type==0. || type==1. || type==7.){
          float vertical=type==7.?s.y:s.x;
          float edge=type==7.?grad.y:grad.x;
          float freq=type==0.?35.:type==7.?93.:71.;
          float amount=grooves(vertical*freq,edge*freq);
          color*=.84+.32*worn.a+.28*amount;
          color+=.037*vec3(.78,.93,1.)*max(0.,amount)*rim;
        }
        if(type==0.)color=carvedPine(color,p,n,v,abs(n.y)<.43,.78);
        if(type==3. || type==1. || type==5.)
          color+=vec3(.067,.153,.198)*rim*(.29+sparkle)+vec3(.31,.109,.071)*sparkle*hot;
        gl_FragColor=vec4(mist(color,p),1.);
        #include <colorspace_fragment>
      }`}),x=new $(A,w);x.layers.enable(2);let g=$e(A);return x.onBeforeRender=(n,p,c)=>{let y=c.position.z,b=c.isOrthographicCamera?0:r.find(k=>k.z<y+5)?.start??h.length,B=c.isOrthographicCamera?h.length:r.find(k=>k.z<y-25)?.start??h.length;g(c,b,B)},t.add(x),!0}function ms(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");["\u751F\u30D3\u30FC\u30EB","\u3064\u304F\u306D","\u306D\u304E\u307E","\u7802\u809D","\u624B\u7FBD\u5148","\u713C\u9CE5","\u3082\u3082","\u76AE","\u55B6\u696D\u4E2D","\u5473\u7389","\u5869\u305D\u3070","\u713C\u9903\u5B50","\u304A","\u3067","\u3093","\u73C8\u7432"].forEach((s,r)=>{e.save(),e.translate(r%8*128,r<8?0:256);let f=r>=12&&r<15,d=r===8||r===15;e.fillStyle=f?"#1d3540":d?"#fff7d7":"#f8e9ca",e.fillRect(0,0,128,256);let m=f?"#fff2cf":r===0||r===5||r===8?"#a3220b":"#221509";e.fillStyle=e.strokeStyle=m,f?(e.fillRect(0,22,128,3),e.fillRect(0,229,128,3),e.fillRect(0,235,128,2)):(e.lineWidth=2,e.strokeRect(8,8,112,240),e.strokeStyle="#b23915",e.lineWidth=4,e.strokeRect(77,205,24,23),e.beginPath(),e.moveTo(79,215),e.lineTo(100,215),e.moveTo(89,206),e.lineTo(89,223),e.stroke());let A=Math.min(97,170/s.length);e.font="bold "+(f?94:Math.min(73,A))+"px 'Yu Mincho','Hiragino Mincho ProN',serif",e.textBaseline="middle",e.textAlign="center",[...s].forEach((v,i)=>{let l=(f?125:116)+(i-(s.length-1)*.5)*A;v==="\u30FC"?e.fillRect(61,l-15,6,34):e.fillText(v,64,l,94)}),e.restore()});let o=new ce(t);return o.colorSpace=pe,o.anisotropy=2,o}function Fa(t,e,a,o){if(!(e instanceof ArrayBuffer)||e.byteLength<12)return!1;let s=new DataView(e),r=s.getUint32(4,!0),f=s.getUint32(8,!0),d=12+r*12;if(s.getUint32(0,!0)!==826428238||!r||r>65535||!f||f>16384||e.byteLength!==d+f*6)return!1;let m=new Uint16Array(e,d);for(let n of m)if(n>=r)return!1;let A=new Float32Array(r*3),v=new Uint8Array(r*4),i=new Uint8Array(r*2);for(let n=0,p=12;n<r;n++,p+=12){A[3*n]=s.getInt16(p,!0)/8e3,A[3*n+1]=s.getInt16(p+2,!0)/8e3,A[3*n+2]=s.getInt16(p+4,!0)/1e3;for(let c=0;c<4;c++)v[4*n+c]=s.getUint8(p+6+c);i[2*n]=s.getUint8(p+10),i[2*n+1]=s.getUint8(p+11)}let l=new le;l.setAttribute("position",new Y(A,3)),l.setAttribute("finish",new Y(v,4)),l.setAttribute("uv",new Y(i,2,!0)),l.setIndex(new Y(m,1));let h=new Z({uniforms:{...a,slips:{value:ms()}},side:ye,vertexShader:`
      uniform float travel;
      attribute vec4 finish;
      varying vec3 p,base;
      varying vec2 sheet;
      varying float kind;
      void main(){
        p=position;
        base=finish.rgb*(1./255.);
        base*=base;
        kind=finish.w;
        float tile=kind-8.;
        sheet=(vec2(mod(tile,8.),1.-floor(tile/8.))+mix(vec2(.042,.018),vec2(.958,.982),uv))/vec2(8.,2.);
        // The bottom hem and three loose noren panels lift in the same gust.
        bool split=kind>=20. && kind<=22.;
        if(kind==3. || split){
          float gust=.52+.34*sin(4.1*travel+.49*p.z)+.14*cos(7.6*travel);
          float weight=1.-uv.y;
          float wave=sin(17.1*travel+3.3*p.z+.8*sin(9.*travel+p.z));
          p.x+=sign(p.x)*(.008+.022*wave)*gust*weight;
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:o+Ge+`
      varying vec3 p,base;
      varying vec2 sheet;
      varying float kind;
      uniform sampler2D sumi,slips;
      void main(){
        vec3 n=normalize(cross(dFdx(p),dFdy(p)));
        vec3 v=normalize(cameraPosition-p);
        vec2 st=vec2(p.z+.83*p.x,p.y);
        // Sumi's long-grain layer runs along U. Turn it up the stiles
        // and along the rails. Use the same sample's roughness for the
        // wet zone, tapering up from the exposed ends of the cedar.
        float rail=min(min(abs(p.y-.361),abs(p.y-1.027)),abs(p.y-2.171));
        bool upright=kind==0. && abs(p.x)>2.5 && rail>.033 && p.y<2.155;
        vec2 grainUV=upright?st.yx*vec2(.59,2.23):st*vec2(.69,1.99);
        vec4 patina=texture2D(sumi,kind==0.?grainUV:st*vec2(1.7,.63));
        vec3 printInk=texture2D(slips,sheet).rgb;
        vec3 reflection=reflect(-v,n);
        float sky=visibility(p+n*.02);
        vec3 pigment=base;
        float edge=pow(1.-clamp(dot(n,v),.0,1.),3.);
        vec3 glow=vec3(0.);
        if(kind>7.5){
          pigment=printInk;
          if(abs(kind-16.)<.5 || kind>22.5) glow=vec3(1.56,.77,.29)*pigment;
          else if(kind<19.5) glow=vec3(.26,.106,.03)*pigment;
          else pigment*=.8+.24*cos(51.*p.z);
        }else if(kind>4.5){
          glow=vec3(1.4,.82,.41)*pigment;
        }else if(kind>3.5){
          float reeds=cos(398.*p.y)*(1.-smoothstep(.005,.017,fwidth(p.y)));
          pigment*=.59+.32*reeds;
          glow=vec3(.33,.18,.04)*pigment;
        }else if(kind>1.5){
          float thread=cos(231.*st.x)*(1.-smoothstep(.01,.028,fwidth(st.x)));
          pigment*=.92+.106*thread;
          glow=pigment*vec3(.21,.19,.14);
        }else if(kind<.5){
          float wet=1.-smoothstep(.27,.84,p.y+.22*(patina.b-.41));
          pigment*=(.45+1.01*patina.a)*(1.-.34*wet);
          // Shop light on the exposed faces, cooler returns to the sides.
          float inset=smoothstep(2.51,2.71,abs(p.x));
          glow+=pigment*vec3(.61,.24,.068)*inset*abs(n.x)*(1.-.64*dawn);
        }else{
          // Dull green oxide breaks up brass on sheltered, rough facets.
          float oxide=smoothstep(.38,.82,patina.b)*max(0.,1.-n.y);
          pigment=mix(pigment,vec3(.115,.174,.139),.23*oxide);
        }
        float key=max(dot(n,normalize(vec3(-sign(p.x),1.3,.52))),.0);
        vec3 light=vec3(.096,.15,.205)+vec3(.57,.31,.117)*(.43+key)+
          vec3(.23,.46,.68)*(.09+sky)*key+vec3(.27,.14,.071)*dawn;
        vec3 c=glow+pigment*light+(.021+.63*pigment)*indirect(p,n);
        c*=.77+.28*patina.r+.13*patina.g;
        if(kind<.5 && abs(p.x)>2.51 && abs(p.x)<2.76){
          // The recessed sides receive less skylight, strongest at
          // the mortise. Thin highlights mark the exposed rail lips.
          float inset=smoothstep(2.53,2.705,abs(p.x));
          float joint=1.-smoothstep(.02,.122,rail);
          float lip=1.-smoothstep(.001,.009,abs(rail-.026));
          c*=1.-.49*inset-.17*joint*(1.-abs(n.y));
          c+=vec3(.076,.039,.019)*lip*(1.-inset);
        }
        float strip=exp(-21.*abs(reflection.y-.21));
        float sheen=(1.-smoothstep(.0,.46,abs(kind-1.)))*(1.-.74*patina.b);
        c+=vec3(.21,.46,.57)*edge*(.054+.21*sheen);
        c+=vec3(1.,.47,.11)*strip*(.019+.26*sheen);
        if(kind<.5)c=carvedPine(c,p,n,v,upright,sky);
        gl_FragColor=vec4(mist(c,p),1.);
        #include <colorspace_fragment>
      }`}),u=new $(l,h);u.layers.enable(2);let w=0,x=Array.from({length:40},(n,p)=>{for(;w<m.length&&A[m[w]*3+2]+A[m[w+1]*3+2]+A[m[w+2]*3+2]>3*(8-p);)w+=3;return w}),g=$e(l);return u.onBeforeRender=(n,p,c)=>{let y=c.isOrthographicCamera?0:x[Math.max(0,Math.min(39,Math.floor(3-c.position.z)))],b=c.isOrthographicCamera?m.length:x[Math.min(39,Math.ceil(33-c.position.z))];g(c,y,b)},t.add(u),!0}function Ua(t,e,a,o){if(!(e instanceof ArrayBuffer)||e.byteLength<8)return!1;let s=new DataView(e),r=s.getUint16(4,!0),f=s.getUint16(6,!0);if(s.getUint32(0)!==1128354865||!r||!f||e.byteLength!==8+14*r+6*f)return!1;let d=new le,m=new Float32Array(r*3),A=new Int8Array(r*3),v=new Uint8Array(r*4),i=new Uint8Array(r);for(let w=0,x=8;w<r;w++,x+=14){for(let g=0;g<3;g++)m[3*w+g]=s.getInt16(x+g*2,!0)/6e4,A[3*w+g]=s.getInt8(x+6+g);i[w]=s.getUint8(x+9);for(let g=0;g<4;g++)v[4*w+g]=s.getUint8(x+10+g)}let l=new Uint16Array(e,8+14*r);if(l.some(w=>w>=r))return!1;d.setIndex(new Y(l,1)),d.setAttribute("position",new Y(m,3)),d.setAttribute("normal",new Y(A,3,!0)),d.setAttribute("zone",new Y(i,1)),d.setAttribute("tint",new Y(v,4,!0));let h=new Z({uniforms:a,side:ye,vertexShader:`
    uniform float travel,pet;
    attribute float zone;
    attribute vec4 tint;
    varying vec3 p,N,q;
    varying float vZone;
    varying vec4 fur;
    mat2 turn(float a){
      float c=cos(a),s=sin(a);
      return mat2(c,s,-s,c);
    }
    float pulse(float x,float a,float b,float c,float d){
      return smoothstep(a,b,x)*(1.-smoothstep(c,d,x));
    }
    void main(){
      vec3 v=position,n=normal;
      vZone=zone;fur=tint;q=v;
      float t=travel/.24;
      float phase=mod(t,10.73);
      float look=pulse(phase,2.4,3.23,5.31,6.16);
      float flick=pulse(phase,2.15,2.28,2.31,2.6);
      float nuzzle=pulse(pet,0.,.32,.88,1.48);
      look=mix(look,1.,nuzzle);
      flick=max(flick,pulse(pet,.044,.17,.246,.44));
      float breath=sin(t*2.52+.19*sin(.82*t));
      if(zone==1.){
        float chest=smoothstep(.1,.25,v.y);
        v.x*=1.+chest*.021*breath;
        v.y+=chest*.0028*breath;
      }else if(zone>=2.&&zone<=4.){
        if(zone==3.) v.x+=sign(v.x)*max(0.,v.y-.343)*.37*(v.x<0.?flick:pulse(phase,5.2,5.29,5.32,5.55));
        if(zone==4.) v.y=mix(v.y,.32,.97*max(pulse(mod(t,4.82),1.13,1.23,1.28,1.52),pulse(pet,.23,.39,.76,.91)));
        mat2 yaw=turn(.65-.49*look+.043*sin(t*1.81));
        mat2 pitch=turn(.046-.21*nuzzle-.21*look+.049*sin(t*1.52));
        vec3 hinge=vec3(0.,.296,.06);
        v-=hinge;
        v.yz=pitch*v.yz;
        n.yz=pitch*n.yz;
        v.xz=yaw*v.xz;
        n.xz=yaw*n.xz;
        mat2 tilt=turn(nuzzle*.33);
        v.xy=tilt*v.xy;n.xy=tilt*n.xy;
        v+=hinge;
        v.y+=.018*nuzzle;
        v.y+=.0028*breath;
      }else if(zone==5.){
        float weight=smoothstep(.0,.194,-v.y);
        mat2 sway=turn(weight*(.15*sin(t*2.8-weight)+.74*nuzzle*sin(pet*5.-weight)+.36*pulse(phase,2.79,3.43,3.51,4.17)));
        v.xy=sway*(v.xy+vec2(.1,0.))-vec2(.1,0.);
        n.xy=sway*n.xy;
      }
      N=mat3(modelMatrix)*n;
      p=(modelMatrix*vec4(v,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:o+`
    varying vec3 p,N,q;
    varying float vZone;
    varying vec4 fur;
    void main(){
      float part=floor(vZone+.5);
      vec3 n=normalize(N),v=normalize(cameraPosition-p);
      if(dot(v,n)<0.)n=-n;
      float rim=pow(1.-clamp(dot(v,n),0.,1.),3.);
      vec3 color=fur.rgb*fur.rgb;
      float fiber=sin(630.*q.y+14.*sin(130.*q.z+q.x*680.));
      float ao=fur.a;
      if(part==0.){
        n=normalize(cross(dFdx(p),dFdy(p)));
        float slat=sin(q.y*505.+3.*sin(q.y*143.+q.x*13.));
        color*=.92+.084*slat+.04*fiber;
        vec2 s=q.xz/vec2(.136,.21);
        vec2 paw=(abs(q.xz)-vec2(.029,.109))/vec2(.029,.038);
        ao*=1.-.93*smoothstep(-.015,0.,q.y)*exp(-dot(paw,paw));
        ao*=1.-.94*smoothstep(-.015,0.,q.y)*exp(-dot(s,s));
        ao*=.36+.64*smoothstep(-.307,-.17,q.y);
      }else if(part==4.){
        color*=1.52;
      }else if(fur.g>.48 && fur.b<.4){
        float stripe=part==5.?q.y*107.+q.x*21.:q.y*130.+4.*sin(q.z*39.)+q.x*44.+1.25*cos(q.z*105.+19.*q.y);
        float bib=smoothstep(.073,.089,q.z+.02*sin(q.y*53.)-.54*abs(q.x));
        if(part==2.){
          stripe=abs(q.x)*388.+q.y*108.+4.*sin(q.y*69.);
          bib=smoothstep(.104,.122,q.z-max(.0,q.y-.316)*1.75-.52*abs(q.x));
        }
        if(part>2.)bib=0.;
        float edge=.63+fwidth(stripe)*.26;
        color=mix(color,vec3(.39,.21,.125),.29);
        color*=1.-.66*smoothstep(.51-edge,.51+edge,sin(stripe+.28*fiber));
        color=mix(color,vec3(.96,.84,.66),bib);
        color*=.98+.04*fiber;
      }
      vec3 key=normalize(vec3(.51,.61,.76));
      vec3 fill=indirect(p,n)+vec3(.066,.125,.18);
      vec3 c=color*(fill+vec3(1.07,.72,.49)*max(0.,dot(n,key)))*ao;
      c+=vec3(.144,.46,.63)*rim*(part==0.?.08:.59)*ao;
      gl_FragColor=vec4(mist(c,p),1.);
      #include <colorspace_fragment>
    }`}),u=new $(d,h);return u.position.set(-2.412,.458,.761),u.rotation.y=Math.PI/2,t.add(u),!0}function La(t){if(!(t instanceof ArrayBuffer)||t.byteLength<10)return null;let e=new DataView(t),a=e.getUint16(4,!0),o=3*e.getUint16(6,!0),s=3*e.getUint16(8,!0),r=10+a*16;if(e.getUint32(0)!==1213420081||!a||!s||s>=o||r+(o+s)*2!==t.byteLength)return null;let f=new Uint16Array(o+s);for(let i=0;i<f.length;i++)if(f[i]=e.getUint16(r+i*2,!0),f[i]>=a)return null;let d=new Float32Array(a*3),m=new Int8Array(a*3),A=new Uint8Array(a*3),v=new Uint16Array(a*2);for(let i=0,l=10;i<a;i++,l+=16){for(let h=0;h<3;h++)d[i*3+h]=e.getInt16(l+h*2,!0)/15e3,m[i*3+h]=e.getInt8(l+6+h),A[i*3+h]=e.getUint8(l+9+h);v[i*2]=e.getUint16(l+12,!0),v[i*2+1]=e.getUint16(l+14,!0)}return{xyz:d,normals:m,dye:A,uv:v,indices:f,near:o,far:s}}function qe(t,e,a){let o=Math.max(0,Math.min(1,(t-e)/(a-e)));return o*o*(3-2*o)}function tt(t,e){return qe(t,e-.076,e)*(1-qe(t,e+.019,e+.154))}function Ra(t,e,a){let o=(e+2.2)%8.57,s=qe(o,1.86,1.984)-qe(o,4.19,4.317),r=qe(o,5.73,5.848)-qe(o,6.45,6.56),f=a?tt(o,3.97)+tt(o,7.2)+.64*tt(o,7.49):tt(o,1.838)+tt(o,4.204)+.81*tt(o,7.656),d=qe(o,1.946,2.34)-qe(o,2.48,3.06);t.set(f,a?1.85-3.12*s+1.04*r:-.46+1.45*s-1.27*r,a?1.29-1.55*s:-1.45+1.41*s-.33*r,d+.33*s-.23*f)}var Lt=`
uniform vec4 attention;
vec3 eyeFrame(vec3 local,bool caller){
  vec2 p=local.xy*1000.;
  bool right=p.x>(caller?18.:-43.);
  vec2 centre=caller?(right?vec2(50.,1716.4):vec2(-14.2,1714.1)):
                     (right?vec2(-18.,1478.5):vec2(-69.,1474.1));
  vec2 q=p-centre;
  float side=right?1.:-1.;
  float slope=caller?(right?-.061:-.134):(right?.175:.095);
  float width=caller?(right?14.3:16.5):(right?14.2:10.8);
  q.x*=side;
  return vec3(q.x/width,q.y-slope*q.x,side);
}
`,Va=`
vec3 gazeDetail(vec3 lit,vec3 local,bool caller,vec3 N,vec3 V,vec3 key,float d){
  if(d>4.7||local.z<(caller?.041:.088)||
     abs(local.y-(caller?1.723:1.486))>.039)return lit;
  vec3 q=eyeFrame(local,caller);
  if(abs(q.x)>1.7)return lit;
  float aa=clamp(fwidth(q.y)+4.*fwidth(q.x),.21,4.);
  float resolve=1.-smoothstep(1.6,4.,aa);
  if(resolve<=0.)return lit;
  float arc=max(0.,1.-q.x*q.x);
  float blink=attention.x;
  float open=1.-blink;
  float base=(caller?-1.68:-1.84)*arc;
  float top=base+(caller?5.22:2.94+attention.z*.71)*open*arc*(1.-.18*q.x);
  float bottom=base-(caller?2.19:.96)*open*arc*(1.+.1*q.x);
  float u=q.y-top;
  float l=q.y-bottom;
  float mask=1.-smoothstep(.62,1.04,abs(q.x));
  vec3 result=lit;
  // A textured brow and a crease sit above the moving upper lid.
  float tail=q.x*.67;
  float arch=(caller?12.4:18.8)+1.74*(1.-tail*tail)+1.28*q.x;
  float band=(1.-smoothstep(1.04,1.58,abs(q.x)))*
      (1.-smoothstep(1.,caller?6.6:5.1,abs(q.y-arch)));
  float fibre=.5+.5*sin(53.*q.x-2.14*q.y+3.83*sin(17.*q.x));
  result*=1.-band*(.074+.113*fibre*(1.-smoothstep(.3,.93,aa)));
  float crease=abs(u-(caller?3.2:4.7)-.81*blink);
  result*=1.-.144*mask*(1.-smoothstep(.17,1.57+aa,crease));
  // A closure covers the baked iris with warm skin. Keep the original
  // wrinkles, tears and colour variations outside the narrow aperture.
  float cover=(1.-smoothstep(4.1,7.3,abs(q.y)))*mask;
  vec3 flesh=caller?vec3(.31,.122,.071):vec3(.399,.194,.125);
  vec3 lid=flesh*(.48+.45*max(0.,dot(N,key)))+.23*lit;
  result=mix(result,lid,cover*(.49+.41*blink));
  float aperture=1.-smoothstep(-.49*aa,.53*aa,max(u,-l));
  aperture*=smoothstep(0.,.46,open)*mask;
  vec2 r=vec2(q.x*15.*q.z-attention.y,q.y-attention.z);
  float radius=length(r);
  float iris=1.-smoothstep(4.9-aa*.52,5.8+aa*.49,radius);
  float pigment=smoothstep(2.12-aa*.36,3.03+aa*.4,radius)*
       (1.-smoothstep(4.05,5.34,radius));
  vec3 sclera=mix(vec3(.117,.049,.041),vec3(.254,.19,.157),smoothstep(-.94,-.48,q.x));
  vec3 eye=mix(sclera,vec3(.012,.006,.006)+pigment*(caller?
       vec3(.066,.049,.025):vec3(.046,.021,.009)),iris);
  eye*=(.4+.51*smoothstep(.0,4.1,-u))*(.62+.38*arc);
  vec2 glint=(r-vec2(-1.41+1.36*V.x,1.27+.31*V.y))*vec2(.8,1.18);
  eye+=vec3(.67,.57,.459)*exp(-dot(glint,glint)/(.564+.52*aa*aa))/(1.+aa*aa);
  result=mix(result,eye,aperture);
  float lash=1.-smoothstep(.25,.92+aa*.41,abs(u));
  result*=1.-lash*.61*mask;
  result+=mask*open*vec3(.034,.022,.018)*(1.-smoothstep(.08,.67+aa*.5,abs(l+.25)));
  return mix(lit,result,resolve);
}
`;var gs=[["message",1.82,-1.65,-.77],["call",-1.58,-12.62,.91]],us=`
attribute vec3 dye;
varying vec3 p, norm, pigment, local;
varying vec2 st;
uniform float travel;
uniform bool caller;
${Lt}
mat2 rotate2(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}
void main(){
  vec3 v=position,n=normal;
  local=position;
  pigment=dye;
  st=uv;
  float t=travel*4.166667;
  float h=v.y;
  float high=smoothstep(.75,1.48,h);
  float phase=sin(1.59*t+.2*sin(.83*t));
  float shift=sin(.69*t+.52*sin(.5*t));
  float tick=mod(t+2.2,8.57);
  float check=smoothstep(2.,2.9,tick)-smoothstep(4.34,5.48,tick);
  float voice=smoothstep(.08,.21,tick)*(1.-smoothstep(3.,4.1,tick));
  float nod=voice*(.017*sin(t*5.95)+.012*sin(t*8.2+.29));
  float neck=caller?smoothstep(1.33,1.595,h):smoothstep(1.344,1.462,h);
  // The eyes acquire a target before the neck settles. Counter the turn
  // on the reading scan so she clears the phone to glance up the lane.
  mat2 tilt=rotate2(neck*(caller?nod+.015*shift:-.184*check+.014*phase));
  mat2 turn=rotate2(neck*(caller?.086*shift+.022*check:-.152*check));
  if(v.z>(caller?.041:.088)&&abs(h-(caller?1.723:1.486))<.039){
    vec3 q=eyeFrame(local,caller);
    float temple=max(0.,1.-q.x*q.x*.48);
    float forehead=max(0.,1.-abs(q.y-14.)*.052)*temple;
    v.y+=.0025*attention.w*forehead*(1.+.16*q.z);
    v.y-=.00144*attention.x*temple*max(0.,1.-abs(q.y-4.)*.08);
  }
  v.y-=caller?1.535:1.406;
  v.yz=tilt*v.yz;n.yz=tilt*n.yz;
  v.y+=caller?1.535:1.406;
  v.xz=turn*v.xz;n.xz=turn*n.xz;
  float torso=smoothstep(.16,1.14,h);
  v.x+=torso*.017*shift;
  v.z+=high*(.0045*phase+.008*sin(t*.88));
  v.y+=high*.0035*phase;
  p=(modelMatrix*vec4(v,1.)).xyz;
  norm=mat3(modelMatrix)*n;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,ws=`
varying vec3 p,norm,pigment,local;
varying vec2 st;
uniform bool caller, textured;
uniform sampler2D cloth;
${Lt}
${Va}
void main(){
  vec3 N=normalize(norm), V=normalize(cameraPosition-p);
  float d=distance(cameraPosition,p);
  if(d>10.){
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    if(smoothstep(10.,13.,d)>grain)discard;
  }
  vec3 fabric=pigment*pigment;
  if(textured&&st.x>0.)fabric=texture2D(cloth,st).rgb;
  vec3 lantern=caller?vec3(-1.87,2.48,-11.32):vec3(1.94,2.36,.21);
  vec3 key=normalize(lantern-p);
  vec3 window=normalize(caller?vec3(.73,.14,-.42):vec3(-.88,.26,-.23));
  vec3 copper=vec3(1.55,.686,.274), sea=vec3(.138,.571,.72);
  float f=1.-clamp(dot(N,V),0.,1.);
  float l=max(0.,dot(N,key));
  float edge=max(0.,dot(N,window));
  vec3 fill=indirect(p,N);
  vec3 light=vec3(.093,.115,.135)+1.35*fill+sea*.8*edge+copper*(.105+.89*l);
  float skin=smoothstep(.012,.088,fabric.r-fabric.b)*smoothstep(.18,.49,fabric.r);
  vec3 lit=fabric*light;
  lit+=copper*pow(max(0.,dot(N,normalize(V+key))),24.)*(.018+.032*skin)*l;
  lit+=sea*(.032+.144*edge)*f*f;
  // Separate the phone hand from the face using the two scan heights.
  // Light filtered through the brim weakens smoothly above the eyes.
  float eyeLine=caller?1.715:1.476;
  float head=skin*smoothstep(eyeLine-.139,eyeLine-.071,local.y);
  float brim=caller?0.:smoothstep(eyeLine-.06,eyeLine+.066,local.y);
  vec3 surface=vec3(.047,.009,.004)*(1.-l);
  lit+=skin*surface;
  vec3 penumbra=clamp((dot(N,key)+vec3(.39,.21,.14))/vec3(1.39,1.21,1.14),0.,1.);
  vec3 tissue=fabric*(copper*(penumbra*(.824-.433*brim)-.89*l)
              +vec3(.046,.033,.024)+edge*vec3(.106,-.034,-.042));
  lit+=head*(tissue-.55*surface);
  // Cool bounce at the jaw and a woolly rim on the coat. Limit the
  // lantern on warm cheeks so the scan retains its colour variation.
  float upper=smoothstep(eyeLine-.29,eyeLine-.08,local.y);
  float grazing=f*f*(.28+.72*edge);
  float softKey=max(0.,dot(N,normalize(V+key)));
  float broad=softKey*softKey;
  broad*=broad; broad*=broad; broad*=broad;
  float wool=1.-skin*upper;
  vec3 nap=mix(vec3(.17,.34,.46),vec3(.68,.43,.21),l);
  lit+=wool*(grazing*.12+.023*broad)*nap;
  lit*=1.-head*(.19+.06*brim);
  lit+=head*(.046*grazing*sea+.019*broad*vec3(1.,.82,.67));
  lit+=head*.047*fabric*vec3(.23,.32,.51);
  vec3 hot=max(vec3(.0),lit-.576);
  lit-=head*hot*hot/(.406+hot);
  lit=gazeDetail(lit,local,caller,N,V,key,d);
  if(!caller){
    // The cool screen lights fingers, scarf and the chin under the brim.
    vec3 q=local-vec3(-.101,1.211,.299);
    float glow=.91+.09*sin(travel*7.);
    lit+=glow*vec3(.235,.567,.932)*(.07+fabric)*max(.12,-N.y)/(1.+dot(q,q)*39.);
  }
  lit*=.39+.61*smoothstep(.00,.175,p.y);
  gl_FragColor=vec4(mist(lit,p),1.);
  #include <colorspace_fragment>
}`;function Ha(t,e,a,o){let s=new Oe;function r(d){let[m,A,v,i]=gs[d],l=o.dataset;l[m]="loading",we(m).then(h=>{let u=La(h);if(!u){l[m]="base";return}let w=wt(u),x=new le;x.setAttribute("position",new Y(w.xyz,3)),x.setAttribute("normal",new Y(w.normals,3,!0)),x.setAttribute("dye",new Y(w.dye,3,!0)),x.setAttribute("uv",new Y(w.uv,2,!0)),x.setIndex(new Y(w.indices,1)),x.computeBoundingSphere(),x.boundingSphere.radius+=.12;let g=new Z({uniforms:{...e,caller:{value:!!d},attention:{value:new ze},textured:{value:!1},cloth:{value:null}},vertexShader:us,fragmentShader:a+ws}),n=new $(x,g);n.name=m,n.layers.enable(1),x.computeBoundingBox();let p=x.boundingBox.clone(),c=new dt,y=new Me;n.position.set(A,.002,v),n.rotation.y=i,n.onBeforeRender=(b,B,k)=>{let O=k.position.distanceToSquared(n.position),T=k.layers.mask===2;p.copy(x.boundingBox).applyMatrix4(n.matrixWorld).expandByScalar(.087),c.setFromProjectionMatrix(y.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse));let I=O<196&&(!T||O<36)&&c.intersectsBox(p),V=T||O>7.6*7.6;I&&Ra(g.uniforms.attention.value,e.travel.value/.24,!!d);let z=w.close&&!T&&O<3.7*3.7;x.setDrawRange(z?w.near+w.far:V?w.near:0,I?z?w.close:V?w.far:w.near:0)},t.add(n),e.bystanders.value.setComponent(d,1),l[m]="tinted",s.load("assets/bh/"+m+".webp",b=>{b.colorSpace=pe,g.uniforms.cloth.value=b,g.uniforms.textured.value=!0,l[m]="ready"},void 0,()=>{l[m]="tinted"})}).catch(()=>{l[m]="base"})}r(0);let f=!1;return()=>{f||(f=!0,r(1))}}function Bt(t){let e=[],a=[],o=[],s=[],r=[],f=[];function d(i,l,h,u,w,x=0,g=[0,0,1,1]){let n=e.length/3,[p,c,y,b]=g,B=new R(...i),k=new R(...l).sub(B).cross(new R(...u).sub(B)).normalize();e.push(...i,...l,...h,...u);let O=new je(w);for(let T=0;T<4;T++)o.push(O.r,O.g,O.b),r.push(x),s.push(k.x,k.y,k.z);a.push(p,c,y,c,y,b,p,b),f.push(n,n+1,n+2,n,n+2,n+3)}function m(i,l,h,u,w,x,g,n=0){let p=i-u*.5,c=p+u,y=l-w*.5,b=y+w,B=h+x*.5,k=B-x;d([p,y,B],[c,y,B],[c,b,B],[p,b,B],g,n),d([c,y,k],[p,y,k],[p,b,k],[c,b,k],g,n),d([p,y,k],[p,y,B],[p,b,B],[p,b,k],g,n),d([c,y,B],[c,y,k],[c,b,k],[c,b,B],g,n),d([p,b,B],[c,b,B],[c,b,k],[p,b,k],g,n),d([p,y,k],[c,y,k],[c,y,B],[p,y,B],g,n)}function A(i,l,h,u,w=6,x=0){let g=new R(...i),n=new R(...l),p=n.clone().sub(g).normalize(),c=new R(Math.abs(p.y)>.9?1:0,Math.abs(p.y)>.9?0:1,0).cross(p).normalize().multiplyScalar(h),y=p.clone().cross(c),b=(B,k)=>B.clone().addScaledVector(c,Math.cos(2*Math.PI*k/w)).addScaledVector(y,Math.sin(2*Math.PI*k/w)).toArray();for(let B=0;B<w;B++)d(b(g,B),b(g,B+1),b(n,B+1),b(n,B),u,x)}function v(i=!1){let l=new le;for(let[u,w,x]of[["position",e,3],["normal",s,3],["color",o,3],["kind",r,1],["uv",a,2]])l.setAttribute(u,new Ke(w,x));l.setIndex(f),l.computeBoundingSphere();let h=new $(l,t);if(i){let u=Array.from({length:46},()=>[]);for(let n=0;n<f.length;n+=6){let p=f[n]*3,c=(e[p+2]+e[p+5]+e[p+8]+e[p+11])*.25,y=Math.min(45,Math.max(0,Math.floor(11-c)));for(let b=n;b<n+6;b++)u[y].push(f[b])}let w=0,x=u.map(n=>{let p=w;return l.index.array.set(n,w),w+=n.length,p});x.push(w);let g=$e(l);h.onBeforeRender=(n,p,c)=>{let y=c.position.z,b=c.isOrthographicCamera?0:x[Math.max(0,Math.min(46,Math.floor(5-y)))],B=c.isOrthographicCamera?w:x[Math.min(46,Math.ceil(31-y))];g(c,b,B)}}return h}return{box:m,rod:A,face:d,finish:v}}function xs(){let t=document.createElement("canvas");t.width=2048,t.height=512;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",["\u5C45\u9152\u5C4B","\u3089\u30FC\u3081\u3093","\u713C\u9CE5","\u9152","\u98DF\u5802","\u55AB\u8336","\u6A2A\u4E01","\u4E32\u713C","\u82B1\u65E5\u548C","\u97F3\u76E4","\u6D0B\u9152","\u7D14\u55AB\u8336","\u304A\u3067\u3093","\u7ACB\u5451\u307F","\u5BFF\u53F8","\u5C0F\u6599\u7406"].forEach((s,r)=>{let f=r*128,d=["#ff2b29","#ffdeb0","#101013","#ffe8cb","#0d2028","#e6511e","#062534","#fb3620","#3f4e42","#131d3c","#231118","#4b332a","#203346","#fff2c3","#254452","#95352e"][r],m=["#ffecd3","#1c1112","#ff4040","#ea172c","#67ffff","#fff2bc","#ff7157","#220d08","#ffddcf","#ffcb88","#f94927","#fff4d2","#f8e3ac","#231912","#f8f8df","#ffe6c5"][r];if(e.fillStyle=d,e.fillRect(f,0,128,512),e.fillStyle=m,e.strokeStyle=m,e.lineWidth=r===2||r===4?3:2,r!==3&&r!==7&&e.strokeRect(f+8,12,112,488),r===8||r===9||r===10){if(e.lineWidth=3,e.beginPath(),e.arc(f+64,81,34,0,Math.PI*2),e.stroke(),r===8)for(let i=0;i<5;i++){let l=i*Math.PI*.4;e.beginPath(),e.arc(f+64+Math.sin(l)*13,81-Math.cos(l)*13,9,0,Math.PI*2),e.fill()}if(r===9)for(let i of[27,13,6])e.beginPath(),e.arc(f+64,81,i,0,Math.PI*2),e.stroke();r===10&&(e.font="bold 18px Georgia,serif",e.fillText("BAR",f+64,81))}(r===3||r===5)&&(e.beginPath(),e.arc(f+64,r===3?261:91,r===3?56:27,0,Math.PI*2),e.stroke(),r===5&&e.fillRect(f+51,84,26,14)),(r===2||r===4)&&(e.shadowColor=m,e.shadowBlur=8),e.font="bold 91px 'Yu Mincho','Hiragino Mincho ProN',serif";let A=r>=8&&r<=10,v=Math.min(138,(A?321:435)/s.length);if([...s].forEach((i,l)=>{let h=(A?296:261)+(l-(s.length-1)/2)*v;i==="\u30FC"?e.fillRect(f+60,h-31,8,66):e.fillText(i,f+64,h)}),e.shadowBlur=0,r===7||r===3)for(let i of[1,-1])e.fillRect(f+8,256+i*178,112,7),e.fillRect(f+8,256+i*191,112,2);else for(let i of[34,478])e.fillRect(f+47,i,34,4)});let o=new ce(t);return o.colorSpace=pe,o.anisotropy=2,o}var nt=[];for(let t=0;t<12;t++)for(let e of[-1,1]){if(e===1&&(t===4||t===5))continue;let a=2.31+.12*Math.cos(t),o=.35+.095*Math.sin(t*9.3+e);nt.push({i:t,side:e,x:e*1.98,y:a,z:8-t*2.7+e*.44,scale:o,hook:a+2.54*o})}function ys(t,e){let a=Bt(e),o=Bt(e),{box:s,face:r,rod:f}=a,d=[],m=6041635,A=4149588,v=2503478,i=16750416,l=4848381,h=(g,n,p,c)=>{let y=g;for(let b=1;b<=10;b++){let B=b*.1,k=g.map((O,T)=>O+(n[T]-O)*B-(T===1?4*p*B*(1-B):0));o.rod(y,k,c,1380629,5,8),y=k}};for(let g of[-1,1]){let n=g;s(n*2.7,.07,-10,.85,.14,46,5656914),s(n*2.1375,.009,-10,.275,.018,46,1251356);for(let p of[2.002,2.127,2.262])s(n*p,.024,-10,.02,.016,46,8426388);for(let p=0;p<72;p++)if(o.box(n*2.7,.146,10-p*.6,.84,.013,.585,6575185),p%7===0)for(let c=0;c<14;c++)o.box(n*2.1375,.023,10.27-p*.6-c*.042,.25,.014,.016,10661289);else o.box(n*2.1375,.021,10-p*.6,.255,.014,.583,7368555);for(let p=0;p<11;p++){let c=8-p*3.85+(n>0?.68:0),y=n*(2.88+.09*Math.sin(p*37)),b=(n>0?[2,3,0,1,3,2,1,0,3,1,0]:[3,0,1,3,2,1,0,2,3,1,0])[p],B=6.2+Math.cos(p*25.8+n)*.7,k=n<0&&(p===4||p===7||p===9)||n>0&&(p===6||p===8);k&&Ut(a,o,n,c),n===1&&p===3&&Ut(a,o,n,-3.75),s(y+n*.84,B/2,c,1.66,B,3.83,p%2?4404010:2634552),s(y-n*.03,.25,c,.15,.25,3.8,2431513);let O=c-n*1.82,T=c+n*1.82,I=y-n*.018,V=n<0&&p===7?9:n>0&&p===8?10:0,z=b%2*.5,E=b<2?.5:0;r([I,.31,O],[I,.31,T],[I,2.77,T],[I,2.77,O],16777215,V||1,V?[0,0,1,1]:[z+.009,E+.012,z+.49,E+.49]);for(let Q of[-1,1])s(y-n*.07,1.66,c+Q*1.84,.22,3.3,.14,m),s(y-n*.12,1.5,c+Q*1.71,.085,2.72,.05,A);for(let Q of[.34,2.74,3.17,B-.18])s(y-n*.12,Q,c,.26,.12,3.84,m);if(V)for(let Q of[-1,1])s(y-n*.106,1.61,c+Q*1.41,.079,2.19,.032,7753781),s(y-n*.137,.69,c+Q*1.24,.18,.079,.954,6897961);if(b!==3){s(y-n*.11,1.01,c,.29,.085,3.52,m),s(y-n*.09,2.41,c,.13,.06,3.56,2692886);for(let Q of[-1,0,1])s(y-n*.072,1.7,c+Q*1.14,.085,2.06,.049,2299415);if(p<7)for(let Q=0;Q<18;Q++){let M=c-1.6+.183*Q;o.box(y-n*.145,.66,M,.085,.6,.07,3742227),b===1&&(Q<3||Q>14)&&o.box(y-n*.16,1.67,M,.11,1.34,.04,2626061)}}for(let Q=0;Q<3;Q++)s(y-n*(.18+Q*.242),3.12-.104*Q,c,.32,.115,3.85,v);if(f([y-n*.8,2.86,c-1.92],[y-n*.8,2.86,c+1.92],.056,A),p<8){for(let Q=0;Q<21;Q++)o.rod([y,3.25,c-1.84+Q*.183],[y-n*.83,2.9,c-1.84+Q*.183],.042,3491145,5);for(let Q of[-1,1])o.rod([y-n*.1,2.33,c+1.63*Q],[y-n*.63,2.93,c+1.63*Q],.048,m,5)}s(y-n*.35,2.79,c,.065,.044,2.96,p%4===0?l:i,3),s(y-n*.028,4.35,c,.05,1.64,2.9,857372);for(let Q=0;Q<5;Q++)s(y-n*.062,4.31,c-1.15+.57*Q,.051,1.26,.5,(p+Q*2+n)%7===0?16422492:1521220,(p+Q*2+n)%7===0?3:0);for(let Q=0;Q<3;Q++)s(y-n*.17,3.65+.19*Q,c,.1,.041,3.3,A);if(f([y-n*.21,.19,c-1.53],[y-n*.21,B,c-1.53],.069,A),p<8||k){let Q=n===1&&p===3?2.44:n*(1.85+.22*Math.sin(7*p)),M=n===1&&p===3||n===-1&&p===1?3.72:2.99+.47*Math.sin(12*p+n),D=c-1.12,S=(n<0?[0,3,4,13,1,7,2,8,15,11]:[3,2,12,10,14,0,5,12,9])[p];d.push([Q,M,D+.19,2.1,3.4,[16728354,16759648,16721176,16745760,1110015,16733713,16728864,16724232,16748402,8165375,16725025,16756054,14840626,16760406,6741247,16730147][S]]);let P=[.252,.264,.211,.324,.232,.288,.292,.208,.232,.27,.22,.24,.215,.205,.21,.235][S],N=[.79,.88,.733,.578,.782,.761,.856,.644,.87,.75,.74,.78,.686,.716,.63,.82][S];s(Q,M,D,P*2+.045,N*2+.061,.19,v);for(let F of[-1,1])o.box(Q,M+F*(N+.018),D,P*2+.06,.027,.225,4345941),o.box(Q+F*(P+.009),M,D+.095,.019,N*2,.025,7488821);r([Q-P,M-N,D+.097],[Q+P,M-N,D+.097],[Q+P,M+N,D+.097],[Q-P,M+N,D+.097],16777215,2,[(S+.025)/16,.01,(S+.975)/16,.99]);for(let F of[-N*.73,N*.73])s(n*2.36,M+F,D,1.1,.05,.06,A);if(p%2===0&&p<8){o.box(y-n*.32,3.76,c+.67,.54,.72,1.12,11183257),o.box(y-n*.6,3.76,c+.6,.025,.56,.81,v);for(let F=0;F<9;F++)o.box(y-n*.62,3.518+F*.06,c+.61,.03,.021,.84,9798775)}if(o.box(y-n*.23,1.58,c+1.53,.24,.41,.32,7499873),(p+n)%3===0&&!k)for(let F=0;F<(n>0?2:3);F++){let G=.32+F*.352,q=n*2.29;o.box(q,G,c+.91,.52,.33,.68,5775384);for(let oe of[-.34,.34]){for(let X=0;X<5;X++)o.box(q-.22+X*.109,G,c+.91+oe,.032,.31,.032,11025446);for(let X of[-.15,.011,.15])o.box(q,G+X,c+.91+oe,.56,.044,.035,11547167)}}else if(p%2===0){let F=n*2.28,G=k?c+1.49:c-.324,q=S;s(F,.6,G-.18,.34,.89,.34,m),r([F-.135,.25,G],[F+.135,.25,G],[F+.135,.94,G],[F-.135,.94,G],16777215,2,[(q+.02)/16,.01,(q+.98)/16,.99]),p!==2&&d.push([F,.57,G+.05,1.3,1.38,16736530])}if(p>0&&(p+n)%3!==0&&(p+n)%4!==2){let F=n*2.38,G=c+(p%2===0?-1.31:1.18);o.rod([F,.145,G],[F,.463,G],.16,7684136,9),o.rod([F,.409,G],[F,.45,G],.178,10575928,9);for(let q=0;q<10;q++){let oe=[F+.27*Math.cos(4*q),.94+.41*Math.sin(23*q),G+.38*Math.sin(4*q)];o.rod([F,.38,G],oe,.012,3693351,3);for(let X=1;X<=5;X++){let ae=17*X+4*q,L=oe[0],j=oe[1]-.064*X,K=oe[2],te=.226*Math.cos(ae),ge=.21*Math.sin(ae),he=[L,j,K],Ye=[L+te,j-.115-.043*Math.cos(q),K+ge],Le=[L+te*.5-ge*.084,j+.012*Math.sin(q+X),K+ge*.5+te*.084],C=[L+te*.5+ge*.084,j+.012*Math.sin(q+X),K+ge*.5-te*.084];o.face(he,Le,Ye,C,6526532,4),o.face(he,C,Ye,Le,5075254,4)}}}}}for(let{side:p,x:c,hook:y,z:b}of nt)p===n&&(o.rod([c,y,b],[n*2.86,y,b],.021,A,5,8),o.rod([c,y-.054,b],[c,y+.021,b],.029,10121279,6));for(let p=0;p<5;p++){let c=5.7-p*7.7+n*1.1+(n<0&&p>=3?1.87:0);f([n*2.04,0,c],[n*2.04,7.36,c],.086,A,9);for(let y of[.44,.7,.96])o.rod([n*2.04,y,c],[n*2.04,y+.112,c],.089,16761401,10);for(let y of[3.91,5.25,6.8])s(n*2.04,y,c,1.24,.061,.084,A);s(n*1.77,4.61,c,.35,.74,.38,6451833);for(let y=0;y<4;y++){let b=n*(1.59+y*.26),B=[4.04,5.38,6.93,4.04][y];o.rod([b,B-.142,c],[b,B+.028,c],.036,8881269,5,8),o.rod([b,B-.079,c],[b,B-.049,c],.058,6447720,5),p<4&&h([b,B,c],[b,B,c-7.7+(n<0&&p===2?1.87:0)],.4+y%2*.34,.016),n>0&&h([b,B,c],[-b,B,c-2.2+(p>=3?1.87:0)],.47+.12*y,.012)}}}for(let g of[-1,1])f([g*1.93,0,-29.61],[g*1.93,4.76,-29.61],.14,8660760,9),s(g*1.93,.44,-29.61,.38,.88,.38,A),o.rod([g*1.93,2.77,-29.61],[g*1.15,3.54,-29.61],.066,m);s(0,3.62,-29.61,4.48,.18,.28,9511192),s(0,4.2,-29.61,4.68,.37,.31,8987931),s(0,4.44,-29.61,4.8,.14,.49,1385777);for(let g of[-1,1]){for(let n of[.91,2.73,3.78,4.015])o.rod([g*1.93,n,-29.61],[g*1.93,n+.044,-29.61],.16,10448441,10);for(let n of[3.62,4.2]){o.box(g*1.93,n,-29.432,.255,.122,.061,4205348);for(let p of[-.072,.072])o.rod([g*1.93+p,n,-29.411],[g*1.93+p,n,-29.377],.027,12219187,8)}}for(let g=-11;g<=11;g++){let n=g*.204;o.box(n,4.346,-29.571,.092,.092,.562,6763042),o.rod([n,4.494,-29.86],[n,4.494,-29.319],.067,3621708,7),o.rod([n,4.494,-29.316],[n,4.494,-29.29],.036,10782294,7)}for(let g of[-26.5,-30.4]){h([-2.36,3.76,g],[2.36,3.76,g],.41,.016);for(let n=-5;n<=5;n++){let p=n*.397,c=3.12+.41*(p/2.36)**2;o.rod([p,c+.162,g],[p,c+.241,g],.01,A,4,8),f([p,c-.151,g],[p,c+.16,g],.124,n%2?16724747:16751448,12,7),o.box(p,c+.18,g,.12,.098,.12,A),o.box(p,c-.162,g,.12,.034,.12,A),d.push([p,c,g+.13,.93,1.15,n%2?16264717:16746821])}}for(let[g,n]of Na)d.push([g,3.58,n+.16,2.9,1.77,6678015]),s(g,3.69,n,.7,.14,.29,A),s(g,3.595,n,.55,.06,.24,12517375,3),f([g,3.73,n],[Math.sign(g)*2.85,4.03,n],.042,A);f([1.33,4.24,-5],[2.93,4.24,-5],.049,A),f([1.4,4.24,-5],[2.75,3.73,-5],.033,A),f([1.33,4.16,-5],[1.33,4.32,-5],.065,9925456,8);let u=new He(new Be(1,1),new Z({transparent:!0,blending:Ve,depthWrite:!1,vertexShader:"varying vec3 tint; varying vec2 coord; void main(){coord=uv*2.-1.;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 tint;varying vec2 coord;void main(){float v=dot(coord,coord);float intensity=.239*exp(-6.*v)+.113*exp(-24.*v);gl_FragColor=vec4(tint,intensity);}"}),d.length);d.forEach(([g,n,p,c,y,b],B)=>{u.setMatrixAt(B,new Me().makeScale(c,y,1).setPosition(g,n,p)),u.setColorAt(B,new je(b))}),t.add(u);let w=o.finish(!0),x=a.finish();return x.layers.enable(2),w.layers.enable(2),t.add(x,w),w}var Na=[[1.24,2.3],[-1.28,-7.3],[1.24,-14],[-1.22,-21.4]];async function Ga(t,e){let a=new Oe,[o,s,r,f,d]=await Promise.all([a.loadAsync("assets/bh/shop-atlas.webp"),a.loadAsync("assets/bh/stone.webp"),we("sumi"),we("roji"),we("spill")]),m=[["uwakai",Sa],["nokiba",Fa],["neko",Ua],["amagasa",na]].map(([x,g])=>[x,g,x==="amagasa"?Promise.all([we(x),we("kanpai"),we("chef")]):we(x)]);o.colorSpace=pe,o.anisotropy=4,s.wrapS=s.wrapT=Se,e.initTexture(o),e.initTexture(s),await new Promise(x=>setTimeout(x,0));let A=Io(t,e),v=gt();A.uniforms.pine=ha(a),A.uniforms.dawn={value:0},A.uniforms.spillLight={value:Uo(d)},e.domElement.dataset.bounce=A.uniforms.spillLight.value.image.depth>1?"baked":"base",A.uniforms.sumi={value:Lo(r)},A.uniforms.afterRain={value:0},A.uniforms.greet={value:-1},A.uniforms.pet={value:-1},A.uniforms.lampX={value:1.33},A.uniforms.splashHit={value:new R(0,0,-1)},A.uniforms.bystanders={value:new be},A.uniforms.footTime={value:0},A.uniforms.railTime={value:0},t.add(Pa(Bt,A.uniforms.dawn,v,A.uniforms.travel,A.uniforms.railTime));let i=Ca(),l=Oa(o,xs(),s,v,A.uniforms,i),h=ys(t,l);l.uniforms.bamboo={value:ua(h)};let u=Ia(Na,s,A.uniforms.travel,A.uniforms.dawn);t.add(u),t.background=new je(199958);let w=Ea(t,e,s,h,u,A,v,i,Da(Bt(l)));Ro(t,f,A.uniforms,Je)&&(e.domElement.dataset.craft=r?"ready":"base"),t.add(Co(v,A.uniforms.travel));for(let[x,g,n]of m)n.then(p=>{let c=x==="amagasa"?g(t,p[0],A.uniforms,Je,p[1],p[2]):g(t,p,A.uniforms,Je);e.domElement.dataset[x]=c?"ready":"base",c&&(x==="uwakai"||x==="nokiba")&&A.invalidate()}).catch(p=>{e.domElement.dataset[x]="base",console.warn("Optional street kit",x,p)});return w.prepareCaller=Ha(t,A.uniforms,Je,e.domElement),w}function qa(t){let e=document.createElement("canvas");e.width=t?innerWidth<=720?1536:2048:512,e.height=e.width*5/8;let a=e.getContext("2d");a.scale(e.width/1536,e.height/960);let o=a.createLinearGradient(0,0,0,960);["#420607","#bd0b0c","#ff3817","#ff5023","#fc2013","#ac0807","#360008"].forEach((v,i)=>o.addColorStop(i/6,v)),a.fillStyle=o,a.fillRect(0,0,1536,960);let s=a.createRadialGradient(794,440,0,790,443,412);if(s.addColorStop(0,"#ffbe59ac"),s.addColorStop(1,"#ff280000"),a.fillStyle=s,a.fillRect(0,0,1536,960),a.fillStyle="#230907",a.textAlign="center",a.textBaseline="middle",t){a.font="900 146px 'Yu Mincho', 'Hiragino Mincho ProN', serif",[..."\u55B6\u696D\u4E2D"].forEach((v,i)=>{a.lineWidth=3,a.strokeStyle="#250905",a.fillText(v,768,302+i*176),a.strokeText(v,768,302+i*176)}),a.font="bold 34px Space,sans-serif",a.fillText("OPEN  HOURS",768,795),a.beginPath(),a.arc(768,148,42,0,Math.PI*2),a.stroke(),a.fillRect(738,126,60,8),a.fillRect(742,145,52,6);for(let v of[-1,1])a.save(),a.translate(768+v*15,132),a.rotate(-v*.12),a.fillRect(-4,0,8,39),a.restore();a.beginPath(),a.arc(768,161,5,0,Math.PI*2),a.fill()}else for(let v=0;v<1536;v+=128)a.fillStyle="#75181360",a.fillRect(v,0,4,960);for(let v=0;v<38;v++){let i=v*117.3%1536;a.fillStyle="rgba(68,12,4,"+(.022+.021*Math.cos(v*7))+")",a.fillRect(i,21,21+27*Math.sin(v),916)}for(let v=0;v<960;v+=24)a.fillStyle="#3101087f",a.fillRect(0,v,1536,3),a.fillStyle="#ffcc8466",a.fillRect(0,v+3,1536,1.8),a.fillStyle="#40000026",a.fillRect(0,v+18,1536,6);let r=147,f=document.createElement("canvas");f.width=f.height=192;let d=f.getContext("2d"),m=d.createImageData(192,192);for(let v=0;v<m.data.length;v+=4)r=Math.imul(r,1664525)+1013904223>>>0,m.data[v]=m.data[v+1]=m.data[v+2]=r>>>24,m.data[v+3]=255;d.putImageData(m,0,0),a.setTransform(1,0,0,1,0,0),a.globalAlpha=.27,a.globalCompositeOperation="soft-light",a.fillStyle=a.createPattern(f,"repeat"),a.fillRect(0,0,e.width,e.height);let A=new ce(e);return A.colorSpace=pe,A.anisotropy=4,t?new Z({uniforms:{paper:{value:A}},vertexShader:`
    varying vec2 st;
    varying vec3 viewNormal,eye;
    void main(){
      st=uv;
      vec4 mv=modelViewMatrix*vec4(position,1.);
      viewNormal=normalMatrix*normal;
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    uniform sampler2D paper;
    varying vec2 st;
    varying vec3 viewNormal,eye;
    void main(){
      vec3 wash=texture2D(paper,st).rgb;
      vec3 n=normalize(viewNormal);
      float side=clamp(dot(n,normalize(eye)),0.,1.);
      float rim=pow(1.-side,3.);
      float tension=.32*sin(st.x*135.+st.y*2.7)+.22*sin(st.x*32.+1.2);
      float rib=sin(251.3274*st.y+tension);
      float lip=smoothstep(.0,.109,min(st.y,1.-st.y));
      float backlight=.54+.73*side*side+.067*rib+.033*sin(st.x*115.+11.*st.y);
      // Raised paper absorbs moisture under each bamboo ridge.
      vec2 uv=st*vec2(188.,90.);
      vec2 cell=floor(uv);
      vec2 seed=fract(sin(vec2(dot(cell,vec2(9.43,27.7)),dot(cell,vec2(21.3,9.12))))*7312.);
      vec2 q=fract(uv)-.5+(seed-.5)*.49;
      float wet=step(.82,seed.x)*(1.-smoothstep(.046,.2,length(q)))*(1.-smoothstep(.001,.006,fwidth(st.y)));
      vec3 c=wash*vec3(1.,.79,.65)*backlight*(.26+.74*lip);
      c+=vec3(.074,.36,.44)*rim*max(.0,-n.x)*(.55+.16*rib);
      c+=vec3(.86,.21,.068)*rim*max(.0,n.x);
      c*=1.-.39*wet;
      c+=vec3(.72,.93,1.)*wet*smoothstep(.02,.079,q.y)*(.24+.67*rim);
      c*=.93+.07*smoothstep(.04,.31,side);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}):new pt({map:A})}function bs(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),a=e.createRadialGradient(64,64,3,64,64,64);a.addColorStop(0,"#ff5028"),a.addColorStop(.4,"#fe161967"),a.addColorStop(1,"#ed0b0200"),e.fillStyle=a,e.fillRect(0,0,128,128);let o=new ce(t);return o.colorSpace=pe,new _t({map:o,blending:Ve,opacity:.48,depthWrite:!1})}function Rt(t,e=t?120:9){let a=[];for(let o=0;o<=e;o++){let s=o/e,r=.356+.235*Math.pow(Math.sin(Math.PI*s),.52)+(e===120?.0045*Math.cos(s*80*Math.PI):0);a.push(new be(r,1.68*(s-.5)))}return new ht(a,t?40:14,-Math.PI)}function Bs(){return new ht([[0,-.98],[.085,-.98],[.085,-.949],[.32,-.949],[.332,-.93],[.332,-.9],[.374,-.891],[.38,-.846],[.36,-.833],[.32,-.833],[.32,.834],[.37,.834],[.38,.857],[.38,.9],[.337,.914],[.337,.98],[.32,.99],[.023,.99],[.023,1.04],[.021,1.05],[.021,2.4]].map(([t,e])=>new be(t,e)),18)}async function Si(t){let e=t.querySelector(".paper-lights"),a=innerWidth*innerHeight*devicePixelRatio**2<34e5,o=e.getContext("webgl2",{alpha:!0,antialias:a,powerPreference:"low-power"});if(!o)return;let s=new no({canvas:e,context:o,alpha:!0,antialias:a}),r=new ke,f=new Ze(42,1,.06,68),d=new Tt({color:3282451,roughness:.27,metalness:.4}),m=new Mt(7471103,4),A=new Mt(16752472,4.2);m.position.set(-4,3,-2),A.position.set(3,5,3),r.add(m,A,new io(16762790,.5)),r.fog=new Kt(530974,.054);let v=await Ga(r,s);await new Promise(U=>setTimeout(U,0));let i=Rt(!0),l=Rt(!0,24),h=Rt(!1),u=qa(!0),w=qa(!1),x=bs(),g=Bs(),n=new At,p=new $t(x);p.scale.set(3.35,3.8,1),p.position.z=-.12;let c=new $(i,u);n.add(c,new $(g,d),p);let y=new $(h,u);y.layers.set(1),n.add(y),r.add(n);let b=new Tt({color:11494192,metalness:.63,roughness:.36}),B=new ro(.343,.008,8,56);for(let U of[-.905,.912]){let J=new $(B,b);J.rotation.x=Math.PI/2,J.position.y=U,n.add(J)}let k=nt.length,O=new He(h,w,k),T=new ht([[0,-.96],[.34,-.96],[.37,-.81],[.37,.81],[.35,.96],[.03,.96],[.03,2.54]].map(([U,J])=>new be(U,J)),10),I=new He(T,new pt({color:2297614}),k),V=new He(new Be(1,1),new pt({map:x.map,blending:Ve,depthWrite:!1,transparent:!0,opacity:.55}),k),z=new Xt,E=new Fe(new R,1),Q=new dt,M=new Me;function D(U,J=!1){J&&(f.updateMatrixWorld(),Q.setFromProjectionMatrix(M.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse)));let _=0;for(let{i:Ae,side:de,x:re,y:xe,z:Pe,scale:Qe}of nt)J&&(E.center.set(re,xe,Pe),E.radius=Qe*3.3,!Q.intersectsSphere(E)&&(E.center.y=-xe,!Q.intersectsSphere(E)))||(z.position.set(re,xe,Pe),z.scale.setScalar(Qe),z.rotation.z=.112*Math.sin(13*U+Pe*.51+de)+.024*Math.sin(28*U+Ae),z.position.x+=2.54*Qe*Math.sin(z.rotation.z),z.position.y+=2.54*Qe*(1-Math.cos(z.rotation.z)),z.updateMatrix(),O.setMatrixAt(_,z.matrix),I.setMatrixAt(_,z.matrix),z.scale.multiplyScalar(4.4),z.position.z+=.08,z.updateMatrix(),V.setMatrixAt(_,z.matrix),_++);for(let Ae of[O,I,V])Ae.frustumCulled=!1,Ae.count=_,Ae.instanceMatrix.needsUpdate=!0}D(0),O.layers.enable(1),r.add(O,I,V);let S=new le,P=[];for(let U=1;U<=1150;U++){let J=2.16*Math.sin(U*717),_=5*(U*.4139%1),Ae=9-41*(U*.618%1);P.push(J,_,Ae,J,_,Ae)}let N=P.length,F=12;for(let U=0;U<1150;U+=4)for(let J=0;J<F*2;J++)P.push(P[U*6],P[U*6+1],P[U*6+2]);S.setAttribute("position",new Ke(P,3));let G=new to(S,new Z({transparent:!0,depthWrite:!1,blending:Ve,uniforms:{travel:{value:0}},vertexShader:`
       varying float alpha;
       uniform float travel;
       void main(){
         float tail=mod(float(gl_VertexID),2.);
         vec3 p=position;
         float seed=fract(position.z*14.);
         float speed=6.4+seed*3.2;
         float gust=.23*sin(travel*1.6+.3*position.z)+.06*sin(4.*travel+seed*6.);
         float phase=mod(travel*speed-position.y,5.);
         float age=phase/speed;
         float breeze=.16+gust;
         vec2 point=position.xz + vec2(.17*sin(1.6*(travel-age)+.31*position.z),0.);
         float weight=1.;
         if(gl_VertexID<${N/3}){
           p.y=max(.018,5.-phase-tail*(.057+.088*seed));
           p.x+=.17*sin(1.6*(travel+ p.y/speed)+.31*position.z)-.23*p.y*breeze;
         }else{
           float segment=mod(floor(float(gl_VertexID-${N/3})*.5),${F}.);
           bool ring=segment<9.;
           float t=age+tail*.017;
           float angle=6.283185*(seed+(ring?(segment+tail)/9.:segment*.382));
           float range=ring?.003+.315*age:t*(.18+.23*seed);
           p.xz=point+vec2(cos(angle),sin(angle))*range;
           p.y=ring?.012:.012+max(0.,t*(.52+seed*.42-4.905*t));
           weight=ring?.59*(1.-smoothstep(.016,.242,age)):1.56*smoothstep(.012,.026,p.y);
           if(age>.245){gl_Position=vec4(2.,2.,2.,1.);alpha=0.;return;}
           tail=ring?.39:tail*.7;
         }
         vec4 mv=viewMatrix*vec4(p,1.);
         float bright=.28+.64*pow(max(0.,cos(p.z*.86+.15)),5.);
         alpha=weight*bright*smoothstep(.48,2.4,-mv.z)*(1.-smoothstep(3.,16.,-mv.z))*(.41-.34*tail);
         gl_Position=projectionMatrix*mv;
       }`,fragmentShader:`
        varying float alpha;
        void main(){gl_FragColor=vec4(.71,.91,1.,alpha);}
       `}));r.add(G);let q,oe,X=0,ae=-1,L=!0,j=U=>(U=Math.min(1,Math.max(0,U)),U*U*(3-2*U));da(e,f,t);let K=ga(s,v,f,e,U=>{let J=Number(t.dataset.walk??-1);U!==void 0&&(J<0||Math.abs(_e(J)-U)>1)||Number(t.dataset.travel)>.8&&(ae=-1,ne())}),te=0,ge=0,he=!1;function Ye(U,J){q=U,oe=J;let _=U<=720||matchMedia("(pointer:coarse)").matches,Ae=!_&&U*devicePixelRatio>=1920&&!he,de=_?he?53e4:81e4:Ae?3840*2160:146e4,re=Math.min(_?1.58:Ae?2:1.55,devicePixelRatio,Math.sqrt(de/(U*J)))*(he?.76:1);s.setDrawingBufferSize(U,J,re),v.resize(e.width,e.height,_||he),e.dataset.quality=he?"eco":_?"compact":"full"}let Le=0,C=0,H=0,ee=null,ie=0,ue=!1,se={time:0,car:0,power:0,foot:0,rail:0};v.living=se;let ve=ca(e,t,f,se,n,ne);new IntersectionObserver(([U])=>{ue=U.isIntersecting,ue?(C=0,ne()):(clearTimeout(Le),ve.off())}).observe(e);function Xe(){ae=-1,ne()}document.addEventListener("vinyl-state",Xe);function De(U,J=!1){if(clearTimeout(Le),X=0,!L||document.hidden)return;let _=e.clientWidth,Ae=e.clientHeight,de=Number(t.dataset.travel||0)||(J?.001:0);if(!_||!Ae||de===0||!document.body.classList.contains("play")){de?ve.off():ve.tick(0,-1,0,0);return}(_!==q||Ae!==oe)&&(Ye(_,Ae),ae=-1,te=0);let re=Number(t.dataset.walk??-1),xe=_e(re),Pe=ae===de,Qe=re<0?de<.956:xe%2===1,Vt=!Qe&&xe===0,Re=ue&&re<24.9-.45&&(Qe||Vt||xe===2||xe===4||xe===10||xe===8&&document.body.dataset.sound==="on");if(Pe&&!Re)return;Re&&(Le=setTimeout(ne,Pe?jt()?he?32:_<=720?21:12:he?58:_<=720?42:33:205));let zt=C?Math.min(.22,Math.max(0,(U-C)/1e3)):0;if(C=U,H+=zt,se.time=H,ve.tick(de,re,xe,Re&&!J?zt:0),Re&&Qe&&!J&&(se.rail+=zt),xe===8&&(se.rail=0),se.idle=Pe?Math.max(0,(U-te)/1e3):0,Vt&&Re){if(ie||(ie=H+1.6+Math.random()*1.1),H>=ie){let Te=2.3+Math.random()*1.75;ee={start:H,duration:Te,direction:Math.random()<.72?1:-1},ie=H+Te+3.1+Math.random()*6,document.dispatchEvent(new CustomEvent("car-pass",{detail:ee}))}if(ee){let Te=(H-ee.start)/ee.duration;se.direction=ee.direction,se.car=ee.direction===1?-5.4+13.4*Te:6.4-13.4*Te,se.power=j(Te/.15)*(1-j((Te-.77)/.23))}}else se.power=ie=0,ee=null;e.dataset.slider&&(e.dataset.slider="");let kt=U-te;kt>=90&&(ge=0),!Pe&&!he&&kt<90&&te>0&&(ge=Math.max(0,ge+(kt>29?1:-.7)),ge>=6&&(he=!0,Ye(_,Ae))),ae=de,Pe||(te=U);let lt=_<=720,Ya=_/Ae;f.aspect=Ya,de>1.3&&K.prepare(re);let ot=re>=0?mt(re):de;if((re>=0?_e(re)%2:de<.956)&&(c.geometry=re<0&&de>.532?i:l,n.position.set(1.33,1.87,-5),n.rotation.z=.0456*Math.sin(ot*10.8+H*.93),se.lamp>0&&(n.rotation.z+=.169*Math.sin(se.lamp*6.03)*Math.exp(-1.13*se.lamp)),n.position.x+=Math.sin(n.rotation.z)*2.37,n.position.y+=2.37*(1-Math.cos(n.rotation.z)),se.lampX=n.position.x,n.rotation.y=(lt?-.04:-.32)+.49*(1-j(ot/.735))-j((ot-.82)/.136)*.35,G.material.uniforms.travel.value=H*.91,re>=0&&D(ot+H*.049)),re>=0){let Te=K.paint(re,lt,U,Re);e.classList.toggle("inside",re<lo[0]&&!!Te),e.classList.toggle("shop-still",!Te),e.classList.add("painted"),Re&&Qe?ve.show(re):ve.off();return}e.classList.remove("shop-still");let Wa=it(f,de,lt);Qe&&D(ot+H*.049,!0);let ja=K.firstDoor(de,lt,Wa);e.classList.toggle("inside",!!ja),e.classList.add("painted"),Re&&!J?ve.show(re):ve.off()}function ne(){X||(X=requestAnimationFrame(De))}e.addEventListener("webglcontextlost",U=>{U.preventDefault(),ve.off(),L=!1,e.classList.remove("painted","inside")}),e.addEventListener("webglcontextrestored",()=>{ae=-1,L=!0,ne()}),f.position.set(0,1.41,9),f.layers.enable(1),await v.warm(f),f.layers.disable(1),v.prepareBar(f).then(()=>{e.dataset.bar="ready",ae=-1,ne()}).catch(U=>{console.warn("Bar fallback",U)}),Number(t.dataset.travel)||(await new Promise(U=>requestAnimationFrame(U)),De(performance.now(),!0),te=0),t.addEventListener("travel",()=>{X||De(performance.now())}),window.addEventListener("resize",ne),document.addEventListener("visibilitychange",ne),document.addEventListener("motion",()=>{ae=-1,ne()}),ne()}export{Si as enterAlley};
