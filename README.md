# Pias Tierhof

Lern-Apps für Pia (Klasse 6), mit eigenem Profil, Sternen, Coins und Tier-Automat.
Online: https://patrick-gfhl.github.io/lernapps-pia/

| Ordner | App | Thema |
| --- | --- | --- |
| `technik/` | Hof-Werkstatt | Technik |
| `religion/` | Hofkirche | Religion (evangelisch) |
| `geschichte/` | Steinzeit-Dorf | Jungsteinzeit |
| `museum/` | Hof-Museum | Quellen, Epochen, Steinzeiten |
| `bnt/` | Krabbel-Garten | Wirbellose, Wald, Pflanzen im Winter |
| `musik/` | Wolfs-Bühne | Peter und der Wolf |
| `bruch/` | Futterküche | Mathe: Rechnen mit Brüchen (Arbeit 22.01.2027) |

## Pflege

- **Neue App:** Ordner anlegen, in `index.html` unter `APPS` eintragen, in `sw.js` unter `FILES` ergänzen und die Nummer in `CACHE` hochzählen. Der Speicherschlüssel beginnt mit `pia` und einem Großbuchstaben, dann läuft der Geräte-Abgleich von selbst.
- **Arbeit geschrieben:** App-ID in `shared/profil.js` bei `GESPERRT` ergänzen. Üben geht weiter, Coins gibt es keine mehr.
- **Futterküche:** Die Aufgaben entstehen in `bruch/aufgaben.js` immer neu. Die Aufgaben der Buchseite stehen dort in `SEITE` und werden nie gestellt, damit die Seite ein echter Test bleibt. Das Datum der Arbeit steht in `bruch/index.html` (`ARBEIT`).
