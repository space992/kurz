export interface Module {
  id: number
  title: string
  icon: string
  theory: {
    content: string[]
    links?: { text: string; url: string }[]
  }
  exercise: {
    description: string
    deliverable: string
  }
  tip: string
  consultation: string
}

export const modulesData: Module[] = [
  {
    id: 1,
    title: "Technické základy",
    icon: "📱",
    theory: {
      content: [
        "Formáty: MP4, MOV, ProRes - kdy který použít",
        "Rozlišení: 1080p vs 4K - výhody a nevýhody",
        "Frame rate: 24fps (filmový look), 30fps (plynulé), 60fps (slow motion)",
        "Log vs Standard profily - proč to řešit",
      ],
    },
    exercise: {
      description:
        "Natočit stejnou scénu ve 3 různých nastaveních - 24fps Standard, 60fps Standard, 24fps Log. Porovnej rozdíly.",
      deliverable: "3 krátká videa (každé cca 10-15 sekund) se stejnou scénou",
    },
    tip: "Standard pro Instagram, Log když budeš chtít profesionální barvy v DaVinci. Na začátek stačí Standard!",
    consultation: "Po splnění cvičení si domluvíme hodinovou konzultaci, kde ti vysvětlím technické detaily.",
  },
  {
    id: 2,
    title: "Velikosti záběrů",
    icon: "🎬",
    theory: {
      content: [
        "Velký celek (VC) - celá scéna, prostředí",
        "Celek (C) - celá postava",
        "Polocelek (PC) - od kolen nahoru",
        "Americký záběr (AZ) - od stehen nahoru",
        "Polodetail (PD) - od pasu nahoru",
        "Detail (D) - obličej, ruce",
        "Velký detail (VD) - oči, prsty, detaily",
      ],
      links: [{ text: "Článek VOŠP o velikostech záběrů", url: "https://vosp.cz/zakladni-velikosti-zaberu/" }],
    },
    exercise: {
      description: "Natočit jednu scénu (třeba kávu na stole nebo detail tetování) v 7 velikostech záběrů.",
      deliverable: "Video s minimálně 7 záběry (každý záběr jiná velikost)",
    },
    tip: "Začni nejdřív celkem (C) a pak postupně přibližuj. Nezapomeň i na velký detail!",
    consultation: "Po splnění cvičení si domluvíme konzultaci, kde ti ukážu tyhle záběry v praxi.",
  },
  {
    id: 3,
    title: "Kompozice",
    icon: "📐",
    theory: {
      content: [
        "Zlatý řez - pravidlo třetin (postava na 1/3 záběru)",
        "Symetrie - kdy ji použít a kdy ne",
        "Leading lines - vedení oka diváka",
        "Headroom a nosní prostor - kam směřuje pohled",
      ],
    },
    exercise: {
      description: "Natočit rozhovor ve zlatém řezu - postava na třetině záběru, správný nosní prostor.",
      deliverable: "Video rozhovoru (30-60 sekund) s korektní kompozicí",
    },
    tip: "Na iPhonu si zapni mřížku v nastavení fotoaparátu - pomůže ti to trefit třetiny!",
    consultation: "Rozebereme tvůj rozhovor a ukážu ti, co funguje a co zlepšit.",
  },
  {
    id: 4,
    title: "Světlo - základ",
    icon: "💡",
    theory: {
      content: [
        "Měkké vs tvrdé světlo - jaký je rozdíl",
        "Směr světla - přední, boční, zadní",
        "Barevná teplota - teplé vs studené světlo",
        "Práce s oknem jako hlavním zdrojem",
      ],
    },
    exercise: {
      description:
        "Natočit detail tetovacího procesu u okna ve 3 světelných nastaveních - přímé světlo, boční světlo, protisvětlo.",
      deliverable: "3 záběry stejné scény s různým směrem světla",
    },
    tip: "Okno = nejlepší softbox. Zkoušej různé časy dne - ráno a večer je světlo nejhezčí!",
    consultation: "Ukážu ti, jak pracovat se světlem v různých situacích.",
  },
  {
    id: 5,
    title: "Plánování a storyboard",
    icon: "📝",
    theory: {
      content: [
        "Shot list - seznam záběrů před natáčením",
        "Jednoduché skici - nemusíš umět kreslit",
        "Plán natáčení - co, kde, kdy",
        "Organizace - šetří čas a nervy",
      ],
    },
    exercise: {
      description: "Naplánovat a nakreslit storyboard pro 30s video o tvé práci - minimálně 10 záběrů.",
      deliverable: "Shot list + jednoduché skici 10 záběrů (klidně panáčci)",
    },
    tip: "Nemusíš umět kreslit - panáčci a čtverce stačí! Důležité je mít plán.",
    consultation: "Projdeme tvůj storyboard a připravíme se na natáčení.",
  },
  {
    id: 6,
    title: "DaVinci Resolve - základ",
    icon: "🎞️",
    theory: {
      content: [
        "Import - jak dostat videa do programu",
        "Organizace klipů - bins a složky",
        "Timeline - základy práce",
        "Nástroje - razor (řezání), selection (výběr)",
      ],
    },
    exercise: {
      description: "Importovat footage z modulu 5 (storyboard video) a poskládat rough cut - první hrubou verzi.",
      deliverable: "Rough cut videa v DaVinci Resolve (export MP4)",
    },
    tip: "Neboj se experimentovat - vždycky můžeš dát Ctrl+Z (undo)!",
    consultation: "Projdeme DaVinci společně a ukážu ti workflow.",
  },
  {
    id: 7,
    title: "Střih a tempo",
    icon: "✂️",
    theory: {
      content: [
        "Kdy stříhat - motivace střihu",
        "Rytmus videa - rychlé vs pomalé tempo",
        "J-cuts a L-cuts - plynulé přechody",
        "Práce s hudbou - střih do beatu",
      ],
    },
    exercise: {
      description: "Dodělat video z modulu 5+6 s hudbou a správným tempem. Použij J-cuts nebo L-cuts.",
      deliverable: "Finální video s hudbou (30-60 sekund)",
    },
    tip: "Hudba určuje tempo - začni tím, že si vybereš track a střihej do něj!",
    consultation: "Rozebereme rytmus a střih tvého videa.",
  },
  {
    id: 8,
    title: "Barvy",
    icon: "🎨",
    theory: {
      content: [
        "Color correction - oprava barev",
        "Color grading - stylizace barev",
        "Práce s Log profilem",
        "LUTs - co to je a jak je používat",
      ],
    },
    exercise: {
      description:
        "Vzít staré video (nebo z předchozích modulů) a udělat 3 různé barevné nálady - teplá, studená, filmová.",
      deliverable: "3 verze stejného videa s různým color gradingem",
    },
    tip: "Log dá trochu víc práce, ale vypadá to pak jako profík! Zkoušej různé LUTs.",
    consultation: "Ukážu ti pokročilé color grading techniky.",
  },
  {
    id: 9,
    title: "Zvuk",
    icon: "🎤",
    theory: {
      content: [
        "Důležitost zvuku - 50% filmu je zvuk",
        "Základní mix - hlasitosti a vyvážení",
        "Jak natáčet čistý zvuk",
        "Práce s ambientem a hudbou",
      ],
    },
    exercise: {
      description: "Natočit krátký rozhovor s čistým zvukem - bez šumu pozadí, správná hlasitost.",
      deliverable: "Video rozhovoru (30-60 sekund) s kvalitním zvukem",
    },
    tip: "Špatný obraz odpustí, špatný zvuk ne! Dej si na něm záležet.",
    consultation: "Probereme audio a jak ho vylepšit.",
  },
  {
    id: 10,
    title: "Finální projekt",
    icon: "🏆",
    theory: {
      content: [
        "Export - formáty pro různé platformy",
        "Instagram: 1080x1080 nebo 1080x1920 (Reels)",
        "YouTube: 1920x1080 nebo 3840x2160",
        "TikTok: 1080x1920",
      ],
    },
    exercise: {
      description:
        "Kompletní video od A do Z - představení tvého salónu a tvé práce. Použij všechno, co jsi se naučila!",
      deliverable: "Finální video (1-2 minuty) - plánování, natáčení, střih, barvy, zvuk",
    },
    tip: "Tady předveď všechno co umíš! Tohle video ti pak může sloužit i na sociální sítě.",
    consultation: "Slavnostní promítání a rozbor tvého finálního projektu!",
  },
]
