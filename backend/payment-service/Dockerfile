# backend/product-service/Dockerfile
FROM openjdk:17-jdk-slim

WORKDIR /app
COPY ./target/payment-service.jar .

EXPOSE 8083
CMD ["java", "-jar", "payment-service.jar"]
