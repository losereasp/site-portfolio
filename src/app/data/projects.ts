export interface Project {
  title: string;
  category: string;
  categoryEn: string;
  categoryRu: string;
  roleEn: string;
  roleRu: string;
  thematicHeader?: string;
  thematicHeaderEn?: string;
  thematicHeaderRu?: string;
  description: string;
  descriptionEn: string;
  descriptionRu: string;
  software: string[];
  heroImage: string;
  hoverVideo?: string;
  showcaseVideo?: string;
  breakdownVideo?: string;
  beforeImage?: string;
  afterImage?: string;
  beforeVideo?: string;
  afterVideo?: string;
  modelPath?: string;
  youtubeId?: string;
  storyboardImage?: string;
  styleframes?: string[];
  assets: string[];
}

export const PROJECT_ORDER = [
  "echoes-of-kalyazin",
  "last-mechanic",
  "frost-core",
  "the-visit",
  "rampage-rally",
  "stanley-bottle",
] as const;

export type ProjectSlug = (typeof PROJECT_ORDER)[number];

export const PROJECT_METADATA: Record<ProjectSlug, { index: string; year: string }> = {
  "echoes-of-kalyazin": { index: "01", year: "2026" },
  "last-mechanic": { index: "02", year: "2026" },
  "frost-core": { index: "03", year: "2026" },
  "the-visit": { index: "04", year: "2026" },
  "rampage-rally": { index: "05", year: "2025" },
  "stanley-bottle": { index: "06", year: "2024" },
};

