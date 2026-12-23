---
icon: openjdk
related: runtimes/your-code
ref: Spring Boot: executable jars | https://docs.spring.io/spring-boot/specification/executable-jar/index.html
---

# Java

## Run your app

1. Build a runnable JAR with dependencies included.
2. Upload it and set `JARFILE` under **Startup**, default `server.jar`.
3. Choose a Java version and start.

For Spring Boot, set the port in `application.properties`:

```properties
server.port=${SERVER_PORT}
server.address=0.0.0.0
```

## Common problems

### no main manifest attribute

The JAR is not runnable. Set the main class in your build tool.

### UnsupportedClassVersionError

Choose a newer Java version, or build for an older one.
