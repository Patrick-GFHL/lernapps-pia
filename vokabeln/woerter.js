/* Englisch-Wörter für Pias Papageienhaus (Klasse 6).
   Aufbau eines Eintrags: [Englisch, Deutsch, Wortart, eigener Beispielsatz mit [Lücke], Extras]
   Wortart: n Nomen, v Verb, u unregelmäßiges Verb (mit p = simple past), a Adjektiv, d Adverb, k Bindewort,
            r Präposition, q Pronomen, z Zahl, f Fragewort, p Ausdruck
   Extras:  a = weitere richtige englische Schreibweisen     s = stimmt auch, ist aber nicht das gesuchte Wort
            d = weitere richtige deutsche Antworten          D = nur diese deutschen Antworten gelten (ersetzt die aus dem Text)
            t = deutsche Bedeutung, die auch stimmt, hier aber nicht gesucht ist
            n = Merkhilfe   f = Formen (Mehrzahl, simple past)   x = Anzeigeform   c = Kernform zum Bauen   id = eigene Kennung
            w = { Verwechslung: Erklärung }, wird als Hinweis gezeigt, wenn genau dieses falsche Wort kommt
   Die Reihenfolge der Pakete ist die Reihenfolge beim Lernen. neu: 1 = aktuelle Seiten, sie kommen zuerst.
   Neue Wörter einfach ergänzen. Kennungen entstehen aus dem englischen Wort und dürfen sich nicht ändern,
   sonst geht der Lernstand dieses Wortes verloren. */
