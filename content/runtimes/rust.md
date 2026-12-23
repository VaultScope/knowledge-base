---
icon: rust
related: runtimes/your-code
ref: Cargo book | https://doc.rust-lang.org/cargo/
---

# Rust

## Run your app

Upload the project (with `Cargo.toml`, without `target/`) or clone it from Git. The app runs `cargo run --release` on each start.

Listen on `0.0.0.0` and the `SERVER_PORT` variable.

## Common problems

### The build is very slow or gets killed

Compiling needs much more memory and disk than running. Choose a larger plan, or reduce dependencies.

### The disk fills up

Delete the `target/` folder; the next start rebuilds it.
