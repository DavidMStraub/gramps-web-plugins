var translations = {"de":{"Historical gazetteer (GOV)":"Historisches Ortsverzeichnis (GOV)","Link this place to its GOV entry to see its historical names and administrative divisions.":"Verknüpfen Sie diesen Ort mit seinem GOV-Eintrag, um historische Namen und Verwaltungszugehörigkeiten zu sehen.","Name, GOV ID or GOV link":"Name, GOV-Kennung oder GOV-Link","Search GOV":"In GOV suchen","The search sends this text to gov.genealogy.net.":"Bei der Suche wird dieser Text an gov.genealogy.net gesendet.","GOV has no entry with this name.":"GOV hat keinen Eintrag mit diesem Namen.","GOV has no entry with this ID.":"GOV hat keinen Eintrag mit dieser Kennung.","GOV cannot be reached at the moment.":"GOV ist derzeit nicht erreichbar.","Some data from GOV could not be loaded.":"Einige Daten aus GOV konnten nicht geladen werden.","Loading data from GOV":"Daten werden aus GOV geladen","Try again":"Erneut versuchen","Places (%s)":"Orte (%s)","All types (%s)":"Alle Arten (%s)","Show more":"Mehr anzeigen","No position in GOV":"Keine Position in GOV","%s m away":"%s m entfernt","%s km away":"%s km entfernt","Open in GOV":"In GOV öffnen","Link":"Verknüpfen","Remove link":"Verknüpfung entfernen","Data: GOV, Verein für Computergenealogie (CompGen)":"Daten: GOV, Verein für Computergenealogie (CompGen)","Year":"Jahr","Belongs to":"Zugehörigkeit","Administration":"Verwaltung","Church":"Kirche","Court":"Gericht","Other":"Sonstige","GOV has no information for the year %s.":"GOV hat keine Angaben für das Jahr %s.","undated":"undatiert","since %s":"seit %s","until %s":"bis %s","Show %s":"%s anzeigen","Names":"Namen","Type":"Art","Coordinates":"Koordinaten","Population":"Einwohner","Show all %s figures":"Alle %s Angaben anzeigen","Add":"Hinzufügen","Replace":"Ersetzen","In Gramps":"In Gramps vorhanden","“%s” in Gramps":"In Gramps „%s“","Currently “%s”":"Derzeit „%s“","No coordinates in Gramps yet":"Noch keine Koordinaten in Gramps","%s m from the coordinates in Gramps":"%s m von den Koordinaten in Gramps entfernt","%s km from the coordinates in Gramps":"%s km von den Koordinaten in Gramps entfernt","Replace the place type?":"Art des Ortes ersetzen?","The type changes from “%s” to “%s”.":"Die Art ändert sich von „%s“ zu „%s“.","Replace the coordinates?":"Koordinaten ersetzen?","The coordinates change from %s to %s.":"Die Koordinaten ändern sich von %s zu %s.","Remove the link to GOV?":"Verknüpfung mit GOV entfernen?","Only the link is removed. Names, type and coordinates of the place stay as they are.":"Nur die Verknüpfung wird entfernt. Namen, Art und Koordinaten des Ortes bleiben unverändert.","The place was changed in the meantime. Please check it and try again.":"Der Ort wurde inzwischen geändert. Bitte prüfen Sie ihn und versuchen Sie es erneut.","Cancel":"Abbrechen"}};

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
var mdiCheck = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";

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
Dates of GOV properties and relations. They come as a `timespan` of Julian
days with a precision, or as `year`, `beginYear` and `endYear`; many have none.
*/

const UNIX_EPOCH_JD = 2440588;
const MS_PER_DAY = 86400000;

// GOV's precisions; days are 2
const PRECISION_YEAR = 0;
const PRECISION_MONTH = 1;

// Gramps' date modifiers
const MOD_NONE = 0;
const MOD_SPAN = 5;
const MOD_FROM = 7;
const MOD_TO = 8;

// {year, month, day}, where unknown months and days are 0 as in Gramps
function fromJulianDay({jd, precision}) {
  const date = new Date((jd - UNIX_EPOCH_JD) * MS_PER_DAY);
  return {
    year: date.getUTCFullYear(),
    month: precision === PRECISION_YEAR ? 0 : date.getUTCMonth() + 1,
    day:
      precision === PRECISION_YEAR || precision === PRECISION_MONTH
        ? 0
        : date.getUTCDate(),
  }
}

const fromYear = year => ({year, month: 0, day: 0});

// {begin, end}, each null if unknown
function getSpan(item) {
  const {timespan, year, beginYear, endYear} = item;
  if (timespan?.begin || timespan?.end) {
    return {
      begin: timespan.begin ? fromJulianDay(timespan.begin) : null,
      end: timespan.end ? fromJulianDay(timespan.end) : null,
    }
  }
  if (year != null) {
    return {begin: fromYear(year), end: fromYear(year)}
  }
  return {
    begin: beginYear != null ? fromYear(beginYear) : null,
    end: endYear != null ? fromYear(endYear) : null,
  }
}

function isDated(item) {
  const {begin, end} = getSpan(item);
  return begin !== null || end !== null
}

// Whether something held at some point in the year. Undated things do.
function holdsIn(item, year) {
  const {begin, end} = getSpan(item);
  return (!begin || begin.year <= year) && (!end || year <= end.year)
}

// The year closest to `year` in which a dated item held
function closestYear(item, year) {
  const {begin, end} = getSpan(item);
  if (begin && year < begin.year) return begin.year
  if (end && year > end.year) return end.year
  return year
}

// The period in years, translated with `_`; '' if undated
function formatPeriod(item, _) {
  const {begin, end} = getSpan(item);
  if (!begin && !end) return ''
  if (!end) return _('since %s', begin.year)
  if (!begin) return _('until %s', end.year)
  return begin.year === end.year
    ? `${begin.year}`
    : `${begin.year}–${end.year}`
}

const dateval = ({day, month, year}) => [day, month, year, false];

// The date as Gramps stores it, or null if undated
function toGrampsDate(item) {
  const {begin, end} = getSpan(item);
  if (!begin && !end) return null
  const date = {
    _class: 'Date',
    calendar: 0,
    modifier: MOD_NONE,
    quality: 0,
    dateval: dateval(begin ?? end),
    sortval: 0,
  };
  if (!end) return {...date, modifier: MOD_FROM}
  if (!begin) return {...date, modifier: MOD_TO}
  const isSame = `${dateval(begin)}` === `${dateval(end)}`;
  return isSame
    ? date
    : {
        ...date,
        modifier: MOD_SPAN,
        dateval: [...dateval(begin), ...dateval(end)],
      }
}

/*
Access to the GOV API and to links to GOV
*/

const HOST = 'https://gov.genealogy.net';
const TIMEOUT = 30000;
const MAX_REQUESTS = 6;

class NotFoundError extends Error {}

const getGovUrl = id => `${HOST}/item/show/${encodeURIComponent(id)}`;

// GOV IDs look like SCHERGJO71NH, KLEERG_O8251, adm_131057 or object_1187745
const looksLikeId = text => /^(?=.*\d)[\w-]{8,}$/.test(text);

