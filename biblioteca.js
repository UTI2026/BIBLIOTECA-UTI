/* ==================================================
   BIBLIOTECA DIGITAL UTI
   MOTOR BIBLIOGRÁFICO Y MÓDULOS COMPARTIDOS
   VERSIÓN 4.1
   ================================================== */

(() => {

'use strict';

const $ = id => document.getElementById(id);

const mod = document.body.dataset.modulo;

let perfil;
let recursos = [];
let carreras = [];
let materias = [];


/* ==================================================
   FUNCIONES GENERALES
   ================================================== */

const norm = v => String(v ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();


const node = (tag, text = '', cls = '') => {

    const n = document.createElement(tag);

    n.textContent = text;
    n.className = cls;

    return n;

};


const val = id => $(id)?.value || '';


const match = (r, q) => norm(q)
    .split(/\s+/)
    .every(x => norm(r).includes(x));


function msg(t, kind = 'info') {

    const n = $('mensaje');

    n.textContent = t;

    n.className =
        'uti-mensaje uti-mensaje-' + kind;

    n.hidden = false;

}


function btn(t, fn, cls = '') {

    const b = node(
        'button',
        t,
        'uti-boton ' + cls
    );

    b.type = 'button';

    b.onclick = async () => {

        b.disabled = true;

        try {

            await fn();

        } catch (e) {

            msg(
                e.message || 'Operación no disponible',
                'error'
            );

        } finally {

            b.disabled = false;

        }

    };

    return b;

}


function row(t, values) {

    const r = node('tr');

    for (const v of values) {

        const c = node('td');

        if (v instanceof Node) {

            c.append(v);

        } else {

            c.textContent = v ?? '—';

        }

        r.append(c);

    }

    t.append(r);

}


function empty(t, n, text = 'Sin registros disponibles') {

    const r = node('tr');

    const c = node('td', text);

    c.colSpan = n;

    r.append(c);

    t.append(r);

}


function date(v) {

    return v
        ? new Date(v).toLocaleString('es-MX')
        : '—';

}


function safe(v) {

    try {

        const u = new URL(v);

        return u.protocol === 'https:'
            ? u.href
            : null;

    } catch {

        return null;

    }

}


/* ==================================================
   CARGA DEL CATÁLOGO
   ================================================== */

async function json(n) {

    const r = await fetch(n, {

        cache: 'no-store'

    });

    if (!r.ok) {

        throw Error('No se pudo cargar ' + n);

    }

    const d = await r.json();

    if (!Array.isArray(d)) {

        throw Error('Formato inválido: ' + n);

    }

    return d;

}


async function loadCatalog() {

    [carreras, materias] = await Promise.all([
        json('carreras.json'),
        json('asignaturas.json')
    ]);

    const registros = [];

    for (let inicio = 0; ; inicio += 500) {

        const { data, error } = await UTI_DB
            .from('recursos_bibliograficos_uti')
            .select('*')
            .eq('estatus', 'publicado')
            .order('id')
            .range(inicio, inicio + 499);

        if (error) {
            throw new Error(error.message);
        }

        registros.push(...data);

        if (data.length < 500) break;
    }

    recursos = registros;
}

    [recursos, carreras, materias] =

        await Promise.all(

            [
                'catalogo.json',
                'carreras.json',
                'asignaturas.json'
            ].map(json)

        );

    recursos = recursos.filter(

        r => norm(r.estatus) === 'publicado'

    );

}


/* ==================================================
   CONEXIÓN CON SUPABASE
   ================================================== */

async function records(table, own = false) {

    let all = [];

    for (let start = 0; ; start += 500) {

        let q = UTI_DB
            .from(table)
            .select('*')
            .order('id')
            .range(start, start + 499);

        if (own) {

            q = q.eq('usuario_id', perfil.id);

        }

        const { data, error } = await q;

        if (error) {

            throw Error(error.message);

        }

        all.push(...data);

        if (data.length < 500) {

            return all;

        }

    }

}


async function write(table, values) {

    const { error } = await UTI_DB
        .from(table)
        .insert(values);

    if (error) {

        throw Error(error.message);

    }

}


async function rpc(name, args) {

    const { error } = await UTI_DB.rpc(
        name,
        args
    );

    if (error) {

        throw Error(error.message);

    }

}


/* ==================================================
   FILTROS ACADÉMICOS
   ================================================== */

function options(id, items) {

    const s = $(id);

    const old = s.value;

    s.replaceChildren(

        new Option('Todos', ''),

        ...items.map(
            x => new Option(x[1], x[0])
        )

    );

    s.value = old;

    if (s.selectedIndex < 0) {

        s.selectedIndex = 0;

    }

}


function related(r) {

    return materias.filter(

        m => Array.isArray(r.asignaturas) &&
             r.asignaturas.includes(m.id)

    );

}


function selectFilters() {

    options(

        'carrera',

        carreras.map(c => [c.id, c.nombre])

    );


    const update = () => {

        let a = materias.filter(

            m => !val('carrera') ||
                 m.carrera === val('carrera')

        );


        options(

            'periodo',

            [...new Set(

                a.map(m => String(m.cuatrimestre))

            )]

            .sort((a, b) => Number(a) - Number(b))

            .map(x => [x, x])

        );


        options(

            'materia',

            a.filter(

                m => !val('periodo') ||
                     String(m.cuatrimestre) === val('periodo')

            )

            .map(m => [m.id, m.nombre])

        );

    };


    update();

    return update;

}


function filtered(type) {

    return recursos.filter(r =>

        (!type || norm(r.tipo) === type)

        &&

        match(

            [
                r.titulo,
                r.autor,
                r.isbn,
                r.doi,
                r.tema,
                r.descripcion,
                r.palabrasClave,

                ...related(r).map(m => m.nombre)

            ].join(' '),

            val('buscar')

        )

        &&

        (

            (
                !val('carrera') &&
                !val('periodo') &&
                !val('materia')
            )

            ||

            related(r).some(m =>

                (
                    !val('carrera') ||
                    m.carrera === val('carrera')
                )

                &&

                (
                    !val('periodo') ||
                    String(m.cuatrimestre) === val('periodo')
                )

                &&

                (
                    !val('materia') ||
                    m.id === val('materia')
                )

            )

        )

    );

}


/* ==================================================
   CONSULTA Y DESCARGA DE RECURSOS
   ================================================== */

function openResource(r, download = false) {

    const u = safe(

        download
            ? r.urlDescarga
            : r.urlLectura

    );

    if (!u) return;


    window.open(

        u,

        '_blank',

        'noopener,noreferrer'

    );


    const data = {

        usuario_id: perfil.id,

        libro_id: String(r.id),

        titulo_libro: r.titulo || 'Sin título'

    };


    if (!download) {

        data.autor = r.autor || null;

        data.categoria = r.tipo || null;

    }


    write(

        download
            ? 'descargas'
            : 'consultas',

        data

    ).catch(() =>

        msg(

            'Se solicitó abrir el recurso, pero no se pudo registrar la actividad.',

            'alerta'

        )

    );

}


/* ==================================================
   TARJETAS BIBLIOGRÁFICAS
   ================================================== */

function card(r) {

    const a = node(

        'article',

        '',

        'uti-tarjeta mod-card'

    );


    const u = safe(r.portada);


    if (u) {

        const img = node(

            'img',

            '',

            'mod-cover'

        );

        img.src = u;

        img.alt = 'Portada';

        img.loading = 'lazy';

        img.onerror = () => img.remove();

        a.append(img);

    }


    a.append(

        node('h3', r.titulo || 'Sin título'),

        node(

            'p',

            [
                r.autor,
                r.anio,
                r.editorial || r.revista

            ].filter(Boolean).join(' · ')

        ),

        node('p', r.descripcion || '')

    );


    const actions = node(

        'div',

        '',

        'mod-actions'

    );


    if (safe(r.urlLectura)) {

        actions.append(

            btn(

                'Consultar',

                () => openResource(r)

            )

        );

    }


    if (

        r.descargaAutorizada === true &&

        safe(r.urlDescarga)

    ) {

        actions.append(

            btn(

                'Descargar',

                () => openResource(r, true),

                'uti-boton-secundario'

            )

        );

    }


    if (r.id != null) {

        actions.append(

            btn(

                'Guardar favorito',

                async () => {

                    try {

                        await write('favoritos', {

                            usuario_id: perfil.id,

                            libro_id: String(r.id),

                            titulo_libro:
                                r.titulo || 'Sin título'

                        });

                        msg(

                            'Favorito guardado',

                            'correcto'

                        );

                    } catch (e) {

                        msg(

                            'No se pudo guardar. Comprueba si ya existe.',

                            'alerta'

                        );

                    }

                },

                'uti-boton-secundario'

            )

        );

    }


    actions.append(

        btn(

            'Copiar referencia',

            async () => {

                await navigator.clipboard.writeText(

                    r.referenciaAPA ||

                    `${r.autor || ''} (${r.anio || 's. f.'}). ${r.titulo || ''}. ${r.editorial || r.revista || ''}`

                );

                msg(

                    'Referencia copiada',

                    'correcto'

                );

            },

            'uti-boton-secundario'

        )

    );


    a.append(actions);

    return a;

}


function showCards(list) {

    const el = $('resultados');

    el.replaceChildren(

        ...list.map(card)

    );


    if (!list.length) {

        el.append(

            node(

                'p',

                recursos.length

                    ? 'Sin coincidencias'

                    : 'Catálogo aún sin recursos publicados',

                'uti-vacio'

            )

        );

    }


    if ($('contador')) {

        $('contador').textContent =

            list.length + ' recursos encontrados';

    }

}


/* ==================================================
   BUSCADORES
   ================================================== */

function bindSearch(fn) {

    $('buscar')?.addEventListener(

        'input',

        fn

    );

}


function bindCatalog(fn) {

    const update = selectFilters();


    for (const id of [

        'carrera',

        'periodo',

        'materia'

    ]) {

        $(id).addEventListener(

            'change',

            () => {

                update();

                fn();

            }

        );

    }


    bindSearch(fn);


    const q = new URLSearchParams(

        location.search

    ).get('q');


    if (q) {

        $('buscar').value = q;

    }


    fn();

}


/* ==================================================
   INDICADORES INSTITUCIONALES
   ================================================== */

function kpi(label, value) {

    const e = node(

        'article',

        '',

        'uti-kpi'

    );


    e.append(

        node(

            'div',

            label,

            'uti-kpi-etiqueta'

        ),

        node(

            'div',

            String(value),

            'uti-kpi-valor'

        )

    );


    $('kpis').append(e);

}


/* ==================================================
   EXPORTACIÓN DE INFORMACIÓN A CSV
   ================================================== */

function csv(name, rows) {

    const quote = v => {

        let s = String(v ?? '');

        if (/^\s*[=+\-@\t\r\n]/.test(s)) {

            s = "'" + s;

        }

        return '"' +

            s.replaceAll('"', '""') +

            '"';

    };


    const u = URL.createObjectURL(

        new Blob(

            [

                '\uFEFF' +

                rows.map(

                    r => r.map(quote).join(',')

                ).join('\r\n')

            ],

            {

                type: 'text/csv;charset=utf-8'

            }

        )

    );


    const a = node('a');

    a.href = u;

    a.download = name;

    a.click();


    setTimeout(

        () => URL.revokeObjectURL(u),

        1000

    );

}


/* ==================================================
   COBERTURA BIBLIOGRÁFICA
   ================================================== */

function coverage() {

    return materias.map(m => {

        const rr = recursos.filter(

            r => related(r).some(

                a => a.id === m.id

            )

        );


        const count = new Set(

            rr.filter(r =>

                norm(r.tipo) === 'libro' &&

                r.accesoAbierto === true &&

                r.textoCompleto === true &&

                r.accesoVerificado === true &&

                safe(r.urlLectura)

            )

            .map(r =>

                norm(r.isbn).replace(/[-\s]/g, '') ||

                norm(r.titulo + ' ' + r.autor)

            )

        ).size;


        return [

            carreras.find(

                c => c.id === m.carrera

            )?.nombre || m.carrera,

            m.cuatrimestre,

            m.nombre,

            count,

            rr.filter(

                r => norm(r.tipo) === 'articulo'

            ).length,

            count >= 3

                ? 'Completa'

                : count === 2

                    ? 'Parcial'

                    : count === 1

                        ? 'Insuficiente'

                        : 'Sin cobertura'

        ];

    });

}


/* ==================================================
   PANEL ADMINISTRATIVO
   ================================================== */

async function admin() {

    await loadCatalog();


    const cov = coverage();


    kpi(

        'Libros publicados',

        recursos.filter(

            r => norm(r.tipo) === 'libro'

        ).length

    );


    kpi(

        'Artículos',

        recursos.filter(

            r => norm(r.tipo) === 'articulo'

        ).length

    );


    kpi(

        'Programas',

        carreras.length

    );


    kpi(

        'Cobertura completa',

        cov.length

            ? Math.round(

                cov.filter(r => r[3] >= 3).length

                * 100 / cov.length

            ) + '%'

            : '—'

    );


    const list = () => {

        const t = $('filas');

        t.replaceChildren();


        const data = filtered();


        for (const r of data) {

            row(t, [

                r.id,

                r.tipo,

                r.titulo,

                r.autor,

                r.anio,

                related(r).map(

                    m => m.nombre

                ).join(', ')

            ]);

        }


        if (!data.length) {

            empty(t, 6);

        }

    };


    bindCatalog(list);


    const t = node(

        'table',

        '',

        'uti-tabla'

    );


    const h = node('thead');

    const b = node('tbody');


    row(h, [

        'Carrera',

        'Periodo',

        'Asignatura',

        'Libros',

        'Artículos',

        'Cobertura'

    ]);


    t.append(h, b);

    $('cobertura').append(t);


    for (const r of cov) {

        row(b, r);


        const c = b.lastElementChild.lastElementChild;


        c.className =

            'uti-estado ' +

            (

                r[3] >= 3

                    ? 'uti-estado-activo'

                    : r[3] === 2

                        ? 'uti-estado-pendiente'

                        : 'uti-estado-inactivo'

            );

    }


    $('exportar').onclick = () =>

        csv(

            'CATALOGO_UTI.csv',

            [

                [

                    'Folio',

                    'Tipo',

                    'Título',

                    'Autor',

                    'Año'

                ],

                ...filtered().map(r => [

                    r.id,

                    r.tipo,

                    r.titulo,

                    r.autor,

                    r.anio

                ])

            ]

        );


    $('exportar-cobertura').onclick = () =>

        csv(

            'COBERTURA_UTI.csv',

            [

                [

                    'Carrera',

                    'Periodo',

                    'Asignatura',

                    'Libros',

                    'Artículos',

                    'Cobertura'

                ],

                ...cov

            ]

        );

}


/* ==================================================
   ADMINISTRACIÓN DE USUARIOS
   ================================================== */

async function users() {

    let data = await records('usuarios');


    if (perfil.rol !== 'superadministrador') {

        data = data.filter(r =>

            r.campus === perfil.campus &&

            ['estudiante', 'docente'].includes(r.rol)

        );

    }


    const render = () => {

        const t = $('filas');

        t.replaceChildren();


        for (const r of data.filter(r =>

            match(

                [

                    r.nombre_completo,

                    r.correo,

                    r.matricula,

                    r.campus,

                    r.rol

                ].join(' '),

                val('buscar')

            )

        )) {


            const a = node(

                'div',

                '',

                'mod-actions'

            );


            if (

                r.id !== perfil.id &&

                ![

                    'superadministrador',

                    'administrador'

                ].includes(r.rol)

                &&

                !r.activo

            ) {


                a.append(

                    btn(

                        'Autorizar',

                        async () => {

                            if (!confirm(

                                '¿Confirmas que verificaste la identidad y los datos institucionales?'

                            )) return;


                            await rpc(

                                'autorizar_usuario',

                                {

                                    p_usuario_id: r.id

                                }

                            );


                            location.reload();

                        }

                    )

                );

            }


            if (

                r.id !== perfil.id &&

                r.rol !== 'superadministrador' &&

                (

                    perfil.rol === 'superadministrador' ||

                    r.rol !== 'administrador'

                )

            ) {


                if (

                    r.activo ||

                    r.estado_solicitud === 'desactivado'

                ) {


                    a.append(

                        btn(

                            r.activo

                                ? 'Desactivar'

                                : 'Reactivar',

                            async () => {

                                if (!confirm(

                                    '¿Confirmar cambio de estado?'

                                )) return;


                                await rpc(

                                    'cambiar_estado_usuario',

                                    {

                                        p_usuario_id: r.id,

                                        p_activo: !r.activo

                                    }

                                );


                                location.reload();

                            },

                            'uti-boton-secundario'

                        )

                    );

                }


                if (

                    perfil.rol === 'superadministrador' &&

                    r.activo

                ) {


                    const s = node(

                        'select',

                        '',

                        'uti-select'

                    );


                    for (const x of [

                        'estudiante',

                        'docente',

                        'administrador'

                    ]) {

                        s.add(new Option(x, x));

                    }


                    s.value = r.rol;


                    a.append(

                        s,

                        btn(

                            'Asignar perfil',

                            async () => {

                                if (!confirm(

                                    '¿Confirmar cambio de perfil?'

                                )) return;


                                await rpc(

                                    'asignar_rol_usuario',

                                    {

                                        p_usuario_id: r.id,

                                        p_rol: s.value

                                    }

                                );


                                location.reload();

                            }

                        )

                    );

                }

            }


            row(t, [

                r.nombre_completo,

                r.correo,

                r.campus,

                r.matricula || r.numero_empleado,

                r.rol +

                (

                    r.tipo_solicitado &&

                    r.tipo_solicitado !== r.rol

                        ? ' / solicita ' + r.tipo_solicitado

                        : ''

                ),

                r.activo

                    ? 'Activo'

                    : r.estado_solicitud || 'Pendiente',

                a

            ]);

        }


        if (!t.children.length) {

            empty(t, 7);

        }

    };


    bindSearch(render);

    render();

}


/* ==================================================
   PERFIL PERSONAL
   ================================================== */

function profile() {

    for (const [label, key] of [

        ['Nombre', 'nombre_completo'],

        ['Correo', 'correo'],

        ['Matrícula', 'matricula'],

        ['Carrera', 'carrera'],

        ['Campus', 'campus'],

        ['Modalidad', 'modalidad'],

        ['Cuatrimestre', 'cuatrimestre'],

        ['Perfil', 'rol'],

        ['Número de empleado', 'numero_empleado'],

        ['Área académica', 'area_academica']

    ]) {


        const d = node(

            'div',

            '',

            'uti-campo'

        );


        d.append(

            node('label', label),

            node('p', perfil[key] || '—')

        );


        $('perfil').append(d);

    }

}


/* ==================================================
   HISTORIAL DE CONSULTAS Y DESCARGAS
   ================================================== */

async function history() {

    const render = async () => {

        const kind = val('tipo');

        const data = await records(kind, true);

        const t = $('filas');


        t.replaceChildren();


        for (const r of data

            .sort((a, b) =>

                String(

                    b.fecha_consulta || b.fecha_descarga

                ).localeCompare(

                    String(

                        a.fecha_consulta || a.fecha_descarga

                    )

                )

            )

            .filter(r =>

                match(

                    r.titulo_libro + ' ' + (r.autor || ''),

                    val('buscar')

                )

            )

        ) {


            const a = node(

                'a',

                'Buscar recurso',

                'uti-boton uti-boton-secundario'

            );


            a.href =

                (

                    norm(r.categoria) === 'articulo'

                        ? 'articulos.html'

                        : 'libros.html'

                )

                +

                '?q=' +

                encodeURIComponent(r.titulo_libro || '');


            row(t, [

                date(

                    r.fecha_consulta ||

                    r.fecha_descarga

                ),

                r.titulo_libro,

                r.autor,

                a

            ]);

        }


        if (!t.children.length) {

            empty(t, 4);

        }

    };


    $('tipo').onchange = () =>

        render().catch(

            e => msg(e.message, 'error')

        );


    bindSearch(() =>

        render().catch(

            e => msg(e.message, 'error')

        )

    );


    await render();

}


/* ==================================================
   RECURSOS FAVORITOS
   ================================================== */

async function favorites() {

    await loadCatalog();


    const data = await records(

        'favoritos',

        true

    );


    const render = () => {

        const t = $('resultados');

        t.replaceChildren();


        for (const f of data.filter(f =>

            match(

                f.titulo_libro,

                val('buscar')

            )

        )) {


            const r = recursos.find(r =>

                String(r.id) === String(f.libro_id)

            );


            const a = r

                ? card(r)

                : node(

                    'article',

                    f.titulo_libro || 'Recurso no disponible',

                    'uti-tarjeta'

                );


            a.append(

                btn(

                    'Quitar favorito',

                    async () => {


                        const { error } = await UTI_DB

                            .from('favoritos')

                            .delete()

                            .eq('usuario_id', perfil.id)

                            .eq('libro_id', f.libro_id);


                        if (error) {

                            throw Error(error.message);

                        }


                        location.reload();

                    },

                    'uti-boton-rojo'

                )

            );


            t.append(a);

        }


        if (!t.children.length) {

            t.append(

                node(

                    'p',

                    'Sin favoritos',

                    'uti-vacio'

                )

            );

        }

    };


    bindSearch(render);

    render();

}


/* ==================================================
   ESTADÍSTICAS INSTITUCIONALES
   ================================================== */

async function stats() {

    const [u, a, c, d] = await Promise.all(

        [

            'usuarios',

            'accesos',

            'consultas',

            'descargas'

        ].map(t => records(t))

    );


    kpi(

        'Usuarios visibles',

        u.length

    );


    kpi(

        'Cuentas activas',

        u.filter(r => r.activo).length

    );


    kpi(

        'Accesos',

        a.length

    );


    kpi(

        'Consultas',

        c.length

    );


    kpi(

        'Descargas iniciadas',

        d.length

    );


    const counts = new Map();


    for (const r of c) {

        const key = r.titulo_libro || 'Sin título';


        counts.set(

            key,

            (counts.get(key) || 0) + 1

        );

    }


    const top = [...counts]

        .sort((a, b) => b[1] - a[1])

        .slice(0, 10);


    for (const [label, n] of top) {


        const bar = node(

            'div',

            '',

            'mod-progress'

        );


        const fill = node('span');


        fill.style.width =

            n / top[0][1] * 100 + '%';


        bar.append(fill);


        $('ranking').append(

            node('p', label + ' · ' + n),

            bar

        );

    }


    if (!top.length) {

        $('ranking').textContent =

            'Sin consultas registradas.';

    }

}


/* ==================================================
   AUDITORÍA DEL SISTEMA
   ================================================== */

async function audit() {

    const data = await records('auditoria');


    const render = () => {

        const t = $('filas');

        t.replaceChildren();


        for (const r of data.slice()

            .sort((a, b) =>

                String(b.fecha).localeCompare(

                    String(a.fecha)

                )

            )

            .filter(r =>

                match(

                    [

                        r.usuario_id,

                        r.accion,

                        r.descripcion

                    ].join(' '),

                    val('buscar')

                )

            )

        ) {


            row(t, [

                date(r.fecha),

                r.usuario_id,

                r.accion,

                r.descripcion

            ]);

        }


        if (!t.children.length) {

            empty(t, 4);

        }

    };


    bindSearch(render);

    render();

}


/* ==================================================
   INICIALIZACIÓN Y SEGURIDAD DE NAVEGACIÓN
   ================================================== */

async function init() {

    if (!mod || !$('carga')) return;


    try {


        perfil = await UTI_ENCABEZADO.iniciar({

            contenedor: 'uti-encabezado',

            roles: document.body.dataset.roles.split(',')

        });


        if (!perfil) return;


        $('aplicacion').hidden = false;

        $('carga').hidden = true;


        const handlers = {

            'administrador.html': admin,

            'usuarios.html': users,

            'perfil.html': profile,

            'historial.html': history,

            'favoritos.html': favorites,

            'estadisticas.html': stats,

            'auditoria.html': audit

        };


        if (

            [

                'libros.html',

                'articulos.html'

            ].includes(mod)

        ) {


            await loadCatalog();


            bindCatalog(() =>

                showCards(

                    filtered(

                        mod === 'libros.html'

                            ? 'libro'

                            : 'articulo'

                    )

                )

            );


        } else {


            await handlers[mod]?.();


        }


    } catch (e) {


        if ($('aplicacion').hidden) {


            $('carga-texto').textContent =

                'No fue posible validar el acceso: ' +

                e.message;


            const s = $('carga').querySelector(

                '.uti-spinner'

            );


            if (s) s.hidden = true;


        } else {


            msg(

                e.message || 'Error al cargar el módulo',

                'error'

            );


        }

    }

}


/* ==================================================
   EJECUTAR SISTEMA
   ================================================== */

if (document.readyState === 'loading') {

    document.addEventListener(

        'DOMContentLoaded',

        init,

        { once: true }

    );

} else {

    init();

}

})();
