FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY target/portfolio-api-1.0.0.jar app.jar
EXPOSE 8080
ENV PORT=8080
ENTRYPOINT ["java","-jar","/app/app.jar"]
