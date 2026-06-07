# Reqres API Automation

Automation testing untuk [Reqres.in](https://reqres.in) REST API menggunakan TypeScript, Mocha, Chai, dan Axios.

## Prasyarat

- Node.js (v16+)
- npm

## Instalasi

```bash
npm install
```

## Konfigurasi

Salin `.env.example` ke `.env` dan sesuaikan:

```bash
cp .env.example .env
```

## Menjalankan Test

```bash
npm test
```

## Struktur Proyek

```
src/
├── clients/      # HTTP client (Axios instance)
├── config/       # Konfigurasi API & environment
├── models/       # Interface/type definitions
├── services/     # Service layer (API calls)
└── tests/        # Test specs
```
