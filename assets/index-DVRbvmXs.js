(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Va="172",Ei={ROTATE:0,DOLLY:1,PAN:2},Si={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cc=0,uo=1,Rc=2,Rl=1,Pl=2,Mn=3,Bn=0,He=1,un=2,Fn=0,wi=1,Zs=2,fo=3,po=4,Pc=5,Zn=100,Dc=101,Lc=102,Ic=103,Uc=104,Nc=200,kc=201,Fc=202,Oc=203,Zr=204,Kr=205,Bc=206,zc=207,Gc=208,Hc=209,Vc=210,Wc=211,Xc=212,qc=213,Yc=214,Jr=0,Qr=1,ta=2,Pi=3,ea=4,na=5,ia=6,sa=7,Dl=0,$c=1,jc=2,On=0,Zc=1,Kc=2,Jc=3,Ll=4,Qc=5,th=6,eh=7,Il=300,Di=301,Li=302,ra=303,aa=304,ir=306,bn=1e3,on=1001,oa=1002,qe=1003,nh=1004,cs=1005,Le=1006,hr=1007,Jn=1008,cn=1009,Ul=1010,Nl=1011,es=1012,Wa=1013,Qn=1014,Tn=1015,Fi=1016,Xa=1017,qa=1018,Ii=1020,kl=35902,Fl=1021,Ol=1022,Ie=1023,Bl=1024,zl=1025,Ai=1026,Ui=1027,Gl=1028,Ya=1029,Hl=1030,$a=1031,ja=1033,Hs=33776,Vs=33777,Ws=33778,Xs=33779,la=35840,ca=35841,ha=35842,ua=35843,da=36196,fa=37492,pa=37496,ma=37808,ga=37809,va=37810,_a=37811,xa=37812,Sa=37813,Ma=37814,ya=37815,ba=37816,Ta=37817,Ea=37818,wa=37819,Aa=37820,Ca=37821,qs=36492,Ra=36494,Pa=36495,Vl=36283,Da=36284,La=36285,Ia=36286,ih=3200,sh=3201,Wl=0,rh=1,kn="",ge="srgb",Ni="srgb-linear",Ks="linear",ae="srgb",ii=7680,mo=519,ah=512,oh=513,lh=514,Xl=515,ch=516,hh=517,uh=518,dh=519,go=35044,vo="300 es",En=2e3,Js=2001;class ei{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ys=Math.PI/180,Ua=180/Math.PI;function Oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function fh(i,t){return(i%t+t)%t}function ur(i,t,e){return(1-e)*i+e*t}function Hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ph={DEG2RAD:Ys};class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,n,s,r,a,o,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],S=s[4],_=s[7],A=s[2],T=s[5],w=s[8];return r[0]=a*v+o*x+l*A,r[3]=a*m+o*S+l*T,r[6]=a*p+o*_+l*w,r[1]=c*v+h*x+u*A,r[4]=c*m+h*S+u*T,r[7]=c*p+h*_+u*w,r[2]=d*v+f*x+g*A,r[5]=d*m+f*S+g*T,r[8]=d*p+f*_+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(dr.makeScale(t,e)),this}rotate(t){return this.premultiply(dr.makeRotation(-t)),this}translate(t,e){return this.premultiply(dr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const dr=new Xt;function ql(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mh(){const i=Qs("canvas");return i.style.display="block",i}const _o={};function xi(i){i in _o||(_o[i]=!0,console.warn(i))}function gh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function vh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _h(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const xo=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),So=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xh(){const i={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=wn(s.r),s.g=wn(s.g),s.b=wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?Ks:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ni]:{primaries:t,whitePoint:n,transfer:Ks,toXYZ:xo,fromXYZ:So,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:xo,fromXYZ:So,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),i}const ne=xh();function wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ci(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let si;class Sh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{si===void 0&&(si=Qs("canvas")),si.width=t.width,si.height=t.height;const n=si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wn(e[n]/255)*255):e[n]=wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Mh=0;class Yl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fr(s[a].image)):r.push(fr(s[a]))}else r=fr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function fr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yh=0;class Ue extends ei{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=on,s=on,r=Le,a=Jn,o=Ie,l=cn,c=Ue.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=Oi(),this.name="",this.source=new Yl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bn:t.x=t.x-Math.floor(t.x);break;case on:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bn:t.y=t.y-Math.floor(t.y);break;case on:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=Il;Ue.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,s=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,_=(f+1)/2,A=(p+1)/2,T=(h+d)/4,w=(u+v)/4,C=(g+m)/4;return S>_&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=w/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=C/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=w/r,s=C/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bh extends ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ue(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Yl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qe extends bh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $l extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Th extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ge{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,x=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const A=Math.sqrt(S),T=Math.atan2(A,p*x);m=Math.sin(m*T)/A,o=Math.sin(o*T)/A}const _=o*x;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pr.copy(this).projectOnVector(t),this.sub(pr)}reflect(t){return this.sub(pr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pr=new D,Mo=new Ge;class rs{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hs.copy(n.boundingBox)),hs.applyMatrix4(t.matrixWorld),this.union(hs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vi),us.subVectors(this.max,Vi),ri.subVectors(t.a,Vi),ai.subVectors(t.b,Vi),oi.subVectors(t.c,Vi),An.subVectors(ai,ri),Cn.subVectors(oi,ai),Hn.subVectors(ri,oi);let e=[0,-An.z,An.y,0,-Cn.z,Cn.y,0,-Hn.z,Hn.y,An.z,0,-An.x,Cn.z,0,-Cn.x,Hn.z,0,-Hn.x,-An.y,An.x,0,-Cn.y,Cn.x,0,-Hn.y,Hn.x,0];return!mr(e,ri,ai,oi,us)||(e=[1,0,0,0,1,0,0,0,1],!mr(e,ri,ai,oi,us))?!1:(ds.crossVectors(An,Cn),e=[ds.x,ds.y,ds.z],mr(e,ri,ai,oi,us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const mn=[new D,new D,new D,new D,new D,new D,new D,new D],nn=new D,hs=new rs,ri=new D,ai=new D,oi=new D,An=new D,Cn=new D,Hn=new D,Vi=new D,us=new D,ds=new D,Vn=new D;function mr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vn.fromArray(i,r);const o=s.x*Math.abs(Vn.x)+s.y*Math.abs(Vn.y)+s.z*Math.abs(Vn.z),l=t.dot(Vn),c=e.dot(Vn),h=n.dot(Vn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Eh=new rs,Wi=new D,gr=new D;class sr{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Eh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wi.subVectors(t,this.center);const e=Wi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wi.copy(t.center).add(gr)),this.expandByPoint(Wi.copy(t.center).sub(gr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gn=new D,vr=new D,fs=new D,Rn=new D,_r=new D,ps=new D,xr=new D;class rr{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vr.copy(t).add(e).multiplyScalar(.5),fs.copy(e).sub(t).normalize(),Rn.copy(this.origin).sub(vr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(fs),o=Rn.dot(this.direction),l=-Rn.dot(fs),c=Rn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vr).addScaledVector(fs,d),f}intersectSphere(t,e){gn.subVectors(t.center,this.origin);const n=gn.dot(this.direction),s=gn.dot(gn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,n,s,r){_r.subVectors(e,t),ps.subVectors(n,t),xr.crossVectors(_r,ps);let a=this.direction.dot(xr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rn.subVectors(this.origin,t);const l=o*this.direction.dot(ps.crossVectors(Rn,ps));if(l<0)return null;const c=o*this.direction.dot(_r.cross(Rn));if(c<0||l+c>a)return null;const h=-o*Rn.dot(xr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,v,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/li.setFromMatrixColumn(t,0).length(),r=1/li.setFromMatrixColumn(t,1).length(),a=1/li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wh,t,Ah)}lookAt(t,e,n){const s=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Pn.crossVectors(n,We),Pn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Pn.crossVectors(n,We)),Pn.normalize(),ms.crossVectors(We,Pn),s[0]=Pn.x,s[4]=ms.x,s[8]=We.x,s[1]=Pn.y,s[5]=ms.y,s[9]=We.y,s[2]=Pn.z,s[6]=ms.z,s[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],S=n[7],_=n[11],A=n[15],T=s[0],w=s[4],C=s[8],y=s[12],M=s[1],L=s[5],G=s[9],k=s[13],B=s[2],O=s[6],z=s[10],q=s[14],U=s[3],J=s[7],at=s[11],ut=s[15];return r[0]=a*T+o*M+l*B+c*U,r[4]=a*w+o*L+l*O+c*J,r[8]=a*C+o*G+l*z+c*at,r[12]=a*y+o*k+l*q+c*ut,r[1]=h*T+u*M+d*B+f*U,r[5]=h*w+u*L+d*O+f*J,r[9]=h*C+u*G+d*z+f*at,r[13]=h*y+u*k+d*q+f*ut,r[2]=g*T+v*M+m*B+p*U,r[6]=g*w+v*L+m*O+p*J,r[10]=g*C+v*G+m*z+p*at,r[14]=g*y+v*k+m*q+p*ut,r[3]=x*T+S*M+_*B+A*U,r[7]=x*w+S*L+_*O+A*J,r[11]=x*C+S*G+_*z+A*at,r[15]=x*y+S*k+_*q+A*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+v*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,S=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,_=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,A=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,T=e*x+n*S+s*_+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return t[0]=x*w,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*w,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*w,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*w,t[4]=S*w,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*w,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*w,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*w,t[8]=_*w,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*w,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*w,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*w,t[12]=A*w,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*w,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*w,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*w,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,x=l*c,S=l*h,_=l*u,A=n.x,T=n.y,w=n.z;return s[0]=(1-(v+p))*A,s[1]=(f+_)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+S)*w,s[9]=(m-x)*w,s[10]=(1-(d+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=li.set(s[0],s[1],s[2]).length();const a=li.set(s[4],s[5],s[6]).length(),o=li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],sn.copy(this);const c=1/r,h=1/a,u=1/o;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,e.setFromRotationMatrix(sn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=En){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(o===En)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Js)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=En){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h;let g,v;if(o===En)g=(a+r)*u,v=-2*u;else if(o===Js)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const li=new D,sn=new le,wh=new D(0,0,0),Ah=new D(1,1,1),Pn=new D,ms=new D,We=new D,yo=new le,bo=new Ge;class dn{constructor(t=0,e=0,n=0,s=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bo.setFromEuler(this),this.setFromQuaternion(bo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class Za{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ch=0;const To=new D,ci=new Ge,vn=new le,gs=new D,Xi=new D,Rh=new D,Ph=new Ge,Eo=new D(1,0,0),wo=new D(0,1,0),Ao=new D(0,0,1),Co={type:"added"},Dh={type:"removed"},hi={type:"childadded",child:null},Sr={type:"childremoved",child:null};class Se extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new D,e=new dn,n=new Ge,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Xt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.multiply(ci),this}rotateOnWorldAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.premultiply(ci),this}rotateX(t){return this.rotateOnAxis(Eo,t)}rotateY(t){return this.rotateOnAxis(wo,t)}rotateZ(t){return this.rotateOnAxis(Ao,t)}translateOnAxis(t,e){return To.copy(t).applyQuaternion(this.quaternion),this.position.add(To.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eo,t)}translateY(t){return this.translateOnAxis(wo,t)}translateZ(t){return this.translateOnAxis(Ao,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gs.copy(t):gs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(Xi,gs,this.up):vn.lookAt(gs,Xi,this.up),this.quaternion.setFromRotationMatrix(vn),s&&(vn.extractRotation(s.matrixWorld),ci.setFromRotationMatrix(vn),this.quaternion.premultiply(ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Co),hi.child=t,this.dispatchEvent(hi),hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dh),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Co),hi.child=t,this.dispatchEvent(hi),hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,t,Rh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,Ph,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Se.DEFAULT_UP=new D(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new D,_n=new D,Mr=new D,xn=new D,ui=new D,di=new D,Ro=new D,yr=new D,br=new D,Tr=new D,Er=new me,wr=new me,Ar=new me;class an{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),rn.subVectors(t,e),s.cross(rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){rn.subVectors(s,e),_n.subVectors(n,e),Mr.subVectors(t,e);const a=rn.dot(rn),o=rn.dot(_n),l=rn.dot(Mr),c=_n.dot(_n),h=_n.dot(Mr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xn.x),l.addScaledVector(a,xn.y),l.addScaledVector(o,xn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Er.setScalar(0),wr.setScalar(0),Ar.setScalar(0),Er.fromBufferAttribute(t,e),wr.fromBufferAttribute(t,n),Ar.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Er,r.x),a.addScaledVector(wr,r.y),a.addScaledVector(Ar,r.z),a}static isFrontFacing(t,e,n,s){return rn.subVectors(n,e),_n.subVectors(t,e),rn.cross(_n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),rn.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return an.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ui.subVectors(s,n),di.subVectors(r,n),yr.subVectors(t,n);const l=ui.dot(yr),c=di.dot(yr);if(l<=0&&c<=0)return e.copy(n);br.subVectors(t,s);const h=ui.dot(br),u=di.dot(br);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ui,a);Tr.subVectors(t,r);const f=ui.dot(Tr),g=di.dot(Tr);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(di,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ro.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Ro,o);const p=1/(m+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(ui,a).addScaledVector(di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Cr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=fh(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Cr(a,r,t+1/3),this.g=Cr(a,r,t),this.b=Cr(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){const n=jl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return ne.fromWorkingColorSpace(Pe.copy(this),t),Math.round(qt(Pe.r*255,0,255))*65536+Math.round(qt(Pe.g*255,0,255))*256+Math.round(qt(Pe.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Pe.copy(this),e);const n=Pe.r,s=Pe.g,r=Pe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=ge){ne.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,n=Pe.g,s=Pe.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(vs);const n=ur(Dn.h,vs.h,e),s=ur(Dn.s,vs.s,e),r=ur(Dn.l,vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new Dt;Dt.NAMES=jl;let Lh=0;class Bi extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=wi,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zr,this.blendDst=Kr,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ii,this.stencilZFail=ii,this.stencilZPass=ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zr&&(n.blendSrc=this.blendSrc),this.blendDst!==Kr&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ki extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new D,_s=new et;class ln{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=go,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_s.fromBufferAttribute(this,e),_s.applyMatrix3(t),this.setXY(e,_s.x,_s.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==go&&(t.usage=this.usage),t}}class Zl extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Kl extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ih=0;const je=new le,Rr=new Se,fi=new D,Xe=new rs,qi=new rs,be=new D;class Fe extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ql(t)?Kl:Zl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return Rr.lookAt(t),Rr.updateMatrix(),this.applyMatrix4(Rr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];qi.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(Xe.min,qi.min),Xe.expandByPoint(be),be.addVectors(Xe.max,qi.max),Xe.expandByPoint(be)):(Xe.expandByPoint(qi.min),Xe.expandByPoint(qi.max))}Xe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)be.fromBufferAttribute(o,c),l&&(fi.fromBufferAttribute(t,c),be.add(fi)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;const c=new D,h=new D,u=new D,d=new et,f=new et,g=new et,v=new D,m=new D;function p(C,y,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[C].add(v),o[y].add(v),o[M].add(v),l[C].add(m),l[y].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,y=x.length;C<y;++C){const M=x[C],L=M.start,G=M.count;for(let k=L,B=L+G;k<B;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const S=new D,_=new D,A=new D,T=new D;function w(C){A.fromBufferAttribute(s,C),T.copy(A);const y=o[C];S.copy(y),S.sub(A.multiplyScalar(A.dot(y))).normalize(),_.crossVectors(T,y);const L=_.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,L)}for(let C=0,y=x.length;C<y;++C){const M=x[C],L=M.start,G=M.count;for(let k=L,B=L+G;k<B;k+=3)w(t.getX(k+0)),w(t.getX(k+1)),w(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ln(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Po=new le,Wn=new rr,xs=new sr,Do=new D,Ss=new D,Ms=new D,ys=new D,Pr=new D,bs=new D,Lo=new D,Ts=new D;class Q extends Se{constructor(t=new Fe,e=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){bs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Pr.fromBufferAttribute(u,t),a?bs.addScaledVector(Pr,h):bs.addScaledVector(Pr.sub(e),h))}e.add(bs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(r),Wn.copy(t.ray).recast(t.near),!(xs.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(xs,Do)===null||Wn.origin.distanceToSquared(Do)>(t.far-t.near)**2))&&(Po.copy(r).invert(),Wn.copy(t.ray).applyMatrix4(Po),!(n.boundingBox!==null&&Wn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,A=S;_<A;_+=3){const T=o.getX(_),w=o.getX(_+1),C=o.getX(_+2);s=Es(this,p,t,n,c,h,u,T,w,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=o.getX(m),S=o.getX(m+1),_=o.getX(m+2);s=Es(this,a,t,n,c,h,u,x,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,A=S;_<A;_+=3){const T=_,w=_+1,C=_+2;s=Es(this,p,t,n,c,h,u,T,w,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=m,S=m+1,_=m+2;s=Es(this,a,t,n,c,h,u,x,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Uh(i,t,e,n,s,r,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Bn,o),l===null)return null;Ts.copy(o),Ts.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ts);return c<e.near||c>e.far?null:{distance:c,point:Ts.clone(),object:i}}function Es(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ss),i.getVertexPosition(l,Ms),i.getVertexPosition(c,ys);const h=Uh(i,t,e,n,Ss,Ms,ys,Lo);if(h){const u=new D;an.getBarycoord(Lo,Ss,Ms,ys,u),s&&(h.uv=an.getInterpolatedAttribute(s,o,l,c,u,new et)),r&&(h.uv1=an.getInterpolatedAttribute(r,o,l,c,u,new et)),a&&(h.normal=an.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};an.getNormal(Ss,Ms,ys,d.normal),h.face=d,h.barycoord=u}return h}class Ht extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function g(v,m,p,x,S,_,A,T,w,C,y){const M=_/w,L=A/C,G=_/2,k=A/2,B=T/2,O=w+1,z=C+1;let q=0,U=0;const J=new D;for(let at=0;at<z;at++){const ut=at*L-k;for(let wt=0;wt<O;wt++){const zt=wt*M-G;J[v]=zt*x,J[m]=ut*S,J[p]=B,c.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[p]=T>0?1:-1,h.push(J.x,J.y,J.z),u.push(wt/w),u.push(1-at/C),q+=1}}for(let at=0;at<C;at++)for(let ut=0;ut<w;ut++){const wt=d+ut+O*at,zt=d+ut+O*(at+1),V=d+(ut+1)+O*(at+1),j=d+(ut+1)+O*at;l.push(wt,zt,j),l.push(zt,V,j),U+=6}o.addGroup(f,U,y),f+=U,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ht(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ki(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ke(i){const t={};for(let e=0;e<i.length;e++){const n=ki(i[e]);for(const s in n)t[s]=n[s]}return t}function Nh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const kh={clone:ki,merge:ke};var Fh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class De extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fh,this.fragmentShader=Oh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=Nh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ql extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=En}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ln=new D,Io=new et,Uo=new et;class Je extends Ql{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,Io,Uo),e.subVectors(Uo,Io)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ys*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pi=-90,mi=1;class Bh extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Je(pi,mi,t,e);s.layers=this.layers,this.add(s);const r=new Je(pi,mi,t,e);r.layers=this.layers,this.add(r);const a=new Je(pi,mi,t,e);a.layers=this.layers,this.add(a);const o=new Je(pi,mi,t,e);o.layers=this.layers,this.add(o);const l=new Je(pi,mi,t,e);l.layers=this.layers,this.add(l);const c=new Je(pi,mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class tc extends Ue{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Di,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zh extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new tc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Le}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ht(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Fn});r.uniforms.tEquirect.value=e;const a=new Q(s,r),o=e.minFilter;return e.minFilter===Jn&&(e.minFilter=Le),new Bh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Mi{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new Mi(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Na extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Dr extends Ue{constructor(t=null,e=1,n=1,s,r,a,o,l,c=qe,h=qe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Lr=new D,Gh=new D,Hh=new Xt;class Nn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Lr.subVectors(n,e).cross(Gh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Lr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Hh.getNormalMatrix(t),s=this.coplanarPoint(Lr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xn=new sr,ws=new D;class Ka{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],S=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+a,d+h,m+g,_+x).normalize(),n[3].setComponents(l-a,d-h,m-g,_-x).normalize(),n[4].setComponents(l-o,d-u,m-v,_-S).normalize(),e===En)n[5].setComponents(l+o,d+u,m+v,_+S).normalize();else if(e===Js)n[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(t){return Xn.center.set(0,0,0),Xn.radius=.7071067811865476,Xn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ws.x=s.normal.x>0?t.max.x:t.min.x,ws.y=s.normal.y>0?t.max.y:t.min.y,ws.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ws)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ec extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const No=new le,ka=new rr,As=new sr,Cs=new D;class Vh extends Se{constructor(t=new Fe,e=new ec){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(s),As.radius+=r,t.ray.intersectsSphere(As)===!1)return;No.copy(s).invert(),ka.copy(t.ray).applyMatrix4(No);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);Cs.fromBufferAttribute(u,m),ko(Cs,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)Cs.fromBufferAttribute(u,g),ko(Cs,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ko(i,t,e,n,s,r,a){const o=ka.distanceSqToPoint(i);if(o<e){const l=new D;ka.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ee extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}class yn extends Ue{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nc extends Ue{constructor(t,e,n,s,r,a,o,l,c,h=Ai){if(h!==Ai&&h!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ai&&(n=Qn),n===void 0&&h===Ui&&(n=Ii),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qe,this.minFilter=l!==void 0?l:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class fn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new et:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],r=[],a=[],o=new D,l=new le;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ja extends fn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Wh extends Ja{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Qa(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Rs=new D,Ir=new Qa,Ur=new Qa,Nr=new Qa;class Xh extends fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Rs.subVectors(s[0],s[1]).add(s[0]),c=Rs);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Rs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ir.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Ur.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Nr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ir.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ur.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Nr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ir.calc(l),Ur.calc(l),Nr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fo(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function qh(i,t){const e=1-i;return e*e*t}function Yh(i,t){return 2*(1-i)*i*t}function $h(i,t){return i*i*t}function Ji(i,t,e,n){return qh(i,t)+Yh(i,e)+$h(i,n)}function jh(i,t){const e=1-i;return e*e*e*t}function Zh(i,t){const e=1-i;return 3*e*e*i*t}function Kh(i,t){return 3*(1-i)*i*i*t}function Jh(i,t){return i*i*i*t}function Qi(i,t,e,n,s){return jh(i,t)+Zh(i,e)+Kh(i,n)+Jh(i,s)}class ic extends fn{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(t,s.x,r.x,a.x,o.x),Qi(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qh extends fn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(t,s.x,r.x,a.x,o.x),Qi(t,s.y,r.y,a.y,o.y),Qi(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sc extends fn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tu extends fn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rc extends fn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ji(t,s.x,r.x,a.x),Ji(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eu extends fn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ji(t,s.x,r.x,a.x),Ji(t,s.y,r.y,a.y),Ji(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ac extends fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Fo(o,l.x,c.x,h.x,u.x),Fo(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new et().fromArray(s))}return this}}var Fa=Object.freeze({__proto__:null,ArcCurve:Wh,CatmullRomCurve3:Xh,CubicBezierCurve:ic,CubicBezierCurve3:Qh,EllipseCurve:Ja,LineCurve:sc,LineCurve3:tu,QuadraticBezierCurve:rc,QuadraticBezierCurve3:eu,SplineCurve:ac});class nu extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Fa[s.type]().fromJSON(s))}return this}}class Oo extends nu{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new sc(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new rc(this.currentPoint.clone(),new et(t,e),new et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new ic(this.currentPoint.clone(),new et(t,e),new et(n,s),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ac(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Ja(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class to extends Fe{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new D,d=new et,f=new D,g=new D,v=new D;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=e;x++){const S=n+x*h*s,_=Math.sin(S),A=Math.cos(S);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*A,a.push(u.x,u.y,u.z),d.x=x/e,d.y=T/(t.length-1),o.push(d.x,d.y);const w=l[3*T+0]*_,C=l[3*T+1],y=l[3*T+0]*A;c.push(w,C,y)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){const _=S+x*t.length,A=_,T=_+t.length,w=_+t.length+1,C=_+1;r.push(A,T,C),r.push(w,C,T)}this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("uv",new ue(o,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new to(t.points,t.segments,t.phiStart,t.phiLength)}}class tr extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new D,h=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Kt extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;x(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function x(){const _=new D,A=new D;let T=0;const w=(e-t)/n;for(let C=0;C<=r;C++){const y=[],M=C/r,L=M*(e-t)+t;for(let G=0;G<=s;G++){const k=G/s,B=k*l+o,O=Math.sin(B),z=Math.cos(B);A.x=L*O,A.y=-M*n+m,A.z=L*z,u.push(A.x,A.y,A.z),_.set(O,w,z).normalize(),d.push(_.x,_.y,_.z),f.push(k,1-M),y.push(g++)}v.push(y)}for(let C=0;C<s;C++)for(let y=0;y<r;y++){const M=v[y][C],L=v[y+1][C],G=v[y+1][C+1],k=v[y][C+1];(t>0||y!==0)&&(h.push(M,L,k),T+=3),(e>0||y!==r-1)&&(h.push(L,G,k),T+=3)}c.addGroup(p,T,0),p+=T}function S(_){const A=g,T=new et,w=new D;let C=0;const y=_===!0?t:e,M=_===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const L=g;for(let G=0;G<=s;G++){const B=G/s*l+o,O=Math.cos(B),z=Math.sin(B);w.x=y*z,w.y=m*M,w.z=y*O,u.push(w.x,w.y,w.z),d.push(0,M,0),T.x=O*.5+.5,T.y=z*.5*M+.5,f.push(T.x,T.y),g++}for(let G=0;G<s;G++){const k=A+G,B=L+G;_===!0?h.push(B,B+1,k):h.push(B+1,B,k),C+=3}c.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class er extends Kt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new er(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oc extends Oo{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Oo().fromJSON(s))}return this}}const iu={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=lc(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=lu(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return ns(r,a,e,o,l,f,0),a}};function lc(i,t,e,n,s){let r,a;if(s===xu(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Bo(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Bo(r,i[r],i[r+1],a);return a&&ar(a,a.next)&&(ss(a),a=a.next),a}function ti(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ar(e,e.next)||de(e.prev,e,e.next)===0)){if(ss(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ns(i,t,e,n,s,r,a){if(!i)return;!a&&r&&fu(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?ru(i,n,s,r):su(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ss(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=au(ti(i),t,e),ns(i,t,e,n,s,r,2)):a===2&&ou(i,t,e,n,s,r):ns(ti(i),t,e,n,s,r,1);break}}}function su(i){const t=i.prev,e=i,n=i.next;if(de(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&yi(s,o,r,l,a,c,g.x,g.y)&&de(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ru(i,t,e,n){const s=i.prev,r=i,a=i.next;if(de(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Oa(f,g,t,e,n),x=Oa(v,m,t,e,n);let S=i.prevZ,_=i.nextZ;for(;S&&S.z>=p&&_&&_.z<=x;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&yi(o,h,l,u,c,d,S.x,S.y)&&de(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&yi(o,h,l,u,c,d,_.x,_.y)&&de(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&yi(o,h,l,u,c,d,S.x,S.y)&&de(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&yi(o,h,l,u,c,d,_.x,_.y)&&de(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function au(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!ar(s,r)&&cc(s,n,n.next,r)&&is(s,r)&&is(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ss(n),ss(n.next),n=i=r),n=n.next}while(n!==i);return ti(n)}function ou(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gu(a,o)){let l=hc(a,o);a=ti(a,a.next),l=ti(l,l.next),ns(a,t,e,n,s,r,0),ns(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function lu(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=lc(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(mu(c));for(s.sort(cu),r=0;r<s.length;r++)e=hu(s[r],e);return e}function cu(i,t){return i.x-t.x}function hu(i,t){const e=uu(i,t);if(!e)return t;const n=hc(e,i);return ti(n,n.next),ti(e,e.next)}function uu(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&yi(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),is(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&du(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function du(i,t){return de(i.prev,i,t.prev)<0&&de(t.next,i,i.next)<0}function fu(i,t,e,n){let s=i;do s.z===0&&(s.z=Oa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pu(s)}function pu(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Oa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function yi(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function gu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vu(i,t)&&(is(i,t)&&is(t,i)&&_u(i,t)&&(de(i.prev,i,t.prev)||de(i,t.prev,t))||ar(i,t)&&de(i.prev,i,i.next)>0&&de(t.prev,t,t.next)>0)}function de(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ar(i,t){return i.x===t.x&&i.y===t.y}function cc(i,t,e,n){const s=Ds(de(i,t,e)),r=Ds(de(i,t,n)),a=Ds(de(e,n,i)),o=Ds(de(e,n,t));return!!(s!==r&&a!==o||s===0&&Ps(i,e,t)||r===0&&Ps(i,n,t)||a===0&&Ps(e,i,n)||o===0&&Ps(e,t,n))}function Ps(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ds(i){return i>0?1:i<0?-1:0}function vu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function is(i,t){return de(i.prev,i,i.next)<0?de(i,t,i.next)>=0&&de(i,i.prev,t)>=0:de(i,t,i.prev)<0||de(i,i.next,t)<0}function _u(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hc(i,t){const e=new Ba(i.i,i.x,i.y),n=new Ba(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bo(i,t,e,n){const s=new Ba(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ss(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ba(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xu(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ts{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ts.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];zo(t),Go(n,t);let a=t.length;e.forEach(zo);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Go(n,e[l]);const o=iu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function zo(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Go(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class eo extends Fe{constructor(t=new oc([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Su;let S,_=!1,A,T,w,C;p&&(S=p.getSpacedPoints(h),_=!0,d=!1,A=p.computeFrenetFrames(h,!1),T=new D,w=new D,C=new D),d||(m=0,f=0,g=0,v=0);const y=o.extractPoints(c);let M=y.shape;const L=y.holes;if(!ts.isClockWise(M)){M=M.reverse();for(let Y=0,rt=L.length;Y<rt;Y++){const P=L[Y];ts.isClockWise(P)&&(L[Y]=P.reverse())}}const k=ts.triangulateShape(M,L),B=M;for(let Y=0,rt=L.length;Y<rt;Y++){const P=L[Y];M=M.concat(P)}function O(Y,rt,P){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(rt,P)}const z=M.length,q=k.length;function U(Y,rt,P){let At,st,St;const ct=Y.x-rt.x,Ft=Y.y-rt.y,gt=P.x-Y.x,R=P.y-Y.y,b=ct*ct+Ft*Ft,H=ct*R-Ft*gt;if(Math.abs(H)>Number.EPSILON){const Z=Math.sqrt(b),nt=Math.sqrt(gt*gt+R*R),K=rt.x-Ft/Z,Pt=rt.y+ct/Z,ft=P.x-R/nt,xt=P.y+gt/nt,jt=((ft-K)*R-(xt-Pt)*gt)/(ct*R-Ft*gt);At=K+ct*jt-Y.x,st=Pt+Ft*jt-Y.y;const lt=At*At+st*st;if(lt<=2)return new et(At,st);St=Math.sqrt(lt/2)}else{let Z=!1;ct>Number.EPSILON?gt>Number.EPSILON&&(Z=!0):ct<-Number.EPSILON?gt<-Number.EPSILON&&(Z=!0):Math.sign(Ft)===Math.sign(R)&&(Z=!0),Z?(At=-Ft,st=ct,St=Math.sqrt(b)):(At=ct,st=Ft,St=Math.sqrt(b/2))}return new et(At/St,st/St)}const J=[];for(let Y=0,rt=B.length,P=rt-1,At=Y+1;Y<rt;Y++,P++,At++)P===rt&&(P=0),At===rt&&(At=0),J[Y]=U(B[Y],B[P],B[At]);const at=[];let ut,wt=J.concat();for(let Y=0,rt=L.length;Y<rt;Y++){const P=L[Y];ut=[];for(let At=0,st=P.length,St=st-1,ct=At+1;At<st;At++,St++,ct++)St===st&&(St=0),ct===st&&(ct=0),ut[At]=U(P[At],P[St],P[ct]);at.push(ut),wt=wt.concat(ut)}for(let Y=0;Y<m;Y++){const rt=Y/m,P=f*Math.cos(rt*Math.PI/2),At=g*Math.sin(rt*Math.PI/2)+v;for(let st=0,St=B.length;st<St;st++){const ct=O(B[st],J[st],At);it(ct.x,ct.y,-P)}for(let st=0,St=L.length;st<St;st++){const ct=L[st];ut=at[st];for(let Ft=0,gt=ct.length;Ft<gt;Ft++){const R=O(ct[Ft],ut[Ft],At);it(R.x,R.y,-P)}}}const zt=g+v;for(let Y=0;Y<z;Y++){const rt=d?O(M[Y],wt[Y],zt):M[Y];_?(w.copy(A.normals[0]).multiplyScalar(rt.x),T.copy(A.binormals[0]).multiplyScalar(rt.y),C.copy(S[0]).add(w).add(T),it(C.x,C.y,C.z)):it(rt.x,rt.y,0)}for(let Y=1;Y<=h;Y++)for(let rt=0;rt<z;rt++){const P=d?O(M[rt],wt[rt],zt):M[rt];_?(w.copy(A.normals[Y]).multiplyScalar(P.x),T.copy(A.binormals[Y]).multiplyScalar(P.y),C.copy(S[Y]).add(w).add(T),it(C.x,C.y,C.z)):it(P.x,P.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){const rt=Y/m,P=f*Math.cos(rt*Math.PI/2),At=g*Math.sin(rt*Math.PI/2)+v;for(let st=0,St=B.length;st<St;st++){const ct=O(B[st],J[st],At);it(ct.x,ct.y,u+P)}for(let st=0,St=L.length;st<St;st++){const ct=L[st];ut=at[st];for(let Ft=0,gt=ct.length;Ft<gt;Ft++){const R=O(ct[Ft],ut[Ft],At);_?it(R.x,R.y+S[h-1].y,S[h-1].x+P):it(R.x,R.y,u+P)}}}V(),j();function V(){const Y=s.length/3;if(d){let rt=0,P=z*rt;for(let At=0;At<q;At++){const st=k[At];Et(st[2]+P,st[1]+P,st[0]+P)}rt=h+m*2,P=z*rt;for(let At=0;At<q;At++){const st=k[At];Et(st[0]+P,st[1]+P,st[2]+P)}}else{for(let rt=0;rt<q;rt++){const P=k[rt];Et(P[2],P[1],P[0])}for(let rt=0;rt<q;rt++){const P=k[rt];Et(P[0]+z*h,P[1]+z*h,P[2]+z*h)}}n.addGroup(Y,s.length/3-Y,0)}function j(){const Y=s.length/3;let rt=0;ht(B,rt),rt+=B.length;for(let P=0,At=L.length;P<At;P++){const st=L[P];ht(st,rt),rt+=st.length}n.addGroup(Y,s.length/3-Y,1)}function ht(Y,rt){let P=Y.length;for(;--P>=0;){const At=P;let st=P-1;st<0&&(st=Y.length-1);for(let St=0,ct=h+m*2;St<ct;St++){const Ft=z*St,gt=z*(St+1),R=rt+At+Ft,b=rt+st+Ft,H=rt+st+gt,Z=rt+At+gt;Lt(R,b,H,Z)}}}function it(Y,rt,P){l.push(Y),l.push(rt),l.push(P)}function Et(Y,rt,P){Rt(Y),Rt(rt),Rt(P);const At=s.length/3,st=x.generateTopUV(n,s,At-3,At-2,At-1);Ct(st[0]),Ct(st[1]),Ct(st[2])}function Lt(Y,rt,P,At){Rt(Y),Rt(rt),Rt(At),Rt(rt),Rt(P),Rt(At);const st=s.length/3,St=x.generateSideWallUV(n,s,st-6,st-3,st-2,st-1);Ct(St[0]),Ct(St[1]),Ct(St[3]),Ct(St[1]),Ct(St[2]),Ct(St[3])}function Rt(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function Ct(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mu(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fa[s.type]().fromJSON(s)),new eo(n,t.options)}}const Su={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new et(r,a),new et(o,l),new et(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-u),new et(d,1-g),new et(v,1-p)]:[new et(o,1-l),new et(h,1-u),new et(f,1-g),new et(m,1-p)]}};function Mu(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ae extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const x=p*d-a;for(let S=0;S<c;S++){const _=S*u-r;g.push(_,-x,0),v.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const S=x+c*p,_=x+c*(p+1),A=x+1+c*(p+1),T=x+1+c*p;f.push(S,_,T),f.push(_,A,T)}this.setIndex(f),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ze extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],S=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const T=A/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+_,1-S),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const S=h[p][x+1],_=h[p][x],A=h[p+1][x],T=h[p+1][x+1];(p!==0||a>0)&&f.push(S,_,T),(p!==n-1||l<Math.PI)&&f.push(_,A,T)}this.setIndex(f),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bi extends Fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;a.push(v,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Wt extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yu extends Wt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class bu extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Tu extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class uc extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Eu extends uc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const kr=new le,Ho=new D,Vo=new D;class wu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ho.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ho),Vo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vo),e.updateMatrixWorld(),kr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class nr extends Ql{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Au extends wu{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wo extends uc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Au}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Cu extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ru{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Xo();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Xo(){return performance.now()}const qo=new le;class Pu{constructor(t,e,n=0,s=1/0){this.ray=new rr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qo.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qo),this}intersectObject(t,e=!0,n=[]){return za(t,this,n,e),n.sort(Yo),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)za(t[s],this,n,e);return n.sort(Yo),n}}function Yo(i,t){return i.distance-t.distance}function za(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)za(r[a],t,e,!0)}}class $o{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Du extends ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function jo(i,t,e,n){const s=Lu(n);switch(e){case Fl:return i*t;case Bl:return i*t;case zl:return i*t*2;case Gl:return i*t/s.components*s.byteLength;case Ya:return i*t/s.components*s.byteLength;case Hl:return i*t*2/s.components*s.byteLength;case $a:return i*t*2/s.components*s.byteLength;case Ol:return i*t*3/s.components*s.byteLength;case Ie:return i*t*4/s.components*s.byteLength;case ja:return i*t*4/s.components*s.byteLength;case Hs:case Vs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:case ua:return Math.max(i,16)*Math.max(t,8)/4;case la:case ha:return Math.max(i,8)*Math.max(t,8)/2;case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case va:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qs:case Ra:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vl:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lu(i){switch(i){case cn:case Ul:return{byteLength:1,components:1};case es:case Nl:case Fi:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Qn:case Wa:case Tn:return{byteLength:4,components:1};case kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Va}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Va);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Iu(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Uu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nu=`#ifdef USE_ALPHAHASH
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
#endif`,ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ou=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zu=`#ifdef USE_AOMAP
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
#endif`,Gu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hu=`#ifdef USE_BATCHING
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
#endif`,Vu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yu=`#ifdef USE_IRIDESCENCE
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
#endif`,$u=`#ifdef USE_BUMPMAP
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
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,id=`#define PI 3.141592653589793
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
} // validated`,sd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rd=`vec3 transformedNormal = objectNormal;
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
#endif`,ad=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ud=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dd=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Md=`#ifdef USE_GRADIENTMAP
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
}`,yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ed=`uniform bool receiveShadow;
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
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,Ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dd=`PhysicalMaterial material;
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
#endif`,Ld=`struct PhysicalMaterial {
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
}`,Id=`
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
#endif`,Ud=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vd=`#if defined( USE_POINTS_UV )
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
#endif`,Wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`#ifdef USE_MORPHTARGETS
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
#endif`,Zd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ef=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nf=`#ifdef USE_NORMALMAP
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
#endif`,sf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,af=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,of=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,df=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ff=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xf=`float getShadowMask() {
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
}`,Sf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mf=`#ifdef USE_SKINNING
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
#endif`,yf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bf=`#ifdef USE_SKINNING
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
#endif`,Tf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ef=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Af=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cf=`#ifdef USE_TRANSMISSION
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
#endif`,Rf=`#ifdef USE_TRANSMISSION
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nf=`uniform sampler2D t2D;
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
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ff=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zf=`#include <common>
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
}`,Gf=`#if DEPTH_PACKING == 3200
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
}`,Hf=`#define DISTANCE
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
}`,Vf=`#define DISTANCE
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`uniform float scale;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,$f=`#include <common>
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
}`,jf=`uniform vec3 diffuse;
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
}`,Zf=`#define LAMBERT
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
}`,Kf=`#define LAMBERT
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
}`,Jf=`#define MATCAP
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
}`,Qf=`#define MATCAP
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
}`,tp=`#define NORMAL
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
}`,ep=`#define NORMAL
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
}`,np=`#define PHONG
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
}`,ip=`#define PHONG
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
}`,sp=`#define STANDARD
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
}`,rp=`#define STANDARD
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
}`,ap=`#define TOON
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
}`,op=`#define TOON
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
}`,lp=`uniform float size;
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
}`,cp=`uniform vec3 diffuse;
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
}`,hp=`#include <common>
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
}`,up=`uniform vec3 color;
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
}`,dp=`uniform float rotation;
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
}`,fp=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Uu,alphahash_pars_fragment:Nu,alphamap_fragment:ku,alphamap_pars_fragment:Fu,alphatest_fragment:Ou,alphatest_pars_fragment:Bu,aomap_fragment:zu,aomap_pars_fragment:Gu,batching_pars_vertex:Hu,batching_vertex:Vu,begin_vertex:Wu,beginnormal_vertex:Xu,bsdfs:qu,iridescence_fragment:Yu,bumpmap_pars_fragment:$u,clipping_planes_fragment:ju,clipping_planes_pars_fragment:Zu,clipping_planes_pars_vertex:Ku,clipping_planes_vertex:Ju,color_fragment:Qu,color_pars_fragment:td,color_pars_vertex:ed,color_vertex:nd,common:id,cube_uv_reflection_fragment:sd,defaultnormal_vertex:rd,displacementmap_pars_vertex:ad,displacementmap_vertex:od,emissivemap_fragment:ld,emissivemap_pars_fragment:cd,colorspace_fragment:hd,colorspace_pars_fragment:ud,envmap_fragment:dd,envmap_common_pars_fragment:fd,envmap_pars_fragment:pd,envmap_pars_vertex:md,envmap_physical_pars_fragment:wd,envmap_vertex:gd,fog_vertex:vd,fog_pars_vertex:_d,fog_fragment:xd,fog_pars_fragment:Sd,gradientmap_pars_fragment:Md,lightmap_pars_fragment:yd,lights_lambert_fragment:bd,lights_lambert_pars_fragment:Td,lights_pars_begin:Ed,lights_toon_fragment:Ad,lights_toon_pars_fragment:Cd,lights_phong_fragment:Rd,lights_phong_pars_fragment:Pd,lights_physical_fragment:Dd,lights_physical_pars_fragment:Ld,lights_fragment_begin:Id,lights_fragment_maps:Ud,lights_fragment_end:Nd,logdepthbuf_fragment:kd,logdepthbuf_pars_fragment:Fd,logdepthbuf_pars_vertex:Od,logdepthbuf_vertex:Bd,map_fragment:zd,map_pars_fragment:Gd,map_particle_fragment:Hd,map_particle_pars_fragment:Vd,metalnessmap_fragment:Wd,metalnessmap_pars_fragment:Xd,morphinstance_vertex:qd,morphcolor_vertex:Yd,morphnormal_vertex:$d,morphtarget_pars_vertex:jd,morphtarget_vertex:Zd,normal_fragment_begin:Kd,normal_fragment_maps:Jd,normal_pars_fragment:Qd,normal_pars_vertex:tf,normal_vertex:ef,normalmap_pars_fragment:nf,clearcoat_normal_fragment_begin:sf,clearcoat_normal_fragment_maps:rf,clearcoat_pars_fragment:af,iridescence_pars_fragment:of,opaque_fragment:lf,packing:cf,premultiplied_alpha_fragment:hf,project_vertex:uf,dithering_fragment:df,dithering_pars_fragment:ff,roughnessmap_fragment:pf,roughnessmap_pars_fragment:mf,shadowmap_pars_fragment:gf,shadowmap_pars_vertex:vf,shadowmap_vertex:_f,shadowmask_pars_fragment:xf,skinbase_vertex:Sf,skinning_pars_vertex:Mf,skinning_vertex:yf,skinnormal_vertex:bf,specularmap_fragment:Tf,specularmap_pars_fragment:Ef,tonemapping_fragment:wf,tonemapping_pars_fragment:Af,transmission_fragment:Cf,transmission_pars_fragment:Rf,uv_pars_fragment:Pf,uv_pars_vertex:Df,uv_vertex:Lf,worldpos_vertex:If,background_vert:Uf,background_frag:Nf,backgroundCube_vert:kf,backgroundCube_frag:Ff,cube_vert:Of,cube_frag:Bf,depth_vert:zf,depth_frag:Gf,distanceRGBA_vert:Hf,distanceRGBA_frag:Vf,equirect_vert:Wf,equirect_frag:Xf,linedashed_vert:qf,linedashed_frag:Yf,meshbasic_vert:$f,meshbasic_frag:jf,meshlambert_vert:Zf,meshlambert_frag:Kf,meshmatcap_vert:Jf,meshmatcap_frag:Qf,meshnormal_vert:tp,meshnormal_frag:ep,meshphong_vert:np,meshphong_frag:ip,meshphysical_vert:sp,meshphysical_frag:rp,meshtoon_vert:ap,meshtoon_frag:op,points_vert:lp,points_frag:cp,shadow_vert:hp,shadow_frag:up,sprite_vert:dp,sprite_frag:fp},dt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},hn={basic:{uniforms:ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:ke([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:ke([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:ke([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:ke([dt.points,dt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:ke([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:ke([dt.common,dt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:ke([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:ke([dt.sprite,dt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:ke([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:ke([dt.lights,dt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};hn.physical={uniforms:ke([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Ls={r:0,b:0,g:0},qn=new dn,pp=new le;function mp(i,t,e,n,s,r,a){const o=new Dt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function v(S){let _=!1;const A=g(S);A===null?p(o,l):A&&A.isColor&&(p(A,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===ir)?(h===void 0&&(h=new Q(new Ht(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:ki(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qn.copy(_.backgroundRotation),qn.x*=-1,qn.y*=-1,qn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pp.makeRotationFromEuler(qn)),h.material.toneMapped=ne.getTransfer(A.colorSpace)!==ae,(u!==A||d!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Q(new Ae(2,2),new De({name:"BackgroundMaterial",uniforms:ki(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ne.getTransfer(A.colorSpace)!==ae,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,_){S.getRGB(Ls,Jl(i)),n.buffers.color.setClear(Ls.r,Ls.g,Ls.b,_,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:v,addToRenderList:m,dispose:x}}function gp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(M,L,G,k,B){let O=!1;const z=u(k,G,L);r!==z&&(r=z,c(r.object)),O=f(M,k,G,B),O&&g(M,k,G,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,_(M,L,G,k),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,G){const k=G.wireframe===!0;let B=n[M.id];B===void 0&&(B={},n[M.id]=B);let O=B[L.id];O===void 0&&(O={},B[L.id]=O);let z=O[k];return z===void 0&&(z=d(l()),O[k]=z),z}function d(M){const L=[],G=[],k=[];for(let B=0;B<e;B++)L[B]=0,G[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,L,G,k){const B=r.attributes,O=L.attributes;let z=0;const q=G.getAttributes();for(const U in q)if(q[U].location>=0){const at=B[U];let ut=O[U];if(ut===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),at===void 0||at.attribute!==ut||ut&&at.data!==ut.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function g(M,L,G,k){const B={},O=L.attributes;let z=0;const q=G.getAttributes();for(const U in q)if(q[U].location>=0){let at=O[U];at===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(at=M.instanceColor));const ut={};ut.attribute=at,at&&at.data&&(ut.data=at.data),B[U]=ut,z++}r.attributes=B,r.attributesNum=z,r.index=k}function v(){const M=r.newAttributes;for(let L=0,G=M.length;L<G;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const G=r.newAttributes,k=r.enabledAttributes,B=r.attributeDivisors;G[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),B[M]!==L&&(i.vertexAttribDivisor(M,L),B[M]=L)}function x(){const M=r.newAttributes,L=r.enabledAttributes;for(let G=0,k=L.length;G<k;G++)L[G]!==M[G]&&(i.disableVertexAttribArray(G),L[G]=0)}function S(M,L,G,k,B,O,z){z===!0?i.vertexAttribIPointer(M,L,G,B,O):i.vertexAttribPointer(M,L,G,k,B,O)}function _(M,L,G,k){v();const B=k.attributes,O=G.getAttributes(),z=L.defaultAttributeValues;for(const q in O){const U=O[q];if(U.location>=0){let J=B[q];if(J===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){const at=J.normalized,ut=J.itemSize,wt=t.get(J);if(wt===void 0)continue;const zt=wt.buffer,V=wt.type,j=wt.bytesPerElement,ht=V===i.INT||V===i.UNSIGNED_INT||J.gpuType===Wa;if(J.isInterleavedBufferAttribute){const it=J.data,Et=it.stride,Lt=J.offset;if(it.isInstancedInterleavedBuffer){for(let Rt=0;Rt<U.locationSize;Rt++)p(U.location+Rt,it.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Rt=0;Rt<U.locationSize;Rt++)m(U.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let Rt=0;Rt<U.locationSize;Rt++)S(U.location+Rt,ut/U.locationSize,V,at,Et*j,(Lt+ut/U.locationSize*Rt)*j,ht)}else{if(J.isInstancedBufferAttribute){for(let it=0;it<U.locationSize;it++)p(U.location+it,J.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let it=0;it<U.locationSize;it++)m(U.location+it);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let it=0;it<U.locationSize;it++)S(U.location+it,ut/U.locationSize,V,at,ut*j,ut/U.locationSize*it*j,ht)}}else if(z!==void 0){const at=z[q];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(U.location,at);break;case 3:i.vertexAttrib3fv(U.location,at);break;case 4:i.vertexAttrib4fv(U.location,at);break;default:i.vertexAttrib1fv(U.location,at)}}}}x()}function A(){C();for(const M in n){const L=n[M];for(const G in L){const k=L[G];for(const B in k)h(k[B].object),delete k[B];delete L[G]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const G in L){const k=L[G];for(const B in k)h(k[B].object),delete k[B];delete L[G]}delete n[M.id]}function w(M){for(const L in n){const G=n[L];if(G[M.id]===void 0)continue;const k=G[M.id];for(const B in k)h(k[B].object),delete k[B];delete G[M.id]}}function C(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function vp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function _p(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Ie&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const C=w===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==cn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Tn&&!C)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:A,maxSamples:T}}function xp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Nn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,S=x*4;let _=p.clippingState||null;l.value=_,_=h(g,d,S,f);for(let A=0;A!==S;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=f;S!==v;++S,_+=4)a.copy(u[S]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Sp(i){let t=new WeakMap;function e(a,o){return o===ra?a.mapping=Di:o===aa&&(a.mapping=Li),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ra||o===aa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new zh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ti=4,Zo=[.125,.215,.35,.446,.526,.582],Kn=20,Fr=new nr,Ko=new Dt;let Or=null,Br=0,zr=0,Gr=!1;const jn=(1+Math.sqrt(5))/2,gi=1/jn,Jo=[new D(-jn,gi,0),new D(jn,gi,0),new D(-gi,0,jn),new D(gi,0,jn),new D(0,jn,-gi),new D(0,jn,gi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Qo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Or=this._renderer.getRenderTarget(),Br=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),Gr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=el(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Or,Br,zr),this._renderer.xr.enabled=Gr,t.scissorTest=!1,Is(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Di||t.mapping===Li?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Or=this._renderer.getRenderTarget(),Br=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),Gr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Le,minFilter:Le,generateMipmaps:!1,type:Fi,format:Ie,colorSpace:Ni,depthBuffer:!1},s=tl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mp(r)),this._blurMaterial=yp(r,t,e)}return s}_compileMaterial(t){const e=new Q(this._lodPlanes[0],t);this._renderer.compile(e,Fr)}_sceneToCubeUV(t,e,n,s){const o=new Je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ko),h.toneMapping=On,h.autoClear=!1;const f=new Ki({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new Q(new Ht,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Ko),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const S=this._cubeSize;Is(s,x*S,p>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Di||t.mapping===Li;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=el());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Q(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Is(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Fr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Jo[(s-r-1)%Jo.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Q(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Kn-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Kn;m>Kn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kn}`);const p=[];let x=0;for(let w=0;w<Kn;++w){const C=w/v,y=Math.exp(-C*C/2);p.push(y),w===0?x+=y:w<m&&(x+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const _=this._sizeLods[s],A=3*_*(s>S-Ti?s-S+Ti:0),T=4*(this._cubeSize-_);Is(e,A,T,3*_,2*_),l.setRenderTarget(e),l.render(u,Fr)}}function Mp(i){const t=[],e=[],n=[];let s=i;const r=i-Ti+1+Zo.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ti?l=Zo[a-i+Ti-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),S=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){const w=T%3*2/3-1,C=T>2?0:-1,y=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];x.set(y,v*g*T),S.set(d,m*g*T);const M=[T,T,T,T,T,T];_.set(M,p*g*T)}const A=new Fe;A.setAttribute("position",new ln(x,v)),A.setAttribute("uv",new ln(S,m)),A.setAttribute("faceIndex",new ln(_,p)),t.push(A),s>Ti&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tl(i,t,e){const n=new Qe(i,t,e);return n.texture.mapping=ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Is(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function yp(i,t,e){const n=new Float32Array(Kn),s=new D(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:no(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function el(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:no(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function nl(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:no(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function no(){return`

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
	`}function bp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ra||l===aa,h=l===Di||l===Li;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Qo(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Qo(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Tp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&xi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ep(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let S=0,_=x.length;S<_;S+=3){const A=x[S+0],T=x[S+1],w=x[S+2];d.push(A,T,T,w,w,A)}}else if(g!==void 0){const x=g.array;v=g.version;for(let S=0,_=x.length/3-1;S<_;S+=3){const A=S+0,T=S+1,w=S+2;d.push(A,T,T,w,w,A)}}else return;const m=new(ql(d)?Kl:Zl)(d,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function wp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ap(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cp(i,t,e){const n=new WeakMap,s=new me;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let A=o.attributes.position.count*_,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const w=new Float32Array(A*T*4*u),C=new $l(w,A,T,u);C.type=Tn,C.needsUpdate=!0;const y=_*4;for(let L=0;L<u;L++){const G=p[L],k=x[L],B=S[L],O=A*T*4*L;for(let z=0;z<G.count;z++){const q=z*y;g===!0&&(s.fromBufferAttribute(G,z),w[O+q+0]=s.x,w[O+q+1]=s.y,w[O+q+2]=s.z,w[O+q+3]=0),v===!0&&(s.fromBufferAttribute(k,z),w[O+q+4]=s.x,w[O+q+5]=s.y,w[O+q+6]=s.z,w[O+q+7]=0),m===!0&&(s.fromBufferAttribute(B,z),w[O+q+8]=s.x,w[O+q+9]=s.y,w[O+q+10]=s.z,w[O+q+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new et(A,T)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Rp(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const fc=new Ue,il=new nc(1,1),pc=new $l,mc=new Th,gc=new tc,sl=[],rl=[],al=new Float32Array(16),ol=new Float32Array(9),ll=new Float32Array(4);function zi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=sl[s];if(r===void 0&&(r=new Float32Array(s),sl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function or(i,t){let e=rl[t];e===void 0&&(e=new Int32Array(t),rl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Pp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function Lp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function Ip(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function Up(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;ll.set(n),i.uniformMatrix2fv(this.addr,!1,ll),ye(e,n)}}function Np(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;ol.set(n),i.uniformMatrix3fv(this.addr,!1,ol),ye(e,n)}}function kp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;al.set(n),i.uniformMatrix4fv(this.addr,!1,al),ye(e,n)}}function Fp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function Bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function Gp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function Vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function Wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function Xp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(il.compareFunction=Xl,r=il):r=fc,e.setTexture2D(t||r,s)}function qp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mc,s)}function Yp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gc,s)}function $p(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pc,s)}function jp(i){switch(i){case 5126:return Pp;case 35664:return Dp;case 35665:return Lp;case 35666:return Ip;case 35674:return Up;case 35675:return Np;case 35676:return kp;case 5124:case 35670:return Fp;case 35667:case 35671:return Op;case 35668:case 35672:return Bp;case 35669:case 35673:return zp;case 5125:return Gp;case 36294:return Hp;case 36295:return Vp;case 36296:return Wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Xp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return Yp;case 36289:case 36303:case 36311:case 36292:return $p}}function Zp(i,t){i.uniform1fv(this.addr,t)}function Kp(i,t){const e=zi(t,this.size,2);i.uniform2fv(this.addr,e)}function Jp(i,t){const e=zi(t,this.size,3);i.uniform3fv(this.addr,e)}function Qp(i,t){const e=zi(t,this.size,4);i.uniform4fv(this.addr,e)}function tm(i,t){const e=zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function em(i,t){const e=zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function nm(i,t){const e=zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function im(i,t){i.uniform1iv(this.addr,t)}function sm(i,t){i.uniform2iv(this.addr,t)}function rm(i,t){i.uniform3iv(this.addr,t)}function am(i,t){i.uniform4iv(this.addr,t)}function om(i,t){i.uniform1uiv(this.addr,t)}function lm(i,t){i.uniform2uiv(this.addr,t)}function cm(i,t){i.uniform3uiv(this.addr,t)}function hm(i,t){i.uniform4uiv(this.addr,t)}function um(i,t,e){const n=this.cache,s=t.length,r=or(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||fc,r[a])}function dm(i,t,e){const n=this.cache,s=t.length,r=or(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mc,r[a])}function fm(i,t,e){const n=this.cache,s=t.length,r=or(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||gc,r[a])}function pm(i,t,e){const n=this.cache,s=t.length,r=or(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pc,r[a])}function mm(i){switch(i){case 5126:return Zp;case 35664:return Kp;case 35665:return Jp;case 35666:return Qp;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return am;case 5125:return om;case 36294:return lm;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}class gm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jp(e.type)}}class vm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mm(e.type)}}class _m{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Hr=/(\w+)(\])?(\[|\.)?/g;function cl(i,t){i.seq.push(t),i.map[t.id]=t}function xm(i,t,e){const n=i.name,s=n.length;for(Hr.lastIndex=0;;){const r=Hr.exec(n),a=Hr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cl(e,c===void 0?new gm(o,i,t):new vm(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new _m(o),cl(e,u)),e=u}}}class $s{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);xm(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function hl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Sm=37297;let Mm=0;function ym(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ul=new Xt;function bm(i){ne._getMatrix(ul,ne.workingColorSpace,i);const t=`mat3( ${ul.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Ks:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ym(i.getShaderSource(t),a)}else return s}function Tm(i,t){const e=bm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Em(i,t){let e;switch(t){case Zc:e="Linear";break;case Kc:e="Reinhard";break;case Jc:e="Cineon";break;case Ll:e="ACESFilmic";break;case th:e="AgX";break;case eh:e="Neutral";break;case Qc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Us=new D;function wm(){ne.getLuminanceCoefficients(Us);const i=Us.x.toFixed(4),t=Us.y.toFixed(4),e=Us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Am(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}function Cm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zi(i){return i!==""}function fl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ga(i){return i.replace(Pm,Lm)}const Dm=new Map;function Lm(i,t){let e=$t[t];if(e===void 0){const n=Dm.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ga(e)}const Im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ml(i){return i.replace(Im,Um)}function Um(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gl(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Nm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mn&&(t="SHADOWMAP_TYPE_VSM"),t}function km(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Di:case Li:t="ENVMAP_TYPE_CUBE";break;case ir:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Li:t="ENVMAP_MODE_REFRACTION";break}return t}function Om(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dl:t="ENVMAP_BLENDING_MULTIPLY";break;case $c:t="ENVMAP_BLENDING_MIX";break;case jc:t="ENVMAP_BLENDING_ADD";break}return t}function Bm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function zm(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Nm(e),c=km(e),h=Fm(e),u=Om(e),d=Bm(e),f=Am(e),g=Cm(r),v=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zi).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zi).join(`
`),p.length>0&&(p+=`
`)):(m=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),p=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?$t.tonemapping_pars_fragment:"",e.toneMapping!==On?Em("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Tm("linearToOutputTexel",e.outputColorSpace),wm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),a=Ga(a),a=fl(a,e),a=pl(a,e),o=Ga(o),o=fl(o,e),o=pl(o,e),a=ml(a),o=ml(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=x+m+a,_=x+p+o,A=hl(s,s.VERTEX_SHADER,S),T=hl(s,s.FRAGMENT_SHADER,_);s.attachShader(v,A),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(L){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(A).trim(),B=s.getShaderInfoLog(T).trim();let O=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,T);else{const q=dl(s,A,"vertex"),U=dl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+q+`
`+U)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||B==="")&&(z=!1);z&&(L.diagnostics={runnable:O,programLog:G,vertexShader:{log:k,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(A),s.deleteShader(T),C=new $s(s,v),y=Rm(s,v)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Sm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=T,this}let Gm=0;class Hm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Vm(t),e.set(t,n)),n}}class Vm{constructor(t){this.id=Gm++,this.code=t,this.usedTimes=0}}function Wm(i,t,e,n,s,r,a){const o=new Za,l=new Hm,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,L,G,k){const B=G.fog,O=k.geometry,z=y.isMeshStandardMaterial?G.environment:null,q=(y.isMeshStandardMaterial?e:t).get(y.envMap||z),U=q&&q.mapping===ir?q.image.height:null,J=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const at=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ut=at!==void 0?at.length:0;let wt=0;O.morphAttributes.position!==void 0&&(wt=1),O.morphAttributes.normal!==void 0&&(wt=2),O.morphAttributes.color!==void 0&&(wt=3);let zt,V,j,ht;if(J){const re=hn[J];zt=re.vertexShader,V=re.fragmentShader}else zt=y.vertexShader,V=y.fragmentShader,l.update(y),j=l.getVertexShaderID(y),ht=l.getFragmentShaderID(y);const it=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Lt=k.isInstancedMesh===!0,Rt=k.isBatchedMesh===!0,Ct=!!y.map,Y=!!y.matcap,rt=!!q,P=!!y.aoMap,At=!!y.lightMap,st=!!y.bumpMap,St=!!y.normalMap,ct=!!y.displacementMap,Ft=!!y.emissiveMap,gt=!!y.metalnessMap,R=!!y.roughnessMap,b=y.anisotropy>0,H=y.clearcoat>0,Z=y.dispersion>0,nt=y.iridescence>0,K=y.sheen>0,Pt=y.transmission>0,ft=b&&!!y.anisotropyMap,xt=H&&!!y.clearcoatMap,jt=H&&!!y.clearcoatNormalMap,lt=H&&!!y.clearcoatRoughnessMap,yt=nt&&!!y.iridescenceMap,kt=nt&&!!y.iridescenceThicknessMap,Ot=K&&!!y.sheenColorMap,bt=K&&!!y.sheenRoughnessMap,Jt=!!y.specularMap,Yt=!!y.specularColorMap,ce=!!y.specularIntensityMap,I=Pt&&!!y.transmissionMap,pt=Pt&&!!y.thicknessMap,$=!!y.gradientMap,tt=!!y.alphaMap,_t=y.alphaTest>0,vt=!!y.alphaHash,Vt=!!y.extensions;let fe=On;y.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(fe=i.toneMapping);const Ce={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:zt,fragmentShader:V,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:ht,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Rt,batchingColor:Rt&&k._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&k.instanceColor!==null,instancingMorph:Lt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ni,alphaToCoverage:!!y.alphaToCoverage,map:Ct,matcap:Y,envMap:rt,envMapMode:rt&&q.mapping,envMapCubeUVHeight:U,aoMap:P,lightMap:At,bumpMap:st,normalMap:St,displacementMap:d&&ct,emissiveMap:Ft,normalMapObjectSpace:St&&y.normalMapType===rh,normalMapTangentSpace:St&&y.normalMapType===Wl,metalnessMap:gt,roughnessMap:R,anisotropy:b,anisotropyMap:ft,clearcoat:H,clearcoatMap:xt,clearcoatNormalMap:jt,clearcoatRoughnessMap:lt,dispersion:Z,iridescence:nt,iridescenceMap:yt,iridescenceThicknessMap:kt,sheen:K,sheenColorMap:Ot,sheenRoughnessMap:bt,specularMap:Jt,specularColorMap:Yt,specularIntensityMap:ce,transmission:Pt,transmissionMap:I,thicknessMap:pt,gradientMap:$,opaque:y.transparent===!1&&y.blending===wi&&y.alphaToCoverage===!1,alphaMap:tt,alphaTest:_t,alphaHash:vt,combine:y.combine,mapUv:Ct&&v(y.map.channel),aoMapUv:P&&v(y.aoMap.channel),lightMapUv:At&&v(y.lightMap.channel),bumpMapUv:st&&v(y.bumpMap.channel),normalMapUv:St&&v(y.normalMap.channel),displacementMapUv:ct&&v(y.displacementMap.channel),emissiveMapUv:Ft&&v(y.emissiveMap.channel),metalnessMapUv:gt&&v(y.metalnessMap.channel),roughnessMapUv:R&&v(y.roughnessMap.channel),anisotropyMapUv:ft&&v(y.anisotropyMap.channel),clearcoatMapUv:xt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:jt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(y.sheenRoughnessMap.channel),specularMapUv:Jt&&v(y.specularMap.channel),specularColorMapUv:Yt&&v(y.specularColorMap.channel),specularIntensityMapUv:ce&&v(y.specularIntensityMap.channel),transmissionMapUv:I&&v(y.transmissionMap.channel),thicknessMapUv:pt&&v(y.thicknessMap.channel),alphaMapUv:tt&&v(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(St||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!O.attributes.uv&&(Ct||tt),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:k.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ct&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===ae,decodeVideoTextureEmissive:Ft&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===ae,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===un,flipSided:y.side===He,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Vt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&y.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function p(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)M.push(L),M.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(x(M,y),S(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function x(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function S(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){const M=g[y.type];let L;if(M){const G=hn[M];L=kh.clone(G.uniforms)}else L=y.uniforms;return L}function A(y,M){let L;for(let G=0,k=h.length;G<k;G++){const B=h[G];if(B.cacheKey===M){L=B,++L.usedTimes;break}}return L===void 0&&(L=new zm(i,M,y,r),h.push(L)),L}function T(y){if(--y.usedTimes===0){const M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function w(y){l.remove(y)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:C}}function Xm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function vl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _l(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||qm),n.length>1&&n.sort(d||vl),s.length>1&&s.sort(d||vl)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Ym(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new _l,i.set(n,[a])):s>=r.length?(a=new _l,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $m(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Dt};break;case"SpotLight":e={position:new D,direction:new D,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function jm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Zm=0;function Km(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jm(i){const t=new $m,e=jm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new le,a=new le;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,S=0,_=0,A=0,T=0,w=0;c.sort(Km);for(let y=0,M=c.length;y<M;y++){const L=c[y],G=L.color,k=L.intensity,B=L.distance,O=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=G.r*k,u+=G.g*k,d+=G.b*k;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],k);w++}else if(L.isDirectionalLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const q=L.shadow,U=e.get(L);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=L.shadow.matrix,x++}n.directional[f]=z,f++}else if(L.isSpotLight){const z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(G).multiplyScalar(k),z.distance=B,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[v]=z;const q=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,q.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=q.matrix,L.castShadow){const U=e.get(L);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=O,_++}v++}else if(L.isRectAreaLight){const z=t.get(L);z.color.copy(G).multiplyScalar(k),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=z,m++}else if(L.isPointLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){const q=L.shadow,U=e.get(L);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,U.shadowCameraNear=q.camera.near,U.shadowCameraFar=q.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=z,g++}else if(L.isHemisphereLight){const z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(k),z.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==S||C.numSpotShadows!==_||C.numSpotMaps!==A||C.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=S,C.numSpotShadows=_,C.numSpotMaps=A,C.numLightProbes=w,n.version=Zm++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const S=c[p];if(S.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(S.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function xl(i){const t=new Jm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Qm(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new xl(i),t.set(s,[o])):r>=a.length?(o=new xl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const t0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e0=`uniform sampler2D shadow_pass;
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
}`;function n0(i,t,e){let n=new Ka;const s=new et,r=new et,a=new me,o=new bu({depthPacking:sh}),l=new Tu,c={},h=e.maxTextureSize,u={[Bn]:He,[He]:Bn,[un]:un},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:t0,fragmentShader:e0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Q(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rl;let p=this.type;this.render=function(T,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const y=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Fn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const k=p!==Mn&&this.type===Mn,B=p===Mn&&this.type!==Mn;for(let O=0,z=T.length;O<z;O++){const q=T[O],U=q.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const J=U.getFrameExtents();if(s.multiply(J),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,U.mapSize.y=r.y)),U.map===null||k===!0||B===!0){const ut=this.type!==Mn?{minFilter:qe,magFilter:qe}:{};U.map!==null&&U.map.dispose(),U.map=new Qe(s.x,s.y,ut),U.map.texture.name=q.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const at=U.getViewportCount();for(let ut=0;ut<at;ut++){const wt=U.getViewport(ut);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),G.viewport(a),U.updateMatrices(q,ut),n=U.getFrustum(),_(w,C,U.camera,q,this.type)}U.isPointLightShadow!==!0&&this.type===Mn&&x(U,C),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,L)};function x(T,w){const C=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Qe(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,C,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,C,f,v,null)}function S(T,w,C,y){let M=null;const L=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=C.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const G=M.uuid,k=w.uuid;let B=c[G];B===void 0&&(B={},c[G]=B);let O=B[k];O===void 0&&(O=M.clone(),B[k]=O,w.addEventListener("dispose",A)),M=O}if(M.visible=w.visible,M.wireframe=w.wireframe,y===Mn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const G=i.properties.get(M);G.light=C}return M}function _(T,w,C,y,M){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Mn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const k=t.update(T),B=T.material;if(Array.isArray(B)){const O=k.groups;for(let z=0,q=O.length;z<q;z++){const U=O[z],J=B[U.materialIndex];if(J&&J.visible){const at=S(T,J,y,M);T.onBeforeShadow(i,T,w,C,k,at,U),i.renderBufferDirect(C,null,k,at,T,U),T.onAfterShadow(i,T,w,C,k,at,U)}}}else if(B.visible){const O=S(T,B,y,M);T.onBeforeShadow(i,T,w,C,k,O,null),i.renderBufferDirect(C,null,k,O,T,null),T.onAfterShadow(i,T,w,C,k,O,null)}}const G=T.children;for(let k=0,B=G.length;k<B;k++)_(G[k],w,C,y,M)}function A(T){T.target.removeEventListener("dispose",A);for(const C in c){const y=c[C],M=T.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const i0={[Jr]:Qr,[ta]:ia,[ea]:sa,[Pi]:na,[Qr]:Jr,[ia]:ta,[sa]:ea,[na]:Pi};function s0(i,t){function e(){let I=!1;const pt=new me;let $=null;const tt=new me(0,0,0,0);return{setMask:function(_t){$!==_t&&!I&&(i.colorMask(_t,_t,_t,_t),$=_t)},setLocked:function(_t){I=_t},setClear:function(_t,vt,Vt,fe,Ce){Ce===!0&&(_t*=fe,vt*=fe,Vt*=fe),pt.set(_t,vt,Vt,fe),tt.equals(pt)===!1&&(i.clearColor(_t,vt,Vt,fe),tt.copy(pt))},reset:function(){I=!1,$=null,tt.set(-1,0,0,0)}}}function n(){let I=!1,pt=!1,$=null,tt=null,_t=null;return{setReversed:function(vt){if(pt!==vt){const Vt=t.get("EXT_clip_control");pt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const fe=_t;_t=null,this.setClear(fe)}pt=vt},getReversed:function(){return pt},setTest:function(vt){vt?it(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(vt){$!==vt&&!I&&(i.depthMask(vt),$=vt)},setFunc:function(vt){if(pt&&(vt=i0[vt]),tt!==vt){switch(vt){case Jr:i.depthFunc(i.NEVER);break;case Qr:i.depthFunc(i.ALWAYS);break;case ta:i.depthFunc(i.LESS);break;case Pi:i.depthFunc(i.LEQUAL);break;case ea:i.depthFunc(i.EQUAL);break;case na:i.depthFunc(i.GEQUAL);break;case ia:i.depthFunc(i.GREATER);break;case sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=vt}},setLocked:function(vt){I=vt},setClear:function(vt){_t!==vt&&(pt&&(vt=1-vt),i.clearDepth(vt),_t=vt)},reset:function(){I=!1,$=null,tt=null,_t=null,pt=!1}}}function s(){let I=!1,pt=null,$=null,tt=null,_t=null,vt=null,Vt=null,fe=null,Ce=null;return{setTest:function(re){I||(re?it(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(re){pt!==re&&!I&&(i.stencilMask(re),pt=re)},setFunc:function(re,tn,pn){($!==re||tt!==tn||_t!==pn)&&(i.stencilFunc(re,tn,pn),$=re,tt=tn,_t=pn)},setOp:function(re,tn,pn){(vt!==re||Vt!==tn||fe!==pn)&&(i.stencilOp(re,tn,pn),vt=re,Vt=tn,fe=pn)},setLocked:function(re){I=re},setClear:function(re){Ce!==re&&(i.clearStencil(re),Ce=re)},reset:function(){I=!1,pt=null,$=null,tt=null,_t=null,vt=null,Vt=null,fe=null,Ce=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,S=null,_=null,A=null,T=null,w=new Dt(0,0,0),C=0,y=!1,M=null,L=null,G=null,k=null,B=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,q=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=q>=1):U.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=q>=2);let J=null,at={};const ut=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),zt=new me().fromArray(ut),V=new me().fromArray(wt);function j(I,pt,$,tt){const _t=new Uint8Array(4),vt=i.createTexture();i.bindTexture(I,vt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<$;Vt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(pt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return vt}const ht={};ht[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(Pi),st(!1),St(uo),it(i.CULL_FACE),P(Fn);function it(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Et(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Lt(I,pt){return u[I]!==pt?(i.bindFramebuffer(I,pt),u[I]=pt,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pt),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function Rt(I,pt){let $=f,tt=!1;if(I){$=d.get(pt),$===void 0&&($=[],d.set(pt,$));const _t=I.textures;if($.length!==_t.length||$[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Vt=_t.length;vt<Vt;vt++)$[vt]=i.COLOR_ATTACHMENT0+vt;$.length=_t.length,tt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,tt=!0);tt&&i.drawBuffers($)}function Ct(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const Y={[Zn]:i.FUNC_ADD,[Dc]:i.FUNC_SUBTRACT,[Lc]:i.FUNC_REVERSE_SUBTRACT};Y[Ic]=i.MIN,Y[Uc]=i.MAX;const rt={[Nc]:i.ZERO,[kc]:i.ONE,[Fc]:i.SRC_COLOR,[Zr]:i.SRC_ALPHA,[Vc]:i.SRC_ALPHA_SATURATE,[Gc]:i.DST_COLOR,[Bc]:i.DST_ALPHA,[Oc]:i.ONE_MINUS_SRC_COLOR,[Kr]:i.ONE_MINUS_SRC_ALPHA,[Hc]:i.ONE_MINUS_DST_COLOR,[zc]:i.ONE_MINUS_DST_ALPHA,[Wc]:i.CONSTANT_COLOR,[Xc]:i.ONE_MINUS_CONSTANT_COLOR,[qc]:i.CONSTANT_ALPHA,[Yc]:i.ONE_MINUS_CONSTANT_ALPHA};function P(I,pt,$,tt,_t,vt,Vt,fe,Ce,re){if(I===Fn){v===!0&&(Et(i.BLEND),v=!1);return}if(v===!1&&(it(i.BLEND),v=!0),I!==Pc){if(I!==m||re!==y){if((p!==Zn||_!==Zn)&&(i.blendEquation(i.FUNC_ADD),p=Zn,_=Zn),re)switch(I){case wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFunc(i.ONE,i.ONE);break;case fo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case po:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case po:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,S=null,A=null,T=null,w.set(0,0,0),C=0,m=I,y=re}return}_t=_t||pt,vt=vt||$,Vt=Vt||tt,(pt!==p||_t!==_)&&(i.blendEquationSeparate(Y[pt],Y[_t]),p=pt,_=_t),($!==x||tt!==S||vt!==A||Vt!==T)&&(i.blendFuncSeparate(rt[$],rt[tt],rt[vt],rt[Vt]),x=$,S=tt,A=vt,T=Vt),(fe.equals(w)===!1||Ce!==C)&&(i.blendColor(fe.r,fe.g,fe.b,Ce),w.copy(fe),C=Ce),m=I,y=!1}function At(I,pt){I.side===un?Et(i.CULL_FACE):it(i.CULL_FACE);let $=I.side===He;pt&&($=!$),st($),I.blending===wi&&I.transparent===!1?P(Fn):P(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const tt=I.stencilWrite;o.setTest(tt),tt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ft(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(I){M!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),M=I)}function St(I){I!==Cc?(it(i.CULL_FACE),I!==L&&(I===uo?i.cullFace(i.BACK):I===Rc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),L=I}function ct(I){I!==G&&(z&&i.lineWidth(I),G=I)}function Ft(I,pt,$){I?(it(i.POLYGON_OFFSET_FILL),(k!==pt||B!==$)&&(i.polygonOffset(pt,$),k=pt,B=$)):Et(i.POLYGON_OFFSET_FILL)}function gt(I){I?it(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function R(I){I===void 0&&(I=i.TEXTURE0+O-1),J!==I&&(i.activeTexture(I),J=I)}function b(I,pt,$){$===void 0&&(J===null?$=i.TEXTURE0+O-1:$=J);let tt=at[$];tt===void 0&&(tt={type:void 0,texture:void 0},at[$]=tt),(tt.type!==I||tt.texture!==pt)&&(J!==$&&(i.activeTexture($),J=$),i.bindTexture(I,pt||ht[I]),tt.type=I,tt.texture=pt)}function H(){const I=at[J];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ot(I){zt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),zt.copy(I))}function bt(I){V.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),V.copy(I))}function Jt(I,pt){let $=c.get(pt);$===void 0&&($=new WeakMap,c.set(pt,$));let tt=$.get(I);tt===void 0&&(tt=i.getUniformBlockIndex(pt,I.name),$.set(I,tt))}function Yt(I,pt){const tt=c.get(pt).get(I);l.get(pt)!==tt&&(i.uniformBlockBinding(pt,tt,I.__bindingPointIndex),l.set(pt,tt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,at={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,S=null,_=null,A=null,T=null,w=new Dt(0,0,0),C=0,y=!1,M=null,L=null,G=null,k=null,B=null,zt.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:Et,bindFramebuffer:Lt,drawBuffers:Rt,useProgram:Ct,setBlending:P,setMaterial:At,setFlipSided:st,setCullFace:St,setLineWidth:ct,setPolygonOffset:Ft,setScissorTest:gt,activeTexture:R,bindTexture:b,unbindTexture:H,compressedTexImage2D:Z,compressedTexImage3D:nt,texImage2D:yt,texImage3D:kt,updateUBOMapping:Jt,uniformBlockBinding:Yt,texStorage2D:jt,texStorage3D:lt,texSubImage2D:K,texSubImage3D:Pt,compressedTexSubImage2D:ft,compressedTexSubImage3D:xt,scissor:Ot,viewport:bt,reset:ce}}function r0(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):Qs("canvas")}function v(R,b,H){let Z=1;const nt=gt(R);if((nt.width>H||nt.height>H)&&(Z=H/Math.max(nt.width,nt.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor(Z*nt.width),Pt=Math.floor(Z*nt.height);u===void 0&&(u=g(K,Pt));const ft=b?g(K,Pt):u;return ft.width=K,ft.height=Pt,ft.getContext("2d").drawImage(R,0,0,K,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+K+"x"+Pt+")."),ft}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,b,H,Z,nt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=b;if(b===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),b===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){const Pt=nt?Ks:ne.getTransfer(Z);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=Pt===ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(R,b){let H;return R?b===null||b===Qn||b===Ii?H=i.DEPTH24_STENCIL8:b===Tn?H=i.DEPTH32F_STENCIL8:b===es&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Qn||b===Ii?H=i.DEPTH_COMPONENT24:b===Tn?H=i.DEPTH_COMPONENT32F:b===es&&(H=i.DEPTH_COMPONENT16),H}function A(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==qe&&R.minFilter!==Le?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function T(R){const b=R.target;b.removeEventListener("dispose",T),C(b),b.isVideoTexture&&h.delete(b)}function w(R){const b=R.target;b.removeEventListener("dispose",w),M(b)}function C(R){const b=n.get(R);if(b.__webglInit===void 0)return;const H=R.source,Z=d.get(H);if(Z){const nt=Z[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(R),Object.keys(Z).length===0&&d.delete(H)}n.remove(R)}function y(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const H=R.source,Z=d.get(H);delete Z[b.__cacheKey],a.memory.textures--}function M(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let nt=0;nt<b.__webglFramebuffer[Z].length;nt++)i.deleteFramebuffer(b.__webglFramebuffer[Z][nt]);else i.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)i.deleteFramebuffer(b.__webglFramebuffer[Z]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=R.textures;for(let Z=0,nt=H.length;Z<nt;Z++){const K=n.get(H[Z]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(H[Z])}n.remove(R)}let L=0;function G(){L=0}function k(){const R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function B(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function O(R,b){const H=n.get(R);if(R.isVideoTexture&&ct(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(H,R,b);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function z(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){V(H,R,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function q(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){V(H,R,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function U(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){j(H,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}const J={[bn]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},at={[qe]:i.NEAREST,[nh]:i.NEAREST_MIPMAP_NEAREST,[cs]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[hr]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},ut={[ah]:i.NEVER,[dh]:i.ALWAYS,[oh]:i.LESS,[Xl]:i.LEQUAL,[lh]:i.EQUAL,[uh]:i.GEQUAL,[ch]:i.GREATER,[hh]:i.NOTEQUAL};function wt(R,b){if(b.type===Tn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Le||b.magFilter===hr||b.magFilter===cs||b.magFilter===Jn||b.minFilter===Le||b.minFilter===hr||b.minFilter===cs||b.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,J[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,J[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,J[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,at[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qe||b.minFilter!==cs&&b.minFilter!==Jn||b.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function zt(R,b){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",T));const Z=b.source;let nt=d.get(Z);nt===void 0&&(nt={},d.set(Z,nt));const K=B(b);if(K!==R.__cacheKey){nt[K]===void 0&&(nt[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),nt[K].usedTimes++;const Pt=nt[R.__cacheKey];Pt!==void 0&&(nt[R.__cacheKey].usedTimes--,Pt.usedTimes===0&&y(b)),R.__cacheKey=K,R.__webglTexture=nt[K].texture}return H}function V(R,b,H){let Z=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=i.TEXTURE_3D);const nt=zt(R,b),K=b.source;e.bindTexture(Z,R.__webglTexture,i.TEXTURE0+H);const Pt=n.get(K);if(K.version!==Pt.__version||nt===!0){e.activeTexture(i.TEXTURE0+H);const ft=ne.getPrimaries(ne.workingColorSpace),xt=b.colorSpace===kn?null:ne.getPrimaries(b.colorSpace),jt=b.colorSpace===kn||ft===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let lt=v(b.image,!1,s.maxTextureSize);lt=Ft(b,lt);const yt=r.convert(b.format,b.colorSpace),kt=r.convert(b.type);let Ot=S(b.internalFormat,yt,kt,b.colorSpace,b.isVideoTexture);wt(Z,b);let bt;const Jt=b.mipmaps,Yt=b.isVideoTexture!==!0,ce=Pt.__version===void 0||nt===!0,I=K.dataReady,pt=A(b,lt);if(b.isDepthTexture)Ot=_(b.format===Ui,b.type),ce&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Ot,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,lt.width,lt.height,0,yt,kt,null));else if(b.isDataTexture)if(Jt.length>0){Yt&&ce&&e.texStorage2D(i.TEXTURE_2D,pt,Ot,Jt[0].width,Jt[0].height);for(let $=0,tt=Jt.length;$<tt;$++)bt=Jt[$],Yt?I&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,yt,kt,bt.data):e.texImage2D(i.TEXTURE_2D,$,Ot,bt.width,bt.height,0,yt,kt,bt.data);b.generateMipmaps=!1}else Yt?(ce&&e.texStorage2D(i.TEXTURE_2D,pt,Ot,lt.width,lt.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,yt,kt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,lt.width,lt.height,0,yt,kt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Yt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ot,Jt[0].width,Jt[0].height,lt.depth);for(let $=0,tt=Jt.length;$<tt;$++)if(bt=Jt[$],b.format!==Ie)if(yt!==null)if(Yt){if(I)if(b.layerUpdates.size>0){const _t=jo(bt.width,bt.height,b.format,b.type);for(const vt of b.layerUpdates){const Vt=bt.data.subarray(vt*_t/bt.data.BYTES_PER_ELEMENT,(vt+1)*_t/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,vt,bt.width,bt.height,1,yt,Vt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,lt.depth,yt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ot,bt.width,bt.height,lt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,lt.depth,yt,kt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Ot,bt.width,bt.height,lt.depth,0,yt,kt,bt.data)}else{Yt&&ce&&e.texStorage2D(i.TEXTURE_2D,pt,Ot,Jt[0].width,Jt[0].height);for(let $=0,tt=Jt.length;$<tt;$++)bt=Jt[$],b.format!==Ie?yt!==null?Yt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,yt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Ot,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?I&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,yt,kt,bt.data):e.texImage2D(i.TEXTURE_2D,$,Ot,bt.width,bt.height,0,yt,kt,bt.data)}else if(b.isDataArrayTexture)if(Yt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ot,lt.width,lt.height,lt.depth),I)if(b.layerUpdates.size>0){const $=jo(lt.width,lt.height,b.format,b.type);for(const tt of b.layerUpdates){const _t=lt.data.subarray(tt*$/lt.data.BYTES_PER_ELEMENT,(tt+1)*$/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,lt.width,lt.height,1,yt,kt,_t)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,kt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,lt.width,lt.height,lt.depth,0,yt,kt,lt.data);else if(b.isData3DTexture)Yt?(ce&&e.texStorage3D(i.TEXTURE_3D,pt,Ot,lt.width,lt.height,lt.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,kt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,lt.width,lt.height,lt.depth,0,yt,kt,lt.data);else if(b.isFramebufferTexture){if(ce)if(Yt)e.texStorage2D(i.TEXTURE_2D,pt,Ot,lt.width,lt.height);else{let $=lt.width,tt=lt.height;for(let _t=0;_t<pt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Ot,$,tt,0,yt,kt,null),$>>=1,tt>>=1}}else if(Jt.length>0){if(Yt&&ce){const $=gt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,pt,Ot,$.width,$.height)}for(let $=0,tt=Jt.length;$<tt;$++)bt=Jt[$],Yt?I&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,yt,kt,bt):e.texImage2D(i.TEXTURE_2D,$,Ot,yt,kt,bt);b.generateMipmaps=!1}else if(Yt){if(ce){const $=gt(lt);e.texStorage2D(i.TEXTURE_2D,pt,Ot,$.width,$.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,kt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,yt,kt,lt);m(b)&&p(Z),Pt.__version=K.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function j(R,b,H){if(b.image.length!==6)return;const Z=zt(R,b),nt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const K=n.get(nt);if(nt.version!==K.__version||Z===!0){e.activeTexture(i.TEXTURE0+H);const Pt=ne.getPrimaries(ne.workingColorSpace),ft=b.colorSpace===kn?null:ne.getPrimaries(b.colorSpace),xt=b.colorSpace===kn||Pt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const jt=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,yt=[];for(let tt=0;tt<6;tt++)!jt&&!lt?yt[tt]=v(b.image[tt],!0,s.maxCubemapSize):yt[tt]=lt?b.image[tt].image:b.image[tt],yt[tt]=Ft(b,yt[tt]);const kt=yt[0],Ot=r.convert(b.format,b.colorSpace),bt=r.convert(b.type),Jt=S(b.internalFormat,Ot,bt,b.colorSpace),Yt=b.isVideoTexture!==!0,ce=K.__version===void 0||Z===!0,I=nt.dataReady;let pt=A(b,kt);wt(i.TEXTURE_CUBE_MAP,b);let $;if(jt){Yt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Jt,kt.width,kt.height);for(let tt=0;tt<6;tt++){$=yt[tt].mipmaps;for(let _t=0;_t<$.length;_t++){const vt=$[_t];b.format!==Ie?Ot!==null?Yt?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,vt.width,vt.height,Ot,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,Jt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,vt.width,vt.height,Ot,bt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,Jt,vt.width,vt.height,0,Ot,bt,vt.data)}}}else{if($=b.mipmaps,Yt&&ce){$.length>0&&pt++;const tt=gt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Jt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(lt){Yt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,yt[tt].width,yt[tt].height,Ot,bt,yt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Jt,yt[tt].width,yt[tt].height,0,Ot,bt,yt[tt].data);for(let _t=0;_t<$.length;_t++){const Vt=$[_t].image[tt].image;Yt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,Vt.width,Vt.height,Ot,bt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,Jt,Vt.width,Vt.height,0,Ot,bt,Vt.data)}}else{Yt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ot,bt,yt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Jt,Ot,bt,yt[tt]);for(let _t=0;_t<$.length;_t++){const vt=$[_t];Yt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,Ot,bt,vt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,Jt,Ot,bt,vt.image[tt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),K.__version=nt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ht(R,b,H,Z,nt,K){const Pt=r.convert(H.format,H.colorSpace),ft=r.convert(H.type),xt=S(H.internalFormat,Pt,ft,H.colorSpace),jt=n.get(b),lt=n.get(H);if(lt.__renderTarget=b,!jt.__hasExternalTextures){const yt=Math.max(1,b.width>>K),kt=Math.max(1,b.height>>K);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,K,xt,yt,kt,b.depth,0,Pt,ft,null):e.texImage2D(nt,K,xt,yt,kt,0,Pt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),St(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,nt,lt.__webglTexture,0,st(b)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,nt,lt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(R,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const Z=b.depthTexture,nt=Z&&Z.isDepthTexture?Z.type:null,K=_(b.stencilBuffer,nt),Pt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=st(b);St(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,K,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,R)}else{const Z=b.textures;for(let nt=0;nt<Z.length;nt++){const K=Z[nt],Pt=r.convert(K.format,K.colorSpace),ft=r.convert(K.type),xt=S(K.internalFormat,Pt,ft,K.colorSpace),jt=st(b);H&&St(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,xt,b.width,b.height):St(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,xt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),O(b.depthTexture,0);const nt=Z.__webglTexture,K=st(b);if(b.depthTexture.format===Ai)St(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(b.depthTexture.format===Ui)St(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Lt(R){const b=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",nt)};Z.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=Z}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Et(b.__webglFramebuffer,R)}else if(H){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=i.createRenderbuffer(),it(b.__webglDepthbuffer[Z],R,!1);else{const nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),it(b.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(R,b,H){const Z=n.get(R);b!==void 0&&ht(Z.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Lt(R)}function Ct(R){const b=R.texture,H=n.get(R),Z=n.get(b);R.addEventListener("dispose",w);const nt=R.textures,K=R.isWebGLCubeRenderTarget===!0,Pt=nt.length>1;if(Pt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=b.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[ft]=[];for(let xt=0;xt<b.mipmaps.length;xt++)H.__webglFramebuffer[ft][xt]=i.createFramebuffer()}else H.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let ft=0;ft<b.mipmaps.length;ft++)H.__webglFramebuffer[ft]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let ft=0,xt=nt.length;ft<xt;ft++){const jt=n.get(nt[ft]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&St(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ft=0;ft<nt.length;ft++){const xt=nt[ft];H.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ft]);const jt=r.convert(xt.format,xt.colorSpace),lt=r.convert(xt.type),yt=S(xt.internalFormat,jt,lt,xt.colorSpace,R.isXRRenderTarget===!0),kt=st(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,yt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,H.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),it(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),wt(i.TEXTURE_CUBE_MAP,b);for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)ht(H.__webglFramebuffer[ft][xt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt);else ht(H.__webglFramebuffer[ft],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ft=0,xt=nt.length;ft<xt;ft++){const jt=nt[ft],lt=n.get(jt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),wt(i.TEXTURE_2D,jt),ht(H.__webglFramebuffer,R,jt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Z.__webglTexture),wt(ft,b),b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)ht(H.__webglFramebuffer[xt],R,b,i.COLOR_ATTACHMENT0,ft,xt);else ht(H.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,ft,0);m(b)&&p(ft),e.unbindTexture()}R.depthBuffer&&Lt(R)}function Y(R){const b=R.textures;for(let H=0,Z=b.length;H<Z;H++){const nt=b[H];if(m(nt)){const K=x(R),Pt=n.get(nt).__webglTexture;e.bindTexture(K,Pt),p(K),e.unbindTexture()}}}const rt=[],P=[];function At(R){if(R.samples>0){if(St(R)===!1){const b=R.textures,H=R.width,Z=R.height;let nt=i.COLOR_BUFFER_BIT;const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(R),ft=b.length>1;if(ft)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[xt]);const jt=n.get(b[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,H,Z,0,0,H,Z,nt,i.NEAREST),l===!0&&(rt.length=0,P.length=0,rt.push(i.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(rt.push(K),P.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[xt]);const jt=n.get(b[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function st(R){return Math.min(s.maxSamples,R.samples)}function St(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ct(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ft(R,b){const H=R.colorSpace,Z=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Ni&&H!==kn&&(ne.getTransfer(H)===ae?(Z!==Ie||nt!==cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=G,this.setTexture2D=O,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=U,this.rebindTextures=Rt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=St}function a0(i,t){function e(n,s=kn){let r;const a=ne.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ul)return i.BYTE;if(n===Nl)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Fi)return i.HALF_FLOAT;if(n===Fl)return i.ALPHA;if(n===Ol)return i.RGB;if(n===Ie)return i.RGBA;if(n===Bl)return i.LUMINANCE;if(n===zl)return i.LUMINANCE_ALPHA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===Hl)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===Hs||n===Vs||n===Ws||n===Xs)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===la||n===ca||n===ha||n===ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===la)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===da||n===fa||n===pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===da||n===fa)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ma||n===ga||n===va||n===_a||n===xa||n===Sa||n===Ma||n===ya||n===ba||n===Ta||n===Ea||n===wa||n===Aa||n===Ca)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ma)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ga)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===va)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_a)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ma)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ya)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ta)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ea)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Aa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ca)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qs||n===Ra||n===Pa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qs)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ra)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Da||n===La||n===Ia)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ii?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const o0={type:"move"};class Vr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(o0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const l0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c0=`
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

}`;class h0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ue,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new De({vertexShader:l0,fragmentShader:c0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Q(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u0 extends ei{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new h0,m=e.getContextAttributes();let p=null,x=null;const S=[],_=[],A=new et;let T=null;const w=new Je;w.viewport=new me;const C=new Je;C.viewport=new me;const y=[w,C],M=new Cu;let L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let j=S[V];return j===void 0&&(j=new Vr,S[V]=j),j.getTargetRaySpace()},this.getControllerGrip=function(V){let j=S[V];return j===void 0&&(j=new Vr,S[V]=j),j.getGripSpace()},this.getHand=function(V){let j=S[V];return j===void 0&&(j=new Vr,S[V]=j),j.getHandSpace()};function k(V){const j=_.indexOf(V.inputSource);if(j===-1)return;const ht=S[j];ht!==void 0&&(ht.update(V.inputSource,V.frame,c||a),ht.dispatchEvent({type:V.type,data:V.inputSource}))}function B(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",O);for(let V=0;V<S.length;V++){const j=_[V];j!==null&&(_[V]=null,S[V].disconnect(j))}L=null,G=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,x=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",B),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let ht=null,it=null,Et=null;m.depth&&(Et=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?Ui:Ai,it=m.stencil?Ii:Qn);const Lt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Qe(d.textureWidth,d.textureHeight,{format:Ie,type:cn,depthTexture:new nc(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Qe(f.framebufferWidth,f.framebufferHeight,{format:Ie,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(V){for(let j=0;j<V.removed.length;j++){const ht=V.removed[j],it=_.indexOf(ht);it>=0&&(_[it]=null,S[it].disconnect(ht))}for(let j=0;j<V.added.length;j++){const ht=V.added[j];let it=_.indexOf(ht);if(it===-1){for(let Lt=0;Lt<S.length;Lt++)if(Lt>=_.length){_.push(ht),it=Lt;break}else if(_[Lt]===null){_[Lt]=ht,it=Lt;break}if(it===-1)break}const Et=S[it];Et&&Et.connect(ht)}}const z=new D,q=new D;function U(V,j,ht){z.setFromMatrixPosition(j.matrixWorld),q.setFromMatrixPosition(ht.matrixWorld);const it=z.distanceTo(q),Et=j.projectionMatrix.elements,Lt=ht.projectionMatrix.elements,Rt=Et[14]/(Et[10]-1),Ct=Et[14]/(Et[10]+1),Y=(Et[9]+1)/Et[5],rt=(Et[9]-1)/Et[5],P=(Et[8]-1)/Et[0],At=(Lt[8]+1)/Lt[0],st=Rt*P,St=Rt*At,ct=it/(-P+At),Ft=ct*-P;if(j.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Ft),V.translateZ(ct),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Et[10]===-1)V.projectionMatrix.copy(j.projectionMatrix),V.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const gt=Rt+ct,R=Ct+ct,b=st-Ft,H=St+(it-Ft),Z=Y*Ct/R*gt,nt=rt*Ct/R*gt;V.projectionMatrix.makePerspective(b,H,Z,nt,gt,R),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function J(V,j){j===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(j.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let j=V.near,ht=V.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),M.near=C.near=w.near=j,M.far=C.far=w.far=ht,(L!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,G=M.far),w.layers.mask=V.layers.mask|2,C.layers.mask=V.layers.mask|4,M.layers.mask=w.layers.mask|C.layers.mask;const it=V.parent,Et=M.cameras;J(M,it);for(let Lt=0;Lt<Et.length;Lt++)J(Et[Lt],it);Et.length===2?U(M,w,C):M.projectionMatrix.copy(w.projectionMatrix),at(V,M,it)};function at(V,j,ht){ht===null?V.matrix.copy(j.matrixWorld):(V.matrix.copy(ht.matrixWorld),V.matrix.invert(),V.matrix.multiply(j.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(j.projectionMatrix),V.projectionMatrixInverse.copy(j.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ua*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ut=null;function wt(V,j){if(h=j.getViewerPose(c||a),g=j,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let it=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,it=!0);for(let Lt=0;Lt<ht.length;Lt++){const Rt=ht[Lt];let Ct=null;if(f!==null)Ct=f.getViewport(Rt);else{const rt=u.getViewSubImage(d,Rt);Ct=rt.viewport,Lt===0&&(t.setRenderTargetTextures(x,rt.colorTexture,d.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(x))}let Y=y[Lt];Y===void 0&&(Y=new Je,Y.layers.enable(Lt),Y.viewport=new me,y[Lt]=Y),Y.matrix.fromArray(Rt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Rt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Lt===0&&(M.matrix.copy(Y.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),it===!0&&M.cameras.push(Y)}const Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){const Lt=u.getDepthInformation(ht[0]);Lt&&Lt.isValid&&Lt.texture&&v.init(t,Lt,s.renderState)}}for(let ht=0;ht<S.length;ht++){const it=_[ht],Et=S[ht];it!==null&&Et!==void 0&&Et.update(it,j,c||a)}ut&&ut(V,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const zt=new dc;zt.setAnimationLoop(wt),this.setAnimationLoop=function(V){ut=V},this.dispose=function(){}}}const Yn=new dn,d0=new le;function f0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),S=x.envMap,_=x.envMapRotation;S&&(m.envMap.value=S,Yn.copy(_),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),m.envMapRotation.value.setFromMatrix4(d0.makeRotationFromEuler(Yn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p0(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){const _=S.program;n.uniformBlockBinding(x,_)}function c(x,S){let _=s[x.id];_===void 0&&(g(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",m));const A=S.program;n.updateUBOMapping(x,A);const T=t.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){const S=u();x.__bindingPointIndex=S;const _=i.createBuffer(),A=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,_),_}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const S=s[x.id],_=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,w=_.length;T<w;T++){const C=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,M=C.length;y<M;y++){const L=C[y];if(f(L,T,y,A)===!0){const G=L.__offset,k=Array.isArray(L.value)?L.value:[L.value];let B=0;for(let O=0;O<k.length;O++){const z=k[O],q=v(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,G+B,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,S,_,A){const T=x.value,w=S+"_"+_;if(A[w]===void 0)return typeof T=="number"||typeof T=="boolean"?A[w]=T:A[w]=T.clone(),!0;{const C=A[w];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return A[w]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(x){const S=x.uniforms;let _=0;const A=16;for(let w=0,C=S.length;w<C;w++){const y=Array.isArray(S[w])?S[w]:[S[w]];for(let M=0,L=y.length;M<L;M++){const G=y[M],k=Array.isArray(G.value)?G.value:[G.value];for(let B=0,O=k.length;B<O;B++){const z=k[B],q=v(z),U=_%A,J=U%q.boundary,at=U+J;_+=J,at!==0&&A-at<q.storage&&(_+=A-at),G.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=q.storage}}}const T=_%A;return T>0&&(_+=A-T),x.__size=_,x.__cache={},this}function v(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function m(x){const S=x.target;S.removeEventListener("dispose",m);const _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class m0{constructor(t={}){const{canvas:e=mh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ge,this.toneMapping=On,this.toneMappingExposure=1;const _=this;let A=!1,T=0,w=0,C=null,y=-1,M=null;const L=new me,G=new me;let k=null;const B=new Dt(0);let O=0,z=e.width,q=e.height,U=1,J=null,at=null;const ut=new me(0,0,z,q),wt=new me(0,0,z,q);let zt=!1;const V=new Ka;let j=!1,ht=!1;this.transmissionResolutionScale=1;const it=new le,Et=new le,Lt=new D,Rt=new me,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Y=!1;function rt(){return C===null?U:1}let P=n;function At(E,N){return e.getContext(E,N)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Va}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",vt,!1),P===null){const N="webgl2";if(P=At(N,E),P===null)throw At(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let st,St,ct,Ft,gt,R,b,H,Z,nt,K,Pt,ft,xt,jt,lt,yt,kt,Ot,bt,Jt,Yt,ce,I;function pt(){st=new Tp(P),st.init(),Yt=new a0(P,st),St=new _p(P,st,t,Yt),ct=new s0(P,st),St.reverseDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),Ft=new Ap(P),gt=new Xm,R=new r0(P,st,ct,gt,St,Yt,Ft),b=new Sp(_),H=new bp(_),Z=new Iu(P),ce=new gp(P,Z),nt=new Ep(P,Z,Ft,ce),K=new Rp(P,nt,Z,Ft),Ot=new Cp(P,St,R),lt=new xp(gt),Pt=new Wm(_,b,H,st,St,ce,lt),ft=new f0(_,gt),xt=new Ym,jt=new Qm(st),kt=new mp(_,b,H,ct,K,f,l),yt=new n0(_,K,St),I=new p0(P,Ft,St,ct),bt=new vp(P,st,Ft),Jt=new wp(P,st,Ft),Ft.programs=Pt.programs,_.capabilities=St,_.extensions=st,_.properties=gt,_.renderLists=xt,_.shadowMap=yt,_.state=ct,_.info=Ft}pt();const $=new u0(_,P);this.xr=$,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=st.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=st.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(z,q,!1))},this.getSize=function(E){return E.set(z,q)},this.setSize=function(E,N,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,q=N,e.width=Math.floor(E*U),e.height=Math.floor(N*U),W===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(z*U,q*U).floor()},this.setDrawingBufferSize=function(E,N,W){z=E,q=N,U=W,e.width=Math.floor(E*W),e.height=Math.floor(N*W),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,N,W,X){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,N,W,X),ct.viewport(L.copy(ut).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(wt)},this.setScissor=function(E,N,W,X){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,N,W,X),ct.scissor(G.copy(wt).multiplyScalar(U).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(E){ct.setScissorTest(zt=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){at=E},this.getClearColor=function(E){return E.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(E=!0,N=!0,W=!0){let X=0;if(E){let F=!1;if(C!==null){const ot=C.texture.format;F=ot===ja||ot===$a||ot===Ya}if(F){const ot=C.texture.type,mt=ot===cn||ot===Qn||ot===es||ot===Ii||ot===Xa||ot===qa,Mt=kt.getClearColor(),Tt=kt.getClearAlpha(),Bt=Mt.r,Gt=Mt.g,Ut=Mt.b;mt?(g[0]=Bt,g[1]=Gt,g[2]=Ut,g[3]=Tt,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=Bt,v[1]=Gt,v[2]=Ut,v[3]=Tt,P.clearBufferiv(P.COLOR,0,v))}else X|=P.COLOR_BUFFER_BIT}N&&(X|=P.DEPTH_BUFFER_BIT),W&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),kt.dispose(),xt.dispose(),jt.dispose(),gt.dispose(),b.dispose(),H.dispose(),K.dispose(),ce.dispose(),I.dispose(),Pt.dispose(),$.dispose(),$.removeEventListener("sessionstart",so),$.removeEventListener("sessionend",ro),zn.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=Ft.autoReset,N=yt.enabled,W=yt.autoUpdate,X=yt.needsUpdate,F=yt.type;pt(),Ft.autoReset=E,yt.enabled=N,yt.autoUpdate=W,yt.needsUpdate=X,yt.type=F}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Vt(E){const N=E.target;N.removeEventListener("dispose",Vt),fe(N)}function fe(E){Ce(E),gt.remove(E)}function Ce(E){const N=gt.get(E).programs;N!==void 0&&(N.forEach(function(W){Pt.releaseProgram(W)}),E.isShaderMaterial&&Pt.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,W,X,F,ot){N===null&&(N=Ct);const mt=F.isMesh&&F.matrixWorld.determinant()<0,Mt=yc(E,N,W,X,F);ct.setMaterial(X,mt);let Tt=W.index,Bt=1;if(X.wireframe===!0){if(Tt=nt.getWireframeAttribute(W),Tt===void 0)return;Bt=2}const Gt=W.drawRange,Ut=W.attributes.position;let Qt=Gt.start*Bt,ie=(Gt.start+Gt.count)*Bt;ot!==null&&(Qt=Math.max(Qt,ot.start*Bt),ie=Math.min(ie,(ot.start+ot.count)*Bt)),Tt!==null?(Qt=Math.max(Qt,0),ie=Math.min(ie,Tt.count)):Ut!=null&&(Qt=Math.max(Qt,0),ie=Math.min(ie,Ut.count));const ve=ie-Qt;if(ve<0||ve===1/0)return;ce.setup(F,X,Mt,W,Tt);let pe,te=bt;if(Tt!==null&&(pe=Z.get(Tt),te=Jt,te.setIndex(pe)),F.isMesh)X.wireframe===!0?(ct.setLineWidth(X.wireframeLinewidth*rt()),te.setMode(P.LINES)):te.setMode(P.TRIANGLES);else if(F.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),ct.setLineWidth(Nt*rt()),F.isLineSegments?te.setMode(P.LINES):F.isLineLoop?te.setMode(P.LINE_LOOP):te.setMode(P.LINE_STRIP)}else F.isPoints?te.setMode(P.POINTS):F.isSprite&&te.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)te.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))te.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Nt=F._multiDrawStarts,we=F._multiDrawCounts,se=F._multiDrawCount,en=Tt?Z.get(Tt).bytesPerElement:1,ni=gt.get(X).currentProgram.getUniforms();for(let Ve=0;Ve<se;Ve++)ni.setValue(P,"_gl_DrawID",Ve),te.render(Nt[Ve]/en,we[Ve])}else if(F.isInstancedMesh)te.renderInstances(Qt,ve,F.count);else if(W.isInstancedBufferGeometry){const Nt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,we=Math.min(W.instanceCount,Nt);te.renderInstances(Qt,ve,we)}else te.render(Qt,ve)};function re(E,N,W){E.transparent===!0&&E.side===un&&E.forceSinglePass===!1?(E.side=He,E.needsUpdate=!0,ls(E,N,W),E.side=Bn,E.needsUpdate=!0,ls(E,N,W),E.side=un):ls(E,N,W)}this.compile=function(E,N,W=null){W===null&&(W=E),p=jt.get(W),p.init(N),S.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==W&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const X=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ot=F.material;if(ot)if(Array.isArray(ot))for(let mt=0;mt<ot.length;mt++){const Mt=ot[mt];re(Mt,W,F),X.add(Mt)}else re(ot,W,F),X.add(ot)}),S.pop(),p=null,X},this.compileAsync=function(E,N,W=null){const X=this.compile(E,N,W);return new Promise(F=>{function ot(){if(X.forEach(function(mt){gt.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){F(E);return}setTimeout(ot,10)}st.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let tn=null;function pn(E){tn&&tn(E)}function so(){zn.stop()}function ro(){zn.start()}const zn=new dc;zn.setAnimationLoop(pn),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(E){tn=E,$.setAnimationLoop(E),E===null?zn.stop():zn.start()},$.addEventListener("sessionstart",so),$.addEventListener("sessionend",ro),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,N,C),p=jt.get(E,S.length),p.init(N),S.push(p),Et.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),V.setFromProjectionMatrix(Et),ht=this.localClippingEnabled,j=lt.init(this.clippingPlanes,ht),m=xt.get(E,x.length),m.init(),x.push(m),$.enabled===!0&&$.isPresenting===!0){const ot=_.xr.getDepthSensingMesh();ot!==null&&lr(ot,N,-1/0,_.sortObjects)}lr(E,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(J,at),Y=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Y&&kt.addToRenderList(m,E),this.info.render.frame++,j===!0&&lt.beginShadows();const W=p.state.shadowsArray;yt.render(W,E,N),j===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){const ot=N.cameras;if(F.length>0)for(let mt=0,Mt=ot.length;mt<Mt;mt++){const Tt=ot[mt];oo(X,F,E,Tt)}Y&&kt.render(E);for(let mt=0,Mt=ot.length;mt<Mt;mt++){const Tt=ot[mt];ao(m,E,Tt,Tt.viewport)}}else F.length>0&&oo(X,F,E,N),Y&&kt.render(E),ao(m,E,N);C!==null&&w===0&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(_,E,N),ce.resetDefaultState(),y=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],j===!0&&lt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function lr(E,N,W,X){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||V.intersectsSprite(E)){X&&Rt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Et);const mt=K.update(E),Mt=E.material;Mt.visible&&m.push(E,mt,Mt,W,Rt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||V.intersectsObject(E))){const mt=K.update(E),Mt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Rt.copy(E.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Rt.copy(mt.boundingSphere.center)),Rt.applyMatrix4(E.matrixWorld).applyMatrix4(Et)),Array.isArray(Mt)){const Tt=mt.groups;for(let Bt=0,Gt=Tt.length;Bt<Gt;Bt++){const Ut=Tt[Bt],Qt=Mt[Ut.materialIndex];Qt&&Qt.visible&&m.push(E,mt,Qt,W,Rt.z,Ut)}}else Mt.visible&&m.push(E,mt,Mt,W,Rt.z,null)}}const ot=E.children;for(let mt=0,Mt=ot.length;mt<Mt;mt++)lr(ot[mt],N,W,X)}function ao(E,N,W,X){const F=E.opaque,ot=E.transmissive,mt=E.transparent;p.setupLightsView(W),j===!0&&lt.setGlobalState(_.clippingPlanes,W),X&&ct.viewport(L.copy(X)),F.length>0&&os(F,N,W),ot.length>0&&os(ot,N,W),mt.length>0&&os(mt,N,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function oo(E,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Qe(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Fi:cn,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ot=p.state.transmissionRenderTarget[X.id],mt=X.viewport||L;ot.setSize(mt.z*_.transmissionResolutionScale,mt.w*_.transmissionResolutionScale);const Mt=_.getRenderTarget();_.setRenderTarget(ot),_.getClearColor(B),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),Y&&kt.render(W);const Tt=_.toneMapping;_.toneMapping=On;const Bt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),j===!0&&lt.setGlobalState(_.clippingPlanes,X),os(E,W,X),R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot),st.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Ut=0,Qt=N.length;Ut<Qt;Ut++){const ie=N[Ut],ve=ie.object,pe=ie.geometry,te=ie.material,Nt=ie.group;if(te.side===un&&ve.layers.test(X.layers)){const we=te.side;te.side=He,te.needsUpdate=!0,lo(ve,W,X,pe,te,Nt),te.side=we,te.needsUpdate=!0,Gt=!0}}Gt===!0&&(R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot))}_.setRenderTarget(Mt),_.setClearColor(B,O),Bt!==void 0&&(X.viewport=Bt),_.toneMapping=Tt}function os(E,N,W){const X=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ot=E.length;F<ot;F++){const mt=E[F],Mt=mt.object,Tt=mt.geometry,Bt=X===null?mt.material:X,Gt=mt.group;Mt.layers.test(W.layers)&&lo(Mt,N,W,Tt,Bt,Gt)}}function lo(E,N,W,X,F,ot){E.onBeforeRender(_,N,W,X,F,ot),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(_,N,W,X,E,ot),F.transparent===!0&&F.side===un&&F.forceSinglePass===!1?(F.side=He,F.needsUpdate=!0,_.renderBufferDirect(W,N,X,F,E,ot),F.side=Bn,F.needsUpdate=!0,_.renderBufferDirect(W,N,X,F,E,ot),F.side=un):_.renderBufferDirect(W,N,X,F,E,ot),E.onAfterRender(_,N,W,X,F,ot)}function ls(E,N,W){N.isScene!==!0&&(N=Ct);const X=gt.get(E),F=p.state.lights,ot=p.state.shadowsArray,mt=F.state.version,Mt=Pt.getParameters(E,F.state,ot,N,W),Tt=Pt.getProgramCacheKey(Mt);let Bt=X.programs;X.environment=E.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(E.isMeshStandardMaterial?H:b).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",Vt),Bt=new Map,X.programs=Bt);let Gt=Bt.get(Tt);if(Gt!==void 0){if(X.currentProgram===Gt&&X.lightsStateVersion===mt)return ho(E,Mt),Gt}else Mt.uniforms=Pt.getUniforms(E),E.onBeforeCompile(Mt,_),Gt=Pt.acquireProgram(Mt,Tt),Bt.set(Tt,Gt),X.uniforms=Mt.uniforms;const Ut=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=lt.uniform),ho(E,Mt),X.needsLights=Tc(E),X.lightsStateVersion=mt,X.needsLights&&(Ut.ambientLightColor.value=F.state.ambient,Ut.lightProbe.value=F.state.probe,Ut.directionalLights.value=F.state.directional,Ut.directionalLightShadows.value=F.state.directionalShadow,Ut.spotLights.value=F.state.spot,Ut.spotLightShadows.value=F.state.spotShadow,Ut.rectAreaLights.value=F.state.rectArea,Ut.ltc_1.value=F.state.rectAreaLTC1,Ut.ltc_2.value=F.state.rectAreaLTC2,Ut.pointLights.value=F.state.point,Ut.pointLightShadows.value=F.state.pointShadow,Ut.hemisphereLights.value=F.state.hemi,Ut.directionalShadowMap.value=F.state.directionalShadowMap,Ut.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ut.spotShadowMap.value=F.state.spotShadowMap,Ut.spotLightMatrix.value=F.state.spotLightMatrix,Ut.spotLightMap.value=F.state.spotLightMap,Ut.pointShadowMap.value=F.state.pointShadowMap,Ut.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Gt,X.uniformsList=null,Gt}function co(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=$s.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function ho(E,N){const W=gt.get(E);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function yc(E,N,W,X,F){N.isScene!==!0&&(N=Ct),R.resetTextureUnits();const ot=N.fog,mt=X.isMeshStandardMaterial?N.environment:null,Mt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ni,Tt=(X.isMeshStandardMaterial?H:b).get(X.envMap||mt),Bt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Gt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!W.morphAttributes.position,Qt=!!W.morphAttributes.normal,ie=!!W.morphAttributes.color;let ve=On;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ve=_.toneMapping);const pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,te=pe!==void 0?pe.length:0,Nt=gt.get(X),we=p.state.lights;if(j===!0&&(ht===!0||E!==M)){const Ne=E===M&&X.id===y;lt.setState(X,E,Ne)}let se=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==we.state.version||Nt.outputColorSpace!==Mt||F.isBatchedMesh&&Nt.batching===!1||!F.isBatchedMesh&&Nt.batching===!0||F.isBatchedMesh&&Nt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Nt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Nt.instancing===!1||!F.isInstancedMesh&&Nt.instancing===!0||F.isSkinnedMesh&&Nt.skinning===!1||!F.isSkinnedMesh&&Nt.skinning===!0||F.isInstancedMesh&&Nt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Nt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Nt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Nt.instancingMorph===!1&&F.morphTexture!==null||Nt.envMap!==Tt||X.fog===!0&&Nt.fog!==ot||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==lt.numPlanes||Nt.numIntersection!==lt.numIntersection)||Nt.vertexAlphas!==Bt||Nt.vertexTangents!==Gt||Nt.morphTargets!==Ut||Nt.morphNormals!==Qt||Nt.morphColors!==ie||Nt.toneMapping!==ve||Nt.morphTargetsCount!==te)&&(se=!0):(se=!0,Nt.__version=X.version);let en=Nt.currentProgram;se===!0&&(en=ls(X,N,F));let ni=!1,Ve=!1,Gi=!1;const he=en.getUniforms(),Ye=Nt.uniforms;if(ct.useProgram(en.program)&&(ni=!0,Ve=!0,Gi=!0),X.id!==y&&(y=X.id,Ve=!0),ni||M!==E){ct.buffers.depth.getReversed()?(it.copy(E.projectionMatrix),vh(it),_h(it),he.setValue(P,"projectionMatrix",it)):he.setValue(P,"projectionMatrix",E.projectionMatrix),he.setValue(P,"viewMatrix",E.matrixWorldInverse);const Oe=he.map.cameraPosition;Oe!==void 0&&Oe.setValue(P,Lt.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&he.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&he.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ve=!0,Gi=!0)}if(F.isSkinnedMesh){he.setOptional(P,F,"bindMatrix"),he.setOptional(P,F,"bindMatrixInverse");const Ne=F.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),he.setValue(P,"boneTexture",Ne.boneTexture,R))}F.isBatchedMesh&&(he.setOptional(P,F,"batchingTexture"),he.setValue(P,"batchingTexture",F._matricesTexture,R),he.setOptional(P,F,"batchingIdTexture"),he.setValue(P,"batchingIdTexture",F._indirectTexture,R),he.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&he.setValue(P,"batchingColorTexture",F._colorsTexture,R));const $e=W.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&Ot.update(F,W,en),(Ve||Nt.receiveShadow!==F.receiveShadow)&&(Nt.receiveShadow=F.receiveShadow,he.setValue(P,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ye.envMap.value=Tt,Ye.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(Ye.envMapIntensity.value=N.environmentIntensity),Ve&&(he.setValue(P,"toneMappingExposure",_.toneMappingExposure),Nt.needsLights&&bc(Ye,Gi),ot&&X.fog===!0&&ft.refreshFogUniforms(Ye,ot),ft.refreshMaterialUniforms(Ye,X,U,q,p.state.transmissionRenderTarget[E.id]),$s.upload(P,co(Nt),Ye,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&($s.upload(P,co(Nt),Ye,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&he.setValue(P,"center",F.center),he.setValue(P,"modelViewMatrix",F.modelViewMatrix),he.setValue(P,"normalMatrix",F.normalMatrix),he.setValue(P,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ne=X.uniformsGroups;for(let Oe=0,cr=Ne.length;Oe<cr;Oe++){const Gn=Ne[Oe];I.update(Gn,en),I.bind(Gn,en)}}return en}function bc(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Tc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,N,W){gt.get(E.texture).__webglTexture=N,gt.get(E.depthTexture).__webglTexture=W;const X=gt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){const W=gt.get(E);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};const Ec=P.createFramebuffer();this.setRenderTarget=function(E,N=0,W=0){C=E,T=N,w=W;let X=!0,F=null,ot=!1,mt=!1;if(E){const Tt=gt.get(E);if(Tt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Tt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Tt.__hasExternalTextures)R.rebindTextures(E,gt.get(E.texture).__webglTexture,gt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ut=E.depthTexture;if(Tt.__boundDepthTexture!==Ut){if(Ut!==null&&gt.has(Ut)&&(E.width!==Ut.image.width||E.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const Bt=E.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(mt=!0);const Gt=gt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[N])?F=Gt[N][W]:F=Gt[N],ot=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?F=gt.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?F=Gt[W]:F=Gt,L.copy(E.viewport),G.copy(E.scissor),k=E.scissorTest}else L.copy(ut).multiplyScalar(U).floor(),G.copy(wt).multiplyScalar(U).floor(),k=zt;if(W!==0&&(F=Ec),ct.bindFramebuffer(P.FRAMEBUFFER,F)&&X&&ct.drawBuffers(E,F),ct.viewport(L),ct.scissor(G),ct.setScissorTest(k),ot){const Tt=gt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Tt.__webglTexture,W)}else if(mt){const Tt=gt.get(E.texture),Bt=N;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Tt.__webglTexture,W,Bt)}else if(E!==null&&W!==0){const Tt=gt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Tt.__webglTexture,W)}y=-1},this.readRenderTargetPixels=function(E,N,W,X,F,ot,mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt){ct.bindFramebuffer(P.FRAMEBUFFER,Mt);try{const Tt=E.texture,Bt=Tt.format,Gt=Tt.type;if(!St.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-X&&W>=0&&W<=E.height-F&&P.readPixels(N,W,X,F,Yt.convert(Bt),Yt.convert(Gt),ot)}finally{const Tt=C!==null?gt.get(C).__webglFramebuffer:null;ct.bindFramebuffer(P.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(E,N,W,X,F,ot,mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt){const Tt=E.texture,Bt=Tt.format,Gt=Tt.type;if(!St.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-X&&W>=0&&W<=E.height-F){ct.bindFramebuffer(P.FRAMEBUFFER,Mt);const Ut=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ut),P.bufferData(P.PIXEL_PACK_BUFFER,ot.byteLength,P.STREAM_READ),P.readPixels(N,W,X,F,Yt.convert(Bt),Yt.convert(Gt),0);const Qt=C!==null?gt.get(C).__webglFramebuffer:null;ct.bindFramebuffer(P.FRAMEBUFFER,Qt);const ie=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gh(P,ie,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ut),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ot),P.deleteBuffer(Ut),P.deleteSync(ie),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,W=0){E.isTexture!==!0&&(xi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-W),F=Math.floor(E.image.width*X),ot=Math.floor(E.image.height*X),mt=N!==null?N.x:0,Mt=N!==null?N.y:0;R.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,mt,Mt,F,ot),ct.unbindTexture()};const wc=P.createFramebuffer(),Ac=P.createFramebuffer();this.copyTextureToTexture=function(E,N,W=null,X=null,F=0,ot=null){E.isTexture!==!0&&(xi("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],N=arguments[2],ot=arguments[3]||0,W=null),ot===null&&(F!==0?(xi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=F,F=0):ot=0);let mt,Mt,Tt,Bt,Gt,Ut,Qt,ie,ve;const pe=E.isCompressedTexture?E.mipmaps[ot]:E.image;if(W!==null)mt=W.max.x-W.min.x,Mt=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,Bt=W.min.x,Gt=W.min.y,Ut=W.isBox3?W.min.z:0;else{const $e=Math.pow(2,-F);mt=Math.floor(pe.width*$e),Mt=Math.floor(pe.height*$e),E.isDataArrayTexture?Tt=pe.depth:E.isData3DTexture?Tt=Math.floor(pe.depth*$e):Tt=1,Bt=0,Gt=0,Ut=0}X!==null?(Qt=X.x,ie=X.y,ve=X.z):(Qt=0,ie=0,ve=0);const te=Yt.convert(N.format),Nt=Yt.convert(N.type);let we;N.isData3DTexture?(R.setTexture3D(N,0),we=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),we=P.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),we=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const se=P.getParameter(P.UNPACK_ROW_LENGTH),en=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ni=P.getParameter(P.UNPACK_SKIP_PIXELS),Ve=P.getParameter(P.UNPACK_SKIP_ROWS),Gi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,pe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ut);const he=E.isDataArrayTexture||E.isData3DTexture,Ye=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const $e=gt.get(E),Ne=gt.get(N),Oe=gt.get($e.__renderTarget),cr=gt.get(Ne.__renderTarget);ct.bindFramebuffer(P.READ_FRAMEBUFFER,Oe.__webglFramebuffer),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,cr.__webglFramebuffer);for(let Gn=0;Gn<Tt;Gn++)he&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(E).__webglTexture,F,Ut+Gn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(N).__webglTexture,ot,ve+Gn)),P.blitFramebuffer(Bt,Gt,mt,Mt,Qt,ie,mt,Mt,P.DEPTH_BUFFER_BIT,P.NEAREST);ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||gt.has(E)){const $e=gt.get(E),Ne=gt.get(N);ct.bindFramebuffer(P.READ_FRAMEBUFFER,wc),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ac);for(let Oe=0;Oe<Tt;Oe++)he?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$e.__webglTexture,F,Ut+Oe):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$e.__webglTexture,F),Ye?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ne.__webglTexture,ot,ve+Oe):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ne.__webglTexture,ot),F!==0?P.blitFramebuffer(Bt,Gt,mt,Mt,Qt,ie,mt,Mt,P.COLOR_BUFFER_BIT,P.NEAREST):Ye?P.copyTexSubImage3D(we,ot,Qt,ie,ve+Oe,Bt,Gt,mt,Mt):P.copyTexSubImage2D(we,ot,Qt,ie,Bt,Gt,mt,Mt);ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ye?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(we,ot,Qt,ie,ve,mt,Mt,Tt,te,Nt,pe.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(we,ot,Qt,ie,ve,mt,Mt,Tt,te,pe.data):P.texSubImage3D(we,ot,Qt,ie,ve,mt,Mt,Tt,te,Nt,pe):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ot,Qt,ie,mt,Mt,te,Nt,pe.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ot,Qt,ie,pe.width,pe.height,te,pe.data):P.texSubImage2D(P.TEXTURE_2D,ot,Qt,ie,mt,Mt,te,Nt,pe);P.pixelStorei(P.UNPACK_ROW_LENGTH,se),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,en),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ni),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ve),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Gi),ot===0&&N.generateMipmaps&&P.generateMipmap(we),ct.unbindTexture()},this.copyTextureToTexture3D=function(E,N,W=null,X=null,F=0){return E.isTexture!==!0&&(xi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],N=arguments[3],F=arguments[4]||0),xi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,W,X,F)},this.initRenderTarget=function(E){gt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){T=0,w=0,C=null,ct.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}const g0={contemplative:.6,studio:1,accelerated:2.5},Ke={painter:{name:"The Painter",subtitle:"Atelier Oil on Primed Linen",medium:"Oil Impasto & Charcoal",paperLabel:"Belgian Linen",description:"Warm north-studio oil painter. Charcoal gesture, translucent underpainting, sculptural impasto ridges, deliberate step-backs.",accentHex:"#b8843b"},calligrapher:{name:"The Calligrapher",subtitle:"Sumi Ink on Xuan Rice Paper",medium:"Diluted Sumi & Bamboo Brush",paperLabel:"Xuan Paper",description:"Meditative ink master. Long poised breaths before decisive, irreversible bamboo strokes with capillary ink bloom and flying-white dry brush.",accentHex:"#3d4548"},machine:{name:"The Machine",subtitle:"Silverpoint & Prussian Wash on Cotton Rag",medium:"Drafting Stylus & Cobalt Wash",paperLabel:"Cotton Rag",description:"Analytical draftsman. Crisp sightlines, proportional bounding ticks, and disciplined Prussian washes discovering expressive tonal structure.",accentHex:"#2b4d8c"}},It={titaniumWhite:{name:"Titanium White",hex:"#f4f0e6",rgb:[.957,.941,.902]},yellowOchre:{name:"Yellow Ochre",hex:"#c89238",rgb:[.784,.573,.22]},cadmiumRed:{name:"Cadmium Red",hex:"#b93c2a",rgb:[.725,.235,.165]},ultramarine:{name:"Ultramarine Blue",hex:"#28457e",rgb:[.157,.271,.494]},viridian:{name:"Viridian Green",hex:"#2f6553",rgb:[.184,.396,.325]},burntUmber:{name:"Burnt Umber",hex:"#543524",rgb:[.329,.208,.141]},ivoryBlack:{name:"Ivory Black",hex:"#1e1c1a",rgb:[.118,.11,.102]}},v0={};function _0(){const i=new URLSearchParams(window.location.search),t=i.get("tier")?.toLowerCase(),e=t==="webgpu"||t==="webgl"||t==="poster"?t:"auto",n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=i.get("calm")==="1"||i.get("calm")==="true"||n,r=i.get("debug")==="1",a=window.innerWidth<=768||/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);let o="webgl";e==="poster"?o="poster":e==="webgl"?o=Ns()?"webgl":"poster":e==="webgpu"?(o=Ns()?"webgl":"poster","gpu"in navigator&&navigator.gpu&&(o=Ns()?"webgl":"poster")):o=Ns()?"webgl":"poster";const l=x0(),c=a?1.5:2,h=l?512:a?768:1024,u=l?640:a?960:1280,d=i.get("local")==="1"||i.get("local")==="true",f=v0?.VITE_API_BASE_URL;return{requestedTier:e,resolvedTier:o,calm:s,isMobile:a,maxDpr:c,paintWidth:h,paintHeight:u,apiBaseUrl:d?"":f!==void 0?f:"https://the-second-hand-api.christiangregory.workers.dev",debug:r}}function x0(){try{const t=document.createElement("canvas").getContext("webgl2");if(!t)return!1;const e=t.getExtension("WEBGL_debug_renderer_info"),n=String(e?t.getParameter(e.UNMASKED_RENDERER_WEBGL)||"":t.getParameter(t.RENDERER)||""),s=t.getExtension("WEBGL_lose_context");return s&&s.loseContext(),/SwiftShader|llvmpipe|Software|Mesa OffScreen/i.test(n)}catch{return!1}}function Ns(){try{const t=document.createElement("canvas").getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!t)return!1;const e=t.getExtension("WEBGL_lose_context");return e&&e.loseContext(),!0}catch{return!1}}const $n=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,as=`
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * vnoise(p);
      p = p * 2.03 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }

  // Procedural substrate tooth (0 = Belgian linen, 1 = Xuan paper, 2 = Cotton rag)
  float substrateTooth(vec2 uv, float mediumId) {
    if (mediumId < 0.5) {
      // Belgian linen warp & weft weave with organic yarn thickness variation
      vec2 grid = uv * vec2(190.0, 238.0);
      float warp = sin(grid.x * 6.2831853) * 0.5 + 0.5;
      float weft = sin(grid.y * 6.2831853) * 0.5 + 0.5;
      float slubX = vnoise(vec2(grid.x * 0.08, grid.y * 0.7));
      float slubY = vnoise(vec2(grid.x * 0.7, grid.y * 0.08));
      float weave = mix(warp * (0.75 + 0.25 * slubX), weft * (0.75 + 0.25 * slubY), 0.5);
      float macro = fbm3(uv * 18.0) * 0.18;
      return clamp(weave * 0.82 + macro, 0.0, 1.0);
    } else if (mediumId < 1.5) {
      // Xuan rice paper: organic long mulberry fibers + soft clouding
      float cloud = fbm3(uv * 14.0);
      float fiberA = vnoise(vec2(uv.x * 85.0 + cloud * 4.0, uv.y * 16.0));
      float fiberB = vnoise(vec2(uv.x * 18.0, uv.y * 92.0 + cloud * 4.0));
      float fine = vnoise(uv * 160.0);
      return clamp(cloud * 0.45 + (fiberA * 0.22 + fiberB * 0.22) + fine * 0.11, 0.0, 1.0);
    } else {
      // Cold-press architectural cotton rag
      float grain = fbm3(uv * 72.0);
      float fine = vnoise(uv * 240.0);
      float laid = sin(uv.y * 320.0) * 0.05 + 0.5;
      return clamp(grain * 0.58 + fine * 0.27 + laid * 0.15, 0.0, 1.0);
    }
  }

  // Kubelka-Munk subtractive pigment mixing (guarded against NaN/0)
  vec3 kmMix(vec3 r1, vec3 r2, float t) {
    vec3 c1 = clamp(r1, vec3(0.025), vec3(0.992));
    vec3 c2 = clamp(r2, vec3(0.025), vec3(0.992));
    float w = clamp(t, 0.0, 1.0);

    vec3 d1 = vec3(1.0) - c1;
    vec3 d2 = vec3(1.0) - c2;
    vec3 ks1 = (d1 * d1) / max(2.0 * c1, vec3(1e-4));
    vec3 ks2 = (d2 * d2) / max(2.0 * c2, vec3(1e-4));

    vec3 ks = mix(ks1, ks2, w);
    vec3 disc = max(ks * ks + 2.0 * ks, vec3(0.0));
    vec3 rMix = vec3(1.0) + ks - sqrt(disc);
    return clamp(rMix, vec3(0.015), vec3(0.995));
  }

  // Evaluates physical tool footprint in local brush space.
  // Returns vec4(coverageMask, impastoProfile, bristleGroove, edgeRidge)
  vec4 evaluateBrushFootprint(
    vec2 uv,
    vec2 center,
    vec2 dir,
    float radius,
    float aspect,
    float toolId,
    float pressure,
    float paintLoad,
    float bristleRoughness,
    float tooth,
    float strokeSeed
  ) {
    vec2 delta = uv - center;
    // Correct for 4:5 canvas aspect ratio so brushes are isotropic in world space
    delta.x *= 0.8;

    vec2 fwd = normalize(dir + vec2(1e-5, 0.0));
    vec2 right = vec2(-fwd.y, fwd.x);

    float along = dot(delta, fwd);
    float across = dot(delta, right);

    float r = max(radius, 0.0015);
    float rx = r * aspect;
    float ry = r;

    vec2 local = vec2(along / max(rx, 1e-4), across / max(ry, 1e-4));
    float dist2 = dot(local, local);

    if (dist2 > 2.25) {
      return vec4(0.0);
    }

    // Tool IDs:
    // 0 = charcoal, 1 = filbert, 2 = sable, 3 = knife, 4 = bamboo, 5 = silverpoint
    float mask = 0.0;
    float impasto = 0.0;
    float groove = 0.5;
    float ridge = 0.0;

    if (toolId < 0.5) {
      // CHARCOAL: velvety granular smudge catching linen tooth peaks
      float d = sqrt(max(dist2, 0.0));
      float base = 1.0 - smoothstep(0.35, 1.05, d);
      float grain = vnoise(uv * 260.0 + strokeSeed * 13.7);
      float toothCatch = smoothstep(0.28 - pressure * 0.16, 0.82, tooth * 0.72 + grain * 0.28);
      mask = base * toothCatch * (0.45 + 0.55 * pressure);
      impasto = mask * 0.06;
      groove = 0.5 + (tooth - 0.5) * 0.35;
    } else if (toolId < 1.5) {
      // FILBERT (Hog-bristle oil brush): creamy oil body with delicate natural bristle tracks & subtle edge bevel
      float d = sqrt(max(dist2, 0.0));
      float bristleFreq = 10.0 + bristleRoughness * 10.0;
      float bristleCoord = local.y * bristleFreq + strokeSeed * 27.3;
      float bristleWave = sin(bristleCoord + vnoise(local * 3.5 + strokeSeed * 7.0) * 1.4) * 0.5 + 0.5;
      float bristleNoise = vnoise(vec2(bristleCoord * 0.45, local.x * 2.2 + strokeSeed * 11.1));
      float bristles = mix(0.5, mix(bristleNoise, bristleWave, 0.22), 0.52);

      // Dry-brush break-up only when paint load is genuinely low
      float dryThreshold = (1.0 - paintLoad) * 0.56;
      float dryBreak = smoothstep(dryThreshold - 0.16, dryThreshold + 0.24, bristles * 0.65 + tooth * 0.45);
      float softEdge = 1.0 - smoothstep(0.42, 1.04, d + (bristles - 0.5) * 0.10);

      mask = softEdge * mix(1.0, dryBreak, 0.22 + 0.78 * (1.0 - paintLoad));

      // Gentle oil edge ridge (natural loaded brush edge without harsh corduroying)
      float flank = smoothstep(0.52, 0.90, abs(local.y)) * (1.0 - smoothstep(0.90, 1.08, abs(local.y)));
      ridge = flank * (1.0 - smoothstep(0.55, 1.05, abs(local.x))) * 0.45;
      impasto = mask * (0.45 + 0.18 * bristles + 0.35 * ridge) * (0.48 + 0.52 * paintLoad);
      groove = clamp(0.5 + (bristles - 0.5) * 0.32, 0.0, 1.0);
    } else if (toolId < 2.5) {
      // SABLE (Round fine detail oil brush): silky tapered deposit for crisp architectural & organic detail
      float d = sqrt(max(dist2, 0.0));
      float fineBristle = vnoise(vec2(local.y * 18.0 + strokeSeed * 19.0, local.x * 3.0));
      float dryBreak = smoothstep((1.0 - paintLoad) * 0.45, (1.0 - paintLoad) * 0.45 + 0.25, fineBristle * 0.55 + tooth * 0.5);
      mask = (1.0 - smoothstep(0.35, 1.0, d)) * mix(1.0, dryBreak, (1.0 - paintLoad) * 0.65);
      impasto = mask * (0.42 + 0.28 * (1.0 - d)) * (0.5 + 0.5 * paintLoad);
      groove = clamp(0.5 + (fineBristle - 0.5) * 0.22, 0.0, 1.0);
      ridge = smoothstep(0.60, 0.92, d) * (1.0 - smoothstep(0.92, 1.02, d)) * 0.22;
    } else if (toolId < 3.5) {
      // PALETTE KNIFE: razor beveled straight blade, heavy sculptural ridge!
      float bladeX = 1.0 - smoothstep(0.72, 1.0, abs(local.x));
      float bladeY = 1.0 - smoothstep(0.82, 1.02, abs(local.y));
      float scrape = vnoise(vec2(local.y * 12.0 + strokeSeed * 9.3, local.x * 2.0));
      float drySkip = smoothstep((1.0 - paintLoad) * 0.55, (1.0 - paintLoad) * 0.55 + 0.22, tooth * 0.6 + scrape * 0.4);
      mask = bladeX * bladeY * mix(1.0, drySkip, 0.4 + 0.6 * (1.0 - paintLoad));
      float edgeBead = smoothstep(0.55, 0.94, abs(local.y)) * bladeX;
      impasto = mask * (0.75 + 0.55 * edgeBead);
      groove = clamp(0.5 + (scrape - 0.5) * 0.25, 0.0, 1.0);
      ridge = edgeBead;
    } else if (toolId < 4.5) {
      // BAMBOO SUMI BRUSH: calligraphic teardrop, flying-white (feibai) bristle splits
      float taper = clamp(1.0 - local.x * 0.22, 0.55, 1.25);
      vec2 bLocal = vec2(local.x, local.y / taper);
      float d = length(bLocal);
      float hair = sin(bLocal.y * (18.0 + bristleRoughness * 26.0) + strokeSeed * 31.4) * 0.5 + 0.5;
      float hairVar = vnoise(vec2(bLocal.y * 14.0 + strokeSeed * 7.1, bLocal.x * 3.0));
      float hairs = mix(hair, hairVar, 0.48);

      // Flying-white splits appear naturally when ink load is low or brush moves briskly
      float feibai = smoothstep((1.0 - paintLoad) * 0.72, (1.0 - paintLoad) * 0.72 + 0.24, hairs * 0.78 + tooth * 0.22);
      float soft = 1.0 - smoothstep(0.55, 1.04, d + (hairs - 0.5) * 0.14);
      mask = soft * mix(1.0, feibai, clamp(1.0 - paintLoad * 0.85, 0.0, 1.0));
      impasto = mask * 0.08;
      groove = clamp(0.5 + (hairs - 0.5) * 0.55, 0.0, 1.0);
    } else {
      // SILVERPOINT / ARCHITECTURAL DRAFTING WASH
      float d = sqrt(max(dist2, 0.0));
      float crisp = 1.0 - smoothstep(0.55, 1.02, d);
      float gran = vnoise(uv * 220.0 + strokeSeed * 5.3);
      float toothMod = mix(0.85, 0.45 + 0.65 * tooth, bristleRoughness);
      mask = crisp * toothMod * (0.8 + 0.2 * gran);
      impasto = mask * 0.05;
      groove = 0.5 + (gran - 0.5) * 0.2;
    }

    return vec4(clamp(mask, 0.0, 1.0), clamp(impasto, 0.0, 1.5), clamp(groove, 0.0, 1.0), clamp(ridge, 0.0, 1.0));
  }
`,S0=`
  precision highp float;
  varying vec2 vUv;
  uniform vec3 uGroundColor;
  uniform float uMediumId;
  ${as}

  void main() {
    float tooth = substrateTooth(vUv, uMediumId);
    float macro = fbm3(vUv * 5.5);
    // Subtle natural variation across primed linen / Xuan paper / cotton rag
    vec3 col = uGroundColor * (0.965 + 0.045 * tooth + (macro - 0.5) * 0.035);
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 0.0);
  }
`,M0=`
  precision highp float;
  varying vec2 vUv;
  void main() {
    // R = impasto height (0), G = wetness (0), B = bristle groove (0.5 neutral), A = ink moisture (0)
    gl_FragColor = vec4(0.0, 0.0, 0.5, 0.0);
  }
`,y0=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uSrc;
  void main() {
    gl_FragColor = texture2D(uSrc, vUv);
  }
`,b0=`
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uPrevAlbedo;
  uniform sampler2D uPrevState;
  uniform sampler2D uTargetMap;

  uniform vec2 uCenter;
  uniform vec2 uDir;
  uniform vec3 uColor;
  uniform float uDetailBlend;
  uniform float uRadius;
  uniform float uAspect;
  uniform float uOpacity;
  uniform float uWetness;
  uniform float uPressure;
  uniform float uPaintLoad;
  uniform float uBristleRoughness;
  uniform float uToolId;
  uniform float uMediumId;
  uniform float uStrokeSeed;

  ${as}

  void main() {
    vec4 prevA = texture2D(uPrevAlbedo, vUv);
    vec2 preDelta = (vUv - uCenter) * vec2(0.8, 1.0);
    float maxR = max(uRadius * max(uAspect, 1.0) * 1.55, 0.006);
    if (dot(preDelta, preDelta) > maxR * maxR) {
      gl_FragColor = prevA;
      return;
    }

    vec4 prevS = texture2D(uPrevState, vUv);
    float tooth = substrateTooth(vUv, uMediumId);
    vec4 fp = evaluateBrushFootprint(
      vUv, uCenter, uDir, uRadius, uAspect, uToolId,
      uPressure, uPaintLoad, uBristleRoughness, tooth, uStrokeSeed
    );

    float mask = fp.x;
    if (mask <= 0.001) {
      gl_FragColor = prevA;
      return;
    }

    // Wet-on-wet smudge/pickup: sample slightly behind the bristle travel path
    vec2 pullOffset = uDir * (uRadius * 0.34 * clamp(prevS.g, 0.0, 1.0));
    pullOffset.x /= 0.8;
    vec4 draggedA = texture2D(uPrevAlbedo, clamp(vUv - pullOffset, vec2(0.002), vec2(0.998)));
    float wetCarry = prevS.g * 0.32 * mask * (1.0 - uDetailBlend * 0.55);
    vec3 baseCol = mix(prevA.rgb, draggedA.rgb, wetCarry);

    // Multi-tone bristle pigment: blend brush's loaded pigment with fine local tonal detail along the stroke
    vec3 targetLocal = texture2D(uTargetMap, vUv).rgb;
    float bristleTint = (fp.z - 0.5) * 0.045;
    vec3 loadedCol = mix(uColor, targetLocal, clamp(uDetailBlend, 0.0, 0.92));
    vec3 brushCol = clamp(loadedCol + vec3(bristleTint * 0.9, bristleTint * 0.85, -bristleTint * 0.45), 0.015, 0.995);

    // Effective blend strength
    float alpha = clamp(mask * uOpacity * (0.48 + 0.52 * uPaintLoad), 0.0, 0.96);

    vec3 outRgb;
    if (uMediumId > 0.5 && uMediumId < 1.5) {
      // Sumi Ink on Xuan paper: subtractive wash
      outRgb = kmMix(baseCol, brushCol, alpha);
    } else if (uToolId < 0.5 || uToolId > 4.5) {
      // Charcoal / Silverpoint
      outRgb = kmMix(baseCol, brushCol, alpha * 0.88);
    } else {
      // Oil impasto: Kubelka-Munk subtractive mixing blended with opaque cover for refined clarity
      vec3 kmCol = kmMix(baseCol, brushCol, alpha);
      float opaqueCover = clamp(alpha * (0.34 + 0.38 * uDetailBlend + 0.25 * fp.y), 0.0, 0.84);
      outRgb = mix(kmCol, brushCol, opaqueCover);
    }

    float outAlpha = clamp(prevA.a + alpha * (1.0 - prevA.a * 0.65), 0.0, 1.0);
    gl_FragColor = vec4(clamp(outRgb, 0.0, 1.0), outAlpha);
  }
`,T0=`
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uPrevState;

  uniform vec2 uCenter;
  uniform vec2 uDir;
  uniform float uRadius;
  uniform float uAspect;
  uniform float uOpacity;
  uniform float uImpasto;
  uniform float uWetness;
  uniform float uCapillaryBleed;
  uniform float uPressure;
  uniform float uPaintLoad;
  uniform float uBristleRoughness;
  uniform float uToolId;
  uniform float uMediumId;
  uniform float uStrokeSeed;

  ${as}

  void main() {
    vec4 prevS = texture2D(uPrevState, vUv);
    vec2 preDelta = (vUv - uCenter) * vec2(0.8, 1.0);
    float maxR = max(uRadius * max(uAspect, 1.0) * 1.55, 0.006);
    if (dot(preDelta, preDelta) > maxR * maxR) {
      gl_FragColor = prevS;
      return;
    }

    float tooth = substrateTooth(vUv, uMediumId);
    vec4 fp = evaluateBrushFootprint(
      vUv, uCenter, uDir, uRadius, uAspect, uToolId,
      uPressure, uPaintLoad, uBristleRoughness, tooth, uStrokeSeed
    );

    float mask = fp.x;
    if (mask <= 0.001) {
      gl_FragColor = prevS;
      return;
    }

    // Wet paint gets plowed/displaced slightly in brush direction
    vec2 pullOffset = uDir * (uRadius * 0.35 * clamp(prevS.g, 0.0, 1.0));
    pullOffset.x /= 0.8;
    vec4 draggedS = texture2D(uPrevState, clamp(vUv - pullOffset, vec2(0.002), vec2(0.998)));

    float baseHeight = mix(prevS.r, draggedS.r, prevS.g * 0.35 * mask);
    // Brush bristles partially flatten existing wet paint in center while depositing new ridges
    float flatten = prevS.g * mask * (1.0 - fp.w) * 0.14;
    float addedHeight = fp.y * uImpasto * uOpacity * 0.42;
    float nextHeight = clamp(baseHeight * (1.0 - flatten) + addedHeight, 0.0, 1.0);

    float nextWetness = clamp(max(prevS.g, mask * uWetness), 0.0, 1.0);
    float nextGroove = mix(prevS.b, fp.z, clamp(mask * (0.45 + 0.55 * uImpasto), 0.0, 0.92));
    float nextCapillary = clamp(max(prevS.a, mask * uCapillaryBleed * uPaintLoad), 0.0, 1.0);

    gl_FragColor = vec4(nextHeight, nextWetness, nextGroove, nextCapillary);
  }
`,E0=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPrevAlbedo;
  uniform sampler2D uPrevState;
  uniform vec2 uTexelSize;
  uniform float uDiffuseStrength;
  uniform float uMediumId;
  ${as}

  void main() {
    vec4 c = texture2D(uPrevAlbedo, vUv);
    if (uDiffuseStrength <= 0.0005) {
      gl_FragColor = c;
      return;
    }
    vec4 s = texture2D(uPrevState, vUv);
    float moisture = s.a;
    if (moisture <= 0.02) {
      gl_FragColor = c;
      return;
    }

    // Anisotropic capillary bleed along Xuan paper fibers
    float fiber = substrateTooth(vUv, uMediumId);
    vec2 stepUv = uTexelSize * (1.1 + fiber * 1.4);
    vec4 n1 = texture2D(uPrevAlbedo, clamp(vUv + vec2(stepUv.x, 0.0), 0.002, 0.998));
    vec4 n2 = texture2D(uPrevAlbedo, clamp(vUv - vec2(stepUv.x, 0.0), 0.002, 0.998));
    vec4 n3 = texture2D(uPrevAlbedo, clamp(vUv + vec2(0.0, stepUv.y), 0.002, 0.998));
    vec4 n4 = texture2D(uPrevAlbedo, clamp(vUv - vec2(0.0, stepUv.y), 0.002, 0.998));
    vec4 avg = (n1 + n2 + n3 + n4) * 0.25;

    // Ink bleeds gently outward into neighboring dry fibers
    float bleed = clamp(uDiffuseStrength * moisture * (0.55 + 0.65 * fiber), 0.0, 0.35);
    vec3 outRgb = mix(c.rgb, min(c.rgb, avg.rgb * 1.015), bleed);
    float outA = max(c.a, avg.a * bleed * 0.85);
    gl_FragColor = vec4(clamp(outRgb, 0.0, 1.0), clamp(outA, 0.0, 1.0));
  }
`,w0=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPrevState;
  uniform float uWetDecay;
  uniform float uCapillaryDecay;

  void main() {
    vec4 s = texture2D(uPrevState, vUv);
    s.g = clamp(s.g * uWetDecay, 0.0, 1.0);
    s.a = clamp(s.a * uCapillaryDecay, 0.0, 1.0);
    gl_FragColor = s;
  }
`,A0=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vWorldTangent;
  varying vec3 vWorldBitangent;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    mat3 nMat = mat3(modelMatrix);
    vWorldNormal = normalize(nMat * normal);
    vWorldTangent = normalize(nMat * vec3(1.0, 0.0, 0.0));
    vWorldBitangent = normalize(nMat * vec3(0.0, 1.0, 0.0));
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,C0=`
  precision highp float;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vWorldTangent;
  varying vec3 vWorldBitangent;

  uniform sampler2D uAlbedoMap;
  uniform sampler2D uStateMap;
  uniform sampler2D uSketchMap;

  uniform vec2 uTexelSize;
  uniform float uMediumId;
  uniform float uXrayMix;
  uniform float uTime;

  uniform vec3 uKeyLightDir;
  uniform vec3 uKeyLightColor;
  uniform vec3 uFillLightDir;
  uniform vec3 uFillLightColor;
  uniform vec3 uAmbientColor;

  ${as}

  float sampleCombinedHeight(vec2 uv) {
    vec2 cuv = clamp(uv, vec2(0.001), vec2(0.999));
    vec4 s = texture2D(uStateMap, cuv);
    float tooth = substrateTooth(cuv, uMediumId);
    // Fine Belgian linen weave showing through thin washes, with authentic painterly impasto on thick strokes
    float toothScale = (uMediumId < 0.5) ? 0.13 : (uMediumId < 1.5 ? 0.08 : 0.10);
    float exposedTooth = tooth * toothScale * (1.0 - clamp(s.r * 0.80, 0.0, 0.80));
    float impastoTerm = s.r * 1.12;
    float grooveTerm = (s.b - 0.5) * (0.05 + s.r * 0.28);
    return exposedTooth + impastoTerm + grooveTerm;
  }

  void main() {
    vec4 albedoTex = texture2D(uAlbedoMap, vUv);
    vec4 stateTex = texture2D(uStateMap, vUv);

    vec3 baseColor = albedoTex.rgb;
    float impasto = stateTex.r;
    float wetness = stateTex.g;
    float paintCoverage = albedoTex.a;

    // Sobel 3x3 analytical normal perturbation from combined (substrate + impasto + bristle groove)
    vec2 dx = vec2(uTexelSize.x * 1.25, 0.0);
    vec2 dy = vec2(0.0, uTexelSize.y * 1.25);

    float hTL = sampleCombinedHeight(vUv - dx + dy);
    float hT  = sampleCombinedHeight(vUv + dy);
    float hTR = sampleCombinedHeight(vUv + dx + dy);
    float hL  = sampleCombinedHeight(vUv - dx);
    float hR  = sampleCombinedHeight(vUv + dx);
    float hBL = sampleCombinedHeight(vUv - dx - dy);
    float hB  = sampleCombinedHeight(vUv - dy);
    float hBR = sampleCombinedHeight(vUv + dx - dy);

    float gradX = (hTR + 2.0 * hR + hBR) - (hTL + 2.0 * hL + hBL);
    float gradY = (hTL + 2.0 * hT + hTR) - (hBL + 2.0 * hB + hBR);

    float reliefStrength = (uMediumId < 0.5) ? 0.78 : (uMediumId < 1.5 ? 0.36 : 0.48);
    vec3 N = normalize(
      vWorldNormal
      - vWorldTangent * (gradX * reliefStrength)
      - vWorldBitangent * (gradY * reliefStrength)
    );

    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 Lk = normalize(uKeyLightDir);
    vec3 Lf = normalize(uFillLightDir);

    // Diffuse lighting with subtle studio wrap so chiaroscuro feels sculptural, never harsh
    float ndlKey = max(dot(N, Lk), 0.0);
    float wrapKey = clamp((dot(N, Lk) + 0.22) / 1.22, 0.0, 1.0);
    float ndlFill = max(dot(N, Lf), 0.0);

    // Self-shadowing micro-occlusion in impasto valleys & weave crevices
    float microCavity = clamp(1.0 - (abs(gradX) + abs(gradY)) * 0.09, 0.84, 1.0);

    // Wetness-modulated GGX specular highlight (wet oil gleams cleanly under raking sunlight!)
    vec3 H = normalize(Lk + V);
    float ndh = max(dot(N, H), 0.0);
    float ndv = max(dot(N, V), 1e-4);

    float mediumBaseRough = (uMediumId < 0.5) ? 0.62 : (uMediumId < 1.5 ? 0.86 : 0.78);
    float wetGlossBoost = (uMediumId < 0.5) ? 0.44 : 0.22;
    float roughness = clamp(mediumBaseRough - wetness * wetGlossBoost - impasto * 0.08, 0.14, 0.94);
    float a = roughness * roughness;
    float a2 = a * a;
    float denom = ndh * ndh * (a2 - 1.0) + 1.0;
    float D = a2 / max(3.14159265 * denom * denom, 1e-4);
    float fresnel = 0.035 + 0.965 * pow(max(1.0 - max(dot(H, V), 0.0), 1e-4), 5.0);
    float specScale = (0.08 + 0.42 * wetness + 0.12 * impasto * paintCoverage);
    float spec = clamp(D * fresnel * ndlKey * specScale / max(4.0 * ndv * max(ndlKey, 0.08), 0.05), 0.0, 1.35);

    // Subtle secondary skylight sheen on wet peaks
    vec3 Hf = normalize(Lf + V);
    float ndhf = max(dot(N, Hf), 0.0);
    float specFill = pow(max(ndhf, 1e-4), 24.0) * wetness * 0.08;

    // Gentle sunlit gradient across the canvas from the tall left north window
    float windowFalloff = 0.90 + 0.16 * (1.0 - vUv.x) + 0.08 * vUv.y;

    // Combine lighting in linear-ish working space
    vec3 linAlbedo = pow(max(baseColor, vec3(1e-4)), vec3(2.2));
    vec3 diffuse = linAlbedo * (
      uKeyLightColor * (wrapKey * 0.86) * windowFalloff +
      uFillLightColor * (ndlFill * 0.34) +
      uAmbientColor * 0.42
    ) * microCavity;

    vec3 specular = uKeyLightColor * spec + uFillLightColor * specFill;
    vec3 lit = diffuse + specular;

    // Subtle linen stretcher-edge shadow vignette
    float edgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    float borderAO = smoothstep(0.0, 0.022, edgeDist);
    lit *= mix(0.84, 1.0, borderAO);

    // Provenance X-Ray Overlay ("Behind every artwork, the evidence")
    if (uXrayMix > 0.001) {
      vec4 sk = texture2D(uSketchMap, vUv);
      // Sample slight neighbors for luminous gold edge halo
      float skL = texture2D(uSketchMap, clamp(vUv - vec2(uTexelSize.x * 2.5, 0.0), 0.0, 1.0)).a;
      float skR = texture2D(uSketchMap, clamp(vUv + vec2(uTexelSize.x * 2.5, 0.0), 0.0, 1.0)).a;
      float skT = texture2D(uSketchMap, clamp(vUv + vec2(0.0, uTexelSize.y * 2.5), 0.0, 1.0)).a;
      float skB = texture2D(uSketchMap, clamp(vUv - vec2(0.0, uTexelSize.y * 2.5), 0.0, 1.0)).a;
      float halo = clamp((skL + skR + skT + skB) * 0.25, 0.0, 1.0);

      // Dim the impasto gently so the underlying visitor geometry shines clearly
      lit *= mix(1.0, 0.42, uXrayMix * 0.85);

      // Subtle architectural registration grid
      vec2 reg = abs(fract(vUv * vec2(4.0, 5.0) + 0.5) - 0.5);
      float gridLine = (1.0 - smoothstep(0.003, 0.009, min(reg.x, reg.y))) * 0.08 * uXrayMix;
      vec3 goldInk = vec3(0.92, 0.72, 0.34);
      vec3 warmCharcoal = vec3(0.14, 0.12, 0.10);

      float pulse = 0.92 + 0.08 * sin(uTime * 1.8);
      lit += goldInk * (halo * 0.55 * uXrayMix * pulse + gridLine);
      lit = mix(lit, mix(warmCharcoal, goldInk * 1.25, 0.78), clamp(sk.a * uXrayMix * 0.95, 0.0, 0.95));
    }

    // Clamped ACES-inspired filmic curve + sRGB output
    lit = clamp(lit, vec3(0.0), vec3(4.0));
    vec3 mapped = (lit * (2.51 * lit + 0.03)) / max(lit * (2.43 * lit + 0.59) + 0.14, vec3(1e-4));
    vec3 srgb = pow(max(clamp(mapped, 0.0, 1.0), vec3(1e-4)), vec3(1.0 / 2.2));
    gl_FragColor = vec4(srgb, 1.0);
  }
`,R0={charcoal:0,filbert:1,sable:2,knife:3,bamboo:4,silverpoint:5},P0={painter:0,calligrapher:1,machine:2},Sl={painter:new Dt("#efe8db"),calligrapher:new Dt("#f4eedf"),machine:new Dt("#f1efe8")};class D0{renderer;width;height;medium="painter";quadScene;quadCamera;quadMesh;albedoRTs;stateRTs;readIdx=0;initAlbedoMat;initStateMat;copyMat;stampAlbedoMat;stampStateMat;dryAlbedoMat;dryStateMat;surfaceMaterial;sketchTexture;targetTexture;totalStamps=0;constructor(t,e,n){this.renderer=t,this.width=e,this.height=n;const r={type:this.supportsHalfFloatRenderTarget()?Fi:cn,format:Ie,minFilter:Le,magFilter:Le,wrapS:on,wrapT:on,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1};this.albedoRTs=[new Qe(e,n,r),new Qe(e,n,r)],this.stateRTs=[new Qe(e,n,r),new Qe(e,n,r)],this.quadScene=new Na,this.quadCamera=new nr(-1,1,1,-1,0,1);const a=new Ae(2,2);this.quadMesh=new Q(a),this.quadScene.add(this.quadMesh);const o=new Uint8Array([238,232,219,255,238,232,219,255,238,232,219,255,238,232,219,255]);this.targetTexture=new Dr(o,2,2,Ie),this.targetTexture.needsUpdate=!0,this.initAlbedoMat=new De({vertexShader:$n,fragmentShader:S0,depthTest:!1,depthWrite:!1,uniforms:{uGroundColor:{value:Sl.painter.clone()},uMediumId:{value:0}}}),this.initStateMat=new De({vertexShader:$n,fragmentShader:M0,depthTest:!1,depthWrite:!1}),this.copyMat=new De({vertexShader:$n,fragmentShader:y0,depthTest:!1,depthWrite:!1,uniforms:{uSrc:{value:null}}}),this.stampAlbedoMat=new De({vertexShader:$n,fragmentShader:b0,depthTest:!1,depthWrite:!1,uniforms:{uPrevAlbedo:{value:null},uPrevState:{value:null},uTargetMap:{value:this.targetTexture},uCenter:{value:new et(.5,.5)},uDir:{value:new et(1,0)},uColor:{value:new Dt("#28457e")},uDetailBlend:{value:0},uRadius:{value:.03},uAspect:{value:1.45},uOpacity:{value:.65},uWetness:{value:.9},uPressure:{value:.8},uPaintLoad:{value:1},uBristleRoughness:{value:.5},uToolId:{value:1},uMediumId:{value:0},uStrokeSeed:{value:.1}}}),this.stampStateMat=new De({vertexShader:$n,fragmentShader:T0,depthTest:!1,depthWrite:!1,uniforms:{uPrevState:{value:null},uCenter:{value:new et(.5,.5)},uDir:{value:new et(1,0)},uRadius:{value:.03},uAspect:{value:1.45},uOpacity:{value:.65},uImpasto:{value:.7},uWetness:{value:.9},uCapillaryBleed:{value:0},uPressure:{value:.8},uPaintLoad:{value:1},uBristleRoughness:{value:.5},uToolId:{value:1},uMediumId:{value:0},uStrokeSeed:{value:.1}}}),this.dryAlbedoMat=new De({vertexShader:$n,fragmentShader:E0,depthTest:!1,depthWrite:!1,uniforms:{uPrevAlbedo:{value:null},uPrevState:{value:null},uTexelSize:{value:new et(1/e,1/n)},uDiffuseStrength:{value:0},uMediumId:{value:0}}}),this.dryStateMat=new De({vertexShader:$n,fragmentShader:w0,depthTest:!1,depthWrite:!1,uniforms:{uPrevState:{value:null},uWetDecay:{value:.985},uCapillaryDecay:{value:.94}}});const l=new Uint8Array(16);this.sketchTexture=new Dr(l,2,2,Ie),this.sketchTexture.needsUpdate=!0,this.surfaceMaterial=new De({vertexShader:A0,fragmentShader:C0,uniforms:{uAlbedoMap:{value:this.albedoRTs[0].texture},uStateMap:{value:this.stateRTs[0].texture},uSketchMap:{value:this.sketchTexture},uTexelSize:{value:new et(1/e,1/n)},uMediumId:{value:0},uXrayMix:{value:0},uTime:{value:0},uKeyLightDir:{value:new D(-.74,.52,.42).normalize()},uKeyLightColor:{value:new Dt("#fff1d6").multiplyScalar(1.18)},uFillLightDir:{value:new D(.55,.35,.76).normalize()},uFillLightColor:{value:new Dt("#cfdcf0").multiplyScalar(.55)},uAmbientColor:{value:new Dt("#e9dfcf").multiplyScalar(.55)}}}),this.reset("painter")}supportsHalfFloatRenderTarget(){const t=this.renderer.getContext();if(!this.renderer.capabilities.isWebGL2)return!1;const e=t.getExtension("EXT_color_buffer_float"),n=t.getExtension("EXT_color_buffer_half_float");return!!(e||n)}setLighting(t,e,n,s,r){this.surfaceMaterial.uniforms.uKeyLightDir.value.copy(t).normalize(),this.surfaceMaterial.uniforms.uKeyLightColor.value.copy(e),this.surfaceMaterial.uniforms.uFillLightDir.value.copy(n).normalize(),this.surfaceMaterial.uniforms.uFillLightColor.value.copy(s),this.surfaceMaterial.uniforms.uAmbientColor.value.copy(r)}setXrayMix(t){this.surfaceMaterial.uniforms.uXrayMix.value=Math.max(0,Math.min(1,t))}setTime(t){this.surfaceMaterial.uniforms.uTime.value=t}setSketchOverlayCanvas(t){this.sketchTexture&&this.sketchTexture.dispose();const e=new yn(t);e.colorSpace=ge,e.flipY=!0,e.needsUpdate=!0,this.sketchTexture=e,this.surfaceMaterial.uniforms.uSketchMap.value=e}setTargetComposition(t,e,n){this.targetTexture&&this.targetTexture.dispose();const s=new Uint8Array(e*n*4),r=e*4;for(let o=0;o<n;o++){const l=(n-1-o)*r;s.set(t.subarray(l,l+r),o*r)}const a=new Dr(s,e,n,Ie);a.minFilter=Le,a.magFilter=Le,a.wrapS=on,a.wrapT=on,a.flipY=!1,a.needsUpdate=!0,this.targetTexture=a,this.stampAlbedoMat.uniforms.uTargetMap.value=a}reset(t){this.medium=t,this.totalStamps=0;const e=P0[t];this.initAlbedoMat.uniforms.uGroundColor.value.copy(Sl[t]),this.initAlbedoMat.uniforms.uMediumId.value=e,this.stampAlbedoMat.uniforms.uMediumId.value=e,this.stampStateMat.uniforms.uMediumId.value=e,this.dryAlbedoMat.uniforms.uMediumId.value=e,this.surfaceMaterial.uniforms.uMediumId.value=e;const n=this.renderer.getRenderTarget(),s=this.renderer.autoClear;this.renderer.autoClear=!1,this.renderer.setScissorTest(!1);for(let r=0;r<2;r++)this.quadMesh.material=this.initAlbedoMat,this.renderer.setRenderTarget(this.albedoRTs[r]),this.renderer.render(this.quadScene,this.quadCamera),this.quadMesh.material=this.initStateMat,this.renderer.setRenderTarget(this.stateRTs[r]),this.renderer.render(this.quadScene,this.quadCamera);this.readIdx=0,this.syncSurfaceBindings(),this.renderer.setRenderTarget(n),this.renderer.autoClear=s}depositStamp(t){const e=this.readIdx,n=1-e,s=R0[t.tool],r=t.aspect??(t.tool==="knife"?.34:t.tool==="filbert"?1.55:t.tool==="bamboo"?1.75:1.15),a=Math.max(t.radius*(Math.max(r,1)*1.65+.65),.014),o=Math.ceil(a/.8*this.width)+4,l=Math.ceil(a*this.height)+4,c=Math.round(t.u*this.width),h=Math.round(t.v*this.height),u=Math.max(0,c-o),d=Math.max(0,h-l),f=Math.min(this.width,c+o),g=Math.min(this.height,h+l),v=f-u,m=g-d;if(v<=0||m<=0)return;const p=this.renderer.getRenderTarget(),x=this.renderer.autoClear;this.renderer.autoClear=!1;const S=this.albedoRTs[e],_=this.albedoRTs[n],A=this.stateRTs[e],T=this.stateRTs[n];S.scissorTest=!0,S.scissor.set(u,d,v,m),_.scissorTest=!0,_.scissor.set(u,d,v,m),A.scissorTest=!0,A.scissor.set(u,d,v,m),T.scissorTest=!0,T.scissor.set(u,d,v,m),this.quadMesh.material=this.copyMat,this.copyMat.uniforms.uSrc.value=S.texture,this.renderer.setRenderTarget(_),this.renderer.render(this.quadScene,this.quadCamera),this.copyMat.uniforms.uSrc.value=A.texture,this.renderer.setRenderTarget(T),this.renderer.render(this.quadScene,this.quadCamera);const w=this.stampAlbedoMat.uniforms;w.uPrevAlbedo.value=_.texture,w.uPrevState.value=T.texture,w.uTargetMap.value=this.targetTexture,w.uCenter.value.set(t.u,t.v),w.uDir.value.set(t.dirU,t.dirV),w.uColor.value.setRGB(t.color[0],t.color[1],t.color[2]),w.uDetailBlend.value=t.detailBlend??0,w.uRadius.value=t.radius,w.uAspect.value=r,w.uOpacity.value=t.opacity,w.uWetness.value=t.wetness,w.uPressure.value=t.pressure,w.uPaintLoad.value=t.paintLoad,w.uBristleRoughness.value=t.bristleRoughness,w.uToolId.value=s,w.uStrokeSeed.value=t.strokeSeed,this.quadMesh.material=this.stampAlbedoMat,this.renderer.setRenderTarget(S),this.renderer.render(this.quadScene,this.quadCamera);const C=this.stampStateMat.uniforms;C.uPrevState.value=T.texture,C.uCenter.value.set(t.u,t.v),C.uDir.value.set(t.dirU,t.dirV),C.uRadius.value=t.radius,C.uAspect.value=r,C.uOpacity.value=t.opacity,C.uImpasto.value=t.impasto,C.uWetness.value=t.wetness,C.uCapillaryBleed.value=t.capillaryBleed??(this.medium==="calligrapher"?.85:0),C.uPressure.value=t.pressure,C.uPaintLoad.value=t.paintLoad,C.uBristleRoughness.value=t.bristleRoughness,C.uToolId.value=s,C.uStrokeSeed.value=t.strokeSeed,this.quadMesh.material=this.stampStateMat,this.renderer.setRenderTarget(A),this.renderer.render(this.quadScene,this.quadCamera),S.scissorTest=!1,_.scissorTest=!1,A.scissorTest=!1,T.scissorTest=!1,this.totalStamps++,this.renderer.setRenderTarget(p),this.renderer.autoClear=x}stepDryingAndCapillary(t=.985,e=0){const n=1-this.readIdx,s=this.renderer.getRenderTarget(),r=this.renderer.autoClear;this.renderer.autoClear=!1;for(let a=0;a<2;a++)this.albedoRTs[a].scissorTest=!1,this.stateRTs[a].scissorTest=!1;e>5e-4?(this.dryAlbedoMat.uniforms.uPrevAlbedo.value=this.albedoRTs[this.readIdx].texture,this.dryAlbedoMat.uniforms.uPrevState.value=this.stateRTs[this.readIdx].texture,this.dryAlbedoMat.uniforms.uDiffuseStrength.value=e,this.quadMesh.material=this.dryAlbedoMat,this.renderer.setRenderTarget(this.albedoRTs[n]),this.renderer.render(this.quadScene,this.quadCamera)):(this.dryAlbedoMat.uniforms.uPrevAlbedo.value=this.albedoRTs[this.readIdx].texture,this.dryAlbedoMat.uniforms.uPrevState.value=this.stateRTs[this.readIdx].texture,this.dryAlbedoMat.uniforms.uDiffuseStrength.value=0,this.quadMesh.material=this.dryAlbedoMat,this.renderer.setRenderTarget(this.albedoRTs[n]),this.renderer.render(this.quadScene,this.quadCamera)),this.dryStateMat.uniforms.uPrevState.value=this.stateRTs[this.readIdx].texture,this.dryStateMat.uniforms.uWetDecay.value=t,this.dryStateMat.uniforms.uCapillaryDecay.value=this.medium==="calligrapher"?.9:.85,this.quadMesh.material=this.dryStateMat,this.renderer.setRenderTarget(this.stateRTs[n]),this.renderer.render(this.quadScene,this.quadCamera),this.readIdx=n,this.syncSurfaceBindings(),this.renderer.setRenderTarget(s),this.renderer.autoClear=r}getStampCount(){return this.totalStamps}getCurrentAlbedoTexture(){return this.albedoRTs[this.readIdx].texture}exportLitCanvasDataUrl(t=640,e=800){const n=this.renderer.getRenderTarget(),s=this.renderer.autoClear,r=this.surfaceMaterial.uniforms.uXrayMix.value;this.surfaceMaterial.uniforms.uXrayMix.value=0;const a=new Qe(t,e,{type:cn,format:Ie,minFilter:Le,magFilter:Le,depthBuffer:!1,stencilBuffer:!1}),o=new Na,l=new nr(-.4,.4,.5,-.5,.1,5);l.position.set(0,0,1.5),l.lookAt(0,0,0);const c=new Q(new Ae(.8,1),this.surfaceMaterial);o.add(c),this.renderer.autoClear=!0,this.renderer.setRenderTarget(a),this.renderer.render(o,l);const h=new Uint8Array(t*e*4);this.renderer.readRenderTargetPixels(a,0,0,t,e,h),this.surfaceMaterial.uniforms.uXrayMix.value=r,this.renderer.setRenderTarget(n),this.renderer.autoClear=s,a.dispose(),c.geometry.dispose();const u=document.createElement("canvas");u.width=t,u.height=e;const d=u.getContext("2d");if(!d)return"";const f=d.createImageData(t,e);for(let g=0;g<e;g++){const v=(e-1-g)*t*4,m=g*t*4;f.data.set(h.subarray(v,v+t*4),m)}return d.putImageData(f,0,0),u.toDataURL("image/png")}syncSurfaceBindings(){this.surfaceMaterial.uniforms.uAlbedoMap.value=this.albedoRTs[this.readIdx].texture,this.surfaceMaterial.uniforms.uStateMap.value=this.stateRTs[this.readIdx].texture}dispose(){this.albedoRTs.forEach(t=>t.dispose()),this.stateRTs.forEach(t=>t.dispose()),this.initAlbedoMat.dispose(),this.initStateMat.dispose(),this.stampAlbedoMat.dispose(),this.stampStateMat.dispose(),this.dryAlbedoMat.dispose(),this.dryStateMat.dispose(),this.surfaceMaterial.dispose(),this.sketchTexture.dispose(),this.targetTexture.dispose(),this.quadMesh.geometry.dispose()}}const Ml={type:"change"},io={type:"start"},vc={type:"end"},ks=new rr,yl=new Nn,L0=Math.cos(70*ph.DEG2RAD),xe=new D,ze=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wr=1e-6;class I0 extends Du{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ei.ROTATE,MIDDLE:Ei.DOLLY,RIGHT:Ei.PAN},this.touches={ONE:Si.ROTATE,TWO:Si.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Ge,this._lastTargetPosition=new D,this._quat=new Ge().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $o,this._sphericalDelta=new $o,this._scale=1,this._panOffset=new D,this._rotateStart=new et,this._rotateEnd=new et,this._rotateDelta=new et,this._panStart=new et,this._panEnd=new et,this._panDelta=new et,this._dollyStart=new et,this._dollyEnd=new et,this._dollyDelta=new et,this._dollyDirection=new D,this._mouse=new et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=N0.bind(this),this._onPointerDown=U0.bind(this),this._onPointerUp=k0.bind(this),this._onContextMenu=V0.bind(this),this._onMouseWheel=B0.bind(this),this._onKeyDown=z0.bind(this),this._onTouchStart=G0.bind(this),this._onTouchMove=H0.bind(this),this._onMouseDown=F0.bind(this),this._onMouseMove=O0.bind(this),this._interceptControlDown=W0.bind(this),this._interceptControlUp=X0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ml),this.update(),this.state=oe.NONE}update(t=null){const e=this.object.position;xe.copy(e).sub(this.target),xe.applyQuaternion(this._quat),this._spherical.setFromVector3(xe),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ze:n>Math.PI&&(n-=ze),s<-Math.PI?s+=ze:s>Math.PI&&(s-=ze),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(xe.setFromSpherical(this._spherical),xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=xe.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ks.origin.copy(this.object.position),ks.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ks.direction))<L0?this.object.lookAt(this.target):(yl.setFromNormalAndCoplanarPoint(this.object.up,this.target),ks.intersectPlane(yl,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Wr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wr||this._lastTargetPosition.distanceToSquared(this.target)>Wr?(this.dispatchEvent(Ml),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ze/60*this.autoRotateSpeed*t:ze/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xe.setFromMatrixColumn(e,0),xe.multiplyScalar(-t),this._panOffset.add(xe)}_panUp(t,e){this.screenSpacePanning===!0?xe.setFromMatrixColumn(e,1):(xe.setFromMatrixColumn(e,0),xe.crossVectors(this.object.up,xe)),xe.multiplyScalar(t),this._panOffset.add(xe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;xe.copy(s).sub(this.target);let r=xe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function U0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function N0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function k0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vc),this.state=oe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function F0(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ei.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=oe.DOLLY;break;case Ei.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}break;case Ei.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(io)}function O0(i){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function B0(i){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(i.preventDefault(),this.dispatchEvent(io),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(vc))}function z0(i){this.enabled!==!1&&this._handleKeyDown(i)}function G0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Si.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=oe.TOUCH_ROTATE;break;case Si.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case Si.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=oe.TOUCH_DOLLY_PAN;break;case Si.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(io)}function H0(i){switch(this._trackPointer(i),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=oe.NONE}}function V0(i){this.enabled!==!1&&i.preventDefault()}function W0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function X0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Yi={studio:{position:new D(-.08,1.44,1.98),target:new D(-.02,1.26,-.14)},overShoulder:{position:new D(.04,1.56,.86),target:new D(-.22,1.35,-.22)},macro:{position:new D(-.06,1.4,.36),target:new D(-.22,1.37,-.24)},palette:{position:new D(1.12,1.28,.88),target:new D(.82,.92,.14)},reveal:{position:new D(-.04,1.37,1.32),target:new D(-.04,1.36,-.22)}};class q0{scene;camera;controls;canvasMesh;canvasWidth=.72;canvasHeight=.9;easelGroup;easelBaseRotY=.08;sketchBoardMesh;sketchTexture;sketchWorldCenter=new D(-.92,1.24,.04);paletteGroup;paletteMixCanvas;paletteMixCtx;paletteMixTexture;pigmentPositions;mixWellWorldPos=new D(.8,.88,.16);rinseWorldPos=new D(1.02,.96,.04);ragWorldPos=new D(.98,.88,.25);inkstoneMesh;draftingDividersMesh;pigmentMoundsGroup;sunLight;fillLight;hemiLight;lightShaftGroup;dustPoints;dustPositions;dustSpeeds;windowPaneMat;floorMat;wallMat;trimMat;beamMat;easelWoodMat;easelDarkMat;painterRoomGroup=new ee;calligrapherRoomGroup=new ee;machineRoomGroup=new ee;activePreset="studio";camTransitioning=!1;desiredCamPos=Yi.studio.position.clone();desiredCamTarget=Yi.studio.target.clone();userOrbiting=!1;revealTurn=0;targetRevealTurn=0;_tmpV=new D;_tmpN=new D;_tmpQ=new Ge;constructor(t,e,n){this.scene=new Na,this.scene.background=new Dt("#cfc6b8"),this.scene.fog=new Mi("#d4cbbe",4.5,11.5),this.camera=new Je(n?52:38,window.innerWidth/Math.max(window.innerHeight,1),.08,25),this.camera.position.copy(Yi.studio.position),n&&this.camera.position.set(-.16,1.38,2.52),this.controls=new I0(this.camera,t.domElement),this.controls.target.copy(Yi.studio.target),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.maxDistance=3.6,this.controls.minDistance=.35,this.controls.maxPolarAngle=Math.PI*.56,this.controls.minPolarAngle=Math.PI*.18,this.controls.minAzimuthAngle=-Math.PI*.42,this.controls.maxAzimuthAngle=Math.PI*.48,this.controls.addEventListener("start",()=>{this.userOrbiting=!0,this.camTransitioning=!1}),this.controls.addEventListener("end",()=>{this.userOrbiting=!1}),this.controls.update(),this.hemiLight=new Eu("#f5eee2","#7a6855",.78),this.scene.add(this.hemiLight),this.sunLight=new Wo("#fff0d1",2.45),this.sunLight.position.set(-3.2,2.55,1.55),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=.5,this.sunLight.shadow.camera.far=9,this.sunLight.shadow.camera.left=-2.2,this.sunLight.shadow.camera.right=2.2,this.sunLight.shadow.camera.top=2.4,this.sunLight.shadow.camera.bottom=-1.6,this.sunLight.shadow.bias=-6e-4,this.sunLight.shadow.normalBias=.02,this.scene.add(this.sunLight),this.fillLight=new Wo("#cfe0f5",.78),this.fillLight.position.set(2.2,1.8,2.4),this.scene.add(this.fillLight),this.windowPaneMat=new Ki({color:"#fbf4e4"}),this.lightShaftGroup=new ee,this.buildStudioArchitecture(),this.scene.add(this.lightShaftGroup);const s=n?55:110;this.dustPositions=new Float32Array(s*3),this.dustSpeeds=new Float32Array(s*3);for(let c=0;c<s;c++)this.dustPositions[c*3+0]=-1.75+Math.random()*2.9,this.dustPositions[c*3+1]=.45+Math.random()*2.15,this.dustPositions[c*3+2]=-.95+Math.random()*1.95,this.dustSpeeds[c*3+0]=(Math.random()-.5)*.014,this.dustSpeeds[c*3+1]=.004+Math.random()*.01,this.dustSpeeds[c*3+2]=(Math.random()-.5)*.012;const r=new Fe;r.setAttribute("position",new ln(this.dustPositions,3));const a=new ec({color:"#fff2cc",map:this.createSoftDustTexture(),size:.022,transparent:!0,opacity:.42,depthWrite:!1,blending:Zs});this.dustPoints=new Vh(r,a),this.scene.add(this.dustPoints),this.easelGroup=new ee,this.easelGroup.position.set(-.22,0,-.28),this.easelGroup.rotation.y=this.easelBaseRotY,this.scene.add(this.easelGroup),this.canvasMesh=this.buildHeroEasel(e.surfaceMaterial);const o=document.createElement("canvas");o.width=512,o.height=640;const l=o.getContext("2d");l&&(l.fillStyle="#f6f2e8",l.fillRect(0,0,512,640)),this.sketchTexture=new yn(o),this.sketchTexture.colorSpace=ge,this.sketchBoardMesh=this.buildReferenceSketchEasel(this.sketchTexture),this.paletteMixCanvas=document.createElement("canvas"),this.paletteMixCanvas.width=256,this.paletteMixCanvas.height=256,this.paletteMixCtx=this.paletteMixCanvas.getContext("2d"),this.paletteMixTexture=new yn(this.paletteMixCanvas),this.paletteMixTexture.colorSpace=ge,this.paletteGroup=new ee,this.pigmentMoundsGroup=new ee,this.inkstoneMesh=new ee,this.draftingDividersMesh=new ee,this.pigmentPositions={},this.buildTaboretAndPalette(),this.resetPaletteMixingWell(),this.applyArtistAtmosphere("painter",e)}buildStudioArchitecture(){const t=this.createOakFloorTexture(),e=new Wt({color:"#ffffff",map:t,roughness:.64,metalness:.04});this.floorMat=e;const n=new Q(new Ae(8,8),e);n.rotation.x=-Math.PI/2,n.receiveShadow=!0,this.scene.add(n);const s=this.createLimePlasterTexture(),r=new Wt({color:"#e5ddd0",map:s,roughness:.9,metalness:.01});this.wallMat=r;const a=new Q(new Ae(8,4.8),r);a.position.set(0,2.4,-1.55),a.receiveShadow=!0,this.scene.add(a);const o=new Q(new Ae(8,4.8),r);o.position.set(2.45,2.4,.6),o.rotation.y=-Math.PI/2,o.receiveShadow=!0,this.scene.add(o);const l=new Wt({color:"#6b4f39",roughness:.58});this.trimMat=l;const c=new Q(new Ht(8,.14,.04),l);c.position.set(0,.07,-1.53),c.receiveShadow=!0,this.scene.add(c);const h=new ee;h.position.set(-2.15,0,0),this.scene.add(h);const u=new Q(new Ht(.14,.68,7.6),r);u.position.set(0,.34,.2),u.receiveShadow=!0,h.add(u);const d=new Q(new Ht(.14,1.3,7.6),r);d.position.set(0,3.95,.2),h.add(d);const f=new Q(new Ht(.14,2.65,2.6),r);f.position.set(0,1.98,-2.25),h.add(f);const g=new Q(new Ht(.14,2.65,2.8),r);g.position.set(0,1.98,2.55),h.add(g);const v=new Q(new Ae(2.15,2.65),this.windowPaneMat);v.rotation.y=Math.PI/2,v.position.set(-.08,1.98,.1),h.add(v);const m=new Wt({color:"#2c2926",roughness:.45,metalness:.42});for(const Ct of[-.95,-.25,.45,1.15]){const Y=new Q(new Ht(.06,2.68,.038),m);Y.position.set(0,1.98,Ct),Y.castShadow=!0,h.add(Y)}for(const Ct of[.68,1.55,2.42,3.28]){const Y=new Q(new Ht(.06,.038,2.15),m);Y.position.set(0,Ct,.1),Y.castShadow=!0,h.add(Y)}const p=new Ki({color:"#fff1cc",transparent:!0,opacity:.042,depthWrite:!1,side:un,blending:Zs});this.beamMat=p;for(let Ct=0;Ct<3;Ct++){const Y=new Q(new Ae(3.4,1.85),p);Y.position.set(-.65+Ct*.22,1.55-Ct*.12,-.35+Ct*.34),Y.rotation.y=.28,Y.rotation.z=-.52,this.lightShaftGroup.add(Y)}const x=new Wt({color:"#ede6d8",roughness:.88}),S=new Wt({color:"#b48a5c",roughness:.62}),_=new Q(new Ht(.68,.86,.032),[S,S,S,S,x,S]);_.position.set(-1.35,.43,-1.42),_.rotation.set(-.14,.12,0),_.castShadow=!0,_.receiveShadow=!0,this.painterRoomGroup.add(_);const A=new Q(new Ht(.54,.68,.028),[S,S,S,S,x,S]);A.position.set(-1.26,.34,-1.34),A.rotation.set(-.17,.22,0),A.castShadow=!0,this.painterRoomGroup.add(A),this.scene.add(this.painterRoomGroup);const T=new Wt({color:"#3b2e25",roughness:.56}),w=new Wt({color:"#f3efe3",emissive:"#dfd8c4",emissiveIntensity:.18,roughness:.92}),C=3.2,y=2.45,M=new Q(new Ae(C,y),w);M.position.set(.15,1.38,-1.5),M.receiveShadow=!0,this.calligrapherRoomGroup.add(M);const L=new Q(new Ht(C+.08,.055,.045),T);L.position.set(.15,1.38+y/2,-1.49),this.calligrapherRoomGroup.add(L);const G=L.clone();G.position.y=1.38-y/2,this.calligrapherRoomGroup.add(G);for(let Ct=0;Ct<=8;Ct++){const Y=.15-C/2+Ct/8*C,rt=Ct===0||Ct===4||Ct===8?.042:.016,P=new Q(new Ht(rt,y,.028),T);P.position.set(Y,1.38,-1.49),this.calligrapherRoomGroup.add(P)}for(let Ct=1;Ct<6;Ct++){const Y=1.38-y/2+Ct/6*y,rt=new Q(new Ht(C,.016,.024),T);rt.position.set(.15,Y,-1.49),this.calligrapherRoomGroup.add(rt)}const k=new Wt({color:"#6b6f63",roughness:.86}),B=new Q(new Ht(.42,1.24,.014),k);B.position.set(-1.35,1.62,-1.48),this.calligrapherRoomGroup.add(B);const O=new Q(new Ae(.32,.88),w);O.position.set(-1.35,1.64,-1.47),this.calligrapherRoomGroup.add(O);const z=new Q(new Kt(.014,.014,.48,12),T);z.rotation.z=Math.PI/2,z.position.set(-1.35,2.24,-1.47),this.calligrapherRoomGroup.add(z);const q=z.clone();q.position.y=1,this.calligrapherRoomGroup.add(q);const U=new Q(new Ae(.052,.052),new Ki({color:"#b43528"}));U.position.set(-1.42,1.32,-1.468),this.calligrapherRoomGroup.add(U),this.calligrapherRoomGroup.visible=!1,this.scene.add(this.calligrapherRoomGroup);const J=this.createBlueprintWallTexture(),at=new Wt({map:J,roughness:.72,metalness:.05}),ut=new Wt({color:"#aeb7c2",roughness:.28,metalness:.78}),wt=2.65,zt=1.62,V=new Q(new Ae(wt,zt),at);V.position.set(.16,1.62,-1.5),this.machineRoomGroup.add(V);const j=.032,ht=new Q(new Ht(wt+j*2,j,.036),ut);ht.position.set(.16,1.62+zt/2+j/2,-1.495),this.machineRoomGroup.add(ht);const it=ht.clone();it.position.y=1.62-zt/2-j/2,this.machineRoomGroup.add(it);const Et=new Q(new Ht(j,zt,.036),ut);Et.position.set(.16-wt/2-j/2,1.62,-1.495),this.machineRoomGroup.add(Et);const Lt=Et.clone();Lt.position.x=.16+wt/2+j/2,this.machineRoomGroup.add(Lt);const Rt=new Q(new Ht(6.8,.022,.024),ut);Rt.position.set(0,.72,-1.52),this.machineRoomGroup.add(Rt),this.machineRoomGroup.visible=!1,this.scene.add(this.machineRoomGroup)}createBlueprintWallTexture(){const t=document.createElement("canvas");t.width=512,t.height=320;const e=t.getContext("2d");if(e){e.fillStyle="#1b3559",e.fillRect(0,0,512,320),e.strokeStyle="rgba(182, 212, 248, 0.16)",e.lineWidth=1;for(let s=0;s<=512;s+=16)e.beginPath(),e.moveTo(s,0),e.lineTo(s,320),e.stroke();for(let s=0;s<=320;s+=16)e.beginPath(),e.moveTo(0,s),e.lineTo(512,s),e.stroke();e.strokeStyle="rgba(225, 240, 255, 0.42)",e.lineWidth=1.4,e.strokeRect(24,24,464,272),e.beginPath(),e.arc(165,160,86,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(348,160,62,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(24,160),e.lineTo(488,160),e.moveTo(165,24),e.lineTo(165,296),e.moveTo(348,24),e.lineTo(348,296),e.stroke(),e.strokeStyle="rgba(225, 240, 255, 0.28)",e.beginPath(),e.moveTo(79,246),e.lineTo(251,74),e.moveTo(286,222),e.lineTo(410,98),e.stroke()}const n=new yn(t);return n.colorSpace=ge,n}buildHeroEasel(t){const e=new Wt({color:"#be915f",roughness:.52,metalness:.03}),n=new Wt({color:"#9b7146",roughness:.58});this.easelWoodMat=e,this.easelDarkMat=n;const s=new Wt({color:"#c49d56",roughness:.28,metalness:.85}),r=new Ht(.065,.055,.72),a=new Q(r,e);a.position.set(-.31,.028,.02),a.castShadow=!0,a.receiveShadow=!0,this.easelGroup.add(a);const o=a.clone();o.position.x=.31,this.easelGroup.add(o);const l=new Ht(.68,.05,.065),c=new Q(l,n);c.position.set(0,.05,.26),c.castShadow=!0,this.easelGroup.add(c);const h=c.clone();h.position.z=-.26,this.easelGroup.add(h);const u=new ee;u.position.set(0,.05,.06),u.rotation.x=-.115,this.easelGroup.add(u);const d=new Ht(.05,1.98,.045),f=new Q(d,e);f.position.set(-.27,.99,-.02),f.castShadow=!0,u.add(f);const g=f.clone();g.position.x=.27,u.add(g);const v=new Q(new Ht(.068,2.08,.048),n);v.position.set(0,1.04,-.03),v.castShadow=!0,u.add(v);for(const w of[.36,.82,1.88]){const C=new Q(new Ht(.6,.045,.042),e);C.position.set(0,w,-.02),C.castShadow=!0,u.add(C)}const m=new Q(new Ht(.048,1.56,.045),n);m.position.set(0,.74,-.34),m.rotation.x=-.32,m.castShadow=!0,this.easelGroup.add(m);const p=new Q(new Ht(.8,.042,.095),e);p.position.set(0,.855,.036),p.castShadow=!0,p.receiveShadow=!0,u.add(p);const x=new Q(new Ht(.14,.042,.072),n);x.position.set(0,1.795,.025),u.add(x);for(const w of[-.27,.27]){const C=new Q(new Kt(.014,.014,.06,12),s);C.rotation.x=Math.PI/2,C.position.set(w,.855,.045),u.add(C)}const S=.032,_=new Wt({color:"#e6dfd0",roughness:.88}),A=new Q(new Ht(this.canvasWidth,this.canvasHeight,S),_);A.position.set(0,1.326,.022),A.castShadow=!0,A.receiveShadow=!0,u.add(A);const T=new Q(new Ae(this.canvasWidth,this.canvasHeight),t);return T.name="hero_paint_canvas",T.position.set(0,1.326,.022+S*.5+8e-4),u.add(T),T}buildReferenceSketchEasel(t){const e=new ee;e.position.set(this.sketchWorldCenter.x,0,this.sketchWorldCenter.z),e.rotation.y=.54,this.scene.add(e);const n=new Wt({color:"#ab7e51",roughness:.54}),s=new Wt({color:"#c29c56",roughness:.28,metalness:.86}),r=new Kt(.013,.011,1.05,12),a=new Q(r,n);a.position.set(-.11,.51,.03),a.rotation.z=-.14,a.rotation.x=.06,a.castShadow=!0,e.add(a);const o=new Q(r,n);o.position.set(.11,.51,.03),o.rotation.z=.14,o.rotation.x=.06,o.castShadow=!0,e.add(o);const l=new Q(r,n);l.position.set(0,.51,-.15),l.rotation.x=-.22,l.castShadow=!0,e.add(l);const c=new Q(new Ht(.35,.026,.055),n);c.position.set(0,1.035,.02),c.castShadow=!0,e.add(c);const h=new ee;h.position.set(0,this.sketchWorldCenter.y,.015),h.rotation.x=-.14,e.add(h);const u=new Q(new Ht(.32,.4,.016),n);u.castShadow=!0,u.receiveShadow=!0,h.add(u);const d=new Q(new Ht(.075,.028,.026),s);d.position.set(0,.188,.012),h.add(d);const f=new Wt({map:t,roughness:.88,metalness:0}),g=new Q(new Ae(.28,.35),f);return g.position.set(0,-.005,.01),h.add(g),g}buildTaboretAndPalette(){this.paletteGroup.position.set(.84,0,.14),this.scene.add(this.paletteGroup);const n=new Wt({color:"#5c3c27",roughness:.44,metalness:.05}),s=new Wt({color:"#462c1c",roughness:.38,metalness:.06}),r=new Wt({color:"#c29d56",roughness:.26,metalness:.86}),a=new Q(new Ht(.56,.032,.44),n);a.position.set(0,.84,0),a.castShadow=!0,a.receiveShadow=!0,this.paletteGroup.add(a);const o=new Q(new Ht(.48,.024,.36),n);o.position.set(0,.28,0),o.receiveShadow=!0,this.paletteGroup.add(o);for(const z of[-.23,.23])for(const q of[-.17,.17]){const U=new Q(new Kt(.018,.014,.84,12),n);U.position.set(z,.42,q),U.castShadow=!0,this.paletteGroup.add(U)}const l=new oc;l.absellipse(0,0,.21,.16,0,Math.PI*2,!1,0);const c=new eo(l,{depth:.01,bevelEnabled:!0,bevelThickness:.003,bevelSize:.004,bevelSegments:3}),h=new Q(c,s);h.rotation.x=-Math.PI/2,h.position.set(-.04,.857,.01),h.castShadow=!0,h.receiveShadow=!0,this.paletteGroup.add(h);const u=new Wt({map:this.paletteMixTexture,transparent:!0,roughness:.26,metalness:.04}),d=new Q(new tr(.115,32),u);d.rotation.x=-Math.PI/2,d.position.set(-.04,.871,.02),this.paletteGroup.add(d),this.mixWellWorldPos.set(.84-.04,.875,.14+.02);const f=["titaniumWhite","yellowOchre","cadmiumRed","ultramarine","viridian","burntUmber","ivoryBlack"];f.forEach((z,q)=>{const U=-Math.PI*.86+q/(f.length-1)*Math.PI*1.18,J=-.04+Math.cos(U)*.158,at=.01+Math.sin(U)*.116,ut=new Wt({color:It[z].hex,roughness:.24,metalness:.02}),wt=new Q(new Ze(.019,16,12),ut);wt.scale.set(1.25,.56,.92),wt.rotation.y=-U,wt.position.set(J,.873,at),wt.castShadow=!0,this.pigmentMoundsGroup.add(wt),this.pigmentPositions[z]=new D(.84+J,.884,.14+at)}),this.paletteGroup.add(this.pigmentMoundsGroup);const g=new Wt({color:"#242628",roughness:.58}),v=new Q(new Ht(.16,.022,.22),g);v.position.set(-.04,.878,.01),v.castShadow=!0,this.inkstoneMesh.add(v);const m=new Wt({color:"#0d0e10",roughness:.08,metalness:.12}),p=new Q(new Kt(.055,.055,.004,24),m);p.position.set(-.04,.889,-.02),this.inkstoneMesh.add(p),this.inkstoneMesh.visible=!1,this.paletteGroup.add(this.inkstoneMesh);const x=new Q(new Kt(.003,.001,.17,8),r);x.rotation.z=Math.PI/2-.14,x.position.set(.08,.866,.14),this.draftingDividersMesh.add(x);const S=new Q(new Kt(.003,.001,.17,8),r);S.rotation.z=Math.PI/2+.14,S.position.set(.08,.866,.1),this.draftingDividersMesh.add(S),this.draftingDividersMesh.visible=!1,this.paletteGroup.add(this.draftingDividersMesh);const _=.18,A=-.1,T=new yu({color:"#f2f5f2",roughness:.08,metalness:0,transmission:.72,transparent:!0,opacity:.42}),w=new Q(new Kt(.042,.044,.115,22),T);w.position.set(_,.915,A),w.castShadow=!0,this.paletteGroup.add(w);const C=new Wt({color:"#c9a66b",transparent:!0,opacity:.65,roughness:.12}),y=new Q(new Kt(.038,.04,.072,20),C);y.position.set(_,.896,A),this.paletteGroup.add(y),this.rinseWorldPos.set(.84+_,.96,.14+A);const M=new Wt({color:"#dcd3c0",roughness:.92}),L=new Q(new Ht(.12,.022,.1),M);L.position.set(.16,.868,.11),L.rotation.y=.34,L.castShadow=!0,this.paletteGroup.add(L);const G=new Q(new tr(.026,14),new Wt({color:"#395179",roughness:.78}));G.rotation.x=-Math.PI/2,G.position.set(.155,.88,.115),this.paletteGroup.add(G),this.ragWorldPos.set(.84+.16,.885,.14+.11);const k=new Wt({color:"#ddd4c4",roughness:.42}),B=new Q(new Kt(.036,.032,.11,18),k);B.position.set(.21,.91,-.005),B.castShadow=!0,this.paletteGroup.add(B),["#542620","#2b2824","#c59c5b"].forEach((z,q)=>{const U=new Q(new Kt(.004,.005,.24,8),new Wt({color:z,roughness:.4}));U.position.set(.21+(q-1)*.012,.99,-.005+(q-1)*.008),U.rotation.set(.12*(q-1),0,-.14*(q-1)),this.paletteGroup.add(U)})}resetPaletteMixingWell(){const t=this.paletteMixCtx;if(!t)return;t.clearRect(0,0,256,256);const e=t.createRadialGradient(128,128,10,128,128,118);e.addColorStop(0,"rgba(130, 96, 62, 0.16)"),e.addColorStop(1,"rgba(90, 60, 36, 0)"),t.fillStyle=e,t.fillRect(0,0,256,256),this.paletteMixTexture.needsUpdate=!0}addPaletteSwirl(t){const e=this.paletteMixCtx;if(!e)return;const n=Math.round(t[0]*255),s=Math.round(t[1]*255),r=Math.round(t[2]*255),a=104+Math.random()*48,o=104+Math.random()*48;e.save(),e.strokeStyle=`rgba(${n}, ${s}, ${r}, 0.72)`,e.lineWidth=10+Math.random()*12,e.lineCap="round",e.beginPath();const l=Math.random()*Math.PI*2;for(let c=0;c<=14;c++){const h=l+c*.42,u=6+c*2.4,d=a+Math.cos(h)*u,f=o+Math.sin(h)*u;c===0?e.moveTo(d,f):e.lineTo(d,f)}e.stroke(),e.restore(),this.paletteMixTexture.needsUpdate=!0}updateReferenceSketchCanvas(t){this.sketchTexture&&this.sketchTexture.dispose();const e=new yn(t);e.colorSpace=ge,e.needsUpdate=!0,this.sketchTexture=e;const n=this.sketchBoardMesh.material;n.map=e,n.needsUpdate=!0}applyArtistAtmosphere(t,e){this.painterRoomGroup.visible=t==="painter",this.calligrapherRoomGroup.visible=t==="calligrapher",this.machineRoomGroup.visible=t==="machine",t==="painter"?(this.scene.background=new Dt("#cfc6b8"),this.scene.fog instanceof Mi&&this.scene.fog.color.set("#d4cbbe"),this.wallMat.color.set("#e5ddd0"),this.floorMat.color.set("#ffffff"),this.trimMat.color.set("#6b4f39"),this.easelWoodMat.color.set("#be915f"),this.easelWoodMat.metalness=.03,this.easelDarkMat.color.set("#9b7146"),this.beamMat.color.set("#fff1cc"),this.sunLight.color.set("#fff0d1"),this.sunLight.intensity=2.45,this.sunLight.position.set(-3.2,2.55,1.55),this.fillLight.color.set("#cfe0f5"),this.fillLight.intensity=.78,this.hemiLight.color.set("#f5eee2"),this.hemiLight.groundColor.set("#7a6855"),this.windowPaneMat.color.set("#fbf4e4"),this.lightShaftGroup.visible=!0,this.pigmentMoundsGroup.visible=!0,this.inkstoneMesh.visible=!1,this.draftingDividersMesh.visible=!1,e.setLighting(this.sunLight.position.clone().normalize(),new Dt("#fff1d4").multiplyScalar(1.22),this.fillLight.position.clone().normalize(),new Dt("#cedcf2").multiplyScalar(.55),new Dt("#eae0d0").multiplyScalar(.56))):t==="calligrapher"?(this.scene.background=new Dt("#bcc2b6"),this.scene.fog instanceof Mi&&this.scene.fog.color.set("#c4c9be"),this.wallMat.color.set("#cdd3c6"),this.floorMat.color.set("#6a5a4a"),this.trimMat.color.set("#2b221c"),this.easelWoodMat.color.set("#46382e"),this.easelWoodMat.metalness=.05,this.easelDarkMat.color.set("#2c221c"),this.beamMat.color.set("#e6f2ec"),this.sunLight.color.set("#eef4f0"),this.sunLight.intensity=2.2,this.sunLight.position.set(-2.6,2.9,1.8),this.fillLight.color.set("#dce5e1"),this.fillLight.intensity=.85,this.hemiLight.color.set("#eef2ec"),this.hemiLight.groundColor.set("#58544b"),this.windowPaneMat.color.set("#f2f6f3"),this.lightShaftGroup.visible=!0,this.pigmentMoundsGroup.visible=!1,this.inkstoneMesh.visible=!0,this.draftingDividersMesh.visible=!1,e.setLighting(this.sunLight.position.clone().normalize(),new Dt("#f4f7f5").multiplyScalar(1.12),this.fillLight.position.clone().normalize(),new Dt("#d7e3df").multiplyScalar(.62),new Dt("#e6e8e0").multiplyScalar(.6))):(this.scene.background=new Dt("#b6c3d2"),this.scene.fog instanceof Mi&&this.scene.fog.color.set("#bcc8d6"),this.wallMat.color.set("#c0ccd9"),this.floorMat.color.set("#b4bec8"),this.trimMat.color.set("#2c3542"),this.easelWoodMat.color.set("#3d4654"),this.easelWoodMat.metalness=.42,this.easelDarkMat.color.set("#272e38"),this.beamMat.color.set("#d2e6ff"),this.sunLight.color.set("#f2f7ff"),this.sunLight.intensity=2.35,this.sunLight.position.set(-3,2.75,1.85),this.fillLight.color.set("#b8d2f7"),this.fillLight.intensity=.94,this.hemiLight.color.set("#eff5fc"),this.hemiLight.groundColor.set("#636d7a"),this.windowPaneMat.color.set("#f2f7ff"),this.lightShaftGroup.visible=!0,this.pigmentMoundsGroup.visible=!0,this.inkstoneMesh.visible=!1,this.draftingDividersMesh.visible=!0,e.setLighting(this.sunLight.position.clone().normalize(),new Dt("#f5f8ff").multiplyScalar(1.16),this.fillLight.position.clone().normalize(),new Dt("#bfd4f2").multiplyScalar(.64),new Dt("#e5eaf2").multiplyScalar(.58)))}getPigmentWorldPos(t){return(this.pigmentPositions[t]||this.mixWellWorldPos).clone()}getMixWellWorldPos(){return this.mixWellWorldPos.clone()}getRinseWorldPos(){return this.rinseWorldPos.clone()}getRagWorldPos(){return this.ragWorldPos.clone()}canvasUvToWorld(t,e,n=0,s=new D){this.canvasMesh.updateWorldMatrix(!0,!1);const r=(t-.5)*this.canvasWidth,a=(e-.5)*this.canvasHeight;return s.set(r,a,n),this.canvasMesh.localToWorld(s)}getCanvasNormalWorld(t=new D){return this.canvasMesh.updateWorldMatrix(!0,!1),this.canvasMesh.getWorldQuaternion(this._tmpQ),t.set(0,0,1).applyQuaternion(this._tmpQ).normalize()}getCanvasRightWorld(t=new D){return this.canvasMesh.updateWorldMatrix(!0,!1),this.canvasMesh.getWorldQuaternion(this._tmpQ),t.set(1,0,0).applyQuaternion(this._tmpQ).normalize()}setCameraPreset(t,e=!1){this.activePreset=t;const n=Yi[t];this.desiredCamPos.copy(n.position),this.desiredCamTarget.copy(n.target),t==="studio"&&window.innerWidth<=768&&(this.desiredCamPos.set(-.18,1.38,2.58),this.desiredCamTarget.set(-.18,1.3,-.18)),e?(this.camera.position.copy(this.desiredCamPos),this.controls.target.copy(this.desiredCamTarget),this.controls.update(),this.camTransitioning=!1):this.camTransitioning=!0}getActivePreset(){return this.activePreset}setRevealFraming(t){this.targetRevealTurn=t?1:0}update(t,e){if(this.revealTurn+=(this.targetRevealTurn-this.revealTurn)*Math.min(1,t*2.5),this.easelGroup.rotation.y=this.easelBaseRotY*(1-this.revealTurn),this.camTransitioning&&!this.userOrbiting){const n=Math.min(1,t*(e?5:3.8));this.camera.position.lerp(this.desiredCamPos,n),this.controls.target.lerp(this.desiredCamTarget,n),this.camera.position.distanceTo(this.desiredCamPos)<.004&&this.controls.target.distanceTo(this.desiredCamTarget)<.004&&(this.camTransitioning=!1)}if(this.controls.update(),!e){const n=this.dustPoints.geometry.getAttribute("position");for(let s=0;s<this.dustPositions.length;s+=3)this.dustPositions[s]+=this.dustSpeeds[s]*t,this.dustPositions[s+1]+=this.dustSpeeds[s+1]*t,this.dustPositions[s+2]+=this.dustSpeeds[s+2]*t,this.dustPositions[s+1]>2.65&&(this.dustPositions[s+1]=.45);n.needsUpdate=!0}}resize(t,e){const n=t<=768;this.camera.fov=n?48:38,this.camera.aspect=t/Math.max(e,1),this.camera.updateProjectionMatrix()}createOakFloorTexture(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(e){e.fillStyle="#8b6848",e.fillRect(0,0,512,512);const s=8,r=512/s;for(let a=0;a<s;a++){const o=.9+a*37%19*.01;e.fillStyle=`rgb(${Math.round(140*o)}, ${Math.round(104*o)}, ${Math.round(72*o)})`,e.fillRect(a*r+1,0,r-2,512),e.strokeStyle="rgba(54, 34, 20, 0.14)",e.lineWidth=1;for(let l=0;l<10;l++){const c=a*r+4+l/10*(r-8);e.beginPath(),e.moveTo(c,0),e.bezierCurveTo(c+3,170,c-3,340,c,512),e.stroke()}e.fillStyle="rgba(42, 27, 16, 0.48)",e.fillRect(a*r,0,2,512)}}const n=new yn(t);return n.wrapS=bn,n.wrapT=bn,n.repeat.set(3.5,3.5),n.colorSpace=ge,n}createLimePlasterTexture(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(e){const s=e.createLinearGradient(0,0,512,512);s.addColorStop(0,"#ebe3d5"),s.addColorStop(.55,"#e0d6c6"),s.addColorStop(1,"#d5cab9"),e.fillStyle=s,e.fillRect(0,0,512,512);for(let r=0;r<90;r++){const a=r*137%512,o=r*211%512,l=65+r%75,c=e.createRadialGradient(a,o,4,a,o,l);c.addColorStop(0,r%2===0?"rgba(255, 251, 244, 0.06)":"rgba(138, 122, 102, 0.055)"),c.addColorStop(1,"rgba(224, 214, 198, 0)"),e.fillStyle=c,e.fillRect(a-l,o-l,l*2,l*2)}}const n=new yn(t);return n.wrapS=bn,n.wrapT=bn,n.repeat.set(1.5,1.5),n.colorSpace=ge,n}createSoftDustTexture(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d");if(e){const n=e.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,"rgba(255, 250, 232, 1)"),n.addColorStop(.35,"rgba(255, 244, 212, 0.65)"),n.addColorStop(1,"rgba(255, 240, 200, 0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}return new yn(t)}}const Xr=new D,Sn=new D,In=new D,bl=new D,qr=new D;new D(0,-1,0);const Y0=new D,$0=new D,Fs=new le,$i=new D,Os=new D;function Tl(i,t,e,n,s,r,a,o,l){Xr.subVectors(t,i);let c=Xr.length();const h=Math.abs(n-s)+.03,u=n+s-.008;c<1e-5?(Sn.set(0,-1,0),c=h):Sn.copy(Xr).divideScalar(c);const d=Math.max(h,Math.min(u,c));a.copy(i).addScaledVector(Sn,d);const f=(n*n+d*d-s*s)/(2*n*d),g=Math.max(-.999,Math.min(.999,f)),v=Math.sqrt(Math.max(0,1-g*g));In.subVectors(e,i),In.addScaledVector(Sn,-In.dot(Sn)),In.lengthSq()<1e-6&&(In.set(.3,-.8,.5),In.addScaledVector(Sn,-In.dot(Sn))),qr.copy(In).normalize(),r.copy(i).addScaledVector(Sn,n*g).addScaledVector(qr,n*v),bl.crossVectors(Sn,qr).normalize(),$i.copy(bl);const m=Y0.subVectors(r,i).normalize().clone().negate();Os.crossVectors($i,m).normalize(),Fs.makeBasis($i,m,Os),o.setFromRotationMatrix(Fs);const p=$0.subVectors(a,r).normalize().clone().negate();Os.crossVectors($i,p).normalize(),Fs.makeBasis($i,p,Os),l.setFromRotationMatrix(Fs)}function vi(i){const t=Math.max(0,Math.min(1,i));return t*t*t*(10+t*(-15+6*t))}function _i(i,t,e,n,s,r){const a=Math.max(0,Math.min(1,s)),o=a*a,l=o*a,c=2*l-3*o+1,h=l-2*o+a,u=-2*l+3*o,d=l-o;return r.set(0,0,0).addScaledVector(i,c).addScaledVector(t,h).addScaledVector(e,u).addScaledVector(n,d)}class j0{anchors;upperArmLength=.41;forearmLength=.39;toolGripToTip=.28;activeTool="filbert";toolMeshes;bristleTipMaterials=[];bristleMeshes=[];handFingersGroup;woodTex;bodyMat;baseMat;jointMat;accentMat;baseRootPos=new D(.42,0,.34);currentRootPos=new D(.42,0,.34);currentStepBack=0;currentLeanX=0;currentLeanZ=0;currentTorsoYaw=0;baseRootYaw=-2.38;_shoulderWorld=new D;_poleWorld=new D;_desiredPoleWorld=new D;_smoothedPoleInitialized=!1;_elbowWorld=new D;_clampedWristWorld=new D;_upperQuat=new Ge;_lowerQuat=new Ge;_invParentQuat=new Ge;_headWorldPos=new D;_lookMat=new le;_targetHeadQuat=new Ge;_smoothedHeadQuat=new Ge;_shaftDir=new D;_wristTarget=new D;_localWrist=new D;_localElbow=new D;_localPole=new D;_toolWorldQuat=new Ge;_wristMat=new le;_wristX=new D;_wristZ=new D;_forearmDir=new D;_localUp=new D(0,1,0);_tipActual=new D;loadedColor=new Dt("#28457e");currentSplay=0;constructor(){const t=new ee;t.name="artist_root",t.position.copy(this.baseRootPos),t.rotation.y=this.baseRootYaw;const e=new Se;e.name="lookTarget",e.position.set(-.22,1.38,-.22),this.woodTex=this.createTurnedWoodTexture();const n=new Wt({color:"#cfa97c",map:this.woodTex,roughness:.44,metalness:.03}),s=new Wt({color:"#5a3b26",map:this.woodTex,roughness:.48,metalness:.04}),r=new Wt({color:"#ede7dc",roughness:.34,metalness:.04}),a=new Wt({color:"#c29e58",roughness:.28,metalness:.86});this.bodyMat=n,this.baseMat=s,this.jointMat=r,this.accentMat=a;const o=new Q(new Kt(.16,.2,.042,32),s);o.position.y=.021,o.castShadow=!0,o.receiveShadow=!0,t.add(o);const l=new Q(new bi(.155,.007,12,32),a);l.rotation.x=Math.PI/2,l.position.y=.044,t.add(l);const c=new Q(new Kt(.02,.028,.92,20),a);c.position.y=.5,c.castShadow=!0,t.add(c);const h=new Q(new Kt(.086,.072,.125,24),n);h.position.y=.96,h.scale.set(1.12,1,.74),h.castShadow=!0,t.add(h);const u=new Q(new Ze(.056,22,18),r);u.position.y=1.055,u.castShadow=!0,t.add(u);const d=new ee;d.name="torso",d.position.set(0,1.08,0),t.add(d);const f=new to([new et(.052,0),new et(.082,.09),new et(.122,.23),new et(.128,.34),new et(.104,.42),new et(.048,.45)],28),g=new Q(f,n);g.scale.set(1.18,1,.7),g.castShadow=!0,g.receiveShadow=!0,d.add(g);const v=new Q(new Ht(.009,.24,.009),a);v.position.set(0,.26,.086),d.add(v);const m=new Q(new Kt(.014,.014,.34,16),a);m.rotation.z=Math.PI/2,m.position.set(0,.38,0),d.add(m);const p=new Q(new Ze(.038,20,16),r);p.position.set(0,.465,0),d.add(p);const x=new ee;x.name="head",x.position.set(0,.5,0),d.add(x);const S=new Q(new Kt(.028,.034,.072,18),n);S.position.y=.03,x.add(S);const _=new Q(new Ze(.088,28,24),n);_.scale.set(.82,1.15,.92),_.position.set(0,.14,.008),_.castShadow=!0,_.receiveShadow=!0,x.add(_);const A=new Q(new bi(.081,.0032,10,32,Math.PI*.9),a);A.rotation.y=Math.PI/2,A.rotation.z=-Math.PI*.45,A.position.set(0,.14,.011),x.add(A);const T=new Q(new bi(.073,.0032,10,28,Math.PI*.8),a);T.rotation.x=Math.PI/2,T.rotation.z=-Math.PI*.4,T.position.set(0,.158,.014),x.add(T);const w=new Q(new Kt(.009,.009,.012,14),a);w.rotation.z=Math.PI/2,w.position.set(-.073,.14,0),x.add(w);const C=w.clone();C.position.x=.073,x.add(C);const y=new ee;y.name="shoulderR",y.position.set(-.2,.38,0),d.add(y);const M=new Q(new Ze(.048,20,18),r);M.castShadow=!0,y.add(M);const L=new Q(new bi(.049,.006,10,20),a);L.rotation.y=Math.PI/2,L.position.copy(y.position),d.add(L);const G=new Q(new Kt(.036,.028,this.upperArmLength-.05,18),n);G.position.y=-this.upperArmLength*.5,G.castShadow=!0,y.add(G);const k=new ee;k.name="elbowR",k.position.set(0,-this.upperArmLength,0),y.add(k);const B=new Q(new Ze(.034,18,16),r);B.castShadow=!0,k.add(B);const O=new Q(new Kt(.008,.008,.082,12),a);O.rotation.z=Math.PI/2,k.add(O);const z=new Q(new Kt(.03,.022,this.forearmLength-.04,18),n);z.position.y=-this.forearmLength*.5,z.castShadow=!0,k.add(z);const q=new Q(new Kt(.024,.025,.022,16),a);q.position.y=-this.forearmLength+.028,k.add(q);const U=new ee;U.name="wristR",U.position.set(0,-this.forearmLength,0),k.add(U);const J=new Q(new Ze(.025,16,14),r);U.add(J);const at=new Q(new Ht(.048,.06,.022),n);at.position.set(0,-.036,.012),at.castShadow=!0,U.add(at),this.handFingersGroup=new ee,this.handFingersGroup.position.set(0,-.06,.014),U.add(this.handFingersGroup),[-.016,-.005,.006,.017].forEach((Y,rt)=>{const P=new Q(new Ze(.0062,8,8),r);P.position.set(Y,0,0),this.handFingersGroup.add(P);const At=new Q(new Kt(.006,.0052,.026,10),n);At.position.set(Y,-.01,-.006),At.rotation.x=.45+rt*.04,this.handFingersGroup.add(At);const st=new Q(new Kt(.005,.0042,.022,10),n);st.position.set(Y,-.02,-.016),st.rotation.x=1.05+rt*.04,this.handFingersGroup.add(st)});const wt=new Q(new Kt(.0068,.0056,.036,10),n);wt.position.set(.022,-.008,-.006),wt.rotation.set(.55,0,.35),this.handFingersGroup.add(wt);const zt=new ee;zt.name="gripSocket",zt.position.set(0,-.065,0),U.add(zt),this.toolMeshes=this.buildStudioTools(s,n,a),Object.keys(this.toolMeshes).forEach(Y=>{zt.add(this.toolMeshes[Y])}),this.setTool("filbert");const V=new ee;V.name="shoulderL",V.position.set(.2,.38,0),V.rotation.set(.18,0,.22),d.add(V);const j=new Q(new Ze(.048,20,18),r);V.add(j);const ht=new Q(new Kt(.036,.028,.3,18),n);ht.position.y=-.15,ht.castShadow=!0,V.add(ht);const it=new ee;it.name="elbowL",it.position.set(0,-.3,0),it.rotation.set(-.62,0,-.25),V.add(it);const Et=new Q(new Ze(.034,18,16),r);it.add(Et);const Lt=new Q(new Kt(.029,.022,.27,18),n);Lt.position.y=-.135,Lt.castShadow=!0,it.add(Lt);const Rt=new ee;Rt.name="wristL",Rt.position.set(0,-.27,0),it.add(Rt);const Ct=new Q(new Ht(.048,.065,.022),n);Ct.position.y=-.035,Rt.add(Ct),this.anchors={root:t,torso:d,head:x,shoulderR:y,elbowR:k,wristR:U,gripSocket:zt,lookTarget:e,shoulderL:V,elbowL:it,wristL:Rt}}buildStudioTools(t,e,n){const s=-this.toolGripToTip,r=(C,y,M,L,G)=>{const k=new ee,B=new Wt({color:C,roughness:.32,metalness:.08}),O=.28,z=new Q(new Kt(y*.55,y,O,14),B);z.position.y=s+M+.038+O*.5,z.castShadow=!0,k.add(z);const q=new Q(new Kt(y*1.05,L*1.02,.042,16),n);q.position.y=s+M+.02,k.add(q);const U=new Wt({color:"#dfd5c3",roughness:.72,metalness:.02});this.bristleTipMaterials.push(U);const J=new Q(new er(L,M,14),U);return J.rotation.x=Math.PI,J.position.y=s+M*.5,J.scale.set(1,1,G),J.castShadow=!0,k.add(J),this.bristleMeshes.push(J),k},a=r("#4c211d",.0085,.042,.011,.55),o=r("#1e1d1c",.0065,.034,.0065,1),l=r("#c49c5a",.0095,.05,.0115,1),c=new ee,h=new Q(new Kt(.006,.007,.19,12),n);h.position.y=s+.055+.095,c.add(h);const u=new Wt({color:"#1b1a18",roughness:.94}),d=new Q(new Kt(.0052,.0046,.065,10),u);d.position.y=s+.0325,c.add(d);const f=new ee,g=new Q(new Kt(.008,.01,.14,12),t);g.position.y=s+.15,f.add(g);const v=new Wt({color:"#cfd5dc",roughness:.22,metalness:.92}),m=new Q(new Ht(.015,.075,.0022),v);m.position.y=s+.038,f.add(m);const p=new Wt({color:"#e6c278",roughness:.35});this.bristleTipMaterials.push(p);const x=new Q(new Ht(.014,.022,.004),p);x.position.set(0,s+.011,.0015),f.add(x);const S=new ee,_=new Q(new Kt(.0055,.0055,.21,6),n);_.position.y=s+.032+.105,S.add(_);const A=new Wt({color:"#2c3d59",roughness:.35,metalness:.65}),T=new Q(new er(.0055,.032,12),A);T.rotation.x=Math.PI,T.position.y=s+.016,S.add(T);const w=new Q(new Kt(.0078,.0078,.025,12),e);return w.position.y=s+.11,c.add(w),{charcoal:c,filbert:a,sable:o,knife:f,bamboo:l,silverpoint:S}}setTool(t){this.activeTool!==t&&(this.activeTool=t,Object.keys(this.toolMeshes).forEach(e=>{this.toolMeshes[e].visible=e===t}))}applyArtistAppearance(t){t==="calligrapher"?(this.bodyMat.color.set("#382e29"),this.bodyMat.map=this.woodTex,this.bodyMat.roughness=.32,this.bodyMat.metalness=.05,this.baseMat.color.set("#221d1a"),this.baseMat.map=this.woodTex,this.jointMat.color.set("#dce2d7"),this.jointMat.roughness=.28,this.jointMat.metalness=.04,this.accentMat.color.set("#a83228"),this.accentMat.roughness=.34,this.accentMat.metalness=.28,this.setTool("bamboo")):t==="machine"?(this.bodyMat.color.set("#bcc4ce"),this.bodyMat.map=null,this.bodyMat.roughness=.24,this.bodyMat.metalness=.68,this.baseMat.color.set("#38404c"),this.baseMat.map=null,this.jointMat.color.set("#22262e"),this.jointMat.roughness=.42,this.jointMat.metalness=.22,this.accentMat.color.set("#2e62a8"),this.accentMat.roughness=.24,this.accentMat.metalness=.78,this.setTool("silverpoint")):(this.bodyMat.color.set("#cfa97c"),this.bodyMat.map=this.woodTex,this.bodyMat.roughness=.44,this.bodyMat.metalness=.03,this.baseMat.color.set("#5a3b26"),this.baseMat.map=this.woodTex,this.jointMat.color.set("#ede7dc"),this.jointMat.roughness=.34,this.jointMat.metalness=.04,this.accentMat.color.set("#c29e58"),this.accentMat.roughness=.28,this.accentMat.metalness=.86,this.setTool("filbert")),this.bodyMat.needsUpdate=!0,this.baseMat.needsUpdate=!0,this.jointMat.needsUpdate=!0,this.accentMat.needsUpdate=!0}setLoadedPigment(t,e){const a=Math.max(.15,Math.min(1,e));this.loadedColor.setRGB(.84*(1-a)+t[0]*a,.79*(1-a)+t[1]*a,.7*(1-a)+t[2]*a);for(const o of this.bristleTipMaterials)o.color.copy(this.loadedColor),o.roughness=.72-a*.36}setStepBackOffset(t,e){this.currentStepBack+=(t-this.currentStepBack)*Math.min(1,e*3.5)}updatePose(t,e,n,s,r,a,o){const l=Math.max(.001,Math.min(e,.06)),c=Math.max(-.22,Math.min(.1,(s.x-.12)*.3)),h=Math.max(-.1,Math.min(.05,(s.z-0)*.16)),u=Math.max(-.3,Math.min(.36,(.18-s.x)*.42)),d=Math.min(1,l*4.2);this.currentLeanX+=(c-this.currentLeanX)*d,this.currentLeanZ+=(h-this.currentLeanZ)*d,this.currentTorsoYaw+=(u-this.currentTorsoYaw)*d,this.currentRootPos.set(this.baseRootPos.x+this.currentLeanX+this.currentStepBack*.14,this.baseRootPos.y,this.baseRootPos.z+this.currentLeanZ+this.currentStepBack*.34),this.anchors.root.position.copy(this.currentRootPos),this.anchors.root.rotation.y=this.baseRootYaw;const f=n?.002:.007,g=Math.sin(t*1.45)*f,v=n?0:Math.sin(t*.62)*.014;this.anchors.torso.position.y=1.08+g,this.anchors.torso.rotation.y=this.currentTorsoYaw,this.anchors.torso.rotation.z=v,this.anchors.torso.rotation.x=.04+Math.sin(t*.9)*(n?.003:.01),this.anchors.shoulderL.rotation.x=.16+Math.sin(t*.75)*(n?.01:.035),this.anchors.shoulderL.rotation.z=.18,this.anchors.root.updateMatrixWorld(!0),this.anchors.lookTarget.position.copy(a),this.anchors.head.getWorldPosition(this._headWorldPos),this._lookMat.lookAt(a,this._headWorldPos,this._localUp),this._targetHeadQuat.setFromRotationMatrix(this._lookMat),this.anchors.torso.getWorldQuaternion(this._invParentQuat).invert(),this._targetHeadQuat.premultiply(this._invParentQuat),this._smoothedHeadQuat.slerp(this._targetHeadQuat,Math.min(1,l*(n?2.5:5.5))),this.anchors.head.quaternion.copy(this._smoothedHeadQuat),this._shaftDir.copy(r).normalize();const m=this.toolGripToTip+.065;if(this._wristTarget.copy(s).addScaledVector(this._shaftDir,m),this._localWrist.copy(this._wristTarget),this.anchors.torso.worldToLocal(this._localWrist),this._localWrist.y>-.28&&this._localWrist.y<.58){const U=this._localWrist.x*this._localWrist.x+this._localWrist.z*this._localWrist.z,J=.24;if(U<J*J){if(U<1e-4)this._localWrist.x=-.15,this._localWrist.z=.19;else{const at=Math.sqrt(U);this._localWrist.x=this._localWrist.x/at*J,this._localWrist.z=Math.max(.14,this._localWrist.z/at*J)}this._wristTarget.copy(this._localWrist),this.anchors.torso.localToWorld(this._wristTarget)}}const p=Math.max(0,Math.min(1,(.18-this._localWrist.z)/.24)),x=Math.max(0,Math.min(1,(this._localWrist.x+.12)/.42))*(1-p),S=-.46+x*.12,_=-.18-x*.06,A=.24+x*.36;this._localPole.set(S+(-.65-S)*p,_+(-.32-_)*p,A+(-.1-A)*p),this._desiredPoleWorld.copy(this._localPole),this.anchors.torso.localToWorld(this._desiredPoleWorld),this._smoothedPoleInitialized?this._poleWorld.lerp(this._desiredPoleWorld,Math.min(1,l*10)):(this._poleWorld.copy(this._desiredPoleWorld),this._smoothedPoleInitialized=!0),this.anchors.shoulderR.getWorldPosition(this._shoulderWorld),Tl(this._shoulderWorld,this._wristTarget,this._poleWorld,this.upperArmLength,this.forearmLength,this._elbowWorld,this._clampedWristWorld,this._upperQuat,this._lowerQuat),this._localElbow.copy(this._elbowWorld),this.anchors.torso.worldToLocal(this._localElbow);const y=(-.2+this._localElbow.x)*.5,M=(0+this._localElbow.z)*.5,L=(this._localElbow.x+this._localWrist.x)*.5,G=(this._localElbow.z+this._localWrist.z)*.5,k=Math.hypot(this._localElbow.x,this._localElbow.z),B=Math.hypot(y,M),O=Math.hypot(L,G);(this._localElbow.y>-.25&&this._localElbow.y<.55&&k<.26||B<.185||O<.185||this._localElbow.x>-.14&&this._localElbow.z<.24)&&(p>.5?this._localPole.set(-.82,-.22,.08):this._localPole.set(-.56,-.14,.62),this._desiredPoleWorld.copy(this._localPole),this.anchors.torso.localToWorld(this._desiredPoleWorld),this._poleWorld.copy(this._desiredPoleWorld),Tl(this._shoulderWorld,this._wristTarget,this._poleWorld,this.upperArmLength,this.forearmLength,this._elbowWorld,this._clampedWristWorld,this._upperQuat,this._lowerQuat)),this.anchors.torso.getWorldQuaternion(this._invParentQuat).invert(),this.anchors.shoulderR.quaternion.copy(this._invParentQuat).multiply(this._upperQuat),this.anchors.shoulderR.updateMatrixWorld(!0),this.anchors.shoulderR.getWorldQuaternion(this._invParentQuat).invert(),this.anchors.elbowR.quaternion.copy(this._invParentQuat).multiply(this._lowerQuat),this.anchors.elbowR.updateMatrixWorld(!0),this._forearmDir.subVectors(this._clampedWristWorld,this._elbowWorld),this._forearmDir.lengthSq()<1e-5&&this._forearmDir.set(-.7,-.2,-.7),this._forearmDir.normalize(),this._wristX.crossVectors(this._shaftDir,this._forearmDir),this._wristX.lengthSq()<.04&&this._wristX.crossVectors(this._shaftDir,this._localUp),this._wristX.lengthSq()<1e-5?this._wristX.set(1,0,0):this._wristX.normalize(),this._wristZ.crossVectors(this._wristX,this._shaftDir).normalize(),this._wristMat.makeBasis(this._wristX,this._shaftDir,this._wristZ),this._toolWorldQuat.setFromRotationMatrix(this._wristMat),this.anchors.elbowR.getWorldQuaternion(this._invParentQuat).invert(),this.anchors.wristR.quaternion.copy(this._invParentQuat).multiply(this._toolWorldQuat);const q=Math.max(0,Math.min(1,o))*.26;this.currentSplay+=(q-this.currentSplay)*Math.min(1,l*16);for(const U of this.bristleMeshes)U.scale.x=1+this.currentSplay,U.scale.y=1-this.currentSplay*.28;return this.anchors.wristR.updateMatrixWorld(!0),this._tipActual.set(0,-this.toolGripToTip,0),this.anchors.gripSocket.localToWorld(this._tipActual),this._tipActual}attachExternalAvatar(t){const e=t.getObjectByName("torso"),n=t.getObjectByName("head"),s=t.getObjectByName("gripSocket");return!e||!n||!s?!1:(this.anchors.root.clear(),this.anchors.root.add(t),!0)}createTurnedWoodTexture(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(e){e.fillStyle="#d3b289",e.fillRect(0,0,256,256);for(let s=0;s<64;s++){const r=s/64*256;e.strokeStyle=s%2===0?"rgba(138, 96, 54, 0.14)":"rgba(245, 232, 208, 0.12)",e.lineWidth=2+s%3,e.beginPath(),e.moveTo(0,r),e.bezierCurveTo(85,r+Math.sin(s)*6,170,r-Math.cos(s)*6,256,r),e.stroke()}}const n=new yn(t);return n.wrapS=bn,n.wrapT=bn,n.colorSpace=ge,n}}class Z0{rig;studio;paintEngine;audio;mode="painter";pace="studio";paused=!1;behavior="idle";stage="idle";queue=[];cursor=0;activeStroke=null;pendingInterventionStrokes=[];stateTimer=0;stateDuration=1;elapsedSeconds=0;lastStageNum=0;currentTip=new D(.32,1.15,.16);trajStart=new D(.32,1.15,.16);trajEnd=new D(.32,1.15,.16);trajTan0=new D;trajTan1=new D;currentShaftDir=new D(.28,.18,.94).normalize();targetShaftDir=new D(.28,.18,.94).normalize();currentGaze=new D(-.18,1.38,-.22);targetGaze=new D(-.18,1.38,-.22);strokeLengths=[];strokeTotalLen=.1;strokeDist=0;lastStampDist=-1;lastStampU=.5;lastStampV=.5;currentPaintLoad=1;currentPressure=0;strokeSeed=.1;activeTool="filbert";capillaryTimer=0;onStageChange;onComplete;onInterventionAcknowledged;_canvasNormal=new D;_canvasRight=new D;_tmpTip=new D;_prevTip=new D;constructor(t,e,n,s){this.rig=t,this.studio=e,this.paintEngine=n,this.audio=s,this.setIdlePose()}setMode(t){this.mode=t;const e=t==="calligrapher"?"bamboo":t==="machine"?"silverpoint":"filbert";this.activeTool=e,this.rig.setTool(e)}setPace(t){this.pace=t}setPaused(t){this.paused=t,t&&this.audio.updateBrushContact(!1,0,0,0,0,this.activeTool)}isPaused(){return this.paused}getBehavior(){return this.behavior}getStage(){return this.stage}getStatus(){const t=this.queue.length,e=Math.min(this.cursor,t);return{behavior:this.behavior,stage:this.stage,completedStrokes:e,totalStrokes:t,progress:t>0?e/t:0,elapsedSeconds:this.elapsedSeconds,activeTool:this.activeTool,paused:this.paused,brushInContact:this.behavior==="painting"}}setIdlePose(){this.behavior="idle",this.setStage("idle"),this.queue=[],this.cursor=0,this.activeStroke=null,this.pendingInterventionStrokes=[],this.elapsedSeconds=0,this.studio.setRevealFraming(!1),this.currentTip.set(.32,1.12,.16),this.targetGaze.set(-.18,1.38,-.22)}beginObservationBeat(t){this.mode=t,this.paused=!1,this.queue=[],this.cursor=0,this.activeStroke=null,this.pendingInterventionStrokes=[],this.elapsedSeconds=0,this.lastStageNum=0,this.studio.setRevealFraming(!1);const e=t==="calligrapher"?"bamboo":t==="machine"?"silverpoint":"charcoal";this.activeTool=e,this.rig.setTool(e),this.behavior="observing",this.stateTimer=0,this.stateDuration=2.1,this.setStage("observing"),this.targetGaze.copy(this.studio.sketchWorldCenter),this.beginTrajectoryTo(this.studio.getMixWellWorldPos().add(new D(-.08,.16,.04)),1.1)}startCommissionPlan(t){this.queue=t.slice(),this.cursor=0,this.activeStroke=null,this.lastStageNum=0,this.behavior!=="observing"&&(this.beginObservationBeat(this.mode),this.stateDuration=1.4)}queueIntervention(t){t.length!==0&&(this.pendingInterventionStrokes.push(...t),(this.behavior==="complete"||this.behavior==="idle")&&(this.studio.setRevealFraming(!1),this.flushInterventionIntoQueue()))}runSignatureStrokes(t){t.length!==0&&(this.studio.setRevealFraming(!1),this.queue.push(...t),this.paused=!1,this.advanceToNextStroke())}fastForwardTo(t){let n=0;const s=9e3;for(;n++<s&&(this.update(.055,n*.055,!1),!(t==="palette"&&(this.behavior==="dipping"||this.behavior==="mixing")||t==="stage1"&&this.stage==="charcoal"&&this.cursor>=Math.min(4,Math.max(2,this.queue.length))||t==="mid"&&(this.stage==="modeling"||this.stage==="impasto")&&this.behavior==="painting"||t==="complete"&&this.behavior==="complete")););}update(t,e,n){const s=Math.min(t,.06),r=g0[this.pace],a=this.paused?0:s*r;this.behavior!=="idle"&&this.behavior!=="complete"&&!this.paused&&(this.elapsedSeconds+=s),this._prevTip.copy(this.currentTip),this.studio.getCanvasNormalWorld(this._canvasNormal),this.studio.getCanvasRightWorld(this._canvasRight);const o=this.behavior==="complete"?1:this.behavior==="steppingBack"?.58:this.behavior==="observing"||this.behavior==="responding"?.25:0;this.rig.setStepBackOffset(o,s),this.mode==="calligrapher"&&!this.paused&&this.behavior!=="idle"&&this.behavior!=="complete"&&(this.capillaryTimer+=a,this.capillaryTimer>.14&&(this.capillaryTimer=0,this.paintEngine.stepDryingAndCapillary(.985,.24))),this.paused||this.stepBehavior(a,e);const l=Math.min(1,s*(n?4.5:8.5));this.currentShaftDir.lerp(this.targetShaftDir,l).normalize(),this.currentGaze.lerp(this.targetGaze,Math.min(1,s*(n?3:5.5))),this.rig.updatePose(e,s,n,this.currentTip,this.currentShaftDir,this.currentGaze,this.currentPressure);const c=s>1e-4?this.currentTip.distanceTo(this._prevTip)/s:0,h=this.activeStroke?.wetness??.5;this.audio.updateBrushContact(this.behavior==="painting"&&!this.paused,c,this.currentPressure,h,this.currentPaintLoad,this.activeTool)}stepBehavior(t,e){switch(this.stateTimer+=t,this.behavior){case"idle":{this.currentPressure=0,this.currentTip.set(.34+Math.sin(e*.7)*.014,1.16+Math.cos(e*.9)*.01,.02),this.targetShaftDir.set(.35,.35,.87).normalize(),Math.sin(e*.35)>.45?this.targetGaze.copy(this.studio.sketchWorldCenter):this.studio.canvasUvToWorld(.5,.52,0,this.targetGaze);break}case"observing":{this.currentPressure=0;const n=vi(Math.min(1,this.stateTimer/Math.max(.2,this.stateDuration)));_i(this.trajStart,this.trajTan0,this.trajEnd,this.trajTan1,n,this.currentTip),this.targetShaftDir.set(.22,.65,.72).normalize(),this.stateTimer<this.stateDuration*.65?this.targetGaze.copy(this.studio.sketchWorldCenter):this.studio.canvasUvToWorld(.5,.55,0,this.targetGaze),this.stateTimer>=this.stateDuration&&this.queue.length>0&&this.advanceToNextStroke();break}case"responding":{this.currentPressure=0;const n=vi(Math.min(1,this.stateTimer/Math.max(.2,this.stateDuration)));_i(this.trajStart,this.trajTan0,this.trajEnd,this.trajTan1,n,this.currentTip),this.targetShaftDir.set(.18,.72,.66).normalize(),this.targetGaze.copy(this.studio.sketchWorldCenter),this.stateTimer>=this.stateDuration&&(this.onInterventionAcknowledged?.(),this.advanceToNextStroke());break}case"rinsing":{this.currentPressure=0;const n=vi(Math.min(1,this.stateTimer/Math.max(.15,this.stateDuration)));_i(this.trajStart,this.trajTan0,this.trajEnd,this.trajTan1,n,this.currentTip),n>.65&&(this.currentTip.x+=Math.cos(this.stateTimer*18)*.012,this.currentTip.z+=Math.sin(this.stateTimer*18)*.012),this.targetShaftDir.set(.12,.96,.24).normalize(),this.targetGaze.copy(this.studio.getRinseWorldPos()),this.stateTimer>=this.stateDuration&&this.enterDipping();break}case"dipping":{this.currentPressure=0;const n=vi(Math.min(1,this.stateTimer/Math.max(.15,this.stateDuration)));_i(this.trajStart,this.trajTan0,this.trajEnd,this.trajTan1,n,this.currentTip),this.targetShaftDir.set(.18,.92,.34).normalize(),this.targetGaze.copy(this.trajEnd),this.stateTimer>=this.stateDuration&&this.enterMixing();break}case"mixing":{this.currentPressure=.35;const n=this.studio.getMixWellWorldPos(),s=this.stateTimer*11.5,r=.022+.012*Math.sin(this.stateTimer*5);this.currentTip.set(n.x+Math.cos(s)*r,n.y+.004,n.z+Math.sin(s)*r),this.targetShaftDir.set(.22,.88,.42).normalize(),this.targetGaze.copy(n),this.stateTimer>=this.stateDuration&&(this.activeStroke&&(this.currentPaintLoad=1,this.rig.setLoadedPigment(this.activeStroke.color,1),this.studio.addPaletteSwirl(this.activeStroke.color)),this.enterApproaching());break}case"approaching":{this.currentPressure=0;const n=vi(Math.min(1,this.stateTimer/Math.max(.1,this.stateDuration)));if(_i(this.trajStart,this.trajTan0,this.trajEnd,this.trajTan1,n,this.currentTip),this.computePaintingShaftDirection(this.targetShaftDir),this.activeStroke){const s=this.activeStroke.points[0];this.studio.canvasUvToWorld(s.u,s.v,0,this.targetGaze)}if(this.stateTimer>=this.stateDuration){const s=this.activeStroke?.pauseBefore??0;s>.08||this.activeStroke&&this.activeStroke.id%31===0?(this.behavior="hesitating",this.stateTimer=0,this.stateDuration=Math.max(.18,s)):this.enterPaintingStroke()}break}case"hesitating":{this.currentPressure=0,this.currentTip.y+=Math.sin(e*4.2)*25e-5,this.computePaintingShaftDirection(this.targetShaftDir),this.stateTimer>=this.stateDuration&&this.enterPaintingStroke();break}case"painting":{if(!this.activeStroke){this.advanceToNextStroke();break}const n=this.activeStroke,a=(this.mode==="calligrapher"?.82:1.38)*n.speed*t,o=this.strokeDist;this.strokeDist=Math.min(this.strokeTotalLen,this.strokeDist+a);const l=Math.max(.0038,n.width*.38);for(this.lastStampDist<0&&(this.emitContactStampAtDist(n,0),this.lastStampDist=0);this.lastStampDist+l<=this.strokeDist;)this.lastStampDist+=l,this.emitContactStampAtDist(n,this.lastStampDist);this.strokeDist>=this.strokeTotalLen&&o<this.strokeTotalLen&&this.emitContactStampAtDist(n,this.strokeTotalLen);const c=this.sampleStrokeAtDist(n,this.strokeDist);this.currentPressure=c.pressure;const h=.002-c.pressure*.004;this.studio.canvasUvToWorld(c.u,c.v,h,this.currentTip),this.studio.canvasUvToWorld(c.u,c.v,0,this.targetGaze),this.computePaintingShaftDirection(this.targetShaftDir),this.rig.setLoadedPigment(c.color,this.currentPaintLoad),this.strokeDist>=this.strokeTotalLen&&(this.cursor++,this.activeStroke=null,this.currentPressure=0,this.currentTip.addScaledVector(this._canvasNormal,.035),this.pendingInterventionStrokes.length>0?this.flushInterventionIntoQueue():this.advanceToNextStroke());break}case"steppingBack":{this.currentPressure=0;const n=vi(Math.min(1,this.stateTimer/Math.max(.2,this.stateDuration)));_i(this.trajStart,this.trajTan0,this.trajEnd,this.trajTan1,n,this.currentTip),this.targetShaftDir.set(.24,.56,.78).normalize(),this.studio.canvasUvToWorld(.5+Math.sin(this.stateTimer*2.2)*.16,.52+Math.cos(this.stateTimer*1.7)*.1,0,this.targetGaze),this.stateTimer>=this.stateDuration&&(this.cursor>=this.queue.length?this.enterComplete():this.startActiveStrokeSequence());break}case"complete":{this.currentPressure=0,this.currentTip.set(.56+Math.sin(e*.65)*.012,1.08+Math.cos(e*.85)*.01,.26),this.targetShaftDir.set(.32,.56,.76).normalize(),this.studio.canvasUvToWorld(.5,.52,0,this.targetGaze);break}}}flushInterventionIntoQueue(){const t=this.pendingInterventionStrokes.splice(0);this.queue.splice(this.cursor,0,...t),this.behavior="responding",this.stateTimer=0,this.stateDuration=1.15,this.audio.playFloorboardCreak(),this.beginTrajectoryTo(new D(.24,1.24,.02),.75)}advanceToNextStroke(){if(this.cursor>=this.queue.length){this.stage!=="complete"&&this.behavior!=="steppingBack"?this.enterStepBack(1.1):this.enterComplete();return}const t=this.queue[this.cursor];if(t.stage!==this.lastStageNum&&this.lastStageNum!==0){this.paintEngine.stepDryingAndCapillary(this.mode==="calligrapher"?.78:.68,this.mode==="calligrapher"?.35:0),this.lastStageNum=t.stage,this.updateStageLabel(t.stage),this.enterStepBack(.95);return}this.lastStageNum=t.stage,this.updateStageLabel(t.stage),this.startActiveStrokeSequence()}startActiveStrokeSequence(){if(this.cursor>=this.queue.length){this.enterComplete();return}const t=this.queue[this.cursor];this.activeStroke=t,this.activeTool=t.tool,this.rig.setTool(t.tool),this.strokeSeed=t.id*.6180339887%1,t.rinseBefore?(this.behavior="rinsing",this.stateTimer=0,this.stateDuration=.36,this.audio.playTurpentineClink(),this.beginTrajectoryTo(this.studio.getRinseWorldPos(),.32)):t.dipBefore||this.currentPaintLoad<.25?this.enterDipping():this.enterApproaching()}enterDipping(){if(!this.activeStroke){this.advanceToNextStroke();return}this.behavior="dipping",this.stateTimer=0,this.stateDuration=.28;const t=this.mode==="calligrapher"?this.studio.getMixWellWorldPos():this.studio.getPigmentWorldPos(this.activeStroke.pigmentId);this.beginTrajectoryTo(t,.25)}enterMixing(){this.behavior="mixing",this.stateTimer=0,this.stateDuration=this.mode==="calligrapher"?.3:.34,this.audio.playPaletteMix()}enterApproaching(){if(!this.activeStroke){this.advanceToNextStroke();return}const t=this.activeStroke.points[0];this.studio.canvasUvToWorld(t.u,t.v,.048,this._tmpTip);const e=this.currentTip.distanceTo(this._tmpTip);this.behavior="approaching",this.stateTimer=0;const n=this.activeStroke.stage>=4?.042:.068;this.stateDuration=Math.max(.038,Math.min(.28,n+e*.24)),this.beginTrajectoryTo(this._tmpTip,this.stateDuration)}enterPaintingStroke(){if(!this.activeStroke)return;const t=this.activeStroke.points;this.strokeLengths=[0];let e=0;for(let n=1;n<t.length;n++)e+=Math.hypot(t[n].u-t[n-1].u,t[n].v-t[n-1].v),this.strokeLengths.push(e);this.strokeTotalLen=Math.max(.005,e),this.strokeDist=0,this.lastStampDist=-1,this.lastStampU=t[0].u,this.lastStampV=t[0].v,this.behavior="painting",this.stateTimer=0}enterStepBack(t){this.behavior="steppingBack",this.stateTimer=0,this.stateDuration=t,this.audio.playFloorboardCreak(),this.beginTrajectoryTo(new D(.46,1.12,.14),t*.8)}enterComplete(){this.behavior="complete",this.setStage("complete"),this.studio.setRevealFraming(!0),this.audio.updateBrushContact(!1,0,0,0,0,this.activeTool),this.onComplete?.()}emitContactStampAtDist(t,e){const n=this.sampleStrokeAtDist(t,e),s=n.dirU,r=n.dirV,a=t.tool==="charcoal"||t.tool==="silverpoint"?.08:t.tool==="bamboo"?.65:t.stage>=4?.22:.35,o=Math.min(1,e/Math.max(.01,this.strokeTotalLen)),l=Math.max(.32,this.currentPaintLoad-o*a*.45),c=t.isIntervention||t.isSignature||t.stage===1?0:this.mode==="calligrapher"?t.stage===2?.16:t.stage===3?.44:t.stage===4?.68:0:t.stage===2?.44:t.stage===3?.68:t.stage===4?.9:.65;this.paintEngine.depositStamp({u:n.u,v:n.v,dirU:s,dirV:r,color:n.color,detailBlend:c,radius:t.width*(.78+.28*n.pressure),opacity:t.opacity,impasto:t.impasto,wetness:t.wetness,capillaryBleed:t.capillaryBleed,pressure:n.pressure,paintLoad:l,bristleRoughness:t.bristleRoughness,tool:t.tool,strokeSeed:this.strokeSeed}),this.lastStampU=n.u,this.lastStampV=n.v,this.currentPaintLoad=Math.max(.28,this.currentPaintLoad-.0014*a)}sampleStrokeAtDist(t,e){const n=t.points;if(n.length===1)return{u:n[0].u,v:n[0].v,pressure:n[0].pressure,dirU:1,dirV:0,color:n[0].color||t.color};let s=0;for(;s<this.strokeLengths.length-2&&this.strokeLengths[s+1]<e;)s++;const r=this.strokeLengths[s],a=this.strokeLengths[s+1],o=Math.max(1e-5,a-r),l=Math.max(0,Math.min(1,(e-r)/o)),c=n[s],h=n[s+1],u=h.u-c.u,d=h.v-c.v,f=Math.hypot(u,d)||1,g=c.color||t.color,v=h.color||t.color;return{u:c.u+u*l,v:c.v+d*l,pressure:c.pressure+(h.pressure-c.pressure)*l,dirU:u/f,dirV:d/f,color:[g[0]+(v[0]-g[0])*l,g[1]+(v[1]-g[1])*l,g[2]+(v[2]-g[2])*l]}}computePaintingShaftDirection(t){return t.copy(this._canvasNormal).multiplyScalar(.84).addScaledVector(this._canvasRight,.42).add(new D(0,-.18,0)).normalize()}beginTrajectoryTo(t,e){this.trajStart.copy(this.currentTip),this.trajEnd.copy(t);const n=Math.min(.18,this.trajStart.distanceTo(this.trajEnd)*.35);this.trajTan0.set(.06,n*1.4,.12).multiplyScalar(Math.min(1.5,e+.4)),this.trajTan1.set(-.04,-n*.9,-.08).multiplyScalar(Math.min(1.5,e+.4))}updateStageLabel(t){const e={1:"charcoal",2:"underpainting",3:"modeling",4:"modeling",5:"impasto"};this.setStage(e[t])}setStage(t){this.stage!==t&&(this.stage=t,this.onStageChange?.(t))}}class K0{ctx=null;masterGain=null;roomGain=null;frictionGain=null;frictionFilter=null;resonanceFilter=null;charcoalGain=null;charcoalFilter=null;enabled=!1;initialized=!1;isEnabled(){return this.enabled}setEnabled(t){this.enabled=t,t?(this.ensureInit(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(.65,this.ctx.currentTime,.08)):this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(0,this.ctx.currentTime,.06)}ensureInit(){if(!this.initialized)try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createGain();n.gain.value=0,n.connect(e.destination),this.masterGain=n;const s=e.sampleRate,r=s*3,a=e.createBuffer(1,r,s),o=a.getChannelData(0);let l=0,c=0,h=0,u=0,d=0,f=0,g=0;for(let y=0;y<r;y++){const M=Math.random()*2-1;l=.99886*l+M*.0555179,c=.99332*c+M*.0750759,h=.969*h+M*.153852,u=.8665*u+M*.3104856,d=.55*d+M*.5329522,f=-.7616*f-M*.016898,o[y]=(l+c+h+u+d+f+g+M*.5362)*.08,g=M*.115926}const v=e.createBufferSource();v.buffer=a,v.loop=!0;const m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=210;const p=e.createGain();p.gain.value=.045,v.connect(m),m.connect(p),p.connect(n),v.start(),this.roomGain=p;const x=e.createBufferSource();x.buffer=a,x.loop=!0;const S=e.createBiquadFilter();S.type="bandpass",S.frequency.value=980,S.Q.value=1.6;const _=e.createBiquadFilter();_.type="peaking",_.frequency.value=172,_.Q.value=3.2,_.gain.value=5.5;const A=e.createGain();A.gain.value=0,x.connect(S),S.connect(_),_.connect(A),A.connect(n),x.start(),this.frictionFilter=S,this.resonanceFilter=_,this.frictionGain=A;const T=e.createBufferSource();T.buffer=a,T.loop=!0;const w=e.createBiquadFilter();w.type="bandpass",w.frequency.value=2850,w.Q.value=3.4;const C=e.createGain();C.gain.value=0,T.connect(w),w.connect(C),C.connect(n),T.start(),this.charcoalFilter=w,this.charcoalGain=C,this.initialized=!0}catch{this.initialized=!1}}updateBrushContact(t,e,n,s,r,a){if(!this.enabled||!this.ctx||!this.frictionGain||!this.frictionFilter||!this.charcoalGain||!this.charcoalFilter)return;const o=this.ctx.currentTime;if(!t||e<.01){this.frictionGain.gain.setTargetAtTime(0,o,.03),this.charcoalGain.gain.setTargetAtTime(0,o,.025);return}const l=Math.min(1,e*1.4),c=Math.max(0,Math.min(1,1-s*.65-r*.35));if(a==="charcoal"||a==="silverpoint"){const h=a==="charcoal"?2450+l*1100:3400+l*900;this.charcoalFilter.frequency.setTargetAtTime(h,o,.03),this.charcoalGain.gain.setTargetAtTime(l*n*.16,o,.025),this.frictionGain.gain.setTargetAtTime(l*n*.04,o,.03)}else{const h=680+c*1450+l*420;this.frictionFilter.frequency.setTargetAtTime(h,o,.03),this.frictionFilter.Q.setTargetAtTime(1.1+c*2.1,o,.04);const u=l*(.06+n*.14)*(a==="knife"?1.2:1);this.frictionGain.gain.setTargetAtTime(u,o,.025),this.charcoalGain.gain.setTargetAtTime(c*l*.04,o,.03)}}playPaletteMix(){if(!this.enabled||!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),s=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(160,t),e.frequency.exponentialRampToValueAtTime(95,t+.16),n.type="lowpass",n.frequency.value=420,s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.06,t+.04),s.gain.exponentialRampToValueAtTime(8e-4,t+.22),e.connect(n),n.connect(s),s.connect(this.masterGain),e.start(t),e.stop(t+.24)}playTurpentineClink(){if(!this.enabled||!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;for(const e of[1920,3140]){const n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e+(Math.random()-.5)*40,t),s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.035,t+.008),s.gain.exponentialRampToValueAtTime(5e-4,t+.28),n.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+.3)}}playFloorboardCreak(){if(!this.enabled||!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),s=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(124,t),e.frequency.exponentialRampToValueAtTime(78,t+.32),n.type="bandpass",n.frequency.value=240,n.Q.value=4.5,s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.045,t+.08),s.gain.exponentialRampToValueAtTime(8e-4,t+.36),e.connect(n),n.connect(s),s.connect(this.masterGain),e.start(t),e.stop(t+.38)}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}}const J0="the-second-hand-studio-archive",Un="artworks",Q0=1;class tg{memoryFallback=[];dbPromise;constructor(){this.dbPromise=this.openDb()}openDb(){return typeof indexedDB>"u"?Promise.resolve(null):new Promise(t=>{try{const e=indexedDB.open(J0,Q0);e.onupgradeneeded=()=>{const n=e.result;n.objectStoreNames.contains(Un)||n.createObjectStore(Un,{keyPath:"id"}).createIndex("createdAt","createdAt",{unique:!1})},e.onsuccess=()=>t(e.result),e.onerror=()=>t(null)}catch{t(null)}})}async saveWork(t){this.memoryFallback=[t,...this.memoryFallback.filter(n=>n.id!==t.id)].slice(0,24);const e=await this.dbPromise;e&&await new Promise(n=>{try{const s=e.transaction(Un,"readwrite");s.objectStore(Un).put(t),s.oncomplete=()=>n(),s.onerror=()=>n()}catch{n()}})}async listWorks(){const t=await this.dbPromise;return t?new Promise(e=>{try{const s=t.transaction(Un,"readonly").objectStore(Un).getAll();s.onsuccess=()=>{const r=s.result||[];r.sort((a,o)=>o.createdAt-a.createdAt),e(r)},s.onerror=()=>e([...this.memoryFallback])}catch{e([...this.memoryFallback])}}):[...this.memoryFallback].sort((e,n)=>n.createdAt-e.createdAt)}async deleteWork(t){this.memoryFallback=this.memoryFallback.filter(n=>n.id!==t);const e=await this.dbPromise;e&&await new Promise(n=>{try{const s=e.transaction(Un,"readwrite");s.objectStore(Un).delete(t),s.oncomplete=()=>n(),s.onerror=()=>n()}catch{n()}})}}class eg{offscreen;ctx;recorder=null;chunks=[];recording=!1;lastVideoUrl=null;frameCounter=0;constructor(t=720,e=450){this.offscreen=document.createElement("canvas"),this.offscreen.width=t,this.offscreen.height=e,this.ctx=this.offscreen.getContext("2d")}start(){if(this.stop(),this.chunks=[],this.frameCounter=0,this.lastVideoUrl&&(URL.revokeObjectURL(this.lastVideoUrl),this.lastVideoUrl=null),typeof MediaRecorder>"u"||typeof this.offscreen.captureStream!="function"){this.recording=!1;return}try{const t=this.offscreen.captureStream(18),e=MediaRecorder.isTypeSupported("video/webm;codecs=vp9")?"video/webm;codecs=vp9":MediaRecorder.isTypeSupported("video/webm")?"video/webm":"";this.recorder=e?new MediaRecorder(t,{mimeType:e,videoBitsPerSecond:18e5}):new MediaRecorder(t),this.recorder.ondataavailable=n=>{n.data&&n.data.size>0&&this.chunks.push(n.data)},this.recorder.onstop=()=>{if(this.chunks.length>0){const n=new Blob(this.chunks,{type:"video/webm"});this.lastVideoUrl=URL.createObjectURL(n)}},this.recorder.start(500),this.recording=!0}catch{this.recording=!1,this.recorder=null}}captureSourceFrame(t){if(!this.recording||!this.ctx||(this.frameCounter++,this.frameCounter%10!==0))return;const e=t.width,n=t.height;if(e<=0||n<=0)return;const s=this.offscreen.width,r=this.offscreen.height,a=Math.max(s/e,r/n),o=e*a,l=n*a,c=(s-o)*.5,h=(r-l)*.5;this.ctx.drawImage(t,c,h,o,l)}async stop(){if(!this.recording||!this.recorder)return this.lastVideoUrl;this.recording=!1;const t=this.recorder;return this.recorder=null,new Promise(e=>{const n=t.onstop;t.onstop=s=>{typeof n=="function"&&n.call(t,s),e(this.lastVideoUrl)};try{t.state!=="inactive"?t.stop():e(this.lastVideoUrl)}catch{e(this.lastVideoUrl)}})}getVideoUrl(){return this.lastVideoUrl}}async function ng(i){const n=document.createElement("canvas");n.width=1600,n.height=1140;const s=n.getContext("2d");if(!s)return"";s.fillStyle="#f4f1ea",s.fillRect(0,0,1600,1140),s.strokeStyle="rgba(20, 19, 17, 0.14)",s.lineWidth=1.5,s.strokeRect(36,36,1528,1068),s.fillStyle="#6c665c",s.font='500 13px "IBM Plex Mono", ui-monospace, monospace',s.fillText("THINGS UNIMAGINED  ·  COLLECTION 04: MIND & INTELLIGENCE  ·  EXHIBITION PLATE",76,84),s.fillStyle="#141311",s.font='400 34px "Cormorant Garamond", Georgia, serif',s.fillText(`THE SECOND HAND — ${i.title||"Untitled Study"}`,76,130),s.strokeStyle="rgba(20, 19, 17, 0.16)",s.beginPath(),s.moveTo(76,150),s.lineTo(1524,150),s.stroke();const[r,a]=await Promise.all([El(i.sketchDataUrl),El(i.paintingDataUrl)]),o=540,l=675,c=116,h=1484-o,u=186;s.fillStyle="#fbf9f4",s.fillRect(c-10,u-10,o+20,l+20),s.strokeStyle="rgba(20, 19, 17, 0.18)",s.strokeRect(c-10,u-10,o+20,l+20),r&&s.drawImage(r,c,u,o,l),s.fillStyle="#ebe5d8",s.fillRect(h-10,u-10,o+20,l+20),s.strokeStyle="rgba(20, 19, 17, 0.24)",s.strokeRect(h-10,u-10,o+20,l+20),a&&s.drawImage(a,h,u,o,l),s.fillStyle="#5a544c",s.font='500 12px "IBM Plex Mono", ui-monospace, monospace',s.fillText("01 / VISITOR IMAGINATION (ORIGINAL SKETCH)",c,u+l+34),s.fillText(`02 / ${Ke[i.artistMode].name.toUpperCase()} (${Ke[i.artistMode].medium.toUpperCase()})`,h,u+l+34);const d=936;s.strokeStyle="rgba(20, 19, 17, 0.14)",s.beginPath(),s.moveTo(76,d),s.lineTo(1524,d),s.stroke(),s.fillStyle="#141311",s.font='italic 21px "Cormorant Garamond", Georgia, serif',ig(s,`“${i.telemetry.observationNote}”`,76,d+38,1020,28);const f=i.coSignature==="together"?"Co-Signed (Visitor & Second Hand)":i.coSignature==="artist"?`Signed by ${Ke[i.artistMode].name}`:"Signed by Visitor Alone";s.fillStyle="#4e4840",s.font='500 12px "IBM Plex Mono", ui-monospace, monospace';const g=1140;s.fillText(`AUTHORSHIP:  ${f}`,g,d+34),s.fillText(`BRUSHSTROKES: ${i.telemetry.strokeCount}`,g,d+60),s.fillText(`STRUCTURAL FIDELITY: ${i.telemetry.structuralFidelity}%`,g,d+86),s.fillText(`CREATION TIME: ${Math.max(1,Math.round(i.telemetry.elapsedSeconds))}s`,g,d+112);let v=76;const m=d+106;for(const p of i.telemetry.paletteUsed.slice(0,6))s.fillStyle=p.hex,s.beginPath(),s.arc(v+8,m,8,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(20, 19, 17, 0.25)",s.stroke(),v+=26;return n.toDataURL("image/png")}function El(i){return new Promise(t=>{if(!i)return t(null);const e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=i})}function ig(i,t,e,n,s,r){const a=t.split(" ");let o="",l=n;for(let c=0;c<a.length;c++){const h=o?`${o} ${a[c]}`:a[c];i.measureText(h).width>s&&o?(i.fillText(o,e,l),o=a[c],l+=r):o=h}o&&i.fillText(o,e,l)}function wl(i,t){const e=document.createElement("a");e.href=i,e.download=t,document.body.appendChild(e),e.click(),document.body.removeChild(e)}function Zt(i,t,e=.004){let n=0;for(let a=0;a<i.length;a++)n=(n*31+i.charCodeAt(a))%9973;const s=()=>(n=n*16807%2147483647,n%1e3/1e3-.5),r=[];for(let a=0;a<t.length;a++){const[o,l]=t[a];if(a>0){const[c,h]=t[a-1],u=Math.hypot(o-c,l-h),d=Math.max(1,Math.ceil(u/.025));for(let f=1;f<d;f++){const g=f/d;r.push({x:c+(o-c)*g+s()*e,y:h+(l-h)*g+s()*e,pressure:.65+s()*.2,t:r.length*16})}}r.push({x:o+s()*e*.6,y:l+s()*e*.6,pressure:.72,t:r.length*16})}return{id:i,points:r}}function sg(i,t,e,n,s=20,r=0,a=Math.PI*2){const o=[];for(let l=0;l<=s;l++){const c=r+(a-r)*l/s;o.push([i+Math.cos(c)*e,t+Math.sin(c)*n])}return o}function Bs(i,t,e,n,s=42){let r=s;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let o=0;o<420;o++){const l=a()*t,c=a()*e,h=6+a()*34,u=a()>.5;i.fillStyle=u?`rgba(255, 246, 228, ${n*(.3+a()*.7)})`:`rgba(22, 18, 16, ${n*(.3+a()*.7)})`,i.beginPath(),i.ellipse(l,c,h*1.4,h*.65,a()*Math.PI,0,Math.PI*2),i.fill()}}function zs(i,t,e,n){if(n==="painter")return;const s=i.getImageData(0,0,t,e),r=s.data;if(n==="calligrapher")for(let a=0;a<r.length;a+=4){const o=r[a]/255,l=r[a+1]/255,c=r[a+2]/255;let h=.299*o+.587*l+.114*c;h=Math.pow(Math.max(h,.001),.92),h>.64?h=.64+(h-.64)*1.38:h*=.86,h=Math.max(.05,Math.min(.97,h));const u=244,d=237,f=223,g=20,v=22,m=25;r[a]=Math.round(g+(u-g)*h),r[a+1]=Math.round(v+(d-v)*h),r[a+2]=Math.round(m+(f-m)*h)}else if(n==="machine")for(let a=0;a<r.length;a+=4){const o=r[a]/255,l=r[a+1]/255,c=r[a+2]/255,h=Math.max(.04,Math.min(.97,.299*o+.587*l+.114*c)),u=Math.max(-1,Math.min(1,(o-c)*1.4)),d=26,f=48,g=88,v=132,m=98,p=64,x=241,S=238,_=230,A=Math.max(0,u*.55),T=d*(1-A)+v*A,w=f*(1-A)+m*A,C=g*(1-A)+p*A,y=Math.pow(h,.85);r[a]=Math.round(T+(x-T)*y),r[a+1]=Math.round(w+(S-w)*y),r[a+2]=Math.round(C+(_-C)*y)}i.putImageData(s,0,0)}function Gs(i,t,e,n,s,r,a,o,l){for(let c=0;c<t;c++){const h=c/t;for(let u=0;u<i;u++){const d=u/i,f=c*i+u;let g=h<e?.1+.15*(h/Math.max(e,.01)):.35+.55*((h-e)/Math.max(1-e,.01));const v=Math.hypot((d-n)*.85,h-s),m=Math.max(0,1-v/r);g=Math.max(g,.45+m*.5);let p=.15+m*.85;if(l)for(const[x,S,_,A]of l){const T=Math.hypot((d-x)*.85,h-S),w=Math.max(0,1-T/_);g=Math.max(g,.5+w*.45),p=Math.max(p,w*A)}a[f]=Math.min(1,g),o[f]=Math.min(1,p)}}}const Ri=[{id:"castle",title:"Stick-Figure Castle on a Stormy Hill",shortTitle:"Stormy Castle",tagline:"A rough childlike fortress elevated into Turneresque tempest light",horizonY:.62,focalPoint:[.52,.45],subject:"A hillside stone bastion silhouetted beneath breaking amber storm clouds",mood:"Dramatic chiaroscuro, storm-washed ochre light against slate ultramarine",observationNotes:{painter:"I read your stepped battlements and sweeping hillside ridge as an isolated stone keep braced against an Atlantic squall, catching a single break of warm yellow-ochre sunlight along its western towers.",calligrapher:"Your hillside arc and twin towers suggest a mountain citadel emerging from damp ink mist—I left the upper paper open to breathe like storm fog above decisive dry-brush cliffs.",machine:"Detected strong vertical architectural symmetry anchored on a convex horizon ridge (y = 0.62). Mapped structural towers and escarpment angles into Prussian storm washes and silverpoint sightlines."},palette:[{...It.ultramarine,pigmentId:"ultramarine"},{...It.yellowOchre,pigmentId:"yellowOchre"},{...It.burntUmber,pigmentId:"burntUmber"},{...It.titaniumWhite,pigmentId:"titaniumWhite"},{...It.viridian,pigmentId:"viridian"}],buildSketch:()=>({title:"Castle on a Stormy Hill",presetId:"castle",strokes:[Zt("hill",[[.06,.78],[.24,.66],[.46,.6],[.68,.62],[.94,.75]]),Zt("towerL",[[.34,.61],[.34,.36],[.42,.36],[.42,.6]]),Zt("roofL",[[.32,.36],[.38,.25],[.44,.36]]),Zt("keep",[[.42,.44],[.46,.44],[.46,.4],[.51,.4],[.51,.44],[.56,.44],[.56,.4],[.6,.4],[.6,.61]]),Zt("towerR",[[.6,.61],[.6,.31],[.69,.31],[.69,.62]]),Zt("roofR",[[.58,.31],[.645,.19],[.71,.31]]),Zt("gate",[[.48,.61],[.48,.52],[.51,.49],[.54,.52],[.54,.61]]),Zt("cloud1",[[.1,.22],[.22,.18],[.32,.22]]),Zt("cloud2",[[.68,.16],[.8,.13],[.9,.19]]),Zt("path",[[.51,.62],[.45,.72],[.56,.85]]),Zt("figHead",sg(.26,.68,.018,.015,10)),Zt("figBody",[[.26,.7],[.26,.77],[.23,.82],[.26,.77],[.29,.82]])]}),renderTarget:(i,t,e,n,s,r)=>{const a=i.createLinearGradient(0,0,t*.25,e*.68);a.addColorStop(0,"#1e2c44"),a.addColorStop(.32,"#344968"),a.addColorStop(.62,"#7d7a72"),a.addColorStop(.84,"#d9ab62"),a.addColorStop(1,"#efd39e"),i.fillStyle=a,i.fillRect(0,0,t,e);const o=i.createRadialGradient(t*.3,e*.46,t*.02,t*.34,e*.46,t*.42);o.addColorStop(0,"rgba(255, 238, 194, 0.92)"),o.addColorStop(.45,"rgba(224, 169, 92, 0.48)"),o.addColorStop(1,"rgba(40, 56, 84, 0)"),i.fillStyle=o,i.fillRect(0,0,t,e*.75);const l=[[.18,.19,.28,.09,"rgba(30, 41, 61, 0.82)"],[.52,.14,.34,.11,"rgba(24, 34, 52, 0.85)"],[.82,.22,.28,.1,"rgba(38, 49, 68, 0.78)"],[.74,.36,.24,.08,"rgba(65, 76, 94, 0.55)"],[.24,.36,.22,.06,"rgba(232, 190, 126, 0.52)"]];for(const[g,v,m,p,x]of l)i.fillStyle=x,i.beginPath(),i.ellipse(g*t,v*e,m*t,p*e,-.14,0,Math.PI*2),i.fill();i.fillStyle="#475361",i.beginPath(),i.moveTo(0,e*.68),i.quadraticCurveTo(t*.28,e*.56,t*.58,e*.63),i.quadraticCurveTo(t*.82,e*.58,t,e*.65),i.lineTo(t,e),i.lineTo(0,e),i.closePath(),i.fill();const c=(g,v,m,p)=>{const x=i.createLinearGradient(g,v,g+m,v);x.addColorStop(0,"#d8b47c"),x.addColorStop(.28,"#8a7662"),x.addColorStop(.65,"#473e3b"),x.addColorStop(1,"#26242b"),i.fillStyle=x,i.fillRect(g,v,m,p)};c(t*.335,e*.355,t*.09,e*.26),c(t*.42,e*.435,t*.185,e*.19),c(t*.455,e*.398,t*.048,e*.042),c(t*.545,e*.398,t*.048,e*.042),c(t*.595,e*.305,t*.098,e*.32);const h=(g,v,m,p,x)=>{i.fillStyle="#293446",i.beginPath(),i.moveTo(g,p),i.lineTo(v,x),i.lineTo(m,p),i.closePath(),i.fill(),i.fillStyle="rgba(230, 182, 112, 0.55)",i.beginPath(),i.moveTo(g,p),i.lineTo(v,x),i.lineTo(v-(v-g)*.15,p),i.closePath(),i.fill()};h(t*.32,t*.38,t*.44,e*.36,e*.24),h(t*.58,t*.645,t*.71,e*.31,e*.185),i.fillStyle="#201815",i.beginPath(),i.moveTo(t*.48,e*.62),i.lineTo(t*.48,e*.53),i.quadraticCurveTo(t*.51,e*.485,t*.54,e*.53),i.lineTo(t*.54,e*.62),i.closePath(),i.fill();const u=i.createRadialGradient(t*.51,e*.56,1,t*.51,e*.56,t*.04);u.addColorStop(0,"rgba(255, 212, 118, 0.95)"),u.addColorStop(1,"rgba(200, 102, 42, 0)"),i.fillStyle=u,i.fillRect(t*.46,e*.5,t*.1,e*.12);const d=i.createLinearGradient(t*.1,e*.58,t*.85,e*.98);d.addColorStop(0,"#8d7b46"),d.addColorStop(.28,"#4e5938"),d.addColorStop(.62,"#333b2a"),d.addColorStop(1,"#1d201c"),i.fillStyle=d,i.beginPath(),i.moveTo(0,e*.77),i.bezierCurveTo(t*.24,e*.63,t*.42,e*.59,t*.64,e*.615),i.bezierCurveTo(t*.8,e*.63,t*.92,e*.7,t,e*.74),i.lineTo(t,e),i.lineTo(0,e),i.closePath(),i.fill();const f=i.createLinearGradient(t*.16,e*.62,t*.56,e*.76);f.addColorStop(0,"rgba(218, 174, 94, 0.55)"),f.addColorStop(1,"rgba(84, 72, 44, 0)"),i.fillStyle=f,i.beginPath(),i.ellipse(t*.34,e*.69,t*.26,e*.075,-.18,0,Math.PI*2),i.fill(),i.strokeStyle="#a48758",i.lineWidth=t*.036,i.lineCap="round",i.beginPath(),i.moveTo(t*.51,e*.62),i.quadraticCurveTo(t*.44,e*.73,t*.56,e*.89),i.stroke(),i.fillStyle="#7e2f24",i.beginPath(),i.moveTo(t*.26,e*.69),i.lineTo(t*.228,e*.815),i.lineTo(t*.292,e*.815),i.closePath(),i.fill(),i.fillStyle="#e4c798",i.beginPath(),i.arc(t*.26,e*.682,t*.015,0,Math.PI*2),i.fill(),Bs(i,t,e,.045,101),zs(i,t,e,n),Gs(t,e,.62,.51,.45,.34,s,r,[[.26,.74,.14,.92],[.64,.34,.2,.95]])}},{id:"pears",title:"Still Life with Three Pears",shortTitle:"Three Pears",tagline:"Chardin-inspired studio stillness in warm ochre, viridian, and linen shadow",horizonY:.64,focalPoint:[.5,.58],subject:"Three Bartlett pears resting on a folded linen cloth atop a dark walnut table",mood:"Quiet classical atelier light, rich warm ochre and umber chiaroscuro",observationNotes:{painter:"Your trio of clustered silhouettes beside a horizontal table edge recalls Dutch still-life cadence—I modeled the upright, leaning, and reclining pears under warm north-left light with cool bounced table reflections.",calligrapher:"Three quiet fruit forms resting on a single horizontal pause. Rendered with diluted tonal ink washes for roundness and brisk dark strokes for stems and resting shadows.",machine:"Identified three overlapping ovoid volumes anchored along horizontal plane y = 0.66. Constructed tangent proportion curves and layered sepia-cobalt tonal contours."},palette:[{...It.yellowOchre,pigmentId:"yellowOchre"},{...It.viridian,pigmentId:"viridian"},{...It.burntUmber,pigmentId:"burntUmber"},{...It.cadmiumRed,pigmentId:"cadmiumRed"},{...It.titaniumWhite,pigmentId:"titaniumWhite"}],buildSketch:()=>({title:"Still Life with Three Pears",presetId:"pears",strokes:[Zt("table",[[.06,.67],[.94,.67]]),Zt("pear1",[[.32,.38],[.27,.48],[.22,.58],[.25,.69],[.34,.71],[.41,.65],[.4,.53],[.35,.42],[.32,.38]]),Zt("stem1",[[.32,.38],[.33,.32]]),Zt("pear2",[[.54,.33],[.48,.45],[.44,.57],[.47,.7],[.57,.72],[.64,.63],[.62,.5],[.57,.38],[.54,.33]]),Zt("stem2",[[.54,.33],[.56,.27]]),Zt("pear3",[[.64,.62],[.73,.57],[.83,.61],[.86,.69],[.77,.74],[.66,.72],[.62,.66],[.64,.62]]),Zt("stem3",[[.84,.63],[.89,.6]]),Zt("cloth",[[.14,.74],[.44,.79],[.86,.76]])]}),renderTarget:(i,t,e,n,s,r)=>{const a=i.createLinearGradient(0,0,t,e*.72);a.addColorStop(0,"#5a4d3f"),a.addColorStop(.45,"#3b332b"),a.addColorStop(1,"#201c18"),i.fillStyle=a,i.fillRect(0,0,t,e);const o=i.createRadialGradient(t*.18,e*.28,t*.04,t*.24,e*.34,t*.58);o.addColorStop(0,"rgba(218, 192, 152, 0.42)"),o.addColorStop(1,"rgba(42, 34, 28, 0)"),i.fillStyle=o,i.fillRect(0,0,t,e*.7);const l=i.createLinearGradient(0,e*.65,0,e);l.addColorStop(0,"#593e2b"),l.addColorStop(.45,"#3e291c"),l.addColorStop(1,"#23160f"),i.fillStyle=l,i.fillRect(0,e*.66,t,e*.34);const c=i.createLinearGradient(t*.12,e*.66,t*.88,e*.86);c.addColorStop(0,"#ebe2cf"),c.addColorStop(.55,"#cfc2a9"),c.addColorStop(1,"#8c7e68"),i.fillStyle=c,i.beginPath(),i.moveTo(t*.12,e*.72),i.quadraticCurveTo(t*.36,e*.65,t*.64,e*.67),i.quadraticCurveTo(t*.84,e*.69,t*.9,e*.76),i.quadraticCurveTo(t*.64,e*.84,t*.34,e*.82),i.closePath(),i.fill(),i.fillStyle="rgba(24, 18, 14, 0.62)",i.beginPath(),i.ellipse(t*.38,e*.72,t*.15,e*.032,.06,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(t*.6,e*.735,t*.17,e*.036,.04,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(t*.78,e*.745,t*.14,e*.028,.08,0,Math.PI*2),i.fill();const h=(u,d,f,g,v,m,p,x)=>{i.save(),i.translate(u*t,d*e),i.rotate(v),i.beginPath(),i.moveTo(0,-g*e*.92),i.bezierCurveTo(f*t*.42,-g*e*.85,f*t*.56,-g*e*.18,f*t*.86,g*e*.28),i.bezierCurveTo(f*t*1,g*e*.76,f*t*.56,g*e*1,0,g*e*.98),i.bezierCurveTo(-f*t*.58,g*e*1,-f*t*1,g*e*.74,-f*t*.84,g*e*.25),i.bezierCurveTo(-f*t*.54,-g*e*.22,-f*t*.42,-g*e*.85,0,-g*e*.92),i.closePath();const S=i.createRadialGradient(-f*t*.34,-g*e*.14,f*t*.08,f*t*.18,g*e*.22,f*t*1.35);S.addColorStop(0,"#f3dc98"),S.addColorStop(.28,m),S.addColorStop(.64,p),S.addColorStop(1,x),i.fillStyle=S,i.fill();const _=i.createRadialGradient(-f*t*.15,g*e*.35,2,-f*t*.1,g*e*.35,f*t*.55);_.addColorStop(0,"rgba(186, 68, 42, 0.45)"),_.addColorStop(1,"rgba(186, 68, 42, 0)"),i.fillStyle=_,i.fill(),i.fillStyle="rgba(255, 248, 224, 0.72)",i.beginPath(),i.ellipse(-f*t*.32,g*e*.16,f*t*.14,g*e*.24,-.25,0,Math.PI*2),i.fill(),i.strokeStyle="#3c2518",i.lineWidth=t*.014,i.lineCap="round",i.beginPath(),i.moveTo(0,-g*e*.9),i.quadraticCurveTo(f*t*.12,-g*e*1.15,f*t*.2,-g*e*1.24),i.stroke(),i.restore()};h(.32,.56,.105,.155,-.08,"#95a149","#6e7b36","#333b1d"),h(.54,.54,.115,.185,.05,"#d1a33f","#a7652e","#4b2d1a"),h(.74,.66,.095,.135,1.32,"#c89e48","#8d6c2c","#3c2e19"),Bs(i,t,e,.04,202),zs(i,t,e,n),Gs(t,e,.66,.52,.57,.34,s,r,[[.32,.56,.18,.92],[.74,.66,.18,.94]])}},{id:"lighthouse",title:"Solitary Lighthouse at Dusk",shortTitle:"Dusk Lighthouse",tagline:"A lone sea beacon piercing cobalt twilight and silver-crested swell",horizonY:.58,focalPoint:[.62,.42],subject:"A whitewashed coastal lighthouse perched on a dark basalt headland at twilight",mood:"Deep cobalt twilight meeting a warm amber lantern beam and foaming surf",observationNotes:{painter:"Your vertical beacon tower and diagonal light rays anchor the composition cleanly over the headland—I answered the cool ultramarine sea and dusk horizon with thick titanium-ochre impasto along the lantern beam and crashing foam.",calligrapher:"A lone vertical pillar standing firm between heavy sea ink and the pale band of dusk. The lantern beam lives as an untouched breath of paper slicing through cool mist.",machine:"Isolated dominant vertical tower axis at x = 0.62 intersecting sea horizon y = 0.58, with radial light cone vectors extending west. Rendered optical projection lines over Prussian twilight washes."},palette:[{...It.ultramarine,pigmentId:"ultramarine"},{...It.titaniumWhite,pigmentId:"titaniumWhite"},{...It.yellowOchre,pigmentId:"yellowOchre"},{...It.cadmiumRed,pigmentId:"cadmiumRed"},{...It.ivoryBlack,pigmentId:"ivoryBlack"}],buildSketch:()=>({title:"Solitary Lighthouse at Dusk",presetId:"lighthouse",strokes:[Zt("horizon",[[.04,.59],[.5,.59]]),Zt("cliff",[[.42,.88],[.49,.66],[.58,.61],[.78,.62],[.96,.72]]),Zt("tower",[[.57,.61],[.595,.28],[.655,.28],[.68,.61]]),Zt("cap",[[.58,.28],[.625,.21],[.67,.28]]),Zt("beamTop",[[.59,.26],[.1,.16]]),Zt("beamBot",[[.59,.29],[.08,.36]]),Zt("wave1",[[.08,.7],[.22,.67],[.36,.71]]),Zt("wave2",[[.14,.81],[.3,.78],[.46,.83]])]}),renderTarget:(i,t,e,n,s,r)=>{const a=i.createLinearGradient(0,0,0,e*.62);a.addColorStop(0,"#13203b"),a.addColorStop(.45,"#253d6a"),a.addColorStop(.78,"#6f5c6c"),a.addColorStop(.94,"#cc8458"),a.addColorStop(1,"#e8b57d"),i.fillStyle=a,i.fillRect(0,0,t,e*.62);const o=i.createLinearGradient(t*.62,e*.265,t*.06,e*.26);o.addColorStop(0,"rgba(255, 245, 200, 0.92)"),o.addColorStop(.35,"rgba(245, 212, 136, 0.45)"),o.addColorStop(1,"rgba(232, 198, 128, 0.04)"),i.fillStyle=o,i.beginPath(),i.moveTo(t*.615,e*.258),i.lineTo(t*.04,e*.14),i.lineTo(t*.04,e*.38),i.lineTo(t*.615,e*.285),i.closePath(),i.fill();const l=i.createLinearGradient(0,e*.58,0,e);l.addColorStop(0,"#364d74"),l.addColorStop(.22,"#213657"),l.addColorStop(.65,"#15253f"),l.addColorStop(1,"#0e1729"),i.fillStyle=l,i.fillRect(0,e*.58,t,e*.42);for(let f=0;f<14;f++){const g=e*(.6+f*.025),v=t*(.28-f*.012);i.fillStyle=`rgba(236, 184, 128, ${.38-f*.022})`,i.fillRect(t*.16+Math.sin(f*1.9)*t*.04,g,v,e*.008)}i.fillStyle="rgba(232, 236, 240, 0.72)",i.beginPath(),i.ellipse(t*.41,e*.78,t*.12,e*.032,-.25,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(t*.3,e*.83,t*.11,e*.024,.1,0,Math.PI*2),i.fill();const c=i.createLinearGradient(t*.45,e*.6,t*.92,e*.95);c.addColorStop(0,"#463f3c"),c.addColorStop(.45,"#2b282b"),c.addColorStop(1,"#16161b"),i.fillStyle=c,i.beginPath(),i.moveTo(t*.36,e),i.lineTo(t*.47,e*.68),i.lineTo(t*.56,e*.605),i.lineTo(t*.79,e*.615),i.lineTo(t,e*.71),i.lineTo(t,e),i.closePath(),i.fill();const h=i.createLinearGradient(t*.57,e*.42,t*.68,e*.42);h.addColorStop(0,"#f4ecdc"),h.addColorStop(.42,"#d9d3ca"),h.addColorStop(.75,"#7e8699"),h.addColorStop(1,"#434d63"),i.fillStyle=h,i.beginPath(),i.moveTo(t*.57,e*.61),i.lineTo(t*.596,e*.28),i.lineTo(t*.654,e*.28),i.lineTo(t*.68,e*.61),i.closePath(),i.fill();const u=i.createLinearGradient(t*.58,0,t*.67,0);u.addColorStop(0,"#c24331"),u.addColorStop(.55,"#962e22"),u.addColorStop(1,"#4d1b1b"),i.fillStyle=u,i.fillRect(t*.586,e*.37,t*.078,e*.068),i.fillStyle="#1f2633",i.fillRect(t*.584,e*.274,t*.082,e*.015),i.fillStyle="#fff5cf",i.fillRect(t*.598,e*.244,t*.054,e*.032),i.fillStyle="#202632",i.beginPath(),i.moveTo(t*.584,e*.246),i.quadraticCurveTo(t*.625,e*.195,t*.666,e*.246),i.closePath(),i.fill();const d=i.createRadialGradient(t*.625,e*.26,2,t*.625,e*.26,t*.1);d.addColorStop(0,"rgba(255, 248, 214, 0.98)"),d.addColorStop(.45,"rgba(244, 198, 108, 0.42)"),d.addColorStop(1,"rgba(244, 198, 108, 0)"),i.fillStyle=d,i.fillRect(t*.5,e*.15,t*.25,e*.22),Bs(i,t,e,.04,303),zs(i,t,e,n),Gs(t,e,.58,.625,.42,.3,s,r,[[.625,.26,.16,1],[.36,.78,.22,.85]])}},{id:"vessel",title:"The Impossible Winged Vessel",shortTitle:"Winged Vessel",tagline:"A Da Vinci sky-ship drifting over luminous clouds in gilded ochre and cerulean",horizonY:.74,focalPoint:[.5,.46],subject:"A wooden airship hull buoyed by broad feathered canvas wings above sunlit cloud banks",mood:"Renaissance invention meets luminous atmospheric blue and gilded ochre",observationNotes:{painter:"Your arched boat hull and wide outstretched wings evoked a dream of Renaissance flight—I shaped the hull in burnished walnut and ochre canvas sails soaring above sunlit cloud strata.",calligrapher:"A floating vessel suspended between sweeping wing strokes. Painted with bold rhythmic arcs for the ribs and pale, drifting sumi clouds below.",machine:"Recognized symmetrical airfoil spans flanking a curved keel hull (centroid 0.50, 0.46). Rendered radial wing-rib geometry, lift vectors, and Prussian-sepia structural shading."},palette:[{...It.ultramarine,pigmentId:"ultramarine"},{...It.yellowOchre,pigmentId:"yellowOchre"},{...It.titaniumWhite,pigmentId:"titaniumWhite"},{...It.burntUmber,pigmentId:"burntUmber"},{...It.cadmiumRed,pigmentId:"cadmiumRed"}],buildSketch:()=>({title:"The Impossible Winged Vessel",presetId:"vessel",strokes:[Zt("hullTop",[[.28,.54],[.5,.57],[.72,.53]]),Zt("hullBot",[[.28,.54],[.38,.65],[.62,.65],[.72,.53]]),Zt("wingL",[[.42,.54],[.22,.34],[.08,.28],[.16,.46],[.35,.54]]),Zt("ribL1",[[.38,.52],[.16,.35]]),Zt("wingR",[[.58,.54],[.78,.33],[.92,.27],[.84,.46],[.65,.54]]),Zt("ribR1",[[.62,.52],[.84,.34]]),Zt("mast",[[.5,.56],[.5,.3],[.58,.33],[.5,.36]]),Zt("cloudB1",[[.08,.78],[.26,.73],[.46,.78],[.68,.72],[.92,.78]])]}),renderTarget:(i,t,e,n,s,r)=>{const a=i.createLinearGradient(0,0,0,e);a.addColorStop(0,"#224075"),a.addColorStop(.42,"#4973a8"),a.addColorStop(.7,"#a6bdd4"),a.addColorStop(.88,"#eddac0"),a.addColorStop(1,"#d7c3a8"),i.fillStyle=a,i.fillRect(0,0,t,e);const o=[[.16,.8,.24,.085,"#f4ecdc"],[.42,.83,.28,.095,"#efe4d0"],[.72,.79,.28,.095,"#f6efe0"],[.88,.86,.22,.08,"#dfd2bc"],[.25,.89,.32,.09,"#c7b8a3"],[.64,.92,.34,.09,"#b9aac0"]];for(const[h,u,d,f,g]of o)i.fillStyle=g,i.beginPath(),i.ellipse(h*t,u*e,d*t,f*e,0,0,Math.PI*2),i.fill();const l=h=>{i.save(),i.translate(t*.5,e*.54),i.scale(h,1);const u=i.createLinearGradient(0,-e*.26,t*.42,e*.04);u.addColorStop(0,"#f4e6c4"),u.addColorStop(.55,"#d5ad68"),u.addColorStop(1,"#8c6334"),i.fillStyle=u,i.beginPath(),i.moveTo(t*.06,-e*.01),i.quadraticCurveTo(t*.24,-e*.22,t*.43,-e*.27),i.quadraticCurveTo(t*.38,-e*.12,t*.32,-e*.06),i.quadraticCurveTo(t*.22,-e*.08,t*.12,0),i.closePath(),i.fill(),i.strokeStyle="#563621",i.lineWidth=t*.01,i.beginPath(),i.moveTo(t*.07,-e*.01),i.lineTo(t*.42,-e*.265),i.moveTo(t*.08,0),i.lineTo(t*.34,-e*.16),i.moveTo(t*.09,0),i.lineTo(t*.27,-e*.08),i.stroke(),i.restore()};l(-1),l(1),i.strokeStyle="#472c1a",i.lineWidth=t*.013,i.beginPath(),i.moveTo(t*.5,e*.56),i.lineTo(t*.5,e*.29),i.stroke(),i.fillStyle="#bd3e2b",i.beginPath(),i.moveTo(t*.5,e*.3),i.lineTo(t*.61,e*.33),i.lineTo(t*.5,e*.365),i.closePath(),i.fill();const c=i.createLinearGradient(t*.32,e*.52,t*.64,e*.67);c.addColorStop(0,"#c48d4b"),c.addColorStop(.4,"#7c4c2a"),c.addColorStop(.78,"#462a19"),c.addColorStop(1,"#261710"),i.fillStyle=c,i.beginPath(),i.moveTo(t*.27,e*.535),i.quadraticCurveTo(t*.5,e*.575,t*.73,e*.53),i.quadraticCurveTo(t*.66,e*.655,t*.5,e*.665),i.quadraticCurveTo(t*.34,e*.655,t*.27,e*.535),i.closePath(),i.fill(),i.strokeStyle="#efd292",i.lineWidth=t*.008,i.beginPath(),i.moveTo(t*.28,e*.54),i.quadraticCurveTo(t*.5,e*.575,t*.72,e*.534),i.stroke(),Bs(i,t,e,.038,404),zs(i,t,e,n),Gs(t,e,.74,.5,.48,.38,s,r,[[.24,.4,.2,.9],[.76,.4,.2,.9]])}}];function _c(i){return Ri.find(t=>t.id===i)}function Ha(i){const t=i.strokes.filter(T=>T.points.length>=2);let e=1,n=0,s=1,r=0,a=0,o=0,l=0,c=0,h=.65,u=!1,d=0,f=0,g=0,v=0;const m=[];let p=null;if(t.forEach((T,w)=>{const C=T.points;let y=1,M=0,L=1,G=0,k=0,B=0,O=0;for(let V=0;V<C.length;V++){const j=C[V];if(j.x<e&&(e=j.x),j.x>n&&(n=j.x),j.y<s&&(s=j.y),j.y>r&&(r=j.y),j.x<y&&(y=j.x),j.x>M&&(M=j.x),j.y<L&&(L=j.y),j.y>G&&(G=j.y),a+=j.x,o+=j.y,B+=j.x,O+=j.y,l++,V>0){const ht=j.x-C[V-1].x,it=j.y-C[V-1].y;k+=Math.hypot(ht,it)}if(V>1){const ht=C[V-1].x-C[V-2].x,it=C[V-1].y-C[V-2].y,Et=j.x-C[V-1].x,Lt=j.y-C[V-1].y,Rt=Math.hypot(ht,it),Ct=Math.hypot(Et,Lt);if(Rt>1e-4&&Ct>1e-4){const Y=Math.max(-1,Math.min(1,(ht*Et+it*Lt)/(Rt*Ct)));g+=Math.acos(Y),v++}}}c+=k;const z=M-y,q=G-L,U=B/C.length,J=O/C.length;z>.36&&q<.19&&J>.38&&J<.88&&z>d&&(d=z,h=J,u=!0),q>.16&&q>z*1.45&&f++;const at=C[0],ut=C[C.length-1],wt=Math.hypot(ut.x-at.x,ut.y-at.y),zt=Math.hypot(z,q);if(k>.1&&zt>.035&&wt<Math.max(.11,zt*.42)){const V=Math.max(.025,z*.5),j=Math.max(.025,q*.5),ht=Math.PI*V*j;m.push({cx:U,cy:J,rx:V,ry:j,area:ht,strokeIndex:w}),J<.38&&Math.abs(V-j)<Math.max(V,j)*.5&&V<.18&&(!p||J<p.cy)&&(p={cx:U,cy:J,r:(V+j)*.5})}}),l===0)return{strokeCount:0,totalLength:0,centroid:[.5,.5],bounds:{minX:.25,maxX:.75,minY:.25,maxY:.75},horizonY:.65,hasExplicitHorizon:!1,closedRegions:[],verticalStructures:0,upperOrb:null,symmetryScore:.5,gestureEnergy:.4};const x=a/l,S=o/l,_=Math.max(0,1-Math.abs(x-.5)*2.4),A=Math.min(1,(v>0?g/v:.2)*1.35+c*.12);return u||(h=Math.max(.54,Math.min(.76,r*.88+.06))),{strokeCount:t.length,totalLength:c,centroid:[x,S],bounds:{minX:e,maxX:n,minY:s,maxY:r},horizonY:h,hasExplicitHorizon:u,closedRegions:m,verticalStructures:f,upperOrb:p,symmetryScore:_,gestureEnergy:A}}async function rg(i,t,e=""){const n=i.stance||"shared",s=(i.description||i.title||"").trim();if(e&&i.rasterDataUrl)try{const g=new AbortController,v=window.setTimeout(()=>g.abort(),16e3),m=await fetch(`${e.replace(/\/$/,"")}/api/interpret`,{method:"POST",headers:{"Content-Type":"application/json"},signal:g.signal,body:JSON.stringify({imageDataUrl:i.rasterDataUrl,title:i.title,description:s,stance:n,artistMode:t,strokeCount:i.strokes.length})});if(window.clearTimeout(v),m.ok){const p=await m.json();if(p.observationNote&&p.subject){const x=Ha(i);return{subject:p.subject,mood:p.mood||"Sunlit studio interpretation",imagePrompt:p.imagePrompt,lightDirection:p.lightDirection||[-.72,.52,.44],observationNote:p.observationNote,palette:p.palette&&p.palette.length>=3?p.palette:Yr(t,x,void 0,s),horizonY:p.horizonY??x.horizonY,focalPoint:p.focalPoint??x.centroid,structuralFidelity:p.structuralFidelity??(n==="refine"?92:n==="reimagine"?68:84),stance:n,source:"live-ai"}}}}catch{}const r=_c(i.presetId),a=Ha(i);if(r&&(!s||s===r.title)){const g=i.strokes.filter(x=>x.addedMidSession||x.id.startsWith("user-")).length,v=r.observationNotes[t],m=n==="refine"?" Held closely to your original outlines.":n==="reimagine"?" Took bold atmospheric liberties with light and pigment.":"",p=g>0?`${v}${m} I also wove your ${g} additional studio mark${g>1?"s":""} directly into the wet pigment architecture.`:`${v}${m}`;return{subject:r.subject,mood:r.mood,lightDirection:t==="calligrapher"?[-.45,.65,.6]:[-.74,.52,.42],observationNote:p,palette:Yr(t,a,r.palette,s),horizonY:r.horizonY,focalPoint:r.focalPoint,structuralFidelity:n==="refine"?94:n==="reimagine"?70:Math.min(96,86+Math.min(8,i.strokes.length)),stance:n,source:"local"}}const o=Yr(t,a,void 0,s),{subject:l,mood:c,observationNote:h}=ag(i,a,t,s,n),u=80+a.closedRegions.length*2.5+(a.hasExplicitHorizon?5:0)+Math.min(6,a.strokeCount*.8),f=Math.round(Math.max(62,Math.min(96,u+(n==="refine"?6:n==="reimagine"?-14:0))));return{subject:l,mood:c,lightDirection:t==="calligrapher"?[-.45,.65,.6]:[-.74,.52,.42],observationNote:h,palette:o,horizonY:a.horizonY,focalPoint:a.centroid,structuralFidelity:f,stance:n,source:"local"}}function Yr(i,t,e,n=""){if(i==="calligrapher")return[{...It.ivoryBlack,name:"Pine Soot Sumi",pigmentId:"ivoryBlack"},{...It.burntUmber,name:"Warm Tea Wash",pigmentId:"burntUmber"},{...It.titaniumWhite,name:"Xuan Paper Ground",pigmentId:"titaniumWhite"},{...It.cadmiumRed,name:"Cinnabar Seal",pigmentId:"cadmiumRed"}];if(i==="machine")return[{...It.ultramarine,name:"Prussian Cobalt Wash",pigmentId:"ultramarine"},{...It.ivoryBlack,name:"Silverpoint Graphite",pigmentId:"ivoryBlack"},{...It.burntUmber,name:"Architectural Sepia",pigmentId:"burntUmber"},{...It.titaniumWhite,name:"Cotton Rag Highlight",pigmentId:"titaniumWhite"}];if(e)return e;const s=n.toLowerCase();return/night|moon|star|space|galaxy|cosmic|midnight/.test(s)?[{...It.ultramarine,pigmentId:"ultramarine"},{...It.ivoryBlack,pigmentId:"ivoryBlack"},{...It.yellowOchre,pigmentId:"yellowOchre"},{...It.titaniumWhite,pigmentId:"titaniumWhite"},{...It.viridian,pigmentId:"viridian"}]:/sunset|dusk|fire|volcano|autumn|ember|red|desert/.test(s)?[{...It.cadmiumRed,pigmentId:"cadmiumRed"},{...It.yellowOchre,pigmentId:"yellowOchre"},{...It.burntUmber,pigmentId:"burntUmber"},{...It.ultramarine,pigmentId:"ultramarine"},{...It.titaniumWhite,pigmentId:"titaniumWhite"}]:/forest|tree|jungle|meadow|garden|dragon|emerald|green|ocean|sea/.test(s)?[{...It.viridian,pigmentId:"viridian"},{...It.ultramarine,pigmentId:"ultramarine"},{...It.yellowOchre,pigmentId:"yellowOchre"},{...It.burntUmber,pigmentId:"burntUmber"},{...It.titaniumWhite,pigmentId:"titaniumWhite"}]:t.upperOrb?[{...It.yellowOchre,pigmentId:"yellowOchre"},{...It.ultramarine,pigmentId:"ultramarine"},{...It.cadmiumRed,pigmentId:"cadmiumRed"},{...It.viridian,pigmentId:"viridian"},{...It.titaniumWhite,pigmentId:"titaniumWhite"}]:[{...It.yellowOchre,pigmentId:"yellowOchre"},{...It.ultramarine,pigmentId:"ultramarine"},{...It.burntUmber,pigmentId:"burntUmber"},{...It.cadmiumRed,pigmentId:"cadmiumRed"},{...It.titaniumWhite,pigmentId:"titaniumWhite"}]}function ag(i,t,e,n,s){const r=n||i.title?.trim(),a=t.centroid[0]<.42?"western":t.centroid[0]>.58?"eastern":"central",o=t.closedRegions.length>=2?`${t.closedRegions.length} enclosed volumes`:t.closedRegions.length===1?"a prominent enclosed form":"expressive open contours",l=t.hasExplicitHorizon?`grounded by your horizontal line near ${Math.round(t.horizonY*100)}% depth`:"poised in an atmospheric studio plane",c=t.upperOrb?" illuminated by the celestial orb you placed above":"",h=t.verticalStructures>=2?` with ${t.verticalStructures} rising vertical anchors`:t.verticalStructures===1?" anchored by a strong upright silhouette":"",u=r||`Custom study of ${o}${h} in the ${a} field`,d=s==="refine"?"staying closely faithful to every contour you drew":s==="reimagine"?"taking bold interpretive liberties with light, atmosphere, and color temperature":"preserving your spatial scaffold while modeling volumetric light around every contour",f=n?`Guided by your note (“${n}”), I read your ${t.strokeCount} strokes as ${o}${h} ${l}${c}.`:`I read your ${t.strokeCount} strokes as ${o}${h} ${l}${c}.`;return e==="calligrapher"?{subject:u,mood:"Contemplative Xuan rice paper negative space and decisive sumi ink cadence",observationNote:`${f} I distilled your gesture into poised sumi washes and deliberate dry-brush accents, ${d}.`}:e==="machine"?{subject:u,mood:"Precision architectural drafting with Prussian cobalt washes and silverpoint sightlines",observationNote:`${f} Resolved structural symmetry (${Math.round(t.symmetryScore*100)}%) and focal balance (${t.centroid[0].toFixed(2)}, ${t.centroid[1].toFixed(2)}), ${d}.`}:{subject:u,mood:"Sunlit atelier chiaroscuro with rich oil impasto",observationNote:`${f} I began in vine charcoal before building pigment layers, ${d}.`}}const Te=384,Ee=480;async function og(i,t,e,n=""){const s=i.stance||t.stance||"shared",r=(i.description||i.title||"").trim();if(n&&i.rasterDataUrl)try{const f=new AbortController,g=window.setTimeout(()=>f.abort(),28e3),v=await fetch(`${n.replace(/\/$/,"")}/api/compose`,{method:"POST",headers:{"Content-Type":"application/json"},signal:f.signal,body:JSON.stringify({imageDataUrl:i.rasterDataUrl,subject:t.subject,mood:t.mood,description:r,imagePrompt:t.imagePrompt,stance:s,artistMode:e})});if(window.clearTimeout(g),v.ok){const m=await v.json();if(m.imageDataUrl){const p=await cg(m.imageDataUrl,i,t);if(p)return p}}}catch{}const a=document.createElement("canvas");a.width=Te,a.height=Ee;const o=a.getContext("2d",{willReadFrequently:!0});if(!o)throw new Error("Could not acquire 2D canvas context for target composition.");const l=new Float32Array(Te*Ee),c=new Float32Array(Te*Ee),h=xc(i,Te,Ee),u=_c(i.presetId);if(u&&(!r||r===u.title)){u.renderTarget(o,Te,Ee,e,l,c);const f=i.strokes.filter(g=>g.addedMidSession||g.id.startsWith("user-"));f.length>0&&Sc(o,f,Te,Ee,e,t.horizonY,l,c)}else lg(o,i,t,e,Te,Ee,l,c,h);const d=o.getImageData(0,0,Te,Ee);return{width:Te,height:Ee,rgba:d.data,dataUrl:a.toDataURL("image/png"),depthMap:l,saliencyMap:c,maskMap:h}}function xc(i,t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d",{willReadFrequently:!0}),r=new Float32Array(t*e);if(!s)return r;s.clearRect(0,0,t,e),s.lineCap="round",s.lineJoin="round",s.strokeStyle="#ffffff",s.lineWidth=Math.max(10,t*.045);for(const o of i.strokes)if(!(o.points.length<2)){s.beginPath(),s.moveTo(o.points[0].x*t,o.points[0].y*e);for(let l=1;l<o.points.length;l++)s.lineTo(o.points[l].x*t,o.points[l].y*e);s.stroke()}const a=s.getImageData(0,0,t,e).data;for(let o=0;o<t*e;o++)r[o]=a[o*4+3]/255;return r}function lg(i,t,e,n,s,r,a,o,l){const c=Ha(t),h=Math.max(.32,Math.min(.84,e.horizonY)),u=(t.description||t.title||"").toLowerCase(),d=t.stance||e.stance||"shared",f=/night|moon|star|space|galaxy|midnight|cosmic/.test(u),g=/sunset|dusk|twilight|dawn|sunrise|fire|volcano|autumn|desert/.test(u),v=/snow|winter|ice|arctic|frost|glacier/.test(u),m=/storm|rain|thunder|tempest|lightning/.test(u),p=/ocean|sea|wave|boat|ship|island|lighthouse|beach|whale/.test(u),x=i.createLinearGradient(0,0,s*.35,r*h);n==="calligrapher"?(x.addColorStop(0,f||m?"#9d9d9a":"#ded8ca"),x.addColorStop(.55,"#ede7d9"),x.addColorStop(1,"#f5efe0")):n==="machine"?(x.addColorStop(0,f?"#7a90b0":"#c6d1de"),x.addColorStop(.55,"#e2e4e4"),x.addColorStop(1,"#f0ede4")):f?(x.addColorStop(0,"#0f1930"),x.addColorStop(.45,"#1e325c"),x.addColorStop(.82,"#3d5178"),x.addColorStop(1,"#7c8ca6")):g?(x.addColorStop(0,"#2c2952"),x.addColorStop(.38,"#8a434a"),x.addColorStop(.74,"#d97e48"),x.addColorStop(1,"#f4cb80")):v?(x.addColorStop(0,"#4f6d8c"),x.addColorStop(.5,"#9cb3c7"),x.addColorStop(1,"#e8eef2")):m?(x.addColorStop(0,"#1e2736"),x.addColorStop(.45,"#414f61"),x.addColorStop(.8,"#8c8a82"),x.addColorStop(1,"#d6ba82")):d==="refine"?(x.addColorStop(0,"#788ea6"),x.addColorStop(.55,"#c4c9c8"),x.addColorStop(1,"#ece3d0")):(x.addColorStop(0,"#27426f"),x.addColorStop(.38,"#5a7899"),x.addColorStop(.76,"#cfa97a"),x.addColorStop(1,"#edd2a5")),i.fillStyle=x,i.fillRect(0,0,s,r);const S=c.upperOrb?c.upperOrb.cx*s:s*(d==="reimagine"?.72:.22),_=c.upperOrb?c.upperOrb.cy*r:r*.24,A=i.createRadialGradient(S,_,s*.02,S,_,s*(d==="reimagine"?.68:.52));n==="calligrapher"?(A.addColorStop(0,"rgba(252, 248, 238, 0.92)"),A.addColorStop(1,"rgba(230, 224, 210, 0)")):n==="machine"?(A.addColorStop(0,"rgba(248, 246, 238, 0.85)"),A.addColorStop(1,"rgba(180, 198, 220, 0)")):f?(A.addColorStop(0,"rgba(240, 244, 255, 0.92)"),A.addColorStop(.38,"rgba(155, 185, 230, 0.36)"),A.addColorStop(1,"rgba(20, 32, 60, 0)")):g?(A.addColorStop(0,"rgba(255, 238, 178, 0.96)"),A.addColorStop(.45,"rgba(232, 126, 72, 0.48)"),A.addColorStop(1,"rgba(54, 34, 64, 0)")):(A.addColorStop(0,"rgba(255, 242, 200, 0.92)"),A.addColorStop(.42,"rgba(232, 184, 108, 0.45)"),A.addColorStop(1,"rgba(46, 72, 110, 0)")),i.fillStyle=A,i.fillRect(0,0,s,r*(h+.15)),d==="reimagine"&&n==="painter"&&(i.fillStyle=f?"rgba(188, 208, 240, 0.22)":"rgba(242, 200, 134, 0.28)",i.beginPath(),i.ellipse(s*.52,r*.22,s*.44,r*.08,-.22,0,Math.PI*2),i.fill()),i.fillStyle=n==="calligrapher"?"rgba(145, 146, 142, 0.26)":n==="machine"?"rgba(84, 106, 138, 0.22)":v?"rgba(165, 186, 204, 0.55)":f?"rgba(24, 36, 58, 0.65)":"rgba(86, 98, 114, 0.48)",i.beginPath(),i.moveTo(0,r*(h+.02)),i.bezierCurveTo(s*.25,r*(h-.09),s*.55,r*(h-.03),s*.78,r*(h-.07)),i.quadraticCurveTo(s*.92,r*(h-.04),s,r*(h+.02)),i.lineTo(s,r),i.lineTo(0,r),i.closePath(),i.fill();const T=i.createLinearGradient(s*.15,r*h,s*.85,r);n==="calligrapher"?(T.addColorStop(0,"#c8c3b8"),T.addColorStop(.55,"#9d9a92"),T.addColorStop(1,"#5d5c58")):n==="machine"?(T.addColorStop(0,"#d8d5cc"),T.addColorStop(.55,"#9fa8b6"),T.addColorStop(1,"#4c5f7d")):p?(T.addColorStop(0,"#3e6288"),T.addColorStop(.45,"#244268"),T.addColorStop(1,"#122238")):v?(T.addColorStop(0,"#edf1f5"),T.addColorStop(.5,"#c4d2e0"),T.addColorStop(1,"#798da3")):f?(T.addColorStop(0,"#2a3748"),T.addColorStop(.5,"#1d2633"),T.addColorStop(1,"#11161e")):(T.addColorStop(0,"#8d7d52"),T.addColorStop(.4,"#565d3f"),T.addColorStop(.75,"#3b3729"),T.addColorStop(1,"#211d18")),i.fillStyle=T,i.fillRect(0,r*h,s,r*(1-h));const w=i.createRadialGradient(s*.28,r*(h+.12),s*.03,s*.36,r*(h+.16),s*.48);w.addColorStop(0,n==="calligrapher"?"rgba(246, 241, 228, 0.52)":n==="machine"?"rgba(240, 236, 224, 0.48)":"rgba(222, 182, 108, 0.44)"),w.addColorStop(1,"rgba(30, 26, 22, 0)"),i.fillStyle=w,i.fillRect(0,r*h,s,r*(1-h));for(let C=0;C<r;C++){const y=C/r;for(let M=0;M<s;M++){const L=C*s+M,G=y<h?.12+.14*(y/h):.34+.44*((y-h)/(1-h));a[L]=Math.min(1,Math.max(G,l[L]*.88)),o[L]=Math.min(1,.14+l[L]*.86)}}Sc(i,t.strokes,s,r,n,h,a,o)}function Sc(i,t,e,n,s,r,a,o){const c={painter:[{lit:"#e8c47a",mid:"#b67438",shadow:"#442619"},{lit:"#c96f52",mid:"#8e3528",shadow:"#331717"},{lit:"#9fb074",mid:"#486a52",shadow:"#1d2d28"},{lit:"#9bb4d2",mid:"#3a5682",shadow:"#18243b"},{lit:"#efe4cc",mid:"#b9a68b",shadow:"#4c4138"}],calligrapher:[{lit:"#cbc5b8",mid:"#5d5f60",shadow:"#191b1d"},{lit:"#dcd6c8",mid:"#7c7b75",shadow:"#222426"},{lit:"#b5afa2",mid:"#46494b",shadow:"#141618"}],machine:[{lit:"#d2dce6",mid:"#42618e",shadow:"#192a48"},{lit:"#e0d3be",mid:"#98754e",shadow:"#3a2c1e"},{lit:"#c7d2de",mid:"#314f7c",shadow:"#14223b"}]}[s];t.forEach((h,u)=>{const d=h.points;if(d.length<2)return;let f=1,g=0,v=1,m=0,p=0;for(let B=0;B<d.length;B++)f=Math.min(f,d[B].x),g=Math.max(g,d[B].x),v=Math.min(v,d[B].y),m=Math.max(m,d[B].y),B>0&&(p+=Math.hypot(d[B].x-d[B-1].x,d[B].y-d[B-1].y));const x=g-f,S=m-v,_=(f+g)*.5,A=(v+m)*.5,T=Math.hypot(x,S),w=Math.hypot(d[d.length-1].x-d[0].x,d[d.length-1].y-d[0].y),C=p>.08&&T>.03&&w<Math.max(.11,T*.44),y=c[u%c.length];if(m>r*.72&&x>.04&&(i.fillStyle=s==="calligrapher"?"rgba(26, 28, 30, 0.24)":"rgba(22, 18, 15, 0.36)",i.beginPath(),i.ellipse((_+.035)*e,Math.min(.95,m+.015)*n,Math.max(.04,x*.55)*e,Math.max(.014,S*.12)*n,.05,0,Math.PI*2),i.fill()),C){const B=A<.36&&Math.abs(x-S)<Math.max(x,S)*.55&&T<.32;i.save(),i.beginPath(),i.moveTo(d[0].x*e,d[0].y*n);for(let O=1;O<d.length;O++)i.lineTo(d[O].x*e,d[O].y*n);if(i.closePath(),B&&s==="painter"){const O=i.createRadialGradient(_*e,A*n,e*.01,_*e,A*n,Math.max(x,S)*e*.75);O.addColorStop(0,"#fff7d8"),O.addColorStop(.55,"#e8b65e"),O.addColorStop(1,"#c87e3c"),i.fillStyle=O}else{const O=i.createRadialGradient((f+x*.28)*e,(v+S*.28)*n,Math.max(3,T*e*.06),(f+x*.65)*e,(v+S*.68)*n,Math.max(18,T*e*.95));O.addColorStop(0,y.lit),O.addColorStop(.48,y.mid),O.addColorStop(1,y.shadow),i.fillStyle=O}i.fill(),i.strokeStyle=s==="calligrapher"?"rgba(24, 26, 28, 0.78)":"rgba(255, 242, 210, 0.55)",i.lineWidth=Math.max(2.5,e*.011),i.lineCap="round",i.lineJoin="round",i.stroke(),i.restore()}else{const B=Math.max(e*.022,Math.min(e*.065,T*e*.14));i.save(),i.lineCap="round",i.lineJoin="round",i.strokeStyle=y.shadow,i.lineWidth=B*1.12,i.beginPath(),i.moveTo(d[0].x*e+4,d[0].y*n+4);for(let O=1;O<d.length;O++)i.lineTo(d[O].x*e+4,d[O].y*n+4);i.stroke(),i.strokeStyle=y.mid,i.lineWidth=B*.88,i.beginPath(),i.moveTo(d[0].x*e,d[0].y*n);for(let O=1;O<d.length;O++)i.lineTo(d[O].x*e,d[O].y*n);i.stroke(),i.strokeStyle=y.lit,i.lineWidth=Math.max(2,B*.36),i.beginPath(),i.moveTo(d[0].x*e-2.5,d[0].y*n-2.5);for(let O=1;O<d.length;O++)i.lineTo(d[O].x*e-2.5,d[O].y*n-2.5);i.stroke(),i.restore()}const M=Math.max(0,Math.floor((f-.05)*e)),L=Math.min(e-1,Math.ceil((g+.05)*e)),G=Math.max(0,Math.floor((v-.05)*n)),k=Math.min(n-1,Math.ceil((m+.05)*n));for(let B=G;B<=k;B++)for(let O=M;O<=L;O++){const z=B*e+O;a[z]=Math.max(a[z],.65+B/n*.3),o[z]=Math.max(o[z],.82)}})}async function cg(i,t,e){return new Promise(n=>{const s=new Image;s.crossOrigin="anonymous",s.onload=()=>{const r=document.createElement("canvas");r.width=Te,r.height=Ee;const a=r.getContext("2d",{willReadFrequently:!0});if(!a)return n(null);a.drawImage(s,0,0,Te,Ee);const o=a.getImageData(0,0,Te,Ee).data,l=xc(t,Te,Ee),c=new Float32Array(Te*Ee),h=new Float32Array(Te*Ee);for(let u=0;u<Ee;u++){const d=u/Ee;for(let f=0;f<Te;f++){const g=u*Te+f;c[g]=Math.min(1,Math.max(d*.7,l[g]*.9)),h[g]=Math.min(1,.2+l[g]*.8)}}n({width:Te,height:Ee,rgba:o,dataUrl:r.toDataURL("image/png"),depthMap:c,saliencyMap:h,maskMap:l})},s.onerror=()=>n(null),s.src=i})}function ji(i,t,e,n={}){const s=document.createElement("canvas");s.width=t,s.height=e;const r=s.getContext("2d");if(!r)return s;if(n.transparent)r.clearRect(0,0,t,e);else{r.fillStyle=n.paperColor||"#f7f3ea",r.fillRect(0,0,t,e),r.fillStyle="rgba(20, 19, 17, 0.025)";for(let a=0;a<180;a++){const o=a*73%100*.01*t,l=a*137%100*.01*e;r.fillRect(o,l,2,2)}}r.lineCap="round",r.lineJoin="round";for(const a of i.strokes){if(a.points.length<2)continue;r.strokeStyle=a.addedMidSession?n.transparent?"#f0c66c":"#9c5a21":n.strokeColor||"#1e1b18",r.lineWidth=n.lineWidth??Math.max(2.2,t*.0085),r.beginPath(),r.moveTo(a.points[0].x*t,a.points[0].y*e);for(let l=1;l<a.points.length;l++){const c=a.points[l-1],h=a.points[l],u=(c.x+h.x)*.5*t,d=(c.y+h.y)*.5*e;r.quadraticCurveTo(c.x*t,c.y*e,u,d)}const o=a.points[a.points.length-1];r.lineTo(o.x*t,o.y*e),r.stroke()}return s}const hg=Object.keys(It).map(i=>({id:i,rgb:It[i].rgb}));function ug(i){let t="yellowOchre",e=1/0;for(const n of hg){const s=i[0]-n.rgb[0],r=i[1]-n.rgb[1],a=i[2]-n.rgb[2],o=s*s*1.1+r*r*1.3+a*a*.9;o<e&&(e=o,t=n.id)}return t}function dg(i){return Math.max(0,["ultramarine","viridian","burntUmber","yellowOchre","cadmiumRed","ivoryBlack","titaniumWhite"].indexOf(i))}function js(i,t,e){const n=Math.max(0,Math.min(i.width-1,Math.round(t*(i.width-1)))),r=(Math.max(0,Math.min(i.height-1,Math.round((1-e)*(i.height-1))))*i.width+n)*4;return[i.rgba[r]/255,i.rgba[r+1]/255,i.rgba[r+2]/255]}function $r(i,t,e,n,s){const r=Math.max(0,Math.min(t-1,Math.round(n*(t-1)))),a=Math.max(0,Math.min(e-1,Math.round((1-s)*(e-1))));return i[a*t+r]}class fg{w=96;h=120;targetRgb;currentRgb;constructor(t,e){this.targetRgb=new Float32Array(this.w*this.h*3),this.currentRgb=new Float32Array(this.w*this.h*3);for(let n=0;n<this.h;n++){const s=Math.min(t.height-1,Math.floor((n+.5)/this.h*t.height));for(let r=0;r<this.w;r++){const a=Math.min(t.width-1,Math.floor((r+.5)/this.w*t.width)),o=(s*t.width+a)*4,l=(n*this.w+r)*3;this.targetRgb[l+0]=t.rgba[o+0]/255,this.targetRgb[l+1]=t.rgba[o+1]/255,this.targetRgb[l+2]=t.rgba[o+2]/255,this.currentRgb[l+0]=e[0],this.currentRgb[l+1]=e[1],this.currentRgb[l+2]=e[2]}}}pixelError(t,e){const n=(e*this.w+t)*3,s=this.targetRgb[n+0]-this.currentRgb[n+0],r=this.targetRgb[n+1]-this.currentRgb[n+1],a=this.targetRgb[n+2]-this.currentRgb[n+2];return Math.sqrt(s*s*.3+r*r*.59+a*a*.11)}splatStroke(t){const e=Math.max(1.2,t.width*this.w*.95),n=Math.ceil(e),s=Math.min(.92,t.opacity*.85),r=t.points;for(let a=0;a<r.length;a++){const o=r[a],l=o.color||t.color,c=o.u*(this.w-1),h=(1-o.v)*(this.h-1),u=Math.max(0,Math.floor(c-n)),d=Math.min(this.w-1,Math.ceil(c+n)),f=Math.max(0,Math.floor(h-n)),g=Math.min(this.h-1,Math.ceil(h+n)),v=e*e;for(let m=f;m<=g;m++){const p=m-h;for(let x=u;x<=d;x++){const S=x-c,_=S*S+p*p;if(_>v)continue;const A=1-Math.sqrt(_)/Math.max(e,.5),T=s*(.45+.55*A),w=(m*this.w+x)*3;this.currentRgb[w+0]=this.currentRgb[w+0]*(1-T)+l[0]*T,this.currentRgb[w+1]=this.currentRgb[w+1]*(1-T)+l[1]*T,this.currentRgb[w+2]=this.currentRgb[w+2]*(1-T)+l[2]*T}}}}}function pg(i){const n=new Float32Array(11520);for(let v=0;v<120;v++){const m=Math.min(i.height-1,Math.floor(v/120*i.height));for(let p=0;p<96;p++){const x=Math.min(i.width-1,Math.floor(p/96*i.width)),S=(m*i.width+x)*4;n[v*96+p]=(.299*i.rgba[S]+.587*i.rgba[S+1]+.114*i.rgba[S+2])/255}}const s=new Float32Array(11520),r=new Float32Array(11520),a=new Float32Array(11520),o=new Float32Array(11520);for(let v=1;v<119;v++)for(let m=1;m<95;m++){const p=n[(v-1)*96+(m-1)],x=n[(v-1)*96+m],S=n[(v-1)*96+(m+1)],_=n[v*96+(m-1)],A=n[v*96+(m+1)],T=n[(v+1)*96+(m-1)],w=n[(v+1)*96+m],C=n[(v+1)*96+(m+1)],y=S+2*A+C-(p+2*_+T),M=-(T+2*w+C-(p+2*x+S)),L=v*96+m;s[L]=y*y,r[L]=y*M,a[L]=M*M,o[L]=Math.hypot(y,M)}const l=v=>{const m=new Float32Array(11520),p=new Float32Array(11520),x=2;for(let S=0;S<120;S++)for(let _=0;_<96;_++){let A=0,T=0;for(let w=-x;w<=x;w++){const C=_+w;C>=0&&C<96&&(A+=v[S*96+C],T++)}m[S*96+_]=A/T}for(let S=0;S<120;S++)for(let _=0;_<96;_++){let A=0,T=0;for(let w=-x;w<=x;w++){const C=S+w;C>=0&&C<120&&(A+=m[C*96+_],T++)}p[S*96+_]=A/T}return p},c=l(l(s)),h=l(l(r)),u=l(l(a)),d=new Float32Array(11520),f=new Float32Array(11520),g=new Float32Array(11520);for(let v=0;v<11520;v++){const m=c[v],p=h[v],x=u[v],S=m+x,_=m-x,A=Math.sqrt(Math.max(0,_*_+4*p*p)),T=.5*(S+A),w=.5*(S-A);let C=-p,y=m-w;const M=Math.hypot(C,y);M>1e-5?(C/=M,y/=M):(C=.94,y=.34),C<-.15&&(C=-C,y=-y),d[v]=C,f[v]=y,g[v]=S>1e-5?(T-w)/S:0}return{width:96,height:120,tx:d,ty:f,coherence:g,gradMag:o}}function Al(i,t,e){const n=Math.max(0,Math.min(i.width-1,Math.round(t*(i.width-1)))),r=Math.max(0,Math.min(i.height-1,Math.round((1-e)*(i.height-1))))*i.width+n;return[i.tx[r],i.ty[r],i.coherence[r]]}function mg(i,t,e,n,s,r,a,o,l=.8){const c=f=>{const g=[];let v=e,m=n,p=0,x=0;for(let S=0;S<r;S++){let[_,A]=Al(t,v,m);_*=f,A*=f,S>0&&_*p+A*x<0&&(_=-_,A=-A),p=_,x=A;const T=v+_*s,w=m+A*s*.8;if(T<.015||T>.985||w<.015||w>.985)break;const C=js(i,T,w);if(Math.hypot(C[0]-o[0],C[1]-o[1],C[2]-o[2])>a)break;g.push({u:T,v:w,col:C}),v=T,m=w}return g},h=c(-1).reverse(),u=c(1),d=[...h,{u:e,v:n,col:o},...u];if(d.length===1){const[f,g]=Al(t,e,n),v=f*s*.45,m=g*s*.45*.8,p=Math.max(.015,Math.min(.985,e-v)),x=Math.max(.015,Math.min(.985,n-m)),S=Math.max(.015,Math.min(.985,e+v)),_=Math.max(.015,Math.min(.985,n+m));return[{u:p,v:x,pressure:l*.72,color:o},{u:S,v:_,pressure:l*.84,color:o}]}return d.map((f,g)=>{const v=d.length>1?g/(d.length-1):.5,m=Math.sin(v*Math.PI);return{u:f.u,v:f.v,pressure:Math.max(.35,l*(.52+.48*m)),color:f.col}})}function gg(i){let t=i>>>0||12345;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Mc(i,t=14){if(i.length<=2)return i.map(a=>({u:Math.max(.03,Math.min(.97,a.x)),v:Math.max(.03,Math.min(.97,1-a.y)),pressure:a.pressure??.72}));const e=Math.max(1,Math.floor((i.length-1)/(t-1))),n=[];for(let a=0;a<i.length;a+=e){const o=i[a];n.push({u:Math.max(.03,Math.min(.97,o.x)),v:Math.max(.03,Math.min(.97,1-o.y)),pressure:o.pressure??.72})}const s=i[i.length-1],r=n[n.length-1];return Math.hypot(r.u-s.x,r.v-(1-s.y))>.008&&n.push({u:Math.max(.03,Math.min(.97,s.x)),v:Math.max(.03,Math.min(.97,1-s.y)),pressure:s.pressure??.65}),n}function vg(i,t,e,n){const s=pg(t),r=n==="calligrapher"?[.955,.933,.875]:n==="machine"?[.945,.937,.91]:[.937,.91,.859],a=new fg(t,r),o=gg(i.strokes.length*997+n.charCodeAt(0)*131+Math.round(e.horizonY*1e3)),l=[];let c=1;const h=n==="painter"?"charcoal":n==="calligrapher"?"bamboo":"silverpoint";if(n==="machine"){const v=1-e.horizonY,m=e.focalPoint[0],p=1-e.focalPoint[1],x=[.22,.3,.44];l.push({id:c++,stage:1,tool:"silverpoint",points:[{u:.05,v,pressure:.55},{u:.5,v,pressure:.62},{u:.95,v,pressure:.52}],color:x,width:.005,opacity:.42,impasto:.04,wetness:.2,bristleRoughness:.3,capillaryBleed:0,pigmentId:"ivoryBlack",pigmentCluster:5,speed:1.8}),l.push({id:c++,stage:1,tool:"silverpoint",points:[{u:m,v:.08,pressure:.5},{u:m,v:p,pressure:.6},{u:m,v:.92,pressure:.5}],color:x,width:.0045,opacity:.36,impasto:.04,wetness:.2,bristleRoughness:.3,capillaryBleed:0,pigmentId:"ivoryBlack",pigmentCluster:5,speed:1.8})}for(const v of i.strokes){if(v.points.length<2)continue;const m=Mc(v.points,n==="calligrapher"?10:14);if(m.length<2)continue;const p=n==="painter"?[.22,.19,.16]:n==="calligrapher"?[.42,.42,.41]:[.22,.26,.34];l.push({id:c++,stage:1,tool:h,points:m,color:p,width:n==="calligrapher"?.013:n==="machine"?.006:.01,opacity:n==="calligrapher"?.42:n==="machine"?.58:.52,impasto:.04,wetness:n==="calligrapher"?.78:.12,bristleRoughness:.62,capillaryBleed:n==="calligrapher"?.5:0,pigmentId:"ivoryBlack",pigmentCluster:5,speed:n==="calligrapher"?.95:1.35,pauseBefore:n==="calligrapher"?.25:.04})}const u=v=>{const m=[],{w:p,h:x}=a;for(let A=0;A<x;A+=v.cellSize)for(let T=0;T<p;T+=v.cellSize){const w=Math.min(x,A+v.cellSize),C=Math.min(p,T+v.cellSize);if(v.coverEntireCanvas){const U=T+(C-T)*(.34+o()*.32),J=A+(w-A)*(.34+o()*.32),at=Math.max(.02,Math.min(.98,U/p)),ut=Math.max(.02,Math.min(.98,1-J/x)),wt=$r(t.depthMap,t.width,t.height,at,ut);m.push({err:1,u:at,v:ut,depth:wt});continue}let y=-1,M=T,L=A,G=0,k=0;for(let U=A;U<w;U++)for(let J=T;J<C;J++){const at=a.pixelError(J,U);G+=at,k++,at>y&&(y=at,M=J,L=U)}const B=G/Math.max(1,k);if(B<v.errorThreshold&&y<v.errorThreshold*1.45)continue;const O=(M+.5)/p,z=1-(L+.5)/x;if(v.skipBrightPaper!==void 0){const U=js(t,O,z);if(.299*U[0]+.587*U[1]+.114*U[2]>v.skipBrightPaper)continue}if(v.onlyHighlightsOrDarks){const U=js(t,O,z),J=.299*U[0]+.587*U[1]+.114*U[2];if($r(s.gradMag,s.width,s.height,O,z)<.045&&y<.16||J>.24&&J<.72&&y<.15)continue}const q=$r(t.depthMap,t.width,t.height,O,z);m.push({err:y+B*.5,u:O,v:z,depth:q})}v.coverEntireCanvas||m.sort((A,T)=>T.err-A.err);const S=v.coverEntireCanvas?m:m.slice(0,v.maxStrokes),_=[];for(const A of S){const T=js(t,A.u,A.v),w=mg(t,s,A.u,A.v,v.stepLen,v.maxSteps,v.colorTolerance,T,.82);if(w.length<2)continue;const C=ug(T),y={id:c++,stage:v.stage,tool:v.tool,points:w,color:T,width:v.radiusMin+o()*(v.radiusMax-v.radiusMin),opacity:v.opacity,impasto:v.impasto,wetness:v.wetness,bristleRoughness:v.bristleRoughness,capillaryBleed:v.capillaryBleed,pigmentId:C,pigmentCluster:dg(C),speed:v.speed,pauseBefore:n==="calligrapher"&&v.stage>=3?.16:0};a.splatStroke(y),_.push({stroke:y,depth:A.depth})}return _.sort((A,T)=>{const w=Math.floor(A.depth*3),C=Math.floor(T.depth*3);return w!==C?w-C:A.stroke.pigmentCluster-T.stroke.pigmentCluster}),_.map(A=>A.stroke)};n==="calligrapher"?(l.push(...u({stage:2,cellSize:16,errorThreshold:.08,maxStrokes:20,radiusMin:.052,radiusMax:.068,stepLen:.04,maxSteps:5,colorTolerance:.22,tool:"bamboo",opacity:.36,impasto:.05,wetness:.92,bristleRoughness:.42,capillaryBleed:.9,speed:1.05,skipBrightPaper:.85})),l.push(...u({stage:3,cellSize:9,errorThreshold:.08,maxStrokes:38,radiusMin:.024,radiusMax:.036,stepLen:.028,maxSteps:5,colorTolerance:.16,tool:"bamboo",opacity:.66,impasto:.08,wetness:.84,bristleRoughness:.62,capillaryBleed:.68,speed:1.15,skipBrightPaper:.78})),l.push(...u({stage:4,cellSize:5,errorThreshold:.09,maxStrokes:42,radiusMin:.012,radiusMax:.02,stepLen:.018,maxSteps:4,colorTolerance:.12,tool:"bamboo",opacity:.86,impasto:.1,wetness:.68,bristleRoughness:.78,capillaryBleed:.35,speed:1.25,skipBrightPaper:.66})),l.push({id:c++,stage:5,tool:"knife",points:[{u:.11,v:.13,pressure:.92},{u:.11,v:.115,pressure:.92}],color:[.74,.21,.16],width:.015,opacity:.9,impasto:.22,wetness:.45,bristleRoughness:.35,capillaryBleed:.08,pigmentId:"cadmiumRed",pigmentCluster:4,speed:.85,pauseBefore:.3,dipBefore:!0})):n==="machine"?(l.push(...u({stage:2,cellSize:14,errorThreshold:.06,maxStrokes:36,radiusMin:.05,radiusMax:.064,stepLen:.036,maxSteps:5,colorTolerance:.18,tool:"silverpoint",opacity:.44,impasto:.04,wetness:.72,bristleRoughness:.32,capillaryBleed:.18,speed:1.9,skipBrightPaper:.91})),l.push(...u({stage:3,cellSize:8,errorThreshold:.065,maxStrokes:80,radiusMin:.022,radiusMax:.032,stepLen:.024,maxSteps:5,colorTolerance:.12,tool:"silverpoint",opacity:.64,impasto:.07,wetness:.48,bristleRoughness:.4,capillaryBleed:0,speed:2.1})),l.push(...u({stage:4,cellSize:5,errorThreshold:.065,maxStrokes:110,radiusMin:.012,radiusMax:.019,stepLen:.016,maxSteps:4,colorTolerance:.09,tool:"silverpoint",opacity:.82,impasto:.09,wetness:.3,bristleRoughness:.34,capillaryBleed:0,speed:2.25})),l.push(...u({stage:5,cellSize:4,errorThreshold:.075,maxStrokes:38,radiusMin:.007,radiusMax:.012,stepLen:.012,maxSteps:3,colorTolerance:.08,tool:"silverpoint",opacity:.9,impasto:.12,wetness:.25,bristleRoughness:.25,capillaryBleed:0,speed:2.15,onlyHighlightsOrDarks:!0}))):(l.push(...u({stage:2,cellSize:14,errorThreshold:0,maxStrokes:80,radiusMin:.072,radiusMax:.092,stepLen:.044,maxSteps:5,colorTolerance:.34,tool:"filbert",opacity:.82,impasto:.06,wetness:.82,bristleRoughness:.28,capillaryBleed:0,speed:2.4,coverEntireCanvas:!0})),l.push(...u({stage:3,cellSize:8,errorThreshold:.045,maxStrokes:86,radiusMin:.028,radiusMax:.04,stepLen:.026,maxSteps:5,colorTolerance:.14,tool:"filbert",opacity:.86,impasto:.15,wetness:.84,bristleRoughness:.36,capillaryBleed:0,speed:2.5})),l.push(...u({stage:4,cellSize:5,errorThreshold:.045,maxStrokes:140,radiusMin:.015,radiusMax:.023,stepLen:.018,maxSteps:4,colorTolerance:.1,tool:"sable",opacity:.92,impasto:.21,wetness:.88,bristleRoughness:.3,capillaryBleed:0,speed:2.75})),l.push(...u({stage:5,cellSize:4,errorThreshold:.055,maxStrokes:42,radiusMin:.008,radiusMax:.015,stepLen:.012,maxSteps:3,colorTolerance:.085,tool:"sable",opacity:.94,impasto:.4,wetness:.95,bristleRoughness:.28,capillaryBleed:0,speed:2.6,onlyHighlightsOrDarks:!0})));let d=null,f=0,g=0;for(let v=0;v<l.length;v++){const m=l[v],p=m.stage!==g,x=d!==null&&m.pigmentId!==d,S=n==="calligrapher"?6:m.stage>=4?20:13;m.stage>=2&&(p||x&&f>=6||f>=S?(m.dipBefore=!0,x&&m.stage>=3&&v%7===0?m.rinseBefore=!0:p&&m.stage>=3&&(m.wipeBefore=!0),f=0):f++),d=m.pigmentId,g=m.stage}return l}function _g(i,t,e){const n=[];let s=e;for(const r of i){if(r.points.length<2)continue;const a=Mc(r.points,14);if(!(a.length<2)){if(t==="calligrapher"){const o=a.map((l,c)=>({...l,pressure:l.pressure*(1-.88*c/(a.length-1))}));n.push({id:s++,stage:4,tool:"bamboo",points:o,color:[.12,.13,.14],width:.023,opacity:.86,impasto:.05,wetness:.82,bristleRoughness:.66,capillaryBleed:.68,pigmentId:"ivoryBlack",pigmentCluster:2,speed:1.05,pauseBefore:.25,dipBefore:!0,isIntervention:!0});continue}if(t==="machine"){const o=Math.min(5,a.length-1),l=Array.from({length:o+1},(c,h)=>({...a[Math.round(h*(a.length-1)/o)],pressure:.64}));n.push({id:s++,stage:4,tool:"silverpoint",points:l,color:[.14,.25,.43],width:.008,opacity:.88,impasto:.04,wetness:.24,bristleRoughness:.28,capillaryBleed:0,pigmentId:"ultramarine",pigmentCluster:2,speed:2.1,dipBefore:!0,isIntervention:!0});continue}n.push({id:s++,stage:3,tool:"filbert",points:a.map(o=>({u:Math.min(.97,o.u+.008),v:Math.max(.03,o.v-.008),pressure:o.pressure*.85})),color:[.24,.18,.16],width:.022,opacity:.65,impasto:.25,wetness:.9,bristleRoughness:.45,capillaryBleed:0,pigmentId:"burntUmber",pigmentCluster:2,speed:1.2,dipBefore:!0,isIntervention:!0}),n.push({id:s++,stage:4,tool:"sable",points:a,color:[.76,.38,.23],width:.016,opacity:.86,impasto:.42,wetness:.92,bristleRoughness:.42,capillaryBleed:0,pigmentId:"cadmiumRed",pigmentCluster:4,speed:1.25,dipBefore:!0,isIntervention:!0}),n.push({id:s++,stage:5,tool:"sable",points:a.map(o=>({u:Math.max(.03,o.u-.004),v:Math.min(.97,o.v+.004),pressure:o.pressure*.9})),color:[.95,.84,.56],width:.009,opacity:.92,impasto:.72,wetness:.98,bristleRoughness:.35,capillaryBleed:0,pigmentId:"yellowOchre",pigmentCluster:3,speed:1.2,isIntervention:!0})}}return n}function xg(i,t){const n={stage:5,tool:i==="calligrapher"?"bamboo":i==="machine"?"silverpoint":"sable",color:i==="calligrapher"?[.74,.21,.16]:i==="machine"?[.16,.26,.48]:[.22,.16,.12],width:.0055,opacity:.88,impasto:i==="painter"?.42:.1,wetness:.85,bristleRoughness:.3,capillaryBleed:i==="calligrapher"?.15:0,pigmentId:i==="calligrapher"?"cadmiumRed":"burntUmber",pigmentCluster:2,speed:.95,isSignature:!0};return[{...n,id:t,dipBefore:!0,points:[{u:.845,v:.102,pressure:.72},{u:.84,v:.062,pressure:.78}]},{...n,id:t+1,points:[{u:.875,v:.104,pressure:.75},{u:.869,v:.06,pressure:.82}]},{...n,id:t+2,points:[{u:.83,v:.058,pressure:.65},{u:.865,v:.054,pressure:.72},{u:.91,v:.062,pressure:.55}]}]}class Cl{canvas;ctx;baseStrokes;strokes=[];currentStroke=null;drawing=!1;strokeStartMs=0;interventionMode;onChange;strokeSeq=1;constructor(t){this.canvas=t.canvas;const e=this.canvas.getContext("2d");if(!e)throw new Error("Could not initialize 2D context for SketchPad.");this.ctx=e,this.baseStrokes=t.baseStrokes?t.baseStrokes.map(n=>({...n,points:[...n.points]})):[],this.interventionMode=!!t.interventionMode,this.onChange=t.onChange,this.canvas.width=480,this.canvas.height=600,this.bindEvents(),this.redraw()}bindEvents(){this.canvas.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerUp)}destroy(){this.canvas.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerUp)}toNormalizedPoint(t){const e=this.canvas.getBoundingClientRect(),n=Math.max(.01,Math.min(.99,(t.clientX-e.left)/Math.max(1,e.width))),s=Math.max(.01,Math.min(.99,(t.clientY-e.top)/Math.max(1,e.height))),r=t.pressure&&t.pressure>0?Math.max(.25,Math.min(1,t.pressure)):.72;return{x:n,y:s,pressure:r,t:performance.now()-this.strokeStartMs}}handlePointerDown=t=>{if(t.button!==0&&t.pointerType==="mouse")return;t.preventDefault(),this.drawing=!0,this.strokeStartMs=performance.now();const e=this.toNormalizedPoint(t);this.currentStroke={id:`user-${Date.now()}-${this.strokeSeq++}`,points:[e],addedMidSession:this.interventionMode},this.strokes.push(this.currentStroke),this.redraw()};handlePointerMove=t=>{if(!this.drawing||!this.currentStroke)return;const e=this.toNormalizedPoint(t),n=this.currentStroke.points,s=n[n.length-1];Math.hypot(e.x-s.x,e.y-s.y)<.004||(n.push(e),this.redraw())};handlePointerUp=()=>{if(this.drawing){if(this.drawing=!1,this.currentStroke&&this.currentStroke.points.length===1){const t=this.currentStroke.points[0];this.currentStroke.points.push({x:Math.min(.99,t.x+.008),y:Math.min(.99,t.y+.004),pressure:t.pressure,t:t.t+20})}this.currentStroke=null,this.redraw(),this.onChange?.(this.getAllStrokes())}};loadPresetSketch(t){this.baseStrokes=[],this.strokes=t.strokes.map(e=>({...e,points:e.points.map(n=>({...n}))})),this.redraw(),this.onChange?.(this.getAllStrokes())}addProgrammaticStroke(t){const e={id:`user-prog-${this.strokeSeq++}`,addedMidSession:this.interventionMode,points:t.map(([n,s],r)=>({x:n,y:s,pressure:.76,t:r*16}))};this.strokes.push(e),this.redraw(),this.onChange?.(this.getAllStrokes())}undo(){this.strokes.length!==0&&(this.strokes.pop(),this.redraw(),this.onChange?.(this.getAllStrokes()))}clear(){this.strokes=[],this.redraw(),this.onChange?.(this.getAllStrokes())}getNewStrokes(){return this.strokes.filter(t=>t.points.length>=2)}getAllStrokes(){return[...this.baseStrokes,...this.strokes].filter(t=>t.points.length>=2)}toDataUrl(){return this.canvas.toDataURL("image/png")}redraw(){const t=this.canvas.width,e=this.canvas.height,n=this.ctx;n.fillStyle="#fbf8f1",n.fillRect(0,0,t,e),n.strokeStyle="rgba(20, 19, 17, 0.05)",n.lineWidth=1,n.strokeRect(18,18,t-36,e-36),this.baseStrokes.length>0&&this.drawStrokeList(this.baseStrokes,"rgba(20, 19, 17, 0.28)",2.4);const s=this.interventionMode?"#a85a1c":"#1b1917";this.drawStrokeList(this.strokes,s,this.interventionMode?3.8:3.2)}drawStrokeList(t,e,n){const s=this.canvas.width,r=this.canvas.height,a=this.ctx;a.save(),a.strokeStyle=e,a.lineCap="round",a.lineJoin="round",a.lineWidth=n;for(const o of t){const l=o.points;if(l.length<2)continue;a.beginPath(),a.moveTo(l[0].x*s,l[0].y*r);for(let h=1;h<l.length;h++){const u=l[h-1],d=l[h],f=(u.x+d.x)*.5*s,g=(u.y+d.y)*.5*r;a.quadraticCurveTo(u.x*s,u.y*r,f,g)}const c=l[l.length-1];a.lineTo(c.x*s,c.y*r),a.stroke()}a.restore()}}const jr=[{key:"observing",label:"Observing"},{key:"charcoal",label:"Charcoal Gesture"},{key:"underpainting",label:"Underpainting"},{key:"modeling",label:"Form Modeling"},{key:"impasto",label:"Impasto & Light"},{key:"complete",label:"Complete"}];class Sg{root;handlers;activeSketchPad=null;selectedMode="painter";selectedStance="shared";selectedPresetId;activeCamera="studio";activePace="studio";activeStage="idle";paused=!1;soundOn=!1;calmOn=!1;arrivalMode=!0;currentTelemetry=null;currentSketch=null;coSigChoice="together";coSigApplied=!1;xrayValue=0;hasFilm=!1;worldVersionsCount=0;sigStrokes=[];topBarEl;bottomBarEl;drawerSlotEl;modalSlotEl;toastEl;toastTimer=0;constructor(t,e,n){this.root=t,this.handlers=e,this.calmOn=n,this.buildShell(),this.renderTopBar(),this.renderBottomBar()}buildShell(){this.root.innerHTML="",this.topBarEl=document.createElement("div"),this.topBarEl.className="top-bar",this.bottomBarEl=document.createElement("div"),this.bottomBarEl.className="bottom-bar",this.drawerSlotEl=document.createElement("div"),this.drawerSlotEl.className="overlay-slot",this.modalSlotEl=document.createElement("div"),this.modalSlotEl.className="overlay-slot",this.toastEl=document.createElement("div"),this.toastEl.className="studio-toast",this.toastEl.setAttribute("role","status"),this.root.append(this.topBarEl,this.bottomBarEl,this.drawerSlotEl,this.modalSlotEl,this.toastEl)}showToast(t,e=2600){this.toastEl.textContent=t,this.toastEl.classList.add("visible"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("visible")},e)}setState(t){t.arrivalMode!==void 0&&(this.arrivalMode=t.arrivalMode),t.stage!==void 0&&(this.activeStage=t.stage),t.camera!==void 0&&(this.activeCamera=t.camera),t.pace!==void 0&&(this.activePace=t.pace),t.paused!==void 0&&(this.paused=t.paused),t.soundOn!==void 0&&(this.soundOn=t.soundOn),t.calmOn!==void 0&&(this.calmOn=t.calmOn),t.mode!==void 0&&(this.selectedMode=t.mode),t.sketch!==void 0&&(this.currentSketch=t.sketch),t.telemetry!==void 0&&(this.currentTelemetry=t.telemetry),t.hasFilm!==void 0&&(this.hasFilm=t.hasFilm),t.worldVersionsCount!==void 0&&(this.worldVersionsCount=t.worldVersionsCount),this.renderTopBar(),this.renderBottomBar()}renderTopBar(){const t=!this.arrivalMode,e=Ke[this.selectedMode].name;this.topBarEl.innerHTML=`
      <header class="museum-plate interactive ${t?"compact":""}">
        <div class="museum-kicker">Things Unimagined · Collection 04</div>
        <h1 class="museum-title">THE SECOND HAND</h1>
        <p class="museum-subtitle">Draw anything. Watch another intelligence bring it to life, brushstroke by brushstroke.</p>
        ${this.arrivalMode?`
          <div class="arrival-actions">
            <button class="btn btn-primary" data-action="open-sketch">Draw Your Imagination</button>
            <button class="btn" data-action="watch-commission">Watch a Commission</button>
          </div>
        `:`<div style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);margin-top:4px;letter-spacing:0.06em;">
                ${e.toUpperCase()} · ${Ke[this.selectedMode].paperLabel.toUpperCase()}
              </div>`}
      </header>
      <div class="top-utilities interactive">
        <button class="btn btn-mono ${this.soundOn?"btn-active":""}" data-action="toggle-sound" aria-pressed="${this.soundOn}">
          ${this.soundOn?"Sound On":"Sound Off"}
        </button>
        <button class="btn btn-mono ${this.calmOn?"btn-active":""}" data-action="toggle-calm" aria-pressed="${this.calmOn}">
          Calm${this.calmOn?" · On":""}
        </button>
        <button class="btn btn-mono" data-action="open-archive">Archive</button>
      </div>
    `,this.topBarEl.querySelector('[data-action="open-sketch"]')?.addEventListener("click",()=>{this.openSketchDrawer()}),this.topBarEl.querySelector('[data-action="watch-commission"]')?.addEventListener("click",()=>{this.closeDrawer(),this.handlers.onWatchShowcase()}),this.topBarEl.querySelector('[data-action="toggle-sound"]')?.addEventListener("click",()=>{this.handlers.onToggleSound()}),this.topBarEl.querySelector('[data-action="toggle-calm"]')?.addEventListener("click",()=>{this.handlers.onToggleCalm()}),this.topBarEl.querySelector('[data-action="open-archive"]')?.addEventListener("click",()=>{this.openArchiveModal()})}renderBottomBar(){const t=jr.findIndex(a=>a.key===this.activeStage),e=!this.arrivalMode&&(this.activeStage==="charcoal"||this.activeStage==="underpainting"||this.activeStage==="modeling"),n=this.activeStage!=="idle"?`
      <div class="stage-ribbon interactive" aria-label="Painting stage progress">
        ${jr.map((a,o)=>`<span class="stage-step ${o===t?"active":o<t?"done":""}">${a.label}</span>${o<jr.length-1?'<span class="stage-sep">→</span>':""}`).join("")}
      </div>
    `:"",s=[{id:"studio",label:"Studio"},{id:"overShoulder",label:"Over Shoulder"},{id:"macro",label:"Wet Paint Macro"},{id:"palette",label:"Palette & Hand"}],r=[{id:"contemplative",label:"0.6×"},{id:"studio",label:"1×"},{id:"accelerated",label:"2.5×"}];this.bottomBarEl.innerHTML=`
      ${n}
      <nav class="studio-dock interactive" aria-label="Studio controls">
        <div class="dock-group">
          <span class="dock-label">View</span>
          ${s.map(a=>`<button class="btn btn-mono ${this.activeCamera===a.id?"btn-active":""}" data-cam="${a.id}">${a.label}</button>`).join("")}
        </div>
        <div class="dock-divider"></div>
        <div class="dock-group">
          <span class="dock-label">Pace</span>
          ${r.map(a=>`<button class="btn btn-mono ${this.activePace===a.id?"btn-active":""}" data-pace="${a.id}">${a.label}</button>`).join("")}
          <button class="btn btn-mono" data-action="toggle-pause">${this.paused?"Play":"Pause"}</button>
        </div>
        ${e?`
          <div class="dock-divider"></div>
          <button class="btn btn-ochre" data-action="add-mark">Add a mark to your sketch</button>
        `:""}
        ${this.arrivalMode?"":`
          <div class="dock-divider"></div>
          <button class="btn btn-mono" data-action="new-sketch">New Sketch</button>
        `}
        ${this.activeStage==="complete"?'<button class="btn btn-ochre btn-mono" data-action="open-reveal">Reveal & Provenance</button>':""}
      </nav>
    `,this.bottomBarEl.querySelectorAll("[data-cam]").forEach(a=>{a.addEventListener("click",()=>{const o=a.dataset.cam;this.handlers.onCameraPreset(o)})}),this.bottomBarEl.querySelectorAll("[data-pace]").forEach(a=>{a.addEventListener("click",()=>{const o=a.dataset.pace;this.handlers.onPaceChange(o)})}),this.bottomBarEl.querySelector('[data-action="toggle-pause"]')?.addEventListener("click",()=>{this.handlers.onTogglePause()}),this.bottomBarEl.querySelector('[data-action="add-mark"]')?.addEventListener("click",()=>{this.openInterventionDrawer()}),this.bottomBarEl.querySelector('[data-action="new-sketch"]')?.addEventListener("click",()=>{this.openSketchDrawer()}),this.bottomBarEl.querySelector('[data-action="open-reveal"]')?.addEventListener("click",()=>{this.openRevealDrawer()})}closeDrawer(){this.activeSketchPad&&(this.activeSketchPad.destroy(),this.activeSketchPad=null),this.drawerSlotEl.innerHTML=""}getActiveSketchPad(){return this.activeSketchPad}openSketchDrawer(){this.closeDrawer(),this.selectedPresetId=void 0;const t=document.createElement("aside");t.className="drawer-panel interactive",t.setAttribute("aria-label","Draw Your Imagination"),t.innerHTML=`
      <div class="drawer-header">
        <div>
          <h2 class="drawer-title">Draw Your Imagination</h2>
          <p class="drawer-note">Even a 5-second stick figure or hillside sketch becomes a live painting.</p>
        </div>
        <button class="btn btn-mono" data-action="close">Close</button>
      </div>

      <div class="sketch-canvas-frame">
        <canvas id="visitor-sketch-canvas"></canvas>
        <div class="sketch-hint" id="sketch-hint">Sketch here with pen, finger, or mouse…</div>
      </div>

      <div class="sketch-tools-row">
        <div class="dock-group">
          <button class="btn btn-mono" data-action="undo">Undo</button>
          <button class="btn btn-mono" data-action="clear">Clear</button>
        </div>
        <div class="dock-group">
          <span style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);" id="stroke-counter">0 strokes</span>
          <button class="btn btn-mono" data-action="scroll-options">Options ↓</button>
        </div>
      </div>

      <div id="sketch-options-section" style="display:flex;flex-direction:column;gap:12px;">
        <div>
          <label class="field-label" for="sketch-title-input">Describe What You Drew (Optional)</label>
          <input id="sketch-title-input" class="text-input" type="text" maxlength="120" placeholder="e.g., A cozy cabin in falling snow at dusk…" />
        </div>

        <div>
          <span class="field-label">How Should The Artist Respond?</span>
          <div class="artist-cards">
            <button class="artist-card ${this.selectedStance==="refine"?"selected":""}" data-stance="refine">
              <span class="artist-card-name">Refine</span>
              <span class="artist-card-med">Elevate my lines</span>
            </button>
            <button class="artist-card ${this.selectedStance==="shared"?"selected":""}" data-stance="shared">
              <span class="artist-card-name">Interpret</span>
              <span class="artist-card-med">Shared dialogue</span>
            </button>
            <button class="artist-card ${this.selectedStance==="reimagine"?"selected":""}" data-stance="reimagine">
              <span class="artist-card-name">Reimagine</span>
              <span class="artist-card-med">Artist's own take</span>
            </button>
          </div>
        </div>

        <div>
          <span class="field-label">Choose The Second Hand</span>
          <div class="artist-cards">
            ${["painter","calligrapher","machine"].map(u=>`
              <button class="artist-card ${this.selectedMode===u?"selected":""}" data-mode="${u}">
                <span class="artist-card-name">${Ke[u].name.replace("The ","")}</span>
                <span class="artist-card-med">${u==="painter"?"Oil Atelier":u==="calligrapher"?"Ink Pavilion":"Drafting Lab"}</span>
              </button>
            `).join("")}
          </div>
          <div id="artist-room-caption" style="font-size:11.5px;color:var(--ink-muted);margin-top:6px;line-height:1.35;">
            ${this.selectedMode==="painter"?"Sunlit beechwood oil atelier · warm impasto brushwork on Belgian linen.":this.selectedMode==="calligrapher"?"Kyoto shoji & cedar ink pavilion · ebonized master with bamboo Sumi wash on Xuan paper.":"Bauhaus blueprint drafting studio · brushed-titanium draftsman with silverpoint & Prussian wash."}
          </div>
        </div>

        <div>
          <span class="field-label">Or Start From a Curated Commission</span>
          <div class="preset-grid">
            ${Ri.map(u=>`
              <button class="preset-btn" data-preset="${u.id}">
                <span class="preset-btn-title">${u.shortTitle}</span>
                <span class="preset-btn-sub">${u.id==="castle"?"Tempest Hill":u.id==="pears"?"Still Life":u.id==="lighthouse"?"Coastal Dusk":"Sky Vessel"}</span>
              </button>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="drawer-footer">
        <button type="button" class="scroll-options-callout" id="scroll-options-callout" data-action="scroll-options">
          <span class="scroll-callout-text" id="scroll-callout-text">Scroll down to describe your drawing &amp; choose style</span>
          <span class="scroll-callout-arrow" aria-hidden="true">↓</span>
        </button>
        <button class="btn btn-primary" style="padding:12px 16px;font-size:13.5px;width:100%;" data-action="commission">
          Begin Live Painting
        </button>
      </div>
    `,this.drawerSlotEl.appendChild(t);const e=t.querySelector("#visitor-sketch-canvas"),n=t.querySelector("#sketch-hint"),s=t.querySelector("#stroke-counter"),r=t.querySelector("#sketch-title-input"),a=t.querySelector("#sketch-options-section"),o=t.querySelector("#scroll-options-callout"),l=t.querySelector("#scroll-callout-text"),c=t.querySelector("#artist-room-caption"),h=()=>{if(!o)return;const u=t.scrollHeight-t.clientHeight-t.scrollTop,d=t.scrollTop>110||u<70;o.classList.toggle("hidden-cue",d)};this.activeSketchPad=new Cl({canvas:e,onChange:u=>{if(n.classList.toggle("hidden",u.length>0),s.textContent=`${u.length} stroke${u.length===1?"":"s"}`,o&&l){const d=u.length>0;o.classList.toggle("has-strokes",d),l.textContent=d?"Done sketching? Scroll down to describe it & pick style":"Scroll down to describe your drawing & choose style"}h()}}),t.addEventListener("scroll",h,{passive:!0}),requestAnimationFrame(h),t.querySelector('[data-action="close"]')?.addEventListener("click",()=>this.closeDrawer()),t.querySelectorAll('[data-action="scroll-options"]').forEach(u=>{u.addEventListener("click",()=>{a?.scrollIntoView({behavior:"smooth",block:"start"})})}),t.querySelector('[data-action="undo"]')?.addEventListener("click",()=>this.activeSketchPad?.undo()),t.querySelector('[data-action="clear"]')?.addEventListener("click",()=>{this.selectedPresetId=void 0,r.value="",t.querySelectorAll(".preset-btn").forEach(u=>u.classList.remove("selected")),this.activeSketchPad?.clear()}),t.querySelectorAll("[data-preset]").forEach(u=>{u.addEventListener("click",()=>{const d=u.dataset.preset,f=Ri.find(g=>g.id===d);!f||!this.activeSketchPad||(this.selectedPresetId=f.id,r.value=f.title,t.querySelectorAll(".preset-btn").forEach(g=>g.classList.toggle("selected",g===u)),this.activeSketchPad.loadPresetSketch(f.buildSketch()))})}),t.querySelectorAll("[data-stance]").forEach(u=>{u.addEventListener("click",()=>{this.selectedStance=u.dataset.stance,t.querySelectorAll("[data-stance]").forEach(d=>d.classList.toggle("selected",d===u))})}),t.querySelectorAll("[data-mode]").forEach(u=>{u.addEventListener("click",()=>{const d=u.dataset.mode;this.selectedMode=d,t.querySelectorAll("[data-mode]").forEach(f=>f.classList.toggle("selected",f===u)),c&&(c.textContent=d==="painter"?"Sunlit beechwood oil atelier · warm impasto brushwork on Belgian linen.":d==="calligrapher"?"Kyoto shoji & cedar ink pavilion · ebonized master with bamboo Sumi wash on Xuan paper.":"Bauhaus blueprint drafting studio · brushed-titanium draftsman with silverpoint & Prussian wash."),this.handlers.onPreviewMode(d)})}),t.querySelector('[data-action="commission"]')?.addEventListener("click",()=>{if(!this.activeSketchPad)return;const u=this.activeSketchPad.getAllStrokes();if(u.length===0){this.showToast("Draw at least one stroke or pick a curated sketch first.");return}const d=r.value.trim(),f={strokes:u,title:d||"Untitled Studio Study",description:d||void 0,stance:this.selectedStance,presetId:this.selectedPresetId,rasterDataUrl:this.activeSketchPad.toDataUrl()};this.closeDrawer(),this.handlers.onCommission(f,this.selectedMode)})}openInterventionDrawer(){this.closeDrawer();const t=this.currentSketch?.strokes||[],e=document.createElement("aside");e.className="drawer-panel interactive",e.setAttribute("aria-label","Add a mark to your sketch"),e.innerHTML=`
      <div class="drawer-header">
        <div>
          <h2 class="drawer-title">Two Minds, One Canvas</h2>
          <p class="drawer-note">Add a new mark to your reference sketch. The artist will pause, glance back, mix fresh pigment, and weave a response into the wet paint.</p>
        </div>
        <button class="btn btn-mono" data-action="close">Cancel</button>
      </div>

      <div class="sketch-canvas-frame">
        <canvas id="intervention-sketch-canvas"></canvas>
      </div>

      <div class="drawer-footer">
        <div class="sketch-tools-row">
          <button class="btn btn-mono" data-action="undo">Undo Mark</button>
          <button class="btn btn-ochre" style="flex:1;" data-action="send-mark">Pin Updated Sketch</button>
        </div>
      </div>
    `,this.drawerSlotEl.appendChild(e);const n=e.querySelector("#intervention-sketch-canvas");this.activeSketchPad=new Cl({canvas:n,baseStrokes:t,interventionMode:!0}),e.querySelector('[data-action="close"]')?.addEventListener("click",()=>this.closeDrawer()),e.querySelector('[data-action="undo"]')?.addEventListener("click",()=>this.activeSketchPad?.undo()),e.querySelector('[data-action="send-mark"]')?.addEventListener("click",()=>{if(!this.activeSketchPad)return;const s=this.activeSketchPad.getNewStrokes();if(s.length===0){this.showToast("Draw a new mark on the sketchpad first.");return}this.closeDrawer(),this.handlers.onAddMidSessionMarks(s)})}openRevealDrawer(t=!1){this.closeDrawer(),t&&(this.coSigApplied=!1,this.sigStrokes=[],this.xrayValue=0);const e=this.currentTelemetry,n=document.createElement("aside");n.className="drawer-panel right-drawer interactive",n.setAttribute("aria-label","Exhibition Reveal and Provenance");const s=["painter","calligrapher","machine"].filter(c=>c!==this.selectedMode);n.innerHTML=`
      <div class="drawer-header">
        <div>
          <div class="museum-kicker">Exhibition Reveal</div>
          <h2 class="drawer-title">${this.currentSketch?.title||"Finished Commission"}</h2>
        </div>
        <button class="btn btn-mono" data-action="close">View Canvas</button>
      </div>

      <div class="section-block" style="border-top:none;padding-top:0;">
        <p class="exhibition-question">“When another intelligence brings your imagination to life, whose art is it?”</p>
        <span class="field-label">Co-Signature Ritual</span>
        <div class="cosign-options">
          <button class="btn btn-mono ${this.coSigChoice==="together"?"btn-active":""}" data-cosig="together">Sign Together</button>
          <button class="btn btn-mono ${this.coSigChoice==="artist"?"btn-active":""}" data-cosig="artist">Artist Only</button>
          <button class="btn btn-mono ${this.coSigChoice==="visitor"?"btn-active":""}" data-cosig="visitor">Visitor Only</button>
        </div>

        <div class="sign-pad-box" id="sig-pad-wrap" style="${this.coSigChoice==="artist"?"display:none;":""}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="field-label" style="margin:0;">Draw Your Signature</span>
            <button class="btn btn-mono" style="padding:3px 7px;font-size:10px;" data-action="clear-sig">Clear</button>
          </div>
          <canvas class="sign-pad-canvas" id="visitor-sig-canvas" width="320" height="84"></canvas>
        </div>

        <button class="btn btn-primary" data-action="apply-sig" ${this.coSigApplied?"disabled":""}>
          ${this.coSigApplied?"Signed on Canvas ✓":"Apply Signature to Canvas"}
        </button>
      </div>

      <div class="section-block">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="field-label" style="margin:0;">Provenance X-Ray · Behind Every Artwork</span>
          <button class="btn btn-mono ${this.xrayValue>.1?"btn-active":""}" data-action="toggle-xray">
            ${this.xrayValue>.1?"X-Ray On":"Reveal Sketch"}
          </button>
        </div>
        <div class="xray-slider-row">
          <span style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);">Paint</span>
          <input type="range" id="xray-slider" min="0" max="100" value="${Math.round(this.xrayValue*100)}" />
          <span style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);">Evidence</span>
        </div>

        ${e?`
          <blockquote class="observation-quote">“${e.observationNote}”</blockquote>
          <div class="telemetry-grid">
            <div class="telemetry-cell">
              <span class="telemetry-val">${e.strokeCount}</span>
              <span class="telemetry-key">Strokes</span>
            </div>
            <div class="telemetry-cell">
              <span class="telemetry-val">${e.structuralFidelity}%</span>
              <span class="telemetry-key">Fidelity</span>
            </div>
            <div class="telemetry-cell">
              <span class="telemetry-val">${Math.max(1,Math.round(e.elapsedSeconds))}s</span>
              <span class="telemetry-key">Duration</span>
            </div>
          </div>
          <div>
            <span class="field-label">Pigments Mixed · ${e.source==="live-ai"?"Cloudflare Workers AI":"Local Atelier Vision"}</span>
            <div class="swatch-row">
              ${e.paletteUsed.map(c=>`<span class="swatch-dot" style="background:${c.hex};" title="${c.name}"></span>`).join("")}
            </div>
          </div>
        `:""}
      </div>

      <div class="section-block">
        <span class="field-label">One Drawing, Many Worlds</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${s.map(c=>`<button class="btn btn-mono" data-recommission="${c}">Paint with ${Ke[c].name}</button>`).join("")}
          ${this.worldVersionsCount>=2?`<button class="btn btn-ochre btn-mono" data-action="compare-worlds">Compare Worlds (${this.worldVersionsCount})</button>`:""}
        </div>
      </div>

      <div class="section-block">
        <span class="field-label">Exhibition Keepsakes</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn" data-action="export-plate">Exhibition Plate (.png)</button>
          <button class="btn" data-action="download-film" ${this.hasFilm?"":"disabled"}>Creation Film (.webm)</button>
          ${this.hasFilm?'<button class="btn btn-mono" data-action="replay-film">Replay Film</button>':""}
        </div>
      </div>
    `,this.drawerSlotEl.appendChild(n);const r=n.querySelector("#visitor-sig-canvas");this.setupSignatureCanvas(r),n.querySelector('[data-action="close"]')?.addEventListener("click",()=>this.closeDrawer()),n.querySelectorAll("[data-cosig]").forEach(c=>{c.addEventListener("click",()=>{this.coSigChoice=c.dataset.cosig,n.querySelectorAll("[data-cosig]").forEach(u=>u.classList.toggle("btn-active",u===c));const h=n.querySelector("#sig-pad-wrap");h.style.display=this.coSigChoice==="artist"?"none":""})}),n.querySelector('[data-action="clear-sig"]')?.addEventListener("click",()=>{this.sigStrokes=[],this.redrawSigCanvas(r)}),n.querySelector('[data-action="apply-sig"]')?.addEventListener("click",()=>{this.coSigChoice!=="artist"&&this.sigStrokes.length===0&&(this.sigStrokes=[[[.14,.72],[.24,.28],[.34,.68],[.52,.36],[.68,.62],[.86,.44]]],this.redrawSigCanvas(r)),this.coSigApplied=!0,this.handlers.onApplyCoSignature(this.coSigChoice,this.sigStrokes);const c=n.querySelector('[data-action="apply-sig"]');c&&(c.disabled=!0,c.textContent="Signed on Canvas ✓")});const a=n.querySelector("#xray-slider"),o=n.querySelector('[data-action="toggle-xray"]'),l=c=>{this.xrayValue=Math.max(0,Math.min(1,c)),a.value=String(Math.round(this.xrayValue*100)),o.classList.toggle("btn-active",this.xrayValue>.1),o.textContent=this.xrayValue>.1?"X-Ray On":"Reveal Sketch",this.handlers.onXrayChange(this.xrayValue)};a.addEventListener("input",()=>l(Number(a.value)/100)),o.addEventListener("click",()=>l(this.xrayValue>.1?0:.88)),n.querySelectorAll("[data-recommission]").forEach(c=>{c.addEventListener("click",()=>{const h=c.dataset.recommission;this.closeDrawer(),this.handlers.onRecommissionMode(h)})}),n.querySelector('[data-action="compare-worlds"]')?.addEventListener("click",()=>{this.handlers.onCompareWorlds()}),n.querySelector('[data-action="export-plate"]')?.addEventListener("click",()=>{this.handlers.onExportDiptych()}),n.querySelector('[data-action="download-film"]')?.addEventListener("click",()=>{this.handlers.onDownloadFilm()}),n.querySelector('[data-action="replay-film"]')?.addEventListener("click",()=>{this.handlers.onReplayFilm()})}setupSignatureCanvas(t){let e=!1,n=null;const s=a=>{const o=t.getBoundingClientRect();return[Math.max(.02,Math.min(.98,(a.clientX-o.left)/Math.max(1,o.width))),Math.max(.05,Math.min(.95,(a.clientY-o.top)/Math.max(1,o.height)))]};t.addEventListener("pointerdown",a=>{a.preventDefault(),e=!0,n=[s(a)],this.sigStrokes.push(n),this.redrawSigCanvas(t)}),t.addEventListener("pointermove",a=>{!e||!n||(n.push(s(a)),this.redrawSigCanvas(t))});const r=()=>{e=!1,n=null};t.addEventListener("pointerup",r),t.addEventListener("pointerleave",r),this.redrawSigCanvas(t)}redrawSigCanvas(t){const e=t.getContext("2d");if(e){e.fillStyle="#fffdf8",e.fillRect(0,0,t.width,t.height),e.strokeStyle="rgba(20, 19, 17, 0.14)",e.beginPath(),e.moveTo(16,t.height-16),e.lineTo(t.width-16,t.height-16),e.stroke(),e.strokeStyle="#1c1814",e.lineWidth=2.4,e.lineCap="round",e.lineJoin="round";for(const n of this.sigStrokes)if(!(n.length<2)){e.beginPath(),e.moveTo(n[0][0]*t.width,n[0][1]*t.height);for(let s=1;s<n.length;s++)e.lineTo(n[s][0]*t.width,n[s][1]*t.height);e.stroke()}}}async openArchiveModal(){const t=await this.handlers.onOpenArchive();this.modalSlotEl.innerHTML="";const e=document.createElement("div");e.className="modal-backdrop interactive",e.innerHTML=`
      <div class="modal-sheet">
        <div class="drawer-header">
          <div>
            <div class="museum-kicker">Private Local Studio Archive (IndexedDB)</div>
            <h2 class="drawer-title">Studio Wall · ${t.length} Work${t.length===1?"":"s"}</h2>
          </div>
          <button class="btn btn-mono" data-action="close-modal">Close</button>
        </div>
        ${t.length===0?'<p class="drawer-note" style="padding:24px 0;text-align:center;">No completed artworks archived yet. Complete a painting and it will be preserved privately in this browser.</p>':`
          <div class="gallery-grid">
            ${t.map(n=>`
              <article class="gallery-card">
                <div class="gallery-thumbs">
                  <img src="${n.sketchDataUrl}" alt="Original visitor sketch for ${n.title}" />
                  <img src="${n.paintingDataUrl}" alt="Finished painting of ${n.title}" />
                </div>
                <strong style="font-family:var(--serif);font-size:17px;">${n.title}</strong>
                <span style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);">
                  ${Ke[n.artistMode].name} · ${n.strokeCount} strokes · ${n.structuralFidelity}% fidelity
                </span>
                <p style="font-family:var(--serif);font-style:italic;font-size:13.5px;margin:0;color:var(--ink-muted);">${n.observationNote}</p>
                <div style="display:flex;justify-content:flex-end;">
                  <button class="btn btn-mono" data-delete-id="${n.id}">Remove</button>
                </div>
              </article>
            `).join("")}
          </div>
        `}
      </div>
    `,this.modalSlotEl.appendChild(e),e.addEventListener("click",n=>{n.target===e&&(this.modalSlotEl.innerHTML="")}),e.querySelector('[data-action="close-modal"]')?.addEventListener("click",()=>{this.modalSlotEl.innerHTML=""}),e.querySelectorAll("[data-delete-id]").forEach(n=>{n.addEventListener("click",async()=>{const s=n.dataset.deleteId;await this.handlers.onDeleteArchived(s),await this.openArchiveModal()})})}openCompareWorldsModal(t,e){this.modalSlotEl.innerHTML="";const n=document.createElement("div");n.className="modal-backdrop interactive",n.innerHTML=`
      <div class="modal-sheet">
        <div class="drawer-header">
          <div>
            <div class="museum-kicker">One Drawing, Many Worlds</div>
            <h2 class="drawer-title">Comparative Study Across Artist Minds</h2>
          </div>
          <button class="btn btn-mono" data-action="close-modal">Close</button>
        </div>
        <div class="compare-grid">
          <div class="compare-card">
            <img src="${t}" alt="Original visitor sketch" />
            <strong style="font-family:var(--serif);font-size:18px;display:block;">Your Sketch</strong>
            <span style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);">Original Geometry</span>
          </div>
          ${e.map(s=>`
            <div class="compare-card">
              <img src="${s.paintingDataUrl}" alt="${Ke[s.mode].name} interpretation" />
              <strong style="font-family:var(--serif);font-size:18px;display:block;">${Ke[s.mode].name}</strong>
              <span style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);display:block;margin-bottom:6px;">${Ke[s.mode].medium}</span>
              <p style="font-family:var(--serif);font-style:italic;font-size:13.5px;margin:0;color:var(--ink-muted);text-align:left;">“${s.observationNote}”</p>
            </div>
          `).join("")}
        </div>
      </div>
    `,this.modalSlotEl.appendChild(n),n.addEventListener("click",s=>{s.target===n&&(this.modalSlotEl.innerHTML="")}),n.querySelector('[data-action="close-modal"]')?.addEventListener("click",()=>{this.modalSlotEl.innerHTML=""})}openFilmReplayModal(t){this.modalSlotEl.innerHTML="";const e=document.createElement("div");e.className="modal-backdrop interactive",e.innerHTML=`
      <div class="modal-sheet" style="width:760px;">
        <div class="drawer-header">
          <div>
            <div class="museum-kicker">Creation Film · Time-Lapse</div>
            <h2 class="drawer-title">Studio Playback</h2>
          </div>
          <button class="btn btn-mono" data-action="close-modal">Close</button>
        </div>
        <video src="${t}" controls autoplay loop playsinline style="width:100%;border-radius:4px;border:1px solid var(--ink-line);background:#141311;"></video>
      </div>
    `,this.modalSlotEl.appendChild(e),e.addEventListener("click",n=>{n.target===e&&(this.modalSlotEl.innerHTML="")}),e.querySelector('[data-action="close-modal"]')?.addEventListener("click",()=>{this.modalSlotEl.innerHTML=""})}}class Mg{config=_0();renderer;paintEngine;studio;rig;controller;audio=new K0;archive=new tg;filmRecorder=new eg(720,450);ui;activeMode="painter";activeSketch=null;activeInterpretation=null;activeTelemetry=null;activeCoSignature="together";activeSketchDataUrl="";worldVersions=new Map;raycaster=new Pu;pointerNdc=new et;manualPainting=!1;manualPrevUv=null;manualBrushEnabled=!1;clock=new Ru;elapsedTime=0;commissionSeq=0;archivedCurrentCommission=!1;isArrivalDemo=!0;renderLoopPaused=!1;async init(){const t=document.getElementById("stage-container"),e=document.getElementById("ui-layer");if(this.config.resolvedTier==="poster"){this.renderPosterFallback(t);return}this.renderer=new m0({antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.config.maxDpr)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Pl,this.renderer.toneMapping=Ll,this.renderer.toneMappingExposure=1.06,this.renderer.outputColorSpace=ge,t.appendChild(this.renderer.domElement),this.paintEngine=new D0(this.renderer,this.config.paintWidth,this.config.paintHeight),this.studio=new q0(this.renderer,this.paintEngine,this.config.isMobile),this.rig=new j0,this.studio.scene.add(this.rig.anchors.root),this.controller=new Z0(this.rig,this.studio,this.paintEngine,this.audio),this.controller.onStageChange=s=>{this.ui.setState({stage:s})},this.controller.onInterventionAcknowledged=()=>{this.ui.showToast("The artist glanced at your new mark and is weaving a response.")},this.controller.onComplete=()=>{this.handlePaintingComplete()},this.ui=new Sg(e,{onCommission:(s,r)=>{this.isArrivalDemo=!1,this.worldVersions.clear(),this.startCommission(s,r)},onPreviewMode:s=>{this.activeMode=s,this.studio.applyArtistAtmosphere(s,this.paintEngine),this.rig.applyArtistAppearance(s),this.ui.setState({mode:s})},onWatchShowcase:()=>{this.isArrivalDemo=!1,this.worldVersions.clear();const s=Ri[0];this.startCommission(s.buildSketch(),this.activeMode)},onAddMidSessionMarks:s=>{this.handleMidSessionIntervention(s)},onCameraPreset:s=>{this.studio.setCameraPreset(s),this.ui.setState({camera:s})},onPaceChange:s=>{this.controller.setPace(s),this.ui.setState({pace:s})},onTogglePause:()=>{const s=!this.controller.isPaused();this.controller.setPaused(s),this.ui.setState({paused:s})},onToggleSound:()=>{const s=!this.audio.isEnabled();this.audio.setEnabled(s),this.ui.setState({soundOn:s}),this.ui.showToast(s?"Spatial studio audio enabled.":"Studio audio muted.")},onToggleCalm:()=>{this.config.calm=!this.config.calm,this.ui.setState({calmOn:this.config.calm}),this.ui.showToast(this.config.calm?"Calm mode enabled (reduced motion).":"Calm mode off.")},onXrayChange:s=>{this.paintEngine.setXrayMix(s)},onApplyCoSignature:(s,r)=>{this.applyCoSignature(s,r)},onExportDiptych:()=>{this.exportExhibitionPlate()},onDownloadFilm:()=>{const s=this.filmRecorder.getVideoUrl();s&&(wl(s,`the-second-hand-${this.activeMode}.webm`),this.ui.showToast("Downloading Creation Film (.webm)…"))},onReplayFilm:()=>{const s=this.filmRecorder.getVideoUrl();s&&this.ui.openFilmReplayModal(s)},onRecommissionMode:s=>{this.activeSketch&&(this.isArrivalDemo=!1,this.startCommission(this.activeSketch,s))},onOpenArchive:()=>this.archive.listWorks(),onDeleteArchived:s=>this.archive.deleteWork(s),onCompareWorlds:()=>{this.worldVersions.size>=2&&this.ui.openCompareWorldsModal(this.activeSketchDataUrl,Array.from(this.worldVersions.values()))}},this.config.calm),this.bindCanvasInteraction(),window.addEventListener("resize",this.handleResize),this.studio.setCameraPreset("studio",!0),this.clock.start(),this.animate();const n=Ri[1];await this.startCommission(n.buildSketch(),"painter",!0),this.controller.fastForwardTo("stage1"),this.studio.setCameraPreset("studio",!0),this.exposeVerificationBridge()}async startCommission(t,e,n=!1){const s=++this.commissionSeq;this.activeMode=e,this.activeSketch={...t,strokes:t.strokes.map(u=>({...u,points:u.points.map(d=>({...d}))}))},this.archivedCurrentCommission=!1,this.activeCoSignature="together",this.paintEngine.reset(e),this.paintEngine.setXrayMix(0),this.studio.resetPaletteMixingWell(),this.studio.applyArtistAtmosphere(e,this.paintEngine),this.rig.applyArtistAppearance(e),this.studio.setRevealFraming(!1);const r=ji(this.activeSketch,512,640,{transparent:!1,paperColor:"#f6f1e6",strokeColor:"#1d1a17"});this.studio.updateReferenceSketchCanvas(r),this.activeSketchDataUrl=r.toDataURL("image/png");const a=ji(this.activeSketch,512,640,{transparent:!0,strokeColor:"#f0c66c",lineWidth:4.5});this.paintEngine.setSketchOverlayCanvas(a),this.controller.beginObservationBeat(e),this.ui.setState({arrivalMode:n,mode:e,stage:"observing",sketch:this.activeSketch,telemetry:null,hasFilm:!1,worldVersionsCount:this.worldVersions.size}),n||this.filmRecorder.start();const o=n?"":this.config.apiBaseUrl,l=await rg(this.activeSketch,e,o);if(s!==this.commissionSeq)return;this.activeInterpretation=l;const c=await og(this.activeSketch,l,e,o);if(s!==this.commissionSeq)return;this.paintEngine.setTargetComposition(c.rgba,c.width,c.height),!n&&l.source==="live-ai"&&this.ui.showToast("Second Hand studied your drawing via Cloudflare Workers AI.");const h=vg(this.activeSketch,c,l,e);s===this.commissionSeq&&(this.activeTelemetry={strokeCount:h.length,completedStrokes:0,paletteUsed:l.palette,structuralFidelity:l.structuralFidelity,elapsedSeconds:0,artistMode:e,observationNote:l.observationNote,subject:l.subject,source:l.source},this.controller.startCommissionPlan(h))}handleMidSessionIntervention(t){if(!this.activeSketch||t.length===0)return;const e=t.map(o=>({...o,addedMidSession:!0}));this.activeSketch.strokes.push(...e);const n=ji(this.activeSketch,512,640,{transparent:!1,paperColor:"#f6f1e6",strokeColor:"#1d1a17"});this.studio.updateReferenceSketchCanvas(n),this.activeSketchDataUrl=n.toDataURL("image/png");const s=ji(this.activeSketch,512,640,{transparent:!0,strokeColor:"#f0c66c",lineWidth:4.5});this.paintEngine.setSketchOverlayCanvas(s);const r=this.controller.getStatus(),a=_g(e,this.activeMode,r.totalStrokes+500);this.activeTelemetry&&(this.activeTelemetry.strokeCount+=a.length),this.controller.queueIntervention(a),this.ui.showToast("Sketch updated — the artist will respond after this stroke.")}async handlePaintingComplete(){if(this.isArrivalDemo){this.ui.setState({stage:"complete"});return}const t=await this.filmRecorder.stop(),e=this.controller.getStatus();this.activeTelemetry&&(this.activeTelemetry.completedStrokes=e.completedStrokes,this.activeTelemetry.elapsedSeconds=Math.max(1,e.elapsedSeconds));const n=this.paintEngine.exportLitCanvasDataUrl(640,800);this.activeInterpretation&&this.worldVersions.set(this.activeMode,{mode:this.activeMode,paintingDataUrl:n,observationNote:this.activeInterpretation.observationNote}),this.studio.setCameraPreset("reveal"),this.ui.setState({stage:"complete",camera:"reveal",telemetry:this.activeTelemetry,hasFilm:!!t,worldVersionsCount:this.worldVersions.size}),this.ui.openRevealDrawer(!this.archivedCurrentCommission),!this.archivedCurrentCommission&&this.activeSketch&&this.activeTelemetry&&(this.archivedCurrentCommission=!0,await this.saveCurrentToArchive(n))}applyCoSignature(t,e){if(this.activeCoSignature=t,t==="together"||t==="visitor"){const s=t==="together"?.56:.68,r=.22,a=.048,o=.062,l=this.activeMode==="calligrapher"?[.16,.16,.17]:this.activeMode==="machine"?[.15,.24,.44]:[.18,.14,.11];for(const c of e)for(let h=1;h<c.length;h++){const[u,d]=c[h-1],[f,g]=c[h],v=s+u*r,m=a+(1-d)*o,p=s+f*r,x=a+(1-g)*o,S=Math.hypot(p-v,x-m),_=Math.max(1,Math.ceil(S/.0025)),A=(p-v)/Math.max(S,1e-4),T=(x-m)/Math.max(S,1e-4);for(let w=0;w<=_;w++){const C=w/_;this.paintEngine.depositStamp({u:v+(p-v)*C,v:m+(x-m)*C,dirU:A,dirV:T,color:l,radius:.0052,opacity:.88,impasto:this.activeMode==="painter"?.52:.12,wetness:.88,pressure:.82,paintLoad:.92,bristleRoughness:.35,tool:this.activeMode==="calligrapher"?"bamboo":"sable",strokeSeed:.42})}}}if(t==="together"||t==="artist"){const s=xg(this.activeMode,9e3);for(const r of s)for(let a=1;a<r.points.length;a++){const o=r.points[a-1],l=r.points[a],c=Math.hypot(l.u-o.u,l.v-o.v),h=Math.max(1,Math.ceil(c/.0022)),u=(l.u-o.u)/Math.max(c,1e-4),d=(l.v-o.v)/Math.max(c,1e-4);for(let f=0;f<=h;f++){const g=f/h;this.paintEngine.depositStamp({u:o.u+(l.u-o.u)*g,v:o.v+(l.v-o.v)*g,dirU:u,dirV:d,color:r.color,radius:r.width,opacity:r.opacity,impasto:r.impasto,wetness:r.wetness,pressure:.82,paintLoad:.94,bristleRoughness:.35,tool:r.tool,strokeSeed:.77})}}}this.ui.showToast(t==="together"?"Co-signed on the canvas — two minds, one work.":t==="artist"?`${Ke[this.activeMode].name} signed the work.`:"Signed by you alone.");const n=this.paintEngine.exportLitCanvasDataUrl(640,800);this.activeInterpretation&&this.worldVersions.set(this.activeMode,{mode:this.activeMode,paintingDataUrl:n,observationNote:this.activeInterpretation.observationNote}),this.saveCurrentToArchive(n)}async saveCurrentToArchive(t){if(!this.activeSketch||!this.activeTelemetry)return;const e={id:`work-${this.commissionSeq}-${this.activeMode}`,createdAt:Date.now(),title:this.activeSketch.title||"Untitled Studio Study",artistMode:this.activeMode,sketchDataUrl:this.activeSketchDataUrl,paintingDataUrl:t,observationNote:this.activeTelemetry.observationNote,strokeCount:this.activeTelemetry.strokeCount,structuralFidelity:this.activeTelemetry.structuralFidelity,durationSeconds:Math.max(1,Math.round(this.activeTelemetry.elapsedSeconds)),coSignature:this.activeCoSignature,paletteHexes:this.activeTelemetry.paletteUsed.map(n=>n.hex),sketch:this.activeSketch};await this.archive.saveWork(e)}async exportExhibitionPlate(){if(!this.activeSketch||!this.activeTelemetry)return;const t=this.paintEngine.exportLitCanvasDataUrl(640,800),e=await ng({title:this.activeSketch.title||"Untitled Studio Study",artistMode:this.activeMode,sketchDataUrl:this.activeSketchDataUrl,paintingDataUrl:t,coSignature:this.activeCoSignature,telemetry:this.activeTelemetry});e&&(wl(e,`the-second-hand-plate-${this.activeMode}.png`),this.ui.showToast("Exhibition Plate (.png) exported."))}bindCanvasInteraction(){const t=this.renderer.domElement;t.addEventListener("pointerdown",e=>{if(!e.shiftKey&&!this.manualBrushEnabled)return;const n=this.raycastCanvasUv(e);n&&(this.manualPainting=!0,this.manualPrevUv=n.clone(),this.studio.controls.enabled=!1,this.paintEngine.depositStamp({u:n.x,v:n.y,dirU:1,dirV:0,color:[.78,.56,.22],radius:.026,opacity:.85,impasto:.88,wetness:.95,pressure:.85,paintLoad:.95,bristleRoughness:.55,tool:"filbert",strokeSeed:.31}))}),t.addEventListener("pointermove",e=>{if(!this.manualPainting)return;const n=this.raycastCanvasUv(e);if(!n||!this.manualPrevUv)return;const s=n.x-this.manualPrevUv.x,r=n.y-this.manualPrevUv.y,a=Math.hypot(s,r);a<.003||(this.paintEngine.depositStamp({u:n.x,v:n.y,dirU:s/a,dirV:r/a,color:[.16,.28,.52],radius:.026,opacity:.82,impasto:.9,wetness:.95,pressure:.85,paintLoad:.92,bristleRoughness:.55,tool:"filbert",strokeSeed:.31}),this.manualPrevUv.copy(n))}),window.addEventListener("pointerup",()=>{this.manualPainting&&(this.manualPainting=!1,this.manualPrevUv=null,this.studio.controls.enabled=!0)})}raycastCanvasUv(t){const e=this.renderer.domElement.getBoundingClientRect();this.pointerNdc.set((t.clientX-e.left)/Math.max(1,e.width)*2-1,-((t.clientY-e.top)/Math.max(1,e.height))*2+1),this.raycaster.setFromCamera(this.pointerNdc,this.studio.camera);const n=this.raycaster.intersectObject(this.studio.canvasMesh,!1);return n.length>0&&n[0].uv?n[0].uv:null}animate=()=>{if(requestAnimationFrame(this.animate),this.renderLoopPaused)return;const t=Math.min(this.clock.getDelta(),.05);this.elapsedTime+=t,this.paintEngine.setTime(this.elapsedTime),this.controller.update(t,this.elapsedTime,this.config.calm),this.studio.update(t,this.config.calm),this.renderer.render(this.studio.scene,this.studio.camera),this.filmRecorder.captureSourceFrame(this.renderer.domElement)};handleResize=()=>{const t=window.innerWidth,e=window.innerHeight;this.studio.resize(t,e),this.renderer.setSize(t,e)};renderPosterFallback(t){const n=Ri[0].buildSketch(),s=ji(n,420,525);t.innerHTML=`
      <div class="poster-fallback">
        <div class="poster-card">
          <div class="museum-kicker" style="justify-content:center;">Things Unimagined · Collection 04 · Poster Tier</div>
          <h1 class="museum-title" style="font-size:36px;margin-top:8px;">THE SECOND HAND</h1>
          <p class="museum-subtitle" style="margin-bottom:20px;">
            “When another intelligence brings your imagination to life, whose art is it?”
          </p>
          <img src="${s.toDataURL("image/png")}" alt="Exhibition study" style="width:240px;border:1px solid var(--ink-line);margin-bottom:16px;" />
          <p style="font-size:13px;color:var(--ink-muted);line-height:1.6;">
            You are viewing the static architectural poster edition (<code>?tier=poster</code> or WebGL2 unavailable).
            Open in a WebGL2/WebGPU browser to enter the live sunlit 3D studio and watch every brushstroke unfold in real time.
          </p>
        </div>
      </div>
    `}exposeVerificationBridge(){const t={getConfig:()=>this.config,getStatus:()=>({...this.controller.getStatus(),stampCount:this.paintEngine.getStampCount(),mode:this.activeMode}),openSketchDrawer:()=>this.ui.openSketchDrawer(),closeDrawer:()=>this.ui.closeDrawer(),drawProgrammaticSketch:(e,n)=>{const s=this.ui.getActiveSketchPad();if(!s)return!1;for(const r of e)s.addProgrammaticStroke(r);if(n){const r=document.getElementById("sketch-title-input");r&&(r.value=n)}return!0},submitSketchDrawer:()=>{document.querySelector('[data-action="commission"]')?.click()},startCommissionDirect:async(e,n)=>{this.isArrivalDemo=!1,await this.startCommission(e,n,!1)},fastForwardTo:e=>{this.controller.fastForwardTo(e),this.studio.update(.016,this.config.calm),this.renderer.render(this.studio.scene,this.studio.camera)},stepFrames:(e,n=.05)=>{for(let s=0;s<e;s++)this.elapsedTime+=n,this.paintEngine.setTime(this.elapsedTime),this.controller.update(n,this.elapsedTime,this.config.calm),this.studio.update(n,this.config.calm);this.renderer.render(this.studio.scene,this.studio.camera)},setCameraPreset:(e,n=!0)=>{this.studio.setCameraPreset(e,n),this.ui.setState({camera:e}),this.renderer.render(this.studio.scene,this.studio.camera)},addInterventionMark:e=>{this.handleMidSessionIntervention([{id:`user-mid-${Date.now()}`,addedMidSession:!0,points:e.map(([n,s],r)=>({x:n,y:s,pressure:.8,t:r*16}))}])},applyCoSignature:e=>{this.applyCoSignature(e,[[[.12,.72],[.24,.25],[.36,.68],[.52,.34],[.72,.6],[.88,.4]]]),this.renderer.render(this.studio.scene,this.studio.camera)},setXrayMix:e=>{this.paintEngine.setXrayMix(e),this.renderer.render(this.studio.scene,this.studio.camera)},openRevealDrawer:()=>this.ui.openRevealDrawer(!1),recommissionMode:async e=>{this.activeSketch&&(this.isArrivalDemo=!1,await this.startCommission(this.activeSketch,e,!1))},setLoopPaused:e=>{this.renderLoopPaused=e},renderNow:()=>{this.renderer.render(this.studio.scene,this.studio.camera)}};window.__SECOND_HAND__=t}}const yg=new Mg;yg.init();
