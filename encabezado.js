/* ======================================================
   BIBLIOTECA DIGITAL UTI
   ENCABEZADO INSTITUCIONAL COMPARTIDO
   VERSION 5.2 - INTERFAZ INSTITUCIONAL COMPACTA
   UNIVERSIDAD TECNOLOGICA INTERNACIONAL
   ====================================================== */

(function () {

    "use strict";

    let perfilActual = null;
    let suscripcionAuth = null;

    const ROLES_VALIDOS = [
    "estudiante",
    "docente",
    "bibliotecario",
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
            <path d="M5 5l2 2M17 17l2 2M19 5l-2 2M5 19l2-2"/>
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

    function obtenerNombreCompleto(perfil) {

        return String(
            perfil.nombre_completo || ""
        ).trim() || "USUARIO UTI";

    }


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

        const elemento =
            document.getElementById(id);

        if (elemento) {

            elemento.textContent = valor;

        }

    }


    function nombreRol(rol) {

    const nombres = {
        estudiante: "ESTUDIANTE",
        docente: "DOCENTE",
        bibliotecario: "BIBLIOTECARIO",
        administrador: "ADMINISTRADOR",
        superadministrador: "SUPERADMINISTRADOR"
    };

    return nombres[rol] || "USUARIO";

}

    /* ==================================================
       03. IDENTIFICAR PAGINA ACTUAL
       ================================================== */

    function paginaActual() {

        return window.location.pathname

            .split("/")

            .pop() || "index.html";

    }


    /* ==================================================
       04. MENU INSTITUCIONAL SEGUN PERFIL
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


        // MENU DE GESTION BIBLIOGRAFICA UTI

if (activo && perfil.rol === "bibliotecario") {

    opciones.push({
        nombre: "Gestión de estudiantes",
        archivo: "usuarios.html",
        icono: "usuarios"
    });

}

if (activo && [
    "superadministrador",
    "administrador",
    "bibliotecario",
    "docente"
].includes(perfil.rol)) {

    opciones.push({
        nombre: perfil.rol === "docente"
            ? "Mis aportaciones"
            : "Administrar libros",

        archivo: "administrar-libros.html",
        icono: "libros"
    });

}

const actual = paginaActual();


        return `

            <nav
                class="uti-menu"
                aria-label="Navegación principal">

                ${opciones.map(opcion => `

                    <a
                        href="${opcion.archivo}"

                        class="${actual === opcion.archivo
                            ? "activo"
                            : ""}"

                        ${actual === opcion.archivo
                            ? 'aria-current="page"'
                            : ''}>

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
       05. ENCABEZADO INSTITUCIONAL COMPACTO
       ================================================== */

    function crearEncabezado(perfil) {

        return `

            <header class="uti-encabezado">

                <!-- IDENTIDAD INSTITUCIONAL -->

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

                    </div>

                </div>


                <!-- IDENTIFICACION COMPACTA -->

                <aside
                    class="uti-usuario"
                    aria-label="Información de la cuenta">


                    <div class="uti-usuario-superior">


                        <div
                            id="uti-avatar"
                            class="uti-avatar"
                            aria-hidden="true">

                        </div>


                        <div style="min-width:0;flex:1;">


                            <div
                                id="uti-nombre"
                                class="uti-usuario-nombre">

                            </div>


                            <div class="uti-sesion">

                                Sesión activa

                            </div>


                        </div>


                    </div>


                    <!-- ACCIONES DE LA CUENTA -->

                    <div class="uti-usuario-acciones"
                         style="justify-content:flex-end;">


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
       06. IDENTIFICACION PERSONALIZADA
       ================================================== */

    function mostrarPerfil(perfil) {

        const nombre =
            obtenerNombreCompleto(perfil);


        asignarTexto(

            "uti-avatar",

            iniciales(nombre)

        );


        asignarTexto(

            "uti-nombre",

            nombre.toUpperCase()

        );


        /* IDENTIFICACION OPCIONAL EN OTRAS PAGINAS */

        document.querySelectorAll(

            "[data-uti-nombre]"

        ).forEach(elemento => {

            elemento.textContent = nombre;

        });


        document.querySelectorAll(

            "[data-uti-bienvenida]"

        ).forEach(elemento => {

            elemento.textContent =

                "Bienvenido, " +

                nombre.toUpperCase();

        });


        document.querySelectorAll(

            "[data-uti-identificacion]"

        ).forEach(elemento => {

            elemento.textContent =

                nombre.toUpperCase();

        });


        document.querySelectorAll(

            "[data-uti-rol]"

        ).forEach(elemento => {

            elemento.textContent =

                nombreRol(perfil.rol);

        });

    }


    /* ==================================================
       07. CONTROL DE PERMISOS VISUALES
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
       08. CERRAR SESION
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
       09. OBSERVAR ESTADO DE SESION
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


        suscripcionAuth =

            resultado.data.subscription;

    }


    /* ==================================================
       10. VALIDAR USUARIO Y PERMISOS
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


        // OPTIMIZACION DE CONSULTA DEL PERFIL UTI
// Reutiliza la identidad previamente autenticada.

const consultaPerfil = await window.UTI_DB
    .from("usuarios")
    .select("*")
    .eq("id", data.user.id)
    .single();

if (consultaPerfil.error || !consultaPerfil.data) {
    throw new Error(
        "No se pudo recuperar el perfil del usuario."
    );
}

const perfil = consultaPerfil.data;;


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
       11. INICIALIZAR ENCABEZADO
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
       12. CONSULTAR PERFIL ACTUAL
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
       13. INTERFAZ PUBLICA DEL COMPONENTE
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

/* ======================================================
   BIBLIOTECA DIGITAL UTI
   FIN DEL COMPONENTE
   VERSION 5.2
   ====================================================== */
