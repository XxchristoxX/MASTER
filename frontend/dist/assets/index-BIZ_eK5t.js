var cy=Object.defineProperty;var dy=(n,e,t)=>e in n?cy(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Qa=(n,e,t)=>dy(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zh="170",uy=0,kf=1,hy=2,uv=1,fy=2,Ti=3,Ds=0,an=1,Oi=2,Yi=0,da=1,Ot=2,Ff=3,zf=4,py=5,qs=100,my=101,gy=102,vy=103,yy=104,_y=200,xy=201,by=202,Ey=203,Hu=204,Vu=205,Sy=206,My=207,wy=208,Ty=209,Ay=210,Cy=211,Iy=212,Ly=213,Ry=214,Gu=0,Wu=1,Xu=2,Aa=3,$u=4,qu=5,Yu=6,ju=7,hv=0,Py=1,Ny=2,Is=0,fv=1,pv=2,mv=3,gv=4,Dy=5,vv=6,yv=7,_v=300,Ca=301,Ia=302,Ju=303,Ku=304,td=306,Zu=1e3,Ks=1001,Qu=1002,Zn=1003,By=1004,ll=1005,hi=1006,dd=1007,Zs=1008,ls=1009,xv=1010,bv=1011,Wo=1012,Qh=1013,hr=1014,Hi=1015,ji=1016,ef=1017,tf=1018,La=1020,Ev=35902,Sv=1021,Mv=1022,qn=1023,wv=1024,Tv=1025,ua=1026,Ra=1027,Av=1028,nf=1029,Cv=1030,sf=1031,rf=1033,nc=33776,ic=33777,sc=33778,rc=33779,eh=35840,th=35841,nh=35842,ih=35843,sh=36196,rh=37492,ah=37496,oh=37808,lh=37809,ch=37810,dh=37811,uh=37812,hh=37813,fh=37814,ph=37815,mh=37816,gh=37817,vh=37818,yh=37819,_h=37820,xh=37821,ac=36492,bh=36494,Eh=36495,Iv=36283,Sh=36284,Mh=36285,wh=36286,Uy=3200,Oy=3201,ky=0,Fy=1,xs="",An="srgb",Xa="srgb-linear",nd="linear",ut="srgb",br=7680,Hf=519,zy=512,Hy=513,Vy=514,Lv=515,Gy=516,Wy=517,Xy=518,$y=519,Th=35044,Vf="300 es",Vi=2e3,pc=2001;class $a{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=Math.PI/180,Ah=180/Math.PI;function Ls(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function hn(n,e,t){return Math.max(e,Math.min(t,n))}function qy(n,e){return(n%e+e)%e}function hd(n,e,t){return(1-t)*n+t*e}function ci(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class De{constructor(e=0,t=0){De.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,i,s,r,a,o,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],v=i[8],g=s[0],m=s[3],h=s[6],x=s[1],E=s[4],_=s[7],R=s[2],C=s[5],T=s[8];return r[0]=a*g+o*x+l*R,r[3]=a*m+o*E+l*C,r[6]=a*h+o*_+l*T,r[1]=c*g+u*x+d*R,r[4]=c*m+u*E+d*C,r[7]=c*h+u*_+d*T,r[2]=f*g+p*x+v*R,r[5]=f*m+p*E+v*C,r[8]=f*h+p*_+v*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*r,p=c*r-a*l,v=t*d+i*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return e[0]=d*g,e[1]=(s*c-u*i)*g,e[2]=(o*i-s*a)*g,e[3]=f*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(fd.makeScale(e,t)),this}rotate(e){return this.premultiply(fd.makeRotation(-e)),this}translate(e,t){return this.premultiply(fd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fd=new $e;function Rv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yy(){const n=mc("canvas");return n.style.display="block",n}const Gf={};function go(n){n in Gf||(Gf[n]=!0,console.warn(n))}function jy(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Jy(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ky(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const st={enabled:!0,workingColorSpace:Xa,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ut&&(n.r=Ji(n.r),n.g=Ji(n.g),n.b=Ji(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ut&&(n.r=ha(n.r),n.g=ha(n.g),n.b=ha(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===xs?nd:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ha(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Wf=[.64,.33,.3,.6,.15,.06],Xf=[.2126,.7152,.0722],$f=[.3127,.329],qf=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[Xa]:{primaries:Wf,whitePoint:$f,transfer:nd,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:Xf,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:Wf,whitePoint:$f,transfer:ut,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:Xf,outputColorSpaceConfig:{drawingBufferColorSpace:An}}});let Er;class Zy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Er===void 0&&(Er=mc("canvas")),Er.width=e.width,Er.height=e.height;const i=Er.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Er}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ji(t[i]/255)*255):t[i]=Ji(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qy=0;class Pv{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=Ls(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pd(s[a].image)):r.push(pd(s[a]))}else r=pd(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function pd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zy.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let e_=0;class on extends $a{constructor(e=on.DEFAULT_IMAGE,t=on.DEFAULT_MAPPING,i=Ks,s=Ks,r=hi,a=Zs,o=qn,l=ls,c=on.DEFAULT_ANISOTROPY,u=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=Ls(),this.name="",this.source=new Pv(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_v)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zu:e.x=e.x-Math.floor(e.x);break;case Ks:e.x=e.x<0?0:1;break;case Qu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zu:e.y=e.y-Math.floor(e.y);break;case Ks:e.y=e.y<0?0:1;break;case Qu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=_v;on.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,i=0,s=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],v=l[9],g=l[2],m=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,_=(p+1)/2,R=(h+1)/2,C=(u+f)/4,T=(d+g)/4,L=(v+m)/4;return E>_&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=C/i,r=T/i):_>R?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=C/s,r=L/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=T/r,s=L/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-v)*(m-v)+(d-g)*(d-g)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-v)/x,this.y=(d-g)/x,this.z=(f-u)/x,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class t_ extends $a{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new on(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Pv(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends t_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Nv extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class n_ extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zo{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3];const f=r[a+0],p=r[a+1],v=r[a+2],g=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=v,e[t+3]=g;return}if(d!==g||l!==f||c!==p||u!==v){let m=1-o;const h=l*f+c*p+u*v+d*g,x=h>=0?1:-1,E=1-h*h;if(E>Number.EPSILON){const R=Math.sqrt(E),C=Math.atan2(R,h*x);m=Math.sin(m*C)/R,o=Math.sin(o*C)/R}const _=o*x;if(l=l*m+f*_,c=c*m+p*_,u=u*m+v*_,d=d*m+g*_,m===1-o){const R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],f=r[a+1],p=r[a+2],v=r[a+3];return e[t]=o*v+u*d+l*p-c*f,e[t+1]=l*v+u*f+c*d-o*p,e[t+2]=c*v+u*p+o*f-l*d,e[t+3]=u*v-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),f=l(i/2),p=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*p*v,this._y=c*p*d-f*u*v,this._z=c*u*v+f*p*d,this._w=c*u*d-f*p*v;break;case"YXZ":this._x=f*u*d+c*p*v,this._y=c*p*d-f*u*v,this._z=c*u*v-f*p*d,this._w=c*u*d+f*p*v;break;case"ZXY":this._x=f*u*d-c*p*v,this._y=c*p*d+f*u*v,this._z=c*u*v+f*p*d,this._w=c*u*d-f*p*v;break;case"ZYX":this._x=f*u*d-c*p*v,this._y=c*p*d+f*u*v,this._z=c*u*v-f*p*d,this._w=c*u*d+f*p*v;break;case"YZX":this._x=f*u*d+c*p*v,this._y=c*p*d+f*u*v,this._z=c*u*v-f*p*d,this._w=c*u*d-f*p*v;break;case"XZY":this._x=f*u*d-c*p*v,this._y=c*p*d-f*u*v,this._z=c*u*v+f*p*d,this._w=c*u*d+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return md.copy(this).projectOnVector(e),this.sub(md)}reflect(e){return this.sub(md.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const md=new P,jf=new Zo;class Qo{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cl.copy(i.boundingBox)),cl.applyMatrix4(e.matrixWorld),this.union(cl)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(eo),dl.subVectors(this.max,eo),Sr.subVectors(e.a,eo),Mr.subVectors(e.b,eo),wr.subVectors(e.c,eo),hs.subVectors(Mr,Sr),fs.subVectors(wr,Mr),Os.subVectors(Sr,wr);let t=[0,-hs.z,hs.y,0,-fs.z,fs.y,0,-Os.z,Os.y,hs.z,0,-hs.x,fs.z,0,-fs.x,Os.z,0,-Os.x,-hs.y,hs.x,0,-fs.y,fs.x,0,-Os.y,Os.x,0];return!gd(t,Sr,Mr,wr,dl)||(t=[1,0,0,0,1,0,0,0,1],!gd(t,Sr,Mr,wr,dl))?!1:(ul.crossVectors(hs,fs),t=[ul.x,ul.y,ul.z],gd(t,Sr,Mr,wr,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bi=[new P,new P,new P,new P,new P,new P,new P,new P],Dn=new P,cl=new Qo,Sr=new P,Mr=new P,wr=new P,hs=new P,fs=new P,Os=new P,eo=new P,dl=new P,ul=new P,ks=new P;function gd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ks.fromArray(n,r);const o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=e.dot(ks),c=t.dot(ks),u=i.dot(ks);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const i_=new Qo,to=new P,vd=new P;class el{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):i_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);const t=to.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(to,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(vd)),this.expandByPoint(to.copy(e.center).sub(vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new P,yd=new P,hl=new P,ps=new P,_d=new P,fl=new P,xd=new P;class af{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yd.copy(e).add(t).multiplyScalar(.5),hl.copy(t).sub(e).normalize(),ps.copy(this.origin).sub(yd);const r=e.distanceTo(t)*.5,a=-this.direction.dot(hl),o=ps.dot(this.direction),l=-ps.dot(hl),c=ps.lengthSq(),u=Math.abs(1-a*a);let d,f,p,v;if(u>0)if(d=a*l-o,f=a*o-l,v=r*u,d>=0)if(f>=-v)if(f<=v){const g=1/u;d*=g,f*=g,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yd).addScaledVector(hl,f),p}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);const i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,s,r){_d.subVectors(t,e),fl.subVectors(i,e),xd.crossVectors(_d,fl);let a=this.direction.dot(xd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ps.subVectors(this.origin,e);const l=o*this.direction.dot(fl.crossVectors(ps,fl));if(l<0)return null;const c=o*this.direction.dot(_d.cross(ps));if(c<0||l+c>a)return null;const u=-o*ps.dot(xd);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,i,s,r,a,o,l,c,u,d,f,p,v,g,m){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,f,p,v,g,m)}set(e,t,i,s,r,a,o,l,c,u,d,f,p,v,g,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=v,h[11]=g,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*u,p=a*d,v=o*u,g=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+v*c,t[5]=f-g*c,t[9]=-o*l,t[2]=g-f*c,t[6]=v+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,p=l*d,v=c*u,g=c*d;t[0]=f+g*o,t[4]=v*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-v,t[6]=g+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,p=l*d,v=c*u,g=c*d;t[0]=f-g*o,t[4]=-a*d,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*u,t[9]=g-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,p=a*d,v=o*u,g=o*d;t[0]=l*u,t[4]=v*c-p,t[8]=f*c+g,t[1]=l*d,t[5]=g*c+f,t[9]=p*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,v=o*l,g=o*c;t[0]=l*u,t[4]=g-f*d,t[8]=v*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+v,t[10]=f-g*d}else if(e.order==="XZY"){const f=a*l,p=a*c,v=o*l,g=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+g,t[5]=a*u,t[9]=p*d-v,t[2]=v*d-p,t[6]=o*u,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s_,e,r_)}lookAt(e,t,i){const s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),ms.crossVectors(i,mn),ms.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),ms.crossVectors(i,mn)),ms.normalize(),pl.crossVectors(mn,ms),s[0]=ms.x,s[4]=pl.x,s[8]=mn.x,s[1]=ms.y,s[5]=pl.y,s[9]=mn.y,s[2]=ms.z,s[6]=pl.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],v=i[2],g=i[6],m=i[10],h=i[14],x=i[3],E=i[7],_=i[11],R=i[15],C=s[0],T=s[4],L=s[8],M=s[12],y=s[1],I=s[5],k=s[9],O=s[13],W=s[2],j=s[6],$=s[10],Z=s[14],V=s[3],ie=s[7],re=s[11],Se=s[15];return r[0]=a*C+o*y+l*W+c*V,r[4]=a*T+o*I+l*j+c*ie,r[8]=a*L+o*k+l*$+c*re,r[12]=a*M+o*O+l*Z+c*Se,r[1]=u*C+d*y+f*W+p*V,r[5]=u*T+d*I+f*j+p*ie,r[9]=u*L+d*k+f*$+p*re,r[13]=u*M+d*O+f*Z+p*Se,r[2]=v*C+g*y+m*W+h*V,r[6]=v*T+g*I+m*j+h*ie,r[10]=v*L+g*k+m*$+h*re,r[14]=v*M+g*O+m*Z+h*Se,r[3]=x*C+E*y+_*W+R*V,r[7]=x*T+E*I+_*j+R*ie,r[11]=x*L+E*k+_*$+R*re,r[15]=x*M+E*O+_*Z+R*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],v=e[3],g=e[7],m=e[11],h=e[15];return v*(+r*l*d-s*c*d-r*o*f+i*c*f+s*o*p-i*l*p)+g*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*u-r*l*u)+m*(+t*c*d-t*o*p-r*a*d+i*a*p+r*o*u-i*c*u)+h*(-s*o*u-t*l*d+t*o*f+s*a*d-i*a*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],v=e[12],g=e[13],m=e[14],h=e[15],x=d*m*c-g*f*c+g*l*p-o*m*p-d*l*h+o*f*h,E=v*f*c-u*m*c-v*l*p+a*m*p+u*l*h-a*f*h,_=u*g*c-v*d*c+v*o*p-a*g*p-u*o*h+a*d*h,R=v*d*l-u*g*l-v*o*f+a*g*f+u*o*m-a*d*m,C=t*x+i*E+s*_+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/C;return e[0]=x*T,e[1]=(g*f*r-d*m*r-g*s*p+i*m*p+d*s*h-i*f*h)*T,e[2]=(o*m*r-g*l*r+g*s*c-i*m*c-o*s*h+i*l*h)*T,e[3]=(d*l*r-o*f*r-d*s*c+i*f*c+o*s*p-i*l*p)*T,e[4]=E*T,e[5]=(u*m*r-v*f*r+v*s*p-t*m*p-u*s*h+t*f*h)*T,e[6]=(v*l*r-a*m*r-v*s*c+t*m*c+a*s*h-t*l*h)*T,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*p+t*l*p)*T,e[8]=_*T,e[9]=(v*d*r-u*g*r-v*i*p+t*g*p+u*i*h-t*d*h)*T,e[10]=(a*g*r-v*o*r+v*i*c-t*g*c-a*i*h+t*o*h)*T,e[11]=(u*o*r-a*d*r-u*i*c+t*d*c+a*i*p-t*o*p)*T,e[12]=R*T,e[13]=(u*g*s-v*d*s+v*i*f-t*g*f-u*i*m+t*d*m)*T,e[14]=(v*o*s-a*g*s-v*i*l+t*g*l+a*i*m-t*o*m)*T,e[15]=(a*d*s-u*o*s+u*i*l-t*d*l-a*i*f+t*o*f)*T,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,f=r*c,p=r*u,v=r*d,g=a*u,m=a*d,h=o*d,x=l*c,E=l*u,_=l*d,R=i.x,C=i.y,T=i.z;return s[0]=(1-(g+h))*R,s[1]=(p+_)*R,s[2]=(v-E)*R,s[3]=0,s[4]=(p-_)*C,s[5]=(1-(f+h))*C,s[6]=(m+x)*C,s[7]=0,s[8]=(v+E)*T,s[9]=(m-x)*T,s[10]=(1-(f+g))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Tr.set(s[0],s[1],s[2]).length();const a=Tr.set(s[4],s[5],s[6]).length(),o=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bn.copy(this);const c=1/r,u=1/a,d=1/o;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Vi){const l=this.elements,c=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let p,v;if(o===Vi)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===pc)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Vi){const l=this.elements,c=1/(t-e),u=1/(i-s),d=1/(a-r),f=(t+e)*c,p=(i+s)*u;let v,g;if(o===Vi)v=(a+r)*d,g=-2*d;else if(o===pc)v=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Tr=new P,Bn=new gt,s_=new P(0,0,0),r_=new P(1,1,1),ms=new P,pl=new P,mn=new P,Jf=new gt,Kf=new Zo;class cs{constructor(e=0,t=0,i=0,s=cs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kf.setFromEuler(this),this.setFromQuaternion(Kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cs.DEFAULT_ORDER="XYZ";class Dv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let a_=0;const Zf=new P,Ar=new Zo,Si=new gt,ml=new P,no=new P,o_=new P,l_=new Zo,Qf=new P(1,0,0),ep=new P(0,1,0),tp=new P(0,0,1),np={type:"added"},c_={type:"removed"},Cr={type:"childadded",child:null},bd={type:"childremoved",child:null};class Vt extends $a{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new P,t=new cs,i=new Zo,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new $e}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(Qf,e)}rotateY(e){return this.rotateOnAxis(ep,e)}rotateZ(e){return this.rotateOnAxis(tp,e)}translateOnAxis(e,t){return Zf.copy(e).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qf,e)}translateY(e){return this.translateOnAxis(ep,e)}translateZ(e){return this.translateOnAxis(tp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ml.copy(e):ml.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(no,ml,this.up):Si.lookAt(ml,no,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(Si),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(np),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c_),bd.child=e,this.dispatchEvent(bd),bd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(np),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,o_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,l_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Vt.DEFAULT_UP=new P(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new P,Mi=new P,Ed=new P,wi=new P,Ir=new P,Lr=new P,ip=new P,Sd=new P,Md=new P,wd=new P,Td=new pt,Ad=new pt,Cd=new pt;class In{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Un.subVectors(e,t),s.cross(Un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Un.subVectors(s,t),Mi.subVectors(i,t),Ed.subVectors(e,t);const a=Un.dot(Un),o=Un.dot(Mi),l=Un.dot(Ed),c=Mi.dot(Mi),u=Mi.dot(Ed),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(c*l-o*u)*f,v=(a*u-o*l)*f;return r.set(1-p-v,v,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Td.setScalar(0),Ad.setScalar(0),Cd.setScalar(0),Td.fromBufferAttribute(e,t),Ad.fromBufferAttribute(e,i),Cd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Td,r.x),a.addScaledVector(Ad,r.y),a.addScaledVector(Cd,r.z),a}static isFrontFacing(e,t,i,s){return Un.subVectors(i,t),Mi.subVectors(e,t),Un.cross(Mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Un.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return In.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ir.subVectors(s,i),Lr.subVectors(r,i),Sd.subVectors(e,i);const l=Ir.dot(Sd),c=Lr.dot(Sd);if(l<=0&&c<=0)return t.copy(i);Md.subVectors(e,s);const u=Ir.dot(Md),d=Lr.dot(Md);if(u>=0&&d<=u)return t.copy(s);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Ir,a);wd.subVectors(e,r);const p=Ir.dot(wd),v=Lr.dot(wd);if(v>=0&&p<=v)return t.copy(r);const g=p*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(Lr,o);const m=u*v-p*d;if(m<=0&&d-u>=0&&p-v>=0)return ip.subVectors(r,s),o=(d-u)/(d-u+(p-v)),t.copy(s).addScaledVector(ip,o);const h=1/(m+g+f);return a=g*h,o=f*h,t.copy(i).addScaledVector(Ir,a).addScaledVector(Lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Bv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},gl={h:0,s:0,l:0};function Id(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ae{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=qy(e,1),t=hn(t,0,1),i=hn(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Id(a,r,e+1/3),this.g=Id(a,r,e),this.b=Id(a,r,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=An){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){const i=Bv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return st.fromWorkingColorSpace($t.copy(this),e),Math.round(hn($t.r*255,0,255))*65536+Math.round(hn($t.g*255,0,255))*256+Math.round(hn($t.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace($t.copy(this),t);const i=$t.r,s=$t.g,r=$t.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=An){st.fromWorkingColorSpace($t.copy(this),e);const t=$t.r,i=$t.g,s=$t.b;return e!==An?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(gl);const i=hd(gs.h,gl.h,t),s=hd(gs.s,gl.s,t),r=hd(gs.l,gl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new ae;ae.NAMES=Bv;let d_=0;class vr extends $a{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=Ls(),this.name="",this.blending=da,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hu,this.blendDst=Vu,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==da&&(i.blending=this.blending),this.side!==Ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hu&&(i.blendSrc=this.blendSrc),this.blendDst!==Vu&&(i.blendDst=this.blendDst),this.blendEquation!==qs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Aa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==br&&(i.stencilFail=this.stencilFail),this.stencilZFail!==br&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==br&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class di extends vr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=hv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lt=new P,vl=new De;class Ft{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Th,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vl.fromBufferAttribute(this,t),vl.applyMatrix3(e),this.setXY(t,vl.x,vl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Th&&(e.usage=this.usage),e}}class Uv extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ov extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class vt extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}}let u_=0;const Sn=new gt,Ld=new Vt,Rr=new P,gn=new Qo,io=new Qo,Ut=new P;class Mt extends $a{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rv(e)?Ov:Uv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return Ld.lookAt(e),Ld.updateMatrix(),this.applyMatrix4(Ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new el);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];io.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(gn.min,io.min),gn.expandByPoint(Ut),Ut.addVectors(gn.max,io.max),gn.expandByPoint(Ut)):(gn.expandByPoint(io.min),gn.expandByPoint(io.max))}gn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ut.fromBufferAttribute(o,c),l&&(Rr.fromBufferAttribute(e,c),Ut.add(Rr)),s=Math.max(s,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new P,l[L]=new P;const c=new P,u=new P,d=new P,f=new De,p=new De,v=new De,g=new P,m=new P;function h(L,M,y){c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,M),d.fromBufferAttribute(i,y),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,M),v.fromBufferAttribute(r,y),u.sub(c),d.sub(c),p.sub(f),v.sub(f);const I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(I),o[L].add(g),o[M].add(g),o[y].add(g),l[L].add(m),l[M].add(m),l[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,M=x.length;L<M;++L){const y=x[L],I=y.start,k=y.count;for(let O=I,W=I+k;O<W;O+=3)h(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const E=new P,_=new P,R=new P,C=new P;function T(L){R.fromBufferAttribute(s,L),C.copy(R);const M=o[L];E.copy(M),E.sub(R.multiplyScalar(R.dot(M))).normalize(),_.crossVectors(C,M);const I=_.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,I)}for(let L=0,M=x.length;L<M;++L){const y=x[L],I=y.start,k=y.count;for(let O=I,W=I+k;O<W;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,d=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){const v=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let p=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*u;for(let h=0;h<u;h++)f[v++]=c[p++]}return new Ft(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sp=new gt,Fs=new af,yl=new el,rp=new P,_l=new P,xl=new P,bl=new P,Rd=new P,El=new P,ap=new P,Sl=new P;class kt extends Vt{constructor(e=new Mt,t=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){El.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(Rd.fromBufferAttribute(d,e),a?El.addScaledVector(Rd,u):El.addScaledVector(Rd.sub(t),u))}t.add(El)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yl.copy(i.boundingSphere),yl.applyMatrix4(r),Fs.copy(e.ray).recast(e.near),!(yl.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(yl,rp)===null||Fs.origin.distanceToSquared(rp)>(e.far-e.near)**2))&&(sp.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(sp),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){const m=f[v],h=a[m.materialIndex],x=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,R=E;_<R;_+=3){const C=o.getX(_),T=o.getX(_+1),L=o.getX(_+2);s=Ml(this,h,e,i,c,u,d,C,T,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=v,h=g;m<h;m+=3){const x=o.getX(m),E=o.getX(m+1),_=o.getX(m+2);s=Ml(this,a,e,i,c,u,d,x,E,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){const m=f[v],h=a[m.materialIndex],x=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,R=E;_<R;_+=3){const C=_,T=_+1,L=_+2;s=Ml(this,h,e,i,c,u,d,C,T,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=v,h=g;m<h;m+=3){const x=m,E=m+1,_=m+2;s=Ml(this,a,e,i,c,u,d,x,E,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function h_(n,e,t,i,s,r,a,o){let l;if(e.side===an?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ds,o),l===null)return null;Sl.copy(o),Sl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Sl);return c<t.near||c>t.far?null:{distance:c,point:Sl.clone(),object:n}}function Ml(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,_l),n.getVertexPosition(l,xl),n.getVertexPosition(c,bl);const u=h_(n,e,t,i,_l,xl,bl,ap);if(u){const d=new P;In.getBarycoord(ap,_l,xl,bl,d),s&&(u.uv=In.getInterpolatedAttribute(s,o,l,c,d,new De)),r&&(u.uv1=In.getInterpolatedAttribute(r,o,l,c,d,new De)),a&&(u.normal=In.getInterpolatedAttribute(a,o,l,c,d,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new P,materialIndex:0};In.getNormal(_l,xl,bl,f.normal),u.face=f,u.barycoord=d}return u}class qa extends Mt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,p=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2));function v(g,m,h,x,E,_,R,C,T,L,M){const y=_/T,I=R/L,k=_/2,O=R/2,W=C/2,j=T+1,$=L+1;let Z=0,V=0;const ie=new P;for(let re=0;re<$;re++){const Se=re*I-O;for(let Fe=0;Fe<j;Fe++){const ze=Fe*y-k;ie[g]=ze*x,ie[m]=Se*E,ie[h]=W,c.push(ie.x,ie.y,ie.z),ie[g]=0,ie[m]=0,ie[h]=C>0?1:-1,u.push(ie.x,ie.y,ie.z),d.push(Fe/T),d.push(1-re/L),Z+=1}}for(let re=0;re<L;re++)for(let Se=0;Se<T;Se++){const Fe=f+Se+j*re,ze=f+Se+j*(re+1),Y=f+(Se+1)+j*(re+1),ee=f+(Se+1)+j*re;l.push(Fe,ze,ee),l.push(ze,Y,ee),V+=6}o.addGroup(p,V,M),p+=V,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Pa(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function tn(n){const e={};for(let t=0;t<n.length;t++){const i=Pa(n[t]);for(const s in i)e[s]=i[s]}return e}function f_(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function kv(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Xo={clone:Pa,merge:tn};var p_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jt extends vr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p_,this.fragmentShader=m_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pa(e.uniforms),this.uniformsGroups=f_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Fv extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vs=new P,op=new De,lp=new De;class fn extends Fv{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ah*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ud*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ah*2*Math.atan(Math.tan(ud*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,op,lp),t.subVectors(lp,op)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ud*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Pr=-90,Nr=1;class g_ extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(Pr,Nr,e,t);s.layers=this.layers,this.add(s);const r=new fn(Pr,Nr,e,t);r.layers=this.layers,this.add(r);const a=new fn(Pr,Nr,e,t);a.layers=this.layers,this.add(a);const o=new fn(Pr,Nr,e,t);o.layers=this.layers,this.add(o);const l=new fn(Pr,Nr,e,t);l.layers=this.layers,this.add(l);const c=new fn(Pr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class zv extends on{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ca,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class v_ extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new zv(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qa(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:Pa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Yi});r.uniforms.tEquirect.value=t;const a=new kt(s,r),o=t.minFilter;return t.minFilter===Zs&&(t.minFilter=hi),new g_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Pd=new P,y_=new P,__=new $e;class Ws{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Pd.subVectors(i,t).cross(y_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Pd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||__.getNormalMatrix(e),s=this.coplanarPoint(Pd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zs=new el,wl=new P;class of{constructor(e=new Ws,t=new Ws,i=new Ws,s=new Ws,r=new Ws,a=new Ws){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vi){const i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],f=s[7],p=s[8],v=s[9],g=s[10],m=s[11],h=s[12],x=s[13],E=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,m-p,_-h).normalize(),i[1].setComponents(l+r,f+c,m+p,_+h).normalize(),i[2].setComponents(l+a,f+u,m+v,_+x).normalize(),i[3].setComponents(l-a,f-u,m-v,_-x).normalize(),i[4].setComponents(l-o,f-d,m-g,_-E).normalize(),t===Vi)i[5].setComponents(l+o,f+d,m+g,_+E).normalize();else if(t===pc)i[5].setComponents(o,d,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){return zs.center.set(0,0,0),zs.radius=.7071067811865476,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(wl.x=s.normal.x>0?e.max.x:e.min.x,wl.y=s.normal.y>0?e.max.y:e.min.y,wl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hv(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function x_(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<d.length;p++){const v=d[f],g=d[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){const g=d[p];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class tl extends Mt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,f=t/l,p=[],v=[],g=[],m=[];for(let h=0;h<u;h++){const x=h*f-a;for(let E=0;E<c;E++){const _=E*d-r;v.push(_,-x,0),g.push(0,0,1),m.push(E/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<o;x++){const E=x+c*h,_=x+c*(h+1),R=x+1+c*(h+1),C=x+1+c*h;p.push(E,_,C),p.push(_,R,C)}this.setIndex(p),this.setAttribute("position",new vt(v,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tl(e.width,e.height,e.widthSegments,e.heightSegments)}}var b_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,S_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A_=`#ifdef USE_AOMAP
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
#endif`,C_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I_=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,L_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N_=`float G_BlinnPhong_Implicit( ) {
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
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,D_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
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
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,B_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,W_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,X_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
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
#endif`,fx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_x=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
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
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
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
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lx=`#if defined( USE_POINTS_UV )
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
#endif`,Rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`#ifdef USE_MORPHTARGETS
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
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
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
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ib=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,sb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif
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
#endif`,rb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ab=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ob=`#ifdef USE_SKINNING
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
#endif`,lb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cb=`#ifdef USE_SKINNING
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
#endif`,db=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ub=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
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
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pb=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mb=`#ifdef USE_TRANSMISSION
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
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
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
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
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
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_b=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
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
}`,Ab=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cb=`#define DISTANCE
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
}`,Ib=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pb=`uniform float scale;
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
}`,Nb=`uniform vec3 diffuse;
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
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Db=`#include <common>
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
}`,Bb=`uniform vec3 diffuse;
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
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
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
}`,Ub=`#define LAMBERT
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
}`,Ob=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kb=`#define MATCAP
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
}`,Fb=`#define MATCAP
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
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zb=`#define NORMAL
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
}`,Hb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vb=`#define PHONG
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
}`,Gb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wb=`#define STANDARD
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
}`,Xb=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,$b=`#define TOON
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
}`,qb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yb=`uniform float size;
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
}`,jb=`uniform vec3 diffuse;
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
}`,Jb=`#include <common>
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
}`,Kb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zb=`uniform float rotation;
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
}`,Qb=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:b_,alphahash_pars_fragment:E_,alphamap_fragment:S_,alphamap_pars_fragment:M_,alphatest_fragment:w_,alphatest_pars_fragment:T_,aomap_fragment:A_,aomap_pars_fragment:C_,batching_pars_vertex:I_,batching_vertex:L_,begin_vertex:R_,beginnormal_vertex:P_,bsdfs:N_,iridescence_fragment:D_,bumpmap_pars_fragment:B_,clipping_planes_fragment:U_,clipping_planes_pars_fragment:O_,clipping_planes_pars_vertex:k_,clipping_planes_vertex:F_,color_fragment:z_,color_pars_fragment:H_,color_pars_vertex:V_,color_vertex:G_,common:W_,cube_uv_reflection_fragment:X_,defaultnormal_vertex:$_,displacementmap_pars_vertex:q_,displacementmap_vertex:Y_,emissivemap_fragment:j_,emissivemap_pars_fragment:J_,colorspace_fragment:K_,colorspace_pars_fragment:Z_,envmap_fragment:Q_,envmap_common_pars_fragment:ex,envmap_pars_fragment:tx,envmap_pars_vertex:nx,envmap_physical_pars_fragment:fx,envmap_vertex:ix,fog_vertex:sx,fog_pars_vertex:rx,fog_fragment:ax,fog_pars_fragment:ox,gradientmap_pars_fragment:lx,lightmap_pars_fragment:cx,lights_lambert_fragment:dx,lights_lambert_pars_fragment:ux,lights_pars_begin:hx,lights_toon_fragment:px,lights_toon_pars_fragment:mx,lights_phong_fragment:gx,lights_phong_pars_fragment:vx,lights_physical_fragment:yx,lights_physical_pars_fragment:_x,lights_fragment_begin:xx,lights_fragment_maps:bx,lights_fragment_end:Ex,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:Mx,logdepthbuf_pars_vertex:wx,logdepthbuf_vertex:Tx,map_fragment:Ax,map_pars_fragment:Cx,map_particle_fragment:Ix,map_particle_pars_fragment:Lx,metalnessmap_fragment:Rx,metalnessmap_pars_fragment:Px,morphinstance_vertex:Nx,morphcolor_vertex:Dx,morphnormal_vertex:Bx,morphtarget_pars_vertex:Ux,morphtarget_vertex:Ox,normal_fragment_begin:kx,normal_fragment_maps:Fx,normal_pars_fragment:zx,normal_pars_vertex:Hx,normal_vertex:Vx,normalmap_pars_fragment:Gx,clearcoat_normal_fragment_begin:Wx,clearcoat_normal_fragment_maps:Xx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:qx,opaque_fragment:Yx,packing:jx,premultiplied_alpha_fragment:Jx,project_vertex:Kx,dithering_fragment:Zx,dithering_pars_fragment:Qx,roughnessmap_fragment:eb,roughnessmap_pars_fragment:tb,shadowmap_pars_fragment:nb,shadowmap_pars_vertex:ib,shadowmap_vertex:sb,shadowmask_pars_fragment:rb,skinbase_vertex:ab,skinning_pars_vertex:ob,skinning_vertex:lb,skinnormal_vertex:cb,specularmap_fragment:db,specularmap_pars_fragment:ub,tonemapping_fragment:hb,tonemapping_pars_fragment:fb,transmission_fragment:pb,transmission_pars_fragment:mb,uv_pars_fragment:gb,uv_pars_vertex:vb,uv_vertex:yb,worldpos_vertex:_b,background_vert:xb,background_frag:bb,backgroundCube_vert:Eb,backgroundCube_frag:Sb,cube_vert:Mb,cube_frag:wb,depth_vert:Tb,depth_frag:Ab,distanceRGBA_vert:Cb,distanceRGBA_frag:Ib,equirect_vert:Lb,equirect_frag:Rb,linedashed_vert:Pb,linedashed_frag:Nb,meshbasic_vert:Db,meshbasic_frag:Bb,meshlambert_vert:Ub,meshlambert_frag:Ob,meshmatcap_vert:kb,meshmatcap_frag:Fb,meshnormal_vert:zb,meshnormal_frag:Hb,meshphong_vert:Vb,meshphong_frag:Gb,meshphysical_vert:Wb,meshphysical_frag:Xb,meshtoon_vert:$b,meshtoon_frag:qb,points_vert:Yb,points_frag:jb,shadow_vert:Jb,shadow_frag:Kb,sprite_vert:Zb,sprite_frag:Qb},he={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ai={basic:{uniforms:tn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:tn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ae(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:tn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:tn([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:tn([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new ae(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:tn([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:tn([he.points,he.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:tn([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:tn([he.common,he.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:tn([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:tn([he.sprite,he.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:tn([he.common,he.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:tn([he.lights,he.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ai.physical={uniforms:tn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Tl={r:0,b:0,g:0},Hs=new cs,eE=new gt;function tE(n,e,t,i,s,r,a){const o=new ae(0);let l=r===!0?0:1,c,u,d=null,f=0,p=null;function v(x){let E=x.isScene===!0?x.background:null;return E&&E.isTexture&&(E=(x.backgroundBlurriness>0?t:e).get(E)),E}function g(x){let E=!1;const _=v(x);_===null?h(o,l):_&&_.isColor&&(h(_,1),E=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,E){const _=v(E);_&&(_.isCubeTexture||_.mapping===td)?(u===void 0&&(u=new kt(new qa(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Pa(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Hs.copy(E.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(eE.makeRotationFromEuler(Hs)),u.material.toneMapped=st.getTransfer(_.colorSpace)!==ut,(d!==_||f!==_.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=_,f=_.version,p=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new kt(new tl(2,2),new jt({name:"BackgroundMaterial",uniforms:Pa(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=st.getTransfer(_.colorSpace)!==ut,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=_,f=_.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function h(x,E){x.getRGB(Tl,kv(n)),i.buffers.color.setClear(Tl.r,Tl.g,Tl.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(x,E=1){o.set(x),l=E,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,h(o,l)},render:g,addToRenderList:m}}function nE(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(y,I,k,O,W){let j=!1;const $=d(O,k,I);r!==$&&(r=$,c(r.object)),j=p(y,O,k,W),j&&v(y,O,k,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,_(y,I,k,O),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function d(y,I,k){const O=k.wireframe===!0;let W=i[y.id];W===void 0&&(W={},i[y.id]=W);let j=W[I.id];j===void 0&&(j={},W[I.id]=j);let $=j[O];return $===void 0&&($=f(l()),j[O]=$),$}function f(y){const I=[],k=[],O=[];for(let W=0;W<t;W++)I[W]=0,k[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:O,object:y,attributes:{},index:null}}function p(y,I,k,O){const W=r.attributes,j=I.attributes;let $=0;const Z=k.getAttributes();for(const V in Z)if(Z[V].location>=0){const re=W[V];let Se=j[V];if(Se===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(Se=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(Se=y.instanceColor)),re===void 0||re.attribute!==Se||Se&&re.data!==Se.data)return!0;$++}return r.attributesNum!==$||r.index!==O}function v(y,I,k,O){const W={},j=I.attributes;let $=0;const Z=k.getAttributes();for(const V in Z)if(Z[V].location>=0){let re=j[V];re===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(re=y.instanceColor));const Se={};Se.attribute=re,re&&re.data&&(Se.data=re.data),W[V]=Se,$++}r.attributes=W,r.attributesNum=$,r.index=O}function g(){const y=r.newAttributes;for(let I=0,k=y.length;I<k;I++)y[I]=0}function m(y){h(y,0)}function h(y,I){const k=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;k[y]=1,O[y]===0&&(n.enableVertexAttribArray(y),O[y]=1),W[y]!==I&&(n.vertexAttribDivisor(y,I),W[y]=I)}function x(){const y=r.newAttributes,I=r.enabledAttributes;for(let k=0,O=I.length;k<O;k++)I[k]!==y[k]&&(n.disableVertexAttribArray(k),I[k]=0)}function E(y,I,k,O,W,j,$){$===!0?n.vertexAttribIPointer(y,I,k,W,j):n.vertexAttribPointer(y,I,k,O,W,j)}function _(y,I,k,O){g();const W=O.attributes,j=k.getAttributes(),$=I.defaultAttributeValues;for(const Z in j){const V=j[Z];if(V.location>=0){let ie=W[Z];if(ie===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor)),ie!==void 0){const re=ie.normalized,Se=ie.itemSize,Fe=e.get(ie);if(Fe===void 0)continue;const ze=Fe.buffer,Y=Fe.type,ee=Fe.bytesPerElement,be=Y===n.INT||Y===n.UNSIGNED_INT||ie.gpuType===Qh;if(ie.isInterleavedBufferAttribute){const se=ie.data,Te=se.stride,Ne=ie.offset;if(se.isInstancedInterleavedBuffer){for(let Ve=0;Ve<V.locationSize;Ve++)h(V.location+Ve,se.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ve=0;Ve<V.locationSize;Ve++)m(V.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let Ve=0;Ve<V.locationSize;Ve++)E(V.location+Ve,Se/V.locationSize,Y,re,Te*ee,(Ne+Se/V.locationSize*Ve)*ee,be)}else{if(ie.isInstancedBufferAttribute){for(let se=0;se<V.locationSize;se++)h(V.location+se,ie.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let se=0;se<V.locationSize;se++)m(V.location+se);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let se=0;se<V.locationSize;se++)E(V.location+se,Se/V.locationSize,Y,re,Se*ee,Se/V.locationSize*se*ee,be)}}else if($!==void 0){const re=$[Z];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(V.location,re);break;case 3:n.vertexAttrib3fv(V.location,re);break;case 4:n.vertexAttrib4fv(V.location,re);break;default:n.vertexAttrib1fv(V.location,re)}}}}x()}function R(){L();for(const y in i){const I=i[y];for(const k in I){const O=I[k];for(const W in O)u(O[W].object),delete O[W];delete I[k]}delete i[y]}}function C(y){if(i[y.id]===void 0)return;const I=i[y.id];for(const k in I){const O=I[k];for(const W in O)u(O[W].object),delete O[W];delete I[k]}delete i[y.id]}function T(y){for(const I in i){const k=i[I];if(k[y.id]===void 0)continue;const O=k[y.id];for(const W in O)u(O[W].object),delete O[W];delete k[y.id]}}function L(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function iE(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let v=0;v<d;v++)p+=u[v];t.update(p,i,1)}function l(c,u,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)a(c[v],u[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g]*f[g];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function sE(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==qn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const L=T===ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ls&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Hi&&!L)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=v>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:_,vertexTextures:R,maxSamples:C}}function rE(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Ws,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const v=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,h=n.get(d);if(!s||v===null||v.length===0||r&&!m)r?u(null):c();else{const x=r?0:i,E=x*4;let _=h.clippingState||null;l.value=_,_=u(v,f,E,p);for(let R=0;R!==E;++R)_[R]=t[R];h.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,v){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const h=p+g*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<h)&&(m=new Float32Array(h));for(let E=0,_=p;E!==g;++E,_+=4)a.copy(d[E]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function aE(n){let e=new WeakMap;function t(a,o){return o===Ju?a.mapping=Ca:o===Ku&&(a.mapping=Ia),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ju||o===Ku)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new v_(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Vv extends Fv{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Jr=4,cp=[.125,.215,.35,.446,.526,.582],Ys=20,Nd=new Vv,dp=new ae;let Dd=null,Bd=0,Ud=0,Od=!1;const Xs=(1+Math.sqrt(5))/2,Dr=1/Xs,up=[new P(-Xs,Dr,0),new P(Xs,Dr,0),new P(-Dr,0,Xs),new P(Dr,0,Xs),new P(0,Xs,-Dr),new P(0,Xs,Dr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class hp{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Dd=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dd,Bd,Ud),this._renderer.xr.enabled=Od,e.scissorTest=!1,Al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ca||e.mapping===Ia?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dd=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:ji,format:qn,colorSpace:Xa,depthBuffer:!1},s=fp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fp(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oE(r)),this._blurMaterial=lE(r,e,t)}return s}_compileMaterial(e){const t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,Nd)}_sceneToCubeUV(e,t,i,s){const o=new fn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(dp),u.toneMapping=Is,u.autoClear=!1;const p=new di({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),v=new kt(new qa,p);let g=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,g=!0):(p.color.copy(dp),g=!0);for(let h=0;h<6;h++){const x=h%3;x===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):x===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));const E=this._cubeSize;Al(s,x*E,h>2?E:0,E,E),u.setRenderTarget(s),g&&u.render(v,o),u.render(e,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ca||e.mapping===Ia;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pp());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Al(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Nd)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=up[(s-r-1)%up.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new kt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ys-1),g=r/v,m=isFinite(r)?1+Math.floor(u*g):Ys;m>Ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ys}`);const h=[];let x=0;for(let T=0;T<Ys;++T){const L=T/g,M=Math.exp(-L*L/2);h.push(M),T===0?x+=M:T<m&&(x+=2*M)}for(let T=0;T<h.length;T++)h[T]=h[T]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=v,f.mipInt.value=E-i;const _=this._sizeLods[s],R=3*_*(s>E-Jr?s-E+Jr:0),C=4*(this._cubeSize-_);Al(t,R,C,3*_,2*_),l.setRenderTarget(t),l.render(d,Nd)}}function oE(n){const e=[],t=[],i=[];let s=n;const r=n-Jr+1+cp.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Jr?l=cp[a-n+Jr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,v=6,g=3,m=2,h=1,x=new Float32Array(g*v*p),E=new Float32Array(m*v*p),_=new Float32Array(h*v*p);for(let C=0;C<p;C++){const T=C%3*2/3-1,L=C>2?0:-1,M=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];x.set(M,g*v*C),E.set(f,m*v*C);const y=[C,C,C,C,C,C];_.set(y,h*v*C)}const R=new Mt;R.setAttribute("position",new Ft(x,g)),R.setAttribute("uv",new Ft(E,m)),R.setAttribute("faceIndex",new Ft(_,h)),e.push(R),s>Jr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function fp(n,e,t){const i=new Qn(n,e,t);return i.texture.mapping=td,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Al(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function lE(n,e,t){const i=new Float32Array(Ys),s=new P(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function pp(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function mp(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function lf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function cE(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ju||l===Ku,u=l===Ca||l===Ia;if(c||u){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new hp(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new hp(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function dE(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&go("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function uE(n,e,t,i){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);for(const v in f.morphAttributes){const g=f.morphAttributes[v];for(let m=0,h=g.length;m<h;m++)e.remove(g[m])}f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const v in f)e.update(f[v],n.ARRAY_BUFFER);const p=d.morphAttributes;for(const v in p){const g=p[v];for(let m=0,h=g.length;m<h;m++)e.update(g[m],n.ARRAY_BUFFER)}}function c(d){const f=[],p=d.index,v=d.attributes.position;let g=0;if(p!==null){const x=p.array;g=p.version;for(let E=0,_=x.length;E<_;E+=3){const R=x[E+0],C=x[E+1],T=x[E+2];f.push(R,C,C,T,T,R)}}else if(v!==void 0){const x=v.array;g=v.version;for(let E=0,_=x.length/3-1;E<_;E+=3){const R=E+0,C=E+1,T=E+2;f.push(R,C,C,T,T,R)}}else return;const m=new(Rv(f)?Ov:Uv)(f,1);m.version=g;const h=r.get(d);h&&e.remove(h),r.set(d,m)}function u(d){const f=r.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function hE(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),t.update(p,i,1)}function c(f,p,v){v!==0&&(n.drawElementsInstanced(i,p,r,f*a,v),t.update(p,i,v))}function u(f,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,v);let m=0;for(let h=0;h<v;h++)m+=p[h];t.update(m,i,1)}function d(f,p,v,g){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)c(f[h]/a,p[h],g[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,g,0,v);let h=0;for(let x=0;x<v;x++)h+=p[x]*g[x];t.update(h,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function fE(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function pE(n,e,t){const i=new WeakMap,s=new pt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let y=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var p=y;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let _=0;v===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let R=o.attributes.position.count*_,C=1;R>e.maxTextureSize&&(C=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const T=new Float32Array(R*C*4*d),L=new Nv(T,R,C,d);L.type=Hi,L.needsUpdate=!0;const M=_*4;for(let I=0;I<d;I++){const k=h[I],O=x[I],W=E[I],j=R*C*4*I;for(let $=0;$<k.count;$++){const Z=$*M;v===!0&&(s.fromBufferAttribute(k,$),T[j+Z+0]=s.x,T[j+Z+1]=s.y,T[j+Z+2]=s.z,T[j+Z+3]=0),g===!0&&(s.fromBufferAttribute(O,$),T[j+Z+4]=s.x,T[j+Z+5]=s.y,T[j+Z+6]=s.z,T[j+Z+7]=0),m===!0&&(s.fromBufferAttribute(W,$),T[j+Z+8]=s.x,T[j+Z+9]=s.y,T[j+Z+10]=s.z,T[j+Z+11]=W.itemSize===4?s.w:1)}}f={count:d,texture:L,size:new De(R,C)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function mE(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class Gv extends on{constructor(e,t,i,s,r,a,o,l,c,u=ua){if(u!==ua&&u!==Ra)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ua&&(i=hr),i===void 0&&u===Ra&&(i=La),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Zn,this.minFilter=l!==void 0?l:Zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Wv=new on,gp=new Gv(1,1),Xv=new Nv,$v=new n_,qv=new zv,vp=[],yp=[],_p=new Float32Array(16),xp=new Float32Array(9),bp=new Float32Array(4);function Ya(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function id(n,e){let t=yp[e];t===void 0&&(t=new Int32Array(e),yp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function yE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function _E(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function xE(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Pt(t,i))return;bp.set(i),n.uniformMatrix2fv(this.addr,!1,bp),Nt(t,i)}}function bE(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Pt(t,i))return;xp.set(i),n.uniformMatrix3fv(this.addr,!1,xp),Nt(t,i)}}function EE(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Pt(t,i))return;_p.set(i),n.uniformMatrix4fv(this.addr,!1,_p),Nt(t,i)}}function SE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ME(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function wE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function TE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function AE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function CE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function IE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function LE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function RE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gp.compareFunction=Lv,r=gp):r=Wv,t.setTexture2D(e||r,s)}function PE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$v,s)}function NE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||qv,s)}function DE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Xv,s)}function BE(n){switch(n){case 5126:return gE;case 35664:return vE;case 35665:return yE;case 35666:return _E;case 35674:return xE;case 35675:return bE;case 35676:return EE;case 5124:case 35670:return SE;case 35667:case 35671:return ME;case 35668:case 35672:return wE;case 35669:case 35673:return TE;case 5125:return AE;case 36294:return CE;case 36295:return IE;case 36296:return LE;case 35678:case 36198:case 36298:case 36306:case 35682:return RE;case 35679:case 36299:case 36307:return PE;case 35680:case 36300:case 36308:case 36293:return NE;case 36289:case 36303:case 36311:case 36292:return DE}}function UE(n,e){n.uniform1fv(this.addr,e)}function OE(n,e){const t=Ya(e,this.size,2);n.uniform2fv(this.addr,t)}function kE(n,e){const t=Ya(e,this.size,3);n.uniform3fv(this.addr,t)}function FE(n,e){const t=Ya(e,this.size,4);n.uniform4fv(this.addr,t)}function zE(n,e){const t=Ya(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function HE(n,e){const t=Ya(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function VE(n,e){const t=Ya(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function GE(n,e){n.uniform1iv(this.addr,e)}function WE(n,e){n.uniform2iv(this.addr,e)}function XE(n,e){n.uniform3iv(this.addr,e)}function $E(n,e){n.uniform4iv(this.addr,e)}function qE(n,e){n.uniform1uiv(this.addr,e)}function YE(n,e){n.uniform2uiv(this.addr,e)}function jE(n,e){n.uniform3uiv(this.addr,e)}function JE(n,e){n.uniform4uiv(this.addr,e)}function KE(n,e,t){const i=this.cache,s=e.length,r=id(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Wv,r[a])}function ZE(n,e,t){const i=this.cache,s=e.length,r=id(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$v,r[a])}function QE(n,e,t){const i=this.cache,s=e.length,r=id(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||qv,r[a])}function eS(n,e,t){const i=this.cache,s=e.length,r=id(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Xv,r[a])}function tS(n){switch(n){case 5126:return UE;case 35664:return OE;case 35665:return kE;case 35666:return FE;case 35674:return zE;case 35675:return HE;case 35676:return VE;case 5124:case 35670:return GE;case 35667:case 35671:return WE;case 35668:case 35672:return XE;case 35669:case 35673:return $E;case 5125:return qE;case 36294:return YE;case 36295:return jE;case 36296:return JE;case 35678:case 36198:case 36298:case 36306:case 35682:return KE;case 35679:case 36299:case 36307:return ZE;case 35680:case 36300:case 36308:case 36293:return QE;case 36289:case 36303:case 36311:case 36292:return eS}}class nS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=BE(t.type)}}class iS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tS(t.type)}}class sS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const kd=/(\w+)(\])?(\[|\.)?/g;function Ep(n,e){n.seq.push(e),n.map[e.id]=e}function rS(n,e,t){const i=n.name,s=i.length;for(kd.lastIndex=0;;){const r=kd.exec(i),a=kd.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ep(t,c===void 0?new nS(o,n,e):new iS(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new sS(o),Ep(t,d)),t=d}}}class oc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);rS(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Sp(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const aS=37297;let oS=0;function lS(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Mp=new $e;function cS(n){st._getMatrix(Mp,st.workingColorSpace,n);const e=`mat3( ${Mp.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case nd:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function wp(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+lS(n.getShaderSource(e),a)}else return s}function dS(n,e){const t=cS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function uS(n,e){let t;switch(e){case fv:t="Linear";break;case pv:t="Reinhard";break;case mv:t="Cineon";break;case gv:t="ACESFilmic";break;case vv:t="AgX";break;case yv:t="Neutral";break;case Dy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Cl=new P;function hS(){st.getLuminanceCoefficients(Cl);const n=Cl.x.toFixed(4),e=Cl.y.toFixed(4),t=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function pS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function vo(n){return n!==""}function Tp(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ap(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(n){return n.replace(gS,yS)}const vS=new Map;function yS(n,e){let t=Je[e];if(t===void 0){const i=vS.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ch(t)}const _S=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(n){return n.replace(_S,xS)}function xS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ip(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===uv?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===fy?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function ES(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ca:case Ia:e="ENVMAP_TYPE_CUBE";break;case td:e="ENVMAP_TYPE_CUBE_UV";break}return e}function SS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ia:e="ENVMAP_MODE_REFRACTION";break}return e}function MS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hv:e="ENVMAP_BLENDING_MULTIPLY";break;case Py:e="ENVMAP_BLENDING_MIX";break;case Ny:e="ENVMAP_BLENDING_ADD";break}return e}function wS(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function TS(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=bS(t),c=ES(t),u=SS(t),d=MS(t),f=wS(t),p=fS(t),v=pS(r),g=s.createProgram();let m,h,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(vo).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(vo).join(`
`),h.length>0&&(h+=`
`)):(m=[Ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),h=[Ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Is?"#define TONE_MAPPING":"",t.toneMapping!==Is?Je.tonemapping_pars_fragment:"",t.toneMapping!==Is?uS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,dS("linearToOutputTexel",t.outputColorSpace),hS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),a=Ch(a),a=Tp(a,t),a=Ap(a,t),o=Ch(o),o=Tp(o,t),o=Ap(o,t),a=Cp(a),o=Cp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const E=x+m+a,_=x+h+o,R=Sp(s,s.VERTEX_SHADER,E),C=Sp(s,s.FRAGMENT_SHADER,_);s.attachShader(g,R),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(I){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(g).trim(),O=s.getShaderInfoLog(R).trim(),W=s.getShaderInfoLog(C).trim();let j=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,R,C);else{const Z=wp(s,R,"vertex"),V=wp(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+Z+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||W==="")&&($=!1);$&&(I.diagnostics={runnable:j,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:W,prefix:h}})}s.deleteShader(R),s.deleteShader(C),L=new oc(s,g),M=mS(s,g)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,aS)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=C,this}let AS=0;class CS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new IS(e),t.set(e,i)),i}}class IS{constructor(e){this.id=AS++,this.code=e,this.usedTimes=0}}function LS(n,e,t,i,s,r,a){const o=new Dv,l=new CS,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,I,k,O){const W=k.fog,j=O.geometry,$=M.isMeshStandardMaterial?k.environment:null,Z=(M.isMeshStandardMaterial?t:e).get(M.envMap||$),V=Z&&Z.mapping===td?Z.image.height:null,ie=v[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Se=re!==void 0?re.length:0;let Fe=0;j.morphAttributes.position!==void 0&&(Fe=1),j.morphAttributes.normal!==void 0&&(Fe=2),j.morphAttributes.color!==void 0&&(Fe=3);let ze,Y,ee,be;if(ie){const at=ai[ie];ze=at.vertexShader,Y=at.fragmentShader}else ze=M.vertexShader,Y=M.fragmentShader,l.update(M),ee=l.getVertexShaderID(M),be=l.getFragmentShaderID(M);const se=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),Ne=O.isInstancedMesh===!0,Ve=O.isBatchedMesh===!0,tt=!!M.map,Ke=!!M.matcap,ht=!!Z,U=!!M.aoMap,dn=!!M.lightMap,He=!!M.bumpMap,et=!!M.normalMap,Re=!!M.displacementMap,rt=!!M.emissiveMap,Ie=!!M.metalnessMap,A=!!M.roughnessMap,b=M.anisotropy>0,H=M.clearcoat>0,J=M.dispersion>0,Q=M.iridescence>0,q=M.sheen>0,_e=M.transmission>0,oe=b&&!!M.anisotropyMap,ce=H&&!!M.clearcoatMap,Ee=H&&!!M.clearcoatNormalMap,ne=H&&!!M.clearcoatRoughnessMap,ye=Q&&!!M.iridescenceMap,Be=Q&&!!M.iridescenceThicknessMap,Oe=q&&!!M.sheenColorMap,ge=q&&!!M.sheenRoughnessMap,qe=!!M.specularMap,Me=!!M.specularColorMap,nt=!!M.specularIntensityMap,D=_e&&!!M.transmissionMap,le=_e&&!!M.thicknessMap,X=!!M.gradientMap,K=!!M.alphaMap,de=M.alphaTest>0,me=!!M.alphaHash,Ge=!!M.extensions;let bt=Is;M.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(bt=n.toneMapping);const Dt={shaderID:ie,shaderType:M.type,shaderName:M.name,vertexShader:ze,fragmentShader:Y,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:be,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ve,batchingColor:Ve&&O._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&O.instanceColor!==null,instancingMorph:Ne&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Xa,alphaToCoverage:!!M.alphaToCoverage,map:tt,matcap:Ke,envMap:ht,envMapMode:ht&&Z.mapping,envMapCubeUVHeight:V,aoMap:U,lightMap:dn,bumpMap:He,normalMap:et,displacementMap:f&&Re,emissiveMap:rt,normalMapObjectSpace:et&&M.normalMapType===Fy,normalMapTangentSpace:et&&M.normalMapType===ky,metalnessMap:Ie,roughnessMap:A,anisotropy:b,anisotropyMap:oe,clearcoat:H,clearcoatMap:ce,clearcoatNormalMap:Ee,clearcoatRoughnessMap:ne,dispersion:J,iridescence:Q,iridescenceMap:ye,iridescenceThicknessMap:Be,sheen:q,sheenColorMap:Oe,sheenRoughnessMap:ge,specularMap:qe,specularColorMap:Me,specularIntensityMap:nt,transmission:_e,transmissionMap:D,thicknessMap:le,gradientMap:X,opaque:M.transparent===!1&&M.blending===da&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:de,alphaHash:me,combine:M.combine,mapUv:tt&&g(M.map.channel),aoMapUv:U&&g(M.aoMap.channel),lightMapUv:dn&&g(M.lightMap.channel),bumpMapUv:He&&g(M.bumpMap.channel),normalMapUv:et&&g(M.normalMap.channel),displacementMapUv:Re&&g(M.displacementMap.channel),emissiveMapUv:rt&&g(M.emissiveMap.channel),metalnessMapUv:Ie&&g(M.metalnessMap.channel),roughnessMapUv:A&&g(M.roughnessMap.channel),anisotropyMapUv:oe&&g(M.anisotropyMap.channel),clearcoatMapUv:ce&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:ge&&g(M.sheenRoughnessMap.channel),specularMapUv:qe&&g(M.specularMap.channel),specularColorMapUv:Me&&g(M.specularColorMap.channel),specularIntensityMapUv:nt&&g(M.specularIntensityMap.channel),transmissionMapUv:D&&g(M.transmissionMap.channel),thicknessMapUv:le&&g(M.thicknessMap.channel),alphaMapUv:K&&g(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(et||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(tt||K),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Te,skinning:O.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Fe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:tt&&M.map.isVideoTexture===!0&&st.getTransfer(M.map.colorSpace)===ut,decodeVideoTextureEmissive:rt&&M.emissiveMap.isVideoTexture===!0&&st.getTransfer(M.emissiveMap.colorSpace)===ut,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Oi,flipSided:M.side===an,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ge&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&M.extensions.multiDraw===!0||Ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function h(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const I in M.defines)y.push(I),y.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(x(y,M),E(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function x(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function E(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){const y=v[M.type];let I;if(y){const k=ai[y];I=Xo.clone(k.uniforms)}else I=M.uniforms;return I}function R(M,y){let I;for(let k=0,O=u.length;k<O;k++){const W=u[k];if(W.cacheKey===y){I=W,++I.usedTimes;break}}return I===void 0&&(I=new TS(n,y,M,r),u.push(I)),I}function C(M){if(--M.usedTimes===0){const y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function T(M){l.remove(M)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:_,acquireProgram:R,releaseProgram:C,releaseShaderCache:T,programs:u,dispose:L}}function RS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function PS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Lp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rp(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,f,p,v,g,m){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=v,h.renderOrder=d.renderOrder,h.z=g,h.group=m),e++,h}function o(d,f,p,v,g,m){const h=a(d,f,p,v,g,m);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):t.push(h)}function l(d,f,p,v,g,m){const h=a(d,f,p,v,g,m);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||PS),i.length>1&&i.sort(f||Lp),s.length>1&&s.sort(f||Lp)}function u(){for(let d=e,f=n.length;d<f;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function NS(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Rp,n.set(i,[a])):s>=r.length?(a=new Rp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function DS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ae};break;case"SpotLight":t={position:new P,direction:new P,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":t={color:new ae,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function BS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let US=0;function OS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function kS(n){const e=new DS,t=BS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const s=new P,r=new gt,a=new gt;function o(c){let u=0,d=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,v=0,g=0,m=0,h=0,x=0,E=0,_=0,R=0,C=0,T=0;c.sort(OS);for(let M=0,y=c.length;M<y;M++){const I=c[M],k=I.color,O=I.intensity,W=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=k.r*O,d+=k.g*O,f+=k.b*O;else if(I.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(I.sh.coefficients[$],O);T++}else if(I.isDirectionalLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Z=I.shadow,V=t.get(I);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=I.shadow.matrix,x++}i.directional[p]=$,p++}else if(I.isSpotLight){const $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(k).multiplyScalar(O),$.distance=W,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[g]=$;const Z=I.shadow;if(I.map&&(i.spotLightMap[R]=I.map,R++,Z.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[g]=Z.matrix,I.castShadow){const V=t.get(I);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,i.spotShadow[g]=V,i.spotShadowMap[g]=j,_++}g++}else if(I.isRectAreaLight){const $=e.get(I);$.color.copy(k).multiplyScalar(O),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=$,m++}else if(I.isPointLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const Z=I.shadow,V=t.get(I);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,i.pointShadow[v]=V,i.pointShadowMap[v]=j,i.pointShadowMatrix[v]=I.shadow.matrix,E++}i.point[v]=$,v++}else if(I.isHemisphereLight){const $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(O),$.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[h]=$,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const L=i.hash;(L.directionalLength!==p||L.pointLength!==v||L.spotLength!==g||L.rectAreaLength!==m||L.hemiLength!==h||L.numDirectionalShadows!==x||L.numPointShadows!==E||L.numSpotShadows!==_||L.numSpotMaps!==R||L.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=h,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=_+R-C,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,L.directionalLength=p,L.pointLength=v,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=h,L.numDirectionalShadows=x,L.numPointShadows=E,L.numSpotShadows=_,L.numSpotMaps=R,L.numLightProbes=T,i.version=US++)}function l(c,u){let d=0,f=0,p=0,v=0,g=0;const m=u.matrixWorldInverse;for(let h=0,x=c.length;h<x;h++){const E=c[h];if(E.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(E.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const _=i.rectArea[v];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(E.width*.5,0,0),_.halfHeight.set(0,E.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const _=i.hemi[g];_.direction.setFromMatrixPosition(E.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Pp(n){const e=new kS(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function FS(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Pp(n),e.set(s,[o])):r>=a.length?(o=new Pp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class zS extends vr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Uy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class HS extends vr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const VS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function WS(n,e,t){let i=new of;const s=new De,r=new De,a=new pt,o=new zS({depthPacking:Oy}),l=new HS,c={},u=t.maxTextureSize,d={[Ds]:an,[an]:Ds,[Oi]:Oi},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:VS,fragmentShader:GS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const v=new Mt;v.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new kt(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uv;let h=this.type;this.render=function(C,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const M=n.getRenderTarget(),y=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Yi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const O=h!==Ti&&this.type===Ti,W=h===Ti&&this.type!==Ti;for(let j=0,$=C.length;j<$;j++){const Z=C[j],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ie=V.getFrameExtents();if(s.multiply(ie),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,V.mapSize.y=r.y)),V.map===null||O===!0||W===!0){const Se=this.type!==Ti?{minFilter:Zn,magFilter:Zn}:{};V.map!==null&&V.map.dispose(),V.map=new Qn(s.x,s.y,Se),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const re=V.getViewportCount();for(let Se=0;Se<re;Se++){const Fe=V.getViewport(Se);a.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),k.viewport(a),V.updateMatrices(Z,Se),i=V.getFrustum(),_(T,L,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===Ti&&x(V,L),V.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(M,y,I)};function x(C,T){const L=e.update(g);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Qn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(T,null,L,f,g,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(T,null,L,p,g,null)}function E(C,T,L,M){let y=null;const I=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)y=I;else if(y=L.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const k=y.uuid,O=T.uuid;let W=c[k];W===void 0&&(W={},c[k]=W);let j=W[O];j===void 0&&(j=y.clone(),W[O]=j,T.addEventListener("dispose",R)),y=j}if(y.visible=T.visible,y.wireframe=T.wireframe,M===Ti?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:d[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const k=n.properties.get(y);k.light=L}return y}function _(C,T,L,M,y){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Ti)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);const O=e.update(C),W=C.material;if(Array.isArray(W)){const j=O.groups;for(let $=0,Z=j.length;$<Z;$++){const V=j[$],ie=W[V.materialIndex];if(ie&&ie.visible){const re=E(C,ie,M,y);C.onBeforeShadow(n,C,T,L,O,re,V),n.renderBufferDirect(L,null,O,re,C,V),C.onAfterShadow(n,C,T,L,O,re,V)}}}else if(W.visible){const j=E(C,W,M,y);C.onBeforeShadow(n,C,T,L,O,j,null),n.renderBufferDirect(L,null,O,j,C,null),C.onAfterShadow(n,C,T,L,O,j,null)}}const k=C.children;for(let O=0,W=k.length;O<W;O++)_(k[O],T,L,M,y)}function R(C){C.target.removeEventListener("dispose",R);for(const L in c){const M=c[L],y=C.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const XS={[Gu]:Wu,[Xu]:Yu,[$u]:ju,[Aa]:qu,[Wu]:Gu,[Yu]:Xu,[ju]:$u,[qu]:Aa};function $S(n,e){function t(){let D=!1;const le=new pt;let X=null;const K=new pt(0,0,0,0);return{setMask:function(de){X!==de&&!D&&(n.colorMask(de,de,de,de),X=de)},setLocked:function(de){D=de},setClear:function(de,me,Ge,bt,Dt){Dt===!0&&(de*=bt,me*=bt,Ge*=bt),le.set(de,me,Ge,bt),K.equals(le)===!1&&(n.clearColor(de,me,Ge,bt),K.copy(le))},reset:function(){D=!1,X=null,K.set(-1,0,0,0)}}}function i(){let D=!1,le=!1,X=null,K=null,de=null;return{setReversed:function(me){if(le!==me){const Ge=e.get("EXT_clip_control");le?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const bt=de;de=null,this.setClear(bt)}le=me},getReversed:function(){return le},setTest:function(me){me?se(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(me){X!==me&&!D&&(n.depthMask(me),X=me)},setFunc:function(me){if(le&&(me=XS[me]),K!==me){switch(me){case Gu:n.depthFunc(n.NEVER);break;case Wu:n.depthFunc(n.ALWAYS);break;case Xu:n.depthFunc(n.LESS);break;case Aa:n.depthFunc(n.LEQUAL);break;case $u:n.depthFunc(n.EQUAL);break;case qu:n.depthFunc(n.GEQUAL);break;case Yu:n.depthFunc(n.GREATER);break;case ju:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=me}},setLocked:function(me){D=me},setClear:function(me){de!==me&&(le&&(me=1-me),n.clearDepth(me),de=me)},reset:function(){D=!1,X=null,K=null,de=null,le=!1}}}function s(){let D=!1,le=null,X=null,K=null,de=null,me=null,Ge=null,bt=null,Dt=null;return{setTest:function(at){D||(at?se(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(at){le!==at&&!D&&(n.stencilMask(at),le=at)},setFunc:function(at,Kt,Ye){(X!==at||K!==Kt||de!==Ye)&&(n.stencilFunc(at,Kt,Ye),X=at,K=Kt,de=Ye)},setOp:function(at,Kt,Ye){(me!==at||Ge!==Kt||bt!==Ye)&&(n.stencilOp(at,Kt,Ye),me=at,Ge=Kt,bt=Ye)},setLocked:function(at){D=at},setClear:function(at){Dt!==at&&(n.clearStencil(at),Dt=at)},reset:function(){D=!1,le=null,X=null,K=null,de=null,me=null,Ge=null,bt=null,Dt=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,h=null,x=null,E=null,_=null,R=null,C=null,T=new ae(0,0,0),L=0,M=!1,y=null,I=null,k=null,O=null,W=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Z=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),$=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),$=Z>=2);let ie=null,re={};const Se=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),ze=new pt().fromArray(Se),Y=new pt().fromArray(Fe);function ee(D,le,X,K){const de=new Uint8Array(4),me=n.createTexture();n.bindTexture(D,me),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<X;Ge++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(le+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return me}const be={};be[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(Aa),He(!1),et(kf),se(n.CULL_FACE),U(Yi);function se(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Te(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Ne(D,le){return d[D]!==le?(n.bindFramebuffer(D,le),d[D]=le,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=le),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Ve(D,le){let X=p,K=!1;if(D){X=f.get(le),X===void 0&&(X=[],f.set(le,X));const de=D.textures;if(X.length!==de.length||X[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Ge=de.length;me<Ge;me++)X[me]=n.COLOR_ATTACHMENT0+me;X.length=de.length,K=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,K=!0);K&&n.drawBuffers(X)}function tt(D){return v!==D?(n.useProgram(D),v=D,!0):!1}const Ke={[qs]:n.FUNC_ADD,[my]:n.FUNC_SUBTRACT,[gy]:n.FUNC_REVERSE_SUBTRACT};Ke[vy]=n.MIN,Ke[yy]=n.MAX;const ht={[_y]:n.ZERO,[xy]:n.ONE,[by]:n.SRC_COLOR,[Hu]:n.SRC_ALPHA,[Ay]:n.SRC_ALPHA_SATURATE,[wy]:n.DST_COLOR,[Sy]:n.DST_ALPHA,[Ey]:n.ONE_MINUS_SRC_COLOR,[Vu]:n.ONE_MINUS_SRC_ALPHA,[Ty]:n.ONE_MINUS_DST_COLOR,[My]:n.ONE_MINUS_DST_ALPHA,[Cy]:n.CONSTANT_COLOR,[Iy]:n.ONE_MINUS_CONSTANT_COLOR,[Ly]:n.CONSTANT_ALPHA,[Ry]:n.ONE_MINUS_CONSTANT_ALPHA};function U(D,le,X,K,de,me,Ge,bt,Dt,at){if(D===Yi){g===!0&&(Te(n.BLEND),g=!1);return}if(g===!1&&(se(n.BLEND),g=!0),D!==py){if(D!==m||at!==M){if((h!==qs||_!==qs)&&(n.blendEquation(n.FUNC_ADD),h=qs,_=qs),at)switch(D){case da:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ot:n.blendFunc(n.ONE,n.ONE);break;case Ff:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case da:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ot:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ff:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,E=null,R=null,C=null,T.set(0,0,0),L=0,m=D,M=at}return}de=de||le,me=me||X,Ge=Ge||K,(le!==h||de!==_)&&(n.blendEquationSeparate(Ke[le],Ke[de]),h=le,_=de),(X!==x||K!==E||me!==R||Ge!==C)&&(n.blendFuncSeparate(ht[X],ht[K],ht[me],ht[Ge]),x=X,E=K,R=me,C=Ge),(bt.equals(T)===!1||Dt!==L)&&(n.blendColor(bt.r,bt.g,bt.b,Dt),T.copy(bt),L=Dt),m=D,M=!1}function dn(D,le){D.side===Oi?Te(n.CULL_FACE):se(n.CULL_FACE);let X=D.side===an;le&&(X=!X),He(X),D.blending===da&&D.transparent===!1?U(Yi):U(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const K=D.stencilWrite;o.setTest(K),K&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),rt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function He(D){y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),y=D)}function et(D){D!==uy?(se(n.CULL_FACE),D!==I&&(D===kf?n.cullFace(n.BACK):D===hy?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),I=D}function Re(D){D!==k&&($&&n.lineWidth(D),k=D)}function rt(D,le,X){D?(se(n.POLYGON_OFFSET_FILL),(O!==le||W!==X)&&(n.polygonOffset(le,X),O=le,W=X)):Te(n.POLYGON_OFFSET_FILL)}function Ie(D){D?se(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function A(D){D===void 0&&(D=n.TEXTURE0+j-1),ie!==D&&(n.activeTexture(D),ie=D)}function b(D,le,X){X===void 0&&(ie===null?X=n.TEXTURE0+j-1:X=ie);let K=re[X];K===void 0&&(K={type:void 0,texture:void 0},re[X]=K),(K.type!==D||K.texture!==le)&&(ie!==X&&(n.activeTexture(X),ie=X),n.bindTexture(D,le||be[D]),K.type=D,K.texture=le)}function H(){const D=re[ie];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Be(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(D){ze.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ze.copy(D))}function ge(D){Y.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function qe(D,le){let X=c.get(le);X===void 0&&(X=new WeakMap,c.set(le,X));let K=X.get(D);K===void 0&&(K=n.getUniformBlockIndex(le,D.name),X.set(D,K))}function Me(D,le){const K=c.get(le).get(D);l.get(le)!==K&&(n.uniformBlockBinding(le,K,D.__bindingPointIndex),l.set(le,K))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,re={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,h=null,x=null,E=null,_=null,R=null,C=null,T=new ae(0,0,0),L=0,M=!1,y=null,I=null,k=null,O=null,W=null,ze.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Te,bindFramebuffer:Ne,drawBuffers:Ve,useProgram:tt,setBlending:U,setMaterial:dn,setFlipSided:He,setCullFace:et,setLineWidth:Re,setPolygonOffset:rt,setScissorTest:Ie,activeTexture:A,bindTexture:b,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:ye,texImage3D:Be,updateUBOMapping:qe,uniformBlockBinding:Me,texStorage2D:Ee,texStorage3D:ne,texSubImage2D:q,texSubImage3D:_e,compressedTexSubImage2D:oe,compressedTexSubImage3D:ce,scissor:Oe,viewport:ge,reset:nt}}function Np(n,e,t,i){const s=qS(i);switch(t){case Sv:return n*e;case wv:return n*e;case Tv:return n*e*2;case Av:return n*e/s.components*s.byteLength;case nf:return n*e/s.components*s.byteLength;case Cv:return n*e*2/s.components*s.byteLength;case sf:return n*e*2/s.components*s.byteLength;case Mv:return n*e*3/s.components*s.byteLength;case qn:return n*e*4/s.components*s.byteLength;case rf:return n*e*4/s.components*s.byteLength;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sc:case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:case ih:return Math.max(n,16)*Math.max(e,8)/4;case eh:case nh:return Math.max(n,8)*Math.max(e,8)/2;case sh:case rh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ch:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case uh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ph:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _h:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ac:case bh:case Eh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Iv:case Sh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mh:case wh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qS(n){switch(n){case ls:case xv:return{byteLength:1,components:1};case Wo:case bv:case ji:return{byteLength:2,components:1};case ef:case tf:return{byteLength:2,components:4};case hr:case Qh:case Hi:return{byteLength:4,components:1};case Ev:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function YS(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,u=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,b){return p?new OffscreenCanvas(A,b):mc("canvas")}function g(A,b,H){let J=1;const Q=Ie(A);if((Q.width>H||Q.height>H)&&(J=H/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const q=Math.floor(J*Q.width),_e=Math.floor(J*Q.height);d===void 0&&(d=v(q,_e));const oe=b?v(q,_e):d;return oe.width=q,oe.height=_e,oe.getContext("2d").drawImage(A,0,0,q,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+_e+")."),oe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function h(A){n.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,b,H,J,Q=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=b;if(b===n.RED&&(H===n.FLOAT&&(q=n.R32F),H===n.HALF_FLOAT&&(q=n.R16F),H===n.UNSIGNED_BYTE&&(q=n.R8)),b===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.R8UI),H===n.UNSIGNED_SHORT&&(q=n.R16UI),H===n.UNSIGNED_INT&&(q=n.R32UI),H===n.BYTE&&(q=n.R8I),H===n.SHORT&&(q=n.R16I),H===n.INT&&(q=n.R32I)),b===n.RG&&(H===n.FLOAT&&(q=n.RG32F),H===n.HALF_FLOAT&&(q=n.RG16F),H===n.UNSIGNED_BYTE&&(q=n.RG8)),b===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RG8UI),H===n.UNSIGNED_SHORT&&(q=n.RG16UI),H===n.UNSIGNED_INT&&(q=n.RG32UI),H===n.BYTE&&(q=n.RG8I),H===n.SHORT&&(q=n.RG16I),H===n.INT&&(q=n.RG32I)),b===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(q=n.RGB16UI),H===n.UNSIGNED_INT&&(q=n.RGB32UI),H===n.BYTE&&(q=n.RGB8I),H===n.SHORT&&(q=n.RGB16I),H===n.INT&&(q=n.RGB32I)),b===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),H===n.UNSIGNED_INT&&(q=n.RGBA32UI),H===n.BYTE&&(q=n.RGBA8I),H===n.SHORT&&(q=n.RGBA16I),H===n.INT&&(q=n.RGBA32I)),b===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),b===n.RGBA){const _e=Q?nd:st.getTransfer(J);H===n.FLOAT&&(q=n.RGBA32F),H===n.HALF_FLOAT&&(q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(q=_e===ut?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(A,b){let H;return A?b===null||b===hr||b===La?H=n.DEPTH24_STENCIL8:b===Hi?H=n.DEPTH32F_STENCIL8:b===Wo&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hr||b===La?H=n.DEPTH_COMPONENT24:b===Hi?H=n.DEPTH_COMPONENT32F:b===Wo&&(H=n.DEPTH_COMPONENT16),H}function R(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Zn&&A.minFilter!==hi?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function C(A){const b=A.target;b.removeEventListener("dispose",C),L(b),b.isVideoTexture&&u.delete(b)}function T(A){const b=A.target;b.removeEventListener("dispose",T),y(b)}function L(A){const b=i.get(A);if(b.__webglInit===void 0)return;const H=A.source,J=f.get(H);if(J){const Q=J[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(A),Object.keys(J).length===0&&f.delete(H)}i.remove(A)}function M(A){const b=i.get(A);n.deleteTexture(b.__webglTexture);const H=A.source,J=f.get(H);delete J[b.__cacheKey],a.memory.textures--}function y(A){const b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let Q=0;Q<b.__webglFramebuffer[J].length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[J][Q]);else n.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)n.deleteFramebuffer(b.__webglFramebuffer[J]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=A.textures;for(let J=0,Q=H.length;J<Q;J++){const q=i.get(H[J]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(H[J])}i.remove(A)}let I=0;function k(){I=0}function O(){const A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function W(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function j(A,b){const H=i.get(A);if(A.isVideoTexture&&Re(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,A,b);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+b)}function $(A,b){const H=i.get(A);if(A.version>0&&H.__version!==A.version){Y(H,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+b)}function Z(A,b){const H=i.get(A);if(A.version>0&&H.__version!==A.version){Y(H,A,b);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+b)}function V(A,b){const H=i.get(A);if(A.version>0&&H.__version!==A.version){ee(H,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+b)}const ie={[Zu]:n.REPEAT,[Ks]:n.CLAMP_TO_EDGE,[Qu]:n.MIRRORED_REPEAT},re={[Zn]:n.NEAREST,[By]:n.NEAREST_MIPMAP_NEAREST,[ll]:n.NEAREST_MIPMAP_LINEAR,[hi]:n.LINEAR,[dd]:n.LINEAR_MIPMAP_NEAREST,[Zs]:n.LINEAR_MIPMAP_LINEAR},Se={[zy]:n.NEVER,[$y]:n.ALWAYS,[Hy]:n.LESS,[Lv]:n.LEQUAL,[Vy]:n.EQUAL,[Xy]:n.GEQUAL,[Gy]:n.GREATER,[Wy]:n.NOTEQUAL};function Fe(A,b){if(b.type===Hi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===hi||b.magFilter===dd||b.magFilter===ll||b.magFilter===Zs||b.minFilter===hi||b.minFilter===dd||b.minFilter===ll||b.minFilter===Zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ie[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ie[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ie[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,re[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Se[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zn||b.minFilter!==ll&&b.minFilter!==Zs||b.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ze(A,b){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",C));const J=b.source;let Q=f.get(J);Q===void 0&&(Q={},f.set(J,Q));const q=W(b);if(q!==A.__cacheKey){Q[q]===void 0&&(Q[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[q].usedTimes++;const _e=Q[A.__cacheKey];_e!==void 0&&(Q[A.__cacheKey].usedTimes--,_e.usedTimes===0&&M(b)),A.__cacheKey=q,A.__webglTexture=Q[q].texture}return H}function Y(A,b,H){let J=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=n.TEXTURE_3D);const Q=ze(A,b),q=b.source;t.bindTexture(J,A.__webglTexture,n.TEXTURE0+H);const _e=i.get(q);if(q.version!==_e.__version||Q===!0){t.activeTexture(n.TEXTURE0+H);const oe=st.getPrimaries(st.workingColorSpace),ce=b.colorSpace===xs?null:st.getPrimaries(b.colorSpace),Ee=b.colorSpace===xs||oe===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ne=g(b.image,!1,s.maxTextureSize);ne=rt(b,ne);const ye=r.convert(b.format,b.colorSpace),Be=r.convert(b.type);let Oe=E(b.internalFormat,ye,Be,b.colorSpace,b.isVideoTexture);Fe(J,b);let ge;const qe=b.mipmaps,Me=b.isVideoTexture!==!0,nt=_e.__version===void 0||Q===!0,D=q.dataReady,le=R(b,ne);if(b.isDepthTexture)Oe=_(b.format===Ra,b.type),nt&&(Me?t.texStorage2D(n.TEXTURE_2D,1,Oe,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Oe,ne.width,ne.height,0,ye,Be,null));else if(b.isDataTexture)if(qe.length>0){Me&&nt&&t.texStorage2D(n.TEXTURE_2D,le,Oe,qe[0].width,qe[0].height);for(let X=0,K=qe.length;X<K;X++)ge=qe[X],Me?D&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ge.width,ge.height,ye,Be,ge.data):t.texImage2D(n.TEXTURE_2D,X,Oe,ge.width,ge.height,0,ye,Be,ge.data);b.generateMipmaps=!1}else Me?(nt&&t.texStorage2D(n.TEXTURE_2D,le,Oe,ne.width,ne.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,ye,Be,ne.data)):t.texImage2D(n.TEXTURE_2D,0,Oe,ne.width,ne.height,0,ye,Be,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Me&&nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Oe,qe[0].width,qe[0].height,ne.depth);for(let X=0,K=qe.length;X<K;X++)if(ge=qe[X],b.format!==qn)if(ye!==null)if(Me){if(D)if(b.layerUpdates.size>0){const de=Np(ge.width,ge.height,b.format,b.type);for(const me of b.layerUpdates){const Ge=ge.data.subarray(me*de/ge.data.BYTES_PER_ELEMENT,(me+1)*de/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,me,ge.width,ge.height,1,ye,Ge)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ge.width,ge.height,ne.depth,ye,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Oe,ge.width,ge.height,ne.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ge.width,ge.height,ne.depth,ye,Be,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Oe,ge.width,ge.height,ne.depth,0,ye,Be,ge.data)}else{Me&&nt&&t.texStorage2D(n.TEXTURE_2D,le,Oe,qe[0].width,qe[0].height);for(let X=0,K=qe.length;X<K;X++)ge=qe[X],b.format!==qn?ye!==null?Me?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,ge.width,ge.height,ye,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Oe,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?D&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ge.width,ge.height,ye,Be,ge.data):t.texImage2D(n.TEXTURE_2D,X,Oe,ge.width,ge.height,0,ye,Be,ge.data)}else if(b.isDataArrayTexture)if(Me){if(nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Oe,ne.width,ne.height,ne.depth),D)if(b.layerUpdates.size>0){const X=Np(ne.width,ne.height,b.format,b.type);for(const K of b.layerUpdates){const de=ne.data.subarray(K*X/ne.data.BYTES_PER_ELEMENT,(K+1)*X/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,ne.width,ne.height,1,ye,Be,de)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ye,Be,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,ne.width,ne.height,ne.depth,0,ye,Be,ne.data);else if(b.isData3DTexture)Me?(nt&&t.texStorage3D(n.TEXTURE_3D,le,Oe,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ye,Be,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,ne.width,ne.height,ne.depth,0,ye,Be,ne.data);else if(b.isFramebufferTexture){if(nt)if(Me)t.texStorage2D(n.TEXTURE_2D,le,Oe,ne.width,ne.height);else{let X=ne.width,K=ne.height;for(let de=0;de<le;de++)t.texImage2D(n.TEXTURE_2D,de,Oe,X,K,0,ye,Be,null),X>>=1,K>>=1}}else if(qe.length>0){if(Me&&nt){const X=Ie(qe[0]);t.texStorage2D(n.TEXTURE_2D,le,Oe,X.width,X.height)}for(let X=0,K=qe.length;X<K;X++)ge=qe[X],Me?D&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ye,Be,ge):t.texImage2D(n.TEXTURE_2D,X,Oe,ye,Be,ge);b.generateMipmaps=!1}else if(Me){if(nt){const X=Ie(ne);t.texStorage2D(n.TEXTURE_2D,le,Oe,X.width,X.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Be,ne)}else t.texImage2D(n.TEXTURE_2D,0,Oe,ye,Be,ne);m(b)&&h(J),_e.__version=q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ee(A,b,H){if(b.image.length!==6)return;const J=ze(A,b),Q=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);const q=i.get(Q);if(Q.version!==q.__version||J===!0){t.activeTexture(n.TEXTURE0+H);const _e=st.getPrimaries(st.workingColorSpace),oe=b.colorSpace===xs?null:st.getPrimaries(b.colorSpace),ce=b.colorSpace===xs||_e===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const Ee=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,ye=[];for(let K=0;K<6;K++)!Ee&&!ne?ye[K]=g(b.image[K],!0,s.maxCubemapSize):ye[K]=ne?b.image[K].image:b.image[K],ye[K]=rt(b,ye[K]);const Be=ye[0],Oe=r.convert(b.format,b.colorSpace),ge=r.convert(b.type),qe=E(b.internalFormat,Oe,ge,b.colorSpace),Me=b.isVideoTexture!==!0,nt=q.__version===void 0||J===!0,D=Q.dataReady;let le=R(b,Be);Fe(n.TEXTURE_CUBE_MAP,b);let X;if(Ee){Me&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,qe,Be.width,Be.height);for(let K=0;K<6;K++){X=ye[K].mipmaps;for(let de=0;de<X.length;de++){const me=X[de];b.format!==qn?Oe!==null?Me?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,me.width,me.height,Oe,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,qe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,me.width,me.height,Oe,ge,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,qe,me.width,me.height,0,Oe,ge,me.data)}}}else{if(X=b.mipmaps,Me&&nt){X.length>0&&le++;const K=Ie(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,qe,K.width,K.height)}for(let K=0;K<6;K++)if(ne){Me?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ye[K].width,ye[K].height,Oe,ge,ye[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qe,ye[K].width,ye[K].height,0,Oe,ge,ye[K].data);for(let de=0;de<X.length;de++){const Ge=X[de].image[K].image;Me?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,Ge.width,Ge.height,Oe,ge,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,qe,Ge.width,Ge.height,0,Oe,ge,Ge.data)}}else{Me?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Oe,ge,ye[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qe,Oe,ge,ye[K]);for(let de=0;de<X.length;de++){const me=X[de];Me?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,Oe,ge,me.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,qe,Oe,ge,me.image[K])}}}m(b)&&h(n.TEXTURE_CUBE_MAP),q.__version=Q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function be(A,b,H,J,Q,q){const _e=r.convert(H.format,H.colorSpace),oe=r.convert(H.type),ce=E(H.internalFormat,_e,oe,H.colorSpace),Ee=i.get(b),ne=i.get(H);if(ne.__renderTarget=b,!Ee.__hasExternalTextures){const ye=Math.max(1,b.width>>q),Be=Math.max(1,b.height>>q);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,q,ce,ye,Be,b.depth,0,_e,oe,null):t.texImage2D(Q,q,ce,ye,Be,0,_e,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),et(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,Q,ne.__webglTexture,0,He(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,Q,ne.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(A,b,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){const J=b.depthTexture,Q=J&&J.isDepthTexture?J.type:null,q=_(b.stencilBuffer,Q),_e=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=He(b);et(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,q,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,q,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,A)}else{const J=b.textures;for(let Q=0;Q<J.length;Q++){const q=J[Q],_e=r.convert(q.format,q.colorSpace),oe=r.convert(q.type),ce=E(q.internalFormat,_e,oe,q.colorSpace),Ee=He(b);H&&et(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,ce,b.width,b.height):et(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,ce,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ce,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);const Q=J.__webglTexture,q=He(b);if(b.depthTexture.format===ua)et(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Ra)et(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ne(A){const b=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const J=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=J}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Te(b.__webglFramebuffer,A)}else if(H){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=n.createRenderbuffer(),se(b.__webglDepthbuffer[J],A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),se(b.__webglDepthbuffer,A,!1);else{const J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(A,b,H){const J=i.get(A);b!==void 0&&be(J.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ne(A)}function tt(A){const b=A.texture,H=i.get(A),J=i.get(b);A.addEventListener("dispose",T);const Q=A.textures,q=A.isWebGLCubeRenderTarget===!0,_e=Q.length>1;if(_e||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=b.version,a.memory.textures++),q){H.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[oe]=[];for(let ce=0;ce<b.mipmaps.length;ce++)H.__webglFramebuffer[oe][ce]=n.createFramebuffer()}else H.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let oe=0;oe<b.mipmaps.length;oe++)H.__webglFramebuffer[oe]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(_e)for(let oe=0,ce=Q.length;oe<ce;oe++){const Ee=i.get(Q[oe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&et(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){const ce=Q[oe];H.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[oe]);const Ee=r.convert(ce.format,ce.colorSpace),ne=r.convert(ce.type),ye=E(ce.internalFormat,Ee,ne,ce.colorSpace,A.isXRRenderTarget===!0),Be=He(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,ye,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,H.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),se(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,b);for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0)for(let ce=0;ce<b.mipmaps.length;ce++)be(H.__webglFramebuffer[oe][ce],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ce);else be(H.__webglFramebuffer[oe],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(b)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let oe=0,ce=Q.length;oe<ce;oe++){const Ee=Q[oe],ne=i.get(Ee);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),Fe(n.TEXTURE_2D,Ee),be(H.__webglFramebuffer,A,Ee,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,0),m(Ee)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(oe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),Fe(oe,b),b.mipmaps&&b.mipmaps.length>0)for(let ce=0;ce<b.mipmaps.length;ce++)be(H.__webglFramebuffer[ce],A,b,n.COLOR_ATTACHMENT0,oe,ce);else be(H.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,oe,0);m(b)&&h(oe),t.unbindTexture()}A.depthBuffer&&Ne(A)}function Ke(A){const b=A.textures;for(let H=0,J=b.length;H<J;H++){const Q=b[H];if(m(Q)){const q=x(A),_e=i.get(Q).__webglTexture;t.bindTexture(q,_e),h(q),t.unbindTexture()}}}const ht=[],U=[];function dn(A){if(A.samples>0){if(et(A)===!1){const b=A.textures,H=A.width,J=A.height;let Q=n.COLOR_BUFFER_BIT;const q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(A),oe=b.length>1;if(oe)for(let ce=0;ce<b.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ce=0;ce<b.length;ce++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ce]);const Ee=i.get(b[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ee,0)}n.blitFramebuffer(0,0,H,J,0,0,H,J,Q,n.NEAREST),l===!0&&(ht.length=0,U.length=0,ht.push(n.COLOR_ATTACHMENT0+ce),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ht.push(q),U.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let ce=0;ce<b.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ce]);const Ee=i.get(b[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function He(A){return Math.min(s.maxSamples,A.samples)}function et(A){const b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Re(A){const b=a.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function rt(A,b){const H=A.colorSpace,J=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Xa&&H!==xs&&(st.getTransfer(H)===ut?(J!==qn||Q!==ls)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Ie(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=Ve,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=be,this.useMultisampledRTT=et}function jS(n,e){function t(i,s=xs){let r;const a=st.getTransfer(s);if(i===ls)return n.UNSIGNED_BYTE;if(i===ef)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ev)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xv)return n.BYTE;if(i===bv)return n.SHORT;if(i===Wo)return n.UNSIGNED_SHORT;if(i===Qh)return n.INT;if(i===hr)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===ji)return n.HALF_FLOAT;if(i===Sv)return n.ALPHA;if(i===Mv)return n.RGB;if(i===qn)return n.RGBA;if(i===wv)return n.LUMINANCE;if(i===Tv)return n.LUMINANCE_ALPHA;if(i===ua)return n.DEPTH_COMPONENT;if(i===Ra)return n.DEPTH_STENCIL;if(i===Av)return n.RED;if(i===nf)return n.RED_INTEGER;if(i===Cv)return n.RG;if(i===sf)return n.RG_INTEGER;if(i===rf)return n.RGBA_INTEGER;if(i===nc||i===ic||i===sc||i===rc)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===th||i===nh||i===ih)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===rh||i===ah)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sh||i===rh)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ah)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===oh||i===lh||i===ch||i===dh||i===uh||i===hh||i===fh||i===ph||i===mh||i===gh||i===vh||i===yh||i===_h||i===xh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oh)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lh)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ch)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dh)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uh)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hh)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fh)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ph)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mh)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gh)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vh)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yh)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_h)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xh)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ac||i===bh||i===Eh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ac)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Iv||i===Sh||i===Mh||i===wh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===La?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class JS extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class yo extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const KS={type:"move"};class Fd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),h=this._getHandJoint(c,g);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(KS)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new yo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ZS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QS=`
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

}`;class eM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new on,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new jt({vertexShader:ZS,fragmentShader:QS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new tl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tM extends $a{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,v=null;const g=new eM,m=t.getContextAttributes();let h=null,x=null;const E=[],_=[],R=new De;let C=null;const T=new fn;T.viewport=new pt;const L=new fn;L.viewport=new pt;const M=[T,L],y=new JS;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=E[Y];return ee===void 0&&(ee=new Fd,E[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=E[Y];return ee===void 0&&(ee=new Fd,E[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=E[Y];return ee===void 0&&(ee=new Fd,E[Y]=ee),ee.getHandSpace()};function O(Y){const ee=_.indexOf(Y.inputSource);if(ee===-1)return;const be=E[ee];be!==void 0&&(be.update(Y.inputSource,Y.frame,c||a),be.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<E.length;Y++){const ee=_[Y];ee!==null&&(_[Y]=null,E[Y].disconnect(ee))}I=null,k=null,g.reset(),e.setRenderTarget(h),p=null,f=null,d=null,s=null,x=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Qn(p.framebufferWidth,p.framebufferHeight,{format:qn,type:ls,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,be=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Ra:ua,be=m.stencil?La:hr);const Te={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Qn(f.textureWidth,f.textureHeight,{format:qn,type:ls,depthTexture:new Gv(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(Y){for(let ee=0;ee<Y.removed.length;ee++){const be=Y.removed[ee],se=_.indexOf(be);se>=0&&(_[se]=null,E[se].disconnect(be))}for(let ee=0;ee<Y.added.length;ee++){const be=Y.added[ee];let se=_.indexOf(be);if(se===-1){for(let Ne=0;Ne<E.length;Ne++)if(Ne>=_.length){_.push(be),se=Ne;break}else if(_[Ne]===null){_[Ne]=be,se=Ne;break}if(se===-1)break}const Te=E[se];Te&&Te.connect(be)}}const $=new P,Z=new P;function V(Y,ee,be){$.setFromMatrixPosition(ee.matrixWorld),Z.setFromMatrixPosition(be.matrixWorld);const se=$.distanceTo(Z),Te=ee.projectionMatrix.elements,Ne=be.projectionMatrix.elements,Ve=Te[14]/(Te[10]-1),tt=Te[14]/(Te[10]+1),Ke=(Te[9]+1)/Te[5],ht=(Te[9]-1)/Te[5],U=(Te[8]-1)/Te[0],dn=(Ne[8]+1)/Ne[0],He=Ve*U,et=Ve*dn,Re=se/(-U+dn),rt=Re*-U;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(rt),Y.translateZ(Re),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Te[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Ie=Ve+Re,A=tt+Re,b=He-rt,H=et+(se-rt),J=Ke*tt/A*Ie,Q=ht*tt/A*Ie;Y.projectionMatrix.makePerspective(b,H,J,Q,Ie,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ie(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ee=Y.near,be=Y.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(be=g.depthFar)),y.near=L.near=T.near=ee,y.far=L.far=T.far=be,(I!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,k=y.far),T.layers.mask=Y.layers.mask|2,L.layers.mask=Y.layers.mask|4,y.layers.mask=T.layers.mask|L.layers.mask;const se=Y.parent,Te=y.cameras;ie(y,se);for(let Ne=0;Ne<Te.length;Ne++)ie(Te[Ne],se);Te.length===2?V(y,T,L):y.projectionMatrix.copy(T.projectionMatrix),re(Y,y,se)};function re(Y,ee,be){be===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(be.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ah*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let Se=null;function Fe(Y,ee){if(u=ee.getViewerPose(c||a),v=ee,u!==null){const be=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let se=!1;be.length!==y.cameras.length&&(y.cameras.length=0,se=!0);for(let Ne=0;Ne<be.length;Ne++){const Ve=be[Ne];let tt=null;if(p!==null)tt=p.getViewport(Ve);else{const ht=d.getViewSubImage(f,Ve);tt=ht.viewport,Ne===0&&(e.setRenderTargetTextures(x,ht.colorTexture,f.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(x))}let Ke=M[Ne];Ke===void 0&&(Ke=new fn,Ke.layers.enable(Ne),Ke.viewport=new pt,M[Ne]=Ke),Ke.matrix.fromArray(Ve.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Ve.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(tt.x,tt.y,tt.width,tt.height),Ne===0&&(y.matrix.copy(Ke.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),se===!0&&y.cameras.push(Ke)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Ne=d.getDepthInformation(be[0]);Ne&&Ne.isValid&&Ne.texture&&g.init(e,Ne,s.renderState)}}for(let be=0;be<E.length;be++){const se=_[be],Te=E[be];se!==null&&Te!==void 0&&Te.update(se,ee,c||a)}Se&&Se(Y,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),v=null}const ze=new Hv;ze.setAnimationLoop(Fe),this.setAnimationLoop=function(Y){Se=Y},this.dispose=function(){}}}const Vs=new cs,nM=new gt;function iM(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,kv(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,x,E,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,_)):h.isMeshMatcapMaterial?(r(m,h),v(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),g(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,x,E):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===an&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===an&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const x=e.get(h),E=x.envMap,_=x.envMapRotation;E&&(m.envMap.value=E,Vs.copy(_),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),m.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(Vs)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,x,E){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*x,m.scale.value=E*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,x){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===an&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,h){h.matcap&&(m.matcap.value=h.matcap)}function g(m,h){const x=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sM(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,E){const _=E.program;i.uniformBlockBinding(x,_)}function c(x,E){let _=s[x.id];_===void 0&&(v(x),_=u(x),s[x.id]=_,x.addEventListener("dispose",m));const R=E.program;i.updateUBOMapping(x,R);const C=e.render.frame;r[x.id]!==C&&(f(x),r[x.id]=C)}function u(x){const E=d();x.__bindingPointIndex=E;const _=n.createBuffer(),R=x.__size,C=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,R,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,_),_}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const E=s[x.id],_=x.uniforms,R=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let C=0,T=_.length;C<T;C++){const L=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,y=L.length;M<y;M++){const I=L[M];if(p(I,C,M,R)===!0){const k=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let W=0;for(let j=0;j<O.length;j++){const $=O[j],Z=g($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,k+W,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,W),W+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,E,_,R){const C=x.value,T=E+"_"+_;if(R[T]===void 0)return typeof C=="number"||typeof C=="boolean"?R[T]=C:R[T]=C.clone(),!0;{const L=R[T];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return R[T]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function v(x){const E=x.uniforms;let _=0;const R=16;for(let T=0,L=E.length;T<L;T++){const M=Array.isArray(E[T])?E[T]:[E[T]];for(let y=0,I=M.length;y<I;y++){const k=M[y],O=Array.isArray(k.value)?k.value:[k.value];for(let W=0,j=O.length;W<j;W++){const $=O[W],Z=g($),V=_%R,ie=V%Z.boundary,re=V+ie;_+=ie,re!==0&&R-re<Z.storage&&(_+=R-re),k.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=Z.storage}}}const C=_%R;return C>0&&(_+=R-C),x.__size=_,x.__cache={},this}function g(x){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),E}function m(x){const E=x.target;E.removeEventListener("dispose",m);const _=a.indexOf(E.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function h(){for(const x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}class Yv{constructor(e={}){const{canvas:t=Yy(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,h=null;const x=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=Is,this.toneMappingExposure=1;const _=this;let R=!1,C=0,T=0,L=null,M=-1,y=null;const I=new pt,k=new pt;let O=null;const W=new ae(0);let j=0,$=t.width,Z=t.height,V=1,ie=null,re=null;const Se=new pt(0,0,$,Z),Fe=new pt(0,0,$,Z);let ze=!1;const Y=new of;let ee=!1,be=!1;const se=new gt,Te=new gt,Ne=new P,Ve=new pt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function ht(){return L===null?V:1}let U=i;function dn(S,B){return t.getContext(S,B)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zh}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",me,!1),U===null){const B="webgl2";if(U=dn(B,S),U===null)throw dn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let He,et,Re,rt,Ie,A,b,H,J,Q,q,_e,oe,ce,Ee,ne,ye,Be,Oe,ge,qe,Me,nt,D;function le(){He=new dE(U),He.init(),Me=new jS(U,He),et=new sE(U,He,e,Me),Re=new $S(U,He),et.reverseDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),rt=new fE(U),Ie=new RS,A=new YS(U,He,Re,Ie,et,Me,rt),b=new aE(_),H=new cE(_),J=new x_(U),nt=new nE(U,J),Q=new uE(U,J,rt,nt),q=new mE(U,Q,J,rt),Oe=new pE(U,et,A),ne=new rE(Ie),_e=new LS(_,b,H,He,et,nt,ne),oe=new iM(_,Ie),ce=new NS,Ee=new FS(He),Be=new tE(_,b,H,Re,q,p,l),ye=new WS(_,q,et),D=new sM(U,rt,et,Re),ge=new iE(U,He,rt),qe=new hE(U,He,rt),rt.programs=_e.programs,_.capabilities=et,_.extensions=He,_.properties=Ie,_.renderLists=ce,_.shadowMap=ye,_.state=Re,_.info=rt}le();const X=new tM(_,U);this.xr=X,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=He.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=He.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize($,Z,!1))},this.getSize=function(S){return S.set($,Z)},this.setSize=function(S,B,F=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=S,Z=B,t.width=Math.floor(S*V),t.height=Math.floor(B*V),F===!0&&(t.style.width=S+"px",t.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set($*V,Z*V).floor()},this.setDrawingBufferSize=function(S,B,F){$=S,Z=B,V=F,t.width=Math.floor(S*F),t.height=Math.floor(B*F),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Se)},this.setViewport=function(S,B,F,z){S.isVector4?Se.set(S.x,S.y,S.z,S.w):Se.set(S,B,F,z),Re.viewport(I.copy(Se).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Fe)},this.setScissor=function(S,B,F,z){S.isVector4?Fe.set(S.x,S.y,S.z,S.w):Fe.set(S,B,F,z),Re.scissor(k.copy(Fe).multiplyScalar(V).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(S){Re.setScissorTest(ze=S)},this.setOpaqueSort=function(S){ie=S},this.setTransparentSort=function(S){re=S},this.getClearColor=function(S){return S.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(S=!0,B=!0,F=!0){let z=0;if(S){let N=!1;if(L!==null){const te=L.texture.format;N=te===rf||te===sf||te===nf}if(N){const te=L.texture.type,ue=te===ls||te===hr||te===Wo||te===La||te===ef||te===tf,xe=Be.getClearColor(),we=Be.getClearAlpha(),Ue=xe.r,Ae=xe.g,ve=xe.b;ue?(v[0]=Ue,v[1]=Ae,v[2]=ve,v[3]=we,U.clearBufferuiv(U.COLOR,0,v)):(g[0]=Ue,g[1]=Ae,g[2]=ve,g[3]=we,U.clearBufferiv(U.COLOR,0,g))}else z|=U.COLOR_BUFFER_BIT}B&&(z|=U.DEPTH_BUFFER_BIT),F&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",me,!1),ce.dispose(),Ee.dispose(),Ie.dispose(),b.dispose(),H.dispose(),q.dispose(),nt.dispose(),D.dispose(),_e.dispose(),X.dispose(),X.removeEventListener("sessionstart",ds),X.removeEventListener("sessionend",_r),yi.stop()};function K(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const S=rt.autoReset,B=ye.enabled,F=ye.autoUpdate,z=ye.needsUpdate,N=ye.type;le(),rt.autoReset=S,ye.enabled=B,ye.autoUpdate=F,ye.needsUpdate=z,ye.type=N}function me(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ge(S){const B=S.target;B.removeEventListener("dispose",Ge),bt(B)}function bt(S){Dt(S),Ie.remove(S)}function Dt(S){const B=Ie.get(S).programs;B!==void 0&&(B.forEach(function(F){_e.releaseProgram(F)}),S.isShaderMaterial&&_e.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,F,z,N,te){B===null&&(B=tt);const ue=N.isMesh&&N.matrixWorld.determinant()<0,xe=xn(S,B,F,z,N);Re.setMaterial(z,ue);let we=F.index,Ue=1;if(z.wireframe===!0){if(we=Q.getWireframeAttribute(F),we===void 0)return;Ue=2}const Ae=F.drawRange,ve=F.attributes.position;let Le=Ae.start*Ue,We=(Ae.start+Ae.count)*Ue;te!==null&&(Le=Math.max(Le,te.start*Ue),We=Math.min(We,(te.start+te.count)*Ue)),we!==null?(Le=Math.max(Le,0),We=Math.min(We,we.count)):ve!=null&&(Le=Math.max(Le,0),We=Math.min(We,ve.count));const mt=We-Le;if(mt<0||mt===1/0)return;nt.setup(N,z,xe,F,we);let Wt,ot=ge;if(we!==null&&(Wt=J.get(we),ot=qe,ot.setIndex(Wt)),N.isMesh)z.wireframe===!0?(Re.setLineWidth(z.wireframeLinewidth*ht()),ot.setMode(U.LINES)):ot.setMode(U.TRIANGLES);else if(N.isLine){let Ce=z.linewidth;Ce===void 0&&(Ce=1),Re.setLineWidth(Ce*ht()),N.isLineSegments?ot.setMode(U.LINES):N.isLineLoop?ot.setMode(U.LINE_LOOP):ot.setMode(U.LINE_STRIP)}else N.isPoints?ot.setMode(U.POINTS):N.isSprite&&ot.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ot.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))ot.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ce=N._multiDrawStarts,pn=N._multiDrawCounts,it=N._multiDrawCount,Zt=we?J.get(we).bytesPerElement:1,ei=Ie.get(z).currentProgram.getUniforms();for(let Qt=0;Qt<it;Qt++)ei.setValue(U,"_gl_DrawID",Qt),ot.render(Ce[Qt]/Zt,pn[Qt])}else if(N.isInstancedMesh)ot.renderInstances(Le,mt,N.count);else if(F.isInstancedBufferGeometry){const Ce=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,pn=Math.min(F.instanceCount,Ce);ot.renderInstances(Le,mt,pn)}else ot.render(Le,mt)};function at(S,B,F){S.transparent===!0&&S.side===Oi&&S.forceSinglePass===!1?(S.side=an,S.needsUpdate=!0,fe(S,B,F),S.side=Ds,S.needsUpdate=!0,fe(S,B,F),S.side=Oi):fe(S,B,F)}this.compile=function(S,B,F=null){F===null&&(F=S),h=Ee.get(F),h.init(B),E.push(h),F.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),S!==F&&S.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),h.setupLights();const z=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const te=N.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){const xe=te[ue];at(xe,F,N),z.add(xe)}else at(te,F,N),z.add(te)}),E.pop(),h=null,z},this.compileAsync=function(S,B,F=null){const z=this.compile(S,B,F);return new Promise(N=>{function te(){if(z.forEach(function(ue){Ie.get(ue).currentProgram.isReady()&&z.delete(ue)}),z.size===0){N(S);return}setTimeout(te,10)}He.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Kt=null;function Ye(S){Kt&&Kt(S)}function ds(){yi.stop()}function _r(){yi.start()}const yi=new Hv;yi.setAnimationLoop(Ye),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(S){Kt=S,X.setAnimationLoop(S),S===null?yi.stop():yi.start()},X.addEventListener("sessionstart",ds),X.addEventListener("sessionend",_r),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(B),B=X.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,B,L),h=Ee.get(S,E.length),h.init(B),E.push(h),Te.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(Te),be=this.localClippingEnabled,ee=ne.init(this.clippingPlanes,be),m=ce.get(S,x.length),m.init(),x.push(m),X.enabled===!0&&X.isPresenting===!0){const te=_.xr.getDepthSensingMesh();te!==null&&_i(te,B,-1/0,_.sortObjects)}_i(S,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ie,re),Ke=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ke&&Be.addToRenderList(m,S),this.info.render.frame++,ee===!0&&ne.beginShadows();const F=h.state.shadowsArray;ye.render(F,S,B),ee===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,N=m.transmissive;if(h.setupLights(),B.isArrayCamera){const te=B.cameras;if(N.length>0)for(let ue=0,xe=te.length;ue<xe;ue++){const we=te[ue];ol(z,N,S,we)}Ke&&Be.render(S);for(let ue=0,xe=te.length;ue<xe;ue++){const we=te[ue];Ka(m,S,we,we.viewport)}}else N.length>0&&ol(z,N,S,B),Ke&&Be.render(S),Ka(m,S,B);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(_,S,B),nt.resetDefaultState(),M=-1,y=null,E.pop(),E.length>0?(h=E[E.length-1],ee===!0&&ne.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function _i(S,B,F,z){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)F=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)h.pushLight(S),S.castShadow&&h.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){z&&Ve.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Te);const ue=q.update(S),xe=S.material;xe.visible&&m.push(S,ue,xe,F,Ve.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){const ue=q.update(S),xe=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ve.copy(S.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ve.copy(ue.boundingSphere.center)),Ve.applyMatrix4(S.matrixWorld).applyMatrix4(Te)),Array.isArray(xe)){const we=ue.groups;for(let Ue=0,Ae=we.length;Ue<Ae;Ue++){const ve=we[Ue],Le=xe[ve.materialIndex];Le&&Le.visible&&m.push(S,ue,Le,F,Ve.z,ve)}}else xe.visible&&m.push(S,ue,xe,F,Ve.z,null)}}const te=S.children;for(let ue=0,xe=te.length;ue<xe;ue++)_i(te[ue],B,F,z)}function Ka(S,B,F,z){const N=S.opaque,te=S.transmissive,ue=S.transparent;h.setupLightsView(F),ee===!0&&ne.setGlobalState(_.clippingPlanes,F),z&&Re.viewport(I.copy(z)),N.length>0&&Us(N,B,F),te.length>0&&Us(te,B,F),ue.length>0&&Us(ue,B,F),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ol(S,B,F,z){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[z.id]===void 0&&(h.state.transmissionRenderTarget[z.id]=new Qn(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?ji:ls,minFilter:Zs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const te=h.state.transmissionRenderTarget[z.id],ue=z.viewport||I;te.setSize(ue.z,ue.w);const xe=_.getRenderTarget();_.setRenderTarget(te),_.getClearColor(W),j=_.getClearAlpha(),j<1&&_.setClearColor(16777215,.5),_.clear(),Ke&&Be.render(F);const we=_.toneMapping;_.toneMapping=Is;const Ue=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),h.setupLightsView(z),ee===!0&&ne.setGlobalState(_.clippingPlanes,z),Us(S,F,z),A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let ve=0,Le=B.length;ve<Le;ve++){const We=B[ve],mt=We.object,Wt=We.geometry,ot=We.material,Ce=We.group;if(ot.side===Oi&&mt.layers.test(z.layers)){const pn=ot.side;ot.side=an,ot.needsUpdate=!0,Za(mt,F,z,Wt,ot,Ce),ot.side=pn,ot.needsUpdate=!0,Ae=!0}}Ae===!0&&(A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te))}_.setRenderTarget(xe),_.setClearColor(W,j),Ue!==void 0&&(z.viewport=Ue),_.toneMapping=we}function Us(S,B,F){const z=B.isScene===!0?B.overrideMaterial:null;for(let N=0,te=S.length;N<te;N++){const ue=S[N],xe=ue.object,we=ue.geometry,Ue=z===null?ue.material:z,Ae=ue.group;xe.layers.test(F.layers)&&Za(xe,B,F,we,Ue,Ae)}}function Za(S,B,F,z,N,te){S.onBeforeRender(_,B,F,z,N,te),S.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(_,B,F,z,S,te),N.transparent===!0&&N.side===Oi&&N.forceSinglePass===!1?(N.side=an,N.needsUpdate=!0,_.renderBufferDirect(F,B,z,N,S,te),N.side=Ds,N.needsUpdate=!0,_.renderBufferDirect(F,B,z,N,S,te),N.side=Oi):_.renderBufferDirect(F,B,z,N,S,te),S.onAfterRender(_,B,F,z,N,te)}function fe(S,B,F){B.isScene!==!0&&(B=tt);const z=Ie.get(S),N=h.state.lights,te=h.state.shadowsArray,ue=N.state.version,xe=_e.getParameters(S,N.state,te,B,F),we=_e.getProgramCacheKey(xe);let Ue=z.programs;z.environment=S.isMeshStandardMaterial?B.environment:null,z.fog=B.fog,z.envMap=(S.isMeshStandardMaterial?H:b).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Ue===void 0&&(S.addEventListener("dispose",Ge),Ue=new Map,z.programs=Ue);let Ae=Ue.get(we);if(Ae!==void 0){if(z.currentProgram===Ae&&z.lightsStateVersion===ue)return It(S,xe),Ae}else xe.uniforms=_e.getUniforms(S),S.onBeforeCompile(xe,_),Ae=_e.acquireProgram(xe,we),Ue.set(we,Ae),z.uniforms=xe.uniforms;const ve=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ve.clippingPlanes=ne.uniform),It(S,xe),z.needsLights=bn(S),z.lightsStateVersion=ue,z.needsLights&&(ve.ambientLightColor.value=N.state.ambient,ve.lightProbe.value=N.state.probe,ve.directionalLights.value=N.state.directional,ve.directionalLightShadows.value=N.state.directionalShadow,ve.spotLights.value=N.state.spot,ve.spotLightShadows.value=N.state.spotShadow,ve.rectAreaLights.value=N.state.rectArea,ve.ltc_1.value=N.state.rectAreaLTC1,ve.ltc_2.value=N.state.rectAreaLTC2,ve.pointLights.value=N.state.point,ve.pointLightShadows.value=N.state.pointShadow,ve.hemisphereLights.value=N.state.hemi,ve.directionalShadowMap.value=N.state.directionalShadowMap,ve.directionalShadowMatrix.value=N.state.directionalShadowMatrix,ve.spotShadowMap.value=N.state.spotShadowMap,ve.spotLightMatrix.value=N.state.spotLightMatrix,ve.spotLightMap.value=N.state.spotLightMap,ve.pointShadowMap.value=N.state.pointShadowMap,ve.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Ae,z.uniformsList=null,Ae}function ct(S){if(S.uniformsList===null){const B=S.currentProgram.getUniforms();S.uniformsList=oc.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function It(S,B){const F=Ie.get(S);F.outputColorSpace=B.outputColorSpace,F.batching=B.batching,F.batchingColor=B.batchingColor,F.instancing=B.instancing,F.instancingColor=B.instancingColor,F.instancingMorph=B.instancingMorph,F.skinning=B.skinning,F.morphTargets=B.morphTargets,F.morphNormals=B.morphNormals,F.morphColors=B.morphColors,F.morphTargetsCount=B.morphTargetsCount,F.numClippingPlanes=B.numClippingPlanes,F.numIntersection=B.numClipIntersection,F.vertexAlphas=B.vertexAlphas,F.vertexTangents=B.vertexTangents,F.toneMapping=B.toneMapping}function xn(S,B,F,z,N){B.isScene!==!0&&(B=tt),A.resetTextureUnits();const te=B.fog,ue=z.isMeshStandardMaterial?B.environment:null,xe=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Xa,we=(z.isMeshStandardMaterial?H:b).get(z.envMap||ue),Ue=z.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ae=!!F.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ve=!!F.morphAttributes.position,Le=!!F.morphAttributes.normal,We=!!F.morphAttributes.color;let mt=Is;z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(mt=_.toneMapping);const Wt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ot=Wt!==void 0?Wt.length:0,Ce=Ie.get(z),pn=h.state.lights;if(ee===!0&&(be===!0||S!==y)){const je=S===y&&z.id===M;ne.setState(z,S,je)}let it=!1;z.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==pn.state.version||Ce.outputColorSpace!==xe||N.isBatchedMesh&&Ce.batching===!1||!N.isBatchedMesh&&Ce.batching===!0||N.isBatchedMesh&&Ce.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ce.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ce.instancing===!1||!N.isInstancedMesh&&Ce.instancing===!0||N.isSkinnedMesh&&Ce.skinning===!1||!N.isSkinnedMesh&&Ce.skinning===!0||N.isInstancedMesh&&Ce.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ce.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ce.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ce.instancingMorph===!1&&N.morphTexture!==null||Ce.envMap!==we||z.fog===!0&&Ce.fog!==te||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ne.numPlanes||Ce.numIntersection!==ne.numIntersection)||Ce.vertexAlphas!==Ue||Ce.vertexTangents!==Ae||Ce.morphTargets!==ve||Ce.morphNormals!==Le||Ce.morphColors!==We||Ce.toneMapping!==mt||Ce.morphTargetsCount!==ot)&&(it=!0):(it=!0,Ce.__version=z.version);let Zt=Ce.currentProgram;it===!0&&(Zt=fe(z,B,N));let ei=!1,Qt=!1,Ze=!1;const G=Zt.getUniforms(),Pe=Ce.uniforms;if(Re.useProgram(Zt.program)&&(ei=!0,Qt=!0,Ze=!0),z.id!==M&&(M=z.id,Qt=!0),ei||y!==S){Re.buffers.depth.getReversed()?(se.copy(S.projectionMatrix),Jy(se),Ky(se),G.setValue(U,"projectionMatrix",se)):G.setValue(U,"projectionMatrix",S.projectionMatrix),G.setValue(U,"viewMatrix",S.matrixWorldInverse);const yt=G.map.cameraPosition;yt!==void 0&&yt.setValue(U,Ne.setFromMatrixPosition(S.matrixWorld)),et.logarithmicDepthBuffer&&G.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&G.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,Qt=!0,Ze=!0)}if(N.isSkinnedMesh){G.setOptional(U,N,"bindMatrix"),G.setOptional(U,N,"bindMatrixInverse");const je=N.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),G.setValue(U,"boneTexture",je.boneTexture,A))}N.isBatchedMesh&&(G.setOptional(U,N,"batchingTexture"),G.setValue(U,"batchingTexture",N._matricesTexture,A),G.setOptional(U,N,"batchingIdTexture"),G.setValue(U,"batchingIdTexture",N._indirectTexture,A),G.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&G.setValue(U,"batchingColorTexture",N._colorsTexture,A));const Xe=F.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&Oe.update(N,F,Zt),(Qt||Ce.receiveShadow!==N.receiveShadow)&&(Ce.receiveShadow=N.receiveShadow,G.setValue(U,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Pe.envMap.value=we,Pe.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&B.environment!==null&&(Pe.envMapIntensity.value=B.environmentIntensity),Qt&&(G.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ce.needsLights&&un(Pe,Ze),te&&z.fog===!0&&oe.refreshFogUniforms(Pe,te),oe.refreshMaterialUniforms(Pe,z,V,Z,h.state.transmissionRenderTarget[S.id]),oc.upload(U,ct(Ce),Pe,A)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(oc.upload(U,ct(Ce),Pe,A),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&G.setValue(U,"center",N.center),G.setValue(U,"modelViewMatrix",N.modelViewMatrix),G.setValue(U,"normalMatrix",N.normalMatrix),G.setValue(U,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const je=z.uniformsGroups;for(let yt=0,Bt=je.length;yt<Bt;yt++){const ke=je[yt];D.update(ke,Zt),D.bind(ke,Zt)}}return Zt}function un(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function bn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,B,F){Ie.get(S.texture).__webglTexture=B,Ie.get(S.depthTexture).__webglTexture=F;const z=Ie.get(S);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=F===void 0,z.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,B){const F=Ie.get(S);F.__webglFramebuffer=B,F.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,F=0){L=S,C=B,T=F;let z=!0,N=null,te=!1,ue=!1;if(S){const we=Ie.get(S);if(we.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(U.FRAMEBUFFER,null),z=!1;else if(we.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(we.__hasExternalTextures)A.rebindTextures(S,Ie.get(S.texture).__webglTexture,Ie.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const ve=S.depthTexture;if(we.__boundDepthTexture!==ve){if(ve!==null&&Ie.has(ve)&&(S.width!==ve.image.width||S.height!==ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}const Ue=S.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ue=!0);const Ae=Ie.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ae[B])?N=Ae[B][F]:N=Ae[B],te=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?N=Ie.get(S).__webglMultisampledFramebuffer:Array.isArray(Ae)?N=Ae[F]:N=Ae,I.copy(S.viewport),k.copy(S.scissor),O=S.scissorTest}else I.copy(Se).multiplyScalar(V).floor(),k.copy(Fe).multiplyScalar(V).floor(),O=ze;if(Re.bindFramebuffer(U.FRAMEBUFFER,N)&&z&&Re.drawBuffers(S,N),Re.viewport(I),Re.scissor(k),Re.setScissorTest(O),te){const we=Ie.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,we.__webglTexture,F)}else if(ue){const we=Ie.get(S.texture),Ue=B||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.__webglTexture,F||0,Ue)}M=-1},this.readRenderTargetPixels=function(S,B,F,z,N,te,ue){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe){Re.bindFramebuffer(U.FRAMEBUFFER,xe);try{const we=S.texture,Ue=we.format,Ae=we.type;if(!et.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-z&&F>=0&&F<=S.height-N&&U.readPixels(B,F,z,N,Me.convert(Ue),Me.convert(Ae),te)}finally{const we=L!==null?Ie.get(L).__webglFramebuffer:null;Re.bindFramebuffer(U.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(S,B,F,z,N,te,ue){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe){const we=S.texture,Ue=we.format,Ae=we.type;if(!et.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=S.width-z&&F>=0&&F<=S.height-N){Re.bindFramebuffer(U.FRAMEBUFFER,xe);const ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ve),U.bufferData(U.PIXEL_PACK_BUFFER,te.byteLength,U.STREAM_READ),U.readPixels(B,F,z,N,Me.convert(Ue),Me.convert(Ae),0);const Le=L!==null?Ie.get(L).__webglFramebuffer:null;Re.bindFramebuffer(U.FRAMEBUFFER,Le);const We=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await jy(U,We,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,te),U.deleteBuffer(ve),U.deleteSync(We),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,B=null,F=0){S.isTexture!==!0&&(go("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,S=arguments[1]);const z=Math.pow(2,-F),N=Math.floor(S.image.width*z),te=Math.floor(S.image.height*z),ue=B!==null?B.x:0,xe=B!==null?B.y:0;A.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,F,0,0,ue,xe,N,te),Re.unbindTexture()},this.copyTextureToTexture=function(S,B,F=null,z=null,N=0){S.isTexture!==!0&&(go("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1],B=arguments[2],N=arguments[3]||0,F=null);let te,ue,xe,we,Ue,Ae,ve,Le,We;const mt=S.isCompressedTexture?S.mipmaps[N]:S.image;F!==null?(te=F.max.x-F.min.x,ue=F.max.y-F.min.y,xe=F.isBox3?F.max.z-F.min.z:1,we=F.min.x,Ue=F.min.y,Ae=F.isBox3?F.min.z:0):(te=mt.width,ue=mt.height,xe=mt.depth||1,we=0,Ue=0,Ae=0),z!==null?(ve=z.x,Le=z.y,We=z.z):(ve=0,Le=0,We=0);const Wt=Me.convert(B.format),ot=Me.convert(B.type);let Ce;B.isData3DTexture?(A.setTexture3D(B,0),Ce=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(A.setTexture2DArray(B,0),Ce=U.TEXTURE_2D_ARRAY):(A.setTexture2D(B,0),Ce=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);const pn=U.getParameter(U.UNPACK_ROW_LENGTH),it=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Zt=U.getParameter(U.UNPACK_SKIP_PIXELS),ei=U.getParameter(U.UNPACK_SKIP_ROWS),Qt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,mt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,we),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ue),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ae);const Ze=S.isDataArrayTexture||S.isData3DTexture,G=B.isDataArrayTexture||B.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const Pe=Ie.get(S),Xe=Ie.get(B),je=Ie.get(Pe.__renderTarget),yt=Ie.get(Xe.__renderTarget);Re.bindFramebuffer(U.READ_FRAMEBUFFER,je.__webglFramebuffer),Re.bindFramebuffer(U.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Bt=0;Bt<xe;Bt++)Ze&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(S).__webglTexture,N,Ae+Bt),S.isDepthTexture?(G&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(B).__webglTexture,N,We+Bt),U.blitFramebuffer(we,Ue,te,ue,ve,Le,te,ue,U.DEPTH_BUFFER_BIT,U.NEAREST)):G?U.copyTexSubImage3D(Ce,N,ve,Le,We+Bt,we,Ue,te,ue):U.copyTexSubImage2D(Ce,N,ve,Le,We+Bt,we,Ue,te,ue);Re.bindFramebuffer(U.READ_FRAMEBUFFER,null),Re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else G?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Ce,N,ve,Le,We,te,ue,xe,Wt,ot,mt.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Ce,N,ve,Le,We,te,ue,xe,Wt,mt.data):U.texSubImage3D(Ce,N,ve,Le,We,te,ue,xe,Wt,ot,mt):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,ve,Le,te,ue,Wt,ot,mt.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,ve,Le,mt.width,mt.height,Wt,mt.data):U.texSubImage2D(U.TEXTURE_2D,N,ve,Le,te,ue,Wt,ot,mt);U.pixelStorei(U.UNPACK_ROW_LENGTH,pn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,it),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,ei),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Qt),N===0&&B.generateMipmaps&&U.generateMipmap(Ce),Re.unbindTexture()},this.copyTextureToTexture3D=function(S,B,F=null,z=null,N=0){return S.isTexture!==!0&&(go("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,z=arguments[1]||null,S=arguments[2],B=arguments[3],N=arguments[4]||0),go('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,B,F,z,N)},this.initRenderTarget=function(S){Ie.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Re.unbindTexture()},this.resetState=function(){C=0,T=0,L=null,Re.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}class jv extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class rM{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Th,this.updateRanges=[],this.version=0,this.uuid=Ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ls()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ls()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new P;class gc{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new gc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Jv extends vr{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Br;const so=new P,Ur=new P,Or=new P,kr=new De,ro=new De,Kv=new gt,Il=new P,ao=new P,Ll=new P,Dp=new De,zd=new De,Bp=new De;class aM extends Vt{constructor(e=new Jv){if(super(),this.isSprite=!0,this.type="Sprite",Br===void 0){Br=new Mt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rM(t,5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute("position",new gc(i,3,0,!1)),Br.setAttribute("uv",new gc(i,2,3,!1))}this.geometry=Br,this.material=e,this.center=new De(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),Kv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Or.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Rl(Il.set(-.5,-.5,0),Or,a,Ur,s,r),Rl(ao.set(.5,-.5,0),Or,a,Ur,s,r),Rl(Ll.set(.5,.5,0),Or,a,Ur,s,r),Dp.set(0,0),zd.set(1,0),Bp.set(1,1);let o=e.ray.intersectTriangle(Il,ao,Ll,!1,so);if(o===null&&(Rl(ao.set(-.5,.5,0),Or,a,Ur,s,r),zd.set(0,1),o=e.ray.intersectTriangle(Il,Ll,ao,!1,so),o===null))return;const l=e.ray.origin.distanceTo(so);l<e.near||l>e.far||t.push({distance:l,point:so.clone(),uv:In.getInterpolation(so,Il,ao,Ll,Dp,zd,Bp,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Rl(n,e,t,i,s,r){kr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ro.x=r*kr.x-s*kr.y,ro.y=s*kr.x+r*kr.y):ro.copy(kr),n.copy(e),n.x+=ro.x,n.y+=ro.y,n.applyMatrix4(Kv)}class cf extends vr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vc=new P,yc=new P,Up=new gt,oo=new af,Pl=new el,Hd=new P,Op=new P;class Zv extends Vt{constructor(e=new Mt,t=new cf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)vc.fromBufferAttribute(t,s-1),yc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=vc.distanceTo(yc);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;Up.copy(s).invert(),oo.copy(e.ray).applyMatrix4(Up);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let g=p,m=v-1;g<m;g+=c){const h=u.getX(g),x=u.getX(g+1),E=Nl(this,e,oo,l,h,x);E&&t.push(E)}if(this.isLineLoop){const g=u.getX(v-1),m=u.getX(p),h=Nl(this,e,oo,l,g,m);h&&t.push(h)}}else{const p=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let g=p,m=v-1;g<m;g+=c){const h=Nl(this,e,oo,l,g,g+1);h&&t.push(h)}if(this.isLineLoop){const g=Nl(this,e,oo,l,v-1,p);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Nl(n,e,t,i,s,r){const a=n.geometry.attributes.position;if(vc.fromBufferAttribute(a,s),yc.fromBufferAttribute(a,r),t.distanceSqToSegment(vc,yc,Hd,Op)>i)return;Hd.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Hd);if(!(l<e.near||l>e.far))return{distance:l,point:Op.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const kp=new P,Fp=new P;class oM extends Zv{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)kp.fromBufferAttribute(t,s),Fp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+kp.distanceTo(Fp);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Na extends vr{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zp=new gt,Ih=new af,Dl=new el,Bl=new P;class $o extends Vt{constructor(e=new Mt,t=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;zp.copy(s).invert(),Ih.copy(e.ray).applyMatrix4(zp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=f,g=p;v<g;v++){const m=c.getX(v);Bl.fromBufferAttribute(d,m),Hp(Bl,m,l,s,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,g=p;v<g;v++)Bl.fromBufferAttribute(d,v),Hp(Bl,v,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Hp(n,e,t,i,s,r,a){const o=Ih.distanceSqToPoint(n);if(o<t){const l=new P;Ih.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class lM extends on{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sd extends Mt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],f=[],p=[];let v=0;const g=[],m=i/2;let h=0;x(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(p,2));function x(){const _=new P,R=new P;let C=0;const T=(t-e)/i;for(let L=0;L<=r;L++){const M=[],y=L/r,I=y*(t-e)+e;for(let k=0;k<=s;k++){const O=k/s,W=O*l+o,j=Math.sin(W),$=Math.cos(W);R.x=I*j,R.y=-y*i+m,R.z=I*$,d.push(R.x,R.y,R.z),_.set(j,T,$).normalize(),f.push(_.x,_.y,_.z),p.push(O,1-y),M.push(v++)}g.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){const y=g[M][L],I=g[M+1][L],k=g[M+1][L+1],O=g[M][L+1];(e>0||M!==0)&&(u.push(y,I,O),C+=3),(t>0||M!==r-1)&&(u.push(I,k,O),C+=3)}c.addGroup(h,C,0),h+=C}function E(_){const R=v,C=new De,T=new P;let L=0;const M=_===!0?e:t,y=_===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),v++;const I=v;for(let k=0;k<=s;k++){const W=k/s*l+o,j=Math.cos(W),$=Math.sin(W);T.x=M*$,T.y=m*y,T.z=M*j,d.push(T.x,T.y,T.z),f.push(0,y,0),C.x=j*.5+.5,C.y=$*.5*y+.5,p.push(C.x,C.y),v++}for(let k=0;k<s;k++){const O=R+k,W=I+k;_===!0?u.push(W,W+1,O):u.push(W+1,W,O),L+=3}c.addGroup(h,L,_===!0?1:2),h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sd(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class df extends sd{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new df(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ja extends Mt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const E=new P,_=new P,R=new P;for(let C=0;C<t.length;C+=3)p(t[C+0],E),p(t[C+1],_),p(t[C+2],R),l(E,_,R,x)}function l(x,E,_,R){const C=R+1,T=[];for(let L=0;L<=C;L++){T[L]=[];const M=x.clone().lerp(_,L/C),y=E.clone().lerp(_,L/C),I=C-L;for(let k=0;k<=I;k++)k===0&&L===C?T[L][k]=M:T[L][k]=M.clone().lerp(y,k/I)}for(let L=0;L<C;L++)for(let M=0;M<2*(C-L)-1;M++){const y=Math.floor(M/2);M%2===0?(f(T[L][y+1]),f(T[L+1][y]),f(T[L][y])):(f(T[L][y+1]),f(T[L+1][y+1]),f(T[L+1][y]))}}function c(x){const E=new P;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(x),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function u(){const x=new P;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];const _=m(x)/2/Math.PI+.5,R=h(x)/Math.PI+.5;a.push(_,1-R)}v(),d()}function d(){for(let x=0;x<a.length;x+=6){const E=a[x+0],_=a[x+2],R=a[x+4],C=Math.max(E,_,R),T=Math.min(E,_,R);C>.9&&T<.1&&(E<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),R<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function p(x,E){const _=x*3;E.x=e[_+0],E.y=e[_+1],E.z=e[_+2]}function v(){const x=new P,E=new P,_=new P,R=new P,C=new De,T=new De,L=new De;for(let M=0,y=0;M<r.length;M+=9,y+=6){x.set(r[M+0],r[M+1],r[M+2]),E.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),C.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),L.set(a[y+4],a[y+5]),R.copy(x).add(E).add(_).divideScalar(3);const I=m(R);g(C,y+0,x,I),g(T,y+2,E,I),g(L,y+4,_,I)}}function g(x,E,_,R){R<0&&x.x===1&&(a[E]=x.x-1),_.x===0&&_.z===0&&(a[E]=R/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ja(e.vertices,e.indices,e.radius,e.details)}}class uf extends ja{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new uf(e.radius,e.detail)}}class Ao extends ja{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ao(e.radius,e.detail)}}class hf extends ja{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new hf(e.radius,e.detail)}}class rd extends Mt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new P,f=new P,p=[],v=[],g=[],m=[];for(let h=0;h<=i;h++){const x=[],E=h/i;let _=0;h===0&&a===0?_=.5/t:h===i&&l===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){const C=R/t;d.x=-e*Math.cos(s+C*r)*Math.sin(a+E*o),d.y=e*Math.cos(a+E*o),d.z=e*Math.sin(s+C*r)*Math.sin(a+E*o),v.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),m.push(C+_,1-E),x.push(c++)}u.push(x)}for(let h=0;h<i;h++)for(let x=0;x<t;x++){const E=u[h][x+1],_=u[h][x],R=u[h+1][x],C=u[h+1][x+1];(h!==0||a>0)&&p.push(E,_,C),(h!==i-1||l<Math.PI)&&p.push(_,R,C)}this.setIndex(p),this.setAttribute("position",new vt(v,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ff extends ja{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ff(e.radius,e.detail)}}class fa extends Mt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new P,d=new P,f=new P;for(let p=0;p<=i;p++)for(let v=0;v<=s;v++){const g=v/s*r,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let v=1;v<=s;v++){const g=(s+1)*p+v-1,m=(s+1)*(p-1)+v-1,h=(s+1)*(p-1)+v,x=(s+1)*p+v;a.push(g,m,x),a.push(m,h,x)}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class pf extends Mt{constructor(e=1,t=.4,i=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:s,p:r,q:a},i=Math.floor(i),s=Math.floor(s);const o=[],l=[],c=[],u=[],d=new P,f=new P,p=new P,v=new P,g=new P,m=new P,h=new P;for(let E=0;E<=i;++E){const _=E/i*r*Math.PI*2;x(_,r,a,e,p),x(_+.01,r,a,e,v),m.subVectors(v,p),h.addVectors(v,p),g.crossVectors(m,h),h.crossVectors(g,m),g.normalize(),h.normalize();for(let R=0;R<=s;++R){const C=R/s*Math.PI*2,T=-t*Math.cos(C),L=t*Math.sin(C);d.x=p.x+(T*h.x+L*g.x),d.y=p.y+(T*h.y+L*g.y),d.z=p.z+(T*h.z+L*g.z),l.push(d.x,d.y,d.z),f.subVectors(d,p).normalize(),c.push(f.x,f.y,f.z),u.push(E/i),u.push(R/s)}}for(let E=1;E<=i;E++)for(let _=1;_<=s;_++){const R=(s+1)*(E-1)+(_-1),C=(s+1)*E+(_-1),T=(s+1)*E+_,L=(s+1)*(E-1)+_;o.push(R,C,L),o.push(C,T,L)}this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2));function x(E,_,R,C,T){const L=Math.cos(E),M=Math.sin(E),y=R/_*E,I=Math.cos(y);T.x=C*(2+I)*.5*L,T.y=C*(2+I)*M*.5,T.z=C*Math.sin(y)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pf(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class cM extends jt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Qv extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Vd=new gt,Vp=new P,Gp=new P;class dM{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new of,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vp),Gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gp),t.updateMatrixWorld(),Vd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wp=new gt,lo=new P,Gd=new P;class uM extends dM{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),lo.setFromMatrixPosition(e.matrixWorld),i.position.copy(lo),Gd.copy(i.position),Gd.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Gd),i.updateMatrixWorld(),s.makeTranslation(-lo.x,-lo.y,-lo.z),Wp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wp)}}class Wd extends Qv{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new uM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class hM extends Qv{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class e0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Xp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Xp(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zh);function fM(n){let e=!1;const t=2e3,i=new Yv({canvas:n,antialias:!0,alpha:!0});i.setPixelRatio(window.devicePixelRatio),i.setSize(window.innerWidth,window.innerHeight),i.setClearColor(0,0);const s=new jv,r=new fn(45,window.innerWidth/window.innerHeight,1,1e3);r.position.z=115;const a=new Mt,o=new Float32Array(t*3),l=new Float32Array(t*3),c=new Float32Array(t);for(let fe=0;fe<t;fe++){const ct=Math.random()*Math.PI*2,It=Math.acos(2*Math.random()-1),xn=Math.pow(Math.random(),.5)*25;o[fe*3]=xn*Math.sin(It)*Math.cos(ct),o[fe*3+1]=xn*Math.sin(It)*Math.sin(ct),o[fe*3+2]=xn*Math.cos(It),c[fe]=Math.random()*1e3}a.setAttribute("position",new Ft(o,3));const u=new Na({color:5023976,size:.4,transparent:!0,opacity:.6,sizeAttenuation:!0,blending:Ot,depthWrite:!1}),d=new $o(a,u);s.add(d);const f=8e3,p=new Float32Array(f*6),v=new Mt;v.setAttribute("position",new Ft(p,3)),v.setDrawRange(0,0);const g=new cf({color:5023976,transparent:!0,opacity:0,blending:Ot,depthWrite:!1}),m=new oM(v,g);s.add(m);const h=200,x=new Mt,E=new Float32Array(h*3);x.setAttribute("position",new Ft(E,3)),x.setDrawRange(0,0);const _=new Na({color:16777215,size:.8,transparent:!0,opacity:1,sizeAttenuation:!0,blending:Ot,depthWrite:!1}),R=new $o(x,_);s.add(R);const C=new tl(2,2),T={iTime:{value:0},iResolution:{value:new P(window.innerWidth,window.innerHeight,window.innerWidth/window.innerHeight)},hue:{value:0},hover:{value:0},rot:{value:0},hoverIntensity:{value:.2},backgroundColor:{value:new P(0,0,0)},audioIntensity:{value:0}},L=`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xyz, 1.0);
    }
  `,M=`
    precision highp float;

    uniform float iTime;
    uniform vec3 iResolution;
    uniform float hue;
    uniform float hover;
    uniform float rot;
    uniform float hoverIntensity;
    uniform vec3 backgroundColor;
    uniform float audioIntensity;
    varying vec2 vUv;

    vec3 rgb2yiq(vec3 c) {
      float y = dot(c, vec3(0.299, 0.587, 0.114));
      float i = dot(c, vec3(0.596, -0.274, -0.322));
      float q = dot(c, vec3(0.211, -0.523, 0.312));
      return vec3(y, i, q);
    }
    
    vec3 yiq2rgb(vec3 c) {
      float r = c.x + 0.956 * c.y + 0.621 * c.z;
      float g = c.x - 0.272 * c.y - 0.647 * c.z;
      float b = c.x - 1.106 * c.y + 1.703 * c.z;
      return vec3(r, g, b);
    }
    
    vec3 adjustHue(vec3 color, float hueDeg) {
      float hueRad = hueDeg * 3.14159265 / 180.0;
      vec3 yiq = rgb2yiq(color);
      float cosA = cos(hueRad);
      float sinA = sin(hueRad);
      float i = yiq.y * cosA - yiq.z * sinA;
      float q = yiq.y * sinA + yiq.z * cosA;
      yiq.y = i;
      yiq.z = q;
      return yiq2rgb(yiq);
    }

    vec3 hash33(vec3 p3) {
      p3 = fract(p3 * vec3(0.1031, 0.11369, 0.13787));
      p3 += dot(p3, p3.yxz + 19.19);
      return -1.0 + 2.0 * fract(vec3(
        p3.x + p3.y,
        p3.x + p3.z,
        p3.y + p3.z
      ) * p3.zyx);
    }

    float snoise3(vec3 p) {
      const float K1 = 0.333333333;
      const float K2 = 0.166666667;
      vec3 i = floor(p + (p.x + p.y + p.z) * K1);
      vec3 d0 = p - (i - (i.x + i.y + i.z) * K2);
      vec3 e = step(vec3(0.0), d0 - d0.yzx);
      vec3 i1 = e * (1.0 - e.zxy);
      vec3 i2 = 1.0 - e.zxy * (1.0 - e);
      vec3 d1 = d0 - (i1 - K2);
      vec3 d2 = d0 - (i2 - K1);
      vec3 d3 = d0 - 0.5;
      vec4 h = max(0.6 - vec4(
        dot(d0, d0),
        dot(d1, d1),
        dot(d2, d2),
        dot(d3, d3)
      ), 0.0);
      vec4 n = h * h * h * h * vec4(
        dot(d0, hash33(i)),
        dot(d1, hash33(i + i1)),
        dot(d2, hash33(i + i2)),
        dot(d3, hash33(i + 1.0))
      );
      return dot(vec4(31.316), n);
    }

    vec4 extractAlpha(vec3 colorIn) {
      float a = max(max(colorIn.r, colorIn.g), colorIn.b);
      return vec4(colorIn.rgb / (a + 1e-5), a);
    }

    const vec3 baseColor1 = vec3(0.611765, 0.262745, 0.996078);
    const vec3 baseColor2 = vec3(0.298039, 0.760784, 0.913725);
    const vec3 baseColor3 = vec3(0.062745, 0.078431, 0.600000);
    const float noiseScale = 0.65;

    float light1(float intensity, float attenuation, float dist) {
      return intensity / (1.0 + dist * attenuation);
    }
    float light2(float intensity, float attenuation, float dist) {
      return intensity / (1.0 + dist * dist * attenuation);
    }

    vec4 draw(vec2 uv) {
      vec3 color1 = adjustHue(baseColor1, hue);
      vec3 color2 = adjustHue(baseColor2, hue);
      vec3 color3 = adjustHue(baseColor3, hue);
      
      float ang = atan(uv.y, uv.x);
      float len = length(uv);
      float invLen = len > 0.0 ? 1.0 / len : 0.0;

      float bgLuminance = dot(backgroundColor, vec3(0.299, 0.587, 0.114));
      
      // Speed up the noise time in the shader for faster plasma morphing
      float n0 = snoise3(vec3(uv * noiseScale, iTime * 1.3)) * 0.5 + 0.5;
      
      // Dynamic inner radius reacting very slightly to audio/voice
      float innerRadius = 0.55 + audioIntensity * 0.02;
      
      // Dynamic wave wobble amplitude: silent = subtle waves, speaking = larger responsive ripples
      float wobbleAmp = 0.08 + audioIntensity * 0.35;
      float minRadius = innerRadius + (1.0 - innerRadius) * (0.5 - wobbleAmp * 0.5);
      float maxRadius = innerRadius + (1.0 - innerRadius) * (0.5 + wobbleAmp * 0.5);
      float r0 = mix(minRadius, maxRadius, n0);
      float d0 = distance(uv, (r0 * invLen) * uv);
      float v0 = light1(1.0, 10.0, d0);

      v0 *= smoothstep(r0 * 1.05, r0, len);
      float innerFade = smoothstep(r0 * 0.8, r0 * 0.95, len);
      v0 *= mix(innerFade, 1.0, bgLuminance * 0.7);
      float cl = cos(ang + iTime * 2.0) * 0.5 + 0.5;
      
      float a = iTime * -1.0;
      vec2 pos = vec2(cos(a), sin(a)) * r0;
      float d = distance(uv, pos);
      float v1 = light2(1.5, 5.0, d);
      v1 *= light1(1.0, 50.0, d0);
      
      float v2 = smoothstep(1.0, mix(innerRadius, 1.0, n0 * 0.5), len);
      float v3 = smoothstep(innerRadius, mix(innerRadius, 1.0, 0.5), len);
      
      vec3 colBase = mix(color1, color2, cl);
      float fadeAmount = mix(1.0, 0.1, bgLuminance);
      
      vec3 darkCol = mix(color3, colBase, v0);
      darkCol = (darkCol + v1) * v2 * v3;
      darkCol = clamp(darkCol, 0.0, 1.0);
      
      vec3 lightCol = (colBase + v1) * mix(1.0, v2 * v3, fadeAmount);
      lightCol = mix(backgroundColor, lightCol, v0);
      lightCol = clamp(lightCol, 0.0, 1.0);
      
      vec3 finalCol = mix(darkCol, lightCol, bgLuminance);
      
      return extractAlpha(finalCol);
    }

    vec4 mainImage(vec2 fragCoord) {
      vec2 center = iResolution.xy * 0.5;
      float size = min(iResolution.x, iResolution.y);
      vec2 uv = (fragCoord - center) / size * 3.6;
      
      float angle = rot;
      float s = sin(angle);
      float c = cos(angle);
      uv = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);
      
      uv.x += hover * hoverIntensity * 0.1 * sin(uv.y * 10.0 + iTime);
      uv.y += hover * hoverIntensity * 0.1 * sin(uv.x * 10.0 + iTime);
      
      return draw(uv);
    }

    void main() {
      vec2 fragCoord = vUv * iResolution.xy;
      vec4 col = mainImage(fragCoord);
      gl_FragColor = vec4(col.rgb * col.a, col.a);
    }
  `,y=new jt({vertexShader:L,fragmentShader:M,uniforms:T,transparent:!0,depthWrite:!1,depthTest:!1}),I=new kt(C,y);I.frustumCulled=!1,I.visible=!1,s.add(I);let k=0,O=0,W=0,j=.8;function $(fe){const ct=n.getBoundingClientRect(),It=fe.clientX-ct.left,xn=fe.clientY-ct.top,un=ct.width,bn=ct.height,S=Math.min(un,bn),B=un/2,F=bn/2,z=(It-B)/S*2,N=(xn-F)/S*2;Math.sqrt(z*z+N*N)<.8?k=1:k=0}function Z(){k=0}n.addEventListener("mousemove",$),n.addEventListener("mouseleave",Z);const V=[];let ie=0,re=0,Se=0,Fe=[],ze="idle",Y=!1,ee=25,be=25,se=.3,Te=.3,Ne=.6,Ve=.6,tt=.4,Ke=.4,ht=0,U=0;const dn=8;let He=!1,et=0,Re=new Float32Array(t*3),rt=0,Ie=0,A=0,b=0,H="idle",J=0,Q=0,q=0,_e=0,oe=0,ce=0,Ee=0,ne=0,ye=1.5,Be=0,Oe=null,ge=0,qe=new Uint8Array(64),Me=0,nt=0,D=0;const le=new e0,X=new ae(16777215),K=new ae,de=new ae,me=new ae(7780608),Ge=new ae(10085674),bt=new ae(9102620),Dt=new ae(13434760);let at="default";const Kt={default:{base:new ae(5023976),think:new ae(7259391),speak:new ae(5945584),bright:new ae(12119807),search:new ae(58879)},pastel_blue:{base:new ae(13294844),think:new ae(10533329),speak:new ae(11914216),bright:new ae(14937596),search:new ae(10533329)},sand:{base:new ae(16181208),think:new ae(14733250),speak:new ae(15391952),bright:new ae(16446702),search:new ae(14733250)},grey:{base:new ae(15067115),think:new ae(10265519),speak:new ae(13751771),bright:new ae(15987958),search:new ae(10265519)},iron_man:{base:new ae(16724804),think:new ae(16737928),speak:new ae(16716066),bright:new ae(16751018),search:new ae(16724804)},nvidia:{base:new ae(7780608),think:new ae(10085674),speak:new ae(9102620),bright:new ae(13434760),search:new ae(65416)},anneaux:{base:new ae(10175228),think:new ae(5030633),speak:new ae(10175228),bright:new ae(14937596),search:new ae(58879)}};let Ye=!1,ds=0,_r=0;const yi=10;let _i=null,Ka=null;function ol(fe){_i||(_i=document.createElement("canvas"),Ka=_i.getContext("2d"));const ct=Ka;if(!ct)return null;const It=48;ct.font=`bold ${It}px "Outfit", "Inter", "Segoe UI", sans-serif`;const xn=ct.measureText(fe),un=Math.ceil(xn.width)+40,bn=It+30;_i.width=un,_i.height=bn,ct.font=`bold ${It}px "Outfit", "Inter", "Segoe UI", sans-serif`,ct.fillStyle="#ffffff",ct.textAlign="center",ct.textBaseline="middle",ct.fillText(fe,un/2,bn/2);const B=ct.getImageData(0,0,un,bn).data,F=[];let z=0;for(let Ae=3;Ae<B.length;Ae+=4)B[Ae]>128&&z++;let N=1;z>3e3?N=3:z>1500&&(N=2);for(let Ae=0;Ae<bn;Ae+=N)for(let ve=0;ve<un;ve+=N){const Le=(Ae*un+ve)*4;B[Le+3]>128&&F.push({x:ve,y:Ae})}if(F.length===0)return null;const ue=Math.min(.2,55/un),xe=un/2,we=bn/2,Ue=new Float32Array(t*3);for(let Ae=0;Ae<t;Ae++){const ve=F[Ae%F.length],Le=Ae*3,We=.15;Ue[Le]=(ve.x-xe)*ue+(Math.random()-.5)*We,Ue[Le+1]=-(ve.y-we)*ue+(Math.random()-.5)*We,Ue[Le+2]=(Math.random()-.5)*3.5}return Ue}function Us(){if(e)return;requestAnimationFrame(Us);const fe=le.getElapsedTime(),ct=Kt[at]||Kt.default,It=Y?me:ct.base,xn=Y?Ge:ct.think,un=Y?bt:ct.speak,bn=Y?Dt:ct.bright,S=Y?new ae(65416):ct.search,B=Math.min(fe-Be,.05);Be=fe,He&&fe>et&&(He=!1),Ye&&fe-ds>=yi&&(Ye=!1);const F=Ye?fe-ds:-1,z=Ye&&F<2,N=Ye&&F>=2&&F<5,te=Ye&&F>=5&&F<7.5,ue=Ye&&F>=7.5;if(Ye)z?(ee=40,se=1,Ne=1,tt=.75,U=1,re=.04,_e=.5,ce=2.5):N?(ee=32,se=.9,Ne=1,tt=.65,U=1,re=.04,_e=4.5,ce=2):te?(ee=28,se=.7,Ne=.95,tt=.55,U=.9,re=.03,_e=2,ce=3):(ee=10,se=.5,Ne=.85,tt=.5,U=.7,re=.015,_e=1,ce=.5);else switch(ze){case"idle":ee=15,se=.2,Ne=.55,tt=.35,U=.15,re=0,_e=0,ce=0;break;case"listening":ee=13,se=.3,Ne=.7,tt=.42,U=.4,re=0,_e=0,ce=0;break;case"thinking":ee=9,se=.5,Ne=.8,tt=.32,U=1,re=.015,_e=0,ce=0;break;case"speaking":ee=12.5,se=.45,Ne=.85,tt=.46,U=.8,re=.02,_e=.3,ce=.9;break;case"searching":ee=18,se=.8,Ne=.8,tt=.45,U=.1,re=.01,_e=2,ce=.3;break}const xe=Ye?.06:.035;if(be+=(ee-be)*xe,Te+=(se-Te)*xe,Ve+=(Ne-Ve)*xe,Ke+=(tt-Ke)*xe,ht+=(U-ht)*xe,ie+=(re-ie)*xe,q+=(_e-q)*(Ye?.08:.025),oe+=(ce-oe)*(Ye?.08:.025),He?(rt+=(0-rt)*.1,Ie+=(0-Ie)*.1,A+=(0-A)*.1):(ze!==H&&(b=1,H=ze),b*=.985,b>.05&&(rt+=b*.012*Math.sin(fe*1.7),Ie+=b*.015,A+=b*.008*Math.cos(fe*1.3)),Ye&&(Ie+=.008*(N?3:1),rt+=Math.sin(fe*.7)*.003)),Me=0,nt=0,D=0,ze==="speaking"||ze==="listening"||ze==="searching"||Ye)if(Oe){Oe.getByteFrequencyData(qe);let Ze=0,G=0,Pe=0;for(let Xe=0;Xe<8;Xe++)Ze+=qe[Xe];for(let Xe=8;Xe<24;Xe++)G+=qe[Xe];for(let Xe=24;Xe<48;Xe++)Pe+=qe[Xe];Me=Ze/2040,nt=G/4080,D=Pe/6120}else Me=ge*.8,nt=ge*.4,D=ge*.2;else ge=0;const Ue=Math.max(0,Me-ne-.04)*5;Ee=Math.max(Ee*.82,Ue),ne=Me,Ye?fe>=_r&&(Ee=Math.max(Ee,z?.9:N?.6:te?.75:.4),z&&F<.05&&(Ee=1),_r=fe+(z?.5:N?.7:te?.9:1.5)+Math.random()*.3):ze==="speaking"?(ye-=B,ye<=0&&(Ee=Math.max(Ee,.28),ye=1.3+Math.random()*.5)):ye=1.5;let Ae=Math.sin(fe*.12)*8;ze==="thinking"?Ae=Math.sin(fe*.3)*15+Math.sin(fe*.9)*6:ze==="speaking"?Ae=Math.sin(fe*.18)*7-Me*8:Ye&&(Ae=Math.sin(fe*.4)*12),Q+=(Ae-J)*.008,Q*=.94,J+=Q,d.rotation.x=rt,d.rotation.y=Ie,d.rotation.z=A,d.position.z=J,m.rotation.x=rt,m.rotation.y=Ie,m.rotation.z=A,m.position.z=J;const ve=a.getAttribute("position"),Le=ve.array,We=ze==="speaking"&&!Ye;for(let Ze=0;Ze<t;Ze++){const G=Ze*3;let Pe=Le[G],Xe=Le[G+1],je=Le[G+2];const yt=c[Ze];if((Math.sqrt(Pe*Pe+Xe*Xe+je*je)||.01)>120||isNaN(Pe)||isNaN(Xe)||isNaN(je)){const ke=Math.random()*Math.PI*2,Nn=Math.acos(2*Math.random()-1),En=Math.pow(Math.random(),.5)*be;Pe=Le[G]=En*Math.sin(Nn)*Math.cos(ke),Xe=Le[G+1]=En*Math.sin(Nn)*Math.sin(ke),je=Le[G+2]=En*Math.cos(Nn),l[G]=0,l[G+1]=0,l[G+2]=0}if(He){const ke=Re[G],Nn=Re[G+1],En=Re[G+2],us=ke-Pe,Qe=Nn-Xe,wt=En-je;if(l[G]+=us*.08,l[G+1]+=Qe*.08,l[G+2]+=wt*.08,We&&Me>.05){const xi=Me*.15;l[G]+=(Math.random()-.5)*xi,l[G+1]+=(Math.random()-.5)*xi,l[G+2]+=(Math.random()-.5)*xi}l[G]*=.82,l[G+1]*=.82,l[G+2]*=.82}else{l[G]+=Math.sin(fe*.05+yt)*.001*Te,l[G+1]+=Math.cos(fe*.06+yt*1.3)*.001*Te,l[G+2]+=Math.sin(fe*.055+yt*.7)*.001*Te,l[G]+=Math.sin(fe*.02+yt*2.1+Xe*.1)*8e-4*Te,l[G+1]+=Math.cos(fe*.025+yt*1.7+je*.1)*8e-4*Te,l[G+2]+=Math.sin(fe*.022+yt*.9+Pe*.1)*8e-4*Te;const ke=Math.sqrt(Pe*Pe+Xe*Xe+je*je)||.01,Nn=We||Ye?be*(1+Math.sin(fe*3.5+yt*.2)*.15*oe):be,En=ue||ze==="searching"?Math.max(0,ke-Nn)*.15+.04:Math.max(0,ke-Nn)*.024+3e-4;if(l[G]-=Pe/ke*En,l[G+1]-=Xe/ke*En,l[G+2]-=je/ke*En,Me>.05){const Qe=We||Ye?Me*.012:Me*.015;l[G]+=Pe/ke*Qe,l[G+1]+=Xe/ke*Qe,l[G+2]+=je/ke*Qe}if(nt>.1){const Qe=Math.sin(fe*8+yt),wt=We||Ye?nt*.015:nt*.01;l[G]+=Pe/ke*wt*Qe,l[G+1]+=Xe/ke*wt*Qe}if(We){if(q>.01){const Qe=Math.sin(ke*.8-fe*12)*q*.0035;l[G]+=Pe/ke*Qe,l[G+1]+=Xe/ke*Qe,l[G+2]+=je/ke*Qe}if(Ee>.005&&(l[G]+=Pe/ke*Ee*.035,l[G+1]+=Xe/ke*Ee*.018,l[G+2]+=je/ke*Ee*.035),oe>.005){const Qe=Math.sin(fe*7.5+yt*.4)*oe*.0012;l[G]+=Pe/ke*Qe,l[G+1]+=Xe/ke*Qe,l[G+2]+=je/ke*Qe}if(D>.08){const Qe=(Math.random()-.5)*D*.025;l[G]+=Qe,l[G+1]+=Qe*.5,l[G+2]+=Qe}}if(ze==="searching"){l[G+1]-=Xe*.02;const Qe=Math.sqrt(Pe*Pe+je*je)||.01;l[G]+=-je/Qe*.025*Te,l[G+2]+=Pe/Qe*.025*Te;const wt=Math.sqrt(Pe*Pe+je*je)||.01,xi=Math.sin(wt*.5-fe*10)*.005;l[G]+=Pe/wt*xi,l[G+2]+=je/wt*xi}if(Ye){if(q>.01){const Qe=Math.sqrt(Pe*Pe+je*je)||.01;if(l[G]+=-je/Qe*q*.004,l[G+2]+=Pe/Qe*q*.004,N){const wt=Math.sqrt(Pe*Pe+Xe*Xe)||.01;l[G]+=-Xe/wt*q*.0015,l[G+1]+=Pe/wt*q*.0015}l[G+1]+=Math.sin(yt*2.3+fe)*q*.001}if(Ee>.005&&(l[G]+=Pe/ke*Ee*.18,l[G+1]+=Xe/ke*Ee*.18,l[G+2]+=je/ke*Ee*.18),oe>.005){const Qe=Math.sin(fe*9+yt*.5)*oe*.0035;l[G]+=Pe/ke*Qe,l[G+1]+=Xe/ke*Qe,l[G+2]+=je/ke*Qe}if(te){const wt=Math.sin(ke*5-fe*12+yt)*.003;l[G]+=Pe/ke*wt,l[G+1]+=Xe/ke*wt,l[G+2]+=je/ke*wt}if(z){const Qe=(Math.random()-.5)*.04;l[G]+=Qe,l[G+1]+=Qe*.7,l[G+2]+=Qe}}const us=Ye?.988:We?.975:.992;l[G]*=us,l[G+1]*=us,l[G+2]*=us}Le[G]+=l[G],Le[G+1]+=l[G+1],Le[G+2]+=l[G+2]}if(ve.needsUpdate=!0,ht>.01){const Ze=v.getAttribute("position"),G=Ze.array;let Pe=0;const Xe=He?2.5:(dn-1)*(1+Me*(We||Ye?.6:.4)),je=Xe*Xe,yt=Math.max(1,Math.floor(t/600));for(let Bt=0;Bt<t&&Pe<f;Bt+=yt){const ke=Bt*3,Nn=Le[ke],En=Le[ke+1],us=Le[ke+2];for(let Qe=Bt+yt;Qe<t&&Pe<f;Qe+=yt){const wt=Qe*3,xi=Le[wt]-Nn,Uf=Le[wt+1]-En,Of=Le[wt+2]-us;if(xi*xi+Uf*Uf+Of*Of<je){const xr=Pe*6;G[xr]=Nn,G[xr+1]=En,G[xr+2]=us,G[xr+3]=Le[wt],G[xr+4]=Le[wt+1],G[xr+5]=Le[wt+2],Pe++}}}v.setDrawRange(0,Pe*2),Ze.needsUpdate=!0,g.opacity=ht*.12+Ee*.15,Fe=[];for(let Bt=0;Bt<Math.min(Pe,500);Bt++){const ke=Bt*6;Fe.push({x1:G[ke],y1:G[ke+1],z1:G[ke+2],x2:G[ke+3],y2:G[ke+4],z2:G[ke+5]})}}else v.setDrawRange(0,0),Fe=[];const mt=Ye?25:We?10:3,Wt=Ye?.06:We?.18:1,ot=Ye?.014+Math.random()*.012:We?.009+Math.random()*.009:.003+Math.random()*.003;if(Fe.length>0&&ie>.005&&V.length<mt&&fe-Se>Wt){const Ze=Fe[Math.floor(Math.random()*Fe.length)];V.push({sx:Ze.x1,sy:Ze.y1,sz:Ze.z1,ex:Ze.x2,ey:Ze.y2,ez:Ze.z2,t:0,speed:ot}),Se=fe}const Ce=x.getAttribute("position"),pn=Ce.array;let it=0;for(let Ze=V.length-1;Ze>=0;Ze--){const G=V[Ze];if(G.t+=G.speed,G.t>=1){V.splice(Ze,1);continue}const Pe=it*3;pn[Pe]=G.sx+(G.ex-G.sx)*G.t,pn[Pe+1]=G.sy+(G.ey-G.sy)*G.t,pn[Pe+2]=G.sz+(G.ez-G.sz)*G.t,it++}if(x.setDrawRange(0,it),Ce.needsUpdate=!0,R.rotation.x=rt,R.rotation.y=Ie,R.rotation.z=A,R.position.z=J,_.size=Ye?1.4+Ee*1.2:We?1+Ee*.8:.8,_.opacity=Ye?1:We?1+Ee*.5:1,Ye){const Ze=(fe-ds)*.2%1;de.setHSL(Ze,1,.6),Ee>.4&&de.lerp(X,Math.min(1,(Ee-.4)*2)),u.opacity=Math.min(1.4,Ve+Ee*.3),u.size=Ke+Ee*.5,u.color.lerp(de,.12),g.color.lerp(de,.12),g.opacity=ht*.18+Ee*.25,_.color.lerp(de,.15)}else if(We){u.opacity=Math.min(1.2,Ve+Me*.18+Ee*.25),u.size=Ke+Me*.12+Ee*.2;const Ze=Me*.7+nt*.2+Ee*.5,G=.5+.5*Math.sin(fe*12+Me*8);K.lerpColors(un,bn,Math.min(1,Ze*G)),u.color.lerp(K,.14),g.color.lerp(K,.14),_.color.set(16777215)}else u.opacity=Ve+Me*.08,u.size=Ke+Me*.05,ze==="searching"?(u.color.lerp(S,.15),g.color.lerp(S,.15),g.opacity=ht*.28):ze==="thinking"?(u.color.lerp(xn,.015),g.color.lerp(xn,.015)):(u.color.lerp(It,.015),g.color.lerp(It,.015)),_.color.set(16777215);if(He&&(g.opacity=.04,u.opacity=.55),Ye){const Ze=F;r.position.x=Math.sin(Ze*.5)*12,r.position.y=Math.cos(Ze*.35)*8,r.position.z=80+Math.sin(Ze*.6)*15}else r.position.x=Math.sin(fe*.02)*5,r.position.y=Math.cos(fe*.03)*3,r.position.z=80;r.lookAt(0,0,J*.2);const Zt=at==="anneaux",ei=!Zt||He,Qt=Zt&&!He;if(d.visible=ei,m.visible=ei,R.visible=ei,I.visible=Qt,Zt){const Ze=.45+Me*7.5;j+=(Ze-j)*.22,W+=B*j,T.iTime.value=W,T.iResolution.value.set(window.innerWidth*window.devicePixelRatio,window.innerHeight*window.devicePixelRatio,window.innerWidth/window.innerHeight),T.audioIntensity.value=Me;const G=k;T.hover.value+=(G-T.hover.value)*.1,T.hover.value>.5?O+=B*.3:ze==="searching"?O+=B*1.5:O+=(0-O)*.08,T.rot.value=O}i.render(s,r)}function Za(){r.aspect=window.innerWidth/window.innerHeight,r.updateProjectionMatrix(),i.setSize(window.innerWidth,window.innerHeight)}return window.addEventListener("resize",Za),Us(),{setState(fe){ze=fe},setVolume(fe){ge=fe,fe>.4&&(Ee=Math.max(Ee,fe*.5))},setAnalyser(fe){Oe=fe,fe&&(qe=new Uint8Array(fe.frequencyBinCount))},triggerDemo(){Ye=!0,ds=le.getElapsedTime(),_r=ds,Ee=1,b=1},setQuality(fe){fe==="high"?(i.setPixelRatio(window.devicePixelRatio),u.opacity=.6,g.opacity=.15):(i.setPixelRatio(1),u.opacity=.3,g.opacity=.05)},destroy(){e=!0,window.removeEventListener("resize",Za),n.removeEventListener("mousemove",$),n.removeEventListener("mouseleave",Z),i.dispose()},setNemotronActive(fe){Y=fe},showWord(fe,ct){const It=ol(fe);It&&(Re=It,He=!0,et=le.getElapsedTime()+ct/1e3,Ee=Math.max(Ee,.4))},setTheme(fe){Kt[fe]&&(at=fe)},setDeformation(fe,ct,It){I&&(I.scale.set(fe,ct,1),I.rotation.z=It)}}}let Kr=null;async function pM(){if(Kr)return!0;try{return Kr=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:1},audio:!1}),Kr.getVideoTracks()[0].addEventListener("ended",()=>{Kr=null,console.warn("[VISION] Partage d'écran arrêté par l'utilisateur")}),console.log("[VISION] Capture d'écran activée"),!0}catch(n){return console.error("[VISION] Refusé:",n),!1}}async function mM(){return Kr?new Promise(n=>{const e=document.createElement("video");e.muted=!0,e.playsInline=!0,e.srcObject=Kr,e.onloadedmetadata=async()=>{try{await e.play();const t=1280,i=e.videoWidth>t?t/e.videoWidth:1,s=Math.round(e.videoWidth*i),r=Math.round(e.videoHeight*i),a=document.createElement("canvas");a.width=s,a.height=r;const o=a.getContext("2d");o?(o.drawImage(e,0,0,s,r),n(a.toDataURL("image/jpeg",.8).split(",")[1])):n(null)}catch(t){console.error("Erreur lecture video:",t),n(null)}finally{e.pause(),e.srcObject=null}},setTimeout(()=>{n(null)},5e3)}):(console.warn("[VISION] Pas de stream — clique sur 'Activer la vision'"),null)}function gM(){let n=document.getElementById("vision-button");const e=!!n;n||(n=document.createElement("button"),n.id="vision-button",n.textContent="👁️ ACTIVER LA VISION",document.body.appendChild(n)),n.onclick=async()=>{const t=await pM();e?n.innerHTML=t?'<span class="btn-icon">👁️</span> VISION ACTIVE':'<span class="btn-icon">❌</span> VISION REFUSÉE':n.textContent=t?"👁️ VISION ACTIVE":"❌ VISION REFUSÉE",t?(n.classList.add("active"),n.classList.remove("error")):(n.classList.add("error"),n.classList.remove("active"))}}class vM{constructor(e){Qa(this,"apiKey","");Qa(this,"cache",new Map);Qa(this,"CACHE_TTL_MS",900*1e3);Qa(this,"debounceTimer",null);e&&(this.apiKey=e.trim())}setApiKey(e){this.apiKey=(e||"").trim()}getApiKey(){return this.apiKey}getBoundingBox(e,t,i=2e4){let s=15,r=30;i<5e4?(s=4,r=45):i<2e5?(s=10,r=35):i<8e5&&(s=25,r=30);const a=Math.min(85,e+s),o=Math.max(-85,e-s),l=Math.min(180,t+s),c=Math.max(-180,t-s);return{north:a,south:o,east:l,west:c,limit:r}}async fetchWebcamsDebounced(e,t,i){this.debounceTimer&&clearTimeout(this.debounceTimer),this.debounceTimer=window.setTimeout(async()=>{try{const s=await this.fetchWebcams(e);t(s)}catch(s){i&&i(s)}},400)}async fetchWebcams(e){if(!this.apiKey)return[];const t=`${e.north.toFixed(1)}_${e.south.toFixed(1)}_${e.east.toFixed(1)}_${e.west.toFixed(1)}_${e.limit}`,i=this.cache.get(t);if(i&&Date.now()-i.timestamp<this.CACHE_TTL_MS)return i.webcams;const s=`https://api.windy.com/webcams/api/v3/webcams?bbox=${e.north},${e.east},${e.south},${e.west}&limit=${e.limit}&include=images,location,player,urls`;try{const r=await fetch(s,{headers:{"x-windy-api-key":this.apiKey,Accept:"application/json"}});if(r.status===429)return console.warn("[WINDY] Quota API dépassé."),[];if(!r.ok)return console.warn(`[WINDY] Erreur API: ${r.status}`),[];const l=((await r.json()).webcams||[]).map(c=>{var u,d,f,p,v,g,m,h,x,E,_,R,C,T,L,M,y,I,k,O,W;return{id:String(c.webcamId||c.id),title:c.title||"Webcam Live",lat:((u=c.location)==null?void 0:u.latitude)||0,lon:((d=c.location)==null?void 0:d.longitude)||0,city:((f=c.location)==null?void 0:f.city)||"",country:((p=c.location)==null?void 0:p.country)||"",thumbnail:((g=(v=c.images)==null?void 0:v.current)==null?void 0:g.preview)||((h=(m=c.images)==null?void 0:m.current)==null?void 0:h.thumbnail)||((E=(x=c.images)==null?void 0:x.current)==null?void 0:E.icon)||"",currentImage:((R=(_=c.images)==null?void 0:_.current)==null?void 0:R.preview)||((T=(C=c.images)==null?void 0:C.current)==null?void 0:T.thumbnail)||((M=(L=c.images)==null?void 0:L.current)==null?void 0:M.icon)||"",lastUpdate:((I=(y=c.images)==null?void 0:y.current)==null?void 0:I.updateTime)||new Date().toISOString(),status:c.status||"active",playerUrl:((k=c.player)==null?void 0:k.day)||((O=c.player)==null?void 0:O.live)||"",detailUrl:((W=c.urls)==null?void 0:W.detail)||""}});return this.cache.set(t,{timestamp:Date.now(),webcams:l}),l}catch(r){return console.error("[WINDY] Erreur fetch webcams:",r),[]}}}const fr=new vM,yM="https://www.arcgis.com/home/webscene/viewer.html?webscene=6682f70b89c4483f88e8df839a011c1e&ui=min";let Lh="",ti=47.9742,ni=2.7708,Ri=2e4,Yn=!1,fi=null,t0="video",pa=null,Yr=600;function qo(){yr()}function _o(n,e,t=25e3,i=0,s=0){return`${yM}&viewpoint=cam:${e},${n},${t};${s};${i}`}function yr(){const n=document.getElementById("globe-webcams-toggle");if(!n)return;const e=fr.getApiKey().trim();e&&e!==""?(n.style.borderColor="#00ff88",n.style.color="#00ff88",n.style.background=Yn?"rgba(0, 255, 136, 0.4)":"rgba(0, 255, 136, 0.15)",n.style.boxShadow=Yn?"0 0 25px rgba(0, 255, 136, 0.8)":"0 0 12px rgba(0, 255, 136, 0.35)",n.innerHTML=Yn?"<span>📹</span> ● WEBCAMS LIVE (ACTIF)":"<span>📹</span> AFFICHER WEBCAMS LIVE"):(n.style.borderColor="#ff4444",n.style.color="#ff4444",n.style.background="rgba(255, 68, 68, 0.2)",n.style.boxShadow="0 0 15px rgba(255, 68, 68, 0.5)",n.innerHTML="<span>⚠</span> CLÉ WEBCAMS REQUISE")}function _M(n){if(n&&(n.preventDefault(),n.stopPropagation()),!fr.getApiKey().trim()){const i=document.getElementById("webcam-missing-key-modal");i&&(i.style.display="flex");return}Yn=!Yn,yr();const t=document.getElementById("globe-webcams-bar");t&&(Yn?(t.style.display="flex",Zr(!0)):t.style.display="none")}function xM(n){n&&n.stopPropagation();const e=document.getElementById("webcam-missing-key-modal");e&&(e.style.display="none")}function Ul(){const n=document.getElementById("globe-overlay"),e=document.getElementById("orb-canvas");if(!n)return;n.style.display="flex",e&&e.classList.add("minimized"),document.querySelectorAll(".globe-bracket").forEach(i=>i.style.opacity="0"),setTimeout(()=>{n.style.transition="opacity 0.6s ease",n.style.opacity="1"},20),yr()}function bM(){const n=document.getElementById("globe-overlay"),e=document.getElementById("orb-canvas"),t=document.getElementById("globe-iframe"),i=document.getElementById("globe-webcams-bar"),s=document.getElementById("webcam-missing-key-modal");if(!n)return;n.style.transition="opacity 0.4s ease",n.style.opacity="0",e&&e.classList.remove("minimized"),document.querySelectorAll(".globe-bracket").forEach(a=>a.style.opacity="0.6"),r0(),s&&(s.style.display="none"),i&&(i.style.display="none"),Yn=!1,yr(),setTimeout(()=>{n.style.display="none",t&&(t.src="about:blank"),Lh=""},450)}function xo(n){const e=document.getElementById("globe-iframe");e&&Lh!==n&&(Lh=n,e.src=n)}window.onWindyWebcamsResult=n=>{if(!n||!Array.isArray(n)){Rh([]);return}const e=n.map(t=>{var i,s,r,a,o,l,c,u,d,f,p,v,g,m,h,x,E,_,R,C,T;return{id:String(t.webcamId||t.id),title:t.title||"Webcam Live",lat:((i=t.location)==null?void 0:i.latitude)||0,lon:((s=t.location)==null?void 0:s.longitude)||0,city:((r=t.location)==null?void 0:r.city)||"",country:((a=t.location)==null?void 0:a.country)||"",thumbnail:((l=(o=t.images)==null?void 0:o.current)==null?void 0:l.preview)||((u=(c=t.images)==null?void 0:c.current)==null?void 0:u.thumbnail)||((f=(d=t.images)==null?void 0:d.current)==null?void 0:f.icon)||"",currentImage:((v=(p=t.images)==null?void 0:p.current)==null?void 0:v.preview)||((m=(g=t.images)==null?void 0:g.current)==null?void 0:m.thumbnail)||((x=(h=t.images)==null?void 0:h.current)==null?void 0:x.icon)||"",lastUpdate:((_=(E=t.images)==null?void 0:E.current)==null?void 0:_.updateTime)||new Date().toISOString(),status:t.status||"active",playerUrl:((R=t.player)==null?void 0:R.day)||((C=t.player)==null?void 0:C.live)||"",detailUrl:((T=t.urls)==null?void 0:T.detail)||""}});Rh(e)};function n0(n){if(!n||!n.trim())return;const e=document.getElementById("globe-webcams-bar");e&&(e.innerHTML=`
      <div style="font-size:12px;color:#00ff88;padding:12px 18px;display:flex;align-items:center;gap:10px;letter-spacing:2px;font-family:'Courier New',monospace;">
        <span style="display:inline-block;animation:spin 1s linear infinite;">🛰</span> RECHERCHE DE "${n.toUpperCase()}" & ACQUISITION DES FLUX EN DIRECT...
      </div>
    `);const t=window.ws;t&&t.readyState===WebSocket.OPEN&&t.send(JSON.stringify({type:"get_windy_webcams",city_query:n.trim()}))}function EM(n,e,t){ti=n,ni=e,Ri=25e3;const i=_o(n,e,Ri,0,0);xo(i);const s=document.getElementById("globe-target-label"),r=document.getElementById("globe-coords");s&&(s.textContent=`📍 ${t.toUpperCase()}`),r&&(r.textContent=`LAT ${n.toFixed(4)}°  LON ${e.toFixed(4)}°`),Zr(!0)}async function Zr(n=!1){const e=document.getElementById("globe-webcams-bar");if(!e)return;e.innerHTML=`
    <div style="font-size:12px;color:#00ff88;padding:12px 18px;display:flex;align-items:center;gap:10px;letter-spacing:2px;font-family:'Courier New',monospace;">
      <span style="display:inline-block;animation:spin 1s linear infinite;">🛰</span> ACQUISITION DES FLUX WEBCAMS SATELLITE EN DIRECT...
    </div>
  `;const t=fr.getBoundingBox(ti,ni,Ri),i=window.ws;if(i&&i.readyState===WebSocket.OPEN)i.send(JSON.stringify({type:"get_windy_webcams",bbox:t}));else try{const s=await fr.fetchWebcams(t);Rh(s)}catch{e.innerHTML='<div style="font-size:11px;color:#ff5555;padding:10px 14px;">Erreur de connexion aux serveurs Windy</div>'}}function Rh(n){const e=document.getElementById("globe-webcams-bar");if(!e)return;e.innerHTML="";const t=document.createElement("div");t.style.cssText=`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    width: 100%;
    margin-bottom: 8px;
    padding-bottom: 6px;
    border-bottom: 1px solid rgba(0, 255, 136, 0.25);
    font-family: 'Courier New', monospace;
  `,t.innerHTML=`
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
      <div style="position:relative;display:flex;align-items:center;">
        <input id="webcam-search-input" type="text" placeholder="🔍 Rechercher ville (Madrid, Tokyo, Paris...)" 
          style="background:#020712;border:1px solid #00ff88;color:#00ff88;padding:4px 8px;font-size:11px;border-radius:2px;font-family:'Courier New',monospace;width:240px;outline:none;" />
        <button id="webcam-search-btn" style="background:rgba(0,255,136,0.25);border:1px solid #00ff88;color:#00ff88;padding:4px 8px;font-size:11px;margin-left:4px;cursor:pointer;border-radius:2px;">GO</button>
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;font-size:10px;">
        <span onclick="window.selectWebcamPreset(47.9742, 2.7708, 'Amilly (Ma Position)')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">📍 Position</span>
        <span onclick="window.selectWebcamPreset(48.8566, 2.3522, 'Paris')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">🗼 Paris</span>
        <span onclick="window.selectWebcamPreset(45.9237, 6.8694, 'Chamonix / Mont-Blanc')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">🏔 Alpes</span>
        <span onclick="window.selectWebcamPreset(43.7102, 7.2620, 'Nice / Côte d\\'Azur')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">🏖 Côte d'Azur</span>
        <span onclick="window.selectWebcamPreset(40.4168, -3.7038, 'Madrid')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">🇪🇸 Madrid</span>
        <span onclick="window.selectWebcamPreset(40.7128, -74.0060, 'New York')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">🗽 New York</span>
        <span onclick="window.selectWebcamPreset(35.6762, 139.6503, 'Tokyo')" style="cursor:pointer;background:rgba(0,255,136,0.15);border:1px solid rgba(0,255,136,0.4);color:#00ff88;padding:3px 6px;border-radius:2px;">⛩ Tokyo</span>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:10px;">
      <span style="font-size:10px;color:#00ff88;">📹 ${n.length} FLUX DÉTECTÉS</span>
      <span style="cursor:pointer;color:#ff5555;padding:2px 6px;border:1px solid rgba(255,85,85,0.4);border-radius:2px;font-size:10px;" onclick="window.toggleWindyWebcams()">✕ FERMER</span>
    </div>
  `,e.appendChild(t);const i=t.querySelector("#webcam-search-input"),s=t.querySelector("#webcam-search-btn");if(i&&s){const a=()=>{const o=i.value.trim();o&&n0(o)};s.onclick=a,i.onkeydown=o=>{o.key==="Enter"&&a()}}if(n.length===0){const a=document.createElement("div");a.style.cssText="font-size:11px;color:rgba(0,255,136,0.8);padding:10px 16px;font-family:'Courier New',monospace;",a.textContent="Aucune webcam publique détectée dans cette zone. Utilisez la barre de recherche ou les presets pour voyager !",e.appendChild(a);return}const r=document.createElement("div");r.style.cssText=`
    display: flex;
    gap: 12px;
    width: 100%;
    overflow-x: auto;
    padding-bottom: 6px;
  `,n.forEach(a=>{const o=document.createElement("div");o.style.cssText=`
      flex: 0 0 185px;
      background: rgba(3, 14, 28, 0.95);
      border: 1px solid rgba(0, 255, 136, 0.45);
      border-radius: 4px;
      cursor: pointer;
      overflow: hidden;
      transition: all 0.25s ease;
      box-shadow: 0 0 10px rgba(0,0,0,0.7);
    `,o.onmouseenter=()=>{o.style.borderColor="#00ff88",o.style.boxShadow="0 0 18px rgba(0, 255, 136, 0.65)",o.style.transform="translateY(-3px)"},o.onmouseleave=()=>{o.style.borderColor="rgba(0, 255, 136, 0.45)",o.style.boxShadow="0 0 10px rgba(0,0,0,0.7)",o.style.transform="translateY(0)"},o.onclick=()=>i0(a),o.innerHTML=`
      <div style="width:100%;height:105px;background:#000;overflow:hidden;position:relative;">
        <img src="${a.thumbnail}" alt="${a.title}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'" />
        <span style="position:absolute;bottom:4px;right:4px;background:rgba(0,0,0,0.8);color:#00ff88;font-size:9px;padding:2px 6px;border-radius:2px;font-weight:bold;letter-spacing:1px;">🎬 LIVE</span>
      </div>
      <div style="padding:6px 8px;font-family:'Courier New',monospace;">
        <div style="font-size:11px;font-weight:bold;color:#00ff88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${a.title}</div>
        <div style="font-size:9px;color:rgba(255,255,255,0.75);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📍 ${a.city||a.country||"Position GPS"}</div>
      </div>
    `,r.appendChild(o)}),e.appendChild(r)}function i0(n){const e=document.getElementById("webcam-modal"),t=document.getElementById("webcam-modal-title"),i=document.getElementById("webcam-modal-loc"),s=document.getElementById("webcam-modal-windy-link");e&&(fi=n,t&&(t.textContent=n.title.toUpperCase()),i&&(i.textContent=`${(n.city||n.country||"ZONE OBSERVÉE").toUpperCase()} • LAT ${n.lat.toFixed(4)}°  LON ${n.lon.toFixed(4)}°`),s&&(n.detailUrl?(s.href=n.detailUrl,s.style.display="inline-block"):s.style.display="none"),e.style.display="flex",s0(n.playerUrl?"video":"image"),SM())}function s0(n){t0=n;const e=document.getElementById("webcam-modal-player"),t=document.getElementById("webcam-modal-img"),i=document.getElementById("webcam-modal-loader"),s=document.getElementById("webcam-modal-mode-video"),r=document.getElementById("webcam-modal-mode-img");fi&&(s&&r&&(n==="video"?(s.style.background="rgba(0,255,136,0.3)",s.style.borderColor="#00ff88",s.style.color="#00ff88",r.style.background="none",r.style.borderColor="rgba(0,255,136,0.4)",r.style.color="rgba(0,255,136,0.7)"):(r.style.background="rgba(0,255,136,0.3)",r.style.borderColor="#00ff88",r.style.color="#00ff88",s.style.background="none",s.style.borderColor="rgba(0,255,136,0.4)",s.style.color="rgba(0,255,136,0.7)")),n==="video"&&fi.playerUrl?(t&&(t.style.display="none"),i&&(i.style.display="none"),e&&(e.src=fi.playerUrl,e.style.display="block")):(e&&(e.src="about:blank",e.style.display="none"),t&&(t.style.display="none",i&&(i.style.display="block",i.textContent="ACQUISITION DU CLICHÉ HD..."),t.onload=()=>{i&&(i.style.display="none"),t.style.display="block"},t.onerror=()=>{i&&(i.innerHTML="⚠ FLUX MOMENTANÉMENT INDISPONIBLE")},t.src=fi.currentImage)))}function r0(){const n=document.getElementById("webcam-modal"),e=document.getElementById("webcam-modal-player");e&&(e.src="about:blank"),n&&(n.style.display="none"),fi=null,pa&&(clearInterval(pa),pa=null)}function SM(){Yr=600,pa&&clearInterval(pa),pa=window.setInterval(()=>{if(Yr--,Yr<=0)a0();else{const n=Math.floor(Yr/60).toString().padStart(2,"0"),e=(Yr%60).toString().padStart(2,"0"),t=document.getElementById("webcam-modal-timer");t&&(t.textContent=`${n}:${e}`)}},1e3)}function a0(){if(fi)if(Yr=600,t0==="video"){const n=document.getElementById("webcam-modal-player");n&&fi.playerUrl&&(n.src=fi.playerUrl)}else{const n=document.getElementById("webcam-modal-img");if(n){const e=fi.currentImage.split("?")[0];n.src=`${e}?t=${Date.now()}`}}}window.toggleWindyWebcams=_M;window.closeWebcamModal=r0;window.refreshActiveWebcam=a0;window.closeMissingKeyModal=xM;window.openWebcamModal=i0;window.setWebcamViewMode=s0;window.searchWebcamsCity=n0;window.selectWebcamPreset=EM;window.initJarvisGlobe=qo;window.jarvisGlobe=function(n){qo(),n.windy_api_key&&(fr.setApiKey(n.windy_api_key),yr());const e=document.getElementById("globe-target-label"),t=document.getElementById("globe-coords");switch(n.globe_action||""){case"show_earth":Ul();const s=_o(47.9742,2.7708,15e6,0);xo(s),e&&(e.textContent="GLOBE TERRESTRE 3D"),t&&(t.textContent="VUE SPATIALE GLOBALE"),Yn&&Zr();break;case"my_location":if(Ul(),n.lat!==void 0&&n.lon!==void 0){ti=Number(n.lat),ni=Number(n.lon),Ri=18e3;const o=_o(ti,ni,Ri,0,0);xo(o);const l=(n.target||"VOTRE POSITION").toUpperCase();e&&(e.textContent=`📍 ${l}`),t&&(t.textContent=`LAT ${ti.toFixed(4)}°  LON ${ni.toFixed(4)}°`),Yn&&Zr(!0)}break;case"fly_to":Ul(),ti=Number(n.lat||0),ni=Number(n.lon||0),Ri=Number(n.altitude||3e4);const r=_o(ti,ni,Ri,0,0);xo(r);const a=(n.target||"ZONE CIBLE").toUpperCase();e&&(e.textContent=`⊕ ${a}`),t&&(t.textContent=`LAT ${ti.toFixed(4)}°  LON ${ni.toFixed(4)}°`),Yn&&Zr(!0);break;case"route":if(Ul(),n.from_lat!==void 0&&n.to_lat!==void 0){ti=(Number(n.from_lat)+Number(n.to_lat))/2,ni=(Number(n.from_lon)+Number(n.to_lon))/2,Ri=35e4;const o=_o(ti,ni,Ri,0,0);xo(o)}e&&(e.textContent=`ROUTE : ${(n.from_name||"?").toUpperCase()} → ${(n.to_name||"?").toUpperCase()}`),t&&(t.textContent="ITINÉRAIRE GLOBAL"),Yn&&Zr();break;case"hide":bM();break}};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",qo):qo());const o0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ja{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const MM=new Vv(-1,1,1,-1,0,1);class wM extends Mt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}const TM=new wM;class mf{constructor(e){this._mesh=new kt(TM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,MM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class l0 extends Ja{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xo.clone(e.uniforms),this.material=new jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new mf(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class $p extends Ja{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class AM extends Ja{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class CM{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new De);this._width=i.width,this._height=i.height,t=new Qn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ji}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new l0(o0),this.copyPass.material.blending=Yi,this.clock=new e0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}$p!==void 0&&(a instanceof $p?i=!0:a instanceof AM&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class IM extends Ja{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ae}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const LM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ae(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Da extends Ja{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new ae(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Qn(r,a,{type:ji}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Qn(r,a,{type:ji});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new Qn(r,a,{type:ji});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}const o=LM;this.highPassUniforms=Xo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new De(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=o0;this.copyUniforms=Xo.clone(u.uniforms),this.blendMaterial=new jt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Ot,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ae,this.oldClearAlpha=1,this.basic=new di,this.fsQuad=new mf(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new De(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Da.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Da.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new jt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Da.BlurDirectionX=new De(1,0);Da.BlurDirectionY=new De(0,1);const RM={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class PM extends Ja{constructor(){super();const e=RM;this.uniforms=Xo.clone(e.uniforms),this.material=new cM({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new mf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fv?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pv?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mv?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===gv?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vv?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yv&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function NM(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count;let a=0;const o=Object.keys(n.attributes),l={},c={},u=[],d=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let x=0,E=o.length;x<E;x++){const _=o[x],R=n.attributes[_];l[_]=new R.constructor(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);const C=n.morphAttributes[_];C&&(c[_]||(c[_]=[]),C.forEach((T,L)=>{const M=new T.array.constructor(T.count*T.itemSize);c[_][L]=new T.constructor(M,T.itemSize,T.normalized)}))}const p=e*.5,v=Math.log10(1/e),g=Math.pow(10,v),m=p*g;for(let x=0;x<r;x++){const E=i?i.getX(x):x;let _="";for(let R=0,C=o.length;R<C;R++){const T=o[R],L=n.getAttribute(T),M=L.itemSize;for(let y=0;y<M;y++)_+=`${~~(L[d[y]](E)*g+m)},`}if(_ in t)u.push(t[_]);else{for(let R=0,C=o.length;R<C;R++){const T=o[R],L=n.getAttribute(T),M=n.morphAttributes[T],y=L.itemSize,I=l[T],k=c[T];for(let O=0;O<y;O++){const W=d[O],j=f[O];if(I[j](a,L[W](E)),M)for(let $=0,Z=M.length;$<Z;$++)k[$][j](a,M[$][W](E))}}t[_]=a,u.push(a),a++}}const h=n.clone();for(const x in n.attributes){const E=l[x];if(h.setAttribute(x,new E.constructor(E.array.slice(0,a*E.itemSize),E.itemSize,E.normalized)),x in c)for(let _=0;_<c[x].length;_++){const R=c[x][_];h.morphAttributes[x][_]=new R.constructor(R.array.slice(0,a*R.itemSize),R.itemSize,R.normalized)}}return h.setIndex(u),h}const Et={CYAN:58879,CYAN_SOFT:7338239,ORANGE:16747034,ORANGE2:16757844,RED:16723533,WHITE:15400191},qp=(n,e,t)=>n+(e-n)*t,pi=(n,e,t)=>Math.max(e,Math.min(t,n)),DM=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]];let Ol=null;function _c(){if(Ol)return Ol;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(180,240,255,0.85)"),t.addColorStop(.45,"rgba(0,160,255,0.30)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Ol=new lM(n),Ol}class BM{constructor(e,t){if(this.video=e,this.app=t,this.results=null,this.onResults=null,this.ready=!1,typeof Hands>"u")throw new Error("MediaPipe Hands not loaded");this.hands=new Hands({locateFile:i=>`https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/${i}`}),this.hands.setOptions({maxNumHands:2,modelComplexity:0,minDetectionConfidence:.55,minTrackingConfidence:.5}),this.hands.onResults(i=>{this.results=i,this.ready=!0,this.onResults&&this.onResults(i)})}async start(){if(typeof Hands>"u")throw new Error("MediaPipe Hands non chargé.");try{const e={video:{width:{ideal:1280},height:{ideal:720}}};window.JARVIS_CAMERA_DEVICE_ID?e.video.deviceId={exact:window.JARVIS_CAMERA_DEVICE_ID}:e.video.facingMode="user";const t=await navigator.mediaDevices.getUserMedia(e);this.video.srcObject=t,await new Promise(r=>{this.video.onloadedmetadata=()=>{this.video.play(),r()}});let i=0;const s=async()=>{if(!(!this.app._running||this.video.paused||this.video.ended)){if(i++,i%3!==0){requestAnimationFrame(s);return}try{await this.hands.send({image:this.video})}catch{}requestAnimationFrame(s)}};s()}catch(e){let t="Erreur caméra: ";throw e.name==="NotAllowedError"?t="Accès caméra REFUSÉ.":e.name==="NotFoundError"?t="Aucune caméra détectée.":e.name==="NotReadableError"?t="Caméra occupée par une autre appli.":t+=e.message,new Error(t)}}}class zt{constructor(){this.history=[[],[]],this.openFlag=[!1,!1],this.fistFlag=[!1,!1]}static dist(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}static pinchValue(e){return zt.dist(e[4],e[8])}static isPinched(e){return zt.pinchValue(e)<.08}static pinchCenter(e){return{x:(e[4].x+e[8].x)*.5,y:(e[4].y+e[8].y)*.5,z:((e[4].z||0)+(e[8].z||0))*.5}}static isOpenHand(e){const t=e[0],i=[4,8,12,16,20];let s=0;for(const a of i)s+=zt.dist(e[a],t);s/=i.length;const r=e[8].y<e[5].y&&e[12].y<e[9].y&&e[16].y<e[13].y&&e[20].y<e[17].y;return s>.21&&r}static isFist(e){const t=e[0],i=[8,12,16,20];let s=0;for(const a of i)s+=zt.dist(e[a],t);s/=i.length;const r=e[8].y>e[6].y&&e[12].y>e[10].y&&e[16].y>e[14].y&&e[20].y>e[18].y;return s<.12&&r}pushHistory(e,t){if(!t){this.history[e].length=0;return}const i=t[0];for(this.history[e].push({x:i.x,y:i.y,t:performance.now()});this.history[e].length>18;)this.history[e].shift()}detectSwipe(e){const t=this.history[e];if(!t||t.length<8)return null;const i=performance.now(),s=t[0];if(i-s.t>550)return null;const r=t[t.length-1].x-s.x,a=t[t.length-1].y-s.y;return Math.abs(r)>.28&&Math.abs(r)>Math.abs(a)*1.5?(t.length=0,r>0?"left":"right"):null}}class gf{constructor(e,t){this.type=e,this.group=new yo,this.group.position.copy(t);const{geom:i,baseScale:s}=gf._buildGeometry(e);this.baseScale=s,this.geometry=NM(i,.001),this.geometry.computeVertexNormals(),this.basePositions=new Float32Array(this.geometry.attributes.position.array),this.vertexCount=this.basePositions.length/3,this.material=new di({color:Et.CYAN,wireframe:!0,transparent:!0,opacity:.15,depthWrite:!1,blending:Ot}),this.mesh=new kt(this.geometry,this.material),this.mesh.scale.setScalar(s),this.group.add(this.mesh),this.innerMat=new di({color:Et.ORANGE,transparent:!0,opacity:.08,side:an,depthWrite:!1,blending:Ot}),this.inner=new kt(this.geometry,this.innerMat),this.inner.scale.setScalar(s*.95),this.group.add(this.inner);const r=new Ao(.18,1),a=new di({color:Et.WHITE,wireframe:!0,transparent:!0,opacity:.95,blending:Ot});this.core=new kt(r,a),this.group.add(this.core),this.coreGlow=new aM(new Jv({map:_c(),color:Et.CYAN,transparent:!0,blending:Ot,depthWrite:!1})),this.coreGlow.scale.set(1.6,1.6,1.6),this.group.add(this.coreGlow),this.rings=[];const o=[Et.CYAN,Et.ORANGE,Et.RED];for(let l=0;l<3;l++){const c=s*(1.06+l*.18),u=new fa(c,.012+l*.003,8,80),d=new di({color:o[l],transparent:!0,opacity:.55,blending:Ot,depthWrite:!1}),f=new kt(u,d);f.userData.spin=new P(.004+l*.003,.007+l*.002,.003),f.rotation.set(l*.7,l*1.1,l*.4),this.rings.push(f),this.group.add(f)}this.cpGeom=new rd(.035,8,8),this.cpDefaultColor=new ae(Et.WHITE),this.cpGrabbedColor=new ae(Et.ORANGE),this.controlPoints=[];for(let l=0;l<this.vertexCount;l++){const c=new di({color:Et.WHITE,transparent:!0,opacity:.85,blending:Ot,depthWrite:!1}),u=new kt(this.cpGeom,c);u.userData.grabbed=!1,this.controlPoints.push(u),this.group.add(u)}this._buildAura(s),this.grabbed=new Map,this.userScale=1,this.targetUserScale=1,this.compression=1,this.targetCompression=1,this.pulsePhase=Math.random()*Math.PI*2,this.time=0,this.selected=!1,this.rotateAuto=!0,this.autoSpin=new P(.004,.006,.002),this._updateControlPoints()}static _buildGeometry(e){let t,i=1;switch(e){case"sphere":t=new Ao(1,2);break;case"cube":t=new qa(1.4,1.4,1.4,3,3,3);break;case"triangle":t=new sd(1,1,.6,3,2);break;case"pyramid":t=new df(1,1.4,4,2);break;case"tetra":t=new ff(1.15,1);break;case"octa":t=new hf(1.15,2);break;case"torus":t=new fa(1,.32,14,36);break;case"dna":t=new pf(.8,.18,96,10,2,3);break;case"ring":t=new fa(1.15,.05,10,96);break;case"free":t=new uf(1.05,1);break;default:t=new Ao(1,2)}return{geom:t,baseScale:i}}_buildAura(e){const i=new Float32Array(90),s=new Float32Array(90);for(let o=0;o<30;o++){const l=e*(1.25+Math.random()*.85),c=Math.random()*Math.PI*2,u=Math.acos(2*Math.random()-1);i[o*3+0]=l*Math.sin(u)*Math.cos(c),i[o*3+1]=l*Math.sin(u)*Math.sin(c),i[o*3+2]=l*Math.cos(u),s[o*3+0]=(Math.random()-.5)*.005,s[o*3+1]=(Math.random()-.5)*.005,s[o*3+2]=(Math.random()-.5)*.005}const r=new Mt;r.setAttribute("position",new Ft(i,3)),r.userData.speeds=s,r.userData.maxR=e*2.3;const a=new Na({color:Et.CYAN_SOFT,size:.05,map:_c(),transparent:!0,opacity:.95,blending:Ot,depthWrite:!1});this.aura=new $o(r,a),this.group.add(this.aura)}_updateControlPoints(){const e=this.geometry.attributes.position.array;for(let t=0;t<this.vertexCount;t++)this.controlPoints[t].position.set(e[t*3+0]*this.baseScale,e[t*3+1]*this.baseScale,e[t*3+2]*this.baseScale)}grabVertex(e,t){this.grabbed.set(e,t);const i=this.controlPoints[e];i.material.color.copy(this.cpGrabbedColor),i.material.opacity=1,i.scale.setScalar(2),i.userData.grabbed=!0}releaseVertex(e){if(!this.grabbed.has(e))return;this.grabbed.delete(e);const t=this.controlPoints[e];t.material.color.copy(this.cpDefaultColor),t.material.opacity=.85,t.scale.setScalar(1),t.userData.grabbed=!1}releaseAllByHand(e){for(const[t,i]of this.grabbed)i===e&&this.releaseVertex(t)}setVertexLocal(e,t){const i=this.geometry.attributes.position.array;i[e*3+0]=t.x/this.baseScale,i[e*3+1]=t.y/this.baseScale,i[e*3+2]=t.z/this.baseScale,this.geometry.attributes.position.needsUpdate=!0}getWorldVertex(e,t=new P){const i=this.geometry.attributes.position.array;return t.set(i[e*3+0]*this.baseScale,i[e*3+1]*this.baseScale,i[e*3+2]*this.baseScale),this.group.updateMatrixWorld(),t.applyMatrix4(this.group.matrixWorld)}compress(e){this.targetCompression=pi(e,.25,1.6)}explode(){const e=this.geometry.attributes.position.array,t=2.4;for(let i=0;i<this.vertexCount;i++){if(this.grabbed.has(i))continue;const s=e[i*3+0],r=e[i*3+1],a=e[i*3+2],o=Math.hypot(s,r,a)||1e-4;if(o>t)continue;const l=.22/o;e[i*3+0]+=s*l,e[i*3+1]+=r*l,e[i*3+2]+=a*l}this.geometry.attributes.position.needsUpdate=!0}resetDeformation(){const e=this.geometry.attributes.position.array;for(let t=0;t<e.length;t++)e[t]=this.basePositions[t];this.geometry.attributes.position.needsUpdate=!0}update(e){this.time+=e,this.rotateAuto&&this.grabbed.size===0&&(this.group.rotation.x+=this.autoSpin.x,this.group.rotation.y+=this.autoSpin.y,this.group.rotation.z+=this.autoSpin.z);const t=1+Math.sin(this.time*2+this.pulsePhase)*.06;this.core.scale.setScalar(t),this.coreGlow.scale.setScalar(1.4+t*.45),this.coreGlow.material.opacity=.6+Math.sin(this.time*3)*.25,this.userScale=qp(this.userScale,this.targetUserScale,.15),this.compression=qp(this.compression,this.targetCompression,.1),this.group.scale.setScalar(this.userScale*this.compression);for(const o of this.rings)o.rotation.x+=o.userData.spin.x,o.rotation.y+=o.userData.spin.y,o.rotation.z+=o.userData.spin.z;const i=this.aura.geometry.attributes.position.array,s=this.aura.geometry.userData.speeds,r=this.aura.geometry.userData.maxR;for(let o=0;o<i.length;o+=3){i[o+0]+=s[o+0],i[o+1]+=s[o+1],i[o+2]+=s[o+2];const l=Math.hypot(i[o],i[o+1],i[o+2]);if(l>r){s[o+0]=-s[o+0]*.7,s[o+1]=-s[o+1]*.7,s[o+2]=-s[o+2]*.7;const c=r*.95/l;i[o+0]*=c,i[o+1]*=c,i[o+2]*=c}}this.aura.geometry.attributes.position.needsUpdate=!0,this.aura.rotation.y+=.002,this._updateControlPoints();const a=this.selected?.95:.78;this.material.opacity=a+Math.sin(this.time*4)*.06,this.material.color.setHex(this.selected?Et.ORANGE2:Et.CYAN)}dispose(){var e;(e=this.group.parent)==null||e.remove(this.group),this.geometry.dispose(),this.material.dispose(),this.innerMat.dispose(),this.core.geometry.dispose(),this.core.material.dispose();for(const t of this.rings)t.geometry.dispose(),t.material.dispose();for(const t of this.controlPoints)t.material.dispose();this.cpGeom.dispose(),this.aura.geometry.dispose(),this.aura.material.dispose(),this.coreGlow.material.dispose()}}class UM{constructor(e){this.scene=e,this.shapes=[],this.selectedIndex=-1}add(e,t=null){const i=t||this._spawnPosition(),s=new gf(e,i);return this.scene.add(s.group),this.shapes.push(s),this.select(this.shapes.length-1),s}remove(e){const t=this.shapes[e];t&&(t.dispose(),this.shapes.splice(e,1),this.selectedIndex>=this.shapes.length&&(this.selectedIndex=this.shapes.length-1),this._updateSelection())}clear(){for(;this.shapes.length;)this.remove(0)}select(e){this.selectedIndex=e,this._updateSelection()}current(){return this.shapes[this.selectedIndex]||null}cycle(e){this.shapes.length&&(this.selectedIndex=(this.selectedIndex+e+this.shapes.length)%this.shapes.length,this._updateSelection())}_updateSelection(){for(let e=0;e<this.shapes.length;e++)this.shapes[e].selected=e===this.selectedIndex}_spawnPosition(){const e=this.shapes.length,t=e*.85,i=.4+e%3*.4;return new P(Math.cos(t)*i,(e%5-2)*.35,Math.sin(t)*i-.2)}update(e){for(const t of this.shapes)t.update(e)}closestVertex(e,t=.4){let i=null;const s=new P;for(let r=0;r<this.shapes.length;r++){const a=this.shapes[r];for(let o=0;o<a.vertexCount;o++){if(a.grabbed.has(o))continue;a.getWorldVertex(o,s);const l=s.distanceTo(e);l<t&&(!i||l<i.d)&&(i={shape:a,shapeIdx:r,vertexIdx:o,d:l,worldPos:s.clone()})}}return i}closestShape(e){let t=null;for(let i=0;i<this.shapes.length;i++){const s=this.shapes[i],r=s.group.position.distanceTo(e);(!t||r<t.d)&&(t={shape:s,shapeIdx:i,d:r})}return t}}class OM{constructor(e){this.scene=e,this.bursts=[],this.rings=[],this._initDust(),this._initComets()}_initDust(){const t=new Float32Array(360);for(let r=0;r<120;r++)t[r*3+0]=(Math.random()-.5)*18,t[r*3+1]=(Math.random()-.5)*11,t[r*3+2]=-Math.random()*13-1;const i=new Mt;i.setAttribute("position",new Ft(t,3));const s=new Na({color:Et.CYAN_SOFT,size:.04,map:_c(),transparent:!0,opacity:.5,blending:Ot,depthWrite:!1,sizeAttenuation:!0});this.dust=new $o(i,s),this.scene.add(this.dust)}_initComets(){this.comets=[];for(let e=0;e<2;e++){const i=new Float32Array(54),s=new Mt;s.setAttribute("position",new Ft(i,3));const r=new cf({color:e%2?Et.ORANGE:Et.CYAN,transparent:!0,opacity:.7,blending:Ot}),a=new Zv(s,r);this.scene.add(a),this.comets.push({line:a,TRAIL:18,history:[],pos:new P((Math.random()-.5)*10,(Math.random()-.5)*6,-Math.random()*8-2),vel:new P((Math.random()-.5)*.06,(Math.random()-.5)*.03,0),life:100+Math.random()*200})}}explode(e,t=Et.CYAN,i=80){const s=new Float32Array(i*3),r=new Float32Array(i*3);for(let c=0;c<i;c++){s[c*3+0]=e.x,s[c*3+1]=e.y,s[c*3+2]=e.z;const u=Math.random()*Math.PI*2,d=Math.acos(2*Math.random()-1),f=.04+Math.random()*.12;r[c*3+0]=Math.sin(d)*Math.cos(u)*f,r[c*3+1]=Math.sin(d)*Math.sin(u)*f,r[c*3+2]=Math.cos(d)*f*.7}const a=new Mt;a.setAttribute("position",new Ft(s,3));const o=new Na({color:t,size:.07,map:_c(),transparent:!0,opacity:1,blending:Ot,depthWrite:!1}),l=new $o(a,o);this.scene.add(l),this.bursts.push({points:l,velocities:r,life:1.4,age:0})}spawnRing(e,t=Et.ORANGE,i=null){const s=new fa(.18,.014,10,64),r=new di({color:t,transparent:!0,opacity:1,blending:Ot,depthWrite:!1}),a=new kt(s,r);a.position.copy(e),i&&a.lookAt(i),this.scene.add(a),this.rings.push({ring:a,age:0,life:1.4,growth:4.5})}update(e){for(let t=this.bursts.length-1;t>=0;t--){const i=this.bursts[t];i.age+=e;const s=i.points.geometry.attributes.position.array;for(let r=0;r<s.length;r++)s[r]+=i.velocities[r],i.velocities[r]*=.96;i.points.geometry.attributes.position.needsUpdate=!0,i.points.material.opacity=pi(1-i.age/i.life,0,1),i.age>=i.life&&(this.scene.remove(i.points),i.points.geometry.dispose(),i.points.material.dispose(),this.bursts.splice(t,1))}for(let t=this.rings.length-1;t>=0;t--){const i=this.rings[t];i.age+=e;const s=i.age/i.life;i.ring.scale.setScalar(1+i.growth*s),i.ring.material.opacity=pi(1-s,0,1),s>=1&&(this.scene.remove(i.ring),i.ring.geometry.dispose(),i.ring.material.dispose(),this.rings.splice(t,1))}for(const t of this.comets){t.life-=e*60,t.pos.add(t.vel),t.history.unshift(t.pos.clone()),t.history.length>t.TRAIL&&(t.history.length=t.TRAIL);const i=t.line.geometry.attributes.position.array;for(let s=0;s<t.TRAIL;s++){const r=t.history[s]||t.pos;i[s*3+0]=r.x,i[s*3+1]=r.y,i[s*3+2]=r.z}t.line.geometry.attributes.position.needsUpdate=!0,(t.life<=0||Math.abs(t.pos.x)>12||Math.abs(t.pos.y)>8)&&(t.pos.set((Math.random()-.5)*10,(Math.random()-.5)*6,-Math.random()*8-2),t.vel.set((Math.random()-.5)*.06,(Math.random()-.5)*.03,0),t.life=100+Math.random()*200,t.history.length=0)}this.dust.rotation.y+=4e-4}}class kM{constructor(e){this.canvas=e,this.ctx=e.getContext("2d"),this.active=!1,this.ball={x:0,y:0,vx:0,vy:0,r:22,trail:[]},this.paddle={x:-999,y:-999,r:65,prevX:-999,prevY:-999},this.points=0,this.combo=0,this.comboTimer=0,this.rebounds=0,this.bestPoints=parseInt(localStorage.getItem("holo_best_pts")||"0",10),this.bestRebounds=parseInt(localStorage.getItem("holo_best_reb")||"0",10),this.newRecord=!1,this.newRecordTimer=0,this.floatTexts=[],this.gravity=900,this.bounceFlash=0,this._resizeH=()=>this._resize(),window.addEventListener("resize",this._resizeH),this._resize()}_resize(){this.w=this.canvas.width=window.innerWidth,this.h=this.canvas.height=window.innerHeight}_multiplier(){return this.combo>=20?5:this.combo>=10?4:this.combo>=6?3:this.combo>=3?2:1}start(){this.active=!0,this.points=0,this.combo=0,this.comboTimer=0,this.rebounds=0,this.newRecord=!1,this.floatTexts=[],this._resetBall()}stop(){this.active=!1,this.ctx.clearRect(0,0,this.w,this.h)}_resetBall(){this.ball.x=this.w/2+(Math.random()-.5)*100,this.ball.y=this.h*.25,this.ball.vx=(Math.random()-.5)*250,this.ball.vy=50,this.ball.trail=[]}_onBallLost(){this.rebounds>this.bestRebounds&&(this.bestRebounds=this.rebounds,localStorage.setItem("holo_best_reb",this.bestRebounds)),this.newRecord&&window.dispatchEvent(new CustomEvent("holo-record",{detail:{points:this.bestPoints,rebounds:this.bestRebounds}})),this.points=0,this.combo=0,this.comboTimer=0,this.rebounds=0,this.newRecord=!1,this.floatTexts=[],this._resetBall()}update(e,t){if(this.active){if(this.paddle.prevX=this.paddle.x,this.paddle.prevY=this.paddle.y,t?(this.paddle.x=t.x,this.paddle.y=t.y):(this.paddle.x=-999,this.paddle.y=-999),this.combo>0&&(this.comboTimer-=e,this.comboTimer<=0&&(this.combo=0)),this.ball.vy+=this.gravity*e,this.ball.x+=this.ball.vx*e,this.ball.y+=this.ball.vy*e,this.bounceFlash>0&&(this.bounceFlash-=e*3),this.newRecordTimer>0&&(this.newRecordTimer-=e),this.ball.trail.push({x:this.ball.x,y:this.ball.y}),this.ball.trail.length>12&&this.ball.trail.shift(),this.ball.x-this.ball.r<0&&(this.ball.x=this.ball.r,this.ball.vx=Math.abs(this.ball.vx)*.85),this.ball.x+this.ball.r>this.w&&(this.ball.x=this.w-this.ball.r,this.ball.vx=-Math.abs(this.ball.vx)*.85),t&&this.paddle.x>0){const i=this.ball.x-this.paddle.x,s=this.ball.y-this.paddle.y,r=Math.hypot(i,s),a=this.ball.r+this.paddle.r;if(r<a&&this.ball.vy>-100){const o=this.paddle.prevY>0?(this.paddle.y-this.paddle.prevY)/Math.max(e,.001):0,l=this.paddle.prevX>0?(this.paddle.x-this.paddle.prevX)/Math.max(e,.001):0;if(this.ball.vy=Math.min(-350,this.ball.vy*-.75+pi(o*-.6,-500,-100)),this.ball.vx=this.ball.vx*.8+pi(l*.35,-300,300),r>0){const v=a-r+2;this.ball.x+=i/r*v,this.ball.y+=s/r*v}this.combo++,this.comboTimer=2.2,this.rebounds++;const c=Math.hypot(l,o),u=Math.round(pi(c/55,0,20)),d=this._multiplier(),f=(10+u)*d;this.points+=f,this.bounceFlash=1;const p=u>0?`+${f}${d>1?" ×"+d:""}`:`+${f}${d>1?" ×"+d:""}`;this.floatTexts.push({text:p,x:this.ball.x,y:this.ball.y-30,age:0,life:1.1,color:d>=3?"#ff8a1a":d===2?"#ffb454":"#00e5ff"}),this.points>this.bestPoints&&(this.bestPoints=this.points,localStorage.setItem("holo_best_pts",this.bestPoints),this.newRecord=!0,this.newRecordTimer=2.5)}}for(let i=this.floatTexts.length-1;i>=0;i--)this.floatTexts[i].age+=e,this.floatTexts[i].y-=55*e,this.floatTexts[i].age>=this.floatTexts[i].life&&this.floatTexts.splice(i,1);this.ball.y>this.h+80&&this._onBallLost(),this._draw(t)}}_draw(e){const t=this.ctx;if(t.clearRect(0,0,this.w,this.h),!this.active)return;if(e&&this.paddle.x>0){const r=Math.max(0,this.bounceFlash),a=this._multiplier(),o=a>=3?"#ff8a1a":a===2?"#ffb454":"#00e5ff";t.beginPath(),t.arc(this.paddle.x,this.paddle.y,this.paddle.r,0,Math.PI*2),t.strokeStyle=r>.1?`rgba(255,138,26,${.55+r*.4})`:o+"60",t.lineWidth=r>.1?3:1.5,t.setLineDash([6,4]),t.shadowColor=r>.1?"#ff8a1a":o,t.shadowBlur=10+r*20,t.stroke(),t.setLineDash([]),t.fillStyle=r>.1?"rgba(255,138,26,0.07)":"rgba(0,229,255,0.04)",t.fill(),t.shadowBlur=0}for(let r=0;r<this.ball.trail.length;r++){const a=this.ball.trail[r],o=r/this.ball.trail.length*.35,l=this.ball.r*(r/this.ball.trail.length)*.7;t.beginPath(),t.arc(a.x,a.y,l,0,Math.PI*2),t.fillStyle=`rgba(0,229,255,${o})`,t.fill()}const i=this.bounceFlash>.1?"#ff8a1a":"#00e5ff";t.shadowColor=i,t.shadowBlur=18+this.bounceFlash*20,t.beginPath(),t.arc(this.ball.x,this.ball.y,this.ball.r,0,Math.PI*2),t.fillStyle=i,t.fill(),t.shadowBlur=0,t.beginPath(),t.arc(this.ball.x-this.ball.r*.3,this.ball.y-this.ball.r*.3,this.ball.r*.35,0,Math.PI*2),t.fillStyle="rgba(255,255,255,0.45)",t.fill();for(const r of this.floatTexts){const a=1-r.age/r.life;t.globalAlpha=a,t.font="bold 18px Courier New",t.fillStyle=r.color,t.textAlign="center",t.shadowColor=r.color,t.shadowBlur=10,t.fillText(r.text,r.x,r.y),t.shadowBlur=0}t.globalAlpha=1,t.textAlign="center",t.shadowColor="#00e5ff",t.shadowBlur=20,t.fillStyle="#00e5ff",t.font="bold 62px Courier New",t.fillText(this.points,this.w/2,72),t.shadowBlur=0,t.font="10px Courier New",t.fillStyle="rgba(0,229,255,0.5)",t.fillText("POINTS",this.w/2,92),this.bestPoints>0&&!this.newRecord&&(t.fillStyle="rgba(0,229,255,0.3)",t.fillText(`RECORD À BATTRE · ${this.bestPoints} PTS`,this.w/2,110));const s=this._multiplier();if(s>1){const r=s>=4?"#ff2e4d":s===3?"#ff8a1a":"#ffb454";t.font="bold 20px Courier New",t.fillStyle=r,t.shadowColor=r,t.shadowBlur=14,t.fillText(`⚡ ×${s} COMBO`,this.w/2,this.h-110),t.font="10px Courier New",t.fillStyle=r+"99",t.fillText(`${this.combo} FRAPPES CONSÉCUTIVES`,this.w/2,this.h-92),t.shadowBlur=0}if(this.newRecordTimer>0){const r=Math.min(1,this.newRecordTimer/.5);t.globalAlpha=r,t.font="bold 32px Courier New",t.fillStyle="#ffb454",t.shadowColor="#ff8a1a",t.shadowBlur=30,t.fillText("★ NOUVEAU RECORD ★",this.w/2,this.h/2),t.font="13px Courier New",t.fillStyle="#ff8a1a",t.fillText(`${this.bestPoints} POINTS`,this.w/2,this.h/2+30),t.shadowBlur=0,t.globalAlpha=1}t.textAlign="left"}dispose(){window.removeEventListener("resize",this._resizeH),this.stop()}}class FM{constructor(e){this.canvas=e,this.scene=new jv,this.camera=new fn(60,window.innerWidth/window.innerHeight,.1,100),this.camera.position.set(0,0,5),this.renderer=new Yv({canvas:e,alpha:!0,antialias:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1}),this.renderer.setPixelRatio(1),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(0,0),this.composer=new CM(this.renderer),this.composer.setSize(window.innerWidth,window.innerHeight),this.renderPass=new IM(this.scene,this.camera),this.renderPass.clear=!0,this.renderPass.clearAlpha=0,this.composer.addPass(this.renderPass);const t=Math.round(window.innerWidth/2),i=Math.round(window.innerHeight/2);this.bloomPass=new Da(new De(t,i),.22,.4,.3),this.composer.addPass(this.bloomPass);const s={uniforms:{tDiffuse:{value:null},offset:{value:.0025},time:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float offset; uniform float time; varying vec2 vUv; void main() { vec2 dir = vUv - 0.5; float ofs = offset * (0.6 + length(dir) * 1.4); float r = texture2D(tDiffuse, vUv + dir * ofs).r; float g = texture2D(tDiffuse, vUv).g; float b = texture2D(tDiffuse, vUv - dir * ofs).b; float a = texture2D(tDiffuse, vUv).a; float scan = 0.95 + 0.05 * sin((vUv.y * 1000.0) + time * 10.0); gl_FragColor = vec4(r,g,b,a) * scan; }"};this.chromaPass=new l0(s),this.composer.addPass(this.chromaPass),this.composer.addPass(new PM);const r=this.renderer.getContext(),a=r.getExtension("WEBGL_debug_renderer_info");this.gpuName=a?r.getParameter(a.UNMASKED_RENDERER_WEBGL):"Unknown GPU",this._addLights(),this._addPointers(),this._resizeHandler=()=>this._onResize(),window.addEventListener("resize",this._resizeHandler)}_addPointers(){this.pointers=[];for(let e=0;e<2;e++){const t=new rd(.06,8,8),i=new di({color:e===0?65535:16755200,transparent:!0,opacity:.5,blending:Ot}),s=new kt(t,i);s.visible=!1,this.scene.add(s),this.pointers.push(s)}}_addLights(){this.scene.add(new hM(2241348,.2));const e=new Wd(Et.CYAN,.4,25);e.position.set(2,3,4),this.scene.add(e);const t=new Wd(Et.ORANGE,.3,25);t.position.set(-3,-2,3),this.scene.add(t);const i=new Wd(Et.RED,.2,20);i.position.set(0,4,-2),this.scene.add(i)}_onResize(){const e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.composer.setSize(e,t),this.bloomPass.resolution.set(Math.round(e/2),Math.round(t/2))}ndcToWorld(e,t,i=0){const s=new P(e,t,.5);s.unproject(this.camera);const r=s.sub(this.camera.position).normalize(),a=(i-this.camera.position.z)/r.z;return this.camera.position.clone().add(r.multiplyScalar(a))}render(e){this.chromaPass.uniforms.time.value+=e,this.composer.render()}dispose(){window.removeEventListener("resize",this._resizeHandler),this.renderer.dispose()}}class zM{constructor(e){this.canvas=e,this.ctx=e.getContext("2d"),this.stars=[],this.resize();for(let t=0;t<100;t++)this.stars.push({x:Math.random()*this.w,y:Math.random()*this.h,s:Math.random()*1.4+.2,a:Math.random()*.6+.35,phase:Math.random()*Math.PI*2,speed:Math.random()*.6+.2,vx:-(Math.random()*.04+.005)});this._resizeH=()=>this.resize(),window.addEventListener("resize",this._resizeH)}resize(){this.w=this.canvas.width=window.innerWidth,this.h=this.canvas.height=window.innerHeight}update(e){const t=this.ctx;t.clearRect(0,0,this.w,this.h);for(const i of this.stars){const s=i.a*(.55+.45*Math.sin(e*i.speed+i.phase));t.fillStyle=`rgba(180,240,255,${s.toFixed(3)})`,t.beginPath(),t.arc(i.x,i.y,i.s,0,Math.PI*2),t.fill(),i.x+=i.vx,i.x<-2&&(i.x=this.w+2)}}dispose(){window.removeEventListener("resize",this._resizeH)}}class HM{constructor(e){this.canvas=e,this.ctx=e.getContext("2d"),this.resize(),this._resizeH=()=>this.resize(),window.addEventListener("resize",this._resizeH)}resize(){this.w=this.canvas.width=window.innerWidth,this.h=this.canvas.height=window.innerHeight}draw(e,t=!0){const i=this.ctx;if(i.clearRect(0,0,this.w,this.h),!e||!e.multiHandLandmarks)return;const s=r=>t?(1-r.x)*this.w:r.x*this.w;for(let r=0;r<e.multiHandLandmarks.length;r++){const a=e.multiHandLandmarks[r],o=zt.isPinched(a),l=zt.isOpenHand(a),c=zt.isFist(a);let u="#00e5ff";o&&(u="#ff8a1a"),l&&(u="#6ff8ff"),c&&(u="#ff2e4d"),i.lineWidth=1.6,i.strokeStyle=u,i.shadowColor=u,i.shadowBlur=14;for(const[p,v]of DM){const g=a[p],m=a[v];i.beginPath(),i.moveTo(s(g),g.y*this.h),i.lineTo(s(m),m.y*this.h),i.stroke()}i.fillStyle=u,i.shadowBlur=10;for(let p=0;p<a.length;p++){const v=a[p];let g=3.5;(p===4||p===8)&&(g=o?7:5),p===0&&(g=5),i.beginPath(),i.arc(s(v),v.y*this.h,g,0,Math.PI*2),i.fill()}const d=a[4],f=a[8];if(i.strokeStyle=o?"#ffb454":"#00e5ff",i.shadowColor=i.strokeStyle,i.lineWidth=o?3:1.2,i.setLineDash(o?[]:[4,4]),i.beginPath(),i.moveTo(s(d),d.y*this.h),i.lineTo(s(f),f.y*this.h),i.stroke(),i.setLineDash([]),o){const p=(s(d)+s(f))*.5,v=(d.y+f.y)*.5*this.h;i.strokeStyle="#ffb454",i.shadowBlur=24,i.lineWidth=1.3,i.beginPath(),i.arc(p,v,22+Math.sin(performance.now()*.012)*4,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(p,v,34+Math.sin(performance.now()*.012+1)*4,0,Math.PI*2),i.stroke()}}i.shadowBlur=0}dispose(){window.removeEventListener("resize",this._resizeH)}}class VM{constructor(e,t){this.app=e,this.container=t,this.toast=t.querySelector("#holo-gesture-toast"),this._lastToast=null,this._toastTimer=0,this._bindDock();const i=new Date,s=t.querySelector("#holo-hud-date");s&&(s.textContent=i.toISOString().slice(0,16).replace("T"," "))}_bindDock(){var e,t,i,s;this.container.querySelectorAll(".holo-dock-btn[data-shape]").forEach(r=>{r.addEventListener("click",()=>{const a=r.dataset.shape;this.app.spawnShape(a),this.container.querySelectorAll(".holo-dock-btn[data-shape]").forEach(o=>o.classList.remove("active")),r.classList.add("active"),setTimeout(()=>r.classList.remove("active"),600)})}),(e=this.container.querySelector("#holo-btn-game"))==null||e.addEventListener("click",()=>{this.app.toggleGame();const r=this.container.querySelector("#holo-btn-game");r&&r.classList.toggle("active",this.app.ballGame.active)}),(t=this.container.querySelector("#holo-btn-clear"))==null||t.addEventListener("click",()=>this.app.clearShapes()),(i=this.container.querySelector("#holo-btn-mirror"))==null||i.addEventListener("click",()=>{this.app.toggleMirror();const r=this.container.querySelector("#holo-btn-mirror");r&&r.classList.toggle("active",this.app._mirror)}),(s=this.container.querySelector("#holo-btn-fullscreen"))==null||s.addEventListener("click",()=>{var r,a;document.fullscreenElement?document.exitFullscreen():(a=(r=document.documentElement).requestFullscreen)==null||a.call(r)})}showGesture(e){!e||e===this._lastToast||(this._lastToast=e,this.toast&&(this.toast.textContent=e,this.toast.classList.add("visible")),clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{var t;(t=this.toast)==null||t.classList.remove("visible"),this._lastToast=null},850))}updateHUD(e){const t=a=>this.container.querySelector("#"+a),i=(a,o)=>{const l=t(a);l&&(l.textContent=o)};i("holo-hud-fps",e.fps.toFixed(0)),i("holo-hud-hands",e.hands),i("holo-hud-shapes",e.shapes),i("holo-hud-gesture",e.gesture);const s=t("holo-hud-gpu")||this._createGpuLine();if(s&&e.gpu){const a=e.gpu.replace("ANGLE (","").replace(", Direct3D11 vs_5_0 ps_5_0)","").split("/")[0];s.textContent=a,s.style.color=a.toLowerCase().includes("intel")?"#ff2e4d":"#ff8a1a"}const r=(a,o)=>{const l=t(a);l&&(l.style.width=o+"%")};r("holo-bar-energy",e.energy),r("holo-bar-flux",e.flux),r("holo-bar-link",e.link)}_createGpuLine(){const e=this.container.querySelector(".holo-hud-tl .holo-hud-block");if(!e)return null;const t=document.createElement("div");return t.className="holo-hud-line holo-muted",t.style.fontSize="8px",t.innerHTML='<span class="holo-key">GPU</span><span id="holo-hud-gpu">...</span>',e.appendChild(t),this.container.querySelector("#holo-hud-gpu")}}class GM{constructor(e){this.container=e;const t=i=>e.querySelector("#"+i);this.video=t("holo-webcam"),this.threeCanvas=t("holo-three-canvas"),this.handCanvas=t("holo-hand-canvas"),this.starCanvas=t("holo-starfield"),this.gameCanvas=t("holo-game-canvas"),this._running=!0,this._raf=null,this._mirror=!0,this.starfield=new zM(this.starCanvas),this.handOverlay=new HM(this.handCanvas),this.renderer=new FM(this.threeCanvas),this.shapes=new UM(this.renderer.scene),this.particles=new OM(this.renderer.scene),this.ballGame=new kM(this.gameCanvas),this.ui=new VM(this,e),this.gestures=new zt,this.tracker=null,this._lastT=performance.now(),this._fps=60,this._fpsAcc=0,this._fpsCount=0,this._handCount=0,this.handPos3D=[null,null],this.handGrab=[null,null],this.openFlag=[!1,!1],this.fistFlag=[!1,!1],this.lastTwoDist=null,this.lastTwoAngle=null,this.lastTwoShape=null,this.gestureLabel="BOOT",this.lastResults=null,setTimeout(()=>{this._running&&!this.shapes.shapes.length&&this.shapes.add("sphere",new P(0,0,0))},250),this._loop=this._loop.bind(this),this._raf=requestAnimationFrame(this._loop)}destroy(){this._running=!1,this._raf&&(cancelAnimationFrame(this._raf),this._raf=null),this.video&&this.video.srcObject&&(this.video.srcObject.getTracks().forEach(e=>e.stop()),this.video.srcObject=null),this.shapes.clear(),this.ballGame.dispose(),this.starfield.dispose(),this.handOverlay.dispose(),this.renderer.dispose()}async start(){this.ui.updateHUD({fps:0,hands:0,shapes:this.shapes.shapes.length,gesture:"BOOT",energy:70,flux:50,link:20,gpu:this.renderer.gpuName});try{if(typeof Hands>"u")throw new Error("MediaPipe non chargé");this.tracker=new BM(this.video,this),this.tracker.onResults=e=>{this.lastResults=e},this.tracker.start().catch(e=>this._showCameraError(e.message)),this.gestureLabel="INITIALIZING"}catch(e){this._showCameraError(e.message)}}_showCameraError(e){this.gestureLabel="NO CAM",setTimeout(()=>{if(!this.toast)return;const t=this.container.querySelector("#holo-gesture-toast");t&&(t.textContent="⚠ CAM: "+(e?e.slice(0,40):"accès refusé"),t.classList.add("visible"),t.style.color="#ff2e4d",t.style.borderColor="#ff2e4d",setTimeout(()=>{t.classList.remove("visible"),t.style.color="",t.style.borderColor=""},4e3))},500)}spawnShape(e){this.shapes.add(e),this.ui.showGesture("+ "+e.toUpperCase())}clearShapes(){this.shapes.clear(),this.ui.showGesture("CLEAR")}toggleMirror(){this._mirror=!this._mirror,this.ui.showGesture(this._mirror?"⇄ MIRROR ON":"⇄ MIRROR OFF")}toggleGame(){this.ballGame.active?(this.ballGame.stop(),this.threeCanvas.style.display="block",this.ui.showGesture("GAME OFF")):(this.ballGame.start(),this.threeCanvas.style.display="none",this.ui.showGesture("GAME ON !"))}_getHandPixelPos(){const e=this.lastResults;if(!e||!e.multiHandLandmarks||!e.multiHandLandmarks.length)return null;const t=e.multiHandLandmarks[0][9];return{x:this._mirror?(1-t.x)*window.innerWidth:t.x*window.innerWidth,y:t.y*window.innerHeight}}_processGestures(e){const t=this.lastResults,i=t&&t.multiHandLandmarks||[];this._handCount=i.length;for(let a=0;a<2;a++){const o=i[a];if(this.gestures.pushHistory(a,o),!o){this.handGrab[a]&&(this.handGrab[a].vertexIdx>=0&&this.handGrab[a].shape.releaseVertex(this.handGrab[a].vertexIdx),this.handGrab[a]=null),this.handPos3D[a]=null,this.openFlag[a]=!1,this.fistFlag[a]=!1;continue}const l=zt.pinchCenter(o),c=this._mirror?-(l.x*2-1):l.x*2-1,u=-(l.y*2-1),d=pi(-l.z*1.5,-1.5,1.5);this.handPos3D[a]=this.renderer.ndcToWorld(c,u,d);const f=zt.isPinched(o);if(this.renderer.pointers[a]&&(this.renderer.pointers[a].visible=!0,this.renderer.pointers[a].position.copy(this.handPos3D[a]),this.renderer.pointers[a].scale.setScalar(f?.6:1)),f)if(this.handGrab[a]){const p=this.handGrab[a];if(p.vertexIdx>=0){const v=p.shape.group.worldToLocal(this.handPos3D[a].clone());p.shape.setVertexLocal(p.vertexIdx,v)}else i.length===1&&p.shape.group.position.lerp(this.handPos3D[a],.3)}else{const p=this.shapes.closestVertex(this.handPos3D[a],.6);if(p)p.shape.grabVertex(p.vertexIdx,a),this.handGrab[a]={shape:p.shape,vertexIdx:p.vertexIdx},this.particles.explode(p.worldPos,Et.ORANGE,18);else{const v=this.shapes.closestShape(this.handPos3D[a]);v&&v.d<2.5&&(this.handGrab[a]={shape:v.shape,vertexIdx:-1},this.shapes.select(v.shapeIdx))}}else this.handGrab[a]&&(this.handGrab[a].vertexIdx>=0&&this.handGrab[a].shape.releaseVertex(this.handGrab[a].vertexIdx),this.handGrab[a]=null)}if(i.length>=2&&this.handPos3D[0]&&this.handPos3D[1]){const a=zt.pinchCenter(i[0]),o=zt.pinchCenter(i[1]),l=o.x-a.x,c=o.y-a.y,u=Math.hypot(l,c),d=Math.atan2(c,l);if(zt.isPinched(i[0])&&zt.isPinched(i[1])&&(!this.handGrab[0]||this.handGrab[0].vertexIdx<0)&&(!this.handGrab[1]||this.handGrab[1].vertexIdx<0)){const v=this.handPos3D[0].clone().add(this.handPos3D[1]).multiplyScalar(.5),g=this.shapes.closestShape(v);if(g){const m=g.shape;if(this.lastTwoShape=m,this.shapes.select(g.shapeIdx),m.group.position.lerp(v,.18),this.lastTwoDist!=null){const h=u/Math.max(this.lastTwoDist,.001);m.targetUserScale=pi(m.targetUserScale*h,.2,4.5)}this.lastTwoAngle!=null&&(m.group.rotation.z-=d-this.lastTwoAngle)}this.lastTwoDist=u,this.lastTwoAngle=d,this.gestureLabel="2-HANDS XFORM"}else this.lastTwoDist=null,this.lastTwoAngle=null}else this.lastTwoDist=null,this.lastTwoAngle=null;let s=null,r=!1;for(let a=0;a<i.length;a++){const o=i[a],l=this.handPos3D[a],c=zt.isOpenHand(o),u=zt.isFist(o),d=this.gestures.detectSwipe(a);if(c&&!this.openFlag[a]){if(this.openFlag[a]=!0,l){this.particles.explode(l,Et.CYAN,90),this.particles.spawnRing(l,Et.ORANGE,this.renderer.camera.position);const f=this.shapes.closestShape(l);f&&f.d<2&&f.shape.explode()}s="EXPLODE"}else c||(this.openFlag[a]=!1);if(u){if(!this.fistFlag[a]&&(this.fistFlag[a]=!0,s="COMPRESS",l)){const f=this.shapes.closestShape(l);f&&f.d<2&&f.shape.compress(.55)}r=!0}else{if(this.fistFlag[a]&&l){const f=this.shapes.closestShape(l);f&&f.d<2&&f.shape.resetDeformation()}this.fistFlag[a]=!1}d&&(this.shapes.cycle(d==="right"?1:-1),s=d==="right"?"SWIPE ▶":"◀ SWIPE")}if(!r)for(const a of this.shapes.shapes)a.targetCompression=1;s?(this.gestureLabel=s,this.ui.showGesture(s)):this.lastTwoDist!=null?this.gestureLabel="2-HANDS":this.handGrab[0]||this.handGrab[1]?this.gestureLabel="GRAB":i.length===0?this.gestureLabel="IDLE":this.gestureLabel="TRACKING"}_loop(e){if(!this._running)return;const t=Math.min((e-this._lastT)/1e3,.05);this._lastT=e,this._fpsAcc+=t,this._fpsCount++,this._fpsAcc>=.5&&(this._fps=this._fpsCount/this._fpsAcc,this._fpsAcc=0,this._fpsCount=0),this._processGestures(t),this.shapes.update(t),this.particles.update(t,this.renderer.camera.position),this.starfield.update(e/1e3),this.handOverlay.draw(this.lastResults,this._mirror),this.ballGame.active&&this.ballGame.update(t,this._getHandPixelPos()),this.ballGame.active||this.renderer.render(t);const i=pi(72+Math.sin(e/600)*18,0,100),s=pi(52+Math.sin(e/320+1.7)*28,0,100),r=this._handCount>0?95:28;this.ui.updateHUD({fps:this._fps,hands:this._handCount,shapes:this.shapes.shapes.length,gesture:this.gestureLabel,energy:i,flux:s,link:r,gpu:this.renderer.gpuName}),this._raf=requestAnimationFrame(this._loop)}}let nn=null,Co=null;const Yp={1:"sphere",2:"cube",3:"triangle",4:"pyramid",5:"tetra",6:"octa",7:"torus",8:"dna",9:"ring",0:"free"};function WM(){if(nn)return;const n=document.getElementById("holo-overlay");n&&(nn=new GM(n),Co=e=>{if(nn){if(Yp[e.key]){nn.spawnShape(Yp[e.key]);return}switch(e.key){case"Delete":case"Backspace":nn.clearShapes();break;case"ArrowRight":nn.shapes.cycle(1),nn.ui.showGesture("NEXT ▶");break;case"ArrowLeft":nn.shapes.cycle(-1),nn.ui.showGesture("◀ PREV");break;case"r":case"R":{const t=nn.shapes.current();t&&(t.resetDeformation(),nn.ui.showGesture("RESET"));break}}}},window.addEventListener("keydown",Co),nn.start())}function XM(){nn&&(nn.destroy(),nn=null,Co&&(window.removeEventListener("keydown",Co),Co=null))}let Ct=null,kn=null,Xd=!1,kl=!1,Fn=[],Pi=-1,vf=!1,yf=!1,c0=0,d0=0,bo="",u0=0,h0=0,Eo=0,So=0,Ph=0,Nh=0,$d=!1,Dh="",f0="",pr="",_f=0,Fr=null,lt,pe,ar,Io,Ai,ys,js,Ni,jp,Jp,Qs,or,lr,ki,Js;function $M(){return new Promise((n,e)=>{if(Xd){n();return}if(kl){const i=setInterval(()=>{Xd&&(clearInterval(i),n())},100);return}kl=!0;const t=document.createElement("script");t.src="https://cdn.jsdelivr.net/npm/hls.js@latest/dist/hls.min.js",t.onload=()=>{Xd=!0,kl=!1,n()},t.onerror=()=>{kl=!1,e(new Error("HLS.js non chargeable"))},document.head.appendChild(t)})}function qM(){return`
    <div class="iptv-scanlines"></div>
    <div class="iptv-corner iptv-tl"></div>
    <div class="iptv-corner iptv-tr"></div>
    <div class="iptv-corner iptv-bl"></div>
    <div class="iptv-corner iptv-br"></div>

    <!-- Resize handles -->
    <div class="iptv-resize-handle iptv-rh-n"  data-dir="n"></div>
    <div class="iptv-resize-handle iptv-rh-s"  data-dir="s"></div>
    <div class="iptv-resize-handle iptv-rh-e"  data-dir="e"></div>
    <div class="iptv-resize-handle iptv-rh-w"  data-dir="w"></div>
    <div class="iptv-resize-handle iptv-rh-nw" data-dir="nw"></div>
    <div class="iptv-resize-handle iptv-rh-ne" data-dir="ne"></div>
    <div class="iptv-resize-handle iptv-rh-sw" data-dir="sw"></div>
    <div class="iptv-resize-handle iptv-rh-se" data-dir="se"></div>

    <!-- Header / drag bar -->
    <div class="iptv-header" id="iptv-header">
      <div class="iptv-header-drag">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
          <path d="M5 9h14M5 15h14"/>
        </svg>
      </div>
      <div class="iptv-title-area">
        <span class="iptv-label-tag">◈ JARVIS // MEDIA_PLAYER</span>
        <span class="iptv-current-title" id="iptv-current-title">AUCUN MÉDIA CHARGÉ</span>
      </div>
      <div class="iptv-header-actions">
        <button class="iptv-hbtn" id="iptv-minimize-btn" title="Réduire">⊟</button>
        <button class="iptv-hbtn" id="iptv-fullscreen-btn" title="Plein écran panneau">⛶</button>
        <button class="iptv-hbtn iptv-close-btn" id="iptv-close-btn" title="Fermer">✕</button>
      </div>
    </div>

    <!-- Toolbar -->
    <div class="iptv-toolbar" id="iptv-toolbar">
      <div class="iptv-toolbar-left">
        <button class="iptv-tool-btn" id="iptv-open-file-btn" title="Ouvrir fichier vidéo ou playlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
          </svg>
          OUVRIR
        </button>
        <button class="iptv-tool-btn" id="iptv-playlist-btn" title="Afficher/masquer la playlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
            <path d="M9 18V5l12-2v13M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
          </svg>
          PLAYLIST
        </button>
      </div>
      <div class="iptv-url-zone">
        <input type="text" id="iptv-url-input" class="iptv-url-input" placeholder="URL stream / lien M3U / IPTV direct..."/>
        <button class="iptv-tool-btn iptv-load-btn" id="iptv-load-url-btn">⏩ CHARGER</button>
      </div>
      <!-- Sélecteur piste audio (visible seulement si multi-pistes) -->
      <div class="iptv-audio-zone hidden" id="iptv-audio-zone">
        <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12" style="opacity:0.6;flex-shrink:0">
          <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>
        </svg>
        <select id="iptv-audio-select" class="iptv-audio-select" title="Piste audio"></select>
      </div>
      <input type="file" id="iptv-file-input" accept=".mp4,.mkv,.avi,.mov,.wmv,.flv,.webm,.m4v,.ts,.m3u,.m3u8,.xspf,.pls" style="display:none"/>
    </div>

    <!-- Main content area -->
    <div class="iptv-body" id="iptv-body">
      <!-- Playlist drawer -->
      <div class="iptv-playlist-drawer hidden" id="iptv-playlist-drawer">
        <div class="iptv-playlist-header">
          <span>📡 CHAÎNES IPTV</span>
          <select id="iptv-group-filter" class="iptv-group-select">
            <option value="">Tous les groupes</option>
          </select>
        </div>
        <div class="iptv-channels-list" id="iptv-channels-list"></div>
      </div>

      <!-- Video area -->
      <div class="iptv-video-area" id="iptv-video-area">
        <!-- Drop zone -->
        <div class="iptv-drop-zone" id="iptv-drop-zone">
          <div class="iptv-drop-content">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="56" height="56">
              <circle cx="12" cy="12" r="10"/>
              <polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none"/>
            </svg>
            <p>GLISSER UN FICHIER VIDÉO / M3U</p>
            <p class="iptv-drop-hint">MP4 · MKV · AVI · M3U · M3U8 · XSPF</p>
          </div>
        </div>

        <!-- Loading -->
        <div class="iptv-loading-overlay hidden" id="iptv-loading-overlay">
          <div class="iptv-loading-spinner"></div>
          <span>CHARGEMENT DU FLUX...</span>
        </div>

        <!-- Error -->
        <div class="iptv-error-overlay hidden" id="iptv-error-overlay">
          <svg viewBox="0 0 24 24" fill="none" stroke="#ff3b30" stroke-width="2" width="36" height="36">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <span id="iptv-error-msg">ERREUR DE CHARGEMENT</span>
          <button class="iptv-tool-btn" id="iptv-retry-btn">⟳ RÉESSAYER</button>
        </div>

        <!-- Video -->
        <video id="iptv-video" class="iptv-video" preload="auto"></video>

        <!-- Click-to-play overlay (visible uniquement en pause) -->
        <div class="iptv-play-overlay iptv-paused" id="iptv-play-overlay">
          <div class="iptv-play-icon">▶</div>
        </div>

        <!-- ════ FULLSCREEN CONTROLS OVERLAY ════ -->
        <div class="iptv-fs-overlay hidden" id="iptv-fs-overlay">
          <!-- Top bar -->
          <div class="iptv-fs-topbar">
            <div class="iptv-fs-logo">◈ JARVIS // MEDIA</div>
            <span class="iptv-fs-title-text" id="iptv-fs-title-text">—</span>
          </div>
          <!-- Bottom bar -->
          <div class="iptv-fs-bottombar">
            <div class="iptv-fs-progress-row">
              <span class="iptv-fs-time" id="iptv-fs-time-cur">0:00</span>
              <input type="range" id="iptv-fs-progress" class="iptv-fs-progress-bar" min="0" max="100" value="0" step="0.1"/>
              <span class="iptv-fs-time" id="iptv-fs-time-dur">--:--</span>
            </div>
            <div class="iptv-fs-controls-row">
              <button class="iptv-fs-btn iptv-fs-play-btn" id="iptv-fs-play-btn">▶</button>
              <button class="iptv-fs-btn" id="iptv-fs-mute-btn">🔊</button>
              <input type="range" id="iptv-fs-volume" class="iptv-fs-vol-bar" min="0" max="100" value="80"/>
              <div class="iptv-fs-badge" id="iptv-fs-badge">DIRECT</div>
              <div style="flex:1"></div>
              <button class="iptv-fs-btn iptv-fs-exit-btn" id="iptv-fs-exit-btn">⛶ QUITTER PLEIN ÉCRAN</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Controls bar -->
    <div class="iptv-controls" id="iptv-controls">
      <div class="iptv-progress-row">
        <span class="iptv-time" id="iptv-time-current">0:00</span>
        <input type="range" id="iptv-progress" class="iptv-progress-bar" min="0" max="100" value="0" step="0.1"/>
        <span class="iptv-time" id="iptv-time-duration">--:--</span>
      </div>
      <div class="iptv-controls-row">
        <div class="iptv-ctrl-left">
          <button class="iptv-ctrl-btn" id="iptv-prev-btn" title="Précédent">⏮</button>
          <button class="iptv-ctrl-btn iptv-play-pause" id="iptv-play-btn" title="Lecture / Pause">▶</button>
          <button class="iptv-ctrl-btn" id="iptv-next-btn" title="Suivant">⏭</button>
          <button class="iptv-ctrl-btn" id="iptv-stop-btn" title="Arrêter">⏹</button>
        </div>
        <div class="iptv-ctrl-center">
          <div class="iptv-stream-badge" id="iptv-stream-badge">STANDBY</div>
        </div>
        <div class="iptv-ctrl-right">
          <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" style="opacity:0.5">
            <path d="M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
          </svg>
          <input type="range" id="iptv-volume" class="iptv-volume-bar" min="0" max="100" value="80"/>
          <button class="iptv-ctrl-btn" id="iptv-mute-btn" title="Muet">🔊</button>
          <button class="iptv-ctrl-btn" id="iptv-fs-video-btn" title="Plein écran vidéo">⛶</button>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="iptv-footer">
      <span>JARVIS_HUD_MEDIA_V2.0</span>
      <span id="iptv-footer-info">◈ EN ATTENTE</span>
    </div>
  `}function YM(){if(document.getElementById("iptv-styles"))return;const n=document.createElement("style");n.id="iptv-styles",n.textContent=`
    /* ════════════════════════════════════════════════════════════
       JARVIS IPTV PLAYER — Iron Man HUD v2
    ════════════════════════════════════════════════════════════ */

    .iptv-panel {
      position: fixed;
      top: 60px; left: 50%;
      transform: translateX(-50%);
      width: 900px; min-width: 340px; min-height: 280px;
      background: rgba(5, 5, 8, 0.97);
      border: 1px solid rgba(255, 138, 26, 0.45);
      box-shadow: 0 0 40px rgba(255, 138, 26, 0.2), 0 0 60px rgba(255, 138, 26, 0.08);
      border-radius: 4px; z-index: 500;
      display: flex; flex-direction: column;
      overflow: hidden;
      font-family: 'Courier New', monospace; user-select: none;
    }
    .iptv-panel:not(.hidden) { display: flex; }
    .iptv-panel.hidden { display: none !important; }
    .iptv-panel.iptv-minimized .iptv-toolbar,
    .iptv-panel.iptv-minimized .iptv-body,
    .iptv-panel.iptv-minimized .iptv-controls,
    .iptv-panel.iptv-minimized .iptv-footer { display: none !important; }

    .iptv-scanlines {
      position: absolute; inset: 0; pointer-events: none; z-index: 1;
      background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,138,26,0.012) 2px, rgba(255,138,26,0.012) 4px);
    }

    .iptv-corner { position: absolute; width: 12px; height: 12px; z-index: 2; pointer-events: none; }
    .iptv-tl { top:0; left:0;    border-top: 2px solid rgba(255,138,26,0.7); border-left: 2px solid rgba(255,138,26,0.7); }
    .iptv-tr { top:0; right:0;   border-top: 2px solid rgba(255,138,26,0.7); border-right: 2px solid rgba(255,138,26,0.7); }
    .iptv-bl { bottom:0; left:0; border-bottom: 2px solid rgba(255,138,26,0.7); border-left: 2px solid rgba(255,138,26,0.7); }
    .iptv-br { bottom:0; right:0;border-bottom: 2px solid rgba(255,138,26,0.7); border-right: 2px solid rgba(255,138,26,0.7); }

    .iptv-resize-handle { position: absolute; z-index: 10; }
    .iptv-rh-n  { top:-3px; left:12px; right:12px; height:6px; cursor:n-resize; }
    .iptv-rh-s  { bottom:-3px; left:12px; right:12px; height:6px; cursor:s-resize; }
    .iptv-rh-e  { top:12px; bottom:12px; right:-3px; width:6px; cursor:e-resize; }
    .iptv-rh-w  { top:12px; bottom:12px; left:-3px; width:6px; cursor:w-resize; }
    .iptv-rh-nw { top:-3px; left:-3px; width:12px; height:12px; cursor:nw-resize; }
    .iptv-rh-ne { top:-3px; right:-3px; width:12px; height:12px; cursor:ne-resize; }
    .iptv-rh-sw { bottom:-3px; left:-3px; width:12px; height:12px; cursor:sw-resize; }
    .iptv-rh-se { bottom:-3px; right:-3px; width:12px; height:12px; cursor:se-resize; }

    .iptv-header {
      display:flex; align-items:center; gap:10px; padding:8px 12px;
      background: rgba(255,138,26,0.07);
      border-bottom: 1px solid rgba(255,138,26,0.25);
      cursor: grab; flex-shrink:0; position:relative; z-index:3;
    }
    .iptv-header:active { cursor: grabbing; }
    .iptv-header-drag { color: rgba(255,138,26,0.5); flex-shrink:0; }
    .iptv-title-area { flex:1; min-width:0; display:flex; flex-direction:column; gap:1px; }
    .iptv-label-tag { font-size:8px; letter-spacing:3px; color:rgba(255,138,26,0.6); text-transform:uppercase; }
    .iptv-current-title {
      font-size:11px; font-weight:bold; color:#ff8a1a;
      letter-spacing:1px; text-transform:uppercase;
      white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
    }
    .iptv-header-actions { display:flex; gap:4px; flex-shrink:0; }
    .iptv-hbtn {
      background:none; border:1px solid rgba(255,138,26,0.3); color:rgba(255,138,26,0.7);
      padding:3px 7px; border-radius:2px; cursor:pointer; font-size:11px;
      transition:all 0.15s ease; line-height:1;
    }
    .iptv-hbtn:hover { background:rgba(255,138,26,0.15); color:#ff8a1a; border-color:#ff8a1a; }
    .iptv-close-btn:hover { background:rgba(255,59,48,0.15); color:#ff3b30; border-color:#ff3b30; }

    .iptv-toolbar {
      display:flex; align-items:center; gap:8px; padding:6px 10px;
      border-bottom:1px solid rgba(255,138,26,0.15);
      background:rgba(255,138,26,0.03); flex-shrink:0; flex-wrap:wrap;
    }
    .iptv-toolbar-left { display:flex; gap:6px; flex-shrink:0; }
    .iptv-url-zone { display:flex; gap:6px; flex:1; min-width:200px; }
    .iptv-url-input {
      flex:1; background:rgba(255,138,26,0.05); border:1px solid rgba(255,138,26,0.25);
      color:rgba(255,138,26,0.9); padding:5px 10px; font-family:'Courier New',monospace;
      font-size:10px; border-radius:2px; outline:none;
      transition:border-color 0.2s ease;
    }
    .iptv-url-input::placeholder { color:rgba(255,138,26,0.3); }
    .iptv-url-input:focus { border-color:#ff8a1a; box-shadow:0 0 8px rgba(255,138,26,0.2); }
    .iptv-tool-btn {
      background:rgba(255,138,26,0.08); border:1px solid rgba(255,138,26,0.3);
      color:#ff8a1a; padding:5px 10px; font-family:'Courier New',monospace;
      font-size:9px; letter-spacing:1px; border-radius:2px; cursor:pointer;
      transition:all 0.15s ease; white-space:nowrap; display:flex; align-items:center; gap:4px;
    }
    .iptv-tool-btn:hover { background:rgba(255,138,26,0.2); box-shadow:0 0 10px rgba(255,138,26,0.2); }
    .iptv-load-btn { font-weight:bold; }

    /* Audio track selector */
    .iptv-audio-zone {
      display:flex; align-items:center; gap:6px; flex-shrink:0;
    }
    .iptv-audio-zone.hidden { display:none !important; }
    .iptv-audio-select {
      background:rgba(255,138,26,0.05); border:1px solid rgba(255,138,26,0.3);
      color:#ff8a1a; font-family:'Courier New',monospace; font-size:9px;
      padding:4px 6px; border-radius:2px; outline:none; cursor:pointer;
      max-width:180px;
    }
    .iptv-audio-select option { background:#0a0a10; }

    .iptv-body { display:flex; flex:1; overflow:hidden; position:relative; min-height:0; }

    .iptv-playlist-drawer {
      width:220px; min-width:180px; max-width:300px; flex-shrink:0;
      background:rgba(0,0,0,0.5); border-right:1px solid rgba(255,138,26,0.2);
      display:flex; flex-direction:column; overflow:hidden;
    }
    .iptv-playlist-drawer.hidden { display:none; }
    .iptv-playlist-header {
      padding:8px; font-size:9px; color:rgba(255,138,26,0.7); letter-spacing:2px;
      border-bottom:1px solid rgba(255,138,26,0.15); flex-shrink:0;
      display:flex; flex-direction:column; gap:6px;
    }
    .iptv-group-select {
      background:rgba(255,138,26,0.05); border:1px solid rgba(255,138,26,0.2);
      color:rgba(255,138,26,0.8); font-family:'Courier New',monospace;
      font-size:9px; padding:3px 5px; border-radius:2px; outline:none;
    }
    .iptv-channels-list {
      flex:1; overflow-y:auto; padding:4px;
      scrollbar-width:thin; scrollbar-color:rgba(255,138,26,0.3) transparent;
    }
    .iptv-channel-item {
      display:flex; align-items:center; gap:8px; padding:6px 8px;
      border-radius:2px; cursor:pointer; transition:all 0.15s ease;
      border:1px solid transparent; margin-bottom:2px;
    }
    .iptv-channel-item:hover { background:rgba(255,138,26,0.1); border-color:rgba(255,138,26,0.2); }
    .iptv-channel-item.active {
      background:rgba(255,138,26,0.2); border-color:rgba(255,138,26,0.5);
      box-shadow:0 0 8px rgba(255,138,26,0.15);
    }
    .iptv-channel-logo {
      width:28px; height:28px; border-radius:2px; object-fit:contain;
      background:rgba(255,138,26,0.05); flex-shrink:0;
    }
    .iptv-channel-name {
      font-size:9px; color:rgba(255,138,26,0.85); letter-spacing:0.5px;
      white-space:nowrap; overflow:hidden; text-overflow:ellipsis; flex:1;
    }
    .iptv-channel-group { font-size:7px; color:rgba(255,138,26,0.4); text-transform:uppercase; }

    .iptv-video-area {
      flex:1; position:relative; background:#000; overflow:hidden;
      display:flex; align-items:center; justify-content:center; min-width:0;
    }
    .iptv-video { width:100%; height:100%; object-fit:contain; display:block; }

    .iptv-drop-zone {
      position:absolute; inset:0; z-index:5;
      display:flex; align-items:center; justify-content:center;
      background:rgba(5,5,8,0.95); border:2px dashed rgba(255,138,26,0.3);
      transition:all 0.2s ease;
    }
    .iptv-drop-zone.drag-over {
      border-color:#ff8a1a; background:rgba(255,138,26,0.05);
      box-shadow:inset 0 0 40px rgba(255,138,26,0.1);
    }
    .iptv-video-loaded .iptv-drop-zone { display:none; }
    .iptv-drop-content {
      text-align:center; color:rgba(255,138,26,0.5);
      display:flex; flex-direction:column; align-items:center; gap:15px;
    }
    .iptv-drop-content p { font-size:11px; letter-spacing:2px; margin:0; }
    .iptv-drop-hint { font-size:9px !important; color:rgba(255,138,26,0.3) !important; }

    .iptv-loading-overlay {
      position:absolute; inset:0; z-index:8;
      display:flex; flex-direction:column; align-items:center; justify-content:center; gap:15px;
      background:rgba(5,5,8,0.85); color:rgba(255,138,26,0.8);
      font-size:10px; letter-spacing:3px;
    }
    .iptv-loading-overlay.hidden { display:none !important; }
    .iptv-loading-spinner {
      width:40px; height:40px; border:2px solid rgba(255,138,26,0.2);
      border-top-color:#ff8a1a; border-radius:50%;
      animation:iptv-spin 0.8s linear infinite;
    }
    @keyframes iptv-spin { to { transform:rotate(360deg); } }

    .iptv-error-overlay {
      position:absolute; inset:0; z-index:8;
      display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px;
      background:rgba(5,5,8,0.85); color:#ff3b30;
      font-size:10px; letter-spacing:2px;
    }
    .iptv-error-overlay.hidden { display:none !important; }
    #iptv-error-msg { max-width:320px; text-align:center; line-height:1.5; }

    /* ── Play overlay (uniquement en mode PAUSE) ── */
    .iptv-play-overlay {
      position:absolute; inset:0; z-index:6;
      display:flex; align-items:center; justify-content:center;
      cursor:pointer; opacity:0; transition:opacity 0.25s ease;
      pointer-events:none;
    }
    .iptv-video-area:hover .iptv-play-overlay.iptv-paused {
      opacity:1; pointer-events:auto;
    }
    /* En plein écran standard/webkit */
    :fullscreen .iptv-play-overlay { display:none !important; }
    :-webkit-full-screen .iptv-play-overlay { display:none !important; }

    .iptv-play-icon {
      font-size:56px; color:rgba(255,138,26,0.85);
      text-shadow:0 0 30px rgba(255,138,26,0.6), 0 0 60px rgba(255,138,26,0.3);
      transition:transform 0.15s ease;
    }
    .iptv-play-overlay:hover .iptv-play-icon { transform:scale(1.15); color:#ff8a1a; }

    /* ════ FULLSCREEN OVERLAY CONTROLS ════ */
    .iptv-fs-overlay {
      position:absolute; inset:0; z-index:20;
      display:flex; flex-direction:column; justify-content:space-between;
      pointer-events:none;
      opacity:0; transition:opacity 0.3s ease;
    }
    .iptv-fs-overlay.iptv-fs-visible {
      opacity:1; pointer-events:auto;
    }
    .iptv-fs-overlay.hidden { display:none !important; }

    /* Dégradés pour la lisibilité du texte */
    .iptv-fs-topbar {
      background:linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, transparent 100%);
      padding:16px 20px 40px; display:flex; align-items:center; gap:12px;
    }
    .iptv-fs-bottombar {
      background:linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%);
      padding:40px 20px 16px;
    }
    .iptv-fs-logo {
      font-size:9px; letter-spacing:3px; color:rgba(255,138,26,0.7); flex-shrink:0;
    }
    .iptv-fs-title-text {
      flex:1; font-size:13px; font-weight:bold; color:#ff8a1a;
      letter-spacing:1px; text-transform:uppercase;
      white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
    }
    .iptv-fs-btn {
      background:rgba(255,138,26,0.12); border:1px solid rgba(255,138,26,0.4);
      color:#ff8a1a; padding:6px 14px; font-family:'Courier New',monospace;
      font-size:10px; letter-spacing:1px; border-radius:3px; cursor:pointer;
      transition:all 0.15s ease; white-space:nowrap; flex-shrink:0;
    }
    .iptv-fs-btn:hover { background:rgba(255,138,26,0.3); box-shadow:0 0 12px rgba(255,138,26,0.3); }
    .iptv-fs-play-btn { font-size:18px; padding:6px 16px; }
    .iptv-fs-exit-btn { border-color:rgba(255,59,48,0.4); color:#ff6b60; }
    .iptv-fs-exit-btn:hover { background:rgba(255,59,48,0.2); box-shadow:0 0 12px rgba(255,59,48,0.3); }

    .iptv-fs-progress-row {
      display:flex; align-items:center; gap:10px; margin-bottom:10px;
    }
    .iptv-fs-controls-row {
      display:flex; align-items:center; gap:10px;
    }
    .iptv-fs-time { font-size:11px; color:rgba(255,138,26,0.8); white-space:nowrap; min-width:40px; }
    .iptv-fs-progress-bar {
      -webkit-appearance:none; appearance:none; flex:1;
      height:4px; border-radius:2px; background:rgba(255,138,26,0.25); cursor:pointer; outline:none;
    }
    .iptv-fs-vol-bar {
      -webkit-appearance:none; appearance:none;
      height:4px; width:90px; border-radius:2px; background:rgba(255,138,26,0.25); cursor:pointer; outline:none;
    }
    .iptv-fs-progress-bar::-webkit-slider-thumb,
    .iptv-fs-vol-bar::-webkit-slider-thumb {
      -webkit-appearance:none; width:14px; height:14px;
      border-radius:50%; background:#ff8a1a;
      box-shadow:0 0 8px rgba(255,138,26,0.7); cursor:pointer;
    }
    .iptv-fs-badge {
      font-size:9px; letter-spacing:2px; color:rgba(255,138,26,0.6);
      background:rgba(255,138,26,0.08); border:1px solid rgba(255,138,26,0.2);
      padding:4px 10px; border-radius:2px;
    }

    /* Fullscreen : masquer le curseur souris après inactivité */
    :fullscreen.iptv-video-area, :fullscreen .iptv-video-area,
    :-webkit-full-screen.iptv-video-area, :-webkit-full-screen .iptv-video-area {
      cursor: none !important;
    }
    :fullscreen.iptv-video-area.iptv-fs-active, :fullscreen .iptv-video-area.iptv-fs-active,
    :-webkit-full-screen.iptv-video-area.iptv-fs-active, :-webkit-full-screen .iptv-video-area.iptv-fs-active {
      cursor: default !important;
    }

    /* Assurer que la zone vidéo prend tout l'écran et garde sa disposition relative en fullscreen */
    #iptv-video-area:fullscreen, #iptv-video-area:-webkit-full-screen {
      width: 100vw !important;
      height: 100vh !important;
      background: #000 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      position: relative !important;
    }
    :fullscreen #iptv-video-area, :-webkit-full-screen #iptv-video-area {
      flex: 1 !important;
      width: 100% !important;
      height: 100% !important;
      position: relative !important;
    }

    /* ── Main controls ── */
    .iptv-controls {
      padding:6px 10px; background:rgba(0,0,0,0.6);
      border-top:1px solid rgba(255,138,26,0.2); flex-shrink:0;
    }
    .iptv-progress-row { display:flex; align-items:center; gap:8px; margin-bottom:6px; }
    .iptv-time { font-size:9px; color:rgba(255,138,26,0.7); white-space:nowrap; min-width:32px; }
    .iptv-progress-bar, .iptv-volume-bar {
      -webkit-appearance:none; appearance:none;
      height:3px; border-radius:2px; cursor:pointer; outline:none;
      background:rgba(255,138,26,0.2);
    }
    .iptv-progress-bar { flex:1; }
    .iptv-volume-bar { width:70px; }
    .iptv-progress-bar::-webkit-slider-thumb,
    .iptv-volume-bar::-webkit-slider-thumb {
      -webkit-appearance:none; width:10px; height:10px;
      border-radius:50%; background:#ff8a1a;
      box-shadow:0 0 6px rgba(255,138,26,0.6); cursor:pointer;
    }
    .iptv-controls-row { display:flex; align-items:center; justify-content:space-between; gap:10px; }
    .iptv-ctrl-left, .iptv-ctrl-right, .iptv-ctrl-center { display:flex; align-items:center; gap:6px; }
    .iptv-ctrl-btn {
      background:none; border:1px solid rgba(255,138,26,0.25); color:rgba(255,138,26,0.8);
      padding:4px 8px; border-radius:2px; cursor:pointer; font-size:12px;
      transition:all 0.15s ease; line-height:1;
    }
    .iptv-ctrl-btn:hover { background:rgba(255,138,26,0.15); color:#ff8a1a; border-color:#ff8a1a; }
    .iptv-play-pause { font-size:14px; padding:4px 10px; }
    .iptv-stream-badge {
      font-size:8px; letter-spacing:2px; color:rgba(255,138,26,0.5);
      background:rgba(255,138,26,0.05); border:1px solid rgba(255,138,26,0.15);
      padding:3px 8px; border-radius:2px;
    }
    .iptv-stream-badge.live {
      color:#ff3b30; border-color:rgba(255,59,48,0.4);
      background:rgba(255,59,48,0.08);
      animation:iptv-live-pulse 1.5s ease-in-out infinite;
    }
    @keyframes iptv-live-pulse {
      0%,100% { box-shadow:0 0 4px rgba(255,59,48,0.3); }
      50%      { box-shadow:0 0 12px rgba(255,59,48,0.6); }
    }
    .iptv-footer {
      display:flex; justify-content:space-between; padding:4px 12px;
      font-size:8px; color:rgba(255,138,26,0.35); letter-spacing:2px;
      border-top:1px solid rgba(255,138,26,0.1); flex-shrink:0;
    }
  `,document.head.appendChild(n)}function Kp(n){if(!isFinite(n)||isNaN(n))return"--:--";const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=Math.floor(n%60);return e>0?`${e}:${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`:`${t}:${String(i).padStart(2,"0")}`}async function jM(n){try{await $M();const e=window.Hls;if(!e)throw new Error("HLS.js indisponible");kn&&(kn.destroy(),kn=null),e.isSupported()?(kn=new e({enableWorker:!0,lowLatencyMode:!0}),kn.loadSource(n),kn.attachMedia(pe),kn.on(e.Events.MANIFEST_PARSED,()=>{pe.play().catch(()=>{}),Rs(),xc(),Bs("HLS LIVE",!0)}),kn.on(e.Events.ERROR,(t,i)=>{i.fatal&&Yo("Erreur HLS : "+(i.details||"inconnu"))})):pe.canPlayType("application/vnd.apple.mpegurl")&&(pe.src=n,pe.play().catch(()=>{}),Rs(),xc())}catch{Yo("Impossible de charger HLS.js")}}function xc(){var n;(n=document.getElementById("iptv-video-area"))==null||n.classList.add("iptv-video-loaded"),Rs(),p0()}function Ba(){or==null||or.classList.remove("hidden"),p0()}function Rs(){or==null||or.classList.add("hidden")}function Yo(n){Rs(),lr==null||lr.classList.remove("hidden");const e=document.getElementById("iptv-error-msg");e&&(e.textContent=n)}function p0(){lr==null||lr.classList.add("hidden")}function Bs(n,e=!1){const t=document.getElementById("iptv-stream-badge");t&&(t.textContent=n,t.classList.toggle("live",e));const i=document.getElementById("iptv-fs-badge");i&&(i.textContent=n,i.classList.toggle("live",e))}function mr(n){const e=document.getElementById("iptv-current-title");e&&(e.textContent=n.toUpperCase());const t=document.getElementById("iptv-footer-info");t&&(t.textContent="◈ "+n.toUpperCase());const i=document.getElementById("iptv-fs-title-text");i&&(i.textContent=n.toUpperCase())}async function Ki(n,e,t){if(pe){if(Dh=n,f0=e,Ba(),mr(t),kn&&(kn.destroy(),kn=null),pe.pause(),pe.removeAttribute("src"),pe.load(),e==="hls"||n.includes(".m3u8")){await jM(n);return}pe.src=n,pe.load(),xc();try{await pe.play(),Bs(e.toUpperCase()||"DIRECT")}catch{Bs("EN ATTENTE")}}}function m0(n){const e=document.getElementById("iptv-audio-zone"),t=document.getElementById("iptv-audio-select");if(!(!e||!t)){if(n.length<=1){e.classList.add("hidden");return}e.classList.remove("hidden"),t.innerHTML="",n.forEach(i=>{const s=document.createElement("option");s.value=String(i.index),s.textContent=`🎵 ${i.label}`,t.appendChild(s)}),t.value=String(_f)}}function xf(n){if(Fn=n,!Io)return;const e=Array.from(new Set(n.map(t=>t.group).filter(Boolean)));ki&&(ki.innerHTML='<option value="">Tous les groupes</option>',e.forEach(t=>{const i=document.createElement("option");i.value=t,i.textContent=t,ki.appendChild(i)})),g0(n),ar==null||ar.classList.remove("hidden")}function g0(n){Io&&(Io.innerHTML="",n.forEach(e=>{const t=Fn.indexOf(e),i=document.createElement("div");i.className="iptv-channel-item"+(t===Pi?" active":""),i.dataset.idx=String(t),i.innerHTML=`
      <img class="iptv-channel-logo" src="${e.logo||""}" alt="" onerror="this.style.display='none'"/>
      <div style="flex:1;min-width:0;">
        <div class="iptv-channel-name">${e.name}</div>
        ${e.group?`<div class="iptv-channel-group">${e.group}</div>`:""}
      </div>`,i.addEventListener("click",()=>{Pi=t,Ki(e.url,Ua(e.url),e.name),document.querySelectorAll(".iptv-channel-item").forEach(s=>s.classList.remove("active")),i.classList.add("active")}),Io.appendChild(i)}))}function Ua(n){const e=n.toLowerCase().split("?")[0];return e.endsWith(".m3u8")?"hls":e.endsWith(".mpd")?"dash":e.match(/\.(mp4|mkv|avi|mov|webm|m4v)$/)?"mp4":"direct"}function JM(){document.getElementById("iptv-header").addEventListener("mousedown",n=>{if(n.target.closest(".iptv-header-actions"))return;vf=!0;const e=lt.getBoundingClientRect();c0=n.clientX-e.left,d0=n.clientY-e.top,lt.style.transform="none",lt.style.left=e.left+"px",lt.style.top=e.top+"px",n.preventDefault()})}function KM(){document.querySelectorAll(".iptv-resize-handle").forEach(n=>{n.addEventListener("mousedown",e=>{yf=!0,bo=n.dataset.dir||"",u0=e.clientX,h0=e.clientY;const t=lt.getBoundingClientRect();Eo=t.width,So=t.height,Ph=t.left,Nh=t.top,lt.style.transform="none",lt.style.left=t.left+"px",lt.style.top=t.top+"px",e.preventDefault(),e.stopPropagation()})})}function ZM(n){if(vf){let e=n.clientX-c0,t=n.clientY-d0;const i=lt.getBoundingClientRect(),s=Math.max(0,window.innerWidth-i.width),r=Math.max(0,window.innerHeight-40);e=Math.max(0,Math.min(s,e)),t=Math.max(0,Math.min(r,t)),lt.style.left=e+"px",lt.style.top=t+"px"}if(yf){const e=n.clientX-u0,t=n.clientY-h0,i=340,s=200;let r=Eo,a=So,o=Ph,l=Nh;bo.includes("e")&&(r=Math.max(i,Eo+e)),bo.includes("s")&&(a=Math.max(s,So+t)),bo.includes("w")&&(r=Math.max(i,Eo-e),o=Ph+(Eo-r)),bo.includes("n")&&(a=Math.max(s,So-t),l=Nh+(So-a)),lt.style.width=r+"px",lt.style.height=a+"px",lt.style.left=o+"px",lt.style.top=l+"px"}}function QM(){vf=!1,yf=!1}function jr(){var t;if(!Qs||!pe)return;const n=pe.paused;Qs.textContent=n?"▶":"⏸",(t=document.getElementById("iptv-play-overlay"))==null||t.classList.toggle("iptv-paused",n);const e=document.getElementById("iptv-fs-play-btn");e&&(e.textContent=n?"▶":"⏸")}function Lo(){return!!(document.fullscreenElement||document.webkitFullscreenElement||document.mozFullScreenElement||document.msFullscreenElement)}function bc(){document.exitFullscreen?document.exitFullscreen().catch(()=>{}):document.webkitExitFullscreen?document.webkitExitFullscreen():document.mozCancelFullScreen?document.mozCancelFullScreen():document.msExitFullscreen&&document.msExitFullscreen()}function ew(){var a,o,l,c;const n=document.getElementById("iptv-video-area"),e=document.getElementById("iptv-fs-overlay");if(!e||!n)return;const t=()=>{Lo()&&(e.classList.remove("hidden"),e.classList.add("iptv-fs-visible"),n.classList.add("iptv-fs-active"),Fr&&clearTimeout(Fr),Fr=setTimeout(()=>{e.classList.remove("iptv-fs-visible"),n.classList.remove("iptv-fs-active")},3e3))};document.addEventListener("mousemove",()=>{Lo()&&t()}),n.addEventListener("mousemove",t),e.addEventListener("mousemove",t),(a=document.getElementById("iptv-fs-exit-top"))==null||a.addEventListener("click",bc),(o=document.getElementById("iptv-fs-exit-btn"))==null||o.addEventListener("click",bc),(l=document.getElementById("iptv-fs-play-btn"))==null||l.addEventListener("click",()=>{pe&&(pe.paused?pe.play().catch(()=>{}):pe.pause())}),(c=document.getElementById("iptv-fs-mute-btn"))==null||c.addEventListener("click",()=>{pe&&(pe.muted=!pe.muted,document.getElementById("iptv-fs-mute-btn").textContent=pe.muted?"🔇":"🔊",document.getElementById("iptv-mute-btn").textContent=pe.muted?"🔇":"🔊")});const i=document.getElementById("iptv-fs-volume");i==null||i.addEventListener("input",()=>{pe&&(pe.volume=parseFloat(i.value)/100,Ni&&(Ni.value=i.value))});const s=document.getElementById("iptv-fs-progress");s==null||s.addEventListener("input",()=>{!pe||!pe.duration||(pe.currentTime=parseFloat(s.value)/100*pe.duration)});const r=()=>{Lo()?(e.classList.remove("hidden"),t()):(e.classList.remove("iptv-fs-visible"),e.classList.add("hidden"),n.classList.remove("iptv-fs-active"),Fr&&(clearTimeout(Fr),Fr=null))};document.addEventListener("fullscreenchange",r),document.addEventListener("webkitfullscreenchange",r),document.addEventListener("mozfullscreenchange",r),document.addEventListener("MSFullscreenChange",r)}function tw(){var n,e,t,i,s,r,a,o,l,c,u;Qs=document.getElementById("iptv-play-btn"),Qs==null||Qs.addEventListener("click",()=>{pe&&(pe.paused?pe.play().catch(()=>{}):pe.pause())}),(n=document.getElementById("iptv-play-overlay"))==null||n.addEventListener("click",()=>{pe&&(pe.paused?pe.play().catch(()=>{}):pe.pause())}),(e=document.getElementById("iptv-stop-btn"))==null||e.addEventListener("click",()=>{pe&&(pe.pause(),pe.currentTime=0,jr())}),(t=document.getElementById("iptv-prev-btn"))==null||t.addEventListener("click",()=>{if(!Fn.length)return;Pi=(Pi-1+Fn.length)%Fn.length;const d=Fn[Pi];Ki(d.url,Ua(d.url),d.name),Zp()}),(i=document.getElementById("iptv-next-btn"))==null||i.addEventListener("click",()=>{if(!Fn.length)return;Pi=(Pi+1)%Fn.length;const d=Fn[Pi];Ki(d.url,Ua(d.url),d.name),Zp()}),js=document.getElementById("iptv-progress"),js==null||js.addEventListener("input",()=>{!pe||!pe.duration||(pe.currentTime=parseFloat(js.value)/100*pe.duration)}),Ni=document.getElementById("iptv-volume"),Ni==null||Ni.addEventListener("input",()=>{if(!pe)return;pe.volume=parseFloat(Ni.value)/100;const d=document.getElementById("iptv-fs-volume");d&&(d.value=Ni.value)}),(s=document.getElementById("iptv-mute-btn"))==null||s.addEventListener("click",()=>{pe&&(pe.muted=!pe.muted,document.getElementById("iptv-mute-btn").textContent=pe.muted?"🔇":"🔊",document.getElementById("iptv-fs-mute-btn").textContent=pe.muted?"🔇":"🔊")}),(r=document.getElementById("iptv-fs-video-btn"))==null||r.addEventListener("click",()=>{const d=document.getElementById("iptv-video-area");d&&(Lo()?bc():d.requestFullscreen?d.requestFullscreen().catch(()=>{}):d.webkitRequestFullscreen?d.webkitRequestFullscreen():d.mozRequestFullScreen?d.mozRequestFullScreen():d.msRequestFullscreen&&d.msRequestFullscreen())}),(a=document.getElementById("iptv-fullscreen-btn"))==null||a.addEventListener("click",()=>{Lo()?bc():lt.requestFullscreen?lt.requestFullscreen().catch(()=>{}):lt.webkitRequestFullscreen?lt.webkitRequestFullscreen():lt.mozRequestFullScreen?lt.mozRequestFullScreen():lt.msRequestFullscreen&&lt.msRequestFullscreen()}),(o=document.getElementById("iptv-minimize-btn"))==null||o.addEventListener("click",()=>{$d=!$d,lt.classList.toggle("iptv-minimized",$d)}),(l=document.getElementById("iptv-close-btn"))==null||l.addEventListener("click",sw),(c=document.getElementById("iptv-playlist-btn"))==null||c.addEventListener("click",()=>{ar==null||ar.classList.toggle("hidden")}),(u=document.getElementById("iptv-retry-btn"))==null||u.addEventListener("click",()=>{Dh&&Ki(Dh,f0,"Stream")}),Js=document.getElementById("iptv-audio-select"),Js==null||Js.addEventListener("change",()=>{const d=parseInt(Js.value);_f=d,pr&&(Ct==null?void 0:Ct.readyState)===WebSocket.OPEN&&Ct.send(JSON.stringify({type:"iptv_set_audio_track",path:pr,audio_track:d}))})}function Zp(){document.querySelectorAll(".iptv-channel-item").forEach(n=>{const e=parseInt(n.dataset.idx||"-1");n.classList.toggle("active",e===Pi)})}function nw(){var i;jp=document.getElementById("iptv-time-current"),Jp=document.getElementById("iptv-time-duration"),js=document.getElementById("iptv-progress"),or=document.getElementById("iptv-loading-overlay"),lr=document.getElementById("iptv-error-overlay");const n=()=>document.getElementById("iptv-fs-progress"),e=()=>document.getElementById("iptv-fs-time-cur"),t=()=>document.getElementById("iptv-fs-time-dur");pe.addEventListener("timeupdate",()=>{const s=Kp(pe.currentTime);if(jp.textContent=s,e()&&(e().textContent=s),pe.duration&&isFinite(pe.duration)){const r=String(pe.currentTime/pe.duration*100);js.value=r,n()&&(n().value=r)}}),pe.addEventListener("durationchange",()=>{const s=isFinite(pe.duration)?Kp(pe.duration):"∞ LIVE";Jp.textContent=s,t()&&(t().textContent=s)}),pe.addEventListener("play",jr),pe.addEventListener("pause",jr),pe.addEventListener("playing",jr),pe.addEventListener("error",()=>{Yo("Impossible de lire ce média"),Bs("ERREUR"),jr()}),pe.addEventListener("loadstart",()=>{Ba(),jr()}),pe.addEventListener("canplay",()=>{Rs(),xc()}),pe.addEventListener("waiting",Ba),(i=document.getElementById("iptv-play-overlay"))==null||i.classList.add("iptv-paused")}function iw(){lt.classList.remove("hidden")}function sw(){lt.classList.add("hidden"),pe&&!pe.paused&&pe.pause()}function rw(){var e,t;(e=document.getElementById("iptv-open-file-btn"))==null||e.addEventListener("click",()=>ys==null?void 0:ys.click()),ys=document.getElementById("iptv-file-input"),ys==null||ys.addEventListener("change",()=>{var a;const i=(a=ys.files)==null?void 0:a[0];if(!i)return;const s=i.name.substring(i.name.lastIndexOf(".")).toLowerCase();if([".m3u",".m3u8",".xspf",".pls"].includes(s)){const o=new FileReader;o.onload=l=>{var u;const c=(u=l.target)==null?void 0:u.result;s===".m3u"||s===".m3u8"?(xf(v0(c)),mr(i.name),Bs("IPTV")):(Ct==null?void 0:Ct.readyState)===WebSocket.OPEN&&Ct.send(JSON.stringify({type:"iptv_parse_m3u",path:i.name}))},o.readAsText(i)}else{const o=i.path||"";if(o&&(Ct==null?void 0:Ct.readyState)===WebSocket.OPEN)Ba(),pr=o,mr(i.name),Ct.send(JSON.stringify({type:"iptv_open_file",path:o}));else{const l=URL.createObjectURL(i);Ki(l,Ua(i.name),i.name),Bs(s.toUpperCase().replace(".","")),m0([])}}}),(t=document.getElementById("iptv-load-url-btn"))==null||t.addEventListener("click",()=>{const i=Ai==null?void 0:Ai.value.trim();i&&em(i)}),Ai==null||Ai.addEventListener("keydown",i=>{i.key==="Enter"&&Ai.value.trim()&&em(Ai.value.trim())}),ki=document.getElementById("iptv-group-filter"),ki==null||ki.addEventListener("change",()=>{const i=ki.value;g0(i?Fn.filter(s=>s.group===i):Fn)});const n=document.getElementById("iptv-drop-zone");n.addEventListener("dragover",i=>{i.preventDefault(),n.classList.add("drag-over")}),n.addEventListener("dragleave",()=>n.classList.remove("drag-over")),n.addEventListener("drop",i=>{var r;i.preventDefault(),n.classList.remove("drag-over");const s=(r=i.dataTransfer)==null?void 0:r.files[0];s&&Qp(s)}),lt.addEventListener("dragover",i=>i.preventDefault()),lt.addEventListener("drop",i=>{var r;i.preventDefault();const s=(r=i.dataTransfer)==null?void 0:r.files[0];s&&Qp(s)})}function Qp(n){const e=n.name.substring(n.name.lastIndexOf(".")).toLowerCase();if([".m3u",".m3u8",".xspf",".pls"].includes(e)){const t=new FileReader;t.onload=i=>{var s;(e===".m3u"||e===".m3u8")&&(xf(v0((s=i.target)==null?void 0:s.result)),mr(n.name))},t.readAsText(n)}else{const t=n.path||"";t&&(Ct==null?void 0:Ct.readyState)===WebSocket.OPEN?(Ba(),pr=t,mr(n.name),Ct.send(JSON.stringify({type:"iptv_open_file",path:t}))):Ki(URL.createObjectURL(n),Ua(n.name),n.name)}}function em(n){var i;const e=n.toLowerCase().split("?")[0];[".m3u",".m3u8",".xspf",".pls"].some(s=>e.endsWith(s))&&(Ct==null?void 0:Ct.readyState)===WebSocket.OPEN?(Ba(),mr("Chargement playlist..."),Ct.send(JSON.stringify({type:"iptv_parse_url",url:n}))):(pr="",Ki(n,Ua(n),((i=n.split("/").pop())==null?void 0:i.split("?")[0])||"Stream"))}function v0(n){const e=[],t=n.split(/\r?\n/);let i=0;for(;i<t.length;){const s=t[i].trim();if(s.startsWith("#EXTINF")){const r=s.substring(s.indexOf(":")+1);let a="",o="",l="";if(r.includes(",")){const[c,...u]=r.split(",");a=u.join(",").trim();const d=c.match(/tvg-logo="([^"]*)"/),f=c.match(/group-title="([^"]*)"/);d&&(o=d[1]),f&&(l=f[1])}for(i++;i<t.length&&(!t[i].trim()||t[i].trim().startsWith("#"));)i++;if(i<t.length){const c=t[i].trim();c&&e.push({name:a||c,url:c,logo:o,group:l})}}i++}return e}function aw(n){var e;if(n.type==="iptv_open")return iw(),!0;if(n.type==="iptv_stream_ready"){Rs(),pr=n.local_path||pr,_f=n.audio_track??0,Ki(n.url,n.stream_type||"mp4",n.name||"Vidéo");const t=n.ffmpeg_available!==!1,i=n.video_codec||"";return Bs(t?`${i.toUpperCase()} → AAC`:i.toUpperCase()),n.audio_tracks&&!n.audio_track_changed&&(m0(n.audio_tracks),Js&&(Js.value="0")),!0}return n.type==="iptv_playlist"?(Rs(),n.success&&((e=n.channels)==null?void 0:e.length)>0?(xf(n.channels),mr(n.source_name||"Playlist IPTV"),Bs(`IPTV — ${n.channels.length} CH.`)):Yo(n.error||"Aucune chaîne trouvée"),!0):n.type==="iptv_direct_stream"?(Ki(n.url,n.stream_type||"direct",n.name||"Stream"),!0):n.type==="iptv_playlist_error"?(Rs(),Yo(n.error||"Erreur playlist"),!0):!1}function ow(n){if(Ct=n,YM(),lt=document.getElementById("iptv-panel"),!lt){console.error("[IPTV] Panel introuvable");return}lt.innerHTML=qM(),pe=document.getElementById("iptv-video"),ar=document.getElementById("iptv-playlist-drawer"),Io=document.getElementById("iptv-channels-list"),Ai=document.getElementById("iptv-url-input"),Ni=document.getElementById("iptv-volume"),Qs=document.getElementById("iptv-play-btn"),ki=document.getElementById("iptv-group-filter"),pe&&(pe.volume=.8),nw(),JM(),KM(),tw(),rw(),ew(),document.addEventListener("mousemove",ZM),document.addEventListener("mouseup",QM),console.log("[IPTV] Lecteur JARVIS v2 initialisé ✔ (serveur HTTP sur port 8766)")}function lw(n){Ct=n}let Ro=null,_n=null,Gn=[],Bh="all",lc="",Fl=!1,tm=0,nm=0;function cw(n){_n=n;const e=document.getElementById("ha-panel"),t=document.getElementById("ha-panel-drag-handle"),i=document.getElementById("ha-panel-close-btn"),s=document.getElementById("ha-refresh-btn"),r=document.getElementById("ha-search-input"),a=document.getElementById("ha-toggle-btn"),o=document.getElementById("ha-voice-alias-modal"),l=document.getElementById("ha-voice-modal-close-btn"),c=document.getElementById("ha-voice-modal-cancel-btn"),u=document.getElementById("ha-voice-modal-save-btn"),d=document.getElementById("ha-voice-alias-input");if(l==null||l.addEventListener("click",Mo),c==null||c.addEventListener("click",Mo),u==null||u.addEventListener("click",sm),d==null||d.addEventListener("keydown",g=>{g.key==="Enter"&&sm(),g.key==="Escape"&&Mo()}),o==null||o.addEventListener("click",g=>{g.target===o&&Mo()}),!e)return;const f=localStorage.getItem("ha-panel-left"),p=localStorage.getItem("ha-panel-top");if(f&&p){let g=parseFloat(f),m=parseFloat(p);const h=Math.max(0,window.innerWidth-300),x=Math.max(0,window.innerHeight-80);g=Math.max(0,Math.min(h,g)),m=Math.max(0,Math.min(x,m)),e.style.transform="none",e.style.left=g+"px",e.style.top=m+"px"}t&&(t.addEventListener("mousedown",g=>{if(g.target.closest(".ha-panel-controls"))return;Fl=!0;const m=e.getBoundingClientRect();tm=g.clientX-m.left,nm=g.clientY-m.top,e.style.transform="none",e.style.left=m.left+"px",e.style.top=m.top+"px",g.preventDefault()}),document.addEventListener("mousemove",g=>{if(Fl){let m=g.clientX-tm,h=g.clientY-nm;const x=e.getBoundingClientRect(),E=Math.max(0,window.innerWidth-x.width),_=Math.max(0,window.innerHeight-40);m=Math.max(0,Math.min(E,m)),h=Math.max(0,Math.min(_,h)),e.style.left=m+"px",e.style.top=h+"px"}}),document.addEventListener("mouseup",()=>{Fl&&(Fl=!1,localStorage.setItem("ha-panel-left",e.style.left),localStorage.setItem("ha-panel-top",e.style.top))})),i&&i.addEventListener("click",()=>{e.classList.add("hidden"),a&&(a.setAttribute("aria-pressed","false"),a.classList.remove("active"))}),s&&s.addEventListener("click",()=>{rm()}),r&&r.addEventListener("input",g=>{lc=g.target.value.toLowerCase(),Uh()});const v=document.querySelectorAll(".ha-tab-btn");v.forEach(g=>{g.addEventListener("click",()=>{v.forEach(m=>m.classList.remove("active")),g.classList.add("active"),Bh=g.getAttribute("data-category")||"all",Uh()})}),rm()}function im(n){const e=document.querySelector(".ha-status-label");if(n.type==="ha_states")n.success&&Array.isArray(n.states)?(Gn=n.states,e&&(e.textContent=`SYS_STATUS // CONNECTED // ${n.states.length} CAPTEURS ET APPAREILS CONNECTES`),Uh(),gw()):(pw("ERREUR DE LECTURE DES ÉTATS"),e&&(e.textContent="SYS_STATUS // DESACTIVER // HOME ASSISTANT NON DISPONIBLE"));else if(n.type==="ha_state_changed"){if(n.entity_id&&n.state){const t=Gn.findIndex(i=>i.entity_id===n.entity_id);t!==-1?Gn[t]=n.state:Gn.push(n.state),am(n.state),om(n.state)}}else if(n.type==="ha_service_result"){if(n.success&&n.entity_id&&n.state){const t=Gn.findIndex(i=>i.entity_id===n.entity_id);t!==-1&&(Gn[t]=n.state),am(n.state),om(n.state)}}else n.type==="ha_voice_alias_saved"&&(n.success?(Mo(),uw(n.alias,n.category||"lumieres")):alert("Erreur lors de l'enregistrement de la commande vocale: "+(n.error||"")))}function dw(n,e,t){Ro={id:n,domain:e,name:t};const i=document.getElementById("ha-voice-alias-modal"),s=document.getElementById("ha-voice-device-icon"),r=document.getElementById("ha-voice-device-name"),a=document.getElementById("ha-voice-device-id"),o=document.getElementById("ha-voice-alias-input"),l=document.getElementById("ha-voice-hint");if(!i)return;const c=Gn.find(f=>f.entity_id===n),u=nl(n,(c==null?void 0:c.state)||"",t);s&&(s.textContent=u),r&&(r.textContent=t),a&&(a.textContent=n);let d=t.toLowerCase().replace(/^lumi[eèé]re\s+/i,"").replace(/^prise\s+/i,"").replace(/^capteur\s+/i,"").replace(/^interrupteur\s+/i,"").replace(/^lampe\s+/i,"").replace(/[^a-zA-Z0-9àâäéèêëîïôöùûüç\s-]/g,"").trim();o&&(o.value=d),l&&(e==="light"?l.innerHTML=`Exemple d'instruction : <em>"Jarvis, allume ${d||"[mot-clé]"}"</em> ou <em>"Jarvis, éteins ${d||"[mot-clé]"}"</em>.`:e==="switch"||e==="input_boolean"||e==="valve"?l.innerHTML=`Exemple d'instruction : <em>"Jarvis, allume la prise ${d||"[mot-clé]"}"</em> ou <em>"Jarvis, coupe ${d||"[mot-clé]"}"</em>.`:e==="sensor"||e==="binary_sensor"||e==="climate"?l.innerHTML=`Exemple d'instruction : <em>"Jarvis, quelle est la température du ${d||"[mot-clé]"} ?"</em>`:l.innerHTML=`Exemple d'instruction : <em>"Jarvis, active ${d||"[mot-clé]"}"</em>.`),i.classList.remove("hidden"),i.style.display="flex",setTimeout(()=>o==null?void 0:o.focus(),50)}function Mo(){const n=document.getElementById("ha-voice-alias-modal");n&&(n.classList.add("hidden"),n.style.display="none"),Ro=null}function sm(){if(!Ro||!_n||_n.readyState!==WebSocket.OPEN){(!_n||_n.readyState!==WebSocket.OPEN)&&alert("Connexion avec JARVIS perdue. Veuillez patienter.");return}const n=document.getElementById("ha-voice-alias-input"),e=n==null?void 0:n.value.trim().toLowerCase();if(!e){alert("Veuillez saisir un mot-clé vocal (ex: salon, cuisine, bureau).");return}_n.send(JSON.stringify({type:"ha_add_voice_alias",entity_id:Ro.id,domain:Ro.domain,alias:e}))}function uw(n,e){let t=`allume ${n}`;e==="capteurs"?t=`température du ${n}`:e==="prises"&&(t=`allume la prise ${n}`);const i=document.getElementById("nemotron-toast");i&&(i.textContent=`✔ COMMANDE VOCALE AJOUTÉE : Dites "Jarvis, ${t}" !`,i.className="nemotron-toast-show",setTimeout(()=>{i.className=""},5e3))}function rm(){if(!_n||_n.readyState!==WebSocket.OPEN)return;const n=document.getElementById("ha-entities-grid");n&&(n.innerHTML='<div class="ha-loading-msg">SYNCHRONISATION AVEC HOME ASSISTANT EN COURS...</div>'),_n.send(JSON.stringify({type:"ha_get_states"}))}function Ec(n,e,t,i){!_n||_n.readyState!==WebSocket.OPEN||_n.send(JSON.stringify({type:"ha_call_service",domain:n,service:e,entity_id:t,service_data:i}))}function nl(n,e,t){const i=n.split(".")[0],s=t.toLowerCase();switch(i){case"light":return"💡";case"switch":return"🔌";case"valve":return"🚰";case"fan":return"🌀";case"vacuum":return"🧹";case"climate":return"❄️";case"binary_sensor":return s.includes("mouvement")||s.includes("motion")||s.includes("presence")?"🚶":s.includes("porte")||s.includes("fenetre")||s.includes("door")||s.includes("window")?"🚪":"🛡️";case"sensor":return s.includes("temp")?"🌡️":s.includes("humi")?"💧":s.includes("batterie")||s.includes("battery")?"🔋":s.includes("puissance")||s.includes("power")||s.includes("energie")||s.includes("energy")?"⚡":s.includes("lux")||s.includes("luminosite")||s.includes("light")?"☀️":"📊";default:return"⚙️"}}function hw(n){const e=n.split(".")[0];return e==="light"?"light":e==="switch"||e==="input_boolean"||e==="valve"?"switch":e==="sensor"||e==="binary_sensor"||e==="climate"?"sensor":e==="fan"?"fan":e==="vacuum"?"vacuum":"other"}function ad(n){let e=n.state;if(e==="on")return"ACTIF";if(e==="off")return"INACTIF";if(e==="open")return"OUVERT";if(e==="closed")return"FERMÉ";if(e==="unavailable")return"HORS LIGNE";const t=n.attributes.unit_of_measurement;return t?`${e} ${t}`:e.toUpperCase()}function fw(n){const e=n.state==="on"||n.state==="open",t=n.attributes.friendly_name||n.entity_id,i=nl(n.entity_id,n.state,t),s=n.entity_id.split(".")[0],r=ad(n),o=!!il()[n.entity_id];let l="";return s==="light"||s==="switch"||s==="input_boolean"||s==="valve"?l=`
      <label class="ha-switch">
        <input type="checkbox" class="ha-toggle-input" data-entity="${n.entity_id}" data-domain="${s}" ${e?"checked":""}>
        <span class="ha-slider"></span>
      </label>
    `:s==="vacuum"?l=`
      <div class="ha-card-actions">
        ${n.state==="docked"||n.state==="idle"?`<button class="ha-action-btn vacuum-btn" data-action="start" data-entity="${n.entity_id}">DÉMARRER</button>`:`<button class="ha-action-btn vacuum-btn" data-action="return_to_base" data-entity="${n.entity_id}">RETOUR BASE</button>`}
      </div>
    `:s==="fan"&&(l=`
      <label class="ha-switch">
        <input type="checkbox" class="ha-toggle-input" data-entity="${n.entity_id}" data-domain="${s}" ${e?"checked":""}>
        <span class="ha-slider"></span>
      </label>
    `),`
    <div class="ha-entity-card domain-${s} ${e?"state-on":""}" id="ha-card-${n.entity_id.replace(/\./g,"-")}">
      <div class="ha-entity-top">
        <div class="ha-entity-info">
          <span class="ha-entity-name" title="${t}">${t}</span>
          <span class="ha-entity-domain" title="${n.entity_id}">${n.entity_id}</span>
        </div>
        <div class="ha-entity-top-actions">
          <button class="ha-voice-alias-btn" data-entity="${n.entity_id}" data-domain="${s}" data-name="${t}" title="Assigner un mot-clé vocal pour JARVIS (ex: 'salon')">➕</button>
          <button class="ha-pin-btn ${o?"active":""}" data-entity="${n.entity_id}" title="Épingler sur l'interface">📌</button>
          <div class="ha-entity-icon-wrapper" title="${s}">
            ${i}
          </div>
        </div>
      </div>
      <div class="ha-entity-middle">
        <span class="ha-entity-state" title="${r}">${r}</span>
        <div class="ha-entity-control">
          ${l}
        </div>
      </div>
    </div>
  `}function Uh(){const n=document.getElementById("ha-entities-grid");if(!n)return;let e=Gn;if(Bh!=="all"&&(e=Gn.filter(t=>hw(t.entity_id)===Bh)),lc&&(e=e.filter(t=>{const i=(t.attributes.friendly_name||"").toLowerCase(),s=t.entity_id.toLowerCase();return i.includes(lc)||s.includes(lc)})),e.length===0){n.innerHTML='<div class="ha-empty-msg">AUCUN APPAREIL TROUVÉ POUR CE FILTRE</div>';return}e.sort((t,i)=>{const s=(t.attributes.friendly_name||t.entity_id).toLowerCase(),r=(i.attributes.friendly_name||i.entity_id).toLowerCase();return s.localeCompare(r)}),n.innerHTML=e.map(t=>fw(t)).join(""),y0(n)}function am(n){const e=`ha-card-${n.entity_id.replace(/\./g,"-")}`,t=document.getElementById(e);if(!t)return;const i=n.state==="on"||n.state==="open",s=n.attributes.friendly_name||n.entity_id,r=nl(n.entity_id,n.state,s),a=ad(n);t.className=`ha-entity-card domain-${n.entity_id.split(".")[0]} ${i?"state-on":""}`;const o=t.querySelector(".ha-entity-icon-wrapper");o&&(o.textContent=r);const l=t.querySelector(".ha-entity-state");l&&(l.textContent=a);const c=t.querySelector(".ha-toggle-input");if(c&&(c.checked=i),n.entity_id.split(".")[0]==="vacuum"){const d=n.state==="docked"||n.state==="idle",f=t.querySelector(".ha-entity-control");if(f){f.innerHTML=`
        <div class="ha-card-actions">
          ${d?`<button class="ha-action-btn vacuum-btn" data-action="start" data-entity="${n.entity_id}">DÉMARRER</button>`:`<button class="ha-action-btn vacuum-btn" data-action="return_to_base" data-entity="${n.entity_id}">RETOUR BASE</button>`}
        </div>
      `;const p=f.querySelector(".vacuum-btn");p&&p.addEventListener("click",()=>{const v=p.getAttribute("data-entity")||"",g=p.getAttribute("data-action")||"";Ec("vacuum",g,v)})}}}function y0(n){n.querySelectorAll(".ha-toggle-input").forEach(e=>{e.addEventListener("change",t=>{const i=t.target,s=i.getAttribute("data-entity")||"",r=i.getAttribute("data-domain")||"";let a=i.checked?"turn_on":"turn_off";r==="valve"&&(a=i.checked?"open_valve":"close_valve"),Ec(r,a,s)})}),n.querySelectorAll(".vacuum-btn").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-entity")||"",i=e.getAttribute("data-action")||"";Ec("vacuum",i,t)})}),n.querySelectorAll(".ha-pin-btn").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-entity")||"";e.classList.contains("active")?x0(t):yw(t)})}),n.querySelectorAll(".ha-voice-alias-btn").forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation();const i=e.getAttribute("data-entity")||"",s=e.getAttribute("data-domain")||"",r=e.getAttribute("data-name")||"";dw(i,s,r)})})}function pw(n){const e=document.getElementById("ha-entities-grid");e&&(e.innerHTML=`<div class="ha-empty-msg" style="color: #ff3366; border-color: rgba(255,51,102,0.3)">❌ ${n}</div>`)}function mw(n){_n=n}function il(){try{const n=localStorage.getItem("ha-pinned-positions");return n?JSON.parse(n):{}}catch{return{}}}function bf(n){localStorage.setItem("ha-pinned-positions",JSON.stringify(n))}function gw(){document.querySelectorAll(".ha-floating-widget").forEach(e=>e.remove());const n=il();for(const e in n){const t=Gn.find(i=>i.entity_id===e);t&&_0(t,n[e])}}function _0(n,e){const t=document.getElementById(`ha-float-${n.entity_id.replace(/\./g,"-")}`);t&&t.remove();const i=n.state==="on"||n.state==="open",s=n.attributes.friendly_name||n.entity_id,r=nl(n.entity_id,n.state,s),a=n.entity_id.split(".")[0],o=ad(n);let l="";a==="light"||a==="switch"||a==="input_boolean"||a==="valve"?l=`
      <label class="ha-switch">
        <input type="checkbox" class="ha-toggle-input" data-entity="${n.entity_id}" data-domain="${a}" ${i?"checked":""}>
        <span class="ha-slider"></span>
      </label>
    `:a==="vacuum"?l=`
      <div class="ha-card-actions">
        ${n.state==="docked"||n.state==="idle"?`<button class="ha-action-btn vacuum-btn" data-action="start" data-entity="${n.entity_id}">DÉMARRER</button>`:`<button class="ha-action-btn vacuum-btn" data-action="return_to_base" data-entity="${n.entity_id}">RETOUR BASE</button>`}
      </div>
    `:a==="fan"&&(l=`
      <label class="ha-switch">
        <input type="checkbox" class="ha-toggle-input" data-entity="${n.entity_id}" data-domain="${a}" ${i?"checked":""}>
        <span class="ha-slider"></span>
      </label>
    `);const c=document.createElement("div");c.id=`ha-float-${n.entity_id.replace(/\./g,"-")}`,c.className=`ha-entity-card ha-floating-widget domain-${a} ${i?"state-on":""}`,c.style.position="absolute",c.style.left=e.left,c.style.top=e.top,c.style.width="230px",c.style.zIndex="400",c.style.cursor="grab",c.innerHTML=`
    <div class="ha-entity-top">
      <div class="ha-entity-info">
        <span class="ha-entity-name" title="${s}">${s}</span>
        <span class="ha-entity-domain">${n.entity_id}</span>
      </div>
      <div style="display: flex; align-items: center; gap: 8px;">
        <button class="ha-pin-btn active" data-entity="${n.entity_id}" title="Désépingler">📌</button>
        <div class="ha-entity-icon-wrapper">
          ${r}
        </div>
      </div>
    </div>
    <div class="ha-entity-middle">
      <span class="ha-entity-state">${o}</span>
      <div class="ha-entity-control">
        ${l}
      </div>
    </div>
  `,document.body.appendChild(c),vw(c,n.entity_id),y0(c);const u=c.querySelector(".ha-pin-btn");u&&u.addEventListener("click",()=>{x0(n.entity_id)})}function vw(n,e){let t=!1,i=0,s=0;n.addEventListener("mousedown",r=>{if(r.target.closest(".ha-toggle-input, .ha-action-btn, .ha-pin-btn, .ha-slider"))return;t=!0,n.style.cursor="grabbing";const a=n.getBoundingClientRect();i=r.clientX-a.left,s=r.clientY-a.top,n.style.transform="none",n.style.left=a.left+"px",n.style.top=a.top+"px",n.style.margin="0",r.preventDefault()}),document.addEventListener("mousemove",r=>{if(t){let a=r.clientX-i,o=r.clientY-s;const l=window.innerWidth-n.offsetWidth,c=window.innerHeight-n.offsetHeight;a=Math.max(0,Math.min(l,a)),o=Math.max(0,Math.min(c,o)),n.style.left=a+"px",n.style.top=o+"px"}}),document.addEventListener("mouseup",()=>{if(t){t=!1,n.style.cursor="grab";const r=il();r[e]={left:n.style.left,top:n.style.top},bf(r)}})}function x0(n){const e=il();delete e[n],bf(e);const t=document.getElementById(`ha-float-${n.replace(/\./g,"-")}`);t&&t.remove();const i=document.getElementById(`ha-card-${n.replace(/\./g,"-")}`);if(i){const s=i.querySelector(".ha-pin-btn");s&&s.classList.remove("active")}}function yw(n){const e=il();if(e[n])return;const t=`${window.innerWidth/2-115}px`,i=`${window.innerHeight/2-50}px`;e[n]={left:t,top:i},bf(e);const s=Gn.find(a=>a.entity_id===n);s&&_0(s,{left:t,top:i});const r=document.getElementById(`ha-card-${n.replace(/\./g,"-")}`);if(r){const a=r.querySelector(".ha-pin-btn");a&&a.classList.add("active")}}function om(n){const e=`ha-float-${n.entity_id.replace(/\./g,"-")}`,t=document.getElementById(e);if(!t)return;const i=n.state==="on"||n.state==="open",s=n.attributes.friendly_name||n.entity_id,r=nl(n.entity_id,n.state,s),a=ad(n);t.className=`ha-entity-card ha-floating-widget domain-${n.entity_id.split(".")[0]} ${i?"state-on":""}`;const o=t.querySelector(".ha-entity-icon-wrapper");o&&(o.textContent=r);const l=t.querySelector(".ha-entity-state");l&&(l.textContent=a);const c=t.querySelector(".ha-toggle-input");if(c&&(c.checked=i),n.entity_id.split(".")[0]==="vacuum"){const d=n.state==="docked"||n.state==="idle",f=t.querySelector(".ha-entity-control");if(f){f.innerHTML=`
        <div class="ha-card-actions">
          ${d?`<button class="ha-action-btn vacuum-btn" data-action="start" data-entity="${n.entity_id}">DÉMARRER</button>`:`<button class="ha-action-btn vacuum-btn" data-action="return_to_base" data-entity="${n.entity_id}">RETOUR BASE</button>`}
        </div>
      `;const p=f.querySelector(".vacuum-btn");p&&p.addEventListener("click",()=>{const v=p.getAttribute("data-entity")||"",g=p.getAttribute("data-action")||"";Ec("vacuum",g,v)})}}}const _w=[{name:"LibreOffice",icon:"📄",desc:"Suite bureautique complète (Writer, Calc, Impress)",pkg:"libreoffice",cat:"bureautique",size:"~350 Mo"},{name:"Thunderbird",icon:"📧",desc:"Client mail et agenda Mozilla",pkg:"thunderbird",cat:"bureautique",size:"~80 Mo"},{name:"Calibre",icon:"📚",desc:"Gestionnaire de bibliothèque eBooks",pkg:"calibre",cat:"bureautique",size:"~150 Mo"},{name:"Okular",icon:"📰",desc:"Visionneuse PDF universelle (KDE)",pkg:"okular",cat:"bureautique",size:"~30 Mo"},{name:"Evince",icon:"📃",desc:"Lecteur PDF léger (GNOME)",pkg:"evince",cat:"bureautique",size:"~10 Mo"},{name:"GnuCash",icon:"💰",desc:"Logiciel de comptabilité personnelle",pkg:"gnucash",cat:"bureautique",size:"~80 Mo"},{name:"Xournalpp",icon:"✏️",desc:"Prise de notes manuscrites & PDF annotator",pkg:"xournalpp",cat:"bureautique",size:"~20 Mo"},{name:"VLC",icon:"🎬",desc:"Lecteur multimédia universel",pkg:"vlc",cat:"media",size:"~50 Mo"},{name:"GIMP",icon:"🎨",desc:"Éditeur d'images avancé",pkg:"gimp",cat:"media",size:"~200 Mo"},{name:"Inkscape",icon:"🖊️",desc:"Éditeur graphique vectoriel SVG",pkg:"inkscape",cat:"media",size:"~100 Mo"},{name:"Audacity",icon:"🎵",desc:"Éditeur audio multipiste",pkg:"audacity",cat:"media",size:"~30 Mo"},{name:"Kdenlive",icon:"🎞️",desc:"Éditeur vidéo non-linéaire",pkg:"kdenlive",cat:"media",size:"~200 Mo"},{name:"OBS Studio",icon:"📹",desc:"Enregistrement et streaming live",pkg:"obs-studio",cat:"media",size:"~80 Mo"},{name:"Shotcut",icon:"✂️",desc:"Éditeur vidéo simple et puissant",pkg:"shotcut",cat:"media",size:"~100 Mo"},{name:"Krita",icon:"🖌️",desc:"Peinture numérique professionnelle",pkg:"krita",cat:"media",size:"~150 Mo"},{name:"Blender",icon:"🧊",desc:"Modélisation 3D, animation, rendu",pkg:"blender",cat:"media",size:"~300 Mo"},{name:"HandBrake",icon:"📼",desc:"Convertisseur vidéo open-source",pkg:"handbrake",cat:"media",size:"~50 Mo"},{name:"Rhythmbox",icon:"🎶",desc:"Lecteur et organisateur de musique",pkg:"rhythmbox",cat:"media",size:"~20 Mo"},{name:"Firefox",icon:"🦊",desc:"Navigateur web rapide et sécurisé",pkg:"firefox",cat:"internet",size:"~80 Mo"},{name:"Chromium",icon:"🌐",desc:"Navigateur open-source Google",pkg:"chromium-browser",cat:"internet",size:"~100 Mo"},{name:"Brave",icon:"🦁",desc:"Navigateur respectueux de la vie privée (anti-pub)",pkg:"brave-browser",cat:"internet",size:"~100 Mo",script:"apt-get install -y curl && curl -fsSLo /usr/share/keyrings/brave-browser-archive-keyring.gpg https://brave-browser-apt-release.s3.brave.com/brave-browser-archive-keyring.gpg && echo 'deb [signed-by=/usr/share/keyrings/brave-browser-archive-keyring.gpg arch=amd64] https://brave-browser-apt-release.s3.brave.com/ stable main' | tee /etc/apt/sources.list.d/brave-browser-release.list && apt-get update && apt-get install -y brave-browser && sed -i 's/^Exec=/Exec=env --no-sandbox /' /usr/share/applications/brave-browser.desktop"},{name:"qBittorrent",icon:"⬇️",desc:"Client BitTorrent avancé",pkg:"qbittorrent",cat:"internet",size:"~20 Mo"},{name:"Transmission",icon:"📡",desc:"Client BitTorrent léger",pkg:"transmission-gtk",cat:"internet",size:"~10 Mo"},{name:"FileZilla",icon:"📤",desc:"Client FTP/SFTP",pkg:"filezilla",cat:"internet",size:"~20 Mo"},{name:"Telegram",icon:"✈️",desc:"Messagerie Telegram Desktop",pkg:"telegram-desktop",cat:"internet",size:"~60 Mo"},{name:"Discord",icon:"🎙️",desc:"Chat, voix et communautés gaming",pkg:"discord",cat:"internet",size:"~80 Mo"},{name:"Zoom",icon:"📷",desc:"Visioconférence Zoom",pkg:"zoom",cat:"internet",size:"~100 Mo"},{name:"Remmina",icon:"🖥️",desc:"Bureau à distance (RDP, VNC, SSH)",pkg:"remmina",cat:"internet",size:"~20 Mo"},{name:"Wireshark",icon:"🦈",desc:"Analyseur de paquets réseau",pkg:"wireshark",cat:"internet",size:"~50 Mo"},{name:"VS Code",icon:"💻",desc:"Éditeur de code Microsoft",pkg:"code",cat:"developpement",size:"~300 Mo"},{name:"Git",icon:"🔀",desc:"Gestionnaire de versions",pkg:"git",cat:"developpement",size:"~5 Mo"},{name:"Python 3 + pip",icon:"🐍",desc:"Langage Python + pip",pkg:"python3 python3-pip",cat:"developpement",size:"~30 Mo"},{name:"Node.js + npm",icon:"🟩",desc:"Runtime JavaScript",pkg:"nodejs npm",cat:"developpement",size:"~50 Mo"},{name:"Docker CLI",icon:"🐳",desc:"Outil Docker en ligne de commande",pkg:"docker.io",cat:"developpement",size:"~80 Mo"},{name:"DBeaver",icon:"🗄️",desc:"Outil universel de base de données",pkg:"dbeaver-ce",cat:"developpement",size:"~200 Mo"},{name:"MySQL Workbench",icon:"🐬",desc:"Interface graphique MySQL",pkg:"mysql-workbench",cat:"developpement",size:"~100 Mo"},{name:"Geany",icon:"📝",desc:"Éditeur de texte / IDE léger",pkg:"geany",cat:"developpement",size:"~10 Mo"},{name:"Meld",icon:"🔍",desc:"Outil de comparaison de fichiers",pkg:"meld",cat:"developpement",size:"~10 Mo"},{name:"7-Zip",icon:"🗜️",desc:"Archiveur fichiers multi-formats",pkg:"p7zip-full",cat:"outils",size:"~5 Mo"},{name:"Htop",icon:"📊",desc:"Moniteur de processus interactif",pkg:"htop",cat:"outils",size:"~1 Mo"},{name:"Timeshift",icon:"⏱️",desc:"Sauvegarde et restauration système",pkg:"timeshift",cat:"outils",size:"~10 Mo"},{name:"KeePassXC",icon:"🔐",desc:"Gestionnaire de mots de passe",pkg:"keepassxc",cat:"outils",size:"~30 Mo"},{name:"Gparted",icon:"💾",desc:"Gestionnaire de partitions de disque",pkg:"gparted",cat:"outils",size:"~10 Mo"},{name:"Bleachbit",icon:"🧹",desc:"Nettoyeur système (comme CCleaner)",pkg:"bleachbit",cat:"outils",size:"~10 Mo"},{name:"Flameshot",icon:"📸",desc:"Capture d'écran avancée",pkg:"flameshot",cat:"outils",size:"~5 Mo"},{name:"Stacer",icon:"⚡",desc:"Optimiseur et moniteur système Linux",pkg:"stacer",cat:"outils",size:"~50 Mo"},{name:"Gufw",icon:"🔥",desc:"Interface graphique pare-feu UFW",pkg:"gufw",cat:"outils",size:"~5 Mo"},{name:"ClamAV",icon:"🛡️",desc:"Antivirus open-source + interface graphique",pkg:"clamav clamtk",cat:"outils",size:"~20 Mo"},{name:"Nmap",icon:"🔭",desc:"Scanner réseau et sécurité",pkg:"nmap",cat:"outils",size:"~5 Mo"},{name:"VirtualBox",icon:"📦",desc:"Virtualisation de systèmes d'exploitation",pkg:"virtualbox",cat:"outils",size:"~200 Mo"},{name:"Neofetch",icon:"🖥️",desc:"Affiche les infos système en beauté",pkg:"neofetch",cat:"outils",size:"~1 Mo"},{name:"Steam",icon:"🎮",desc:"Plateforme de jeux Steam",pkg:"steam",cat:"jeux",size:"~100 Mo"},{name:"Lutris",icon:"🕹️",desc:"Gestionnaire de jeux (Wine, GOG, Epic...)",pkg:"lutris",cat:"jeux",size:"~50 Mo"},{name:"Supertux",icon:"🐧",desc:"Jeu de plateformes (comme Mario Bros)",pkg:"supertux",cat:"jeux",size:"~40 Mo"},{name:"SuperTuxKart",icon:"🏎️",desc:"Jeu de kart open-source fun",pkg:"supertuxkart",cat:"jeux",size:"~250 Mo"},{name:"0 A.D.",icon:"⚔️",desc:"Jeu de stratégie temps réel historique",pkg:"0ad",cat:"jeux",size:"~800 Mo"},{name:"OpenArena",icon:"🔫",desc:"FPS multijoueur open-source",pkg:"openarena",cat:"jeux",size:"~300 Mo"},{name:"Minetest",icon:"⛏️",desc:"Jeu de type Minecraft open-source",pkg:"minetest",cat:"jeux",size:"~50 Mo"},{name:"Xonotic",icon:"💥",desc:"FPS arène rapide open-source",pkg:"xonotic",cat:"jeux",size:"~1 Go"}],Po={};let er="all";function ma(n,e){const t=document.getElementById("os-appstore-grid");if(!t)return;t.innerHTML="";const i=e.toLowerCase(),s=_w.filter(r=>(n==="all"||r.cat===n)&&(e===""||r.name.toLowerCase().includes(i)||r.pkg.toLowerCase().includes(i)||r.desc.toLowerCase().includes(i)));if(s.length===0){t.innerHTML=`<div style="grid-column:1/-1;text-align:center;color:rgba(0,229,255,0.4);padding:40px;font-family:'Orbitron',monospace;font-size:13px;">Aucune application trouvée.</div>`;return}s.forEach(r=>{const a=Po[r.pkg]||"idle",o=document.createElement("div");o.className="os-app-card";let l="os-app-install-btn",c="⬇️ Installer",u="";a==="installed"?(l+=" installed",c="✅ Installé"):a==="installing"?(l+=" installing",c="⏳ En cours...",u="disabled"):a==="error"&&(l+="",c="❌ Réessayer"),o.innerHTML=`
      <div class="os-app-card-top">
        <div class="os-app-card-icon">${r.icon}</div>
        <div>
          <div class="os-app-card-name">${r.name}</div>
        </div>
      </div>
      <div class="os-app-card-desc">${r.desc}</div>
      <div class="os-app-card-footer">
        <span class="os-app-size">${r.size||""}</span>
        <button class="${l}" data-pkg="${r.pkg}" ${u}>${c}</button>
      </div>
    `,o.querySelector(".os-app-install-btn").addEventListener("click",()=>b0(r)),t.appendChild(o)})}function Sc(n){const e=document.getElementById("os-appstore-log");e&&(e.style.display="block",e.textContent+=n+`
`,e.scrollTop=e.scrollHeight)}function b0(n){var t;if(Po[n.pkg]==="installing")return;Po[n.pkg]="installing",ma(er,((t=document.getElementById("os-appstore-search"))==null?void 0:t.value)||""),Sc(`▶ Installation de ${n.name}...`);const e=window._jarvisWs;if(e&&e.readyState===WebSocket.OPEN){const i={type:"jarvis_os_install_app",pkg:n.pkg,name:n.name};n.script&&(i.script=n.script),e.send(JSON.stringify(i))}else Sc("❌ WebSocket non connecté. Relancez JARVIS."),Po[n.pkg]="error",ma(er,"")}function xw(n){var r;const e=n.pkg,t=n.log,i=n.done,s=n.success;if(t&&Sc(t),i){Po[e]=s?"installed":"error";const a=((r=document.getElementById("os-appstore-search"))==null?void 0:r.value)||"";ma(er,a),Sc(s?`✅ ${e} installé !`:`❌ Erreur installation ${e}`)}}function bw(){const n=document.getElementById("os-toolbar-appstore"),e=document.getElementById("os-appstore-panel"),t=document.getElementById("os-appstore-close-btn"),i=document.getElementById("os-appstore-search"),s=document.getElementById("os-appstore-custom-install");if(!n||!e){console.error("[AppStore] Elements not found, btn:",n,"panel:",e);return}n.addEventListener("click",()=>{e.classList.contains("hidden")?(e.classList.remove("hidden"),e.classList.add("visible"),ma(er,"")):(e.classList.add("hidden"),e.classList.remove("visible"))}),t&&t.addEventListener("click",()=>{e.classList.add("hidden"),e.classList.remove("visible")}),i&&i.addEventListener("input",()=>{ma(er,i.value)}),document.querySelectorAll(".os-appstore-cat").forEach(a=>{a.addEventListener("click",()=>{document.querySelectorAll(".os-appstore-cat").forEach(o=>o.classList.remove("active")),a.classList.add("active"),er=a.dataset.cat||"all",ma(er,(i==null?void 0:i.value)||"")})}),s&&s.addEventListener("click",()=>{const a=prompt(`📦 Nom du paquet apt à installer :
(exemple: gimp, vlc, firefox...)`);if(a&&a.trim()){const o={name:a.trim(),pkg:a.trim()};b0(o)}});const r=document.getElementById("os-appstore-header");if(r&&e){let a=!1,o=0,l=0;r.addEventListener("mousedown",c=>{a=!0;const u=e.getBoundingClientRect();o=c.clientX-u.left,l=c.clientY-u.top}),document.addEventListener("mousemove",c=>{a&&(e.style.left=c.clientX-o+"px",e.style.top=c.clientY-l+"px",e.style.transform="none")}),document.addEventListener("mouseup",()=>{a=!1})}console.log("[AppStore] Initialized ✅")}const Ew=`ws://${window.location.hostname}:8765`,Sw=2e3;let ga=null,E0=!1;const Mw=document.getElementById("orb-canvas"),ww=document.getElementById("status-text"),qd=document.getElementById("error-text"),lm=document.getElementById("connection-badge"),Tw=document.getElementById("connection-label"),Mc=document.getElementById("mute-button"),Yd=document.getElementById("gpu-button"),zl=document.getElementById("help-overlay"),S0=document.getElementById("timer-hud"),No=document.getElementById("timer-display"),Aw=document.getElementById("timer-progress"),jd=document.getElementById("subtitle-toggle"),wc=document.getElementById("keyboard-toggle"),jo=document.getElementById("keyboard-hud"),Fi=document.getElementById("keyboard-input"),cm=document.getElementById("keyboard-close"),Jo=document.getElementById("user-speech-hud"),Oh=document.getElementById("user-speech-text"),Cw=document.getElementById("settings-button"),dm=document.getElementById("commands-btn"),Do=document.getElementById("holo-button"),va=document.getElementById("mic-btn"),Ko=document.getElementById("settings-modal"),Iw=document.getElementById("settings-close-btn"),Lw=document.getElementById("api-keys-button"),Ef=document.getElementById("api-keys-modal"),Rw=document.getElementById("api-keys-close-btn"),Pw=document.getElementById("api-keys-save-btn"),Jd=document.getElementById("agent-modele-btn"),Sf=document.getElementById("agent-model-modal"),Kd=document.getElementById("agent-model-close-btn"),Zd=document.getElementById("agent-model-save-btn"),kh=document.getElementById("agent-models-container"),Qd=document.getElementById("agent-tone-btn"),Mf=document.getElementById("agent-tone-modal"),eu=document.getElementById("agent-tone-close-btn"),tu=document.getElementById("agent-tone-save-btn"),Ps=document.getElementById("tone-api-xai-key"),M0=document.getElementById("settings-name"),w0=document.getElementById("settings-age"),T0=document.getElementById("settings-city"),A0=document.getElementById("settings-img-engine"),um=document.getElementById("settings-apps-list"),hm=document.getElementById("app-add-name"),fm=document.getElementById("app-add-path"),Nw=document.getElementById("app-add-btn"),Bo=document.getElementById("app-detect-btn"),Di=document.getElementById("app-detect-select"),Dw=document.getElementById("settings-save-btn"),Bw=document.getElementById("settings-mic"),Uw=document.getElementById("settings-orb-style"),Fh=document.getElementById("settings-show-clock-hud"),Gi=document.getElementById("orb-clock-hud"),dt=document.getElementById("settings-camera"),rn=document.getElementById("settings-preferred-brain"),C0=document.getElementById("settings-musique-lien"),nu=document.getElementById("ha-entities-list"),pm=document.getElementById("ha-add-nom"),mm=document.getElementById("ha-add-entity"),Ow=document.getElementById("ha-add-btn"),Ms=document.getElementById("local-uncensored-badge"),ws=document.getElementById("ollama-onboarding-container"),qt=document.getElementById("ollama-status-indicator"),zr=document.getElementById("ollama-case-offline"),Hr=document.getElementById("ollama-case-no-model"),Vr=document.getElementById("ollama-case-ready"),iu=document.getElementById("btn-check-ollama"),su=document.getElementById("btn-pull-ollama-model"),Tc=document.getElementById("ollama-pull-progress-wrap"),Ac=document.getElementById("ollama-pull-status"),Cc=document.getElementById("ollama-pull-pct"),Ic=document.getElementById("ollama-pull-bar"),Qr=document.getElementById("kokoro-voice-badge"),ea=document.getElementById("kokoro-onboarding-container"),Tn=document.getElementById("kokoro-status-indicator"),Hl=document.getElementById("kokoro-case-offline"),Vl=document.getElementById("kokoro-case-ready"),ru=document.getElementById("btn-install-kokoro"),Lc=document.getElementById("kokoro-install-progress-wrap"),Rc=document.getElementById("kokoro-install-status"),Pc=document.getElementById("kokoro-install-pct"),Nc=document.getElementById("kokoro-install-bar"),co=document.getElementById("openai-voice-badge"),gm=document.getElementById("local-extra-voice-badge"),vm=document.getElementById("local-extra-tts-container"),au=document.getElementById("local-extra-tts-status"),oi=document.getElementById("local-extra-tts-message"),tr=document.getElementById("btn-install-piper"),nr=document.getElementById("btn-install-chatterbox"),Dc=document.getElementById("chatterbox-generation-progress-wrap"),ym=document.getElementById("chatterbox-generation-status"),_m=document.getElementById("chatterbox-generation-pct"),xm=document.getElementById("chatterbox-generation-bar"),cr=document.getElementById("settings-mic-dynamic"),jn=document.getElementById("settings-mic-sens"),Bc=document.getElementById("settings-mic-sens-val"),zi=document.getElementById("settings-mic-sens-container");document.getElementById("mic-not-detected-warning");const Uc=document.getElementById("settings-av-live"),ln=document.getElementById("jarvis-menu-btn"),Gt=document.getElementById("jarvis-menu-dropdown"),Ln=document.getElementById("shopping-panel"),ou=document.getElementById("shopping-panel-close-btn"),Gl=document.getElementById("shopping-list-container"),ya=document.getElementById("shopping-add-input"),lu=document.getElementById("shopping-add-btn"),cu=document.getElementById("shopping-clear-btn"),bm=document.getElementById("shopping-panel-header"),Xn=document.getElementById("shopping-toggle-btn"),Ii=document.getElementById("nemotron-asr-toggle"),Gs=document.getElementById("nemotron-toast"),Ts=document.getElementById("nemotron-modal"),Em=document.getElementById("nemotron-modal-close"),li=document.getElementById("nemotron-modal-gpu-notice"),ta=document.getElementById("nemotron-install-btn"),Sm=document.getElementById("nemotron-cancel-btn"),Oa=document.getElementById("nemotron-install-progress-section"),ii=document.getElementById("nemotron-progress-stage"),si=document.getElementById("nemotron-progress-bar"),Tt=document.getElementById("nemotron-install-logs"),As=document.getElementById("nemotron-modal-actions"),Mn=document.getElementById("settings-nemotron-btn"),na=document.getElementById("nemotron-uninstall-btn"),wn=document.getElementById("restaurant-panel"),du=document.getElementById("restaurant-panel-close-btn"),uo=document.getElementById("restaurant-items-list"),ho=document.getElementById("restaurant-radar-blips"),Mm=document.getElementById("restaurant-location-title"),wm=document.getElementById("restaurant-panel-header"),Tm=document.getElementById("reminder-add-text"),Am=document.getElementById("reminder-add-time"),uu=document.getElementById("reminder-add-btn"),Oc=document.getElementById("reminder-alert-overlay"),Cm=document.getElementById("reminder-alert-time"),Im=document.getElementById("reminder-alert-text"),hu=document.getElementById("reminder-alert-ack-btn"),dr=document.getElementById("obsidian-panel"),fu=document.getElementById("obsidian-panel-close-btn"),Lm=document.getElementById("obsidian-panel-header"),Wl=document.getElementById("obsidian-search"),pu=document.getElementById("obsidian-add-btn"),Xl=document.getElementById("obsidian-notes-list"),Rn=document.getElementById("obsidian-note-title"),Zi=document.getElementById("obsidian-note-content"),mu=document.getElementById("obsidian-note-save-btn"),gu=document.getElementById("obsidian-note-delete-btn"),zh=document.getElementById("settings-obsidian-path"),Hh=document.getElementById("settings-wakeword"),Yt=document.getElementById("settings-voice"),kc=document.getElementById("settings-launch-startup"),Qi=document.getElementById("uninstaller-panel"),es=document.getElementById("uninstaller-toggle-btn"),vu=document.getElementById("uninstaller-panel-close-btn"),Rm=document.getElementById("uninstaller-panel-header"),$l=document.getElementById("uninstaller-search-input"),ia=document.getElementById("uninstaller-apps-list"),_a=document.getElementById("uninstaller-list-view"),xa=document.getElementById("uninstaller-action-view"),Fc=document.getElementById("uninstaller-status-msg"),ba=document.getElementById("uninstaller-radar-container"),Ea=document.getElementById("uninstaller-leftovers-container"),ql=document.getElementById("uninstaller-leftovers-list"),sa=document.getElementById("uninstaller-select-all"),ir=document.getElementById("uninstaller-clean-btn"),yu=document.getElementById("uninstaller-skip-btn"),ts=document.getElementById("winget-panel"),ns=document.getElementById("winget-toggle-btn"),_u=document.getElementById("winget-panel-close-btn"),Pm=document.getElementById("winget-panel-header"),Yl=document.getElementById("winget-search-input"),Cs=document.getElementById("winget-upgrades-list"),jl=document.getElementById("winget-select-all"),xu=document.getElementById("winget-refresh-btn"),bu=document.getElementById("winget-upgrade-selected-btn"),Eu=document.getElementById("winget-upgrade-all-btn"),vi=document.getElementById("winget-logs-container"),zn=document.getElementById("winget-console"),Su=document.getElementById("winget-close-logs-btn"),Gr=document.getElementById("winget-count-badge"),Nm=document.getElementById("jarvis-os-toggle-btn"),Uo=document.getElementById("jarvis-os-wizard"),Dm=document.getElementById("jarvis-os-wizard-close-btn"),wf=document.getElementById("os-step-1"),sl=document.getElementById("os-step-2"),Tf=document.getElementById("os-step-3"),Bm=document.getElementById("os-btn-next-1"),zc=document.getElementById("os-btn-next-2"),Um=document.getElementById("os-btn-prev-2"),Hc=document.getElementById("os-btn-prev-3"),Om=document.getElementById("os-btn-browse"),cc=document.getElementById("os-btn-install"),Vh=document.getElementById("os-folder-input"),I0=document.getElementById("os-progress-container"),km=document.getElementById("os-progress-status"),Fm=document.getElementById("os-progress-pct"),zm=document.getElementById("os-progress-bar"),dc=document.getElementById("os-install-logs"),xt=document.getElementById("jarvis-os-panel"),Hm=document.getElementById("jarvis-os-close-btn"),Jn=document.getElementById("jarvis-os-iframe"),Vm=document.getElementById("os-toolbar-shared"),Gm=document.getElementById("os-toolbar-restart"),Wm=document.getElementById("os-toolbar-stop"),Xm=document.getElementById("os-toolbar-uninstall"),Wr=document.getElementById("os-status-text"),Vc=document.getElementById("os-loading-overlay"),$m=document.getElementById("jarvis-os-header"),Jl=document.getElementById("jarvis-os-fullscreen-btn");document.getElementById("os-toolbar-appstore");document.getElementById("os-appstore-panel");document.getElementById("os-appstore-close-btn");document.getElementById("os-appstore-search");document.getElementById("os-appstore-grid");document.getElementById("os-appstore-log");document.getElementById("os-appstore-custom-install");let Gc=[],Wc=[],Xc=[],ra=[],ka="",Wi=[],Hn=[],Wn=[],Fa={lumieres:[],prises:[],capteurs:[]},$c="lumieres",bs=!0,Es=!1,_s=!1,Gh=!1,Sa=!1,Af=!1,uc=null,$n=0,qc=0,Oo=null,sr=null;const kw=["Affiche la terre","Où se trouve Tokyo ?","Trace l'itinéraire Paris à Lyon","Quelle heure est-il ?","Prends une capture d'écran","Ferme le globe","Quelle est la météo ?","Quel temps fait-il à New York ?","Quelles sont les dernières news ?","Cherche sur Wikipédia l'intelligence artificielle","Lance une recherche sur YouTube","Rappelle-moi de faire les courses","Vérifie mes e-mails","Raconte-moi une blague","Lance le mode protocole","Vérifie l'état du système","Analyse les fichiers récents","Active la vision","Ouvre mon dossier Bureau","Mets le volume à 50%","Lance le téléchargement","Convertis ce fichier en PDF","Ouvre mon TikTok","Montre-moi les photos de vacances","Ouvre Spotify","Mets de la musique","Mets de la musique sur YouTube","Lance ma playlist","Mets en pause la lecture","Stop la musique","Chanson suivante","Chanson précédente","Augmente le volume","Baisse le son","Joue du jazz","Joue de la house","Mets du rap","Crée une musique sur la liberté","Chante-moi une chanson","Rappe-moi quelque chose sur la nuit","Fais-moi un rap sur la technologie","Balance un rap sur Paris","Pose un couplet sur l'amour","Compose-moi une chanson sur l'été","Fais-moi une chanson sur la mer","Écris une chanson sur la nostalgie","Fais-moi un slam sur la société","Compose un slam sur le temps","Écris un poème sur la vie","Fais-moi un reggae sur la paix","Compose un reggae sur la liberté","Fais-moi du metal sur la guerre","Fais-moi du hard rock sur la nuit","Compose une chanson pop sur l'amour","Fais du pop sur les rêves","Fais-moi du blues sur la solitude","Compose du blues sur le train du soir","Fais-moi du rock sur la route","Balance du rock sur la révolte","Fais-moi un track sur la danse","Balance un track sur le futur"],St=fM(Mw),Fw={idle:"",listening:"ecoute...",thinking:"reflexion...",speaking:"",searching:"recherche radar..."};function ko(n){St.setState(n),ww.textContent=Fw[n],n==="listening"||n==="active"?va.classList.add("mic-active"):va.classList.remove("mic-active")}function L0(n){Mc.classList.toggle("is-muted",n),Mc.setAttribute("aria-pressed",String(n))}let Mu=null;function zw(n){qd.textContent=n,qd.style.opacity="1",Mu&&clearTimeout(Mu),Mu=setTimeout(()=>{qd.style.opacity="0"},4e3)}function hc(n){lm.classList.toggle("connected",n),lm.classList.toggle("disconnected",!n),Tw.textContent=n?"connecte":"reconnexion",Mc.disabled=!n}let w=null,Ma=null;function R0(){Ma&&(clearTimeout(Ma),Ma=null),w=new WebSocket(Ew),window.ws=w,window._jarvisWs=w,lw(w),mw(w),w.addEventListener("open",()=>{hc(!0),ga?(ga(),ga=null):E0=!0,w&&w.readyState===WebSocket.OPEN&&(w.send(JSON.stringify({type:"get_shopping_list"})),w.send(JSON.stringify({type:"get_settings"})),w.send(JSON.stringify({type:"get_elevenlabs_voices"})),w.send(JSON.stringify({type:"ha_get_states"})),localStorage.getItem("jarvis_wallpaper_selected")==="desktop"&&w.send(JSON.stringify({type:"get_desktop_wallpaper"}))),navigator.geolocation&&navigator.geolocation.getCurrentPosition(n=>{const e=n.coords.latitude,t=n.coords.longitude;w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"location_update",lat:e,lng:t}))},n=>{console.warn("[GEOLOCATION] Geolocation error or blocked:",n.message)})}),w.addEventListener("message",async n=>{var e;try{const t=JSON.parse(n.data);if(t.action==="request_screen_capture"){const s=await mM();s&&w&&w.readyState===WebSocket.OPEN?w.send(JSON.stringify({type:"screen_frame",id:t.id,data:s})):w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"screen_frame",id:t.id,error:"no_stream"}));return}if(t.action==="browser_state"&&t.state){window.updateBrowserUIState&&window.updateBrowserUIState(t.state);return}if(t.type==="detected_apps"&&t.apps){if(Di&&Bo){Di.innerHTML='<option value="">-- Sélectionner une application détectée --</option>';const s=t.apps;s.forEach(r=>{const a=document.createElement("option");a.value=r.chemin,a.textContent=r.nom,Di.appendChild(a)}),Bo.textContent=`🔍 APPS (${s.length})`}return}if(t.type==="media_playing"){const s=document.getElementById("pc-lyrics-hud"),r=document.getElementById("pc-lyrics-title"),a=document.getElementById("pc-lyrics-text");s&&r&&a&&(s.style.display="block",r.textContent=t.title||"Lecture en cours",a.textContent=t.lyrics||"Recherche des paroles...",window.pcLyricsTimer&&clearTimeout(window.pcLyricsTimer),window.pcLyricsTimer=setTimeout(()=>{s.style.display="none"},12e4));return}if(t.type==="mic_state"){t.muted?(va.classList.add("mic-muted"),va.classList.remove("mic-active")):va.classList.remove("mic-muted");return}if(t.type==="always_listen_state"){$w(t.active??!1);return}if(t.action==="display_emails_hud"&&Array.isArray(t.emails)){H1(t.emails);return}if(t.action==="display_email_detail_hud"&&t.email){ey(t.email);return}if(t.type==="gmail_status"||t.action==="gmail_status"){Jg(!!t.configured,t.unread_count??0);return}if(t.action==="new_email_received"){Jg(!0,t.unread_count??1);return}if(t.action==="open_compose_modal"){ty(t.to||"");return}if(t.action==="open_reply_modal"){ny();return}if(t.action==="email_trashed"){V1(t.id);return}if(t.action==="email_sent_status"){G1(t.success);return}if(t.type==="desktop_wallpaper_result"){window.onDesktopWallpaperReceived&&window.onDesktopWallpaperReceived(t.data_url);return}if(t.type==="ha_states"||t.type==="ha_state_changed"||t.type==="ha_service_result"||t.type==="ha_voice_alias_saved"){im(t);return}if(t.type==="elevenlabs_voices_result"){const s=t.voices,r=document.getElementById("elevenlabs-voice-optgroup");if(r&&Array.isArray(s)&&s.length>0){const a=Yt?Yt.value:"";r.innerHTML="",s.forEach(o=>{const l=document.createElement("option");l.value=`elevenlabs_${o.id}`;const c=o.category==="cloned"?" (Clonée)":"";l.textContent=`🎙️ ${o.name}${c} — ElevenLabs Ultra-Réel`,r.appendChild(l)}),a&&a.startsWith("elevenlabs_")&&Yt&&(Yt.value=a)}return}if(t.type==="ollama_status_reply"){const r=t.status||{},a=((e=document.querySelector('input[name="local_model_choice"]:checked'))==null?void 0:e.value)||"dolphin3",o=r.found_local_models||{},l=a in o,c=document.getElementById("ollama-ready-model-name");r.online?l?(zr&&(zr.style.display="none"),Hr&&(Hr.style.display="none"),Vr&&(Vr.style.display="block"),c&&(c.textContent=`( ${o[a]||a} )`),qt&&(qt.textContent="MODÈLE ACTIF",qt.style.background="rgba(0, 255, 136, 0.2)",qt.style.color="#00ff88")):(zr&&(zr.style.display="none"),Hr&&(Hr.style.display="block"),Vr&&(Vr.style.display="none"),qt&&(qt.textContent="SERVICE CONNECTÉ",qt.style.background="rgba(255, 170, 0, 0.2)",qt.style.color="#ffaa00")):(zr&&(zr.style.display="block"),Hr&&(Hr.style.display="none"),Vr&&(Vr.style.display="none"),qt&&(qt.textContent="HORS LIGNE",qt.style.background="rgba(255, 51, 102, 0.2)",qt.style.color="#ff3366"));return}if(t.type==="ollama_pull_progress"){const s=t;Tc&&(Tc.style.display="block"),s.status&&Ac&&(Ac.textContent=s.status);const r=s.pct||0;Cc&&(Cc.textContent=r+"%"),Ic&&(Ic.style.width=r+"%"),s.done&&s.success&&setTimeout(()=>{za()},1e3);return}if(t.type==="kokoro_status_reply"){(t.status||{}).online?(Hl&&(Hl.style.display="none"),Vl&&(Vl.style.display="block"),Tn&&(Tn.textContent="🟢 KOKORO PRÊT",Tn.style.background="rgba(0, 255, 136, 0.2)",Tn.style.color="#00ff88")):(Hl&&(Hl.style.display="block"),Vl&&(Vl.style.display="none"),Tn&&(Tn.textContent="NON PRÊT",Tn.style.background="rgba(255, 51, 102, 0.2)",Tn.style.color="#ff3366"));return}if(t.type==="kokoro_install_progress"){const s=t;Lc&&(Lc.style.display="block"),s.status&&Rc&&(Rc.textContent=s.status);const r=s.pct||0;Pc&&(Pc.textContent=r+"%"),Nc&&(Nc.style.width=r+"%"),s.done&&s.success&&setTimeout(()=>{Wh()},1e3);return}if(t.type==="local_tts_status_reply"){const s=t.status||{},r=Array.isArray(s.chatterbox_missing)?s.chatterbox_missing.join(", "):"";au&&(au.textContent=`PIPER ${s.piper?"INSTALLÉ":"ABSENT"} · CHATTERBOX ${s.chatterbox?"PRÊT":"ABSENT"}`,au.style.color=s.piper||s.chatterbox?"#00ff88":"#ffcf4a"),tr&&(tr.disabled=!1,tr.textContent=s.piper?"TÉLÉCHARGER / RÉPARER LA VOIX PIPER":"INSTALLER PIPER (RAPIDE)"),nr&&(nr.disabled=!!s.chatterbox,nr.textContent=s.chatterbox?"✓ CHATTERBOX INSTALLÉ":"INSTALLER CHATTERBOX (QUALITÉ)"),!s.chatterbox&&r&&oi&&(oi.textContent=`Chatterbox incomplet — dépendances manquantes : ${r}. Cliquez sur Installer pour réparer.`,oi.style.color="#ffcf4a");return}if(t.type==="local_tts_install_progress"){const s=t;oi&&(oi.textContent=s.status||"Installation en cours...",oi.style.color=s.done?s.success?"#00ff88":"#ff3366":"#00e5ff"),s.done&&setTimeout(D0,800);return}if(t.type==="chatterbox_generation_progress"){const s=t,r=Math.max(0,Math.min(100,Number(s.percent)||0));Dc&&(Dc.style.display="block"),ym&&(ym.textContent=s.status||"Génération Chatterbox..."),_m&&(_m.textContent=`${r}%`),xm&&(xm.style.width=`${r}%`);return}if(t.type==="print3d_hardware_status"){const s=document.getElementById("print3d-hw-banner"),r=document.getElementById("print3d-hw-icon"),a=document.getElementById("print3d-hw-text");s&&r&&a&&(s.classList.remove("gpu-optimal","gpu-limited","cpu-only"),t.profile==="GPU_OPTIMAL"?(s.classList.add("gpu-optimal"),r.textContent="🟢"):t.profile==="GPU_LIMITED"?(s.classList.add("gpu-limited"),r.textContent="🟡"):(s.classList.add("cpu-only"),r.textContent="🟡"),a.textContent=t.message||"Diagnostic terminé"),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"print3d_check_deps"}))}if(t.type==="print3d_deps_status"){const s=document.getElementById("print3d-setup-view"),r=document.getElementById("print3d-main-view");if(t.ready)s==null||s.classList.add("hidden"),r==null||r.classList.remove("hidden");else{s==null||s.classList.remove("hidden"),r==null||r.classList.add("hidden");const a=document.getElementById("print3d-setup-desc");if(a){const o=t.packages_missing||[],l=t.model_downloaded;let c="";o.length>0&&(c+=`Packages manquants : ${o.join(", ")}. `),l||(c+="Le modèle 3D doit être téléchargé (~2 Go). "),c+="Cliquez ci-dessous pour tout installer automatiquement.",a.textContent=c}}}if(t.type==="print3d_install_progress"){const s=document.getElementById("print3d-install-progress"),r=document.getElementById("print3d-progress-fill"),a=document.getElementById("print3d-install-msg"),o=document.getElementById("print3d-install-btn"),l=document.getElementById("print3d-restart-prompt"),c=document.getElementById("print3d-setup-desc");s==null||s.classList.remove("hidden"),r&&(r.style.width=`${t.progress||0}%`),a&&(a.textContent=t.message||""),t.done&&(t.error?o&&(o.disabled=!1,o.style.display="inline-block",o.textContent="⚡ Réessayer l'installation"):(o&&(o.disabled=!0,o.style.display="none"),c&&(c.style.display="none"),a&&(a.innerHTML="✅ Installation terminée à 100% !",a.style.color="#00ff88"),l==null||l.classList.remove("hidden")))}if(t.type==="print3d_progress"){const s=document.getElementById("print3d-stepper"),r=document.getElementById("print3d-gen-progress-fill"),a=document.getElementById("print3d-gen-pct"),o=document.getElementById("print3d-gen-status-text"),l=document.getElementById("print3d-generate-btn");s==null||s.classList.remove("hidden");const c=t.step||1,u=t.progress||Math.round(c/4*100),d=t.message||"Calcul en cours...";r&&(r.style.width=`${u}%`),a&&(a.textContent=`${u}%`),o&&(o.textContent=d),l&&(l.innerHTML=`<span class="btn-icon">⚙️</span> CALCUL EN COURS... (${u}%)`);const f=s==null?void 0:s.querySelectorAll(".print3d-step");f==null||f.forEach(p=>{const v=parseInt(p.getAttribute("data-step")||"0");p.classList.remove("active","done"),v<c?p.classList.add("done"):v===c&&p.classList.add("active")})}if(t.type==="print3d_result"){const s=document.getElementById("print3d-generate-btn"),r=document.getElementById("print3d-download-area"),a=document.getElementById("print3d-result-icon"),o=document.getElementById("print3d-result-msg"),l=document.getElementById("print3d-stepper"),c=document.getElementById("print3d-gen-progress-fill"),u=document.getElementById("print3d-gen-pct"),d=document.getElementById("print3d-gen-status-text");s&&(s.disabled=!1,s.innerHTML='<span class="btn-icon">🖨️</span> GÉNÉRER LE FICHIER 3D (STL)'),t.success?(c&&(c.style.width="100%"),u&&(u.textContent="100%"),d&&(d.textContent="Génération terminée avec succès !"),l==null||l.querySelectorAll(".print3d-step").forEach(f=>{f.classList.remove("active"),f.classList.add("done")}),r==null||r.classList.remove("hidden"),a&&(a.textContent="✅"),o&&(o.textContent=t.message||"Fichier STL prêt"),window._print3d_last_file=t.file_path,window._print3d_last_name=t.file_name):(d&&(d.textContent="Erreur de génération"),r==null||r.classList.remove("hidden"),a&&(a.textContent="❌"),o&&(o.textContent=t.message||"Erreur de génération"))}if(t.type==="print3d_file_data")if(t.error)alert("Erreur : "+t.error);else{const s=t.file_b64,r=t.file_name||"modele_3d.stl",a=atob(s),o=new Array(a.length);for(let f=0;f<a.length;f++)o[f]=a.charCodeAt(f);const l=new Uint8Array(o),c=new Blob([l],{type:"application/sla"}),u=URL.createObjectURL(c),d=document.createElement("a");d.href=u,d.download=r,document.body.appendChild(d),d.click(),document.body.removeChild(d),URL.revokeObjectURL(u)}if(t.type==="settings_data"&&t.data){const s=t.data;if(M0.value=s.user_name||"",w0.value=s.user_age||"",T0.value=s.user_city||"",s.image_search_engine&&(A0.value=s.image_search_engine),Jw(s),Kw(s),s.reminders?(Wi=s.reminders,Kc()):(Wi=[],Kc()),s.custom_apps&&(Wn=s.custom_apps,od()),s.ha_custom_entities?Fa={lumieres:s.ha_custom_entities.lumieres||[],prises:s.ha_custom_entities.prises||[],capteurs:s.ha_custom_entities.capteurs||[]}:Fa={lumieres:[],prises:[],capteurs:[]},ld(),C0.value=s.musique_lien||"",s.obsidian_vault_path!==void 0&&(zh.value=s.obsidian_vault_path||""),s.wake_word!==void 0&&(Hh.value=s.wake_word||"jarvis"),s.voice!==void 0){Yt.value=s.voice||"male";const m=document.getElementById("elevenlabs-voice-badge");m&&(m.style.display=s.voice.startsWith("elevenlabs_")?"block":"none"),s.voice.startsWith("kokoro_")&&(Qr&&(Qr.style.display="block"),ea&&(ea.style.display="block"),Wh()),Xh(s.voice)}if(s.show_clock_hud!==void 0?(Fh.checked=s.show_clock_hud,Gi&&(Gi.style.display=s.show_clock_hud?"":"none")):(Fh.checked=!0,Gi&&(Gi.style.display="")),s.launch_on_startup!==void 0&&kc&&(kc.checked=s.launch_on_startup),s.camera_device_label!==void 0&&dt&&(dt.dataset.pendingLabel=s.camera_device_label||""),s.camera_device_id!==void 0?(window.JARVIS_CAMERA_DEVICE_ID=s.camera_device_id||"",dt&&(dt.dataset.pendingValue=s.camera_device_id||"",dt.value=s.camera_device_id||"")):(window.JARVIS_CAMERA_DEVICE_ID="",dt&&(dt.dataset.pendingValue="",dt.value="")),N0(),s.preferred_brain!==void 0){if(localStorage.setItem("jarvis_preferred_brain",s.preferred_brain),rn){rn.value=s.preferred_brain||"auto";const m=document.getElementById("local-model-selector-wrap");s.preferred_brain==="local_uncensored"?(Ms&&(Ms.style.display="block"),ws&&(ws.style.display="block"),m&&(m.style.display="block"),za()):m&&(m.style.display="none")}Ha()}else rn&&(rn.value="auto"),Ha();if(s.preferred_local_model){const m=document.querySelector(`input[name="local_model_choice"][value="${s.preferred_local_model}"]`);m&&(m.checked=!0)}if(s.mic_dynamic_sensitivity!==void 0?cr.checked=s.mic_dynamic_sensitivity:cr.checked=!0,s.mic_sensitivity!==void 0?(jn.value=String(s.mic_sensitivity),Bc.textContent=String(s.mic_sensitivity)):(jn.value="300",Bc.textContent="300"),cr.checked?(zi.style.opacity="0.35",zi.style.pointerEvents="none",jn.disabled=!0):(zi.style.opacity="1",zi.style.pointerEvents="auto",jn.disabled=!1),s.api_keys){const m=document.getElementById("settings-api-gemini-key"),h=document.getElementById("settings-api-groq-key"),x=document.getElementById("settings-api-youtube-key"),E=document.getElementById("settings-api-grok-key"),_=document.getElementById("settings-api-serpapi-key"),R=document.getElementById("settings-api-anthropic-key"),C=document.getElementById("settings-api-mistral-key"),T=document.getElementById("settings-api-openai-key"),L=document.getElementById("settings-api-windy-key"),M=document.getElementById("settings-api-elevenlabs-key");m&&(m.value=s.api_keys.GEMINI_API_KEY||""),h&&(h.value=s.api_keys.GROQ_API_KEY||""),x&&(x.value=s.api_keys.YOUTUBE_API_KEY||""),E&&(E.value=s.api_keys.XAI_API_KEY||""),_&&(_.value=s.api_keys.SERPAPI_API_KEY||""),R&&(R.value=s.api_keys.ANTHROPIC_API_KEY||""),C&&(C.value=s.api_keys.MISTRAL_API_KEY||""),T&&(T.value=s.api_keys.OPENAI_API_KEY||""),M&&(M.value=s.api_keys.ELEVENLABS_API_KEY||"");const y=(s.api_keys.WINDY_API_KEY||"").trim(),I=y==="Votre ID"||y==="VOTRE_CLE_ICI"||y.toUpperCase().includes("VOTRE")?"":y;L&&(L.value=I),fr.setApiKey(I),yr(),Ps&&(Ps.value=s.api_keys.XAI_API_KEY||""),Yt&&Xh(Yt.value)}if(s.agent_tone!==void 0){const m=document.querySelector(`input[name="agent_tone_choice"][value="${s.agent_tone}"]`);m&&(m.checked=!0),localStorage.setItem("jarvis_agent_tone",s.agent_tone),Yw(s.agent_tone)}const r=document.getElementById("settings-api-gemini-enabled"),a=document.getElementById("settings-api-groq-enabled"),o=document.getElementById("settings-api-youtube-enabled"),l=document.getElementById("settings-api-grok-enabled"),c=document.getElementById("settings-api-serpapi-enabled"),u=document.getElementById("settings-api-anthropic-enabled"),d=document.getElementById("settings-api-mistral-enabled"),f=document.getElementById("settings-api-openai-enabled"),p=document.getElementById("settings-api-windy-enabled"),v=document.getElementById("settings-api-elevenlabs-enabled");r&&(r.checked=s.api_gemini_enabled!==!1),a&&(a.checked=s.api_groq_enabled!==!1),o&&(o.checked=s.api_youtube_enabled!==!1),l&&(l.checked=s.api_grok_enabled!==!1),c&&(c.checked=s.api_serpapi_enabled!==!1),u&&(u.checked=s.api_anthropic_enabled!==!1),d&&(d.checked=s.api_mistral_enabled!==!1),f&&(f.checked=s.api_openai_enabled!==!1),p&&(p.checked=s.api_windy_enabled!==!1),v&&(v.checked=s.api_elevenlabs_enabled!==!1),Uc&&(Uc.checked=s.av_live_protection===!0);const g=document.getElementById("menu-av-live-btn");if(g){const m=s.av_live_protection===!0;g.setAttribute("aria-pressed",String(m)),g.innerHTML=m?'<span class="btn-icon">🛡️</span> PROT. TEMPS RÉEL : ON':'<span class="btn-icon">🛡️</span> PROT. TEMPS RÉEL : OFF',m?(g.classList.add("active"),g.style.color="#00ffcc",g.style.borderColor="#00ffcc"):(g.classList.remove("active"),g.style.color="",g.style.borderColor="")}Sa=s.nemotron_asr_available||!1,Af=s.gpu_available||!1,Au(),s.nemotron_asr_enabled?(_s=!0,Ii.setAttribute("aria-pressed","true")):(_s=!1,Ii.setAttribute("aria-pressed","false")),St.setNemotronActive(_s);return}if(t.type==="agent_models_info"){const s=t.data;kh.innerHTML="";for(const[r,a]of Object.entries(s.available_models)){const o=document.createElement("div");o.style.marginBottom="15px";const l=document.createElement("label");l.style.display="block",l.style.marginBottom="5px",l.style.fontSize="12px",l.style.letterSpacing="2px",l.style.color="rgba(0, 229, 255, 0.7)",l.textContent=`MODÈLE ${r.toUpperCase()}`;const c=document.createElement("select");c.className="agent-model-select",c.dataset.agent=r,c.style.width="100%",c.style.padding="10px",c.style.background="rgba(0, 229, 255, 0.05)",c.style.border="1px solid rgba(0, 229, 255, 0.3)",c.style.color="#00e5ff",c.style.fontFamily="'Courier New', monospace",c.style.fontSize="14px",c.style.outline="none";const u=s.current_models[r]||"";for(const d of a){const f=document.createElement("option");f.value=d,f.textContent=d,d===u&&(f.selected=!0),c.appendChild(f)}o.appendChild(l),o.appendChild(c),kh.appendChild(o)}return}if(t.action==="help"){Qw();return}if(t.action==="timer_start"){e1(t.duration||0);return}if(t.action==="timer_stop"){$h();return}if(t.action==="timer_add"){t1(t.duration||60);return}if(t.action==="timer_remove"){n1(t.duration||60);return}if(t.action==="demo"){St.triggerDemo();return}if(t.action==="jarvis_globe"){typeof window.jarvisGlobe=="function"&&window.jarvisGlobe(t);return}if(t.action==="windy_webcams_result"){typeof window.onWindyWebcamsResult=="function"&&window.onWindyWebcamsResult(t.webcams);return}if(t.action==="set_volume"&&typeof t.volume=="number"){St.setVolume(t.volume);return}if(t.action==="jarvis_text"&&typeof t.text=="string"){Gw(t.text);return}if(t.action==="user_speech"&&typeof t.text=="string"){Vw(t.text);return}if(t.action==="user_listening"){Hw();return}if(t.type==="update_available"){const s=document.getElementById("update-banner");s&&(s.style.display="block",s.textContent=`SYSTEM_UPDATE_AVAILABLE_V${t.version}`,s.onclick=()=>{window.open(t.url,"_blank")});const r=document.getElementById("update-menu-badge");r&&(r.style.display="inline-block"),window._jarvisUpdateUrl=t.url||"https://www.techenclair.fr/pages/jarvis";return}if(t.type==="update_download_url"){const s=document.getElementById("update-jarvis-btn");if(s){const r=s.querySelector(".btn-icon");r&&(r.textContent="⬆️"),Array.from(s.childNodes).filter(o=>o.nodeType===Node.TEXT_NODE).forEach(o=>o.textContent===" VÉRIFICATION..."?o.textContent=" MISE À JOUR JARVIS":null),s.disabled=!1}window.open(t.url,"_blank");return}if(t.type==="cache_cleared"){const s=t,r=document.getElementById("update-banner");r&&(r.style.display="block",r.style.cursor="default",s.success?(r.textContent="✓ CACHE VIDÉ — RECHARGEMENT EN COURS...",r.style.background="linear-gradient(90deg, rgba(0,100,60,0.95), rgba(0,180,100,0.85))",setTimeout(()=>{window.location.href=window.location.origin+window.location.pathname+"?v="+Math.random()},1500)):(r.textContent="✗ ERREUR NETTOYAGE CACHE — Relancez JARVIS manuellement.",r.style.background="linear-gradient(90deg, rgba(100,0,0,0.95), rgba(180,50,0,0.85))",setTimeout(()=>{r.style.display="none"},5e3)));return}if(t.action==="system_stats"){const s=document.getElementById("cpu-value"),r=document.getElementById("ram-value"),a=document.getElementById("cpu-hud"),o=document.getElementById("ram-hud");s&&typeof t.cpu=="number"&&(s.textContent=`${Math.round(t.cpu)}%`,a==null||a.classList.toggle("stat-critical",t.cpu>90)),r&&typeof t.ram=="number"&&(r.textContent=`${Math.round(t.ram)}%`,o==null||o.classList.toggle("stat-critical",t.ram>90));return}if(t.action==="temp_panel"&&t.data&&s1(t.data),t.action==="weather_panel"&&t.data&&o1(t.data),t.type==="show_recipe"){const s=document.getElementById("recipe-modal"),r=document.getElementById("recipe-title"),a=document.getElementById("recipe-ingredients-list"),o=document.getElementById("recipe-instructions-list");s&&r&&a&&o&&(r.textContent=t.titre||"RECETTE J.A.R.V.I.S",a.innerHTML="",(t.ingredients||[]).forEach(u=>{const d=document.createElement("li");d.textContent=u,a.appendChild(d)}),o.innerHTML="",(t.instructions||[]).forEach(u=>{const d=document.createElement("li");d.textContent=u,o.appendChild(d)}),s.classList.remove("hidden"));return}if(t.type==="show_images"){c1(t.query||"IMAGE_SCAN",t.images||[]);return}if(t.type==="show_generated_image"){Nu(),U1(t.prompt_fr||"Image générée",t.prompt_en||"",t.url||"",t.path||"");return}if(t.type==="ask_image_model"){B1(t.prompt||"");return}if(t.type==="ask_website_model"){z1(t.prompt||"",t.available_models||[]);return}if(t.type==="show_generated_prompt"){F1(t.prompt||"");return}if(t.type==="coding_started"){const s=document.getElementById("coding-matrix-overlay"),r=document.getElementById("matrix-code-container");s&&r&&(s.style.display="block",r.innerHTML="",window.codingMatrixInterval&&clearInterval(window.codingMatrixInterval),window.codingMatrixInterval=setInterval(()=>{var l;const a=["Parsing user request...","Initializing DOM tree...","Compiling SCSS to CSS...","Generating responsive layout...","Injecting AI generated assets...","Optimizing performance...","return document.getElementById('root');","function createVirtualDOM() { ... }","await fetch('/api/v1/generate');","import { render } from 'engine';","const app = buildWeb(container);"],o=document.createElement("div");o.textContent="> "+a[Math.floor(Math.random()*a.length)]+" "+Math.random().toString(36).substring(7),r.prepend(o),r.children.length>50&&((l=r.lastChild)==null||l.remove())},100));return}if(t.type==="coding_finished"){const s=document.getElementById("coding-matrix-overlay");s&&(s.style.display="none"),window.codingMatrixInterval&&clearInterval(window.codingMatrixInterval);return}if(t.type==="close_image_model_selector"){const s=document.getElementById("model-selector-panel");s&&s.remove();return}if(t.type==="close_website_model_selector"){const s=document.getElementById("website-model-selector-panel");s&&s.remove();return}if(t.type==="show_generated_video"){Nu(),k1(t.prompt_fr||"Vidéo générée",t.prompt_en||"",t.url||"",t.source||"xAI",t.path||"");return}if(t.type==="generation_loading"){O1(t.media_type||"media");return}if(t.type==="hide_generation_loading"){Nu();return}if(t.type==="shopping_list"&&t.items){Hn=t.items,p1();return}if(t.type==="shopping_open"){Ln&&(Ln.classList.remove("hidden"),Ln.classList.add("visible"),Xn==null||Xn.setAttribute("aria-pressed","true"));return}if(t.type==="show_restaurants"&&t.restaurants){ko("idle"),m1(t.location||"à proximité",t.restaurants);return}if(t.type==="reminder_trigger"){Oc&&Cm&&Im&&(Cm.textContent=t.time||"00:00",Im.textContent=t.text||"",Oc.style.display="flex");return}if(t.type==="av_open"){Rf();return}if(t.type==="av_start"||t.type==="av_progress"||t.type==="av_threat_detected"||t.type==="av_complete"||t.type==="av_cancel"){u1(t);return}if(t.action==="winget_open"||t.type==="winget_open"){W0();return}if(t.type==="winget_upgrades"&&t.upgrades){Gc=t.upgrades,b1(Gc);return}if(t.type==="winget_upgrade_progress"){if(zn){const s=t;s.status==="running"&&s.log?(zn.textContent+=s.log,zn.scrollTop=zn.scrollHeight):s.status==="complete"&&(zn.textContent+=`
[JARVIS] Processus de mise à jour terminé (Code: ${s.returncode}).
`,zn.scrollTop=zn.scrollHeight)}return}if(t.action==="uninstaller_open"||t.type==="uninstaller_open"){cd();return}if(t.type==="installed_programs"&&t.programs){Wc=t.programs,Jh(Wc);return}if(t.type==="uninstall_progress"){v1(t);return}if(t.type==="uninstall_complete"){y1(t);return}if(t.type==="clean_complete"){x1(t);return}const i=t;if(i.type==="vpn_countries"&&Array.isArray(i.countries)){const s=document.getElementById("vpn-country-select"),r=(s==null?void 0:s.value)||"";s&&(s.innerHTML='<option value="">-- Sélectionner un pays --</option>',i.countries.forEach(c=>{const u=document.createElement("option");u.value=c.code;const d=Math.max(0,Number(c.count||0)-Number(c.live_count||0));u.textContent=d>0?`${c.name} (${c.live_count} actifs + ${d} en réserve)`:`${c.name} (${c.count} serveurs)`,s.appendChild(u)}),r&&Array.from(s.options).some(c=>c.value===r)&&(s.value=r));const a=document.getElementById("vpn-catalog-info"),o=i.catalog||{};a&&(a.textContent=`${o.live||0} SERVEURS ACTIFS • ${o.reserve||0} EN RÉSERVE • VPN GATE + MIROIRS OFFICIELS`);const l=document.getElementById("vpn-refresh-btn");l&&(l.disabled=!1,l.textContent="ACTUALISER");return}if(i.type==="vpn_status"){w1(i.status,i.ip_info);return}if(t.type==="games_library"){S1(Array.isArray(t.games)?t.games:[],Array.isArray(t.folders)?t.folders:[]);return}if(t.type==="games_launch_result"){const s=t.result||{};s.success||alert("Impossible de lancer le jeu : "+(s.error||"Erreur inconnue"));return}if(i.type==="vpn_connect_result"){const s=i.result,r=document.getElementById("vpn-status-dot"),a=document.getElementById("vpn-status-text"),o=document.getElementById("vpn-connect-btn"),l=document.getElementById("vpn-disconnect-btn");if(s.success){r&&(r.className="vpn-dot-connected"),a&&(a.textContent="CONNECTÉ"),o&&(o.disabled=!0,o.textContent="SE CONNECTER"),l&&(l.disabled=!1);const c=document.getElementById("vpn-ip-info");if(c&&s.new_ip_info){const d=s.new_ip_info;c.innerHTML=`
              <strong>Nouvelle IP :</strong> ${d.ip}<br>
              <strong>Pays :</strong> ${d.country} (${d.city||"Ville inconnue"})<br>
              <strong>Fournisseur :</strong> ${d.org||"Inconnu"}
            `}const u=document.getElementById("vpn-footer-server");u&&(u.textContent=`SERVEUR : ${s.server_ip}`)}else r&&(r.className="vpn-dot-disconnected"),a&&(a.textContent="ÉCHEC DE CONNEXION"),o&&(o.disabled=!1,o.textContent="SE CONNECTER"),l&&(l.disabled=!0),alert("Erreur VPN : "+s.error);return}if(i.type==="vpn_disconnect_result"){const s=document.getElementById("vpn-status-dot"),r=document.getElementById("vpn-status-text"),a=document.getElementById("vpn-connect-btn"),o=document.getElementById("vpn-disconnect-btn"),l=document.getElementById("vpn-ip-info"),c=document.getElementById("vpn-footer-server");s&&(s.className="vpn-dot-disconnected"),r&&(r.textContent="DÉCONNECTÉ"),a&&(a.disabled=!1,a.textContent="SE CONNECTER"),o&&(o.disabled=!0),l&&(l.innerHTML="IP : Déconnecté"),c&&(c.textContent="SERVEUR : AUCUN");return}if(i.type==="vpn_cancel_result"){const s=document.getElementById("vpn-status-dot"),r=document.getElementById("vpn-status-text"),a=document.getElementById("vpn-connect-btn"),o=document.getElementById("vpn-disconnect-btn"),l=document.getElementById("vpn-ip-info"),c=document.getElementById("vpn-footer-server");s&&(s.className="vpn-dot-disconnected"),r&&(r.textContent="DÉCONNECTÉ (ANNULÉ)"),a&&(a.disabled=!1,a.textContent="SE CONNECTER"),o&&(o.disabled=!0),l&&(l.innerHTML="IP : Déconnecté"),c&&(c.textContent="SERVEUR : AUCUN");return}if(i.type==="open_webcam"){const s=!!i.fullscreen;j0(s);return}if(i.type==="close_webcam"){Pf();return}if(i.type==="request_camera_capture"){T1(i.id);return}if(t.type==="nemotron_install_progress"){const s=t;if(s.status==="started")Ts.style.display="flex",As.style.display="none",Oa.style.display="block",ii.textContent=s.stage,si.style.width=s.progress+"%",Tt.innerHTML="",s.log&&(Tt.innerHTML+=`<div>${s.log}</div>`);else if(s.status==="installing"){if(ii.textContent=s.stage,si.style.width=s.progress+"%",s.log){const r=Tt.scrollHeight-Tt.clientHeight<=Tt.scrollTop+10;Tt.innerHTML+=`<div>${s.log}</div>`,r&&(Tt.scrollTop=Tt.scrollHeight)}}else s.status==="success"?(ii.textContent=s.stage,si.style.width="100%",Sa=!0,Au(),s.log&&(Tt.innerHTML+=`<div style="color: #76b900;">${s.log}</div>`),Ci("✔ Installation de Nemotron ASR réussie !","success",5e3),setTimeout(()=>{Ts.style.display="none"},3e3)):s.status==="error"&&(ii.textContent=s.stage,si.style.width="0%",s.log&&(Tt.innerHTML+=`<div style="color: #ff3333;">${s.log}</div>`),As.style.display="flex",Ci("✖ L'installation a échoué.","error",5e3));return}if(t.type==="nemotron_uninstall_progress"){const s=t;if(s.status==="started")Ts.style.display="flex",As.style.display="none",Oa.style.display="block",ii.textContent=s.stage,si.style.width=s.progress+"%",Tt.innerHTML="",s.log&&(Tt.innerHTML+=`<div>${s.log}</div>`);else if(s.status==="uninstalling"){if(ii.textContent=s.stage,si.style.width=s.progress+"%",s.log){const r=Tt.scrollHeight-Tt.clientHeight<=Tt.scrollTop+10;Tt.innerHTML+=`<div>${s.log}</div>`,r&&(Tt.scrollTop=Tt.scrollHeight)}}else s.status==="success"?(ii.textContent=s.stage,si.style.width="100%",Sa=!1,Au(),s.log&&(Tt.innerHTML+=`<div style="color: #76b900;">${s.log}</div>`),Ci("✔ Désinstallation de Nemotron ASR réussie !","success",5e3),setTimeout(()=>{Ts.style.display="none"},3e3)):s.status==="error"&&(ii.textContent=s.stage,si.style.width="0%",s.log&&(Tt.innerHTML+=`<div style="color: #ff3333;">${s.log}</div>`),As.style.display="flex",Ci("✖ La désinstallation a échoué.","error",5e3));return}if(t.type==="nemotron_asr_state"){Gh=!1,Ii.classList.remove("asr-loading"),Ii.classList.remove("asr-error");const s=t;if(_s=s.enabled,Ii.setAttribute("aria-pressed",_s.toString()),s.warnings&&s.warnings.length>0&&Ci("⚠ "+s.warnings.join(" | "),"warning",8e3),s.error)Ii.classList.add("asr-error"),Ci("✖ "+s.error,"error",1e4),setTimeout(()=>Ii.classList.remove("asr-error"),5e3);else if(_s){const r=s.gpu_available?"GPU NVIDIA":"CPU (mode lent)";Ci(`✔ NEMOTRON ASR ACTIVÉ — ${r}`,"success",4e3)}else Ci("NEMOTRON ASR DÉSACTIVÉ — Google SR rétabli","success",3e3);St.setNemotronActive(_s);return}if(t.type==="iptv_open"||t.type==="iptv_playlist"||t.type==="iptv_direct_stream"||t.type==="iptv_playlist_error"){aw(t);return}if(t.type==="ha_states"||t.type==="ha_state_changed"||t.type==="ha_service_result"){im(t);return}if(t.type==="obsidian_open"){dr&&(dr.classList.remove("hidden"),dr.classList.add("visible"));return}if(t.type==="obsidian_notes"&&t.notes){ra=t.notes,Vo(ra);return}if(t.type==="obsidian_note_content"){const s=t.titre||"",r=t.content||"";ka=s,Rn&&(Rn.value=s),Zi&&(Zi.value=r),Vo(ra);return}if(t.type==="obsidian_search_results"&&t.results){const r=t.results.map(o=>o.titre.toLowerCase()),a=ra.filter(o=>r.includes(o.titre.toLowerCase()));Vo(a);return}if(t.action==="show_word"){const s=t;if(s.word){const r=s.word.trim();r.split(/\s+/).filter(Boolean).length===1&&r.length<=25&&St.showWord(r,s.duration||7e3)}return}if(t.type==="jarvis_os_status_reply"){const s=t;s.installed?(xt.classList.remove("hidden"),xt.classList.add("visible"),Jn.src=`http://localhost:${s.port||3e3}`,Wr.textContent="ÉTAT: EN LIGNE",Wr.style.color="#00ff88"):(Uo.classList.remove("hidden"),Uo.classList.add("visible"),wf.style.display="block",sl.style.display="none",Tf.style.display="none");return}if(t.type==="jarvis_os_folder_picked"){const s=t;s.path&&(Vh&&(Vh.value=s.path),zc&&(zc.disabled=!1));return}if(t.type==="jarvis_os_install_progress"){const s=t;km.textContent=s.status||"Installation...",s.progress!==void 0&&(Fm.textContent=`${s.progress}%`,zm.style.width=`${s.progress}%`),s.log&&(dc.textContent+=s.log+`
`,dc.scrollTop=dc.scrollHeight),s.done&&(km.textContent="Installation terminée !",Fm.textContent="100%",zm.style.width="100%",setTimeout(()=>{Uo.classList.add("hidden"),xt.classList.remove("hidden"),Jn.src=`http://localhost:${s.port||3e3}`,Wr.textContent="ÉTAT: EN LIGNE",Wr.style.color="#00ff88",cc.disabled=!1,Hc.disabled=!1,I0.classList.add("hidden")},1500));return}if(t.type==="jarvis_os_stopped"){Wr.textContent="ÉTAT: HORS LIGNE",Wr.style.color="#ff3366";return}if(t.type==="jarvis_os_app_install_progress"){xw(t);return}t.state&&ko(t.state),typeof t.volume=="number"&&St.setVolume(t.volume),typeof t.muted=="boolean"&&L0(t.muted)}catch{}}),w.addEventListener("close",()=>{hc(!1),ko("idle"),Ww()}),w.addEventListener("error",()=>{hc(!1)})}let Ss=null,ri=null;function rl(){const n=document.getElementById("subtitle-hud");n&&(n.style.display="none"),Ss&&(clearTimeout(Ss),Ss=null),ri&&(clearInterval(ri),ri=null)}var sv;(sv=document.getElementById("subtitle-hud"))==null||sv.addEventListener("click",()=>{rl()});var rv;(rv=document.getElementById("user-speech-hud"))==null||rv.addEventListener("click",()=>{Cf()});function Cf(){Oo&&(clearTimeout(Oo),Oo=null),sr&&(clearInterval(sr),sr=null),Jo&&(Jo.style.display="none")}function Hw(){Cf(),rl(),bs&&(Jo.style.display="block",Oh.textContent="ÉCOUTE ACTIVE...")}function Vw(n){if(Cf(),rl(),!bs)return;Jo.style.display="block",Oh.textContent="";let e=0;sr=window.setInterval(()=>{e<n.length?(Oh.textContent+=n.charAt(e),e++):(sr&&clearInterval(sr),sr=null,Oo=window.setTimeout(()=>{Jo.style.display="none",Oo=null},5e3))},20)}function Gw(n){const e=document.getElementById("subtitle-hud"),t=document.getElementById("subtitle-text"),i=document.getElementById("subtitle-meta");if(n.startsWith("[HUD]")){ri&&(clearInterval(ri),ri=null),Ss&&(clearTimeout(Ss),Ss=null),e.style.display="block",i.textContent="COMPILING_SKILL_MATRIX...",i.style.color="#ffaa00";const a=n.replace("[HUD] ","").replace("[HUD]","");t.textContent=a;return}if(rl(),!bs)return;e.style.display="block",t.textContent="",i.textContent="DECRYPTING_RESPONSE...",i.style.color="rgba(0, 229, 255, 0.4)";let s=0;const r=n.length>100?15:25;ri=window.setInterval(()=>{if(s<n.length)t.textContent+=n.charAt(s),s++;else{ri&&clearInterval(ri),ri=null,i.textContent="DECRYPTION_COMPLETE [STABLE]",i.style.color="#22c55e";const a=Math.max(3e3,n.length*50);Ss=window.setTimeout(()=>{e.style.display="none",Ss=null},a)}},r)}function Ww(){Ma||(Ma=setTimeout(()=>{Ma=null,R0()},Sw))}Mc.addEventListener("click",()=>{if(!w||w.readyState!==WebSocket.OPEN)return;w.send(JSON.stringify({type:"stop_audio"})),ko("idle"),rl();const n=document.getElementById("pc-lyrics-hud");n&&(n.style.display="none")});ln.addEventListener("click",n=>{n.stopPropagation(),!Gt.classList.contains("hidden")?(Gt.classList.add("hidden"),ln.classList.remove("active")):(Gt.classList.remove("hidden"),ln.classList.add("active"))});document.addEventListener("click",n=>{const e=n.target;Gt.classList.contains("hidden")||!Gt.contains(e)&&e!==ln&&(Gt.classList.add("hidden"),ln.classList.remove("active"))});Gt.querySelectorAll(".menu-action-btn").forEach(n=>{n.addEventListener("click",()=>{const e=n.id;(e==="settings-button"||e==="agent-modele-btn"||e==="api-keys-button"||e==="shopping-toggle-btn"||e==="uninstaller-toggle-btn"||e==="winget-toggle-btn"||e==="holo-button"||e==="iptv-toggle-btn"||e==="ha-toggle-btn"||e==="browser-btn"||e==="jarvis-os-toggle-btn"||e==="print3d-toggle-btn"||e==="menu-globe-btn")&&(Gt.classList.add("hidden"),ln.classList.remove("active"))})});const qm=document.getElementById("menu-globe-btn");qm&&qm.addEventListener("click",()=>{typeof window.jarvisGlobe=="function"&&window.jarvisGlobe({globe_action:"my_location",lat:47.9742,lon:2.7708,target:"Amilly"})});Yd.addEventListener("click",()=>{const e=!(Yd.getAttribute("aria-pressed")==="true");Yd.setAttribute("aria-pressed",e.toString()),e?(St.setQuality("high"),console.log("GPU Acceleration Enabled")):(St.setQuality("low"),console.log("GPU Acceleration Disabled"))});jd.addEventListener("click",()=>{bs=!bs,jd.setAttribute("aria-pressed",bs.toString()),jd.textContent=bs?"HUD TEXT":"TEXT OFF",bs||(document.getElementById("subtitle-hud").style.display="none")});wc.addEventListener("click",()=>{Es=!Es,wc.setAttribute("aria-pressed",Es.toString()),jo.style.display=Es?"block":"none",Es&&setTimeout(()=>Fi.focus(),100)});function P0(){Es=!1,wc.setAttribute("aria-pressed","false"),jo.style.display="none"}cm&&cm.addEventListener("click",P0);const If=document.getElementById("commands-panel"),Ym=document.getElementById("commands-close"),jm=document.getElementById("commands-overlay"),Fo=document.getElementById("commands-search");function Xw(){If.style.display="block";const n=document.querySelector(".dropdown-menu");n&&(n.style.display="none"),setTimeout(()=>Fo.focus(),150)}function al(){If.style.display="none",Fo.value="",document.querySelectorAll(".cmd-item").forEach(n=>n.classList.remove("cmd-hidden")),document.querySelectorAll(".cmd-category").forEach(n=>n.style.display="")}dm&&dm.addEventListener("click",Xw);window.updateBrowserUIState=n=>{const e=document.getElementById("hud-browser-controls"),t=document.getElementById("hud-browser-dock-btn");n==="docked"?(document.body.classList.add("browser-open"),e&&e.classList.remove("hidden"),t&&(t.innerText="⚡ DÉTACHER")):n==="undocked"?(document.body.classList.remove("browser-open"),e&&e.classList.remove("hidden"),t&&(t.innerText="🔗 ANCRER")):n==="closed"&&(document.body.classList.remove("browser-open"),e&&e.classList.add("hidden"))};Nm&&Nm.addEventListener("click",()=>{w&&w.readyState===WebSocket.OPEN?w.send(JSON.stringify({type:"check_jarvis_os_status"})):zw("WS déconnecté. Impossible de vérifier JARVIS OS.")});Dm&&Dm.addEventListener("click",()=>{Uo.classList.add("hidden"),Uo.classList.remove("visible")});Hm&&Hm.addEventListener("click",()=>{xt.classList.add("hidden"),xt.classList.remove("visible"),Jn.src="",Vc&&(Vc.style.display="flex")});Jl&&xt&&Jl.addEventListener("click",()=>{w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"toggle_fullscreen"})),xt.classList.contains("fullscreen-mode")?(xt.classList.remove("fullscreen-mode"),xt.style.width="90vw",xt.style.height="85vh",xt.style.top="",xt.style.left="",xt.style.transform="",xt.style.maxWidth="1600px",Jl.textContent="[ ]"):(xt.classList.add("fullscreen-mode"),xt.style.width="100vw",xt.style.height="100vh",xt.style.top="0",xt.style.left="0",xt.style.transform="none",xt.style.maxWidth="100%",Jl.textContent="><")});Jn&&Vc&&Jn.addEventListener("load",()=>{Jn.src&&Jn.src.includes("localhost:30")&&(Vc.style.display="none")});Bm&&Bm.addEventListener("click",()=>{wf.style.display="none",sl.style.display="block"});Um&&Um.addEventListener("click",()=>{sl.style.display="none",wf.style.display="block"});Om&&Om.addEventListener("click",()=>{w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"jarvis_os_pick_folder"}))});zc&&zc.addEventListener("click",()=>{sl.style.display="none",Tf.style.display="block"});Hc&&Hc.addEventListener("click",()=>{Tf.style.display="none",sl.style.display="block"});cc&&cc.addEventListener("click",()=>{const n=Vh.value;n&&(cc.disabled=!0,Hc.disabled=!0,I0.classList.remove("hidden"),dc.textContent="",w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"jarvis_os_install",path:n})))});Vm&&Vm.addEventListener("click",()=>{w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"jarvis_os_open_shared"}))});Gm&&Gm.addEventListener("click",()=>{w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"jarvis_os_restart"})),setTimeout(()=>{Jn.src=Jn.src},5e3)});Wm&&Wm.addEventListener("click",()=>{w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"jarvis_os_stop"})),xt.classList.add("hidden"),Jn.src=""});Xm&&Xm.addEventListener("click",()=>{confirm("Voulez-vous vraiment désinstaller JARVIS OS ? Toutes les données dans le dossier sélectionné seront définitivement supprimées.")&&(w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"jarvis_os_uninstall"})),xt.classList.add("hidden"),Jn.src="")});const Jm=document.getElementById("browser-btn");Jm&&Jm.addEventListener("click",()=>{w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"open_browser"}))});const Km=document.getElementById("hud-browser-dock-btn"),Zm=document.getElementById("hud-browser-close-btn");Km&&Km.addEventListener("click",()=>{w&&w.readyState===WebSocket.OPEN&&(document.body.classList.contains("browser-open")?w.send(JSON.stringify({type:"undock_browser"})):w.send(JSON.stringify({type:"dock_browser"})))});Zm&&Zm.addEventListener("click",()=>{w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"close_browser"}))});Ym&&Ym.addEventListener("click",al);jm&&jm.addEventListener("click",al);document.addEventListener("keydown",n=>{n.key==="Escape"&&(If.style.display==="block"&&al(),Es&&P0())});Fo&&Fo.addEventListener("input",()=>{const n=Fo.value.toLowerCase().trim();document.querySelectorAll(".cmd-category").forEach(t=>{const i=t.querySelectorAll(".cmd-item");let s=0;i.forEach(r=>{var o;const a=((o=r.textContent)==null?void 0:o.toLowerCase())||"";!n||a.includes(n)?(r.classList.remove("cmd-hidden"),s++):r.classList.add("cmd-hidden")}),t.style.display=s===0?"none":""})});const Qm=document.getElementById("commands-body");Qm&&Qm.addEventListener("click",n=>{var r;const e=n.target.closest(".cmd-item");if(!e)return;const t=e.querySelector(".cmd-text");if(!t)return;let i=((r=t.textContent)==null?void 0:r.trim())??"";if(i=i.replace(/^["\u00ab\u2018\u2019\u201c\u201d]|["\u00bb\u2018\u2019\u201c\u201d]$/g,"").trim(),i.startsWith("Via le"))return;/\[.+?\]/.test(i)?eg(i):w&&w.readyState===WebSocket.OPEN?(w.send(JSON.stringify({type:"user_input",text:i})),al(),e.style.background="rgba(0, 229, 255, 0.18)",e.style.borderColor="#00e5ff",setTimeout(()=>{e.style.background="",e.style.borderColor=""},600)):eg(i)});function eg(n){al(),Es=!0,wc.setAttribute("aria-pressed","true"),jo.style.display="block",Fi.value=n,setTimeout(()=>{Fi.focus(),Fi.setSelectionRange(Fi.value.length,Fi.value.length)},100)}Fi.addEventListener("keydown",n=>{if(n.key==="Enter"){const e=Fi.value.trim();e&&w&&w.readyState===WebSocket.OPEN&&(w.send(JSON.stringify({type:"user_input",text:e})),Fi.value="")}});va.addEventListener("click",()=>{!w||w.readyState!==WebSocket.OPEN||w.send(JSON.stringify({type:"toggle_mic"}))});const aa=document.getElementById("always-listen-btn");function $w(n){aa&&(aa.classList.toggle("always-listen-active",n),aa.setAttribute("aria-pressed",String(n)),aa.title=n?"Mode écoute permanente ACTIVÉ — Cliquez pour désactiver":"Activer le mode écoute permanente — JARVIS écoute tout sans mot-clé")}aa&&aa.addEventListener("click",()=>{!w||w.readyState!==WebSocket.OPEN||w.send(JSON.stringify({type:"toggle_always_listen"}))});const wa=document.getElementById("fullscreen-btn");let Yc=!1;function qw(){wa&&(wa.innerHTML=Yc?"&#x2715;":"&#x26F6;",wa.title=Yc?"Quitter le plein écran":"Plein écran")}wa==null||wa.addEventListener("click",()=>{!w||w.readyState!==WebSocket.OPEN||(w.send(JSON.stringify({type:"toggle_fullscreen"})),Yc=!Yc,qw())});async function N0(){if(dt)try{let n=await navigator.mediaDevices.enumerateDevices(),e=n.filter(a=>a.kind==="videoinput");if(!e.some(a=>!!a.label)&&e.length>0)try{(await navigator.mediaDevices.getUserMedia({video:!0})).getTracks().forEach(o=>o.stop()),n=await navigator.mediaDevices.enumerateDevices(),e=n.filter(o=>o.kind==="videoinput")}catch(a){console.warn("Accès caméra non accordé pour les labels :",a)}const i=dt.dataset.pendingLabel;let s="";if(i){const a=e.find(o=>o.label===i);a&&(s=a.deviceId)}const r=dt.value;if(dt.innerHTML='<option value="">-- Détection automatique --</option>',e.forEach(a=>{const o=document.createElement("option");o.value=a.deviceId,o.textContent=a.label||`Caméra (${a.deviceId.substring(0,5)}...)`,dt.appendChild(o)}),s)dt.value=s,window.JARVIS_CAMERA_DEVICE_ID=s,dt.dataset.pendingLabel="",dt.dataset.pendingValue="";else{const a=dt.dataset.pendingValue;a?(dt.value=a,dt.dataset.pendingValue=""):r&&(dt.value=r)}}catch(n){console.warn("Erreur lors de l'énumération des caméras :",n)}}Cw.addEventListener("click",()=>{Ko.classList.add("visible"),N0(),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"get_settings"}))});Iw.addEventListener("click",()=>{Ko.classList.remove("visible")});Lw.addEventListener("click",()=>{Ef.style.display="flex",w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"get_settings"}))});Rw.addEventListener("click",()=>{Ef.style.display="none"});function za(){w&&w.readyState===WebSocket.OPEN&&(qt&&(qt.textContent="VÉRIFICATION...",qt.style.background="rgba(0, 229, 255, 0.2)",qt.style.color="#00e5ff"),w.send(JSON.stringify({type:"check_ollama_status"})))}rn==null||rn.addEventListener("change",()=>{const n=rn.value;localStorage.setItem("jarvis_preferred_brain",n);const e=document.getElementById("local-model-selector-wrap");n==="local_uncensored"?(Ms&&(Ms.style.display="block"),ws&&(ws.style.display="block"),e&&(e.style.display="block"),za()):(Ms&&(Ms.style.display="none"),ws&&(ws.style.display="none"),e&&(e.style.display="none")),Ha(void 0,n)});iu==null||iu.addEventListener("click",()=>{za()});su==null||su.addEventListener("click",()=>{var e;const n=((e=document.querySelector('input[name="local_model_choice"]:checked'))==null?void 0:e.value)||"dolphin3";Tc&&(Tc.style.display="block"),Ac&&(Ac.textContent="Initialisation du téléchargement..."),Cc&&(Cc.textContent="0%"),Ic&&(Ic.style.width="0%"),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"pull_ollama_model",model:n}))});document.querySelectorAll('input[name="local_model_choice"]').forEach(n=>{n.addEventListener("change",()=>{const e=n.value;w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"set_local_model",model:e}));const t=document.getElementById("local-model-save-confirm");t&&(t.style.display="block",setTimeout(()=>{t.style.display="none"},2e3)),za()})});function Wh(){w&&w.readyState===WebSocket.OPEN&&(Tn&&(Tn.textContent="VÉRIFICATION...",Tn.style.background="rgba(0, 255, 136, 0.2)",Tn.style.color="#00ff88"),w.send(JSON.stringify({type:"check_kokoro_status"})))}function D0(){w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"check_local_tts_status"}))}function Xh(n){const e=n.startsWith("openai_"),t=n.startsWith("piper_")||n.startsWith("chatterbox_");if(co&&(co.style.display=e?"block":"none"),gm&&(gm.style.display=t?"block":"none"),vm&&(vm.style.display=t?"block":"none"),Dc&&(Dc.style.display=n.startsWith("chatterbox_")?"block":"none"),t&&D0(),e&&co){const i=document.getElementById("settings-api-openai-key"),s=!!(i!=null&&i.value.trim());co.style.borderColor=s?"rgba(16, 163, 127, 0.45)":"rgba(255, 51, 102, 0.65)",co.style.color=s?"#43e6b4":"#ff6688"}}Yt==null||Yt.addEventListener("change",()=>{const n=Yt.value,e=document.getElementById("elevenlabs-voice-badge");e&&(e.style.display=n.startsWith("elevenlabs_")?"block":"none"),n.startsWith("kokoro_")?(Qr&&(Qr.style.display="block"),ea&&(ea.style.display="block"),Wh()):(Qr&&(Qr.style.display="none"),ea&&(ea.style.display="none")),Xh(n)});tr==null||tr.addEventListener("click",()=>{const n=(Yt==null?void 0:Yt.value)||"piper_fr_FR-siwis-medium";oi&&(oi.textContent="Téléchargement ou vérification de la voix Piper sélectionnée..."),w&&w.readyState===WebSocket.OPEN&&(tr.disabled=!0,w.send(JSON.stringify({type:"install_local_tts",engine:"piper",voice:n})))});nr==null||nr.addEventListener("click",()=>{oi&&(oi.textContent="Installation de Chatterbox en cours (téléchargement volumineux)..."),w&&w.readyState===WebSocket.OPEN&&(nr.disabled=!0,w.send(JSON.stringify({type:"install_local_tts",engine:"chatterbox"})))});ru==null||ru.addEventListener("click",()=>{Lc&&(Lc.style.display="block"),Rc&&(Rc.textContent="Initialisation de Kokoro-TTS..."),Pc&&(Pc.textContent="0%"),Nc&&(Nc.style.width="0%"),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"install_kokoro_tts"}))});Jd==null||Jd.addEventListener("click",()=>{Sf.style.display="flex";const n=document.getElementById("local-model-selector-wrap");rn&&rn.value==="local_uncensored"?(Ms&&(Ms.style.display="block"),ws&&(ws.style.display="block"),n&&(n.style.display="block"),za()):n&&(n.style.display="none"),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"get_agent_models"}))});Kd==null||Kd.addEventListener("click",()=>{Sf.style.display="none"});Zd==null||Zd.addEventListener("click",()=>{if(jc(),w&&w.readyState===WebSocket.OPEN){const n=kh.querySelectorAll(".agent-model-select"),e={};n.forEach(t=>{const i=t.dataset.agent;i&&(e[i]=t.value)}),w.send(JSON.stringify({type:"set_agent_models",models:e}))}Sf.style.display="none"});function Ha(n,e){const t=document.getElementById("agent-tone-badge");if(!t)return;const i=n!==void 0?n:localStorage.getItem("jarvis_agent_tone")||"default",s=e!==void 0?e:(rn==null?void 0:rn.value)||localStorage.getItem("jarvis_preferred_brain")||"auto";i==="astro"?(t.innerHTML='<span style="font-size: 10px;">🔴</span> ASTRO TRASH',t.style.display="flex",t.style.borderColor="rgba(255, 51, 102, 0.4)",t.style.boxShadow="0 0 10px rgba(255, 51, 102, 0.25)",t.style.color="#ff3366"):i==="spicy"?(t.innerHTML='<span style="font-size: 10px;">🔞</span> UNFILTERED',t.style.display="flex",t.style.borderColor="rgba(255, 105, 180, 0.4)",t.style.boxShadow="0 0 10px rgba(255, 105, 180, 0.25)",t.style.color="#ff69b4"):s==="local_uncensored"?(t.innerHTML='<span style="font-size: 10px;">🔴</span> LLM LOCAL',t.style.display="flex",t.style.borderColor="rgba(0, 255, 136, 0.4)",t.style.boxShadow="0 0 10px rgba(0, 255, 136, 0.25)",t.style.color="#00ff88"):t.style.display="none"}function Yw(n){Ha(n)}Ha();Qd==null||Qd.addEventListener("click",()=>{Mf.style.display="flex",w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"get_settings"}))});eu==null||eu.addEventListener("click",()=>{Mf.style.display="none"});tu==null||tu.addEventListener("click",()=>{var t;const n=((t=document.querySelector('input[name="agent_tone_choice"]:checked'))==null?void 0:t.value)||"default",e=(Ps==null?void 0:Ps.value.trim())||"";if(localStorage.setItem("jarvis_agent_tone",n),Ha(n),w&&w.readyState===WebSocket.OPEN){const i={};e&&(i.XAI_API_KEY=e),w.send(JSON.stringify({type:"update_settings",settings:{agent_tone:n,api_keys:i}}))}Mf.style.display="none"});let Lf=!1;const B0=document.getElementById("holo-overlay");function jw(){Lf=!0,B0.style.display="block",Do.setAttribute("aria-pressed","true"),WM()}function U0(){Lf=!1,XM(),B0.style.display="none",Do.setAttribute("aria-pressed","false")}Do==null||Do.addEventListener("click",()=>{Lf?U0():jw()});var av;(av=document.getElementById("holo-close-btn"))==null||av.addEventListener("click",U0);function jc(){var o,l,c,u,d,f;const n=Bw.value,e=Uw.value,t=Fh.checked,i=dt?dt.selectedIndex:0,s=i>0?i-1:null,r=dt?dt.value:"",a={user_name:M0.value.trim(),user_age:w0.value.trim(),user_city:T0.value.trim(),mic_device_index:n!==""?parseInt(n,10):null,mic_dynamic_sensitivity:cr.checked,mic_sensitivity:parseInt(jn.value,10),custom_apps:Wn,ha_custom_entities:Fa,musique_lien:C0.value.trim(),image_search_engine:A0.value,reminders:Wi,obsidian_vault_path:zh?zh.value.trim():"",wake_word:Hh?Hh.value.trim():"jarvis",voice:Yt?Yt.value:"male",launch_on_startup:kc?kc.checked:!1,orb_style:e,show_clock_hud:t,camera_device_index:s,camera_device_id:r,camera_device_label:dt&&i>0?dt.options[i].text:"",preferred_brain:rn?rn.value:"auto",av_live_protection:Uc?Uc.checked:!1,agent_tone:((o=document.querySelector('input[name="agent_tone_choice"]:checked'))==null?void 0:o.value)||localStorage.getItem("jarvis_agent_tone")||"default",api_keys:{ANTHROPIC_API_KEY:((l=document.getElementById("settings-api-anthropic-key"))==null?void 0:l.value)||"",MISTRAL_API_KEY:((c=document.getElementById("settings-api-mistral-key"))==null?void 0:c.value)||"",OPENAI_API_KEY:((u=document.getElementById("settings-api-openai-key"))==null?void 0:u.value)||"",XAI_API_KEY:(Ps==null?void 0:Ps.value.trim())||((d=document.getElementById("settings-api-grok-key"))==null?void 0:d.value)||"",ELEVENLABS_API_KEY:((f=document.getElementById("settings-api-elevenlabs-key"))==null?void 0:f.value)||""}};w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"update_settings",settings:a})),St.setTheme(e),Gi&&(Gi.style.display=t?"":"none"),window.JARVIS_CAMERA_DEVICE_ID=r}function od(n=!1){um.innerHTML="",Wn.forEach((e,t)=>{const i=document.createElement("div");i.className="settings-app-item",i.innerHTML=`
      <div style="flex: 1;">
        <input type="text" class="settings-app-rename-input" data-index="${t}" value="${e.label}" style="background: transparent; border: none; border-bottom: 1px dashed rgba(0, 229, 255, 0.4); color: #00e5ff; font-family: inherit; font-size: 14px; font-weight: bold; width: 90%; outline: none; margin-bottom: 4px;" title="Cliquez pour renommer le mot-clé vocal">
        <br>
        <span style="font-size:10px;color:rgba(0,229,255,0.5)">${e.exe_path.replace(/\\/g,"\\\\")}</span>
      </div>
      <div class="settings-app-remove" data-index="${t}">[ X ]</div>
    `,um.appendChild(i)}),document.querySelectorAll(".settings-app-remove").forEach(e=>{e.addEventListener("click",t=>{const i=parseInt(t.target.getAttribute("data-index")||"0",10);Wn.splice(i,1),od(!0)})}),document.querySelectorAll(".settings-app-rename-input").forEach(e=>{e.addEventListener("change",t=>{const i=t.target,s=parseInt(i.getAttribute("data-index")||"0",10),r=i.value.trim();r&&s<Wn.length?(Wn[s].label=r,Wn[s].id=r.toLowerCase().replace(/[^a-z0-9]/g,"_"),jc()):i.value=Wn[s].label})}),n&&jc()}function Jw(n){const e=document.getElementById("settings-mic"),t=document.getElementById("mic-not-detected-warning"),i=document.getElementById("mic-pyaudio-warning");if(!e)return;if(n.pyaudio_available===!1){e.innerHTML='<option value="" disabled>⚠ PyAudio non installé — micro désactivé</option>',e.disabled=!0,i&&(i.style.display="block");return}e.disabled=!1,e.innerHTML='<option value="">-- Détection automatique --</option>',i&&(i.style.display="none");const s=n.mic_list;s&&Array.isArray(s)&&s.length>0?(s.forEach(r=>{const a=document.createElement("option");a.value=String(r.index),a.textContent=`[${r.index}] ${r.name}`,r.index===n.mic_device_index&&(a.selected=!0),e.appendChild(a)}),t&&(t.style.display="none")):t&&(t.style.display="block")}function Kw(n){const e=document.getElementById("settings-orb-style"),t=n.orb_style&&typeof n.orb_style=="string"?n.orb_style:"default";e&&(e.value=t),St.setTheme(t)}Nw.addEventListener("click",()=>{const n=hm.value.trim(),e=fm.value.trim();if(n&&e){const t=n.toLowerCase().replace(/[^a-z0-9]/g,"_");Wn.push({id:t,label:n,exe_path:e}),hm.value="",fm.value="",od(!0)}});Bo&&Bo.addEventListener("click",()=>{Bo.textContent="🔍 SCAN...",w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"detect_apps"}))});Di&&Di.addEventListener("change",()=>{const n=Di.value,e=Di.options[Di.selectedIndex].text;if(n&&e){if(!Wn.some(i=>i.exe_path===n)){const i=e.toLowerCase().replace(/[^a-z0-9]/g,"_");Wn.push({id:i,label:e,exe_path:n}),od(!0)}Di.value=""}});Dw.addEventListener("click",()=>{jc(),Ko.classList.remove("visible")});jn&&Bc&&jn.addEventListener("input",()=>{Bc.textContent=jn.value});cr&&jn&&zi&&cr.addEventListener("change",()=>{cr.checked?(zi.style.opacity="0.35",zi.style.pointerEvents="none",jn.disabled=!0):(zi.style.opacity="1",zi.style.pointerEvents="auto",jn.disabled=!1)});Pw.addEventListener("click",()=>{const n=document.getElementById("settings-api-gemini-enabled"),e=document.getElementById("settings-api-groq-enabled"),t=document.getElementById("settings-api-youtube-enabled"),i=document.getElementById("settings-api-grok-enabled"),s=document.getElementById("settings-api-serpapi-enabled"),r=document.getElementById("settings-api-anthropic-enabled"),a=document.getElementById("settings-api-mistral-enabled"),o=document.getElementById("settings-api-openai-enabled"),l=document.getElementById("settings-api-windy-enabled"),c=document.getElementById("settings-api-gemini-key"),u=document.getElementById("settings-api-groq-key"),d=document.getElementById("settings-api-youtube-key"),f=document.getElementById("settings-api-grok-key"),p=document.getElementById("settings-api-serpapi-key"),v=document.getElementById("settings-api-anthropic-key"),g=document.getElementById("settings-api-mistral-key"),m=document.getElementById("settings-api-openai-key"),h=document.getElementById("settings-api-windy-key"),x=document.getElementById("settings-api-elevenlabs-key"),E=document.getElementById("settings-api-elevenlabs-enabled"),_={api_gemini_enabled:n?n.checked:!0,api_groq_enabled:e?e.checked:!0,api_youtube_enabled:t?t.checked:!0,api_grok_enabled:i?i.checked:!0,api_serpapi_enabled:s?s.checked:!0,api_anthropic_enabled:r?r.checked:!0,api_mistral_enabled:a?a.checked:!0,api_openai_enabled:o?o.checked:!0,api_windy_enabled:l?l.checked:!0,api_elevenlabs_enabled:E?E.checked:!0,api_keys:{GEMINI_API_KEY:c?c.value.trim():"",GROQ_API_KEY:u?u.value.trim():"",YOUTUBE_API_KEY:d?d.value.trim():"",XAI_API_KEY:f?f.value.trim():"",SERPAPI_API_KEY:p?p.value.trim():"",ANTHROPIC_API_KEY:v?v.value.trim():"",MISTRAL_API_KEY:g?g.value.trim():"",OPENAI_API_KEY:m?m.value.trim():"",WINDY_API_KEY:h?h.value.trim():"",ELEVENLABS_API_KEY:x?x.value.trim():""}};w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"update_settings",settings:_}));const R=h?h.value.trim():"";fr.setApiKey(R),yr(),Ef.style.display="none"});document.querySelectorAll(".toggle-password-eye").forEach(n=>{n.addEventListener("click",()=>{const e=n.getAttribute("data-target");if(e){const t=document.getElementById(e);t&&(t.type==="password"?(t.type="text",n.textContent="🙈"):(t.type="password",n.textContent="👁️"))}})});function ld(){nu.innerHTML="";const n=Fa[$c];if(n.length===0){const e=document.createElement("div");e.style.cssText="padding:10px;font-size:11px;color:rgba(0,229,255,0.3);text-align:center;",e.textContent="Aucun appareil — ajoutez-en un ci-dessous",nu.appendChild(e);return}n.forEach((e,t)=>{const i=document.createElement("div");i.className="settings-app-item",i.innerHTML=`
      <div>
        <strong style="text-transform:capitalize">${e.nom}</strong>
        <br><span style="font-size:10px;color:rgba(0,229,255,0.45)">${e.entity_id}</span>
      </div>
      <div class="settings-app-remove ha-remove" data-index="${t}">[ X ]</div>
    `,nu.appendChild(i)}),document.querySelectorAll(".ha-remove").forEach(e=>{e.addEventListener("click",t=>{const i=parseInt(t.target.getAttribute("data-index")||"0",10);Fa[$c].splice(i,1),ld()})})}document.querySelectorAll(".ha-tab-btn").forEach(n=>{n.addEventListener("click",()=>{document.querySelectorAll(".ha-tab-btn").forEach(e=>e.classList.remove("active")),n.classList.add("active"),$c=n.dataset.tab,ld()})});Ow.addEventListener("click",()=>{const n=pm.value.trim(),e=mm.value.trim();n&&e&&(Fa[$c].push({nom:n,entity_id:e}),pm.value="",mm.value="",ld())});function Zw(){const n=document.getElementById("boot-overlay"),e=document.getElementById("boot-modules"),t=document.getElementById("boot-progress-bar"),i=document.getElementById("boot-progress-label"),s=document.getElementById("boot-status-text"),r=document.getElementById("boot-final-text"),a=document.getElementById("boot-build-year");if(!n)return;a&&(a.textContent=new Date().getFullYear().toString());const o=["NEURAL_NETWORK_CORE","SPEECH_RECOGNITION","KNOWLEDGE_DATABASE","VISION_SYSTEM","AUDIO_SYNTHESIS_TTS","HOME_AUTOMATION_LINK","COMM_PROTOCOLS"],l=o.length+1;let c=0;function u(g){const m=Math.round(g/l*100);t.style.width=`${m}%`,i.textContent=`CHARGEMENT... ${m}%`}function d(g){const m=document.createElement("div");return m.className="boot-module-line",m.innerHTML=`
      <span class="boot-module-name">${g}</span>
      <span class="boot-module-dots"></span>
      <span class="boot-module-status pending">INITIALISATION</span>
    `,e.appendChild(m),m}function f(g,m="ok"){const h=g.querySelector(".boot-module-status");h.classList.remove("pending"),m==="ok"?(h.textContent="[ ONLINE ]",h.classList.add("online"),c++,u(c)):(h.textContent="[ EN ATTENTE ]",h.classList.add("waiting"))}function p(){u(l),i.textContent="CHARGEMENT... 100%",s.textContent="SYSTÈMES OPÉRATIONNELS — BONNE JOURNÉE",r.style.opacity="1",r.style.transform="scale(1)",setTimeout(()=>{n.style.opacity="0",setTimeout(()=>{n.style.display="none";const g=document.getElementById("first-launch-modal");if(g&&!localStorage.getItem("jarvis_first_launch_done_v9")){g.classList.remove("hidden"),g.style.display="flex";const m=document.getElementById("first-launch-btn-site"),h=document.getElementById("first-launch-btn-close"),x=()=>{localStorage.setItem("jarvis_first_launch_done_v9","true"),g.classList.add("hidden"),g.style.display="none"};m&&(m.onclick=()=>{window.open("https://www.techenclair.fr","_blank"),x()}),h&&(h.onclick=x)}},900)},1600)}o.forEach((g,m)=>{const h=250+m*280;setTimeout(()=>{const x=d(g);setTimeout(()=>f(x,"ok"),200)},h)});const v=250+o.length*280;setTimeout(()=>{const g=d("SERVER_CONNECTION");s.textContent="CONNEXION AU SERVEUR EN COURS...",E0?setTimeout(()=>{f(g,"ok"),setTimeout(p,350)},250):(f(g,"wait"),ga=()=>{const m=g.querySelector(".boot-module-status");m.classList.remove("waiting"),m.textContent="[ ONLINE ]",m.classList.add("online"),c++,setTimeout(p,350)},setTimeout(()=>{ga&&(ga=null,n.style.opacity="0",setTimeout(()=>{n.style.display="none"},900))},25e3))},v)}hc(!1);ko("idle");L0(!1);gM();qo();ow(w);cw(w);bw();window._jarvisWs=w;Zw();setTimeout(()=>{const n=document.getElementById("user-tip");n&&(n.style.opacity="0",setTimeout(()=>{n.style.display="none"},1e3))},1e4);function Qw(){zl.style.display="block",zl.innerHTML="",[...kw].sort(()=>.5-Math.random()).slice(0,16).forEach((t,i)=>{const s=i%2===1,r=document.createElement("div");r.className=`help-widget ${s?"right":""}`;const o=160+Math.floor(i/2)*95+Math.random()*15;r.style.top=`${o}px`;const l=30+Math.random()*40;s?r.style.right=`${l}px`:r.style.left=`${l}px`,r.style.animation=`float ${2+Math.random()*2}s ease-in-out infinite`,r.style.animationDelay=`${Math.random()*1}s`,r.innerHTML=`
      <div class="help-widget-title" style="display:flex; justify-content: space-between;">
        <span>CAPACITÉ ${Math.floor(Math.random()*999)}</span>
        <span style="opacity:0.3">[SYNC]</span>
      </div>
      <div class="help-widget-cmd">"${t}"</div>
    `,zl.appendChild(r),setTimeout(()=>r.classList.add("visible"),i*800)}),setTimeout(()=>{document.querySelectorAll(".help-widget").forEach((i,s)=>{setTimeout(()=>i.classList.remove("visible"),s*100)}),setTimeout(()=>zl.style.display="none",2e3)},2e4)}function e1(n){$h(),$n=n,qc=n,S0.style.display="block",Jc(),uc=window.setInterval(()=>{$n--,Jc(),$n<=0&&(No.textContent="FINISH",No.style.color="#ff3d00",setTimeout(()=>$h(),3e3))},1e3)}function $h(){uc&&(clearInterval(uc),uc=null),S0.style.display="none"}function t1(n){$n+=n,qc+=n,Jc()}function n1(n){$n=Math.max(0,$n-n),Jc()}function Jc(){const n=Math.floor($n/60),e=$n%60;No.textContent=`${n.toString().padStart(2,"0")}:${e.toString().padStart(2,"0")}`;const t=(qc-$n)/qc*100;Aw.style.width=`${t}%`,$n<=10?No.style.color=$n%2===0?"#ff3d00":"#00e5ff":No.style.color="#00e5ff"}R0();function O0(){const n=new Date,e=n.toLocaleTimeString("fr-FR",{hour12:!1}),t=document.getElementById("globe-clock");t&&(t.textContent=e);const i=document.getElementById("orb-time-display");i&&(i.textContent=e);const s=document.getElementById("orb-date-display");s&&(s.textContent=n.toLocaleDateString("fr-FR",{day:"2-digit",month:"2-digit",year:"numeric"}))}setInterval(O0,1e3);O0();function i1(n){return Math.min(100,Math.max(0,(n-10)/20*100))}function s1(n){const e=document.getElementById("temp-panel");if(!e)return;const t=parseFloat(n.temperature)||0;document.getElementById("tp-piece").textContent=n.piece.toUpperCase(),document.getElementById("tp-temp").textContent=String(Math.round(t));const i=document.getElementById("tp-hum-row");n.humidite?(document.getElementById("tp-hum").textContent=n.humidite,i.style.display="flex"):i.style.display="none";const s=i1(t);document.getElementById("tp-marker").style.left=`${s}%`,e.classList.add("tp-visible")}function r1(){const n=document.getElementById("temp-panel");n&&(n.classList.remove("tp-visible"),n.style.left="",n.style.top="",n.style.transform="")}var ov;(ov=document.getElementById("tp-close-btn"))==null||ov.addEventListener("click",r1);const a1={0:"☀️",1:"🌤",2:"⛅",3:"☁️",45:"🌫",48:"🌫",51:"🌦",53:"🌦",55:"🌧",61:"🌧",63:"🌧",65:"🌧",71:"🌨",73:"🌨",75:"❄️",77:"🌨",80:"🌦",81:"🌦",82:"⛈",85:"🌨",86:"❄️",95:"⛈",96:"⛈",99:"⛈"};function o1(n){const e=document.getElementById("weather-panel");e&&(document.getElementById("wp-city").textContent=n.ville.toUpperCase(),document.getElementById("wp-temp").textContent=String(n.temperature),document.getElementById("wp-desc").textContent=n.description.toUpperCase(),document.getElementById("wp-feels").textContent=String(n.ressenti),document.getElementById("wp-humidity").textContent=String(n.humidite),document.getElementById("wp-wind").textContent=String(n.vent),document.getElementById("wp-icon").textContent=a1[n.code]??"🌡",e.classList.add("wp-visible"))}function l1(){const n=document.getElementById("weather-panel");n&&(n.classList.remove("wp-visible"),n.style.left="",n.style.right="",n.style.top="",n.style.transform="")}var lv;(lv=document.getElementById("wp-close-btn"))==null||lv.addEventListener("click",l1);function cn(n,e){let t=!1,i=0,s=0;e.style.cursor="grab",e.addEventListener("mousedown",r=>{if(r.target.closest("button, input, select, textarea, span[id*='close'], .close"))return;t=!0;const o=n.getBoundingClientRect();n.style.left=`${o.left}px`,n.style.top=`${o.top}px`,n.style.right="auto",n.style.bottom="auto",n.style.transform="none",i=r.clientX-o.left,s=r.clientY-o.top,e.style.cursor="grabbing",r.preventDefault()}),document.addEventListener("mousemove",r=>{if(!t)return;const a=Math.max(0,Math.min(r.clientX-i,window.innerWidth-n.offsetWidth)),o=Math.max(0,Math.min(r.clientY-s,window.innerHeight-n.offsetHeight));n.style.left=`${a}px`,n.style.top=`${o}px`}),document.addEventListener("mouseup",()=>{t&&(t=!1,e.style.cursor="grab")})}const zo=document.getElementById("temp-panel"),tg=zo==null?void 0:zo.querySelector(".tp-header");zo&&tg&&cn(zo,tg);const Ho=document.getElementById("weather-panel"),ng=Ho==null?void 0:Ho.querySelector(".wp-header");Ho&&ng&&cn(Ho,ng);Gi&&cn(Gi,Gi);const ig=document.getElementById("keyboard-header");jo&&ig&&cn(jo,ig);const On=document.getElementById("recipe-modal"),sg=document.getElementById("close-recipe"),rg=document.getElementById("recipe-header");sg&&On&&sg.addEventListener("click",()=>{On.classList.add("hidden")});if(On&&rg){let n=!1,e=0,t=0;rg.addEventListener("mousedown",i=>{n=!0;const s=On.getBoundingClientRect();e=i.clientX-s.left,t=i.clientY-s.top,On.style.cursor="grabbing"}),document.addEventListener("mousemove",i=>{if(!n)return;let s=i.clientX-e,r=i.clientY-t;const a=window.innerWidth-On.offsetWidth,o=window.innerHeight-On.offsetHeight;s=Math.max(0,Math.min(s,a)),r=Math.max(0,Math.min(r,o)),On.style.left=`${s}px`,On.style.top=`${r}px`,On.style.transform="none"}),document.addEventListener("mouseup",()=>{n&&(n=!1,On.style.cursor="default")})}let ag=0,mi=600;function c1(n,e){const t=document.getElementById("image-panels-container");if(!t)return;const i=document.createElement("div");i.className="img-panel",i.addEventListener("mousedown",()=>{mi++,i.style.zIndex=mi.toString()});const s=ag%6*30,r=Math.max(20,(window.innerWidth-420)/2+s),a=Math.max(20,(window.innerHeight-380)/2+s);i.style.left=`${r}px`,i.style.top=`${a}px`,ag++,i.innerHTML=`
    <div class="img-panel-scanlines"></div>
    <div class="img-panel-corner-tr"></div>
    <div class="img-panel-corner-bl"></div>
    <div class="img-panel-header">
      <div class="img-panel-drag-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 9l7-7 7 7M5 15l7 7 7-7" />
        </svg>
      </div>
      <div class="img-panel-title">IMAGE_SCAN // ${n.toUpperCase()}</div>
      <button class="img-panel-close">&times;</button>
    </div>
    <div class="img-panel-status">
      <span>GRID STATUS: ACTIVE</span>
      <span class="img-panel-meta">FOUND: ${e.length} SECURE_NODES</span>
    </div>
    <div class="img-panel-grid"></div>
    <div class="img-panel-footer">
      <span>SYS.LOC: LOCAL_HUD</span>
      <span>JARVIS_V2.6</span>
    </div>
  `;const o=i.querySelector(".img-panel-grid");if(e.length===0){const u=document.createElement("div");u.style.gridColumn="span 3",u.style.padding="20px",u.style.textAlign="center",u.style.fontSize="10px",u.style.color="rgba(0, 229, 255, 0.4)",u.textContent="NO SECURE NODE RESOLVED",o.appendChild(u)}else e.forEach((u,d)=>{const f=document.createElement("div");f.className="img-panel-item",f.style.animationDelay=`${d*.08}s`;const p=document.createElement("img");p.src=u,p.alt=n,p.loading="lazy",p.onerror=()=>{p.src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100' height='100' fill='rgba(0,8,20,0.8)'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Courier, monospace' font-size='10' fill='%23ff3366'>LOAD_ERR</text></svg>"},f.appendChild(p),f.addEventListener("click",()=>{d1(u,n)}),o.appendChild(f)});i.querySelector(".img-panel-close").addEventListener("click",()=>{i.classList.remove("visible"),setTimeout(()=>{i.remove()},400)});const c=i.querySelector(".img-panel-header");cn(i,c),t.appendChild(i),i.offsetWidth,i.classList.add("visible")}function d1(n,e){const t=document.createElement("div");t.className="img-zoom-overlay",t.innerHTML=`
    <button class="img-zoom-close">CLOSE [ESC]</button>
    <img src="${n}" alt="${e}" />
    <div class="img-zoom-label">RESOLVED NODE // ${e.toUpperCase()}</div>
  `;const i=()=>{t.remove(),document.removeEventListener("keydown",s)},s=r=>{r.key==="Escape"&&i()};t.addEventListener("click",r=>{(r.target===t||r.target.classList.contains("img-zoom-close"))&&i()}),document.addEventListener("keydown",s),document.body.appendChild(t)}const At=document.getElementById("av-panel"),og=document.getElementById("av-panel-header"),lg=document.getElementById("av-panel-close-btn"),gr=document.getElementById("av-cancel-btn"),qh=document.getElementById("av-progress-bar-fill"),Yh=document.getElementById("av-progress-percent"),$s=document.getElementById("av-status-label"),jh=document.getElementById("av-threats-count"),k0=document.getElementById("av-current-file"),_t=document.getElementById("av-console");let Va=!1,Vn=[],wo=0;At&&og&&cn(At,og);function Rf(){if(!At)return;const n=Math.max(20,(window.innerWidth-460)/2),e=Math.max(20,(window.innerHeight-420)/2);At.style.left=`${n}px`,At.style.top=`${e}px`,At.style.right="auto",At.style.bottom="auto",At.style.transform="none",At.classList.remove("threat-detected"),At.classList.remove("hidden"),At.offsetWidth,At.classList.add("visible"),$s.textContent="SYS_STATUS: INITIALISATION",jh.textContent="MENACES DÉTECTÉES: 0",qh.style.width="0%",Yh.textContent="0%",k0.textContent="CONNEXION AU NOYAU DE SÉCURITÉ...",_t.innerHTML='<div class="av-console-line info">[INFO] Initialisation du système de sécurité JARVIS v2.6...</div>',Vn=[],wo=0;const t=document.getElementById("av-threats-list");t&&(t.innerHTML="",t.classList.add("hidden"));const i=At.querySelector(".av-radar-container"),s=At.querySelector(".av-progress-bar-container"),r=document.getElementById("av-current-file");i&&(i.style.display=""),s&&(s.style.display=""),r&&(r.style.display=""),gr.textContent="ANNULER",gr.disabled=!1,Va=!0,w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"av_scan_start"}))}function F0(){At&&(Va&&z0(),At.classList.remove("visible"),setTimeout(()=>{At.classList.add("hidden")},400))}function z0(){Va=!1,w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"av_scan_cancel"})),gr.textContent="FERMER"}lg&&lg.addEventListener("click",F0);gr&&gr.addEventListener("click",()=>{Va?z0():F0()});function u1(n){if(_t){if(n.type==="av_start"){const e=document.createElement("div");e.className="av-console-line info",e.textContent=`[NOYAU] ${n.message||"Moteur antivirus démarré."}`,_t.appendChild(e),_t.scrollTop=_t.scrollHeight}else if(n.type==="av_progress"){if(n.percent!==void 0&&(qh.style.width=`${n.percent}%`,Yh.textContent=`${n.percent}%`),n.step&&($s.textContent=`SYS_STATUS: ${n.step.toUpperCase()}_SCAN`),n.threats_found!==void 0&&(jh.textContent=`MENACES DÉTECTÉES: ${n.threats_found}`),n.message){k0.textContent=n.message;const e=document.createElement("div");e.className="av-console-line",n.step==="registry"?e.textContent=`[REGISTRE] ${n.message}`:n.step==="processes"?e.textContent=`[PROCESSUS] ${n.message}`:e.textContent=`[FICHIER] ${n.message}`,_t.appendChild(e),_t.scrollTop=_t.scrollHeight}}else if(n.type==="av_threat_detected"&&n.threat){Vn.push(n.threat),At.classList.add("threat-detected");const e=document.createElement("div");e.className="av-console-line threat",e.textContent=`[DANGER] Menace détectée : ${n.threat.class} -> ${n.threat.name} (${n.threat.desc})`,_t.appendChild(e),_t.scrollTop=_t.scrollHeight}else if(n.type==="av_complete"){Va=!1,gr.textContent="FERMER",qh.style.width="100%",Yh.textContent="100%";const e=document.createElement("div");n.status==="infected"?(At.classList.add("threat-detected"),$s.textContent="SYS_STATUS: VULNÉRABLE",e.className="av-console-line threat",e.textContent=`[TERMINE] Analyse terminée. Menaces détectées : ${n.threats?n.threats.length:Vn.length}. Système vulnérable.`,Vn=n.threats||Vn,wo=0,h1()):n.status==="error"?($s.textContent="SYS_STATUS: ERREUR",e.className="av-console-line threat",e.textContent=`[ERREUR] ${n.message||"Une erreur système est survenue pendant le scan."}`):($s.textContent="SYS_STATUS: SAIN",e.className="av-console-line success",e.textContent="[TERMINE] Analyse terminée. Aucune menace détectée. Système entièrement sécurisé."),_t.appendChild(e),_t.scrollTop=_t.scrollHeight}else if(n.type==="av_cancel"){Va=!1,gr.textContent="FERMER",$s.textContent="SYS_STATUS: INTERROMPU";const e=document.createElement("div");e.className="av-console-line info",e.textContent=`[INTERROMPU] ${n.message||"L'analyse antivirus a été annulée."}`,_t.appendChild(e),_t.scrollTop=_t.scrollHeight}else if(n.type==="av_live_threat_intercepted"&&n.threat){const e=document.createElement("div");e.className="av-console-line threat",e.textContent=`[INTERCEPTION LIVE] Menace neutralisée : ${n.threat.class} -> ${n.threat.name} (${n.threat.desc})`,_t&&(_t.appendChild(e),_t.scrollTop=_t.scrollHeight);const t=document.createElement("div");t.className="security-toast",t.innerHTML=`
      <div class="security-toast-header">
        <span>🛡️ INTERCEPTION SÉCURITÉ LIVE</span>
        <button class="security-toast-close">&times;</button>
      </div>
      <div class="security-toast-body">
        <strong>Menace :</strong> ${n.threat.class}<br>
        <strong>Objet :</strong> ${n.threat.name}<br>
        <strong>Statut :</strong> Neutralisé & sécurisé<br>
        <span class="security-toast-target">${n.threat.target}</span>
      </div>
    `,document.body.appendChild(t);const i=t.querySelector(".security-toast-close");i&&i.addEventListener("click",()=>{t.remove()}),setTimeout(()=>{t.parentNode&&t.remove()},15e3)}else if(n.type==="av_action_result"){const e=Vn.findIndex(i=>i.target===n.threat_target),t=document.createElement("div");if(n.success){if(t.className="av-console-line success",t.textContent=`[RÉSOLU] Action '${n.action.toUpperCase()}' : ${n.message}`,e!==-1){const i=document.getElementById(`av-threat-${e}`);if(i&&!i.classList.contains("resolved")){i.classList.add("resolved"),i.querySelectorAll(".av-action-btn").forEach(o=>o.disabled=!0);const r=document.createElement("div");r.className="av-threat-status-badge";let a="RÉSOLU";if(n.action==="delete"?a="SUPPRIMÉ":n.action==="clean"?a="NETTOYÉ":n.action==="quarantine"?a="MIS EN QUARANTAINE":n.action==="allow"&&(a="AUTORISÉ"),r.textContent=`◈ STATUT: ${a}`,i.appendChild(r),wo++,jh.textContent=`MENACES DÉTECTÉES: ${Vn.length-wo}`,wo===Vn.length){At.classList.remove("threat-detected"),$s.textContent="SYS_STATUS: SAIN";const o=document.createElement("div");o.className="av-console-line success",o.textContent="[SYSTEME] Résolution complète. Toutes les menaces ont été traitées.",_t.appendChild(o),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"av_speak",text:"Toutes les menaces détectées ont été résolues, Mickael. Votre système est entièrement sécurisé."}))}}}}else if(t.className="av-console-line threat",t.textContent=`[ÉCHEC] Action '${n.action.toUpperCase()}' sur la cible ${n.threat_target} : ${n.message}`,e!==-1){const i=document.getElementById(`av-threat-${e}`);i&&i.querySelectorAll(".av-action-btn").forEach(r=>r.disabled=!1)}_t.appendChild(t),_t.scrollTop=_t.scrollHeight}}}function h1(){const n=document.getElementById("av-threats-list");if(!n)return;n.innerHTML="",n.classList.remove("hidden");const e=At.querySelector(".av-radar-container"),t=At.querySelector(".av-progress-bar-container"),i=document.getElementById("av-current-file");if(e&&(e.style.display="none"),t&&(t.style.display="none"),i&&(i.style.display="none"),Vn.length===0){n.innerHTML='<div style="text-align:center;font-size:10px;color:#22c55e;padding:10px;">AUCUNE MENACE ACTIVE</div>';return}Vn.forEach((s,r)=>{const a=document.createElement("div");a.className="av-threat-item",a.id=`av-threat-${r}`,a.innerHTML=`
      <div class="av-threat-meta">
        <span class="av-threat-class">${s.class}</span>
        <span class="av-threat-type">${s.type.toUpperCase()}</span>
      </div>
      <div class="av-threat-details">
        <span class="av-threat-name">${s.name}</span>
        <span class="av-threat-target">${s.target}</span>
        <span class="av-threat-desc">${s.desc||""}</span>
      </div>
      <div class="av-threat-actions">
        <button class="av-action-btn delete" data-index="${r}" data-action="delete">SUPPRIMER</button>
        <button class="av-action-btn clean" data-index="${r}" data-action="clean">NETTOYER</button>
        <button class="av-action-btn quarantine" data-index="${r}" data-action="quarantine">QUARANTAINE</button>
        <button class="av-action-btn allow" data-index="${r}" data-action="allow">AUTORISER</button>
      </div>
    `,n.appendChild(a)}),n.querySelectorAll(".av-action-btn").forEach(s=>{s.addEventListener("click",r=>{const a=r.target,o=a.getAttribute("data-index"),l=a.getAttribute("data-action");if(o!==null&&l!==null){const c=parseInt(o);f1(l,c)}})})}function f1(n,e){const t=Vn[e];if(!t)return;const i=document.getElementById(`av-threat-${e}`);i&&i.querySelectorAll(".av-action-btn").forEach(r=>r.disabled=!0),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"av_threat_action",action:n,threat:t}))}const cg=document.getElementById("settings-av-scan-btn");cg&&cg.addEventListener("click",()=>{Ko&&Ko.classList.remove("visible"),Rf()});const dg=document.getElementById("menu-av-scan-btn");dg&&dg.addEventListener("click",()=>{Gt.classList.add("hidden"),ln.classList.remove("active"),Rf()});const wu=document.getElementById("menu-av-live-btn");wu&&wu.addEventListener("click",()=>{Gt.classList.add("hidden"),ln.classList.remove("active");const e=!(wu.getAttribute("aria-pressed")==="true");w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"update_settings",settings:{av_live_protection:e}}))});const Kl=document.getElementById("clear-cache-btn");Kl&&Kl.addEventListener("click",()=>{Gt.classList.add("hidden"),ln.classList.remove("active"),Kl.disabled=!0,Kl.innerHTML='<span class="btn-icon">⏳</span> NETTOYAGE EN COURS...';const n=document.getElementById("update-banner");n&&(n.style.display="block",n.style.cursor="default",n.textContent="⏳ NETTOYAGE DU CACHE EN COURS...",n.style.background="linear-gradient(90deg, rgba(0,30,80,0.95), rgba(0,100,180,0.85))"),w&&w.readyState===WebSocket.OPEN?w.send(JSON.stringify({type:"clear_cache"})):setTimeout(()=>location.reload(),1500)});const ug=document.getElementById("update-jarvis-btn");ug&&ug.addEventListener("click",()=>{Gt.classList.add("hidden"),ln.classList.remove("active"),window.open("https://www.techenclair.fr/pages/jarvis","_blank"),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"check_update_vocal"}))});const hg=document.getElementById("settings-av-info-btn"),Ga=document.getElementById("av-info-modal"),fg=document.getElementById("av-info-modal-close"),pg=document.getElementById("av-info-modal-ok");hg&&Ga&&hg.addEventListener("click",n=>{n.preventDefault(),Ga.style.display="flex"});fg&&Ga&&fg.addEventListener("click",()=>{Ga.style.display="none"});pg&&Ga&&pg.addEventListener("click",()=>{Ga.style.display="none"});function Kc(){const n=document.getElementById("settings-reminders-list");if(n){if(n.innerHTML="",Wi.length===0){const e=document.createElement("div");e.style.cssText="padding:10px;font-size:11px;color:rgba(0,229,255,0.3);text-align:center;",e.textContent="Aucun rappel enregistré",n.appendChild(e);return}Wi.forEach(e=>{const t=document.createElement("div");t.className="settings-app-item",t.style.cssText="display:flex;justify-content:space-between;align-items:center;padding:8px;border-bottom:1px solid rgba(0,229,255,0.15);font-size:11px;color:#00e5ff;";const i=document.createElement("span"),s=e.triggered?' <span style="color:#ff3366;font-size:9px;">[DÉCLENCHÉ]</span>':"";i.innerHTML=`<strong>${e.time}</strong> - ${e.text}${s}`,t.appendChild(i);const r=document.createElement("button");r.className="settings-app-del-btn",r.innerHTML="&times;",r.style.cssText="background:none;border:none;color:#ff3366;cursor:pointer;font-size:14px;padding:0 5px;",r.onclick=()=>{Wi=Wi.filter(a=>a.id!==e.id),Kc(),H0()},t.appendChild(r),n.appendChild(t)})}}function H0(){const n={reminders:Wi};w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"update_settings",settings:n}))}uu==null||uu.addEventListener("click",()=>{const n=Tm.value.trim(),e=Am.value.trim();if(n&&e){const t=Math.random().toString(36).substring(2,10),i=new Date().toISOString().split("T")[0];Wi.push({id:t,text:n,time:e,date:i,triggered:!1}),Tm.value="",Am.value="",Kc(),H0()}});hu==null||hu.addEventListener("click",()=>{Oc&&(Oc.style.display="none")});Ln&&bm&&cn(Ln,bm);wn&&wm&&cn(wn,wm);dr&&Lm&&cn(dr,Lm);Qi&&Rm&&cn(Qi,Rm);vu==null||vu.addEventListener("click",()=>{G0()});es==null||es.addEventListener("click",()=>{Qi.classList.contains("hidden")?cd():G0()});ts&&Pm&&cn(ts,Pm);xt&&$m&&cn(xt,$m);_u==null||_u.addEventListener("click",()=>{X0()});ns==null||ns.addEventListener("click",()=>{ts.classList.contains("hidden")?W0():X0()});var cv;(cv=document.getElementById("iptv-toggle-btn"))==null||cv.addEventListener("click",()=>{var e,t;const n=document.getElementById("iptv-panel");n&&(n.classList.contains("hidden")?(n.classList.remove("hidden"),(e=document.getElementById("iptv-toggle-btn"))==null||e.setAttribute("aria-pressed","true")):(n.classList.add("hidden"),(t=document.getElementById("iptv-toggle-btn"))==null||t.setAttribute("aria-pressed","false")),Gt.classList.add("hidden"),ln.classList.remove("active"))});var dv;(dv=document.getElementById("ha-toggle-btn"))==null||dv.addEventListener("click",()=>{const n=document.getElementById("ha-panel"),e=document.getElementById("ha-toggle-btn");n&&(n.classList.contains("hidden")?(n.classList.remove("hidden"),e==null||e.setAttribute("aria-pressed","true"),e==null||e.classList.add("active"),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"ha_get_states"}))):(n.classList.add("hidden"),e==null||e.setAttribute("aria-pressed","false"),e==null||e.classList.remove("active")),Gt.classList.add("hidden"),ln.classList.remove("active"))});fu==null||fu.addEventListener("click",()=>{dr.classList.add("hidden"),dr.classList.remove("visible")});ou==null||ou.addEventListener("click",()=>{Ln.classList.add("hidden"),Ln.classList.remove("visible"),Xn==null||Xn.setAttribute("aria-pressed","false")});Xn==null||Xn.addEventListener("click",()=>{Ln.classList.contains("hidden")?(Ln.classList.remove("hidden"),Ln.classList.add("visible"),Xn.setAttribute("aria-pressed","true")):(Ln.classList.add("hidden"),Ln.classList.remove("visible"),Xn.setAttribute("aria-pressed","false"))});cu==null||cu.addEventListener("click",()=>{Hn=[],Zc()});function p1(){if(Gl){if(Gl.innerHTML="",Hn.length===0){const n=document.createElement("div");n.style.cssText="padding:20px;font-size:11px;color:rgba(0,229,255,0.3);text-align:center;",n.textContent="Aucun article dans la liste",Gl.appendChild(n);return}Hn.forEach(n=>{const e=n.startsWith("[x] "),t=e?n.substring(4):n,i=document.createElement("div");i.className=`shopping-item${e?" checked":""}`;const s=document.createElement("div");s.className="shopping-checkbox",s.onclick=()=>{const o=Hn.indexOf(n);o!==-1&&(e?Hn[o]=t:Hn[o]=`[x] ${t}`,Zc())};const r=document.createElement("span");r.className="shopping-item-text",r.textContent=t;const a=document.createElement("button");a.className="shopping-item-delete",a.innerHTML="&times;",a.onclick=()=>{Hn=Hn.filter(o=>o!==n),Zc()},i.appendChild(s),i.appendChild(r),i.appendChild(a),Gl.appendChild(i)})}}function Zc(){w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"update_shopping_list",items:Hn}))}function V0(){if(!ya)return;const n=ya.value.trim();n&&(Hn.push(n),ya.value="",Zc())}lu==null||lu.addEventListener("click",V0);ya==null||ya.addEventListener("keydown",n=>{n.key==="Enter"&&V0()});const Ns=document.getElementById("restaurant-details-overlay"),Tu=document.getElementById("restaurant-details-close-btn"),mg=document.getElementById("rest-detail-name"),gg=document.getElementById("rest-detail-rating"),vg=document.getElementById("rest-detail-cuisine"),yg=document.getElementById("rest-detail-adresse"),_g=document.getElementById("rest-detail-coords"),xg=document.getElementById("rest-detail-tel"),bg=document.getElementById("rest-detail-horaires"),fo=document.getElementById("rest-detail-web"),Eg=document.getElementById("rest-detail-desc");function Sg(n){Ns&&(mg&&(mg.textContent=n.nom),gg&&(gg.textContent=`★ ${n.note}`),vg&&(vg.textContent=n.cuisine),yg&&(yg.textContent=n.adresse),_g&&(_g.textContent=n.coordonnees||"Inconnu"),xg&&(xg.textContent=n.telephone||"Inconnu"),bg&&(bg.textContent=n.horaires||"Inconnu"),fo&&(n.site_web&&n.site_web!=="Inconnu"&&n.site_web.startsWith("http")?(fo.href=n.site_web,fo.textContent="Visiter le site internet",fo.style.display="inline-block"):fo.style.display="none"),Eg&&(Eg.textContent=n.details_speciaux&&n.details_speciaux!=="Inconnu"?n.details_speciaux:"Aucune description supplémentaire."),Ns.classList.remove("hidden"))}Tu==null||Tu.addEventListener("click",()=>{Ns==null||Ns.classList.add("hidden")});du==null||du.addEventListener("click",()=>{wn.classList.add("hidden"),Ns==null||Ns.classList.add("hidden")});function m1(n,e){if(Mm&&(Mm.textContent=`PROXIMITÉ // ${n.toUpperCase()}`),uo&&(uo.innerHTML=""),ho&&(ho.innerHTML=""),wn){let t="auto",i="150px",s="50px";window.innerWidth>=880&&window.innerHeight>=590?(t=Math.floor(Math.random()*(window.innerWidth-880))+50,i=Math.floor(Math.random()*(window.innerHeight-590))+120,s="auto",wn.style.left=`${t}px`,wn.style.top=`${i}px`,wn.style.right=s):(wn.style.left="auto",wn.style.right="50px",wn.style.top="150px"),wn.classList.remove("hidden"),wn.classList.add("visible")}e.forEach((t,i)=>{const s=document.createElement("div");s.className="restaurant-item-card",s.id=`rest-card-${i}`,s.innerHTML=`
      <div class="restaurant-item-card-header">
        <span class="restaurant-card-name">${t.nom||"Inconnu"}</span>
        <span class="restaurant-card-rating">★ ${t.note!==void 0?t.note:"?"}</span>
      </div>
      <div class="restaurant-item-card-cuisine">${t.cuisine||"Inconnu"}</div>
      <div class="restaurant-item-card-footer">
        <span class="restaurant-card-address" title="${t.adresse||"Inconnu"}">${t.adresse||"Inconnu"}</span>
        <span class="restaurant-card-dist">${t.distance_estimee||""}</span>
      </div>
    `;const r=document.createElement("div");r.className="radar-blip",r.id=`rest-blip-${i}`;const a=140,o=typeof t.angle_radar=="number"?t.angle_radar:parseFloat(t.angle_radar)||Math.random()*360,l=typeof t.distance_radar=="number"?t.distance_radar:parseFloat(t.distance_radar)||20+Math.random()*70,c=(o-90)*(Math.PI/180),u=l/100*a,d=a+u*Math.cos(c),f=a+u*Math.sin(c);r.style.left=`${d}px`,r.style.top=`${f}px`,r.title=`${t.nom} (${t.cuisine})`,s.addEventListener("click",()=>{Sg(t)}),s.addEventListener("mouseenter",()=>{s.classList.add("active"),r.classList.add("active")}),s.addEventListener("mouseleave",()=>{s.classList.remove("active"),r.classList.remove("active")}),r.addEventListener("mouseenter",()=>{s.classList.add("active"),r.classList.add("active"),s.scrollIntoView({behavior:"smooth",block:"nearest"})}),r.addEventListener("mouseleave",()=>{s.classList.remove("active"),r.classList.remove("active")}),r.addEventListener("click",p=>{p.stopPropagation(),s.scrollIntoView({behavior:"smooth",block:"nearest"}),Sg(t)}),uo==null||uo.appendChild(s),ho==null||ho.appendChild(r)})}pu==null||pu.addEventListener("click",()=>{ka="",Rn&&(Rn.value=""),Zi&&(Zi.value=""),document.querySelectorAll(".obsidian-note-item").forEach(n=>n.classList.remove("active"))});mu==null||mu.addEventListener("click",()=>{const n=(Rn==null?void 0:Rn.value.trim())||"",e=(Zi==null?void 0:Zi.value)||"";if(!n){alert("Veuillez saisir un titre pour la note.");return}w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"save_obsidian_note",titre:n,content:e}))});gu==null||gu.addEventListener("click",()=>{const n=(Rn==null?void 0:Rn.value.trim())||ka;if(!n){alert("Aucune note sélectionnée pour la suppression.");return}confirm(`Voulez-vous vraiment supprimer la note '${n}' ?`)&&(w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"delete_obsidian_note",titre:n})),ka="",Rn&&(Rn.value=""),Zi&&(Zi.value=""))});Wl==null||Wl.addEventListener("input",()=>{const n=Wl.value.trim().toLowerCase();if(!n)Vo(ra);else{const e=ra.filter(t=>t.titre.toLowerCase().includes(n));Vo(e)}});function Vo(n){if(Xl){if(Xl.innerHTML="",n.length===0){const e=document.createElement("div");e.style.cssText="padding:20px;font-size:11px;color:rgba(163,112,247,0.4);text-align:center;",e.textContent="Aucune note",Xl.appendChild(e);return}n.forEach(e=>{const t=document.createElement("div");t.className="obsidian-note-item",e.titre===ka&&t.classList.add("active");let i="Date inconnue";if(e.mtime){const r=new Date(e.mtime*1e3);i=r.toLocaleDateString("fr-FR")+" "+r.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})}let s="0 B";e.taille!==void 0&&(e.taille<1024?s=`${e.taille} B`:s=`${(e.taille/1024).toFixed(1)} KB`),t.innerHTML=`
      <div class="obsidian-note-item-title">${e.titre}</div>
      <div class="obsidian-note-item-meta">
        <span>MODIFIÉ : ${i}</span>
        <span>TAILLE : ${s}</span>
      </div>
    `,t.addEventListener("click",()=>{w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"read_obsidian_note",titre:e.titre})),document.querySelectorAll(".obsidian-note-item").forEach(r=>r.classList.remove("active")),t.classList.add("active"),ka=e.titre}),Xl.appendChild(t)})}}Ii.addEventListener("click",()=>{if(!w||w.readyState!==WebSocket.OPEN||Gh)return;if(!Sa){Ts.style.display="flex",As.style.display="flex",Oa.style.display="none",Af?(li.textContent="✔ GPU NVIDIA compatible CUDA détecté. L'installation exploitera CUDA pour une vitesse maximale.",li.style.color="#76b900"):(li.textContent="⚠ Aucun GPU NVIDIA détecté (ou pilotes CUDA absents). Le mode CPU lent sera utilisé.",li.style.color="#ff8a1a");return}const n=!_s;n&&(Gh=!0,Ii.classList.add("asr-loading"),Ci("⏳ CHARGEMENT DU MODÈLE... En cours de lancement...","warning",3e4)),w.send(JSON.stringify({type:"toggle_nemotron_asr",enabled:n}))});Em&&Em.addEventListener("click",()=>{Ts.style.display="none"});Sm&&Sm.addEventListener("click",()=>{Ts.style.display="none"});ta&&ta.addEventListener("click",()=>{!w||w.readyState!==WebSocket.OPEN||(As.style.display="none",Oa.style.display="block",ii.textContent="Lancement de la tâche d'installation...",si.style.width="0%",Tt.innerHTML="<div>Demande d'installation envoyée...</div>",w.send(JSON.stringify({type:"install_nemotron_deps"})))});let po=null;function Ci(n,e="success",t=4e3){Gs&&(po&&(clearTimeout(po),po=null),Gs.classList.remove("visible","toast-error","toast-warning"),Gs.textContent=n,e==="error"&&Gs.classList.add("toast-error"),e==="warning"&&Gs.classList.add("toast-warning"),requestAnimationFrame(()=>{Gs.classList.add("visible")}),po=window.setTimeout(()=>{Gs.classList.remove("visible"),po=null},t))}function Au(){Sa?(Mn&&(Mn.textContent="DÉSINSTALLER NVIDIA NEMOTRON ASR (LIBÉRER ~7 GO)",Mn.style.borderColor="#ff3b30",Mn.style.color="#ff3b30",Mn.style.background="rgba(255, 59, 48, 0.05)"),ta&&(ta.style.display="none"),na&&(na.style.display="block")):(Mn&&(Mn.textContent="INSTALLER NVIDIA NEMOTRON ASR (LOCAL)",Mn.style.borderColor="#76b900",Mn.style.color="#76b900",Mn.style.background="rgba(118, 185, 0, 0.05)"),ta&&(ta.style.display="block"),na&&(na.style.display="none"))}Mn&&Mn.addEventListener("click",()=>{const n=document.getElementById("settings-modal");n&&(n.style.display="none"),Ts.style.display="flex",As.style.display="flex",Oa.style.display="none",Sa?(li.textContent="⚠ Vous êtes sur le point de désinstaller NeMo, PyTorch, torchaudio et le modèle de 4 Go. Cette action libérera environ 7 Go d'espace disque.",li.style.color="#ff3b30"):Af?(li.textContent="✔ GPU NVIDIA compatible CUDA détecté. L'installation exploitera CUDA pour une vitesse maximale.",li.style.color="#76b900"):(li.textContent="⚠ Aucun GPU NVIDIA détecté (ou pilotes CUDA absents). Le mode CPU lent sera utilisé.",li.style.color="#ff8a1a")});na&&na.addEventListener("click",()=>{!w||w.readyState!==WebSocket.OPEN||(As.style.display="none",Oa.style.display="block",ii.textContent="Lancement de la tâche de désinstallation...",si.style.width="0%",Tt.innerHTML="<div>Demande de désinstallation envoyée...</div>",w.send(JSON.stringify({type:"uninstall_nemotron_deps"})))});function cd(){Qi&&(Qi.classList.remove("hidden"),Qi.classList.add("visible"),es==null||es.setAttribute("aria-pressed","true"),_a==null||_a.classList.remove("hidden"),xa==null||xa.classList.add("hidden"),ia&&(ia.innerHTML='<div class="uninstaller-loading">CHARGEMENT DE LA LISTE DES LOGICIELS...</div>'),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"get_installed_programs"})))}function G0(){Qi&&(Qi.classList.add("hidden"),Qi.classList.remove("visible"),es==null||es.setAttribute("aria-pressed","false"))}function Jh(n){if(ia){if(ia.innerHTML="",n.length===0){const e=document.createElement("div");e.className="uninstaller-loading",e.textContent="AUCUN LOGICIEL TROUVÉ",ia.appendChild(e);return}n.forEach(e=>{const t=document.createElement("div");t.className="uninstaller-app-item",t.innerHTML=`
      <div class="uninstaller-app-info">
        <div class="uninstaller-app-name">${e.name}</div>
        <div class="uninstaller-app-publisher">${e.publisher||"Éditeur inconnu"} - v${e.version||"Inconnue"} (${e.hive})</div>
      </div>
      <button class="uninstaller-app-btn">DÉSINSTALLER</button>
    `,t.querySelector(".uninstaller-app-btn").addEventListener("click",()=>{g1(e)}),ia.appendChild(t)})}}function g1(n){_a==null||_a.classList.add("hidden"),xa==null||xa.classList.remove("hidden"),ba==null||ba.classList.remove("hidden"),Ea==null||Ea.classList.add("hidden"),Fc&&(Fc.textContent=`Lancement de la désinstallation de ${n.name}...`),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"uninstall_program",name:n.name,publisher:n.publisher,install_location:n.install_location,uninstall_string:n.uninstall_string}))}function v1(n){Fc&&(Fc.textContent=n.message||"En cours...")}function y1(n){ba==null||ba.classList.add("hidden"),Ea==null||Ea.classList.remove("hidden"),Xc=n.leftovers||[],sa&&(sa.checked=!0),_1()}function _1(){if(ql){if(ql.innerHTML="",Xc.length===0){const n=document.createElement("div");n.className="uninstaller-leftover-empty",n.textContent="Aucune trace résiduelle détectée sur le système.",ql.appendChild(n),ir&&(ir.disabled=!0);return}ir&&(ir.disabled=!1),Xc.forEach((n,e)=>{const t=document.createElement("div");t.className="uninstaller-leftover-item";const i=n.type==="folder"?"📁":"🔑",s=n.type==="folder"?"Dossier":"Registre";t.innerHTML=`
      <label class="uninstaller-leftover-label">
        <input type="checkbox" class="uninstaller-leftover-checkbox" data-idx="${e}" checked>
        <span class="uninstaller-leftover-icon">${i}</span>
        <div class="uninstaller-leftover-details">
          <div class="uninstaller-leftover-path" title="${n.path}">${n.path}</div>
          <div class="uninstaller-leftover-desc">${s} - ${n.desc}</div>
        </div>
      </label>
    `,ql.appendChild(t)})}}function x1(n){const e=n.cleaned_count||0,t=n.total_count||0;alert(`Nettoyage terminé : ${e}/${t} traces supprimées.`),cd()}$l==null||$l.addEventListener("input",()=>{const n=$l.value.trim().toLowerCase();if(!n)Jh(Wc);else{const e=Wc.filter(t=>t.name.toLowerCase().includes(n)||t.publisher&&t.publisher.toLowerCase().includes(n));Jh(e)}});sa==null||sa.addEventListener("change",()=>{const n=sa.checked;document.querySelectorAll(".uninstaller-leftover-checkbox").forEach(t=>{t.checked=n})});ir==null||ir.addEventListener("click",()=>{const n=[];if(document.querySelectorAll(".uninstaller-leftover-checkbox").forEach(t=>{if(t.checked){const i=parseInt(t.getAttribute("data-idx")||"0");n.push(Xc[i])}}),n.length===0){alert("Veuillez sélectionner au moins une trace à nettoyer.");return}w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"clean_leftovers",items:n}))});yu==null||yu.addEventListener("click",()=>{cd()});function W0(){ts&&(ts.classList.remove("hidden"),ts.classList.add("visible"),ns==null||ns.setAttribute("aria-pressed","true"),vi==null||vi.classList.add("hidden"),Cs&&(Cs.innerHTML='<div class="uninstaller-loading">RECHERCHE DES MISES À JOUR DISPONIBLES...</div>'),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"get_winget_upgrades"})))}function X0(){ts&&(ts.classList.add("hidden"),ts.classList.remove("visible"),ns==null||ns.setAttribute("aria-pressed","false"))}function b1(n){if(Cs){if(Cs.innerHTML="",n.length===0){const e=document.createElement("div");e.className="uninstaller-loading",e.style.color="#00e5ff",e.textContent="VOTRE SYSTÈME EST À JOUR. AUCUNE MISE À JOUR DISPONIBLE.",Cs.appendChild(e),Gr&&(Gr.textContent="",Gr.classList.add("hidden"));return}Gr&&(Gr.textContent=n.length.toString(),Gr.classList.remove("hidden")),n.forEach((e,t)=>{const i=document.createElement("div");i.className="uninstaller-app-item",i.innerHTML=`
      <label class="uninstaller-leftover-label" style="flex: 1; display: flex; align-items: center; gap: 10px; cursor: pointer;">
        <input type="checkbox" class="winget-select-checkbox" data-idx="${t}" checked style="accent-color: #00e5ff;">
        <div class="uninstaller-app-info" style="flex: 1;">
          <div class="uninstaller-app-name" style="color: #00e5ff; font-weight: bold;">${e.name}</div>
          <div class="uninstaller-app-publisher" style="font-size: 11px; opacity: 0.85;">
            ID: ${e.id} | Installée: v${e.version} | Disponible: <span style="color:#00ff88;font-weight:bold;">v${e.available}</span> (${e.source})
          </div>
        </div>
      </label>
      <button class="uninstaller-app-btn winget-upgrade-item-btn" data-id="${e.id}" style="border-color:#00e5ff; color:#00e5ff; background:rgba(0,229,255,0.05);">METTRE À JOUR</button>
    `,i.querySelector(".winget-upgrade-item-btn").addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),$0([e.id])}),Cs.appendChild(i)})}}function $0(n){if(n.length===0){alert("Veuillez sélectionner au moins un logiciel à mettre à jour.");return}vi&&zn&&(vi.classList.remove("hidden"),zn.textContent=`[JARVIS] Lancement de la mise à jour pour:
- ${n.join(`
- `)}

`),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"run_winget_upgrade",ids:n}))}Yl==null||Yl.addEventListener("input",()=>{const n=Yl.value.trim().toLowerCase();document.querySelectorAll("#winget-upgrades-list .uninstaller-app-item").forEach(t=>{var s;(((s=t.textContent)==null?void 0:s.toLowerCase())||"").includes(n)?t.style.display="":t.style.display="none"})});jl==null||jl.addEventListener("change",()=>{const n=jl.checked;document.querySelectorAll(".winget-select-checkbox").forEach(t=>{t.checked=n})});xu==null||xu.addEventListener("click",()=>{Cs&&(Cs.innerHTML='<div class="uninstaller-loading">RECHERCHE DES MISES À JOUR...</div>'),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"get_winget_upgrades"}))});bu==null||bu.addEventListener("click",()=>{const n=[];document.querySelectorAll(".winget-select-checkbox").forEach(t=>{if(t.checked){const i=parseInt(t.getAttribute("data-idx")||"0");n.push(Gc[i].id)}}),$0(n)});Eu==null||Eu.addEventListener("click",()=>{if(Gc.length===0){alert("Aucune mise à jour disponible à installer.");return}vi&&zn&&(vi.classList.remove("hidden"),zn.textContent=`[JARVIS] Lancement de la mise à jour globale du système...

`),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"run_winget_upgrade",all:!0}))});Su==null||Su.addEventListener("click",()=>{vi==null||vi.classList.add("hidden"),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"get_winget_upgrades"}))});const Cu=document.getElementById("menu-games-btn"),Cn=document.getElementById("games-panel"),Iu=document.getElementById("games-close-btn"),is=document.getElementById("games-scan-btn"),Lu=document.getElementById("games-add-folder-btn"),Ru=document.getElementById("games-add-program-btn"),Pu=document.getElementById("games-restore-btn"),Ta=document.getElementById("games-search");let q0=[];function E1(){var n,e;!w||w.readyState!==WebSocket.OPEN||((n=document.getElementById("games-loading"))==null||n.classList.remove("hidden"),(e=document.getElementById("games-empty"))==null||e.classList.add("hidden"),is&&(is.disabled=!0,is.textContent="ANALYSE..."),w.send(JSON.stringify({type:"games_scan"})))}function S1(n,e){var s;q0=n,(s=document.getElementById("games-loading"))==null||s.classList.add("hidden"),is&&(is.disabled=!1,is.textContent="⟳ SCANNER LE PC");const t=document.getElementById("games-count");t&&(t.textContent=`${n.length} JEU${n.length>1?"X":""} DÉTECTÉ${n.length>1?"S":""}`);const i=document.getElementById("games-folders");i&&(i.replaceChildren(),e.forEach(r=>{const a=document.createElement("div");a.className="games-folder-chip",a.title=r;const o=document.createElement("span");o.textContent="▣ "+r;const l=document.createElement("button");l.textContent="×",l.title="Retirer cette bibliothèque (aucun fichier ne sera supprimé)",l.addEventListener("click",()=>w==null?void 0:w.send(JSON.stringify({type:"games_remove_folder",path:r}))),a.append(o,l),i.appendChild(a)})),Y0()}function Y0(){const n=((Ta==null?void 0:Ta.value)||"").trim().toLocaleLowerCase("fr"),e=q0.filter(s=>String(s.name||"").toLocaleLowerCase("fr").includes(n)),t=document.getElementById("games-grid"),i=document.getElementById("games-empty");t&&(t.replaceChildren(),i==null||i.classList.toggle("hidden",e.length!==0),e.forEach(s=>{const r=document.createElement("article");r.className="game-card";const a=document.createElement("button");a.className="game-hide-btn",a.textContent="×",a.title="Retirer ce jeu de JARVIS (sans désinstaller le jeu)",a.addEventListener("click",()=>{confirm(`Retirer « ${s.name} » de Mes jeux ?
Le jeu ne sera pas désinstallé.`)&&(w==null||w.send(JSON.stringify({type:"games_hide",game_id:s.id})))});const o=document.createElement("div");o.className="game-card-art";const l=document.createElement("div");l.className="game-card-fallback",l.textContent=String(s.name||"?").slice(0,2).toUpperCase(),o.appendChild(l);const c=s.cover_data||s.cover_url;if(c){const v=document.createElement("img");v.src=c,v.alt="",v.loading="lazy",v.addEventListener("error",()=>v.remove()),o.appendChild(v)}const u=document.createElement("span");u.className="game-platform",u.textContent=s.platform||"PC",o.appendChild(u);const d=document.createElement("div");d.className="game-card-body";const f=document.createElement("div");f.className="game-card-title",f.textContent=s.name,f.title=s.name;const p=document.createElement("button");p.className="game-launch-btn",p.textContent="▶ LANCER",p.addEventListener("click",()=>{!w||w.readyState!==WebSocket.OPEN||(p.disabled=!0,p.textContent="LANCEMENT...",w.send(JSON.stringify({type:"games_launch",game_id:s.id})),setTimeout(()=>{p.disabled=!1,p.textContent="▶ LANCER"},1800))}),d.append(f,p),r.append(a,o,d),t.appendChild(r)}))}Cu==null||Cu.addEventListener("click",()=>{Gt.classList.add("hidden"),ln.classList.remove("active"),Cn==null||Cn.classList.remove("hidden"),Cn==null||Cn.classList.add("visible"),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"games_get_library"}))});Iu==null||Iu.addEventListener("click",()=>{Cn==null||Cn.classList.add("hidden"),Cn==null||Cn.classList.remove("visible")});is==null||is.addEventListener("click",E1);Lu==null||Lu.addEventListener("click",()=>w==null?void 0:w.send(JSON.stringify({type:"games_pick_folder"})));Ru==null||Ru.addEventListener("click",()=>w==null?void 0:w.send(JSON.stringify({type:"games_pick_program"})));Pu==null||Pu.addEventListener("click",()=>w==null?void 0:w.send(JSON.stringify({type:"games_restore_hidden"})));Ta==null||Ta.addEventListener("input",Y0);const Mg=document.getElementById("menu-vpn-btn"),Xi=document.getElementById("vpn-panel"),wg=document.getElementById("vpn-panel-close-btn"),Xr=document.getElementById("vpn-connect-btn"),fc=document.getElementById("vpn-disconnect-btn"),Zl=document.getElementById("vpn-refresh-btn"),M1=document.getElementById("vpn-country-select"),Tg=document.getElementById("vpn-panel-header");Xi&&Tg&&cn(Xi,Tg);Mg&&Xi&&Mg.addEventListener("click",()=>{Gt.classList.add("hidden"),ln.classList.remove("active"),Xi.classList.toggle("visible"),Xi.classList.toggle("hidden"),Xi.classList.contains("visible")&&w&&w.readyState===WebSocket.OPEN&&(w.send(JSON.stringify({type:"vpn_get_countries"})),w.send(JSON.stringify({type:"vpn_get_status"})))});wg&&Xi&&wg.addEventListener("click",()=>{Xi.classList.add("hidden"),Xi.classList.remove("visible")});Zl&&Zl.addEventListener("click",()=>{if(!w||w.readyState!==WebSocket.OPEN)return;Zl.disabled=!0,Zl.textContent="RECHERCHE...";const n=document.getElementById("vpn-catalog-info");n&&(n.textContent="INTERROGATION DES SOURCES OFFICIELLES..."),w.send(JSON.stringify({type:"vpn_get_countries",force:!0}))});Xr&&Xr.addEventListener("click",()=>{if(Xr.textContent==="ANNULER"){const i=document.getElementById("vpn-status-dot"),s=document.getElementById("vpn-status-text");i&&(i.className="vpn-dot-connecting"),s&&(s.textContent="ANNULATION EN COURS..."),Xr.disabled=!0,Xr.textContent="SE CONNECTER",w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"vpn_cancel"}));return}const n=M1.value;if(!n){alert("Veuillez sélectionner un pays dans la liste.");return}const e=document.getElementById("vpn-status-dot"),t=document.getElementById("vpn-status-text");e&&(e.className="vpn-dot-connecting"),t&&(t.textContent="CONNEXION EN COURS..."),Xr.textContent="ANNULER",fc.disabled=!0,w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"vpn_connect",country:n}))});fc&&fc.addEventListener("click",()=>{const n=document.getElementById("vpn-status-dot"),e=document.getElementById("vpn-status-text");n&&(n.className="vpn-dot-connecting"),e&&(e.textContent="DÉCONNEXION EN COURS..."),fc.disabled=!0,w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"vpn_disconnect"}))});function w1(n,e){const t=document.getElementById("vpn-status-dot"),i=document.getElementById("vpn-status-text"),s=document.getElementById("vpn-connect-btn"),r=document.getElementById("vpn-disconnect-btn"),a=document.getElementById("vpn-ip-info");n.connected?(t&&(t.className="vpn-dot-connected"),i&&(i.textContent="CONNECTÉ"),s&&(s.disabled=!0,s.textContent="SE CONNECTER"),r&&(r.disabled=!1),a&&e&&(a.innerHTML=`
        <strong>IP :</strong> ${e.ip}<br>
        <strong>Pays :</strong> ${e.country} (${e.city||"Ville inconnue"})<br>
        <strong>Fournisseur :</strong> ${e.org||"Inconnu"}
      `)):(t&&(t.className="vpn-dot-disconnected"),i&&(i.textContent=n.status||"DÉCONNECTÉ"),s&&(s.disabled=!1,s.textContent="SE CONNECTER"),r&&(r.disabled=!0),a&&e?a.innerHTML=`
        <strong>IP d'origine :</strong> ${e.ip}<br>
        <strong>Pays :</strong> ${e.country} (${e.city||"Ville inconnue"})
      `:a&&(a.innerHTML="IP : Déconnecté"))}const Wa=document.getElementById("webcam-toggle-btn"),ui=document.getElementById("webcam-preview-panel"),$i=document.getElementById("webcam-video"),Ag=document.getElementById("webcam-close-btn"),Cg=document.getElementById("webcam-drag-handle");let ss=null;ui&&Cg&&cn(ui,Cg);async function j0(n=!1){if(ui&&(n?ui.classList.add("fullscreen"):ui.classList.remove("fullscreen")),ss)return;const e=dt?dt.value:"",t={video:e?{deviceId:{exact:e}}:!0};try{ss=await navigator.mediaDevices.getUserMedia(t),$i&&($i.srcObject=ss),ui&&ui.classList.remove("hidden"),Wa&&Wa.setAttribute("aria-pressed","true"),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"webcam_state",active:!0})),C1(),Nf=!0,requestAnimationFrame(Z0)}catch(i){console.error("Erreur lors de l'activation de la webcam :",i),alert("Impossible d'accéder à la caméra sélectionnée. Veuillez vérifier les permissions ou son branchement.")}}function Pf(){ss&&(ss.getTracks().forEach(n=>n.stop()),ss=null),$i&&($i.srcObject=null),ui&&(ui.classList.add("hidden"),ui.classList.remove("fullscreen")),Wa&&Wa.setAttribute("aria-pressed","false"),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"webcam_state",active:!1})),Nf=!1;for(let n=0;n<2;n++){const e=document.getElementById(`hand-gesture-cursor-${n}`);e&&(e.style.display="none")}typeof St<"u"&&St&&St.setDeformation&&St.setDeformation(1,1,0)}Wa&&Wa.addEventListener("click",()=>{Gt.classList.add("hidden"),ln.classList.remove("active"),ss?Pf():j0()});Ag&&Ag.addEventListener("click",Pf);async function T1(n){let e=null,t=$i;if(!ss){const i=dt?dt.value:"",s={video:i?{deviceId:{exact:i}}:!0};try{e=await navigator.mediaDevices.getUserMedia(s),t=document.createElement("video"),t.srcObject=e,t.autoplay=!0,t.playsInline=!0,await new Promise(r=>setTimeout(r,350))}catch(r){console.error("Échec de la capture caméra temporaire :",r),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"camera_capture_response",id:n,success:!1,error:String(r)}));return}}try{const i=document.createElement("canvas");i.width=t.videoWidth||640,i.height=t.videoHeight||480;const s=i.getContext("2d");if(s){s.drawImage(t,0,0,i.width,i.height);const r=i.toDataURL("image/jpeg").split(",")[1];w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"camera_capture_response",id:n,success:!0,image:r}))}else throw new Error("Impossible d'obtenir le contexte 2D du Canvas")}catch(i){console.error("Erreur de rendu canvas :",i),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"camera_capture_response",id:n,success:!1,error:String(i)}))}finally{e&&e.getTracks().forEach(i=>i.stop())}}let oa=null,Nf=!1,Ig=0,sn=null,J0=0,K0=0,Go=!1,Lg=0,Rg=0,To=!1,Pg=0,Ng=0,Dg=0,Bg=0;function A1(){for(let n=0;n<2;n++){let e=document.getElementById(`hand-gesture-cursor-${n}`);if(!e){e=document.createElement("div"),e.id=`hand-gesture-cursor-${n}`,e.style.position="fixed",e.style.width="30px",e.style.height="30px",e.style.borderRadius="50%",e.style.border="2px solid #00e5ff",e.style.boxShadow="0 0 15px #00e5ff, inset 0 0 10px #00e5ff",e.style.pointerEvents="none",e.style.zIndex="10000",e.style.transform="translate(-50%, -50%) scale(1)",e.style.transition="transform 0.1s, border-color 0.2s, box-shadow 0.2s",e.style.display="none";const t=document.createElement("div");t.style.position="absolute",t.style.left="50%",t.style.top="50%",t.style.width="6px",t.style.height="6px",t.style.backgroundColor="#00e5ff",t.style.borderRadius="50%",t.style.transform="translate(-50%, -50%)",e.appendChild(t),document.body.appendChild(e)}}}function C1(){if(A1(),!oa){if(typeof Hands>"u"){console.warn("[MediaPipe] Hands library not loaded globally.");return}oa=new Hands({locateFile:n=>`https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/${n}`}),oa.setOptions({maxNumHands:2,modelComplexity:0,minDetectionConfidence:.55,minTrackingConfidence:.5}),oa.onResults(D1),console.log("[MediaPipe] Hands initialized successfully.")}}async function Z0(){if(!(!ss||!oa||!Nf)){if($i&&!$i.paused&&!$i.ended)try{const n=performance.now();n-Ig>50&&(Ig=n,await oa.send({image:$i}))}catch{}requestAnimationFrame(Z0)}}function I1(){const n=["webcam-preview-panel","vpn-panel","shopping-panel","restaurant-panel","recipe-modal","temp-panel","weather-panel","orb-clock-hud","av-panel","obsidian-panel","uninstaller-panel","winget-panel"],e=[];for(const i of n){const s=document.getElementById(i);if(s&&!s.classList.contains("hidden")&&s.style.display!=="none"){if(i==="webcam-preview-panel"&&s.classList.contains("fullscreen"))continue;e.push(s)}}const t=document.getElementById("orb-canvas");return t&&e.push(t),e}function L1(n,e){const t=I1();for(const s of t){if(s.id==="orb-canvas")continue;const r=s.getBoundingClientRect();if(n>=r.left&&n<=r.right&&e>=r.top&&e<=r.bottom)return s}const i=document.getElementById("orb-canvas");if(i){const s=i.getBoundingClientRect(),r=s.left+s.width/2,a=s.top+s.height/2,o=i.classList.contains("minimized")?60:200;if(Math.hypot(n-r,e-a)<o)return i}return null}function R1(n,e,t){sn=n,Go=!0;const i=n.getBoundingClientRect();n.id==="orb-canvas"?(n.style.transition="none",(n.style.width==="100%"||!n.style.width||n.style.width==="")&&(n.style.width=`${i.width}px`,n.style.height=`${i.height}px`),n.style.inset="auto",n.style.right="auto",n.style.bottom="auto",n.style.transform="none"):(n.style.right="auto",n.style.bottom="auto",n.style.transform="none"),J0=e-i.left,K0=t-i.top}function P1(n,e){if(!sn)return;const t=n-J0,i=e-K0;if(sn.id==="orb-canvas"){const s=sn.offsetWidth/2,r=sn.offsetHeight/2,a=Math.max(-s,Math.min(t,window.innerWidth-s)),o=Math.max(-r,Math.min(i,window.innerHeight-r));sn.style.left=`${a}px`,sn.style.top=`${o}px`}else{const s=Math.max(0,Math.min(t,window.innerWidth-sn.offsetWidth)),r=Math.max(0,Math.min(i,window.innerHeight-sn.offsetHeight));sn.style.left=`${s}px`,sn.style.top=`${r}px`}}function Ug(){sn&&sn.id==="orb-canvas"&&(sn.style.transition="all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)"),sn=null,Go=!1}function Og(){To=!1;const n=document.getElementById("orb-canvas");n&&(n.style.transition="all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)"),typeof St<"u"&&St&&St.setDeformation&&St.setDeformation(1,1,0)}function N1(n){const e=document.getElementById("hand-gesture-cursor-0"),t=document.getElementById("hand-gesture-cursor-1");if(!e||!t)return;const i=n.multiHandLandmarks?n.multiHandLandmarks.length:0;if(i===0){e.style.display="none",t.style.display="none";return}e.style.display="block";const s=n.multiHandLandmarks[0],r=s[4],a=s[8],o=(r.x+a.x)/2,l=(r.y+a.y)/2,c=(1-o)*window.innerWidth,u=l*window.innerHeight;if(e.style.left=`${c}px`,e.style.top=`${u}px`,Math.hypot(r.x-a.x,r.y-a.y)<.08){e.style.transform="translate(-50%, -50%) scale(0.7)",e.style.borderColor="#ff3366",e.style.boxShadow="0 0 15px #ff3366, inset 0 0 10px #ff3366";const p=e.children[0];p&&(p.style.backgroundColor="#ff3366")}else{e.style.transform="translate(-50%, -50%) scale(1)",e.style.borderColor="#00e5ff",e.style.boxShadow="0 0 15px #00e5ff, inset 0 0 10px #00e5ff";const p=e.children[0];p&&(p.style.backgroundColor="#00e5ff")}if(i>=2){t.style.display="block";const p=n.multiHandLandmarks[1],v=p[4],g=p[8],m=(v.x+g.x)/2,h=(v.y+g.y)/2,x=(1-m)*window.innerWidth,E=h*window.innerHeight;if(t.style.left=`${x}px`,t.style.top=`${E}px`,Math.hypot(v.x-g.x,v.y-g.y)<.08){t.style.transform="translate(-50%, -50%) scale(0.7)",t.style.borderColor="#ff3366",t.style.boxShadow="0 0 15px #ff3366, inset 0 0 10px #ff3366";const C=t.children[0];C&&(C.style.backgroundColor="#ff3366")}else{t.style.transform="translate(-50%, -50%) scale(1)",t.style.borderColor="#00e5ff",t.style.boxShadow="0 0 15px #00e5ff, inset 0 0 10px #00e5ff";const C=t.children[0];C&&(C.style.backgroundColor="#00e5ff")}}else t.style.display="none"}function D1(n){if(N1(n),!n.multiHandLandmarks||n.multiHandLandmarks.length===0){Go&&Ug(),To&&Og();return}if(n.multiHandLandmarks.length>=2){const d=n.multiHandLandmarks[0],f=n.multiHandLandmarks[1],p=d[4],v=d[8],g=f[4],m=f[8],h=(1-(p.x+v.x)/2)*window.innerWidth,x=(p.y+v.y)/2*window.innerHeight,E=(1-(g.x+m.x)/2)*window.innerWidth,_=(g.y+m.y)/2*window.innerHeight,R=Math.hypot(p.x-v.x,p.y-v.y)<.08,C=Math.hypot(g.x-m.x,g.y-m.y)<.08;if(R&&C){const T=document.getElementById("orb-canvas");if(T){const L=T.getBoundingClientRect(),M=L.left+L.width/2,y=L.top+L.height/2,I=Math.hypot(h-M,x-y),k=Math.hypot(E-M,_-y);if(I<350&&k<350){const O=Math.hypot(h-E,x-_),W=Math.atan2(_-x,E-h);if(!To)To=!0,Lg=O>0?O:1,Rg=W,Pg=L.left,Ng=L.top,Dg=(h+E)/2,Bg=(x+_)/2,T.style.transition="none",(T.style.width==="100%"||!T.style.width||T.style.width==="")&&(T.style.width=`${L.width}px`,T.style.height=`${L.height}px`),T.style.inset="auto",T.style.right="auto",T.style.bottom="auto",T.style.transform="none";else{const j=O/Lg,$=W-Rg,Z=j,V=1/Math.max(.2,Math.sqrt(j));typeof St<"u"&&St&&St.setDeformation&&St.setDeformation(Z,V,$);const ie=(h+E)/2,re=(x+_)/2,Se=ie-Dg,Fe=re-Bg,ze=Pg+Se,Y=Ng+Fe,ee=T.offsetWidth/2,be=T.offsetHeight/2,se=Math.max(-ee,Math.min(ze,window.innerWidth-ee)),Te=Math.max(-be,Math.min(Y,window.innerHeight-be));T.style.left=`${se}px`,T.style.top=`${Te}px`}return}}}}To&&Og();const t=n.multiHandLandmarks[0],i=t[4],s=t[8],r=(i.x+s.x)/2,a=(i.y+s.y)/2,o=(1-r)*window.innerWidth,l=a*window.innerHeight;if(Math.hypot(i.x-s.x,i.y-s.y)<.08)if(Go)P1(o,l);else{const d=L1(o,l);d&&R1(d,o,l)}else Go&&Ug()}function B1(n){const e=document.getElementById("model-selector-panel");e&&e.remove();const t=document.createElement("div");t.id="model-selector-panel",t.className="aurora-panel",t.style.position="fixed",t.style.zIndex="999999",t.style.top="50%",t.style.left="50%",t.style.transform="translate(-50%, -50%)",t.style.margin="0",t.style.display="flex",t.style.flexDirection="column",t.style.alignItems="center",t.style.justifyContent="center",t.style.padding="40px",t.style.background="rgba(5, 0, 20, 0.95)",t.style.border="1px solid rgba(0, 200, 255, 0.6)",t.style.boxShadow="0 0 50px rgba(0, 200, 255, 0.3), inset 0 0 20px rgba(0, 200, 255, 0.1)",t.style.backdropFilter="blur(15px)",t.style.borderRadius="15px";const i=document.createElement("div");i.style.textAlign="center",i.style.marginBottom="30px";const s=document.createElement("h2");s.innerText="SÉLECTION DU MODÈLE IA",s.style.color="#00ffff",s.style.fontFamily="'Orbitron', sans-serif",s.style.letterSpacing="2px",s.style.margin="0 0 10px 0",s.style.textShadow="0 0 10px #00ffff",i.appendChild(s);const r=document.createElement("p");r.innerText="Quel cerveau dois-je utiliser pour générer cette image ?",r.style.color="rgba(255, 255, 255, 0.8)",r.style.fontSize="14px",r.style.margin="0",i.appendChild(r);const a=document.createElement("p");a.innerText=`"${n}"`,a.style.color="rgba(255, 255, 255, 0.6)",a.style.fontStyle="italic",a.style.fontSize="12px",a.style.marginTop="10px",a.style.maxWidth="400px",a.style.textAlign="center",i.appendChild(a),t.appendChild(i);const o=document.createElement("div");o.style.display="flex",o.style.gap="20px",o.style.width="100%",o.style.justifyContent="center";const l=(v,g,m)=>{const h=document.createElement("button");return h.innerHTML=`
      <div style="font-size: 18px; font-weight: bold; margin-bottom: 5px; font-family: 'Orbitron', sans-serif;">${v}</div>
      <div style="font-size: 12px; opacity: 0.7;">Générer l'image</div>
    `,h.style.flex="1",h.style.padding="20px",h.style.background=`rgba(${m}, 0.1)`,h.style.border=`1px solid rgba(${m}, 0.5)`,h.style.borderRadius="10px",h.style.color="#fff",h.style.cursor="pointer",h.style.transition="all 0.3s ease",h.style.fontFamily="'Jura', sans-serif",h.onmouseenter=()=>{h.style.background=`rgba(${m}, 0.3)`,h.style.boxShadow=`0 0 20px rgba(${m}, 0.4)`,h.style.transform="translateY(-2px)"},h.onmouseleave=()=>{h.style.background=`rgba(${m}, 0.1)`,h.style.boxShadow="none",h.style.transform="translateY(0)"},h.onclick=()=>{t.remove(),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"generate_image_selected",prompt:n,model:g}))},h},c=l("Gemini Imagen 4","gemini","0, 200, 255"),u=l("Gemini 3.1 Flash Lite Image","gemini_flash_lite","0, 200, 255"),d=l("xAI Grok","grok","160, 60, 255"),f=l("gpt-image-2","openai","0, 166, 126");o.appendChild(f),o.appendChild(c),o.appendChild(u),o.appendChild(d),t.appendChild(o);const p=document.createElement("div");p.innerText="ANNULER",p.style.marginTop="30px",p.style.color="rgba(255,255,255,0.4)",p.style.cursor="pointer",p.style.fontSize="12px",p.style.letterSpacing="2px",p.style.transition="color 0.2s",p.onmouseenter=()=>p.style.color="#fff",p.onmouseleave=()=>p.style.color="rgba(255,255,255,0.4)",p.onclick=()=>t.remove(),t.appendChild(p),document.body.appendChild(t)}function U1(n,e,t,i=""){var h;const s=document.getElementById("image-panels-container");if(!s)return;const r=document.createElement("div");r.className="aurora-panel";const o=s.querySelectorAll(".aurora-panel").length*25,l=Math.max(40,(window.innerWidth-560)/2+o),c=Math.max(40,(window.innerHeight-640)/2+o);r.style.left=`${l}px`,r.style.top=`${c}px`,mi++,r.style.zIndex=mi.toString(),r.addEventListener("mousedown",()=>{mi++,r.style.zIndex=mi.toString()});const u=new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});r.innerHTML=`
    <div class="aurora-scanlines"></div>
    <div class="aurora-corner aurora-corner-tr"></div>
    <div class="aurora-corner aurora-corner-bl"></div>

    <div class="aurora-header">
      <div class="aurora-drag-handle">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
          <path d="M5 9l7-7 7 7M5 15l7 7 7-7"/>
        </svg>
      </div>
      <div class="aurora-title-block">
        <span class="aurora-badge">⚡ AURORA_GEN</span>
        <span class="aurora-model-tag">xAI • IMAGE_AI</span>
      </div>
      <div class="aurora-header-actions">
        <button class="aurora-close-btn">✕</button>
      </div>
    </div>

    <div class="aurora-status-bar">
      <span class="aurora-status-dot"></span>
      <span>GENERATION_COMPLETE</span>
      <span class="aurora-timestamp">${u}</span>
    </div>

    <div class="aurora-prompt-display">
      <span class="aurora-prompt-label">PROMPT ›</span>
      <span class="aurora-prompt-text">${n}</span>
    </div>

    <div class="aurora-image-wrapper">
      <div class="aurora-image-loading">
        <div class="aurora-spinner"></div>
        <span>RENDERING...</span>
      </div>
      <img class="aurora-image" src="${t}" alt="${n}" />
    </div>

    <div class="aurora-footer">
      <span>SYS.AI: XAI_AURORA</span>
      <span>JARVIS_V2.6 // NEURAL_GEN</span>
    </div>
  `,s.appendChild(r);const d=r.querySelector(".aurora-image"),f=r.querySelector(".aurora-image-loading");d.onload=()=>{f.style.display="none",d.style.opacity="1"},d.onerror=()=>{f.innerHTML='<span style="color:rgba(255,80,80,0.8)">⚠ Erreur de chargement</span>'},(h=r.querySelector(".aurora-close-btn"))==null||h.addEventListener("click",()=>{r.style.animation="auroraFadeOut 0.25s ease forwards",setTimeout(()=>r.remove(),250)});const p=r.querySelector(".aurora-header");let v=!1,g=0,m=0;p.addEventListener("mousedown",x=>{v=!0,g=x.clientX-r.getBoundingClientRect().left,m=x.clientY-r.getBoundingClientRect().top,x.preventDefault()}),document.addEventListener("mousemove",x=>{v&&(r.style.left=`${x.clientX-g}px`,r.style.top=`${x.clientY-m}px`)}),document.addEventListener("mouseup",()=>{v=!1})}let vn=null;function O1(n){vn&&document.body.removeChild(vn);const e=n==="video"?"GÉNÉRATION VIDÉO":"GÉNÉRATION IMAGE",t=n==="video"?"255, 60, 120":"160, 60, 255";vn=document.createElement("div"),vn.className="gen-loading-overlay",vn.innerHTML=`
    <div class="gen-loading-backdrop"></div>
    <div class="gen-loading-content" style="--accent: ${t}">
      <div class="gen-loading-ring"></div>
      <div class="gen-loading-ring gen-loading-ring-inner"></div>
      <div class="gen-loading-core">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <!-- Icône Cerveau IA / Hexagone tech au lieu du '$' -->
          <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
          <polyline points="2 8.5 12 15.5 22 8.5" />
          <polyline points="12 22 12 15.5" />
          <circle cx="12" cy="15.5" r="1.5" fill="currentColor"/>
          <circle cx="12" cy="2" r="1.5" fill="currentColor"/>
          <circle cx="2" cy="8.5" r="1.5" fill="currentColor"/>
          <circle cx="22" cy="8.5" r="1.5" fill="currentColor"/>
        </svg>
      </div>
      <div class="gen-loading-text">
        <div class="gen-loading-title">SYSTEM.AI_ACTIVE // ${e}</div>
        <div class="gen-loading-subtitle">NEURAL NETWORK PROCESSING...</div>
      </div>
    </div>
  `,document.body.appendChild(vn)}function Nu(){vn&&(vn.style.animation="auroraFadeOut 0.4s ease forwards",setTimeout(()=>{vn&&vn.parentNode&&vn.parentNode.removeChild(vn),vn=null},400))}function k1(n,e,t,i,s=""){var x;const r=document.getElementById("image-panels-container");if(!r)return;const a=document.createElement("div");a.className="aurora-video-panel";const l=r.querySelectorAll(".aurora-video-panel").length*25,c=Math.max(40,(window.innerWidth-600)/2+l),u=Math.max(40,(window.innerHeight-500)/2+l);a.style.left=`${c}px`,a.style.top=`${u}px`,mi++,a.style.zIndex=mi.toString(),a.addEventListener("mousedown",()=>{mi++,a.style.zIndex=mi.toString()});const d=new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});t.startsWith("data:"),a.innerHTML=`
    <div class="aurora-video-scanlines"></div>
    <div class="aurora-corner aurora-video-corner-tr"></div>
    <div class="aurora-corner aurora-video-corner-bl"></div>

    <div class="aurora-video-header">
      <div class="aurora-drag-handle">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
          <path d="M5 9l7-7 7 7M5 15l7 7 7-7"/>
        </svg>
      </div>
      <div class="aurora-title-block">
        <span class="aurora-video-badge">🎬 VIDEO_GEN</span>
        <span class="aurora-model-tag">${i} • CINEMATIC_AI</span>
      </div>
      <div class="aurora-header-actions">
        <button class="aurora-video-close-btn">✕</button>
      </div>
    </div>

    <div class="aurora-status-bar" style="border-color:rgba(255,60,120,0.15); color:rgba(255,100,150,0.55)">
      <span class="aurora-video-status-dot"></span>
      <span>VIDEO_GENERATION_COMPLETE</span>
      <span class="aurora-timestamp">${d}</span>
    </div>

    <div class="aurora-prompt-display" style="border-color:rgba(255,60,120,0.1)">
      <span class="aurora-prompt-label" style="color:rgba(255,80,130,0.5)">PROMPT ›</span>
      <span class="aurora-prompt-text" style="color:rgba(255,150,180,0.8)">${n}</span>
    </div>

    <div class="aurora-video-wrapper">
      <div class="aurora-image-loading" id="vid-loader-${Date.now()}">
        <div class="aurora-video-spinner"></div>
        <span>LOADING VIDEO...</span>
      </div>
      <video class="aurora-video-player" controls autoplay muted loop>
        <source src="${t}" type="video/mp4" />
        Votre navigateur ne supporte pas la lecture vidéo.
      </video>
    </div>

    <div class="aurora-footer" style="border-color:rgba(255,60,120,0.15); color:rgba(255,60,120,0.35)">
      <span>SYS.AI: ${i.toUpperCase()}</span>
      <span>JARVIS_V2.6 // NEURAL_VIDEO</span>
    </div>
  `,r.appendChild(a);const f=a.querySelector(".aurora-video-player"),p=a.querySelector(".aurora-image-loading");f.oncanplay=()=>{p&&(p.style.display="none")},f.onerror=()=>{p&&(p.innerHTML='<span style="color:rgba(255,80,80,0.8)">⚠ Erreur vidéo</span>')},(x=a.querySelector(".aurora-video-close-btn"))==null||x.addEventListener("click",()=>{a.style.animation="auroraFadeOut 0.25s ease forwards",setTimeout(()=>a.remove(),250)});const v=a.querySelector(".aurora-video-header");let g=!1,m=0,h=0;v.addEventListener("mousedown",E=>{g=!0,m=E.clientX-a.getBoundingClientRect().left,h=E.clientY-a.getBoundingClientRect().top,E.preventDefault()}),document.addEventListener("mousemove",E=>{g&&(a.style.left=`${E.clientX-m}px`,a.style.top=`${E.clientY-h}px`)}),document.addEventListener("mouseup",()=>{g=!1})}function F1(n){const e=document.getElementById("generated-prompt-panel");e&&e.remove();const t=document.createElement("div");t.id="generated-prompt-panel",t.className="aurora-panel",t.style.position="fixed",t.style.zIndex="999999",t.style.top="50%",t.style.left="50%",t.style.transform="translate(-50%, -50%)",t.style.margin="0",t.style.display="flex",t.style.flexDirection="column",t.style.alignItems="center",t.style.justifyContent="center",t.style.padding="40px",t.style.background="rgba(5, 0, 20, 0.95)",t.style.border="1px solid rgba(0, 255, 120, 0.6)",t.style.boxShadow="0 0 50px rgba(0, 255, 120, 0.3), inset 0 0 20px rgba(0, 255, 120, 0.1)",t.style.backdropFilter="blur(15px)",t.style.borderRadius="15px",t.style.maxWidth="800px",t.style.width="90%";const i=document.createElement("div");i.style.textAlign="center",i.style.marginBottom="20px";const s=document.createElement("h2");s.innerText="PROMPT GÉNÉRÉ",s.style.color="#00ff78",s.style.fontFamily="'Orbitron', sans-serif",s.style.letterSpacing="2px",s.style.margin="0 0 10px 0",s.style.textShadow="0 0 10px #00ff78",i.appendChild(s),t.appendChild(i);const r=document.createElement("div");r.style.width="100%",r.style.background="rgba(0, 0, 0, 0.5)",r.style.border="1px solid rgba(0, 255, 120, 0.3)",r.style.borderRadius="8px",r.style.padding="20px",r.style.marginBottom="20px",r.style.maxHeight="400px",r.style.overflowY="auto",r.style.color="rgba(255, 255, 255, 0.9)",r.style.fontFamily="'Courier New', monospace",r.style.fontSize="14px",r.style.lineHeight="1.5",r.style.whiteSpace="pre-wrap",r.innerText=n,t.appendChild(r);const a=document.createElement("div");a.style.display="flex",a.style.gap="20px",a.style.width="100%",a.style.justifyContent="center";const o=document.createElement("button");o.innerText="COPIER LE PROMPT",o.style.padding="15px 30px",o.style.background="rgba(0, 255, 120, 0.2)",o.style.border="1px solid rgba(0, 255, 120, 0.5)",o.style.borderRadius="10px",o.style.color="#fff",o.style.cursor="pointer",o.style.fontFamily="'Orbitron', sans-serif",o.style.transition="all 0.3s ease",o.onmouseenter=()=>{o.style.background="rgba(0, 255, 120, 0.4)",o.style.boxShadow="0 0 20px rgba(0, 255, 120, 0.4)"},o.onmouseleave=()=>{o.style.background="rgba(0, 255, 120, 0.2)",o.style.boxShadow="none"},o.onclick=()=>{navigator.clipboard.writeText(n).then(()=>{o.innerText="COPIÉ !",setTimeout(()=>{o.innerText="COPIER LE PROMPT"},2e3)})};const l=document.createElement("button");l.innerText="FERMER",l.style.padding="15px 30px",l.style.background="rgba(255, 60, 120, 0.2)",l.style.border="1px solid rgba(255, 60, 120, 0.5)",l.style.borderRadius="10px",l.style.color="#fff",l.style.cursor="pointer",l.style.fontFamily="'Orbitron', sans-serif",l.style.transition="all 0.3s ease",l.onmouseenter=()=>{l.style.background="rgba(255, 60, 120, 0.4)",l.style.boxShadow="0 0 20px rgba(255, 60, 120, 0.4)"},l.onmouseleave=()=>{l.style.background="rgba(255, 60, 120, 0.2)",l.style.boxShadow="none"},l.onclick=()=>{t.remove()},a.appendChild(o),a.appendChild(l),t.appendChild(a),document.body.appendChild(t)}function z1(n,e){const t=document.getElementById("website-model-selector-panel");t&&t.remove();const i=document.createElement("div");i.id="website-model-selector-panel",i.className="aurora-panel",i.style.position="fixed",i.style.zIndex="999999",i.style.top="50%",i.style.left="50%",i.style.transform="translate(-50%, -50%)",i.style.margin="0",i.style.display="flex",i.style.flexDirection="column",i.style.alignItems="center",i.style.justifyContent="center",i.style.padding="40px",i.style.background="rgba(5, 0, 20, 0.95)",i.style.border="1px solid rgba(0, 200, 255, 0.6)",i.style.boxShadow="0 0 50px rgba(0, 200, 255, 0.3), inset 0 0 20px rgba(0, 200, 255, 0.1)",i.style.backdropFilter="blur(15px)",i.style.borderRadius="15px";const s=document.createElement("div");s.style.textAlign="center",s.style.marginBottom="30px";const r=document.createElement("h2");r.innerText="CRÉATION DE SITE WEB",r.style.color="#00ffff",r.style.fontFamily="'Orbitron', sans-serif",r.style.letterSpacing="2px",r.style.margin="0 0 10px 0",r.style.textShadow="0 0 10px #00ffff",s.appendChild(r);const a=document.createElement("p");a.innerText="Quel cerveau IA doit générer votre site internet ?",a.style.color="rgba(255, 255, 255, 0.8)",a.style.fontSize="14px",a.style.margin="0",s.appendChild(a);const o=document.createElement("p");o.innerText=`"${n}"`,o.style.color="rgba(255, 255, 255, 0.6)",o.style.fontStyle="italic",o.style.fontSize="12px",o.style.marginTop="10px",o.style.maxWidth="400px",o.style.textAlign="center",s.appendChild(o),i.appendChild(s);const l=document.createElement("div");l.style.display="flex",l.style.gap="20px",l.style.width="100%",l.style.justifyContent="center",l.style.flexWrap="wrap";const c={gemini:{name:"Gemini",color:"0, 200, 255"},claude:{name:"Claude",color:"255, 100, 50"},groq:{name:"Groq",color:"255, 50, 50"},mistral:{name:"Mistral",color:"255, 150, 0"},grok:{name:"Grok",color:"100, 100, 255"},openai:{name:"ChatGPT",color:"0, 166, 126"}},u=d=>{const f=c[d]||{name:d,color:"200, 200, 200"},p=document.createElement("button");return p.innerHTML=`
      <div style="font-size: 18px; font-weight: bold; margin-bottom: 5px; font-family: 'Orbitron', sans-serif;">${f.name}</div>
      <div style="font-size: 12px; opacity: 0.7;">Créer site</div>
    `,p.style.flex="1",p.style.minWidth="120px",p.style.padding="20px",p.style.background=`rgba(${f.color}, 0.1)`,p.style.border=`1px solid rgba(${f.color}, 0.5)`,p.style.borderRadius="10px",p.style.color="#fff",p.style.cursor="pointer",p.style.transition="all 0.3s ease",p.style.fontFamily="'Jura', sans-serif",p.onmouseenter=()=>{p.style.background=`rgba(${f.color}, 0.3)`,p.style.boxShadow=`0 0 20px rgba(${f.color}, 0.4)`,p.style.transform="translateY(-2px)"},p.onmouseleave=()=>{p.style.background=`rgba(${f.color}, 0.1)`,p.style.boxShadow="none",p.style.transform="translateY(0)"},p.onclick=()=>{l.innerHTML="",a.innerText="Quel modèle utiliser pour générer les images du site ?";const v=["openai","gemini","gemini_flash_lite","grok"],g={openai:{name:"gpt-image-2",color:"0, 166, 126"},gemini:{name:"Imagen 4",color:"0, 200, 255"},gemini_flash_lite:{name:"Gemini 3.1 Flash Lite",color:"0, 200, 255"},grok:{name:"xAI Grok",color:"160, 60, 255"}};v.forEach(m=>{const h=g[m],x=document.createElement("button");x.innerHTML=`
          <div style="font-size: 16px; font-weight: bold; margin-bottom: 5px; font-family: 'Orbitron', sans-serif;">${h.name}</div>
          <div style="font-size: 12px; opacity: 0.7;">Générer Images</div>
        `,x.style.flex="1",x.style.minWidth="120px",x.style.padding="20px",x.style.background=`rgba(${h.color}, 0.1)`,x.style.border=`1px solid rgba(${h.color}, 0.5)`,x.style.borderRadius="10px",x.style.color="#fff",x.style.cursor="pointer",x.style.transition="all 0.3s ease",x.style.fontFamily="'Jura', sans-serif",x.onmouseenter=()=>{x.style.background=`rgba(${h.color}, 0.3)`,x.style.boxShadow=`0 0 20px rgba(${h.color}, 0.4)`,x.style.transform="translateY(-2px)"},x.onmouseleave=()=>{x.style.background=`rgba(${h.color}, 0.1)`,x.style.boxShadow="none",x.style.transform="translateY(0)"},x.onclick=()=>{i.remove(),w&&w.readyState===WebSocket.OPEN?w.send(JSON.stringify({action:"generate_website_selected",prompt:n,model:d,image_model:m})):console.error("Websocket is not open.")},l.appendChild(x)})},p};if(e.forEach(d=>{l.appendChild(u(d))}),e.length===0){const d=document.createElement("p");d.innerText="Aucun modèle API disponible.",d.style.color="red",l.appendChild(d)}i.appendChild(l),document.body.appendChild(i)}const Rt=document.getElementById("email-hud-panel"),la=document.getElementById("email-hud-list"),kg=document.getElementById("email-hud-count"),Fg=document.getElementById("email-hud-close-btn"),Jt=document.getElementById("email-detail-modal"),zg=document.getElementById("email-detail-sender"),Hg=document.getElementById("email-detail-date"),Vg=document.getElementById("email-detail-subject"),Gg=document.getElementById("email-detail-content"),Wg=document.getElementById("email-detail-close-btn"),Xg=document.getElementById("email-detail-back-btn"),$g=document.getElementById("email-listen-again-btn");let Pn=null;function Ql(n){return n?n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function Q0(n){if(!n)return"";try{const e=new Date(n);return isNaN(e.getTime())?n.split(" ").slice(0,4).join(" "):e.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})+" ("+e.toLocaleDateString("fr-FR",{day:"2-digit",month:"short"})+")"}catch{return n}}function H1(n){if(!(!Rt||!la)){if(la.innerHTML="",kg){const e=n.filter(t=>t.unread).length;kg.textContent=`${e||n.length} ${e>1?"NON LUS":"MESSAGE(S)"}`}n.length===0?la.innerHTML=`
      <div style="text-align: center; padding: 30px; color: rgba(0, 229, 255, 0.6); font-size: 12px; letter-spacing: 1px;">
        ◈ AUCUN MESSAGE DANS LA BOÎTE DE RÉCEPTION ◈
      </div>
    `:n.forEach((e,t)=>{const i=document.createElement("div");i.className=`email-card ${e.unread?"unread":""}`,i.innerHTML=`
        <div class="email-card-top">
          <div class="email-card-sender"><span style="color:#00ff88;font-weight:bold;margin-right:6px;">[ ${t+1} ]</span>${Ql(e.sender||"Expéditeur inconnu")}</div>
          <div class="email-card-date">${Ql(Q0(e.date))}</div>
        </div>
        <div class="email-card-subject">${Ql(e.subject||"Sans objet")}</div>
        <div class="email-card-snippet">${Ql(e.snippet||"")}</div>
      `,i.addEventListener("click",()=>{w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"read_single_email",email_id:e.id,index:t})),ey(e)}),la.appendChild(i)}),Rt.classList.remove("hidden"),setTimeout(()=>{Rt.classList.add("visible")},20)}}function ey(n){Pn=n,Jt&&(zg&&(zg.textContent=n.sender_full||n.sender||"Inconnu"),Hg&&(Hg.textContent=Q0(n.date)),Vg&&(Vg.textContent=n.subject||"Sans objet"),Gg&&(Gg.textContent=n.body||n.snippet||"(Aucun contenu textuel)"),Rt&&(Rt.classList.remove("visible"),setTimeout(()=>Rt.classList.add("hidden"),300)),Jt.classList.remove("hidden"),setTimeout(()=>{Jt.classList.add("visible")},20))}Fg&&Rt&&Fg.addEventListener("click",()=>{Rt.classList.remove("visible"),setTimeout(()=>{Rt.classList.add("hidden")},350)});Wg&&Jt&&Wg.addEventListener("click",()=>{Jt.classList.remove("visible"),setTimeout(()=>{Jt.classList.add("hidden")},350)});Xg&&Jt&&Rt&&Xg.addEventListener("click",()=>{Jt.classList.remove("visible"),setTimeout(()=>{Jt.classList.add("hidden"),Rt.classList.remove("hidden"),setTimeout(()=>Rt.classList.add("visible"),20)},300)});$g&&$g.addEventListener("click",()=>{Pn&&w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"read_single_email",email_id:Pn.id}))});const qg=document.getElementById("btn-open-gmail-guide"),Qc=document.getElementById("gmail-guide-modal"),Yg=document.getElementById("gmail-guide-close-btn"),jg=document.getElementById("btn-open-jarvis-folder");qg&&Qc&&qg.addEventListener("click",()=>{Qc.style.display="flex"});Yg&&Qc&&Yg.addEventListener("click",()=>{Qc.style.display="none"});jg&&jg.addEventListener("click",()=>{w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"open_jarvis_folder"}))});const Li=document.getElementById("email-noti-btn"),ec=document.getElementById("email-noti-badge");function Jg(n,e){if(Li){if(!n){Li.style.display="none";return}Li.style.display="flex",ec&&(e>0?(ec.textContent=e.toString(),ec.classList.remove("hidden"),Li.classList.add("has-unread"),Li.title=`Gmail — ${e} nouveau(x) email(s) non lu(s) — Cliquez pour ouvrir`):(ec.classList.add("hidden"),Li.classList.remove("has-unread"),Li.title="Gmail — Boîte de réception à jour — Cliquez pour ouvrir"))}}Li&&Li.addEventListener("click",()=>{if(Rt){if(Rt.classList.contains("visible")){Rt.classList.remove("visible"),setTimeout(()=>Rt.classList.add("hidden"),300);return}la.hasChildNodes()||(la.innerHTML=`
          <div style="text-align:center;padding:40px 20px;color:rgba(0,229,255,0.7);font-size:12px;letter-spacing:2px;">
            <div style="margin-bottom:12px;font-size:24px;animation:emailPulse 1.5s infinite;">⏳</div>
            SYNCHRONISATION GMAIL EN COURS...
          </div>
        `),Rt.classList.remove("hidden"),setTimeout(()=>Rt.classList.add("visible"),20)}w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"open_email_hud"}))});const Kg=document.getElementById("email-compose-btn"),Zg=document.getElementById("email-detail-reply-btn"),Qg=document.getElementById("email-detail-trash-btn"),rs=document.getElementById("email-compose-modal"),ed=document.getElementById("email-compose-title"),qi=document.getElementById("compose-email-to"),ur=document.getElementById("compose-email-subject"),Kn=document.getElementById("compose-email-body"),gi=document.getElementById("compose-email-send-btn"),ev=document.getElementById("compose-email-cancel-btn"),tv=document.getElementById("email-compose-close-btn");let Df=!1;function ty(n="",e="",t=""){Df=!1,rs&&(ed&&(ed.textContent="COMMUNICATION // NOUVEAU_MESSAGE"),qi&&(qi.value=n),ur&&(ur.value=e),Kn&&(Kn.value=t),gi&&(gi.textContent="🚀 ENVOYER LE MESSAGE",gi.disabled=!1),Rt&&Rt.classList.add("hidden"),Jt&&Jt.classList.add("hidden"),rs.classList.remove("hidden"),setTimeout(()=>{rs.classList.add("visible"),!n&&qi?qi.focus():Kn&&Kn.focus()},20))}function ny(){if(!(!rs||!Pn)){if(Df=!0,ed&&(ed.textContent="COMMUNICATION // RÉPONDRE"),qi&&(qi.value=Pn.sender_full||Pn.sender||""),ur){const n=Pn.subject||"";ur.value=n.toLowerCase().startsWith("re:")?n:`Re: ${n}`}Kn&&(Kn.value=""),gi&&(gi.textContent="↩️ ENVOYER LA RÉPONSE",gi.disabled=!1),Jt&&Jt.classList.add("hidden"),rs.classList.remove("hidden"),setTimeout(()=>{rs.classList.add("visible"),Kn&&Kn.focus()},20)}}function Bf(){rs&&(rs.classList.remove("visible"),setTimeout(()=>{rs.classList.add("hidden")},350))}function V1(n){Jt&&(Jt.classList.remove("visible"),setTimeout(()=>Jt.classList.add("hidden"),300)),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"open_email_hud"}))}function G1(n){Bf(),n&&w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"open_email_hud"}))}Kg&&Kg.addEventListener("click",()=>{ty()});Zg&&Zg.addEventListener("click",()=>{ny()});Qg&&Qg.addEventListener("click",()=>{Pn&&confirm(`Voulez-vous vraiment supprimer cet email de ${Pn.sender} ?`)&&w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"trash_email",email_id:Pn.id}))});ev&&ev.addEventListener("click",Bf);tv&&tv.addEventListener("click",Bf);gi&&gi.addEventListener("click",()=>{const n=(qi==null?void 0:qi.value.trim())||"",e=(ur==null?void 0:ur.value.trim())||"Sans objet",t=(Kn==null?void 0:Kn.value.trim())||"";if(!n){alert("Veuillez renseigner un destinataire.");return}if(!t){alert("Veuillez rédiger un message.");return}gi.disabled=!0,gi.textContent="ENVOI EN COURS...",w&&w.readyState===WebSocket.OPEN&&(Df&&Pn?w.send(JSON.stringify({type:"reply_email",email_id:Pn.id,body:t})):w.send(JSON.stringify({type:"send_new_email",to:n,subject:e,body:t})))});let ca="",iy="standard";const as=document.getElementById("print3d-panel"),nv=document.getElementById("print3d-panel-header"),Du=document.getElementById("print3d-panel-close-btn"),os=document.getElementById("print3d-toggle-btn"),Ht=document.getElementById("print3d-dropzone"),rr=document.getElementById("print3d-file-input"),Bu=document.getElementById("print3d-preview-img"),iv=document.getElementById("print3d-dropzone-content"),yn=document.getElementById("print3d-generate-btn"),mo=document.getElementById("print3d-install-btn");document.getElementById("print3d-download-btn");const Uu=document.getElementById("print3d-open-folder-btn"),Ou=document.getElementById("print3d-optimize-cb");as&&nv&&cn(as,nv);function W1(){as&&(as.classList.remove("hidden"),requestAnimationFrame(()=>{requestAnimationFrame(()=>{as.classList.add("visible")})}),os==null||os.setAttribute("aria-pressed","true"),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"print3d_check_hardware"})))}function sy(){as&&(as.classList.remove("visible"),setTimeout(()=>{as.classList.add("hidden")},400),os==null||os.setAttribute("aria-pressed","false"))}os==null||os.addEventListener("click",()=>{as.classList.contains("hidden")?W1():sy()});Du==null||Du.addEventListener("click",()=>{sy()});Ht==null||Ht.addEventListener("dragover",n=>{n.preventDefault(),n.stopPropagation(),Ht.classList.add("drag-over")});Ht==null||Ht.addEventListener("dragleave",n=>{n.preventDefault(),n.stopPropagation(),Ht.classList.remove("drag-over")});Ht==null||Ht.addEventListener("drop",n=>{var t;n.preventDefault(),n.stopPropagation(),Ht.classList.remove("drag-over");const e=(t=n.dataTransfer)==null?void 0:t.files;e&&e.length>0&&ry(e[0])});Ht==null||Ht.addEventListener("click",()=>{rr==null||rr.click()});rr==null||rr.addEventListener("change",()=>{const n=rr.files;n&&n.length>0&&ry(n[0])});function ry(n){if(!["image/png","image/jpeg","image/jpg","image/webp"].includes(n.type)){alert("Format non supporté. Utilisez PNG, JPG ou WebP.");return}if(n.size>25*1024*1024){alert("Image trop volumineuse (max 25 Mo).");return}const t=new FileReader;t.onload=i=>{var a;const s=(a=i.target)==null?void 0:a.result,r=new Image;r.onload=()=>{var f,p;let o=r.width,l=r.height;const c=1024;(o>c||l>c)&&(o>l?(l=Math.round(l*c/o),o=c):(o=Math.round(o*c/l),l=c));const u=document.createElement("canvas");u.width=o,u.height=l;const d=u.getContext("2d");d?(d.drawImage(r,0,0,o,l),ca=u.toDataURL("image/png").split(",")[1]||""):ca=s.split(",")[1]||"",Bu&&(Bu.src=s,Bu.classList.remove("hidden")),iv&&(iv.style.display="none"),Ht&&Ht.classList.add("has-image"),yn&&(yn.disabled=!1),(f=document.getElementById("print3d-stepper"))==null||f.classList.add("hidden"),(p=document.getElementById("print3d-download-area"))==null||p.classList.add("hidden")},r.src=s},t.readAsDataURL(n)}let ay="ai",Kh="flat",oy=120;const Bi=document.getElementById("print3d-mode-ai-btn"),Ui=document.getElementById("print3d-mode-litho-btn"),$r=document.getElementById("print3d-ai-params"),qr=document.getElementById("print3d-litho-params"),ku=document.getElementById("print3d-litho-frame-cb"),Fu=document.getElementById("print3d-litho-base-cb"),zu=document.getElementById("print3d-litho-base-label"),tc=document.getElementById("print3d-dropzone-text");function ly(n){ay=n,n==="ai"?(Bi==null||Bi.classList.add("active"),Ui==null||Ui.classList.remove("active"),$r==null||$r.classList.remove("hidden"),qr==null||qr.classList.add("hidden"),yn&&!yn.disabled&&(yn.innerHTML='<span class="btn-icon">🖨️</span> GÉNÉRER LE MODÈLE 3D (STL)'),tc&&(tc.textContent="Glissez-déposez un objet à détourer ici")):(Ui==null||Ui.classList.add("active"),Bi==null||Bi.classList.remove("active"),qr==null||qr.classList.remove("hidden"),$r==null||$r.classList.add("hidden"),yn&&!yn.disabled&&(yn.innerHTML='<span class="btn-icon">🖼️</span> GÉNÉRER LA LITHOPHANIE 3D (STL)'),tc&&(tc.textContent="Glissez-déposez une photo / souvenir ici"))}Bi==null||Bi.addEventListener("click",()=>ly("ai"));Ui==null||Ui.addEventListener("click",()=>ly("litho"));document.querySelectorAll(".print3d-litho-shape-btn").forEach(n=>{n.addEventListener("click",()=>{document.querySelectorAll(".print3d-litho-shape-btn").forEach(e=>e.classList.remove("active")),n.classList.add("active"),Kh=n.getAttribute("data-shape")||"flat",zu&&(Kh==="curved"?zu.style.display="none":zu.style.display="flex")})});document.querySelectorAll(".print3d-litho-size-btn").forEach(n=>{n.addEventListener("click",()=>{document.querySelectorAll(".print3d-litho-size-btn").forEach(e=>e.classList.remove("active")),n.classList.add("active"),oy=parseFloat(n.getAttribute("data-width")||"120")})});document.querySelectorAll(".print3d-quality-btn").forEach(n=>{n.addEventListener("click",()=>{document.querySelectorAll(".print3d-quality-btn").forEach(e=>e.classList.remove("active")),n.classList.add("active"),iy=n.getAttribute("data-quality")||"standard"})});yn==null||yn.addEventListener("click",()=>{var s;if(!ca||!w||w.readyState!==WebSocket.OPEN){ca?(!w||w.readyState!==WebSocket.OPEN)&&alert("Connexion avec JARVIS perdue. Veuillez patienter..."):alert("Veuillez d'abord sélectionner une image.");return}yn.disabled=!0,yn.innerHTML='<span class="btn-icon">⚙️</span> INITIALISATION... (5%)';const n=document.getElementById("print3d-stepper"),e=document.getElementById("print3d-gen-progress-fill"),t=document.getElementById("print3d-gen-pct"),i=document.getElementById("print3d-gen-status-text");n==null||n.classList.remove("hidden"),e&&(e.style.width="5%"),t&&(t.textContent="5%"),i&&(i.textContent="Démarrage du traitement..."),n==null||n.querySelectorAll(".print3d-step").forEach((r,a)=>{r.classList.remove("active","done"),a===0&&r.classList.add("active")}),(s=document.getElementById("print3d-download-area"))==null||s.classList.add("hidden"),ay==="ai"?w.send(JSON.stringify({type:"print3d_generate",image_b64:ca,quality:iy,optimize:(Ou==null?void 0:Ou.checked)??!0})):w.send(JSON.stringify({type:"print3d_generate_lithophane",image_b64:ca,shape:Kh,width_mm:oy,min_thickness:.8,max_thickness:3,has_frame:(ku==null?void 0:ku.checked)??!0,has_base:(Fu==null?void 0:Fu.checked)??!0}))});mo==null||mo.addEventListener("click",()=>{!w||w.readyState!==WebSocket.OPEN||(mo.disabled=!0,mo.textContent="⏳ Installation en cours...",w.send(JSON.stringify({type:"print3d_install"})))});Uu==null||Uu.addEventListener("click",()=>{!w||w.readyState!==WebSocket.OPEN||w.send(JSON.stringify({type:"print3d_open_folder"}))});(()=>{const n=document.getElementById("wallpaper-modal"),e=document.getElementById("menu-wallpaper-btn"),t=document.getElementById("wallpaper-modal-close-btn"),i=document.getElementById("wallpaper-apply-btn"),s=document.getElementById("wallpaper-reset-btn"),r=document.getElementById("wallpaper-brightness-slider"),a=document.getElementById("wallpaper-brightness-val"),o=document.getElementById("wallpaper-blur-slider"),l=document.getElementById("wallpaper-blur-val"),c=document.getElementById("wallpaper-upload-box"),u=document.getElementById("wallpaper-file-input"),d=document.getElementById("jarvis-wallpaper-layer"),f=document.getElementById("jarvis-wallpaper-overlay"),p=document.getElementById("wp-card-custom"),v=document.getElementById("wp-custom-thumb"),g=document.getElementById("wallpaper-gallery-grid");let m=localStorage.getItem("jarvis_wallpaper_selected")||"none",h=localStorage.getItem("jarvis_wallpaper_custom_data")||"",x=localStorage.getItem("jarvis_desktop_wp_data")||"",E=parseInt(localStorage.getItem("jarvis_wallpaper_brightness")||"65",10),_=parseInt(localStorage.getItem("jarvis_wallpaper_blur")||"0",10);window.onDesktopWallpaperReceived=y=>{if(y){x=y;try{localStorage.setItem("jarvis_desktop_wp_data",y)}catch{}m==="desktop"&&R("desktop",E,_)}};function R(y,I,k){if(!d||!f)return;if(!y||y==="none"){d.style.backgroundImage="none",d.classList.remove("active"),f.classList.remove("active");return}let O=y;if(y==="desktop"){if(x&&(O=x),w&&w.readyState===WebSocket.OPEN&&w.send(JSON.stringify({type:"get_desktop_wallpaper"})),!x)return}else if(y==="custom"){if(!h){d.style.backgroundImage="none",d.classList.remove("active"),f.classList.remove("active");return}O=h}d.style.backgroundImage=`url("${O}")`,d.style.filter=`brightness(${I}%) blur(${k}px)`,d.classList.add("active"),f.classList.add("active")}function C(y){if(!g)return;g.querySelectorAll(".wallpaper-card").forEach(k=>{k.getAttribute("data-wallpaper")===y?k.classList.add("selected"):k.classList.remove("selected")})}function T(){n&&(h&&p&&v&&(v.src=h,p.style.display="flex"),C(m),r&&(r.value=String(E)),a&&(a.textContent=`${E}%`),o&&(o.value=String(_)),l&&(l.textContent=`${_}px`),n.classList.remove("hidden"),n.style.display="flex")}function L(){n&&(n.classList.add("hidden"),n.style.display="none")}e==null||e.addEventListener("click",()=>{T();const y=document.getElementById("jarvis-menu-dropdown");y&&!y.classList.contains("hidden")&&y.classList.add("hidden")}),t==null||t.addEventListener("click",L),n==null||n.addEventListener("click",y=>{y.target===n&&L()}),g==null||g.addEventListener("click",y=>{const I=y.target.closest(".wallpaper-card");if(!I)return;const k=I.getAttribute("data-wallpaper");k&&(m=k,C(m),localStorage.setItem("jarvis_wallpaper_selected",m),R(m,E,_))}),r==null||r.addEventListener("input",()=>{E=parseInt(r.value,10),a&&(a.textContent=`${E}%`),localStorage.setItem("jarvis_wallpaper_brightness",String(E)),R(m,E,_)}),o==null||o.addEventListener("input",()=>{_=parseInt(o.value,10),l&&(l.textContent=`${_}px`),localStorage.setItem("jarvis_wallpaper_blur",String(_)),R(m,E,_)});function M(y){if(!y||!y.type.startsWith("image/")){alert("Veuillez sélectionner un fichier image valide (.png, .jpg, .webp).");return}if(y.size>25*1024*1024){alert("Image trop volumineuse (max 25 Mo).");return}const I=new FileReader;I.onload=k=>{var j;const O=(j=k.target)==null?void 0:j.result,W=new Image;W.onload=()=>{let V=W.width,ie=W.height;if(V>2560||ie>1440){V/2560>ie/1440?(ie=Math.round(ie*2560/V),V=2560):(V=Math.round(V*1440/ie),ie=1440);const re=document.createElement("canvas");re.width=V,re.height=ie;const Se=re.getContext("2d");Se?(Se.drawImage(W,0,0,V,ie),h=re.toDataURL("image/jpeg",.92)):h=O}else h=O;p&&v&&(v.src=h,p.style.display="flex"),m="custom",C("custom"),R("custom",E,_)},W.src=O},I.readAsDataURL(y)}c==null||c.addEventListener("click",()=>{u==null||u.click()}),u==null||u.addEventListener("change",()=>{const y=u.files;y&&y.length>0&&M(y[0])}),c==null||c.addEventListener("dragover",y=>{y.preventDefault(),y.stopPropagation(),c.classList.add("dragover")}),c==null||c.addEventListener("dragleave",y=>{y.preventDefault(),y.stopPropagation(),c.classList.remove("dragover")}),c==null||c.addEventListener("drop",y=>{var k;y.preventDefault(),y.stopPropagation(),c.classList.remove("dragover");const I=(k=y.dataTransfer)==null?void 0:k.files;I&&I.length>0&&M(I[0])}),i==null||i.addEventListener("click",()=>{if(localStorage.setItem("jarvis_wallpaper_selected",m),m==="custom"&&h)try{localStorage.setItem("jarvis_wallpaper_custom_data",h)}catch(y){console.warn("[WALLPAPER] LocalStorage plein ou erreur de sauvegarde :",y)}localStorage.setItem("jarvis_wallpaper_brightness",String(E)),localStorage.setItem("jarvis_wallpaper_blur",String(_)),R(m,E,_),L()}),s==null||s.addEventListener("click",()=>{m="none",E=65,_=0,localStorage.setItem("jarvis_wallpaper_selected","none"),localStorage.setItem("jarvis_wallpaper_brightness","65"),localStorage.setItem("jarvis_wallpaper_blur","0"),C("none"),r&&(r.value="65"),a&&(a.textContent="65%"),o&&(o.value="0"),l&&(l.textContent="0px"),R("none",65,0),L()}),R(m,E,_)})();
