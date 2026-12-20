import{$ as To,$a as Tn,$b as Si,A as Xs,Aa as Co,Ab as lr,B as qs,Ba as Po,Bb as Ye,C as Ys,Ca as Lo,Cb as Io,D as Ks,Da as Do,Db as hl,E as Zs,Ea as zt,Eb as pl,F as Js,Fa as $t,Fb as ml,G as $s,Ga as ei,Gb as gl,H as Qs,Ha as qi,Hb as Lr,I as js,Ia as br,Ib as _l,J as el,Ja as ti,Jb as vl,K as tl,Ka as yr,Kb as No,L as il,La as Ar,Lb as Uo,M as fn,Ma as wr,Mb as Fo,N as rl,Na as Rr,Nb as ka,O as nl,Oa as Cr,Ob as Ci,P as ol,Pa as Pr,Pb as Dr,Q as al,Qa as hn,Qb as xl,R as go,Ra as pn,Rb as cr,S as sl,Sa as mn,Sb as Sl,T as ll,Ta as gn,Tb as Ir,U as Qt,Ua as _n,Ub as Ae,V as _o,Va as vn,Vb as We,W as vo,Wa as xn,Wb as Wa,X as xo,Xa as Sn,Xb as Ml,Y as So,Ya as Mn,Yb as El,Z as Mo,Za as or,Zb as di,_ as Eo,_a as En,_b as Tl,a as Is,aa as Va,ab as bn,ac as It,b as Ga,ba as Ri,bb as yn,bc as bl,c as Ns,ca as Xi,cb as An,cc as Oo,d as Sr,da as bo,db as wn,dc as yl,e as Us,ea as yo,eb as Rn,ec as Bo,f as nr,fa as vi,fb as Cn,fc as Go,g as ci,ga as Jt,gb as Pn,gc as zo,h as ot,ha as dn,hb as Ln,hc as Se,i as Ot,ia as ft,ib as Dn,j as wi,ja as cl,jb as In,jc as N,k as ki,ka as un,kb as Nn,kc as De,l as Xt,la as ht,lb as Un,lc as Ge,m as za,ma as Ao,mb as Fn,mc as fr,n as Ha,na as qt,nb as On,nc as Al,o as Fs,oa as fl,ob as Bn,oc as pt,p as Wi,pa as gt,pb as Gn,pc as wl,q as Os,qa as wo,qb as zn,qc as St,r as Bs,ra as Ro,rb as Hn,s as Gs,sa as jt,sb as ar,t as zs,ta as Mr,tb as Vn,u as Hs,ua as Lt,ub as dl,v as Vs,va as bt,vb as kn,w as ks,wa as Dt,wb as ul,x as Ws,xa as Er,xb as fi,y as po,ya as Tr,yb as _t,z as mo,za as xi,zb as sr}from"./shared-JMZXHJSU.js";import"./shared-UMM5QLAE.js";var Rl=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cl=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uh(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(n,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Ye&&(n.r=Mi(n.r),n.g=Mi(n.g),n.b=Mi(n.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[o].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ye&&(n.r=dr(n.r),n.g=dr(n.g),n.b=dr(n.b))),n},workingToColorSpace:function(n,o){return this.convert(n,this.workingColorSpace,o)},colorSpaceToWorking:function(n,o){return this.convert(n,o,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===fi?lr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,o=this.workingColorSpace){return n.fromArray(this.spaces[o].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,o,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return i.define({[sr]:{primaries:e,whitePoint:r,transfer:lr,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:r,transfer:Ye,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),i}var Fe=uh();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,Ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Nr===void 0&&(Nr=cr("canvas")),Nr.width=e.width,Nr.height=e.height;let n=Nr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),r=Nr}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let n=r.getImageData(0,0,e.width,e.height),o=n.data;for(let a=0;a<o.length;a++)o[a]=Mi(o[a]/255)*255;return r.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Mi(t[r]/255)*255):t[r]=Mi(t[r]);return{data:t,width:e.width,height:e.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var hh=0,Yi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},n=this.data;if(n!==null){let o;if(Array.isArray(n)){o=[];for(let a=0,s=n.length;a<s;a++)n[a].isDataTexture?o.push(Xa(n[a].image)):o.push(Xa(n[a]))}else o=Xa(n);r.url=o}return t||(e.images[this.uuid]=r),r}};function Xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var ph=0,qa=new N,at=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,r=Jt,n=Jt,o=ht,a=qt,s=zt,f=gt,u=i.DEFAULT_ANISOTROPY,g=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=Si(),this.name="",this.source=new Yi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=s,this.internalFormat=null,this.type=f,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qa).x}get height(){return this.source.getSize(qa).y}get depth(){return this.source.getSize(qa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let r=e[t];if(r===void 0){Ae(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ae(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&r&&n.isVector2&&r.isVector2||n&&r&&n.isVector3&&r.isVector3||n&&r&&n.isMatrix3&&r.isMatrix3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Va)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case Jt:e.x=e.x<0?0:1;break;case dn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case Jt:e.y=e.y<0?0:1;break;case dn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};at.DEFAULT_IMAGE=null;at.DEFAULT_MAPPING=Va;at.DEFAULT_ANISOTROPY=1;var Qe=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,r=0,n=1){this.x=e,this.y=t,this.z=r,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,n){return this.x=e,this.y=t,this.z=r,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,n=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*n+a[12]*o,this.y=a[1]*t+a[5]*r+a[9]*n+a[13]*o,this.z=a[2]*t+a[6]*r+a[10]*n+a[14]*o,this.w=a[3]*t+a[7]*r+a[11]*n+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,n,o,f=e.elements,u=f[0],g=f[4],S=f[8],m=f[1],v=f[5],E=f[9],w=f[2],c=f[6],l=f[10];if(Math.abs(g-m)<.01&&Math.abs(S-w)<.01&&Math.abs(E-c)<.01){if(Math.abs(g+m)<.1&&Math.abs(S+w)<.1&&Math.abs(E+c)<.1&&Math.abs(u+v+l-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(u+1)/2,x=(v+1)/2,A=(l+1)/2,b=(g+m)/4,d=(S+w)/4,M=(E+c)/4;return T>x&&T>A?T<.01?(r=0,n=.707106781,o=.707106781):(r=Math.sqrt(T),n=b/r,o=d/r):x>A?x<.01?(r=.707106781,n=0,o=.707106781):(n=Math.sqrt(x),r=b/n,o=M/n):A<.01?(r=.707106781,n=.707106781,o=0):(o=Math.sqrt(A),r=d/o,n=M/o),this.set(r,n,o,t),this}let h=Math.sqrt((c-E)*(c-E)+(S-w)*(S-w)+(m-g)*(m-g));return Math.abs(h)<.001&&(h=1),this.x=(c-E)/h,this.y=(S-w)/h,this.z=(m-g)/h,this.w=Math.acos((u+v+l-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(It(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Vo=class extends di{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t),this.textures=[];let n=r.count;for(let o=0;o<n;o++)this.textures[o]=new at({width:e,height:t,depth:r.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let n=0,o=this.textures.length;n<o;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=r,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Yi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};var st=class extends Vo{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}};var Ur=class extends at{constructor(e=null,t=1,r=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=ft,this.minFilter=ft,this.wrapR=Jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends at{constructor(e=null,t=1,r=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=ft,this.minFilter=ft,this.wrapR=Jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ui=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var mh={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let n=null,o=null,a=null,s=this._targetRay,f=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let w of e.hand.values()){let c=t.getJointPose(w,r),l=this._getHandJoint(u,w);c!==null&&(l.matrix.fromArray(c.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=c.radius),l.visible=c!==null}let g=u.joints["index-finger-tip"],S=u.joints["thumb-tip"],m=g.position.distanceTo(S.position),v=.02,E=.005;u.inputState.pinching&&m>v+E?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&m<=v-E&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,r),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(n=t.getPose(e.targetRaySpace,r),n===null&&o!==null&&(n=o),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(mh)))}return s!==null&&(s.visible=n!==null),f!==null&&(f.visible=o!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new ui;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}};var Pl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function Ya(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Re=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Fe.colorSpaceToWorking(this,t),this}setRGB(e,t,r,n=Fe.workingColorSpace){return this.r=e,this.g=t,this.b=r,Fe.colorSpaceToWorking(this,n),this}setHSL(e,t,r,n=Fe.workingColorSpace){if(e=bl(e,1),t=It(t,0,1),r=It(r,0,1),t===0)this.r=this.g=this.b=r;else{let o=r<=.5?r*(1+t):r+t-r*t,a=2*r-o;this.r=Ya(a,o,e+1/3),this.g=Ya(a,o,e),this.b=Ya(a,o,e-1/3)}return Fe.colorSpaceToWorking(this,n),this}setStyle(e,t=_t){function r(o){o!==void 0&&parseFloat(o)<1&&Ae("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,a=n[1],s=n[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:Ae("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=n[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);Ae("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let r=Pl[e.toLowerCase()];return r!==void 0?this.setHex(r,t):Ae("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return Fe.workingToColorSpace(Ht.copy(this),e),Math.round(It(Ht.r*255,0,255))*65536+Math.round(It(Ht.g*255,0,255))*256+Math.round(It(Ht.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Fe.workingColorSpace){Fe.workingToColorSpace(Ht.copy(this),t);let r=Ht.r,n=Ht.g,o=Ht.b,a=Math.max(r,n,o),s=Math.min(r,n,o),f,u,g=(s+a)/2;if(s===a)f=0,u=0;else{let S=a-s;switch(u=g<=.5?S/(a+s):S/(2-a-s),a){case r:f=(n-o)/S+(n<o?6:0);break;case n:f=(o-r)/S+2;break;case o:f=(r-n)/S+4;break}f/=6}return e.h=f,e.s=u,e.l=g,e}getRGB(e,t=Fe.workingColorSpace){return Fe.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=_t){Fe.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,r=Ht.g,n=Ht.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(n*255)})`}offsetHSL(e,t,r){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Wo);let r=Oo(Ki.h,Wo.h,t),n=Oo(Ki.s,Wo.s,t),o=Oo(Ki.l,Wo.l,t);return this.setHSL(r,n,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,n=this.b,o=e.elements;return this.r=o[0]*t+o[3]*r+o[6]*n,this.g=o[1]*t+o[4]*r+o[7]*n,this.b=o[2]*t+o[5]*r+o[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Re;Re.NAMES=Pl;var Wn=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Pi=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fr,this.environmentIntensity=1,this.environmentRotation=new fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ei=new N,Ni=new N,Ka=new N,Ui=new N,Or=new N,Br=new N,Ll=new N,Za=new N,Ja=new N,$a=new N,Qa=new Qe,ja=new Qe,es=new Qe,Li=class i{constructor(e=new N,t=new N,r=new N){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,n){n.subVectors(r,t),Ei.subVectors(e,t),n.cross(Ei);let o=n.lengthSq();return o>0?n.multiplyScalar(1/Math.sqrt(o)):n.set(0,0,0)}static getBarycoord(e,t,r,n,o){Ei.subVectors(n,t),Ni.subVectors(r,t),Ka.subVectors(e,t);let a=Ei.dot(Ei),s=Ei.dot(Ni),f=Ei.dot(Ka),u=Ni.dot(Ni),g=Ni.dot(Ka),S=a*u-s*s;if(S===0)return o.set(0,0,0),null;let m=1/S,v=(u*f-s*g)*m,E=(a*g-s*f)*m;return o.set(1-v-E,E,v)}static containsPoint(e,t,r,n){return this.getBarycoord(e,t,r,n,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,r,n,o,a,s,f){return this.getBarycoord(e,t,r,n,Ui)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(o,Ui.x),f.addScaledVector(a,Ui.y),f.addScaledVector(s,Ui.z),f)}static getInterpolatedAttribute(e,t,r,n,o,a){return Qa.setScalar(0),ja.setScalar(0),es.setScalar(0),Qa.fromBufferAttribute(e,t),ja.fromBufferAttribute(e,r),es.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Qa,o.x),a.addScaledVector(ja,o.y),a.addScaledVector(es,o.z),a}static isFrontFacing(e,t,r,n){return Ei.subVectors(r,t),Ni.subVectors(e,t),Ei.cross(Ni).dot(n)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,n){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,r,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),Ei.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,n,o){return i.getInterpolation(e,this.a,this.b,this.c,t,r,n,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let r=this.a,n=this.b,o=this.c,a,s;Or.subVectors(n,r),Br.subVectors(o,r),Za.subVectors(e,r);let f=Or.dot(Za),u=Br.dot(Za);if(f<=0&&u<=0)return t.copy(r);Ja.subVectors(e,n);let g=Or.dot(Ja),S=Br.dot(Ja);if(g>=0&&S<=g)return t.copy(n);let m=f*S-g*u;if(m<=0&&f>=0&&g<=0&&f-g>0)return a=f/(f-g),t.copy(r).addScaledVector(Or,a);$a.subVectors(e,o);let v=Or.dot($a),E=Br.dot($a);if(E>=0&&v<=E)return t.copy(o);let w=v*u-f*E;if(w<=0&&u>=0&&E<=0)return s=u/(u-E),t.copy(r).addScaledVector(Br,s);let c=g*E-v*S;if(c<=0&&S-g>=0&&v-E>=0)return Ll.subVectors(o,n),s=(S-g)/(S-g+(v-E)),t.copy(n).addScaledVector(Ll,s);let l=1/(c+w+m);return a=w*l,s=m*l,t.copy(r).addScaledVector(Or,a).addScaledVector(Br,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var hi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let o=r.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,s=o.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(o,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Xo.copy(r.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}let n=e.children;for(let o=0,a=n.length;o<a;o++)this.expandByObject(n[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xn),qo.subVectors(this.max,Xn),Gr.subVectors(e.a,Xn),zr.subVectors(e.b,Xn),Hr.subVectors(e.c,Xn),Zi.subVectors(zr,Gr),Ji.subVectors(Hr,zr),ur.subVectors(Gr,Hr);let t=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-ur.z,ur.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,ur.z,0,-ur.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-ur.y,ur.x,0];return!ts(t,Gr,zr,Hr,qo)||(t=[1,0,0,0,1,0,0,0,1],!ts(t,Gr,zr,Hr,qo))?!1:(Yo.crossVectors(Zi,Ji),t=[Yo.x,Yo.y,Yo.z],ts(t,Gr,zr,Hr,qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new N,new N,new N,new N,new N,new N,new N,new N],Ti=new N,Xo=new hi,Gr=new N,zr=new N,Hr=new N,Zi=new N,Ji=new N,ur=new N,Xn=new N,qo=new N,Yo=new N,hr=new N;function ts(i,e,t,r,n){for(let o=0,a=i.length-3;o<=a;o+=3){hr.fromArray(i,o);let s=n.x*Math.abs(hr.x)+n.y*Math.abs(hr.y)+n.z*Math.abs(hr.z),f=e.dot(hr),u=t.dot(hr),g=r.dot(hr);if(Math.max(-Math.max(f,u,g),Math.min(f,u,g))>s)return!1}return!0}var Mt=new N,Ko=new Se,gh=0,vt=class extends di{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Fo,this.updateRanges=[],this.gpuType=bt,this.version=0,this._normalizationScale=e!==void 0?Bo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let n=0,o=this.itemSize;n<o;n++)this.array[e+n]=t.array[r+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this}setXYZW(e,t,r,n,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),n=this._normalize(n),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Go(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zo(e,this.array)}};var Vr=class extends vt{constructor(e,t,r){super(new Uint16Array(e),t,r)}};var kr=class extends vt{constructor(e,t,r){super(new Uint32Array(e),t,r)}};var Ke=class extends vt{constructor(e,t,r){super(new Float32Array(e),t,r)}};var _h=new hi,qn=new N,is=new N,ii=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):_h.setFromPoints(e).getCenter(r);let n=0;for(let o=0,a=e.length;o<a;o++)n=Math.max(n,r.distanceToSquared(e[o]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qn.subVectors(e,this.center);let t=qn.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),n=(r-this.radius)*.5;this.center.addScaledVector(qn,n/r),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(is.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qn.copy(e.center).add(is)),this.expandByPoint(qn.copy(e.center).sub(is))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var vh=0,pi=new Ge,rs=new pt,Wr=new N,ri=new hi,Yn=new hi,Nt=new N,it=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xl(e)?kr:Vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let o=new De().getNormalMatrix(e);r.applyNormalMatrix(o),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,r){return pi.makeTranslation(e,t,r),this.applyMatrix4(pi),this}scale(e,t,r){return pi.makeScale(e,t,r),this.applyMatrix4(pi),this}lookAt(e){return rs.lookAt(e),rs.updateMatrix(),this.applyMatrix4(rs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let r=[];for(let n=0,o=e.length;n<o;n++){let a=e[n];r.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(r,3))}else{let r=Math.min(e.length,t.count);for(let n=0;n<r;n++){let o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,n=t.length;r<n;r++){let o=t[r];ri.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let r=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){let s=t[o];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(ri.min,Yn.min),ri.expandByPoint(Nt),Nt.addVectors(ri.max,Yn.max),ri.expandByPoint(Nt)):(ri.expandByPoint(Yn.min),ri.expandByPoint(Yn.max))}ri.getCenter(r);let n=0;for(let o=0,a=e.count;o<a;o++)Nt.fromBufferAttribute(e,o),n=Math.max(n,r.distanceToSquared(Nt));if(t)for(let o=0,a=t.length;o<a;o++){let s=t[o],f=this.morphTargetsRelative;for(let u=0,g=s.count;u<g;u++)Nt.fromBufferAttribute(s,u),f&&(Wr.fromBufferAttribute(e,u),Nt.add(Wr)),n=Math.max(n,r.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.position,n=t.normal,o=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==r.count)&&(a=new vt(new Float32Array(4*r.count),4),this.setAttribute("tangent",a));let s=[],f=[],u=new Uint8Array(r.count);for(let D=0;D<r.count;D++)s[D]=new N,f[D]=new N;let g=new N,S=new N,m=new N,v=new Se,E=new Se,w=new Se,c=new N,l=new N;function h(D,C,U){u[D]=u[C]=u[U]=1,g.fromBufferAttribute(r,D),S.fromBufferAttribute(r,C),m.fromBufferAttribute(r,U),v.fromBufferAttribute(o,D),E.fromBufferAttribute(o,C),w.fromBufferAttribute(o,U),S.sub(g),m.sub(g),E.sub(v),w.sub(v);let O=1/(E.x*w.y-w.x*E.y);isFinite(O)&&(c.copy(S).multiplyScalar(w.y).addScaledVector(m,-E.y).multiplyScalar(O),l.copy(m).multiplyScalar(E.x).addScaledVector(S,-w.x).multiplyScalar(O),s[D].add(c),s[C].add(c),s[U].add(c),f[D].add(l),f[C].add(l),f[U].add(l))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,C=T.length;D<C;++D){let U=T[D],O=U.start,F=U.count;for(let P=O,K=O+F;P<K;P+=3)h(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let x=new N,A=new N,b=new N,d=new N;function M(D){b.fromBufferAttribute(n,D),d.copy(b);let C=s[D];x.copy(C),x.sub(b.multiplyScalar(b.dot(C))).normalize(),A.crossVectors(d,C);let O=A.dot(f[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,O)}for(let D=0,C=r.count;D<C;++D)u[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let m=0,v=r.count;m<v;m++)r.setXYZ(m,0,0,0);let n=new N,o=new N,a=new N,s=new N,f=new N,u=new N,g=new N,S=new N;if(e)for(let m=0,v=e.count;m<v;m+=3){let E=e.getX(m+0),w=e.getX(m+1),c=e.getX(m+2);n.fromBufferAttribute(t,E),o.fromBufferAttribute(t,w),a.fromBufferAttribute(t,c),g.subVectors(a,o),S.subVectors(n,o),g.cross(S),s.fromBufferAttribute(r,E),f.fromBufferAttribute(r,w),u.fromBufferAttribute(r,c),s.add(g),f.add(g),u.add(g),r.setXYZ(E,s.x,s.y,s.z),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(c,u.x,u.y,u.z)}else for(let m=0,v=t.count;m<v;m+=3)n.fromBufferAttribute(t,m+0),o.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),g.subVectors(a,o),S.subVectors(n,o),g.cross(S),r.setXYZ(m+0,g.x,g.y,g.z),r.setXYZ(m+1,g.x,g.y,g.z),r.setXYZ(m+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(s,f){let u=s.array,g=s.itemSize,S=s.normalized,m=new u.constructor(f.length*g),v=0,E=0;for(let w=0,c=f.length;w<c;w++){s.isInterleavedBufferAttribute?v=f[w]*s.data.stride+s.offset:v=f[w]*g;for(let l=0;l<g;l++)m[E++]=u[v++]}return new vt(m,g,S)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,r=this.index.array,n=this.attributes;for(let s in n){let f=n[s],u=e(f,r);t.setAttribute(s,u)}let o=this.morphAttributes;for(let s in o){let f=[],u=o[s];for(let g=0,S=u.length;g<S;g++){let m=u[g],v=e(m,r);f.push(v)}t.morphAttributes[s]=f}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let s=0,f=a.length;s<f;s++){let u=a[s];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let u in f)f[u]!==void 0&&(e[u]=f[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let r=this.attributes;for(let f in r){let u=r[f];e.data.attributes[f]=u.toJSON(e.data)}let n={},o=!1;for(let f in this.morphAttributes){let u=this.morphAttributes[f],g=[];for(let S=0,m=u.length;S<m;S++){let v=u[S];g.push(v.toJSON(e.data))}g.length>0&&(n[f]=g,o=!0)}o&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let n=e.attributes;for(let u in n){let g=n[u];this.setAttribute(u,g.clone(t))}let o=e.morphAttributes;for(let u in o){let g=[],S=o[u];for(let m=0,v=S.length;m<v;m++)g.push(S[m].clone(t));this.morphAttributes[u]=g}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,g=a.length;u<g;u++){let S=a[u];this.addGroup(S.start,S.count,S.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fo,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let n=0,o=this.stride;n<o;n++)this.array[e+n]=t.array[r+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let r=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(r,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let r={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return r.usage=this.usage,r}};function Dl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Yt=new N,Kn=class i{constructor(e,t,r,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=n,this._normalizationScale=e!==void 0?Bo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=n,this}setXYZW(e,t,r,n,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),n=this._normalize(n),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=n,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Ir("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[n+o])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ir("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[n+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Go(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zo(e,this.data.array)}};var ns=new N,xh=new N,Sh=new De,ni=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,n){return this.normal.set(e,t,r),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let n=ns.subVectors(r,t).cross(xh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let n=e.delta(ns),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/o;return r===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||Sh.getNormalMatrix(e),n=this.coplanarPoint(ns).applyMatrix4(e),o=this.normal.applyMatrix3(r).normalize();return this.constant=-n.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var Mh=0,Vt=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=ki,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=mo,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=fn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){Ae(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ae(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(r):n&&n.isVector2&&r&&r.isVector2||n&&n.isEuler&&r&&r.isEuler||n&&n.isVector3&&r&&r.isVector3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function n(o){let a=[];for(let s in o){let f=o[s];delete f.metadata,a.push(f)}return a}if(t){let o=n(e.textures),a=n(e.images);o.length>0&&(r.textures=o),a.length>0&&(r.images=a)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new ni().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Se().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let n=t.length;r=new Array(n);for(let o=0;o!==n;++o)r[o]=t[o].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var pr=class extends Vt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var Xr,Zn=new N,qr=new N,Yr=new N,Kr=new Se,Jn=new Se,Ul=new Ge,Jo=new N,$n=new N,$o=new N,Il=new Se,os=new Se,Nl=new Se,Qn=class extends pt{constructor(e=new pr){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new it;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Zo(t,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new Kn(r,3,0,!1)),Xr.setAttribute("uv",new Kn(r,2,3,!1))}this.geometry=Xr,this.material=e,this.center=new Se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),Ul.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Yr.z);let r=this.material.rotation,n,o;r!==0&&(o=Math.cos(r),n=Math.sin(r));let a=this.center;Qo(Jo.set(-.5,-.5,0),Yr,a,qr,n,o),Qo($n.set(.5,-.5,0),Yr,a,qr,n,o),Qo($o.set(.5,.5,0),Yr,a,qr,n,o),Il.set(0,0),os.set(1,0),Nl.set(1,1);let s=e.ray.intersectTriangle(Jo,$n,$o,!1,Zn);if(s===null&&(Qo($n.set(-.5,.5,0),Yr,a,qr,n,o),os.set(0,1),s=e.ray.intersectTriangle(Jo,$o,$n,!1,Zn),s===null))return;let f=e.ray.origin.distanceTo(Zn);f<e.near||f>e.far||t.push({distance:f,point:Zn.clone(),uv:Li.getInterpolation(Zn,Jo,$n,$o,Il,os,Nl,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Qo(i,e,t,r,n,o){Kr.subVectors(i,t).addScalar(.5).multiply(r),n!==void 0?(Jn.x=o*Kr.x-n*Kr.y,Jn.y=n*Kr.x+o*Kr.y):Jn.copy(Kr),i.copy(e),i.x+=Jn.x,i.y+=Jn.y,i.applyMatrix4(Ul)}var Oi=new N,as=new N,jo=new N,ea=new N,Zr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,r,n){as.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),ea.copy(this.origin).sub(as);let o=e.distanceTo(t)*.5,a=-this.direction.dot(jo),s=ea.dot(this.direction),f=-ea.dot(jo),u=ea.lengthSq(),g=Math.abs(1-a*a),S,m,v,E;if(g>0)if(S=a*f-s,m=a*s-f,E=o*g,S>=0)if(m>=-E)if(m<=E){let w=1/g;S*=w,m*=w,v=S*(S+a*m+2*s)+m*(a*S+m+2*f)+u}else m=o,S=Math.max(0,-(a*m+s)),v=-S*S+m*(m+2*f)+u;else m=-o,S=Math.max(0,-(a*m+s)),v=-S*S+m*(m+2*f)+u;else m<=-E?(S=Math.max(0,-(-a*o+s)),m=S>0?-o:Math.min(Math.max(-o,-f),o),v=-S*S+m*(m+2*f)+u):m<=E?(S=0,m=Math.min(Math.max(-o,-f),o),v=m*(m+2*f)+u):(S=Math.max(0,-(a*o+s)),m=S>0?o:Math.min(Math.max(-o,-f),o),v=-S*S+m*(m+2*f)+u);else m=a>0?-o:o,S=Math.max(0,-(a*m+s)),v=-S*S+m*(m+2*f)+u;return r&&r.copy(this.origin).addScaledVector(this.direction,S),n&&n.copy(as).addScaledVector(jo,m),v}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let r=Oi.dot(this.direction),n=Oi.dot(Oi)-r*r,o=e.radius*e.radius;if(n>o)return null;let a=Math.sqrt(o-n),s=r-a,f=r+a;return f<0?null:s<0?this.at(f,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,n,o,a,s,f,u=1/this.direction.x,g=1/this.direction.y,S=1/this.direction.z,m=this.origin;return u>=0?(r=(e.min.x-m.x)*u,n=(e.max.x-m.x)*u):(r=(e.max.x-m.x)*u,n=(e.min.x-m.x)*u),g>=0?(o=(e.min.y-m.y)*g,a=(e.max.y-m.y)*g):(o=(e.max.y-m.y)*g,a=(e.min.y-m.y)*g),r>a||o>n||((o>r||isNaN(r))&&(r=o),(a<n||isNaN(n))&&(n=a),S>=0?(s=(e.min.z-m.z)*S,f=(e.max.z-m.z)*S):(s=(e.max.z-m.z)*S,f=(e.min.z-m.z)*S),r>f||s>n)||((s>r||r!==r)&&(r=s),(f<n||n!==n)&&(n=f),n<0)?null:this.at(r>=0?r:n,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,r,n,o){let a=this.origin,s=this.direction,f=s.x,u=s.y,g=s.z,S=e.x-a.x,m=e.y-a.y,v=e.z-a.z,E=t.x-a.x,w=t.y-a.y,c=t.z-a.z,l=r.x-a.x,h=r.y-a.y,T=r.z-a.z,x=Math.abs(f),A=Math.abs(u),b=Math.abs(g),d,M,D,C,U,O,F,P,K,q,B,j;if(x>=A&&x>=b?(D=f,O=S,K=E,j=l,f>=0?(d=u,M=g,C=m,U=v,F=w,P=c,q=h,B=T):(d=g,M=u,C=v,U=m,F=c,P=w,q=T,B=h)):A>=b?(D=u,O=m,K=w,j=h,u>=0?(d=g,M=f,C=v,U=S,F=c,P=E,q=T,B=l):(d=f,M=g,C=S,U=v,F=E,P=c,q=l,B=T)):(D=g,O=v,K=c,j=T,g>=0?(d=f,M=u,C=S,U=m,F=E,P=w,q=l,B=h):(d=u,M=f,C=m,U=S,F=w,P=E,q=h,B=l)),D===0)return null;let V=d/D,Q=M/D,ee=1/D,Ee=C-V*O,Pe=U-Q*O,X=F-V*K,le=P-Q*K,ge=q-V*j,re=B-Q*j,te=ge*le-re*X,xe=Ee*re-Pe*ge,He=X*Pe-le*Ee;if(n){if(te<0||xe<0||He<0)return null}else if((te<0||xe<0||He<0)&&(te>0||xe>0||He>0))return null;let Me=te+xe+He;if(Me===0)return null;let ke=ee*(te*O+xe*K+He*j);return(Me>0?ke<0:ke>0)?null:this.at(ke/Me,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var bi=class extends Vt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Fl=new Ge,mr=new Zr,ta=new ii,Ol=new N,ia=new N,ra=new N,na=new N,ss=new N,oa=new N,Bl=new N,aa=new N,Ze=class extends pt{constructor(e=new it,t=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let n=t[r[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=n.length;o<a;o++){let s=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){let r=this.geometry,n=r.attributes.position,o=r.morphAttributes.position,a=r.morphTargetsRelative;t.fromBufferAttribute(n,e);let s=this.morphTargetInfluences;if(o&&s){oa.set(0,0,0);for(let f=0,u=o.length;f<u;f++){let g=s[f],S=o[f];g!==0&&(ss.fromBufferAttribute(S,e),a?oa.addScaledVector(ss,g):oa.addScaledVector(ss.sub(t),g))}t.add(oa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,n=this.material,o=this.matrixWorld;n!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ta.copy(r.boundingSphere),ta.applyMatrix4(o),mr.copy(e.ray).recast(e.near),!(ta.containsPoint(mr.origin)===!1&&(mr.intersectSphere(ta,Ol)===null||mr.origin.distanceToSquared(Ol)>(e.far-e.near)**2))&&(Fl.copy(o).invert(),mr.copy(e.ray).applyMatrix4(Fl),!(r.boundingBox!==null&&mr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,r){let n,o=this.geometry,a=this.material,s=o.index,f=o.attributes.position,u=o.attributes.uv,g=o.attributes.uv1,S=o.attributes.normal,m=o.groups,v=o.drawRange;if(s!==null)if(Array.isArray(a))for(let E=0,w=m.length;E<w;E++){let c=m[E],l=a[c.materialIndex],h=Math.max(c.start,v.start),T=Math.min(s.count,Math.min(c.start+c.count,v.start+v.count));for(let x=h,A=T;x<A;x+=3){let b=s.getX(x),d=s.getX(x+1),M=s.getX(x+2);n=sa(this,l,e,r,u,g,S,b,d,M),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=c.materialIndex,t.push(n))}}else{let E=Math.max(0,v.start),w=Math.min(s.count,v.start+v.count);for(let c=E,l=w;c<l;c+=3){let h=s.getX(c),T=s.getX(c+1),x=s.getX(c+2);n=sa(this,a,e,r,u,g,S,h,T,x),n&&(n.faceIndex=Math.floor(c/3),t.push(n))}}else if(f!==void 0)if(Array.isArray(a))for(let E=0,w=m.length;E<w;E++){let c=m[E],l=a[c.materialIndex],h=Math.max(c.start,v.start),T=Math.min(f.count,Math.min(c.start+c.count,v.start+v.count));for(let x=h,A=T;x<A;x+=3){let b=x,d=x+1,M=x+2;n=sa(this,l,e,r,u,g,S,b,d,M),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=c.materialIndex,t.push(n))}}else{let E=Math.max(0,v.start),w=Math.min(f.count,v.start+v.count);for(let c=E,l=w;c<l;c+=3){let h=c,T=c+1,x=c+2;n=sa(this,a,e,r,u,g,S,h,T,x),n&&(n.faceIndex=Math.floor(c/3),t.push(n))}}}};function Eh(i,e,t,r,n,o,a,s){let f;if(e.side===ot?f=r.intersectTriangle(a,o,n,!0,s):f=r.intersectTriangle(n,o,a,e.side===ci,s),f===null)return null;aa.copy(s),aa.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(aa);return u<t.near||u>t.far?null:{distance:u,point:aa.clone(),object:i}}function sa(i,e,t,r,n,o,a,s,f,u){i.getVertexPosition(s,ia),i.getVertexPosition(f,ra),i.getVertexPosition(u,na);let g=Eh(i,e,t,r,ia,ra,na,Bl);if(g){let S=new N;Li.getBarycoord(Bl,ia,ra,na,S),n&&(g.uv=Li.getInterpolatedAttribute(n,s,f,u,S,new Se)),o&&(g.uv1=Li.getInterpolatedAttribute(o,s,f,u,S,new Se)),a&&(g.normal=Li.getInterpolatedAttribute(a,s,f,u,S,new N),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));let m={a:s,b:f,c:u,normal:new N,materialIndex:0};Li.getNormal(ia,ra,na,m.normal),g.face=m,g.barycoord=S}return g}var Bi=class extends at{constructor(e=null,t=1,r=1,n,o,a,s,f,u=ft,g=ft,S,m){super(null,a,s,f,u,g,n,o,S,m),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class extends vt{constructor(e,t,r,n=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Jr=new Ge,Gl=new Ge,la=[],zl=new hi,Th=new Ge,eo=new Ze,to=new ii,Kt=class extends Ze{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<r;n++)this.setMatrixAt(n,Th)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Jr),zl.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(zl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Jr),to.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,n=this.morphTexture.source.data.data,o=r.length+1,a=e*o+1;for(let s=0;s<r.length;s++)r[s]=n[a+s]}raycast(e,t){let r=this.matrixWorld,n=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(r),e.ray.intersectsSphere(to)!==!1))for(let o=0;o<n;o++){this.getMatrixAt(o,Jr),Gl.multiplyMatrices(r,Jr),eo.matrixWorld=Gl,eo.raycast(e,la);for(let a=0,s=la.length;a<s;a++){let f=la[a];f.instanceId=o,f.object=this,t.push(f)}la.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let r=t.morphTargetInfluences,n=r.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(n*this.count),n,this.count,qi,bt));let o=this.morphTexture.source.data.data,a=0;for(let u=0;u<r.length;u++)a+=r[u];let s=this.geometry.morphTargetsRelative?1:1-a,f=n*e;return o[f]=s,o.set(r,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var gr=new ii,bh=new Se(.5,.5),ca=new N,yi=class{constructor(e=new ni,t=new ni,r=new ni,n=new ni,o=new ni,a=new ni){this.planes=[e,t,r,n,o,a]}set(e,t,r,n,o,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(n),s[4].copy(o),s[5].copy(a),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ci,r=!1){let n=this.planes,o=e.elements,a=o[0],s=o[1],f=o[2],u=o[3],g=o[4],S=o[5],m=o[6],v=o[7],E=o[8],w=o[9],c=o[10],l=o[11],h=o[12],T=o[13],x=o[14],A=o[15];if(n[0].setComponents(u-a,v-g,l-E,A-h).normalize(),n[1].setComponents(u+a,v+g,l+E,A+h).normalize(),n[2].setComponents(u+s,v+S,l+w,A+T).normalize(),n[3].setComponents(u-s,v-S,l-w,A-T).normalize(),r)n[4].setComponents(f,m,c,x).normalize(),n[5].setComponents(u-f,v-m,l-c,A-x).normalize();else if(n[4].setComponents(u-f,v-m,l-c,A-x).normalize(),t===Ci)n[5].setComponents(u+f,v+m,l+c,A+x).normalize();else if(t===Dr)n[5].setComponents(f,m,c,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){gr.center.set(0,0,0);let t=bh.distanceTo(e.center);return gr.radius=.7071067811865476+t,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){let t=this.planes,r=e.center,n=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(r)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let n=t[r];if(ca.x=n.normal.x>0?e.max.x:e.min.x,ca.y=n.normal.y>0?e.max.y:e.min.y,ca.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hl=new Ge,fa=class i{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,r=this._frustums;for(let n=0;n<t.length;n++){let o=t[n];Hl.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),r[n]===void 0&&(r[n]=new yi),r[n].setFromProjectionMatrix(Hl,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,r=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new yi),t[n].copy(r[n]);return this._count=e._count,this}clone(){return new i().copy(this)}};var da=class extends Vt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}};var pa=new N,ma=new N,Vl=new Ge,io=new Zr,ua=new ii,ls=new N,kl=new N,ga=class extends pt{constructor(e=new it,t=new da){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[0];for(let n=1,o=t.count;n<o;n++)pa.fromBufferAttribute(t,n-1),ma.fromBufferAttribute(t,n),r[n]=r[n-1],r[n]+=pa.distanceTo(ma);e.setAttribute("lineDistance",new Ke(r,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,n=this.matrixWorld,o=e.params.Line.threshold,a=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),ua.copy(r.boundingSphere),ua.applyMatrix4(n),ua.radius+=o,e.ray.intersectsSphere(ua)===!1)return;Vl.copy(n).invert(),io.copy(e.ray).applyMatrix4(Vl);let s=o/((this.scale.x+this.scale.y+this.scale.z)/3),f=s*s,u=this.isLineSegments?2:1,g=r.index,m=r.attributes.position;if(g!==null){let v=Math.max(0,a.start),E=Math.min(g.count,a.start+a.count);for(let w=v,c=E-1;w<c;w+=u){let l=g.getX(w),h=g.getX(w+1),T=ha(this,e,io,f,l,h,w);T&&t.push(T)}if(this.isLineLoop){let w=g.getX(E-1),c=g.getX(v),l=ha(this,e,io,f,w,c,E-1);l&&t.push(l)}}else{let v=Math.max(0,a.start),E=Math.min(m.count,a.start+a.count);for(let w=v,c=E-1;w<c;w+=u){let l=ha(this,e,io,f,w,w+1,w);l&&t.push(l)}if(this.isLineLoop){let w=ha(this,e,io,f,E-1,v,E-1);w&&t.push(w)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let n=t[r[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=n.length;o<a;o++){let s=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}};function ha(i,e,t,r,n,o,a){let s=i.geometry.attributes.position;if(pa.fromBufferAttribute(s,n),ma.fromBufferAttribute(s,o),t.distanceSqToSegment(pa,ma,ls,kl)>r)return;ls.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(ls);if(!(u<e.near||u>e.far))return{distance:u,point:kl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Wl=new N,Xl=new N,ro=class extends ga{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[];for(let n=0,o=t.count;n<o;n+=2)Wl.fromBufferAttribute(t,n),Xl.fromBufferAttribute(t,n+1),r[n]=n===0?0:r[n-1],r[n+1]=r[n]+Wl.distanceTo(Xl);e.setAttribute("lineDistance",new Ke(r,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $r=class extends at{constructor(e=[],t=Ri,r,n,o,a,s,f,u,g){super(e,t,r,n,o,a,s,f,u,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var mi=class extends at{constructor(e,t,r,n,o,a,s,f,u){super(e,t,r,n,o,a,s,f,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ut=class extends at{constructor(e,t,r=Lt,n,o,a,s=ft,f=ft,u,g=$t,S=1){if(g!==$t&&g!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:S};super(m,n,o,a,s,f,g,r,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}};var Qr=class extends Ut{constructor(e,t=Lt,r=Ri,n,o,a=ft,s=ft,f,u=$t){let g={width:e,height:e,depth:1},S=[g,g,g,g,g,g];super(e,e,t,r,n,o,a,s,f,u),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}};var jr=class extends at{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var $i=class i extends it{constructor(e=1,t=1,r=1,n=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:n,heightSegments:o,depthSegments:a};let s=this;n=Math.floor(n),o=Math.floor(o),a=Math.floor(a);let f=[],u=[],g=[],S=[],m=0,v=0;E("z","y","x",-1,-1,r,t,e,a,o,0),E("z","y","x",1,-1,r,t,-e,a,o,1),E("x","z","y",1,1,e,r,t,n,a,2),E("x","z","y",1,-1,e,r,-t,n,a,3),E("x","y","z",1,-1,e,t,r,n,o,4),E("x","y","z",-1,-1,e,t,-r,n,o,5),this.setIndex(f),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(g,3)),this.setAttribute("uv",new Ke(S,2));function E(w,c,l,h,T,x,A,b,d,M,D){let C=x/d,U=A/M,O=x/2,F=A/2,P=b/2,K=d+1,q=M+1,B=0,j=0,V=new N;for(let Q=0;Q<q;Q++){let ee=Q*U-F;for(let Ee=0;Ee<K;Ee++){let Pe=Ee*C-O;V[w]=Pe*h,V[c]=ee*T,V[l]=P,u.push(V.x,V.y,V.z),V[w]=0,V[c]=0,V[l]=b>0?1:-1,g.push(V.x,V.y,V.z),S.push(Ee/d),S.push(1-Q/M),B+=1}}for(let Q=0;Q<M;Q++)for(let ee=0;ee<d;ee++){let Ee=m+ee+K*Q,Pe=m+ee+K*(Q+1),X=m+(ee+1)+K*(Q+1),le=m+(ee+1)+K*Q;f.push(Ee,Pe,le),f.push(Pe,X,le),j+=6}s.addGroup(v,j,D),v+=j,m+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _a=class i extends it{constructor(e=1,t=1,r=1,n=32,o=1,a=!1,s=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:n,heightSegments:o,openEnded:a,thetaStart:s,thetaLength:f};let u=this;n=Math.floor(n),o=Math.floor(o);let g=[],S=[],m=[],v=[],E=0,w=[],c=r/2,l=0;h(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(g),this.setAttribute("position",new Ke(S,3)),this.setAttribute("normal",new Ke(m,3)),this.setAttribute("uv",new Ke(v,2));function h(){let x=new N,A=new N,b=0,d=(t-e)/r;for(let M=0;M<=o;M++){let D=[],C=M/o,U=C*(t-e)+e;for(let O=0;O<=n;O++){let F=O/n,P=F*f+s,K=Math.sin(P),q=Math.cos(P);A.x=U*K,A.y=-C*r+c,A.z=U*q,S.push(A.x,A.y,A.z),x.set(K,d,q).normalize(),m.push(x.x,x.y,x.z),v.push(F,1-C),D.push(E++)}w.push(D)}for(let M=0;M<n;M++)for(let D=0;D<o;D++){let C=w[D][M],U=w[D+1][M],O=w[D+1][M+1],F=w[D][M+1];(e>0||D!==0)&&(g.push(C,U,F),b+=3),(t>0||D!==o-1)&&(g.push(U,O,F),b+=3)}u.addGroup(l,b,0),l+=b}function T(x){let A=E,b=new Se,d=new N,M=0,D=x===!0?e:t,C=x===!0?1:-1;for(let O=1;O<=n;O++)S.push(0,c*C,0),m.push(0,C,0),v.push(.5,.5),E++;let U=E;for(let O=0;O<=n;O++){let P=O/n*f+s,K=Math.cos(P),q=Math.sin(P);d.x=D*q,d.y=c*C,d.z=D*K,S.push(d.x,d.y,d.z),m.push(0,C,0),b.x=K*.5+.5,b.y=q*.5*C+.5,v.push(b.x,b.y),E++}for(let O=0;O<n;O++){let F=A+O,P=U+O;x===!0?g.push(P,P+1,F):g.push(P+1,P,F),M+=3}u.addGroup(l,M,x===!0?1:2),l+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var va=class i extends _a{constructor(e=1,t=1,r=32,n=1,o=!1,a=0,s=Math.PI*2){super(0,e,t,r,n,o,a,s),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:n,openEnded:o,thetaStart:a,thetaLength:s}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var en=class i extends it{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,r=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:n},t=Math.floor(t),n=It(n,0,Math.PI*2);let o=[],a=[],s=[],f=[],u=[],g=1/t,S=new N,m=new Se,v=new N,E=new N,w=new N,c=0,l=0;for(let h=0;h<=e.length-1;h++)switch(h){case 0:c=e[h+1].x-e[h].x,l=e[h+1].y-e[h].y,v.x=l*1,v.y=-c,v.z=l*0,w.copy(v),v.normalize(),f.push(v.x,v.y,v.z);break;case e.length-1:w.normalize(),f.push(w.x,w.y,w.z);break;default:c=e[h+1].x-e[h].x,l=e[h+1].y-e[h].y,v.x=l*1,v.y=-c,v.z=l*0,E.copy(v),v.x+=w.x,v.y+=w.y,v.z+=w.z,v.normalize(),f.push(v.x,v.y,v.z),w.copy(E)}for(let h=0;h<=t;h++){let T=r+h*g*n,x=Math.sin(T),A=Math.cos(T);for(let b=0;b<=e.length-1;b++){S.x=e[b].x*x,S.y=e[b].y,S.z=e[b].x*A,a.push(S.x,S.y,S.z),m.x=h/t,m.y=b/(e.length-1),s.push(m.x,m.y);let d=f[3*b+0]*x,M=f[3*b+1],D=f[3*b+0]*A;u.push(d,M,D)}}for(let h=0;h<t;h++)for(let T=0;T<e.length-1;T++){let x=T+h*e.length,A=x,b=x+e.length,d=x+e.length+1,M=x+1;o.push(A,b,M),o.push(d,M,b)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(s,2)),this.setAttribute("normal",new Ke(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var yt=class i extends it{constructor(e=1,t=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:n};let o=e/2,a=t/2,s=Math.floor(r),f=Math.floor(n),u=s+1,g=f+1,S=e/s,m=t/f,v=[],E=[],w=[],c=[];for(let l=0;l<g;l++){let h=l*m-a;for(let T=0;T<u;T++){let x=T*S-o;E.push(x,-h,0),w.push(0,0,1),c.push(T/s),c.push(1-l/f)}}for(let l=0;l<f;l++)for(let h=0;h<s;h++){let T=h+u*l,x=h+u*(l+1),A=h+1+u*(l+1),b=h+1+u*l;v.push(T,x,b),v.push(x,A,b)}this.setIndex(v),this.setAttribute("position",new Ke(E,3)),this.setAttribute("normal",new Ke(w,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xa=class i extends it{constructor(e=1,t=.4,r=12,n=48,o=Math.PI*2,a=0,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:n,arc:o,thetaStart:a,thetaLength:s},r=Math.floor(r),n=Math.floor(n);let f=[],u=[],g=[],S=[],m=new N,v=new N,E=new N;for(let w=0;w<=r;w++){let c=a+w/r*s;for(let l=0;l<=n;l++){let h=l/n*o;v.x=(e+t*Math.cos(c))*Math.cos(h),v.y=(e+t*Math.cos(c))*Math.sin(h),v.z=t*Math.sin(c),u.push(v.x,v.y,v.z),m.x=e*Math.cos(h),m.y=e*Math.sin(h),E.subVectors(v,m).normalize(),g.push(E.x,E.y,E.z),S.push(l/n),S.push(w/r)}}for(let w=1;w<=r;w++)for(let c=1;c<=n;c++){let l=(n+1)*w+c-1,h=(n+1)*(w-1)+c-1,T=(n+1)*(w-1)+c,x=(n+1)*w+c;f.push(l,h,x),f.push(h,T,x)}this.setIndex(f),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(g,3)),this.setAttribute("uv",new Ke(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Gi(i){let e={};for(let t in i){e[t]={};for(let r in i[t]){let n=i[t][r];if(ql(n))n.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=n.clone();else if(Array.isArray(n))if(ql(n[0])){let o=[];for(let a=0,s=n.length;a<s;a++)o[a]=n[a].clone();e[t][r]=o}else e[t][r]=n.slice();else e[t][r]=n}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let r=Gi(i[t]);for(let n in r)e[n]=r[n]}return e}function ql(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yl(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sa(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Fe.workingColorSpace}var Kl={clone:Gi,merge:kt};var Zl=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Jl=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var Je=class extends Vt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zl,this.fragmentShader=Jl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=Yl(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let n in this.extensions)this.extensions[n]===!0&&(r[n]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let n=e.uniforms[r];switch(this.uniforms[r]={},n.type){case"t":this.uniforms[r].value=t[n.value]||null;break;case"c":this.uniforms[r].value=new Re().setHex(n.value);break;case"v2":this.uniforms[r].value=new Se().fromArray(n.value);break;case"v3":this.uniforms[r].value=new N().fromArray(n.value);break;case"v4":this.uniforms[r].value=new Qe().fromArray(n.value);break;case"m3":this.uniforms[r].value=new De().fromArray(n.value);break;case"m4":this.uniforms[r].value=new Ge().fromArray(n.value);break;default:this.uniforms[r].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};var Ma=class extends Je{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var tn=class extends Vt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kn,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ea=class extends Vt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var Ta=class extends Vt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var ba={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&($l(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!$l(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $l(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var cs=class{constructor(e,t,r){let n=this,o=!1,a=0,s=0,f,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(g){s++,o===!1&&n.onStart!==void 0&&n.onStart(g,a,s),o=!0},this.itemEnd=function(g){a++,n.onProgress!==void 0&&n.onProgress(g,a,s),a===s&&(o=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(g){n.onError!==void 0&&n.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),f?f(g):g},this.setURLModifier=function(g){return f=g,this},this.addHandler=function(g,S){return u.push(g,S),this},this.removeHandler=function(g){let S=u.indexOf(g);return S!==-1&&u.splice(S,2),this},this.getHandler=function(g){for(let S=0,m=u.length;S<m;S+=2){let v=u[S],E=u[S+1];if(v.global&&(v.lastIndex=0),v.test(g))return E}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ql=new cs;var _r=class{constructor(e){this.manager=e!==void 0?e:Ql,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(n,o){r.load(e,n,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_r.DEFAULT_MATERIAL_NAME="__DEFAULT";var rn=new WeakMap,ya=class extends _r{constructor(e){super(e)}load(e,t,r,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,a=ba.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(a),o.manager.itemEnd(e)},0);else{let S=rn.get(a);S===void 0&&(S=[],rn.set(a,S)),S.push({onLoad:t,onError:n})}return a}let s=cr("img");function f(){g(),t&&t(this);let S=rn.get(this)||[];for(let m=0;m<S.length;m++){let v=S[m];v.onLoad&&v.onLoad(this)}rn.delete(this),o.manager.itemEnd(e)}function u(S){g(),n&&n(S),ba.remove(`image:${e}`);let m=rn.get(this)||[];for(let v=0;v<m.length;v++){let E=m[v];E.onError&&E.onError(S)}rn.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function g(){s.removeEventListener("load",f,!1),s.removeEventListener("error",u,!1)}return s.addEventListener("load",f,!1),s.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),ba.add(`image:${e}`,s),o.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}};var Qi=class extends _r{constructor(e){super(e)}load(e,t,r,n){let o=new at,a=new ya(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(s){o.image=s,o.needsUpdate=!0,t!==void 0&&t(o)},r,n),o}};var nn=class extends pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var fs=new Ge,jl=new N,ec=new N,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=gt,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yi,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;jl.setFromMatrixPosition(e.matrixWorld),t.position.copy(jl),ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ec),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,n){fs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(fs,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,a=n?n.z/o.x:1,s=n?n.w/o.y:1,f=n?n.x/o.x:0,u=n?n.y/o.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*a,0,0,.5*a+f,0,.5*s,0,.5*s+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+f,0,.5*s,0,.5*s+u,0,0,.5,.5,0,0,0,1),t.multiply(fs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zi=class extends wl{constructor(e=-1,t=1,r=1,n=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=n,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,n,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=n,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,n=(this.top+this.bottom)/2,o=r-e,a=r+e,s=n+t,f=n-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,a=o+u*this.view.width,s-=g*this.view.offsetY,f=s-g*this.view.height}this.projectionMatrix.makeOrthographic(o,a,s,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var wa=class extends Aa{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var on=class extends nn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new wa}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var no=class extends nn{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var an=-90,sn=1,vr=class extends pt{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new St(an,sn,e,t);n.layers=this.layers,this.add(n);let o=new St(an,sn,e,t);o.layers=this.layers,this.add(o);let a=new St(an,sn,e,t);a.layers=this.layers,this.add(a);let s=new St(an,sn,e,t);s.layers=this.layers,this.add(s);let f=new St(an,sn,e,t);f.layers=this.layers,this.add(f);let u=new St(an,sn,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,n,o,a,s,f]=t;for(let u of t)this.remove(u);if(e===Ci)r.up.set(0,1,0),r.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Dr)r.up.set(0,-1,0),r.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,a,s,f,u,g]=this.children,S=e.getRenderTarget(),m=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;let w=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let c=!1;e.isWebGLRenderer===!0?c=e.state.buffers.depth.getReversed():c=e.reversedDepthBuffer,e.setRenderTarget(r,0,n),c&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(r,1,n),c&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(r,2,n),c&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(r,3,n),c&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,4,n),c&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),r.texture.mipmapsAutoUpdate=w,e.setRenderTarget(r,5,n),c&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(S,m,v),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}};var Ra=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};function ds(i,e,t,r){let n=yh(r);switch(t){case Lo:return i*e;case qi:return i*e/n.components*n.byteLength;case br:return i*e/n.components*n.byteLength;case ti:return i*e*2/n.components*n.byteLength;case yr:return i*e*2/n.components*n.byteLength;case Do:return i*e*3/n.components*n.byteLength;case zt:return i*e*4/n.components*n.byteLength;case Ar:return i*e*4/n.components*n.byteLength;case wr:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pn:case gn:return Math.max(i,16)*Math.max(e,8)/4;case hn:case mn:return Math.max(i,8)*Math.max(e,8)/2;case _n:case vn:case Sn:case Mn:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xn:case or:case En:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tn:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bn:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yn:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case An:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wn:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rn:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cn:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pn:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ln:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dn:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case In:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nn:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Un:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fn:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case On:case Bn:case Gn:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zn:case Hn:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ar:case Vn:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yh(i){switch(i){case gt:case wo:return{byteLength:1,components:1};case jt:case Ro:case Dt:return{byteLength:2,components:1};case Er:case Tr:return{byteLength:2,components:4};case Lt:case Mr:case bt:return{byteLength:4,components:1};case Co:case Po:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ca(){let i=null,e=!1,t=null,r=null;function n(o,a){r=i.requestAnimationFrame(n),t(o,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(r=i.requestAnimationFrame(n),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function tc(i){let e=new WeakMap;function t(s,f){let u=s.array,g=s.usage,S=u.byteLength,m=i.createBuffer();i.bindBuffer(f,m),i.bufferData(f,u,g),s.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)s.isFloat16BufferAttribute?v=i.HALF_FLOAT:v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:s.version,size:S}}function r(s,f,u){let g=f.array,S=f.updateRanges;if(i.bindBuffer(u,s),S.length===0)i.bufferSubData(u,0,g);else{S.sort((v,E)=>v.start-E.start);let m=0;for(let v=1;v<S.length;v++){let E=S[m],w=S[v];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++m,S[m]=w)}S.length=m+1;for(let v=0,E=S.length;v<E;v++){let w=S[v];i.bufferSubData(u,w.start*g.BYTES_PER_ELEMENT,g,w.start,w.count)}f.clearUpdateRanges()}f.onUploadCallback()}function n(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);let f=e.get(s);f&&(i.deleteBuffer(f.buffer),e.delete(s))}function a(s,f){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let g=e.get(s);(!g||g.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let u=e.get(s);if(u===void 0)e.set(s,t(s,f));else if(u.version<s.version){if(u.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,s,f),u.version=s.version}}return{get:n,remove:o,update:a}}var ic=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var rc=`
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (\u03B1\u03C4)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids \u03B1\u03C4 == 0. Could also do \u03B1\u03C4 =1-\u03B1\u03C4
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`;var nc=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var oc=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var ac=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var sc=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var lc=`
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;

	reflectedLight.indirectDiffuse *= ambientOcclusion;

	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_ENVMAP ) && defined( STANDARD )

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );

		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );

	#endif

#endif
`;var cc=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var fc=`
#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif

	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {

		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );

	}

	float getIndirectIndex( const in int i ) {

		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );

	}

#endif

#ifdef USE_BATCHING_COLOR

	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {

		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );

	}

#endif
`;var dc=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var uc=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var hc=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var pc=`

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
	return 0.25;

}

float D_BlinnPhong( const in float shininess, const in float dotNH ) {

	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );

}

vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( specularColor, 1.0, dotVH );

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`;var mc=`

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;

		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;

	}

	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`;var gc=`
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`;var _c=`
#if NUM_CLIPPING_PLANES > 0

	vec4 plane;

	#ifdef ALPHA_TO_COVERAGE

		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			if ( clipOpacity == 0.0 ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			float unionClipOpacity = 1.0;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			}
			#pragma unroll_loop_end

			clipOpacity *= 1.0 - unionClipOpacity;

		#endif

		diffuseColor.a *= clipOpacity;

		if ( diffuseColor.a == 0.0 ) discard;

	#else

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			bool clipped = true;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;

			}
			#pragma unroll_loop_end

			if ( clipped ) discard;

		#endif

	#endif

#endif
`;var vc=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var xc=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var Sc=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var Mc=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`;var Ec=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`;var Tc=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`;var bc=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	vColor = vec4( 1.0 );

#endif

#ifdef USE_COLOR_ALPHA

	vColor *= color;

#elif defined( USE_COLOR )

	vColor.rgb *= color;

#endif

#ifdef USE_INSTANCING_COLOR

	vColor.rgb *= instanceColor.rgb;

#endif

#ifdef USE_BATCHING_COLOR

	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );

#endif
`;var yc=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
highp float rand( const in vec2 uv ) {

	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );

	return fract( sin( sn ) * c );

}

#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif

struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};

struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};

#ifdef USE_ALPHAHASH

	varying vec3 vPosition;

#endif

vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

}

#define inverseTransformDirection transformDirectionByInverseViewMatrix // @deprecated r185

vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );

}

vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`;var Ac=`

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = im * transformedTangent;

	#endif

#endif

transformedNormal = normalMatrix * transformedNormal;

#ifdef FLIP_SIDED

	transformedNormal = - transformedNormal;

#endif

#ifdef USE_TANGENT

	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;

#endif
`;var wc=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var Rc=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var Cc=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var Pc=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var Lc=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var Dc=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var Ic=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vec3 reflectVec = reflect( cameraToFrag, worldNormal );

		#else

			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );

		#endif

	#else

		vec3 reflectVec = vReflect;

	#endif

	#ifdef ENVMAP_TYPE_CUBE

		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );

		#ifdef ENVMAP_BLENDING_MULTIPLY

			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );

		#elif defined( ENVMAP_BLENDING_MIX )

			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );

		#elif defined( ENVMAP_BLENDING_ADD )

			outgoingLight += envColor.xyz * specularStrength * reflectivity;

		#endif

	#endif

