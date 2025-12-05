# Activité 06 / 01 - Authentification

| **Durée**     | **90 min** |
| ------------- | -----------------------------------------------------------------------       |
| **Sujet**     | Analyse de cas réels de cyberattaques                                         |
| **Objectifs** | À la fin de l'activité, l'élève est en mesure de :<br>• identifier une vulnérabilité<br>• comprendre son impact<br>• analyser la contre-mesure<br>• renforcer la capacité d’analyse critique des menaces |
| **Modalités** | Travail individuel                                                            |

## Introduction

Dans cette activité, vous allez travailler sur une application Web complète construite sur la base des modules 294 et 295. Elle reprend les principes abordés en développement front-end et back-end, avec une **SPA** en **HTML**, **CSS** et **JavaScript** utilisant **Bootstrap** pour la mise en forme, et un back-end Node.js structuré selon un modèle MVC incluant routes, contrôleurs, modèles et une base de données **MySQL**.

L’application fournie est un système de gestion et de suivi des commentaires effectués sur des élèves. Elle a une réelle utilité métier : elle permet à une équipe pédagogique de centraliser les remarques, d’assurer un suivi cohérent, et d’optimiser la communication autour de l’accompagnement des élèves. C’est un outil qui, en pratique, pourrait être utilisé au quotidien dans une école ou un service d’orientation, où la gestion sécurisée des données est essentielle.

Elle intègre déjà une logique de rôles qui illustre parfaitement les problématiques d’authentification et d’autorisation :

- **Les administrateurs** peuvent gérer les comptes utilisateurs et accéder à l’ensemble des commentaires - ils peuvent les modifier et les effacer, mais pas ajouter de nouveaux commentaires.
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

* Implémenter cette validation **dans la SPA** (JavaScript côté client).
* Implémenter la même validation **dans l’API**, au niveau serveur, via un **middleware dédié**.
* Assurer un retour d’erreur clair côté client en cas d’échec.

> ⚠️ Le back-end doit toujours valider les données, même si le front-end les valide aussi.

### Mise en place d’un système de hachage des mots de passe

Les mots de passe sont actuellement stockés en clair, ce qui est une faille critique.

#### Travail demandé

* Mettre en place le hachage des mots de passe au moment :

  * de la création d’un utilisateur,
  * de la mise à jour d’un mot de passe.
* Utiliser la librairie **bcrypt** (standard industriel),
  **ou** à choix : **argon2**, plus moderne mais légèrement plus complexe.
* Adapter la base de données si nécessaire.
* Mettre en place la comparaison sécurisée lors du login.
* Créer une petite routine permettant de hacher un mot de passe existant afin de mettre à jour les comptes déjà présents dans la base.

### Protection contre les attaques brute-force

Le point d’entrée `/auth/login` doit résister aux tentatives répétées de connexion.

#### Travail demandé

* Implémenter un mécanisme anti brute-force, par exemple :

  * middleware **rate limiting** (express-rate-limit),
  * délai progressif,
  * verrouillage temporaire après plusieurs tentatives échouées.
* Tester le fonctionnement avec et sans la protection.
* Ajuster la configuration pour un compromis utilisable + sécurisé.

### Exécution de l’application en HTTPS

La communication entre le front-end et le back-end doit être chiffrée.

#### Travail demandé

* Adapter le fichier **docker-compose** pour exécuter l’API en **HTTPS**.
* Gérer l’utilisation d’un certificat :

  * auto-signé, ou
  * généré spécifiquement pour l’activité.
* Vérifier que la SPA communique correctement avec l’API sécurisée.
* Documenter la procédure de mise en place.

### Livrables

* Le code modifié (front-end + back-end).
* Le code commité sur GitHub.
* Une démonstration en classe ou un enregistrement montrant le bon fonctionnement.
