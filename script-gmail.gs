// Lista las empresas que te escriben. Solo consulta fechas y remitentes: no envía, no borra y no manda nada fuera.
function listaEmpresas() {
  const busqueda = 'newer_than:1y {category:promotions unsubscribe "darse de baja" "darte de baja" "cancelar suscripción" "cancelar la suscripción"}';
  const empresas = Object.create(null);
  const desde = Date.now() - 365 * 86400000;
  for (let i = 0; i < 1000; i += 100) {
    const hilos = GmailApp.search(busqueda, i, 100);
    if (!hilos.length) break;
    GmailApp.getMessagesForThreads(hilos).forEach(function (mensajes) {
      mensajes.forEach(function (mensaje) {
        if (mensaje.getDate().getTime() < desde) return;
        const de = mensaje.getFrom();
        const correo = ((de.match(/<([^<>]+)>/) || [null, de])[1].match(/[^\s<>"]+@[^\s<>"]+/) || [''])[0].toLowerCase();
        if (!correo) return;
        const p = correo.split('@')[1].split('.');
        const n = p.length > 2 && /^(com|co|org|gob|edu|net)$/.test(p[p.length - 2]) ? 3 : 2;
        const web = p.slice(-n).join('.');
        const nombre = de.replace(/<.*>/, '').replace(/["|]/g, '').trim() || web;
        if (!/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/.test(web)) return;
        if (!empresas[web]) empresas[web] = nombre + ' | ' + web;
      });
    });
  }
  const lista = Object.values(empresas).sort();
  console.log(lista.length ? lista.join('\n') : 'No he encontrado empresas.');
}
