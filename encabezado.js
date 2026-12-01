/* ======================================================
   BIBLIOTECA DIGITAL UTI
   ENCABEZADO INSTITUCIONAL COMPARTIDO
   VERSION 5.1 - IDENTIFICACION PERSONALIZADA
   UNIVERSIDAD TECNOLOGICA INTERNACIONAL
   ====================================================== */

(function () {

    "use strict";

    let perfilActual = null;
    let suscripcionAuth = null;

    const ROLES_VALIDOS = [
        "estudiante",
        "docente",
        "administrador",
        "superadministrador"
    ];

    /* ==================================================
       01. ICONOS VECTORIALES
       ================================================== */

    const ICONOS = {

        inicio: `
            <path d="M3 10l9-7 9 7"/>
            <path d="M5 9v12h14V9"/>
            <path d="M9 21v-7h6v7"/>
        `,

        libros: `
            <path d="M4 3h13a3 3 0 0 1 3 3v15H7a3 3 0 0 1-3-3z"/>
            <path d="M4 17h16"/>
            <path d="M8 7h8"/>
        `,

        articulos: `
            <path d="M6 3h9l5 5v13H6z"/>
            <path d="M15 3v6h5"/>
            <path d="M9 13h8M9 17h8"/>
        `,

        historial: `
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 7v5l3 2"/>
        `,

        favoritos: `
            <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>
        `,

        administracion: `
            <circle cx="12" cy="12" r="3"/>
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>
            <path d="M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>
            <circle cx="12" cy="12" r="7"/>
        `,

        usuarios: `
            <circle cx="9" cy="7" r="4"/>
            <path d="M2 21v-2a7 7 0 0 1 14 0v2"/>
            <path d="M17 3a4 4 0 0 1 0 8"/>
            <path d="M22 21v-2a6 6 0 0 0-4-6"/>
        `,

        padron: `
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <circle cx="8" cy="9" r="2"/>
            <path d="M5 15a3 3 0 0 1 6 0"/>
            <path d="M14 7h4M14 11h4M14 15h4"/>
        `,

        estadisticas: `
            <path d="M3 3v18h18"/>
            <path d="M7 17v-5M12 17V8M17 17V4"/>
        `,

        auditoria: `
            <path d="M12 2l9 4v6c0 5-4 8-9 10-5-2-9-5-9-10V6z"/>
            <path d="M8 12l3 3 5-6"/>
        `,

        perfil: `
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 21v-2a8 8 0 0 1 16 0v2"/>
        `,

        salir: `
            <path d="M10 4H4v16h6"/>
            <path d="M14 8l4 4-4 4"/>
            <path d="M8 12h10"/>
        `,

        campus: `
            <path d="M3 21h18M5 21V7l7-4 7 4v14"/>
            <path d="M9 10h1M14 10h1M9 14h1M14 14h1"/>
            <path d="M10 21v-4h4"/>
        `,

        seguridad: `
            <rect x="4" y="10" width="16" height="12" rx="2"/>
            <path d="M8 10V6a4 4 0 0 1 8 0v4"/>
            <path d="M12 15v3"/>
        `,

        buscar: `
            <circle cx="10" cy="10" r="6"/>
            <path d="M15 15l6 6"/>
        `,

        descarga: `
            <path d="M12 3v12M7 10l5 5 5-5"/>
            <path d="M4 17v4h16v-4"/>
        `,

        verificar: `
            <circle cx="12" cy="12" r="9"/>
            <path d="M8 12l3 3 5-6"/>
        `,

        excel: `
            <rect x="4" y="3" width="16" height="18" rx="2"/>
            <path d="M4 8h16M4 13h16M4 17h16M12 8v13"/>
        `,

        subir: `
            <path d="M12 16V3M7 8l5-5 5 5"/>
            <path d="M4 17v4h16v-4"/>
        `

    };


    function icono(nombre) {

        return `
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true">

                ${ICONOS[nombre] || ""}

            </svg>
        `;

    }


    /* ==================================================
       02. FUNCIONES AUXILIARES
       ================================================== */

    function iniciales(nombre) {

        return String(nombre || "Usuario UTI")
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(palabra => palabra.charAt(0))
            .join("")
            .toUpperCase();

    }


    function asignarTexto(id, valor) {

        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.textContent = valor;
        }

    }


    function asignarDato(id, etiqueta, valor) {

        const elemento = document.getElementById(id);

        if (!elemento) return;

        if (
            valor === null ||
            valor === undefined ||
            String(valor).trim() === ""
        ) {

            elemento.hidden = true;
            return;

        }

        elemento.textContent = etiqueta + ": " + valor;
        elemento.hidden = false;

    }


    function nombreRol(rol) {

        const nombres = {

            estudiante: "ESTUDIANTE",
            docente: "DOCENTE",
            administrador: "ADMINISTRADOR",
            superadministrador: "SUPERADMINISTRADOR"

        };

        return nombres[rol] || "USUARIO";

    }


    /* ==================================================
       03. IDENTIFICACION PERSONALIZADA
       ================================================== */

    function obtenerNombreCompleto(perfil) {

        const nombre = String(
            perfil.nombre_completo || ""
        ).trim();

        return nombre || "USUARIO UTI";

    }


    function obtenerNombreInstitucional(perfil) {

        const nombre = obtenerNombreCompleto(perfil);

        if (perfil.rol === "estudiante") {

            return "ESTUDIANTE: " + nombre.toUpperCase();

        }

        return nombre.toUpperCase();

    }


    /* ==================================================
       04. IDENTIFICAR PAGINA ACTUAL
       ================================================== */

    function paginaActual() {

        return window.location.pathname
            .split("/")
            .pop() || "index.html";

    }


    /* ==================================================
       05. MENU INSTITUCIONAL
       ================================================== */

    function crearMenu(perfil) {

        const activo = perfil.activo === true;

        const administrador = activo && (

            perfil.rol === "administrador" ||
            perfil.rol === "superadministrador"

        );

        const superior = activo &&

            perfil.rol === "superadministrador";


        const opciones = [

            {
                nombre: "Inicio",
                archivo: "index.html",
                icono: "inicio"
            },

            {
                nombre: "Libros digitales",
                archivo: "libros.html",
                icono: "libros"
            },

            {
                nombre: "Artículos",
                archivo: "articulos.html",
                icono: "articulos"
            },

            {
                nombre: "Mi historial",
                archivo: "historial.html",
                icono: "historial"
            },

            {
                nombre: "Mis favoritos",
                archivo: "favoritos.html",
                icono: "favoritos"
            }

        ];


        /* MENU ADMINISTRATIVO */

        if (administrador) {

            opciones.push(

                {
                    nombre: "Administración",
                    archivo: "administrador.html",
                    icono: "administracion"
                },

                {
                    nombre: "Usuarios",
                    archivo: "usuarios.html",
                    icono: "usuarios"
                },

                {
                    nombre: "Estadísticas",
                    archivo: "estadisticas.html",
                    icono: "estadisticas"
                }

            );

        }


        /* MENU EXCLUSIVO SUPERADMINISTRADOR */

        if (superior) {

            opciones.push(

                {
                    nombre: "Padrón institucional",
                    archivo: "padron.html",
                    icono: "padron"
                },

                {
                    nombre: "Auditoría",
                    archivo: "auditoria.html",
                    icono: "auditoria"
                }

            );

        }


        const actual = paginaActual();

        return `

            <nav
                class="uti-menu"
                aria-label="Navegación principal">

                ${opciones.map(opcion => `

                    <a
                        href="${opcion.archivo}"
                        class="${actual === opcion.archivo ? "activo" : ""}"
                        ${actual === opcion.archivo ? 'aria-current="page"' : ''}>

                        ${icono(opcion.icono)}

                        <span>
                            ${opcion.nombre}
                        </span>

                    </a>

                `).join("")}

            </nav>

        `;

    }


    /* ==================================================
       06. GENERAR ENCABEZADO INSTITUCIONAL
       ================================================== */

    function crearEncabezado(perfil) {

        return `

            <header class="uti-encabezado">

                <div class="uti-identidad">

                    <a
                        href="index.html"
                        class="logo-institucional"
                        aria-label="Inicio Biblioteca Digital UTI">

                        <img
                            src="Imagen2.jpg"
                            alt="Universidad Tecnológica Internacional">

                    </a>

                    <div class="uti-identidad-texto">

                        <span class="uti-distintivo">

                            PLATAFORMA ACADÉMICA INSTITUCIONAL

                        </span>

                        <h1 class="uti-titulo">

                            BIBLIOTECA DIGITAL UTI

                        </h1>

                        <div class="uti-universidad">

                            Universidad Tecnológica Internacional

                        </div>

                        <div class="uti-descripcion">

                            Recursos académicos, investigación y conocimiento.

                        </div>

                    </div>

                </div>


                <aside
                    class="uti-usuario"
                    aria-label="Información de la cuenta">

                    <div class="uti-usuario-superior">

                        <div
                            id="uti-avatar"
                            class="uti-avatar">
                        </div>

                        <div style="min-width:0;">

                            <div
                                id="uti-nombre"
                                class="uti-usuario-nombre"
                                style="overflow-wrap:anywhere;line-height:1.4;">
                            </div>

                            <div
                                id="uti-correo"
                                class="uti-usuario-correo">
                            </div>

                        </div>

                    </div>


                    <div
                        id="uti-matricula"
                        class="uti-usuario-dato"
                        hidden>
                    </div>

                    <div
                        id="uti-carrera"
                        class="uti-usuario-dato"
                        hidden>
                    </div>

                    <div
                        id="uti-cuatrimestre"
                        class="uti-usuario-dato"
                        hidden>
                    </div>

                    <div
                        id="uti-modalidad"
                        class="uti-usuario-dato"
                        hidden>
                    </div>

                    <div
                        id="uti-campus"
                        class="uti-usuario-dato"
                        hidden>
                    </div>

                    <div
                        id="uti-empleado"
                        class="uti-usuario-dato"
                        hidden>
                    </div>

                    <div
                        id="uti-area"
                        class="uti-usuario-dato"
                        hidden>
                    </div>


                    <span
                        id="uti-rol"
                        class="uti-rol">
                    </span>


                    <div class="uti-sesion">

                        Sesión activa

                    </div>


                    <div class="uti-usuario-acciones">

                        <a
                            href="perfil.html"
                            class="uti-boton uti-boton-secundario uti-boton-pequeno">

                            ${icono("perfil")}

                            Mi perfil

                        </a>


                        <button
                            type="button"
                            id="uti-cerrar-sesion"
                            class="uti-boton uti-boton-rojo uti-boton-pequeno">

                            ${icono("salir")}

                            Cerrar sesión

                        </button>

                    </div>

                </aside>

            </header>

            ${crearMenu(perfil)}

        `;

    }


    /* ==================================================
       07. MOSTRAR INFORMACION PERSONALIZADA
       ================================================== */

    function mostrarPerfil(perfil) {

        const nombre = obtenerNombreCompleto(perfil);


        asignarTexto(
            "uti-avatar",
            iniciales(nombre)
        );


        asignarTexto(
            "uti-nombre",
            obtenerNombreInstitucional(perfil)
        );


        asignarTexto(
            "uti-correo",
            perfil.correo || ""
        );


        asignarTexto(
            "uti-rol",
            nombreRol(perfil.rol)
        );


        asignarDato(
            "uti-campus",
            "Campus",
            perfil.campus
        );


        asignarDato(
            "uti-modalidad",
            "Modalidad",
            perfil.modalidad
        );


        /* INFORMACION DEL ESTUDIANTE */

        if (perfil.rol === "estudiante") {

            asignarDato(
                "uti-matricula",
                "Matrícula",
                perfil.matricula
            );


            asignarDato(
                "uti-carrera",
                "Carrera",
                perfil.carrera
            );


            asignarDato(
                "uti-cuatrimestre",
                "Cuatrimestre",
                perfil.cuatrimestre
            );

        }


        /* INFORMACION DEL DOCENTE */

        if (perfil.rol === "docente") {

            asignarDato(
                "uti-empleado",
                "Número de empleado",
                perfil.numero_empleado
            );


            asignarDato(
                "uti-area",
                "Área académica",
                perfil.area_academica
            );

        }


        /* INFORMACION DEL SUPERADMINISTRADOR */

        if (perfil.rol === "superadministrador") {

            document.getElementById(
                "uti-rol"
            )?.classList.add(
                "uti-rol-superior"
            );


            if (!perfil.campus) {

                asignarDato(
                    "uti-campus",
                    "Ámbito",
                    "Administración general"
                );

            }

        }


        /* ELEMENTOS PERSONALIZADOS OPCIONALES
           PARA LAS PAGINAS DE LA BIBLIOTECA */

        document.querySelectorAll(
            "[data-uti-nombre]"
        ).forEach(elemento => {

            elemento.textContent = nombre;

        });


        document.querySelectorAll(
            "[data-uti-bienvenida]"
        ).forEach(elemento => {

            elemento.textContent =

                "Bienvenido, " + nombre.toUpperCase();

        });


        document.querySelectorAll(
            "[data-uti-identificacion]"
        ).forEach(elemento => {

            elemento.textContent =

                obtenerNombreInstitucional(perfil);

        });

    }


    /* ==================================================
       08. CONTROL DE PERMISOS VISUALES
       ================================================== */

    function controlarPermisos(perfil) {

        const activo = perfil.activo === true;

        const administrador = activo && (

            perfil.rol === "administrador" ||
            perfil.rol === "superadministrador"

        );

        const superior = activo &&

            perfil.rol === "superadministrador";


        document.querySelectorAll(
            "[data-admin]"
        ).forEach(elemento => {

            elemento.hidden = !administrador;

        });


        document.querySelectorAll(
            "[data-superadmin]"
        ).forEach(elemento => {

            elemento.hidden = !superior;

        });


        document.querySelectorAll(
            "[data-estudiante]"
        ).forEach(elemento => {

            elemento.hidden =

                !activo ||
                perfil.rol !== "estudiante";

        });


        document.querySelectorAll(
            "[data-docente]"
        ).forEach(elemento => {

            elemento.hidden =

                !activo ||
                perfil.rol !== "docente";

        });

    }


    /* ==================================================
       09. CERRAR SESION
       ================================================== */

    async function cerrarSesion() {

        if (!confirm(

            "¿Deseas cerrar tu sesión en la Biblioteca Digital UTI?"

        )) {

            return;

        }


        const boton = document.getElementById(
            "uti-cerrar-sesion"
        );


        if (boton) {

            boton.disabled = true;

            boton.textContent = "Cerrando sesión...";

        }


        try {

            await window.UTI_SESION.cerrarSesion();

            perfilActual = null;

            window.location.replace(
                "acceso.html"
            );

        } catch (error) {

            console.error(error);

            alert(

                "No fue posible cerrar la sesión. Inténtalo nuevamente."

            );


            if (boton) {

                boton.disabled = false;

                boton.textContent = "Cerrar sesión";

            }

        }

    }


    /* ==================================================
       10. DETECTAR CIERRE DE SESION
       ================================================== */

    function observarSesion() {

        if (!window.UTI_DB) return;


        if (suscripcionAuth) {

            suscripcionAuth.unsubscribe();

        }


        const resultado =

            window.UTI_DB.auth.onAuthStateChange(

                function (evento) {

                    if (evento === "SIGNED_OUT") {

                        perfilActual = null;

                        window.location.replace(
                            "acceso.html"
                        );

                    }

                }

            );


        suscripcionAuth = resultado.data.subscription;

    }


    /* ==================================================
       11. VALIDAR USUARIO Y SESION
       ================================================== */

    async function validarAcceso(rolesPermitidos) {

        if (

            !window.UTI_DB ||
            !window.UTI_SESION

        ) {

            throw new Error(

                "No se cargaron los componentes de autenticación."

            );

        }


        const { data, error } =

            await window.UTI_DB.auth.getUser();


        if (error || !data?.user) {

            window.location.replace(
                "acceso.html"
            );

            return null;

        }


        const perfil =

            await window.UTI_SESION.obtenerPerfil();


        if (!perfil || perfil.activo !== true) {

            await window.UTI_DB.auth.signOut({

                scope: "local"

            });

            window.location.replace(
                "acceso.html"
            );

            return null;

        }


        if (!ROLES_VALIDOS.includes(perfil.rol)) {

            throw new Error(

                "El usuario no tiene un perfil válido."

            );

        }


        if (!rolesPermitidos.includes(perfil.rol)) {

            window.location.replace(
                "index.html"
            );

            return null;

        }


        return perfil;

    }


    /* ==================================================
       12. INICIALIZAR ENCABEZADO
       ================================================== */

    async function iniciar(opciones = {}) {

        if (Array.isArray(opciones)) {

            opciones = {

                roles: opciones

            };

        }


        const configuracion = {

            contenedor:

                opciones.contenedor ||
                "uti-encabezado",

            roles:

                opciones.roles ||
                ROLES_VALIDOS

        };


        const destino = document.getElementById(

            configuracion.contenedor

        );


        if (!destino) {

            throw new Error(

                "No se encontró el contenedor del encabezado."

            );

        }


        const perfil = await validarAcceso(

            configuracion.roles

        );


        if (!perfil) return null;


        perfilActual = perfil;


        destino.innerHTML =

            crearEncabezado(perfil);


        mostrarPerfil(perfil);

        controlarPermisos(perfil);


        const botonSalir = document.getElementById(

            "uti-cerrar-sesion"

        );


        if (botonSalir) {

            botonSalir.addEventListener(

                "click",

                cerrarSesion

            );

        }


        observarSesion();


        return perfil;

    }


    /* ==================================================
       13. OBTENER PERFIL ACTUAL
       ================================================== */

    function obtenerPerfilActual() {

        return perfilActual;

    }


    function esAdministrador() {

        return Boolean(

            perfilActual?.activo === true && (

                perfilActual.rol === "administrador" ||

                perfilActual.rol === "superadministrador"

            )

        );

    }


    function esSuperadministrador() {

        return Boolean(

            perfilActual?.activo === true &&

            perfilActual.rol === "superadministrador"

        );

    }


    /* ==================================================
       14. INTERFAZ PUBLICA DEL COMPONENTE
       ================================================== */

    window.UTI_ENCABEZADO = {

        iniciar,

        obtenerPerfilActual,

        esAdministrador,

        esSuperadministrador,

        controlarPermisos,

        cerrarSesion,

        icono

    };


})();
