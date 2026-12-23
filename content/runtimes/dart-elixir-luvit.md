---
related: runtimes/your-code
ref: Dart | https://dart.dev/server
ref: Elixir: Mix | https://hexdocs.pm/mix/Mix.html
ref: Luvit | https://luvit.io
---

# Dart, Elixir and Luvit

In each, listen on `0.0.0.0` and the port in `SERVER_PORT`.

## Dart

Upload a project with `pubspec.yaml`. The app runs `dart pub get` and then `dart run`.

```dart
final port = int.parse(Platform.environment['SERVER_PORT']!);
final server = await HttpServer.bind(InternetAddress.anyIPv4, port);
```

## Elixir

Upload a Mix project. The app runs `mix deps.get` and `mix run --no-halt`. Read the port with `System.get_env("SERVER_PORT")`.

## Luvit

Set `LUA_FILE` under **Startup**, default `app.lua`. Libraries listed in `LIT_PACKAGES` are installed when you reinstall. Read the port with `process.env.SERVER_PORT`.
