/* ======================================================
   BIBLIOTECA DIGITAL UTI
   PIE DE PAGINA INSTITUCIONAL COMPARTIDO
   VERSION 4.0
   ====================================================== */

(function () {

    "use strict";

    const VERSION = "4.0";

    const ANIO = new Date().getFullYear();


    /* ==================================================
       01. ESTILOS DEL PIE INSTITUCIONAL
       ================================================== */

    function cargarEstilos() {

        if (document.getElementById("uti-estilos-pie")) {

            return;

        }

        const estilos = document.createElement("style");

        estilos.id = "uti-estilos-pie";

        estilos.textContent = `

            .uti-footer {

                width: 100%;

                margin-top: 45px;

                background: linear-gradient(
                    135deg,
                    #071b30,
                    #12365b
                );

                color: #cbd5e1;

                border-top: 4px solid #c6a15b;

                font-family: "Segoe UI", Arial, sans-serif;

            }


            .uti-footer-contenedor {

                max-width: 1500px;

                margin: 0 auto;

                padding: 40px;

                display: grid;

                grid-template-columns:
                    1.6fr 1fr 1fr 1fr;

                gap: 35px;

            }


            .uti-footer-identidad {

                display: flex;

                align-items: flex-start;

                gap: 18px;

            }


            .uti-footer-logo {

                width: 95px;

                height: 95px;

                min-width: 95px;

                display: flex;

                align-items: center;

                justify-content: center;

                padding: 8px;

                background: white;

                border: 2px solid #c6a15b;

                border-radius: 12px;

                box-shadow:
                    0 5px 15px rgba(0,0,0,.15);

            }


            .uti-footer-logo img {

                width: 100%;

                height: 100%;

                object-fit: contain;

            }


            .uti-footer-titulo {

                color: white;

                font-size: 17px;

                font-weight: 750;

                line-height: 1.4;

                margin: 0 0 8px;

            }


            .uti-footer-universidad {

                font-size: 12px;

                color: #e2e8f0;

                line-height: 1.6;

            }


            .uti-footer-descripcion {

                font-size: 12px;

                line-height: 1.8;

                color: #94a3b8;

                margin-top: 12px;

            }


            .uti-footer-linea {

                width: 45px;

                height: 3px;

                background: #c6a15b;

                margin: 12px 0;

                border-radius: 3px;

            }


            .uti-footer-columna h3 {

                color: #e5c78e;

                font-size: 12px;

                font-weight: 700;

                letter-spacing: 1px;

                margin: 0 0 18px;

            }


            .uti-footer-columna ul {

                list-style: none;

                margin: 0;

                padding: 0;

            }


            .uti-footer-columna li {

                margin-bottom: 12px;

                font-size: 12px;

                line-height: 1.6;

            }


            .uti-footer-columna a {

                display: inline-flex;

                align-items: center;

                gap: 8px;

                color: #cbd5e1;

                text-decoration: none;

                transition: color .2s ease;

            }


            .uti-footer-columna a:hover {

                color: #e5c78e;

            }


            .uti-footer-columna svg {

                width: 15px;

                height: 15px;

                flex-shrink: 0;

            }


            .uti-footer-campus {

                display: flex;

                align-items: center;

                gap: 8px;

            }


            .uti-footer-campus svg {

                color: #c6a15b;

            }


            .uti-footer-seguridad {

                display: inline-flex;

                align-items: center;

                gap: 8px;

                padding: 8px 12px;

                background: rgba(255,255,255,.06);

                border: 1px solid rgba(198,161,91,.3);

                border-radius: 6px;

                color: #e5c78e;

                font-size: 11px;

                margin-top: 8px;

            }


            .uti-footer-inferior {

                background: rgba(0,0,0,.18);

                border-top: 1px solid rgba(255,255,255,.08);

            }


            .uti-footer-inferior-contenedor {

                max-width: 1500px;

                margin: auto;

                padding: 20px 40px;

                display: flex;

                align-items: center;

                justify-content: space-between;

                flex-wrap: wrap;

                gap: 15px;

                color: #94a3b8;

                font-size: 11px;

            }


            .uti-footer-version {

                display: inline-flex;

                align-items: center;

                gap: 8px;

            }


            .uti-footer-version-etiqueta {

                padding: 4px 9px;

                border-radius: 5px;

                background: rgba(198,161,91,.12);

                border: 1px solid rgba(198,161,91,.25);

                color: #e5c78e;

                font-weight: 600;

            }


            .uti-footer a:focus-visible {

                outline: 2px solid #c6a15b;

                outline-offset: 4px;

                border-radius: 3px;

            }


            /* ==========================================
               DISEÑO RESPONSIVO
               ========================================== */

            @media (max-width: 1100px) {

                .uti-footer-contenedor {

                    grid-template-columns: 1fr 1fr;

                    padding: 30px;

                }

            }


            @media (max-width: 650px) {

                .uti-footer-contenedor {
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 10px 8px;
                    padding: 12px 10px;
                }

                .uti-footer-identidad {
                    grid-column: 1 / -1;
                    align-items: center;
                    gap: 8px;
                }

                .uti-footer-logo {
                    width: 42px;
                    height: 42px;
                    min-width: 42px;
                    box-sizing: border-box;
                    padding: 3px;
                    border-radius: 7px;
                }

                .uti-footer-titulo {
                    font-size: 13px;
                    margin: 0 0 2px;
                }

                .uti-footer-universidad {
                    font-size: 11px;
                    line-height: 1.3;
                }

                .uti-footer-linea,
                .uti-footer-descripcion {
                    display: none;
                }

                .uti-footer-columna {
                    min-width: 0;
                    overflow-wrap: anywhere;
                }

                .uti-footer-columna h3 {
                    font-size: 10px;
                    line-height: 1.3;
                    letter-spacing: 0;
                    margin: 0 0 5px;
                }

                .uti-footer-columna li {
                    font-size: 11px;
                    line-height: 1.3;
                    margin: 0 0 3px;
                }

                .uti-footer-columna a {
                    min-height: 26px;
                    gap: 3px;
                }

                .uti-footer-campus,
                .uti-footer-seguridad {
                    gap: 3px;
                }

                .uti-footer-columna svg {
                    width: 11px;
                    height: 11px;
                }

                .uti-footer-seguridad {
                    box-sizing: border-box;
                    max-width: 100%;
                    font-size: 10px;
                    padding: 3px;
                    margin-top: 3px;
                }

                .uti-footer-inferior-contenedor {
                    justify-content: center;
                    text-align: center;
                    gap: 5px 10px;
                    padding: 8px 10px;
                }
            }


            @media print {

                .uti-footer {

                    display: none !important;

                }

            }

        `;

        document.head.appendChild(estilos);

    }


    /* ==================================================
       02. ICONOS INSTITUCIONALES
       ================================================== */

    function icono(nombre) {

        if (window.UTI_ICONOS) {

            return window.UTI_ICONOS.obtener(

                nombre,

                {

                    tamanio: 15,

                    grosor: 1.7

                }

            );

        }

        if (window.UTI_ENCABEZADO) {

            return window.UTI_ENCABEZADO.icono(nombre);

        }

        return "";

    }


    /* ==================================================
       03. GENERAR PIE INSTITUCIONAL
       ================================================== */

    function generar(opciones = {}) {

        const modoPublico = opciones.publico === true;

        return `

            <footer
                class="uti-footer"
                aria-label="Información institucional">

                <div class="uti-footer-contenedor">


                    <!-- IDENTIDAD INSTITUCIONAL -->

                    <div class="uti-footer-identidad">

                        <div class="uti-footer-logo">

                            <img

                                src="Imagen2.jpg"

                                alt="Logotipo UTI"

                                loading="lazy"

                            >

                        </div>


                        <div>

                            <div class="uti-footer-titulo">

                                BIBLIOTECA<br>
                                DIGITAL UTI

                            </div>

                            <div class="uti-footer-linea"></div>

                            <div class="uti-footer-universidad">

                                Universidad Tecnológica
                                Internacional

                            </div>

                            <div class="uti-footer-descripcion">

                                Plataforma institucional de
                                recursos académicos,
                                investigación y conocimiento.

                            </div>

                        </div>

                    </div>


                    <!-- NAVEGACION -->

                    <div class="uti-footer-columna">

                        <h3>

                            ${modoPublico
                                ? "ACCESO A LA PLATAFORMA"
                                : "RECURSOS ACADÉMICOS"}

                        </h3>

                        <ul>

                            ${modoPublico ? `

                                <li>

                                    <a href="acceso.html">

                                        ${icono("entrar")}

                                        Iniciar sesión

                                    </a>

                                </li>

                            ` : `

                                <li>

                                    <a href="index.html">

                                        ${icono("inicio")}

                                        Inicio

                                    </a>

                                </li>

                                <li>

                                    <a href="libros.html">

                                        ${icono("libros")}

                                        Libros digitales

                                    </a>

                                </li>

                                <li>

                                    <a href="articulos.html">

                                        ${icono("articulos")}

                                        Artículos académicos

                                    </a>

                                </li>

                                <li>

                                    <a href="favoritos.html">

                                        ${icono("favoritos")}

                                        Mi biblioteca personal

                                    </a>

                                </li>

                                <li>

                                    <a href="historial.html">

                                        ${icono("historial")}

                                        Historial de consultas

                                    </a>

                                </li>

                            `}

                        </ul>

                    </div>


                    <!-- CAMPUS -->

                    <div class="uti-footer-columna">

                        <h3>

                            NUESTRA COMUNIDAD

                        </h3>

                        <ul>

                            <li class="uti-footer-campus">

                                ${icono("campus")}

                                Campus Apaxco

                            </li>

                            <li class="uti-footer-campus">

                                ${icono("campus")}

                                Campus Tlaxcoapan

                            </li>

                            <li class="uti-footer-campus">

                                ${icono("campus")}

                                Campus Atotonilco

                            </li>

                        </ul>

                        <div class="uti-footer-descripcion">

                            Educación, innovación y
                            formación profesional.

                        </div>

                    </div>


                    <!-- INFORMACION Y SEGURIDAD -->

                    <div class="uti-footer-columna">

                        <h3>

                            INFORMACIÓN Y SEGURIDAD

                        </h3>

                        <ul>

                            <li>

                                <a href="privacidad.html">

                                    ${icono("auditoria")}

                                    Aviso de privacidad

                                </a>

                            </li>


                            ${modoPublico ? "" : `

                                <li>

                                    <a href="perfil.html">

                                        ${icono("perfil")}

                                        Mi cuenta

                                    </a>

                                </li>

                            `}

                        </ul>


                        <div class="uti-footer-seguridad">

                            ${icono("seguridad")}

                            Autenticación de usuarios

                        </div>


                        <div class="uti-footer-descripcion">

                            Plataforma de acceso autorizado
                            para la comunidad universitaria.

                        </div>

                    </div>

                </div>


                <!-- DERECHOS RESERVADOS -->

                <div class="uti-footer-inferior">

                    <div class="uti-footer-inferior-contenedor">

                        <div>

                            © ${ANIO}

                            Universidad Tecnológica Internacional.

                        </div>


                        <div class="uti-footer-version">

                            <span>

                                Sistema institucional

                            </span>

                            <span class="uti-footer-version-etiqueta">

                                VERSIÓN ${VERSION}

                            </span>

                        </div>

                    </div>

                </div>

            </footer>

        `;

    }


    /* ==================================================
       04. INICIALIZAR PIE DE PAGINA
       ================================================== */

    function iniciar(opciones = {}) {

        if (typeof opciones === "string") {

            opciones = {

                contenedor: opciones

            };

        }

        const id =

            opciones.contenedor || "uti-pie";

        const destino =

            document.getElementById(id);

        if (!destino) {

            return false;

        }

        cargarEstilos();

        destino.innerHTML = generar(opciones);

        return true;

    }


    /* ==================================================
       05. CARGA AUTOMATICA
       ================================================== */

    function iniciarAutomaticamente() {

        const destino =

            document.getElementById("uti-pie");

        if (!destino) {

            return;

        }

        iniciar({

            contenedor: "uti-pie",

            publico: destino.dataset.publico === "true"

        });

    }


    /* ==================================================
       06. PUBLICAR FUNCIONES
       ================================================== */

    window.UTI_PIE = Object.freeze({

        iniciar,

        generar,

        cargarEstilos,

        version: VERSION

    });


    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            iniciarAutomaticamente,

            { once: true }

        );

    } else {

        iniciarAutomaticamente();

    }

})();


/* ======================================================
   FIN DEL PIE INSTITUCIONAL
   BIBLIOTECA DIGITAL UTI - VERSION 4.0
   ====================================================== */
