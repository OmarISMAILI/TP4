# Activité Pratique N°4 - Angular Framework

## Étape 2 : Intégration de Bootstrap & Bootstrap Icons 

### Pour offrir une interface élégante et moderne, nous allons intégrer la bibliothèque CSS Bootstrap.

### 3.1 Installation des dépendances NPM
![img.png](img.png)

### 3.2 Importation dans le fichier de style global 
![img_1.png](img_1.png)

## Étape 3 : Composants Standalone et Routage 
### 4.1 Génération des composants
#### Génération de deux composants distincts pour la page d'accueil et le catalogue de produits :

![img_2.png](img_2.png)
### 4.2 Configuration des routes dans app.routes.ts
#### Définition des règles de navigation dans le fichier src/app/app.routes.ts :

![img_3.png](img_3.png)

### 4.3 Barre de navigation globale dans app.component.html 
#### Importation de RouterOutlet et RouterLink :

![img_4.png](img_4.png)

#### Insertion du code HTML dans app.html :

![img_5.png](img_5.png)

#### Page d'acceuil

![img_6.png](img_6.png)

#### Page de produits :

![img_7.png](img_7.png)

## Étape 4 : Gestion de la vue produits et nouvelle syntaxe  Angular 19 

### 5.1 Logique du composant (src/app/products/products.ts)

![img_9.png](img_9.png)

### 5.2 Template HTML avec le contrôle de flux (src/app/products/products.html)

![img_10.png](img_10.png)

## Étape 5 : Refactorisation avec un Service Angular 
#### Mise en œuvre du principe de séparation des préoccupations (SoC) via la délégation de la gestion du catalogue à un service Angular.
### 6.1 Génération du service

![img_11.png](img_11.png)

### 6.2 Implémentation du service (src/app/services/product.service.ts)

![img_12.png](img_12.png)

### 6.3 Injection du service dans Products

![img_13.png](img_13.png)

#### Products page
![img_14.png](img_14.png)

## Étape 6 : Interconnexion avec un Backend HTTP Spring Boot &  CORS 

### 7.1 Déclaration de HttpClient dans app.config.ts

#### Activation du client HTTP (provideHttpClient) dans la configuration principale d'Angular 19 (mode standalone) :

![img_15.png](img_15.png)

### 7.2 Refactorisation de ProductService avec HttpClient & RxJS

![img_16.png](img_16.png)

### 7.3 Souscription aux Observables dans le composant 

![img_17.png](img_17.png)