function idFromUrl(text) {
  const match =
    /^(?:https?:\/\/)?gov\.genealogy\.net\/(item\/show\/|semanticWeb\/about\/)?([^/?#\s]+)\/?(?:[?#].*)?$/i.exec(
      `${text ?? ''}`.trim()
    );
  if (!match) return ''
  let id;
  try {
    id = decodeURIComponent(match[2]);
  } catch {
    return ''
  }
  return match[1] || looksLikeId(id) ? id : ''
}

// The ID in what the user typed: an ID or a link; '' if it is a name
function parseGovId(text) {
  const trimmed = text.trim();
  return idFromUrl(trimmed) || (looksLikeId(trimmed) ? trimmed : '')
}

// The GOV ID a Gramps place is linked to, or ''
function getLinkedId(place) {
  for (const {path} of place?.urls ?? []) {
    const id = idFromUrl(path);
    if (id) return id
  }
  return ''
}

const isLinkTo = (url, id) => idFromUrl(url.path) === id;

let running = 0;
const waiting = [];

async function limited(task) {
  if (running >= MAX_REQUESTS) {
    await new Promise(resolve => {
      waiting.push(resolve);
    });
  } else {
    running += 1;
  }
  try {
    return await task()
  } finally {
    // the place passes on to the next request, if there is one
    const next = waiting.shift();
    if (next) next();
    else running -= 1;
  }
}

async function request(path, params) {
  const response = await fetch(
    `${HOST}/api/${path}?${new URLSearchParams(params)}`,
    {signal: AbortSignal.timeout(TIMEOUT)}
  );
  if (response.status === 404) {
    throw new NotFoundError(path)
  }
  if (!response.ok) {
    throw new Error(`GOV: ${response.status}`)
  }
  return response.json()
}

const objects = new Map();

// Objects are kept until the page is reloaded; failed requests are not
function getObject(id) {
  if (!objects.has(id)) {
    const promise = limited(() => request('getObject', {itemId: id}));
    objects.set(id, promise);
    promise.catch(() => objects.delete(id));
  }
  return objects.get(id)
}

const searchByName = name =>
  limited(() => request('searchByNameAndType', {placename: name}));

var types = {
	"1": {
	groups: [
		1,
		30
	],
	labels: {
		de: "Amt (Verwaltung)"
	}
},
	"2": {
	groups: [
		1,
		30
	],
	labels: {
		de: "Amtsbezirk"
	}
},
	"3": {
	groups: [
		6
	],
	labels: {
		en: "Magistrates' Court",
		de: "Amtsgericht",
		ru: "участковый суд"
	}
},
	"4": {
	groups: [
		1,
		31
	],
	labels: {
		nl: "buurschap",
		de: "Bauerschaft"
	}
},
	"5": {
	groups: [
		1,
		28
	],
	labels: {
		en: "district",
		de: "Bezirk",
		ru: "округ"
	}
},
	"6": {
	groups: [
		3
	],
	labels: {
		en: "diocese",
		pl: "biskupstwo",
		fr: "diocèse",
		de: "Bistum",
		nl: "bisdom",
		ru: "епископство",
		da: "stift"
	}
},
	"7": {
	groups: [
		1,
		27
	],
	labels: {
		en: "federal state",
		cs: "spolková země",
		de: "Bundesland",
		pl: "kraj związkowych",
		ru: "федеральная земля"
	}
},
	"8": {
	groups: [
		8
	],
	labels: {
		cs: "hrad",
		en: "castle",
		pl: "zamek (warowny)",
		fr: "château",
		de: "Burg",
		nl: "kasteel",
		ru: "замок"
	}
},
	"9": {
	groups: [
		3
	],
	labels: {
		cs: "děkanát",
		en: "deanery",
		pl: "Dekanat",
		de: "Dekanat",
		nl: "dekanaat",
		ru: "деканат"
	}
},
	"10": {
	groups: [
		1,
		28
	],
	labels: {
		de: "Departement",
		nl: "departement",
		fr: "département"
	}
},
	"11": {
	groups: [
		3
	],
	labels: {
		cs: "Diecéze",
		en: "diocese",
		de: "Diözese",
		pl: "Diecezja",
		ru: "Диоцез"
	}
},
	"12": {
	groups: [
		3
	],
	labels: {
		de: "Dompfarrei"
	}
},
	"13": {
	groups: [
		3
	],
	labels: {
		en: "filial church",
		de: "Filiale",
		ru: "отделение"
	}
},
	"14": {
	groups: [
		1,
		31
	],
	labels: {
		cs: "městyse",
		de: "Flecken (Gebietskörperschaft)",
		ru: "местечко"
	}
},
	"15": {
	groups: [
		10
	],
	labels: {
		en: "field name",
		de: "Flurname",
		ru: "микротопоним"
	}
},
	"16": {
	groups: [
		1,
		27
	],
	labels: {
		en: "free state",
		cs: "nezávislý stát",
		de: "Freistaat"
	}
},
	"17": {
	groups: [
		8
	],
	labels: {
		en: "building",
		de: "Gebäude",
		pl: "budynek",
		ru: "здание"
	}
},
	"18": {
	groups: [
		1,
		31
	],
	labels: {
		en: "municipality",
		cs: "obec",
		pl: "gmina",
		de: "Gemeinde",
		nl: "gemeente",
		ru: "община"
	}
},
	"19": {
	groups: [
		6
	],
	labels: {
		cs: "soudní okres",
		de: "Gerichtsbezirk"
	}
},
	"20": {
	groups: [
		1
	],
	labels: {
		cs: "hrabství",
		en: "countship",
		de: "Grafschaft",
		pl: "hrabstwo",
		ru: "графство"
	}
},
	"21": {
	groups: [
		8
	],
	labels: {
		en: "manor (building)",
		de: "Gut (Gebäude)"
	}
},
	"22": {
	groups: [
		1
	],
	labels: {
		en: "dominion",
		de: "Herrschaft",
		ru: "доминион"
	}
},
	"23": {
	groups: [
		1
	],
	labels: {
		cs: "vévodství",
		en: "duchy",
		fr: "duché",
		de: "Herzogtum",
		nl: "hertogdom",
		ru: "герцогство"
	}
},
	"24": {
	groups: [
		8
	],
	labels: {
		en: "Farm",
		lt: "viensėdis",
		de: "Hof",
		pl: "dwór",
		ru: "двор"
	}
},
	"25": {
	groups: [
		1,
		27
	],
	labels: {
		it: "cantone di",
		en: "canton",
		de: "Kanton",
		ru: "кантон",
		fr: "canton de"
	}
},
	"26": {
	groups: [
		3
	],
	labels: {
		en: "church",
		de: "Kirche",
		nl: "kerk",
		ru: "церковь",
		fr: "église"
	}
},
	"27": {
	groups: [
		3
	],
	labels: {
		de: "Kirchenkreis"
	}
},
	"28": {
	groups: [
		3
	],
	labels: {
		de: "Kirchenprovinz"
	}
},
	"29": {
	groups: [
		3
	],
	labels: {
		en: "parish",
		de: "Kirchspiel",
		pl: "parafia",
		ru: "церковный приход",
		da: "sogn"
	}
},
	"30": {
	groups: [
		3,
		8
	],
	labels: {
		cs: "klášter",
		en: "monastery (building)",
		pl: "klasztor",
		de: "Kloster (Gebäude)",
		nl: "klooster (opstal)",
		ru: "монастырь"
	}
},
	"31": {
	groups: [
		1,
		26,
		27
	],
	labels: {
		el: "βασίλειο",
		en: "kingdom",
		nl: "koninkrijk",
		es: "reino",
		it: "regno",
		de: "Königreich",
		fr: "royaume",
		ru: "королевство"
	}
},
	"32": {
	groups: [
		1,
		29
	],
	labels: {
		en: "county (generic)",
		cs: "okres",
		de: "Kreis",
		pl: "powiat"
	}
},
	"33": {
	groups: [
		1,
		27
	],
	labels: {
		en: "electorate",
		de: "Kurfürstentum",
		ru: "курфюршество"
	}
},
	"34": {
	groups: [
		1,
		27
	],
	labels: {
		en: "state",
		de: "Land",
		ru: "страна"
	}
},
	"35": {
	groups: [
		3
	],
	labels: {
		en: "national church",
		de: "Landeskirche",
		ru: "церковь федеральной земли"
	}
},
	"36": {
	groups: [
		1,
		29
	],
	labels: {
		en: "rural county (rural)",
		de: "Landkreis",
		pl: "powiat ziemski",
		ru: "сельский район"
	}
},
	"37": {
	groups: [
		1,
		29
	],
	labels: {
		de: "Oberamt"
	}
},
	"38": {
	groups: [
		1
	],
	labels: {
		fr: "oblast",
		bg: "област",
		de: "Oblast",
		ru: "область",
		en: "oblast",
		uk: "область",
		pl: "obwód"
	}
},
	"39": {
	groups: [
		8
	],
	labels: {
		en: "place",
		de: "Ort",
		pl: "miejscowość",
		ru: "местность"
	}
},
	"40": {
	groups: [
		8
	],
	labels: {
		en: "part of place",
		de: "Ortsteil",
		pl: "część miejscowości",
		ru: "часть местности"
	}
},
	"41": {
	groups: [
		3
	],
	labels: {
		de: "Pfarr-Rektorat"
	}
},
	"42": {
	groups: [
		3
	],
	labels: {
		en: "parish",
		de: "Pfarrei",
		ru: "(церковный) приход"
	}
},
	"43": {
	groups: [
		3
	],
	labels: {
		de: "Pfarrkuratie"
	}
},
	"44": {
	groups: [
		3
	],
	labels: {
		de: "Pfarrverband"
	}
},
	"45": {
	groups: [
		1,
		27,
		28
	],
	labels: {
		cs: "provincie",
		fr: "province",
		de: "Provinz",
		nl: "provincie",
		en: "province",
		ru: "провинция"
	}
},
	"46": {
	groups: [
		1,
		28
	],
	labels: {
		en: "administrative district",
		de: "Regierungsbezirk",
		ru: "административный округ"
	}
},
	"47": {
	groups: [
		4
	],
	labels: {
		en: "historical region",
		de: "Landschaft (Region)",
		pl: "dzielnica historyczna"
	}
},
	"48": {
	groups: [
		1,
		30
	],
	labels: {
		de: "Samtgemeinde"
	}
},
	"49": {
	groups: [
		3
	],
	labels: {
		en: "sprengel",
		de: "Sprengel",
		ru: "церковный приход"
	}
},
	"50": {
	groups: [
		1,
		26
	],
	labels: {
		cs: "stát",
		en: "country",
		de: "Staat",
		pl: "państwo",
		ru: "государство"
	}
},
	"51": {
	groups: [
		8
	],
	labels: {
		fr: "ville",
		ru: "город",
		de: "Stadt (Siedlung)",
		en: "town",
		cs: "město",
		da: "by",
		nl: "stad",
		it: "città"
	}
},
	"52": {
	groups: [
		1,
		32
	],
	labels: {
		en: "borough",
		de: "Stadtbezirk",
		ru: "городской район"
	}
},
	"53": {
	groups: [
		1,
		29
	],
	labels: {
		cs: "obvod města",
		en: "urban county (city)",
		de: "Stadtkreis",
		pl: "powiat grodzki",
		ru: "город окружного подчинения"
	}
},
	"54": {
	groups: [
		8
	],
	labels: {
		en: "part of town",
		cs: "městská část",
		pl: "dzielnica miasta",
		de: "Stadtteil",
		nl: "stadsdeel",
		ru: "часть города"
	}
},
	"55": {
	groups: [
		8
	],
	labels: {
		en: "village",
		cs: "vesnice",
		pl: "wieś",
		de: "Dorf",
		nl: "dorp",
		ru: "деревня, село"
	}
},
	"56": {
	groups: [
		1,
		26
	],
	labels: {
		en: "republic",
		pl: "rzeczpospolita",
		fr: "république",
		de: "Republik",
		nl: "republiek",
		ru: "республика"
	}
},
	"57": {
	groups: [
		1,
		29
	],
	labels: {
		de: "Amt (dänisches)",
		da: "amt"
	}
},
	"58": {
	groups: [
		1,
		27
	],
	labels: {
		en: "union republic",
		de: "Unionsrepublik",
		ru: "союзная республика"
	}
},
	"59": {
	groups: [
		1,
		27
	],
	labels: {
		en: "voivodship",
		de: "Wojewodschaft",
		pl: "województwo",
		ru: "воеводство"
	}
},
	"60": {
	groups: [
		1
	],
	labels: {
		en: "principality",
		cs: "knížectví",
		de: "Fürstentum",
		pl: "księstwo",
		ru: "княжество"
	}
},
	"61": {
	groups: [
		1
	],
	labels: {
		en: "grand duchy",
		cs: "velkovévodství",
		de: "Großherzogtum",
		pl: "wielkie księstwo",
		fr: "Grand-Duché"
	}
},
	"62": {
	groups: [
		1
	],
	labels: {
		en: "margravate",
		de: "Markgrafschaft"
	}
},
	"63": {
	groups: [
		1,
		29
	],
	labels: {
		en: "rayon",
		de: "Rayon",
		ru: "район"
	}
},
	"64": {
	groups: [
		8
	],
	labels: {
		de: "Vorwerk",
		pl: "folwark",
		ru: "фольварок"
	}
},
	"65": {
	groups: [
		8
	],
	labels: {
		de: "Pfarrdorf"
	}
},
	"66": {
	groups: [
		8
	],
	labels: {
		en: "village",
		de: "Kirchdorf",
		pl: "wieś kościelna",
		ru: "село с церковью"
	}
},
	"67": {
	groups: [
		8
	],
	labels: {
		en: "solitude",
		de: "Einöde",
		ru: "глухое место"
	}
},
	"68": {
	groups: [
		8
	],
	labels: {
		de: "Hauptort"
	}
},
	"69": {
	groups: [
		8
	],
	labels: {
		en: "hamlet",
		pl: "wólka",
		fr: "hameau",
		de: "Weiler",
		nl: "gehucht",
		ru: "крестьянская усадьба"
	}
},
	"70": {
	groups: [
		1,
		6
	],
	labels: {
		en: "bailiwick",
		de: "Vogtei"
	}
},
	"71": {
	groups: [
		1,
		26
	],
	labels: {
		en: "confederation",
		de: "Staatenbund",
		ru: "союз государств"
	}
},
	"72": {
	groups: [
		1,
		26
	],
	labels: {
		en: "people's republic",
		de: "Volksrepublik",
		pl: "Rzeczpospolita Ludowa",
		ru: "народная республика"
	}
},
	"73": {
	groups: [
		1
	],
	labels: {
		de: "Landdrostei"
	}
},
	"74": {
	groups: [
		13
	],
	labels: {
		en: "deprecated",
		de: "veraltet (Gut)"
	}
},
	"75": {
	groups: [
		1,
		29
	],
	labels: {
		de: "Güterdistrikt"
	}
},
	"76": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Adeliges Gut"
	}
},
	"77": {
	groups: [
		1
	],
	labels: {
		de: "Reichskreis"
	}
},
	"78": {
	groups: [
		1,
		29
	],
	labels: {
		en: "Amt (administrative division)",
		de: "Amt (kreisähnlich)",
		ru: "aмт"
	}
},
	"79": {
	groups: [
		1,
		6
	],
	labels: {
		en: "hundred",
		de: "Harde",
		nl: "herred",
		da: "herred"
	}
},
	"80": {
	groups: [
		1
	],
	labels: {
		de: "Landschaft (Verwaltung)"
	}
},
	"81": {
	groups: [
		1
	],
	labels: {
		en: "monastery",
		de: "Kloster (Gebiet)",
		ru: "монастырь"
	}
},
	"82": {
	groups: [
		1
	],
	labels: {
		de: "Domkapitel (Herrschaft)"
	}
},
	"83": {
	groups: [
		1,
		31
	],
	labels: {
		cs: "hanzovní město",
		en: "deprecated (was: Hanseatic city)",
		de: "veraltet (früher: Hansestadt)",
		ru: "ганзейский город"
	}
},
	"84": {
	groups: [
		1
	],
	labels: {
		de: "Kirchspielvogtei"
	}
},
	"85": {
	groups: [
		1,
		31
	],
	labels: {
		en: "rural municipality",
		de: "Landgemeinde",
		pl: "gmina wiejska",
		ru: "сельская община"
	}
},
	"86": {
	groups: [
		1
	],
	labels: {
		en: "part province",
		de: "Teilprovinz",
		ru: "часть провинции"
	}
},
	"87": {
	groups: [
		8
	],
	labels: {
		en: "mill",
		pl: "młyn",
		fr: "moulin",
		de: "Mühle",
		nl: "molen",
		ru: "мельница"
	}
},
	"88": {
	groups: [
		1,
		29
	],
	labels: {
		ro: "judeţ",
		de: "Judet"
	}
},
	"89": {
	groups: [
		10
	],
	labels: {
		fr: "cimetière",
		nl: "begraafplaats",
		en: "cemetery",
		cs: "hřbitov",
		ru: "кладбище",
		pl: "cmentarz",
		de: "Friedhof"
	}
},
	"90": {
	groups: [
		8
	],
	labels: {
		cs: "zaniklé sídlo",
		en: "abandoned place",
		de: "Wüstung",
		pl: "pustkowie"
	}
},
	"91": {
	groups: [
		3
	],
	labels: {
		de: "Bistumsregion"
	}
},
	"92": {
	groups: [
		3
	],
	labels: {
		de: "Kirchengemeinde"
	}
},
	"93": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Reichsstadt"
	}
},
	"94": {
	groups: [
		1,
		30
	],
	labels: {
		de: "Verwaltungsgemeinschaft"
	}
},
	"95": {
	groups: [
		1,
		31
	],
	labels: {
		en: "county-level city",
		de: "Kreisfreie Stadt"
	}
},
	"96": {
	groups: [
		3
	],
	labels: {
		cs: "arcibiskupství",
		en: "archbishopric",
		de: "Erzbistum",
		pl: "arcybiskupstwo",
		ru: "архиепископство"
	}
},
	"97": {
	groups: [
		1,
		30,
		31
	],
	labels: {
		de: "Bürgermeisterei",
		fr: "mairie"
	}
},
	"98": {
	groups: [
		13
	],
	labels: {
		de: "veraltet (Amtsgericht Gebäude)"
	}
},
	"99": {
	groups: [
		1,
		29
	],
	labels: {
		en: "captaincy",
		de: "Amtshauptmannschaft"
	}
},
	"100": {
	groups: [
		1,
		28
	],
	labels: {
		de: "Kreishauptmannschaft"
	}
},
	"101": {
	groups: [
		1,
		28
	],
	labels: {
		de: "Kreisdirektion"
	}
},
	"102": {
	groups: [
		8
	],
	labels: {
		cs: "lesovna",
		en: "forester's house",
		de: "Forsthaus",
		ru: "дом лесничево"
	}
},
	"103": {
	groups: [
		2
	],
	labels: {
		en: "civil registry",
		pl: "urząd stanu cywilnego",
		fr: "état civil",
		lt: "Civilinės metrikacijos įstaiga",
		de: "Standesamt",
		ru: "Отделы за́писей а́ктов гражда́нского состоя́ния"
	}
},
	"104": {
	groups: [
		13
	],
	labels: {
		de: "veraltet (Standesamt (Gebäude))"
	}
},
	"105": {
	groups: [
		6
	],
	labels: {
		de: "Landgericht"
	}
},
	"107": {
	groups: [
		4
	],
	labels: {
		fr: "île",
		nl: "eiland",
		de: "Insel",
		pl: "wyspa",
		ru: "остров",
		en: "island",
		cs: "ostrov",
		da: "Ø"
	}
},
	"108": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Gutsbezirk",
		pl: "obszar dworski"
	}
},
	"109": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Forstgutsbezirk"
	}
},
	"110": {
	groups: [
		1,
		29
	],
	labels: {
		en: "district office",
		de: "Bezirksamt"
	}
},
	"111": {
	groups: [
		8
	],
	labels: {
		cs: "zámek",
		de: "Schloss",
		pl: "zamek"
	}
},
	"112": {
	groups: [
		1
	],
	labels: {
		de: "Gespanschaft"
	}
},
	"113": {
	groups: [
		1
	],
	labels: {
		en: "comitatus",
		de: "Komitat",
		pl: "komitat",
		nl: "comitaat",
		hu: "Vármegye"
	}
},
	"114": {
	groups: [
		1,
		6
	],
	labels: {
		de: "Vest"
	}
},
	"115": {
	groups: [
		1
	],
	labels: {
		en: "forestry",
		lt: "girininkija",
		de: "Försterei",
		pl: "leśniczówka",
		ru: "лесничество"
	}
},
	"116": {
	groups: [
		1
	],
	labels: {
		de: "Oberförsterei"
	}
},
	"117": {
	groups: [
		1
	],
	labels: {
		de: "Unterförsterei"
	}
},
	"118": {
	groups: [
		8,
		9
	],
	labels: {
		fr: "Gare",
		ru: "железнодорожный вокзал",
		pl: "dworzec kolejowy",
		de: "Bahnhof",
		en: "train station",
		nl: "treinstation",
		cs: "nádraží"
	}
},
	"119": {
	groups: [
		9,
		10
	],
	labels: {
		en: "stop station",
		de: "Haltestelle",
		pl: "stacja (kolejowa)",
		ru: "станица"
	}
},
	"120": {
	groups: [
		8
	],
	labels: {
		en: "settlement",
		de: "Siedlung",
		pl: "osada",
		ru: "посёлок"
	}
},
	"121": {
	groups: [
		8
	],
	labels: {
		en: "colony",
		de: "Kolonie",
		pl: "kolonia",
		ru: "колония",
		fr: "colonie"
	}
},
	"122": {
	groups: [
		1,
		30
	],
	labels: {
		de: "Verbandsgemeinde"
	}
},
	"124": {
	groups: [
		3
	],
	labels: {
		en: "Abbey",
		de: "Abtei",
		nl: "Abdij",
		ru: "Аббатство",
		fr: "Abbaye"
	}
},
	"125": {
	groups: [
		1
	],
	labels: {
		en: "imperial abbey",
		de: "Reichsabtei"
	}
},
	"126": {
	groups: [
		1,
		29
	],
	labels: {
		de: "Syssel",
		nl: "syssel",
		da: "syssel"
	}
},
	"127": {
	groups: [
		1,
		30
	],
	labels: {
		de: "Verwaltungsverband"
	}
},
	"128": {
	groups: [
		1
	],
	labels: {
		de: "Landgrafschaft"
	}
},
	"129": {
	groups: [
		8
	],
	labels: {
		en: "settlement",
		de: "Wohnplatz",
		nl: "woonplaats",
		ru: "населённый пункт"
	}
},
	"130": {
	groups: [
		1,
		27
	],
	labels: {
		en: "state",
		de: "Bundesstaat"
	}
},
	"131": {
	groups: [
		1
	],
	labels: {
		de: "Weichbild"
	}
},
	"133": {
	groups: [
		1,
		27
	],
	labels: {
		en: "region",
		de: "Region (französisch)",
		fr: "région"
	}
},
	"134": {
	groups: [
		1,
		29
	],
	labels: {
		de: "arrondissement",
		fr: "arrondissement"
	}
},
	"135": {
	groups: [
		1
	],
	labels: {
		de: "canton",
		fr: "canton"
	}
},
	"136": {
	groups: [
		1,
		31
	],
	labels: {
		de: "commune",
		fr: "commune"
	}
},
	"137": {
	groups: [
		1
	],
	labels: {
		en: "region (administrative unit)",
		cs: "kraj",
		de: "Region (Gebietskörperschaft)",
		nl: "regio",
		ru: "край"
	}
},
	"138": {
	groups: [
		1,
		28
	],
	labels: {
		de: "Oberlandratsbezirk"
	}
},
	"139": {
	groups: [
		8
	],
	labels: {
		de: "Einschicht"
	}
},
	"140": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Einheitsgemeinde"
	}
},
	"142": {
	groups: [
		1,
		27
	],
	labels: {
		de: "Reichsgau"
	}
},
	"143": {
	groups: [
		1,
		31
	],
	labels: {
		de: "kommune",
		no: "kommune",
		da: "kommune"
	}
},
	"144": {
	groups: [
		1,
		32
	],
	labels: {
		de: "Ortschaft"
	}
},
	"145": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Markt"
	}
},
	"146": {
	groups: [
		1,
		29
	],
	labels: {
		cs: "okresni hejtmanstvi",
		de: "Bezirkshauptmannschaft"
	}
},
	"147": {
	groups: [
		13
	],
	labels: {
		de: "veraltet (Politischer Bezirk)"
	}
},
	"148": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Erfüllende Gemeinde"
	}
},
	"149": {
	groups: [
		1,
		29
	],
	labels: {
		de: "Landratsamt"
	}
},
	"150": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Stadt (Gebietskörperschaft)",
		pl: "gmina miejska"
	}
},
	"151": {
	groups: [
		6
	],
	labels: {
		de: "Oberlandesgericht"
	}
},
	"152": {
	groups: [
		1,
		30
	],
	labels: {
		de: "Landbürgermeisterei"
	}
},
	"153": {
	groups: [
		3
	],
	labels: {
		de: "Kommissariat"
	}
},
	"154": {
	groups: [
		1,
		6,
		31
	],
	labels: {
		de: "Honschaft"
	}
},
	"155": {
	groups: [
		3
	],
	labels: {
		en: "region",
		de: "Region (katholische Kirche)"
	}
},
	"156": {
	groups: [
		1,
		32
	],
	labels: {
		de: "Gemeindebezirk"
	}
},
	"157": {
	groups: [
		1
	],
	labels: {
		en: "Guberniya",
		uk: "губернія",
		de: "Gouvernement",
		pl: "Gubernia",
		ru: "губерния"
	}
},
	"158": {
	groups: [
		8
	],
	labels: {
		cs: "část obce",
		de: "Gemeindeteil"
	}
},
	"159": {
	groups: [
		8
	],
	labels: {
		en: "Khutor",
		uk: "хутір",
		de: "Chutor",
		ru: "хутор"
	}
},
	"160": {
	groups: [
		1,
		27
	],
	labels: {
		en: "soviet republic",
		de: "Sowjetrepublik",
		ru: "Советская Республика"
	}
},
	"161": {
	groups: [
		1,
		28
	],
	labels: {
		de: "Verwaltungsbezirk"
	}
},
	"162": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Stadt- und Landgemeinde PL",
		pl: "gmina miejsko-wiejska"
	}
},
	"163": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Ortsgemeinde"
	}
},
	"164": {
	groups: [
		1,
		32
	],
	labels: {
		de: "Ortsbezirk"
	}
},
	"165": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Gnotschaft"
	}
},
	"166": {
	groups: [
		10
	],
	labels: {
		da: "ruin",
		cs: "zřícenina",
		pl: "ruiny",
		ru: "руины",
		nl: "ruïne",
		de: "Ruine",
		en: "ruins",
		fr: "ruine"
	}
},
	"167": {
	groups: [
		1
	],
	labels: {
		en: "mandate territory",
		de: "Mandatsgebiet",
		pl: "terytorium mandatowe"
	}
},
	"168": {
	groups: [
		1,
		27
	],
	labels: {
		de: "Provinz (schwedisch)",
		fr: "comté",
		sv: "län"
	}
},
	"169": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Gemeinde (schwedisch)",
		sv: "kommun"
	}
},
	"170": {
	groups: [
		1
	],
	labels: {
		en: "district",
		de: "Distrikt"
	}
},
	"171": {
	groups: [
		1,
		29
	],
	labels: {
		de: "Stadthauptmannschaft"
	}
},
	"172": {
	groups: [
		2
	],
	labels: {
		de: "Katastralgemeinde"
	}
},
	"173": {
	groups: [
		1
	],
	labels: {
		uk: "Райхскомісаріат",
		de: "Reichskommissariat",
		pl: "Komisariat Rzeszy",
		ru: "Рейхскомиссариат"
	}
},
	"174": {
	groups: [
		1
	],
	labels: {
		en: "general district",
		uk: "Генеральбецірк",
		de: "Generalbezirk",
		pl: "Komisariat Generalny",
		ru: "Генеральный округ"
	}
},
	"175": {
	groups: [
		1
	],
	labels: {
		de: "Kreisgebiet"
	}
},
	"176": {
	groups: [
		1
	],
	labels: {
		en: "protectorate",
		cs: "protektorát",
		de: "Protektorat",
		pl: "protektorat",
		ru: "протекторат"
	}
},
	"177": {
	groups: [
		1
	],
	labels: {
		de: "Reichsritterschaft"
	}
},
	"178": {
	groups: [
		1
	],
	labels: {
		de: "Ritterkanton"
	}
},
	"179": {
	groups: [
		1
	],
	labels: {
		de: "Ritterkreis"
	}
},
	"180": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Marktgemeinde"
	}
},
	"181": {
	groups: [
		8
	],
	labels: {
		de: "Rotte"
	}
},
	"182": {
	groups: [
		1
	],
	labels: {
		de: "Erzstift"
	}
},
	"183": {
	groups: [
		1
	],
	labels: {
		de: "Hochstift"
	}
},
	"184": {
	groups: [
		1
	],
	labels: {
		de: "Kammerschreiberei"
	}
},
	"185": {
	groups: [
		1,
		29
	],
	labels: {
		de: "Klosteramt"
	}
},
	"186": {
	groups: [
		1,
		29
	],
	labels: {
		de: "Rentkammer"
	}
},
	"187": {
	groups: [
		13
	],
	labels: {
		de: "zu überprüfen"
	}
},
	"188": {
	groups: [
		1
	],
	labels: {
		de: "Ritterorden"
	}
},
	"189": {
	groups: [
		1
	],
	labels: {
		de: "Großpriorat"
	}
},
	"190": {
	groups: [
		1
	],
	labels: {
		de: "Ballei"
	}
},
	"191": {
	groups: [
		1
	],
	labels: {
		de: "Kommende"
	}
},
	"192": {
	groups: [
		1
	],
	labels: {
		cs: "Okupační zóna",
		en: "zone of occupation",
		de: "Besatzungszone",
		ru: "зона оккупации",
		fr: "Zone d'occupation"
	}
},
	"193": {
	groups: [
		8
	],
	labels: {
		en: "alpine hut",
		de: "Alm"
	}
},
	"194": {
	groups: [
		1
	],
	labels: {
		de: "Distrikts-Amt"
	}
},
	"195": {
	groups: [
		13
	],
	labels: {
		de: "veraltet (Bundessozialgericht)"
	}
},
	"196": {
	groups: [
		13
	],
	labels: {
		de: "veraltet (Landessozialgericht)"
	}
},
	"197": {
	groups: [
		13
	],
	labels: {
		de: "veraltet (war Sozialgericht)"
	}
},
	"198": {
	groups: [
		6
	],
	labels: {
		en: "Supreme Court",
		de: "Oberstes Gericht"
	}
},
	"199": {
	groups: [
		13
	],
	labels: {
		de: "veraltet (früher: Landesverwaltungsgericht)"
	}
},
	"200": {
	groups: [
		13
	],
	labels: {
		de: "veraltet (früher: Verwaltungsgericht)"
	}
},
	"201": {
	groups: [
		1,
		28
	],
	labels: {
		de: "Landeskommissärbezirk"
	}
},
	"202": {
	groups: [
		6
	],
	labels: {
		de: "Amtsgerichtsbezirk"
	}
},
	"203": {
	groups: [
		1,
		29
	],
	labels: {
		de: "Domanialamt"
	}
},
	"204": {
	groups: [
		1,
		29
	],
	labels: {
		de: "Ritterschaftliches Amt"
	}
},
	"205": {
	groups: [
		1,
		30
	],
	labels: {
		en: "selsoviet",
		uk: "сільська рада",
		de: "Dorfrat",
		ru: "сельский совет"
	}
},
	"206": {
	groups: [
		3
	],
	labels: {
		de: "Regionalkirchenamt"
	}
},
	"207": {
	groups: [
		1,
		29
	],
	labels: {
		de: "Oberamtsbezirk"
	}
},
	"210": {
	groups: [
		3
	],
	labels: {
		en: "church federation",
		de: "Kirchenbund",
		nl: "kerkgenootschap"
	}
},
	"211": {
	groups: [
		1,
		28
	],
	labels: {
		de: "Landgebiet"
	}
},
	"212": {
	groups: [
		1,
		29
	],
	labels: {
		de: "Landherrenschaft"
	}
},
	"213": {
	groups: [
		1,
		31
	],
	labels: {
		en: "gorsoviet",
		de: "Stadtrat",
		ru: "городский совет"
	}
},
	"214": {
	groups: [
		1,
		26
	],
	labels: {
		cs: "cesarstwo",
		en: "realm",
		de: "Kaiserreich",
		pl: "cesarstwo",
		nl: "keizerrijk"
	}
},
	"215": {
	groups: [
		1
	],
	labels: {
		de: "Reichshälfte"
	}
},
	"216": {
	groups: [
		1
	],
	labels: {
		de: "Landesteil"
	}
},
	"217": {
	groups: [
		1,
		28
	],
	labels: {
		de: "Direktionsbezirk"
	}
},
	"218": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Stadt (Einheitsgemeinde)"
	}
},
	"219": {
	groups: [
		3
	],
	labels: {
		de: "Expositur"
	}
},
	"221": {
	groups: [
		1,
		27
	],
	labels: {
		nn: "Fylkeskommune",
		de: "Fylke",
		nb: "Fylke"
	}
},
	"222": {
	groups: [
		1,
		28
	],
	labels: {
		de: "Kreis (mittlere Verwaltungsebene)"
	}
},
	"223": {
	groups: [
		1,
		6,
		29
	],
	labels: {
		de: "Landgericht (älterer Ordnung)"
	}
},
	"224": {
	groups: [
		1,
		6
	],
	labels: {
		de: "Pfleggericht"
	}
},
	"225": {
	groups: [
		1,
		28
	],
	labels: {
		de: "Rentamt (älterer Ordnung)"
	}
},
	"226": {
	groups: [
		1,
		30
	],
	labels: {
		de: "Obmannschaft"
	}
},
	"227": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Kirchspielslandgemeinde"
	}
},
	"228": {
	groups: [
		6
	],
	labels: {
		de: "Gerichtsamt"
	}
},
	"229": {
	groups: [
		8
	],
	labels: {
		en: "group of houses",
		de: "Häusergruppe"
	}
},
	"230": {
	groups: [
		8
	],
	labels: {
		en: "scattered settlement",
		de: "Streusiedlung"
	}
},
	"231": {
	groups: [
		8
	],
	labels: {
		de: "Höfe"
	}
},
	"232": {
	groups: [
		8
	],
	labels: {
		de: "Randort"
	}
},
	"233": {
	groups: [
		8
	],
	labels: {
		de: "Flecken (Siedlung)"
	}
},
	"234": {
	groups: [
		1
	],
	labels: {
		en: "borough",
		de: "Borough"
	}
},
	"235": {
	groups: [
		1
	],
	labels: {
		en: "unitary authority",
		de: "Unitary Authority"
	}
},
	"236": {
	groups: [
		8
	],
	labels: {
		en: "houses",
		de: "Häuser",
		nl: "huizen"
	}
},
	"237": {
	groups: [
		1
	],
	labels: {
		de: "Siedlungsrat",
		uk: "селищна рада"
	}
},
	"238": {
	groups: [
		8
	],
	labels: {
		en: "urban-type settlement",
		uk: "селище міського типу",
		de: "Siedlung städtischen Typs",
		ru: "Посёлок городского типа"
	}
},
	"239": {
	groups: [
		1,
		29
	],
	labels: {
		de: "Verwaltungsamt"
	}
},
	"240": {
	groups: [
		1
	],
	labels: {
		en: "uyezd",
		uk: "уїзд",
		de: "Ujesd",
		pl: "ujezd",
		ru: "уезд"
	}
},
	"241": {
	groups: [
		1,
		29
	],
	labels: {
		en: "Volost",
		uk: "волость",
		de: "Wolost",
		pl: "Wołost",
		ru: "волость"
	}
},
	"242": {
	groups: [
		2
	],
	labels: {
		de: "Katasteramt"
	}
},
	"243": {
	groups: [
		3
	],
	labels: {
		de: "Propstei",
		da: "provsti"
	}
},
	"244": {
	groups: [
		3
	],
	labels: {
		de: "Nebenkirche"
	}
},
	"245": {
	groups: [
		3
	],
	labels: {
		en: "chapel",
		de: "Kapelle",
		pl: "kaplica",
		fr: "chapelle"
	}
},
	"246": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Gromada",
		pl: "Gromada"
	}
},
	"247": {
	groups: [
		1,
		32
	],
	labels: {
		de: "Ortsteil (Verwaltung)"
	}
},
	"248": {
	groups: [
		1,
		32
	],
	labels: {
		de: "Schulzenamt",
		pl: "Sołectwo"
	}
},
	"249": {
	groups: [
		3
	],
	labels: {
		de: "Erzbischöfliches Amt"
	}
},
	"250": {
	groups: [
		3
	],
	labels: {
		de: "Apostolische Administratur"
	}
},
	"251": {
	groups: [
		1
	],
	labels: {
		de: "autonome Gemeinschaft",
		es: "comunidad autónoma"
	}
},
	"252": {
	groups: [
		1
	],
	labels: {
		en: "local government",
		de: "local government"
	}
},
	"253": {
	groups: [
		3
	],
	labels: {
		en: "religious organization",
		de: "Religionsgemeinschaft",
		ru: "религиозная организация"
	}
},
	"254": {
	groups: [
		1
	],
	labels: {
		de: "Okrug",
		bg: "Окръг"
	}
},
	"255": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Stadtgut"
	}
},
	"256": {
	groups: [
		1,
		27
	],
	labels: {
		sk: "kraj",
		de: "Landesbezirk"
	}
},
	"257": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Landgemeinde PL",
		pl: "gmina wiejska"
	}
},
	"258": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Stadtgemeinde PL",
		pl: "gmina miejska"
	}
},
	"259": {
	groups: [
		1,
		30
	],
	labels: {
		de: "Landvogteibezirk"
	}
},
	"260": {
	groups: [
		3
	],
	labels: {
		de: "Delegaturbezirk"
	}
},
	"261": {
	groups: [
		8
	],
	labels: {
		de: "Hofschaft"
	}
},
	"262": {
	groups: [
		1,
		32
	],
	labels: {
		de: "Stadtteil (Verwaltung)"
	}
},
	"263": {
	groups: [
		3
	],
	labels: {
		de: "Sprengel (obere Verwaltung)"
	}
},
	"264": {
	groups: [
		1,
		30
	],
	labels: {
		de: "Mairie",
		fr: "mairie"
	}
},
	"265": {
	groups: [
		1
	],
	labels: {
		en: "sultanate",
		fr: "sultanat",
		it: "sultanato",
		es: "sultanato",
		de: "Sultanat",
		nl: "sultanaat"
	}
},
	"266": {
	groups: [
		1,
		30
	],
	labels: {
		de: "Landratsbezirk"
	}
},
	"267": {
	groups: [
		1,
		31
	],
	labels: {
		de: "sognekommune",
		da: "sognekommune"
	}
},
	"268": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Großgemeinde (Ungarn)",
		hu: "nagyközség"
	}
},
	"269": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Kleingemeinde (Ungarn)",
		hu: "kisközség"
	}
},
	"270": {
	groups: [
		1,
		29
	],
	labels: {
		cs: "okres",
		sk: "okres",
		de: "Bezirk (Österreich)",
		hu: "járás"
	}
},
	"271": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Stadt mit Munizipium",
		hu: "törvényhatósági jogú város"
	}
},
	"272": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Königliche Freistadt (Ungarn)",
		hu: "szabad királyi város"
	}
},
	"273": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Stadt mit geordnetem Magistrate (Ungarn)",
		hu: "rendezett tanácsú város"
	}
},
	"274": {
	groups: [
		1,
		31
	],
	labels: {
		en: "unincorporated area",
		de: "gemeindefreies Gebiet",
		fr: "secteur non constitué en municipalité"
	}
},
	"275": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Stadtgemeinde"
	}
},
	"276": {
	groups: [
		1
	],
	labels: {
		de: "Hardesvogtei",
		da: "herredsfogderi"
	}
},
	"277": {
	groups: [
		1
	],
	labels: {
		en: "colony (territory)",
		de: "Kolonie (Überseegebiet)"
	}
},
	"278": {
	groups: [
		1,
		31
	],
	labels: {
		pt: "municipio",
		de: "Munizipium"
	}
},
	"279": {
	groups: [
		3
	],
	labels: {
		de: "Superintendentur"
	}
},
	"280": {
	groups: [
		8
	],
	labels: {
		en: "quarter in town",
		de: "Stadtviertel"
	}
},
	"281": {
	groups: [
		1,
		31
	],
	labels: {
		de: "Landkommissariat"
	}
},
	"282": {
	groups: [
		3
	],
	labels: {
		de: "Jüdische Gemeinde"
	}
},
	"283": {
	groups: [
		2
	],
	labels: {
		en: "police district",
		de: "Polizeibezirk"
	}
}
};

