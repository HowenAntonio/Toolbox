# Toolbox

Portal untuk semua tool. Setiap tool ada di repo sendiri dan di-deploy ke GitHub Pages sendiri;
portal ini hanya berisi daftar tautan.

## Menambah tool baru

Tambahkan satu entri di `tools.json`, lalu push ke `main`:

```json
{
  "name": "Nama Tool",
  "description": "Deskripsi singkat.",
  "url": "https://howenantonio.github.io/nama-repo/",
  "tags": ["tag1", "tag2"]
}
```

## Deploy

Push ke `main` -> GitHub Actions deploy ke GitHub Pages.
Aktifkan sekali: repo **Settings -> Pages -> Source: GitHub Actions**.
Situs: https://howenantonio.github.io/Toolbox/
