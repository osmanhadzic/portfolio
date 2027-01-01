---
title: "HTTP QUERY: The Missing Method Between GET and POST"
date: "2026-12-26"
description: "What the HTTP QUERY method from RFC 10008 does, how it compares to GET and POST, and how to use it in ASP.NET Core, Go and JavaScript."
---

# HTTP QUERY: The Missing Method Between GET and POST

If you have built more than a couple of APIs, you have probably written this endpoint:

```http
POST /readings/search
```

It doesn't create or change anything. It only reads data. It is a `POST` because the filter no longer fit comfortably in a URL.

In June 2026 the IETF published [RFC 10008](https://www.rfc-editor.org/info/rfc10008), which gives that endpoint a proper method: **`QUERY`**. It carries a request body like `POST`, but is safe and idempotent like `GET`.

## The problem with GET and POST

Say we want greenhouse sensor readings that match a filter. With `GET`, the filter goes in the URL:

```http
GET /readings?sensorIds=gh-1,gh-2&minTemperature=30 HTTP/1.1
Host: api.example.com
```

For a filter this small, `GET` is the right choice. It gets awkward when the filter grows to hundreds of IDs or nested conditions:

- **Length limits are unpredictable.** Every proxy, gateway and server on the way can have its own.
- **Nested data doesn't fit.** You end up inventing your own syntax for it.
- **URLs leak.** They are more likely than bodies to end up in logs and bookmarks.

Sending a body with `GET` is not a way out: HTTP gives it no defined semantics, so you can't rely on it working.

`POST` fixes the size problem, but hides the intent. A client or proxy that sees a `POST` can't tell a search from a payment, so it can't assume that repeating the request is harmless.

## What QUERY looks like

```http
QUERY /readings HTTP/1.1
Host: api.example.com
Content-Type: application/json
Accept: application/json

{
  "sensorIds": ["gh-1", "gh-2"],
  "minTemperature": 30
}
```

The response is an ordinary `200 OK` with the results. The difference is in what the method promises:

| | GET | QUERY | POST |
|---|---|---|---|
| Safe | Yes | Yes | Not guaranteed |
| Idempotent | Yes | Yes | Not guaranteed |
| Request body | No defined semantics | Expected | Expected |
| Response cacheable | Yes | Yes | Only for later GET or HEAD requests |

**Safe** means the client isn't asking to change anything. **Idempotent** means repeating the request has the same intended effect as sending it once, so it can be retried after a dropped connection.

`QUERY` doesn't define a query language. The body can be JSON, form data, SQL or anything else the server accepts, and `Content-Type` says which.

## Trying it in ASP.NET Core

.NET 10 has `HttpMethod.Query` for clients and `HttpMethods.Query` for servers. I map the endpoint with `MapMethods`:

```csharp
using Microsoft.AspNetCore.Mvc;

var app = WebApplication.CreateBuilder(args).Build();

app.MapMethods("/readings", [HttpMethods.Query],
    ([FromBody] ReadingFilter filter) => Results.Ok(filter));

app.Run();

record ReadingFilter(string[] SensorIds, double MinTemperature);
```

To keep the example short, it returns the filter instead of querying a database. Calling it from `HttpClient`:

```csharp
using var request = new HttpRequestMessage(HttpMethod.Query, url)
{
    Content = JsonContent.Create(new ReadingFilter(["gh-1"], 30))
};

using var response = await client.SendAsync(request);
```

## Trying it in Go

Go's `net/http` accepts custom method names, and since Go 1.22 the router can match on them. I tested this with Go 1.27.2, where there is no `http.MethodQuery` constant yet, so the method is a plain string:

```go
mux.HandleFunc("QUERY /readings", func(w http.ResponseWriter, r *http.Request) {
	mediaType, _, err := mime.ParseMediaType(r.Header.Get("Content-Type"))
	if err != nil {
		http.Error(w, "missing or invalid Content-Type", http.StatusBadRequest)
		return
	}
	if mediaType != "application/json" {
		w.Header().Set("Accept-Query", "application/json")
		http.Error(w, "expected application/json", http.StatusUnsupportedMediaType)
		return
	}

	var filter ReadingFilter
	if err := json.NewDecoder(r.Body).Decode(&filter); err != nil {
		http.Error(w, "invalid filter", http.StatusBadRequest)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(filter)
})
```

The `Content-Type` check matters. The RFC requires servers to reject a `QUERY` whose content type is missing or doesn't match the body. The new `Accept-Query` response header tells the client which formats the resource supports.

## Calling it from JavaScript

`fetch` takes the method as a string:

```js
const response = await fetch("/readings", {
  method: "QUERY",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ sensorIds: ["gh-1"], minTemperature: 30 }),
});
```

Write `QUERY` in uppercase, because HTTP methods are case-sensitive. If the API is on another origin, the browser sends a CORS preflight first, so the server must list `QUERY` in `Access-Control-Allow-Methods`.

## Caching is possible, but harder

With `GET`, a cache can start from the URL. With `QUERY`, the cache key must also include the request body and its metadata, so the cache has to read the whole body before it can look anything up.

The RFC offers a neat alternative. The server can give the query its own URL and return it in the `Location` header:

```http
HTTP/1.1 200 OK
Content-Type: application/json
Location: /readings/queries/42
```

The client can then repeat the same query with a simple `GET /readings/queries/42`, which existing caches already understand. That URL may be temporary, so the client should be ready to fall back to the original `QUERY`.

## Before you use it in production

The standard is finished, but the software around it is still catching up. Check these first:

- **The whole request path.** Load balancers, API gateways, CDNs and firewalls may block methods they don't know. Test through the real infrastructure, not just localhost.
- **Your cache.** Being cacheable by the standard doesn't mean your CDN or browser caches it today.
- **Your API docs.** OpenAPI 3.2 can describe `QUERY` operations. Tools built for older versions may not.
- **Your handler.** The method name doesn't make code safe. If the handler changes business data, `QUERY` is the wrong method.

For a public API, I would add `QUERY` next to the existing `POST /search` endpoint and keep both until clients and infrastructure are ready.

## When to use which

- **GET** when the parameters fit comfortably in a URL, or people need to bookmark and share it.
- **QUERY** when you are only reading data, but the input is large, structured or shouldn't be in a URL.
- **POST** when the request creates something, changes state or triggers an action.

## Final thoughts

`QUERY` won't make a slow database faster, and it doesn't replace `GET`. What it does is let an API say what it means: *this request has a body, and it only reads.*

We have been writing `POST /search` for years because there was no better standard option. Now there is one.

---

*References*

- [RFC 10008: The HTTP QUERY Method](https://www.rfc-editor.org/info/rfc10008)
- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/info/rfc9110)
- [MDN: QUERY request method](https://developer.mozilla.org/docs/Web/HTTP/Reference/Methods/QUERY)
- [OpenAPI Specification 3.2](https://spec.openapis.org/oas/v3.2.0.html)
