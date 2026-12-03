# JobTracker – Aplikacja do zarządzania rekrutacjami

Projekt realizowany w ramach przedmiotu Narzędzia Praktyki Inżynierskiej.

**Live Demo:** https://dkuczma7.github.io/JobTracker/

## Zespół projektowy

- Dawid Kuczma
- Iryna Kuptsova
- Zuzanna Szlachcińska

## O projekcie

JobTracker to prosta aplikacja webowa, która pomaga uporządkować proces szukania pracy. Pozwala zapisywać znalezione oferty, śledzić postępy rekrutacji, dodawać własne notatki i zapisywać informację o wersji CV wysłanej do danej firmy.

Dzięki temu wszystkie informacje o rekrutacjach znajdują się w jednym miejscu i nie trzeba szukać ich w arkuszach kalkulacyjnych czy skrzynce mailowej.

## Funkcje aplikacji

- **Dodawanie i edycja ofert** – możliwość dodawania nowych ofert i zmieniania zapisanych informacji. Przy zapisie aplikacja sprawdza, czy podano nazwę firmy i stanowisko.
- **Usuwanie ofert** – wybraną ofertę można usunąć z listy. Przed usunięciem pojawia się prośba o potwierdzenie.
- **Statusy rekrutacji** – każdej ofercie można przypisać jeden z pięciu statusów:
  - Do zaaplikowania – szary
  - Wysłane – niebieski
  - Rozmowa – żółty
  - Oferta – zielony
  - Odrzucono – czerwony
- **Notatki i informacje o ofercie** – możliwość zapisania linku do ogłoszenia, wymagań oraz własnych notatek. Można też wskazać wersję CV wysłaną do danej firmy.
- **Zapisywanie danych** – oferty są automatycznie zapisywane w przeglądarce przy użyciu `localStorage`. Przy pierwszym uruchomieniu dostępne są również przykładowe wpisy.
- **Eksport i import danych** – zapisane oferty można pobrać do pliku JSON, a później wczytać je ponownie. Przy imporcie aplikacja sprawdza poprawność pliku.

## Technologie

- **HTML5** – struktura strony
- **Sass (SCSS) / CSS3** – wygląd aplikacji i style oparte na metodologii BEM
- **JavaScript (ES6 Modules)** – obsługa funkcji aplikacji
- **localStorage** – zapisywanie danych w przeglądarce
- **JSON** – eksport i import kopii zapasowych
- **GitHub Pages** – publikacja aplikacji

## Jak uruchomić?

Najprościej skorzystać z opublikowanej wersji aplikacji:

https://dkuczma7.github.io/JobTracker/
