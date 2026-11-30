// ============================================
// BIBLIOTECA DIGITAL UTI
// CONFIGURACION GENERAL DEL SISTEMA
// ============================================

window.UTI_CONFIG = Object.freeze({

    SUPABASE_URL:
        "https://uyilmkaobbaexipqooxz.supabase.co",

    SUPABASE_KEY:
        "sb_publishable_4eEWx9oySsIs8Xn_-FqroA_gcVGhzPM",

    NOMBRE_SISTEMA:
        "BIBLIOTECA DIGITAL UTI",

    INSTITUCION:
        "Universidad Tecnológica Internacional",

    VERSION: "2.0",

    PAGINA_ACCESO: "acceso.html",

    PAGINA_INICIO: "index.html",

    ZONA_HORARIA: "America/Mexico_City",

    ROLES: Object.freeze({
        ESTUDIANTE: "estudiante",
        ADMINISTRADOR: "administrador",
        SUPERADMINISTRADOR: "superadministrador"
    }),

    TABLAS: Object.freeze({
        USUARIOS: "usuarios",
        ROLES: "roles",
        ACCESOS: "accesos",
        CONSULTAS: "consultas",
        DESCARGAS: "descargas",
        FAVORITOS: "favoritos",
        AUDITORIA: "auditoria",
        CONFIGURACION: "configuracion"
    })

});
