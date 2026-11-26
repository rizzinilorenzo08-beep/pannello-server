import "./App.css";
import { sistema, servers, avvisi } from "./dati";
import { contaPerStato, cpuMedia, piuLento, trovaServer } from "./calcoli";
import Intestazione from "./Intestazione";
import Riepilogo from "./Riepilogo";
import GrigliaServer from "./GrigliaServer";
import ServerInEvidenza from "./ServerInEvidenza";
import Avvisi from "./Avvisi";

function App() {
  const online = servers.filter((s) => s.online).length;
  const ok = contaPerStato(servers, "ok");
  const attenzione = contaPerStato(servers, "attenzione");
  const critici = contaPerStato(servers, "critico");
  const offline = contaPerStato(servers, "offline");
  const mediaCpu = cpuMedia(servers);
  const lento = piuLento(servers);

  const cercato = "db-01";
  const serverTrovato = trovaServer(servers, cercato);

  return (
    <div className="pannello">
      <Intestazione
        nome={sistema.nome}
        aggiornato={sistema.aggiornato}
        online={online}
        totale={servers.length}
      />
      <Riepilogo
        ok={ok}
        attenzione={attenzione}
        critici={critici}
        offline={offline}
        mediaCpu={mediaCpu}
        lento={lento}
      />
      <GrigliaServer servers={servers} />
      <ServerInEvidenza cercato={cercato} server={serverTrovato} />
      <Avvisi elenco={avvisi} />
    </div>
  );
}


/*
RISPOSTA ALLE DOMANDE
(1)
1. Con 7 server nella griglia se ne vedono solo 6 perché gli indici da 0 a 5 sono scritti
   manualmente; con 5 l'app va in errore perché servers[5] vale undefined (il codice "elabora" un server (un'entità) che nopn esiste.

2. L'interfaccia dichiarativa con flusso unidirezionale: i componenti mostrano i dati
   ricevuti via props, quindi cambiando i dati in App si aggiornano tutti da soli.
(2)
1. Non si fa perché le props sono di sola lettura: online vive in App ed è App che deve
   cambiarlo. Per modificare i dati e aggiornare la pagina manca ancora lo stato (useState).

2. Perché sia Riepilogo sia SchedaServer partono dallo stesso array servers in App e usano
   la stessa funzione statoServer, quindi producono sempre risultati coerenti.

3. BadgeStato: ricevendo solo la stringa stato non dipende dall'oggetto server, resta più
   semplice e può essere riutilizzato ovunque serva un badge.
*/





export default App;
