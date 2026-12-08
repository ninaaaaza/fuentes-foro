window.D29=function(){
/* CONEXIÓN Y REGISTRO (y páginas sin plantilla): la conexión y las 3 pantallas del registro con la tarjeta de vidrio (.lg); la política de confidencialidad y denunciar un abuso con el mismo estilo del panel del perfil (.uc) */
/* las dos reglas con :has() del registro (botón apagado y seguridad de la contraseña) se cargan solo en /register: en las demás páginas hacían que cada cambio recalculara todo */
window.lgCss=function(){if(lgCss.ok)return;lgCss.ok=1; /* estilos de la tarjeta .lg y del panel .uc (el anti-VPN también los usa para su aviso) */
var REG=location.pathname==='/register';var s=document.createElement('style');s.textContent=(/* textos largos (términos del registro y política de confidencialidad): títulos, párrafos, listas y avisos */":is(.uc .uc-ter, .lg .lg-ter) h2{display:flex; align-items:center; gap:10px; margin:0 0 12px; padding:0; border:0; font:bold 8px/1 Arial,sans-serif; letter-spacing:.2em; text-transform:uppercase; color:var(--tx);} :is(.uc .uc-ter, .lg .lg-ter) * + h2{margin-top:24px;} :is(.uc .uc-ter, .lg .lg-ter) h2::before{content:'✦'; font-size:11px; color:var(--acc);} :is(.uc .uc-ter, .lg .lg-ter) h2::after{content:''; flex:1; height:1px; background:linear-gradient(90deg, var(--borde, var(--b)), transparent);} :is(.uc .uc-ter, .lg .lg-ter) h3{margin:16px 0 8px; padding:0; border:0; font:bold 12px/1.4 Arial,sans-serif; color:var(--tx);} :is(.uc .uc-ter, .lg .lg-ter) p{margin:0 0 10px; font:12px/1.6 Arial,sans-serif;} :is(.uc .uc-ter, .lg .lg-ter) p:empty{display:none;} #main-content :is(.uc .uc-ter, .lg .lg-ter) ul{margin:0 0 10px; padding:0; list-style:none;} :is(.uc .uc-ter, .lg .lg-ter) li{position:relative; margin:0 0 6px; padding-left:18px; font:12px/1.6 Arial,sans-serif;} :is(.uc .uc-ter, .lg .lg-ter) li::before{content:'✦'; position:absolute; left:0; font-size:10px; color:var(--acc);} :is(.uc .uc-ter, .lg .lg-ter) img{max-width:100%; height:auto;} :is(.uc .uc-ter, .lg .lg-ter) u{text-decoration:none;} :is(.uc .uc-ter, .lg .lg-ter) a, .uc .warning a{font-weight:bold; color:var(--acc) !important; overflow-wrap:anywhere;} :is(.uc .uc-ter, .lg .lg-ter) a:hover, .uc .warning a:hover{color:var(--tx) !important;} :is(.uc .uc-ter, .lg .lg-ter) > br{display:none;} :is(.uc .uc-ter, .lg .lg-ter) span[style*=red]{display:block; margin:14px 0 0; padding:12px 16px; border-left:2px solid var(--acc); background:var(--pes, var(--i)); font:11px/1.7 Arial,sans-serif; color:var(--tx) !important;} .uc p.center{text-align:left;} .uc .obligatory{color:var(--acc);}" /* tarjeta de vidrio (.lg) de la conexión y el registro: centrada, ícono arriba, campos con íconos, interruptores, botón con el degradé del modo */ + ".lg{--g:linear-gradient(135deg, color-mix(in srgb, var(--acc) 62%, #fff), var(--acc)); --c:rgba(255,255,255,.55); --i:rgba(255,255,255,.45); --b:rgba(255,255,255,.9); --d:color-mix(in srgb, var(--tx) 62%, transparent); display:flex; justify-content:center; padding:48px 16px 32px; font:12px/1.5 Arial,sans-serif; color:var(--tx);} [data-modo=oscuro] .lg{--tx:#BDBDBD; --acc:#8A8A8A; --g:linear-gradient(135deg, #6a6a6a, #2e2e2e); --c:rgba(20,20,24,.78); --i:rgba(255,255,255,.06); --b:rgba(255,255,255,.14);} .lg i{font-style:normal; line-height:1; letter-spacing:0; text-transform:none;} .lg-caja{position:relative; box-sizing:border-box; width:min(420px, 100%); padding:60px 32px 26px; border-radius:26px; border:1px solid var(--b); background-color:var(--c); background-image:var(--grano); background-size:150px; text-align:center;} .lg-ancha{width:min(560px, 100%);} .lg-ava{position:absolute; left:50%; top:0; transform:translate(-50%, -50%); display:grid; place-items:center; width:80px; height:80px; border-radius:50%; border:1px solid var(--b); background:var(--g); color:#fff;} .lg-ava .ci-luna{font-size:40px; background:#fff !important;} .lg h1{margin:0 0 6px; padding:0; border:0; font:bold 20px/1.2 Arial,sans-serif; letter-spacing:.14em; text-transform:uppercase; color:var(--tx);} .lg-sub{margin:0 0 22px; font:11px/1.6 Arial,sans-serif; color:var(--d);}" /* pasos del registro: condiciones, tu cuenta, confirmar */ + "#main-content .lg-pasos{display:flex; justify-content:center; margin:-6px 0 22px; padding:0; list-style:none;} .lg-pasos li{position:relative; flex:1; display:grid; justify-items:center; gap:7px; max-width:120px; margin:0; padding:0; font:bold 8px/1.2 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; color:var(--d);} .lg-pasos li + li::before{content:''; position:absolute; top:16px; right:calc(50% + 24px); width:calc(100% - 48px); height:1px; background:var(--b);} .lg-pasos i{display:grid; place-items:center; width:32px; height:32px; border-radius:50%; border:1px solid var(--b); background:var(--i); font-size:17px; color:var(--d);} .lg-pasos .on{color:var(--tx);} .lg-pasos .on i{background:var(--g); color:#fff;} .lg-pasos .ok i{border-color:var(--acc); color:var(--acc);} .lg-pasos .ok + li::before{background:var(--acc);} .lg form{display:grid; gap:12px; margin:0; text-align:left;} .lg-in{display:flex; align-items:center; gap:10px; height:46px; padding:0 14px; border-radius:14px; border:1px solid var(--b); background:var(--i); cursor:text;} .lg-in:focus-within{border-color:var(--acc);} .lg-in > i{flex:none; font-size:19px; color:var(--acc);} #main-content .lg-in :is(input, select, textarea){-webkit-appearance:none; appearance:none; flex:1; width:auto; min-width:0; height:100%; margin:0; padding:0; border:0; border-radius:0; background:none; font:12px Arial,sans-serif; letter-spacing:.02em; color:var(--tx); outline:0; resize:none;} .lg-in input::placeholder{color:var(--d); opacity:1;} .lg-in input:-webkit-autofill{-webkit-text-fill-color:var(--tx); transition:background-color 9999s 0s;} .lg-in .password-container{display:contents;} .lg-in .show_hide_pwd{display:none;} .lg-ojo{flex:none; display:grid; place-items:center; width:30px; height:30px; margin:0 -6px 0 0; padding:0; border:0; border-radius:8px; background:none; color:var(--d); cursor:pointer;} .lg-ojo i{font-size:19px;} .lg-et{margin:4px 0 -6px; padding:0 4px; font:bold 8.5px/1.3 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; color:var(--d);} .lg-fila{display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin:2px 0; font:bold 8.5px/1.3 Arial,sans-serif; letter-spacing:.1em; text-transform:uppercase;} .lg-auto{display:flex; align-items:center; gap:8px; margin:0; cursor:pointer;} #main-content .lg-auto input{-webkit-appearance:none; appearance:none; position:relative; flex:none; width:30px; height:18px; margin:0; padding:0; border-radius:99px; border:1px solid var(--b); background:var(--i); cursor:pointer;} .lg-auto input::before{content:''; position:absolute; top:2px; left:2px; width:12px; height:12px; border-radius:50%; background:var(--d); transition:left .2s;} #main-content .lg-auto input:checked{border-color:var(--acc); background:var(--acc);} .lg-auto input:checked::before{left:14px; background:#fff;} #main-content a.lg-olv{color:var(--acc); text-decoration:none;}" /* términos del registro: el texto en su propio recuadro con scroll y las dos casillas abajo */ + ".lg .lg-ter{max-height:280px; overflow:auto; overscroll-behavior:contain; padding:18px 20px; border-radius:16px; border:1px solid var(--b); background:var(--i);} .lg-acep{display:grid; gap:10px; margin:4px 0 0; padding:0 4px; font:bold 8.5px/1.5 Arial,sans-serif; letter-spacing:.1em; text-transform:uppercase;} #main-content .lg-acep a{color:var(--acc); text-decoration:none;} .lg-aviso:empty{display:none;} .lg .form-error{display:block; margin:0; padding:10px 14px; border-radius:12px; border:1px solid var(--b); background:var(--i); font:bold 8.5px/1.5 Arial,sans-serif; letter-spacing:.1em; text-transform:uppercase; color:#c0566e;}")+(REG?" .lg-caja:has(.lg-acep input:not(:checked)) .lg-bt{opacity:.55;}":"")+(" .lg-bt, .lg-bt2{display:flex; align-items:center; justify-content:center; gap:8px; width:100%; min-height:48px; margin:6px 0 0; padding:8px 18px; border:1px solid var(--b); border-radius:99px; background:var(--g); font:bold 11px/1.3 Arial,sans-serif; letter-spacing:.16em; text-transform:uppercase; text-align:center; color:#fff; cursor:pointer;} .lg-bt i, .lg-bt2 i{flex:none; font-size:19px;} .lg-bt2{min-height:42px; margin:0; font-size:10px;} .lg-o{display:flex; align-items:center; gap:10px; margin:22px 0 12px; font:bold 8.5px/1 Arial,sans-serif; letter-spacing:.14em; text-transform:uppercase; color:var(--d);} .lg-o::before, .lg-o::after{content:''; flex:1; height:1px; background:var(--b);} #main-content a.lg-reg, .lg-mas{display:flex; align-items:center; justify-content:center; gap:8px; box-sizing:border-box; width:100%; height:44px; margin:0; padding:0 16px; border-radius:99px; border:1px solid var(--b); background:var(--i); font:bold 10px/1 Arial,sans-serif; letter-spacing:.14em; text-transform:uppercase; color:var(--tx); text-decoration:none; cursor:pointer;} .lg-reg i, .lg-mas i{font-size:18px;} #main-content .lg-mas{height:auto; margin-top:10px; padding:10px 16px; border:0; background:none; font-size:9px; color:var(--d);} .lg-mas.on{color:var(--tx);} .lg form.lg-mag{margin-top:4px;} .lg form.lg-mag[hidden]{display:none;} .lg-nota{margin:0; font:11px/1.6 Arial,sans-serif; color:var(--d); text-align:center;}" /* seguridad de la contraseña al registrarse (solo se ve mientras escribes) */ + ".lg #cont_pwd{display:flex; float:none; width:auto; height:auto; margin:-4px 0 0; padding:0 4px;}")+(REG?" .lg #cont_pwd:not(:has([style*=block])){display:none;}":"")+(" .lg #cont_pwd .pwd_img{width:auto; height:auto; margin:0; padding:7px 12px; border-radius:99px; border:1px solid var(--b); background:var(--i); font:bold 8px/1 Arial,sans-serif; letter-spacing:.16em; text-transform:uppercase; color:var(--tx);} .lg .pwd_img::before{content:'✦'; margin-right:7px;} .lg #pwd_bad::before{color:#c0566e;} .lg #pwd_middle::before{color:#d29a3c;} .lg #pwd_good::before{color:#4f9b6e;}" /* aviso de error de ForoActivo dentro de la tarjeta */ + ".lg #preview.err{max-width:none; margin:0 0 16px; padding:0; text-align:left;} .lg #preview.err .err-tit{display:none;} .lg .err-msj{gap:12px; padding:10px 14px; border-radius:14px; border:1px solid var(--b);} .lg .err-ico{width:30px; height:30px; font-size:12px;} .lg .err-msj p, .lg .err-msj p span{font-size:11.5px; color:var(--tx) !important;}" /* captcha de Cloudflare (último paso del registro y denuncia) */ + ".lg .cf-turnstile{display:flex; justify-content:center; min-height:65px;} .uc .cf-turnstile{padding:8px 0; border-top:1px solid var(--lin);}" /* lo de ForoActivo que estorba en estas páginas */ + ".uc fieldset.left{float:none; width:auto;} .uc dd .left{float:none;} .uc .content{margin:0; padding:0; overflow:visible; font:inherit; color:inherit;}");document.head.appendChild(s)};
if(!(window._userdata&&_userdata.session_logged_in==1&&!/^\/(profile|privacy|abuse|login|register)$/.test(location.pathname)))lgCss(); /* con la sesión iniciada no hay conexión ni registro: el diseño solo hace falta en la política de confidencialidad, denunciar un abuso y Editar perfil */

(function(){

/* política de confidencialidad y denunciar un abuso: no tienen plantilla en ForoActivo, aquí se les ponen las clases del panel del perfil */
$(function(){
	var m = document.getElementById('main-content');
	if (!m || m.querySelector('.uc, .lg')) return;
	var p = location.pathname,
		log = m.querySelector('form[name=form_login]'),
		reg = p == '/register' && m.querySelector('form#ucp, form#form_confirm');
	if (log) return conexion(m, log);
	if (reg) return registro(m, reg);
	if (p != '/privacy' && p != '/abuse') return;
	var uc = $('<div class="uc"><h1 class="uc-h1"></h1></div>'), tt = $(m).children('.page-title');
	uc.children('h1').text(tt.text());
	tt.remove();
	$(m).children('p').remove();
	if (p == '/privacy') $(m).children('form').remove();
	$(m).children('.panel').appendTo(uc);
	uc.appendTo(m);
	if (p == '/privacy') $('.panel', uc).addClass('uc-ter');
	$('.panel', uc).addClass('uc-caja');
	$('.h3', uc).removeClass('h3').addClass('uc-sub');
	$('.inner > p, .content > p', uc).filter(function(){ return !$(this).closest('.uc-ter').length && !$(this).find('.button2').length; }).addClass('uc-nota');
	$('fieldset > div:not([class])', uc).addClass('uc-nota');
	$('a.button2', uc).addClass('uc-bt');
	$('hr.dashed', uc).remove();
	/* filas con varias partes (tipos de abuso): todo en la misma columna */
	$('dl', uc).each(function(){
		var dd = $(this).children('dd'), uno = dd.first();
		dd.slice(1).each(function(){ uno.append($(this).contents()); $(this).remove(); });
	});
	/* casillas y opciones dentro de su etiqueta, para que queden como píldoras */
	$('dd input[type=radio], dd input[type=checkbox]', uc).each(function(){
		var l = $(this).next('label');
		if (l.length && !$(this).parent().is('label')) $(this).prependTo(l);
	});
	$('dd', uc).contents().filter(function(){ return this.nodeType == 3 && !$.trim(this.nodeValue); }).remove();
	$('.cf-turnstile', uc).attr('data-theme', document.documentElement.dataset.modo == 'oscuro' ? 'dark' : 'light');
	$('input[name=submit]', uc).removeClass('button2').addClass('button1').wrap('<span class="uc-env"></span>');
	var sb = $('.uc-env', uc).parent();
	sb.contents().filter(function(){ return this.nodeType == 3; }).remove();
	sb.children('input[type=reset]').prependTo(sb);
});

/* piezas de la tarjeta: campo con ícono, ojo de la contraseña, interruptor y pasos del registro */
function campo(inp, ico, ph) {
	var l = $('<label class="lg-in"><i class="material-symbols-outlined" aria-hidden="true"></i></label>');
	l.children('i').text(ico);
	inp.className = '';
	inp.removeAttribute('size');
	if (ph) inp.placeholder = ph;
	return l.append(inp);
}
function ojo(caja, pw) {
	var b = $('<button type="button" class="lg-ojo" aria-label="Mostrar contraseña"><i class="material-symbols-outlined" aria-hidden="true">visibility</i></button>').appendTo(caja);
	b.on('click', function () {
		var ve = pw.type === 'password';
		pw.type = ve ? 'text' : 'password';
		b.children('i').text(ve ? 'visibility_off' : 'visibility');
		b.attr('aria-label', ve ? 'Ocultar contraseña' : 'Mostrar contraseña');
	});
}
function interruptor(inp, txt) {
	inp.className = '';
	return $('<label class="lg-auto"></label>').append(inp, $('<span></span>').text($.trim(txt)));
}
function pasos(n) {
	var ol = $('<ol class="lg-pasos"></ol>');
	$.each([['description', 'Condiciones'], ['person', 'Tu cuenta'], ['verified', 'Confirmar']], function (i, x) {
		var li = $('<li><i class="material-symbols-outlined" aria-hidden="true"></i><span></span></li>').appendTo(ol);
		li.addClass(i + 1 < n ? 'ok' : i + 1 == n ? 'on' : '');
		li.children('i').text(i + 1 < n ? 'check' : x[0]);
		li.children('span').text(x[1]);
	});
	return ol;
}

/* conexión (/login): arma la tarjeta con los campos de ForoActivo (mismos nombres, así entra igual) */
function conexion(m, log) {
	var mag = $(m).children('form').not(log)[0], c = $('<div class="lg"><div class="lg-caja"><span class="lg-ava"><i class="ci-luna" aria-hidden="true"></i></span><h1>Conectarse</h1><p class="lg-sub">Escribe tu nombre de usuario y tu contraseña para entrar a Skyland</p></div></div>'), caja = c.children('.lg-caja');
	var el = log.elements, pw = el.password, au = el.autologin, ocultos = $(log).find('input[type=hidden]').detach();
	var cu = campo(el.username, 'person', 'Nombre de usuario'), cc = campo(pw, 'lock', 'Contraseña');
	ojo(cc, pw);
	var fila = $('<div class="lg-fila"><label class="lg-auto"></label><a class="lg-olv" href="/profile?mode=sendpassword">¿Olvidaste tu contraseña?</a></div>');
	au.className = '';
	fila.children('label').append(au, '<span>Entrar automáticamente</span>');
	var bt = $('<button type="submit" name="login" value="Conectarse" class="lg-bt"><i class="material-symbols-outlined" aria-hidden="true">login</i>Conectarse</button>');
	$(log).empty().append(cu, cc, fila, bt, ocultos);
	caja.append(log, '<div class="lg-o">¿Primera vez en Skyland?</div><a class="lg-reg" href="/register"><i class="material-symbols-outlined" aria-hidden="true">person_add</i>Registrarse</a>');
	/* entrar sin contraseña: enlace al correo, se abre con el botón de abajo */
	if (mag && mag.elements.email) {
		var em = mag.elements.email, oc2 = $(mag).find('input[type=hidden]').detach(), ce = campo(em, 'mail', 'Correo de tu cuenta');
		var mas = $('<button type="button" class="lg-mas" aria-expanded="false"><i class="material-symbols-outlined" aria-hidden="true">mail</i>Entrar con un enlace a tu correo</button>');
		$(mag).empty().addClass('lg-mag').prop('hidden', true).append('<p class="lg-nota">Te mandamos un enlace al correo de tu cuenta para entrar sin contraseña.</p>', ce, oc2, '<button type="submit" class="lg-bt2"><i class="material-symbols-outlined" aria-hidden="true">send</i>Enviar enlace</button>');
		mas.on('click', function () {
			var ab = $(mag).prop('hidden');
			$(mag).prop('hidden', !ab);
			mas.toggleClass('on', ab).attr('aria-expanded', ab);
			if (ab) em.focus();
		});
		caja.append(mas, mag);
	}
	$(m).children('.page-title, p, .panel, form').remove();
	$(m).append(c);
	(el.username.value ? pw : el.username).focus();
}

/* registro, pasos 2 y 3 (los términos, paso 1, ya vienen así en la plantilla agreement): la misma tarjeta con los campos de ForoActivo (mismos nombres, así se registra igual) */
function registro(m, f) {
	var fin = f.id == 'form_confirm', el = f.elements, piezas = [], cf = $(f).find('.cf-turnstile')[0], nuevo;
	var c = $('<div class="lg"><div class="lg-caja"><span class="lg-ava"><i class="ci-luna" aria-hidden="true"></i></span><h1></h1><p class="lg-sub"></p></div></div>'), caja = c.children('.lg-caja');
	caja.children('h1').text(fin ? 'Último paso' : 'Crea tu cuenta');
	caja.children('.lg-sub').text(fin ? 'Repite tu contraseña y confirma que no eres un robot' : 'Elige tu nombre de usuario, tu correo y una contraseña');
	caja.append(pasos(fin ? 3 : 2), $(m).find('#preview.err'));
	var ocultos = $(f).find('input[type=hidden]').detach();
	if (fin) {
		var pc = el.password_confirm, cc = campo(pc, 'lock_reset', 'Repite tu contraseña');
		ojo(cc, pc);
		piezas.push(cc);
		/* el captcha va en un cuadro nuevo: si ya estaba dibujado, moverlo lo rompería */
		if (cf) {
			nuevo = document.createElement('div');
			nuevo.className = 'cf-turnstile';
			nuevo.setAttribute('data-sitekey', cf.getAttribute('data-sitekey'));
			nuevo.setAttribute('data-action', cf.getAttribute('data-action') || 'register');
			nuevo.setAttribute('data-theme', document.documentElement.dataset.modo == 'oscuro' ? 'dark' : 'light');
			if (window.turnstile) try { turnstile.remove(cf); } catch (e) {}
			piezas.push(nuevo);
		}
	} else {
		var pw = el.password, cp = campo(pw, 'lock', 'Contraseña'), nota = $(el.wantsnews).next('label').text();
		ojo(cp, pw);
		piezas.push(campo(el.username, 'person', 'Nombre de usuario'), campo(el.email, 'mail', 'Correo electrónico'), cp, $('#cont_pwd', f));
		/* campos del perfil que se pidan al registrarse (si el panel los activa) */
		$('dl', f).each(function () {
			var dl = $(this), ins = dl.children('dd').find('input, select, textarea').not('[type=hidden]');
			if (!ins.length || dl.find('.ti-connect, [name=username], [name=email], [name=password], [name=wantsnews]').length) return;
			piezas.push($('<div class="lg-et"></div>').text($.trim(dl.children('dt').text()).replace(/[\s:*]+$/, '')));
			ins.each(function () {
				piezas.push(/radio|checkbox/.test(this.type) ? interruptor(this, $(this).next('label').text() || this.value) : campo(this, 'edit_note'));
			});
		});
		if (el.wantsnews) piezas.push(interruptor(el.wantsnews, nota));
	}
	var bt = $('<button type="submit" name="submit" value="Registrar" class="lg-bt"><i class="material-symbols-outlined" aria-hidden="true"></i></button>');
	bt.children('i').text(fin ? 'verified' : 'arrow_forward');
	bt.append(fin ? 'Crear mi cuenta' : 'Continuar');
	if (fin) bt.attr('id', 'submit');
	$(f).empty();
	$.each(piezas, function () { $(f).append(this); });
	$(f).append(bt, ocultos);
	caja.append(f);
	if (!fin) caja.append('<div class="lg-o">¿Ya tienes cuenta?</div><a class="lg-reg" href="/login"><i class="material-symbols-outlined" aria-hidden="true">login</i>Conectarse</a>');
	$(m).children().not('script, style').remove();
	$(m).append(c);
	if (nuevo) {
		if (f.clientWidth < 300) nuevo.setAttribute('data-size', 'compact');
		if (window.turnstile) try { turnstile.render(nuevo); } catch (e) {}
	}
	if (fin) pc.focus();
	else if (!el.username.value) el.username.focus();
}

})();
};
