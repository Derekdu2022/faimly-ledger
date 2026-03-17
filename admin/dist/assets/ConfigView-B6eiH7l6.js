import{C as B,_ as $}from"./AdminLayout.vue_vue_type_script_setup_true_lang-ClKYhqZB.js";import{a as z}from"./admin-0AqnVq2b.js";import{k as K,l as _,m,F as x,d as w,i as d,a6 as O,V as R,n as j,p as k,K as I,v as b,a9 as L,r as v,al as M,O as P,g as E,h as C,w as p,a as h,u as f,c as F,am as H,a8 as W,f as D,an as U,o as g}from"./index-BLLqtcaP.js";import{v as A,z as X,a as Y,B as q,N as G,b as J}from"./auth-Cpeiz5Fm.js";import{N as Q,a as S}from"./FormItem-CFQfsYeA.js";function Z(s){const{opacityDisabled:a,heightTiny:e,heightSmall:n,heightMedium:l,heightLarge:o,heightHuge:u,primaryColor:r,fontSize:t}=s;return{fontSize:t,textColor:r,sizeTiny:e,sizeSmall:n,sizeMedium:l,sizeLarge:o,sizeHuge:u,color:r,opacitySpinning:a}}const ee={common:K,self:Z},te=_([_("@keyframes spin-rotate",`
 from {
 transform: rotate(0);
 }
 to {
 transform: rotate(360deg);
 }
 `),m("spin-container",`
 position: relative;
 `,[m("spin-body",`
 position: absolute;
 top: 50%;
 left: 50%;
 transform: translateX(-50%) translateY(-50%);
 `,[A()])]),m("spin-body",`
 display: inline-flex;
 align-items: center;
 justify-content: center;
 flex-direction: column;
 `),m("spin",`
 display: inline-flex;
 height: var(--n-size);
 width: var(--n-size);
 font-size: var(--n-size);
 color: var(--n-color);
 `,[x("rotate",`
 animation: spin-rotate 2s linear infinite;
 `)]),m("spin-description",`
 display: inline-block;
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 margin-top: 8px;
 `),m("spin-content",`
 opacity: 1;
 transition: opacity .3s var(--n-bezier);
 pointer-events: all;
 `,[x("spinning",`
 user-select: none;
 -webkit-user-select: none;
 pointer-events: none;
 opacity: var(--n-opacity-spinning);
 `)])]),ne={small:20,medium:18,large:16},se=Object.assign(Object.assign(Object.assign({},k.props),{contentClass:String,contentStyle:[Object,String],description:String,size:{type:[String,Number],default:"medium"},show:{type:Boolean,default:!0},rotate:{type:Boolean,default:!0},spinning:{type:Boolean,validator:()=>!0,default:void 0},delay:Number}),M),ie=w({name:"Spin",props:se,slots:Object,setup(s){const{mergedClsPrefixRef:a,inlineThemeDisabled:e}=j(s),n=k("Spin","-spin",te,ee,s,a),l=b(()=>{const{size:t}=s,{common:{cubicBezierEaseInOut:i},self:c}=n.value,{opacitySpinning:y,color:N,textColor:V}=c,T=typeof t=="number"?X(t):c[P("size",t)];return{"--n-bezier":i,"--n-opacity-spinning":y,"--n-size":T,"--n-color":N,"--n-text-color":V}}),o=e?I("spin",b(()=>{const{size:t}=s;return typeof t=="number"?String(t):t[0]}),l,s):void 0,u=B(s,["spinning","show"]),r=v(!1);return L(t=>{let i;if(u.value){const{delay:c}=s;if(c){i=window.setTimeout(()=>{r.value=!0},c),t(()=>{clearTimeout(i)});return}}r.value=u.value}),{mergedClsPrefix:a,active:r,mergedStrokeWidth:b(()=>{const{strokeWidth:t}=s;if(t!==void 0)return t;const{size:i}=s;return ne[typeof i=="number"?"medium":i]}),cssVars:e?void 0:l,themeClass:o==null?void 0:o.themeClass,onRender:o==null?void 0:o.onRender}},render(){var s,a;const{$slots:e,mergedClsPrefix:n,description:l}=this,o=e.icon&&this.rotate,u=(l||e.description)&&d("div",{class:`${n}-spin-description`},l||((s=e.description)===null||s===void 0?void 0:s.call(e))),r=e.icon?d("div",{class:[`${n}-spin-body`,this.themeClass]},d("div",{class:[`${n}-spin`,o&&`${n}-spin--rotate`],style:e.default?"":this.cssVars},e.icon()),u):d("div",{class:[`${n}-spin-body`,this.themeClass]},d(O,{clsPrefix:n,style:e.default?"":this.cssVars,stroke:this.stroke,"stroke-width":this.mergedStrokeWidth,radius:this.radius,scale:this.scale,class:`${n}-spin`}),u);return(a=this.onRender)===null||a===void 0||a.call(this),e.default?d("div",{class:[`${n}-spin-container`,this.themeClass],style:this.cssVars},d("div",{class:[`${n}-spin-content`,this.active&&`${n}-spin-content--spinning`,this.contentClass],style:this.contentStyle},e),d(R,{name:"fade-in-transition"},{default:()=>this.active?r:null})):r}}),ue=w({__name:"ConfigView",setup(s){const a=Y(),e=v([]),n=v(!1),l=v(!1),o={currency_unit:"默认货币单位",system_name:"系统名称",page_size:"每页默认条数"};async function u(){n.value=!0;try{const{data:t}=await z.getConfig();e.value=t}catch{a.error("加载配置失败")}finally{n.value=!1}}async function r(){l.value=!0;try{const t=e.value.map(i=>({configKey:i.configKey,configValue:i.configValue}));await z.updateConfig(t),a.success("配置已保存")}catch{a.error("保存失败")}finally{l.value=!1}}return E(u),(t,i)=>(g(),C($,null,{default:p(()=>[h(f(G),{title:"系统配置"},{default:p(()=>[h(f(ie),{show:n.value},{default:p(()=>[e.value.length>0?(g(),C(f(Q),{key:0,"label-placement":"left","label-width":"160px"},{default:p(()=>[(g(!0),F(W,null,H(e.value,c=>(g(),C(f(S),{key:c.configKey,label:o[c.configKey]||c.configKey},{default:p(()=>[h(f(J),{value:c.configValue,"onUpdate:value":y=>c.configValue=y,style:{"max-width":"300px"}},null,8,["value","onUpdate:value"])]),_:2},1032,["label"]))),128)),h(f(S),null,{default:p(()=>[h(f(q),{type:"primary",loading:l.value,onClick:r},{default:p(()=>[...i[0]||(i[0]=[D("保存配置",-1)])]),_:1},8,["loading"])]),_:1})]),_:1})):U("",!0)]),_:1},8,["show"])]),_:1})]),_:1}))}});export{ue as default};
