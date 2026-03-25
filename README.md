# Books API - Compte rendu complet

Ce projet est une API REST realisee avec **Node.js** et **Express** pour gerer une collection de livres en memoire.

## Objectif du TP

Construire une API CRUD fonctionnelle et tester chaque route avec Postman :

- `GET` tous les livres
- `GET` un livre par ID
- `POST` ajouter un livre
- `PUT` modifier un livre
- `DELETE` supprimer un livre
- verifier les cas d'erreur

## Technologies utilisees

- Node.js
- Express 5
- JavaScript (ES Modules)
- Postman (tests des endpoints)

## Lancement du projet

```bash
npm install
node server.js
```

Serveur : `http://localhost:3000`  
Base URL API : `http://localhost:3000/api/books`

## Routes disponibles

- `GET /api/books`
- `GET /api/books/:id`
- `POST /api/books`
- `PUT /api/books/:id`
- `DELETE /api/books/:id`

## Format des donnees

Exemple de livre :

```json
{
  "id": 1,
  "title": "Node Basics",
  "author": "Ayoub",
  "price": 120
}
```

## Compte rendu detaille des captures

### 1) Creation du projet (Terminal)
Capture du terminal montrant l'initialisation du projet Node.js et la mise en place des fichiers de base.

![Capture 1 - Creation projet](screens/1.png)

### 2) Configuration `package.json`
Capture du fichier `package.json` avec les dependances du projet (`express`, `nodemon`) et la configuration en ES Modules (`"type": "module"`).

![Capture 2 - package.json](screens/2.png)

### 3) Lancement du serveur
Verification du demarrage du serveur avec le message :
`Server running on http://localhost:3000`.

![Capture 3 - Server lance](screens/3.png)

### 4) Architecture du projet
Vue de l'arborescence avec separation claire :

- `controllers/`
- `routes/`
- `server.js`
- `screens/`

![Capture 4 - Architecture](screens/4.png)

### 5) Test Postman - GET All
Requete :

```http
GET /api/books
```

Resultat attendu : `200 OK` avec la liste complete des livres.

![Capture 5 - GET All](screens/5.png)

### 6) Test Postman - GET by ID
Requete :

```http
GET /api/books/1
```

Resultat attendu : `200 OK` + retour du livre avec `id = 1`.

![Capture 6 - GET By ID](screens/6.png)

### 7) Test Postman - POST (ajout)
Requete :

```http
POST /api/books
```

Body JSON (exemple) :

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "price": 199
}
```

Resultat attendu : `201 Created` + livre cree avec un nouvel ID.

![Capture 7 - POST](screens/7.png)

### 8) Resultat de l'ajout
Verification que le nouveau livre est bien present dans la collection apres la requete `POST`.

![Capture 8 - Resultat ajout](screens/8.png)

### 9) Test Postman - PUT (modification)
Requete :

```http
PUT /api/books/1
```

Body JSON (exemple) :

```json
{
  "title": "Node Basics Updated",
  "author": "Ayoub",
  "price": 130
}
```

Resultat attendu : `200 OK` + livre modifie.

![Capture 9 - PUT](screens/9.png)

### 10) Resultat de la modification
Verification que les nouvelles valeurs sont bien enregistrees apres la requete `PUT`.

![Capture 10 - Resultat modification](screens/10.png)

### 11) Test Postman - DELETE
Requete :

```http
DELETE /api/books/1
```

Resultat attendu : `200 OK` + message de suppression.

![Capture 11 - DELETE](screens/11.png)

### 12) Resultat apres suppression
Verification que le livre supprime n'apparait plus dans la liste.

![Capture 12 - Resultat delete](screens/12.png)

### 13) Cas d'erreur
Tests des reponses d'erreur de l'API, par exemple :

- `404` livre introuvable (`Book not found`)
- `400` champs manquants
- `400` prix invalide
- `404` route inconnue

![Capture 13 - Cas d'erreur](screens/13.png)

## Conclusion

Le TP valide le fonctionnement complet d'une API REST CRUD avec Express :

- creation, lecture, mise a jour, suppression
- structure de projet propre (routes + controllers)
- validation des donnees
- gestion des erreurs HTTP courantes
