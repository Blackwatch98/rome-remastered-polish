# Postęp tłumaczenia

[Wróć do README](README.md)

| Zakres | Pokrycie | Co zostało sprawdzone |
| --- | ---: | --- |
| `Localizable_Game.strings` | 9402/9402 kluczy (100%) | Wszystkie klucze mają nadpisanie. Wyniki testów poszczególnych grup podano niżej. |
| `Localizable.strings` | 2016/2016 kluczy (100%) | 1680 wartości zastąpiono tłumaczeniami, 336 zachowano w oryginale. Sprawdzono okno startowe Feral w wersji Steam na Windowsie po podmianie pliku w instalacji gry. |
| Instrukcja HTML | 136/136 stron (100%) | 118 stron Rome, 15 Barbarian Invasion i 3 Alexander sprawdzono w podglądzie HTML. |
| Cudzysłowy na ekranie ładowania | 148/148 (100%) | Sprawdzono format cytatów podstawki i czterech wariantów Alexander. |

Pokrycie liczy klucze, w tym warianty platformowe, nazwy własne i wpisy techniczne. Sekcje poniżej podają zakres testów poszczególnych grup. Grupy mogą się pokrywać, a liczniki instrukcji dotyczą stron HTML.

Pliki źródłowe moda zawierają łącznie **27 593 kluczy**, liczonych osobno w obrębie każdego pliku. To 26 363 w `en.strings`, 190 w `shortcut.txt`, 795 w `export_units.txt`, 146 w `rebel_faction_descr.txt` i 99 w poprawkach do tabel budynków i świty w `patches/text`. Ta liczba obejmuje także rozpoczęte obszary i uwzględnia sytuacje, w których ten sam napis ma klucze w kilku plikach lub wariantach platformowych.

## Rome (gra podstawowa)

### Menu, ustawienia i wspólne okna

| Obszar | Opracowane | Sprawdzone w grze | Zakres |
| --- | ---: | ---: | --- |
| Menu główne i podmenu: nawigacja | 37/37 (100%) | 37/37 (100%) | Klucze `Rome.InGame.UI_FERAL_LP_*` w `Localizable_Game.strings`, poza etykietami kampanii BI i Alexander |
| Menu główne i podmenu: ekrany szczegółowe i okna dialogowe | 6 | 6 | Zidentyfikowane wpisy ustawień kampanii. Pełny zakres w ustalaniu. |
| Ustawienia grafiki (podstawowe) | 53 | 53 | Zidentyfikowane wpisy pierwszego ekranu dostępnego z menu głównego. Pełny zakres w ustalaniu. |
| Ustawienia grafiki (zaawansowane) | 138 | 138 | Zidentyfikowane etykiety, opcje i podpowiedzi, w tym warianty platformowe. Pełny zakres w ustalaniu. |
| Grafika i ekran — dodatkowe komunikaty | 19/19 (100%) | 19/19 (100%) | Potwierdzenie trybu wyświetlania, rozmiar interfejsu, jakość grafiki oraz ponowne wczytanie mapy lub uruchomienie gry. Przejrzano także 11 oznaczeń takich jak FXAA i SSAO, które zachowano w oryginale. |
| Ustawienia dźwięku | 103/103 (100%) | 103/103 (100%) | Uzupełniono 14 starszych wpisów, m.in. DirectSound i EAX. Potwierdzono w grze całą partię uzupełnień. Dodatkową etykietę wyciszenia efektów ujęto w wierszu uzupełnień. Oznaczenia 5.1, Mono i Stereo zachowano w oryginale poza licznikiem. |
| Klasyczne ustawienia grafiki — uzupełnienia | 71/71 (100%) | 71/71 (100%) | Starsze opcje rozdzielczości, sprzętowego T&L, kolorów, wydajności i efektów. |
| Klasyczne ustawienia dźwięku — uzupełnienia | 15/15 (100%) | 15/15 (100%) | DirectSound, EAX, Dolby Surround, wybór sterownika i wyciszanie efektów. |
| Ustawienia sterowania | 158/158 (100%) | 158/158 (100%) | Zidentyfikowane etykiety przypisywania klawiszy, akcje, zapisy i wczytywanie zestawów oraz okno sterowania w samouczku. Oznaczenia Cmd i Ctrl zachowano w oryginale poza licznikiem. |
| Ustawienia rozgrywki | 159/159 (100%) | 159/159 (100%) | Zidentyfikowane etykiety, opcje i podpowiedzi kamery, zasad bitew i kampanii, wspomagania wyboru oraz powiadomień. Etykietę RADAR zachowano w oryginale poza licznikiem. |
| Twórcy | 5 | 5 | Nagłówek, etykieta i podpowiedzi menu oraz wzmianka na panelu pomocy. |
| Wczytywanie gry | 57 | 57 | Okna wczytywania kampanii, bitew i powtórek, sortowanie oraz komunikaty o zapisach. Pełny zakres w ustalaniu. |
| Zapisy kampanii i powtórek — dotychczasowa partia | 54/54 (100%) | 54/54 (100%) | Zapisywanie, zapisy automatyczne, nadpisywanie plików, chmura Steam i ostrzeżenia o niezgodności modów lub wersji. |
| Menu pauzy — dotychczasowa partia | 17/17 (100%) | 17/17 (100%) | Wznowienie, powrót do menu głównego, poddanie, remis i ponowne rozpoczęcie bitwy. |
| Potwierdzanie zmian ustawień — dotychczasowa partia | 4/4 (100%) | 4/4 (100%) | Zatwierdzanie zmian, anulowanie oraz ograniczenie zmiany rozdzielczości z menu pauzy. |
| Wspólne przyciski i okna dialogowe — dotychczasowa partia | 35/35 (100%) | 35/35 (100%) | Przyciski, potwierdzenia, błędy nazwy pliku oraz okna wyboru wersji ustawień i zmiany rozdzielczości. W grze potwierdzono działanie etykiety „Resetuj porady”. Etykietę OK zachowano w oryginale poza licznikiem. |
| Menu gry wieloosobowej i komunikaty sieciowe — nowa partia | 323/323 (100%) | 323/323 (100%) | Lobby, czat, konfiguracja sesji, filtry, problemy z połączeniem i synchronizacją oraz podpowiedzi dla sojuszników. Wcześniej sprawdzony wpis „Denary drużyny” pozostaje ujęty w liczniku bitwy niestandardowej. |
| Wybór frakcji i warunki zwycięstwa | 45/45 (100%) | 45/45 (100%) | Etykiety frakcji i armii, wybór stron oraz cele kampanii. |
| Podpowiedzi menu i przyciski doradcy | 36/36 (100%) | 36/36 (100%) | Pomoc kontekstowa, sterowanie tekstem i głosem doradcy oraz przejścia między menu. |
| Konfiguracja bitwy i dobór oddziałów | 46/46 (100%) | 46/46 (100%) | Typy terenu, armie i posiłki oraz etykiety zdolności oddziałów. |
| Menu edytorów i wybór pola bitwy | 35/35 (100%) | 35/35 (100%) | Etykiety edytora w tabelach menu, informacje o terenie i wybór pola bitwy. |
| Wspólne komunikaty armii, dźwięku i wczytywania | 8/8 (100%) | 8/8 (100%) | Brak armii, przekroczenie budżetu, sterownik dźwięku i wynik wczytywania. |
| Nawigacja menu, scenariusze i trudność | 34/34 (100%) | 34/34 (100%) | Klasyczne menu główne, nowa gra, kampanie, poziomy trudności i wybór rodzaju samouczka. |
| Gra sieciowa, poczekalnia i czat | 47/47 (100%) | 47/47 (100%) | Poczekalnia, dobór drużyn, rankingi, czat, błędy połączeń i klasyczne usługi sieciowe. |
| Edycja map i sprzęt bitewny | 67/67 (100%) | 67/67 (100%) | Teren, drogi, poziomy osad, szyki, machiny i komunikaty edytora. |
| Wyniki bitew i statystyki | 53/53 (100%) | 53/53 (100%) | Stopnie zwycięstw i porażek, raporty oddziałów i flot, posiłki oraz porównanie wojsk. |
| Statusy postaci, frakcje i kampania | 72/72 (100%) | 72/72 (100%) | Stany postaci, role, kultury, nazwy frakcji oraz ruch SI. |
| Kalendarz, pory roku i waluta | 26/26 (100%) | 26/26 (100%) | Miesiące, dni tygodnia, pory roku, lata i denary. |
| Wspólne okna i komunikaty techniczne | 54/54 (100%) | 54/54 (100%) | Przyciski, sortowanie, zapisy zestawów, ustawienia obrazu i komunikaty uruchamiania. |
| Etykiety zachowane w oryginale | 19/19 (100%) | 19/19 (100%) | Oznaczenia klawiszy, skróty, nazwy własne i etykiety, które w języku polskim mają tę samą postać. |
| Warianty menu i wyników Remastered | 14/14 (100%) | 14/14 (100%) | 12 etykiet Windows i dwa wspólne klucze Remastered dotyczące wyników bitew. |
| Kamera, podstawy i szybki zapis | 6/6 (100%) | 6/6 (100%) | Kamera, kółko myszy, podstawy sterowania i szybki zapis. |
| Arkusz sterowania w kampanii | 12/12 (100%) | 12/12 (100%) | Listy armii, osad i agentów, budowa, ruch i zakończenie tury. |
| Arkusz sterowania w bitwie | 17/17 (100%) | 17/17 (100%) | Ruch, szyki, grupowanie, rozkazy, tryb obronny i tempo bitwy. |
| Pomoc ekranowa i warianty Windows | 10/10 (100%) | 10/10 (100%) | Pauza pod Esc, poziom porad, link do nowości, przyciski pomocy i sterowanie SI. |
| Pierwsze otwarcie podsumowania frakcji | 14/14 (100%) | 14/14 (100%) | Informacje o frakcji, finanse, listy i rankingi. |
| Pierwsze otwarcie ekranów Senatu | 12/12 (100%) | 12/12 (100%) | Polityka, pozycja w Rzymie, urzędy i misje Senatu. |
| Pierwsze porady o mapie, osadach i gospodarce | 28/28 (100%) | 28/28 (100%) | Ekrany mapy, rokowania, łączenie armii, oblężenia, wiadomości i porady gospodarcze. |
| Pierwsze porady o bitwie i posiłkach | 17/17 (100%) | 17/17 (100%) | Mapa taktyczna, informacje o oddziałach, wyniki bitew, uzupełnienia i posiłki. |
| Pierwsze tury trzech rodów rzymskich | 7/7 (100%) | 7/7 (100%) | Pierwsze porady dla Juliuszów, Brutusów i Scypionów. |
| Nazwa konsoli w poradzie | 1/1 (100%) | 1/1 (100%) | Nazwę RomeShell zatwierdzono w oryginale. |
| Ekrany wczytywania bitew | 18/18 (100%) | 18/18 (100%) | Szyki, morale, zasadzki, teren i sterowanie podczas bitwy. |
| Ekrany wczytywania kampanii — obsługa gry | 12/12 (100%) | 12/12 (100%) | Menu pauzy, wiki, kolejki budowy, świta, stolica i pozostałe wskazówki sterowania. |
| Ekrany wczytywania kampanii — rozgrywka | 27/27 (100%) | 27/27 (100%) | Gospodarka, dyplomacja, Senat, kupcy, nakładki mapy i zarządzanie kampanią. |
| Opcje launchera i informacje o wydawcy | 6/6 (100%) | 6/6 (100%) | Dźwięk, filmy, konflikty modów, uproszczony interfejs i informacje o wydawcy. |
| Parametry startowe i błędy uruchamiania | 13/13 (100%) | 13/13 (100%) | Rozdzielczość, konsola, grafika, edytor bitew oraz komunikaty o nieznanej wersji. |
| Opisy dodatków w wyborze gry | 2/2 (100%) | 2/2 (100%) | Krótki i pełny opis Aleksandra w tabeli wyboru gry. |
| Nazwy gier i dodatków zachowane w oryginale | 7/7 (100%) | 7/7 (100%) | Nazwy własne używane w wyborze gry i menedżerze modów. |
| Potwierdzenie wyjścia | 11 | 11 | Potwierdzenie zakończenia gry, przyciski i opcja ponownego otwarcia okna startowego, wraz z wariantami platformowymi. |

### Bitwy i kampania

