const GameData = {
  config: {
    sectionsTotal: 5,
    bypassCost: 20,
    startingXP: 0,
    quarantineRequired: 2
  },

  regions: [
    {
      id: "section_01", sectionNum: 1, name: "01: Základní soustavy",
      color: "#00d2ff", unlockAfter: null
    },
    {
      id: "section_02", sectionNum: 2, name: "02: Střední obtížnost",
      color: "#7c5cfc", unlockAfter: "section_01"
    },
    {
      id: "section_03", sectionNum: 3, name: "03: Pokročilé soustavy",
      color: "#f7b84f", unlockAfter: "section_02"
    },
    {
      id: "section_04", sectionNum: 4, name: "04: Boss soustavy",
      color: "#ff3b6a", unlockAfter: "section_03"
    },
    {
      id: "section_05", sectionNum: 5, name: "05: Zlomkové soustavy",
      color: "#e056a0", unlockAfter: "section_04"
    },
    {
      id: "quarantine", name: "KARANTÉNA",
      color: "#ff3b6a", hidden: true
    }
  ],

  questions: [
    // ==========================================
    // SEKCE 01 — Základní lineární soustavy
    // Všechny: type "open_xy", student zadává x= a y=
    // ==========================================
    {
      id: "q_sr_01", regionId: "section_01", type: "open_xy",
      monsterName: "FW-01A: Sčítací metoda",
      visual_color: "#00d2ff", visual_symbol: "x+y", points: 3,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} 2x + y = 7 \\\\ x - y = 2 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 3, y: 1 },
      reward: { xp: 15 },
      variants: {
        A: { formula: "$$\\begin{cases} 2x + y = 7 \\\\ x - y = 2 \\end{cases}$$", solution: { x: 3, y: 1 } },
        B: { formula: "$$\\begin{cases} 3x + y = 9 \\\\ x - y = -1 \\end{cases}$$", solution: { x: 2, y: 3 } },
        C: { formula: "$$\\begin{cases} 2x + y = 11 \\\\ x - 2y = -2 \\end{cases}$$", solution: { x: 4, y: 3 } },
        D: { formula: "$$\\begin{cases} 3x + 2y = 16 \\\\ x - y = -3 \\end{cases}$$", solution: { x: 2, y: 5 } }
      }
    },
    {
      id: "q_sr_02", regionId: "section_01", type: "open_xy",
      monsterName: "FW-01B: Dosazovací metoda",
      visual_color: "#00d2ff", visual_symbol: "x=", points: 3,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} y = 2x - 1 \\\\ 3x + y = 14 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 3, y: 5 },
      reward: { xp: 15 },
      variants: {
        A: { formula: "$$\\begin{cases} y = 2x - 1 \\\\ 3x + y = 14 \\end{cases}$$", solution: { x: 3, y: 5 } },
        B: { formula: "$$\\begin{cases} y = 3x - 2 \\\\ 2x + y = 8 \\end{cases}$$", solution: { x: 2, y: 4 } },
        C: { formula: "$$\\begin{cases} y = 2x - 3 \\\\ 4x + y = 15 \\end{cases}$$", solution: { x: 3, y: 3 } },
        D: { formula: "$$\\begin{cases} y = 2x - 5 \\\\ 3x + y = 15 \\end{cases}$$", solution: { x: 4, y: 3 } }
      }
    },
    {
      id: "q_sr_03", regionId: "section_01", type: "open_xy",
      monsterName: "FW-01C: Záporné koeficienty",
      visual_color: "#00d2ff", visual_symbol: "-x", points: 3,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} x + 3y = 10 \\\\ 2x - y = 6 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 4, y: 2 },
      reward: { xp: 15 },
      variants: {
        A: { formula: "$$\\begin{cases} x + 3y = 10 \\\\ 2x - y = 6 \\end{cases}$$", solution: { x: 4, y: 2 } },
        B: { formula: "$$\\begin{cases} x + 2y = 11 \\\\ 3x - y = 12 \\end{cases}$$", solution: { x: 5, y: 3 } },
        C: { formula: "$$\\begin{cases} x + 4y = 14 \\\\ 2x - y = 10 \\end{cases}$$", solution: { x: 6, y: 2 } },
        D: { formula: "$$\\begin{cases} x + 2y = 14 \\\\ 3x - y = 7 \\end{cases}$$", solution: { x: 4, y: 5 } }
      }
    },
    {
      id: "q_sr_04", regionId: "section_01", type: "open_xy",
      monsterName: "FW-01D: Násobení rovnic",
      visual_color: "#00d2ff", visual_symbol: "2·", points: 4,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} 3x + 2y = 12 \\\\ 2x + 3y = 13 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 2, y: 3 },
      reward: { xp: 20 },
      variants: {
        A: { formula: "$$\\begin{cases} 3x + 2y = 12 \\\\ 2x + 3y = 13 \\end{cases}$$", solution: { x: 2, y: 3 } },
        B: { formula: "$$\\begin{cases} 3x + 2y = 18 \\\\ 2x + 3y = 17 \\end{cases}$$", solution: { x: 4, y: 3 } },
        C: { formula: "$$\\begin{cases} 4x + 3y = 23 \\\\ 3x + 4y = 26 \\end{cases}$$", solution: { x: 2, y: 5 } },
        D: { formula: "$$\\begin{cases} 5x + 2y = 23 \\\\ 2x + 5y = 26 \\end{cases}$$", solution: { x: 3, y: 4 } }
      }
    },
    {
      id: "q_sr_05", regionId: "section_01", type: "open_xy",
      monsterName: "FW-01E: Porovnávací metoda",
      visual_color: "#00d2ff", visual_symbol: "y=y", points: 3,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} x + y = 8 \\\\ x - y = 2 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 5, y: 3 },
      reward: { xp: 15 },
      variants: {
        A: { formula: "$$\\begin{cases} x + y = 8 \\\\ x - y = 2 \\end{cases}$$", solution: { x: 5, y: 3 } },
        B: { formula: "$$\\begin{cases} x + y = 10 \\\\ x - y = 4 \\end{cases}$$", solution: { x: 7, y: 3 } },
        C: { formula: "$$\\begin{cases} x + y = 8 \\\\ x - y = 4 \\end{cases}$$", solution: { x: 6, y: 2 } },
        D: { formula: "$$\\begin{cases} x + y = 13 \\\\ x - y = 3 \\end{cases}$$", solution: { x: 8, y: 5 } }
      }
    },

    // ==========================================
    // SEKCE 02 — Střední obtížnost
    // ==========================================
    {
      id: "q_sr_06", regionId: "section_02", type: "open_xy",
      monsterName: "FW-02A: Závorky v rovnicích",
      visual_color: "#7c5cfc", visual_symbol: "()", points: 4,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} 2(x - 1) + y = 5 \\\\ x + 3(y + 2) = 17 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 2, y: 3 },
      reward: { xp: 20 },
      variants: {
        A: { formula: "$$\\begin{cases} 2(x-1) + y = 5 \\\\ x + 3(y+2) = 17 \\end{cases}$$", solution: { x: 2, y: 3 } },
        B: { formula: "$$\\begin{cases} 3(x-2) + y = 7 \\\\ x + 2(y+1) = 13 \\end{cases}$$", solution: { x: 3, y: 4 } },
        C: { formula: "$$\\begin{cases} 2(x-3) + y = 6 \\\\ x + 2(y+3) = 15 \\end{cases}$$", solution: { x: 5, y: 2 } },
        D: { formula: "$$\\begin{cases} 2(x-1) + 2y = 12 \\\\ x + 3(y+2) = 19 \\end{cases}$$", solution: { x: 4, y: 3 } }
      }
    },
    {
      id: "q_sr_07", regionId: "section_02", type: "open_xy",
      monsterName: "FW-02B: Zlomkové koeficienty",
      visual_color: "#7c5cfc", visual_symbol: "½", points: 5,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} \\dfrac{x}{2} + \\dfrac{y}{3} = 4 \\\\ x + y = 10 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 4, y: 6 },
      reward: { xp: 25 },
      variants: {
        A: { formula: "$$\\begin{cases} \\dfrac{x}{2} + \\dfrac{y}{3} = 4 \\\\ x + y = 10 \\end{cases}$$", solution: { x: 4, y: 6 } },
        B: { formula: "$$\\begin{cases} \\dfrac{x}{3} + \\dfrac{y}{2} = 4 \\\\ x + y = 10 \\end{cases}$$", solution: { x: 6, y: 4 } },
        C: { formula: "$$\\begin{cases} \\dfrac{x}{2} + \\dfrac{y}{5} = 4 \\\\ x + y = 11 \\end{cases}$$", solution: { x: 6, y: 5 } },
        D: { formula: "$$\\begin{cases} \\dfrac{x}{4} + \\dfrac{y}{3} = 4 \\\\ x + y = 14 \\end{cases}$$", solution: { x: 8, y: 6 } }
      }
    },
    {
      id: "q_sr_08", regionId: "section_02", type: "open_xy",
      monsterName: "FW-02C: Desetinná čísla",
      visual_color: "#7c5cfc", visual_symbol: "0.5", points: 4,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} 0{,}5x + y = 4 \\\\ x + 0{,}5y = 5 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 4, y: 2 },
      reward: { xp: 20 },
      variants: {
        A: { formula: "$$\\begin{cases} 0{,}5x + y = 4 \\\\ x + 0{,}5y = 5 \\end{cases}$$", solution: { x: 4, y: 2 } },
        B: { formula: "$$\\begin{cases} 0{,}5x + y = 7 \\\\ x + 0{,}5y = 8 \\end{cases}$$", solution: { x: 6, y: 4 } },
        C: { formula: "$$\\begin{cases} 0{,}5x + 2y = 7 \\\\ x + 0{,}5y = 3{,}5 \\end{cases}$$", solution: { x: 2, y: 3 } },
        D: { formula: "$$\\begin{cases} 1{,}5x + y = 7 \\\\ x + 0{,}5y = 4 \\end{cases}$$", solution: { x: 2, y: 4 } }
      }
    },
    {
      id: "q_sr_09", regionId: "section_02", type: "open_xy",
      monsterName: "FW-02D: Větší koeficienty",
      visual_color: "#7c5cfc", visual_symbol: "5x", points: 5,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} 5x - 2y = 11 \\\\ 3x + 4y = 17 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 3, y: 2 },
      reward: { xp: 25 },
      variants: {
        A: { formula: "$$\\begin{cases} 5x - 2y = 11 \\\\ 3x + 4y = 17 \\end{cases}$$", solution: { x: 3, y: 2 } },
        B: { formula: "$$\\begin{cases} 4x - 3y = 6 \\\\ 2x + 5y = 16 \\end{cases}$$", solution: { x: 3, y: 2 } },
        C: { formula: "$$\\begin{cases} 5x - 2y = 4 \\\\ 3x + 4y = 18 \\end{cases}$$", solution: { x: 2, y: 3 } },
        D: { formula: "$$\\begin{cases} 7x - 3y = 9 \\\\ 2x + 5y = 26 \\end{cases}$$", solution: { x: 3, y: 4 } }
      }
    },
    {
      id: "q_sr_10", regionId: "section_02", type: "open_xy",
      monsterName: "FW-02E: Záporné řešení",
      visual_color: "#7c5cfc", visual_symbol: "-y", points: 4,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} x + y = 1 \\\\ 2x - y = 8 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 3, y: -2 },
      reward: { xp: 20 },
      variants: {
        A: { formula: "$$\\begin{cases} x + y = 1 \\\\ 2x - y = 8 \\end{cases}$$", solution: { x: 3, y: -2 } },
        B: { formula: "$$\\begin{cases} x + y = -1 \\\\ 2x - y = 7 \\end{cases}$$", solution: { x: 2, y: -3 } },
        C: { formula: "$$\\begin{cases} x + y = -1 \\\\ 3x - y = 17 \\end{cases}$$", solution: { x: 4, y: -5 } },
        D: { formula: "$$\\begin{cases} 2x + y = 2 \\\\ x - y = 7 \\end{cases}$$", solution: { x: 3, y: -4 } }
      }
    },

    // ==========================================
    // SEKCE 03 — Pokročilé lineární soustavy
    // ==========================================
    {
      id: "q_sr_11", regionId: "section_03", type: "open_xy",
      monsterName: "FW-03A: Tři závorky",
      visual_color: "#f7b84f", visual_symbol: "()()", points: 5,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} 3(x - 1) + 2(y + 2) = 8 \\\\ 2(x + 2) - (y - 1) = 12 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 3, y: -1 },
      reward: { xp: 25 },
      variants: {
        A: { formula: "$$\\begin{cases} 3(x-1) + 2(y+2) = 8 \\\\ 2(x+2) - (y-1) = 12 \\end{cases}$$", solution: { x: 3, y: -1 } },
        B: { formula: "$$\\begin{cases} 2(x-1) + 3(y+1) = 3 \\\\ 3(x+1) - (y-2) = 19 \\end{cases}$$", solution: { x: 4, y: -2 } },
        C: { formula: "$$\\begin{cases} 3(x-2) + 2(y+3) = 9 \\\\ 2(x+1) - (y-1) = 16 \\end{cases}$$", solution: { x: 5, y: -3 } },
        D: { formula: "$$\\begin{cases} 2(x-1) + 3(y+2) = 16 \\\\ 2(x+3) - (y-1) = 11 \\end{cases}$$", solution: { x: 3, y: 2 } }
      }
    },
    {
      id: "q_sr_12", regionId: "section_03", type: "open_xy",
      monsterName: "FW-03B: Zlomky oboustranné",
      visual_color: "#f7b84f", visual_symbol: "⅓+½", points: 6,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} \\dfrac{x}{3} + \\dfrac{y}{2} = 4 \\\\[6pt] \\dfrac{x}{2} - \\dfrac{y}{4} = 2 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 6, y: 4 },
      reward: { xp: 30 },
      variants: {
        A: { formula: "$$\\begin{cases} \\dfrac{x}{3} + \\dfrac{y}{2} = 4 \\\\[6pt] \\dfrac{x}{2} - \\dfrac{y}{4} = 2 \\end{cases}$$", solution: { x: 6, y: 4 } },
        B: { formula: "$$\\begin{cases} \\dfrac{x}{2} + \\dfrac{y}{3} = 5 \\\\[6pt] \\dfrac{x}{3} - \\dfrac{y}{6} = 1 \\end{cases}$$", solution: { x: 6, y: 6 } },
        C: { formula: "$$\\begin{cases} \\dfrac{x}{4} + \\dfrac{y}{2} = 4 \\\\[6pt] \\dfrac{x}{2} - \\dfrac{y}{4} = 3 \\end{cases}$$", solution: { x: 8, y: 4 } },
        D: { formula: "$$\\begin{cases} \\dfrac{x}{3} + \\dfrac{y}{4} = 4 \\\\[6pt] \\dfrac{x}{2} - \\dfrac{y}{8} = 2 \\end{cases}$$", solution: { x: 6, y: 8 } }
      }
    },
    {
      id: "q_sr_13", regionId: "section_03", type: "open_xy",
      monsterName: "FW-03C: Velké koeficienty",
      visual_color: "#f7b84f", visual_symbol: "4x+3y", points: 5,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} 4x + 3y = -1 \\\\ 5x - 2y = 16 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 2, y: -3 },
      reward: { xp: 25 },
      variants: {
        A: { formula: "$$\\begin{cases} 4x + 3y = -1 \\\\ 5x - 2y = 16 \\end{cases}$$", solution: { x: 2, y: -3 } },
        B: { formula: "$$\\begin{cases} 3x + 4y = -10 \\\\ 5x - 2y = 18 \\end{cases}$$", solution: { x: 2, y: -4 } },
        C: { formula: "$$\\begin{cases} 4x + 3y = 6 \\\\ 5x - 2y = 19 \\end{cases}$$", solution: { x: 3, y: -2 } },
        D: { formula: "$$\\begin{cases} 6x - 5y = 8 \\\\ 3x + 4y = -22 \\end{cases}$$", solution: { x: -2, y: -4 } }
      }
    },
    {
      id: "q_sr_14", regionId: "section_03", type: "open_xy",
      monsterName: "FW-03D: Závorky a zlomky",
      visual_color: "#f7b84f", visual_symbol: "()/n", points: 6,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} \\dfrac{x + 2y}{4} = 2 \\\\[6pt] \\dfrac{3x - y}{2} = 5 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 4, y: 2 },
      reward: { xp: 30 },
      variants: {
        A: { formula: "$$\\begin{cases} \\dfrac{x + 2y}{4} = 2 \\\\[6pt] \\dfrac{3x - y}{2} = 5 \\end{cases}$$", solution: { x: 4, y: 2 } },
        B: { formula: "$$\\begin{cases} \\dfrac{x + 2y}{2} = 5 \\\\[6pt] \\dfrac{3x - y}{3} = 3 \\end{cases}$$", solution: { x: 4, y: 3 } },
        C: { formula: "$$\\begin{cases} \\dfrac{2x + y}{3} = 5 \\\\[6pt] \\dfrac{x - 2y}{2} = 0 \\end{cases}$$", solution: { x: 6, y: 3 } },
        D: { formula: "$$\\begin{cases} \\dfrac{x + 3y}{4} = 5 \\\\[6pt] \\dfrac{2x - y}{3} = 4 \\end{cases}$$", solution: { x: 8, y: 4 } }
      }
    },
    {
      id: "q_sr_15", regionId: "section_03", type: "open_xy",
      monsterName: "FW-03E: Obojí záporné",
      visual_color: "#f7b84f", visual_symbol: "-x,-y", points: 5,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} 3x - y = -1 \\\\ 2x + 3y = -19 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: -2, y: -5 },
      reward: { xp: 25 },
      variants: {
        A: { formula: "$$\\begin{cases} 3x - y = -1 \\\\ 2x + 3y = -19 \\end{cases}$$", solution: { x: -2, y: -5 } },
        B: { formula: "$$\\begin{cases} 3x - y = -5 \\\\ 2x + 3y = -18 \\end{cases}$$", solution: { x: -3, y: -4 } },
        C: { formula: "$$\\begin{cases} 4x - y = -5 \\\\ 3x + 2y = -12 \\end{cases}$$", solution: { x: -2, y: -3 } },
        D: { formula: "$$\\begin{cases} 3x - 2y = -5 \\\\ 2x + 3y = -12 \\end{cases}$$", solution: { x: -3, y: -2 } }
      }
    },

    // ==========================================
    // SEKCE 04 — Boss soustavy (těžké lineární + nelineární)
    // ==========================================
    {
      id: "q_sr_16", regionId: "section_04", type: "open_xy",
      monsterName: "FW-04A: Velké koeficienty",
      visual_color: "#ff3b6a", visual_symbol: "7x", points: 6,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} 7x - 3y = 6 \\\\ 4x + 5y = 37 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 3, y: 5 },
      reward: { xp: 30 },
      variants: {
        A: { formula: "$$\\begin{cases} 7x - 3y = 6 \\\\ 4x + 5y = 37 \\end{cases}$$", solution: { x: 3, y: 5 } },
        B: { formula: "$$\\begin{cases} 7x - 3y = 19 \\\\ 4x + 5y = 31 \\end{cases}$$", solution: { x: 4, y: 3 } },
        C: { formula: "$$\\begin{cases} 6x - 5y = 20 \\\\ 3x + 7y = 29 \\end{cases}$$", solution: { x: 5, y: 2 } },
        D: { formula: "$$\\begin{cases} 7x - 3y = 2 \\\\ 4x + 5y = 28 \\end{cases}$$", solution: { x: 2, y: 4 } }
      }
    },
    {
      id: "q_sr_17", regionId: "section_04", type: "open_xy",
      monsterName: "FW-04B: Zlomky + závorky",
      visual_color: "#ff3b6a", visual_symbol: "(x-2)/3", points: 7,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} \\dfrac{x - 2}{3} + y = 4 \\\\[6pt] \\dfrac{x}{4} - \\dfrac{y + 1}{3} = 1 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 8, y: 2 },
      reward: { xp: 35 },
      variants: {
        A: { formula: "$$\\begin{cases} \\dfrac{x-2}{3} + y = 4 \\\\[6pt] \\dfrac{x}{4} - \\dfrac{y+1}{3} = 1 \\end{cases}$$", solution: { x: 8, y: 2 } },
        B: { formula: "$$\\begin{cases} \\dfrac{x-2}{4} + y = 3 \\\\[6pt] \\dfrac{x}{3} - \\dfrac{y+1}{3} = 1 \\end{cases}$$", solution: { x: 6, y: 2 } },
        C: { formula: "$$\\begin{cases} \\dfrac{x-1}{4} + y = 6 \\\\[6pt] \\dfrac{x}{3} - \\dfrac{y+2}{3} = 1 \\end{cases}$$", solution: { x: 9, y: 4 } },
        D: { formula: "$$\\begin{cases} \\dfrac{x-2}{4} + y = 4 \\\\[6pt] \\dfrac{x}{2} - \\dfrac{y+3}{3} = 1 \\end{cases}$$", solution: { x: 6, y: 3 } }
      }
    },
    {
      id: "q_sr_18", regionId: "section_04", type: "open_xy",
      monsterName: "FW-04C: Desetinné koeficienty",
      visual_color: "#ff3b6a", visual_symbol: "0.3x", points: 6,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} 0{,}3x + 0{,}2y = 2{,}4 \\\\ 0{,}5x - 0{,}1y = 1{,}4 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 4, y: 6 },
      reward: { xp: 30 },
      variants: {
        A: { formula: "$$\\begin{cases} 0{,}3x + 0{,}2y = 2{,}4 \\\\ 0{,}5x - 0{,}1y = 1{,}4 \\end{cases}$$", solution: { x: 4, y: 6 } },
        B: { formula: "$$\\begin{cases} 0{,}3x + 0{,}2y = 2{,}4 \\\\ 0{,}5x - 0{,}1y = 2{,}7 \\end{cases}$$", solution: { x: 6, y: 3 } },
        C: { formula: "$$\\begin{cases} 0{,}4x + 0{,}3y = 2{,}4 \\\\ 0{,}2x - 0{,}1y = 0{,}2 \\end{cases}$$", solution: { x: 3, y: 4 } },
        D: { formula: "$$\\begin{cases} 0{,}3x + 0{,}2y = 1{,}6 \\\\ 0{,}5x - 0{,}1y = 0{,}5 \\end{cases}$$", solution: { x: 2, y: 5 } }
      }
    },
    {
      id: "q_sr_19", regionId: "section_04", type: "open_xy",
      monsterName: "FW-04D: Rozdíl čtverců",
      visual_color: "#ff3b6a", visual_symbol: "x²-y²", points: 7,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} x - y = 3 \\\\ x^2 - y^2 = 21 \\end{cases}$$",
      instruction: "Nápověda: \\(x^2 - y^2 = (x-y)(x+y)\\). Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 5, y: 2 },
      reward: { xp: 35 },
      variants: {
        A: { formula: "$$\\begin{cases} x - y = 3 \\\\ x^2 - y^2 = 21 \\end{cases}$$", solution: { x: 5, y: 2 } },
        B: { formula: "$$\\begin{cases} x - y = 4 \\\\ x^2 - y^2 = 40 \\end{cases}$$", solution: { x: 7, y: 3 } },
        C: { formula: "$$\\begin{cases} x - y = 2 \\\\ x^2 - y^2 = 20 \\end{cases}$$", solution: { x: 6, y: 4 } },
        D: { formula: "$$\\begin{cases} x - y = 3 \\\\ x^2 - y^2 = 39 \\end{cases}$$", solution: { x: 8, y: 5 } }
      }
    },
    {
      id: "q_sr_20", regionId: "section_04", type: "open_xy",
      monsterName: "FW-04E: Záporné řešení",
      visual_color: "#ff3b6a", visual_symbol: "±", points: 6,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} 5x + 2y = 3 \\\\ 3x - 4y = -19 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: -1, y: 4 },
      reward: { xp: 30 },
      variants: {
        A: { formula: "$$\\begin{cases} 5x + 2y = 3 \\\\ 3x - 4y = -19 \\end{cases}$$", solution: { x: -1, y: 4 } },
        B: { formula: "$$\\begin{cases} 5x + 2y = -4 \\\\ 3x - 4y = -18 \\end{cases}$$", solution: { x: -2, y: 3 } },
        C: { formula: "$$\\begin{cases} 4x + 3y = -6 \\\\ 5x - 2y = -19 \\end{cases}$$", solution: { x: -3, y: 2 } },
        D: { formula: "$$\\begin{cases} 5x + 2y = 4 \\\\ 3x - 4y = 18 \\end{cases}$$", solution: { x: 2, y: -3 } }
      }
    },

    // ==========================================
    // SEKCE 05 — Zlomkové soustavy (fixní, bez variant)
    // ==========================================
    {
      id: "q_sr_21", regionId: "section_05", type: "open_xy",
      monsterName: "FW-05A: Zlomky a součet",
      visual_color: "#e056a0", visual_symbol: "x/5", points: 7,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} \\dfrac{x+y}{5} + \\dfrac{y}{5} = -2 \\\\ \\dfrac{2x - y}{3} - \\dfrac{3x}{4} = \\dfrac{3}{2} \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: -2, y: -4 },
      reward: { xp: 35 }
    },
    {
      id: "q_sr_22", regionId: "section_05", type: "open_xy",
      monsterName: "FW-05B: Sedmičky a pětky",
      visual_color: "#e056a0", visual_symbol: "x/7", points: 7,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} \\dfrac{2x+1}{5} - \\dfrac{3y+2}{7} = 2y - x \\\\ \\dfrac{3x-1}{4} + \\dfrac{7y+2}{6} = 2x - y \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 7, y: 4 },
      reward: { xp: 35 }
    },
    {
      id: "q_sr_23", regionId: "section_05", type: "open_xy",
      monsterName: "FW-05C: Třetiny a čtvrtiny",
      visual_color: "#e056a0", visual_symbol: "x/3", points: 7,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} \\dfrac{x+1}{3} - \\dfrac{y+2}{4} = \\dfrac{2(x-y)}{5} \\\\ \\dfrac{x-3}{4} - \\dfrac{y-3}{3} = 2y - x \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 11, y: 6 },
      reward: { xp: 35 }
    },
    {
      id: "q_sr_24", regionId: "section_05", type: "open_xy",
      monsterName: "FW-05D: Pětiny a třetiny",
      visual_color: "#e056a0", visual_symbol: "x/5", points: 7,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} \\dfrac{3x - 2y}{5} + \\dfrac{5x - 3y}{3} = x + 1 \\\\ \\dfrac{2x - 3y}{3} + \\dfrac{4x - 3y}{3} = y \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 3, y: 2 },
      reward: { xp: 35 }
    },
    {
      id: "q_sr_25", regionId: "section_05", type: "open_xy",
      monsterName: "FW-05E: Trojčlenné zlomky",
      visual_color: "#e056a0", visual_symbol: "xyz/n", points: 7,
      question: "Řešte soustavu rovnic:",
      formula: "$$\\begin{cases} \\dfrac{2x - y + 3}{3} - \\dfrac{x - 2y + 3}{4} = 4 \\\\ \\dfrac{3x - 4y + 3}{4} + \\dfrac{4x - 2y - 9}{3} = 4 \\end{cases}$$",
      instruction: "Zadejte hodnoty \\(x\\) a \\(y\\).",
      solution: { x: 7, y: 5 },
      reward: { xp: 35 }
    },

    // ==========================================
    // KARANTÉNA — jednoduché rovnice o jedné neznámé
    // type "open_single" — student zadává jen x=
    // ==========================================
    {
      id: "q_quar_01", regionId: "quarantine", type: "open_single",
      monsterName: "DIAG-01: Lineární rovnice",
      visual_color: "#ff3b6a", visual_symbol: "x", points: 0,
      isQuarantine: true,
      question: "Řešte rovnici:", formula: "$$3x + 7 = 22$$",
      instruction: "Zadejte hodnotu \\(x\\).",
      solution: { x: 5 },
      reward: { xp: 0 }
    },
    {
      id: "q_quar_02", regionId: "quarantine", type: "open_single",
      monsterName: "DIAG-02: Rovnice se závorkou",
      visual_color: "#ff3b6a", visual_symbol: "(x)", points: 0,
      isQuarantine: true,
      question: "Řešte rovnici:", formula: "$$2(x - 3) = 10$$",
      instruction: "Zadejte hodnotu \\(x\\).",
      solution: { x: 8 },
      reward: { xp: 0 }
    },
    {
      id: "q_quar_03", regionId: "quarantine", type: "open_single",
      monsterName: "DIAG-03: Zlomková rovnice",
      visual_color: "#ff3b6a", visual_symbol: "x/2", points: 0,
      isQuarantine: true,
      question: "Řešte rovnici:", formula: "$$\\frac{x}{3} + 4 = 7$$",
      instruction: "Zadejte hodnotu \\(x\\).",
      solution: { x: 9 },
      reward: { xp: 0 }
    },
    {
      id: "q_quar_04", regionId: "quarantine", type: "open_single",
      monsterName: "DIAG-04: Neznámá na obou stranách",
      visual_color: "#ff3b6a", visual_symbol: "x=x", points: 0,
      isQuarantine: true,
      question: "Řešte rovnici:", formula: "$$5x - 3 = 2x + 9$$",
      instruction: "Zadejte hodnotu \\(x\\).",
      solution: { x: 4 },
      reward: { xp: 0 }
    },
    {
      id: "q_quar_05", regionId: "quarantine", type: "open_single",
      monsterName: "DIAG-05: Záporný výsledek",
      visual_color: "#ff3b6a", visual_symbol: "-x", points: 0,
      isQuarantine: true,
      question: "Řešte rovnici:", formula: "$$4x + 20 = 8$$",
      instruction: "Zadejte hodnotu \\(x\\).",
      solution: { x: -3 },
      reward: { xp: 0 }
    },
    {
      id: "q_quar_06", regionId: "quarantine", type: "open_single",
      monsterName: "DIAG-06: Distributivní zákon",
      visual_color: "#ff3b6a", visual_symbol: "a(b+c)", points: 0,
      isQuarantine: true,
      question: "Řešte rovnici:", formula: "$$3(2x + 1) - 5 = 16$$",
      instruction: "Zadejte hodnotu \\(x\\).",
      solution: { x: 3 },
      reward: { xp: 0 }
    },
    {
      id: "q_quar_07", regionId: "quarantine", type: "open_single",
      monsterName: "DIAG-07: Dvojnásobek",
      visual_color: "#ff3b6a", visual_symbol: "2x", points: 0,
      isQuarantine: true,
      question: "Řešte rovnici:", formula: "$$7 - 2x = 1$$",
      instruction: "Zadejte hodnotu \\(x\\).",
      solution: { x: 3 },
      reward: { xp: 0 }
    },
    {
      id: "q_quar_08", regionId: "quarantine", type: "open_single",
      monsterName: "DIAG-08: Dvojité závorky",
      visual_color: "#ff3b6a", visual_symbol: "2()", points: 0,
      isQuarantine: true,
      question: "Řešte rovnici:", formula: "$$4(x + 2) - 2(x - 1) = 18$$",
      instruction: "Zadejte hodnotu \\(x\\).",
      solution: { x: 4 },
      reward: { xp: 0 }
    },
    {
      id: "q_quar_09", regionId: "quarantine", type: "open_single",
      monsterName: "DIAG-09: Absolutní hodnota",
      visual_color: "#ff3b6a", visual_symbol: "|x|", points: 0,
      isQuarantine: true,
      question: "Řešte rovnici:", formula: "$$|x - 2| = 5$$",
      instruction: "Určete součet všech řešení. Zadejte číslo.",
      solution: { x: 4 },
      reward: { xp: 0 }
    },
    {
      id: "q_quar_10", regionId: "quarantine", type: "open_single",
      monsterName: "DIAG-10: Jednoduchý zlomek",
      visual_color: "#ff3b6a", visual_symbol: "a/b", points: 0,
      isQuarantine: true,
      question: "Řešte rovnici:", formula: "$$\\frac{2x + 1}{5} = 3$$",
      instruction: "Zadejte hodnotu \\(x\\).",
      solution: { x: 7 },
      reward: { xp: 0 }
    },
  ]
};
