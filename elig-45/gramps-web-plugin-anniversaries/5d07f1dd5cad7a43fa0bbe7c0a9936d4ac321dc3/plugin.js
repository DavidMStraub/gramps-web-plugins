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
var mdiCalendarMonth = "M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";
var mdiChevronLeft = "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";
var mdiChevronRight = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";
var mdiViewGrid = "M3,11H11V3H3M3,21H11V13H3M13,21H21V13H13M13,3V11H21V3";
var mdiViewList = "M9,5V9H21V5M9,19H21V15H9M9,14H21V10H9M4,9H8V5H4M4,19H8V15H4M4,14H8V10H4V14Z";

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

var translations = {"en":{"Anniversaries":"Anniversaries","List view":"List view","Calendar view":"Calendar view","Previous four weeks":"Previous four weeks","Next four weeks":"Next four weeks","No anniversaries in this period.":"No anniversaries in this period.","Unable to load anniversaries.":"Unable to load anniversaries.","Retry":"Retry","Loading anniversaries...":"Loading anniversaries...","Four-week calendar":"Four-week calendar","Four-week navigation":"Four-week navigation","View":"View","Recorded date":"Recorded date","Occurrence":"Occurrence","Unknown":"Unknown","%s years":"%s years"}};

const GRG_SDN_OFFSET = 32045;
const GRG_DAYS_PER_5_MONTHS = 153;
const GRG_DAYS_PER_4_YEARS = 1461;
const GRG_DAYS_PER_400_YEARS = 146097;

const DEFAULT_EVENT_TYPES = ['Birth', 'Marriage', 'Death'];

function gregorianYmd(sdn) {
  let temp = (GRG_SDN_OFFSET + sdn) * 4 - 1;
  const century = Math.floor(temp / GRG_DAYS_PER_400_YEARS);
  temp = Math.floor((temp % GRG_DAYS_PER_400_YEARS) / 4) * 4 + 3;
  let year = century * 100 + Math.floor(temp / GRG_DAYS_PER_4_YEARS);
  const dayOfYear = Math.floor((temp % GRG_DAYS_PER_4_YEARS) / 4) + 1;
  temp = dayOfYear * 5 - 3;
  let month = Math.floor(temp / GRG_DAYS_PER_5_MONTHS);
  const day = Math.floor((temp % GRG_DAYS_PER_5_MONTHS) / 5) + 1;
  if (month < 10) {
    month += 3;
  } else {
    year += 1;
    month -= 9;
  }
  year -= 4800;
  if (year <= 0) year -= 1;
  return [year, month, day]
}

function isoDate(value) {
  return [
    value.getFullYear(),
    String(value.getMonth() + 1).padStart(2, '0'),
    String(value.getDate()).padStart(2, '0'),
  ].join('-')
}

function fourWeekRange(value = new Date()) {
  const start = new Date(value.getFullYear(), value.getMonth(), value.getDate());
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const end = new Date(start);
  end.setDate(start.getDate() + 27);
  return {start: isoDate(start), end: isoDate(end)}
}

function dateParts$1(value) {
  return value.split('-').map(Number)
}

function shiftFourWeeks(start, amount) {
  const [year, month, day] = dateParts$1(start);
  const nextStart = new Date(year, month - 1, day + amount * 28);
  const end = new Date(nextStart);
  end.setDate(nextStart.getDate() + 27);
  return {start: isoDate(nextStart), end: isoDate(end)}
}

function rangeDates(start, end) {
  const result = [];
  const [startYear, startMonth, startDay] = dateParts$1(start);
  const [endYear, endMonth, endDay] = dateParts$1(end);
  const startDate = new Date(startYear, startMonth - 1, startDay);
  const numberOfDays =
    (Date.UTC(endYear, endMonth - 1, endDay) -
      Date.UTC(startYear, startMonth - 1, startDay)) /
    86400000;
  for (let offset = 0; offset <= numberOfDays; offset += 1) {
    result.push(
      isoDate(
        new Date(
          startDate.getFullYear(),
          startDate.getMonth(),
          startDate.getDate() + offset
        )
      )
    );
  }
  return result
}