/*
GOV has three-letter language codes, sometimes bibliographic ones such as
"dut" and "fre". Intl knows the two-letter codes of both kinds.
*/

function toGrampsLanguage(code) {
  if (!code) return ''
  try {
    const [canonical] = Intl.getCanonicalLocales(code);
    return canonical.length === 2 ? canonical : ''
  } catch {
    return ''
  }
}

// The app's language as a language tag, e.g. pt-BR for pt_BR
const toLocale = lang => (lang || 'en').replaceAll('_', '-');

function languageName(code, lang) {
  if (!code) return ''
  try {
    return (
      new Intl.DisplayNames([toLocale(lang)], {type: 'language'}).of(code) ??
      code
    )
  } catch {
    return code
  }
}

// The best of several GOV names for a user: in their language, then in
// German, the main language of GOV, then the first one
function pickName(names, lang) {
  const wanted = toLocale(lang).split('-')[0];
  return (
    names.find(name => toGrampsLanguage(name.lang) === wanted) ??
    names.find(name => toGrampsLanguage(name.lang) === 'de') ??
    names[0]
  )
}

/*
Types of GOV objects
*/


// Groups of types in GOV's ontology
const ADMINISTRATIVE = 1;
const CHURCH = 3;
const COURT = 6;
const SETTLEMENT = 8;
// Municipalities and the levels just above and below
const MUNICIPAL = [30, 31, 32];

