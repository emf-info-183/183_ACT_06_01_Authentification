# Activité 06 / 01 - Authentification

| **Durée**     | **90 min** |
| :------------- | :-----------------------------------------------------------------------       |
| **Sujet**     | Apprendre à sécuriser une application Web en implémentant les mécanismes essentiels de validation, de protection des accès et de chiffrement.                                         |
| **Durée**     | **90 min** |
| **Objectifs** | À la fin de l'activité, l'élève est en mesure de :<br>→ Comprendre et appliquer les principes de validation des données côté client et côté serveur.<br>→ Mettre en œuvre un middleware de validation dans une API Node.js (ex. Joi).<br>→ Implémenter un mécanisme de hachage sécurisé des mots de passe (bcrypt ou argon2).<br>→ Assurer la vérification d’un mot de passe haché lors du login.<br>→ Mettre à jour une base existante en convertissant des mots de passe en clair en valeurs hachées.<br>→ Mettre en place une protection contre les attaques brute-force via rate limiting.<br>→ Configurer une application Node.js + Docker Compose pour fonctionner en HTTPS. |
| **Modalités** | Travail individuel                                                            |

## Introduction

Dans cette activité, vous allez travailler sur une application Web complète construite sur la base des modules 294 et 295. Elle reprend les principes abordés en développement front-end et back-end, avec une **SPA** en **HTML**, **CSS** et **JavaScript** utilisant **Bootstrap** pour la mise en forme, et un back-end Node.js structuré selon un modèle MVC incluant routes, contrôleurs, modèles et une base de données **MySQL**.

L’application fournie est un système de gestion et de suivi des commentaires effectués sur des élèves. Elle a une réelle utilité métier : elle permet à une équipe pédagogique de centraliser les remarques, d’assurer un suivi cohérent, et d’optimiser la communication autour de l’accompagnement des élèves. C’est un outil qui, en pratique, pourrait être utilisé au quotidien dans une école ou un service d’orientation, où la gestion sécurisée des données est essentielle.

Elle intègre déjà une logique de rôles qui illustre parfaitement les problématiques d’authentification et d’autorisation :

- **Les administrateurs** peuvent gérer les comptes utilisateurs et accéder à l’ensemble des commentaires - ils peuvent les effacer, mais pas ajouter de nouveaux commentaires ou modifier les commentaires existants.
- **Les directeurs** dispose d’une vision transversale et peut consulter toutes les remarques de tous les professeurs.
- **Les professeurs** ne voient et ne manipulent que les commentaires qu’ils ont eux-mêmes rédigés. Ils peuvent, par contre, voir les commentaires de leurs collègues.
- **Les élèves** n’ont accès qu’aux remarques qui les concernent personnellement.

Cette structure met en lumière l’importance d’un contrôle d’accès précis et cohérent : chaque rôle n’a accès qu’aux informations dont il a réellement besoin. L’application est donc idéale pour illustrer les enjeux de sécurité dans un environnement multi-utilisateurs.

Votre objectif sera d’améliorer la sécurité de cette application et de corriger certaines failles volontaires introduites dans sa version initiale. Vous aborderez des aspects fondamentaux tels que la validation des données, la protection des mots de passe, la résistance aux attaques automatisées ou encore la sécurisation des échanges réseau. En travaillant sur un cas concret, vous verrez comment sécuriser progressivement une application existante, comme cela se fait dans les projets réels.

La suite de l’activité vous guidera vers les améliorations à apporter pour renforcer la robustesse et la fiabilité globale du système.

<p align="center">
    <img src="res/Securite.png" width="400" style="border-radius: 20px">
</p>

## Travail à réaliser

Votre mission consiste à analyser les faiblesses existantes, puis à implémenter des mécanismes de sécurité essentiels dans l’industrie.

L’ensemble des modifications doit être testé et démontré.

### Validation des données côté client et côté serveur

L’enregistrement d’un utilisateur doit être sécurisé par une validation stricte :

#### Exigences fonctionnelles

* Le mot de passe saisi doit correspondre à la confirmation.
* Le mot de passe doit respecter les critères suivants :

  * au moins **12 caractères**,
  * contient des **minuscules**,
  * des **majuscules**,
  * des **chiffres**,
  * des **caractères spéciaux**.

#### Travail demandé

* Implémenter cette validation **dans la SPA** (JavaScript côté client) avec, par exemple, une expression régulière.
  * Vérifier la correspondance des 2 mots de passe.
  * Valider l'ensemble des données requises dans le formulaire d'enregistrement.
* Implémenter la même validation **dans l’API**, au niveau serveur, via un **middleware dédié**. Comme pour le module 295, il est possible d'utilisateur la librairie `Joi`.
  * Assurer un retour d’erreur clair côté client en cas d’échec.
  * Tester la validation côté backend en envoyant une requête contenant des erreurs dans le payload depuis votre navigateur, Postman ou ZAP.

