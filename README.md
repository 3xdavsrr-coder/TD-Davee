# Liste de tâches

Application web simple réalisée dans le cadre de l'épreuve pratique CI/CD et conteneurisation.

## Test local

```bash
php -l tests/verifier.php
php tests/verifier.php
```

![CI](https://github.com/3xdavsrr-coder/TD-Davee/actions/workflows/ci.yml/badge.svg)

## Lancer avec Docker Compose

```bash
docker compose up -d --build
```

Ouvrir ensuite [http://localhost:8080](http://localhost:8080).

Pour arrêter le conteneur :

```bash
docker compose down
```
