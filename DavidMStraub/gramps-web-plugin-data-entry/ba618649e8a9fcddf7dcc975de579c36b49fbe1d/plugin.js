/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,e$2=t$1.ShadowRoot&&(void 0===t$1.ShadyCSS||t$1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$3=new WeakMap;let n$2 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$2&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$3.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$3.set(s,t));}return t}toString(){return this.cssText}};const r$2=t=>new n$2("string"==typeof t?t:t+"",void 0,s$2),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$2(o,t,s$2)},S$1=(s,o)=>{if(e$2)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$1.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$2?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$2(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$1,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$1,getOwnPropertySymbols:o$2,getPrototypeOf:n$1}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$1(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$1(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$1(t),...o$2(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i$1=t=>t,s$1=t.trustedTypes,e=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$1=`lit$${Math.random().toFixed(9).slice(2)}$`,n="?"+o$1,r=`<${n}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e?e.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$1+x):s+o$1+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$1),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$1)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$1),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$1,t+1));)d.push({type:7,index:l}),t+=o$1.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$1(t).nextSibling;i$1(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t.litHtmlPolyfillSupport;B?.(S,k),(t.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}}i._$litElement$=true,i["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i});const o=s.litElementPolyfillSupport;o?.({LitElement:i});(s.litElementVersions??=[]).push("4.2.2");

// Material Design Icons v7.4.47
var mdiAccountMultiplePlus = "M19 17V19H7V17S7 13 13 13 19 17 19 17M16 8A3 3 0 1 0 13 11A3 3 0 0 0 16 8M19.2 13.06A5.6 5.6 0 0 1 21 17V19H24V17S24 13.55 19.2 13.06M18 5A2.91 2.91 0 0 0 17.11 5.14A5 5 0 0 1 17.11 10.86A2.91 2.91 0 0 0 18 11A3 3 0 0 0 18 5M8 10H5V7H3V10H0V12H3V15H5V12H8Z";
var mdiAccountPlus = "M15,14C12.33,14 7,15.33 7,18V20H23V18C23,15.33 17.67,14 15,14M6,10V7H4V10H1V12H4V15H6V12H9V10M15,12A4,4 0 0,0 19,8A4,4 0 0,0 15,4A4,4 0 0,0 11,8A4,4 0 0,0 15,12Z";
var mdiAccountSearch = "M15.5,12C18,12 20,14 20,16.5C20,17.38 19.75,18.21 19.31,18.9L22.39,22L21,23.39L17.88,20.32C17.19,20.75 16.37,21 15.5,21C13,21 11,19 11,16.5C11,14 13,12 15.5,12M15.5,14A2.5,2.5 0 0,0 13,16.5A2.5,2.5 0 0,0 15.5,19A2.5,2.5 0 0,0 18,16.5A2.5,2.5 0 0,0 15.5,14M10,4A4,4 0 0,1 14,8C14,8.91 13.69,9.75 13.18,10.43C12.32,10.75 11.55,11.26 10.91,11.9L10,12A4,4 0 0,1 6,8A4,4 0 0,1 10,4M2,20V18C2,15.88 5.31,14.14 9.5,14C9.18,14.78 9,15.62 9,16.5C9,17.79 9.38,19 10,20H2Z";
var mdiClose = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";
var mdiContentSave = "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z";
var mdiPlus = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";

var translations = {"de":{"Data entry":"Dateneingabe","Add a child":"Kind hinzufügen","Enter at least one parent or child.":"Mindestens einen Elternteil oder ein Kind eingeben.","You cannot add people to this tree.":"Du kannst diesem Stammbaum keine Personen hinzufügen."}};

/*
Gramps Web plugin SDK. Plugins bundle this and their own Lit.

GrampsjsPluginMixin gives an element the `appState` property, which the host
sets, and the `_()` and `_p()` translation helpers. A plugin's own
translations go in a static `translations` getter, keyed by language code;
strings without one fall back to the app's strings, then to the key itself.
*/

// Matches contextKey() in the app's strings.js
const contextKey = (context, message) => `${context}\u0004${message}`;

const GrampsjsPluginMixin = superClass =>
  class extends superClass {
    static get properties() {
      return {
        appState: {type: Object},
      }
    }

    constructor() {
      super();
      this.appState = {};
    }

    // md-select works out the text of its selected option only when the
    // selection changes, so after new strings are rendered into the options,
    // the selects of this component are told to read it again.
    update(changed) {
      const stringsChanged =
        changed.has('appState') &&
        changed.get('appState')?.i18n?.strings !== this.appState?.i18n?.strings;
      super.update(changed);
      if (stringsChanged) {
        this.renderRoot
          ?.querySelectorAll?.('md-filled-select, md-outlined-select')
          .forEach(select => select.updateValueAndDisplayText?.());
      }
    }

    _translate(s) {
      const {lang, strings = {}} = this.appState?.i18n ?? {};
      const own = this.constructor.translations?.[lang] ?? {};
      if (s in own) {
        return own[s]
      }
      if (s in strings) {
        return strings[s]
      }
      return undefined
    }

    _(s, ...args) {
      if (s === undefined) {
        return ''
      }
      let t = (this._translate(s) ?? s).replace('_', '');
      for (let i = 0; i <= args.length; i += 1) {
        t = t.replace('%s', args[i]);
      }
      return t
    }

    _p(context, s, ...args) {
      const key = contextKey(context, s);
      if (this._translate(key) !== undefined) {
        return this._(key, ...args)
      }
      return this._(s, ...args)
    }
  };

// Fires an event that crosses shadow roots, e.g. `nav` with {path} to go to
// another page of the app
function fireEvent(target, name, detail) {
  target.dispatchEvent(
    new CustomEvent(name, {bubbles: true, composed: true, detail})
  );
}

/*
Reads a date as typed into the form: a year, year-month or year-month-day
(1850, 1850-03, 1850-03-12), or day.month.year (12.3.1850), optionally after
"abt"/"ca."/"~", "bef"/"<" or "aft"/">".
*/

// Gramps' date modifiers
const MOD_BEFORE = 1;
const MOD_AFTER = 2;
const MOD_ABOUT = 3;

const PREFIXES = [
  [/^(abt\.?|about|ca\.?|circa|~)\s*/i, MOD_ABOUT],
  [/^(bef\.?|before|<)\s*/i, MOD_BEFORE],
  [/^(aft\.?|after|>)\s*/i, MOD_AFTER],
];

function readParts(text) {
  const iso = text.match(/^(\d{1,4})(?:-(\d{1,2})(?:-(\d{1,2}))?)?$/);
  if (iso) {
    return [Number(iso[3] ?? 0), Number(iso[2] ?? 0), Number(iso[1])]
  }
  const dotted = text.match(/^(\d{1,2})\.(\d{1,2})\.(\d{1,4})$/);
  if (dotted) {
    return [Number(dotted[1]), Number(dotted[2]), Number(dotted[3])]
  }
  return null
}

function isValidDay(day, month, year) {
  if (month < 1 || month > 12) {
    return month === 0 && day === 0
  }
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return day >= 0 && day <= daysInMonth
}

// {date, valid}: `date` is a Gramps date, or null for an empty field
function parseDate(input) {
  let text = `${input ?? ''}`.trim();
  if (!text) {
    return {date: null, valid: true}
  }
  let modifier = 0;
  const prefix = PREFIXES.find(([pattern]) => pattern.test(text));
  if (prefix) {
    text = text.replace(prefix[0], '')
    ;[, modifier] = prefix;
  }
  const parts = readParts(text);
  if (!parts) {
    return {date: null, valid: false}
  }
  const [day, month, year] = parts;
  if (year < 1 || !isValidDay(day, month, year)) {
    return {date: null, valid: false}
  }
  return {
    date: {
      _class: 'Date',
      calendar: 0,
      modifier,
      quality: 0,
      dateval: [day, month, year, false],
      newyear: 0,
      text: '',
      // the server works out the sort value
      sortval: 0,
    },
    valid: true,
  }
}

// Form fields in the app's colours, since plugins cannot rely on the app's
// text field elements
const fieldStyles = i$3`
  label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 0.9em;
    color: var(--md-sys-color-on-surface-variant);
  }

  input,
  select {
    box-sizing: border-box;
    width: 100%;
    height: 48px;
    padding: 10px 12px;
    border: 1px solid var(--md-sys-color-outline);
    border-radius: 8px;
    background-color: var(--md-sys-color-surface);
    color: var(--md-sys-color-on-surface);
    font: inherit;
    font-size: 1rem;
  }

  input:focus,
  select:focus {
    outline: 2px solid var(--md-sys-color-primary);
    outline-offset: -1px;
  }

  input[aria-invalid='true'] {
    border-color: var(--md-sys-color-error);
  }

  .invalid {
    color: var(--md-sys-color-error);
  }

  .fields {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(10em, 1fr));
    gap: 16px;
  }
`;

/*
A parent of the new family: a new person, or someone already in the tree,
found by searching. `value` is {given, surname, birth, death} with the
dates as typed, or {handle, name, surname} for an existing person.
*/


const SEARCH_DELAY = 300;

const emptyParent = () => ({
  given: '',
  surname: '',
  birth: '',
  death: '',
});

class DataEntryParent extends GrampsjsPluginMixin(i) {
  static get properties() {
    return {
      label: {type: String},
      value: {type: Object},
      _searching: {state: true},
      _results: {state: true},
    }
  }

  static get styles() {
    return [
      fieldStyles,
      i$3`
        :host {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        h3 {
          margin: 0;
          font-size: 1.1em;
          font-weight: 500;
        }

        .selected {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          min-height: 44px;
          padding: 0 4px 0 12px;
          border-radius: 8px;
          background-color: var(--md-sys-color-secondary-container);
          color: var(--md-sys-color-on-secondary-container);
        }

        md-list {
          --md-list-container-color: transparent;
          padding: 0;
        }

        .dates {
          color: var(--md-sys-color-on-surface-variant);
        }
      `,
    ]
  }

  static get translations() {
    return translations
  }

  constructor() {
    super();
    this.label = '';
    this.value = emptyParent();
    this._searching = false;
    this._results = [];
    this._query = '';
    this._timer = null;
  }

  get _isExisting() {
    return this._searching || !!this.value?.handle
  }

  render() {
    return b`
      <div class="header">
        <h3>${this.label}</h3>
        ${this._isExisting
          ? this._renderModeButton(
              'Add a new person',
              mdiAccountPlus,
              this._useNew
            )
          : this._renderModeButton(
              'Select an existing person',
              mdiAccountSearch,
              this._useExisting
            )}
      </div>
      ${this._isExisting ? this._renderExisting() : this._renderNew()}
    `
  }

  _renderModeButton(label, icon, handler) {
    return b`
      <md-text-button @click=${handler}>
        <grampsjs-icon
          slot="icon"
          path=${icon}
          color="var(--md-sys-color-primary)"
        ></grampsjs-icon>
        ${this._(label)}
      </md-text-button>
    `
  }

  _renderNew() {
    const {given, surname, birth, death} = this.value;
    return b`
      <div class="fields">
        ${this._renderInput('given', 'Given name', given)}
        ${this._renderInput('surname', 'Surname', surname)}
        ${this._renderDate('birth', 'Birth Date', birth)}
        ${this._renderDate('death', 'Death Date', death)}
      </div>
    `
  }

  _renderInput(field, label, value) {
    return b`
      <label>
        ${this._(label)}
        <input
          .value=${value ?? ''}
          @input=${e => this._set(field, e.target.value)}
        />
      </label>
    `
  }

  _renderDate(field, label, value) {
    const {valid} = parseDate(value);
    return b`
      <label>
        ${this._(label)}
        <input
          .value=${value ?? ''}
          placeholder="1850-03-12"
          aria-invalid=${valid ? 'false' : 'true'}
          @input=${e => this._set(field, e.target.value)}
        />
        ${valid
          ? ''
          : b`<span class="invalid">${this._('Invalid date')}</span>`}
      </label>
    `
  }

  _renderExisting() {
    if (this.value?.handle) {
      return b`
        <div class="selected">
          <span>${this.value.name}</span>
          <md-icon-button aria-label=${this._('Clear')} @click=${this._clear}>
            <grampsjs-icon
              path=${mdiClose}
              color="var(--md-sys-color-on-secondary-container)"
            ></grampsjs-icon>
          </md-icon-button>
        </div>
      `
    }
    return b`
      <label>
        ${this._('Search')}
        <input type="search" @input=${this._handleQuery} />
      </label>
      ${this._results.length > 0
        ? b`
            <md-list>
              ${this._results.map(
                person => b`
                  <md-list-item
                    type="button"
                    @click=${() => this._select(person)}
                  >
                    ${person.name}
                    <span slot="supporting-text" class="dates"
                      >${person.dates}</span
                    >
                  </md-list-item>
                `
              )}
            </md-list>
          `
        : ''}
    `
  }

  _set(field, fieldValue) {
    this._change({...this.value, [field]: fieldValue});
  }

  _change(value) {
    this.value = value;
    fireEvent(this, 'value-changed', {value});
  }

  _useNew() {
    this._searching = false;
    this._results = [];
    this._change(emptyParent());
  }

  _useExisting() {
    this._searching = true;
    this._results = [];
    this._change(emptyParent());
  }

  _clear() {
    this._searching = true;
    this._results = [];
    this._change(emptyParent());
  }

  _select(person) {
    this._searching = false;
    this._results = [];
    this._change({
      handle: person.handle,
      name: person.name,
      surname: person.surname,
    });
  }

  _handleQuery(e) {
    this._query = e.target.value.trim();
    clearTimeout(this._timer);
    this._timer = setTimeout(() => this._search(), SEARCH_DELAY);
  }

  async _search() {
    const query = this._query;
    if (!query) {
      this._results = [];
      return
    }
    const lang = this.appState.i18n?.lang || 'en';
    const data = await this.appState.apiGet(
      `/api/search/?query=${encodeURIComponent(
        query
      )}&locale=${lang}&profile=self&type=person&page=1&pagesize=8`
    );
    // a newer query has been typed in the meantime
    if (query !== this._query || !('data' in data)) {
      return
    }
    this._results = data.data.map(({object}) => {
      const {profile = {}} = object;
      return {
        handle: object.handle,
        name: profile.name_display || object.gramps_id,
        surname: profile.name_surname ?? '',
        dates: [profile.birth?.date, profile.death?.date]
          .filter(Boolean)
          .join(' – '),
      }
    });
  }
}

/*
Turns the form into the Gramps objects that POST /api/objects/ adds in one
transaction: the new people with their events first, then the family. The
server links the family's parents and children back to it.

A parent is {handle} for someone already in the tree, or
{given, surname, birth, death} for a new person, with Gramps dates or null.
A child is {given, surname, gender, birth}.
*/

// Gramps' genders
const FEMALE = 0;
const MALE = 1;
const UNKNOWN = 2;

const isBlank = value => !`${value ?? ''}`.trim();

// Whether a new person has anything to create them from
function hasData(person) {
  return (
    !isBlank(person?.given) ||
    !isBlank(person?.surname) ||
    !!person?.birth ||
    !!person?.death
  )
}

function event(makeHandle, type, date) {
  return {_class: 'Event', handle: makeHandle(), type, date}
}

// [person, ...events]
function newPerson(makeHandle, {given, surname, gender, birth, death}) {
  const events = [];
  if (birth) {
    events.push(event(makeHandle, 'Birth', birth));
  }
  if (death) {
    events.push(event(makeHandle, 'Death', death));
  }
  const person = {
    _class: 'Person',
    handle: makeHandle(),
    gender,
    primary_name: {
      _class: 'Name',
      first_name: `${given ?? ''}`.trim(),
      surname_list: [
        {_class: 'Surname', surname: `${surname ?? ''}`.trim(), primary: true},
      ],
    },
    event_ref_list: events.map(e => ({
      _class: 'EventRef',
      ref: e.handle,
      role: 'Primary',
    })),
    birth_ref_index: birth ? 0 : -1,
    death_ref_index: death ? events.length - 1 : -1,
  };
  return [person, ...events]
}

// The handle of a parent, and the objects to create for them
function parent(makeHandle, value, gender) {
  if (value?.handle) {
    return {handle: value.handle, objects: []}
  }
  if (!hasData(value)) {
    return {handle: null, objects: []}
  }
  const objects = newPerson(makeHandle, {...value, gender});
  return {handle: objects[0].handle, objects}
}

// {objects, familyHandle}; throws if the family would be empty
function buildFamily(
  {father, mother, type = 'Married', marriage = null, children = []},
  makeHandle
) {
  const dad = parent(makeHandle, father, MALE);
  const mum = parent(makeHandle, mother, FEMALE);
  const kids = children
    .filter(hasData)
    .map(child =>
      newPerson(makeHandle, {...child, gender: child.gender ?? UNKNOWN})
    );
  if (!dad.handle && !mum.handle && kids.length === 0) {
    throw new Error('empty family')
  }
  const marriageEvent = marriage
    ? event(makeHandle, 'Marriage', marriage)
    : null;
  const family = {
    _class: 'Family',
    handle: makeHandle(),
    type,
    ...(dad.handle ? {father_handle: dad.handle} : {}),
    ...(mum.handle ? {mother_handle: mum.handle} : {}),
    child_ref_list: kids.map(([child]) => ({
      _class: 'ChildRef',
      ref: child.handle,
    })),
    event_ref_list: marriageEvent
      ? [{_class: 'EventRef', ref: marriageEvent.handle, role: 'Family'}]
      : [],
  };
  return {
    objects: [
      ...dad.objects,
      ...mum.objects,
      ...kids.flat(),
      ...(marriageEvent ? [marriageEvent] : []),
      family,
    ],
    familyHandle: family.handle,
  }
}

/*
Data entry plugin for Gramps Web: a view at /plugin/data-entry/family to
enter a family in one go, with its parents (new or already in the tree), the
marriage and the children. Saving adds everything in one request.
*/


const FAMILY_TYPES = ['Married', 'Unmarried', 'Civil Union', 'Unknown'];
const GENDERS = [
  [UNKNOWN, 'Unknown'],
  [MALE, 'Male'],
  [FEMALE, 'Female'],
];

const emptyChild = () => ({given: '', surname: '', gender: UNKNOWN, birth: ''});

// A new parent with its typed dates read, or an existing one
function readParent(value) {
  if (value?.handle) {
    return {value: {handle: value.handle}, valid: true}
  }
  const birth = parseDate(value?.birth);
  const death = parseDate(value?.death);
  return {
    value: {...value, birth: birth.date, death: death.date},
    valid: birth.valid && death.valid,
  }
}

// A random UUID, as the app makes handles. crypto.randomUUID() is missing
// on plain HTTP, which installations in a home network often use.
function makeHandle() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(
    12,
    16
  )}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

class DataEntryFamily extends GrampsjsPluginMixin(i) {
  static get properties() {
    return {
      active: {type: Boolean},
      _father: {state: true},
      _mother: {state: true},
      _type: {state: true},
      _marriage: {state: true},
      _children: {state: true},
      _saving: {state: true},
      _error: {state: true},
    }
  }

  static get styles() {
    return [
      fieldStyles,
      i$3`
        :host {
          display: block;
          padding: 24px;
          color: var(--md-sys-color-on-background);
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 40px;
          max-width: 48em;
        }

        section {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        h3 {
          margin: 0;
          font-size: 1.1em;
          font-weight: 500;
        }

        .child {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(9em, 1fr)) 48px;
          gap: 16px;
          align-items: start;
        }

        /* level with the fields, below their labels */
        .child md-icon-button {
          margin-top: 26px;
        }

        .actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .error {
          color: var(--md-sys-color-error);
        }
      `,
    ]
  }

  static get translations() {
    return translations
  }

  constructor() {
    super();
    this.active = false;
    this._reset();
    this._saving = false;
    this._error = '';
  }

  _reset() {
    this._father = emptyParent();
    this._mother = emptyParent();
    this._type = 'Married';
    this._marriage = '';
    this._children = [emptyChild()];
  }

  render() {
    if (!this.appState.permissions?.canAdd) {
      return b`<p>${this._('You cannot add people to this tree.')}</p>`
    }
    return b`
      <div class="form">
        <data-entry-parent
          .appState=${this.appState}
          .label=${this._('Father')}
          .value=${this._father}
          @value-changed=${e => {
            this._father = e.detail.value;
          }}
        ></data-entry-parent>
        <data-entry-parent
          .appState=${this.appState}
          .label=${this._('Mother')}
          .value=${this._mother}
          @value-changed=${e => {
            this._mother = e.detail.value;
          }}
        ></data-entry-parent>
        ${this._renderFamily()} ${this._renderChildren()}
        <div class="actions">
          <md-filled-button
            type="button"
            ?disabled=${this._saving}
            @click=${this._save}
          >
            <grampsjs-icon
              slot="icon"
              path=${mdiContentSave}
              color="var(--md-sys-color-on-primary)"
            ></grampsjs-icon>
            ${this._('_Save')}
          </md-filled-button>
          ${this._saving
            ? b`<md-circular-progress indeterminate></md-circular-progress>`
            : ''}
          ${this._error ? b`<span class="error">${this._error}</span>` : ''}
        </div>
      </div>
    `
  }

  _renderFamily() {
    const {valid} = parseDate(this._marriage);
    return b`
      <section>
        <h3>${this._('Family')}</h3>
        <div class="fields">
          <label>
            ${this._('Relationship')}
            <select
              @change=${e => {
                this._type = e.target.value;
              }}
            >
              ${FAMILY_TYPES.map(
                type => b`
                  <option value=${type} ?selected=${type === this._type}>
                    ${this._(type)}
                  </option>
                `
              )}
            </select>
          </label>
          <label>
            ${this._('Marriage Date')}
            <input
              .value=${this._marriage}
              placeholder="1850-03-12"
              aria-invalid=${valid ? 'false' : 'true'}
              @input=${e => {
                this._marriage = e.target.value;
              }}
            />
            ${valid
              ? ''
              : b`<span class="invalid">${this._('Invalid date')}</span>`}
          </label>
        </div>
      </section>
    `
  }

  _renderChildren() {
    const surname = this._father.surname || '';
    return b`
      <section>
        <h3>${this._('Children')}</h3>
        ${this._children.map((child, i) =>
          this._renderChild(child, i, surname)
        )}
        <div>
          <md-text-button type="button" @click=${this._addChild}>
            <grampsjs-icon
              slot="icon"
              path=${mdiPlus}
              color="var(--md-sys-color-primary)"
            ></grampsjs-icon>
            ${this._('Add a child')}
          </md-text-button>
        </div>
      </section>
    `
  }

  _renderChild(child, index, surname) {
    const {valid} = parseDate(child.birth);
    return b`
      <div class="child">
        <label>
          ${this._('Given name')}
          <input
            .value=${child.given}
            @input=${e => this._setChild(index, 'given', e.target.value)}
          />
        </label>
        <label>
          ${this._('Surname')}
          <input
            .value=${child.surname}
            placeholder=${surname}
            @input=${e => this._setChild(index, 'surname', e.target.value)}
          />
        </label>
        <label>
          ${this._('Gender')}
          <select
            @change=${e =>
              this._setChild(index, 'gender', Number(e.target.value))}
          >
            ${GENDERS.map(
              ([value, label]) => b`
                <option value=${value} ?selected=${value === child.gender}>
                  ${this._(label)}
                </option>
              `
            )}
          </select>
        </label>
        <label>
          ${this._('Birth Date')}
          <input
            .value=${child.birth}
            placeholder="1850-03-12"
            aria-invalid=${valid ? 'false' : 'true'}
            @input=${e => this._setChild(index, 'birth', e.target.value)}
          />
          ${valid
            ? ''
            : b`<span class="invalid">${this._('Invalid date')}</span>`}
        </label>
        <md-icon-button
          type="button"
          aria-label=${this._('Remove')}
          @click=${() => this._removeChild(index)}
        >
          <grampsjs-icon
            path=${mdiClose}
            color="var(--md-sys-color-on-surface-variant)"
          ></grampsjs-icon>
        </md-icon-button>
      </div>
    `
  }

  _setChild(index, field, value) {
    this._children = this._children.map((child, i) =>
      i === index ? {...child, [field]: value} : child
    );
  }

  _addChild() {
    this._children = [...this._children, emptyChild()];
  }

  _removeChild(index) {
    this._children = this._children.filter((_, i) => i !== index);
  }

  // The form as buildFamily() takes it, or null if a date is invalid
  _readForm() {
    const father = readParent(this._father);
    const mother = readParent(this._mother);
    const marriage = parseDate(this._marriage);
    // children take the father's surname unless they have their own
    const familySurname = this._father.surname || '';
    const children = this._children.map(child => {
      const birth = parseDate(child.birth);
      return {
        value: {
          ...child,
          surname: child.surname || (child.given ? familySurname : ''),
          birth: birth.date,
        },
        valid: birth.valid,
      }
    });
    const valid =
      father.valid &&
      mother.valid &&
      marriage.valid &&
      children.every(child => child.valid);
    if (!valid) {
      return null
    }
    return {
      father: father.value,
      mother: mother.value,
      type: this._type,
      marriage: marriage.date,
      children: children.map(child => child.value),
    }
  }

  async _save() {
    if (this._saving) {
      return
    }
    const form = this._readForm();
    if (!form) {
      this._error = this._('Invalid date');
      return
    }
    let objects;
    try {
      ;({objects} = buildFamily(form, makeHandle));
    } catch {
      this._error = this._('Enter at least one parent or child.');
      return
    }
    this._error = '';
    this._saving = true;
    const data = await this.appState.apiPost('/api/objects/', objects);
    this._saving = false;
    if ('error' in data) {
      this._error = data.error;
      return
    }
    const family = data.data.find(item => item.new?._class === 'Family')?.new;
    this._reset();
    if (family?.gramps_id) {
      fireEvent(this, 'nav', {path: `family/${family.gramps_id}`});
    }
  }
}

async function register(host) {
  window.customElements.define('data-entry-parent', DataEntryParent);
  window.customElements.define('data-entry-family', DataEntryFamily);
  await host.ready();
  host.registerTranslations(translations);
  host.registerView({
    name: 'family',
    tag: 'data-entry-family',
    title: 'Data entry',
    icon: mdiAccountMultiplePlus,
  });
}

export { register };
