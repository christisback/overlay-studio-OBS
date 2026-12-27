/* Overlay Studio — petit client du serveur WebSocket d'OBS (v5, intégré depuis OBS 28).
   connexionOBS({ port, mdp, abonnements, surPret(demande), surEvenement(type, donnees) }) : se reconnecte tout seul. */
function connexionOBS(o) {
  let ws, numero = 0;
  const enAttente = new Map();
  const sha = async t => btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))));
  const demande = (type, data) => new Promise(ok => {
    const id = 'r' + (++numero); enAttente.set(id, ok);
    ws.send(JSON.stringify({ op: 6, d: { requestType: type, requestId: id, requestData: data || {} } }));
  });
  (function connecte() {
    ws = new WebSocket('ws://127.0.0.1:' + (o.port || 4455));
    ws.onmessage = async ev => {
      const m = JSON.parse(ev.data), d = m.d;
      if (m.op === 0) {
        const id = { rpcVersion: 1, eventSubscriptions: o.abonnements || 0 };
        if (d.authentication) id.authentication = await sha(await sha((o.mdp || '') + d.authentication.salt) + d.authentication.challenge);
        ws.send(JSON.stringify({ op: 1, d: id }));
      } else if (m.op === 2) { if (o.surPret) o.surPret(demande); }
      else if (m.op === 7) { const ok = enAttente.get(d.requestId); enAttente.delete(d.requestId); if (ok) ok(d.responseData || {}); }
      else if (m.op === 5 && o.surEvenement) o.surEvenement(d.eventType, d.eventData || {});
    };
    ws.onclose = () => setTimeout(connecte, 3000);
  })();
  return { demande };
}
