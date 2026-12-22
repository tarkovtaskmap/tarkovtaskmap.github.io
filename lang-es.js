/* Interfaz en español. Los nombres de misiones, objetos, mapas, extracciones, etc. vienen de la traducción de tarkov.dev (como en el juego).
   Los textos de la interfaz los tradujo el desarrollador con ayuda de traducción automática — si algo suena raro, avísanos desde «Comentarios».
   Si falta algún texto, se muestra en inglés. */
(function(){
  const s = (n, one, many) => n === 1 ? one : many;
  window.__STR_ES__ = {
  appTitle:"Tarkov — Mapa de misiones",
  refresh:"Actualizar datos", traderAll:"▼ Comerciante (todos)", mapAll:"▼ Mapa (todos)",
  followCurrentMap:"[Seguir el mapa actual]", searchPlaceholder:"Buscar por nombre de misión…",
  clearSel:"Borrar selección", kappaOnly:"Solo Kappa ★", lvLabel:"Nv", showDone:"Mostrar completadas",
  supportLink:"☕ Apoya la herramienta en Ko-fi", supportBtn:"☕ Apoyar",
  supportBtnTitle:"¡Gracias por usar la herramienta! Siempre será gratis. Si te ahorra tiempo, una propina en Ko-fi me alegraría — totalmente opcional.",
  supportBtnSub:"¡Gracias por usarla! (opcional)",
  layersSection:"Capas / Compartir", optTransit:"Tránsito (entre mapas)",
  hintExitBelow:"※ Las extracciones se eligen arriba, en la sección «Extracciones»", optHazard:"Zonas peligrosas", optLock:"Puertas cerradas",
  optSwitch:"Interruptores", optBoss:"Jefes", optSpawn:"Apariciones", optIcons:"Iconos",
  optLoot:"Lugares de botín", loot_safe:"Cajas fuertes", loot_pc:"PC", loot_jacket:"Chaquetas", loot_weapon:"Cajas de armas y munición", loot_med:"Médico", loot_stash:"Alijos ocultos", loot_tool:"Cajas de herramientas", loot_cash:"Cajas registradoras", loot_body:"Cadáveres", loot_other:"Bolsas, cajas y más", lootHint:"Se muestran como puntos de color. Haz clic en un punto para ver el contenedor (datos: tarkov.dev; el contenido cambia en cada incursión).",
  optRoute:"Números de ruta (①②③…)", shareCreateBtn:"Crear enlace", shareLoadBtn:"Cargar código",
  exitSection:"Extracciones", hintFactionSelect:"Elige con qué entras en esta incursión", showAll:"Mostrar todas", hideAll:"Ocultar todas",
  exitHint:(shown,total)=>`${shown} / ${total} extracciones visibles`, noExitData:"No hay datos de extracciones para este mapa",
  brightHead:"Brillo / Contraste", brightToggleTitle:"Abrir / cerrar (minimizar)",
  brightness:"Brillo", brightnessTitle:"Brillo del mapa", contrast:"Contraste", contrastTitle:"Contraste del mapa",
  reset:"Restablecer", raidStart:"Iniciar incursión",
  guideTitle:"¿Primera vez aquí?",
  guideStep1:"En <b>«Elegir misiones»</b> (a la derecha), filtra por comerciante o mapa y marca las misiones de esta incursión. Aparecen a la izquierda en «Seleccionadas» con las letras A / B / C…, igual que los pines del mapa.",
  guideStep2:"Cambia de mapa con las pestañas de arriba. Pasa el ratón sobre un pin para ver el nombre de la misión.",
  guideStep3:"En la sección <b>Extracciones</b> de la izquierda, elige con qué entras (PMC/Scav) y marca las extracciones que vas a usar → solo esas aparecen en el mapa (verde=PMC / azul=Scav / naranja=compartida).",
  guideStep4:"Mueve esta ventana a tu segundo monitor y pulsa <b>F11</b> para pantalla completa — así se lee mejor.",
  guideStep5:"Tras un wipe o cuando salgan misiones nuevas, pulsa <b>Actualizar datos</b> a la derecha.",
  guideStep6:"Tu progreso (misiones seleccionadas y completadas, nivel, etc.) <b>se guarda automáticamente en este navegador</b>. Antes de cambiar de PC o borrar los datos del navegador, guárdalo con <b>Exportar copia</b> en «Ajustes» a la izquierda.",
  guideM1:"Abre el <b>☰ Menú</b> (arriba a la derecha), baja hasta <b>«Elegir misiones»</b>, filtra por comerciante o mapa y marca las misiones de esta incursión.",
  guideM2:"Toca fuera del menú (la zona oscura) para volver al mapa — tus misiones aparecen como pines. Toca un pin para ver el nombre de la misión.",
  guideM3:"Desliza las pestañas de arriba para cambiar de mapa. Las extracciones que vas a usar se eligen en el menú, en <b>Extracciones</b>.",
  guideM4:"Tu progreso (misiones seleccionadas y completadas, etc.) <b>se guarda automáticamente en este navegador</b>.",
  taskListLink:"📋 Lista de todas las misiones (en inglés)", featLink:"💡 Funciones (en inglés)", taskLinkMissing:"Esta misión no está en los datos del modo actual (prueba a cambiar entre PvP / PvE).",
  guideStart:"Empezar", loadingInitial:"Cargando datos…",
  multipleOrNone:"Varios / ninguno", doneBadge:"✓ completada (tú)", markDoneTitle:"Marcar como completada",
  searchPrefix:mn=>`Búsqueda: ${mn}`, searchResults:"Resultados", noMatch:"Sin resultados", selectedHeader:"Seleccionadas",
  filterHint:"Filtra arriba por «Comerciante» o «Mapa» para ver las misiones en orden alfabético. También puedes buscar directamente por nombre.",
  availableNow:"▶ Disponibles ahora", noQuestsToShow:"No hay misiones que mostrar (revisa los filtros)",
  labelSep:" / ",
  selCount:n=>`${n} ${s(n,"misión seleccionada","misiones seleccionadas")}`,
  progressDone:(dn,total)=>`Completadas <b>${dn}</b>/${total}`,
  progressKappa:(kapDn,kapAll)=>` ・ Necesarias para Kappa <b>${kapDn}</b>/${kapAll}`,
  progressLK:(lkDn,lkAll)=>` ・ Lightkeeper <b>${lkDn}</b>/${lkAll}`,
  unknownName:"(desconocido)", kindPMC:"PMC", kindScav:"Scav", kindShared:"Compartida", sharedGlyph:"C",
  kindCoop:"Co-op (hacen falta ambos)", coopListNote:"🟠 «Co-op» = solo se puede usar si hay un PMC y un Scav",
  floorNote:floor=>`※ Esta extracción está en la planta ${floor} (no en la que estás viendo)`,
  extractPopup:(name,kind,fac)=>`<b>Extracción: ${name}</b><br>Tipo: ${kind} (esta incursión: ${fac==="scav"?"Scav":"PMC"})`,
  transitLabel:"Tránsito", transitPopup:desc=>`<b>Tránsito</b><br>${desc}`,
  hazardSniper:"Zona de tiro del Scav francotirador", hazardMinefield:"Campo de minas", hazardOther:"Zona peligrosa",
  dangerousAreaPopup:label=>`<b>${label}</b><br><span style="color:#888">Esta zona es peligrosa</span>`,
  lockedDoor:"Puerta cerrada", lockType:"Tipo", needsPower:"※ Necesita electricidad", lockGlyph:"P", routeLabel:"Ruta", routeFloorGo:f=>`Ver ${f}`, routeNeed2:"Los números aparecen cuando hay 2 o más marcadores en este mapa (también cuentan los de otras plantas).", floorLabel:"Planta:",
  lockPopup:(type,power)=>`<b>Puerta cerrada</b><br>Tipo: ${type}${power?"<br>※ Necesita electricidad":""}`,
  switchLabel:"Interruptor", switchPopup:name=>`<b>Interruptor</b><br><span style="color:#555">${name}</span>`,
  spawnChanceApprox:pct=>`Probabilidad de aparición ~${pct}%`,
  spawnPoint:"Punto de aparición", sideOther:x=>x,
  optionalTag:" (opcional)", conditionsLabel:"Condiciones: ",
  noCoordHeader:"Sin coordenadas en este mapa (consulta la wiki)",
  noQuestSelected:"No hay misiones seleccionadas",
  legendSniper:"Zona de tiro del francotirador", legendMinefield:"Campo de minas", legendOtherHazard:"Otro peligro",
  legendLockedDoor:"Puerta cerrada", legendSwitch:"Interruptor", legendBoss:"Aparición de jefe",
  legendPmcSpawn:"Aparición de PMC", legendScavSpawn:"Aparición de Scav", legendRoute:"— — Ruta (orden numerado)",
  legendToggle:open=>`Leyenda ${open?"▲":"▼"}`,
  legendExitLine:fac=>`Extracciones (esta incursión: <b>${fac==="scav"?"Scav":"PMC"}</b>): <span class="dot" style="background:var(--ok)"></span>PMC&nbsp; <span class="dot" style="background:var(--scav)"></span>Scav&nbsp; <span class="dot" style="background:var(--shared)"></span>Co-op (hacen falta ambos) — solo se ven las marcadas en «Extracciones». Distintivo de planta = la extracción está en otra planta`,
  legendMarkerLine:'<span class="dot" style="background:#888"></span>Círculo=objetivo de misión (letra A/B..)　📌=tu nota (clic derecho para añadir; clic en la chincheta para editar/borrar)',
  legendHazardLine:"Borde discontinuo=zona peligrosa. Entrar es peligroso",
  legendColorLine:"Colores del mapa (de tarkov.dev): gris oscuro=interiores / rayado=escaleras・rampas / azul claro=agua / discontinuo=límite del mapa",
  legendLhTitle:"Iconos del mapa (gráfico de re3mr.com)",
  legendLhAiScav:"Aparición de Scav IA", legendLhRogues:"Aparición de Rogues", legendLhGoons:"Zona de patrulla de los Goons",
  legendLhPmcSpawn:"Aparición de PMC", legendLhCache:"Alijo", legendLhRogueCache:"Alijo de Rogues",
  legendLhBoss:"Jefe (Zryachiy)", legendLhBossGuard:"Escolta del jefe", legendLhBtrStop:"Parada del BTR",
  condClimb:items=>`Llevar ${items} (en cualquier lugar del inventario) y quitarse el chaleco antibalas`,
  condNoBag:"Quitarse la mochila (nada de mochila, de ningún tamaño)",
  condHandIn:item=>`Entregar ${item} en la salida`,
  condPay:amt=>`Pagar ${amt} (por persona, hasta 4, una vez por incursión)`,
  condFlare:item=>`Disparar una bengala verde en la zona de señal (${item})`,
  condD2:"Activar la electricidad con la palanca de las oficinas de mando y luego pulsar el botón de la puerta",
  condBunker:"Arrancar el generador con la palanca de fuera y salir en ~4 min (alarma, Raiders)",
  condSaferoom:"Restablecer la electricidad en la central, entrar con la tarjeta Object #11SR y cerrar la puerta (de un solo uso)",
  condLabElev:a=>`Usar la caja eléctrica (en ${a}); pueden aparecer Raiders`,
  condSewage:"Vaciar el agua desde el panel de control (~80 s)",
  condLabGate:a=>`Usar el panel de control (${a}). No funciona en todas las incursiones y activa la alarma. Una tarjeta TerraGroup Labs (amarilla) puede desactivar la alarma antes (opcional)`,
  condTrainReserve:"Llega tarde en la incursión (con unos 20–10 min restantes) y se queda unos 7,5 min",
  condTrain:"Un tren que llega a una hora fija y se queda poco tiempo",
  condWayUp:"Se abre 15 minutos después del inicio de la incursión",
  condVexLh:"Precio aún no confirmado. El coche no está en todas las incursiones. Posición colocada a mano según el gráfico del mapa",
  tcondLabCard:"Necesita 1 tarjeta de acceso de TerraGroup Labs (de un solo uso)",
  tcondLabrys:"Necesita una tarjeta de acceso de Labrys (puerta en el sótano del ala oeste del Resort)",
  tcondTerminal:"Solo de 21:00 a 6:00 (hora del juego). También necesita progreso de la historia y una tarjeta de acceso (se consume)",
  tcondSudak:"Necesita 1 kit de reparación de barco Sudak-Tudak (de un solo uso)",
  transitTo:d=>`Tránsito → ${d}`,
  transitRules:"• Se puede usar desde 1 min después del inicio<br>• Usarlo desactiva todas las demás extracciones<br>• Quédate 20 s en la zona para cambiar (salir reinicia a 30 s)",
  transitGo:d=>`Abrir mapa: ${d}`,
  transitUnsupported:"La herramienta no admite este mapa de destino",
  condLbl:k=>({climb:"RR+cuerda", nobag:"Sin mochila", item:"Entrega", card:"Tarjeta", tool:"Herramienta", flare:"Bengala", pay:"Pago", power:"Electricidad", timer:"Hora"})[k],
  condNoArmorRow:"Quitarse el chaleco", condNoBagRow:"Quitarse la mochila", condFlareRow:"Disparar en la zona de señal (solo verde)", condPopupHead:"Requisitos",
  exitCondNote:"Las extracciones y tránsitos con distintivo tienen requisitos (pasa el ratón para verlos). Marca solo los que vas a usar y lo que necesitas aparecerá en la revisión previa.",
  prepExit:"🚪 Requisitos de tus extracciones y tránsitos",
  legendCondLine:"Distintivo arriba a la izquierda de una extracción o tránsito = tiene requisitos (clic para ver detalles):",
  prereqLabel:"Requiere: ", nextLabel:"Después: ", andMore:" más",
  shareCopiedAlert:"Enlace copiado. Envíaselo a tu amigo.",
  sharePromptCopy:"Copia este enlace y envíaselo a tu amigo:",
  sharePromptLoad:"Pega el código (después de #s=) o el enlace completo:",
  shareLoadedAlert:"Datos compartidos cargados.",
  shareLoadFailedAlert:msg=>`Error al cargar: ${msg}`,
  ttBtn:"Importar de TarkovTracker", ttTitle:"Importar progreso de TarkovTracker",
  ttHow:"<ol><li>Abre la <a href='https://tarkovtracker.org/settings#backup-restore' target='_blank' rel='noopener'>página de copias de seguridad de TarkovTracker</a> y pulsa «<b>Exportar copia de seguridad</b>» para guardar el archivo</li><li>Elige el archivo abajo o pega su contenido</li></ol>Se pueden importar misiones completadas / fallidas, objetivos completados y tu nivel.",
  ttPrivacy:"🔒 El archivo se procesa solo en este navegador y no se envía a ningún sitio.",
  ttPasteLabel:"O pega el contenido JSON:",
  ttErrJson:"No se pudo leer como JSON. Comprueba que sea un archivo de copia de seguridad.",
  ttErrFormat:"No es un archivo de copia de seguridad de TarkovTracker.",
  ttErrEmpty:"No se encontró progreso que se pueda importar.",
  modeLabel:"Modo de juego", modePvp:"PvP", modePve:"PvE", modeSeasonal:"Temporada",
  modeHintPvp:"Personaje normal de PvP. El progreso (misiones completadas, nivel…) se guarda por separado en cada modo.",
  modeHintPve:"Personaje de PvE. Cambia a las misiones, extracciones y jefes de PvE (progreso separado del de PvP).",
  modeHintSeasonal:"Personaje de PvP de temporada (wipe cada temporada). Las misiones normales usan los mismos datos que PvP; las misiones exclusivas de temporada (Kord Breach) aún no están cubiertas. El progreso se guarda por separado.",
  ttTarget:(n,cur)=>cur ? `Importar en: <b>${n}</b> (el modo que estás viendo)` : `Importar en: <b>${n}</b> (distinto del modo que estás viendo; se aplica al cambiar)`,
  ttOtherMode:(n)=>`Guardado en el modo «${n}». Cambia a ${n} con los botones de modo de arriba para verlo.`,
  ttEmptyProfile:"No hay progreso en esta fuente. Elige arriba, en «Modo de importación», un modo que tenga progreso.",
  menuBtn:"☰ Menú", closeMenu:"Cerrar",
  jumpTitle:"Mostrar en el mapa (selecciona la misión y salta a sus pines en el mapa y la planta correctos)", jumpNoPins:"No hay pines que mostrar (sin coordenadas o ya completada)",
  helpBtn:"Ayuda", helpTitle:"Cómo se usa", helpClose:"Cerrar",
  fbLink:"💬 Enviar comentario / petición", fbSub:"Ideas e informes de errores bienvenidos (puede ser anónimo)", fbBtn:"Comentarios / informar de un error", fbTitle:"Comentarios / informar de un error",
  fbIntro:"Cuéntanos qué función quieres, qué problema tienes o qué error viste. Lo que envíes <b>solo lo ve el desarrollador</b> (nunca se publica tal cual). Respondemos a las peticiones abajo, en «📮 Respuestas a peticiones», con un breve resumen. No hace falta iniciar sesión, nombre ni correo. No incluyas datos personales.",
  fbTypeIdea:"💡 Petición de función", fbTypeBug:"🐞 Error", fbTypeOther:"💬 Otro", fbTypeTr:"🌐 Corregir traducción", fbMsgPhTr:"p. ej. «○○» sonaría más natural como «△△» (si puedes, di dónde aparece)", installBtn:"📲 Instalar como app", installTip:"Se abre en su propia ventana sin barra de direcciones — práctico en un segundo monitor (Chrome / Edge)", installDone:"Instalada. Puedes abrirla desde el escritorio o el menú Inicio.",
  fbMsgLabel:"Mensaje", fbMsgPh:"p. ej. El pin de la misión X está en un sitio equivocado / Me gustaría una función que…",
  fbInfoLabel:"Información que se envía (puedes revisarla)",
  fbCopy:"Copiar texto", fbSend:"Enviar", fbCopied:"Copiado.", fbEmpty:"Escribe un mensaje.",
  fbSent:"Enviado. ¡Gracias por tu comentario!", fbSending:"Enviando…", fbWait:"Espera un momento antes de enviar otra vez.", fbSendErr:"No se pudo enviar. Revisa la conexión o usa «Abrir el formulario directamente» abajo.", fbDirect:"Abrir el formulario directamente",
  guideMore:"Encontrarás la guía completa en cualquier momento con el botón «Ayuda» de la parte superior de la barra lateral.",
  helpBody:`
<details open><summary>1. Inicio rápido</summary><div><ol>
<li>Arriba a la izquierda, pon el <b>modo de juego</b> (PvP / PvE / Temporada) en el que juegas.</li>
<li>En la barra lateral, filtra por <b>comerciante</b> o <b>mapa</b> y marca las <b>misiones de esta incursión</b>.</li>
<li>Cambia de mapa con las pestañas de arriba. Los objetivos de las misiones seleccionadas aparecen como <b>pines</b>. Pasa el ratón sobre un pin para ver la descripción, las condiciones y las misiones anteriores y siguientes.</li>
<li>En la sección <b>Extracciones</b>, marca las extracciones que vas a usar (→ 5.).</li>
<li>Mueve la ventana a tu segundo monitor y pulsa <span class="k">F11</span> para pantalla completa.</li>
</ol></div></details>

<details><summary>2. Modos de juego (PvP / PvE / Temporada)</summary><div>
<p>En el juego, cada modo es un personaje distinto, así que <b>la herramienta guarda el progreso por modo</b> (misiones completadas/fallidas, nivel, misiones seleccionadas, extracciones elegidas). Al cambiar se recarga la página.</p>
<ul>
<li><b>PvP</b>: el personaje normal de PvP.</li>
<li><b>PvE</b>: cambia a las misiones de PvE ([PVE ZONE]), extracciones, jefes y apariciones.</li>
<li><b>Temporada</b>: el personaje de temporada (con wipe). No tiene fuente de datos propia, así que las misiones normales usan los datos de PvP. <b>Las misiones exclusivas de temporada (Kord Breach) no están cubiertas</b>.</li>
</ul></div></details>

<details><summary>3. Cómo leer el mapa</summary><div><ul>
<li><b>Botones de planta</b> (encima del mapa): cambian de planta en los mapas de varios pisos. En las plantas superiores, la planta baja se muestra tenue debajo como referencia. El número de cada botón es la cantidad de tus pines en esa planta.<span class="allfloors-help"> Activa «Mostrar pines de todas las plantas» (a la derecha de los botones) para ver también los objetivos de otras plantas, atenuados con una etiqueta como «2F» (haz clic para mostrar esa planta).</span></li>
<li><b>Colores y letras de los pines</b>: cada misión tiene un color y una letra (A, B, C…), igual que en la lista de misiones.</li>
<li><b>Botón 📍</b> (en cada fila de misión): selecciona la misión, cambia de mapa y planta si hace falta y salta a sus pines (un anillo parpadea alrededor).</li>
<li><b>Leyenda</b>: «Leyenda ▼» abajo a la izquierda explica los iconos y colores.</li>
<li><b>Capas</b>: en «Capas / Compartir» activas o desactivas tránsitos, zonas peligrosas, puertas cerradas, interruptores, jefes, apariciones y lugares de botín (cajas fuertes, PC, chaquetas…).</li>
<li><b>Números de ruta</b>: al activarlos, los pines reciben ①②③… en el orden del camino más corto, unidos por una línea. Hacen falta 2 o más pines en el mapa; también entran los de otras plantas (semitransparentes, con una etiqueta como «2F»; haz clic para ver esa planta). El orden también aparece en la leyenda.</li>
<li><b>Pines propios</b>: <b>clic derecho</b> en el mapa añade un pin con una nota (clic en el pin para editar/borrar).</li>
<li><b>Brillo / Contraste</b>: controles arriba a la izquierda del mapa.</li>
<li><b>🔑 Ubicación de llaves</b> (a la izquierda): busca una llave por nombre o número y elígela; cada puerta que abre tendrá un marcador 🔑 (el mapa y la planta cambian solos). Elige todas las que quieras; entran en los números de ruta. También puedes elegirla desde un marcador de «Puerta cerrada» o con el 🔑 junto a una llave en la revisión previa.</li>
<li class="pos-help"><b>📍 Dónde estoy</b> (arriba a la izquierda del mapa): haz una captura en el juego (Impr Pant) durante una incursión y la herramienta lee tu posición y orientación del nombre del archivo y muestra una flecha en el mapa actual. Elige una vez la carpeta de capturas (Documentos → Escape from Tarkov → Screenshots) y se actualiza con cada captura (Chrome, Edge, etc.). Las imágenes no se envían a ningún sitio. Si Impr Pant abre la Herramienta Recortes de Windows, asigna la tecla de captura del juego a F11 o similar (ver Consejos sobre capturas en la ventana 📍).</li>
</ul></div></details>

<details><summary>4. Marcas de la lista de misiones y completadas</summary><div><ul>
<li><span class="k">★</span> … misión necesaria para el contenedor Kappa. «Solo Kappa ★» muestra solo esas.</li>
<li><b>Distintivos A / B / C</b>: cada misión en «Seleccionadas» (arriba a la izquierda) tiene un distintivo del mismo color y letra que sus pines. Compara los distintivos o pasa el ratón sobre un pin para ver el nombre de la misión.</li>
<li><b>Mapa más grande</b>: «◀ Mapa más grande» arriba a la izquierda pliega todo el panel izquierdo para que el mapa ocupe la pantalla. Plegado, <b>▶</b> arriba a la izquierda del mapa lo vuelve a abrir (se recuerda).</li>
<li><b>Dos columnas</b>: a la izquierda «Seleccionadas → Revisión previa → Extracciones → Historia → Ajustes»; a la derecha «Elegir misiones» (Filtros y búsqueda → lista de misiones). Puedes plegar solo la columna derecha (plegada, «🗂 Elegir misiones» encima del mapa la vuelve a abrir). En pantallas estrechas se apilan.</li>
<li><b>Resumen por mapa</b>: bajo las misiones seleccionadas, cada mapa muestra el número de misiones y objetivos. El más lleno recibe el distintivo «Mejor»; un clic en la fila cambia a ese mapa. Una fila muestra además los mapas con más misiones que puedes aceptar ahora (en cuanto introduces nivel o misiones completadas). El número de cada pestaña de mapa es la cantidad de objetivos de tus misiones seleccionadas allí (incluidos los que no tienen coordenadas).</li>
<li><span class="k">○ / ✓</span> … clic para marcar una misión como completada / deshacer. Las completadas desaparecen solas de la lista; «Mostrar completadas» las recupera.</li>
<li class="objdone-help">Objetivo <b>hecho</b> … pulsa el marcador de un objetivo y luego «✓ Marcar este objetivo como hecho»: solo ese objetivo queda hecho, el marcador desaparece y sale de la revisión previa (útil en tareas de dos mapas). Para deshacer, activa «Mostrar completadas» y pulsa «↩ Marcar como no hecho» en el marcador.</li>
<li><span class="k">⚠</span> … misión con condición de fallo (pasa el ratón o selecciónala para verla). Incluye las <b>misiones mutuamente excluyentes</b> (completar una hace fallar la otra), con su nombre.</li>
<li><span class="k">✗ bloqueada</span> … ya completaste la misión excluyente, así que esta ya no se puede aceptar. Se oculta de la lista y de «Disponibles ahora».</li>
<li><span class="k">✗ fallida</span> … misión fallida (marcada al importar de TarkovTracker). Se oculta de la lista y de «Disponibles ahora».</li>
<li>Escribe tu nivel en <b>Nv</b> y la sección «<b>▶ Disponibles ahora</b>» mostrará las misiones cuyos requisitos previos están completados y cuyo nivel cumples.</li>
<li>En co-op, las misiones que <b>seleccionaste tú</b> o que <b>recibiste por enlace</b> siguen visibles aunque estén completadas, con el distintivo «✓ completada».</li>
</ul></div></details>

<details><summary>5. Elegir extracciones</summary><div>
<p>En la sección «Extracciones», elige primero <b>PMC o Scav</b> y luego marca las extracciones que vas a usar — en el mapa aparecen <b>solo las marcadas</b>. Hay botones «Mostrar todas / Ocultar todas». Colores: verde = PMC, azul = Scav, naranja = compartida. En el modo PvE se muestran las extracciones de PvE.<span class="exnames-help"> Activa «Mostrar nombres en el mapa» para que los nombres queden junto a los marcadores.</span></p>
<p><b>Las extracciones con requisitos</b> llevan un distintivo arriba a la izquierda del marcador y en la lista (🧗 piolet Red Rebel + paracord, sin chaleco / 🎒 sin mochila / 📜 entregar un objeto / 💳 tarjeta / 🎆 bengala verde / 💰 pago / ⚡ electricidad o panel de control / ⏱️ con horario). Pasa el ratón (o toca en el móvil) para ver los detalles. Si marcas solo las extracciones que vas a usar, lo que necesitas aparece en la revisión previa, en «🚪 Requisitos de tus extracciones». Los precios y objetos de entrega vienen de los datos de tarkov.dev; lo demás se añadió a mano solo con información comprobada.</p>
<p><b>Los tránsitos</b> (T morada) se ven por defecto (ocúltalos en «Capas»). Un clic muestra el destino, los requisitos, las reglas principales y un botón «Abrir mapa». Los tránsitos que necesitan tarjeta u objeto llevan los mismos distintivos (💳 / 🔧 / ⏱️). Los tránsitos también aparecen al final de la sección «Extracciones» — marca solo los que vas a usar y las tarjetas u objetos necesarios aparecerán en la revisión previa.</p>
</div></details>

<details><summary>6. Revisión previa a la incursión</summary><div>
<p>El panel «Revisión previa» muestra lo que necesitan tus misiones seleccionadas. Las casillas de cada fila se guardan («Restablecer» las borra).</p>
<ul><li>🔑 llaves que llevar / 📤 objetos que llevar o colocar / 📥 objetos que recoger en la incursión (FiR = encontrado en incursión) / 🎯 requisitos de armas y equipo (armas que usar, accesorios necesarios, equipo que llevar puesto — si hay muchos, pasa el ratón para ver la lista completa)</li></ul>
<p>Pulsa <b>«Todos los mapas»</b> en la cabecera para ver en una sola lista todo lo que necesitan tus misiones seleccionadas en todos los mapas (las cantidades se suman y cada objeto muestra sus mapas). «Este mapa» vuelve atrás.</p>
<p>El <b>temporizador de incursión</b> encima del mapa cuenta hacia atrás el tiempo límite del mapa (amarillo a los 5 min, rojo a los 2 min).</p>
</div></details>

<details><summary>7. Capítulos de la historia</summary><div>
<p>Además de las misiones de comerciantes, hay una <b>lista de objetivos</b> para los capítulos de la historia (Tour / Falling Skies / Batya / The Unheard / Blue Fire / They Are Already Here / Accidental Witness / The Labyrinth / The Ticket / Boreas). Abre <b>«Historia»</b> en la barra lateral para ver los objetivos de cada capítulo.</p>
<ul>
<li>Marca los objetivos para llevar tu progreso (separado por modo). También hay botones «Completar todos los objetivos principales» y «Borrar todo».</li>
<li>Pulsa <b>📍</b> en un capítulo para ver en el mapa sus objetivos pendientes (marcadores cuadrados 📖 y zonas del mismo color). Pulsa el <b>nombre del mapa</b> junto a un objetivo para ir allí. Haz clic en un marcador para ver sus objetivos y pulsa <b>✓</b> para darlos por hechos. Los objetivos sin lugar fijo, Icebreaker y algunos lugares que no pudimos comprobar no tienen marcador. Las descripciones las ha traducido esta herramienta del inglés (pueden diferir del texto del juego). Pasa el ratón por encima de una descripción para ver el original en inglés.</li>
<li>Las misiones de comerciantes que requieren un objetivo de la historia llevan la marca <span class="k">📖</span> (las no cumplidas muestran el requisito; ✓ cuando está cumplido).</li>
<li>La importación de TarkovTracker también trae los capítulos completados.</li>
</ul></div></details>

<details><summary>8. Importar de TarkovTracker</summary><div>
<p>Para quienes ya llevan su progreso en TarkovTracker: importa de una vez las misiones completadas y fallidas, los objetivos completados y tu nivel.</p>
<ol>
<li>Abre la <a href="https://tarkovtracker.org/settings#backup-restore" target="_blank" rel="noopener">página de copias de seguridad de TarkovTracker</a> y pulsa «<b>Exportar copia de seguridad</b>» para guardar el <b>.json</b>.</li>
<li>Aquí, abre «Capas / Compartir», pulsa <b>Importar de TarkovTracker</b> y elige el archivo (o pégalo).</li>
<li>Revisa el resumen y pulsa <b>Importar</b>. Puedes elegir «Solo añadir / Sobrescribir» y deshacerlo justo después.</li>
</ol>
<p>El archivo se procesa solo en tu navegador y no se envía a ningún sitio. Se guarda en el <b>mismo modo que el perfil elegido</b> del archivo (el progreso de PvE va a PvE; si es distinto del modo que estás viendo, se aplica al cambiar). Si no usas TarkovTracker, ignora esto — también puedes marcar lo completado a mano con ○/✓.</p>
</div></details>

<details><summary>9. Enlaces para compartir</summary><div>
<p>«Crear enlace» copia el estado actual (modo, misiones seleccionadas, completadas, nivel, pines propios, mapa, extracciones elegidas) como URL. Un amigo que lo abra o lo pegue en «Cargar código» recibe el mismo estado. Las misiones fallidas y los objetivos completados no se comparten.</p>
<p><b>Compartir en 𝕏</b>: abre una publicación de X con tus misiones seleccionadas (nombre del mapa y cantidad). Puedes editar el texto antes de publicar.</p>
<p><b>📺 Overlay para stream</b>: una vista transparente que puedes poner encima de tu stream en OBS, etc. Solo muestra los objetivos de tus misiones seleccionadas en el mapa actual. Sigue los pasos de su ventana y pega la URL en una fuente «Navegador» de OBS. Abierta como otra ventana en el mismo navegador, se actualiza sola cada vez que cambias tu selección.</p>
</div></details>

<details><summary>10. Actualizar datos y problemas</summary><div><ul>
<li><b>Copia de seguridad</b>: tu progreso (misiones seleccionadas, completadas, nivel, casillas, pines propios, etc.) solo se guarda en este navegador. Antes de borrar los datos del navegador o cambiar de PC, guárdalo en un archivo con <b>Exportar copia</b> en «Capas y compartir» y pulsa <b>Importar copia</b> en el nuevo sitio (sustituye los datos actuales por el contenido del archivo). Si tienes progreso pero llevas 30+ días sin copia, aparece un pequeño aviso arriba en la columna izquierda («Más tarde» lo oculta 14 días).</li>
<li><b>Actualizar datos</b>: púlsalo tras un wipe o cuando salgan misiones nuevas. Actualiza misiones, extracciones, apariciones de jefes, etc. (además se actualiza solo una vez al día, más o menos).</li>
<li><b>🔄 Reiniciar tras un wipe</b>: púlsalo cuando un wipe te deje a cero. Borra de una vez las misiones completadas, el nivel, las misiones seleccionadas, etc. del modo actual (tú eliges qué borrar). Se puede deshacer durante 7 días.</li>
<li>Si los datos no cargan: revisa la conexión y pulsa «Actualizar datos». Si no se pueden cargar, se usan los datos incluidos y se muestra «⚠ desactualizado».</li>
<li>El mapa se ve negro: el servidor de imágenes está saturado — espera un poco y recarga.</li>
<li>El gráfico del mapa no coincide con el nuevo diseño (p. ej. Lighthouse): el gráfico seguirá siendo el antiguo hasta que tarkov.dev lo actualice; aparece un aviso encima del mapa.</li>
<li>Los nombres de misiones, objetos, mapas y extracciones aparecen en español, como en el juego (traducción de tarkov.dev; donde no la hay, en inglés).</li>
<li><b>Estadísticas</b>: para saber qué mejorar, contamos de forma anónima solo las visitas, cuántas veces se usa cada función, aproximadamente cuánto tiempo está abierta la página y cuánto tardó en cargar (GoatCounter, sin cookies). Los nombres de las misiones que eliges, tu progreso y lo que escribes nunca se envían.</li>
<li>Puedes enviar peticiones, errores y comentarios con el botón «💬 Enviar comentario / petición» a la derecha, al final de las pestañas de mapas (o con el botón de abajo de esta ventana).</li>
</ul></div></details>

<details><summary>11. Seguridad (¿miedo a un baneo?)</summary><div>
<p>Esta herramienta es una <b>página web totalmente independiente</b> — un mapa externo que simplemente abres en el navegador, el mismo tipo de herramienta que tarkov.dev.</p>
<ul>
<li><b>Nunca toca</b> el programa del juego, su memoria, sus archivos ni su tráfico de red (no lee, no modifica, no inyecta nada).</li>
<li>No graba tu pantalla ni lee los registros del juego. No saca nada del juego ni sigue tu posición.</li>
<li>Solo usa <b>datos y mapas públicos de tarkov.dev</b> y las misiones que tú eliges. Tu selección y tu progreso se guardan solo en tu propio navegador.</li>
<li>No hay nada que instalar ni ninguna función que controle o automatice el juego.</li>
</ul>
<p>Funciona de forma completamente distinta a las herramientas que leen o modifican los datos del juego (trampas). Aun así, es una <b>herramienta no oficial hecha por fans</b>, sin aprobación de Battlestate Games (BSG), así que no podemos prometer que nunca pase nada — si tienes dudas, lee los términos oficiales de BSG.</p>
</div></details>

<p class="muted">Esta herramienta nunca interfiere con el juego (no lee la memoria ni inyecta nada). Usa datos y mapas públicos de tarkov.dev (mapas: CC BY-NC-SA 4.0).</p>`,
  ttModeLabel:"Modo de juego:", ttModePvp:"PvP", ttModePve:"PvE", ttModeSeasonal:"Temporada",
  ttSummary:(lv,c,cKnown,f,o,st)=>`Nivel <b>${lv||"-"}</b> / misiones completadas <b>${c}</b> (${cKnown} reconocidas aquí) / fallidas <b>${f}</b> / objetivos completados <b>${o}</b> / objetivos de historia <b>${st}</b>`,
  storySection:"📖 Historia", storyHint:"Pulsa 📍 en un capítulo para ver en el mapa sus objetivos pendientes. Pulsa el nombre del mapa junto a un objetivo para ir allí (los que no tienen un lugar fijo, como hablar o entregar, no lo llevan). Las descripciones las ha traducido esta herramienta del inglés (pueden diferir del texto del juego). Pasa el ratón por encima de una descripción para ver el original en inglés.",
  storyShowBtn:(n,on)=>on?`📍 En el mapa (quedan ${n}) — pulsa para ocultar`:`📍 Mostrar este capítulo en el mapa (quedan ${n})`, storyPlaceTip:"Ver este lugar en el mapa", storyNotOnMap:"ninguno en este mapa", storyMarkDone:"Marcar como hecho (pulsa otra vez para deshacer)", storyHideBtn:"📖 Ocultar los marcadores de este capítulo", storyNoLeft:"Todos los objetivos con lugar de este capítulo ya están hechos",
  storyNone:"No se pudieron cargar los datos de la historia (pulsa Actualizar datos).", storyOptional:"opcional",
  storyDoneAll:"Completar todos los objetivos principales", storyClear:"Borrar todo", storyReqLabel:"Requiere objetivo de historia:",
  ttMerge:"Solo añadir (mantener lo que ya completé)", ttOverwrite:"Sobrescribir (igual que TarkovTracker)",
  ttLevelLabel:lv=>`Importar también el nivel (Nv ${lv})`,
  ttRun:"Importar", ttClose:"Cerrar", ttUndoBtn:"Deshacer la última importación",
  ttDoneMsg:(c,f,o,st)=>`Importado: ${c} completadas / ${f} fallidas / ${o} objetivos / ${st} objetivos de historia`,
  ttUndoneMsg:"Restaurado.",
  failBadge:"✗ fallida", lockedBadge:"✗ bloqueada",
  failExclusive:(n)=>`Esta misión falla si completas: ${n}`,
  failGenShoot:"Tiene una condición de fallo por matar ciertos objetivos", failGenStanding:"Puede fallar según tu reputación con el comerciante",
  failGenPlant:"Tiene una condición de fallo al colocar objetos", failGenUse:"Tiene una condición de fallo al usar objetos",
  failGenExtract:"Falla si mueres o sales de la incursión sin extraer", failGenVisit:"Tiene una condición de fallo", failGenOther:"Tiene una condición de fallo",
  prepHeader:mjp=>`Revisión previa — ${mjp}`,
  prepEmpty:"En este mapa no necesitas llaves ni tienes que recoger nada (solo pines).",
  prepKeys:"🔑 Llaves que llevar", prepBring:"📤 Llevar (colocar/marcar)", prepCollect:"📥 Encontrar allí",
  prepHeaderAll:"Revisión previa — todos los mapas", prepAllBtn:"Todos los mapas", prepOneBtn:"Este mapa", prepAllTip:"Muestra lo que necesitan todas las misiones seleccionadas en todos los mapas", prepOneTip:"Volver al mapa que estás viendo",
  prepAnyMap:"Cualquier mapa", prepEmptyAll:"Tus misiones seleccionadas no necesitan llaves, objetos que recoger ni equipo.",
  bkNote:"Tu progreso (misiones seleccionadas y completadas, nivel, etc.) se guarda automáticamente solo en este navegador. Expórtalo antes de cambiar de dispositivo o borrar los datos del navegador.",
  bkRemind:d=>`Llevas ${d}+ días sin copia de seguridad. ¿Guardar el progreso ahora?`, bkRemindNow:"Exportar", bkRemindLater:"Más tarde",
  bkExportBtn:"Exportar copia", bkImportBtn:"Importar copia", bkExported:n=>`Copia exportada (${n} ${s(n,"elemento","elementos")})`, bkBad:"Este archivo no se puede leer como copia de seguridad.", bkConfirm:n=>`¿Importar la copia (${n} ${s(n,"elemento","elementos")})? Tu selección actual, misiones completadas, nivel, casillas, pines propios, etc. se sustituirán por el contenido del archivo.`, bkReplaced:"Importado. Recargando…",
  collapseBtn:"◀ Mapa más grande", collapseTip:"Plegar el panel izquierdo para agrandar el mapa (plegado, ▶ arriba a la izquierda del mapa lo vuelve a abrir)", reopenTip:"Abrir el panel izquierdo",
  pickTitle:"Elegir misiones", pkCollapseTip:"Plegar solo esta columna (Elegir misiones)", pkReopenBtn:"🗂 Elegir misiones", pkReopenTip:"Abrir la columna «Elegir misiones»",
  filtSection:"Filtros y búsqueda", settingsSection:"Ajustes (capas, compartir, copia de seguridad)", selEmpty:"Aquí aparecen tus misiones seleccionadas con los distintivos A / B / C… (elige misiones en la columna «Elegir misiones» de la derecha).", chipTip:l=>`Pin del mapa «${l}»`,
  mapSumFoldTip:"Clic para plegar / desplegar",
  mapSumTitle:"Resumen por mapa (misiones seleccionadas)", mapSumBest:"Mejor", mapSumCount:(t,o)=>`${t} ${s(t,"misión","misiones")} · ${o} ${s(o,"objetivo","objetivos")}`, mapSumDoable:"Mapas con más misiones que puedes aceptar ahora:",
  prepGear:"🎯 Requisitos de armas y equipo", gearWeapons:"Armas", gearMods:"Accesorios necesarios", gearWear:"Llevar puesto", gearNotWear:n=>`No llevar el equipo indicado (${n} ${s(n,"pieza","piezas")})`, gearMore:n=>`+${n} más`,
  pinPromptAdd:"Nota para este pin (p. ej. cuidado con el francotirador / punto de descanso)",
  pinPromptEdit:"Editar nota",
  pinPopupMemo:"Nota", pinPopupEmpty:"<span style='color:#888'>(ninguna)</span>",
  pinEdit:"Editar", pinDelete:"Borrar",
  mapLoading:jp=>`Cargando ${jp}…`,
  mapAttribution:'Mapa: <a href="https://tarkov.dev" target="_blank">tarkov.dev</a> (CC BY-NC-SA)',
  lighthouseArtCredit:'Gráfico del mapa de Lighthouse: <a href="https://reemr.se/Lighthouse/" target="_blank" rel="noopener">RE3MR (re3mr.com)</a> (<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>, convertido para esta herramienta)',
  askMsg:"¡Gracias por usar Tarkov Task Map! Si tienes un minuto, cuéntanos qué te ayuda y qué te gustaría ver (anónimo).", askSend:"💬 Enviar comentario", askClose:"Cerrar",
  fetchingFirst:"Cargando los datos más recientes de json.tarkov.dev… (la primera vez tarda un poco)",
  fetchingData:"Cargando los datos más recientes de json.tarkov.dev…",
  fetchFailed:msg=>`<div class="err">No se pudieron cargar los datos.<br>${msg}<br><br>Revisa la conexión y pulsa «Actualizar datos».</div>`,
  fetchFailedAlert:msg=>`Error al cargar: ${msg}`,
  staleData:"⚠ Desactualizado: ", updatedData:"Actualizado: ",
  leafletLoadError:'<div class="err">No se pudo cargar la biblioteca del mapa (Leaflet).<br>Revisa tu conexión a internet y recarga la página.</div>',
  noTaskData:"Los datos de misiones están vacíos",
  bodyHead:"Cabeza", bodyThorax:"Tórax", bodyStomach:"Estómago", bodyLeftArm:"Brazo izquierdo", bodyRightArm:"Brazo derecho", bodyLeftLeg:"Pierna izquierda", bodyRightLeg:"Pierna derecha",
  condShoot:parts=>"Impacto: " + parts.join("/"),
  condDistIn:v=>`a menos de ${v} m`, condDistOut:v=>`a más de ${v} m`,
  condWeaponOnly:n=>`solo ciertas armas (${n})`, condWearing:"llevar cierto equipo", condNotWearing:"quitarse cierto equipo",
  condTimeRange:(a,b)=>`${a}:00–${b}:00`, condKillCount:n=>`Bajas×${n}`,
  attrErgo:"Ergonomía", attrAccuracy:"Precisión (MOA)", attrDurability:"Durabilidad", attrRecoilV:"Retroceso vert.",
  attrRecoilH:"Retroceso horiz.", attrWeight:"Peso", attrEffDist:"Alcance efectivo", attrMagCap:"Capacidad del cargador", attrMuzzleV:"Velocidad de salida", attrRecoil:"Retroceso", attrHeight:"Alto (casillas)", attrWidth:"Ancho (casillas)",
  objVisit:"Visitar un lugar", objFindItem:"Encontrar objeto", objFindQuestItem:"Encontrar objeto de misión",
  objGiveItem:"Entregar objeto", objGiveQuestItem:"Entregar objeto de misión", objPlantItem:"Colocar objeto",
  objPlantQuestItem:"Colocar objeto de misión", objMark:"Marcar", objShoot:"Eliminar (matar)",
  objExtract:"Extraer del lugar", objBuildWeapon:"Montar arma", objUseItem:"Usar objeto",
  objSellItem:"Publicar en el Mercadillo", objExperience:"Cumplir una condición", objSkill:"Alcanzar nivel de habilidad",
  objTraderLevel:"Nivel de lealtad del comerciante", objTraderStanding:"Reputación con el comerciante",
  objTaskStatus:"Estado de otra misión", objDialogue:"Diálogo", objGlobalVariable:"Marca de progreso",
  // 𝕏 で共有・配信用の表示(?obs=1)
  xShareBtn:"Compartir en 𝕏", xShareTip:"Abre una publicación de X sobre tus misiones seleccionadas (puedes editar el texto antes de publicar)",
  xShareText:(map, n, first)=>`Hoy ${n} ${s(n,"misión","misiones")} en ${map} (${first}${n > 1 ? " y más" : ""}). Objetivos y extracciones en un solo mapa`,
  xShareGeneric:"Planeando mis misiones de Tarkov: objetivos y extracciones en un solo mapa", obsBtn:"📺 Overlay para stream", obsTip:"Overlay transparente para OBS y otros programas de streaming",
  obsTitle:"Overlay para stream (OBS, etc.)",
  obsHow:`<ol><li>En OBS, pulsa <b>+</b> en «Fuentes» y añade una fuente de <b>Navegador</b>.</li><li>Pega la URL de abajo en <b>URL</b> y pon un tamaño de unos <b>450</b> × <b>700</b>.</li><li>El fondo es transparente. Solo muestra los objetivos de tus misiones seleccionadas en el mapa actual (con las mismas letras A, B, C que los marcadores del mapa).</li></ol>`,
  obsCopyBtn:"Copiar URL", obsCopied:"Copiada",
  obsNote:"Si cambias de misiones o de mapa, vuelve a copiar la URL y reemplázala en OBS (OBS guarda sus datos aparte de este navegador, así que no se actualiza solo).",
  obsWindowBtn:"Abrir en otra ventana (se actualiza sola)",
  obsWindowNote:"Abierta como otra ventana en este navegador, cambia cada vez que cambias de misiones o de mapa en la herramienta. Ponla en un segundo monitor o captúrala en OBS con «Captura de ventana».",
  obsCount:n=>`${n} ${s(n,"misión","misiones")}`, obsEmpty:"No hay misiones seleccionadas en este mapa", obsHelpBar:"Overlay para stream (este aviso no aparece dentro de OBS; × para cerrar)",
  // 新しくなったこと・お礼
  newsTip:"Novedades", newsThanksTitle:"Gracias",
  newsThanksBody:"Gracias a todas las personas que han enviado comentarios, informes de errores y correcciones de traducción. Con esos mensajes la herramienta mejora.",
  newsTrNote:"Los idiomas distintos del japonés y el inglés se basan en traducción automática. Si algo suena raro, avísame con «🌐 Corregir traducción» en el formulario de comentarios.",
  newsNames:"Con su permiso:",
  newsThanksHow:"¿Quieres que tu nombre (o apodo) aparezca aquí? Escribe «Pueden poner mi nombre: ___» en el formulario de comentarios.",
  keySection:"🔑 Ubicación de llaves", keySearchPh:"Buscar llave (p. ej. 314)", keyHint:"Elige una llave y cada puerta que abre tendrá un marcador 🔑. Puedes elegir todas las que quieras.", keyNoHit:"Ninguna llave coincide", keyMore:n=>`${n} más: escribe más para acotar`, keyNoLoc:"Sin datos de ubicación", keyOtherMap:m=>`En un mapa que esta herramienta no tiene: ${m}`, keyCount:n=>`${n} ${n === 1 ? "cerradura" : "cerraduras"}`, keyRemove:"Quitar", keyRemoveBtn:"🔑 Quitar esta llave", keyClearAll:"Quitar todas las llaves", keyChoose:"🔑 Mostrar todas las puertas de esta llave", keyShowTip:"Mostrar en el mapa las puertas que abre esta llave", keyLabel:"Llave", keyUnknown:"desconocida", keyTasks:"Misiones que la necesitan", keyNotOnMap:"no está en este mapa", keyMapSwitched:m=>`Cambiado a ${m}`, lockKindDoor:"Puerta", lockKindTrunk:"Puerta / maletero de coche", lockKindContainer:"Contenedor", lockKindOther:"Cerradura", news1205:"🗺 Ahora puedes mostrar en el mapa los lugares de botín (cajas fuertes, PC, chaquetas, cajas de armas, alijos…): «Lugares de botín» en Capas. La revisión previa también indica cuántos marcadores, cámaras Wi-Fi, etc. llevar (petición de un usuario).", posHintTitle:"🆕 Novedad: Dónde estoy", posHintText:"Haz una captura en el juego (Impr Pant) durante una incursión y tu posición y orientación aparecerán en el mapa.", posHintTry:"📍 Probar", posTipsTitle:"⚠ Consejos sobre capturas", posTipsHtml:"<ul><li>Solo las capturas hechas <b>durante una incursión</b> con la <b>tecla del juego</b> (Impr Pant por defecto) incluyen tu posición. Las capturas de Windows (Win + Mayús + S, etc.), las de Steam (F12) y las hechas en menús no.</li><li>Si <b>Impr Pant abre la Herramienta Recortes de Windows</b>, Windows se queda con la tecla (opción predeterminada en Windows 11). En Tarkov, ve a Ajustes → Controles y asigna «Captura de pantalla» a una tecla libre como <b>F11</b>. O desactiva en Configuración de Windows → Bluetooth y dispositivos → Teclado la opción que hace que Impr Pant abra la captura de pantalla.</li><li>En la versión de Steam, F12 también guarda la misma captura en Steam.</li><li>La carpeta aparece tras tu primera captura en el juego. Con OneDrive está en «OneDrive → Documentos → Escape from Tarkov → Screenshots».</li></ul>", allFloors:"Mostrar pines de todas las plantas", allFloorsTip:"Muestra también los objetivos de otras plantas, atenuados y con una etiqueta como «2F». Haz clic en uno para cambiar a su planta.", news1218:"🏢 Nueva opción junto a los botones de planta: «Mostrar pines de todas las plantas». Los objetivos de otras plantas aparecen atenuados con una etiqueta como «2F», así los ves todos sin cambiar de planta (petición de un usuario).", repTitle:"📮 Respuestas a peticiones", repIntro:"Peticiones enviadas por el buzón de opiniones y nuestras respuestas. Nunca publicamos lo que escribiste, solo un breve resumen.", repGot:"Recibido", repSt_done:"Hecho", repSt_fixed:"Corregido", repSt_exists:"Ya existe", repSt_later:"En estudio", repSt_no:"No es posible por ahora", rep1217q:"Mostrar todos los pines de misiones sin importar la planta elegida (cambiar de planta con Alt+Tab en plena incursión es un engorro)", rep1217a:"Junto a los botones de planta, encima del mapa, está la opción «Mostrar pines de todas las plantas». Al activarla, los objetivos de otras plantas aparecen atenuados con una etiqueta como «2F»; haz clic en uno para cambiar a esa planta.", rep1209q:"Mostrar mi posición actual en el mapa", rep1209a:"Añadimos «📍 Dónde estoy». Haz una captura en el juego durante la incursión: la herramienta lee la posición y la orientación del nombre del archivo y muestra una flecha en el mapa. Si eliges una vez tu carpeta de capturas, se actualiza con cada captura.", rep1208q:"Marcar objetivos sueltos como hechos (p. ej. Chumming abarca Woods y Customs: una parte hecha y la otra no)", rep1208a:"Haz clic en el pin de un objetivo y pulsa el botón ✓: solo ese objetivo queda hecho, su pin desaparece y sale de la revisión previa a la incursión.", rep1205q:"Mostrar en la revisión previa cuántos marcadores o cámaras Wi-Fi hay que llevar", rep1205a:"La revisión previa ahora muestra cantidades como «×4» (p. ej. cámara Wi-Fi ×4, marcador MS2000 ×3).", rep1201q:"Mostrar los objetivos de la historia en el mapa", rep1201a:"En la sección 📖 de la izquierda, pulsa el 📍 de un capítulo para marcar sus objetivos pendientes. Los textos de los objetivos están en 10 idiomas. Icebreaker y los lugares que no podemos verificar no se muestran.", rep1121q:"Los números de ruta no aparecían y se saltaban los pines de otras plantas (p. ej. Customs: The Courier → Golden Swag en los dormitorios). 2 informes de errores", rep1121a:"Corregido. Los pines de otras plantas ahora entran en la ruta, atenuados con una etiqueta como «2F»; haz clic para mostrar esa planta. La leyenda muestra el orden.", news1218r:"📮 Nuevo en el buzón de opiniones: «Respuestas a peticiones». Respondemos a cada petición: si ya está hecha o si ya existía (desde 💬).", exNames:"Mostrar nombres en el mapa", exNamesTip:"Mantiene visibles los nombres de las extracciones y los tránsitos junto a sus marcadores.", wipeBtn:"🔄 Reiniciar tras un wipe", wipeTip:"Cuando un wipe te deja a cero, borra de una vez las misiones completadas, el nivel y más", wipeTitle:"🔄 Reiniciar tras un wipe", wipeLead:m=>`Borra lo que marques de tu progreso en el modo actual (${m}). Para otro modo, cámbiate primero a ese modo y vuelve a abrir esto.`, wipeItemTasks:n=>`Misiones completadas / fallidas (${n}) y objetivos completados`, wipeItemStory:n=>`Objetivos de historia completados (${n})`, wipeItemLevel:n=>`Nivel del jugador (${n} → 1)`, wipeItemSel:n=>`Misiones seleccionadas (${n})`, wipeItemChecks:n=>`Marcas de la revisión previa (${n})`, wipeNothing:"No hay nada que borrar.", wipeKeep:"Se conservan los pines propios, tu lista de llaves, los ajustes de visualización y el progreso de los demás modos.", wipeRun:"Reiniciar", wipeDoneMsg:"Hecho. Si fue un error, pulsa «Deshacer» (disponible durante 7 días).", wipeUndoBtn:"Deshacer", wipeUndoNote:d=>`Todavía puedes deshacer el reinicio del ${d}.`, wipeUndoConfirm:"¿Volver a como estaba antes del reinicio? Se perderá todo lo que hayas marcado después.", wipeUndoneMsg:"Restaurado.", news1222:"🔄 Nuevo «Reiniciar tras un wipe»: borra de una vez las misiones completadas, el nivel y más de un modo (en «Ajustes (capas, compartir, copia de seguridad)», a la izquierda). Se puede deshacer durante 7 días.", news1221:"🚪 Nueva opción «Mostrar nombres en el mapa» en «Extracciones»: los nombres de las extracciones y los tránsitos quedan visibles junto a sus marcadores (petición recibida en sugerencias).", rep1221q:"Mostrar los nombres de las extracciones junto a sus marcadores, con opción de activarlo, sin tener que pasar el ratón para saber cuál es cuál", rep1221a:"Hemos añadido «Mostrar nombres en el mapa» en la sección «Extracciones», a la izquierda. Al activarlo, los nombres de las extracciones y los tránsitos quedan junto a sus marcadores. Desactivado, el nombre aparece ahora siempre al pasar el ratón por el marcador.", posTipsOpen:"Ver consejos", posBadMenu:"Esta captura no tiene posición (hecha fuera de una incursión, p. ej. en un menú). Haz una durante una incursión.", posBadSteam:"Las capturas de Steam no tienen posición. Usa la tecla de captura del juego.", posBadOther:"No parece una captura guardada por Tarkov (p. ej. una captura de Windows). Si Impr Pant abre la Herramienta Recortes, asigna la tecla de captura del juego a F11 u otra tecla libre.", posWrongFolder:"⚠ No hay capturas de Tarkov en esta carpeta. Elige «Documentos → Escape from Tarkov → Screenshots» (aparece tras tu primera captura en el juego).", posBtn:"📍 Dónde estoy", posTip:"Muestra tu posición y orientación en el mapa a partir de una captura del juego", posTitle:"📍 Mostrar mi posición en el mapa", posHow:`<ol><li>Durante una incursión, haz una <b>captura de pantalla</b> en el juego (tecla por defecto: <b>Impr Pant</b>).</li><li>Tarkov escribe tu posición y orientación en el <b>nombre del archivo</b> de la captura. Esta herramienta lee ese nombre y pone una flecha en el <b>mapa que tienes abierto</b> (cambia tú la pestaña del mapa).</li><li>Las imágenes no se envían a ningún sitio. Solo se lee el nombre del archivo.</li></ol>`, posFolderBtn:"📁 Elegir la carpeta de capturas", posFolderNote:"Ubicación: Documentos → Escape from Tarkov → Screenshots. Una vez elegida, la flecha se actualiza cada vez que haces una captura. Las capturas se acumulan; bórralas de vez en cuando.", posFolderNo:"Este navegador no puede vigilar una carpeta (Chrome, Edge y similares sí). Aun así, abajo puedes mostrar las capturas de una en una.", posResume:"📁 Volver a vigilar la carpeta", posStop:"Detener", posWatching:n=>`● Vigilando: ${n} (las capturas nuevas aparecen solas)`, posFileBtn:"🖼 Elegir imagen", posPastePh:"o pega un nombre de archivo (también puedes soltar la imagen en el mapa)", posShowBtn:"Mostrar", posClear:"Quitar posición", posBadName:"Ese nombre de archivo no contiene una posición. Usa una captura hecha en Tarkov durante una incursión.", posOutside:"Esa posición está fuera de este mapa. Comprueba que tienes abierta la pestaña del mapa correcto.", posAgo:n=>n < 1 ? "ahora mismo" : `hace ${n} min`, news1211:"📍 Ya puedes ver dónde estás en el mapa. Haz una captura en el juego durante una incursión y la herramienta lee la posición y la orientación del nombre del archivo y muestra una flecha. Elige una vez la carpeta de capturas y se actualizará con cada captura (petición de un usuario).", objDoneBtn:"✓ Marcar este objetivo como hecho", objUndoBtn:"↩ Marcar como no hecho", objDoneTag:"✓ Hecho", objDoneToast:"Objetivo marcado como hecho", objUndo:"Deshacer", objProg:(d,n)=>`Objetivos hechos: ${d}/${n}`, objProgTip:"Los objetivos marcados como hechos desaparecen del mapa y de la revisión previa. Para deshacerlo, activa «Mostrar completadas», pulsa el marcador y luego «↩ Marcar como no hecho».", news1209:"✓ Ahora puedes marcar objetivos sueltos de una tarea como hechos. Pulsa el marcador de un objetivo y luego «Marcar este objetivo como hecho»: el marcador desaparece y sus objetos salen de la revisión previa. Útil en tareas repartidas en dos mapas, cuando ya hiciste una parte (petición de un usuario).", news1206:"🚪 Las tareas que piden una extracción o un tránsito concretos (p. ej. V-Ex o tránsitos) ahora ponen su marcador justo en esa salida. Antes solo aparecían como texto abajo a la derecha del mapa.", news1203:"Las descripciones de los objetivos de la historia ya están en español (traducidas del inglés por esta herramienta; pueden diferir del texto del juego). Pasa el ratón por encima para ver el original en inglés.", news1202:"Nuevo: los objetivos de los capítulos de la historia se pueden ver en el mapa («📖 Historia», a la izquierda). Pulsa 📍 en un capítulo: los objetivos pendientes quedan marcados y el mapa y la planta cambian solos. Con ✓ en el marcador los das por hechos; también entran en los números de ruta. Las posiciones vienen de los datos públicos de szepiz (CC0), contrastados con otras fuentes. Icebreaker y algunos lugares dudosos no tienen marcador.", news1130:"Nuevo: «🔑 Ubicación de llaves» (a la izquierda). Elige una llave y cada puerta que abre queda marcada en el mapa; el mapa y la planta cambian solos. Busca por nombre, nombre corto o número de habitación; elige todas las llaves que quieras: también entran en los números de ruta.",
  pwLblPower:"Energía", pwLblGate:"Portón", pwLblDrain:"Drenaje", powerFor:n=>`Energía / panel de control: ${n}`, powerAt:(f,l)=>`Dónde activar: la etiqueta «⚡ ${l}» en el mapa${f ? " (" + f + ")" : ""}`, news1129:"Nueva página «Task items» con todos los objetos que entregas en las misiones (cuántos, si deben ser FIR y para qué misión), arriba en la lista de misiones. Las páginas de misiones por mapa ahora tienen un botón que abre la herramienta en ese mapa. Consejo: haz clic en una nota 📌 (añadida con clic derecho) para editarla o borrarla.", news1121:"Corregido: la ruta numerada se saltaba los marcadores de otras plantas (p. ej., Customs: The Courier → Golden Swag en los dormitorios). Ahora los marcadores de otras plantas también se numeran, semitransparentes y con una etiqueta como «2F»; haz clic para ver esa planta. La leyenda muestra el orden de la ruta. ¡Gracias por avisar!", news1117b:"Corregido: en Shoreline, Customs y otros mapas, los marcadores de misiones al aire libre se trataban como «subterráneo» o «2F» y el mapa se abría en una planta oscura. Las plantas ahora siguen las mismas reglas que tarkov.dev, y las extracciones subterráneas (Old Gas Station en Customs, D-2 en Reserve, etc.) aparecen en la planta correcta.", news1117:"Las extracciones de The Lab ahora aparecen en la planta correcta (sótano / 2F), y los puntos de energía, portón y drenaje están marcados en el mapa con etiquetas «⚡ Energía», etc. (también D-2 y otras en Reserve).", news1116:"Corregido el mapa de The Lab, que se mostraba demasiado grande y desplazaba los marcadores (todas las plantas).", news1116b:"Las misiones «To the Light» de Mechanic (Trust but Verify, etc.) aún no se muestran porque todavía no están en la fuente de datos (tarkov.dev). Aparecerán automáticamente cuando se añadan.", news1115:"Añadido el coreano.", news1114:"Nuevo botón «Compartir en 𝕏» y overlay para stream (una vista transparente para OBS, etc.).",
  news1112:"Añadidos el español y el turco, «📲 Instalar como app» y «🌐 Corregir traducción» en el formulario de comentarios.", news1104:"Añadido el alemán.",
  news1027:"Nuevas páginas con todas las misiones (objetivos, lugares y recompensas; en inglés), mejor vista en el móvil, y polaco y portugués.",
  news1016:"Añadida al mapa la extracción «Road to Military Base V-Ex» de Faro.",
  news1013:"Las extracciones con requisitos (equipo de escalada, sin mochila, de pago, etc.) ahora tienen una insignia, y los tránsitos muestran su destino y requisitos.",
  };
})();
