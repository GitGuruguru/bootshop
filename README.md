# 3DOVERPRINT

Sklep demonstracyjny drukarek 3D zbudowany w React/Vite.

## Uruchomienie

Wymagane: Node.js 20 lub nowszy.

```bash
cd /workspaces/bootshop
npm install
npm run dev
```

Aplikacja będzie dostępna pod adresem wyświetlanym przez Vite, zwykle `http://localhost:5173`.

## Pozostałe polecenia

```bash
npm run build
npm run preview
```

`npm run build` tworzy wersję produkcyjną w `dist/`. `npm run preview` uruchamia lokalny podgląd tej wersji.

## Struktura

- `src/components/` — komponenty stron i elementów wspólnych
- `src/data/` — dane produktów
- `src/hooks/` — hooki React
- `src/utils/` — pomocnicze funkcje np. obsługa koszyka
- `src/App.jsx` — konfiguracja routingu i stanu koszyka
- `src/styles.css` — style aplikacji
