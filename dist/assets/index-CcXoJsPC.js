var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var ee=Array.isArray;function S(){}var C={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e,t){return T(e.type,t,e.props)}function E(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ne(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var re=/\/+/g;function ie(e,t){return typeof e==`object`&&e&&e.key!=null?ne(``+e.key):t.toString(36)}function ae(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(S,S):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function oe(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,oe(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ie(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(re,`$&/`)+`/`),oe(o,r,i,``,function(e){return e})):o!=null&&(E(o)&&(o=te(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(re,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ie(a,u),c+=oe(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ie(a,u++),c+=oe(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return oe(ae(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function se(e,t,n){if(e==null)return e;var r=[],i=0;return oe(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ce(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var D=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},O={map:se,forEach:function(e,t,n){se(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return se(e,function(){t++}),t},toArray:function(e){return se(e,function(e){return e})||[]},only:function(e){if(!E(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=O,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!w.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)w.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=E,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ce}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=C.T,n={};C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(S,D)}catch(e){D(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}},e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.2.5`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,ee||(ee=!0,E());else{var t=n(l);t!==null&&ie(x,t.startTime-e)}}var ee=!1,S=-1,C=5,w=-1;function T(){return g?!0:!(e.unstable_now()-w<C)}function te(){if(g=!1,ee){var t=e.unstable_now();w=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(S),S=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&T());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ie(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?E():ee=!1}}}var E;if(typeof y==`function`)E=function(){y(te)};else if(typeof MessageChannel<`u`){var ne=new MessageChannel,re=ne.port2;ne.port1.onmessage=te,E=function(){re.postMessage(null)}}else E=function(){_(te,0)};function ie(t,n){S=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):C=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(S),S=-1):h=!0,ie(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,E()))),r},e.unstable_shouldYield=T,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.5`})),m=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),ee=Symbol.for(`react.consumer`),S=Symbol.for(`react.context`),C=Symbol.for(`react.forward_ref`),w=Symbol.for(`react.suspense`),T=Symbol.for(`react.suspense_list`),te=Symbol.for(`react.memo`),E=Symbol.for(`react.lazy`),ne=Symbol.for(`react.activity`),re=Symbol.for(`react.memo_cache_sentinel`),ie=Symbol.iterator;function ae(e){return typeof e!=`object`||!e?null:(e=ie&&e[ie]||e[`@@iterator`],typeof e==`function`?e:null)}var oe=Symbol.for(`react.client.reference`);function se(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===oe?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case w:return`Suspense`;case T:return`SuspenseList`;case ne:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case S:return e.displayName||`Context`;case ee:return(e._context.displayName||`Context`)+`.Consumer`;case C:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case te:return t=e.displayName||null,t===null?se(e.type)||`Memo`:t;case E:t=e._payload,e=e._init;try{return se(e(t))}catch{}}return null}var ce=Array.isArray,D=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},ue=[],de=-1;function fe(e){return{current:e}}function pe(e){0>de||(e.current=ue[de],ue[de]=null,de--)}function k(e,t){de++,ue[de]=e.current,e.current=t}var me=fe(null),he=fe(null),ge=fe(null),_e=fe(null);function ve(e,t){switch(k(ge,t),k(he,e),k(me,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}pe(me),k(me,e)}function ye(){pe(me),pe(he),pe(ge)}function be(e){e.memoizedState!==null&&k(_e,e);var t=me.current,n=Hd(t,e.type);t!==n&&(k(he,e),k(me,n))}function xe(e){he.current===e&&(pe(me),pe(he)),_e.current===e&&(pe(_e),Qf._currentValue=le)}var Se,Ce;function we(e){if(Se===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Se=t&&t[1]||``,Ce=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Se+e+Ce}var Te=!1;function Ee(e,t){if(!e||Te)return``;Te=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,`props`,{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,`name`,{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Te=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?we(n):``}function De(e,t){switch(e.tag){case 26:case 27:case 5:return we(e.type);case 16:return we(`Lazy`);case 13:return e.child!==t&&t!==null?we(`Suspense Fallback`):we(`Suspense`);case 19:return we(`SuspenseList`);case 0:case 15:return Ee(e.type,!1);case 11:return Ee(e.type.render,!1);case 1:return Ee(e.type,!0);case 31:return we(`Activity`);default:return``}}function Oe(e){try{var t=``,n=null;do t+=De(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ke=Object.prototype.hasOwnProperty,Ae=t.unstable_scheduleCallback,je=t.unstable_cancelCallback,Me=t.unstable_shouldYield,Ne=t.unstable_requestPaint,Pe=t.unstable_now,Fe=t.unstable_getCurrentPriorityLevel,Ie=t.unstable_ImmediatePriority,Le=t.unstable_UserBlockingPriority,Re=t.unstable_NormalPriority,ze=t.unstable_LowPriority,Be=t.unstable_IdlePriority,Ve=t.log,He=t.unstable_setDisableYieldValue,Ue=null,We=null;function Ge(e){if(typeof Ve==`function`&&He(e),We&&typeof We.setStrictMode==`function`)try{We.setStrictMode(Ue,e)}catch{}}var Ke=Math.clz32?Math.clz32:Ye,qe=Math.log,Je=Math.LN2;function Ye(e){return e>>>=0,e===0?32:31-(qe(e)/Je|0)|0}var Xe=256,Ze=262144,Qe=4194304;function $e(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function et(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=$e(n))):i=$e(o):i=$e(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=$e(n))):i=$e(o)):i=$e(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function tt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function nt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rt(){var e=Qe;return Qe<<=1,!(Qe&62914560)&&(Qe=4194304),e}function it(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function at(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ot(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ke(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&st(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function st(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ke(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function ct(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ke(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function lt(e,t){var n=t&-t;return n=n&42?1:ut(n),(n&(e.suspendedLanes|t))===0?n:0}function ut(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function dt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function ft(){var e=O.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function pt(e,t){var n=O.p;try{return O.p=e,t()}finally{O.p=n}}var mt=Math.random().toString(36).slice(2),ht=`__reactFiber$`+mt,gt=`__reactProps$`+mt,_t=`__reactContainer$`+mt,vt=`__reactEvents$`+mt,yt=`__reactListeners$`+mt,bt=`__reactHandles$`+mt,xt=`__reactResources$`+mt,St=`__reactMarker$`+mt;function Ct(e){delete e[ht],delete e[gt],delete e[vt],delete e[yt],delete e[bt]}function wt(e){var t=e[ht];if(t)return t;for(var n=e.parentNode;n;){if(t=n[_t]||n[ht]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[ht])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function Tt(e){if(e=e[ht]||e[_t]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Et(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Dt(e){var t=e[xt];return t||=e[xt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function A(e){e[St]=!0}var Ot=new Set,kt={};function At(e,t){jt(e,t),jt(e+`Capture`,t)}function jt(e,t){for(kt[e]=t,e=0;e<t.length;e++)Ot.add(t[e])}var Mt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Nt={},Pt={};function Ft(e){return ke.call(Pt,e)?!0:ke.call(Nt,e)?!1:Mt.test(e)?Pt[e]=!0:(Nt[e]=!0,!1)}function It(e,t,n){if(Ft(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function Lt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Rt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function zt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Bt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Vt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ht(e){if(!e._valueTracker){var t=Bt(e)?`checked`:`value`;e._valueTracker=Vt(e,t,``+e[t])}}function Ut(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Bt(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Wt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Gt=/[\n"\\]/g;function Kt(e){return e.replace(Gt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function qt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+zt(t)):e.value!==``+zt(t)&&(e.value=``+zt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Yt(e,o,zt(n)):Yt(e,o,zt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+zt(s):e.removeAttribute(`name`)}function Jt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Ht(e);return}n=n==null?``:``+zt(n),t=t==null?n:``+zt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Ht(e)}function Yt(e,t,n){t===`number`&&Wt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Xt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+zt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Zt(e,t,n){if(t!=null&&(t=``+zt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+zt(n)}function Qt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ce(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=zt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Ht(e)}function $t(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var en=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function tn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||en.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function nn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&tn(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&tn(e,o,t[o])}function rn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var an=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),on=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function sn(e){return on.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function cn(){}var ln=null;function un(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var dn=null,fn=null;function pn(e){var t=Tt(e);if(t&&(e=t.stateNode)){var n=e[gt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(qt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Kt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[gt]||null;if(!a)throw Error(i(90));qt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Ut(r)}break a;case`textarea`:Zt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Xt(e,!!n.multiple,t,!1)}}}var mn=!1;function hn(e,t,n){if(mn)return e(t,n);mn=!0;try{return e(t)}finally{if(mn=!1,(dn!==null||fn!==null)&&(bu(),dn&&(t=dn,e=fn,fn=dn=null,pn(t),e)))for(t=0;t<e.length;t++)pn(e[t])}}function gn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[gt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var _n=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),vn=!1;if(_n)try{var yn={};Object.defineProperty(yn,`passive`,{get:function(){vn=!0}}),window.addEventListener(`test`,yn,yn),window.removeEventListener(`test`,yn,yn)}catch{vn=!1}var bn=null,xn=null,Sn=null;function Cn(){if(Sn)return Sn;var e,t=xn,n=t.length,r,i=`value`in bn?bn.value:bn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Sn=i.slice(e,1<r?1-r:void 0)}function wn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Tn(){return!0}function En(){return!1}function Dn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Tn:En,this.isPropagationStopped=En,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Tn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Tn)},persist:function(){},isPersistent:Tn}),t}var On={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kn=Dn(On),An=h({},On,{view:0,detail:0}),jn=Dn(An),Mn,Nn,Pn,Fn=h({},An,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Pn&&(Pn&&e.type===`mousemove`?(Mn=e.screenX-Pn.screenX,Nn=e.screenY-Pn.screenY):Nn=Mn=0,Pn=e),Mn)},movementY:function(e){return`movementY`in e?e.movementY:Nn}}),In=Dn(Fn),Ln=Dn(h({},Fn,{dataTransfer:0})),Rn=Dn(h({},An,{relatedTarget:0})),zn=Dn(h({},On,{animationName:0,elapsedTime:0,pseudoElement:0})),Bn=Dn(h({},On,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Vn=Dn(h({},On,{data:0})),Hn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Un={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Wn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Gn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Wn[e])?!!t[e]:!1}function Kn(){return Gn}var qn=Dn(h({},An,{key:function(e){if(e.key){var t=Hn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=wn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Un[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kn,charCode:function(e){return e.type===`keypress`?wn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?wn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Jn=Dn(h({},Fn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Yn=Dn(h({},An,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kn})),Xn=Dn(h({},On,{propertyName:0,elapsedTime:0,pseudoElement:0})),Zn=Dn(h({},Fn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Qn=Dn(h({},On,{newState:0,oldState:0})),j=[9,13,27,32],$n=_n&&`CompositionEvent`in window,er=null;_n&&`documentMode`in document&&(er=document.documentMode);var tr=_n&&`TextEvent`in window&&!er,nr=_n&&(!$n||er&&8<er&&11>=er),rr=` `,ir=!1;function ar(e,t){switch(e){case`keyup`:return j.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function or(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var sr=!1;function cr(e,t){switch(e){case`compositionend`:return or(t);case`keypress`:return t.which===32?(ir=!0,rr):null;case`textInput`:return e=t.data,e===rr&&ir?null:e;default:return null}}function lr(e,t){if(sr)return e===`compositionend`||!$n&&ar(e,t)?(e=Cn(),Sn=xn=bn=null,sr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return nr&&t.locale!==`ko`?null:t.data;default:return null}}var ur={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!ur[e.type]:t===`textarea`}function fr(e,t,n,r){dn?fn?fn.push(r):fn=[r]:dn=r,t=Ed(t,`onChange`),0<t.length&&(n=new kn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var pr=null,mr=null;function hr(e){yd(e,0)}function gr(e){if(Ut(Et(e)))return e}function _r(e,t){if(e===`change`)return t}var vr=!1;if(_n){var yr;if(_n){var br=`oninput`in document;if(!br){var xr=document.createElement(`div`);xr.setAttribute(`oninput`,`return;`),br=typeof xr.oninput==`function`}yr=br}else yr=!1;vr=yr&&(!document.documentMode||9<document.documentMode)}function Sr(){pr&&(pr.detachEvent(`onpropertychange`,Cr),mr=pr=null)}function Cr(e){if(e.propertyName===`value`&&gr(mr)){var t=[];fr(t,mr,e,un(e)),hn(hr,t)}}function wr(e,t,n){e===`focusin`?(Sr(),pr=t,mr=n,pr.attachEvent(`onpropertychange`,Cr)):e===`focusout`&&Sr()}function Tr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return gr(mr)}function Er(e,t){if(e===`click`)return gr(t)}function Dr(e,t){if(e===`input`||e===`change`)return gr(t)}function Or(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var kr=typeof Object.is==`function`?Object.is:Or;function Ar(e,t){if(kr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ke.call(t,i)||!kr(e[i],t[i]))return!1}return!0}function jr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Mr(e,t){var n=jr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=jr(n)}}function Nr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Nr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Pr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Wt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Wt(e.document)}return t}function Fr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Ir=_n&&`documentMode`in document&&11>=document.documentMode,Lr=null,Rr=null,zr=null,Br=!1;function Vr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Br||Lr==null||Lr!==Wt(r)||(r=Lr,`selectionStart`in r&&Fr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),zr&&Ar(zr,r)||(zr=r,r=Ed(Rr,`onSelect`),0<r.length&&(t=new kn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Lr)))}function Hr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Ur={animationend:Hr(`Animation`,`AnimationEnd`),animationiteration:Hr(`Animation`,`AnimationIteration`),animationstart:Hr(`Animation`,`AnimationStart`),transitionrun:Hr(`Transition`,`TransitionRun`),transitionstart:Hr(`Transition`,`TransitionStart`),transitioncancel:Hr(`Transition`,`TransitionCancel`),transitionend:Hr(`Transition`,`TransitionEnd`)},Wr={},Gr={};_n&&(Gr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Ur.animationend.animation,delete Ur.animationiteration.animation,delete Ur.animationstart.animation),`TransitionEvent`in window||delete Ur.transitionend.transition);function Kr(e){if(Wr[e])return Wr[e];if(!Ur[e])return e;var t=Ur[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Gr)return Wr[e]=t[n];return e}var qr=Kr(`animationend`),Jr=Kr(`animationiteration`),Yr=Kr(`animationstart`),Xr=Kr(`transitionrun`),Zr=Kr(`transitionstart`),Qr=Kr(`transitioncancel`),$r=Kr(`transitionend`),ei=new Map,ti=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ti.push(`scrollEnd`);function ni(e,t){ei.set(e,t),At(t,[e])}var ri=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ii=[],ai=0,oi=0;function si(){for(var e=ai,t=oi=ai=0;t<e;){var n=ii[t];ii[t++]=null;var r=ii[t];ii[t++]=null;var i=ii[t];ii[t++]=null;var a=ii[t];if(ii[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&di(n,i,a)}}function ci(e,t,n,r){ii[ai++]=e,ii[ai++]=t,ii[ai++]=n,ii[ai++]=r,oi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function li(e,t,n,r){return ci(e,t,n,r),fi(e)}function ui(e,t){return ci(e,null,null,t),fi(e)}function di(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ke(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function fi(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var pi={};function mi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hi(e,t,n,r){return new mi(e,t,n,r)}function gi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _i(e,t){var n=e.alternate;return n===null?(n=hi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function vi(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function yi(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)gi(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,me.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case ne:return e=hi(31,n,t,a),e.elementType=ne,e.lanes=o,e;case y:return bi(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=hi(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case w:return e=hi(13,n,t,a),e.elementType=w,e.lanes=o,e;case T:return e=hi(19,n,t,a),e.elementType=T,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case S:s=10;break a;case ee:s=9;break a;case C:s=11;break a;case te:s=14;break a;case E:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=hi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function bi(e,t,n,r){return e=hi(7,e,r,t),e.lanes=n,e}function xi(e,t,n){return e=hi(6,e,null,t),e.lanes=n,e}function Si(e){var t=hi(18,null,null,0);return t.stateNode=e,t}function Ci(e,t,n){return t=hi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var wi=new WeakMap;function Ti(e,t){if(typeof e==`object`&&e){var n=wi.get(e);return n===void 0?(t={value:e,source:t,stack:Oe(t)},wi.set(e,t),t):n}return{value:e,source:t,stack:Oe(t)}}var Ei=[],Di=0,Oi=null,ki=0,Ai=[],ji=0,Mi=null,Ni=1,Pi=``;function Fi(e,t){Ei[Di++]=ki,Ei[Di++]=Oi,Oi=e,ki=t}function Ii(e,t,n){Ai[ji++]=Ni,Ai[ji++]=Pi,Ai[ji++]=Mi,Mi=e;var r=Ni;e=Pi;var i=32-Ke(r)-1;r&=~(1<<i),n+=1;var a=32-Ke(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Ni=1<<32-Ke(t)+i|n<<i|r,Pi=a+e}else Ni=1<<a|n<<i|r,Pi=e}function Li(e){e.return!==null&&(Fi(e,1),Ii(e,1,0))}function Ri(e){for(;e===Oi;)Oi=Ei[--Di],Ei[Di]=null,ki=Ei[--Di],Ei[Di]=null;for(;e===Mi;)Mi=Ai[--ji],Ai[ji]=null,Pi=Ai[--ji],Ai[ji]=null,Ni=Ai[--ji],Ai[ji]=null}function zi(e,t){Ai[ji++]=Ni,Ai[ji++]=Pi,Ai[ji++]=Mi,Ni=t.id,Pi=t.overflow,Mi=e}var Bi=null,M=null,N=!1,Vi=null,Hi=!1,Ui=Error(i(519));function Wi(e){throw Xi(Ti(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Ui}function Gi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[ht]=e,t[gt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Jt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Qt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=cn),t=!0):t=!1,t||Wi(e,!0)}function Ki(e){for(Bi=e.return;Bi;)switch(Bi.tag){case 5:case 31:case 13:Hi=!1;return;case 27:case 3:Hi=!0;return;default:Bi=Bi.return}}function qi(e){if(e!==Bi)return!1;if(!N)return Ki(e),N=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&M&&Wi(e),Ki(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=uf(e)}else t===27?(t=M,Zd(e.type)?(e=lf,lf=null,M=e):M=t):M=Bi?cf(e.stateNode.nextSibling):null;return!0}function Ji(){M=Bi=null,N=!1}function Yi(){var e=Vi;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),Vi=null),e}function Xi(e){Vi===null?Vi=[e]:Vi.push(e)}var Zi=fe(null),Qi=null,$i=null;function ea(e,t,n){k(Zi,t._currentValue),t._currentValue=n}function ta(e){e._currentValue=Zi.current,pe(Zi)}function na(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ra(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),na(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),na(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ia(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;kr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===_e.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&ra(t,e,n,r),t.flags|=262144}function aa(e){for(e=e.firstContext;e!==null;){if(!kr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function oa(e){Qi=e,$i=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function sa(e){return la(Qi,e)}function ca(e,t){return Qi===null&&oa(e),la(e,t)}function la(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},$i===null){if(e===null)throw Error(i(308));$i=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else $i=$i.next=t;return n}var ua=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},da=t.unstable_scheduleCallback,fa=t.unstable_NormalPriority,P={$$typeof:S,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pa(){return{controller:new ua,data:new Map,refCount:0}}function ma(e){e.refCount--,e.refCount===0&&da(fa,function(){e.controller.abort()})}var ha=null,ga=0,_a=0,va=null;function ya(e,t){if(ha===null){var n=ha=[];ga=0,_a=dd(),va={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ga++,t.then(ba,ba),t}function ba(){if(--ga===0&&ha!==null){va!==null&&(va.status=`fulfilled`);var e=ha;ha=null,_a=0,va=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function xa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Sa=D.S;D.S=function(e,t){eu=Pe(),typeof t==`object`&&t&&typeof t.then==`function`&&ya(e,t),Sa!==null&&Sa(e,t)};var Ca=fe(null);function wa(){var e=Ca.current;return e===null?K.pooledCache:e}function Ta(e,t){t===null?k(Ca,Ca.current):k(Ca,t.pool)}function Ea(){var e=wa();return e===null?null:{parent:P._currentValue,pool:e}}var Da=Error(i(460)),Oa=Error(i(474)),ka=Error(i(542)),Aa={then:function(){}};function ja(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ma(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(cn,cn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ia(e),e;default:if(typeof t.status==`string`)t.then(cn,cn);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ia(e),e}throw Pa=t,Da}}function Na(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Pa=e,Da):e}}var Pa=null;function Fa(){if(Pa===null)throw Error(i(459));var e=Pa;return Pa=null,e}function Ia(e){if(e===Da||e===ka)throw Error(i(483))}var La=null,Ra=0;function za(e){var t=Ra;return Ra+=1,La===null&&(La=[]),Ma(La,e,t)}function Ba(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Va(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Ha(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=_i(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=xi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===E&&Na(i)===t.type)?(t=a(t,n.props),Ba(t,n),t.return=e,t):(t=yi(n.type,n.key,n.props,null,e.mode,r),Ba(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ci(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=bi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=xi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=yi(t.type,t.key,t.props,null,e.mode,n),Ba(n,t),n.return=e,n;case v:return t=Ci(t,e.mode,n),t.return=e,t;case E:return t=Na(t),f(e,t,n)}if(ce(t)||ae(t))return t=bi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,za(t),n);if(t.$$typeof===S)return f(e,ca(e,t),n);Va(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case E:return n=Na(n),p(e,t,n,r)}if(ce(n)||ae(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,za(n),r);if(n.$$typeof===S)return p(e,t,ca(e,n),r);Va(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case E:return r=Na(r),m(e,t,n,r,i)}if(ce(r)||ae(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,za(r),i);if(r.$$typeof===S)return m(e,t,n,ca(t,r),i);Va(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),N&&Fi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return N&&Fi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),N&&Fi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),N&&Fi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return N&&Fi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),N&&Fi(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===E&&Na(l)===r.type){n(e,r.sibling),c=a(r,o.props),Ba(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=bi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=yi(o.type,o.key,o.props,null,e.mode,c),Ba(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=Ci(o,e.mode,c),c.return=e,e=c}return s(e);case E:return o=Na(o),b(e,r,o,c)}if(ce(o))return h(e,r,o,c);if(ae(o)){if(l=ae(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,za(o),c);if(o.$$typeof===S)return b(e,r,ca(e,o),c);Va(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=xi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Ra=0;var i=b(e,t,n,r);return La=null,i}catch(t){if(t===Da||t===ka)throw t;var a=hi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ua=Ha(!0),Wa=Ha(!1),Ga=!1;function Ka(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qa(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ja(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ya(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=fi(e),di(e,null,n),t}return ci(e,r,t,n),fi(e)}function Xa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ct(e,n)}}function Za(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Qa=!1;function $a(){if(Qa){var e=va;if(e!==null)throw e}}function eo(e,t,n,r){Qa=!1;var i=e.updateQueue;Ga=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===_a&&(Qa=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:Ga=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function to(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function no(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)to(n[e],t)}var ro=fe(null),io=fe(0);function ao(e,t){e=Wl,k(io,e),k(ro,t),Wl=e|t.baseLanes}function oo(){k(io,Wl),k(ro,ro.current)}function so(){Wl=io.current,pe(ro),pe(io)}var co=fe(null),lo=null;function uo(e){var t=e.alternate;k(F,F.current&1),k(co,e),lo===null&&(t===null||ro.current!==null||t.memoizedState!==null)&&(lo=e)}function fo(e){k(F,F.current),k(co,e),lo===null&&(lo=e)}function po(e){e.tag===22?(k(F,F.current),k(co,e),lo===null&&(lo=e)):mo(e)}function mo(){k(F,F.current),k(co,co.current)}function ho(e){pe(co),lo===e&&(lo=null),pe(F)}var F=fe(0);function go(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var _o=0,I=null,L=null,R=null,vo=!1,yo=!1,bo=!1,xo=0,So=0,Co=null,wo=0;function z(){throw Error(i(321))}function To(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!kr(e[n],t[n]))return!1;return!0}function Eo(e,t,n,r,i,a){return _o=a,I=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,D.H=e===null||e.memoizedState===null?Hs:Us,bo=!1,a=n(r,i),bo=!1,yo&&(a=Oo(t,n,r,i)),Do(e),a}function Do(e){D.H=Vs;var t=L!==null&&L.next!==null;if(_o=0,R=L=I=null,vo=!1,So=0,Co=null,t)throw Error(i(300));e===null||V||(e=e.dependencies,e!==null&&aa(e)&&(V=!0))}function Oo(e,t,n,r){I=e;var a=0;do{if(yo&&(Co=null),So=0,yo=!1,25<=a)throw Error(i(301));if(a+=1,R=L=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}D.H=Ws,o=t(n,r)}while(yo);return o}function ko(){var e=D.H,t=e.useState()[0];return t=typeof t.then==`function`?Fo(t):t,e=e.useState()[0],(L===null?null:L.memoizedState)!==e&&(I.flags|=1024),t}function Ao(){var e=xo!==0;return xo=0,e}function jo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Mo(e){if(vo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}vo=!1}_o=0,R=L=I=null,yo=!1,So=xo=0,Co=null}function No(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return R===null?I.memoizedState=R=e:R=R.next=e,R}function B(){if(L===null){var e=I.alternate;e=e===null?null:e.memoizedState}else e=L.next;var t=R===null?I.memoizedState:R.next;if(t!==null)R=t,L=e;else{if(e===null)throw I.alternate===null?Error(i(467)):Error(i(310));L=e,e={memoizedState:L.memoizedState,baseState:L.baseState,baseQueue:L.baseQueue,queue:L.queue,next:null},R===null?I.memoizedState=R=e:R=R.next=e}return R}function Po(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fo(e){var t=So;return So+=1,Co===null&&(Co=[]),e=Ma(Co,e,t),t=I,(R===null?t.memoizedState:R.next)===null&&(t=t.alternate,D.H=t===null||t.memoizedState===null?Hs:Us),e}function Io(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Fo(e);if(e.$$typeof===S)return sa(e)}throw Error(i(438,String(e)))}function Lo(e){var t=null,n=I.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=I.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Po(),I.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=re;return t.index++,n}function Ro(e,t){return typeof t==`function`?t(e):t}function zo(e){return Bo(B(),L,e)}function Bo(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(_o&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===_a&&(d=!0);else if((_o&p)===p){u=u.next,p===_a&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,I.lanes|=p,Gl|=p;f=u.action,bo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,I.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!kr(o,e.memoizedState)&&(V=!0,d&&(n=va,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Vo(e){var t=B(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);kr(o,t.memoizedState)||(V=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Ho(e,t,n){var r=I,a=B(),o=N;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!kr((L||a).memoizedState,n);if(s&&(a.memoizedState=n,V=!0),a=a.queue,ps(Go.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||R!==null&&R.memoizedState.tag&1){if(r.flags|=2048,cs(9,{destroy:void 0},Wo.bind(null,r,a,n,t),null),K===null)throw Error(i(349));o||_o&127||Uo(r,t,n)}return n}function Uo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=I.updateQueue,t===null?(t=Po(),I.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Wo(e,t,n,r){t.value=n,t.getSnapshot=r,Ko(t)&&qo(e)}function Go(e,t,n){return n(function(){Ko(t)&&qo(e)})}function Ko(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!kr(e,n)}catch{return!0}}function qo(e){var t=ui(e,2);t!==null&&hu(t,e,2)}function Jo(e){var t=No();if(typeof e==`function`){var n=e;if(e=n(),bo){Ge(!0);try{n()}finally{Ge(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:e},t}function Yo(e,t,n,r){return e.baseState=n,Bo(e,L,typeof r==`function`?r:Ro)}function Xo(e,t,n,r,a){if(Rs(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};D.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Zo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Zo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=D.T,o={};D.T=o;try{var s=n(i,r),c=D.S;c!==null&&c(o,s),Qo(e,t,s)}catch(n){es(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),D.T=a}}else try{a=n(i,r),Qo(e,t,a)}catch(n){es(e,t,n)}}function Qo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){$o(e,t,n)},function(n){return es(e,t,n)}):$o(e,t,n)}function $o(e,t,n){t.status=`fulfilled`,t.value=n,ts(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Zo(e,n)))}function es(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,ts(t),t=t.next;while(t!==r)}e.action=null}function ts(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ns(e,t){return t}function rs(e,t){if(N){var n=K.formState;if(n!==null){a:{var r=I;if(N){if(M){b:{for(var i=M,a=Hi;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){M=cf(i.nextSibling),r=i.data===`F!`;break a}}Wi(r)}r=!1}r&&(t=n[0])}}return n=No(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:t},n.queue=r,n=Fs.bind(null,I,r),r.dispatch=n,r=Jo(!1),a=Ls.bind(null,I,!1,r.queue),r=No(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Xo.bind(null,I,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function is(e){return as(B(),L,e)}function as(e,t,n){if(t=Bo(e,t,ns)[0],e=zo(Ro)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Fo(t)}catch(e){throw e===Da?ka:e}else r=t;t=B();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(I.flags|=2048,cs(9,{destroy:void 0},os.bind(null,i,n),null)),[r,a,e]}function os(e,t){e.action=t}function ss(e){var t=B(),n=L;if(n!==null)return as(t,n,e);B(),t=t.memoizedState,n=B();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function cs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=I.updateQueue,t===null&&(t=Po(),I.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ls(){return B().memoizedState}function us(e,t,n,r){var i=No();I.flags|=e,i.memoizedState=cs(1|t,{destroy:void 0},n,r===void 0?null:r)}function ds(e,t,n,r){var i=B();r=r===void 0?null:r;var a=i.memoizedState.inst;L!==null&&r!==null&&To(r,L.memoizedState.deps)?i.memoizedState=cs(t,a,n,r):(I.flags|=e,i.memoizedState=cs(1|t,a,n,r))}function fs(e,t){us(8390656,8,e,t)}function ps(e,t){ds(2048,8,e,t)}function ms(e){I.flags|=4;var t=I.updateQueue;if(t===null)t=Po(),I.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function hs(e){var t=B().memoizedState;return ms({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function gs(e,t){return ds(4,2,e,t)}function _s(e,t){return ds(4,4,e,t)}function vs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ys(e,t,n){n=n==null?null:n.concat([e]),ds(4,4,vs.bind(null,t,e),n)}function bs(){}function xs(e,t){var n=B();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&To(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ss(e,t){var n=B();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&To(t,r[1]))return r[0];if(r=e(),bo){Ge(!0);try{e()}finally{Ge(!1)}}return n.memoizedState=[r,t],r}function Cs(e,t,n){return n===void 0||_o&1073741824&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),I.lanes|=e,Gl|=e,n)}function ws(e,t,n,r){return kr(n,t)?n:ro.current===null?!(_o&42)||_o&1073741824&&!(J&261930)?(V=!0,e.memoizedState=n):(e=mu(),I.lanes|=e,Gl|=e,t):(e=Cs(e,n,r),kr(e,t)||(V=!0),e)}function Ts(e,t,n,r,i){var a=O.p;O.p=a!==0&&8>a?a:8;var o=D.T,s={};D.T=s,Ls(e,!1,t,n);try{var c=i(),l=D.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Is(e,t,xa(c,r),pu(e)):Is(e,t,r,pu(e))}catch(n){Is(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{O.p=a,o!==null&&s.types!==null&&(o.types=s.types),D.T=o}}function Es(){}function Ds(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Os(e).queue;Ts(e,a,t,le,n===null?Es:function(){return ks(e),n(r)})}function Os(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:le},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ks(e){var t=Os(e);t.next===null&&(t=e.alternate.memoizedState),Is(e,t.next.queue,{},pu())}function As(){return sa(Qf)}function js(){return B().memoizedState}function Ms(){return B().memoizedState}function Ns(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Ja(n);var r=Ya(t,e,n);r!==null&&(hu(r,t,n),Xa(r,t,n)),t={cache:pa()},e.payload=t;return}t=t.return}}function Ps(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Rs(e)?zs(t,n):(n=li(e,t,n,r),n!==null&&(hu(n,e,r),Bs(n,t,r)))}function Fs(e,t,n){Is(e,t,n,pu())}function Is(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Rs(e))zs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,kr(s,o))return ci(e,t,i,0),K===null&&si(),!1}catch{}if(n=li(e,t,i,r),n!==null)return hu(n,e,r),Bs(n,t,r),!0}return!1}function Ls(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Rs(e)){if(t)throw Error(i(479))}else t=li(e,n,r,2),t!==null&&hu(t,e,2)}function Rs(e){var t=e.alternate;return e===I||t!==null&&t===I}function zs(e,t){yo=vo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Bs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ct(e,n)}}var Vs={readContext:sa,use:Io,useCallback:z,useContext:z,useEffect:z,useImperativeHandle:z,useLayoutEffect:z,useInsertionEffect:z,useMemo:z,useReducer:z,useRef:z,useState:z,useDebugValue:z,useDeferredValue:z,useTransition:z,useSyncExternalStore:z,useId:z,useHostTransitionStatus:z,useFormState:z,useActionState:z,useOptimistic:z,useMemoCache:z,useCacheRefresh:z};Vs.useEffectEvent=z;var Hs={readContext:sa,use:Io,useCallback:function(e,t){return No().memoizedState=[e,t===void 0?null:t],e},useContext:sa,useEffect:fs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),us(4194308,4,vs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return us(4194308,4,e,t)},useInsertionEffect:function(e,t){us(4,2,e,t)},useMemo:function(e,t){var n=No();t=t===void 0?null:t;var r=e();if(bo){Ge(!0);try{e()}finally{Ge(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=No();if(n!==void 0){var i=n(t);if(bo){Ge(!0);try{n(t)}finally{Ge(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ps.bind(null,I,e),[r.memoizedState,e]},useRef:function(e){var t=No();return e={current:e},t.memoizedState=e},useState:function(e){e=Jo(e);var t=e.queue,n=Fs.bind(null,I,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:bs,useDeferredValue:function(e,t){return Cs(No(),e,t)},useTransition:function(){var e=Jo(!1);return e=Ts.bind(null,I,e.queue,!0,!1),No().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=I,a=No();if(N){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||Uo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,fs(Go.bind(null,r,o,e),[e]),r.flags|=2048,cs(9,{destroy:void 0},Wo.bind(null,r,o,n,t),null),n},useId:function(){var e=No(),t=K.identifierPrefix;if(N){var n=Pi,r=Ni;n=(r&~(1<<32-Ke(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=xo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=wo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:As,useFormState:rs,useActionState:rs,useOptimistic:function(e){var t=No();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ls.bind(null,I,!0,n),n.dispatch=t,[e,t]},useMemoCache:Lo,useCacheRefresh:function(){return No().memoizedState=Ns.bind(null,I)},useEffectEvent:function(e){var t=No(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Us={readContext:sa,use:Io,useCallback:xs,useContext:sa,useEffect:ps,useImperativeHandle:ys,useInsertionEffect:gs,useLayoutEffect:_s,useMemo:Ss,useReducer:zo,useRef:ls,useState:function(){return zo(Ro)},useDebugValue:bs,useDeferredValue:function(e,t){return ws(B(),L.memoizedState,e,t)},useTransition:function(){var e=zo(Ro)[0],t=B().memoizedState;return[typeof e==`boolean`?e:Fo(e),t]},useSyncExternalStore:Ho,useId:js,useHostTransitionStatus:As,useFormState:is,useActionState:is,useOptimistic:function(e,t){return Yo(B(),L,e,t)},useMemoCache:Lo,useCacheRefresh:Ms};Us.useEffectEvent=hs;var Ws={readContext:sa,use:Io,useCallback:xs,useContext:sa,useEffect:ps,useImperativeHandle:ys,useInsertionEffect:gs,useLayoutEffect:_s,useMemo:Ss,useReducer:Vo,useRef:ls,useState:function(){return Vo(Ro)},useDebugValue:bs,useDeferredValue:function(e,t){var n=B();return L===null?Cs(n,e,t):ws(n,L.memoizedState,e,t)},useTransition:function(){var e=Vo(Ro)[0],t=B().memoizedState;return[typeof e==`boolean`?e:Fo(e),t]},useSyncExternalStore:Ho,useId:js,useHostTransitionStatus:As,useFormState:ss,useActionState:ss,useOptimistic:function(e,t){var n=B();return L===null?(n.baseState=e,[e,n.queue.dispatch]):Yo(n,L,e,t)},useMemoCache:Lo,useCacheRefresh:Ms};Ws.useEffectEvent=hs;function Gs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ks={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ja(r);i.payload=t,n!=null&&(i.callback=n),t=Ya(e,i,r),t!==null&&(hu(t,e,r),Xa(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ja(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ya(e,i,r),t!==null&&(hu(t,e,r),Xa(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Ja(n);r.tag=2,t!=null&&(r.callback=t),t=Ya(e,r,n),t!==null&&(hu(t,e,n),Xa(t,e,n))}};function qs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Ar(n,r)||!Ar(i,a):!0}function Js(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ks.enqueueReplaceState(t,t.state,null)}function Ys(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Xs(e){ri(e)}function Zs(e){console.error(e)}function Qs(e){ri(e)}function $s(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function ec(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function tc(e,t,n){return n=Ja(n),n.tag=3,n.payload={element:null},n.callback=function(){$s(e,t)},n}function nc(e){return e=Ja(e),e.tag=3,e}function rc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){ec(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){ec(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function ic(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ia(t,n,a,!0),n=co.current,n!==null){switch(n.tag){case 31:case 13:return lo===null?Du():n.alternate===null&&X===0&&(X=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Aa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===Aa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(N)return t=co.current,t===null?(r!==Ui&&(t=Error(i(423),{cause:r}),Xi(Ti(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ti(r,n),a=tc(e.stateNode,r,a),Za(e,a),X!==4&&(X=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Ui&&(e=Error(i(422),{cause:r}),Xi(Ti(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ti(o,n),Xl===null?Xl=[o]:Xl.push(o),X!==4&&(X=2),t===null)return!0;r=Ti(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=tc(n.stateNode,r,e),Za(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=nc(a),rc(a,e,n,r),Za(n,a),!1}n=n.return}while(n!==null);return!1}var ac=Error(i(461)),V=!1;function oc(e,t,n,r){t.child=e===null?Wa(t,null,n,r):Ua(t,e.child,n,r)}function sc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return oa(t),r=Eo(e,t,n,o,a,i),s=Ao(),e!==null&&!V?(jo(e,t,i),jc(e,t,i)):(N&&s&&Li(t),t.flags|=1,oc(e,t,r,i),t.child)}function cc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!gi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,lc(e,t,a,r,i)):(e=yi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Mc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Ar:n,n(o,r)&&e.ref===t.ref)return jc(e,t,i)}return t.flags|=1,e=_i(a,r),e.ref=t.ref,e.return=t,t.child=e}function lc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Ar(a,r)&&e.ref===t.ref)if(V=!1,t.pendingProps=r=a,Mc(e,i))e.flags&131072&&(V=!0);else return t.lanes=e.lanes,jc(e,t,i)}return _c(e,t,n,r,i)}function uc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return fc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ta(t,a===null?null:a.cachePool),a===null?oo():ao(t,a),po(t);else return r=t.lanes=536870912,fc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ta(t,null),oo(),mo(t)):(Ta(t,a.cachePool),ao(t,a),mo(t),t.memoizedState=null);return oc(e,t,i,n),t.child}function dc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function fc(e,t,n,r,i){var a=wa();return a=a===null?null:{parent:P._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ta(t,null),oo(),po(t),e!==null&&ia(e,t,r,!0),t.childLanes=i,null}function pc(e,t){return t=Ec({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function mc(e,t,n){return Ua(t,e.child,null,n),e=pc(t,t.pendingProps),e.flags|=2,ho(t),t.memoizedState=null,e}function hc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(N){if(r.mode===`hidden`)return e=pc(t,r),t.lanes=536870912,dc(null,e);if(fo(t),(e=M)?(e=rf(e,Hi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mi===null?null:{id:Ni,overflow:Pi},retryLane:536870912,hydrationErrors:null},n=Si(e),n.return=t,t.child=n,Bi=t,M=null)):e=null,e===null)throw Wi(t);return t.lanes=536870912,null}return pc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(fo(t),a)if(t.flags&256)t.flags&=-257,t=mc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if(V||ia(e,t,n,!1),a=(n&e.childLanes)!==0,V||a){if(r=K,r!==null&&(s=lt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ui(e,s),hu(r,e,s),ac;Du(),t=mc(e,t,n)}else e=o.treeContext,M=cf(s.nextSibling),Bi=t,N=!0,Vi=null,Hi=!1,e!==null&&zi(t,e),t=pc(t,r),t.flags|=4096;return t}return e=_i(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function gc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function _c(e,t,n,r,i){return oa(t),n=Eo(e,t,n,r,void 0,i),r=Ao(),e!==null&&!V?(jo(e,t,i),jc(e,t,i)):(N&&r&&Li(t),t.flags|=1,oc(e,t,n,i),t.child)}function vc(e,t,n,r,i,a){return oa(t),t.updateQueue=null,n=Oo(t,r,n,i),Do(e),r=Ao(),e!==null&&!V?(jo(e,t,a),jc(e,t,a)):(N&&r&&Li(t),t.flags|=1,oc(e,t,n,a),t.child)}function yc(e,t,n,r,i){if(oa(t),t.stateNode===null){var a=pi,o=n.contextType;typeof o==`object`&&o&&(a=sa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Ks,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ka(t),o=n.contextType,a.context=typeof o==`object`&&o?sa(o):pi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Gs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Ks.enqueueReplaceState(a,a.state,null),eo(t,r,a,i),$a(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ys(n,s);a.props=c;var l=a.context,u=n.contextType;o=pi,typeof u==`object`&&u&&(o=sa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Js(t,a,r,o),Ga=!1;var f=t.memoizedState;a.state=f,eo(t,r,a,i),$a(),l=t.memoizedState,s||f!==l||Ga?(typeof d==`function`&&(Gs(t,n,d,r),l=t.memoizedState),(c=Ga||qs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,qa(e,t),o=t.memoizedProps,u=Ys(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=pi,typeof l==`object`&&l&&(c=sa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Js(t,a,r,c),Ga=!1,f=t.memoizedState,a.state=f,eo(t,r,a,i),$a();var p=t.memoizedState;o!==d||f!==p||Ga||e!==null&&e.dependencies!==null&&aa(e.dependencies)?(typeof s==`function`&&(Gs(t,n,s,r),p=t.memoizedState),(u=Ga||qs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&aa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,gc(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ua(t,e.child,null,i),t.child=Ua(t,null,n,i)):oc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=jc(e,t,i),e}function bc(e,t,n,r){return Ji(),t.flags|=256,oc(e,t,n,r),t.child}var xc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Sc(e){return{baseLanes:e,cachePool:Ea()}}function Cc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function wc(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(F.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(N){if(a?uo(t):mo(t),(e=M)?(e=rf(e,Hi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mi===null?null:{id:Ni,overflow:Pi},retryLane:536870912,hydrationErrors:null},n=Si(e),n.return=t,t.child=n,Bi=t,M=null)):e=null,e===null)throw Wi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(mo(t),a=t.mode,c=Ec({mode:`hidden`,children:c},a),r=bi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=Sc(n),r.childLanes=Cc(e,s,n),t.memoizedState=xc,dc(null,r)):(uo(t),Tc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(uo(t),t.flags&=-257,t=Dc(e,t,n)):t.memoizedState===null?(mo(t),c=r.fallback,a=t.mode,r=Ec({mode:`visible`,children:r.children},a),c=bi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ua(t,e.child,null,n),r=t.child,r.memoizedState=Sc(n),r.childLanes=Cc(e,s,n),t.memoizedState=xc,t=dc(null,r)):(mo(t),t.child=e.child,t.flags|=128,t=null);else if(uo(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Xi({value:r,source:null,stack:null}),t=Dc(e,t,n)}else if(V||ia(e,t,n,!1),s=(n&e.childLanes)!==0,V||s){if(s=K,s!==null&&(r=lt(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ui(e,r),hu(s,e,r),ac;af(c)||Du(),t=Dc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,M=cf(c.nextSibling),Bi=t,N=!0,Vi=null,Hi=!1,e!==null&&zi(t,e),t=Tc(t,r.children),t.flags|=4096);return t}return a?(mo(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=_i(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=bi(c,a,n,null),c.flags|=2):c=_i(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,dc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=Sc(n):(a=c.cachePool,a===null?a=Ea():(l=P._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=Cc(e,s,n),t.memoizedState=xc,dc(e.child,r)):(uo(t),n=e.child,e=n.sibling,n=_i(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Tc(e,t){return t=Ec({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Ec(e,t){return e=hi(22,e,null,t),e.lanes=0,e}function Dc(e,t,n){return Ua(t,e.child,null,n),e=Tc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Oc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),na(e.return,t,n)}function kc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Ac(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=F.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,k(F,o),oc(e,t,r,n),r=N?ki:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Oc(e,n,t);else if(e.tag===19)Oc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&go(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),kc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&go(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}kc(t,!0,n,null,a,r);break;case`together`:kc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function jc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ia(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=_i(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=_i(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Mc(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&aa(e))):!0}function Nc(e,t,n){switch(t.tag){case 3:ve(t,t.stateNode.containerInfo),ea(t,P,e.memoizedState.cache),Ji();break;case 27:case 5:be(t);break;case 4:ve(t,t.stateNode.containerInfo);break;case 10:ea(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,fo(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(uo(t),e=jc(e,t,n),e===null?null:e.sibling):wc(e,t,n):(uo(t),t.flags|=128,null);uo(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(ia(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Ac(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),k(F,F.current),r)break;return null;case 22:return t.lanes=0,uc(e,t,n,t.pendingProps);case 24:ea(t,P,e.memoizedState.cache)}return jc(e,t,n)}function Pc(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)V=!0;else{if(!Mc(e,n)&&!(t.flags&128))return V=!1,Nc(e,t,n);V=!!(e.flags&131072)}else V=!1,N&&t.flags&1048576&&Ii(t,ki,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Na(t.elementType),t.type=e,typeof e==`function`)gi(e)?(r=Ys(e,r),t.tag=1,t=yc(null,t,e,r,n)):(t.tag=0,t=_c(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===C){t.tag=11,t=sc(null,t,e,r,n);break a}else if(a===te){t.tag=14,t=cc(null,t,e,r,n);break a}}throw t=se(e)||e,Error(i(306,t,``))}}return t;case 0:return _c(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ys(r,t.pendingProps),yc(e,t,r,a,n);case 3:a:{if(ve(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,qa(e,t),eo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ea(t,P,r),r!==o.cache&&ra(t,[P],n,!0),$a(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=bc(e,t,r,n);break a}else if(r!==a){a=Ti(Error(i(424)),t),Xi(a),t=bc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(M=cf(e.firstChild),Bi=t,N=!0,Vi=null,Hi=!0,n=Wa(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ji(),r===a){t=jc(e,t,n);break a}oc(e,t,r,n)}t=t.child}return t;case 26:return gc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:N||(n=t.type,e=t.pendingProps,r=Bd(ge.current).createElement(n),r[ht]=t,r[gt]=e,Pd(r,n,e),A(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return be(t),e===null&&N&&(r=t.stateNode=ff(t.type,t.pendingProps,ge.current),Bi=t,Hi=!0,a=M,Zd(t.type)?(lf=a,M=cf(r.firstChild)):M=a),oc(e,t,t.pendingProps.children,n),gc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&N&&((a=r=M)&&(r=tf(r,t.type,t.pendingProps,Hi),r===null?a=!1:(t.stateNode=r,Bi=t,M=cf(r.firstChild),Hi=!1,a=!0)),a||Wi(t)),be(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Eo(e,t,ko,null,null,n),Qf._currentValue=a),gc(e,t),oc(e,t,r,n),t.child;case 6:return e===null&&N&&((e=n=M)&&(n=nf(n,t.pendingProps,Hi),n===null?e=!1:(t.stateNode=n,Bi=t,M=null,e=!0)),e||Wi(t)),null;case 13:return wc(e,t,n);case 4:return ve(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ua(t,null,r,n):oc(e,t,r,n),t.child;case 11:return sc(e,t,t.type,t.pendingProps,n);case 7:return oc(e,t,t.pendingProps,n),t.child;case 8:return oc(e,t,t.pendingProps.children,n),t.child;case 12:return oc(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,ea(t,t.type,r.value),oc(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,oa(t),a=sa(a),r=r(a),t.flags|=1,oc(e,t,r,n),t.child;case 14:return cc(e,t,t.type,t.pendingProps,n);case 15:return lc(e,t,t.type,t.pendingProps,n);case 19:return Ac(e,t,n);case 31:return hc(e,t,n);case 22:return uc(e,t,n,t.pendingProps);case 24:return oa(t),r=sa(P),e===null?(a=wa(),a===null&&(a=K,o=pa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Ka(t),ea(t,P,a)):((e.lanes&n)!==0&&(qa(e,t),eo(t,null,null,n),$a()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,ea(t,P,r),r!==a.cache&&ra(t,[P],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ea(t,P,r))),oc(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Fc(e){e.flags|=4}function Ic(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Pa=Aa,Oa}else e.flags&=-16777217}function Lc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(wu())e.flags|=8192;else throw Pa=Aa,Oa}function Rc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:rt(),e.lanes|=t,Yl|=t)}function zc(e,t){if(!N)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Bc(e,t,n){var r=t.pendingProps;switch(Ri(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return H(t),null;case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ta(P),ye(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(qi(t)?Fc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Yi())),H(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Fc(t),o===null?(H(t),Ic(t,a,null,r,n)):(H(t),Lc(t,o))):o?o===e.memoizedState?(H(t),t.flags&=-16777217):(Fc(t),H(t),Lc(t,o)):(e=e.memoizedProps,e!==r&&Fc(t),H(t),Ic(t,a,e,r,n)),null;case 27:if(xe(t),n=ge.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),null}e=me.current,qi(t)?Gi(t,e):(e=ff(a,r,n),t.stateNode=e,Fc(t))}return H(t),null;case 5:if(xe(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),null}if(o=me.current,qi(t))Gi(t,o);else{var s=Bd(ge.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[ht]=t,o[gt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Fc(t)}}return H(t),Ic(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ge.current,qi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Bi,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[ht]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Wi(t,!0)}else e=Bd(e).createTextNode(r),e[ht]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=qi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[ht]=t}else Ji(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=Yi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ho(t),t):(ho(t),null);if(t.flags&128)throw Error(i(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=qi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[ht]=t}else Ji(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),a=!1}else a=Yi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(ho(t),t):(ho(t),null)}return ho(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Rc(t,t.updateQueue),H(t),null);case 4:return ye(),e===null&&Sd(t.stateNode.containerInfo),H(t),null;case 10:return ta(t.type),H(t),null;case 19:if(pe(F),r=t.memoizedState,r===null)return H(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)zc(r,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=go(e),o!==null){for(t.flags|=128,zc(r,!1),e=o.updateQueue,t.updateQueue=e,Rc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)vi(n,e),n=n.sibling;return k(F,F.current&1|2),N&&Fi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Pe()>tu&&(t.flags|=128,a=!0,zc(r,!1),t.lanes=4194304)}else{if(!a)if(e=go(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Rc(t,e),zc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!N)return H(t),null}else 2*Pe()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,zc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(H(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Pe(),e.sibling=null,n=F.current,k(F,a?n&1|2:n&1),N&&Fi(t,r.treeForkCount),e);case 22:case 23:return ho(t),so(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),n=t.updateQueue,n!==null&&Rc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&pe(Ca),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ta(P),H(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Vc(e,t){switch(Ri(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ta(P),ye(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return xe(t),null;case 31:if(t.memoizedState!==null){if(ho(t),t.alternate===null)throw Error(i(340));Ji()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ho(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Ji()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return pe(F),null;case 4:return ye(),null;case 10:return ta(t.type),null;case 22:case 23:return ho(t),so(),e!==null&&pe(Ca),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ta(P),null;case 25:return null;default:return null}}function Hc(e,t){switch(Ri(t),t.tag){case 3:ta(P),ye();break;case 26:case 27:case 5:xe(t);break;case 4:ye();break;case 31:t.memoizedState!==null&&ho(t);break;case 13:ho(t);break;case 19:pe(F);break;case 10:ta(t.type);break;case 22:case 23:ho(t),so(),e!==null&&pe(Ca);break;case 24:ta(P)}}function Uc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Wc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Gc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{no(t,n)}catch(t){Z(e,e.return,t)}}}function Kc(e,t,n){n.props=Ys(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function qc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Jc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}function Yc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Xc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[gt]=t}catch(t){Z(e,e.return,t)}}function Zc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Qc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Zc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $c(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=cn));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for($c(e,t,n),e=e.sibling;e!==null;)$c(e,t,n),e=e.sibling}function el(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(el(e,t,n),e=e.sibling;e!==null;)el(e,t,n),e=e.sibling}function tl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[ht]=e,t[gt]=n}catch(t){Z(e,e.return,t)}}var nl=!1,U=!1,rl=!1,il=typeof WeakSet==`function`?WeakSet:Set,al=null;function ol(e,t){if(e=e.containerInfo,Rd=sp,e=Pr(e),Fr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,al=t;al!==null;)if(t=al,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,al=e;else for(;al!==null;){switch(t=al,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Ys(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,al=e;break}al=t.return}}function sl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:xl(e,n),r&4&&Uc(5,n);break;case 1:if(xl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ys(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}r&64&&Gc(n),r&512&&qc(n,n.return);break;case 3:if(xl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{no(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&tl(n);case 26:case 5:xl(e,n),t===null&&r&4&&Yc(n),r&512&&qc(n,n.return);break;case 12:xl(e,n);break;case 31:xl(e,n),r&4&&fl(e,n);break;case 13:xl(e,n),r&4&&pl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||nl,!r){t=t!==null&&t.memoizedState!==null||U,i=nl;var a=U;nl=r,(U=t)&&!a?Cl(e,n,(n.subtreeFlags&8772)!=0):xl(e,n),nl=i,U=a}break;case 30:break;default:xl(e,n)}}function cl(e){var t=e.alternate;t!==null&&(e.alternate=null,cl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ct(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,ll=!1;function ul(e,t,n){for(n=n.child;n!==null;)dl(e,t,n),n=n.sibling}function dl(e,t,n){if(We&&typeof We.onCommitFiberUnmount==`function`)try{We.onCommitFiberUnmount(Ue,n)}catch{}switch(n.tag){case 26:U||Jc(n,t),ul(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:U||Jc(n,t);var r=W,i=ll;Zd(n.type)&&(W=n.stateNode,ll=!1),ul(e,t,n),pf(n.stateNode),W=r,ll=i;break;case 5:U||Jc(n,t);case 6:if(r=W,i=ll,W=null,ul(e,t,n),W=r,ll=i,W!==null)if(ll)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode)}catch(e){Z(n,t,e)}break;case 18:W!==null&&(ll?(e=W,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(W,n.stateNode));break;case 4:r=W,i=ll,W=n.stateNode.containerInfo,ll=!0,ul(e,t,n),W=r,ll=i;break;case 0:case 11:case 14:case 15:Wc(2,n,t),U||Wc(4,n,t),ul(e,t,n);break;case 1:U||(Jc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Kc(n,t,r)),ul(e,t,n);break;case 21:ul(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,ul(e,t,n),U=r;break;default:ul(e,t,n)}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function ml(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new il),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new il),t;default:throw Error(i(435,e.tag))}}function hl(e,t){var n=ml(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function gl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){W=c.stateNode,ll=!1;break a}break;case 5:W=c.stateNode,ll=!1;break a;case 3:case 4:W=c.stateNode.containerInfo,ll=!0;break a}c=c.return}if(W===null)throw Error(i(160));dl(o,s,a),W=null,ll=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vl(t,e),t=t.sibling}var _l=null;function vl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:gl(t,e),yl(e),r&4&&(Wc(3,e,e.return),Uc(3,e),Wc(5,e,e.return));break;case 1:gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),r&64&&nl&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=_l;if(gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[St]||o[ht]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[ht]=e,A(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[ht]=e,A(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&Xc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),n!==null&&r&4&&Xc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),e.flags&32){a=e.stateNode;try{$t(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Xc(e,a,n===null?a:n.memoizedProps)),r&1024&&(rl=!0);break;case 6:if(gl(t,e),yl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=_l,_l=gf(t.containerInfo),gl(t,e),_l=a,yl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}rl&&(rl=!1,bl(e));break;case 4:r=_l,_l=gf(e.stateNode.containerInfo),gl(t,e),yl(e),_l=r;break;case 12:gl(t,e),yl(e);break;case 31:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 13:gl(t,e),yl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Pe()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=nl,d=U;if(nl=u||a,U=d||l,gl(t,e),U=d,nl=u,yl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||nl||U||Sl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,hl(e,n))));break;case 19:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 30:break;case 21:break;default:gl(t,e),yl(e)}}function yl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Zc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;el(e,Qc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&($t(o,``),n.flags&=-33),el(e,Qc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;$c(e,Qc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)sl(e,t.alternate,t),t=t.sibling}function Sl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Wc(4,t,t.return),Sl(t);break;case 1:Jc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Kc(t,t.return,n),Sl(t);break;case 27:pf(t.stateNode);case 26:case 5:Jc(t,t.return),Sl(t);break;case 22:t.memoizedState===null&&Sl(t);break;case 30:Sl(t);break;default:Sl(t)}e=e.sibling}}function Cl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Cl(i,a,n),Uc(4,a);break;case 1:if(Cl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)to(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Gc(a),qc(a,a.return);break;case 27:tl(a);case 26:case 5:Cl(i,a,n),n&&r===null&&o&4&&Yc(a),qc(a,a.return);break;case 12:Cl(i,a,n);break;case 31:Cl(i,a,n),n&&o&4&&fl(i,a);break;case 13:Cl(i,a,n),n&&o&4&&pl(i,a);break;case 22:a.memoizedState===null&&Cl(i,a,n),qc(a,a.return);break;case 30:break;default:Cl(i,a,n)}t=t.sibling}}function wl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ma(n))}function Tl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ma(e))}function El(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dl(e,t,n,r),t=t.sibling}function Dl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:El(e,t,n,r),i&2048&&Uc(9,t);break;case 1:El(e,t,n,r);break;case 3:El(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ma(e)));break;case 12:if(i&2048){El(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else El(e,t,n,r);break;case 31:El(e,t,n,r);break;case 13:El(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?El(e,t,n,r):(a._visibility|=2,Ol(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?El(e,t,n,r):kl(e,t),i&2048&&wl(o,t);break;case 24:El(e,t,n,r),i&2048&&Tl(t.alternate,t);break;default:El(e,t,n,r)}}function Ol(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ol(a,o,s,c,i),Uc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ol(a,o,s,c,i)):u._visibility&2?Ol(a,o,s,c,i):kl(a,o),i&&l&2048&&wl(o.alternate,o);break;case 24:Ol(a,o,s,c,i),i&&l&2048&&Tl(o.alternate,o);break;default:Ol(a,o,s,c,i)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:kl(n,r),i&2048&&wl(r.alternate,r);break;case 24:kl(n,r),i&2048&&Tl(r.alternate,r);break;default:kl(n,r)}t=t.sibling}}var Al=8192;function jl(e,t,n){if(e.subtreeFlags&Al)for(e=e.child;e!==null;)Ml(e,t,n),e=e.sibling}function Ml(e,t,n){switch(e.tag){case 26:jl(e,t,n),e.flags&Al&&e.memoizedState!==null&&Gf(n,_l,e.memoizedState,e.memoizedProps);break;case 5:jl(e,t,n);break;case 3:case 4:var r=_l;_l=gf(e.stateNode.containerInfo),jl(e,t,n),_l=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Al,Al=16777216,jl(e,t,n),Al=r):jl(e,t,n));break;default:jl(e,t,n)}}function Nl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fl(e),e=e.sibling}function Fl(e){switch(e.tag){case 0:case 11:case 15:Pl(e),e.flags&2048&&Wc(9,e,e.return);break;case 3:Pl(e);break;case 12:Pl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Il(e)):Pl(e);break;default:Pl(e)}}function Il(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Wc(8,t,t.return),Il(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Il(t));break;default:Il(t)}e=e.sibling}}function Ll(e,t){for(;al!==null;){var n=al;switch(n.tag){case 0:case 11:case 15:Wc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ma(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,al=r;else a:for(n=e;al!==null;){r=al;var i=r.sibling,a=r.return;if(cl(r),r===n){al=null;break a}if(i!==null){i.return=a,al=i;break a}al=a}}}var Rl={getCacheForType:function(e){var t=sa(P),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return sa(P).controller.signal}},zl=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,Bl=null,Vl=!1,Hl=!1,Ul=!1,Wl=0,X=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return G&2&&J!==0?J&-J:D.T===null?ft():dd()}function mu(){if(Jl===0)if(!(J&536870912)||N){var e=Ze;Ze<<=1,!(Ze&3932160)&&(Ze=262144),Jl=e}else Jl=536870912;return e=co.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,J,Jl,!1)),at(e,n),(!(G&2)||e!==K)&&(e===K&&(!(G&2)&&(Kl|=n),X===4&&yu(e,J,Jl,!1)),rd(e))}function gu(e,t,n){if(G&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||tt(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Hl&&!r&&yu(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Ul&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Vl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Pe(),10<a)){if(yu(r,t,Jl,!Vl),et(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,null,-0,0)}}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:cn},Ml(t,a,d);var m=(a&62914560)===a?$l-Pe():(a&4194048)===a?eu-Pe():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!kr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ke(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&st(e,n,t)}function bu(){return G&6?!0:(id(0,!1),!1)}function xu(){if(q!==null){if(Y===0)var e=q.return;else e=q,$i=Qi=null,Mo(e),La=null,Ra=0,e=q;for(;e!==null;)Hc(e.alternate,e),e=e.return;q=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),K=e,q=n=_i(e.current,null),J=t,Y=0,Bl=null,Vl=!1,Hl=tt(e,t),Ul=!1,Yl=Jl=ql=Kl=Gl=X=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Ke(r),a=1<<i;t|=e[i],r&=~a}return Wl=t,si(),n}function Cu(e,t){I=null,D.H=Vs,t===Da||t===ka?(t=Fa(),Y=3):t===Oa?(t=Fa(),Y=4):Y=t===ac?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Bl=t,q===null&&(X=1,$s(e,Ti(t,e.current)))}function wu(){var e=co.current;return e===null?!0:(J&4194048)===J?lo===null:(J&62914560)===J||J&536870912?e===lo:!1}function Tu(){var e=D.H;return D.H=Vs,e===null?Vs:e}function Eu(){var e=D.A;return D.A=Rl,e}function Du(){X=4,Vl||(J&4194048)!==J&&co.current!==null||(Hl=!0),!(Gl&134217727)&&!(Kl&134217727)||K===null||yu(K,J,Jl,!1)}function Ou(e,t,n){var r=G;G|=2;var i=Tu(),a=Eu();(K!==e||J!==t)&&(nu=null,Su(e,t)),t=!1;var o=X;a:do try{if(Y!==0&&q!==null){var s=q,c=Bl;switch(Y){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:co.current===null&&(t=!0);var l=Y;if(Y=0,Bl=null,Pu(e,s,c,l),n&&Hl){o=0;break a}break;default:l=Y,Y=0,Bl=null,Pu(e,s,c,l)}}ku(),o=X;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,$i=Qi=null,G=r,D.H=i,D.A=a,q===null&&(K=null,J=0,si()),o}function ku(){for(;q!==null;)Mu(q)}function Au(e,t){var n=G;G|=2;var r=Tu(),a=Eu();K!==e||J!==t?(nu=null,tu=Pe()+500,Su(e,t)):Hl=tt(e,t);a:do try{if(Y!==0&&q!==null){t=q;var o=Bl;b:switch(Y){case 1:Y=0,Bl=null,Pu(e,t,o,1);break;case 2:case 9:if(ja(o)){Y=0,Bl=null,Nu(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),rd(e)},o.then(t,t);break a;case 3:Y=7;break a;case 4:Y=5;break a;case 7:ja(o)?(Y=0,Bl=null,Nu(t)):(Y=0,Bl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Wf(s):c.stateNode.complete){Y=0,Bl=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,Fu(u))}break b}}Y=0,Bl=null,Pu(e,t,o,5);break;case 6:Y=0,Bl=null,Pu(e,t,o,6);break;case 8:xu(),X=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return $i=Qi=null,D.H=r,D.A=a,G=n,q===null?(K=null,J=0,si(),X):0}function ju(){for(;q!==null&&!Me();)Mu(q)}function Mu(e){var t=Pc(e.alternate,e,Wl);e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=vc(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=vc(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:Mo(t);default:Hc(n,t),t=q=vi(t,Wl),t=Pc(n,t,Wl)}e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Pu(e,t,n,r){$i=Qi=null,Mo(t),La=null,Ra=0;var i=t.return;try{if(ic(e,i,t,n,J)){X=1,$s(e,Ti(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;X=1,$s(e,Ti(n,e.current)),q=null;return}t.flags&32768?(N||r===1?e=!0:Hl||J&536870912?e=!1:(Vl=e=!0,(r===2||r===9||r===3||r===6)&&(r=co.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Vl);return}e=t.return;var n=Bc(t.alternate,t,Wl);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);X===0&&(X=5)}function Iu(e,t){do{var n=Vc(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);X=6,q=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=oi,ot(e,n,o,s,c,l),e===K&&(q=K=null,J=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Re,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=D.T,D.T=null,a=O.p,O.p=2,s=G,G|=4;try{ol(e,t,n)}finally{G=s,O.p=a,D.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=G;G|=4;try{vl(t,e);var a=zd,o=Pr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Nr(s.ownerDocument.documentElement,s)){if(c!==null&&Fr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Mr(s,h),v=Mr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{G=i,O.p=r,D.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=G;G|=4;try{sl(e,t.alternate,t)}finally{G=i,O.p=r,D.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Ne();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),dt(n),t=t.stateNode,We&&typeof We.onCommitFiberRoot==`function`)try{We.onCommitFiberRoot(Ue,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=D.T,i=O.p,O.p=2,D.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{D.T=t,O.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ma(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=dt(su),r=D.T,a=O.p;try{O.p=32>n?32:n,D.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,G&6)throw Error(i(331));var c=G;if(G|=4,Fl(o.current),Dl(o,o.current,s,n),G=c,id(0,!1),We&&typeof We.onPostCommitFiberRoot==`function`)try{We.onPostCommitFiberRoot(Ue,o)}catch{}return!0}finally{O.p=a,D.T=r,Vu(e,t)}}function Wu(e,t,n){t=Ti(n,t),t=tc(e.stateNode,t,2),e=Ya(e,t,2),e!==null&&(at(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=Ti(n,e),n=nc(2),r=Ya(t,n,2),r!==null&&(rc(n,r,t,e),at(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Ul=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(X===4||X===3&&(J&62914560)===J&&300>Pe()-$l?!(G&2)&&Su(e,0):ql|=n,Yl===J&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=rt()),e=ui(e,t),e!==null&&(at(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return Ae(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ke(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=J,a=et(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||tt(r,a)||(n=!0,ld(r,a));r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Pe(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ke(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=nt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=et(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&je(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||tt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&je(r),dt(n)){case 2:case 8:n=Le;break;case 32:n=Re;break;case 268435456:n=Be;break;default:n=Re}return r=cd.bind(null,e),n=Ae(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&je(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=J;return r=et(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Pe()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){G&6?Ae(Ie,ad):od()})}function dd(){if(nd===0){var e=_a;e===0&&(e=Xe,Xe<<=1,!(Xe&261888)&&(Xe=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:sn(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[gt]||null).action),o=r.submitter;o&&(t=(t=o[gt]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new kn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Ds(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Ds(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<ti.length;hd++){var gd=ti[hd];ni(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}ni(qr,`onAnimationEnd`),ni(Jr,`onAnimationIteration`),ni(Yr,`onAnimationStart`),ni(`dblclick`,`onDoubleClick`),ni(`focusin`,`onFocus`),ni(`focusout`,`onBlur`),ni(Xr,`onTransitionRun`),ni(Zr,`onTransitionStart`),ni(Qr,`onTransitionCancel`),ni($r,`onTransitionEnd`),jt(`onMouseEnter`,[`mouseout`,`mouseover`]),jt(`onMouseLeave`,[`mouseout`,`mouseover`]),jt(`onPointerEnter`,[`pointerout`,`pointerover`]),jt(`onPointerLeave`,[`pointerout`,`pointerover`]),At(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),At(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),At(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),At(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),At(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),At(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ri(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ri(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[vt];n===void 0&&(n=t[vt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,Ot.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!vn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=wt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}hn(function(){var r=a,i=un(n),s=[];a:{var c=ei.get(e);if(c!==void 0){var l=kn,u=e;switch(e){case`keypress`:if(wn(n)===0)break a;case`keydown`:case`keyup`:l=qn;break;case`focusin`:u=`focus`,l=Rn;break;case`focusout`:u=`blur`,l=Rn;break;case`beforeblur`:case`afterblur`:l=Rn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=In;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Ln;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Yn;break;case qr:case Jr:case Yr:l=zn;break;case $r:l=Xn;break;case`scroll`:case`scrollend`:l=jn;break;case`wheel`:l=Zn;break;case`copy`:case`cut`:case`paste`:l=Bn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Jn;break;case`toggle`:case`beforetoggle`:l=Qn}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=gn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==ln&&(u=n.relatedTarget||n.fromElement)&&(wt(u)||u[_t]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?wt(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=In,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Jn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:Et(l),h=u==null?c:Et(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,wt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?Et(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=_r;else if(dr(c))if(vr)v=Dr;else{v=Tr;var y=wr}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&rn(r.elementType)&&(v=_r):v=Er;if(v&&=v(e,r)){fr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Yt(c,`number`,c.value)}switch(y=r?Et(r):window,e){case`focusin`:(dr(y)||y.contentEditable===`true`)&&(Lr=y,Rr=r,zr=null);break;case`focusout`:zr=Rr=Lr=null;break;case`mousedown`:Br=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Br=!1,Vr(s,n,i);break;case`selectionchange`:if(Ir)break;case`keydown`:case`keyup`:Vr(s,n,i)}var b;if($n)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else sr?ar(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(nr&&n.locale!==`ko`&&(sr||x!==`onCompositionStart`?x===`onCompositionEnd`&&sr&&(b=Cn()):(bn=i,xn=`value`in bn?bn.value:bn.textContent,sr=!0)),y=Ed(r,x),0<y.length&&(x=new Vn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=or(n),b!==null&&(x.data=b)))),(b=tr?cr(e,n):lr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Vn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=gn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=gn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=gn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=gn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||$t(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&$t(e,``+r);break;case`className`:Lt(e,`class`,r);break;case`tabIndex`:Lt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Lt(e,n,r);break;case`style`:nn(e,r,o);break;case`data`:if(t!==`object`){Lt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=sn(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=sn(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=cn);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=sn(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),It(e,`popover`,r);break;case`xlinkActuate`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Rt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Rt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Rt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:It(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=an.get(n)||n,It(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:nn(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?$t(e,r):(typeof r==`number`||typeof r==`bigint`)&&$t(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=cn);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!kt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[gt]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):It(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Jt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Xt(e,!!r,n,!0):Xt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}Qt(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(rn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}qt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Xt(e,!!n,n?[]:``,!1):Xt(e,!!n,t,!0)):Xt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}Zt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(rn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[St]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),Ct(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[St])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ct(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=O.d;O.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=Tt(e);t!==null&&t.tag===5&&t.type===`form`?ks(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Kt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),A(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Kt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Kt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Kt(n.imageSizes)+`"]`)):i+=`[href="`+Kt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),A(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Kt(r)+`"][href="`+Kt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),A(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=Dt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);A(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=Dt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),A(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=Dt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),A(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=ge.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=Dt(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=Dt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=Dt(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+Kt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),A(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Kt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Kt(n.href)+`"]`);if(r)return t.instance=r,A(r),r;var a=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),A(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,A(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),A(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,A(a),a):(r=n,(a=mf.get(o))&&(r=h({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),A(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[St]||a[ht]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,A(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),A(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:S,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=it(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=it(0),this.hiddenUpdates=it(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=hi(3,null,null,t),e.current=a,a.stateNode=e,t=pa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ka(a),e}function tp(e){return e?(e=pi,e):pi}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ja(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ya(e,r,t),n!==null&&(hu(n,e,t),Xa(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=ui(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=ut(t);var n=ui(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=2,up(e,t,n,r)}finally{O.p=a,D.T=i}}function lp(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=8,up(e,t,n,r)}finally{O.p=a,D.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=Tt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=$e(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ke(o);s.entanglements[1]|=c,o&=~c}rd(a),!(G&6)&&(tu=Pe()+500,id(0,!1))}}break;case 31:case 13:s=ui(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=un(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=wt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Fe()){case Ie:return 2;case Le:return 8;case Re:case ze:return 32;case Be:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Tt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=wt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,pt(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,pt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ln=r,n.target.dispatchEvent(r),ln=null}else return t=Tt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=Tt(n);a!==null&&(e.splice(t,3),t-=3,Ds(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[gt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[gt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[_t]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=ft();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.5`)throw Error(i(527,Lp,`19.2.5`));O.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.5`,rendererPackageName:`react-dom`,currentDispatcherRef:D,reconcilerVersion:`19.2.5`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ue=zp.inject(Rp),We=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Xs,s=Zs,c=Qs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[_t]=t.current,Sd(e),new Fp(t)}})),g=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=`modulepreload`,v=function(e){return`/`+e},y={},b=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}r=o(t.map(t=>{if(t=v(t,n),t in y)return;y[t]=!0;let r=t.endsWith(`.css`),i=r?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${i}`))return;let o=document.createElement(`link`);if(o.rel=r?`stylesheet`:_,r||(o.as=`script`),o.crossOrigin=``,o.href=t,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),r)return new Promise((e,n)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},x=c(u(),1),ee=`popstate`;function S(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function C(e={}){function t(e,t){let{pathname:n=`/`,search:r=``,hash:i=``}=ie(e.location.hash.substring(1));return!n.startsWith(`/`)&&!n.startsWith(`.`)&&(n=`/`+n),ne(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){let n=e.document.querySelector(`base`),r=``;if(n&&n.getAttribute(`href`)){let t=e.location.href,n=t.indexOf(`#`);r=n===-1?t:t.slice(0,n)}return r+`#`+(typeof t==`string`?t:re(t))}function r(e,t){T(e.pathname.charAt(0)===`/`,`relative pathnames are not supported in hash history.push(${JSON.stringify(t)})`)}return ae(t,n,r,e)}function w(e,t){if(e===!1||e==null)throw Error(t)}function T(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function te(){return Math.random().toString(36).substring(2,10)}function E(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.unstable_mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function ne(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?ie(t):t,state:n,key:t&&t.key||r||te(),unstable_mask:i}}function re({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function ie(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function ae(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=S(e)?e:ne(h.location,e,t);n&&n(r,e),l=u()+1;let d=E(r,l),f=h.createHref(r.unstable_mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=S(e)?e:ne(h.location,e,t);n&&n(r,e),l=u();let i=E(r,l),d=h.createHref(r.unstable_mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return oe(e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(ee,d),c=e,()=>{i.removeEventListener(ee,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function oe(e,t=!1){let n=`http://localhost`;typeof window<`u`&&(n=window.location.origin===`null`?window.location.href:window.location.origin),w(n,`No window.location.(origin|href) available to create URL`);let r=typeof e==`string`?e:re(e);return r=r.replace(/ $/,`%20`),!t&&r.startsWith(`//`)&&(r=n+r),new URL(r,n)}function se(e,t,n=`/`){return ce(e,t,n,!1)}function ce(e,t,n,r){let i=Ce((typeof t==`string`?ie(t):t).pathname||`/`,n);if(i==null)return null;let a=O(e);ue(a);let o=null;for(let e=0;o==null&&e<a.length;++e){let t=Se(i);o=ye(a[e],t,r)}return o}function D(e,t){let{route:n,pathname:r,params:i}=e;return{id:n.id,pathname:r,params:i,data:t[n.id],loaderData:t[n.id],handle:n.handle}}function O(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;w(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Me([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(w(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),O(e.children,t,u,l,o)),!(e.path==null&&!e.index)&&t.push({path:l,score:_e(l,e.index),routesMeta:u})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of le(e.path))a(e,t,!0,n)}),t}function le(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=le(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function ue(e){e.sort((e,t)=>e.score===t.score?ve(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var de=/^:[\w-]+$/,fe=3,pe=2,k=1,me=10,he=-2,ge=e=>e===`*`;function _e(e,t){let n=e.split(`/`),r=n.length;return n.some(ge)&&(r+=he),t&&(r+=pe),n.filter(e=>!ge(e)).reduce((e,t)=>e+(de.test(t)?fe:t===``?k:me),r)}function ve(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function ye(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u=be({path:s.relativePath,caseSensitive:s.caseSensitive,end:c},l),d=s.route;if(!u&&c&&n&&!r[r.length-1].route.index&&(u=be({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!u)return null;Object.assign(i,u.params),o.push({params:i,pathname:Me([a,u.pathname]),pathnameBase:Pe(Me([a,u.pathnameBase])),route:d}),u.pathnameBase!==`/`&&(a=Me([a,u.pathnameBase]))}return o}function be(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=xe(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let i=s[r];return n&&!i?e[t]=void 0:e[t]=(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function xe(e,t=!1,n=!0){T(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Se(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return T(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Ce(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}var we=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function Te(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?ie(e):e,a;return n?(n=je(n),a=n.startsWith(`/`)?Ee(n.substring(1),`/`):Ee(n,t)):a=t,{pathname:a,search:Fe(r),hash:Ie(i)}}function Ee(e,t){let n=Ne(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function De(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Oe(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function ke(e){let t=Oe(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Ae(e,t,n,r=!1){let i;typeof e==`string`?i=ie(e):(i={...e},w(!i.pathname||!i.pathname.includes(`?`),De(`?`,`pathname`,`search`,i)),w(!i.pathname||!i.pathname.includes(`#`),De(`#`,`pathname`,`hash`,i)),w(!i.search||!i.search.includes(`#`),De(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Te(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var je=e=>e.replace(/\/\/+/g,`/`),Me=e=>je(e.join(`/`)),Ne=e=>e.replace(/\/+$/,``),Pe=e=>Ne(e).replace(/^\/*/,`/`),Fe=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Ie=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Le=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Re(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function ze(e){return Me(e.map(e=>e.route.path).filter(Boolean))||`/`}var Be=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Ve(e,t){let n=e;if(typeof n!=`string`||!we.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Be)try{let e=new URL(window.location.href),r=n.startsWith(`//`)?new URL(e.protocol+n):new URL(n),a=Ce(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{T(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var He=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(He);var Ue=[`GET`,...He];new Set(Ue);var We=x.createContext(null);We.displayName=`DataRouter`;var Ge=x.createContext(null);Ge.displayName=`DataRouterState`;var Ke=x.createContext(!1);function qe(){return x.useContext(Ke)}var Je=x.createContext({isTransitioning:!1});Je.displayName=`ViewTransition`;var Ye=x.createContext(new Map);Ye.displayName=`Fetchers`;var Xe=x.createContext(null);Xe.displayName=`Await`;var Ze=x.createContext(null);Ze.displayName=`Navigation`;var Qe=x.createContext(null);Qe.displayName=`Location`;var $e=x.createContext({outlet:null,matches:[],isDataRoute:!1});$e.displayName=`Route`;var et=x.createContext(null);et.displayName=`RouteError`;var tt=`REACT_ROUTER_ERROR`,nt=`REDIRECT`,rt=`ROUTE_ERROR_RESPONSE`;function it(e){if(e.startsWith(`${tt}:${nt}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function at(e){if(e.startsWith(`${tt}:${rt}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Le(t.status,t.statusText,t.data)}catch{}}function ot(e,{relative:t}={}){w(st(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=x.useContext(Ze),{hash:i,pathname:a,search:o}=mt(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Me([n,a])),r.createHref({pathname:s,search:o,hash:i})}function st(){return x.useContext(Qe)!=null}function ct(){return w(st(),`useLocation() may be used only in the context of a <Router> component.`),x.useContext(Qe).location}var lt=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function ut(e){x.useContext(Ze).static||x.useLayoutEffect(e)}function dt(){let{isDataRoute:e}=x.useContext($e);return e?Mt():ft()}function ft(){w(st(),`useNavigate() may be used only in the context of a <Router> component.`);let e=x.useContext(We),{basename:t,navigator:n}=x.useContext(Ze),{matches:r}=x.useContext($e),{pathname:i}=ct(),a=JSON.stringify(ke(r)),o=x.useRef(!1);return ut(()=>{o.current=!0}),x.useCallback((r,s={})=>{if(T(o.current,lt),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Ae(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Me([t,c.pathname])),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}x.createContext(null);function pt(){let{matches:e}=x.useContext($e);return e[e.length-1]?.params??{}}function mt(e,{relative:t}={}){let{matches:n}=x.useContext($e),{pathname:r}=ct(),i=JSON.stringify(ke(n));return x.useMemo(()=>Ae(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function ht(e,t){return gt(e,t)}function gt(e,t,n){w(st(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=x.useContext(Ze),{matches:i}=x.useContext($e),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Pt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=ct(),d;if(t){let e=typeof t==`string`?ie(t):t;w(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=se(e,{pathname:p});T(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),T(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=Ct(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Me([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Me([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?x.createElement(Qe.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,unstable_mask:void 0,...d},navigationType:`POP`}},h):h}function _t(){let e=jt(),t=Re(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=x.createElement(x.Fragment,null,x.createElement(`p`,null,`💿 Hey developer 👋`),x.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,x.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,x.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),x.createElement(x.Fragment,null,x.createElement(`h2`,null,`Unexpected Application Error!`),x.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?x.createElement(`pre`,{style:i},n):null,o)}var vt=x.createElement(_t,null),yt=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=at(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:x.createElement($e.Provider,{value:this.props.routeContext},x.createElement(et.Provider,{value:e,children:this.props.component}));return this.context?x.createElement(xt,{error:e},t):t}};yt.contextType=Ke;var bt=new WeakMap;function xt({children:e,error:t}){let{basename:n}=x.useContext(Ze);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=it(t.digest);if(e){let r=bt.get(t);if(r)throw r;let i=Ve(e.location,n);if(Be&&!bt.get(t))if(i.isExternal||e.reloadDocument)window.location.href=i.absoluteURL||i.to;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(i.to,{replace:e.replace}));throw bt.set(t,n),n}return x.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${i.absoluteURL||i.to}`})}}return e}function St({routeContext:e,match:t,children:n}){let r=x.useContext(We);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement($e.Provider,{value:e},n)}function Ct(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);w(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},unstable_pattern:ze(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||vt,o&&(s<0&&c===0?(Pt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?x.createElement(n.route.Component,null):n.route.element?n.route.element:e,x.createElement(St,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?x.createElement(yt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function wt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Tt(e){let t=x.useContext(We);return w(t,wt(e)),t}function Et(e){let t=x.useContext(Ge);return w(t,wt(e)),t}function Dt(e){let t=x.useContext($e);return w(t,wt(e)),t}function A(e){let t=Dt(e),n=t.matches[t.matches.length-1];return w(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Ot(){return A(`useRouteId`)}function kt(){return Et(`useNavigation`).navigation}function At(){let{matches:e,loaderData:t}=Et(`useMatches`);return x.useMemo(()=>e.map(e=>D(e,t)),[e,t])}function jt(){let e=x.useContext(et),t=Et(`useRouteError`),n=A(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Mt(){let{router:e}=Tt(`useNavigate`),t=A(`useNavigate`),n=x.useRef(!1);return ut(()=>{n.current=!0}),x.useCallback(async(r,i={})=>{T(n.current,lt),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Nt={};function Pt(e,t,n){!t&&!Nt[e]&&(Nt[e]=!0,T(!1,n))}x.memo(Ft);function Ft({routes:e,future:t,state:n,isStatic:r,onError:i}){return gt(e,void 0,{state:n,isStatic:r,onError:i,future:t})}function It(e){w(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Lt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,unstable_useTransitions:o}){w(!st(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=x.useMemo(()=>({basename:s,navigator:i,static:a,unstable_useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=ie(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,unstable_mask:m}=n,h=x.useMemo(()=>{let e=Ce(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,unstable_mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return T(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:x.createElement(Ze.Provider,{value:c},x.createElement(Qe.Provider,{children:t,value:h}))}function Rt({children:e,location:t}){return ht(zt(e),t)}x.Component;function zt(e,t=[]){let n=[];return x.Children.forEach(e,(e,r)=>{if(!x.isValidElement(e))return;let i=[...t,r];if(e.type===x.Fragment){n.push.apply(n,zt(e.props.children,i));return}w(e.type===It,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),w(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=zt(e.props.children,i)),n.push(a)}),n}var Bt=`get`,Vt=`application/x-www-form-urlencoded`;function Ht(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Ut(e){return Ht(e)&&e.tagName.toLowerCase()===`button`}function Wt(e){return Ht(e)&&e.tagName.toLowerCase()===`form`}function Gt(e){return Ht(e)&&e.tagName.toLowerCase()===`input`}function Kt(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function qt(e,t){return e.button===0&&(!t||t===`_self`)&&!Kt(e)}var Jt=null;function Yt(){if(Jt===null)try{new FormData(document.createElement(`form`),0),Jt=!1}catch{Jt=!0}return Jt}var Xt=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function Zt(e){return e!=null&&!Xt.has(e)?(T(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Vt}"`),null):e}function Qt(e,t){let n,r,i,a,o;if(Wt(e)){let o=e.getAttribute(`action`);r=o?Ce(o,t):null,n=e.getAttribute(`method`)||Bt,i=Zt(e.getAttribute(`enctype`))||Vt,a=new FormData(e)}else if(Ut(e)||Gt(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Ce(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Bt,i=Zt(e.getAttribute(`formenctype`))||Zt(o.getAttribute(`enctype`))||Vt,a=new FormData(o,e),!Yt()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Ht(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Bt,r=null,i=Vt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var $t={"&":`\\u0026`,">":`\\u003e`,"<":`\\u003c`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},en=/[&><\u2028\u2029]/g;function tn(e){return e.replace(en,e=>$t[e])}function nn(e,t){if(e===!1||e==null)throw Error(t)}function rn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return n?i.pathname.endsWith(`/`)?i.pathname=`${i.pathname}_.${r}`:i.pathname=`${i.pathname}.${r}`:i.pathname===`/`?i.pathname=`_root.${r}`:t&&Ce(i.pathname,t)===`/`?i.pathname=`${Ne(t)}/_root.${r}`:i.pathname=`${Ne(i.pathname)}.${r}`,i}async function an(e,t){if(e.id in t)return t[e.id];try{let n=await b(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function on(e){return e!=null&&typeof e.page==`string`}function sn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function cn(e,t,n){return pn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await an(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(sn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function ln(e,t,n,r,i,a){let o=(e,t)=>n[t]?e.route.id!==n[t].route.id:!0,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function un(e,t,{includeHydrateFallback:n}={}){return dn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function dn(e){return[...new Set(e)]}function fn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function pn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!on(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(fn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function mn(){let e=x.useContext(We);return nn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function hn(){let e=x.useContext(Ge);return nn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var gn=x.createContext(void 0);gn.displayName=`FrameworkContext`;function _n(){let e=x.useContext(gn);return nn(e,`You must render this element inside a <HydratedRouter> element`),e}function vn(e,t){let n=x.useContext(gn),[r,i]=x.useState(!1),[a,o]=x.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=x.useRef(null);x.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),x.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:yn(s,p),onBlur:yn(c,m),onMouseEnter:yn(l,p),onMouseLeave:yn(u,m),onTouchStart:yn(d,p)}]:[a,f,{}]:[!1,f,{}]}function yn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function bn({page:e,...t}){let n=qe(),{router:r}=mn(),i=x.useMemo(()=>se(r.routes,e,r.basename),[r.routes,e,r.basename]);return i?n?x.createElement(Sn,{page:e,matches:i,...t}):x.createElement(Cn,{page:e,matches:i,...t}):null}function xn(e){let{manifest:t,routeModules:n}=_n(),[r,i]=x.useState([]);return x.useEffect(()=>{let r=!1;return cn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function Sn({page:e,matches:t,...n}){let r=ct(),{future:i}=_n(),{basename:a}=mn(),o=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=rn(e,a,i.unstable_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.unstable_trailingSlashAwareDataRequests,e,r,t]);return x.createElement(x.Fragment,null,o.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Cn({page:e,matches:t,...n}){let r=ct(),{future:i,manifest:a,routeModules:o}=_n(),{basename:s}=mn(),{loaderData:c,matches:l}=hn(),u=x.useMemo(()=>ln(e,t,l,a,r,`data`),[e,t,l,a,r]),d=x.useMemo(()=>ln(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];!t||!t.hasLoader||(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=rn(e,s,i.unstable_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.unstable_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=x.useMemo(()=>un(d,a),[d,a]),m=xn(d);return x.createElement(x.Fragment,null,f.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>x.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>x.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function wn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}x.Component;var Tn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Tn&&(window.__reactRouterVersion=`7.14.2`)}catch{}function En({basename:e,children:t,unstable_useTransitions:n,window:r}){let i=x.useRef();i.current??=C({window:r,v5Compat:!0});let a=i.current,[o,s]=x.useState({action:a.action,location:a.location}),c=x.useCallback(e=>{n===!1?s(e):x.startTransition(()=>s(e))},[n]);return x.useLayoutEffect(()=>a.listen(c),[a,c]),x.createElement(Lt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,unstable_useTransitions:n})}function Dn({basename:e,children:t,history:n,unstable_useTransitions:r}){let[i,a]=x.useState({action:n.action,location:n.location}),o=x.useCallback(e=>{r===!1?a(e):x.startTransition(()=>a(e))},[r]);return x.useLayoutEffect(()=>n.listen(o),[n,o]),x.createElement(Lt,{basename:e,children:t,location:i.location,navigationType:i.action,navigator:n,unstable_useTransitions:r})}Dn.displayName=`unstable_HistoryRouter`;var On=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,kn=x.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,unstable_mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,unstable_defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,unstable_useTransitions:_}=x.useContext(Ze),v=typeof l==`string`&&On.test(l),y=Ve(l,h);l=y.to;let b=ot(l,{relative:r}),ee=ct(),S=null;if(o){let e=Ae(o,[],ee.unstable_mask?ee.unstable_mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Me([h,e.pathname])),S=g.createHref(e)}let[C,w,T]=vn(n,p),te=In(l,{replace:a,unstable_mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,unstable_defaultShouldRevalidate:f,unstable_useTransitions:_});function E(t){e&&e(t),t.defaultPrevented||te(t)}let ne=!(y.isExternal||i),re=x.createElement(`a`,{...p,...T,href:(ne?S:void 0)||y.absoluteURL||b,onClick:ne?E:e,ref:wn(m,w),target:c,"data-discover":!v&&t===`render`?`true`:void 0});return C&&!v?x.createElement(x.Fragment,null,re,x.createElement(bn,{page:b})):re});kn.displayName=`Link`;var An=x.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=mt(a,{relative:c.relative}),d=ct(),f=x.useContext(Ge),{navigator:p,basename:m}=x.useContext(Ze),h=f!=null&&Kn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,v=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),v=v?v.toLowerCase():null,g=g.toLowerCase()),v&&m&&(v=Ce(v,m)||v);let y=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,b=_===g||!r&&_.startsWith(g)&&_.charAt(y)===`/`,ee=v!=null&&(v===g||!r&&v.startsWith(g)&&v.charAt(g.length)===`/`),S={isActive:b,isPending:ee,isTransitioning:h},C=b?e:void 0,w;w=typeof n==`function`?n(S):[n,b?`active`:null,ee?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let T=typeof i==`function`?i(S):i;return x.createElement(kn,{...c,"aria-current":C,className:w,ref:l,style:T,to:a,viewTransition:o},typeof s==`function`?s(S):s)});An.displayName=`NavLink`;var jn=x.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Bt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,unstable_defaultShouldRevalidate:f,...p},m)=>{let{unstable_useTransitions:h}=x.useContext(Ze),g=zn(),_=Bn(s,{relative:l}),v=o.toLowerCase()===`get`?`get`:`post`,y=typeof s==`string`&&On.test(s);return x.createElement(`form`,{ref:m,method:v,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,unstable_defaultShouldRevalidate:f});h&&n!==!1?x.startTransition(()=>p()):p()},...p,"data-discover":!y&&e===`render`?`true`:void 0})});jn.displayName=`Form`;function Mn({getKey:e,storageKey:t,...n}){let r=x.useContext(gn),{basename:i}=x.useContext(Ze),a=ct(),o=At();Wn({getKey:e,storageKey:t});let s=x.useMemo(()=>{if(!r||!e)return null;let t=Un(a,o,i,e);return t===a.key?null:t},[]);if(!r||r.isSpaMode)return null;let c=((e,t)=>{if(!window.history.state||!window.history.state.key){let e=Math.random().toString(32).slice(2);window.history.replaceState({key:e},``)}try{let n=JSON.parse(sessionStorage.getItem(e)||`{}`)[t||window.history.state.key];typeof n==`number`&&window.scrollTo(0,n)}catch(t){console.error(t),sessionStorage.removeItem(e)}}).toString();return x.createElement(`script`,{...n,suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:`(${c})(${tn(JSON.stringify(t||Vn))}, ${tn(JSON.stringify(s))})`}})}Mn.displayName=`ScrollRestoration`;function Nn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Pn(e){let t=x.useContext(We);return w(t,Nn(e)),t}function Fn(e){let t=x.useContext(Ge);return w(t,Nn(e)),t}function In(e,{target:t,replace:n,unstable_mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,unstable_defaultShouldRevalidate:c,unstable_useTransitions:l}={}){let u=dt(),d=ct(),f=mt(e,{relative:o});return x.useCallback(p=>{if(qt(p,t)){p.preventDefault();let t=n===void 0?re(d)===re(f):n,m=()=>u(e,{replace:t,unstable_mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,unstable_defaultShouldRevalidate:c});l?x.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Ln=0,Rn=()=>`__${String(++Ln)}__`;function zn(){let{router:e}=Pn(`useSubmit`),{basename:t}=x.useContext(Ze),n=Ot(),r=e.fetch,i=e.navigate;return x.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=Qt(e,t);a.navigate===!1?await r(a.fetcherKey||Rn(),n,a.action||o,{unstable_defaultShouldRevalidate:a.unstable_defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync}):await i(a.action||o,{unstable_defaultShouldRevalidate:a.unstable_defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Bn(e,{relative:t}={}){let{basename:n}=x.useContext(Ze),r=x.useContext($e);w(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...mt(e||`.`,{relative:t})},o=ct();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Me([n,a.pathname])),re(a)}var Vn=`react-router-scroll-positions`,Hn={};function Un(e,t,n,r){let i=null;return r&&(i=r(n===`/`?e:{...e,pathname:Ce(e.pathname,n)||e.pathname},t)),i??=e.key,i}function Wn({getKey:e,storageKey:t}={}){let{router:n}=Pn(`useScrollRestoration`),{restoreScrollPosition:r,preventScrollReset:i}=Fn(`useScrollRestoration`),{basename:a}=x.useContext(Ze),o=ct(),s=At(),c=kt();x.useEffect(()=>(window.history.scrollRestoration=`manual`,()=>{window.history.scrollRestoration=`auto`}),[]),Gn(x.useCallback(()=>{if(c.state===`idle`){let t=Un(o,s,a,e);Hn[t]=window.scrollY}try{sessionStorage.setItem(t||Vn,JSON.stringify(Hn))}catch(e){T(!1,`Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`)}window.history.scrollRestoration=`auto`},[c.state,e,a,o,s,t])),typeof document<`u`&&(x.useLayoutEffect(()=>{try{let e=sessionStorage.getItem(t||Vn);e&&(Hn=JSON.parse(e))}catch{}},[t]),x.useLayoutEffect(()=>{let t=n?.enableScrollRestoration(Hn,()=>window.scrollY,e?(t,n)=>Un(t,n,a,e):void 0);return()=>t&&t()},[n,a,e]),x.useLayoutEffect(()=>{if(r!==!1){if(typeof r==`number`){window.scrollTo(0,r);return}try{if(o.hash){let e=document.getElementById(decodeURIComponent(o.hash.slice(1)));if(e){e.scrollIntoView();return}}}catch{T(!1,`"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`)}i!==!0&&window.scrollTo(0,0)}},[o,r,i]))}function Gn(e,t){let{capture:n}=t||{};x.useEffect(()=>{let t=n==null?void 0:{capture:n};return window.addEventListener(`pagehide`,e,t),()=>{window.removeEventListener(`pagehide`,e,t)}},[e,n])}function Kn(e,{relative:t}={}){let n=x.useContext(Je);w(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Pn(`useViewTransitionState`),i=mt(e,{relative:t});if(!n.isTransitioning)return!1;let a=Ce(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Ce(n.nextLocation.pathname,r)||n.nextLocation.pathname;return be(i.pathname,o)!=null||be(i.pathname,a)!=null}var qn=c(g(),1),Jn=[{id:`html-semantics`,cat:`html`,icon:`🏗️`,title:`Semantic HTML Tags`,time:`30 min`,desc:`header, nav, main, section, article, footer, aside — meaningful structure for accessibility and SEO.`,sections:[{tab:`📖 What & Why`,html:`<div class="ls"><h2>🏗️ What Is Semantic HTML?</h2>
<p>Semantic HTML means using tags that describe the <strong>meaning</strong> of content, not just how it looks. Instead of generic &lt;div&gt; containers, you use tags like &lt;header&gt;, &lt;nav&gt;, &lt;main&gt; that tell the browser what each part of your page actually <em>is</em>.</p>

<h3>Why It Matters</h3>
<ul>
<li><strong>Screen readers</strong> announce "navigation" when they encounter &lt;nav&gt;, helping blind users jump between sections</li>
<li><strong>Google</strong> uses semantic structure to understand your page and rank it higher in search results</li>
<li><strong>Developers</strong> can scan semantic code instantly — "oh, that's the footer" vs "what does this div do?"</li>
<li><strong>Accessibility laws</strong> (like WCAG) require proper semantic markup in many countries</li>
<li><strong>Code reviews</strong> at companies like MS flag "div soup" as a code quality issue</li>
</ul>

<div class="viz"><div class="viz-t">🔍 Semantic vs Non-Semantic</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-family:sans-serif;font-size:.88rem">
<div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:12px;padding:16px">
<strong style="color:#ff6b6b;font-size:1rem">❌ Non-Semantic (div soup)</strong>
<div style="margin-top:10px;font-family:'Space Mono',monospace;font-size:.78rem;background:#1e1e1e;color:#d4d4d4;padding:12px;border-radius:8px;line-height:1.6">&lt;div class="header"&gt;<br>&nbsp;&nbsp;&lt;div class="nav"&gt;...&lt;/div&gt;<br>&lt;/div&gt;<br>&lt;div class="main"&gt;...&lt;/div&gt;<br>&lt;div class="footer"&gt;...&lt;/div&gt;</div>
<p style="margin-top:8px;color:#888;font-size:.8rem">Browser sees: box, box, box. No meaning.</p>
</div>
<div style="background:#51cf6610;border:2px solid #51cf66;border-radius:12px;padding:16px">
<strong style="color:#51cf66;font-size:1rem">✅ Semantic</strong>
<div style="margin-top:10px;font-family:'Space Mono',monospace;font-size:.78rem;background:#1e1e1e;color:#d4d4d4;padding:12px;border-radius:8px;line-height:1.6">&lt;header&gt;<br>&nbsp;&nbsp;&lt;nav&gt;...&lt;/nav&gt;<br>&lt;/header&gt;<br>&lt;main&gt;...&lt;/main&gt;<br>&lt;footer&gt;...&lt;/footer&gt;</div>
<p style="margin-top:8px;color:#888;font-size:.8rem">Browser understands: header, navigation, main content, footer.</p>
</div>
</div></div>
</div>`},{tab:`📌 All Tags`,html:`<div class="ls"><h2>📌 Every Semantic Tag</h2>

<h3>&lt;header&gt; — Page/Section Header</h3>
<p>Contains the introductory content: logo, site title, navigation. Usually appears at the top of the page.</p>
<div class="ce"><pre>&lt;header&gt;
  &lt;h1&gt;My Website&lt;/h1&gt;
  &lt;nav&gt;
    &lt;a href="/"&gt;Home&lt;/a&gt;
    &lt;a href="/about"&gt;About&lt;/a&gt;
  &lt;/nav&gt;
&lt;/header&gt;</pre></div>

<h3>&lt;nav&gt; — Navigation Links</h3>
<p>A group of navigation links. Use for main menus, breadcrumbs, or sidebar navigation — <strong>not</strong> for every random group of links.</p>

<h3>&lt;main&gt; — Primary Content</h3>
<p>The central, unique content of the page. <strong>Only ONE per page.</strong> Should not include repeated elements like sidebars, navigation, or footers.</p>

<h3>&lt;section&gt; — Thematic Grouping</h3>
<p>A standalone section of content with its own heading. Think of it as chapters in a book. A landing page might have sections for "Features", "Pricing", "Testimonials".</p>

<h3>&lt;article&gt; — Self-Contained Content</h3>
<p>Content that makes sense on its own — blog posts, news articles, product cards, user comments. The test: if you pulled this out of the page, would it still make sense?</p>

<h3>&lt;aside&gt; — Tangential Content</h3>
<p>Content related but not essential to the main flow — sidebars, pull quotes, related links, ads.</p>

<h3>&lt;footer&gt; — Bottom Section</h3>
<p>Copyright notices, contact info, sitemap links, social media links.</p>

<h3>&lt;div&gt; and &lt;span&gt;</h3>
<p><code class="il">&lt;div&gt;</code> is a generic <strong>block</strong> container (takes full width). <code class="il">&lt;span&gt;</code> is a generic <strong>inline</strong> container (flows with text). Use these only when no semantic tag fits the purpose.</p>

<div class="viz"><div class="viz-t">📐 Page Structure Diagram</div>
<div style="font-family:sans-serif;font-size:.85rem;max-width:500px;margin:0 auto">
<div style="background:#667eea;color:#fff;padding:12px 16px;border-radius:12px 12px 0 0;font-weight:bold;text-align:center">&lt;header&gt; — Logo, Title, &lt;nav&gt;</div>
<div style="display:grid;grid-template-columns:3fr 1fr;gap:3px;margin-top:3px">
<div style="background:#f8f9fa;padding:16px;min-height:120px">
<div style="font-weight:bold;color:#a777e3;margin-bottom:8px">&lt;main&gt; — Primary Content</div>
<div style="background:#667eea15;padding:10px;border-radius:8px;border-left:3px solid #667eea;margin-bottom:6px;font-size:.82rem">&lt;section&gt; — Features</div>
<div style="background:#a777e315;padding:10px;border-radius:8px;border-left:3px solid #a777e3;margin-bottom:6px;font-size:.82rem">&lt;article&gt; — Blog Post</div>
<div style="background:#a777e315;padding:10px;border-radius:8px;border-left:3px solid #a777e3;font-size:.82rem">&lt;article&gt; — Blog Post 2</div>
</div>
<div style="background:#4ecdc420;padding:12px;text-align:center;font-size:.82rem">
<div style="font-weight:bold;color:#4ecdc4">&lt;aside&gt;</div>
<div style="margin-top:8px;color:#888">Sidebar<br>Related links<br>Ads</div>
</div>
</div>
<div style="background:#2d3436;color:#fff;padding:12px 16px;border-radius:0 0 12px 12px;font-weight:bold;text-align:center;margin-top:3px">&lt;footer&gt; — Copyright, Contact, Sitemap</div>
</div></div>
</div>`},{tab:`🎭 Live Demo`,html:`<div class="ls"><h2>🎭 See It In Action</h2>
<div class="ldemo"><div class="ldemo-tag">Live Semantic Page</div>
<header style="background:linear-gradient(135deg,#667eea,#764ba2);color:white;padding:16px 20px;border-radius:12px;margin-bottom:10px">
<h3 style="margin:0 0 6px;font-size:1.15rem">🚀 My Website</h3>
<nav style="font-size:.9rem">
<a href="#" style="color:#ffe66d;margin-right:14px;text-decoration:none;font-weight:bold">Home</a>
<a href="#" style="color:#ffe66d;margin-right:14px;text-decoration:none;font-weight:bold">About</a>
<a href="#" style="color:#ffe66d;text-decoration:none;font-weight:bold">Contact</a>
</nav>
</header>
<div style="display:grid;grid-template-columns:3fr 1fr;gap:10px;margin-bottom:10px">
<main style="background:#f8f9fa;padding:16px;border-radius:12px">
<p style="margin:0 0 8px"><strong style="color:#a777e3">&lt;main&gt;</strong> — Primary content area</p>
<section style="background:#fff;padding:12px;border-radius:8px;border-left:4px solid #667eea;margin-bottom:8px">
<strong style="color:#667eea">&lt;section&gt;</strong> — Features grouping with its own heading
</section>
<article style="background:#fff;padding:12px;border-radius:8px;border-left:4px solid #a777e3">
<strong style="color:#a777e3">&lt;article&gt;</strong> — Self-contained blog post
</article>
</main>
<aside style="background:#4ecdc420;padding:14px;border-radius:12px;border-right:4px solid #4ecdc4;font-size:.88rem;text-align:center">
<strong style="color:#4ecdc4">&lt;aside&gt;</strong><br><br>Sidebar content<br>Related links
</aside>
</div>
<footer style="background:#2d3436;color:#fff;padding:12px 16px;border-radius:12px;text-align:center;font-size:.9rem">
<strong>&lt;footer&gt;</strong> — © 2026 Code Orbit
</footer>
</div>
</div>`},{tab:`🎮 Try It`,html:`<div class="ls"><h2>🎮 Build Your Own Semantic Page</h2>
<p>Edit the code below and watch the live output update instantly. Try changing the content, adding new sections, or reorganizing the structure.</p>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">sem.html</span><button class="rbtn" onclick="runHTML('sem')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-sem"><header style="background:linear-gradient(135deg,#667eea,#764ba2);color:white;padding:20px;border-radius:12px;margin-bottom:12px">
  <h2 style="margin:0 0 8px">🚀 My Website</h2>
  <nav>
    <a href="#" style="color:#ffe66d;margin-right:14px;text-decoration:none">Home</a>
    <a href="#" style="color:#ffe66d;margin-right:14px;text-decoration:none">About</a>
    <a href="#" style="color:#ffe66d;text-decoration:none">Contact</a>
  </nav>
</header>

<main style="background:#f0f0f0;padding:20px;border-radius:12px;margin-bottom:12px">
  <section>
    <h3 style="color:#667eea">Welcome!</h3>
    <p>This is the main content inside a &lt;section&gt;.</p>
  </section>

  <article style="background:white;padding:16px;border-radius:10px;margin-top:12px;border-left:4px solid #a777e3">
    <h4 style="color:#a777e3">Latest Article</h4>
    <p>This &lt;article&gt; is self-contained content that could stand on its own.</p>
  </article>
</main>

<aside style="background:#4ecdc420;padding:16px;border-radius:12px;margin-bottom:12px;border-left:4px solid #4ecdc4">
  <strong>📌 Sidebar</strong>
  <p style="font-size:14px;margin-top:4px">Related links and extra info go in &lt;aside&gt;</p>
</aside>

<footer style="background:#2d3436;color:white;padding:14px;border-radius:12px;text-align:center">
  © 2026 Code Orbit — This is &lt;footer&gt;
</footer></textarea></div><div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-sem"></div></div></div></div>
<div class="itip"><strong>🏢 MS Interview Tip:</strong> When asked "what is semantic HTML?" say: "Using tags that describe meaning, not just appearance. Screen readers use landmarks like &lt;nav&gt; and &lt;main&gt; for navigation. Google uses them for ranking. It makes code readable, maintainable, and accessible."</div>
<div class="kbox"><h4>📌 Key Points</h4><ul><li>Use semantic tags for meaning (header, nav, main, article, footer)</li><li>Only ONE main per page</li><li>article = self-contained, section = thematic group</li><li>div/span only when no semantic tag fits</li></ul></div></div>`}]},{id:`html-forms`,cat:`html`,icon:`📝`,title:`Forms & Inputs`,time:`45 min`,desc:`All input types, proper labels, select, validation, accessibility — the backbone of user interaction.`,sections:[{tab:`📖 Structure`,html:`<div class="ls"><h2>📝 Form Fundamentals</h2>
<p>Forms are how users interact with every web application — login, search, settings, checkout, data entry. At Morgan Stanley, you'll build forms for trade entry, data filters, and user settings. <strong>React form handling builds directly on HTML form concepts.</strong></p>

<h3>Basic Form Structure</h3>
<div class="ce"><pre>&lt;form&gt;
  &lt;label for="name"&gt;Name:&lt;/label&gt;
  &lt;input type="text" id="name" name="name"&gt;

  &lt;button type="submit"&gt;Submit&lt;/button&gt;
&lt;/form&gt;</pre></div>

<h3>Why Labels Matter</h3>
<p>Every input <strong>must</strong> have a &lt;label&gt;. The <code class="il">for</code> attribute on the label must match the <code class="il">id</code> on the input. This makes the label clickable (clicking it focuses the input) and is essential for screen readers.</p>
<div class="ce"><pre>&lt;!-- ❌ Bad — screen reader says "edit text" with no context --&gt;
&lt;input placeholder="Name"&gt;

&lt;!-- ✅ Good — screen reader says "Name, edit text" --&gt;
&lt;label for="name"&gt;Name:&lt;/label&gt;
&lt;input type="text" id="name"&gt;</pre></div>
</div>`},{tab:`🎯 Input Types`,html:`<div class="ls"><h2>🎯 All Input Types</h2>
<div class="viz"><div class="viz-t">📋 Input Types Reference</div>
<div style="font-family:sans-serif;font-size:.88rem">
<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px">
<div style="background:#ff6b6b08;border:1px solid #ff6b6b40;border-radius:10px;padding:12px"><strong>text</strong><br><span style="color:#888">Regular text input</span><br><input type="text" placeholder="John Doe" style="margin-top:6px;padding:6px;border:1.5px solid #ddd;border-radius:6px;width:100%;font-size:13px"></div>
<div style="background:#667eea08;border:1px solid #667eea40;border-radius:10px;padding:12px"><strong>email</strong><br><span style="color:#888">Email validation</span><br><input type="email" placeholder="you@email.com" style="margin-top:6px;padding:6px;border:1.5px solid #ddd;border-radius:6px;width:100%;font-size:13px"></div>
<div style="background:#a777e308;border:1px solid #a777e340;border-radius:10px;padding:12px"><strong>password</strong><br><span style="color:#888">Hidden characters</span><br><input type="password" value="secret" style="margin-top:6px;padding:6px;border:1.5px solid #ddd;border-radius:6px;width:100%;font-size:13px"></div>
<div style="background:#51cf6608;border:1px solid #51cf6640;border-radius:10px;padding:12px"><strong>number</strong><br><span style="color:#888">Numeric + spinner</span><br><input type="number" value="25" min="0" max="100" style="margin-top:6px;padding:6px;border:1.5px solid #ddd;border-radius:6px;width:100%;font-size:13px"></div>
<div style="background:#4ecdc408;border:1px solid #4ecdc440;border-radius:10px;padding:12px"><strong>date</strong><br><span style="color:#888">Date picker</span><br><input type="date" style="margin-top:6px;padding:6px;border:1.5px solid #ddd;border-radius:6px;width:100%;font-size:13px"></div>
<div style="background:#ffe66d15;border:1px solid #ffe66d80;border-radius:10px;padding:12px"><strong>checkbox</strong><br><span style="color:#888">Multiple select</span><br><label style="margin-top:6px;display:flex;align-items:center;gap:6px"><input type="checkbox" checked> Option A</label></div>
<div style="background:#ff6b6b08;border:1px solid #ff6b6b40;border-radius:10px;padding:12px"><strong>radio</strong><br><span style="color:#888">Pick ONE</span><br><label style="margin-top:6px;display:flex;align-items:center;gap:6px"><input type="radio" name="r" checked> Yes</label><label style="display:flex;align-items:center;gap:6px"><input type="radio" name="r"> No</label></div>
<div style="background:#667eea08;border:1px solid #667eea40;border-radius:10px;padding:12px"><strong>select</strong><br><span style="color:#888">Dropdown</span><br><select style="margin-top:6px;padding:6px;border:1.5px solid #ddd;border-radius:6px;width:100%;font-size:13px"><option>USA</option><option>UK</option><option>Canada</option></select></div>
</div>
</div></div>
</div>`},{tab:`✅ Validation`,html:`<div class="ls"><h2>✅ Validation Attributes</h2>
<p>HTML provides built-in validation that works without any JavaScript. The browser checks these automatically when the form is submitted.</p>

<div class="viz"><div class="viz-t">🛡️ Validation Reference</div>
<div style="font-family:sans-serif;font-size:.88rem">
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
<div style="background:#51cf6608;border-left:3px solid #51cf66;border-radius:8px;padding:12px"><strong>required</strong><br><span style="color:#888">Field must be filled</span></div>
<div style="background:#51cf6608;border-left:3px solid #51cf66;border-radius:8px;padding:12px"><strong>min / max</strong><br><span style="color:#888">Numeric limits (e.g. age 18-120)</span></div>
<div style="background:#51cf6608;border-left:3px solid #51cf66;border-radius:8px;padding:12px"><strong>minlength / maxlength</strong><br><span style="color:#888">Text length (e.g. password min 8)</span></div>
<div style="background:#51cf6608;border-left:3px solid #51cf66;border-radius:8px;padding:12px"><strong>pattern</strong><br><span style="color:#888">Regex (e.g. phone format)</span></div>
<div style="background:#ffe66d15;border-left:3px solid #ffe66d;border-radius:8px;padding:12px"><strong>disabled</strong><br><span style="color:#888">Can't interact, NOT submitted</span></div>
<div style="background:#ffe66d15;border-left:3px solid #ffe66d;border-radius:8px;padding:12px"><strong>readonly</strong><br><span style="color:#888">Can't edit, IS submitted</span></div>
</div>
</div></div>

<div class="ce"><pre>&lt;input type="email" required&gt;
&lt;input type="number" min="0" max="100"&gt;
&lt;input type="text" minlength="3" maxlength="50"&gt;
&lt;input type="tel" pattern="[0-9]{10}"&gt;
&lt;input type="text" disabled value="Can't touch this"&gt;</pre></div>
</div>`},{tab:`🎭 Live Form`,html:`<div class="ls"><h2>🎭 Live Form Preview</h2>
<div class="ldemo"><div class="ldemo-tag">Working Signup Form</div>
<form style="font-family:sans-serif;max-width:380px;font-size:.92rem" onsubmit="event.preventDefault();alert('Form submitted! ✅')">
<div style="margin-bottom:14px"><label style="display:block;font-weight:bold;margin-bottom:5px;font-size:.9rem">📧 Email</label><input type="email" placeholder="you@example.com" required style="width:100%;padding:10px 12px;border:2px solid #ddd;border-radius:10px;font-size:15px;transition:border .2s" onfocus="this.style.borderColor='#a777e3'" onblur="this.style.borderColor='#ddd'"></div>
<div style="margin-bottom:14px"><label style="display:block;font-weight:bold;margin-bottom:5px;font-size:.9rem">🔒 Password</label><input type="password" minlength="8" placeholder="Min 8 characters" required style="width:100%;padding:10px 12px;border:2px solid #ddd;border-radius:10px;font-size:15px"></div>
<div style="margin-bottom:14px"><label style="display:block;font-weight:bold;margin-bottom:5px;font-size:.9rem">🎂 Age</label><input type="number" min="16" max="120" value="25" style="width:100%;padding:10px 12px;border:2px solid #ddd;border-radius:10px;font-size:15px"></div>
<div style="margin-bottom:14px"><label style="display:block;font-weight:bold;margin-bottom:5px;font-size:.9rem">💼 Role</label><select style="width:100%;padding:10px 12px;border:2px solid #ddd;border-radius:10px;font-size:15px;background:#fff"><option value="">Select role...</option><option>Developer</option><option>Designer</option><option>Product Manager</option></select></div>
<label style="display:flex;align-items:center;gap:8px;margin-bottom:16px;cursor:pointer;font-size:.9rem"><input type="checkbox" required style="width:18px;height:18px;accent-color:#a777e3"> I agree to the terms</label>
<button type="submit" style="width:100%;padding:12px;background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;border:none;border-radius:10px;font-size:16px;font-weight:bold;cursor:pointer;transition:transform .2s" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">🚀 Sign Up</button>
</form></div>
<div class="itip"><strong>⚛️ React Connection:</strong> In React, each input connects to <code class="il">useState</code> via <code class="il">value</code> + <code class="il">onChange</code>. That is called a "controlled component." The HTML structure is identical — React just adds state management on top.</div>
</div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Build Your Own Form</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">frm.html</span><button class="rbtn" onclick="runHTML('frm')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-frm"><form style="max-width:400px;font-family:sans-serif;padding:10px">
  <h3 style="color:#a777e3;margin-bottom:16px">Contact Form</h3>

  <label style="display:block;font-weight:bold;margin-bottom:4px">📧 Email</label>
  <input type="email" placeholder="you@example.com" required
    style="width:100%;padding:10px;border:2px solid #ddd;border-radius:10px;font-size:15px;margin-bottom:14px">

  <label style="display:block;font-weight:bold;margin-bottom:4px">📝 Message</label>
  <textarea placeholder="Your message..."
    style="width:100%;padding:10px;border:2px solid #ddd;border-radius:10px;font-size:15px;margin-bottom:14px;min-height:80px;font-family:sans-serif"></textarea>

  <button type="button" onclick="alert('Sent!')"
    style="width:100%;padding:12px;background:linear-gradient(135deg,#51cf66,#4ecdc4);color:white;border:none;border-radius:10px;font-size:16px;font-weight:bold;cursor:pointer">
    📨 Send Message
  </button>
</form></textarea></div><div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-frm"></div></div></div></div>
</div>`}]},{id:`html-tables`,cat:`html`,icon:`📊`,title:`Data Tables`,time:`35 min`,desc:`Build tables with thead, tbody, colspan, rowspan. Used for trades, portfolios, reports.`,sections:[{tab:`📖 Structure`,html:`<div class="ls"><h2>📊 Table Structure</h2>
<p>HTML tables are for <strong>tabular data</strong> — data that naturally fits in rows and columns (spreadsheets, reports, schedules). <strong>Never use tables for page layout</strong> — that is what CSS Grid and Flexbox are for. At MS, tables display trades, portfolios, and market data.</p>
<div class="ce"><pre>&lt;table&gt;
  &lt;thead&gt;           &lt;!-- Header section --&gt;
    &lt;tr&gt;             &lt;!-- Table Row --&gt;
      &lt;th&gt;Name&lt;/th&gt;  &lt;!-- Header cell (bold, centered) --&gt;
      &lt;th&gt;Role&lt;/th&gt;
      &lt;th&gt;Salary&lt;/th&gt;
    &lt;/tr&gt;
  &lt;/thead&gt;
  &lt;tbody&gt;           &lt;!-- Data section --&gt;
    &lt;tr&gt;
      &lt;td&gt;Alice&lt;/td&gt; &lt;!-- Data cell --&gt;
      &lt;td&gt;Engineer&lt;/td&gt;
      &lt;td&gt;$120K&lt;/td&gt;
    &lt;/tr&gt;
  &lt;/tbody&gt;
&lt;/table&gt;</pre></div>
<div class="ldemo"><div class="ldemo-tag">Basic Table</div><table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:.92rem"><thead><tr style="background:linear-gradient(135deg,#667eea,#764ba2);color:#fff"><th style="padding:12px 16px;text-align:left;border-radius:8px 0 0 0">Name</th><th style="padding:12px 16px;text-align:left">Role</th><th style="padding:12px 16px;text-align:left;border-radius:0 8px 0 0">Salary</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td style="padding:11px 16px">Alice</td><td style="padding:11px 16px">Engineer</td><td style="padding:11px 16px;color:#51cf66;font-weight:bold">$120,000</td></tr><tr style="background:#f8f9fa"><td style="padding:11px 16px">Bob</td><td style="padding:11px 16px">Designer</td><td style="padding:11px 16px;color:#51cf66;font-weight:bold">$110,000</td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:11px 16px">Carol</td><td style="padding:11px 16px">PM</td><td style="padding:11px 16px;color:#51cf66;font-weight:bold">$115,000</td></tr></tbody></table></div>
</div>`},{tab:`↔️ colspan`,html:`<div class="ls"><h2>↔️ colspan — Span Columns</h2>
<p><code class="il">colspan="N"</code> makes a cell stretch across N columns. Perfect for title rows and total/summary rows.</p>
<div class="ce"><pre>&lt;tr&gt;
  &lt;th colspan="3"&gt;Q3 Sales Report&lt;/th&gt;
  &lt;!-- This single cell spans all 3 columns --&gt;
&lt;/tr&gt;

&lt;tr&gt;
  &lt;td colspan="2"&gt;Total&lt;/td&gt;
  &lt;td&gt;$80,000&lt;/td&gt;
&lt;/tr&gt;</pre></div>
<div class="ldemo"><div class="ldemo-tag">colspan Demo</div><table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:.92rem"><thead><tr><th colspan="3" style="background:#a777e3;color:#fff;padding:14px 16px;text-align:left;border-radius:10px 10px 0 0;font-size:1.05rem">📊 Q3 Sales Report</th></tr><tr style="background:#f5f5f5"><th style="padding:10px 16px;text-align:left">Product</th><th style="padding:10px 16px;text-align:left">Units</th><th style="padding:10px 16px;text-align:left">Revenue</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td style="padding:10px 16px">Widget A</td><td style="padding:10px 16px">1,200</td><td style="padding:10px 16px">$48,000</td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:10px 16px">Widget B</td><td style="padding:10px 16px">800</td><td style="padding:10px 16px">$32,000</td></tr><tr style="background:#f0fff4"><td colspan="2" style="padding:10px 16px;font-weight:bold;font-size:1.02rem">Total</td><td style="padding:10px 16px;font-weight:bold;color:#51cf66;font-size:1.1rem">$80,000</td></tr></tbody></table></div>
</div>`},{tab:`↕️ rowspan`,html:`<div class="ls"><h2>↕️ rowspan — Span Rows</h2>
<p><code class="il">rowspan="N"</code> makes a cell stretch down N rows. <strong>Critical rule:</strong> the next N-1 rows must <strong>omit</strong> that column's &lt;td&gt; because the spanned cell already occupies that slot.</p>
<div class="ce"><pre>&lt;tr&gt;
  &lt;td rowspan="2"&gt;Frontend&lt;/td&gt;
  &lt;td&gt;Alice&lt;/td&gt;
  &lt;td&gt;React Lead&lt;/td&gt;
&lt;/tr&gt;
&lt;tr&gt;
  &lt;!-- No first &lt;td&gt; — Frontend cell covers it! --&gt;
  &lt;td&gt;Bob&lt;/td&gt;
  &lt;td&gt;UI Dev&lt;/td&gt;
&lt;/tr&gt;</pre></div>
<div class="ldemo"><div class="ldemo-tag">rowspan Demo</div><table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:.92rem"><thead><tr style="background:#f5f5f5"><th style="padding:10px 16px;text-align:left">Team</th><th style="padding:10px 16px;text-align:left">Member</th><th style="padding:10px 16px;text-align:left">Role</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td rowspan="2" style="padding:10px 16px;font-weight:bold;color:#a777e3;border-right:3px solid #a777e3;vertical-align:top;font-size:1rem">Frontend</td><td style="padding:10px 16px">Alice</td><td style="padding:10px 16px">React Lead</td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:10px 16px">Bob</td><td style="padding:10px 16px">UI Developer</td></tr><tr style="border-bottom:1px solid #eee"><td rowspan="2" style="padding:10px 16px;font-weight:bold;color:#ff6b6b;border-right:3px solid #ff6b6b;vertical-align:top;font-size:1rem">Backend</td><td style="padding:10px 16px">Carol</td><td style="padding:10px 16px">API Developer</td></tr><tr><td style="padding:10px 16px">Dave</td><td style="padding:10px 16px">DB Admin</td></tr></tbody></table></div>
<div class="kbox"><h4>📌 Rowspan Golden Rule</h4><p>When a cell uses <code class="il">rowspan="2"</code>, the <strong>next row must omit</strong> that column's &lt;td&gt;. Count your cells per row carefully — if a row has 3 columns normally, but one is covered by a rowspan from above, that row only gets 2 &lt;td&gt; elements.</p></div>
</div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Build a Table</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">tbl.html</span><button class="rbtn" onclick="runHTML('tbl')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-tbl"><table style="width:100%;border-collapse:collapse;font-family:sans-serif">
  <thead>
    <tr>
      <th colspan="3" style="background:linear-gradient(135deg,#667eea,#764ba2);color:white;padding:14px 16px;text-align:left;border-radius:10px 10px 0 0;font-size:1.05rem">
        🏆 Leaderboard
      </th>
    </tr>
    <tr style="background:#f0f0f0">
      <th style="padding:10px 16px;text-align:left">Rank</th>
      <th style="padding:10px 16px;text-align:left">Player</th>
      <th style="padding:10px 16px;text-align:left">Score</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #eee">
      <td style="padding:10px 16px;font-size:20px">🥇</td>
      <td style="padding:10px 16px;font-weight:bold">Alice</td>
      <td style="padding:10px 16px;color:#51cf66;font-weight:bold">2,500 XP</td>
    </tr>
    <tr style="border-bottom:1px solid #eee">
      <td style="padding:10px 16px;font-size:20px">🥈</td>
      <td style="padding:10px 16px;font-weight:bold">Bob</td>
      <td style="padding:10px 16px;color:#4ecdc4;font-weight:bold">2,100 XP</td>
    </tr>
    <tr>
      <td style="padding:10px 16px;font-size:20px">🥉</td>
      <td style="padding:10px 16px;font-weight:bold">Carol</td>
      <td style="padding:10px 16px;color:#a777e3;font-weight:bold">1,800 XP</td>
    </tr>
  </tbody>
</table></textarea></div><div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-tbl"></div></div></div></div>
<div class="itip"><strong>🏢 Interview:</strong> "When do you use HTML tables?" — Only for tabular data. Know thead/tbody, colspan/rowspan. Never for page layout (use CSS Grid/Flexbox).</div></div>`}]},{id:`html-a11y`,cat:`html`,icon:`♿`,title:`Accessibility (a11y)`,time:`40 min`,desc:`Alt text, labels, semantic elements, ARIA, keyboard nav, color contrast — making sites for everyone.`,sections:[{tab:`📖 4 Rules`,html:`<div class="ls"><h2>♿ The 4 Essential Rules</h2>
<p>Accessibility means making your site usable by <strong>everyone</strong> — including people with visual, motor, hearing, or cognitive disabilities. It is legally required in many places and <strong>MS takes it very seriously.</strong></p>

<h3>1. Alt Text on Every Image</h3>
<p>Screen readers cannot "see" images. They read the alt text aloud instead. Describe what the image <em>communicates</em>, not what it looks like.</p>
<div class="ce"><pre>&lt;!-- ❌ Bad — screen reader says nothing --&gt;
&lt;img src="chart.png"&gt;

&lt;!-- ✅ Good — describes the meaning --&gt;
&lt;img src="chart.png" alt="Q3 revenue grew 23% to $4.2M"&gt;

&lt;!-- Decorative only — empty alt --&gt;
&lt;img src="decoration.png" alt=""&gt;</pre></div>

<h3>2. Labels on Every Input</h3>
<p>Without a label, a screen reader user hears "edit text" with zero context about what to type.</p>
<div class="ce"><pre>&lt;!-- ❌ --&gt; &lt;input placeholder="Name"&gt;
&lt;!-- ✅ --&gt; &lt;label for="name"&gt;Name:&lt;/label&gt;&lt;input id="name"&gt;</pre></div>

<h3>3. Semantic Elements Over Divs</h3>
<p>A &lt;button&gt; is keyboard-focusable, responds to Enter/Space, and announces as "button." A div with onclick does none of these things.</p>
<div class="ce"><pre>&lt;!-- ❌ Not keyboard accessible --&gt;
&lt;div onclick="submit()"&gt;Submit&lt;/div&gt;

&lt;!-- ✅ Keyboard accessible, focusable, announced correctly --&gt;
&lt;button onclick="submit()"&gt;Submit&lt;/button&gt;</pre></div>

<h3>4. Heading Hierarchy</h3>
<p>Screen readers navigate by jumping between headings. Skipping levels breaks the document outline.</p>
<div class="ce"><pre>&lt;!-- ❌ Skipped h2 and h3! --&gt;
&lt;h1&gt;Dashboard&lt;/h1&gt; → &lt;h4&gt;Recent Trades&lt;/h4&gt;

&lt;!-- ✅ Proper order --&gt;
&lt;h1&gt;Dashboard&lt;/h1&gt; → &lt;h2&gt;Recent&lt;/h2&gt; → &lt;h3&gt;Trades&lt;/h3&gt;</pre></div>
</div>`},{tab:`🔧 ARIA & More`,html:`<div class="ls"><h2>🔧 Advanced Accessibility</h2>
<h3>ARIA Attributes</h3>
<p>ARIA (Accessible Rich Internet Applications) adds extra information for screen readers. Use only when semantic HTML is not enough.</p>
<div class="ce"><pre>&lt;div role="alert"&gt;Error: Invalid email&lt;/div&gt;
&lt;button aria-label="Close menu"&gt;×&lt;/button&gt;
&lt;div aria-hidden="true"&gt;Decorative stars ✨&lt;/div&gt;
&lt;div role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"&gt;&lt;/div&gt;</pre></div>

<h3>Keyboard Navigation</h3>
<div class="viz"><div class="viz-t">⌨️ Keyboard Patterns</div>
<div style="font-family:sans-serif;font-size:.88rem;display:grid;grid-template-columns:1fr 1fr;gap:8px">
<div style="background:#667eea08;border:1px solid #667eea30;border-radius:8px;padding:10px"><strong>Tab</strong><br><span style="color:#888">Move between interactive elements</span></div>
<div style="background:#667eea08;border:1px solid #667eea30;border-radius:8px;padding:10px"><strong>Enter / Space</strong><br><span style="color:#888">Activate buttons and links</span></div>
<div style="background:#667eea08;border:1px solid #667eea30;border-radius:8px;padding:10px"><strong>Escape</strong><br><span style="color:#888">Close modals and dropdowns</span></div>
<div style="background:#667eea08;border:1px solid #667eea30;border-radius:8px;padding:10px"><strong>Arrow keys</strong><br><span style="color:#888">Navigate within components</span></div>
</div></div>

<h3>Color Contrast</h3>
<p>Text must have at least <strong>4.5:1</strong> contrast ratio against its background. Large text (18px+) needs 3:1. Use Chrome DevTools or axe extension to check.</p>

<div class="itip"><strong>🏢 MS Interview:</strong> Mention: (1) the 4 rules above, (2) ARIA for complex widgets, (3) keyboard navigation, (4) color contrast 4.5:1, (5) focus management in SPAs — when you navigate with React Router, focus should move to the new page content.</div>
<div class="kbox"><h4>📌 Accessibility Checklist</h4><ul><li>Every image: descriptive alt text</li><li>Every input: associated label</li><li>Use button not div for interactions</li><li>Headings in order (h1→h2→h3)</li><li>Color contrast 4.5:1 minimum</li><li>Works with keyboard only</li></ul></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Accessibility Practice</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">a11y.html</span><button class="rbtn" onclick="runHTML('a11')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-a11"><form style="font-family:sans-serif;max-width:350px;padding:10px">
  <h2>Accessible Form</h2>
  
  <label for="fname" style="display:block;font-weight:bold;margin:12px 0 4px">Full Name</label>
  <input type="text" id="fname" required aria-required="true"
    style="width:100%;padding:10px;border:2px solid #ddd;border-radius:8px;font-size:15px">
  
  <label for="email" style="display:block;font-weight:bold;margin:12px 0 4px">Email</label>
  <input type="email" id="email" required
    style="width:100%;padding:10px;border:2px solid #ddd;border-radius:8px;font-size:15px">
  
  <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><circle cx='20' cy='20' r='18' fill='%23667eea'/><text x='20' y='26' text-anchor='middle' fill='white' font-size='20'>♿</text></svg>" alt="Accessibility icon - wheelchair symbol" style="margin-top:14px">
  
  <button type="button" onclick="alert('Accessible!')"
    style="display:block;margin-top:14px;padding:12px 24px;background:#51cf66;color:white;border:none;border-radius:8px;font-size:16px;font-weight:bold;cursor:pointer">
    Submit (button, not div!)
  </button>
</form></textarea></div><div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-a11"></div></div></div></div>
</div>`}]},{id:`html-meta`,cat:`html`,icon:`🔍`,title:`Meta Tags, SEO & HTML5`,time:`20 min`,desc:`Viewport, meta tags, Open Graph for social sharing, data attributes, HTML5 elements.`,sections:[{tab:`📖 Meta Tags`,html:`<div class="ls"><h2>🔍 Essential Meta Tags</h2>
<p>Meta tags go inside <code class="il">&lt;head&gt;</code> and provide information about the page to browsers, search engines, and social media platforms. They don't appear on the page itself.</p>

<h3>Must-Have Tags</h3>
<div class="ce"><pre>&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;meta name="description" content="Page description for Google"&gt;
  &lt;title&gt;Page Title — Shows in Browser Tab&lt;/title&gt;
&lt;/head&gt;</pre></div>

<h3>The Viewport Tag (CRITICAL)</h3>
<p><code class="il">&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code> is <strong>required</strong> for responsive design. Without it, mobile browsers render the page at desktop width then shrink it — making text unreadable.</p>

<h3>Open Graph (Social Sharing)</h3>
<p>When you share a link on Twitter, LinkedIn, or Slack, these tags control the preview card.</p>
<div class="ce"><pre>&lt;meta property="og:title" content="My Page"&gt;
&lt;meta property="og:description" content="A great description"&gt;
&lt;meta property="og:image" content="https://example.com/preview.jpg"&gt;</pre></div>
</div>`},{tab:`📊 HTML5 APIs`,html:`<div class="ls"><h2>📊 Data Attributes & HTML5</h2>
<h3>data-* Attributes</h3>
<p>Store custom data on any element. Accessed via <code class="il">dataset</code> in JavaScript and <code class="il">[data-*]</code> in CSS.</p>
<div class="ce"><pre>&lt;div data-user-id="42" data-role="admin"&gt;User&lt;/div&gt;

// JavaScript:
el.dataset.userId;    // "42"
el.dataset.role;      // "admin"

// CSS:
[data-role="admin"] { border-left: 3px solid red; }</pre></div>

<h3>HTML5 Interactive Elements</h3>
<div class="ldemo"><div class="ldemo-tag">Native HTML5 Elements</div>
<div style="font-family:sans-serif;font-size:.9rem">
<details style="background:#f8f9fa;padding:12px;border-radius:8px;margin-bottom:8px;cursor:pointer">
<summary style="font-weight:bold;color:#a777e3">&lt;details&gt; + &lt;summary&gt; — Click me!</summary>
<p style="margin-top:8px;color:#555">This is a native accordion! No JavaScript needed. The content is hidden by default and revealed on click.</p>
</details>
<div style="margin-bottom:8px"><strong>progress:</strong> <progress value="65" max="100" style="width:200px;height:20px;margin-left:8px"></progress> 65%</div>
<div><strong>meter:</strong> <meter value="0.7" min="0" max="1" style="width:200px;height:20px;margin-left:8px"></meter> 70%</div>
</div></div>

<div class="kbox"><h4>📌 Key Points</h4>
<ul><li>Viewport meta tag is required for responsive</li>
<li>og: tags control social media previews</li>
<li>data-* attributes store custom data on elements</li>
<li>HTML5 has native accordion, progress bar, meter, dialog</li></ul></div>
<div class="itip"><strong>🏢 Interview:</strong> "What meta tags are essential?" — charset (UTF-8), viewport (responsive), description (SEO), title (browser tab). For SPAs: og tags for social sharing previews.</div>
</div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try HTML5</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">html5.html</span><button class="rbtn" onclick="runHTML('h5e')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-h5e"><div style="font-family:sans-serif;max-width:400px;padding:10px">
  <h3 style="color:#a777e3;margin-bottom:12px">HTML5 Elements</h3>
  
  <details style="background:#f8f9fa;padding:12px;border-radius:8px;margin-bottom:10px;cursor:pointer">
    <summary style="font-weight:bold;color:#667eea">Click to expand (details/summary)</summary>
    <p style="margin-top:8px;color:#555">Native accordion — no JavaScript needed!</p>
  </details>
  
  <div style="margin-bottom:10px">
    <label style="font-weight:bold">Progress:</label>
    <progress value="72" max="100" style="width:200px;height:20px;margin-left:8px"></progress>
    <span>72%</span>
  </div>
  
  <div style="margin-bottom:10px">
    <label style="font-weight:bold">Meter:</label>
    <meter value="0.8" min="0" max="1" style="width:200px;height:20px;margin-left:8px"></meter>
    <span>80%</span>
  </div>
  
  <div data-user-id="42" data-role="admin" style="background:#667eea10;padding:12px;border-radius:8px;border-left:3px solid #667eea">
    <strong>data-* attributes</strong>
    <p style="font-size:14px;color:#666;margin-top:4px">This div has data-user-id="42" and data-role="admin"</p>
  </div>
</div></textarea></div><div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-h5e"></div></div></div></div></div>`}]}],Yn=[{id:`css-selectors`,cat:`css`,icon:`🎯`,title:`Selectors & Specificity`,time:`35 min`,desc:`Target elements with .class, #id, :hover, :nth-child, combinators. How specificity determines which rule wins.`,sections:[{tab:`📖 Explain`,html:`<div class="ls"><h2>🎯 CSS Selectors</h2>
<p>Selectors are how you <strong>target</strong> HTML elements to apply styles. Every CSS rule starts with a selector. Understanding selectors — especially specificity — is essential for debugging "why isn't my style applying?"</p>

<h3>Basic Selectors</h3>
<div class="ce"><pre>.class       { }   /* by class — most used */
#id          { }   /* by ID — unique, use sparingly */
p            { }   /* by tag — all paragraphs */
*            { }   /* universal — everything */
.card .title { }   /* descendant — .title inside .card */
.card > .title { } /* direct child only */</pre></div>

<h3>State & Position</h3>
<div class="ce"><pre>a:hover        { }   /* mouse over */
input:focus    { }   /* currently focused */
li:first-child { }   /* first in parent */
li:last-child  { }   /* last in parent */
li:nth-child(odd) { } /* 1st, 3rd, 5th... */
li:nth-child(3n)  { } /* every 3rd */
:not(.hidden)  { }   /* everything except */
.card + .card  { }   /* adjacent sibling */</pre></div>

<h3>Attribute Selectors</h3>
<div class="ce"><pre>[type="email"]     { }   /* exact match */
[href^="https"]    { }   /* starts with */
[src$=".png"]      { }   /* ends with */
[class*="btn"]     { }   /* contains */</pre></div>
</div>`},{tab:`🎯 Specificity`,html:`<div class="ls"><h2>⚖️ Specificity — Which Rule Wins?</h2>
<p>When multiple rules target the same element, the more <strong>specific</strong> selector wins. Specificity is calculated as a 3-number score.</p>

<div class="viz"><div class="viz-title">📊 Specificity Calculator</div>
<table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:.88rem">
<thead><tr style="background:#667eea;color:#fff">
<th style="padding:10px 14px;text-align:left">Selector</th>
<th style="padding:10px 14px;text-align:center">IDs</th>
<th style="padding:10px 14px;text-align:center">Classes</th>
<th style="padding:10px 14px;text-align:center">Tags</th>
<th style="padding:10px 14px;text-align:left">Score</th>
</tr></thead>
<tbody>
<tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px"><code>p</code></td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;text-align:center">1</td><td style="padding:10px 14px;color:#888">0-0-1</td></tr>
<tr style="border-bottom:1px solid #eee;background:#f8f9fa"><td style="padding:10px 14px"><code>.card</code></td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;text-align:center">1</td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;color:#667eea;font-weight:bold">0-1-0</td></tr>
<tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px"><code>.card .title</code></td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;text-align:center">2</td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;color:#667eea;font-weight:bold">0-2-0</td></tr>
<tr style="border-bottom:1px solid #eee;background:#f8f9fa"><td style="padding:10px 14px"><code>#hero</code></td><td style="padding:10px 14px;text-align:center">1</td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;color:#ff6b6b;font-weight:bold">1-0-0</td></tr>
<tr><td style="padding:10px 14px"><code>style=""</code></td><td style="padding:10px 14px;text-align:center" colspan="3">—</td><td style="padding:10px 14px;color:#ff6b6b;font-weight:bold">1-0-0-0</td></tr>
</tbody></table></div>

<div class="kbox"><h4>📌 Rules</h4>
<ul><li>Use <strong>classes</strong> for almost everything</li>
<li>Avoid IDs in CSS — too specific, hard to override</li>
<li>Never use <code class="il">!important</code> unless overriding third-party CSS</li>
<li>If two selectors have equal specificity, the <strong>last one</strong> in the file wins</li></ul></div>
<div class="itip"><strong>🏢 Interview:</strong> "How does CSS specificity work?" — It's a 3-number score: IDs-Classes-Tags. Higher wins. Inline styles beat everything. !important overrides all but should be avoided. When equal, last rule wins.</div>
</div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Selector Playground</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">selectors.html</span><button class="rbtn" onclick="runHTML('sel')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-sel"><style>
.items { list-style: none; padding: 0; font-family: sans-serif; }
.items li {
  padding: 12px 16px; margin: 4px 0;
  border-radius: 8px; transition: all 0.2s;
}
.items li:nth-child(odd) { background: #ffe0b2; }
.items li:nth-child(even) { background: #e3f2fd; }
.items li:first-child {
  font-weight: bold;
  border-left: 4px solid #ff6b6b;
  font-size: 1.1em;
}
.items li:last-child {
  font-style: italic;
  border-left: 4px solid #a777e3;
}
.items li:hover {
  transform: translateX(10px);
  background: #c8e6c9;
  cursor: pointer;
}
</style>
<ul class="items">
  <li>🥇 First (first-child)</li>
  <li>🎯 Second (even)</li>
  <li>✨ Third (odd)</li>
  <li>🎨 Fourth (even)</li>
  <li>🎭 Last (last-child)</li>
</ul>
<p style="font-size:13px;color:#999;margin-top:10px;font-family:sans-serif">👆 Hover items!</p></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-sel"></div></div></div></div>
</div>`}]},{id:`css-box-model`,cat:`css`,icon:`📦`,title:`The Box Model`,time:`40 min`,desc:`Content → padding → border → margin. Margin collapse, box-sizing: border-box, and the visual box.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>📦 Every Element Is a Box</h2>
<p>The CSS Box Model is THE most fundamental layout concept. Every single HTML element is a rectangular box with 4 layers.</p>
<div class="viz"><div class="viz-title">📦 The Box Model</div>
<div style="font-family:sans-serif;font-size:.85rem;text-align:center;max-width:400px;margin:0 auto">
<div style="background:#ff6b6b20;border:2px dashed #ff6b6b;border-radius:14px;padding:20px">
<div style="font-weight:bold;color:#ff6b6b;margin-bottom:4px;font-size:.8rem">margin (outside space)</div>
<div style="background:#ffe66d30;border:2px solid #ffe66d;border-radius:10px;padding:16px">
<div style="font-weight:bold;color:#a07800;margin-bottom:4px;font-size:.8rem">border</div>
<div style="background:#4ecdc420;border:2px dashed #4ecdc4;border-radius:8px;padding:14px">
<div style="font-weight:bold;color:#4ecdc4;margin-bottom:4px;font-size:.8rem">padding (inside space)</div>
<div style="background:#667eea20;border:2px solid #667eea;border-radius:6px;padding:14px">
<div style="font-weight:bold;color:#667eea">content</div>
<div style="font-size:.78rem;color:#888">Your text / image</div>
</div></div></div></div></div></div><p>The most fundamental CSS concept. Every element has 4 layers:</p><ul><li><strong>Content</strong> — the text/image inside</li><li><strong>Padding</strong> — space inside the border (background fills this)</li><li><strong>Border</strong> — visible line around padding</li><li><strong>Margin</strong> — space outside, pushes other elements away</li></ul></div>`},{tab:`📏 Margin`,html:`<div class="ls"><h2>📏 Margin</h2><p>Space <strong>outside</strong> the element. Pushes other elements away.</p><div class="ce"><pre>margin: 20px;               /* all sides */
margin: 10px 20px;          /* top/bottom  left/right */
margin: 10px 20px 30px 40px; /* top right bottom left (clockwise) */
margin-top: 10px;
margin: 0 auto;             /* center block horizontally */</pre></div><h3>⚠️ Margin Collapse</h3><p>When two vertical margins meet, they <strong>collapse</strong> into the larger one. 20px margin-bottom + 30px margin-top = 30px gap (not 50px!).</p></div>`},{tab:`📐 Padding`,html:`<div class="ls"><h2>📐 Padding</h2><p>Space <strong>inside</strong> the border, around the content. Background color fills padding.</p><div class="ce"><pre>padding: 20px;              /* all sides */
padding: 10px 20px;         /* top/bottom  left/right */
padding-top: 10px;
padding-right: 20px;</pre></div><div class="ldemo"><div class="ldemo-tag">Margin vs Padding</div><div style="display:flex;gap:16px;font-family:sans-serif;font-size:.85rem;flex-wrap:wrap"><div style="background:#4ecdc4;color:#fff;padding:20px;border-radius:10px;text-align:center"><strong>Padding: 20px</strong><br>(Blue space inside)</div><div style="background:white;margin:20px;border:2px dashed #ff6b6b;padding:10px;border-radius:10px;text-align:center"><strong>Margin: 20px</strong><br>(Orange space outside)</div></div></div></div>`},{tab:`📦 box-sizing`,html:`<div class="ls"><h2>📦 box-sizing</h2><p><strong>CRITICAL</strong>: Controls how width/height are calculated.</p><div class="ce"><pre>/* Default (content-box) — PROBLEM */
.box { width: 200px; padding: 20px; border: 5px solid; }
/* Actual width: 200 + 40 + 10 = 250px! */

/* border-box — SOLUTION */
* { box-sizing: border-box; }
.box { width: 200px; padding: 20px; border: 5px solid; }
/* Actual width: 200px (padding+border included) */</pre></div><div class="kbox"><h4>📌 Always Add This</h4><p><code class="il">* { box-sizing: border-box; }</code> should be in every single project. Without it, layouts break unpredictably.</p></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Box Model Playground</h2><div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">box-model.html</span><button class="rbtn" onclick="runHTML('box')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-box"><div style="font-family:sans-serif;padding:16px">
  <h3 style="color:#a777e3;margin-bottom:12px">Box Model Visualizer</h3>
  <div style="background:#ffe66d30;padding:30px;margin:20px;border:3px dashed #ff6b6b;border-radius:14px;text-align:center;position:relative">
    <div style="font-size:12px;color:#ff6b6b;font-weight:bold;margin-bottom:4px">← margin: 20px →</div>
    <div style="background:#4ecdc420;padding:24px;border:2px solid #4ecdc4;border-radius:10px">
      <div style="font-size:12px;color:#4ecdc4;font-weight:bold;margin-bottom:4px">← padding: 24px →</div>
      <div style="background:#fff;padding:20px;border-radius:8px;font-weight:bold;font-size:18px;box-shadow:0 4px 12px rgba(0,0,0,.1)">
        📦 Content
      </div>
    </div>
  </div>
</div></textarea></div><div class="edc-out"><div class="edc-out-l">OUTPUT</div><div class="edc-out-html" id="po-box"></div></div></div></div><div class="itip"><strong>🏢 Interview:</strong> "Explain the box model." — 4 layers: content, padding, border, margin. Always use box-sizing: border-box so width includes padding+border.</div></div>`}]},{id:`css-display`,cat:`css`,icon:`🧱`,title:`Display, Units & Overflow`,time:`30 min`,desc:`block vs inline vs inline-block. px/em/rem/vh/vw units. overflow control. visibility vs display:none.`,sections:[{tab:`📖 Display`,html:`<div class="ls"><h2>🧱 The display Property</h2>
<p>Every HTML element has a default display value that determines how it behaves in the page flow. Understanding this is fundamental — it affects sizing, spacing, and layout.</p>

<h3>block</h3>
<p>Takes <strong>full available width</strong>, starts on a new line. You CAN set width and height. Examples: div, p, h1-h6, section, form.</p>

<h3>inline</h3>
<p>Takes only the <strong>width of its content</strong>, stays on the same line. You CANNOT set width or height — they're ignored. Examples: span, a, strong, em, code.</p>

<h3>inline-block</h3>
<p>Best of both: stays on the same line like inline, but you CAN set width and height. Used for buttons, badges, navigation items.</p>

<h3>none</h3>
<p>Element is completely <strong>removed from the page</strong> — takes no space, invisible.</p>

<div class="viz"><div class="viz-title">📊 Display Comparison</div>
<div style="font-family:sans-serif;font-size:.85rem">
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
<div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:14px;text-align:center"><strong style="color:#ff6b6b">block</strong><div style="background:#ff6b6b30;padding:8px;margin-top:8px;border-radius:6px;font-size:.8rem">Full width ↔️<br>New line ↓<br>Can set W/H ✅</div></div>
<div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:14px;text-align:center"><strong style="color:#667eea">inline</strong><div style="background:#667eea30;padding:8px;margin-top:8px;border-radius:6px;font-size:.8rem;display:inline">Content width<br>Same line →<br>No W/H ❌</div></div>
<div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:14px;text-align:center"><strong style="color:#51cf66">inline-block</strong><div style="background:#51cf6630;padding:8px;margin-top:8px;border-radius:6px;font-size:.8rem">Same line →<br>CAN set W/H ✅<br>Best of both</div></div>
</div></div></div>
</div>`},{tab:`📏 Units`,html:`<div class="ls"><h2>📏 CSS Units</h2>
<div class="ce"><pre>/* Absolute — fixed, doesn't scale */
width: 200px;

/* Relative — preferred for responsive */
font-size: 1rem;      /* 1x root font size (usually 16px) */
font-size: 1.5em;     /* 1.5x parent's font size */
width: 50%;           /* 50% of parent width */
height: 100vh;        /* 100% viewport height */
width: 50vw;          /* 50% viewport width */
width: min(90vw, 1200px); /* smaller of the two */
font-size: clamp(1rem, 2.5vw, 2rem); /* min, preferred, max */</pre></div>

<div class="kbox"><h4>📌 When to Use What</h4>
<ul><li><code class="il">rem</code> — font sizes (scales with user preferences)</li>
<li><code class="il">px</code> — borders, shadows, small fixed values</li>
<li><code class="il">%</code> — widths relative to parent</li>
<li><code class="il">vw/vh</code> — viewport-relative (hero sections, full-screen)</li>
<li><code class="il">clamp()</code> — fluid typography without media queries</li></ul></div>

<h3>Hiding Elements</h3>
<div class="ce"><pre>display: none;       /* gone — no space taken */
visibility: hidden;  /* invisible — space remains */
opacity: 0;          /* invisible — space remains, STILL CLICKABLE! */</pre></div>

<h3>Overflow</h3>
<div class="ce"><pre>overflow: visible;   /* default — content spills out */
overflow: hidden;    /* clips anything outside the box */
overflow: auto;      /* scrollbar only when needed ← use this */
overflow-x: auto;    /* horizontal scrollbar only */</pre></div>
<div class="itip"><strong>🏢 Interview:</strong> "What's the difference between display:none and visibility:hidden?" — display:none removes the element completely (no space). visibility:hidden makes it invisible but the space remains in the layout.</div>
</div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try Display Types</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">display.html</span><button class="rbtn" onclick="runHTML('dsp')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-dsp"><div style="font-family:sans-serif;padding:10px">
  <h3 style="color:#a777e3;margin-bottom:12px">Block Elements</h3>
  <div style="background:#ff6b6b20;padding:12px;margin:4px 0;border-radius:8px;border:1px dashed #ff6b6b">Block: full width</div>
  <div style="background:#ff6b6b20;padding:12px;margin:4px 0;border-radius:8px;border:1px dashed #ff6b6b">Block: new line</div>

  <h3 style="color:#a777e3;margin:16px 0 12px">Inline Elements</h3>
  <span style="background:#667eea20;padding:6px 10px;border-radius:6px;border:1px dashed #667eea">Inline</span>
  <span style="background:#667eea20;padding:6px 10px;border-radius:6px;border:1px dashed #667eea">Same line</span>
  <span style="background:#667eea20;padding:6px 10px;border-radius:6px;border:1px dashed #667eea">No width/height</span>

  <h3 style="color:#a777e3;margin:16px 0 12px">Inline-Block</h3>
  <div style="display:inline-block;width:100px;height:60px;background:#51cf6630;margin:4px;border-radius:8px;border:1px dashed #51cf66;text-align:center;line-height:60px;font-size:13px">100×60</div>
  <div style="display:inline-block;width:120px;height:60px;background:#51cf6630;margin:4px;border-radius:8px;border:1px dashed #51cf66;text-align:center;line-height:60px;font-size:13px">120×60</div>
</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-dsp"></div></div></div></div>
</div>`}]},{id:`css-flexbox`,cat:`css`,icon:`📐`,title:`Flexbox Layout`,time:`50 min`,desc:`One-dimensional layouts — navbars, centering, card rows. justify-content, align-items, flex-grow/shrink/basis.`,sections:[{tab:`📖 Container`,html:`<div class="ls"><h2>📐 Flexbox — Container Properties</h2>
<p>Flexbox is a <strong>one-dimensional</strong> layout system — it arranges items in a single row or column. It's the most-used layout method in React and modern CSS. You'll use it for navbars, card rows, centering, form layouts, and more.</p>

<h3>Activating Flexbox</h3>
<div class="ce"><pre>.container {
  display: flex;           /* activates flex on children */
  flex-direction: row;     /* horizontal (default) */
  flex-direction: column;  /* vertical */
  flex-wrap: wrap;         /* allow wrapping to next line */
  gap: 16px;               /* space between items */
}</pre></div>

<h3>Main Axis Alignment (justify-content)</h3>
<div class="ce"><pre>justify-content: flex-start;     /* packed to start ← default */
justify-content: center;         /* centered */
justify-content: flex-end;       /* packed to end */
justify-content: space-between;  /* first/last at edges, equal gaps */
justify-content: space-evenly;   /* equal gaps everywhere */</pre></div>

<h3>Cross Axis Alignment (align-items)</h3>
<div class="ce"><pre>align-items: stretch;    /* fill full height (default) */
align-items: center;     /* vertically centered */
align-items: flex-start; /* top-aligned */
align-items: flex-end;   /* bottom-aligned */
align-items: baseline;   /* text baselines align */</pre></div>
</div>`},{tab:`📦 Children`,html:`<div class="ls"><h2>📦 Flex Item Properties</h2>
<div class="ce"><pre>.item {
  flex: 1;             /* grow to fill space equally */
  flex-grow: 2;        /* grow 2x more than flex:1 siblings */
  flex-shrink: 0;      /* don't shrink below natural size */
  flex-basis: 200px;   /* starting width before grow/shrink */
  align-self: center;  /* override parent's align-items */
  order: -1;           /* move to front (default: 0) */
}

/* flex shorthand: grow shrink basis */
flex: 1;          /* = flex: 1 1 0%  (grow equally) */
flex: 0 0 200px;  /* fixed 200px, no grow, no shrink */
flex: 2 1 auto;   /* grow 2x, can shrink, start at content width */</pre></div>

<div class="kbox"><h4>📌 Common Patterns</h4>
<ul><li><code class="il">flex: 1</code> on all items = equal widths</li>
<li><code class="il">flex-shrink: 0</code> = prevent item from being squished</li>
<li><code class="il">margin-left: auto</code> = push item to the right (like float)</li></ul></div>
<div class="itip"><strong>🏢 Interview:</strong> "Explain flex: 1" — shorthand for flex-grow:1 flex-shrink:1 flex-basis:0%. Item will grow to fill available space equally with siblings.</div>
</div>`},{tab:`🎯 Visual`,html:`<div class="ls"><h2>🎯 Flexbox Visual Guide</h2>
<div class="viz"><div class="viz-title">📐 justify-content (Main Axis)</div>
<div style="font-family:sans-serif;font-size:.82rem">
<div style="margin-bottom:8px"><span style="font-weight:bold;color:#667eea">flex-start:</span><div style="display:flex;justify-content:flex-start;gap:4px;background:#f0f0f0;padding:6px;border-radius:6px;margin-top:4px"><div style="background:#667eea;color:#fff;padding:4px 14px;border-radius:4px">A</div><div style="background:#667eea;color:#fff;padding:4px 14px;border-radius:4px">B</div><div style="background:#667eea;color:#fff;padding:4px 14px;border-radius:4px">C</div></div></div>
<div style="margin-bottom:8px"><span style="font-weight:bold;color:#a777e3">center:</span><div style="display:flex;justify-content:center;gap:4px;background:#f0f0f0;padding:6px;border-radius:6px;margin-top:4px"><div style="background:#a777e3;color:#fff;padding:4px 14px;border-radius:4px">A</div><div style="background:#a777e3;color:#fff;padding:4px 14px;border-radius:4px">B</div><div style="background:#a777e3;color:#fff;padding:4px 14px;border-radius:4px">C</div></div></div>
<div style="margin-bottom:8px"><span style="font-weight:bold;color:#ff6b6b">space-between:</span><div style="display:flex;justify-content:space-between;background:#f0f0f0;padding:6px;border-radius:6px;margin-top:4px"><div style="background:#ff6b6b;color:#fff;padding:4px 14px;border-radius:4px">A</div><div style="background:#ff6b6b;color:#fff;padding:4px 14px;border-radius:4px">B</div><div style="background:#ff6b6b;color:#fff;padding:4px 14px;border-radius:4px">C</div></div></div>
<div><span style="font-weight:bold;color:#51cf66">space-evenly:</span><div style="display:flex;justify-content:space-evenly;background:#f0f0f0;padding:6px;border-radius:6px;margin-top:4px"><div style="background:#51cf66;color:#fff;padding:4px 14px;border-radius:4px">A</div><div style="background:#51cf66;color:#fff;padding:4px 14px;border-radius:4px">B</div><div style="background:#51cf66;color:#fff;padding:4px 14px;border-radius:4px">C</div></div></div>
</div></div>

<div class="viz"><div class="viz-title">↕️ align-items (Cross Axis)</div>
<div style="font-family:sans-serif;font-size:.82rem;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
<div><span style="font-weight:bold;color:#667eea">stretch</span><div style="display:flex;align-items:stretch;height:80px;background:#f0f0f0;padding:4px;border-radius:6px;gap:4px;margin-top:4px"><div style="background:#667eea;color:#fff;padding:4px 8px;border-radius:4px;font-size:.75rem">A</div><div style="background:#667eea;color:#fff;padding:4px 8px;border-radius:4px;font-size:.75rem">B</div></div></div>
<div><span style="font-weight:bold;color:#a777e3">center</span><div style="display:flex;align-items:center;height:80px;background:#f0f0f0;padding:4px;border-radius:6px;gap:4px;margin-top:4px"><div style="background:#a777e3;color:#fff;padding:4px 8px;border-radius:4px;font-size:.75rem">A</div><div style="background:#a777e3;color:#fff;padding:4px 8px;border-radius:4px;font-size:.75rem">B</div></div></div>
<div><span style="font-weight:bold;color:#ff6b6b">flex-end</span><div style="display:flex;align-items:flex-end;height:80px;background:#f0f0f0;padding:4px;border-radius:6px;gap:4px;margin-top:4px"><div style="background:#ff6b6b;color:#fff;padding:4px 8px;border-radius:4px;font-size:.75rem">A</div><div style="background:#ff6b6b;color:#fff;padding:4px 8px;border-radius:4px;font-size:.75rem">B</div></div></div>
</div></div>
</div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Flexbox Playground</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">flexbox.html</span><button class="rbtn" onclick="runHTML('flx')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-flx"><style>
.box { padding: 14px 24px; border-radius: 10px; color: white; font-weight: bold; text-align: center; font-family: sans-serif; }
</style>
<h3 style="font-family:sans-serif;margin-bottom:8px">🧭 Navbar (space-between)</h3>
<div style="display:flex;justify-content:space-between;align-items:center;background:#2d3436;padding:12px 18px;border-radius:10px;margin-bottom:16px">
  <span style="color:white;font-weight:bold;font-size:18px;font-family:sans-serif">🚀 Logo</span>
  <div style="display:flex;gap:14px">
    <a href="#" style="color:#4ecdc4;text-decoration:none;font-family:sans-serif">Home</a>
    <a href="#" style="color:#4ecdc4;text-decoration:none;font-family:sans-serif">About</a>
  </div>
</div>

<h3 style="font-family:sans-serif;margin-bottom:8px">🃏 Equal Cards (flex: 1)</h3>
<div style="display:flex;gap:10px;flex-wrap:wrap">
  <div class="box" style="background:#ff6b6b;flex:1;min-width:100px">Card 1</div>
  <div class="box" style="background:#a777e3;flex:1;min-width:100px">Card 2</div>
  <div class="box" style="background:#4ecdc4;flex:1;min-width:100px">Card 3</div>
</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-flx"></div></div></div></div>
</div>`}]},{id:`css-grid`,cat:`css`,icon:`🔲`,title:`CSS Grid`,time:`45 min`,desc:`Two-dimensional layouts — dashboards, galleries. grid-template-columns, fr, auto-fill, span.`,sections:[{tab:`📖 Explain`,html:`<div class="ls"><h2>🔲 CSS Grid</h2>
<p>Grid is a <strong>two-dimensional</strong> layout system — it handles rows AND columns simultaneously. While Flexbox is great for one-direction layouts (a navbar, a card row), Grid excels at full page layouts, dashboards, and galleries.</p>

<h3>Basic Grid</h3>
<div class="ce"><pre>.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;   /* 3 equal columns */
  grid-template-columns: 250px 1fr;     /* sidebar + fluid */
  grid-template-columns: repeat(3, 1fr); /* shorthand for 3 equal */
  gap: 20px;                             /* space between cells */
}

/* fr unit: 1fr 2fr = first gets 1/3, second gets 2/3 */</pre></div>

<h3>Spanning Cells</h3>
<div class="ce"><pre>.header { grid-column: span 2; }  /* spans 2 columns */
.sidebar { grid-row: span 3; }    /* spans 3 rows */
.full { grid-column: 1 / -1; }    /* spans ALL columns */</pre></div>

<h3>Auto-fill / auto-fit (Responsive!)</h3>
<div class="ce"><pre>/* Automatically creates as many 250px columns as will fit */
grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));

/* auto-fit: same but collapses empty tracks */
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));</pre></div>
</div>`},{tab:`🎯 Visual`,html:`<div class="ls"><h2>🎯 Grid vs Flexbox</h2>
<div class="viz"><div class="viz-title">⚖️ When to Use Which</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-family:sans-serif;font-size:.85rem">
<div style="background:#667eea10;border:2px solid #667eea;border-radius:12px;padding:16px">
<strong style="color:#667eea;font-size:1rem">📐 Flexbox</strong>
<p style="margin:8px 0 0;color:#666">One direction at a time</p>
<ul style="margin:8px 0 0;padding-left:16px;color:#555;font-size:.82rem">
<li>Navbars</li><li>Card rows</li><li>Centering</li><li>Button groups</li>
</ul>
</div>
<div style="background:#a777e310;border:2px solid #a777e3;border-radius:12px;padding:16px">
<strong style="color:#a777e3;font-size:1rem">🔲 Grid</strong>
<p style="margin:8px 0 0;color:#666">Rows AND columns together</p>
<ul style="margin:8px 0 0;padding-left:16px;color:#555;font-size:.82rem">
<li>Page layouts</li><li>Dashboards</li><li>Image galleries</li><li>Complex forms</li>
</ul>
</div>
</div></div>
<div class="kbox"><h4>📌 In Practice</h4><p>Most real layouts use <strong>both</strong> — Grid for the page structure, Flexbox for components inside grid cells. They complement each other.</p></div>
</div>`},{tab:`🎭 Demo`,html:`<div class="ls"><h2>🎭 Dashboard Layout</h2>
<div class="ldemo"><div class="ldemo-tag">Grid Dashboard</div>
<div style="display:grid;grid-template-columns:140px 1fr 1fr;gap:8px;font-family:sans-serif;font-size:.85rem">
<div style="grid-row:span 3;background:#2d3436;color:#fff;padding:16px;border-radius:10px"><strong>📊 Sidebar</strong><p style="color:#aaa;font-size:.78rem;margin-top:6px">grid-row: span 3</p></div>
<div style="grid-column:span 2;background:#667eea15;border:2px solid #667eea;border-radius:10px;padding:14px"><strong>📈 Revenue Chart</strong><span style="color:#888;font-size:.78rem"> — grid-column: span 2</span></div>
<div style="background:#51cf6615;border:2px solid #51cf66;border-radius:10px;padding:14px"><strong>👥 Users</strong><div style="font-size:1.5rem;font-weight:bold;color:#51cf66;margin-top:4px">1,234</div></div>
<div style="background:#a777e315;border:2px solid #a777e3;border-radius:10px;padding:14px"><strong>💰 Sales</strong><div style="font-size:1.5rem;font-weight:bold;color:#a777e3;margin-top:4px">$48K</div></div>
</div></div>
</div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Build a Grid</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">grid.html</span><button class="rbtn" onclick="runHTML('grd')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-grd"><style>
.grid { display: grid; grid-template-columns: 150px 1fr 1fr; gap: 10px; font-family: sans-serif; font-size: 14px; }
.grid > div { padding: 16px; border-radius: 10px; }
.sidebar { grid-row: span 3; background: #2d3436; color: white; }
.wide { grid-column: span 2; }
</style>
<div class="grid">
  <div class="sidebar"><h3>📊 Nav</h3><p style="color:#aaa;margin-top:6px;font-size:12px">Spans 3 rows</p></div>
  <div class="wide" style="background:#ff6b6b15;border:2px solid #ff6b6b"><h3>📈 Chart</h3></div>
  <div style="background:#51cf6615;border:2px solid #51cf66"><h3>👥 1,234</h3></div>
  <div style="background:#a777e315;border:2px solid #a777e3"><h3>💰 $48K</h3></div>
</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-grd"></div></div></div></div>
<div class="itip"><strong>🏢 Interview:</strong> "When would you use Grid vs Flexbox?" — Grid for 2D layouts (dashboards, page structure). Flexbox for 1D (navbar, card row). Real projects use both together.</div></div>`}]},{id:`css-position`,cat:`css`,icon:`📍`,title:`Positioning & z-index`,time:`40 min`,desc:`static, relative, absolute, fixed, sticky. Z-index stacking context. The badge-on-card pattern.`,sections:[{tab:`📖 Explain`,html:`<div class="ls"><h2>📍 CSS Positioning</h2>
<p>The <code class="il">position</code> property controls how an element is placed in the document. It's one of the most important CSS concepts — used for sticky headers, dropdown menus, tooltips, modals, and floating elements.</p>

<h3>static (default)</h3>
<p>Normal document flow. <code class="il">top</code>, <code class="il">right</code>, <code class="il">bottom</code>, <code class="il">left</code> have <strong>no effect</strong>. Every element is static by default.</p>

<h3>relative</h3>
<p>Element stays in normal flow but can be <strong>offset</strong> from its original position. The space it originally occupied is preserved. Also creates a <strong>positioning context</strong> for absolute children.</p>
<div class="ce"><pre>.box { position: relative; top: 10px; left: 20px; }
/* Moves 10px down and 20px right from where it would normally be */</pre></div>

<h3>absolute</h3>
<p>Element is <strong>removed from normal flow</strong> — other elements act as if it doesn't exist. Positions relative to the nearest ancestor that has <code class="il">position: relative</code> (or absolute/fixed). If none found, positions relative to the document body.</p>
<div class="ce"><pre>.parent { position: relative; }  /* creates the reference frame */
.badge  { position: absolute; top: -8px; right: -8px; }  /* floats to corner */</pre></div>

<h3>fixed</h3>
<p>Positions relative to the <strong>viewport</strong> (browser window). Stays in place even when you scroll. Used for sticky navbars, floating buttons, chat widgets.</p>
<div class="ce"><pre>.navbar { position: fixed; top: 0; left: 0; right: 0; z-index: 100; }</pre></div>

<h3>sticky</h3>
<p>A hybrid: behaves like <code class="il">relative</code> until you scroll past a threshold, then becomes <code class="il">fixed</code>. Used for sticky table headers, sidebar navigation.</p>
<div class="ce"><pre>.header { position: sticky; top: 0; }  /* sticks when scrolled to top */</pre></div>
</div>`},{tab:`🎯 Visual`,html:`<div class="ls"><h2>🎯 Position Comparison</h2>
<div class="viz"><div class="viz-title">📊 The 5 Position Values</div>
<div style="font-family:sans-serif;font-size:.85rem">
<table style="width:100%;border-collapse:collapse">
<thead><tr style="background:#667eea;color:#fff">
<th style="padding:10px 14px;text-align:left">Value</th>
<th style="padding:10px 14px;text-align:left">Flow</th>
<th style="padding:10px 14px;text-align:left">Relative To</th>
<th style="padding:10px 14px;text-align:left">Use Case</th>
</tr></thead>
<tbody>
<tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px"><strong>static</strong></td><td style="padding:10px 14px">Normal</td><td style="padding:10px 14px">N/A</td><td style="padding:10px 14px">Default</td></tr>
<tr style="border-bottom:1px solid #eee;background:#f8f9fa"><td style="padding:10px 14px"><strong>relative</strong></td><td style="padding:10px 14px">Normal (offset)</td><td style="padding:10px 14px">Its own position</td><td style="padding:10px 14px">Context for absolute</td></tr>
<tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px"><strong>absolute</strong></td><td style="padding:10px 14px">Removed</td><td style="padding:10px 14px">Nearest positioned ancestor</td><td style="padding:10px 14px">Badges, tooltips</td></tr>
<tr style="border-bottom:1px solid #eee;background:#f8f9fa"><td style="padding:10px 14px"><strong>fixed</strong></td><td style="padding:10px 14px">Removed</td><td style="padding:10px 14px">Viewport</td><td style="padding:10px 14px">Sticky navbars</td></tr>
<tr><td style="padding:10px 14px"><strong>sticky</strong></td><td style="padding:10px 14px">Normal → Fixed</td><td style="padding:10px 14px">Scroll container</td><td style="padding:10px 14px">Sticky headers</td></tr>
</tbody></table>
</div></div>

<h3>z-index Stacking</h3>
<p><code class="il">z-index</code> controls which positioned element appears on top. Higher number = on top. Only works on positioned elements (not static).</p>
<div class="ce"><pre>.modal   { z-index: 100; }  /* on top */
.overlay { z-index: 99;  }  /* behind modal */
.tooltip { z-index: 50;  }  /* behind overlay */</pre></div>
<div class="kbox"><h4>📌 Key Pattern</h4><p>Parent = <code class="il">relative</code>, Child = <code class="il">absolute</code>. This is the pattern for: notification badges, dropdown menus, tooltips, image overlays, close buttons on modals.</p></div>
</div>`},{tab:`🎭 Demo`,html:`<div class="ls"><h2>🎭 Live Demo</h2>
<div class="ldemo"><div class="ldemo-tag">Badge on Card (absolute + relative)</div>
<div style="font-family:sans-serif">
<div style="position:relative;background:#f8f9fa;padding:24px;border-radius:14px;max-width:300px;box-shadow:0 4px 15px rgba(0,0,0,.1)">
<div style="position:absolute;top:-10px;right:-10px;background:#ff6b6b;color:#fff;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:14px;box-shadow:0 2px 8px rgba(255,107,107,.4)">3</div>
<h4 style="margin:0 0 8px;color:#2d3436">Product Card</h4>
<p style="color:#666;font-size:14px;margin:0 0 12px">The red "3" badge uses <strong>position: absolute</strong> to float outside. The card uses <strong>position: relative</strong> as the reference.</p>
<button style="padding:8px 20px;background:#a777e3;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer">Add to Cart</button>
</div>
</div></div>

<div class="ldemo"><div class="ldemo-tag">Sticky Header (scroll me!)</div>
<div style="max-height:180px;overflow-y:auto;border:2px solid #ddd;border-radius:12px;font-family:sans-serif">
<div style="position:sticky;top:0;background:#667eea;color:#fff;padding:12px 16px;font-weight:bold;z-index:10;font-size:.95rem">📌 I'm sticky! Scroll down ↓</div>
<div style="padding:16px;line-height:2;font-size:14px;color:#555">
<p>Paragraph 1 — scroll to see the sticky header stay at the top.</p>
<p>Paragraph 2 — the header uses position: sticky with top: 0.</p>
<p>Paragraph 3 — unlike fixed, sticky respects its parent container.</p>
<p>Paragraph 4 — used for table headers, sidebar nav, section headers.</p>
<p>Paragraph 5 — last one. Header is still stuck at the top!</p>
</div></div></div>
<div class="itip"><strong>🏢 Interview:</strong> "What's the difference between absolute and fixed?" — Absolute positions relative to the nearest positioned ancestor. Fixed positions relative to the viewport and stays on scroll.</div>
</div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try Positioning</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">position.html</span><button class="rbtn" onclick="runHTML('pos')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-pos"><div style="font-family:sans-serif">
  <h3 style="margin-bottom:12px;color:#a777e3">Badge on Card</h3>
  <div style="position:relative;background:#f0f0f0;padding:24px;border-radius:14px;max-width:280px">
    <div style="position:absolute;top:-10px;right:-10px;background:#ff6b6b;color:white;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:14px">5</div>
    <h4>Notifications</h4>
    <p style="color:#666;font-size:14px;margin-top:6px">The badge floats using absolute positioning.</p>
  </div>

  <h3 style="margin:24px 0 12px;color:#a777e3">Sticky (scroll me!)</h3>
  <div style="max-height:150px;overflow-y:auto;border:2px solid #ddd;border-radius:10px">
    <div style="position:sticky;top:0;background:#667eea;color:white;padding:10px 14px;font-weight:bold">📌 Sticky Header</div>
    <div style="padding:14px;line-height:2;font-size:14px">
      <p>Line 1 — scroll down</p>
      <p>Line 2 — header stays</p>
      <p>Line 3 — still there</p>
      <p>Line 4 — magic!</p>
    </div>
  </div>
</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-pos"></div></div></div></div>
</div>`}]},{id:`css-responsive`,cat:`css`,icon:`📱`,title:`Media Queries & Responsive`,time:`35 min`,desc:`@media queries, breakpoints, mobile-first vs desktop-first, responsive patterns.`,sections:[{tab:`📖 Explain`,html:`<div class="ls"><h2>📱 Responsive Design</h2>
<p>Responsive design means making your website look great on <strong>every screen size</strong> — from mobile phones (320px) to ultrawide monitors (2560px+). This is done using <strong>media queries</strong>, which apply CSS rules only when certain conditions are met.</p>

<h3>Mobile-First vs Desktop-First</h3>
<p><strong>Mobile-first</strong> (recommended): Write styles for mobile by default, then add <code class="il">min-width</code> queries for larger screens. This results in smaller CSS for mobile users — who are the majority.</p>
<div class="ce"><pre>/* Mobile styles (default) */
.grid { grid-template-columns: 1fr; }

/* Tablet and up */
@media (min-width: 768px) {
  .grid { grid-template-columns: 1fr 1fr; }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}</pre></div>

<p><strong>Desktop-first</strong>: Write desktop styles by default, use <code class="il">max-width</code> queries to shrink for smaller screens.</p>
<div class="ce"><pre>/* Desktop default */
.sidebar { width: 300px; display: block; }

@media (max-width: 768px) {
  .sidebar { display: none; }  /* hide on mobile */
}</pre></div>

<h3>Common Breakpoints</h3>
<div class="ce"><pre>480px  — Small phones
768px  — Tablets / large phones
1024px — Laptops
1280px — Desktops
1536px — Large screens</pre></div>
</div>`},{tab:`🎯 Visual`,html:`<div class="ls"><h2>🎯 Responsive Patterns</h2>
<div class="viz"><div class="viz-title">📊 Layout Changes at Breakpoints</div>
<div style="font-family:sans-serif;font-size:.85rem">
<div style="margin-bottom:12px"><strong style="color:#ff6b6b">📱 Mobile (&lt;768px)</strong><div style="display:grid;grid-template-columns:1fr;gap:4px;margin-top:6px"><div style="background:#ff6b6b20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Full Width</div><div style="background:#ff6b6b20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Full Width</div><div style="background:#ff6b6b20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Full Width</div></div></div>
<div style="margin-bottom:12px"><strong style="color:#667eea">💻 Tablet (768-1024px)</strong><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px"><div style="background:#667eea20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Half</div><div style="background:#667eea20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Half</div><div style="background:#667eea20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Half</div><div style="background:#667eea20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Half</div></div></div>
<div><strong style="color:#51cf66">🖥️ Desktop (&gt;1024px)</strong><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;margin-top:6px"><div style="background:#51cf6620;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Third</div><div style="background:#51cf6620;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Third</div><div style="background:#51cf6620;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Third</div></div></div>
</div></div>
<div class="kbox"><h4>📌 Key Rules</h4>
<ul><li>Mobile-first = <code class="il">min-width</code> queries (recommended)</li>
<li>Desktop-first = <code class="il">max-width</code> queries</li>
<li>Always include <code class="il">&lt;meta name="viewport"&gt;</code> tag</li>
<li>Use relative units (%, rem, vw) for fluid layouts</li></ul></div>
<div class="itip"><strong>🏢 Interview:</strong> "What is mobile-first design?" — Writing CSS for the smallest screen first, then using min-width media queries to progressively enhance for larger screens. Benefits: smaller CSS for mobile, forces content prioritization.</div>
</div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try Responsive</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">responsive.html</span><button class="rbtn" onclick="runHTML('rsp')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-rsp"><style>
  .cards { display: grid; gap: 10px; font-family: sans-serif; }
  .cards .card { background: #667eea; color: white; padding: 20px; border-radius: 12px; text-align: center; font-weight: bold; }
  
  /* Try resizing the output window! */
  .cards { grid-template-columns: 1fr; }
  
  @media (min-width: 400px) {
    .cards { grid-template-columns: 1fr 1fr; }
  }
</style>
<div class="cards">
  <div class="card">Card 1</div>
  <div class="card" style="background:#a777e3">Card 2</div>
  <div class="card" style="background:#4ecdc4">Card 3</div>
  <div class="card" style="background:#ff6b6b">Card 4</div>
</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-rsp"></div></div></div></div>
</div>`}]},{id:`css-vars`,cat:`css`,icon:`🎨`,title:`CSS Variables & Theming`,time:`25 min`,desc:`Custom properties for reusable colors, spacing, fonts. Dark mode theming.`,sections:[{tab:`📖 Explain`,html:`<div class="ls"><h2>🎨 CSS Variables</h2>
<p>CSS Variables (Custom Properties) let you store reusable values — colors, spacing, fonts — in one place and reference them everywhere. When the value changes, every element using it updates automatically. This is the foundation of <strong>design systems and theming</strong>.</p>

<h3>Defining & Using</h3>
<div class="ce"><pre>:root {
  --primary: #a777e3;
  --secondary: #4ecdc4;
  --radius: 12px;
  --spacing: 16px;
}

.btn {
  background: var(--primary);
  border-radius: var(--radius);
  padding: var(--spacing);
}

/* Fallback if not defined */
color: var(--text-color, #333);</pre></div>

<h3>Theming via Overrides</h3>
<div class="ce"><pre>:root { --bg: #fff; --text: #333; }

.dark-theme {
  --bg: #1a1a2e;
  --text: #e0e0e0;
}
/* Same CSS rules, different look! */</pre></div>

<h3>Dynamic via JavaScript</h3>
<div class="ce"><pre>document.documentElement.style.setProperty('--primary', '#ff6b6b');</pre></div>
</div>`},{tab:`🎯 Visual`,html:`<div class="ls"><h2>🎯 How Variables Flow</h2>
<div class="viz"><div class="viz-title">🔍 Variable Cascade</div>
<div style="font-family:sans-serif;font-size:.85rem">
<div style="background:#667eea15;border:2px solid #667eea;border-radius:12px;padding:14px">
<strong style="color:#667eea">:root (global scope)</strong><br>
<code style="font-size:.8rem">--primary: #a777e3; --radius: 12px;</code>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
<div style="background:#a777e315;border:2px solid #a777e3;border-radius:8px;padding:10px">
<strong style="color:#a777e3">.light-theme</strong><br>
<code style="font-size:.78rem">--bg: #fff; --text: #333;</code>
</div>
<div style="background:#2d343615;border:2px solid #2d3436;border-radius:8px;padding:10px">
<strong style="color:#2d3436">.dark-theme</strong><br>
<code style="font-size:.78rem">--bg: #1a1a2e; --text: #eee;</code><br>
<span style="font-size:.75rem;color:#888">Overrides the parent values!</span>
</div>
</div>
</div></div></div>
<div class="kbox"><h4>📌 Key Points</h4>
<ul><li>Define on <code class="il">:root</code> for global access</li>
<li>Override in child selectors for scoped themes</li>
<li><code class="il">var(--name, fallback)</code> provides a default</li>
<li>Change via JS: <code class="il">el.style.setProperty('--x', val)</code></li></ul></div>
<div class="itip"><strong>⚛️ React:</strong> CSS vars are perfect for dynamic theming. Set inline: <code class="il">style={{"--progress": pct+"%"}}</code></div>
</div>`},{tab:`🎭 Demo`,html:`<div class="ls"><h2>🎭 Theme Switcher</h2>
<div class="ldemo"><div class="ldemo-tag">Click to Change Theme</div>
<div style="font-family:sans-serif;font-size:.9rem">
<div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">
<button onclick="document.getElementById('tv').style.setProperty('--c','#a777e3');document.getElementById('tv').style.setProperty('--bg','#2d3436')" style="padding:8px 16px;background:#a777e3;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer">💜 Purple</button>
<button onclick="document.getElementById('tv').style.setProperty('--c','#ff6b6b');document.getElementById('tv').style.setProperty('--bg','#3d1f1f')" style="padding:8px 16px;background:#ff6b6b;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer">❤️ Red</button>
<button onclick="document.getElementById('tv').style.setProperty('--c','#4ecdc4');document.getElementById('tv').style.setProperty('--bg','#1a3a38')" style="padding:8px 16px;background:#4ecdc4;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer">💚 Teal</button>
</div>
<div id="tv" style="--c:#a777e3;--bg:#2d3436;background:var(--bg);color:#fff;padding:24px;border-radius:14px;border:3px solid var(--c);transition:all .3s">
<h3 style="margin:0 0 8px">Dynamic Theming</h3>
<p style="opacity:.8;margin:0 0 14px;font-size:.88rem">Click buttons above — only 2 CSS variables change, the entire card updates!</p>
<button style="background:var(--c);color:#fff;border:none;padding:10px 24px;border-radius:10px;font-weight:bold;cursor:pointer;transition:.3s">var(--c) Button</button>
</div></div></div>
</div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try Variables</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">variables.html</span><button class="rbtn" onclick="runHTML('var')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-var"><style>
.theme {
  --accent: #a777e3;
  --bg: #f8f9fa;
  --text: #333;
  --radius: 12px;
  font-family: sans-serif;
  background: var(--bg);
  color: var(--text);
  padding: 20px;
  border-radius: var(--radius);
}
.theme h3 { color: var(--accent); }
.theme .btn {
  background: var(--accent);
  color: white; border: none;
  padding: 10px 20px;
  border-radius: var(--radius);
  font-weight: bold; cursor: pointer;
}
</style>
<div class="theme">
  <h3>🎨 Themed Card</h3>
  <p>Change --accent in the CSS above to see everything update!</p>
  <button class="btn">Themed Button</button>
</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-var"></div></div></div></div>
</div>`}]},{id:`css-transitions`,cat:`css`,icon:`✨`,title:`Transitions & Animations`,time:`35 min`,desc:`Smooth hover effects, @keyframes, transform. Performance: only animate transform & opacity.`,sections:[{tab:`📖 Explain`,html:`<div class="ls"><h2>✨ Transitions & Animations</h2>
<p>Transitions smoothly animate property changes over time. Instead of an element snapping from one style to another, it <strong>glides</strong> between states. Animations go further — they can run multiple steps, loop, and play without user interaction.</p>

<h3>Transitions — Smooth State Changes</h3>
<div class="ce"><pre>.btn {
  background: #667eea;
  transform: scale(1);
  transition: all 0.3s ease;
  /* property | duration | timing-function */
  /* timing: ease, linear, ease-in, ease-out, ease-in-out */
}

.btn:hover {
  background: #5a3fb5;
  transform: scale(1.05);
  /* Smoothly interpolates between both states over 0.3s */
}</pre></div>

<h3>@keyframes — Multi-Step Animations</h3>
<div class="ce"><pre>@keyframes slideIn {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.1); }
}

.card { animation: slideIn 0.5s ease forwards; }
.heart { animation: pulse 1.5s ease infinite; }</pre></div>

<h3>Transform Functions</h3>
<div class="ce"><pre>transform: translateX(20px);    /* move horizontally */
transform: translateY(-10px);   /* move vertically */
transform: scale(1.1);          /* grow 10% */
transform: rotate(45deg);       /* rotate */
transform: scale(1.05) rotate(2deg);  /* combine! */</pre></div>
</div>`},{tab:`🎭 Demo`,html:`<div class="ls"><h2>🎭 Animation Gallery</h2>
<div class="ldemo"><div class="ldemo-tag">Hover & Watch</div>
<div style="text-align:center;padding:12px;font-family:sans-serif">
<style>
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.anim-box{display:inline-block;padding:16px 28px;border-radius:12px;color:#fff;font-weight:bold;font-size:15px;margin:6px}
.hover-demo{background:#a777e3;transition:all .3s;cursor:pointer;display:inline-block;padding:16px 28px;border-radius:12px;color:#fff;font-weight:bold;font-size:15px;margin:6px}
.hover-demo:hover{transform:scale(1.15) rotate(3deg);box-shadow:0 8px 25px rgba(167,119,227,.4);border-radius:18px}
</style>
<div class="anim-box" style="background:#ff6b6b;animation:bounce 1s ease infinite">🏀 Bounce</div>
<div class="anim-box" style="background:#4ecdc4;animation:pulse 1.5s ease infinite">💓 Pulse</div>
<div class="anim-box" style="background:#667eea;animation:spin 2s linear infinite">🔄 Spin</div>
<div class="anim-box" style="background:#51cf66;animation:shake .5s ease infinite">📳 Shake</div>
<div style="margin-top:14px"><div class="hover-demo">🖱️ Hover Me!</div></div>
</div></div>
<div class="kbox"><h4>⚡ Performance Rule</h4><p>Only animate <code class="il">transform</code> and <code class="il">opacity</code> — these use the GPU compositor and are very fast. Animating <code class="il">width</code>, <code class="il">height</code>, <code class="il">margin</code>, <code class="il">padding</code> causes expensive layout recalculations.</p></div>
<div class="itip"><strong>🏢 Interview:</strong> "How do you optimize CSS animations?" — Only animate transform and opacity. Use will-change for complex animations. Avoid layout-triggering properties. Use requestAnimationFrame for JS animations.</div>
</div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try Animations</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">animate.html</span><button class="rbtn" onclick="runHTML('ani')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-ani"><style>
@keyframes fadeSlide {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.card {
  background: white;
  padding: 20px;
  border-radius: 14px;
  box-shadow: 0 4px 15px rgba(0,0,0,.1);
  margin: 10px 0;
  font-family: sans-serif;
  animation: fadeSlide 0.5s ease forwards;
  opacity: 0;
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}
.card:nth-child(2) { animation-delay: 0.2s; }
.card:nth-child(3) { animation-delay: 0.4s; }
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0,0,0,.15);
}
</style>
<div class="card"><strong>🎯 Card 1</strong> — Fades in first</div>
<div class="card"><strong>🎨 Card 2</strong> — Fades in with delay</div>
<div class="card"><strong>⚡ Card 3</strong> — Fades in last. Hover me!</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-ani"></div></div></div></div>
</div>`}]},{id:`css-pseudo`,cat:`css`,icon:`🎭`,title:`Pseudo-elements & Pseudo-classes`,time:`25 min`,desc:`::before, ::after for decorative content. :hover, :focus, :nth-child for states.`,sections:[{tab:`📖 Elements`,html:`<div class="ls"><h2>🎭 Pseudo-elements (::before, ::after)</h2>
<p>Pseudo-elements insert <strong>virtual content</strong> before or after an element — without adding any extra HTML. They're used for decorative lines, badges, overlays, required asterisks, and visual enhancements.</p>

<h3>Required Asterisk</h3>
<div class="ce"><pre>.required::after {
  content: " *";
  color: red;
  font-weight: bold;
}</pre></div>

<h3>Decorative Underline</h3>
<div class="ce"><pre>.title::after {
  content: "";          /* REQUIRED — even if empty */
  display: block;       /* pseudo-elements are inline by default */
  width: 60px;
  height: 3px;
  background: #a777e3;
  margin-top: 8px;
  border-radius: 2px;
}</pre></div>

<h3>Image Overlay on Hover</h3>
<div class="ce"><pre>.card { position: relative; overflow: hidden; }
.card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0);
  transition: background 0.3s;
}
.card:hover::before {
  background: rgba(0, 0, 0, 0.3);  /* dark overlay appears */
}</pre></div>

<div class="kbox"><h4>⚠️ Rules</h4>
<ul><li><code class="il">content</code> property is <strong>required</strong> (even empty string "")</li>
<li>They are <strong>inline</strong> by default — add <code class="il">display: block</code> for width/height</li>
<li>Not in the DOM — JavaScript cannot select them</li>
<li>Use <code class="il">::</code> (double colon) for elements, <code class="il">:</code> (single) for classes</li></ul></div>
</div>`},{tab:`📌 Classes`,html:`<div class="ls"><h2>📌 Pseudo-classes</h2>
<p>Pseudo-classes select elements based on their <strong>state</strong> or <strong>position</strong> — no extra classes needed.</p>

<h3>State-based</h3>
<div class="ce"><pre>a:hover  { color: blue; }      /* mouse over */
a:active { color: red; }       /* being clicked */
input:focus { border-color: #a777e3; }  /* focused */
input:disabled { opacity: 0.5; }
input:checked + label { font-weight: bold; }
:is(h1, h2, h3) { color: purple; }  /* matches any */</pre></div>

<h3>Position-based</h3>
<div class="ce"><pre>li:first-child { font-weight: bold; }
li:last-child { border: none; }
li:nth-child(odd) { background: #f8f9fa; }   /* alternating */
li:nth-child(2n) { background: #eef; }       /* every 2nd */
li:nth-child(3n+1) { color: red; }           /* 1st, 4th, 7th... */
:not(.hidden) { display: block; }            /* everything except */</pre></div>
</div>`},{tab:`🎭 Demo`,html:`<div class="ls"><h2>🎭 Live Demo</h2>
<div class="ldemo"><div class="ldemo-tag">::after Decorative Underline</div>
<div style="font-family:sans-serif">
<style>.fancy-title{font-size:1.5rem;color:#a777e3;font-weight:bold;display:inline-block;position:relative;padding-bottom:10px}.fancy-title::after{content:'';position:absolute;bottom:0;left:0;width:60%;height:4px;background:linear-gradient(90deg,#a777e3,#4ecdc4);border-radius:2px}</style>
<div class="fancy-title">Decorative Heading</div>
<p style="margin-top:14px;color:#666;font-size:.9rem">The purple-teal gradient line below is created with <strong>::after</strong> — no extra HTML needed!</p>
</div></div>

<div class="ldemo"><div class="ldemo-tag">:nth-child Alternating Rows</div>
<style>.striped li{padding:10px 14px;font-family:sans-serif;font-size:.9rem;border-radius:6px;margin:3px 0}.striped li:nth-child(odd){background:#667eea15}.striped li:nth-child(even){background:#a777e315}.striped li:first-child{font-weight:bold;border-left:4px solid #ff6b6b}.striped li:last-child{font-style:italic;border-left:4px solid #51cf66}</style>
<ul class="striped" style="list-style:none;padding:0">
<li>🥇 First item (first-child)</li>
<li>🎯 Second (even)</li>
<li>✨ Third (odd)</li>
<li>🎨 Fourth (even)</li>
<li>🎭 Last item (last-child)</li>
</ul></div>
<div class="itip"><strong>🏢 Interview:</strong> "What is the difference between ::before and :hover?" — ::before/::after are pseudo-<strong>elements</strong> (create virtual content, use double colon). :hover/:focus are pseudo-<strong>classes</strong> (select by state, use single colon).</div>
</div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try Pseudo</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">pseudo.html</span><button class="rbtn" onclick="runHTML('pse')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-pse"><style>
.fancy { font-family: sans-serif; font-size: 1.5rem; color: #a777e3; font-weight: bold; display: inline-block; position: relative; padding-bottom: 10px; }
.fancy::after { content: ''; position: absolute; bottom: 0; left: 0; width: 60%; height: 4px; background: linear-gradient(90deg, #a777e3, #4ecdc4); border-radius: 2px; }

.req::after { content: ' *'; color: #ff6b6b; font-weight: bold; }

.items { list-style: none; padding: 0; font-family: sans-serif; }
.items li { padding: 10px 14px; margin: 3px 0; border-radius: 8px; }
.items li:nth-child(odd) { background: #667eea15; }
.items li:nth-child(even) { background: #a777e315; }
.items li:first-child { border-left: 4px solid #ff6b6b; font-weight: bold; }
.items li:hover { background: #51cf6630; cursor: pointer; }
</style>
<div class="fancy">Decorative Heading</div>
<p style="margin-top:16px;font-family:sans-serif"><span class="req">Required field</span></p>
<ul class="items" style="margin-top:16px">
  <li>First (first-child + bold)</li>
  <li>Second (even)</li>
  <li>Third (odd)</li>
  <li>Fourth (even) — hover me!</li>
</ul></textarea></div><div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-pse"></div></div></div></div></div>`}]}],Xn=[{id:`js-vars`,cat:`js`,icon:`📦`,title:`let, const & var`,time:`25 min`,desc:`Block scope vs function scope — why var is dangerous and const is your default choice.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>📦 Three Ways to Declare Variables</h2>
<p>JavaScript has three keywords for creating variables. Understanding the difference is one of the most common interview questions.</p>

<h3>const — Your Default Choice</h3>
<p><code class="il">const</code> means the variable <strong>cannot be reassigned</strong> after creation. This doesn't mean the value is frozen — objects and arrays can still be modified internally.</p>
<div class="ce"><pre><span class="kw">const</span> name = <span class="str">"Alice"</span>;
name = <span class="str">"Bob"</span>; <span class="cm">// ❌ TypeError: Assignment to constant variable</span>

<span class="cm">// BUT — objects/arrays CAN be modified!</span>
<span class="kw">const</span> user = { name: <span class="str">"Alice"</span> };
user.name = <span class="str">"Bob"</span>;  <span class="cm">// ✅ Fine — modifying property, not reassigning variable</span>
user = {};          <span class="cm">// ❌ Error — can't reassign the variable itself</span>

<span class="kw">const</span> arr = [<span class="num">1</span>, <span class="num">2</span>];
arr.<span class="fn">push</span>(<span class="num">3</span>);  <span class="cm">// ✅ Fine — [1, 2, 3]</span>
arr = [];     <span class="cm">// ❌ Error</span></pre></div>

<h3>let — For Values That Change</h3>
<p><code class="il">let</code> allows reassignment. Use it for loop counters, toggles, and values that genuinely need to change.</p>
<div class="ce"><pre><span class="kw">let</span> count = <span class="num">0</span>;
count = <span class="num">1</span>;   <span class="cm">// ✅ Fine</span>
count++;     <span class="cm">// ✅ Fine — now 2</span>

<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">0</span>; i < <span class="num">5</span>; i++) {
  <span class="cm">// i changes each iteration — let is correct here</span>
}</pre></div>

<h3>var — Never Use This</h3>
<p><code class="il">var</code> is function-scoped (not block-scoped), gets hoisted as <code class="il">undefined</code>, and leaks out of blocks. It's a legacy keyword that causes bugs.</p>
<div class="ce"><pre><span class="cm">// var leaks out of blocks!</span>
<span class="kw">if</span> (<span class="kw">true</span>) {
  <span class="kw">var</span> leaked = <span class="str">"oops"</span>;
  <span class="kw">let</span> safe = <span class="str">"ok"</span>;
}
console.<span class="fn">log</span>(leaked); <span class="cm">// "oops" — var escaped the block!</span>
console.<span class="fn">log</span>(safe);   <span class="cm">// ❌ ReferenceError — let stays in its block</span></pre></div>

<div class="kbox"><h4>📌 Key Points</h4>
<ul><li>Default to <code class="il">const</code> — only use <code class="il">let</code> when you need to reassign</li>
<li>Never use <code class="il">var</code> — it has unpredictable scoping</li>
<li><code class="il">const</code> objects can be mutated — only the binding is constant</li>
<li>In React: <code class="il">const [count, setCount] = useState(0)</code> uses const because you never reassign the variable</li></ul></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">variables.js</span><button class="rbtn" onclick="runJS('vars')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-vars">// Try changing const to let and see what happens
const name = "Alice";
console.log("Name:", name);

// const objects CAN be modified
const user = { name: "Alice", age: 28 };
user.age = 29;  // This works!
console.log("User:", user);

// let for things that change
let count = 0;
for (let i = 0; i < 5; i++) {
  count += i;
}
console.log("Count:", count);

// var leaks out of blocks
if (true) {
  var leaked = "I escaped!";
  let contained = "I stayed!";
}
console.log("var leaked:", leaked);
try { console.log(contained); } catch(e) { console.log("let contained: ReferenceError"); }</textarea></div>
<div class="edc-out"><div class="edc-out-l">CONSOLE OUTPUT</div><div class="edc-out-js" id="po-vars"></div></div></div></div></div>

<div class="itip"><strong>🏢 Interview:</strong> "What's the difference between let, const, and var?" → const can't be reassigned (but objects can be mutated). let is block-scoped and reassignable. var is function-scoped, hoisted as undefined, and should never be used in modern code.<div class="viz"><div class="viz-title">🔍 var vs let vs const</div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:12px;text-align:center"><strong style="color:#ff6b6b">var ❌</strong><br>Function-scoped<br>Hoisted as undefined<br>Can redeclare<br>Leaks from blocks</div><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px;text-align:center"><strong style="color:#667eea">let ✅</strong><br>Block-scoped<br>TDZ error<br>Can reassign<br>Loop counters</div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:12px;text-align:center"><strong style="color:#51cf66">const ✅✅</strong><br>Block-scoped<br>TDZ error<br>Cannot reassign<br>DEFAULT choice</div></div></div></div>`}]},{id:`js-arrows`,cat:`js`,icon:`➡️`,title:`Arrow Functions & Template Literals`,time:`30 min`,desc:`Concise function syntax, backtick strings with expressions, default params, rest/spread.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>➡️ Arrow Functions</h2>
<p>Arrow functions are a shorter syntax for writing functions. They also handle <code class="il">this</code> differently (lexical binding), which is why React uses them everywhere.</p>

<h3>Basic Syntax</h3>
<div class="ce"><pre><span class="cm">// Traditional function</span>
<span class="kw">function</span> <span class="fn">add</span>(a, b) {
  <span class="kw">return</span> a + b;
}

<span class="cm">// Arrow function — concise</span>
<span class="kw">const</span> <span class="fn">add</span> = (a, b) => a + b;  <span class="cm">// implicit return (no braces)</span>

<span class="cm">// With body — needs { } and explicit return</span>
<span class="kw">const</span> <span class="fn">greet</span> = (name) => {
  <span class="kw">const</span> msg = <span class="str">\`Hello, \${name}!\`</span>;
  <span class="kw">return</span> msg;
};

<span class="cm">// Returning an object — wrap in ()</span>
<span class="kw">const</span> <span class="fn">makeUser</span> = (name) => ({ name, role: <span class="str">"dev"</span> });

<span class="cm">// Single param — parentheses optional</span>
<span class="kw">const</span> <span class="fn">double</span> = x => x * <span class="num">2</span>;</pre></div>

<h3>Default Parameters</h3>
<div class="ce"><pre><span class="kw">const</span> <span class="fn">greet</span> = (name = <span class="str">"World"</span>) => <span class="str">\`Hello, \${name}!\`</span>;
<span class="fn">greet</span>();         <span class="cm">// "Hello, World!"</span>
<span class="fn">greet</span>(<span class="str">"Alice"</span>); <span class="cm">// "Hello, Alice!"</span></pre></div></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>🔤 Template Literals</h2>
<p>Template literals use backtick characters and allow embedding any JavaScript expression inside the string with dollar-brace syntax. They also support multi-line strings without escape characters.</p>
<div class="ce"><pre><span class="kw">const</span> name = <span class="str">"Alice"</span>, age = <span class="num">28</span>;

<span class="cm">// String interpolation</span>
<span class="kw">const</span> msg = <span class="str">"Hello "</span> + name + <span class="str">", you are "</span> + age;
<span class="cm">// With template literal:</span>
<span class="cm">// const msg = &#96;Hello \${name}, you are \${age}&#96;;</span>

<span class="cm">// Multi-line strings</span>
<span class="kw">const</span> html = <span class="str">"&lt;div&gt;
"</span> +
  <span class="str">"  &lt;h2&gt;"</span> + title + <span class="str">"&lt;/h2&gt;
"</span> +
  <span class="str">"&lt;/div&gt;"</span>;
<span class="cm">// vs template literal: cleaner, readable, embedded expressions</span></pre></div>

<h3>Default Parameters</h3>
<div class="ce"><pre><span class="kw">const</span> <span class="fn">greet</span> = (name = <span class="str">"World"</span>) =&gt; <span class="str">"Hello "</span> + name;
<span class="fn">greet</span>();         <span class="cm">// "Hello World"</span>
<span class="fn">greet</span>(<span class="str">"Alice"</span>); <span class="cm">// "Hello Alice"</span></pre></div>, age = <span class="num">28</span>;

<span class="cm">// String interpolation</span>
<span class="kw">const</span> msg = <span class="str">\`Hello \${name}, you are \${age}!\`</span>;
<span class="cm">// Any expression works: \${age + 1}, \${arr.length}, \${condition ? 'yes' : 'no'}</span>

<span class="cm">// Multi-line strings</span>
<span class="kw">const</span> html = <span class="str">\`
  &lt;div class="card"&gt;
    &lt;h2&gt;\${name}&lt;/h2&gt;
    &lt;p&gt;Age: \${age}&lt;/p&gt;
  &lt;/div&gt;
\`</span>;</pre></div></div>`},{tab:`🎯 ... Rest & Sprea…`,html:`<div class="ls"><h2>... Rest & Spread</h2>
<p>The <code class="il">...</code> operator does two things depending on context:</p>
<div class="ce"><pre><span class="cm">// REST — collect arguments into an array</span>
<span class="kw">const</span> <span class="fn">sum</span> = (...nums) => nums.<span class="fn">reduce</span>((a,b) => a+b, <span class="num">0</span>);
<span class="fn">sum</span>(<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>);  <span class="cm">// 6</span>

<span class="cm">// SPREAD — expand array/object</span>
<span class="kw">const</span> arr = [<span class="num">1</span>, <span class="num">2</span>];
<span class="kw">const</span> arr2 = [...arr, <span class="num">3</span>, <span class="num">4</span>];  <span class="cm">// [1, 2, 3, 4]</span>

<span class="kw">const</span> obj = { name: <span class="str">"Alice"</span> };
<span class="kw">const</span> obj2 = { ...obj, age: <span class="num">28</span> };  <span class="cm">// { name: "Alice", age: 28 }</span></pre></div>
<div class="itip"><strong>⚛️ React:</strong> Spread is how you update state immutably: <code class="il">setUser(prev => ({...prev, name: "new"}))</code>. Arrow functions avoid <code class="il">this</code> binding issues in event handlers.</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Arrow functions have no own <code class="il">this</code> — inherits from parent</li><li>Single expression = implicit return (no braces needed)</li><li>Returning objects: wrap in <code class="il">() => ({...})</code></li><li>Use ...rest for variable arguments, ...spread to copy/merge</li></ul></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try Arrows</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">arrows.js</span><button class="rbtn" onclick="runJS('arw')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-arw">// Arrow syntax
const add = (a, b) => a + b;
console.log("add:", add(2, 3));

// Implicit return
const double = x => x * 2;
console.log("double:", double(5));

// Return object (wrap in parens)
const makeUser = (n) => ({ name: n, role: "dev" });
console.log("user:", makeUser("Alice"));

// Default params
const greet = (name = "World") => "Hello " + name;
console.log(greet());
console.log(greet("Alice"));

// Rest + Spread
const sum = (...nums) => nums.reduce((a,b) => a+b, 0);
console.log("sum:", sum(1,2,3,4,5));

const arr = [1, 2];
const arr2 = [...arr, 3, 4];
console.log("spread:", arr2);</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-arw"></div></div></div></div><div class="viz"><div class="viz-title">⚖️ Regular vs Arrow</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:12px"><strong style="color:#ff6b6b">Regular function</strong><br>Own this (dynamic)<br>Has arguments object<br>Can be constructor<br><code>function add(a,b){return a+b}</code></div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:12px"><strong style="color:#51cf66">Arrow function</strong><br>Parent this (lexical)<br>No arguments<br>Cannot be constructor<br><code>const add = (a,b) => a+b</code></div></div></div></div>`}]},{id:`js-scope`,cat:`js`,icon:`🔭`,title:`Scope & Scope Chain`,time:`30 min`,desc:`Where variables live — lexical scope, block scope, and how JavaScript resolves variable names.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>🔭 What Is Scope?</h2><p>Scope determines <strong>where a variable can be accessed</strong> in your code. JavaScript uses <strong>lexical (static) scope</strong> — the scope is determined by where you write the code, not where it runs.</p><h3>Three Types of Scope</h3><ul><li><strong>Global scope</strong> — variables declared outside any function. Accessible everywhere.</li><li><strong>Function scope</strong> — variables declared inside a function. Only accessible inside that function.</li><li><strong>Block scope</strong> — variables declared with let/const inside { }. Only accessible inside that block.</li></ul><div class="ce"><pre>const global = "everywhere";

function outer() {
  const outerVar = "in outer";
  
  function inner() {
    const innerVar = "in inner";
    console.log(global);    // ✅ sees global
    console.log(outerVar);  // ✅ sees parent
    console.log(innerVar);  // ✅ sees own
  }
  inner();
  console.log(innerVar);  // ❌ ReferenceError
}</pre></div></div>`},{tab:`🎯 Visual`,html:`<div class="ls"><h2>🎯 Scope Chain Visualization</h2><div class="viz"><div class="viz-title">🔍 How JavaScript Resolves Variables</div><div style="font-family:sans-serif;font-size:.88rem"><div style="background:#667eea15;border:2px solid #667eea;border-radius:14px;padding:16px"><strong style="color:#667eea;font-size:1rem">🌍 Global Scope</strong><br><code style="font-size:.82rem">const global = "everywhere"</code><div style="background:#a777e315;border:2px solid #a777e3;border-radius:12px;padding:14px;margin-top:10px"><strong style="color:#a777e3">📦 outer() Function Scope</strong><br><code style="font-size:.82rem">const outerVar = "in outer"</code><div style="background:#51cf6615;border:2px solid #51cf66;border-radius:10px;padding:12px;margin-top:10px"><strong style="color:#51cf66">🔒 inner() Function Scope</strong><br><code style="font-size:.82rem">const innerVar = "in inner"</code><br><br><span style="font-size:.82rem">When inner() uses a variable, JS searches:<br>1️⃣ inner scope → 2️⃣ outer scope → 3️⃣ global scope<br>Not found anywhere? → <span style="color:#ff6b6b">ReferenceError</span></span></div></div></div></div></div><h3>Block Scope (let/const vs var)</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px"><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:14px;font-family:sans-serif;font-size:.85rem"><strong style="color:#ff6b6b">var — function scoped</strong><div class="ce" style="margin-top:8px"><pre>if (true) {
  var x = 1; // leaks!
}
console.log(x); // 1 ✅</pre></div></div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:14px;font-family:sans-serif;font-size:.85rem"><strong style="color:#51cf66">let/const — block scoped</strong><div class="ce" style="margin-top:8px"><pre>if (true) {
  let x = 1; // contained
}
console.log(x); // ❌ Error</pre></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Inner scopes can see outer — outer CANNOT see inner</li><li>let/const are block-scoped, var is function-scoped</li><li>The scope chain is the foundation of closures</li></ul></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">scp.js</span><button class="rbtn" onclick="runJS('scp')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-scp">// Scope chain demo
const global = "I'm global";

function outer() {
  const outerVar = "I'm in outer";
  
  function inner() {
    const innerVar = "I'm in inner";
    console.log(global);    // ✅ sees global
    console.log(outerVar);  // ✅ sees parent
    console.log(innerVar);  // ✅ sees own
  }
  inner();
  // console.log(innerVar); // ❌ would error
}
outer();</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-scp"></div></div></div></div><div class="itip"><strong>🏢 Interview:</strong> "What is lexical scope?" — Scope determined by where code is written, not where it runs. Inner functions can see outer variables. This is the foundation of closures.</div></div>`}]},{id:`js-closures`,cat:`js`,icon:`🔒`,title:`Closures`,time:`45 min`,desc:`Functions that remember outer variables — the #1 most tested JavaScript interview concept.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>🔒 What Is a Closure?</h2>
<p>A closure happens when a function <strong>remembers and accesses variables</strong> from its outer scope, even after that outer function has finished executing. The inner function "closes over" those variables.</p>
<p>Think of it like a backpack: the inner function carries the outer variables with it wherever it goes.</p>

<div class="ce"><pre><span class="kw">function</span> <span class="fn">createCounter</span>() {
  <span class="kw">let</span> count = <span class="num">0</span>;  <span class="cm">// this variable persists!</span>

  <span class="kw">return</span> <span class="kw">function</span>() {
    count++;
    <span class="kw">return</span> count;
  };
}

<span class="kw">const</span> counter = <span class="fn">createCounter</span>();
<span class="cm">// createCounter has finished, but count lives on!</span>

counter();  <span class="cm">// 1</span>
counter();  <span class="cm">// 2</span>
counter();  <span class="cm">// 3 — count is remembered between calls!</span>

<span class="cm">// Each call creates a SEPARATE closure</span>
<span class="kw">const</span> counter2 = <span class="fn">createCounter</span>();
counter2();  <span class="cm">// 1 — independent count</span></pre></div></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>🐛 The Classic Bug: var in a Loop</h2>
<p>This is the #1 closure interview question. With <code class="il">var</code>, all iterations share the same variable:</p>
<div class="ce"><pre><span class="cm">// ❌ Bug with var — all share one variable</span>
<span class="kw">for</span> (<span class="kw">var</span> i = <span class="num">0</span>; i < <span class="num">3</span>; i++) {
  <span class="fn">setTimeout</span>(() => console.<span class="fn">log</span>(i), <span class="num">100</span>);
}
<span class="cm">// Output: 3, 3, 3  — i is 3 after the loop ends!</span>

<span class="cm">// ✅ Fix with let — each iteration gets its own copy</span>
<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">0</span>; i < <span class="num">3</span>; i++) {
  <span class="fn">setTimeout</span>(() => console.<span class="fn">log</span>(i), <span class="num">100</span>);
}
<span class="cm">// Output: 0, 1, 2  ✓</span></pre></div></div>`},{tab:`💼 Patterns`,html:`<div class="ls"><h2>💼 Practical Use Cases</h2>
<h3>1. Data Privacy</h3>
<div class="ce"><pre><span class="kw">function</span> <span class="fn">createBankAccount</span>(initialBalance) {
  <span class="kw">let</span> balance = initialBalance;  <span class="cm">// private!</span>
  <span class="kw">return</span> {
    <span class="fn">deposit</span>(amount)  { balance += amount; },
    <span class="fn">withdraw</span>(amount) { <span class="kw">if</span>(amount <= balance) balance -= amount; },
    <span class="fn">getBalance</span>()     { <span class="kw">return</span> balance; }
  };
}
<span class="kw">const</span> acct = <span class="fn">createBankAccount</span>(<span class="num">1000</span>);
acct.<span class="fn">deposit</span>(<span class="num">500</span>);
acct.<span class="fn">getBalance</span>(); <span class="cm">// 1500 — balance is private, can't be accessed directly</span></pre></div>

<h3>2. Function Factories</h3>
<div class="ce"><pre><span class="kw">function</span> <span class="fn">createMultiplier</span>(factor) {
  <span class="kw">return</span> (n) => n * factor;  <span class="cm">// factor is "closed over"</span>
}
<span class="kw">const</span> double = <span class="fn">createMultiplier</span>(<span class="num">2</span>);
<span class="kw">const</span> triple = <span class="fn">createMultiplier</span>(<span class="num">3</span>);
<span class="fn">double</span>(<span class="num">5</span>);  <span class="cm">// 10</span>
<span class="fn">triple</span>(<span class="num">5</span>);  <span class="cm">// 15</span></pre></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Closure Lab</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">closures.js</span><button class="rbtn" onclick="runJS('cls')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-cls">// Counter closure
function createCounter() {
  let count = 0;
  return () => ++count;
}

const c1 = createCounter();
const c2 = createCounter();

console.log("c1:", c1(), c1(), c1());  // 1, 2, 3
console.log("c2:", c2());  // 1 — separate closure!

// Function factory
function multiplier(factor) {
  return (n) => n * factor;
}
const double = multiplier(2);
const triple = multiplier(3);
console.log("double(5):", double(5));
console.log("triple(5):", triple(5));

// The var loop bug
console.log("
var loop bug:");
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 50);
}
// Wait then show let fix
setTimeout(() => {
  console.log("
let loop fix:");
  for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("let:", j), 50);
  }
}, 200);</textarea></div>
<div class="edc-out"><div class="edc-out-l">CONSOLE OUTPUT</div><div class="edc-out-js" id="po-cls"></div></div></div></div></div>

<div class="itip"><strong>🏢 MS Interview:</strong> Be ready to: (1) define a closure, (2) explain the var loop bug + let fix, (3) give a practical example (counter, factory, data privacy). React hooks ARE closures internally — useState "closes over" the state value.<div class="viz"><div class="viz-title">🎒 Closure = Function + Backpack</div><div style="font-family:sans-serif;font-size:.85rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:12px;padding:16px"><strong style="color:#667eea">createCounter() runs and returns a function</strong><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px;margin-top:8px"><strong style="color:#a777e3">Returned function carries a "backpack":</strong><br><code style="font-size:.82rem">let count = 0</code> ← lives in the backpack!<br><br>counter() → count becomes 1<br>counter() → count becomes 2<br>counter() → count becomes 3<br><br><span style="color:#888;font-size:.8rem">The variable persists between calls because the inner function "closes over" it</span></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Closure = function that remembers outer variables</li><li>Variables persist even after outer function returns</li><li>Each closure instance has its own copy of the variables</li><li>Classic bug: var in loops (fix with let)</li></ul></div></div>`}]},{id:`js-hoisting`,cat:`js`,icon:`⬆️`,title:`Hoisting`,time:`25 min`,desc:`How JavaScript moves declarations to the top — var→undefined, functions→fully hoisted, let/const→TDZ error.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>⬆️ What Is Hoisting?</h2><p>Before running your code, JavaScript scans through it and "hoists" (lifts) declarations to the top of their scope. But <strong>different things hoist differently</strong>.</p><h3>var — Hoisted as undefined</h3><p>The declaration is hoisted, but the value stays in place.</p><div class="ce"><pre>console.log(x);  // undefined (not an error!)
var x = 5;
console.log(x);  // 5

// JS sees this as:
// var x;           ← hoisted
// console.log(x);  ← undefined
// x = 5;           ← assignment stays</pre></div><h3>Function Declarations — Fully Hoisted</h3><div class="ce"><pre>greet();  // ✅ works!
function greet() { console.log("Hi!"); }

// But function EXPRESSIONS are NOT:
sayHi();  // ❌ TypeError
var sayHi = function() { console.log("Hi"); };</pre></div><h3>let/const — Temporal Dead Zone (TDZ)</h3><div class="ce"><pre>console.log(y);  // ❌ ReferenceError
let y = 5;
// The zone between scope start and declaration = TDZ</pre></div></div>`},{tab:`🎯 Cheat Sheet`,html:`<div class="ls"><h2>🎯 Hoisting Visual</h2><div class="viz"><div class="viz-title">📊 What Gets Hoisted?</div><table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:.88rem"><thead><tr style="background:#667eea;color:#fff"><th style="padding:10px 14px;text-align:left">Declaration</th><th style="padding:10px 14px;text-align:left">Hoisted?</th><th style="padding:10px 14px;text-align:left">Value Before Declaration</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee;background:#ff6b6b08"><td style="padding:10px 14px"><code>var x = 5</code></td><td style="padding:10px 14px">✅ Yes</td><td style="padding:10px 14px;color:#ff6b6b;font-weight:bold">undefined</td></tr><tr style="border-bottom:1px solid #eee;background:#51cf6608"><td style="padding:10px 14px"><code>function f() {}</code></td><td style="padding:10px 14px">✅ Fully</td><td style="padding:10px 14px;color:#51cf66;font-weight:bold">The function itself ✓</td></tr><tr style="border-bottom:1px solid #eee;background:#ff6b6b08"><td style="padding:10px 14px"><code>var f = function(){}</code></td><td style="padding:10px 14px">✅ var only</td><td style="padding:10px 14px;color:#ff6b6b;font-weight:bold">undefined (not the fn)</td></tr><tr style="border-bottom:1px solid #eee;background:#ff6b6b08"><td style="padding:10px 14px"><code>let / const</code></td><td style="padding:10px 14px">⚠️ TDZ</td><td style="padding:10px 14px;color:#ff6b6b;font-weight:bold">ReferenceError ❌</td></tr><tr style="background:#ff6b6b08"><td style="padding:10px 14px"><code>class C {}</code></td><td style="padding:10px 14px">⚠️ TDZ</td><td style="padding:10px 14px;color:#ff6b6b;font-weight:bold">ReferenceError ❌</td></tr></tbody></table></div><div class="itip"><strong>🏢 Interview:</strong> In "what's the output?" questions — always check hoisting first. Mentally move var up as undefined, check if functions are declarations or expressions.</div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">hst.js</span><button class="rbtn" onclick="runJS('hst')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-hst">// Hoisting demo
console.log("--- var hoisting ---");
console.log("x before:", typeof x); // undefined
var x = 5;
console.log("x after:", x);

console.log("
--- function hoisting ---");
greet(); // works!
function greet() { console.log("Hello! (fully hoisted)"); }

console.log("
--- let TDZ ---");
try {
  console.log(y);
} catch(e) {
  console.log("let y:", e.message);
}
let y = 10;</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-hst"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>var hoists as undefined</li><li>Function declarations fully hoist</li><li>let/const have TDZ — ReferenceError before declaration</li><li>Function expressions follow var/let/const rules</li></ul></div></div>`}]},{id:`js-this`,cat:`js`,icon:`👉`,title:`"this" Keyword`,time:`40 min`,desc:`Regular functions: this = whoever calls it. Arrow functions: this = parent scope. call/apply/bind.`,sections:[{tab:`📖 Rules`,html:`<div class="ls"><h2>👉 How "this" Works</h2><p><code class="il">this</code> refers to the context where a function executes. Its value depends on <strong>how the function is called</strong>, not where it's written.</p><h3>Rule 1: Method → this = the object</h3><div class="ce"><pre>const user = {
  name: "Alice",
  greet() { console.log(this.name); }
};
user.greet();  // "Alice" — this = user (left of dot)</pre></div><h3>Rule 2: Regular call → this = undefined/window</h3><div class="ce"><pre>const fn = user.greet;
fn();  // undefined — no dot = no object!</pre></div><h3>Rule 3: Arrow → this = parent scope</h3><div class="ce"><pre>const obj = {
  name: "Bob",
  greet: () => console.log(this.name)
};
obj.greet();  // undefined — arrow doesn't bind this!</pre></div><h3>Rule 4: call/apply/bind → manual this</h3><div class="ce"><pre>function hi() { console.log(this.name); }
hi.call({name:"Alice"});    // "Alice" — invoke now
hi.apply({name:"Bob"});     // "Bob" — args as array  
const fn = hi.bind({name:"Carol"});  // returns new fn
fn();  // "Carol"</pre></div></div>`},{tab:`🎯 Visual`,html:`<div class="ls"><h2>🎯 "this" Decision Tree</h2><div class="viz"><div class="viz-title">🔍 How to determine "this"</div><div style="font-family:sans-serif;font-size:.88rem;text-align:center"><div style="background:#667eea;color:#fff;padding:12px;border-radius:10px;display:inline-block;font-weight:bold">How was the function called?</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px;text-align:left"><div style="background:#a777e315;border:2px solid #a777e3;border-radius:10px;padding:14px"><strong style="color:#a777e3">obj.method()</strong><br><code>this = obj</code><br><span style="font-size:.8rem;color:#666">The object before the dot</span></div><div style="background:#ff6b6b15;border:2px solid #ff6b6b;border-radius:10px;padding:14px"><strong style="color:#ff6b6b">standalone()</strong><br><code>this = undefined</code><br><span style="font-size:.8rem;color:#666">No dot = no context</span></div><div style="background:#51cf6615;border:2px solid #51cf66;border-radius:10px;padding:14px"><strong style="color:#51cf66">arrow function</strong><br><code>this = parent scope</code><br><span style="font-size:.8rem;color:#666">Inherits from where defined</span></div><div style="background:#ffe66d30;border:2px solid #ffe66d;border-radius:10px;padding:14px"><strong style="color:#a07800">call/apply/bind</strong><br><code>this = first argument</code><br><span style="font-size:.8rem;color:#666">Manually set</span></div></div></div></div><div class="itip"><strong>⚛️ React:</strong> Arrow functions don't have own this — that's why React uses them for event handlers. No more .bind(this) needed!</div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">ths.js</span><button class="rbtn" onclick="runJS('ths')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-ths">const user = {
  name: "Alice",
  greet() { console.log("Method:", this.name); }
};
user.greet(); // "Alice"

const fn = user.greet;
try { fn(); } catch(e) { console.log("Standalone:", e.message); }

// Arrow inherits parent this
const team = {
  name: "Dev Team",
  print() {
    const arrow = () => console.log("Arrow:", this.name);
    arrow(); // "Dev Team" ← from parent
  }
};
team.print();

// bind
function hi() { console.log("Bind:", this.name); }
const bound = hi.bind({name: "Carol"});
bound();</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-ths"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Method call: this = object before dot</li><li>Standalone: this = undefined (strict)</li><li>Arrow: this = parent scope (lexical)</li><li>call/apply/bind: this = first argument</li></ul></div></div>`}]},{id:`js-equality`,cat:`js`,icon:`⚖️`,title:`== vs === & Falsy Values`,time:`20 min`,desc:`Always use strict equality. Memorize the 6 falsy values and the truthy surprises.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>⚖️ Strict vs Loose Equality</h2>
<p><code class="il">===</code> (strict) checks value AND type. <code class="il">==</code> (loose) converts types before comparing, leading to unexpected results.</p>
<div class="ce"><pre><span class="cm">// Loose equality — type coercion surprises</span>
<span class="num">0</span> == <span class="str">""</span>         <span class="cm">// true  (both become 0)</span>
<span class="num">0</span> == <span class="str">"0"</span>        <span class="cm">// true  (string converts to number)</span>
<span class="str">""</span> == <span class="str">"0"</span>       <span class="cm">// false (no coercion rule matches)</span>
<span class="kw">false</span> == <span class="str">""</span>     <span class="cm">// true  (both become 0)</span>
<span class="kw">null</span> == <span class="kw">undefined</span> <span class="cm">// true (special case)</span>

<span class="cm">// Strict equality — no surprises</span>
<span class="num">0</span> === <span class="str">""</span>         <span class="cm">// false ✓</span>
<span class="num">0</span> === <span class="str">"0"</span>        <span class="cm">// false ✓</span>
<span class="kw">null</span> === <span class="kw">undefined</span> <span class="cm">// false ✓</span></pre></div>
<div class="kbox"><h4>📌 Rule: Always use <code class="il">===</code></h4>
<p>Only exception: <code class="il">x == null</code> checks both null AND undefined in one expression — this is an acceptable shortcut.</p></div></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>🔮 Falsy & Truthy Values</h2>
<p>In boolean contexts (if, &&, ||, ternary), JavaScript coerces values to true or false.</p>
<h3>The 6 Falsy Values (memorize these!)</h3>
<div class="ce"><pre><span class="kw">false</span>       <span class="cm">// boolean false</span>
<span class="num">0</span>           <span class="cm">// zero</span>
<span class="str">""</span>          <span class="cm">// empty string</span>
<span class="kw">null</span>        <span class="cm">// no value</span>
<span class="kw">undefined</span>   <span class="cm">// not assigned</span>
<span class="num">NaN</span>         <span class="cm">// not a number</span></pre></div>
<h3>Truthy Surprises</h3>
<div class="ce"><pre><span class="cm">// These are ALL truthy:</span>
[] <span class="cm">// empty array — truthy!</span>
{} <span class="cm">// empty object — truthy!</span>
<span class="str">"0"</span> <span class="cm">// string zero — truthy!</span>
<span class="str">"false"</span> <span class="cm">// string "false" — truthy!</span>
<span class="num">-1</span> <span class="cm">// negative numbers — truthy!</span></pre></div>

<div class="itip"><strong>🏢 Interview:</strong> Common trick question: <code class="il">[] == false</code> is <code class="il">true</code> (coercion), but <code class="il">if ([]) { }</code> runs because <code class="il">[]</code> is truthy. Use <code class="il">===</code> to avoid this entire class of bugs.</div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">eql.js</span><button class="rbtn" onclick="runJS('eql')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-eql">console.log("=== Loose == surprises ===");
console.log("0 == '':", 0 == "");        // true
console.log("0 == '0':", 0 == "0");      // true
console.log("'' == '0':", "" == "0");    // false
console.log("null == undefined:", null == undefined); // true

console.log("
=== Strict === ===");
console.log("0 === '':", 0 === "");       // false
console.log("null === undefined:", null === undefined); // false

console.log("
=== Falsy values ===");
const falsys = [false, 0, "", null, undefined, NaN];
falsys.forEach(v => console.log(String(v).padEnd(10), "→ falsy"));

console.log("
=== Truthy surprises ===");
console.log("[] is truthy:", !![]); 
console.log("'0' is truthy:", !!"0");
console.log("{} is truthy:", !!{});</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-eql"></div></div></div></div><div class="viz"><div class="viz-title">⚖️ == vs === Quick Reference</div><div style="font-family:sans-serif;font-size:.82rem"><table style="width:100%;border-collapse:collapse"><thead><tr style="background:#667eea;color:#fff"><th style="padding:8px 10px;text-align:left">Expression</th><th style="padding:8px 10px;text-align:center">== (loose)</th><th style="padding:8px 10px;text-align:center">=== (strict)</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td style="padding:8px 10px">0 and ""</td><td style="padding:8px 10px;text-align:center;color:#ff6b6b">true 😱</td><td style="padding:8px 10px;text-align:center;color:#51cf66">false ✅</td></tr><tr style="border-bottom:1px solid #eee;background:#f8f9fa"><td style="padding:8px 10px">0 and "0"</td><td style="padding:8px 10px;text-align:center;color:#ff6b6b">true 😱</td><td style="padding:8px 10px;text-align:center;color:#51cf66">false ✅</td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:8px 10px">false and ""</td><td style="padding:8px 10px;text-align:center;color:#ff6b6b">true 😱</td><td style="padding:8px 10px;text-align:center;color:#51cf66">false ✅</td></tr><tr style="border-bottom:1px solid #eee;background:#f8f9fa"><td style="padding:8px 10px">null and undefined</td><td style="padding:8px 10px;text-align:center;color:#ffe66d">true</td><td style="padding:8px 10px;text-align:center;color:#51cf66">false ✅</td></tr><tr><td style="padding:8px 10px;font-weight:bold" colspan="3">Rule: Always use === except null == undefined shortcut</td></tr></tbody></table></div></div></div>`}]},{id:`js-arrays`,cat:`js`,icon:`📋`,title:`Array Methods`,time:`50 min`,desc:`.map(), .filter(), .find(), .reduce(), .sort() — React depends on these for rendering lists.`,sections:[{tab:`🔗 Chaining`,html:`<div class="ls"><h2>📋 The 5 Essential Array Methods</h2>
<p>These methods transform arrays without mutating the original. They're the backbone of React rendering — you'll use .map() to render lists and .filter() to remove items.</p>

<h3>.map() — Transform Each Element</h3>
<p>Returns a NEW array with each element transformed by the callback.</p>
<div class="ce"><pre><span class="kw">const</span> nums = [<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>];
<span class="kw">const</span> doubled = nums.<span class="fn">map</span>(n => n * <span class="num">2</span>);  <span class="cm">// [2, 4, 6]</span>
<span class="kw">const</span> names = users.<span class="fn">map</span>(u => u.name);   <span class="cm">// extract one property</span>
<span class="cm">// React: {items.map(item => &lt;Card key={item.id} {...item} /&gt;)}</span></pre></div>

<h3>.filter() — Keep Matching Elements</h3>
<p>Returns a NEW array with only elements where callback returns true.</p>
<div class="ce"><pre><span class="kw">const</span> evens = [<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>,<span class="num">4</span>,<span class="num">5</span>].<span class="fn">filter</span>(n => n % <span class="num">2</span> === <span class="num">0</span>);  <span class="cm">// [2, 4]</span>
<span class="kw">const</span> active = users.<span class="fn">filter</span>(u => u.active);  <span class="cm">// only active users</span></pre></div>

<h3>.find() — First Match</h3>
<div class="ce"><pre><span class="kw">const</span> found = users.<span class="fn">find</span>(u => u.id === <span class="num">3</span>);  <span class="cm">// single user or undefined</span></pre></div>

<h3>.reduce() — Accumulate to Single Value</h3>
<div class="ce"><pre><span class="kw">const</span> sum = [<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>,<span class="num">4</span>].<span class="fn">reduce</span>((acc, n) => acc + n, <span class="num">0</span>);  <span class="cm">// 10</span>
<span class="cm">//                                                    ^ initial value</span></pre></div>

<h3>.sort() — Careful! It Mutates!</h3>
<div class="ce"><pre><span class="cm">// ⚠️ sort() MUTATES the array and sorts as STRINGS by default</span>
[<span class="num">10</span>, <span class="num">2</span>, <span class="num">1</span>].<span class="fn">sort</span>();              <span class="cm">// [1, 10, 2] — WRONG! (string sort)</span>
[<span class="num">10</span>, <span class="num">2</span>, <span class="num">1</span>].<span class="fn">sort</span>((a,b) => a-b); <span class="cm">// [1, 2, 10] — correct numeric sort</span>

<span class="cm">// Always spread first to avoid mutation:</span>
<span class="kw">const</span> sorted = [...arr].<span class="fn">sort</span>((a,b) => a-b);</pre></div></div>`},{tab:`🔗 Chaining`,html:`<div class="ls"><h2>🔗 Method Chaining</h2>
<div class="ce"><pre><span class="kw">const</span> result = users
  .<span class="fn">filter</span>(u => u.active)           <span class="cm">// keep active users</span>
  .<span class="fn">sort</span>((a,b) => a.age - b.age)   <span class="cm">// sort by age</span>
  .<span class="fn">map</span>(u => u.name);              <span class="cm">// extract names</span></pre></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Array Lab</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">arrays.js</span><button class="rbtn" onclick="runJS('arr')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-arr">const users = [
  { id: 1, name: "Alice", age: 28, active: true },
  { id: 2, name: "Bob", age: 22, active: false },
  { id: 3, name: "Carol", age: 35, active: true },
  { id: 4, name: "Dave", age: 19, active: true }
];

// map — extract names
console.log("Names:", users.map(u => u.name));

// filter — active only
console.log("Active:", users.filter(u => u.active).map(u => u.name));

// find — first over 30
console.log("Over 30:", users.find(u => u.age > 30));

// reduce — total age
const totalAge = users.reduce((sum, u) => sum + u.age, 0);
console.log("Total age:", totalAge, "Avg:", totalAge / users.length);

// Chaining
const result = users
  .filter(u => u.active)
  .sort((a, b) => a.age - b.age)
  .map(u => \`\${u.name} (\${u.age})\`);
console.log("Active sorted:", result);</textarea></div>
<div class="edc-out"><div class="edc-out-l">CONSOLE OUTPUT</div><div class="edc-out-js" id="po-arr"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>.map() transforms, .filter() removes, .find() gets first match</li><li>.reduce() accumulates to single value</li><li>.sort() MUTATES — always spread first: <code class="il">[...arr].sort()</code></li><li>Chain methods: filter → sort → map</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> "What array methods do you use most?" — .map() for rendering lists in React, .filter() for removing items, .find() for lookups, .reduce() for aggregation. All return new arrays (except sort which mutates).</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>map/filter/find return new arrays (immutable)</li><li>sort MUTATES — always [...arr].sort()</li><li>reduce accumulates to a single value</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Most-used methods: .map() for React rendering, .filter() for removing, .find() for lookup, .reduce() for aggregation.</div><div class="viz"><div class="viz-title">📋 Array Method Cheat Sheet</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px"><strong style="color:#667eea">.map()</strong><br>[1,2,3] → [2,4,6]<br><span style="color:#888">Transform each element</span></div><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:12px"><strong style="color:#ff6b6b">.filter()</strong><br>[1,2,3,4] → [2,4]<br><span style="color:#888">Keep matching elements</span></div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:12px"><strong style="color:#51cf66">.find()</strong><br>[1,2,3] → 2<br><span style="color:#888">First match or undefined</span></div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px"><strong style="color:#a777e3">.reduce()</strong><br>[1,2,3] → 6<br><span style="color:#888">Accumulate to one value</span></div></div></div></div>`}]},{id:`js-destruct`,cat:`js`,icon:`📦`,title:`Destructuring & Spread`,time:`30 min`,desc:`Unpack values from objects/arrays, create copies, optional chaining, ?? vs ||.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>📦 Destructuring</h2>
<p>Extract values from objects and arrays into individual variables.</p>
<h3>Object Destructuring</h3>
<div class="ce"><pre><span class="kw">const</span> user = { name: <span class="str">"Alice"</span>, age: <span class="num">28</span>, city: <span class="str">"NYC"</span> };

<span class="cm">// Extract specific properties</span>
<span class="kw">const</span> { name, age } = user;
console.<span class="fn">log</span>(name);  <span class="cm">// "Alice"</span>

<span class="cm">// Rename during destructuring</span>
<span class="kw">const</span> { name: userName } = user;

<span class="cm">// Default values</span>
<span class="kw">const</span> { role = <span class="str">"user"</span> } = user;  <span class="cm">// "user" (not in object)</span>

<span class="cm">// In function params — how React reads props!</span>
<span class="kw">function</span> <span class="fn">Card</span>({ title, body }) {
  <span class="kw">return</span> <span class="str">\`\${title}: \${body}\`</span>;
}</pre></div>

<h3>Array Destructuring</h3>
<div class="ce"><pre><span class="kw">const</span> [first, second] = [<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>];
<span class="cm">// first = 10, second = 20</span>

<span class="cm">// Skip elements</span>
<span class="kw">const</span> [, , third] = [<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>];  <span class="cm">// third = 30</span>

<span class="cm">// React useState!</span>
<span class="kw">const</span> [count, setCount] = <span class="fn">useState</span>(<span class="num">0</span>);</pre></div></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>?. and ?? Operators</h2>
<h3>Optional Chaining (?.) — Safe Deep Access</h3>
<div class="ce"><pre><span class="kw">const</span> user = { address: { city: <span class="str">"NYC"</span> } };
user?.address?.city     <span class="cm">// "NYC"</span>
user?.phone?.number     <span class="cm">// undefined (no error!)</span>
user?.getName?.()       <span class="cm">// undefined (safe method call)</span></pre></div>

<h3>Nullish Coalescing (??) vs OR (||)</h3>
<div class="ce"><pre><span class="cm">// ?? — fallback only for null/undefined</span>
<span class="num">0</span> ?? <span class="str">"default"</span>     <span class="cm">// 0        ← 0 is valid!</span>
<span class="str">""</span> ?? <span class="str">"default"</span>    <span class="cm">// ""       ← empty string is valid!</span>
<span class="kw">null</span> ?? <span class="str">"default"</span>  <span class="cm">// "default" ← null triggers fallback</span>

<span class="cm">// || — fallback for ANY falsy value</span>
<span class="num">0</span> || <span class="str">"default"</span>     <span class="cm">// "default" ← 0 is falsy, lost!</span>
<span class="str">""</span> || <span class="str">"default"</span>    <span class="cm">// "default" ← empty string is falsy, lost!</span></pre></div>
<div class="kbox"><h4>📌 Rule</h4><p>Use <code class="il">??</code> when 0 or "" are valid values (form inputs, counts, config). Use <code class="il">||</code> for general fallbacks where falsy = absent.</p></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">dst.js</span><button class="rbtn" onclick="runJS('dst')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-dst">// Object destructuring
const user = { name: "Alice", age: 28, city: "NYC" };
const { name, age } = user;
console.log(name, age);

// Rename
const { name: userName } = user;
console.log("Renamed:", userName);

// Default value
const { role = "user" } = user;
console.log("Default:", role);

// Array destructuring
const [first, , third] = [10, 20, 30];
console.log("Array:", first, third);

// Optional chaining
const obj = { a: { b: { c: 42 } } };
console.log("Deep:", obj?.a?.b?.c);
console.log("Missing:", obj?.x?.y?.z);

// Nullish coalescing
console.log("0 ?? 'default':", 0 ?? "default");
console.log("0 || 'default':", 0 || "default");</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-dst"></div></div></div></div><div class="viz"><div class="viz-title">📦 Destructuring Cheat Sheet</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px"><strong style="color:#667eea">Object { }</strong><br>const {name, age} = user;<br>const {name: n} = user; (rename)<br>const {role="user"} = user; (default)</div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px"><strong style="color:#a777e3">Array [ ]</strong><br>const [a, b] = arr;<br>const [, , third] = arr; (skip)<br>const [count, setCount] = useState(0);</div></div></div><div class="itip"><strong>🏢 Interview:</strong> "How does destructuring work in React?" — Props: function Card({title, body}). State: const [count, setCount] = useState(0). Both are destructuring patterns.</div></div>`}]},{id:`js-promises`,cat:`js`,icon:`🤝`,title:`Promises & async/await`,time:`55 min`,desc:`Handle async operations — fetch data, wait for timers, parallel requests. Essential for React data fetching.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>🤝 What Is a Promise?</h2>
<div class="viz"><div class="viz-title">🔍 Promise States</div><div style="font-family:sans-serif;font-size:.85rem;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px"><div style="background:#ffe66d20;border:2px solid #ffe66d;border-radius:10px;padding:12px;text-align:center"><strong style="color:#a07800">⏳ Pending</strong><br><span style="font-size:.8rem">Waiting for result</span></div><div style="background:#51cf6612;border:2px solid #51cf66;border-radius:10px;padding:12px;text-align:center"><strong style="color:#51cf66">✅ Fulfilled</strong><br><span style="font-size:.8rem">Got the value</span></div><div style="background:#ff6b6b12;border:2px solid #ff6b6b;border-radius:10px;padding:12px;text-align:center"><strong style="color:#ff6b6b">❌ Rejected</strong><br><span style="font-size:.8rem">Error occurred</span></div></div></div><p>A Promise represents a value that doesn't exist yet but will (or won't) in the future. It has three states:</p>
<div class="ldemo"><div class="ldemo-tag">🎭 Promise States</div>
<div style="font-family:sans-serif;display:flex;gap:20px;flex-wrap:wrap;font-size:14px">
<div style="background:#ffe66d30;padding:16px;border-radius:12px;border:2px solid #ffe66d;flex:1;min-width:150px;text-align:center"><strong>⏳ Pending</strong><br>Waiting for result</div>
<div style="background:#51cf6620;padding:16px;border-radius:12px;border:2px solid #51cf66;flex:1;min-width:150px;text-align:center"><strong>✅ Fulfilled</strong><br>Got the value</div>
<div style="background:#ff6b6b20;padding:16px;border-radius:12px;border:2px solid #ff6b6b;flex:1;min-width:150px;text-align:center"><strong>❌ Rejected</strong><br>Error occurred</div>
</div></div>

<div class="ce"><pre><span class="cm">// Creating a Promise</span>
<span class="kw">const</span> p = <span class="kw">new</span> <span class="fn">Promise</span>((resolve, reject) => {
  <span class="cm">// async operation...</span>
  <span class="kw">if</span> (success) <span class="fn">resolve</span>(data);
  <span class="kw">else</span> <span class="fn">reject</span>(<span class="kw">new</span> Error(<span class="str">"Failed"</span>));
});

<span class="cm">// Consuming with .then/.catch</span>
p.<span class="fn">then</span>(data => console.<span class="fn">log</span>(data))
 .<span class="fn">catch</span>(err => console.<span class="fn">error</span>(err))
 .<span class="fn">finally</span>(() => <span class="fn">hideSpinner</span>());</pre></div></div>`},{tab:`💻 Examples`,html:`<div class="ls"><h2>⏳ async/await — Cleaner Syntax</h2>
<p><code class="il">async/await</code> is syntactic sugar over Promises. It makes async code look synchronous.</p>
<div class="ce"><pre><span class="kw">async function</span> <span class="fn">loadUser</span>(id) {
  <span class="kw">try</span> {
    <span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">\`/api/users/\${id}\`</span>);
    <span class="kw">if</span> (!res.ok) <span class="kw">throw new</span> Error(<span class="str">\`HTTP \${res.status}\`</span>);
    <span class="kw">const</span> data = <span class="kw">await</span> res.<span class="fn">json</span>();
    <span class="kw">return</span> data;
  } <span class="kw">catch</span> (err) {
    console.<span class="fn">error</span>(<span class="str">"Failed to load:"</span>, err.message);
  }
}</pre></div>

<h3>Promise.all — Parallel Requests</h3>
<div class="ce"><pre><span class="cm">// Run multiple requests at the same time</span>
<span class="kw">const</span> [users, posts] = <span class="kw">await</span> Promise.<span class="fn">all</span>([
  <span class="fn">fetch</span>(<span class="str">"/api/users"</span>).<span class="fn">then</span>(r => r.<span class="fn">json</span>()),
  <span class="fn">fetch</span>(<span class="str">"/api/posts"</span>).<span class="fn">then</span>(r => r.<span class="fn">json</span>())
]);

<span class="cm">// Promise.allSettled — all finish (even if some fail)</span>
<span class="cm">// Promise.race — first to settle wins</span></pre></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Async Playground</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">async.js</span><button class="rbtn" onclick="runJS('prm')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-prm">// Simulate API call
function fakeAPI(name, ms) {
  return new Promise(resolve => {
    setTimeout(() => resolve(\`\${name} loaded!\`), ms);
  });
}

// Sequential — slow (one after another)
console.log("Sequential:");
const a = await fakeAPI("Users", 300);
console.log(" ", a);
const b = await fakeAPI("Posts", 200);
console.log(" ", b);

// Parallel — fast (all at once!)
console.log("
Parallel (Promise.all):");
const start = Date.now();
const [c, d, e] = await Promise.all([
  fakeAPI("Users", 300),
  fakeAPI("Posts", 200),
  fakeAPI("Comments", 250)
]);
console.log(" ", c, d, e);
console.log("  Time:", Date.now() - start, "ms (≈300, not 750)");</textarea></div>
<div class="edc-out"><div class="edc-out-l">CONSOLE OUTPUT</div><div class="edc-out-js" id="po-prm"></div></div></div></div></div>

<div class="itip"><strong>🏢 MS Interview:</strong> Know: (1) Promise states, (2) async/await as sugar over .then(), (3) always use try/catch with await, (4) Promise.all for parallel requests, (5) error handling patterns for API calls.<div class="kbox"><h4>📌 Key Points</h4><ul><li>3 states: pending, fulfilled, rejected</li><li>async/await is sugar over .then()</li><li>Always use try/catch with await</li><li>Promise.all for parallel requests</li></ul></div></div>`}]},{id:`js-eventloop`,cat:`js`,icon:`🔄`,title:`Event Loop`,time:`35 min`,desc:`Call Stack → Microtask (Promise) → Macrotask (setTimeout). The classic output-prediction question.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>🔄 JavaScript Is Single-Threaded</h2>
<p>JS runs on ONE thread. It uses the event loop to handle async operations without blocking. Understanding the execution order is crucial for interviews.</p>

<h3>The Three Queues</h3>
<div class="ldemo"><div class="ldemo-tag">🎭 Execution Order</div>
<div style="font-family:sans-serif;font-size:14px">
<div style="display:flex;gap:12px;flex-wrap:wrap">
<div style="background:#ff6b6b20;border:2px solid #ff6b6b;border-radius:12px;padding:14px;flex:1;min-width:180px"><strong style="color:#ff6b6b">1️⃣ Call Stack</strong><br>Synchronous code runs first<br><code style="font-size:13px">console.log(1)</code></div>
<div style="background:#a777e320;border:2px solid #a777e3;border-radius:12px;padding:14px;flex:1;min-width:180px"><strong style="color:#a777e3">2️⃣ Microtask Queue</strong><br>Promise.then, queueMicrotask<br><code style="font-size:13px">Promise.resolve().then()</code></div>
<div style="background:#667eea20;border:2px solid #667eea;border-radius:12px;padding:14px;flex:1;min-width:180px"><strong style="color:#667eea">3️⃣ Macrotask Queue</strong><br>setTimeout, setInterval<br><code style="font-size:13px">setTimeout(fn, 0)</code></div>
</div>
<p style="margin-top:12px;color:#666"><strong>Rule:</strong> All sync → All microtasks → One macrotask → All microtasks → Next macrotask...</p>
</div></div>

<div class="ce"><pre>console.<span class="fn">log</span>(<span class="num">1</span>);                           <span class="cm">// sync → runs 1st</span>
<span class="fn">setTimeout</span>(() => console.<span class="fn">log</span>(<span class="num">2</span>), <span class="num">0</span>);     <span class="cm">// macrotask → runs 4th</span>
Promise.<span class="fn">resolve</span>().<span class="fn">then</span>(() => console.<span class="fn">log</span>(<span class="num">3</span>)); <span class="cm">// microtask → runs 3rd</span>
console.<span class="fn">log</span>(<span class="num">4</span>);                           <span class="cm">// sync → runs 2nd</span>

<span class="cm">// Output: 1, 4, 3, 2</span></pre></div></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>🎮 Predict the Output</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">event-loop.js</span><button class="rbtn" onclick="runJS('evl')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-evl">console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => {
  console.log("C");
  Promise.resolve().then(() => console.log("D"));
});

setTimeout(() => console.log("E"), 0);

console.log("F");

// Before running: predict the order!
// A, F = sync (1st, 2nd)
// C, D = microtasks (3rd, 4th)
// B, E = macrotasks (5th, 6th)
// Answer: A, F, C, D, B, E</textarea></div>
<div class="edc-out"><div class="edc-out-l">CONSOLE OUTPUT</div><div class="edc-out-js" id="po-evl"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>JS is single-threaded — one call stack</li><li>Order: sync code → microtasks (Promise.then) → macrotasks (setTimeout)</li><li>Microtasks drain completely before next macrotask</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Classic question: "What is the output?" — Always: all synchronous first, then all microtasks, then macrotasks. Promise.then is a microtask, setTimeout is a macrotask.</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>JS is single-threaded with one call stack</li><li>Order: sync → microtasks (Promise.then) → macrotasks (setTimeout)</li><li>Microtasks drain completely before next macrotask</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> "What is the output?" — All sync code first, then all microtasks (Promise.then), then macrotasks (setTimeout). Classic interview question.</div></div>`}]},{id:`js-debounce`,cat:`js`,icon:`⏱️`,title:`Debounce, Throttle & Event Bubbling`,time:`35 min`,desc:`Performance patterns + how events propagate through the DOM. Event delegation.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>⏱️ Debounce vs Throttle</h2>
<p>Both limit how often a function runs, but differently:</p>

<h3>Debounce — Wait Until User Stops</h3>
<p>Fires only after the user stops triggering for N ms. Perfect for search-as-you-type.</p>
<div class="ce"><pre><span class="kw">function</span> <span class="fn">debounce</span>(fn, delay) {
  <span class="kw">let</span> timer;
  <span class="kw">return</span> (...args) => {
    <span class="fn">clearTimeout</span>(timer);  <span class="cm">// cancel previous</span>
    timer = <span class="fn">setTimeout</span>(() => <span class="fn">fn</span>(...args), delay);  <span class="cm">// start new</span>
  };
}

<span class="cm">// Usage: search input</span>
<span class="kw">const</span> search = <span class="fn">debounce</span>((query) => {
  <span class="fn">fetch</span>(<span class="str">\`/api/search?q=\${query}\`</span>);
}, <span class="num">300</span>);
input.<span class="fn">addEventListener</span>(<span class="str">'input'</span>, e => <span class="fn">search</span>(e.target.value));</pre></div>

<h3>Throttle — Max Once Per Interval</h3>
<p>Fires at most once every N ms. Perfect for scroll/resize events.</p>
<div class="ce"><pre><span class="kw">function</span> <span class="fn">throttle</span>(fn, limit) {
  <span class="kw">let</span> waiting = <span class="kw">false</span>;
  <span class="kw">return</span> (...args) => {
    <span class="kw">if</span> (!waiting) {
      <span class="fn">fn</span>(...args);
      waiting = <span class="kw">true</span>;
      <span class="fn">setTimeout</span>(() => waiting = <span class="kw">false</span>, limit);
    }
  };
}</pre></div></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>🫧 Event Bubbling & Delegation</h2>
<p>When you click a button inside a div inside a section, the click event fires on the button first, then <strong>bubbles up</strong> through every parent element to the document.</p>
<div class="ce"><pre><span class="cm">// Events bubble: child → parent → grandparent → document</span>
element.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, (e) => {
  e.<span class="fn">stopPropagation</span>();  <span class="cm">// stops bubbling</span>
  e.target;              <span class="cm">// element that was actually clicked</span>
  e.currentTarget;       <span class="cm">// element the listener is on</span>
});

<span class="cm">// Event Delegation — ONE listener for MANY children</span>
<span class="cm">// Instead of attaching a listener to each &lt;li&gt;:</span>
list.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, (e) => {
  <span class="kw">if</span> (e.target.<span class="fn">matches</span>(<span class="str">'.item'</span>)) {
    console.<span class="fn">log</span>(<span class="str">"Clicked:"</span>, e.target.textContent);
  }
});</pre></div>

<div class="kbox"><h4>📌 When to Use What</h4>
<ul><li><strong>Debounce</strong> → search input, form validation, window resize</li>
<li><strong>Throttle</strong> → scroll handler, mousemove, game loop</li>
<li><strong>Delegation</strong> → dynamic lists, tables, any container with many clickable children</li></ul></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">dbc.js</span><button class="rbtn" onclick="runJS('dbc')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-dbc">// Debounce implementation
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// Throttle implementation
function throttle(fn, limit) {
  let waiting = false;
  return (...args) => {
    if (!waiting) {
      fn(...args);
      waiting = true;
      setTimeout(() => waiting = false, limit);
    }
  };
}

// Demo
const log = debounce((msg) => console.log("Debounced:", msg), 300);
log("a"); log("b"); log("c"); // only "c" fires after 300ms

const tlog = throttle((msg) => console.log("Throttled:", msg), 200);
tlog("1"); tlog("2"); tlog("3"); // only "1" fires immediately

setTimeout(() => console.log("(wait for debounce...)"), 500);</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-dbc"></div></div></div></div><div class="viz"><div class="viz-title">⏱️ Debounce vs Throttle</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px"><strong style="color:#667eea">Debounce</strong><br>Waits until user STOPS<br>typing...typing...typing...[300ms]→FIRE<br><br>Use: search input, resize</div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px"><strong style="color:#a777e3">Throttle</strong><br>Max once per interval<br>FIRE...wait...FIRE...wait...FIRE<br><br>Use: scroll, mousemove</div></div></div><div class="itip"><strong>🏢 Interview:</strong> "Implement debounce." — Return a function that clears and resets a timer on each call. Only the last call fires after the delay. Used for search-as-you-type.</div></div>`}]},{id:`js-classes`,cat:`js`,icon:`🏛️`,title:`ES6 Classes & Prototypes`,time:`40 min`,desc:`class, constructor, extends, super — the prototype chain. Needed for React Error Boundaries.`,sections:[{tab:`💻 Examples`,html:`<div class="ls"><h2>🏛️ ES6 Class Syntax</h2>
<p>Classes are syntactic sugar over JavaScript's prototype-based inheritance. They make OOP patterns cleaner.</p>
<div class="ce"><pre><span class="kw">class</span> <span class="fn">Animal</span> {
  <span class="fn">constructor</span>(name, sound) {
    <span class="kw">this</span>.name = name;
    <span class="kw">this</span>.sound = sound;
  }

  <span class="fn">speak</span>() {
    <span class="kw">return</span> <span class="str">\`\${this.name} says \${this.sound}\`</span>;
  }
}

<span class="cm">// Inheritance with extends</span>
<span class="kw">class</span> <span class="fn">Dog</span> <span class="kw">extends</span> <span class="fn">Animal</span> {
  <span class="fn">constructor</span>(name) {
    <span class="kw">super</span>(name, <span class="str">"Woof"</span>);  <span class="cm">// MUST call super() before using this</span>
  }

  <span class="fn">fetch</span>(item) {
    <span class="kw">return</span> <span class="str">\`\${this.name} fetches \${item}\`</span>;
  }
}

<span class="kw">const</span> rex = <span class="kw">new</span> <span class="fn">Dog</span>(<span class="str">"Rex"</span>);
rex.<span class="fn">speak</span>();            <span class="cm">// "Rex says Woof" — inherited</span>
rex.<span class="fn">fetch</span>(<span class="str">"ball"</span>);      <span class="cm">// "Rex fetches ball" — own method</span>
rex <span class="kw">instanceof</span> Dog;     <span class="cm">// true</span>
rex <span class="kw">instanceof</span> Animal;  <span class="cm">// true — prototype chain</span></pre></div></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>🔗 The Prototype Chain</h2>
<p>Every object has a hidden <code class="il">[[Prototype]]</code> link. When you access a property, JS searches: object → its prototype → prototype's prototype → ... → null.</p>
<div class="ce"><pre><span class="cm">// rex → Dog.prototype → Animal.prototype → Object.prototype → null</span>
rex.<span class="fn">speak</span>();     <span class="cm">// found on Animal.prototype</span>
rex.<span class="fn">toString</span>(); <span class="cm">// found on Object.prototype</span></pre></div>

<div class="itip"><strong>⚛️ React:</strong> Error Boundaries require <code class="il">class extends React.Component</code> with <code class="il">componentDidCatch</code> — there's no hook equivalent yet. Also, understanding prototypes explains why <code class="il">typeof [] === "object"</code>.</div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">cls2.js</span><button class="rbtn" onclick="runJS('cls2')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-cls2">class Animal {
  constructor(name, sound) {
    this.name = name;
    this.sound = sound;
  }
  speak() { return this.name + " says " + this.sound; }
}

class Dog extends Animal {
  constructor(name) { super(name, "Woof"); }
  fetch(item) { return this.name + " fetches " + item; }
}

const rex = new Dog("Rex");
console.log(rex.speak());
console.log(rex.fetch("ball"));
console.log("instanceof Dog:", rex instanceof Dog);
console.log("instanceof Animal:", rex instanceof Animal);

// Prototype chain
console.log("
Prototype chain:");
console.log("rex → Dog.prototype → Animal.prototype → Object.prototype");</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-cls2"></div></div></div></div><div class="viz"><div class="viz-title">🔗 Prototype Chain</div><div style="font-family:sans-serif;font-size:.85rem"><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:10px;text-align:center;margin-bottom:4px"><strong>rex</strong> (instance)</div><div style="text-align:center;color:#888">↓ __proto__</div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:10px;text-align:center;margin-bottom:4px"><strong>Dog.prototype</strong> — fetch()</div><div style="text-align:center;color:#888">↓ __proto__</div><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:10px;text-align:center;margin-bottom:4px"><strong>Animal.prototype</strong> — speak()</div><div style="text-align:center;color:#888">↓ __proto__</div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:10px;text-align:center"><strong>Object.prototype</strong> — toString()</div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>class is sugar over prototypes</li><li>extends for inheritance, super() in constructor</li><li>instanceof checks prototype chain</li><li>React Error Boundaries need class components</li></ul></div></div>`}]},{id:`js-copy`,cat:`js`,icon:`📋`,title:`Shallow vs Deep Copy`,time:`25 min`,desc:`Spread copies one level. structuredClone for deep. Critical for React immutable state.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>📋 The Copy Problem</h2><p>In JavaScript, objects and arrays are <strong>references</strong>. Assigning one to another doesn't copy — they both point to the same data in memory.</p><div class="ce"><pre>const original = { name: "Alice", address: { city: "NYC" } };

// ❌ NOT a copy — both point to same object
const fake = original;
fake.name = "Bob";
console.log(original.name);  // "Bob" — mutated!</pre></div><h3>Shallow Copy (1 level)</h3><div class="ce"><pre>const shallow = { ...original };
shallow.name = "Carol";        // ✅ independent
shallow.address.city = "LA";   // ❌ nested still shared!</pre></div><h3>Deep Copy (all levels)</h3><div class="ce"><pre>const deep = structuredClone(original);  // modern
const deep2 = JSON.parse(JSON.stringify(original));  // older</pre></div></div>`},{tab:`🎯 Visual`,html:`<div class="ls"><h2>🎯 Reference vs Copy</h2><div class="viz"><div class="viz-title">🔍 What Happens in Memory</div><div style="font-family:sans-serif;font-size:.85rem"><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px"><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:14px;text-align:center"><strong style="color:#ff6b6b">❌ Reference</strong><br><code>b = a</code><br><div style="margin-top:8px;font-size:.8rem">Both point to<br>SAME object</div><div style="background:#ff6b6b;color:#fff;padding:6px;border-radius:6px;margin-top:6px;font-size:.78rem">Change b → a changes too</div></div><div style="background:#ffe66d20;border:2px solid #ffe66d;border-radius:10px;padding:14px;text-align:center"><strong style="color:#a07800">⚠️ Shallow</strong><br><code>{...a}</code><br><div style="margin-top:8px;font-size:.8rem">Top level copied<br>Nested = shared</div><div style="background:#ffe66d;padding:6px;border-radius:6px;margin-top:6px;font-size:.78rem">Safe for flat objects</div></div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:14px;text-align:center"><strong style="color:#51cf66">✅ Deep</strong><br><code>structuredClone(a)</code><br><div style="margin-top:8px;font-size:.8rem">Everything copied<br>Fully independent</div><div style="background:#51cf66;color:#fff;padding:6px;border-radius:6px;margin-top:6px;font-size:.78rem">Safe for nested</div></div></div></div></div><div class="kbox"><h4>📌 React Rule</h4><ul><li>State must be updated immutably — never mutate</li><li>Spread for flat: <code class="il">setUser({...user, name: "new"})</code></li><li>Deep nested: flatten state or use structuredClone/Immer</li></ul></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">cpy.js</span><button class="rbtn" onclick="runJS('cpy')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-cpy">const original = { name: "Alice", address: { city: "NYC" } };

// Reference (NOT a copy)
const ref = original;
ref.name = "Bob";
console.log("Reference mutation:", original.name); // "Bob"!

// Shallow copy (spread)
original.name = "Alice";
const shallow = { ...original };
shallow.name = "Carol";
console.log("Shallow top-level:", original.name); // "Alice" ✅
shallow.address.city = "LA";
console.log("Shallow nested:", original.address.city); // "LA" ❌

// Deep copy
original.address.city = "NYC";
const deep = structuredClone(original);
deep.address.city = "Boston";
console.log("Deep nested:", original.address.city); // "NYC" ✅</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-cpy"></div></div></div></div><div class="itip"><strong>🏢 Interview:</strong> "How do you deep copy in JS?" — structuredClone() for modern. JSON.parse(JSON.stringify(x)) for older code (but loses functions/undefined). Spread only copies 1 level.</div></div>`}]},{id:`js-errors`,cat:`js`,icon:`🚨`,title:`Error Handling & Timers`,time:`30 min`,desc:`try/catch/finally, custom errors, setTimeout/setInterval, cleanup patterns.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>🚨 try/catch/finally</h2>
<div class="ce"><pre><span class="kw">try</span> {
  <span class="kw">const</span> data = JSON.<span class="fn">parse</span>(badJSON);
  <span class="cm">// if this throws, jump to catch</span>
} <span class="kw">catch</span> (err) {
  console.<span class="fn">error</span>(<span class="str">"Parse failed:"</span>, err.message);
} <span class="kw">finally</span> {
  console.<span class="fn">log</span>(<span class="str">"Always runs — cleanup here"</span>);
  <span class="cm">// close connections, hide spinners, etc.</span>
}

<span class="cm">// Throw custom errors</span>
<span class="kw">function</span> <span class="fn">divide</span>(a, b) {
  <span class="kw">if</span> (b === <span class="num">0</span>) <span class="kw">throw new</span> Error(<span class="str">"Cannot divide by zero"</span>);
  <span class="kw">return</span> a / b;
}

<span class="cm">// Async error handling</span>
<span class="kw">async function</span> <span class="fn">fetchData</span>() {
  <span class="kw">try</span> {
    <span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(url);
    <span class="kw">if</span> (!res.ok) <span class="kw">throw new</span> Error(<span class="str">\`HTTP \${res.status}\`</span>);
    <span class="kw">return await</span> res.<span class="fn">json</span>();
  } <span class="kw">catch</span> (err) {
    console.<span class="fn">error</span>(err);
    <span class="kw">return</span> <span class="kw">null</span>;
  }
}</pre></div></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>⏰ Timers</h2>
<div class="ce"><pre><span class="cm">// setTimeout — run ONCE after delay</span>
<span class="kw">const</span> id = <span class="fn">setTimeout</span>(() => {
  console.<span class="fn">log</span>(<span class="str">"Runs after 2 seconds"</span>);
}, <span class="num">2000</span>);
<span class="fn">clearTimeout</span>(id);  <span class="cm">// cancel before it fires</span>

<span class="cm">// setInterval — REPEAT every N ms</span>
<span class="kw">const</span> id2 = <span class="fn">setInterval</span>(() => {
  console.<span class="fn">log</span>(<span class="str">"Every second"</span>);
}, <span class="num">1000</span>);
<span class="fn">clearInterval</span>(id2);  <span class="cm">// stop repeating</span></pre></div>

<div class="itip"><strong>⚛️ React:</strong> Always clear timers in useEffect cleanup: <code class="il">useEffect(() => { const id = setInterval(fn, 1000); return () => clearInterval(id); }, [])</code></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">err.js</span><button class="rbtn" onclick="runJS('err')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-err">// try/catch/finally
try {
  const data = JSON.parse("{bad json}");
} catch (err) {
  console.log("Caught:", err.message);
} finally {
  console.log("Finally always runs");
}

// Custom errors
function divide(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}

try {
  console.log("10/2 =", divide(10, 2));
  console.log("10/0 =", divide(10, 0));
} catch(e) {
  console.log("Error:", e.message);
}

// Timer demo
console.log("
Timers:");
const id = setTimeout(() => console.log("After 100ms"), 100);
console.log("Timer ID:", id);</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-err"></div></div></div></div><div class="viz"><div class="viz-title">🚨 Error Handling Flow</div><div style="font-family:sans-serif;font-size:.85rem"><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><div style="background:#667eea;color:#fff;padding:8px 14px;border-radius:8px;font-weight:bold">try { }</div><div style="color:#888">→ error? →</div><div style="background:#ff6b6b;color:#fff;padding:8px 14px;border-radius:8px;font-weight:bold">catch(e) { }</div><div style="color:#888">→ always →</div><div style="background:#51cf66;color:#fff;padding:8px 14px;border-radius:8px;font-weight:bold">finally { }</div></div><p style="margin-top:8px;color:#888;font-size:.8rem">finally runs whether error occurred or not — cleanup code goes here</p></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>try/catch/finally for error handling</li><li>finally always runs — for cleanup</li><li>throw new Error() for custom errors</li><li>async errors: use try/catch with await</li></ul></div></div>`}]},{id:`js-dom`,cat:`js`,icon:`🌐`,title:`DOM Manipulation`,time:`50 min`,desc:`Select, create, modify, and remove elements. Event listeners. The foundation before React.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>🌐 What Is the DOM?</h2>
<p>The DOM (Document Object Model) is JavaScript's interface to the HTML page. It represents every element as an object you can read and modify. React abstracts this away with a Virtual DOM, but understanding the real DOM is essential.</p></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>🔍 Selecting Elements</h2>
<div class="ce"><pre><span class="cm">// Modern selectors — use these</span>
<span class="kw">const</span> el = document.<span class="fn">querySelector</span>(<span class="str">'.card'</span>);         <span class="cm">// first match</span>
<span class="kw">const</span> all = document.<span class="fn">querySelectorAll</span>(<span class="str">'.card'</span>);     <span class="cm">// all matches (NodeList)</span>
<span class="kw">const</span> byId = document.<span class="fn">getElementById</span>(<span class="str">'hero'</span>);       <span class="cm">// by ID</span>

<span class="cm">// querySelector accepts any CSS selector</span>
document.<span class="fn">querySelector</span>(<span class="str">'nav a.active'</span>);           <span class="cm">// complex selector</span>
document.<span class="fn">querySelector</span>(<span class="str">'[data-id="42"]'</span>);         <span class="cm">// attribute selector</span></pre></div></div>`},{tab:`🎯 ✏️ Modifying Ele…`,html:`<div class="ls"><h2>✏️ Modifying Elements</h2>
<div class="ce"><pre><span class="cm">// Text content (safe — escapes HTML)</span>
el.textContent = <span class="str">"Safe text"</span>;

<span class="cm">// HTML content (dangerous — XSS risk!)</span>
el.innerHTML = <span class="str">"&lt;b&gt;Bold&lt;/b&gt;"</span>;

<span class="cm">// Classes</span>
el.classList.<span class="fn">add</span>(<span class="str">'active'</span>);
el.classList.<span class="fn">remove</span>(<span class="str">'hidden'</span>);
el.classList.<span class="fn">toggle</span>(<span class="str">'open'</span>);
el.classList.<span class="fn">contains</span>(<span class="str">'active'</span>);  <span class="cm">// true/false</span>

<span class="cm">// Styles</span>
el.style.color = <span class="str">"red"</span>;
el.style.backgroundColor = <span class="str">"blue"</span>;  <span class="cm">// camelCase!</span>

<span class="cm">// Attributes</span>
el.<span class="fn">setAttribute</span>(<span class="str">'data-id'</span>, <span class="str">'42'</span>);
el.<span class="fn">getAttribute</span>(<span class="str">'data-id'</span>);  <span class="cm">// "42"</span></pre></div></div>`},{tab:`💼 ➕ Creating & Rem…`,html:`<div class="ls"><h2>➕ Creating & Removing Elements</h2>
<div class="ce"><pre><span class="cm">// Create</span>
<span class="kw">const</span> div = document.<span class="fn">createElement</span>(<span class="str">'div'</span>);
div.textContent = <span class="str">"I'm new!"</span>;
div.classList.<span class="fn">add</span>(<span class="str">'card'</span>);

<span class="cm">// Insert</span>
container.<span class="fn">appendChild</span>(div);            <span class="cm">// append at end</span>
container.<span class="fn">prepend</span>(div);                <span class="cm">// insert at beginning</span>
container.<span class="fn">insertBefore</span>(div, existing); <span class="cm">// before specific element</span>

<span class="cm">// Remove</span>
el.<span class="fn">remove</span>();  <span class="cm">// removes itself from DOM</span></pre></div></div>`},{tab:`🔧 🎧 Event Listener…`,html:`<div class="ls"><h2>🎧 Event Listeners</h2>
<div class="ce"><pre><span class="cm">// Add listener</span>
button.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, (e) => {
  console.<span class="fn">log</span>(<span class="str">'Clicked!'</span>, e.target);
});

<span class="cm">// Remove listener (must use named function)</span>
<span class="kw">function</span> <span class="fn">handler</span>(e) { console.<span class="fn">log</span>(e); }
button.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, handler);
button.<span class="fn">removeEventListener</span>(<span class="str">'click'</span>, handler);

<span class="cm">// Common events: click, input, change, submit, keydown, mouseover, scroll</span></pre></div>
<div class="itip"><strong>⚛️ React:</strong> React handles DOM for you via the Virtual DOM. But knowing real DOM operations helps debug, understand performance, and work with third-party libraries that manipulate the DOM directly.</div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">dom.js</span><button class="rbtn" onclick="runJS('dom')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-dom">// DOM is not available in this console
// But here's how it works:
console.log("=== Selecting ===");
console.log('document.querySelector(".card")');
console.log('document.querySelectorAll("li")');
console.log('document.getElementById("hero")');

console.log("
=== Modifying ===");
console.log('el.textContent = "Safe text"');
console.log('el.classList.add("active")');
console.log('el.style.color = "red"');

console.log("
=== Creating ===");
console.log('const div = document.createElement("div")');
console.log('container.appendChild(div)');
console.log('el.remove()');

console.log("
=== Events ===");
console.log('btn.addEventListener("click", (e) => {})');
console.log('Common: click, input, change, submit, keydown');</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-dom"></div></div></div></div><div class="viz"><div class="viz-title">🌐 DOM Methods</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px"><strong style="color:#667eea">Select</strong><br>querySelector(".card")<br>querySelectorAll("li")<br>getElementById("hero")</div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px"><strong style="color:#a777e3">Modify</strong><br>.textContent = "text"<br>.classList.add("active")<br>.style.color = "red"</div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:12px"><strong style="color:#51cf66">Create</strong><br>createElement("div")<br>appendChild(el)<br>el.remove()</div><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:12px"><strong style="color:#ff6b6b">Events</strong><br>addEventListener("click")<br>e.target / e.currentTarget<br>e.preventDefault()</div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>querySelector for selection, textContent for safe text</li><li>classList for toggling classes</li><li>createElement + appendChild to add elements</li><li>addEventListener for events (click, input, submit)</li></ul></div></div>`}]},{id:`js-modules`,cat:`js`,icon:`📦`,title:`ES6 Modules (import/export)`,time:`25 min`,desc:`Organize code into files. Named vs default exports, dynamic imports for code splitting.`,sections:[{tab:`📖 Named`,html:`<div class="ls"><h2>📦 Named Exports</h2><p>Multiple exports per file. Import with <strong>curly braces</strong>.</p><div class="ce"><pre>// utils.js
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export const PI = 3.14159;

// app.js — must use exact names + curly braces
import { add, subtract } from './utils.js';
import { add as sum } from './utils.js';  // rename</pre></div></div>`},{tab:`📦 Default`,html:`<div class="ls"><h2>📦 Default Export</h2><p>One per file. Import <strong>without</strong> curly braces. Any name works.</p><div class="ce"><pre>// Button.jsx
export default function Button({ label }) {
  return &lt;button&gt;{label}&lt;/button&gt;;
}

// app.jsx — no braces, any name
import Button from './Button';
import MyBtn from './Button';  // same thing</pre></div><h3>Dynamic Import (Code Splitting)</h3><div class="ce"><pre>const module = await import('./heavyModule.js');
// React.lazy uses this:
const Lazy = React.lazy(() => import('./Heavy'));</pre></div></div>`},{tab:`🎯 Visual`,html:`<div class="ls"><h2>🎯 Named vs Default</h2><div class="viz"><div class="viz-title">⚖️ Comparison</div><table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:.88rem"><thead><tr style="background:#667eea;color:#fff"><th style="padding:10px 14px;text-align:left">Feature</th><th style="padding:10px 14px;text-align:left">Named</th><th style="padding:10px 14px;text-align:left">Default</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px">Per file</td><td style="padding:10px 14px">Multiple ∞</td><td style="padding:10px 14px">Only 1</td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px">Import syntax</td><td style="padding:10px 14px"><code>{ name }</code></td><td style="padding:10px 14px"><code>anyName</code></td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px">Must match name?</td><td style="padding:10px 14px">Yes</td><td style="padding:10px 14px">No</td></tr><tr><td style="padding:10px 14px">React convention</td><td style="padding:10px 14px">Utilities, hooks</td><td style="padding:10px 14px">Components</td></tr></tbody></table></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">mod.js</span><button class="rbtn" onclick="runJS('mod')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-mod">// ES6 Modules (can't run in console, but showing patterns)
console.log("=== Named exports ===");
console.log("export const add = (a,b) => a+b;");
console.log("import { add } from './utils.js';");

console.log("
=== Default export ===");
console.log("export default function Button() {}");
console.log("import Button from './Button';");
console.log("import MyBtn from './Button'; // any name!");

console.log("
=== Dynamic import ===");
console.log("const mod = await import('./heavy.js');");
console.log("React.lazy(() => import('./Component'));");

console.log("
=== Named vs Default ===");
console.log("Named: multiple per file, { curly braces }");
console.log("Default: one per file, no braces, any name");</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-mod"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Named: multiple per file, { curly braces }</li><li>Default: one per file, no braces, any name</li><li>Dynamic import() for code splitting</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Named vs default exports — Named must match name with { }, default can use any name without braces. React components = default, utilities = named.</div></div>`}]},{id:`js-callbacks`,cat:`js`,icon:`📞`,title:`Callbacks & Higher-Order Functions`,time:`30 min`,desc:`Functions that take/return functions — the foundation of .map, event handlers, and React patterns.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>📞 What Is a Callback?</h2>
<p>A callback is a function passed as an argument to another function, to be "called back" later. You've already used them — every <code class="il">.map()</code>, <code class="il">.filter()</code>, and <code class="il">addEventListener</code> uses callbacks.</p>
<div class="ce"><pre><span class="cm">// The arrow function IS the callback</span>
[<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>].<span class="fn">map</span>(<span class="str">n => n * 2</span>);            <span class="cm">// callback: n => n * 2</span>
button.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, <span class="str">() => ...</span>); <span class="cm">// callback: () => ...</span>
<span class="fn">setTimeout</span>(<span class="str">() => console.log("done")</span>, <span class="num">1000</span>);  <span class="cm">// callback: () => ...</span></pre></div></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>🔝 Higher-Order Functions (HOF)</h2>
<p>A function that <strong>takes a function as argument</strong> or <strong>returns a function</strong>.</p>
<div class="ce"><pre><span class="cm">// Takes a function — .map, .filter, addEventListener</span>
<span class="kw">const</span> results = data.<span class="fn">map</span>(item => item.name);  <span class="cm">// map is the HOF</span>

<span class="cm">// Returns a function — factory pattern</span>
<span class="kw">function</span> <span class="fn">createGreeter</span>(greeting) {
  <span class="kw">return</span> (name) => <span class="str">\`\${greeting}, \${name}!\`</span>;
}
<span class="kw">const</span> hi = <span class="fn">createGreeter</span>(<span class="str">"Hello"</span>);
<span class="fn">hi</span>(<span class="str">"Alice"</span>);  <span class="cm">// "Hello, Alice!"</span>
<span class="fn">hi</span>(<span class="str">"Bob"</span>);    <span class="cm">// "Hello, Bob!"</span></pre></div>

<div class="itip"><strong>⚛️ React:</strong> Every event handler, useEffect callback, and .map() renderer uses this pattern. Understanding HOF makes React intuitive — components ARE higher-order functions that take props and return JSX.</div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">cb.js</span><button class="rbtn" onclick="runJS('cb')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-cb">// Callbacks
function doMath(a, b, callback) {
  const result = callback(a, b);
  console.log("Result:", result);
}

doMath(5, 3, (a, b) => a + b);  // add
doMath(5, 3, (a, b) => a * b);  // multiply

// Higher-order function (returns function)
function createGreeter(greeting) {
  return (name) => greeting + ", " + name + "!";
}
const hi = createGreeter("Hello");
const hey = createGreeter("Hey");
console.log(hi("Alice"));
console.log(hey("Bob"));

// Array HOFs
const nums = [1, 2, 3, 4, 5];
console.log("map:", nums.map(n => n * 2));
console.log("filter:", nums.filter(n => n > 3));
console.log("reduce:", nums.reduce((sum, n) => sum + n, 0));</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-cb"></div></div></div></div><div class="viz"><div class="viz-title">📞 Callback Pattern</div><div style="font-family:sans-serif;font-size:.85rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:12px;padding:14px"><strong style="color:#667eea">Higher-Order Function</strong> receives a function<br><code style="font-size:.82rem">[1,2,3].map(<span style="color:#a777e3">n => n * 2</span>)</code><br><br>The purple part is the <strong>callback</strong> — it's "called back" for each element.<br><br>Examples: .map(), .filter(), addEventListener(), setTimeout()</div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Callback = function passed as argument</li><li>HOF = function that takes/returns functions</li><li>Every .map(), .filter(), addEventListener uses callbacks</li><li>Foundation of all async patterns in JS</li></ul></div></div>`}]},{id:`js-currying`,cat:`js`,icon:`🍛`,title:`Currying & Composition`,time:`30 min`,desc:`Transform functions to take one arg at a time. Compose small functions into pipelines.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>🍛 Currying</h2>
<p>Transform a function with multiple arguments into a chain of functions that each take one argument.</p>
<div class="ce"><pre><span class="cm">// Normal</span>
<span class="kw">const</span> <span class="fn">add</span> = (a, b) => a + b;
<span class="fn">add</span>(<span class="num">2</span>, <span class="num">3</span>);  <span class="cm">// 5</span>

<span class="cm">// Curried</span>
<span class="kw">const</span> <span class="fn">add</span> = (a) => (b) => a + b;
<span class="fn">add</span>(<span class="num">2</span>)(<span class="num">3</span>);  <span class="cm">// 5</span>

<span class="cm">// Why? Create specialized versions</span>
<span class="kw">const</span> add5 = <span class="fn">add</span>(<span class="num">5</span>);  <span class="cm">// returns (b) => 5 + b</span>
<span class="fn">add5</span>(<span class="num">10</span>);  <span class="cm">// 15</span>
<span class="fn">add5</span>(<span class="num">20</span>);  <span class="cm">// 25</span></pre></div></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>🔗 Function Composition</h2>
<p>Chain small, single-purpose functions into a pipeline.</p>
<div class="ce"><pre><span class="kw">const</span> <span class="fn">double</span> = x => x * <span class="num">2</span>;
<span class="kw">const</span> <span class="fn">addOne</span> = x => x + <span class="num">1</span>;
<span class="kw">const</span> <span class="fn">square</span> = x => x * x;

<span class="cm">// Manual: read right-to-left</span>
<span class="fn">square</span>(<span class="fn">addOne</span>(<span class="fn">double</span>(<span class="num">3</span>)));  <span class="cm">// square(7) = 49</span>

<span class="cm">// pipe utility (left-to-right, more readable)</span>
<span class="kw">const</span> <span class="fn">pipe</span> = (...fns) => x => fns.<span class="fn">reduce</span>((v, f) => <span class="fn">f</span>(v), x);
<span class="kw">const</span> transform = <span class="fn">pipe</span>(double, addOne, square);
<span class="fn">transform</span>(<span class="num">3</span>);  <span class="cm">// double(3)=6 → addOne(6)=7 → square(7)=49</span></pre></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">cur.js</span><button class="rbtn" onclick="runJS('cur')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-cur">// Currying
const add = a => b => a + b;
const add5 = add(5);
console.log("add5(10):", add5(10));
console.log("add5(20):", add5(20));
console.log("add(2)(3):", add(2)(3));

// Composition
const double = x => x * 2;
const addOne = x => x + 1;
const square = x => x * x;

// Manual: right-to-left
console.log("compose:", square(addOne(double(3))));

// Pipe: left-to-right
const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);
const transform = pipe(double, addOne, square);
console.log("pipe(3):", transform(3)); // 3→6→7→49</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-cur"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Currying: f(a,b) → f(a)(b)</li><li>Creates specialized functions from general ones</li><li>pipe() composes left-to-right</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Currying converts multi-arg functions into chains of single-arg functions. Useful for creating reusable specialized functions like validators and formatters.</div><div class="viz"><div class="viz-title">🍛 Currying Visualization</div><div style="font-family:sans-serif;font-size:.85rem"><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><div style="background:#667eea;color:#fff;padding:8px 14px;border-radius:8px">add(2)</div><div style="color:#888">→ returns</div><div style="background:#a777e3;color:#fff;padding:8px 14px;border-radius:8px">(b) => 2 + b</div><div style="color:#888">→ call with 3</div><div style="background:#51cf66;color:#fff;padding:8px 14px;border-radius:8px">= 5</div></div><p style="margin-top:8px;color:#888;font-size:.82rem">Each call returns a new function until all args are provided</p></div></div></div>`}]},{id:`js-pure`,cat:`js`,icon:`💎`,title:`Pure Functions & Immutability`,time:`25 min`,desc:`Same input = same output, no side effects. The philosophy behind React state management.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>💎 Pure Functions</h2>
<p>A pure function: (1) always returns the same output for the same input, (2) has <strong>no side effects</strong> (doesn't modify anything outside itself).</p>
<div class="ce"><pre><span class="cm">// ✅ Pure — predictable, testable</span>
<span class="kw">const</span> <span class="fn">add</span> = (a, b) => a + b;
<span class="kw">const</span> <span class="fn">double</span> = arr => arr.<span class="fn">map</span>(x => x * <span class="num">2</span>);

<span class="cm">// ❌ Impure — modifies external state</span>
<span class="kw">let</span> total = <span class="num">0</span>;
<span class="kw">function</span> <span class="fn">addToTotal</span>(n) { total += n; <span class="kw">return</span> total; }

<span class="cm">// ❌ Impure — mutates the input</span>
<span class="kw">function</span> <span class="fn">addItem</span>(arr, item) { arr.<span class="fn">push</span>(item); <span class="kw">return</span> arr; }

<span class="cm">// ✅ Pure version — new array, no mutation</span>
<span class="kw">const</span> <span class="fn">addItem</span> = (arr, item) => [...arr, item];</pre></div></div>`},{tab:`💼 Patterns`,html:`<div class="ls"><h2>🔒 Immutable Patterns for React</h2>
<div class="ce"><pre><span class="cm">// Arrays — NEVER mutate, always return new</span>
<span class="kw">const</span> added = [...arr, newItem];                     <span class="cm">// add</span>
<span class="kw">const</span> removed = arr.<span class="fn">filter</span>(item => item.id !== id);    <span class="cm">// remove</span>
<span class="kw">const</span> updated = arr.<span class="fn">map</span>(item =>
  item.id === id ? { ...item, done: <span class="kw">true</span> } : item     <span class="cm">// update one</span>
);

<span class="cm">// Objects — spread to create new</span>
<span class="kw">const</span> updated = { ...user, name: <span class="str">"Bob"</span> };

<span class="cm">// Object.freeze — shallow immutability</span>
<span class="kw">const</span> config = Object.<span class="fn">freeze</span>({ api: <span class="str">"/v1"</span> });
config.api = <span class="str">"/v2"</span>;  <span class="cm">// silently fails (strict mode: error)</span></pre></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">pur.js</span><button class="rbtn" onclick="runJS('pur')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-pur">// Pure function — same input = same output
const add = (a, b) => a + b;
console.log("Pure:", add(2, 3), add(2, 3)); // always 5

// Impure — modifies external state
let total = 0;
function addToTotal(n) { total += n; return total; }
console.log("Impure:", addToTotal(5), addToTotal(5)); // 5, 10!

// Immutable patterns (React state)
const arr = [1, 2, 3];
const added = [...arr, 4];
const removed = arr.filter(n => n !== 2);
const updated = arr.map(n => n === 2 ? 20 : n);
console.log("original:", arr);
console.log("added:", added);
console.log("removed:", removed);
console.log("updated:", updated);</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-pur"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Pure: same input → same output, no side effects</li><li>React state must be updated immutably</li><li>Use spread, filter, map — never push/mutate</li></ul></div><div class="itip"><strong>⚛️ React:</strong> Components should be pure. State updates must be immutable: setItems([...items, new]) not items.push().</div><div class="viz"><div class="viz-title">💎 Pure vs Impure</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:12px"><strong style="color:#51cf66">✅ Pure</strong><br>Same input → same output<br>No side effects<br>Predictable, testable<br><br><code>const add = (a,b) => a+b</code></div><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:12px"><strong style="color:#ff6b6b">❌ Impure</strong><br>Modifies external state<br>Has side effects<br>Unpredictable<br><br><code>let total=0; fn(n){total+=n}</code></div></div></div></div>`}]},{id:`js-recursion`,cat:`js`,icon:`🔁`,title:`Recursion`,time:`40 min`,desc:`Functions that call themselves — tree traversal, nested data flattening, coding challenges.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>🔁 What Is Recursion?</h2>
<p>A function that calls itself until it hits a <strong>base case</strong> (stopping condition). Without a base case → infinite loop → stack overflow.</p>
<div class="ce"><pre><span class="cm">// Factorial: 5! = 5 × 4 × 3 × 2 × 1 = 120</span>
<span class="kw">function</span> <span class="fn">factorial</span>(n) {
  <span class="kw">if</span> (n <= <span class="num">1</span>) <span class="kw">return</span> <span class="num">1</span>;            <span class="cm">// base case!</span>
  <span class="kw">return</span> n * <span class="fn">factorial</span>(n - <span class="num">1</span>);    <span class="cm">// recursive call</span>
}
<span class="cm">// factorial(5) → 5 * factorial(4) → 5 * 4 * factorial(3) → ... → 120</span></pre></div></div>`},{tab:`💻 Examples`,html:`<div class="ls"><h2>🌳 Practical Examples</h2>
<h3>Flatten Nested Arrays</h3>
<div class="ce"><pre><span class="kw">function</span> <span class="fn">flatten</span>(arr) {
  <span class="kw">return</span> arr.<span class="fn">reduce</span>((flat, item) =>
    flat.<span class="fn">concat</span>(Array.<span class="fn">isArray</span>(item) ? <span class="fn">flatten</span>(item) : item)
  , []);
}
<span class="fn">flatten</span>([<span class="num">1</span>, [<span class="num">2</span>, [<span class="num">3</span>, [<span class="num">4</span>]]]]); <span class="cm">// [1, 2, 3, 4]</span></pre></div>

<h3>Deep Object Traversal</h3>
<div class="ce"><pre><span class="kw">function</span> <span class="fn">deepGet</span>(obj, path) {
  <span class="kw">const</span> keys = path.<span class="fn">split</span>(<span class="str">'.'</span>);
  <span class="kw">if</span> (keys.length === <span class="num">0</span> || !obj) <span class="kw">return</span> obj;  <span class="cm">// base case</span>
  <span class="kw">return</span> <span class="fn">deepGet</span>(obj[keys[<span class="num">0</span>]], keys.<span class="fn">slice</span>(<span class="num">1</span>).<span class="fn">join</span>(<span class="str">'.'</span>));
}
<span class="fn">deepGet</span>({ a: { b: { c: <span class="num">42</span> } } }, <span class="str">'a.b.c'</span>);  <span class="cm">// 42</span></pre></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Recursion Lab</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">recursion.js</span><button class="rbtn" onclick="runJS('rec')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-rec">function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log("5! =", factorial(5));

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n-1) + fibonacci(n-2);
}
console.log("fib(8) =", fibonacci(8));

function flatten(arr) {
  return arr.reduce((flat, item) =>
    flat.concat(Array.isArray(item) ? flatten(item) : item), []);
}
console.log("flatten:", flatten([1, [2, [3, [4, [5]]]]]));

function sum(arr) {
  if (arr.length === 0) return 0;
  return arr[0] + sum(arr.slice(1));
}
console.log("sum:", sum([1,2,3,4,5]));</textarea></div>
<div class="edc-out"><div class="edc-out-l">CONSOLE OUTPUT</div><div class="edc-out-js" id="po-rec"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Named exports: multiple per file, import with { curly braces }</li><li>Default export: one per file, import without braces</li><li>Dynamic import() for code splitting / lazy loading</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> "Named vs default exports?" — Named: multiple per file, must match name, curly braces. Default: one per file, any name, no braces. React components are usually default exports.</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Currying transforms f(a,b) into f(a)(b)</li><li>Useful for creating specialized functions from general ones</li><li>pipe() composes functions left-to-right (readable)</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> "What is currying?" — Converting a function that takes multiple arguments into a chain of single-argument functions. Useful for creating reusable, specialized functions.</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Pure: same input → same output, no side effects</li><li>Impure: modifies external state or has unpredictable output</li><li>React state must be updated immutably (spread, filter, map)</li></ul></div><div class="itip"><strong>⚛️ React:</strong> Components should be pure — same props = same output. State updates must be immutable: <code class="il">setItems([...items, newItem])</code>, never <code class="il">items.push()</code>.</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Every recursion needs a BASE CASE to stop</li><li>Without base case → infinite loop → stack overflow</li><li>Used for: tree traversal, nested data, divide-and-conquer</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Common coding challenges: fibonacci, factorial, flatten nested arrays, deep clone objects, tree traversal (DOM, file systems).</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Every recursion needs a BASE CASE</li><li>No base case → stack overflow</li><li>Used for trees, nested data, divide-and-conquer</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Common challenges: fibonacci, factorial, flatten arrays, deep clone, tree traversal.</div><div class="viz"><div class="viz-title">🔁 Recursion Call Stack</div><div style="font-family:sans-serif;font-size:.82rem"><div style="text-align:center"><div style="background:#667eea;color:#fff;padding:6px 14px;border-radius:6px;display:inline-block;margin:2px">factorial(5) = 5 * ...</div><br><div style="background:#a777e3;color:#fff;padding:6px 14px;border-radius:6px;display:inline-block;margin:2px">factorial(4) = 4 * ...</div><br><div style="background:#4ecdc4;color:#fff;padding:6px 14px;border-radius:6px;display:inline-block;margin:2px">factorial(3) = 3 * ...</div><br><div style="background:#ffe66d;color:#333;padding:6px 14px;border-radius:6px;display:inline-block;margin:2px">factorial(2) = 2 * ...</div><br><div style="background:#51cf66;color:#fff;padding:6px 14px;border-radius:6px;display:inline-block;margin:2px;font-weight:bold">factorial(1) = 1 ← BASE CASE</div></div></div></div></div>`}]},{id:`js-iife`,cat:`js`,icon:`⚡`,title:`IIFE, typeof & instanceof`,time:`20 min`,desc:`Immediately invoked functions, type checking gotchas.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>⚡ IIFE (Immediately Invoked Function Expression)</h2>
<p>A function that runs immediately when defined. Used for private scope and avoiding global pollution.</p>
<div class="ce"><pre>(<span class="kw">function</span>() {
  <span class="kw">const</span> secret = <span class="str">"hidden"</span>;
  console.<span class="fn">log</span>(<span class="str">"Runs immediately!"</span>);
})();
<span class="cm">// secret is not accessible outside</span>

<span class="cm">// Arrow version</span>
(() => { console.<span class="fn">log</span>(<span class="str">"Arrow IIFE"</span>); })();</pre></div></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>🔍 typeof & instanceof</h2>
<div class="ce"><pre><span class="kw">typeof</span> <span class="str">"hello"</span>      <span class="cm">// "string"</span>
<span class="kw">typeof</span> <span class="num">42</span>           <span class="cm">// "number"</span>
<span class="kw">typeof</span> <span class="kw">true</span>         <span class="cm">// "boolean"</span>
<span class="kw">typeof</span> <span class="kw">undefined</span>    <span class="cm">// "undefined"</span>
<span class="kw">typeof</span> <span class="kw">null</span>         <span class="cm">// "object" ← FAMOUS BUG!</span>
<span class="kw">typeof</span> []           <span class="cm">// "object" — arrays are objects!</span>
<span class="kw">typeof</span> {}           <span class="cm">// "object"</span>
<span class="kw">typeof</span> <span class="kw">function</span>(){}  <span class="cm">// "function"</span>

<span class="cm">// To check arrays properly:</span>
Array.<span class="fn">isArray</span>([]);   <span class="cm">// true ✓</span>
Array.<span class="fn">isArray</span>({});   <span class="cm">// false ✓</span>

<span class="cm">// instanceof — checks prototype chain</span>
[] <span class="kw">instanceof</span> Array    <span class="cm">// true</span>
{} <span class="kw">instanceof</span> Object   <span class="cm">// true</span>
<span class="kw">new</span> <span class="fn">Date</span>() <span class="kw">instanceof</span> Date  <span class="cm">// true</span></pre></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">iif.js</span><button class="rbtn" onclick="runJS('iif')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-iif">// IIFE
(function() {
  const secret = "hidden";
  console.log("IIFE ran! secret:", secret);
})();
// console.log(secret); // ❌ not accessible

// typeof
console.log("
typeof checks:");
console.log('typeof "hi":', typeof "hi");
console.log("typeof 42:", typeof 42);
console.log("typeof true:", typeof true);
console.log("typeof null:", typeof null); // "object" BUG!
console.log("typeof []:", typeof []);     // "object"
console.log("typeof {}:", typeof {});

console.log("
Proper array check:");
console.log("Array.isArray([]):", Array.isArray([]));
console.log("Array.isArray({}):", Array.isArray({}));

console.log("
instanceof:");
console.log("[] instanceof Array:", [] instanceof Array);
console.log("new Date() instanceof Date:", new Date() instanceof Date);</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-iif"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>IIFE runs immediately, creates private scope</li><li>typeof null === "object" is a famous bug</li><li>Array.isArray() for proper array checking</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> typeof null returns "object" — a bug from JS v1. Use x === null to check. Use Array.isArray() not typeof for arrays.</div><div class="viz"><div class="viz-title">🔍 typeof Gotchas</div><div style="font-family:sans-serif;font-size:.82rem"><table style="width:100%;border-collapse:collapse"><thead><tr style="background:#667eea;color:#fff"><th style="padding:8px 10px;text-align:left">Value</th><th style="padding:8px 10px;text-align:left">typeof</th><th style="padding:8px 10px;text-align:left">Surprise?</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td style="padding:6px 10px">"hello"</td><td style="padding:6px 10px">"string"</td><td></td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:6px 10px">42</td><td style="padding:6px 10px">"number"</td><td></td></tr><tr style="border-bottom:1px solid #eee;background:#ff6b6b08"><td style="padding:6px 10px;font-weight:bold">null</td><td style="padding:6px 10px;color:#ff6b6b;font-weight:bold">"object" 🐛</td><td style="padding:6px 10px">Famous bug!</td></tr><tr style="border-bottom:1px solid #eee;background:#ff6b6b08"><td style="padding:6px 10px;font-weight:bold">[]</td><td style="padding:6px 10px;color:#ff6b6b;font-weight:bold">"object"</td><td style="padding:6px 10px">Use Array.isArray()</td></tr><tr><td style="padding:6px 10px">function(){}</td><td style="padding:6px 10px">"function"</td><td></td></tr></tbody></table></div></div></div>`}]},{id:`js-loops`,cat:`js`,icon:`🔄`,title:`Loops & Control Flow`,time:`25 min`,desc:`for, for...of, for...in, while, switch, ternary, short-circuit — all the control flow patterns.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>🔄 All Loop Types</h2>
<div class="ce"><pre><span class="cm">// Classic for — when you need the index</span>
<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">0</span>; i < arr.length; i++) { }

<span class="cm">// for...of — iterate VALUES (arrays, strings, Maps, Sets)</span>
<span class="kw">for</span> (<span class="kw">const</span> item <span class="kw">of</span> [<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>]) { console.<span class="fn">log</span>(item); }
<span class="kw">for</span> (<span class="kw">const</span> char <span class="kw">of</span> <span class="str">"hello"</span>) { console.<span class="fn">log</span>(char); }

<span class="cm">// for...in — iterate KEYS (objects only!)</span>
<span class="kw">for</span> (<span class="kw">const</span> key <span class="kw">in</span> { a:<span class="num">1</span>, b:<span class="num">2</span> }) { console.<span class="fn">log</span>(key); }
<span class="cm">// ⚠️ Don't use for...in on arrays!</span>

<span class="cm">// while — unknown iteration count</span>
<span class="kw">while</span> (condition) { <span class="cm">/* runs while true */</span> }</pre></div></div>`},{tab:`💼 Patterns`,html:`<div class="ls"><h2>🔀 Conditional Patterns</h2>
<div class="ce"><pre><span class="cm">// Ternary — inline if/else (used in JSX!)</span>
<span class="kw">const</span> label = isAdmin ? <span class="str">"Admin"</span> : <span class="str">"User"</span>;

<span class="cm">// Short-circuit AND — run only if true</span>
isLoggedIn && <span class="fn">showDashboard</span>();
<span class="cm">// React: {isLoggedIn && &lt;Dashboard /&gt;}</span>

<span class="cm">// Short-circuit OR — fallback for falsy</span>
<span class="kw">const</span> name = user.name || <span class="str">"Anonymous"</span>;

<span class="cm">// Nullish coalescing — fallback for null/undefined only</span>
<span class="kw">const</span> count = data.count ?? <span class="num">0</span>;  <span class="cm">// preserves 0 as valid</span></pre></div>

<div class="kbox"><h4>📌 Summary</h4>
<ul><li><code class="il">for...of</code> → arrays, strings</li>
<li><code class="il">for...in</code> → object keys</li>
<li><code class="il">.map/.filter</code> → when you need a new array (React)</li>
<li>Ternary + short-circuit → JSX conditional rendering</li></ul></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">lps.js</span><button class="rbtn" onclick="runJS('lps')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-lps">// for...of (values — arrays, strings)
console.log("for...of array:");
for (const item of [10, 20, 30]) console.log(" ", item);

console.log("
for...of string:");
for (const ch of "hello") console.log(" ", ch);

// for...in (keys — objects)
console.log("
for...in object:");
for (const key in {name: "Alice", age: 28}) console.log(" ", key);

// Ternary + short-circuit
const isAdmin = true;
console.log("
Ternary:", isAdmin ? "Admin" : "User");
console.log("Short-circuit:", isAdmin && "Dashboard shown");
console.log("Fallback:", null || "default value");
console.log("Nullish:", 0 ?? "fallback"); // 0 (preserved!)
console.log("OR:", 0 || "fallback");       // "fallback" (0 is falsy!)</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-lps"></div></div></div></div><div class="viz"><div class="viz-title">🔄 Loop Cheat Sheet</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px"><strong style="color:#667eea">for...of</strong><br>Iterates VALUES<br>Arrays, strings, Maps<br><code>for(const x of [1,2,3])</code></div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px"><strong style="color:#a777e3">for...in</strong><br>Iterates KEYS<br>Objects only!<br><code>for(const k in {a:1})</code></div></div></div><div class="itip"><strong>🏢 Interview:</strong> "for...of vs for...in?" — of iterates values (arrays, strings). in iterates keys (objects). Never use for...in on arrays — it iterates indices as strings.</div></div>`}]},{id:`js-storage`,cat:`js`,icon:`💾`,title:`localStorage & JSON`,time:`25 min`,desc:`Persist data in the browser. Parse and stringify JSON. Handle API responses.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>💾 Browser Storage</h2>
<div class="ce"><pre><span class="cm">// localStorage — persists until manually cleared</span>
localStorage.<span class="fn">setItem</span>(<span class="str">"name"</span>, <span class="str">"Alice"</span>);
localStorage.<span class="fn">getItem</span>(<span class="str">"name"</span>);     <span class="cm">// "Alice"</span>
localStorage.<span class="fn">removeItem</span>(<span class="str">"name"</span>);
localStorage.<span class="fn">clear</span>();               <span class="cm">// remove everything</span>

<span class="cm">// sessionStorage — cleared when tab closes</span>
sessionStorage.<span class="fn">setItem</span>(<span class="str">"token"</span>, <span class="str">"abc"</span>);

<span class="cm">// ⚠️ Only stores STRINGS! Use JSON for objects:</span>
<span class="kw">const</span> user = { name: <span class="str">"Alice"</span>, age: <span class="num">28</span> };
localStorage.<span class="fn">setItem</span>(<span class="str">"user"</span>, JSON.<span class="fn">stringify</span>(user));
<span class="kw">const</span> loaded = JSON.<span class="fn">parse</span>(localStorage.<span class="fn">getItem</span>(<span class="str">"user"</span>));</pre></div></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>📦 JSON</h2>
<div class="ce"><pre><span class="cm">// Object → JSON string</span>
JSON.<span class="fn">stringify</span>({ name: <span class="str">"Alice"</span> });  <span class="cm">// '{"name":"Alice"}'</span>

<span class="cm">// JSON string → Object</span>
JSON.<span class="fn">parse</span>(<span class="str">'{"name":"Alice"}'</span>);     <span class="cm">// { name: "Alice" }</span>

<span class="cm">// API response pattern</span>
<span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">"/api/users"</span>);
<span class="kw">const</span> data = <span class="kw">await</span> res.<span class="fn">json</span>();  <span class="cm">// parses JSON body</span></pre></div>
<div class="kbox"><h4>📌 Gotcha</h4><p><code class="il">getItem</code> returns null for missing keys. Always handle: <code class="il">JSON.parse(localStorage.getItem("x")) || defaultValue</code></p></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">sto.js</span><button class="rbtn" onclick="runJS('sto')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-sto">// localStorage demo (simulated)
console.log("=== localStorage ===");
console.log('setItem("name", "Alice")');
console.log('getItem("name") → "Alice"');
console.log('removeItem("name")');
console.log("Only stores STRINGS!");

console.log("
=== JSON ===");
const user = { name: "Alice", age: 28 };
const json = JSON.stringify(user);
console.log("stringify:", json);
console.log("parse:", JSON.parse(json));

console.log("
=== Pattern ===");
console.log("Save: localStorage.setItem('user', JSON.stringify(user))");
console.log("Load: JSON.parse(localStorage.getItem('user'))");
console.log("Missing key: getItem returns null");</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-sto"></div></div></div></div><div class="viz"><div class="viz-title">💾 Storage Comparison</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px"><strong style="color:#667eea">localStorage</strong><br>Persists forever<br>5-10MB limit<br>Strings only<br>Use JSON for objects</div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px"><strong style="color:#a777e3">sessionStorage</strong><br>Cleared on tab close<br>5-10MB limit<br>Strings only<br>Temporary data</div></div></div><div class="itip"><strong>🏢 Interview:</strong> "localStorage vs sessionStorage?" — localStorage persists forever until manually cleared. sessionStorage is cleared when the tab closes. Both store strings only — use JSON.stringify/parse for objects.</div></div>`}]},{id:`js-rest-cors`,cat:`js`,icon:`🌍`,title:`REST APIs, HTTP & CORS`,time:`40 min`,desc:`How frontend talks to backend — HTTP methods, status codes, CORS headers, fetch patterns.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>🌍 REST API Basics</h2>
<h3>HTTP Methods</h3>
<div class="ce"><pre>GET    <span class="cm">— Read data       (fetch users)</span>
POST   <span class="cm">— Create data     (new user)</span>
PUT    <span class="cm">— Replace entire  (update user)</span>
PATCH  <span class="cm">— Update partial  (change name only)</span>
DELETE <span class="cm">— Delete data     (remove user)</span></pre></div>
<h3>Status Codes</h3>
<div class="ce"><pre><span class="num">200</span> OK            <span class="cm">— success</span>
<span class="num">201</span> Created       <span class="cm">— POST success</span>
<span class="num">400</span> Bad Request   <span class="cm">— client error (bad data)</span>
<span class="num">401</span> Unauthorized  <span class="cm">— not logged in</span>
<span class="num">403</span> Forbidden     <span class="cm">— no permission</span>
<span class="num">404</span> Not Found     <span class="cm">— wrong URL</span>
<span class="num">500</span> Server Error  <span class="cm">— backend crashed</span></pre></div></div>`},{tab:`💼 Patterns`,html:`<div class="ls"><h2>📡 fetch() Patterns</h2>
<div class="ce"><pre><span class="cm">// GET request</span>
<span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">"/api/users"</span>);
<span class="kw">if</span> (!res.ok) <span class="kw">throw new</span> Error(<span class="str">\`HTTP \${res.status}\`</span>);
<span class="kw">const</span> users = <span class="kw">await</span> res.<span class="fn">json</span>();

<span class="cm">// POST request</span>
<span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">"/api/users"</span>, {
  method: <span class="str">"POST"</span>,
  headers: { <span class="str">"Content-Type"</span>: <span class="str">"application/json"</span> },
  body: JSON.<span class="fn">stringify</span>({ name: <span class="str">"Alice"</span> })
});</pre></div></div>`},{tab:`🎯 🔒 CORS`,html:`<div class="ls"><h2>🔒 CORS</h2>
<p>Browsers block requests to different domains by default. The <strong>server</strong> must send CORS headers to allow it.</p>
<div class="ce"><pre><span class="cm">// Your frontend: http://localhost:3000</span>
<span class="cm">// Your API:      http://api.example.com</span>
<span class="cm">// → Browser blocks! (different origin)</span>

<span class="cm">// Server must respond with:</span>
Access-Control-Allow-Origin: http://localhost:<span class="num">3000</span>
Access-Control-Allow-Methods: GET, POST, PUT, DELETE</pre></div>
<div class="itip"><strong>🏢 Interview:</strong> "What is CORS?" — Browser security blocking cross-origin requests. The SERVER sets headers to whitelist allowed origins. You CANNOT fix CORS from the frontend — it's a server configuration.</div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">api.js</span><button class="rbtn" onclick="runJS('api')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-api">// HTTP Methods
console.log("=== HTTP Methods ===");
console.log("GET    → Read data");
console.log("POST   → Create data");
console.log("PUT    → Replace entirely");
console.log("PATCH  → Update partially");
console.log("DELETE → Remove data");

console.log("
=== Status Codes ===");
console.log("200 OK, 201 Created");
console.log("400 Bad Request, 401 Unauthorized");
console.log("403 Forbidden, 404 Not Found");
console.log("500 Server Error");

console.log("
=== fetch pattern ===");
console.log("const res = await fetch('/api/users')");
console.log("if (!res.ok) throw new Error(res.status)");
console.log("const data = await res.json()");

console.log("
=== CORS ===");
console.log("Browser blocks cross-origin requests");
console.log("Server must set Access-Control-Allow-Origin header");
console.log("You CANNOT fix CORS from frontend");</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-api"></div></div></div></div><div class="viz"><div class="viz-title">🌍 HTTP Methods</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;font-family:sans-serif;font-size:.78rem"><div style="background:#51cf6620;border:2px solid #51cf66;border-radius:8px;padding:8px;text-align:center"><strong>GET</strong><br>Read</div><div style="background:#667eea20;border:2px solid #667eea;border-radius:8px;padding:8px;text-align:center"><strong>POST</strong><br>Create</div><div style="background:#a777e320;border:2px solid #a777e3;border-radius:8px;padding:8px;text-align:center"><strong>PUT</strong><br>Replace</div><div style="background:#ffe66d30;border:2px solid #ffe66d;border-radius:8px;padding:8px;text-align:center"><strong>PATCH</strong><br>Update</div><div style="background:#ff6b6b20;border:2px solid #ff6b6b;border-radius:8px;padding:8px;text-align:center"><strong>DELETE</strong><br>Remove</div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>GET=read, POST=create, PUT=replace, PATCH=update, DELETE=remove</li><li>Always check res.ok before parsing</li><li>CORS is a server-side configuration — cannot fix from frontend</li></ul></div></div>`}]},{id:`js-map-set`,cat:`js`,icon:`🗃️`,title:`Map, Set & Object Utilities`,time:`25 min`,desc:`Modern data structures, removing duplicates, Object.freeze/assign/entries.`,sections:[{tab:`📖 Concept`,html:`<div class="ls"><h2>🗃️ Map & Set</h2>
<h3>Map — Key-Value Pairs (any type as key)</h3>
<div class="ce"><pre><span class="kw">const</span> map = <span class="kw">new</span> Map();
map.<span class="fn">set</span>(<span class="str">"name"</span>, <span class="str">"Alice"</span>);
map.<span class="fn">set</span>(<span class="num">42</span>, <span class="str">"number key!"</span>);  <span class="cm">// objects can't do this</span>
map.<span class="fn">get</span>(<span class="str">"name"</span>);   <span class="cm">// "Alice"</span>
map.<span class="fn">has</span>(<span class="str">"name"</span>);   <span class="cm">// true</span>
map.size;          <span class="cm">// 2</span></pre></div>

<h3>Set — Unique Values Only</h3>
<div class="ce"><pre><span class="kw">const</span> set = <span class="kw">new</span> Set([<span class="num">1</span>, <span class="num">2</span>, <span class="num">2</span>, <span class="num">3</span>, <span class="num">3</span>]);  <span class="cm">// {1, 2, 3}</span>
set.<span class="fn">add</span>(<span class="num">4</span>);
set.<span class="fn">has</span>(<span class="num">2</span>);  <span class="cm">// true</span>

<span class="cm">// Common use: remove duplicates from array</span>
<span class="kw">const</span> unique = [...<span class="kw">new</span> Set([<span class="num">1</span>, <span class="num">2</span>, <span class="num">2</span>, <span class="num">3</span>])];  <span class="cm">// [1, 2, 3]</span></pre></div></div>`},{tab:`💻 Details`,html:`<div class="ls"><h2>🧊 Object Utilities</h2>
<div class="ce"><pre>Object.<span class="fn">keys</span>(obj);     <span class="cm">// ["a", "b"]</span>
Object.<span class="fn">values</span>(obj);   <span class="cm">// [1, 2]</span>
Object.<span class="fn">entries</span>(obj);  <span class="cm">// [["a",1], ["b",2]]</span>

<span class="cm">// Freeze — prevent modifications (shallow)</span>
<span class="kw">const</span> config = Object.<span class="fn">freeze</span>({ api: <span class="str">"/v1"</span> });

<span class="cm">// Assign — merge (like spread)</span>
<span class="kw">const</span> merged = Object.<span class="fn">assign</span>({}, defaults, overrides);

<span class="cm">// Computed property names</span>
<span class="kw">const</span> key = <span class="str">"name"</span>;
<span class="kw">const</span> obj = { [key]: <span class="str">"Alice"</span> };  <span class="cm">// { name: "Alice" }</span></pre></div></div>`},{tab:`🎮 Editor`,html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">ms.js</span><button class="rbtn" onclick="runJS('ms')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-ms">// Map
const map = new Map();
map.set("name", "Alice");
map.set(42, "number key!");
console.log("Map get:", map.get("name"));
console.log("Map has:", map.has(42));
console.log("Map size:", map.size);

// Set — unique values
const set = new Set([1, 2, 2, 3, 3, 3]);
console.log("
Set:", [...set]); // [1, 2, 3]

// Remove duplicates
const arr = [1, 2, 2, 3, 3];
const unique = [...new Set(arr)];
console.log("Unique:", unique);

// Object utilities
const obj = {a: 1, b: 2, c: 3};
console.log("
keys:", Object.keys(obj));
console.log("values:", Object.values(obj));
console.log("entries:", Object.entries(obj));

// Freeze
const config = Object.freeze({api: "/v1"});
config.api = "/v2";
console.log("Frozen:", config.api); // still /v1</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-ms"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Set for unique values, Map for any-type keys</li><li>Deduplicate: [...new Set(arr)]</li><li>Object.freeze() for shallow immutability</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Remove array duplicates: [...new Set(arr)]. Map vs Object: Map allows any key type and maintains insertion order.</div><div class="viz"><div class="viz-title">🗃️ Map vs Set vs Object</div><div style="font-family:sans-serif;font-size:.82rem"><table style="width:100%;border-collapse:collapse"><thead><tr style="background:#667eea;color:#fff"><th style="padding:8px 10px;text-align:left">Feature</th><th style="padding:8px 10px">Object</th><th style="padding:8px 10px">Map</th><th style="padding:8px 10px">Set</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td style="padding:6px 10px">Key types</td><td style="padding:6px 10px;text-align:center">String only</td><td style="padding:6px 10px;text-align:center;color:#51cf66;font-weight:bold">Any type ✅</td><td style="padding:6px 10px;text-align:center">N/A</td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:6px 10px">Order</td><td style="padding:6px 10px;text-align:center">Not guaranteed</td><td style="padding:6px 10px;text-align:center;color:#51cf66;font-weight:bold">Insertion ✅</td><td style="padding:6px 10px;text-align:center;color:#51cf66;font-weight:bold">Insertion ✅</td></tr><tr><td style="padding:6px 10px">Unique values</td><td style="padding:6px 10px;text-align:center">No</td><td style="padding:6px 10px;text-align:center">No</td><td style="padding:6px 10px;text-align:center;color:#51cf66;font-weight:bold">Yes ✅</td></tr></tbody></table></div></div></div>`}]}],Zn=[...Jn,...Yn,...Xn],Qn=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),j=o(((e,t)=>{t.exports=Qn()}))();function $n({lesson:e,done:t}){let n=dt(),r=`cat-${e.cat}`,i=`lc-h-${e.cat}`;return(0,j.jsxs)(`div`,{className:`lc`,onClick:()=>n(`/lesson/${e.id}`),children:[(0,j.jsx)(`div`,{className:`lc-done ${t?`show`:``}`,children:`✓`}),(0,j.jsxs)(`div`,{className:`lc-h ${i}`,children:[(0,j.jsx)(`span`,{className:`lc-cat ${r}`,children:e.cat.toUpperCase()}),(0,j.jsxs)(`div`,{className:`lc-t`,children:[e.icon,` `,e.title]}),(0,j.jsxs)(`div`,{className:`lc-tm`,children:[`⏱ `,e.time||`10 min`]})]}),(0,j.jsx)(`div`,{className:`lc-b`,children:(0,j.jsx)(`p`,{className:`lc-d`,children:e.desc})}),(0,j.jsx)(`div`,{className:`lc-f`,children:(0,j.jsx)(`button`,{className:`lc-btn`,children:t?`✅ Review`:`Start Learning 🎯`})})]})}function er({state:e}){let[t,n]=(0,x.useState)(`html`),r=Zn.length,i=Math.round(e.done.length/r*100),a=[{key:`html`,label:`📚 HTML`,lessons:Jn},{key:`css`,label:`🎨 CSS`,lessons:Yn},{key:`js`,label:`⚡ JavaScript`,lessons:Xn}],o=a.find(e=>e.key===t);return(0,j.jsx)(`div`,{id:`page-home`,children:(0,j.jsxs)(`div`,{className:`hc`,children:[(0,j.jsxs)(`div`,{className:`hdr`,children:[(0,j.jsx)(`h1`,{children:`🪐 CODE ORBIT`}),(0,j.jsx)(`p`,{className:`sub`,children:`Master Web Dev Through Interactive Learning!`})]}),(0,j.jsx)(`div`,{className:`pbw`,children:(0,j.jsxs)(`div`,{className:`pb`,style:{width:i+`%`},children:[i,`%`]})}),(0,j.jsxs)(`div`,{className:`stats`,children:[(0,j.jsxs)(`div`,{className:`stat`,children:[(0,j.jsx)(`div`,{className:`si`,children:`🏆`}),(0,j.jsx)(`div`,{className:`sv`,children:e.xp}),(0,j.jsx)(`div`,{className:`sl`,children:`XP Points`})]}),(0,j.jsxs)(`div`,{className:`stat`,children:[(0,j.jsx)(`div`,{className:`si`,children:`✅`}),(0,j.jsx)(`div`,{className:`sv`,children:e.done.length}),(0,j.jsx)(`div`,{className:`sl`,children:`Completed`})]}),(0,j.jsxs)(`div`,{className:`stat`,children:[(0,j.jsx)(`div`,{className:`si`,children:`⭐`}),(0,j.jsx)(`div`,{className:`sv`,children:e.ach}),(0,j.jsx)(`div`,{className:`sl`,children:`Achievements`})]})]}),(0,j.jsx)(`div`,{className:`home-tabs`,children:a.map(e=>(0,j.jsx)(`button`,{className:`htab ${t===e.key?`active`:``}`,onClick:()=>n(e.key),children:e.label},e.key))}),(0,j.jsx)(`div`,{className:`cg`,children:o.lessons.map(t=>(0,j.jsx)($n,{lesson:t,done:e.done.includes(t.id)},t.id))})]})})}function tr({sections:e}){let[t,n]=(0,x.useState)(0),r=(0,x.useRef)(null);return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`div`,{className:`stabs`,ref:r,children:[e.map((e,r)=>(0,j.jsx)(`button`,{className:`stab ${r===t?`active`:``}`,onClick:()=>n(r),children:e.tab},r)),(0,j.jsx)(`button`,{className:`stab-next`,onClick:()=>{t<e.length-1&&(n(t+1),(r.current?.querySelectorAll(`.stab:not(.stab-next)`))?.[t+1]?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`center`}))},children:`Next →`})]}),e.map((e,n)=>(0,j.jsx)(`div`,{className:`sp ${n===t?`active`:``}`,dangerouslySetInnerHTML:{__html:e.html}},n))]})}function nr({state:e,complete:t,showToast:n}){let{id:r}=pt(),i=dt(),a=Zn.find(e=>e.id===r),o=Zn.findIndex(e=>e.id===r),s=o>0?Zn[o-1]:null,c=o<Zn.length-1?Zn[o+1]:null,l=e.done.includes(r);return(0,x.useEffect)(()=>{window.scrollTo(0,0)},[r]),(0,x.useEffect)(()=>{window.runHTML=e=>{let t=document.getElementById(`pi-`+e),r=document.getElementById(`po-`+e);t&&r&&(r.innerHTML=t.value,n(`🎉`,`Code ran!`))},window.runJS=e=>{let t=document.getElementById(`pi-`+e),r=document.getElementById(`po-`+e);if(!t||!r)return;let i=[];try{let e=t.value;Function(`console`,`return (async()=>{${e}})()`)({log:(...e)=>i.push(e.map(e=>typeof e==`object`?JSON.stringify(e,null,2):String(e)).join(` `))}).then(()=>{r.textContent=i.join(`
`)||`(no output)`,n(`🎉`,`Code ran!`)}).catch(e=>{r.textContent=`❌ `+e.message})}catch(e){r.textContent=`❌ `+e.message}};let e=()=>{document.querySelectorAll(`.edc-ed textarea`).forEach(e=>{if(e._live)return;e._live=!0;let t=e.id?.replace(`pi-`,``);if(!t)return;let n=document.getElementById(`po-`+t);!n||n.classList.contains(`edc-out-js`)||(e.addEventListener(`input`,()=>{n.innerHTML=e.value}),setTimeout(()=>{n.innerHTML=e.value},100))})},t=()=>{let e=`div,span,header,nav,main,section,article,aside,footer,h1,h2,h3,h4,p,a,img,ul,ol,li,table,thead,tbody,tr,th,td,form,input,label,select,option,button,textarea,style,script,link,meta,br,hr,strong,em,code,pre`.split(`,`),t=[...e,`display,position,width,height,margin,padding,border,background,color,font-size,font-weight,border-radius,box-shadow,transition,transform,opacity,overflow,flex,justify-content,align-items,gap,grid-template-columns`.split(`,`),`function,const,let,var,return,if,else,for,while,try,catch,throw,new,typeof,async,await,class,extends,this,console.log,document.querySelector,addEventListener,setTimeout,Promise,JSON.stringify,JSON.parse,fetch,forEach,map,filter,find,reduce`.split(`,`)].flat(),n=new Set([`img`,`input`,`br`,`hr`,`meta`,`link`]);document.querySelectorAll(`.edc-ed textarea`).forEach(r=>{if(r._ac)return;r._ac=!0;let i=``,a=r.parentElement.querySelector(`.ghost-overlay`);a||(a=document.createElement(`div`),a.className=`ghost-overlay`,r.parentElement.appendChild(a)),r.addEventListener(`input`,function(){let o=r.selectionStart,s=r.value.slice(0,o),c=r.value.slice(o);if(s.endsWith(`>`)){let e=s.match(/<([a-zA-Z][\w-]*)[^>]*>$/);e&&!s.endsWith(`/>`)&&!n.has(e[1].toLowerCase())&&!s.match(/<\/[^>]*>$/)&&(r.value=s+`</`+e[1]+`>`+c,r.selectionStart=r.selectionEnd=o)}i=``;let l=s.match(/<([a-zA-Z][\w-]*)$/);if(l){let t=l[1].toLowerCase(),n=e.find(e=>e.startsWith(t)&&e!==t);n&&(i=n.slice(t.length)+`>`)}else{let e=s.match(/[a-zA-Z.\-][\w.\-]*$/);if(e&&e[0].length>=2){let n=e[0].toLowerCase(),r=t.find(e=>e.toLowerCase().startsWith(n)&&e.toLowerCase()!==n);r&&(i=r.slice(e[0].length))}}if(i){a.innerHTML=``,a.appendChild(document.createTextNode(s));let e=document.createElement(`span`);e.style.color=`rgba(167,119,227,.4)`,e.textContent=i,a.appendChild(e)}else a.textContent=``;a.scrollTop=r.scrollTop}),r.addEventListener(`keydown`,function(e){if(e.key===`Tab`)if(e.preventDefault(),i){let e=r.selectionStart;r.value=r.value.slice(0,e)+i+r.value.slice(e),r.selectionStart=r.selectionEnd=e+i.length,i=``,a.textContent=``,r.dispatchEvent(new Event(`input`,{bubbles:!0}))}else{let e=r.selectionStart;r.value=r.value.slice(0,e)+`  `+r.value.slice(r.selectionEnd),r.selectionStart=r.selectionEnd=e+2}else if(e.key===`Enter`){let t=r.selectionStart,n=r.value.slice(0,t),i=n.split(`
`).pop()||``,a=i.match(/^(\s*)/)[1],o=(i.trimEnd().endsWith(`{`)||i.trimEnd().endsWith(`>`))&&!i.trimEnd().endsWith(`/>`)?`  `:``;if(a||o){e.preventDefault();let i=`
`+a+o;r.value=n+i+r.value.slice(t),r.selectionStart=r.selectionEnd=t+i.length}}else e.key===`Escape`&&(i=``,a.textContent=``)}),r.addEventListener(`scroll`,()=>{a.scrollTop=r.scrollTop})})};return setTimeout(()=>{t(),e()},100),()=>{delete window.runHTML,delete window.runJS}},[r,n]),a?(0,j.jsxs)(`div`,{id:`page-lesson`,children:[(0,j.jsxs)(`div`,{className:`ltop`,children:[(0,j.jsx)(`button`,{className:`bk`,onClick:()=>i(`/`),children:`← Home`}),(0,j.jsxs)(`span`,{className:`bt`,children:[a.icon,` `,a.title]}),(0,j.jsxs)(`span`,{className:`bp`,children:[o+1,`/`,Zn.length]})]}),(0,j.jsxs)(`div`,{className:`lw`,children:[(0,j.jsxs)(`div`,{className:`lhero`,children:[(0,j.jsxs)(`h1`,{children:[a.icon,` `,a.title]}),(0,j.jsxs)(`div`,{className:`tags`,children:[(0,j.jsx)(`span`,{className:`tag`,children:a.cat.toUpperCase()}),a.time&&(0,j.jsxs)(`span`,{className:`tag`,children:[`⏱ `,a.time]}),l&&(0,j.jsx)(`span`,{className:`tag`,style:{background:`#d4edda`,color:`#155724`},children:`✅ Done`})]})]}),a.sections&&a.sections.length>1?(0,j.jsx)(tr,{sections:a.sections},r):(0,j.jsx)(`div`,{dangerouslySetInnerHTML:{__html:a.content||``}})]}),(0,j.jsxs)(`div`,{className:`lbot`,children:[s?(0,j.jsx)(`button`,{className:`nb nb-p`,onClick:()=>i(`/lesson/${s.id}`),children:`← Prev`}):(0,j.jsx)(`div`,{}),(0,j.jsxs)(`span`,{className:`bi`,children:[o+1,`/`,Zn.length]}),(0,j.jsxs)(`div`,{style:{display:`flex`,gap:`6px`},children:[!l&&(0,j.jsx)(`button`,{className:`nb nb-c`,onClick:()=>t(r),children:`✅ Complete +100XP`}),c&&(0,j.jsx)(`button`,{className:`nb nb-n`,onClick:()=>i(`/lesson/${c.id}`),children:`Next →`}),!c&&l&&(0,j.jsx)(`button`,{className:`nb nb-n`,onClick:()=>i(`/`),children:`🏠 Home`})]})]})]}):(i(`/`),null)}function rr({toast:e}){return e?(0,j.jsxs)(`div`,{className:`toast ${e?`show`:``}`,children:[(0,j.jsx)(`span`,{className:`toast-i`,children:e.icon}),(0,j.jsxs)(`div`,{className:`toast-b`,children:[(0,j.jsx)(`h3`,{children:`Achievement!`}),(0,j.jsx)(`p`,{children:e.msg})]})]}):null}var ir=`cq-react`;function ar(){try{let e=localStorage.getItem(ir);if(e)return JSON.parse(e)}catch{}return{xp:0,done:[],ach:0}}function or(){let[e,t]=(0,x.useState)(ar),[n,r]=(0,x.useState)(null);(0,x.useEffect)(()=>{try{localStorage.setItem(ir,JSON.stringify(e))}catch{}},[e]);let i=(e,t)=>{r({icon:e,msg:t}),setTimeout(()=>r(null),3e3)};return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(rr,{toast:n}),(0,j.jsxs)(Rt,{children:[(0,j.jsx)(It,{path:`/`,element:(0,j.jsx)(er,{state:e})}),(0,j.jsx)(It,{path:`/lesson/:id`,element:(0,j.jsx)(nr,{state:e,complete:n=>{if(e.done.includes(n))return;let r=[...e.done,n],a=r.length,o=e.ach;a===1?(o++,i(`🎯`,`First Lesson!`)):a===10?(o++,i(`🪐`,`10 Done!`)):a===20?(o++,i(`🔥`,`20 Done!`)):a>=41?(o++,i(`👑`,`ALL COMPLETE!`)):i(`✅`,`+100 XP!`),t({xp:e.xp+100,done:r,ach:o})},showToast:i})})]})]})}qn.createRoot(document.getElementById(`root`)).render((0,j.jsx)(x.StrictMode,{children:(0,j.jsx)(En,{children:(0,j.jsx)(or,{})})}));