> ⚠️ Le back-end doit toujours valider les données, même si le front-end les valide aussi.

### Mise en place d’un système de hachage des mots de passe

Les mots de passe sont actuellement stockés en clair, ce qui est une faille critique.

#### Travail demandé

* Mettre en place le hachage des mots de passe au moment de la création d’un utilisateur,
* Utiliser la librairie **bcrypt** (standard industriel), **ou** à choix : **argon2**, plus moderne mais légèrement plus complexe.
* Adapter la base de données si nécessaire.
* Mettre en place la comparaison sécurisée lors du login.
* Créer une petite routine permettant de hacher un mot de passe existant afin de mettre à jour les comptes déjà présents dans la base.

### Protection contre les attaques brute-force

Le point d’entrée `/auth/login` doit résister aux tentatives répétées de connexion.

#### Travail demandé

* Implémenter un mécanisme anti brute-force avec les propriétés suivantes :

  * middleware **rate limiting** (express-rate-limit),
  * vérification sur l'email utilisé,
  * 2 minute de délai de vérification,
  * verrouillage temporaire après 5 tentatives échouées.
  * en cas de dépassement, retourner une erreur HTTP 429 et le message "Too many login attempts. Please try again in a few minutes.". Utiliser la même structure de messages d'erreur que le reste de l'API.
* Adapter le message d'erreur dans le client en fonction de cette erreur.
* Tester le fonctionnement avec et sans la protection.
* Ajuster la configuration pour un compromis utilisable + sécurisé.

**Liens utiles**

* [NPMJS](https://www.npmjs.com/package/express-rate-limit)
* [Mozilla](https://developer.mozilla.org/en-US/blog/securing-apis-express-rate-limit-and-slow-down/)

### Exécution de l’application en HTTPS

Pour sécuriser la communication entre la SPA et l’API, vous allez configurer Nginx comme reverse-proxy HTTPS en utilisant un certificat auto-signé. L’objectif est de disposer d’un environnement local entièrement chiffré accessible en HTTPS.

HTTPS chiffre les échanges entre le client et le serveur afin de garantir la confidentialité et l’intégrité des données transmises.
Les certificats utilisés permettent d’authentifier le serveur et d’établir une connexion sécurisée grâce à une clé publique validée par une autorité de confiance ou auto-signée.

#### Travail demandé

* Ajouter un dossier : `nginx/certs`.
* Générer un certificat auto-signé en exécutant la commande suivante pour créer selfsigned.key et selfsigned.crt dans `nginx/certs`

  ```BASH
    openssl req -x509 -nodes -days 365 \
      -newkey rsa:2048 \
      -keyout /certs/selfsigned.key \
      -out /certs/selfsigned.crt \
      -subj '/CN=localhost'"
  ```

  > Si openssl n'est pas installé sur votre poste, vous pouvez le télécharger et l'isntaller via la commande
  > `winget install OpenSSL`. Ajoutez également un lien vers le dossier contenant OpenSSL dans les variables d'environnements pour faciliter la création des certificats.

* Créer ou adapter le fichier `nginx/default.conf`
  
  ```NGINX
  server {
      listen 443 ssl;
      server_name localhost;

      ssl_certificate     /etc/nginx/certs/selfsigned.crt;
      ssl_certificate_key /etc/nginx/certs/selfsigned.key;

      # SPA
      location / {
          root /usr/share/nginx/html;
          try_files $uri $uri/ /index.html;
      }

      # API Node.js
      location /api/ {
          proxy_pass http://server:3000;
      }
  }

  # Redirection HTTP → HTTPS
  server {
      listen 80;
      return 301 https://$host$request_uri;
  }
  ```

* Adapter le fichier nginx/Dockerfile
  
  ```dockerfile
  FROM nginx:alpine
  COPY default.conf /etc/nginx/conf.d/default.conf
  COPY certs /etc/nginx/certs
  ```

* Adapter le service Nginx dans docker-compose.yml

  ```yaml
  nginx:
  build:
    context: ./nginx
    dockerfile: Dockerfile
  container_name: nginx
  ports:
    - "443:443"   # HTTPS
    - "80:80"     # Redirection HTTP → HTTPS
  volumes:
    - ./client:/usr/share/nginx/html:ro
    - ./nginx/certs:/etc/nginx/certs:ro
    - ./nginx/default.conf:/etc/nginx/conf.d/default.conf:ro
  depends_on:
    - server
  networks:
    - app_net
  ```

* Tester l'accès sécurité
  * Lancer l'application afin de pouvoir la tester.
  * Adapter l'URL de base du service <https://localhost/api/>
  * Accéder à la SPA via : <https://localhost> (accepter l’avertissement lié au certificat auto-signé).

### Livrables

* Le code modifié (front-end + back-end).
* Le code commité sur GitHub.
* Une démonstration à l'enseignement et un enregistrement montrant le bon fonctionnement des adaptations faites que vous mettrez dans le dossier `res`.
