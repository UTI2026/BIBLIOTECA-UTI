/* ======================================================
   BIBLIOTECA DIGITAL UTI
   BIBLIOTECA DE ICONOS INSTITUCIONALES
   VERSION 4.0
   ====================================================== */

(function () {

    "use strict";

    const ICONOS = Object.freeze({

        /* ==============================================
           01. NAVEGACION
           ============================================== */

        inicio: `
            <path d="M3 10l9-7 9 7"/>
            <path d="M5 9v12h14V9"/>
            <path d="M9 21v-7h6v7"/>
        `,

        menu: `
            <path d="M4 6h16M4 12h16M4 18h16"/>
        `,

        regresar: `
            <path d="M19 12H5M12 5l-7 7 7 7"/>
        `,

        avanzar: `
            <path d="M5 12h14M12 5l7 7-7 7"/>
        `,

        cerrar: `
            <path d="M6 6l12 12M18 6L6 18"/>
        `,

        expandir: `
            <path d="M8 3H3v5M16 3h5v5"/>
            <path d="M3 16v5h5M21 16v5h-5"/>
        `,

        /* ==============================================
           02. RECURSOS BIBLIOGRAFICOS
           ============================================== */

        libros: `
            <path d="M4 3h13a3 3 0 0 1 3 3v15H7a3 3 0 0 1-3-3z"/>
            <path d="M4 17h16M8 7h8"/>
        `,

        libroAbierto: `
            <path d="M12 6c-3-3-7-3-10-2v15c4-1 7-1 10 2"/>
            <path d="M12 6c3-3 7-3 10-2v15c-4-1-7-1-10 2"/>
            <path d="M12 6v15"/>
        `,

        biblioteca: `
            <path d="M3 9l9-6 9 6H3z"/>
            <path d="M3 21h18M5 10v8M10 10v8M14 10v8M19 10v8"/>
        `,

        articulos: `
            <path d="M6 3h9l5 5v13H6z"/>
            <path d="M15 3v6h5M9 13h8M9 17h8"/>
        `,

        documento: `
            <rect x="5" y="3" width="14" height="18" rx="2"/>
            <path d="M8 8h8M8 12h8M8 16h5"/>
        `,

        pdf: `
            <path d="M5 3h10l5 5v13H5z"/>
            <path d="M15 3v6h5"/>
            <path d="M8 13v5M8 13h2a1.5 1.5 0 0 1 0 3H8"/>
            <path d="M14 13v5h2a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2z"/>
        `,

        carpeta: `
            <path d="M3 5h7l2 3h9v12H3z"/>
        `,

        archivo: `
            <rect x="4" y="7" width="16" height="14" rx="2"/>
            <path d="M3 3h18v4H3zM9 12h6"/>
        `,

        marcador: `
            <path d="M6 3h12v18l-6-4-6 4z"/>
        `,

        favoritos: `
            <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4
            1.1 6.2-5.6-3-5.6 3 1.1-6.2
            L3 9.6l6.2-.9z"/>
        `,

        historial: `
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 7v5l3 2"/>
        `,

        /* ==============================================
           03. USUARIOS Y COMUNIDAD ACADEMICA
           ============================================== */

        perfil: `
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 21v-2a8 8 0 0 1 16 0v2"/>
        `,

        usuarios: `
            <circle cx="9" cy="7" r="4"/>
            <path d="M2 21v-2a7 7 0 0 1 14 0v2"/>
            <path d="M17 3a4 4 0 0 1 0 8"/>
            <path d="M22 21v-2a6 6 0 0 0-4-6"/>
        `,

        estudiante: `
            <path d="M2 9l10-6 10 6-10 6z"/>
            <path d="M6 12v6c4 3 8 3 12 0v-6"/>
            <path d="M22 9v8"/>
        `,

        docente: `
            <rect x="3" y="3" width="18" height="12" rx="2"/>
            <path d="M8 21h8M12 15v6"/>
            <path d="M7 11l4-4 3 2 3-3"/>
        `,

        usuarioAgregar: `
            <circle cx="9" cy="7" r="4"/>
            <path d="M2 21v-2a7 7 0 0 1 14 0v2"/>
            <path d="M19 8v6M16 11h6"/>
        `,

        usuarioVerificado: `
            <circle cx="9" cy="7" r="4"/>
            <path d="M2 21v-2a7 7 0 0 1 14 0v2"/>
            <path d="M16 11l2 2 4-5"/>
        `,

        campus: `
            <path d="M3 21h18M5 21V7l7-4 7 4v14"/>
            <path d="M9 10h1M14 10h1M9 14h1M14 14h1"/>
            <path d="M10 21v-4h4v4"/>
        `,

        credencial: `
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <circle cx="8" cy="10" r="2.5"/>
            <path d="M4 17a4 4 0 0 1 8 0"/>
            <path d="M15 8h4M15 12h4M15 16h4"/>
        `,

        /* ==============================================
           04. ADMINISTRACION
           ============================================== */

        administracion: `
            <circle cx="12" cy="12" r="3"/>
            <circle cx="12" cy="12" r="7"/>
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>
            <path d="M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>
        `,

        configuracion: `
            <path d="M4 6h16M4 12h16M4 18h16"/>
            <circle cx="8" cy="6" r="2" fill="white"/>
            <circle cx="16" cy="12" r="2" fill="white"/>
            <circle cx="10" cy="18" r="2" fill="white"/>
        `,

        estadisticas: `
            <path d="M3 3v18h18"/>
            <path d="M7 17v-5M12 17V8M17 17V4"/>
        `,

        tendencia: `
            <path d="M3 18l6-6 4 4 8-10"/>
            <path d="M15 6h6v6"/>
        `,

        graficaCircular: `
            <path d="M11 3a9 9 0 1 0 10 10H11z"/>
            <path d="M14 2v8h8a9 9 0 0 0-8-8z"/>
        `,

        auditoria: `
            <path d="M12 2l9 4v6c0 5-4 8-9 10-5-2-9-5-9-10V6z"/>
            <path d="M8 12l3 3 5-6"/>
        `,

        reporte: `
            <rect x="5" y="3" width="14" height="18" rx="2"/>
            <path d="M8 17v-3M12 17v-6M16 17V8"/>
        `,

        calendario: `
            <rect x="3" y="5" width="18" height="16" rx="2"/>
            <path d="M7 2v6M17 2v6M3 10h18"/>
            <path d="M7 14h2M12 14h2M7 17h2"/>
        `,

        /* ==============================================
           05. OPERACIONES
           ============================================== */

        buscar: `
            <circle cx="10" cy="10" r="6"/>
            <path d="M15 15l6 6"/>
        `,

        filtro: `
            <path d="M3 4h18l-7 9v7l-4 2v-9z"/>
        `,

        agregar: `
            <path d="M12 5v14M5 12h14"/>
        `,

        editar: `
            <path d="M4 20l4-1 13-13-4-4L4 15z"/>
            <path d="M14 5l4 4"/>
        `,

        eliminar: `
            <path d="M3 6h18M5 6l1 15h12l1-15"/>
            <path d="M9 6V3h6v3M10 10v7M14 10v7"/>
        `,

        guardar: `
            <path d="M4 3h13l4 4v14H3V3z"/>
            <path d="M7 3v7h10V3M7 21v-7h10v7"/>
        `,

        descarga: `
            <path d="M12 3v12M7 10l5 5 5-5"/>
            <path d="M4 17v4h16v-4"/>
        `,

        subir: `
            <path d="M12 16V4M7 9l5-5 5 5"/>
            <path d="M4 17v4h16v-4"/>
        `,

        actualizar: `
            <path d="M20 7a9 9 0 1 0 1 8"/>
            <path d="M20 2v6h-6"/>
        `,

        imprimir: `
            <path d="M6 8V3h12v5M6 17H3V8h18v9h-3"/>
            <path d="M6 14h12v7H6zM17 11h1"/>
        `,

        excel: `
            <rect x="4" y="3" width="16" height="18" rx="2"/>
            <path d="M4 9h16M4 15h16M12 3v18"/>
        `,

        enlace: `
            <path d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2"/>
            <path d="M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2"/>
        `,

        ojo: `
            <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/>
            <circle cx="12" cy="12" r="3"/>
        `,

        ojoOculto: `
            <path d="M3 3l18 18"/>
            <path d="M10 10a3 3 0 0 0 4 4"/>
            <path d="M9 5a11 11 0 0 1 3 0c6 0 10 7 10 7"/>
            <path d="M2 12s4 7 10 7a10 10 0 0 0 4-1"/>
        `,

        /* ==============================================
           06. SEGURIDAD Y AUTENTICACION
           ============================================== */

        seguridad: `
            <rect x="4" y="10" width="16" height="12" rx="2"/>
            <path d="M8 10V6a4 4 0 0 1 8 0v4"/>
            <path d="M12 15v3"/>
        `,

        llave: `
            <circle cx="8" cy="8" r="5"/>
            <path d="M12 12l9 9M17 17l3-3M14 14l3-3"/>
        `,

        correo: `
            <rect x="3" y="5" width="18" height="14" rx="2"/>
            <path d="M3 6l9 7 9-7"/>
        `,

        entrar: `
            <path d="M14 4h6v16h-6"/>
            <path d="M3 12h12M10 7l5 5-5 5"/>
        `,

        salir: `
            <path d="M10 4H4v16h6"/>
            <path d="M14 8l4 4-4 4M8 12h10"/>
        `,

        /* ==============================================
           07. MENSAJES Y ESTADOS
           ============================================== */

        verificar: `
            <circle cx="12" cy="12" r="9"/>
            <path d="M8 12l3 3 5-6"/>
        `,

        correcto: `
            <path d="M4 12l5 5L20 6"/>
        `,

        error: `
            <circle cx="12" cy="12" r="9"/>
            <path d="M9 9l6 6M15 9l-6 6"/>
        `,

        alerta: `
            <path d="M12 3L2 21h20z"/>
            <path d="M12 9v5M12 17v1"/>
        `,

        informacion: `
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 11v6M12 7v1"/>
        `,

        pendiente: `
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 6v6l4 2"/>
        `,

        notificacion: `
            <path d="M5 17h14l-2-4V8a5 5 0 0 0-10 0v5z"/>
            <path d="M10 20h4"/>
        `,

        ayuda: `
            <circle cx="12" cy="12" r="9"/>
            <path d="M9 8a3 3 0 1 1 4 3c-1 1-1 2-1 3"/>
            <path d="M12 17v1"/>
        `,

        /* ==============================================
           08. DONACIONES BIBLIOGRAFICAS
           ============================================== */

        donacion: `
            <rect x="3" y="8" width="18" height="4" rx="1"/>
            <path d="M5 12v9h14v-9M12 8v13"/>
            <path d="M12 8C5 8 5 2 9 3c2 0 3 5 3 5z"/>
            <path d="M12 8c7 0 7-6 3-5-2 0-3 5-3 5z"/>
        `,

        reconocimiento: `
            <circle cx="12" cy="8" r="6"/>
            <path d="M8 13l-2 9 6-3 6 3-2-9"/>
            <path d="M9 8l2 2 4-4"/>
        `,

        corazon: `
            <path d="M12 21S2 15 2 8a5 5 0 0 1 10-2
            5 5 0 0 1 10 2c0 7-10 13-10 13z"/>
        `

    });


    /* ==============================================
       09. VALIDAR ICONO
       ============================================== */

    function existe(nombre) {

        return Object.prototype.hasOwnProperty.call(
            ICONOS,
            nombre
        );

    }


    /* ==============================================
       10. GENERAR ICONO SVG
       ============================================== */

    function obtener(nombre, opciones = {}) {

        if (!existe(nombre)) {

            nombre = "informacion";

        }

        const tamanio = Math.min(
            256,
            Math.max(8, Number(opciones.tamanio) || 24)
        );

        const grosor = Math.min(
            4,
            Math.max(.5, Number(opciones.grosor) || 1.8)
        );

        return `

            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="${tamanio}"
                height="${tamanio}"
                fill="none"
                stroke="currentColor"
                stroke-width="${grosor}"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                focusable="false">

                ${ICONOS[nombre]}

            </svg>

        `;

    }


    /* ==============================================
       11. INSERTAR ICONO EN UN ELEMENTO
       ============================================== */

    function insertar(destino, nombre, opciones = {}) {

        const elemento = typeof destino === "string"

            ? document.getElementById(destino)

            : destino;

        if (!(elemento instanceof Element)) {

            return false;

        }

        elemento.innerHTML = obtener(nombre, opciones);

        return true;

    }


    /* ==============================================
       12. PROCESAR ICONOS AUTOMATICAMENTE
       ============================================== */

    function cargar(contenedor = document) {

        contenedor.querySelectorAll(

            "[data-uti-icono]"

        ).forEach(elemento => {

            const nombre = elemento.dataset.utiIcono;

            const tamanio =

                Number(elemento.dataset.tamanio) || 24;

            const grosor =

                Number(elemento.dataset.grosor) || 1.8;

            insertar(elemento, nombre, {

                tamanio,
                grosor

            });

        });

    }


    /* ==============================================
       13. LISTAR ICONOS DISPONIBLES
       ============================================== */

    function listar() {

        return Object.keys(ICONOS);

    }


    /* ==============================================
       14. PUBLICAR BIBLIOTECA
       ============================================== */

    window.UTI_ICONOS = Object.freeze({

        obtener,

        insertar,

        cargar,

        listar,

        existe,

        version: "4.0"

    });


    /* ==============================================
       15. CARGA AUTOMATICA
       ============================================== */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            () => cargar(),

            { once: true }

        );

    } else {

        cargar();

    }

})();

/* ======================================================
   FIN DE LA BIBLIOTECA DE ICONOS
   VERSION 4.0
   ====================================================== */
