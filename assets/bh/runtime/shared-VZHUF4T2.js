import{$ as Ma,$a as Mn,$b as vi,A as ks,Aa as Ra,Ab as or,B as Ws,Ba as wa,Bb as Ye,C as Xs,Ca,Cb as La,D as qs,Da as Pa,Db as ul,E as Ys,Ea as Bt,Eb as dl,F as Ks,Fa as Kt,Fb as hl,G as Zs,Ga as jt,Gb as pl,H as Js,Ha as Xi,Hb as Cr,I as $s,Ia as Er,Ib as ml,J as Qs,Ja as ei,Jb as gl,K as js,Ka as Tr,Kb as Da,L as el,La as br,Lb as Ia,M as ln,Ma as yr,Mb as Na,N as tl,Na as Ar,Nb as Vo,O as il,Oa as Rr,Ob as Ri,P as rl,Pa as wr,Pb as Pr,Q as nl,Qa as un,Qb as _l,R as pa,Ra as dn,Rb as sr,S as al,Sa as hn,Sb as xl,T as ol,Ta as pn,Tb as Lr,U as $t,Ua as mn,Ub as Ae,V as ma,Va as gn,Vb as We,W as ga,Wa as _n,Wb as ko,X as _a,Xa as xn,Xb as vl,Y as xa,Ya as vn,Yb as Sl,Z as va,Za as rr,Zb as ui,_ as Sa,_a as Sn,_b as Ml,a as Ls,aa as zo,ab as En,ac as Lt,b as Bo,ba as Ai,bb as Tn,bc as El,c as Ds,ca as Wi,cb as bn,cc as Ua,d as xr,da as Ea,db as yn,dc as Tl,e as Is,ea as Ta,eb as An,ec as Fa,f as ir,fa as Di,fb as Rn,fc as Oa,g as ci,ga as Yt,gb as wn,gc as Ba,h as lt,ha as cn,hb as Cn,hc as Ee,i as Ut,ia as dt,ib as Pn,j as yi,ja as sl,jb as Ln,jc as I,k as Vi,ka as fn,kb as Dn,kc as De,l as Jt,la as pt,lb as In,lc as Ve,m as Go,ma as ba,mb as Nn,mc as lr,n as Ho,na as Qt,nb as Un,nc as bl,o as Ns,oa as ll,ob as Fn,oc as mt,p as ki,pa as xt,pb as On,pc as yl,q as Us,qa as ya,qb as Bn,qc as Dt,r as Fs,ra as Aa,rb as Gn,s as Os,sa as _i,sb as nr,t as Bs,ta as vr,tb as Hn,u as Gs,ua as Ct,ub as cl,v as Hs,va as bt,vb as zn,w as zs,wa as Pt,wb as fl,x as Vs,xa as Sr,xb as fi,y as da,ya as Mr,yb as vt,z as ha,za as xi,zb as ar}from"./shared-JMZXHJSU.js";import"./shared-UMM5QLAE.js";var Al=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rl=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rh(){let i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(n,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===Ye&&(n.r=Si(n.r),n.g=Si(n.g),n.b=Si(n.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ye&&(n.r=cr(n.r),n.g=cr(n.g),n.b=cr(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===fi?or:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return i.define({[ar]:{primaries:e,whitePoint:r,transfer:or,toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:r,transfer:Ye,toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),i}var Fe=rh();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dr,Ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Dr===void 0&&(Dr=sr("canvas")),Dr.width=e.width,Dr.height=e.height;let n=Dr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),r=Dr}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let n=r.getImageData(0,0,e.width,e.height),a=n.data;for(let o=0;o<a.length;o++)a[o]=Si(a[o]/255)*255;return r.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Si(t[r]/255)*255):t[r]=Si(t[r]);return{data:t,width:e.width,height:e.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var nh=0,qi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let o=0,s=n.length;o<s;o++)n[o].isDataTexture?a.push(Wo(n[o].image)):a.push(Wo(n[o]))}else a=Wo(n);r.url=a}return t||(e.images[this.uuid]=r),r}};function Wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var ah=0,Xo=new I,ct=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,r=Yt,n=Yt,a=pt,o=Qt,s=Bt,u=xt,d=i.DEFAULT_ANISOTROPY,_=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=vi(),this.name="",this.source=new qi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=a,this.minFilter=o,this.anisotropy=d,this.format=s,this.internalFormat=null,this.type=u,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xo).x}get height(){return this.source.getSize(Xo).y}get depth(){return this.source.getSize(Xo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let r=e[t];if(r===void 0){Ae(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ae(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&r&&n.isVector2&&r.isVector2||n&&r&&n.isVector3&&r.isVector3||n&&r&&n.isMatrix3&&r.isMatrix3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case Yt:e.x=e.x<0?0:1;break;case cn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case Yt:e.y=e.y<0?0:1;break;case cn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ct.DEFAULT_IMAGE=null;ct.DEFAULT_MAPPING=zo;ct.DEFAULT_ANISOTROPY=1;var $e=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,r=0,n=1){this.x=e,this.y=t,this.z=r,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,n){return this.x=e,this.y=t,this.z=r,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,n=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*r+o[8]*n+o[12]*a,this.y=o[1]*t+o[5]*r+o[9]*n+o[13]*a,this.z=o[2]*t+o[6]*r+o[10]*n+o[14]*a,this.w=o[3]*t+o[7]*r+o[11]*n+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,n,a,u=e.elements,d=u[0],_=u[4],S=u[8],m=u[1],x=u[5],E=u[9],R=u[2],f=u[6],l=u[10];if(Math.abs(_-m)<.01&&Math.abs(S-R)<.01&&Math.abs(E-f)<.01){if(Math.abs(_+m)<.1&&Math.abs(S+R)<.1&&Math.abs(E+f)<.1&&Math.abs(d+x+l-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(d+1)/2,v=(x+1)/2,A=(l+1)/2,y=(_+m)/4,c=(S+R)/4,M=(E+f)/4;return b>v&&b>A?b<.01?(r=0,n=.707106781,a=.707106781):(r=Math.sqrt(b),n=y/r,a=c/r):v>A?v<.01?(r=.707106781,n=0,a=.707106781):(n=Math.sqrt(v),r=y/n,a=M/n):A<.01?(r=.707106781,n=.707106781,a=0):(a=Math.sqrt(A),r=c/a,n=M/a),this.set(r,n,a,t),this}let p=Math.sqrt((f-E)*(f-E)+(S-R)*(S-R)+(m-_)*(m-_));return Math.abs(p)<.001&&(p=1),this.x=(f-E)/p,this.y=(S-R)/p,this.z=(m-_)/p,this.w=Math.acos((d+x+l-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Lt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Ha=class extends ui{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t),this.textures=[];let n=r.count;for(let a=0;a<n;a++)this.textures[a]=new ct({width:e,height:t,depth:r.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=r,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new qi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gt=class extends Ha{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}};var Ir=class extends ct{constructor(e=null,t=1,r=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=dt,this.minFilter=dt,this.wrapR=Yt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends ct{constructor(e=null,t=1,r=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=dt,this.minFilter=dt,this.wrapR=Yt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var di=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var oh={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let n=null,a=null,o=null,s=this._targetRay,u=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(let R of e.hand.values()){let f=t.getJointPose(R,r),l=this._getHandJoint(d,R);f!==null&&(l.matrix.fromArray(f.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=f.radius),l.visible=f!==null}let _=d.joints["index-finger-tip"],S=d.joints["thumb-tip"],m=_.position.distanceTo(S.position),x=.02,E=.005;d.inputState.pinching&&m>x+E?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&m<=x-E&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(n=t.getPose(e.targetRaySpace,r),n===null&&a!==null&&(n=a),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(oh)))}return s!==null&&(s.visible=n!==null),u!==null&&(u.visible=a!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new di;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}};var wl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Va={h:0,s:0,l:0};function qo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Fe.colorSpaceToWorking(this,t),this}setRGB(e,t,r,n=Fe.workingColorSpace){return this.r=e,this.g=t,this.b=r,Fe.colorSpaceToWorking(this,n),this}setHSL(e,t,r,n=Fe.workingColorSpace){if(e=El(e,1),t=Lt(t,0,1),r=Lt(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,o=2*r-a;this.r=qo(o,a,e+1/3),this.g=qo(o,a,e),this.b=qo(o,a,e-1/3)}return Fe.colorSpaceToWorking(this,n),this}setStyle(e,t=vt){function r(a){a!==void 0&&parseFloat(a)<1&&Ae("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,o=n[1],s=n[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ae("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=n[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);Ae("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let r=wl[e.toLowerCase()];return r!==void 0?this.setHex(r,t):Ae("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Fe.workingToColorSpace(Gt.copy(this),e),Math.round(Lt(Gt.r*255,0,255))*65536+Math.round(Lt(Gt.g*255,0,255))*256+Math.round(Lt(Gt.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Fe.workingColorSpace){Fe.workingToColorSpace(Gt.copy(this),t);let r=Gt.r,n=Gt.g,a=Gt.b,o=Math.max(r,n,a),s=Math.min(r,n,a),u,d,_=(s+o)/2;if(s===o)u=0,d=0;else{let S=o-s;switch(d=_<=.5?S/(o+s):S/(2-o-s),o){case r:u=(n-a)/S+(n<a?6:0);break;case n:u=(a-r)/S+2;break;case a:u=(r-n)/S+4;break}u/=6}return e.h=u,e.s=d,e.l=_,e}getRGB(e,t=Fe.workingColorSpace){return Fe.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=vt){Fe.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,r=Gt.g,n=Gt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(n*255)})`}offsetHSL(e,t,r){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Va);let r=Ua(Yi.h,Va.h,t),n=Ua(Yi.s,Va.s,t),a=Ua(Yi.l,Va.l,t);return this.setHSL(r,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*n,this.g=a[1]*t+a[4]*r+a[7]*n,this.b=a[2]*t+a[5]*r+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new we;we.NAMES=wl;var Vn=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fr=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lr,this.environmentIntensity=1,this.environmentRotation=new lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Mi=new I,Ii=new I,Yo=new I,Ni=new I,Ur=new I,Fr=new I,Cl=new I,Ko=new I,Zo=new I,Jo=new I,$o=new $e,Qo=new $e,jo=new $e,wi=class i{constructor(e=new I,t=new I,r=new I){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,n){n.subVectors(r,t),Mi.subVectors(e,t),n.cross(Mi);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,r,n,a){Mi.subVectors(n,t),Ii.subVectors(r,t),Yo.subVectors(e,t);let o=Mi.dot(Mi),s=Mi.dot(Ii),u=Mi.dot(Yo),d=Ii.dot(Ii),_=Ii.dot(Yo),S=o*d-s*s;if(S===0)return a.set(0,0,0),null;let m=1/S,x=(d*u-s*_)*m,E=(o*_-s*u)*m;return a.set(1-x-E,E,x)}static containsPoint(e,t,r,n){return this.getBarycoord(e,t,r,n,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,r,n,a,o,s,u){return this.getBarycoord(e,t,r,n,Ni)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,Ni.x),u.addScaledVector(o,Ni.y),u.addScaledVector(s,Ni.z),u)}static getInterpolatedAttribute(e,t,r,n,a,o){return $o.setScalar(0),Qo.setScalar(0),jo.setScalar(0),$o.fromBufferAttribute(e,t),Qo.fromBufferAttribute(e,r),jo.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector($o,a.x),o.addScaledVector(Qo,a.y),o.addScaledVector(jo,a.z),o}static isFrontFacing(e,t,r,n){return Mi.subVectors(r,t),Ii.subVectors(e,t),Mi.cross(Ii).dot(n)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,n){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,r,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Mi.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,n,a){return i.getInterpolation(e,this.a,this.b,this.c,t,r,n,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let r=this.a,n=this.b,a=this.c,o,s;Ur.subVectors(n,r),Fr.subVectors(a,r),Ko.subVectors(e,r);let u=Ur.dot(Ko),d=Fr.dot(Ko);if(u<=0&&d<=0)return t.copy(r);Zo.subVectors(e,n);let _=Ur.dot(Zo),S=Fr.dot(Zo);if(_>=0&&S<=_)return t.copy(n);let m=u*S-_*d;if(m<=0&&u>=0&&_<=0&&u-_>0)return o=u/(u-_),t.copy(r).addScaledVector(Ur,o);Jo.subVectors(e,a);let x=Ur.dot(Jo),E=Fr.dot(Jo);if(E>=0&&x<=E)return t.copy(a);let R=x*d-u*E;if(R<=0&&d>=0&&E<=0)return s=d/(d-E),t.copy(r).addScaledVector(Fr,s);let f=_*E-x*S;if(f<=0&&S-_>=0&&x-E>=0)return Cl.subVectors(a,n),s=(S-_)/(S-_+(x-E)),t.copy(n).addScaledVector(Cl,s);let l=1/(f+R+m);return o=R*l,s=m*l,t.copy(r).addScaledVector(Ur,o).addScaledVector(Fr,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var hi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,s=a.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(a,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ka.copy(r.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let n=e.children;for(let a=0,o=n.length;a<o;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kn),Wa.subVectors(this.max,kn),Or.subVectors(e.a,kn),Br.subVectors(e.b,kn),Gr.subVectors(e.c,kn),Ki.subVectors(Br,Or),Zi.subVectors(Gr,Br),ur.subVectors(Or,Gr);let t=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-ur.z,ur.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,ur.z,0,-ur.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-ur.y,ur.x,0];return!es(t,Or,Br,Gr,Wa)||(t=[1,0,0,0,1,0,0,0,1],!es(t,Or,Br,Gr,Wa))?!1:(Xa.crossVectors(Ki,Zi),t=[Xa.x,Xa.y,Xa.z],es(t,Or,Br,Gr,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new I,new I,new I,new I,new I,new I,new I,new I],Ei=new I,ka=new hi,Or=new I,Br=new I,Gr=new I,Ki=new I,Zi=new I,ur=new I,kn=new I,Wa=new I,Xa=new I,dr=new I;function es(i,e,t,r,n){for(let a=0,o=i.length-3;a<=o;a+=3){dr.fromArray(i,a);let s=n.x*Math.abs(dr.x)+n.y*Math.abs(dr.y)+n.z*Math.abs(dr.z),u=e.dot(dr),d=t.dot(dr),_=r.dot(dr);if(Math.max(-Math.max(u,d,_),Math.min(u,d,_))>s)return!1}return!0}var Et=new I,qa=new Ee,sh=0,Xt=class extends ui{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Na,this.updateRanges=[],this.gpuType=bt,this.version=0,this._normalizationScale=e!==void 0?Fa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[r+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this}setXYZW(e,t,r,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Oa(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ba(e,this.array)}};var Hr=class extends Xt{constructor(e,t,r){super(new Uint16Array(e),t,r)}};var zr=class extends Xt{constructor(e,t,r){super(new Uint32Array(e),t,r)}};var Ke=class extends Xt{constructor(e,t,r){super(new Float32Array(e),t,r)}};var lh=new hi,Wn=new I,ts=new I,ti=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):lh.setFromPoints(e).getCenter(r);let n=0;for(let a=0,o=e.length;a<o;a++)n=Math.max(n,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wn.subVectors(e,this.center);let t=Wn.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),n=(r-this.radius)*.5;this.center.addScaledVector(Wn,n/r),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ts.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wn.copy(e.center).add(ts)),this.expandByPoint(Wn.copy(e.center).sub(ts))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var ch=0,pi=new Ve,is=new mt,Vr=new I,ii=new hi,Xn=new hi,It=new I,nt=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_l(e)?zr:Hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new De().getNormalMatrix(e);r.applyNormalMatrix(a),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,r){return pi.makeTranslation(e,t,r),this.applyMatrix4(pi),this}scale(e,t,r){return pi.makeScale(e,t,r),this.applyMatrix4(pi),this}lookAt(e){return is.lookAt(e),is.updateMatrix(),this.applyMatrix4(is.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let r=[];for(let n=0,a=e.length;n<a;n++){let o=e[n];r.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(r,3))}else{let r=Math.min(e.length,t.count);for(let n=0;n<r;n++){let a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,n=t.length;r<n;r++){let a=t[r];ii.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let r=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){let s=t[a];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(ii.min,Xn.min),ii.expandByPoint(It),It.addVectors(ii.max,Xn.max),ii.expandByPoint(It)):(ii.expandByPoint(Xn.min),ii.expandByPoint(Xn.max))}ii.getCenter(r);let n=0;for(let a=0,o=e.count;a<o;a++)It.fromBufferAttribute(e,a),n=Math.max(n,r.distanceToSquared(It));if(t)for(let a=0,o=t.length;a<o;a++){let s=t[a],u=this.morphTargetsRelative;for(let d=0,_=s.count;d<_;d++)It.fromBufferAttribute(s,d),u&&(Vr.fromBufferAttribute(e,d),It.add(Vr)),n=Math.max(n,r.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.position,n=t.normal,a=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==r.count)&&(o=new Xt(new Float32Array(4*r.count),4),this.setAttribute("tangent",o));let s=[],u=[],d=new Uint8Array(r.count);for(let U=0;U<r.count;U++)s[U]=new I,u[U]=new I;let _=new I,S=new I,m=new I,x=new Ee,E=new Ee,R=new Ee,f=new I,l=new I;function p(U,P,N){d[U]=d[P]=d[N]=1,_.fromBufferAttribute(r,U),S.fromBufferAttribute(r,P),m.fromBufferAttribute(r,N),x.fromBufferAttribute(a,U),E.fromBufferAttribute(a,P),R.fromBufferAttribute(a,N),S.sub(_),m.sub(_),E.sub(x),R.sub(x);let z=1/(E.x*R.y-R.x*E.y);isFinite(z)&&(f.copy(S).multiplyScalar(R.y).addScaledVector(m,-E.y).multiplyScalar(z),l.copy(m).multiplyScalar(E.x).addScaledVector(S,-R.x).multiplyScalar(z),s[U].add(f),s[P].add(f),s[N].add(f),u[U].add(l),u[P].add(l),u[N].add(l))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,P=b.length;U<P;++U){let N=b[U],z=N.start,F=N.count;for(let C=z,K=z+F;C<K;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let v=new I,A=new I,y=new I,c=new I;function M(U){y.fromBufferAttribute(n,U),c.copy(y);let P=s[U];v.copy(P),v.sub(y.multiplyScalar(y.dot(P))).normalize(),A.crossVectors(c,P);let z=A.dot(u[U])<0?-1:1;o.setXYZW(U,v.x,v.y,v.z,z)}for(let U=0,P=r.count;U<P;++U)d[U]&&M(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let m=0,x=r.count;m<x;m++)r.setXYZ(m,0,0,0);let n=new I,a=new I,o=new I,s=new I,u=new I,d=new I,_=new I,S=new I;if(e)for(let m=0,x=e.count;m<x;m+=3){let E=e.getX(m+0),R=e.getX(m+1),f=e.getX(m+2);n.fromBufferAttribute(t,E),a.fromBufferAttribute(t,R),o.fromBufferAttribute(t,f),_.subVectors(o,a),S.subVectors(n,a),_.cross(S),s.fromBufferAttribute(r,E),u.fromBufferAttribute(r,R),d.fromBufferAttribute(r,f),s.add(_),u.add(_),d.add(_),r.setXYZ(E,s.x,s.y,s.z),r.setXYZ(R,u.x,u.y,u.z),r.setXYZ(f,d.x,d.y,d.z)}else for(let m=0,x=t.count;m<x;m+=3)n.fromBufferAttribute(t,m+0),a.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),_.subVectors(o,a),S.subVectors(n,a),_.cross(S),r.setXYZ(m+0,_.x,_.y,_.z),r.setXYZ(m+1,_.x,_.y,_.z),r.setXYZ(m+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(s,u){let d=s.array,_=s.itemSize,S=s.normalized,m=new d.constructor(u.length*_),x=0,E=0;for(let R=0,f=u.length;R<f;R++){s.isInterleavedBufferAttribute?x=u[R]*s.data.stride+s.offset:x=u[R]*_;for(let l=0;l<_;l++)m[E++]=d[x++]}return new Xt(m,_,S)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,r=this.index.array,n=this.attributes;for(let s in n){let u=n[s],d=e(u,r);t.setAttribute(s,d)}let a=this.morphAttributes;for(let s in a){let u=[],d=a[s];for(let _=0,S=d.length;_<S;_++){let m=d[_],x=e(m,r);u.push(x)}t.morphAttributes[s]=u}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let s=0,u=o.length;s<u;s++){let d=o[s];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(e[d]=u[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let r=this.attributes;for(let u in r){let d=r[u];e.data.attributes[u]=d.toJSON(e.data)}let n={},a=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],_=[];for(let S=0,m=d.length;S<m;S++){let x=d[S];_.push(x.toJSON(e.data))}_.length>0&&(n[u]=_,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let n=e.attributes;for(let d in n){let _=n[d];this.setAttribute(d,_.clone(t))}let a=e.morphAttributes;for(let d in a){let _=[],S=a[d];for(let m=0,x=S.length;m<x;m++)_.push(S[m].clone(t));this.morphAttributes[d]=_}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let d=0,_=o.length;d<_;d++){let S=o[d];this.addGroup(S.start,S.count,S.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ya=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Na,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let n=0,a=this.stride;n<a;n++)this.array[e+n]=t.array[r+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let r=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(r,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let r={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return r.usage=this.usage,r}};function Pl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qt=new I,qn=class i{constructor(e,t,r,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=n,this._normalizationScale=e!==void 0?Fa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=n,this}setXYZW(e,t,r,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),n=this._normalize(n),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=n,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Oa(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ba(e,this.data.array)}};var rs=new I,fh=new I,uh=new De,ri=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,n){return this.normal.set(e,t,r),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let n=rs.subVectors(r,t).cross(fh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let n=e.delta(rs),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/a;return r===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||uh.getNormalMatrix(e),n=this.coplanarPoint(rs).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var dh=0,Ht=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Vi,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=ha,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=ln,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){Ae(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ae(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(r):n&&n.isVector2&&r&&r.isVector2||n&&n.isEuler&&r&&r.isEuler||n&&n.isVector3&&r&&r.isVector3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function n(a){let o=[];for(let s in a){let u=a[s];delete u.metadata,o.push(u)}return o}if(t){let a=n(e.textures),o=n(e.images);a.length>0&&(r.textures=a),o.length>0&&(r.images=o)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new ri().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ee().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let n=t.length;r=new Array(n);for(let a=0;a!==n;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hr=class extends Ht{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var kr,Yn=new I,Wr=new I,Xr=new I,qr=new Ee,Kn=new Ee,Il=new Ve,Ka=new I,Zn=new I,Za=new I,Ll=new Ee,ns=new Ee,Dl=new Ee,Jn=class extends mt{constructor(e=new hr){if(super(),this.isSprite=!0,this.type="Sprite",kr===void 0){kr=new nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Ya(t,5);kr.setIndex([0,1,2,0,2,3]),kr.setAttribute("position",new qn(r,3,0,!1)),kr.setAttribute("uv",new qn(r,2,3,!1))}this.geometry=kr,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wr.setFromMatrixScale(this.matrixWorld),Il.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wr.multiplyScalar(-Xr.z);let r=this.material.rotation,n,a;r!==0&&(a=Math.cos(r),n=Math.sin(r));let o=this.center;Ja(Ka.set(-.5,-.5,0),Xr,o,Wr,n,a),Ja(Zn.set(.5,-.5,0),Xr,o,Wr,n,a),Ja(Za.set(.5,.5,0),Xr,o,Wr,n,a),Ll.set(0,0),ns.set(1,0),Dl.set(1,1);let s=e.ray.intersectTriangle(Ka,Zn,Za,!1,Yn);if(s===null&&(Ja(Zn.set(-.5,.5,0),Xr,o,Wr,n,a),ns.set(0,1),s=e.ray.intersectTriangle(Ka,Za,Zn,!1,Yn),s===null))return;let u=e.ray.origin.distanceTo(Yn);u<e.near||u>e.far||t.push({distance:u,point:Yn.clone(),uv:wi.getInterpolation(Yn,Ka,Zn,Za,Ll,ns,Dl,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ja(i,e,t,r,n,a){qr.subVectors(i,t).addScalar(.5).multiply(r),n!==void 0?(Kn.x=a*qr.x-n*qr.y,Kn.y=n*qr.x+a*qr.y):Kn.copy(qr),i.copy(e),i.x+=Kn.x,i.y+=Kn.y,i.applyMatrix4(Il)}var Fi=new I,as=new I,$a=new I,Qa=new I,Yr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,r,n){as.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),Qa.copy(this.origin).sub(as);let a=e.distanceTo(t)*.5,o=-this.direction.dot($a),s=Qa.dot(this.direction),u=-Qa.dot($a),d=Qa.lengthSq(),_=Math.abs(1-o*o),S,m,x,E;if(_>0)if(S=o*u-s,m=o*s-u,E=a*_,S>=0)if(m>=-E)if(m<=E){let R=1/_;S*=R,m*=R,x=S*(S+o*m+2*s)+m*(o*S+m+2*u)+d}else m=a,S=Math.max(0,-(o*m+s)),x=-S*S+m*(m+2*u)+d;else m=-a,S=Math.max(0,-(o*m+s)),x=-S*S+m*(m+2*u)+d;else m<=-E?(S=Math.max(0,-(-o*a+s)),m=S>0?-a:Math.min(Math.max(-a,-u),a),x=-S*S+m*(m+2*u)+d):m<=E?(S=0,m=Math.min(Math.max(-a,-u),a),x=m*(m+2*u)+d):(S=Math.max(0,-(o*a+s)),m=S>0?a:Math.min(Math.max(-a,-u),a),x=-S*S+m*(m+2*u)+d);else m=o>0?-a:a,S=Math.max(0,-(o*m+s)),x=-S*S+m*(m+2*u)+d;return r&&r.copy(this.origin).addScaledVector(this.direction,S),n&&n.copy(as).addScaledVector($a,m),x}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let r=Fi.dot(this.direction),n=Fi.dot(Fi)-r*r,a=e.radius*e.radius;if(n>a)return null;let o=Math.sqrt(a-n),s=r-o,u=r+o;return u<0?null:s<0?this.at(u,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,n,a,o,s,u,d=1/this.direction.x,_=1/this.direction.y,S=1/this.direction.z,m=this.origin;return d>=0?(r=(e.min.x-m.x)*d,n=(e.max.x-m.x)*d):(r=(e.max.x-m.x)*d,n=(e.min.x-m.x)*d),_>=0?(a=(e.min.y-m.y)*_,o=(e.max.y-m.y)*_):(a=(e.max.y-m.y)*_,o=(e.min.y-m.y)*_),r>o||a>n||((a>r||isNaN(r))&&(r=a),(o<n||isNaN(n))&&(n=o),S>=0?(s=(e.min.z-m.z)*S,u=(e.max.z-m.z)*S):(s=(e.max.z-m.z)*S,u=(e.min.z-m.z)*S),r>u||s>n)||((s>r||r!==r)&&(r=s),(u<n||n!==n)&&(n=u),n<0)?null:this.at(r>=0?r:n,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,r,n,a){let o=this.origin,s=this.direction,u=s.x,d=s.y,_=s.z,S=e.x-o.x,m=e.y-o.y,x=e.z-o.z,E=t.x-o.x,R=t.y-o.y,f=t.z-o.z,l=r.x-o.x,p=r.y-o.y,b=r.z-o.z,v=Math.abs(u),A=Math.abs(d),y=Math.abs(_),c,M,U,P,N,z,F,C,K,q,O,ee;if(v>=A&&v>=y?(U=u,z=S,K=E,ee=l,u>=0?(c=d,M=_,P=m,N=x,F=R,C=f,q=p,O=b):(c=_,M=d,P=x,N=m,F=f,C=R,q=b,O=p)):A>=y?(U=d,z=m,K=R,ee=p,d>=0?(c=_,M=u,P=x,N=S,F=f,C=E,q=b,O=l):(c=u,M=_,P=S,N=x,F=E,C=f,q=l,O=b)):(U=_,z=x,K=f,ee=b,_>=0?(c=u,M=d,P=S,N=m,F=E,C=R,q=l,O=p):(c=d,M=u,P=m,N=S,F=R,C=E,q=p,O=l)),U===0)return null;let V=c/U,$=M/U,j=1/U,Me=P-V*z,Pe=N-$*z,X=F-V*K,le=C-$*K,ge=q-V*ee,ne=O-$*ee,te=ge*le-ne*X,ve=Me*ne-Pe*ge,He=X*Pe-le*Me;if(n){if(te<0||ve<0||He<0)return null}else if((te<0||ve<0||He<0)&&(te>0||ve>0||He>0))return null;let Se=te+ve+He;if(Se===0)return null;let ke=j*(te*z+ve*K+He*ee);return(Se>0?ke<0:ke>0)?null:this.at(ke/Se,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Ti=class extends Ht{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nl=new Ve,pr=new Yr,ja=new ti,Ul=new I,eo=new I,to=new I,io=new I,os=new I,ro=new I,Fl=new I,no=new I,et=class extends mt{constructor(e=new nt,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let n=t[r[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=n.length;a<o;a++){let s=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(e,t){let r=this.geometry,n=r.attributes.position,a=r.morphAttributes.position,o=r.morphTargetsRelative;t.fromBufferAttribute(n,e);let s=this.morphTargetInfluences;if(a&&s){ro.set(0,0,0);for(let u=0,d=a.length;u<d;u++){let _=s[u],S=a[u];_!==0&&(os.fromBufferAttribute(S,e),o?ro.addScaledVector(os,_):ro.addScaledVector(os.sub(t),_))}t.add(ro)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ja.copy(r.boundingSphere),ja.applyMatrix4(a),pr.copy(e.ray).recast(e.near),!(ja.containsPoint(pr.origin)===!1&&(pr.intersectSphere(ja,Ul)===null||pr.origin.distanceToSquared(Ul)>(e.far-e.near)**2))&&(Nl.copy(a).invert(),pr.copy(e.ray).applyMatrix4(Nl),!(r.boundingBox!==null&&pr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,r){let n,a=this.geometry,o=this.material,s=a.index,u=a.attributes.position,d=a.attributes.uv,_=a.attributes.uv1,S=a.attributes.normal,m=a.groups,x=a.drawRange;if(s!==null)if(Array.isArray(o))for(let E=0,R=m.length;E<R;E++){let f=m[E],l=o[f.materialIndex],p=Math.max(f.start,x.start),b=Math.min(s.count,Math.min(f.start+f.count,x.start+x.count));for(let v=p,A=b;v<A;v+=3){let y=s.getX(v),c=s.getX(v+1),M=s.getX(v+2);n=ao(this,l,e,r,d,_,S,y,c,M),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{let E=Math.max(0,x.start),R=Math.min(s.count,x.start+x.count);for(let f=E,l=R;f<l;f+=3){let p=s.getX(f),b=s.getX(f+1),v=s.getX(f+2);n=ao(this,o,e,r,d,_,S,p,b,v),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}else if(u!==void 0)if(Array.isArray(o))for(let E=0,R=m.length;E<R;E++){let f=m[E],l=o[f.materialIndex],p=Math.max(f.start,x.start),b=Math.min(u.count,Math.min(f.start+f.count,x.start+x.count));for(let v=p,A=b;v<A;v+=3){let y=v,c=v+1,M=v+2;n=ao(this,l,e,r,d,_,S,y,c,M),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{let E=Math.max(0,x.start),R=Math.min(u.count,x.start+x.count);for(let f=E,l=R;f<l;f+=3){let p=f,b=f+1,v=f+2;n=ao(this,o,e,r,d,_,S,p,b,v),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}}};function hh(i,e,t,r,n,a,o,s){let u;if(e.side===lt?u=r.intersectTriangle(o,a,n,!0,s):u=r.intersectTriangle(n,a,o,e.side===ci,s),u===null)return null;no.copy(s),no.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(no);return d<t.near||d>t.far?null:{distance:d,point:no.clone(),object:i}}function ao(i,e,t,r,n,a,o,s,u,d){i.getVertexPosition(s,eo),i.getVertexPosition(u,to),i.getVertexPosition(d,io);let _=hh(i,e,t,r,eo,to,io,Fl);if(_){let S=new I;wi.getBarycoord(Fl,eo,to,io,S),n&&(_.uv=wi.getInterpolatedAttribute(n,s,u,d,S,new Ee)),a&&(_.uv1=wi.getInterpolatedAttribute(a,s,u,d,S,new Ee)),o&&(_.normal=wi.getInterpolatedAttribute(o,s,u,d,S,new I),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));let m={a:s,b:u,c:d,normal:new I,materialIndex:0};wi.getNormal(eo,to,io,m.normal),_.face=m,_.barycoord=S}return _}var Oi=class extends ct{constructor(e=null,t=1,r=1,n,a,o,s,u,d=dt,_=dt,S,m){super(null,o,s,u,d,_,n,a,S,m),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class extends Xt{constructor(e,t,r,n=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Kr=new Ve,Ol=new Ve,oo=[],Bl=new hi,ph=new Ve,Qn=new et,jn=new ti,ni=class extends et{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<r;n++)this.setMatrixAt(n,ph)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Kr),Bl.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Bl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Kr),jn.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(jn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,n=this.morphTexture.source.data.data,a=r.length+1,o=e*a+1;for(let s=0;s<r.length;s++)r[s]=n[o+s]}raycast(e,t){let r=this.matrixWorld,n=this.count;if(Qn.geometry=this.geometry,Qn.material=this.material,Qn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jn.copy(this.boundingSphere),jn.applyMatrix4(r),e.ray.intersectsSphere(jn)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Kr),Ol.multiplyMatrices(r,Kr),Qn.matrixWorld=Ol,Qn.raycast(e,oo);for(let o=0,s=oo.length;o<s;o++){let u=oo[o];u.instanceId=a,u.object=this,t.push(u)}oo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let r=t.morphTargetInfluences,n=r.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(n*this.count),n,this.count,Xi,bt));let a=this.morphTexture.source.data.data,o=0;for(let d=0;d<r.length;d++)o+=r[d];let s=this.geometry.morphTargetsRelative?1:1-o,u=n*e;return a[u]=s,a.set(r,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var mr=new ti,mh=new Ee(.5,.5),so=new I,bi=class{constructor(e=new ri,t=new ri,r=new ri,n=new ri,a=new ri,o=new ri){this.planes=[e,t,r,n,a,o]}set(e,t,r,n,a,o){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(n),s[4].copy(a),s[5].copy(o),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ri,r=!1){let n=this.planes,a=e.elements,o=a[0],s=a[1],u=a[2],d=a[3],_=a[4],S=a[5],m=a[6],x=a[7],E=a[8],R=a[9],f=a[10],l=a[11],p=a[12],b=a[13],v=a[14],A=a[15];if(n[0].setComponents(d-o,x-_,l-E,A-p).normalize(),n[1].setComponents(d+o,x+_,l+E,A+p).normalize(),n[2].setComponents(d+s,x+S,l+R,A+b).normalize(),n[3].setComponents(d-s,x-S,l-R,A-b).normalize(),r)n[4].setComponents(u,m,f,v).normalize(),n[5].setComponents(d-u,x-m,l-f,A-v).normalize();else if(n[4].setComponents(d-u,x-m,l-f,A-v).normalize(),t===Ri)n[5].setComponents(d+u,x+m,l+f,A+v).normalize();else if(t===Pr)n[5].setComponents(u,m,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=mh.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,r=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let n=t[r];if(so.x=n.normal.x>0?e.max.x:e.min.x,so.y=n.normal.y>0?e.max.y:e.min.y,so.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gl=new Ve,lo=class i{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,r=this._frustums;for(let n=0;n<t.length;n++){let a=t[n];Gl.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),r[n]===void 0&&(r[n]=new bi),r[n].setFromProjectionMatrix(Gl,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,r=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new bi),t[n].copy(r[n]);return this._count=e._count,this}clone(){return new i().copy(this)}};var co=class extends Ht{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}};var ho=new I,po=new I,Hl=new Ve,ea=new Yr,fo=new ti,ss=new I,zl=new I,mo=class extends mt{constructor(e=new nt,t=new co){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[0];for(let n=1,a=t.count;n<a;n++)ho.fromBufferAttribute(t,n-1),po.fromBufferAttribute(t,n),r[n]=r[n-1],r[n]+=ho.distanceTo(po);e.setAttribute("lineDistance",new Ke(r,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,o=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),fo.copy(r.boundingSphere),fo.applyMatrix4(n),fo.radius+=a,e.ray.intersectsSphere(fo)===!1)return;Hl.copy(n).invert(),ea.copy(e.ray).applyMatrix4(Hl);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=s*s,d=this.isLineSegments?2:1,_=r.index,m=r.attributes.position;if(_!==null){let x=Math.max(0,o.start),E=Math.min(_.count,o.start+o.count);for(let R=x,f=E-1;R<f;R+=d){let l=_.getX(R),p=_.getX(R+1),b=uo(this,e,ea,u,l,p,R);b&&t.push(b)}if(this.isLineLoop){let R=_.getX(E-1),f=_.getX(x),l=uo(this,e,ea,u,R,f,E-1);l&&t.push(l)}}else{let x=Math.max(0,o.start),E=Math.min(m.count,o.start+o.count);for(let R=x,f=E-1;R<f;R+=d){let l=uo(this,e,ea,u,R,R+1,R);l&&t.push(l)}if(this.isLineLoop){let R=uo(this,e,ea,u,E-1,x,E-1);R&&t.push(R)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let n=t[r[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=n.length;a<o;a++){let s=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};function uo(i,e,t,r,n,a,o){let s=i.geometry.attributes.position;if(ho.fromBufferAttribute(s,n),po.fromBufferAttribute(s,a),t.distanceSqToSegment(ho,po,ss,zl)>r)return;ss.applyMatrix4(i.matrixWorld);let d=e.ray.origin.distanceTo(ss);if(!(d<e.near||d>e.far))return{distance:d,point:zl.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Vl=new I,kl=new I,ta=class extends mo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[];for(let n=0,a=t.count;n<a;n+=2)Vl.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,n+1),r[n]=n===0?0:r[n-1],r[n+1]=r[n]+Vl.distanceTo(kl);e.setAttribute("lineDistance",new Ke(r,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zr=class extends ct{constructor(e=[],t=Ai,r,n,a,o,s,u,d,_){super(e,t,r,n,a,o,s,u,d,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ci=class extends ct{constructor(e,t,r,n,a,o,s,u,d){super(e,t,r,n,a,o,s,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zt=class extends ct{constructor(e,t,r=Ct,n,a,o,s=dt,u=dt,d,_=Kt,S=1){if(_!==Kt&&_!==jt)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:S};super(m,n,a,o,s,u,_,r,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}};var Jr=class extends zt{constructor(e,t=Ct,r=Ai,n,a,o=dt,s=dt,u,d=Kt){let _={width:e,height:e,depth:1},S=[_,_,_,_,_,_];super(e,e,t,r,n,a,o,s,u,d),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}};var $r=class extends ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ji=class i extends nt{constructor(e=1,t=1,r=1,n=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:n,heightSegments:a,depthSegments:o};let s=this;n=Math.floor(n),a=Math.floor(a),o=Math.floor(o);let u=[],d=[],_=[],S=[],m=0,x=0;E("z","y","x",-1,-1,r,t,e,o,a,0),E("z","y","x",1,-1,r,t,-e,o,a,1),E("x","z","y",1,1,e,r,t,n,o,2),E("x","z","y",1,-1,e,r,-t,n,o,3),E("x","y","z",1,-1,e,t,r,n,a,4),E("x","y","z",-1,-1,e,t,-r,n,a,5),this.setIndex(u),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(S,2));function E(R,f,l,p,b,v,A,y,c,M,U){let P=v/c,N=A/M,z=v/2,F=A/2,C=y/2,K=c+1,q=M+1,O=0,ee=0,V=new I;for(let $=0;$<q;$++){let j=$*N-F;for(let Me=0;Me<K;Me++){let Pe=Me*P-z;V[R]=Pe*p,V[f]=j*b,V[l]=C,d.push(V.x,V.y,V.z),V[R]=0,V[f]=0,V[l]=y>0?1:-1,_.push(V.x,V.y,V.z),S.push(Me/c),S.push(1-$/M),O+=1}}for(let $=0;$<M;$++)for(let j=0;j<c;j++){let Me=m+j+K*$,Pe=m+j+K*($+1),X=m+(j+1)+K*($+1),le=m+(j+1)+K*$;u.push(Me,Pe,le),u.push(Pe,X,le),ee+=6}s.addGroup(x,ee,U),x+=ee,m+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var go=class i extends nt{constructor(e=1,t=1,r=1,n=32,a=1,o=!1,s=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:n,heightSegments:a,openEnded:o,thetaStart:s,thetaLength:u};let d=this;n=Math.floor(n),a=Math.floor(a);let _=[],S=[],m=[],x=[],E=0,R=[],f=r/2,l=0;p(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(_),this.setAttribute("position",new Ke(S,3)),this.setAttribute("normal",new Ke(m,3)),this.setAttribute("uv",new Ke(x,2));function p(){let v=new I,A=new I,y=0,c=(t-e)/r;for(let M=0;M<=a;M++){let U=[],P=M/a,N=P*(t-e)+e;for(let z=0;z<=n;z++){let F=z/n,C=F*u+s,K=Math.sin(C),q=Math.cos(C);A.x=N*K,A.y=-P*r+f,A.z=N*q,S.push(A.x,A.y,A.z),v.set(K,c,q).normalize(),m.push(v.x,v.y,v.z),x.push(F,1-P),U.push(E++)}R.push(U)}for(let M=0;M<n;M++)for(let U=0;U<a;U++){let P=R[U][M],N=R[U+1][M],z=R[U+1][M+1],F=R[U][M+1];(e>0||U!==0)&&(_.push(P,N,F),y+=3),(t>0||U!==a-1)&&(_.push(N,z,F),y+=3)}d.addGroup(l,y,0),l+=y}function b(v){let A=E,y=new Ee,c=new I,M=0,U=v===!0?e:t,P=v===!0?1:-1;for(let z=1;z<=n;z++)S.push(0,f*P,0),m.push(0,P,0),x.push(.5,.5),E++;let N=E;for(let z=0;z<=n;z++){let C=z/n*u+s,K=Math.cos(C),q=Math.sin(C);c.x=U*q,c.y=f*P,c.z=U*K,S.push(c.x,c.y,c.z),m.push(0,P,0),y.x=K*.5+.5,y.y=q*.5*P+.5,x.push(y.x,y.y),E++}for(let z=0;z<n;z++){let F=A+z,C=N+z;v===!0?_.push(C,C+1,F):_.push(C+1,C,F),M+=3}d.addGroup(l,M,v===!0?1:2),l+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _o=class i extends go{constructor(e=1,t=1,r=32,n=1,a=!1,o=0,s=Math.PI*2){super(0,e,t,r,n,a,o,s),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:n,openEnded:a,thetaStart:o,thetaLength:s}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qr=class i extends nt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,r=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:n},t=Math.floor(t),n=Lt(n,0,Math.PI*2);let a=[],o=[],s=[],u=[],d=[],_=1/t,S=new I,m=new Ee,x=new I,E=new I,R=new I,f=0,l=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:f=e[p+1].x-e[p].x,l=e[p+1].y-e[p].y,x.x=l*1,x.y=-f,x.z=l*0,R.copy(x),x.normalize(),u.push(x.x,x.y,x.z);break;case e.length-1:R.normalize(),u.push(R.x,R.y,R.z);break;default:f=e[p+1].x-e[p].x,l=e[p+1].y-e[p].y,x.x=l*1,x.y=-f,x.z=l*0,E.copy(x),x.x+=R.x,x.y+=R.y,x.z+=R.z,x.normalize(),u.push(x.x,x.y,x.z),R.copy(E)}for(let p=0;p<=t;p++){let b=r+p*_*n,v=Math.sin(b),A=Math.cos(b);for(let y=0;y<=e.length-1;y++){S.x=e[y].x*v,S.y=e[y].y,S.z=e[y].x*A,o.push(S.x,S.y,S.z),m.x=p/t,m.y=y/(e.length-1),s.push(m.x,m.y);let c=u[3*y+0]*v,M=u[3*y+1],U=u[3*y+0]*A;d.push(c,M,U)}}for(let p=0;p<t;p++)for(let b=0;b<e.length-1;b++){let v=b+p*e.length,A=v,y=v+e.length,c=v+e.length+1,M=v+1;a.push(A,y,M),a.push(c,M,y)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(s,2)),this.setAttribute("normal",new Ke(d,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Vt=class i extends nt{constructor(e=1,t=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:n};let a=e/2,o=t/2,s=Math.floor(r),u=Math.floor(n),d=s+1,_=u+1,S=e/s,m=t/u,x=[],E=[],R=[],f=[];for(let l=0;l<_;l++){let p=l*m-o;for(let b=0;b<d;b++){let v=b*S-a;E.push(v,-p,0),R.push(0,0,1),f.push(b/s),f.push(1-l/u)}}for(let l=0;l<u;l++)for(let p=0;p<s;p++){let b=p+d*l,v=p+d*(l+1),A=p+1+d*(l+1),y=p+1+d*l;x.push(b,v,y),x.push(v,A,y)}this.setIndex(x),this.setAttribute("position",new Ke(E,3)),this.setAttribute("normal",new Ke(R,3)),this.setAttribute("uv",new Ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xo=class i extends nt{constructor(e=1,t=.4,r=12,n=48,a=Math.PI*2,o=0,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:n,arc:a,thetaStart:o,thetaLength:s},r=Math.floor(r),n=Math.floor(n);let u=[],d=[],_=[],S=[],m=new I,x=new I,E=new I;for(let R=0;R<=r;R++){let f=o+R/r*s;for(let l=0;l<=n;l++){let p=l/n*a;x.x=(e+t*Math.cos(f))*Math.cos(p),x.y=(e+t*Math.cos(f))*Math.sin(p),x.z=t*Math.sin(f),d.push(x.x,x.y,x.z),m.x=e*Math.cos(p),m.y=e*Math.sin(p),E.subVectors(x,m).normalize(),_.push(E.x,E.y,E.z),S.push(l/n),S.push(R/r)}}for(let R=1;R<=r;R++)for(let f=1;f<=n;f++){let l=(n+1)*R+f-1,p=(n+1)*(R-1)+f-1,b=(n+1)*(R-1)+f,v=(n+1)*R+f;u.push(l,p,v),u.push(p,b,v)}this.setIndex(u),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Bi(i){let e={};for(let t in i){e[t]={};for(let r in i[t]){let n=i[t][r];if(Wl(n))n.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=n.clone();else if(Array.isArray(n))if(Wl(n[0])){let a=[];for(let o=0,s=n.length;o<s;o++)a[o]=n[o].clone();e[t][r]=a}else e[t][r]=n.slice();else e[t][r]=n}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let r=Bi(i[t]);for(let n in r)e[n]=r[n]}return e}function Wl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xl(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Fe.workingColorSpace}var ql={clone:Bi,merge:kt};var Yl=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Kl=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var tt=class extends Ht{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yl,this.fragmentShader=Kl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bi(e.uniforms),this.uniformsGroups=Xl(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let n in this.extensions)this.extensions[n]===!0&&(r[n]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let n=e.uniforms[r];switch(this.uniforms[r]={},n.type){case"t":this.uniforms[r].value=t[n.value]||null;break;case"c":this.uniforms[r].value=new we().setHex(n.value);break;case"v2":this.uniforms[r].value=new Ee().fromArray(n.value);break;case"v3":this.uniforms[r].value=new I().fromArray(n.value);break;case"v4":this.uniforms[r].value=new $e().fromArray(n.value);break;case"m3":this.uniforms[r].value=new De().fromArray(n.value);break;case"m4":this.uniforms[r].value=new Ve().fromArray(n.value);break;default:this.uniforms[r].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};var So=class extends tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var jr=class extends Ht{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zn,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Mo=class extends Ht{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var Eo=class extends Ht{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var To={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zl(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zl(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ls=class{constructor(e,t,r){let n=this,a=!1,o=0,s=0,u,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(_){s++,a===!1&&n.onStart!==void 0&&n.onStart(_,o,s),a=!0},this.itemEnd=function(_){o++,n.onProgress!==void 0&&n.onProgress(_,o,s),o===s&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(_){n.onError!==void 0&&n.onError(_)},this.resolveURL=function(_){return _=_.normalize("NFC"),u?u(_):_},this.setURLModifier=function(_){return u=_,this},this.addHandler=function(_,S){return d.push(_,S),this},this.removeHandler=function(_){let S=d.indexOf(_);return S!==-1&&d.splice(S,2),this},this.getHandler=function(_){for(let S=0,m=d.length;S<m;S+=2){let x=d[S],E=d[S+1];if(x.global&&(x.lastIndex=0),x.test(_))return E}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jl=new ls;var gr=class{constructor(e){this.manager=e!==void 0?e:Jl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(n,a){r.load(e,n,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var en=new WeakMap,bo=class extends gr{constructor(e){super(e)}load(e,t,r,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,o=To.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(o),a.manager.itemEnd(e)},0);else{let S=en.get(o);S===void 0&&(S=[],en.set(o,S)),S.push({onLoad:t,onError:n})}return o}let s=sr("img");function u(){_(),t&&t(this);let S=en.get(this)||[];for(let m=0;m<S.length;m++){let x=S[m];x.onLoad&&x.onLoad(this)}en.delete(this),a.manager.itemEnd(e)}function d(S){_(),n&&n(S),To.remove(`image:${e}`);let m=en.get(this)||[];for(let x=0;x<m.length;x++){let E=m[x];E.onError&&E.onError(S)}en.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function _(){s.removeEventListener("load",u,!1),s.removeEventListener("error",d,!1)}return s.addEventListener("load",u,!1),s.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),To.add(`image:${e}`,s),a.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}};var ia=class extends gr{constructor(e){super(e)}load(e,t,r,n){let a=new ct,o=new bo(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},r,n),a}};var tn=class extends mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var cs=new Ve,$l=new I,Ql=new I,yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=xt,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$l.setFromMatrixPosition(e.matrixWorld),t.position.copy($l),Ql.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ql),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,n){cs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(cs,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,o=n?n.z/a.x:1,s=n?n.w/a.y:1,u=n?n.x/a.x:0,d=n?n.y/a.y:0;e.coordinateSystem===Pr||e.reversedDepth?t.set(.5*o,0,0,.5*o+u,0,.5*s,0,.5*s+d,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+u,0,.5*s,0,.5*s+d,0,0,.5,.5,0,0,0,1),t.multiply(cs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Gi=class extends yl{constructor(e=-1,t=1,r=1,n=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=n,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,n,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=n,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,n=(this.top+this.bottom)/2,a=r-e,o=r+e,s=n+t,u=n-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,o=a+d*this.view.width,s-=_*this.view.offsetY,u=s-_*this.view.height}this.projectionMatrix.makeOrthographic(a,o,s,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ao=class extends yo{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var rn=class extends tn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Ao}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ra=class extends tn{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var nn=-90,an=1,_r=class extends mt{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Dt(nn,an,e,t);n.layers=this.layers,this.add(n);let a=new Dt(nn,an,e,t);a.layers=this.layers,this.add(a);let o=new Dt(nn,an,e,t);o.layers=this.layers,this.add(o);let s=new Dt(nn,an,e,t);s.layers=this.layers,this.add(s);let u=new Dt(nn,an,e,t);u.layers=this.layers,this.add(u);let d=new Dt(nn,an,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,n,a,o,s,u]=t;for(let d of t)this.remove(d);if(e===Ri)r.up.set(0,1,0),r.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Pr)r.up.set(0,-1,0),r.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,o,s,u,d,_]=this.children,S=e.getRenderTarget(),m=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;let R=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(r,0,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(r,1,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(r,2,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(r,3,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,4,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),r.texture.mipmapsAutoUpdate=R,e.setRenderTarget(r,5,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,_),e.setRenderTarget(S,m,x),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}};var Ro=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};function fs(i,e,t,r){let n=gh(r);switch(t){case Ca:return i*e;case Xi:return i*e/n.components*n.byteLength;case Er:return i*e/n.components*n.byteLength;case ei:return i*e*2/n.components*n.byteLength;case Tr:return i*e*2/n.components*n.byteLength;case Pa:return i*e*3/n.components*n.byteLength;case Bt:return i*e*4/n.components*n.byteLength;case br:return i*e*4/n.components*n.byteLength;case yr:case Ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rr:case wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dn:case pn:return Math.max(i,16)*Math.max(e,8)/4;case un:case hn:return Math.max(i,8)*Math.max(e,8)/2;case mn:case gn:case xn:case vn:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _n:case rr:case Sn:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mn:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case En:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tn:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bn:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yn:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case An:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rn:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wn:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cn:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pn:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ln:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dn:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case In:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nn:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Un:case Fn:case On:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bn:case Gn:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nr:case Hn:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gh(i){switch(i){case xt:case ya:return{byteLength:1,components:1};case _i:case Aa:case Pt:return{byteLength:2,components:1};case Sr:case Mr:return{byteLength:2,components:4};case Ct:case vr:case bt:return{byteLength:4,components:1};case Ra:case wa:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wo(){let i=null,e=!1,t=null,r=null;function n(a,o){r=i.requestAnimationFrame(n),t(a,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(r=i.requestAnimationFrame(n),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function jl(i){let e=new WeakMap;function t(s,u){let d=s.array,_=s.usage,S=d.byteLength,m=i.createBuffer();i.bindBuffer(u,m),i.bufferData(u,d,_),s.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)s.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:s.version,size:S}}function r(s,u,d){let _=u.array,S=u.updateRanges;if(i.bindBuffer(d,s),S.length===0)i.bufferSubData(d,0,_);else{S.sort((x,E)=>x.start-E.start);let m=0;for(let x=1;x<S.length;x++){let E=S[m],R=S[x];R.start<=E.start+E.count+1?E.count=Math.max(E.count,R.start+R.count-E.start):(++m,S[m]=R)}S.length=m+1;for(let x=0,E=S.length;x<E;x++){let R=S[x];i.bufferSubData(d,R.start*_.BYTES_PER_ELEMENT,_,R.start,R.count)}u.clearUpdateRanges()}u.onUploadCallback()}function n(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);let u=e.get(s);u&&(i.deleteBuffer(u.buffer),e.delete(s))}function o(s,u){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let _=e.get(s);(!_||_.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let d=e.get(s);if(d===void 0)e.set(s,t(s,u));else if(d.version<s.version){if(d.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,s,u),d.version=s.version}}return{get:n,remove:a,update:o}}var ec=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var tc=`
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
`;var ic=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var rc=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var nc=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var ac=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var oc=`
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
`;var sc=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var lc=`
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
`;var cc=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var fc=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var uc=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var dc=`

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

`;var hc=`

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

`;var pc=`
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
`;var mc=`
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
`;var gc=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var _c=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var xc=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var vc=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`;var Sc=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`;var Mc=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`;var Ec=`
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
`;var Tc=`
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
`;var bc=`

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
`;var yc=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var Ac=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var Rc=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var wc=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var Cc=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var Pc=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var Lc=`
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
`;var Dc=`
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
`;var Ic=`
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
`;var Nc=`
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
`;var Uc=`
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
`;var Fc=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var Oc=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var Bc=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var Gc=`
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
`;var Hc=`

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
`;var zc=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var Vc=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var kc=`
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
`;var Wc=`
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
`;var Xc=`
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
`;var qc=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Yc=`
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
`;var Kc=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var Zc=`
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
`;var Jc=`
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
`;var $c=`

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
`;var Qc=`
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
`;var jc=`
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
`;var ef=`
#if defined( RE_IndirectDiffuse )

	#if defined( LAMBERT ) || defined( PHONG )

		irradiance += iblIrradiance;

	#endif

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var tf=`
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
`;var rf=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var nf=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var af=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var of=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var sf=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var lf=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var cf=`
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
`;var ff=`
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
`;var uf=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var df=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var hf=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var pf=`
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
`;var mf=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var gf=`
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
`;var _f=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var xf=`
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

`;var vf=`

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
`;var Sf=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Mf=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Ef=`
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
`;var Tf=`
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
`;var bf=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var yf=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var Af=`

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
`;var Rf=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var wf=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Cf=`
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
`;var Pf=`
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var Lf=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var Df=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var If=`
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
`;var Nf=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var Uf=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var Ff=`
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
`;var Of=`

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
`;var Bf=`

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


`;var Gf=`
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
`;var Hf=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var zf=`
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
`;var Vf=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var kf=`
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
`;var Wf=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var Xf=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var qf=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var Yf=`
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
`;var Kf=`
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
`;var Zf=`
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
`;var Jf=`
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
`;var $f=`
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
`;var Qf=`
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
`;var jf=`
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
`;var eu=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,tu=`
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
`;var iu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,ru=`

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
`;var nu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,au=`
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
`;var ou=`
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
`,su=`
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
`;var lu=`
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
`,cu=`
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
`;var fu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,uu=`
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
`;var du=`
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
`,hu=`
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
`;var pu=`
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
`,mu=`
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
`;var gu=`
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
`,_u=`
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
`;var xu=`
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
`,vu=`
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
`;var Su=`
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
`,Mu=`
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
`;var Eu=`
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
`,Tu=`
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
`;var bu=`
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
`,yu=`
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
`;var Au=`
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
`,Ru=`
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
`;var wu=`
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
`,Cu=`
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
`;var Pu=`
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
`,Lu=`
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
`;var Du=`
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
`,Iu=`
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
`;var Oe={alphahash_fragment:ec,alphahash_pars_fragment:tc,alphamap_fragment:ic,alphamap_pars_fragment:rc,alphatest_fragment:nc,alphatest_pars_fragment:ac,aomap_fragment:oc,aomap_pars_fragment:sc,batching_pars_vertex:lc,batching_vertex:cc,begin_vertex:fc,beginnormal_vertex:uc,bsdfs:dc,iridescence_fragment:hc,bumpmap_pars_fragment:pc,clipping_planes_fragment:mc,clipping_planes_pars_fragment:gc,clipping_planes_pars_vertex:_c,clipping_planes_vertex:xc,color_fragment:vc,color_pars_fragment:Sc,color_pars_vertex:Mc,color_vertex:Ec,common:Tc,defaultnormal_vertex:bc,displacementmap_pars_vertex:yc,displacementmap_vertex:Ac,emissivemap_fragment:Rc,emissivemap_pars_fragment:wc,colorspace_fragment:Cc,colorspace_pars_fragment:Pc,envmap_fragment:Lc,envmap_common_pars_fragment:Dc,envmap_pars_fragment:Ic,envmap_pars_vertex:Nc,envmap_physical_pars_fragment:Xc,envmap_vertex:Uc,fog_vertex:Fc,fog_pars_vertex:Oc,fog_fragment:Bc,fog_pars_fragment:Gc,gradientmap_pars_fragment:Hc,lightmap_pars_fragment:zc,lights_lambert_fragment:Vc,lights_lambert_pars_fragment:kc,lights_pars_begin:Wc,lights_toon_fragment:qc,lights_toon_pars_fragment:Yc,lights_phong_fragment:Kc,lights_phong_pars_fragment:Zc,lights_physical_fragment:Jc,lights_physical_pars_fragment:$c,lights_fragment_begin:Qc,lights_fragment_maps:jc,lights_fragment_end:ef,lightprobes_pars_fragment:tf,logdepthbuf_fragment:rf,logdepthbuf_pars_fragment:nf,logdepthbuf_pars_vertex:af,logdepthbuf_vertex:of,map_fragment:sf,map_pars_fragment:lf,map_particle_fragment:cf,map_particle_pars_fragment:ff,metalnessmap_fragment:uf,metalnessmap_pars_fragment:df,morphinstance_vertex:hf,morphcolor_vertex:pf,morphnormal_vertex:mf,morphtarget_pars_vertex:gf,morphtarget_vertex:_f,normal_fragment_begin:xf,normal_fragment_maps:vf,normal_pars_fragment:Sf,normal_pars_vertex:Mf,normal_vertex:Ef,normalmap_pars_fragment:Tf,clearcoat_normal_fragment_begin:bf,clearcoat_normal_fragment_maps:yf,clearcoat_pars_fragment:Af,iridescence_pars_fragment:Rf,opaque_fragment:wf,packing:Cf,premultiplied_alpha_fragment:Pf,project_vertex:Lf,dithering_fragment:Df,dithering_pars_fragment:If,roughnessmap_fragment:Nf,roughnessmap_pars_fragment:Uf,shadowmap_pars_fragment:Ff,shadowmap_pars_vertex:Of,shadowmap_vertex:Bf,shadowmask_pars_fragment:Gf,skinbase_vertex:Hf,skinning_pars_vertex:zf,skinning_vertex:Vf,skinnormal_vertex:kf,specularmap_fragment:Wf,specularmap_pars_fragment:Xf,tonemapping_fragment:qf,tonemapping_pars_fragment:Yf,transmission_fragment:Kf,transmission_pars_fragment:Zf,uv_pars_fragment:Jf,uv_pars_vertex:$f,uv_vertex:Qf,worldpos_vertex:jf,background_vert:eu,background_frag:tu,backgroundCube_vert:iu,backgroundCube_frag:ru,cube_vert:nu,cube_frag:au,depth_vert:ou,depth_frag:su,distance_vert:lu,distance_frag:cu,equirect_vert:fu,equirect_frag:uu,linedashed_vert:du,linedashed_frag:hu,meshbasic_vert:pu,meshbasic_frag:mu,meshlambert_vert:gu,meshlambert_frag:_u,meshmatcap_vert:xu,meshmatcap_frag:vu,meshnormal_vert:Su,meshnormal_frag:Mu,meshphong_vert:Eu,meshphong_frag:Tu,meshphysical_vert:bu,meshphysical_frag:yu,meshtoon_vert:Au,meshtoon_frag:Ru,points_vert:wu,points_frag:Cu,shadow_vert:Pu,shadow_frag:Lu,sprite_vert:Du,sprite_frag:Iu};var me={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}};var mi={basic:{uniforms:kt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:kt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:kt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:kt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:kt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new we(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:kt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:kt([me.points,me.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:kt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:kt([me.common,me.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:kt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:kt([me.sprite,me.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:kt([me.common,me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:kt([me.lights,me.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};mi.physical={uniforms:kt([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Co={r:0,b:0,g:0},Nh=new Ve,Nu=new De;Nu.set(-1,0,0,0,1,0,0,0,1);function Uu(i,e,t,r,n,a){let o=new we(0),s=n===!0?0:1,u,d,_=null,S=0,m=null;function x(p){let b=p.isScene===!0?p.background:null;if(b&&b.isTexture){let v=p.backgroundBlurriness>0;b=e.get(b,v)}return b}function E(p){let b=!1,v=x(p);v===null?f(o,s):v&&v.isColor&&(f(v,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(p,b){let v=x(b);v&&v.isCubeTexture?(d===void 0&&(d=new et(new Ji(1,1,1),new tt({name:"BackgroundCubeMaterial",uniforms:Bi(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,y,c){this.matrixWorld.copyPosition(c.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),d.material.uniforms.envMap.value=v,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Nh.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Nu),d.material.toneMapped=Fe.getTransfer(v.colorSpace)!==Ye,(_!==v||S!==v.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,_=v,S=v.version,m=i.toneMapping),d.layers.enableAll(),p.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(u===void 0&&(u=new et(new Vt(2,2),new tt({name:"BackgroundMaterial",uniforms:Bi(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=v,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=Fe.getTransfer(v.colorSpace)!==Ye,v.matrixAutoUpdate===!0&&v.updateMatrix(),u.material.uniforms.uvTransform.value.copy(v.matrix),(_!==v||S!==v.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,_=v,S=v.version,m=i.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null))}function f(p,b){p.getRGB(Co,vo(i)),t.buffers.color.setClear(Co.r,Co.g,Co.b,b,a)}function l(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,b=1){o.set(p),s=b,f(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(p){s=p,f(o,s)},render:E,addToRenderList:R,dispose:l}}function Fu(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),r={},n=m(null),a=n,o=!1;function s(N,z,F,C,K){let q=!1,O=S(N,C,F,z);a!==O&&(a=O,d(a.object)),q=x(N,C,F,K),q&&E(N,C,F,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(N,z,F,C),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function u(){return i.createVertexArray()}function d(N){return i.bindVertexArray(N)}function _(N){return i.deleteVertexArray(N)}function S(N,z,F,C){let K=C.wireframe===!0,q=r[z.id];q===void 0&&(q={},r[z.id]=q);let O=N.isInstancedMesh===!0?N.id:0,ee=q[O];ee===void 0&&(ee={},q[O]=ee);let V=ee[F.id];V===void 0&&(V={},ee[F.id]=V);let $=V[K];return $===void 0&&($=m(u()),V[K]=$),$}function m(N){let z=[],F=[],C=[];for(let K=0;K<t;K++)z[K]=0,F[K]=0,C[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:F,attributeDivisors:C,object:N,attributes:{},index:null}}function x(N,z,F,C){let K=a.attributes,q=z.attributes,O=0,ee=F.getAttributes();for(let V in ee)if(ee[V].location>=0){let j=K[V],Me=q[V];if(Me===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(Me=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(Me=N.instanceColor)),j===void 0||j.attribute!==Me||Me&&j.data!==Me.data)return!0;O++}return a.attributesNum!==O||a.index!==C}function E(N,z,F,C){let K={},q=z.attributes,O=0,ee=F.getAttributes();for(let V in ee)if(ee[V].location>=0){let j=q[V];j===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(j=N.instanceColor));let Me={};Me.attribute=j,j&&j.data&&(Me.data=j.data),K[V]=Me,O++}a.attributes=K,a.attributesNum=O,a.index=C}function R(){let N=a.newAttributes;for(let z=0,F=N.length;z<F;z++)N[z]=0}function f(N){l(N,0)}function l(N,z){let F=a.newAttributes,C=a.enabledAttributes,K=a.attributeDivisors;F[N]=1,C[N]===0&&(i.enableVertexAttribArray(N),C[N]=1),K[N]!==z&&(i.vertexAttribDivisor(N,z),K[N]=z)}function p(){let N=a.newAttributes,z=a.enabledAttributes;for(let F=0,C=z.length;F<C;F++)z[F]!==N[F]&&(i.disableVertexAttribArray(F),z[F]=0)}function b(N,z,F,C,K,q,O){O===!0?i.vertexAttribIPointer(N,z,F,K,q):i.vertexAttribPointer(N,z,F,C,K,q)}function v(N,z,F,C){R();let K=C.attributes,q=F.getAttributes(),O=z.defaultAttributeValues;for(let ee in q){let V=q[ee];if(V.location>=0){let $=K[ee];if($===void 0&&(ee==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),ee==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),$!==void 0){let j=$.normalized,Me=$.itemSize,Pe=e.get($);if(Pe===void 0)continue;let X=Pe.buffer,le=Pe.type,ge=Pe.bytesPerElement,ne=le===i.INT||le===i.UNSIGNED_INT||$.gpuType===vr;if($.isInterleavedBufferAttribute){let te=$.data,ve=te.isInterleavedBuffer===!0?te.stride:te.itemSize,He=$.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let Se=0;Se<V.locationSize;Se++)l(V.location+Se,te.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Se=0;Se<V.locationSize;Se++)f(V.location+Se);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Se=0;Se<V.locationSize;Se++)b(V.location+Se,Me/V.locationSize,le,j,ve*ge,(He+Me/V.locationSize*Se)*ge,ne)}else{if($.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)l(V.location+te,$.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let te=0;te<V.locationSize;te++)f(V.location+te);i.bindBuffer(i.ARRAY_BUFFER,X);for(let te=0;te<V.locationSize;te++)b(V.location+te,Me/V.locationSize,le,j,Me*ge,Me/V.locationSize*te*ge,ne)}}else if(O!==void 0){let j=O[ee];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(V.location,j);break;case 3:i.vertexAttrib3fv(V.location,j);break;case 4:i.vertexAttrib4fv(V.location,j);break;default:i.vertexAttrib1fv(V.location,j)}}}}p()}function A(){U();for(let N in r){let z=r[N];for(let F in z){let C=z[F];for(let K in C){let q=C[K];for(let O in q)_(q[O].object),delete q[O];delete C[K]}}delete r[N]}}function y(N){if(r[N.id]===void 0)return;let z=r[N.id];for(let F in z){let C=z[F];for(let K in C){let q=C[K];for(let O in q)_(q[O].object),delete q[O];delete C[K]}}delete r[N.id]}function c(N){for(let z in r){let F=r[z];for(let C in F){let K=F[C];if(K[N.id]===void 0)continue;let q=K[N.id];for(let O in q)_(q[O].object),delete q[O];delete K[N.id]}}}function M(N){for(let z in r){let F=r[z],C=N.isInstancedMesh===!0?N.id:0,K=F[C];if(K!==void 0){for(let q in K){let O=K[q];for(let ee in O)_(O[ee].object),delete O[ee];delete K[q]}delete F[C],Object.keys(F).length===0&&delete r[z]}}}function U(){P(),o=!0,a!==n&&(a=n,d(a.object))}function P(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:s,reset:U,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:c,initAttributes:R,enableAttribute:f,disableUnusedAttributes:p}}function Ou(i,e,t){let r;function n(u){r=u}function a(u,d){i.drawArrays(r,u,d),t.update(d,r,1)}function o(u,d,_){_!==0&&(i.drawArraysInstanced(r,u,d,_),t.update(d,r,_))}function s(u,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,u,0,d,0,_);let m=0;for(let x=0;x<_;x++)m+=d[x];t.update(m,r,1)}this.setMode=n,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Bu(i,e,t,r){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let c=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(c){return!(c!==Bt&&r.convert(c)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(c){let M=c===Pt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(c!==xt&&c!==bt&&!M&&r.convert(c)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(c){if(c==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";c="mediump"}return c==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",_=u(d);_!==d&&(Ae("WebGLRenderer:",d,"not supported, using",_,"instead."),d=_);let S=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&S===!1;t.reversedDepthBuffer===!0&&S===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&S===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:s,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:S,maxTextures:x,maxVertexTextures:E,maxTextureSize:R,maxCubemapSize:f,maxAttributes:l,maxVertexUniforms:p,maxVaryings:b,maxFragmentUniforms:v,maxSamples:A,samples:y}}function Gu(i){let e=this,t=null,r=0,n=!1,a=!1,o=new ri,s=new De,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(S,m){let x=S.length!==0||m||r!==0||n;return n=m,r=S.length,x},this.beginShadows=function(){a=!0,_(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(S,m){t=_(S,m,0)},this.setState=function(S,m,x){let E=S.clippingPlanes,R=S.clipIntersection,f=S.clipShadows,l=i.get(S);if(!n||E===null||E.length===0||a&&!f)a?_(null):d();else{let p=a?0:r,b=p*4,v=l.clippingState||null;u.value=v,v=_(E,m,b,x);for(let A=0;A!==b;++A)v[A]=t[A];l.clippingState=v,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=p}};function d(){u.value!==t&&(u.value=t,u.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(S,m,x,E){let R=S!==null?S.length:0,f=null;if(R!==0){if(f=u.value,E!==!0||f===null){let l=x+R*4,p=m.matrixWorldInverse;s.getNormalMatrix(p),(f===null||f.length<l)&&(f=new Float32Array(l));for(let b=0,v=x;b!==R;++b,v+=4)o.copy(S[b]).applyMatrix4(p,s),o.normal.toArray(f,v),f[v+3]=o.constant}u.value=f,u.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,f}}var $i=class extends gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},n=[r,r,r,r,r,r];this.texture=new Zr(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ji(5,5,5),a=new tt({name:"CubemapFromEquirect",uniforms:Bi(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:lt,blending:yi});a.uniforms.tEquirect.value=t;let o=new et(n,a),s=t.minFilter;return t.minFilter===Qt&&(t.minFilter=pt),new _r(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,r=!0,n=!0){let a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,r,n);e.setRenderTarget(a)}};var Hu=256,Uh=3,Fh=20,Wu=256,Xu=16,Oh=3,Bh=new I,Gh=new we,na=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _r(1,10,null),this._boxMesh=new et(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,n=100,a={}){let{size:o=256,position:s=Bh}=a,u=this._renderer;this._setSize(o);let d=this._allocateTarget(),_=this._getSourceTarget(!0);t>0&&(_.texture.mipmapsAutoUpdate=!1);let S=u.autoClear,m=u.autoClearColor,x=u.autoClearDepth,E=u.autoClearStencil,R=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,R===null&&(e.background=u.getClearColor(Gh));let f=new _r(r,n,_);return f.position.copy(s),f.update(u,e),u.autoClear=S,u.autoClearColor=m,u.autoClearDepth=x,u.autoClearStencil=E,e.background=R,t>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hu,Tl(e))}_fromTexture(e,t){e.mapping===Ai||e.mapping===Wi?this._setSize(e.image.length===0?Hu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){let e=this._cubeSize,t=zu(e,!1,!1),r=Math.log2(e)-Uh;for(let n=0;n<=r;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=zu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){let n=this._boxMesh,a=this._cubeCamera;n.material=r,a.renderTarget=e,a.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),a.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ai||e.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hh(),this._integrationMaterial=zh());let t=this._cubeSize,r=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Xu);for(let o=0;o<=r;o++){let s=i.lodToRoughness(o,r);if(o>r-Oh)a.roughness.value=s,this._renderCube(e,o,this._integrationMaterial);else{let u=s>0?Math.log2(t)+.5*Math.log2(6/(Wu*Math.pow(s,4)))+.5:0;n.roughness.value=s,n.lodBias.value=u,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vh());let r=this._blurMaterial,n=r.uniforms,a=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=a.texture,this._renderCube(e,0,r),n.envMap.value=e.texture,this._renderCube(a,0,r)}};function zu(i,e,t){return new $i(i,{minFilter:Qt,generateMipmaps:e,type:Pt,colorSpace:ar,depthBuffer:t})}function aa(i,e,t){return new tt({name:i,uniforms:e,vertexShader:Oe.cube_vert,fragmentShader:t,side:lt,blending:yi,depthTest:!1,depthWrite:!1})}function Hh(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wu}u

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
	`)}function zh(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xu}},`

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
	`)}function Vh(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fh}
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
	`)}function Vu(){return aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ku(){return aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qu(i){let e=new WeakMap,t=new WeakMap,r=null;function n(m,x=!1){return m==null?null:x?o(m):a(m)}function a(m){if(m&&m.isTexture){let x=m.mapping;if(x===Ea||x===Ta)if(e.has(m)){let E=e.get(m).texture;return s(E,m.mapping)}else{let E=m.image;if(E&&E.height>0){let R=new $i(E.height);return R.fromEquirectangularTexture(i,m),e.set(m,R),m.addEventListener("dispose",d),s(R.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let x=m.mapping,E=x===Ea||x===Ta,R=x===Ai||x===Wi;if(E||R){let f=t.get(m),l=f!==void 0?f.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==l)return r===null&&(r=new na(i)),f=E?r.fromEquirectangular(m,f):r.fromCubemap(m,f),f.texture.pmremVersion=m.pmremVersion,t.set(m,f),f.texture;if(f!==void 0)return f.texture;{let p=m.image;return E&&p&&p.height>0||R&&p&&u(p)?(r===null&&(r=new na(i)),f=E?r.fromEquirectangular(m):r.fromCubemap(m),f.texture.pmremVersion=m.pmremVersion,t.set(m,f),m.addEventListener("dispose",_),f.texture):null}}}return m}function s(m,x){return x===Ea?m.mapping=Ai:x===Ta&&(m.mapping=Wi),m}function u(m){let x=0,E=6;for(let R=0;R<E;R++)m[R]!==void 0&&x++;return x===E}function d(m){let x=m.target;x.removeEventListener("dispose",d);let E=e.get(x);E!==void 0&&(e.delete(x),E.dispose())}function _(m){let x=m.target;x.removeEventListener("dispose",_);let E=t.get(x);E!==void 0&&(t.delete(x),E.dispose())}function S(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:n,dispose:S}}function Yu(i){let e={};function t(r){if(e[r]!==void 0)return e[r];let n=i.getExtension(r);return e[r]=n,n}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){let n=t(r);return n===null&&ko("WebGLRenderer: "+r+" extension not supported."),n}}}function Ku(i,e,t,r){let n={},a=new WeakMap,o=new FinalizationRegistry(E=>delete n[E]);function s(E){u(E.target)}function u(E){E.index!==null&&e.remove(E.index);for(let f in E.attributes)e.remove(E.attributes[f]);E.removeEventListener("dispose",s),delete n[E.id],o.unregister(E);let R=a.get(E);R&&(e.remove(R),a.delete(E)),r.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function d(E,R){return n[R.id]!==void 0||(R.addEventListener("dispose",s),n[R.id]=new WeakRef(R),o.register(R,R.id,R),t.memory.geometries++),R}function _(E){let R=E.attributes;for(let f in R)e.update(R[f],i.ARRAY_BUFFER)}function S(E){let R=E.index,f=E.attributes.position,l=0;if(f===void 0)return;let p=R!==null?R.array.length:f.array.length/3-1,b=f.count>=65535?zr:Hr,v=new b(Math.ceil(p/3)*6,1),A=v.array;if(R!==null){let c=R.array;l=R.version;for(let M=0,U=0;M<p;M+=3){let P=c[M+0],N=c[M+1],z=c[M+2];A[U++]=P,A[U++]=N,A[U++]=N,A[U++]=z,A[U++]=z,A[U++]=P}}else{l=f.version;for(let c=0,M=0;c<p;c+=3){let U=c+0,P=c+1,N=c+2;A[M++]=U,A[M++]=P,A[M++]=P,A[M++]=N,A[M++]=N,A[M++]=U}}v.version=l;let y=a.get(E);y&&e.remove(y),a.set(E,v)}function m(E){let R=a.get(E);if(R){let f=E.index;f!==null&&R.version<f.version&&S(E)}else S(E);return a.get(E)}function x(){for(let E in n){let R=n[E].deref();R!==void 0&&u(R)}}return{get:d,update:_,getWireframeAttribute:m,dispose:x}}function Zu(i,e,t){let r;function n(S){r=S}let a,o;function s(S){a=S.type,o=S.bytesPerElement}function u(S,m){i.drawElements(r,m,a,S*o),t.update(m,r,1)}function d(S,m,x){x!==0&&(i.drawElementsInstanced(r,m,a,S*o,x),t.update(m,r,x))}function _(S,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,m,0,a,S,0,x);let R=0;for(let f=0;f<x;f++)R+=m[f];t.update(R,r,1)}this.setMode=n,this.setIndex=s,this.render=u,this.renderInstances=d,this.renderMultiDraw=_}function Ju(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,o,s){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=s*(a/3);break;case i.LINES:t.lines+=s*(a/2);break;case i.LINE_STRIP:t.lines+=s*(a-1);break;case i.LINE_LOOP:t.lines+=s*a;break;case i.POINTS:t.points+=s*a;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:r}}function $u(i,e,t){let r=new WeakMap,n=new $e;function a(o,s,u){let d=o.morphTargetInfluences,_=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,S=_!==void 0?_.length:0,m=r.get(s);if(m===void 0||m.count!==S){let U=function(){c.dispose(),r.delete(s),s.removeEventListener("dispose",U)};m!==void 0&&m.texture.dispose();let x=s.morphAttributes.position!==void 0,E=s.morphAttributes.normal!==void 0,R=s.morphAttributes.color!==void 0,f=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],p=s.morphAttributes.color||[],b=0;x===!0&&(b=1),E===!0&&(b=2),R===!0&&(b=3);let v=s.attributes.position.count*b,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*A*4*S),c=new Ir(y,v,A,S);c.type=bt,c.needsUpdate=!0;let M=b*4;for(let P=0;P<S;P++){let N=f[P],z=l[P],F=p[P],C=v*A*4*P;for(let K=0;K<N.count;K++){let q=K*M;x===!0&&(n.fromBufferAttribute(N,K),y[C+q+0]=n.x,y[C+q+1]=n.y,y[C+q+2]=n.z,y[C+q+3]=0),E===!0&&(n.fromBufferAttribute(z,K),y[C+q+4]=n.x,y[C+q+5]=n.y,y[C+q+6]=n.z,y[C+q+7]=0),R===!0&&(n.fromBufferAttribute(F,K),y[C+q+8]=n.x,y[C+q+9]=n.y,y[C+q+10]=n.z,y[C+q+11]=F.itemSize===4?n.w:1)}}m={count:S,texture:c,size:new Ee(v,A)},r.set(s,m),s.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let x=0;for(let R=0;R<d.length;R++)x+=d[R];let E=s.morphTargetsRelative?1:1-x;u.getUniforms().setValue(i,"morphTargetBaseInfluence",E),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:a}}function Qu(i,e,t,r,n){let a=new WeakMap;function o(d){let _=n.render.frame,S=d.geometry,m=e.get(d,S);if(a.get(m)!==_&&(e.update(m),a.set(m,_)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),a.get(d)!==_&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),a.set(d,_))),d.isSkinnedMesh){let x=d.skeleton;a.get(x)!==_&&(x.update(),a.set(x,_))}return m}function s(){a=new WeakMap}function u(d){let _=d.target;_.removeEventListener("dispose",u),r.releaseStatesOfObject(_),t.remove(_.instanceMatrix),_.instanceColor!==null&&t.remove(_.instanceColor)}return{update:o,dispose:s}}var kh={[ma]:"LINEAR_TONE_MAPPING",[ga]:"REINHARD_TONE_MAPPING",[_a]:"CINEON_TONE_MAPPING",[xa]:"ACES_FILMIC_TONE_MAPPING",[Sa]:"AGX_TONE_MAPPING",[Ma]:"NEUTRAL_TONE_MAPPING",[va]:"CUSTOM_TONE_MAPPING"};function ju(i,e,t,r,n,a){let o=new gt(e,t,{type:i,depthBuffer:n,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,u=null,d=null,_=new nt;_.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let S=new So({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new et(_,S),x=new Gi(-1,1,1,-1,0,1),E=null,R=null,f=!1,l,p=null,b=[],v=!1;this.setSize=function(A,y){o.setSize(A,y),s!==null&&s.setSize(A,y),u!==null&&u.setSize(A,y);for(let c=0;c<b.length;c++){let M=b[c];M.setSize&&M.setSize(A,y)}},this.setEffects=function(A){b=A,v=b.length>0&&b[0].isRenderPass===!0;let y=o.width,c=o.height;b.length>0&&s===null&&(s=new gt(y,c,{type:Pt,depthBuffer:!1,stencilBuffer:!1}),u=new gt(y,c,{type:Pt,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&b.some(U=>U.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&d===null&&(d=new zt(y,c),a===!0&&(d.format=jt,d.type=xi)),o.dispose(),o.depthTexture=M?d:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let U=0;U<b.length;U++){let P=b[U];P.setSize&&P.setSize(y,c),M&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(d)}},this.begin=function(A,y){if(f||A.toneMapping===$t&&b.length===0)return!1;if(p=y,y!==null){let c=y.width,M=y.height;(o.width!==c||o.height!==M)&&this.setSize(c,M)}return v===!1&&A.setRenderTarget(o),l=A.toneMapping,A.toneMapping=$t,!0},this.hasRenderPass=function(){return v},this.end=function(A,y){A.toneMapping=l,f=!0;let c=o,M=s;for(let U=0;U<b.length;U++){let P=b[U];P.enabled!==!1&&(P.render(A,M,c,y),P.needsSwap!==!1&&(c=M,M=M===s?u:s))}if(E!==A.outputColorSpace||R!==A.toneMapping){E=A.outputColorSpace,R=A.toneMapping,S.defines={},Fe.getTransfer(E)===Ye&&(S.defines.SRGB_TRANSFER="");let U=kh[R];U&&(S.defines[U]=""),S.needsUpdate=!0}S.uniforms.tDiffuse.value=c.texture,A.setRenderTarget(p),A.render(m,x),p=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),u!==null&&u.dispose(),_.dispose(),S.dispose()}}var od=new ct,sd=new zt(1,1),ld=new Jr(1),cd=new Ir,fd=new za,ud=new Zr,ed=[],td=[],id=new Float32Array(16),rd=new Float32Array(9),nd=new Float32Array(4);function on(i,e,t){let r=i[0];if(r<=0||r>0)return i;let n=e*t,a=ed[n];if(a===void 0&&(a=new Float32Array(n),ed[n]=a),e!==0){r.toArray(a,0);for(let o=1,s=0;o!==e;++o)s+=t,i[o].toArray(a,s)}return a}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,r=i.length;t<r;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,r=e.length;t<r;t++)i[t]=e[t]}function Po(i,e){let t=td[e];t===void 0&&(t=new Int32Array(e),td[e]=t);for(let r=0;r!==e;++r)t[r]=i.allocateTextureUnit();return t}function Wh(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xh(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function qh(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function Yh(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function Kh(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(yt(t,r))return;nd.set(r),i.uniformMatrix2fv(this.addr,!1,nd),At(t,r)}}function Zh(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(yt(t,r))return;rd.set(r),i.uniformMatrix3fv(this.addr,!1,rd),At(t,r)}}function Jh(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(yt(t,r))return;id.set(r),i.uniformMatrix4fv(this.addr,!1,id),At(t,r)}}function $h(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qh(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function jh(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function tp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function rp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function Lo(i){return i.version===0&&(i.compareFunction=Ia,i.needsUpdate=!0),i}function ap(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n);let a;this.type===i.SAMPLER_2D_SHADOW?a=Lo(sd):a=od,t.setTexture2D(e||a,n)}function op(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTexture3D(e||fd,n)}function sp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Lo(ld):a=ud,t.setTextureCube(e||a,n)}function lp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTexture2DArray(e||cd,n)}function cp(i){switch(i){case 5126:return Wh;case 35664:return Xh;case 35665:return qh;case 35666:return Yh;case 35674:return Kh;case 35675:return Zh;case 35676:return Jh;case 5124:case 35670:return $h;case 35667:case 35671:return Qh;case 35668:case 35672:return jh;case 35669:case 35673:return ep;case 5125:return tp;case 36294:return ip;case 36295:return rp;case 36296:return np;case 35678:case 36198:case 36298:case 36306:case 35682:return ap;case 35679:case 36299:case 36307:return op;case 35680:case 36300:case 36308:case 36293:return sp;case 36289:case 36303:case 36311:case 36292:return lp}}function fp(i,e){i.uniform1fv(this.addr,e)}function up(i,e){let t=on(e,this.size,2);i.uniform2fv(this.addr,t)}function dp(i,e){let t=on(e,this.size,3);i.uniform3fv(this.addr,t)}function hp(i,e){let t=on(e,this.size,4);i.uniform4fv(this.addr,t)}function pp(i,e){let t=on(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mp(i,e){let t=on(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gp(i,e){let t=on(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _p(i,e){i.uniform1iv(this.addr,e)}function xp(i,e){i.uniform2iv(this.addr,e)}function vp(i,e){i.uniform3iv(this.addr,e)}function Sp(i,e){i.uniform4iv(this.addr,e)}function Mp(i,e){i.uniform1uiv(this.addr,e)}function Ep(i,e){i.uniform2uiv(this.addr,e)}function Tp(i,e){i.uniform3uiv(this.addr,e)}function bp(i,e){i.uniform4uiv(this.addr,e)}function yp(i,e,t){let r=this.cache,n=e.length,a=Po(t,n);yt(r,a)||(i.uniform1iv(this.addr,a),At(r,a));let o;this.type===i.SAMPLER_2D_SHADOW?o=Lo(sd):o=od;for(let s=0;s!==n;++s)t.setTexture2D(e[s]||o,a[s])}function Ap(i,e,t){let r=this.cache,n=e.length,a=Po(t,n);yt(r,a)||(i.uniform1iv(this.addr,a),At(r,a));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||fd,a[o])}function Rp(i,e,t){let r=this.cache,n=e.length,a=Po(t,n);yt(r,a)||(i.uniform1iv(this.addr,a),At(r,a));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Lo(ld):o=ud;for(let s=0;s!==n;++s)t.setTextureCube(e[s]||o,a[s])}function wp(i,e,t){let r=this.cache,n=e.length,a=Po(t,n);yt(r,a)||(i.uniform1iv(this.addr,a),At(r,a));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||cd,a[o])}function Cp(i){switch(i){case 5126:return fp;case 35664:return up;case 35665:return dp;case 35666:return hp;case 35674:return pp;case 35675:return mp;case 35676:return gp;case 5124:case 35670:return _p;case 35667:case 35671:return xp;case 35668:case 35672:return vp;case 35669:case 35673:return Sp;case 5125:return Mp;case 36294:return Ep;case 36295:return Tp;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return Rp;case 36289:case 36303:case 36311:case 36292:return wp}}var hs=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=cp(t.type)}},ps=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cp(t.type)}},ms=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let n=this.seq;for(let a=0,o=n.length;a!==o;++a){let s=n[a];s.setValue(e,t[s.id],r)}}},ds=/(\w+)(\])?(\[|\.)?/g;function ad(i,e){i.seq.push(e),i.map[e.id]=e}function Pp(i,e,t){let r=i.name,n=r.length;for(ds.lastIndex=0;;){let a=ds.exec(r),o=ds.lastIndex,s=a[1],u=a[2]==="]",d=a[3];if(u&&(s=s|0),d===void 0||d==="["&&o+2===n){ad(t,d===void 0?new hs(s,i,e):new ps(s,i,e));break}else{let S=t.map[s];S===void 0&&(S=new ms(s),ad(t,S)),t=S}}}var Qi=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){let s=e.getActiveUniform(t,o),u=e.getUniformLocation(t,s.name);Pp(s,u,this)}let n=[],a=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):a.push(o);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,r,n){let a=this.map[t];a!==void 0&&a.setValue(e,r,n)}setOptional(e,t,r){let n=t[r];n!==void 0&&this.setValue(e,r,n)}static upload(e,t,r,n){for(let a=0,o=t.length;a!==o;++a){let s=t[a],u=r[s.id];u.needsUpdate!==!1&&s.setValue(e,u.value,n)}}static seqWithValue(e,t){let r=[];for(let n=0,a=e.length;n!==a;++n){let o=e[n];o.id in t&&r.push(o)}return r}};function gs(i,e,t){let r=i.createShader(e);return i.shaderSource(r,t),i.compileShader(r),r}var Lp=37297,Dp=0;function Ip(i,e){let t=i.split(`
`),r=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=n;o<a;o++){let s=o+1;r.push(`${s===e?">":" "} ${s}: ${t[o]}`)}return r.join(`
`)}var dd=new De;function Np(i){Fe._getMatrix(dd,Fe.workingColorSpace,i);let e=`mat3( ${dd.elements.map(t=>t.toFixed(4))} )`;switch(Fe.getTransfer(i)){case or:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hd(i,e,t){let r=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(r&&a==="")return"";let o=/ERROR: 0:(\d+)/.exec(a);if(o){let s=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+Ip(i.getShaderSource(e),s)}else return a}function Up(i,e){let t=Np(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fp={[ma]:"Linear",[ga]:"Reinhard",[_a]:"Cineon",[xa]:"ACESFilmic",[Sa]:"AgX",[Ma]:"Neutral",[va]:"Custom"};function Op(i,e){let t=Fp[e];return t===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Do=new I;function Bp(){Fe.getLuminanceCoefficients(Do);let i=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function Hp(i){let e=[];for(let t in i){let r=i[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function zp(i,e){let t={},r=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){let a=i.getActiveAttrib(e,n),o=a.name,s=1;a.type===i.FLOAT_MAT2&&(s=2),a.type===i.FLOAT_MAT3&&(s=3),a.type===i.FLOAT_MAT4&&(s=4),t[o]={type:a.type,location:i.getAttribLocation(e,o),locationSize:s}}return t}function oa(i){return i!==""}function pd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function md(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vp=/^[ \t]*#include +<([\w\d./]+)>/gm;function _s(i){return i.replace(Vp,kp)}function kp(i,e){let t=Oe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _s(t)}var Wp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(i){return i.replace(Wp,Xp)}function Xp(i,e,t,r){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function _d(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var qp={[xr]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function Yp(i){return qp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kp={[Wi]:"ENVMAP_MODE_REFRACTION"};function Zp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jp={[pa]:"ENVMAP_BLENDING_MULTIPLY",[al]:"ENVMAP_BLENDING_MIX",[ol]:"ENVMAP_BLENDING_ADD"};function $p(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jp[i.combine]||"ENVMAP_BLENDING_NONE"}function xd(i,e,t,r){let n=i.getContext(),a=t.defines,o=t.vertexShader,s=t.fragmentShader,u=Yp(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=Zp(t),S=$p(t),m=Gp(t),x=Hp(a),E=n.createProgram(),R,f,l=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(oa).join(`
`),R.length>0&&(R+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(oa).join(`
`),f.length>0&&(f+=`
`)):(R=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),f=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+_:"",t.envMap?"#define "+S:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$t?"#define TONE_MAPPING":"",t.toneMapping!==$t?Oe.tonemapping_pars_fragment:"",t.toneMapping!==$t?Op("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Up("linearToOutputTexel",t.outputColorSpace),Bp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=_s(o),o=pd(o,t),o=md(o,t),s=_s(s),s=pd(s,t),s=md(s,t),o=gd(o),s=gd(s),t.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,R=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,f=["#define varying in",t.glslVersion===Vo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let p=l+R+o,b=l+f+s,v=gs(n,n.VERTEX_SHADER,p),A=gs(n,n.FRAGMENT_SHADER,b);n.attachShader(E,v),n.attachShader(E,A),t.index0AttributeName!==void 0?n.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(E,0,"position"),n.linkProgram(E);function y(P){if(i.debug.checkShaderErrors){let N=n.getProgramInfoLog(E)||"",z=n.getShaderInfoLog(v)||"",F=n.getShaderInfoLog(A)||"",C=N.trim(),K=z.trim(),q=F.trim(),O=!0,ee=!0;if(n.getProgramParameter(E,n.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(n,E,v,A);else{let V=hd(n,v,"vertex"),$=hd(n,A,"fragment");We("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(E,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+V+`
`+$)}else C!==""?Ae("WebGLProgram: Program Info Log:",C):(K===""||q==="")&&(ee=!1);ee&&(P.diagnostics={runnable:O,programLog:C,vertexShader:{log:K,prefix:R},fragmentShader:{log:q,prefix:f}})}n.deleteShader(v),n.deleteShader(A),c=new Qi(n,E),M=zp(n,E)}let c;this.getUniforms=function(){return c===void 0&&y(this),c};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=n.getProgramParameter(E,Lp)),U},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dp++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=v,this.fragmentShader=A,this}var Qp=0,Io=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(r)===!1&&(n.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new xs(e),t.set(e,r)),r}},xs=class{constructor(e){this.id=Qp++,this.code=e,this.usedTimes=0}};function jp(i){return i===ei||i===rr||i===nr}function vd(i,e,t,r,n,a){let o=new bl,s=new Io,u=new Set,d=[],_=new Map,S=r.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(c){return u.add(c),c===0?"uv":`uv${c}`}function E(c,M,U,P,N,z){let F=P.fog,C=N.geometry,K=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?P.environment:null,q=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap,O=e.get(c.envMap||K,q),ee=m[c.type],V=r.precision;c.precision!==null&&(V=r.getMaxPrecision(c.precision),V!==c.precision&&Ae("WebGLProgram.getParameters:",c.precision,"not supported, using",V,"instead."));let $=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,j=$!==void 0?$.length:0,Me=0;C.morphAttributes.position!==void 0&&(Me=1),C.morphAttributes.normal!==void 0&&(Me=2),C.morphAttributes.color!==void 0&&(Me=3);let Pe,X,le,ge;if(ee){let _e=mi[ee];Pe=_e.vertexShader,X=_e.fragmentShader}else{Pe=c.vertexShader,X=c.fragmentShader;let _e=s.getVertexShaderStage(c),je=s.getFragmentShaderStage(c);s.update(c,_e,je),le=_e.id,ge=je.id}let ne=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),ve=N.isInstancedMesh===!0,He=N.isBatchedMesh===!0,Se=!!c.map,ke=!!c.matcap,Ze=!!O,ze=Ze&&O.isPMREMTexture===!0,st=!!c.aoMap,at=!!c.lightMap,_t=!!c.bumpMap&&c.wireframe===!1,it=!!c.normalMap,Zt=!!c.displacementMap,St=!!c.emissiveMap,ai=!!c.metalnessMap,oi=!!c.roughnessMap,si=c.anisotropy>0,D=c.clearcoat>0,li=c.diffuseRoughness>0,ft=c.dispersion>0,ut=c.retroreflectivity>0,pe=c.iridescence>0,Tt=c.sheen>0,Ie=c.transmission>0,Ne=si&&!!c.anisotropyMap,T=D&&!!c.clearcoatMap,h=D&&!!c.clearcoatNormalMap,G=D&&!!c.clearcoatRoughnessMap,ie=li&&!!c.diffuseRoughnessMap,Q=pe&&!!c.iridescenceMap,oe=pe&&!!c.iridescenceThicknessMap,de=Tt&&!!c.sheenColorMap,Y=Tt&&!!c.sheenRoughnessMap,Z=!!c.specularMap,ce=!!c.specularColorMap,w=!!c.specularIntensityMap,J=Ie&&!!c.transmissionMap,W=Ie&&!!c.thicknessMap,fe=!!c.gradientMap,ae=!!c.alphaMap,se=c.alphaTest>0,Ce=!!c.alphaHash,Ge=!!c.extensions,re=$t;c.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(re=i.toneMapping);let Le=ze?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Be={shaderID:ee,shaderType:c.type,shaderName:c.name,vertexShader:Pe,fragmentShader:X,defines:c.defines,customVertexShaderID:le,customFragmentShaderID:ge,isRawShaderMaterial:c.isRawShaderMaterial===!0,glslVersion:c.glslVersion,precision:V,batching:He,batchingColor:He&&N._colorsTexture!==null,instancing:ve,instancingColor:ve&&N.instanceColor!==null,instancingMorph:ve&&N.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!c.alphaToCoverage,map:Se,matcap:ke,envMap:Ze,envMapMode:Ze&&O.mapping,envMapPMREM:ze,envMapMaxLod:ze?Le.length-1:null,envMapSize:ze?Le[0].width:null,aoMap:st,lightMap:at,bumpMap:_t,normalMap:it,displacementMap:Zt,emissiveMap:St,normalMapObjectSpace:it&&c.normalMapType===fl,normalMapTangentSpace:it&&c.normalMapType===zn,packedNormalMap:it&&c.normalMapType===zn&&jp(c.normalMap.format),metalnessMap:ai,roughnessMap:oi,anisotropy:si,anisotropyMap:Ne,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:h,clearcoatRoughnessMap:G,diffuseRoughness:li,diffuseRoughnessMap:ie,dispersion:ft,retroreflection:ut,iridescence:pe,iridescenceMap:Q,iridescenceThicknessMap:oe,sheen:Tt,sheenColorMap:de,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:ce,specularIntensityMap:w,transmission:Ie,transmissionMap:J,thicknessMap:W,gradientMap:fe,opaque:c.transparent===!1&&c.blending===Vi&&c.alphaToCoverage===!1,alphaMap:ae,alphaTest:se,alphaHash:Ce,combine:c.combine,mapUv:Se&&x(c.map.channel),aoMapUv:st&&x(c.aoMap.channel),lightMapUv:at&&x(c.lightMap.channel),bumpMapUv:_t&&x(c.bumpMap.channel),normalMapUv:it&&x(c.normalMap.channel),displacementMapUv:Zt&&x(c.displacementMap.channel),emissiveMapUv:St&&x(c.emissiveMap.channel),metalnessMapUv:ai&&x(c.metalnessMap.channel),roughnessMapUv:oi&&x(c.roughnessMap.channel),anisotropyMapUv:Ne&&x(c.anisotropyMap.channel),clearcoatMapUv:T&&x(c.clearcoatMap.channel),clearcoatNormalMapUv:h&&x(c.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&x(c.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&x(c.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&x(c.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(c.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(c.sheenColorMap.channel),sheenRoughnessMapUv:Y&&x(c.sheenRoughnessMap.channel),specularMapUv:Z&&x(c.specularMap.channel),specularColorMapUv:ce&&x(c.specularColorMap.channel),specularIntensityMapUv:w&&x(c.specularIntensityMap.channel),transmissionMapUv:J&&x(c.transmissionMap.channel),thicknessMapUv:W&&x(c.thicknessMap.channel),alphaMapUv:ae&&x(c.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(it||si),vertexNormals:!!C.attributes.normal,vertexColors:c.vertexColors,vertexAlphas:c.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!C.attributes.uv&&(Se||ae),fog:!!F,useFog:c.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:c.wireframe===!1&&(c.flatShading===!0||C.attributes.normal===void 0&&it===!1&&(c.isMeshLambertMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isMeshPhysicalMaterial)),sizeAttenuation:c.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:te,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:z.filter(_e=>_e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:c.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Se&&c.map.isVideoTexture===!0&&Fe.getTransfer(c.map.colorSpace)===Ye,decodeVideoTextureEmissive:St&&c.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(c.emissiveMap.colorSpace)===Ye,premultipliedAlpha:c.premultipliedAlpha,doubleSided:c.side===Ut,flipSided:c.side===lt,useDepthPacking:c.depthPacking>=0,depthPacking:c.depthPacking||0,index0AttributeName:c.index0AttributeName,extensionClipCullDistance:Ge&&c.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&c.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:c.customProgramCacheKey()};return Be.vertexUv1s=u.has(1),Be.vertexUv2s=u.has(2),Be.vertexUv3s=u.has(3),u.clear(),Be}function R(c){let M=[];if(c.shaderID?M.push(c.shaderID):(M.push(c.customVertexShaderID),M.push(c.customFragmentShaderID)),c.defines!==void 0)for(let U in c.defines)M.push(U),M.push(c.defines[U]);return c.isRawShaderMaterial===!1&&(f(M,c),l(M,c),M.push(i.outputColorSpace)),M.push(c.customProgramCacheKey),M.join()}function f(c,M){c.push(M.precision),c.push(M.outputColorSpace),c.push(M.envMapMode),c.push(M.envMapPMREM),c.push(M.envMapMaxLod),c.push(M.envMapSize),c.push(M.mapUv),c.push(M.alphaMapUv),c.push(M.lightMapUv),c.push(M.aoMapUv),c.push(M.bumpMapUv),c.push(M.normalMapUv),c.push(M.displacementMapUv),c.push(M.emissiveMapUv),c.push(M.metalnessMapUv),c.push(M.roughnessMapUv),c.push(M.anisotropyMapUv),c.push(M.clearcoatMapUv),c.push(M.clearcoatNormalMapUv),c.push(M.clearcoatRoughnessMapUv),c.push(M.diffuseRoughnessMapUv),c.push(M.iridescenceMapUv),c.push(M.iridescenceThicknessMapUv),c.push(M.sheenColorMapUv),c.push(M.sheenRoughnessMapUv),c.push(M.specularMapUv),c.push(M.specularColorMapUv),c.push(M.specularIntensityMapUv),c.push(M.transmissionMapUv),c.push(M.thicknessMapUv),c.push(M.combine),c.push(M.fogExp2),c.push(M.sizeAttenuation),c.push(M.morphTargetsCount),c.push(M.numSunLights),c.push(M.numDirLights),c.push(M.numPointLights),c.push(M.numSpotLights),c.push(M.numSpotLightMaps),c.push(M.numHemiLights),c.push(M.numRectAreaLights),c.push(M.numSunLightShadows),c.push(M.numDirLightShadows),c.push(M.numPointLightShadows),c.push(M.numSpotLightShadows),c.push(M.numSpotLightShadowsWithMaps),c.push(M.numLightProbes),c.push(M.numLightProbeGrids),c.push(M.shadowMapType),c.push(M.toneMapping),c.push(M.numClippingPlanes),c.push(M.numClipIntersection),c.push(M.depthPacking)}function l(c,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),c.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),c.push(o.mask)}function p(c){let M=m[c.type],U;if(M){let P=mi[M];U=ql.clone(P.uniforms)}else U=c.uniforms;return U}function b(c,M){let U=_.get(M);return U!==void 0?++U.usedTimes:(U=new xd(i,M,c,n),d.push(U),_.set(M,U)),U}function v(c){if(--c.usedTimes===0){let M=d.indexOf(c);d[M]=d[d.length-1],d.pop(),_.delete(c.cacheKey),c.destroy()}}function A(c){s.remove(c)}function y(){s.dispose()}return{getParameters:E,getProgramCacheKey:R,getUniforms:p,acquireProgram:b,releaseProgram:v,releaseShaderCache:A,programs:d,dispose:y}}function Sd(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let s=i.get(o);return s===void 0&&(s={},i.set(o,s)),s}function r(o){i.delete(o)}function n(o,s,u){i.get(o)[s]=u}function a(){i=new WeakMap}return{has:e,get:t,remove:r,update:n,dispose:a}}function em(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Md(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ed(){let i=[],e=0,t=[],r=[],n=[];function a(){e=0,t.length=0,r.length=0,n.length=0}function o(m){let x=0;return m.isInstancedMesh&&(x+=2),m.isSkinnedMesh&&(x+=1),x}function s(m,x,E,R,f,l){let p=i[e];return p===void 0?(p={id:m.id,object:m,geometry:x,material:E,materialVariant:o(m),groupOrder:R,renderOrder:m.renderOrder,z:f,group:l},i[e]=p):(p.id=m.id,p.object=m,p.geometry=x,p.material=E,p.materialVariant=o(m),p.groupOrder=R,p.renderOrder=m.renderOrder,p.z=f,p.group=l),e++,p}function u(m,x,E,R,f,l,p){p.reversedDepth===!0&&(f=-f);let b=s(m,x,E,R,f,l);E.transmission>0?r.push(b):E.transparent===!0?n.push(b):t.push(b)}function d(m,x,E,R,f,l){let p=s(m,x,E,R,f,l);E.transmission>0?r.unshift(p):E.transparent===!0?n.unshift(p):t.unshift(p)}function _(m,x){t.length>1&&t.sort(m||em),r.length>1&&r.sort(x||Md),n.length>1&&n.sort(x||Md)}function S(){for(let m=e,x=i.length;m<x;m++){let E=i[m];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:n,init:a,push:u,unshift:d,finish:S,sort:_}}function Td(){let i=new WeakMap;function e(r,n){let a=i.get(r),o;return a===void 0?(o=new Ed,i.set(r,[o])):n>=a.length?(o=new Ed,a.push(o)):o=a[n],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function tm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new we};break;case"SpotLight":t={position:new I,direction:new I,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function im(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rm=0;function nm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bd(i){let e=new tm,t=im(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new I);let n=new I,a=new Ve,o=new Ve;function s(d){let _=0,S=0,m=0;for(let z=0;z<9;z++)r.probe[z].set(0,0,0);let x=0,E=0,R=0,f=0,l=0,p=0,b=0,v=0,A=0,y=0,c=0,M=0,U=0,P=0;d.sort(nm);for(let z=0,F=d.length;z<F;z++){let C=d[z],K=C.color,q=C.intensity,O=C.distance,ee=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ei?ee=C.shadow.map.texture:ee=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)_+=K.r*q,S+=K.g*q,m+=K.b*q;else if(C.isLightProbe){for(let V=0;V<9;V++)r.probe[V].addScaledVector(C.sh.coefficients[V],q);P++}else if(C.isSunLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,j=t.get(C);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),r.sunShadow[E]=j,r.sunShadowMap[E]=ee;let Me=$.getViewportCount();for(let Pe=0;Pe<Me;Pe++)r.sunShadowMatrix[R+Pe]=$.getMatrix(Pe),r.sunShadowCascade[R+Pe]=$._cascadeData[Pe];R+=Me,E++}r.sun[x]=V,x++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,j=t.get(C);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,r.directionalShadow[f]=j,r.directionalShadowMap[f]=ee,r.directionalShadowMatrix[f]=C.shadow.matrix,A++}r.directional[f]=V,f++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(K).multiplyScalar(q),V.distance=O,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,r.spot[p]=V;let $=C.shadow;if(C.map&&(r.spotLightMap[M]=C.map,M++,$.updateMatrices(C),C.castShadow&&U++),r.spotLightMatrix[p]=$.matrix,C.castShadow){let j=t.get(C);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,r.spotShadow[p]=j,r.spotShadowMap[p]=ee,c++}p++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(K).multiplyScalar(q),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),r.rectArea[b]=V,b++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let $=C.shadow,j=t.get(C);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,r.pointShadow[l]=j,r.pointShadowMap[l]=ee,r.pointShadowMatrix[l]=C.shadow.matrix,y++}r.point[l]=V,l++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(q),V.groundColor.copy(C.groundColor).multiplyScalar(q),r.hemi[v]=V,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=me.LTC_FLOAT_1,r.rectAreaLTC2=me.LTC_FLOAT_2):(r.rectAreaLTC1=me.LTC_HALF_1,r.rectAreaLTC2=me.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=S,r.ambient[2]=m;let N=r.hash;(N.sunLength!==x||N.directionalLength!==f||N.pointLength!==l||N.spotLength!==p||N.rectAreaLength!==b||N.hemiLength!==v||N.numSunShadows!==E||N.numDirectionalShadows!==A||N.numPointShadows!==y||N.numSpotShadows!==c||N.numSpotMaps!==M||N.numLightProbes!==P)&&(r.sun.length=x,r.directional.length=f,r.spot.length=p,r.rectArea.length=b,r.point.length=l,r.hemi.length=v,r.sunShadow.length=E,r.sunShadowMap.length=E,r.sunShadowMatrix.length=R,r.sunShadowCascade.length=R,r.directionalShadow.length=A,r.directionalShadowMap.length=A,r.directionalShadowMatrix.length=A,r.pointShadow.length=y,r.pointShadowMap.length=y,r.pointShadowMatrix.length=y,r.spotShadow.length=c,r.spotShadowMap.length=c,r.spotLightMatrix.length=c+M-U,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=P,N.sunLength=x,N.directionalLength=f,N.pointLength=l,N.spotLength=p,N.rectAreaLength=b,N.hemiLength=v,N.numSunShadows=E,N.numDirectionalShadows=A,N.numPointShadows=y,N.numSpotShadows=c,N.numSpotMaps=M,N.numLightProbes=P,r.version=rm++)}function u(d,_){let S=0,m=0,x=0,E=0,R=0,f=0,l=_.matrixWorldInverse;for(let p=0,b=d.length;p<b;p++){let v=d[p];if(v.isSunLight){let A=r.sun[S];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(l),S++}else if(v.isDirectionalLight){let A=r.directional[m];A.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(l),m++}else if(v.isSpotLight){let A=r.spot[E];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(l),A.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(l),E++}else if(v.isRectAreaLight){let A=r.rectArea[R];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(l),o.identity(),a.copy(v.matrixWorld),a.premultiply(l),o.extractRotation(a),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),R++}else if(v.isPointLight){let A=r.point[x];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(l),x++}else if(v.isHemisphereLight){let A=r.hemi[f];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(l),f++}}}return{setup:s,setupView:u,state:r}}function yd(i){let e=new bd(i),t=[],r=[],n=[];function a(S){_.camera=S,t.length=0,r.length=0,n.length=0}function o(S){S.isLightProbeGrid?n.push(S):t.push(S)}function s(S){r.push(S)}function u(){e.setup(t),n.sort((S,m)=>S.priority-m.priority||S.id-m.id)}function d(S){e.setupView(t,S)}let _={lightsArray:t,shadowsArray:r,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:_,setupLights:u,setupLightsView:d,pushLight:o,pushShadow:s}}function Ad(i){let e=new WeakMap;function t(n,a=0){let o=e.get(n),s;return o===void 0?(s=new yd(i),e.set(n,[s])):a>=o.length?(s=new yd(i),o.push(s)):s=o[a],s}function r(){e=new WeakMap}return{get:t,dispose:r}}var Rd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,wd=`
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
`;var om=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],sm=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Cd=new Ve,sa=new I,vs=new I;function Pd(i,e,t){let r=new bi,n=new Ee,a=new Ee,o=new $e,s=new Mo,u=new Eo,d={},_=t.maxTextureSize,S={[ci]:lt,[lt]:ci,[Ut]:Ut},m=new tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Rd,fragmentShader:wd}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let E=new nt;E.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new et(E,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let l=this.type;this.render=function(y,c,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||y.length===0)return;this.type===Is&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let U=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(yi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=l!==this.type;F&&c.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(K=>K.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,K=y.length;C<K;C++){let q=y[C],O=q.shadow;if(O===void 0){Ae("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let ee=O.getFrameExtents();n.multiply(ee),a.copy(O.mapSize),(n.x>_||n.y>_)&&(n.x>_&&(a.x=Math.floor(_/ee.x),n.x=a.x*ee.x,O.mapSize.x=a.x),n.y>_&&(a.y=Math.floor(_/ee.y),n.y=a.y*ee.y,O.mapSize.y=a.y));let V=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||F===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ir){if(q.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new gt(n.x,n.y,{format:ei,type:Pt,minFilter:pt,magFilter:pt,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new zt(n.x,n.y,bt),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=Kt,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=dt,O.map.depthTexture.magFilter=dt}else q.isPointLight?(O.map=new $i(n.x),O.map.depthTexture=new Jr(n.x,Ct)):(O.map=new gt(n.x,n.y),O.map.depthTexture=new zt(n.x,n.y,Ct)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=Kt,this.type===xr?(O.map.depthTexture.compareFunction=V?Da:Cr,O.map.depthTexture.minFilter=pt,O.map.depthTexture.magFilter=pt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=dt,O.map.depthTexture.magFilter=dt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,M);let j=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let Me=0;Me<$;Me++){let Pe=O.getCamera(Me);if(q.isPointLight){let X=O.camera,le=O.matrix,ge=q.distance||X.far;ge!==X.far&&(X.far=ge,X.updateProjectionMatrix()),sa.setFromMatrixPosition(q.matrixWorld),X.position.copy(sa),vs.copy(X.position),vs.add(om[Me]),X.up.copy(sm[Me]),X.lookAt(vs),X.updateMatrixWorld(),le.makeTranslation(-sa.x,-sa.y,-sa.z),Cd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Cd,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(O.map),i.clear());let X=O.getViewport(Me);o.set(a.x*X.x,a.y*X.y,a.x*X.z,a.y*X.w),z.viewport(o)}r=O.getFrustum(Me),v(c,M,Pe,q,j,this.type)}O.isPointLightShadow!==!0&&this.type===ir&&p(O,M),O.needsUpdate=!1}l=this.type,f.needsUpdate=!1,i.setRenderTarget(U,P,N)};function p(y,c){let M=e.update(R);m.defines.VSM_SAMPLES!==y.blurSamples&&(m.defines.VSM_SAMPLES=y.blurSamples,x.defines.VSM_SAMPLES=y.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),y.mapPass===null?y.mapPass=new gt(n.x,n.y,{format:ei,type:Pt}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),m.uniforms.shadow_pass.value=y.map.depthTexture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(c,null,M,m,R,null),x.uniforms.shadow_pass.value=y.mapPass.texture,x.uniforms.resolution.value.set(y.map.width,y.map.height),x.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(c,null,M,x,R,null)}function b(y,c,M,U){let P=null,N=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)P=N;else if(P=M.isPointLight===!0?u:s,i.localClippingEnabled&&c.clipShadows===!0&&Array.isArray(c.clippingPlanes)&&c.clippingPlanes.length!==0||c.displacementMap&&c.displacementScale!==0||c.alphaMap&&c.alphaTest>0||c.map&&c.alphaTest>0||c.alphaToCoverage===!0){let z=P.uuid,F=c.uuid,C=d[z];C===void 0&&(C={},d[z]=C);let K=C[F];K===void 0&&(K=P.clone(),C[F]=K,c.addEventListener("dispose",A)),P=K}if(P.visible=c.visible,P.wireframe=c.wireframe,U===ir?P.side=c.shadowSide!==null?c.shadowSide:c.side:P.side=c.shadowSide!==null?c.shadowSide:S[c.side],P.alphaMap=c.alphaMap,P.alphaTest=c.alphaToCoverage===!0?.5:c.alphaTest,P.map=c.map,P.clipShadows=c.clipShadows,P.clippingPlanes=c.clippingPlanes,P.clipIntersection=c.clipIntersection,P.displacementMap=c.displacementMap,P.displacementScale=c.displacementScale,P.displacementBias=c.displacementBias,P.wireframeLinewidth=c.wireframeLinewidth,P.linewidth=c.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let z=i.properties.get(P);z.light=M}return P}function v(y,c,M,U,P,N){if(y.visible===!1)return;if(y.layers.test(P)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===ir)&&(!y.frustumCulled||y.intersectsFrustum(r))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let C=e.update(y),K=y.material;if(Array.isArray(K)){let q=C.groups;for(let O=0,ee=q.length;O<ee;O++){let V=q[O],$=K[V.materialIndex];if($&&$.visible){let j=b(y,$,U,N);y.onBeforeShadow(i,y,c,M,C,j,V),i.renderBufferDirect(M,null,C,j,y,V),y.onAfterShadow(i,y,c,M,C,j,V)}}}else if(K.visible){let q=b(y,K,U,N);y.onBeforeShadow(i,y,c,M,C,q,null),i.renderBufferDirect(M,null,C,q,y,null),y.onAfterShadow(i,y,c,M,C,q,null)}}let F=y.children;for(let C=0,K=F.length;C<K;C++)v(F[C],c,M,U,P,N)}function A(y){y.target.removeEventListener("dispose",A);for(let M in d){let U=d[M],P=y.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function Ld(i,e){function t(){let w=!1,J=new $e,W=null,fe=new $e(0,0,0,0);return{setMask:function(ae){W!==ae&&!w&&(i.colorMask(ae,ae,ae,ae),W=ae)},setLocked:function(ae){w=ae},setClear:function(ae,se,Ce,Ge,re){re===!0&&(ae*=Ge,se*=Ge,Ce*=Ge),J.set(ae,se,Ce,Ge),fe.equals(J)===!1&&(i.clearColor(ae,se,Ce,Ge),fe.copy(J))},reset:function(){w=!1,W=null,fe.set(-1,0,0,0)}}}function r(){let w=!1,J=!1,W=null,fe=null,ae=null;return{setReversed:function(se){if(J!==se){let Ce=e.get("EXT_clip_control");se?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),J=se;let Ge=ae;ae=null,this.setClear(Ge)}},getReversed:function(){return J},setTest:function(se){se?te(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(se){W!==se&&!w&&(i.depthMask(se),W=se)},setFunc:function(se){if(J&&(se=Sl[se]),fe!==se){switch(se){case Qs:i.depthFunc(i.NEVER);break;case js:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case ln:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case il:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=se}},setLocked:function(se){w=se},setClear:function(se){ae!==se&&(ae=se,J&&(se=1-se),i.clearDepth(se))},reset:function(){w=!1,W=null,fe=null,ae=null,J=!1}}}function n(){let w=!1,J=null,W=null,fe=null,ae=null,se=null,Ce=null,Ge=null,re=null;return{setTest:function(Le){w||(Le?te(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(Le){J!==Le&&!w&&(i.stencilMask(Le),J=Le)},setFunc:function(Le,Be,_e){(W!==Le||fe!==Be||ae!==_e)&&(i.stencilFunc(Le,Be,_e),W=Le,fe=Be,ae=_e)},setOp:function(Le,Be,_e){(se!==Le||Ce!==Be||Ge!==_e)&&(i.stencilOp(Le,Be,_e),se=Le,Ce=Be,Ge=_e)},setLocked:function(Le){w=Le},setClear:function(Le){re!==Le&&(i.clearStencil(Le),re=Le)},reset:function(){w=!1,J=null,W=null,fe=null,ae=null,se=null,Ce=null,Ge=null,re=null}}}let a=new t,o=new r,s=new n,u={},d=new WeakMap,_={},S={},m={},x=new WeakMap,E=[],R=null,f=!1,l=null,p=null,b=null,v=null,A=null,y=null,c=null,M=new we(0,0,0),U=0,P=!1,N=null,z=null,F=null,C=null,K=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ee=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=ee>=1):V.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=ee>=2);let $=null,j={},Me=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),X=new $e().fromArray(Me),le=new $e().fromArray(Pe);function ge(w,J,W,fe){let ae=new Uint8Array(4),se=i.createTexture();i.bindTexture(w,se),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<W;Ce++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(J+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return se}let ne={};ne[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),te(i.DEPTH_TEST),o.setFunc(ln),_t(!1),it(Bo),te(i.CULL_FACE),st(yi);function te(w){_[w]!==!0&&(i.enable(w),_[w]=!0)}function ve(w){_[w]!==!1&&(i.disable(w),_[w]=!1)}function He(w,J){return m[w]!==J?(i.bindFramebuffer(w,J),m[w]=J,w===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=J),w===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Se(w,J){let W=E,fe=!1;if(w){W=x.get(J),W===void 0&&(W=[],x.set(J,W));let ae=w.textures;if(W.length!==ae.length||W[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Ce=ae.length;se<Ce;se++)W[se]=i.COLOR_ATTACHMENT0+se;W.length=ae.length,fe=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,fe=!0);fe&&i.drawBuffers(W)}function ke(w){return R!==w?(i.useProgram(w),R=w,!0):!1}let Ze={[ki]:i.FUNC_ADD,[Us]:i.FUNC_SUBTRACT,[Fs]:i.FUNC_REVERSE_SUBTRACT};Ze[Os]=i.MIN,Ze[Bs]=i.MAX;let ze={[Gs]:i.ZERO,[Hs]:i.ONE,[zs]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[Ys]:i.SRC_ALPHA_SATURATE,[Xs]:i.DST_COLOR,[ks]:i.DST_ALPHA,[Vs]:i.ONE_MINUS_SRC_COLOR,[ha]:i.ONE_MINUS_SRC_ALPHA,[qs]:i.ONE_MINUS_DST_COLOR,[Ws]:i.ONE_MINUS_DST_ALPHA,[Ks]:i.CONSTANT_COLOR,[Zs]:i.ONE_MINUS_CONSTANT_COLOR,[Js]:i.CONSTANT_ALPHA,[$s]:i.ONE_MINUS_CONSTANT_ALPHA};function st(w,J,W,fe,ae,se,Ce,Ge,re,Le){if(w===yi){f===!0&&(ve(i.BLEND),f=!1);return}if(f===!1&&(te(i.BLEND),f=!0),w!==Ns){if(w!==l||Le!==P){if((p!==ki||A!==ki)&&(i.blendEquation(i.FUNC_ADD),p=ki,A=ki),Le)switch(w){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jt:i.blendFunc(i.ONE,i.ONE);break;case Go:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ho:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",w);break}else switch(w){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Go:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ho:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",w);break}b=null,v=null,y=null,c=null,M.set(0,0,0),U=0,l=w,P=Le}return}ae=ae||J,se=se||W,Ce=Ce||fe,(J!==p||ae!==A)&&(i.blendEquationSeparate(Ze[J],Ze[ae]),p=J,A=ae),(W!==b||fe!==v||se!==y||Ce!==c)&&(i.blendFuncSeparate(ze[W],ze[fe],ze[se],ze[Ce]),b=W,v=fe,y=se,c=Ce),(Ge.equals(M)===!1||re!==U)&&(i.blendColor(Ge.r,Ge.g,Ge.b,re),M.copy(Ge),U=re),l=w,P=!1}function at(w,J){w.side===Ut?ve(i.CULL_FACE):te(i.CULL_FACE);let W=w.side===lt;J&&(W=!W),_t(W),w.blending===Vi&&w.transparent===!1?st(yi):st(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),o.setFunc(w.depthFunc),o.setTest(w.depthTest),o.setMask(w.depthWrite),a.setMask(w.colorWrite);let fe=w.stencilWrite;s.setTest(fe),fe&&(s.setMask(w.stencilWriteMask),s.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),s.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),St(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(w){N!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),N=w)}function it(w){w!==Ls?(te(i.CULL_FACE),w!==z&&(w===Bo?i.cullFace(i.BACK):w===Ds?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),z=w}function Zt(w){w!==F&&(O&&i.lineWidth(w),F=w)}function St(w,J,W){w?(te(i.POLYGON_OFFSET_FILL),(C!==J||K!==W)&&(C=J,K=W,o.getReversed()&&(J=-J,W=-W),i.polygonOffset(J,W))):ve(i.POLYGON_OFFSET_FILL)}function ai(w){w?te(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function oi(w){w===void 0&&(w=i.TEXTURE0+q-1),$!==w&&(i.activeTexture(w),$=w)}function si(w,J,W){W===void 0&&($===null?W=i.TEXTURE0+q-1:W=$);let fe=j[W];fe===void 0&&(fe={type:void 0,texture:void 0},j[W]=fe),(fe.type!==w||fe.texture!==J)&&($!==W&&(i.activeTexture(W),$=W),i.bindTexture(w,J||ne[w]),fe.type=w,fe.texture=J)}function D(){let w=j[$];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function li(){try{i.compressedTexImage2D(...arguments)}catch(w){We("WebGLState:",w)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(w){We("WebGLState:",w)}}function ut(){try{i.texSubImage2D(...arguments)}catch(w){We("WebGLState:",w)}}function pe(){try{i.texSubImage3D(...arguments)}catch(w){We("WebGLState:",w)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(w){We("WebGLState:",w)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(w){We("WebGLState:",w)}}function Ne(){try{i.texStorage2D(...arguments)}catch(w){We("WebGLState:",w)}}function T(){try{i.texStorage3D(...arguments)}catch(w){We("WebGLState:",w)}}function h(){try{i.texImage2D(...arguments)}catch(w){We("WebGLState:",w)}}function G(){try{i.texImage3D(...arguments)}catch(w){We("WebGLState:",w)}}function ie(w){return S[w]!==void 0?S[w]:i.getParameter(w)}function Q(w,J){S[w]!==J&&(i.pixelStorei(w,J),S[w]=J)}function oe(w){X.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),X.copy(w))}function de(w){le.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),le.copy(w))}function Y(w,J){let W=d.get(J);W===void 0&&(W=new WeakMap,d.set(J,W));let fe=W.get(w);fe===void 0&&(fe=i.getUniformBlockIndex(J,w.name),i.uniformBlockBinding(J,fe,fe),W.set(w,fe))}function Z(w,J,W){let ae=d.get(J).get(w);u[ae]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,W),u[ae]=W)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),_={},S={},$=null,j={},m={},u={},x=new WeakMap,E=[],R=null,f=!1,l=null,p=null,b=null,v=null,A=null,y=null,c=null,M=new we(0,0,0),U=0,P=!1,N=null,z=null,F=null,C=null,K=null,X.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:te,disable:ve,bindFramebuffer:He,drawBuffers:Se,useProgram:ke,setBlending:st,setMaterial:at,setFlipSided:_t,setCullFace:it,setLineWidth:Zt,setPolygonOffset:St,setScissorTest:ai,activeTexture:oi,bindTexture:si,unbindTexture:D,compressedTexImage2D:li,compressedTexImage3D:ft,texImage2D:h,texImage3D:G,pixelStorei:Q,getParameter:ie,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Ne,texStorage3D:T,texSubImage2D:ut,texSubImage3D:pe,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Ie,scissor:oe,viewport:de,reset:ce}}function Dd(i,e,t,r,n,a,o){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ee,_=new WeakMap,S=new Set,m,x=new WeakMap,E=new Set,R=new FinalizationRegistry(T=>E.delete(T)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(T,h){return f?new OffscreenCanvas(T,h):sr("canvas")}function p(T,h,G){let ie=1,Q=Ne(T);if((Q.width>G||Q.height>G)&&(ie=G/Math.max(Q.width,Q.height)),ie<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let oe=Math.floor(ie*Q.width),de=Math.floor(ie*Q.height);m===void 0&&(m=l(oe,de));let Y=h?l(oe,de):m;return Y.width=oe,Y.height=de,Y.getContext("2d").drawImage(T,0,0,oe,de),Ae("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+oe+"x"+de+")."),Y}else return"data"in T&&Ae("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function b(T){return T.generateMipmaps}function v(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,h,G,ie,Q,oe=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let de;ie&&(de=e.get("EXT_texture_norm16"),de||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=h;if(h===i.RED&&(G===i.FLOAT&&(Y=i.R32F),G===i.HALF_FLOAT&&(Y=i.R16F),G===i.UNSIGNED_BYTE&&(Y=i.R8),G===i.UNSIGNED_SHORT&&de&&(Y=de.R16_EXT),G===i.SHORT&&de&&(Y=de.R16_SNORM_EXT)),h===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.R8UI),G===i.UNSIGNED_SHORT&&(Y=i.R16UI),G===i.UNSIGNED_INT&&(Y=i.R32UI),G===i.BYTE&&(Y=i.R8I),G===i.SHORT&&(Y=i.R16I),G===i.INT&&(Y=i.R32I)),h===i.RG&&(G===i.FLOAT&&(Y=i.RG32F),G===i.HALF_FLOAT&&(Y=i.RG16F),G===i.UNSIGNED_BYTE&&(Y=i.RG8),G===i.UNSIGNED_SHORT&&de&&(Y=de.RG16_EXT),G===i.SHORT&&de&&(Y=de.RG16_SNORM_EXT)),h===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RG8UI),G===i.UNSIGNED_SHORT&&(Y=i.RG16UI),G===i.UNSIGNED_INT&&(Y=i.RG32UI),G===i.BYTE&&(Y=i.RG8I),G===i.SHORT&&(Y=i.RG16I),G===i.INT&&(Y=i.RG32I)),h===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),G===i.UNSIGNED_INT&&(Y=i.RGB32UI),G===i.BYTE&&(Y=i.RGB8I),G===i.SHORT&&(Y=i.RGB16I),G===i.INT&&(Y=i.RGB32I)),h===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),G===i.UNSIGNED_INT&&(Y=i.RGBA32UI),G===i.BYTE&&(Y=i.RGBA8I),G===i.SHORT&&(Y=i.RGBA16I),G===i.INT&&(Y=i.RGBA32I)),h===i.RGB&&(G===i.UNSIGNED_SHORT&&de&&(Y=de.RGB16_EXT),G===i.SHORT&&de&&(Y=de.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),h===i.RGBA){let Z=oe?or:Fe.getTransfer(Q);G===i.FLOAT&&(Y=i.RGBA32F),G===i.HALF_FLOAT&&(Y=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Y=Z===Ye?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&de&&(Y=de.RGBA16_EXT),G===i.SHORT&&de&&(Y=de.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function c(T,h){let G;return T?h===null||h===Ct||h===xi?G=i.DEPTH24_STENCIL8:h===bt?G=i.DEPTH32F_STENCIL8:h===_i&&(G=i.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===Ct||h===xi?G=i.DEPTH_COMPONENT24:h===bt?G=i.DEPTH_COMPONENT32F:h===_i&&(G=i.DEPTH_COMPONENT16),G}function M(T,h){return b(T)===!0||T.isFramebufferTexture&&T.minFilter!==dt&&T.minFilter!==pt?Math.log2(Math.max(h.width,h.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?h.mipmaps.length:1}function U(T){let h=new WeakRef(T);r.get(T).__ref=h,E.add(h),R.register(T,h,h)}function P(T){let h=r.get(T).__ref;h!==void 0&&(E.delete(h),R.unregister(h))}function N(T){F(T.target)}function z(T){C(T.target)}function F(T){T.removeEventListener("dispose",N),P(T),q(T),T.isVideoTexture&&_.delete(T),T.isHTMLTexture&&S.delete(T)}function C(T){T.removeEventListener("dispose",z),P(T),ee(T)}function K(){for(let T of E){let h=T.deref();h!==void 0&&(h.isRenderTarget===!0?C(h):F(h))}E.clear(),S.clear()}function q(T){let h=r.get(T);if(h.__webglInit===void 0)return;let G=T.source,ie=x.get(G);if(ie){let Q=ie[h.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&O(T),Object.keys(ie).length===0&&x.delete(G)}r.remove(T)}function O(T){let h=r.get(T);i.deleteTexture(h.__webglTexture);let G=T.source,ie=x.get(G);delete ie[h.__cacheKey],o.memory.textures--}function ee(T){let h=r.get(T);h.__depthDisposeCallback&&h.__depthDisposeCallback();let G=T.depthTexture;if(G&&G.renderTarget===T&&F(G),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(h.__webglFramebuffer[Q]))for(let oe=0;oe<h.__webglFramebuffer[Q].length;oe++)i.deleteFramebuffer(h.__webglFramebuffer[Q][oe]);else i.deleteFramebuffer(h.__webglFramebuffer[Q]);h.__webglDepthbuffer&&i.deleteRenderbuffer(h.__webglDepthbuffer[Q])}else{if(Array.isArray(h.__webglFramebuffer))for(let Q=0;Q<h.__webglFramebuffer.length;Q++)i.deleteFramebuffer(h.__webglFramebuffer[Q]);else i.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&i.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&i.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let Q=0;Q<h.__webglColorRenderbuffer.length;Q++)h.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(h.__webglColorRenderbuffer[Q]);h.__webglDepthRenderbuffer&&i.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let ie=T.textures;for(let Q=0,oe=ie.length;Q<oe;Q++){let de=r.get(ie[Q]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),r.remove(ie[Q])}r.remove(T)}let V=0;function $(){V=0}function j(){return V}function Me(T){V=T}function Pe(){let T=V;return T>=n.maxTextures&&Ae("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+n.maxTextures),V+=1,T}function X(T){let h=[];return h.push(T.wrapS),h.push(T.wrapT),h.push(T.wrapR||0),h.push(T.magFilter),h.push(T.minFilter),h.push(T.anisotropy),h.push(T.internalFormat),h.push(T.format),h.push(T.type),h.push(T.generateMipmaps),h.push(T.mipmapsAutoUpdate),h.push(T.premultiplyAlpha),h.push(T.flipY),h.push(T.unpackAlignment),h.push(T.colorSpace),h.join()}function le(T,h){let G=r.get(T);if(T.isVideoTexture&&Tt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){let ie=T.image;if(ie===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{at(G,T,h);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+h)}function ge(T,h){let G=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){at(G,T,h);return}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+h)}function ne(T,h){let G=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){at(G,T,h);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+h)}function te(T,h){let G=r.get(T);if(T.version>0&&G.__version!==T.version){_t(G,T,h);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+h)}let ve={[Di]:i.REPEAT,[Yt]:i.CLAMP_TO_EDGE,[cn]:i.MIRRORED_REPEAT},He={[dt]:i.NEAREST,[sl]:i.NEAREST_MIPMAP_NEAREST,[fn]:i.NEAREST_MIPMAP_LINEAR,[pt]:i.LINEAR,[ba]:i.LINEAR_MIPMAP_NEAREST,[Qt]:i.LINEAR_MIPMAP_LINEAR},Se={[dl]:i.NEVER,[Ia]:i.ALWAYS,[hl]:i.LESS,[Cr]:i.LEQUAL,[pl]:i.EQUAL,[Da]:i.GEQUAL,[ml]:i.GREATER,[gl]:i.NOTEQUAL};function ke(T,h){if(h.type===bt&&e.has("OES_texture_float_linear")===!1&&(h.magFilter===pt||h.magFilter===ba||h.magFilter===fn||h.magFilter===Qt||h.minFilter===pt||h.minFilter===ba||h.minFilter===fn||h.minFilter===Qt)&&Ae("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ve[h.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ve[h.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ve[h.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,He[h.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,He[h.minFilter]),h.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Se[h.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===dt||h.minFilter!==fn&&h.minFilter!==Qt||h.type===bt&&e.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||r.get(h).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,n.getMaxAnisotropy())),r.get(h).__currentAnisotropy=h.anisotropy}}}function Ze(T,h){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,h.addEventListener("dispose",N),U(h));let ie=h.source,Q=x.get(ie);Q===void 0&&(Q={},x.set(ie,Q));let oe=X(h);if(oe!==T.__cacheKey){Q[oe]===void 0&&(Q[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[oe].usedTimes++;let de=Q[T.__cacheKey];de!==void 0&&(Q[T.__cacheKey].usedTimes--,de.usedTimes===0&&O(h)),T.__cacheKey=oe,T.__webglTexture=Q[oe].texture}return G}function ze(T,h,G){return Math.floor(Math.floor(T/G)/h)}function st(T,h,G,ie){let oe=T.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,h.width,h.height,G,ie,h.data);else{oe.sort((w,J)=>w.start-J.start);let de=0;for(let w=1;w<oe.length;w++){let J=oe[de],W=oe[w],fe=J.start+J.count,ae=ze(W.start,h.width,4),se=ze(J.start,h.width,4);W.start<=fe+1&&ae===se&&ze(W.start+W.count-1,h.width,4)===ae?J.count=Math.max(J.count,W.start+W.count-J.start):(++de,oe[de]=W)}oe.length=de+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,h.width);for(let w=0,J=oe.length;w<J;w++){let W=oe[w],fe=Math.floor(W.start/4),ae=Math.ceil(W.count/4),se=fe%h.width,Ce=Math.floor(fe/h.width),Ge=ae,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,se,Ce,Ge,re,G,ie,h.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function at(T,h,G){let ie=i.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),h.isData3DTexture&&(ie=i.TEXTURE_3D);let Q=Ze(T,h),oe=h.source;t.bindTexture(ie,T.__webglTexture,i.TEXTURE0+G);let de=r.get(oe);if(oe.version!==de.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let re=Fe.getPrimaries(Fe.workingColorSpace),Le=h.colorSpace===fi?null:Fe.getPrimaries(h.colorSpace),Be=h.colorSpace===fi||re===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,h.unpackAlignment);let Z=p(h.image,!1,n.maxTextureSize);Z=Ie(h,Z);let ce=a.convert(h.format,h.colorSpace),w=a.convert(h.type),J=y(h.internalFormat,ce,w,h.normalized,h.colorSpace,h.isVideoTexture);ke(ie,h);let W,fe=h.mipmaps,ae=h.isVideoTexture!==!0,se=de.__version===void 0||Q===!0,Ce=oe.dataReady,Ge=M(h,Z);if(h.isDepthTexture)J=c(h.format===jt,h.type),se&&(ae?t.texStorage2D(i.TEXTURE_2D,1,J,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,ce,w,null));else if(h.isDataTexture)if(fe.length>0){ae&&se&&t.texStorage2D(i.TEXTURE_2D,Ge,J,fe[0].width,fe[0].height);for(let re=0,Le=fe.length;re<Le;re++)W=fe[re],ae?Ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,W.width,W.height,ce,w,W.data):t.texImage2D(i.TEXTURE_2D,re,J,W.width,W.height,0,ce,w,W.data);h.generateMipmaps=!1}else ae?(se&&t.texStorage2D(i.TEXTURE_2D,Ge,J,Z.width,Z.height),Ce&&st(h,Z,ce,w)):t.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,ce,w,Z.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){ae&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,J,fe[0].width,fe[0].height,Z.depth);for(let re=0,Le=fe.length;re<Le;re++)if(W=fe[re],h.format!==Bt)if(ce!==null)if(ae){if(Ce)if(h.layerUpdates.size>0){let Be=fs(W.width,W.height,h.format,h.type);for(let _e of h.layerUpdates){let je=W.data.subarray(_e*Be/W.data.BYTES_PER_ELEMENT,(_e+1)*Be/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,_e,W.width,W.height,1,ce,je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,W.width,W.height,Z.depth,ce,W.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,J,W.width,W.height,Z.depth,0,W.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,W.width,W.height,Z.depth,ce,w,W.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,J,W.width,W.height,Z.depth,0,ce,w,W.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{ae&&se&&t.texStorage2D(i.TEXTURE_2D,Ge,J,fe[0].width,fe[0].height);for(let re=0,Le=fe.length;re<Le;re++)W=fe[re],h.format!==Bt?ce!==null?ae?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,W.width,W.height,ce,W.data):t.compressedTexImage2D(i.TEXTURE_2D,re,J,W.width,W.height,0,W.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,W.width,W.height,ce,w,W.data):t.texImage2D(i.TEXTURE_2D,re,J,W.width,W.height,0,ce,w,W.data)}else if(h.isDataArrayTexture)if(ae){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,J,Z.width,Z.height,Z.depth),Ce)if(h.layerUpdates.size>0){let re=fs(Z.width,Z.height,h.format,h.type);for(let Le of h.layerUpdates){let Be=Z.data.subarray(Le*re/Z.data.BYTES_PER_ELEMENT,(Le+1)*re/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,Z.width,Z.height,1,ce,w,Be)}h.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ce,w,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,ce,w,Z.data);else if(h.isData3DTexture)ae?(se&&t.texStorage3D(i.TEXTURE_3D,Ge,J,Z.width,Z.height,Z.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ce,w,Z.data)):t.texImage3D(i.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,ce,w,Z.data);else if(h.isFramebufferTexture){if(se)if(ae)t.texStorage2D(i.TEXTURE_2D,Ge,J,Z.width,Z.height);else{let re=Z.width,Le=Z.height;for(let Be=0;Be<Ge;Be++)t.texImage2D(i.TEXTURE_2D,Be,J,re,Le,0,ce,w,null),re>>=1,Le>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in i){let re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),Z.parentNode!==re){re.appendChild(Z),S.add(h),re.onpaint=Le=>{let Be=Le.changedElements;for(let _e of S)Be.includes(_e.image)&&(_e.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Be=i.RGBA,_e=i.RGBA,je=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Be,_e,je,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ae&&se){let re=Ne(fe[0]);t.texStorage2D(i.TEXTURE_2D,Ge,J,re.width,re.height)}for(let re=0,Le=fe.length;re<Le;re++)W=fe[re],ae?Ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ce,w,W):t.texImage2D(i.TEXTURE_2D,re,J,ce,w,W);h.generateMipmaps=!1}else if(ae){if(se){let re=Ne(Z);t.texStorage2D(i.TEXTURE_2D,Ge,J,re.width,re.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,w,Z)}else t.texImage2D(i.TEXTURE_2D,0,J,ce,w,Z);b(h)&&h.mipmapsAutoUpdate===!0&&v(ie),de.__version=oe.version,h.onUpdate&&h.onUpdate(h)}T.__version=h.version}function _t(T,h,G){if(h.image.length!==6)return;let ie=Ze(T,h),Q=h.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+G);let oe=r.get(Q);if(Q.version!==oe.__version||ie===!0){t.activeTexture(i.TEXTURE0+G);let de=Fe.getPrimaries(Fe.workingColorSpace),Y=h.colorSpace===fi?null:Fe.getPrimaries(h.colorSpace),Z=h.colorSpace===fi||de===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ce=h.isCompressedTexture||h.image[0].isCompressedTexture,w=h.image[0]&&h.image[0].isDataTexture,J=[];for(let _e=0;_e<6;_e++)!ce&&!w?J[_e]=p(h.image[_e],!0,n.maxCubemapSize):J[_e]=w?h.image[_e].image:h.image[_e],J[_e]=Ie(h,J[_e]);let W=J[0],fe=a.convert(h.format,h.colorSpace),ae=a.convert(h.type),se=y(h.internalFormat,fe,ae,h.normalized,h.colorSpace),Ce=h.isVideoTexture!==!0,Ge=oe.__version===void 0||ie===!0,re=Q.dataReady,Le=M(h,W);ke(i.TEXTURE_CUBE_MAP,h);let Be;if(h.isDepthTexture){if(se=c(h.format===jt,h.type),Ge)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,W.width,W.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,se,W.width,W.height,0,fe,ae,null)}else if(ce){Ce&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,se,W.width,W.height);for(let _e=0;_e<6;_e++){Be=J[_e].mipmaps;for(let je=0;je<Be.length;je++){let Rt=Be[je];h.format!==Bt?fe!==null?Ce?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,0,0,Rt.width,Rt.height,fe,Rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,se,Rt.width,Rt.height,0,Rt.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,0,0,Rt.width,Rt.height,fe,ae,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,se,Rt.width,Rt.height,0,fe,ae,Rt.data)}}}else{if(Be=h.mipmaps,Ce&&Ge){Be.length>0&&Le++;let _e=Ne(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,se,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(w){Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,J[_e].width,J[_e].height,fe,ae,J[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,se,J[_e].width,J[_e].height,0,fe,ae,J[_e].data);for(let je=0;je<Be.length;je++){let Hi=Be[je].image[_e].image;Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,0,0,Hi.width,Hi.height,fe,ae,Hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,se,Hi.width,Hi.height,0,fe,ae,Hi.data)}}else{Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,ae,J[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,se,fe,ae,J[_e]);for(let je=0;je<Be.length;je++){let Rt=Be[je];Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,0,0,fe,ae,Rt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,se,fe,ae,Rt.image[_e])}}}b(h)&&h.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),oe.__version=Q.version,h.onUpdate&&h.onUpdate(h)}T.__version=h.version}function it(T,h,G,ie,Q,oe){let de=a.convert(G.format,G.colorSpace),Y=a.convert(G.type),Z=y(G.internalFormat,de,Y,G.normalized,G.colorSpace),ce=r.get(h),w=r.get(G);if(w.__renderTarget=h,!ce.__hasExternalTextures){let J=Math.max(1,h.width>>oe),W=Math.max(1,h.height>>oe);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,oe,Z,J,W,h.depth,0,de,Y,null):t.texImage2D(Q,oe,Z,J,W,0,de,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),pe(h)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,Q,w.__webglTexture,0,ut(h)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,Q,w.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(T,h,G){if(i.bindRenderbuffer(i.RENDERBUFFER,T),h.depthBuffer){let ie=h.depthTexture,Q=ie&&ie.isDepthTexture?ie.type:null,oe=c(h.stencilBuffer,Q),de=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(h)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(h),oe,h.width,h.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(h),oe,h.width,h.height):i.renderbufferStorage(i.RENDERBUFFER,oe,h.width,h.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,T)}else{let ie=h.textures;for(let Q=0;Q<ie.length;Q++){let oe=ie[Q],de=a.convert(oe.format,oe.colorSpace),Y=a.convert(oe.type),Z=y(oe.internalFormat,de,Y,oe.normalized,oe.colorSpace);pe(h)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(h),Z,h.width,h.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(h),Z,h.width,h.height):i.renderbufferStorage(i.RENDERBUFFER,Z,h.width,h.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(T,h,G){let ie=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=r.get(h.depthTexture);Q.__renderTarget=h;let oe=ie?h.depthTexture.image[0]:h.depthTexture.image;(!Q.__webglTexture||oe.width!==h.width||oe.height!==h.height)&&(oe.width=h.width,oe.height=h.height,h.depthTexture.needsUpdate=!0),ie?te(h.depthTexture,0):le(h.depthTexture,0);let de=Q.__webglTexture,Y=ut(h),Z=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ce=h.depthTexture.format===jt?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(h.depthTexture.format===Kt)pe(h)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Z,de,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Z,de,0);else if(h.depthTexture.format===jt)pe(h)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Z,de,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Z,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ai(T){let h=r.get(T),G=T.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==T.depthTexture){let ie=T.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),ie){let Q=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,ie.removeEventListener("dispose",Q)};ie.addEventListener("dispose",Q),h.__depthDisposeCallback=Q}h.__boundDepthTexture=ie}if(T.depthTexture&&!h.__autoAllocateDepthBuffer)if(G)for(let ie=0;ie<6;ie++)St(h.__webglFramebuffer[ie],T,ie);else T.texture.mipmaps.length>0?St(h.__webglFramebuffer[0],T,0):St(h.__webglFramebuffer,T,0);else if(G){h.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer[ie]),h.__webglDepthbuffer[ie]===void 0)h.__webglDepthbuffer[ie]=i.createRenderbuffer(),Zt(h.__webglDepthbuffer[ie],T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=h.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,oe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=i.createRenderbuffer(),Zt(h.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=h.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function oi(T,h,G){let ie=r.get(T);h!==void 0&&it(ie.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ai(T)}function si(T){let h=T.texture,G=r.get(T),ie=r.get(h);T.addEventListener("dispose",z),U(T);let Q=T.textures,oe=T.isWebGLCubeRenderTarget===!0,de=Q.length>1;if(de||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=h.version,o.memory.textures++),oe){G.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(h.mipmaps.length>0){G.__webglFramebuffer[Y]=[];for(let Z=0;Z<h.mipmaps.length;Z++)G.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else G.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(h.mipmaps.length>0){G.__webglFramebuffer=[];for(let Y=0;Y<h.mipmaps.length;Y++)G.__webglFramebuffer[Y]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(de)for(let Y=0,Z=Q.length;Y<Z;Y++){let ce=r.get(Q[Y]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&pe(T)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let Z=Q[Y];G.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Y]);let ce=a.convert(Z.format,Z.colorSpace),w=a.convert(Z.type),J=y(Z.internalFormat,ce,w,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),W=ut(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,J,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,G.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(G.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),ke(i.TEXTURE_CUBE_MAP,h);for(let Y=0;Y<6;Y++)if(h.mipmaps.length>0)for(let Z=0;Z<h.mipmaps.length;Z++)it(G.__webglFramebuffer[Y][Z],T,h,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else it(G.__webglFramebuffer[Y],T,h,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(h)?v(i.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Y=0,Z=Q.length;Y<Z;Y++){let ce=Q[Y],w=r.get(ce),J=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,w.__webglTexture),ke(J,ce),it(G.__webglFramebuffer,T,ce,i.COLOR_ATTACHMENT0+Y,J,0),b(ce)&&v(J)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ie.__webglTexture),ke(Y,h),h.mipmaps.length>0)for(let Z=0;Z<h.mipmaps.length;Z++)it(G.__webglFramebuffer[Z],T,h,i.COLOR_ATTACHMENT0,Y,Z);else it(G.__webglFramebuffer,T,h,i.COLOR_ATTACHMENT0,Y,0);b(h)?v(Y):h.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&ai(T)}function D(T){let h=T.textures;for(let G=0,ie=h.length;G<ie;G++){let Q=h[G];if(b(Q)&&Q.mipmapsAutoUpdate===!0){let oe=A(T),de=r.get(Q).__webglTexture;t.bindTexture(oe,de),v(oe),t.unbindTexture()}}}let li=[];function ft(T){if(T.samples>0){if(pe(T)===!1){let h=T.textures,G=T.width,ie=T.height,Q=i.COLOR_BUFFER_BIT,oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=r.get(T),Y=h.length>1;if(Y)for(let ce=0;ce<h.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ce=0;ce<h.length;ce++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let w=r.get(h[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,w,0)}i.blitFramebuffer(0,0,G,ie,0,0,G,ie,Q,i.NEAREST),u===!0&&(li.length=0,li.push(i.COLOR_ATTACHMENT0+ce),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&li.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,li))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ce=0;ce<h.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let w=r.get(h[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,w,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&u){let h=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[h])}}}function ut(T){return Math.min(n.maxSamples,T.samples)}function pe(T){let h=r.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function Tt(T){let h=o.render.frame;_.get(T)!==h&&(_.set(T,h),T.update())}function Ie(T,h){let G=T.colorSpace,ie=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==ar&&G!==fi&&(Fe.getTransfer(G)===Ye?(ie!==Bt||Q!==xt)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",G)),h}function Ne(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(d.width=T.naturalWidth||T.width,d.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(d.width=T.displayWidth,d.height=T.displayHeight):(d.width=T.width,d.height=T.height),d}this.allocateTextureUnit=Pe,this.resetTextureUnits=$,this.getTextureUnits=j,this.setTextureUnits=Me,this.setTexture2D=le,this.setTexture2DArray=ge,this.setTexture3D=ne,this.setTextureCube=te,this.rebindTextures=oi,this.setupRenderTarget=si,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=ai,this.setupFrameBufferTexture=it,this.useMultisampledRTT=pe,this.dispose=K}function Id(i,e){function t(r,n=fi){let a,o=Fe.getTransfer(n);if(r===xt)return i.UNSIGNED_BYTE;if(r===Sr)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Mr)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Ra)return i.UNSIGNED_INT_5_9_9_9_REV;if(r===wa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(r===ya)return i.BYTE;if(r===Aa)return i.SHORT;if(r===_i)return i.UNSIGNED_SHORT;if(r===vr)return i.INT;if(r===Ct)return i.UNSIGNED_INT;if(r===bt)return i.FLOAT;if(r===Pt)return i.HALF_FLOAT;if(r===Ca)return i.ALPHA;if(r===Pa)return i.RGB;if(r===Bt)return i.RGBA;if(r===Kt)return i.DEPTH_COMPONENT;if(r===jt)return i.DEPTH_STENCIL;if(r===Xi)return i.RED;if(r===Er)return i.RED_INTEGER;if(r===ei)return i.RG;if(r===Tr)return i.RG_INTEGER;if(r===br)return i.RGBA_INTEGER;if(r===yr||r===Ar||r===Rr||r===wr)if(o===Ye)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===yr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Rr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===yr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ar)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Rr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===wr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===un||r===dn||r===hn||r===pn)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===un)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===dn)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hn)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===pn)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===mn||r===gn||r===_n||r===xn||r===vn||r===rr||r===Sn)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===mn||r===gn)return o===Ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===_n)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===xn)return a.COMPRESSED_R11_EAC;if(r===vn)return a.COMPRESSED_SIGNED_R11_EAC;if(r===rr)return a.COMPRESSED_RG11_EAC;if(r===Sn)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Mn||r===En||r===Tn||r===bn||r===yn||r===An||r===Rn||r===wn||r===Cn||r===Pn||r===Ln||r===Dn||r===In||r===Nn)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Mn)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===En)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Tn)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===bn)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yn)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===An)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Rn)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wn)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Cn)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Pn)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ln)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Dn)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===In)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Nn)return o===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Un||r===Fn||r===On)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Un)return o===Ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Fn)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===On)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Bn||r===Gn||r===nr||r===Hn)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Bn)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Gn)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===nr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Hn)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===xi?i.UNSIGNED_INT_24_8:i[r]!==void 0?i[r]:null}return{convert:t}}var lm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cm=`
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

}`,No=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new tt({vertexShader:lm,fragmentShader:cm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Vt(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var Uo=class extends ui{constructor(e,t){super();let r=this,n=null,a=1,o=null,s="local-floor",u=1,d=null,_=null,S=null,m=null,x=null,E=null,R=typeof XRWebGLBinding<"u",f=new No,l={},p=t.getContextAttributes(),b=null,v=null,A=[],y=[],c=new Ee,M=null,U=null,P=new Dt;P.viewport=new $e;let N=new Dt;N.viewport=new $e;let z=[P,N],F=new Ro,C=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let le=A[X];return le===void 0&&(le=new Nr,A[X]=le),le.getTargetRaySpace()},this.getControllerGrip=function(X){let le=A[X];return le===void 0&&(le=new Nr,A[X]=le),le.getGripSpace()},this.getHand=function(X){let le=A[X];return le===void 0&&(le=new Nr,A[X]=le),le.getHandSpace()};function q(X){let le=y.indexOf(X.inputSource);if(le===-1)return;let ge=A[le];ge!==void 0&&(ge.update(X.inputSource,X.frame,d||o),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",ee);for(let X=0;X<A.length;X++){let le=y[X];le!==null&&(y[X]=null,A[X].disconnect(le))}C=null,K=null,f.reset();for(let X in l)delete l[X];if(e.setRenderTarget(b),x=null,m=null,S=null,n=null,v=null,Pe.stop(),r.isPresenting=!1,e.setPixelRatio(M),e.setSize(c.width,c.height,!1),U!==null){let X=U.camera;X.fov=U.fov,X.zoom=U.zoom,X.updateProjectionMatrix(),U=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,r.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){s=X,r.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(X){d=X},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return S===null&&R&&(S=new XRWebGLBinding(n,t)),S},this.getFrame=function(){return E},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(b=e.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",O),n.addEventListener("inputsourceschange",ee),p.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(c),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,ne=null,te=null;p.depth&&(te=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=p.stencil?jt:Kt,ne=p.stencil?xi:Ct);let ve={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:a};S=this.getBinding(),m=S.createProjectionLayer(ve),n.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),v=new gt(m.textureWidth,m.textureHeight,{format:Bt,type:xt,depthTexture:new zt(m.textureWidth,m.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ge={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};x=new XRWebGLLayer(n,t,ge),n.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),v=new gt(x.framebufferWidth,x.framebufferHeight,{format:Bt,type:xt,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(u),d=null,o=await n.requestReferenceSpace(s),Pe.setContext(n),Pe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ee(X){for(let le=0;le<X.removed.length;le++){let ge=X.removed[le],ne=y.indexOf(ge);ne>=0&&(y[ne]=null,A[ne].disconnect(ge))}for(let le=0;le<X.added.length;le++){let ge=X.added[le],ne=y.indexOf(ge);if(ne===-1){for(let ve=0;ve<A.length;ve++)if(ve>=y.length){y.push(ge),ne=ve;break}else if(y[ve]===null){y[ve]=ge,ne=ve;break}if(ne===-1)break}let te=A[ne];te&&te.connect(ge)}}function V(X,le){le===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(le.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let le=X.near,ge=X.far;f.texture!==null&&(f.depthNear>0&&(le=f.depthNear),f.depthFar>0&&(ge=f.depthFar)),F.near=N.near=P.near=le,F.far=N.far=P.far=ge,(C!==F.near||K!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,K=F.far),F.layers.mask=X.layers.mask|6,P.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;let ne=X.parent,te=F.cameras;V(F,ne);for(let ve=0;ve<te.length;ve++)V(te[ve],ne);F.projectionMatrix.copy(P.projectionMatrix),F.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&X.isPerspectiveCamera&&(U={camera:X,fov:X.fov,zoom:X.zoom}),$(X,F,ne)};function $(X,le,ge){ge===null?X.matrix.copy(le.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(le.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(le.projectionMatrix),X.projectionMatrixInverse.copy(le.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ml*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(m===null&&x===null))return u},this.setFoveation=function(X){u=X,m!==null&&(m.fixedFoveation=X),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function(X){return l[X]};let j=null;function Me(X,le){if(_=le.getViewerPose(d||o),E=le,_!==null){let ge=_.views;x!==null&&(e.setRenderTargetFramebuffer(v,x.framebuffer),e.setRenderTarget(v));let ne=!1;ge.length!==F.cameras.length&&(F.cameras.length=0,ne=!0);for(let Se=0;Se<ge.length;Se++){let ke=ge[Se],Ze=null;if(x!==null)Ze=x.getViewport(ke);else{let st=S.getViewSubImage(m,ke);Ze=st.viewport,Se===0&&(e.setRenderTargetTextures(v,st.colorTexture,st.depthStencilTexture),e.setRenderTarget(v))}let ze=z[Se];ze===void 0&&(ze=new Dt,ze.layers.enable(Se),ze.viewport=new $e,z[Se]=ze),ze.matrix.fromArray(ke.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(ke.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Se===0&&(F.matrix.copy(ze.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ne===!0&&F.cameras.push(ze)}let te=n.enabledFeatures;if(te&&te.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&R){S=r.getBinding();let Se=S.getDepthInformation(ge[0]);Se&&Se.isValid&&Se.texture&&f.init(Se,n.renderState)}if(te&&te.includes("camera-access")&&R){e.state.unbindTexture(),S=r.getBinding();for(let Se=0;Se<ge.length;Se++){let ke=ge[Se].camera;if(ke){let Ze=l[ke];Ze||(Ze=new $r,l[ke]=Ze);let ze=S.getCameraImage(ke);Ze.sourceTexture=ze}}}}for(let ge=0;ge<A.length;ge++){let ne=y[ge],te=A[ge];ne!==null&&te!==void 0&&te.update(ne,le,d||o)}j&&j(X,le),le.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:le}),E=null}let Pe=new wo;Pe.setAnimationLoop(Me),this.setAnimationLoop=function(X){j=X},this.dispose=function(){}}};var fm=new Ve,Nd=new De;Nd.set(-1,0,0,0,1,0,0,0,1);function Ud(i,e){function t(f,l){f.matrixAutoUpdate===!0&&f.updateMatrix(),l.value.copy(f.matrix)}function r(f,l){l.color.getRGB(f.fogColor.value,vo(i)),l.isFog?(f.fogNear.value=l.near,f.fogFar.value=l.far):l.isFogExp2&&(f.fogDensity.value=l.density)}function n(f,l,p,b,v){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?a(f,l):l.isMeshLambertMaterial?(a(f,l),l.envMap&&(f.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(a(f,l),S(f,l)):l.isMeshPhongMaterial?(a(f,l),_(f,l),l.envMap&&(f.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(a(f,l),m(f,l),l.isMeshPhysicalMaterial&&x(f,l,v)):l.isMeshMatcapMaterial?(a(f,l),E(f,l)):l.isMeshDepthMaterial?a(f,l):l.isMeshDistanceMaterial?(a(f,l),R(f,l)):l.isMeshNormalMaterial?a(f,l):l.isLineBasicMaterial?(o(f,l),l.isLineDashedMaterial&&s(f,l)):l.isPointsMaterial?u(f,l,p,b):l.isSpriteMaterial?d(f,l):l.isShadowMaterial?(f.color.value.copy(l.color),f.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function a(f,l){f.opacity.value=l.opacity,l.color&&f.diffuse.value.copy(l.color),l.emissive&&f.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(f.map.value=l.map,t(l.map,f.mapTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,t(l.alphaMap,f.alphaMapTransform)),l.bumpMap&&(f.bumpMap.value=l.bumpMap,t(l.bumpMap,f.bumpMapTransform),f.bumpScale.value=l.bumpScale,l.side===lt&&(f.bumpScale.value*=-1)),l.normalMap&&(f.normalMap.value=l.normalMap,t(l.normalMap,f.normalMapTransform),f.normalScale.value.copy(l.normalScale),l.side===lt&&f.normalScale.value.negate()),l.displacementMap&&(f.displacementMap.value=l.displacementMap,t(l.displacementMap,f.displacementMapTransform),f.displacementScale.value=l.displacementScale,f.displacementBias.value=l.displacementBias),l.emissiveMap&&(f.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,f.emissiveMapTransform)),l.specularMap&&(f.specularMap.value=l.specularMap,t(l.specularMap,f.specularMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest);let p=e.get(l),b=p.envMap,v=p.envMapRotation;b&&(f.envMap.value=b,f.envMapRotation.value.setFromMatrix4(fm.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Nd),f.reflectivity.value=l.reflectivity,f.ior.value=l.ior,f.refractionRatio.value=l.refractionRatio),l.lightMap&&(f.lightMap.value=l.lightMap,f.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,f.lightMapTransform)),l.aoMap&&(f.aoMap.value=l.aoMap,f.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,f.aoMapTransform))}function o(f,l){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,l.map&&(f.map.value=l.map,t(l.map,f.mapTransform))}function s(f,l){f.dashSize.value=l.dashSize,f.totalSize.value=l.dashSize+l.gapSize,f.scale.value=l.scale}function u(f,l,p,b){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,f.size.value=l.size*p,f.scale.value=b*.5,l.map&&(f.map.value=l.map,t(l.map,f.uvTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,t(l.alphaMap,f.alphaMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest)}function d(f,l){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,f.rotation.value=l.rotation,l.map&&(f.map.value=l.map,t(l.map,f.mapTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,t(l.alphaMap,f.alphaMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest)}function _(f,l){f.specular.value.copy(l.specular),f.shininess.value=Math.max(l.shininess,1e-4)}function S(f,l){l.gradientMap&&(f.gradientMap.value=l.gradientMap)}function m(f,l){f.metalness.value=l.metalness,l.metalnessMap&&(f.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,f.metalnessMapTransform)),f.roughness.value=l.roughness,l.roughnessMap&&(f.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,f.roughnessMapTransform)),l.envMap&&(f.envMapIntensity.value=l.envMapIntensity)}function x(f,l,p){f.ior.value=l.ior,l.diffuseRoughness>0&&(f.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=l.diffuseRoughnessMap,t(l.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),l.sheen>0&&(f.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),f.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(f.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,f.sheenColorMapTransform)),l.sheenRoughnessMap&&(f.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,f.sheenRoughnessMapTransform))),l.clearcoat>0&&(f.clearcoat.value=l.clearcoat,f.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(f.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,f.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(f.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===lt&&f.clearcoatNormalScale.value.negate())),l.dispersion>0&&(f.dispersion.value=l.dispersion),l.retroreflectivity>0&&(f.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(f.iridescence.value=l.iridescence,f.iridescenceIOR.value=l.iridescenceIOR,f.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(f.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,f.iridescenceMapTransform)),l.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),l.transmission>0&&(f.transmission.value=l.transmission,f.transmissionSamplerMap.value=p.texture,f.transmissionSamplerSize.value.set(p.width,p.height),l.transmissionMap&&(f.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,f.transmissionMapTransform)),f.thickness.value=l.thickness,l.thicknessMap&&(f.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=l.attenuationDistance,f.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(f.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(f.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=l.specularIntensity,f.specularColor.value.copy(l.specularColor),l.specularColorMap&&(f.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,f.specularColorMapTransform)),l.specularIntensityMap&&(f.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,f.specularIntensityMapTransform))}function E(f,l){l.matcap&&(f.matcap.value=l.matcap)}function R(f,l){let p=e.get(l).light;f.referencePosition.value.setFromMatrixPosition(p.matrixWorld),f.nearDistance.value=p.shadow.camera.near,f.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function Fd(i,e,t,r){let n={},a={};function o(p,b){let v=b.program;r.uniformBlockBinding(p,v,n[p.id])}function s(p,b){let v=n[p.id];v===void 0&&(E(p),v=u(p),n[p.id]=v,p.addEventListener("dispose",f));let A=b.program;r.updateUBOMapping(p,A);let y=e.render.frame;a[p.id]!==y&&(d(p),a[p.id]=y)}function u(p){let b=i.createBuffer(),v=p.__size,A=p.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function d(p){let b=n[p.id],v=p.uniforms,A=p.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let y=0,c=v.length;y<c;y++){let M=v[y];if(Array.isArray(M))for(let U=0,P=M.length;U<P;U++)_(M[U],y,U,A);else _(M,y,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(p,b,v,A){if(m(p,b,v,A)===!0){let y=p.__offset,c=p.value;if(Array.isArray(c)){let M=0;for(let U=0;U<c.length;U++){let P=c[U],N=R(P,!0);S(P,p.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else S(c,p.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,p.__data)}}function S(p,b,v){typeof p=="number"||typeof p=="boolean"?b[v]=p:p.isMatrix3?(b[v]=p.elements[0],b[v+1]=p.elements[1],b[v+2]=p.elements[2],b[v+3]=0,b[v+4]=p.elements[3],b[v+5]=p.elements[4],b[v+6]=p.elements[5],b[v+7]=0,b[v+8]=p.elements[6],b[v+9]=p.elements[7],b[v+10]=p.elements[8],b[v+11]=0):ArrayBuffer.isView(p)?b.set(p.subarray(0,b.length-v),v):p.toArray(b,v)}function m(p,b,v,A){let y=p.value,c=b+"_"+v;if(Array.isArray(y)){A[c]===void 0&&(A[c]=[]);let M=A[c],U=!1;for(let P=0;P<y.length;P++)x(y[P],M,P)===!0&&(U=!0);return U}return x(y,A,c)}function x(p,b,v){if(b[v]===void 0)return typeof p=="number"||typeof p=="boolean"?b[v]=p:ArrayBuffer.isView(p)?b[v]=p.slice():b[v]=p.clone(),!0;{let A=b[v];if(typeof p=="number"||typeof p=="boolean"){if(A!==p)return b[v]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(A.equals(p)===!1)return A.copy(p),!0}}return!1}function E(p){let b=p.uniforms,v=0,A=16;for(let c=0,M=b.length;c<M;c++){let U=Array.isArray(b[c])?b[c]:[b[c]];for(let P=0,N=U.length;P<N;P++){let z=U[P],F=Array.isArray(z.value)?z.value:[z.value],C=Array.isArray(b[c])||Array.isArray(z.value),K=v;for(let O=0,ee=F.length;O<ee;O++){let V=F[O],$=R(V,C),j=v%A,Me=j%$.boundary,Pe=j+Me;v+=Me,Pe!==0&&A-Pe<$.storage&&(v+=A-Pe),O===0&&(K=v),v+=$.storage}let q=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new q((v-K)/Float32Array.BYTES_PER_ELEMENT),z.__offset=K}}let y=v%A;return y>0&&(v+=A-y),p.__size=v,p.__cache={},this}function R(p,b){let v={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(v.boundary=4,v.storage=4):p.isVector2?(v.boundary=8,v.storage=8):p.isVector3||p.isColor?(v.boundary=16,v.storage=12):p.isVector4?(v.boundary=16,v.storage=16):p.isMatrix3?(v.boundary=16,v.storage=48):p.isMatrix4?(v.boundary=16,v.storage=64):p.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(v.boundary=16,v.storage=p.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",p),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(p){let b=p.target;b.removeEventListener("dispose",f),i.deleteBuffer(n[b.id]),delete n[b.id],delete a[b.id]}function l(){for(let p in n)i.deleteBuffer(n[p]);n={},a={}}return{bind:o,update:s,dispose:l}}var um=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Od(){return Pi===null&&(Pi=new Oi(um,16,16,ei,Pt),Pi.name="DFG_LUT",Pi.minFilter=pt,Pi.magFilter=pt,Pi.wrapS=Yt,Pi.wrapT=Yt,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var la=class{constructor(e={}){let{canvas:t=xl(),context:r=null,depth:n=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:m=!1,outputBufferType:x=xt}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=o;let R=x,f=new Set([br,Tr,Er]),l=new Set([xt,Ct,_i,xi,Sr,Mr]),p=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},A=null,y=null,c=[],M=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$t,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,z=null,F=null,C=null,K=null;this._outputColorSpace=vt;let q=0,O=0,ee=null,V=-1,$=null,j=new $e,Me=new $e,Pe=null,X=new we(0),le=0,ge=t.width,ne=t.height,te=1,ve=null,He=null,Se=new $e(0,0,ge,ne),ke=new $e(0,0,ge,ne),Ze=!1,ze=new bi,st=new lo,at=!1,_t=!1,it=new Ve,Zt=new I,St=new $e,ai={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oi=!1;function si(){return ee===null?te:1}let D=r;function li(g,L){return t.getContext(g,L)}let ft,ut,pe,Tt,Ie,Ne,T,h,G,ie,Q,oe,de,Y,Z,ce,w,J,W,fe,ae,se,Ce;try{let g={alpha:!0,depth:n,stencil:a,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:_,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",_e,!1),D===null){let L="webgl2";if(D=li(L,g),D===null)throw li(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(g){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),We("WebGLRenderer: "+g.message),g}function Ge(){ft=new Yu(D),ft.init(),ae=new Id(D,ft),ut=new Bu(D,ft,e,ae),pe=new Ld(D,ft),ut.reversedDepthBuffer&&m&&pe.buffers.depth.setReversed(!0),F=D.createFramebuffer(),C=D.createFramebuffer(),K=D.createFramebuffer(),Tt=new Ju(D),Ie=new Sd,Ne=new Dd(D,ft,pe,Ie,ut,ae,Tt),T=new qu(P),h=new jl(D),se=new Fu(D,h),G=new Ku(D,h,Tt,se),ie=new Qu(D,G,h,se,Tt),J=new $u(D,ut,Ne),Z=new Gu(Ie),Q=new vd(P,T,ft,ut,se,Z),oe=new Ud(P,Ie),de=new Td,Y=new Ad(ft),w=new Uu(P,T,pe,ie,E,u),ce=new Pd(P,ie,ut),Ce=new Fd(D,Tt,ut,pe),W=new Ou(D,ft,Tt),fe=new Zu(D,ft,Tt),Tt.programs=Q.programs,P.capabilities=ut,P.extensions=ft,P.properties=Ie,P.renderLists=de,P.shadowMap=ce,P.state=pe,P.info=Tt}R!==xt&&(U=new ju(R,t.width,t.height,s,n,a));let re=new Uo(P,D);this.xr=re,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let g=ft.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){let g=ft.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(g){g!==void 0&&(te=g,this.setSize(ge,ne,!1))},this.getSize=function(g){return g.set(ge,ne)},this.setSize=function(g,L,k=!0){if(re.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=g,ne=L,t.width=Math.floor(g*te),t.height=Math.floor(L*te),k===!0&&(t.style.width=g+"px",t.style.height=L+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,g,L)},this.getDrawingBufferSize=function(g){return g.set(ge*te,ne*te).floor()},this.setDrawingBufferSize=function(g,L,k){ge=g,ne=L,te=k,t.width=Math.floor(g*k),t.height=Math.floor(L*k),this.setViewport(0,0,g,L)},this.setEffects=function(g){if(R===xt){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(g){for(let L=0;L<g.length;L++)if(g[L].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(g||[])},this.getCurrentViewport=function(g){return g.copy(j)},this.getViewport=function(g){return g.copy(Se)},this.setViewport=function(g,L,k,B){g.isVector4?Se.set(g.x,g.y,g.z,g.w):Se.set(g,L,k,B),pe.viewport(j.copy(Se).multiplyScalar(si()).round())},this.getScissor=function(g){return g.copy(ke)},this.setScissor=function(g,L,k,B){g.isVector4?ke.set(g.x,g.y,g.z,g.w):ke.set(g,L,k,B),pe.scissor(Me.copy(ke).multiplyScalar(si()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(g){pe.setScissorTest(Ze=g)},this.setOpaqueSort=function(g){ve=g},this.setTransparentSort=function(g){He=g},this.getClearColor=function(g){return g.copy(w.getClearColor())},this.setClearColor=function(){w.setClearColor(...arguments)},this.getClearAlpha=function(){return w.getClearAlpha()},this.setClearAlpha=function(){w.setClearAlpha(...arguments)},this.clear=function(g=!0,L=!0,k=!0){let B=0;if(g){let H=!1;if(ee!==null){let he=ee.texture.format;H=f.has(he)}if(H){let he=ee.texture.type,Te=l.has(he),ue=w.getClearColor(),xe=w.getClearAlpha(),Re=ue.r,Ue=ue.g,Xe=ue.b;Te?(p[0]=Re,p[1]=Ue,p[2]=Xe,p[3]=xe,D.clearBufferuiv(D.COLOR,0,p)):(b[0]=Re,b[1]=Ue,b[2]=Xe,b[3]=xe,D.clearBufferiv(D.COLOR,0,b))}else B|=D.COLOR_BUFFER_BIT}L&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(g){g.setRenderer(this),z=g},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),w.dispose(),de.dispose(),Y.dispose(),Ne.dispose(),Ie.dispose(),T.dispose(),ie.dispose(),G.dispose(),se.dispose(),Ce.dispose(),Q.dispose(),re.dispose(),re.removeEventListener("sessionstart",Ms),re.removeEventListener("sessionend",Es),ji.stop()};function Le(g){g.preventDefault(),Lr("WebGLRenderer: Context Lost."),N=!0}function Be(){Lr("WebGLRenderer: Context Restored."),N=!1;let g=Tt.autoReset,L=ce.enabled,k=ce.autoUpdate,B=ce.needsUpdate,H=ce.type;Ge(),Tt.autoReset=g,ce.enabled=L,ce.autoUpdate=k,ce.needsUpdate=B,ce.type=H}function _e(g){We("WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function je(g){let L=g.target;L.removeEventListener("dispose",je),Rt(L)}function Rt(g){Hi(g),Ie.remove(g)}function Hi(g){let L=Ie.get(g).programs;L!==void 0&&(L.forEach(function(k){Q.releaseProgram(k)}),g.isShaderMaterial&&Q.releaseShaderCache(g))}this.renderBufferDirect=function(g,L,k,B,H,he){L===null&&(L=ai);let Te=H.isMesh&&H.matrixWorld.determinantAffine()<0,ue=eh(g,L,k,B,H);pe.setMaterial(B,Te);let xe=k.index,Re=1;if(B.wireframe===!0){if(xe=G.getWireframeAttribute(k),xe===void 0)return;Re=2}let Ue=k.drawRange,Xe=k.attributes.position,be=Ue.start*Re,qe=(Ue.start+Ue.count)*Re;he!==null&&(be=Math.max(be,he.start*Re),qe=Math.min(qe,(he.start+he.count)*Re)),xe!==null?(be=Math.max(be,0),qe=Math.min(qe,xe.count)):Xe!=null&&(be=Math.max(be,0),qe=Math.min(qe,Xe.count));let Mt=qe-be;if(Mt<0||Mt===1/0)return;se.setup(H,B,ue,k,xe);let ot,rt=W;if(xe!==null&&(ot=h.get(xe),rt=fe,rt.setIndex(ot)),H.isMesh)B.wireframe===!0?(pe.setLineWidth(B.wireframeLinewidth*si()),rt.setMode(D.LINES)):rt.setMode(D.TRIANGLES);else if(H.isLine){let Ft=B.linewidth;Ft===void 0&&(Ft=1),pe.setLineWidth(Ft*si()),H.isLineSegments?rt.setMode(D.LINES):H.isLineLoop?rt.setMode(D.LINE_LOOP):rt.setMode(D.LINE_STRIP)}else H.isPoints?rt.setMode(D.POINTS):H.isSprite&&rt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))rt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ft=H._multiDrawStarts,ye=H._multiDrawCounts,Wt=H._multiDrawCount,Qe=xe?h.get(xe).bytesPerElement:1,er=Ie.get(B).currentProgram.getUniforms();for(let Ot=0;Ot<Wt;Ot++)er.setValue(D,"_gl_DrawID",Ot),rt.render(Ft[Ot]/Qe,ye[Ot])}else if(H.isInstancedMesh)rt.renderInstances(be,Mt,H.count);else if(k.isInstancedBufferGeometry){let Ft=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ye=Math.min(k.instanceCount,Ft);rt.renderInstances(be,Mt,ye)}else rt.render(be,Mt)};function Ss(g,L,k,B){z!==null&&g.isNodeMaterial&&z.setObject(B,g),at===!0&&Z.setState(g,k,!1),g.transparent===!0&&g.side===Ut&&g.forceSinglePass===!1?(g.side=lt,g.needsUpdate=!0,sn(g,L,B),g.side=ci,g.needsUpdate=!0,sn(g,L,B),g.side=Ut):sn(g,L,B)}this.compile=function(g,L,k=null){k===null&&(k=g),z!==null&&z.renderStart(g,L,k),y=Y.get(k),y.init(L),M.push(y),k.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),g!==k&&g.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),y.setupLights(),z!==null&&z.updateLights(y.state.lightsArray),_t=this.localClippingEnabled,at=Z.init(this.clippingPlanes,_t),at===!0&&Z.setGlobalState(this.clippingPlanes,L),z!==null&&ce.render(y.state.shadowsArray,k,L);let B=new Set;return g.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let he=H.material;if(he)if(Array.isArray(he))for(let Te=0;Te<he.length;Te++){let ue=he[Te];Ss(ue,k,L,H),B.add(ue)}else Ss(he,k,L,H),B.add(he)}),y=M.pop(),z!==null&&z.renderEnd(),B},this.compileAsync=function(g,L,k=null){let B=this.compile(g,L,k);return new Promise(H=>{function he(){if(B.forEach(function(Te){let xe=Ie.get(Te).currentProgram;(xe===void 0||xe.isReady())&&B.delete(Te)}),B.size===0){H(g);return}setTimeout(he,10)}ft.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Fo=null;function Qd(g){Fo&&Fo(g)}function Ms(){ji.stop()}function Es(){ji.start()}let ji=new wo;ji.setAnimationLoop(Qd),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(g){Fo=g,re.setAnimationLoop(g),g===null?ji.stop():ji.start()},re.addEventListener("sessionstart",Ms),re.addEventListener("sessionend",Es),this.render=function(g,L){if(L!==void 0&&L.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(g,L);let k=re.enabled===!0&&re.isPresenting===!0,B=U!==null&&(ee===null||k)&&U.begin(P,ee);if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(L),L=re.getCamera()),g.isScene===!0&&g.onBeforeRender(P,g,L,ee),y=Y.get(g,M.length),y.init(L),y.state.textureUnits=Ne.getTextureUnits(),M.push(y),it.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?st.setFromArrayCamera(L):ze.setFromProjectionMatrix(it,Ri,L.reversedDepth),_t=this.localClippingEnabled,at=Z.init(this.clippingPlanes,_t),A=de.get(g,c.length),A.init(),c.push(A),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Te=P.xr.getDepthSensingMesh();Te!==null&&Oo(Te,L,-1/0,P.sortObjects)}Oo(g,L,0,P.sortObjects),A.finish(),z!==null&&z.updateLights(y.state.lightsArray),P.sortObjects===!0&&A.sort(ve,He),oi=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,oi&&w.addToRenderList(A,g),this.info.autoReset===!0&&this.info.reset(),at===!0&&Z.beginShadows();let H=y.state.shadowsArray;if(ce.render(H,g,L),at===!0&&Z.endShadows(),(B&&U.hasRenderPass())===!1){let Te=A.opaque,ue=A.transmissive;if(y.setupLights(),L.isArrayCamera){let xe=L.cameras;if(ue.length>0)for(let Re=0,Ue=xe.length;Re<Ue;Re++){let Xe=xe[Re];bs(Te,ue,g,Xe)}oi&&w.render(g);for(let Re=0,Ue=xe.length;Re<Ue;Re++){let Xe=xe[Re];Ts(A,g,Xe,Xe.viewport)}}else ue.length>0&&bs(Te,ue,g,L),oi&&w.render(g),Ts(A,g,L)}ee!==null&&O===0&&(Ne.updateMultisampleRenderTarget(ee),Ne.updateRenderTargetMipmap(ee)),B&&U.end(P),g.isScene===!0&&g.onAfterRender(P,g,L),se.resetDefaultState(),V=-1,$=null,M.pop(),M.length>0?(y=M[M.length-1],Ne.setTextureUnits(y.state.textureUnits),at===!0&&Z.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,c.pop(),c.length>0?A=c[c.length-1]:A=null,z!==null&&z.renderEnd()};function Oo(g,L,k,B){if(g.visible===!1)return;if(g.layers.test(L.layers)){if(g.isGroup)k=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(L);else if(g.isLight)y.pushLight(g),g.castShadow&&y.pushShadow(g);else if(g.isSprite){let Te=L.isArrayCamera?st:ze;if(!g.frustumCulled||g.intersectsFrustum(Te)){B&&St.setFromMatrixPosition(g.matrixWorld).applyMatrix4(it);let ue=ie.update(g),xe=g.material;xe.visible&&A.push(g,ue,xe,k,St.z,null,L)}}else if(g.isMesh||g.isLine||g.isPoints){let Te=L.isArrayCamera?st:ze;if(!g.frustumCulled||g.intersectsFrustum(Te)){let ue=ie.update(g),xe=g.material;if(B&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),St.copy(g.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),St.copy(ue.boundingSphere.center)),St.applyMatrix4(g.matrixWorld).applyMatrix4(it)),Array.isArray(xe)){let Re=ue.groups;for(let Ue=0,Xe=Re.length;Ue<Xe;Ue++){let be=Re[Ue],qe=xe[be.materialIndex];qe&&qe.visible&&A.push(g,ue,qe,k,St.z,be,L)}}else xe.visible&&A.push(g,ue,xe,k,St.z,null,L)}}}let he=g.children;for(let Te=0,ue=he.length;Te<ue;Te++)Oo(he[Te],L,k,B)}function Ts(g,L,k,B){let{opaque:H,transmissive:he,transparent:Te}=g;y.setupLightsView(k),at===!0&&Z.setGlobalState(P.clippingPlanes,k),B&&pe.viewport(j.copy(B)),H.length>0&&fa(H,L,k),he.length>0&&fa(he,L,k),Te.length>0&&fa(Te,L,k),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function bs(g,L,k,B){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[B.id]===void 0){let be=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[B.id]=new gt(1,1,{generateMipmaps:!0,type:be?Pt:xt,minFilter:Qt,samples:Math.max(4,ut.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let he=y.state.transmissionRenderTarget[B.id],Te=B.viewport||j;he.setSize(Te.z*P.transmissionResolutionScale,Te.w*P.transmissionResolutionScale);let ue=P.getRenderTarget(),xe=P.getActiveCubeFace(),Re=P.getActiveMipmapLevel();P.setRenderTarget(he),P.getClearColor(X),le=P.getClearAlpha(),le<1&&P.setClearColor(16777215,.5),P.clear(),oi&&w.render(k);let Ue=P.toneMapping;P.toneMapping=$t;let Xe=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),y.setupLightsView(B),at===!0&&Z.setGlobalState(P.clippingPlanes,B),fa(g,k,B),Ne.updateMultisampleRenderTarget(he),Ne.updateRenderTargetMipmap(he),ft.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let qe=0,Mt=L.length;qe<Mt;qe++){let ot=L[qe],{object:rt,geometry:Ft,material:ye,group:Wt}=ot;if(ye.side===Ut&&rt.layers.test(B.layers)){let Qe=ye.side;ye.side=lt,ye.needsUpdate=!0,ys(rt,k,B,Ft,ye,Wt),ye.side=Qe,ye.needsUpdate=!0,be=!0}}be===!0&&(Ne.updateMultisampleRenderTarget(he),Ne.updateRenderTargetMipmap(he))}P.setRenderTarget(ue,xe,Re),P.setClearColor(X,le),Xe!==void 0&&(B.viewport=Xe),P.toneMapping=Ue}function fa(g,L,k){let B=L.isScene===!0?L.overrideMaterial:null;for(let H=0,he=g.length;H<he;H++){let Te=g[H],{object:ue,geometry:xe,group:Re}=Te,Ue=Te.material;Ue.allowOverride===!0&&B!==null&&(Ue=B),ue.layers.test(k.layers)&&ys(ue,L,k,xe,Ue,Re)}}function ys(g,L,k,B,H,he){z!==null&&H.isNodeMaterial&&z.setObject(g,H),g.onBeforeRender(P,L,k,B,H,he),g.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),H.onBeforeRender(P,L,k,B,g,he),H.transparent===!0&&H.side===Ut&&H.forceSinglePass===!1?(H.side=lt,H.needsUpdate=!0,P.renderBufferDirect(k,L,B,H,g,he),H.side=ci,H.needsUpdate=!0,P.renderBufferDirect(k,L,B,H,g,he),H.side=Ut):P.renderBufferDirect(k,L,B,H,g,he),g.onAfterRender(P,L,k,B,H,he)}function As(g){let L=0;for(let k of g)k.texture!==null&&L++;return L}function sn(g,L,k){L.isScene!==!0&&(L=ai);let B=Ie.get(g),H=y.state.lights,he=y.state.shadowsArray,Te=H.state.version,ue=Q.getParameters(g,H.state,he,L,k,y.state.lightProbeGridArray),xe=Q.getProgramCacheKey(ue),Re=B.programs;B.environment=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let Ue=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap;B.envMap=T.get(g.envMap||B.environment,Ue),B.envMapRotation=B.environment!==null&&g.envMap===null?L.environmentRotation:g.envMapRotation,Re===void 0&&(g.addEventListener("dispose",je),Re=new Map,B.programs=Re,B.programVariants=new Map);let Xe=Re.get(xe);if(Xe!==void 0){if(B.currentProgram===Xe&&B.lightsStateVersion===Te)return ws(g,ue),Xe}else ue.uniforms=Q.getUniforms(g),z!==null&&g.isNodeMaterial&&z.build(g,k,ue),g.onBeforeCompile(ue,P),Xe=Q.acquireProgram(ue,xe),Re.set(xe,Xe),B.uniforms=ue.uniforms;let be=B.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(be.clippingPlanes=Z.uniform),ws(g,ue),B.needsLights=ih(g),B.lightsStateVersion=Te,B.needsLights&&(be.ambientLightColor.value=H.state.ambient,be.lightProbe.value=H.state.probe,be.sunLights.value=H.state.sun,be.sunLightShadows.value=H.state.sunShadow,be.directionalLights.value=H.state.directional,be.directionalLightShadows.value=H.state.directionalShadow,be.spotLights.value=H.state.spot,be.spotLightShadows.value=H.state.spotShadow,be.rectAreaLights.value=H.state.rectArea,be.ltc_1.value=H.state.rectAreaLTC1,be.ltc_2.value=H.state.rectAreaLTC2,be.pointLights.value=H.state.point,be.pointLightShadows.value=H.state.pointShadow,be.hemisphereLights.value=H.state.hemi,be.sunShadowMatrix.value=H.state.sunShadowMatrix,be.sunShadowCascade.value=H.state.sunShadowCascade,be.directionalShadowMatrix.value=H.state.directionalShadowMatrix,be.spotLightMatrix.value=H.state.spotLightMatrix,be.spotLightMap.value=H.state.spotLightMap,be.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=As(y.state.lightProbeGridArray),B.currentProgram=Xe,B.uniformsList=null,Xe}function jd(g,L,k,B,H){let he=Ie.get(g),Te=he.currentProgram.id+","+B+","+H,ue=he.programVariants.get(Te);return ue===void 0?(ue=sn(g,L,k),he.programVariants.set(Te,ue)):(he.currentProgram=ue,he.uniformsList=null,he.outputColorSpace=B,he.toneMapping=H),ue}function Rs(g){if(g.uniformsList===null){let L=g.currentProgram.getUniforms();g.uniformsList=Qi.seqWithValue(L.seq,g.uniforms)}return g.uniformsList}function ws(g,L){let k=Ie.get(g);k.outputColorSpace=L.outputColorSpace,k.batching=L.batching,k.batchingColor=L.batchingColor,k.instancing=L.instancing,k.instancingColor=L.instancingColor,k.instancingMorph=L.instancingMorph,k.skinning=L.skinning,k.morphTargets=L.morphTargets,k.morphNormals=L.morphNormals,k.morphColors=L.morphColors,k.morphTargetsCount=L.morphTargetsCount,k.numClippingPlanes=L.numClippingPlanes,k.numIntersection=L.numClipIntersection,k.vertexAlphas=L.vertexAlphas,k.vertexTangents=L.vertexTangents,k.toneMapping=L.toneMapping}function eh(g,L,k,B,H){L.isScene!==!0&&(L=ai),Ne.resetTextureUnits();let he=L.fog,Te=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,ue=ee===null?P.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Fe.workingColorSpace,xe=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Re=T.get(B.envMap||Te,xe),Ue=B.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Xe=!!k.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),be=!!k.morphAttributes.position,qe=!!k.morphAttributes.normal,Mt=!!k.morphAttributes.color,ot=$t;B.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ot=P.toneMapping);let rt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ft=rt!==void 0?rt.length:0,ye=Ie.get(B),Wt=y.state.lights;if(at===!0&&(_t===!0||g!==$)){let ht=g===$&&B.id===V;Z.setState(B,g,ht)}let Qe=!1,er=!1;B.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==Wt.state.version||H.isBatchedMesh&&ye.batching===!1||!H.isBatchedMesh&&ye.batching===!0||H.isBatchedMesh&&ye.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&ye.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&ye.instancing===!1||!H.isInstancedMesh&&ye.instancing===!0||H.isSkinnedMesh&&ye.skinning===!1||!H.isSkinnedMesh&&ye.skinning===!0||H.isInstancedMesh&&ye.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ye.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ye.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ye.instancingMorph===!1&&H.morphTexture!==null||ye.envMap!==Re||B.fog===!0&&ye.fog!==he||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Z.numPlanes||ye.numIntersection!==Z.numIntersection)||ye.vertexAlphas!==Ue||ye.vertexTangents!==Xe||ye.morphTargets!==be||ye.morphNormals!==qe||ye.morphColors!==Mt||ye.morphTargetsCount!==Ft||ye.numLightProbeGrids!==As(y.state.lightProbeGridArray)?Qe=!0:(ye.outputColorSpace!==ue||ye.toneMapping!==ot)&&(er=!0):(Qe=!0,ye.__version=B.version);let Ot=ye.currentProgram;(Qe===!0||er===!0)&&(Ot=er===!0?jd(B,L,H,ue,ot):sn(B,L,H),z&&B.isNodeMaterial&&z.onUpdateProgram(B,Ot,ye));let ua=!1,zi=!1,tr=!1,Je=Ot.getUniforms(),Nt=ye.uniforms;if(pe.useProgram(Ot.program)&&(ua=!0,zi=!0,tr=!0),B.id!==V&&(V=B.id,zi=!0),ua||$!==g){pe.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),Je.setValue(D,"projectionMatrix",g.projectionMatrix),Je.setValue(D,"viewMatrix",g.matrixWorldInverse);let wt=Je.map.cameraPosition;wt!==void 0&&wt.setValue(D,Zt.setFromMatrixPosition(g.matrixWorld)),ut.logarithmicDepthBuffer&&Je.setValue(D,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Je.setValue(D,"isOrthographic",g.isOrthographicCamera===!0),$!==g&&($=g,zi=!0,tr=!0)}if(ye.needsLights&&(Wt.state.sunShadowMap.length>0&&Je.setValue(D,"sunShadowMap",Wt.state.sunShadowMap,Ne),Wt.state.directionalShadowMap.length>0&&Je.setValue(D,"directionalShadowMap",Wt.state.directionalShadowMap,Ne),Wt.state.spotShadowMap.length>0&&Je.setValue(D,"spotShadowMap",Wt.state.spotShadowMap,Ne),Wt.state.pointShadowMap.length>0&&Je.setValue(D,"pointShadowMap",Wt.state.pointShadowMap,Ne)),H.isSkinnedMesh){Je.setOptional(D,H,"bindMatrix"),Je.setOptional(D,H,"bindMatrixInverse");let ht=H.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),Je.setValue(D,"boneTexture",ht.boneTexture,Ne))}H.isBatchedMesh&&(Je.setOptional(D,H,"batchingTexture"),Je.setValue(D,"batchingTexture",H._matricesTexture,Ne),Je.setOptional(D,H,"batchingIdTexture"),Je.setValue(D,"batchingIdTexture",H._indirectTexture,Ne),Je.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Je.setValue(D,"batchingColorTexture",H._colorsTexture,Ne));let gi=k.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&J.update(H,k,Ot),(zi||ye.receiveShadow!==H.receiveShadow)&&(ye.receiveShadow=H.receiveShadow,Je.setValue(D,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(Nt.envMapIntensity.value=L.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=Od()),zi){if(Je.setValue(D,"toneMappingExposure",P.toneMappingExposure),ye.needsLights&&th(Nt,tr),he&&B.fog===!0&&oe.refreshFogUniforms(Nt,he),oe.refreshMaterialUniforms(Nt,B,te,ne,y.state.transmissionRenderTarget[g.id]),ye.needsLights&&ye.numLightProbeGrids>0){let ht=v,wt=0;for(let Li of y.state.lightProbeGridArray)Li.texture!==null&&(ht.textures[wt]=Li.texture,ht.min[wt]=Li.boundingBox.min,ht.max[wt]=Li.boundingBox.max,ht.resolution[wt]=Li.resolution,wt++);for(let Li in ht)ht[Li].length=wt;Nt.probesSH.value=ht.textures,Nt.probesMin.value=ht.min,Nt.probesMax.value=ht.max,Nt.probesResolution.value=ht.resolution}Qi.upload(D,Rs(ye),Nt,Ne)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Qi.upload(D,Rs(ye),Nt,Ne),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Je.setValue(D,"center",H.center),Je.setValue(D,"modelViewMatrix",H.modelViewMatrix),Je.setValue(D,"normalMatrix",H.normalMatrix),Je.setValue(D,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let ht=B.uniformsGroups;for(let wt=0,Li=ht.length;wt<Li;wt++){let Ps=ht[wt];Ce.update(Ps,Ot),Ce.bind(Ps,Ot)}}return Ot}function th(g,L){g.ambientLightColor.needsUpdate=L,g.lightProbe.needsUpdate=L,g.sunLights.needsUpdate=L,g.sunLightShadows.needsUpdate=L,g.directionalLights.needsUpdate=L,g.directionalLightShadows.needsUpdate=L,g.pointLights.needsUpdate=L,g.pointLightShadows.needsUpdate=L,g.spotLights.needsUpdate=L,g.spotLightShadows.needsUpdate=L,g.rectAreaLights.needsUpdate=L,g.hemisphereLights.needsUpdate=L}function ih(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(g,L,k){let B=Ie.get(g);B.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ie.get(g.texture).__webglTexture=L,Ie.get(g.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:k,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,L){let k=Ie.get(g);k.__webglFramebuffer=L,k.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(g,L=0,k=0){ee=g,q=L,O=k;let B=null,H=!1,he=!1;if(g){let ue=Ie.get(g);if(ue.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(D.FRAMEBUFFER,ue.__webglFramebuffer),j.copy(g.viewport),Me.copy(g.scissor),Pe=g.scissorTest,pe.viewport(j),pe.scissor(Me),pe.setScissorTest(Pe),V=-1;return}else if(ue.__webglFramebuffer===void 0)Ne.setupRenderTarget(g);else if(ue.__hasExternalTextures)Ne.rebindTextures(g,Ie.get(g.texture).__webglTexture,Ie.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){let Ue=g.depthTexture;if(ue.__boundDepthTexture!==Ue){if(Ue!==null&&Ie.has(Ue)&&(g.width!==Ue.image.width||g.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(g)}}let xe=g.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(he=!0);let Re=Ie.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Re[L])?B=Re[L][k]:B=Re[L],H=!0):g.samples>0&&Ne.useMultisampledRTT(g)===!1?B=Ie.get(g).__webglMultisampledFramebuffer:Array.isArray(Re)?B=Re[k]:B=Re,j.copy(g.viewport),Me.copy(g.scissor),Pe=g.scissorTest}else j.copy(Se).multiplyScalar(te).floor(),Me.copy(ke).multiplyScalar(te).floor(),Pe=Ze;if(k!==0&&(B=F),pe.bindFramebuffer(D.FRAMEBUFFER,B)&&pe.drawBuffers(g,B),pe.viewport(j),pe.scissor(Me),pe.setScissorTest(Pe),H){let ue=Ie.get(g.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+L,ue.__webglTexture,k)}else if(he){let ue=L;for(let xe=0;xe<g.textures.length;xe++){let Re=Ie.get(g.textures[xe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+xe,Re.__webglTexture,k,ue)}}else if(g!==null&&k!==0){let ue=Ie.get(g.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ue.__webglTexture,k)}V=-1};function Cs(g){let L=Ie.get(g);return(L.__readFormat!==g.format||L.__readType!==g.type)&&(L.__readFormat=g.format,L.__readType=g.type,L.__formatReadable=ut.textureFormatReadable(g.format),L.__typeReadable=ut.textureTypeReadable(g.type)),L}this.readRenderTargetPixels=function(g,L,k,B,H,he,Te,ue=0){if(!(g&&g.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ie.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te],Array.isArray(xe)&&(xe=xe[0])),xe){pe.bindFramebuffer(D.FRAMEBUFFER,xe);try{let Re=g.textures[ue],Ue=Re.format,Xe=Re.type;g.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ue);let be=Cs(Re);if(be.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=g.width-B&&k>=0&&k<=g.height-H&&D.readPixels(L,k,B,H,ae.convert(Ue),ae.convert(Xe),he)}finally{let Re=ee!==null?Ie.get(ee).__webglFramebuffer:null;pe.bindFramebuffer(D.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(g,L,k,B,H,he,Te,ue=0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ie.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te],Array.isArray(xe)&&(xe=xe[0])),xe)if(L>=0&&L<=g.width-B&&k>=0&&k<=g.height-H){pe.bindFramebuffer(D.FRAMEBUFFER,xe);let Re=g.textures[ue],Ue=Re.format,Xe=Re.type;g.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ue);let be=Cs(Re);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.bufferData(D.PIXEL_PACK_BUFFER,he.byteLength,D.STREAM_READ),D.readPixels(L,k,B,H,ae.convert(Ue),ae.convert(Xe),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Mt=ee!==null?Ie.get(ee).__webglFramebuffer:null;pe.bindFramebuffer(D.FRAMEBUFFER,Mt);let ot=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await vl(D,ot,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,he),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(qe),D.deleteSync(ot),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,L=null,k=0){let B=Math.pow(2,-k),H=Math.floor(g.image.width*B),he=Math.floor(g.image.height*B),Te=L!==null?L.x:0,ue=L!==null?L.y:0;Ne.setTexture2D(g,0),D.copyTexSubImage2D(D.TEXTURE_2D,k,0,0,Te,ue,H,he),pe.unbindTexture()},this.copyTextureToTexture=function(g,L,k=null,B=null,H=0,he=0){let Te,ue,xe,Re,Ue,Xe,be,qe,Mt,ot=g.isCompressedTexture?g.mipmaps[he]:g.image;if(k!==null)Te=k.max.x-k.min.x,ue=k.max.y-k.min.y,xe=k.isBox3?k.max.z-k.min.z:1,Re=k.min.x,Ue=k.min.y,Xe=k.isBox3?k.min.z:0;else{let Je=Math.pow(2,-H);Te=Math.floor(ot.width*Je),ue=Math.floor(ot.height*Je),g.isDataArrayTexture?xe=ot.depth:g.isData3DTexture?xe=Math.floor(ot.depth*Je):xe=1,Re=0,Ue=0,Xe=0}B!==null?(be=B.x,qe=B.y,Mt=B.z):(be=0,qe=0,Mt=0);let rt=ae.convert(L.format),Ft=ae.convert(L.type),ye;L.isData3DTexture?(Ne.setTexture3D(L,0),ye=D.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ne.setTexture2DArray(L,0),ye=D.TEXTURE_2D_ARRAY):(Ne.setTexture2D(L,0),ye=D.TEXTURE_2D),pe.activeTexture(D.TEXTURE0),pe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,L.flipY),pe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),pe.pixelStorei(D.UNPACK_ALIGNMENT,L.unpackAlignment);let Wt=pe.getParameter(D.UNPACK_ROW_LENGTH),Qe=pe.getParameter(D.UNPACK_IMAGE_HEIGHT),er=pe.getParameter(D.UNPACK_SKIP_PIXELS),Ot=pe.getParameter(D.UNPACK_SKIP_ROWS),ua=pe.getParameter(D.UNPACK_SKIP_IMAGES);pe.pixelStorei(D.UNPACK_ROW_LENGTH,ot.width),pe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ot.height),pe.pixelStorei(D.UNPACK_SKIP_PIXELS,Re),pe.pixelStorei(D.UNPACK_SKIP_ROWS,Ue),pe.pixelStorei(D.UNPACK_SKIP_IMAGES,Xe);let zi=g.isDataArrayTexture||g.isData3DTexture,tr=L.isDataArrayTexture||L.isData3DTexture;if(g.isDepthTexture){let Je=Ie.get(g),Nt=Ie.get(L),gi=Ie.get(Je.__renderTarget),ht=Ie.get(Nt.__renderTarget);pe.bindFramebuffer(D.READ_FRAMEBUFFER,gi.__webglFramebuffer),pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let wt=0;wt<xe;wt++)zi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(g).__webglTexture,H,Xe+wt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(L).__webglTexture,he,Mt+wt)),D.blitFramebuffer(Re,Ue,Re+Te,Ue+ue,be,qe,be+Te,qe+ue,D.DEPTH_BUFFER_BIT,D.NEAREST);pe.bindFramebuffer(D.READ_FRAMEBUFFER,null),pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||g.isRenderTargetTexture||Ie.has(g)){let Je=Ie.get(g),Nt=Ie.get(L);pe.bindFramebuffer(D.READ_FRAMEBUFFER,C),pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,K);for(let gi=0;gi<xe;gi++)zi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Je.__webglTexture,H,Xe+gi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Je.__webglTexture,H),tr?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.__webglTexture,he,Mt+gi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nt.__webglTexture,he),H!==0?D.blitFramebuffer(Re,Ue,Re+Te,Ue+ue,be,qe,be+Te,qe+ue,D.COLOR_BUFFER_BIT,D.NEAREST):tr?D.copyTexSubImage3D(ye,he,be,qe,Mt+gi,Re,Ue,Te,ue):D.copyTexSubImage2D(ye,he,be,qe,Re,Ue,Te,ue);pe.bindFramebuffer(D.READ_FRAMEBUFFER,null),pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else tr?g.isDataTexture||g.isData3DTexture?D.texSubImage3D(ye,he,be,qe,Mt,Te,ue,xe,rt,Ft,ot.data):L.isCompressedArrayTexture?D.compressedTexSubImage3D(ye,he,be,qe,Mt,Te,ue,xe,rt,ot.data):D.texSubImage3D(ye,he,be,qe,Mt,Te,ue,xe,rt,Ft,ot):g.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,he,be,qe,Te,ue,rt,Ft,ot.data):g.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,he,be,qe,ot.width,ot.height,rt,ot.data):D.texSubImage2D(D.TEXTURE_2D,he,be,qe,Te,ue,rt,Ft,ot);pe.pixelStorei(D.UNPACK_ROW_LENGTH,Wt),pe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Qe),pe.pixelStorei(D.UNPACK_SKIP_PIXELS,er),pe.pixelStorei(D.UNPACK_SKIP_ROWS,Ot),pe.pixelStorei(D.UNPACK_SKIP_IMAGES,ua),he===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&D.generateMipmap(ye),pe.unbindTexture()},this.initRenderTarget=function(g){Ie.get(g).__webglFramebuffer===void 0&&Ne.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?Ne.setTextureCube(g,0):g.isData3DTexture?Ne.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?Ne.setTexture2DArray(g,0):Ne.setTexture2D(g,0),pe.unbindTexture()},this.resetState=function(){q=0,O=0,ee=null,pe.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Fe._getUnpackColorSpace()}};function Bd(i,e){let t=new Gi(-4,4,22,-22,.1,39);t.position.set(-4.3,19,-3.8),t.up.set(0,0,-1),t.lookAt(0,0,-10),t.layers.set(2),t.updateMatrixWorld();let r=new zt(1,1,_i);r.minFilter=r.magFilter=pt,r.compareFunction=Cr;let n=new gt(1,1,{depthTexture:r}),a=new Ti({side:Ut,colorWrite:!1}),o=!0;return e.domElement.addEventListener("webglcontextrestored",()=>{o=!0}),{uniforms:{shadeMap:{value:r},lightVP:{value:new Ve().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)},lightTexel:{value:new Ee},travel:{value:0}},bake(s){if(!o)return;let u=s?384:704,d=s?1536:2816;n.setSize(u,d),this.uniforms.lightTexel.value.set(1/u,1/d),i.overrideMaterial=a;try{e.setRenderTarget(n),e.render(i,t),o=!1}finally{e.setRenderTarget(null),i.overrideMaterial=null}}}}var Gd=`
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
`;function Hd(){let e=new Float32Array(65536),t=127,r=(o,s,u)=>o+(s-o)*u,n=o=>o*o*(3-2*o);for(let o=4;o<=128;o*=2){let s=Float32Array.from({length:o*o},()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296-.5),u=(_,S)=>s[S%o*o+_%o],d=Math.pow(4/o,.74);for(let _=0;_<256;_++){let S=_*o/256,m=Math.floor(S),x=n(S-m);for(let E=0;E<256;E++){let R=E*o/256,f=Math.floor(R),l=n(R-f);e[_*256+E]+=d*r(r(u(f,m),u(f+1,m),l),r(u(f,m+1),u(f+1,m+1),l),x)}}}let a=new Oi(Uint8Array.from(e,o=>Math.min(255,Math.max(0,128+o*174))),256,256,Xi);return a.generateMipmaps=!0,a.minFilter=ll,a.magFilter=pt,a.wrapS=a.wrapT=Di,a.needsUpdate=!0,a}function zd(i,e){let t=[[-1.85,.89,2.4],[1.84,.85,-2.62],[-1.8,1.05,-6.8],[1.67,.88,-10.65],[-1.64,.8,-14]],r=new tt({uniforms:{noise:{value:i},travel:e},transparent:!0,blending:Jt,depthWrite:!1,vertexShader:`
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
    }`}),n=new ni(new Vt(1.76,1.76),r,t.length);return t.forEach((a,o)=>n.setMatrixAt(o,new Ve().makeTranslation(...a))),n}function dm(){let i=document.createElement("canvas");i.height=i.width=512;let e=i.getContext("2d");e.translate(256,256);for(let[t,r]of[[225,5],[208,2]])e.beginPath(),e.arc(0,0,t,0,Math.PI*2),e.strokeStyle="#fff3d4",e.lineWidth=r,e.stroke();return e.scale(4.63,4.63),e.translate(-32,-29),e.fillStyle="#fff3d4",e.fill(new Path2D("M0 5 32 9 64 5 58 15 32 18 6 15ZM7 23H18L19 17 28 18 27 23H37L36 18 45 17 46 23H57L54 31H47L51 54H41L37 31H27L23 54H13L17 31H10Z"),"evenodd"),e.beginPath(),e.arc(32,41,5,0,Math.PI*2),e.fillStyle="#ff352e",e.fill(),new Ci(i)}function Vd(i,e){let t=new fr,r={mark:{value:dm()},grain:{value:e},ratio:{value:1},t:{value:0}},n=new tt({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:`
    uniform float t,ratio;
    varying vec2 cloth;
    varying float fold, facing, innerEdge;
    void main(){
      float side=gl_InstanceID==0?-1.:1.;
      float slide=smoothstep(.78,.951,t);
      float open=smoothstep(.966,1.34,t);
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
  `}),a=new Vt(1,1,58,18);n.side=Ut;let o=new ni(a,n,2);return o.frustumCulled=!1,t.add(o),{warm(s){return i.compileAsync(t,s)},paint(s,u){u<=.78||(r.t.value=u,r.ratio.value=s.aspect,i.autoClear=u>=.956,i.render(t,s),i.autoClear=!0)}}}var kd=Gd+`
vec3 mist(vec3 c,vec3 p){
 float d=distance(cameraPosition,p);
 float f=smoothstep(3.,34.,d);
 float sky=1.-smoothstep(1.7,9.,p.y);
 float glow=exp(-.027*dot(p.xy-vec2(-1.,1.),p.xy-vec2(-1.,1.)));
 vec3 air=vec3(.001,.004,.008)+vec3(.003,.051,.069)*sky+vec3(.002,.047,.061)*glow;
 return mix(c,air,min(.9998,f*1.04));
}
`;function Wd(i,e,t,r,n){return new tt({uniforms:{...n,noise:{value:r},shops:{value:i},signs:{value:e},grain:{value:t}},vertexColors:!0,vertexShader:`
    uniform float travel;
    attribute float kind;
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    void main(){
      vPos=position;vNormal=normal;vTint=color;style=kind;vUV=uv;
      if(kind>3.5) vPos.xz+=vec2(.022,.037)*sin(vPos.z*5.+travel*19.+vPos.y)*smoothstep(.41,1.43,vPos.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`,fragmentShader:kd+`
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
    }`})}function Xd(i,e){let t=new di,r=new _o(1.69,3.54,24,1,!1);for(let[n,a]of i){let o=new tt({transparent:!0,blending:Jt,side:lt,depthWrite:!1,uniforms:{source:{value:new I(n,3.58,a)},grain:{value:e},compact:{value:!1}},vertexShader:`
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
    }`}),s=new et(r,o);s.position.set(n,1.81,a),t.add(s)}return t}function qd(i,e,t,r,n,a,o){let s=new Dt,u=Vd(e,t);s.layers.set(1),i.traverse(E=>E.layers.enable(1));let d=new gt(1,1,{depthBuffer:!0,generateMipmaps:!1}),_=new Ve,S={pavement:{value:t},image:{value:d.texture},mirrorVP:{value:_},...a.uniforms,noise:{value:o},compact:{value:!1}},m=new tt({uniforms:S,vertexShader:`
    varying vec3 ground;
    varying vec4 projected;
    uniform mat4 mirrorVP;
    void main(){
     vec4 w=modelMatrix*vec4(position,1.);
     ground=w.xyz;projected=mirrorVP*w;
     gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:kd+`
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
   }`}),x=new et(new Vt(6.6,49),m);return x.rotation.x=-Math.PI*.5,x.position.z=-10,i.add(x),{warm:u.warm,resize(E,R,f){let l=f?.29:.43;d.setSize(Math.max(96,Math.round(E*l)),Math.max(128,Math.round(R*l))),S.compact.value=f;for(let p of n.children)p.material.uniforms.compact.value=f},paint(E,R){if(R>=.956){u.paint(E,R);return}a.bake(S.compact.value),S.travel.value=R,s.position.copy(E.position),s.position.y*=-1,s.rotation.set(-E.rotation.x,E.rotation.y,-E.rotation.z,E.rotation.order),s.projectionMatrix.copy(E.projectionMatrix),s.updateMatrixWorld(),_.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),x.visible=r.visible=n.visible=!1,e.setRenderTarget(d),e.render(i,s),e.setRenderTarget(null),x.visible=r.visible=n.visible=!0,e.render(i,E),u.paint(E,R)}}}function Yd(i){let e=[],t=[],r=[],n=[],a=[],o=[];function s(S,m,x,E,R,f=0,l=[0,0,1,1]){let p=e.length/3,[b,v,A,y]=l,c=new I(...S),M=new I(...m).sub(c).cross(new I(...E).sub(c)).normalize();e.push(...S,...m,...x,...E);let U=new we(R);for(let P=0;P<4;P++)r.push(U.r,U.g,U.b),a.push(f),n.push(M.x,M.y,M.z);t.push(b,v,A,v,A,y,b,y),o.push(p,p+1,p+2,p,p+2,p+3)}function u(S,m,x,E,R,f,l,p=0){let b=S-E*.5,v=b+E,A=m-R*.5,y=A+R,c=x+f*.5,M=c-f;s([b,A,c],[v,A,c],[v,y,c],[b,y,c],l,p),s([v,A,M],[b,A,M],[b,y,M],[v,y,M],l,p),s([b,A,M],[b,A,c],[b,y,c],[b,y,M],l,p),s([v,A,c],[v,A,M],[v,y,M],[v,y,c],l,p),s([b,y,c],[v,y,c],[v,y,M],[b,y,M],l,p),s([b,A,M],[v,A,M],[v,A,c],[b,A,c],l,p)}function d(S,m,x,E,R=6,f=0){let l=new I(...S),p=new I(...m),b=p.clone().sub(l).normalize(),v=new I(Math.abs(b.y)>.9?1:0,Math.abs(b.y)>.9?0:1,0).cross(b).normalize().multiplyScalar(x),A=b.clone().cross(v),y=(c,M)=>c.clone().addScaledVector(v,Math.cos(2*Math.PI*M/R)).addScaledVector(A,Math.sin(2*Math.PI*M/R)).toArray();for(let c=0;c<R;c++)s(y(l,c),y(l,c+1),y(p,c+1),y(p,c),E,f)}function _(){let S=new nt;for(let[m,x,E]of[["position",e,3],["normal",n,3],["color",r,3],["kind",a,1],["uv",t,2]])S.setAttribute(m,new Ke(x,E));return S.setIndex(o),S.computeBoundingSphere(),new et(S,i)}return{box:u,rod:d,face:s,finish:_}}function hm(){let i=document.createElement("canvas");i.width=1024,i.height=512;let e=i.getContext("2d");e.textAlign="center",e.textBaseline="middle",["\u5C45\u9152\u5C4B","\u3089\u30FC\u3081\u3093","\u713C\u9CE5","\u9152","\u98DF\u5802","\u55AB\u8336","\u6A2A\u4E01","\u4E32\u713C"].forEach((n,a)=>{let o=a*128,s=["#ff2b29","#ffdeb0","#101013","#ffe8cb","#0d2028","#e6511e","#062534","#fb3620"][a],u=["#ffecd3","#1c1112","#ff4040","#ea172c","#67ffff","#fff2bc","#ff7157","#220d08"][a];e.fillStyle=s,e.fillRect(o,0,128,512),e.fillStyle=u,e.strokeStyle=u,e.lineWidth=2,e.strokeRect(o+8,12,112,488),e.font="bold 91px 'Yu Mincho','Hiragino Mincho ProN',serif";let d=Math.min(138,435/n.length);[...n].forEach((_,S)=>e.fillText(_,o+64,261+(S-(n.length-1)/2)*d));for(let _ of[34,478])e.fillRect(o+47,_,34,4)});let r=new Ci(i);return r.colorSpace=vt,r.anisotropy=2,r}function pm(i,e){let t=Yd(e),r=Yd(e),{box:n,face:a,rod:o}=t,s=[],u=6041635,d=4149588,_=2503478,S=16750416,m=4848381,x=(l,p,b,v)=>{let A=l;for(let y=1;y<=10;y++){let c=y*.1,M=l.map((U,P)=>U+(p[P]-U)*c-(P===1?4*b*c*(1-c):0));r.rod(A,M,v,1380629,4),A=M}};for(let l of[-1,1]){let p=l;n(p*2.7,.07,-10,.85,.14,46,5656914),n(p*2.235,.009,-10,.095,.018,46,1251356),n(p*2.16,.007,-10,.035,.01,46,10982522);for(let b=0;b<72;b++)if(r.box(p*2.7,.146,10-b*.6,.84,.013,.585,6575185),b%3===0)for(let v=0;v<8;v++)r.box(p*2.23,.023,10-b*.6-v*.065,.095,.01,.025,d);for(let b=0;b<11;b++){let v=8-b*3.85+(p>0?.68:0),A=p*(2.88+.09*Math.sin(b*37)),y=(p>0?[2,3,0,1,3,2,1,0,3,1,0]:[3,0,1,3,2,1,0,2,3,1,0])[b],c=6.2+Math.cos(b*25.8+p)*.7;n(A+p*.84,c/2,v,1.66,c,3.83,b%2?4404010:2634552),n(A-p*.03,.25,v,.15,.25,3.8,2431513);let M=v-p*1.82,U=v+p*1.82,P=A-p*.018,N=y%2*.5,z=y<2?.5:0;a([P,.31,M],[P,.31,U],[P,2.77,U],[P,2.77,M],16777215,1,[N+.009,z+.012,N+.49,z+.49]);for(let F of[-1,1])n(A-p*.07,1.66,v+F*1.84,.22,3.3,.14,u),n(A-p*.12,1.5,v+F*1.71,.085,2.72,.05,d);for(let F of[.34,2.74,3.17,c-.18])n(A-p*.12,F,v,.26,.12,3.84,u);if(y!==3){n(A-p*.11,1.01,v,.29,.085,3.52,u),n(A-p*.09,2.41,v,.13,.06,3.56,2692886);for(let F of[-1,0,1])n(A-p*.072,1.7,v+F*1.14,.085,2.06,.049,2299415);if(b<7)for(let F=0;F<18;F++){let C=v-1.6+.183*F;r.box(A-p*.145,.66,C,.085,.6,.07,3742227),y===1&&(F<3||F>14)&&r.box(A-p*.16,1.67,C,.11,1.34,.04,2626061)}}for(let F=0;F<3;F++)n(A-p*(.18+F*.242),3.12-.104*F,v,.32,.115,3.85,_);if(o([A-p*.8,2.86,v-1.92],[A-p*.8,2.86,v+1.92],.056,d),b<8){for(let F=0;F<21;F++)r.rod([A,3.25,v-1.84+F*.183],[A-p*.83,2.9,v-1.84+F*.183],.042,3491145,5);for(let F of[-1,1])r.rod([A-p*.1,2.33,v+1.63*F],[A-p*.63,2.93,v+1.63*F],.048,u,5)}n(A-p*.35,2.79,v,.065,.044,2.96,b%4===0?m:S,3),n(A-p*.028,4.35,v,.05,1.64,2.9,857372);for(let F=0;F<5;F++)n(A-p*.062,4.31,v-1.15+.57*F,.051,1.26,.5,(b+F*2+p)%7===0?16422492:1521220,(b+F*2+p)%7===0?3:0);for(let F=0;F<3;F++)n(A-p*.17,3.65+.19*F,v,.1,.041,3.3,d);if(o([A-p*.21,.19,v-1.53],[A-p*.21,c,v-1.53],.069,d),b<8){let F=p===1&&b===3?2.44:p*(1.85+.22*Math.sin(7*b)),C=p===1&&b===3?3.72:2.99+.47*Math.sin(12*b+p),K=v-1.12,q=(b*3+(p===1?3:0))%8;s.push([F,C,K+.19,2.1,3.4,[16728354,16759648,16721176,16745760,1110015,16733713,16728864,16724232][q]]),n(F,C,K,.54,1.82,.19,_),a([F-.244,C-.868,K+.097],[F+.244,C-.868,K+.097],[F+.244,C+.868,K+.097],[F-.244,C+.868,K+.097],16777215,2,[(q+.025)/8,.01,(q+.975)/8,.99]);for(let O of[-.61,.61])n(p*2.36,C+O,K,1.1,.05,.06,d);if(b%2===0){r.box(A-p*.32,3.76,v+.67,.54,.72,1.12,11183257),r.box(A-p*.6,3.76,v+.6,.025,.56,.81,_);for(let O=0;O<9;O++)r.box(A-p*.62,3.518+O*.06,v+.61,.03,.021,.84,9798775)}if(r.box(A-p*.23,1.58,v+1.53,.24,.41,.32,7499873),(b+p)%3===0)for(let O=0;O<(p>0?2:3);O++){let ee=.32+O*.352,V=p*2.29;r.box(V,ee,v+.91,.52,.33,.68,5775384);for(let $ of[-.34,.34]){for(let j=0;j<5;j++)r.box(V-.22+j*.109,ee,v+.91+$,.032,.31,.032,11025446);for(let j of[-.15,.011,.15])r.box(V,ee+j,v+.91+$,.56,.044,.035,11547167)}}else if(b%2===0){let O=p*2.28,ee=v-.324,V=(b+3+p)%8;n(O,.6,ee-.18,.34,.89,.34,u),a([O-.135,.25,ee],[O+.135,.25,ee],[O+.135,.94,ee],[O-.135,.94,ee],16777215,2,[(V+.02)/8,.01,(V+.98)/8,.99]),b!==2&&s.push([O,.57,ee+.05,1.3,1.38,16736530])}if(b>0&&(b+p)%3!==0&&(b+p)%4!==2){let O=p*2.38,ee=v+(b%2===0?-1.31:1.18);r.rod([O,.145,ee],[O,.463,ee],.16,7684136,9),r.rod([O,.409,ee],[O,.45,ee],.178,10575928,9);for(let V=0;V<10;V++){let $=[O+.27*Math.cos(4*V),.94+.41*Math.sin(23*V),ee+.38*Math.sin(4*V)];r.rod([O,.38,ee],$,.012,3693351,3);for(let j=1;j<=5;j++){let Me=17*j+4*V,Pe=$[0],X=$[1]-.064*j,le=$[2],ge=.226*Math.cos(Me),ne=.21*Math.sin(Me),te=[Pe,X,le],ve=[Pe+ge,X-.115-.043*Math.cos(V),le+ne],He=[Pe+ge*.5-ne*.084,X+.012*Math.sin(V+j),le+ne*.5+ge*.084],Se=[Pe+ge*.5+ne*.084,X+.012*Math.sin(V+j),le+ne*.5-ge*.084];r.face(te,He,ve,Se,6526532,4),r.face(te,Se,ve,He,5075254,4)}}}}}for(let b=0;b<5;b++){let v=5.7-b*7.7+p*1.1;o([p*2.04,0,v],[p*2.04,7.36,v],.086,d,9);for(let A of[3.91,5.25,6.8])n(p*2.04,A,v,1.24,.061,.084,d);n(p*1.77,4.61,v,.35,.74,.38,6451833);for(let A=0;A<4;A++){let y=p*(1.59+A*.26),c=4.05+A*.72;x([y,c,v],[y,c,v-7.7],.4+A%2*.34,.016),p>0&&x([y,c,v],[-y,c-.2,v-2.2-A*.28],.47+.12*A,.012)}}}for(let l=0;l<7;l++){let p=(l%7-3)*3.1+Math.sin(l)*.8;n(p,9,-33,3,18,2,1256760)}for(let l of[-1,1])o([l*1.93,0,-18.95],[l*1.93,4.76,-18.95],.14,8660760,9),n(l*1.93,.44,-18.95,.38,.88,.38,d),r.rod([l*1.93,2.77,-18.95],[l*1.15,3.54,-18.95],.066,u);n(0,3.62,-18.95,4.48,.18,.28,9511192),n(0,4.2,-18.95,4.68,.37,.31,8987931),n(0,4.44,-18.95,4.8,.14,.49,1385777);for(let l of[-18.8,-24.4]){x([-2.36,3.76,l],[2.36,3.76,l],.41,.016);for(let p=-5;p<=5;p++){let b=p*.397,v=3.12+.41*(b/2.36)**2;o([b,v-.151,l],[b,v+.16,l],.115,p%2?16724747:16751448,8,3),r.box(b,v+.18,l,.12,.098,.12,d),r.box(b,v-.162,l,.12,.034,.12,d),s.push([b,v,l+.13,.93,1.15,p%2?16264717:16746821])}}for(let[l,p]of Kd)s.push([l,3.58,p+.16,2.9,1.77,6678015]),n(l,3.69,p,.7,.14,.29,d),n(l,3.595,p,.55,.06,.24,12517375,3),o([l,3.73,p],[Math.sign(l)*2.85,4.03,p],.042,d);o([1.33,4.24,-5],[2.93,4.24,-5],.049,d);let E=new ni(new Vt(1,1),new tt({transparent:!0,blending:Jt,depthWrite:!1,vertexShader:"varying vec3 tint; varying vec2 coord; void main(){coord=uv*2.-1.;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 tint;varying vec2 coord;void main(){float v=dot(coord,coord);float intensity=.42*exp(-6.*v)+.15*exp(-24.*v);gl_FragColor=vec4(tint,intensity);}"}),s.length);s.forEach(([l,p,b,v,A,y],c)=>{E.setMatrixAt(c,new Ve().makeScale(v,A,1).setPosition(l,p,b)),E.setColorAt(c,new we(y))}),i.add(E);let R=r.finish(),f=t.finish();return f.layers.enable(2),R.layers.enable(2),i.add(f,R),R}var Kd=[[1.24,2.3],[-1.28,-7.3],[1.24,-14],[-1.22,-21.4]];async function Zd(i,e){let t=new ia,[r,n]=await Promise.all(["shop-atlas","stone"].map(S=>t.loadAsync("assets/bh/"+S+".webp")));r.colorSpace=vt,r.anisotropy=4,n.wrapS=n.wrapT=Di,e.initTexture(r),e.initTexture(n),await new Promise(S=>setTimeout(S,0));let a=Bd(i,e),o=Hd(),s=Wd(r,hm(),n,o,a.uniforms),u=pm(i,s),d=Xd(Kd,n);i.add(d),i.background=new we(199958);let _=qd(i,e,n,u,d,a,o);return i.add(zd(o,a.uniforms.travel)),_}function Jd(i){let e=document.createElement("canvas");e.width=i?innerWidth<=720?1536:2048:512,e.height=e.width*5/8;let t=e.getContext("2d");t.scale(e.width/1536,e.height/960);let r=t.createLinearGradient(0,0,0,960);["#420607","#bd0b0c","#ff3817","#ff5023","#fc2013","#ac0807","#360008"].forEach((_,S)=>r.addColorStop(S/6,_)),t.fillStyle=r,t.fillRect(0,0,1536,960);let n=t.createRadialGradient(794,440,0,790,443,412);if(n.addColorStop(0,"#ffbe59ac"),n.addColorStop(1,"#ff280000"),t.fillStyle=n,t.fillRect(0,0,1536,960),t.fillStyle="#230907",t.textAlign="center",t.textBaseline="middle",i){t.font="900 146px 'Yu Mincho', 'Hiragino Mincho ProN', serif",[..."\u55B6\u696D\u4E2D"].forEach((_,S)=>{t.lineWidth=3,t.strokeStyle="#250905",t.fillText(_,768,302+S*176),t.strokeText(_,768,302+S*176)}),t.font="bold 34px Space,sans-serif",t.fillText("OPEN  HOURS",768,795),t.beginPath(),t.arc(768,148,42,0,Math.PI*2),t.stroke(),t.fillRect(738,126,60,8),t.fillRect(742,145,52,6);for(let _ of[-1,1])t.save(),t.translate(768+_*15,132),t.rotate(-_*.12),t.fillRect(-4,0,8,39),t.restore();t.beginPath(),t.arc(768,161,5,0,Math.PI*2),t.fill()}else for(let _=0;_<1536;_+=128)t.fillStyle="#75181360",t.fillRect(_,0,4,960);for(let _=0;_<960;_+=24)t.fillStyle="#3101087f",t.fillRect(0,_,1536,3),t.fillStyle="#ffcc8466",t.fillRect(0,_+3,1536,1.8),t.fillStyle="#40000026",t.fillRect(0,_+18,1536,6);let a=147,o=document.createElement("canvas");o.width=o.height=192;let s=o.getContext("2d"),u=s.createImageData(192,192);for(let _=0;_<u.data.length;_+=4)a=Math.imul(a,1664525)+1013904223>>>0,u.data[_]=u.data[_+1]=u.data[_+2]=a>>>24,u.data[_+3]=255;s.putImageData(u,0,0),t.setTransform(1,0,0,1,0,0),t.globalAlpha=.27,t.globalCompositeOperation="soft-light",t.fillStyle=t.createPattern(o,"repeat"),t.fillRect(0,0,e.width,e.height);let d=new Ci(e);return d.colorSpace=vt,d.anisotropy=4,i?new tt({uniforms:{paper:{value:d}},vertexShader:`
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
    }`}):new Ti({map:d})}function mm(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,3,64,64,64);t.addColorStop(0,"#ff5028"),t.addColorStop(.4,"#fe161967"),t.addColorStop(1,"#ed0b0200"),e.fillStyle=t,e.fillRect(0,0,128,128);let r=new Ci(i);return r.colorSpace=vt,new hr({map:r,blending:Jt,opacity:.66,depthWrite:!1})}function $d(i){let e=i?120:9,t=[];for(let r=0;r<=e;r++){let n=r/e,a=.356+.235*Math.pow(Math.sin(Math.PI*n),.52)+.0045*Math.cos(n*80*Math.PI);t.push(new Ee(a,1.68*(n-.5)))}return new Qr(t,i?40:14,-Math.PI)}function gm(){return new Qr([[0,-.98],[.085,-.98],[.085,-.949],[.32,-.949],[.332,-.93],[.332,-.9],[.374,-.891],[.38,-.846],[.36,-.833],[.32,-.833],[.32,.834],[.37,.834],[.38,.857],[.38,.9],[.337,.914],[.337,.98],[.32,.99],[.023,.99],[.023,1.04],[.013,1.05],[.013,2.45]].map(([i,e])=>new Ee(i,e)),18)}async function Sw(i){let e=i.querySelector(".paper-lights"),t=e.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"low-power"});if(!t)return;let r=new la({canvas:e,context:t,alpha:!0,antialias:!1}),n=new fr,a=new Dt(42,1,.06,68),o=new jr({color:3282451,roughness:.27,metalness:.4}),s=new rn(7471103,4),u=new rn(16752472,4.2);s.position.set(-4,3,-2),u.position.set(3,5,3),n.add(s,u,new ra(16762790,.5)),n.fog=new Vn(530974,.054);let d=await Zd(n,r);await new Promise(ne=>setTimeout(ne,0));let _=$d(!0),S=$d(!1),m=Jd(!0),x=Jd(!1),E=mm(),R=gm(),f=new di,l=new Jn(E);l.scale.set(3.35,3.8,1),l.position.z=-.12,f.add(new et(_,m),new et(R,o),l);let p=new et(S,m);p.layers.set(1),f.add(p),n.add(f);let b=new jr({color:11494192,metalness:.63,roughness:.36}),v=new xo(.343,.008,8,56);for(let ne of[-.905,.912]){let te=new et(v,b);te.rotation.x=Math.PI/2,te.position.y=ne,f.add(te)}let A=22,y=new ni(S,x,A),c=new Qr([[0,-.96],[.34,-.96],[.37,-.81],[.37,.81],[.35,.96],[.019,.96],[.019,2.54]].map(([ne,te])=>new Ee(ne,te)),10),M=new ni(c,new Ti({color:2297614}),A),U=new ni(new Vt(1,1),new Ti({map:E.map,blending:Jt,depthWrite:!1,transparent:!0,opacity:.76}),A),P=new mt;function N(ne){let te=0;for(let ve=0;ve<12;ve++)for(let He of[-1,1]){if(He===1&&(ve===4||ve===5))continue;let Se=8-ve*2.7+He*.44;P.position.set(He*1.98,2.31+.12*Math.cos(ve),Se);let ke=.35+.095*Math.sin(ve*9.3+He);P.scale.setScalar(ke),P.rotation.z=.112*Math.sin(13*ne+Se*.51+He)+.024*Math.sin(28*ne+ve),P.position.x+=2.54*ke*Math.sin(P.rotation.z),P.position.y+=2.54*ke*(1-Math.cos(P.rotation.z)),P.updateMatrix(),y.setMatrixAt(te,P.matrix),M.setMatrixAt(te,P.matrix),P.scale.multiplyScalar(4.4),P.position.z+=.08,P.updateMatrix(),U.setMatrixAt(te,P.matrix),te++}for(let ve of[y,M,U])ve.instanceMatrix.needsUpdate=!0}N(0),y.layers.enable(1),n.add(y,M,U);let z=new nt,F=[];for(let ne=1;ne<=740;ne++){let te=2.16*Math.sin(ne*717),ve=5*(ne*.4139%1),He=8-24*(ne*.618%1);F.push(te,ve,He,te,ve,He)}z.setAttribute("position",new Ke(F,3));let C=new ta(z,new tt({transparent:!0,depthWrite:!1,blending:Jt,uniforms:{travel:{value:0}},vertexShader:`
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
       `}));n.add(C);let K,q,O=0,ee=-1,V=!0,$=ne=>(ne=Math.min(1,Math.max(0,ne)),ne*ne*(3-2*ne)),j=0,Me=0,Pe=!1;function X(ne,te){K=ne,q=te;let ve=ne<=720||matchMedia("(pointer:coarse)").matches,Se=Math.min(ve?1.32:1.55,devicePixelRatio,Math.sqrt((ve?53e4:146e4)/(ne*te)))*(Pe?.76:1);r.setDrawingBufferSize(ne,te,Se),d.resize(e.width,e.height,ve||Pe),e.dataset.quality=Pe?"eco":ve?"compact":"full"}function le(ne,te=!1){if(O=0,!V||document.hidden)return;let ve=e.clientWidth,He=e.clientHeight,Se=Number(i.dataset.travel||0)||(te?.001:0);if(!ve||!He||Se===0||!document.body.classList.contains("play")||((ve!==K||He!==q)&&(X(ve,He),ee=-1,j=0),ee===Se))return;let ke=ne-j;ke>=90&&(Me=0),!Pe&&ke<90&&j>0&&(Me=Math.max(0,Me+(ke>29?1:-.7)),Me>=6&&(Pe=!0,X(ve,He))),ee=Se,j=ne;let Ze=ve<=720,ze=ve/He,st=$(Se/.735),at=$((Se-.767)/.218),_t=Math.sin(st*Math.PI),it=1-$(Se/.335),Zt=Ze?6.35:4.08,St=Zt+10*(1-st)-at*(Zt-.55);f.position.set(1.33,1.87,-5),a.aspect=ze,a.fov=42+11*(1-st)+2*_t,a.position.set(-.68*_t+st*(Ze?1.33:1.33-Math.min(1.52,ze*.735))+at*(Ze?-.48:.46),1.41+3.42*it-.56*_t+(Ze?-.61:.44)*st+at*.17,-5+St),a.rotation.set(-.44*it-.084*(1-st)-.046*_t,.097*_t-at*.32,-.095*it+.038*_t-.044*at,"YXZ"),a.updateProjectionMatrix(),f.rotation.z=.0456*Math.sin(Se*10.8),f.position.x=1.33+Math.sin(f.rotation.z)*2.37,f.rotation.y=(Ze?-.04:-.32)+.49*(1-st)-at*.64,Se<.956&&(C.material.uniforms.travel.value=Se,N(Se)),d.paint(a,Se),e.classList.add("painted")}function ge(){O||(O=requestAnimationFrame(le))}e.addEventListener("webglcontextlost",ne=>{ne.preventDefault(),V=!1,e.classList.remove("painted")}),e.addEventListener("webglcontextrestored",()=>{ee=-1,V=!0,ge()}),a.position.set(0,1.41,9),a.layers.enable(1),await Promise.all([r.compileAsync(n,a),d.warm(a)]),a.layers.disable(1),Number(i.dataset.travel)||(await new Promise(ne=>requestAnimationFrame(ne)),le(performance.now(),!0),j=0),i.addEventListener("travel",()=>{O||le(performance.now())}),window.addEventListener("resize",ge),document.addEventListener("visibilitychange",ge),document.addEventListener("motion",()=>{ee=-1,ge()}),ge()}export{Sw as enterAlley};
