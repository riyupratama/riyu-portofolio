(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();function Aa(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const ie={},Bt=[],Xe=()=>{},Fo=()=>!1,cr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Ca=e=>e.startsWith("onUpdate:"),pe=Object.assign,Pa=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},cf=Object.prototype.hasOwnProperty,G=(e,t)=>cf.call(e,t),B=Array.isArray,Wt=e=>ur(e)==="[object Map]",Oo=e=>ur(e)==="[object Set]",H=e=>typeof e=="function",de=e=>typeof e=="string",_t=e=>typeof e=="symbol",oe=e=>e!==null&&typeof e=="object",jo=e=>(oe(e)||H(e))&&H(e.then)&&H(e.catch),zo=Object.prototype.toString,ur=e=>zo.call(e),uf=e=>ur(e).slice(8,-1),Mo=e=>ur(e)==="[object Object]",ka=e=>de(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,on=Aa(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),dr=e=>{const t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},df=/-\w/g,vt=dr(e=>e.replace(df,t=>t.slice(1).toUpperCase())),mf=/\B([A-Z])/g,St=dr(e=>e.replace(mf,"-$1").toLowerCase()),$o=dr(e=>e.charAt(0).toUpperCase()+e.slice(1)),Er=dr(e=>e?`on${$o(e)}`:""),gt=(e,t)=>!Object.is(e,t),Tr=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Lo=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},pf=e=>{const t=parseFloat(e);return isNaN(t)?e:t},hf=e=>{const t=de(e)?Number(e):NaN;return isNaN(t)?e:t};let ui;const mr=()=>ui||(ui=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Ia(e){if(B(e)){const t={};for(let n=0;n<e.length;n++){const r=e[n],a=de(r)?yf(r):Ia(r);if(a)for(const i in a)t[i]=a[i]}return t}else if(de(e)||oe(e))return e}const gf=/;(?![^(]*\))/g,vf=/:([^]+)/,bf=/\/\*[^]*?\*\//g;function yf(e){const t={};return e.replace(bf,"").split(gf).forEach(n=>{if(n){const r=n.split(vf);r.length>1&&(t[r[0].trim()]=r[1].trim())}}),t}function An(e){let t="";if(de(e))t=e;else if(B(e))for(let n=0;n<e.length;n++){const r=An(e[n]);r&&(t+=r+" ")}else if(oe(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const xf="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",wf=Aa(xf);function No(e){return!!e||e===""}const Do=e=>!!(e&&e.__v_isRef===!0),ye=e=>de(e)?e:e==null?"":B(e)||oe(e)&&(e.toString===zo||!H(e.toString))?Do(e)?ye(e.value):JSON.stringify(e,Ro,2):String(e),Ro=(e,t)=>Do(t)?Ro(e,t.value):Wt(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[r,a],i)=>(n[Fr(r,i)+" =>"]=a,n),{})}:Oo(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Fr(n))}:_t(t)?Fr(t):oe(t)&&!B(t)&&!Mo(t)?String(t):t,Fr=(e,t="")=>{var n;return _t(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};let Ie;class _f{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Ie,!t&&Ie&&(this.index=(Ie.scopes||(Ie.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].pause();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].resume();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].resume()}}run(t){if(this._active){const n=Ie;try{return Ie=this,t()}finally{Ie=n}}}on(){++this._on===1&&(this.prevScope=Ie,Ie=this)}off(){this._on>0&&--this._on===0&&(Ie=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let n,r;for(n=0,r=this.effects.length;n<r;n++)this.effects[n].stop();for(this.effects.length=0,n=0,r=this.cleanups.length;n<r;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,r=this.scopes.length;n<r;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const a=this.parent.scopes.pop();a&&a!==this&&(this.parent.scopes[this.index]=a,a.index=this.index)}this.parent=void 0}}}function Sf(){return Ie}let ae;const Or=new WeakSet;class Bo{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ie&&Ie.active&&Ie.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Or.has(this)&&(Or.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ho(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,di(this),Uo(this);const t=ae,n=Me;ae=this,Me=!0;try{return this.fn()}finally{Vo(this),ae=t,Me=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Fa(t);this.deps=this.depsTail=void 0,di(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Or.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Gr(this)&&this.run()}get dirty(){return Gr(this)}}let Wo=0,sn,ln;function Ho(e,t=!1){if(e.flags|=8,t){e.next=ln,ln=e;return}e.next=sn,sn=e}function Ea(){Wo++}function Ta(){if(--Wo>0)return;if(ln){let t=ln;for(ln=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;sn;){let t=sn;for(sn=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(r){e||(e=r)}t=n}}if(e)throw e}function Uo(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Vo(e){let t,n=e.depsTail,r=n;for(;r;){const a=r.prevDep;r.version===-1?(r===n&&(n=a),Fa(r),Af(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=a}e.deps=t,e.depsTail=n}function Gr(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Ko(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Ko(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===vn)||(e.globalVersion=vn,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Gr(e))))return;e.flags|=2;const t=e.dep,n=ae,r=Me;ae=e,Me=!0;try{Uo(e);const a=e.fn(e._value);(t.version===0||gt(a,e._value))&&(e.flags|=128,e._value=a,t.version++)}catch(a){throw t.version++,a}finally{ae=n,Me=r,Vo(e),e.flags&=-3}}function Fa(e,t=!1){const{dep:n,prevSub:r,nextSub:a}=e;if(r&&(r.nextSub=a,e.prevSub=void 0),a&&(a.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)Fa(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Af(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Me=!0;const Yo=[];function tt(){Yo.push(Me),Me=!1}function nt(){const e=Yo.pop();Me=e===void 0?!0:e}function di(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=ae;ae=void 0;try{t()}finally{ae=n}}}let vn=0;class Cf{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Oa{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!ae||!Me||ae===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==ae)n=this.activeLink=new Cf(ae,this),ae.deps?(n.prevDep=ae.depsTail,ae.depsTail.nextDep=n,ae.depsTail=n):ae.deps=ae.depsTail=n,Go(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const r=n.nextDep;r.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=r),n.prevDep=ae.depsTail,n.nextDep=void 0,ae.depsTail.nextDep=n,ae.depsTail=n,ae.deps===n&&(ae.deps=r)}return n}trigger(t){this.version++,vn++,this.notify(t)}notify(t){Ea();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Ta()}}}function Go(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let r=t.deps;r;r=r.nextDep)Go(r)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const Xr=new WeakMap,Ot=Symbol(""),qr=Symbol(""),bn=Symbol("");function be(e,t,n){if(Me&&ae){let r=Xr.get(e);r||Xr.set(e,r=new Map);let a=r.get(n);a||(r.set(n,a=new Oa),a.map=r,a.key=n),a.track()}}function et(e,t,n,r,a,i){const o=Xr.get(e);if(!o){vn++;return}const s=l=>{l&&l.trigger()};if(Ea(),t==="clear")o.forEach(s);else{const l=B(e),c=l&&ka(n);if(l&&n==="length"){const f=Number(r);o.forEach((d,p)=>{(p==="length"||p===bn||!_t(p)&&p>=f)&&s(d)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),c&&s(o.get(bn)),t){case"add":l?c&&s(o.get("length")):(s(o.get(Ot)),Wt(e)&&s(o.get(qr)));break;case"delete":l||(s(o.get(Ot)),Wt(e)&&s(o.get(qr)));break;case"set":Wt(e)&&s(o.get(Ot));break}}Ta()}function Lt(e){const t=Y(e);return t===e?t:(be(t,"iterate",bn),je(e)?t:t.map($e))}function pr(e){return be(e=Y(e),"iterate",bn),e}function ct(e,t){return rt(e)?Kt(jt(e)?$e(t):t):$e(t)}const Pf={__proto__:null,[Symbol.iterator](){return jr(this,Symbol.iterator,e=>ct(this,e))},concat(...e){return Lt(this).concat(...e.map(t=>B(t)?Lt(t):t))},entries(){return jr(this,"entries",e=>(e[1]=ct(this,e[1]),e))},every(e,t){return Je(this,"every",e,t,void 0,arguments)},filter(e,t){return Je(this,"filter",e,t,n=>n.map(r=>ct(this,r)),arguments)},find(e,t){return Je(this,"find",e,t,n=>ct(this,n),arguments)},findIndex(e,t){return Je(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return Je(this,"findLast",e,t,n=>ct(this,n),arguments)},findLastIndex(e,t){return Je(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return Je(this,"forEach",e,t,void 0,arguments)},includes(...e){return zr(this,"includes",e)},indexOf(...e){return zr(this,"indexOf",e)},join(e){return Lt(this).join(e)},lastIndexOf(...e){return zr(this,"lastIndexOf",e)},map(e,t){return Je(this,"map",e,t,void 0,arguments)},pop(){return tn(this,"pop")},push(...e){return tn(this,"push",e)},reduce(e,...t){return mi(this,"reduce",e,t)},reduceRight(e,...t){return mi(this,"reduceRight",e,t)},shift(){return tn(this,"shift")},some(e,t){return Je(this,"some",e,t,void 0,arguments)},splice(...e){return tn(this,"splice",e)},toReversed(){return Lt(this).toReversed()},toSorted(e){return Lt(this).toSorted(e)},toSpliced(...e){return Lt(this).toSpliced(...e)},unshift(...e){return tn(this,"unshift",e)},values(){return jr(this,"values",e=>ct(this,e))}};function jr(e,t,n){const r=pr(e),a=r[t]();return r!==e&&!je(e)&&(a._next=a.next,a.next=()=>{const i=a._next();return i.done||(i.value=n(i.value)),i}),a}const kf=Array.prototype;function Je(e,t,n,r,a,i){const o=pr(e),s=o!==e&&!je(e),l=o[t];if(l!==kf[t]){const d=l.apply(e,i);return s?$e(d):d}let c=n;o!==e&&(s?c=function(d,p){return n.call(this,ct(e,d),p,e)}:n.length>2&&(c=function(d,p){return n.call(this,d,p,e)}));const f=l.call(o,c,r);return s&&a?a(f):f}function mi(e,t,n,r){const a=pr(e);let i=n;return a!==e&&(je(e)?n.length>3&&(i=function(o,s,l){return n.call(this,o,s,l,e)}):i=function(o,s,l){return n.call(this,o,ct(e,s),l,e)}),a[t](i,...r)}function zr(e,t,n){const r=Y(e);be(r,"iterate",bn);const a=r[t](...n);return(a===-1||a===!1)&&$a(n[0])?(n[0]=Y(n[0]),r[t](...n)):a}function tn(e,t,n=[]){tt(),Ea();const r=Y(e)[t].apply(e,n);return Ta(),nt(),r}const If=Aa("__proto__,__v_isRef,__isVue"),Xo=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(_t));function Ef(e){_t(e)||(e=String(e));const t=Y(this);return be(t,"has",e),t.hasOwnProperty(e)}class qo{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,r){if(n==="__v_skip")return t.__v_skip;const a=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!a;if(n==="__v_isReadonly")return a;if(n==="__v_isShallow")return i;if(n==="__v_raw")return r===(a?i?Df:es:i?Zo:Qo).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(r)?t:void 0;const o=B(t);if(!a){let l;if(o&&(l=Pf[n]))return l;if(n==="hasOwnProperty")return Ef}const s=Reflect.get(t,n,xe(t)?t:r);if((_t(n)?Xo.has(n):If(n))||(a||be(t,"get",n),i))return s;if(xe(s)){const l=o&&ka(n)?s:s.value;return a&&oe(l)?Qr(l):l}return oe(s)?a?Qr(s):za(s):s}}class Jo extends qo{constructor(t=!1){super(!1,t)}set(t,n,r,a){let i=t[n];const o=B(t)&&ka(n);if(!this._isShallow){const c=rt(i);if(!je(r)&&!rt(r)&&(i=Y(i),r=Y(r)),!o&&xe(i)&&!xe(r))return c||(i.value=r),!0}const s=o?Number(n)<t.length:G(t,n),l=Reflect.set(t,n,r,xe(t)?t:a);return t===Y(a)&&(s?gt(r,i)&&et(t,"set",n,r):et(t,"add",n,r)),l}deleteProperty(t,n){const r=G(t,n);t[n];const a=Reflect.deleteProperty(t,n);return a&&r&&et(t,"delete",n,void 0),a}has(t,n){const r=Reflect.has(t,n);return(!_t(n)||!Xo.has(n))&&be(t,"has",n),r}ownKeys(t){return be(t,"iterate",B(t)?"length":Ot),Reflect.ownKeys(t)}}class Tf extends qo{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const Ff=new Jo,Of=new Tf,jf=new Jo(!0);const Jr=e=>e,On=e=>Reflect.getPrototypeOf(e);function zf(e,t,n){return function(...r){const a=this.__v_raw,i=Y(a),o=Wt(i),s=e==="entries"||e===Symbol.iterator&&o,l=e==="keys"&&o,c=a[e](...r),f=n?Jr:t?Kt:$e;return!t&&be(i,"iterate",l?qr:Ot),pe(Object.create(c),{next(){const{value:d,done:p}=c.next();return p?{value:d,done:p}:{value:s?[f(d[0]),f(d[1])]:f(d),done:p}}})}}function jn(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Mf(e,t){const n={get(a){const i=this.__v_raw,o=Y(i),s=Y(a);e||(gt(a,s)&&be(o,"get",a),be(o,"get",s));const{has:l}=On(o),c=t?Jr:e?Kt:$e;if(l.call(o,a))return c(i.get(a));if(l.call(o,s))return c(i.get(s));i!==o&&i.get(a)},get size(){const a=this.__v_raw;return!e&&be(Y(a),"iterate",Ot),a.size},has(a){const i=this.__v_raw,o=Y(i),s=Y(a);return e||(gt(a,s)&&be(o,"has",a),be(o,"has",s)),a===s?i.has(a):i.has(a)||i.has(s)},forEach(a,i){const o=this,s=o.__v_raw,l=Y(s),c=t?Jr:e?Kt:$e;return!e&&be(l,"iterate",Ot),s.forEach((f,d)=>a.call(i,c(f),c(d),o))}};return pe(n,e?{add:jn("add"),set:jn("set"),delete:jn("delete"),clear:jn("clear")}:{add(a){!t&&!je(a)&&!rt(a)&&(a=Y(a));const i=Y(this);return On(i).has.call(i,a)||(i.add(a),et(i,"add",a,a)),this},set(a,i){!t&&!je(i)&&!rt(i)&&(i=Y(i));const o=Y(this),{has:s,get:l}=On(o);let c=s.call(o,a);c||(a=Y(a),c=s.call(o,a));const f=l.call(o,a);return o.set(a,i),c?gt(i,f)&&et(o,"set",a,i):et(o,"add",a,i),this},delete(a){const i=Y(this),{has:o,get:s}=On(i);let l=o.call(i,a);l||(a=Y(a),l=o.call(i,a)),s&&s.call(i,a);const c=i.delete(a);return l&&et(i,"delete",a,void 0),c},clear(){const a=Y(this),i=a.size!==0,o=a.clear();return i&&et(a,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(a=>{n[a]=zf(a,e,t)}),n}function ja(e,t){const n=Mf(e,t);return(r,a,i)=>a==="__v_isReactive"?!e:a==="__v_isReadonly"?e:a==="__v_raw"?r:Reflect.get(G(n,a)&&a in r?n:r,a,i)}const $f={get:ja(!1,!1)},Lf={get:ja(!1,!0)},Nf={get:ja(!0,!1)};const Qo=new WeakMap,Zo=new WeakMap,es=new WeakMap,Df=new WeakMap;function Rf(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Bf(e){return e.__v_skip||!Object.isExtensible(e)?0:Rf(uf(e))}function za(e){return rt(e)?e:Ma(e,!1,Ff,$f,Qo)}function Wf(e){return Ma(e,!1,jf,Lf,Zo)}function Qr(e){return Ma(e,!0,Of,Nf,es)}function Ma(e,t,n,r,a){if(!oe(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;const i=Bf(e);if(i===0)return e;const o=a.get(e);if(o)return o;const s=new Proxy(e,i===2?r:n);return a.set(e,s),s}function jt(e){return rt(e)?jt(e.__v_raw):!!(e&&e.__v_isReactive)}function rt(e){return!!(e&&e.__v_isReadonly)}function je(e){return!!(e&&e.__v_isShallow)}function $a(e){return e?!!e.__v_raw:!1}function Y(e){const t=e&&e.__v_raw;return t?Y(t):e}function Hf(e){return!G(e,"__v_skip")&&Object.isExtensible(e)&&Lo(e,"__v_skip",!0),e}const $e=e=>oe(e)?za(e):e,Kt=e=>oe(e)?Qr(e):e;function xe(e){return e?e.__v_isRef===!0:!1}function Yt(e){return Uf(e,!1)}function Uf(e,t){return xe(e)?e:new Vf(e,t)}class Vf{constructor(t,n){this.dep=new Oa,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Y(t),this._value=n?t:$e(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,r=this.__v_isShallow||je(t)||rt(t);t=r?t:Y(t),gt(t,n)&&(this._rawValue=t,this._value=r?t:$e(t),this.dep.trigger())}}function pt(e){return xe(e)?e.value:e}const Kf={get:(e,t,n)=>t==="__v_raw"?e:pt(Reflect.get(e,t,n)),set:(e,t,n,r)=>{const a=e[t];return xe(a)&&!xe(n)?(a.value=n,!0):Reflect.set(e,t,n,r)}};function ts(e){return jt(e)?e:new Proxy(e,Kf)}class Yf{constructor(t,n,r){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Oa(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=vn-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&ae!==this)return Ho(this,!0),!0}get value(){const t=this.dep.track();return Ko(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Gf(e,t,n=!1){let r,a;return H(e)?r=e:(r=e.get,a=e.set),new Yf(r,a,n)}const zn={},Jn=new WeakMap;let Et;function Xf(e,t=!1,n=Et){if(n){let r=Jn.get(n);r||Jn.set(n,r=[]),r.push(e)}}function qf(e,t,n=ie){const{immediate:r,deep:a,once:i,scheduler:o,augmentJob:s,call:l}=n,c=E=>a?E:je(E)||a===!1||a===0?ht(E,1):ht(E);let f,d,p,g,P=!1,C=!1;if(xe(e)?(d=()=>e.value,P=je(e)):jt(e)?(d=()=>c(e),P=!0):B(e)?(C=!0,P=e.some(E=>jt(E)||je(E)),d=()=>e.map(E=>{if(xe(E))return E.value;if(jt(E))return c(E);if(H(E))return l?l(E,2):E()})):H(e)?t?d=l?()=>l(e,2):e:d=()=>{if(p){tt();try{p()}finally{nt()}}const E=Et;Et=f;try{return l?l(e,3,[g]):e(g)}finally{Et=E}}:d=Xe,t&&a){const E=d,N=a===!0?1/0:a;d=()=>ht(E(),N)}const j=Sf(),b=()=>{f.stop(),j&&j.active&&Pa(j.effects,f)};if(i&&t){const E=t;t=(...N)=>{E(...N),b()}}let A=C?new Array(e.length).fill(zn):zn;const z=E=>{if(!(!(f.flags&1)||!f.dirty&&!E))if(t){const N=f.run();if(a||P||(C?N.some((U,J)=>gt(U,A[J])):gt(N,A))){p&&p();const U=Et;Et=f;try{const J=[N,A===zn?void 0:C&&A[0]===zn?[]:A,g];A=N,l?l(t,3,J):t(...J)}finally{Et=U}}}else f.run()};return s&&s(z),f=new Bo(d),f.scheduler=o?()=>o(z,!1):z,g=E=>Xf(E,!1,f),p=f.onStop=()=>{const E=Jn.get(f);if(E){if(l)l(E,4);else for(const N of E)N();Jn.delete(f)}},t?r?z(!0):A=f.run():o?o(z.bind(null,!0),!0):f.run(),b.pause=f.pause.bind(f),b.resume=f.resume.bind(f),b.stop=b,b}function ht(e,t=1/0,n){if(t<=0||!oe(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,xe(e))ht(e.value,t,n);else if(B(e))for(let r=0;r<e.length;r++)ht(e[r],t,n);else if(Oo(e)||Wt(e))e.forEach(r=>{ht(r,t,n)});else if(Mo(e)){for(const r in e)ht(e[r],t,n);for(const r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&ht(e[r],t,n)}return e}function Cn(e,t,n,r){try{return r?e(...r):e()}catch(a){hr(a,t,n)}}function Le(e,t,n,r){if(H(e)){const a=Cn(e,t,n,r);return a&&jo(a)&&a.catch(i=>{hr(i,t,n)}),a}if(B(e)){const a=[];for(let i=0;i<e.length;i++)a.push(Le(e[i],t,n,r));return a}}function hr(e,t,n,r=!0){const a=t?t.vnode:null,{errorHandler:i,throwUnhandledErrorInProduction:o}=t&&t.appContext.config||ie;if(t){let s=t.parent;const l=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;s;){const f=s.ec;if(f){for(let d=0;d<f.length;d++)if(f[d](e,l,c)===!1)return}s=s.parent}if(i){tt(),Cn(i,null,10,[e,l,c]),nt();return}}Jf(e,n,a,r,o)}function Jf(e,t,n,r=!0,a=!1){if(a)throw e;console.error(e)}const Se=[];let Ve=-1;const Ht=[];let ut=null,Dt=0;const ns=Promise.resolve();let Qn=null;function Qf(e){const t=Qn||ns;return e?t.then(this?e.bind(this):e):t}function Zf(e){let t=Ve+1,n=Se.length;for(;t<n;){const r=t+n>>>1,a=Se[r],i=yn(a);i<e||i===e&&a.flags&2?t=r+1:n=r}return t}function La(e){if(!(e.flags&1)){const t=yn(e),n=Se[Se.length-1];!n||!(e.flags&2)&&t>=yn(n)?Se.push(e):Se.splice(Zf(t),0,e),e.flags|=1,rs()}}function rs(){Qn||(Qn=ns.then(is))}function ec(e){B(e)?Ht.push(...e):ut&&e.id===-1?ut.splice(Dt+1,0,e):e.flags&1||(Ht.push(e),e.flags|=1),rs()}function pi(e,t,n=Ve+1){for(;n<Se.length;n++){const r=Se[n];if(r&&r.flags&2){if(e&&r.id!==e.uid)continue;Se.splice(n,1),n--,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function as(e){if(Ht.length){const t=[...new Set(Ht)].sort((n,r)=>yn(n)-yn(r));if(Ht.length=0,ut){ut.push(...t);return}for(ut=t,Dt=0;Dt<ut.length;Dt++){const n=ut[Dt];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}ut=null,Dt=0}}const yn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function is(e){try{for(Ve=0;Ve<Se.length;Ve++){const t=Se[Ve];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Cn(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Ve<Se.length;Ve++){const t=Se[Ve];t&&(t.flags&=-2)}Ve=-1,Se.length=0,as(),Qn=null,(Se.length||Ht.length)&&is()}}let Ye=null,os=null;function Zn(e){const t=Ye;return Ye=e,os=e&&e.type.__scopeId||null,t}function Na(e,t=Ye,n){if(!t||e._n)return e;const r=(...a)=>{r._d&&nr(-1);const i=Zn(t);let o;try{o=e(...a)}finally{Zn(i),r._d&&nr(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function Pt(e,t,n,r){const a=e.dirs,i=t&&t.dirs;for(let o=0;o<a.length;o++){const s=a[o];i&&(s.oldValue=i[o].value);let l=s.dir[r];l&&(tt(),Le(l,n,8,[e.el,s,e,t]),nt())}}function tc(e,t){if(Ce){let n=Ce.provides;const r=Ce.parent&&Ce.parent.provides;r===n&&(n=Ce.provides=Object.create(r)),n[e]=t}}function Bn(e,t,n=!1){const r=Va();if(r||Ut){let a=Ut?Ut._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(a&&e in a)return a[e];if(arguments.length>1)return n&&H(t)?t.call(r&&r.proxy):t}}const nc=Symbol.for("v-scx"),rc=()=>Bn(nc);function Wn(e,t,n){return ss(e,t,n)}function ss(e,t,n=ie){const{immediate:r,deep:a,flush:i,once:o}=n,s=pe({},n),l=t&&r||!t&&i!=="post";let c;if(_n){if(i==="sync"){const g=rc();c=g.__watcherHandles||(g.__watcherHandles=[])}else if(!l){const g=()=>{};return g.stop=Xe,g.resume=Xe,g.pause=Xe,g}}const f=Ce;s.call=(g,P,C)=>Le(g,f,P,C);let d=!1;i==="post"?s.scheduler=g=>{_e(g,f&&f.suspense)}:i!=="sync"&&(d=!0,s.scheduler=(g,P)=>{P?g():La(g)}),s.augmentJob=g=>{t&&(g.flags|=4),d&&(g.flags|=2,f&&(g.id=f.uid,g.i=f))};const p=qf(e,t,s);return _n&&(c?c.push(p):l&&p()),p}function ac(e,t,n){const r=this.proxy,a=de(e)?e.includes(".")?ls(r,e):()=>r[e]:e.bind(r,r);let i;H(t)?i=t:(i=t.handler,n=t);const o=Pn(this),s=ss(a,i.bind(r),n);return o(),s}function ls(e,t){const n=t.split(".");return()=>{let r=e;for(let a=0;a<n.length&&r;a++)r=r[n[a]];return r}}const fs=Symbol("_vte"),cs=e=>e.__isTeleport,fn=e=>e&&(e.disabled||e.disabled===""),hi=e=>e&&(e.defer||e.defer===""),gi=e=>typeof SVGElement<"u"&&e instanceof SVGElement,vi=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Zr=(e,t)=>{const n=e&&e.to;return de(n)?t?t(n):null:n},us={name:"Teleport",__isTeleport:!0,process(e,t,n,r,a,i,o,s,l,c){const{mc:f,pc:d,pbc:p,o:{insert:g,querySelector:P,createText:C,createComment:j}}=c,b=fn(t.props);let{shapeFlag:A,children:z,dynamicChildren:E}=t;if(e==null){const N=t.el=C(""),U=t.anchor=C("");g(N,n,r),g(U,n,r);const J=(D,V)=>{A&16&&f(z,D,V,a,i,o,s,l)},ee=()=>{const D=t.target=Zr(t.props,P),V=ds(D,t,C,g);D&&(o!=="svg"&&gi(D)?o="svg":o!=="mathml"&&vi(D)&&(o="mathml"),a&&a.isCE&&(a.ce._teleportTargets||(a.ce._teleportTargets=new Set)).add(D),b||(J(D,V),Hn(t,!1)))};b&&(J(n,U),Hn(t,!0)),hi(t.props)?(t.el.__isMounted=!1,_e(()=>{ee(),delete t.el.__isMounted},i)):ee()}else{if(hi(t.props)&&e.el.__isMounted===!1){_e(()=>{us.process(e,t,n,r,a,i,o,s,l,c)},i);return}t.el=e.el,t.targetStart=e.targetStart;const N=t.anchor=e.anchor,U=t.target=e.target,J=t.targetAnchor=e.targetAnchor,ee=fn(e.props),D=ee?n:U,V=ee?N:J;if(o==="svg"||gi(U)?o="svg":(o==="mathml"||vi(U))&&(o="mathml"),E?(p(e.dynamicChildren,E,D,a,i,o,s),Wa(e,t,!0)):l||d(e,t,D,V,a,i,o,s,!1),b)ee?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):Mn(t,n,N,c,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const te=t.target=Zr(t.props,P);te&&Mn(t,te,null,c,0)}else ee&&Mn(t,U,J,c,1);Hn(t,b)}},remove(e,t,n,{um:r,o:{remove:a}},i){const{shapeFlag:o,children:s,anchor:l,targetStart:c,targetAnchor:f,target:d,props:p}=e;if(d&&(a(c),a(f)),i&&a(l),o&16){const g=i||!fn(p);for(let P=0;P<s.length;P++){const C=s[P];r(C,t,n,g,!!C.dynamicChildren)}}},move:Mn,hydrate:ic};function Mn(e,t,n,{o:{insert:r},m:a},i=2){i===0&&r(e.targetAnchor,t,n);const{el:o,anchor:s,shapeFlag:l,children:c,props:f}=e,d=i===2;if(d&&r(o,t,n),(!d||fn(f))&&l&16)for(let p=0;p<c.length;p++)a(c[p],t,n,2);d&&r(s,t,n)}function ic(e,t,n,r,a,i,{o:{nextSibling:o,parentNode:s,querySelector:l,insert:c,createText:f}},d){function p(C,j,b,A){j.anchor=d(o(C),j,s(C),n,r,a,i),j.targetStart=b,j.targetAnchor=A}const g=t.target=Zr(t.props,l),P=fn(t.props);if(g){const C=g._lpa||g.firstChild;if(t.shapeFlag&16)if(P)p(e,t,C,C&&o(C));else{t.anchor=o(e);let j=C;for(;j;){if(j&&j.nodeType===8){if(j.data==="teleport start anchor")t.targetStart=j;else if(j.data==="teleport anchor"){t.targetAnchor=j,g._lpa=t.targetAnchor&&o(t.targetAnchor);break}}j=o(j)}t.targetAnchor||ds(g,t,f,c),d(C&&o(C),t,g,n,r,a,i)}Hn(t,P)}else P&&t.shapeFlag&16&&p(e,t,e,o(e));return t.anchor&&o(t.anchor)}const oc=us;function Hn(e,t){const n=e.ctx;if(n&&n.ut){let r,a;for(t?(r=e.el,a=e.anchor):(r=e.targetStart,a=e.targetAnchor);r&&r!==a;)r.nodeType===1&&r.setAttribute("data-v-owner",n.uid),r=r.nextSibling;n.ut()}}function ds(e,t,n,r){const a=t.targetStart=n(""),i=t.targetAnchor=n("");return a[fs]=i,e&&(r(a,e),r(i,e)),i}const Ze=Symbol("_leaveCb"),$n=Symbol("_enterCb");function ms(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return br(()=>{e.isMounted=!0}),ws(()=>{e.isUnmounting=!0}),e}const Oe=[Function,Array],ps={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Oe,onEnter:Oe,onAfterEnter:Oe,onEnterCancelled:Oe,onBeforeLeave:Oe,onLeave:Oe,onAfterLeave:Oe,onLeaveCancelled:Oe,onBeforeAppear:Oe,onAppear:Oe,onAfterAppear:Oe,onAppearCancelled:Oe},hs=e=>{const t=e.subTree;return t.component?hs(t.component):t},sc={name:"BaseTransition",props:ps,setup(e,{slots:t}){const n=Va(),r=ms();return()=>{const a=t.default&&Da(t.default(),!0);if(!a||!a.length)return;const i=gs(a),o=Y(e),{mode:s}=o;if(r.isLeaving)return Mr(i);const l=bi(i);if(!l)return Mr(i);let c=xn(l,o,r,n,d=>c=d);l.type!==Ae&&zt(l,c);let f=n.subTree&&bi(n.subTree);if(f&&f.type!==Ae&&!Tt(f,l)&&hs(n).type!==Ae){let d=xn(f,o,r,n);if(zt(f,d),s==="out-in"&&l.type!==Ae)return r.isLeaving=!0,d.afterLeave=()=>{r.isLeaving=!1,n.job.flags&8||n.update(),delete d.afterLeave,f=void 0},Mr(i);s==="in-out"&&l.type!==Ae?d.delayLeave=(p,g,P)=>{const C=vs(r,f);C[String(f.key)]=f,p[Ze]=()=>{g(),p[Ze]=void 0,delete c.delayedLeave,f=void 0},c.delayedLeave=()=>{P(),delete c.delayedLeave,f=void 0}}:f=void 0}else f&&(f=void 0);return i}}};function gs(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==Ae){t=n;break}}return t}const lc=sc;function vs(e,t){const{leavingVNodes:n}=e;let r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function xn(e,t,n,r,a){const{appear:i,mode:o,persisted:s=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:f,onEnterCancelled:d,onBeforeLeave:p,onLeave:g,onAfterLeave:P,onLeaveCancelled:C,onBeforeAppear:j,onAppear:b,onAfterAppear:A,onAppearCancelled:z}=t,E=String(e.key),N=vs(n,e),U=(D,V)=>{D&&Le(D,r,9,V)},J=(D,V)=>{const te=V[1];U(D,V),B(D)?D.every(O=>O.length<=1)&&te():D.length<=1&&te()},ee={mode:o,persisted:s,beforeEnter(D){let V=l;if(!n.isMounted)if(i)V=j||l;else return;D[Ze]&&D[Ze](!0);const te=N[E];te&&Tt(e,te)&&te.el[Ze]&&te.el[Ze](),U(V,[D])},enter(D){let V=c,te=f,O=d;if(!n.isMounted)if(i)V=b||c,te=A||f,O=z||d;else return;let fe=!1;const ve=D[$n]=qe=>{fe||(fe=!0,qe?U(O,[D]):U(te,[D]),ee.delayedLeave&&ee.delayedLeave(),D[$n]=void 0)};V?J(V,[D,ve]):ve()},leave(D,V){const te=String(e.key);if(D[$n]&&D[$n](!0),n.isUnmounting)return V();U(p,[D]);let O=!1;const fe=D[Ze]=ve=>{O||(O=!0,V(),ve?U(C,[D]):U(P,[D]),D[Ze]=void 0,N[te]===e&&delete N[te])};N[te]=e,g?J(g,[D,fe]):fe()},clone(D){const V=xn(D,t,n,r,a);return a&&a(V),V}};return ee}function Mr(e){if(gr(e))return e=bt(e),e.children=null,e}function bi(e){if(!gr(e))return cs(e.type)&&e.children?gs(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&H(n.default))return n.default()}}function zt(e,t){e.shapeFlag&6&&e.component?(e.transition=t,zt(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function Da(e,t=!1,n){let r=[],a=0;for(let i=0;i<e.length;i++){let o=e[i];const s=n==null?o.key:String(n)+String(o.key!=null?o.key:i);o.type===me?(o.patchFlag&128&&a++,r=r.concat(Da(o.children,t,s))):(t||o.type!==Ae)&&r.push(s!=null?bt(o,{key:s}):o)}if(a>1)for(let i=0;i<r.length;i++)r[i].patchFlag=-2;return r}function fc(e,t){return H(e)?pe({name:e.name},t,{setup:e}):e}function bs(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}const er=new WeakMap;function cn(e,t,n,r,a=!1){if(B(e)){e.forEach((P,C)=>cn(P,t&&(B(t)?t[C]:t),n,r,a));return}if(un(r)&&!a){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&cn(e,t,n,r.component.subTree);return}const i=r.shapeFlag&4?Ka(r.component):r.el,o=a?null:i,{i:s,r:l}=e,c=t&&t.r,f=s.refs===ie?s.refs={}:s.refs,d=s.setupState,p=Y(d),g=d===ie?Fo:P=>G(p,P);if(c!=null&&c!==l){if(yi(t),de(c))f[c]=null,g(c)&&(d[c]=null);else if(xe(c)){c.value=null;const P=t;P.k&&(f[P.k]=null)}}if(H(l))Cn(l,s,12,[o,f]);else{const P=de(l),C=xe(l);if(P||C){const j=()=>{if(e.f){const b=P?g(l)?d[l]:f[l]:l.value;if(a)B(b)&&Pa(b,i);else if(B(b))b.includes(i)||b.push(i);else if(P)f[l]=[i],g(l)&&(d[l]=f[l]);else{const A=[i];l.value=A,e.k&&(f[e.k]=A)}}else P?(f[l]=o,g(l)&&(d[l]=o)):C&&(l.value=o,e.k&&(f[e.k]=o))};if(o){const b=()=>{j(),er.delete(e)};b.id=-1,er.set(e,b),_e(b,n)}else yi(e),j()}}}function yi(e){const t=er.get(e);t&&(t.flags|=8,er.delete(e))}mr().requestIdleCallback;mr().cancelIdleCallback;const un=e=>!!e.type.__asyncLoader,gr=e=>e.type.__isKeepAlive;function cc(e,t){ys(e,"a",t)}function uc(e,t){ys(e,"da",t)}function ys(e,t,n=Ce){const r=e.__wdc||(e.__wdc=()=>{let a=n;for(;a;){if(a.isDeactivated)return;a=a.parent}return e()});if(vr(t,r,n),n){let a=n.parent;for(;a&&a.parent;)gr(a.parent.vnode)&&dc(r,t,n,a),a=a.parent}}function dc(e,t,n,r){const a=vr(t,e,r,!0);yr(()=>{Pa(r[t],a)},n)}function vr(e,t,n=Ce,r=!1){if(n){const a=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...o)=>{tt();const s=Pn(n),l=Le(t,n,e,o);return s(),nt(),l});return r?a.unshift(i):a.push(i),i}}const ot=e=>(t,n=Ce)=>{(!_n||e==="sp")&&vr(e,(...r)=>t(...r),n)},mc=ot("bm"),br=ot("m"),pc=ot("bu"),xs=ot("u"),ws=ot("bum"),yr=ot("um"),hc=ot("sp"),gc=ot("rtg"),vc=ot("rtc");function bc(e,t=Ce){vr("ec",e,t)}const yc=Symbol.for("v-ndc");function Gt(e,t,n,r){let a;const i=n,o=B(e);if(o||de(e)){const s=o&&jt(e);let l=!1,c=!1;s&&(l=!je(e),c=rt(e),e=pr(e)),a=new Array(e.length);for(let f=0,d=e.length;f<d;f++)a[f]=t(l?c?Kt($e(e[f])):$e(e[f]):e[f],f,void 0,i)}else if(typeof e=="number"){a=new Array(e);for(let s=0;s<e;s++)a[s]=t(s+1,s,void 0,i)}else if(oe(e))if(e[Symbol.iterator])a=Array.from(e,(s,l)=>t(s,l,void 0,i));else{const s=Object.keys(e);a=new Array(s.length);for(let l=0,c=s.length;l<c;l++){const f=s[l];a[l]=t(e[f],f,l,i)}}else a=[];return a}const ea=e=>e?Bs(e)?Ka(e):ea(e.parent):null,dn=pe(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>ea(e.parent),$root:e=>ea(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Ss(e),$forceUpdate:e=>e.f||(e.f=()=>{La(e.update)}),$nextTick:e=>e.n||(e.n=Qf.bind(e.proxy)),$watch:e=>ac.bind(e)}),$r=(e,t)=>e!==ie&&!e.__isScriptSetup&&G(e,t),xc={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:r,data:a,props:i,accessCache:o,type:s,appContext:l}=e;if(t[0]!=="$"){const p=o[t];if(p!==void 0)switch(p){case 1:return r[t];case 2:return a[t];case 4:return n[t];case 3:return i[t]}else{if($r(r,t))return o[t]=1,r[t];if(a!==ie&&G(a,t))return o[t]=2,a[t];if(G(i,t))return o[t]=3,i[t];if(n!==ie&&G(n,t))return o[t]=4,n[t];ta&&(o[t]=0)}}const c=dn[t];let f,d;if(c)return t==="$attrs"&&be(e.attrs,"get",""),c(e);if((f=s.__cssModules)&&(f=f[t]))return f;if(n!==ie&&G(n,t))return o[t]=4,n[t];if(d=l.config.globalProperties,G(d,t))return d[t]},set({_:e},t,n){const{data:r,setupState:a,ctx:i}=e;return $r(a,t)?(a[t]=n,!0):r!==ie&&G(r,t)?(r[t]=n,!0):G(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(i[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:a,props:i,type:o}},s){let l;return!!(n[s]||e!==ie&&s[0]!=="$"&&G(e,s)||$r(t,s)||G(i,s)||G(r,s)||G(dn,s)||G(a.config.globalProperties,s)||(l=o.__cssModules)&&l[s])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:G(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function xi(e){return B(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let ta=!0;function wc(e){const t=Ss(e),n=e.proxy,r=e.ctx;ta=!1,t.beforeCreate&&wi(t.beforeCreate,e,"bc");const{data:a,computed:i,methods:o,watch:s,provide:l,inject:c,created:f,beforeMount:d,mounted:p,beforeUpdate:g,updated:P,activated:C,deactivated:j,beforeDestroy:b,beforeUnmount:A,destroyed:z,unmounted:E,render:N,renderTracked:U,renderTriggered:J,errorCaptured:ee,serverPrefetch:D,expose:V,inheritAttrs:te,components:O,directives:fe,filters:ve}=t;if(c&&_c(c,r,null),o)for(const ue in o){const ne=o[ue];H(ne)&&(r[ue]=ne.bind(n))}if(a){const ue=a.call(n,n);oe(ue)&&(e.data=za(ue))}if(ta=!0,i)for(const ue in i){const ne=i[ue],At=H(ne)?ne.bind(n,n):H(ne.get)?ne.get.bind(n,n):Xe,Tn=!H(ne)&&H(ne.set)?ne.set.bind(n):Xe,Ct=mt({get:At,set:Tn});Object.defineProperty(r,ue,{enumerable:!0,configurable:!0,get:()=>Ct.value,set:De=>Ct.value=De})}if(s)for(const ue in s)_s(s[ue],r,n,ue);if(l){const ue=H(l)?l.call(n):l;Reflect.ownKeys(ue).forEach(ne=>{tc(ne,ue[ne])})}f&&wi(f,e,"c");function he(ue,ne){B(ne)?ne.forEach(At=>ue(At.bind(n))):ne&&ue(ne.bind(n))}if(he(mc,d),he(br,p),he(pc,g),he(xs,P),he(cc,C),he(uc,j),he(bc,ee),he(vc,U),he(gc,J),he(ws,A),he(yr,E),he(hc,D),B(V))if(V.length){const ue=e.exposed||(e.exposed={});V.forEach(ne=>{Object.defineProperty(ue,ne,{get:()=>n[ne],set:At=>n[ne]=At,enumerable:!0})})}else e.exposed||(e.exposed={});N&&e.render===Xe&&(e.render=N),te!=null&&(e.inheritAttrs=te),O&&(e.components=O),fe&&(e.directives=fe),D&&bs(e)}function _c(e,t,n=Xe){B(e)&&(e=na(e));for(const r in e){const a=e[r];let i;oe(a)?"default"in a?i=Bn(a.from||r,a.default,!0):i=Bn(a.from||r):i=Bn(a),xe(i)?Object.defineProperty(t,r,{enumerable:!0,configurable:!0,get:()=>i.value,set:o=>i.value=o}):t[r]=i}}function wi(e,t,n){Le(B(e)?e.map(r=>r.bind(t.proxy)):e.bind(t.proxy),t,n)}function _s(e,t,n,r){let a=r.includes(".")?ls(n,r):()=>n[r];if(de(e)){const i=t[e];H(i)&&Wn(a,i)}else if(H(e))Wn(a,e.bind(n));else if(oe(e))if(B(e))e.forEach(i=>_s(i,t,n,r));else{const i=H(e.handler)?e.handler.bind(n):t[e.handler];H(i)&&Wn(a,i,e)}}function Ss(e){const t=e.type,{mixins:n,extends:r}=t,{mixins:a,optionsCache:i,config:{optionMergeStrategies:o}}=e.appContext,s=i.get(t);let l;return s?l=s:!a.length&&!n&&!r?l=t:(l={},a.length&&a.forEach(c=>tr(l,c,o,!0)),tr(l,t,o)),oe(t)&&i.set(t,l),l}function tr(e,t,n,r=!1){const{mixins:a,extends:i}=t;i&&tr(e,i,n,!0),a&&a.forEach(o=>tr(e,o,n,!0));for(const o in t)if(!(r&&o==="expose")){const s=Sc[o]||n&&n[o];e[o]=s?s(e[o],t[o]):t[o]}return e}const Sc={data:_i,props:Si,emits:Si,methods:rn,computed:rn,beforeCreate:we,created:we,beforeMount:we,mounted:we,beforeUpdate:we,updated:we,beforeDestroy:we,beforeUnmount:we,destroyed:we,unmounted:we,activated:we,deactivated:we,errorCaptured:we,serverPrefetch:we,components:rn,directives:rn,watch:Cc,provide:_i,inject:Ac};function _i(e,t){return t?e?function(){return pe(H(e)?e.call(this,this):e,H(t)?t.call(this,this):t)}:t:e}function Ac(e,t){return rn(na(e),na(t))}function na(e){if(B(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function we(e,t){return e?[...new Set([].concat(e,t))]:t}function rn(e,t){return e?pe(Object.create(null),e,t):t}function Si(e,t){return e?B(e)&&B(t)?[...new Set([...e,...t])]:pe(Object.create(null),xi(e),xi(t??{})):t}function Cc(e,t){if(!e)return t;if(!t)return e;const n=pe(Object.create(null),e);for(const r in t)n[r]=we(e[r],t[r]);return n}function As(){return{app:null,config:{isNativeTag:Fo,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Pc=0;function kc(e,t){return function(r,a=null){H(r)||(r=pe({},r)),a!=null&&!oe(a)&&(a=null);const i=As(),o=new WeakSet,s=[];let l=!1;const c=i.app={_uid:Pc++,_component:r,_props:a,_container:null,_context:i,_instance:null,version:au,get config(){return i.config},set config(f){},use(f,...d){return o.has(f)||(f&&H(f.install)?(o.add(f),f.install(c,...d)):H(f)&&(o.add(f),f(c,...d))),c},mixin(f){return i.mixins.includes(f)||i.mixins.push(f),c},component(f,d){return d?(i.components[f]=d,c):i.components[f]},directive(f,d){return d?(i.directives[f]=d,c):i.directives[f]},mount(f,d,p){if(!l){const g=c._ceVNode||q(r,a);return g.appContext=i,p===!0?p="svg":p===!1&&(p=void 0),e(g,f,p),l=!0,c._container=f,f.__vue_app__=c,Ka(g.component)}},onUnmount(f){s.push(f)},unmount(){l&&(Le(s,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(f,d){return i.provides[f]=d,c},runWithContext(f){const d=Ut;Ut=c;try{return f()}finally{Ut=d}}};return c}}let Ut=null;const Ic=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${vt(t)}Modifiers`]||e[`${St(t)}Modifiers`];function Ec(e,t,...n){if(e.isUnmounted)return;const r=e.vnode.props||ie;let a=n;const i=t.startsWith("update:"),o=i&&Ic(r,t.slice(7));o&&(o.trim&&(a=n.map(f=>de(f)?f.trim():f)),o.number&&(a=n.map(pf)));let s,l=r[s=Er(t)]||r[s=Er(vt(t))];!l&&i&&(l=r[s=Er(St(t))]),l&&Le(l,e,6,a);const c=r[s+"Once"];if(c){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,Le(c,e,6,a)}}const Tc=new WeakMap;function Cs(e,t,n=!1){const r=n?Tc:t.emitsCache,a=r.get(e);if(a!==void 0)return a;const i=e.emits;let o={},s=!1;if(!H(e)){const l=c=>{const f=Cs(c,t,!0);f&&(s=!0,pe(o,f))};!n&&t.mixins.length&&t.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!i&&!s?(oe(e)&&r.set(e,null),null):(B(i)?i.forEach(l=>o[l]=null):pe(o,i),oe(e)&&r.set(e,o),o)}function xr(e,t){return!e||!cr(t)?!1:(t=t.slice(2).replace(/Once$/,""),G(e,t[0].toLowerCase()+t.slice(1))||G(e,St(t))||G(e,t))}function Ai(e){const{type:t,vnode:n,proxy:r,withProxy:a,propsOptions:[i],slots:o,attrs:s,emit:l,render:c,renderCache:f,props:d,data:p,setupState:g,ctx:P,inheritAttrs:C}=e,j=Zn(e);let b,A;try{if(n.shapeFlag&4){const E=a||r,N=E;b=Ke(c.call(N,E,f,d,g,p,P)),A=s}else{const E=t;b=Ke(E.length>1?E(d,{attrs:s,slots:o,emit:l}):E(d,null)),A=t.props?s:Fc(s)}}catch(E){mn.length=0,hr(E,e,1),b=q(Ae)}let z=b;if(A&&C!==!1){const E=Object.keys(A),{shapeFlag:N}=z;E.length&&N&7&&(i&&E.some(Ca)&&(A=Oc(A,i)),z=bt(z,A,!1,!0))}return n.dirs&&(z=bt(z,null,!1,!0),z.dirs=z.dirs?z.dirs.concat(n.dirs):n.dirs),n.transition&&zt(z,n.transition),b=z,Zn(j),b}const Fc=e=>{let t;for(const n in e)(n==="class"||n==="style"||cr(n))&&((t||(t={}))[n]=e[n]);return t},Oc=(e,t)=>{const n={};for(const r in e)(!Ca(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function jc(e,t,n){const{props:r,children:a,component:i}=e,{props:o,children:s,patchFlag:l}=t,c=i.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return r?Ci(r,o,c):!!o;if(l&8){const f=t.dynamicProps;for(let d=0;d<f.length;d++){const p=f[d];if(o[p]!==r[p]&&!xr(c,p))return!0}}}else return(a||s)&&(!s||!s.$stable)?!0:r===o?!1:r?o?Ci(r,o,c):!0:!!o;return!1}function Ci(e,t,n){const r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let a=0;a<r.length;a++){const i=r[a];if(t[i]!==e[i]&&!xr(n,i))return!0}return!1}function zc({vnode:e,parent:t},n){for(;t;){const r=t.subTree;if(r.suspense&&r.suspense.activeBranch===e&&(r.el=e.el),r===e)(e=t.vnode).el=n,t=t.parent;else break}}const Ps={},ks=()=>Object.create(Ps),Is=e=>Object.getPrototypeOf(e)===Ps;function Mc(e,t,n,r=!1){const a={},i=ks();e.propsDefaults=Object.create(null),Es(e,t,a,i);for(const o in e.propsOptions[0])o in a||(a[o]=void 0);n?e.props=r?a:Wf(a):e.type.props?e.props=a:e.props=i,e.attrs=i}function $c(e,t,n,r){const{props:a,attrs:i,vnode:{patchFlag:o}}=e,s=Y(a),[l]=e.propsOptions;let c=!1;if((r||o>0)&&!(o&16)){if(o&8){const f=e.vnode.dynamicProps;for(let d=0;d<f.length;d++){let p=f[d];if(xr(e.emitsOptions,p))continue;const g=t[p];if(l)if(G(i,p))g!==i[p]&&(i[p]=g,c=!0);else{const P=vt(p);a[P]=ra(l,s,P,g,e,!1)}else g!==i[p]&&(i[p]=g,c=!0)}}}else{Es(e,t,a,i)&&(c=!0);let f;for(const d in s)(!t||!G(t,d)&&((f=St(d))===d||!G(t,f)))&&(l?n&&(n[d]!==void 0||n[f]!==void 0)&&(a[d]=ra(l,s,d,void 0,e,!0)):delete a[d]);if(i!==s)for(const d in i)(!t||!G(t,d))&&(delete i[d],c=!0)}c&&et(e.attrs,"set","")}function Es(e,t,n,r){const[a,i]=e.propsOptions;let o=!1,s;if(t)for(let l in t){if(on(l))continue;const c=t[l];let f;a&&G(a,f=vt(l))?!i||!i.includes(f)?n[f]=c:(s||(s={}))[f]=c:xr(e.emitsOptions,l)||(!(l in r)||c!==r[l])&&(r[l]=c,o=!0)}if(i){const l=Y(n),c=s||ie;for(let f=0;f<i.length;f++){const d=i[f];n[d]=ra(a,l,d,c[d],e,!G(c,d))}}return o}function ra(e,t,n,r,a,i){const o=e[n];if(o!=null){const s=G(o,"default");if(s&&r===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&H(l)){const{propsDefaults:c}=a;if(n in c)r=c[n];else{const f=Pn(a);r=c[n]=l.call(null,t),f()}}else r=l;a.ce&&a.ce._setProp(n,r)}o[0]&&(i&&!s?r=!1:o[1]&&(r===""||r===St(n))&&(r=!0))}return r}const Lc=new WeakMap;function Ts(e,t,n=!1){const r=n?Lc:t.propsCache,a=r.get(e);if(a)return a;const i=e.props,o={},s=[];let l=!1;if(!H(e)){const f=d=>{l=!0;const[p,g]=Ts(d,t,!0);pe(o,p),g&&s.push(...g)};!n&&t.mixins.length&&t.mixins.forEach(f),e.extends&&f(e.extends),e.mixins&&e.mixins.forEach(f)}if(!i&&!l)return oe(e)&&r.set(e,Bt),Bt;if(B(i))for(let f=0;f<i.length;f++){const d=vt(i[f]);Pi(d)&&(o[d]=ie)}else if(i)for(const f in i){const d=vt(f);if(Pi(d)){const p=i[f],g=o[d]=B(p)||H(p)?{type:p}:pe({},p),P=g.type;let C=!1,j=!0;if(B(P))for(let b=0;b<P.length;++b){const A=P[b],z=H(A)&&A.name;if(z==="Boolean"){C=!0;break}else z==="String"&&(j=!1)}else C=H(P)&&P.name==="Boolean";g[0]=C,g[1]=j,(C||G(g,"default"))&&s.push(d)}}const c=[o,s];return oe(e)&&r.set(e,c),c}function Pi(e){return e[0]!=="$"&&!on(e)}const Ra=e=>e==="_"||e==="_ctx"||e==="$stable",Ba=e=>B(e)?e.map(Ke):[Ke(e)],Nc=(e,t,n)=>{if(t._n)return t;const r=Na((...a)=>Ba(t(...a)),n);return r._c=!1,r},Fs=(e,t,n)=>{const r=e._ctx;for(const a in e){if(Ra(a))continue;const i=e[a];if(H(i))t[a]=Nc(a,i,r);else if(i!=null){const o=Ba(i);t[a]=()=>o}}},Os=(e,t)=>{const n=Ba(t);e.slots.default=()=>n},js=(e,t,n)=>{for(const r in t)(n||!Ra(r))&&(e[r]=t[r])},Dc=(e,t,n)=>{const r=e.slots=ks();if(e.vnode.shapeFlag&32){const a=t._;a?(js(r,t,n),n&&Lo(r,"_",a,!0)):Fs(t,r)}else t&&Os(e,t)},Rc=(e,t,n)=>{const{vnode:r,slots:a}=e;let i=!0,o=ie;if(r.shapeFlag&32){const s=t._;s?n&&s===1?i=!1:js(a,t,n):(i=!t.$stable,Fs(t,a)),o=t}else t&&(Os(e,t),o={default:1});if(i)for(const s in a)!Ra(s)&&o[s]==null&&delete a[s]},_e=Vc;function Bc(e){return Wc(e)}function Wc(e,t){const n=mr();n.__VUE__=!0;const{insert:r,remove:a,patchProp:i,createElement:o,createText:s,createComment:l,setText:c,setElementText:f,parentNode:d,nextSibling:p,setScopeId:g=Xe,insertStaticContent:P}=e,C=(u,m,h,_=null,y=null,x=null,T=void 0,I=null,k=!!m.dynamicChildren)=>{if(u===m)return;u&&!Tt(u,m)&&(_=Fn(u),De(u,y,x,!0),u=null),m.patchFlag===-2&&(k=!1,m.dynamicChildren=null);const{type:w,ref:R,shapeFlag:F}=m;switch(w){case wr:j(u,m,h,_);break;case Ae:b(u,m,h,_);break;case Un:u==null&&A(m,h,_,T);break;case me:O(u,m,h,_,y,x,T,I,k);break;default:F&1?N(u,m,h,_,y,x,T,I,k):F&6?fe(u,m,h,_,y,x,T,I,k):(F&64||F&128)&&w.process(u,m,h,_,y,x,T,I,k,Zt)}R!=null&&y?cn(R,u&&u.ref,x,m||u,!m):R==null&&u&&u.ref!=null&&cn(u.ref,null,x,u,!0)},j=(u,m,h,_)=>{if(u==null)r(m.el=s(m.children),h,_);else{const y=m.el=u.el;m.children!==u.children&&c(y,m.children)}},b=(u,m,h,_)=>{u==null?r(m.el=l(m.children||""),h,_):m.el=u.el},A=(u,m,h,_)=>{[u.el,u.anchor]=P(u.children,m,h,_,u.el,u.anchor)},z=({el:u,anchor:m},h,_)=>{let y;for(;u&&u!==m;)y=p(u),r(u,h,_),u=y;r(m,h,_)},E=({el:u,anchor:m})=>{let h;for(;u&&u!==m;)h=p(u),a(u),u=h;a(m)},N=(u,m,h,_,y,x,T,I,k)=>{if(m.type==="svg"?T="svg":m.type==="math"&&(T="mathml"),u==null)U(m,h,_,y,x,T,I,k);else{const w=u.el&&u.el._isVueCE?u.el:null;try{w&&w._beginPatch(),D(u,m,y,x,T,I,k)}finally{w&&w._endPatch()}}},U=(u,m,h,_,y,x,T,I)=>{let k,w;const{props:R,shapeFlag:F,transition:$,dirs:W}=u;if(k=u.el=o(u.type,x,R&&R.is,R),F&8?f(k,u.children):F&16&&ee(u.children,k,null,_,y,Lr(u,x),T,I),W&&Pt(u,null,_,"created"),J(k,u,u.scopeId,T,_),R){for(const re in R)re!=="value"&&!on(re)&&i(k,re,null,R[re],x,_);"value"in R&&i(k,"value",null,R.value,x),(w=R.onVnodeBeforeMount)&&He(w,_,u)}W&&Pt(u,null,_,"beforeMount");const K=Hc(y,$);K&&$.beforeEnter(k),r(k,m,h),((w=R&&R.onVnodeMounted)||K||W)&&_e(()=>{w&&He(w,_,u),K&&$.enter(k),W&&Pt(u,null,_,"mounted")},y)},J=(u,m,h,_,y)=>{if(h&&g(u,h),_)for(let x=0;x<_.length;x++)g(u,_[x]);if(y){let x=y.subTree;if(m===x||$s(x.type)&&(x.ssContent===m||x.ssFallback===m)){const T=y.vnode;J(u,T,T.scopeId,T.slotScopeIds,y.parent)}}},ee=(u,m,h,_,y,x,T,I,k=0)=>{for(let w=k;w<u.length;w++){const R=u[w]=I?dt(u[w]):Ke(u[w]);C(null,R,m,h,_,y,x,T,I)}},D=(u,m,h,_,y,x,T)=>{const I=m.el=u.el;let{patchFlag:k,dynamicChildren:w,dirs:R}=m;k|=u.patchFlag&16;const F=u.props||ie,$=m.props||ie;let W;if(h&&kt(h,!1),(W=$.onVnodeBeforeUpdate)&&He(W,h,m,u),R&&Pt(m,u,h,"beforeUpdate"),h&&kt(h,!0),(F.innerHTML&&$.innerHTML==null||F.textContent&&$.textContent==null)&&f(I,""),w?V(u.dynamicChildren,w,I,h,_,Lr(m,y),x):T||ne(u,m,I,null,h,_,Lr(m,y),x,!1),k>0){if(k&16)te(I,F,$,h,y);else if(k&2&&F.class!==$.class&&i(I,"class",null,$.class,y),k&4&&i(I,"style",F.style,$.style,y),k&8){const K=m.dynamicProps;for(let re=0;re<K.length;re++){const X=K[re],Pe=F[X],ke=$[X];(ke!==Pe||X==="value")&&i(I,X,Pe,ke,y,h)}}k&1&&u.children!==m.children&&f(I,m.children)}else!T&&w==null&&te(I,F,$,h,y);((W=$.onVnodeUpdated)||R)&&_e(()=>{W&&He(W,h,m,u),R&&Pt(m,u,h,"updated")},_)},V=(u,m,h,_,y,x,T)=>{for(let I=0;I<m.length;I++){const k=u[I],w=m[I],R=k.el&&(k.type===me||!Tt(k,w)||k.shapeFlag&198)?d(k.el):h;C(k,w,R,null,_,y,x,T,!0)}},te=(u,m,h,_,y)=>{if(m!==h){if(m!==ie)for(const x in m)!on(x)&&!(x in h)&&i(u,x,m[x],null,y,_);for(const x in h){if(on(x))continue;const T=h[x],I=m[x];T!==I&&x!=="value"&&i(u,x,I,T,y,_)}"value"in h&&i(u,"value",m.value,h.value,y)}},O=(u,m,h,_,y,x,T,I,k)=>{const w=m.el=u?u.el:s(""),R=m.anchor=u?u.anchor:s("");let{patchFlag:F,dynamicChildren:$,slotScopeIds:W}=m;W&&(I=I?I.concat(W):W),u==null?(r(w,h,_),r(R,h,_),ee(m.children||[],h,R,y,x,T,I,k)):F>0&&F&64&&$&&u.dynamicChildren&&u.dynamicChildren.length===$.length?(V(u.dynamicChildren,$,h,y,x,T,I),(m.key!=null||y&&m===y.subTree)&&Wa(u,m,!0)):ne(u,m,h,R,y,x,T,I,k)},fe=(u,m,h,_,y,x,T,I,k)=>{m.slotScopeIds=I,u==null?m.shapeFlag&512?y.ctx.activate(m,h,_,T,k):ve(m,h,_,y,x,T,k):qe(u,m,k)},ve=(u,m,h,_,y,x,T)=>{const I=u.component=Qc(u,_,y);if(gr(u)&&(I.ctx.renderer=Zt),Zc(I,!1,T),I.asyncDep){if(y&&y.registerDep(I,he,T),!u.el){const k=I.subTree=q(Ae);b(null,k,m,h),u.placeholder=k.el}}else he(I,u,m,h,y,x,T)},qe=(u,m,h)=>{const _=m.component=u.component;if(jc(u,m,h))if(_.asyncDep&&!_.asyncResolved){ue(_,m,h);return}else _.next=m,_.update();else m.el=u.el,_.vnode=m},he=(u,m,h,_,y,x,T)=>{const I=()=>{if(u.isMounted){let{next:F,bu:$,u:W,parent:K,vnode:re}=u;{const Be=zs(u);if(Be){F&&(F.el=re.el,ue(u,F,T)),Be.asyncDep.then(()=>{u.isUnmounted||I()});return}}let X=F,Pe;kt(u,!1),F?(F.el=re.el,ue(u,F,T)):F=re,$&&Tr($),(Pe=F.props&&F.props.onVnodeBeforeUpdate)&&He(Pe,K,F,re),kt(u,!0);const ke=Ai(u),Re=u.subTree;u.subTree=ke,C(Re,ke,d(Re.el),Fn(Re),u,y,x),F.el=ke.el,X===null&&zc(u,ke.el),W&&_e(W,y),(Pe=F.props&&F.props.onVnodeUpdated)&&_e(()=>He(Pe,K,F,re),y)}else{let F;const{el:$,props:W}=m,{bm:K,m:re,parent:X,root:Pe,type:ke}=u,Re=un(m);kt(u,!1),K&&Tr(K),!Re&&(F=W&&W.onVnodeBeforeMount)&&He(F,X,m),kt(u,!0);{Pe.ce&&Pe.ce._def.shadowRoot!==!1&&Pe.ce._injectChildStyle(ke);const Be=u.subTree=Ai(u);C(null,Be,h,_,u,y,x),m.el=Be.el}if(re&&_e(re,y),!Re&&(F=W&&W.onVnodeMounted)){const Be=m;_e(()=>He(F,X,Be),y)}(m.shapeFlag&256||X&&un(X.vnode)&&X.vnode.shapeFlag&256)&&u.a&&_e(u.a,y),u.isMounted=!0,m=h=_=null}};u.scope.on();const k=u.effect=new Bo(I);u.scope.off();const w=u.update=k.run.bind(k),R=u.job=k.runIfDirty.bind(k);R.i=u,R.id=u.uid,k.scheduler=()=>La(R),kt(u,!0),w()},ue=(u,m,h)=>{m.component=u;const _=u.vnode.props;u.vnode=m,u.next=null,$c(u,m.props,_,h),Rc(u,m.children,h),tt(),pi(u),nt()},ne=(u,m,h,_,y,x,T,I,k=!1)=>{const w=u&&u.children,R=u?u.shapeFlag:0,F=m.children,{patchFlag:$,shapeFlag:W}=m;if($>0){if($&128){Tn(w,F,h,_,y,x,T,I,k);return}else if($&256){At(w,F,h,_,y,x,T,I,k);return}}W&8?(R&16&&Qt(w,y,x),F!==w&&f(h,F)):R&16?W&16?Tn(w,F,h,_,y,x,T,I,k):Qt(w,y,x,!0):(R&8&&f(h,""),W&16&&ee(F,h,_,y,x,T,I,k))},At=(u,m,h,_,y,x,T,I,k)=>{u=u||Bt,m=m||Bt;const w=u.length,R=m.length,F=Math.min(w,R);let $;for($=0;$<F;$++){const W=m[$]=k?dt(m[$]):Ke(m[$]);C(u[$],W,h,null,y,x,T,I,k)}w>R?Qt(u,y,x,!0,!1,F):ee(m,h,_,y,x,T,I,k,F)},Tn=(u,m,h,_,y,x,T,I,k)=>{let w=0;const R=m.length;let F=u.length-1,$=R-1;for(;w<=F&&w<=$;){const W=u[w],K=m[w]=k?dt(m[w]):Ke(m[w]);if(Tt(W,K))C(W,K,h,null,y,x,T,I,k);else break;w++}for(;w<=F&&w<=$;){const W=u[F],K=m[$]=k?dt(m[$]):Ke(m[$]);if(Tt(W,K))C(W,K,h,null,y,x,T,I,k);else break;F--,$--}if(w>F){if(w<=$){const W=$+1,K=W<R?m[W].el:_;for(;w<=$;)C(null,m[w]=k?dt(m[w]):Ke(m[w]),h,K,y,x,T,I,k),w++}}else if(w>$)for(;w<=F;)De(u[w],y,x,!0),w++;else{const W=w,K=w,re=new Map;for(w=K;w<=$;w++){const Ee=m[w]=k?dt(m[w]):Ke(m[w]);Ee.key!=null&&re.set(Ee.key,w)}let X,Pe=0;const ke=$-K+1;let Re=!1,Be=0;const en=new Array(ke);for(w=0;w<ke;w++)en[w]=0;for(w=W;w<=F;w++){const Ee=u[w];if(Pe>=ke){De(Ee,y,x,!0);continue}let We;if(Ee.key!=null)We=re.get(Ee.key);else for(X=K;X<=$;X++)if(en[X-K]===0&&Tt(Ee,m[X])){We=X;break}We===void 0?De(Ee,y,x,!0):(en[We-K]=w+1,We>=Be?Be=We:Re=!0,C(Ee,m[We],h,null,y,x,T,I,k),Pe++)}const li=Re?Uc(en):Bt;for(X=li.length-1,w=ke-1;w>=0;w--){const Ee=K+w,We=m[Ee],fi=m[Ee+1],ci=Ee+1<R?fi.el||Ms(fi):_;en[w]===0?C(null,We,h,ci,y,x,T,I,k):Re&&(X<0||w!==li[X]?Ct(We,h,ci,2):X--)}}},Ct=(u,m,h,_,y=null)=>{const{el:x,type:T,transition:I,children:k,shapeFlag:w}=u;if(w&6){Ct(u.component.subTree,m,h,_);return}if(w&128){u.suspense.move(m,h,_);return}if(w&64){T.move(u,m,h,Zt);return}if(T===me){r(x,m,h);for(let F=0;F<k.length;F++)Ct(k[F],m,h,_);r(u.anchor,m,h);return}if(T===Un){z(u,m,h);return}if(_!==2&&w&1&&I)if(_===0)I.beforeEnter(x),r(x,m,h),_e(()=>I.enter(x),y);else{const{leave:F,delayLeave:$,afterLeave:W}=I,K=()=>{u.ctx.isUnmounted?a(x):r(x,m,h)},re=()=>{x._isLeaving&&x[Ze](!0),F(x,()=>{K(),W&&W()})};$?$(x,K,re):re()}else r(x,m,h)},De=(u,m,h,_=!1,y=!1)=>{const{type:x,props:T,ref:I,children:k,dynamicChildren:w,shapeFlag:R,patchFlag:F,dirs:$,cacheIndex:W}=u;if(F===-2&&(y=!1),I!=null&&(tt(),cn(I,null,h,u,!0),nt()),W!=null&&(m.renderCache[W]=void 0),R&256){m.ctx.deactivate(u);return}const K=R&1&&$,re=!un(u);let X;if(re&&(X=T&&T.onVnodeBeforeUnmount)&&He(X,m,u),R&6)ff(u.component,h,_);else{if(R&128){u.suspense.unmount(h,_);return}K&&Pt(u,null,m,"beforeUnmount"),R&64?u.type.remove(u,m,h,Zt,_):w&&!w.hasOnce&&(x!==me||F>0&&F&64)?Qt(w,m,h,!1,!0):(x===me&&F&384||!y&&R&16)&&Qt(k,m,h),_&&oi(u)}(re&&(X=T&&T.onVnodeUnmounted)||K)&&_e(()=>{X&&He(X,m,u),K&&Pt(u,null,m,"unmounted")},h)},oi=u=>{const{type:m,el:h,anchor:_,transition:y}=u;if(m===me){lf(h,_);return}if(m===Un){E(u);return}const x=()=>{a(h),y&&!y.persisted&&y.afterLeave&&y.afterLeave()};if(u.shapeFlag&1&&y&&!y.persisted){const{leave:T,delayLeave:I}=y,k=()=>T(h,x);I?I(u.el,x,k):k()}else x()},lf=(u,m)=>{let h;for(;u!==m;)h=p(u),a(u),u=h;a(m)},ff=(u,m,h)=>{const{bum:_,scope:y,job:x,subTree:T,um:I,m:k,a:w}=u;ki(k),ki(w),_&&Tr(_),y.stop(),x&&(x.flags|=8,De(T,u,m,h)),I&&_e(I,m),_e(()=>{u.isUnmounted=!0},m)},Qt=(u,m,h,_=!1,y=!1,x=0)=>{for(let T=x;T<u.length;T++)De(u[T],m,h,_,y)},Fn=u=>{if(u.shapeFlag&6)return Fn(u.component.subTree);if(u.shapeFlag&128)return u.suspense.next();const m=p(u.anchor||u.el),h=m&&m[fs];return h?p(h):m};let Ir=!1;const si=(u,m,h)=>{let _;u==null?m._vnode&&(De(m._vnode,null,null,!0),_=m._vnode.component):C(m._vnode||null,u,m,null,null,null,h),m._vnode=u,Ir||(Ir=!0,pi(_),as(),Ir=!1)},Zt={p:C,um:De,m:Ct,r:oi,mt:ve,mc:ee,pc:ne,pbc:V,n:Fn,o:e};return{render:si,hydrate:void 0,createApp:kc(si)}}function Lr({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function kt({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Hc(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Wa(e,t,n=!1){const r=e.children,a=t.children;if(B(r)&&B(a))for(let i=0;i<r.length;i++){const o=r[i];let s=a[i];s.shapeFlag&1&&!s.dynamicChildren&&((s.patchFlag<=0||s.patchFlag===32)&&(s=a[i]=dt(a[i]),s.el=o.el),!n&&s.patchFlag!==-2&&Wa(o,s)),s.type===wr&&(s.patchFlag!==-1?s.el=o.el:s.__elIndex=i+(e.type===me?1:0)),s.type===Ae&&!s.el&&(s.el=o.el)}}function Uc(e){const t=e.slice(),n=[0];let r,a,i,o,s;const l=e.length;for(r=0;r<l;r++){const c=e[r];if(c!==0){if(a=n[n.length-1],e[a]<c){t[r]=a,n.push(r);continue}for(i=0,o=n.length-1;i<o;)s=i+o>>1,e[n[s]]<c?i=s+1:o=s;c<e[n[i]]&&(i>0&&(t[r]=n[i-1]),n[i]=r)}}for(i=n.length,o=n[i-1];i-- >0;)n[i]=o,o=t[o];return n}function zs(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:zs(t)}function ki(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Ms(e){if(e.placeholder)return e.placeholder;const t=e.component;return t?Ms(t.subTree):null}const $s=e=>e.__isSuspense;function Vc(e,t){t&&t.pendingBranch?B(e)?t.effects.push(...e):t.effects.push(e):ec(e)}const me=Symbol.for("v-fgt"),wr=Symbol.for("v-txt"),Ae=Symbol.for("v-cmt"),Un=Symbol.for("v-stc"),mn=[];let Te=null;function Z(e=!1){mn.push(Te=e?null:[])}function Kc(){mn.pop(),Te=mn[mn.length-1]||null}let wn=1;function nr(e,t=!1){wn+=e,e<0&&Te&&t&&(Te.hasOnce=!0)}function Ls(e){return e.dynamicChildren=wn>0?Te||Bt:null,Kc(),wn>0&&Te&&Te.push(e),e}function se(e,t,n,r,a,i){return Ls(v(e,t,n,r,a,i,!0))}function Ns(e,t,n,r,a){return Ls(q(e,t,n,r,a,!0))}function rr(e){return e?e.__v_isVNode===!0:!1}function Tt(e,t){return e.type===t.type&&e.key===t.key}const Ds=({key:e})=>e??null,Vn=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?de(e)||xe(e)||H(e)?{i:Ye,r:e,k:t,f:!!n}:e:null);function v(e,t=null,n=null,r=0,a=null,i=e===me?0:1,o=!1,s=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Ds(t),ref:t&&Vn(t),scopeId:os,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:r,dynamicProps:a,dynamicChildren:null,appContext:null,ctx:Ye};return s?(Ua(l,n),i&128&&e.normalize(l)):n&&(l.shapeFlag|=de(n)?8:16),wn>0&&!o&&Te&&(l.patchFlag>0||i&6)&&l.patchFlag!==32&&Te.push(l),l}const q=Yc;function Yc(e,t=null,n=null,r=0,a=null,i=!1){if((!e||e===yc)&&(e=Ae),rr(e)){const s=bt(e,t,!0);return n&&Ua(s,n),wn>0&&!i&&Te&&(s.shapeFlag&6?Te[Te.indexOf(e)]=s:Te.push(s)),s.patchFlag=-2,s}if(ru(e)&&(e=e.__vccOpts),t){t=Gc(t);let{class:s,style:l}=t;s&&!de(s)&&(t.class=An(s)),oe(l)&&($a(l)&&!B(l)&&(l=pe({},l)),t.style=Ia(l))}const o=de(e)?1:$s(e)?128:cs(e)?64:oe(e)?4:H(e)?2:0;return v(e,t,n,r,a,o,i,!0)}function Gc(e){return e?$a(e)||Is(e)?pe({},e):e:null}function bt(e,t,n=!1,r=!1){const{props:a,ref:i,patchFlag:o,children:s,transition:l}=e,c=t?Xc(a||{},t):a,f={__v_isVNode:!0,__v_skip:!0,type:e.type,props:c,key:c&&Ds(c),ref:t&&t.ref?n&&i?B(i)?i.concat(Vn(t)):[i,Vn(t)]:Vn(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==me?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&bt(e.ssContent),ssFallback:e.ssFallback&&bt(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return l&&r&&zt(f,l.clone(f)),f}function Kn(e=" ",t=0){return q(wr,null,e,t)}function Rs(e,t){const n=q(Un,null,e);return n.staticCount=t,n}function Ha(e="",t=!1){return t?(Z(),Ns(Ae,null,e)):q(Ae,null,e)}function Ke(e){return e==null||typeof e=="boolean"?q(Ae):B(e)?q(me,null,e.slice()):rr(e)?dt(e):q(wr,null,String(e))}function dt(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:bt(e)}function Ua(e,t){let n=0;const{shapeFlag:r}=e;if(t==null)t=null;else if(B(t))n=16;else if(typeof t=="object")if(r&65){const a=t.default;a&&(a._c&&(a._d=!1),Ua(e,a()),a._c&&(a._d=!0));return}else{n=32;const a=t._;!a&&!Is(t)?t._ctx=Ye:a===3&&Ye&&(Ye.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else H(t)?(t={default:t,_ctx:Ye},n=32):(t=String(t),r&64?(n=16,t=[Kn(t)]):n=8);e.children=t,e.shapeFlag|=n}function Xc(...e){const t={};for(let n=0;n<e.length;n++){const r=e[n];for(const a in r)if(a==="class")t.class!==r.class&&(t.class=An([t.class,r.class]));else if(a==="style")t.style=Ia([t.style,r.style]);else if(cr(a)){const i=t[a],o=r[a];o&&i!==o&&!(B(i)&&i.includes(o))&&(t[a]=i?[].concat(i,o):o)}else a!==""&&(t[a]=r[a])}return t}function He(e,t,n,r=null){Le(e,t,7,[n,r])}const qc=As();let Jc=0;function Qc(e,t,n){const r=e.type,a=(t?t.appContext:e.appContext)||qc,i={uid:Jc++,vnode:e,type:r,parent:t,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new _f(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(a.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Ts(r,a),emitsOptions:Cs(r,a),emit:null,emitted:null,propsDefaults:ie,inheritAttrs:r.inheritAttrs,ctx:ie,data:ie,props:ie,attrs:ie,slots:ie,refs:ie,setupState:ie,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=Ec.bind(null,i),e.ce&&e.ce(i),i}let Ce=null;const Va=()=>Ce||Ye;let ar,aa;{const e=mr(),t=(n,r)=>{let a;return(a=e[n])||(a=e[n]=[]),a.push(r),i=>{a.length>1?a.forEach(o=>o(i)):a[0](i)}};ar=t("__VUE_INSTANCE_SETTERS__",n=>Ce=n),aa=t("__VUE_SSR_SETTERS__",n=>_n=n)}const Pn=e=>{const t=Ce;return ar(e),e.scope.on(),()=>{e.scope.off(),ar(t)}},Ii=()=>{Ce&&Ce.scope.off(),ar(null)};function Bs(e){return e.vnode.shapeFlag&4}let _n=!1;function Zc(e,t=!1,n=!1){t&&aa(t);const{props:r,children:a}=e.vnode,i=Bs(e);Mc(e,r,i,t),Dc(e,a,n||t);const o=i?eu(e,t):void 0;return t&&aa(!1),o}function eu(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,xc);const{setup:r}=n;if(r){tt();const a=e.setupContext=r.length>1?nu(e):null,i=Pn(e),o=Cn(r,e,0,[e.props,a]),s=jo(o);if(nt(),i(),(s||e.sp)&&!un(e)&&bs(e),s){if(o.then(Ii,Ii),t)return o.then(l=>{Ei(e,l)}).catch(l=>{hr(l,e,0)});e.asyncDep=o}else Ei(e,o)}else Ws(e)}function Ei(e,t,n){H(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:oe(t)&&(e.setupState=ts(t)),Ws(e)}function Ws(e,t,n){const r=e.type;e.render||(e.render=r.render||Xe);{const a=Pn(e);tt();try{wc(e)}finally{nt(),a()}}}const tu={get(e,t){return be(e,"get",""),e[t]}};function nu(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,tu),slots:e.slots,emit:e.emit,expose:t}}function Ka(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(ts(Hf(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in dn)return dn[n](e)},has(t,n){return n in t||n in dn}})):e.proxy}function ru(e){return H(e)&&"__vccOpts"in e}const mt=(e,t)=>Gf(e,t,_n);function pn(e,t,n){try{nr(-1);const r=arguments.length;return r===2?oe(t)&&!B(t)?rr(t)?q(e,null,[t]):q(e,t):q(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&rr(n)&&(n=[n]),q(e,t,n))}finally{nr(1)}}const au="3.5.27";let ia;const Ti=typeof window<"u"&&window.trustedTypes;if(Ti)try{ia=Ti.createPolicy("vue",{createHTML:e=>e})}catch{}const Hs=ia?e=>ia.createHTML(e):e=>e,iu="http://www.w3.org/2000/svg",ou="http://www.w3.org/1998/Math/MathML",Qe=typeof document<"u"?document:null,Fi=Qe&&Qe.createElement("template"),su={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{const a=t==="svg"?Qe.createElementNS(iu,e):t==="mathml"?Qe.createElementNS(ou,e):n?Qe.createElement(e,{is:n}):Qe.createElement(e);return e==="select"&&r&&r.multiple!=null&&a.setAttribute("multiple",r.multiple),a},createText:e=>Qe.createTextNode(e),createComment:e=>Qe.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Qe.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,r,a,i){const o=n?n.previousSibling:t.lastChild;if(a&&(a===i||a.nextSibling))for(;t.insertBefore(a.cloneNode(!0),n),!(a===i||!(a=a.nextSibling)););else{Fi.innerHTML=Hs(r==="svg"?`<svg>${e}</svg>`:r==="mathml"?`<math>${e}</math>`:e);const s=Fi.content;if(r==="svg"||r==="mathml"){const l=s.firstChild;for(;l.firstChild;)s.appendChild(l.firstChild);s.removeChild(l)}t.insertBefore(s,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},lt="transition",nn="animation",Xt=Symbol("_vtc"),Us={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Vs=pe({},ps,Us),lu=e=>(e.displayName="Transition",e.props=Vs,e),fu=lu((e,{slots:t})=>pn(lc,Ks(e),t)),It=(e,t=[])=>{B(e)?e.forEach(n=>n(...t)):e&&e(...t)},Oi=e=>e?B(e)?e.some(t=>t.length>1):e.length>1:!1;function Ks(e){const t={};for(const O in e)O in Us||(t[O]=e[O]);if(e.css===!1)return t;const{name:n="v",type:r,duration:a,enterFromClass:i=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:s=`${n}-enter-to`,appearFromClass:l=i,appearActiveClass:c=o,appearToClass:f=s,leaveFromClass:d=`${n}-leave-from`,leaveActiveClass:p=`${n}-leave-active`,leaveToClass:g=`${n}-leave-to`}=e,P=cu(a),C=P&&P[0],j=P&&P[1],{onBeforeEnter:b,onEnter:A,onEnterCancelled:z,onLeave:E,onLeaveCancelled:N,onBeforeAppear:U=b,onAppear:J=A,onAppearCancelled:ee=z}=t,D=(O,fe,ve,qe)=>{O._enterCancelled=qe,ft(O,fe?f:s),ft(O,fe?c:o),ve&&ve()},V=(O,fe)=>{O._isLeaving=!1,ft(O,d),ft(O,g),ft(O,p),fe&&fe()},te=O=>(fe,ve)=>{const qe=O?J:A,he=()=>D(fe,O,ve);It(qe,[fe,he]),ji(()=>{ft(fe,O?l:i),Ue(fe,O?f:s),Oi(qe)||zi(fe,r,C,he)})};return pe(t,{onBeforeEnter(O){It(b,[O]),Ue(O,i),Ue(O,o)},onBeforeAppear(O){It(U,[O]),Ue(O,l),Ue(O,c)},onEnter:te(!1),onAppear:te(!0),onLeave(O,fe){O._isLeaving=!0;const ve=()=>V(O,fe);Ue(O,d),O._enterCancelled?(Ue(O,p),oa(O)):(oa(O),Ue(O,p)),ji(()=>{O._isLeaving&&(ft(O,d),Ue(O,g),Oi(E)||zi(O,r,j,ve))}),It(E,[O,ve])},onEnterCancelled(O){D(O,!1,void 0,!0),It(z,[O])},onAppearCancelled(O){D(O,!0,void 0,!0),It(ee,[O])},onLeaveCancelled(O){V(O),It(N,[O])}})}function cu(e){if(e==null)return null;if(oe(e))return[Nr(e.enter),Nr(e.leave)];{const t=Nr(e);return[t,t]}}function Nr(e){return hf(e)}function Ue(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Xt]||(e[Xt]=new Set)).add(t)}function ft(e,t){t.split(/\s+/).forEach(r=>r&&e.classList.remove(r));const n=e[Xt];n&&(n.delete(t),n.size||(e[Xt]=void 0))}function ji(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let uu=0;function zi(e,t,n,r){const a=e._endId=++uu,i=()=>{a===e._endId&&r()};if(n!=null)return setTimeout(i,n);const{type:o,timeout:s,propCount:l}=Ys(e,t);if(!o)return r();const c=o+"end";let f=0;const d=()=>{e.removeEventListener(c,p),i()},p=g=>{g.target===e&&++f>=l&&d()};setTimeout(()=>{f<l&&d()},s+1),e.addEventListener(c,p)}function Ys(e,t){const n=window.getComputedStyle(e),r=P=>(n[P]||"").split(", "),a=r(`${lt}Delay`),i=r(`${lt}Duration`),o=Mi(a,i),s=r(`${nn}Delay`),l=r(`${nn}Duration`),c=Mi(s,l);let f=null,d=0,p=0;t===lt?o>0&&(f=lt,d=o,p=i.length):t===nn?c>0&&(f=nn,d=c,p=l.length):(d=Math.max(o,c),f=d>0?o>c?lt:nn:null,p=f?f===lt?i.length:l.length:0);const g=f===lt&&/\b(?:transform|all)(?:,|$)/.test(r(`${lt}Property`).toString());return{type:f,timeout:d,propCount:p,hasTransform:g}}function Mi(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,r)=>$i(n)+$i(e[r])))}function $i(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function oa(e){return(e?e.ownerDocument:document).body.offsetHeight}function du(e,t,n){const r=e[Xt];r&&(t=(t?[t,...r]:[...r]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Li=Symbol("_vod"),mu=Symbol("_vsh"),pu=Symbol(""),hu=/(?:^|;)\s*display\s*:/;function gu(e,t,n){const r=e.style,a=de(n);let i=!1;if(n&&!a){if(t)if(de(t))for(const o of t.split(";")){const s=o.slice(0,o.indexOf(":")).trim();n[s]==null&&Yn(r,s,"")}else for(const o in t)n[o]==null&&Yn(r,o,"");for(const o in n)o==="display"&&(i=!0),Yn(r,o,n[o])}else if(a){if(t!==n){const o=r[pu];o&&(n+=";"+o),r.cssText=n,i=hu.test(n)}}else t&&e.removeAttribute("style");Li in e&&(e[Li]=i?r.display:"",e[mu]&&(r.display="none"))}const Ni=/\s*!important$/;function Yn(e,t,n){if(B(n))n.forEach(r=>Yn(e,t,r));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{const r=vu(e,t);Ni.test(n)?e.setProperty(St(r),n.replace(Ni,""),"important"):e[r]=n}}const Di=["Webkit","Moz","ms"],Dr={};function vu(e,t){const n=Dr[t];if(n)return n;let r=vt(t);if(r!=="filter"&&r in e)return Dr[t]=r;r=$o(r);for(let a=0;a<Di.length;a++){const i=Di[a]+r;if(i in e)return Dr[t]=i}return t}const Ri="http://www.w3.org/1999/xlink";function Bi(e,t,n,r,a,i=wf(t)){r&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Ri,t.slice(6,t.length)):e.setAttributeNS(Ri,t,n):n==null||i&&!No(n)?e.removeAttribute(t):e.setAttribute(t,i?"":_t(n)?String(n):n)}function Wi(e,t,n,r,a){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Hs(n):n);return}const i=e.tagName;if(t==="value"&&i!=="PROGRESS"&&!i.includes("-")){const s=i==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(s!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let o=!1;if(n===""||n==null){const s=typeof e[t];s==="boolean"?n=No(n):n==null&&s==="string"?(n="",o=!0):s==="number"&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(a||t)}function bu(e,t,n,r){e.addEventListener(t,n,r)}function yu(e,t,n,r){e.removeEventListener(t,n,r)}const Hi=Symbol("_vei");function xu(e,t,n,r,a=null){const i=e[Hi]||(e[Hi]={}),o=i[t];if(r&&o)o.value=r;else{const[s,l]=wu(t);if(r){const c=i[t]=Au(r,a);bu(e,s,c,l)}else o&&(yu(e,s,o,l),i[t]=void 0)}}const Ui=/(?:Once|Passive|Capture)$/;function wu(e){let t;if(Ui.test(e)){t={};let r;for(;r=e.match(Ui);)e=e.slice(0,e.length-r[0].length),t[r[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):St(e.slice(2)),t]}let Rr=0;const _u=Promise.resolve(),Su=()=>Rr||(_u.then(()=>Rr=0),Rr=Date.now());function Au(e,t){const n=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=n.attached)return;Le(Cu(r,n.value),t,5,[r])};return n.value=e,n.attached=Su(),n}function Cu(e,t){if(B(t)){const n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(r=>a=>!a._stopped&&r&&r(a))}else return t}const Vi=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Pu=(e,t,n,r,a,i)=>{const o=a==="svg";t==="class"?du(e,r,o):t==="style"?gu(e,n,r):cr(t)?Ca(t)||xu(e,t,n,r,i):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):ku(e,t,r,o))?(Wi(e,t,r),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Bi(e,t,r,o,i,t!=="value")):e._isVueCE&&(/[A-Z]/.test(t)||!de(r))?Wi(e,vt(t),r,i,t):(t==="true-value"?e._trueValue=r:t==="false-value"&&(e._falseValue=r),Bi(e,t,r,o))};function ku(e,t,n,r){if(r)return!!(t==="innerHTML"||t==="textContent"||t in e&&Vi(t)&&H(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const a=e.tagName;if(a==="IMG"||a==="VIDEO"||a==="CANVAS"||a==="SOURCE")return!1}return Vi(t)&&de(n)?!1:t in e}const Gs=new WeakMap,Xs=new WeakMap,ir=Symbol("_moveCb"),Ki=Symbol("_enterCb"),Iu=e=>(delete e.props.mode,e),Eu=Iu({name:"TransitionGroup",props:pe({},Vs,{tag:String,moveClass:String}),setup(e,{slots:t}){const n=Va(),r=ms();let a,i;return xs(()=>{if(!a.length)return;const o=e.moveClass||`${e.name||"v"}-move`;if(!zu(a[0].el,n.vnode.el,o)){a=[];return}a.forEach(Fu),a.forEach(Ou);const s=a.filter(ju);oa(n.vnode.el),s.forEach(l=>{const c=l.el,f=c.style;Ue(c,o),f.transform=f.webkitTransform=f.transitionDuration="";const d=c[ir]=p=>{p&&p.target!==c||(!p||p.propertyName.endsWith("transform"))&&(c.removeEventListener("transitionend",d),c[ir]=null,ft(c,o))};c.addEventListener("transitionend",d)}),a=[]}),()=>{const o=Y(e),s=Ks(o);let l=o.tag||me;if(a=[],i)for(let c=0;c<i.length;c++){const f=i[c];f.el&&f.el instanceof Element&&(a.push(f),zt(f,xn(f,s,r,n)),Gs.set(f,{left:f.el.offsetLeft,top:f.el.offsetTop}))}i=t.default?Da(t.default()):[];for(let c=0;c<i.length;c++){const f=i[c];f.key!=null&&zt(f,xn(f,s,r,n))}return q(l,null,i)}}}),Tu=Eu;function Fu(e){const t=e.el;t[ir]&&t[ir](),t[Ki]&&t[Ki]()}function Ou(e){Xs.set(e,{left:e.el.offsetLeft,top:e.el.offsetTop})}function ju(e){const t=Gs.get(e),n=Xs.get(e),r=t.left-n.left,a=t.top-n.top;if(r||a){const i=e.el.style;return i.transform=i.webkitTransform=`translate(${r}px,${a}px)`,i.transitionDuration="0s",e}}function zu(e,t,n){const r=e.cloneNode(),a=e[Xt];a&&a.forEach(s=>{s.split(/\s+/).forEach(l=>l&&r.classList.remove(l))}),n.split(/\s+/).forEach(s=>s&&r.classList.add(s)),r.style.display="none";const i=t.nodeType===1?t:t.parentNode;i.appendChild(r);const{hasTransform:o}=Ys(r);return i.removeChild(r),o}const Mu=["ctrl","shift","alt","meta"],$u={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Mu.some(n=>e[`${n}Key`]&&!t.includes(n))},Ya=(e,t)=>{const n=e._withMods||(e._withMods={}),r=t.join(".");return n[r]||(n[r]=((a,...i)=>{for(let o=0;o<t.length;o++){const s=$u[t[o]];if(s&&s(a,t))return}return e(a,...i)}))},Lu={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Nu=(e,t)=>{const n=e._withKeys||(e._withKeys={}),r=t.join(".");return n[r]||(n[r]=(a=>{if(!("key"in a))return;const i=St(a.key);if(t.some(o=>o===i||Lu[o]===i))return e(a)}))},Du=pe({patchProp:Pu},su);let Yi;function Ru(){return Yi||(Yi=Bc(Du))}const Bu=((...e)=>{const t=Ru().createApp(...e),{mount:n}=t;return t.mount=r=>{const a=Hu(r);if(!a)return;const i=t._component;!H(i)&&!i.render&&!i.template&&(i.template=a.innerHTML),a.nodeType===1&&(a.textContent="");const o=n(a,!1,Wu(a));return a instanceof Element&&(a.removeAttribute("v-cloak"),a.setAttribute("data-v-app","")),o},t});function Wu(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Hu(e){return de(e)?document.querySelector(e):e}const Uu="/favicon/navbar-logo-48.png",Vu={class:"fixed top-4 left-1/2 z-50 w-max max-w-[calc(100%-2rem)] -translate-x-1/2"},Ku={class:"flex items-center justify-between gap-2 overflow-hidden rounded-full border border-gray-100 bg-white px-3 py-2 shadow-lg shadow-gray-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-xl hover:shadow-gray-900/20 md:gap-2 md:px-2 lg:gap-4 lg:px-4"},Yu=["aria-hidden","inert"],Gu={key:0,class:"md:hidden fixed bottom-24 right-6 z-[60] flex w-56 flex-col items-center rounded-3xl border border-white/40 bg-white/40 px-4 py-3 shadow-lg shadow-gray-900/10 backdrop-blur-xl"},Xu=["aria-label","aria-expanded"],qu={class:"h-6 w-6",fill:"none",stroke:"currentColor","stroke-width":"2",viewBox:"0 0 24 24"},Ju=["d"],Qu={__name:"Navbar",setup(e){const t=Yt(!1),n=Yt(!1);let r=0;const a=()=>{const s=window.scrollY;s<=80?n.value=!1:s>r+4?(n.value=!0,t.value=!1):s<r-4&&(n.value=!1),r=s};br(()=>{r=window.scrollY,n.value=r>80,window.addEventListener("scroll",a,{passive:!0})}),yr(()=>{window.removeEventListener("scroll",a)});const i=s=>{document.getElementById(s)?.scrollIntoView({behavior:"smooth"})},o=s=>{i(s),t.value=!1};return(s,l)=>(Z(),se(me,null,[v("nav",Vu,[v("div",Ku,[v("a",{href:"#home",onClick:l[0]||(l[0]=Ya(c=>i("home"),["prevent"])),class:"flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap font-normal text-base transition-colors duration-200 hover:text-primary lg:text-lg"},[...l[12]||(l[12]=[v("img",{src:Uu,alt:"",width:"48",height:"48",class:"h-7 w-7"},null,-1),v("span",null,"Riyu R Pratama",-1)])]),v("div",{class:An(["hidden shrink-0 items-center gap-1 overflow-hidden transition-[max-width,opacity,transform] duration-300 md:flex",n.value?"max-w-0 scale-x-0 opacity-0":"max-w-[32rem] scale-x-100 opacity-100"]),"aria-hidden":n.value,inert:n.value},[v("button",{onClick:l[1]||(l[1]=c=>i("about")),class:"button-motion button-motion-subtle rounded-full px-2 py-2 text-xs hover:bg-gray-100 hover:text-primary lg:px-3 lg:text-sm"},"About"),v("button",{onClick:l[2]||(l[2]=c=>i("skills")),class:"button-motion button-motion-subtle rounded-full px-2 py-2 text-xs hover:bg-gray-100 hover:text-primary lg:px-3 lg:text-sm"},"Skills"),v("button",{onClick:l[3]||(l[3]=c=>i("projects")),class:"button-motion button-motion-subtle rounded-full px-2 py-2 text-xs hover:bg-gray-100 hover:text-primary lg:px-3 lg:text-sm"},"Projects"),v("button",{onClick:l[4]||(l[4]=c=>i("product")),class:"button-motion button-motion-subtle rounded-full px-2 py-2 text-xs hover:bg-gray-100 hover:text-primary lg:px-3 lg:text-sm"},"Product"),v("button",{onClick:l[5]||(l[5]=c=>i("contact")),class:"button-motion button-motion-subtle rounded-full px-2 py-2 text-xs hover:bg-gray-100 hover:text-primary lg:px-3 lg:text-sm"},"Contact")],10,Yu)])]),q(fu,{name:"slide-down"},{default:Na(()=>[t.value?(Z(),se("div",Gu,[v("button",{onClick:l[6]||(l[6]=c=>o("about")),class:"button-motion button-motion-subtle w-full rounded-full py-3 text-center hover:bg-white/40 hover:text-primary"}," About "),v("button",{onClick:l[7]||(l[7]=c=>o("skills")),class:"button-motion button-motion-subtle w-full rounded-full py-3 text-center hover:bg-white/40 hover:text-primary"}," Skills "),v("button",{onClick:l[8]||(l[8]=c=>o("projects")),class:"button-motion button-motion-subtle w-full rounded-full py-3 text-center hover:bg-white/40 hover:text-primary"}," Projects "),v("button",{onClick:l[9]||(l[9]=c=>o("product")),class:"button-motion button-motion-subtle w-full rounded-full py-3 text-center hover:bg-white/40 hover:text-primary"}," Product "),v("button",{onClick:l[10]||(l[10]=c=>o("contact")),class:"button-motion button-motion-subtle w-full rounded-full py-3 text-center hover:bg-white/40 hover:text-primary"}," Contact ")])):Ha("",!0)]),_:1}),v("button",{class:"button-motion button-motion-prominent md:hidden fixed bottom-6 right-6 z-[60] rounded-full border border-white/40 bg-white/50 p-4 shadow-lg shadow-gray-900/10 backdrop-blur-xl focus:outline-none","aria-label":t.value?"Close menu":"Open menu","aria-expanded":t.value,onClick:l[11]||(l[11]=c=>t.value=!t.value)},[(Z(),se("svg",qu,[v("path",{"stroke-linecap":"round","stroke-linejoin":"round",d:t.value?"M6 18L18 6M6 6l12 12":"M4 6h16M4 12h16M4 18h16"},null,8,Ju)]))],8,Xu)],64))}},Zu="/assets/foto-profile-B5d4CQw3.jpeg",ed="/assets/foto-profile-400-BexQrWoK.webp",td="/assets/foto-profile-504-C7ClCzB-.webp",nd="/assets/foto-profile-640-tucd4FDC.webp",rd="/assets/foto-profile-800-CGIRVpBl.webp",ad={id:"home",class:"pt-28 min-h-screen flex items-center bg-whiteSmoke md:pt-24 md:min-h-[55vh] xl:pt-28 xl:min-h-screen"},id={class:"max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center"},od={class:"order-2 md:order-1"},sd={class:"order-1 md:order-2 flex justify-center"},ld=["srcset"],fd=["src"],cd={__name:"Hero",setup(e){const t=n=>{document.getElementById(n)?.scrollIntoView({behavior:"smooth"})};return(n,r)=>(Z(),se("section",ad,[v("div",id,[v("div",od,[r[1]||(r[1]=v("h1",{class:"text-4xl md:text-5xl font-bold mb-4"},[Kn(" Hi, I'm "),v("span",{class:"text-primary font-bold"},"Riyu")],-1)),r[2]||(r[2]=v("p",{class:"text-xl leading-8 mb-6"},[Kn(" A Data Analyst who uses Excel, PowerShell, and Python to process and analyze data more quickly and accurately. I also work on front-end and back-end development. "),v("br",{class:"mt-3 pt-3"}),Kn("Want to know more about me? ")],-1)),v("button",{onClick:r[0]||(r[0]=a=>t("about")),class:"button-motion button-motion-prominent inline-block rounded-xl bg-primary px-6 py-3 text-white shadow hover:bg-primaryHover"}," Get to Know Me ")]),v("div",sd,[v("picture",null,[v("source",{type:"image/webp",srcset:`${pt(ed)} 400w, ${pt(td)} 504w, ${pt(nd)} 640w, ${pt(rd)} 800w`,sizes:"(min-width: 768px) 404px, 288px"},null,8,ld),v("img",{src:pt(Zu),alt:"Portrait of Riyu Rahmat Pratama",width:"853",height:"853",fetchpriority:"high",loading:"eager",class:"h-[18rem] w-[18rem] rounded-full object-cover md:h-[25.25rem] md:w-[25.25rem] md:rounded-lg"},null,8,fd)])])])]))}},ud="/assets/CV%20-%20Riyu%20Rahmat%20Pratama-BGBF_PF8.pdf",dd={id:"about",class:"bg-whiteSmoke py-16 md:mt-12 md:py-20"},md={class:"mx-auto max-w-6xl px-4 sm:px-6"},pd={class:"grid overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl lg:grid-cols-[minmax(15rem,0.8fr)_minmax(0,1.5fr)]"},hd={class:"relative isolate flex flex-col justify-between overflow-hidden bg-[#117a65] p-6 sm:p-8 md:flex-row md:items-center md:gap-6 lg:flex-col lg:items-start lg:gap-12"},gd={class:"relative z-10 mt-6 flex flex-wrap gap-3 md:mt-0 lg:mt-10"},vd={class:"flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-xl"},bd={class:"flex items-center justify-between border-b px-4 py-3"},yd=["src"],xd={__name:"About",setup(e){const t=Yt(!1),n=r=>{document.getElementById(r)?.scrollIntoView({behavior:"smooth"})};return(r,a)=>(Z(),se(me,null,[v("section",dd,[v("div",md,[v("div",pd,[v("div",hd,[a[5]||(a[5]=v("div",{"aria-hidden":"true",class:"absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-3xl"},null,-1)),a[6]||(a[6]=v("div",{class:"relative z-10"},[v("p",{class:"mb-4 inline-flex rounded-full border border-white/30 bg-[#0f6655] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white"}," Who I am "),v("h2",{class:"text-3xl font-bold tracking-tight text-white sm:text-4xl"},"About Me")],-1)),v("div",gd,[v("button",{onClick:a[0]||(a[0]=i=>t.value=!0),class:"button-motion button-motion-prominent inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 font-semibold text-[#117a65] shadow hover:bg-gray-100"}," See My CV "),v("button",{onClick:a[1]||(a[1]=i=>n("contact")),class:"button-motion button-motion-prominent inline-flex items-center justify-center rounded-xl border border-white/40 bg-[#0f6655] px-5 py-3 font-semibold text-white hover:bg-[#0b5547]"}," Contact Me ")])]),a[7]||(a[7]=Rs('<div class="space-y-5 px-6 py-8 text-base leading-relaxed text-gray-600 sm:px-8 md:px-10 md:py-10"><p> I am Riyu Rahmat Pratama, a Project Leader and Data Analyst in the <a href="https://primadoc.id/" target="_blank" rel="nofollow noopener noreferrer" class="font-semibold text-[#117a65] underline underline-offset-2">PrimaDoc</a> division at <em>PT Karya Prima Putera Perkasa</em>. I focus on cross-functional team coordination, on-site progress tracking, and structured data and document management so project deliverables remain accurate and on schedule. </p><p class="border-t border-gray-100 pt-5"> Day to day, I clean, reconcile, and analyze client datasets in Excel—relying on lookup functions and structured reporting—while automating file workflows with Python (<code class="rounded bg-[#e8f5f2] px-1 font-mono text-sm text-[#117a65]">pandas</code>, <code class="rounded bg-[#e8f5f2] px-1 font-mono text-sm text-[#117a65]">numpy</code>, <code class="rounded bg-[#e8f5f2] px-1 font-mono text-sm text-[#117a65]">openpyxl</code>) and PowerShell. Alongside digital records, I maintain organized <em>softcopy</em> and <em>hardcopy</em> archives that support fast retrieval and immediate gap detection. </p><p class="border-t border-gray-100 pt-5"> Starting my career in physical document digitization built a disciplined eye for data integrity, quality control, and operational clarity. Feel free to review my CV for a full breakdown of my experience, or reach out using the contact details provided below. </p></div>',1))])])]),t.value?(Z(),se("div",{key:0,class:"fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4",onClick:a[3]||(a[3]=Ya(i=>t.value=!1,["self"])),onKeydown:a[4]||(a[4]=Nu(i=>t.value=!1,["esc"])),role:"dialog","aria-modal":"true","aria-label":"CV Riyu Rahmat Pratama"},[v("div",vd,[v("div",bd,[a[8]||(a[8]=v("h4",{class:"font-semibold"},"My CV",-1)),v("button",{onClick:a[2]||(a[2]=i=>t.value=!1),"aria-label":"Close CV",class:"button-motion button-motion-subtle rounded px-3 py-1 text-gray-700 hover:bg-gray-100"}," Close ")]),v("iframe",{src:pt(ud),title:"CV Riyu Rahmat Pratama",class:"min-h-0 flex-1 w-full"},null,8,yd)])],32)):Ha("",!0)],64))}},wd="/assets/project-handle%201-Dkh-QVrv.jpeg",_d="/assets/project-handle%202-COEiqtM-.jpeg",Sd="/assets/project-handle%203-jJH7XtN4.jpeg",Ad="/assets/project-handle%204-CcAKu1mr.jpeg",Cd="/assets/project-handle%205-fGDwqgGh.jpeg",Pd="/assets/project-handle%206-Pu9w045B.jpeg",kd="/assets/project-handle%207-CNUJFOHj.jpeg",_r=(e,t)=>{const n=e.__vccOpts||e;for(const[r,a]of t)n[r]=a;return n},Id={id:"projects",class:"projects-section py-20 bg-whiteSmoke"},Ed={class:"projects-container max-w-6xl mx-auto px-6"},Td={class:"projects-grid"},Fd={class:"project-card-meta"},Od={class:"project-index"},jd={class:"project-category"},zd={class:"project-title"},Md={class:"project-description"},$d={class:"handled-section","aria-labelledby":"handled-projects-title"},Ld={class:"project-slider","aria-label":"Other project organizations",tabindex:"0"},Nd={class:"handled-project-card"},Dd=["src","alt"],Rd={__name:"Projects",setup(e){const t=[{id:1,category:"Document Control",title:"PT Shell Indonesia",desc:"Responsible for managing all site licensing documents, including both archived and newly created records, as well as handling incoming and outgoing letters. PT Shell Indonesia was acquired by Sefas and is now known as PT ISLA ENERGY INDONESIA."},{id:2,category:"Application Support",title:"PT North Sumatera Hydro Energy",desc:"Provide guidance to clients on how to use the company’s applications, perform application testing to ensure stable performance, and assist in identifying and resolving application bugs.Dashboard admin responsive."},{id:3,category:"Project Coordination",title:"RSUD Ciawi",desc:"Manage team workflows for media conversion projects, monitor field conditions, and track team performance to ensure all targets are met successfully."}],n=[{name:"Supreme Energy",image:wd},{name:"Sefas",image:_d},{name:"North Sumatera Hydro Energy",image:Sd},{name:"Law Office Batubara & Bels",image:Ad},{name:"Guerlain",image:Cd},{name:"Exort Digital",image:Pd},{name:"Kementerian Agama",image:kd}];return(r,a)=>(Z(),se("section",Id,[v("div",Ed,[a[1]||(a[1]=v("header",{class:"projects-heading"},[v("p",{class:"projects-eyebrow"},"Selected Work"),v("h3",{class:"projects-title"},"Projects"),v("p",{class:"projects-subtitle"},"Here are some of my best projects:")],-1)),v("div",Td,[(Z(),se(me,null,Gt(t,i=>v("article",{key:i.id,class:"project-card"},[v("div",Fd,[v("span",Od,"PROJECT "+ye(String(i.id).padStart(2,"0")),1),v("span",jd,ye(i.category),1)]),v("h4",zd,ye(i.title),1),v("p",Md,ye(i.desc),1)])),64))]),v("section",$d,[a[0]||(a[0]=v("header",{class:"handled-header"},[v("div",null,[v("p",{class:"projects-eyebrow"},"More Experience"),v("h4",{id:"handled-projects-title",class:"handled-title"},"Other Projects I’ve Worked On")])],-1)),v("ul",Ld,[(Z(),se(me,null,Gt(n,i=>v("li",{key:i.name,class:"handled-project-item"},[v("article",Nd,[v("img",{src:i.image,alt:`${i.name} logo`},null,8,Dd),v("p",null,ye(i.name),1)])])),64))])])])]))}},Bd=_r(Rd,[["__scopeId","data-v-fb8a22dc"]]),Wd={},Hd={id:"contact",class:"bg-whiteSmoke px-4 py-16 sm:px-6 md:py-20"};function Ud(e,t){return Z(),se("section",Hd,[...t[0]||(t[0]=[Rs('<div class="relative isolate mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#117a65] via-primary to-[#0f766e] px-6 py-12 text-center shadow-2xl sm:px-10 md:px-16 md:py-16"><div aria-hidden="true" class="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div><div aria-hidden="true" class="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#0d5f50]/40 blur-3xl"></div><div class="relative z-10 mx-auto max-w-2xl"><p class="mb-4 inline-flex items-center rounded-full border border-white/20 bg-[#0b5547] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white"> Let’s connect </p><h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"> Have a project in mind? </h2><p class="mx-auto mt-5 max-w-xl text-base leading-7 text-white sm:text-lg"> Looking for reliable data entry, data analysis, or web development? Let’s discuss how I can help. </p><div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4"><a href="mailto:riyurahmatpratama@gmail.com" class="button-motion button-motion-prominent inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#117a65] shadow-lg hover:bg-gray-100"><svg aria-hidden="true" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2"></rect><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 7 7.5 5.5L19.5 7"></path></svg> Email me </a><a href="https://www.linkedin.com/in/riyu-r-pratama/" target="_blank" rel="noopener noreferrer" class="button-motion button-motion-prominent inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-transparent px-6 py-3 font-semibold text-white hover:bg-[#0b5547]"><svg aria-hidden="true" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6m-.5-5.5L11 13m7 0v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"></path></svg> Connect on LinkedIn </a></div></div></div>',1)])])}const Vd=_r(Wd,[["render",Ud]]),Kd={},Yd={class:"py-6 text-center text-sm text-gray-600"};function Gd(e,t){return Z(),se("footer",Yd," © 2026 Riyu R. Pratama. All rights reserved. ")}const Xd=_r(Kd,[["render",Gd]]),qd={class:"grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"},Jd=["onClick","aria-label"],Qd={class:"relative flex h-44 items-center justify-center overflow-hidden rounded-xl bg-[#f4f7f6] sm:h-48"},Zd=["src","alt"],em={class:"absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-gray-500"},tm={class:"px-1 pb-1 pt-4"},nm={class:"text-[10px] font-bold tracking-[0.14em] text-primary"},rm={class:"mt-1 text-base font-semibold leading-6 text-gray-900 transition-colors group-hover:text-primary"},am={class:"mt-2 line-clamp-2 text-sm leading-5 text-gray-600"},im={__name:"ProductScreenshots",props:{screenshots:{type:Array,required:!0}},emits:["open-screenshot"],setup(e,{emit:t}){const n=t;return(r,a)=>(Z(),se("div",qd,[(Z(!0),se(me,null,Gt(e.screenshots,(i,o)=>(Z(),se("button",{key:i.title,onClick:s=>n("open-screenshot",i),"aria-label":`View project: ${i.title}`,class:"button-motion button-motion-subtle group cursor-pointer rounded-2xl border border-gray-200/80 bg-white p-3 text-left shadow-sm sm:p-4"},[v("div",Qd,[v("img",{src:i.src,alt:i.title,width:"360",height:"640",loading:"lazy",decoding:"async",class:"h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"},null,8,Zd),v("span",em,ye(String(o+1).padStart(2,"0")),1),a[0]||(a[0]=v("span",{"aria-hidden":"true",class:"absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow-sm transition-colors group-hover:bg-primary group-hover:text-white"},[v("svg",{class:"h-4 w-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},[v("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"1.8",d:"M15 3h6v6m-.75-5.25L12 12m6-2v7.25A1.75 1.75 0 0 1 16.25 19h-9.5A1.75 1.75 0 0 1 5 17.25v-9.5A1.75 1.75 0 0 1 6.75 6H14"})])],-1))]),v("div",tm,[v("p",nm,ye(i.category),1),v("h3",rm,ye(i.title),1),v("p",am,ye(i.desc),1)])],8,Jd))),128))]))}},om="/assets/project-1-card-DpG5QEZc.webp",sm="/assets/project-1-full-DPC-x_CW.webp",lm="/assets/project-2-card-CaoQVMPA.webp",fm="/assets/project-2-full-CDEpQ9fJ.webp",cm="/assets/project-3-card-CPR5X3an.webp",um="/assets/project-3-full-Ce4WyYju.webp",dm={id:"dummy-projects",class:"bg-white px-4 py-16 sm:px-6 md:py-20"},mm={class:"mx-auto max-w-6xl"},pm={class:"relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"},hm={class:"min-h-0 flex-1 overflow-y-auto bg-gray-50 p-3 sm:p-6"},gm=["src","alt"],vm={class:"border-t border-gray-100 px-5 py-4 text-left sm:px-6"},bm={class:"mb-1 text-lg font-bold text-gray-900 sm:text-xl"},ym={class:"text-sm leading-6 text-gray-600 sm:text-base"},xm={__name:"DummyProjects",setup(e){const t=Yt(null),n=[{category:"DATA CLEANUP",title:"Data Migration & Validation",desc:"Migrated unstructured data from MS Word into Excel, cleaned formatting errors, and eliminated duplicate entries to ensure 100% data integrity.",src:om,fullSrc:sm},{category:"DATA STRUCTURING",title:"Data Parsing & Advanced Structuring",desc:"Successfully separated complex, comma-delimited raw data from a single column into multiple dedicated columns, significantly improving data readability.",src:lm,fullSrc:fm},{category:"DATA ANALYSIS",title:"Data Summarization via Pivot Tables",desc:"Transformed extensive, unorganized raw datasets into concise, interactive Pivot Tables to enable efficient analysis and data-driven insights.",src:cm,fullSrc:um}],r=i=>{t.value=i},a=()=>{t.value=null};return(i,o)=>(Z(),se("section",dm,[v("div",mm,[o[0]||(o[0]=v("header",{class:"mx-auto mb-10 max-w-2xl text-center md:mb-12"},[v("p",{class:"mb-3 inline-flex rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary"}," Selected work "),v("h2",{class:"text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"}," Excel Project Samples "),v("p",{class:"mt-4 text-base leading-7 text-gray-600 sm:text-lg"}," A few examples of data cleanup, structuring, and analysis—open any sample for a closer look. ")],-1)),q(im,{screenshots:n,onOpenScreenshot:r})]),(Z(),Ns(oc,{to:"body"},[t.value?(Z(),se("div",{key:0,onClick:Ya(a,["self"]),class:"fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"},[v("div",pm,[v("button",{onClick:a,class:"button-motion button-motion-subtle absolute top-4 right-4 z-10 rounded-full bg-white p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"},[...o[1]||(o[1]=[v("svg",{class:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},[v("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M6 18L18 6M6 6l12 12"})],-1)])]),v("div",hm,[v("img",{src:t.value.fullSrc,alt:t.value.title,width:"720",height:"1280",loading:"eager",decoding:"async",class:"mx-auto h-auto max-w-full rounded-lg"},null,8,gm)]),v("div",vm,[v("h3",bm,ye(t.value.title),1),v("p",ym,ye(t.value.desc),1)])])])):Ha("",!0)]))]))}};function sa(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function wm(e){if(Array.isArray(e))return e}function _m(e){if(Array.isArray(e))return sa(e)}function Sm(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function Am(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,qs(r.key),r)}}function Cm(e,t,n){return t&&Am(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function Gn(e,t){var n=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=Ga(e))||t){n&&(e=n);var r=0,a=function(){};return{s:a,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(l){throw l},f:a}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){n=n.call(e)},n:function(){var l=n.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||n.return==null||n.return()}finally{if(s)throw i}}}}function L(e,t,n){return(t=qs(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Pm(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function km(e,t){var n=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(n!=null){var r,a,i,o,s=[],l=!0,c=!1;try{if(i=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;l=!1}else for(;!(l=(r=i.call(n)).done)&&(s.push(r.value),s.length!==t);l=!0);}catch(f){c=!0,a=f}finally{try{if(!l&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(c)throw a}}return s}}function Im(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Em(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Gi(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function S(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Gi(Object(n),!0).forEach(function(r){L(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Gi(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function Sr(e,t){return wm(e)||km(e,t)||Ga(e,t)||Im()}function Ne(e){return _m(e)||Pm(e)||Ga(e)||Em()}function Tm(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function qs(e){var t=Tm(e,"string");return typeof t=="symbol"?t:t+""}function or(e){"@babel/helpers - typeof";return or=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},or(e)}function Ga(e,t){if(e){if(typeof e=="string")return sa(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?sa(e,t):void 0}}var Xi=function(){},Xa={},Js={},Qs=null,Zs={mark:Xi,measure:Xi};try{typeof window<"u"&&(Xa=window),typeof document<"u"&&(Js=document),typeof MutationObserver<"u"&&(Qs=MutationObserver),typeof performance<"u"&&(Zs=performance)}catch{}var Fm=Xa.navigator||{},qi=Fm.userAgent,Ji=qi===void 0?"":qi,yt=Xa,le=Js,Qi=Qs,Ln=Zs;yt.document;var st=!!le.documentElement&&!!le.head&&typeof le.addEventListener=="function"&&typeof le.createElement=="function",el=~Ji.indexOf("MSIE")||~Ji.indexOf("Trident/"),Nn,Om=/fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/,jm=/Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i,tl={classic:{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fab:"brands","fa-brands":"brands"},duotone:{fa:"solid",fad:"solid","fa-solid":"solid","fa-duotone":"solid",fadr:"regular","fa-regular":"regular",fadl:"light","fa-light":"light",fadt:"thin","fa-thin":"thin"},sharp:{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light",fast:"thin","fa-thin":"thin"},"sharp-duotone":{fa:"solid",fasds:"solid","fa-solid":"solid",fasdr:"regular","fa-regular":"regular",fasdl:"light","fa-light":"light",fasdt:"thin","fa-thin":"thin"},slab:{"fa-regular":"regular",faslr:"regular"},"slab-press":{"fa-regular":"regular",faslpr:"regular"},"slab-duo":{"fa-regular":"regular",fasldr:"regular"},"slab-press-duo":{"fa-regular":"regular",faslpdr:"regular"},thumbprint:{"fa-light":"light",fatl:"light"},vellum:{"fa-solid":"solid",favs:"solid"},pixel:{"fa-regular":"regular",fapr:"regular"},mosaic:{"fa-solid":"solid",fams:"solid"},whiteboard:{"fa-semibold":"semibold",fawsb:"semibold"},notdog:{"fa-solid":"solid",fans:"solid"},"notdog-duo":{"fa-solid":"solid",fands:"solid"},etch:{"fa-solid":"solid",faes:"solid"},graphite:{"fa-thin":"thin",fagt:"thin"},jelly:{"fa-regular":"regular",fajr:"regular"},"jelly-fill":{"fa-regular":"regular",fajfr:"regular"},"jelly-duo":{"fa-regular":"regular",fajdr:"regular"},chisel:{"fa-regular":"regular",facr:"regular"},utility:{"fa-semibold":"semibold",fausb:"semibold"},"utility-duo":{"fa-semibold":"semibold",faudsb:"semibold"},"utility-fill":{"fa-semibold":"semibold",faufsb:"semibold"}},zm={GROUP:"duotone-group",PRIMARY:"primary",SECONDARY:"secondary"},nl=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone","fa-thumbprint","fa-whiteboard","fa-notdog","fa-notdog-duo","fa-chisel","fa-etch","fa-graphite","fa-jelly","fa-jelly-fill","fa-jelly-duo","fa-slab","fa-slab-press","fa-slab-press-duo","fa-slab-duo","fa-mosaic","fa-pixel","fa-vellum","fa-utility","fa-utility-duo","fa-utility-fill"],ge="classic",kn="duotone",rl="sharp",al="sharp-duotone",il="chisel",ol="etch",sl="graphite",ll="jelly",fl="jelly-duo",cl="jelly-fill",ul="mosaic",dl="notdog",ml="notdog-duo",pl="pixel",hl="slab",gl="slab-duo",vl="slab-press",bl="slab-press-duo",yl="thumbprint",xl="utility",wl="utility-duo",_l="utility-fill",Sl="vellum",Al="whiteboard",Mm="Classic",$m="Duotone",Lm="Sharp",Nm="Sharp Duotone",Dm="Chisel",Rm="Etch",Bm="Graphite",Wm="Jelly",Hm="Jelly Duo",Um="Jelly Fill",Vm="Mosaic",Km="Notdog",Ym="Notdog Duo",Gm="Pixel",Xm="Slab",qm="Slab Duo",Jm="Slab Press",Qm="Slab Press Duo",Zm="Thumbprint",e0="Utility",t0="Utility Duo",n0="Utility Fill",r0="Vellum",a0="Whiteboard",Cl=[ge,kn,rl,al,il,ol,sl,ll,fl,cl,ul,dl,ml,pl,hl,gl,vl,bl,yl,xl,wl,_l,Sl,Al];Nn={},L(L(L(L(L(L(L(L(L(L(Nn,ge,Mm),kn,$m),rl,Lm),al,Nm),il,Dm),ol,Rm),sl,Bm),ll,Wm),fl,Hm),cl,Um),L(L(L(L(L(L(L(L(L(L(Nn,ul,Vm),dl,Km),ml,Ym),pl,Gm),hl,Xm),gl,qm),vl,Jm),bl,Qm),yl,Zm),xl,e0),L(L(L(L(Nn,wl,t0),_l,n0),Sl,r0),Al,a0);var i0={classic:{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},duotone:{900:"fad",400:"fadr",300:"fadl",100:"fadt"},sharp:{900:"fass",400:"fasr",300:"fasl",100:"fast"},"sharp-duotone":{900:"fasds",400:"fasdr",300:"fasdl",100:"fasdt"},slab:{400:"faslr"},"slab-press":{400:"faslpr"},"slab-duo":{400:"fasldr"},"slab-press-duo":{400:"faslpdr"},vellum:{900:"favs"},mosaic:{900:"fams"},pixel:{400:"fapr"},whiteboard:{600:"fawsb"},thumbprint:{300:"fatl"},notdog:{900:"fans"},"notdog-duo":{900:"fands"},etch:{900:"faes"},graphite:{100:"fagt"},chisel:{400:"facr"},jelly:{400:"fajr"},"jelly-fill":{400:"fajfr"},"jelly-duo":{400:"fajdr"},utility:{600:"fausb"},"utility-duo":{600:"faudsb"},"utility-fill":{600:"faufsb"}},o0={"Font Awesome 7 Free":{900:"fas",400:"far"},"Font Awesome 7 Pro":{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},"Font Awesome 7 Brands":{400:"fab",normal:"fab"},"Font Awesome 7 Duotone":{900:"fad",400:"fadr",normal:"fadr",300:"fadl",100:"fadt"},"Font Awesome 7 Sharp":{900:"fass",400:"fasr",normal:"fasr",300:"fasl",100:"fast"},"Font Awesome 7 Sharp Duotone":{900:"fasds",400:"fasdr",normal:"fasdr",300:"fasdl",100:"fasdt"},"Font Awesome 7 Jelly":{400:"fajr",normal:"fajr"},"Font Awesome 7 Jelly Fill":{400:"fajfr",normal:"fajfr"},"Font Awesome 7 Jelly Duo":{400:"fajdr",normal:"fajdr"},"Font Awesome 7 Slab":{400:"faslr",normal:"faslr"},"Font Awesome 7 Slab Press":{400:"faslpr",normal:"faslpr"},"Font Awesome 7 Slab Duo":{400:"fasldr",normal:"fasldr"},"Font Awesome 7 Slab Press Duo":{400:"faslpdr",normal:"faslpdr"},"Font Awesome 7 Pixel":{400:"fapr",normal:"fapr"},"Font Awesome 7 Mosaic":{900:"fams",normal:"fams"},"Font Awesome 7 Vellum":{900:"favs",normal:"favs"},"Font Awesome 7 Thumbprint":{300:"fatl",normal:"fatl"},"Font Awesome 7 Notdog":{900:"fans",normal:"fans"},"Font Awesome 7 Notdog Duo":{900:"fands",normal:"fands"},"Font Awesome 7 Etch":{900:"faes",normal:"faes"},"Font Awesome 7 Graphite":{100:"fagt",normal:"fagt"},"Font Awesome 7 Chisel":{400:"facr",normal:"facr"},"Font Awesome 7 Whiteboard":{600:"fawsb",normal:"fawsb"},"Font Awesome 7 Utility":{600:"fausb",normal:"fausb"},"Font Awesome 7 Utility Duo":{600:"faudsb",normal:"faudsb"},"Font Awesome 7 Utility Fill":{600:"faufsb",normal:"faufsb"}},s0=new Map([["classic",{defaultShortPrefixId:"fas",defaultStyleId:"solid",styleIds:["solid","regular","light","thin","brands"],futureStyleIds:[],defaultFontWeight:900}],["duotone",{defaultShortPrefixId:"fad",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp",{defaultShortPrefixId:"fass",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp-duotone",{defaultShortPrefixId:"fasds",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["chisel",{defaultShortPrefixId:"facr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["etch",{defaultShortPrefixId:"faes",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["graphite",{defaultShortPrefixId:"fagt",defaultStyleId:"thin",styleIds:["thin"],futureStyleIds:[],defaultFontWeight:100}],["jelly",{defaultShortPrefixId:"fajr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["jelly-duo",{defaultShortPrefixId:"fajdr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["jelly-fill",{defaultShortPrefixId:"fajfr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["mosaic",{defaultShortPrefixId:"fams",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["notdog",{defaultShortPrefixId:"fans",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["notdog-duo",{defaultShortPrefixId:"fands",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["pixel",{defaultShortPrefixId:"fapr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab",{defaultShortPrefixId:"faslr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab-duo",{defaultShortPrefixId:"fasldr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab-press",{defaultShortPrefixId:"faslpr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab-press-duo",{defaultShortPrefixId:"faslpdr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["thumbprint",{defaultShortPrefixId:"fatl",defaultStyleId:"light",styleIds:["light"],futureStyleIds:[],defaultFontWeight:300}],["utility",{defaultShortPrefixId:"fausb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}],["utility-duo",{defaultShortPrefixId:"faudsb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}],["utility-fill",{defaultShortPrefixId:"faufsb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}],["vellum",{defaultShortPrefixId:"favs",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["whiteboard",{defaultShortPrefixId:"fawsb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}]]),l0={chisel:{regular:"facr"},classic:{brands:"fab",light:"fal",regular:"far",solid:"fas",thin:"fat"},duotone:{light:"fadl",regular:"fadr",solid:"fad",thin:"fadt"},etch:{solid:"faes"},graphite:{thin:"fagt"},jelly:{regular:"fajr"},"jelly-duo":{regular:"fajdr"},"jelly-fill":{regular:"fajfr"},mosaic:{solid:"fams"},notdog:{solid:"fans"},"notdog-duo":{solid:"fands"},pixel:{regular:"fapr"},sharp:{light:"fasl",regular:"fasr",solid:"fass",thin:"fast"},"sharp-duotone":{light:"fasdl",regular:"fasdr",solid:"fasds",thin:"fasdt"},slab:{regular:"faslr"},"slab-duo":{regular:"fasldr"},"slab-press":{regular:"faslpr"},"slab-press-duo":{regular:"faslpdr"},thumbprint:{light:"fatl"},utility:{semibold:"fausb"},"utility-duo":{semibold:"faudsb"},"utility-fill":{semibold:"faufsb"},vellum:{solid:"favs"},whiteboard:{semibold:"fawsb"}},Pl=["fak","fa-kit","fakd","fa-kit-duotone"],Zi={kit:{fak:"kit","fa-kit":"kit"},"kit-duotone":{fakd:"kit-duotone","fa-kit-duotone":"kit-duotone"}},f0=["kit"],c0="kit",u0="kit-duotone",d0="Kit",m0="Kit Duotone";L(L({},c0,d0),u0,m0);var p0={kit:{"fa-kit":"fak"}},h0={"Font Awesome Kit":{400:"fak",normal:"fak"},"Font Awesome Kit Duotone":{400:"fakd",normal:"fakd"}},g0={kit:{fak:"fa-kit"}},eo={kit:{kit:"fak"},"kit-duotone":{"kit-duotone":"fakd"}},Dn,Rn={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},v0=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone","fa-thumbprint","fa-whiteboard","fa-notdog","fa-notdog-duo","fa-chisel","fa-etch","fa-graphite","fa-jelly","fa-jelly-fill","fa-jelly-duo","fa-slab","fa-slab-press","fa-slab-press-duo","fa-slab-duo","fa-mosaic","fa-pixel","fa-vellum","fa-utility","fa-utility-duo","fa-utility-fill"],b0="classic",y0="duotone",x0="sharp",w0="sharp-duotone",_0="chisel",S0="etch",A0="graphite",C0="jelly",P0="jelly-duo",k0="jelly-fill",I0="mosaic",E0="notdog",T0="notdog-duo",F0="pixel",O0="slab",j0="slab-duo",z0="slab-press",M0="slab-press-duo",$0="thumbprint",L0="utility",N0="utility-duo",D0="utility-fill",R0="vellum",B0="whiteboard",W0="Classic",H0="Duotone",U0="Sharp",V0="Sharp Duotone",K0="Chisel",Y0="Etch",G0="Graphite",X0="Jelly",q0="Jelly Duo",J0="Jelly Fill",Q0="Mosaic",Z0="Notdog",ep="Notdog Duo",tp="Pixel",np="Slab",rp="Slab Duo",ap="Slab Press",ip="Slab Press Duo",op="Thumbprint",sp="Utility",lp="Utility Duo",fp="Utility Fill",cp="Vellum",up="Whiteboard";Dn={},L(L(L(L(L(L(L(L(L(L(Dn,b0,W0),y0,H0),x0,U0),w0,V0),_0,K0),S0,Y0),A0,G0),C0,X0),P0,q0),k0,J0),L(L(L(L(L(L(L(L(L(L(Dn,I0,Q0),E0,Z0),T0,ep),F0,tp),O0,np),j0,rp),z0,ap),M0,ip),$0,op),L0,sp),L(L(L(L(Dn,N0,lp),D0,fp),R0,cp),B0,up);var dp="kit",mp="kit-duotone",pp="Kit",hp="Kit Duotone";L(L({},dp,pp),mp,hp);var gp={classic:{"fa-brands":"fab","fa-duotone":"fad","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"},duotone:{"fa-regular":"fadr","fa-light":"fadl","fa-thin":"fadt"},sharp:{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl","fa-thin":"fast"},"sharp-duotone":{"fa-solid":"fasds","fa-regular":"fasdr","fa-light":"fasdl","fa-thin":"fasdt"},slab:{"fa-regular":"faslr"},"slab-press":{"fa-regular":"faslpr"},"slab-duo":{"fa-regular":"fasldr"},"slab-press-duo":{"fa-regular":"faslpdr"},pixel:{"fa-regular":"fapr"},mosaic:{"fa-solid":"fams"},vellum:{"fa-solid":"favs"},whiteboard:{"fa-semibold":"fawsb"},thumbprint:{"fa-light":"fatl"},notdog:{"fa-solid":"fans"},"notdog-duo":{"fa-solid":"fands"},etch:{"fa-solid":"faes"},graphite:{"fa-thin":"fagt"},jelly:{"fa-regular":"fajr"},"jelly-fill":{"fa-regular":"fajfr"},"jelly-duo":{"fa-regular":"fajdr"},chisel:{"fa-regular":"facr"},utility:{"fa-semibold":"fausb"},"utility-duo":{"fa-semibold":"faudsb"},"utility-fill":{"fa-semibold":"faufsb"}},vp={classic:["fas","far","fal","fat","fad"],duotone:["fadr","fadl","fadt"],sharp:["fass","fasr","fasl","fast"],"sharp-duotone":["fasds","fasdr","fasdl","fasdt"],slab:["faslr"],"slab-press":["faslpr"],"slab-duo":["fasldr"],"slab-press-duo":["faslpdr"],pixel:["fapr"],mosaic:["fams"],vellum:["favs"],whiteboard:["fawsb"],thumbprint:["fatl"],notdog:["fans"],"notdog-duo":["fands"],etch:["faes"],graphite:["fagt"],jelly:["fajr"],"jelly-fill":["fajfr"],"jelly-duo":["fajdr"],chisel:["facr"],utility:["fausb"],"utility-duo":["faudsb"],"utility-fill":["faufsb"]},la={classic:{fab:"fa-brands",fad:"fa-duotone",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"},duotone:{fadr:"fa-regular",fadl:"fa-light",fadt:"fa-thin"},sharp:{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light",fast:"fa-thin"},"sharp-duotone":{fasds:"fa-solid",fasdr:"fa-regular",fasdl:"fa-light",fasdt:"fa-thin"},slab:{faslr:"fa-regular"},"slab-press":{faslpr:"fa-regular"},"slab-duo":{fasldr:"fa-regular"},"slab-press-duo":{faslpdr:"fa-regular"},pixel:{fapr:"fa-regular"},mosaic:{fams:"fa-solid"},vellum:{favs:"fa-solid"},whiteboard:{fawsb:"fa-semibold"},thumbprint:{fatl:"fa-light"},notdog:{fans:"fa-solid"},"notdog-duo":{fands:"fa-solid"},etch:{faes:"fa-solid"},graphite:{fagt:"fa-thin"},jelly:{fajr:"fa-regular"},"jelly-fill":{fajfr:"fa-regular"},"jelly-duo":{fajdr:"fa-regular"},chisel:{facr:"fa-regular"},utility:{fausb:"fa-semibold"},"utility-duo":{faudsb:"fa-semibold"},"utility-fill":{faufsb:"fa-semibold"}},bp=["fa-solid","fa-regular","fa-light","fa-thin","fa-duotone","fa-brands","fa-semibold"],kl=["fa","fas","far","fal","fat","fad","fadr","fadl","fadt","fab","fass","fasr","fasl","fast","fasds","fasdr","fasdl","fasdt","faslr","faslpr","fasldr","faslpdr","fapr","fams","favs","fawsb","fatl","fans","fands","faes","fagt","fajr","fajfr","fajdr","facr","fausb","faudsb","faufsb"].concat(v0,bp),yp=["solid","regular","light","thin","duotone","brands","semibold"],Il=[1,2,3,4,5,6,7,8,9,10],xp=Il.concat([11,12,13,14,15,16,17,18,19,20]),wp=["aw","fw","pull-left","pull-right"],_p=[].concat(Ne(Object.keys(vp)),yp,wp,["2xs","xs","sm","lg","xl","2xl","beat","beat-fade","border","bounce","buzz","canvas-square","canvas-roomy","fade","flip-360","flip-both","flip-horizontal","flip-vertical","flip","float","inverse","jello","layers","layers-bottom-left","layers-bottom-right","layers-counter","layers-text","layers-top-left","layers-top-right","li","pull-end","pull-start","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","spin-snap","spin-snap-4","spin-snap-8","stack-1x","stack-2x","stack","swing","ul","wag","width-auto","width-fixed",Rn.GROUP,Rn.SWAP_OPACITY,Rn.PRIMARY,Rn.SECONDARY]).concat(Il.map(function(e){return"".concat(e,"x")})).concat(xp.map(function(e){return"w-".concat(e)})),Sp={"Font Awesome 5 Free":{900:"fas",400:"far"},"Font Awesome 5 Pro":{900:"fas",400:"far",normal:"far",300:"fal"},"Font Awesome 5 Brands":{400:"fab",normal:"fab"},"Font Awesome 5 Duotone":{900:"fad"}},at="___FONT_AWESOME___",fa=16,El="fa",Tl="svg-inline--fa",Mt="data-fa-i2svg",ca="data-fa-pseudo-element",Ap="data-fa-pseudo-element-pending",qa="data-prefix",Ja="data-icon",to="fontawesome-i2svg",Cp="async",Pp=["HTML","HEAD","STYLE","SCRIPT"],Fl=["::before","::after",":before",":after"],Ol=(function(){try{return!0}catch{return!1}})();function In(e){return new Proxy(e,{get:function(n,r){return r in n?n[r]:n[ge]}})}var jl=S({},tl);jl[ge]=S(S(S(S({},{"fa-duotone":"duotone"}),tl[ge]),Zi.kit),Zi["kit-duotone"]);var kp=In(jl),ua=S({},l0);ua[ge]=S(S(S(S({},{duotone:"fad"}),ua[ge]),eo.kit),eo["kit-duotone"]);var no=In(ua),da=S({},la);da[ge]=S(S({},da[ge]),g0.kit);var Qa=In(da),ma=S({},gp);ma[ge]=S(S({},ma[ge]),p0.kit);In(ma);var Ip=Om,zl="fa-layers-text",Ep=jm,Tp=S({},i0);In(Tp);var Fp=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],Br=zm,Op=[].concat(Ne(f0),Ne(_p)),hn=yt.FontAwesomeConfig||{};function jp(e){var t=le.querySelector("script["+e+"]");if(t)return t.getAttribute(e)}function zp(e){return e===""?!0:e==="false"?!1:e==="true"?!0:e}if(le&&typeof le.querySelector=="function"){var Mp=[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-search-pseudo-elements","searchPseudoElements"],["data-search-pseudo-elements-warnings","searchPseudoElementsWarnings"],["data-search-pseudo-elements-full-scan","searchPseudoElementsFullScan"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]];Mp.forEach(function(e){var t=Sr(e,2),n=t[0],r=t[1],a=zp(jp(n));a!=null&&(hn[r]=a)})}var Ml={styleDefault:"solid",familyDefault:ge,cssPrefix:El,replacementClass:Tl,autoReplaceSvg:!0,autoAddCss:!0,searchPseudoElements:!1,searchPseudoElementsWarnings:!0,searchPseudoElementsFullScan:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};hn.familyPrefix&&(hn.cssPrefix=hn.familyPrefix);var qt=S(S({},Ml),hn);qt.autoReplaceSvg||(qt.observeMutations=!1);var M={};Object.keys(Ml).forEach(function(e){Object.defineProperty(M,e,{enumerable:!0,set:function(n){qt[e]=n,gn.forEach(function(r){return r(M)})},get:function(){return qt[e]}})});Object.defineProperty(M,"familyPrefix",{enumerable:!0,set:function(t){qt.cssPrefix=t,gn.forEach(function(n){return n(M)})},get:function(){return qt.cssPrefix}});yt.FontAwesomeConfig=M;var gn=[];function $p(e){return gn.push(e),function(){gn.splice(gn.indexOf(e),1)}}var Nt=fa,Ge={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function Lp(e){if(!(!e||!st)){var t=le.createElement("style");t.setAttribute("type","text/css"),t.innerHTML=e;for(var n=le.head.childNodes,r=null,a=n.length-1;a>-1;a--){var i=n[a],o=(i.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(o)>-1&&(r=i)}return le.head.insertBefore(t,r),e}}var Np="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function ro(){for(var e=12,t="";e-- >0;)t+=Np[Math.random()*62|0];return t}function Jt(e){for(var t=[],n=(e||[]).length>>>0;n--;)t[n]=e[n];return t}function Za(e){return e.classList?Jt(e.classList):(e.getAttribute("class")||"").split(" ").filter(function(t){return t})}function $l(e){return"".concat(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Dp(e){return Object.keys(e||{}).reduce(function(t,n){return t+"".concat(n,'="').concat($l(e[n]),'" ')},"").trim()}function Ar(e){return Object.keys(e||{}).reduce(function(t,n){return t+"".concat(n,": ").concat(e[n].trim(),";")},"")}function ei(e){return e.size!==Ge.size||e.x!==Ge.x||e.y!==Ge.y||e.rotate!==Ge.rotate||e.flipX||e.flipY}function Rp(e){var t=e.transform,n=e.containerWidth,r=e.iconWidth,a={transform:"translate(".concat(n/2," 256)")},i="translate(".concat(t.x*32,", ").concat(t.y*32,") "),o="scale(".concat(t.size/16*(t.flipX?-1:1),", ").concat(t.size/16*(t.flipY?-1:1),") "),s="rotate(".concat(t.rotate," 0 0)"),l={transform:"".concat(i," ").concat(o," ").concat(s)},c={transform:"translate(".concat(r/2*-1," -256)")};return{outer:a,inner:l,path:c}}function Bp(e){var t=e.transform,n=e.width,r=n===void 0?fa:n,a=e.height,i=a===void 0?fa:a,o="";return el?o+="translate(".concat(t.x/Nt-r/2,"em, ").concat(t.y/Nt-i/2,"em) "):o+="translate(calc(-50% + ".concat(t.x/Nt,"em), calc(-50% + ").concat(t.y/Nt,"em)) "),o+="scale(".concat(t.size/Nt*(t.flipX?-1:1),", ").concat(t.size/Nt*(t.flipY?-1:1),") "),o+="rotate(".concat(t.rotate,"deg) "),o}var Wp=`:root, :host {
  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';
  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';
  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';
  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';
  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';
  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';
  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';
  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';
  --fa-font-slab-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Duo';
  --fa-font-slab-press-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Press Duo';
  --fa-font-pixel-regular: normal 400 1em/1 'Font Awesome 7 Pixel';
  --fa-font-mosaic-solid: normal 900 1em/1 'Font Awesome 7 Mosaic';
  --fa-font-vellum-solid: normal 900 1em/1 'Font Awesome 7 Vellum';
  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';
  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';
  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';
  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';
  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';
  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';
  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';
  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';
  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';
  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';
  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';
  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';
  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';
}

.svg-inline--fa {
  box-sizing: content-box;
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285714em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left,
.svg-inline--fa .fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-pull-right,
.svg-inline--fa .fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.fa-layers .svg-inline--fa {
  inset: 0;
  margin: auto;
  position: absolute;
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xs {
  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-sm {
  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-lg {
  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xl {
  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-2xl {
  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-width-auto {
  --fa-width: auto;
}

.fa-fw,
.fa-width-fixed {
  --fa-width: 1.25em;
}

.fa-canvas-square {
  padding-block: 0.125em;
  margin-block-end: -0.125em;
}

.fa-canvas-roomy {
  padding-block: 0.25em;
  padding-inline: 0.125em;
  margin-block-end: -0.25em;
  box-sizing: content-box;
}

.fa-ul {
  list-style-type: none;
  margin-inline-start: var(--fa-li-margin, 2.5em);
  padding-inline-start: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

/* Heads Up: Bordered Icons will not be supported in the future!
  - This feature will be deprecated in the next major release of Font Awesome (v8)!
  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.
*/
/* Notes:
* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)
* --@{v.$css-prefix}-border-padding =
  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)
  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)
*/
.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.0625em);
  box-sizing: var(--fa-border-box-sizing, content-box);
  padding: var(--fa-border-padding, 0.1875em 0.25em);
}

.fa-pull-left,
.fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right,
.fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.5s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip-360 {
  animation-name: fa-flip-360;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.75s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

.fa-spin-snap {
  animation-name: fa-spin-snap;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-4 {
  animation-name: fa-spin-snap-4;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2.4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-8 {
  animation-name: fa-spin-snap-8;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-buzz {
  animation-name: fa-buzz;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.6s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-wag {
  animation-name: fa-wag;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: bottom center;
}

.fa-float {
  animation-name: fa-float;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
  will-change: transform;
}

.fa-swing {
  animation-name: fa-swing;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: top center;
}

.fa-jello {
  animation-name: fa-jello;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
  .fa-bounce,
  .fa-fade,
  .fa-beat-fade,
  .fa-flip,
  .fa-flip-360,
  .fa-pulse,
  .fa-shake,
  .fa-spin,
  .fa-spin-pulse,
  .fa-buzz,
  .fa-float,
  .fa-jello,
  .fa-spin-snap,
  .fa-spin-snap-4,
  .fa-spin-snap-8,
  .fa-swing,
  .fa-wag {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes fa-beat {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  45% {
    transform: scale(calc(1.22 * var(--fa-beat-scale, 1.22)));
  }
  65% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  90% {
    transform: scale(1);
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
    animation-timing-function: var(--fa-animation-timing);
  }
  14% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.06), var(--fa-bounce-start-scale-y, 0.94)) translateY(var(--fa-bounce-anticipation, 3px));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  32% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.94), var(--fa-bounce-jump-scale-y, 1.12)) translateY(calc(-1 * var(--fa-bounce-height, 0.5em)));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  52% {
    transform: scale(1, 1) translateY(calc(-1 * var(--fa-bounce-height, 0.5em) * 1.1));
    animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
  }
  70% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.06), var(--fa-bounce-land-scale-y, 0.92)) translateY(0);
    animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
  }
  85% {
    transform: scale(0.98, 1.04) translateY(calc(-2px * var(--fa-bounce-rebound, 1)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  0% {
    opacity: 1;
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  40% {
    opacity: var(--fa-fade-opacity, 0.4);
    transform: scale(0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes fa-beat-fade {
  0% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  25% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  45% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  65% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
}
@keyframes fa-flip {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  35% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: linear;
  }
  65% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.5));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  92% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-flip-360 {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  50% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  80% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(35deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  20% {
    transform: rotate(-22deg) translateX(-1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  35% {
    transform: rotate(15deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  50% {
    transform: rotate(-9deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  65% {
    transform: rotate(5deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  78% {
    transform: rotate(-3deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  90% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  12% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  16.67% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  28.67% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  33.33% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  45.33% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  62% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  66.67% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  78.67% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  83.33% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  95.33% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-4 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  15% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  40% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  65% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  90% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-8 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  9% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  12.5% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  21.5% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  34% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  37.5% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  46.5% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  59% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  62.5% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  71.5% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  84% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  87.5% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  96.5% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-buzz {
  0% {
    transform: translateX(0) rotate(0deg);
    animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
  }
  5% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.5deg);
  }
  10% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.5deg);
  }
  15% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.3deg);
  }
  20% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.3deg);
  }
  25% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.7)) rotate(0.2deg);
  }
  30% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
  }
  35% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.4)) rotate(0.1deg);
  }
  40% {
    transform: translateX(0) rotate(0deg);
  }
  100% {
    transform: translateX(0) rotate(0deg);
  }
}
@keyframes fa-wag {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  12% {
    transform: rotate(var(--fa-wag-angle, 12deg));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  24% {
    transform: rotate(2deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  36% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.85));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  48% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  58% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.6));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-float {
  0% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  15% {
    transform: translateY(calc(-0.4 * var(--fa-float-height, 6px))) translateX(var(--fa-float-drift, 1px)) rotate(var(--fa-float-tilt, 1deg)) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  35% {
    transform: translateY(calc(-1 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-stretch-x, 0.98), var(--fa-float-stretch-y, 1.03));
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
  }
  50% {
    transform: translateY(calc(-0.92 * var(--fa-float-height, 6px))) translateX(calc(-0.5 * var(--fa-float-drift, 1px))) rotate(calc(-0.5 * var(--fa-float-tilt, 1deg))) scale(0.995, 1.01);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  70% {
    transform: translateY(calc(-0.3 * var(--fa-float-height, 6px))) translateX(calc(-1 * var(--fa-float-drift, 1px))) rotate(calc(-1 * var(--fa-float-tilt, 1deg))) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  90% {
    transform: translateY(calc(0.05 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
  }
}
@keyframes fa-swing {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(var(--fa-swing-angle, 22deg));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  18% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.85));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  28% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.65));
    animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
  }
  38% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.45));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  56% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.1));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  64% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-jello {
  0% {
    transform: scale(1, 1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  12% {
    transform: scale(var(--fa-jello-scale-x, 1.15), calc(2 - var(--fa-jello-scale-x, 1.15)));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  24% {
    transform: scale(calc(2 - var(--fa-jello-scale-y, 1.12)), var(--fa-jello-scale-y, 1.12));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  36% {
    transform: scale(calc(1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5), calc(2 - (1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5)));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: scale(calc(2 - (1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3)), calc(1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  58% {
    transform: scale(1.02, 0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: scale(1, 1);
  }
  100% {
    transform: scale(1, 1);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.svg-inline--fa.fa-inverse {
  fill: var(--fa-inverse, #fff);
}

.fa-stack {
  display: inline-block;
  height: 2em;
  line-height: 2em;
  position: relative;
  vertical-align: middle;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.svg-inline--fa.fa-stack-1x {
  --fa-width: 1.25em;
  height: 1em;
  width: var(--fa-width);
}
.svg-inline--fa.fa-stack-2x {
  --fa-width: 2.5em;
  height: 2em;
  width: var(--fa-width);
}

.fa-stack-1x,
.fa-stack-2x {
  inset: 0;
  margin: auto;
  position: absolute;
  z-index: var(--fa-stack-z-index, auto);
}`;function Ll(){var e=El,t=Tl,n=M.cssPrefix,r=M.replacementClass,a=Wp;if(n!==e||r!==t){var i=new RegExp("\\.".concat(e,"\\-"),"g"),o=new RegExp("\\--".concat(e,"\\-"),"g"),s=new RegExp("\\.".concat(t),"g");a=a.replace(i,".".concat(n,"-")).replace(o,"--".concat(n,"-")).replace(s,".".concat(r))}return a}var ao=!1;function Wr(){M.autoAddCss&&!ao&&(Lp(Ll()),ao=!0)}var Hp={mixout:function(){return{dom:{css:Ll,insertCss:Wr}}},hooks:function(){return{beforeDOMElementCreation:function(){Wr()},beforeI2svg:function(){Wr()}}}},it=yt||{};it[at]||(it[at]={});it[at].styles||(it[at].styles={});it[at].hooks||(it[at].hooks={});it[at].shims||(it[at].shims=[]);var ze=it[at],Nl=[],Dl=function(){le.removeEventListener("DOMContentLoaded",Dl),sr=1,Nl.map(function(t){return t()})},sr=!1;st&&(sr=(le.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(le.readyState),sr||le.addEventListener("DOMContentLoaded",Dl));function Up(e){st&&(sr?setTimeout(e,0):Nl.push(e))}function En(e){var t=e.tag,n=e.attributes,r=n===void 0?{}:n,a=e.children,i=a===void 0?[]:a;return typeof e=="string"?$l(e):"<".concat(t," ").concat(Dp(r),">").concat(i.map(En).join(""),"</").concat(t,">")}function io(e,t,n){if(e&&e[t]&&e[t][n])return{prefix:t,iconName:n,icon:e[t][n]}}var Hr=function(t,n,r,a){var i=Object.keys(t),o=i.length,s=n,l,c,f;for(r===void 0?(l=1,f=t[i[0]]):(l=0,f=r);l<o;l++)c=i[l],f=s(f,t[c],c,t);return f};function Rl(e){return Ne(e).length!==1?null:e.codePointAt(0).toString(16)}function oo(e){return Object.keys(e).reduce(function(t,n){var r=e[n],a=!!r.icon;return a?t[r.iconName]=r.icon:t[n]=r,t},{})}function pa(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=n.skipHooks,a=r===void 0?!1:r,i=oo(t);typeof ze.hooks.addPack=="function"&&!a?ze.hooks.addPack(e,oo(t)):ze.styles[e]=S(S({},ze.styles[e]||{}),i),e==="fas"&&pa("fa",t)}var Sn=ze.styles,Vp=ze.shims,Bl=Object.keys(Qa),Kp=Bl.reduce(function(e,t){return e[t]=Object.keys(Qa[t]),e},{}),ti=null,Wl={},Hl={},Ul={},Vl={},Kl={};function Yp(e){return~Op.indexOf(e)}function Gp(e,t){var n=t.split("-"),r=n[0],a=n.slice(1).join("-");return r===e&&a!==""&&!Yp(a)?a:null}var Yl=function(){var t=function(i){return Hr(Sn,function(o,s,l){return o[l]=Hr(s,i,{}),o},{})};Wl=t(function(a,i,o){if(i[3]&&(a[i[3]]=o),i[2]){var s=i[2].filter(function(l){return typeof l=="number"});s.forEach(function(l){a[l.toString(16)]=o})}return a}),Hl=t(function(a,i,o){if(a[o]=o,i[2]){var s=i[2].filter(function(l){return typeof l=="string"});s.forEach(function(l){a[l]=o})}return a}),Kl=t(function(a,i,o){var s=i[2];return a[o]=o,s.forEach(function(l){a[l]=o}),a});var n="far"in Sn||M.autoFetchSvg,r=Hr(Vp,function(a,i){var o=i[0],s=i[1],l=i[2];return s==="far"&&!n&&(s="fas"),typeof o=="string"&&(a.names[o]={prefix:s,iconName:l}),typeof o=="number"&&(a.unicodes[o.toString(16)]={prefix:s,iconName:l}),a},{names:{},unicodes:{}});Ul=r.names,Vl=r.unicodes,ti=Cr(M.styleDefault,{family:M.familyDefault})};$p(function(e){ti=Cr(e.styleDefault,{family:M.familyDefault})});Yl();function ni(e,t){return(Wl[e]||{})[t]}function Xp(e,t){return(Hl[e]||{})[t]}function Ft(e,t){return(Kl[e]||{})[t]}function Gl(e){return Ul[e]||{prefix:null,iconName:null}}function qp(e){var t=Vl[e],n=ni("fas",e);return t||(n?{prefix:"fas",iconName:n}:null)||{prefix:null,iconName:null}}function xt(){return ti}var Xl=function(){return{prefix:null,iconName:null,rest:[]}};function Jp(e){var t=ge,n=Bl.reduce(function(r,a){return r[a]="".concat(M.cssPrefix,"-").concat(a),r},{});return Cl.forEach(function(r){(e.includes(n[r])||e.some(function(a){return Kp[r].includes(a)}))&&(t=r)}),t}function Cr(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.family,r=n===void 0?ge:n,a=kp[r][e];if(r===kn&&!e)return"fad";var i=no[r][e]||no[r][a],o=e in ze.styles?e:null,s=i||o||null;return s}function Qp(e){var t=[],n=null;return e.forEach(function(r){var a=Gp(M.cssPrefix,r);a?n=a:r&&t.push(r)}),{iconName:n,rest:t}}function so(e){return e.sort().filter(function(t,n,r){return r.indexOf(t)===n})}var lo=kl.concat(Pl);function Pr(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.skipLookups,r=n===void 0?!1:n,a=null,i=so(e.filter(function(g){return lo.includes(g)})),o=so(e.filter(function(g){return!lo.includes(g)})),s=i.filter(function(g){return a=g,!nl.includes(g)}),l=Sr(s,1),c=l[0],f=c===void 0?null:c,d=Jp(i),p=S(S({},Qp(o)),{},{prefix:Cr(f,{family:d})});return S(S(S({},p),nh({values:e,family:d,styles:Sn,config:M,canonical:p,givenPrefix:a})),Zp(r,a,p))}function Zp(e,t,n){var r=n.prefix,a=n.iconName;if(e||!r||!a)return{prefix:r,iconName:a};var i=t==="fa"?Gl(a):{},o=Ft(r,a);return a=i.iconName||o||a,r=i.prefix||r,r==="far"&&!Sn.far&&Sn.fas&&!M.autoFetchSvg&&(r="fas"),{prefix:r,iconName:a}}var eh=Cl.filter(function(e){return e!==ge||e!==kn}),th=Object.keys(la).filter(function(e){return e!==ge}).map(function(e){return Object.keys(la[e])}).flat();function nh(e){var t=e.values,n=e.family,r=e.canonical,a=e.givenPrefix,i=a===void 0?"":a,o=e.styles,s=o===void 0?{}:o,l=e.config,c=l===void 0?{}:l,f=n===kn,d=t.includes("fa-duotone")||t.includes("fad"),p=c.familyDefault==="duotone",g=r.prefix==="fad"||r.prefix==="fa-duotone";if(!f&&(d||p||g)&&(r.prefix="fad"),(t.includes("fa-brands")||t.includes("fab"))&&(r.prefix="fab"),!r.prefix&&eh.includes(n)){var P=Object.keys(s).find(function(j){return th.includes(j)});if(P||c.autoFetchSvg){var C=s0.get(n).defaultShortPrefixId;r.prefix=C,r.iconName=Ft(r.prefix,r.iconName)||r.iconName}}return(r.prefix==="fa"||i==="fa")&&(r.prefix=xt()||"fas"),r}var rh=(function(){function e(){Sm(this,e),this.definitions={}}return Cm(e,[{key:"add",value:function(){for(var n=this,r=arguments.length,a=new Array(r),i=0;i<r;i++)a[i]=arguments[i];var o=a.reduce(this._pullDefinitions,{});Object.keys(o).forEach(function(s){n.definitions[s]=S(S({},n.definitions[s]||{}),o[s]),pa(s,o[s]);var l=Qa[ge][s];l&&pa(l,o[s]),Yl()})}},{key:"reset",value:function(){this.definitions={}}},{key:"_pullDefinitions",value:function(n,r){var a=r.prefix&&r.iconName&&r.icon?{0:r}:r;return Object.keys(a).map(function(i){var o=a[i],s=o.prefix,l=o.iconName,c=o.icon,f=c[2];n[s]||(n[s]={}),f.length>0&&f.forEach(function(d){typeof d=="string"&&(n[s][d]=c)}),n[s][l]=c}),n}}])})(),fo=[],Rt={},Vt={},ah=Object.keys(Vt);function ih(e,t){var n=t.mixoutsTo;return fo=e,Rt={},Object.keys(Vt).forEach(function(r){ah.indexOf(r)===-1&&delete Vt[r]}),fo.forEach(function(r){var a=r.mixout?r.mixout():{};if(Object.keys(a).forEach(function(o){typeof a[o]=="function"&&(n[o]=a[o]),or(a[o])==="object"&&Object.keys(a[o]).forEach(function(s){n[o]||(n[o]={}),n[o][s]=a[o][s]})}),r.hooks){var i=r.hooks();Object.keys(i).forEach(function(o){Rt[o]||(Rt[o]=[]),Rt[o].push(i[o])})}r.provides&&r.provides(Vt)}),n}function ha(e,t){for(var n=arguments.length,r=new Array(n>2?n-2:0),a=2;a<n;a++)r[a-2]=arguments[a];var i=Rt[e]||[];return i.forEach(function(o){t=o.apply(null,[t].concat(r))}),t}function $t(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];var a=Rt[e]||[];a.forEach(function(i){i.apply(null,n)})}function wt(){var e=arguments[0],t=Array.prototype.slice.call(arguments,1);return Vt[e]?Vt[e].apply(null,t):void 0}function ga(e){e.prefix==="fa"&&(e.prefix="fas");var t=e.iconName,n=e.prefix||xt();if(t)return t=Ft(n,t)||t,io(ql.definitions,n,t)||io(ze.styles,n,t)}var ql=new rh,oh=function(){M.autoReplaceSvg=!1,M.observeMutations=!1,$t("noAuto")},sh={i2svg:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return st?($t("beforeI2svg",t),wt("pseudoElements2svg",t),wt("i2svg",t)):Promise.reject(new Error("Operation requires a DOM of some kind."))},watch:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=t.autoReplaceSvgRoot;M.autoReplaceSvg===!1&&(M.autoReplaceSvg=!0),M.observeMutations=!0,Up(function(){fh({autoReplaceSvgRoot:n}),$t("watch",t)})}},lh={icon:function(t){if(t===null)return null;if(or(t)==="object"&&t.prefix&&t.iconName)return{prefix:t.prefix,iconName:Ft(t.prefix,t.iconName)||t.iconName};if(Array.isArray(t)&&t.length===2){var n=t[1].indexOf("fa-")===0?t[1].slice(3):t[1],r=Cr(t[0]);return{prefix:r,iconName:Ft(r,n)||n}}if(typeof t=="string"&&(t.indexOf("".concat(M.cssPrefix,"-"))>-1||t.match(Ip))){var a=Pr(t.split(" "),{skipLookups:!0});return{prefix:a.prefix||xt(),iconName:Ft(a.prefix,a.iconName)||a.iconName}}if(typeof t=="string"){var i=xt();return{prefix:i,iconName:Ft(i,t)||t}}}},Fe={noAuto:oh,config:M,dom:sh,parse:lh,library:ql,findIconDefinition:ga,toHtml:En},fh=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=t.autoReplaceSvgRoot,r=n===void 0?le:n;(Object.keys(ze.styles).length>0||M.autoFetchSvg)&&st&&M.autoReplaceSvg&&Fe.dom.i2svg({node:r})};function kr(e,t){return Object.defineProperty(e,"abstract",{get:t}),Object.defineProperty(e,"html",{get:function(){return e.abstract.map(function(r){return En(r)})}}),Object.defineProperty(e,"node",{get:function(){if(st){var r=le.createElement("div");return r.innerHTML=e.html,r.children}}}),e}function ch(e){var t=e.children,n=e.main,r=e.mask,a=e.attributes,i=e.styles,o=e.transform;if(ei(o)&&n.found&&!r.found){var s=n.width,l=n.height,c={x:s/l/2,y:.5};a.style=Ar(S(S({},i),{},{"transform-origin":"".concat(c.x+o.x/16,"em ").concat(c.y+o.y/16,"em")}))}return[{tag:"svg",attributes:a,children:t}]}function uh(e){var t=e.prefix,n=e.iconName,r=e.children,a=e.attributes,i=e.symbol,o=i===!0?"".concat(t,"-").concat(M.cssPrefix,"-").concat(n):i;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:S(S({},a),{},{id:o}),children:r}]}]}function dh(e){var t=["aria-label","aria-labelledby","title","role"];return t.some(function(n){return n in e})}function ri(e){var t=e.icons,n=t.main,r=t.mask,a=e.prefix,i=e.iconName,o=e.transform,s=e.symbol,l=e.maskId,c=e.extra,f=e.watchable,d=f===void 0?!1:f,p=r.found?r:n,g=p.width,P=p.height,C=[M.replacementClass,i?"".concat(M.cssPrefix,"-").concat(i):""].filter(function(N){return c.classes.indexOf(N)===-1}).filter(function(N){return N!==""||!!N}).concat(c.classes).join(" "),j={children:[],attributes:S(S({},c.attributes),{},{"data-prefix":a,"data-icon":i,class:C,role:c.attributes.role||"img",viewBox:"0 0 ".concat(g," ").concat(P)})};!dh(c.attributes)&&!c.attributes["aria-hidden"]&&(j.attributes["aria-hidden"]="true"),d&&(j.attributes[Mt]="");var b=S(S({},j),{},{prefix:a,iconName:i,main:n,mask:r,maskId:l,transform:o,symbol:s,styles:S({},c.styles)}),A=r.found&&n.found?wt("generateAbstractMask",b)||{children:[],attributes:{}}:wt("generateAbstractIcon",b)||{children:[],attributes:{}},z=A.children,E=A.attributes;return b.children=z,b.attributes=E,s?uh(b):ch(b)}function co(e){var t=e.content,n=e.width,r=e.height,a=e.transform,i=e.extra,o=e.watchable,s=o===void 0?!1:o,l=S(S({},i.attributes),{},{class:i.classes.join(" ")});s&&(l[Mt]="");var c=S({},i.styles);ei(a)&&(c.transform=Bp({transform:a,width:n,height:r}),c["-webkit-transform"]=c.transform);var f=Ar(c);f.length>0&&(l.style=f);var d=[];return d.push({tag:"span",attributes:l,children:[t]}),d}function mh(e){var t=e.content,n=e.extra,r=S(S({},n.attributes),{},{class:n.classes.join(" ")}),a=Ar(n.styles);a.length>0&&(r.style=a);var i=[];return i.push({tag:"span",attributes:r,children:[t]}),i}var Ur=ze.styles;function va(e){var t=e[0],n=e[1],r=e.slice(4),a=Sr(r,1),i=a[0],o=null;return Array.isArray(i)?o={tag:"g",attributes:{class:"".concat(M.cssPrefix,"-").concat(Br.GROUP)},children:[{tag:"path",attributes:{class:"".concat(M.cssPrefix,"-").concat(Br.SECONDARY),fill:"currentColor",d:i[0]}},{tag:"path",attributes:{class:"".concat(M.cssPrefix,"-").concat(Br.PRIMARY),fill:"currentColor",d:i[1]}}]}:o={tag:"path",attributes:{fill:"currentColor",d:i}},{found:!0,width:t,height:n,icon:o}}var ph={found:!1,width:512,height:512};function hh(e,t){!Ol&&!M.showMissingIcons&&e&&console.error('Icon with name "'.concat(e,'" and prefix "').concat(t,'" is missing.'))}function ba(e,t){var n=t;return t==="fa"&&M.styleDefault!==null&&(t=xt()),new Promise(function(r,a){if(n==="fa"){var i=Gl(e)||{};e=i.iconName||e,t=i.prefix||t}if(e&&t&&Ur[t]&&Ur[t][e]){var o=Ur[t][e];return r(va(o))}hh(e,t),r(S(S({},ph),{},{icon:M.showMissingIcons&&e?wt("missingIconAbstract")||{}:{}}))})}var uo=function(){},ya=M.measurePerformance&&Ln&&Ln.mark&&Ln.measure?Ln:{mark:uo,measure:uo},an='FA "7.3.1"',gh=function(t){return ya.mark("".concat(an," ").concat(t," begins")),function(){return Jl(t)}},Jl=function(t){ya.mark("".concat(an," ").concat(t," ends")),ya.measure("".concat(an," ").concat(t),"".concat(an," ").concat(t," begins"),"".concat(an," ").concat(t," ends"))},ai={begin:gh,end:Jl},Xn=function(){};function mo(e){var t=e.getAttribute?e.getAttribute(Mt):null;return typeof t=="string"}function vh(e){var t=e.getAttribute?e.getAttribute(qa):null,n=e.getAttribute?e.getAttribute(Ja):null;return t&&n}function bh(e){return e&&e.classList&&e.classList.contains&&e.classList.contains(M.replacementClass)}function yh(){if(M.autoReplaceSvg===!0)return qn.replace;var e=qn[M.autoReplaceSvg];return e||qn.replace}function xh(e){return le.createElementNS("http://www.w3.org/2000/svg",e)}function wh(e){return le.createElement(e)}function Ql(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.ceFn,r=n===void 0?e.tag==="svg"?xh:wh:n;if(typeof e=="string")return le.createTextNode(e);var a=r(e.tag);Object.keys(e.attributes||[]).forEach(function(o){a.setAttribute(o,e.attributes[o])});var i=e.children||[];return i.forEach(function(o){a.appendChild(Ql(o,{ceFn:r}))}),a}function _h(e){var t=" ".concat(e.outerHTML," ");return t="".concat(t,"Font Awesome fontawesome.com "),t}var qn={replace:function(t){var n=t[0];if(n.parentNode)if(t[1].forEach(function(a){n.parentNode.insertBefore(Ql(a),n)}),n.getAttribute(Mt)===null&&M.keepOriginalSource){var r=le.createComment(_h(n));n.parentNode.replaceChild(r,n)}else n.remove()},nest:function(t){var n=t[0],r=t[1];if(~Za(n).indexOf(M.replacementClass))return qn.replace(t);var a=new RegExp("".concat(M.cssPrefix,"-.*"));if(delete r[0].attributes.id,r[0].attributes.class){var i=r[0].attributes.class.split(" ").reduce(function(s,l){return l===M.replacementClass||l.match(a)?s.toSvg.push(l):s.toNode.push(l),s},{toNode:[],toSvg:[]});r[0].attributes.class=i.toSvg.join(" "),i.toNode.length===0?n.removeAttribute("class"):n.setAttribute("class",i.toNode.join(" "))}var o=r.map(function(s){return En(s)}).join(`
`);n.setAttribute(Mt,""),n.innerHTML=o}};function po(e){e()}function Zl(e,t){var n=typeof t=="function"?t:Xn;if(e.length===0)n();else{var r=po;M.mutateApproach===Cp&&(r=yt.requestAnimationFrame||po),r(function(){var a=yh(),i=ai.begin("mutate");e.map(a),i(),n()})}}var ii=!1;function ef(){ii=!0}function xa(){ii=!1}var lr=null;function ho(e){if(Qi&&M.observeMutations){var t=e.treeCallback,n=t===void 0?Xn:t,r=e.nodeCallback,a=r===void 0?Xn:r,i=e.pseudoElementsCallback,o=i===void 0?Xn:i,s=e.observeMutationsRoot,l=s===void 0?le:s;lr=new Qi(function(c){if(!ii){var f=xt();Jt(c).forEach(function(d){if(d.type==="childList"&&d.addedNodes.length>0&&!mo(d.addedNodes[0])&&(M.searchPseudoElements&&o(d.target),n(d.target)),d.type==="attributes"&&d.target.parentNode&&M.searchPseudoElements&&o([d.target],!0),d.type==="attributes"&&mo(d.target)&&~Fp.indexOf(d.attributeName))if(d.attributeName==="class"&&vh(d.target)){var p=Pr(Za(d.target)),g=p.prefix,P=p.iconName;d.target.setAttribute(qa,g||f),P&&d.target.setAttribute(Ja,P)}else bh(d.target)&&a(d.target)})}}),st&&lr.observe(l,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function Sh(){lr&&lr.disconnect()}function Ah(e){var t=e.getAttribute("style"),n=[];return t&&(n=t.split(";").reduce(function(r,a){var i=a.split(":"),o=i[0],s=i.slice(1);return o&&s.length>0&&(r[o]=s.join(":").trim()),r},{})),n}function Ch(e){var t=e.getAttribute("data-prefix"),n=e.getAttribute("data-icon"),r=e.innerText!==void 0?e.innerText.trim():"",a=Pr(Za(e));return a.prefix||(a.prefix=xt()),t&&n&&(a.prefix=t,a.iconName=n),a.iconName&&a.prefix||(a.prefix&&r.length>0&&(a.iconName=Xp(a.prefix,e.innerText)||ni(a.prefix,Rl(e.innerText))),!a.iconName&&M.autoFetchSvg&&e.firstChild&&e.firstChild.nodeType===Node.TEXT_NODE&&(a.iconName=e.firstChild.data)),a}function Ph(e){var t=Jt(e.attributes).reduce(function(n,r){return n.name!=="class"&&n.name!=="style"&&(n[r.name]=r.value),n},{});return t}function kh(){return{iconName:null,prefix:null,transform:Ge,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function go(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},n=Ch(e),r=n.iconName,a=n.prefix,i=n.rest,o=Ph(e),s=ha("parseNodeAttributes",{},e),l=t.styleParser?Ah(e):[];return S({iconName:r,prefix:a,transform:Ge,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:i,styles:l,attributes:o}},s)}var Ih=ze.styles;function tf(e){var t=M.autoReplaceSvg==="nest"?go(e,{styleParser:!1}):go(e);return~t.extra.classes.indexOf(zl)?wt("generateLayersText",e,t):wt("generateSvgReplacementMutation",e,t)}function Eh(){return[].concat(Ne(Pl),Ne(kl))}function vo(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!st)return Promise.resolve();var n=le.documentElement.classList,r=function(d){return n.add("".concat(to,"-").concat(d))},a=function(d){return n.remove("".concat(to,"-").concat(d))},i=M.autoFetchSvg?Eh():nl.concat(Object.keys(Ih));i.includes("fa")||i.push("fa");var o=[".".concat(zl,":not([").concat(Mt,"])")].concat(i.map(function(f){return".".concat(f,":not([").concat(Mt,"])")})).join(", ");if(o.length===0)return Promise.resolve();var s=[];try{s=Jt(e.querySelectorAll(o))}catch{}if(s.length>0)r("pending"),a("complete");else return Promise.resolve();var l=ai.begin("onTree"),c=s.reduce(function(f,d){try{var p=tf(d);p&&f.push(p)}catch(g){Ol||g.name==="MissingIcon"&&console.error(g)}return f},[]);return new Promise(function(f,d){Promise.all(c).then(function(p){Zl(p,function(){r("active"),r("complete"),a("pending"),typeof t=="function"&&t(),l(),f()})}).catch(function(p){l(),d(p)})})}function Th(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;tf(e).then(function(n){n&&Zl([n],t)})}function Fh(e){return function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=(t||{}).icon?t:ga(t||{}),a=n.mask;return a&&(a=(a||{}).icon?a:ga(a||{})),e(r,S(S({},n),{},{mask:a}))}}var Oh=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=n.transform,a=r===void 0?Ge:r,i=n.symbol,o=i===void 0?!1:i,s=n.mask,l=s===void 0?null:s,c=n.maskId,f=c===void 0?null:c,d=n.classes,p=d===void 0?[]:d,g=n.attributes,P=g===void 0?{}:g,C=n.styles,j=C===void 0?{}:C;if(t){var b=t.prefix,A=t.iconName,z=t.icon;return kr(S({type:"icon"},t),function(){return $t("beforeDOMElementCreation",{iconDefinition:t,params:n}),ri({icons:{main:va(z),mask:l?va(l.icon):{found:!1,width:null,height:null,icon:{}}},prefix:b,iconName:A,transform:S(S({},Ge),a),symbol:o,maskId:f,extra:{attributes:P,styles:j,classes:p}})})}},jh={mixout:function(){return{icon:Fh(Oh)}},hooks:function(){return{mutationObserverCallbacks:function(n){return n.treeCallback=vo,n.nodeCallback=Th,n}}},provides:function(t){t.i2svg=function(n){var r=n.node,a=r===void 0?le:r,i=n.callback,o=i===void 0?function(){}:i;return vo(a,o)},t.generateSvgReplacementMutation=function(n,r){var a=r.iconName,i=r.prefix,o=r.transform,s=r.symbol,l=r.mask,c=r.maskId,f=r.extra;return new Promise(function(d,p){Promise.all([ba(a,i),l.iconName?ba(l.iconName,l.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(g){var P=Sr(g,2),C=P[0],j=P[1];d([n,ri({icons:{main:C,mask:j},prefix:i,iconName:a,transform:o,symbol:s,maskId:c,extra:f,watchable:!0})])}).catch(p)})},t.generateAbstractIcon=function(n){var r=n.children,a=n.attributes,i=n.main,o=n.transform,s=n.styles,l=Ar(s);l.length>0&&(a.style=l);var c;return ei(o)&&(c=wt("generateAbstractTransformGrouping",{main:i,transform:o,containerWidth:i.width,iconWidth:i.width})),r.push(c||i.icon),{children:r,attributes:a}}}},zh={mixout:function(){return{layer:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=r.classes,i=a===void 0?[]:a;return kr({type:"layer"},function(){$t("beforeDOMElementCreation",{assembler:n,params:r});var o=[];return n(function(s){Array.isArray(s)?s.map(function(l){o=o.concat(l.abstract)}):o=o.concat(s.abstract)}),[{tag:"span",attributes:{class:["".concat(M.cssPrefix,"-layers")].concat(Ne(i)).join(" ")},children:o}]})}}}},Mh={mixout:function(){return{counter:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};r.title;var a=r.classes,i=a===void 0?[]:a,o=r.attributes,s=o===void 0?{}:o,l=r.styles,c=l===void 0?{}:l;return kr({type:"counter",content:n},function(){return $t("beforeDOMElementCreation",{content:n,params:r}),mh({content:n.toString(),extra:{attributes:s,styles:c,classes:["".concat(M.cssPrefix,"-layers-counter")].concat(Ne(i))}})})}}}},$h={mixout:function(){return{text:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=r.transform,i=a===void 0?Ge:a,o=r.classes,s=o===void 0?[]:o,l=r.attributes,c=l===void 0?{}:l,f=r.styles,d=f===void 0?{}:f;return kr({type:"text",content:n},function(){return $t("beforeDOMElementCreation",{content:n,params:r}),co({content:n,transform:S(S({},Ge),i),extra:{attributes:c,styles:d,classes:["".concat(M.cssPrefix,"-layers-text")].concat(Ne(s))}})})}}},provides:function(t){t.generateLayersText=function(n,r){var a=r.transform,i=r.extra,o=null,s=null;if(el){var l=parseInt(getComputedStyle(n).fontSize,10),c=n.getBoundingClientRect();o=c.width/l,s=c.height/l}return Promise.resolve([n,co({content:n.innerHTML,width:o,height:s,transform:a,extra:i,watchable:!0})])}}},nf=new RegExp('"',"ug"),bo=[1105920,1112319],yo=S(S(S(S({},{FontAwesome:{normal:"fas",400:"fas"}}),o0),Sp),h0),wa=Object.keys(yo).reduce(function(e,t){return e[t.toLowerCase()]=yo[t],e},{}),Lh=Object.keys(wa).reduce(function(e,t){var n=wa[t];return e[t]=n[900]||Ne(Object.entries(n))[0][1],e},{});function Nh(e){var t=e.replace(nf,"");return Rl(Ne(t)[0]||"")}function Dh(e){var t=e.getPropertyValue("font-feature-settings").includes("ss01"),n=e.getPropertyValue("content"),r=n.replace(nf,""),a=r.codePointAt(0),i=a>=bo[0]&&a<=bo[1],o=r.length===2?r[0]===r[1]:!1;return i||o||t}function Rh(e,t){var n=e.replace(/^['"]|['"]$/g,"").toLowerCase(),r=parseInt(t),a=isNaN(r)?"normal":r;return(wa[n]||{})[a]||Lh[n]}function xo(e,t){var n="".concat(Ap).concat(t.replace(":","-"));return new Promise(function(r,a){if(e.getAttribute(n)!==null)return r();var i=Jt(e.children),o=i.filter(function(U){return U.getAttribute(ca)===t})[0],s=yt.getComputedStyle(e,t),l=s.getPropertyValue("font-family"),c=l.match(Ep),f=s.getPropertyValue("font-weight"),d=s.getPropertyValue("content");if(o&&!c)return e.removeChild(o),r();if(c&&d!=="none"&&d!==""){var p=s.getPropertyValue("content"),g=Rh(l,f),P=Nh(p),C=c[0].startsWith("FontAwesome"),j=Dh(s),b=ni(g,P),A=b;if(C){var z=qp(P);z.iconName&&z.prefix&&(b=z.iconName,g=z.prefix)}if(b&&!j&&(!o||o.getAttribute(qa)!==g||o.getAttribute(Ja)!==A)){e.setAttribute(n,A),o&&e.removeChild(o);var E=kh(),N=E.extra;N.attributes[ca]=t,ba(b,g).then(function(U){var J=ri(S(S({},E),{},{icons:{main:U,mask:Xl()},prefix:g,iconName:A,extra:N,watchable:!0})),ee=le.createElementNS("http://www.w3.org/2000/svg","svg");t==="::before"?e.insertBefore(ee,e.firstChild):e.appendChild(ee),ee.outerHTML=J.map(function(D){return En(D)}).join(`
`),e.removeAttribute(n),r()}).catch(a)}else r()}else r()})}function Bh(e){return Promise.all([xo(e,"::before"),xo(e,"::after")])}function Wh(e){return e.parentNode!==document.head&&!~Pp.indexOf(e.tagName.toUpperCase())&&!e.getAttribute(ca)&&(!e.parentNode||e.parentNode.tagName!=="svg")}var Hh=function(t){return!!t&&Fl.some(function(n){return t.includes(n)})},Uh=function(t){if(!t)return[];var n=new Set,r=t.split(/,(?![^()]*\))/).map(function(l){return l.trim()});r=r.flatMap(function(l){return l.includes("(")?l:l.split(",").map(function(c){return c.trim()})});var a=Gn(r),i;try{for(a.s();!(i=a.n()).done;){var o=i.value;if(Hh(o)){var s=Fl.reduce(function(l,c){return l.replace(c,"")},o);s!==""&&s!=="*"&&n.add(s)}}}catch(l){a.e(l)}finally{a.f()}return n};function wo(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;if(st){var n;if(t)n=e;else if(M.searchPseudoElementsFullScan)n=e.querySelectorAll("*");else{var r=new Set,a=Gn(document.styleSheets),i;try{for(a.s();!(i=a.n()).done;){var o=i.value;try{var s=Gn(o.cssRules),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,f=Uh(c.selectorText),d=Gn(f),p;try{for(d.s();!(p=d.n()).done;){var g=p.value;r.add(g)}}catch(C){d.e(C)}finally{d.f()}}}catch(C){s.e(C)}finally{s.f()}}catch(C){M.searchPseudoElementsWarnings&&console.warn("Font Awesome: cannot parse stylesheet: ".concat(o.href," (").concat(C.message,`)
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`))}}}catch(C){a.e(C)}finally{a.f()}if(!r.size)return;var P=Array.from(r).join(", ");try{n=e.querySelectorAll(P)}catch{}}return new Promise(function(C,j){var b=Jt(n).filter(Wh).map(Bh),A=ai.begin("searchPseudoElements");ef(),Promise.all(b).then(function(){A(),xa(),C()}).catch(function(){A(),xa(),j()})})}}var Vh={hooks:function(){return{mutationObserverCallbacks:function(n){return n.pseudoElementsCallback=wo,n}}},provides:function(t){t.pseudoElements2svg=function(n){var r=n.node,a=r===void 0?le:r;M.searchPseudoElements&&wo(a)}}},_o=!1,Kh={mixout:function(){return{dom:{unwatch:function(){ef(),_o=!0}}}},hooks:function(){return{bootstrap:function(){ho(ha("mutationObserverCallbacks",{}))},noAuto:function(){Sh()},watch:function(n){var r=n.observeMutationsRoot;_o?xa():ho(ha("mutationObserverCallbacks",{observeMutationsRoot:r}))}}}},So=function(t){var n={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return t.toLowerCase().split(" ").reduce(function(r,a){var i=a.toLowerCase().split("-"),o=i[0],s=i.slice(1).join("-");if(o&&s==="h")return r.flipX=!0,r;if(o&&s==="v")return r.flipY=!0,r;if(s=parseFloat(s),isNaN(s))return r;switch(o){case"grow":r.size=r.size+s;break;case"shrink":r.size=r.size-s;break;case"left":r.x=r.x-s;break;case"right":r.x=r.x+s;break;case"up":r.y=r.y-s;break;case"down":r.y=r.y+s;break;case"rotate":r.rotate=r.rotate+s;break}return r},n)},Yh={mixout:function(){return{parse:{transform:function(n){return So(n)}}}},hooks:function(){return{parseNodeAttributes:function(n,r){var a=r.getAttribute("data-fa-transform");return a&&(n.transform=So(a)),n}}},provides:function(t){t.generateAbstractTransformGrouping=function(n){var r=n.main,a=n.transform,i=n.containerWidth,o=n.iconWidth,s={transform:"translate(".concat(i/2," 256)")},l="translate(".concat(a.x*32,", ").concat(a.y*32,") "),c="scale(".concat(a.size/16*(a.flipX?-1:1),", ").concat(a.size/16*(a.flipY?-1:1),") "),f="rotate(".concat(a.rotate," 0 0)"),d={transform:"".concat(l," ").concat(c," ").concat(f)},p={transform:"translate(".concat(o/2*-1," -256)")},g={outer:s,inner:d,path:p};return{tag:"g",attributes:S({},g.outer),children:[{tag:"g",attributes:S({},g.inner),children:[{tag:r.icon.tag,children:r.icon.children,attributes:S(S({},r.icon.attributes),g.path)}]}]}}}},Vr={x:0,y:0,width:"100%",height:"100%"};function Ao(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return e.attributes&&(e.attributes.fill||t)&&(e.attributes.fill="black"),e}function Gh(e){return e.tag==="g"?e.children:[e]}var Xh={hooks:function(){return{parseNodeAttributes:function(n,r){var a=r.getAttribute("data-fa-mask"),i=a?Pr(a.split(" ").map(function(o){return o.trim()})):Xl();return i.prefix||(i.prefix=xt()),n.mask=i,n.maskId=r.getAttribute("data-fa-mask-id"),n}}},provides:function(t){t.generateAbstractMask=function(n){var r=n.children,a=n.attributes,i=n.main,o=n.mask,s=n.maskId,l=n.transform,c=i.width,f=i.icon,d=o.width,p=o.icon,g=Rp({transform:l,containerWidth:d,iconWidth:c}),P={tag:"rect",attributes:S(S({},Vr),{},{fill:"white"})},C=f.children?{children:f.children.map(Ao)}:{},j={tag:"g",attributes:S({},g.inner),children:[Ao(S({tag:f.tag,attributes:S(S({},f.attributes),g.path)},C))]},b={tag:"g",attributes:S({},g.outer),children:[j]},A="mask-".concat(s||ro()),z="clip-".concat(s||ro()),E={tag:"mask",attributes:S(S({},Vr),{},{id:A,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"}),children:[P,b]},N={tag:"defs",children:[{tag:"clipPath",attributes:{id:z},children:Gh(p)},E]};return r.push(N,{tag:"rect",attributes:S({fill:"currentColor","clip-path":"url(#".concat(z,")"),mask:"url(#".concat(A,")")},Vr)}),{children:r,attributes:a}}}},qh={provides:function(t){var n=!1;yt.matchMedia&&(n=yt.matchMedia("(prefers-reduced-motion: reduce)").matches),t.missingIconAbstract=function(){var r=[],a={fill:"currentColor"},i={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};r.push({tag:"path",attributes:S(S({},a),{},{d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"})});var o=S(S({},i),{},{attributeName:"opacity"}),s={tag:"circle",attributes:S(S({},a),{},{cx:"256",cy:"364",r:"28"}),children:[]};return n||s.children.push({tag:"animate",attributes:S(S({},i),{},{attributeName:"r",values:"28;14;28;28;14;28;"})},{tag:"animate",attributes:S(S({},o),{},{values:"1;0;1;1;0;1;"})}),r.push(s),r.push({tag:"path",attributes:S(S({},a),{},{opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"}),children:n?[]:[{tag:"animate",attributes:S(S({},o),{},{values:"1;0;0;0;0;1;"})}]}),n||r.push({tag:"path",attributes:S(S({},a),{},{opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"}),children:[{tag:"animate",attributes:S(S({},o),{},{values:"0;0;1;1;0;0;"})}]}),{tag:"g",attributes:{class:"missing"},children:r}}}},Jh={hooks:function(){return{parseNodeAttributes:function(n,r){var a=r.getAttribute("data-fa-symbol"),i=a===null?!1:a===""?!0:a;return n.symbol=i,n}}}},Qh=[Hp,jh,zh,Mh,$h,Vh,Kh,Yh,Xh,qh,Jh];ih(Qh,{mixoutsTo:Fe});Fe.noAuto;Fe.config;Fe.library;Fe.dom;var _a=Fe.parse;Fe.findIconDefinition;Fe.toHtml;var Zh=Fe.icon;Fe.layer;Fe.text;Fe.counter;function Sa(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function eg(e){if(Array.isArray(e))return Sa(e)}function Q(e,t,n){return(t=og(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function tg(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function ng(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Co(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function ce(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Co(Object(n),!0).forEach(function(r){Q(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Co(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function Kr(e,t){if(e==null)return{};var n,r,a=rg(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(r=0;r<i.length;r++)n=i[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(a[n]=e[n])}return a}function rg(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function ag(e){return eg(e)||tg(e)||sg(e)||ng()}function ig(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function og(e){var t=ig(e,"string");return typeof t=="symbol"?t:t+""}function fr(e){"@babel/helpers - typeof";return fr=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},fr(e)}function sg(e,t){if(e){if(typeof e=="string")return Sa(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Sa(e,t):void 0}}function Yr(e,t){return Array.isArray(t)&&t.length>0||!Array.isArray(t)&&t?Q({},e,t):{}}function lg(e){var t,n=(t={"fa-spin":e.spin,"fa-pulse":e.pulse,"fa-fw":e.fixedWidth,"fa-border":e.border,"fa-li":e.listItem,"fa-inverse":e.inverse,"fa-flip":e.flip===!0,"fa-flip-horizontal":e.flip==="horizontal"||e.flip==="both","fa-flip-vertical":e.flip==="vertical"||e.flip==="both"},Q(Q(Q(Q(Q(Q(Q(Q(Q(Q(t,"fa-".concat(e.size),e.size!==null),"fa-rotate-".concat(e.rotation),e.rotation!==null),"fa-rotate-by",e.rotateBy),"fa-pull-".concat(e.pull),e.pull!==null),"fa-swap-opacity",e.swapOpacity),"fa-bounce",e.bounce),"fa-shake",e.shake),"fa-beat",e.beat),"fa-fade",e.fade),"fa-beat-fade",e.beatFade),Q(Q(Q(Q(Q(Q(Q(Q(Q(Q(t,"fa-flash",e.flash),"fa-spin-pulse",e.spinPulse),"fa-spin-reverse",e.spinReverse),"fa-width-auto",e.widthAuto),"fa-canvas-square",e.canvasSquare),"fa-canvas-roomy",e.canvasRoomy),"fa-flip-360",e.flip360),"fa-buzz",e.buzz),"fa-float",e.float),"fa-jello",e.jello),Q(Q(Q(Q(Q(t,"fa-spin-snap",e.spinSnap),"fa-spin-snap-4",e.spinSnap4),"fa-spin-snap-8",e.spinSnap8),"fa-swing",e.swing),"fa-wag",e.wag));return Object.keys(n).map(function(r){return n[r]?r:null}).filter(function(r){return r})}var fg=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},rf={exports:{}};(function(e){(function(t){var n=function(b,A,z){if(!c(A)||d(A)||p(A)||g(A)||l(A))return A;var E,N=0,U=0;if(f(A))for(E=[],U=A.length;N<U;N++)E.push(n(b,A[N],z));else{E={};for(var J in A)Object.prototype.hasOwnProperty.call(A,J)&&(E[b(J,z)]=n(b,A[J],z))}return E},r=function(b,A){A=A||{};var z=A.separator||"_",E=A.split||/(?=[A-Z])/;return b.split(E).join(z)},a=function(b){return P(b)?b:(b=b.replace(/[\-_\s]+(.)?/g,function(A,z){return z?z.toUpperCase():""}),b.substr(0,1).toLowerCase()+b.substr(1))},i=function(b){var A=a(b);return A.substr(0,1).toUpperCase()+A.substr(1)},o=function(b,A){return r(b,A).toLowerCase()},s=Object.prototype.toString,l=function(b){return typeof b=="function"},c=function(b){return b===Object(b)},f=function(b){return s.call(b)=="[object Array]"},d=function(b){return s.call(b)=="[object Date]"},p=function(b){return s.call(b)=="[object RegExp]"},g=function(b){return s.call(b)=="[object Boolean]"},P=function(b){return b=b-0,b===b},C=function(b,A){var z=A&&"process"in A?A.process:A;return typeof z!="function"?b:function(E,N){return z(E,b,N)}},j={camelize:a,decamelize:o,pascalize:i,depascalize:o,camelizeKeys:function(b,A){return n(C(a,A),b)},decamelizeKeys:function(b,A){return n(C(o,A),b,A)},pascalizeKeys:function(b,A){return n(C(i,A),b)},depascalizeKeys:function(){return this.decamelizeKeys.apply(this,arguments)}};e.exports?e.exports=j:t.humps=j})(fg)})(rf);var cg=rf.exports,ug=["gradientFill"],dg=["class","style"],mg=["type","stops","id"];function pg(e){return e.split(";").map(function(t){return t.trim()}).filter(function(t){return t}).reduce(function(t,n){var r=n.indexOf(":"),a=cg.camelize(n.slice(0,r)),i=n.slice(r+1).trim();return t[a]=i,t},{})}function hg(e){return e.split(/\s+/).reduce(function(t,n){return t[n]=!0,t},{})}function gg(e,t){return pn("stop",ce({key:"".concat(t,"-").concat(e.offset),offset:e.offset,"stop-color":e.color},e.opacity!==void 0&&{"stop-opacity":e.opacity}))}function af(e){if(typeof e=="string")return e;var t=(e.children||[]).map(af);return e.tag==="path"&&e.attributes&&"fill"in e.attributes?ce(ce({},e),{},{attributes:ce(ce({},e.attributes),{},{fill:void 0}),children:t}):ce(ce({},e),{},{children:t})}function of(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(typeof e=="string")return e;var r=t.gradientFill,a=r===void 0?null:r,i=Kr(t,ug),o=!!a||"fill"in n,s=o?af(e):e,l=(s.children||[]).map(function(E){return of(E,{},{})}),c=Object.keys(s.attributes||{}).reduce(function(E,N){var U=s.attributes[N];switch(N){case"class":E.class=hg(U);break;case"style":E.style=pg(U);break;default:E.attrs[N]=U}return E},{attrs:{},class:{},style:{}});n.class;var f=n.style,d=f===void 0?{}:f,p=Kr(n,dg);if(a&&a.id&&(a.type==="linear"||a.type==="radial")){var g=a.type,P=a.stops,C=P===void 0?[]:P,j=a.id,b=Kr(a,mg),A=g==="linear"?"linearGradient":"radialGradient",z=pn(A,ce(ce({},b),{},{id:j}),C.map(gg));return pn(s.tag,ce(ce(ce(ce({},i),{},{class:c.class,style:ce(ce({},c.style),d)},c.attrs),p),{},{fill:"url(#".concat(j,")")}),[z].concat(ag(l)))}return pn(e.tag,ce(ce(ce({},i),{},{class:c.class,style:ce(ce({},c.style),d)},c.attrs),p),l)}var sf=!1;try{sf=!0}catch{}function Po(){if(!sf&&console&&typeof console.error=="function"){var e;(e=console).error.apply(e,arguments)}}function ko(e){if(e&&fr(e)==="object"&&e.prefix&&e.iconName&&e.icon)return e;if(_a.icon)return _a.icon(e);if(e===null)return null;if(fr(e)==="object"&&e.prefix&&e.iconName)return e;if(Array.isArray(e)&&e.length===2)return{prefix:e[0],iconName:e[1]};if(typeof e=="string")return{prefix:"fas",iconName:e}}var vg=fc({name:"FontAwesomeIcon",props:{border:{type:Boolean,default:!1},fixedWidth:{type:Boolean,default:!1},flip:{type:[Boolean,String],default:!1,validator:function(t){return[!0,!1,"horizontal","vertical","both"].indexOf(t)>-1}},icon:{type:[Object,Array,String],required:!0},mask:{type:[Object,Array,String],default:null},maskId:{type:String,default:null},listItem:{type:Boolean,default:!1},pull:{type:String,default:null,validator:function(t){return["right","left"].indexOf(t)>-1}},pulse:{type:Boolean,default:!1},rotation:{type:[String,Number],default:null,validator:function(t){return[90,180,270].indexOf(Number.parseInt(t,10))>-1}},rotateBy:{type:Boolean,default:!1},swapOpacity:{type:Boolean,default:!1},size:{type:String,default:null,validator:function(t){return["2xs","xs","sm","lg","xl","2xl","1x","2x","3x","4x","5x","6x","7x","8x","9x","10x"].indexOf(t)>-1}},spin:{type:Boolean,default:!1},transform:{type:[String,Object],default:null},symbol:{type:[Boolean,String],default:!1},title:{type:String,default:null},titleId:{type:String,default:null},inverse:{type:Boolean,default:!1},bounce:{type:Boolean,default:!1},shake:{type:Boolean,default:!1},beat:{type:Boolean,default:!1},fade:{type:Boolean,default:!1},beatFade:{type:Boolean,default:!1},flash:{type:Boolean,default:!1},spinPulse:{type:Boolean,default:!1},spinReverse:{type:Boolean,default:!1},widthAuto:{type:Boolean,default:!1},canvasSquare:{type:Boolean,default:!1},canvasRoomy:{type:Boolean,default:!1},gradientFill:{type:Object,default:null,validator:function(t){return typeof t.id!="string"||!t.id?(console.warn("FontAwesomeIcon: gradientFill.id must be a non-empty string"),!1):t.type!=="linear"&&t.type!=="radial"?(console.warn('FontAwesomeIcon: gradientFill.type must be "linear" or "radial"'),!1):!0}},flip360:{type:Boolean,default:!1},buzz:{type:Boolean,default:!1},float:{type:Boolean,default:!1},jello:{type:Boolean,default:!1},spinSnap:{type:Boolean,default:!1},spinSnap4:{type:Boolean,default:!1},spinSnap8:{type:Boolean,default:!1},swing:{type:Boolean,default:!1},wag:{type:Boolean,default:!1}},setup:function(t,n){var r=n.attrs,a=mt(function(){return ko(t.icon)}),i=mt(function(){return Yr("classes",lg(t))}),o=mt(function(){return Yr("transform",typeof t.transform=="string"?_a.transform(t.transform):t.transform)}),s=mt(function(){return Yr("mask",ko(t.mask))}),l=mt(function(){var f=ce(ce(ce(ce({},i.value),o.value),s.value),{},{symbol:t.symbol,maskId:t.maskId});return f.title=t.title,f.titleId=t.titleId,Zh(a.value,f)});Wn(l,function(f){if(!f)return Po("Could not find one or more icon(s)",a.value,s.value)},{immediate:!0}),t.gradientFill&&t.symbol&&Po("gradientFill is not supported when symbol is true and will be ignored");var c=mt(function(){return l.value?of(l.value.abstract[0],{gradientFill:t.symbol?null:t.gradientFill},r):null});return function(){return c.value}}});var bg={prefix:"fas",iconName:"filter",icon:[512,512,[],"f0b0","M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"]},yg={prefix:"fas",iconName:"folder-open",icon:[576,512,[128194,128449,61717],"f07c","M56 225.6L32.4 296.2 32.4 96c0-35.3 28.7-64 64-64l138.7 0c13.8 0 27.3 4.5 38.4 12.8l38.4 28.8c5.5 4.2 12.3 6.4 19.2 6.4l117.3 0c35.3 0 64 28.7 64 64l0 16-365.4 0c-41.3 0-78 26.4-91.1 65.6zM477.8 448L99 448c-32.8 0-55.9-32.1-45.5-63.2l48-144C108 221.2 126.4 208 147 208l378.8 0c32.8 0 55.9 32.1 45.5 63.2l-48 144c-6.5 19.6-24.9 32.8-45.5 32.8z"]},Io={prefix:"fas",iconName:"database",icon:[448,512,[],"f1c0","M448 205.8c-14.8 9.8-31.8 17.7-49.5 24-47 16.8-108.7 26.2-174.5 26.2S96.4 246.5 49.5 229.8c-17.6-6.3-34.7-14.2-49.5-24L0 288c0 44.2 100.3 80 224 80s224-35.8 224-80l0-82.2zm0-77.8l0-48C448 35.8 347.7 0 224 0S0 35.8 0 80l0 48c0 44.2 100.3 80 224 80s224-35.8 224-80zM398.5 389.8C351.6 406.5 289.9 416 224 416S96.4 406.5 49.5 389.8c-17.6-6.3-34.7-14.2-49.5-24L0 432c0 44.2 100.3 80 224 80s224-35.8 224-80l0-66.2c-14.8 9.8-31.8 17.7-49.5 24z"]},xg={prefix:"fas",iconName:"code",icon:[576,512,[],"f121","M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"]},wg={prefix:"fas",iconName:"terminal",icon:[512,512,[],"f120","M9.4 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L146.7 256 9.4 118.6zM224 384l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"]},_g={prefix:"fas",iconName:"file",icon:[384,512,[128196,128459,61462],"f15b","M64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-277.5c0-17-6.7-33.3-18.7-45.3L258.7 18.7C246.7 6.7 230.5 0 213.5 0L64 0zM325.5 176L232 176c-13.3 0-24-10.7-24-24L208 58.5 325.5 176z"]},Sg={prefix:"fas",iconName:"chart-bar",icon:[512,512,["bar-chart"],"f080","M32 32c17.7 0 32 14.3 32 32l0 336c0 8.8 7.2 16 16 16l400 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L80 480c-44.2 0-80-35.8-80-80L0 64C0 46.3 14.3 32 32 32zm96 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 80l128 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 112l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"]},Eo={prefix:"fas",iconName:"file-lines",icon:[384,512,[128441,128462,61686,"file-alt","file-text"],"f15c","M0 64C0 28.7 28.7 0 64 0L213.5 0c17 0 33.3 6.7 45.3 18.7L365.3 125.3c12 12 18.7 28.3 18.7 45.3L384 448c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 64zm208-5.5l0 93.5c0 13.3 10.7 24 24 24L325.5 176 208 58.5zM120 256c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0zm0 96c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"]},Ag={prefix:"fas",iconName:"chart-pie",icon:[576,512,["pie-chart"],"f200","M512.4 240l-176 0c-17.7 0-32-14.3-32-32l0-176c0-17.7 14.4-32.2 31.9-29.9 107 14.2 191.8 99 206 206 2.3 17.5-12.2 31.9-29.9 31.9zM222.6 37.2c18.1-3.8 33.8 11 33.8 29.5l0 197.3c0 5.6 2 11 5.5 15.3L394 438.7c11.7 14.1 9.2 35.4-6.9 44.1-34.1 18.6-73.2 29.2-114.7 29.2-132.5 0-240-107.5-240-240 0-115.5 81.5-211.9 190.2-234.8zM477.8 288l64 0c18.5 0 33.3 15.7 29.5 33.8-10.2 48.4-35 91.4-69.6 124.2-12.3 11.7-31.6 9.2-42.4-3.9L374.9 340.4c-17.3-20.9-2.4-52.4 24.6-52.4l78.2 0z"]},Cg={prefix:"fas",iconName:"wand-magic-sparkles",icon:[576,512,["magic-wand-sparkles"],"e2ca","M263.4-27L278.2 9.8 315 24.6c3 1.2 5 4.2 5 7.4s-2 6.2-5 7.4L278.2 54.2 263.4 91c-1.2 3-4.2 5-7.4 5s-6.2-2-7.4-5L233.8 54.2 197 39.4c-3-1.2-5-4.2-5-7.4s2-6.2 5-7.4L233.8 9.8 248.6-27c1.2-3 4.2-5 7.4-5s6.2 2 7.4 5zM110.7 41.7l21.5 50.1 50.1 21.5c5.9 2.5 9.7 8.3 9.7 14.7s-3.8 12.2-9.7 14.7l-50.1 21.5-21.5 50.1c-2.5 5.9-8.3 9.7-14.7 9.7s-12.2-3.8-14.7-9.7L59.8 164.2 9.7 142.7C3.8 140.2 0 134.4 0 128s3.8-12.2 9.7-14.7L59.8 91.8 81.3 41.7C83.8 35.8 89.6 32 96 32s12.2 3.8 14.7 9.7zM464 304c6.4 0 12.2 3.8 14.7 9.7l21.5 50.1 50.1 21.5c5.9 2.5 9.7 8.3 9.7 14.7s-3.8 12.2-9.7 14.7l-50.1 21.5-21.5 50.1c-2.5 5.9-8.3 9.7-14.7 9.7s-12.2-3.8-14.7-9.7l-21.5-50.1-50.1-21.5c-5.9-2.5-9.7-8.3-9.7-14.7s3.8-12.2 9.7-14.7l50.1-21.5 21.5-50.1c2.5-5.9 8.3-9.7 14.7-9.7zM460 0c11 0 21.6 4.4 29.5 12.2l42.3 42.3C539.6 62.4 544 73 544 84s-4.4 21.6-12.2 29.5l-88.2 88.2-101.3-101.3 88.2-88.2C438.4 4.4 449 0 460 0zM44.2 398.5L308.4 134.3 409.7 235.6 145.5 499.8C137.6 507.6 127 512 116 512s-21.6-4.4-29.5-12.2L44.2 457.5C36.4 449.6 32 439 32 428s4.4-21.6 12.2-29.5z"]};var Pg={prefix:"fab",iconName:"bootstrap",icon:[576,512,[],"f836","M333.5 201.4c0-22.1-15.6-34.3-43-34.3l-50.4 0 0 71.2 42.5 0c32.8-.1 50.9-13.3 50.9-36.9zM517 188.6c-9.5-30.9-10.9-68.8-9.8-98.1 1.1-30.5-22.7-58.5-54.7-58.5L123.7 32c-32.1 0-55.8 28.1-54.7 58.5 1 29.3-.3 67.2-9.8 98.1-9.6 31-25.7 50.6-52.2 53.1l0 28.5c26.4 2.5 42.6 22.1 52.2 53.1 9.5 30.9 10.9 68.8 9.8 98.1-1.1 30.5 22.7 58.5 54.7 58.5l328.7 0c32.1 0 55.8-28.1 54.7-58.5-1-29.3 .3-67.2 9.8-98.1 9.6-31 25.7-50.6 52.1-53.1l0-28.5c-26.3-2.5-42.5-22.1-52-53.1zM300.2 375.1l-97.9 0 0-238.3 97.4 0c43.3 0 71.7 23.4 71.7 59.4 0 25.3-19.1 47.9-43.5 51.8l0 1.3c33.2 3.6 55.5 26.6 55.5 58.3 0 42.1-31.3 67.5-83.2 67.5zm-10-108.7l-50.1 0 0 78.4 52.3 0c34.2 0 52.3-13.7 52.3-39.5 0-25.7-18.6-38.9-54.5-38.9z"]},kg={prefix:"fab",iconName:"vuejs",icon:[448,512,[],"f41f","M356.9 64.3l-76.9 0-56 88.6-48-88.6-176 0 224 383.7 224-383.7-91.1 0zM55.7 96.3l53.8 0 114.5 198.2 114.4-198.2 53.8 0-168.2 288.2-168.3-288.2z"]},Ig={prefix:"fab",iconName:"github",icon:[512,512,[],"f09b","M216.5 362.5c-66-8-112.5-55.5-112.5-117 0-25 9-52 24-70-6.5-16.5-5.5-51.5 2-66 20-2.5 47 8 63 22.5 19-6 39-9 63.5-9s44.5 3 62.5 8.5c15.5-14 43-24.5 63-22 7 13.5 8 48.5 1.5 65.5 16 19 24.5 44.5 24.5 70.5 0 61.5-46.5 108-113.5 116.5 17 11 28.5 35 28.5 62.5l0 52C323 491.5 335.5 500 350.5 494 441 459.5 512 369 512 257 512 115.5 397 0 255.5 0S0 115.5 0 257c0 111 70.5 203 165.5 237.5 13.5 5 26.5-4 26.5-17.5l0-40c-7 3-16 5-24 5-33 0-52.5-18-66.5-51.5-5.5-13.5-11.5-21.5-23-23-6-.5-8-3-8-6 0-6 10-10.5 20-10.5 14.5 0 27 9 40 27.5 10 14.5 20.5 21 33 21s20.5-4.5 32-16c8.5-8.5 15-16 21-21z"]},Eg={prefix:"fab",iconName:"laravel",icon:[512,512,[],"f3bd","M504.6 115.8c-.1-.2-.2-.5-.3-.7-.1-.4-.3-.8-.5-1.2-.2-.2-.3-.5-.5-.7-.2-.3-.5-.6-.7-.9-.2-.2-.5-.4-.8-.6-.3-.2-.6-.5-.9-.7L404.6 55.5c-1.2-.7-2.6-1.1-4-1.1s-2.8 .4-4 1.1L300.3 111c-.3 .2-.6 .4-.9 .7-.3 .2-.5 .4-.8 .6-.3 .3-.5 .6-.7 .9-.2 .2-.4 .4-.5 .7-.2 .4-.4 .8-.5 1.2-.1 .2-.2 .4-.3 .7-.2 .7-.3 1.4-.3 2.1l0 105.2-80.2 46.2 0-205.9c0-.7-.1-1.4-.3-2.1-.1-.2-.2-.4-.3-.7-.1-.4-.3-.8-.5-1.2-.1-.3-.4-.5-.5-.7-.2-.3-.5-.6-.7-.9-.2-.2-.5-.4-.8-.6-.3-.2-.6-.5-.9-.7L115.8 1.1c-1.2-.7-2.6-1.1-4-1.1s-2.8 .4-4 1.1L11.5 56.5c-.3 .2-.6 .4-.9 .7-.3 .2-.5 .4-.8 .6-.3 .3-.5 .6-.7 .9-.2 .3-.4 .5-.6 .7-.2 .4-.4 .8-.5 1.2-.1 .2-.2 .4-.3 .7-.2 .7-.3 1.4-.3 2.1l0 329.7c0 1.4 .4 2.8 1.1 4s1.7 2.2 2.9 2.9L204 510.9c.4 .2 .9 .4 1.3 .5 .2 .1 .4 .2 .6 .3 1.3 .4 2.8 .4 4.1 0 .2-.1 .4-.2 .6-.2 .5-.2 1-.3 1.4-.6L404.6 400.1c1.2-.7 2.2-1.7 2.9-2.9s1.1-2.6 1.1-4l0-105.3 92.2-53.1c1.2-.7 2.2-1.7 2.9-3s1.1-2.6 1.1-4l0-109.8c0-.7-.1-1.4-.2-2.1zM111.8 17.3l80.2 46.1-80.2 46.2-80.2-46.2 80.2-46.2zm88.2 60l0 201.3c-33.2 19.1-59.9 34.5-80.2 46.2l0-201.3C153 104.4 179.7 89 200 77.3zm0 412.8L23.5 388.5 23.5 77.3c20.3 11.7 47.1 27.1 80.2 46.2l0 215.2c0 .3 .1 .6 .1 .9 0 .4 .1 .8 .2 1.2 .1 .3 .2 .6 .4 .9 .1 .3 .3 .7 .4 1 .2 .3 .4 .5 .6 .8 .2 .3 .4 .6 .7 .8 .2 .2 .5 .4 .8 .6 .3 .2 .6 .5 .9 .7l92.2 52.2 .1 92.4zm8-106.2L128 338.6c54.7-31.5 113.5-65.3 176.3-101.5l80.1 46.1C355 300 296.2 333.5 208 383.9zm184.5 4.6l-176.5 101.6 0-92.3C317.4 340 376.2 306.4 392.5 297l0 91.4zm0-119.1c-20.3-11.6-47.1-27-80.2-46.1l0-91.4c20.3 11.7 47.1 27.1 80.2 46.2l0 91.3zm8-105.3l-80.2-46.2 80.2-46.2 80.2 46.1-80.2 46.2zm8 105.3l0-91.3c33.2-19.1 60-34.5 80.3-46.2l0 91.4-80.3 46.2z"]},Tg={prefix:"fab",iconName:"git-alt",icon:[448,512,[],"f841","M439.6 236.1L244 40.5C238.6 35 231.2 32 223.6 32s-15 3-20.4 8.4l-40.7 40.6 51.5 51.5c27.1-9.1 52.7 16.8 43.4 43.7l49.7 49.7c34.2-11.8 61.2 31 35.5 56.7-26.5 26.5-70.2-2.9-56-37.3l-46.3-46.3 0 121.9c25.3 12.5 22.3 41.8 9.1 55-6.4 6.4-15.2 10.1-24.3 10.1s-17.8-3.6-24.3-10.1c-17.6-17.6-11.1-46.9 11.2-56l0-123c-20.8-8.5-24.6-30.7-18.6-45L142.6 101 8.5 235.1C3 240.6 0 247.9 0 255.5s3 15 8.5 20.4L204.1 471.6c5.4 5.4 12.7 8.4 20.4 8.4s15-3 20.4-8.4L439.6 276.9c5.4-5.4 8.4-12.8 8.4-20.4s-3-15-8.4-20.4z"]},To={prefix:"fab",iconName:"python",icon:[448,512,[],"f3e2","M439.8 200.5c-7.7-30.9-22.3-54.2-53.4-54.2l-40.1 0 0 47.4c0 36.8-31.2 67.8-66.8 67.8l-106.8 0c-29.2 0-53.4 25-53.4 54.3l0 101.8c0 29 25.2 46 53.4 54.3 33.8 9.9 66.3 11.7 106.8 0 26.9-7.8 53.4-23.5 53.4-54.3l0-40.7-106.7 0 0-13.6 160.2 0c31.1 0 42.6-21.7 53.4-54.2 11.2-33.5 10.7-65.7 0-108.6zM286.2 444.7a20.4 20.4 0 1 1 0-40.7 20.4 20.4 0 1 1 0 40.7zM167.8 248.1l106.8 0c29.7 0 53.4-24.5 53.4-54.3l0-101.9c0-29-24.4-50.7-53.4-55.6-35.8-5.9-74.7-5.6-106.8 .1-45.2 8-53.4 24.7-53.4 55.6l0 40.7 106.9 0 0 13.6-147 0c-31.1 0-58.3 18.7-66.8 54.2-9.8 40.7-10.2 66.1 0 108.6 7.6 31.6 25.7 54.2 56.8 54.2l36.7 0 0-48.8c0-35.3 30.5-66.4 66.8-66.4zM161.2 64.7a20.4 20.4 0 1 1 0 40.8 20.4 20.4 0 1 1 0-40.8z"]},Fg={prefix:"fab",iconName:"js",icon:[448,512,[],"f3b8","M0 32l0 448 448 0 0-448-448 0zM243.8 381.4c0 43.6-25.6 63.5-62.9 63.5-33.7 0-53.2-17.4-63.2-38.5L152 385.7c6.6 11.7 12.6 21.6 27.1 21.6 13.8 0 22.6-5.4 22.6-26.5l0-143.1 42.1 0 0 143.7zm99.6 63.5c-39.1 0-64.4-18.6-76.7-43L301 382.1c9 14.7 20.8 25.6 41.5 25.6 17.4 0 28.6-8.7 28.6-20.8 0-14.4-11.4-19.5-30.7-28l-10.5-4.5c-30.4-12.9-50.5-29.2-50.5-63.5 0-31.6 24.1-55.6 61.6-55.6 26.8 0 46 9.3 59.8 33.7L368 290c-7.2-12.9-15-18-27.1-18-12.3 0-20.1 7.8-20.1 18 0 12.6 7.8 17.7 25.9 25.6l10.5 4.5c35.8 15.3 55.9 31 55.9 66.2 0 37.8-29.8 58.6-69.7 58.6z"]};const Og={id:"skills",class:"skills-section py-20 bg-whiteSmoke"},jg={class:"skills-container max-w-6xl mx-auto px-6"},zg={class:"skills-layout"},Mg={role:"tablist","aria-label":"Skill categories",class:"skill-tabs"},$g=["aria-selected","onClick"],Lg={__name:"Skills",setup(e){const t=["All","Analyze","Visualize","Automate","Development"],n=Yt("All"),r=[{name:"Python",icon:To,categories:["Analyze","Automate"]},{name:"SQL",icon:Io,categories:["Analyze"]},{name:"Excel",icon:Eo,categories:["Analyze","Visualize"]},{name:"Power Query",icon:bg,categories:["Analyze"]},{name:"Pandas",icon:To,categories:["Analyze"]},{name:"Looker Studio",icon:Ag,categories:["Visualize"]},{name:"Power BI",icon:Sg,categories:["Visualize"]},{name:"Google Sheets",icon:Eo,categories:["Analyze"]},{name:"MySQL",icon:Io,categories:["Analyze"]},{name:"Git",icon:Tg,categories:["Development"]},{name:"GitHub",icon:Ig,categories:["Development"]},{name:"Document Control",icon:_g,categories:["Analyze"]},{name:"Project Management",icon:yg,categories:["Analyze"]},{name:"Vue.js",icon:kg,categories:["Development"]},{name:"Tailwind CSS",icon:xg,categories:["Development"]},{name:"Bootstrap",icon:Pg,categories:["Development"]},{name:"Laravel",icon:Eg,categories:["Development"]},{name:"JavaScript",icon:Fg,categories:["Development"]},{name:"PowerShell",icon:wg,categories:["Automate"]},{name:"Prompt Engineering",icon:Cg,categories:["Automate"]}],a=mt(()=>n.value==="All"?r:r.filter(i=>i.categories.includes(n.value)));return(i,o)=>(Z(),se("section",Og,[v("div",jg,[o[0]||(o[0]=v("p",{class:"skills-eyebrow mb-2 text-sm font-semibold uppercase tracking-widest text-primary"},"Skills & Tools",-1)),o[1]||(o[1]=v("h2",{class:"skills-heading mb-10 text-3xl font-bold md:text-4xl"},"Core Capabilities",-1)),v("div",zg,[v("div",Mg,[(Z(),se(me,null,Gt(t,s=>v("button",{key:s,type:"button",role:"tab","aria-selected":n.value===s,onClick:l=>n.value=s,class:An(["skill-tab","button-motion","button-motion-subtle",n.value===s&&"is-active"])},ye(s),11,$g)),64))]),q(Tu,{name:"skill",tag:"div",class:"skills-list",role:"tabpanel"},{default:Na(()=>[(Z(!0),se(me,null,Gt(a.value,s=>(Z(),se("div",{key:s.name,class:"skill-item inline-flex items-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-sm"},[q(pt(vg),{icon:s.icon,class:"skill-icon shrink-0"},null,8,["icon"]),v("span",null,ye(s.name),1)]))),128))]),_:1})])])]))}},Ng=_r(Lg,[["__scopeId","data-v-07cbe644"]]),Dg={id:"product",class:"bg-whiteSmoke py-16 md:py-20"},Rg={class:"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"},Bg={class:"grid gap-5 sm:grid-cols-2 lg:grid-cols-3"},Wg={class:"flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f5f2] text-[#117a65] transition duration-300 group-hover:bg-[#117a65] group-hover:text-white"},Hg={"aria-hidden":"true",xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24","stroke-width":"1.5",stroke:"currentColor",class:"size-6"},Ug=["d"],Vg={class:"mt-5 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-[#117a65]"},Kg={class:"mt-3 text-base leading-7 text-gray-600"},Yg={__name:"Product",setup(e){const t=[{title:"Data Entry",desc:"I provide accurate and well-organized data entry services, ensuring your data is clean, structured, and ready to be used efficiently.",path:"M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6"},{title:"Front-End Development",desc:"I build modern, responsive, and user-friendly interfaces using Vue.js to deliver clean and intuitive user experiences.",path:"M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"},{title:"Back-End Development",desc:"I develop secure and reliable back-end systems using Laravel to support scalable applications and seamless data processing.",path:"M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m0 0a3 3 0 0 1-3 3m0 3h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Zm-3 6h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Z"}];return(n,r)=>(Z(),se("section",Dg,[v("div",Rg,[r[0]||(r[0]=v("header",{class:"mx-auto mb-10 max-w-3xl text-center md:mb-12"},[v("p",{class:"mb-3 inline-flex rounded-full bg-[#e8f5f2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#117a65]"}," What I do "),v("h2",{class:"text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"},"My Products"),v("p",{class:"mt-4 text-base leading-7 text-gray-600 sm:text-lg"}," I offer professional data entry services, front-end development using Vue.js, and back-end development using Laravel to help build efficient and reliable web applications. ")],-1)),v("div",Bg,[(Z(),se(me,null,Gt(t,a=>v("article",{key:a.title,class:"group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#a7ded3] hover:shadow-xl sm:p-7"},[v("div",Wg,[(Z(),se("svg",Hg,[v("path",{"stroke-linecap":"round","stroke-linejoin":"round",d:a.path},null,8,Ug)]))]),v("h3",Vg,ye(a.title),1),v("p",Kg,ye(a.desc),1)])),64))])])]))}},Gg={__name:"CursorFollower",setup(e){const t=Yt(null);let n=0,r=0,a=0,i=0,o=0,s=!1;const l=()=>{a+=(n-a)*.2,i+=(r-i)*.2,t.value&&(t.value.style.transform=`translate3d(${a}px, ${i}px, 0) translate(-50%, -50%)`),Math.abs(n-a)>.1||Math.abs(r-i)>.1?o=requestAnimationFrame(l):o=0},c=d=>{d.pointerType!=="touch"&&(n=d.clientX,r=d.clientY,s||(a=n,i=r,s=!0,t.value.style.opacity="1",t.value.style.transform=`translate3d(${a}px, ${i}px, 0) translate(-50%, -50%)`),o||(o=requestAnimationFrame(l)))},f=d=>{!d.relatedTarget&&t.value&&(s=!1,t.value.style.opacity="0")};return br(()=>{window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches&&(window.addEventListener("pointermove",c,{passive:!0}),window.addEventListener("pointerout",f))}),yr(()=>{window.removeEventListener("pointermove",c),window.removeEventListener("pointerout",f),o&&cancelAnimationFrame(o)}),(d,p)=>(Z(),se("div",{ref_key:"cursor",ref:t,"aria-hidden":"true",class:"pointer-events-none fixed left-0 top-0 z-[100] flex h-8 w-8 items-center justify-center rounded-full border border-primary/50 bg-primary/10 opacity-0 transition-opacity duration-150"},[...p[0]||(p[0]=[v("span",{class:"h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_rgba(22,160,133,0.45)]"},null,-1)])],512))}},Xg={class:"min-h-screen bg-whiteSmoke text-gray-800"},qg={__name:"App",setup(e){return(t,n)=>(Z(),se("div",Xg,[q(Gg),q(Qu),v("main",null,[q(cd),q(xd),q(Ng),q(Bd),q(Yg),q(xm),q(Vd)]),q(Xd)]))}};Bu(qg).mount("#app");
