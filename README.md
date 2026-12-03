# Total War: ROME REMASTERED – Spolszczenie 🇵🇱

Projekt fanowskiego spolszczenia gry **Total War: ROME REMASTERED**.

## 📖 O projekcie

Celem projektu jest przygotowanie polskiej wersji językowej gry Total War: ROME REMASTERED, umożliwiającej rozgrywkę w języku polskim.

Planowane tłumaczenie obejmuje:
- Interfejs użytkownika i menu
- Nazwy oraz opisy jednostek
- Nazwy oraz opisy budynków
- Wydarzenia i komunikaty kampanii
- Opisy frakcji i elementy dyplomacji
- Dodatki Barbarian Invasion oraz Alexander

## 🚧 Status projektu

**W trakcie tłumaczenia i testów w grze.** Wersja testowa obejmuje m.in. menu, ustawienia, bitwy, jednostki, dyplomację, regiony, osady i budynki.

## Postęp tłumaczenia

| Gra lub dodatek | Opracowane | Sprawdzone w grze | Status |
| --- | ---: | ---: | --- |
| Rome (gra podstawowa) | 18638 | 18021 | Suma wpisów z tabeli podstawowego Rome, także z rozpoczętych obszarów |
| Barbarian Invasion | 104 | 104 | Dyplomacja Hunów i nomadów |
| Alexander | 0 | 0 | Zinwentaryzowana kolejka dodatku jest poniżej |

Pliki źródłowe moda zawierają łącznie **16831 kluczy**, liczonych osobno w obrębie każdego pliku. To 15619 w `en.strings`, 33 w `battle_descriptions.txt`, 42 w `expanded_bi.txt`, 190 w `shortcut.txt`, 795 w `export_units.txt`, 4 w `export_ancillaries.txt`, 2 w `export_buildings.txt` i 146 w `rebel_faction_descr.txt`. Ta liczba obejmuje także rozpoczęte obszary i uwzględnia sytuacje, w których ten sam napis ma klucze w kilku plikach lub wariantach platformowych.

### Rome (gra podstawowa)

#### Menu, ustawienia i wspólne okna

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
| Potwierdzenie wyjścia | 11 | 11 | Potwierdzenie zakończenia gry, przyciski i opcja ponownego otwarcia okna startowego, wraz z wariantami platformowymi. |

#### Bitwy i kampania

