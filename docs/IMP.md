cd ecommerce-project/infrastructure
docker compose --env-file .env up --build

docker compose down
Feature
Description
Healthchecks
Add healthcheck: per service to monitor container health.
Service discovery
Add depends_on with condition: service_healthy once healthchecks exist.
Reverse proxy (Traefik or Nginx)
Central routing for api.example.com, shop.example.com.
Production file
Add docker-compose.prod.yml for minimized images, no local volumes.
Observability
Add Prometheus + Grafana for metrics, Loki for logs.
