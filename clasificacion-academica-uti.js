/* Biblioteca Digital UTI | Clasificación académica múltiple v1.0
 * Componente compartido por libros e investigaciones.
 * Conserva el Set de identificadores de asignaturas; no sube documentos ni modifica permisos.
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text != null) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  const button = (text, handler, label) => {
    const b = el('button', text, 'uti-clas-btn');
    b.type = 'button'; b.onclick = handler;
    if (label) b.setAttribute('aria-label', label);
    return b;
  };
  function fill(select, entries, placeholder, value = '') {
    select.replaceChildren(new Option(placeholder, ''));
    for (const [id, label] of entries) select.add(new Option(label, id));
    select.value = String(value);
  }
  function installStyles() {
    if ($('uti-clas-styles')) return;
    const s = el('style'); s.id = 'uti-clas-styles';
    s.textContent = `
      #asignadas.uti-clas-list {display:block; margin:12px 0; width:100%}
      .uti-clas-table {width:100%;border-collapse:collapse;font-size:14px;color:#12365b}
      .uti-clas-table th,.uti-clas-table td {padding:10px;border-bottom:1px solid #dbe4ee;text-align:left;vertical-align:middle}
      .uti-clas-table th {background:#eef3f8;font-weight:650}
      .uti-clas-table td:last-child {min-width:140px}
      .uti-clas-table select {width:100%;min-width:120px}
      .uti-clas-scroll {overflow-x:auto;width:100%}
      .uti-clas-btn {padding:7px 10px;border:1px solid #b8cadd;border-radius:7px;background:#fff;color:#12365b;cursor:pointer;margin:2px;font:inherit}
      .uti-clas-btn:hover {background:#edf3f9}
      .uti-clas-btn:focus-visible {outline:3px solid #c6a15b}
      .uti-clas-new {border:1px dashed #b8cadd;border-radius:10px;padding:14px;margin:12px 0;grid-template-columns:repeat(3,minmax(0,1fr))!important}
      .uti-clas-new .ac-full {grid-column:auto!important}
      .uti-clas-notice {font-size:13px;color:#805b18;min-height:1.2em;margin:6px 0}
      @media(max-width:760px){.uti-clas-new {grid-template-columns:1fr!important}}
    `;
    document.head.append(s);
  }
  function pintar({ asignadas, materias, carreras, ocupado, reiniciar }) {
    installStyles();
    const cont = $('asignadas'), info = $('asig-info'), add = $('agregar');
    const career = $('carrera'), term = $('cuatrimestre'), subject = $('materia');
    const grid = career.closest('.ac-grid');
    if (!cont || !info || !add || !grid || !subject || !term) throw Error('No se encontró el formulario de clasificación UTI.');
    // Reubica los selectores originales debajo de las relaciones ya agregadas.
    if (!grid.classList.contains('uti-clas-new')) {
      grid.before(cont); grid.classList.add('uti-clas-new');
      const note = el('p', '', 'uti-clas-notice'); note.id = 'uti-clas-notice';
      note.setAttribute('role', 'status'); add.after(note);
    }
    cont.classList.add('uti-clas-list');
    const notice = t => { $('uti-clas-notice').textContent = t; };
    const redraw = () => pintar({asignadas,materias,carreras,ocupado,reiniciar});
    const careerName = id => carreras.find(c => String(c.id) === String(id))?.nombre || id;
    const find = id => materias.find(m => String(m.id) === String(id));
    const byCareer = c => materias.filter(m => String(m.carrera) === c);
    cont.replaceChildren(); notice('');
    info.textContent = `${asignadas.size} asignatura(s) vinculada(s).`;
    if (asignadas.size) {
      const wrap = el('div', null, 'uti-clas-scroll');
      const table = el('table', null, 'uti-clas-table');
      table.setAttribute('aria-label', 'Asignaturas vinculadas');
      const head = el('thead'), hr = el('tr'), body = el('tbody');
      for (const title of ['Carrera','Cuatrimestre','Asignatura','Acciones']) {const th=el('th',title);th.scope='col';hr.append(th);}
      head.append(hr);table.append(head,body);wrap.append(table);cont.append(wrap);
      for (const id of asignadas) {
        const m = find(id), row = el('tr'), c1 = el('td'), c2 = el('td'), c3 = el('td'), actions = el('td');
        c1.textContent = m ? careerName(m.carrera) : 'No disponible';
        c2.textContent = m ? String(m.cuatrimestre) + '°' : '—';
        c3.textContent = m ? `${m.nombre} · ${id}` : `Asignatura no encontrada · ${id}`;
        const remove = button('Quitar', () => {if (ocupado()) return; asignadas.delete(id); redraw();}, `Quitar ${m?.nombre || id}`);
        const edit = button('Cambiar', () => {
          if (ocupado() || cont.querySelector('[data-uti-editando]')) return;
          row.dataset.utiEditando = '1';
          const cs = el('select'), qs = el('select'), ms = el('select');
          cs.setAttribute('aria-label','Carrera de la vinculación');qs.setAttribute('aria-label','Cuatrimestre de la vinculación');ms.setAttribute('aria-label','Asignatura de la vinculación');
          // La edición pendiente debe resolverse antes de guardar el formulario.
          ms.setCustomValidity('Aplica o cancela el cambio de asignatura antes de guardar.');
          fill(cs,carreras.map(c=>[String(c.id),c.nombre]),'Seleccionar carrera',m?.carrera);
          function loadSubjects(value='') {fill(ms,byCareer(cs.value).filter(x=>String(x.cuatrimestre)===qs.value).map(x=>[String(x.id),`${x.nombre} (${x.id})`]),'Seleccionar asignatura',value);}
          function loadTerms(value='',selected='') {const terms=[...new Set(byCareer(cs.value).map(x=>String(x.cuatrimestre)))].sort((a,b)=>Number(a)-Number(b));fill(qs,terms.map(x=>[x,x]),'Seleccionar cuatrimestre',value);loadSubjects(selected);}
          cs.onchange=()=>loadTerms();qs.onchange=()=>loadSubjects();loadTerms(m?.cuatrimestre,m?.id);
          c1.replaceChildren(cs);c2.replaceChildren(qs);c3.replaceChildren(ms);
          actions.replaceChildren(button('Aplicar',()=>{
            if(ocupado())return;
            const next=ms.value;
            if(!next || !find(next)){notice('Selecciona una asignatura válida.');return;}
            if(next!==String(id)&&asignadas.has(next)){notice('Esa asignatura ya está vinculada.');return;}
            if(next!==String(id)){asignadas.delete(id);asignadas.add(next);} redraw();notice('Vinculación actualizada. Guarda el recurso para confirmar.');
          }),button('Cancelar',()=>{if(!ocupado())redraw();}));
          // Impedir que otra acción descarte accidentalmente una edición pendiente.
          for (const b of cont.querySelectorAll('button')) if (!actions.contains(b)) b.disabled=true;
          add.disabled=true;cs.focus();
        },`Cambiar ${m?.nombre || id}`);
        actions.append(edit,remove);row.append(c1,c2,c3,actions);body.append(row);
      }
    } else {cont.append(el('p','Aún no hay asignaturas vinculadas.','ac-muted'));}
    add.disabled=ocupado();
    add.onclick=()=>{
      if(ocupado()||cont.querySelector('[data-uti-editando]'))return;
      const id=subject.value, m=find(id);
      if(!id||!m||String(m.carrera)!==career.value||String(m.cuatrimestre)!==term.value){notice('Selecciona carrera, cuatrimestre y asignatura.');return;}
      if(asignadas.has(id)){notice('Esta asignatura ya está vinculada.');return;}
      asignadas.add(id);career.value='';reiniciar();redraw();notice('Asignatura agregada. Puedes vincular otra.');career.focus();
    };
  }
  window.UTI_CLASIFICACION = Object.freeze({pintar});
})();