// Cities that are districts of their own
const CITY_DISTRICTS = ['53', '95', '171'];

// Confederations, such as the United Nations and the European Union
const CONFEDERATION = '71';

const BRANCHES = ['civil', 'church', 'court', 'other'];

// The Gramps type of the GOV types that clearly match one
const GRAMPS_TYPES = {
  Country: [50, 56, 72],
  State: [7, 34, 130],
  Province: [45],
  Region: [133, 137],
  Department: [10],
  County: [32, 36],
  District: [5, 170],
  City: [51, 53, 95, 150, 218, 258, 275],
  Borough: [52, 234],
  Neighborhood: [280],
  Municipality: [18, 85, 136, 140, 143, 162, 163, 169, 257],
  Village: [55, 65, 66],
  Hamlet: [69],
  Locality: [39],
  Farm: [24],
  Building: [17],
  Parish: [29, 42, 92],
};

const grampsTypeById = new Map(
  Object.entries(GRAMPS_TYPES).flatMap(([type, ids]) =>
    ids.map(id => [`${id}`, type])
  )
);

const typeIds = object => (object.type ?? []).map(({value}) => value);

function hasGroup(object, ...groups) {
  return typeIds(object).some(id =>
    types[id]?.groups.some(group => groups.includes(group))
  )
}