| Obszar | Opracowane | Sprawdzone w grze | Zakres |
| --- | ---: | ---: | --- |
| Szybka bitwa | 74 | 74 | Etykiety menu, wybór frakcji, poprzednia szybka bitwa i podpowiedź rozpoczęcia bitwy. Pełny zakres w ustalaniu. |
| Bitwa niestandardowa | 456 | 456 | Konfiguracja warunków bitwy, drużyn i armii oraz zapis ustawień. Pełny zakres w ustalaniu. |
| Lokacje bitew niestandardowych | 51 | 51 | 38 nazw w menu i 13 tytułów lokacji w `en.strings`. Tytuły są także w źródłowym `battle_descriptions.txt`. |
| Bitwy historyczne | 38 | 34 | Menu wyboru bitwy i armii, podpowiedzi oraz zidentyfikowane opisy bitew podstawowego Rome. Pełny zakres w ustalaniu. |
| Tytuły i opisy bitew historycznych | 20/20 (100%) | 20/20 (100%) | Tytuł i opis każdego z 10 scenariuszy jednoosobowych podstawowego Rome w `Rome-PL/data/text/battle_descriptions.txt`. |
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
| Krótkie opisy frakcji i ich armii | 47 | 47 | 26 wpisów w `en.strings` i 21 w `expanded_bi.txt`. |
| Nazwy frakcji | 21 | 21 | Nazwy podstawowego Rome w `expanded_bi.txt`, używane m.in. nad komunikatem blokady. |
| Nazwy akcji i kategorii skrótów | 190/190 (100%) | 190/190 (100%) | `shortcut.txt`, 203 wpisy z uwzględnieniem powtórzonych kluczy. |
| Nazwy jednostek | 265/265 (100%) | 265/265 (100%) | Wszystkie klucze nazw jednostek i okrętów z `export_units.txt` |
| Opisy jednostek | 530/530 (100%) | 530/530 (100%) | Wszystkie klucze krótkich i pełnych opisów jednostek oraz okrętów z `export_units.txt`, w tym dwanaście znaczników braku pełnego opisu. Dla 72 kluczy dodano polskie nadpisania Feral w `en.strings`. |
| Budynki i ulepszenia | 1624/1624 (100%) | 1624/1624 (100%) | Naprawa, rozbiórka, awans osady, siedziby zarządców, budynki porządkowe, mury, koszary, budynki kawalerii, strzeleckie i oblężnicze, kuźnie, targi, fora, szlaki karawanowe, porty, gospodarstwa, kopalnie, drogi, kanalizacja, łaźnie, wodociągi, budynki edukacyjne, amfiteatry, teatry, karczmy oraz świątynie Aresa, Hebeleyzisa, Teutatesa, Vahagana, Hefajstosa, Wulkana, Zalmoksisa, Nike, Andrasty, Marsa, Heraklesa, Donara, Demeter, Tanit, Bendis, Ceres, Izydy, Frei, Asklepiosa, Imhotepa, Junony, Brigantii, Artemidy, Abnoby, Zeusa, Baala, Seta, Esusa, Horusa, Saturna, Papaja, Ateny, Jowisza, Armazda, Zaratusztry, Hermesa, Merkurego, Melkarta, Brytanii, Neptuna, Epony, Kolaksaisa, Wodana, Anahit, Bachusa, Dionizosa, Ozyrysa, Afrodyty i Api. Przejrzano wszystkie 3164 klucze z `export_buildings.txt`, w tym 1540 wpisów technicznych zachowanych w oryginale. Tłumaczenia zapisano w `en.strings`. Dwie nazwy przeniesiono do `data/text/export_buildings.txt` i ponownie sprawdzono w grze. |
| Budynki i ulepszenia w Remastered | 3 | 3 | Dodatkowe klucze dotyczące stajni kawalerii i nazwy dużych kopalń. |
| Kwestie dyplomatyczne | 306/306 (100%) | 306/306 (100%) | Po 51 kwestii rzymskich, barbarzyńskich, kartagińskich, greckich, egipskich i wschodnich. Nadpisania kluczy z `diplomacy.txt` są w `en.strings`. Surowy plik zawiera również 102 klucze Hunów i nomadów, przypisane w konfiguracji do Barbarian Invasion. |
| Kwestie dyplomatyczne w Remastered | 13 | 13 | Dodatkowe kwestie Feral używane w podstawowym Rome. |
| Interfejs dyplomacji | 173 | 173 | Teksty ofert, żądań, deklaracji, statusów i podpowiedzi. Pełny zakres w ustalaniu. |
| Regiony i osady kampanii imperialnej | 207/207 (100%) | 207/207 (100%) | Przejrzano wszystkie nazwy z `imperial_campaign_regions_and_settlement_names.txt`. W `en.strings` jest 136 nadpisań. Pozostałe 71 nazw zachowano w oryginale. |

Zapis **x/y** odnosi się do zakresu podanego w danym wierszu. Gdy cały obszar jest nadal inwentaryzowany, w tabeli głównej podajemy dotychczasową liczbę potwierdzonych wpisów. Dalsze prace mają własne liczniki dla wskazanych plików lub rodzin kluczy. Opracowane teksty obejmują tłumaczenia i świadomie zatwierdzone nazwy w oryginale, jeśli wskazano je w zakresie. Wpisy zachowane w oryginale zaliczamy do sprawdzonych bez ponownego testu wyświetlania. Po zmianie tekstu lub sposobu wyświetlania wpis wraca do weryfikacji w grze.

