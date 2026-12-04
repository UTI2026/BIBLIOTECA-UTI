// Biblioteca Digital UTI | Presentación de acciones de usuarios 1.0
// Solo apariencia: no crea acciones, no modifica permisos ni llama a Supabase.
(() => {
    'use strict';
    if (document.body.dataset.modulo !== 'usuarios.html') return;
    const contenedor = document.getElementById('gestion-cuentas');
    if (!contenedor || !window.UTI_ICONOS) return;
    const estilo = document.createElement('style');
    estilo.textContent = `
    #gestion-cuentas .uti-accion-visual {display:inline-flex!important;align-items:center;justify-content:center;gap:7px;min-height:38px;border-radius:8px;font-weight:700;white-space:nowrap}
    #gestion-cuentas .uti-accion-visual svg {flex-shrink:0;vertical-align:middle}
    #gestion-cuentas .mod-actions .uti-accion-visual {padding:7px 11px!important;font-size:12px!important;border:1px solid #c9d9e8!important;background:#edf4fb!important;color:#12365b!important}
    #gestion-cuentas .mod-actions .uti-accion-visual.rojo {background:#fff1f2!important;color:#a11e2c!important;border-color:#fecdd3!important}
    #gestion-cuentas .mod-actions .uti-accion-visual.ambar {background:#fff7e6!important;color:#92400e!important;border-color:#f4d49a!important}
    #gestion-cuentas .mod-actions .uti-accion-visual.verde {background:#ecfdf3!important;color:#166534!important;border-color:#bbf7d0!important}
    #gestion-cuentas .uti-accion-visual:focus-visible {outline:3px solid #c6a15b;outline-offset:2px}
    #gestion-cuentas .uti-accion-visual:disabled {opacity:.5;cursor:not-allowed}
    #gestion-cuentas [hidden] {display:none!important}
    `;
    document.head.append(estilo);
    const definiciones = {
        'nuevo usuario': ['agregar',''],
        'actualizar registros': ['actualizar',''],
        'limpiar búsqueda': ['cerrar',''],
        'autorizar': ['verificar','verde'],
        'desactivar': ['seguridad','ambar'],
        'reactivar': ['verificar','verde'],
        'asignar perfil': ['usuarios',''],
        'editar usuario': ['editar',''],
        'eliminar usuario': ['eliminar','rojo'],
        'suspender usuario': ['seguridad','ambar'],
        'reactivar usuario': ['verificar','verde'],
        'crear usuario': ['guardar',''],
        'registrar otro usuario': ['agregar',''],
        'reenviar activación': ['correo',''],
        'cerrar formulario': ['cerrar','']
    };
    function decorar(b) {
        const texto = b.textContent.trim().replace(/^\+\s*/, '').replace(/\s+/g,' ');
        const def = definiciones[texto.toLowerCase()];
        const anterior = b.querySelector(':scope > [data-uti-accion-icono]');
        if (!def) { if (anterior) anterior.remove(); b.classList.remove('uti-accion-visual','rojo','ambar','verde'); return; }
        if (anterior?.dataset.utiAccionIcono === def[0]) return;
        anterior?.remove();
        b.classList.remove('rojo','ambar','verde');
        b.classList.add('uti-accion-visual');
        if (def[1]) b.classList.add(def[1]);
        const i = document.createElement('span');
        i.dataset.utiAccionIcono = def[0];
        i.setAttribute('aria-hidden','true');
        window.UTI_ICONOS.insertar(i,def[0],{tamanio:17});
        b.prepend(i);
    }
    function procesar(nodo) {
        if (!(nodo instanceof Element)) return;
        if (nodo.matches('button')) decorar(nodo);
        nodo.querySelectorAll('button').forEach(decorar);
    }
    procesar(contenedor);
    const observador = new MutationObserver(cambios => {
        for (const cambio of cambios) {
            if (cambio.target instanceof Element && cambio.target.matches('button')) decorar(cambio.target);
            for (const nodo of cambio.addedNodes) procesar(nodo);
        }
    });
    observador.observe(contenedor,{childList:true,subtree:true});
})();