// The label in the user's language, English or German, else the number
function typeLabel(id, lang) {
  const labels = types[id]?.labels ?? {};
  return labels[toLocale(lang).split('-')[0]] || labels.en || labels.de || id
}

// The type for the Gramps place: a built-in one, or the label
const toGrampsType = (id, lang) =>
  grampsTypeById.get(id) ?? typeLabel(id, lang);

// Whether a Gramps place has a GOV type. The GetGOV Gramplet stores the label,
// in any language.
const isGrampsType = (id, type) =>
  type === grampsTypeById.get(id) ||
  Object.values(types[id]?.labels ?? {}).includes(type);

function getBranch(object) {
  if (hasGroup(object, CHURCH)) return 'church'
  if (hasGroup(object, ADMINISTRATIVE, SETTLEMENT)) return 'civil'
  if (hasGroup(object, COURT)) return 'court'
  return 'other'
}

const isConfederation = object => typeIds(object).includes(CONFEDERATION);

// Whether an object is a place people live in, not a parish or an office
const isSettlement = object =>
  hasGroup(object, SETTLEMENT, ...MUNICIPAL) ||
  typeIds(object).some(id => CITY_DISTRICTS.includes(id));

/*
The objects a GOV object belongs to. They form a graph with civil, church and
court branches, in which most relations hold for some years only.
*/


const MAX_DEPTH = 10;

// The relations to use for a year: the dated ones that hold, or the undated
// ones if there are none, since those may be from any time
function relationsIn(relations, year) {
  const dated = relations.filter(
    relation => isDated(relation) && holdsIn(relation, year)
  );
  return dated.length > 0
    ? dated
    : relations.filter(relation => !isDated(relation))
}

// Court and other objects are part of civil ones further up
const staysIn = (branch, object) => {
  const other = getBranch(object);
  return (
    other === branch ||
    (other === 'civil' && (branch === 'court' || branch === 'other'))
  )
};

// The parents that could be loaded, as [{relation, object}]. One that fails is
// left out, but if all do, GOV is unreachable.
async function loadParents(relations, getObject) {
  const results = await Promise.allSettled(
    relations.map(({ref}) => getObject(ref))
  );
  if (results.length > 0 && results.every(r => r.status === 'rejected')) {
    throw results[0].reason
  }
  return results.flatMap(({status, value}, i) =>
    status === 'fulfilled' && !isConfederation(value)
      ? [{relation: relations[i], object: value}]
      : []
  )
}

/*
The levels above an object in a year, as a list of {object, relation, parents}.
An object is expanded only the first time it occurs. `path` has the IDs below
the level, which are left out in case of cycles.
*/
async function loadAncestors(
  object,
  {year, branch, getObject},
  path = [],
  seen = new Set()
) {
  if (path.length >= MAX_DEPTH) return []
  const below = [...path, object.id];
  // Relations are chosen after leaving out those of other branches, so that
  // e.g. a dated church does not hide an undated district
  const loaded = await loadParents(object.partOf ?? [], getObject);
  const inBranch = loaded.filter(
    parent =>
      staysIn(branch, parent.object) && !below.includes(parent.object.id)
  );
  const used = relationsIn(
    inBranch.map(({relation}) => relation),
    year
  );
  const nodes = [];
  for (const {relation, object: parent} of inBranch) {
    if (
      used.includes(relation) &&
      !nodes.some(node => node.object.id === parent.id)
    ) {
      const isNew = !seen.has(parent.id);
      seen.add(parent.id);
      nodes.push({
        object: parent,
        relation,
        parents: isNew
          ? // eslint-disable-next-line no-await-in-loop
            await loadAncestors(
              parent,
              {year, branch, getObject},
              below,
              seen
            )
          : [],
      });
    }
  }
  return nodes
}

// Whether an object is among the levels above
const includesObject = (nodes, id) =>
  nodes.some(
    ({object, parents}) => object.id === id || includesObject(parents, id)
  );

// The direct parents, as [{object, branch, relations}], one entry per parent
async function loadDirectParents(object, getObject) {
  const parents = new Map();
  const loaded = await loadParents(object.partOf ?? [], getObject);
  loaded.forEach(({relation, object: parent}) => {
    if (!parents.has(parent.id)) {
      parents.set(parent.id, {
        object: parent,
        branch: getBranch(parent),
        relations: [],
      });
    }
    parents.get(parent.id).relations.push(relation);
  });
  return [...parents.values()]
}

// The relations of the parents that apply in a year
const appliesIn = (parents, year) =>
  relationsIn(
    parents.flatMap(({relations}) => relations),
    year
  );

const lastYear = ({relation}) => getSpan(relation).end?.year ?? Infinity;

/*
Up to two civil parents that tell search results of the same name apart: the
present one, and the last one before. Objects without a civil parent, such as
parishes, get one of their own branch.
*/
function identifyingParents(parents, thisYear) {
  const civil = parents.filter(({branch}) => branch === 'civil');
  const flat = (civil.length > 0 ? civil : parents).flatMap(
    ({object, relations}) => relations.map(relation => ({object, relation}))
  );
  const present =
    flat.find(
      ({relation}) => isDated(relation) && holdsIn(relation, thisYear)
    ) ?? flat.find(({relation}) => !isDated(relation));
  // A single year only says that someone found it in a source of that year
  const isPeriod = ({relation}) => {
    const {begin, end} = getSpan(relation);
    return end !== null && begin?.year !== end.year
  };
  const past = flat.filter(
    item => isDated(item.relation) && !holdsIn(item.relation, thisYear)
  );
  const candidates = past.some(isPeriod) ? past.filter(isPeriod) : past;
  const [former] = candidates.sort((a, b) => lastYear(b) - lastYear(a));
  return [present, former]
    .filter(Boolean)
    .filter(
      ({object}, i, list) =>
        list.findIndex(item => item.object.id === object.id) === i
    )
}