Szczegółowy wykaz pozostałych grup i źródeł znajduje się w sekcji [Co pozostało do przetłumaczenia](#co-pozostało-do-przetłumaczenia).

### Barbarian Invasion

| Obszar | Opracowane | Sprawdzone w grze | Zakres |
| --- | ---: | ---: | --- |
| Dyplomacja Hunów | 51/51 (100%) | 51/51 (100%) | Klucze `DRT_HUN_*` z `diplomacy.txt` |
| Dyplomacja nomadów | 51/51 (100%) | 51/51 (100%) | Klucze `DRT_NOMAD_*` z `diplomacy.txt` |
| Kwestie dyplomatyczne w Remastered | 2/2 (100%) | 2/2 (100%) | Po jednej zidentyfikowanej dodatkowej kwestii Feral dla Hunów i nomadów. |

Kwestie zapisano w `en.strings`. Przygotowano tłumaczenia raportów Hunów i nomadów (257 wpisów) oraz wydarzeń o cesarstwie, frakcjach i hordach (101 wpisów). Są odłożone do opracowania Barbarian Invasion. W dodatku klucz `hun_hording` jest współdzielony przez tytuł i opis nadejścia Hunów. Pozostałe grupy dla tego dodatku podano w [kolejce dla Barbarian Invasion i Alexander](#kolejka-dla-barbarian-invasion-i-alexander).

### Co pozostało do przetłumaczenia

Zakres obejmuje tekst widoczny dla gracza w angielskiej wersji Steam na Windows. Porównanie wykonano na kompilacji `8081527`, osobno dla Rome, Barbarian Invasion i Alexander. Kolejka obejmuje też nazwy własne, które trzeba przejrzeć i świadomie zatwierdzić.

#### Rome — dalsze prace

Najpierw domykamy interfejs podstawowego Rome. Podpowiedzi oraz klucze menu i wspólnych okien podstawki są opracowane. Następny jest interfejs kampanii, zaczynając od strat.txt, a potem pozostałe aktywne warianty Steam i Remastered. Samouczki są w kolejce po interfejsie.

Liczniki poniżej obejmują wskazane pliki lub rodziny kluczy. Opracowane wpisy obejmują polskie teksty przypisane do danej puli oraz nazwy świadomie zachowane w oryginale. Liczba sprawdzonych obejmuje wpisy przypisane do udokumentowanych testów. Testy, których nie przypisano do wpisów w konkretnym pliku, są zapisane w tabeli głównej. Wiersze mogą obejmować wpisy do potwierdzenia w Steam i nie są doliczane drugi raz do podsumowania gry.

| Obszar | Opracowane | Sprawdzone w grze | Zakres |
| --- | ---: | ---: | --- |
| Klasyczne ustawienia grafiki | 104/104 (100%) | 104/104 (100%) | Przeliczono klucze rodzin bezpośrednio w plikach Steam. Uzupełniono 71 brakujących etykiet i komunikatów rodzin UI_VIDEO, ST_VIDEO, ST_GFX i ST_SCREEN. Potwierdzono w grze całą partię uzupełnień. |
| Menu gry wieloosobowej i komunikaty sieciowe | 324/324 (100%) | 324/324 (100%) | 272 unikalne klucze z rodzin menu Steam i Feral oraz 57 dodatkowych okien i podpowiedzi. Pięć oznaczeń, m.in. MB i nazwy gier, zachowano poza licznikiem tłumaczeń. |
| Interfejs kampanii i dyplomacji | 890/3277 (27%) | 834/3277 (25%) | Klucze z strat.txt, expanded.txt i expanded_bi.txt. Przypisane testy obejmują m.in. ekrany kampanii, dyplomacji, finansów i handlu, obsługę agentów, armii i flot, mapę, Senat, raporty, przygotowanie do bitwy, podsumowanie frakcji, drzewo genealogiczne, misje Senatu, zarządzanie osadami i rekrutację, zakończenie kampanii, komunikaty o niepokojach i klęskach, religię i wydarzenia historyczne. |
| Interfejs bitwy | 440/440 (100%) | 440/440 (100%) | Klucze z battle.txt i building_battle.txt. Przypisane testy obejmują rozstawianie, rozkazy, posiłki, odwrót, zakończenie bitwy, stany oddziałów i zdolności specjalne oraz wcześniejsze wpisy kart i typów jednostek. Opracowano wszystkie 292 wpisy z battle.txt i 148 nazw z building_battle.txt, w tym cztery zatwierdzone w oryginale. |
| Podpowiedzi sterowania i interfejsu | 237/237 (100%) | 237/237 (100%) | Klucze podstawowego Rome z cursor_action_tooltips.txt i tooltips.txt. Cztery podpowiedzi hord należą do Barbarian Invasion. Podpowiedź rozpoczęcia rokowań sprawdzono wcześniej w grupie dyplomacji. Dodatkowy wariant Windows jest ujęty w grupie ograniczeń walki i odwrotu. |
| Wydarzenia kampanii | 1096/1575 (69,6%) | 1091/1575 (69,3%) | Mianownik obejmuje wszystkie wpisy w tabelach współdzielonych. Opracowany zakres podstawowego Rome obejmuje nowe tłumaczenia i tytuły zachowane w oryginale. W inwentaryzacji wyodrębniono 358 tekstów Barbarian Invasion i 121 wpisów technicznych. |
| Cechy postaci | 1944/1944 (100%) | 1944/1944 (100%) | Nazwy poziomów, opisy i efekty z export_vnvs.txt. |
| Cechy kupców w Remastered | 203/203 (100%) | 203/203 (100%) | Klucze Feral przypisane do 45 rodzin cech kupców. Zakres obejmuje talent handlowy, bezpieczeństwo, rywalizację i gildie, monopole, prawo, upodobania, sieci handlowe oraz wpływ kultów na handel. |
| Świta i przedmioty | 756/756 (100%) | 756/756 (100%) | Nazwy, opisy i efekty z export_ancillaries.txt. Dwie nazwy i dwa opisy rozdzielono od kluczy budynków w natywnych tabelach. |
| Świta i przedmioty w Remastered | 75/75 (100%) | 75/75 (100%) | Dodatkowe klucze Feral przypisane do podstawowego Rome, w tym nagrody regionalne, wpisy kupieckie i wariant poety dla Windows. |
| Imiona i przydomki | 3223/3223 (100%) | 2608/3223 (80,9%) | Opracowano wszystkie klucze z names.txt i names_feral.txt, w tym formy zachowane w oryginale i techniczny klucz women. |
| Tytuły i opisy kampanii | 26/33 (79%) | 26/33 (79%) | Klucze z campaign_descriptions.txt. Obejmuje Synów Marsa i wpisy Caesar in Gaul do sprawdzenia. |
| Tytuły i opisy scenariuszy bitewnych | 36/65 (55%) | 20/65 (31%) | Klucze z battle_descriptions.txt. Testy obejmują tytuł i opis każdego z 10 potwierdzonych scenariuszy jednoosobowych. |
| Regiony i osady samouczka Synowie Marsa | 8/25 (32%) | 0/25 (0%) | Nazwy w tabeli sons_of_mars_regions_and_settlement_names.txt. |
| Tabele map Scipio i Caesar in Gaul | 37/230 (16%) | 0/230 (0%) | Wpisy dwóch map pomocniczych. Sprawdzić, czy są używane w dostępnych scenariuszach. |
| Klimat, punkty orientacyjne i zasoby | 18/96 (19%) | 18/96 (19%) | Nazwy z climates.txt, landmarks.txt i resources.txt. |
| Frakcje buntowników | 146/146 (100%) | 146/146 (100%) | Nazwy ludów i lokalnych buntowników, powstań, bandytów i piratów z rebel_faction_descr.txt. |
| Porady kampanii i bitew | 2273/2273 (100%) | 2273/2273 (100%) | Wpisy klasycznych doradców z export_advice.txt. Przetłumaczono wszystkie klucze z tej tabeli. Dodatkowe warianty Remastered, w tym 11 końcowych wariantów Windows, ujęto w licznikach grup. Samouczek klasyczny jest w kolejce po interfejsie. |
| Samouczek klasyczny | 0/619 (0%) | 0/619 (0%) | Klucze z export_prologue.txt. |
| Samouczek Remastered | 0/480 (0%) | 0/480 (0%) | Rodzina RemasteredTutorial w Rome.InGame, w tym odmiany Windows. Identyfikatory z export_prologue_feral.txt odsyłają do tej rodziny. |
| Napisy do filmów, bitew i przemów | 0/1909 (0%) | 0/1909 (0%) | Cztery klasyczne tabele napisów, obejmujące m.in. wprowadzenia frakcji i przemowy generałów. |
| Cytaty | 304/304 (100%) | 304/304 (100%) | Obie serie cytatów, przekładów i podpisów z quotes.txt, z uwzględnieniem dziewięciu wariantów Feral. Siedemnaście podpisów zachowano w oryginale i zaliczono jako sprawdzone. |
| Edytor bitew | 0/245 (0%) | 0/245 (0%) | Klucze z battle_ed.txt. Potwierdzić dostępność edytora na Steam. |
| Format daty i czasu | 0/2 (0%) | 0/2 (0%) | Dwa formaty w data/text/date_format.txt. Sprawdzić użycie względem formatu daty bitew. |
| Nagłówki przewijanej listy twórców | 0/69 (0%) | 0/69 (0%) | Wiersze nagłówków w data/credits.txt. Sprawdzić, którą listę wyświetla wersja Steam. |

<details>
<summary>Inwentaryzacja kluczy w plikach Rome</summary>

W 43 angielskich plikach z `data/text` jest **23 895 poprawnych kluczy liczonych osobno w każdym pliku**. Dla **14 076** znaleziono ten sam klucz w odpowiadającym pliku moda lub bezpośrednie nadpisanie `Rome.Override.<klucz>` w `en.strings`. Pozostałe **9 819** kluczy ujęto w kolumnie **Bez bezpośredniego pokrycia**. Kolumna obejmuje również wpisy techniczne, aliasy, nazwy już zatwierdzone i teksty dostępne pod innymi kluczami Feral. Procent całego spolszczenia będzie można ustalić po sprawdzeniu tych przypadków w grze.

| Grupa | Klucze | Bez bezpośredniego pokrycia | Zakres pozostałych prac |
| --- | ---: | ---: | --- |
| Menu, ustawienia i wspólne okna | 1432 | 21 | `menu_english_stm.txt`, `shared.txt`. Opracowano 1430/1430 kluczy podstawki. 19 etykiet zatwierdzono w oryginale i pozostawiono bez nadpisania. Klucze `UI_NEW_GAME_BARBI_CAMPAIGN` oraz `UI_NEW_GAME_BARBI_CAMPAIGN_INFO` dotyczą kampanii Barbarian Invasion. |
| Interfejs kampanii i dyplomacji | 3277 | 2387 | `strat.txt`, `expanded.txt`, `expanded_bi.txt`. Równoległe epilogi frakcji z Barbarian Invasion wymagają osobnego opracowania. Osobnego przeglądu wymagają dalsze warianty zarządzania kampanią, komunikaty, porady powiązane z ekranami i klucze techniczne. `expanded_bi.txt` występuje również w podstawowym Rome. |
| Interfejs bitwy | 440 | 4 | `battle.txt`, `building_battle.txt`. Rozstawienie i rozkazy, formacje, posiłki, oblężenia, pauza, wynik i statystyki bitwy oraz etykiety obiektów na mapie. Wszystkie cztery nazwy obiektów bez nadpisania zatwierdzono w oryginale. |
| Podpowiedzi sterowania i interfejsu | 241 | 4 | `cursor_action_tooltips.txt`, `tooltips.txt`. Podstawowe Rome ma pełne pokrycie. Cztery pozostałe klucze dotyczą hord Barbarian Invasion. |
| Wydarzenia kampanii | 1575 | 484 | `event_strings.txt`, `event_titles.txt`, `historic_events.txt`, `major_events.txt`. Z 778 przejrzanych pozycji dodano 294 nadpisań dla podstawowego Rome i zachowano pięć łacińskich nazw. Pozostałe 358 pozycji przypisano do Barbarian Invasion, a 121 oznaczono jako techniczne. |
| Cechy postaci | 1944 | 0 | `export_vnvs.txt`. Przetłumaczono całą tabelę. Cechy kupców mają osobny licznik Remastered. Kolejny obszar to świta i przedmioty. |
| Świta i przedmioty | 756 | 0 | `export_ancillaries.txt`. Przetłumaczono całą tabelę. Sprawdzono w grze świtę szkutnika i inżyniera oblężniczego oraz odpowiadające im budynki. Kolejny obszar to imiona i przydomki. |
| Imiona i przydomki | 3223 | 1896 | `names.txt`, `names_feral.txt`. Opracowano wszystkie wpisy. Liczba kluczy bez bezpośredniego pokrycia obejmuje formy zachowane w oryginale i techniczny klucz `women`. Kolejny obszar to frakcje buntowników. |
| Tytuły i opisy kampanii | 33 | 7 | `campaign_descriptions.txt`. Tytuł kampanii imperialnej, tytuł i opis rodu Julii w samouczku Synowie Marsa oraz wpisy Caesar in Gaul do potwierdzenia w grze. |
| Tytuły i opisy scenariuszy bitewnych | 65 | 29 | `battle_descriptions.txt`. Przypisać pozostałe wpisy do dostępnych wariantów bitew i samouczka, w tym warianty `Battle_Tutorial_*` i `BATTLE_TUTORIAL_*`. Dziesięć sprawdzonych scenariuszy jednoosobowych jest ujętych w tabeli postępu. |
| Regiony i osady kampanii oraz samouczka | 232 | 88 | `imperial_campaign_regions_and_settlement_names.txt` i `sons_of_mars_regions_and_settlement_names.txt`. W kampanii imperialnej 71 nazw już zatwierdzono w oryginale. Do przejrzenia jest 17 pozostałych nazw z tabeli Synów Marsa. |
| Tabele innych map | 230 | 193 | `scipio_campaign_regions_and_settlement_names.txt` i `caesar_in_gaul_wip_5_regions_and_settlement_names.txt`. Przed tłumaczeniem ustalić, czy dostępne scenariusze korzystają z tych tabel. Część kluczy pokrywa się z kampanią imperialną. |
| Klimat, punkty orientacyjne i zasoby | 96 | 78 | `climates.txt`, `landmarks.txt`, `resources.txt`. Nazwy terenu, miejsc, towarów handlowych i surowców. |
| Frakcje buntowników | 146 | 0 | `rebel_faction_descr.txt`. Cała tabela jest przetłumaczona. Kolejny obszar to cytaty. |
| Doradcy | 2273 | 0 | `export_advice.txt` jest w całości pokryty tłumaczeniem. Angielski `export_advice_feral.txt` jest pusty. Klasyczne porady i opracowane dodatkowe warianty Windows sprawdzono w grze. |
| Samouczek kampanii i bitew | 917 | 917 | `export_prologue.txt` (619), `export_prologue_feral.txt` (298) i `Rome.InGame.RemasteredTutorial*`. W pliku Feral 291 kluczy ma odpowiednik w `Rome.InGame`, gdzie znajduje się tekst. Pominąć dodatkowy błędny znacznik z podwójnym otwarciem klamry przy `RemasteredTutorial188_DiplomacyHeader`. |
| Napisy do filmów, bitew i przemów | 1909 | 1909 | `factionintrosubtitles.txt` (180), `historic_battles_subtitles.txt` (306), `battle_event_subtitles.txt` (656), `prebattle_speeches_subtitles.txt` (767). Sprawdzić podpięcie kluczy i synchronizację z filmem oraz wypowiedzią. |
| Cytaty | 304 | 17 | `quotes.txt`. Opracowano całą tabelę. Wszystkie klucze bez bezpośredniego nadpisania zachowano w oryginale. Kolejny obszar to porady kampanii i bitew. |
| Edytor bitew | 245 | 245 | `battle_ed.txt` i okna edytora w menu. Pliki występują w instalacji Steam. Dostępność edytora dla gracza i jego miejsce w zakresie projektu wymagają potwierdzenia. |
| Klasyczne kwestie dyplomatyczne | 408 | 0 | `diplomacy.txt`. Pokrycie obejmuje 306 kwestii Rome i 102 kwestie Hunów i nomadów przypisane do BI. |
| Jednostki, budynki i skróty | 4149 | 1540 | `export_units.txt`, `export_buildings.txt`, `shortcut.txt`. Wszystkie 1540 kluczy bez bezpośredniego pokrycia to przejrzane wpisy techniczne budynków zachowane w oryginale. |

Wpisy z `date_format.txt` i `credits.txt` w `data/text` nie mają kluczy w klamrach i są poza liczbami w tabeli. Sprawdzić format daty i czasu oraz nagłówek i tekst przewijanej listy twórców w `data/credits.txt`. W zestawieniu tabel uwzględniono menu Steam (`menu_english_stm.txt`). Pominięto pliki innych języków, `menu_english.txt`, archiwalną tabelę `old_imperial_*` i ustawienia przypisań z `descr_shortcuts.txt`.

</details>

#### Feral, launcher i pomoc w grze

| Obszar | Opracowane | Sprawdzone w grze | Zakres |
| --- | ---: | ---: | --- |
| Wskazówki na ekranach wczytywania | 0/64 (0%) | 0/64 (0%) | Klucze wspólne i Windows z Rome.LoadingTips. |
| Nakładki pomocy | 1/503 (0,2%) | 1/503 (0,2%) | Klucze wspólne i Windows z Rome.Annotations. |
| Pomoc i pierwsze użycie | 153/487 (31%) | 153/487 (31%) | Rodziny BattleManual, CampaignManual, HelpSheet, CribSheet, FirstTime i First_Time w Rome.InGame. |
| Launcher i wybór dodatku | 1/39 (3%) | 1/39 (3%) | Klucze wspólne i Windows z Rome.Startup i Rome.DLC. Wspólne teksty Warsztatu i menedżera modów z Localizable.strings wymagają przypisania do aktywnych ekranów Steam. |
| Instrukcja HTML | 0/136 (0%) | 0/136 (0%) | Licznik stron instrukcji z instalacji gry, w tym rozdziałów obu dodatków. Sprawdzić, czy gra otwiera kopię dostarczoną przez mod. |

<details>
<summary>Inwentaryzacja kluczy Feral</summary>

Poniższe liczby dotyczą `en.lproj/Localizable_Game.strings` i obejmują klucze wspólne oraz jawne warianty `WIN`. Pominięto przedrostki innych platform i sklepów. Część wspólnych kluczy dotyczy dodatków lub funkcji, których dostępność na Steam wymaga potwierdzenia. Klucze z `Rome.Override` mogą mieć odpowiednik w `data/text`, dlatego tych liczb nie sumujemy z tabelą Rome.

| Grupa kluczy Feral | Klucze | Bez tego samego klucza w modzie | Co sprawdzić i dokończyć |
| --- | ---: | ---: | --- |
| `Rome.InGame` | 3656 | 1852 | Gra wieloosobowa i sieciowa (dołączanie, lobby, czat, filtry, gotowość, utrata połączenia, turnieje), zapisy i powtórki, pauza, komunikaty zwycięstwa i porażki, handel i kupcy, panele kampanii, ustawienia, samouczek i pierwsze uruchomienia ekranów. |
| `Rome.Override` | 2551 | 555 | Zmiany Feral w tekstach klasycznych, w tym porady i samouczek, wydarzenia, cechy, interfejs i kwestie zależne od platformy. Porównać wartość z angielskim `data/text` i sprawdzić, który wariant wyświetla gra. |
| `Rome.Annotations` | 503 | 502 | Opisy punktów w nakładkach pomocy do mapy, bitew, osad, jednostek, agentów i dyplomacji. Sprawdzić dostępność podpowiedzi sterowania na PC. |
| `Rome.LoadingTips` | 64 | 64 | Wskazówki na ekranach wczytywania kampanii i bitew, z wariantami Windows. |
| `Rome.Startup` | 35 | 34 | Wybór gry i dodatku, opcje startowe, błędy i ostrzeżenia, wybór moda, konflikt modów i publikacja w Warsztacie. |

- **Launcher i Warsztat Steam.** Sprawdzić także `Rome.DLC`, ekran pomocy i pomniejsze grupy Feral oraz wspólne `Localizable.strings`. Ten ostatni ma 2016 kluczy. Dotyczą m.in. opcji uruchamiania, Mod Managera, przycisków, komunikatów, nazw klawiszy, sieci i ostrzeżeń sprzętowych. Widoki `FeralUI/GamePGOW` odwołują się do tych tabel. W `Game.strings` są wpisy `CriticalFiles` wymagające sprawdzenia w scenariuszach błędów.
- **Pomoc wyświetlana w grze.** Przejrzeć `BattleManual_*`, `CampaignManual_*`, `HelpSheet_*`, `CribSheet_*`, komunikaty pierwszego użycia i podpisy filmów instruktażowych. Sprawdzić też napisy lub etykiety w samych materiałach z `data/fmv/tutorial`. Źródła i czasy napisów do filmów można prześledzić w `descr_subtitles.txt`, plikach `*_lookup.txt` i `text/fmv_timings`.
- **Osobna instrukcja HTML.** Instalacja zawiera **136 stron** w `Data/manual/en`, w tym rozdziały obu dodatków. `index.html` wczytuje `json-blob.js`, który zawiera treść stron HTML w zakodowanych danych. Treść da się przetłumaczyć. Przed włączeniem instrukcji do paczki trzeba sprawdzić, czy gra i launcher mogą otworzyć kopię dostarczoną przez mod. Katalogu `manual/` nie ma w bazowym `Data/filelist.json`.
- **Weryfikacja w grze.** Dla tekstów obecnych pod kilkoma kluczami sprawdzić źródło, platformę i ekran, który je wykorzystuje. Dla tekstów widocznych wyłącznie w filmach, grafikach lub danych scenariusza zapisać ścieżkę do zasobu oraz sprawdzić możliwość nadpisania z moda.

</details>

#### Kolejka dla Barbarian Invasion i Alexander

Liczby obejmują wpisy nowe lub zmienione względem angielskich tabel Rome. Wspólne teksty i osobne wpisy Feral wymagają sprawdzenia w dodatkach. Zakończona dyplomacja BI jest w tabeli postępu dodatku.

| Obszar | Opracowane | Sprawdzone w grze | Zakres |
| --- | ---: | ---: | --- |
| Kampania i mapa BI | 0/287 (0%) | 0/287 (0%) | Opisy kampanii i frakcji, regiony i osady oraz zmienione opisy buntowników. |
| Jednostki, budynki i postacie BI | 0/3581 (0%) | 0/3581 (0%) | Nazwy i opisy jednostek i budynków, imiona, cechy oraz świta. |
| Doradcy i zmiany w interfejsie BI | 0/739 (0%) | 0/739 (0%) | Porady i różnice w menu Steam i tabeli interfejsu kampanii. |
| Bitwy historyczne i ich napisy BI | 0/36 (0%) | 0/36 (0%) | Opisy scenariuszy i napisy, w tym Badon Hill i Châlons. |
| Kampania i mapa Alexander | 0/315 (0%) | 0/315 (0%) | Wybór kampanii, regiony i osady, buntownicy i wydarzenia. Potwierdzić użycie mapy battlefields. |
| Bitwy i turnieje Alexander | 0/74 (0%) | 0/74 (0%) | Scenariusze jednoosobowe i wieloosobowe oraz turnieje Zeusa, Aresa i Królów. |
| Jednostki, budynki i postacie Alexander | 0/332 (0%) | 0/332 (0%) | Nazwy i opisy jednostek i budynków, imiona, cechy i świta. |
| Porady, napisy, cytaty i interfejs Alexander | 0/828 (0%) | 0/828 (0%) | Doradcy, napisy do kampanii i bitew historycznych, cytaty oraz zmiany w menu, kampanii i wspólnych oknach. |

<details>
<summary>Porównanie kluczy w dodatkach i w Rome</summary>

Dodatki mają własne katalogi `Data/bi/data/text` i `Data/alexander/data/text`. Poniższe liczby obejmują angielskie tabele, z menu Steam i po pominięciu plików innych języków oraz danych przypisań skrótów. Porównanie sprawdza klucz i angielską treść w tabeli o tej samej nazwie w podstawowym Rome. Wspólne treści można ponownie wykorzystać po sprawdzeniu, czy dodatek wczytuje polską wartość w tym samym kontekście.

| Dodatek | Klucze w tabelach | Ten sam klucz i tekst w Rome | Własne lub zmienione względem Rome |
| --- | ---: | ---: | ---: |
| Barbarian Invasion | 17 128 | 12 485 | 4643 |
| Alexander | 19 815 | 18 266 | 1549 |

**Barbarian Invasion**

- Kampania i mapa. Przejrzeć 35 wpisów opisów kampanii i frakcji, 189 nazw regionów i osad oraz różnice w opisach buntowników. Uzupełnić opisy frakcji i zasady hordy, lojalności oraz niepokojów religijnych, w tym wpisy `Rome.BI_Override`.
- Jednostki, budynki i postacie. Przejrzeć 571 nowych lub zmienionych wpisów jednostek, 1701 budynków, 546 imion, 440 wpisów cech i 323 świty. W tabeli budynków występują wpisy techniczne.
- Doradcy, wydarzenia i interfejs. Przejrzeć 735 nowych lub zmienionych wpisów doradców, teksty o frakcjach BI we wspólnych tabelach wydarzeń i wyników oraz różnice w menu i kampanii. Sprawdzić działanie 104 opracowanych kwestii dyplomatycznych w paczce uruchamianej jako BI.
- Bitwy i multimedia. Przejrzeć `battle_descriptions.txt` (6 wpisów, w tym Badon Hill i Châlons), `historic_battles_subtitles.txt` (31) oraz użycie wspólnych napisów, cytatów, pomocy i listy twórców.

**Alexander**

- Kampania i mapa. Przejrzeć 3 wyróżniające się wpisy kampanii Aleksandra, 63 nazwy w tabeli jego kampanii i 207 w tabeli `battlefields_regions_and_settlement_names.txt`. Potwierdzić użycie mapy `battlefields`. Przejrzeć zmienione opisy buntowników, wydarzenia i ustawienia kampanii.
- Bitwy i turnieje. Przejrzeć 56 tytułów i opisów scenariuszy, w tym warianty wieloosobowe, oraz 18 wpisów turniejów Zeusa, Aresa i Królów.
- Jednostki, budynki i postacie. Przejrzeć 199 nowych lub zmienionych wpisów jednostek, 55 budynków, 60 imion, 16 wpisów cech, 2 świty i 16 porad.
- Napisy, cytaty i interfejs. Przejrzeć 20 wpisów napisów kampanii, 130 nowych lub zmienionych wpisów napisów bitew historycznych, 218 cytatów z własnej tabeli i `Rome.Alex_Override`. Porównać zmiany w `menu_english_stm.txt`, `expanded*.txt`, `shared.txt` i `strat.txt`. Sprawdzić listę twórców dodatku.

</details>

Dla obu dodatków trzeba sprawdzić wspólny launcher, wybór kampanii, wpisy Feral bez jawnego oznaczenia dodatku i działanie nadpisań w osobnej paczce testowej. Obecna paczka w `Rome-PL/modinfo.json` deklaruje obsługę podstawowego Rome.

## 📦 Instalacja

### Test lokalny na Windows

1. Skopiuj cały folder [`Rome-PL`](Rome-PL) do `%LOCALAPPDATA%\Feral Interactive\Total War ROME REMASTERED\Mods\My Mods\`. Plik `modinfo.json` powinien być bezpośrednio w folderze `My Mods\Rome-PL`.
2. Uruchom grę przez Steam. W oknie startowym otwórz **Mod Manager**, wybierz **ROME REMASTERED - Spolszczenie** i włącz mod. Do wygenerowania manifestu (`filelist.json`) użyj przycisku **Regenerate Manifest**. Powtórz ten krok po zmianie plików moda.
3. Uruchom podstawowe **Rome** z angielskim językiem gry. W menu głównym przycisk **Load Game** powinien wyświetlać **Wczytaj grę**.

## 🤝 Współpraca

Projekt jest otwarty na zgłaszanie błędów, sugestii tłumaczeń oraz propozycji ulepszeń.
