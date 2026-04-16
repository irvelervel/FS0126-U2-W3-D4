const footerYear = function () {
  const span = document.getElementById('year')
  span.innerText = new Date().getFullYear()
}

// ENDPOINT DI OGGI -> 'https://striveschool-api.herokuapp.com/api/agenda'
const concertsURL = 'https://striveschool-api.herokuapp.com/api/agenda'
// su questo endpoint oggi potremo fare chiamate GET, POST, PUT e DELETE

const getConcerts = function () {
  // in questa funzione recupererò i concerti esistenti tramite chiamata HTTP con metodo GET
  fetch(concertsURL, {
    // method: 'GET'
    // body:
    // headers: {
    //     Authorization
    // }
  })
    .then((response) => {
      // qui se non altro il server ci ha risposto!
      if (response.ok) {
        // qui entrate non solo se avete ricevuto la response, ma solo se questa response conteneva
        // il dato che volevate!
        // proseguiamo ad ESTRARRE il JSON da questa response che è OK
        return response.json()
      } else {
        // avete ricevuto dal server un 401, 403, 404, 500
        // per evitare di duplicare anche qui la gestione dell'errore (che intendo configurare nel blocco catch)
        // mi teletrasporto nel blocco catch, sollevando a mano un'ECCEZIONE
        throw new Error('Response NON ok')
      }
    })
    .then((data) => {
      // se finisco qui, l'operazione di ESTRAZIONE JSON è andata a buon fine!
      console.log('ARRAY DI CONCERTI ESISTENTI', data)
    })
    .catch((error) => {
      // qui significa che abbiamo riscontrato un problema
      console.log('ERRORE NELLA FETCH', error)
    })
}

footerYear()
getConcerts()
