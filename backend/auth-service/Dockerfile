# backend/auth-service/Dockerfile
FROM golang:1.21-alpine

WORKDIR /app
COPY . .

RUN go mod download
RUN go build -o auth-service ./cmd

EXPOSE 8080
CMD ["./auth-service"]