function buildEventRules() {
  return {
    function: 'and',
    rules: [
      {
        function: 'or',
        rules: DEFAULT_EVENT_TYPES.map(type => ({
          name: 'HasType',
          values: [type],
        })),
      },
    ],
  }
}

function buildEventQuery(month, locale, pageSize = 500) {
  return {
    dates: `*/${month}/*`,
    keys: 'date,handle,profile,type',
    locale,
    pagesize: String(pageSize),
    profile: 'participants',
    rules: JSON.stringify(buildEventRules()),
  }
}

function exactGregorianDate(date) {
  const values = date?.dateval;
  if (
    date?.modifier !== 0 ||
    date?.quality !== 0 ||
    !Array.isArray(values) ||
    values.length !== 4 ||
    values[0] < 1 ||
    values[1] < 1 ||
    !date.sortval
  ) {
    return null
  }
  const [year, month, day] = gregorianYmd(date.sortval);
  return {
    month,
    day,
    year: values[2] ? year : null,
  }
}

function personName(person = {}) {
  return (
    [person.name_given, person.name_surname, person.name_suffix]
      .filter(Boolean)
      .join(' ') ||
    person.gramps_id ||
    ''
  )
}

function familyName(family = {}) {
  const father = personName(family.father);
  const mother = personName(family.mother);
  return (
    [father, mother].filter(Boolean).join(' & ') ||
    family.family_surname ||
    family.gramps_id ||
    ''
  )
}

function isPrimaryRole(role, objectType, translate) {
  const expected = objectType === 'family' ? 'Family' : 'Primary';
  return role === expected || role === translate(expected)
}

function participantRecords(event, translate) {
  const profile = event.profile?.participants ?? {};
  const people = (profile.people ?? [])
    .filter(({role}) => isPrimaryRole(role, 'person', translate))
    .map(({person}) => ({
      object_type: 'person',
      gramps_id: person?.gramps_id,
      name: personName(person),
    }));
  const families = (profile.families ?? [])
    .filter(({role}) => isPrimaryRole(role, 'family', translate))
    .map(({family}) => ({
      object_type: 'family',
      gramps_id: family?.gramps_id,
      name: familyName(family),
    }));
  return [...people, ...families].filter(item => item.name)
}

function isMilestone(anniversary) {
  return anniversary !== null && anniversary > 0 && anniversary % 25 === 0
}

function buildAnniversaryOccurrences({
  events,
  start,
  end,
  translate = value => value,
}) {
  const startYear = dateParts$1(start)[0];
  const endYear = dateParts$1(end)[0];
  const [startMonth, startDay] = dateParts$1(start).slice(1);
  const [endMonth, endDay] = dateParts$1(end).slice(1);
  const rangeStart = new Date(startYear, startMonth - 1, startDay);
  const rangeEnd = new Date(endYear, endMonth - 1, endDay);
  const occurrences = [];

  for (const event of events) {
    const date = exactGregorianDate(event.date);
    if (!date) continue
    const participants = participantRecords(event, translate);

    for (let year = startYear; year <= endYear; year += 1) {
      if (date.year !== null && year < date.year) continue
      const lastDay = new Date(year, date.month, 0).getDate();
      const occurrence = new Date(
        year,
        date.month - 1,
        Math.min(date.day, lastDay)
      );
      if (occurrence < rangeStart || occurrence > rangeEnd) continue
      const anniversary = date.year === null ? null : year - date.year;
      occurrences.push({
        anniversary,
        event,
        event_date: event.profile?.date || '',
        occurrence_date: isoDate(occurrence),
        participants,
        type: event.profile?.type || event.type || '',
      });
    }
  }

  return occurrences.sort(
    (left, right) =>
      left.occurrence_date.localeCompare(right.occurrence_date) ||
      String(left.event.handle || left.event.gramps_id || '').localeCompare(
        String(right.event.handle || right.event.gramps_id || '')
      )
  )
}

const PAGE_SIZE = 500;

function dateParts(value) {
  return value.split('-').map(Number)
}

function dateObject(value) {
  const [year, month, day] = dateParts(value);
  return new Date(year, month - 1, day)
}

