// BIBLIOTECA DIGITAL UTI | Gestión de usuarios 1.3
// Sustituye biblioteca.js SOLO en usuarios.html. No cambia permisos del servidor.
(() => {
'use strict';
if (document.body.dataset.modulo !== 'usuarios.html') return;
window.UTI_GESTION_USUARIOS_VERSION = '1.3.1';
console.info('UTI Gestión de usuarios 1.3 | Restablecimiento administrativo integrado');
const $ = id => document.getElementById(id);
const db = window.UTI_DB;
const sedes = ['APAXCO','TLAXCOAPAN','ATOTONILCO'];
const roles = {estudiante:'Estudiante',docente:'Docente',bibliotecario:'Bibliotecario',administrador:'Director',superadministrador:'Superadministrador'};
const columnas = 'id,nombre_completo,correo,campus,matricula,numero_empleado,numero_colaborador,rol,activo,estado_solicitud,fecha_autorizacion,aviso_privacidad,tipo_solicitado,carrera,cuatrimestre,modalidad,generacion,area_academica,observaciones';
let perfil, usuarios=[], adscripciones=[], padron=[], permisos=new Map(), ocupado=false, pagina=0;
const limite=50;
const crear=(t,txt='',cl='')=>{const n=document.createElement(t);n.textContent=txt;n.className=cl;return n;};
const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function msg(t,tipo='info'){const m=$('mensaje');m.textContent=t;m.className='uti-mensaje uti-mensaje-'+tipo;m.hidden=false;}
async function rpc(n,args={}){const {data,error}=await db.rpc(n,args);if(error)throw Error(error.message);return data;}
async function listar(tabla,cols){let out=[];for(let i=0;;i+=500){const {data,error}=await db.from(tabla).select(cols).order('id').range(i,i+499);if(error)throw Error(error.message);out.push(...data);if(data.length<500)return out;}}
async function leerPadron(){let out=[];for(let i=0;;i+=500){const {data,error}=await db.rpc('consultar_padron_gestion_uti').order('matricula').range(i,i+499);if(error)throw Error(error.message);out.push(...data);if(data.length<500)return out;}}
const permitido=(r,c,a)=>permisos.get([r,c,a].join('|'))===true;
async function cargarPermisos(){const tareas=[];for(const r of Object.keys(roles).filter(x=>x!=='superadministrador'))for(const c of sedes)for(const a of ['consultar','editar','suspender','reactivar']){
 if(perfil.rol==='bibliotecario'&&r!=='estudiante')continue;
 if(perfil.rol==='administrador'&&(r==='administrador'||c!==perfil.campus))continue;
 tareas.push([r,c,a]);}
 // La regla del superadministrador ya fue validada por la sesión y se aplica en cada RPC de escritura.
 if(perfil.rol==='superadministrador'){for(const [r,c,a] of tareas)permisos.set([r,c,a].join('|'),true);return;}
 // Grupos pequeños de solicitudes, sin hacer una consulta por cada fila.
 for(let i=0;i<tareas.length;i+=12)await Promise.all(tareas.slice(i,i+12).map(async ([r,c,a])=>{const ok=await rpc('puede_gestionar_perfil_uti',{p_rol_objetivo:r,p_campus:c,p_accion:a});permisos.set([r,c,a].join('|'),ok===true);}));}
const vinculos=u=>adscripciones.filter(x=>x.usuario_id===u.id);
const registro=u=>padron.find(p=>p.matricula===u.matricula&&p.campus===u.campus&&p.vinculado===true);
function sedesVisibles(u){return vinculos(u).filter(v=>permitido(u.rol,v.campus,'consultar'));}
function estado(u,v){if(u.rol==='estudiante'&&registro(u)?.activo===false)return ['Baja en padrón','rojo'];if(v?.activo===false)return ['Baja de campus','rojo'];if(v?.suspendido===true)return ['Suspendido en campus','ambar'];if(u.activo===true&&u.estado_solicitud==='autorizado')return ['Activo','verde'];if(u.rol==='superadministrador'&&u.activo===true)return ['Activo','verde'];if(u.estado_solicitud==='desactivado')return ['Desactivado global','rojo'];return [u.estado_solicitud||'Pendiente','ambar'];}
const css=crear('style');css.textContent=`
#gestion-cuentas .uti-tabla td{padding:12px 10px!important;vertical-align:middle;overflow-wrap:anywhere}
#gestion-cuentas .mod-actions{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-width:0}
#gestion-cuentas .uti-accion-compacta{width:38px;height:38px;min-width:38px;padding:0!important;display:inline-flex;align-items:center;justify-content:center;border:1px solid #c9d9e8;border-radius:8px;background:#edf4fb;color:#12365b;cursor:pointer;font-weight:700}
#gestion-cuentas .uti-accion-compacta svg{width:19px;height:19px}
#gestion-cuentas .uti-accion-compacta.gu-rojo,.gu-estado.rojo{background:#fff1f2;color:#a11e2c;border-color:#fecdd3}
#gestion-cuentas .uti-accion-compacta.gu-ambar,.gu-estado.ambar{background:#fff7e6;color:#92400e;border-color:#f4d49a}
#gestion-cuentas .uti-accion-compacta.gu-verde,.gu-estado.verde{background:#ecfdf3;color:#166534;border-color:#bbf7d0}
#gestion-cuentas .uti-accion-compacta:focus-visible{outline:3px solid #c6a15b;outline-offset:2px}
#gestion-cuentas .uti-accion-compacta:disabled{opacity:.5;cursor:not-allowed}
.gu-estado{display:inline-block;border:1px solid #c9d9e8;border-radius:7px;padding:5px 8px;font-size:12px;font-weight:700}
.gu-campus{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:4px 0}.gu-campus small{min-width:100px;font-weight:600}
#gu-dialogo{width:min(680px,92vw);max-height:88vh;overflow:auto;border:1px solid #c9d9e8;border-top:5px solid #c6a15b;border-radius:14px;padding:24px;color:#12365b;box-shadow:0 12px 50px #0003}
#gu-dialogo::backdrop{background:#081d30a0}#gu-dialogo h2{margin-top:0}#gu-dialogo label{display:block;font-size:13px;font-weight:700;margin:8px 0 5px}#gu-dialogo input,#gu-dialogo select,#gu-dialogo textarea{box-sizing:border-box;width:100%;padding:10px;border:1px solid #bacbdd;border-radius:7px;font:inherit;color:#12365b;background:white}#gu-dialogo input[readonly]{background:#f1f5f9}#gu-dialogo .gu-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}#gu-dialogo .gu-full{grid-column:1/-1}#gu-dialogo .gu-botones{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}#gu-error{color:#991b1b;white-space:pre-wrap}#gu-paginacion{display:flex;align-items:center;gap:12px;justify-content:flex-end;margin-top:16px}@media(max-width:600px){#gu-dialogo .gu-grid{grid-template-columns:1fr}}
`;document.head.append(css);
const dlg=crear('dialog');dlg.id='gu-dialogo';document.body.append(dlg);dlg.addEventListener('cancel',e=>{if(ocupado)e.preventDefault();});
const iconos={llave:'M15.5 3a5.5 5.5 0 0 0-4.7 8.4L3 19v3h3l2-2h3v-3l3.6-3.6A5.5 5.5 0 1 0 15.5 3Z M17 7h.01',editar:'M12 20h9 M16.5 3.5a2.1 2.1 0 0 1 3 3L9 17l-4 1 1-4Z',eliminar:'M3 6h18 M9 6V3h6v3 M5 6l1 15h12l1-15 M10 10v7 M14 10v7',seguridad:'M6 11V7a6 6 0 0 1 12 0v4 M5 11h14v10H5Z M12 15v3',reactivar:'M6 11V7a6 6 0 0 1 11-3 M5 11h14v10H5Z M12 15v3',verificar:'M4 12l5 5L20 6',usuarios:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M4 21v-2a8 8 0 0 1 16 0v2'};
function boton(t,ico,color,fn){const b=crear('button','','uti-accion-compacta'+(color?' gu-'+color:''));b.type='button';b.title=t;b.setAttribute('aria-label',t);const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',iconos[ico]);svg.append(p);b.append(svg);b.onclick=()=>{if(ocupado)return;try{fn();}catch(e){console.error('[UTI Gestión de usuarios]',e);msg('No fue posible abrir la acción: '+(e.message||e),'error');}};return b;}
function botonTexto(t,fn,cl=''){const b=crear('button',t,'uti-boton '+cl);b.type='button';b.onclick=fn;return b;}
function dialogo(t,u){dlg.replaceChildren(crear('h2',t),crear('p',u.nombre_completo+' · '+(roles[u.rol]||u.rol)));const err=crear('p');err.id='gu-error';err.setAttribute('role','alert');dlg.append(err);return err;}
function campo(box,label,key,val='',opts={}){const d=crear('div','',opts.full?'gu-full':'');const l=crear('label',label);l.htmlFor='gu-'+key;const x=crear(opts.options?'select':opts.area?'textarea':'input');x.id='gu-'+key;x.name=key;if(opts.options){for(const v of opts.options)x.add(new Option(v,v));if(val&&!opts.options.includes(val))x.add(new Option(val,val));}else{if(x.tagName==='INPUT'){x.type='text';if(opts.pattern)x.pattern=opts.pattern;}if(opts.max)x.maxLength=opts.max;if(opts.min)x.minLength=opts.min;}x.value=val??'';x.required=!!opts.required;x.readOnly=!!opts.readonly;if(opts.options&&opts.readonly)x.disabled=true;d.append(l,x);box.append(d);return x;}
function formulario(t,u,construir,ejecutar,etiqueta='Guardar cambios'){const err=dialogo(t,u);const f=crear('form'),grid=crear('div','','gu-grid'),foot=crear('div','','gu-botones');const recoger=construir(grid,f);const ok=crear('button',etiqueta,'uti-boton');ok.type='submit';const cancelar=botonTexto('Cancelar',()=>dlg.close(),'uti-boton-secundario');foot.append(ok,cancelar);f.append(grid,foot);dlg.append(f);f.onsubmit=async e=>{e.preventDefault();if(ocupado)return;ocupado=true;ok.disabled=cancelar.disabled=true;err.textContent='Procesando…';try{await ejecutar(recoger());dlg.close();try{await cargar();msg('Operación registrada correctamente.','exito');}catch(x){msg('Operación registrada; no se pudo actualizar la tabla: '+x.message,'error');}}catch(x){err.textContent=x.message||'Operación no confirmada.';}finally{ocupado=false;ok.disabled=cancelar.disabled=false;}};dlg.showModal();}
function editar(u,c){formulario('Editar usuario',u,grid=>{const campos={};campos.nombre_completo=campo(grid,'Nombre completo','nombre_completo',u.nombre_completo,{full:true,required:true,min:5,max:250});campo(grid,'Correo (solo consulta)','correo',u.correo,{readonly:true});campo(grid,'Campus','campus',c,{readonly:true});campo(grid,'Perfil','rol',roles[u.rol],{readonly:true});if(u.rol==='estudiante'){campo(grid,'Matrícula (solo consulta)','matricula',u.matricula,{readonly:true});campos.carrera=campo(grid,'Carrera','carrera',u.carrera,{required:true,max:250});campos.cuatrimestre=campo(grid,'Cuatrimestre','cuatrimestre',u.cuatrimestre,{options:['','1','2','3','4','5','6','7','8','9'],required:true});campos.modalidad=campo(grid,'Modalidad','modalidad',u.modalidad,{options:['','SEMANAL','SABATINA'],required:true});campos.generacion=campo(grid,'Generación','generacion',u.generacion,{max:100});}else{campos.numero_colaborador=campo(grid,'Número de colaborador','numero_colaborador',u.numero_colaborador||u.numero_empleado,{max:100});campos.area_academica=campo(grid,'Área académica','area_academica',u.area_academica,{max:250});}campos.observaciones=campo(grid,'Observaciones','observaciones',u.observaciones,{full:true,area:true});campos.observaciones.maxLength=2000;return()=>Object.fromEntries(Object.entries(campos).map(([k,x])=>[k,x.value.trim()]));},async d=>{if(await rpc('editar_datos_usuario_uti',{p_usuario_id:u.id,p_campus:c,p_datos:d})!==true)throw Error('Edición no confirmada');});}
function movimiento(u,c,accion){const baja=accion==='baja',susp=accion==='suspender';const t=baja?'Dar de baja usuario':susp?'Suspender en campus':'Reactivar en campus';formulario(t,u,grid=>{const nota=crear('p',baja?(u.rol==='estudiante'?'Se dará de baja en el padrón. No se borrará su historial.':perfil.rol==='superadministrador'?'La baja del personal será global. Se conservará la cuenta y su historial.':'Se retirará la adscripción de este campus. Se conservará el historial.'):'El cambio afecta únicamente al campus seleccionado.');nota.className='gu-full';grid.append(nota);campo(grid,'Campus','campus',c,{readonly:true,full:true});const m=campo(grid,'Motivo (obligatorio)','motivo','',{required:true,min:5,max:500,full:true,area:true});m.minLength=5;m.maxLength=500;return()=>m.value.trim();},async motivo=>{if(motivo.length<5)throw Error('Indica un motivo de al menos cinco caracteres');const args={p_usuario_id:u.id,p_campus:c,p_motivo:motivo};const res=baja?await rpc('baja_usuario_uti',args):await rpc('cambiar_suspension_campus_uti',{...args,p_suspendido:susp});if(res!==true)throw Error('Movimiento no confirmado');},t);}
function simple(u,t,nota,fn){formulario(t,u,grid=>{const p=crear('p',nota);p.className='gu-full';grid.append(p);return()=>null;},fn,'Confirmar');}
function cambiarRol(u){formulario('Asignar perfil',u,grid=>{const s=campo(grid,'Nuevo perfil','nuevo_rol',u.rol,{options:['docente','bibliotecario','administrador'],required:true,full:true});grid.append(crear('p','El cambio de perfil es independiente de la edición de datos. Supabase validará las adscripciones.'));return()=>s.value;},async r=>{if(r===u.rol)throw Error('Selecciona un perfil diferente');await rpc('asignar_rol_usuario',{p_usuario_id:u.id,p_rol:r});});}
// Restablecimiento: la interfaz nunca concede permisos ni genera credenciales.
// La Edge Function vuelve a verificar la identidad, el alcance y el interruptor.
async function solicitarReset(accion,u,motivo){
    const r=await db.functions.invoke('restablecer-contrasena-uti',{
        body:{accion,usuario_id:u.id,...(accion==='generar'?{motivo}:{})}
    });
    if(r.error){
        let mensaje='No fue posible confirmar la operación. Consulta al responsable del sistema.';
        try{
            const detalle=await r.error.context?.json();
            if(typeof detalle?.mensaje==='string')mensaje=detalle.mensaje;
        }catch{/* No mostrar cuerpos ni datos de credenciales. */}
        throw Error(mensaje);
    }
    if(r.data?.correcto!==true)throw Error('Operación no confirmada.');
    return r.data;
}
function puedeMostrarLlave(u,v,c){
    if(u.id===perfil.id||u.rol==='superadministrador'||u.activo!==true||u.estado_solicitud!=='autorizado'||u.aviso_privacidad!==true||!u.fecha_autorizacion||v?.activo!==true||v.suspendido!==false||c!==u.campus)return false;
    if(u.rol==='estudiante'&&registro(u)?.activo!==true)return false;
    return perfil.rol==='superadministrador'||(permitido(u.rol,c,'editar')&&vinculos(u).filter(x=>x.activo).every(x=>permitido(u.rol,x.campus,'editar')));
}
async function restablecer(u,c){
    if(ocupado||dlg.open)return;
    const err=dialogo('Restablecer contraseña',u);
    const grid=crear('div','','gu-grid');
    campo(grid,'Correo de acceso','reset-correo',u.correo,{readonly:true,full:true});
    campo(grid,'Campus principal','reset-campus',c,{readonly:true,full:true});
    const nota=crear('p','Verificando autorización y disponibilidad del servicio…','gu-full');
    nota.setAttribute('role','status');grid.append(nota);
    const f=crear('form');
    const motivo=campo(grid,'Motivo del restablecimiento','reset-motivo','',{full:true,required:true,area:true,min:5,max:500});
    motivo.disabled=true;
    const pie=crear('div','','gu-botones');
    const generar=crear('button','Generar contraseña temporal','uti-boton');generar.type='submit';generar.disabled=true;
    const cerrar=botonTexto('Cerrar',()=>dlg.close(),'uti-boton-secundario');
    pie.append(generar,cerrar);f.append(grid,pie);dlg.append(f);
    let habilitado=false,claveInput=null;
    const limpiar=()=>{if(claveInput)claveInput.value='';motivo.value='';if(!dlg.open&&dlg.contains(f))dlg.replaceChildren();};
    dlg.addEventListener('close',limpiar,{once:true});
    f.onsubmit=async e=>{
        e.preventDefault();
        if(ocupado||!habilitado||generar.disabled)return;
        const razon=motivo.value.trim();
        if(razon.length<5||razon.length>500){err.textContent='Indica un motivo de 5 a 500 caracteres.';return;}
        if(!confirm('¿Confirmas el restablecimiento? Se sustituirá la contraseña actual y se restringirá el acceso hasta completar el cambio personal.'))return;
        ocupado=true;habilitado=false;generar.disabled=true;cerrar.disabled=true;motivo.disabled=true;
        err.textContent='Procesando restablecimiento…';
        try{
            const r=await solicitarReset('generar',u,razon);
            if(typeof r.contrasena_temporal!=='string'||!r.contrasena_temporal||r.estado!=='pendiente')throw Error('La emisión no pudo confirmarse. Consulta al responsable antes de repetir la operación.');
            err.textContent='';nota.textContent='Contraseña temporal generada. Entrégala de manera privada. El usuario deberá cambiarla antes de acceder.';
            claveInput=campo(grid,'Contraseña temporal (visible solo en esta ventana)','reset-clave',r.contrasena_temporal,{full:true,readonly:true});
            claveInput.type='password';claveInput.autocomplete='off';
            const ver=botonTexto('Mostrar contraseña',()=>{const visible=claveInput.type==='password';claveInput.type=visible?'text':'password';ver.textContent=visible?'Ocultar contraseña':'Mostrar contraseña';},'uti-boton-secundario');
            const copiar=botonTexto('Copiar contraseña',async()=>{try{await navigator.clipboard.writeText(claveInput.value);err.textContent='Contraseña copiada. Compártela únicamente por un canal privado.';}catch{err.textContent='No se pudo copiar. Usa Mostrar contraseña y cópiala manualmente.';}},'uti-boton-secundario');
            generar.remove();pie.prepend(ver,copiar);
            const acceso=crear('p','Primer paso del usuario: cambio-obligatorio-contrasena.html. La contraseña no podrá consultarse nuevamente al cerrar esta ventana.','gu-full');grid.append(acceso);
        }catch(x){err.textContent=x.message||'No se confirmó la emisión.';nota.textContent='No repitas la operación automáticamente. Verifica el estado con el responsable.';}
        finally{ocupado=false;cerrar.disabled=false;}
    };
    ocupado=true;cerrar.disabled=true;dlg.showModal();
    try{
        const r=await solicitarReset('verificar',u);
        if(r.autorizado!==true)throw Error('Restablecimiento no autorizado.');
        habilitado=r.emision_habilitada===true;
        nota.textContent=habilitado?'Autorización confirmada. La operación sustituirá la contraseña vigente.':'Autorización confirmada. Emisión deshabilitada por seguridad. No se modificará ninguna contraseña.';
        motivo.disabled=!habilitado;generar.disabled=!habilitado;
    }catch(x){err.textContent=x.message||'No se pudo verificar la autorización.';nota.textContent='Restablecimiento no disponible.';}
    finally{ocupado=false;cerrar.disabled=false;}
}
function reemitirClave(u) {
    const err=dialogo('Generar nueva clave temporal',u);
    const pie=crear('div','','gu-botones');
    const cerrar=botonTexto('Cerrar',()=>dlg.close(),'uti-boton-secundario');
    const generar=botonTexto('Generar nueva clave',async()=>{
        if(ocupado)return;
        ocupado=true;
        generar.disabled=cerrar.disabled=true;
        err.textContent='Generando clave…';
        try {
            const {data,error}=await db.functions.invoke('reemitir-clave-temporal-uti',{body:{usuario_id:u.id}});
            if(error) {
                const detalle=await error.context?.json?.().catch(()=>null);
                throw Error(detalle?.mensaje || 'No se pudo confirmar la emisión.');
            }
            if(data?.correcto!==true||typeof data.contrasena_temporal!=='string')throw Error('No se confirmó la emisión.');
            const clave=campo(dlg,'Clave temporal','clave-temporal',data.contrasena_temporal,{readonly:true});
            clave.type='password';
            clave.autocomplete='off';
            const mostrar=botonTexto('Mostrar clave',()=>{
                clave.type=clave.type==='password'?'text':'password';
                mostrar.textContent=clave.type==='password'?'Mostrar clave':'Ocultar clave';
            });
            const copiar=botonTexto('Copiar clave',async()=>{
                try{await navigator.clipboard.writeText(clave.value);err.textContent='Clave copiada.';}
                catch{err.textContent='Usa Mostrar clave y copia la clave manualmente.';}
            });
            const enlace=crear('a','Abrir activación para personal');
            enlace.href='primer-acceso.html';
            enlace.target='_blank';
            enlace.rel='noopener noreferrer';
            dlg.append(enlace);
            pie.replaceChildren(mostrar,copiar,cerrar);
            dlg.append(pie);
            dlg.addEventListener('close',()=>{clave.value='';dlg.replaceChildren();},{once:true});
            err.textContent='Entrega la clave en privado. Al cerrar, dejará de mostrarse.'+
                (data.auditoria_registrada===false?' El registro de auditoría no se confirmó.':'');
        } catch(error) {
            err.textContent=error.message;
        } finally{
            ocupado=false;
            generar.disabled=cerrar.disabled=false;
        }
    });
    pie.append(generar,cerrar);
    dlg.append(crear('p','La clave anterior dejará de funcionar. La cuenta y sus permisos se conservan.'),pie);
    dlg.showModal();
}
function acciones(u,v){const a=crear('div','','mod-actions');const c=v?.campus||u.campus;const superadmin=perfil.rol==='superadministrador';if(u.id===perfil.id||u.rol==='superadministrador'||!sedes.includes(c))return a;const activoV=v?.activo===true;const bajaPadron=u.rol==='estudiante'&&registro(u)?.activo===false;const globalOff=u.activo!==true&&u.estado_solicitud==='desactivado';if(activoV&&permitido(u.rol,c,'editar')&&!bajaPadron){const globalEditable=superadmin||(permitido(u.rol,u.campus,'editar')&&vinculos(u).filter(x=>x.activo).every(x=>permitido(u.rol,x.campus,'editar')));if(globalEditable)a.append(boton('Editar usuario','editar','',()=>editar(u,c)));}
if(activoV&&u.rol==='estudiante'&&u.estado_solicitud==='pendiente'&&!u.fecha_autorizacion&&u.activo!==true&&!v.suspendido&&!bajaPadron&&permitido(u.rol,c,'editar'))a.append(boton('Autorizar estudiante','verificar','verde',()=>simple(u,'Autorizar estudiante','Confirma que verificaste su identidad, correo y datos institucionales.',()=>rpc('autorizar_usuario',{p_usuario_id:u.id}))));
if(activoV&&!bajaPadron&&u.activo===true&&u.rol!=='administrador'&&permitido(u.rol,c,v.suspendido?'reactivar':'suspender'))a.append(boton(v.suspendido?'Reactivar en '+c:'Suspender en '+c,v.suspendido?'reactivar':'seguridad',v.suspendido?'verde':'ambar',()=>movimiento(u,c,v.suspendido?'reactivar':'suspender')));
if(superadmin&&u.rol==='administrador'&&u.activo===true&&activoV&&c===u.campus)a.append(boton('Suspender cuenta global','seguridad','ambar',()=>simple(u,'Suspender director','Se bloqueará el acceso global del director. Se conservarán sus datos e historial.',()=>rpc('cambiar_estado_usuario',{p_usuario_id:u.id,p_activo:false}))));
if(activoV&&!bajaPadron&&!(globalOff&&u.rol!=='estudiante')&&permitido(u.rol,c,'suspender')&&(u.rol!=='estudiante'||registro(u)?.activo===true))a.append(boton('Dar de baja usuario','eliminar','rojo',()=>movimiento(u,c,'baja')));
if(superadmin&&globalOff&&!bajaPadron&&activoV&&!v.suspendido&&(u.rol!=='estudiante'||registro(u)?.activo===true))a.append(boton('Reactivar cuenta global (verificar baja previa)','reactivar','verde',()=>simple(u,'Reactivar cuenta global','Confirma que existe autorización institucional para recuperar esta cuenta. No restaura adscripciones retiradas ni padrón inactivo.',()=>rpc('cambiar_estado_usuario',{p_usuario_id:u.id,p_activo:true}))));
if(superadmin&&u.activo===true&&u.estado_solicitud==='autorizado'&&u.rol!=='estudiante'&&activoV&&c===u.campus)a.append(boton('Asignar perfil institucional','usuarios','',()=>cambiarRol(u)));
if(puedeMostrarLlave(u,v,c))a.append(boton('Restablecer contraseña','llave','ambar',()=>{void restablecer(u,c);}));
if(activoV&&!v.suspendido&&c===u.campus&&u.activo===false&&u.estado_solicitud==='pendiente'&&!u.fecha_autorizacion&&
   ['administrador','bibliotecario','docente'].includes(u.rol)&&
   (superadmin||(u.rol!=='administrador'&&permitido(u.rol,c,'editar')&&vinculos(u).filter(x=>x.activo).every(x=>permitido(u.rol,x.campus,'editar'))))){
    a.append(boton('Generar nueva clave temporal','llave','ambar',()=>reemitirClave(u)));
}
return a;}
const nav=crear('div');nav.id='gu-paginacion';$('gestion-cuentas').append(nav);
function render(){const t=$('filas');t.replaceChildren();const q=norm($('buscar').value);const data=usuarios.filter(u=>q.split(/\s+/).every(s=>norm([u.nombre_completo,u.correo,u.matricula,u.numero_colaborador,u.numero_empleado,u.rol,u.campus,...sedesVisibles(u).map(v=>v.campus)].join(' ')).includes(s)));const pages=Math.max(1,Math.ceil(data.length/limite));pagina=Math.min(pagina,pages-1);for(const u of data.slice(pagina*limite,(pagina+1)*limite)){const tr=crear('tr'),vs=sedesVisibles(u);const campus=crear('div',vs.length?vs.map(v=>v.campus).join(' · '):u.campus||'—');const est=crear('div'),act=crear('div');for(const v of vs.length?vs:[null]){const [label,color]=estado(u,v);const tag=crear('span',label,'gu-estado '+color);const wrap=crear('div','','gu-campus');if(vs.length>1)wrap.append(crear('small',v.campus));wrap.append(tag);est.append(wrap);const aw=crear('div','','gu-campus');if(vs.length>1)aw.append(crear('small',v.campus));aw.append(acciones(u,v));act.append(aw);}for(const v of [u.nombre_completo,u.correo,campus,u.matricula||u.numero_colaborador||u.numero_empleado||'—',roles[u.rol]||u.rol,est,act]){const td=crear('td');if(v instanceof Node)td.append(v);else td.textContent=v??'—';tr.append(td);}t.append(tr);}if(!data.length){const tr=crear('tr'),td=crear('td','Sin registros disponibles');td.colSpan=7;tr.append(td);t.append(tr);}const prev=botonTexto('Anterior',()=>{pagina--;render();},'uti-boton-secundario'),next=botonTexto('Siguiente',()=>{pagina++;render();},'uti-boton-secundario');prev.disabled=pagina===0;next.disabled=pagina>=pages-1;nav.replaceChildren(prev,crear('span',`${data.length} usuarios · Página ${pagina+1} de ${pages}`),next);}
async function cargar(){const [us,ad,pa]=await Promise.all([listar('usuarios',columnas),listar('usuarios_campus','id,usuario_id,campus,activo,suspendido'),leerPadron()]);adscripciones=ad;padron=pa;usuarios=us.filter(u=>perfil.rol==='superadministrador'||(u.id!==perfil.id&&sedesVisibles(u).length>0&&(perfil.rol!=='bibliotecario'||u.rol==='estudiante')));usuarios.sort((a,b)=>String(a.nombre_completo).localeCompare(String(b.nombre_completo),'es'));render();}
async function init(){try{perfil=await window.UTI_ENCABEZADO.iniciar({contenedor:'uti-encabezado',roles:document.body.dataset.roles.split(',')});if(!perfil)return;if(!['superadministrador','administrador','bibliotecario'].includes(perfil.rol)||await rpc('usuario_activo')!==true)throw Error('Acceso administrativo no autorizado');$('aplicacion').hidden=false;$('carga').hidden=true;$('buscar').addEventListener('input',()=>{pagina=0;render();});await cargarPermisos();await cargar();}catch(e){if($('aplicacion').hidden){$('carga-texto').textContent='No fue posible validar el acceso: '+e.message;const s=$('carga').querySelector('.uti-spinner');if(s)s.hidden=true;}else msg(e.message,'error');}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
