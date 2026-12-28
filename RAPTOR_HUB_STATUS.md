# État Raptor Hub — DevNotes

Vérification du 2026-12-28. Identifiant permanent devnotes. Version 1.0.1, schéma provisoire 1.0, compatibilité partielle.

- Disponible en ZIP web autonome, manifeste lisible, icône, bannière, couverture, empreintes SHA-256 et publication par tag. Dépôt public. Accès sans authentification vérifié pour le [manifeste stable](https://github.com/raptorzenith/DevNotes/releases/latest/download/raptor.json) et le ZIP. Empreinte du ZIP conforme à la release validée.
- Vérifié localement avec Node.js 22 et jsdom. Édition, recherche, coloration, projets, déplacements, persistance, manifeste, versions, ressources, extraction, intégrité, profil simulé, réparation après corruption et retrait du programme isolé. Interface testée séparément dans le navigateur intégré avant empaquetage.
- Sans objet pour cette application web locale : installateur Windows, registre, élévation, service et arguments CLI.
- Restent à valider avec le vrai Hub : prise en charge web, détection et mise à jour pilotée par le Hub. Le catalogue local accepte uniquement portable/win-x64. Pas de signature ni d’URL publique de lancement. Capture Chrome réelle fournie séparément dans la release et sous assets/raptor/screenshots/.
- Revoir le contrat officiel et la provenance des fichiers avant référencement. Conserver le chemin et le profil navigateur lors des mises à jour.

[Profil de découverte 1.0](docs/discovery-1.0.md) testé. La fiche locale du Hub consultée indiquait encore 1.0.0. Régénération à effectuer côté Hub.

[Release publique v1.0.1](https://github.com/raptorzenith/DevNotes/releases/tag/v1.0.1) vérifiée le 28 décembre 2026. Cinq fichiers récupérés, empreintes et manifeste contrôlés. Lancement de l’archive sous Chrome en CI avec profil vierge. Passage 1.0.0 → 1.0.1 → 1.0.0 testé sur les deux ZIP locaux avec stockage simulé, contenu conservé. Aucune installation personnelle utilisée.

ZIP de la release : 182199 octets, SHA-256 ed72fe0c842d2ec305e7b648c18cfb6b60df3edac7bda0d9a923f5d7010f35e8.

## Vérification du 28 décembre 2026

Manifeste conforme au [schéma 1.0](https://github.com/raptorzenith/Raptor-Catalog/blob/fa47584d04c9ca09965f6d0bf7e791e64b98ffaf/schemas/raptor.schema.json). Les tests du Hub couvrent la lecture du répertoire local et sa séparation des paquets signés. La conformité du manifeste ne valide pas les opérations d’installation et de mise à jour depuis le Hub.
