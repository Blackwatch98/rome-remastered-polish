# Total War: ROME REMASTERED – Spolszczenie 🇵🇱

Fanowskie spolszczenie podstawowej gry **Total War: ROME REMASTERED** oraz dodatku **Barbarian Invasion** w wersji Steam na Windows. Obejmuje menu, interfejs kampanii i bitew, samouczki, porady, napisy i instrukcję. Tłumaczenie dodatku **Alexander** jest w przygotowaniu.

## 🚧 Status projektu

Podstawowe Rome i Barbarian Invasion mają osobne paczki, sprawdzone w grze na Steam na Windowsie. W kolejce prac pozostają tabele tekstowe dodatku Alexander oraz dalsza weryfikacja wspólnych okien Feral i materiałów wideo.

Gracze instalują [gotową paczkę moda](#instalacja-gotowej-paczki). [Budowanie ze źródeł](#budowanie-paczki-z-repozytorium) służy przygotowaniu wydania albo lokalnym testom.

## Postęp tłumaczenia

Wspólne pliki źródłowe moda i poprawki podstawki zawierają **27 593 klucze**, w tym **26 363 w `en.strings`**. Licznik obejmuje także warianty platformowe i wpisy techniczne. Zakres osobnych tabel Barbarian Invasion podano w [Postępie tłumaczenia](POSTEP.md#barbarian-invasion).

| Gra lub dodatek | Podsumowanie | Instrukcja HTML |
| --- | --- | ---: |
| **Rome (podstawka)** | Sprawdzono m.in. menu, interfejs bitew i kampanii, jednostki, budynki, dyplomację, doradców, samouczki oraz napisy. Paczka podstawki to `Rome-PL`. | 118/118 stron sprawdzonych |
| **Barbarian Invasion** | Sprawdzono kampanię, frakcje, jednostki, budynki, wydarzenia, bitwy historyczne, interfejs, skróty klawiszowe i napisy. Zachowano oryginalne łacińskie nazwy jednostek. Paczka dodatku to `Rome-BI-PL`. | 15/15 stron sprawdzonych |
| **Alexander** | Opracowano cztery wpisy z rodziny `Rome.Alex_Override`. W audycie osobnych tabel dodatku wyodrębniono 1549 nowych lub zmienionych kluczy względem Rome. | 3/3 strony sprawdzone |

W tabeli `Localizable_Game.strings` mod ma **9402/9402 kluczy z nadpisaniem**. We wspólnej tabeli Feral `Localizable.strings` opracowano **2016/2016 kluczy**, w tym nazwy i wartości techniczne zachowane w oryginale. Polskie napisy w launcherze Steam na Windowsie sprawdzono po podmianie `Localizable.strings` w lokalnej instalacji gry. Instrukcję sprawdzono w podglądzie HTML.

Szczegółowe liczniki, wyniki testów i kolejkę prac znajdziesz w [Postępie tłumaczenia](POSTEP.md).

## 📦 Instalacja

### Instalacja gotowej paczki

Każda paczka zawiera `modinfo.json` i katalog `data` z tłumaczeniami, w tym z pełnymi tabelami budynków i świty.

| Gra lub dodatek | Folder | Nazwa w menedżerze modów |
| --- | --- | --- |
| Rome | `Rome-PL` | ROME REMASTERED - Spolszczenie |
| Barbarian Invasion | `Rome-BI-PL` | ROME REMASTERED - Barbarian Invasion - Spolszczenie |

1. Zainstaluj paczkę z Warsztatu, jeśli dana wersja została tam opublikowana. W przypadku ZIP wypakuj folder wybranego moda do `%LOCALAPPDATA%\Feral Interactive\Total War ROME REMASTERED\Mods\My Mods\`. Plik `modinfo.json` powinien znajdować się bezpośrednio w folderze moda.
2. Przy aktualizacji kopii lokalnej zastąp cały folder wybranego moda.
3. Otwórz **Menedżer modów** (**Mod Manager**) w oknie startowym gry. Wybierz **Wygeneruj manifest ponownie** (**Regenerate Manifest**) dla lokalnej paczki i włącz odpowiednie spolszczenie.
4. Uruchom **Rome** lub **Barbarian Invasion** z angielskim językiem gry.

### Polski launcher Feral (opcjonalnie)

Okno startowe Feral, w tym Menedżer modów, odczytuje teksty z pliku `Contents/Resources/en.lproj/Localizable.strings` w katalogu instalacji gry Steam. Pierwsze uruchomienie gry z modem wczytuje tłumaczenia na potrzeby gry. Okno startowe przy każdym otwarciu nadal korzysta z własnej tabeli.

Aby spolszczyć również launcher, potrzebna jest osobna polska wersja tego pliku. Zrób kopię oryginału, zastąp go polskim `Localizable.strings` i otwórz launcher ponownie. To opcjonalna podmiana poza paczką moda. Weryfikacja plików gry w Steam może przywrócić oryginalną wersję.

### Budowanie paczki z repozytorium

Ten krok wykonuje osoba przygotowująca wydanie lub testująca zmiany ze źródeł. Wymaga Node.js i lokalnej instalacji gry.

```powershell
node build-mod.cjs "<katalog Contents/Resources/Data z instalacji gry>"
```

Skrypt kopiuje mod do nowego podkatalogu w `dist` i uzupełnia go pełnymi tabelami budynków i świty. Podmienia w nich wpisy z `patches/text`, dzięki czemu wspólny klucz może oznaczać „Stocznię” w tabeli budynków i „Szkutnika” w tabeli świty. Zmiany zapisuje w wygenerowanej paczce. Folder `Rome-PL` ze ścieżki wypisanej przez skrypt jest gotowy do lokalnej instalacji, spakowania albo publikacji.

### Budowanie paczki Barbarian Invasion

```powershell
node build-mod.cjs "<katalog Contents/Resources/Data z instalacji gry>" --bi
```

Skrypt zapisuje gotowy folder `Rome-BI-PL` w `dist/mod-bi-*/`. Do aktualizacji możesz użyć tego folderu lub spakować go do ZIP. [Instrukcja instalacji](#instalacja-gotowej-paczki).

## 🤝 Współpraca

Projekt jest otwarty na zgłaszanie błędów, sugestii tłumaczeń oraz propozycji ulepszeń.
