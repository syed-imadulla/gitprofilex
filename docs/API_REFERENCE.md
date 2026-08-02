# GitProfileX API Reference

## Base URL
`/api/v1`

## Endpoints

### 1. Generate GitHub Stats Card

Generates an SVG image displaying the GitHub statistics for a given user.

**Endpoint:** `GET /stats`

#### Query Parameters

| Parameter      | Type      | Default  | Description |
|----------------|-----------|----------|-------------|
| `username`     | `string`  | Required | The GitHub username to fetch stats for. |
| `theme`        | `string`  | `default`| The theme to apply (e.g., `default`, `dracula`, `github-dark`). |
| `count_private`| `boolean` | `false`  | Whether to count private contributions (Requires elevated token setup). |
| `show_icons`   | `boolean` | `true`   | Whether to display icons next to stats. |
| `hide_border`  | `boolean` | `false`  | Hides the outer border of the card. |
| `hide_rank`    | `boolean` | `false`  | Hides the calculated rank badge. |
| `width`        | `number`  | `495`    | Forces a specific width for the SVG canvas. |

#### Example Request

```http
GET /api/v1/stats?username=torvalds&theme=dracula&hide_border=true
```

#### Example Response
Returns: `Content-Type: image/svg+xml; charset=utf-8`

*(Binary SVG Data)*

---

### 2. Health Check

Verifies the operational status of the API.

**Endpoint:** `GET /health`

#### Example Request
```http
GET /api/v1/health
```

#### Example Response
```json
{
  "status": "ok",
  "timestamp": "2026-08-02T10:00:00.000Z"
}
```