#endif
`;var Nc=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;

	#ifdef ENVMAP_TYPE_PMREM

		// Invert PMREMGenerator.lodToRoughness(). Matches Filament's perceptualRoughnessToLod().
		// https://github.com/google/filament/blob/main/shaders/src/surface_light_indirect.fs
		float roughnessToMip( const in float roughness ) {

			float r = clamp( roughness, 0.0, 1.0 );

			return ENVMAP_MAX_LOD * r * ( 2.0 - r );

		}

	#endif

#endif
`;var Uc=`
#ifdef USE_ENVMAP

	uniform float reflectivity;

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif

#endif
`;var Fc=`
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`;var Oc=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vWorldPosition = worldPosition.xyz;

	#else

		vec3 cameraToVertex;

		if ( isOrthographic ) {

			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );

		}

		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vReflect = reflect( cameraToVertex, worldNormal );

		#else

			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );

		#endif

	#endif

#endif
`;var Bc=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var Gc=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var zc=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var Hc=`
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`;var Vc=`

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( texture2D( gradientMap, coord ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`;var kc=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var Wc=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var Xc=`
varying vec3 vViewPosition;

struct LambertMaterial {

	vec3 diffuseColor;
	float specularStrength;

};

void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;var qc=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

#if defined( USE_LIGHT_PROBES )

	uniform vec3 lightProbe[ 9 ];

#endif

// get the irradiance (radiance convolved with cosine lobe) at the point 'normal' on the unit sphere
// source: https://graphics.stanford.edu/papers/envmap/envmap.pdf
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {

	// normal is assumed to have unit length

	float x = normal.x, y = normal.y, z = normal.z;

	// band 0
	vec3 result = shCoefficients[ 0 ] * 0.886227;

	// band 1
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;

	// band 2
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );

	return result;

}

vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {

	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );

	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );

	return irradiance;

}

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );

	if ( cutoffDistance > 0.0 ) {

		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

	}

	return distanceFalloff;

}

float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

	return smoothstep( coneCosine, penumbraCosine, angleCosine );

}

#if NUM_SUN_LIGHTS > 0

	struct SunLight {
		vec3 direction;
		vec3 color;
	};

	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];

	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {

		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;

	}

#endif


#if NUM_DIR_LIGHTS > 0

	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};

	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];

	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {

		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;

	}

#endif


#if NUM_POINT_LIGHTS > 0

	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};

	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = pointLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float lightDistance = length( lVector );

		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );

	}

#endif


#if NUM_SPOT_LIGHTS > 0

	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};

	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = spotLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float angleCos = dot( light.direction, spotLight.direction );

		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );

		if ( spotAttenuation > 0.0 ) {

			float lightDistance = length( lVector );

			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );

		} else {

			light.color = vec3( 0.0 );
			light.visible = false;

		}

	}

#endif


#if NUM_RECT_AREA_LIGHTS > 0

	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];

#endif


#if NUM_HEMI_LIGHTS > 0

	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};

	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];

	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {

		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;

		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );

		return irradiance;

	}

#endif

#include <lightprobes_pars_fragment>
`;var Yc=`
#ifdef USE_ENVMAP

	vec3 getIBLIrradiance( const in vec3 normal ) {

		#ifdef ENVMAP_TYPE_PMREM

			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );

			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );

			return PI * envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {

		#ifdef ENVMAP_TYPE_PMREM

			vec3 reflectVec = reflect( - viewDir, normal );

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );

			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );

			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );

			return envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	#ifdef USE_RETROREFLECTION

		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {

			#ifdef ENVMAP_TYPE_PMREM

				// The retroreflective lobe returns light toward its source, so the environment is sampled along the view direction
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );

				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );

				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );

				return envMapColor.rgb * envMapIntensity;

			#else

				return vec3( 0.0 );

			#endif

		}

	#endif

	#ifdef USE_ANISOTROPY

		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

			#ifdef ENVMAP_TYPE_PMREM

			  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

				return getIBLRadiance( viewDir, bentNormal, roughness );

			#else

				return vec3( 0.0 );

			#endif

		}

		#ifdef USE_RETROREFLECTION

			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

				#ifdef ENVMAP_TYPE_PMREM

				  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

					return getIBLRetroRadiance( viewDir, bentNormal, roughness );

				#else

					return vec3( 0.0 );

				#endif

			}

		#endif

	#endif

#endif
`;var Kc=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Zc=`
varying vec3 vViewPosition;

struct ToonMaterial {

	vec3 diffuseColor;

};

void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;var Jc=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var $c=`
varying vec3 vViewPosition;

struct BlinnPhongMaterial {

	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;

};

void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;

}

void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;var Qc=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

// Minimum roughness, so even a perfect mirror samples a prefiltered level of the environment map.
// Matches Filament's desktop MIN_PERCEPTUAL_ROUGHNESS: https://github.com/google/filament/blob/main/shaders/src/surface_material.fs
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );

#ifdef USE_DIFFUSE_ROUGHNESS

	float diffuseRoughnessFactor = diffuseRoughness;

	#ifdef USE_DIFFUSE_ROUGHNESSMAP

		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;

	#endif

	material.diffuseRoughness = saturate( diffuseRoughnessFactor );

#endif

#ifdef IOR

	material.ior = ior;

	#ifdef USE_SPECULAR

		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;

		#ifdef USE_SPECULAR_COLORMAP

			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;

		#endif

		#ifdef USE_SPECULAR_INTENSITYMAP

			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;

		#endif

		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );

	#else

		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;

	#endif

	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );

#else

	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;

#endif

#ifdef USE_CLEARCOAT

	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;

	#ifdef USE_CLEARCOATMAP

		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;

	#endif

	#ifdef USE_CLEARCOAT_ROUGHNESSMAP

		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;

	#endif

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );

#endif

#ifdef USE_DISPERSION

	material.dispersion = dispersion;

#endif

#ifdef USE_RETROREFLECTION

	material.retroreflectivity = retroreflectivity;

#endif

#ifdef USE_IRIDESCENCE

	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;

	#ifdef USE_IRIDESCENCEMAP

		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;

	#endif

	#ifdef USE_IRIDESCENCE_THICKNESSMAP

		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;

	#else

		material.iridescenceThickness = iridescenceThicknessMaximum;

	#endif

#endif

#ifdef USE_SHEEN

	material.sheenColor = sheenColor;

	#ifdef USE_SHEEN_COLORMAP

		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;

	#endif

	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );

	#ifdef USE_SHEEN_ROUGHNESSMAP

		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;

	#endif

#endif

#ifdef USE_ANISOTROPY

	#ifdef USE_ANISOTROPYMAP

		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;

	#else

		vec2 anisotropyV = anisotropyVector;

	#endif

	material.anisotropy = length( anisotropyV );

	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`;var jc=`

uniform sampler2D dfgLUT;

struct PhysicalMaterial {

	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;

	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;

	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif

	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif

	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif

	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif

	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif

	#ifdef IOR
		float ior;
	#endif

	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif

	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif

};

// temporary
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );

vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );

    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}

#ifdef USE_DIFFUSE_ROUGHNESS

	// Portsmouth et al. 2025, "EON: A Practical Energy-Preserving Rough Diffuse BRDF"
	// https://jcgt.org/published/0014/01/06/
	const float EON_EPSILON = 1e-7;

	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {

		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );

		return A * ( 1.0 + roughness * gOverPi );

	}

	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {

		vec3 rho = saturate( diffuseColor );

		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );

		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;

		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );

		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );

		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );

		return singleScatter + multiScatter;

	}

	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {

		vec3 rho = saturate( diffuseColor );

		if ( roughness <= EON_EPSILON ) return rho;

		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );

		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );

	}

#endif

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney\u2019s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
#ifdef USE_ANISOTROPY

	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {

		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );

	}

	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {

		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;

		return RECIPROCAL_PI * a2 * pow2 ( w2 );

	}

#endif

#ifdef USE_CLEARCOAT

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

		float alpha = pow2( roughness ); // UE4's roughness

		vec3 halfDir = normalize( lightDir + viewDir );

		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );

		vec3 F = F_Schlick( f0, f90, dotVH );

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

		return F * ( V * D );

	}

#endif

vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {

	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

	float alpha = pow2( roughness ); // UE4's roughness

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( f0, f90, dotVH );

	#ifdef USE_IRIDESCENCE

		F = mix( F, material.iridescenceFresnel, material.iridescence );

	#endif

	#ifdef USE_ANISOTROPY

		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );

		float alphaT = max( material.alphaT, alpha );

		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );

		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );

	#else

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

	#endif

	return F * ( V * D );

}

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see reference)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );

}

vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );

	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );

	return sheenColor * ( D * V );

}

#endif

// This is a curve-fit approximation to the "Charlie sheen" BRDF integrated over the hemisphere from
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF".
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );

	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;

	float DG = exp( a * dotNV + b );

	return saturate( DG );

}

vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;

	return specularColor * fab.x + specularF90 * fab.y;

}

// Fdez-Ag\xFCera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif

	#ifdef USE_IRIDESCENCE

		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );

	#else

		vec3 Fr = specularColor;

	#endif

	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;

	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

	singleScatter += FssEss;
	multiScatter += Fms * Ems;

}

#if NUM_RECT_AREA_LIGHTS > 0

	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;

		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;

		vec2 uv = LTC_Uv( normal, viewDir, roughness );

		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );

		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );

		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );

		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );

		#ifdef USE_CLEARCOAT

			vec3 Ncc = geometryClearcoatNormal;

			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );

			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );

			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);

			// LTC Fresnel Approximation for clearcoat
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;

			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );

		#endif

	}

#endif

void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );

	vec3 irradiance = dotNL * directLight.color;

	#ifdef USE_CLEARCOAT

		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );

		vec3 ccIrradiance = dotNLcc * directLight.color;

		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );

	#endif

	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif

	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );

	#ifdef USE_RETROREFLECTION

		// Minimal Retroreflective Microfacet Model:
		// https://jcgt.org/published/0015/01/04/
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );

		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );

	#endif

	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;

	// Light reflected by the specular interface is not available to the diffuse layer ( glTF fresnel_mix )
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );

	#ifdef USE_RETROREFLECTION

		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );

		F = mix( F, retroF, saturate( material.retroreflectivity ) );

	#endif

	#ifdef USE_DIFFUSE_ROUGHNESS

		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );

	#else

		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );

	#endif

	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}

void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	// Energy reflected by the specular lobe is not available to the diffuse layer
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );

	#else

		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );

	#endif

	#ifdef USE_DIFFUSE_ROUGHNESS

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		// Irradiance has already integrated the cosine term, so use the directional
		// albedo to approximate EON under locally uniform incident radiance.
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );

	#else

		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );

	#endif

	#ifdef USE_SHEEN

		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );

		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;

		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;

		diffuse *= sheenEnergyComp;

	#endif

	reflectedLight.indirectDiffuse += diffuse;

}

void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {

	#ifdef USE_CLEARCOAT

		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );

	#endif

	#ifdef USE_SHEEN

		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;

 	#endif

	// Both indirect specular and indirect diffuse light accumulate here
	// Compute multiscattering separately for dielectric and metallic, then mix

	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );

	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );

	#else

		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );

	#endif

	// Mix based on metalness
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );

	// Diffuse energy conservation uses dielectric path
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );

	#else

		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );

	#endif

	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;

	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;

	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;

	#ifdef USE_SHEEN

		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );

		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;

		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;

	#endif

	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;

}

#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}
`;var ef=`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

vec3 geometryClearcoatNormal = vec3( 0.0 );

#ifdef USE_CLEARCOAT

	geometryClearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometryViewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );

		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );

	#endif

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometryPosition, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometryPosition, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )

	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {

		sunLight = sunLights[ i ];

		getSunLightInfo( sunLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if defined( USE_LIGHT_PROBES )

		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );

	#endif

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );

		}
		#pragma unroll_loop_end

	#endif

	#if NUM_LIGHT_PROBE_GRIDS > 0

		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );

		// Sample the last grid whose cells contain the fragment.

		int probeGrid = - 1;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {

			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;

		}
		#pragma unroll_loop_end

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {

			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`;var tf=`
#if defined( RE_IndirectDiffuse )

	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

		irradiance += lightMapIrradiance;

	#endif

	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )

		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )

			iblIrradiance += getIBLIrradiance( geometryNormal );

		#endif

	#endif

#endif

#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )

	#ifdef USE_ANISOTROPY

		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

	#else

		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );

	#endif

	#ifdef USE_RETROREFLECTION

		#ifdef USE_ANISOTROPY

			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

		#else

			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );

		#endif

		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );

	#endif

	radiance += iblRadiance;

	#ifdef USE_CLEARCOAT

		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );

	#endif

#endif
`;var rf=`
#if defined( RE_IndirectDiffuse )

	#if defined( LAMBERT ) || defined( PHONG )

		irradiance += iblIrradiance;

	#endif

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var nf=`
#if NUM_LIGHT_PROBE_GRIDS > 0

// Single atlas 3D texture that stores all 7 SH sub-volumes stacked along Z.
// Atlas depth = 7 * ( nz + 2 ) where nz = probesResolution.z.
// Each sub-volume occupies ( nz + 2 ) slices: 1 padding + nz data + 1 padding.
// Padding is a copy of the first / last data slice and prevents color bleeding
// when the hardware linear filter reads across a sub-volume boundary.
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];

uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];

bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {

	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;

	// Grow the bounds by 1% of a cell, so fragments on the bounds aren't left out by
	// precision errors or samples outside of the triangle.

	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );

}

vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {

	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;

	// Offset sample position along normal by half a probe spacing
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;

	// The bounds hold one cell per probe, so they map directly to the probe grid.
	// Clamp to the texel centers of the outermost probes (XY and Z).
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );

	// Atlas UV mapping along Z:
	//   paddedSlices = nz + 2  (1 padding texel at each end of every sub-volume)
	//   atlasDepth   = 7 * paddedSlices
	//   For sub-volume t the first DATA texel sits at atlas slice t*paddedSlices + 1.
	//   Given probe-grid texel-centre UVZ = ( iz + 0.5 ) / nz the atlas UV is:
	//     atlasUvZ = ( uvw.z * nz + t * paddedSlices + 1 ) / atlasDepth
	//
	// uvZBase encodes the nz-scaled Z plus the intra-volume offset (+ 1 for padding),
	// so adding t*paddedSlices steps to each successive sub-volume.
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;

	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );

	// Unpack 9 vec3 SH L2 coefficients
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;

	// Evaluate L2 irradiance
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;

	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );

	return max( result, vec3( 0.0 ) );

}

#endif
`;var of=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var af=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var sf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var lf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var cf=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var ff=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var df=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

	#if defined( USE_POINTS_UV )

		vec2 uv = vUv;

	#else

		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;

	#endif

#endif

#ifdef USE_MAP

	diffuseColor *= texture2D( map, uv );

#endif

#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, uv ).g;

#endif
`;var uf=`
#if defined( USE_POINTS_UV )

	varying vec2 vUv;

#else

	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

		uniform mat3 uvTransform;

	#endif

#endif

#ifdef USE_MAP

	uniform sampler2D map;

#endif

#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var hf=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var pf=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var mf=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var gf=`
#if defined( USE_MORPHCOLORS )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting

	#if defined( USE_COLOR_ALPHA )

		vColor *= morphTargetBaseInfluence;

	#elif defined( USE_COLOR )

		vColor.rgb *= morphTargetBaseInfluence;

	#endif

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		#if defined( USE_COLOR_ALPHA )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];

		#elif defined( USE_COLOR )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];

		#endif

	}