function formatDate(value, locale, options = {day: 'numeric', month: 'long'}) {
  return new Intl.DateTimeFormat(locale, options).format(dateObject(value))
}

function formatRange(start, end, locale) {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).formatRange(dateObject(start), dateObject(end))
}

function formatRelativeDate(value, locale) {
  const target = dateObject(value);
  const today = new Date();
  const todayStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );
  const days = Math.round((target.getTime() - todayStart.getTime()) / 86400000);
  return new Intl.RelativeTimeFormat(locale, {numeric: 'auto'}).format(
    days,
    'day'
  )
}

function participantUrl(participant) {
  if (!participant?.gramps_id) return null
  return `/${participant.object_type}/${encodeURIComponent(
    participant.gramps_id
  )}`
}

class AnniversariesCalendar extends GrampsjsPluginMixin(i) {
  static get properties() {
    return {
      ...super.properties,
      active: {type: Boolean},
      _data: {state: true},
      _end: {state: true},
      _error: {state: true},
      _hasLoaded: {state: true},
      _loading: {state: true},
      _mode: {state: true},
      _start: {state: true},
    }
  }

  static get styles() {
    return i$3`
      :host {
        display: block;
        box-sizing: border-box;
        padding: 28px clamp(16px, 3vw, 48px);
        color: var(--md-sys-color-on-background);
      }

      .header,
      .range,
      .view-toggle {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .view-toggle md-outlined-button[aria-pressed='true'] {
        background: var(--md-sys-color-secondary-container);
        color: var(--md-sys-color-on-secondary-container);
      }

      .header {
        justify-content: space-between;
        flex-wrap: wrap;
        margin-bottom: 20px;
      }

      h1 {
        margin: 0;
        font-size: clamp(1.7rem, 3vw, 2.2rem);
        font-weight: 400;
      }

      .range {
        justify-content: center;
        margin: 0 0 18px;
        min-height: 48px;
      }

      .range-label {
        min-width: 230px;
        text-align: center;
        font-weight: 500;
      }

      .event-list {
        display: grid;
        gap: 8px;
      }

      .event-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 12px;
        align-items: center;
        padding: 14px 16px;
        border-radius: 12px;
        background: var(--md-sys-color-surface-container-low);
        border: 1px solid transparent;
      }

      .event-row.milestone {
        background: color-mix(
          in srgb,
          var(--md-sys-color-primary) 7%,
          var(--md-sys-color-surface)
        );
        border-color: color-mix(
          in srgb,
          var(--md-sys-color-primary) 20%,
          transparent
        );
      }

      .event-title {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: baseline;
      }

      .event-type {
        color: var(--md-sys-color-primary);
        font-weight: 600;
      }

      .participants {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }

      .participants a,
      .calendar-event a {
        color: var(--md-sys-color-primary);
        text-decoration: none;
      }

      .participants a:hover,
      .participants a:focus-visible,
      .calendar-event a:hover,
      .calendar-event a:focus-visible {
        text-decoration: underline;
      }

      .event-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 18px;
        margin-top: 6px;
        color: var(--md-sys-color-on-surface-variant);
        font-size: 0.9rem;
      }

      .anniversary-count {
        white-space: nowrap;
        color: var(--md-sys-color-on-surface-variant);
        font-size: 0.9rem;
      }

      .calendar-scroll {
        overflow-x: auto;
      }

      .month-grid {
        display: flex;
        flex-direction: column;
        min-width: 620px;
        border-top: 1px solid var(--md-sys-color-outline-variant);
        border-left: 1px solid var(--md-sys-color-outline-variant);
      }

      .week-row {
        display: grid;
        grid-template-columns: repeat(7, minmax(88px, 1fr));
      }

      .weekday,
      .day {
        min-height: 112px;
        padding: 6px;
        border-right: 1px solid var(--md-sys-color-outline-variant);
        border-bottom: 1px solid var(--md-sys-color-outline-variant);
      }

      .weekday {
        min-height: auto;
        font-size: 0.85rem;
        font-weight: 600;
      }

      .day.today {
        background: color-mix(
          in srgb,
          var(--md-sys-color-primary) 8%,
          var(--md-sys-color-surface)
        );
      }

      .day.past .day-number {
        opacity: 0.62;
      }

      .day-number {
        color: var(--md-sys-color-on-surface-variant);
        font-size: 0.85rem;
      }

      .month-marker {
        margin-left: 4px;
        font-size: 0.7rem;
        text-transform: uppercase;
      }

      .calendar-event {
        display: block;
        overflow: hidden;
        margin-top: 5px;
        padding: 3px 5px;
        border-radius: 4px;
        background: color-mix(
          in srgb,
          var(--md-sys-color-primary) 10%,
          var(--md-sys-color-surface)
        );
        font-size: 0.78rem;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .calendar-event.milestone {
        background: color-mix(
          in srgb,
          var(--md-sys-color-primary) 18%,
          var(--md-sys-color-surface)
        );
        font-weight: 600;
      }

      .status {
        padding: 20px 4px;
        color: var(--md-sys-color-on-surface-variant);
      }

      .error {
        color: var(--md-sys-color-error);
      }

      @media (max-width: 600px) {
        :host {
          padding: 18px 12px;
        }

        .range-label {
          min-width: 0;
          flex: 1;
        }

        .event-row {
          grid-template-columns: minmax(0, 1fr);
        }

        .anniversary-count {
          text-align: right;
        }
      }
    `
  }

