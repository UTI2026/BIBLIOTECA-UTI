/* ==================================================
   BIBLIOTECA DIGITAL UTI
   UNIVERSIDAD TECNOLÓGICA INTERNACIONAL
   MOTOR DE BÚSQUEDA Y GESTIÓN BIBLIOGRÁFICA
   ================================================== */

"use strict";

/* CONFIGURACIÓN GENERAL */

const CONFIG_UTI = {

    nombre: "Biblioteca Digital UTI",

    version: "1.0.0",

    minimoLibros: 3,

    api: "",

    archivoCatalogo: "catalogo.json",

    archivoAsignaturas: "asignaturas.json",

    archivoCarreras: "carreras.json"

};

/* PROGRAMAS EDUCATIVOS */

const CARRERAS_UTI = [

    { id: "ADM", nombre: "Administración" },

    { id: "DER", nombre: "Derecho" },

    { id: "CC", nombre: "Criminología y Criminalística" },

    { id: "PSI", nombre: "Psicología" },

    { id: "PED", nombre: "Pedagogía" },

    { id: "IND", nombre: "Ingeniería Industrial" },

    { id: "SIS", nombre: "Sistemas Computacionales" },

    { id: "MER", nombre: "Mercadotecnia" },

    { id: "FYCP", nombre: "Finanzas y Contaduría Pública" },

    { id: "BACH", nombre: "Bachillerato" },

    { id: "MED", nombre: "Maestría en Educación" }

];

/* BASE DE DATOS TEMPORAL */

const BASE_UTI = {

    recursos: [],

    asignaturas: [],

    carreras: CARRERAS_UTI,

    conectado: false

};

/* FUNCIONES GENERALES */

function elemento(id) {

    return document.getElementById(id);

}

function valor(id) {

    return elemento(id)?.value || "";

}

function normalizar(texto) {

    return String(texto ?? "")

        .normalize("NFD")

        .replace(/[\u0300-\u036f]/g, "")

        .toLowerCase()

        .trim();

}

function escapar(texto) {

    const div = document.createElement("div");

    div.textContent = String(texto ?? "");

    return div.innerHTML;

}

function urlSegura(direccion) {

    try {

        const url = new URL(direccion);

        if (url.protocol === "https:") {

            return url.href;

        }

    } catch (error) {

        return "";

    }

    return "";

}

/* CARGA DE ARCHIVOS JSON */

async function cargarJSON(archivo) {

    const respuesta = await fetch(archivo, {

        cache: "no-store"

    });

    if (!respuesta.ok) {

        throw new Error(
            "No fue posible cargar " + archivo
        );

    }

    const datos = await respuesta.json();

    if (!Array.isArray(datos)) {

        throw new Error("Formato de catálogo incorrecto");

    }

    return datos;

}

/* CARGAR CATÁLOGO INSTITUCIONAL */

async function cargarBaseUTI() {

    try {

        const [recursos, asignaturas] = await Promise.all([

            cargarJSON(CONFIG_UTI.archivoCatalogo),

            cargarJSON(CONFIG_UTI.archivoAsignaturas)

        ]);

        BASE_UTI.recursos = recursos;

        BASE_UTI.asignaturas = asignaturas;

        BASE_UTI.conectado = true;

        console.info("Catálogo UTI conectado");

    } catch (error) {

        BASE_UTI.conectado = false;

        console.warn(

            "Catálogo institucional pendiente:",

            error.message

        );

    }

}

/* OBTENER NOMBRE DE CARRERA */

function nombreCarrera(id) {

    const carrera = BASE_UTI.carreras.find(

        item => item.id === id

    );

    return carrera ? carrera.nombre : id;

}

/* OBTENER NOMBRE DE ASIGNATURA */

function nombreAsignatura(id) {

    const asignatura = BASE_UTI.asignaturas.find(

        item => item.id === id

    );

    return asignatura ? asignatura.nombre : id;

}

/* LLENAR SELECTORES */

