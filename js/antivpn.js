/* ANTI-VPN de Skyland
   Se carga desde overall_header (computador) y desde overall_header de la versión móvil, antes de que se vea la página.
   Las dos plantillas traen <style>html:not(.vpn-ok) body{visibility:hidden}</style>: la página llega tapada y este código la destapa (clase vpn-ok).
   Sin JavaScript, el <noscript> de las plantillas solo muestra un aviso.

   Quién se revisa: visitantes sin cuenta y cuentas del grupo Nuevos (o sin grupo). El staff, los miembros con grupo y los buscadores pasan directo.
   Si la conexión sale con VPN, proxy o Tor: no se ve nada del foro. En /login y en recuperar contraseña solo se ve el formulario para conectarse.

   Capas (basta una para bloquear):
   1) iplocate.io marca VPN, proxy, Tor o servidor (si no responde, api.ipapi.is da la IP y la zona horaria).
   2) proxycheck.io: clave pública en PC (pestaña CORS de proxycheck.io, con la dirección del foro anotada ahí; si la dirección cambia, hay que actualizarla).
   3) hora: zona UTC pura (Tor y programas anti-rastreo), reloj falsificado (las dos formas de leer la hora no coinciden)
      y zona del navegador distinta de la zona de la IP en 1 hora o más, hoy, en enero o en julio (así se notan los países con distinto horario de verano).
   4) WebRTC: si la IP que sale por WebRTC no es la misma que la de la página, hay un proxy o una VPN de extensión.
   5) lista pública de redes VPN de X4BNet (github.com/X4BNet/lists_vpn).
   Si no responde ningún servicio (bloqueador puesto), el foro queda cerrado con un aviso.
   Una conexión limpia se recuerda 30 minutos, solo mientras la IP sea la misma (api.ipify.org). */
