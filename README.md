# Između dva doma

Git spreman početni kostur web aplikacije: React + Vite frontend, Express MVC API i PostgreSQL preko Prisma ORM-a. Uključuje demo priču sa izborima, prijavu, spremljene prelaze i CRUD API za priče i svjedočenja.

Demo sadržaj je fikcionalan. Nema stvarnih ratnih citata u bazi. Svjedočenje se javno prikazuje samo kad su `verified=true`, `published=true` i `consentStatus=approved`.

Samostalna demonstracija `prototype.html` ima 13 scena. Cijela aplikacija, nakon pokretanja API-ja i baze, učitava priču sa 31 scenom, 73 izbora i tri završetka: odlazak zajedno, razdvojenost od brata i završetak nakon vijesti o ocu. Ilustracije u `client/public/scenes/sarajevo-scenes.png` su originalne umjetničke rekonstrukcije za različite trenutke; nisu historijske fotografije niti dokumentarni dokaz.

## Pokretanje lokalno

Potrebni su Node.js 20 ili noviji, npm i Docker Desktop (ili lokalni PostgreSQL).

### Brza proba igre

Za kratku probu bez instalacije otvori `prototype.html` u browseru. To je samostalna igriva demonstracija.

### Pokretanje cijele aplikacije

U PowerShellu, iz glavnog foldera projekta:

```bash
docker compose up -d db
Copy-Item server/.env.example server/.env
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

Otvori `http://localhost:5173`. API je na `http://localhost:4000`; provjera rada je `GET /api/health`.

Prije javnog deploya promijeni `JWT_SECRET` u lokalnom `.env`. `.env` i lozinke su ignorisani u Git-u.

Prva registracija: pošto je ovo samo razvojni kostur, kreiraj demo račun jednom pozivom:

```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"promijeni-ovu-lozinku"}'
```

Registracijska ruta je otvorena u ovom kosturu. Prije javnog deploya ograničiti registraciju ili je isključiti.

## Struktura

```text
client/                 React prikaz i Vite konfiguracija
  src/App.jsx           priča, prijava, biblioteka svjedočenja, upravljanje
server/
  prisma/schema.prisma  PostgreSQL modeli i relacije
  prisma/seed.js        fikcionalna demo priča
  src/controllers/      poslovna logika HTTP ruta
  src/routes/           Express endpointi
  src/middleware/       provjera JWT prijave
compose.yaml            lokalni PostgreSQL servis
```

## API

| Metoda | Ruta | Namjena |
| --- | --- | --- |
| POST | `/api/auth/register` | razvojna registracija |
| POST | `/api/auth/login` | prijava i JWT token |
| GET | `/api/stories` | objavljene priče i njihove scene/izbori |
| GET | `/api/stories/:id` | detalji priče |
| GET | `/api/stories/manage` | sve priče (prijava) |
| POST / PUT / DELETE | `/api/stories[/:id]` | CRUD priča (prijava) |
| POST | `/api/stories/:id/scenes` | kreiranje scene (prijava) |
| GET | `/api/testimonies` | odobrena i provjerena javna svjedočenja |
| GET | `/api/testimonies/manage` | sva svjedočenja (prijava) |
| POST / PUT / DELETE | `/api/testimonies[/:id]` | CRUD svjedočenja (prijava) |
| POST / GET / PUT / DELETE | `/api/playthroughs[/:id]` | korisnikov spremljeni prelazak (prijava) |

Za zaštićene rute šalje se `Authorization: Bearer <token>`. Trenutni urednički endpointi su prijavljeni korisnicima dostupni bez uloga, što odgovara osnovnom zahtjevu predmeta.

## Modeli

`User`, `Story`, `Scene`, `Choice`, `Playthrough` i `Testimony`. Time su pokriveni MVC modeli, priča s grananjem, spremanje napretka i urednički CRUD.

## GitHub

```bash
git init
git add .
git commit -m "Initial narrative game application scaffold"
git branch -M main
git remote add origin <URL-vaseg-GitHub-repozitorija>
git push -u origin main
```

## Važno prije predaje

- Ovo je početni kostur, ne završena aplikacija. Urednički UI je minimalan; dodati obrasce za kreiranje i izmjenu scena/izbora i svjedočenja.
- Dodati provjere vlasništva i posebnu uredničku autorizaciju prije produkcije.
- U `Playthrough` toku treba dovršiti nastavak učitavanjem postojećeg prelaska nakon prijave.
- Unositi stvarna svjedočenja samo uz provjerljiv arhivski izvor i dozvolu/licencu za objavu. Zabilježiti saglasnost, izvor i uredničku provjeru.
- U završni PDF upisati imena troje članova, stvarnu podjelu rada, stvarne module i alate, stvarni GitHub link i AI alate koje je tim zaista koristio. AI je korišten za generisanje ovog početnog kostura i nacrta dokumentacije; tim treba pregledati i razumjeti sav kod.
# Lokalna muzička biblioteka

Radio se unaprijed puni pjesmama iz `client/public/music/`. MP3 datoteke su namjerno izostavljene iz Git-a jer su zaštićene autorskim pravima. Za lokalni rad kopiraj svoje legalno pribavljene MP3 datoteke u taj folder pod imenima navedenim u `client/src/App.jsx`. Kontrole radija rade bez ponovnog biranja pjesama pri svakom pokretanju.

