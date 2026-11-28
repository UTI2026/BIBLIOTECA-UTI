"use strict";

/* ==================================================
   BIBLIOTECA DIGITAL UTI
   IDENTIFICACIÓN ESTUDIANTIL Y CONTROL DE SESIÓN
   ================================================== */

const SesionUTI = (() => {

    const CLAVE_SESION = "BIBLIOTECA_UTI_ESTUDIANTE";

    const obtenerElemento = id =>
        document.getElementById(id);

    /* NORMALIZAR TEXTO */

    function limpiarTexto(texto) {

        return String(texto ?? "")
            .trim()
            .replace(/\s+/g, " ");

    }

    /* OBTENER SESIÓN ACTUAL */

    function obtener() {

        try {

            const datos = JSON.parse(
                sessionStorage.getItem(CLAVE_SESION)
            );

            if (!datos) return null;

            if (
                !datos.nombre ||
                !datos.matricula ||
                !datos.carrera ||
                !datos.nombreCarrera ||
                !/^[1-9]$/.test(String(datos.periodo))
            ) {

                return null;

            }

            return datos;

        } catch {

            return null;

        }

    }

    /* GUARDAR SESIÓN */

    function guardar(datos) {

        sessionStorage.setItem(
            CLAVE_SESION,
            JSON.stringify(datos)
        );

    }

    /* CERRAR SESIÓN */

    function cerrar() {

        const confirmar = window.confirm(
            "¿Deseas cerrar tu sesión en la Biblioteca Digital UTI?"
        );

        if (!confirmar) return;

        sessionStorage.removeItem(CLAVE_SESION);

        window.location.replace("acceso.html");

    }

    /* IDENTIFICAR PÁGINA ACTUAL */

    function paginaActual() {

        const nombre = window.location.pathname
            .split("/")
            .pop();

        return nombre || "index.html";

    }

    /* PROTEGER NAVEGACIÓN ESTUDIANTIL */

    function verificarAcceso() {

        const pagina = paginaActual();

        if (
            pagina === "acceso.html" ||
            pagina === "admin.html"
        ) {

            return true;

        }

        const estudiante = obtener();

        if (!estudiante) {

            window.location.replace("acceso.html");

            return false;

        }

        return true;

    }

    /* MOSTRAR MENSAJES */

    function mostrarError(texto) {

        const mensaje = obtenerElemento(
            "mensajeAcceso"
        );

        if (!mensaje) return;

        mensaje.textContent = texto;

        mensaje.hidden = false;

    }

    /* CARGAR CARRERAS */

    async function cargarCarreras() {

        const selector = obtenerElemento(
            "carreraAlumno"
        );

        if (!selector) return [];

        const respuesta = await fetch(
            "carreras.json",
            { cache: "no-store" }
        );

        if (!respuesta.ok) {

            throw new Error(
                "No se pudo cargar el catálogo de carreras."
            );

        }

        const carreras = await respuesta.json();

        if (!Array.isArray(carreras)) {

            throw new Error(
                "El catálogo de carreras no es válido."
            );

        }

        selector.replaceChildren(

            new Option(
                "Selecciona tu carrera",
                ""
            )

        );

        carreras.forEach(carrera => {

            if (carrera.id && carrera.nombre) {

                selector.add(

                    new Option(
                        carrera.nombre,
                        carrera.id
                    )

                );

            }

        });

        return carreras;

    }

    /* REGISTRAR IDENTIFICACIÓN */

    async function configurarAcceso() {

        const formulario = obtenerElemento(
            "formularioAcceso"
        );

        if (!formulario) return;

        const boton = obtenerElemento(
            "btnIngresar"
        );

        let carreras;

        try {

            carreras = await cargarCarreras();

        } catch (error) {

            mostrarError(error.message);

            return;

        }

        if (!carreras.length) {

            mostrarError(
                "No existen carreras disponibles."
            );

            return;

        }

        boton.disabled = false;

        /* RECUPERAR DATOS PARA EDITAR PERFIL */

        const estudiante = obtener();

        const editar = new URLSearchParams(
            window.location.search
        ).get("editar");

        if (estudiante && editar !== "1") {

            window.location.replace("index.html");

            return;

        }

        if (estudiante && editar === "1") {

            obtenerElemento("nombreAlumno").value =
                estudiante.nombre;

            obtenerElemento("matriculaAlumno").value =
                estudiante.matricula;

            obtenerElemento("carreraAlumno").value =
                estudiante.carrera;

            obtenerElemento("periodoAlumno").value =
                estudiante.periodo;

            boton.textContent =
                "GUARDAR DATOS ACADÉMICOS";

        }

        formulario.addEventListener(

            "submit",

            evento => {

                evento.preventDefault();

                const nombre = limpiarTexto(

                    obtenerElemento(
                        "nombreAlumno"
                    ).value

                );

                const matricula = limpiarTexto(

                    obtenerElemento(
                        "matriculaAlumno"
                    ).value

                ).toUpperCase();

                const carreraId = obtenerElemento(
                    "carreraAlumno"
                ).value;

                const periodo = obtenerElemento(
                    "periodoAlumno"
                ).value;

                const carrera = carreras.find(

                    item =>
                        String(item.id) === carreraId

                );

                if (nombre.length < 3) {

                    mostrarError(
                        "Escribe tu nombre completo."
                    );

                    return;

                }

                if (
                    !/^[A-Z0-9-]{3,30}$/.test(matricula)
                ) {

                    mostrarError(
                        "La matrícula debe contener letras, números o guiones."
                    );

                    return;

                }

                if (!carrera) {

                    mostrarError(
                        "Selecciona una carrera válida."
                    );

                    return;

                }

                if (!/^[1-9]$/.test(periodo)) {

                    mostrarError(
                        "Selecciona un periodo del 1 al 9."
                    );

                    return;

                }

                const datos = {

                    nombre: nombre,

                    matricula: matricula,

                    carrera: carreraId,

                    nombreCarrera: carrera.nombre,

                    periodo: periodo,

                    fechaAcceso: new Date()
                        .toISOString()

                };

                try {

                    guardar(datos);

                    window.location.replace(
                        "index.html"
                    );

                } catch {

                    mostrarError(
                        "Tu navegador no permite guardar la sesión."
                    );

                }

            }

        );

    }

    /* ESTILOS DEL PERFIL ESTUDIANTIL */

    function cargarEstilosPerfil() {

        if (
            document.getElementById(
                "estilosPerfilUTI"
            )
        ) return;

        const estilo = document.createElement(
            "style"
        );

        estilo.id = "estilosPerfilUTI";

        estilo.textContent = `

            .perfil-estudiante {

                display: flex;
                align-items: center;
                gap: 13px;
                background: #E5F5F6;
                padding: 15px;
                border-radius: 12px;
                max-width: 420px;

            }

            .avatar-estudiante {

                width: 48px;
                height: 48px;
                min-width: 48px;
                border-radius: 50%;
                background: #003B50;
                color: white;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 18px;
                font-weight: bold;

            }

            .datos-estudiante {

                min-width: 0;

            }

            .datos-estudiante strong {

                display: block;
                color: #003B50;
                font-size: 14px;
                line-height: 1.5;
                overflow-wrap: anywhere;

            }

            .datos-estudiante small {

                display: block;
                color: #64748B;
                font-size: 11px;
                margin-top: 4px;

            }

            .acciones-perfil {

                display: flex;
                align-items: center;
                flex-wrap: wrap;
                gap: 10px;
                margin-top: 10px;

            }

            .acciones-perfil a,
            .acciones-perfil button {

                background: transparent;
                color: #007580;
                font-size: 11px;
                font-weight: 600;
                padding: 0;
                cursor: pointer;

            }

            .acciones-perfil button:hover {

                color: #B91C1C;
                background: transparent;

            }

            @media(max-width:800px) {

                .perfil-estudiante {

                    width: 100%;
                    max-width: 100%;

                }

                .encabezado {

                    flex-wrap: wrap;

                }

            }

            @media(max-width:600px) {

                .perfil-estudiante {

                    text-align: left;

                }

            }

        `;

        document.head.appendChild(estilo);

    }

    /* CREAR ELEMENTOS DEL PERFIL */

    function crearElemento(etiqueta, texto, clase) {

        const nodo = document.createElement(
            etiqueta
        );

        nodo.textContent = texto || "";

        if (clase) nodo.className = clase;

        return nodo;

    }

    /* MOSTRAR IDENTIFICACIÓN EN ENCABEZADO */

    function mostrarPerfil() {

        const estudiante = obtener();

        const encabezado = document.querySelector(
            ".encabezado"
        );

        if (!estudiante || !encabezado) return;

        if (
            document.getElementById(
                "perfilEstudiante"
            )
        ) return;

        cargarEstilosPerfil();

        const perfil = crearElemento(

            "div",

            "",

            "perfil-estudiante"

        );

        perfil.id = "perfilEstudiante";

        const iniciales = estudiante.nombre

            .split(/\s+/)

            .slice(0, 2)

            .map(palabra => palabra.charAt(0))

            .join("")

            .toUpperCase();

        const avatar = crearElemento(

            "div",

            iniciales,

            "avatar-estudiante"

        );

        const datos = crearElemento(

            "div",

            "",

            "datos-estudiante"

        );

        datos.append(

            crearElemento(

                "strong",

                "Hola, " + estudiante.nombre

            )

        );

        datos.append(

            crearElemento(

                "small",

                estudiante.nombreCarrera +
                " · Periodo " +
                estudiante.periodo

            )

        );

        /* MOSTRAR MATRÍCULA PARCIAL */

        const matricula = estudiante.matricula;

        const matriculaVisible =
            matricula.length > 4

                ? "••••" + matricula.slice(-4)

                : "••••";

        datos.append(

            crearElemento(

                "small",

                "Matrícula: " + matriculaVisible

            )

        );

        const acciones = crearElemento(

            "div",

            "",

            "acciones-perfil"

        );

        const editar = crearElemento(

            "a",

            "Editar perfil"

        );

        editar.href = "acceso.html?editar=1";

        const salir = crearElemento(

            "button",

            "Cerrar sesión"

        );

        salir.type = "button";

        salir.addEventListener(
            "click",
            cerrar
        );

        acciones.append(
            editar,
            salir
        );

        datos.append(acciones);

        perfil.append(
            avatar,
            datos
        );

        encabezado.appendChild(perfil);

    }

    /* PERSONALIZAR FILTROS ACADÉMICOS */

    function aplicarFiltros() {

        const estudiante = obtener();

        if (!estudiante) return;

        if (
            !["libros.html", "articles.html"]
                .includes(paginaActual())
        ) return;

        const carrera = obtenerElemento(
            "carrera"
        );

        const periodo = obtenerElemento(
            "cuatrimestre"
        );

        if (!carrera || !periodo) return;

        const carreraDisponible = Array.from(

            carrera.options

        ).some(

            opcion =>
                opcion.value === estudiante.carrera

        );

        if (!carreraDisponible) return;

        carrera.value = estudiante.carrera;

        carrera.dispatchEvent(

            new Event(
                "change",
                { bubbles: true }
            )

        );

        const periodoDisponible = Array.from(

            periodo.options

        ).some(

            opcion =>
                opcion.value === estudiante.periodo

        );

        if (periodoDisponible) {

            periodo.value = estudiante.periodo;

            periodo.dispatchEvent(

                new Event(
                    "change",
                    { bubbles: true }
                )

            );

        }

    }

    /* INICIAR SISTEMA */

    function iniciar() {

        const anio = obtenerElemento(
            "anioActual"
        );

        if (anio) {

            anio.textContent =
                new Date().getFullYear();

        }

        if (paginaActual() === "acceso.html") {

            configurarAcceso();

            return;

        }

        if (!verificarAcceso()) return;

        mostrarPerfil();

    }

    /* FUNCIONES DISPONIBLES */

    return {

        obtener,

        guardar,

        cerrar,

        verificarAcceso,

        mostrarPerfil,

        aplicarFiltros,

        iniciar

    };

})();

/* INICIALIZACIÓN */

document.addEventListener(

    "DOMContentLoaded",

    SesionUTI.iniciar

);
