/* Polski interfejs. Nazwy zadań, przedmiotów, map, wyjść itp. pochodzą z tłumaczenia tarkov.dev (jak w grze).
   Teksty interfejsu przetłumaczył autor z pomocą tłumaczenia maszynowego — jeśli coś brzmi nienaturalnie, daj znać przez „Opinia”.
   Gdy brakuje tekstu, pokazywany jest angielski. */
(function(){
  // liczba mnoga: 1 zadanie / 2 zadania / 5 zadań
  const pl = (n, one, few, many) => { n = Math.abs(n); if(n === 1) return one; const d = n % 10, h = n % 100; return (d >= 2 && d <= 4 && !(h >= 12 && h <= 14)) ? few : many; };
  window.__STR_PL__ = {
  appTitle:"Tarkov — Mapa zadań",
  refresh:"Odśwież dane", traderAll:"▼ Handlarz (wszyscy)", mapAll:"▼ Mapa (wszystkie)",
  followCurrentMap:"[Zgodnie z bieżącą mapą]", searchPlaceholder:"Szukaj nazwy zadania…",
  clearSel:"Wyczyść wybór", kappaOnly:"Tylko Kappa ★", lvLabel:"Poz.", showDone:"Pokaż ukończone",
  supportLink:"☕ Wesprzyj narzędzie na Ko-fi", supportBtn:"☕ Wesprzyj",
  supportBtnTitle:"Dzięki, że korzystasz! Narzędzie zawsze będzie darmowe. Jeśli oszczędza ci czas, napiwek na Ko-fi bardzo pomaga — całkowicie dobrowolnie.",
  supportBtnSub:"Dzięki za korzystanie! (dobrowolnie)",
  layersSection:"Warstwy / udostępnianie", optTransit:"Tranzyt (między mapami)",
  hintExitBelow:"※ Wyjścia wybierasz wyżej, w sekcji „Wyjścia”", optHazard:"Strefy zagrożenia", optLock:"Zamknięte drzwi",
  optSwitch:"Przełączniki", optBoss:"Bossowie", optSpawn:"Spawny", optIcons:"Ikony",
  optLoot:"Miejsca z łupem", loot_safe:"Sejfy", loot_pc:"Komputery", loot_jacket:"Kurtki", loot_weapon:"Skrzynie z bronią i amunicją", loot_med:"Medyczne", loot_stash:"Skrytki", loot_tool:"Skrzynki narzędziowe", loot_cash:"Kasy", loot_body:"Ciała", loot_other:"Torby, skrzynie i inne", lootHint:"Widoczne jako kolorowe kropki. Kliknij kropkę, aby zobaczyć pojemnik (dane: tarkov.dev; zawartość zmienia się w każdym rajdzie).",
  optRoute:"Numeracja trasy (①②③…)", shareCreateBtn:"Utwórz link", shareLoadBtn:"Wczytaj kod",
  exitSection:"Wyjścia", hintFactionSelect:"Wybierz, kim wchodzisz do tego rajdu", showAll:"Pokaż wszystkie", hideAll:"Ukryj wszystkie",
  exitHint:(shown,total)=>`Pokazano ${shown} / ${total} wyjść`, noExitData:"Brak danych o wyjściach dla tej mapy",
  brightHead:"Jasność / kontrast", brightToggleTitle:"Otwórz / zamknij (zminimalizuj)",
  brightness:"Jasność", brightnessTitle:"Jasność mapy", contrast:"Kontrast", contrastTitle:"Kontrast mapy",
  reset:"Reset", raidStart:"Start rajdu",
  guideTitle:"Pierwszy raz tutaj?",
  guideStep1:"W prawej kolumnie <b>„Wybierz zadania”</b> filtruj według handlarza lub mapy i zaznacz zadania, które robisz w tym rajdzie. Pojawią się po lewej w „Wybrane” z oznaczeniami A / B / C… takimi jak pinezki na mapie.",
  guideStep2:"Mapy przełączasz kartami u góry. Najedź na pinezkę, aby zobaczyć nazwę zadania.",
  guideStep3:"W sekcji <b>Wyjścia</b> po lewej wybierz, kim wchodzisz (PMC/Scav), i zaznacz wyjścia, których użyjesz → tylko one będą na mapie (zielone=PMC / niebieskie=Scav / pomarańczowe=wspólne).",
  guideStep4:"Przenieś to okno na drugi monitor i naciśnij <b>F11</b> (pełny ekran) — tak czyta się najwygodniej.",
  guideStep5:"Po wipe'ie lub dodaniu nowych zadań naciśnij <b>Odśwież dane</b> w prawej kolumnie.",
  guideStep6:"Twój postęp (wybrane i ukończone zadania, poziom itd.) <b>zapisuje się automatycznie w tej przeglądarce</b>. Przed przejściem na inny komputer lub czyszczeniem danych przeglądarki zapisz go przyciskiem <b>Eksportuj kopię</b> w „Ustawieniach” po lewej.",
  guideM1:"Otwórz <b>☰ Menu</b> (prawy górny róg), przewiń do <b>„Wybierz zadania”</b>, filtruj według handlarza lub mapy i zaznacz zadania na ten rajd.",
  guideM2:"Stuknij poza menu (ciemny obszar), aby wrócić do mapy — zadania pojawią się jako pinezki. Stuknij pinezkę, aby zobaczyć nazwę zadania.",
  guideM3:"Przesuwaj karty u góry, aby zmienić mapę. Wyjścia, których użyjesz, wybierzesz w sekcji <b>Wyjścia</b> w menu.",
  guideM4:"Twój postęp (wybrane i ukończone zadania itd.) <b>zapisuje się automatycznie w tej przeglądarce</b>.",
  taskListLink:"📋 Lista wszystkich zadań (po angielsku)", featLink:"💡 Funkcje (po angielsku)", taskLinkMissing:"Tego zadania nie ma w danych bieżącego trybu (spróbuj przełączyć PvP / PvE).",
  guideStart:"Zaczynamy", loadingInitial:"Wczytywanie danych…",
  multipleOrNone:"Kilka / brak", doneBadge:"✓ ukończone (ty)", markDoneTitle:"Oznacz jako ukończone",
  searchPrefix:mn=>`Szukaj: ${mn}`, searchResults:"Wyniki wyszukiwania", noMatch:"Brak wyników", selectedHeader:"Wybrane",
  filterHint:"Filtruj według „Handlarza” lub „Mapy” powyżej, aby zobaczyć zadania alfabetycznie. Możesz też od razu wyszukać nazwę zadania.",
  availableNow:"▶ Dostępne teraz", noQuestsToShow:"Brak zadań do pokazania (sprawdź filtry)",
  labelSep:" / ",
  selCount:n=>`Wybrano ${n} ${pl(n,"zadanie","zadania","zadań")}`,
  progressDone:(dn,total)=>`Ukończone <b>${dn}</b>/${total}`,
  progressKappa:(kapDn,kapAll)=>` ・ Wymagane do Kappy <b>${kapDn}</b>/${kapAll}`,
  progressLK:(lkDn,lkAll)=>` ・ Lightkeeper <b>${lkDn}</b>/${lkAll}`,
  unknownName:"(nieznane)", kindPMC:"PMC", kindScav:"Scav", kindShared:"Wspólne", sharedGlyph:"W",
  kindCoop:"Co-op (wymagani obaj)", coopListNote:"🟠 „Co-op” = działa tylko, gdy obecni są PMC i Scav",
  floorNote:floor=>`※ To wyjście jest na piętrze ${floor} (innym niż oglądane teraz)`,
  extractPopup:(name,kind,fac)=>`<b>Wyjście: ${name}</b><br>Typ: ${kind} (ten rajd: ${fac==="scav"?"Scav":"PMC"})`,
  transitLabel:"Tranzyt", transitPopup:desc=>`<b>Tranzyt</b><br>${desc}`,
  hazardSniper:"Pole ostrzału snajpera-scava", hazardMinefield:"Pole minowe", hazardOther:"Strefa zagrożenia",
  dangerousAreaPopup:label=>`<b>${label}</b><br><span style="color:#888">Ten obszar jest niebezpieczny</span>`,
  lockedDoor:"Zamknięte drzwi", lockType:"Typ", needsPower:"※ Wymaga zasilania", lockGlyph:"Z", routeLabel:"Trasa", routeFloorGo:f=>`Pokaż: ${f}`, routeNeed2:"Numery pojawią się, gdy na tej mapie będą co najmniej 2 znaczniki (liczą się też znaczniki z innych pięter).", floorLabel:"Piętro:",
  lockPopup:(type,power)=>`<b>Zamknięte drzwi</b><br>Typ: ${type}${power?"<br>※ Wymaga zasilania":""}`,
  switchLabel:"Przełącznik", switchPopup:name=>`<b>Przełącznik</b><br><span style="color:#555">${name}</span>`,
  spawnChanceApprox:pct=>`Szansa na spawn ~${pct}%`,
  spawnPoint:"Punkt spawnu", sideOther:s=>s,
  optionalTag:" (opcjonalne)", conditionsLabel:"Warunki: ",
  noCoordHeader:"Brak współrzędnych na tej mapie (zobacz Wiki)",
  noQuestSelected:"Nie wybrano zadań",
  legendSniper:"Pole ostrzału snajpera", legendMinefield:"Pole minowe", legendOtherHazard:"Inne zagrożenie",
  legendLockedDoor:"Zamknięte drzwi", legendSwitch:"Przełącznik", legendBoss:"Spawn bossa",
  legendPmcSpawn:"Spawn PMC", legendScavSpawn:"Spawn Scava", legendRoute:"— — Trasa (kolejność numerów)",
  legendToggle:open=>`Legenda ${open?"▲":"▼"}`,
  legendExitLine:fac=>`Wyjścia (ten rajd: <b>${fac==="scav"?"Scav":"PMC"}</b>): <span class="dot" style="background:var(--ok)"></span>PMC&nbsp; <span class="dot" style="background:var(--scav)"></span>Scav&nbsp; <span class="dot" style="background:var(--shared)"></span>Co-op (wymagani obaj) — widać tylko wyjścia zaznaczone w „Wyjściach”. Oznaczenie piętra = wyjście jest na innym piętrze`,
  legendMarkerLine:'<span class="dot" style="background:#888"></span>Kółko=cel zadania (litera A/B..)　📌=twoja notatka (dodaj prawym przyciskiem; kliknij pinezkę, by edytować/usunąć)',
  legendHazardLine:"Przerywany obrys=strefa zagrożenia. Wejście jest niebezpieczne",
  legendColorLine:"Kolory mapy (z tarkov.dev): ciemnoszary=wnętrza / kreskowanie=schody・rampy / jasnoniebieski=woda / przerywana linia=granica mapy",
  legendLhTitle:"Symbole mapy (grafika re3mr.com)",
  legendLhAiScav:"Spawn AI Scavów", legendLhRogues:"Spawn Rogue'ów", legendLhGoons:"Obszar patrolu Goonów",
  legendLhPmcSpawn:"Spawn PMC", legendLhCache:"Skrytka", legendLhRogueCache:"Skrytka Rogue'ów",
  legendLhBoss:"Boss (Zryachiy)", legendLhBossGuard:"Ochrona bossa", legendLhBtrStop:"Przystanek BTR",
  condClimb:items=>`Miej przy sobie ${items} (gdziekolwiek w ekwipunku) i zdejmij kamizelkę kuloodporną`,
  condNoBag:"Zdejmij plecak (żadnego plecaka, niezależnie od rozmiaru)",
  condHandIn:item=>`Oddaj ${item} przy wyjściu`,
  condPay:amt=>`Zapłać ${amt} (za osobę, do 4 osób, raz na rajd)`,
  condFlare:item=>`Wystrzel zieloną flarę w strefie sygnałowej (${item})`,
  condD2:"Włącz zasilanie dźwignią w biurach dowództwa, potem naciśnij przycisk drzwi",
  condBunker:"Uruchom generator dźwignią na zewnątrz, potem wyjdź w ciągu ~4 min (alarm, Raiderzy)",
  condSaferoom:"Przywróć zasilanie w elektrowni, wejdź z kartą Object #11SR i zamknij drzwi (jednorazowo)",
  condLabElev:a=>`Użyj panelu zasilania (obok ${a}); mogą pojawić się Raiderzy`,
  condSewage:"Spuść wodę panelem (~80 s)",
  condLabGate:a=>`Użyj panelu sterowania (${a}). Nie zawsze działa i włącza alarm. Karta TerraGroup Labs (żółta) może wcześniej wyłączyć alarm (opcjonalnie)`,
  condTrainReserve:"Przyjeżdża pod koniec rajdu (ok. 20–10 min do końca) i stoi ok. 7,5 min",
  condTrain:"Pociąg przyjeżdża o ustalonym czasie i stoi tylko chwilę",
  condWayUp:"Otwiera się 15 minut po starcie rajdu",
  condVexLh:"Opłata jeszcze niepotwierdzona. Samochodu nie ma w każdym rajdzie. Pozycja ustawiona ręcznie według grafiki mapy",
  tcondLabCard:"Wymaga 1 karty dostępu TerraGroup Labs (jednorazowej)",
  tcondLabrys:"Wymaga karty dostępu Labrys (drzwi w piwnicy zachodniego skrzydła Resortu)",
  tcondTerminal:"Tylko 21:00–6:00 czasu w grze. Wymaga też postępu fabuły i karty wstępu (zużywa się)",
  tcondSudak:"Wymaga 1 zestawu naprawczego Sudak-Tudak (jednorazowego)",
  transitTo:d=>`Tranzyt → ${d}`,
  transitRules:"• Dostępny od 1 min po starcie rajdu<br>• Użycie wyłącza wszystkie inne wyjścia<br>• Zostań w strefie 20 s, aby przejść (wyjście ze strefy resetuje do 30 s)",
  transitGo:d=>`Otwórz mapę: ${d}`,
  transitUnsupported:"Ta mapa docelowa nie jest obsługiwana przez narzędzie",
  condLbl:k=>({climb:"RR+lina", nobag:"Bez plecaka", item:"Oddanie", card:"Karta", tool:"Narzędzie", flare:"Flara", pay:"Opłata", power:"Zasilanie", timer:"Czas"})[k],
  condNoArmorRow:"Zdejmij kamizelkę kuloodporną", condNoBagRow:"Zdejmij plecak", condFlareRow:"Wystrzel w strefie sygnałowej (tylko zielona)", condPopupHead:"Wymagania",
  exitCondNote:"Oznaczone wyjścia i tranzyty mają wymagania (najedź, aby zobaczyć). Zaznacz tylko te, których użyjesz — potrzebne rzeczy pojawią się na liście przed rajdem.",
  prepExit:"🚪 Wymagania twoich wyjść i tranzytów",
  legendCondLine:"Oznaczenie w lewym górnym rogu wyjścia lub tranzytu = są wymagania (kliknij po szczegóły):",
  prereqLabel:"Wymaga: ", nextLabel:"Dalej: ", andMore:" więcej",
  shareCopiedAlert:"Skopiowano link. Wyślij go znajomemu.",
  sharePromptCopy:"Skopiuj ten link i wyślij go znajomemu:",
  sharePromptLoad:"Wklej kod (po #s=) albo cały link:",
  shareLoadedAlert:"Wczytano udostępnione dane.",
  shareLoadFailedAlert:msg=>`Nie udało się wczytać: ${msg}`,
  ttBtn:"Import z TarkovTracker", ttTitle:"Import postępu z TarkovTracker",
  ttHow:"<ol><li>Otwórz <a href='https://tarkovtracker.org/settings#backup-restore' target='_blank' rel='noopener'>stronę kopii zapasowej w TarkovTracker</a> i kliknij „<b>Eksportuj kopię zapasową postępu</b>”, aby zapisać plik</li><li>Wybierz ten plik poniżej albo wklej jego zawartość</li></ol>Można przenieść ukończone / nieudane zadania, ukończone cele i twój poziom.",
  ttPrivacy:"🔒 Plik jest przetwarzany tylko w tej przeglądarce i nigdzie nie jest wysyłany.",
  ttPasteLabel:"Albo wklej zawartość JSON:",
  ttErrJson:"Nie da się tego odczytać jako JSON. Sprawdź, czy to plik kopii zapasowej.",
  ttErrFormat:"To nie jest plik kopii zapasowej TarkovTracker.",
  ttErrEmpty:"Nie znaleziono postępu do zaimportowania.",
  modeLabel:"Tryb gry", modePvp:"PvP", modePve:"PvE", modeSeasonal:"Sezonowy",
  modeHintPvp:"Zwykła postać PvP. Postęp (ukończone zadania, poziom…) zapisuje się osobno dla każdego trybu.",
  modeHintPve:"Postać PvE. Przełącza na zadania, wyjścia i bossów z PvE (postęp osobno od PvP).",
  modeHintSeasonal:"Sezonowa postać PvP (wipe co sezon). Zwykłe zadania mają te same dane co PvP; zadania tylko sezonowe (Kord Breach) nie są jeszcze obsługiwane. Postęp zapisuje się osobno.",
  ttTarget:(n,cur)=>cur ? `Import do: <b>${n}</b> (tryb pokazany teraz)` : `Import do: <b>${n}</b> (inny niż tryb pokazany teraz; zadziała po przełączeniu)`,
  ttOtherMode:(n)=>`Zapisano w trybie „${n}”. Przełącz na ${n} przyciskami trybu u góry, aby go zobaczyć.`,
  ttEmptyProfile:"W tym źródle nie ma postępu. Wybierz powyżej w „Tryb importu” tryb, który ma postęp.",
  menuBtn:"☰ Menu", closeMenu:"Zamknij",
  jumpTitle:"Pokaż na mapie (zaznacza zadanie i przenosi do jego pinezek na właściwej mapie i piętrze)", jumpNoPins:"Brak pinezek do pokazania (brak współrzędnych albo już ukończone)",
  helpBtn:"Pomoc", helpTitle:"Jak używać", helpClose:"Zamknij",
  fbLink:"💬 Wyślij opinię / prośbę", fbSub:"Pomysły i zgłoszenia błędów mile widziane (anonimowo OK)", fbBtn:"Opinia / zgłoszenie błędu", fbTitle:"Opinia / zgłoszenie błędu",
  fbIntro:"Napisz, jakiej funkcji chcesz, jaki masz problem lub jaki błąd zauważyłeś. To, co wyślesz, widzi <b>tylko twórca</b> (nigdy nie jest publikowane w całości). Na prośby odpowiadamy niżej, w „📮 Odpowiedzi na prośby”, krótkim streszczeniem. Nie trzeba logowania, imienia ani e-maila. Nie podawaj danych osobowych.",
  fbTypeIdea:"💡 Prośba o funkcję", fbTypeBug:"🐞 Błąd", fbTypeOther:"💬 Inne", fbTypeTr:"🌐 Poprawka tłumaczenia", fbMsgPhTr:"np. „○○” brzmiałoby naturalniej jako „△△” (napisz, gdzie to widać)", installBtn:"📲 Zainstaluj jako aplikację", installTip:"Otwiera się w osobnym oknie bez paska adresu — wygodne na drugim monitorze (Chrome / Edge)", installDone:"Zainstalowano. Otworzysz ją z pulpitu lub menu Start.",
  fbMsgLabel:"Wiadomość", fbMsgPh:"np. Pinezka zadania X jest w złym miejscu / chciałbym funkcję, która…",
  fbInfoLabel:"Informacje wysyłane razem z wiadomością (możesz je sprawdzić)",
  fbCopy:"Kopiuj tekst", fbSend:"Wyślij", fbCopied:"Skopiowano.", fbEmpty:"Wpisz wiadomość.",
  fbSent:"Wysłano. Dziękujemy za opinię!", fbSending:"Wysyłanie…", fbWait:"Poczekaj chwilę przed wysłaniem kolejnej.", fbSendErr:"Nie udało się wysłać. Sprawdź połączenie albo użyj poniżej „Otwórz formularz bezpośrednio”.", fbDirect:"Otwórz formularz bezpośrednio",
  guideMore:"Szczegółowy poradnik otworzysz w każdej chwili przyciskiem „Pomoc” u góry panelu bocznego.",
  helpBody:`
<details open><summary>1. Szybki start</summary><div><ol>
<li>W lewym górnym rogu ustaw <b>Tryb gry</b> (PvP / PvE / Sezonowy), w który grasz.</li>
<li>W panelu bocznym filtruj według <b>Handlarza</b> lub <b>Mapy</b> i zaznacz <b>zadania, które robisz w tym rajdzie</b>.</li>
<li>Mapy przełączasz kartami u góry. Cele wybranych zadań pojawiają się jako <b>pinezki</b>. Najedź na pinezkę, aby zobaczyć opis, warunki oraz zadania poprzednie i następne.</li>
<li>W sekcji <b>Wyjścia</b> zaznacz wyjścia, których użyjesz (→ 5.).</li>
<li>Przenieś okno na drugi monitor i naciśnij <span class="k">F11</span> (pełny ekran).</li>
</ol></div></details>

<details><summary>2. Tryby gry (PvP / PvE / Sezonowy)</summary><div>
<p>Każdy tryb to w grze osobna postać, więc narzędzie <b>zapisuje postęp osobno dla każdego trybu</b> (ukończone/nieudane zadania, poziom, wybrane zadania, wybór wyjść). Zmiana trybu przeładowuje stronę.</p>
<ul>
<li><b>PvP</b>: zwykła postać PvP.</li>
<li><b>PvE</b>: przełącza na zadania ([PVE ZONE]), wyjścia, bossów i spawny z PvE.</li>
<li><b>Sezonowy</b>: postać sezonowa (z wipe'ami). Nie ma osobnego źródła danych, więc zwykłe zadania używają danych PvP. <b>Zadania tylko sezonowe (Kord Breach) nie są obsługiwane</b>.</li>
</ul></div></details>

<details><summary>3. Czytanie mapy</summary><div><ul>
<li><b>Przyciski pięter</b> (nad mapą): przełączają piętra na mapach wielopoziomowych. Na wyższym piętrze parter jest słabo widoczny pod spodem dla orientacji. Liczba na przycisku to liczba twoich pinezek na tym piętrze.<span class="allfloors-help"> Włącz „Pokaż pinezki ze wszystkich pięter” (na prawo od przycisków), aby widzieć też cele z innych pięter, wyblakłe z etykietą typu „2F” (kliknij, aby pokazać to piętro).</span></li>
<li><b>Kolory i litery pinezek</b>: każde zadanie ma kolor i literę (A, B, C…), takie same jak na liście zadań.</li>
<li><b>Przycisk 📍</b> (w wierszu zadania): zaznacza zadanie, w razie potrzeby przełącza mapę i piętro i przesuwa mapę do jego pinezek (wokół nich mignie pierścień).</li>
<li><b>Legenda</b>: „Legenda ▼” w lewym dolnym rogu objaśnia symbole i kolory.</li>
<li><b>Warstwy</b>: w „Warstwy / udostępnianie” włączysz tranzyty, strefy zagrożenia, zamknięte drzwi, przełączniki, bossów, spawny i miejsca z łupem (sejfy, komputery, kurtki…).</li>
<li><b>Numeracja trasy</b>: po włączeniu pinezki dostają ①②③… w kolejności najkrótszej trasy, połączone linią. Potrzeba co najmniej 2 pinezek na mapie; liczą się też te z innych pięter (półprzezroczyste, z oznaczeniem typu „2F” — kliknij, aby pokazać to piętro). Kolejność widać też w legendzie.</li>
<li><b>Własne pinezki</b>: kliknij mapę <b>prawym przyciskiem</b>, aby dodać pinezkę z notatką (kliknij pinezkę, aby ją edytować/usunąć).</li>
<li><b>Jasność / kontrast</b>: suwaki w lewym górnym rogu mapy.</li>
<li><b>🔑 Gdzie pasują klucze</b> (po lewej): wyszukaj klucz po nazwie lub numerze i wybierz go – wszystkie drzwi, które otwiera, dostaną znacznik 🔑 (mapa i piętro zmienią się same). Możesz wybrać dowolnie wiele kluczy; liczą się w numeracji trasy. Klucz wybierzesz też ze znacznika „Zamknięte drzwi” albo przyciskiem 🔑 przy kluczu na liście przed rajdem.</li>
<li class="pos-help"><b>📍 Gdzie jestem</b> (lewy górny róg mapy): zrób w grze zrzut ekranu (PrtSc) podczas rajdu, a narzędzie odczyta twoją pozycję i kierunek z nazwy pliku i pokaże strzałkę na bieżącej mapie. Wybierz raz folder zrzutów (Dokumenty → Escape from Tarkov → Screenshots), a będzie się aktualizować przy każdym zrzucie (Chrome, Edge itp.). Obrazy nie są nigdzie wysyłane. Jeśli PrtSc otwiera Narzędzie Wycinanie Windows, przypisz zrzut ekranu w grze do F11 lub podobnego (zobacz Wskazówki dotyczące zrzutów w oknie 📍).</li>
</ul></div></details>

<details><summary>4. Oznaczenia na liście zadań i ukończenie</summary><div><ul>
<li><span class="k">★</span> … zadanie wymagane do pojemnika Kappa. „Tylko Kappa ★” filtruje tylko je.</li>
<li><b>Oznaczenia A / B / C</b>: każde zadanie w „Wybrane” w lewym górnym rogu ma oznaczenie w tym samym kolorze i z tą samą literą co jego pinezki. Porównaj oznaczenia albo najedź na pinezkę, aby zobaczyć nazwę zadania.</li>
<li><b>Większa mapa</b>: „◀ Większa mapa” w lewym górnym rogu zwija cały lewy panel, by mapa zajęła ekran. Gdy jest zwinięty, <b>▶</b> w lewym górnym rogu mapy go otwiera (narzędzie to zapamiętuje).</li>
<li><b>Dwie kolumny</b>: lewa to „Wybrane → Lista przed rajdem → Wyjścia → Fabuła → Ustawienia”; prawa to „Wybierz zadania” (Filtry i wyszukiwanie → Lista zadań). Możesz zwinąć samą prawą kolumnę (gdy jest zwinięta, „🗂 Wybierz zadania” nad mapą ją otwiera). Na wąskich ekranach są jedna pod drugą.</li>
<li><b>Podsumowanie map</b>: pod wybranymi zadaniami każda mapa pokazuje liczbę zadań i celów. Najbardziej obłożona dostaje oznaczenie „Najlepsza”; kliknij wiersz, aby przejść na tę mapę. Osobny wiersz pokazuje mapy z największą liczbą zadań, które możesz przyjąć teraz (po wpisaniu poziomu lub ukończonych zadań). Liczba na karcie mapy to liczba celów twoich wybranych zadań na niej (także celów bez współrzędnych).</li>
<li><span class="k">○ / ✓</span> … kliknij, aby oznaczyć zadanie jako ukończone / cofnąć. Ukończone zadania same znikają z listy; „Pokaż ukończone” je przywraca.</li>
<li class="objdone-help">Cel <b>ukończony</b> … kliknij znacznik celu i naciśnij „✓ Oznacz ten cel jako ukończony”: tylko ten cel jest ukończony, znacznik znika i wypada z listy przed rajdem (przydatne w zadaniach na dwóch mapach). Aby cofnąć, włącz „Pokaż ukończone” i naciśnij w znaczniku „↩ Oznacz jako nieukończony”.</li>
<li><span class="k">⚠</span> … zadanie z warunkiem porażki (najedź albo wybierz zadanie, aby go zobaczyć). Obejmuje <b>zadania wzajemnie wykluczające się</b> (ukończenie jednego oblewa drugie) — z nazwą.</li>
<li><span class="k">✗ zablokowane</span> … ukończono już zadanie wykluczające, więc tego nie da się już przyjąć. Ukryte na liście i w „Dostępne teraz”.</li>
<li><span class="k">✗ nieudane</span> … zadanie nieudane (ustawione przez import z TarkovTracker). Ukryte na liście i w „Dostępne teraz”.</li>
<li>Wpisz swój poziom w <b>Poz.</b>, a sekcja „<b>▶ Dostępne teraz</b>” pokaże zadania z ukończonymi wymaganiami i spełnionym wymogiem poziomu.</li>
<li>W grze ze znajomymi zadania <b>wybrane przez ciebie</b> lub <b>otrzymane przez link</b> zostają widoczne z oznaczeniem „✓ ukończone”, nawet gdy są ukończone.</li>
</ul></div></details>

<details><summary>5. Wybór wyjść</summary><div>
<p>W sekcji „Wyjścia” najpierw wybierz <b>PMC albo Scav</b>, potem zaznacz wyjścia, których użyjesz — na mapie pojawiają się <b>tylko zaznaczone</b>. Są przyciski „Pokaż wszystkie / Ukryj wszystkie”. Kolory: zielony = PMC, niebieski = Scav, pomarańczowy = wspólne. W trybie PvE pokazywane są wyjścia z PvE.<span class="exnames-help"> Włącz „Pokaż nazwy na mapie”, aby nazwy były stale widoczne obok znaczników.</span></p>
<p><b>Wyjścia z wymaganiami</b> mają oznaczenie w lewym górnym rogu znacznika na mapie i na liście (🧗 czekan Red Rebel + Paracord, bez kamizelki / 🎒 bez plecaka / 📜 oddanie przedmiotu / 💳 karta / 🎆 zielona flara / 💰 opłata / ⚡ zasilanie lub panel / ⏱️ czasowe). Najedź (lub stuknij na telefonie), aby zobaczyć szczegóły. Jeśli zaznaczysz tylko wyjścia, których użyjesz, potrzebne rzeczy pojawią się w „🚪 Wymagania twoich wyjść” na liście przed rajdem. Ceny i przedmioty do oddania pochodzą z danych tarkov.dev; resztę dodano ręcznie tylko na podstawie sprawdzonych informacji.</p>
<p><b>Tranzyty</b> (fioletowe T) są domyślnie widoczne (możesz je ukryć w „Warstwy”). Kliknij jeden, aby zobaczyć cel, wymagania, najważniejsze zasady i przycisk „Otwórz mapę”. Tranzyty wymagające karty lub przedmiotu mają te same oznaczenia (💳 / 🔧 / ⏱️). Tranzyty są też na końcu sekcji „Wyjścia” — zaznacz tylko te, których użyjesz, a potrzebne karty lub przedmioty pojawią się na liście przed rajdem.</p>
</div></details>

<details><summary>6. Lista przed rajdem</summary><div>
<p>Panel „Lista przed rajdem” pokazuje, czego potrzebują twoje wybrane zadania. Zaznaczenia w wierszach są zapisywane („Reset” je czyści).</p>
<ul><li>🔑 klucze do zabrania / 📤 przedmioty do zabrania lub podłożenia / 📥 przedmioty do znalezienia w rajdzie (FiR = muszą być znalezione w rajdzie) / 🎯 wymagania broni i wyposażenia (broń, wymagane części, wyposażenie do założenia — najedź, aby zobaczyć pełną listę, gdy jest długa)</li></ul>
<p>Naciśnij <b>„Wszystkie mapy”</b> w nagłówku, aby zobaczyć na jednej liście wszystko, czego potrzebują wybrane zadania na wszystkich mapach (ilości są sumowane, a przy każdym przedmiocie widać mapy). „Ta mapa” wraca.</p>
<p><b>Licznik rajdu</b> nad mapą odlicza limit czasu mapy (żółty przy 5 min, czerwony przy 2 min).</p>
</div></details>

<details><summary>7. Rozdziały fabuły</summary><div>
<p>Oprócz zadań handlarzy jest <b>lista celów</b> rozdziałów fabuły (Tour / Falling Skies / Batya / The Unheard / Blue Fire / They Are Already Here / Accidental Witness / The Labyrinth / The Ticket / Boreas). Otwórz <b>„Fabuła”</b> w panelu bocznym, aby zobaczyć cele każdego rozdziału.</p>
<ul>
<li>Zaznaczaj cele, aby zapisywać postęp (osobno dla każdego trybu). Są też przyciski „Ukończ wszystkie główne cele” i „Wyczyść wszystko”.</li>
<li>Naciśnij <b>📍</b> przy rozdziale, aby pokazać na mapie jego nieukończone cele (kwadratowe znaczniki 📖 i obszary w tym samym kolorze). Naciśnij <b>nazwę mapy</b> przy celu, aby tam przejść. Kliknij znacznik, aby zobaczyć cele, i <b>✓</b>, aby oznaczyć je jako ukończone. Cele bez stałego miejsca, Icebreaker i kilka miejsc, których nie udało się potwierdzić, nie mają znaczników. Opisy przetłumaczyło z angielskiego to narzędzie (mogą się różnić od tekstu w grze). Najedź myszą na opis, aby zobaczyć angielski oryginał.</li>
<li>Zadania handlarzy wymagające celu fabularnego mają znak <span class="k">📖</span> (niespełnione pokazują wymaganie; ✓ gdy spełnione).</li>
<li>Import z TarkovTracker przenosi też ukończenie rozdziałów.</li>
</ul></div></details>

<details><summary>8. Import z TarkovTracker</summary><div>
<p>Dla osób, które już śledzą postęp w TarkovTracker: przenieś naraz ukończone i nieudane zadania, ukończone cele i swój poziom.</p>
<ol>
<li>Otwórz <a href="https://tarkovtracker.org/settings#backup-restore" target="_blank" rel="noopener">stronę kopii zapasowej w TarkovTracker</a> i kliknij „<b>Eksportuj kopię zapasową postępu</b>”, aby zapisać <b>.json</b>.</li>
<li>Otwórz tutaj „Warstwy / udostępnianie”, naciśnij <b>Import z TarkovTracker</b> i wybierz plik (albo go wklej).</li>
<li>Sprawdź podsumowanie, potem <b>Importuj</b>. Możesz wybrać „Tylko dodaj / Nadpisz” i od razu cofnąć.</li>
</ol>
<p>Plik jest przetwarzany tylko w twojej przeglądarce i nigdzie nie jest wysyłany. Zapisuje się w <b>tym samym trybie co profil wybrany</b> w pliku (postęp PvE trafia do PvE; jeśli to inny tryb niż pokazany teraz, zadziała po przełączeniu). Jeśli nie używasz TarkovTracker, pomiń to — ukończenie możesz zaznaczać ręcznie przez ○/✓.</p>
</div></details>

<details><summary>9. Linki do udostępniania</summary><div>
<p>„Utwórz link” kopiuje obecny stan (tryb, wybrane zadania, ukończenia, poziom, własne pinezki, mapa, wybór wyjść) jako adres URL. Znajomy, który go otworzy albo wklei w „Wczytaj kod”, dostanie ten sam stan. Nieudane zadania i ukończone cele nie są udostępniane.</p>
<p><b>Udostępnij na 𝕏</b>: otwiera post na X z wybranymi zadaniami (nazwa mapy i liczba). Tekst możesz zmienić przed publikacją.</p>
<p><b>📺 Nakładka na stream</b>: przezroczysty widok, który możesz nałożyć na stream w OBS itp. Pokazuje tylko cele wybranych zadań na bieżącej mapie. Wykonaj kroki z jej okna i wklej URL do źródła „Przeglądarka” w OBS. Otwarta jako osobne okno w tej samej przeglądarce aktualizuje się sama przy każdej zmianie wyboru.</p>
</div></details>

<details><summary>10. Odświeżanie danych i problemy</summary><div><ul>
<li><b>Kopia zapasowa</b>: twój postęp (wybrane zadania, ukończone zadania, poziom, zaznaczenia, własne pinezki itd.) jest zapisany tylko w tej przeglądarce. Przed wyczyszczeniem danych przeglądarki albo przeniesieniem na inny komputer użyj <b>Eksportuj kopię</b> w „Warstwy i udostępnianie”, aby zapisać go do pliku, a potem naciśnij <b>Importuj kopię</b> w nowym miejscu (zastąpi obecne dane zawartością pliku). Jeśli masz postęp, a od 30+ dni nie robisz kopii, u góry lewej kolumny pojawi się małe przypomnienie („Później” ukrywa je na 14 dni).</li>
<li><b>Odśwież dane</b>: naciśnij po wipe'ie albo po dodaniu nowych zadań. Aktualizuje zadania, wyjścia, spawny bossów itd. (odświeża się też samo mniej więcej raz dziennie).</li>
<li><b>🔄 Reset po wipe'ie</b>: naciśnij, gdy wipe cofnie cię do zera. Usuwa naraz ukończone zadania, poziom, wybrane zadania itd. w bieżącym trybie (sam wybierasz, co usunąć). Można cofnąć przez 7 dni.</li>
<li>Jeśli dane się nie wczytują: sprawdź połączenie i naciśnij „Odśwież dane”. Jeśli nie da się ich pobrać, używane są dane dołączone do narzędzia i widać „⚠ nieaktualne”.</li>
<li>Mapa jest czarna: serwer obrazów jest zajęty — poczekaj chwilę i przeładuj.</li>
<li>Grafika mapy nie zgadza się z nowym układem (np. Lighthouse): grafika zostaje stara, dopóki tarkov.dev jej nie zaktualizuje; nad mapą pojawia się informacja.</li>
<li>Nazwy zadań, przedmiotów, map i wyjść są po polsku, jak w grze (tłumaczenie tarkov.dev; gdzie go brak — po angielsku).</li>
<li><b>Statystyki</b>: aby wiedzieć, co ulepszać, anonimowo liczymy tylko wizyty, ile razy użyto każdej funkcji, mniej więcej jak długo strona jest otwarta i jak długo się ładowała (GoatCounter, bez ciasteczek). Nazwy wybranych zadań, twój postęp i to, co wpisujesz, nigdy nie są wysyłane.</li>
<li>Prośby o funkcje, błędy i opinie możesz wysłać przyciskiem „💬 Wyślij opinię / prośbę” na prawym końcu kart map (albo przyciskiem na dole tego okna).</li>
</ul></div></details>

<details><summary>11. Bezpieczeństwo (obawy o bana?)</summary><div>
<p>To narzędzie to <b>całkowicie oddzielna strona internetowa</b> — zewnętrzna mapa, którą po prostu otwierasz w przeglądarce, tego samego rodzaju co tarkov.dev.</p>
<ul>
<li><b>Nigdy nie dotyka</b> programu gry, jej pamięci, plików ani ruchu sieciowego (bez odczytu, modyfikacji i wstrzykiwania).</li>
<li>Nie przechwytuje ekranu i nie śledzi logów gry. Niczego z gry nie pobiera i nie śledzi twojej pozycji.</li>
<li>Używa tylko <b>publicznych danych i map z tarkov.dev</b> oraz zadań, które wybierzesz. Twój wybór i postęp są zapisane tylko w twojej przeglądarce.</li>
<li>Nic nie trzeba instalować i nie ma funkcji sterujących grą ani jej automatyzujących.</li>
</ul>
<p>Działa zupełnie inaczej niż narzędzia czytające lub zmieniające dane gry (cheaty). Mimo to jest to <b>nieoficjalne narzędzie fanowskie</b>, niezatwierdzone przez Battlestate Games (BSG), więc nie możemy obiecać, że nigdy nic się nie stanie — jeśli masz wątpliwości, sprawdź oficjalny regulamin BSG.</p>
</div></details>

<p class="muted">To narzędzie nigdy nie ingeruje w grę (bez odczytu pamięci i wstrzykiwania). Korzysta z publicznych danych i map tarkov.dev (mapy: CC BY-NC-SA 4.0).</p>`,
  ttModeLabel:"Tryb gry:", ttModePvp:"PvP", ttModePve:"PvE", ttModeSeasonal:"Sezonowy",
  ttSummary:(lv,c,cKnown,f,o,s)=>`Poziom <b>${lv||"-"}</b> / ukończone zadania <b>${c}</b> (rozpoznane tutaj: ${cKnown}) / nieudane <b>${f}</b> / ukończone cele <b>${o}</b> / cele fabularne <b>${s}</b>`,
  storySection:"📖 Fabuła", storyHint:"Naciśnij 📍 przy rozdziale, aby pokazać na mapie jego nieukończone cele. Naciśnij nazwę mapy przy celu, aby tam przejść (cele bez stałego miejsca, np. rozmowy czy oddanie przedmiotów, jej nie mają). Opisy przetłumaczyło z angielskiego to narzędzie (mogą się różnić od tekstu w grze). Najedź myszą na opis, aby zobaczyć angielski oryginał.",
  storyShowBtn:(n,on)=>on?`📍 Na mapie (zostało: ${n}) – naciśnij, aby ukryć`:`📍 Pokaż ten rozdział na mapie (zostało: ${n})`, storyPlaceTip:"Pokaż to miejsce na mapie", storyNotOnMap:"brak na tej mapie", storyMarkDone:"Oznacz jako ukończone (naciśnij ponownie, aby cofnąć)", storyHideBtn:"📖 Ukryj znaczniki tego rozdziału", storyNoLeft:"Wszystkie cele z miejscem w tym rozdziale są już ukończone",
  storyNone:"Nie udało się wczytać danych fabuły (naciśnij Odśwież dane).", storyOptional:"opcjonalne",
  storyDoneAll:"Ukończ wszystkie główne cele", storyClear:"Wyczyść wszystko", storyReqLabel:"Wymaga celu fabularnego:",
  ttMerge:"Tylko dodaj (zachowaj moje ukończenia)", ttOverwrite:"Nadpisz (dokładnie jak w TarkovTracker)",
  ttLevelLabel:lv=>`Przenieś też poziom (Poz. ${lv})`,
  ttRun:"Importuj", ttClose:"Zamknij", ttUndoBtn:"Cofnij ostatni import",
  ttDoneMsg:(c,f,o,s)=>`Zaimportowano: ukończone ${c} / nieudane ${f} / cele ${o} / cele fabularne ${s}`,
  ttUndoneMsg:"Przywrócono.",
  failBadge:"✗ nieudane", lockedBadge:"✗ zablokowane",
  failExclusive:(n)=>`To zadanie zostanie oblane, jeśli ukończysz: ${n}`,
  failGenShoot:"Ma warunek porażki związany z zabijaniem określonych celów", failGenStanding:"Może się nie udać zależnie od reputacji u handlarza",
  failGenPlant:"Ma warunek porażki związany z podkładaniem przedmiotów", failGenUse:"Ma warunek porażki związany z użyciem przedmiotów",
  failGenExtract:"Nieudane, jeśli zginiesz lub opuścisz rajd (inaczej niż przez wyjście)", failGenVisit:"Ma warunek porażki", failGenOther:"Ma warunek porażki",
  prepHeader:mjp=>`Lista przed rajdem — ${mjp}`,
  prepEmpty:"Na tej mapie nie potrzebujesz kluczy ani przedmiotów do zebrania (tylko pinezki).",
  prepKeys:"🔑 Klucze do zabrania", prepBring:"📤 Do zabrania (podłożyć/oznaczyć)", prepCollect:"📥 Do znalezienia na miejscu",
  prepHeaderAll:"Lista przed rajdem — wszystkie mapy", prepAllBtn:"Wszystkie mapy", prepOneBtn:"Ta mapa", prepAllTip:"Pokaż, czego potrzebują wszystkie wybrane zadania na wszystkich mapach", prepOneTip:"Wróć do oglądanej mapy",
  prepAnyMap:"Dowolna mapa", prepEmptyAll:"Wybrane zadania nie wymagają kluczy, przedmiotów do zebrania ani wyposażenia.",
  bkNote:"Twój postęp (wybrane i ukończone zadania, poziom itd.) zapisuje się automatycznie tylko w tej przeglądarce. Wyeksportuj go przed przejściem na inne urządzenie lub wyczyszczeniem danych przeglądarki.",
  bkRemind:d=>`Nie robisz kopii od ${d}+ dni. Zapisać postęp teraz?`, bkRemindNow:"Eksportuj", bkRemindLater:"Później",
  bkExportBtn:"Eksportuj kopię", bkImportBtn:"Importuj kopię", bkExported:n=>`Wyeksportowano kopię (pozycji: ${n})`, bkBad:"Tego pliku nie da się odczytać jako kopii zapasowej.", bkConfirm:n=>`Zaimportować kopię (pozycji: ${n})? Obecny wybór, ukończone zadania, poziom, zaznaczenia, własne pinezki itd. zostaną zastąpione zawartością pliku.`, bkReplaced:"Zaimportowano. Przeładowywanie…",
  collapseBtn:"◀ Większa mapa", collapseTip:"Zwiń lewy panel, by powiększyć mapę (gdy jest zwinięty, ▶ w lewym górnym rogu mapy go otwiera)", reopenTip:"Otwórz lewy panel",
  pickTitle:"Wybierz zadania", pkCollapseTip:"Zwiń tylko tę kolumnę (Wybierz zadania)", pkReopenBtn:"🗂 Wybierz zadania", pkReopenTip:"Otwórz kolumnę Wybierz zadania",
  filtSection:"Filtry i wyszukiwanie", settingsSection:"Ustawienia (warstwy, udostępnianie, kopia)", selEmpty:"Tutaj pojawią się wybrane zadania z oznaczeniami A / B / C… (wybierz zadania w kolumnie „Wybierz zadania” po prawej).", chipTip:l=>`Pinezka na mapie „${l}”`,
  mapSumFoldTip:"Kliknij, aby zwinąć / rozwinąć",
  mapSumTitle:"Podsumowanie map (wybrane zadania)", mapSumBest:"Najlepsza", mapSumCount:(t,o)=>`${t} ${pl(t,"zadanie","zadania","zadań")} · ${o} ${pl(o,"cel","cele","celów")}`, mapSumDoable:"Mapy z największą liczbą zadań, które możesz przyjąć teraz:",
  prepGear:"🎯 Wymagania broni i wyposażenia", gearWeapons:"Broń", gearMods:"Wymagane części", gearWear:"Załóż", gearNotWear:n=>`Nie zakładaj wskazanego wyposażenia (${n} szt.)`, gearMore:n=>`+${n} więcej`,
  pinPromptAdd:"Notatka do pinezki (np. uwaga na snajpera / miejsce odpoczynku)",
  pinPromptEdit:"Edytuj notatkę",
  pinPopupMemo:"Notatka", pinPopupEmpty:"<span style='color:#888'>(brak)</span>",
  pinEdit:"Edytuj", pinDelete:"Usuń",
  mapLoading:jp=>`Wczytywanie: ${jp}…`,
  mapAttribution:'Mapa: <a href="https://tarkov.dev" target="_blank">tarkov.dev</a> (CC BY-NC-SA)',
  lighthouseArtCredit:'Grafika mapy Lighthouse: <a href="https://reemr.se/Lighthouse/" target="_blank" rel="noopener">RE3MR (re3mr.com)</a> (<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>, przekonwertowano na potrzeby narzędzia)',
  askMsg:"Dzięki, że korzystasz z Tarkov Task Map! Jeśli masz chwilę, napisz, co ci pomaga i czego brakuje (anonimowo).", askSend:"💬 Napisz", askClose:"Zamknij",
  fetchingFirst:"Pobieranie najnowszych danych z json.tarkov.dev… (pierwsze wczytanie chwilę trwa)",
  fetchingData:"Pobieranie najnowszych danych z json.tarkov.dev…",
  fetchFailed:msg=>`<div class="err">Nie udało się pobrać danych.<br>${msg}<br><br>Sprawdź połączenie i naciśnij „Odśwież dane”.</div>`,
  fetchFailedAlert:msg=>`Nie udało się pobrać: ${msg}`,
  staleData:"⚠ Nieaktualne: ", updatedData:"Aktualizacja: ",
  leafletLoadError:'<div class="err">Nie udało się wczytać biblioteki mapy (Leaflet).<br>Sprawdź połączenie z internetem i przeładuj stronę.</div>',
  noTaskData:"Brak danych o zadaniach",
  bodyHead:"Głowa", bodyThorax:"Klatka piersiowa", bodyStomach:"Brzuch", bodyLeftArm:"Lewa ręka", bodyRightArm:"Prawa ręka", bodyLeftLeg:"Lewa noga", bodyRightLeg:"Prawa noga",
  condShoot:parts=>"Trafienia: " + parts.join("/"),
  condDistIn:v=>`z odległości do ${v} m`, condDistOut:v=>`z odległości ponad ${v} m`,
  condWeaponOnly:n=>`tylko określona broń (${n})`, condWearing:"wymagane określone wyposażenie", condNotWearing:"zdejmij określone wyposażenie",
  condTimeRange:(a,b)=>`${a}:00–${b}:00`, condKillCount:n=>`Zabójstwa×${n}`,
  attrErgo:"Ergonomia", attrAccuracy:"Celność (MOA)", attrDurability:"Wytrzymałość", attrRecoilV:"Odrzut pion.",
  attrRecoilH:"Odrzut poz.", attrWeight:"Waga", attrEffDist:"Zasięg skut.", attrMagCap:"Pojemność mag.", attrMuzzleV:"Prędkość wylotowa", attrRecoil:"Odrzut", attrHeight:"Wysokość (pola)", attrWidth:"Szerokość (pola)",
  objVisit:"Odwiedź miejsce", objFindItem:"Znajdź przedmiot", objFindQuestItem:"Znajdź przedmiot zadania",
  objGiveItem:"Oddaj przedmiot", objGiveQuestItem:"Oddaj przedmiot zadania", objPlantItem:"Podłóż przedmiot",
  objPlantQuestItem:"Podłóż przedmiot zadania", objMark:"Oznacz znacznikiem", objShoot:"Wyeliminuj (zabij)",
  objExtract:"Wyjdź z lokacji", objBuildWeapon:"Złóż broń", objUseItem:"Użyj przedmiotu",
  objSellItem:"Wystaw na pchlim targu", objExperience:"Spełnij warunek", objSkill:"Osiągnij poziom umiejętności",
  objTraderLevel:"Poziom lojalności handlarza", objTraderStanding:"Reputacja u handlarza",
  objTaskStatus:"Status innego zadania", objDialogue:"Dialog", objGlobalVariable:"Flaga postępu",
  // 𝕏 で共有・配信用の表示(?obs=1)
  xShareBtn:"Udostępnij na 𝕏", xShareTip:"Otwiera post na X o wybranych zadaniach (tekst możesz zmienić przed publikacją)",
  xShareText:(map, n, first)=>`Dziś ${n} ${pl(n,"zadanie","zadania","zadań")} na mapie ${map} (${first}${n > 1 ? " i inne" : ""}). Cele i wyjścia na jednej mapie`,
  xShareGeneric:"Planuję zadania w Tarkov: cele i wyjścia na jednej mapie", obsBtn:"📺 Nakładka na stream", obsTip:"Przezroczysta nakładka dla OBS i innych programów do streamowania",
  obsTitle:"Nakładka na stream (OBS itp.)",
  obsHow:`<ol><li>W OBS kliknij <b>+</b> w sekcji „Źródła” i dodaj źródło <b>Przeglądarka</b>.</li><li>Wklej poniższy URL w polu <b>URL</b> i ustaw rozmiar na około <b>450</b> × <b>700</b>.</li><li>Tło jest przezroczyste. Widać tylko cele wybranych zadań na bieżącej mapie (z tymi samymi literami A, B, C co znaczniki na mapie).</li></ol>`,
  obsCopyBtn:"Kopiuj URL", obsCopied:"Skopiowano",
  obsNote:"Gdy zmienisz zadania lub mapę, skopiuj URL ponownie i podmień go w OBS (OBS ma własne dane, oddzielne od tej przeglądarki, więc nie zaktualizuje się sam).",
  obsWindowBtn:"Otwórz w osobnym oknie (aktualizuje się samo)",
  obsWindowNote:"Otwarte jako osobne okno w tej przeglądarce zmienia się za każdym razem, gdy zmienisz zadania lub mapę w narzędziu. Umieść je na drugim monitorze albo przechwyć w OBS przez „Przechwytywanie okna”.",
  obsCount:n=>`${n} ${pl(n,"zadanie","zadania","zadań")}`, obsEmpty:"Brak wybranych zadań na tej mapie", obsHelpBar:"Nakładka na stream (w OBS ta informacja się nie pokazuje; × aby zamknąć)",
  // 新しくなったこと・お礼
  newsTip:"Co nowego", newsThanksTitle:"Dziękuję",
  newsThanksBody:"Dziękuję wszystkim, którzy przesłali opinie, zgłoszenia błędów i poprawki tłumaczeń. To dzięki nim narzędzie jest coraz lepsze.",
  newsTrNote:"Języki inne niż japoński i angielski są oparte na tłumaczeniu maszynowym. Jeśli coś brzmi dziwnie, daj znać przez „🌐 Poprawka tłumaczenia” w formularzu opinii.", newsNames:"Za ich zgodą:",
  newsThanksHow:"Chcesz, aby Twoje imię (lub nick) było tutaj? Napisz w formularzu opinii „Można podać moje imię: ___”.",
  keySection:"🔑 Gdzie pasują klucze", keySearchPh:"Szukaj klucza (np. 314)", keyHint:"Wybierz klucz – wszystkie drzwi, które otwiera, dostaną znacznik 🔑. Możesz wybrać dowolnie wiele.", keyNoHit:"Brak pasujących kluczy", keyMore:n=>`Jeszcze ${n} – wpisz więcej, aby zawęzić`, keyNoLoc:"Brak danych o położeniu", keyOtherMap:m=>`Na mapie, której to narzędzie nie ma: ${m}`, keyCount:n=>`${n} ${n === 1 ? "zamek" : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "zamki" : "zamków")}`, keyRemove:"Usuń", keyRemoveBtn:"🔑 Usuń ten klucz", keyClearAll:"Usuń wszystkie klucze", keyChoose:"🔑 Pokaż wszystkie drzwi tego klucza", keyShowTip:"Pokaż na mapie drzwi, które otwiera ten klucz", keyLabel:"Klucz", keyUnknown:"nieznany", keyTasks:"Zadania, które go wymagają", keyNotOnMap:"nie na tej mapie", keyMapSwitched:m=>`Przełączono na ${m}`, lockKindDoor:"Drzwi", lockKindTrunk:"Drzwi / bagażnik auta", lockKindContainer:"Pojemnik", lockKindOther:"Zamek", news1205:"🗺 Na mapie można teraz pokazać miejsca z łupem (sejfy, komputery, kurtki, skrzynie z bronią, skrytki…): „Miejsca z łupem” w Warstwach. Lista przed rajdem pokazuje też, ile znaczników, kamer Wi-Fi itp. zabrać (prośba użytkownika).", posHintTitle:"🆕 Nowość: Gdzie jestem", posHintText:"Zrób w grze zrzut ekranu (PrtSc) podczas rajdu, a twoja pozycja i kierunek pojawią się na mapie.", posHintTry:"📍 Wypróbuj", posTipsTitle:"⚠ Wskazówki dotyczące zrzutów", posTipsHtml:"<ul><li>Pozycję zawierają tylko zrzuty zrobione <b>podczas rajdu</b> <b>klawiszem gry</b> (domyślnie PrtSc). Zrzuty Windows (Win + Shift + S itp.), zrzuty Steam (F12) i zrzuty z menu jej nie mają.</li><li>Jeśli <b>PrtSc otwiera Narzędzie Wycinanie</b>, Windows przejmuje klawisz (domyślnie w Windows 11). W Tarkovie w Ustawieniach → Sterowanie przypisz „Zrzut ekranu” do wolnego klawisza, np. <b>F11</b>. Albo w Ustawieniach Windows → Bluetooth i urządzenia → Klawiatura wyłącz opcję, przez którą klawisz Print Screen otwiera przechwytywanie ekranu.</li><li>W wersji Steam F12 zapisuje ten sam zrzut także w Steam.</li><li>Folder pojawia się po pierwszym zrzucie w grze. Z OneDrive jest w „OneDrive → Dokumenty → Escape from Tarkov → Screenshots”.</li></ul>", allFloors:"Pokaż pinezki ze wszystkich pięter", allFloorsTip:"Pokazuje też cele z innych pięter – wyblakłe, z etykietą typu „2F”. Kliknij, aby przejść na to piętro.", news1218:"🏢 Nowa opcja obok przycisków pięter: „Pokaż pinezki ze wszystkich pięter”. Cele z innych pięter są wyblakłe i mają etykietę typu „2F”, więc widzisz wszystkie bez przełączania pięter (prośba użytkownika).", repTitle:"📮 Odpowiedzi na prośby", repIntro:"Prośby wysłane przez formularz opinii i nasze odpowiedzi. Nigdy nie publikujemy tego, co napisałeś – tylko krótkie streszczenie.", repGot:"Otrzymano", repSt_done:"Zrobione", repSt_fixed:"Naprawione", repSt_exists:"Już jest", repSt_later:"Rozważamy", repSt_no:"Na razie niemożliwe", rep1217q:"Pokazywać wszystkie pinezki zadań niezależnie od wybranego piętra (przełączanie pięter przez Alt+Tab w trakcie rajdu jest uciążliwe)", rep1217a:"Obok przycisków pięter nad mapą jest teraz opcja „Pokaż pinezki ze wszystkich pięter”. Po włączeniu cele z innych pięter są wyblakłe i mają etykietę typu „2F”; kliknij, aby przejść na to piętro.", rep1209q:"Pokazywać moją aktualną pozycję na mapie", rep1209a:"Dodaliśmy „📍 Gdzie jestem”. Zrób zrzut ekranu w grze podczas rajdu – narzędzie odczyta pozycję i kierunek z nazwy pliku i pokaże strzałkę na mapie. Gdy raz wybierzesz folder zrzutów, aktualizuje się przy każdym zrzucie.", rep1208q:"Oznaczać pojedyncze cele jako zrobione (np. Chumming na Woods i Customs – jedna część zrobiona, druga nie)", rep1208a:"Kliknij pinezkę celu i naciśnij przycisk ✓: tylko ten cel będzie zrobiony, pinezka zniknie, a cel wypadnie z listy przed rajdem.", rep1205q:"Pokazywać na liście przed rajdem, ile znaczników lub kamer Wi-Fi zabrać", rep1205a:"Lista przed rajdem pokazuje teraz liczby typu „×4” (np. kamera Wi-Fi ×4, znacznik MS2000 ×3).", rep1201q:"Pokazywać cele fabularne na mapie", rep1201a:"W sekcji 📖 po lewej naciśnij 📍 przy rozdziale, aby oznaczyć jego niezrobione cele. Teksty celów są w 10 językach. Icebreaker i miejsca, których nie da się sprawdzić, nie są pokazywane.", rep1121q:"Numery trasy się nie pojawiały, a pinezki z innych pięter były pomijane (np. Customs: The Courier → Golden Swag w akademikach). 2 zgłoszenia błędu", rep1121a:"Naprawione. Pinezki z innych pięter są teraz w trasie, wyblakłe z etykietą typu „2F”; kliknij, aby pokazać to piętro. Legenda pokazuje kolejność.", news1218r:"📮 Nowość w formularzu opinii: „Odpowiedzi na prośby”. Odpowiadamy na każdą prośbę – czy jest zrobiona, czy już była (przez 💬).", exNames:"Pokaż nazwy na mapie", exNamesTip:"Nazwy wyjść i tranzytów są stale widoczne obok znaczników.", wipeBtn:"🔄 Reset po wipe'ie", wipeTip:"Gdy wipe cofa cię do zera: usuń naraz ukończone zadania, poziom i więcej", wipeTitle:"🔄 Reset po wipe'ie", wipeLead:m=>`Usuwa zaznaczone elementy postępu w bieżącym trybie (${m}). Aby zresetować inny tryb, najpierw się na niego przełącz i otwórz to ponownie.`, wipeItemTasks:n=>`Ukończone / nieudane zadania (${n}) i ukończone cele`, wipeItemStory:n=>`Ukończone cele fabuły (${n})`, wipeItemLevel:n=>`Poziom gracza (${n} → 1)`, wipeItemSel:n=>`Wybrane zadania (${n})`, wipeItemChecks:n=>`Zaznaczenia na liście przed rajdem (${n})`, wipeNothing:"Nie ma nic do usunięcia.", wipeKeep:"Własne pinezki, lista kluczy, ustawienia wyświetlania i postęp w innych trybach zostają.", wipeRun:"Resetuj", wipeDoneMsg:"Gotowe. Jeśli to pomyłka, naciśnij „Cofnij” (przez 7 dni).", wipeUndoBtn:"Cofnij", wipeUndoNote:d=>`Reset z ${d} można jeszcze cofnąć.`, wipeUndoConfirm:"Wrócić do stanu sprzed resetu? Wszystko, co zaznaczono po resecie, zostanie utracone.", wipeUndoneMsg:"Przywrócono.", news1222:"🔄 Nowość: „Reset po wipe'ie” usuwa naraz ukończone zadania, poziom i więcej w jednym trybie (po lewej w „Ustawienia (warstwy, udostępnianie, kopia)”). Można cofnąć przez 7 dni.", news1221:"🚪 Nowa opcja „Pokaż nazwy na mapie” w sekcji „Wyjścia”: nazwy wyjść i tranzytów są stale widoczne obok znaczników (prośba z formularza opinii).", rep1221q:"Pokazywać nazwy wyjść obok znaczników, z możliwością włączenia, zamiast najeżdżać myszą, żeby sprawdzić, które jest które", rep1221a:"W sekcji „Wyjścia” po lewej dodaliśmy „Pokaż nazwy na mapie”. Po włączeniu nazwy wyjść i tranzytów są stale widoczne obok znaczników. Gdy opcja jest wyłączona, nazwa zawsze pojawia się po najechaniu na znacznik.", posTipsOpen:"Zobacz wskazówki", posBadMenu:"Ten zrzut nie ma pozycji (zrobiony poza rajdem, np. w menu). Zrób go podczas rajdu.", posBadSteam:"Zrzuty Steam nie mają pozycji. Użyj klawisza zrzutu ekranu w grze.", posBadOther:"To nie wygląda na zrzut zapisany przez Tarkov (np. zrzut Windows). Jeśli PrtSc otwiera Narzędzie Wycinanie, przypisz zrzut ekranu w grze do F11 lub innego wolnego klawisza.", posWrongFolder:"⚠ W tym folderze nie ma zrzutów z Tarkova. Wybierz „Dokumenty → Escape from Tarkov → Screenshots” (pojawia się po pierwszym zrzucie w grze).", posBtn:"📍 Gdzie jestem", posTip:"Pokazuje na mapie twoją pozycję i kierunek na podstawie zrzutu ekranu z gry", posTitle:"📍 Pokaż moją pozycję na mapie", posHow:`<ol><li>Podczas rajdu zrób w grze <b>zrzut ekranu</b> (domyślny klawisz: <b>PrtSc</b>).</li><li>Tarkov zapisuje twoją pozycję i kierunek w <b>nazwie pliku</b> zrzutu. To narzędzie odczytuje tę nazwę i stawia strzałkę na <b>otwartej mapie</b> (kartę mapy wybierz sam).</li><li>Obrazy nie są nigdzie wysyłane. Odczytywana jest tylko nazwa pliku.</li></ol>`, posFolderBtn:"📁 Wybierz folder zrzutów ekranu", posFolderNote:"Lokalizacja: Dokumenty → Escape from Tarkov → Screenshots. Po wybraniu strzałka aktualizuje się przy każdym zrzucie. Zrzuty się gromadzą – usuwaj je od czasu do czasu.", posFolderNo:"Ta przeglądarka nie potrafi obserwować folderu (Chrome, Edge i podobne potrafią). Poniżej nadal możesz pokazywać zrzuty po jednym.", posResume:"📁 Wznów obserwowanie folderu", posStop:"Zatrzymaj", posWatching:n=>`● Obserwuję: ${n} (nowe zrzuty pojawiają się same)`, posFileBtn:"🖼 Wybierz obraz", posPastePh:"lub wklej nazwę pliku (obraz możesz też upuścić na mapę)", posShowBtn:"Pokaż", posClear:"Usuń pozycję", posBadName:"Ta nazwa pliku nie zawiera pozycji. Użyj zrzutu zrobionego w Tarkovie podczas rajdu.", posOutside:"Ta pozycja jest poza tą mapą. Sprawdź, czy otwarta jest właściwa karta mapy.", posAgo:n=>n < 1 ? "przed chwilą" : `${n} min temu`, news1211:"📍 Teraz możesz zobaczyć na mapie, gdzie jesteś. Zrób w grze zrzut ekranu podczas rajdu, a narzędzie odczyta pozycję i kierunek z nazwy pliku i pokaże strzałkę. Wybierz raz folder zrzutów, a będzie się aktualizować przy każdym zrzucie (prośba użytkownika).", objDoneBtn:"✓ Oznacz ten cel jako ukończony", objUndoBtn:"↩ Oznacz jako nieukończony", objDoneTag:"✓ Ukończone", objDoneToast:"Cel oznaczony jako ukończony", objUndo:"Cofnij", objProg:(d,n)=>`Ukończone cele: ${d}/${n}`, objProgTip:"Ukończone cele znikają z mapy i z listy przed rajdem. Aby cofnąć, włącz „Pokaż ukończone”, kliknij znacznik i naciśnij „↩ Oznacz jako nieukończony”.", news1209:"✓ Pojedyncze cele zadania można teraz oznaczyć jako ukończone. Kliknij znacznik celu i naciśnij „Oznacz ten cel jako ukończony”: znacznik znika, a jego przedmioty wypadają z listy przed rajdem. Przydatne w zadaniach na dwóch mapach, gdy jedna część jest już zrobiona (prośba użytkownika).", news1206:"🚪 Zadania wymagające konkretnego wyjścia lub tranzytu (np. V-Ex albo tranzyty) mają teraz znacznik dokładnie na tym wyjściu. Wcześniej były tylko tekstem w prawym dolnym rogu mapy.", news1203:"Opisy celów fabuły są teraz po polsku (przetłumaczone z angielskiego przez to narzędzie; mogą się różnić od tekstu w grze). Najedź na opis myszą, aby zobaczyć angielski oryginał.", news1202:"Nowość: cele rozdziałów fabuły można pokazać na mapie („📖 Fabuła” po lewej). Naciśnij 📍 przy rozdziale: nieukończone cele zostaną zaznaczone, a mapa i piętro zmienią się same. ✓ w znaczniku oznacza cel jako ukończony; liczą się też w numeracji trasy. Pozycje pochodzą z publicznych danych szepiz (CC0), porównanych z innymi źródłami. Icebreaker i kilka niepewnych miejsc nie ma znaczników.", news1130:"Nowość: „🔑 Gdzie pasują klucze” (po lewej). Wybierz klucz, a wszystkie drzwi, które otwiera, zostaną zaznaczone na mapie – mapa i piętro zmienią się same. Szukaj po nazwie, krótkiej nazwie lub numerze pokoju; wybierz dowolnie wiele kluczy – liczą się też w numeracji trasy.",
  pwLblPower:"Zasilanie", pwLblGate:"Brama", pwLblDrain:"Spust", powerFor:n=>`Zasilanie / panel sterowania: ${n}`, powerAt:(f,l)=>`Gdzie uruchomić: etykieta „⚡ ${l}” na mapie${f ? " (" + f + ")" : ""}`, news1129:"Nowa strona „Task items” ze wszystkimi przedmiotami oddawanymi w zadaniach (ile, czy FIR i do którego zadania) — na górze listy zadań. Strony zadań dla poszczególnych map mają teraz przycisk, który otwiera narzędzie na tej mapie. Wskazówka: kliknij notatkę 📌 (dodaną prawym przyciskiem), aby ją edytować lub usunąć.", news1121:"Naprawiono: numerowana trasa pomijała znaczniki na innych piętrach (np. Customs: The Courier → Golden Swag w akademiku). Znaczniki z innych pięter są teraz też numerowane — półprzezroczyste, z oznaczeniem typu „2F”; kliknij, aby pokazać to piętro. Legenda pokazuje kolejność trasy. Dziękujemy za zgłoszenie!", news1117b:"Naprawiono: na Shoreline, Customs i innych mapach znaczniki zadań na zewnątrz były traktowane jako „podziemie” lub „2F”, a mapa otwierała się na ciemnym piętrze. Piętra są teraz ustalane tak samo jak na tarkov.dev, a podziemne wyjścia (Old Gas Station na Customs, D-2 na Reserve itd.) są na właściwym piętrze.", news1117:"Wyjścia na The Lab są teraz na właściwym piętrze (podziemie / 2F), a miejsca włączenia zasilania, bramy i spustu oznaczono na mapie etykietami „⚡ Zasilanie” itp. (także D-2 i inne na Reserve).", news1116:"Naprawiono mapę The Lab, która była wyświetlana za duża, przez co znaczniki były przesunięte (wszystkie piętra).", news1116b:"Zadania „To the Light” od Mechanic (Trust but Verify itd.) nie są jeszcze wyświetlane, bo brakuje ich w źródle danych (tarkov.dev). Pojawią się automatycznie po dodaniu.", news1115:"Dodano koreański.", news1114:"Nowość: przycisk „Udostępnij na 𝕏” i nakładka na stream (przezroczysty widok do OBS itp.).",
  news1112:"Dodano hiszpański i turecki, „📲 Zainstaluj jako aplikację” oraz „🌐 Poprawka tłumaczenia” w formularzu opinii.", news1104:"Dodano niemiecki.",
  news1027:"Nowe strony ze wszystkimi zadaniami (cele, miejsca i nagrody; po angielsku), lepszy widok na telefonie oraz polski i portugalski.",
  news1016:"Dodano na mapę wyjście „Road to Military Base V-Ex” na mapie Latarnia morska.",
  news1013:"Wyjścia z wymaganiami (sprzęt do wspinaczki, bez plecaka, płatne itp.) mają teraz oznaczenie, a tranzyty pokazują cel i wymagania.",
  };
})();
