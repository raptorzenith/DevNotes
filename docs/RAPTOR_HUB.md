# DevNotes et Raptor Hub

Identifiant permanent `devnotes`, type `web`, catégorie `development`. Application locale en français pour navigateur moderne avec stockage local et prise en charge de dialog. Lanceur facultatif sous Windows. Compatibilité partielle avec le contrat provisoire 1.0.

## Utilisation autonome

Télécharger DevNotes-Web-vVERSION.zip et SHA256SUMS.txt depuis la même release. Comparer les empreintes avec Get-FileHash -Algorithm SHA256 sous PowerShell. En cas de différence, interrompre l’opération. Les empreintes détectent les altérations mais ne constituent pas une signature.

Extraire dans un dossier utilisateur dédié, sans droits administrateur. Ouvrir index.html à la racine ou Demarrer.cmd sous Windows. Aucune option CLI, aucun serveur, aucune installation système. Le ZIP embarque Markdown-it et Highlight.js avec leurs licences. Conserver le sous-dossier node_modules fourni.

## Données, mise à jour et réparation

Les projets et notes restent dans le profil du navigateur sous la clé localStorage devnotes.v1. Le stockage des URL file dépend du navigateur et du chemin. Changer de profil, d’URL ou de dossier peut rendre les notes invisibles. Revenir au chemin et au profil initiaux pour les retrouver. Une version hébergée aurait un espace distinct.

Avant mise à jour, exporter les notes importantes séparément en Markdown et sauvegarder le profil via les outils du navigateur. Les exports ne sauvegardent pas le classement. Fermer les onglets, conserver une copie du programme précédent, vérifier le ZIP et remplacer le programme au même chemin. Contrôler le manifeste, les notes et l’aperçu. En cas d’échec, remettre la copie précédente au même emplacement. Pour réparer, réextraire le ZIP vérifié de la même version. Pour désinstaller, retirer uniquement le dossier du programme après avoir mis les exports à part. Aucune suppression des données du navigateur par DevNotes.

## Contrat et publication

Lire id et version dans raptor.json à la racine extraite. Pour le canal stable, récupérer https://github.com/raptorzenith/DevNotes/releases/latest/download/raptor.json et comparer les versions SemVer du même identifiant et canal. Le ZIP contient distribution.packages[0].entrypoint = index.html. Le site RAPTOR est celui de l’éditeur. Aucune URL publique de l’application n’est établie. Ne pas exécuter ce ZIP comme un EXE. Le schéma catalogue local 1 exige portable et win-x64. Attendre la prise en charge web avant référencement. Aucune mise à jour automatique ni coordination de processus.

Sous Node.js 22, lancer npm ci --ignore-scripts puis npm run build. Pour changer la version, utiliser npm version VERSION --no-git-tag-version, mettre à jour le premier titre de version dans CHANGELOG.md, lancer npm run sync puis npm run build. Le manifeste est généré par hub.cjs depuis package.json. Vérifier le statut, committer puis pousser le tag vVERSION sur le commit validé. Le workflow publie ZIP, raptor.json, CHANGELOG.md et SHA256SUMS.txt. Les suffixes alpha, beta et nightly produisent des préversions.