window.VOKABELN = {
  stimme: ['en-GB', 'en-AU', 'en-US', 'en'],
  /* Überschriften mit den Seitenzahlen */
  texte: { aktuell: 'Seite 219 bis 221', verben: 'Seite 219 und 221', aelter: 'Ältere Seiten: Unit 1', aelterSeiten: 'Seite 211 bis 219' },
  /* Steht ein Test fest: { name: 'Vokabeltest', datum: '2027-01-15', neuBis: '2027-01-12', pakete: ['u2a', …] } */
  arbeit: null,
  packs: [

/* ===================== AKTUELL: UNIT 2 (S. 219 bis 221) ===================== */
{ id: 'u2a', name: 'Wie jemand ist', sub: 'Unit 2, Topic 1 · S. 220', neu: 1, w: [
["hard-working", "fleißig", "a", "My sister is very [hard-working]. She learns every day.", { n: "Darin stecken hard (hart) und working (arbeitend)." }],
["confident", "(selbst)sicher; zuversichtlich", "a", "You look very [confident] on that big horse.", { d: ["selbstbewusst"], n: "Gegenteil: shy (schüchtern).", w: { safe: "safe heißt „sicher“, wenn keine Gefahr da ist. Hier geht es um jemanden, der sich etwas zutraut." } }],
["make sb. do sth.", "jn. dazu bringen, etwas zu tun", "v", "You can't [make] a cat come to you.", { c: "make somebody do something", D: ["jemanden dazu bringen etwas zu tun", "dazu bringen", "jemanden zu etwas bringen", "jemanden etwas tun lassen"], f: "simple past: made", n: "Danach steht die Grundform ohne „to“: You make me laugh." }],
["laugh (at)", "lachen (über)", "v", "We all [laugh at] his funny hat.", { D: ["lachen", "lachen über", "über etwas lachen", "über jemanden lachen", "auslachen"], n: "Das gh klingt wie f. laugh at sb. heißt auch: jn. auslachen.", s: ["laugh about"] }],
["strong", "stark", "a", "My horse is very [strong]. It can pull a car.", { n: "In strong steckt ein o, in stark ein a." }],
["tall", "groß (Person); hoch (Gebäude)", "a", "My brother is so [tall] that he can see over the fence.", { D: ["groß", "hoch"], s: ["high"], n: "Menschen sind tall, nicht big! Gegenteil: short (klein).", w: { big: "Bei Menschen sagt man nicht big, das klingt nach „dick“." } }],
["reliable", "verlässlich, zuverlässig", "a", "Our old car is not very [reliable].", { n: "Endet auf -able, wie comfortable." }],
["patient", "geduldig", "a", "You must be [patient] with a young dog.", { n: "Gegenteil: impatient (ungeduldig). Als Nomen heißt patient: der Patient." }],
["impatient", "ungeduldig", "a", "Don't be so [impatient]! The cake isn't ready.", { n: "Das im- am Anfang bedeutet „nicht“. Gegenteil: patient." }],
["shy", "scheu, schüchtern", "a", "The little cat is [shy] and sits under the bed.", { n: "Gegenteil: confident (selbstsicher)." }],
["personality", "die Persönlichkeit; der Charakter", "n", "Every animal has its own [personality].", { n: "person (die Person) → personal (persönlich) → personality" }]
]},

{ id: 'u2b', name: 'Niemand, links und rechts', sub: 'Unit 2, Topic 1 · S. 220/221', neu: 1, w: [
["yourself", "du/dir/dich (selbst)", "q", "Did you draw this picture [yourself]?", { D: ["du selbst", "dich selbst", "dir selbst", "dich", "dir", "du", "selbst"], n: "myself = ich, mir, mich (selbst). yourself = du, dir, dich (selbst)." }],
["nobody", "niemand", "q", "[Nobody] knows where the cat is.", { x: "no one / nobody", a: ["no one"], d: ["keiner"], n: "no one sind zwei Wörter, nobody ist eins.", w: { nothing: "nothing heißt „nichts“. Hier geht es um Menschen." } }],
["no one else", "niemand anders, niemand sonst", "p", "[No one else] was at the stable.", { a: ["nobody else"], d: ["sonst niemand", "sonst keiner", "kein anderer", "niemand anderes"], n: "else = anders, sonst" }],
["everybody else", "alle anderen; jede/r andere; sonst jede/r", "p", "I was ill, but [everybody else] went swimming.", { a: ["everyone else"], D: ["alle anderen", "jeder andere", "jede andere", "sonst jeder", "sonst jede", "sonst alle", "alle andere"], n: "everybody = jeder, alle. else = anders, sonst" }],
["somebody else", "jemand anders", "p", "I can't help you today. Please ask [somebody else].", { a: ["someone else"], D: ["jemand anders", "jemand anderes", "jemand anderen", "jemand anderer", "ein anderer", "sonst jemand"], n: "somebody = jemand. else = anders, sonst" }],
["not … anything else", "nichts anderes; sonst nichts", "p", "I only want some water. I don't need [anything else].", { c: "not anything else", a: ["anything else"], s: ["nothing else"], n: "Bei einer Verneinung (don't, can't, not) steht anything, nicht nothing." }],
["what else", "was (sonst) noch", "p", "[What else] do you need from the shop?", { D: ["was noch", "was sonst noch", "was sonst"] }],
["think of sb./sth.", "an jn./etwas denken", "v", "At school I often [think of] my dog.", { c: "think of", D: ["an jemanden denken", "an etwas denken", "denken an", "an jemanden oder etwas denken", "denken", "sich etwas überlegen", "sich etwas ausdenken"], s: ["think about"], f: "simple past: thought of", n: "think of sth. heißt auch: sich etwas überlegen, sich etwas ausdenken.", w: { "think on": "„denken an“ heißt im Englischen nicht think on." } }],
["right", "rechts; nach rechts", "d", "Turn [right] after the bridge.", { t: ["richtig"], n: "right heißt auch „richtig“." }],
["left", "links; nach links", "d", "Look [left] before you cross the street.", { n: "left ist auch das simple past von leave." }],
["on the left", "links, auf der linken Seite", "p", "Our house is the blue one [on the left].", { a: ["on the left side"] }],
["on the right", "rechts, auf der rechten Seite", "p", "The door [on the right] is open.", { a: ["on the right side"] }],
["to the left of sb./sth.", "links von jm./etwas", "p", "The dog is sitting [to the left of] the cat.", { c: "to the left of", D: ["links von", "links von jemandem", "links von etwas", "links neben"], w: { "left from": "„links von“ heißt im Englischen nicht left from.", "to the left from": "„links von“ heißt im Englischen nicht left from." } }],
["to the right of sb./sth.", "rechts von jm./etwas", "p", "The lamp is [to the right of] my bed.", { c: "to the right of", D: ["rechts von", "rechts von jemandem", "rechts von etwas", "rechts neben"], w: { "right from": "„rechts von“ heißt im Englischen nicht right from.", "to the right from": "„rechts von“ heißt im Englischen nicht right from." } }],
["moon", "der Mond", "n", "The [moon] is very bright tonight.", { n: "Mit zwei o, wie in school." }]
]},

{ id: 'u2c', name: 'Retten, verlassen, heiraten', sub: 'Unit 2, Topic 2 · S. 221', neu: 1, w: [
["save", "retten; sparen; sichern (Daten)", "v", "We must [save] the little bird!", { D: ["retten", "sparen", "sichern", "daten sichern", "speichern"], n: "save an animal = retten, save money = sparen, save a file = sichern", w: { safe: "safe heißt „sicher“. Das Verb schreibt man mit v." } }],
["life", "das Leben", "n", "Our farm cats have a good [life].", { x: "life, pl lives", f: "Mehrzahl: lives (aus f wird v)", w: { live: "live ist das Verb „leben“. Das Nomen schreibt man mit f." } }],
["underwater", "unter Wasser, Unterwasser-", "a", "I can swim ten metres [underwater]."],
["hurt", "verletzen; wehtun", "v", "Be careful! You can [hurt] your hand.", { d: ["weh tun", "sich verletzen", "schmerzen"], f: "simple past: hurt (bleibt gleich)", n: "My hand hurts. = Meine Hand tut weh. get hurt = sich verletzen" }],
["leave", "lassen; verlassen; zurücklassen", "v", "You can [leave] your boots at the door.", { d: ["weggehen", "losgehen", "abfahren", "da lassen"], f: "simple past: left" }],
["leave sb. alone", "jn. allein lassen; jn. in Ruhe lassen", "v", "The dog is tired. Please [leave him alone].", { c: "leave somebody alone", d: ["alleine lassen", "allein lassen", "in ruhe lassen"], f: "simple past: left sb. alone" }],
["marry", "heiraten", "v", "My aunt wants to [marry] her boyfriend.", { d: ["jemanden heiraten"], s: ["get married"], f: "simple past: married (aus y wird i)" }],
["get married (to sb.)", "(jn.) heiraten", "v", "They want to [get married] in June.", { D: ["heiraten", "jemanden heiraten"], s: ["marry"], f: "simple past: got married" }],
["be married (to)", "verheiratet sein (mit)", "v", "Our teacher [is married] and has two children.", { c: "be married", D: ["verheiratet sein", "verheiratet sein mit", "mit jemandem verheiratet sein"], f: "simple past: was / were married", w: { "be married with": "„verheiratet mit“ heißt im Englischen nicht married with." } }],
["grow up", "aufwachsen; erwachsen werden", "v", "I want to be a vet when I [grow up].", { d: ["groß werden", "heranwachsen"], f: "simple past: grew up" }],
["grow", "wachsen", "v", "The carrots in our garden [grow] very fast.", { f: "simple past: grew", n: "grow = wachsen, grow up = aufwachsen" }],
["who", "wen; wem", "f", "[Who] did you see at the party?", { t: ["wer"], n: "who heißt wer, wen und wem.", w: { where: "where heißt „wo“." } }],
["finish", "enden; beenden, zu Ende machen", "v", "I must [finish] my homework first.", { d: ["fertig machen", "fertig werden", "aufhören", "fertigstellen", "fertig stellen"], s: ["end", "stop"], f: "simple past: finished" }]
]},

{ id: 'irr', name: 'Irregular verbs', sub: 'S. 219, dazu drei neue von S. 221', neu: 1, w: [
["be", "sein", "u", "We [were] at the zoo yesterday.", { p: "was/were", n: "I, he, she, it: was. you, we, they: were." }],
["begin", "beginnen", "u", "The film [began] at eight o'clock.", { p: "began", d: ["anfangen"], s: ["start"], n: "Aus i wird a, wie bei swim und swam." }],
["buy", "kaufen", "u", "I [bought] a present for my mum.", { p: "bought", n: "Endet auf -ought, wie bei think und thought." }],
["cut", "schneiden", "u", "He [cut] the apple in two.", { p: "cut", n: "Bleibt gleich, wie put und hurt." }],
["do", "machen, tun", "u", "We [did] our homework in the garden.", { p: "did", n: "Das did brauchst du auch für Fragen (Did you …?) und Verneinungen (I didn't …)." }],
["eat", "essen", "u", "The pony [ate] all the carrots.", { p: "ate", d: ["fressen"], n: "Dieselben drei Buchstaben, nur anders sortiert: eat und ate." }],
["get", "bekommen; holen; gelangen", "u", "I [got] a kitten for my birthday.", { p: "got", d: ["kriegen", "kommen"], n: "Aus e wird o.", w: { become: "become heißt „werden“." } }],
["go", "gehen, fahren", "u", "We [went] to the beach by bus.", { p: "went", n: "Sieht ganz anders aus: went. Das musst du dir einfach merken." }],
["hang out", "rumhängen", "u", "We [hung out] in the park after school.", { p: "hung out", d: ["abhängen", "herumhängen", "chillen"], n: "Aus a wird u." }],
["have", "haben", "u", "She [had] three rabbits.", { p: "had", n: "had passt für alle: I had, she had, they had." }],
["hear", "hören", "u", "I [heard] a noise in the kitchen.", { p: "heard", n: "Einfach ein d dran. Vorsicht beim Sprechen, hör es dir an!", w: { listen: "listen heißt „zuhören“." } }],
["make", "machen, herstellen", "u", "My dad [made] pancakes for us.", { p: "made", n: "Aus k wird d." }],
["put", "legen, stellen", "u", "She [put] the book on the table yesterday.", { p: "put", d: ["setzen", "stecken"], n: "Bleibt gleich, wie cut und hurt." }],
["ride", "(Rad) fahren; reiten", "u", "I [rode] my bike to school.", { p: "rode", D: ["fahren", "rad fahren", "fahrrad fahren", "reiten"], n: "Aus i wird o." }],
["say", "sagen", "u", "\"I am hungry,\" she [said].", { p: "said", n: "Aus y wird id. Gesprochen mit kurzem e, hör es dir an!" }],
["see", "sehen", "u", "We [saw] a fox in the garden.", { p: "saw", n: "Eselsbrücke: seesaw heißt Wippe. Da stecken see und saw drin.", w: { look: "look heißt „schauen“.", watch: "watch heißt „sich etwas ansehen“ oder „beobachten“." } }],
["sleep", "schlafen", "u", "The cat [slept] on my bed.", { p: "slept", n: "Ein e fällt weg, dafür kommt ein t." }],
["swim", "schwimmen", "u", "We [swam] in the lake last summer.", { p: "swam", n: "Aus i wird a, wie bei begin und began." }],
["take", "(mit)nehmen", "u", "I [took] my umbrella with me.", { p: "took", n: "Mit zwei o, wie in look." }],
["tell", "erzählen", "u", "Grandpa [told] us a funny story.", { p: "told", d: ["sagen"], n: "Aus e wird o, ein l fällt weg, und am Ende kommt ein d.", w: { say: "say heißt „sagen“. Gesucht ist „erzählen“." } }],
["think", "denken", "u", "I [thought] it was Friday.", { p: "thought", d: ["nachdenken", "glauben"], n: "Endet auf -ought, wie bei buy und bought. Vorn mit th!" }],
["wear", "tragen, anhaben", "u", "She [wore] a red dress at the party.", { p: "wore", d: ["anziehen"], n: "Aus ea wird o, und am Ende kommt ein e.", w: { carry: "carry heißt „tragen“, wenn du etwas schleppst. Hier geht es um Kleidung." } }],
["hurt", "verletzen; wehtun", "u", "He [hurt] his foot last week.", { p: "hurt", d: ["weh tun", "sich verletzen"], n: "Bleibt gleich, wie cut und put." }],
["leave", "lassen; verlassen; zurücklassen", "u", "They [left] the house at seven.", { p: "left", d: ["weggehen", "losgehen", "abfahren"], n: "left heißt auch „links“." }],
["grow up", "aufwachsen; erwachsen werden", "u", "My grandma [grew up] on a farm.", { p: "grew up", d: ["groß werden"], n: "Aus o wird e." }]
]},

{ id: 'u2s', name: 'Friends and heroes', sub: 'Unit 2, Anfang · S. 219', neu: 1, w: [
["hero", "der Held, die Heldin", "n", "The dog saved the boy. He is a real [hero].", { x: "hero, pl heroes", f: "Mehrzahl: heroes (mit es)" }],
["head student", "der Vertrauensschüler, die Vertrauensschülerin; der Schulsprecher, die Schulsprecherin", "n", "Our [head student] helps the new pupils.", { n: "head = der Kopf. Der head student steht an der Spitze der Schüler." }],
["hair", "das Haar, die Haare", "n", "My [hair] is long and brown.", { n: "Im Englischen Einzahl: My hair is brown. (nicht „are“)" }],
["braces", "die Zahnspange, die Zahnklammer", "n", "I have to wear [braces] for a year.", { x: "braces (pl)", n: "Gibt es nur in der Mehrzahl: My braces are new." }],
["glasses", "die Brille", "n", "I can't read this without my [glasses].", { x: "glasses (pl)", n: "Gibt es nur in der Mehrzahl: Where are my glasses?" }],
["sunglasses", "die Sonnenbrille", "n", "It is very sunny. Take your [sunglasses]!", { x: "sunglasses (pl)", n: "sun (die Sonne) + glasses (die Brille)" }],
["curly", "lockig", "a", "Our dog has long, [curly] hair.", { n: "curl = die Locke. Gegenteil: straight (glatt)." }],
["straight", "gerade; (Haare) glatt", "a", "My sister has [straight] black hair.", { D: ["gerade", "glatt", "glatte haare", "geradeaus"], n: "Das gh hörst du nicht. Gegenteil: curly (lockig)." }]
]},

/* ===================== ZUM WIEDERHOLEN: UNIT 1 (S. 211 bis 219) ===================== */
{ id: 'u1k', name: 'Study skills und Unit task', sub: 'Unit 1 · S. 218/219', w: [
["structure", "die Struktur", "n", "A good story has a clear [structure].", { d: ["der aufbau", "die gliederung"], n: "Betonung vorne: STRUCture" }],
["everything", "alles", "q", "The dog ate [everything]! There is no cake now.", { n: "everything = alles, everybody = alle", w: { everybody: "everybody heißt „jeder“ oder „alle“. Hier geht es um Dinge.", all: "all steht meistens vor einem Nomen: all dogs. Allein heißt „alles“ anders." } }],
["beginning", "der Anfang", "n", "The [beginning] of the film was boring.", { d: ["der beginn"], s: ["start"], n: "Mit doppeltem n in der Mitte. in the beginning = am Anfang", w: { begin: "begin ist das Verb „beginnen“. Hier ist das Nomen gesucht." } }],
["middle", "die Mitte", "n", "There is a big tree in the [middle] of the garden.", { s: ["centre", "center"], n: "in the middle of = in der Mitte von" }],
["link (to/with)", "verbinden (mit)", "v", "A new road will [link] the two villages.", { c: "link", D: ["verbinden", "verbinden mit", "verknüpfen"], s: ["connect"], n: "Nomen: link = die Verbindung, der Link" }],
["think hard", "scharf nachdenken", "v", "[Think hard]! You know the answer.", { d: ["gut nachdenken", "genau nachdenken", "angestrengt nachdenken", "nachdenken"], f: "simple past: thought hard", n: "hard = hart, schwer" }],
["alternative", "die Alternative; alternativ", "n", "The bike is a good [alternative] to the car."],
["object", "das Objekt, der Gegenstand", "n", "There was a strange [object] in the sky.", { d: ["das ding"], s: ["thing"], n: "Betonung vorne: OBject" }],
["record", "aufnehmen, aufzeichnen; dokumentieren, verzeichnen", "v", "Let's [record] a video of the horses.", { n: "Nomen: recording = die Aufnahme" }],
["mistake", "der Fehler", "n", "I made only one [mistake] in the test.", { s: ["error", "fault"], n: "by mistake = aus Versehen" }],
["cut sth. out", "etwas ausschneiden; etwas weglassen, auf etwas verzichten", "v", "[Cut out] the picture and put it in your folder.", { c: "cut out", D: ["ausschneiden", "weglassen", "verzichten", "auf etwas verzichten", "verzichten auf"], f: "simple past: cut sth. out (bleibt gleich)" }]
]},

{ id: 'u1v', name: 'Verb und Nomen sehen gleich aus', sub: 'Unit 1 · Kasten auf S. 218', w: [
["experience", "erfahren; erleben", "v", "In Africa you can [experience] real adventures.", { id: "experience-v", n: "Als Nomen: experience = die Erfahrung, das Erlebnis" }],
["hope", "die Hoffnung", "n", "There is still [hope] for the little bird.", { id: "hope-n", n: "Als Verb: (to) hope = hoffen" }],
["hug", "die Umarmung", "n", "Grandma always gives me a big [hug].", { id: "hug-n", n: "Als Verb: (to) hug = umarmen" }],
["link", "die Verbindung; der Link", "n", "Click on the [link] to see the video.", { id: "link-n", n: "Als Verb: (to) link = verbinden" }],
["scream", "der Schrei", "n", "Did you hear that [scream]?", { id: "scream-n", n: "Als Verb: (to) scream = schreien" }],
["sound", "das Geräusch; der Klang, der Laut", "n", "What is that strange [sound]?", { id: "sound-n", s: ["noise"], n: "Als Verb: (to) sound = klingen" }],
["stay", "der Aufenthalt", "n", "Have a nice [stay] at our hotel!", { id: "stay-n", n: "Als Verb: (to) stay = bleiben, übernachten" }],
["structure", "strukturieren, aufbauen", "v", "You should [structure] your text better.", { id: "structure-v", d: ["gliedern"], n: "Als Nomen: structure = die Struktur" }],
["touch", "die Berührung", "n", "The horse felt my [touch] and turned round.", { id: "touch-n", n: "Als Verb: (to) touch = anfassen, berühren" }],
["try", "der Versuch", "n", "That was a good [try]!", { id: "try-n", n: "Als Verb: (to) try = versuchen, probieren" }]
]},

{ id: 'u1s2', name: 'Story: umsteigen und umarmen', sub: 'Unit 1 · S. 217/218', w: [
["get on (a train/bus)", "einsteigen (in einen Zug/Bus)", "v", "Quick, [get on] the bus!", { c: "get on", a: ["get on a train", "get on a bus"], D: ["einsteigen", "in einen zug einsteigen", "in einen bus einsteigen"], f: "simple past: got on", n: "Gegenteil: get off (aussteigen)", w: { "get in": "get in sagt man beim Auto. Bei Bus und Zug heißt es anders." } }],
["get off (a train/bus)", "aussteigen (aus einem Zug/Bus)", "v", "We have to [get off] at the next stop.", { c: "get off", a: ["get off a train", "get off a bus"], D: ["aussteigen", "aus einem zug aussteigen", "aus einem bus aussteigen"], f: "simple past: got off", n: "Gegenteil: get on (einsteigen)", w: { "get out": "get out sagt man beim Auto. Bei Bus und Zug heißt es anders." } }],
["nearly", "fast", "d", "It is [nearly] midnight. Go to bed!", { d: ["beinahe", "beinah"], s: ["almost"], n: "Vorsicht: Das englische Wort fast heißt „schnell“.", w: { fast: "Das englische Wort fast heißt „schnell“." } }],
["change (trains)", "umsteigen", "v", "You have to [change] in Frankfurt.", { c: "change", a: ["change trains"], t: ["ändern", "verändern", "sich verändern", "umziehen", "sich umziehen", "wechseln"], n: "change heißt auch: ändern, sich umziehen, wechseln" }],
["wonderful", "wunderbar", "a", "What a [wonderful] day for a trip!", { d: ["wundervoll"], s: ["great", "fantastic", "amazing"], n: "Am Ende nur ein l." }],
["announcement", "die Durchsage, die Ansage; die Bekanntgabe, die Ankündigung", "n", "Listen to the [announcement]! Our train is late.", { n: "Mit doppeltem n vorne. Verb: (to) announce", w: { announce: "announce ist das Verb „ankündigen“. Hier ist das Nomen gesucht." } }],
["the wrong way", "(in) die falsche Richtung", "p", "Stop! This is [the wrong way].", { D: ["die falsche richtung", "in die falsche richtung", "der falsche weg"], n: "wrong beginnt mit w, das du nicht hörst." }],
["calm", "ruhig, besonnen", "a", "A good rider is always [calm].", { d: ["gelassen"], s: ["quiet"], n: "Das l hörst du nicht." }],
["hug (sb.)", "(jn.) umarmen; einander umarmen", "v", "I always [hug] my dog when I come home.", { c: "hug", D: ["umarmen", "jemanden umarmen", "einander umarmen", "sich umarmen"], f: "simple past: hugged" }],
["be worried (about)", "beunruhigt sein, besorgt sein (wegen)", "v", "My parents [are worried] when I come home late.", { c: "be worried", D: ["beunruhigt sein", "besorgt sein", "sich sorgen machen", "sich sorgen", "sorgen haben"], n: "Don't worry! = Mach dir keine Sorgen!" }],
["feeling", "das Gefühl", "n", "I have a good [feeling] about the test.", { n: "Verb: (to) feel = fühlen, sich fühlen", w: { feel: "feel ist das Verb „fühlen“. Hier ist das Nomen gesucht." } }],
["walk around", "umhergehen (in)", "v", "Let's [walk around] the market.", { D: ["umhergehen", "herumgehen", "herumlaufen", "umherlaufen", "umhergehen in"], n: "around = in … umher oder um … herum" }],
["ride a horse", "(ein Pferd/auf einem Pferd) reiten", "v", "I want to learn to [ride a horse].", { a: ["ride", "ride on a horse", "ride horses"], D: ["reiten", "ein pferd reiten", "auf einem pferd reiten"], f: "simple past: rode a horse", n: "ride a bike = Fahrrad fahren" }],
["not … at all", "überhaupt nicht(s), gar nicht(s); überhaupt kein/e, gar kein/e", "p", "I am not tired [at all].", { c: "not at all", a: ["at all"], D: ["überhaupt nicht", "überhaupt nichts", "gar nicht", "gar nichts", "überhaupt kein", "überhaupt keine", "gar kein", "gar keine"] }]
]},

{ id: 'u1s1', name: 'Story: ein Abenteuer', sub: 'Unit 1 · S. 216', w: [
["adventure", "das Abenteuer", "n", "The night in the forest was a real [adventure]."],
["out of …", "aus … (heraus/hinaus)", "r", "The cat jumped [out of] the box.", { c: "out of", D: ["aus", "aus heraus", "aus hinaus", "heraus", "hinaus", "raus aus", "heraus aus"], n: "Gegenteil: into (in … hinein)" }],
["time", "das Mal", "n", "I rode a horse for the first [time].", { x: "time (the first time)", t: ["zeit", "die zeit"], n: "time = 1. die Zeit, 2. das Mal. three times = dreimal" }],
["once", "einmal", "d", "I saw a shark [once]. It was huge!", { n: "once = einmal, twice = zweimal, three times = dreimal", s: ["one time"] }],
["once a month", "einmal pro Monat", "p", "We visit our cousins [once a month].", { d: ["einmal im monat"], n: "once a week = einmal pro Woche" }],
["easy", "einfach, leicht", "a", "The test was very [easy].", { s: ["simple"], n: "Gegenteil: difficult, hard" }],
["get (to)", "gelangen, (hin)kommen (nach)", "v", "The bus is late. When do we [get to] the farm?", { id: "get-to", c: "get to", a: ["get"], D: ["gelangen", "kommen", "hinkommen", "gelangen nach", "kommen nach", "hinkommen nach", "gelangen zu", "ankommen"], t: ["bekommen", "holen", "besorgen", "kriegen"], f: "simple past: got", n: "get = 1. bekommen, 2. holen, 3. gelangen" }],
["try", "versuchen, (aus)probieren", "v", "I want to [try] a new sport.", { s: ["taste"], f: "simple past: tried (aus y wird i)" }],
["excited", "aufgeregt, gespannt", "a", "I am so [excited]! My birthday is tomorrow.", { n: "excited = aufgeregt (Person), exciting = aufregend (Sache). Mit xc in der Mitte!", w: { exciting: "exciting heißt „aufregend“. So ist eine Sache, keine Person." } }],
["this morning", "heute Morgen", "p", "I got up very early [this morning].", { d: ["heute früh", "heute vormittag"], n: "Nicht „today morning“!", w: { "today morning": "Bei „heute Morgen“ steht im Englischen nicht today." } }],
["this afternoon", "heute Nachmittag", "p", "We have handball training [this afternoon].", { n: "Nicht „today afternoon“!", w: { "today afternoon": "Bei „heute Nachmittag“ steht im Englischen nicht today." } }],
["this evening", "heute Abend", "p", "What are you doing [this evening]?", { s: ["tonight"], n: "Nicht „today evening“!", w: { "today evening": "Bei „heute Abend“ steht im Englischen nicht today." } }]
]},

{ id: 'u1t3', name: 'Topic 3: Flasche, Handschuh und Co.', sub: 'Unit 1 · S. 215/216', w: [
["silent", "still, lautlos", "a", "The forest was dark and [silent].", { d: ["leise", "ruhig", "stumm"], s: ["quiet", "calm"], n: "Nomen: silence = die Stille", w: { silence: "silence ist das Nomen „die Stille“. Hier ist das Adjektiv gesucht." } }],
["plastic", "das Plastik, der Kunststoff", "n", "This toy is made of [plastic].", { n: "Mit c am Ende, nicht mit k." }],
["bottle", "die Flasche", "n", "There is a [bottle] of milk on the table.", { n: "Mit of: a bottle of water = eine Flasche Wasser" }],
["safe", "sicher (gefahrlos)", "a", "The baby birds are [safe] in the nest.", { D: ["sicher", "gefahrlos", "in sicherheit"], n: "Nomen: safety = die Sicherheit", w: { save: "save heißt „retten“ oder „sparen“. Das Adjektiv schreibt man mit f.", confident: "confident heißt „selbstsicher“. Hier geht es darum, dass keine Gefahr da ist." } }],
["borrow", "(aus)leihen, sich borgen", "v", "I [borrow] books from the library every week.", { d: ["sich ausleihen", "sich leihen", "borgen", "sich etwas leihen"], n: "borrow = sich etwas leihen. Doppeltes r!", w: { lend: "lend heißt „verleihen“. Hier leiht man sich selbst etwas." } }],
["equipment", "die Ausrüstung", "n", "You need good [equipment] for a trip to the mountains.", { n: "Keine Mehrzahl, also kein s am Ende." }],
["pick", "pflücken; (aus)wählen, aussuchen", "v", "Let's [pick] some apples for the horses.", { s: ["choose"], n: "pick sth. up = etwas aufheben" }],
["glove", "der Handschuh", "n", "I can only find one [glove].", { n: "a pair of gloves = ein Paar Handschuhe" }],
["yesterday", "gestern", "d", "[Yesterday] we had a maths test.", { n: "gestern: yesterday, heute: today, morgen: tomorrow" }]
]},

{ id: 'u1t2b', name: 'Topic 2: Regenbogen und Musik', sub: 'Unit 1 · S. 215', w: [
["they didn't go …", "sie gingen nicht; sie sind nicht gegangen", "p", "[They didn't go] to school because they were ill.", { c: "they didn't go", D: ["sie gingen nicht", "sie sind nicht gegangen", "sie gingen nicht hin", "sie sind nicht hingegangen"], n: "Verneinung im simple past: didn't + Grundform. Nicht „didn't went“!", w: { "they didn't went": "Nach didn't steht immer die Grundform.", "they went not": "Im simple past verneint man mit didn't.", "they not went": "Im simple past verneint man mit didn't." } }],
["flag", "die Fahne, die Flagge", "n", "The German [flag] is black, red and gold."],
["not … anything", "nichts", "p", "I am full. I can't eat [anything] now.", { c: "not anything", a: ["anything"], s: ["nothing"], n: "can't, don't oder not + anything = nichts" }],
["rainbow", "der Regenbogen", "n", "Look, a [rainbow]! It has so many colours.", { n: "rain (der Regen) + bow (der Bogen)" }],
["even", "sogar, selbst", "d", "Everybody danced, [even] our teacher.", { n: "even if = selbst wenn, not even = nicht einmal" }],
["girlfriend", "die (feste) Freundin", "n", "My brother has a new [girlfriend].", { D: ["freundin", "feste freundin"], n: "Gegenstück: boyfriend = der (feste) Freund" }],
["area", "die Gegend, der Bereich", "n", "This is a quiet [area] with many trees.", { d: ["das gebiet", "die region"] }],
["child", "das Kind", "n", "The [child] is playing with a kitten.", { x: "child, pl children", s: ["kid"], f: "Mehrzahl: children" }],
["concert", "das Konzert", "n", "We are going to a [concert] on Saturday.", { n: "Betonung vorne: CONcert. Zweimal mit c!" }],
["musician", "der Musiker, die Musikerin", "n", "My uncle is a [musician]. He plays the drums.", { n: "music + ian. street musician = der Straßenmusiker" }]
]},

{ id: 'u1t2a', name: 'Topic 2: Ankunft und Ziel', sub: 'Unit 1 · S. 214/215', w: [
["hope", "hoffen", "v", "I [hope] the weather is good tomorrow.", { n: "Als Nomen: hope = die Hoffnung" }],
["pride", "der Stolz", "n", "He showed us his medal with [pride].", { n: "Adjektiv: proud (of) = stolz (auf)", w: { proud: "proud ist das Adjektiv „stolz“. Hier ist das Nomen gesucht." } }],
["proud (of)", "stolz (auf)", "a", "I am [proud] of my little sister.", { D: ["stolz", "stolz auf", "stolz sein"], n: "Nomen: pride = der Stolz", w: { pride: "pride ist das Nomen „der Stolz“. Hier ist das Adjektiv gesucht.", "proud on": "„stolz auf“ heißt im Englischen nicht proud on." } }],
["event", "das Ereignis", "n", "The summer party is a big [event] for our school.", { d: ["die veranstaltung"] }],
["thousand", "tausend", "z", "There were two [thousand] people at the match.", { a: ["one thousand"], d: ["eintausend"], n: "Im Englischen mit Komma: 10,400. Im Deutschen mit Punkt: 10.400." }],
["decoration", "die Dekoration, der Schmuck, die Verzierung", "n", "That star is a nice [decoration] for our tree.", { d: ["die deko"], n: "Verb: (to) decorate = schmücken", w: { decorate: "decorate ist das Verb „schmücken“. Hier ist das Nomen gesucht." } }],
["into town", "in die Stadt", "p", "Let's go [into town] and buy some food.", { a: ["into the town"], n: "into = in … hinein. Gegenteil: out of", s: ["to town"] }],
["into the room", "ins Zimmer (hinein)", "p", "The dog ran [into the room].", { D: ["ins zimmer", "ins zimmer hinein", "in das zimmer", "in das zimmer hinein", "in den raum", "in den raum hinein"], n: "into = in … hinein. Gegenteil: out of the room" }],
["arrival", "die Ankunft", "n", "We are waiting for the [arrival] of the train.", { n: "Verb: (to) arrive = ankommen", w: { arrive: "arrive ist das Verb „ankommen“. Hier ist das Nomen gesucht." } }],
["platform", "der Bahnsteig", "n", "The train to York leaves from [platform] 3.", { d: ["das gleis"], n: "at platform 4 = auf Gleis 4" }],
["destination", "das Ziel, der Bestimmungsort", "n", "The [destination] of our trip is a small island.", { d: ["das reiseziel"], w: { goal: "goal ist das Tor oder ein Ziel, das du dir vornimmst. Hier geht es um einen Ort." } }],
["single", "Einzel-, einzelne(r, s)", "a", "I need a [single] ticket to London, please.", { d: ["einzeln", "einzelner", "einzelnes", "einfach"], n: "single ticket = einfache Fahrkarte, nur hin" }],
["return", "die (Hin- und) Rückfahrkarte", "n", "A [return] to Oxford, please.", { x: "return (ticket)", a: ["return ticket"], D: ["rückfahrkarte", "hin und rückfahrkarte", "hin- und rückfahrkarte", "rückfahrticket"], n: "Gegenteil: single ticket. Verb: (to) return = zurückkehren" }]
]},

{ id: 'u1t1c', name: 'Topic 1: Augen, Masken, Erlebnisse', sub: 'Unit 1 · S. 213/214', w: [
["touch", "anfassen, berühren", "v", "You can [touch] the pony. It is very calm."],
["out", "heraus, hinaus, nach draußen", "d", "The cat wants to go [out].", { d: ["raus", "draußen"], s: ["outside"] }],
["past", "vergangene(r, s)", "a", "The [past] week was very hot.", { D: ["vergangen", "vergangene", "vergangener", "vergangenes", "letzte"], n: "Nomen: the past = die Vergangenheit" }],
["blind", "blind", "a", "The old dog is [blind], but he can find his food.", { n: "Gleich geschrieben, aber anders gesprochen. Hör es dir an!" }],
["through", "durch", "r", "We rode [through] the forest.", { d: ["hindurch"], n: "Geschrieben mit ough, gesprochen mit langem u." }],
["mask", "die Maske", "n", "She had a cat [mask] on her face."],
["eye", "das Auge", "n", "Our cat has one blue [eye] and one green one."],
["experience", "die Erfahrung; das Erlebnis", "n", "My first ride on a horse was a great [experience].", { n: "Als Verb: (to) experience = erleben, erfahren" }],
["transport", "das Fortbewegungsmittel; die Beförderung", "n", "You don't need a car here. There is good [transport].", { x: "transport (no pl)", d: ["das verkehrsmittel", "der transport", "das transportmittel"], n: "Gibt es nur in der Einzahl." }],
["sound", "klingen (sich gut/… anhören)", "v", "Your plans [sound] great!", { D: ["klingen", "sich anhören", "sich gut anhören"], n: "Als Nomen: sound = das Geräusch, der Klang" }],
["relax", "sich entspannen", "v", "After school I [relax] with a good book.", { d: ["entspannen", "sich ausruhen", "ausruhen"], n: "Ohne „mich“: I'm relaxing. = Ich entspanne mich." }]
]},

{ id: 'u1t1b', name: 'Topic 1: Geister und Vampire', sub: 'Unit 1 · S. 213', w: [
["exciting", "aufregend", "a", "The match was really [exciting].", { d: ["spannend"], n: "Gegenteil: boring. exciting = aufregend, excited = aufgeregt", w: { excited: "excited heißt „aufgeregt“. So fühlt sich eine Person." } }],
["scary", "unheimlich, beängstigend, gruselig", "a", "That film was very [scary]. I couldn't sleep.", { s: ["creepy"] }],
["when", "als (zeitlich)", "k", "I was six [when] I got my first rabbit.", { D: ["als"], t: ["wann", "wenn"], n: "when = 1. wann, 2. wenn, 3. als", w: { as: "Erzählst du von früher, heißt „als“ anders.", than: "than heißt „als“ nur beim Vergleichen: bigger than me." } }],
["ghost", "der Geist, das Gespenst", "n", "There is a [ghost] in the old castle.", { n: "Das h hörst du nicht." }],
["night", "die Nacht", "n", "I heard an owl in the [night].", { n: "at night = nachts, aber: in the morning, in the afternoon, in the evening" }],
["dark", "dunkel", "a", "Turn on the light! It is so [dark] in here.", { n: "Nomen: the dark, darkness = die Dunkelheit" }],
["vampire", "der Vampir", "n", "The [vampire] sleeps all day.", { n: "Betonung vorne: VAMpire" }],
["costume", "das Kostüm, die Verkleidung", "n", "My [costume] for the party is a tiger.", { n: "Betonung vorne: COStume" }],
["underground", "unterirdisch, unter der Erde", "a", "Rabbits live in [underground] tunnels.", { n: "Als Nomen: the underground = die U-Bahn" }],
["a long time ago", "vor langer Zeit", "p", "My grandparents met [a long time ago].", { s: ["long ago"], n: "ago steht hinten: 5 minutes ago = vor 5 Minuten" }],
["scream", "schreien", "v", "Don't [scream]! You will wake the baby.", { s: ["shout", "yell", "cry"], n: "Als Nomen: scream = der Schrei" }],
["he thought that …", "er dachte, dass …", "p", "[He thought that] the dog was hungry.", { c: "he thought that", a: ["he thought"], D: ["er dachte dass", "er dachte", "er hat gedacht dass"], n: "that = 1. das (dort), 2. der, die, das im Nebensatz, 3. dass" }]
]},

{ id: 'u1t1a', name: 'Topic 1: Reisen', sub: 'Unit 1 · S. 212/213', w: [
["mother", "die Mutter", "n", "My [mother] works in a hospital.", { d: ["mama", "mutti"], s: ["mum", "mom"], n: "mother + father = parents (die Eltern)" }],
["stay", "bleiben; übernachten", "v", "We want to [stay] on a farm for a week.", { f: "simple past: stayed", n: "Als Nomen: stay = der Aufenthalt" }],
["ferry", "die Fähre", "n", "We took the [ferry] to the island.", { n: "by ferry = mit der Fähre" }],
["plane", "das Flugzeug", "n", "The [plane] to Spain leaves at seven.", { s: ["aeroplane", "airplane"], n: "by plane = mit dem Flugzeug" }],
["sunbathe", "sonnenbaden", "v", "My mum likes to [sunbathe] on the beach.", { d: ["sich sonnen", "in der sonne liegen"], s: ["lie in the sun"] }],
["foot", "der Fuß", "n", "I have a big hole in my shoe and a cold [foot].", { x: "foot, pl feet", f: "Mehrzahl: feet" }],
["hill", "der Hügel", "n", "Our farm is on a small [hill]."],
["caption", "die Bildunterschrift", "n", "Write a funny [caption] for this photo.", { n: "Das sind die Wörter unter einem Bild." }],
["agree (with sb./sth.)", "jm. zustimmen; mit etwas einverstanden sein", "v", "I [agree] with you. Horses are great.", { c: "agree", a: ["agree with"], D: ["zustimmen", "jemandem zustimmen", "einverstanden sein", "mit etwas einverstanden sein", "einer meinung sein"], n: "I agree with you. = Ich stimme dir zu. (nicht „I am agree“)" }],
["correct", "korrekt", "a", "Is this answer [correct]?", { d: ["richtig"], s: ["right"], n: "Verb: (to) correct = korrigieren" }],
["river", "der Fluss", "n", "We often swim in the [river]."],
["by the river", "am Fluss", "p", "There is a nice café [by the river].", { s: ["next to the river", "near the river", "at the river"] }]
]},

{ id: 'u1a', name: 'Travel and holidays', sub: 'Unit 1, Anfang · S. 211/212', w: [
["I was …", "Ich war …", "p", "[I was] at my grandma's house last week.", { c: "I was" }],
["we were …", "Wir waren …", "p", "[We were] in Italy in August.", { c: "we were" }],
["I wasn't …", "Ich war nicht …", "p", "[I wasn't] at school yesterday because I was ill.", { c: "I wasn't", n: "wasn't = was not" }],
["we weren't …", "Wir waren nicht …", "p", "[We weren't] at home, so the dog was alone.", { c: "we weren't", n: "weren't = were not" }],
["trip", "der Ausflug; die Reise", "n", "Our [trip] to the zoo was great.", { s: ["journey", "tour"], n: "class trip = der Klassenausflug", w: { travel: "travel ist das Verb „reisen“. Hier ist ein Nomen gesucht." } }],
["capital (city)", "die Hauptstadt", "n", "London is the [capital] of Great Britain.", { c: "capital", n: "capital letter = der Großbuchstabe" }],
["mountain", "der Berg", "n", "There is snow on the [mountain]."],
["campsite", "der Campingplatz", "n", "Our [campsite] was next to a lake.", { a: ["camp site", "camping site"], n: "Nicht „camping“: Das heißt Zelten.", w: { camping: "camping heißt „Zelten“. Hier ist der Platz gesucht." } }],
["apartment", "die Wohnung", "n", "They have an [apartment] with a big balcony.", { s: ["flat"], n: "Im Englischen nur ein p. In England sagt man auch flat." }],
["a bit", "ein bisschen, ein wenig", "p", "I am [a bit] tired today.", { s: ["a little"] }]
]},

{ id: 'h0', name: 'Hello again!', sub: 'S. 211', w: [
["last", "letzte(r, s); als letztes", "a", "My horse was [last] in the race.", { d: ["letztes", "letzter", "als letzter", "als letzte", "zuletzt"], n: "Gegenteil: first. last week = letzte Woche" }],
["taste", "schmecken; kosten, probieren", "v", "These apples [taste] great.", { s: ["try"], n: "Als Nomen: taste = der Geschmack. Adjektiv: tasty = lecker" }],
["hang out", "rumhängen, abhängen", "v", "We often [hang out] at the stable after school.", { d: ["herumhängen", "chillen"], f: "simple past: hung out" }],
["tomorrow", "morgen", "d", "There is no school [tomorrow].", { n: "Ein m, zwei r." }],
["look for", "suchen; Ausschau halten nach", "v", "We must [look for] the dog. It ran away.", { d: ["suchen nach", "ausschau halten"], s: ["search", "search for"], n: "look for = suchen, look after = sich kümmern um, look at = anschauen", w: { "look after": "look after heißt „sich kümmern um“.", "look at": "look at heißt „anschauen“." } }],
["wait (for)", "warten (auf)", "v", "Please [wait for] me at the bus stop.", { D: ["warten", "warten auf", "auf etwas warten", "auf jemanden warten"], n: "I can't wait! = Ich kann es kaum erwarten!", w: { "wait on": "„warten auf“ heißt im Englischen nicht wait on." } }],
["sleep late", "lange schlafen", "v", "On Sundays I can [sleep late].", { d: ["ausschlafen"], s: ["sleep in"], f: "simple past: slept late", n: "Nicht „sleep long“!", w: { "sleep long": "„lange schlafen“ heißt im Englischen nicht sleep long." } }],
["ice cream", "das (Speise-)Eis", "n", "I want some [ice cream]. It is so hot today!", { D: ["eis", "speiseeis", "eiscreme", "speise eis"], n: "ice allein ist gefrorenes Wasser.", w: { ice: "ice allein ist gefrorenes Wasser." } }]
]}
  ]
};
