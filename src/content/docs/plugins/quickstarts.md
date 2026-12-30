---
title: "Quickstarts"
description: "Minimal plugins in Rust, Go, Node.js and Python."
---

### Rust (`wire_format: "msgpack"`)

Rust plugins can import `db-plugin-protocol` directly to reuse all framing helpers and typed structs:

```rust
use db_plugin_protocol::{
    DriverCapabilities, HandshakeResult, PROTOCOL_VERSION, RpcError, RpcRequest,
    RpcResponseEnvelope, ShutdownResult, WireFormat, error_codes, read_request, write_frame,
};
use tokio::io::{BufReader, stdin, stdout};

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let mut reader = BufReader::new(stdin());
    let writer = std::sync::Arc::new(tokio::sync::Mutex::new(stdout()));

    loop {
        let envelope = match read_request(&mut reader, WireFormat::MsgPack).await {
            Ok(Ok(env)) => env,
            // An unknown method or bad params: the reply is ready to send.
            Ok(Err(reply)) => {
                write_frame(&mut *writer.lock().await, WireFormat::MsgPack, &*reply).await?;
                continue;
            }
            Err(err) if err.is_eof() => break,
            Err(err) => return Err(err.into()),
        };

        let writer = writer.clone();
        tokio::spawn(async move {
            let mut should_exit = false;
            let response = match envelope.request {
                RpcRequest::Handshake(req) if req.protocol_version == PROTOCOL_VERSION => {
                    let payload = HandshakeResult {
                        protocol_version: PROTOCOL_VERSION,
                        plugin_id: "acme.example".into(),
                        engine_id: "acme.example".into(),
                        plugin_version: env!("CARGO_PKG_VERSION").into(),
                        capabilities: DriverCapabilities::minimal_sql(),
                    };
                    RpcResponseEnvelope::ok(envelope.id, &payload).unwrap_or_else(|e| {
                        RpcResponseEnvelope::err(
                            envelope.id,
                            RpcError {
                                code: error_codes::INTERNAL_ERROR.into(),
                                message: e.to_string(),
                                details: None,
                            },
                        )
                    })
                }
                RpcRequest::Handshake(req) => RpcResponseEnvelope::err(
                    envelope.id,
                    RpcError {
                        code: error_codes::PROTOCOL_MISMATCH.into(),
                        message: format!(
                            "Unsupported protocol version {}; expected {}",
                            req.protocol_version, PROTOCOL_VERSION
                        ),
                        details: None,
                    },
                ),
                RpcRequest::Shutdown {} => {
                    should_exit = true;
                    RpcResponseEnvelope::ok(envelope.id, &ShutdownResult { ok: true })
                        .unwrap_or_else(|e| {
                            RpcResponseEnvelope::err(
                                envelope.id,
                                RpcError {
                                    code: error_codes::INTERNAL_ERROR.into(),
                                    message: e.to_string(),
                                    details: None,
                                },
                            )
                        })
                }
                _ => RpcResponseEnvelope::err(
                    envelope.id,
                    RpcError {
                        code: error_codes::UNSUPPORTED.into(),
                        message: "Not implemented".into(),
                        details: None,
                    },
                ),
            };

            let mut out = writer.lock().await;
            let _ = write_frame(&mut *out, WireFormat::MsgPack, &response).await;
            if should_exit {
                std::process::exit(0);
            }
        });
    }
    Ok(())
}
```

### Go (`wire_format: "msgpack"` or `"json"`)

Use `bufio.Scanner` (with a 64 MiB max token buffer) for NDJSON, or `binary.BigEndian` + `github.com/vmihailenco/msgpack/v5` (using struct tags matching the JSON field names) for MessagePack. Protect `os.Stdout` writes with a `sync.Mutex` and track per-request `context.CancelFunc`s in a map:

```go
package main

import (
	"bufio"
	"context"
	"encoding/json"
	"fmt"
	"os"
	"sync"
)

type Request struct {
	ID     uint64          `json:"id"`
	Method string          `json:"method"`
	Params json.RawMessage `json:"params"`
}

type Response struct {
	ID     uint64 `json:"id"`
	OK     bool   `json:"ok"`
	Result any    `json:"result,omitempty"`
	Error  *struct {
		Code    string `json:"code"`
		Message string `json:"message"`
	} `json:"error,omitempty"`
}

var (
	writeMu sync.Mutex
	cancels sync.Map // map[uint64]context.CancelFunc
)

func send(resp Response) {
	writeMu.Lock()
	defer writeMu.Unlock()
	b, _ := json.Marshal(resp)
	os.Stdout.Write(append(b, '\n'))
}

func main() {
	scanner := bufio.NewScanner(os.Stdin)
	scanner.Buffer(make([]byte, 64*1024), 64*1024*1024)
	for scanner.Scan() {
		var req Request
		if err := json.Unmarshal(scanner.Bytes(), &req); err != nil {
			fmt.Fprintf(os.Stderr, "invalid request: %v\n", err)
			continue
		}
		go func(r Request) {
			ctx, cancel := context.WithCancel(context.Background())
			cancels.Store(r.ID, cancel)
			defer func() { cancel(); cancels.Delete(r.ID) }()
			_ = ctx
			// Dispatch r.Method, write response with send(...)
		}(req)
	}
}
```

### Node.js >= 20 (`wire_format: "json"`)

See the full working, zero-dependency, end-to-end tested implementation in `examples/community-plugin-node/`:
- Manifest: `examples/community-plugin-node/plugin.json`
- Driver implementation: `examples/community-plugin-node/index.mjs`
- Subprocess test suite: `examples/community-plugin-node/plugin.test.mjs`

Run it locally with:
```bash
node --test examples/community-plugin-node/plugin.test.mjs
```

### Python 3 (`wire_format: "json"`)

Set `"command": "python3"` and `"runtime_args": ["-u", "plugin.py"]` in `plugin.json`. Always log to `sys.stderr` and synchronize `sys.stdout` writes with `threading.Lock`:

```python
import json
import sys
import threading

write_lock = threading.Lock()

def send(payload: dict) -> None:
    line = json.dumps(payload, separators=(",", ":")) + "\n"
    with write_lock:
        sys.stdout.write(line)
        sys.stdout.flush()

def handle(req: dict) -> None:
    req_id = req.get("id", 0)
    method = req.get("method", "")
    params = req.get("params") or {}
    if method == "handshake" and params.get("protocol_version") != 2:
        send({"id": req_id, "ok": False, "error": {"code": "protocol_mismatch", "message": "This plugin needs protocol version 2"}})
    elif method == "handshake":
        send({"id": req_id, "ok": True, "result": {"protocol_version": 2, "plugin_id": "community.py", "engine_id": "community.py", "plugin_version": "0.1.0", "capabilities": {"schemas": False, "enums": False, "transactions": False, "inline_editing": False, "modify_table_ddl": False, "visual_explain": False, "rls_simulator": False, "live_diagnostics": False, "query_cancellation": False, "is_file_based": False, "view_mode": "sql"}}})
    else:
        send({"id": req_id, "ok": False, "error": {"code": "unsupported", "message": f"Unsupported method: {method}"}})

for raw_line in sys.stdin:
    if raw_line.strip():
        req = json.loads(raw_line)
        if req.get("method") == "shutdown":
            send({"id": req.get("id", 0), "ok": True, "result": {"ok": True}})
            break
        threading.Thread(target=handle, args=(req,), daemon=True).start()
```
