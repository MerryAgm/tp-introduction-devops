# tp-introduction-devops

Site vitrine de démonstration — **CloudOps Engineering Lab**.

Dépôt GitHub : https://github.com/Mficius/tp-introduction-devops

Ce dépôt sert de support au TP *Introduction au DevOps — Git & GitHub*.
Le site fonctionne déjà : chaque étudiant clone le projet, travaille sur sa
propre branche `feature/prenom`, ajoute une fonctionnalité, puis ouvre une
Pull Request pour la faire relire et fusionner dans `main`.

## Structure

```
tp-introduction-devops/
│── index.html      → structure de la page (header, hero, sections)
│── style.css       → thème visuel (couleurs, typographie, layout)
│── script.js       → animation du terminal dans la hero section
│── images/         → ressources images (à compléter par les étudiants)
└── README.md
```

## Lancer le site en local

Aucune dépendance : ouvrez simplement `index.html` dans un navigateur,
ou servez le dossier avec :

```bash
python3 -m http.server 8000
```

puis rendez-vous sur `http://localhost:8000`.

## Fonctionnalités à ajouter (au choix, une par étudiant)

- Menu de navigation
- Section « À propos »
- Galerie d'images
- Section Contact
- Pied de page
- Bouton d'appel à l'action supplémentaire
- Nouvelle palette de couleurs
- Icônes
- Carte Google Maps (iframe)
- Amélioration du style CSS existant

Voir le TP complet pour la marche à suivre (branche, commit, push, Pull
Request, revue de code, merge).