function llenarSelector(id, datos, textoInicial) {

    const selector = elemento(id);

    if (!selector) return;

    const anterior = selector.value;

    selector.replaceChildren(

        new Option(textoInicial, "")

    );

    datos.forEach(item => {

        selector.add(

            new Option(item.nombre, item.id)

        );

    });

    selector.value = anterior;

    if (selector.selectedIndex < 0) {

        selector.selectedIndex = 0;

    }

}

/* FILTROS DEPENDIENTES */

function actualizarAsignaturas() {

    const carrera = valor("carrera");

    const periodo = valor("cuatrimestre");

    const asignaturas = BASE_UTI.asignaturas.filter(item => {

        return (

            (!carrera || item.carrera === carrera)

            &&

            (!periodo ||
                String(item.cuatrimestre) === periodo)

        );

    });

    llenarSelector(

        "asignatura",

        asignaturas,

        "Todas las asignaturas"

    );

}

/* OBTENER RECURSOS PUBLICADOS */

function recursosPublicados() {

    return BASE_UTI.recursos.filter(

        item => normalizar(item.estatus) === "publicado"

    );

}

/* MOTOR DE BÚSQUEDA INTERNA */

function buscarRecursos(filtros = {}) {

    const consulta = normalizar(filtros.busqueda);

    const palabras = consulta.split(/\s+/).filter(Boolean);

    return recursosPublicados().filter(item => {

        if (

            filtros.tipo &&

            normalizar(item.tipo) !== normalizar(filtros.tipo)

        ) return false;

        if (filtros.idioma &&

            item.idioma !== filtros.idioma

        ) return false;

        if (filtros.anio &&

            String(item.anio) !== String(filtros.anio)

        ) return false;

        if (filtros.autor &&

            !normalizar(item.autor).includes(

                normalizar(filtros.autor)

            )

        ) return false;

        const asignaciones = Array.isArray(item.asignaturas)

            ? item.asignaturas

            : [];

        const materias = BASE_UTI.asignaturas.filter(

            materia => asignaciones.includes(materia.id)

        );

        if (

            filtros.carrera ||

            filtros.cuatrimestre ||

            filtros.asignatura

        ) {

            const coincideMateria = materias.some(materia =>

                (!filtros.carrera ||

                    materia.carrera === filtros.carrera)

                &&

                (!filtros.cuatrimestre ||

                    String(materia.cuatrimestre) ===
                    String(filtros.cuatrimestre))

                &&

                (!filtros.asignatura ||

                    materia.id === filtros.asignatura)

            );

            if (!coincideMateria) return false;

        }

        const contenido = normalizar([

            item.titulo,

            item.autor,

            item.editorial,

            item.revista,

            item.isbn,

            item.doi,

            item.tema,

            item.descripcion,

            item.palabrasClave,

            ...materias.map(materia => materia.nombre)

        ].join(" "));

        return palabras.every(

            palabra => contenido.includes(palabra)

        );

    });

}

/* ORDENAR RESULTADOS */

function ordenarRecursos(recursos, orden) {

    const resultados = [...recursos];

    if (orden === "recientes") {

        resultados.sort(

            (a, b) => Number(b.anio || 0) -

                      Number(a.anio || 0)

        );

    } else if (orden === "autor") {

        resultados.sort(

            (a, b) => String(a.autor || "")

                .localeCompare(String(b.autor || ""), "es")

        );

    } else {

        resultados.sort(

            (a, b) => String(a.titulo || "")

                .localeCompare(String(b.titulo || ""), "es")

        );

    }

    return resultados;

}

/* REFERENCIA BIBLIOGRÁFICA */

function referenciaAPA(item) {

    if (item.referenciaAPA) {

        return item.referenciaAPA;

    }

    const autor = item.autor || "";

    const anio = item.anio || "s. f.";

    const titulo = item.titulo || "";

    const fuente = item.editorial || item.revista || "";

    return `${autor} (${anio}). ${titulo}. ${fuente}.`;

}

/* COPIAR REFERENCIA */

async function copiarReferencia(texto) {

    try {

        await navigator.clipboard.writeText(texto);

        alert("Referencia bibliográfica copiada.");

    } catch (error) {

        window.prompt(

            "Copia la referencia bibliográfica:",

            texto

        );

    }

}

/* CREAR BOTÓN DE ACCESO */

