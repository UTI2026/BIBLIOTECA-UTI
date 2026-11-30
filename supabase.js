// ============================================
// BIBLIOTECA DIGITAL UTI
// CONEXION CON SUPABASE
// ============================================

(function () {

    "use strict";

    if (!window.UTI_CONFIG) {
        throw new Error("No se encontró config.js");
    }

    if (!window.supabase?.createClient) {
        throw new Error("No se cargó la biblioteca de Supabase");
    }

    window.UTI_DB = window.supabase.createClient(
        window.UTI_CONFIG.SUPABASE_URL,
        window.UTI_CONFIG.SUPABASE_KEY,
        {
            auth: {
                persistSession: true,
                autoRefreshToken: true,
                detectSessionInUrl: true,
                storageKey: "biblioteca-uti-auth"
            }
        }
    );

    console.log("Cliente Supabase UTI inicializado");

})();