/*
Changes to Gramps places. Each function takes a place as the Web API returns it
and gives the object to send back.
*/


// Thrown if a value the user agreed to replace is no longer there
class ChangedError extends Error {}

const UNKNOWN_TYPE = 'Unknown';

// The type as a string, '' if unknown
function getPlaceType(place) {
  const type = place?.place_type?.string ?? place?.place_type;
  return typeof type === 'string' && type !== UNKNOWN_TYPE ? type : ''
}

function hasName(place, value) {
  return [place?.name, ...(place?.alt_names ?? [])].some(
    name => name?.value?.trim() === value?.trim()
  )
}

// Without what the Web API adds. Older versions stored a stray `type`, which
// the API now rejects.
function toWritable(place) {
  const {extended, profile, backlinks, formatted, type, ...writable} = place;
  return {_class: 'Place', ...writable}
}

function addLink(place, id) {
  const linked = getLinkedId(place);
  if (linked && linked !== id) throw new ChangedError()
  const urls = place.urls ?? [];
  return {
    ...toWritable(place),
    urls: linked
      ? urls
      : [
          ...urls,
          {
            _class: 'Url',
            path: getGovUrl(id),
            desc: 'GOV',
            type: 'Web Home',
            private: false,
          },
        ],
  }
}

const removeLink = (place, id) => ({
  ...toWritable(place),
  urls: (place.urls ?? []).filter(url => !isLinkTo(url, id)),
});

// Adds a GOV name as an alternative name, unless the place has it
function addName(place, govName) {
  const names = place.alt_names ?? [];
  if (hasName(place, govName.value)) return toWritable(place)
  const date = toGrampsDate(govName);
  return {
    ...toWritable(place),
    alt_names: [
      ...names,
      {
        _class: 'PlaceName',
        value: govName.value,
        lang: toGrampsLanguage(govName.lang),
        ...(date ? {date} : {}),
      },
    ],
  }
}

// `expected` is the type the user saw and agreed to replace
function setType(place, type, expected) {
  if (getPlaceType(place) !== expected) throw new ChangedError()
  return {...toWritable(place), place_type: type}
}

// `expected` has the `lat` and `long` the user saw and agreed to replace
function setCoordinates(place, {lat, lon}, expected) {
  if (
    (place.lat ?? '') !== (expected.lat ?? '') ||
    (place.long ?? '') !== (expected.long ?? '')
  ) {
    throw new ChangedError()
  }
  return {...toWritable(place), lat: `${lat}`, long: `${lon}`}
}

/*
Ranking of search results
*/


const EARTH_RADIUS_KM = 6371;

// Coordinates of a Gramps place as numbers, or null
function getCoordinates(place) {
  // The profile has the coordinates as numbers, whatever their format
  if (!place?.lat || !place?.long) return null
  const {lat, long} = place.profile ?? {};
  if ([lat, long].some(v => v === null || v === undefined || v === '')) {
    return null
  }
  const position = {lat: Number(lat), lon: Number(long)};
  return Number.isFinite(position.lat) && Number.isFinite(position.lon)
    ? position
    : null
}

const radians = degrees => (degrees * Math.PI) / 180;

// In kilometres, or null if a position is unknown
function distance(a, b) {
  if (!a || !b) return null
  const h =
    Math.sin(radians(b.lat - a.lat) / 2) ** 2 +
    Math.cos(radians(a.lat)) *
      Math.cos(radians(b.lat)) *
      Math.sin(radians(b.lon - a.lon) / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)))
}

function nameRank(object, query) {
  const wanted = query.trim().toLowerCase();
  const names = (object.name ?? []).map(({value}) =>
    `${value ?? ''}`.toLowerCase()
  );
  if (names.includes(wanted)) return 0
  return names.some(name => name.startsWith(wanted)) ? 1 : 2
}

/*
The results as [{object, distance}]: the nearest first if the Gramps place has
coordinates, otherwise and among those without a position by name.
*/
function rankResults(objects, {query, position, settlementsOnly}) {
  return objects
    .filter(object => !settlementsOnly || isSettlement(object))
    .map(object => ({
      object,
      distance: distance(position, object.position),
      rank: nameRank(object, query),
    }))
    .sort(
      (a, b) =>
        (a.distance ?? Infinity) - (b.distance ?? Infinity) ||
        a.rank - b.rank ||
        Number(!a.object.position) - Number(!b.object.position)
    )
    .map(({object, distance: km}) => ({object, distance: km}))
}

const styles = i$3`
  :host {
    display: block;
    color: var(--md-sys-color-on-surface);
  }

  h4 {
    margin: 24px 0 4px;
    font-size: 1em;
    font-weight: 500;
  }

  p {
    margin: 0 0 12px;
  }

  a {
    color: var(--mdc-theme-secondary, var(--md-sys-color-primary));
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  .secondary {
    font-size: 0.88em;
    color: var(--md-sys-color-on-surface-variant);
  }

  .error {
    color: var(--md-sys-color-error);
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 10px 0;
    border-bottom: 1px solid var(--md-sys-color-outline-variant);
  }

  li:last-child > .row {
    border-bottom: 0;
  }

  .main {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .muted .value {
    color: var(--md-sys-color-on-surface-variant);
  }

  .end {
    display: flex;
    flex: none;
    align-items: center;
    gap: 12px;
  }

  .present {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .levels {
    padding-left: 20px;
  }

  .levels li {
    padding-top: 2px;
  }

  form {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }

  label {
    display: block;
    margin-bottom: 4px;
  }

  .query {
    flex: 1 1 240px;
    min-width: 0;
  }

  .year {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 16px;
  }

  .year label {
    margin: 0;
  }

  .year input {
    width: 6em;
  }

  input {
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

  input:focus {
    outline: 2px solid var(--md-sys-color-primary);
    outline-offset: -1px;
  }

  .query-button {
    align-self: flex-end;
    padding-bottom: 4px;
  }

  .hint {
    margin-top: 8px;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 8px 0;
  }

  .chip {
    min-height: 34px;
    padding: 0 14px;
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: 8px;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 0.88em;
    cursor: pointer;
  }

  .chip[aria-pressed='true'] {
    border-color: var(--md-sys-color-primary);
    background-color: var(--md-sys-color-surface-container-highest);
    font-weight: 500;
  }

  .chip:focus-visible {
    outline: 2px solid var(--md-sys-color-primary);
    outline-offset: 2px;
  }

  footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 16px;
    margin-top: 24px;
  }

  md-circular-progress {
    --md-circular-progress-size: 32px;
  }

  @media (max-width: 500px) {
    .result {
      flex-wrap: wrap;
      gap: 4px 16px;
    }

    .result .main {
      flex-basis: 100%;
    }
  }
`;

/*
The section of a place page: a search for places that are not linked to GOV,
and the GOV data of those that are
*/


const PAGE_SIZE = 8;
// Coordinates closer than this, in kilometres, count as the same
const SAME_POSITION_KM = 0.005;

const BRANCH_LABELS = {
  civil: 'Administration',
  church: 'Church',
  court: 'Court',
  other: 'Other',
};

const EMPTY_SEARCH = {
  _results: null,
  _query: '',
  _searchError: null,
  _searching: false,
  _settlementsOnly: true,
  _limit: PAGE_SIZE,
};

// The licence of GOV's data, see https://docs.genealogy.net/gov/
const licenseUrl = lang =>
  `https://creativecommons.org/licenses/by-sa/4.0/deed.${
    lang.startsWith('de') ? 'de' : 'en'
  }`;

const thisYear = () => new Date().getFullYear();

class GovPlace extends GrampsjsPluginMixin(i) {
  static get properties() {
    return {
      objectType: {type: String},
      data: {type: Object},
      _year: {state: true},
      _branch: {state: true},
      _object: {state: true},
      _parents: {state: true},
      _parentsFailed: {state: true},
      _levels: {state: true},
      _error: {state: true},
      _showAllPopulation: {state: true},
      _query: {state: true},
      _results: {state: true},
      _searchError: {state: true},
      _searching: {state: true},
      _settlementsOnly: {state: true},
      _limit: {state: true},
      _resultParents: {state: true},
      _saving: {state: true},
      _dialog: {state: true},
      _dialogOpen: {state: true},
    }
  }

  static get styles() {
    return styles
  }

  static get translations() {
    return translations
  }

  constructor() {
    super();
    this.data = {};
    this._year = thisYear();
    this._branch = 'civil';
    this._linkedId = '';
    this._clearObject();
    Object.assign(this, EMPTY_SEARCH);
    this._resultParents = new Map();
    this._saving = false;
    this._dialog = null;
    this._dialogOpen = false;
    this._visible = false;
    this._searchId = 0;
  }

  get _canEdit() {
    return Boolean(this.appState?.permissions?.canEdit)
  }

  get _lang() {
    return this.appState?.i18n?.lang ?? 'en'
  }

  willUpdate(changed) {
    if (changed.has('data')) {
      const id = getLinkedId(this.data);
      if (id !== this._linkedId) {
        this._linkedId = id;
        this._clearObject();
        this._searchId += 1;
        Object.assign(this, EMPTY_SEARCH);
        if (id) this._load();
      }
    }
  }

  updated() {
    const visible = Boolean(this._linkedId) || this._canEdit;
    if (visible !== this._visible) {
      this._visible = visible;
      fireEvent(this, 'section:toggle', {visible});
    }
  }

  // Loading

  _clearObject() {
    this._object = null;
    this._parents = null;
    this._parentsFailed = false;
    this._levels = null;
    this._error = null;
    this._branch = 'civil';
    this._showAllPopulation = false;
  }

  async _load() {
    const id = this._linkedId;
    this._error = null;
    try {
      const object = await getObject(id);
      if (id !== this._linkedId) return
      this._object = object;
    } catch (error) {
      if (id === this._linkedId) this._error = error;
      return
    }
    await this._loadParents();
  }

  async _loadParents() {
    const object = this._object;
    this._parentsFailed = false;
    try {
      const parents = await loadDirectParents(object, getObject);
      if (object !== this._object) return
      this._parents = parents;
      if (!this._branches.includes(this._branch)) {
        ;[this._branch] = this._branches;
      }
    } catch {
      if (object === this._object) this._parentsFailed = true;
      return
    }
    await this._loadLevels();
  }

  // The levels above the direct parents that apply in the selected year
  async _loadLevels() {
    const object = this._object;
    const year = this._year;
    const branch = this._branch;
    const isCurrent = () =>
      object === this._object && year === this._year && branch === this._branch;
    this._levels = null;
    this._parentsFailed = false;
    try {
      const parents = this._branchParents;
      const applying = appliesIn(parents, year);
      const levels = new Map();
      const used = parents.filter(({relations}) =>
        relations.some(relation => applying.includes(relation))
      );
      await Promise.all(
        used.map(async ({object: parent}) => {
          levels.set(
            parent.id,
            await loadAncestors(parent, {year, branch, getObject}, [
              object.id,
            ])
          );
        })
      );
      if (isCurrent()) this._levels = levels;
    } catch {
      if (isCurrent()) this._parentsFailed = true;
    }
  }

  get _branches() {
    const present = BRANCHES.filter(branch =>
      this._parents?.some(parent => parent.branch === branch)
    );
    return present.length > 0 ? present : ['civil']
  }

  get _branchParents() {
    return (this._parents ?? []).filter(({branch}) => branch === this._branch)
  }