| Obszar | Opracowane | Sprawdzone w grze | Zakres |
| --- | ---: | ---: | --- |
| Szybka bitwa | 74 | 74 | Etykiety menu, wybór frakcji, poprzednia szybka bitwa i podpowiedź rozpoczęcia bitwy. Pełny zakres w ustalaniu. |
| Bitwa niestandardowa | 456 | 456 | Konfiguracja warunków bitwy, drużyn i armii oraz zapis ustawień. Pełny zakres w ustalaniu. |
| Lokacje bitew niestandardowych | 51 | 51 | 38 nazw w menu i 13 tytułów lokacji w `en.strings`. Tytuły są także w źródłowym `battle_descriptions.txt`. |
| Bitwy historyczne | 38 | 34 | Menu wyboru bitwy i armii, podpowiedzi oraz zidentyfikowane opisy bitew podstawowego Rome. Pełny zakres w ustalaniu. |
| Tytuły i opisy bitew historycznych | 20/20 (100%) | 20/20 (100%) | Tytuł i opis każdego z 10 scenariuszy jednoosobowych podstawowego Rome z `battle_descriptions.txt` zapisano jako nadpisania w `en.strings`. |
| Karty jednostek w bitwach | 102 | 102 | Statystyki, podpowiedzi, cechy i zdolności jednostek. |
| Rodzaje jednostek | 14/14 (100%) | 14/14 (100%) | Polskie nadpisania `Rome.Override.BMT_UNIT_*` w `en.strings` dla kluczy z `battle.txt`. |
| Rozstawianie jednostek i wydawanie rozkazów | 171/171 (100%) | 171/171 (100%) | Rozstawianie, ruch, formacje, przypisywanie sprzętu oblężniczego i podstawowe tryby walki. Licznik obejmuje 78 wariantów platformowych. |
| Posiłki, odwrót i zakończenie bitwy | 91/91 (100%) | 91/91 (100%) | Posiłki gracza i SI, odwrót, licznik czasu, komunikaty końcowe, statystyki i powtórki. Obejmuje również warianty platformowe i komunikaty rozłączenia podczas bitwy. |
| Stan oddziałów, morale i zmęczenie | 93/93 (100%) | 93/93 (100%) | Poziomy morale i zmęczenia, bieżące działania oddziałów, czynniki wpływające na morale, wskaźniki stanu oraz porady dotyczące odpoczynku. |
| Zdolności specjalne jednostek | 133/133 (100%) | 133/133 (100%) | Etykiety aktywacji i wyłączenia zdolności oraz porady o szykach, płonących pociskach, podnoszeniu morale i innych zdolnościach. Licznik obejmuje 84 warianty platformowe. |
| Komunikaty oblężeń i etykiety obiektów | 161/161 (100%) | 161/161 (100%) | Komunikaty o zniszczeniach i ograniczeniach ataku, wyposażenie oblężnicze, nazwy budynków i obiektów. Cztery nazwy zatwierdzono w oryginale poza licznikiem tej partii. |
| Cele bitwy i rozkazy dla sojuszników | 41/41 (100%) | 41/41 (100%) | Warunki zwycięstwa, rozkazy i czat dla sojuszników oraz podpowiedzi minimapy. Obejmuje ostatnie 33 klucze z battle.txt. |
| Cele i daty bitew | 20 | 20 | Cele, wymagania liczebności i formaty lat w menu oraz na ekranie bitwy. |
| Kampania imperialna | 155 | 155 | Wybór frakcji, ustawienia kampanii, warunki zwycięstwa i opisy modyfikatorów, w tym 38 tytułów i opisów 19 frakcji. Pełny zakres w ustalaniu. |
| Zarządzanie osadami i rekrutacja | 187/187 (100%) | 187/187 (100%) | Panel osady, kolejki budowy, napraw i rekrutacji, uzupełnianie oddziałów, garnizon, podatki i automatyczne zarządzanie. Obejmuje także komunikaty i porady dotyczące obsługi paneli. |
| Porady doradcy o budowie i szkoleniu | 178/178 (100%) | 178/178 (100%) | 93 zalecenia dotyczące konkretnych budynków i 85 dotyczących szkolenia oddziałów i wyposażania okrętów. 177 porad ma odpowiednik w klasycznym export_advice.txt. |
| Finanse i handel — dotychczasowa partia | 124/124 (100%) | 124/124 (100%) | Skarbiec, dochody, wydatki, podatki, raporty i szlaki handlowe, zasoby oraz podpowiedzi gospodarcze. |
| Agenci i kupcy — dotychczasowa partia | 150/150 (100%) | 150/150 (100%) | Panel agentów, wysyłanie na misje, szpiegostwo, zamachy, sabotaż i handel kupców. Dwa wystąpienia etykiety Agent zachowano w oryginale poza licznikiem. |
| Armie i floty — dotychczasowa partia | 76/76 (100%) | 76/76 (100%) | Skład i ruch armii i flot, blokady, zaokrętowanie, zejście na ląd i przekazywanie oddziałów. |
| Mapa kampanii, nakładki i listy | 104/104 (100%) | 104/104 (100%) | Legenda, nakładki i filtry mapy, listy osad, agentów i wojsk oraz informacje o widoczności i bezpieczeństwie regionów. |
| Senat i misje | 121/121 (100%) | 121/121 (100%) | Urzędy, polityka Senatu, poparcie senatorów i ludu, misje, filtry wiadomości oraz pomoc w grze. |
| Raporty i alerty | 37/37 (100%) | 37/37 (100%) | Filtry raportów i wiadomości, przyciski Alertów, powiadomienia i raport o bezczynnych siłach. Etykietę „Agent” zachowano w oryginale poza licznikiem. |
| Rozstrzyganie starć na mapie kampanii | 28/28 (100%) | 28/28 (100%) | Przygotowanie do bitwy, automatyczne rozstrzygnięcie, odwrót, posiłki, oblężenia i pomoc kontekstowa. |
| Okna dyplomacji i traktaty | 36/36 (100%) | 36/36 (100%) | Negocjacje, oferty i kontroferty, nastawienie frakcji, embargo, protektorat i pomoc w oknie dyplomacji. |
| Ostrzeżenia i powiadomienia dyplomatyczne | 20/20 (100%) | 20/20 (100%) | Ostrzeżenia przed zerwaniem sojuszu, warunki utworzenia hordy oraz powiadomienia o traktatach, rozejmach i protektoratach. |
| Misje dyplomatyczne Senatu | 24/24 (100%) | 24/24 (100%) | Zawieranie i zrywanie sojuszy, odzyskanie orła legionowego, przekazanie osady oraz wyniki tych misji. |
| Podsumowanie frakcji i statystyki | 42/42 (100%) | 42/42 (100%) | Podsumowanie frakcji, listy i rankingi, panel świty, informacje o namiestnikach oraz pomoc dotycząca ustawień kampanii. Etykietę „Ranking:” zachowano w oryginale poza licznikiem. |
| Drzewo genealogiczne i sukcesja | 47/47 (100%) | 47/47 (100%) | Drzewo genealogiczne, następcy, adopcja, małżeństwo oraz powiadomienia o wydarzeniach rodzinnych. |
| Cele zwycięstwa i zakończenie kampanii | 16/16 (100%) | 16/16 (100%) | Warunki zwycięstwa, cele, wynik kampanii, możliwość kontynuacji oraz filtry powiadomień o pokonanej frakcji. |
| Nagłówki zwycięstw frakcji | 29/29 (100%) | 29/29 (100%) | Nagłówki zwycięstw frakcji podstawowego Rome i ich warianty stosowane przez grę. |
| Epilogi krótkich kampanii | 41/41 (100%) | 41/41 (100%) | Teksty wyświetlane po zwycięstwie w krótkiej kampanii podstawowego Rome. |
| Epilogi długich kampanii | 43/43 (100%) | 43/43 (100%) | Teksty wyświetlane po zwycięstwie w długiej kampanii podstawowego Rome. |
| Epilogi porażek w kampanii | 53/53 (100%) | 53/53 (100%) | Teksty porażek w zależności od zwycięskiej frakcji, w tym odrębne warianty klasyczne i Remastered. |
| Misje Senatu dotyczące osad i portów | 33/33 (100%) | 33/33 (100%) | Zajmowanie, odzyskiwanie i zwracanie osad, odzyskiwanie orłów legionowych, blokady portów i komunikaty o wyniku misji. |
| Misje Senatu dotyczące wojsk i posiłków | 27/27 (100%) | 27/27 (100%) | Wzmacnianie regionów, wysyłanie posiłków, opuszczanie cudzych ziem, ataki na frakcje wyjęte spod prawa i pomoc Senatu. |
| Misje Senatu dotyczące handlu, danin i protektoratów | 36/36 (100%) | 36/36 (100%) | Umowy handlowe, udostępnianie map, żądanie danin, pomoc finansowa i uzyskiwanie protektoratu. |
| Nagrody Senatu | 20/20 (100%) | 20/20 (100%) | Nagrody w oddziałach i denarach, igrzyska, wdzięczność Senatu i pierwszeństwo przy obsadzaniu urzędów. |
| Kary i dochodzenia Senatu | 19/19 (100%) | 19/19 (100%) | Grzywny, dochodzenia cenzora i kwestora, utrata dostępu do urzędów, ujawnienie sekretów i wyjęcie spod prawa. |
| Misje Senatu dotyczące wojny i pokoju | 29/29 (100%) | 29/29 (100%) | Wypowiadanie wojny, zaprzestanie walk, prowokowanie ataku, rokowania pokojowe i rozstrzygnięcia tych misji. |
| Działania tajne i niepokoje w osadach | 17/17 (100%) | 17/17 (100%) | Infiltracja, przekupstwo, wywiad, zamachy i zadania związane z wywołaniem buntu w osadzie. |
| Poselstwa i żądania Senatu | 17/17 (100%) | 17/17 (100%) | Nawiązywanie kontaktu z frakcjami, zabieganie o ich przychylność i żądania wobec przywódcy frakcji. |
| Misje Senatu dotyczące losu zdobytych osad | 12/12 (100%) | 12/12 (100%) | Misje dotyczące wzięcia mieszkańców osady w niewolę lub ich wymordowania oraz wyniki tych misji. |
| Powiadomienia i cele misji Senatu | 9/9 (100%) | 9/9 (100%) | Wskazywanie celu na mapie, zlecenie i niepowodzenie misji, przyznanie i utrata urzędu oraz wiadomość o triumfie. |
| Porządek publiczny, zamieszki i bunty | 54/54 (100%) | 54/54 (100%) | Podpowiedzi o porządku publicznym i podatkach, porady doradcy, raporty o zamieszkach oraz przejście postaci na inną stronę. |
| Zdrowie publiczne, ludność i zaraza | 34/34 (100%) | 34/34 (100%) | Wskaźniki wzrostu ludności i zdrowia, porady o warunkach sanitarnych i raporty o zarazie. |
| Zarządzanie osadami i pomoc ekranowa | 28/28 (100%) | 28/28 (100%) | Podsumowanie i szczegóły osady, poziomy rozwoju, automatyczne zarządzanie, rekrutacja, budowa i cuda świata. |
| Gospodarka osad, podatki i handel | 14/14 (100%) | 14/14 (100%) | Pomoc ekranowa o dochodach i wydatkach osady, stawkach podatkowych i handlu. |
| Powiadomienia o oblężeniu i zajęciu osad | 14/14 (100%) | 14/14 (100%) | Nagłówki i opisy oblężenia oraz zajęcia osady w sześciu wariantach kulturowych podstawowego Rome. |
| Trzęsienia ziemi i erupcje wulkanów | 28/28 (100%) | 28/28 (100%) | Filtry, raporty i opisy historycznych erupcji oraz trzęsień ziemi. Sześć kluczy o mylących nazwach zawiera wydarzenia religijne i trafi do następnej grupy. |
| Powodzie i sztormy | 17/17 (100%) | 17/17 (100%) | Filtry i warianty kulturowe raportów o powodziach i sztormach oraz komunikat o budowie na zalanym terenie. |
| Pożary i powiadomienia o klęskach | 23/23 (100%) | 23/23 (100%) | Raporty o pożarach, ofiarach klęsk i zamieszkach oraz porady po otrzymaniu wiadomości o klęsce. |
| Głód i niedobory żywności | 14/14 (100%) | 14/14 (100%) | Poziomy zagrożenia głodem, filtr powiadomień i kulturowe warianty raportów. |
| Niepokoje, bunty załóg, najazdy i rozbój | 40/40 (100%) | 40/40 (100%) | Powiadomienia i warianty kulturowe opisów niepokojów, buntów załóg, hord barbarzyńców, piratów i rozbójników. |
| Religia osad i nawracanie | 28/28 (100%) | 28/28 (100%) | Panel wyznania, nawracanie, źródła wpływu religijnego i wpływ wyznań na porządek publiczny. |
| Zmiany wyznania i niepokoje religijne | 8/8 (100%) | 8/8 (100%) | Religia oficjalna i dominująca, powiadomienia oraz porady o niepokojach religijnych. |
| Rozwój religii i pisma chrześcijańskie | 14/14 (100%) | 14/14 (100%) | Rozprzestrzenianie się religii, prymat papieża, kanon Nowego Testamentu, Wulgata i zaginięcie Pelagiusza. |
| Sobory i synody | 10/10 (100%) | 10/10 (100%) | Konstantynopol, Kartagina, Efez i Chalcedon, wraz z wariantem pierwszego soboru zapisanym pod kluczem zarazy. |
| Prześladowania i zakazy kultu | 20/20 (100%) | 20/20 (100%) | Męczeństwa, śmierć Hypatii, zakaz bachanaliów, zburzenie Serapeum i ostatnie igrzyska olimpijskie. |
| Prawo, ustawy i reformy kalendarza | 20/20 (100%) | 20/20 (100%) | Ustawy i kodyfikacja prawa oraz kalendarz juliański. Cztery łacińskie tytuły ustaw, występujące pod ośmioma kluczami, zachowano w oryginale poza licznikiem. |
| Reformy Mariusza i urzędy cesarstwa | 9/9 (100%) | 9/9 (100%) | Reforma armii Gajusza Mariusza, filtr powiadomień i wykaz urzędów Notitia Dignitatum. |
| Nauka, technika i Biblioteka Aleksandryjska | 22/22 (100%) | 22/22 (100%) | Wynalazki, odkrycia astronomiczne, dzieło Dioskurydesa oraz rozwój Biblioteki Aleksandryjskiej. |
| Filozofia, literatura i warianty wydarzeń religijnych | 36/36 (100%) | 36/36 (100%) | Stoicyzm, logika, Eneida i pisma Lukrecjusza oraz dodatkowe warianty wydarzeń religijnych rozpoznane po treści. |
| Wydarzenia regionalne i zarazy historyczne | 18/18 (100%) | 18/18 (100%) | Kartagina, Judea, pojawienie się Słowian oraz zarazy w Macedonii, Aleksandrii, Italii i Azji Mniejszej. |
| Życie rodzinne i śmierć postaci | 105/105 (100%) | 105/105 (100%) | Narodziny, pełnoletność, małżeństwo, adopcja, wieści rodzinne i zgony postaci w sześciu wariantach kulturowych. |
| Sukcesja, nominacje i awanse | 66/66 (100%) | 66/66 (100%) | Następcy i przywódcy frakcji, obwołanie imperatorem, nominacje, awanse i śmierć generałów. Tytuł „Imperator” zachowano w oryginale poza licznikiem. |
| Karty postaci, cechy i świta | 99/99 (100%) | 99/99 (100%) | Szczegóły postaci, wpływ cech i świty, menu przenoszenia członków świty oraz powiadomienia o zmianach. |
| Rekomendacje doradców dla dowódców | 62/62 (100%) | 62/62 (100%) | Porady dotyczące wyboru celu ataku, obrony, posiłków i terenu oraz pomoc o ruchu, dowodzeniu i łączeniu wojsk. |
| Szpiegostwo i infiltracja | 41/41 (100%) | 41/41 (100%) | Pomoc dotycząca szpiegów, infiltracji i zwiadu oraz kulturowe warianty wyników misji. |
| Zamachy i sabotaż | 56/56 (100%) | 56/56 (100%) | Pomoc dotycząca zamachów i sabotażu, wyniki misji i raporty o uszkodzonych budynkach. |
| Wykrywanie agentów, przekupstwo i zdrada | 68/68 (100%) | 68/68 (100%) | Wykrywanie i los wrogich agentów, zdrada sojusznika oraz przekupstwo postaci, osad, armii i garnizonów. |
| Kapitulacje, przejęcia i zniszczenie osad | 74/74 (100%) | 74/74 (100%) | Wybory po zdobyciu osady, kapitulacje własnych i wrogich osad, wzięcie ludności w niewolę, splądrowanie i zniszczenie. |
| Bunty, niepokoje i igrzyska | 39/39 (100%) | 39/39 (100%) | Niepokoje i bunty ludności lub wojsk, przyłączenie osady, stłumienie buntu oraz raporty o igrzyskach i wyścigach. Dziesięć wpisów technicznych o igrzyskach i wyścigach oznaczono w źródle jako niewyświetlane. |
| Rozbudowa osad i naprawa budynków | 72/72 (100%) | 72/72 (100%) | Raporty o budowie, naprawie i przejęciu budynków przez sojuszników oraz o rozbudowie na pięciu poziomach osady, z wariantami kulturowymi. |
| Rekrutacja, posiłki i rozproszenie wojsk | 60/60 (100%) | 60/60 (100%) | Zakończenie rekrutacji oddziałów i agentów, uzupełnianie oddziałów, przybycie posiłków oraz zniszczenie i rozproszenie wojsk. |
| Blokady portów, cuda świata i zdobywanie budynków | 40/40 (100%) | 40/40 (100%) | Blokada portu, zdobycie lub utrata cudu świata oraz przejmowanie budynków podczas bitwy. |
| Potęga frakcji, straty i raporty zbiorcze | 159/159 (100%) | 159/159 (100%) | Rankingi bogactwa, rozwoju, obszaru i potęgi, raporty z tur, straty, posiłki i komunikaty o ruchu. Pięć nazw łacińskich zachowano w oryginale. |
| Wojny, sojusze i traktaty | 77/77 (100%) | 77/77 (100%) | Wypowiedzenie wojny, zawieszenie broni, traktaty, sojusze, protektoraty i raporty o działaniach innych frakcji. |
| Senat, wojna domowa i orły legionowe | 54/54 (100%) | 54/54 (100%) | Komunikaty Senatu, urzędy, popularność, wojna domowa, wyjęcie rodów spod prawa oraz utrata, zdobycie i położenie orłów legionowych. |
| Kryzys walutowy w kampanii podstawowej | 4/4 (100%) | 4/4 (100%) | Ogłoszenie kryzysu, jego koniec i powiązane komunikaty o rekrutacji kupców. |
| Dowodzenie, natarcie i obrona | 92/92 (100%) | 92/92 (100%) | Poziomy dowodzenia, zdolność do prowadzenia natarcia i obrony, ich efekty, przydomki oraz komunikaty o zmianach. |
| Zasadzki i oblężenia | 66/66 (100%) | 66/66 (100%) | Przygotowanie zasadzek, szturmowanie i obrona murów oraz komunikaty o zdobyciu najwyższych poziomów. |
| Dyscyplina, odwaga i temperament dowódców | 106/106 (100%) | 106/106 (100%) | Dyscyplina, morale, odwaga, strach, pracowitość, szał bojowy i charyzma wodzów. |
| Zarządzanie osadami, budowa i inżynieria | 57/57 (100%) | 57/57 (100%) | Administracja osad, koszty budowy, stan sanitarny i inżynieria oblężnicza. |
| Podatki, rolnictwo, górnictwo i handel | 72/72 (100%) | 72/72 (100%) | Wpływ zarządców na pobór podatków, plony oraz dochody z kopalń i handlu. |
| Sprawiedliwość i styl rządzenia | 57/57 (100%) | 57/57 (100%) | Wyroki, porządek publiczny, bezpieczeństwo oraz surowość i dobroć władców. |
| Wykształcenie i umiejętności techniczne | 59/59 (100%) | 59/59 (100%) | Strategia, taktyka, matematyka, filozofia przyrody, logistyka i architektura. |
| Oratorstwo, polityka i agitacja | 52/52 (100%) | 52/52 (100%) | Przemowy, retoryka, popularność wśród ludu i w Senacie oraz szanse na urzędy senatorskie. |
| Dyplomacja i talent negocjacyjny | 34/34 (100%) | 34/34 (100%) | Zdolności negocjacyjne, takt, wrodzony talent i komunikaty o awansie dyplomatów. |
| Szpiegostwo i siatki szpiegowskie | 48/48 (100%) | 48/48 (100%) | Umiejętności szpiegów, zasięg widzenia, wrodzony talent i koszty szkolenia agentów. |
| Zabójcy i zlecanie zamachów | 52/52 (100%) | 52/52 (100%) | Poziomy i talent zabójców, komunikaty o postępie, szkolenie agentów i zlecanie zamachów. |
| Kontrwywiad, ochrona osobista i lojalność | 70/70 (100%) | 70/70 (100%) | Wykrywanie agentów, udaremnianie zamachów, podejrzliwość i koszt przekupienia postaci. |
| Używki, hazard i obyczaje | 114/114 (100%) | 114/114 (100%) | Picie i abstynencja, hazard, język, żarty, zdrady, rozgłos i obyczajność. |
| Gust, wydatki i rzymskie cnoty | 93/93 (100%) | 93/93 (100%) | Zamiłowanie do zbytku, stoicyzm, asceza, hojność, skąpstwo i obyczaje cenione w Rzymie. |
| Religijność i przesądy | 82/82 (100%) | 82/82 (100%) | Stosunek do bogów i kapłanów, przesądy, pragmatyzm i przekonanie o boskiej opiece. |
| Małżeństwo, potomstwo i wygląd | 94/94 (100%) | 94/94 (100%) | Małżeństwo, wpływy rodziny, płodność, pochodzenie i wygląd. |
| Stosunek do innych ludów i buntowników | 151/151 (100%) | 151/151 (100%) | Gościnność i nieufność wobec obcych oraz cechy wpływające na walkę z poszczególnymi ludami i buntownikami. |
| Specjalizacje dowódców, natarcie i obrona | 99/99 (100%) | 99/99 (100%) | Dowodzenie piechotą i kawalerią, talent wojskowy, ocena ryzyka i walka mimo przewagi wroga. |
| Zwiad, żegluga i walka nocą | 57/57 (100%) | 57/57 (100%) | Rozpoznanie terenu, dowodzenie flotą, choroba morska i walka nocą. |
| Sława wojenna, orły legionowe i grabieże | 74/74 (100%) | 74/74 (100%) | Blizny, bohaterstwo, utrata i zdobywanie orłów legionowych oraz grabieże i okrucieństwo wojenne. |
| Władza, urzędy rzymskie i sukcesja | 95/95 (100%) | 95/95 (100%) | Urzędy senatorskie, następstwo władzy, styl rządzenia i wpływ zwycięstw na popularność. |
| Intrygi, uczciwość i dyskrecja | 106/106 (100%) | 106/106 (100%) | Oszustwa, korupcja, podatność na przekupstwo, perswazja, spiski i dochowywanie tajemnic. |
| Zdrowie, temperament i zachowanie w walce | 119/119 (100%) | 119/119 (100%) | Kondycja, cztery temperamenty, obłęd, gniew, reakcje na krew i pogoń za chwałą. |
| Wykształcenie, igrzyska i obyczaje | 97/97 (100%) | 97/97 (100%) | Poezja, filozofia, inteligencja, igrzyska gladiatorów, wyścigi rydwanów i rozpusta. |
| Talent handlowy, bezpieczeństwo, rywalizacja i gildie | 86/86 (100%) | 86/86 (100%) | Umiejętności finansowe kupców, wykup interesów, ochrona i rywalizacja, podróże oraz wpływ gildii. |
| Monopole, prawo i upodobania kupców | 30/30 (100%) | 30/30 (100%) | Monopol, znajomość prawa handlowego, zbytek oraz kolekcjonowanie szkła i ceramiki. |
| Sieci handlowe kupców | 27/27 (100%) | 27/27 (100%) | Wiedza kupców o dziewięciu grupach towarów i związane z nią premie finansowe. |
| Wpływ kultów na handel kupców | 60/60 (100%) | 60/60 (100%) | Premie i kary do finansów kupców przy handlu poszczególnymi towarami. |
| Świta zarządców, poborców i budowniczych | 45/45 (100%) | 45/45 (100%) | Urzędnicy, mierniczy, inżynierowie, skarbnicy i pomocnicy odpowiedzialni za podatki, uprawy i budowę. |
| Świta wojskowa i służby obozowe | 48/48 (100%) | 48/48 (100%) | Dowódcy, instruktorzy, kwatermistrz, rzemieślnicy wojskowi i pomocnicy generałów. |
| Ochrona osobista, wywiad i dyplomacja | 48/48 (100%) | 48/48 (100%) | Strażnicy, specjaliści od wywiadu, dostojnicy, zakładnicy i odstępcy z innych ludów. |
| Kupcy, rzemieślnicy, żeglarze i zwiadowcy | 45/45 (100%) | 45/45 (100%) | Kupcy wyspecjalizowani w różnych towarach, mistrzowie rzemiosła, żeglarze, geografowie i zwiadowcy. |
| Uczeni, artyści i doradcy | 57/57 (100%) | 57/57 (100%) | Pisarze, poeci, aktorzy, uczeni, tłumacze, mówcy i nauczyciele. |
| Kapłani kultów spoza Grecji i Rzymu | 84/84 (100%) | 84/84 (100%) | Kapłani i kapłanki kultów m.in. Armenii, Kartaginy, Egiptu, Tracji, Scytii oraz ludów celtyckich i germańskich. |
| Kapłani kultów greckich i rzymskich | 75/75 (100%) | 75/75 (100%) | Kapłani i kapłanki kultów greckich i rzymskich, w tym odrębne warianty efektów tych samych bóstw. |
| Uzdrowiciele, wróżbici i mistycy | 54/54 (100%) | 54/54 (100%) | Lekarze, zielarze, druidzi, wyrocznie i wróżbici oraz ich wpływ na zdrowie, dowodzenie i osady. |
| Świta domowa i życie towarzyskie | 51/51 (100%) | 51/51 (100%) | Służba, krewni, kucharze, kurtyzany i towarzysze biesiad. |
| Pozostali członkowie klasycznej świty i przedmioty | 119/119 (100%) | 119/119 (100%) | Pozostali dworzanie, urzędnicy, żołnierze, artyści, zwierzęta i ich efekty. |
| Postacie historyczne w świcie | 126/126 (100%) | 126/126 (100%) | Nazwy, opisy i efekty 42 historycznych uczonych, pisarzy, wodzów i polityków. |
| Świta handlowa i warianty Remastered | 23/23 (100%) | 23/23 (100%) | Pisarz kupiecki, liczydło, przewodnik karawany, rzymski krawiec, handlarz morelami oraz wariant poety dla Windows. |
| Nagrody i przedmioty Remastered | 52/52 (100%) | 52/52 (100%) | Świta i nagrody regionalne oraz ich efekty dla handlu, osad i wojska. |
| Szkutnik i inżynier oblężniczy | 4/4 (100%) | 4/4 (100%) | Nazwy i opisy świty rozdzielone od tych samych kluczy w tabeli budynków. |
| Rzymskie imiona męskie | 42/42 (100%) | 42/42 (100%) | Lista roman_men i wariant Feral imienia Gnejusz. Spolszczono 29 wpisów, 13 zachowano w oryginale. |
| Rzymskie nazwy rodowe i przydomki | 404/404 (100%) | 404/404 (100%) | Lista roman_surnames po odjęciu kluczy ujętych przy imionach męskich. Spolszczono 118 wpisów, 286 zachowano w oryginale. |
| Rzymskie imiona żeńskie | 88/88 (100%) | 88/88 (100%) | Lista roman_women po odjęciu powtórzeń. Spolszczono 29 wpisów, 59 zachowano w oryginale. |
| Greckie i hellenistyczne imiona męskie | 911/911 (100%) | 637/911 (69,9%) | Imiona z list greckiej, macedońskiej i seleukidzkiej. Spolszczono 274 wpisy, 637 zachowano w oryginale. |
| Greckie i hellenistyczne imiona żeńskie | 381/381 (100%) | 260/381 (68,2%) | Wspólna lista grecka oraz uzupełnienia frakcji. Spolszczono 121 wpisów, 260 zachowano w oryginale. |
| Greckie przydomki od miejsc | 127/127 (100%) | 0/127 (0%) | Przydomki od miast, wysp i krain. Spolszczono wszystkie 127 wpisów. |
| Seleukidzkie przydomki rodowe i geograficzne | 101/101 (100%) | 8/101 (7,9%) | Przydomki dworskie i określenia pochodzenia. Spolszczono 93 wpisy, 8 zachowano w oryginale. |
| Imiona i przydomki Egiptu, Kartaginy i Numidii | 261/261 (100%) | 261/261 (100%) | Imiona egipskie, punickie i numidyjskie oraz kartagińskie nazwy pochodzenia. Spolszczono 80 wpisów, 181 zachowano w oryginale. Klucze Cirta i Thapsus zachowują formy z mapy kampanii. |
| Imiona i przydomki Partii, Pontu i Armenii | 299/299 (100%) | 299/299 (100%) | Imiona irańskie, pontyjskie i armeńskie oraz określenia pochodzenia. Spolszczono 174 wpisów, 125 zachowano w oryginale. Klucz Xanthos zachowuje formę z mapy Scypiona. |
| Imiona Tracji, Dacji i Scytii | 98/98 (100%) | 98/98 (100%) | Imiona z list trackich, dackich i scytyjskich. Spolszczono 14 wpisów, 84 zachowano w oryginale. |
| Imiona i przydomki Galii, Brytanii i Germanii | 365/365 (100%) | 365/365 (100%) | Imiona, nazwy plemienne i przydomki od miejsc w Galii, Brytanii i Germanii. Spolszczono 196 wpisów, 169 zachowano w oryginale. |
| Imiona i przydomki Iberii | 120/120 (100%) | 120/120 (100%) | Imiona iberyjskie oraz przydomki plemienne i geograficzne. Spolszczono 56 wpisów, 64 zachowano w oryginale. |
| Uzupełnienia rzymskie i imiona niewolników | 23/23 (100%) | 23/23 (100%) | Klucze z list poszczególnych frakcji rzymskich i list imion niewolników. Spolszczono 14 wpisów, 9 zachowano w oryginale. |
| Wpis techniczny i wcześniejsze nadpisania | 3/3 (100%) | 3/3 (100%) | Zachowano techniczny klucz women i ujęto w przeglądzie dwa wcześniejsze nadpisania, Cyrena i Korduba. Cyrenę i Kordubę sprawdzono w grze. Techniczny klucz women zaliczono jako sprawdzony po zachowaniu oryginału. |
| Buntownicy z definicji gry | 92/92 (100%) | 92/92 (100%) | Nazwy ludów i frakcji używane przez definicje w descr_rebel_factions.txt. |
| Pozostałe nazwy buntowników | 50/50 (100%) | 50/50 (100%) | Klucze z rebel_faction_descr.txt, których nie wskazuje opis frakcji w descr_rebel_factions.txt. |
| Powstania, bandyci i piraci | 4/4 (100%) | 4/4 (100%) | Powstanie niewolników, powstanie gladiatorów oraz nazwy bandytów i piratów. |
| Cytaty klasyczne o wojnie i dowodzeniu | 76/76 (100%) | 76/76 (100%) | Pierwsza seria cytatów klasycznych, klucze Quote_1–Quote_77 występujące w tabeli. |
| Podpisy autorów cytatów klasycznych | 76/76 (100%) | 76/76 (100%) | Podpisy do pierwszej serii. Spolszczono 68 wpisów, 8 zachowano w oryginale. |
| Pozostałe cytaty o wojnie i dowodzeniu | 52/52 (100%) | 52/52 (100%) | Sentencje drugiej serii w tym warianty Remastered, np. cytaty o karności i organizacji armii. |
| Sentencje łacińskie i ich przekłady | 32/32 (100%) | 32/32 (100%) | Szesnaście par kluczy. Łacinę i polski przekład połączono w polach quote. Osobne pola trans pozostawiono puste. Potwierdzono poprawne wyświetlanie na ekranie ładowania. |
| Podpisy autorów i źródła sentencji | 68/68 (100%) | 68/68 (100%) | Podpisy drugiej serii, w tym odwołania do Pisma Świętego i Szekspira. Spolszczono 59 podpisów, 9 zachowano w oryginale. |
| Rozpoznanie i plany na początku bitwy | 99/99 (100%) | 99/99 (100%) | Sytuacja na początku starcia, rozpoznanie sił wroga, rozstawienie wojsk i cele bitwy. |
| Porady o starciach oddziałów | 56/56 (100%) | 56/56 (100%) | Porady o użyciu piechoty, jazdy, strzelców i jednostek specjalnych przeciwko poszczególnym rodzajom wojsk. |
| Porady o szturmie i obronie osad | 58/58 (100%) | 58/58 (100%) | Przygotowanie oblężenia, sprzęt, ataki na mury i bramy, obrona wyłomów oraz zdobywanie placu. |
| Przeprawy i wykorzystanie terenu | 38/38 (100%) | 38/38 (100%) | Walka o mosty i brody, atak i obrona na wzgórzach, wykorzystanie lasów. |
| Szyki, tryby walki i dowodzenie | 73/73 (100%) | 73/73 (100%) | Szyki grupowe, zdolności specjalne, tryby potyczki i obrony, rozkazy i tempo ruchu. Licznik obejmuje cztery dodatkowe warianty Windows. |
| Oskrzydlanie, morale i odwrót | 42/42 (100%) | 42/42 (100%) | Manewry oskrzydlające, przewaga liczebna, reakcje na zastraszanie i odwrót po przegranej bitwie. |
| Ostrzał, łuki i oszczepy | 18/18 (100%) | 18/18 (100%) | Wybór celów ostrzału, wykorzystanie oszczepów i pilów oraz ustawianie procarzy. |
| Panele kampanii i wskazówki kontekstowe | 57/57 (100%) | 57/57 (100%) | Porady o panelach finansów, dyplomacji, rodziny, handlu, budowy i rekrutacji. W tym jeden dodatkowy wariant Windows. |
| Obsługa pomocy i komunikaty doradcy | 44/44 (100%) | 44/44 (100%) | Powiadomienia i dymki pomocy, otwieranie porad, pokazy działań oraz wskazywanie miejsca zdarzeń. |
| Dyplomaci, armie i floty | 40/40 (100%) | 40/40 (100%) | Wskazówki dotyczące ruchu, najemników, zasadzek, fortów, wież strażniczych i blokad portów. W tym dwa dodatkowe warianty Remastered. |
| Obsługa i zarządzanie osadami | 33/33 (100%) | 33/33 (100%) | Zarządcy, podatki, igrzyska, kolejki budowy, punkty zbiórki i automatyczne zarządzanie. |
| Lojalność miast, Senat i skarbiec | 22/22 (100%) | 22/22 (100%) | Ostrzeżenia o budżecie, misjach Senatu, buntach, podatkach i brakach w garnizonach. |
| Budowa umocnień i zaplecza wojskowego | 55/55 (100%) | 55/55 (100%) | Mury, koszary, stajnie, poligony i kuźnie. |
| Rozbudowa osad i gospodarka | 99/99 (100%) | 99/99 (100%) | Zarząd, handel, rolnictwo, drogi, porty, urządzenia sanitarne i igrzyska. |
| Świątynie zdrowia, rolnictwa i płodności | 91/91 (100%) | 91/91 (100%) | Zalecenia budowy przybytków poprawiających zdrowie, plony lub wzrost liczby ludności. |
| Świątynie ładu, handlu i lojalności | 169/169 (100%) | 169/169 (100%) | Zalecenia budowy przybytków poprawiających porządek publiczny, handel i lojalność mieszkańców. |
| Świątynie wojny, jazdy i rzemiosła | 117/117 (100%) | 117/117 (100%) | Zalecenia budowy przybytków wspierających wojsko, uzbrojenie i szkolenie oddziałów. |
| Zalecenia rekrutacji wojsk rzymskich | 56/56 (100%) | 56/56 (100%) | Nagłówki i uzasadnienia zaleceń rekrutacyjnych dla wojsk rzymskich. |
| Zalecenia rekrutacji wojsk greckich | 45/45 (100%) | 45/45 (100%) | Nagłówki i uzasadnienia zaleceń rekrutacyjnych dla jednostek z greckiej puli wojsk. |
| Zalecenia rekrutacji wojsk egipskich | 25/25 (100%) | 25/25 (100%) | Nagłówki i uzasadnienia zaleceń rekrutacyjnych dla wojsk egipskich. |
| Szyki, rozkazy i ekrany bitwy | 55/55 (100%) | 55/55 (100%) | Szyki grupowe, rozkazy, sterowanie SI, statystyki, zakończenie bitwy i minimapa. |
| Manewry, teren i działania oddziałów | 174/174 (100%) | 174/174 (100%) | Atak, obrona, zasadzki, oskrzydlanie, zmęczenie i dobór pozycji. |
| Ostrzał, oblężenia i jednostki specjalne | 127/127 (100%) | 127/127 (100%) | Ostrzał, machiny, słonie, psy bojowe, druidzi, morale i zdolności w walce. |
| Ekrany kampanii i informacje o jednostkach | 84/84 (100%) | 84/84 (100%) | Panele osad, armii, postaci, budynków, Senatu i zapisywania gry. |
| Strategia kampanii, Senat i powiadomienia | 61/61 (100%) | 61/61 (100%) | Początki kampanii, prowadzenie wojny, dyplomacja, wiadomości i wydarzenia rzymskie. |
| Ruch armii, skarbiec i stan osad | 29/29 (100%) | 29/29 (100%) | Zasięg ruchu, zniszczenia, zaopatrzenie, podatki i stan garnizonów. |
| Zalecenia rekrutacji wojsk barbarzyńskich | 54/54 (100%) | 54/54 (100%) | Nagłówki i zalecenia dla wojsk barbarzyńskich, trackich i hiszpańskich. |
| Zalecenia rekrutacji wojsk kartagińskich, numidyjskich i wschodnich | 74/74 (100%) | 74/74 (100%) | Nagłówki i zalecenia dla pozostałych wojsk oraz ogólne wskazówki o dostępności rekrutacji. |
| Kursor i akcje na mapie kampanii | 18/18 (100%) | 18/18 (100%) | Ruch, punkty zbiórki, blokady, działania agentów i ograniczenia oblężeń. |
| Podpowiedzi osad, armii i mapy | 88/88 (100%) | 88/88 (100%) | Kolejki, zasoby, wybieranie obiektów, forty i zarządzanie osadami. |
| Podpowiedzi parametrów postaci | 61/61 (100%) | 61/61 (100%) | Poziomy dowodzenia, wpływów, zarządzania, podstępu i lojalności. |
| Ograniczenia walki i odwrotu | 17/17 (100%) | 17/17 (100%) | Oblężenia, blokady oraz sytuacje bez możliwości odwrotu. Ujęto dodatkowy wariant Windows. |
| Osady, mapy i zarządzanie | 23/23 (100%) | 23/23 (100%) | Listy osad, agentów i wojsk, budowa, rekrutacja, dochody, stolica i zarządzanie SI. |
| Armie, floty i przekazywanie oddziałów | 14/14 (100%) | 14/14 (100%) | Wymiana oddziałów i pasażerów, świta generała, dowodzenie flotą oraz budowa w terenie. |
| Oblężenia, bitwy nocne i ostrzeżenia | 18/18 (100%) | 18/18 (100%) | Atak nocny, odstąpienie od oblężenia, zasadzki, szturm, posiłki i komunikaty kampanii. |
| Podpowiedzi ekranów kampanii Remastered | 16/16 (100%) | 16/16 (100%) | Nakładka mapy, listy podręczne, panele agentów i wiadomości, alerty końca tury i wybór bitwy nocnej. |
| Stany osad i składniki ich bilansu | 49/49 (100%) | 49/49 (100%) | Oblężenia, bunty, podatki, porządek publiczny i pozycje bilansu osady. |
| Efekty budynków i warunki rozbudowy | 42/42 (100%) | 42/42 (100%) | Premie, ulepszenia uzbrojenia, czasy budowy, szkolenie i wymagania. |
| Nazwy zasobów kampanii | 26/26 (100%) | 26/26 (100%) | Nazwy 26 surowców i towarów współdzielone przez strat.txt i resources.txt. |
| Wyświetlanie danych i poziomy umocnień | 27/27 (100%) | 27/27 (100%) | Szczegóły armii, flot i osad, agentów, dziennik wydarzeń i nazwy umocnień. |
| Etykiety kampanii z odpowiednikami Remastered | 17/17 (100%) | 17/17 (100%) | 11 kluczy podstawowych i sześć wariantów Windows. Wspólne etykiety, finanse, świta i zajęcie osady. |
| Ograniczenia akcji i brak dostępnych opcji | 29/29 (100%) | 29/29 (100%) | Komunikaty o blokadach ruchu, najemnikach, brakujących oddziałach, akcjach agentów i rekrutacji. |
| Oblężenia i ostrzeżenia przed wypowiedzeniem wojny | 20/20 (100%) | 20/20 (100%) | Zapasy i wytrzymałość osad oraz fortów, sprzęt i potwierdzenia ataku na neutralny cel. |
| Szczegóły obcych wojsk, osad i postaci | 18/18 (100%) | 18/18 (100%) | Nagłówki ekranów wrogich, sojuszniczych i neutralnych frakcji oraz krótkie raporty o zasadzkach i wypadach. |
| Panele dowodzenia, wymiana i rokowania | 13/13 (100%) | 13/13 (100%) | Wymiana oddziałów, przyciski rekrutacji i ustawień, komunikaty ofert i żądań. |
| Nakładki mapy i oblężenia | 7/7 (100%) | 7/7 (100%) | Mapa kampanii, panel oblężenia i podsumowanie postaci. |
| Nakładki rokowań dyplomatycznych | 13/13 (100%) | 13/13 (100%) | Oferty, żądania, dary, traktaty i odpowiedzi na propozycje. |
| Nakładki frakcji, Senatu i rodziny | 27/27 (100%) | 27/27 (100%) | Podsumowanie frakcji, Senat, listy, ranking i drzewo genealogiczne. |
| Nakładki zarządzania osadą | 21/21 (100%) | 21/21 (100%) | Podatki, handel, naprawy, budowa, rekrutacja i automatyczne zarządzanie. W tym osobny wariant podatków dla Windows. |
| Przygotowanie do bitwy | 5/5 (100%) | 5/5 (100%) | Rozstrzygnięcie starcia, odwrót, lokalizacja i stosunek sił. |
| Wiadomości i mapa bitwy | 5/5 (100%) | 5/5 (100%) | Mapa, położenie zdarzeń i informacje o wybranym oddziale. |
| Rozkazy i sterowanie oddziałami | 10/10 (100%) | 10/10 (100%) | Szyki, tempo ruchu, ostrzał, tryby walki oraz sterowanie SI. |
| Ekrany obcych wojsk, przekazywania oddziałów i misji | 12/12 (100%) | 12/12 (100%) | Szczegóły obcych frakcji, przekazywanie oddziałów oraz wybór celów misji. |
| Obsługa wiadomości kampanii | 6/6 (100%) | 6/6 (100%) | Zachowywanie, usuwanie i lokalizowanie wiadomości. |
| Dowódcy, świta i najemnicy | 13/13 (100%) | 13/13 (100%) | Ekrany własnych dowódców, wynajmowanie najemników, budowa i wymiana świty. |
| Napisy zdarzeń bitewnych — dowódcy i stan armii | 204/204 (100%) | 204/204 (100%) | Śmierć dowódców, ucieczka wojsk i przybycie posiłków. |
| Napisy zdarzeń bitewnych — mury i sprzęt | 236/236 (100%) | 236/236 (100%) | Drabiny, wieże, bramy, podkopy i wyłomy. |
| Napisy zdarzeń bitewnych — wynik i limit czasu | 216/216 (100%) | 216/216 (100%) | Zwycięstwa, porażki, remisy i komunikaty po upływie czasu. |
| Wprowadzenia filmowe — Synowie Marsa | 28/28 (100%) | 28/28 (100%) | Wprowadzenie do prologu oraz obrady Senatu. |
| Wprowadzenia filmowe — rody rzymskie | 39/39 (100%) | 39/39 (100%) | Wprowadzenia Juliuszów, Brutusów i Scypionów. |
| Wprowadzenia filmowe — ludy barbarzyńskie i Grecy | 29/29 (100%) | 29/29 (100%) | Wprowadzenie barbarzyńskie oraz greckie. |
| Wprowadzenia filmowe — Egipt, Kartagina i Iberia | 50/50 (100%) | 50/50 (100%) | Wprowadzenia egipskie, kartagińskie, pustynne i iberyjskie. |
| Wprowadzenia filmowe — Tracja, Numidia, Scytia i Armenia | 34/34 (100%) | 34/34 (100%) | Wprowadzenia czterech frakcji. |
| Bitwy historyczne — Las Teutoburski i Trebia | 25/25 (100%) | 25/25 (100%) | Wprowadzenia do zasadzki w Lesie Teutoburskim i bitwy nad Trebią. |
| Bitwy historyczne — Farsalos, Spartakus i Carrhae | 32/32 (100%) | 32/32 (100%) | Wojna domowa, bunt Spartakusa i wyprawa Krassusa. |
| Bitwy historyczne — Kynoskefalaj, Mancetter i Telamon | 42/42 (100%) | 42/42 (100%) | Starcia z Macedonią, Brytami i Galami. |
| Bitwy historyczne — Rafia, Jezioro Trazymeńskie, Syrakuzy i Zama | 60/60 (100%) | 60/60 (100%) | Wojna Seleucydów z Egiptem i bitwy drugiej wojny punickiej. |
| Bitwy historyczne — Magnezja, Arausio, Jugurta i Cheronea | 59/59 (100%) | 59/59 (100%) | Wyprawy Rzymu przeciw Seleucydom, Cymbrom, Numidii i Pontowi. |
| Bitwy historyczne — Gergowia, Aleksandria, Bibracte, Mons Graupius, Tigranocerta, Sparta i Askulum | 88/88 (100%) | 88/88 (100%) | Wyprawy Cezara i Agrykoli, starcie z Armenią i kampanie Pyrrusa. |
| Klasyczna kampania — etykiety, teren i plony | 56/56 (100%) | 56/56 (100%) | Kultury, statusy, teren, plony oraz nawigacja między osadami i oddziałami. |
| Klasyczna kampania — osady, dochody i zdolności | 66/66 (100%) | 66/66 (100%) | Kolejki, finanse, handel, cele i zdolności jednostek. |
| Klasyczna kampania — administracja i rozkazy | 54/54 (100%) | 54/54 (100%) | Zarządcy, rekrutacja, pomoc sojusznicza i ustawienia igrzysk. |
| Klasyczna kampania — rankingi, osady i raporty | 33/33 (100%) | 33/33 (100%) | Rankingi, zdobywanie osad, budynki, raporty i zasadzki. |
| Klasyczna kampania — pozostałe komunikaty | 49/49 (100%) | 49/49 (100%) | Przyciski, parametry, stan postaci i komunikaty o dalszym przebiegu kampanii. |
| Klasyczna kampania — wpisy zachowane w oryginale | 13/13 (100%) | 13/13 (100%) | Nazwy ustaw, etykiety identyczne po polsku i wpisy techniczne. |
| Samouczek Remastered — Rzym i pierwsza misja | 19/19 (100%) | 19/19 (100%) | Wprowadzenie, mapa kampanii i przygotowanie do zdobycia Segesty. |
| Samouczek Remastered — pierwsza bitwa | 59/59 (100%) | 59/59 (100%) | Kamera, szyki, rozkazy, zwycięstwo i los zdobytej osady. |
| Samouczek Remastered — rozwój osad i świta | 76/76 (100%) | 76/76 (100%) | Budowa, rekrutacja, agenci, powiadomienia i przenoszenie świty. |
| Samouczek Remastered — podatki, dyplomacja i przygotowania | 56/56 (100%) | 56/56 (100%) | Podatki, flota, najemnicy, forty i przygotowanie oblężenia. |
| Samouczek Remastered — Mediolanum i Patavium | 61/61 (100%) | 61/61 (100%) | Oblężenia, dalsza rozbudowa i zakończenie kampanii szkoleniowej. |
| Samouczek Remastered — polecenia ćwiczeń | 153/153 (100%) | 153/153 (100%) | Instrukcje sterowania, kliknięć i zadań na kolejnych ekranach. |
| Samouczek Remastered — działania końcowe | 56/56 (100%) | 56/56 (100%) | Flota, oblężenia, końcowe tury i dodatkowe wskazówki. |
| Krótkie opisy frakcji i ich armii | 42 | 42 | Wpisy w `en.strings`. Pięć kluczy współdzielonych przez `expanded.txt` i `expanded_bi.txt` ma jedno nadpisanie. |
| Nazwy frakcji | 21 | 21 | Nadpisania w `en.strings` dla nazw z `expanded_bi.txt`, używanych m.in. nad komunikatem blokady. |
| Nazwy akcji i kategorii skrótów | 190/190 (100%) | 190/190 (100%) | `shortcut.txt`, 203 wpisy z uwzględnieniem powtórzonych kluczy. |
| Nazwy jednostek | 265/265 (100%) | 265/265 (100%) | Wszystkie klucze nazw jednostek i okrętów z `export_units.txt` |
| Opisy jednostek | 530/530 (100%) | 530/530 (100%) | Wszystkie klucze krótkich i pełnych opisów jednostek oraz okrętów z `export_units.txt`, w tym dwanaście znaczników braku pełnego opisu. Dla 72 kluczy dodano polskie nadpisania Feral w `en.strings`. |
| Budynki i ulepszenia | 1624/1624 (100%) | 1624/1624 (100%) | Naprawa, rozbiórka, awans osady, siedziby zarządców, budynki porządkowe, mury, koszary, budynki kawalerii, strzeleckie i oblężnicze, kuźnie, targi, fora, szlaki karawanowe, porty, gospodarstwa, kopalnie, drogi, kanalizacja, łaźnie, wodociągi, budynki edukacyjne, amfiteatry, teatry, karczmy oraz świątynie Aresa, Hebeleyzisa, Teutatesa, Vahagana, Hefajstosa, Wulkana, Zalmoksisa, Nike, Andrasty, Marsa, Heraklesa, Donara, Demeter, Tanit, Bendis, Ceres, Izydy, Frei, Asklepiosa, Imhotepa, Junony, Brigantii, Artemidy, Abnoby, Zeusa, Baala, Seta, Esusa, Horusa, Saturna, Papaja, Ateny, Jowisza, Armazda, Zaratusztry, Hermesa, Merkurego, Melkarta, Brytanii, Neptuna, Epony, Kolaksaisa, Wodana, Anahit, Bachusa, Dionizosa, Ozyrysa, Afrodyty i Api. Przejrzano wszystkie 3164 klucze z `export_buildings.txt`, w tym 1540 wpisów technicznych zachowanych w oryginale. Tłumaczenia zapisano w `en.strings`. Skrypt budowania nanosi 95 wpisów z `patches/text/export_buildings.txt` na pełną tabelę z instalacji gry. Obejmują one 93 nazwy, opisy i etykiety z linii gospodarstw. Wyświetlanie nazwy „Uprawa wspólnotowa” potwierdzono wcześniej w grze. Pozostałe wpisy z linii gospodarstw zweryfikowano w wygenerowanej paczce. |
| Budynki i ulepszenia w Remastered | 3 | 3 | Dodatkowe klucze dotyczące stajni kawalerii i nazwy dużych kopalń. |
| Kwestie dyplomatyczne | 306/306 (100%) | 306/306 (100%) | Po 51 kwestii rzymskich, barbarzyńskich, kartagińskich, greckich, egipskich i wschodnich. Nadpisania kluczy z `diplomacy.txt` są w `en.strings`. Surowy plik zawiera również 102 klucze Hunów i nomadów, przypisane w konfiguracji do Barbarian Invasion. |
| Kwestie dyplomatyczne w Remastered | 13 | 13 | Dodatkowe kwestie Feral używane w podstawowym Rome. |
| Interfejs dyplomacji | 173 | 173 | Teksty ofert, żądań, deklaracji, statusów i podpowiedzi. Pełny zakres w ustalaniu. |
| Regiony i osady kampanii imperialnej | 207/207 (100%) | 207/207 (100%) | Przejrzano wszystkie nazwy z `imperial_campaign_regions_and_settlement_names.txt`. W `en.strings` jest 136 nadpisań. Pozostałe 71 nazw zachowano w oryginale. |