#endif
`;var _f=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var vf=`
#ifdef USE_MORPHTARGETS

	#ifndef USE_INSTANCING_MORPH

		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	#endif

	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;

	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {

		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;

		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );

	}

#endif
`;var xf=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Sf=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

#ifdef FLAT_SHADED

	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );

#else

	vec3 normal = normalize( vNormal );

	#ifdef DOUBLE_SIDED

		normal *= faceDirection;

	#endif

#endif

#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )

	#ifdef USE_TANGENT

		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);

	#endif

	#ifdef DOUBLE_SIDED

		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;

	#endif

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	#ifdef USE_TANGENT

		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

	#endif

	#ifdef DOUBLE_SIDED

		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;

	#endif

#endif

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`;var Mf=`

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

	#ifdef FLIP_SIDED

		normal = - normal;

	#endif

	#ifdef DOUBLE_SIDED

		normal = normal * faceDirection;

	#endif

	normal = normalize( normalMatrix * normal );

#elif defined( USE_NORMALMAP_TANGENTSPACE )

	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;

	#if defined( USE_PACKED_NORMALMAP )

		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );

	#endif

	mapN.xy *= normalScale;

	normal = normalize( tbn * mapN );

#elif defined( USE_BUMPMAP )

	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );

#endif
`;var Ef=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Tf=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var bf=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

		#ifdef FLIP_SIDED

			vBitangent = - vBitangent;

		#endif

	#endif

#endif
`;var yf=`
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`;var Af=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var wf=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var Rf=`

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`;var Cf=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var Pf=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Lf=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)
const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;

const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );

const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );

vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}

vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	// the 0.9999 tweak is unimportant, very tiny empirical improvement
	// return vec3( vuf * Inv255, gf * PackUpscale, bf * 0.9999 );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}

vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}

float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}

float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}

float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}

vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}

vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {

	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;

	#else

		return depth * ( near - far ) - near;

	#endif
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER

		return ( near * far ) / ( ( near - far ) * depth - near );

	#else

		return ( near * far ) / ( ( far - near ) * depth - far );

	#endif
}
`;var Df=`
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var If=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var Nf=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var Uf=`
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`;var Ff=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var Of=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var Bf=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// must match the cascade count in SunLightShadow

		#define SUN_LIGHT_CASCADES 2

		#if defined( SHADOWMAP_TYPE_PCF )

			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];

		#else

			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];

		#endif

		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;

		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];

	#endif

	#if NUM_DIR_LIGHT_SHADOWS > 0

		#if defined( SHADOWMAP_TYPE_PCF )

			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];

		#else

			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];

		#endif

		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		#if defined( SHADOWMAP_TYPE_PCF )

			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		#else

			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		#endif

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		#if defined( SHADOWMAP_TYPE_PCF )

			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];

		#elif defined( SHADOWMAP_TYPE_BASIC )

			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];

		#endif

		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	#if defined( SHADOWMAP_TYPE_PCF )

		// Interleaved Gradient Noise for randomizing sampling patterns
		float interleavedGradientNoise( vec2 position ) {

			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );

		}

		// Vogel disk sampling for uniform circular distribution
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {

			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;

		}

	#endif

	#if defined( SHADOWMAP_TYPE_PCF )

		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

			float shadow = 1.0;

			shadowCoord.xyz /= shadowCoord.w;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				shadowCoord.z -= shadowBias;

			#else

				shadowCoord.z += shadowBias;

			#endif

			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

			if ( frustumTest ) {

				// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
				// 5 samples using Vogel disk + IGN = effectively 20 filtered taps with better distribution
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;

				// Use IGN to rotate sampling pattern per pixel
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;

				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#elif defined( SHADOWMAP_TYPE_VSM )

		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

			float shadow = 1.0;

			shadowCoord.xyz /= shadowCoord.w;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				shadowCoord.z -= shadowBias;

			#else

				shadowCoord.z += shadowBias;

			#endif

			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

			if ( frustumTest ) {

				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;

				float mean = distribution.x;
				float variance = distribution.y * distribution.y;

				#ifdef USE_REVERSED_DEPTH_BUFFER

					float hard_shadow = step( mean, shadowCoord.z );

				#else

					float hard_shadow = step( shadowCoord.z, mean );

				#endif
				
				// Early return if fully lit
				if ( hard_shadow == 1.0 ) {

					shadow = 1.0;

				} else {

					// Variance must be non-zero to avoid division by zero
					variance = max( variance, 0.0000001 );

					// Distance from mean
					float d = shadowCoord.z - mean;

					// Chebyshev's inequality for upper bound on probability
					float p_max = variance / ( variance + d * d );

					// Reduce light bleeding by remapping [amount, 1] to [0, 1]
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );

					shadow = max( hard_shadow, p_max );

				}

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#else // SHADOWMAP_TYPE_BASIC

		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

			float shadow = 1.0;

			shadowCoord.xyz /= shadowCoord.w;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				shadowCoord.z -= shadowBias;

			#else

				shadowCoord.z += shadowBias;

			#endif

			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

			if ( frustumTest ) {

				float depth = texture2D( shadowMap, shadowCoord.xy ).r;

				#ifdef USE_REVERSED_DEPTH_BUFFER

					shadow = step( depth, shadowCoord.z );

				#else

					shadow = step( shadowCoord.z, depth );

				#endif

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#endif

	#if NUM_SUN_LIGHT_SHADOWS > 0

		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {

			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;

			float shadow = 1.0;

			// walk the cascades back to front so each fade band can blend with the shadow behind it

			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {

				// ( begin, end, fade start ) view depths of the cascade

				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];

				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {

					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);

					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );

				}

			}

			return shadow;

		}

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

	#if defined( SHADOWMAP_TYPE_PCF )

	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = 1.0;

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// Direction from light to fragment
		vec3 bd3D = normalize( lightToPosition );

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// Each sample is compared against the depth of the point next to the fragment in its direction,
			// on whichever face of the cube it falls, so the comparison is the same on every face. A face
			// stores the depth along its own axis, which for the point at direction * lightDistance is
			// lightDistance * max( |x|, |y|, |z| ) of the direction, and perspective depth is a + b / z.
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#else

				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#endif

			// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
			// Use Vogel disk + IGN sampling for better quality
			float texelSize = shadowRadius / shadowMapSize.x;

			// Build a tangent-space coordinate system for applying offsets
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );

			// Use IGN to rotate sampling pattern per pixel
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;

			shadow = 0.0;

			for ( int i = 0; i < 5; i ++ ) {

				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );

				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );

				shadow += texture( shadowMap, vec4( direction, dp ) );

			}

			shadow *= 0.2;

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	#elif defined( SHADOWMAP_TYPE_BASIC )

	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = 1.0;

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// viewZ to perspective depth

			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;

			// Direction from light to fragment
			vec3 bd3D = normalize( lightToPosition );

			float depth = textureCube( shadowMap, bd3D ).r;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				depth = 1.0 - depth;

			#endif

			shadow = step( dp, depth );

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	#endif

	#endif

#endif
`;var Gf=`

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// cascade selection and shadow coordinates are computed per fragment

		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;

	#endif

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`;var zf=`

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	#ifdef HAS_NORMAL

		// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.

		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );

	#else

		vec3 shadowWorldNormal = vec3( 0.0 ); // fallback, see #21483

	#endif

	vec4 shadowWorldPosition;

#endif

#if defined( USE_SHADOWMAP )

	#if NUM_SUN_LIGHT_SHADOWS > 0

		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;

	#endif

	#if NUM_DIR_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

#if NUM_SPOT_LIGHT_COORDS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {

		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;

	}
	#pragma unroll_loop_end

#endif


`;var Hf=`
float getShadowMask() {

	float shadow = 1.0;

	#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

	SunLightShadow sunLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {

		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_DIR_LIGHT_SHADOWS > 0

	DirectionalLightShadow directionalLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

	SpotLightShadow spotLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {

		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )

	PointLightShadow pointLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`;var Vf=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var kf=`
#ifdef USE_SKINNING

	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;

	uniform highp sampler2D boneTexture;

	mat4 getBoneMatrix( const in float i ) {

		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );

		return mat4( v1, v2, v3, v4 );

	}

#endif
`;var Wf=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var Xf=`
#ifdef USE_SKINNING

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;

	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;

	#ifdef USE_TANGENT

		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;

	#endif

#endif
`;var qf=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var Yf=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var Kf=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var Zf=`
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 CineonToneMapping( vec3 color ) {

	// filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);

const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
vec3 agxDefaultContrastApprox( vec3 x ) {

	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;

	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;

}

// AgX Tone Mapping implementation based on Filament, which in turn is based
// on Blender's implementation using rec 2020 primaries
// https://github.com/google/filament/pull/7236
// Inputs and outputs are encoded as Linear-sRGB.

vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	// LOG2_MIN      = -10.0
	// LOG2_MAX      =  +6.5
	// MIDDLE_GRAY   =  0.18
	const float AgxMinEv = - 12.47393;  // log2( pow( 2, LOG2_MIN ) * MIDDLE_GRAY )
	const float AgxMaxEv = 4.026069;    // log2( pow( 2, LOG2_MAX ) * MIDDLE_GRAY )

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	// Gamut mapping. Simple clamp for now.
	color = clamp( color, 0.0, 1.0 );

	return color;

}

// https://modelviewer.dev/examples/tone-mapping

vec3 NeutralToneMapping( vec3 color ) {

	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;

	color *= toneMappingExposure;

	float x = min( color.r, min( color.g, color.b ) );

	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;

	color -= offset;

	float peak = max( color.r, max( color.g, color.b ) );

	if ( peak < StartCompression ) return color;

	float d = 1. - StartCompression;

	float newPeak = 1. - d * d / ( peak + d - StartCompression );

	color *= newPeak / peak;

	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );

	return mix( color, vec3( newPeak ), g );

}

vec3 CustomToneMapping( vec3 color ) { return color; }
`;var Jf=`
#ifdef USE_TRANSMISSION

	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;

	#endif

	#ifdef USE_THICKNESSMAP

		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;

	#endif

	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );

	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );

	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );

	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );

#endif
`;var $f=`
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		uniform sampler2D transmissionMap;

	#endif

	#ifdef USE_THICKNESSMAP

		uniform sampler2D thicknessMap;

	#endif

	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;

	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;

	varying vec3 vWorldPosition;

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

	float w0( float a ) {

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );

	}

	float w1( float a ) {

		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );

	}

	float w2( float a ){

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );

	}

	float w3( float a ) {

		return ( 1.0 / 6.0 ) * ( a * a * a );

	}

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
	float h0( float a ) {

		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );

	}

	float h1( float a ) {

		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );

	}

	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {

		uv = uv * texelSize.zw + 0.5;

		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );

		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );

		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;

		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );

	}

	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {

		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );

	}

	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independent scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +\u221E, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

		}

	}

	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {

		vec4 transmittedLight;
		vec3 transmittance;

		#ifdef USE_DISPERSION

			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );

			for ( int i = 0; i < 3; i ++ ) {

				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;

				// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				// Sample framebuffer to get pixel the refracted ray hits.
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];

			}

			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;

			// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;

			// Sample framebuffer to get pixel the refracted ray hits.
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif

		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`;var Qf=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	varying vec2 vNormalMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP

	varying vec2 vDiffuseRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_SPECULARMAP

	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;var jf=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;

#endif
#ifdef USE_DISPLACEMENTMAP

	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP

	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SPECULARMAP

	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;var ed=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	vUv = vec3( uv, 1 ).xy;

#endif
#ifdef USE_MAP

	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ALPHAMAP

	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_LIGHTMAP

	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_AOMAP

	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_BUMPMAP

	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_NORMALMAP

	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_DISPLACEMENTMAP

	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_EMISSIVEMAP

	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_METALNESSMAP

	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ROUGHNESSMAP

	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP

	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ANISOTROPYMAP

	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOATMAP

	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCEMAP

	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_COLORMAP

	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULARMAP

	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP

	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_TRANSMISSIONMAP

	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_THICKNESSMAP

	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;

#endif
`;var td=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`;var id=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,rd=`
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var nd=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,od=`

uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;

varying vec3 vWorldDirection;

#include <envmap_common_pars_fragment>

void main() {

	#ifdef ENVMAP_TYPE_PMREM

		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );

	#else

		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var ad=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,sd=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var ld=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
varying vec2 vHighPrecisionZW;

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vHighPrecisionZW = gl_Position.zw;

}
`,cd=`
#if DEPTH_PACKING == 3200

	uniform float opacity;

#endif

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

varying vec2 vHighPrecisionZW;

void main() {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#if DEPTH_PACKING == 3200

		diffuseColor.a = opacity;

	#endif

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	#include <logdepthbuf_fragment>

	// Higher precision equivalent of gl_FragCoord.z

	#ifdef USE_REVERSED_DEPTH_BUFFER

		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];

	#else

		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;

	#endif

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		// TODO Deprecate
		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );

	#elif DEPTH_PACKING == 3203

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );

	#endif

}
`;var fd=`
#define DISTANCE

varying vec3 vWorldPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>

	vWorldPosition = worldPosition.xyz;

}
`,dd=`
#define DISTANCE

uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;

#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );

}
`;var ud=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,hd=`
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var pd=`
uniform float scale;
attribute float lineDistance;

varying float vLineDistance;

#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	vLineDistance = scale * lineDistance;

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`,md=`
uniform vec3 diffuse;
uniform float opacity;

uniform float dashSize;
uniform float totalSize;

varying float vLineDistance;

#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	if ( mod( vLineDistance, totalSize ) > dashSize ) {

		discard;

	}

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var gd=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>

}
`,_d=`
uniform vec3 diffuse;
uniform float opacity;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
	#include <aomap_fragment>

	reflectedLight.indirectDiffuse *= diffuseColor.rgb;

	vec3 outgoingLight = reflectedLight.indirectDiffuse;

	#include <envmap_fragment>

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var vd=`
#define LAMBERT

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,xd=`
#define LAMBERT

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Sd=`
#define MATCAP

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>

#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

	vViewPosition = - mvPosition.xyz;

}
`,Md=`
#define MATCAP

uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;

varying vec3 vViewPosition;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Ed=`
#define NORMAL

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	vViewPosition = - mvPosition.xyz;

#endif

}
`,Td=`
#define NORMAL

uniform float opacity;

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );

	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );

	#ifdef OPAQUE

		gl_FragColor.a = 1.0;

	#endif

}
`;var bd=`
#define PHONG

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,yd=`
#define PHONG

uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Ad=`
#define STANDARD

varying vec3 vViewPosition;

#ifdef USE_TRANSMISSION

	varying vec3 vWorldPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

#ifdef USE_TRANSMISSION

	vWorldPosition = worldPosition.xyz;

#endif
}
`,wd=`
#define STANDARD

#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef IOR
	uniform float ior;
#endif

#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;

	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif

	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif

#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif

#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;

	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif

#ifdef USE_DISPERSION
	uniform float dispersion;
#endif

#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif

#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif

#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;

	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif

	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif

#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;

	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif

varying vec3 vViewPosition;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;

	#include <transmission_fragment>

	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;

	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif

	#ifdef USE_CLEARCOAT

		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );

		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );

		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;

	#endif

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Rd=`
#define TOON

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,Cd=`
#define TOON

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Pd=`
uniform float size;
uniform float scale;

#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_POINTS_UV

	varying vec2 vUv;
	uniform mat3 uvTransform;

#endif

void main() {

	#ifdef USE_POINTS_UV

		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	#endif

	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>

	gl_PointSize = size;

	#ifdef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );

	#endif

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>

}
`,Ld=`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var Dd=`
#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>

void main() {

	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,Id=`
uniform vec3 color;
uniform float opacity;

#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>