function crearAcceso(texto, direccion) {

    const url = urlSegura(direccion);

    if (!url) return null;

    const enlace = document.createElement("a");

    enlace.className = "boton";

    enlace.textContent = texto;

    enlace.href = url;

    enlace.target = "_blank";

    enlace.rel = "noopener noreferrer";

    return enlace;

}

/* CREAR TARJETA DE LIBRO */

function crearTarjetaLibro(item) {

    const tarjeta = document.createElement("article");

    tarjeta.className = "libro";

    const portada = urlSegura(item.portada);

    if (portada) {

        const imagen = document.createElement("img");

        imagen.src = portada;

        imagen.alt = item.titulo || "Portada del libro";

        imagen.className = "portada";

        imagen.loading = "lazy";

        imagen.addEventListener("error", () => {

            imagen.remove();

        });

        tarjeta.appendChild(imagen);

    } else {

        const cubierta = document.createElement("div");

        cubierta.className = "portada-generica";

        cubierta.textContent = item.titulo || "Libro digital";

        tarjeta.appendChild(cubierta);

    }

    const titulo = document.createElement("h3");

    titulo.textContent = item.titulo || "Sin título";

    tarjeta.appendChild(titulo);

    const autor = document.createElement("p");

    autor.textContent = "Autor: " + (item.autor || "No registrado");

    tarjeta.appendChild(autor);

    const anio = document.createElement("p");

    anio.textContent = "Año: " + (item.anio || "Sin fecha");

    tarjeta.appendChild(anio);

    const editorial = document.createElement("p");

    editorial.textContent = item.editorial || "";

    tarjeta.appendChild(editorial);

    if (item.isbn) {

        const isbn = document.createElement("p");

        isbn.textContent = "ISBN: " + item.isbn;

        tarjeta.appendChild(isbn);

    }

    if (item.accesoAbierto === true) {

        const etiqueta = document.createElement("span");

        etiqueta.className = "etiqueta acceso-abierto";

        etiqueta.textContent = "Acceso abierto";

        tarjeta.appendChild(etiqueta);

    }

    const acciones = document.createElement("div");

    acciones.className = "acciones";

    const lectura = crearAcceso(

        "LEER LIBRO",

        item.urlLectura

    );

    if (lectura) acciones.appendChild(lectura);

    if (item.descargaAutorizada === true) {

        const descarga = crearAcceso(

            "DESCARGAR",

            item.urlDescarga

        );

        if (descarga) acciones.appendChild(descarga);

    }

    const apa = document.createElement("button");

    apa.type = "button";

    apa.className = "boton-secundario";

    apa.textContent = "COPIAR REFERENCIA";

    apa.addEventListener("click", () => {

        copiarReferencia(referenciaAPA(item));

    });

    acciones.appendChild(apa);

    tarjeta.appendChild(acciones);

    return tarjeta;

}

/* MOSTRAR MENSAJES */

function mostrarMensaje(contenedor, titulo, mensaje) {

    if (!contenedor) return;

    const cuadro = document.createElement("div");

    cuadro.className = "estado-catalogo";

    const encabezado = document.createElement("h3");

    encabezado.textContent = titulo;

    const descripcion = document.createElement("p");

    descripcion.textContent = mensaje;

    cuadro.append(encabezado, descripcion);

    contenedor.replaceChildren(cuadro);

}

/* MOSTRAR LIBROS */

function mostrarLibros(libros) {

    const contenedor = elemento("catalogo");

    if (!contenedor) return;

    contenedor.replaceChildren();

    if (elemento("contador")) {

        elemento("contador").textContent =

            `${libros.length} libros encontrados`;

    }

    if (!BASE_UTI.conectado) {

        mostrarMensaje(

            contenedor,

            "Catálogo en preparación",

            "La base bibliográfica todavía no está disponible."

        );

        elemento("contador").textContent =

            "Catálogo pendiente";

        return;

    }

    if (!libros.length) {

        mostrarMensaje(

            contenedor,

            "Sin resultados",

            "No se encontraron libros con los filtros seleccionados."

        );

        return;

    }

    const fragmento = document.createDocumentFragment();

    libros.forEach(item => {

        fragmento.appendChild(

            crearTarjetaLibro(item)

        );

    });

    contenedor.appendChild(fragmento);

}

