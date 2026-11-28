"use strict";

/* BIBLIOTECA DIGITAL UTI */

const CONFIG = {
    minimoLibros: 3,
    catalogo: "catalogo.json",
    asignaturas: "asignaturas.json",
    carreras: "carreras.json"
};

const BASE = {
    recursos: [],
    asignaturas: [],
    carreras: [],
    conectado: false
};

/* UTILIDADES */

const el = id => document.getElementById(id);

const valor = id => el(id)?.value || "";

function normalizar(texto) {
    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function crear(etiqueta, texto, clase) {
    const nodo = document.createElement(etiqueta);
    nodo.textContent = texto ?? "";
    if (clase) nodo.className = clase;
    return nodo;
}

function urlSegura(direccion) {
    try {
        const url = new URL(direccion);
        return url.protocol === "https:" ? url.href : "";
    } catch {
        return "";
    }
}

function publicados() {
    return BASE.recursos.filter(
        r => normalizar(r.estatus) === "publicado"
    );
}

function nombreCarrera(id) {
    return BASE.carreras.find(
        c => c.id === id
    )?.nombre || id;
}

function materiasRecurso(recurso) {
    const ids = Array.isArray(recurso.asignaturas)
        ? recurso.asignaturas
        : [];

    return BASE.asignaturas.filter(
        a => ids.includes(a.id)
    );
}

/* CARGA DE DATOS */

async function cargarJSON(archivo) {

    const respuesta = await fetch(archivo, {
        cache: "no-store"
    });

    if (!respuesta.ok) {
        throw new Error("Error al cargar " + archivo);
    }

    const datos = await respuesta.json();

    if (!Array.isArray(datos)) {
        throw new Error("Formato incorrecto: " + archivo);
    }

    return datos;
}

async function cargarBase() {

    try {

        const [recursos, asignaturas, carreras] =
            await Promise.all([
                cargarJSON(CONFIG.catalogo),
                cargarJSON(CONFIG.asignaturas),
                cargarJSON(CONFIG.carreras)
            ]);

        BASE.recursos = recursos;
        BASE.asignaturas = asignaturas;
        BASE.carreras = carreras;
        BASE.conectado = true;

    } catch (error) {

        BASE.conectado = false;
        console.error(error);

    }
}

/* SELECTORES ACADÉMICOS */

function llenarSelector(id, datos, inicial) {

    const selector = el(id);
    if (!selector) return;

    const anterior = selector.value;

    selector.replaceChildren(
        new Option(inicial, "")
    );

    datos.forEach(dato => {
        selector.add(
            new Option(dato.nombre, dato.id)
        );
    });

    selector.value = anterior;

    if (selector.selectedIndex < 0) {
        selector.selectedIndex = 0;
    }
}

function actualizarPeriodos() {

    const carrera = valor("carrera");

    const periodos = [...new Set(
        BASE.asignaturas
            .filter(a => !carrera || a.carrera === carrera)
            .map(a => String(a.cuatrimestre))
            .filter(Boolean)
    )].sort((a, b) =>
        a.localeCompare(b, "es", { numeric: true })
    );

    llenarSelector(
        "cuatrimestre",
        periodos.map(p => ({
            id: p,
            nombre: p
        })),
        "Todos"
    );
}

function actualizarAsignaturas() {

    const carrera = valor("carrera");
    const periodo = valor("cuatrimestre");

    const materias = BASE.asignaturas.filter(a =>
        (!carrera || a.carrera === carrera) &&
        (!periodo || String(a.cuatrimestre) === periodo)
    );

    llenarSelector(
        "asignatura",
        materias,
        "Todas las asignaturas"
    );
}

function actualizarPeriodosCobertura() {

    const carrera = valor("carreraCobertura");

    const periodos = [...new Set(
        BASE.asignaturas
            .filter(a => !carrera || a.carrera === carrera)
            .map(a => String(a.cuatrimestre))
    )].sort((a, b) =>
        a.localeCompare(b, "es", { numeric: true })
    );

    llenarSelector(
        "periodoCobertura",
        periodos.map(p => ({
            id: p,
            nombre: p
        })),
        "Todos"
    );
}

function configurarSelectores() {

    llenarSelector(
        "carrera",
        BASE.carreras,
        "Todas las carreras"
    );

    llenarSelector(
        "carreraCobertura",
        BASE.carreras,
        "Todas las carreras"
    );

    actualizarPeriodos();
    actualizarAsignaturas();
    actualizarPeriodosCobertura();

    const anio = el("anio");

    if (anio) {

        const anios = [...new Set(
            publicados()
                .map(r => Number(r.anio))
                .filter(n => Number.isInteger(n) && n > 0)
        )].sort((a, b) => b - a);

        anios.forEach(n => {
            anio.add(new Option(n, n));
        });
    }

    el("carrera")?.addEventListener("change", () => {
        actualizarPeriodos();
        actualizarAsignaturas();
    });

    el("cuatrimestre")?.addEventListener(
        "change",
        actualizarAsignaturas
    );

    el("carreraCobertura")?.addEventListener(
        "change",
        actualizarPeriodosCobertura
    );
}

/* MOTOR DE BÚSQUEDA INTERNA */

function buscar(filtros = {}) {

    const palabras = normalizar(filtros.busqueda)
        .split(/\s+/)
        .filter(Boolean);

    const resultados = publicados().filter(r => {

        if (
            filtros.tipo &&
            normalizar(r.tipo) !== normalizar(filtros.tipo)
        ) return false;

        if (
            filtros.idioma &&
            r.idioma !== filtros.idioma
        ) return false;

        if (
            filtros.anio &&
            String(r.anio) !== String(filtros.anio)
        ) return false;

        if (
            filtros.autor &&
            !normalizar(r.autor).includes(
                normalizar(filtros.autor)
            )
        ) return false;

        const materias = materiasRecurso(r);

        if (
            filtros.carrera ||
            filtros.cuatrimestre ||
            filtros.asignatura
        ) {

            const coincide = materias.some(a =>

                (!filtros.carrera ||
                    a.carrera === filtros.carrera) &&

                (!filtros.cuatrimestre ||
                    String(a.cuatrimestre) ===
                    String(filtros.cuatrimestre)) &&

                (!filtros.asignatura ||
                    a.id === filtros.asignatura)

            );

            if (!coincide) return false;

        }

        const contenido = normalizar([
            r.titulo,
            r.autor,
            r.isbn,
            r.doi,
            r.editorial,
            r.revista,
            r.descripcion,
            r.tema,
            r.palabrasClave,
            ...materias.map(a => a.nombre)
        ].join(" "));

        return palabras.every(
            p => contenido.includes(p)
        );

    });

    if (filtros.orden === "recientes") {

        resultados.sort(
            (a, b) => Number(b.anio || 0) -
                      Number(a.anio || 0)
        );

    } else if (filtros.orden === "autor") {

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

function filtrosActuales() {

    return {
        carrera: valor("carrera"),
        cuatrimestre: valor("cuatrimestre"),
        asignatura: valor("asignatura"),
        busqueda: valor("busqueda") || valor("tema"),
        autor: valor("autor"),
        idioma: valor("idioma"),
        anio: valor("anio"),
        orden: valor("orden")
    };
}

/* REFERENCIAS BIBLIOGRÁFICAS */

function referencia(r) {

    if (r.referenciaAPA) return r.referenciaAPA;

    const autor = r.autor || "";
    const anio = r.anio || "s. f.";
    const titulo = r.titulo || "";
    const fuente = r.editorial || r.revista || "";

    return `${autor} (${anio}). ${titulo}. ${fuente}`;
}

async function copiarReferencia(texto) {

    try {

        await navigator.clipboard.writeText(texto);
        alert("Referencia copiada correctamente.");

    } catch {

        window.prompt("Copia la referencia:", texto);

    }
}

/* ENLACES INDIVIDUALES DE RECURSOS */

function enlace(texto, direccion) {

    const url = urlSegura(direccion);

    if (!url) return null;

    const a = crear("a", texto, "boton");

    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    return a;
}

/* FICHAS BIBLIOGRÁFICAS */

function tarjetaRecurso(r) {

    const libro = normalizar(r.tipo) === "libro";

    const tarjeta = crear(
        "article",
        "",
        libro ? "libro" : "articulo"
    );

    if (libro) {

        const cubierta = crear(
            "div",
            r.titulo || "Libro digital",
            "portada-generica"
        );

        const portada = urlSegura(r.portada);

        if (portada) {

            const imagen = document.createElement("img");

            imagen.src = portada;
            imagen.alt = r.titulo || "Portada";
            imagen.className = "portada";
            imagen.loading = "lazy";

            imagen.addEventListener(
                "error",
                () => imagen.replaceWith(cubierta)
            );

            tarjeta.append(imagen);

        } else {

            tarjeta.append(cubierta);

        }
    }

    tarjeta.append(
        crear("h3", r.titulo || "Sin título")
    );

    tarjeta.append(
        crear("p", "Autor: " + (r.autor || "No registrado"))
    );

    tarjeta.append(
        crear("p", "Año: " + (r.anio || "Sin fecha"))
    );

    if (r.editorial || r.revista) {

        tarjeta.append(
            crear("p", r.editorial || r.revista)
        );

    }

    if (r.isbn) {
        tarjeta.append(crear("p", "ISBN: " + r.isbn));
    }

    if (r.doi) {
        tarjeta.append(crear("p", "DOI: " + r.doi));
    }

    if (r.descripcion) {
        tarjeta.append(crear("p", r.descripcion));
    }

    if (r.accesoAbierto === true) {

        tarjeta.append(
            crear(
                "span",
                "Acceso abierto",
                "etiqueta acceso-abierto"
            )
        );

    }

    const acciones = crear("div", "", "acciones");

    const lectura = enlace(
        libro ? "LEER LIBRO" : "LEER ARTÍCULO",
        r.urlLectura
    );

    if (lectura) acciones.append(lectura);

    if (r.descargaAutorizada === true) {

        const descarga = enlace(
            "DESCARGAR",
            r.urlDescarga
        );

        if (descarga) acciones.append(descarga);

    }

    const boton = crear(
        "button",
        r.referenciaAPA
            ? "COPIAR APA"
            : "COPIAR REFERENCIA PRELIMINAR",
        "boton-secundario"
    );

    boton.type = "button";

    boton.addEventListener(
        "click",
        () => copiarReferencia(referencia(r))
    );

    acciones.append(boton);

    tarjeta.append(acciones);

    return tarjeta;
}

/* ESTADOS DEL CATÁLOGO */

function mensaje(contenedor, titulo, texto) {

    if (!contenedor) return;

    const cuadro = crear("div", "", "estado-catalogo");

    cuadro.append(
        crear("h3", titulo),
        crear("p", texto)
    );

    contenedor.replaceChildren(cuadro);
}

function mostrarResultados(id, registros, contador) {

    const contenedor = el(id);

    if (!contenedor) return;

    if (!BASE.conectado) {

        mensaje(
            contenedor,
            "Catálogo no disponible",
            "La conexión con los datos institucionales todavía no está disponible."
        );

        if (el(contador)) {
            el(contador).textContent = "Sin conexión";
        }

        return;
    }

    if (el(contador)) {

        el(contador).textContent =
            `${registros.length} recursos encontrados`;

    }

    if (!registros.length) {

        mensaje(
            contenedor,
            "Sin resultados",
            BASE.recursos.length
                ? "No se encontraron recursos con los filtros seleccionados."
                : "El catálogo institucional está pendiente de incorporar recursos."
        );

        return;
    }

    contenedor.replaceChildren();

    const libros = registros.filter(
        r => normalizar(r.tipo) === "libro"
    );

    const articulos = registros.filter(
        r => normalizar(r.tipo) === "articulo"
    );

    if (id === "resultadosGenerales") {

        if (libros.length) {

            contenedor.append(
                crear("h3", "Libros digitales", "titulo-seccion")
            );

            const cuadricula = crear("div", "", "catalogo");

            libros.forEach(r => {
                cuadricula.append(tarjetaRecurso(r));
            });

            contenedor.append(cuadricula);

        }

        if (articulos.length) {

            contenedor.append(
                crear("h3", "Artículos científicos", "titulo-seccion")
            );

            articulos.forEach(r => {
                contenedor.append(tarjetaRecurso(r));
            });

        }

    } else {

        registros.forEach(r => {
            contenedor.append(tarjetaRecurso(r));
        });

    }
}

/* CONSULTAS DE CADA PÁGINA */

function consultarLibros() {

    mostrarResultados(
        "catalogo",
        buscar({
            ...filtrosActuales(),
            tipo: "LIBRO"
        }),
        "contador"
    );
}

function consultarArticulos() {

    mostrarResultados(
        "resultados",
        buscar({
            ...filtrosActuales(),
            tipo: "ARTICULO"
        }),
        "contador"
    );
}

function consultarGeneral() {

    el("panelResultadosGenerales").hidden = false;

    mostrarResultados(
        "resultadosGenerales",
        buscar({
            busqueda: valor("busquedaGeneral"),
            tipo: valor("tipoGeneral")
        }),
        "contadorGeneral"
    );
}

/* COBERTURA BIBLIOGRÁFICA */

function calcularCobertura() {

    const recursos = publicados();

    return BASE.asignaturas.map(a => {

        const relacionados = recursos.filter(r =>
            Array.isArray(r.asignaturas) &&
            r.asignaturas.includes(a.id)
        );

        const librosValidos = relacionados.filter(r =>

            normalizar(r.tipo) === "libro" &&

            r.accesoAbierto === true &&

            r.textoCompleto === true &&

            r.accesoVerificado === true &&

            Boolean(urlSegura(r.urlLectura))

        );

        const libros = new Set(
            librosValidos.map(r =>
                normalizar(r.isbn).replace(/[-\s]/g, "") ||
                normalizar(r.titulo + " " + r.autor)
            )
        ).size;

        const articulos = relacionados.filter(r =>
            normalizar(r.tipo) === "articulo"
        ).length;

        const nivel =
            libros >= CONFIG.minimoLibros ? "COMPLETA" :
            libros === 2 ? "PARCIAL" :
            libros === 1 ? "INSUFICIENTE" :
            "SIN_COBERTURA";

        return {
            carrera: a.carrera,
            cuatrimestre: a.cuatrimestre,
            asignatura: a.nombre,
            libros,
            articulos,
            nivel
        };
    });
}

function coberturaFiltrada() {

    return calcularCobertura().filter(r =>

        (!valor("carreraCobertura") ||
            r.carrera === valor("carreraCobertura")) &&

        (!valor("periodoCobertura") ||
            String(r.cuatrimestre) ===
            valor("periodoCobertura")) &&

        (!valor("nivelCobertura") ||
            r.nivel === valor("nivelCobertura"))

    );
}

/* TABLAS ADMINISTRATIVAS */

function filaTabla(tabla, valores) {

    const fila = document.createElement("tr");

    valores.forEach(v => {
        fila.append(crear("td", v));
    });

    tabla.append(fila);

    return fila;
}

function tablaVacia(tabla, columnas, texto) {

    tabla.replaceChildren();

    const fila = document.createElement("tr");
    const celda = crear("td", texto);

    celda.colSpan = columnas;
    celda.style.textAlign = "center";
    celda.style.padding = "30px";

    fila.append(celda);
    tabla.append(fila);
}

function consultarCatalogoAdmin() {

    const tabla = el("tablaCatalogo");

    if (!tabla) return;

    if (!BASE.conectado) {

        tablaVacia(tabla, 7, "Catálogo no disponible.");
        return;

    }

    const resultados = buscar({
        ...filtrosActuales(),
        tipo: valor("tipoRecurso")
    });

    tabla.replaceChildren();

    if (!resultados.length) {

        tablaVacia(tabla, 7, "No hay registros publicados.");
        return;

    }

    resultados.forEach(r => {

        filaTabla(tabla, [
            r.id || "",
            r.tipo || "",
            r.titulo || "",
            r.autor || "",
            r.anio || "",
            materiasRecurso(r)
                .map(a => a.nombre)
                .join(", "),
            r.estatus || ""
        ]);

    });
}

function mostrarCobertura() {

    const tabla = el("tablaCobertura");

    if (!tabla) return;

    if (!BASE.conectado) {

        tablaVacia(tabla, 6, "Datos no disponibles.");
        return;

    }

    const cobertura = coberturaFiltrada();

    tabla.replaceChildren();

    if (!cobertura.length) {

        tablaVacia(
            tabla,
            6,
            "No existen asignaturas para los filtros seleccionados."
        );

        return;

    }

    const colores = {
        COMPLETA: "cobertura-verde",
        PARCIAL: "cobertura-amarilla",
        INSUFICIENTE: "cobertura-naranja",
        SIN_COBERTURA: "cobertura-roja"
    };

    cobertura.forEach(r => {

        const fila = filaTabla(tabla, [
            nombreCarrera(r.carrera),
            r.cuatrimestre,
            r.asignatura,
            r.libros,
            r.articulos,
            r.nivel.replaceAll("_", " ")
        ]);

        fila.lastElementChild.className =
            colores[r.nivel];

    });
}

/* INDICADORES ADMINISTRATIVOS */

function actualizarIndicadores() {

    if (!BASE.conectado) return;

    const recursos = publicados();
    const cobertura = calcularCobertura();

    const datos = {
        totalLibros: recursos.filter(
            r => normalizar(r.tipo) === "libro"
        ).length,

        totalArticulos: recursos.filter(
            r => normalizar(r.tipo) === "articulo"
        ).length,

        totalCarreras: BASE.carreras.length,

        totalCobertura: cobertura.length
            ? Math.round(
                cobertura.filter(
                    r => r.nivel === "COMPLETA"
                ).length * 100 / cobertura.length
            ) + "%"
            : "—"
    };

    Object.entries(datos).forEach(([id, dato]) => {

        if (el(id)) el(id).textContent = dato;

    });

    if (el("estadoCatalogo")) {

        el("estadoCatalogo").textContent = "CARGADO";
        el("estadoCatalogo").className = "estado-activo";

    }

    if (el("btnExportar")) {
        el("btnExportar").disabled = false;
    }

    if (el("btnExportarCobertura")) {
        el("btnExportarCobertura").disabled = false;
    }
}

/* EXPORTACIÓN COMPATIBLE CON EXCEL */

function campoCSV(valor) {

    let texto = String(valor ?? "");

    if (/^[\s]*[=+\-@\t\r\n]/.test(texto)) {
        texto = "'" + texto;
    }

    return '"' + texto.replaceAll('"', '""') + '"';
}

function descargarCSV(nombre, filas) {

    const contenido = "\uFEFF" +
        filas.map(fila =>
            fila.map(campoCSV).join(",")
        ).join("\r\n");

    const archivo = new Blob(
        [contenido],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(archivo);

    const a = document.createElement("a");

    a.href = url;
    a.download = nombre;

    document.body.append(a);
    a.click();
    a.remove();

    setTimeout(
        () => URL.revokeObjectURL(url),
        1000
    );
}

function exportarCatalogo() {

    if (!BASE.conectado) return;

    const filas = [[
        "FOLIO",
        "TIPO",
        "TITULO",
        "AUTOR",
        "AÑO",
        "ISBN",
        "DOI",
        "ESTATUS",
        "ENLACE"
    ]];

    publicados().forEach(r => {

        filas.push([
            r.id,
            r.tipo,
            r.titulo,
            r.autor,
            r.anio,
            r.isbn,
            r.doi,
            r.estatus,
            r.urlLectura
        ]);

    });

    descargarCSV("CATALOGO_BIBLIOTECA_UTI.csv", filas);
}

function exportarCobertura() {

    if (!BASE.conectado) return;

    const filas = [[
        "CARRERA",
        "PERIODO",
        "ASIGNATURA",
        "LIBROS VERIFICADOS",
        "ARTICULOS",
        "COBERTURA"
    ]];

    coberturaFiltrada().forEach(r => {

        filas.push([
            nombreCarrera(r.carrera),
            r.cuatrimestre,
            r.asignatura,
            r.libros,
            r.articulos,
            r.nivel
        ]);

    });

    descargarCSV("COBERTURA_BIBLIOGRAFICA_UTI.csv", filas);
}

/* EVENTOS */

function conectarFormulario(id, consulta) {

    const formulario = el(id);

    if (!formulario) return;

    formulario.addEventListener("submit", evento => {

        evento.preventDefault();
        consulta();

    });

    formulario.addEventListener("reset", () => {

        setTimeout(() => {

            actualizarPeriodos();
            actualizarAsignaturas();
            consulta();

        }, 0);

    });
}

/* INICIAR BIBLIOTECA */

async function iniciar() {

    if (el("anioActual")) {

        el("anioActual").textContent =
            new Date().getFullYear();

    }

    await cargarBase();

    configurarSelectores();

    conectarFormulario(
        "formularioGeneral",
        consultarGeneral
    );

    conectarFormulario(
        "formularioLibros",
        consultarLibros
    );

    conectarFormulario(
        "formularioArticulos",
        consultarArticulos
    );

    conectarFormulario(
        "formularioCatalogo",
        consultarCatalogoAdmin
    );

    el("btnConsultarCobertura")?.addEventListener(
        "click",
        mostrarCobertura
    );

    el("btnExportar")?.addEventListener(
        "click",
        exportarCatalogo
    );

    el("btnExportarCobertura")?.addEventListener(
        "click",
        exportarCobertura
    );

    const consulta =
        new URLSearchParams(location.search).get("q");

    if (consulta && el("busqueda")) {
        el("busqueda").value = consulta;
    }

    if (el("catalogo")) consultarLibros();

    if (el("resultados")) consultarArticulos();

    if (el("tablaCatalogo")) consultarCatalogoAdmin();

    if (el("tablaCobertura")) mostrarCobertura();

    actualizarIndicadores();

    console.info("Biblioteca Digital UTI inicializada");
}

document.addEventListener("DOMContentLoaded", iniciar);