  static get translations() {
    return translations
  }

  constructor() {
    super();
    const range = fourWeekRange();
    this.active = false;
    this._data = [];
    this._end = range.end;
    this._error = '';
    this._hasLoaded = false;
    this._loading = false;
    this._mode = 'list';
    this._requestSequence = 0;
    this._start = range.start;
    this._currentWindow = true;
    this._lastRefreshDay = isoDate(new Date());
    this._stale = false;
    this._refreshTimer = null;
    this._loadPending = false;
    this._dateTimer = null;
  }

  connectedCallback() {
    super.connectedCallback();
    this._onVisibility = () => {
      if (!document.hidden) this._handleDateChange();
    };
    this._onDatabaseChange = () => this._queueReload();
    document.addEventListener('visibilitychange', this._onVisibility);
    window.addEventListener('db:changed', this._onDatabaseChange);
    this._handleDateChange();
    this._scheduleDateRefresh();
  }

  disconnectedCallback() {
    document.removeEventListener('visibilitychange', this._onVisibility);
    window.removeEventListener('db:changed', this._onDatabaseChange);
    clearTimeout(this._refreshTimer);
    clearTimeout(this._dateTimer);
    this._refreshTimer = null;
    this._dateTimer = null;
    this._loadPending = false;
    super.disconnectedCallback();
  }

  updated() {
    if (this.active && (!this._hasLoaded || this._stale) && !this._loadPending) {
      this._stale = false;
      this._load();
    }
  }

  _locale() {
    return this.appState?.i18n?.lang || 'en'
  }

  _handleDateChange() {
    const today = isoDate(new Date());
    if (today === this._lastRefreshDay) return
    this._lastRefreshDay = today;
    if (this._currentWindow) {
      const current = fourWeekRange();
      this._start = current.start;
      this._end = current.end;
    }
    this._queueReload();
  }

  _scheduleDateRefresh() {
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    this._dateTimer = setTimeout(() => {
      this._handleDateChange();
      this._scheduleDateRefresh();
    }, midnight.getTime() - now.getTime());
  }

  _queueReload() {
    this._stale = true;
    if (!this.active || this._loadPending) return
    this._loadPending = true;
    this._refreshTimer = setTimeout(() => {
      this._refreshTimer = null;
      this._loadPending = false;
      if (this.active) {
        this._stale = false;
        this._load();
      }
    }, 0);
  }

  _setPeriod(amount) {
    const next = shiftFourWeeks(this._start, amount);
    this._start = next.start;
    this._end = next.end;
    this._currentWindow = next.start === fourWeekRange().start;
    this._queueReload();
  }