/* CONSULTAR LIBROS */

function consultarLibros() {

    const resultados = buscarRecursos({

        tipo: "LIBRO",

        carrera: valor("carrera"),

        cuatrimestre: valor("cuatrimestre"),

        asignatura: valor("asignatura"),

        busqueda: valor("busqueda"),

        idioma: valor("idioma"),

        anio: valor("anio")

    });

    mostrarLibros(

        ordenarRecursos(resultados, valor("orden"))

    );

}

/* CREAR TARJETA DE ARTÍCULO */

function crearTarjetaArticulo(item) {

    const tarjeta = document.createElement("article");

    tarjeta.className = "articulo";

    const titulo = document.createElement("h3");

    titulo.textContent = item.titulo || "Sin título";

    const autor = document.createElement("p");

    autor.textContent = [

        item.autor,

        item.anio,

        item.revista

    ].filter(Boolean).join(" · ");

    const descripcion = document.createElement("p");

    descripcion.textContent = item.descripcion || "";

    tarjeta.append(titulo, autor, descripcion);

    if (item.doi) {

        const doi = document.createElement("p");

        doi.textContent = "DOI: " + item.doi;

        tarjeta.appendChild(doi);

    }

    const acciones = document.createElement("div");

    acciones.className = "acciones";

    const lectura = crearAcceso(

        "LEER ARTÍCULO",

        item.urlLectura

    );

    if (lectura) acciones.appendChild(lectura);

    if (item.descargaAutorizada === true) {

        const descarga = crearAcceso(

            "DESCARGAR PDF",

            item.urlDescarga

        );

        if (descarga) acciones.appendChild(descarga);

    }

    const apa = document.createElement("button");

    apa.type = "button";

    apa.className = "boton-secundario";

    apa.textContent = "COPIAR REFERENCIA";

    apa.addEventListener("click", () => {

        copiarReferencia(referenciaAPA(item));

    });

    acciones.appendChild(apa);

    tarjeta.appendChild(acciones);

    return tarjeta;

}

/* MOSTRAR ARTÍCULOS */

function consultarArticulos() {

    const contenedor = elemento("resultados");

    if (!contenedor) return;

    const resultados = buscarRecursos({

        tipo: "ARTICULO",

        carrera: valor("carrera"),

        cuatrimestre: valor("cuatrimestre"),

        asignatura: valor("asignatura"),

        busqueda: valor("tema"),

        autor: valor("autor"),

        idioma: valor("idioma"),

        anio: valor("anio")

    });

    contenedor.replaceChildren();

    if (!BASE_UTI.conectado) {

        mostrarMensaje(

            contenedor,

            "Catálogo en preparación",

            "La base institucional todavía no está disponible."

        );

        elemento("contador").textContent =

            "Catálogo pendiente";

        return;

    }

    elemento("contador").textContent =

        `${resultados.length} artículos encontrados`;

    if (!resultados.length) {

        mostrarMensaje(

            contenedor,

            "Sin resultados",

            "No se encontraron publicaciones con los filtros seleccionados."

        );

        return;

    }

    resultados.forEach(item => {

        contenedor.appendChild(

            crearTarjetaArticulo(item)

        );

    });

}

/* CALCULAR COBERTURA BIBLIOGRÁFICA */

function calcularCobertura() {

    const recursos = recursosPublicados();

    return BASE_UTI.asignaturas.map(materia => {

        const relacionados = recursos.filter(item =>

            Array.isArray(item.asignaturas) &&

            item.asignaturas.includes(materia.id)

        );

        const librosValidos = relacionados.filter(item =>

            normalizar(item.tipo) === "libro" &&

            item.accesoAbierto === true &&

            item.textoCompleto === true &&

            item.accesoVerificado === true &&

            Boolean(urlSegura(item.urlLectura))

        );

        const librosUnicos = new Set(

            librosValidos.map(item =>

                item.isbn || item.id || item.urlLectura

            )

        );

        const libros = librosUnicos.size;

        const articulos = relacionados.filter(item =>

            normalizar(item.tipo) === "articulo"

        ).length;

        let nivel;

        if (libros >= CONFIG_UTI.minimoLibros) {

            nivel = "COMPLETA";

        } else if (libros === 2) {

            nivel = "PARCIAL";

        } else if (libros === 1) {

            nivel = "INSUFICIENTE";

        } else {

            nivel = "SIN_COBERTURA";

        }

        return {

            carrera: materia.carrera,

            cuatrimestre: materia.cuatrimestre,

            asignatura: materia.nombre,

            libros,

            articulos,

            nivel

        };

    });

}

