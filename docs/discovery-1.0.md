# Profil provisoire de découverte 1.0

Référence locale consultée le 28 décembre 2026 : Raptor-Catalog/docs/DISCOVERY.md (SHA-256 C591649AEA276C8E0A03A44D009AFE7262CCEF7F11101E03CDD8555CE74563C2), scripts/discovery.mjs et Raptor-Hub/discovery.json. Le guide et le manifeste officiels versionnés ne sont pas encore disponibles.

Pour DevNotes, schemaVersion vaut 1.0, id vaut devnotes, version correspond à package.json. Les champs name, type, category, description.fr et description.en sont des chaînes non vides de moins de 2048 caractères. La fiche du Hub reprend id, name, type, category, fr, en et version. La mise à jour de la fiche appartient au dépôt du Hub.

Le schéma des paquets signés est indépendant (schemas/catalog.json, SHA-256 8126BE5AC4BD6B93B5368C870E313B4CFB3476760EE716791D23BFE26ADAFCF7). Il impose portable et win-x64. Le ZIP web ne remplit pas ce contrat.