  _navigate(event, path) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault();
    fireEvent(this, 'nav', {path: path.replace(/^\//, '')});
  }

  _participantLink(participant) {
    const url = participantUrl(participant);
    return url
      ? b`<a href=${url} @click=${event => this._navigate(event, url)}
          >${participant.name}</a
        >`
      : participant.name
  }

  _renderListItem(item) {
    const names = item.participants.length
      ? b`<span class="participants">
          ${item.participants.map(
            (participant, index) => b`
              ${index ? b`, ` : A}${this._participantLink(participant)}
            `
          )}
        </span>`
      : A;
    const count =
      item.anniversary === null ? '' : this._('%s years', item.anniversary);
    return b`
      <article class="event-row ${isMilestone(item.anniversary) ? 'milestone' : ''}">
        <div>
          <div class="event-title">
            <span class="event-type">${item.type}</span>
            ${names}
          </div>
          <div class="event-meta">
            <span>${this._('Recorded date')}: ${item.event_date || this._('Unknown')}</span>
            <span>${this._('Occurrence')}: ${formatDate(item.occurrence_date, this._locale())}</span>
            <span>${formatRelativeDate(item.occurrence_date, this._locale())}</span>
          </div>
        </div>
        <span class="anniversary-count">${count}</span>
      </article>
    `
  }

  _renderCalendar() {
    const dates = rangeDates(this._start, this._end);
    const weeks = Array.from({length: Math.ceil(dates.length / 7)}, (_, index) =>
      dates.slice(index * 7, index * 7 + 7)
    );
    const byDate = new Map();
    for (const item of this._data) {
      const items = byDate.get(item.occurrence_date) || [];
      items.push(item);
      byDate.set(item.occurrence_date, items);
    }
    const locale = this._locale();
    const weekStart = dateObject('2024-01-01');
    const weekdays = Array.from({length: 7}, (_, index) =>
      new Intl.DateTimeFormat(locale, {weekday: 'short'}).format(
        new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + index)
      )
    );
    const today = isoDate(new Date());
    return b`
      <div class="calendar-scroll">
        <div class="month-grid" role="table" aria-label=${this._('Four-week calendar')}>
          <div class="week-row" role="row">
            ${weekdays.map(day => b`<div class="weekday" role="columnheader">${day}</div>`)}
          </div>
          ${weeks.map(week => b`
            <div class="week-row" role="row">
              ${week.map(date => {
                const dayItems = byDate.get(date) || [];
                const day = Number(dateParts(date)[2]);
                Number(dateParts(date)[1]);
                const monthChanged =
                  date === this._start || Number(dateParts(date)[2]) === 1;
                return b`
                  <div class="day ${date === today ? 'today' : ''} ${date < today ? 'past' : ''}" role="cell">
                    <span class="day-number">
                      ${day}
                      ${monthChanged
                        ? b`<span class="month-marker">${formatDate(date, locale, {month: 'short'})}</span>`
                        : A}
                    </span>
                    ${dayItems.map(item => {
                      const first = item.participants.find(participant =>
                        participantUrl(participant)
                      );
                      const url = first ? participantUrl(first) : null;
                      const label = [item.type, item.participants.map(p => p.name).join(', ')]
                        .filter(Boolean)
                        .join(' - ');
                      return b`
                        <span class="calendar-event ${isMilestone(item.anniversary) ? 'milestone' : ''}">
                          ${url
                            ? b`<a href=${url} @click=${event => this._navigate(event, url)}>${label}</a>`
                            : label}
                        </span>
                      `
                    })}
                  </div>
                `
              })}
            </div>
          `)}
        </div>
      </div>
    `
  }

  _renderContent() {
    if (this._loading || !this._hasLoaded) {
      return b`<div class="status" role="status"><md-circular-progress indeterminate></md-circular-progress> ${this._('Loading anniversaries...')}</div>`
    }
    if (this._error) {
      return b`
        <div class="status error" role="alert">
          <span>${this._('Unable to load anniversaries.')}</span>
          <md-filled-button @click=${() => this._load()}>${this._('Retry')}</md-filled-button>
        </div>
      `
    }
    if (!this._data.length) {
      return b`<p class="status">${this._('No anniversaries in this period.')}</p>`
    }
    return this._mode === 'list'
      ? b`<div class="event-list">${this._data.map(item => this._renderListItem(item))}</div>`
      : this._renderCalendar()
  }

  render() {
    if (!this.active) return A
    const locale = this._locale();
    return b`
      <main>
        <div class="header">
          <h1>${this._('Anniversaries')}</h1>
          <div class="view-toggle" role="group" aria-label=${this._('View')}>
            <md-outlined-button
              aria-label=${this._('List view')}
              title=${this._('List view')}
              aria-pressed=${this._mode === 'list'}
              @click=${() => (this._mode = 'list')}
            ><grampsjs-icon slot="icon" path=${mdiViewList}></grampsjs-icon>${this._('List view')}</md-outlined-button>
            <md-outlined-button
              aria-label=${this._('Calendar view')}
              title=${this._('Calendar view')}
              aria-pressed=${this._mode === 'calendar'}
              @click=${() => (this._mode = 'calendar')}
            ><grampsjs-icon slot="icon" path=${mdiViewGrid}></grampsjs-icon>${this._('Calendar view')}</md-outlined-button>
          </div>
        </div>
        <nav class="range" aria-label=${this._('Four-week navigation')}>
          <md-icon-button
            aria-label=${this._('Previous four weeks')}
            title=${this._('Previous four weeks')}
            @click=${() => this._setPeriod(-1)}
          ><grampsjs-icon slot="icon" path=${mdiChevronLeft}></grampsjs-icon></md-icon-button>
          <span class="range-label">${formatRange(this._start, this._end, locale)}</span>
          <md-icon-button
            aria-label=${this._('Next four weeks')}
            title=${this._('Next four weeks')}
            @click=${() => this._setPeriod(1)}
          ><grampsjs-icon slot="icon" path=${mdiChevronRight}></grampsjs-icon></md-icon-button>
        </nav>
        ${this._renderContent()}
      </main>
    `
  }

  async _fetchPages(params, requestId) {
    const result = [];
    for (let page = 1; ; page += 1) {
      const query = new URLSearchParams({...params, page: String(page)});
      const response = await this.appState.apiGet(`/api/events/?${query}`);
      if (requestId !== this._requestSequence) return []
      if (!response || response.error) {
        throw new Error(response?.error || this._('Error'))
      }
      const pageItems = Array.isArray(response.data) ? response.data : [];
      result.push(...pageItems);
      const total = Number(response.total_count);
      if (
        pageItems.length < PAGE_SIZE ||
        (Number.isFinite(total) && result.length >= total)
      ) {
        return result
      }
    }
  }

  async _fetchEvents(requestId) {
    const months = [
      ...new Set(rangeDates(this._start, this._end).map(date => dateParts(date)[1])),
    ];
    const locale = this._locale();
    const results = await Promise.all(
      months.map(month =>
        this._fetchPages(
          buildEventQuery(month, locale, PAGE_SIZE),
          requestId
        )
      )
    );
    if (requestId !== this._requestSequence) return []
    const byHandle = new Map();
    for (const event of results.flat()) {
      if (event.handle) byHandle.set(event.handle, event);
    }
    return [...byHandle.values()]
  }

  async _load() {
    const requestId = ++this._requestSequence;
    this._loading = true;
    this._error = '';
    this._hasLoaded = true;
    try {
      const events = await this._fetchEvents(requestId);
      if (requestId !== this._requestSequence) return
      this._data = buildAnniversaryOccurrences({
        events,
        start: this._start,
        end: this._end,
        translate: value => this._(value),
      });
    } catch (error) {
      if (requestId === this._requestSequence) {
        this._data = [];
        this._error = error.message || this._('Error');
      }
    } finally {
      if (requestId === this._requestSequence) this._loading = false;
    }
  }
}

async function register(host) {
  window.customElements.define('anniversaries-calendar', AnniversariesCalendar);
  await host.ready();
  host.registerTranslations(translations);
  host.registerView({
    name: 'overview',
    tag: 'anniversaries-calendar',
    title: 'Anniversaries',
    icon: mdiCalendarMonth,
  });
}

export { register };
