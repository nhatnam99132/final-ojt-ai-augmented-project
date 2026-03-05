## Build & Run (single-stage, image nặng)

Chạy trực tiếp build và chạy app trong container (không multi-stage, image sẽ lớn hơn):

```sh
docker build -t api-springboot .
docker run -e DB_URL=jdbc:mysql://host.docker.internal:3306/mock_project -e DB_USERNAME=root -e DB_PASSWORD=yourpass -p 81:8080 api-springboot
```

---
docke run -d --name sonarqube -p 9000:9000 -e SONAR_SEARCH_JAVAOPTS="-Xms512m -Xmx2g" -e SONAR_ES_BOOTSTRAP_CHECKS_DISABLE=true sonarqube:lts-community