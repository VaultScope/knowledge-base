---
icon: python
related: runtimes/your-code
ref: pip requirements files | https://pip.pypa.io/en/stable/reference/requirements-file-format/
---

# Python

## Run your app

1. Upload your code and a `requirements.txt`.
2. Set `PY_FILE` under **Startup**, default `app.py`.
3. Start. Requirements are installed on each start.

```python
import os
from http.server import HTTPServer, SimpleHTTPRequestHandler

HTTPServer(('0.0.0.0', int(os.environ['SERVER_PORT'])), SimpleHTTPRequestHandler).serve_forever()
```

Choose the Python version under **Startup**.

## Common problems

### ModuleNotFoundError

Add the package to `requirements.txt` and restart. Do not upload your local virtual environment.

### A package fails to install

It may need a newer or older Python, or system libraries. Try another version under **Startup**.

### No output in the console

Python buffers output. Use `print(..., flush=True)`.
