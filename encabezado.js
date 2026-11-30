// ==================================================
// BIBLIOTECA DIGITAL UTI
// ENCABEZADO INSTITUCIONAL Y PERFIL DE USUARIO
// VERSION 2.0
// ==================================================

"use strict";

window.UTI_ENCABEZADO = {

    // ==============================================
    // INICIALIZAR ENCABEZADO
    // ==============================================

    async iniciar(rolesPermitidos = []) {

        const perfil = await UTI_SESION
            .protegerPagina(rolesPermitidos);

        if (!perfil) {
            return null;
        }

        this.agregarEstilos();
        this.mostrarEncabezado(perfil);
        this.controlarMenu(perfil);

        return perfil;

    },

    // ==============================================
    // NOMBRE DEL PERFIL
    // ==============================================

    nombreRol(rol) {

        const roles = {
            estudiante: "ESTUDIANTE",
            administrador: "ADMINISTRADOR",
            superadministrador: "SUPERADMINISTRADOR"
        };

        return roles[rol] || "USUARIO";

    },

    // ==============================================
    // INICIALES DEL USUARIO
    // ==============================================

    iniciales(nombre) {

        return String(nombre || "Usuario UTI")
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(palabra => palabra.charAt(0))
            .join("")
            .toUpperCase();

    },

    // ==============================================
    // MOSTRAR INFORMACION PERSONAL
    // ==============================================

    mostrarEncabezado(perfil) {

        let encabezado = document.getElementById(
            "uti-encabezado"
        );

        if (!encabezado) {

            encabezado = document.createElement("header");

            encabezado.id = "uti-encabezado";

            document.body.prepend(encabezado);

        }

        encabezado.innerHTML = `
        
            <div class="uti-marca">

                <div class="uti-logotipo">UTI</div>

                <div>

                    <div class="uti-titulo">
                        BIBLIOTECA DIGITAL UTI
                    </div>

                    <div class="uti-subtitulo">
                        Universidad Tecnológica Internacional
                    </div>

                </div>

            </div>

            <div class="uti-perfil">

                <div class="uti-avatar"
                     id="uti-avatar">
                </div>

                <div class="uti-datos">

                    <div class="uti-nombre"
                         id="uti-nombre">
                    </div>

                    <div class="uti-correo"
                         id="uti-correo">
                    </div>

                    <div class="uti-dato"
                         id="uti-matricula">
                    </div>

                    <div class="uti-dato"
                         id="uti-carrera">
                    </div>

                    <div class="uti-dato"
                         id="uti-campus">
                    </div>

                    <div class="uti-dato"
                         id="uti-cuatrimestre">
                    </div>

                    <div class="uti-dato"
                         id="uti-modalidad">
                    </div>

                    <span class="uti-rol"
                          id="uti-rol">
                    </span>

                    <div class="uti-activo">
                        ● Sesión activa
                    </div>

                    <div class="uti-acciones">

                        <a href="perfil.html">
                            Mi perfil
                        </a>

                        <button id="uti-cerrar-sesion"
                                type="button">
                            Cerrar sesión
                        </button>

                    </div>

                </div>

            </div>

        `;

        const asignar = (id, valor) => {

            document.getElementById(id).textContent =
                valor;

        };

        asignar(
            "uti-avatar",
            this.iniciales(perfil.nombre_completo)
        );

        asignar(
            "uti-nombre",
            perfil.nombre_completo || "Usuario UTI"
        );

        asignar(
            "uti-correo",
            perfil.correo || ""
        );

        asignar(
            "uti-matricula",
            "Matrícula: " +
            (perfil.matricula || "No asignada")
        );

        asignar(
            "uti-carrera",
            "Carrera: " +
            (perfil.carrera || "No asignada")
        );

        asignar(
            "uti-campus",
            "Campus: " +
            (perfil.campus || "No asignado")
        );

        asignar(
            "uti-cuatrimestre",
            "Cuatrimestre: " +
            (perfil.cuatrimestre || "No asignado")
        );

        asignar(
            "uti-modalidad",
            "Modalidad: " +
            (perfil.modalidad || "No asignada")
        );

        asignar(
            "uti-rol",
            this.nombreRol(perfil.rol)
        );

        document.getElementById(
            "uti-cerrar-sesion"
        ).addEventListener("click", async () => {

            const confirmar = confirm(
                "¿Deseas cerrar tu sesión?"
            );

            if (confirmar) {

                try {

                    await UTI_SESION.cerrarSesion();

                } catch (error) {

                    alert(
                        "No fue posible cerrar la sesión."
                    );

                    console.error(error);

                }

            }

        });

    },

    // ==============================================
    // CONTROL DE MENUS SEGUN PERFIL
    // ==============================================

    controlarMenu(perfil) {

        const administrador =
            UTI_SESION.esAdministrador(perfil);

        const superadministrador =
            UTI_SESION.esSuperadministrador(perfil);

        document.querySelectorAll(
            "[data-admin]"
        ).forEach(elemento => {

            elemento.hidden = !administrador;

        });

        document.querySelectorAll(
            "[data-superadmin]"
        ).forEach(elemento => {

            elemento.hidden = !superadministrador;

        });

        document.querySelectorAll(
            "[data-estudiante]"
        ).forEach(elemento => {

            elemento.hidden =
                perfil.rol !== "estudiante";

        });

    },

    // ==============================================
    // ESTILOS INSTITUCIONALES
    // ==============================================

    agregarEstilos() {

        if (document.getElementById(
            "uti-estilos-encabezado"
        )) {
            return;
        }

        const estilos = document.createElement("style");

        estilos.id = "uti-estilos-encabezado";

        estilos.textContent = `

            #uti-encabezado {

                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                gap: 25px;

                padding: 20px 30px;

                background: #ffffff;
                border-bottom: 4px solid #12365b;

                font-family: Arial, sans-serif;

                box-shadow:
                    0 3px 10px rgba(0,0,0,0.08);

                box-sizing: border-box;

            }

            #uti-encabezado [hidden],
            [data-admin][hidden],
            [data-superadmin][hidden],
            [data-estudiante][hidden] {

                display: none !important;

            }

            .uti-marca {

                display: flex;
                align-items: center;
                gap: 16px;

            }

            .uti-logotipo {

                background: #12365b;
                color: white;
                font-size: 27px;
                font-weight: bold;
                padding: 18px;
                border-radius: 12px;

            }

            .uti-titulo {

                color: #12365b;
                font-size: 23px;
                font-weight: bold;

            }

            .uti-subtitulo {

                color: #64748b;
                font-size: 13px;
                margin-top: 5px;

            }

            .uti-perfil {

                display: flex;
                gap: 13px;
                align-items: flex-start;

                background: #f8fafc;

                padding: 15px;

                border: 1px solid #dbe4ee;
                border-radius: 12px;

                min-width: 260px;
                max-width: 400px;

            }

            .uti-avatar {

                width: 48px;
                height: 48px;

                display: flex;
                align-items: center;
                justify-content: center;

                background: #12365b;
                color: white;

                border-radius: 50%;
                font-weight: bold;

                flex-shrink: 0;

            }

            .uti-datos {

                min-width: 0;
                overflow-wrap: anywhere;

            }

            .uti-nombre {

                font-size: 15px;
                font-weight: bold;
                color: #12365b;
                margin-bottom: 5px;

            }

            .uti-correo {

                font-size: 12px;
                color: #64748b;
                margin-bottom: 8px;

            }

            .uti-dato {

                font-size: 12px;
                color: #334155;
                margin-bottom: 4px;

            }

            .uti-rol {

                display: inline-block;

                margin-top: 8px;
                padding: 5px 10px;

                background: #e0eaf5;
                color: #12365b;

                border-radius: 5px;

                font-size: 10px;
                font-weight: bold;

            }

            .uti-activo {

                color: #15803d;
                font-size: 11px;
                margin-top: 8px;

            }

            .uti-acciones {

                display: flex;
                flex-wrap: wrap;
                align-items: center;

                gap: 12px;
                margin-top: 12px;

            }

            .uti-acciones a {

                color: #12365b;
                font-size: 12px;
                text-decoration: none;
                font-weight: bold;

            }

            #uti-cerrar-sesion {

                background: #b91c1c;
                color: white;

                border: none;
                border-radius: 6px;

                padding: 8px 12px;

                font-size: 11px;
                cursor: pointer;

            }

            #uti-cerrar-sesion:hover {

                background: #991b1b;

            }

            @media (max-width: 768px) {

                #uti-encabezado {

                    flex-direction: column;
                    padding: 15px;

                }

                .uti-perfil {

                    width: 100%;
                    min-width: 0;
                    max-width: none;
                    box-sizing: border-box;

                }

                .uti-titulo {

                    font-size: 18px;

                }

            }

        `;

        document.head.appendChild(estilos);

    }

};
