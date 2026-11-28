// ============================================================
// QUI SI MODIFICA TUTTO CIÒ CHE CAMBIA NEL TEMPO.
// Salva il file e ricarica la pagina: il sito si aggiorna.
// Più avanti questi dati possono arrivare da una tabella Supabase.
// ============================================================
window.SITO = {
  nome: "Gianluca Greco",
  dominio: "https://www.gianlucagreco.it",

  // Contatti: lascia vuoto "" ciò che non c'è ancora, il pulsante sparisce.
  telefono: "+393513955754",
  whatsapp: "393513955754",   // solo numero con prefisso, es. 393401234567
  email: "dottgrecogianluca22@gmail.com",

  // Sedi / zone. Puoi aggiungerne quante vuoi.
  sedi: [
    { nome: "Studio", indirizzo: "Via G. Di Vittorio 16", cap: "39100", citta: "Bolzano", note: "" }
  ],

  // Orari
  orari: [
    { giorni: "Lunedì – Venerdì", ore: "Su appuntamento" },
    { giorni: "Sabato", ore: "Su appuntamento" }
  ],

  // Listino: prezzo vuoto = "Su richiesta"
  prezzi: [
    { nome: "Valutazione posturale e del movimento", dettaglio: "Primo incontro: ascolto, anamnesi motoria e valutazione", prezzo: "" },
    { nome: "Percorso personalizzato", dettaglio: "Fitness, dimagrimento o longevity, costruito sui tuoi obiettivi", prezzo: "" }
  ],

  // Form di contatto -> tabella Supabase (lascia vuoto finché non è pronta)
  supabase: { url: "https://zawuvjzpavlasolgqyzr.supabase.co", anonKey: "sb_publishable_n-8apKFDevx9OeSzDUqPng_STxHs9Nw", tabella: "richieste" }
};
