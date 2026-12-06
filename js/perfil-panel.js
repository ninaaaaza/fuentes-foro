window.D27=function(){
/* las reglas con :has() que solo sirven donde existe .uc (editar perfil, política de confidencialidad y denunciar un abuso) se cargan solo en esas páginas: en las demás hacían que cada cambio de la página recalculara todo.
   El fondo de cielo de esas páginas (html:has(#tabs…, div.uc, div.lg)) no se carga en el índice, donde nunca aplica */
(function(){if(window._userdata&&_userdata.session_logged_in==1&&!/^\/(profile|privacy|abuse|login|register)$/.test(location.pathname))return; /* con la sesión iniciada, este diseño solo se usa en Editar perfil, la política de confidencialidad y denunciar un abuso */
var UC=/^\/(profile|privacy|abuse)$/.test(location.pathname),IX=/^\/(forum)?$/.test(location.pathname);var s=document.createElement('style');s.textContent=(/* PANEL DEL PERFIL (todas las pestañas de "Editar mi perfil"): mismo estilo de la página de mensajes privados */ /* fondo de cielo (igual que en los foros; también en la conexión, div.lg): degradé, estrellas y grano */"")+(IX?"":"html:has(#tabs a[href*=\"page_profil=\"], div.uc, div.lg){--sky1:var(--soft); --sky2:#716160; --sky3:#7D706D; --est:#fff;} html[data-modo=neutro]:has(#tabs a[href*=\"page_profil=\"], div.uc, div.lg){--sky1:#7c90a4; --sky2:#9fb0c1; --sky3:#c9d6e2;} html[data-modo=oscuro]:has(#tabs a[href*=\"page_profil=\"], div.uc, div.lg){--sky1:#0c0c0f; --sky2:#16161b; --sky3:#24242a; --est:rgba(255,255,255,.6);} html:has(#tabs a[href*=\"page_profil=\"], div.uc, div.lg)::before{background:linear-gradient(170deg, var(--sky1), var(--sky2) 55%, var(--sky3));} html:has(#tabs a[href*=\"page_profil=\"], div.uc, div.lg)::after{content:\"\"; position:fixed; inset:0; z-index:-1; pointer-events:none; background:var(--grano) 0 0 / 150px, radial-gradient(circle at 20px 30px, var(--est) 1px, transparent 1.6px) 0 0 / 97px 89px, radial-gradient(circle at 70px 60px, var(--est) .8px, transparent 1.4px) 0 0 / 131px 113px, radial-gradient(circle at 40px 12px, var(--est) 1.3px, transparent 2px) 0 0 / 173px 157px, radial-gradient(circle at 12px 50px, var(--est) .6px, transparent 1.2px) 0 0 / 59px 67px;}")+(" .uc{--caja:rgba(255,255,255,.22); --pes:rgba(255,255,255,.35); --pes2:rgba(255,255,255,.12); --borde:rgba(255,255,255,.9); --lin:color-mix(in srgb, var(--borde) 45%, transparent); --lista:color-mix(in srgb, var(--soft) 65%, #fff); container-type:inline-size; max-width:1600px; margin:0 auto 22px; padding:0 16px; box-sizing:border-box; font:12px/1.5 Arial,sans-serif; color:var(--tx);} [data-modo=oscuro] .uc{--tx:#BDBDBD; --acc:#8A8A8A; --caja:rgba(0,0,0,.35); --pes:rgba(255,255,255,.06); --pes2:rgba(0,0,0,.18); --borde:rgba(255,255,255,.14); --lista:#1A1A1A;} .uc a{color:var(--tx); text-decoration:none;} .uc a:hover{color:var(--acc);} .uc img[src*=\"/empty.gif\"]{display:none;}" /* título grande: el nombre de la pestaña elegida (siempre en una línea; si no cabe termina en "…") */ + ".uc h1.uc-h1{min-width:0; margin:0 0 14px; padding:0 0 .12em; border:0; font:bold 28px/1.2 Arial,sans-serif; letter-spacing:.06em; text-transform:uppercase; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; color:transparent; background:linear-gradient(var(--bg2) 50%, color-mix(in srgb, var(--bg2) 60%, #fff)); -webkit-background-clip:text; background-clip:text;} [data-modo=oscuro] .uc h1.uc-h1{background-image:linear-gradient(var(--wb) 50%, #8a8a94);}" /* pestañas: cápsulas con el ícono en un círculo; la elegida va rellena con el color del modo */ + ".uc #tabs{--tb:#FBF8F6; --tt:#3A2C2C; --ti:rgba(137,119,119,.2); --to:#4A3838; --tot:#FBF8F6; margin:0 0 14px; padding:0;} [data-modo=neutro] .uc #tabs{--tb:#F8FAFC; --tt:#2B3E50; --ti:rgba(108,127,145,.2); --to:#334B60; --tot:#F8FAFC;} [data-modo=oscuro] .uc #tabs{--tb:#313131; --tt:#E8E8E8; --ti:rgba(255,255,255,.08); --to:#D6D6D6; --tot:#2E2E2E;} .uc #tabs ul{display:flex; flex-wrap:wrap; gap:8px; margin:0; padding:0; list-style:none;} .uc #tabs li{flex:none; display:block; margin:0; padding:0; border-radius:99px; background:var(--tb);} .uc #tabs li.activetab{background:var(--to);} .uc #tabs a{float:none; display:flex; align-items:center; gap:9px; margin:0; padding:5px 16px 5px 5px; background:none; font:bold 9px/1 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; white-space:nowrap; color:var(--tt);} .uc #tabs li.activetab a{color:var(--tot);} .uc #tabs a span{float:none; display:block; margin:0; padding:0; background:none; color:inherit;} .uc #tabs i{display:grid; place-items:center; flex:none; width:28px; height:28px; border-radius:50%; background:var(--ti); font-size:16px; line-height:1; color:inherit;} .uc #tabs li.activetab i{background:color-mix(in srgb, var(--tot) 16%, transparent);}" /* lo de ForoActivo que estorba */ + ".uc #cp-main{float:none; width:auto; margin:0; padding:0;} .uc :is(.corners-top, .corners-bottom), .uc #cp-main .clear, .uc #parent_editor_simple > .clear{display:none;} .uc .panel, .uc #cp-main .panel.sig{margin:0; padding:0; border:0; border-radius:0; background:none;}" /* las listas de ForoActivo dentro del panel le quitan el relleno a todas las listas; a las listas propias se les devuelve */ + ".uc #cp-main .cat-bus-lista{padding:6px !important;} .uc .inner{margin:0; padding:0; background:none;} .uc form{margin:0;}" /* cajas de vidrio con grano; la que tiene una lista abierta queda encima de la siguiente */ + ".uc .uc-caja{position:relative; margin:0 0 14px; padding:16px 20px; background:var(--grano) 0 0 / 150px, var(--caja); color:var(--tx);} .uc .uc-caja:has(.cat-bus.abierto){z-index:5;}" /* títulos de cada caja: estrella, nombre y una línea que se apaga */ + ".uc .uc-sub{display:flex; align-items:center; gap:10px; margin:0 0 12px; padding:0; border:0; font:bold 8px/1 Arial,sans-serif; letter-spacing:.2em; text-transform:uppercase; color:var(--tx);} .uc .uc-sub::after{content:\"\"; flex:1; height:1px; background:linear-gradient(90deg, var(--borde), transparent);}" /* explicaciones de cada caja: letra chica y normal (con #cp-main delante para ganarle a ForoActivo, que agranda los párrafos del panel) */ + ".uc .uc-nota, .uc #cp-main .uc-nota{margin:0 0 12px; font:11px/1.5 Arial,sans-serif; letter-spacing:normal; text-transform:none; opacity:.75;} .uc .uc-nota:empty{display:none;}" /* filas de datos: nombre a la izquierda y el campo a la derecha, separadas por una línea */ + ".uc fieldset{min-width:0; margin:0; padding:0; border:0;} .uc fieldset dl{display:grid; grid-template-columns:170px minmax(0, 1fr); align-items:center; gap:12px; margin:0; padding:8px 0; border-top:1px solid var(--lin);} .uc fieldset dl::before, .uc fieldset dl::after{display:none;} .uc fieldset dl:first-of-type{border-top:0; padding-top:0;} .uc fieldset :is(dt, dd){float:none; width:auto; margin:0; padding:0; border:0;} .uc fieldset dt, .uc fieldset dt label{font:bold 8px/1.5 Arial,sans-serif; letter-spacing:.2em; text-transform:uppercase; color:var(--tx);} .uc fieldset dt{opacity:.7;} .uc fieldset dd{display:flex; flex-wrap:wrap; align-items:center; gap:8px; min-width:0;} .uc fieldset dd br{display:none;} .uc fieldset dd > strong{font:bold 12px/1.4 Arial,sans-serif;} .uc dd > em{font:bold 8px/1.6 Arial,sans-serif; font-style:normal; letter-spacing:.12em; text-transform:uppercase; opacity:.7;} .uc dd .italic{flex-basis:100%; font-size:11px; font-style:normal; opacity:.7;} .uc dd .italic:empty{display:none;} .uc dd form{display:flex; flex-wrap:wrap; align-items:center; gap:8px; width:100%;} .uc dd form br{display:none;}" /* campos de texto, listas y botones (los mismos de "Llévame a") */ + ".uc :is(input.inputbox, select, input[type=text], input[type=url], input[type=email], input[type=password], textarea.inputbox){box-sizing:border-box; height:36px; max-width:100%; margin:0; padding:0 14px; border-radius:11px; border:1px solid var(--borde); background:var(--pes); font:12px Arial,sans-serif; color:var(--tx); outline:0; transition:background .2s;} .uc :is(input.inputbox, input[type=text], input[type=url], input[type=email], input[type=password], textarea.inputbox):focus{background:rgba(255,255,255,.75);} [data-modo=oscuro] .uc :is(input.inputbox, input[type=text], input[type=url], input[type=email], input[type=password], textarea.inputbox):focus{background:rgba(255,255,255,.12);} .uc :is(dd, .frm-form p) :is(input.inputbox, input[type=text], input[type=url], input[type=password], textarea.inputbox){flex:1 1 200px; width:auto !important; min-width:0;} .uc textarea.inputbox{flex-basis:100%; height:auto; min-height:90px; padding:10px 14px; line-height:1.5; resize:vertical;} .uc input:-webkit-autofill{-webkit-text-fill-color:var(--tx); caret-color:var(--tx); transition:background-color 99999s ease-in-out 0s;} .uc select{padding:0 10px; cursor:pointer;} [data-modo=oscuro] .uc select option{background:#1A1A1A;} .uc :is(input.button1, input.button2, input.button, input[type=submit], input[type=reset], input[type=button], button.button1, .uc-bt){box-sizing:border-box; display:inline-flex; align-items:center; height:36px; margin:0; padding:0 16px; border-radius:11px; border:1px solid var(--borde); background:var(--pes); font:bold 9px/1 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; color:var(--tx); cursor:pointer; transition:background .2s;} .uc :is(input.button1, input.button2, input.button, input[type=submit], input[type=reset], input[type=button], button.button1, .uc-bt):hover{background:#fff; color:var(--tx);} [data-modo=oscuro] .uc :is(input.button1, input.button2, input.button, input[type=submit], input[type=reset], input[type=button], button.button1, .uc-bt):hover{background:rgba(255,255,255,.16);} .uc input[type=file]{max-width:100%; font:12px Arial,sans-serif; color:var(--tx);} .uc input[type=file]::file-selector-button{box-sizing:border-box; height:36px; margin:0 10px 0 0; padding:0 16px; border-radius:11px; border:1px solid var(--borde); background:var(--pes); font:bold 9px/1 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; color:var(--tx); cursor:pointer;}" /* opciones (Sí / No, género...): casillas como etiquetas; la elegida se ilumina */ + ".uc dd ul.profile_field_list{display:flex; flex-wrap:wrap; gap:8px; margin:0; padding:0; list-style:none;} .uc dd ul.profile_field_list li{margin:0; padding:0;} .uc dd :is(label, .uc-cas){display:inline-flex; align-items:center; gap:8px; padding:9px 14px; border-radius:99px; background:var(--pes); font:bold 8px/1 Arial,sans-serif; letter-spacing:.16em; text-transform:uppercase; cursor:pointer; transition:background .2s;} .uc dd :is(label, .uc-cas):has(input:checked){background:#fff;} [data-modo=oscuro] .uc dd :is(label, .uc-cas):has(input:checked){background:rgba(255,255,255,.16);} .uc :is(input[type=checkbox], input[type=radio]){width:14px; height:14px; margin:0; accent-color:var(--acc);}" /* avatar actual y premios (pestaña Informaciones y Avatar) */ + ".uc .uc-avatar img{display:block; max-width:100%; max-height:260px; border-radius:14px;} .uc .uc-avatar:not(:has(img)){display:none;} .uc .uc-premios{display:flex; flex-direction:column; align-items:center; gap:12px;}" /* botones de guardar: los demás en vidrio y el principal como la píldora de "Nuevo tema" */ + ".uc .submit-buttons{display:flex; flex-wrap:wrap; justify-content:flex-end; align-items:center; gap:12px; margin:0 0 14px; text-align:right;} .uc .uc-pie{margin:0 0 14px;} .uc .uc-pie .submit-buttons{margin:0;} .uc-env{--b1:var(--bg2); --b2:#716160; --b3:#E3D9CC; display:inline-block; padding:6px; border:1px solid rgba(255,255,255,.7); border-radius:99px; background:color-mix(in srgb, var(--b3) 35%, transparent);} [data-modo=neutro] .uc-env{--b1:#3e5a73; --b2:#7f9cb6; --b3:#f0f6fb;} [data-modo=oscuro] .uc-env{--b1:#2b2b31; --b2:#5d5d68; --b3:#e4e4ea;} .uc .uc-env input.button1{height:auto; padding:15px 40px; border:0; border-top:1px solid rgba(255,255,255,.45); border-radius:99px; background:radial-gradient(55% 80% at 50% 115%, var(--b3), transparent 70%), radial-gradient(farthest-side, transparent 50%, var(--b1)), var(--b2); font-size:11px; letter-spacing:.16em; color:#fff;} .uc .uc-env input.button1:hover{background:radial-gradient(55% 80% at 50% 115%, var(--b3), transparent 60%), radial-gradient(farthest-side, transparent 40%, var(--b1)), var(--b2); color:#fff;}" /* listas desplegables: las de ForoActivo se cambian por la misma lista de "Llévame a" (las del sistema no se pueden pintar) */ + ".uc .cat-bus{font:bold 9px/1 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; color:var(--tx);} .uc .cat-bus{flex:0 1 240px; width:240px;} .uc select.ok{display:none;} .uc .cat-bus-bt{background:var(--pes); border-color:var(--borde);} .uc .cat-bus-lista{max-height:260px; overflow-y:auto; overscroll-behavior:contain; background:var(--lista); border:1px solid var(--borde);} .uc .cat-bus-lista a.on{background:rgba(255,255,255,.85);} [data-modo=oscuro] .uc .cat-bus-lista a:is(:hover, .on){background:rgba(255,255,255,.08);}" /* tablas (notificaciones, temas supervisados, favoritos, borradores, hashtags): filas separadas por una línea */ + ".uc table.table1{width:100%; margin:0; border:0; border-collapse:collapse; background:none;} .uc .table1 th{padding:0 10px 10px; border:0; border-bottom:1px solid var(--lin); background:none; font:bold 8px/1.4 Arial,sans-serif; letter-spacing:.2em; text-transform:uppercase; text-align:center; color:var(--tx); opacity:.7;} .uc .table1 :is(th.name, th:first-child){text-align:left;} .uc .table1 td{padding:10px; border:0; border-bottom:1px solid var(--lin); background:none !important; vertical-align:middle; font:12px/1.5 Arial,sans-serif; color:var(--tx);} .uc .table1 td.posts{text-align:center;} .uc .table1 tbody tr:last-child td{border-bottom:0;} .uc .table1 tbody tr{transition:background .2s;} .uc .table1 tbody tr:hover{background:color-mix(in srgb, var(--pes) 70%, transparent);} .uc .table1 tbody tr:only-child td[colspan]{padding:22px 10px; text-align:center; font:bold 8px/1.6 Arial,sans-serif; letter-spacing:.16em; text-transform:uppercase; opacity:.75;} .uc .table1 a.topictitle{font:bold 12px/1.4 Arial,sans-serif; letter-spacing:.04em;} .uc .table1 .postdetails{font:bold 8px/1.4 Arial,sans-serif; letter-spacing:.14em; text-transform:uppercase;} .uc .table1 td:first-child:has(> img[src*=\"/empty.gif\"]:only-child)::before{content:\"\\f086\"; font:900 12px/1 \"Font Awesome 6 Free\"; color:var(--acc);} .uc .table1 a:has(> img[src*=\"/empty.gif\"]:only-child)::before{content:\"\\f061\"; font:900 10px/1 \"Font Awesome 6 Free\"; color:var(--acc);}" /* marcar / desmarcar todos y botones de abajo de las tablas: píldoras chicas (sin los "::" de ForoActivo) */ + ".uc #cp-main .right-box{float:none; display:flex; flex-wrap:wrap; justify-content:flex-end; align-items:center; gap:6px; margin:12px 0 0; font-size:0; line-height:0;} .uc #cp-main .right-box br{display:none;} .uc #cp-main .right-box a{display:inline-flex; align-items:center; height:26px; padding:0 12px; border-radius:99px; background:var(--pes); font:bold 7.5px/1 Arial,sans-serif; letter-spacing:.14em; text-transform:uppercase; color:var(--tx); transition:background .2s;} .uc #cp-main .right-box a:hover{background:#fff;} [data-modo=oscuro] .uc #cp-main .right-box a:hover{background:rgba(255,255,255,.16);} .uc #cp-main .right-box input{margin-left:6px;}")+(UC?" .uc .right-box:not(:has(input, select, a:not([href=\"#top\"]))){display:none;}":"")+(/* paginación */".uc .pagination, .uc #cp-main .pagination{float:none; display:flex; flex-wrap:wrap; justify-content:center; gap:6px; margin:14px 0 0; font:bold 9px/1 Arial,sans-serif;} .uc .pagination:empty{display:none;} .uc .pagination :is(a, strong){box-sizing:border-box; display:grid; place-items:center; min-width:30px; height:30px; padding:0 9px; border:1px solid var(--borde); border-radius:99px; background:var(--pes); color:var(--tx); transition:background .2s;} .uc .pagination a:hover{background:#fff;} .uc .pagination strong{background:var(--acc); border-color:var(--acc); color:#fff;} [data-modo=oscuro] .uc .pagination a:hover{background:rgba(255,255,255,.16);} [data-modo=oscuro] .uc .pagination strong{background:rgba(255,255,255,.18); border-color:transparent; color:#E6E6E6;}" /* amigos e ignorados: cada nombre en una píldora con su botón para quitarlo */ + ".uc .friends-foes-list{display:inline-flex; width:auto; align-items:center; gap:8px; padding:6px 6px 6px 14px; border-radius:99px; background:var(--pes); font:bold 9px/1 Arial,sans-serif; letter-spacing:.1em; text-transform:uppercase;} .uc .friends-foes-list strong{font:inherit;} .uc .friends-foes-list em{font-style:normal; opacity:.7;} .uc .friends-foes-list a[href*=\"remove=\"]{display:grid; place-items:center; width:22px; height:22px; border-radius:50%; background:var(--pes); transition:background .2s;} .uc .friends-foes-list a[href*=\"remove=\"]::before{content:\"\\f00d\"; font:900 9px/1 \"Font Awesome 6 Free\"; color:var(--acc);} .uc .friends-foes-list a[href*=\"remove=\"]:hover{background:#fff;} [data-modo=oscuro] .uc .friends-foes-list a[href*=\"remove=\"]:hover{background:rgba(255,255,255,.16);}" /* miembros que sigue: tarjetas con la foto, el nombre y el botón para dejar de seguir */ + ".uc .followers_block{display:grid; grid-template-columns:repeat(auto-fill, minmax(170px, 1fr)); gap:14px;} .uc .follower-card{display:flex; flex-direction:column; gap:10px; padding:6px 6px 12px; border:1px solid var(--borde); border-radius:20px; background:var(--pes); text-align:center;} .uc .follower-card > img{display:block; width:100% !important; height:auto !important; max-width:none !important; max-height:none !important; aspect-ratio:3 / 5; object-fit:cover; border-radius:15px;} .uc .follower-card .details{display:flex; flex-direction:column; align-items:center; gap:8px;} .uc .follower-card .details p{margin:0; font:bold 11px/1.3 Arial,sans-serif; letter-spacing:.06em; text-transform:uppercase;} .uc .follower-card .details strong{font:inherit;}" /* hashtags: el campo para seguir uno nuevo */ + ".uc #cp-main .frm-form p{display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:0; font-size:12px;}" /* firma: el editor con los mismos íconos y vidrio de la página de escribir, y los emoticonos a la derecha */ + ".uc #parent_editor_simple{display:grid; grid-template-columns:minmax(0, 1fr) 300px; grid-template-areas:\"pri lado\"; align-items:start; gap:20px;} .uc #message-box{grid-area:pri; float:none; width:auto; margin:0;} .uc #message-box > br{display:none;} .uc #message-box > .left-box{float:none; margin:0 0 6px; font:bold 8px/1.4 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; opacity:.7;} .uc #message-box > .left-box:has(#helpbox:empty){display:none;} .uc #textarea_content{width:auto !important;} .uc #smiley-box{grid-area:lado; float:none; width:auto; margin:0; padding:0 0 0 20px; border-left:1px solid var(--lin); background:none; font:bold 8px/1.9 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; color:var(--tx);} .uc #smiley-box br{display:none;}" /* debajo de los emoticonos: qué está activado (HTML, BBCode, emoticonos), uno por línea con su estrella */ + ".uc .uc-est{display:flex; flex-direction:column; gap:6px; margin:10px 0 0; padding:10px 0 0; border-top:1px solid var(--lin);} .uc .uc-est span{display:block;} .uc .uc-est span::before{content:\"\\2726\"; margin-right:8px; color:var(--acc);}" /* firma: Previsualizar y Registrar van centrados debajo del editor */ + ".uc #message-box .submit-buttons{justify-content:center; margin:16px 0 0;} .uc #smileyContainer{margin:0 0 10px;} .uc #smileyContainer iframe{display:block; width:100%; height:400px; border:0; background:transparent;} .uc .sceditor-container{--grp:rgba(255,255,255,.55); position:relative; box-sizing:border-box; width:100% !important; border:1px solid var(--borde) !important; border-radius:14px; background:rgba(255,255,255,.45) !important;} [data-modo=oscuro] .uc .sceditor-container{--grp:rgba(255,255,255,.07); background:rgba(0,0,0,.3) !important;} .uc .sceditor-toolbar{display:flex; flex-wrap:wrap; gap:6px; padding:8px; border:0; border-bottom:1px solid var(--borde); border-radius:13px 13px 0 0; background:var(--pes);} .uc .sceditor-container :is(textarea, iframe){border-radius:0 0 13px 13px;} .uc .sceditor-container textarea{box-sizing:border-box; padding:16px 18px !important; font:13px/1.7 Arial,sans-serif !important; color:var(--tx) !important; background:transparent !important;} .uc .sceditor-group{display:flex; margin:0; padding:2px; border:0; border-radius:10px; background:var(--grp);} .uc .sceditor-button{float:none; display:grid; place-items:center; width:28px; height:28px; margin:0; padding:0; border:0; text-indent:0; border-radius:8px; background:none !important; cursor:pointer; transition:background .2s;} .uc .sceditor-button div{display:none;} .uc .sceditor-button::before{content:\"\\2726\"; font:900 12px/1 \"Font Awesome 6 Free\"; color:var(--tx);} .uc .sceditor-button:hover, .uc .sceditor-button.active{background:#fff !important;} [data-modo=oscuro] .uc .sceditor-button:hover, [data-modo=oscuro] .uc .sceditor-button.active{background:rgba(255,255,255,.16) !important;} .uc .sceditor-button.disabled{opacity:.35;} .uc .sceditor-button-bold::before{content:\"\\f032\";} .uc .sceditor-button-italic::before{content:\"\\f033\";} .uc .sceditor-button-underline::before{content:\"\\f0cd\";} .uc .sceditor-button-strike::before{content:\"\\f0cc\";} .uc .sceditor-button-left::before{content:\"\\f036\";} .uc .sceditor-button-center::before{content:\"\\f037\";} .uc .sceditor-button-right::before{content:\"\\f038\";} .uc .sceditor-button-justify::before{content:\"\\f039\";} .uc .sceditor-button-bulletlist::before{content:\"\\f0ca\";} .uc .sceditor-button-orderedlist::before{content:\"\\f0cb\";} .uc .sceditor-button-horizontalrule::before{content:\"\\f068\";} .uc .sceditor-button-quote::before{content:\"\\f10d\";} .uc .sceditor-button-code::before{content:\"\\f121\";} .uc .sceditor-button-faspoiler::before{content:\"\\f070\";} .uc .sceditor-button-fahide::before{content:\"\\f023\";} .uc .sceditor-button-table::before{content:\"\\f0ce\";} .uc .sceditor-button-servimg::before{content:\"\\f0ee\";} .uc .sceditor-button-image::before{content:\"\\f03e\";} .uc .sceditor-button-link::before{content:\"\\f0c1\";} .uc .sceditor-button-embed::before{content:\"\\f87c\";} .uc .sceditor-button-youtube::before{content:\"\\f167\"; font-family:\"Font Awesome 6 Brands\"; font-weight:400;} .uc .sceditor-button-headers::before{content:\"\\f1dc\";} .uc .sceditor-button-size::before{content:\"\\f034\";} .uc .sceditor-button-color::before{content:\"\\f53f\";} .uc .sceditor-button-font::before{content:\"\\f031\";} .uc .sceditor-button-removeformat::before{content:\"\\f87d\";} .uc .sceditor-button-more::before{content:\"\\f141\";} .uc .sceditor-button-subscript::before{content:\"\\f12c\";} .uc .sceditor-button-superscript::before{content:\"\\f12b\";} .uc .sceditor-button-fascroll::before{content:\"\\f337\";} .uc .sceditor-button-faupdown::before{content:\"\\f338\";} .uc .sceditor-button-farand::before{content:\"\\f522\";} .uc .sceditor-button-mention::before{content:\"\\40\";} .uc .sceditor-button-emoticon::before{content:\"\\f118\";} .uc .sceditor-button-twemojifa::before{content:\"\\f118\";} .uc .sceditor-button-date::before{content:\"\\f133\";} .uc .sceditor-button-time::before{content:\"\\f017\";} .uc .sceditor-button-pastetext::before{content:\"\\f0ea\";} .uc .sceditor-button-source::before{content:\"\\f1c9\";} .uc .sceditor-button-hover::before{content:\"\\f245\";} .uc .sceditor-grip{opacity:.4;}" /* firma: la vista previa se ve como la firma en las respuestas, con la línea fina, la estrella alargada al centro y aire arriba */ + ".uc .vp{max-width:none; margin:0 0 16px; padding:0;} .uc .vp-de{display:none;} .uc #cp-main .vp .content{position:relative; padding:50px 2px 0;} .uc .vp .content::before, .uc .vp .content::after{content:\"\"; position:absolute; top:0; height:26px; pointer-events:none;} .uc .vp .content::before{left:0; right:0; background:linear-gradient(90deg, transparent, color-mix(in srgb, var(--tx) 45%, transparent) 18%, color-mix(in srgb, var(--tx) 80%, transparent) 50%, color-mix(in srgb, var(--tx) 45%, transparent) 82%, transparent) center / 100% 1px no-repeat;} .uc .vp .content::after{left:calc(50% - 45px); width:90px; background:linear-gradient(90deg, var(--acc), var(--tx), var(--acc)); -webkit-mask:url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2090%2026%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M0%2013Q38%2011.6%2045%200Q52%2011.6%2090%2013Q52%2014.4%2045%2026Q38%2014.4%200%2013Z%22%2F%3E%3C%2Fsvg%3E') center / contain no-repeat; mask:url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2090%2026%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M0%2013Q38%2011.6%2045%200Q52%2011.6%2090%2013Q52%2014.4%2045%2026Q38%2014.4%200%2013Z%22%2F%3E%3C%2Fsvg%3E') center / contain no-repeat;}" /* paleta de colores propia del botón de color: muestra del color, gotero, colores rápidos y cuadrícula (igual que en los temas y en la página de escribir) */ + ".uc .es-pal{position:absolute; z-index:40; box-sizing:border-box; width:276px; padding:8px; border:1px solid var(--borde); border-radius:0; background:var(--lista); font:bold 8px/1 Arial,sans-serif; letter-spacing:.14em; text-transform:uppercase; color:var(--tx);} .uc .es-pal[hidden]{display:none;} .uc .es-pal-top{display:flex; align-items:center; justify-content:space-between; height:46px; padding:0 6px 0 8px; background:var(--c, #000); transition:background .15s;} .uc .es-pal-top b{padding:5px 8px; background:rgba(255,255,255,.85); color:#2b2630;} .uc .es-pal-gota{flex:none; box-sizing:border-box; position:relative; display:grid; place-items:center; width:34px; height:34px; margin:0; padding:0; background:#fff; cursor:pointer;} .uc .es-pal-gota::before{content:\"\\f1fb\"; font:900 13px/1 \"Font Awesome 6 Free\"; color:#2b2630;} .uc .es-pal-gota input{position:absolute; inset:0; width:100%; height:100%; margin:0; padding:0; opacity:0; cursor:pointer;} .uc .es-pal-fila{display:grid; grid-template-columns:repeat(8, 1fr); gap:3px; margin:6px 0;} .uc .es-pal-grid{display:grid; grid-template-columns:repeat(10, 1fr); gap:2px;} .uc .es-pal :is(.es-pal-fila, .es-pal-grid) button{aspect-ratio:1; min-width:0; height:auto; margin:0; padding:0; border:0; border-radius:0; background:var(--c); cursor:pointer;} .uc .es-pal :is(.es-pal-fila, .es-pal-grid) button:hover{outline:2px solid #fff; outline-offset:-2px;} .uc .es-pal p{margin:8px 0 0; padding:7px 0 0; border-top:1px solid var(--lin); text-align:center; opacity:.7;}" /* ventanitas del editor (colores, tamaños, enlaces...) con el fondo de las listas del foro */ + ".uc .sceditor-dropdown{z-index:30; box-sizing:border-box; min-width:200px; max-height:300px; overflow-y:auto; overscroll-behavior:contain; margin-top:6px; padding:6px; border:1px solid var(--borde); border-radius:14px; background:var(--lista); font:bold 9px/1.3 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; color:var(--tx);} [data-modo=oscuro] .uc .sceditor-dropdown{--tx:#D6D6D6;} .uc .sceditor-dropdown :is(a, font, span, label, .sceditor-header-option){color:var(--tx) !important;} .uc .sceditor-dropdown a{display:block; padding:8px 10px; border-radius:10px; text-decoration:none;} .uc .sceditor-dropdown :is(a, .sceditor-header-option):hover{background:rgba(255,255,255,.85);} [data-modo=oscuro] .uc .sceditor-dropdown :is(a, .sceditor-header-option):hover{background:rgba(255,255,255,.08);} .uc .sceditor-dropdown div{margin:0; padding:0;} .uc .sceditor-dropdown br{display:none;} .uc .sceditor-dropdown:has(input[type=text]){width:260px; padding:10px;}")+(UC?" .uc .sceditor-dropdown:has(input[type=text]) div + div{margin-top:8px;}":"")+(" .uc .sceditor-dropdown label{display:block; margin:0 0 4px 2px; padding:0; font-size:8px; line-height:1; opacity:.85;} .uc .sceditor-dropdown input[type=text]{display:block; width:100%; height:34px;} .uc .sceditor-dropdown :is(input.button, input[type=button], input[type=submit]){display:flex; justify-content:center; width:100%; height:34px; margin:8px 0 0;} .uc .sceditor-dropdown .sceditor-header-option{padding:6px 10px; border-radius:10px; cursor:pointer;}" /* ventanas de "Buscar un usuario" (amigos e ignorados) */)+(UC?" body:has(.uc) .jqmWindow{--pes:rgba(255,255,255,.35); --borde:rgba(255,255,255,.9); --lista:color-mix(in srgb, var(--soft) 65%, #fff); box-sizing:border-box; width:420px !important; margin-left:-210px !important; padding:20px 22px !important; border:1px solid var(--borde) !important; border-radius:0 !important; background:var(--grano) 0 0 / 150px, var(--lista) !important; font:12px/1.5 Arial,sans-serif; color:var(--tx);} [data-modo=oscuro] body:has(.uc) .jqmWindow{--tx:#BDBDBD; --acc:#8A8A8A; --pes:rgba(255,255,255,.06); --borde:rgba(255,255,255,.14); --lista:#1A1A1A;} body:has(.uc) .jqmWindow :is(#simple-wrap, .panel, .inner){margin:0; padding:0; border:0; background:none;} body:has(.uc) .jqmWindow :is(.corners-top, .corners-bottom, br){display:none;} body:has(.uc) .jqmWindow h1.page-title{display:flex; align-items:center; gap:10px; margin:0 0 14px; padding:0; border:0; font:bold 8px/1 Arial,sans-serif; letter-spacing:.2em; text-transform:uppercase; color:var(--tx); cursor:move;} body:has(.uc) .jqmWindow h1.page-title::before{content:\"\\2726\"; font-size:11px; color:var(--acc);} body:has(.uc) .jqmWindow h1.page-title::after{content:\"\"; flex:1; height:1px; background:linear-gradient(90deg, var(--borde), transparent);} body:has(.uc) .jqmWindow .inner{display:flex; flex-wrap:wrap; align-items:center; gap:8px;} body:has(.uc) .jqmWindow :is(input[type=text], select){box-sizing:border-box; flex:1; min-width:0; height:36px; margin:0; padding:0 14px; border-radius:11px; border:1px solid var(--borde); background:var(--pes); font:12px Arial,sans-serif; color:var(--tx); outline:0;} body:has(.uc) .jqmWindow :is(input.button1, input.button2, input[type=submit], input[type=button]){box-sizing:border-box; height:36px; margin:0; padding:0 16px; border-radius:11px; border:1px solid var(--borde); background:var(--pes); font:bold 9px/1 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; color:var(--tx); cursor:pointer;} body:has(.uc) .jqmWindow :is(input.button1, input.button2, input[type=submit], input[type=button]):hover{background:#fff;} [data-modo=oscuro] body:has(.uc) .jqmWindow :is(input.button1, input.button2, input[type=submit], input[type=button]):hover{background:rgba(255,255,255,.16);} body:has(.uc) .jqmWindow p{flex-basis:100%; margin:0; font:bold 8px/1.5 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; opacity:.7;} body:has(.uc) .jqmWindow select.ok{display:none;} body:has(.uc) .jqmWindow .cat-bus{flex:1; min-width:0; font:bold 9px/1 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; color:var(--tx);} body:has(.uc) .jqmWindow .cat-bus-bt{background:var(--pes); border-color:var(--borde); color:var(--tx);} body:has(.uc) .jqmWindow .cat-bus-lista{max-height:220px; overflow-y:auto; background:var(--lista); border:1px solid var(--borde);} body:has(.uc) .jqmWindow .cat-bus-lista a{color:var(--tx);} body:has(.uc) .jqmWindow .cat-bus-lista a:is(:hover, .on){background:rgba(255,255,255,.85);} [data-modo=oscuro] body:has(.uc) .jqmWindow .cat-bus-lista a:is(:hover, .on){background:rgba(255,255,255,.08);} body:has(.uc) .jqmWindow .right-box{flex-basis:100%; display:flex; justify-content:flex-end; float:none; margin-top:4px;} body:has(.uc) .jqmWindow a{color:var(--tx);} body:has(.uc) .jqmOverlay{opacity:1 !important; background:rgba(20,16,18,.55) !important; }":"")+(/* editar perfil, pestaña Informaciones (.ep): arriba la cuenta y sus datos, las cápsulas de cada sección y abajo los campos de la sección juntos en un solo panel, ordenados en cuadrícula con líneas finas y motas de colores del modo; la barra de guardar queda fija abajo */".uc .ep{--g1:#C9C2BD; --g2:#897777; --g3:#4A3838; --c4:#6b4a3c; --c6:#B7B4AE; --ca:#FBF8F6; --pt:#3A2C2C; --lb:#897777; --cl:rgba(137,119,119,.24); --in:#F3EEEA; --bt:#4A3838; --btt:#FBF8F6; --gu:#FBF8F6; --gut:#3A2C2C;    --sk:linear-gradient(180deg, var(--g2), color-mix(in srgb, var(--g1) 60%, #fff)); container-type:inline-size; display:flex; flex-direction:column; gap:10px; margin:0 0 14px; font:12px/1.4 Arial,sans-serif; color:var(--pt);} [data-modo=neutro] .uc .ep{--g1:#93A9BE; --g2:#6C7F91; --g3:#334B60; --c4:#5A7F99; --c6:#B7C7D6; --ca:#F8FAFC; --pt:#2B3E50; --lb:#6C7F91; --cl:rgba(108,127,145,.26); --in:#EDF2F6; --bt:#334B60; --btt:#F8FAFC; --gu:#F8FAFC; --gut:#2B3E50;} [data-modo=oscuro] .uc .ep{--g1:#C2C2C2; --g2:#808080; --g3:#4A4A4A; --c4:#585858; --c6:#A9A9A9; --ca:#313131; --pt:#E8E8E8; --lb:#9A9A9A; --cl:rgba(255,255,255,.1); --in:#3A3A3A; --bt:#D6D6D6; --btt:#2E2E2E; --gu:#D6D6D6; --gut:#2E2E2E;} .uc .ep-oc{display:none;} .uc :is(.ep-cab, .ep-sec){box-sizing:border-box; overflow:hidden; border-radius:18px 18px 8px 8px; background:var(--ca); border-bottom:5px solid color-mix(in srgb, var(--g2) 40%, var(--ca)); color:var(--pt);} .uc .ep-cab{display:grid; grid-template-columns:minmax(0, 220px) minmax(0, 1fr);} .uc .ep-yo{position:relative; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; min-width:0; padding:18px 14px 40px; text-align:center;} .uc .ep-av{position:relative; display:grid; place-items:center; flex:none; width:96px; height:96px; border-radius:50%; background:var(--nf) 0 100% / 90px 18px repeat-x, var(--nf2) 30px 100% / 130px 24px repeat-x, var(--es) 0 0 / 90px 40px repeat-x, var(--sk);} .uc .ep-av img{position:relative; z-index:1; display:block; width:72px; height:72px; border-radius:50%; object-fit:cover;} .uc .ep-av i{position:relative; z-index:1; font-size:34px; color:#fff;}")+(UC?" .uc .ep-av:has(img) i{display:none;}":"")+" .uc .ep-yo > b{max-width:100%; font:bold 12px/1.3 Arial,sans-serif; letter-spacing:.08em; text-transform:uppercase; overflow-wrap:anywhere;} .uc .ep-yo > b .adm::before, .uc .ep-yo > b .adm::after{white-space:inherit;} .uc .ep-gr{display:inline-flex; align-items:center; gap:6px; max-width:100%; padding:6px 12px; border-radius:99px; background:var(--in); font:bold 8.5px/1.2 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase;} .uc .ep-gr .gi{flex:none; font-size:14px;} .uc .ep-gr:empty{display:none;} .uc .ep-pa{position:relative; display:flex; flex-direction:column; justify-content:space-between; gap:18px; min-width:0; padding:18px 20px 36px; border-left:1px solid var(--cl);} .uc :is(.ep-pa, .ep-yo)::after{content:\"\"; position:absolute; left:0; right:0; bottom:0; height:40px; pointer-events:none; background:color-mix(in srgb, var(--g2) 24%, var(--ca)); -webkit-mask:var(--nf) 0 100% / 160px 26px repeat-x, var(--es) 0 0 / 120px 30px repeat-x; mask:var(--nf) 0 100% / 160px 26px repeat-x, var(--es) 0 0 / 120px 30px repeat-x;} .uc :is(.ep-pa, .ep-yo) > *{position:relative; z-index:1;} .uc .ep-ver{display:flex; flex-wrap:wrap; justify-content:center; gap:6px;} .uc .ep-ver a, .uc .ep-ver a:hover{display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 13px 0 9px; border-radius:99px; background:var(--bt); font:bold 8.5px/1 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; color:var(--btt);} .uc .ep-ver i{font-size:16px; line-height:1;} .uc .ep-dat{display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px;} .uc .ep-d{--c:var(--g2); position:relative; display:flex; align-items:center; gap:12px; min-width:0; padding:12px 14px; border-radius:14px; background:var(--in); overflow:hidden;} .uc .ep-d:nth-child(3n+2){--c:var(--c4);} .uc .ep-d:nth-child(3n){--c:var(--g3);} .uc .ep-d > i{display:grid; place-items:center; flex:none; width:38px; height:38px; border-radius:50%; background:color-mix(in srgb, var(--c) 22%, var(--ca)); font-size:20px; line-height:1; color:color-mix(in srgb, var(--c) 75%, var(--pt));} .uc .ep-d > span{display:flex; flex-direction:column; gap:6px; min-width:0;} .uc .ep-d small{font:bold 8.5px/1 Arial,sans-serif; letter-spacing:.14em; text-transform:uppercase; color:var(--lb);} .uc .ep-d b{overflow:hidden; font:bold 22px/1.05 Arial,sans-serif; white-space:nowrap; text-overflow:ellipsis;} .uc .ep-d b em{margin-left:3px; font:bold 10px/1 Arial,sans-serif; font-style:normal; color:var(--lb);} .uc .ep-d.ep-tx b{font-size:13px; line-height:23px; letter-spacing:.06em; text-transform:uppercase;} .uc .ep-d::after{content:\"\"; position:absolute; top:8px; right:10px; width:30px; height:22px; pointer-events:none; opacity:.65; background:radial-gradient(circle at 24px 5px, var(--c) 2.5px, transparent 3px), radial-gradient(circle at 11px 13px, var(--g1) 2px, transparent 2.5px), radial-gradient(circle at 25px 18px, var(--c6) 1.5px, transparent 2px);} .uc .ep-nav{display:flex; flex-wrap:wrap; gap:8px;} .uc .ep-nav button{display:inline-flex; align-items:center; gap:7px; height:34px; margin:0; padding:0 15px 0 11px; border-radius:99px; border:1px solid var(--cl); background:var(--in); font:bold 9px/1 Arial,sans-serif; letter-spacing:.12em; text-transform:uppercase; color:var(--pt); cursor:pointer;} .uc .ep-nav button i{font-size:17px; line-height:1;} .uc .ep-nav button.on{border-color:var(--bt); background:var(--bt); color:var(--btt);} .uc .ep-sec{display:none; grid-template-columns:repeat(auto-fill, minmax(250px, 1fr));} .uc .ep-sec.on{display:grid;} .uc .ep-sec[data-s=ima]{grid-template-columns:repeat(2, minmax(0, 1fr));}"+(UC?" .uc .ep-sec:has(.cat-bus.abierto, .sceditor-dropdown, .es-pal:not([hidden])){overflow:visible;} .uc .ep-c:has(.cat-bus.abierto, .sceditor-dropdown, .es-pal:not([hidden])){z-index:5;}":"")+(" .uc .ep-c{--c:var(--g2); --m1:var(--g2); --m2:var(--c4); --m3:var(--g1); --m4:var(--c6); position:relative; display:flex; flex-direction:column; min-width:0; margin:-1px 0 0 -1px; padding:16px 18px 18px; border-top:1px solid var(--cl); border-left:1px solid var(--cl);} .uc .ep-c:nth-child(3n+2){--c:var(--c4); --m1:var(--c4); --m2:var(--g1); --m3:var(--c6); --m4:var(--g2);} .uc .ep-c:nth-child(3n){--c:var(--g3); --m1:var(--c6); --m2:var(--g2); --m3:var(--c4); --m4:var(--g1);} .uc .ep-c.ep-an{grid-column:1 / -1;} .uc .ep-c::before{content:\"\"; position:absolute; top:12px; right:12px; width:56px; height:32px; pointer-events:none; opacity:.7; background:radial-gradient(circle at 48px 7px, var(--m1) 3.5px, transparent 4px), radial-gradient(circle at 34px 19px, var(--m2) 2.5px, transparent 3px), radial-gradient(circle at 51px 26px, var(--m3) 2.5px, transparent 3px), radial-gradient(circle at 22px 6px, var(--m4) 2px, transparent 2.5px), radial-gradient(circle at 14px 24px, var(--m1) 1.5px, transparent 2px), radial-gradient(circle at 38px 30px, var(--m4) 1.2px, transparent 1.7px);} .uc .ep-c:nth-child(2n)::before{transform:scaleX(-1);} .uc .ep-c :is(dl, dt, dd){float:none; width:auto; margin:0; padding:0; border:0;} .uc .ep-c dl{position:relative; display:flex; flex-direction:column; gap:14px; min-width:0;} .uc .ep-c dl::before, .uc .ep-c dl::after{display:none;} .uc .ep-c dt, .uc .ep-c dt label{display:flex; align-items:center; gap:10px; min-height:30px; padding-right:58px; font:bold 10px/1.45 Arial,sans-serif; letter-spacing:.1em; text-transform:uppercase; color:var(--pt); opacity:1;} .uc .ep-c dt i{display:grid; place-items:center; flex:none; width:28px; height:28px; border-radius:50%; background:color-mix(in srgb, var(--c) 20%, var(--ca)); font-size:16px; line-height:1; color:color-mix(in srgb, var(--c) 75%, var(--pt));} .uc .ep-c dd{display:flex; flex-wrap:wrap; align-items:center; gap:8px; min-width:0; font:11px/1.4 Arial,sans-serif;} .uc .ep-c dd br{display:none;} .uc .ep-c dd > strong{font:bold 13px/1.4 Arial,sans-serif;} .uc .ep-c dd .italic{flex-basis:100%; font-size:11px; font-style:normal; color:var(--lb); opacity:1;} .uc .ep-c dd .italic:empty{display:none;} .uc .ep .ep-c dd :is(input.inputbox, input[type=text], input[type=url], input[type=email], textarea){flex:1 1 100%; box-sizing:border-box; width:100% !important; min-width:0; height:38px; margin:0; padding:0 12px; border-radius:10px; border:1px solid var(--cl); background:var(--in); font:12px Arial,sans-serif; color:var(--pt); outline:0;} .uc .ep .ep-c dd :is(textarea, textarea.inputbox){height:auto; min-height:120px; padding:12px 14px; line-height:1.6; resize:vertical;} .uc .ep-c dd > .sceditor-container{flex:1 1 100%; min-width:0;} .uc .ep .ep-c dd :is(input.inputbox, input[type=text], input[type=url], input[type=email], textarea):focus{border-color:color-mix(in srgb, var(--c) 65%, transparent); background:var(--ca);} .uc .ep .ep-c dd ::placeholder{color:var(--lb); opacity:.8;} .uc .ep .ep-c dd.ep-fe{display:grid; grid-template-columns:minmax(0, .8fr) minmax(0, 1.4fr) minmax(0, 1fr); gap:8px; align-items:center;} .uc .ep .ep-fl{display:none;} .uc .ep .ep-fe .cat-bus{width:auto; min-width:0;} .uc .ep .ep-fe .cat-bus-bt{display:flex; align-items:center; gap:6px; width:100%; padding:0 8px 0 12px;} .uc .ep .ep-fe .cat-bus-bt span{flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; text-align:left;} .uc .ep .ep-fe .cat-bus-bt i{flex:none; font-size:18px;} .uc .ep .ep-fe .cat-bus-lista{min-width:150px; max-height:230px;} .uc .ep .ep-c dd.ep-fe input{min-width:0;} .uc .ep .cat-bus-bt{height:38px; border-radius:10px; border-color:var(--cl); background:var(--in); color:var(--pt);} .uc .ep .cat-bus-bt span{color:var(--pt);} .uc .ep .cat-bus-lista{background:var(--ca); border-color:var(--cl);} .uc .ep .cat-bus-lista a{color:var(--pt);} .uc .ep .uc-bt, .uc .ep .uc-bt:hover{height:36px; padding:0 18px; border-radius:99px; border:0; background:var(--bt); color:var(--btt);} .uc .ep .ep-c dd.ep-im{display:grid; grid-template-columns:auto minmax(0, 1fr); grid-auto-rows:min-content; align-content:center; align-items:center; gap:8px 14px;} .uc .ep .ep-c dd.ep-im > .ep-pv{grid-row:1 / span 3;} .uc .ep .ep-c dd.ep-im.ep-ip{grid-template-columns:repeat(2, minmax(0, 1fr));} .uc .ep .ep-c dd.ep-im.ep-ip > .ep-pv{grid-row:auto; grid-column:1 / -1;} .uc .ep .ep-c dd.ep-im.ep-ip > .ep-n{grid-column:1 / -1;} .uc .ep-pv{display:grid; place-items:center; box-sizing:border-box; border-radius:12px; background:var(--in) center / cover no-repeat; color:var(--lb);} .uc .ep-pv i{font-size:24px;} .uc .ep-pv.ep-ve i{display:none;} .uc .ep-pv.ep-ip{width:100%; aspect-ratio:1600 / 240;} .uc .ep-pv.ep-ig{width:100px; height:175px;} .uc .ep-pv.ep-ic{width:84px; height:84px; border-radius:50%;} .uc .ep-n{font:11px/1.4 Arial,sans-serif; color:var(--lb);} .uc .ep-bar{position:sticky; bottom:12px; z-index:6; display:flex; align-items:center; justify-content:space-between; gap:12px; padding:7px 7px 7px 20px; border-radius:99px; background:var(--g3); color:color-mix(in srgb, var(--g1) 30%, #fff);} .uc .ep-est{display:flex; align-items:center; gap:8px; min-width:0; font:bold 9px/1.2 Arial,sans-serif; letter-spacing:.14em; text-transform:uppercase;} .uc .ep-est i{font-size:18px;} .uc .ep-bar .submit-buttons{flex-wrap:nowrap; gap:8px; margin:0;} .uc .ep-bar input[type=reset], .uc .ep-bar input[type=reset]:hover{height:38px; padding:0 18px; border-radius:99px; border:1px solid color-mix(in srgb, currentColor 35%, transparent); background:transparent; font-size:9.5px; color:inherit;} .uc .ep-bar .uc-env{padding:0; border:0; background:none;} .uc .ep-bar .uc-env input.button1, .uc .ep-bar .uc-env input.button1:hover{height:38px; padding:0 24px; border:0; border-radius:99px; background:var(--gu); font-size:10px; letter-spacing:.14em; color:var(--gut);} @container (max-width:640px){ .uc .ep-cab{grid-template-columns:minmax(0, 1fr);} .uc .ep-pa{border-left:0; border-top:1px solid var(--cl);} .uc .ep-yo{flex-direction:row; justify-content:flex-start; text-align:left; flex-wrap:wrap;} .uc .ep-yo > b{flex:1 1 120px;} .uc .ep-dat{grid-template-columns:repeat(2, minmax(0, 1fr));} .uc .ep-d b{font-size:19px;} .uc .ep-sec, .uc .ep-sec[data-s=ima]{grid-template-columns:minmax(0, 1fr);} .uc .ep .ep-c dd.ep-im.ep-ip{grid-template-columns:minmax(0, 1fr);} .uc .ep-bar{padding-left:16px; border-radius:18px;} .uc .ep-est span{display:none;} }" /* pantallas anchas: los datos en dos columnas (las cajas marcadas con uc-col); angostas: una sola columna */ + "@container (min-width:1000px){ .uc fieldset.uc-col{display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); align-items:start; column-gap:36px;} .uc fieldset.uc-col dl:nth-of-type(2){border-top:0; padding-top:0;} } @container (max-width:900px){ .uc #parent_editor_simple{grid-template-columns:minmax(0, 1fr); grid-template-areas:\"pri\" \"lado\";} .uc #smiley-box{padding:16px 0 0; border-left:0; border-top:1px solid var(--lin);} } @container (max-width:700px){ .uc h1.uc-h1{font-size:22px;} .uc #tabs ul{flex-wrap:nowrap; overflow-x:auto;} .uc fieldset dl{grid-template-columns:minmax(0, 1fr); gap:8px;} }");document.head.appendChild(s)})();

/* panel del perfil: arma el diseño en las pestañas que no tienen plantilla propia (amigos, seguidos, notificaciones, supervisados, favoritos, borradores, hashtags, firma) y en todas pone los íconos de las pestañas, el título grande y las listas desplegables propias */
$(function(){
	var tabs = document.getElementById('tabs'), cp = document.getElementById('cp-main'), uc = document.querySelector('div.uc');
	if (!uc && (!tabs || !cp || !tabs.querySelector('a[href*="page_profil="]'))) return;
	/* páginas sin plantilla: se juntan las pestañas y el contenido en una caja .uc */
	if (!uc){
		uc = document.createElement('div');
		uc.className = 'uc';
		uc.innerHTML = '<h1 class="uc-h1"></h1>';
		tabs.parentNode.insertBefore(uc, tabs);
		var antes = [], n = tabs.nextSibling, vieja = cp.closest('.panel');
		while (n && n !== vieja){ antes.push(n); n = n.nextSibling; }
		uc.appendChild(tabs);
		antes.forEach(function(x){ uc.appendChild(x); });
		/* lo que estaba en la caja vieja (el contenido y, en algunas páginas, "Cambiar a") pasa a la caja nueva */
		var inn = cp.parentNode;
		[].slice.call(inn.childNodes).forEach(function(x){
			if (x.nodeType === 1 && /corners-|clear/.test(x.className)) return;
			uc.appendChild(x);
		});
		if (vieja && !vieja.contains(uc)) vieja.remove();
		/* cada título con su caja: si va justo antes de una caja, entra en ella; si no, se arma una caja con lo que sigue hasta la próxima */
		[].forEach.call(cp.querySelectorAll('h1.page-title'), function(t){
			var sub = document.createElement('div'), p = t.nextElementSibling;
			sub.className = 'uc-sub';
			sub.textContent = t.textContent.trim();
			if (p && p.classList.contains('panel')){
				p.insertBefore(sub, p.firstChild);
				t.remove();
				return;
			}
			var caja = document.createElement('div');
			caja.className = 'uc-caja';
			caja.appendChild(sub);
			t.parentNode.insertBefore(caja, t);
			t.remove();
			while (caja.nextElementSibling && !caja.nextElementSibling.matches('h1, .panel') && !caja.nextElementSibling.querySelector('.panel')) caja.appendChild(caja.nextElementSibling);
		});
		[].forEach.call(cp.querySelectorAll('.panel'), function(p){
			if (p.parentElement.closest('.panel')) return;
			var fs = p.querySelectorAll('fieldset');
			p.classList.add(fs.length === 1 && fs[0].classList.contains('submit-buttons') && !p.querySelector('.uc-sub') ? 'uc-pie' : 'uc-caja');
		});
		[].forEach.call(cp.querySelectorAll('.uc-caja > .inner > p:not([class]), .uc-caja > p:not([class])'), function(p){ p.classList.add('uc-nota'); });
		/* firma: la vista previa entra en la caja del editor (así las pestañas siguen pegadas a la caja), los botones van centrados debajo del editor y lo que está activado queda en una lista */
		var pb = cp.querySelector('#postingbox'), mb = cp.querySelector('#message-box'), pv = cp.querySelector('#preview');
		if (pb && pv){
			var st = pb.querySelector('.uc-sub');
			pb.insertBefore(pv, st ? st.nextSibling : pb.firstChild);
		}
		var sbt = cp.querySelector('.uc-pie .submit-buttons');
		if (mb && sbt){
			var pie = sbt.closest('.uc-pie');
			mb.appendChild(sbt);
			if (pie) pie.remove();
		}
		var smb = cp.querySelector('#smiley-box'), smc = smb && smb.querySelector('#smileyContainer');
		if (smb && smc){
			var est = document.createElement('div'), pz = document.createElement('span');
			est.className = 'uc-est';
			[].slice.call(smb.childNodes).forEach(function(x){
				if (x === smc) return;
				if (x.nodeName === 'BR'){ if (pz.textContent.trim()) est.appendChild(pz); pz = document.createElement('span'); x.remove(); return; }
				pz.appendChild(x);
			});
			if (pz.textContent.trim()) est.appendChild(pz);
			if (est.children.length) smb.appendChild(est);
		}
		/* el botón principal (Registrar) como la píldora de enviar */
		[].forEach.call(cp.querySelectorAll('.submit-buttons input.button1[type=submit]'), function(b){
			var env = document.createElement('span');
			env.className = 'uc-env';
			b.parentNode.insertBefore(env, b);
			env.appendChild(b);
		});
	}
	/* tablas vacías (por ejemplo, Hashtags sin ninguno): una fila que lo avisa */
	[].forEach.call(uc.querySelectorAll('table.table1'), function(t){
		var tb = t.tBodies[0], th = t.querySelectorAll('thead th').length;
		if (!tb || tb.rows.length || !th) return;
		var tr = tb.insertRow(), td = tr.insertCell();
		td.colSpan = th;
		td.textContent = 'Aún no hay nada aquí';
	});
	/* título grande: el nombre de la pestaña elegida */
	var act = tabs && tabs.querySelector('.activetab span'), h1 = uc.querySelector('h1.uc-h1');
	if (act && h1) h1.textContent = act.textContent.trim();
	/* nombres de los campos: sin los dos puntos del final (se deja el * de los obligatorios) */
	[].forEach.call(uc.querySelectorAll('fieldset dt'), function(dt){
		var el = dt.querySelector('label') || dt;
		el.textContent = el.textContent.replace(/\s*:\s*(\*?)\s*$/, ' $1').trim();
	});
	/* pestañas: cada una con su ícono */
	var IC = {informations:'badge', preferences:'tune', signature:'draw', avatars:'account_box', friendsfoes:'group', followers:'person_check', notifications:'notifications', watchsearch:'visibility', favouritesearch:'star', draftsearch:'drafts', topicdraftsearch:'description', tags:'tag'};
	var aqui = (location.search.match(/(?:page_profil|search_id)=(\w+)/) || [])[1] || 'informations';
	if (tabs) [].forEach.call(tabs.querySelectorAll('li a'), function(a){
		if (a.querySelector('i')) return;
		var m = (a.getAttribute('href') || '').match(/(?:page_profil|search_id)=(\w+)/), k = m ? m[1] : aqui, i = document.createElement('i');
		i.className = 'material-symbols-outlined';
		i.textContent = IC[k] || 'chevron_right';
		a.insertBefore(i, a.firstChild);
		a.removeAttribute('title');
	});
	/* lista desplegable propia: catBus() del módulo Modos (las del sistema no se pueden pintar) */
	function lista(sel, tipo, doc){ catBus(sel, tipo, doc); }
	[].forEach.call(uc.querySelectorAll('select'), function(s){ lista(s); });
	document.addEventListener('click', function(e){
		if (!e.target.closest('.cat-bus')) [].forEach.call(document.querySelectorAll('.cat-bus.abierto'), function(x){ x.classList.remove('abierto'); });
	});
	/* "Buscar un usuario" (amigos e ignorados): ForoActivo pone los resultados después de buscar, así que se espera a que aparezca su lista */
	var fu = document.getElementById('find_username');
	if (fu) new MutationObserver(function(){
		[].forEach.call(fu.querySelectorAll('select'), function(s){ lista(s, ['fa-solid fa-user', 'Elige un usuario']); });
	}).observe(fu, { childList: true, subtree: true });
	/* firma: la ventanita de emoticonos (emoticonos, del módulo Modos) */
	emoticonos(uc.querySelector('#smileyContainer'), uc);
	/* la paleta de colores de la firma la pone el módulo Estilos (la misma de los temas) */
});

/* editar perfil, pestaña Informaciones: arriba la cuenta con sus datos reales, cápsulas para cambiar de sección y cada campo en su tarjeta. Solo se ve lo que la cuenta puede editar según su grupo; lo demás (campos que llenan los sistemas, campos viejos de ForoActivo y los de otros grupos) queda escondido dentro del formulario, así se sigue guardando igual */
$(function(){
	var f = document.getElementById('ucp'), uc = document.querySelector('div.uc');
	if (!f || !uc || !/mode=editprofile/.test(location.search) || ((location.search.match(/page_profil=(\w+)/) || [])[1] || 'informations') !== 'informations' || !f.querySelector('.uc-caja dl')) return;
	var U = window._userdata || {}, adm = U.user_level == 1, g = window.miGrupo ? miGrupo() : 0, tipo = window.tipoGrupo ? tipoGrupo(g) : '';
	function lim(t){ return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[*:]/g, '').replace(/\s+/g, ' ').trim(); }
	function ico(n){ var i = document.createElement('i'); i.className = 'material-symbols-outlined'; i.textContent = n; return i; }
	/* secciones: [clave, nombre, ícono, campos (nombre → ícono), solo para (e estudiantes, p profesores, c civiles)]; el staff ve todas */
	var SEC = [
		['per', 'Personaje', 'face', {'nombre':'badge', 'faceclaim':'portrait', 'edad':'cake', 'genero':'wc', 'nacionalidad':'public', 'fecha de nacimiento':'event', 'sobre mi':'notes'}],
		['ima', 'Imágenes', 'image', {'portada':'panorama', 'imagen grande':'portrait', 'icon online':'account_circle'}],
		['enl', 'Enlaces', 'link', {'instagram':'photo_camera', 'relaciones y cronologia':'diversity_3', 'ficha':'assignment_ind', 'baul':'inventory_2', 'soritok':'tag', 'kakaotalk':'chat'}],
		['uni', 'Universidad', 'school', {'ano de ingreso':'calendar_month'}, 'e'],
		['doc', 'Docente', 'co_present', {'laboratorio':'science', 'oficina':'meeting_room', 'horario de atencion':'schedule'}, 'p'],
		['hv', 'Hoja de vida', 'work', {'trabajo actual':'work', 'experiencia':'history_edu', 'idiomas':'translate', 'pasatiempos':'interests', 'servicio militar':'military_tech', 'mbti':'psychology', 'tipo de sangre':'bloodtype', 'estado civil':'diversity_1', 'cumpleanos':'cake'}, 'c'],
		['cue', 'Cuenta', 'person', {'nombre de usuario':'person', 'direccion de correo electronico':'mail', 'cambiar tu contrasena':'key', 'descarga la informacion y contenido que has publicado en este foro':'download'}],
		['otr', 'Otros', 'more_horiz', {}],
		['sta', 'Staff', 'shield_person', {}]
	];
	/* campos viejos de ForoActivo que el foro no usa, y los que solo toca el staff o un sistema */
	var VIEJOS = ['localizacion', 'empleo /ocio', 'humor', 'comentarios', 'sitio web', 'facebook', 'x (twitter)', 'pinterest', 'skype'];
	var SISTEMA = ['wones', 'saldo', 'conteo', 'reputacion', 'creditos', 'galeria', 'carrera', 'logros', 'ingreso a la universidad', 'ascensos'];
	var CORTO = {'nombre de usuario':'Usuario', 'direccion de correo electronico':'Correo', 'cambiar tu contrasena':'Contraseña', 'descarga la informacion y contenido que has publicado en este foro':'Tus datos'};
	/* Sobre mí: usa el editor oficial del foro (SCEditor de ForoActivo), el mismo de la pestaña Firma. Esta pestaña no lo trae, así que se cargan sus archivos y se copia la configuración de la página de la firma (idioma, barra, emoticonos). Empieza mostrando el texto con formato (no los [b]); el botón de código cambia a los códigos. La paleta de colores es la misma de la firma (función paleta) */
	var sobre = null;
	function editor(ta){
		if (!ta || !window.jQuery || document.getElementById('text_editor_textarea')) return;
		var B = 'https://illipro.net/rs3/18/frm/SCEditor/src/', uc = ta.closest('.uc'), gf = [], cfg = null;
		/* letras: las del editor de la firma + todas las que el foro carga de Google Fonts (menos las de íconos) */
		var LETRAS = ['Arial', 'Arial Black', 'Comic Sans MS', 'Courier New', 'Georgia', 'Impact', 'Sans-serif', 'Serif', 'Times New Roman', 'Trebuchet MS', 'Verdana'];
		[].forEach.call(document.querySelectorAll('link[href*="fonts.googleapis.com/css"]'), function(l){
			var u = l.getAttribute('href'), r = /family=([^&:]+)/g, m, n;
			if (/icon|symbol/i.test(u)) return;
			gf.push(u);
			while ((m = r.exec(u))){ n = decodeURIComponent(m[1].replace(/\+/g, ' ')); if (LETRAS.indexOf(n) < 0) LETRAS.push(n); }
		});
		LETRAS.sort();
		function js(u){ return new Promise(function(ok, no){ var s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
		function correr(t){ var s = document.createElement('script'); s.textContent = t; document.head.appendChild(s); }
		if (!document.querySelector('link[href*="SCEditor/src/themes/"]')){ var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = B + 'themes/fa.default.min.css'; document.head.appendChild(l); }
		try { cfg = JSON.parse(sessionStorage.getItem('ep-sce') || 'null'); } catch(e){ cfg = null; }
		var pide = cfg ? Promise.resolve(cfg) : fetch('/profile?mode=editprofile&page_profil=signature', { credentials: 'same-origin' }).then(function(r){ return r.text(); }).then(function(h){
			var d = new DOMParser().parseFromString(h, 'text/html');
			var t = [].filter.call(d.scripts, function(x){ return !x.src && /\$\.sceditor\.locale|var toolbar\s*=/.test(x.textContent); }).map(function(x){ return x.textContent; });
			if (t.length < 2) throw new Error('sin configuración del editor');
			try { sessionStorage.setItem('ep-sce', JSON.stringify(t)); } catch(e){ d = null; }
			return t;
		});
		var arch = ['jquery.sceditor.js', 'plugins/bbcode.js', 'sceditor-commands.js', 'sceditor-commands-bbcode.js', 'sceditor-custom-bbcode.js'].reduce(function(p, a){ return p.then(function(){ return js(B + a); }); }, Promise.resolve());
		Promise.all([pide, arch]).then(function(r){
			r[0].forEach(function(t){ correr(t.replace(/var bSourceMode\s*=\s*\w+/, 'var bSourceMode = false')); });
			$.sceditor.defaultOptions.fonts = LETRAS.join(',');
			ta.id = 'text_editor_textarea';
			return js(B + 'instance-sceditor.js');
		}).then(function(){
			var ed = $(ta).sceditor('instance'), ct = ta.parentNode.querySelector('.sceditor-container'), fr = ct && ct.querySelector('iframe');
			if (!ed || !ct) return;
			/* el texto con formato toma la letra y el color del modo, y carga las letras del foro para verlas */
			if (fr){
				fr.setAttribute('allowtransparency', 'true');
				var pintar = function(){
					try {
						var d = fr.contentDocument, st = d && d.getElementById('ep-sce');
						if (!d || !d.head) return;
						if (!st){
							gf.forEach(function(u){ var k = d.createElement('link'); k.rel = 'stylesheet'; k.href = u; d.head.appendChild(k); });
							st = d.createElement('style');
							st.id = 'ep-sce';
							d.head.appendChild(st);
						}
						st.textContent = 'html, body{background:transparent !important;} body{margin:0; padding:16px 18px; font:13px/1.7 Arial,sans-serif; color:' + getComputedStyle(uc || document.body).color + ';} p, div, li, table, td, th{color:inherit; font-family:inherit; font-size:inherit; line-height:inherit;}';
					} catch(e){ fr = null; }
				};
				pintar();
				new MutationObserver(pintar).observe(document.documentElement, { attributes: true, attributeFilter: ['data-modo'] });
			}
			/* lo que se cambia dentro del editor también marca «Cambios sin guardar»; Reiniciar lo devuelve a lo guardado */
			var ini = ed.val(), mirar = function(){ if (ed.val() !== ini) estado(true); };
			ed.bind('keyup blur', mirar);
			ct.addEventListener('click', function(){ setTimeout(mirar, 0); });
			f.addEventListener('reset', function(){ setTimeout(function(){ ed.val(ta.value); ini = ed.val(); estado(false); }, 0); });
		}).catch(function(e){ if (window.console) console.error('Sobre mí: no cargó el editor', e); });
	}
	var MEDIDA = {'portada':['ep-ip', '1600 × 240'], 'imagen grande':['ep-ig', '400 × 700'], 'icon online':['ep-ic', '100 × 100']};
	var oc = document.createElement('div'), lista = {};
	oc.className = 'ep-oc';
	SEC.forEach(function(s){ lista[s[0]] = []; });
	[].forEach.call(f.querySelectorAll('.uc-caja dl'), function(dl){
		var dt = dl.querySelector('dt'), k = lim(dt ? dt.textContent : '');
		if (!k || dl.querySelector('[name="profile_field_16_-7"]') || VIEJOS.indexOf(k) > -1 || (!adm && SISTEMA.indexOf(k) > -1)){ oc.appendChild(dl); return; }
		var s = SEC.filter(function(x){ return k in x[3]; })[0];
		if (s && s[4] && !adm && s[4] !== tipo){ oc.appendChild(dl); return; }
		if (!s) s = SEC[adm ? 8 : 7];
		lista[s[0]].push([dl, k, s[3][k] || 'edit_note']);
	});
	var ep = document.createElement('div');
	ep.className = 'ep';
	ep.innerHTML = '<div class="ep-cab"><div class="ep-yo"><span class="ep-av"><i class="material-symbols-outlined">person</i></span><b></b><span class="ep-gr"></span></div><div class="ep-pa"><div class="ep-dat"></div><div class="ep-nav"></div></div></div><div class="ep-bar"><span class="ep-est"><i class="material-symbols-outlined">check_circle</i><span>Sin cambios</span></span></div>';
	var nav = ep.querySelector('.ep-nav'), bar = ep.querySelector('.ep-bar');
	/* un campo: su nombre con el ícono y el campo; las imágenes llevan su vista previa */
	function tarjeta(it){
		var c = document.createElement('div');
		c.className = 'ep-c';
		var dl = it[0], dt = dl.querySelector('dt'), dd = dl.querySelector('dd');
		if (dt){
			var lb = dt.querySelector('label') || dt;
			lb.textContent = (CORTO[it[1]] || lb.textContent).replace(/\s*\*\s*$/, '');
			dt.insertBefore(ico(it[2]), dt.firstChild);
		}
		if (it[1] === 'sobre mi') sobre = dd && dd.querySelector('textarea');
		if (dl.querySelector('textarea') || it[1] === 'portada') c.classList.add('ep-an');
		if (dd && dd.querySelector('select, .cat-bus')){
			/* fecha: Día, Mes y Año como etiquetas arriba de cada lista */
			dd.classList.add('ep-fe');
			[].slice.call(dd.childNodes).forEach(function(n){
				if (n.nodeType !== 3) return;
				var tx = n.textContent.replace(/\u00a0/g, ' ').trim();
				if (!tx){ n.remove(); return; }
				var s = document.createElement('span');
				s.className = 'ep-fl';
				s.textContent = tx;
				dd.replaceChild(s, n);
			});
			[].forEach.call(dd.querySelectorAll('.cat-bus'), function(cb, i){
				var is = cb.querySelectorAll('.cat-bus-bt > i');
				if (is[0]) is[0].remove();
				if (is[1]) is[1].parentNode.replaceChild(ico('expand_more'), is[1]);
				cb.title = ['Día', 'Mes'][i] || '';
			});
			var an = dd.querySelector('input');
			if (an) an.placeholder = 'Año';
		}
		var im = dd && dd.querySelectorAll('input[name^="profile_field_6_"]');
		if (im && im.length){
			var md = MEDIDA[it[1]] || ['ep-ic', ''], pv = document.createElement('span');
			[].slice.call(dd.childNodes).forEach(function(n){ if (n.nodeType === 3) n.remove(); });
			dd.classList.add('ep-im', md[0]);
			pv.className = 'ep-pv ' + md[0];
			pv.appendChild(ico('image'));
			dd.insertBefore(pv, dd.firstChild);
			im[0].placeholder = 'Link de la imagen';
			if (im[1]) im[1].placeholder = 'Texto alternativo (opcional)';
			if (md[1]){
				var n = document.createElement('span');
				n.className = 'ep-n';
				n.textContent = 'Medida: ' + md[1];
				dd.appendChild(n);
			}
			var ver = function(){
				var u = im[0].value.trim();
				pv.style.backgroundImage = /^https?:\/\//.test(u) ? 'url("' + u.replace(/["\\]/g, '') + '")' : '';
				pv.classList.toggle('ep-ve', !!pv.style.backgroundImage);
			};
			im[0].addEventListener('input', ver);
			f.addEventListener('reset', function(){ setTimeout(ver, 0); });
			ver();
		}
		c.appendChild(dl);
		return c;
	}
	SEC.forEach(function(s){
		var its = lista[s[0]];
		if (!its.length) return;
		var sec = document.createElement('div'), bt = document.createElement('button'), orden = Object.keys(s[3]);
		if (orden.length) its.sort(function(a, b){ return orden.indexOf(a[1]) - orden.indexOf(b[1]); });
		/* los textos largos van al final, así los campos chicos quedan juntos en filas */
		its = its.filter(function(it){ return !it[0].querySelector('textarea'); }).concat(its.filter(function(it){ return it[0].querySelector('textarea'); }));
		sec.className = 'ep-sec';
		sec.setAttribute('data-s', s[0]);
		its.forEach(function(it){ sec.appendChild(tarjeta(it)); });
		bt.type = 'button';
		bt.setAttribute('data-s', s[0]);
		bt.appendChild(ico(s[2]));
		bt.appendChild(document.createTextNode(s[1]));
		nav.appendChild(bt);
		ep.insertBefore(sec, bar);
	});
	/* si la última fila de campos chicos queda incompleta, el último se estira hasta el final de la fila (así no quedan huecos) */
	function llenar(){
		var sec = ep.querySelector('.ep-sec.on');
		if (!sec) return;
		var ch = [].filter.call(sec.children, function(c){ c.style.gridColumn = ''; return !c.classList.contains('ep-an'); }), col = getComputedStyle(sec).gridTemplateColumns.split(' ').length, r = ch.length % col;
		if (r && col > 1) ch[ch.length - 1].style.gridColumn = 'span ' + (col - r + 1);
	}
	function abrir(k){
		[].forEach.call(ep.querySelectorAll('.ep-sec, .ep-nav button'), function(x){ x.classList.toggle('on', x.getAttribute('data-s') === k); });
		llenar();
	}
	addEventListener('resize', llenar);
	nav.addEventListener('click', function(e){
		var b = e.target.closest('button');
		if (b) abrir(b.getAttribute('data-s'));
	});
	var pri = nav.querySelector('button');
	if (pri) abrir(pri.getAttribute('data-s'));
	/* barra de abajo: Reiniciar y Registrar, y si hay cambios sin guardar */
	var sb = f.querySelector('.submit-buttons'), est = bar.querySelector('.ep-est');
	if (sb) bar.appendChild(sb);
	function estado(si){
		est.querySelector('i').textContent = si ? 'edit' : 'check_circle';
		est.querySelector('span').textContent = si ? 'Cambios sin guardar' : 'Sin cambios';
	}
	f.addEventListener('input', function(){ estado(true); });
	f.addEventListener('change', function(){ estado(true); });
	f.addEventListener('reset', function(){ setTimeout(function(){ estado(false); }, 0); });
	[].forEach.call(f.querySelectorAll('.uc-caja'), function(c){ c.remove(); });
	f.insertBefore(ep, f.firstChild);
	f.appendChild(oc);
	llenar();
	editor(sobre);
	/* cabecera: nombre y grupo de la cuenta, y sus números reales (wones disponibles, mensajes, créditos o reputación y rango) */
	var G = (window.GRUPOS || {})[g];
	ep.querySelector('.ep-yo > b').textContent = U.username || '';
	if (G){
		var gr = ep.querySelector('.ep-gr'), gi = document.createElement('i');
		gi.className = 'gi gi-' + G[0];
		gr.appendChild(gi);
		gr.appendChild(document.createTextNode(G[2]));
	}
	/* temas y mensajes de la cuenta (búsqueda del foro) */
	var ver = document.createElement('span'), nm = encodeURIComponent(U.username || '');
	ver.className = 'ep-ver';
	ver.innerHTML = '<a href="/search?search_author=' + nm + '&show_results=topics"><i class="material-symbols-outlined">topic</i>Temas</a><a href="/search?search_author=' + nm + '&show_results=posts"><i class="material-symbols-outlined">chat</i>Mensajes</a>';
	if (nm) ep.querySelector('.ep-yo').appendChild(ver);
	var D = [['w', 'Wones', '₩'], ['m', 'Mensajes']];
	if (tipo === 'e') D.push(['cr', 'Créditos', '/ 130']);
	if (tipo === 'c') D.push(['re', 'Reputación']);
	D.push(['ra', 'Rango']);
	var dat = ep.querySelector('.ep-dat'), DI = {w:'payments', m:'forum', cr:'school', re:'stars', ra:'military_tech'};
	D.forEach(function(d){
		var e = document.createElement('div');
		e.className = 'ep-d' + (d[0] === 'ra' ? ' ep-tx' : '');
		e.setAttribute('data-d', d[0]);
		e.innerHTML = '<i class="material-symbols-outlined"></i><span><small></small><b>—</b></span>';
		e.querySelector('i').textContent = DI[d[0]];
		e.querySelector('small').textContent = d[1];
		dat.appendChild(e);
	});
	function pon(k, v, em){
		var b = dat.querySelector('[data-d="' + k + '"] b');
		if (!b || v === null || v === '') return;
		b.textContent = typeof v === 'number' ? v.toLocaleString('es-CL') : v;
		b.title = b.textContent;
		if (em){ var x = document.createElement('em'); x.textContent = em; b.appendChild(x); }
	}
	pon('m', +U.user_posts || 0);
	if (!U.user_id) return;
	fetch('/u' + U.user_id, { credentials: 'same-origin' }).then(function(r){ return r.text(); }).then(function(h){
		var d = new DOMParser().parseFromString(h, 'text/html'), C = {};
		[].forEach.call(d.querySelectorAll('[id^="field_id"]'), function(e){
			var l = e.querySelector('.label, span:first-child'), k = lim((l ? l.textContent : e.textContent).split(':')[0]), v = e.querySelector('.field_uneditable');
			if (k && !(k in C)) C[k] = v || e;
		});
		function num(k){ var e = C[k]; return e && /\d/.test(e.textContent) ? wnum(e.textContent) : null; }
		var im = C['icon online'] && C['icon online'].querySelector('img');
		if (im && /^https?:/.test(im.getAttribute('src') || '')){
			var a = document.createElement('img');
			a.src = im.getAttribute('src');
			a.alt = '';
			ep.querySelector('.ep-av').appendChild(a);
		}
		var ra = h.match(/Rango\s*:\s*([^<\n]+)</);
		if (tipo === 'e') pon('cr', num('creditos'), window.RANGO && RANGO.info(ra ? ra[1] : '').k === 'der' ? '/ 65' : '/ 130');
		if (tipo === 'c') pon('re', num('reputacion'));
		pon('ra', ra ? ra[1].trim() : null);
		var w = num('wones');
		if (w === null) return;
		if (window.saldoDe) saldoDe(U.username, U.user_id, w).then(function(s){ pon('w', s, '₩'); }, function(){ pon('w', w, '₩'); });
		else pon('w', w, '₩');
	}).catch(function(){});
});
};
