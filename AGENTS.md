# DevNotes

Conserver l’ID devnotes, le fonctionnement autonome et le stockage devnotes.v1. Pour chaque évolution, vérifier les spécifications Raptor Hub et Raptor-Catalog disponibles, préserver les données, synchroniser version, manifeste et changelog, exécuter npm run build et actualiser RAPTOR_HUB_STATUS.md et les guides. Ne pas modifier le catalogue sans autorisation. Voir docs/RAPTOR_HUB.md.

Contrat de référence épinglé pour les tests : [profil de découverte 1.0](docs/discovery-1.0.md). Vérifier toute évolution du contrat avant publication.

Valider raptor.json contre le [schéma RAPTOR 1.0 vérifié](https://github.com/raptorzenith/Raptor-Catalog/blob/fa47584d04c9ca09965f6d0bf7e791e64b98ffaf/schemas/raptor.schema.json). Lors d’une migration, vérifier le schéma publié et mettre à jour cette référence et les tests.

## Publication automatique obligatoire sur GitHub

Tous les futurs projets doivent être publiés dans un dépôt GitHub **public** sous le compte `raptorzenith`. Choisir la visibilité `public` dès la création. Avant toute mise en ligne, contrôler les fichiers, l’historique et les artefacts pour éviter d’exposer des secrets ou des données privées. Vérifier ensuite que le dépôt est accessible sans authentification. Signaler tout blocage empêchant la publication publique.

Dès la première version fonctionnelle validée, puis à chaque tâche de développement, de correction ou de documentation terminée et validée, publier les changements du projet sans attendre une demande supplémentaire, sauf instruction contraire de l’utilisateur.

1. Vérifier le dépôt cible sous raptorzenith. Si aucun dépôt correspondant n’existe, initialiser Git dans ce seul sous-dossier si nécessaire et créer le dépôt GitHub indépendant après vérification de son nom. Ne jamais publier le dossier parent.
2. Exécuter les contrôles adaptés, vérifier le diff et exclure secrets, données privées et travaux étrangers à la tâche. Créer un commit explicite et effectuer le push sur la branche prévue en respectant les protections du dépôt. Si une revue est requise, ouvrir une pull request.
3. Vérifier le commit distant et fournir son lien. Pour une livraison versionnée, suivre aussi les règles RAPTOR de tag, de validation et de GitHub Release. En cas de blocage, signaler la cause et ce qui reste à publier. Ne jamais annoncer une publication non vérifiée.
