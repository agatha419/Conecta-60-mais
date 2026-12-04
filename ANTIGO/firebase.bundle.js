(()=>{var Re=()=>{};var Pe=function(e){let t=[],n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===55296&&r+1<e.length&&(e.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(e.charCodeAt(++r)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t},Pt=function(e){let t=[],n=0,r=0;for(;n<e.length;){let i=e[n++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=e[n++];t[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=e[n++],o=e[n++],a=e[n++],c=((i&7)<<18|(s&63)<<12|(o&63)<<6|a&63)-65536;t[r++]=String.fromCharCode(55296+(c>>10)),t[r++]=String.fromCharCode(56320+(c&1023))}else{let s=e[n++],o=e[n++];t[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return t.join("")},Me={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();let n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<e.length;i+=3){let s=e[i],o=i+1<e.length,a=o?e[i+1]:0,c=i+2<e.length,l=c?e[i+2]:0,f=s>>2,h=(s&3)<<4|a>>4,I=(a&15)<<2|l>>6,p=l&63;c||(p=64,o||(I=64)),r.push(n[f],n[h],n[I],n[p])}return r.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(Pe(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):Pt(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();let n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<e.length;){let s=n[e.charAt(i++)],a=i<e.length?n[e.charAt(i)]:0;++i;let l=i<e.length?n[e.charAt(i)]:64;++i;let h=i<e.length?n[e.charAt(i)]:64;if(++i,s==null||a==null||l==null||h==null)throw new G;let I=s<<2|a>>4;if(r.push(I),l!==64){let p=a<<4&240|l>>2;if(r.push(p),h!==64){let Bt=l<<6&192|h;r.push(Bt)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}},G=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Mt=function(e){let t=Pe(e);return Me.encodeByteArray(t,!0)},K=function(e){return Mt(e).replace(/\./g,"")},Ne=function(e){try{return Me.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};function Nt(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var Lt=()=>Nt().__FIREBASE_DEFAULTS__,$t=()=>{if(typeof process>"u"||typeof process.env>"u")return;let e=process.env.__FIREBASE_DEFAULTS__;if(e)return JSON.parse(e)},Ft=()=>{if(typeof document>"u")return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let t=e&&Ne(e[1]);return t&&JSON.parse(t)},jt=()=>{try{return Re()||Lt()||$t()||Ft()}catch(e){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);return}};var Le=()=>{var e;return(e=jt())===null||e===void 0?void 0:e.config};var j=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,r))}}};function J(){let e=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof e=="object"&&e.id!==void 0}function M(){try{return typeof indexedDB=="object"}catch{return!1}}function N(){return new Promise((e,t)=>{try{let n=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var s;t(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(n){t(n)}})}function Y(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}var Ht="FirebaseError",b=class e extends Error{constructor(t,n,r){super(n),this.code=t,this.customData=r,this.name=Ht,Object.setPrototypeOf(this,e.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,v.prototype.create)}},v=class{constructor(t,n,r){this.service=t,this.serviceName=n,this.errors=r}create(t,...n){let r=n[0]||{},i=`${this.service}/${t}`,s=this.errors[t],o=s?zt(s,r):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new b(i,a,r)}};function zt(e,t){return e.replace(Ut,(n,r)=>{let i=t[r];return i!=null?String(i):`<${r}?>`})}var Ut=/\{\$([^}]+)}/g;function x(e,t){if(e===t)return!0;let n=Object.keys(e),r=Object.keys(t);for(let i of n){if(!r.includes(i))return!1;let s=e[i],o=t[i];if(Be(s)&&Be(o)){if(!x(s,o))return!1}else if(s!==o)return!1}for(let i of r)if(!n.includes(i))return!1;return!0}function Be(e){return e!==null&&typeof e=="object"}var Vt=1e3,Wt=2,qt=14400*1e3,Gt=.5;function Z(e,t=Vt,n=Wt){let r=t*Math.pow(n,e),i=Math.round(Gt*r*(Math.random()-.5)*2);return Math.min(qt,r+i)}function X(e){return e&&e._delegate?e._delegate:e}var m=class{constructor(t,n,r){this.name=t,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}};var A="[DEFAULT]";var Q=class{constructor(t,n){this.name=t,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){let n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){let r=new j;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:n});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(t){var n;let r=this.normalizeInstanceIdentifier(t?.identifier),i=(n=t?.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(Jt(t))try{this.getOrInitializeService({instanceIdentifier:A})}catch{}for(let[n,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(n);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(t=A){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){let t=Array.from(this.instances.values());await Promise.all([...t.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...t.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=A){return this.instances.has(t)}getOptions(t=A){return this.instancesOptions.get(t)||{}}initialize(t={}){let{options:n={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:n});for(let[s,o]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(s);r===a&&o.resolve(i)}return i}onInit(t,n){var r;let i=this.normalizeInstanceIdentifier(n),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(t),this.onInitCallbacks.set(i,s);let o=this.instances.get(i);return o&&t(o,i),()=>{s.delete(t)}}invokeOnInitCallbacks(t,n){let r=this.onInitCallbacks.get(n);if(r)for(let i of r)try{i(t,n)}catch{}}getOrInitializeService({instanceIdentifier:t,options:n={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Kt(t),options:n}),this.instances.set(t,r),this.instancesOptions.set(t,n),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch{}return r||null}normalizeInstanceIdentifier(t=A){return this.component?this.component.multipleInstances?t:A:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Kt(e){return e===A?void 0:e}function Jt(e){return e.instantiationMode==="EAGER"}var H=class{constructor(t){this.name=t,this.providers=new Map}addComponent(t){let n=this.getProvider(t.name);if(n.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);n.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);let n=new Q(t,this);return this.providers.set(t,n),n}getProviders(){return Array.from(this.providers.values())}};var Yt=[],u;(function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"})(u||(u={}));var Zt={debug:u.DEBUG,verbose:u.VERBOSE,info:u.INFO,warn:u.WARN,error:u.ERROR,silent:u.SILENT},Xt=u.INFO,Qt={[u.DEBUG]:"log",[u.VERBOSE]:"log",[u.INFO]:"info",[u.WARN]:"warn",[u.ERROR]:"error"},en=(e,t,...n)=>{if(t<e.logLevel)return;let r=new Date().toISOString(),i=Qt[t];if(i)console[i](`[${r}]  ${e.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)},k=class{constructor(t){this.name=t,this._logLevel=Xt,this._logHandler=en,this._userLogHandler=null,Yt.push(this)}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in u))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?Zt[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,u.DEBUG,...t),this._logHandler(this,u.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,u.VERBOSE,...t),this._logHandler(this,u.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,u.INFO,...t),this._logHandler(this,u.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,u.WARN,...t),this._logHandler(this,u.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,u.ERROR,...t),this._logHandler(this,u.ERROR,...t)}};var tn=(e,t)=>t.some(n=>e instanceof n),$e,Fe;function nn(){return $e||($e=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function rn(){return Fe||(Fe=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var je=new WeakMap,te=new WeakMap,He=new WeakMap,ee=new WeakMap,re=new WeakMap;function sn(e){let t=new Promise((n,r)=>{let i=()=>{e.removeEventListener("success",s),e.removeEventListener("error",o)},s=()=>{n(w(e.result)),i()},o=()=>{r(e.error),i()};e.addEventListener("success",s),e.addEventListener("error",o)});return t.then(n=>{n instanceof IDBCursor&&je.set(n,e)}).catch(()=>{}),re.set(t,e),t}function on(e){if(te.has(e))return;let t=new Promise((n,r)=>{let i=()=>{e.removeEventListener("complete",s),e.removeEventListener("error",o),e.removeEventListener("abort",o)},s=()=>{n(),i()},o=()=>{r(e.error||new DOMException("AbortError","AbortError")),i()};e.addEventListener("complete",s),e.addEventListener("error",o),e.addEventListener("abort",o)});te.set(e,t)}var ne={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return te.get(e);if(t==="objectStoreNames")return e.objectStoreNames||He.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return w(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function ze(e){ne=e(ne)}function an(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){let r=e.call(z(this),t,...n);return He.set(r,t.sort?t.sort():[t]),w(r)}:rn().includes(e)?function(...t){return e.apply(z(this),t),w(je.get(this))}:function(...t){return w(e.apply(z(this),t))}}function cn(e){return typeof e=="function"?an(e):(e instanceof IDBTransaction&&on(e),tn(e,nn())?new Proxy(e,ne):e)}function w(e){if(e instanceof IDBRequest)return sn(e);if(ee.has(e))return ee.get(e);let t=cn(e);return t!==e&&(ee.set(e,t),re.set(t,e)),t}var z=e=>re.get(e);function U(e,t,{blocked:n,upgrade:r,blocking:i,terminated:s}={}){let o=indexedDB.open(e,t),a=w(o);return r&&o.addEventListener("upgradeneeded",c=>{r(w(o.result),c.oldVersion,c.newVersion,w(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{s&&c.addEventListener("close",()=>s()),i&&c.addEventListener("versionchange",l=>i(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}var ln=["get","getKey","getAll","getAllKeys","count"],un=["put","add","delete","clear"],ie=new Map;function Ue(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(ie.get(t))return ie.get(t);let n=t.replace(/FromIndex$/,""),r=t!==n,i=un.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||ln.includes(n)))return;let s=async function(o,...a){let c=this.transaction(o,i?"readwrite":"readonly"),l=c.store;return r&&(l=l.index(a.shift())),(await Promise.all([l[n](...a),i&&c.done]))[0]};return ie.set(t,s),s}ze(e=>({...e,get:(t,n,r)=>Ue(t,n)||e.get(t,n,r),has:(t,n)=>!!Ue(t,n)||e.has(t,n)}));var oe=class{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(dn(n)){let r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}};function dn(e){let t=e.getComponent();return t?.type==="VERSION"}var ae="@firebase/app",Ve="0.13.2";var _=new k("@firebase/app"),fn="@firebase/app-compat",hn="@firebase/analytics-compat",pn="@firebase/analytics",mn="@firebase/app-check-compat",gn="@firebase/app-check",bn="@firebase/auth",yn="@firebase/auth-compat",wn="@firebase/database",In="@firebase/data-connect",vn="@firebase/database-compat",_n="@firebase/functions",En="@firebase/functions-compat",Cn="@firebase/installations",An="@firebase/installations-compat",Sn="@firebase/messaging",Dn="@firebase/messaging-compat",Tn="@firebase/performance",On="@firebase/performance-compat",xn="@firebase/remote-config",kn="@firebase/remote-config-compat",Rn="@firebase/storage",Bn="@firebase/storage-compat",Pn="@firebase/firestore",Mn="@firebase/ai",Nn="@firebase/firestore-compat",Ln="firebase";var $n="[DEFAULT]",Fn={[ae]:"fire-core",[fn]:"fire-core-compat",[pn]:"fire-analytics",[hn]:"fire-analytics-compat",[gn]:"fire-app-check",[mn]:"fire-app-check-compat",[bn]:"fire-auth",[yn]:"fire-auth-compat",[wn]:"fire-rtdb",[In]:"fire-data-connect",[vn]:"fire-rtdb-compat",[_n]:"fire-fn",[En]:"fire-fn-compat",[Cn]:"fire-iid",[An]:"fire-iid-compat",[Sn]:"fire-fcm",[Dn]:"fire-fcm-compat",[Tn]:"fire-perf",[On]:"fire-perf-compat",[xn]:"fire-rc",[kn]:"fire-rc-compat",[Rn]:"fire-gcs",[Bn]:"fire-gcs-compat",[Pn]:"fire-fst",[Nn]:"fire-fst-compat",[Mn]:"fire-vertex","fire-js":"fire-js",[Ln]:"fire-js-all"};var ce=new Map,jn=new Map,le=new Map;function We(e,t){try{e.container.addComponent(t)}catch(n){_.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function E(e){let t=e.name;if(le.has(t))return _.debug(`There were multiple attempts to register component ${t}.`),!1;le.set(t,e);for(let n of ce.values())We(n,e);for(let n of jn.values())We(n,e);return!0}function $(e,t){let n=e.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}var Hn={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},S=new v("app","Firebase",Hn);var ue=class{constructor(t,n,r){this._isDeleted=!1,this._options=Object.assign({},t),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new m("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw S.create("app-deleted",{appName:this._name})}};function Je(e,t={}){let n=e;typeof t!="object"&&(t={name:t});let r=Object.assign({name:$n,automaticDataCollectionEnabled:!0},t),i=r.name;if(typeof i!="string"||!i)throw S.create("bad-app-name",{appName:String(i)});if(n||(n=Le()),!n)throw S.create("no-options");let s=ce.get(i);if(s){if(x(n,s.options)&&x(r,s.config))return s;throw S.create("duplicate-app",{appName:i})}let o=new H(i);for(let c of le.values())o.addComponent(c);let a=new ue(n,r,o);return ce.set(i,a),a}function y(e,t,n){var r;let i=(r=Fn[e])!==null&&r!==void 0?r:e;n&&(i+=`-${n}`);let s=i.match(/\s|\//),o=t.match(/\s|\//);if(s||o){let a=[`Unable to register library "${i}" with version "${t}":`];s&&a.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&a.push("and"),o&&a.push(`version name "${t}" contains illegal characters (whitespace or "/")`),_.warn(a.join(" "));return}E(new m(`${i}-version`,()=>({library:i,version:t}),"VERSION"))}var zn="firebase-heartbeat-database",Un=1,L="firebase-heartbeat-store",se=null;function Ye(){return se||(se=U(zn,Un,{upgrade:(e,t)=>{switch(t){case 0:try{e.createObjectStore(L)}catch(n){console.warn(n)}}}}).catch(e=>{throw S.create("idb-open",{originalErrorMessage:e.message})})),se}async function Vn(e){try{let n=(await Ye()).transaction(L),r=await n.objectStore(L).get(Ze(e));return await n.done,r}catch(t){if(t instanceof b)_.warn(t.message);else{let n=S.create("idb-get",{originalErrorMessage:t?.message});_.warn(n.message)}}}async function qe(e,t){try{let r=(await Ye()).transaction(L,"readwrite");await r.objectStore(L).put(t,Ze(e)),await r.done}catch(n){if(n instanceof b)_.warn(n.message);else{let r=S.create("idb-set",{originalErrorMessage:n?.message});_.warn(r.message)}}}function Ze(e){return`${e.name}!${e.options.appId}`}var Wn=1024,qn=30,de=class{constructor(t){this.container=t,this._heartbeatsCache=null;let n=this.container.getProvider("app").getImmediate();this._storage=new fe(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var t,n;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Ge();if(((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>qn){let o=Kn(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){_.warn(r)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let n=Ge(),{heartbeatsToSend:r,unsentEntries:i}=Gn(this._heartbeatsCache.heartbeats),s=K(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(n){return _.warn(n),""}}};function Ge(){return new Date().toISOString().substring(0,10)}function Gn(e,t=Wn){let n=[],r=e.slice();for(let i of e){let s=n.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),Ke(n)>t){s.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),Ke(n)>t){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}var fe=class{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return M()?N().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let n=await Vn(this.app);return n?.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){var n;if(await this._canUseIndexedDBPromise){let i=await this.read();return qe(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var n;if(await this._canUseIndexedDBPromise){let i=await this.read();return qe(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...t.heartbeats]})}else return}};function Ke(e){return K(JSON.stringify({version:2,heartbeats:e})).length}function Kn(e){if(e.length===0)return-1;let t=0,n=e[0].date;for(let r=1;r<e.length;r++)e[r].date<n&&(n=e[r].date,t=r);return t}function Jn(e){E(new m("platform-logger",t=>new oe(t),"PRIVATE")),E(new m("heartbeat",t=>new de(t),"PRIVATE")),y(ae,Ve,e),y(ae,Ve,"esm2017"),y("fire-js","")}Jn("");var Yn="firebase",Zn="11.10.0";y(Yn,Zn,"app");var et="@firebase/installations",ge="0.6.18";var tt=1e4,nt=`w:${ge}`,rt="FIS_v2",Qn="https://firebaseinstallations.googleapis.com/v1",er=3600*1e3,tr="installations",nr="Installations";var rr={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},T=new v(tr,nr,rr);function it(e){return e instanceof b&&e.code.includes("request-failed")}function st({projectId:e}){return`${Qn}/projects/${e}/installations`}function ot(e){return{token:e.token,requestStatus:2,expiresIn:sr(e.expiresIn),creationTime:Date.now()}}async function at(e,t){let r=(await t.json()).error;return T.create("request-failed",{requestName:e,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function ct({apiKey:e}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":e})}function ir(e,{refreshToken:t}){let n=ct(e);return n.append("Authorization",or(t)),n}async function lt(e){let t=await e();return t.status>=500&&t.status<600?e():t}function sr(e){return Number(e.replace("s","000"))}function or(e){return`${rt} ${e}`}async function ar({appConfig:e,heartbeatServiceProvider:t},{fid:n}){let r=st(e),i=ct(e),s=t.getImmediate({optional:!0});if(s){let l=await s.getHeartbeatsHeader();l&&i.append("x-firebase-client",l)}let o={fid:n,authVersion:rt,appId:e.appId,sdkVersion:nt},a={method:"POST",headers:i,body:JSON.stringify(o)},c=await lt(()=>fetch(r,a));if(c.ok){let l=await c.json();return{fid:l.fid||n,registrationStatus:2,refreshToken:l.refreshToken,authToken:ot(l.authToken)}}else throw await at("Create Installation",c)}function ut(e){return new Promise(t=>{setTimeout(t,e)})}function cr(e){return btoa(String.fromCharCode(...e)).replace(/\+/g,"-").replace(/\//g,"_")}var lr=/^[cdef][\w-]{21}$/,me="";function ur(){try{let e=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(e),e[0]=112+e[0]%16;let n=dr(e);return lr.test(n)?n:me}catch{return me}}function dr(e){return cr(e).substr(0,22)}function W(e){return`${e.appName}!${e.appId}`}var dt=new Map;function ft(e,t){let n=W(e);ht(n,t),fr(n,t)}function ht(e,t){let n=dt.get(e);if(n)for(let r of n)r(t)}function fr(e,t){let n=hr();n&&n.postMessage({key:e,fid:t}),pr()}var D=null;function hr(){return!D&&"BroadcastChannel"in self&&(D=new BroadcastChannel("[Firebase] FID Change"),D.onmessage=e=>{ht(e.data.key,e.data.fid)}),D}function pr(){dt.size===0&&D&&(D.close(),D=null)}var mr="firebase-installations-database",gr=1,O="firebase-installations-store",he=null;function be(){return he||(he=U(mr,gr,{upgrade:(e,t)=>{t===0&&e.createObjectStore(O)}})),he}async function V(e,t){let n=W(e),i=(await be()).transaction(O,"readwrite"),s=i.objectStore(O),o=await s.get(n);return await s.put(t,n),await i.done,(!o||o.fid!==t.fid)&&ft(e,t.fid),t}async function pt(e){let t=W(e),r=(await be()).transaction(O,"readwrite");await r.objectStore(O).delete(t),await r.done}async function q(e,t){let n=W(e),i=(await be()).transaction(O,"readwrite"),s=i.objectStore(O),o=await s.get(n),a=t(o);return a===void 0?await s.delete(n):await s.put(a,n),await i.done,a&&(!o||o.fid!==a.fid)&&ft(e,a.fid),a}async function ye(e){let t,n=await q(e.appConfig,r=>{let i=br(r),s=yr(e,i);return t=s.registrationPromise,s.installationEntry});return n.fid===me?{installationEntry:await t}:{installationEntry:n,registrationPromise:t}}function br(e){let t=e||{fid:ur(),registrationStatus:0};return mt(t)}function yr(e,t){if(t.registrationStatus===0){if(!navigator.onLine){let i=Promise.reject(T.create("app-offline"));return{installationEntry:t,registrationPromise:i}}let n={fid:t.fid,registrationStatus:1,registrationTime:Date.now()},r=wr(e,n);return{installationEntry:n,registrationPromise:r}}else return t.registrationStatus===1?{installationEntry:t,registrationPromise:Ir(e)}:{installationEntry:t}}async function wr(e,t){try{let n=await ar(e,t);return V(e.appConfig,n)}catch(n){throw it(n)&&n.customData.serverCode===409?await pt(e.appConfig):await V(e.appConfig,{fid:t.fid,registrationStatus:0}),n}}async function Ir(e){let t=await Xe(e.appConfig);for(;t.registrationStatus===1;)await ut(100),t=await Xe(e.appConfig);if(t.registrationStatus===0){let{installationEntry:n,registrationPromise:r}=await ye(e);return r||n}return t}function Xe(e){return q(e,t=>{if(!t)throw T.create("installation-not-found");return mt(t)})}function mt(e){return vr(e)?{fid:e.fid,registrationStatus:0}:e}function vr(e){return e.registrationStatus===1&&e.registrationTime+tt<Date.now()}async function _r({appConfig:e,heartbeatServiceProvider:t},n){let r=Er(e,n),i=ir(e,n),s=t.getImmediate({optional:!0});if(s){let l=await s.getHeartbeatsHeader();l&&i.append("x-firebase-client",l)}let o={installation:{sdkVersion:nt,appId:e.appId}},a={method:"POST",headers:i,body:JSON.stringify(o)},c=await lt(()=>fetch(r,a));if(c.ok){let l=await c.json();return ot(l)}else throw await at("Generate Auth Token",c)}function Er(e,{fid:t}){return`${st(e)}/${t}/authTokens:generate`}async function we(e,t=!1){let n,r=await q(e.appConfig,s=>{if(!gt(s))throw T.create("not-registered");let o=s.authToken;if(!t&&Sr(o))return s;if(o.requestStatus===1)return n=Cr(e,t),s;{if(!navigator.onLine)throw T.create("app-offline");let a=Tr(s);return n=Ar(e,a),a}});return n?await n:r.authToken}async function Cr(e,t){let n=await Qe(e.appConfig);for(;n.authToken.requestStatus===1;)await ut(100),n=await Qe(e.appConfig);let r=n.authToken;return r.requestStatus===0?we(e,t):r}function Qe(e){return q(e,t=>{if(!gt(t))throw T.create("not-registered");let n=t.authToken;return Or(n)?Object.assign(Object.assign({},t),{authToken:{requestStatus:0}}):t})}async function Ar(e,t){try{let n=await _r(e,t),r=Object.assign(Object.assign({},t),{authToken:n});return await V(e.appConfig,r),n}catch(n){if(it(n)&&(n.customData.serverCode===401||n.customData.serverCode===404))await pt(e.appConfig);else{let r=Object.assign(Object.assign({},t),{authToken:{requestStatus:0}});await V(e.appConfig,r)}throw n}}function gt(e){return e!==void 0&&e.registrationStatus===2}function Sr(e){return e.requestStatus===2&&!Dr(e)}function Dr(e){let t=Date.now();return t<e.creationTime||e.creationTime+e.expiresIn<t+er}function Tr(e){let t={requestStatus:1,requestTime:Date.now()};return Object.assign(Object.assign({},e),{authToken:t})}function Or(e){return e.requestStatus===1&&e.requestTime+tt<Date.now()}async function xr(e){let t=e,{installationEntry:n,registrationPromise:r}=await ye(t);return r?r.catch(console.error):we(t).catch(console.error),n.fid}async function kr(e,t=!1){let n=e;return await Rr(n),(await we(n,t)).token}async function Rr(e){let{registrationPromise:t}=await ye(e);t&&await t}function Br(e){if(!e||!e.options)throw pe("App Configuration");if(!e.name)throw pe("App Name");let t=["projectId","apiKey","appId"];for(let n of t)if(!e.options[n])throw pe(n);return{appName:e.name,projectId:e.options.projectId,apiKey:e.options.apiKey,appId:e.options.appId}}function pe(e){return T.create("missing-app-config-values",{valueName:e})}var bt="installations",Pr="installations-internal",Mr=e=>{let t=e.getProvider("app").getImmediate(),n=Br(t),r=$(t,"heartbeat");return{app:t,appConfig:n,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},Nr=e=>{let t=e.getProvider("app").getImmediate(),n=$(t,bt).getImmediate();return{getId:()=>xr(n),getToken:i=>kr(n,i)}};function Lr(){E(new m(bt,Mr,"PUBLIC")),E(new m(Pr,Nr,"PRIVATE"))}Lr();y(et,ge);y(et,ge,"esm2017");var ve="analytics",$r="firebase_id",Fr="origin",jr=60*1e3,Hr="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",De="https://www.googletagmanager.com/gtag/js";var d=new k("@firebase/analytics");var zr={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.',"invalid-gtag-resource":"Trusted Types detected an invalid gtag resource: {$gtagURL}."},g=new v("analytics","Analytics",zr);function Ur(e){if(!e.startsWith(De)){let t=g.create("invalid-gtag-resource",{gtagURL:e});return d.warn(t.message),""}return e}function Ct(e){return Promise.all(e.map(t=>t.catch(n=>n)))}function Vr(e,t){let n;return window.trustedTypes&&(n=window.trustedTypes.createPolicy(e,t)),n}function Wr(e,t){let n=Vr("firebase-js-sdk-policy",{createScriptURL:Ur}),r=document.createElement("script"),i=`${De}?l=${e}&id=${t}`;r.src=n?n?.createScriptURL(i):i,r.async=!0,document.head.appendChild(r)}function qr(e){let t=[];return Array.isArray(window[e])?t=window[e]:window[e]=t,t}async function Gr(e,t,n,r,i,s){let o=r[i];try{if(o)await t[o];else{let c=(await Ct(n)).find(l=>l.measurementId===i);c&&await t[c.appId]}}catch(a){d.error(a)}e("config",i,s)}async function Kr(e,t,n,r,i){try{let s=[];if(i&&i.send_to){let o=i.send_to;Array.isArray(o)||(o=[o]);let a=await Ct(n);for(let c of o){let l=a.find(h=>h.measurementId===c),f=l&&t[l.appId];if(f)s.push(f);else{s=[];break}}}s.length===0&&(s=Object.values(t)),await Promise.all(s),e("event",r,i||{})}catch(s){d.error(s)}}function Jr(e,t,n,r){async function i(s,...o){try{if(s==="event"){let[a,c]=o;await Kr(e,t,n,a,c)}else if(s==="config"){let[a,c]=o;await Gr(e,t,n,r,a,c)}else if(s==="consent"){let[a,c]=o;e("consent",a,c)}else if(s==="get"){let[a,c,l]=o;e("get",a,c,l)}else if(s==="set"){let[a]=o;e("set",a)}else e(s,...o)}catch(a){d.error(a)}}return i}function Yr(e,t,n,r,i){let s=function(...o){window[r].push(arguments)};return window[i]&&typeof window[i]=="function"&&(s=window[i]),window[i]=Jr(s,e,t,n),{gtagCore:s,wrappedGtag:window[i]}}function Zr(e){let t=window.document.getElementsByTagName("script");for(let n of Object.values(t))if(n.src&&n.src.includes(De)&&n.src.includes(e))return n;return null}var Xr=30,Qr=1e3,_e=class{constructor(t={},n=Qr){this.throttleMetadata=t,this.intervalMillis=n}getThrottleMetadata(t){return this.throttleMetadata[t]}setThrottleMetadata(t,n){this.throttleMetadata[t]=n}deleteThrottleMetadata(t){delete this.throttleMetadata[t]}},At=new _e;function ei(e){return new Headers({Accept:"application/json","x-goog-api-key":e})}async function ti(e){var t;let{appId:n,apiKey:r}=e,i={method:"GET",headers:ei(r)},s=Hr.replace("{app-id}",n),o=await fetch(s,i);if(o.status!==200&&o.status!==304){let a="";try{let c=await o.json();!((t=c.error)===null||t===void 0)&&t.message&&(a=c.error.message)}catch{}throw g.create("config-fetch-failed",{httpStatus:o.status,responseMessage:a})}return o.json()}async function ni(e,t=At,n){let{appId:r,apiKey:i,measurementId:s}=e.options;if(!r)throw g.create("no-app-id");if(!i){if(s)return{measurementId:s,appId:r};throw g.create("no-api-key")}let o=t.getThrottleMetadata(r)||{backoffCount:0,throttleEndTimeMillis:Date.now()},a=new Ee;return setTimeout(async()=>{a.abort()},n!==void 0?n:jr),St({appId:r,apiKey:i,measurementId:s},o,a,t)}async function St(e,{throttleEndTimeMillis:t,backoffCount:n},r,i=At){var s;let{appId:o,measurementId:a}=e;try{await ri(r,t)}catch(c){if(a)return d.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${a} provided in the "measurementId" field in the local Firebase config. [${c?.message}]`),{appId:o,measurementId:a};throw c}try{let c=await ti(e);return i.deleteThrottleMetadata(o),c}catch(c){let l=c;if(!ii(l)){if(i.deleteThrottleMetadata(o),a)return d.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${a} provided in the "measurementId" field in the local Firebase config. [${l?.message}]`),{appId:o,measurementId:a};throw c}let f=Number((s=l?.customData)===null||s===void 0?void 0:s.httpStatus)===503?Z(n,i.intervalMillis,Xr):Z(n,i.intervalMillis),h={throttleEndTimeMillis:Date.now()+f,backoffCount:n+1};return i.setThrottleMetadata(o,h),d.debug(`Calling attemptFetch again in ${f} millis`),St(e,h,r,i)}}function ri(e,t){return new Promise((n,r)=>{let i=Math.max(t-Date.now(),0),s=setTimeout(n,i);e.addEventListener(()=>{clearTimeout(s),r(g.create("fetch-throttle",{throttleEndTimeMillis:t}))})})}function ii(e){if(!(e instanceof b)||!e.customData)return!1;let t=Number(e.customData.httpStatus);return t===429||t===500||t===503||t===504}var Ee=class{constructor(){this.listeners=[]}addEventListener(t){this.listeners.push(t)}abort(){this.listeners.forEach(t=>t())}};var Ce;async function si(e,t,n,r,i){if(i&&i.global){e("event",n,r);return}else{let s=await t,o=Object.assign(Object.assign({},r),{send_to:s});e("event",n,o)}}async function oi(e,t){let n=await e;window[`ga-disable-${n}`]=!t}var Ae;function ai(e){Ae=e}function ci(e){Ce=e}async function li(){if(M())try{await N()}catch(e){return d.warn(g.create("indexeddb-unavailable",{errorInfo:e?.toString()}).message),!1}else return d.warn(g.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function ui(e,t,n,r,i,s,o){var a;let c=ni(e);c.then(p=>{n[p.measurementId]=p.appId,e.options.measurementId&&p.measurementId!==e.options.measurementId&&d.warn(`The measurement ID in the local Firebase config (${e.options.measurementId}) does not match the measurement ID fetched from the server (${p.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(p=>d.error(p)),t.push(c);let l=li().then(p=>{if(p)return r.getId()}),[f,h]=await Promise.all([c,l]);Zr(s)||Wr(s,f.measurementId),Ae&&(i("consent","default",Ae),ai(void 0)),i("js",new Date);let I=(a=o?.config)!==null&&a!==void 0?a:{};return I[Fr]="firebase",I.update=!0,h!=null&&(I[$r]=h),i("config",f.measurementId,I),Ce&&(i("set",Ce),ci(void 0)),f.measurementId}var Se=class{constructor(t){this.app=t}_delete(){return delete R[this.app.options.appId],Promise.resolve()}},R={},yt=[],wt={},Ie="dataLayer",di="gtag",It,Dt,vt=!1;function fi(){let e=[];if(J()&&e.push("This is a browser extension environment."),Y()||e.push("Cookies are not available."),e.length>0){let t=e.map((r,i)=>`(${i+1}) ${r}`).join(" "),n=g.create("invalid-analytics-context",{errorInfo:t});d.warn(n.message)}}function hi(e,t,n){fi();let r=e.options.appId;if(!r)throw g.create("no-app-id");if(!e.options.apiKey)if(e.options.measurementId)d.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${e.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw g.create("no-api-key");if(R[r]!=null)throw g.create("already-exists",{id:r});if(!vt){qr(Ie);let{wrappedGtag:s,gtagCore:o}=Yr(R,yt,wt,Ie,di);Dt=s,It=o,vt=!0}return R[r]=ui(e,yt,wt,t,It,Ie,n),new Se(e)}function Tt(e,t={}){let n=$(e,ve);if(n.isInitialized()){let i=n.getImmediate();if(x(t,n.getOptions()))return i;throw g.create("already-initialized")}return n.initialize({options:t})}async function Ot(){if(J()||!Y()||!M())return!1;try{return await N()}catch{return!1}}function Te(e,t){e=X(e),oi(R[e.app.options.appId],t).catch(n=>d.error(n))}function Oe(e,t,n,r){e=X(e),si(Dt,R[e.app.options.appId],t,n,r).catch(i=>d.error(i))}var _t="@firebase/analytics",Et="0.10.17";function pi(){E(new m(ve,(t,{options:n})=>{let r=t.getProvider("app").getImmediate(),i=t.getProvider("installations-internal").getImmediate();return hi(r,i,n)},"PUBLIC")),E(new m("analytics-internal",e,"PRIVATE")),y(_t,Et),y(_t,Et,"esm2017");function e(t){try{let n=t.getProvider(ve).getImmediate();return{logEvent:(r,i,s)=>Oe(n,r,i,s)}}catch(n){throw g.create("interop-component-reg-failed",{reason:n})}}}pi();var F={apiKey:"AIzaSyAqiWd1P-60Top80EKRRIjyIxf3R4T781A",authDomain:"conecta-60-mais.firebaseapp.com",projectId:"conecta-60-mais",storageBucket:"conecta-60-mais.firebasestorage.app",messagingSenderId:"112503967995",appId:"1:112503967995:web:bf38896cdeb0c7cba9a05e",measurementId:"G-4ZBT8YDK5J"},xt=Je(F),kt="conecta60-analytics-consent",C=document.getElementById("analytics-consent"),P=document.getElementById("analytics-status"),B=null,xe=0;window.ConectaFirebase={app:xt};window[`ga-disable-${F.measurementId}`]=!0;function ke(e){try{return localStorage.setItem(kt,e?"yes":"no"),!0}catch{return!1}}async function Rt(e){let t=++xe;if(window[`ga-disable-${F.measurementId}`]=!e,!e){B&&Te(B,!1),P.textContent="Estat\xEDsticas desativadas.";return}if(!/^https?:$/.test(location.protocol)){C.checked=!1,window[`ga-disable-${F.measurementId}`]=!0,ke(!1),P.textContent="Para usar estat\xEDsticas, abra o aplicativo pelo servidor local.";return}P.textContent="Preparando as estat\xEDsticas...";try{let n=await Ot();if(t!==xe||!C.checked)return;if(!n)throw new Error("unsupported");B||(B=Tt(xt,{config:{send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1}})),Te(B,!0),Oe(B,"app_open"),P.textContent="Estat\xEDsticas ativadas neste navegador."}catch{if(t!==xe)return;C.checked=!1,window[`ga-disable-${F.measurementId}`]=!0,ke(!1),P.textContent="As estat\xEDsticas n\xE3o est\xE3o dispon\xEDveis neste navegador."}}try{C.checked=localStorage.getItem(kt)==="yes"}catch{C.checked=!1}C.addEventListener("change",()=>{let e=ke(C.checked);Rt(C.checked).then(()=>{e||(P.textContent+=" Sua escolha vale apenas nesta visita.")})});Rt(C.checked);})();
/*! Bundled license information:

@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/logger/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/installations/dist/esm/index.esm2017.js:
@firebase/analytics/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/component/dist/esm/index.esm2017.js:
@firebase/app/dist/esm/index.esm2017.js:
@firebase/app/dist/esm/index.esm2017.js:
@firebase/app/dist/esm/index.esm2017.js:
@firebase/installations/dist/esm/index.esm2017.js:
@firebase/installations/dist/esm/index.esm2017.js:
@firebase/installations/dist/esm/index.esm2017.js:
@firebase/installations/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

firebase/app/dist/esm/index.esm.js:
@firebase/installations/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/analytics/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
