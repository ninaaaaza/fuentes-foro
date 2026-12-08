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
var TB=''; /* link del Tumblr de Skyland para el aviso (vacío = el texto sale sin link) */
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
  /* el aviso usa la tarjeta de la página de conexión (.lg, de conexion.js); en la versión móvil no existe y queda una caja simple */
  var css="html.vpn-no{overflow:hidden}html.vpn-no body>:not(.vpn-cap){display:none!important}"+
    ".vpn-cap{visibility:visible;position:fixed;inset:0;z-index:2147483000;display:grid;align-content:safe center;overflow:auto;background:var(--grano,none) 0 0/150px,var(--bg,#141414)}"+
    ".vpn-cap .lg-ava i{font-size:40px}.vpn-cap .lg-sub a{font-weight:bold;color:var(--tx,#fff);text-decoration:none}.vpn-cap .lg-mas{margin-top:18px}";
  if(window.lgCss)lgCss();
  else css+=".vpn-cap>.lg{display:flex;justify-content:center;padding:20px;font:12px/1.5 Arial,sans-serif;color:#ddd}"+
    ".vpn-cap .lg-caja{width:min(420px,100%);padding:28px 24px;border-radius:26px;background:rgba(255,255,255,.06);text-align:center}"+
    ".vpn-cap .lg-ava{display:none}.vpn-cap h1{margin:0 0 8px;font:bold 16px/1.3 Arial,sans-serif;text-transform:uppercase}.vpn-cap .lg-mas{display:block;padding:12px;border-radius:99px;background:rgba(255,255,255,.1);color:inherit;text-decoration:none}";
  var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
  var ico='<i class="material-symbols-outlined" aria-hidden="true">shield_lock</i>',b,t,a='';
  if(r=='bloq'){b='No pudimos revisar tu conexión';t='Desactiva el bloqueador de anuncios o de rastreadores para Skyland y recarga la página.'}
  else if(libre){b='Conexión con VPN';t='Con VPN, proxy o Tor solo puedes conectarte si ya tienes cuenta.'}
  else if(inv){b='Conexión no permitida';t='Skyland no se puede ver con VPN, proxy o Tor. Desactívala y recarga la página.';a='<a class="lg-mas" href="/login"><i class="material-symbols-outlined" aria-hidden="true">login</i>Ya tengo cuenta</a>'}
  else{b='Cuenta en revisión';t='Mientras tu cuenta no sea aceptada, no puedes entrar con VPN, proxy o Tor. Desactívala y recarga la página.'}
  if(r=='vpn')t+=' Si no usas VPN y te sale este aviso, escríbenos a '+(TB?'<a href="'+TB+'" target="_blank" rel="noopener">nuestro Tumblr</a>':'nuestro Tumblr')+'.';
  var cap=document.createElement('div'),lg=libre&&document.querySelector('#main-content .lg');cap.className='vpn-cap';
  if(lg){
    /* página de conexión: se usa su misma tarjeta, sin la opción de registrarse (se muda con #main-content, porque sus estilos dependen de él) */
    var av=lg.querySelector('.lg-ava'),h=lg.querySelector('h1'),p=lg.querySelector('.lg-sub');
    if(av)av.innerHTML=ico;if(h)h.textContent=b;if(p)p.innerHTML=t;
    [].forEach.call(lg.querySelectorAll('.lg-o,.lg-reg'),function(x){x.remove()});
    cap.appendChild(lg.closest('#main-content')||lg);
  }else{
    cap.innerHTML='<div class="lg"><div class="lg-caja"><span class="lg-ava">'+ico+'</span><h1>'+b+'</h1><p class="lg-sub">'+t+'</p>'+a+'</div></div>';
    if(libre){
      var f=document.querySelector('form[name=form_login]')||[].filter.call(document.forms,function(x){return /sendpassword/.test(x.getAttribute('action')||'')})[0];
      if(f)cap.querySelector('.lg-caja').appendChild(f);
    }
  }
  document.body.appendChild(cap);
  de.classList.add('vpn-no');
}

if(window._userdata)arranca();else document.addEventListener('DOMContentLoaded',arranca);
})();
