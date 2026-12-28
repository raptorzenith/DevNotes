# DevNotes

Conserver l’ID devnotes, le fonctionnement autonome et le stockage devnotes.v1. Pour chaque évolution, vérifier les spécifications Raptor Hub et Raptor-Catalog disponibles, préserver les données, synchroniser version, manifeste et changelog, exécuter npm run build et actualiser RAPTOR_HUB_STATUS.md et les guides. Ne pas modifier le catalogue sans autorisation. Voir docs/RAPTOR_HUB.md.

Contrat de référence épinglé pour les tests : [profil de découverte 1.0](docs/discovery-1.0.md). Vérifier toute évolution du contrat avant publication.

Valider raptor.json contre le [schéma RAPTOR 1.0 vérifié](https://github.com/raptorzenith/Raptor-Catalog/blob/fa47584d04c9ca09965f6d0bf7e791e64b98ffaf/schemas/raptor.schema.json). Lors d’une migration, vérifier le schéma publié et mettre à jour cette référence et les tests.
