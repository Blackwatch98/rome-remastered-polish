# Total War: ROME REMASTERED – Spolszczenie 🇵🇱

Pełne fanowskie spolszczenie tekstów podstawowej gry **Total War: ROME REMASTERED** w wersji Steam na Windows. Obejmuje menu, interfejs kampanii i bitew, samouczki, porady, napisy i instrukcję. Tłumaczenia dodatków **Barbarian Invasion** i **Alexander** są w przygotowaniu.

## 🚧 Status projektu

Aktualna paczka testowa jest przeznaczona do podstawowego Rome. Kolejne obszary to sprawdzenie wspólnych okien Feral i opracowanie tekstów z osobnych tabel dodatków.

Gracze instalują [gotową paczkę moda](#instalacja-gotowej-paczki). [Budowanie ze źródeł](#budowanie-paczki-z-repozytorium) służy przygotowaniu wydania albo lokalnym testom.

## Postęp tłumaczenia

Źródła moda zawierają łącznie **27 500 kluczy**, w tym **26 363 w `en.strings`**. Licznik obejmuje także warianty platformowe i wpisy techniczne.

| Gra lub dodatek | Podsumowanie | Instrukcja HTML |
| --- | --- | ---: |
| **Rome (podstawka)** | Opracowano menu, interfejs bitew i kampanii, jednostki, budynki, dyplomację, doradców, samouczki oraz napisy. Paczka testowa jest gotowa do zbudowania ze źródeł. | 118/118 stron sprawdzonych |
| **Barbarian Invasion** | W grze sprawdzono opisy kampanii i frakcji, opracowane nazwy na mapie, samouczek bitwy, dwie bitwy historyczne, dyplomację Hunów i nomadów, komplet nazw i opisów jednostek i okrętów oraz klasyczną tabelę budynków. Zachowano oryginalne łacińskie nazwy jednostek. | 15/15 stron sprawdzonych |
| **Alexander** | Opracowano cztery wpisy z rodziny `Rome.Alex_Override`. W audycie osobnych tabel dodatku wyodrębniono 1549 nowych lub zmienionych kluczy względem Rome. | 3/3 strony sprawdzone |

W tabeli `Localizable_Game.strings` mod ma **9402/9402 kluczy z nadpisaniem**. We wspólnej tabeli Feral `Localizable.strings` opracowano **2016/2016 kluczy**, w tym nazwy i wartości techniczne zachowane w oryginale. Polskie napisy w launcherze Steam na Windowsie sprawdzono po podmianie `Localizable.strings` w lokalnej instalacji gry. Instrukcję sprawdzono w podglądzie HTML.

Szczegółowe liczniki, wyniki testów i kolejkę prac znajdziesz w [Postępie tłumaczenia](POSTEP.md).

## 📦 Instalacja

### Instalacja gotowej paczki

Gotowa paczka zawiera wszystkie pliki moda, w tym pełne tabele budynków i świty. Do jej instalacji i uruchamiania wystarczy Mod Manager.

1. Zainstaluj paczkę z Warsztatu, jeśli dana wersja została tam opublikowana. W przypadku paczki ZIP wypakuj folder `Rome-PL` do `%LOCALAPPDATA%\Feral Interactive\Total War ROME REMASTERED\Mods\My Mods\`. Plik `modinfo.json` powinien być bezpośrednio w folderze `My Mods\Rome-PL`.
2. Przy aktualizacji kopii lokalnej zastąp cały jej folder. Przy scaleniu folderów stare, skrócone tabele mogą pozostać w modzie i powodować błędy `ROMAN` lub `generic_repair`.
3. Otwórz **Menedżer modów** (**Mod Manager**) w oknie startowym gry i włącz **ROME REMASTERED - Spolszczenie**. Przy instalacji lub aktualizacji kopii lokalnej wybierz **Wygeneruj manifest ponownie** (**Regenerate Manifest**).
4. Uruchom podstawowe **Rome** z angielskim językiem gry.

### Polski launcher Feral (opcjonalnie)

Okno startowe Feral, w tym Menedżer modów, odczytuje teksty z pliku `Contents/Resources/en.lproj/Localizable.strings` w katalogu instalacji gry Steam. Pierwsze uruchomienie gry z modem wczytuje tłumaczenia na potrzeby gry. Okno startowe przy każdym otwarciu nadal korzysta z własnej tabeli.

Aby spolszczyć również launcher, potrzebna jest osobna polska wersja tego pliku. Zrób kopię oryginału, zastąp go polskim `Localizable.strings` i otwórz launcher ponownie. To opcjonalna podmiana poza paczką moda. Weryfikacja plików gry w Steam może przywrócić oryginalną wersję.

### Budowanie paczki z repozytorium

Ten krok wykonuje osoba przygotowująca wydanie lub testująca zmiany ze źródeł. Wymaga Node.js i lokalnej instalacji gry.

```powershell
node build-mod.cjs "<katalog Contents/Resources/Data z instalacji gry>"
```

Skrypt kopiuje mod do nowego podkatalogu w `dist` i uzupełnia go pełnymi tabelami budynków i świty. Podmienia w nich wpisy z `patches/text`, dzięki czemu wspólny klucz może oznaczać „Stocznię” w tabeli budynków i „Szkutnika” w tabeli świty. Zmiany zapisuje w wygenerowanej paczce. Folder `Rome-PL` ze ścieżki wypisanej przez skrypt jest gotowy do lokalnej instalacji, spakowania albo publikacji.

### Budowanie paczki testowej Barbarian Invasion

```powershell
node build-mod.cjs "<katalog Contents/Resources/Data z instalacji gry>" --bi
```

Skopiuj folder `Rome-BI-PL` ze ścieżki wypisanej przez skrypt (`dist/mod-bi-*/Rome-BI-PL`) do `My Mods`. Gotowa paczka zawiera `modinfo.json` i folder `data` z tłumaczeniami. Wybierz **Barbarian Invasion** z angielskim językiem gry i włącz **ROME REMASTERED - Barbarian Invasion - Spolszczenie** w Menedżerze modów. Wybierz **Wygeneruj manifest ponownie** po skopiowaniu paczki.

## 🤝 Współpraca

Projekt jest otwarty na zgłaszanie błędów, sugestii tłumaczeń oraz propozycji ulepszeń.
