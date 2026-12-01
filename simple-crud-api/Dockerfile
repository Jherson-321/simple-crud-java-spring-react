FROM gradle:6.4.1-jdk8 AS build
WORKDIR /workspace
COPY . .
RUN sed -i 's/\r$//' gradlew && ./gradlew --no-daemon clean bootJar

FROM eclipse-temurin:8-jre
WORKDIR /app
RUN groupadd --system spring && useradd --system --gid spring spring
COPY --from=build /workspace/build/libs/*.jar app.jar
USER spring
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
