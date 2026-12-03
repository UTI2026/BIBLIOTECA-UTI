// =====================================================
// UNIVERSIDAD TECNOLOGICA INTERNACIONAL
// BIBLIOTECA DIGITAL UTI - ACCESO INTELIGENTE
// MODULO DE REGISTRO ADMINISTRATIVO
// VERSION 1.0
// ARCHIVO: registro-administrativo.js
// =====================================================

(function () {

    "use strict";

    const db = window.UTI_DB;

    if (!db) {
        console.error("Cliente institucional no disponible");
        return;
    }

    const campus = [
        "APAXCO",
        "TLAXCOAPAN",
        "ATOTONILCO"
    ];

    const perfiles = [
        "administrador",
        "bibliotecario",
        "docente",
        "estudiante"
    ];

    let procesando = false;
    let solicitudId = null;

    // =================================================
    // 01. ESTILOS DEL FORMULARIO
    // =================================================

    const estilos = document.createElement("style");

    estilos.textContent = `
        #uti-registro {
            border: 1px solid #dbe4ee;
            border-top: 4px solid #c6a15b;
            border-radius: 12px;
            background: #fff;
            padding: 25px;
            margin: 25px 0;
        }

        #uti-registro h2 {
            color: #12365b;
            margin-top: 0;
        }

        #uti-registro-grid {
            display: grid;
            grid-template-columns: repeat(2,minmax(0,1fr));
            gap: 18px;
        }

        #uti-registro label {
            display: block;
            font-weight: 600;
            font-size: 13px;
            color: #12365b;
            margin-bottom: 7px;
        }

        #uti-registro input:not([type="checkbox"]),
        #uti-registro select,
        #uti-registro textarea {
            width: 100%;
            box-sizing: border-box;
            padding: 12px;
            min-height: 44px;
            border: 1px solid #cbd5e1;
            border-radius: 7px;
            background: white;
            font-size: 14px;
        }

        .uti-registro-completo {
            grid-column: 1 / -1;
        }

        #uti-registro-campus {
            display: flex;
            flex-wrap: wrap;
            gap: 18px;
            padding: 14px;
            background: #f8fafc;
            border-radius: 8px;
        }

        #uti-registro-campus label {
            display: flex;
            align-items: center;
            gap: 7px;
        }

        #uti-registro-mensaje {
            padding: 14px;
            border-radius: 8px;
            margin: 15px 0;
            font-size: 13px;
            overflow-wrap: anywhere;
        }

        .registro-info {
            background: #eff6ff;
            color: #1d4ed8;
        }

        .registro-exito {
            background: #f0fdf4;
            color: #166534;
        }

        .registro-error {
            background: #fef2f2;
            color: #991b1b;
        }

        #uti-registro-acciones {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-top: 22px;
        }

        #uti-registro [hidden] {
            display: none !important;
        }

        @media(max-width:700px) {
            #uti-registro-grid {
                grid-template-columns: 1fr;
            }

            #uti-registro {
                padding: 18px;
            }
        }
    `;

    document.head.appendChild(estilos);

    // =================================================
    // 02. LOCALIZAR MODULO EXISTENTE
    // =================================================

    const gestion = document.getElementById(
        "gestion-cuentas"
    );

    if (!gestion) {
        return;
    }

    // =================================================
    // 03. CREAR BOTON NUEVO USUARIO
    // =================================================

    const botonNuevo = document.createElement("button");

    botonNuevo.type = "button";
    botonNuevo.className = "uti-boton";
    botonNuevo.textContent = "+ Nuevo usuario";
    botonNuevo.hidden = true;

    gestion.querySelector(".usuarios-seccion")
        .appendChild(botonNuevo);

    // =================================================
    // 04. CREAR FORMULARIO
    // =================================================

    const panel = document.createElement("section");

    panel.id = "uti-registro";
    panel.hidden = true;

    panel.innerHTML = `
        <h2>Registro de usuario institucional</h2>

        <p>
            Registra una cuenta conforme a los permisos
            institucionales de tu perfil.
        </p>

        <div id="uti-registro-mensaje"
             role="status"
             aria-live="polite"
             hidden>
        </div>

        <form id="uti-form-registro">

            <div id="uti-registro-grid">

                <div class="uti-registro-completo">
                    <label for="reg-nombre">
                        Nombre completo *
                    </label>

                    <input id="reg-nombre"
                           minlength="5"
                           maxlength="250"
                           autocomplete="off"
                           required>
                </div>

                <div class="uti-registro-completo">
                    <label for="reg-correo">
                        Correo electrónico *
                    </label>

                    <input id="reg-correo"
                           type="email"
                           maxlength="254"
                           autocomplete="off"
                           required>
                </div>

                <div>
                    <label for="reg-rol">
                        Perfil institucional *
                    </label>

                    <select id="reg-rol" required>
                        <option value="">
                            Seleccionar perfil
                        </option>
                    </select>
                </div>

                <div>
                    <label for="reg-campus">
                        Campus principal *
                    </label>

                    <select id="reg-campus" required>
                        <option value="">
                            Seleccionar campus
                        </option>
                    </select>
                </div>

                <div class="uti-registro-completo">
                    <label>Campus asignados</label>

                    <div id="uti-registro-campus"></div>
                </div>

                <div id="reg-colaborador-contenedor">
                    <label for="reg-colaborador">
                        Número de colaborador
                    </label>

                    <input id="reg-colaborador">
                </div>

                <div>
                    <label for="reg-area">
                        Área académica
                    </label>

                    <input id="reg-area">
                </div>

                <div id="reg-datos-estudiante"
                     class="uti-registro-completo"
                     hidden>

                    <label for="reg-matricula">
                        Matrícula *
                    </label>
                    <input id="reg-matricula">

                    <br><br>

                    <label for="reg-carrera">
                        Carrera *
                    </label>
                    <input id="reg-carrera">

                    <br><br>

                    <label for="reg-cuatrimestre">
                        Cuatrimestre *
                    </label>
                    <input id="reg-cuatrimestre">

                    <br><br>

                    <label for="reg-modalidad">
                        Modalidad *
                    </label>

                    <select id="reg-modalidad">
                        <option value="">
                            Seleccionar modalidad
                        </option>
                        <option value="SEMANAL">
                            Semanal
                        </option>
                        <option value="SABATINA">
                            Sabatina
                        </option>
                    </select>

                    <br><br>

                    <label for="reg-generacion">
                        Generación
                    </label>
                    <input id="reg-generacion">

                </div>

                <div class="uti-registro-completo">
                    <label for="reg-observaciones">
                        Observaciones
                    </label>

                    <textarea id="reg-observaciones"
                              rows="3"></textarea>
                </div>

            </div>

            <div id="uti-registro-acciones">

                <button type="submit"
                        id="reg-guardar"
                        class="uti-boton"
                        disabled>
                    Registrar usuario
                </button>

                <button type="button"
                        id="reg-reenviar"
                        class="uti-boton"
                        hidden>
                    Reenviar activación
                </button>

                <button type="button"
                        id="reg-cerrar"
                        class="uti-boton uti-boton-secundario">
                    Cerrar formulario
                </button>

            </div>

        </form>
    `;

    gestion.before(panel);

    const $ = id => document.getElementById(id);

    const formulario = $("uti-form-registro");

    const permisos = {};

    // =================================================
    // 05. MENSAJES
    // =================================================

    function mensaje(texto, tipo = "info") {

        const elemento = $("uti-registro-mensaje");

        elemento.textContent = texto;
        elemento.className = "registro-" + tipo;
        elemento.hidden = false;

    }

    // =================================================
    // 06. VALIDAR PERMISOS REALES EN SUPABASE
    // =================================================

    async function cargarPermisos() {

        const { data: identidad, error } =
            await db.auth.getUser();

        if (error || !identidad.user) {
            return;
        }

        const { data: activo, error: errorActivo } =
            await db.rpc("usuario_activo");

        if (errorActivo || activo !== true) {
            return;
        }

        for (const rol of perfiles) {

            permisos[rol] = [];

            for (const sede of campus) {

                const { data, error } = await db.rpc(
                    "puede_gestionar_perfil_uti",
                    {
                        p_rol_objetivo: rol,
                        p_campus: sede,
                        p_accion: "registrar"
                    }
                );

                if (!error && data === true) {
                    permisos[rol].push(sede);
                }

            }

        }

        $("reg-rol").replaceChildren(
            new Option("Seleccionar perfil", "")
        );

        for (const rol of perfiles) {

            if (permisos[rol].length > 0) {

                $("reg-rol").add(
                    new Option(
                        rol.charAt(0).toUpperCase() +
                        rol.slice(1),
                        rol
                    )
                );

            }

        }

        botonNuevo.hidden = !perfiles.some(
            rol => permisos[rol].length > 0
        );

    }

    // =================================================
    // 07. ACTUALIZAR CAMPUS Y CAMPOS
    // =================================================

    function actualizarCampos() {

        const rol = $("reg-rol").value;

        const estudiante = rol === "estudiante";

        $("reg-datos-estudiante").hidden =
            !estudiante;

        $("reg-colaborador-contenedor").hidden =
            estudiante;

        for (const id of [
            "reg-matricula",
            "reg-carrera",
            "reg-cuatrimestre",
            "reg-modalidad"
        ]) {
            $(id).required = estudiante;
        }

        $("reg-campus").replaceChildren(
            new Option("Seleccionar campus", "")
        );

        for (const sede of permisos[rol] || []) {

            $("reg-campus").add(
                new Option(sede, sede)
            );

        }

        actualizarCampus();

    }

    function actualizarCampus() {

        const rol = $("reg-rol").value;
        const principal = $("reg-campus").value;
        const contenedor = $("uti-registro-campus");

        contenedor.replaceChildren();

        const multicampus = [
            "docente",
            "bibliotecario"
        ].includes(rol);

        for (const sede of permisos[rol] || []) {

            const etiqueta =
                document.createElement("label");

            const check =
                document.createElement("input");

            check.type = "checkbox";
            check.value = sede;
            check.checked = sede === principal;

            check.disabled =
                sede === principal || !multicampus;

            etiqueta.append(
                check,
                document.createTextNode(sede)
            );

            contenedor.appendChild(etiqueta);

        }

        $("reg-guardar").disabled =
            procesando ||
            solicitudId !== null ||
            !rol ||
            !principal;

    }

    $("reg-rol").addEventListener(
        "change",
        actualizarCampos
    );

    $("reg-campus").addEventListener(
        "change",
        actualizarCampus
    );

    // =================================================
    // 08. ABRIR Y CERRAR FORMULARIO
    // =================================================

    botonNuevo.addEventListener("click", () => {

        if (procesando) return;

        panel.hidden = false;

        panel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

    $("reg-cerrar").addEventListener("click", () => {

        if (procesando) return;

        panel.hidden = true;

    });

    // =================================================
    // 09. INVOCAR EDGE FUNCTION
    // =================================================

    async function procesarSolicitud(accion) {

        const { data, error } =
            await db.functions.invoke(
                "registro-usuarios-uti",
                {
                    body: {
                        solicitud_id: solicitudId,
                        accion: accion
                    }
                }
            );

        if (error || data?.correcto !== true) {

            throw new Error(
                data?.mensaje ||
                "No fue posible confirmar la operación. " +
                "Revisa la solicitud antes de repetirla."
            );

        }

        return data;

    }

    // =================================================
    // 10. REGISTRAR NUEVO USUARIO
    // =================================================

    formulario.addEventListener(
        "submit",
        async evento => {

            evento.preventDefault();

            if (procesando || solicitudId) {
                return;
            }

            const rol = $("reg-rol").value;
            const sede = $("reg-campus").value;

            const asignados = Array.from(
                panel.querySelectorAll(
                    '#uti-registro-campus input:checked'
                )
            ).map(input => input.value);

            if (!asignados.includes(sede)) {
                asignados.push(sede);
            }

            const datos = {

                nombre_completo:
                    $("reg-nombre").value.trim(),

                correo:
                    $("reg-correo").value
                        .trim().toLowerCase(),

                rol: rol,

                campus: sede,

                campus_asignados: asignados,

                numero_colaborador:
                    $("reg-colaborador").value.trim(),

                area_academica:
                    $("reg-area").value.trim(),

                observaciones:
                    $("reg-observaciones").value.trim()

            };

            if (rol === "estudiante") {

                Object.assign(datos, {

                    matricula:
                        $("reg-matricula").value.trim(),

                    carrera:
                        $("reg-carrera").value.trim(),

                    cuatrimestre:
                        $("reg-cuatrimestre").value.trim(),

                    modalidad:
                        $("reg-modalidad").value,

                    generacion:
                        $("reg-generacion").value.trim()

                });

            }

            procesando = true;
            $("reg-guardar").disabled = true;

            mensaje(
                "Registrando solicitud institucional..."
            );

            try {

                const { data, error } = await db.rpc(
                    "registrar_usuario_administrativo_uti",
                    {
                        p_datos: datos
                    }
                );

                if (error || !data) {

                    throw new Error(
                        error?.message ||
                        "No se pudo generar la solicitud."
                    );

                }

                solicitudId = data;

                mensaje(
                    "Solicitud generada. Creando cuenta..."
                );

                const resultado =
                    await procesarSolicitud("registrar");

                $("reg-reenviar").hidden =
                    resultado.notificacion_enviada === true;

                mensaje(

                    resultado.notificacion_enviada
                        ? "Cuenta creada. Correo de " +
                          "activación solicitado correctamente."
                        : "Cuenta creada. El correo está " +
                          "pendiente de reenvío.",

                    resultado.notificacion_enviada
                        ? "exito"
                        : "info"

                );

            } catch (error) {

                mensaje(
                    (error.message ||
                    "Error durante el registro.") +
                    (solicitudId
                        ? " Solicitud: " + solicitudId
                        : ""),
                    "error"
                );

            } finally {

                procesando = false;

                actualizarCampus();

            }

        }
    );

    // =================================================
    // 11. REENVIAR CORREO DE ACTIVACION
    // =================================================

    $("reg-reenviar").addEventListener(
        "click",
        async () => {

            if (procesando || !solicitudId) {
                return;
            }

            procesando = true;
            $("reg-reenviar").disabled = true;

            mensaje(
                "Solicitando nuevo correo de activación..."
            );

            try {

                await procesarSolicitud(
                    "reenviar_activacion"
                );

                mensaje(
                    "Reenvío solicitado correctamente. " +
                    "Verifica la bandeja de entrada.",
                    "exito"
                );

                $("reg-reenviar").hidden = true;

            } catch (error) {

                mensaje(error.message, "error");

            } finally {

                procesando = false;
                $("reg-reenviar").disabled = false;

            }

        }
    );

    // =================================================
    // 12. INICIALIZACION
    // =================================================

    cargarPermisos().catch(() => {

        console.error(
            "No fue posible validar los permisos de registro."
        );

    });

})();