Zapis **x/y** odnosi się do zakresu podanego w danym wierszu. Gdy cały obszar jest nadal inwentaryzowany, w tabeli głównej podajemy dotychczasową liczbę potwierdzonych wpisów. Dalsze prace mają własne liczniki dla wskazanych plików lub rodzin kluczy. Opracowane teksty obejmują tłumaczenia i świadomie zatwierdzone nazwy w oryginale, jeśli wskazano je w zakresie. Wpisy zachowane w oryginale zaliczamy do sprawdzonych bez ponownego testu wyświetlania. Po zmianie tekstu lub sposobu wyświetlania wpis wraca do weryfikacji w grze.

Szczegółowy wykaz pozostałych grup i źródeł znajduje się w sekcji [Stan prac i dalsza kolejka](#stan-prac-i-dalsza-kolejka).

## Barbarian Invasion

| Obszar | Opracowane | Sprawdzone w grze | Zakres |
| --- | ---: | ---: | --- |
| Dyplomacja Hunów | 51/51 (100%) | 51/51 (100%) | Klucze `DRT_HUN_*` z `diplomacy.txt` |
| Dyplomacja nomadów | 51/51 (100%) | 51/51 (100%) | Klucze `DRT_NOMAD_*` z `diplomacy.txt` |
| Kwestie dyplomatyczne w Remastered | 2/2 (100%) | 2/2 (100%) | Po jednej zidentyfikowanej dodatkowej kwestii Feral dla Hunów i nomadów. |
| Ekran kampanii i opisy frakcji | 35/35 kluczy | Sprawdzono | `campaign_descriptions.txt` zawiera 37 wystąpień kluczy. Dwa różne opisy Wandalów mają osobne tłumaczenia. |
| Wybór frakcji i opisy składów armii | 23 nazwy i 23 krótkie opisy | Sprawdzono w grze | `expanded_bi.txt` zawiera komplet wpisów używanych przez frakcje dodatku. Uzgodniono nazwy buntowników obu cesarstw z tekstami Remastered. |
| Opisy grywalnych frakcji w kampanii Remastered | 8 opisów przejrzanych | Sprawdzono w grze | Ujednolicono terminologię i nagłówki trudności. Klasyczna tabela uwzględnia grywalność pięciu frakcji, które Remastered udostępnia w kampanii. |
| Nazwy ludów i buntowników | 65/65 kluczy | Sprawdzono w grze | Osobna tabela dodatku obejmuje ludy lokalne, bandytów i piratów. Zachowano oryginalną nazwę Beronicensis. |
| Nazwy na mapie — pierwsza partia | 62 wpisy | Sprawdzono opracowany zakres | Polskie odpowiedniki m.in. Konstantynopola, Italii, Kapadocji i Afryki. |
| Nazwy na mapie — uzupełnienie | 49 wpisów | Sprawdzono w grze | Nazwy ziem plemiennych, obozów i osad, w tym Galia Belgijska, Dacja, Mediolan i Nowa Kartagina. Cztery nazwy ujednolicono również w nadpisaniach Remastered. Klasyczna tabela ma 189 kluczy. Dla 111 zapisano wartości w poprawce, a 78 zachowano w formie źródłowej. |
| Samouczek i bitwy historyczne | 6 tytułów i opisów oraz 29 kwestii napisów | Sprawdzono | Samouczek bitwy, bitwa pod Badon i bitwa na Polach Katalaunijskich. Dwa znaczniki otwierające pliki napisów są oznaczone jako nieużywane i zachowane w formie źródłowej. |
| Nazwy jednostek i okrętów | 210/210 | Sprawdzono | Pełny zestaw nazw z `export_units.txt`. Zachowano 14 oryginalnych nazw i określeń, w tym łacińskie nazwy jednostek takie jak Limitanei, Comitatenses i Scholae Palatinae. |
| Opisy jednostek — pierwsza partia | 70 krótkich i 23 pełne opisy | Sprawdzono opracowany zakres | Głównie Hunowie, Sarmaci i sąsiednie ludy. Uwzględniono m.in. warunki rozwiązania oddziałów hordy po zasiedleniu. |
| Krótkie opisy jednostek — uzupełnienie | 210/210 łącznie | 118 nowych opisów sprawdzono w grze | Do 70 opisów z pierwszej partii i 22 przejętych z podstawki dołączono 118 brakujących opisów z `export_units.txt`. Pełny zestaw krótkich opisów zweryfikowano w paczce. |
| Pełne opisy jednostek — uzupełnienie | 198/198 łącznie | 198/198 (100%) | Uzupełniono 175 brakujących pełnych opisów jednostek i okrętów. Komplet sprawdzono w paczce oraz w grze. 12 wpisów technicznych nie zawiera opisu dla gracza. |
| Siedziby zarządców | 87 wpisów | Sprawdzono w grze | Nazwy i opisy wszystkich pięciu poziomów administracji osad, w tym warianty rzymskie, wschodnie, barbarzyńskie, huńskie, koczownicze i berberyjskie. |
| Budowle religijne — pierwsza partia | 131 wpisów | Sprawdzono w grze | Kapliczki, kaplice, kościoły, katedry, bazyliki, pustelnie, klasztory, opactwa, świątynie zaratusztriańskie i Mitry oraz miejsca kultu Sol Invictus, Mogonsa i Swaroga. |
| Budowle religijne — pozostałe kulty pogańskie | 201 wpisów | Sprawdzono w grze | Nazwy oraz krótkie i pełne opisy 11 linii świątyń, w tym miejsc kultu Donara, Jarowita, Frigg, Papaja, Morrigan i Wodana. Komplet zweryfikowano w paczce. |
| Budynki gospodarki i transportu | 233 wpisy | Sprawdzono w grze | Gospodarstwa, targi i fora, szlaki karawanowe, porty, drogi oraz kopalnie. Uwzględniono m.in. majątki feudalne, siedzibę gildii kupieckiej i Drogę królewską Sasanidów. Komplet zweryfikowano w paczce. |
| Budynki wojskowe i umocnienia | 268 wpisów | Sprawdzono w grze | Mury, koszary, stajnie, strzelnice, warsztaty oblężnicze i kuźnie. Uwzględniono m.in. Salę stu wojowników, stajnie wielkiego króla i kuźnię mieczy. Komplet zweryfikowano w paczce. |
| Pozostałe budynki cywilne i rozbudowa osad | 137 wpisów | Sprawdzono w grze | Kanalizacja, łaźnie, akwedukty, szkoły, amfiteatry, karczmy, budynki porządkowe oraz etykiety kategorii, naprawy, rozbiórki i rozbudowy osad. |
| Tytuły wydarzeń kampanii | 163 klucze | Sprawdzono w grze | `event_titles.txt`, w tym nadejście Hunów, sukcesja cesarska i spory między frakcjami. |
| Treść wydarzeń kampanii | 137 kluczy | Sprawdzono w grze | `event_strings.txt`, w tym warianty kulturowe komunikatów o cesarstwie, frakcjach, hordach i religii. Uwzględniono także odpowiadające im nadpisania Remastered. |
| Wydarzenia historyczne | 104 klucze | Sprawdzono w grze | 52 pary tytułów i opisów z `historic_events.txt`. |
| Cechy religijne postaci | 171 kluczy | Sprawdzono w grze | Nazwy, opisy i efekty 57 poziomów z `export_vnvs.txt`. Obejmują wyznanie, pobożność, nawracanie, utratę wiary i prześladowania w chrześcijaństwie, pogaństwie i zaratusztrianizmie oraz cztery spory doktrynalne. |
| Lojalność, sukcesja i cechy wodzów | 103 klucze cech i 2 wpisy porady | Sprawdzono w grze | Uwzględniono efekty lojalności i wpływów właściwe dla BI, tytuły augusta i cezara, cechy wodzów oraz postrach budzony przez huńskich dowódców. Zaktualizowano też opis huńskiej cechy i 14 wariantów porady o lojalności w nadpisaniach Remastered. |
| Świta i przedmioty — religia, lojalność i dowodzenie | 162 klucze | Sprawdzono w grze | Nazwy, opisy i efekty 54 pozycji z `export_ancillaries.txt`, w tym duchownych, relikwii, zbiegów, doradców wojskowych i przyjaciół cesarza. Nazwy Myrddyn i Excalibur zachowano w oryginale. |
| Świta — urzędy i tytuły | 96 kluczy | Sprawdzono w grze | Uzupełniono 32 pozycje z `export_ancillaries.txt`, w tym urzędy obu cesarstw rzymskich i Sasanidów, tytuł Syna Chinglu oraz tytuły wodzów plemiennych. Zachowano oryginalne łacińskie i perskie nazwy urzędów. Wraz z dwoma wcześniej sprawdzonymi wariantami Przyjaciela cesarza opracowano wszystkie 34 pozycje urzędów i tytułów z konfiguracji dodatku. |
| Świta — doradcy wojskowi, straż i dworzanie | 57 kluczy | Sprawdzono w grze | Nazwy, opisy i efekty 19 pozycji z `export_ancillaries.txt`, w tym pilota morskiego, weterana legionu, zbiegów z szeregów Sasanidów i Berberów oraz ochrony osobistej. Wspólne teksty przejęto z podstawki tam, gdzie pasowały do BI. |
| Cechy — stosunek do Hunów, koczowników, Berberów i Maurów | 56 kluczy | Sprawdzono w grze | Nazwy, opisy i efekty 18 poziomów cech oraz dwa komunikaty o ich zdobyciu. W komunikatach ujednolicono nazwy ludów z opisami cech. Poprawiono także wariant opisu Remastered. |
| Porady — hordy, migracja i niepokoje religijne | 16 kluczy | Sprawdzono w grze | Osiem par tytułów i opisów z `export_advice.txt` oraz warianty porad Remastered, w tym instrukcje sterowania właściwe dla platformy. |
| Świta — uzupełnienie różnic względem podstawki | 44 klucze | Sprawdzono w grze | Uzupełniono pozostałe zmienione i nowe klucze świty. Uwzględniono m.in. dworzan, gwardzistę pałacowego i efekty kwatermistrza. |
| Cechy postaci — uzupełnienie różnic względem podstawki | 170 kluczy | Sprawdzono w grze | Uzupełniono m.in. cechy kibiców wyścigów, komunikaty o utracie umiejętności agentów i opisy efektów właściwe dla BI. Zachowano 18 kluczy sześciu ukrytych cech technicznych. |
| Porady — uzupełnienie różnic względem podstawki | 717 kluczy | Sprawdzono w grze | Uzupełniono porady o budowie, rekrutacji, bitwach, zarządzaniu kampanią i religii. Porady o budowie i rekrutacji wykorzystują polskie nazwy z tabel budynków i jednostek. |
| Raporty Hunów i koczowników — uzupełnienie | 242 klucze | Sprawdzono w grze | Pozostałe teksty powiadomień z `event_strings.txt` dla tych dwóch kultur. Zachowano warianty powtórzonych kluczy i 32 wpisy techniczne w oryginale. Uzgodniono siedem nadpisań Remastered. |
| Menu wieloosobowe i etykieta handlu | 14 kluczy | Sprawdzono w grze | Różnice względem podstawki w `menu_english.txt`, `menu_english_stm.txt` i `strat.txt`. Zachowano osobne komunikaty GameSpy, GameRangera i wersji Steam. |
| Raporty kampanii — komplet treści | 800 kluczy | Sprawdzono w grze | Uzupełniono pozostałe wpisy z `event_strings.txt`. Uwzględniono m.in. raporty o frakcjach, dyplomacji, agentach, osadach i klęskach oraz osobne warianty powtórzonych kluczy. |
| Imiona postaci i przydomki | 546 kluczy nowych lub zmienionych | Sprawdzono w grze | Pełna tabela `names.txt` ma 1449 kluczy. Z 546 pozycji właściwych dla BI spolszczono 76, a 470 zachowano w formie źródłowej. Dla 260 wspólnych kluczy zastosowano istniejące polskie formy z podstawki. |

Klasyczna tabela `export_buildings.txt` dodatku obejmuje 1057 kluczy przeznaczonych dla gracza, występujących w 1245 miejscach. Cały ten zakres zweryfikowano w paczce, a każdą partię sprawdzono w grze. Zachowano pozostałe 1144 wystąpienia techniczne.

W tabelach `export_ancillaries.txt`, `export_vnvs.txt` i `export_advice.txt` opracowano wszystkie klucze, które w BI są nowe lub mają inną treść niż w podstawce. To odpowiednio 327 kluczy świty, 440 cech i 735 porad, w tym klucze techniczne zachowane w oryginale. Paczka BI ma też własne nadpisania Remastered dla porad i efektów, które różnią się od podstawki.

Paczka `Rome-BI-PL` nakłada te tłumaczenia na pełne tabele dodatku i dołącza 102 kwestie klasycznej dyplomacji Hunów i nomadów. Skrypt wykorzystuje też istniejące tłumaczenia jednostek i buntowników, jeśli klucz i tekst źródłowy są zgodne z podstawką. Zawartość paczki sprawdzono na plikach Steam.

Tytuł i opis nadejścia Hunów mają klucz `hun_hording` w osobnych tabelach. W `event_strings.txt` opracowano wszystkie 1179 kluczy z treścią dla gracza oraz zachowano 119 kluczy technicznych. Wpisy techniczne występujące obok właściwej treści pod tym samym kluczem również zachowano. Dalsze grupy dla tego dodatku podano w [kolejce dla Barbarian Invasion i Alexander](#kolejka-dla-barbarian-invasion-i-alexander).

## Stan prac i dalsza kolejka

Zakres obejmuje tekst widoczny dla gracza w angielskiej wersji Steam na Windows. Porównanie wykonano na kompilacji `8081527`, osobno dla Rome, Barbarian Invasion i Alexander. Kolejka obejmuje też nazwy własne, które trzeba przejrzeć i świadomie zatwierdzić.

### Rome — podsumowanie ostatnich prac

Interfejs kampanii i bitew, samouczki, porady, napisy i edytor bitew są opracowane w udokumentowanym poniżej zakresie. Do dalszej weryfikacji pozostają wspólne okna Feral, napisy osadzone w materiałach wideo oraz teksty, których aktywny wariant zależy od ekranu lub platformy.

Liczniki poniżej obejmują wskazane pliki lub rodziny kluczy. Opracowane wpisy obejmują polskie teksty przypisane do danej puli oraz nazwy świadomie zachowane w oryginale. Liczba sprawdzonych obejmuje wpisy przypisane do udokumentowanych testów. Testy, których nie przypisano do wpisów w konkretnym pliku, są zapisane w tabeli głównej. Wiersze mogą się pokrywać, dlatego pokazują wyniki dla konkretnych grup.

| Obszar | Opracowane | Sprawdzone w grze | Zakres |
| --- | ---: | ---: | --- |
| Klasyczne ustawienia grafiki | 104/104 (100%) | 104/104 (100%) | Przeliczono klucze rodzin bezpośrednio w plikach Steam. Uzupełniono 71 brakujących etykiet i komunikatów rodzin UI_VIDEO, ST_VIDEO, ST_GFX i ST_SCREEN. Potwierdzono w grze całą partię uzupełnień. |
| Menu gry wieloosobowej i komunikaty sieciowe | 324/324 (100%) | 324/324 (100%) | 272 unikalne klucze z rodzin menu Steam i Feral oraz 57 dodatkowych okien i podpowiedzi. Pięć oznaczeń, m.in. MB i nazwy gier, zachowano poza licznikiem tłumaczeń. |
| Interfejs kampanii i dyplomacji — klasyczne tabele | 2588/3277 z nadpisaniem (79,0%) | 2194 wpisy w dotychczasowym zestawieniu testów | `strat.txt`, `expanded.txt` i `expanded_bi.txt`. Mianownik obejmuje również warianty Barbarian Invasion. Nowsze testy uzupełnień interfejsu zapisano osobno w sekcji Feral, ponieważ część sprawdzanych ekranów i kluczy się pokrywa. |
| Etykiety i komunikaty kampanii z expanded.txt | 567/567 (100%) | 567/567 (100%) | 546 etykiet i komunikatów dla 21 frakcji oraz 21 epilogów. |
| Dodatkowe warianty etykiet podstawki z expanded_bi.txt | 209/209 (100%) | 209/209 (100%) | 188 alternatywnych kluczy dla armii, flot, agentów i osad oraz 21 nazw kupców. |
| Interfejs bitwy | 440/440 (100%) | 440/440 (100%) | Klucze z battle.txt i building_battle.txt. Przypisane testy obejmują rozstawianie, rozkazy, posiłki, odwrót, zakończenie bitwy, stany oddziałów i zdolności specjalne oraz wcześniejsze wpisy kart i typów jednostek. Opracowano wszystkie 292 wpisy z battle.txt i 148 nazw z building_battle.txt, w tym cztery zatwierdzone w oryginale. |
| Podpowiedzi sterowania i interfejsu | 237/237 (100%) | 237/237 (100%) | Klucze podstawowego Rome z cursor_action_tooltips.txt i tooltips.txt. Cztery podpowiedzi hord należą do Barbarian Invasion. Podpowiedź rozpoczęcia rokowań sprawdzono wcześniej w grupie dyplomacji. Dodatkowy wariant Windows jest ujęty w grupie ograniczeń walki i odwrotu. |
| Wydarzenia kampanii — klasyczne tabele | 1115/1575 z nadpisaniem (70,8%) | 1091 wpisów w dotychczasowym zestawieniu testów | `event_strings.txt`, `event_titles.txt`, `historic_events.txt` i `major_events.txt`. Mianownik obejmuje wpisy podstawki, dodatków i techniczne. Dotychczasowy licznik testów obejmuje zakres podstawowego Rome. |
| Cechy postaci | 1944/1944 (100%) | 1944/1944 (100%) | Nazwy poziomów, opisy i efekty z export_vnvs.txt. |
| Cechy kupców w Remastered | 203/203 (100%) | 203/203 (100%) | Klucze Feral przypisane do 45 rodzin cech kupców. Zakres obejmuje talent handlowy, bezpieczeństwo, rywalizację i gildie, monopole, prawo, upodobania, sieci handlowe oraz wpływ kultów na handel. |
| Świta i przedmioty | 756/756 (100%) | 756/756 (100%) | Nazwy, opisy i efekty z export_ancillaries.txt. Dwie nazwy i dwa opisy rozdzielono od kluczy budynków w natywnych tabelach. |
| Świta i przedmioty w Remastered | 75/75 (100%) | 75/75 (100%) | Dodatkowe klucze Feral przypisane do podstawowego Rome, w tym nagrody regionalne, wpisy kupieckie i wariant poety dla Windows. |
| Imiona i przydomki | 3223/3223 (100%) | 2608/3223 (80,9%) | Opracowano wszystkie klucze z names.txt i names_feral.txt, w tym formy zachowane w oryginale i techniczny klucz women. |
| Tytuły i opisy kampanii | 33/33 (100%) | 33/33 (100%) | Uzupełniono tytuły i opisy Synów Marsa oraz Cezara w Galii i tytuł kampanii imperialnej. Dostępność Cezara w Galii w menu Steam wymaga potwierdzenia. |
| Tytuły i opisy scenariuszy bitewnych | 65/65 (100%) | 65/65 (100%) | Tytuły i opisy bitew oraz oba warianty samouczka. Zatwierdzono nazwy Mancetter, Zama, Arausio i Mons Graupius w oryginale. Użytkownik potwierdził dotychczasowe i nowe tłumaczenia. |
| Regiony i osady samouczka Synowie Marsa | 25/25 (100%) | 25/25 (100%) | Uzupełniono dziewięć nazw, osiem utrwalonych nazw pozostawiono w oryginale. |
| Tabele map Scipio i Cezar w Galii | 230/230 (100%) | 230/230 (100%) | Uzupełniono 75 pozycji obu tabel. 118 nazw i znaczników zaakceptowano w oryginale. Polskie nazwy z obu map są w `en.strings`. Dostępność map w grze na Steam wymaga potwierdzenia. |
| Klimat, punkty orientacyjne i zasoby | 96/96 (100%) | 96/96 (100%) | Dodano 13 nazw klimatu i terenu oraz 28 nazw, opisów i efektów cudów świata. Pokrycie wszystkich 55 kluczy zasobów potwierdzono w pliku moda. |
| Frakcje buntowników | 146/146 (100%) | 146/146 (100%) | Nazwy ludów i lokalnych buntowników, powstań, bandytów i piratów z rebel_faction_descr.txt. |
| Porady kampanii i bitew | 2273/2273 (100%) | 2273/2273 (100%) | Wpisy klasycznych doradców z export_advice.txt. Przetłumaczono wszystkie klucze z tej tabeli. Dodatkowe warianty Remastered, w tym 11 końcowych wariantów Windows, ujęto w licznikach grup. Samouczek klasyczny ma własny licznik. |
| Samouczek klasyczny | 619/619 (100%) | 619/619 (100%) | Dodano 484 tłumaczenia z export_prologue.txt, w tym 131 kluczy współdzielonych z wariantem Feral. Zatwierdzono w oryginale techniczne komunikaty testowe i rezerwowe, zapis skrótu Ctrl A oraz nazwę Ariminum. |
| Samouczek Remastered | 480/480 (100%) | 480/480 (100%) | Rodzina RemasteredTutorial w Rome.InGame, w tym odmiany Windows. Dodano 474 tłumaczenia, pięć nazw miejsc i jeden pusty wpis zatwierdzono w oryginale. Identyfikatory z export_prologue_feral.txt odsyłają do tej rodziny. |
| Napisy do filmów, bitew i przemów | 1909/1909 (100%) | 1909/1909 (100%) | Opracowano 180 wprowadzeń, 656 zdarzeń bitewnych, 306 napisów bitew historycznych i 767 przemów przed bitwą. We wprowadzeniach zatwierdzono dwa okrzyki w oryginale. Ukończono wszystkie przemowy dowódców, w tym kwestie o poszczególnych przeciwnikach i sprzymierzeńcach. |
| Przemowy dowódców przed bitwą | 767/767 (100%) | 767/767 (100%) | Warianty rzymskie, greckie, barbarzyńskie i wschodnie z prebattle_speeches_subtitles.txt. W dwóch kwestiach o sprzymierzeńcach zachowano Pont wymieniony w angielskim tekście mimo sąsiedztwa klucza o Partach. |
| Cytaty | 304/304 (100%) | 304/304 (100%) | Obie serie cytatów, przekładów i podpisów z quotes.txt, z uwzględnieniem dziewięciu wariantów Feral. Siedemnaście podpisów zachowano w oryginale i zaliczono jako sprawdzone. |
| Cudzysłowy na ekranie ładowania | 148/148 (100%) | 148/148 (100%) | Dodano polskie cudzysłowy do 144 cytatów podstawowego Rome i 4 nadpisań Alexander. W szesnastu sentencjach osobno ujęto w cudzysłowy łacinę i przekład. Podpisy autorów pozostają w oddzielnych polach. |
| Edytor bitew | 245/245 (100%) | 245/245 (100%) | Przetłumaczono 244 wpisy z battle_ed.txt. Nazwę „Region” zatwierdzono w oryginale. Menu edytora i parametr `-enable_editor` znaleziono w instalacji Steam dla Windows. |
| Format daty i czasu | 2/2 (100%) | 2/2 (100%) | W `data/text/date_format.txt` ustawiono dzień, miesiąc i czterocyfrowy rok rozdzielone kropkami. Zatwierdzono dotychczasowy zapis czasu w trybie 24-godzinnym. |
| Nagłówki przewijanej listy twórców | 69/69 (100%) | 69/69 (100%) | W `data/credits.txt` przetłumaczono 59 nagłówków, a 10 pozostawiono w oryginale. Zachowano nazwiska, układ kolumn i informacje o prawach autorskich. |

<details>
<summary>Bezpośrednie pokrycie klasycznych tabel Rome</summary>

W 43 angielskich plikach z `data/text` jest **23 895 kluczy**, liczonych osobno w każdym pliku. Dla **18 629** znaleziono ten sam klucz w odpowiadającym pliku moda, w poprawce do tej tabeli albo jako `Rome.Override.<klucz>` w `en.strings`. Wśród **5 266** pozostałych są m.in. wpisy techniczne, zatwierdzone nazwy i aliasy korzystające z polskich wartości pod innymi kluczami Feral.

| Grupa | Klucze | Bez bezpośredniego pokrycia | Zakres pozostałych prac |
| --- | ---: | ---: | --- |
| Menu, ustawienia i wspólne okna | 1432 | 20 | `menu_english_stm.txt` i `shared.txt`. W liczniku ujęto także nazwy zatwierdzone w oryginale i warianty obsługiwane przez klucze Feral. |
| Interfejs kampanii i dyplomacji | 3277 | 689 | `strat.txt`, `expanded.txt` i `expanded_bi.txt`. W `expanded.txt` pokryto 567/567 kluczy. Z 689 kluczy bez bezpośredniego pokrycia 664 pochodzą z `expanded_bi.txt`, a 25 ze `strat.txt`. Tabele obejmują także teksty dodatku i alternatywne warianty etykiet. |
| Interfejs bitwy | 440 | 5 | `battle.txt` i `building_battle.txt`. Cztery nazwy obiektów zatwierdzono w oryginale. `siege_engineer` ma oddzielne tłumaczenia w poprawkach do tabel budynków i świty. |
| Podpowiedzi sterowania i interfejsu | 241 | 3 | `cursor_action_tooltips.txt` i `tooltips.txt`. Trzy klucze bez bezpośredniego pokrycia dotyczą hord Barbarian Invasion. |
| Wydarzenia kampanii | 1575 | 460 | `event_strings.txt`, `event_titles.txt`, `historic_events.txt` i `major_events.txt`. Tabele są współdzielone przez podstawowe Rome i dodatki. Zakres ich użycia w dodatkach opisano w kolejce poniżej. |
| Cechy postaci | 1944 | 0 | `export_vnvs.txt`. Cechy kupców mają osobny licznik Remastered. |
| Świta i przedmioty | 756 | 0 | `export_ancillaries.txt`. Szkutnik i inżynier oblężniczy mają oddzielne poprawki w `patches/text`, które skrypt nanosi na pełne tabele. |
| Imiona i przydomki | 3223 | 1895 | `names.txt` i `names_feral.txt`. Liczba kluczy bez bezpośredniego pokrycia obejmuje formy zachowane w oryginale. |
| Tytuły i opisy kampanii | 33 | 0 | `campaign_descriptions.txt`. Sprawdzić dostępność Cezara w Galii w menu Steam. |
| Tytuły i opisy scenariuszy bitewnych | 65 | 4 | `battle_descriptions.txt`. Cztery nazwy zatwierdzono w oryginale. Do sprawdzenia przypisanie pozostałych przetłumaczonych opisów do scenariuszy dostępnych w menu Steam. |
| Regiony i osady kampanii oraz samouczka | 232 | 79 | `imperial_campaign_regions_and_settlement_names.txt` i `sons_of_mars_regions_and_settlement_names.txt`. W kampanii imperialnej 71 nazw już zatwierdzono w oryginale. W tabeli Synów Marsa dodano dziewięć polskich nazw, a osiem nazw zatwierdzono w oryginale. |
| Tabele innych map | 230 | 118 | `scipio_campaign_regions_and_settlement_names.txt` i `caesar_in_gaul_wip_5_regions_and_settlement_names.txt`. Wszystkie 118 nazw bez nadpisania zaakceptowano w oryginale. Pliki tekstowe są w instalacji Steam, ale w katalogu kampanii brakuje samodzielnych konfiguracji tych dwóch map. |
| Klimat, punkty orientacyjne i zasoby | 96 | 0 | `climates.txt`, `landmarks.txt`, `resources.txt`. Nazwy terenu, miejsc, towarów handlowych i surowców. |
| Frakcje buntowników | 146 | 0 | `rebel_faction_descr.txt`. Cała tabela jest przetłumaczona. |
| Doradcy | 2273 | 0 | `export_advice.txt` jest w całości pokryty tłumaczeniem. Angielski `export_advice_feral.txt` jest pusty. Klasyczne porady i opracowane dodatkowe warianty Windows sprawdzono w grze. |
| Samouczek kampanii i bitew | 917 | 433 | `export_prologue.txt` (619), `export_prologue_feral.txt` (298) i `Rome.InGame.RemasteredTutorial*`. W pliku Feral 291 kluczy ma odpowiednik w `Rome.InGame`, gdzie znajduje się tekst. Pominąć dodatkowy błędny znacznik z podwójnym otwarciem klamry przy `RemasteredTutorial188_DiplomacyHeader`. |
| Napisy do filmów, bitew i przemów | 1909 | 2 | `factionintrosubtitles.txt` (180), `historic_battles_subtitles.txt` (306), `battle_event_subtitles.txt` (656), `prebattle_speeches_subtitles.txt` (767). Sprawdzić podpięcie kluczy i synchronizację z filmem oraz wypowiedzią. |
| Cytaty | 304 | 17 | `quotes.txt`. Wpisy bez nadpisania to podpisy zachowane w oryginale. |
| Edytor bitew | 245 | 1 | `battle_ed.txt`. Jedyny klucz bez nadpisania to `BET_REGION`, zatwierdzony w oryginale. Okna menu edytora mają osobne klucze w spolszczeniu. |
| Klasyczne kwestie dyplomatyczne | 408 | 0 | `diplomacy.txt`. Pokrycie obejmuje 306 kwestii Rome i 102 kwestie Hunów i nomadów przypisane do BI. |
| Jednostki, budynki i skróty | 4149 | 1540 | `export_units.txt`, `export_buildings.txt`, `shortcut.txt`. Wszystkie 1540 kluczy bez bezpośredniego pokrycia to przejrzane wpisy techniczne budynków zachowane w oryginale. |

Formaty w `data/text/date_format.txt` i nagłówki przewijanej listy twórców w `data/credits.txt` są zapisane bez kluczy w klamrach i liczone osobno od inwentaryzacji kluczy. Plik wykonywalny Steam dla Windows zawiera odwołania do obu plików. W zestawieniu tabel uwzględniono menu Steam (`menu_english_stm.txt`). Pominięto pliki innych języków, `menu_english.txt`, archiwalną tabelę `old_imperial_*` i ustawienia przypisań z `descr_shortcuts.txt`.

</details>

### Feral, launcher i pomoc w grze

| Obszar | Opracowane | Sprawdzone | Zakres |
| --- | ---: | ---: | --- |
| Wskazówki na ekranach wczytywania w Steam | 57/57 (100%) | 57/57 (100%) | Sprawdzony zakres na PC. Nadpisania dla pozostałych platform uwzględnia pełna inwentaryzacja `Rome.LoadingTips`. |
| Nakładki pomocy | 507/507 (100%) | 507/507 (100%) | Opracowano całą rodzinę Rome.Annotations, w tym podpisy filmów pomocy, warianty platformowe i instrukcje gestów. Wcześniejsze i nowe tłumaczenia potwierdzono. Pięć wpisów zatwierdzono w oryginale, w tym nazwę ROME Shell i techniczny klucz z dopiskiem w identyfikatorze. |
| Pomoc i pierwsze użycie | 487/487 (100%) | 487/487 (100%) | Rodziny BattleManual, CampaignManual, HelpSheet, CribSheet, FirstTime i First_Time w Rome.InGame. Arkusz pomocy PC ma 41/41 przetłumaczonych i sprawdzonych, w tym cztery klucze HELP_SHEET poza tym licznikiem. Uzupełniono 110 wpisów arkusza sterowania dotykowego. Uzupełniono także 28 kluczy instrukcji bitwy i 47 kluczy instrukcji kampanii. Przetłumaczono 14 ostatnich porad i etykiet pierwszego użycia. Zachowano siedem odsyłaczy do zasobów oraz zatwierdzoną wcześniej nazwę RomeShell. |
| Launcher i wybór dodatku | 42/42 (100%) | 29 kluczy we wcześniej sprawdzonym zakresie | `Localizable_Game.strings` zawiera 38 kluczy `Rome.Startup` i 4 klucze `Rome.DLC`. Wszystkie mają nadpisanie. Test okna startowego obejmował wspólną tabelę Feral `Localizable.strings`. |
| Instrukcja HTML | 136/136 (100%) | 136/136 (100%) | W podglądzie HTML sprawdzono 118 stron podstawki, 15 Barbarian Invasion i 3 Alexander. Część akapitów przetłumaczono z pomocą lokalnego modelu. |
| Uzupełnienia interfejsu kampanii | 222/222 (100%) | 222/222 (100%) | Pula po przeglądzie interfejsu. Nakładka mapy, agenci, osady, finanse, Senat, ranking, powiadomienia, podatki, budynki, nazwy kultur i klawiszy. Skrócono etykietę na „Zarządzaj automat.” i sprawdzono jej wyświetlanie w grze. |
| Uzupełnienia interfejsu bitew, list i handlu | 101/101 (100%) | 101/101 (100%) | Rozkazy w bitwie, nagłówki strat, listy osad, armii, flot i agentów, handel, drogi, zasoby oraz finanse. Skrócono etykietę szans powodzenia do „Szansa” i ujednolicono tekst braku danych o cechach oraz świcie. |
| Wspólne okno zakończenia gry | 10/10 (100%) | 10/10 (100%) | Potwierdzenia, ostrzeżenie o niezapisanych zmianach i przyciski z rodziny `GenericUI` w tabeli Feral. |
| Pozostałe klucze Localizable_Game.strings | 2920/2920 (100%) | 2920/2920 (100%) | Uzupełniono klucze wspólne, warianty platformowe oraz napisy obu dodatków. Tabela źródłowa ma 9402/9402 kluczy z nadpisaniem. Wykorzystano istniejące tłumaczenia i lokalny model. Część wpisów to nazwy, puste wartości i odsyłacze techniczne. |
| Pozostałe klucze Localizable.strings | 1966/1966 (100%) | Okno startowe Feral sprawdzone na Steam na Windowsie | Opracowano launcher, menedżer modów, Warsztat Steam, komunikaty sieciowe, nazwy klawiszy i ostrzeżenia sprzętowe. 1630 wartości zmieniono, 336 zachowano w oryginale, w tym 24 puste. Część tłumaczeń przygotowano z pomocą lokalnego modelu. |

<details>
<summary>Inwentaryzacja kluczy Feral</summary>

Poniższe liczby dotyczą angielskiego `en.lproj/Localizable_Game.strings` z instalacji Steam i obejmują wszystkie jego warianty platformowe. Cała tabela ma 9402/9402 kluczy z nadpisaniem, w tym 503 w pozostałych rodzinach. Liczniki pokazują zgodność kluczy z plikami, a test wyświetlania na danej platformie jest osobnym etapem. Klucze `Rome.Override` mogą mieć odpowiedniki w `data/text`, dlatego tych liczb nie sumujemy z tabelą Rome.

| Grupa kluczy Feral | Klucze | Bez tego samego klucza w modzie | Zakres i uwagi do testów |
| --- | ---: | ---: | --- |
| `Rome.InGame` | 3786 | 0 | Gra wieloosobowa i sieciowa (dołączanie, lobby, czat, filtry, gotowość, utrata połączenia, turnieje), zapisy i powtórki, pauza, komunikaty zwycięstwa i porażki, handel i kupcy, panele kampanii, ustawienia, samouczek i pierwsze uruchomienia ekranów. |
| `Rome.Override` | 4487 | 0 | Zmiany Feral w tekstach klasycznych, w tym porady i samouczek, wydarzenia, cechy, interfejs i kwestie zależne od platformy. Porównać wartość z angielskim `data/text` i sprawdzić, który wariant wyświetla gra. |
| `Rome.Annotations` | 507 | 0 | Nadpisania obejmują też wpisy zachowane w oryginale. |
| `Rome.LoadingTips` | 81 | 0 | Wskazówki na ekranach wczytywania kampanii i bitew. Nadpisano teksty wspólne, warianty Windows oraz wskazówki pozostałych platform. |
| `Rome.Startup` | 38 | 0 | Uwzględniono pozostałe platformy, starsze komunikaty uruchamiania i odwołanie do tekstu Warsztatu. |

- **Launcher i Warsztat Steam.** Wszystkie klucze `Localizable.strings` mają odpowiedniki w `en.strings`. Test na Steam na Windowsie potwierdził odczyt polskich napisów przed uruchomieniem gry po podmianie `Contents/Resources/en.lproj/Localizable.strings` w instalacji. W osobnym pliku `Game.strings` są wpisy `CriticalFiles` do sprawdzenia w scenariuszach błędów.
- **Pomoc wyświetlana w grze.** Opracowano `BattleManual_*`, `CampaignManual_*`, `HelpSheet_*`, `CribSheet_*`, komunikaty pierwszego użycia i podpisy filmów instruktażowych. Sprawdzić też napisy lub etykiety w samych materiałach z `data/fmv/tutorial`. Źródła i czasy napisów do filmów można prześledzić w `descr_subtitles.txt`, plikach `*_lookup.txt` i `text/fmv_timings`.
- **Osobna instrukcja HTML.** Instalacja zawiera 136 stron w `Data/manual/en`. Podstawka ma 118 stron, Barbarian Invasion ma 15, a Alexander ma 3. Tłumaczenia są w [manual/pl.json](manual/pl.json). Z katalogu repozytorium polecenie `node manual/build.cjs "<katalog Data/manual z instalacji gry>"` przygotowuje podgląd w `dist/instrukcja-pl/en/index.html`. Podgląd korzysta z lokalnych plików gry. Bazowy manifest Steam pomija katalog instrukcji, więc otwieranie polskiej kopii z gry pozostaje do ustalenia.
- **Weryfikacja w grze.** Dla tekstów obecnych pod kilkoma kluczami sprawdzić źródło, platformę i ekran, który je wykorzystuje. Dla tekstów widocznych wyłącznie w filmach, grafikach lub danych scenariusza zapisać ścieżkę do zasobu oraz sprawdzić możliwość nadpisania z moda.

</details>

### Kolejka dla Barbarian Invasion i Alexander

Poniżej podano rozmiar puli do przeglądu w osobnych angielskich tabelach dodatków. Liczymy klucze nowe lub zmienione względem podstawowego Rome. Część tekstów ma już polskie odpowiedniki w tabeli Feral. Instrukcja HTML i opracowana dyplomacja Barbarian Invasion mają osobne liczniki.

| Obszar | Klucze do przeglądu | Zakres |
| --- | ---: | --- |
| Kampania i mapa BI | 287 | Opisy kampanii i frakcji, regiony i osady oraz zmienione opisy buntowników. |
| Jednostki, budynki i postacie BI | 3581 | Nazwy i opisy jednostek i budynków, imiona, cechy oraz świta. |
| Doradcy i zmiany w interfejsie BI | 739 | Porady i różnice w menu Steam i tabeli interfejsu kampanii. |
| Bitwy historyczne i ich napisy BI | 36 | Opisy scenariuszy i napisy, w tym Badon Hill i Châlons. |
| Kampania i mapa Alexander | 315 | Wybór kampanii, regiony i osady, buntownicy i wydarzenia. Potwierdzić użycie mapy battlefields. |
| Bitwy i turnieje Alexander | 74 | Scenariusze jednoosobowe i wieloosobowe oraz turnieje Zeusa, Aresa i Królów. |
| Jednostki, budynki i postacie Alexander | 332 | Nazwy i opisy jednostek i budynków, imiona, cechy i świta. |
| Porady, napisy, cytaty i interfejs Alexander | 828 | Doradcy, napisy do kampanii i bitew historycznych, cytaty oraz zmiany w menu, kampanii i wspólnych oknach. |


<details>
<summary>Porównanie kluczy w dodatkach i w Rome</summary>

Dodatki mają własne katalogi `Data/bi/data/text` i `Data/alexander/data/text`. Poniższe liczby obejmują angielskie tabele, z menu Steam i po pominięciu plików innych języków oraz danych przypisań skrótów. Porównanie sprawdza klucz i angielską treść w tabeli o tej samej nazwie w podstawowym Rome. Wspólne treści można ponownie wykorzystać po sprawdzeniu, czy dodatek wczytuje polską wartość w tym samym kontekście.

| Dodatek | Klucze w tabelach | Ten sam klucz i tekst w Rome | Własne lub zmienione względem Rome |
| --- | ---: | ---: | ---: |
| Barbarian Invasion | 17 128 | 12 485 | 4643 |
| Alexander | 19 815 | 18 266 | 1549 |

**Barbarian Invasion**

- Kampania i mapa. Zakres opracowanych opisów kampanii, nazw mapy i ludów podano w sekcji [Barbarian Invasion](#barbarian-invasion). Pozostaje porównać teksty klasyczne z opracowanymi wariantami `Rome.BI_Override` dotyczącymi m.in. hord, lojalności i niepokojów religijnych.
- Jednostki, budynki i postacie. Opracowany zakres jednostek, budynków, cech, świty i imion podano w sekcji [Barbarian Invasion](#barbarian-invasion). Do przeglądu pozostaje sposób wczytywania części tekstów wspólnych z podstawką.
- Doradcy, wydarzenia i interfejs. Zakres porad, menu i raportów podano w sekcji [Barbarian Invasion](#barbarian-invasion). Do przeglądu pozostają teksty wyników i działanie nadpisań na ekranach kampanii.
- Bitwy i multimedia. Do przeglądu pozostaje użycie wspólnych napisów, cytatów, pomocy i listy twórców. Tytuły, opisy i napisy właściwe dla bitew BI są wymienione w sekcji dodatku.

**Alexander**

- Kampania i mapa. Przejrzeć 3 wyróżniające się wpisy kampanii Aleksandra, 63 nazwy w tabeli jego kampanii i 207 w tabeli `battlefields_regions_and_settlement_names.txt`. Potwierdzić użycie mapy `battlefields`. Przejrzeć zmienione opisy buntowników, wydarzenia i ustawienia kampanii.
- Bitwy i turnieje. Przejrzeć 56 tytułów i opisów scenariuszy, w tym warianty wieloosobowe, oraz 18 wpisów turniejów Zeusa, Aresa i Królów.
- Jednostki, budynki i postacie. Przejrzeć 199 nowych lub zmienionych wpisów jednostek, 55 budynków, 60 imion, 16 wpisów cech, 2 świty i 16 porad.
- Napisy, cytaty i interfejs. Przejrzeć 20 wpisów napisów kampanii, 130 nowych lub zmienionych wpisów napisów bitew historycznych, 218 wpisów z klasycznej tabeli cytatów. Cztery wpisy `Rome.Alex_Override` mają już nadpisania. Porównać zmiany w `menu_english_stm.txt`, `expanded*.txt`, `shared.txt` i `strat.txt`. Sprawdzić listę twórców dodatku.

</details>

Dla obu dodatków trzeba sprawdzić wybór dodatku w launcherze, wybór kampanii, wpisy Feral bez jawnego oznaczenia dodatku i działanie nadpisań w grze. Paczkę testową Barbarian Invasion buduje się poleceniem `node build-mod.cjs "<katalog Contents/Resources/Data z instalacji gry>" --bi`.
