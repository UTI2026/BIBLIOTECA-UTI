/* Biblioteca Digital UTI | Encabezado institucional v6.1
 * Componente completo: navegación por perfil, identidad y sesión.
 * Los permisos efectivos de datos permanecen en Supabase.
 */
(function () {
    'use strict';
    let perfilActual = null;
    let suscripcionAuth = null;
    const ROLES_VALIDOS = ['estudiante','docente','bibliotecario','administrador','superadministrador'];
    const ICONOS = {
        inicio: '<path d="M3 10l9-7 9 7"/><path d="M5 9v12h14V9"/><path d="M9 21v-7h6v7"/>',
        libros: '<path d="M4 3h13a3 3 0 0 1 3 3v15H7a3 3 0 0 1-3-3z"/><path d="M4 17h16M8 7h8"/>',
        articulos: '<path d="M6 3h9l5 5v13H6zM15 3v6h5M9 13h8M9 17h8"/>',
        historial: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        favoritos: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',
        administracion: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M5 19l2-2"/><circle cx="12" cy="12" r="7"/>',
        usuarios: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2M17 3a4 4 0 0 1 0 8M22 21v-2a6 6 0 0 0-4-6"/>',
        padron: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="9" r="2"/><path d="M5 15a3 3 0 0 1 6 0M14 7h4M14 11h4M14 15h4"/>',
        estadisticas: '<path d="M3 3v18h18M7 17v-5M12 17V8M17 17V4"/>',
        auditoria: '<path d="M12 2l9 4v6c0 5-4 8-9 10-5-2-9-5-9-10V6zM8 12l3 3 5-6"/>',
        perfil: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
        salir: '<path d="M10 4H4v16h6M14 8l4 4-4 4M8 12h10"/>',
        campus: '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 10h1M14 10h1M9 14h1M14 14h1M10 21v-4h4"/>',
        seguridad: '<rect x="4" y="10" width="16" height="12" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4M12 15v3"/>',
        buscar: '<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>',
        descarga: '<path d="M12 3v12M7 10l5 5 5-5M4 17v4h16v-4"/>',
        verificar: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
        excel: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16M4 13h16M4 17h16M12 8v13"/>',
        subir: '<path d="M12 16V3M7 8l5-5 5 5M4 17v4h16v-4"/>'
    };
    function icono(nombre) {
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Object.hasOwn(ICONOS,nombre)?ICONOS[nombre]:''}</svg>`;
    }
    function nombreCompleto(perfil) { return String(perfil.nombre_completo || '').trim() || 'USUARIO UTI'; }
    function iniciales(nombre) { return String(nombre || 'Usuario UTI').trim().split(/\s+/).slice(0,2).map(s=>s.charAt(0)).join('').toUpperCase(); }
    function asignarTexto(id,valor) { const el=document.getElementById(id); if(el) el.textContent=valor; }
    function nombreRol(rol) { return ({estudiante:'ESTUDIANTE',docente:'DOCENTE',bibliotecario:'BIBLIOTECARIO',administrador:'ADMINISTRADOR',superadministrador:'SUPERADMINISTRADOR'})[rol] || 'USUARIO'; }
    function paginaActual() { return window.location.pathname.split('/').pop() || 'index.html'; }
    function esAdmin(perfil) { return perfil?.activo===true && ['administrador','superadministrador'].includes(perfil.rol); }
    function esSuperior(perfil) { return perfil?.activo===true && perfil.rol==='superadministrador'; }
    function crearMenu(perfil) {
        const activo=perfil.activo===true, rol=perfil.rol;
        const admin=esAdmin(perfil), superior=esSuperior(perfil), bibliotecario=activo&&rol==='bibliotecario';
        const opciones=[];
        const agregar=(nombre,archivo,icono)=>opciones.push({nombre,archivo,icono});
        agregar('Inicio','index.html','inicio');
        agregar('Libros digitales','libros.html','libros');
        agregar('Trabajos de investigación','articulos.html','articulos');
        if(rol!=='bibliotecario') {
            agregar('Mi historial','historial.html','historial');
            agregar('Mis favoritos','favoritos.html','favoritos');
        }
        if(admin) agregar('Administración','administrador.html','administracion');
        if(admin||bibliotecario) {
            agregar('Usuarios','usuarios.html','usuarios');
            agregar('Padrón institucional','padron.html','padron');
            agregar('Administrar libros','administrar-libros.html','libros');
            agregar('Administrar investigaciones','administrar-investigaciones.html','articulos');
            agregar('Cumplimiento SEP','cumplimiento-cep.html','verificar');
        }
        if(activo&&rol==='docente') {
            agregar('Mis aportaciones','administrar-libros.html','libros');
            agregar('Mis investigaciones','administrar-investigaciones.html','articulos');
        }
        if(admin) agregar('Estadísticas','estadisticas.html','estadisticas');
        // Auditoría: conservar acceso actual hasta actualizar auditoria.html para otros perfiles.
        if(superior) agregar('Auditoría','auditoria.html','auditoria');
        const actual=paginaActual();
        return `<nav class="uti-menu" aria-label="Navegación principal">${opciones.map(o=>`<a href="${o.archivo}" class="${actual===o.archivo?'activo':''}" ${actual===o.archivo?'aria-current="page"':''}>${icono(o.icono)}<span>${o.nombre}</span></a>`).join('')}</nav>`;
    }
    function crearEncabezado(perfil) {
        return `<header class="uti-encabezado">
            <div class="uti-identidad">
                <a href="index.html" class="logo-institucional" aria-label="Inicio Biblioteca Digital UTI"><img src="Imagen2.jpg" alt="Universidad Tecnológica Internacional"></a>
                <div class="uti-identidad-texto">
                    <span class="uti-distintivo">PLATAFORMA ACADÉMICA INSTITUCIONAL</span>
                    <h1 class="uti-titulo">BIBLIOTECA DIGITAL UTI</h1>
                    <div class="uti-universidad">Universidad Tecnológica Internacional</div>
                </div>
            </div>
            <aside class="uti-usuario" aria-label="Información de la cuenta">
                <div class="uti-usuario-superior">
                    <div id="uti-avatar" class="uti-avatar" aria-hidden="true"></div>
                    <div style="min-width:0;flex:1;">
                        <div id="uti-nombre" class="uti-usuario-nombre"></div>
                        <div class="uti-sesion">Sesión activa</div>
                    </div>
                </div>
                <div class="uti-usuario-acciones" style="justify-content:flex-end;">
                    <a href="perfil.html" class="uti-boton uti-boton-secundario uti-boton-pequeno">${icono('perfil')} Mi perfil</a>
                    <button type="button" id="uti-cerrar-sesion" class="uti-boton uti-boton-rojo uti-boton-pequeno">${icono('salir')} Cerrar sesión</button>
                </div>
            </aside>
        </header>${crearMenu(perfil)}`;
    }
    function mostrarPerfil(perfil) {
        const nombre=nombreCompleto(perfil);
        asignarTexto('uti-avatar',iniciales(nombre));
        asignarTexto('uti-nombre',nombre.toUpperCase());
        const campos={'[data-uti-nombre]':nombre,'[data-uti-bienvenida]':'Bienvenido, '+nombre.toUpperCase(),'[data-uti-identificacion]':nombre.toUpperCase(),'[data-uti-rol]':nombreRol(perfil.rol)};
        for(const [selector,valor] of Object.entries(campos)) document.querySelectorAll(selector).forEach(el=>{el.textContent=valor;});
    }

    function iniciarSabia(perfil) {
        if (perfil.activo !== true || document.getElementById('sabia-flotante')) return;
        try {
            if (parent !== window && parent.document.getElementById('sabia-flotante')) return;
        } catch (_) { /* Un módulo de otro origen usa su propio botón. */ }

        const estilo = document.createElement('style');
        estilo.textContent = "#sabia-portada{display:grid;justify-items:center;align-content:center;gap:10px;text-align:center;background:#12365b;color:white;padding:22px;border-left:4px solid #edc774}#sabia-portada p{color:white;margin:0;max-width:46ch}#sabia-portada .sabia-marca{display:grid;justify-items:center;gap:3px;background:none;color:white;font-size:22px}\n.sabia-logo{width:76px;height:76px;display:block;overflow:visible}.sabia-orbita{transform-origin:center;animation:sabia-giro 14s linear infinite}.sabia-ojos{animation:sabia-ojos 6s infinite}.sabia-libro{opacity:0;animation:sabia-libro 6s infinite}@keyframes sabia-giro{to{transform:rotate(360deg)}}@keyframes sabia-ojos{0%,46%,63%,100%{opacity:1}49%,60%{opacity:0}}@keyframes sabia-libro{0%,46%,63%,100%{opacity:0}49%,60%{opacity:1}}\n#sabia-portada button,#sabia-flotante,#sabia-dialogo button{cursor:pointer;border:0;border-radius:9px;padding:9px 13px;background:#edc774;color:#18334e;font:700 14px system-ui}#sabia-flotante{position:fixed;z-index:9999;right:16px;bottom:16px;display:flex;align-items:center;gap:8px;background:#12365b;color:white;box-shadow:0 4px 18px #0b254658}#sabia-flotante svg,#sabia-dialogo header svg{width:40px;height:40px}\n#sabia-dialogo{box-sizing:border-box;width:min(520px,calc(100% - 24px));max-height:calc(100% - 24px);border:1px solid #b3c7d9;border-radius:16px;background:white;color:#12365b;padding:22px;font:15px/1.5 system-ui}#sabia-dialogo::backdrop{background:#081b3599}#sabia-dialogo header{display:flex;align-items:center;gap:10px}#sabia-dialogo header button{margin-left:auto}#sabia-dialogo h2{margin:0}#sabia-dialogo textarea{box-sizing:border-box;width:100%;min-height:86px;border:1px solid #829cb5;border-radius:8px;padding:9px;font:inherit;margin:6px 0}#sabia-dialogo .sabia-ejemplo{display:block;text-align:left;background:#edf3fa;margin:0 0 10px}#sabia-dialogo a{display:inline-block;margin:12px 12px 0 0}#sabia-dialogo a[hidden]{display:none}#sabia-dialogo :focus-visible,#sabia-portada :focus-visible,#sabia-flotante:focus-visible{outline:3px solid #ab771e;outline-offset:3px}@media(max-width:760px){#sabia-portada{border-left:0;border-top:4px solid #edc774}}@media(prefers-reduced-motion:reduce){.sabia-logo *{animation:none!important}}";
        estilo.textContent += '.sabia-subtitulo{display:block;margin-top:3px;font:500 12px/1.3 system-ui,sans-serif;}#sabia-portada .sabia-subtitulo,#sabia-flotante .sabia-subtitulo{color:#f5dfac;}#sabia-dialogo .sabia-subtitulo{color:#466785;}';
        estilo.textContent += '#uti-insp-hero{min-height:0!important;}#uti-insp-hero .uti-insp-hero-body{padding:14px 22px;}#uti-insp-hero .uti-insp-hero-body h2{font-size:clamp(22px,2.4vw,33px);margin:0 0 7px;}#uti-insp-hero .uti-insp-hero-body h2::after{margin-top:8px;}#uti-insp-hero .uti-insp-kicker{margin-bottom:6px;}#uti-insp-hero #sabia-portada{gap:7px;padding:12px 16px;}#uti-insp-hero #sabia-portada .sabia-marca{display:flex;align-items:center;gap:10px;padding:0;font-size:19px;text-align:left;}#uti-insp-hero #sabia-portada .sabia-marca svg{width:44px;height:44px;}#uti-insp-hero #sabia-portada p[data-saludo]{font-size:13px;line-height:1.35;max-width:53ch;}#uti-insp-hero #sabia-portada button:not(.sabia-marca){padding:8px 12px;}@media(max-width:760px){#uti-insp-hero .uti-insp-hero-body{padding:12px 15px;}}';
        estilo.textContent += '#uti-insp-hero .uti-insp-hero-body{text-align:center;}#uti-insp-hero .uti-insp-hero-body h2{margin-inline:auto;}#uti-insp-hero .uti-insp-hero-body h2::after{margin-inline:auto;}#uti-insp-hero .uti-insp-hero-body p{margin-inline:auto;}#sabia-flotante span{text-align:center;}';
        estilo.textContent += "#sabia-flotante{border:2px solid #d6aa50;animation:sabia-destello 5s ease-in-out infinite;white-space:nowrap;}\n#sabia-flotante:focus-visible{outline-offset:5px;}\n.sabia-sitio-encabezado{display:flex;align-items:center;justify-content:center;flex:0 0 auto;margin-inline:12px;min-height:62px;}\n.sabia-sitio-encabezado #sabia-flotante:not(.sabia-en-scroll){position:relative;inset:auto;z-index:auto;}\n@keyframes sabia-destello{0%,100%{box-shadow:0 0 0 1px #d6aa5055,0 3px 9px #0c284438;}50%{box-shadow:0 0 0 2px #eac674a0,0 0 13px #eac674b5,0 3px 9px #0c284438;}}\n@media(max-width:850px){.uti-encabezado:has(>.sabia-sitio-encabezado){flex-wrap:wrap;}.sabia-sitio-encabezado{order:2;min-height:52px;margin-inline:6px;}}\n@media(prefers-reduced-motion:reduce){#sabia-flotante{animation:none;}}";
        estilo.textContent += '#sabia-flotante[hidden],.sabia-sitio-encabezado[hidden]{display:none!important;}#sabia-flotante.sabia-en-scroll{top:12px;bottom:auto;}';
        estilo.textContent += "#sabia-dialogo .sabia-panel-animacion{display:block;width:100%;height:294px;border:0;border-radius:13px;margin:8px 0;background:#0c2139;}#sabia-dialogo .sabia-personaje-mini,#sabia-flotante .sabia-personaje-mini,#sabia-portada .sabia-personaje-mini{position:relative;display:inline-block;flex:none;width:46px;height:46px;vertical-align:middle;} .sabia-personaje-mini img,.sabia-personaje-mini svg{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:contain;}";
        document.head.append(estilo);
        const boton = document.createElement('button');
        boton.id = 'sabia-flotante';
        boton.type = 'button';
        boton.setAttribute('aria-haspopup', 'dialog');
        boton.setAttribute('aria-controls', 'sabia-dialogo');
        boton.innerHTML = "<svg class=\"sabia-logo\" viewBox=\"0 0 80 80\" aria-hidden=\"true\"><circle cx=\"40\" cy=\"40\" r=\"35\" fill=\"#183d62\"/><g class=\"sabia-orbita\" fill=\"none\" stroke=\"#edc774\"><ellipse cx=\"40\" cy=\"40\" rx=\"38\" ry=\"22\" transform=\"rotate(-33 40 40)\"/><ellipse cx=\"40\" cy=\"40\" rx=\"38\" ry=\"22\" transform=\"rotate(33 40 40)\"/><circle cx=\"73\" cy=\"25\" r=\"3\" fill=\"#edc774\"/></g><g class=\"sabia-ojos\" fill=\"white\"><rect x=\"25\" y=\"33\" width=\"10\" height=\"13\" rx=\"5\"/><rect x=\"45\" y=\"33\" width=\"10\" height=\"13\" rx=\"5\"/><path fill=\"#edc774\" d=\"m40 16 2 6 6 2-6 2-2 6-2-6-6-2 6-2z\"/></g><path class=\"sabia-libro\" fill=\"white\" fill-rule=\"evenodd\" d=\"M40 36c-5-5-12-5-19-4v18c7-1 14 0 19 5 5-5 12-6 19-5V32c-7-1-14-1-19 4Zm-1 2h2v13h-2Z\"/></svg>" + '<span>SABIA UTI</span>';
        const dialogo = document.createElement('dialog');
        dialogo.id = 'sabia-dialogo';
        dialogo.setAttribute('aria-labelledby', 'sabia-dialogo-titulo');
        dialogo.innerHTML = "<header><svg class=\"sabia-logo\" viewBox=\"0 0 80 80\" aria-hidden=\"true\"><circle cx=\"40\" cy=\"40\" r=\"35\" fill=\"#183d62\"/><g class=\"sabia-orbita\" fill=\"none\" stroke=\"#edc774\"><ellipse cx=\"40\" cy=\"40\" rx=\"38\" ry=\"22\" transform=\"rotate(-33 40 40)\"/><ellipse cx=\"40\" cy=\"40\" rx=\"38\" ry=\"22\" transform=\"rotate(33 40 40)\"/><circle cx=\"73\" cy=\"25\" r=\"3\" fill=\"#edc774\"/></g><g class=\"sabia-ojos\" fill=\"white\"><rect x=\"25\" y=\"33\" width=\"10\" height=\"13\" rx=\"5\"/><rect x=\"45\" y=\"33\" width=\"10\" height=\"13\" rx=\"5\"/><path fill=\"#edc774\" d=\"m40 16 2 6 6 2-6 2-2 6-2-6-6-2 6-2z\"/></g><path class=\"sabia-libro\" fill=\"white\" fill-rule=\"evenodd\" d=\"M40 36c-5-5-12-5-19-4v18c7-1 14 0 19 5 5-5 12-6 19-5V32c-7-1-14-1-19 4Zm-1 2h2v13h-2Z\"/></svg><h2 id=\"sabia-dialogo-titulo\">SABIA UTI</h2><button type=\"button\" data-cerrar>Cerrar</button></header><p data-saludo></p><form><label for=\"sabia-tema\">¿Qué tema estás investigando?</label><textarea id=\"sabia-tema\" maxlength=\"500\" required></textarea><button type=\"button\" class=\"sabia-ejemplo\">Usar ejemplo: Factores del clima organizacional que influyen en la rotación de personal en pequeñas empresas de Hidalgo</button><button type=\"submit\">Buscar libros</button></form><a href=\"cumplimiento-cep.html\" data-reporte>Consultar cobertura</a>";
        document.body.append(boton, dialogo);
        const portada = document.getElementById('sabia-portada');
        const usuario = document.querySelector('#uti-encabezado .uti-encabezado > .uti-usuario');
        let sitio = null;
        if (usuario) {
            sitio = document.createElement('div');
            sitio.className = 'sabia-sitio-encabezado';
            usuario.before(sitio);
            sitio.append(boton);
        }

        const ocultarAcceso = ocultar => {
            boton.hidden = ocultar;
            if (sitio) sitio.hidden = ocultar;
        };

        if (portada) {
            ocultarAcceso(true);
            const actualizarAcceso = () => {
                const panelVisible = portada.getClientRects().length > 0;
                const panelQuedoArriba = panelVisible && portada.getBoundingClientRect().bottom <= 0;
                ocultarAcceso(panelVisible && !panelQuedoArriba);
                if (!sitio) boton.classList.add('sabia-en-scroll');
            };
            window.addEventListener('scroll', actualizarAcceso, { passive: true });
            window.addEventListener('resize', actualizarAcceso);
            const inicio = document.getElementById('uti-inicio-central');
            if (inicio) {
                new MutationObserver(actualizarAcceso).observe(inicio, {
                    attributes: true, attributeFilter: ['hidden', 'class', 'style']
                });
            }
            const aplicacion = document.getElementById('aplicacion');
            if (aplicacion) {
                new MutationObserver(actualizarAcceso).observe(aplicacion, {
                    attributes: true, attributeFilter: ['hidden']
                });
            }
        }

        const encabezado = usuario?.parentElement;
        if (encabezado && 'IntersectionObserver' in window) {
            const observador = new IntersectionObserver(([entrada]) => {
                boton.classList.toggle('sabia-en-scroll', !entrada.isIntersecting);
            });
            observador.observe(encabezado);
        }

        const nombreVisible = String(perfil.nombre_completo || '')
            .trim()
            .replace(/^(?:(?:licenciada|licenciado|licda|licdo|lic|mtra|mtro|maestra|maestro|dra|dr|doctora|doctor|ing|ingeniera|ingeniero|profra|profr|profa|prof|srta|sra|sr)\.?(?:\s+|$))+/iu, '')
            .split(/\s+/, 2)
            .map(palabra => palabra.charAt(0).toLocaleUpperCase('es-MX') + palabra.slice(1).toLocaleLowerCase('es-MX'))
            .join(' ');
        const saludo = (nombreVisible ? '¡Hola, ' + nombreVisible + '! ' : '') +
            'Te doy la bienvenida a un mundo de saber sin fronteras. ¿En qué puedo ayudarte hoy?';
        dialogo.querySelector('[data-saludo]').textContent = saludo;
        dialogo.querySelector('[data-reporte]').hidden = !['bibliotecario','administrador','superadministrador'].includes(perfil.rol);
        const titulosSabia = [
            document.getElementById('sabia-titulo'),
            dialogo.querySelector('#sabia-dialogo-titulo'),
            boton.querySelector('span')
        ];
        for (const titulo of titulosSabia) {
            if (!titulo) continue;
            const subtitulo = document.createElement('small');
            subtitulo.className = 'sabia-subtitulo';
            subtitulo.textContent = 'Asistente bibliotecario';
            titulo.append(subtitulo);
        }
        const tema = dialogo.querySelector('textarea');
        let animacion = null;
        const rutaAnimacion = new URL('sabia-animacion.html?modo=portal&v=aguila-transparente-1', location.href);

        async function actualizarRetratos() {
            try {
                const respuesta = await fetch(rutaAnimacion, { cache: 'no-cache' });
                if (!respuesta.ok) return;
                const contenido = new DOMParser().parseFromString(await respuesta.text(), 'text/html');
                const imagen = contenido.querySelector('.cara img');
                const origen = imagen?.getAttribute('src');
                if (!origen?.startsWith('data:image/png;base64,')) return;
                const cara = contenido.querySelector('.cara svg.gestos');
                const destinos = [boton, dialogo.querySelector('header'), portada?.querySelector('.sabia-marca')];
                for (const destino of destinos) {
                    const logo = destino?.querySelector('svg.sabia-logo');
                    if (!logo) continue;
                    const retrato = document.createElement('span');
                    retrato.className = 'sabia-personaje-mini';
                    retrato.setAttribute('aria-hidden', 'true');
                    const foto = document.createElement('img');
                    foto.alt = '';
                    foto.src = origen;
                    retrato.append(foto);
                    if (cara) {
                        const gestos = cara.cloneNode(true);
                        gestos.querySelectorAll('[id]').forEach(nodo => nodo.removeAttribute('id'));
                        const cerrados = gestos.querySelector('.ojo-cerrado');
                        if (cerrados) cerrados.remove();
                        retrato.append(gestos);
                    }
                    logo.replaceWith(retrato);
                }
            } catch (_) { /* Conserva el icono anterior si no carga el retrato. */ }
        }
        void actualizarRetratos();

        function enviarAAnimacion(tipo, datos = {}) {
            animacion?.contentWindow?.postMessage({ tipo, ...datos }, location.origin);
        }

        function iniciarAnimacion() {
            if (animacion) return;
            animacion = document.createElement('iframe');
            animacion.className = 'sabia-panel-animacion';
            animacion.title = 'SABIA UTI animada e interactiva';
            animacion.src = rutaAnimacion.href;
            dialogo.querySelector('header').after(animacion);
        }

        window.addEventListener('message', evento => {
            if (evento.origin !== location.origin || evento.source !== animacion?.contentWindow) return;
            if (evento.data?.tipo === 'sabia-lista') enviarAAnimacion('sabia-perfil', { nombre: nombreVisible });
            if (evento.data?.tipo === 'sabia-altura' && Number.isFinite(evento.data.altura)) {
                animacion.style.height = Math.min(650, Math.max(120, Math.ceil(evento.data.altura))) + 'px';
            }
        });
        dialogo.addEventListener('close', () => enviarAAnimacion('sabia-detener-voz'));

        const abrir = () => {
            if (!dialogo.open) {
                dialogo.showModal();
                iniciarAnimacion();
                tema.focus({ preventScroll: true });
            }
        };
        if (portada) {
            const tituloAcervo = document.getElementById('uti-insp-titulo');
            if (tituloAcervo) {
                tituloAcervo.textContent = 'Explora el acervo digital';
                const descripcionAcervo = tituloAcervo.nextElementSibling;
                if (descripcionAcervo?.tagName === 'P') {
                    descripcionAcervo.textContent = 'Encuentra libros y trabajos de investigación para tus clases, proyectos y consultas.';
                }
            }

            portada.querySelector('[data-saludo]').textContent = saludo;
            const ejemploPortada = portada.querySelector('p:has(> small)');
            if (ejemploPortada) ejemploPortada.hidden = true;
            portada.querySelectorAll('button').forEach(control => control.addEventListener('click', abrir));
        }
        boton.addEventListener('click', abrir);
        dialogo.querySelector('[data-cerrar]').addEventListener('click', () => dialogo.close());
        dialogo.querySelector('.sabia-ejemplo').addEventListener('click', () => {
            tema.value = "Factores del clima organizacional que influyen en la rotación de personal en pequeñas empresas de Hidalgo";
            tema.focus();
        });
        const formulario = dialogo.querySelector('form');
        const buscar = formulario.querySelector('[type="submit"]');
        const estado = document.createElement('p');
        estado.setAttribute('role', 'status');
        const resultados = document.createElement('ol');
        formulario.after(estado, resultados);
        buscar.textContent = 'Consultar catálogo';

        const normalizar = valor => String(valor || '').normalize('NFD')
            .replace(/\p{M}/gu, '').toLocaleLowerCase('es-MX');
        const comunes = new Set('a al con como cuando cual de del el en entre es la las lo los me mi o para por que se sobre su un una y tema libro libros busca buscar recomiendame quiero acerca factores influyen influencia tenemos tienen hay acerca investigacion'.split(' '));
        const campos = ['titulo', 'autor', 'tema', 'descripcion', 'palabrasClave', 'codigo_institucional'];

        function enlaceLectura(fila) {
            if (!fila.urlLectura) return null;
            try {
                const url = new URL(fila.urlLectura, location.href);
                return url.protocol === 'https:' || (url.protocol === 'http:' && url.origin === location.origin) ? url.href : null;
            } catch (_) {
                return null;
            }
        }

        function mostrarMaterial(fila) {
            const elemento = document.createElement('li');
            const titulo = document.createElement('strong');
            titulo.textContent = fila.titulo || 'Sin título registrado';
            const ficha = document.createElement('div');
            ficha.textContent = [
                fila.tipo === 'libro' ? 'Libro' : 'Trabajo de investigación',
                'Folio: ' + (fila.codigo_institucional?.trim() || 'sin folio registrado'),
                fila.autor
            ].filter(Boolean).join(' · ');
            elemento.append(titulo, ficha);
            const url = enlaceLectura(fila);
            if (url) {
                const enlace = document.createElement('a');
                enlace.href = url;
                enlace.target = '_blank';
                enlace.rel = 'noopener noreferrer';
                enlace.textContent = 'Abrir material';
                elemento.append(enlace);
            } else {
                const aviso = document.createElement('span');
                aviso.textContent = 'Sin enlace de lectura disponible.';
                elemento.append(aviso);
            }
            resultados.append(elemento);
        }

        formulario.addEventListener('submit', async evento => {
            evento.preventDefault();
            if (buscar.disabled) return;
            resultados.replaceChildren();
            const palabras = tema.value.match(/[\p{L}\p{N}]+/gu) || [];
            const claves = [...new Set(palabras.map(normalizar).filter(p => p.length >= 2 && !comunes.has(p)))].slice(0, 10);
            if (!claves.length) {
                estado.textContent = 'Escribe el tema, el título o el folio del material.';
                tema.focus();
                return;
            }
            buscar.disabled = true;
            estado.textContent = 'Buscando en la Biblioteca Digital UTI…';
            try {
                const folio = tema.value.match(/\bUTI-(?:LIB|INV)-[\p{L}\p{N}-]+\b/iu)?.[0];
                const terminos = [...new Set(palabras.flatMap(p => {
                    const normal = normalizar(p);
                    if (!claves.includes(normal)) return [];
                    // Los prefijos permiten coincidencias de singular, plural y variaciones ortográficas.
                    return [p, normal, normal.slice(0, 4)];
                }))];
                const base = window.UTI_DB.from('recursos_bibliograficos_uti')
                    .select('id,tipo,titulo,autor,tema,descripcion,palabrasClave,codigo_institucional,urlLectura')
                    .eq('estatus', 'publicado').in('tipo', ['libro', 'articulo']);
                const filtro = folio ? base.ilike('codigo_institucional', folio)
                    : base.or(terminos.flatMap(p => campos.map(c => c + '.ilike.%' + p + '%')).join(','));
                const { data, error } = await filtro.order('id').limit(100);
                if (error) throw error;
                const puntuacion = fila => {
                    const titulo = normalizar(fila.titulo);
                    const texto = normalizar(campos.map(c => fila[c]).join(' '));
                    return claves.reduce((suma, clave) => suma + (
                        titulo.includes(clave) ? 8 : texto.includes(clave) ? 4 :
                        clave.length >= 4 && titulo.includes(clave.slice(0, 4)) ? 2 : 0
                    ), 0);
                };
                const lista = (data || []).map(fila => ({ fila, puntos: puntuacion(fila) }))
                    .filter(item => folio || item.puntos > 0)
                    .sort((a, b) => b.puntos - a.puntos || String(a.fila.titulo).localeCompare(String(b.fila.titulo), 'es'))
                    .slice(0, 8);
                estado.textContent = lista.length
                    ? (nombreVisible ? nombreVisible + ', encontré' : 'Encontré') + ' ' + lista.length +
                        (lista.length === 1 ? ' material relacionado:' : ' materiales relacionados:')
                    : 'No encontré materiales para esa consulta. Prueba con el título, el folio o un tema relacionado.';
                lista.forEach(({ fila }) => mostrarMaterial(fila));
            } catch (error) {
                console.error('SABIA UTI: error de catálogo', error);
                estado.textContent = 'No pude consultar el catálogo. Inténtalo nuevamente.';
            } finally {
                buscar.disabled = false;
            }
        });

    }
    function controlarPermisos(perfil) {
        iniciarSabia(perfil);
        const activo=perfil.activo===true;
        const reglas={'[data-admin]':esAdmin(perfil),'[data-superadmin]':esSuperior(perfil),'[data-estudiante]':activo&&perfil.rol==='estudiante','[data-docente]':activo&&perfil.rol==='docente','[data-bibliotecario]':activo&&perfil.rol==='bibliotecario'};
        for(const [selector,visible] of Object.entries(reglas)) document.querySelectorAll(selector).forEach(el=>{el.hidden=!visible;});
    }
    async function cerrarSesion() {
        if(!confirm('¿Deseas cerrar tu sesión en la Biblioteca Digital UTI?')) return;
        const boton=document.getElementById('uti-cerrar-sesion');
        if(boton){boton.disabled=true;boton.textContent='Cerrando sesión...';}
        try{
            await window.UTI_SESION.cerrarSesion();
            perfilActual=null;
            window.location.replace('acceso.html');
        }catch(error){
            console.error(error);
            alert('No fue posible cerrar la sesión. Inténtalo nuevamente.');
            if(boton){boton.disabled=false;boton.innerHTML=icono('salir')+' Cerrar sesión';}
        }
    }
    function observarSesion() {
        if(!window.UTI_DB) return;
        if(suscripcionAuth) suscripcionAuth.unsubscribe();
        const resultado=window.UTI_DB.auth.onAuthStateChange(evento=>{
            if(evento==='SIGNED_OUT'){perfilActual=null;window.location.replace('acceso.html');}
        });
        suscripcionAuth=resultado.data.subscription;
    }
    async function validarAcceso(rolesPermitidos) {
        if(!window.UTI_DB||!window.UTI_SESION) throw new Error('No se cargaron los componentes de autenticación.');
        const {data,error}=await window.UTI_DB.auth.getUser();
        if(error||!data?.user){window.location.replace('acceso.html');return null;}
        // Una sola recuperación de identidad; se conserva la consulta del perfil optimizada.
        const consulta=await window.UTI_DB.from('usuarios').select('*').eq('id',data.user.id).single();
        if(consulta.error||!consulta.data) throw new Error('No se pudo recuperar el perfil del usuario.');
        const perfil=consulta.data;
        if(perfil.activo!==true){await window.UTI_DB.auth.signOut({scope:'local'});window.location.replace('acceso.html');return null;}
        if(!ROLES_VALIDOS.includes(perfil.rol)) throw new Error('El usuario no tiene un perfil válido.');
        if(!rolesPermitidos.includes(perfil.rol)){window.location.replace('index.html');return null;}
        return perfil;
    }
    async function iniciar(opciones={}) {
        if(Array.isArray(opciones)) opciones={roles:opciones};
        const destino=document.getElementById(opciones.contenedor||'uti-encabezado');
        if(!destino) throw new Error('No se encontró el contenedor del encabezado.');
        const perfil=await validarAcceso(opciones.roles||ROLES_VALIDOS);
        if(!perfil) return null;
        perfilActual=perfil;
        destino.innerHTML=crearEncabezado(perfil);
        mostrarPerfil(perfil);
        controlarPermisos(perfil);
        const boton=document.getElementById('uti-cerrar-sesion');
        if(boton) boton.addEventListener('click',cerrarSesion);
        observarSesion();
        return perfil;
    }
    window.UTI_ENCABEZADO={iniciar,obtenerPerfilActual:()=>perfilActual,esAdministrador:()=>esAdmin(perfilActual),esSuperadministrador:()=>esSuperior(perfilActual),controlarPermisos,cerrarSesion,icono};
    console.info('Biblioteca Digital UTI | Encabezado 6.1 · SABIA UTI v3');
})();