/* MOSTRAR INDICADORES ADMINISTRATIVOS */

function actualizarIndicadores() {

    if (!BASE_UTI.conectado) return;

    const recursos = recursosPublicados();

    const libros = recursos.filter(

        item => normalizar(item.tipo) === "libro"

    ).length;

    const articulos = recursos.filter(

        item => normalizar(item.tipo) === "articulo"

    ).length;

    const cobertura = calcularCobertura();

    const completas = cobertura.filter(

        item => item.nivel === "COMPLETA"

    ).length;

    const porcentaje = cobertura.length

        ? Math.round(completas * 100 / cobertura.length)

        : null;

    if (elemento("totalLibros")) {

        elemento("totalLibros").textContent = libros;

    }

    if (elemento("totalArticulos")) {

        elemento("totalArticulos").textContent = articulos;

    }

    if (elemento("totalCarreras")) {

        elemento("totalCarreras").textContent =

            BASE_UTI.carreras.length;

    }

    if (elemento("totalCobertura")) {

        elemento("totalCobertura").textContent =

            porcentaje === null ? "—" : porcentaje + "%";

    }

}

/* ELIMINAR BUSCADORES EXTERNOS */

function configurarBusquedaInterna() {

    document.querySelectorAll(

        ".busqueda-externa, .fuentes"

    ).forEach(seccion => {

        seccion.remove();

    });

    document.querySelectorAll(

        "main section"

    ).forEach(seccion => {

        const titulo = seccion.querySelector("h2");

        if (!titulo) return;

        const texto = normalizar(titulo.textContent);

        if (

            texto.includes("amplia tu busqueda bibliografica") ||

            texto.includes("repositorios y fuentes cientificas")

        ) {

            seccion.remove();

        }

    });

}

/* CONFIGURACIÓN DE EVENTOS */

function configurarEventos() {

    elemento("carrera")?.addEventListener(

        "change",

        actualizarAsignaturas

    );

    elemento("cuatrimestre")?.addEventListener(

        "change",

        actualizarAsignaturas

    );

    elemento("formularioLibros")?.addEventListener(

        "submit",

        evento => {

            evento.preventDefault();

            consultarLibros();

        }

    );

    elemento("formularioArticulos")?.addEventListener(

        "submit",

        evento => {

            evento.preventDefault();

            consultarArticulos();

        }

    );

    const formularios = [

        "formularioLibros",

        "formularioArticulos"

    ];

    formularios.forEach(id => {

        elemento(id)?.addEventListener("reset", () => {

            setTimeout(() => {

                actualizarAsignaturas();

                if (id === "formularioLibros") {

                    consultarLibros();

                } else {

                    consultarArticulos();

                }

            }, 0);

        });

    });

}

/* INICIALIZACIÓN GENERAL */

async function iniciarBibliotecaUTI() {

    configurarBusquedaInterna();

    configurarEventos();

    await cargarBaseUTI();

    actualizarAsignaturas();

    actualizarIndicadores();

    const parametros = new URLSearchParams(

        window.location.search

    );

    const consulta = parametros.get("q");

    if (consulta && elemento("busqueda")) {

        elemento("busqueda").value = consulta;

    }

    if (elemento("catalogo")) {

        consultarLibros();

    }

    if (elemento("formularioArticulos")) {

        consultarArticulos();

    }

    console.info(

        "Biblioteca Digital UTI",

        CONFIG_UTI.version

    );

}

/* INICIAR SISTEMA */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        iniciarBibliotecaUTI

    );

} else {

    iniciarBibliotecaUTI();

}