(function(){
var de=document.documentElement,K='vpnChk',P=location.pathname,PC='public-7g3g78-06bg89-056x36',IP4=null;
window.AVPN=1;
function ok(){de.classList.add('vpn-ok')}
if(/bot|crawl|spider|slurp|mediapartners|facebookexternalhit/i.test(navigator.userAgent))return ok();

function pide(u,ms){return new Promise(function(r){var x=new XMLHttpRequest();x.open('GET',u);x.timeout=ms||5000;x.onload=function(){r(x.status==200?x.responseText:'')};x.onerror=x.ontimeout=function(){r('')};x.send()})}
function json(t){try{return JSON.parse(t)||{}}catch(e){return{}}}
function v4(ip){return /^\d+\.\d+\.\d+\.\d+$/.test(ip||'')}
function ipv4(){return IP4||(IP4=pide('https://api.ipify.org',4000).then(function(t){t=t.trim();return v4(t)?t:''}))}

/* hora de una zona en una fecha, en horas respecto a UTC */
function off(z,d){try{var f=function(y){return new Date(d.toLocaleString('en-US',{timeZone:y}))};return(f(z)-f('UTC'))/36e5}catch(e){return null}}
function reloj(tzIP){
  var tz=(Intl.DateTimeFormat().resolvedOptions().timeZone)||'',n=new Date(),y=n.getFullYear();
  if(/^(UTC|GMT|Etc\/|Universal|Zulu)/i.test(tz))return true;
  var a=off(tz,n);
  if(a!==null&&Math.abs(a+n.getTimezoneOffset()/60)>.02)return true;
  if(!tzIP||!tz)return false;
  return [n,new Date(y,0,15),new Date(y,6,15)].some(function(d){var p=off(tzIP,d),q=off(tz,d);return p!==null&&q!==null&&Math.abs(p-q)>=1});
}

/* IP pública que deja ver WebRTC (servidor STUN de Google) */
function rtc(){return new Promise(function(r){
  var C=window.RTCPeerConnection||window.webkitRTCPeerConnection,c,ip='',t;
  if(!C)return r('');
  function fin(){clearTimeout(t);try{c.close()}catch(e){}r(ip)}
  try{
    c=new C({iceServers:[{urls:'stun:stun.l.google.com:19302'}]});
    c.createDataChannel('');
    c.onicecandidate=function(e){if(!e.candidate)return fin();var m=/ (\d+\.\d+\.\d+\.\d+) \d+ typ srflx/.exec(e.candidate.candidate);if(m){ip=m[1];fin()}};
    c.createOffer().then(function(o){return c.setLocalDescription(o)}).catch(fin);
    t=setTimeout(fin,2500);
  }catch(e){r('')}
})}

function num(ip){return ip.split('.').reduce(function(a,o){return a*256+ +o},0)>>>0}
function lista(ip){var n=num(ip);return pide('https://cdn.jsdelivr.net/gh/X4BNet/lists_vpn@main/output/vpn/ipv4.txt').then(function(t){
  return t.split('\n').some(function(l){var p=l.trim().split('/');if(!p[1])return false;var m=p[1]==0?0:(~0<<(32-p[1]))>>>0;return((n&m)>>>0)===((num(p[0])&m)>>>0)})})}

function pc(){return pide('https://proxycheck.io/v3/?key='+PC).then(function(t){
  var d=json(t);if(!d.status||d.status=='denied'||d.status=='error')return null;
  var x=(d[d.ip]||{}).detections||{};return !!(x.anonymous||x.proxy||x.vpn||x.tor||x.hosting)})}

function loc(){return pide('https://iplocate.io/api/lookup').then(function(t){
  var d=json(t),p=d.privacy||{};
  if(d.ip)return{ip:d.ip,tz:d.time_zone,mal:!!(p.is_vpn||p.is_proxy||p.is_tor||p.is_hosting)};
  return pide('https://api.ipapi.is/').then(function(t){var e=json(t);return e.ip?{ip:e.ip,tz:e.timezone}:null})})}

/* 'ok', 'vpn' o 'bloq' (no respondió nada) */
function revisa(){
  var w=rtc();
  return Promise.all([ipv4(),loc(),pc()]).then(function(r){
    var ip=r[0],L=r[1],pv=r[2];
    if(!ip&&!L&&pv===null)return 'bloq';
    if(pv===true||(L&&L.mal)||reloj(L&&L.tz))return 'vpn';
    var mi=ip||(L&&v4(L.ip)?L.ip:'');
    return w.then(function(x){
      if(x&&mi&&x!==mi)return true;
      return mi?lista(mi):false;
    }).then(function(m){
      if(m)return 'vpn';
      try{if(ip)sessionStorage.setItem(K,JSON.stringify({t:Date.now(),ip:ip}))}catch(e){}
      return 'ok';
    });
  });
}

function arranca(){
  var U=window._userdata||{};
  if(+U.user_level>0)return ok();
  var inv=U.session_logged_in!=1;
  if(!inv){var g=String(U.groupcolor||'').replace('#','').toLowerCase();if(g&&g!='d1d1d1')return ok()}
  var libre=inv&&(/^\/login/.test(P)||/mode=sendpassword/.test(location.search));
  var c=null;try{c=JSON.parse(sessionStorage.getItem(K)||'null')}catch(e){}
  var paso=(c&&c.ip&&Date.now()-c.t<18e5)?ipv4().then(function(ip){return ip&&ip===c.ip?'ok':revisa()}):revisa();
  paso.then(function(r){
    if(r=='ok')return ok();
    document.addEventListener('submit',function(e){if(/login|sendpassword/.test(e.target.getAttribute('action')||''))return;e.preventDefault();e.stopImmediatePropagation()},true);
    if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',function(){cierra(r,inv,libre)});else cierra(r,inv,libre);
  });
}

function cierra(r,inv,libre){
  var s=document.createElement('style');
  s.textContent="html.vpn-no{overflow:hidden}html.vpn-no body>:not(.vpn-cap){display:none!important}"+
    ".vpn-cap{visibility:visible;position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:20px;overflow:auto;background:var(--grano,none) 0 0/150px,var(--bg,#141414);font:bold 9px/1.6 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--ink,#ddd)}"+
    ".vpn-cap>div{display:grid;justify-items:center;gap:12px;max-width:340px;padding:28px 26px;border-radius:18px;background:color-mix(in srgb,currentColor 8%,transparent);text-align:center}"+
    ".vpn-cap .material-symbols-outlined{font-size:34px}.vpn-cap b{font-size:11px}"+
    ".vpn-cap a{padding:7px 16px;border-radius:99px;background:color-mix(in srgb,currentColor 14%,transparent);color:inherit;text-decoration:none}"+
    ".vpn-cap form{display:grid;gap:8px;width:100%;text-transform:none;letter-spacing:0}";
  document.head.appendChild(s);
  var ico=document.querySelector('link[href*="Material+Symbols"]')?'<i class="material-symbols-outlined" aria-hidden="true">vpn_lock</i>':'';
  var b,t,a='';
  if(r=='bloq'){b='No pudimos revisar tu conexión';t='Desactiva el bloqueador de anuncios o de rastreadores para Skyland y recarga la página.'}
  else if(libre){b='Conexión con VPN';t='Con VPN, proxy o Tor solo puedes conectarte si tu cuenta ya fue aceptada.'}
  else if(inv){b='Conexión no permitida';t='Skyland no se puede ver con VPN, proxy o Tor. Desactívala y recarga la página.';a='<a href="/login">Ya tengo cuenta</a>'}
  else{b='Cuenta en revisión';t='Mientras tu cuenta no sea aceptada, no puedes entrar con VPN, proxy o Tor. Desactívala y recarga la página.'}
  if(r=='vpn')t+=' Si no usas VPN, revisa que la hora de tu computador o celular esté en automático.';
  var cap=document.createElement('div');cap.className='vpn-cap';
  cap.innerHTML='<div>'+ico+'<b>'+b+'</b><span>'+t+'</span>'+a+'</div>';
  if(libre){
    var f=[].filter.call(document.forms,function(x){return /login|sendpassword/.test(x.getAttribute('action')||'')&&x.querySelector('input[type=password],input[name=email]')}).pop();
    if(f)cap.firstChild.appendChild(f);
  }
  document.body.appendChild(cap);
  de.classList.add('vpn-no');
}

if(window._userdata)arranca();else document.addEventListener('DOMContentLoaded',arranca);
})();