export const PROJECTS_DATA: Record<ProjectSlug, Project> = {
  "echoes-of-kalyazin": {
    title: "ECHOES OF KALYAZIN",
    category: "ENVIRONMENT ART",
    categoryEn: "ENVIRONMENT ART",
    categoryRu: "3D ОКРУЖЕНИЕ",
    roleEn: "Solo // Environment, Solaris, Comp",
    roleRu: "Соло // Окружение, Solaris, Композ",
    description: "A post-apocalyptic scene set in an abandoned village: a lone wanderer walking down a muddy road between decaying izbas and an overgrown stone bell tower. On the horizon looms the colossal dish of the RT-64 radio telescope, listening to dead frequencies. Blocked, assembled, and scattered in Houdini Solaris (USD / Karma), with Blender used as auxiliary software, and final atmosphere and compositing in Nuke.",
    descriptionEn: "A post-apocalyptic scene set in an abandoned village: a lone wanderer walking down a muddy road between decaying izbas and an overgrown stone bell tower. On the horizon looms the colossal dish of the RT-64 radio telescope, listening to dead frequencies. Blocked, assembled, and scattered in Houdini Solaris (USD / Karma), with Blender used as auxiliary software, and final atmosphere and compositing in Nuke.",
    descriptionRu: "Постапокалиптическая сцена в заброшенной деревне: одинокий путник на разбитой колее среди полуразрушенных изб и заросшей старинной колокольни. На горизонте возвышается колоссальная чаша радиотелескопа РТ-64, улавливающая сигналы мертвого эфира. Блокинг, сборка сцены и скаттеринг выполнены в Houdini Solaris (USD / Karma), Blender использовался как вспомогательный софт, финальный композ и атмосфера собраны в Nuke.",
    software: ["Houdini", "Solaris / Karma", "Blender", "Nuke"],
    heroImage: "/kalyazin_hero.webp",
    breakdownVideo: "/kalyazin_breakdown.mp4",
    beforeImage: "/kalyazin_clay.webp",
    afterImage: "/kalyazin_final.webp",
    assets: [
      "/kalyazin_beauty.webp",
      "/kalyazin_blocking.webp",
      "/kalyazin_houdini_graph.webp",
      "/kalyazin_nuke_graph.webp",
      "/kalyazin_reference.webp"
    ]
  },
  "last-mechanic": {
    title: "THE LAST MECHANIC",
    category: "3D ANIMATION & CINEMATICS",
    categoryEn: "3D ANIMATION & CINEMATICS",
    categoryRu: "СИНЕМАТИК И АНИМАЦИЯ",
    roleEn: "Solo // Animation, Lookdev, UE5",
    roleRu: "Соло // Анимация, Lookdev, UE5",
    thematicHeader: "Gauntlet of Gods",
    thematicHeaderEn: "Gauntlet of Gods",
    thematicHeaderRu: "Gauntlet of Gods",
    description: "Entry for the Pwnisher 'Gauntlet of Gods' challenge. An experienced mechanic revives a seemingly dead motorcycle: tightening the final component, a confident thump of the fist, and the engine comes alive. Crafted in Unreal Engine 5 in a grounded comic realism aesthetic.",
    descriptionEn: "Entry for the Pwnisher 'Gauntlet of Gods' challenge. An experienced mechanic revives a seemingly dead motorcycle: tightening the final component, a confident thump of the fist, and the engine comes alive. Crafted in Unreal Engine 5 in a grounded comic realism aesthetic.",
    descriptionRu: "Проект для челленджа Pwnisher «Gauntlet of Gods». История опытного механика, который возвращает к жизни безнадёжный мотоцикл: один точный удар кулаком — и мёртвый мотор оживает. Собрано в Unreal Engine 5 в стилистике приземлённого комиксного реализма (grounded comic realism).",
    software: ["Unreal Engine", "Blender", "Substance Painter", "Cascadeur", "After Effects"],
    heroImage: "/last_mechanic_hero.webp",
    hoverVideo: "/last_mechanic_hover.mp4",
    showcaseVideo: "/last_mechanic_showcase.mp4",
    breakdownVideo: "/last_mechanic_breakdown.mp4",
    beforeImage: "/last_mechanic_before.webp",
    afterImage: "/last_mechanic_after.webp",
    assets: [
      "/last_mechanic_cascadeur.mp4",
      "/last_mechanic_blender.mp4",
      "/last_mechanic_painter.mp4",
      "/last_mechanic_ue5.mp4"
    ]
  },
  "frost-core": {
    title: "FROST CORE",
    category: "ENVIRONMENT ART",
    categoryEn: "ENVIRONMENT ART",
    categoryRu: "3D ОКРУЖЕНИЕ",
    roleEn: "Solo // Environment, Lighting, UE5",
    roleRu: "Соло // Окружение, Свет, UE5",
    thematicHeader: "Climate Shift",
    thematicHeaderEn: "Climate Shift",
    thematicHeaderRu: "Климатический сдвиг",
    description: "My debut project in Unreal Engine 5, created as part of my learning journey. The work is inspired by the grim atmosphere and aesthetic of Frostpunk. In this scene, I focused on building a dense cinematic environment and mastering high-contrast lighting.",
    descriptionEn: "My debut project in Unreal Engine 5, created as part of my learning journey. The work is inspired by the grim atmosphere and aesthetic of Frostpunk. In this scene, I focused on building a dense cinematic environment and mastering high-contrast lighting.",
    descriptionRu: "Первый проект в Unreal Engine 5. Собрал его в процессе обучения, хотел погонять атмосферу Frostpunk и контрастный свет. В итоге получилась плотная зимняя сцена с индустриальным настроением.",
    software: ["Unreal Engine", "Blender", "Cascadeur", "Substance Painter", "After Effects"],
    heroImage: "/frost_core_after.jpg",
    hoverVideo: "/frost_core_hover.mp4", // Restored original with sound
    beforeImage: "/frost_core_before.webp", // Using optimized WebP
    afterImage: "/frost_core_after.jpg",   // Restored high-quality JPG
    modelPath: "/generator_site_final.glb",
    assets: [
      "/frost_core_after.jpg",       // 0: Featured (Top)
      "/breakdown_character.mp4",    // 1: Cascadeur (Grid Top Left)
      "/frost_core_detail_4.webp",    // 2: Unreal Engine (Grid Top Right)
      "/frost_core_detail_1.webp",    // 3: After Effects (Grid Bottom Left)
      "/frost_core_detail_2.webp"     // 4: Substance Painter (Grid Bottom Right)
    ]
  },
  "rampage-rally": {
    title: "RAMPAGE RALLY",
    category: "3D ANIMATION & CINEMATICS",
    categoryEn: "3D ANIMATION & CINEMATICS",
    categoryRu: "СИНЕМАТИК И АНИМАЦИЯ",
    roleEn: "Solo // Direction, 3D, Animation",
    roleRu: "Соло // Режиссура, 3D, Анимация",
    thematicHeader: "Back to the Past",
    thematicHeaderEn: "Back to the Past",
    thematicHeaderRu: "Вперед в прошлое",
    description: "My first entry in the pwnisher challenge. Inspired by 'Back to the Future,' but rebuilt in a post-Soviet setting — I swapped the iconic DeLorean for a VAZ-2108. Built over one month, and my first step toward finding my own visual style.",
    descriptionEn: "My first entry in the pwnisher challenge. Inspired by 'Back to the Future,' but rebuilt in a post-Soviet setting — I swapped the iconic DeLorean for a VAZ-2108. Built over one month, and my first step toward finding my own visual style.",
    descriptionRu: "Первый заход в pwnisher challenge. Взял «Назад в будущее», перенёс историю в постсоветскую реальность и вместо DeLorean поставил ВАЗ-2108. Собирал месяц, заодно попробовал нащупать свой визуальный язык.",
    software: ["Cinema 4D", "Redshift", "Cascadeur", "After Effects"],
    heroImage: "/rampage_hero.jpg",
    hoverVideo: "/rampage_showcase.mp4",
    youtubeId: "-qkx-ZzaRkY",
    storyboardImage: "/rampage_moodboard.webp",
    assets: [
      "/rampage_start_viewport.mp4",
      "/rampage_start_viewport_animation_car.mp4",
      "/rampage_start.mp4",
      "/rampage_end_plus.mp4",
      "/rampage_test_1.mp4",
      "/rampage_roll_car.mp4",
      "/rampage_roll_buhanka.mp4",
      "/rampage_roll_future_cars.mp4",
      "/rampage_roll_bus.mp4",
      "/rampage_roll_helicopter.mp4",
      "/rampage_roll_buildings.mp4",
      "/rampage_roll_trees.mp4",
      "/rampage_roll_rain.mp4",
      "/rampage_cascadeur.mp4",
      "/rampage_clay_env.mp4",
      "/rampage_clay_pov.mp4",
      "/rampage_crash_1.mp4",
      "/rampage_crash_2.mp4",
      "/rampage_crash_3.mp4"
    ]
  },
  "stanley-bottle": {
    title: "STANLEY BOTTLE",
    category: "PRODUCT & 3D MOTION",
    categoryEn: "PRODUCT & 3D MOTION",
    categoryRu: "ПРОДУКТОВЫЙ 3D-МОУШН",
    roleEn: "Solo // Product Viz, Lookdev, Motion",
    roleRu: "Соло // Продуктовая визуализация, Lookdev",
    description: "A product visualization and look-development study of the iconic Stanley Tumbler. This project highlights premium material design, high-fidelity light play, and detailed product cinematography.",
    descriptionEn: "A product visualization and look-development study of the iconic Stanley Tumbler. This project highlights premium material design, high-fidelity light play, and detailed product cinematography.",
    descriptionRu: "Личный lookdev-проект со Stanley Tumbler. Погонял материалы, свет и крупные планы, чтобы понять, как предмет работает в кадре.",
    software: ["Cinema 4D", "Redshift", "After Effects"],
    heroImage: "/stanley_hero.webp",
    hoverVideo: "/stanley_bottle_showcase.mp4",
    assets: [
      "/breakdown/3.mp4",
      "/breakdown/4.png",
      "/breakdown/scene_1_collect.mp4",
      "/breakdown/scene_2_collect+.mp4",
      "/breakdown/scene_2_collect.mp4",
      "/breakdown/scene_4_collect.mp4",
      "/breakdown/scene_5_collect_+1+.mp4",
      "/breakdown/scene_5_collect_+1.mp4",
      "/breakdown/Screenshot_1.png"
    ],
    styleframes: [
      "/styleframes/scene_1.webp",
      "/styleframes/scene_2.webp",
      "/styleframes/scene_6.webp",
      "/styleframes/scene_7.webp",
      "/styleframes/scene_3.webp",
      "/styleframes/scene_8.webp",
      "/styleframes/scene_4.webp",
      "/styleframes/scene_5.webp"
    ],
    storyboardImage: "/stanley_storyboard.webp"
  },
  "the-visit": {
    title: "THE VISIT",
    category: "ENVIRONMENT ART",
    categoryEn: "ENVIRONMENT ART",
    categoryRu: "3D ОКРУЖЕНИЕ",
    roleEn: "Solo // Environment, Lighting, Comp",
    roleRu: "Соло // Окружение, Свет, Композ",
    description: "A personal project exploring winter atmosphere and storytelling. My goal was to capture the nostalgic feeling of New Year's Eve in a village — a sleigh arriving at a warm-lit izba, snow falling softly, the quiet of a winter night.",
    descriptionEn: "A personal project exploring winter atmosphere and storytelling. My goal was to capture the nostalgic feeling of New Year's Eve in a village — a sleigh arriving at a warm-lit izba, snow falling softly, the quiet of a winter night.",
    descriptionRu: "Личная зимняя сцена. Хотел собрать ощущение новогодней ночи в деревне: тёплая изба, сани, снег и тишина вокруг.",
    software: ["Blender", "Cycles", "After Effects"],
    heroImage: "/newyear_hero.webp",
    hoverVideo: "/newyear_showcase.mp4",
    beforeVideo: "/newyear_sermo.mp4",
    afterVideo: "/newyear_showcase.mp4",
    assets: [
      "/newyear_light_layers.mp4"
    ]
  }
};
