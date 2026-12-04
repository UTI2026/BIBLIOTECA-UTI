// ==================================================
// BIBLIOTECA DIGITAL UTI
// SISTEMA DE AUTENTICACION Y CONTROL DE SESIONES
// VERSION 2.0
// ==================================================

"use strict";

window.UTI_SESION = {

    // ==============================================
    // INICIAR SESION
    // ==============================================

    async iniciarSesion(correo, contrasena) {

        const { data, error } =
            await UTI_DB.auth.signInWithPassword({
                email: correo.trim(),
                password: contrasena
            });

        if (error) {

            throw new Error(
                "Correo electrónico o contraseña incorrectos."
            );

        }

        try {

           // CONTROL DE RESTABLECIMIENTO DE CONTRASEÑA UTI

const estadoReset = await UTI_DB.rpc(
    "consultar_estado_restablecimiento_uti"
);

if (estadoReset.error) {
    throw new Error(
        "No fue posible verificar el estado de seguridad de tu cuenta."
    );
}

if (estadoReset.data === "pendiente") {

    const cierre = await UTI_DB.auth.signOut({
        scope: "local"
    });

    if (cierre.error) {
        throw new Error(
            "No fue posible cerrar la sesión temporal."
        );
    }

    window.location.replace(
        "cambio-obligatorio-contrasena.html"
    );

    return null;
}

if (!["sin_solicitud", "completado"].includes(estadoReset.data)) {

    throw new Error(
        "El restablecimiento de tu cuenta requiere atención administrativa."
    );

}

// CONTINUAR CON LA VALIDACION HABITUAL

const perfil = await this.obtenerPerfil();

            if (!perfil) {

                throw new Error(
                    "No se encontró el perfil del usuario."
                );

            }

            if (!perfil.activo) {

                throw new Error(
                    "Tu cuenta está pendiente de autorización."
                );

            }

            await this.registrarAcceso();

            return perfil;

        } catch (error) {

            await UTI_DB.auth.signOut();

            throw error;

        }

    },

    // ==============================================
    // OBTENER USUARIO AUTENTICADO
    // ==============================================

    async obtenerUsuario() {

        const { data, error } =
            await UTI_DB.auth.getUser();

        if (error || !data.user) {

            return null;

        }

        return data.user;

    },

    // ==============================================
    // OBTENER INFORMACION DEL PERFIL
    // ==============================================

    async obtenerPerfil() {

        const usuario =
            await this.obtenerUsuario();

        if (!usuario) {

            return null;

        }

        const { data, error } = await UTI_DB
            .from("usuarios")
            .select("*")
            .eq("id", usuario.id)
            .single();

        if (error || !data) {

            throw new Error(
                "No se pudo recuperar el perfil del usuario."
            );

        }

        return data;

    },

    // ==============================================
    // REGISTRAR INGRESO A LA BIBLIOTECA
    // ==============================================

    async registrarAcceso() {

        const usuario =
            await this.obtenerUsuario();

        if (!usuario) {

            throw new Error(
                "No existe una sesión válida."
            );

        }

        const { error } = await UTI_DB
            .from("accesos")
            .insert({
                usuario_id: usuario.id
            });

        if (error) {

            console.error(error);

            throw new Error(
                "No se pudo registrar el acceso."
            );

        }

    },

    // ==============================================
    // PROTEGER PAGINAS PRIVADAS
    // ==============================================

    async protegerPagina(rolesPermitidos = []) {

        try {

            const perfil =
                await this.obtenerPerfil();

            if (!perfil || !perfil.activo) {

                await UTI_DB.auth.signOut();

                window.location.replace("acceso.html");

                return null;

            }

            if (
                rolesPermitidos.length > 0 &&
                !rolesPermitidos.includes(perfil.rol)
            ) {

                window.location.replace("index.html");

                return null;

            }

            return perfil;

        } catch (error) {

            console.error(error);

            window.location.replace("acceso.html");

            return null;

        }

    },

    // ==============================================
    // IDENTIFICAR ESTUDIANTE
    // ==============================================

    esEstudiante(perfil) {

        return Boolean(
            perfil?.activo &&
            perfil.rol === "estudiante"
        );

    },

    // ==============================================
    // IDENTIFICAR ADMINISTRADOR
    // ==============================================

    esAdministrador(perfil) {

        return Boolean(
            perfil?.activo &&
            (
                perfil.rol === "administrador" ||
                perfil.rol === "superadministrador"
            )
        );

    },

    // ==============================================
    // IDENTIFICAR SUPERADMINISTRADOR
    // ==============================================

    esSuperadministrador(perfil) {

        return Boolean(
            perfil?.activo &&
            perfil.rol === "superadministrador"
        );

    },

    // ==============================================
    // REGISTRAR NUEVO ESTUDIANTE
    // ==============================================

    async registrarEstudiante(datos) {

        const { data, error } =
            await UTI_DB.auth.signUp({

                email: datos.correo.trim(),

                password: datos.contrasena,

                options: {

                    data: {

                        nombre_completo:
                            datos.nombre_completo

                    }

                }

            });

        if (error) {

            throw new Error(error.message);

        }

        return data;

    },

    // ==============================================
    // RECUPERAR CONTRASENA
    // ==============================================

    async recuperarContrasena(correo) {

        const direccion = new URL(
            "recuperar.html",
            window.location.href
        ).href;

        const { error } =
            await UTI_DB.auth.resetPasswordForEmail(

                correo.trim(),

                {
                    redirectTo: direccion
                }

            );

        if (error) {

            throw new Error(error.message);

        }

        return true;

    },

    // ==============================================
    // CAMBIAR CONTRASENA
    // ==============================================

    async cambiarContrasena(nuevaContrasena) {

        const { error } =
            await UTI_DB.auth.updateUser({

                password: nuevaContrasena

            });

        if (error) {

            throw new Error(error.message);

        }

        return true;

    },

    // ==============================================
    // REGISTRAR LIBRO CONSULTADO
    // ==============================================

    async registrarConsulta(libro) {

        const usuario =
            await this.obtenerUsuario();

        if (!usuario) {

            throw new Error("Sesión no válida.");

        }

        if (!libro || libro.id == null || !libro.titulo) {

            throw new Error(
                "Información del libro incompleta."
            );

        }

        const { error } = await UTI_DB
            .from("consultas")
            .insert({

                usuario_id: usuario.id,

                libro_id: String(libro.id),

                titulo_libro: libro.titulo,

                autor: libro.autor || null,

                categoria: libro.categoria || null

            });

        if (error) {

            console.error(error);

            throw error;

        }

        return true;

    },

    // ==============================================
    // REGISTRAR DESCARGA INICIADA
    // ==============================================

    async registrarDescarga(libro) {

        const usuario =
            await this.obtenerUsuario();

        if (!usuario) {

            throw new Error("Sesión no válida.");

        }

        if (!libro || libro.id == null || !libro.titulo) {

            throw new Error(
                "Información del libro incompleta."
            );

        }

        const { error } = await UTI_DB
            .from("descargas")
            .insert({

                usuario_id: usuario.id,

                libro_id: String(libro.id),

                titulo_libro: libro.titulo

            });

        if (error) {

            throw error;

        }

        return true;

    },

    // ==============================================
    // OBTENER HISTORIAL PERSONAL DE CONSULTAS
    // ==============================================

    async obtenerHistorial() {

        const usuario =
            await this.obtenerUsuario();

        if (!usuario) {

            throw new Error("Sesión no válida.");

        }

        const { data, error } = await UTI_DB
            .from("consultas")
            .select("*")
            .eq("usuario_id", usuario.id)
            .order("fecha_consulta", {

                ascending: false

            });

        if (error) {

            throw error;

        }

        return data || [];

    },

    // ==============================================
    // OBTENER HISTORIAL PERSONAL DE DESCARGAS
    // ==============================================

    async obtenerDescargas() {

        const usuario =
            await this.obtenerUsuario();

        if (!usuario) {

            throw new Error("Sesión no válida.");

        }

        const { data, error } = await UTI_DB
            .from("descargas")
            .select("*")
            .eq("usuario_id", usuario.id)
            .order("fecha_descarga", {

                ascending: false

            });

        if (error) {

            throw error;

        }

        return data || [];

    },

    // ==============================================
    // AGREGAR LIBRO A FAVORITOS
    // ==============================================

    async agregarFavorito(libro) {

        const usuario =
            await this.obtenerUsuario();

        if (!usuario) {

            throw new Error("Sesión no válida.");

        }

        if (!libro || libro.id == null || !libro.titulo) {

            throw new Error(
                "Información del libro incompleta."
            );

        }

        const { error } = await UTI_DB
            .from("favoritos")
            .insert({

                usuario_id: usuario.id,

                libro_id: String(libro.id),

                titulo_libro: libro.titulo

            });

        if (error && error.code !== "23505") {

            throw error;

        }

        return true;

    },

    // ==============================================
    // OBTENER LIBROS FAVORITOS
    // ==============================================

    async obtenerFavoritos() {

        const usuario =
            await this.obtenerUsuario();

        if (!usuario) {

            throw new Error("Sesión no válida.");

        }

        const { data, error } = await UTI_DB
            .from("favoritos")
            .select("*")
            .eq("usuario_id", usuario.id)
            .order("fecha_registro", {

                ascending: false

            });

        if (error) {

            throw error;

        }

        return data || [];

    },

    // ==============================================
    // ELIMINAR LIBRO DE FAVORITOS
    // ==============================================

    async eliminarFavorito(libroId) {

        const usuario =
            await this.obtenerUsuario();

        if (!usuario) {

            throw new Error("Sesión no válida.");

        }

        const { error } = await UTI_DB
            .from("favoritos")
            .delete()
            .eq("usuario_id", usuario.id)
            .eq("libro_id", String(libroId));

        if (error) {

            throw error;

        }

        return true;

    },

    // ==============================================
    // CERRAR SESION
    // ==============================================

    async cerrarSesion() {

        const { error } =
            await UTI_DB.auth.signOut({
                scope: "local"
            });

        if (error) {

            throw error;

        }

        window.location.replace("acceso.html");

    }

};

console.log(
    "Sistema de sesiones Biblioteca Digital UTI cargado."
);