void main() {

	#include <logdepthbuf_fragment>

	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var Nd=`
uniform float rotation;
uniform vec2 center;

#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	vec4 mvPosition = modelViewMatrix[ 3 ];

	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );

	#ifndef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) scale *= - mvPosition.z;

	#endif

	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;

	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;

	mvPosition.xy += rotatedPosition;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`,Ud=`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`;var Oe={alphahash_fragment:ic,alphahash_pars_fragment:rc,alphamap_fragment:nc,alphamap_pars_fragment:oc,alphatest_fragment:ac,alphatest_pars_fragment:sc,aomap_fragment:lc,aomap_pars_fragment:cc,batching_pars_vertex:fc,batching_vertex:dc,begin_vertex:uc,beginnormal_vertex:hc,bsdfs:pc,iridescence_fragment:mc,bumpmap_pars_fragment:gc,clipping_planes_fragment:_c,clipping_planes_pars_fragment:vc,clipping_planes_pars_vertex:xc,clipping_planes_vertex:Sc,color_fragment:Mc,color_pars_fragment:Ec,color_pars_vertex:Tc,color_vertex:bc,common:yc,defaultnormal_vertex:Ac,displacementmap_pars_vertex:wc,displacementmap_vertex:Rc,emissivemap_fragment:Cc,emissivemap_pars_fragment:Pc,colorspace_fragment:Lc,colorspace_pars_fragment:Dc,envmap_fragment:Ic,envmap_common_pars_fragment:Nc,envmap_pars_fragment:Uc,envmap_pars_vertex:Fc,envmap_physical_pars_fragment:Yc,envmap_vertex:Oc,fog_vertex:Bc,fog_pars_vertex:Gc,fog_fragment:zc,fog_pars_fragment:Hc,gradientmap_pars_fragment:Vc,lightmap_pars_fragment:kc,lights_lambert_fragment:Wc,lights_lambert_pars_fragment:Xc,lights_pars_begin:qc,lights_toon_fragment:Kc,lights_toon_pars_fragment:Zc,lights_phong_fragment:Jc,lights_phong_pars_fragment:$c,lights_physical_fragment:Qc,lights_physical_pars_fragment:jc,lights_fragment_begin:ef,lights_fragment_maps:tf,lights_fragment_end:rf,lightprobes_pars_fragment:nf,logdepthbuf_fragment:of,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:sf,logdepthbuf_vertex:lf,map_fragment:cf,map_pars_fragment:ff,map_particle_fragment:df,map_particle_pars_fragment:uf,metalnessmap_fragment:hf,metalnessmap_pars_fragment:pf,morphinstance_vertex:mf,morphcolor_vertex:gf,morphnormal_vertex:_f,morphtarget_pars_vertex:vf,morphtarget_vertex:xf,normal_fragment_begin:Sf,normal_fragment_maps:Mf,normal_pars_fragment:Ef,normal_pars_vertex:Tf,normal_vertex:bf,normalmap_pars_fragment:yf,clearcoat_normal_fragment_begin:Af,clearcoat_normal_fragment_maps:wf,clearcoat_pars_fragment:Rf,iridescence_pars_fragment:Cf,opaque_fragment:Pf,packing:Lf,premultiplied_alpha_fragment:Df,project_vertex:If,dithering_fragment:Nf,dithering_pars_fragment:Uf,roughnessmap_fragment:Ff,roughnessmap_pars_fragment:Of,shadowmap_pars_fragment:Bf,shadowmap_pars_vertex:Gf,shadowmap_vertex:zf,shadowmask_pars_fragment:Hf,skinbase_vertex:Vf,skinning_pars_vertex:kf,skinning_vertex:Wf,skinnormal_vertex:Xf,specularmap_fragment:qf,specularmap_pars_fragment:Yf,tonemapping_fragment:Kf,tonemapping_pars_fragment:Zf,transmission_fragment:Jf,transmission_pars_fragment:$f,uv_pars_fragment:Qf,uv_pars_vertex:jf,uv_vertex:ed,worldpos_vertex:td,background_vert:id,background_frag:rd,backgroundCube_vert:nd,backgroundCube_frag:od,cube_vert:ad,cube_frag:sd,depth_vert:ld,depth_frag:cd,distance_vert:fd,distance_frag:dd,equirect_vert:ud,equirect_frag:hd,linedashed_vert:pd,linedashed_frag:md,meshbasic_vert:gd,meshbasic_frag:_d,meshlambert_vert:vd,meshlambert_frag:xd,meshmatcap_vert:Sd,meshmatcap_frag:Md,meshnormal_vert:Ed,meshnormal_frag:Td,meshphong_vert:bd,meshphong_frag:yd,meshphysical_vert:Ad,meshphysical_frag:wd,meshtoon_vert:Rd,meshtoon_frag:Cd,points_vert:Pd,points_frag:Ld,shadow_vert:Dd,shadow_frag:Id,sprite_vert:Nd,sprite_frag:Ud};var me={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}};var gi={basic:{uniforms:kt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:kt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:kt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:kt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:kt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Re(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:kt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:kt([me.points,me.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:kt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:kt([me.common,me.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:kt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:kt([me.sprite,me.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:kt([me.common,me.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:kt([me.lights,me.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};gi.physical={uniforms:kt([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Pa={r:0,b:0,g:0},kh=new Ge,Fd=new De;Fd.set(-1,0,0,0,1,0,0,0,1);function Od(i,e,t,r,n,o){let a=new Re(0),s=n===!0?0:1,f,u,g=null,S=0,m=null;function v(h){let T=h.isScene===!0?h.background:null;if(T&&T.isTexture){let x=h.backgroundBlurriness>0;T=e.get(T,x)}return T}function E(h){let T=!1,x=v(h);x===null?c(a,s):x&&x.isColor&&(c(x,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(h,T){let x=v(T);x&&x.isCubeTexture?(u===void 0&&(u=new Ze(new $i(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Gi(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,b,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kh.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Fd),u.material.toneMapped=Fe.getTransfer(x.colorSpace)!==Ye,(g!==x||S!==x.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,g=x,S=x.version,m=i.toneMapping),u.layers.enableAll(),h.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(f===void 0&&(f=new Ze(new yt(2,2),new Je({name:"BackgroundMaterial",uniforms:Gi(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=x,f.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,f.material.toneMapped=Fe.getTransfer(x.colorSpace)!==Ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),f.material.uniforms.uvTransform.value.copy(x.matrix),(g!==x||S!==x.version||m!==i.toneMapping)&&(f.material.needsUpdate=!0,g=x,S=x.version,m=i.toneMapping),f.layers.enableAll(),h.unshift(f,f.geometry,f.material,0,0,null))}function c(h,T){h.getRGB(Pa,Sa(i)),t.buffers.color.setClear(Pa.r,Pa.g,Pa.b,T,o)}function l(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return a},setClearColor:function(h,T=1){a.set(h),s=T,c(a,s)},getClearAlpha:function(){return s},setClearAlpha:function(h){s=h,c(a,s)},render:E,addToRenderList:w,dispose:l}}function Bd(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),r={},n=m(null),o=n,a=!1;function s(U,O,F,P,K){let q=!1,B=S(U,P,F,O);o!==B&&(o=B,u(o.object)),q=v(U,P,F,K),q&&E(U,P,F,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(U,O,F,P),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function f(){return i.createVertexArray()}function u(U){return i.bindVertexArray(U)}function g(U){return i.deleteVertexArray(U)}function S(U,O,F,P){let K=P.wireframe===!0,q=r[O.id];q===void 0&&(q={},r[O.id]=q);let B=U.isInstancedMesh===!0?U.id:0,j=q[B];j===void 0&&(j={},q[B]=j);let V=j[F.id];V===void 0&&(V={},j[F.id]=V);let Q=V[K];return Q===void 0&&(Q=m(f()),V[K]=Q),Q}function m(U){let O=[],F=[],P=[];for(let K=0;K<t;K++)O[K]=0,F[K]=0,P[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:P,object:U,attributes:{},index:null}}function v(U,O,F,P){let K=o.attributes,q=O.attributes,B=0,j=F.getAttributes();for(let V in j)if(j[V].location>=0){let ee=K[V],Ee=q[V];if(Ee===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(Ee=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(Ee=U.instanceColor)),ee===void 0||ee.attribute!==Ee||Ee&&ee.data!==Ee.data)return!0;B++}return o.attributesNum!==B||o.index!==P}function E(U,O,F,P){let K={},q=O.attributes,B=0,j=F.getAttributes();for(let V in j)if(j[V].location>=0){let ee=q[V];ee===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor));let Ee={};Ee.attribute=ee,ee&&ee.data&&(Ee.data=ee.data),K[V]=Ee,B++}o.attributes=K,o.attributesNum=B,o.index=P}function w(){let U=o.newAttributes;for(let O=0,F=U.length;O<F;O++)U[O]=0}function c(U){l(U,0)}function l(U,O){let F=o.newAttributes,P=o.enabledAttributes,K=o.attributeDivisors;F[U]=1,P[U]===0&&(i.enableVertexAttribArray(U),P[U]=1),K[U]!==O&&(i.vertexAttribDivisor(U,O),K[U]=O)}function h(){let U=o.newAttributes,O=o.enabledAttributes;for(let F=0,P=O.length;F<P;F++)O[F]!==U[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function T(U,O,F,P,K,q,B){B===!0?i.vertexAttribIPointer(U,O,F,K,q):i.vertexAttribPointer(U,O,F,P,K,q)}function x(U,O,F,P){w();let K=P.attributes,q=F.getAttributes(),B=O.defaultAttributeValues;for(let j in q){let V=q[j];if(V.location>=0){let Q=K[j];if(Q===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let ee=Q.normalized,Ee=Q.itemSize,Pe=e.get(Q);if(Pe===void 0)continue;let X=Pe.buffer,le=Pe.type,ge=Pe.bytesPerElement,re=le===i.INT||le===i.UNSIGNED_INT||Q.gpuType===Mr;if(Q.isInterleavedBufferAttribute){let te=Q.data,xe=te.isInterleavedBuffer===!0?te.stride:te.itemSize,He=Q.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let Me=0;Me<V.locationSize;Me++)l(V.location+Me,te.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Me=0;Me<V.locationSize;Me++)c(V.location+Me);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Me=0;Me<V.locationSize;Me++)T(V.location+Me,Ee/V.locationSize,le,ee,xe*ge,(He+Ee/V.locationSize*Me)*ge,re)}else{if(Q.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)l(V.location+te,Q.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let te=0;te<V.locationSize;te++)c(V.location+te);i.bindBuffer(i.ARRAY_BUFFER,X);for(let te=0;te<V.locationSize;te++)T(V.location+te,Ee/V.locationSize,le,ee,Ee*ge,Ee/V.locationSize*te*ge,re)}}else if(B!==void 0){let ee=B[j];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(V.location,ee);break;case 3:i.vertexAttrib3fv(V.location,ee);break;case 4:i.vertexAttrib4fv(V.location,ee);break;default:i.vertexAttrib1fv(V.location,ee)}}}}h()}function A(){D();for(let U in r){let O=r[U];for(let F in O){let P=O[F];for(let K in P){let q=P[K];for(let B in q)g(q[B].object),delete q[B];delete P[K]}}delete r[U]}}function b(U){if(r[U.id]===void 0)return;let O=r[U.id];for(let F in O){let P=O[F];for(let K in P){let q=P[K];for(let B in q)g(q[B].object),delete q[B];delete P[K]}}delete r[U.id]}function d(U){for(let O in r){let F=r[O];for(let P in F){let K=F[P];if(K[U.id]===void 0)continue;let q=K[U.id];for(let B in q)g(q[B].object),delete q[B];delete K[U.id]}}}function M(U){for(let O in r){let F=r[O],P=U.isInstancedMesh===!0?U.id:0,K=F[P];if(K!==void 0){for(let q in K){let B=K[q];for(let j in B)g(B[j].object),delete B[j];delete K[q]}delete F[P],Object.keys(F).length===0&&delete r[O]}}}function D(){C(),a=!0,o!==n&&(o=n,u(o.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:s,reset:D,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:w,enableAttribute:c,disableUnusedAttributes:h}}function Gd(i,e,t){let r;function n(f){r=f}function o(f,u){i.drawArrays(r,f,u),t.update(u,r,1)}function a(f,u,g){g!==0&&(i.drawArraysInstanced(r,f,u,g),t.update(u,r,g))}function s(f,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,u,0,g);let m=0;for(let v=0;v<g;v++)m+=u[v];t.update(m,r,1)}this.setMode=n,this.render=o,this.renderInstances=a,this.renderMultiDraw=s}function zd(i,e,t,r){let n;function o(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(d){return!(d!==zt&&r.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(d){let M=d===Dt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==gt&&d!==bt&&!M&&r.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function f(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",g=f(u);g!==u&&(Ae("WebGLRenderer:",u,"not supported, using",g,"instead."),u=g);let S=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&S===!1;t.reversedDepthBuffer===!0&&S===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&S===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),c=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),h=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:s,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:S,maxTextures:v,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:c,maxAttributes:l,maxVertexUniforms:h,maxVaryings:T,maxFragmentUniforms:x,maxSamples:A,samples:b}}function Hd(i){let e=this,t=null,r=0,n=!1,o=!1,a=new ni,s=new De,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(S,m){let v=S.length!==0||m||r!==0||n;return n=m,r=S.length,v},this.beginShadows=function(){o=!0,g(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(S,m){t=g(S,m,0)},this.setState=function(S,m,v){let E=S.clippingPlanes,w=S.clipIntersection,c=S.clipShadows,l=i.get(S);if(!n||E===null||E.length===0||o&&!c)o?g(null):u();else{let h=o?0:r,T=h*4,x=l.clippingState||null;f.value=x,x=g(E,m,T,v);for(let A=0;A!==T;++A)x[A]=t[A];l.clippingState=x,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=h}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(S,m,v,E){let w=S!==null?S.length:0,c=null;if(w!==0){if(c=f.value,E!==!0||c===null){let l=v+w*4,h=m.matrixWorldInverse;s.getNormalMatrix(h),(c===null||c.length<l)&&(c=new Float32Array(l));for(let T=0,x=v;T!==w;++T,x+=4)a.copy(S[T]).applyMatrix4(h,s),a.normal.toArray(c,x),c[x+3]=a.constant}f.value=c,f.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,c}}var ji=class extends st{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},n=[r,r,r,r,r,r];this.texture=new $r(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new $i(5,5,5),o=new Je({name:"CubemapFromEquirect",uniforms:Gi(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ot,blending:wi});o.uniforms.tEquirect.value=t;let a=new Ze(n,o),s=t.minFilter;return t.minFilter===qt&&(t.minFilter=ht),new vr(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,r=!0,n=!0){let o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,r,n);e.setRenderTarget(o)}};var Vd=256,Wh=3,Xh=20,qd=256,Yd=16,qh=3,Yh=new N,Kh=new Re,oo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vr(1,10,null),this._boxMesh=new Ze(new $i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,n=100,o={}){let{size:a=256,position:s=Yh}=o,f=this._renderer;this._setSize(a);let u=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);let S=f.autoClear,m=f.autoClearColor,v=f.autoClearDepth,E=f.autoClearStencil,w=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,w===null&&(e.background=f.getClearColor(Kh));let c=new vr(r,n,g);return c.position.copy(s),c.update(f,e),f.autoClear=S,f.autoClearColor=m,f.autoClearDepth=v,f.autoClearStencil=E,e.background=w,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vd,yl(e))}_fromTexture(e,t){e.mapping===Ri||e.mapping===Xi?this._setSize(e.image.length===0?Vd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){let e=this._cubeSize,t=kd(e,!1,!1),r=Math.log2(e)-Wh;for(let n=0;n<=r;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=kd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){let n=this._boxMesh,o=this._cubeCamera;n.material=r,o.renderTarget=e,o.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),o.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ri||e.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Zh(),this._integrationMaterial=Jh());let t=this._cubeSize,r=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Yd);for(let a=0;a<=r;a++){let s=i.lodToRoughness(a,r);if(a>r-qh)o.roughness.value=s,this._renderCube(e,a,this._integrationMaterial);else{let f=s>0?Math.log2(t)+.5*Math.log2(6/(qd*Math.pow(s,4)))+.5:0;n.roughness.value=s,n.lodBias.value=f,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$h());let r=this._blurMaterial,n=r.uniforms,o=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=o.texture,this._renderCube(e,0,r),n.envMap.value=e.texture,this._renderCube(o,0,r)}};function kd(i,e,t){return new ji(i,{minFilter:qt,generateMipmaps:e,type:Dt,colorSpace:sr,depthBuffer:t})}function ao(i,e,t){return new Je({name:i,uniforms:e,vertexShader:Oe.cube_vert,fragmentShader:t,side:ot,blending:wi,depthTest:!1,depthWrite:!1})}function Zh(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jh(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $h(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Wd(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Xd(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Kd(i){let e=new WeakMap,t=new WeakMap,r=null;function n(m,v=!1){return m==null?null:v?a(m):o(m)}function o(m){if(m&&m.isTexture){let v=m.mapping;if(v===bo||v===yo)if(e.has(m)){let E=e.get(m).texture;return s(E,m.mapping)}else{let E=m.image;if(E&&E.height>0){let w=new ji(E.height);return w.fromEquirectangularTexture(i,m),e.set(m,w),m.addEventListener("dispose",u),s(w.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let v=m.mapping,E=v===bo||v===yo,w=v===Ri||v===Xi;if(E||w){let c=t.get(m),l=c!==void 0?c.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==l)return r===null&&(r=new oo(i)),c=E?r.fromEquirectangular(m,c):r.fromCubemap(m,c),c.texture.pmremVersion=m.pmremVersion,t.set(m,c),c.texture;if(c!==void 0)return c.texture;{let h=m.image;return E&&h&&h.height>0||w&&h&&f(h)?(r===null&&(r=new oo(i)),c=E?r.fromEquirectangular(m):r.fromCubemap(m),c.texture.pmremVersion=m.pmremVersion,t.set(m,c),m.addEventListener("dispose",g),c.texture):null}}}return m}function s(m,v){return v===bo?m.mapping=Ri:v===yo&&(m.mapping=Xi),m}function f(m){let v=0,E=6;for(let w=0;w<E;w++)m[w]!==void 0&&v++;return v===E}function u(m){let v=m.target;v.removeEventListener("dispose",u);let E=e.get(v);E!==void 0&&(e.delete(v),E.dispose())}function g(m){let v=m.target;v.removeEventListener("dispose",g);let E=t.get(v);E!==void 0&&(t.delete(v),E.dispose())}function S(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:n,dispose:S}}function Zd(i){let e={};function t(r){if(e[r]!==void 0)return e[r];let n=i.getExtension(r);return e[r]=n,n}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){let n=t(r);return n===null&&Wa("WebGLRenderer: "+r+" extension not supported."),n}}}function Jd(i,e,t,r){let n={},o=new WeakMap,a=new FinalizationRegistry(E=>delete n[E]);function s(E){f(E.target)}function f(E){E.index!==null&&e.remove(E.index);for(let c in E.attributes)e.remove(E.attributes[c]);E.removeEventListener("dispose",s),delete n[E.id],a.unregister(E);let w=o.get(E);w&&(e.remove(w),o.delete(E)),r.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function u(E,w){return n[w.id]!==void 0||(w.addEventListener("dispose",s),n[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function g(E){let w=E.attributes;for(let c in w)e.update(w[c],i.ARRAY_BUFFER)}function S(E){let w=E.index,c=E.attributes.position,l=0;if(c===void 0)return;let h=w!==null?w.array.length:c.array.length/3-1,T=c.count>=65535?kr:Vr,x=new T(Math.ceil(h/3)*6,1),A=x.array;if(w!==null){let d=w.array;l=w.version;for(let M=0,D=0;M<h;M+=3){let C=d[M+0],U=d[M+1],O=d[M+2];A[D++]=C,A[D++]=U,A[D++]=U,A[D++]=O,A[D++]=O,A[D++]=C}}else{l=c.version;for(let d=0,M=0;d<h;d+=3){let D=d+0,C=d+1,U=d+2;A[M++]=D,A[M++]=C,A[M++]=C,A[M++]=U,A[M++]=U,A[M++]=D}}x.version=l;let b=o.get(E);b&&e.remove(b),o.set(E,x)}function m(E){let w=o.get(E);if(w){let c=E.index;c!==null&&w.version<c.version&&S(E)}else S(E);return o.get(E)}function v(){for(let E in n){let w=n[E].deref();w!==void 0&&f(w)}}return{get:u,update:g,getWireframeAttribute:m,dispose:v}}function $d(i,e,t){let r;function n(S){r=S}let o,a;function s(S){o=S.type,a=S.bytesPerElement}function f(S,m){i.drawElements(r,m,o,S*a),t.update(m,r,1)}function u(S,m,v){v!==0&&(i.drawElementsInstanced(r,m,o,S*a,v),t.update(m,r,v))}function g(S,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,m,0,o,S,0,v);let w=0;for(let c=0;c<v;c++)w+=m[c];t.update(w,r,1)}this.setMode=n,this.setIndex=s,this.render=f,this.renderInstances=u,this.renderMultiDraw=g}function Qd(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(o,a,s){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=s*(o/3);break;case i.LINES:t.lines+=s*(o/2);break;case i.LINE_STRIP:t.lines+=s*(o-1);break;case i.LINE_LOOP:t.lines+=s*o;break;case i.POINTS:t.points+=s*o;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:r}}function jd(i,e,t){let r=new WeakMap,n=new Qe;function o(a,s,f){let u=a.morphTargetInfluences,g=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,S=g!==void 0?g.length:0,m=r.get(s);if(m===void 0||m.count!==S){let D=function(){d.dispose(),r.delete(s),s.removeEventListener("dispose",D)};m!==void 0&&m.texture.dispose();let v=s.morphAttributes.position!==void 0,E=s.morphAttributes.normal!==void 0,w=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],h=s.morphAttributes.color||[],T=0;v===!0&&(T=1),E===!0&&(T=2),w===!0&&(T=3);let x=s.attributes.position.count*T,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*A*4*S),d=new Ur(b,x,A,S);d.type=bt,d.needsUpdate=!0;let M=T*4;for(let C=0;C<S;C++){let U=c[C],O=l[C],F=h[C],P=x*A*4*C;for(let K=0;K<U.count;K++){let q=K*M;v===!0&&(n.fromBufferAttribute(U,K),b[P+q+0]=n.x,b[P+q+1]=n.y,b[P+q+2]=n.z,b[P+q+3]=0),E===!0&&(n.fromBufferAttribute(O,K),b[P+q+4]=n.x,b[P+q+5]=n.y,b[P+q+6]=n.z,b[P+q+7]=0),w===!0&&(n.fromBufferAttribute(F,K),b[P+q+8]=n.x,b[P+q+9]=n.y,b[P+q+10]=n.z,b[P+q+11]=F.itemSize===4?n.w:1)}}m={count:S,texture:d,size:new Se(x,A)},r.set(s,m),s.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let w=0;w<u.length;w++)v+=u[w];let E=s.morphTargetsRelative?1:1-v;f.getUniforms().setValue(i,"morphTargetBaseInfluence",E),f.getUniforms().setValue(i,"morphTargetInfluences",u)}f.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:o}}function eu(i,e,t,r,n){let o=new WeakMap;function a(u){let g=n.render.frame,S=u.geometry,m=e.get(u,S);if(o.get(m)!==g&&(e.update(m),o.set(m,g)),u.isInstancedMesh&&(u.hasEventListener("dispose",f)===!1&&u.addEventListener("dispose",f),o.get(u)!==g&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),o.set(u,g))),u.isSkinnedMesh){let v=u.skeleton;o.get(v)!==g&&(v.update(),o.set(v,g))}return m}function s(){o=new WeakMap}function f(u){let g=u.target;g.removeEventListener("dispose",f),r.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:a,dispose:s}}var Qh={[_o]:"LINEAR_TONE_MAPPING",[vo]:"REINHARD_TONE_MAPPING",[xo]:"CINEON_TONE_MAPPING",[So]:"ACES_FILMIC_TONE_MAPPING",[Eo]:"AGX_TONE_MAPPING",[To]:"NEUTRAL_TONE_MAPPING",[Mo]:"CUSTOM_TONE_MAPPING"};function tu(i,e,t,r,n,o){let a=new st(e,t,{type:i,depthBuffer:n,stencilBuffer:o,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,f=null,u=null,g=new it;g.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let S=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new Ze(g,S),v=new zi(-1,1,1,-1,0,1),E=null,w=null,c=!1,l,h=null,T=[],x=!1;this.setSize=function(A,b){a.setSize(A,b),s!==null&&s.setSize(A,b),f!==null&&f.setSize(A,b);for(let d=0;d<T.length;d++){let M=T[d];M.setSize&&M.setSize(A,b)}},this.setEffects=function(A){T=A,x=T.length>0&&T[0].isRenderPass===!0;let b=a.width,d=a.height;T.length>0&&s===null&&(s=new st(b,d,{type:Dt,depthBuffer:!1,stencilBuffer:!1}),f=new st(b,d,{type:Dt,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&T.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&u===null&&(u=new Ut(b,d),o===!0&&(u.format=ei,u.type=xi)),a.dispose(),a.depthTexture=M?u:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<T.length;D++){let C=T[D];C.setSize&&C.setSize(b,d),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(A,b){if(c||A.toneMapping===Qt&&T.length===0)return!1;if(h=b,b!==null){let d=b.width,M=b.height;(a.width!==d||a.height!==M)&&this.setSize(d,M)}return x===!1&&A.setRenderTarget(a),l=A.toneMapping,A.toneMapping=Qt,!0},this.hasRenderPass=function(){return x},this.end=function(A,b){A.toneMapping=l,c=!0;let d=a,M=s;for(let D=0;D<T.length;D++){let C=T[D];C.enabled!==!1&&(C.render(A,M,d,b),C.needsSwap!==!1&&(d=M,M=M===s?f:s))}if(E!==A.outputColorSpace||w!==A.toneMapping){E=A.outputColorSpace,w=A.toneMapping,S.defines={},Fe.getTransfer(E)===Ye&&(S.defines.SRGB_TRANSFER="");let D=Qh[w];D&&(S.defines[D]=""),S.needsUpdate=!0}S.uniforms.tDiffuse.value=d.texture,A.setRenderTarget(h),A.render(m,v),h=null,c=!1},this.isCompositing=function(){return c},this.dispose=function(){a.dispose(),s!==null&&s.dispose(),f!==null&&f.dispose(),g.dispose(),S.dispose()}}var lu=new at,cu=new Ut(1,1),fu=new Qr(1),du=new Ur,uu=new ko,hu=new $r,iu=[],ru=[],nu=new Float32Array(16),ou=new Float32Array(9),au=new Float32Array(4);function ln(i,e,t){let r=i[0];if(r<=0||r>0)return i;let n=e*t,o=iu[n];if(o===void 0&&(o=new Float32Array(n),iu[n]=o),e!==0){r.toArray(o,0);for(let a=1,s=0;a!==e;++a)s+=t,i[a].toArray(o,s)}return o}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,r=i.length;t<r;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,r=e.length;t<r;t++)i[t]=e[t]}function La(i,e){let t=ru[e];t===void 0&&(t=new Int32Array(e),ru[e]=t);for(let r=0;r!==e;++r)t[r]=i.allocateTextureUnit();return t}function jh(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function tp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function rp(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(At(t,r))return;au.set(r),i.uniformMatrix2fv(this.addr,!1,au),wt(t,r)}}function np(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(At(t,r))return;ou.set(r),i.uniformMatrix3fv(this.addr,!1,ou),wt(t,r)}}function op(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(At(t,r))return;nu.set(r),i.uniformMatrix4fv(this.addr,!1,nu),wt(t,r)}}function ap(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function lp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function cp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function fp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function hp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function Da(i){return i.version===0&&(i.compareFunction=Uo,i.needsUpdate=!0),i}function pp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n);let o;this.type===i.SAMPLER_2D_SHADOW?o=Da(cu):o=lu,t.setTexture2D(e||o,n)}function mp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTexture3D(e||uu,n)}function gp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Da(fu):o=hu,t.setTextureCube(e||o,n)}function _p(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTexture2DArray(e||du,n)}function vp(i){switch(i){case 5126:return jh;case 35664:return ep;case 35665:return tp;case 35666:return ip;case 35674:return rp;case 35675:return np;case 35676:return op;case 5124:case 35670:return ap;case 35667:case 35671:return sp;case 35668:case 35672:return lp;case 35669:case 35673:return cp;case 5125:return fp;case 36294:return dp;case 36295:return up;case 36296:return hp;case 35678:case 36198:case 36298:case 36306:case 35682:return pp;case 35679:case 36299:case 36307:return mp;case 35680:case 36300:case 36308:case 36293:return gp;case 36289:case 36303:case 36311:case 36292:return _p}}function xp(i,e){i.uniform1fv(this.addr,e)}function Sp(i,e){let t=ln(e,this.size,2);i.uniform2fv(this.addr,t)}function Mp(i,e){let t=ln(e,this.size,3);i.uniform3fv(this.addr,t)}function Ep(i,e){let t=ln(e,this.size,4);i.uniform4fv(this.addr,t)}function Tp(i,e){let t=ln(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bp(i,e){let t=ln(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yp(i,e){let t=ln(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ap(i,e){i.uniform1iv(this.addr,e)}function wp(i,e){i.uniform2iv(this.addr,e)}function Rp(i,e){i.uniform3iv(this.addr,e)}function Cp(i,e){i.uniform4iv(this.addr,e)}function Pp(i,e){i.uniform1uiv(this.addr,e)}function Lp(i,e){i.uniform2uiv(this.addr,e)}function Dp(i,e){i.uniform3uiv(this.addr,e)}function Ip(i,e){i.uniform4uiv(this.addr,e)}function Np(i,e,t){let r=this.cache,n=e.length,o=La(t,n);At(r,o)||(i.uniform1iv(this.addr,o),wt(r,o));let a;this.type===i.SAMPLER_2D_SHADOW?a=Da(cu):a=lu;for(let s=0;s!==n;++s)t.setTexture2D(e[s]||a,o[s])}function Up(i,e,t){let r=this.cache,n=e.length,o=La(t,n);At(r,o)||(i.uniform1iv(this.addr,o),wt(r,o));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||uu,o[a])}function Fp(i,e,t){let r=this.cache,n=e.length,o=La(t,n);At(r,o)||(i.uniform1iv(this.addr,o),wt(r,o));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Da(fu):a=hu;for(let s=0;s!==n;++s)t.setTextureCube(e[s]||a,o[s])}function Op(i,e,t){let r=this.cache,n=e.length,o=La(t,n);At(r,o)||(i.uniform1iv(this.addr,o),wt(r,o));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||du,o[a])}function Bp(i){switch(i){case 5126:return xp;case 35664:return Sp;case 35665:return Mp;case 35666:return Ep;case 35674:return Tp;case 35675:return bp;case 35676:return yp;case 5124:case 35670:return Ap;case 35667:case 35671:return wp;case 35668:case 35672:return Rp;case 35669:case 35673:return Cp;case 5125:return Pp;case 36294:return Lp;case 36295:return Dp;case 36296:return Ip;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Fp;case 36289:case 36303:case 36311:case 36292:return Op}}var ps=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=vp(t.type)}},ms=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bp(t.type)}},gs=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let n=this.seq;for(let o=0,a=n.length;o!==a;++o){let s=n[o];s.setValue(e,t[s.id],r)}}},hs=/(\w+)(\])?(\[|\.)?/g;function su(i,e){i.seq.push(e),i.map[e.id]=e}function Gp(i,e,t){let r=i.name,n=r.length;for(hs.lastIndex=0;;){let o=hs.exec(r),a=hs.lastIndex,s=o[1],f=o[2]==="]",u=o[3];if(f&&(s=s|0),u===void 0||u==="["&&a+2===n){su(t,u===void 0?new ps(s,i,e):new ms(s,i,e));break}else{let S=t.map[s];S===void 0&&(S=new gs(s),su(t,S)),t=S}}}var er=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){let s=e.getActiveUniform(t,a),f=e.getUniformLocation(t,s.name);Gp(s,f,this)}let n=[],o=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):o.push(a);n.length>0&&(this.seq=n.concat(o))}setValue(e,t,r,n){let o=this.map[t];o!==void 0&&o.setValue(e,r,n)}setOptional(e,t,r){let n=t[r];n!==void 0&&this.setValue(e,r,n)}static upload(e,t,r,n){for(let o=0,a=t.length;o!==a;++o){let s=t[o],f=r[s.id];f.needsUpdate!==!1&&s.setValue(e,f.value,n)}}static seqWithValue(e,t){let r=[];for(let n=0,o=e.length;n!==o;++n){let a=e[n];a.id in t&&r.push(a)}return r}};function _s(i,e,t){let r=i.createShader(e);return i.shaderSource(r,t),i.compileShader(r),r}var zp=37297,Hp=0;function Vp(i,e){let t=i.split(`
`),r=[],n=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=n;a<o;a++){let s=a+1;r.push(`${s===e?">":" "} ${s}: ${t[a]}`)}return r.join(`
`)}var pu=new De;function kp(i){Fe._getMatrix(pu,Fe.workingColorSpace,i);let e=`mat3( ${pu.elements.map(t=>t.toFixed(4))} )`;switch(Fe.getTransfer(i)){case lr:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mu(i,e,t){let r=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(r&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+Vp(i.getShaderSource(e),s)}else return o}function Wp(i,e){let t=kp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xp={[_o]:"Linear",[vo]:"Reinhard",[xo]:"Cineon",[So]:"ACESFilmic",[Eo]:"AgX",[To]:"Neutral",[Mo]:"Custom"};function qp(i,e){let t=Xp[e];return t===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ia=new N;function Yp(){Fe.getLuminanceCoefficients(Ia);let i=Ia.x.toFixed(4),e=Ia.y.toFixed(4),t=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function Zp(i){let e=[];for(let t in i){let r=i[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function Jp(i,e){let t={},r=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){let o=i.getActiveAttrib(e,n),a=o.name,s=1;o.type===i.FLOAT_MAT2&&(s=2),o.type===i.FLOAT_MAT3&&(s=3),o.type===i.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:i.getAttribLocation(e,a),locationSize:s}}return t}function so(i){return i!==""}function gu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _u(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $p=/^[ \t]*#include +<([\w\d./]+)>/gm;function vs(i){return i.replace($p,Qp)}function Qp(i,e){let t=Oe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vs(t)}var jp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(i){return i.replace(jp,em)}function em(i,e,t,r){let n="";for(let o=parseInt(e);o<parseInt(t);o++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return n}function xu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var tm={[Sr]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function im(i){return tm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rm={[Xi]:"ENVMAP_MODE_REFRACTION"};function nm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var om={[go]:"ENVMAP_BLENDING_MULTIPLY",[sl]:"ENVMAP_BLENDING_MIX",[ll]:"ENVMAP_BLENDING_ADD"};function am(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":om[i.combine]||"ENVMAP_BLENDING_NONE"}function Su(i,e,t,r){let n=i.getContext(),o=t.defines,a=t.vertexShader,s=t.fragmentShader,f=im(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=nm(t),S=am(t),m=Kp(t),v=Zp(o),E=n.createProgram(),w,c,l=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(so).join(`
`),w.length>0&&(w+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(so).join(`
`),c.length>0&&(c+=`
`)):(w=[xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),c=[xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMap?"#define "+S:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qt?"#define TONE_MAPPING":"",t.toneMapping!==Qt?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Qt?qp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Wp("linearToOutputTexel",t.outputColorSpace),Yp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),a=vs(a),a=gu(a,t),a=_u(a,t),s=vs(s),s=gu(s,t),s=_u(s,t),a=vu(a),s=vu(s),t.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,w=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,c=["#define varying in",t.glslVersion===ka?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ka?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let h=l+w+a,T=l+c+s,x=_s(n,n.VERTEX_SHADER,h),A=_s(n,n.FRAGMENT_SHADER,T);n.attachShader(E,x),n.attachShader(E,A),t.index0AttributeName!==void 0?n.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(E,0,"position"),n.linkProgram(E);function b(C){if(i.debug.checkShaderErrors){let U=n.getProgramInfoLog(E)||"",O=n.getShaderInfoLog(x)||"",F=n.getShaderInfoLog(A)||"",P=U.trim(),K=O.trim(),q=F.trim(),B=!0,j=!0;if(n.getProgramParameter(E,n.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(n,E,x,A);else{let V=mu(n,x,"vertex"),Q=mu(n,A,"fragment");We("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(E,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+V+`
`+Q)}else P!==""?Ae("WebGLProgram: Program Info Log:",P):(K===""||q==="")&&(j=!1);j&&(C.diagnostics={runnable:B,programLog:P,vertexShader:{log:K,prefix:w},fragmentShader:{log:q,prefix:c}})}n.deleteShader(x),n.deleteShader(A),d=new er(n,E),M=Jp(n,E)}let d;this.getUniforms=function(){return d===void 0&&b(this),d};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=n.getProgramParameter(E,zp)),D},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hp++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=x,this.fragmentShader=A,this}var sm=0,Na=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(r)===!1&&(n.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new xs(e),t.set(e,r)),r}},xs=class{constructor(e){this.id=sm++,this.code=e,this.usedTimes=0}};function lm(i){return i===ti||i===or||i===ar}function Mu(i,e,t,r,n,o){let a=new Al,s=new Na,f=new Set,u=[],g=new Map,S=r.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(d){return f.add(d),d===0?"uv":`uv${d}`}function E(d,M,D,C,U,O){let F=C.fog,P=U.geometry,K=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,q=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,B=e.get(d.envMap||K,q),j=m[d.type],V=r.precision;d.precision!==null&&(V=r.getMaxPrecision(d.precision),V!==d.precision&&Ae("WebGLProgram.getParameters:",d.precision,"not supported, using",V,"instead."));let Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ee=Q!==void 0?Q.length:0,Ee=0;P.morphAttributes.position!==void 0&&(Ee=1),P.morphAttributes.normal!==void 0&&(Ee=2),P.morphAttributes.color!==void 0&&(Ee=3);let Pe,X,le,ge;if(j){let _e=gi[j];Pe=_e.vertexShader,X=_e.fragmentShader}else{Pe=d.vertexShader,X=d.fragmentShader;let _e=s.getVertexShaderStage(d),tt=s.getFragmentShaderStage(d);s.update(d,_e,tt),le=_e.id,ge=tt.id}let re=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),xe=U.isInstancedMesh===!0,He=U.isBatchedMesh===!0,Me=!!d.map,ke=!!d.matcap,et=!!B,Ve=et&&B.isPMREMTexture===!0,Et=!!d.aoMap,mt=!!d.lightMap,Zt=!!d.bumpMap&&d.wireframe===!1,dt=!!d.normalMap,Ai=!!d.displacementMap,Rt=!!d.emissiveMap,oi=!!d.metalnessMap,ai=!!d.roughnessMap,si=d.anisotropy>0,I=d.clearcoat>0,li=d.diffuseRoughness>0,lt=d.dispersion>0,ct=d.retroreflectivity>0,pe=d.iridescence>0,Tt=d.sheen>0,Ie=d.transmission>0,Ne=si&&!!d.anisotropyMap,y=I&&!!d.clearcoatMap,p=I&&!!d.clearcoatNormalMap,z=I&&!!d.clearcoatRoughnessMap,ie=li&&!!d.diffuseRoughnessMap,$=pe&&!!d.iridescenceMap,ae=pe&&!!d.iridescenceThicknessMap,ue=Tt&&!!d.sheenColorMap,Y=Tt&&!!d.sheenRoughnessMap,Z=!!d.specularMap,ce=!!d.specularColorMap,R=!!d.specularIntensityMap,J=Ie&&!!d.transmissionMap,W=Ie&&!!d.thicknessMap,fe=!!d.gradientMap,oe=!!d.alphaMap,se=d.alphaTest>0,Ce=!!d.alphaHash,ze=!!d.extensions,ne=Qt;d.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Le=Ve?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Be={shaderID:j,shaderType:d.type,shaderName:d.name,vertexShader:Pe,fragmentShader:X,defines:d.defines,customVertexShaderID:le,customFragmentShaderID:ge,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:V,batching:He,batchingColor:He&&U._colorsTexture!==null,instancing:xe,instancingColor:xe&&U.instanceColor!==null,instancingMorph:xe&&U.morphTexture!==null,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Me,matcap:ke,envMap:et,envMapMode:et&&B.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?Le.length-1:null,envMapSize:Ve?Le[0].width:null,aoMap:Et,lightMap:mt,bumpMap:Zt,normalMap:dt,displacementMap:Ai,emissiveMap:Rt,normalMapObjectSpace:dt&&d.normalMapType===ul,normalMapTangentSpace:dt&&d.normalMapType===kn,packedNormalMap:dt&&d.normalMapType===kn&&lm(d.normalMap.format),metalnessMap:oi,roughnessMap:ai,anisotropy:si,anisotropyMap:Ne,clearcoat:I,clearcoatMap:y,clearcoatNormalMap:p,clearcoatRoughnessMap:z,diffuseRoughness:li,diffuseRoughnessMap:ie,dispersion:lt,retroreflection:ct,iridescence:pe,iridescenceMap:$,iridescenceThicknessMap:ae,sheen:Tt,sheenColorMap:ue,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:ce,specularIntensityMap:R,transmission:Ie,transmissionMap:J,thicknessMap:W,gradientMap:fe,opaque:d.transparent===!1&&d.blending===ki&&d.alphaToCoverage===!1,alphaMap:oe,alphaTest:se,alphaHash:Ce,combine:d.combine,mapUv:Me&&v(d.map.channel),aoMapUv:Et&&v(d.aoMap.channel),lightMapUv:mt&&v(d.lightMap.channel),bumpMapUv:Zt&&v(d.bumpMap.channel),normalMapUv:dt&&v(d.normalMap.channel),displacementMapUv:Ai&&v(d.displacementMap.channel),emissiveMapUv:Rt&&v(d.emissiveMap.channel),metalnessMapUv:oi&&v(d.metalnessMap.channel),roughnessMapUv:ai&&v(d.roughnessMap.channel),anisotropyMapUv:Ne&&v(d.anisotropyMap.channel),clearcoatMapUv:y&&v(d.clearcoatMap.channel),clearcoatNormalMapUv:p&&v(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&v(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&v(d.diffuseRoughnessMap.channel),iridescenceMapUv:$&&v(d.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(d.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&v(d.sheenColorMap.channel),sheenRoughnessMapUv:Y&&v(d.sheenRoughnessMap.channel),specularMapUv:Z&&v(d.specularMap.channel),specularColorMapUv:ce&&v(d.specularColorMap.channel),specularIntensityMapUv:R&&v(d.specularIntensityMap.channel),transmissionMapUv:J&&v(d.transmissionMap.channel),thicknessMapUv:W&&v(d.thicknessMap.channel),alphaMapUv:oe&&v(d.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(dt||si),vertexNormals:!!P.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(Me||oe),fog:!!F,useFog:d.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||P.attributes.normal===void 0&&dt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:te,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Ee,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:O.filter(_e=>_e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Me&&d.map.isVideoTexture===!0&&Fe.getTransfer(d.map.colorSpace)===Ye,decodeVideoTextureEmissive:Rt&&d.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(d.emissiveMap.colorSpace)===Ye,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ot,flipSided:d.side===ot,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ze&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&d.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Be.vertexUv1s=f.has(1),Be.vertexUv2s=f.has(2),Be.vertexUv3s=f.has(3),f.clear(),Be}function w(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let D in d.defines)M.push(D),M.push(d.defines[D]);return d.isRawShaderMaterial===!1&&(c(M,d),l(M,d),M.push(i.outputColorSpace)),M.push(d.customProgramCacheKey),M.join()}function c(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbes),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function l(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function h(d){let M=m[d.type],D;if(M){let C=gi[M];D=Kl.clone(C.uniforms)}else D=d.uniforms;return D}function T(d,M){let D=g.get(M);return D!==void 0?++D.usedTimes:(D=new Su(i,M,d,n),u.push(D),g.set(M,D)),D}function x(d){if(--d.usedTimes===0){let M=u.indexOf(d);u[M]=u[u.length-1],u.pop(),g.delete(d.cacheKey),d.destroy()}}function A(d){s.remove(d)}function b(){s.dispose()}return{getParameters:E,getProgramCacheKey:w,getUniforms:h,acquireProgram:T,releaseProgram:x,releaseShaderCache:A,programs:u,dispose:b}}function Eu(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let s=i.get(a);return s===void 0&&(s={},i.set(a,s)),s}function r(a){i.delete(a)}function n(a,s,f){i.get(a)[s]=f}function o(){i=new WeakMap}return{has:e,get:t,remove:r,update:n,dispose:o}}function cm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Tu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bu(){let i=[],e=0,t=[],r=[],n=[];function o(){e=0,t.length=0,r.length=0,n.length=0}function a(m){let v=0;return m.isInstancedMesh&&(v+=2),m.isSkinnedMesh&&(v+=1),v}function s(m,v,E,w,c,l){let h=i[e];return h===void 0?(h={id:m.id,object:m,geometry:v,material:E,materialVariant:a(m),groupOrder:w,renderOrder:m.renderOrder,z:c,group:l},i[e]=h):(h.id=m.id,h.object=m,h.geometry=v,h.material=E,h.materialVariant=a(m),h.groupOrder=w,h.renderOrder=m.renderOrder,h.z=c,h.group=l),e++,h}function f(m,v,E,w,c,l,h){h.reversedDepth===!0&&(c=-c);let T=s(m,v,E,w,c,l);E.transmission>0?r.push(T):E.transparent===!0?n.push(T):t.push(T)}function u(m,v,E,w,c,l){let h=s(m,v,E,w,c,l);E.transmission>0?r.unshift(h):E.transparent===!0?n.unshift(h):t.unshift(h)}function g(m,v){t.length>1&&t.sort(m||cm),r.length>1&&r.sort(v||Tu),n.length>1&&n.sort(v||Tu)}function S(){for(let m=e,v=i.length;m<v;m++){let E=i[m];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:n,init:o,push:f,unshift:u,finish:S,sort:g}}function yu(){let i=new WeakMap;function e(r,n){let o=i.get(r),a;return o===void 0?(a=new bu,i.set(r,[a])):n>=o.length?(a=new bu,o.push(a)):a=o[n],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function fm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Re};break;case"SpotLight":t={position:new N,direction:new N,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function dm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var um=0;function hm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Au(i){let e=new fm,t=dm(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new N);let n=new N,o=new Ge,a=new Ge;function s(u){let g=0,S=0,m=0;for(let O=0;O<9;O++)r.probe[O].set(0,0,0);let v=0,E=0,w=0,c=0,l=0,h=0,T=0,x=0,A=0,b=0,d=0,M=0,D=0,C=0;u.sort(hm);for(let O=0,F=u.length;O<F;O++){let P=u[O],K=P.color,q=P.intensity,B=P.distance,j=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ti?j=P.shadow.map.texture:j=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)g+=K.r*q,S+=K.g*q,m+=K.b*q;else if(P.isLightProbe){for(let V=0;V<9;V++)r.probe[V].addScaledVector(P.sh.coefficients[V],q);C++}else if(P.isSunLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,ee=t.get(P);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),r.sunShadow[E]=ee,r.sunShadowMap[E]=j;let Ee=Q.getViewportCount();for(let Pe=0;Pe<Ee;Pe++)r.sunShadowMatrix[w+Pe]=Q.getMatrix(Pe),r.sunShadowCascade[w+Pe]=Q._cascadeData[Pe];w+=Ee,E++}r.sun[v]=V,v++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,ee=t.get(P);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,r.directionalShadow[c]=ee,r.directionalShadowMap[c]=j,r.directionalShadowMatrix[c]=P.shadow.matrix,A++}r.directional[c]=V,c++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(K).multiplyScalar(q),V.distance=B,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,r.spot[h]=V;let Q=P.shadow;if(P.map&&(r.spotLightMap[M]=P.map,M++,Q.updateMatrices(P),P.castShadow&&D++),r.spotLightMatrix[h]=Q.matrix,P.castShadow){let ee=t.get(P);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,r.spotShadow[h]=ee,r.spotShadowMap[h]=j,d++}h++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(K).multiplyScalar(q),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),r.rectArea[T]=V,T++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let Q=P.shadow,ee=t.get(P);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,ee.shadowCameraNear=Q.camera.near,ee.shadowCameraFar=Q.camera.far,r.pointShadow[l]=ee,r.pointShadowMap[l]=j,r.pointShadowMatrix[l]=P.shadow.matrix,b++}r.point[l]=V,l++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(q),V.groundColor.copy(P.groundColor).multiplyScalar(q),r.hemi[x]=V,x++}}T>0&&(i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=me.LTC_FLOAT_1,r.rectAreaLTC2=me.LTC_FLOAT_2):(r.rectAreaLTC1=me.LTC_HALF_1,r.rectAreaLTC2=me.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=S,r.ambient[2]=m;let U=r.hash;(U.sunLength!==v||U.directionalLength!==c||U.pointLength!==l||U.spotLength!==h||U.rectAreaLength!==T||U.hemiLength!==x||U.numSunShadows!==E||U.numDirectionalShadows!==A||U.numPointShadows!==b||U.numSpotShadows!==d||U.numSpotMaps!==M||U.numLightProbes!==C)&&(r.sun.length=v,r.directional.length=c,r.spot.length=h,r.rectArea.length=T,r.point.length=l,r.hemi.length=x,r.sunShadow.length=E,r.sunShadowMap.length=E,r.sunShadowMatrix.length=w,r.sunShadowCascade.length=w,r.directionalShadow.length=A,r.directionalShadowMap.length=A,r.directionalShadowMatrix.length=A,r.pointShadow.length=b,r.pointShadowMap.length=b,r.pointShadowMatrix.length=b,r.spotShadow.length=d,r.spotShadowMap.length=d,r.spotLightMatrix.length=d+M-D,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=D,r.numLightProbes=C,U.sunLength=v,U.directionalLength=c,U.pointLength=l,U.spotLength=h,U.rectAreaLength=T,U.hemiLength=x,U.numSunShadows=E,U.numDirectionalShadows=A,U.numPointShadows=b,U.numSpotShadows=d,U.numSpotMaps=M,U.numLightProbes=C,r.version=um++)}function f(u,g){let S=0,m=0,v=0,E=0,w=0,c=0,l=g.matrixWorldInverse;for(let h=0,T=u.length;h<T;h++){let x=u[h];if(x.isSunLight){let A=r.sun[S];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(l),S++}else if(x.isDirectionalLight){let A=r.directional[m];A.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(l),m++}else if(x.isSpotLight){let A=r.spot[E];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(l),A.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(l),E++}else if(x.isRectAreaLight){let A=r.rectArea[w];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(l),a.identity(),o.copy(x.matrixWorld),o.premultiply(l),a.extractRotation(o),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),w++}else if(x.isPointLight){let A=r.point[v];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(l),v++}else if(x.isHemisphereLight){let A=r.hemi[c];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(l),c++}}}return{setup:s,setupView:f,state:r}}function wu(i){let e=new Au(i),t=[],r=[],n=[];function o(S){g.camera=S,t.length=0,r.length=0,n.length=0}function a(S){S.isLightProbeGrid?n.push(S):t.push(S)}function s(S){r.push(S)}function f(){e.setup(t),n.sort((S,m)=>S.priority-m.priority||S.id-m.id)}function u(S){e.setupView(t,S)}let g={lightsArray:t,shadowsArray:r,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:g,setupLights:f,setupLightsView:u,pushLight:a,pushShadow:s}}function Ru(i){let e=new WeakMap;function t(n,o=0){let a=e.get(n),s;return a===void 0?(s=new wu(i),e.set(n,[s])):o>=a.length?(s=new wu(i),a.push(s)):s=a[o],s}function r(){e=new WeakMap}return{get:t,dispose:r}}var Cu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,Pu=`
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;

void main() {

	const float samples = float( VSM_SAMPLES );

	float mean = 0.0;
	float squared_mean = 0.0;

	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {

		float uvOffset = uvStart + i * uvStride;

		#ifdef HORIZONTAL_PASS

			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;

		#else

			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;

		#endif

	}

	mean = mean / samples;
	squared_mean = squared_mean / samples;

	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );

	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );

}
`;var mm=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],gm=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Lu=new Ge,lo=new N,Ss=new N;function Du(i,e,t){let r=new yi,n=new Se,o=new Se,a=new Qe,s=new Ea,f=new Ta,u={},g=t.maxTextureSize,S={[ci]:ot,[ot]:ci,[Ot]:Ot},m=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Cu,fragmentShader:Pu}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let E=new it;E.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Ze(E,m),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let l=this.type;this.render=function(b,d,M){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||b.length===0)return;this.type===Us&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(wi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=l!==this.type;F&&d.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(K=>K.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,K=b.length;P<K;P++){let q=b[P],B=q.shadow;if(B===void 0){Ae("WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let j=B.getFrameExtents();n.multiply(j),o.copy(B.mapSize),(n.x>g||n.y>g)&&(n.x>g&&(o.x=Math.floor(g/j.x),n.x=o.x*j.x,B.mapSize.x=o.x),n.y>g&&(o.y=Math.floor(g/j.y),n.y=o.y*j.y,B.mapSize.y=o.y));let V=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===nr){if(q.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new st(n.x,n.y,{format:ti,type:Dt,minFilter:ht,magFilter:ht,generateMipmaps:!1}),B.map.texture.name=q.name+".shadowMap",B.map.depthTexture=new Ut(n.x,n.y,bt),B.map.depthTexture.name=q.name+".shadowMapDepth",B.map.depthTexture.format=$t,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ft,B.map.depthTexture.magFilter=ft}else q.isPointLight?(B.map=new ji(n.x),B.map.depthTexture=new Qr(n.x,Lt)):(B.map=new st(n.x,n.y),B.map.depthTexture=new Ut(n.x,n.y,Lt)),B.map.depthTexture.name=q.name+".shadowMap",B.map.depthTexture.format=$t,this.type===Sr?(B.map.depthTexture.compareFunction=V?No:Lr,B.map.depthTexture.minFilter=ht,B.map.depthTexture.magFilter=ht):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ft,B.map.depthTexture.magFilter=ft);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();q.isPointLight!==!0&&B.updateMatrices(q,M);let ee=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let Ee=0;Ee<Q;Ee++){let Pe=B.getCamera(Ee);if(q.isPointLight){let X=B.camera,le=B.matrix,ge=q.distance||X.far;ge!==X.far&&(X.far=ge,X.updateProjectionMatrix()),lo.setFromMatrixPosition(q.matrixWorld),X.position.copy(lo),Ss.copy(X.position),Ss.add(mm[Ee]),X.up.copy(gm[Ee]),X.lookAt(Ss),X.updateMatrixWorld(),le.makeTranslation(-lo.x,-lo.y,-lo.z),Lu.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Lu,X.coordinateSystem,X.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(B.map),i.clear());let X=B.getViewport(Ee);a.set(o.x*X.x,o.y*X.y,o.x*X.z,o.y*X.w),O.viewport(a)}r=B.getFrustum(Ee),x(d,M,Pe,q,ee,this.type)}B.isPointLightShadow!==!0&&this.type===nr&&h(B,M),B.needsUpdate=!1}l=this.type,c.needsUpdate=!1,i.setRenderTarget(D,C,U)};function h(b,d){let M=e.update(w);m.defines.VSM_SAMPLES!==b.blurSamples&&(m.defines.VSM_SAMPLES=b.blurSamples,v.defines.VSM_SAMPLES=b.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),b.mapPass===null?b.mapPass=new st(n.x,n.y,{format:ti,type:Dt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),m.uniforms.shadow_pass.value=b.map.depthTexture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(d,null,M,m,w,null),v.uniforms.shadow_pass.value=b.mapPass.texture,v.uniforms.resolution.value.set(b.map.width,b.map.height),v.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(d,null,M,v,w,null)}function T(b,d,M,D){let C=null,U=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)C=U;else if(C=M.isPointLight===!0?f:s,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let O=C.uuid,F=d.uuid,P=u[O];P===void 0&&(P={},u[O]=P);let K=P[F];K===void 0&&(K=C.clone(),P[F]=K,d.addEventListener("dispose",A)),C=K}if(C.visible=d.visible,C.wireframe=d.wireframe,D===nr?C.side=d.shadowSide!==null?d.shadowSide:d.side:C.side=d.shadowSide!==null?d.shadowSide:S[d.side],C.alphaMap=d.alphaMap,C.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,C.map=d.map,C.clipShadows=d.clipShadows,C.clippingPlanes=d.clippingPlanes,C.clipIntersection=d.clipIntersection,C.displacementMap=d.displacementMap,C.displacementScale=d.displacementScale,C.displacementBias=d.displacementBias,C.wireframeLinewidth=d.wireframeLinewidth,C.linewidth=d.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=M}return C}function x(b,d,M,D,C,U){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===nr)&&(!b.frustumCulled||b.intersectsFrustum(r))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let P=e.update(b),K=b.material;if(Array.isArray(K)){let q=P.groups;for(let B=0,j=q.length;B<j;B++){let V=q[B],Q=K[V.materialIndex];if(Q&&Q.visible){let ee=T(b,Q,D,U);b.onBeforeShadow(i,b,d,M,P,ee,V),i.renderBufferDirect(M,null,P,ee,b,V),b.onAfterShadow(i,b,d,M,P,ee,V)}}}else if(K.visible){let q=T(b,K,D,U);b.onBeforeShadow(i,b,d,M,P,q,null),i.renderBufferDirect(M,null,P,q,b,null),b.onAfterShadow(i,b,d,M,P,q,null)}}let F=b.children;for(let P=0,K=F.length;P<K;P++)x(F[P],d,M,D,C,U)}function A(b){b.target.removeEventListener("dispose",A);for(let M in u){let D=u[M],C=b.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function Iu(i,e){function t(){let R=!1,J=new Qe,W=null,fe=new Qe(0,0,0,0);return{setMask:function(oe){W!==oe&&!R&&(i.colorMask(oe,oe,oe,oe),W=oe)},setLocked:function(oe){R=oe},setClear:function(oe,se,Ce,ze,ne){ne===!0&&(oe*=ze,se*=ze,Ce*=ze),J.set(oe,se,Ce,ze),fe.equals(J)===!1&&(i.clearColor(oe,se,Ce,ze),fe.copy(J))},reset:function(){R=!1,W=null,fe.set(-1,0,0,0)}}}function r(){let R=!1,J=!1,W=null,fe=null,oe=null;return{setReversed:function(se){if(J!==se){let Ce=e.get("EXT_clip_control");se?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),J=se;let ze=oe;oe=null,this.setClear(ze)}},getReversed:function(){return J},setTest:function(se){se?te(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(se){W!==se&&!R&&(i.depthMask(se),W=se)},setFunc:function(se){if(J&&(se=El[se]),fe!==se){switch(se){case el:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case il:i.depthFunc(i.LESS);break;case fn:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case ol:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=se}},setLocked:function(se){R=se},setClear:function(se){oe!==se&&(oe=se,J&&(se=1-se),i.clearDepth(se))},reset:function(){R=!1,W=null,fe=null,oe=null,J=!1}}}function n(){let R=!1,J=null,W=null,fe=null,oe=null,se=null,Ce=null,ze=null,ne=null;return{setTest:function(Le){R||(Le?te(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(Le){J!==Le&&!R&&(i.stencilMask(Le),J=Le)},setFunc:function(Le,Be,_e){(W!==Le||fe!==Be||oe!==_e)&&(i.stencilFunc(Le,Be,_e),W=Le,fe=Be,oe=_e)},setOp:function(Le,Be,_e){(se!==Le||Ce!==Be||ze!==_e)&&(i.stencilOp(Le,Be,_e),se=Le,Ce=Be,ze=_e)},setLocked:function(Le){R=Le},setClear:function(Le){ne!==Le&&(i.clearStencil(Le),ne=Le)},reset:function(){R=!1,J=null,W=null,fe=null,oe=null,se=null,Ce=null,ze=null,ne=null}}}let o=new t,a=new r,s=new n,f={},u=new WeakMap,g={},S={},m={},v=new WeakMap,E=[],w=null,c=!1,l=null,h=null,T=null,x=null,A=null,b=null,d=null,M=new Re(0,0,0),D=0,C=!1,U=null,O=null,F=null,P=null,K=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=j>=2);let Q=null,ee={},Ee=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),X=new Qe().fromArray(Ee),le=new Qe().fromArray(Pe);function ge(R,J,W,fe){let oe=new Uint8Array(4),se=i.createTexture();i.bindTexture(R,se),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<W;Ce++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(J+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return se}let re={};re[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),te(i.DEPTH_TEST),a.setFunc(fn),Zt(!1),dt(Ga),te(i.CULL_FACE),Et(wi);function te(R){g[R]!==!0&&(i.enable(R),g[R]=!0)}function xe(R){g[R]!==!1&&(i.disable(R),g[R]=!1)}function He(R,J){return m[R]!==J?(i.bindFramebuffer(R,J),m[R]=J,R===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=J),R===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Me(R,J){let W=E,fe=!1;if(R){W=v.get(J),W===void 0&&(W=[],v.set(J,W));let oe=R.textures;if(W.length!==oe.length||W[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Ce=oe.length;se<Ce;se++)W[se]=i.COLOR_ATTACHMENT0+se;W.length=oe.length,fe=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,fe=!0);fe&&i.drawBuffers(W)}function ke(R){return w!==R?(i.useProgram(R),w=R,!0):!1}let et={[Wi]:i.FUNC_ADD,[Os]:i.FUNC_SUBTRACT,[Bs]:i.FUNC_REVERSE_SUBTRACT};et[Gs]=i.MIN,et[zs]=i.MAX;let Ve={[Hs]:i.ZERO,[Vs]:i.ONE,[ks]:i.SRC_COLOR,[po]:i.SRC_ALPHA,[Zs]:i.SRC_ALPHA_SATURATE,[Ys]:i.DST_COLOR,[Xs]:i.DST_ALPHA,[Ws]:i.ONE_MINUS_SRC_COLOR,[mo]:i.ONE_MINUS_SRC_ALPHA,[Ks]:i.ONE_MINUS_DST_COLOR,[qs]:i.ONE_MINUS_DST_ALPHA,[Js]:i.CONSTANT_COLOR,[$s]:i.ONE_MINUS_CONSTANT_COLOR,[Qs]:i.CONSTANT_ALPHA,[js]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(R,J,W,fe,oe,se,Ce,ze,ne,Le){if(R===wi){c===!0&&(xe(i.BLEND),c=!1);return}if(c===!1&&(te(i.BLEND),c=!0),R!==Fs){if(R!==l||Le!==C){if((h!==Wi||A!==Wi)&&(i.blendEquation(i.FUNC_ADD),h=Wi,A=Wi),Le)switch(R){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xt:i.blendFunc(i.ONE,i.ONE);break;case za:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ha:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",R);break}else switch(R){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case za:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ha:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",R);break}T=null,x=null,b=null,d=null,M.set(0,0,0),D=0,l=R,C=Le}return}oe=oe||J,se=se||W,Ce=Ce||fe,(J!==h||oe!==A)&&(i.blendEquationSeparate(et[J],et[oe]),h=J,A=oe),(W!==T||fe!==x||se!==b||Ce!==d)&&(i.blendFuncSeparate(Ve[W],Ve[fe],Ve[se],Ve[Ce]),T=W,x=fe,b=se,d=Ce),(ze.equals(M)===!1||ne!==D)&&(i.blendColor(ze.r,ze.g,ze.b,ne),M.copy(ze),D=ne),l=R,C=!1}function mt(R,J){R.side===Ot?xe(i.CULL_FACE):te(i.CULL_FACE);let W=R.side===ot;J&&(W=!W),Zt(W),R.blending===ki&&R.transparent===!1?Et(wi):Et(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),o.setMask(R.colorWrite);let fe=R.stencilWrite;s.setTest(fe),fe&&(s.setMask(R.stencilWriteMask),s.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),s.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Rt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(R){U!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),U=R)}function dt(R){R!==Is?(te(i.CULL_FACE),R!==O&&(R===Ga?i.cullFace(i.BACK):R===Ns?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),O=R}function Ai(R){R!==F&&(B&&i.lineWidth(R),F=R)}function Rt(R,J,W){R?(te(i.POLYGON_OFFSET_FILL),(P!==J||K!==W)&&(P=J,K=W,a.getReversed()&&(J=-J,W=-W),i.polygonOffset(J,W))):xe(i.POLYGON_OFFSET_FILL)}function oi(R){R?te(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function ai(R){R===void 0&&(R=i.TEXTURE0+q-1),Q!==R&&(i.activeTexture(R),Q=R)}function si(R,J,W){W===void 0&&(Q===null?W=i.TEXTURE0+q-1:W=Q);let fe=ee[W];fe===void 0&&(fe={type:void 0,texture:void 0},ee[W]=fe),(fe.type!==R||fe.texture!==J)&&(Q!==W&&(i.activeTexture(W),Q=W),i.bindTexture(R,J||re[R]),fe.type=R,fe.texture=J)}function I(){let R=ee[Q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function li(){try{i.compressedTexImage2D(...arguments)}catch(R){We("WebGLState:",R)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(R){We("WebGLState:",R)}}function ct(){try{i.texSubImage2D(...arguments)}catch(R){We("WebGLState:",R)}}function pe(){try{i.texSubImage3D(...arguments)}catch(R){We("WebGLState:",R)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(R){We("WebGLState:",R)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(R){We("WebGLState:",R)}}function Ne(){try{i.texStorage2D(...arguments)}catch(R){We("WebGLState:",R)}}function y(){try{i.texStorage3D(...arguments)}catch(R){We("WebGLState:",R)}}function p(){try{i.texImage2D(...arguments)}catch(R){We("WebGLState:",R)}}function z(){try{i.texImage3D(...arguments)}catch(R){We("WebGLState:",R)}}function ie(R){return S[R]!==void 0?S[R]:i.getParameter(R)}function $(R,J){S[R]!==J&&(i.pixelStorei(R,J),S[R]=J)}function ae(R){X.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),X.copy(R))}function ue(R){le.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),le.copy(R))}function Y(R,J){let W=u.get(J);W===void 0&&(W=new WeakMap,u.set(J,W));let fe=W.get(R);fe===void 0&&(fe=i.getUniformBlockIndex(J,R.name),i.uniformBlockBinding(J,fe,fe),W.set(R,fe))}function Z(R,J,W){let oe=u.get(J).get(R);f[oe]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,W),f[oe]=W)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),g={},S={},Q=null,ee={},m={},f={},v=new WeakMap,E=[],w=null,c=!1,l=null,h=null,T=null,x=null,A=null,b=null,d=null,M=new Re(0,0,0),D=0,C=!1,U=null,O=null,F=null,P=null,K=null,X.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:te,disable:xe,bindFramebuffer:He,drawBuffers:Me,useProgram:ke,setBlending:Et,setMaterial:mt,setFlipSided:Zt,setCullFace:dt,setLineWidth:Ai,setPolygonOffset:Rt,setScissorTest:oi,activeTexture:ai,bindTexture:si,unbindTexture:I,compressedTexImage2D:li,compressedTexImage3D:lt,texImage2D:p,texImage3D:z,pixelStorei:$,getParameter:ie,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Ne,texStorage3D:y,texSubImage2D:ct,texSubImage3D:pe,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Ie,scissor:ae,viewport:ue,reset:ce}}function Nu(i,e,t,r,n,o,a){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Se,g=new WeakMap,S=new Set,m,v=new WeakMap,E=new Set,w=new FinalizationRegistry(y=>E.delete(y)),c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(y,p){return c?new OffscreenCanvas(y,p):cr("canvas")}function h(y,p,z){let ie=1,$=Ne(y);if(($.width>z||$.height>z)&&(ie=z/Math.max($.width,$.height)),ie<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let ae=Math.floor(ie*$.width),ue=Math.floor(ie*$.height);m===void 0&&(m=l(ae,ue));let Y=p?l(ae,ue):m;return Y.width=ae,Y.height=ue,Y.getContext("2d").drawImage(y,0,0,ae,ue),Ae("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ae+"x"+ue+")."),Y}else return"data"in y&&Ae("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),y;return y}function T(y){return y.generateMipmaps}function x(y){i.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(y,p,z,ie,$,ae=!1){if(y!==null){if(i[y]!==void 0)return i[y];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let ue;ie&&(ue=e.get("EXT_texture_norm16"),ue||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=p;if(p===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8),z===i.UNSIGNED_SHORT&&ue&&(Y=ue.R16_EXT),z===i.SHORT&&ue&&(Y=ue.R16_SNORM_EXT)),p===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),p===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8),z===i.UNSIGNED_SHORT&&ue&&(Y=ue.RG16_EXT),z===i.SHORT&&ue&&(Y=ue.RG16_SNORM_EXT)),p===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),p===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),p===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),p===i.RGB&&(z===i.UNSIGNED_SHORT&&ue&&(Y=ue.RGB16_EXT),z===i.SHORT&&ue&&(Y=ue.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),p===i.RGBA){let Z=ae?lr:Fe.getTransfer($);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=Z===Ye?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ue&&(Y=ue.RGBA16_EXT),z===i.SHORT&&ue&&(Y=ue.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function d(y,p){let z;return y?p===null||p===Lt||p===xi?z=i.DEPTH24_STENCIL8:p===bt?z=i.DEPTH32F_STENCIL8:p===jt&&(z=i.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):p===null||p===Lt||p===xi?z=i.DEPTH_COMPONENT24:p===bt?z=i.DEPTH_COMPONENT32F:p===jt&&(z=i.DEPTH_COMPONENT16),z}function M(y,p){return T(y)===!0||y.isFramebufferTexture&&y.minFilter!==ft&&y.minFilter!==ht?Math.log2(Math.max(p.width,p.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?p.mipmaps.length:1}function D(y){let p=new WeakRef(y);r.get(y).__ref=p,E.add(p),w.register(y,p,p)}function C(y){let p=r.get(y).__ref;p!==void 0&&(E.delete(p),w.unregister(p))}function U(y){F(y.target)}function O(y){P(y.target)}function F(y){y.removeEventListener("dispose",U),C(y),q(y),y.isVideoTexture&&g.delete(y),y.isHTMLTexture&&S.delete(y)}function P(y){y.removeEventListener("dispose",O),C(y),j(y)}function K(){for(let y of E){let p=y.deref();p!==void 0&&(p.isRenderTarget===!0?P(p):F(p))}E.clear(),S.clear()}function q(y){let p=r.get(y);if(p.__webglInit===void 0)return;let z=y.source,ie=v.get(z);if(ie){let $=ie[p.__cacheKey];$.usedTimes--,$.usedTimes===0&&B(y),Object.keys(ie).length===0&&v.delete(z)}r.remove(y)}function B(y){let p=r.get(y);i.deleteTexture(p.__webglTexture);let z=y.source,ie=v.get(z);delete ie[p.__cacheKey],a.memory.textures--}function j(y){let p=r.get(y);p.__depthDisposeCallback&&p.__depthDisposeCallback();let z=y.depthTexture;if(z&&z.renderTarget===y&&F(z),y.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(p.__webglFramebuffer[$]))for(let ae=0;ae<p.__webglFramebuffer[$].length;ae++)i.deleteFramebuffer(p.__webglFramebuffer[$][ae]);else i.deleteFramebuffer(p.__webglFramebuffer[$]);p.__webglDepthbuffer&&i.deleteRenderbuffer(p.__webglDepthbuffer[$])}else{if(Array.isArray(p.__webglFramebuffer))for(let $=0;$<p.__webglFramebuffer.length;$++)i.deleteFramebuffer(p.__webglFramebuffer[$]);else i.deleteFramebuffer(p.__webglFramebuffer);if(p.__webglDepthbuffer&&i.deleteRenderbuffer(p.__webglDepthbuffer),p.__webglMultisampledFramebuffer&&i.deleteFramebuffer(p.__webglMultisampledFramebuffer),p.__webglColorRenderbuffer)for(let $=0;$<p.__webglColorRenderbuffer.length;$++)p.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(p.__webglColorRenderbuffer[$]);p.__webglDepthRenderbuffer&&i.deleteRenderbuffer(p.__webglDepthRenderbuffer)}let ie=y.textures;for(let $=0,ae=ie.length;$<ae;$++){let ue=r.get(ie[$]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),r.remove(ie[$])}r.remove(y)}let V=0;function Q(){V=0}function ee(){return V}function Ee(y){V=y}function Pe(){let y=V;return y>=n.maxTextures&&Ae("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+n.maxTextures),V+=1,y}function X(y){let p=[];return p.push(y.wrapS),p.push(y.wrapT),p.push(y.wrapR||0),p.push(y.magFilter),p.push(y.minFilter),p.push(y.anisotropy),p.push(y.internalFormat),p.push(y.format),p.push(y.type),p.push(y.generateMipmaps),p.push(y.mipmapsAutoUpdate),p.push(y.premultiplyAlpha),p.push(y.flipY),p.push(y.unpackAlignment),p.push(y.colorSpace),p.join()}function le(y,p){let z=r.get(y);if(y.isVideoTexture&&Tt(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&z.__version!==y.version){let ie=y.image;if(ie===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(z,y,p);return}}else y.isExternalTexture&&(z.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+p)}function ge(y,p){let z=r.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&z.__version!==y.version){mt(z,y,p);return}else y.isExternalTexture&&(z.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+p)}function re(y,p){let z=r.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&z.__version!==y.version){mt(z,y,p);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+p)}function te(y,p){let z=r.get(y);if(y.version>0&&z.__version!==y.version){Zt(z,y,p);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+p)}let xe={[vi]:i.REPEAT,[Jt]:i.CLAMP_TO_EDGE,[dn]:i.MIRRORED_REPEAT},He={[ft]:i.NEAREST,[cl]:i.NEAREST_MIPMAP_NEAREST,[un]:i.NEAREST_MIPMAP_LINEAR,[ht]:i.LINEAR,[Ao]:i.LINEAR_MIPMAP_NEAREST,[qt]:i.LINEAR_MIPMAP_LINEAR},Me={[pl]:i.NEVER,[Uo]:i.ALWAYS,[ml]:i.LESS,[Lr]:i.LEQUAL,[gl]:i.EQUAL,[No]:i.GEQUAL,[_l]:i.GREATER,[vl]:i.NOTEQUAL};function ke(y,p){if(p.type===bt&&e.has("OES_texture_float_linear")===!1&&(p.magFilter===ht||p.magFilter===Ao||p.magFilter===un||p.magFilter===qt||p.minFilter===ht||p.minFilter===Ao||p.minFilter===un||p.minFilter===qt)&&Ae("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,xe[p.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,xe[p.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,xe[p.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,He[p.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,He[p.minFilter]),p.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Me[p.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(p.magFilter===ft||p.minFilter!==un&&p.minFilter!==qt||p.type===bt&&e.has("OES_texture_float_linear")===!1)return;if(p.anisotropy>1||r.get(p).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(p.anisotropy,n.getMaxAnisotropy())),r.get(p).__currentAnisotropy=p.anisotropy}}}function et(y,p){let z=!1;y.__webglInit===void 0&&(y.__webglInit=!0,p.addEventListener("dispose",U),D(p));let ie=p.source,$=v.get(ie);$===void 0&&($={},v.set(ie,$));let ae=X(p);if(ae!==y.__cacheKey){$[ae]===void 0&&($[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),$[ae].usedTimes++;let ue=$[y.__cacheKey];ue!==void 0&&($[y.__cacheKey].usedTimes--,ue.usedTimes===0&&B(p)),y.__cacheKey=ae,y.__webglTexture=$[ae].texture}return z}function Ve(y,p,z){return Math.floor(Math.floor(y/z)/p)}function Et(y,p,z,ie){let ae=y.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,p.width,p.height,z,ie,p.data);else{ae.sort((R,J)=>R.start-J.start);let ue=0;for(let R=1;R<ae.length;R++){let J=ae[ue],W=ae[R],fe=J.start+J.count,oe=Ve(W.start,p.width,4),se=Ve(J.start,p.width,4);W.start<=fe+1&&oe===se&&Ve(W.start+W.count-1,p.width,4)===oe?J.count=Math.max(J.count,W.start+W.count-J.start):(++ue,ae[ue]=W)}ae.length=ue+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,p.width);for(let R=0,J=ae.length;R<J;R++){let W=ae[R],fe=Math.floor(W.start/4),oe=Math.ceil(W.count/4),se=fe%p.width,Ce=Math.floor(fe/p.width),ze=oe,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,se,Ce,ze,ne,z,ie,p.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function mt(y,p,z){let ie=i.TEXTURE_2D;(p.isDataArrayTexture||p.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),p.isData3DTexture&&(ie=i.TEXTURE_3D);let $=et(y,p),ae=p.source;t.bindTexture(ie,y.__webglTexture,i.TEXTURE0+z);let ue=r.get(ae);if(ae.version!==ue.__version||$===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&p.image instanceof ImageBitmap)===!1){let ne=Fe.getPrimaries(Fe.workingColorSpace),Le=p.colorSpace===fi?null:Fe.getPrimaries(p.colorSpace),Be=p.colorSpace===fi||ne===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,p.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,p.unpackAlignment);let Z=h(p.image,!1,n.maxTextureSize);Z=Ie(p,Z);let ce=o.convert(p.format,p.colorSpace),R=o.convert(p.type),J=b(p.internalFormat,ce,R,p.normalized,p.colorSpace,p.isVideoTexture);ke(ie,p);let W,fe=p.mipmaps,oe=p.isVideoTexture!==!0,se=ue.__version===void 0||$===!0,Ce=ae.dataReady,ze=M(p,Z);if(p.isDepthTexture)J=d(p.format===ei,p.type),se&&(oe?t.texStorage2D(i.TEXTURE_2D,1,J,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,ce,R,null));else if(p.isDataTexture)if(fe.length>0){oe&&se&&t.texStorage2D(i.TEXTURE_2D,ze,J,fe[0].width,fe[0].height);for(let ne=0,Le=fe.length;ne<Le;ne++)W=fe[ne],oe?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,W.width,W.height,ce,R,W.data):t.texImage2D(i.TEXTURE_2D,ne,J,W.width,W.height,0,ce,R,W.data);p.generateMipmaps=!1}else oe?(se&&t.texStorage2D(i.TEXTURE_2D,ze,J,Z.width,Z.height),Ce&&Et(p,Z,ce,R)):t.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,ce,R,Z.data);else if(p.isCompressedTexture)if(p.isCompressedArrayTexture){oe&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,J,fe[0].width,fe[0].height,Z.depth);for(let ne=0,Le=fe.length;ne<Le;ne++)if(W=fe[ne],p.format!==zt)if(ce!==null)if(oe){if(Ce)if(p.layerUpdates.size>0){let Be=ds(W.width,W.height,p.format,p.type);for(let _e of p.layerUpdates){let tt=W.data.subarray(_e*Be/W.data.BYTES_PER_ELEMENT,(_e+1)*Be/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,_e,W.width,W.height,1,ce,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,Z.depth,ce,W.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,J,W.width,W.height,Z.depth,0,W.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,Z.depth,ce,R,W.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,J,W.width,W.height,Z.depth,0,ce,R,W.data);p.layerUpdates.size>0&&p.clearLayerUpdates()}else{oe&&se&&t.texStorage2D(i.TEXTURE_2D,ze,J,fe[0].width,fe[0].height);for(let ne=0,Le=fe.length;ne<Le;ne++)W=fe[ne],p.format!==zt?ce!==null?oe?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,W.width,W.height,ce,W.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,J,W.width,W.height,0,W.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,W.width,W.height,ce,R,W.data):t.texImage2D(i.TEXTURE_2D,ne,J,W.width,W.height,0,ce,R,W.data)}else if(p.isDataArrayTexture)if(oe){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,J,Z.width,Z.height,Z.depth),Ce)if(p.layerUpdates.size>0){let ne=ds(Z.width,Z.height,p.format,p.type);for(let Le of p.layerUpdates){let Be=Z.data.subarray(Le*ne/Z.data.BYTES_PER_ELEMENT,(Le+1)*ne/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,Z.width,Z.height,1,ce,R,Be)}p.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ce,R,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,ce,R,Z.data);else if(p.isData3DTexture)oe?(se&&t.texStorage3D(i.TEXTURE_3D,ze,J,Z.width,Z.height,Z.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ce,R,Z.data)):t.texImage3D(i.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,ce,R,Z.data);else if(p.isFramebufferTexture){if(se)if(oe)t.texStorage2D(i.TEXTURE_2D,ze,J,Z.width,Z.height);else{let ne=Z.width,Le=Z.height;for(let Be=0;Be<ze;Be++)t.texImage2D(i.TEXTURE_2D,Be,J,ne,Le,0,ce,R,null),ne>>=1,Le>>=1}}else if(p.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),Z.parentNode!==ne){ne.appendChild(Z),S.add(p),ne.onpaint=Le=>{let Be=Le.changedElements;for(let _e of S)Be.includes(_e.image)&&(_e.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Be=i.RGBA,_e=i.RGBA,tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Be,_e,tt,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(oe&&se){let ne=Ne(fe[0]);t.texStorage2D(i.TEXTURE_2D,ze,J,ne.width,ne.height)}for(let ne=0,Le=fe.length;ne<Le;ne++)W=fe[ne],oe?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ce,R,W):t.texImage2D(i.TEXTURE_2D,ne,J,ce,R,W);p.generateMipmaps=!1}else if(oe){if(se){let ne=Ne(Z);t.texStorage2D(i.TEXTURE_2D,ze,J,ne.width,ne.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,R,Z)}else t.texImage2D(i.TEXTURE_2D,0,J,ce,R,Z);T(p)&&p.mipmapsAutoUpdate===!0&&x(ie),ue.__version=ae.version,p.onUpdate&&p.onUpdate(p)}y.__version=p.version}function Zt(y,p,z){if(p.image.length!==6)return;let ie=et(y,p),$=p.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+z);let ae=r.get($);if($.version!==ae.__version||ie===!0){t.activeTexture(i.TEXTURE0+z);let ue=Fe.getPrimaries(Fe.workingColorSpace),Y=p.colorSpace===fi?null:Fe.getPrimaries(p.colorSpace),Z=p.colorSpace===fi||ue===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,p.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,p.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ce=p.isCompressedTexture||p.image[0].isCompressedTexture,R=p.image[0]&&p.image[0].isDataTexture,J=[];for(let _e=0;_e<6;_e++)!ce&&!R?J[_e]=h(p.image[_e],!0,n.maxCubemapSize):J[_e]=R?p.image[_e].image:p.image[_e],J[_e]=Ie(p,J[_e]);let W=J[0],fe=o.convert(p.format,p.colorSpace),oe=o.convert(p.type),se=b(p.internalFormat,fe,oe,p.normalized,p.colorSpace),Ce=p.isVideoTexture!==!0,ze=ae.__version===void 0||ie===!0,ne=$.dataReady,Le=M(p,W);ke(i.TEXTURE_CUBE_MAP,p);let Be;if(p.isDepthTexture){if(se=d(p.format===ei,p.type),ze)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,W.width,W.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,se,W.width,W.height,0,fe,oe,null)}else if(ce){Ce&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,se,W.width,W.height);for(let _e=0;_e<6;_e++){Be=J[_e].mipmaps;for(let tt=0;tt<Be.length;tt++){let Ct=Be[tt];p.format!==zt?fe!==null?Ce?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt,0,0,Ct.width,Ct.height,fe,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt,se,Ct.width,Ct.height,0,Ct.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt,0,0,Ct.width,Ct.height,fe,oe,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt,se,Ct.width,Ct.height,0,fe,oe,Ct.data)}}}else{if(Be=p.mipmaps,Ce&&ze){Be.length>0&&Le++;let _e=Ne(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,se,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(R){Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,J[_e].width,J[_e].height,fe,oe,J[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,se,J[_e].width,J[_e].height,0,fe,oe,J[_e].data);for(let tt=0;tt<Be.length;tt++){let Hi=Be[tt].image[_e].image;Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt+1,0,0,Hi.width,Hi.height,fe,oe,Hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt+1,se,Hi.width,Hi.height,0,fe,oe,Hi.data)}}else{Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,oe,J[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,se,fe,oe,J[_e]);for(let tt=0;tt<Be.length;tt++){let Ct=Be[tt];Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt+1,0,0,fe,oe,Ct.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt+1,se,fe,oe,Ct.image[_e])}}}T(p)&&p.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ae.__version=$.version,p.onUpdate&&p.onUpdate(p)}y.__version=p.version}function dt(y,p,z,ie,$,ae){let ue=o.convert(z.format,z.colorSpace),Y=o.convert(z.type),Z=b(z.internalFormat,ue,Y,z.normalized,z.colorSpace),ce=r.get(p),R=r.get(z);if(R.__renderTarget=p,!ce.__hasExternalTextures){let J=Math.max(1,p.width>>ae),W=Math.max(1,p.height>>ae);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,ae,Z,J,W,p.depth,0,ue,Y,null):t.texImage2D($,ae,Z,J,W,0,ue,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),pe(p)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,$,R.__webglTexture,0,ct(p)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,$,R.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ai(y,p,z){if(i.bindRenderbuffer(i.RENDERBUFFER,y),p.depthBuffer){let ie=p.depthTexture,$=ie&&ie.isDepthTexture?ie.type:null,ae=d(p.stencilBuffer,$),ue=p.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(p)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(p),ae,p.width,p.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(p),ae,p.width,p.height):i.renderbufferStorage(i.RENDERBUFFER,ae,p.width,p.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,y)}else{let ie=p.textures;for(let $=0;$<ie.length;$++){let ae=ie[$],ue=o.convert(ae.format,ae.colorSpace),Y=o.convert(ae.type),Z=b(ae.internalFormat,ue,Y,ae.normalized,ae.colorSpace);pe(p)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(p),Z,p.width,p.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(p),Z,p.width,p.height):i.renderbufferStorage(i.RENDERBUFFER,Z,p.width,p.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(y,p,z){let ie=p.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(p.depthTexture&&p.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=r.get(p.depthTexture);$.__renderTarget=p;let ae=ie?p.depthTexture.image[0]:p.depthTexture.image;(!$.__webglTexture||ae.width!==p.width||ae.height!==p.height)&&(ae.width=p.width,ae.height=p.height,p.depthTexture.needsUpdate=!0),ie?te(p.depthTexture,0):le(p.depthTexture,0);let ue=$.__webglTexture,Y=ct(p),Z=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ce=p.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(p.depthTexture.format===$t)pe(p)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Z,ue,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Z,ue,0);else if(p.depthTexture.format===ei)pe(p)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Z,ue,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Z,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oi(y){let p=r.get(y),z=y.isWebGLCubeRenderTarget===!0;if(p.__boundDepthTexture!==y.depthTexture){let ie=y.depthTexture;if(p.__depthDisposeCallback&&p.__depthDisposeCallback(),ie){let $=()=>{delete p.__boundDepthTexture,delete p.__depthDisposeCallback,ie.removeEventListener("dispose",$)};ie.addEventListener("dispose",$),p.__depthDisposeCallback=$}p.__boundDepthTexture=ie}if(y.depthTexture&&!p.__autoAllocateDepthBuffer)if(z)for(let ie=0;ie<6;ie++)Rt(p.__webglFramebuffer[ie],y,ie);else y.texture.mipmaps.length>0?Rt(p.__webglFramebuffer[0],y,0):Rt(p.__webglFramebuffer,y,0);else if(z){p.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,p.__webglFramebuffer[ie]),p.__webglDepthbuffer[ie]===void 0)p.__webglDepthbuffer[ie]=i.createRenderbuffer(),Ai(p.__webglDepthbuffer[ie],y,!1);else{let $=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=p.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ae)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,p.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,p.__webglFramebuffer),p.__webglDepthbuffer===void 0)p.__webglDepthbuffer=i.createRenderbuffer(),Ai(p.__webglDepthbuffer,y,!1);else{let $=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=p.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ai(y,p,z){let ie=r.get(y);p!==void 0&&dt(ie.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&oi(y)}function si(y){let p=y.texture,z=r.get(y),ie=r.get(p);y.addEventListener("dispose",O),D(y);let $=y.textures,ae=y.isWebGLCubeRenderTarget===!0,ue=$.length>1;if(ue||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=p.version,a.memory.textures++),ae){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(p.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let Z=0;Z<p.mipmaps.length;Z++)z.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else z.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(p.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<p.mipmaps.length;Y++)z.__webglFramebuffer[Y]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ue)for(let Y=0,Z=$.length;Y<Z;Y++){let ce=r.get($[Y]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&pe(y)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<$.length;Y++){let Z=$[Y];z.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);let ce=o.convert(Z.format,Z.colorSpace),R=o.convert(Z.type),J=b(Z.internalFormat,ce,R,Z.normalized,Z.colorSpace,y.isXRRenderTarget===!0),W=ct(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,J,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ai(z.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),ke(i.TEXTURE_CUBE_MAP,p);for(let Y=0;Y<6;Y++)if(p.mipmaps.length>0)for(let Z=0;Z<p.mipmaps.length;Z++)dt(z.__webglFramebuffer[Y][Z],y,p,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else dt(z.__webglFramebuffer[Y],y,p,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);T(p)?x(i.TEXTURE_CUBE_MAP):p.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,p.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Y=0,Z=$.length;Y<Z;Y++){let ce=$[Y],R=r.get(ce),J=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(J=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,R.__webglTexture),ke(J,ce),dt(z.__webglFramebuffer,y,ce,i.COLOR_ATTACHMENT0+Y,J,0),T(ce)&&x(J)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(Y=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ie.__webglTexture),ke(Y,p),p.mipmaps.length>0)for(let Z=0;Z<p.mipmaps.length;Z++)dt(z.__webglFramebuffer[Z],y,p,i.COLOR_ATTACHMENT0,Y,Z);else dt(z.__webglFramebuffer,y,p,i.COLOR_ATTACHMENT0,Y,0);T(p)?x(Y):p.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,p.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&oi(y)}function I(y){let p=y.textures;for(let z=0,ie=p.length;z<ie;z++){let $=p[z];if(T($)&&$.mipmapsAutoUpdate===!0){let ae=A(y),ue=r.get($).__webglTexture;t.bindTexture(ae,ue),x(ae),t.unbindTexture()}}}let li=[];function lt(y){if(y.samples>0){if(pe(y)===!1){let p=y.textures,z=y.width,ie=y.height,$=i.COLOR_BUFFER_BIT,ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=r.get(y),Y=p.length>1;if(Y)for(let ce=0;ce<p.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<p.length;ce++){if(y.resolveDepthBuffer&&(y.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let R=r.get(p[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,z,ie,0,0,z,ie,$,i.NEAREST),f===!0&&(li.length=0,li.push(i.COLOR_ATTACHMENT0+ce),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&li.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,li))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ce=0;ce<p.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let R=r.get(p[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&f){let p=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[p])}}}function ct(y){return Math.min(n.maxSamples,y.samples)}function pe(y){let p=r.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&p.__useRenderToTexture!==!1}function Tt(y){let p=a.render.frame;g.get(y)!==p&&(g.set(y,p),y.update())}function Ie(y,p){let z=y.colorSpace,ie=y.format,$=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||z!==sr&&z!==fi&&(Fe.getTransfer(z)===Ye?(ie!==zt||$!==gt)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",z)),p}function Ne(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(u.width=y.naturalWidth||y.width,u.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(u.width=y.displayWidth,u.height=y.displayHeight):(u.width=y.width,u.height=y.height),u}this.allocateTextureUnit=Pe,this.resetTextureUnits=Q,this.getTextureUnits=ee,this.setTextureUnits=Ee,this.setTexture2D=le,this.setTexture2DArray=ge,this.setTexture3D=re,this.setTextureCube=te,this.rebindTextures=ai,this.setupRenderTarget=si,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=oi,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=pe,this.dispose=K}function Uu(i,e){function t(r,n=fi){let o,a=Fe.getTransfer(n);if(r===gt)return i.UNSIGNED_BYTE;if(r===Er)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Tr)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Co)return i.UNSIGNED_INT_5_9_9_9_REV;if(r===Po)return i.UNSIGNED_INT_10F_11F_11F_REV;if(r===wo)return i.BYTE;if(r===Ro)return i.SHORT;if(r===jt)return i.UNSIGNED_SHORT;if(r===Mr)return i.INT;if(r===Lt)return i.UNSIGNED_INT;if(r===bt)return i.FLOAT;if(r===Dt)return i.HALF_FLOAT;if(r===Lo)return i.ALPHA;if(r===Do)return i.RGB;if(r===zt)return i.RGBA;if(r===$t)return i.DEPTH_COMPONENT;if(r===ei)return i.DEPTH_STENCIL;if(r===qi)return i.RED;if(r===br)return i.RED_INTEGER;if(r===ti)return i.RG;if(r===yr)return i.RG_INTEGER;if(r===Ar)return i.RGBA_INTEGER;if(r===wr||r===Rr||r===Cr||r===Pr)if(a===Ye)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===wr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Rr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Cr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Pr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===wr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Rr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Cr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Pr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===hn||r===pn||r===mn||r===gn)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===hn)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===pn)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===mn)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===gn)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===_n||r===vn||r===xn||r===Sn||r===Mn||r===or||r===En)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===_n||r===vn)return a===Ye?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===xn)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(r===Sn)return o.COMPRESSED_R11_EAC;if(r===Mn)return o.COMPRESSED_SIGNED_R11_EAC;if(r===or)return o.COMPRESSED_RG11_EAC;if(r===En)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Tn||r===bn||r===yn||r===An||r===wn||r===Rn||r===Cn||r===Pn||r===Ln||r===Dn||r===In||r===Nn||r===Un||r===Fn)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Tn)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===bn)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===yn)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===An)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===wn)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Rn)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Cn)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Pn)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ln)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Dn)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===In)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Nn)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Un)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Fn)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===On||r===Bn||r===Gn)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===On)return a===Ye?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Bn)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gn)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===zn||r===Hn||r===ar||r===Vn)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===zn)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Hn)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ar)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Vn)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===xi?i.UNSIGNED_INT_24_8:i[r]!==void 0?i[r]:null}return{convert:t}}var _m=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ua=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new Je({vertexShader:_m,fragmentShader:vm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new yt(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var Fa=class extends di{constructor(e,t){super();let r=this,n=null,o=1,a=null,s="local-floor",f=1,u=null,g=null,S=null,m=null,v=null,E=null,w=typeof XRWebGLBinding<"u",c=new Ua,l={},h=t.getContextAttributes(),T=null,x=null,A=[],b=[],d=new Se,M=null,D=null,C=new St;C.viewport=new Qe;let U=new St;U.viewport=new Qe;let O=[C,U],F=new Ra,P=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let le=A[X];return le===void 0&&(le=new Fr,A[X]=le),le.getTargetRaySpace()},this.getControllerGrip=function(X){let le=A[X];return le===void 0&&(le=new Fr,A[X]=le),le.getGripSpace()},this.getHand=function(X){let le=A[X];return le===void 0&&(le=new Fr,A[X]=le),le.getHandSpace()};function q(X){let le=b.indexOf(X.inputSource);if(le===-1)return;let ge=A[le];ge!==void 0&&(ge.update(X.inputSource,X.frame,u||a),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",j);for(let X=0;X<A.length;X++){let le=b[X];le!==null&&(b[X]=null,A[X].disconnect(le))}P=null,K=null,c.reset();for(let X in l)delete l[X];if(e.setRenderTarget(T),v=null,m=null,S=null,n=null,x=null,Pe.stop(),r.isPresenting=!1,e.setPixelRatio(M),e.setSize(d.width,d.height,!1),D!==null){let X=D.camera;X.fov=D.fov,X.zoom=D.zoom,X.updateProjectionMatrix(),D=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,r.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){s=X,r.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return m!==null?m:v},this.getBinding=function(){return S===null&&w&&(S=new XRWebGLBinding(n,t)),S},this.getFrame=function(){return E},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(T=e.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",B),n.addEventListener("inputsourceschange",j),h.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(d),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,re=null,te=null;h.depth&&(te=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=h.stencil?ei:$t,re=h.stencil?xi:Lt);let xe={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:o};S=this.getBinding(),m=S.createProjectionLayer(xe),n.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),x=new st(m.textureWidth,m.textureHeight,{format:zt,type:gt,depthTexture:new Ut(m.textureWidth,m.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ge={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:o};v=new XRWebGLLayer(n,t,ge),n.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),x=new st(v.framebufferWidth,v.framebufferHeight,{format:zt,type:gt,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(f),u=null,a=await n.requestReferenceSpace(s),Pe.setContext(n),Pe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function j(X){for(let le=0;le<X.removed.length;le++){let ge=X.removed[le],re=b.indexOf(ge);re>=0&&(b[re]=null,A[re].disconnect(ge))}for(let le=0;le<X.added.length;le++){let ge=X.added[le],re=b.indexOf(ge);if(re===-1){for(let xe=0;xe<A.length;xe++)if(xe>=b.length){b.push(ge),re=xe;break}else if(b[xe]===null){b[xe]=ge,re=xe;break}if(re===-1)break}let te=A[re];te&&te.connect(ge)}}function V(X,le){le===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(le.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let le=X.near,ge=X.far;c.texture!==null&&(c.depthNear>0&&(le=c.depthNear),c.depthFar>0&&(ge=c.depthFar)),F.near=U.near=C.near=le,F.far=U.far=C.far=ge,(P!==F.near||K!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,K=F.far),F.layers.mask=X.layers.mask|6,C.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let re=X.parent,te=F.cameras;V(F,re);for(let xe=0;xe<te.length;xe++)V(te[xe],re);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&X.isPerspectiveCamera&&(D={camera:X,fov:X.fov,zoom:X.zoom}),Q(X,F,re)};function Q(X,le,ge){ge===null?X.matrix.copy(le.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(le.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(le.projectionMatrix),X.projectionMatrixInverse.copy(le.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Tl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(m===null&&v===null))return f},this.setFoveation=function(X){f=X,m!==null&&(m.fixedFoveation=X),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=X)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh(F)},this.getCameraTexture=function(X){return l[X]};let ee=null;function Ee(X,le){if(g=le.getViewerPose(u||a),E=le,g!==null){let ge=g.views;v!==null&&(e.setRenderTargetFramebuffer(x,v.framebuffer),e.setRenderTarget(x));let re=!1;ge.length!==F.cameras.length&&(F.cameras.length=0,re=!0);for(let Me=0;Me<ge.length;Me++){let ke=ge[Me],et=null;if(v!==null)et=v.getViewport(ke);else{let Et=S.getViewSubImage(m,ke);et=Et.viewport,Me===0&&(e.setRenderTargetTextures(x,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(x))}let Ve=O[Me];Ve===void 0&&(Ve=new St,Ve.layers.enable(Me),Ve.viewport=new Qe,O[Me]=Ve),Ve.matrix.fromArray(ke.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(ke.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(et.x,et.y,et.width,et.height),Me===0&&(F.matrix.copy(Ve.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),re===!0&&F.cameras.push(Ve)}let te=n.enabledFeatures;if(te&&te.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&w){S=r.getBinding();let Me=S.getDepthInformation(ge[0]);Me&&Me.isValid&&Me.texture&&c.init(Me,n.renderState)}if(te&&te.includes("camera-access")&&w){e.state.unbindTexture(),S=r.getBinding();for(let Me=0;Me<ge.length;Me++){let ke=ge[Me].camera;if(ke){let et=l[ke];et||(et=new jr,l[ke]=et);let Ve=S.getCameraImage(ke);et.sourceTexture=Ve}}}}for(let ge=0;ge<A.length;ge++){let re=b[ge],te=A[ge];re!==null&&te!==void 0&&te.update(re,le,u||a)}ee&&ee(X,le),le.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:le}),E=null}let Pe=new Ca;Pe.setAnimationLoop(Ee),this.setAnimationLoop=function(X){ee=X},this.dispose=function(){}}};var xm=new Ge,Fu=new De;Fu.set(-1,0,0,0,1,0,0,0,1);function Ou(i,e){function t(c,l){c.matrixAutoUpdate===!0&&c.updateMatrix(),l.value.copy(c.matrix)}function r(c,l){l.color.getRGB(c.fogColor.value,Sa(i)),l.isFog?(c.fogNear.value=l.near,c.fogFar.value=l.far):l.isFogExp2&&(c.fogDensity.value=l.density)}function n(c,l,h,T,x){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?o(c,l):l.isMeshLambertMaterial?(o(c,l),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(o(c,l),S(c,l)):l.isMeshPhongMaterial?(o(c,l),g(c,l),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(o(c,l),m(c,l),l.isMeshPhysicalMaterial&&v(c,l,x)):l.isMeshMatcapMaterial?(o(c,l),E(c,l)):l.isMeshDepthMaterial?o(c,l):l.isMeshDistanceMaterial?(o(c,l),w(c,l)):l.isMeshNormalMaterial?o(c,l):l.isLineBasicMaterial?(a(c,l),l.isLineDashedMaterial&&s(c,l)):l.isPointsMaterial?f(c,l,h,T):l.isSpriteMaterial?u(c,l):l.isShadowMaterial?(c.color.value.copy(l.color),c.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function o(c,l){c.opacity.value=l.opacity,l.color&&c.diffuse.value.copy(l.color),l.emissive&&c.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(c.map.value=l.map,t(l.map,c.mapTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.bumpMap&&(c.bumpMap.value=l.bumpMap,t(l.bumpMap,c.bumpMapTransform),c.bumpScale.value=l.bumpScale,l.side===ot&&(c.bumpScale.value*=-1)),l.normalMap&&(c.normalMap.value=l.normalMap,t(l.normalMap,c.normalMapTransform),c.normalScale.value.copy(l.normalScale),l.side===ot&&c.normalScale.value.negate()),l.displacementMap&&(c.displacementMap.value=l.displacementMap,t(l.displacementMap,c.displacementMapTransform),c.displacementScale.value=l.displacementScale,c.displacementBias.value=l.displacementBias),l.emissiveMap&&(c.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,c.emissiveMapTransform)),l.specularMap&&(c.specularMap.value=l.specularMap,t(l.specularMap,c.specularMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest);let h=e.get(l),T=h.envMap,x=h.envMapRotation;T&&(c.envMap.value=T,c.envMapRotation.value.setFromMatrix4(xm.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&c.envMapRotation.value.premultiply(Fu),c.reflectivity.value=l.reflectivity,c.ior.value=l.ior,c.refractionRatio.value=l.refractionRatio),l.lightMap&&(c.lightMap.value=l.lightMap,c.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,c.lightMapTransform)),l.aoMap&&(c.aoMap.value=l.aoMap,c.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,c.aoMapTransform))}function a(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,l.map&&(c.map.value=l.map,t(l.map,c.mapTransform))}function s(c,l){c.dashSize.value=l.dashSize,c.totalSize.value=l.dashSize+l.gapSize,c.scale.value=l.scale}function f(c,l,h,T){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.size.value=l.size*h,c.scale.value=T*.5,l.map&&(c.map.value=l.map,t(l.map,c.uvTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)}function u(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.rotation.value=l.rotation,l.map&&(c.map.value=l.map,t(l.map,c.mapTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)}function g(c,l){c.specular.value.copy(l.specular),c.shininess.value=Math.max(l.shininess,1e-4)}function S(c,l){l.gradientMap&&(c.gradientMap.value=l.gradientMap)}function m(c,l){c.metalness.value=l.metalness,l.metalnessMap&&(c.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,c.metalnessMapTransform)),c.roughness.value=l.roughness,l.roughnessMap&&(c.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,c.roughnessMapTransform)),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)}function v(c,l,h){c.ior.value=l.ior,l.diffuseRoughness>0&&(c.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=l.diffuseRoughnessMap,t(l.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),l.sheen>0&&(c.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),c.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(c.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,c.sheenColorMapTransform)),l.sheenRoughnessMap&&(c.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,c.sheenRoughnessMapTransform))),l.clearcoat>0&&(c.clearcoat.value=l.clearcoat,c.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(c.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,c.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(c.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===ot&&c.clearcoatNormalScale.value.negate())),l.dispersion>0&&(c.dispersion.value=l.dispersion),l.retroreflectivity>0&&(c.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(c.iridescence.value=l.iridescence,c.iridescenceIOR.value=l.iridescenceIOR,c.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(c.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,c.iridescenceMapTransform)),l.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),l.transmission>0&&(c.transmission.value=l.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),l.transmissionMap&&(c.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,c.transmissionMapTransform)),c.thickness.value=l.thickness,l.thicknessMap&&(c.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=l.attenuationDistance,c.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(c.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(c.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=l.specularIntensity,c.specularColor.value.copy(l.specularColor),l.specularColorMap&&(c.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,c.specularColorMapTransform)),l.specularIntensityMap&&(c.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,c.specularIntensityMapTransform))}function E(c,l){l.matcap&&(c.matcap.value=l.matcap)}function w(c,l){let h=e.get(l).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function Bu(i,e,t,r){let n={},o={};function a(h,T){let x=T.program;r.uniformBlockBinding(h,x,n[h.id])}function s(h,T){let x=n[h.id];x===void 0&&(E(h),x=f(h),n[h.id]=x,h.addEventListener("dispose",c));let A=T.program;r.updateUBOMapping(h,A);let b=e.render.frame;o[h.id]!==b&&(u(h),o[h.id]=b)}function f(h){let T=i.createBuffer(),x=h.__size,A=h.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,x,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function u(h){let T=n[h.id],x=h.uniforms,A=h.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,d=x.length;b<d;b++){let M=x[b];if(Array.isArray(M))for(let D=0,C=M.length;D<C;D++)g(M[D],b,D,A);else g(M,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(h,T,x,A){if(m(h,T,x,A)===!0){let b=h.__offset,d=h.value;if(Array.isArray(d)){let M=0;for(let D=0;D<d.length;D++){let C=d[D],U=w(C,!0);S(C,h.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else S(d,h.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,h.__data)}}function S(h,T,x){typeof h=="number"||typeof h=="boolean"?T[x]=h:h.isMatrix3?(T[x]=h.elements[0],T[x+1]=h.elements[1],T[x+2]=h.elements[2],T[x+3]=0,T[x+4]=h.elements[3],T[x+5]=h.elements[4],T[x+6]=h.elements[5],T[x+7]=0,T[x+8]=h.elements[6],T[x+9]=h.elements[7],T[x+10]=h.elements[8],T[x+11]=0):ArrayBuffer.isView(h)?T.set(h.subarray(0,T.length-x),x):h.toArray(T,x)}function m(h,T,x,A){let b=h.value,d=T+"_"+x;if(Array.isArray(b)){A[d]===void 0&&(A[d]=[]);let M=A[d],D=!1;for(let C=0;C<b.length;C++)v(b[C],M,C)===!0&&(D=!0);return D}return v(b,A,d)}function v(h,T,x){if(T[x]===void 0)return typeof h=="number"||typeof h=="boolean"?T[x]=h:ArrayBuffer.isView(h)?T[x]=h.slice():T[x]=h.clone(),!0;{let A=T[x];if(typeof h=="number"||typeof h=="boolean"){if(A!==h)return T[x]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(A.equals(h)===!1)return A.copy(h),!0}}return!1}function E(h){let T=h.uniforms,x=0,A=16;for(let d=0,M=T.length;d<M;d++){let D=Array.isArray(T[d])?T[d]:[T[d]];for(let C=0,U=D.length;C<U;C++){let O=D[C],F=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(T[d])||Array.isArray(O.value),K=x;for(let B=0,j=F.length;B<j;B++){let V=F[B],Q=w(V,P),ee=x%A,Ee=ee%Q.boundary,Pe=ee+Ee;x+=Ee,Pe!==0&&A-Pe<Q.storage&&(x+=A-Pe),B===0&&(K=x),x+=Q.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((x-K)/Float32Array.BYTES_PER_ELEMENT),O.__offset=K}}let b=x%A;return b>0&&(x+=A-b),h.__size=x,h.__cache={},this}function w(h,T){let x={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(x.boundary=4,x.storage=4):h.isVector2?(x.boundary=8,x.storage=8):h.isVector3||h.isColor?(x.boundary=16,x.storage=12):h.isVector4?(x.boundary=16,x.storage=16):h.isMatrix3?(x.boundary=16,x.storage=48):h.isMatrix4?(x.boundary=16,x.storage=64):h.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(x.boundary=16,x.storage=h.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",h),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function c(h){let T=h.target;T.removeEventListener("dispose",c),i.deleteBuffer(n[T.id]),delete n[T.id],delete o[T.id]}function l(){for(let h in n)i.deleteBuffer(n[h]);n={},o={}}return{bind:a,update:s,dispose:l}}var Sm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function Gu(){return Di===null&&(Di=new Bi(Sm,16,16,ti,Dt),Di.name="DFG_LUT",Di.minFilter=ht,Di.magFilter=ht,Di.wrapS=Jt,Di.wrapT=Jt,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var co=class{constructor(e={}){let{canvas:t=Sl(),context:r=null,depth:n=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:m=!1,outputBufferType:v=gt}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=a;let w=v,c=new Set([Ar,yr,br]),l=new Set([gt,Lt,jt,xi,Er,Tr]),h=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},A=null,b=null,d=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,O=null,F=null,P=null,K=null;this._outputColorSpace=_t;let q=0,B=0,j=null,V=-1,Q=null,ee=new Qe,Ee=new Qe,Pe=null,X=new Re(0),le=0,ge=t.width,re=t.height,te=1,xe=null,He=null,Me=new Qe(0,0,ge,re),ke=new Qe(0,0,ge,re),et=!1,Ve=new yi,Et=new fa,mt=!1,Zt=!1,dt=new Ge,Ai=new N,Rt=new Qe,oi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ai=!1;function si(){return j===null?te:1}let I=r;function li(_,L){return t.getContext(_,L)}let lt,ct,pe,Tt,Ie,Ne,y,p,z,ie,$,ae,ue,Y,Z,ce,R,J,W,fe,oe,se,Ce;try{let _={alpha:!0,depth:n,stencil:o,antialias:s,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:g,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",_e,!1),I===null){let L="webgl2";if(I=li(L,_),I===null)throw li(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(_){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),We("WebGLRenderer: "+_.message),_}function ze(){lt=new Zd(I),lt.init(),oe=new Uu(I,lt),ct=new zd(I,lt,e,oe),pe=new Iu(I,lt),ct.reversedDepthBuffer&&m&&pe.buffers.depth.setReversed(!0),F=I.createFramebuffer(),P=I.createFramebuffer(),K=I.createFramebuffer(),Tt=new Qd(I),Ie=new Eu,Ne=new Nu(I,lt,pe,Ie,ct,oe,Tt),y=new Kd(C),p=new tc(I),se=new Bd(I,p),z=new Jd(I,p,Tt,se),ie=new eu(I,z,p,se,Tt),J=new jd(I,ct,Ne),Z=new Hd(Ie),$=new Mu(C,y,lt,ct,se,Z),ae=new Ou(C,Ie),ue=new yu,Y=new Ru(lt),R=new Od(C,y,pe,ie,E,f),ce=new Du(C,ie,ct),Ce=new Bu(I,Tt,ct,pe),W=new Gd(I,lt,Tt),fe=new $d(I,lt,Tt),Tt.programs=$.programs,C.capabilities=ct,C.extensions=lt,C.properties=Ie,C.renderLists=ue,C.shadowMap=ce,C.state=pe,C.info=Tt}w!==gt&&(D=new tu(w,t.width,t.height,s,n,o));let ne=new Fa(C,I);this.xr=ne,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let _=lt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=lt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(_){_!==void 0&&(te=_,this.setSize(ge,re,!1))},this.getSize=function(_){return _.set(ge,re)},this.setSize=function(_,L,k=!0){if(ne.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=_,re=L,t.width=Math.floor(_*te),t.height=Math.floor(L*te),k===!0&&(t.style.width=_+"px",t.style.height=L+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(ge*te,re*te).floor()},this.setDrawingBufferSize=function(_,L,k){ge=_,re=L,te=k,t.width=Math.floor(_*k),t.height=Math.floor(L*k),this.setViewport(0,0,_,L)},this.setEffects=function(_){if(w===gt){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let L=0;L<_.length;L++)if(_[L].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ee)},this.getViewport=function(_){return _.copy(Me)},this.setViewport=function(_,L,k,G){_.isVector4?Me.set(_.x,_.y,_.z,_.w):Me.set(_,L,k,G),pe.viewport(ee.copy(Me).multiplyScalar(si()).round())},this.getScissor=function(_){return _.copy(ke)},this.setScissor=function(_,L,k,G){_.isVector4?ke.set(_.x,_.y,_.z,_.w):ke.set(_,L,k,G),pe.scissor(Ee.copy(ke).multiplyScalar(si()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(_){pe.setScissorTest(et=_)},this.setOpaqueSort=function(_){xe=_},this.setTransparentSort=function(_){He=_},this.getClearColor=function(_){return _.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,k=!0){let G=0;if(_){let H=!1;if(j!==null){let he=j.texture.format;H=c.has(he)}if(H){let he=j.texture.type,Te=l.has(he),de=R.getClearColor(),ve=R.getClearAlpha(),we=de.r,Ue=de.g,Xe=de.b;Te?(h[0]=we,h[1]=Ue,h[2]=Xe,h[3]=ve,I.clearBufferuiv(I.COLOR,0,h)):(T[0]=we,T[1]=Ue,T[2]=Xe,T[3]=ve,I.clearBufferiv(I.COLOR,0,T))}else G|=I.COLOR_BUFFER_BIT}L&&(G|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),O=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),R.dispose(),ue.dispose(),Y.dispose(),Ne.dispose(),Ie.dispose(),y.dispose(),ie.dispose(),z.dispose(),se.dispose(),Ce.dispose(),$.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Ts),ne.removeEventListener("sessionend",bs),tr.stop()};function Le(_){_.preventDefault(),Ir("WebGLRenderer: Context Lost."),U=!0}function Be(){Ir("WebGLRenderer: Context Restored."),U=!1;let _=Tt.autoReset,L=ce.enabled,k=ce.autoUpdate,G=ce.needsUpdate,H=ce.type;ze(),Tt.autoReset=_,ce.enabled=L,ce.autoUpdate=k,ce.needsUpdate=G,ce.type=H}function _e(_){We("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function tt(_){let L=_.target;L.removeEventListener("dispose",tt),Ct(L)}function Ct(_){Hi(_),Ie.remove(_)}function Hi(_){let L=Ie.get(_).programs;L!==void 0&&(L.forEach(function(k){$.releaseProgram(k)}),_.isShaderMaterial&&$.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,k,G,H,he){L===null&&(L=oi);let Te=H.isMesh&&H.matrixWorld.determinantAffine()<0,de=ch(_,L,k,G,H);pe.setMaterial(G,Te);let ve=k.index,we=1;if(G.wireframe===!0){if(ve=z.getWireframeAttribute(k),ve===void 0)return;we=2}let Ue=k.drawRange,Xe=k.attributes.position,be=Ue.start*we,qe=(Ue.start+Ue.count)*we;he!==null&&(be=Math.max(be,he.start*we),qe=Math.min(qe,(he.start+he.count)*we)),ve!==null?(be=Math.max(be,0),qe=Math.min(qe,ve.count)):Xe!=null&&(be=Math.max(be,0),qe=Math.min(qe,Xe.count));let xt=qe-be;if(xt<0||xt===1/0)return;se.setup(H,G,de,k,ve);let nt,rt=W;if(ve!==null&&(nt=p.get(ve),rt=fe,rt.setIndex(nt)),H.isMesh)G.wireframe===!0?(pe.setLineWidth(G.wireframeLinewidth*si()),rt.setMode(I.LINES)):rt.setMode(I.TRIANGLES);else if(H.isLine){let Bt=G.linewidth;Bt===void 0&&(Bt=1),pe.setLineWidth(Bt*si()),H.isLineSegments?rt.setMode(I.LINES):H.isLineLoop?rt.setMode(I.LINE_LOOP):rt.setMode(I.LINE_STRIP)}else H.isPoints?rt.setMode(I.POINTS):H.isSprite&&rt.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))rt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Bt=H._multiDrawStarts,ye=H._multiDrawCounts,Wt=H._multiDrawCount,je=ve?p.get(ve).bytesPerElement:1,ir=Ie.get(G).currentProgram.getUniforms();for(let Gt=0;Gt<Wt;Gt++)ir.setValue(I,"_gl_DrawID",Gt),rt.render(Bt[Gt]/je,ye[Gt])}else if(H.isInstancedMesh)rt.renderInstances(be,xt,H.count);else if(k.isInstancedBufferGeometry){let Bt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ye=Math.min(k.instanceCount,Bt);rt.renderInstances(be,xt,ye)}else rt.render(be,xt)};function Es(_,L,k,G){O!==null&&_.isNodeMaterial&&O.setObject(G,_),mt===!0&&Z.setState(_,k,!1),_.transparent===!0&&_.side===Ot&&_.forceSinglePass===!1?(_.side=ot,_.needsUpdate=!0,cn(_,L,G),_.side=ci,_.needsUpdate=!0,cn(_,L,G),_.side=Ot):cn(_,L,G)}this.compile=function(_,L,k=null){k===null&&(k=_),O!==null&&O.renderStart(_,L,k),b=Y.get(k),b.init(L),M.push(b),k.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),_!==k&&_.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Zt=this.localClippingEnabled,mt=Z.init(this.clippingPlanes,Zt),mt===!0&&Z.setGlobalState(this.clippingPlanes,L),O!==null&&ce.render(b.state.shadowsArray,k,L);let G=new Set;return _.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let he=H.material;if(he)if(Array.isArray(he))for(let Te=0;Te<he.length;Te++){let de=he[Te];Es(de,k,L,H),G.add(de)}else Es(he,k,L,H),G.add(he)}),b=M.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(_,L,k=null){let G=this.compile(_,L,k);return new Promise(H=>{function he(){if(G.forEach(function(Te){let ve=Ie.get(Te).currentProgram;(ve===void 0||ve.isReady())&&G.delete(Te)}),G.size===0){H(_);return}setTimeout(he,10)}lt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Oa=null;function sh(_){Oa&&Oa(_)}function Ts(){tr.stop()}function bs(){tr.start()}let tr=new Ca;tr.setAnimationLoop(sh),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(_){Oa=_,ne.setAnimationLoop(_),_===null?tr.stop():tr.start()},ne.addEventListener("sessionstart",Ts),ne.addEventListener("sessionend",bs),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(_,L);let k=ne.enabled===!0&&ne.isPresenting===!0,G=D!==null&&(j===null||k)&&D.begin(C,j);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(L),L=ne.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,L,j),b=Y.get(_,M.length),b.init(L),b.state.textureUnits=Ne.getTextureUnits(),M.push(b),dt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Et.setFromArrayCamera(L):Ve.setFromProjectionMatrix(dt,Ci,L.reversedDepth),Zt=this.localClippingEnabled,mt=Z.init(this.clippingPlanes,Zt),A=ue.get(_,d.length),A.init(),d.push(A),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Te=C.xr.getDepthSensingMesh();Te!==null&&Ba(Te,L,-1/0,C.sortObjects)}Ba(_,L,0,C.sortObjects),A.finish(),O!==null&&O.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(xe,He),ai=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,ai&&R.addToRenderList(A,_),this.info.autoReset===!0&&this.info.reset(),mt===!0&&Z.beginShadows();let H=b.state.shadowsArray;if(ce.render(H,_,L),mt===!0&&Z.endShadows(),(G&&D.hasRenderPass())===!1){let Te=A.opaque,de=A.transmissive;if(b.setupLights(),L.isArrayCamera){let ve=L.cameras;if(de.length>0)for(let we=0,Ue=ve.length;we<Ue;we++){let Xe=ve[we];As(Te,de,_,Xe)}ai&&R.render(_);for(let we=0,Ue=ve.length;we<Ue;we++){let Xe=ve[we];ys(A,_,Xe,Xe.viewport)}}else de.length>0&&As(Te,de,_,L),ai&&R.render(_),ys(A,_,L)}j!==null&&B===0&&(Ne.updateMultisampleRenderTarget(j),Ne.updateRenderTargetMipmap(j)),G&&D.end(C),_.isScene===!0&&_.onAfterRender(C,_,L),se.resetDefaultState(),V=-1,Q=null,M.pop(),M.length>0?(b=M[M.length-1],Ne.setTextureUnits(b.state.textureUnits),mt===!0&&Z.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,O!==null&&O.renderEnd()};function Ba(_,L,k,G){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)k=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)b.pushLight(_),_.castShadow&&b.pushShadow(_);else if(_.isSprite){let Te=L.isArrayCamera?Et:Ve;if(!_.frustumCulled||_.intersectsFrustum(Te)){G&&Rt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(dt);let de=ie.update(_),ve=_.material;ve.visible&&A.push(_,de,ve,k,Rt.z,null,L)}}else if(_.isMesh||_.isLine||_.isPoints){let Te=L.isArrayCamera?Et:Ve;if(!_.frustumCulled||_.intersectsFrustum(Te)){let de=ie.update(_),ve=_.material;if(G&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Rt.copy(_.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Rt.copy(de.boundingSphere.center)),Rt.applyMatrix4(_.matrixWorld).applyMatrix4(dt)),Array.isArray(ve)){let we=de.groups;for(let Ue=0,Xe=we.length;Ue<Xe;Ue++){let be=we[Ue],qe=ve[be.materialIndex];qe&&qe.visible&&A.push(_,de,qe,k,Rt.z,be,L)}}else ve.visible&&A.push(_,de,ve,k,Rt.z,null,L)}}}let he=_.children;for(let Te=0,de=he.length;Te<de;Te++)Ba(he[Te],L,k,G)}function ys(_,L,k,G){let{opaque:H,transmissive:he,transparent:Te}=_;b.setupLightsView(k),mt===!0&&Z.setGlobalState(C.clippingPlanes,k),G&&pe.viewport(ee.copy(G)),H.length>0&&uo(H,L,k),he.length>0&&uo(he,L,k),Te.length>0&&uo(Te,L,k),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function As(_,L,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let be=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new st(1,1,{generateMipmaps:!0,type:be?Dt:gt,minFilter:qt,samples:Math.max(4,ct.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let he=b.state.transmissionRenderTarget[G.id],Te=G.viewport||ee;he.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);let de=C.getRenderTarget(),ve=C.getActiveCubeFace(),we=C.getActiveMipmapLevel();C.setRenderTarget(he),C.getClearColor(X),le=C.getClearAlpha(),le<1&&C.setClearColor(16777215,.5),C.clear(),ai&&R.render(k);let Ue=C.toneMapping;C.toneMapping=Qt;let Xe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),mt===!0&&Z.setGlobalState(C.clippingPlanes,G),uo(_,k,G),Ne.updateMultisampleRenderTarget(he),Ne.updateRenderTargetMipmap(he),lt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let qe=0,xt=L.length;qe<xt;qe++){let nt=L[qe],{object:rt,geometry:Bt,material:ye,group:Wt}=nt;if(ye.side===Ot&&rt.layers.test(G.layers)){let je=ye.side;ye.side=ot,ye.needsUpdate=!0,ws(rt,k,G,Bt,ye,Wt),ye.side=je,ye.needsUpdate=!0,be=!0}}be===!0&&(Ne.updateMultisampleRenderTarget(he),Ne.updateRenderTargetMipmap(he))}C.setRenderTarget(de,ve,we),C.setClearColor(X,le),Xe!==void 0&&(G.viewport=Xe),C.toneMapping=Ue}function uo(_,L,k){let G=L.isScene===!0?L.overrideMaterial:null;for(let H=0,he=_.length;H<he;H++){let Te=_[H],{object:de,geometry:ve,group:we}=Te,Ue=Te.material;Ue.allowOverride===!0&&G!==null&&(Ue=G),de.layers.test(k.layers)&&ws(de,L,k,ve,Ue,we)}}function ws(_,L,k,G,H,he){O!==null&&H.isNodeMaterial&&O.setObject(_,H),_.onBeforeRender(C,L,k,G,H,he),_.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),H.onBeforeRender(C,L,k,G,_,he),H.transparent===!0&&H.side===Ot&&H.forceSinglePass===!1?(H.side=ot,H.needsUpdate=!0,C.renderBufferDirect(k,L,G,H,_,he),H.side=ci,H.needsUpdate=!0,C.renderBufferDirect(k,L,G,H,_,he),H.side=Ot):C.renderBufferDirect(k,L,G,H,_,he),_.onAfterRender(C,L,k,G,H,he)}function Rs(_){let L=0;for(let k of _)k.texture!==null&&L++;return L}function cn(_,L,k){L.isScene!==!0&&(L=oi);let G=Ie.get(_),H=b.state.lights,he=b.state.shadowsArray,Te=H.state.version,de=$.getParameters(_,H.state,he,L,k,b.state.lightProbeGridArray),ve=$.getProgramCacheKey(de),we=G.programs;G.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,G.fog=L.fog;let Ue=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;G.envMap=y.get(_.envMap||G.environment,Ue),G.envMapRotation=G.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,we===void 0&&(_.addEventListener("dispose",tt),we=new Map,G.programs=we,G.programVariants=new Map);let Xe=we.get(ve);if(Xe!==void 0){if(G.currentProgram===Xe&&G.lightsStateVersion===Te)return Ps(_,de),Xe}else de.uniforms=$.getUniforms(_),O!==null&&_.isNodeMaterial&&O.build(_,k,de),_.onBeforeCompile(de,C),Xe=$.acquireProgram(de,ve),we.set(ve,Xe),G.uniforms=de.uniforms;let be=G.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(be.clippingPlanes=Z.uniform),Ps(_,de),G.needsLights=dh(_),G.lightsStateVersion=Te,G.needsLights&&(be.ambientLightColor.value=H.state.ambient,be.lightProbe.value=H.state.probe,be.sunLights.value=H.state.sun,be.sunLightShadows.value=H.state.sunShadow,be.directionalLights.value=H.state.directional,be.directionalLightShadows.value=H.state.directionalShadow,be.spotLights.value=H.state.spot,be.spotLightShadows.value=H.state.spotShadow,be.rectAreaLights.value=H.state.rectArea,be.ltc_1.value=H.state.rectAreaLTC1,be.ltc_2.value=H.state.rectAreaLTC2,be.pointLights.value=H.state.point,be.pointLightShadows.value=H.state.pointShadow,be.hemisphereLights.value=H.state.hemi,be.sunShadowMatrix.value=H.state.sunShadowMatrix,be.sunShadowCascade.value=H.state.sunShadowCascade,be.directionalShadowMatrix.value=H.state.directionalShadowMatrix,be.spotLightMatrix.value=H.state.spotLightMatrix,be.spotLightMap.value=H.state.spotLightMap,be.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=Rs(b.state.lightProbeGridArray),G.currentProgram=Xe,G.uniformsList=null,Xe}function lh(_,L,k,G,H){let he=Ie.get(_),Te=he.currentProgram.id+","+G+","+H,de=he.programVariants.get(Te);return de===void 0?(de=cn(_,L,k),he.programVariants.set(Te,de)):(he.currentProgram=de,he.uniformsList=null,he.outputColorSpace=G,he.toneMapping=H),de}function Cs(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=er.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function Ps(_,L){let k=Ie.get(_);k.outputColorSpace=L.outputColorSpace,k.batching=L.batching,k.batchingColor=L.batchingColor,k.instancing=L.instancing,k.instancingColor=L.instancingColor,k.instancingMorph=L.instancingMorph,k.skinning=L.skinning,k.morphTargets=L.morphTargets,k.morphNormals=L.morphNormals,k.morphColors=L.morphColors,k.morphTargetsCount=L.morphTargetsCount,k.numClippingPlanes=L.numClippingPlanes,k.numIntersection=L.numClipIntersection,k.vertexAlphas=L.vertexAlphas,k.vertexTangents=L.vertexTangents,k.toneMapping=L.toneMapping}function ch(_,L,k,G,H){L.isScene!==!0&&(L=oi),Ne.resetTextureUnits();let he=L.fog,Te=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?L.environment:null,de=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Fe.workingColorSpace,ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,we=y.get(G.envMap||Te,ve),Ue=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Xe=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),be=!!k.morphAttributes.position,qe=!!k.morphAttributes.normal,xt=!!k.morphAttributes.color,nt=Qt;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nt=C.toneMapping);let rt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Bt=rt!==void 0?rt.length:0,ye=Ie.get(G),Wt=b.state.lights;if(mt===!0&&(Zt===!0||_!==Q)){let ut=_===Q&&G.id===V;Z.setState(G,_,ut)}let je=!1,ir=!1;G.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==Wt.state.version||H.isBatchedMesh&&ye.batching===!1||!H.isBatchedMesh&&ye.batching===!0||H.isBatchedMesh&&ye.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&ye.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&ye.instancing===!1||!H.isInstancedMesh&&ye.instancing===!0||H.isSkinnedMesh&&ye.skinning===!1||!H.isSkinnedMesh&&ye.skinning===!0||H.isInstancedMesh&&ye.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ye.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ye.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ye.instancingMorph===!1&&H.morphTexture!==null||ye.envMap!==we||G.fog===!0&&ye.fog!==he||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Z.numPlanes||ye.numIntersection!==Z.numIntersection)||ye.vertexAlphas!==Ue||ye.vertexTangents!==Xe||ye.morphTargets!==be||ye.morphNormals!==qe||ye.morphColors!==xt||ye.morphTargetsCount!==Bt||ye.numLightProbeGrids!==Rs(b.state.lightProbeGridArray)?je=!0:(ye.outputColorSpace!==de||ye.toneMapping!==nt)&&(ir=!0):(je=!0,ye.__version=G.version);let Gt=ye.currentProgram;(je===!0||ir===!0)&&(Gt=ir===!0?lh(G,L,H,de,nt):cn(G,L,H),O&&G.isNodeMaterial&&O.onUpdateProgram(G,Gt,ye));let ho=!1,Vi=!1,rr=!1,$e=Gt.getUniforms(),Ft=ye.uniforms;if(pe.useProgram(Gt.program)&&(ho=!0,Vi=!0,rr=!0),G.id!==V&&(V=G.id,Vi=!0),ho||Q!==_){pe.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),$e.setValue(I,"projectionMatrix",_.projectionMatrix),$e.setValue(I,"viewMatrix",_.matrixWorldInverse);let Pt=$e.map.cameraPosition;Pt!==void 0&&Pt.setValue(I,Ai.setFromMatrixPosition(_.matrixWorld)),ct.logarithmicDepthBuffer&&$e.setValue(I,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&$e.setValue(I,"isOrthographic",_.isOrthographicCamera===!0),Q!==_&&(Q=_,Vi=!0,rr=!0)}if(ye.needsLights&&(Wt.state.sunShadowMap.length>0&&$e.setValue(I,"sunShadowMap",Wt.state.sunShadowMap,Ne),Wt.state.directionalShadowMap.length>0&&$e.setValue(I,"directionalShadowMap",Wt.state.directionalShadowMap,Ne),Wt.state.spotShadowMap.length>0&&$e.setValue(I,"spotShadowMap",Wt.state.spotShadowMap,Ne),Wt.state.pointShadowMap.length>0&&$e.setValue(I,"pointShadowMap",Wt.state.pointShadowMap,Ne)),H.isSkinnedMesh){$e.setOptional(I,H,"bindMatrix"),$e.setOptional(I,H,"bindMatrixInverse");let ut=H.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),$e.setValue(I,"boneTexture",ut.boneTexture,Ne))}H.isBatchedMesh&&($e.setOptional(I,H,"batchingTexture"),$e.setValue(I,"batchingTexture",H._matricesTexture,Ne),$e.setOptional(I,H,"batchingIdTexture"),$e.setValue(I,"batchingIdTexture",H._indirectTexture,Ne),$e.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&$e.setValue(I,"batchingColorTexture",H._colorsTexture,Ne));let _i=k.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&J.update(H,k,Gt),(Vi||ye.receiveShadow!==H.receiveShadow)&&(ye.receiveShadow=H.receiveShadow,$e.setValue(I,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&L.environment!==null&&(Ft.envMapIntensity.value=L.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=Gu()),Vi){if($e.setValue(I,"toneMappingExposure",C.toneMappingExposure),ye.needsLights&&fh(Ft,rr),he&&G.fog===!0&&ae.refreshFogUniforms(Ft,he),ae.refreshMaterialUniforms(Ft,G,te,re,b.state.transmissionRenderTarget[_.id]),ye.needsLights&&ye.numLightProbeGrids>0){let ut=x,Pt=0;for(let Ii of b.state.lightProbeGridArray)Ii.texture!==null&&(ut.textures[Pt]=Ii.texture,ut.min[Pt]=Ii.boundingBox.min,ut.max[Pt]=Ii.boundingBox.max,ut.resolution[Pt]=Ii.resolution,Pt++);for(let Ii in ut)ut[Ii].length=Pt;Ft.probesSH.value=ut.textures,Ft.probesMin.value=ut.min,Ft.probesMax.value=ut.max,Ft.probesResolution.value=ut.resolution}er.upload(I,Cs(ye),Ft,Ne)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(er.upload(I,Cs(ye),Ft,Ne),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&$e.setValue(I,"center",H.center),$e.setValue(I,"modelViewMatrix",H.modelViewMatrix),$e.setValue(I,"normalMatrix",H.normalMatrix),$e.setValue(I,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let ut=G.uniformsGroups;for(let Pt=0,Ii=ut.length;Pt<Ii;Pt++){let Ds=ut[Pt];Ce.update(Ds,Gt),Ce.bind(Ds,Gt)}}return Gt}function fh(_,L){_.ambientLightColor.needsUpdate=L,_.lightProbe.needsUpdate=L,_.sunLights.needsUpdate=L,_.sunLightShadows.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function dh(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(_,L,k){let G=Ie.get(_);G.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ie.get(_.texture).__webglTexture=L,Ie.get(_.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:k,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){let k=Ie.get(_);k.__webglFramebuffer=L,k.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,k=0){j=_,q=L,B=k;let G=null,H=!1,he=!1;if(_){let de=Ie.get(_);if(de.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(I.FRAMEBUFFER,de.__webglFramebuffer),ee.copy(_.viewport),Ee.copy(_.scissor),Pe=_.scissorTest,pe.viewport(ee),pe.scissor(Ee),pe.setScissorTest(Pe),V=-1;return}else if(de.__webglFramebuffer===void 0)Ne.setupRenderTarget(_);else if(de.__hasExternalTextures)Ne.rebindTextures(_,Ie.get(_.texture).__webglTexture,Ie.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ue=_.depthTexture;if(de.__boundDepthTexture!==Ue){if(Ue!==null&&Ie.has(Ue)&&(_.width!==Ue.image.width||_.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(_)}}let ve=_.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(he=!0);let we=Ie.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(we[L])?G=we[L][k]:G=we[L],H=!0):_.samples>0&&Ne.useMultisampledRTT(_)===!1?G=Ie.get(_).__webglMultisampledFramebuffer:Array.isArray(we)?G=we[k]:G=we,ee.copy(_.viewport),Ee.copy(_.scissor),Pe=_.scissorTest}else ee.copy(Me).multiplyScalar(te).floor(),Ee.copy(ke).multiplyScalar(te).floor(),Pe=et;if(k!==0&&(G=F),pe.bindFramebuffer(I.FRAMEBUFFER,G)&&pe.drawBuffers(_,G),pe.viewport(ee),pe.scissor(Ee),pe.setScissorTest(Pe),H){let de=Ie.get(_.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+L,de.__webglTexture,k)}else if(he){let de=L;for(let ve=0;ve<_.textures.length;ve++){let we=Ie.get(_.textures[ve]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ve,we.__webglTexture,k,de)}}else if(_!==null&&k!==0){let de=Ie.get(_.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,de.__webglTexture,k)}V=-1};function Ls(_){let L=Ie.get(_);return(L.__readFormat!==_.format||L.__readType!==_.type)&&(L.__readFormat=_.format,L.__readType=_.type,L.__formatReadable=ct.textureFormatReadable(_.format),L.__typeReadable=ct.textureTypeReadable(_.type)),L}this.readRenderTargetPixels=function(_,L,k,G,H,he,Te,de=0){if(!(_&&_.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ie.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Te!==void 0&&(ve=ve[Te],Array.isArray(ve)&&(ve=ve[0])),ve){pe.bindFramebuffer(I.FRAMEBUFFER,ve);try{let we=_.textures[de],Ue=we.format,Xe=we.type;_.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+de);let be=Ls(we);if(be.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-G&&k>=0&&k<=_.height-H&&I.readPixels(L,k,G,H,oe.convert(Ue),oe.convert(Xe),he)}finally{let we=j!==null?Ie.get(j).__webglFramebuffer:null;pe.bindFramebuffer(I.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(_,L,k,G,H,he,Te,de=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ie.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Te!==void 0&&(ve=ve[Te],Array.isArray(ve)&&(ve=ve[0])),ve)if(L>=0&&L<=_.width-G&&k>=0&&k<=_.height-H){pe.bindFramebuffer(I.FRAMEBUFFER,ve);let we=_.textures[de],Ue=we.format,Xe=we.type;_.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+de);let be=Ls(we);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,qe),I.bufferData(I.PIXEL_PACK_BUFFER,he.byteLength,I.STREAM_READ),I.readPixels(L,k,G,H,oe.convert(Ue),oe.convert(Xe),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let xt=j!==null?Ie.get(j).__webglFramebuffer:null;pe.bindFramebuffer(I.FRAMEBUFFER,xt);let nt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ml(I,nt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,he),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(qe),I.deleteSync(nt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,k=0){let G=Math.pow(2,-k),H=Math.floor(_.image.width*G),he=Math.floor(_.image.height*G),Te=L!==null?L.x:0,de=L!==null?L.y:0;Ne.setTexture2D(_,0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,Te,de,H,he),pe.unbindTexture()},this.copyTextureToTexture=function(_,L,k=null,G=null,H=0,he=0){let Te,de,ve,we,Ue,Xe,be,qe,xt,nt=_.isCompressedTexture?_.mipmaps[he]:_.image;if(k!==null)Te=k.max.x-k.min.x,de=k.max.y-k.min.y,ve=k.isBox3?k.max.z-k.min.z:1,we=k.min.x,Ue=k.min.y,Xe=k.isBox3?k.min.z:0;else{let $e=Math.pow(2,-H);Te=Math.floor(nt.width*$e),de=Math.floor(nt.height*$e),_.isDataArrayTexture?ve=nt.depth:_.isData3DTexture?ve=Math.floor(nt.depth*$e):ve=1,we=0,Ue=0,Xe=0}G!==null?(be=G.x,qe=G.y,xt=G.z):(be=0,qe=0,xt=0);let rt=oe.convert(L.format),Bt=oe.convert(L.type),ye;L.isData3DTexture?(Ne.setTexture3D(L,0),ye=I.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ne.setTexture2DArray(L,0),ye=I.TEXTURE_2D_ARRAY):(Ne.setTexture2D(L,0),ye=I.TEXTURE_2D),pe.activeTexture(I.TEXTURE0),pe.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,L.flipY),pe.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),pe.pixelStorei(I.UNPACK_ALIGNMENT,L.unpackAlignment);let Wt=pe.getParameter(I.UNPACK_ROW_LENGTH),je=pe.getParameter(I.UNPACK_IMAGE_HEIGHT),ir=pe.getParameter(I.UNPACK_SKIP_PIXELS),Gt=pe.getParameter(I.UNPACK_SKIP_ROWS),ho=pe.getParameter(I.UNPACK_SKIP_IMAGES);pe.pixelStorei(I.UNPACK_ROW_LENGTH,nt.width),pe.pixelStorei(I.UNPACK_IMAGE_HEIGHT,nt.height),pe.pixelStorei(I.UNPACK_SKIP_PIXELS,we),pe.pixelStorei(I.UNPACK_SKIP_ROWS,Ue),pe.pixelStorei(I.UNPACK_SKIP_IMAGES,Xe);let Vi=_.isDataArrayTexture||_.isData3DTexture,rr=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){let $e=Ie.get(_),Ft=Ie.get(L),_i=Ie.get($e.__renderTarget),ut=Ie.get(Ft.__renderTarget);pe.bindFramebuffer(I.READ_FRAMEBUFFER,_i.__webglFramebuffer),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Pt=0;Pt<ve;Pt++)Vi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.get(_).__webglTexture,H,Xe+Pt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.get(L).__webglTexture,he,xt+Pt)),I.blitFramebuffer(we,Ue,we+Te,Ue+de,be,qe,be+Te,qe+de,I.DEPTH_BUFFER_BIT,I.NEAREST);pe.bindFramebuffer(I.READ_FRAMEBUFFER,null),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||_.isRenderTargetTexture||Ie.has(_)){let $e=Ie.get(_),Ft=Ie.get(L);pe.bindFramebuffer(I.READ_FRAMEBUFFER,P),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,K);for(let _i=0;_i<ve;_i++)Vi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$e.__webglTexture,H,Xe+_i):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,$e.__webglTexture,H),rr?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ft.__webglTexture,he,xt+_i):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ft.__webglTexture,he),H!==0?I.blitFramebuffer(we,Ue,we+Te,Ue+de,be,qe,be+Te,qe+de,I.COLOR_BUFFER_BIT,I.NEAREST):rr?I.copyTexSubImage3D(ye,he,be,qe,xt+_i,we,Ue,Te,de):I.copyTexSubImage2D(ye,he,be,qe,we,Ue,Te,de);pe.bindFramebuffer(I.READ_FRAMEBUFFER,null),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else rr?_.isDataTexture||_.isData3DTexture?I.texSubImage3D(ye,he,be,qe,xt,Te,de,ve,rt,Bt,nt.data):L.isCompressedArrayTexture?I.compressedTexSubImage3D(ye,he,be,qe,xt,Te,de,ve,rt,nt.data):I.texSubImage3D(ye,he,be,qe,xt,Te,de,ve,rt,Bt,nt):_.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,he,be,qe,Te,de,rt,Bt,nt.data):_.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,he,be,qe,nt.width,nt.height,rt,nt.data):I.texSubImage2D(I.TEXTURE_2D,he,be,qe,Te,de,rt,Bt,nt);pe.pixelStorei(I.UNPACK_ROW_LENGTH,Wt),pe.pixelStorei(I.UNPACK_IMAGE_HEIGHT,je),pe.pixelStorei(I.UNPACK_SKIP_PIXELS,ir),pe.pixelStorei(I.UNPACK_SKIP_ROWS,Gt),pe.pixelStorei(I.UNPACK_SKIP_IMAGES,ho),he===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&I.generateMipmap(ye),pe.unbindTexture()},this.initRenderTarget=function(_){Ie.get(_).__webglFramebuffer===void 0&&Ne.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ne.setTextureCube(_,0):_.isData3DTexture?Ne.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ne.setTexture2DArray(_,0):Ne.setTexture2D(_,0),pe.unbindTexture()},this.resetState=function(){q=0,B=0,j=null,pe.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Fe._getUnpackColorSpace()}};var Ms=new N,fo=new Float32Array(8);function Mm(i,e,t){let r=0;for(;r<i.length-2&&e>i[r+1][0];)r++;let n=i[r],o=i[r+1],a=i[r-1]||n,s=i[r+2]||o,f=o[0]-n[0],u=Math.min(1,Math.max(0,(e-n[0])/f));for(let g=1;g<=8;g++){let S=(o[g]-a[g])*f/(o[0]-a[0]),m=(s[g]-n[g])*f/(s[0]-n[0]);fo[g-1]=n[g]+(o[g]-n[g])*u*u*(3-2*u)+u*(1-u)*(S*(1-u)-m*u)}return t.position.fromArray(fo),Ms.fromArray(fo,3),t.lookAt(Ms),t.rotateZ(fo[7]),t.fov=fo[6],t.updateProjectionMatrix(),t.position.distanceTo(Ms)}var zu=i=>[[0,.45,4.76,10.64,-.4,1.04,3.8,56,-.11],[.115,.16,2.38,7.88,-.34,1.64,1.39,53,-.043],[.188,.02,1.49,5.84,-1.32,1.37,2.14,52,.024],[.269,-.63,1.31,3.92,-1.92,1.41,2.74,i?54:47,.04],[.323,-.79,1.255,3.37,-1.93,1.42,2.76,i?52:42,.017],[.389,-.49,1.13,3.11,-1.52,1.05,1.23,54,-.036],[.468,.09,.43,2.48,-.07,.15,-.43,54,-.058],[.538,.28,.39,1.92,.16,.48,-2.14,49,-.034],[.644,-.19,1.54,1.44,.49,1.93,-4.76,47,.015],[.735,i?1.19:.035,i?.86:1.75,i?1.45:-.64,i?1.32:.035,i?.86:1.75,-5,43,0],[.815,i?1.34:.14,i?.82:1.84,i?1.31:-.93,i?1.32:.14,i?.82:1.84,-5,42,0],[.875,i?1.21:.39,i?1.03:1.78,i?.87:-1.64,i?1.56:1.12,1.55,-4.9,42,-.017],[.956,1.34,1.57,-2.47,2.92,1.45,-4.04,48,-.008]],Hu=i=>[[.956,-2.32,1.69,3.89,-.34,1.36,-.62,i?64:58,0],[1.108,-1.69,1.54,3.39,.03,1.43,-.54,i?60:54,0],[1.186,-1.14,1.39,2.48,.11,1.37,-.395,i?54:50,0],[1.27,-.29,1.27,1.35,.58,1.23,.08,i?50:43,0],[1.361,.423,1.232,.784,i?.688:.735,1.185,.147,i?48:38,0],[1.427,.656,1.192,.657,i?.622:.718,1.174,.158,i?48:37,0],[1.516,1.116,1.336,1.035,i?.59:.68,1.244,.053,i?52:42,0],[1.65,1.789,1.52,1.956,.33,1.424,-.331,i?58:49,0],[1.83,2.13,1.62,2.67,.12,1.469,-.409,i?60:51,0]],Em=[[zu(!1),Hu(!1)],[zu(!0),Hu(!0)]];function Vu(i,e,t){return Mm(Em[+t][+(e>=.956)],e,i)}function ku(i,e){let t=new zi(-4,4,22,-22,.1,39);t.position.set(-4.3,19,-3.8),t.up.set(0,0,-1),t.lookAt(0,0,-10),t.layers.set(2),t.updateMatrixWorld();let r=new Ut(1,1,jt);r.minFilter=r.magFilter=ht,r.compareFunction=Lr;let n=new st(1,1,{depthTexture:r}),o=new bi({side:Ot,colorWrite:!1}),a=!0;return e.domElement.addEventListener("webglcontextrestored",()=>{a=!0}),{uniforms:{shadeMap:{value:r},lightVP:{value:new Ge().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)},lightTexel:{value:new Se},travel:{value:0}},invalidate(){a=!0},bake(s){if(!a)return;let f=s?384:704,u=s?1536:2816;n.setSize(f,u),this.uniforms.lightTexel.value.set(1/f,1/u),i.overrideMaterial=o;try{e.setRenderTarget(n),e.render(i,t),a=!1}finally{e.setRenderTarget(null),i.overrideMaterial=null}}}}var Wu=`
 uniform highp sampler2DShadow shadeMap;
 uniform mat4 lightVP;
 uniform vec2 lightTexel;
 uniform float travel;
 float visibility(vec3 p){
   vec3 q=(lightVP*vec4(p,1.)).xyz*.5+.5;
   q.z-=.00055;
   vec2 r=lightTexel*.8;
   return (texture(shadeMap,q+vec3(r,0.))+
           texture(shadeMap,q-vec3(r,0.))+
           texture(shadeMap,q+vec3(-r.x,r.y,0.))+
           texture(shadeMap,q+vec3(r.x,-r.y,0.)))*.25;
 }
 vec3 lampCentre(){
   return vec3(1.33+.108*sin(travel*10.8),1.87,-5.);
 }
`;function Xu(){let e=new Float32Array(65536),t=127,r=(a,s,f)=>a+(s-a)*f,n=a=>a*a*(3-2*a);for(let a=4;a<=128;a*=2){let s=Float32Array.from({length:a*a},()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296-.5),f=(g,S)=>s[S%a*a+g%a],u=Math.pow(4/a,.74);for(let g=0;g<256;g++){let S=g*a/256,m=Math.floor(S),v=n(S-m);for(let E=0;E<256;E++){let w=E*a/256,c=Math.floor(w),l=n(w-c);e[g*256+E]+=u*r(r(f(c,m),f(c+1,m),l),r(f(c,m+1),f(c+1,m+1),l),v)}}}let o=new Bi(Uint8Array.from(e,a=>Math.min(255,Math.max(0,128+a*174))),256,256,qi);return o.generateMipmaps=!0,o.minFilter=fl,o.magFilter=ht,o.wrapS=o.wrapT=vi,o.needsUpdate=!0,o}function qu(i,e){let t=[[-1.85,.89,2.4],[1.84,.85,-2.62],[-1.8,1.05,-6.8],[1.67,.88,-10.65],[-1.64,.8,-14]],r=new Je({uniforms:{noise:{value:i},travel:e},transparent:!0,blending:Xt,depthWrite:!1,vertexShader:`
    uniform float travel;
    varying vec2 st;
    varying float side,strength;
    void main(){
      vec4 w=instanceMatrix*vec4(position,1.);
      vec4 mv=viewMatrix*vec4(instanceMatrix[3].xyz,1.);
      side=sign(instanceMatrix[3].x);
      strength=smoothstep(.35,2.4,-mv.z);
      st=uv;
      float breeze=sin(uv.y*3.+travel*12.+w.z);
      mv.x+=position.x-.43*side*uv.y+.23*breeze*uv.y;
      mv.y+=position.y;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying vec2 st;
    varying float side,strength;
    uniform sampler2D noise;
    uniform float travel;
    void main(){
     vec2 v=st*vec2(.7,.57)-vec2(.085,.61)*travel;
     float curl=texture2D(noise,v).r;
     float trail=texture2D(noise,v*1.94+curl*.34+vec2(.14,-.27)*travel).r;
     float u=(st.x-.5+(curl-.5)*.24*st.y)/(.06+.36*st.y);
     float plume=exp(-u*u*1.7)*smoothstep(0.,.16,st.y)*(1.-smoothstep(.3,1.,st.y));
     float density=plume*strength*smoothstep(.22,.86,trail*.65+curl*.55);
     gl_FragColor=vec4(side>0.?vec3(.99,.52,.32):vec3(.54,.87,1.),density*.36);
    }`}),n=new Kt(new yt(1.76,1.76),r,t.length);return t.forEach((o,a)=>n.setMatrixAt(a,new Ge().makeTranslation(...o))),n}var Yu=`
uniform sampler2D panorama;
uniform bool compact;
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

vec3 coldGlass(vec3 N,vec3 V,float dist) {
  vec2 local=p.xz-vec2(.62,.226);
  vec2 radial=local/max(length(local),.0001);
  float a=atan(local.x,local.y+1.e-6);
  vec2 uv=vec2(a*.053,p.y);
  float fine=1.-smoothstep(.68,1.91,dist);
  vec3 bead=vec3(0.);
  if(fine>.001 && kind==5.) {
    bead=moisture(uv,85.,V.x);
    if(!compact)bead+=moisture(uv+vec2(.71,.2),206.,V.x)*.59;
    bead*=fine;
  }
  vec3 normal=normalize(N+vec3(radial.y*bead.y,bead.z,-radial.x*bead.y)*.23);
  float mu=clamp(dot(normal,V),0.,1.);
  float F=.043+.957*pow(1.-mu,5.);
  vec3 reflection=roomLight(reflect(-V,normal),mix(3.2,1.63,fine));
  float facing=abs(dot(radial,normalize(V.xz+vec2(.0001))));
  float border=1.-smoothstep(.13,.36,facing);
  vec3 shine=reflection*(.35+F)+pow(reflection,vec3(3.))*.13;
  if(kind==6.) {
    vec2 coord=mix(uv,p.xz,step(.83,normal.y));
    float pores=texture2D(noise,coord*38.).r;
    float froth=texture2D(noise,coord*9.).r;
    vec3 ivory=mix(vec3(.86,.61,.35),vec3(1.,.96,.84),smoothstep(1.23,1.258,p.y));
    float micro=smoothstep(.22,.62,texture2D(noise,coord*128.).r);
    return ivory*(.67+.12*pores+.15*froth+.1*normal.y-.23*border+.1*micro)+shine*.28;
  }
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
    return baseGlass+.62*shine+.17*reflection+groove*vec3(.27,.2,.1)+vec3(.04,.04,.05);
  }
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
    // Scroll is the sole time source so reversing also retraces the bubbles.
    vec2 stream=uv*vec2(101.,88.);
    stream.y-=time*(51.+18.*sin(floor(stream.x)*8.));
    float bubbles=sparkle(stream);
    if(!compact)bubbles+=.54*sparkle((uv-vec2(0.,time*.31))*182.);
    c+=vec3(1.,.88,.55)*fine*bubbles*.49;
    c+=bead.x*vec3(.92,.9,.82);
  }
  float collar=smoothstep(1.222,1.237,p.y+texture2D(noise,uv*34.).r*.007);
  c=mix(c,vec3(.72,.49,.21),collar*.72);
  c*=1.-.89*border;
  c+=vec3(.87,.64,.39)*strip(facing-.249,.023);
  vec2 crest=vec2(a*.69,(p.y-1.159)*12.)+.5;
  float ink=texture2D(printMap,(vec2(3.,0.)+clamp(crest,.005,.995))*.25).a;
  c=mix(c,vec3(1.,.917,.73)*(.69+.31*mu),ink*.79);
  return c+shine*(.51-.34*ink)+F*vec3(.24,.28,.32);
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
  return c+vec3(.12,.19,.19)*F;
}
`;function Ku(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=["#f5e6bf","#bb1e15","#073548","#f4e3bf","#ca141c","#131d30","#9ae2da","#faefce"];["\u5BB5","\u6885\u9152","\u84BC\u6708","\u7D14\u7C73","\u73C8\u7432","\u591C","\u30E9\u30E0\u30CD","\u304A\u8336","\u713C\u304D\u9CE5","\u3060\u3057\u5DFB","\u51B7\u3084\u5974","\u679D\u8C46","\u51B7\u305F\u3044\u98F2\u307F\u3082\u306E","BEYOND HOURS"].forEach((n,o)=>{e.save(),e.translate(o%4*256,Math.floor(o/4)*256),e.fillStyle=t[o]||(o===12?"#a50009":o===13?"#122331":"#f5d490"),e.fillRect(0,0,256,256);let s=[1,2,4,5,12,13].includes(o)?"#fff4d8":"#210f0e";if(e.fillStyle=s,e.textAlign="center",e.textBaseline="middle",e.strokeStyle=o===0?"#ab6814":s,e.lineWidth=2,e.strokeRect(7,7,242,242),o>=12)e.font=o===12?"bold 25px serif":"bold 22px sans-serif",e.scale(1,o===12?2.1:5),e.fillText(n,128,o===12?62:26);else if(o===0)e.fillStyle="#be1d14",e.beginPath(),e.arc(128,78,51,0,Math.PI*2),e.fill(),e.font="900 96px serif",e.fillStyle="#fff4d8",e.fillText(n,128,79),e.fillStyle=s,e.font="bold 30px Georgia",e.fillText("Y O I",128,161),e.font="bold 16px serif",e.fillText("TOKYO   \u2022   LAGER",128,195),e.fillStyle="#b30f12",e.fillRect(38,216,180,4);else{let f=n.length;e.scale(o>7?1.86:1,1),e.font="900 "+Math.min(112,Math.floor(186/f))+'px "Yu Mincho",serif',[...n].forEach((u,g)=>e.fillText(u,o>7?68:128,107+(g-(f-1)/2)*(176/f))),e.font="bold 16px serif",e.fillText(o>7?"\u30FB":"\u6771 \u4EAC",o>7?68:128,224)}e.restore()}),e.translate(640,896),e.fillStyle=e.strokeStyle="white",e.textAlign="center",e.textBaseline="middle",e.lineWidth=5;for(let n of[94,105])e.beginPath(),e.arc(0,0,n,0,Math.PI*2),e.stroke();return e.font='900 134px "Yu Mincho",serif',e.fillText("\u5BB5",0,-6),e.translate(256,0),e.lineWidth=3,e.beginPath(),e.arc(0,-19,82,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,-19,75,0,Math.PI*2),e.stroke(),e.font='900 98px "Yu Mincho",serif',e.fillText("\u5BB5",0,-19),e.font="bold 20px Georgia",e.fillText("Y O I   \u2022   T O K Y O",0,91),i}async function Tm(){let i=await fetch("assets/bh/yoi.bin");if(!i.ok)throw Error("Bar model unavailable");let e=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=new DataView(e);if(t.getUint32(0)!==1498368305)throw Error("Invalid model");let r=4,n=()=>{let a=t.getUint32(r,!0),s=t.getUint32(r+4,!0);r+=8;let f=new it,u=new Float32Array(a*3),g=new Int8Array(a*3),S=new Uint8Array(a*2),m=new Uint8Array(a*4);for(let v=0;v<a;v++,r+=16){for(let E=0;E<3;E++)u[v*3+E]=t.getInt16(r+2*E,!0)/4e3,g[v*3+E]=t.getInt8(r+6+E);for(let E=0;E<2;E++)S[v*2+E]=t.getUint8(r+9+E);for(let E=0;E<4;E++)m[v*4+E]=t.getUint8(r+11+E)}return f.setAttribute("position",new vt(u,3)),f.setAttribute("normal",new vt(g,3,!0)),f.setAttribute("uv",new vt(S,2,!0)),f.setAttribute("ink",new vt(m,4)),f.setIndex(new vt(new Uint32Array(e,r,s),1)),r+=s*4,f.computeBoundingSphere(),f},o=[n(),n(),n(),n()];if(r!==e.byteLength)throw Error("Bad batch lengths");return o}function bm(){let i=new mi(Ku());return i.anisotropy=4,i}var Zu=`
attribute vec4 ink;
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
void main(){
 p=position; n=normal; base=ink.yzw/255.; st=uv; kind=ink.x;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,ym=`
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
uniform sampler2D noise,printMap;
uniform float time;
uniform bool mirror,outside;
float disk(vec2 v,float scale){return exp(-dot(v,v)*scale);}
float strip(float x,float w){return 1.-smoothstep(w,w*1.6,abs(x));}
${Yu}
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
   c+=.07*reflection;
 }else if(kind==1.){
   vec2 grain=mix(wood,wood.yx,step(.6,abs(N.y)));
   float fibre=texture2D(noise,grain*vec2(.8,13.)+rot*.21).r;
   c*=.53+.67*fibre+.16*grit;
   c+=glow*.19*sheen*(.51+rot)+edge*.085*teal;
 }else if(kind==3.){
   c=albedo*(.14*irradiance+reflection*1.36+vec3(.17)*edge+.11*rot);
   if(!outside && p.z>-.74 && p.y>1.) c+=albedo*roomLight(R,2.6)*.64;
 }else if(kind==4.){
   if(shelf<.1 && !outside && !mirror)c=bottleGlass(N,V,distanceToEye);
   else c=albedo*(.22+.57*edge+.43*key)+reflection*.54;
 }else if(kind==5. || kind==6. || kind==13.){
   if(mirror)c=kind==5.?vec3(.93,.4,.042)+reflection*.41:albedo*.72;
   else c=coldGlass(N,V,distanceToEye);
 }else if(kind==12.){
   c=albedo*(.32+.51*lamp+.42*abs(dot(N,L)));
 }else if(kind==14.){
   float ribs=.81+.19*pow(abs(sin(atan(N.x,N.z)*16.)),4.);
   c=mix(vec3(.9,.22,.016),vec3(1.58,1.13,.62),exp(-abs(p.y-1.113)*28.))*ribs;
 }else if(kind==7. || kind==8.){
   c+=reflection*(kind==7.?.54:.19)+edge*.09;
   c*=.81+.38*grit;
 }else if(kind==9. || (kind==11. && p.z>-.95 && abs(p.x)<3.)){
   float ribs=.8+.2*sin(p.y*277.);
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
   c=base*(shelf>.5?(.12+.69*hot):.44);
   if(p.x>3.55)c=vec3(.084,.52,.62)*(.25+.74*rot)*(.51+.49*wash);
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
   if(p.y<.03){
     vec2 foot=vec2(mod(p.x,.902)-.451,p.z-.957);
     c+=vec3(.18,.059,.013)*disk(vec2(lane,p.z-.53),2.6);
     c*=1.-.86*disk(foot,12.);
   }
   if(p.z>.47 && p.z<.64)c+=glow*.34*exp(-abs(p.y-.863)*11.)*(.66+.34*rot);
   c*=1.-.38*shelf*exp(-abs(shelfBand-.14)*12.);
   float fade=1.-smoothstep(2.7,4.0,abs(p.x))*.64;
   c*=fade*(.76+.24*smoothstep(.02,.85,p.y));
   c+=vec3(.86,.073,.013)*disk(vec2(p.x-2.7,p.y-1.61),.91)*.27;
   c+=vec3(.016,.36,.43)*disk(vec2(p.z-.21,p.y-1.7),.72)*smoothstep(2.64,3.61,p.x)*.61;
   c+=vec3(.015,.057,.069)*min(1.,distanceToEye*.2);
   if(p.y<.93 && p.z<.31) c+=glow*exp(-abs(p.y-.91)*9.)*.45*(.23+.77*poolLight);
   if(p.y>1.03 && p.y<1.46) c+=glow*.21*disk(p.xz-vec2(1.44,-.24),7.);
 } else {
   // Project the viewed point onto the vending cabinet's flat front glass.
   vec3 side=vec3(.286715,0.,-.958016),front=vec3(.958016,0.,.286715);
   vec3 d=p-vec3(-2.39,.148,2.72);
   vec3 local=d+V*(.506-dot(front,d))/max(.05,dot(front,V));
   vec2 pane=vec2(dot(local,side),local.y-1.37);
   if(abs(pane.x)<.505 && abs(pane.y)<.446 && dot(V,front)>.05 && dot(front,d)>.3){
     vec2 ray=vec2(dot(V,side),V.y);
     float streak=pane.x-.34*pane.y+ray.x*1.6;
     float rain=0.;
     if(distanceToEye<2.8)rain=moisture(pane,47.,ray.x).x*(1.-smoothstep(2.1,2.8,distanceToEye));
     float fog=texture2D(noise,pane*.64).r;
     vec3 coolGlass=vec3(.45,.87,1.);
     c*=.81+.12*dot(N,V)+.08*fog;
     c+=coolGlass*(.04+strip(streak-.2,.071)*.091+strip(streak-.09,.009)*.31+.041*fog);
     c+=vec3(.93,.18,.07)*disk(vec2(streak+.41,pane.y*1.38-.12),11.)*.22;
     c+=.55*rain;
   }
   c=mix(c,vec3(.014,.093,.122),smoothstep(3.,16.,distanceToEye));
 }
 gl_FragColor=vec4(c,1.);
}`,Am=`
varying vec3 p,n,base;
uniform mat4 reflectionVP;
uniform sampler2D noise,reflected,lightMap;
float pool(vec2 v,float k){return exp(-dot(v,v)*k);}
void main(){
 vec3 V=normalize(cameraPosition-p);
 float fresnel=pow(1.-clamp(dot(V,n),0.,1.),2.);
 float age=texture2D(noise,p.xz*vec2(.45,1.3)).r;
 float line=texture2D(noise,p.xz*vec2(.54,18.)+.31*age).r;
 float fibre=texture2D(noise,p.xz*vec2(1.7,44.)+.91*line).r;
 float ripple=.0035*line+.0017*fibre;
 vec3 baked=texture2D(lightMap,vec2(p.x/6.+.5,(.5-p.z)/1.1)).rgb;
 vec4 q=reflectionVP*vec4(p,1.);
 vec2 uv=q.xy/q.w*.5+.5+vec2(.4,1.)*(ripple-.0026);
 vec3 image=texture2D(reflected,uv).rgb*.58;
 vec2 spread=vec2(.001,.002+ripple*1.25);
 image+=.21*(texture2D(reflected,uv+spread).rgb+texture2D(reflected,uv-spread).rgb);
 vec3 wood=vec3(.47,.149,.045)*(.27+line*.41+.24*age+.2*fibre);
 vec2 d=vec2(mod(p.x+.66,1.32)-.66,p.z+.22);
 wood+=vec3(.31,.123,.023)*pool(d,4.)*line;
 vec2 light=vec2(mod(p.x+.056+.748,1.496)-.748,p.z+.23);
 wood+=vec3(.54,.25,.041)*pool(light,23.)*(1.-smoothstep(1.61,1.9,abs(p.x)));
 wood+=vec3(1.,.34,.055)*pool((p.xz-vec2(.623,.364))*vec2(1.85,.94),82.)*(.25+.64*fibre);
 vec3 c=wood*(baked*baked*1.21)+image*(.22+.46*fresnel)*(.32+.68*baked.r);
 if(n.y<.9)c=wood*.48+vec3(.48,.22,.07)*max(0.,n.y);
 gl_FragColor=vec4(c,1.);
}`,wm=`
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
 float radius=mix(.55,compact?4.8:9.,coc)*smoothstep(.0,.85,1.4/focus);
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
 c=pow(max(c,vec3(.0)),vec3(1.13,1.095,1.04))*shadow;
 c+=vec3(.005,.019,.023)*(1.-smoothstep(.0,.34,c.r));
 c-=.8*max(c-.86,vec3(0.))*smoothstep(.86,1.42,c);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 c+=(grain-.5)*.021;
 gl_FragColor=vec4(c,1.);
}`;async function Ju(i,e){let[[t,r,n,o],a,s]=await Promise.all([Tm(),new Qi().loadAsync("assets/bh/counter-light.webp"),new Qi().loadAsync("assets/bh/counter-shadow.webp")]);a.wrapS=vi;let f={panorama:{value:a},compact:{value:!1},noise:{value:e},printMap:{value:bm()},time:{value:0},mirror:{value:!1}};function u(D){return new Je({uniforms:{...f,outside:{value:D}},vertexShader:Zu,fragmentShader:ym})}let g=new Ze(t,u(!0));g.layers.enable(1),g.layers.enable(2);let S=new Pi,m=new Pi,v=new st(1,1),E=new st(1,1,{depthTexture:new Ut(1,1,jt)});E.texture.generateMipmaps=!0,E.texture.minFilter=qt;let w=Array.from({length:5},()=>new N),c=new St;c.layers.set(1);let l=new Ge,h=new N,T=u(!1),x=new Ze(o,T);x.layers.enable(1);let A=new Ze(r,new Je({uniforms:{noise:{value:e},reflected:{value:v.texture},lightMap:{value:s},reflectionVP:{value:l}},vertexShader:Zu,fragmentShader:Am}));S.add(x,new Ze(n,T),A);let b=new Kt(new yt(1.11,1),new Je({uniforms:{time:f.time,noise:f.noise},transparent:!0,blending:Xt,depthWrite:!1,vertexShader:`
      varying vec2 uv0;
      varying float seed;
      void main(){
        seed=instanceMatrix[3].x;
        uv0=uv;
        vec4 mv=viewMatrix*instanceMatrix[3];
        mv.xy+=position.xy;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec2 uv0;
      varying float seed;
      uniform sampler2D noise;
      uniform float time;
      void main(){
        float fall=1.-uv0.y;
        float offset=(uv0.x-.5)/(.12+.37*fall);
        float beam=exp(-offset*offset*2.7)*smoothstep(.0,.11,fall)*(1.-smoothstep(.17,1.,fall));
        float mist=texture2D(noise,vec2(.27,.44)*uv0+vec2(seed+time*.43,-time*.86)).r;
        gl_FragColor=vec4(1.,.51,.19,beam*(.051+.143*mist));
      }`}),5);for(let D=0;D<5;D++)b.setMatrixAt(D,new Ge().makeTranslation((D-2)*1.32,1.28+.095*(D%2),-.43));S.add(b);let d={lamps:{value:w},plate:{value:E.texture},zBuffer:{value:E.depthTexture},focus:{value:3},near:{value:.06},far:{value:68},pixel:{value:new Se},compact:{value:!1}},M=new Ze(new yt(2,2),new Je({uniforms:d,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:wm}));return M.frustumCulled=!1,m.add(M),{vending:g,warm(D){return Promise.all([i.compileAsync(S,D),i.compileAsync(m,D)])},resize(D,C,U){let O=U?.29:.42;v.setSize(Math.ceil(D*O),Math.ceil(C*O)),E.setSize(D,C),d.compact.value=f.compact.value=U,d.pixel.value.set(1/D,1/C)},paint(D,C,U){f.time.value=C,b.visible=!f.compact.value,d.focus.value=U,d.near.value=D.near,d.far.value=D.far,D.updateMatrixWorld();for(let O=0;O<w.length;O++){let F=w[O].set((O-2)*1.32,2.11+O%2*.095,-.43),P=F.distanceTo(D.position);F.project(D),F.z>1?F.set(-4,-4,30):F.set(F.x*.5+.5,F.y*.5+.5,2.3*P/D.projectionMatrix.elements[5])}c.position.copy(D.position),c.position.y=2.06-D.position.y,D.getWorldDirection(h),h.y*=-1,c.lookAt(h.add(c.position)),c.projectionMatrix.copy(D.projectionMatrix),c.updateMatrixWorld(),l.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),f.mirror.value=!0,i.setRenderTarget(v),i.render(S,c),f.mirror.value=!1,i.setRenderTarget(E),i.render(S,D),i.setRenderTarget(null),i.render(m,D)}}}function Rm(){let i=document.createElement("canvas");i.height=i.width=512;let e=i.getContext("2d");e.translate(256,256);for(let[t,r]of[[225,5],[208,2]])e.beginPath(),e.arc(0,0,t,0,Math.PI*2),e.strokeStyle="#fff3d4",e.lineWidth=r,e.stroke();return e.scale(4.63,4.63),e.translate(-32,-29),e.fillStyle="#fff3d4",e.fill(new Path2D("M0 5 32 9 64 5 58 15 32 18 6 15ZM7 23H18L19 17 28 18 27 23H37L36 18 45 17 46 23H57L54 31H47L51 54H41L37 31H27L23 54H13L17 31H10Z"),"evenodd"),e.beginPath(),e.arc(32,41,5,0,Math.PI*2),e.fillStyle="#ff352e",e.fill(),new mi(i)}function $u(i,e){let t=new Pi,r={mark:{value:Rm()},grain:{value:e},ratio:{value:1},t:{value:0}},n=new Je({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:`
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
      float phase=u*19.+lift*.86+side*.16+wind*.44+open*arc*2.;
      float wave=sin(phase)+.36*sin(phase*1.97+1.55);
      float depth=1.+.013*wave+.19*open*arc-.18*open;
      float seam=side*(open*(1.67+.36*arc+wind*.08)-.003);
      float x=side*u*1.45+seam+2.72*(1.-slide)+.054*wind*open;
      float y=(uv.y-.5)*2.65+(.008+.042*open)*wave*lift+.039*wind*open+.15*(1.-slide);
      gl_Position=vec4(x,y,0.,depth);
      cloth=vec2(side*u*1.45*ratio,(uv.y-.5)*2.65);
      fold=wave;facing=cos(phase)+.71*cos(phase*1.97+1.55);
      innerEdge=u*ratio;
    }
  `,fragmentShader:`
    uniform sampler2D mark,grain;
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
      float stitch=(1.-smoothstep(.0008,.0028,abs(innerEdge-.016)));
      vec3 c=mix(base,crest.rgb,crest.a*.91)*(light+.31*(thread-.25))+.055*stitch;
      c*=max(.25,.98-.31*dot(uv*.61,uv*.61));
      c+=vec3(.7,.117,.045)*exp(-innerEdge*14.)*(.22+smoothstep(.935,1.12,t));
      c+=vec3(.31,.065,.028)*pow(max(0.,-.7*facing),3.)*max(0.,.39-cloth.y*.28);
      c+=vec3(.16,.42,.49)*pow(max(0.,.64*facing),4.)*.26;
      gl_FragColor=vec4(c+(fleck-.5)*.043,1.);
    }
  `}),o=new yt(1,1,58,18);n.side=Ot;let a=new Kt(o,n,2);return a.frustumCulled=!1,t.add(a),{warm(s){return i.compileAsync(t,s)},paint(s,f,u=!1){f<=.846||(r.t.value=f,r.ratio.value=s.aspect,i.autoClear=u,i.render(t,s),i.autoClear=!0)}}}var Qu=Wu+`
vec3 mist(vec3 c,vec3 p){
 float d=distance(cameraPosition,p);
 float f=smoothstep(3.,34.,d);
 float sky=1.-smoothstep(1.7,9.,p.y);
 float glow=exp(-.027*dot(p.xy-vec2(-1.,1.),p.xy-vec2(-1.,1.)));
 vec3 air=vec3(.001,.004,.008)+vec3(.003,.051,.069)*sky+vec3(.002,.047,.061)*glow;
 return mix(c,air,min(.9998,f*1.04));
}
`;function ju(i,e,t,r,n){return new Je({uniforms:{...n,noise:{value:r},shops:{value:i},signs:{value:e},grain:{value:t}},vertexColors:!0,vertexShader:`
    uniform float travel;
    attribute float kind;
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    void main(){
      vPos=position;vNormal=normal;vTint=color;style=kind;vUV=uv;
      if(kind>3.5) vPos.xz+=vec2(.022,.037)*sin(vPos.z*5.+travel*19.+vPos.y)*smoothstep(.41,1.43,vPos.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`,fragmentShader:Qu+`
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    uniform sampler2D shops,signs,grain,noise;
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
      if(style>3.5){
        float leaf=texture2D(noise,p.yz*2.).r;
        c=vTint*(.048+.34*shade+.15*lamp)*(.31+leaf)+vec3(.018,.034,.028)*rim*leaf;
      }else if(style>2.5)c=vTint*2.1;
      else if(style>1.5){
        float pulse=.95+.05*sin(17.*travel+p.z);
        vec2 edge=min(vUV,1.-vUV);
        c=texture2D(signs,vUV).rgb*(1.46*pulse+.12*shade);
        c*=.77+.23*smoothstep(.01,.12,edge.y);
      }else if(style>.5){
        float top=fract(vUV.y*2.);
        float inset=smoothstep(.0,.13,min(top,1.-top));
        vec3 shop=texture2D(shops,vUV).rgb;
        c=shop*vec3(1.,.68,.54)*(.52+1.12*smoothstep(.15,1.24,p.y))*(.48+.38*inset+.14*shade);
        c+=vec3(.002,.047,.061)*frost*rim;
        c+=vec3(.38,.048,.014)*bounce*(.11+.95*rim);
      }else{
        vec2 st=vec2(p.x+p.z,p.y+.13*p.x);
        float wood=step(vTint.b*1.41,vTint.r);
        vec2 grainUV=mix(st,st.yx,step(.6,abs(n.y)));
        float age=texture2D(noise,st*.92).r;
        float fibre=texture2D(noise,grainUV*vec2(4.3,.24)+age*.139).r;
        float rough=texture2D(grain,st*vec2(.72,.19)).r;
        vec3 l=normalize(vec3(-sign(p.x)*.83,1.,.51));
        float highlight=pow(max(0.,dot(n,normalize(l+v))),mix(46.,18.,wood));
        float ao=.21+.79*smoothstep(.03,1.3,p.y);
        vec3 light=vec3(.071,.107,.144)+vec3(.11,.52,.67)*max(0.,dot(l,n))*(.32+frost);
        light+=vec3(1.,.096,.037)*(.11+lamp)*max(0.,dot(n,normalize(vec3(-sign(p.x)*.7,-.53,1.))));
        float patina=mix(.22+rough*2.,.13+1.23*fibre+.44*age,wood);
        c=vTint*light*patina*ao*(.42+.58*shade);
        c+=highlight*vec3(.12,.43,.58)*rough*(.23+.77*shade);
        c+=vec3(.55,.06,.02)*pow(max(0.,dot(n,normalize(v+vec3(-.2,.24,-.6)))),16.)*rough*lamp;
        c+=vec3(.058,.136,.152)*rim*(.36+.6*age)*(.3+.7*shade);
        c+=vec3(.93,.18,.045)*bounce*(.29*vTint+.038*rough);
      }
      gl_FragColor=vec4(mist(c,p),1.);
      #include <colorspace_fragment>
    }`})}function eh(i,e){let t=new ui,r=new va(1.69,3.54,24,1,!1);for(let[n,o]of i){let a=new Je({transparent:!0,blending:Xt,side:ot,depthWrite:!1,uniforms:{source:{value:new N(n,3.58,o)},grain:{value:e},compact:{value:!1}},vertexShader:`
     varying vec3 endPoint;
     void main(){vec4 world=modelMatrix*vec4(position,1.);endPoint=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,fragmentShader:`
    uniform vec3 source;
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
      float sum=0.;
      float jitter=.38+.24*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float stepLen=(d-start)/(compact?5.:9.);
      for(int i=0;i<9;i++){
       if(compact&&i>=5)break;
       vec3 p=dir*(d-(float(i)+jitter)*stepLen)-delta;
       float h=-p.y;
       float cone=1.-smoothstep(.02,1.,dot(p.xz,p.xz)/max(.0001,h*h*.224));
       float beam=step(.0,h)*smoothstep(0.,.26,h)*cone/(.24+h*h*.45);
       sum+=beam;
      }
      float core=length(cross(delta,dir));
      float bloom=.033/(.07+core*core);
      float density=.62+texture2D(grain,endPoint.xy*.08+endPoint.zy*.17).r;
      float scatter=(sum*stepLen*.29+bloom)*density*smoothstep(.01,.29,3.58-endPoint.y)*(.24+.76*smoothstep(.0,1.85,d));
      gl_FragColor=vec4(vec3(.34,.87,1.)*scatter,1.);
    }`}),s=new Ze(r,a);s.position.set(n,1.81,o),t.add(s)}return t}function th(i,e,t,r,n,o,a){let s=new St,f=$u(e,t),u,g;s.layers.set(1),i.traverse(c=>c.layers.enable(1));let S=new st(1,1,{depthBuffer:!0,generateMipmaps:!1}),m=new Ge,v={pavement:{value:t},image:{value:S.texture},mirrorVP:{value:m},...o.uniforms,noise:{value:a},compact:{value:!1}},E=new Je({uniforms:v,vertexShader:`
    varying vec3 ground;
    varying vec4 projected;
    uniform mat4 mirrorVP;
    void main(){
     vec4 w=modelMatrix*vec4(position,1.);
     ground=w.xyz;projected=mirrorVP*w;
     gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:Qu+`
   varying vec3 ground;
   varying vec4 projected;
   uniform sampler2D pavement,image,noise;
   uniform bool compact;
   void main(){
     vec2 st=ground.xz*.52;
     float height=texture2D(pavement,st).r;
     vec2 slope=vec2(texture2D(pavement,st+vec2(.002,0.)).r,texture2D(pavement,st+vec2(0.,.002)).r)-height;
     float pool=smoothstep(.22,.62,texture2D(noise,st*.23+.46).r*height*2.8);
     float water=texture2D(pavement,st*vec2(.53,2.4)+travel*.048).r;
     vec2 grid=ground.xz*1.7;
     vec2 cell=floor(grid);
     float phase=fract(dot(cell,vec2(.235,.797))+travel*7.);
     vec2 ripple=fract(grid)-.5+.09*sin(cell.yx*6.71+cell);
     float attenuation=1.-smoothstep(4.,12.,distance(cameraPosition,ground));
     float r=length(ripple);
     float wave=attenuation*sin(89.*(r-phase*.39))*(1.-phase)*(1.-smoothstep(.02,.09,abs(r-phase*.42)));
     vec2 bend=(slope+wave*ripple*.61)*vec2(.038,.164)*(1.-.7*pool);
     bend.y+=(water-.31)*.049;
     vec2 uv=projected.xy/projected.w*.5+.5+bend;
     vec2 offset=vec2(.001,.008+abs(water-.27)*.036);
     vec3 reflectance=texture2D(image,uv).rgb*.5;
     reflectance+=(texture2D(image,uv+offset).rgb+texture2D(image,uv-offset).rgb)*.25;
     if(!compact){
       reflectance=mix(reflectance,(texture2D(image,uv+offset*2.6).rgb+texture2D(image,uv-offset*2.6).rgb)*.5,.23);
     }
     float grazing=1.-normalize(cameraPosition-ground).y;
     float wet=(.14+grazing*.32+pool*.42)*smoothstep(.046,.27,height);
     float edge=1.-smoothstep(1.87,2.34,abs(ground.x));
     vec3 c=vec3(.022,.035,.045)*height*height+reflectance*wet;
     float sheen=pow(max(0.,1.-abs(ground.x-.45*sin(ground.z))*.42),4.);
     c+=vec3(.012,.17,.19)*sheen*height*height;
     float lamps=sin(.433*(ground.z-2.3)+1.57);
     float spot=pow(max(0.,lamps*lamps),5.)/(1.+3.*pow(abs(ground.x-lamps*1.24),2.));
     c+=vec3(.018,.19,.24)*spot*height*height;
     float shade=visibility(ground);
     vec2 foot=(ground.xz-lampCentre().xz-vec2(.39,-.61))*vec2(1.38,1.06);
     float silhouette=1.-smoothstep(.47,1.19,length(foot));
     // Keep the near-grazing reflection in shade. Only darken the direct light.
     c*=.59+.41*shade;
     c+=vec3(.018,.056,.073)*shade*height*(.18+edge);
     c+=vec3(.085,.012,.003)*exp(-dot(foot,foot)*.29)*height;
     c*=1.-.49*silhouette;
     c*=.14+.86*edge;
     gl_FragColor=vec4(mist(c,ground),1.);
     #include <colorspace_fragment>
   }`}),w=new Ze(new yt(6.6,49),E);return w.rotation.x=-Math.PI*.5,w.position.z=-10,i.add(w),{warm:f.warm,async prepareBar(c){let l=await Ju(e,a);await l.warm(c.clone()),g&&l.resize(...g),i.add(l.vending),o.invalidate(),u=l},resize(c,l,h){g=[c,l,h],u?.resize(...g);let T=h?.29:.43;S.setSize(Math.max(96,Math.round(c*T)),Math.max(128,Math.round(l*T))),v.compact.value=h;for(let x of n.children)x.material.uniforms.compact.value=h},paint(c,l,h){if(l>=.956)return u&&u.paint(c,l,h),(l<=1.17||!u)&&f.paint(c,l,!u),!!u;o.bake(v.compact.value),v.travel.value=l,s.position.copy(c.position),s.position.y*=-1,s.rotation.set(-c.rotation.x,c.rotation.y,-c.rotation.z,c.rotation.order),s.projectionMatrix.copy(c.projectionMatrix),s.updateMatrixWorld(),m.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),w.visible=r.visible=n.visible=!1,e.setRenderTarget(S),e.render(i,s),e.setRenderTarget(null),w.visible=r.visible=n.visible=!0,e.render(i,c),f.paint(c,l)}}}function ih(i){let e=[],t=[],r=[],n=[],o=[],a=[];function s(S,m,v,E,w,c=0,l=[0,0,1,1]){let h=e.length/3,[T,x,A,b]=l,d=new N(...S),M=new N(...m).sub(d).cross(new N(...E).sub(d)).normalize();e.push(...S,...m,...v,...E);let D=new Re(w);for(let C=0;C<4;C++)r.push(D.r,D.g,D.b),o.push(c),n.push(M.x,M.y,M.z);t.push(T,x,A,x,A,b,T,b),a.push(h,h+1,h+2,h,h+2,h+3)}function f(S,m,v,E,w,c,l,h=0){let T=S-E*.5,x=T+E,A=m-w*.5,b=A+w,d=v+c*.5,M=d-c;s([T,A,d],[x,A,d],[x,b,d],[T,b,d],l,h),s([x,A,M],[T,A,M],[T,b,M],[x,b,M],l,h),s([T,A,M],[T,A,d],[T,b,d],[T,b,M],l,h),s([x,A,d],[x,A,M],[x,b,M],[x,b,d],l,h),s([T,b,d],[x,b,d],[x,b,M],[T,b,M],l,h),s([T,A,M],[x,A,M],[x,A,d],[T,A,d],l,h)}function u(S,m,v,E,w=6,c=0){let l=new N(...S),h=new N(...m),T=h.clone().sub(l).normalize(),x=new N(Math.abs(T.y)>.9?1:0,Math.abs(T.y)>.9?0:1,0).cross(T).normalize().multiplyScalar(v),A=T.clone().cross(x),b=(d,M)=>d.clone().addScaledVector(x,Math.cos(2*Math.PI*M/w)).addScaledVector(A,Math.sin(2*Math.PI*M/w)).toArray();for(let d=0;d<w;d++)s(b(l,d),b(l,d+1),b(h,d+1),b(h,d),E,c)}function g(){let S=new it;for(let[m,v,E]of[["position",e,3],["normal",n,3],["color",r,3],["kind",o,1],["uv",t,2]])S.setAttribute(m,new Ke(v,E));return S.setIndex(a),S.computeBoundingSphere(),new Ze(S,i)}return{box:f,rod:u,face:s,finish:g}}function Cm(){let i=document.createElement("canvas");i.width=1024,i.height=512;let e=i.getContext("2d");e.textAlign="center",e.textBaseline="middle",["\u5C45\u9152\u5C4B","\u3089\u30FC\u3081\u3093","\u713C\u9CE5","\u9152","\u98DF\u5802","\u55AB\u8336","\u6A2A\u4E01","\u4E32\u713C"].forEach((n,o)=>{let a=o*128,s=["#ff2b29","#ffdeb0","#101013","#ffe8cb","#0d2028","#e6511e","#062534","#fb3620"][o],f=["#ffecd3","#1c1112","#ff4040","#ea172c","#67ffff","#fff2bc","#ff7157","#220d08"][o];e.fillStyle=s,e.fillRect(a,0,128,512),e.fillStyle=f,e.strokeStyle=f,e.lineWidth=2,e.strokeRect(a+8,12,112,488),e.font="bold 91px 'Yu Mincho','Hiragino Mincho ProN',serif";let u=Math.min(138,435/n.length);[...n].forEach((g,S)=>e.fillText(g,a+64,261+(S-(n.length-1)/2)*u));for(let g of[34,478])e.fillRect(a+47,g,34,4)});let r=new mi(i);return r.colorSpace=_t,r.anisotropy=2,r}function Pm(i,e){let t=ih(e),r=ih(e),{box:n,face:o,rod:a}=t,s=[],f=6041635,u=4149588,g=2503478,S=16750416,m=4848381,v=(l,h,T,x)=>{let A=l;for(let b=1;b<=10;b++){let d=b*.1,M=l.map((D,C)=>D+(h[C]-D)*d-(C===1?4*T*d*(1-d):0));r.rod(A,M,x,1380629,4),A=M}};for(let l of[-1,1]){let h=l;n(h*2.7,.07,-10,.85,.14,46,5656914),n(h*2.235,.009,-10,.095,.018,46,1251356),n(h*2.16,.007,-10,.035,.01,46,10982522);for(let T=0;T<72;T++)if(r.box(h*2.7,.146,10-T*.6,.84,.013,.585,6575185),T%3===0)for(let x=0;x<8;x++)r.box(h*2.23,.023,10-T*.6-x*.065,.095,.01,.025,u);for(let T=0;T<11;T++){let x=8-T*3.85+(h>0?.68:0),A=h*(2.88+.09*Math.sin(T*37)),b=(h>0?[2,3,0,1,3,2,1,0,3,1,0]:[3,0,1,3,2,1,0,2,3,1,0])[T],d=6.2+Math.cos(T*25.8+h)*.7;n(A+h*.84,d/2,x,1.66,d,3.83,T%2?4404010:2634552),n(A-h*.03,.25,x,.15,.25,3.8,2431513);let M=x-h*1.82,D=x+h*1.82,C=A-h*.018,U=b%2*.5,O=b<2?.5:0;o([C,.31,M],[C,.31,D],[C,2.77,D],[C,2.77,M],16777215,1,[U+.009,O+.012,U+.49,O+.49]);for(let F of[-1,1])n(A-h*.07,1.66,x+F*1.84,.22,3.3,.14,f),n(A-h*.12,1.5,x+F*1.71,.085,2.72,.05,u);for(let F of[.34,2.74,3.17,d-.18])n(A-h*.12,F,x,.26,.12,3.84,f);if(b!==3){n(A-h*.11,1.01,x,.29,.085,3.52,f),n(A-h*.09,2.41,x,.13,.06,3.56,2692886);for(let F of[-1,0,1])n(A-h*.072,1.7,x+F*1.14,.085,2.06,.049,2299415);if(T<7)for(let F=0;F<18;F++){let P=x-1.6+.183*F;r.box(A-h*.145,.66,P,.085,.6,.07,3742227),b===1&&(F<3||F>14)&&r.box(A-h*.16,1.67,P,.11,1.34,.04,2626061)}}for(let F=0;F<3;F++)n(A-h*(.18+F*.242),3.12-.104*F,x,.32,.115,3.85,g);if(a([A-h*.8,2.86,x-1.92],[A-h*.8,2.86,x+1.92],.056,u),T<8){for(let F=0;F<21;F++)r.rod([A,3.25,x-1.84+F*.183],[A-h*.83,2.9,x-1.84+F*.183],.042,3491145,5);for(let F of[-1,1])r.rod([A-h*.1,2.33,x+1.63*F],[A-h*.63,2.93,x+1.63*F],.048,f,5)}n(A-h*.35,2.79,x,.065,.044,2.96,T%4===0?m:S,3),n(A-h*.028,4.35,x,.05,1.64,2.9,857372);for(let F=0;F<5;F++)n(A-h*.062,4.31,x-1.15+.57*F,.051,1.26,.5,(T+F*2+h)%7===0?16422492:1521220,(T+F*2+h)%7===0?3:0);for(let F=0;F<3;F++)n(A-h*.17,3.65+.19*F,x,.1,.041,3.3,u);if(a([A-h*.21,.19,x-1.53],[A-h*.21,d,x-1.53],.069,u),T<8){let F=h===1&&T===3?2.44:h*(1.85+.22*Math.sin(7*T)),P=h===1&&T===3||h===-1&&T===1?3.72:2.99+.47*Math.sin(12*T+h),K=x-1.12,q=(T*3+(h===1?3:0))%8;s.push([F,P,K+.19,2.1,3.4,[16728354,16759648,16721176,16745760,1110015,16733713,16728864,16724232][q]]),n(F,P,K,.54,1.82,.19,g),o([F-.244,P-.868,K+.097],[F+.244,P-.868,K+.097],[F+.244,P+.868,K+.097],[F-.244,P+.868,K+.097],16777215,2,[(q+.025)/8,.01,(q+.975)/8,.99]);for(let B of[-.61,.61])n(h*2.36,P+B,K,1.1,.05,.06,u);if(T%2===0){r.box(A-h*.32,3.76,x+.67,.54,.72,1.12,11183257),r.box(A-h*.6,3.76,x+.6,.025,.56,.81,g);for(let B=0;B<9;B++)r.box(A-h*.62,3.518+B*.06,x+.61,.03,.021,.84,9798775)}if(r.box(A-h*.23,1.58,x+1.53,.24,.41,.32,7499873),(T+h)%3===0)for(let B=0;B<(h>0?2:3);B++){let j=.32+B*.352,V=h*2.29;r.box(V,j,x+.91,.52,.33,.68,5775384);for(let Q of[-.34,.34]){for(let ee=0;ee<5;ee++)r.box(V-.22+ee*.109,j,x+.91+Q,.032,.31,.032,11025446);for(let ee of[-.15,.011,.15])r.box(V,j+ee,x+.91+Q,.56,.044,.035,11547167)}}else if(T%2===0){let B=h*2.28,j=x-.324,V=(T+3+h)%8;n(B,.6,j-.18,.34,.89,.34,f),o([B-.135,.25,j],[B+.135,.25,j],[B+.135,.94,j],[B-.135,.94,j],16777215,2,[(V+.02)/8,.01,(V+.98)/8,.99]),T!==2&&s.push([B,.57,j+.05,1.3,1.38,16736530])}if(T>0&&(T+h)%3!==0&&(T+h)%4!==2){let B=h*2.38,j=x+(T%2===0?-1.31:1.18);r.rod([B,.145,j],[B,.463,j],.16,7684136,9),r.rod([B,.409,j],[B,.45,j],.178,10575928,9);for(let V=0;V<10;V++){let Q=[B+.27*Math.cos(4*V),.94+.41*Math.sin(23*V),j+.38*Math.sin(4*V)];r.rod([B,.38,j],Q,.012,3693351,3);for(let ee=1;ee<=5;ee++){let Ee=17*ee+4*V,Pe=Q[0],X=Q[1]-.064*ee,le=Q[2],ge=.226*Math.cos(Ee),re=.21*Math.sin(Ee),te=[Pe,X,le],xe=[Pe+ge,X-.115-.043*Math.cos(V),le+re],He=[Pe+ge*.5-re*.084,X+.012*Math.sin(V+ee),le+re*.5+ge*.084],Me=[Pe+ge*.5+re*.084,X+.012*Math.sin(V+ee),le+re*.5-ge*.084];r.face(te,He,xe,Me,6526532,4),r.face(te,Me,xe,He,5075254,4)}}}}}for(let T=0;T<5;T++){let x=5.7-T*7.7+h*1.1;a([h*2.04,0,x],[h*2.04,7.36,x],.086,u,9);for(let A of[3.91,5.25,6.8])n(h*2.04,A,x,1.24,.061,.084,u);n(h*1.77,4.61,x,.35,.74,.38,6451833);for(let A=0;A<4;A++){let b=h*(1.59+A*.26),d=4.05+A*.72;v([b,d,x],[b,d,x-7.7],.4+A%2*.34,.016),h>0&&v([b,d,x],[-b,d-.2,x-2.2-A*.28],.47+.12*A,.012)}}}for(let l=0;l<7;l++){let h=(l%7-3)*3.1+Math.sin(l)*.8;n(h,9,-33,3,18,2,1256760)}for(let l of[-1,1])a([l*1.93,0,-18.95],[l*1.93,4.76,-18.95],.14,8660760,9),n(l*1.93,.44,-18.95,.38,.88,.38,u),r.rod([l*1.93,2.77,-18.95],[l*1.15,3.54,-18.95],.066,f);n(0,3.62,-18.95,4.48,.18,.28,9511192),n(0,4.2,-18.95,4.68,.37,.31,8987931),n(0,4.44,-18.95,4.8,.14,.49,1385777);for(let l of[-18.8,-24.4]){v([-2.36,3.76,l],[2.36,3.76,l],.41,.016);for(let h=-5;h<=5;h++){let T=h*.397,x=3.12+.41*(T/2.36)**2;a([T,x-.151,l],[T,x+.16,l],.115,h%2?16724747:16751448,8,3),r.box(T,x+.18,l,.12,.098,.12,u),r.box(T,x-.162,l,.12,.034,.12,u),s.push([T,x,l+.13,.93,1.15,h%2?16264717:16746821])}}for(let[l,h]of rh)s.push([l,3.58,h+.16,2.9,1.77,6678015]),n(l,3.69,h,.7,.14,.29,u),n(l,3.595,h,.55,.06,.24,12517375,3),a([l,3.73,h],[Math.sign(l)*2.85,4.03,h],.042,u);a([1.33,4.24,-5],[2.93,4.24,-5],.049,u);let E=new Kt(new yt(1,1),new Je({transparent:!0,blending:Xt,depthWrite:!1,vertexShader:"varying vec3 tint; varying vec2 coord; void main(){coord=uv*2.-1.;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 tint;varying vec2 coord;void main(){float v=dot(coord,coord);float intensity=.42*exp(-6.*v)+.15*exp(-24.*v);gl_FragColor=vec4(tint,intensity);}"}),s.length);s.forEach(([l,h,T,x,A,b],d)=>{E.setMatrixAt(d,new Ge().makeScale(x,A,1).setPosition(l,h,T)),E.setColorAt(d,new Re(b))}),i.add(E);let w=r.finish(),c=t.finish();return c.layers.enable(2),w.layers.enable(2),i.add(c,w),w}var rh=[[1.24,2.3],[-1.28,-7.3],[1.24,-14],[-1.22,-21.4]];async function nh(i,e){let t=new Qi,[r,n]=await Promise.all(["shop-atlas","stone"].map(S=>t.loadAsync("assets/bh/"+S+".webp")));r.colorSpace=_t,r.anisotropy=4,n.wrapS=n.wrapT=vi,e.initTexture(r),e.initTexture(n),await new Promise(S=>setTimeout(S,0));let o=ku(i,e),a=Xu(),s=ju(r,Cm(),n,a,o.uniforms),f=Pm(i,s),u=eh(rh,n);i.add(u),i.background=new Re(199958);let g=th(i,e,n,f,u,o,a);return i.add(qu(a,o.uniforms.travel)),g}function oh(i){let e=document.createElement("canvas");e.width=i?innerWidth<=720?1536:2048:512,e.height=e.width*5/8;let t=e.getContext("2d");t.scale(e.width/1536,e.height/960);let r=t.createLinearGradient(0,0,0,960);["#420607","#bd0b0c","#ff3817","#ff5023","#fc2013","#ac0807","#360008"].forEach((g,S)=>r.addColorStop(S/6,g)),t.fillStyle=r,t.fillRect(0,0,1536,960);let n=t.createRadialGradient(794,440,0,790,443,412);if(n.addColorStop(0,"#ffbe59ac"),n.addColorStop(1,"#ff280000"),t.fillStyle=n,t.fillRect(0,0,1536,960),t.fillStyle="#230907",t.textAlign="center",t.textBaseline="middle",i){t.font="900 146px 'Yu Mincho', 'Hiragino Mincho ProN', serif",[..."\u55B6\u696D\u4E2D"].forEach((g,S)=>{t.lineWidth=3,t.strokeStyle="#250905",t.fillText(g,768,302+S*176),t.strokeText(g,768,302+S*176)}),t.font="bold 34px Space,sans-serif",t.fillText("OPEN  HOURS",768,795),t.beginPath(),t.arc(768,148,42,0,Math.PI*2),t.stroke(),t.fillRect(738,126,60,8),t.fillRect(742,145,52,6);for(let g of[-1,1])t.save(),t.translate(768+g*15,132),t.rotate(-g*.12),t.fillRect(-4,0,8,39),t.restore();t.beginPath(),t.arc(768,161,5,0,Math.PI*2),t.fill()}else for(let g=0;g<1536;g+=128)t.fillStyle="#75181360",t.fillRect(g,0,4,960);for(let g=0;g<960;g+=24)t.fillStyle="#3101087f",t.fillRect(0,g,1536,3),t.fillStyle="#ffcc8466",t.fillRect(0,g+3,1536,1.8),t.fillStyle="#40000026",t.fillRect(0,g+18,1536,6);let o=147,a=document.createElement("canvas");a.width=a.height=192;let s=a.getContext("2d"),f=s.createImageData(192,192);for(let g=0;g<f.data.length;g+=4)o=Math.imul(o,1664525)+1013904223>>>0,f.data[g]=f.data[g+1]=f.data[g+2]=o>>>24,f.data[g+3]=255;s.putImageData(f,0,0),t.setTransform(1,0,0,1,0,0),t.globalAlpha=.27,t.globalCompositeOperation="soft-light",t.fillStyle=t.createPattern(a,"repeat"),t.fillRect(0,0,e.width,e.height);let u=new mi(e);return u.colorSpace=_t,u.anisotropy=4,i?new Je({uniforms:{paper:{value:u}},vertexShader:`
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
      float rib=sin(251.3274*st.y);
      float lip=smoothstep(.0,.109,min(st.y,1.-st.y));
      float backlight=.67+.69*side*side+.061*rib;
      vec3 c=wash*vec3(1.,.79,.65)*backlight*(.26+.74*lip);
      c+=vec3(.074,.36,.44)*rim*max(.0,-n.x)*(.55+.16*rib);
      c+=vec3(.86,.21,.068)*rim*max(.0,n.x);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}):new bi({map:u})}function Lm(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,3,64,64,64);t.addColorStop(0,"#ff5028"),t.addColorStop(.4,"#fe161967"),t.addColorStop(1,"#ed0b0200"),e.fillStyle=t,e.fillRect(0,0,128,128);let r=new mi(i);return r.colorSpace=_t,new pr({map:r,blending:Xt,opacity:.66,depthWrite:!1})}function ah(i){let e=i?120:9,t=[];for(let r=0;r<=e;r++){let n=r/e,o=.356+.235*Math.pow(Math.sin(Math.PI*n),.52)+.0045*Math.cos(n*80*Math.PI);t.push(new Se(o,1.68*(n-.5)))}return new en(t,i?40:14,-Math.PI)}function Dm(){return new en([[0,-.98],[.085,-.98],[.085,-.949],[.32,-.949],[.332,-.93],[.332,-.9],[.374,-.891],[.38,-.846],[.36,-.833],[.32,-.833],[.32,.834],[.37,.834],[.38,.857],[.38,.9],[.337,.914],[.337,.98],[.32,.99],[.023,.99],[.023,1.04],[.013,1.05],[.013,2.45]].map(([i,e])=>new Se(i,e)),18)}async function Ww(i){let e=i.querySelector(".paper-lights"),t=e.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"low-power"});if(!t)return;let r=new co({canvas:e,context:t,alpha:!0,antialias:!1}),n=new Pi,o=new St(42,1,.06,68),a=new tn({color:3282451,roughness:.27,metalness:.4}),s=new on(7471103,4),f=new on(16752472,4.2);s.position.set(-4,3,-2),f.position.set(3,5,3),n.add(s,f,new no(16762790,.5)),n.fog=new Wn(530974,.054);let u=await nh(n,r);await new Promise(re=>setTimeout(re,0));let g=ah(!0),S=ah(!1),m=oh(!0),v=oh(!1),E=Lm(),w=Dm(),c=new ui,l=new Qn(E);l.scale.set(3.35,3.8,1),l.position.z=-.12,c.add(new Ze(g,m),new Ze(w,a),l);let h=new Ze(S,m);h.layers.set(1),c.add(h),n.add(c);let T=new tn({color:11494192,metalness:.63,roughness:.36}),x=new xa(.343,.008,8,56);for(let re of[-.905,.912]){let te=new Ze(x,T);te.rotation.x=Math.PI/2,te.position.y=re,c.add(te)}let A=22,b=new Kt(S,v,A),d=new en([[0,-.96],[.34,-.96],[.37,-.81],[.37,.81],[.35,.96],[.019,.96],[.019,2.54]].map(([re,te])=>new Se(re,te)),10),M=new Kt(d,new bi({color:2297614}),A),D=new Kt(new yt(1,1),new bi({map:E.map,blending:Xt,depthWrite:!1,transparent:!0,opacity:.76}),A),C=new pt;function U(re){let te=0;for(let xe=0;xe<12;xe++)for(let He of[-1,1]){if(He===1&&(xe===4||xe===5))continue;let Me=8-xe*2.7+He*.44;C.position.set(He*1.98,2.31+.12*Math.cos(xe),Me);let ke=.35+.095*Math.sin(xe*9.3+He);C.scale.setScalar(ke),C.rotation.z=.112*Math.sin(13*re+Me*.51+He)+.024*Math.sin(28*re+xe),C.position.x+=2.54*ke*Math.sin(C.rotation.z),C.position.y+=2.54*ke*(1-Math.cos(C.rotation.z)),C.updateMatrix(),b.setMatrixAt(te,C.matrix),M.setMatrixAt(te,C.matrix),C.scale.multiplyScalar(4.4),C.position.z+=.08,C.updateMatrix(),D.setMatrixAt(te,C.matrix),te++}for(let xe of[b,M,D])xe.instanceMatrix.needsUpdate=!0}U(0),b.layers.enable(1),n.add(b,M,D);let O=new it,F=[];for(let re=1;re<=740;re++){let te=2.16*Math.sin(re*717),xe=5*(re*.4139%1),He=8-24*(re*.618%1);F.push(te,xe,He,te,xe,He)}O.setAttribute("position",new Ke(F,3));let P=new ro(O,new Je({transparent:!0,depthWrite:!1,blending:Xt,uniforms:{travel:{value:0}},vertexShader:`
       varying float alpha;
       uniform float travel;
       void main(){
         float tail=mod(float(gl_VertexID),2.);
         vec3 p=position;
         float seed=fract(position.z*14.);
         p.y=mod(p.y-travel*(7.+seed*4.),5.)-tail*(.052+seed*.095);
         p.x+=.125*sin(5.*travel+seed*3.)+.014*tail;
         vec4 mv=viewMatrix*vec4(p,1.);
         float bright=.28+.64*pow(max(0.,cos(p.z*.86+.15)),5.);
         alpha=bright*smoothstep(.48,2.4,-mv.z)*(1.-smoothstep(3.,16.,-mv.z))*(.41-.34*tail);
         gl_Position=projectionMatrix*mv;
       }`,fragmentShader:`
        varying float alpha;
        void main(){gl_FragColor=vec4(.71,.91,1.,alpha);}
       `}));n.add(P);let K,q,B=0,j=-1,V=!0,Q=re=>(re=Math.min(1,Math.max(0,re)),re*re*(3-2*re)),ee=0,Ee=0,Pe=!1;function X(re,te){K=re,q=te;let xe=re<=720||matchMedia("(pointer:coarse)").matches,Me=Math.min(xe?1.32:1.55,devicePixelRatio,Math.sqrt((xe?53e4:146e4)/(re*te)))*(Pe?.76:1);r.setDrawingBufferSize(re,te,Me),u.resize(e.width,e.height,xe||Pe),e.dataset.quality=Pe?"eco":xe?"compact":"full"}function le(re,te=!1){if(B=0,!V||document.hidden)return;let xe=e.clientWidth,He=e.clientHeight,Me=Number(i.dataset.travel||0)||(te?.001:0);if(!xe||!He||Me===0||!document.body.classList.contains("play")||((xe!==K||He!==q)&&(X(xe,He),j=-1,ee=0),j===Me))return;let ke=re-ee;ke>=90&&(Ee=0),!Pe&&ke<90&&ee>0&&(Ee=Math.max(0,Ee+(ke>29?1:-.7)),Ee>=6&&(Pe=!0,X(xe,He))),j=Me,ee=re;let et=xe<=720,Ve=xe/He;o.aspect=Ve;let Et=Vu(o,Me,et);c.position.set(1.33,1.87,-5),c.rotation.z=.0456*Math.sin(Me*10.8),c.position.x=1.33+Math.sin(c.rotation.z)*2.37,c.rotation.y=(et?-.04:-.32)+.49*(1-Q(Me/.735))-Q((Me-.82)/.136)*.35,Me<.956&&(P.material.uniforms.travel.value=Me,U(Me));let mt=u.paint(o,Me,Et);e.classList.toggle("inside",!!mt),e.classList.add("painted")}function ge(){B||(B=requestAnimationFrame(le))}e.addEventListener("webglcontextlost",re=>{re.preventDefault(),V=!1,e.classList.remove("painted","inside")}),e.addEventListener("webglcontextrestored",()=>{j=-1,V=!0,ge()}),o.position.set(0,1.41,9),o.layers.enable(1),await Promise.all([r.compileAsync(n,o),u.warm(o)]),o.layers.disable(1),u.prepareBar(o).then(()=>{e.dataset.bar="ready",j=-1,ge()}).catch(re=>{console.warn("Bar fallback",re)}),Number(i.dataset.travel)||(await new Promise(re=>requestAnimationFrame(re)),le(performance.now(),!0),ee=0),i.addEventListener("travel",()=>{B||le(performance.now())}),window.addEventListener("resize",ge),document.addEventListener("visibilitychange",ge),document.addEventListener("motion",()=>{j=-1,ge()}),ge()}export{Ww as enterAlley};