  _setYear(year) {
    this._year = year;
    if (this._parents) this._loadLevels();
  }

  _setBranch(branch) {
    this._branch = branch;
    this._loadLevels();
  }

  // Search

  async _search() {
    const query = this.renderRoot.querySelector('#query').value.trim();
    if (!query) return
    this._searchId += 1;
    const searchId = this._searchId;
    Object.assign(this, {...EMPTY_SEARCH, _query: query, _searching: true});
    const id = parseGovId(query);
    try {
      const results = id ? [await getObject(id)] : await searchByName(query);
      if (searchId !== this._searchId) return
      this._results = results;
      // Better a parish than nothing
      this._settlementsOnly = results.some(isSettlement);
      if (id) this._settlementsOnly = false;
      this._loadResultParents();
    } catch (error) {
      if (searchId === this._searchId) this._searchError = error;
    } finally {
      if (searchId === this._searchId) this._searching = false;
    }
  }

  get _ranked() {
    return rankResults(this._results ?? [], {
      query: this._query,
      position: getCoordinates(this.data),
      settlementsOnly: this._settlementsOnly,
    })
  }

  // Parents of the visible results only, since each takes requests
  _loadResultParents() {
    this._ranked.slice(0, this._limit).forEach(async ({object}) => {
      if (this._resultParents.has(object.id)) return
      try {
        const parents = await this._describeParents(object);
        this._resultParents = new Map(this._resultParents).set(
          object.id,
          parents
        );
      } catch {
        // the result is shown without parents
      }
    });
  }

  // [{names, relation}]: the names of a parent and, if it is called the same
  // as the object, of the level above it
  async _describeParents(object) {
    const year = thisYear();
    const parents = identifyingParents(
      await loadDirectParents(object, getObject),
      year
    );
    const ownNames = (object.name ?? []).map(({value}) => value);
    return Promise.all(
      parents.map(async ({object: parent, relation}) => {
        const at = closestYear(relation, year);
        const objects = [parent];
        if (ownNames.includes(this._name(parent, at))) {
          const above = await loadDirectParents(parent, getObject);
          const [next] = identifyingParents(above, at);
          if (next) objects.push(next.object);
        }
        return {objects, relation, year: at}
      })
    )
  }

  _filterResults(settlementsOnly) {
    this._settlementsOnly = settlementsOnly;
    this._limit = PAGE_SIZE;
    this._loadResultParents();
  }

  _showMore() {
    this._limit += PAGE_SIZE;
    this._loadResultParents();
  }

  // Saving

  // Applies `change` to the current state of the place, not to `data`, which
  // may be out of date
  async _save(change) {
    if (this._saving) return
    this._saving = true;
    const url = `/api/places/${this.data.handle}`;
    try {
      const current = await this.appState.apiGet(url);
      if ('error' in current) throw new Error(current.error)
      const result = await this.appState.apiPut(url, change(current.data));
      if ('error' in result) throw new Error(result.error)
      fireEvent(this, 'section:reload');
    } catch (error) {
      if (error instanceof ChangedError) {
        fireEvent(this, 'grampsjs:error', {
          message: this._(
            'The place was changed in the meantime. Please check it and try again.'
          ),
        });
        fireEvent(this, 'section:reload');
      } else {
        fireEvent(this, 'grampsjs:error', {message: error.message});
      }
    } finally {
      this._saving = false;
    }
  }

  _confirm(headline, text, action, run) {
    this._dialog = {headline, text, action, run};
    this._dialogOpen = true;
  }

  _handleDialogClosed(e) {
    this._dialogOpen = false;
    if (e.target.returnValue === 'ok') this._dialog?.run();
    e.target.returnValue = '';
  }

  _handleType(govType) {
    const type = toGrampsType(govType, this._lang);
    const current = getPlaceType(this.data);
    const save = () => this._save(place => setType(place, type, current));
    if (!current) {
      save();
      return
    }
    this._confirm(
      this._('Replace the place type?'),
      this._(
        'The type changes from “%s” to “%s”.',
        this._(current),
        this._(type)
      ),
      this._('Replace'),
      save
    );
  }

  _handlePosition(position) {
    const {lat, long} = this.data;
    const save = () =>
      this._save(place => setCoordinates(place, position, {lat, long}));
    if (!lat && !long) {
      save();
      return
    }
    this._confirm(
      this._('Replace the coordinates?'),
      this._(
        'The coordinates change from %s to %s.',
        `${lat}, ${long}`,
        `${position.lat}, ${position.lon}`
      ),
      this._('Replace'),
      save
    );
  }

  _handleUnlink() {
    const id = this._linkedId;
    this._confirm(
      this._('Remove the link to GOV?'),
      this._(
        'Only the link is removed. Names, type and coordinates of the place stay as they are.'
      ),
      this._('Remove link'),
      () => this._save(place => removeLink(place, id))
    );
  }

  // Formatting

  // The name of a GOV object in a year
  _name(object, year) {
    const names = object.name ?? [];
    const valid = names.filter(name => holdsIn(name, year));
    const dated = valid.filter(isDated);
    return (
      pickName(dated, this._lang) ??
      pickName(valid, this._lang) ??
      pickName(names, this._lang) ?? {value: object.id}
    ).value
  }

  // The labels of the types of a GOV object in a year
  _types(object, year) {
    const all = object.type ?? [];
    const valid = all.filter(type => holdsIn(type, year));
    const labels = (valid.length > 0 ? valid : all).map(({value}) =>
      typeLabel(value, this._lang)
    );
    return [...new Set(labels)].join(', ')
  }

  _number(value, digits = 0) {
    return new Intl.NumberFormat(toLocale(this._lang), {
      maximumFractionDigits: digits,
    }).format(value)
  }

  _period(item) {
    return formatPeriod(item, (...args) => this._(...args))
  }

  // Rendering

  render() {
    if (!this._visible && !this._linkedId && !this._canEdit) return A
    return b`${this._linkedId
      ? this._renderLinked()
      : this._renderSearch()}${this._renderDialog()}`
  }

  _renderDialog() {
    const {headline, text, action} = this._dialog ?? {};
    return b`
      <md-dialog
        .open=${this._dialogOpen}
        @closed=${this._handleDialogClosed}
        @cancel=${e => {
          e.target.returnValue = '';
        }}
      >
        <div slot="headline">${headline}</div>
        <form slot="content" id="confirm" method="dialog">${text}</form>
        <div slot="actions">
          <md-text-button form="confirm" value="cancel"
            >${this._('Cancel')}</md-text-button
          >
          <md-text-button form="confirm" value="ok">${action}</md-text-button>
        </div>
      </md-dialog>
    `
  }

  _renderErrorText(error) {
    return error instanceof NotFoundError
      ? this._('GOV has no entry with this ID.')
      : this._('GOV cannot be reached at the moment.')
  }

  _renderProgress() {
    return b`<md-circular-progress
      indeterminate
      aria-label=${this._('Loading data from GOV')}
    ></md-circular-progress>`
  }

  _renderGovLink(id, label) {
    return b`<a href=${getGovUrl(id)} target="_blank" rel="noopener"
      >${label}</a
    >`
  }

  // Unlinked places

  _renderSearch() {
    return b`
      <p>
        ${this._(
          'Link this place to its GOV entry to see its historical names and administrative divisions.'
        )}
      </p>
      <form
        @submit=${e => {
          e.preventDefault();
          this._search();
        }}
      >
        <div class="query">
          <label for="query" class="secondary"
            >${this._('Name, GOV ID or GOV link')}</label
          >
          <input
            id="query"
            autocomplete="off"
            .defaultValue=${this.data?.name?.value ?? ''}
            aria-describedby="privacy"
            @keydown=${e => {
              if (e.key === 'Enter' && !e.isComposing) {
                e.preventDefault();
                this._search();
              }
            }}
          />
        </div>
        <div class="query-button">
          <md-filled-button
            type="button"
            ?disabled=${this._searching}
            @click=${this._search}
            >${this._('Search GOV')}</md-filled-button
          >
        </div>
      </form>
      <p class="secondary hint" id="privacy">
        ${this._('The search sends this text to gov.genealogy.net.')}
      </p>
      <div aria-live="polite">
        ${this._searching ? this._renderProgress() : ''}
        ${this._searchError
          ? b`<p class="error">
              ${this._renderErrorText(this._searchError)}
            </p>`
          : ''}
        ${this._results ? this._renderResults() : ''}
      </div>
      ${this._renderCredit()}
    `
  }

  _renderResults() {
    const total = this._results.length;
    if (total === 0) {
      return b`<p>${this._('GOV has no entry with this name.')}</p>`
    }
    const ranked = this._ranked;
    const settlements = this._results.filter(isSettlement).length;
    return b`
      ${settlements > 0 && settlements < total
        ? b`<div class="chips">
            ${this._renderChip(
              this._('Places (%s)', this._number(settlements)),
              this._settlementsOnly,
              () => this._filterResults(true)
            )}
            ${this._renderChip(
              this._('All types (%s)', this._number(total)),
              !this._settlementsOnly,
              () => this._filterResults(false)
            )}
          </div>`
        : ''}
      <ul>
        ${ranked
          .slice(0, this._limit)
          .map(result => b`<li>${this._renderResult(result)}</li>`)}
      </ul>
      ${ranked.length > this._limit
        ? b`<md-text-button @click=${this._showMore}
            >${this._('Show more')}</md-text-button
          >`
        : ''}
    `
  }

  _renderChip(label, isSelected, onClick) {
    return b`<button
      type="button"
      class="chip"
      aria-pressed=${isSelected ? 'true' : 'false'}
      @click=${onClick}
    >
      ${label}
    </button>`
  }

  _renderResult({object, distance: km}) {
    const names = [...new Set((object.name ?? []).map(({value}) => value))];
    // the name searched for first, which may be a former one
    const wanted = this._query.toLowerCase();
    names.sort(
      (a, b) =>
        Number(b.toLowerCase() === wanted) - Number(a.toLowerCase() === wanted)
    );
    const parents = (this._resultParents.get(object.id) ?? []).map(
      ({objects, relation, year}) => {
        const name = objects.map(parent => this._name(parent, year)).join(', ');
        return isDated(relation) && !holdsIn(relation, thisYear())
          ? `${name} (${this._period(relation)})`
          : name
      }
    );
    let where = '';
    if (!object.position) {
      where = this._('No position in GOV');
    } else if (km !== null) {
      where = this._formatDistance(km);
    }
    const details = [
      this._types(object, thisYear()),
      parents.join('; '),
      where,
    ];
    return b`
      <div class="row result">
        <div class="main">
          <div class="value">${names.slice(0, 3).join(' / ') || object.id}</div>
          <div class="secondary">${details.filter(Boolean).join(' · ')}</div>
        </div>
        <div class="end">
          ${this._renderGovLink(object.id, this._('Open in GOV'))}
          <md-outlined-button
            ?disabled=${this._saving}
            @click=${() => this._save(place => addLink(place, object.id))}
            >${this._('Link')}</md-outlined-button
          >
        </div>
      </div>
    `
  }

  _formatDistance(km) {
    return km < 1
      ? this._('%s m away', this._number(km * 1000))
      : this._('%s km away', this._number(km, km < 10 ? 1 : 0))
  }

  // Linked places

