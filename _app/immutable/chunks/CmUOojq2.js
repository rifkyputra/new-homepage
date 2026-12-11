import"./DsnmJJEf.js";import{am as M,an as G,y as W,C as _,Y as $,B as a,D as j,F as p,p as O,g as I,a as T,h as F,n as U,b as h,c as P,A as X,f as x,t as C,d as b,r as v,s as y,e as A,H as Z}from"./JWs-7FPz.js";import{s as L,r as z,p as tt,i as K}from"./DlSztwT-.js";import{I as B,a as et}from"./CyzIjLSf.js";import{b as st}from"./DcjPOsgi.js";import{S as rt,s as at,h as N,g as it,n as Q,a as nt,b as ot,t as q}from"./W4qK4PoD.js";var R=class extends rt{#e;#r=void 0;#t;#s;constructor(t,e){super(),this.#e=t,this.setOptions(e),this.bindMethods(),this.#a()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(t){const e=this.options;this.options=this.#e.defaultMutationOptions(t),at(this.options,e)||this.#e.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#t,observer:this}),e?.mutationKey&&this.options.mutationKey&&N(e.mutationKey)!==N(this.options.mutationKey)?this.reset():this.#t?.state.status==="pending"&&this.#t.setOptions(this.options)}onUnsubscribe(){this.hasListeners()||this.#t?.removeObserver(this)}onMutationUpdate(t){this.#a(),this.#i(t)}getCurrentResult(){return this.#r}reset(){this.#t?.removeObserver(this),this.#t=void 0,this.#a(),this.#i()}mutate(t,e){return this.#s=e,this.#t?.removeObserver(this),this.#t=this.#e.getMutationCache().build(this.#e,this.options),this.#t.addObserver(this),this.#t.execute(t)}#a(){const t=this.#t?.state??it();this.#r={...t,isPending:t.status==="pending",isSuccess:t.status==="success",isError:t.status==="error",isIdle:t.status==="idle",mutate:this.mutate,reset:this.reset}}#i(t){Q.batch(()=>{if(this.#s&&this.hasListeners()){const e=this.#r.variables,i=this.#r.context,r={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey};if(t?.type==="success"){try{this.#s.onSuccess?.(t.data,e,i,r)}catch(s){Promise.reject(s)}try{this.#s.onSettled?.(t.data,null,e,i,r)}catch(s){Promise.reject(s)}}else if(t?.type==="error"){try{this.#s.onError?.(t.error,e,i,r)}catch(s){Promise.reject(s)}try{this.#s.onSettled?.(void 0,t.error,e,i,r)}catch(s){Promise.reject(s)}}}this.listeners.forEach(e=>{e(this.#r)})})}};function ct(t){return nt()}function lt(t,e){switch(t){case"post":G(e);break;case"pre":M(e);break}}const D=(t,e,i)=>{let r=!1,s=Array.isArray(t)?[]:void 0;lt(e,()=>{const n=Array.isArray(t)?t.map(m=>m()):t();if(!r){r=!0,s=n;return}const o=W(()=>i(n,s));return s=n,o})};function ut(t,e){const i=j(()=>ct());let r=_($(new R(a(i),t())));D(()=>a(i),"pre",()=>{p(r,new R(a(i),t()),!0)}),M(()=>{a(r).setOptions(t())});const s=(m,d)=>{a(r).mutate(m,d).catch(ot)};let n=_($(a(r).getCurrentResult()));D(()=>a(r),"pre",()=>{p(n,a(r).getCurrentResult(),!0)}),M(()=>a(r).subscribe(d=>{Q.batchCalls(()=>{Object.assign(a(n),d)})()}));const o=j(()=>new Proxy(a(n),{get:(m,d)=>{const g={...a(n),mutate:s,mutateAsync:a(n).mutate};return d=="value"?g:g[d]}}));return a(o)}function mt(t,e){O(e,!0);/**
 * @license @lucide/svelte v0.545.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2023 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2025.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The MIT License (MIT) (for portions derived from Feather)
 *
 * Copyright (c) 2013-2023 Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */let i=z(e,["$$slots","$$events","$$legacy"]);const r=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];B(t,L({name:"circle-check"},()=>i,{get iconNode(){return r},children:(s,n)=>{var o=I(),m=T(o);F(m,()=>e.children??U),h(s,o)},$$slots:{default:!0}})),P()}function dt(t,e){O(e,!0);/**
 * @license @lucide/svelte v0.545.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2023 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2025.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The MIT License (MIT) (for portions derived from Feather)
 *
 * Copyright (c) 2013-2023 Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */let i=z(e,["$$slots","$$events","$$legacy"]);const r=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];B(t,L({name:"send"},()=>i,{get iconNode(){return r},children:(s,n)=>{var o=I(),m=T(o);F(m,()=>e.children??U),h(s,o)},$$slots:{default:!0}})),P()}var ht=(t,e)=>p(e,!1),pt=x(`<div class="card p-8 text-center" role="status"><!> <h3 class="mt-4 text-xl font-semibold">Message sent</h3> <p class="mt-2 text-muted">Thanks for reaching out. I'll reply by email.</p> <button type="button" class="btn btn-secondary mt-6">Send another</button></div>`),ft=x('<p class="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300" role="alert"> </p>'),bt=x('<form class="space-y-5"><div class="grid gap-5 sm:grid-cols-2"><div><label for="name" class="mb-1.5 block text-sm font-medium text-fg">Name</label> <input type="text" id="name" name="name" required autocomplete="name" class="field"/></div> <div><label for="email" class="mb-1.5 block text-sm font-medium text-fg">Email</label> <input type="email" id="email" name="email" required autocomplete="email" inputmode="email" class="field"/></div></div> <div><label for="message" class="mb-1.5 block text-sm font-medium text-fg">Message</label> <textarea id="message" name="message" rows="5" required class="field resize-y"></textarea></div> <!> <button type="submit" class="btn btn-primary w-full sm:w-auto"><!> </button></form>'),vt=x("<div><!></div>");function kt(t,e){O(e,!0);const i="https://rifky-backend.rifqempul.workers.dev";let r=tt(e,"class",3,""),s=_(null),n=_(!1);const o=ut(()=>({mutationFn:async l=>{const c=await fetch(`${i}/contact`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(l)}),u=await c.json();if(!c.ok||!u.success)throw new Error(u.error||"Something went wrong. Please try again.");return u},onSuccess:()=>{p(n,!0),a(s)?.reset(),q.success("Message sent",{description:"Thanks, I'll reply by email."}),e.onSuccess?.()},onError:l=>{q.error("Message not sent",{description:l.message||"Please try again, or email me directly."})}}));function m(l){l.preventDefault();const c=l.currentTarget;p(s,c,!0);const u=new FormData(c);o.mutate({name:u.get("name")?.toString().trim()||"",email:u.get("email")?.toString().trim()||"",message:u.get("message")?.toString().trim()||""})}var d=vt(),g=b(d);{var H=l=>{var c=pt(),u=b(c);mt(u,{class:"mx-auto h-10 w-10 text-accent"});var w=y(u,6);w.__click=[ht,n],v(c),h(l,c)},J=l=>{var c=bt(),u=y(b(c),4);{var w=f=>{var k=ft(),Y=b(k,!0);v(k),C(()=>A(Y,o.error?.message||"An error occurred")),h(f,k)};K(u,f=>{o.isError&&f(w)})}var S=y(u,2),E=b(S);dt(E,{class:"h-4 w-4"});var V=y(E);v(S),v(c),st(c,f=>p(s,f),()=>a(s)),C(()=>{S.disabled=o.isPending,A(V,` ${o.isPending?"Sending…":"Send message"}`)}),Z("submit",c,m),h(l,c)};K(g,l=>{a(n)?l(H):l(J,!1)})}v(d),C(()=>et(d,1,`${r()??""} w-full`)),h(t,d),P()}X(["click"]);export{kt as C};
