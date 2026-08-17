/* Crea un oggetto agenda con una proprietà che comprenda una lista di contatti con un nome e un numero di telefono, ed abbia diverse funzionalità tra cui:
mostrare tutti i contatti dell’agenda
mostrare un singolo contatto
eliminare un contatto dall’agenda
aggiungere un nuovo contatto
Extra:
modificare un contatto esistente  
Se non riesci a fare l'extra in autonomia, puoi visionare il video-selfwork associato a questa esercitazione.

Suggerimento:

let rubrica = {
  'contacts': [
      {'nome': 'Nicola', 'telefono': '3331111111'},
      {'nome': 'Lorenzo', 'telefono': '3332222222'},
      {'nome': 'Paola', 'telefono': '3333333333'},
      {'nome': 'Jenny', 'telefono': '3334444444'}
  ],
  ...
} */

let agenda = {
  contacts: [
    { nome: "Nicola", telefono: "3331111111" },
    { nome: "Lorenzo", telefono: "3332222222" },
    { nome: "Paola", telefono: "3333333333" },
    { nome: "Jenny", telefono: "3334444444" }
  ],

  // Mostra tutti i contatti
  mostraContatti: function () {
    console.log(...this.contacts); //Il ... crea una copia dell'array al momento della stampa, altrimenti non vedo le modifiche
  },

  // Mostra un singolo contatto
  mostraContatto: function (nome) {
    let contatto = this.contacts.find(function (contatto) {
      return contatto.nome === nome;
    });

    console.log(contatto);
  },

  // Aggiunge un nuovo contatto
  aggiungiContatto: function (nome, telefono) {
    this.contacts.push({
      nome: nome,
      telefono: telefono
    });
  },

  // Elimina un contatto
  eliminaContatto: function (nome) {
    this.contacts = this.contacts.filter(function (contatto) {
      return contatto.nome !== nome;
    });
  },

  // Modifica un contatto
  modificaContatto: function (nome, nuovoNome, nuovoTelefono) {
    let contatto = this.contacts.find(function (contatto) {
      return contatto.nome === nome;
    });

    if (contatto) {
      contatto.nome = nuovoNome;
      contatto.telefono = nuovoTelefono;
    }
  }
};

agenda.mostraContatti();
console.log("\n\n");
agenda.aggiungiContatto("Dario", 123);
agenda.eliminaContatto("Nicola");
agenda.modificaContatto("Lorenzo", "Lorenzone", 123456)
agenda.mostraContatti();