  _renderLinked() {
    const id = this._linkedId;
    const object = this._object;
    return b`
      <div class="row">
        <div class="main">
          ${object
            ? b`<div class="value">${this._name(object, this._year)}</div>`
            : ''}
          <div class="secondary">${id}</div>
        </div>
        <div class="end">
          ${this._renderGovLink(id, this._('Open in GOV'))}
        </div>
      </div>
      ${object ? this._renderObject(object) : this._renderNoObject()}
      ${this._renderCredit(
        this._canEdit
          ? b`<md-text-button
              ?disabled=${this._saving}
              @click=${this._handleUnlink}
              >${this._('Remove link')}</md-text-button
            >`
          : ''
      )}
    `
  }

  _renderNoObject() {
    if (!this._error) return this._renderProgress()
    return b`
      <p class="error hint" role="alert">
        ${this._renderErrorText(this._error)}
      </p>
      <md-outlined-button @click=${this._load}
        >${this._('Try again')}</md-outlined-button
      >
    `
  }

  _renderCredit(action = '') {
    return b`
      <footer>
        <span class="secondary"
          >${this._(
            'Data: GOV, Verein für Computergenealogie (CompGen)'
          )}
          ·
          <a href=${licenseUrl(this._lang)} target="_blank" rel="noopener"
            >CC BY-SA 4.0</a
          ></span
        >
        ${action}
      </footer>
    `
  }

  _renderObject(object) {
    return b`
      <div class="year">
        <label for="year">${this._('Year')}</label>
        <input
          id="year"
          type="number"
          min="1"
          max="9999"
          .value=${`${this._year}`}
          @change=${this._handleYear}
        />
      </div>
      <h4>${this._('Belongs to')}</h4>
      ${this._renderParents()}
      <h4>${this._('Names')}</h4>
      ${this._renderNames(object)}
      <h4>${this._('Type')}</h4>
      ${this._renderTypes(object)}
      ${object.position
        ? b`<h4>${this._('Coordinates')}</h4>
            ${this._renderPosition(object.position)}`
        : ''}
      ${object.population?.length > 0
        ? b`<h4>${this._('Population')}</h4>
            ${this._renderPopulation(object.population)}`
        : ''}
    `
  }

  _handleYear(e) {
    const year = Number(e.target.value);
    if (Number.isInteger(year) && year >= 1 && year <= 9999) {
      this._setYear(year);
    } else {
      e.target.value = `${this._year}`;
    }
  }

  _renderParents() {
    if (!this._parents) {
      return this._parentsFailed
        ? this._renderRetry(this._loadParents)
        : this._renderProgress()
    }
    const parents = this._branchParents;
    const branches = this._branches;
    const applying = appliesIn(parents, this._year);
    const rows = parents
      .map(parent => {
        const used = parent.relations.filter(r => applying.includes(r));
        // The relation closest to the year names the period to jump to
        const [relation] =
          used.length > 0
            ? used
            : [...parent.relations].sort(
                (a, b) =>
                  Math.abs(closestYear(a, this._year) - this._year) -
                  Math.abs(closestYear(b, this._year) - this._year)
              );
        return {...parent, applies: used.length > 0, relation}
      })
      .sort(
        (a, b) =>
          Number(b.applies) - Number(a.applies) ||
          (getSpan(b.relation).end?.year ?? 0) -
            (getSpan(a.relation).end?.year ?? 0)
      );
    return b`
      ${branches.length > 1
        ? b`<div class="chips">
            ${branches.map(branch =>
              this._renderChip(
                this._(BRANCH_LABELS[branch]),
                branch === this._branch,
                () => this._setBranch(branch)
              )
            )}
          </div>`
        : ''}
      ${applying.length === 0
        ? b`<p class="secondary">
            ${this._('GOV has no information for the year %s.', this._year)}
          </p>`
        : ''}
      <ul>
        ${rows.map(row => b`<li>${this._renderParent(row)}</li>`)}
      </ul>
      ${this._parentsFailed ? this._renderRetry(this._loadLevels) : ''}
    `
  }

  _renderRetry(retry) {
    return b`
      <p class="error">${this._('Some data from GOV could not be loaded.')}</p>
      <md-outlined-button @click=${() => retry.call(this)}
        >${this._('Try again')}</md-outlined-button
      >
    `
  }

  _renderParent({object, relations, relation, applies}) {
    const year = closestYear(relation, this._year);
    const periods = relations
      .map(item => this._period(item) || this._('undated'))
      .join(', ');
    const canJump = !applies && isDated(relation);
    return b`
      <div class="row ${applies ? '' : 'muted'}">
        <div class="main">
          <div class="value">${this._name(object, year)}</div>
          <div class="secondary">
            ${[this._types(object, year), periods].filter(Boolean).join(' · ')}
          </div>
          ${applies ? this._renderLevels(this._levelsAbove(object.id)) : ''}
        </div>
        ${canJump
          ? b`<div class="end">
              <md-text-button @click=${() => this._setYear(year)}
                >${this._('Show %s', year)}</md-text-button
              >
            </div>`
          : ''}
      </div>
    `
  }

  // The levels above a direct parent, unless another direct parent already
  // leads to it, as a district does that contains the municipality
  _levelsAbove(id) {
    const isShown = [...(this._levels ?? [])].some(
      ([other, nodes]) => other !== id && includesObject(nodes, id)
    );
    return isShown ? [] : this._levels?.get(id)
  }

  _renderLevels(nodes) {
    if (!nodes?.length) return ''
    return b`
      <ul class="levels">
        ${nodes.map(
          ({object, relation, parents}) => b`
            <li>
              ${this._name(object, this._year)}
              <span class="secondary"
                >${[
                  this._types(object, this._year),
                  isDated(relation) ? '' : this._('undated'),
                ]
                  .filter(Boolean)
                  .join(' · ')}</span
              >
              ${this._renderLevels(parents)}
            </li>
          `
        )}
      </ul>
    `
  }

  // The end of a row for editors: a mark if Gramps has the value, or a button
  _renderTransfer(isPresent, label, onClick) {
    if (!this._canEdit) return ''
    return b`<div class="end">
      ${isPresent
        ? b`<span class="secondary present"
            ><grampsjs-icon
              path=${mdiCheck}
              color="currentColor"
              height="18"
              width="18"
            ></grampsjs-icon
            >${this._('In Gramps')}</span
          >`
        : b`<md-outlined-button ?disabled=${this._saving} @click=${onClick}
            >${label}</md-outlined-button
          >`}
    </div>`
  }

  _renderNames(object) {
    const names = (object.name ?? []).filter(({value}) => value?.trim());
    const sorted = [...names].sort(
      (a, b) =>
        Number(holdsIn(b, this._year)) - Number(holdsIn(a, this._year))
    );
    return b`<ul>
      ${sorted.map(
        name => b`
          <li>
            <div class="row ${holdsIn(name, this._year) ? '' : 'muted'}">
              <div class="main">
                <div class="value">${name.value}</div>
                <div class="secondary">
                  ${[languageName(name.lang, this._lang), this._period(name)]
                    .filter(Boolean)
                    .join(' · ')}
                </div>
              </div>
              ${this._renderTransfer(
                hasName(this.data, name.value),
                this._('Add'),
                () => this._save(place => addName(place, name))
              )}
            </div>
          </li>
        `
      )}
    </ul>`
  }

  _renderTypes(object) {
    // GOV sometimes lists a type twice, or once per period
    const byValue = new Map()
    ;(object.type ?? []).forEach(type => {
      byValue.set(type.value, [...(byValue.get(type.value) ?? []), type]);
    });
    const current = getPlaceType(this.data);
    const rows = [...byValue].map(([value, items]) => ({
      value,
      holds: items.some(item => holdsIn(item, this._year)),
      periods: [...new Set(items.map(item => this._period(item)))]
        .filter(Boolean)
        .join(', '),
    }));
    rows.sort((a, b) => Number(b.holds) - Number(a.holds));
    return b`<ul>
      ${rows.map(({value, holds, periods}) => {
        const label = typeLabel(value, this._lang);
        const type = toGrampsType(value, this._lang);
        const isPresent = type === current || isGrampsType(value, current);
        const details = [periods];
        if (this._canEdit) {
          if (this._(type).toLowerCase() !== label.toLowerCase()) {
            details.push(this._('“%s” in Gramps', this._(type)));
          }
          if (!isPresent && current) {
            details.push(this._('Currently “%s”', this._(current)));
          }
        }
        return b`
          <li>
            <div class="row ${holds ? '' : 'muted'}">
              <div class="main">
                <div class="value">${label}</div>
                <div class="secondary">
                  ${details.filter(Boolean).join(' · ')}
                </div>
              </div>
              ${this._renderTransfer(
                isPresent,
                current ? this._('Replace') : this._('Add'),
                () => this._handleType(value)
              )}
            </div>
          </li>
        `
      })}
    </ul>`
  }

  _renderPosition(position) {
    const hasPosition = Boolean(this.data?.lat || this.data?.long);
    const km = distance(getCoordinates(this.data), position);
    const isPresent = km !== null && km < SAME_POSITION_KM;
    let detail = '';
    if (!hasPosition) {
      detail = this._('No coordinates in Gramps yet');
    } else if (km !== null && !isPresent) {
      detail =
        km < 1
          ? this._(
              '%s m from the coordinates in Gramps',
              this._number(km * 1000)
            )
          : this._(
              '%s km from the coordinates in Gramps',
              this._number(km, km < 10 ? 1 : 0)
            );
    }
    return b`
      <div class="row">
        <div class="main">
          <div class="value">${position.lat}, ${position.lon}</div>
          ${this._canEdit ? b`<div class="secondary">${detail}</div>` : ''}
        </div>
        ${this._renderTransfer(
          isPresent,
          hasPosition ? this._('Replace') : this._('Add'),
          () => this._handlePosition(position)
        )}
      </div>
    `
  }

  // The figure closest to the year, or all of them in order
  _renderPopulation(population) {
    const figures = new Map();
    population.forEach(item => {
      const period = this._period(item);
      figures.set(`${period}|${item.value}`, {item, period});
    });
    const all = [...figures.values()];
    const gap = ({item}) =>
      isDated(item)
        ? Math.abs(closestYear(item, this._year) - this._year)
        : Infinity;
    const start = ({item}) => {
      const {begin, end} = getSpan(item);
      return (begin ?? end)?.year ?? Infinity
    };
    const closest = all.reduce((a, b) => (gap(b) < gap(a) ? b : a));
    const shown = this._showAllPopulation
      ? [...all].sort((a, b) => start(a) - start(b) || 0)
      : [closest];
    return b`
      <ul>
        ${shown.map(
          ({item, period}) => b`<li>
            ${Number.isFinite(Number(item.value))
              ? this._number(Number(item.value))
              : item.value}
            <span class="secondary">${period}</span>
          </li>`
        )}
      </ul>
      ${all.length > 1 && !this._showAllPopulation
        ? b`<md-text-button
            @click=${() => {
              this._showAllPopulation = true;
            }}
            >${this._(
              'Show all %s figures',
              this._number(all.length)
            )}</md-text-button
          >`
        : ''}
    `
  }
}

/*
GOV plugin for Gramps Web: a section on place pages that links places to GOV
and shows and transfers its data
*/


async function register(host) {
  window.customElements.define('gov-place', GovPlace);
  await host.ready();
  host.registerTranslations(translations);
  host.registerObjectSection({
    name: 'place',
    tag: 'gov-place',
    title: 'Historical gazetteer (GOV)',
    objectTypes: ['place'],
    // The section shows itself: users who cannot edit see linked places only
    initiallyHidden: true,
  });
}

export { register };
