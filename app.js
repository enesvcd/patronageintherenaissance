// ============================================================================
// Patronage in the Renaissance — Interactive Scrollytelling & Network Atlas
// Visualization & Research: Muhammet Enes Şahin
// ============================================================================

(function () {
  'use strict';

  const DATA = window.PATRONAGE_DATA;
  const PDF_ASPECT = 1984.25 / 1417.32;

  // -------------------- BILINGUAL UI DICTIONARY --------------------
  const I18N = {
    tr: {
      siteTitle: 'Patronage in the Renaissance — Muhammet Enes Şahin',
      headerAuthor: 'Muhammet Enes Şahin',
      navBrandTitle: 'Patronage in the Renaissance',
      navExplore: 'Eser',
      navHowToRead: 'Nasıl Okunur?',
      navCloseUps: 'Sıralama',
      navSources: 'Künye',
      navSearchPrompt: 'Figür veya ilişki ara...',
      btnOriginalPdf: 'PDF',
      btnCustomize: 'Düzenle',
      pdfTooltip: 'Orijinal Vektör PDF İndir',
      btnCustomizeTitle: 'Tasarım Düzenleyici',
      langAria: 'Dil seçimi',
      mapControlsAria: 'Harita Kontrolleri',

      heroEyebrow: 'MUHAMMET ENES ŞAHİN',
      heroSubtitle:
        'Rönesans sanatını var eden 50 usta sanatçı ve 121 hami arasındaki 193 tarihsel himaye ilişkisinin ağ haritası. Eserin üzerine yaklaşarak veya portrelere dokunarak bağlantıları keşfedin.',
      artworkCaption:
        'Herhangi bir sanatçı veya hami portresine tıklayarak himaye ağını aktifleştirebilir, fare tekerleği ile kayıpsız yakınlaşabilirsiniz.',

      dockSearchPrompt: 'Sanatçı veya hami keşfet...',
      dockSearchTitle: 'Sanatçı ve Hami İndeksinde Ara (Kısayol: ⌘K veya /)',
      zoomInTitle: 'Yakınlaştır (+)',
      zoomOutTitle: 'Uzaklaştır (−)',
      btnFitScreen: 'İlk Haline Dön',
      btnResetTitle: 'Haritayı ve Seçimleri İlk Haline Döndür (Kısayol: R veya Esc)',
      btnSpotlight: 'Sanatçı veya Hami Keşfet',
      btnFullscreen: 'Tam Ekran',

      projectLabel: 'PROJE HAKKINDA',
      projectHeading: 'Görünmez İktidar ve Sanat Ağı',
      projectP1:
        'Rönesans yalnızca bireysel dehaların mucizesi değil; banker hanedanların, tüccar loncalarının, kadın hükümdarların, papaların ve cumhuriyet senatolarının oluşturduğu çok katmanlı bir patronaj ekosistemiydi.',
      projectP2:
        'Bu çalışma, 13. yüzyıl sonundan (Giotto ve Pisano) 17. yüzyıl Barok Roma’sına (Caravaggio ve Bernini) uzanan <strong>50 sanatçı</strong> ile onları finanse eden <strong>121 hami</strong> arasındaki <strong>193 belgelenmiş bağı</strong> tek bir görsel topolojide birleştirir.',

      howToReadLabel: 'GÖRSEL KODLAMA',
      howToReadHeading: 'Eser Nasıl Okunur?',
      howToReadSub:
        'Dairelerin büyüklüğü, bir sanatçının kaç farklı hami tarafından desteklendiğini (veya bir haminin kaç sanatçıyı himaye ettiğini) gösterir. Bir kategoriye tıklayarak haritada filtreleyebilirsiniz.',

      rankArtistsTitle: 'En Çok Desteklenen Sanatçılar',
      rankArtistsSub: 'Doğrudan hami sayısına göre (İlk 10)',
      rankPatronsTitle: 'En Çok Sanatçıyı Destekleyen Hamiler',
      rankPatronsSub: 'Desteklenen usta sanatçı sayısına göre (İlk 10)',

      colophonArtistLabel: 'SANATÇI & TASARIM',
      sourcesTitle: 'VERİ KAYNAKLARI',
      sourcesLead:
        '<em>Patronage in the Renaissance</em> — Rönesans İtalya’sında sanatsal üretim ve finansman ağları üzerine bilgi tasarımı çalışması.',
      btnDownloadPdf: 'Orijinal Yüksek Çözünürlüklü PDF’i Görüntüle ↗',

      spotlightTitle: 'Sanatçı ve Hami Keşif İndeksi',
      spotlightPlaceholder: "Sanatçı, hami veya şehir yazın (örn: Caravaggio, Lorenzo de' Medici, Mehmed II)...",
      spotlightEscHint: 'Kapatmak için ESC',

      allFilter: 'Tümü',
      figuresUnit: 'Figür',
      patronsCountUnit: 'Hami',
      artistsCountUnit: 'Sanatçı',
      supportedByTitle: 'Destekleyen Hamiler',
      supportedArtistsTitle: 'Desteklediği Sanatçılar',
      statConnections: 'Bağlantı',
      statLocation: 'Şehir',
      defaultCountry: 'İtalya',
      btnFocusInStudio: 'Eserde Yakınlaştır',
      inspectorCloseLabel: 'Kapat',
      inspectorDefaultType: 'SANATÇI',
      inspectorDefaultConnections: 'Bağlantılar',

      searchPlaceholder: 'İsim veya şehir ara...',
      filterCategoryLabel: 'İndeks',
      sortMostConnected: 'En Çok Bağlantı',
      sortAlpha: 'Alfabetik (A → Z)',
      sortArtistsFirst: 'Önce Sanatçılar',
      sortPatronsFirst: 'Önce Hamiler',
      chapterNodesLabel: 'Öne Çıkan Figürler',

      // Design Editor
      edBadge: 'STÜDYO EDİTÖRÜ',
      edTitle: 'Tasarım & İçerik Düzenleme',
      edTabTheme: '🎨 Tema',
      edTabMap: '🗺️ Harita',
      edTabLayout: '📐 Düzen',
      edTabContent: '✏️ İçerik',
      edPresetsTitle: 'Hazır Temalar',
      edPresetIvory: '🦢 Data-to-Art Galeri',
      edPresetParchment: '📜 Klasik Parşömen',
      edPresetMuseumDark: '🏛️ Koyu Müze',
      edPresetMedici: '👑 Floransa & Altın',
      edColorsTitle: 'Renkler',
      edColorBg: 'Sayfa Arka Planı',
      edColorCard: 'Kart Arka Planı',
      edColorInk: 'Ana Yazı Rengi',
      edColorInk2: 'İkincil Yazı Rengi',
      edColorArtist: 'Sanatçı Rengi (Mavi)',
      edColorPatron: 'Hami Rengi (Zeytin)',
      edColorGold: 'Altın Vurgu Rengi',
      edTypographyTitle: 'Yazı Tipi & Boyut',
      edFontDisplayLabel: 'Başlık Fontu',
      edFontSansLabel: 'Gövde Fontu',
      edOptDefault: 'Source Sans Pro (Varsayılan)',
      edOptSerif: 'Cormorant Garamond (Serif)',
      edOptGeorgia: 'Georgia Serif',
      edOptApple: 'Apple Sistem Fontu',
      edTitleSizeLabel: 'Başlık Boyutu',
      edRadiusLabel: 'Köşe Yuvarlaklığı',
      edArrowsTitle: 'Ok (Arrow) Görünümü',
      edArrowGlowLabel: 'Ok Parlama Kalınlığı',
      edArrowFlowLabel: 'Ok Akış Çizgisi',
      edArrowSpeedLabel: 'Animasyon Hızı',
      edAllArrowsLabel: 'Tüm 193 Oku Sürekli Aktif Göster',
      edRingsTitle: 'Etkileşim Halkaları & Taşıma',
      edShowRingsLabel: 'Düğüm Çerçeve Halkalarını Göster',
      edHotspotScaleLabel: 'Halka Boyutu Çarpanı',
      edDragPinsLabel: '📌 Düğümleri Fareyle Sürükleyip Taşı',
      edMapAdjustmentsTitle: 'Harita Görüntü Ayarları',
      edBrightnessLabel: 'Parlaklık',
      edContrastLabel: 'Kontrast',
      edSaturateLabel: 'Doygunluk',
      edSectionVisTitle: 'Bölüm Görünürlüğü',
      edVisHeroLabel: 'Üst Eser Başlığı & Sunuş',
      edVisSidebarLabel: 'Sol İndeks Panelini Sabit Aç',
      edVisHowtoLabel: 'Proje Hakkında & Nasıl Okunur Bölümü',
      edVisCloseupsLabel: 'Seçili Detaylar & Sıralama Bölümü',
      edVisSourcesLabel: 'Alt Künye & Kaynakça Bölümü',
      edStageFrameTitle: 'Eser Çerçeve Boyutu',
      edMapHeightLabel: 'Harita Yüksekliği',
      edSidebarPosLabel: 'İndeks Paneli Konumu',
      edSidebarLeft: 'Solda',
      edSidebarRight: 'Sağda',
      edLiveEditTitle: 'Canlı Metin Düzenleme',
      edLiveEditLabel: '✍️ Sayfadaki Yazılara Tıklayarak Doğrudan Düzenle',
      edHeadingTextsTitle: 'Başlık Metinleri',
      edArtworkTitleLabel: 'Eser Başlığı',
      edArtistAuthorLabel: 'Sanatçı / Yazar',
      edCuratorialStmtLabel: 'Küratöryel Sunuş',
      edEditSelectedTitle: 'Seçili Sanatçı / Hami Düzenle',
      edNodeEmptyHint: 'Eserden bir portreye tıkladığınızda bilgilerini buradan düzenleyebilirsiniz.',
      edNodeShortNameLabel: 'Kısa Ad',
      edNodeFullNameLabel: 'Tam Ad',
      edNodeCityLabel: 'Şehir',
      edNodeEraLabel: 'Dönem',
      edNodeBioLabel: 'Açıklama (TR)',
      btnExportData: '💾 Veriyi İndir (data.js)',
      btnResetEditor: 'Sıfırla'
    },
    en: {
      siteTitle: 'Patronage in the Renaissance — Muhammet Enes Şahin',
      headerAuthor: 'Muhammet Enes Şahin',
      navBrandTitle: 'Patronage in the Renaissance',
      navExplore: 'The Artwork',
      navHowToRead: 'How to Read It',
      navCloseUps: 'Rankings',
      navSources: 'Colophon',
      navSearchPrompt: 'Search figures or ties...',
      btnOriginalPdf: 'PDF',
      btnCustomize: 'Edit',
      pdfTooltip: 'Download Original Vector PDF',
      btnCustomizeTitle: 'Studio Customizer',
      langAria: 'Language selection',
      mapControlsAria: 'Map Controls',

      heroEyebrow: 'MUHAMMET ENES ŞAHİN',
      heroSubtitle:
        'A network topology of 193 historical patronage ties connecting 50 master artists and 121 patrons across Renaissance Italy. Zoom into the piece or click any portrait to reveal its connections.',
      artworkCaption:
        'Click any artist or patron portrait on the canvas to illuminate its patronage network, or scroll to zoom in losslessly.',

      dockSearchPrompt: 'Explore artist or patron...',
      dockSearchTitle: 'Search figure & patron index (Shortcut: ⌘K or /)',
      zoomInTitle: 'Zoom In (+)',
      zoomOutTitle: 'Zoom Out (−)',
      btnFitScreen: 'Reset View',
      btnResetTitle: 'Reset Map and Selections to Initial State (Shortcut: R or Esc)',
      btnSpotlight: 'Explore Artists & Patrons',
      btnFullscreen: 'Fullscreen',

      projectLabel: 'ABOUT THE PROJECT',
      projectHeading: 'The Invisible Network of Art & Power',
      projectP1:
        'The Renaissance was not merely a miracle of isolated individual genius; it was a multilayered ecosystem of financial and political patronage orchestrated by banking dynasties, merchant guilds, sovereign women, popes, and republican senates.',
      projectP2:
        'This research unites <strong>50 master artists</strong> spanning from the late 13th century (Giotto and Pisano) to 17th-century Baroque Rome (Caravaggio and Bernini) with the <strong>121 patrons</strong> who funded them, mapping <strong>193 documented historical commissions</strong> across a unified topological canvas.',

      howToReadLabel: 'VISUAL ENCODING',
      howToReadHeading: 'How to Read the Map',
      howToReadSub:
        'Medallion dimensions encode degree centrality: larger circles denote artists supported by more distinct patrons (or patrons who funded more masters). Click any category to filter the network.',

      rankArtistsTitle: 'Most Supported Artists',
      rankArtistsSub: 'By distinct patron count (Top 10)',
      rankPatronsTitle: 'Most Prolific Patrons',
      rankPatronsSub: 'By distinct master artists supported (Top 10)',

      colophonArtistLabel: 'RESEARCH & INFORMATION DESIGN',
      sourcesTitle: 'DATA SOURCES & REFERENCES',
      sourcesLead:
        '<em>Patronage in the Renaissance</em> — An information design investigation into the networks of artistic production and cultural capital across Renaissance Italy.',
      btnDownloadPdf: 'View Original High-Resolution PDF ↗',

      spotlightTitle: 'Artist & Patron Discovery Index',
      spotlightPlaceholder: "Search artist, patron, or city (e.g., Caravaggio, Lorenzo de' Medici, Mehmed II)...",
      spotlightEscHint: 'ESC to close',

      allFilter: 'All',
      figuresUnit: 'Figures',
      patronsCountUnit: 'Patrons',
      artistsCountUnit: 'Artists',
      supportedByTitle: 'Supporting Patrons',
      supportedArtistsTitle: 'Supported Artists',
      statConnections: 'Direct Links',
      statLocation: 'City / Base',
      defaultCountry: 'Italy',
      btnFocusInStudio: 'Zoom to Figure on Canvas',
      inspectorCloseLabel: 'Close',
      inspectorDefaultType: 'ARTIST',
      inspectorDefaultConnections: 'Connections',

      searchPlaceholder: 'Search name or city...',
      filterCategoryLabel: 'Index',
      sortMostConnected: 'Most Connected',
      sortAlpha: 'Alphabetical (A → Z)',
      sortArtistsFirst: 'Artists First',
      sortPatronsFirst: 'Patrons First',
      chapterNodesLabel: 'Featured Figures',

      // Design Editor
      edBadge: 'STUDIO CUSTOMIZER',
      edTitle: 'Design & Visual Customizer',
      edTabTheme: '🎨 Theme',
      edTabMap: '🗺️ Map',
      edTabLayout: '📐 Layout',
      edTabContent: '✏️ Content',
      edPresetsTitle: 'Theme Presets',
      edPresetIvory: '🦢 Data-to-Art Gallery',
      edPresetParchment: '📜 Classic Parchment',
      edPresetMuseumDark: '🏛️ Dark Museum',
      edPresetMedici: '👑 Florence & Gold',
      edColorsTitle: 'Color Palette',
      edColorBg: 'Page Background',
      edColorCard: 'Card Background',
      edColorInk: 'Primary Ink Color',
      edColorInk2: 'Secondary Ink Color',
      edColorArtist: 'Artist Color (Blue)',
      edColorPatron: 'Patron Color (Olive)',
      edColorGold: 'Gold Accent Color',
      edTypographyTitle: 'Typography & Scale',
      edFontDisplayLabel: 'Heading Font',
      edFontSansLabel: 'Body Font',
      edOptDefault: 'Source Sans Pro (Default)',
      edOptSerif: 'Cormorant Garamond (Serif)',
      edOptGeorgia: 'Georgia Serif',
      edOptApple: 'Apple System Font',
      edTitleSizeLabel: 'Title Size',
      edRadiusLabel: 'Corner Radius',
      edArrowsTitle: 'Arrow Appearance',
      edArrowGlowLabel: 'Arrow Glow Width',
      edArrowFlowLabel: 'Arrow Flow Width',
      edArrowSpeedLabel: 'Animation Speed',
      edAllArrowsLabel: 'Display All 193 Arrows Continuously',
      edRingsTitle: 'Hotspot Rings & Dragging',
      edShowRingsLabel: 'Show Node Frame Rings',
      edHotspotScaleLabel: 'Ring Size Multiplier',
      edDragPinsLabel: '📌 Drag & Move Nodes with Mouse',
      edMapAdjustmentsTitle: 'Map Image Adjustments',
      edBrightnessLabel: 'Brightness',
      edContrastLabel: 'Contrast',
      edSaturateLabel: 'Saturation',
      edSectionVisTitle: 'Section Visibility',
      edVisHeroLabel: 'Artwork Title & Curatorial Statement',
      edVisSidebarLabel: 'Keep Left Index Drawer Open',
      edVisHowtoLabel: 'About Project & How to Read Section',
      edVisCloseupsLabel: 'Selected Details & Rankings Section',
      edVisSourcesLabel: 'Colophon & References Section',
      edStageFrameTitle: 'Artwork Frame Dimension',
      edMapHeightLabel: 'Map Canvas Height',
      edSidebarPosLabel: 'Index Drawer Position',
      edSidebarLeft: 'Left',
      edSidebarRight: 'Right',
      edLiveEditTitle: 'Live Text Editing',
      edLiveEditLabel: '✍️ Click Any Text on Page to Edit Directly',
      edHeadingTextsTitle: 'Exhibition Headings',
      edArtworkTitleLabel: 'Artwork Title',
      edArtistAuthorLabel: 'Artist / Author',
      edCuratorialStmtLabel: 'Curatorial Statement',
      edEditSelectedTitle: 'Edit Selected Artist / Patron',
      edNodeEmptyHint: 'Click any portrait on the canvas to inspect and edit its properties here.',
      edNodeShortNameLabel: 'Short Name',
      edNodeFullNameLabel: 'Full Name',
      edNodeCityLabel: 'City',
      edNodeEraLabel: 'Era',
      edNodeBioLabel: 'Biography (TR/EN)',
      btnExportData: '💾 Export Data (data.js)',
      btnResetEditor: 'Reset'
    }
  };

  // -------------------- STATE --------------------
  let currentLang = 'tr';
  let activeChapterIndex = 0;
  let selectedNodeId = null;
  let studioCategoryFilter = 'all';
  let studioSearchQuery = '';
  let studioSortMode = 'connections-desc';
  let vectorPdfRendered = false;

  // Build unified lookup maps and adjacency lists
  const artistMap = new Map();
  const patronMap = new Map();
  const allNodes = [];
  const edges = []; // { patronId, artistId }

  DATA.artists.forEach((a) => {
    const node = {
      ...a,
      nodeType: 'artist',
      category: 'artist',
      patrons: [],
      degree: 0
    };
    artistMap.set(a.id, node);
    allNodes.push(node);
  });

  DATA.patrons.forEach((p) => {
    const node = {
      ...p,
      nodeType: 'patron',
      artists: p.artists || [],
      degree: (p.artists || []).length
    };
    patronMap.set(p.id, node);
    allNodes.push(node);

    node.artists.forEach((artistId) => {
      const art = artistMap.get(artistId);
      if (art) {
        art.patrons.push(p.id);
        art.degree = art.patrons.length;
        edges.push({ patronId: p.id, artistId: art.id });
      }
    });
  });

  function getNodeById(id) {
    return artistMap.get(id) || patronMap.get(id) || null;
  }

  function getCategoryInfo(catId) {
    return DATA.categories.find((c) => c.id === catId) || DATA.categories[0];
  }

  // -------------------- SVG SYMBOL GENERATOR --------------------
  function getCategorySymbolSVG(shape, color) {
    switch (shape) {
      case 'artist-circle':
        return `<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="${color}" stroke="#fff" stroke-width="1.5"/><circle cx="12" cy="12" r="10.5" fill="none" stroke="${color}" stroke-width="1" stroke-dasharray="2 2"/></svg>`;
      case 'circle':
        return `<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="${color}"/></svg>`;
      case 'hexagon':
        return `<svg width="22" height="22" viewBox="0 0 24 24"><polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2" fill="${color}"/></svg>`;
      case 'cross':
        return `<svg width="22" height="22" viewBox="0 0 24 24"><path d="M10 2h4v6h6v4h-6v10h-4V12H4V8h6V2z" fill="${color}"/></svg>`;
      case 'pentagon':
        return `<svg width="22" height="22" viewBox="0 0 24 24"><polygon points="12,2.5 21,9.5 18.5,21 5.5,21 3,9.5" fill="${color}"/></svg>`;
      case 'church':
        return `<svg width="22" height="22" viewBox="0 0 24 24"><path d="M11 2h2v3h2v2h-2v2.5l5 4V22H6v-8.5l5-4V7H9V5h2V2z" fill="${color}"/></svg>`;
      case 'shield':
        return `<svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 4h14v7c0 5.5-7 10-7 10S5 16.5 5 11V4z" fill="${color}"/></svg>`;
      default:
        return `<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="${color}"/></svg>`;
    }
  }

  // -------------------- MEDALLION CROPPED THUMBNAIL STYLE --------------------
  // Uses exact inner clipping circle radius (innerR * 0.89) so ONLY the portrait inside the circle is shown (zero curved text, white margin, or arrows!)
  function getMedallionBackgroundStyle(node) {
    if (!node.innerR) {
      return `background-color: ${node.nodeType === 'artist' ? '#274690' : '#f1efe9'};`;
    }
    const rPct = node.innerR * 0.89;
    const sx = 100 / (rPct * 2);
    const sy = sx / PDF_ASPECT;
    const posX = ((sx * node.x - 50) / (sx - 1)).toFixed(3);
    const posY = ((sy * node.y - 50) / (sy - 1)).toFixed(3);
    return `background-image: url('patronage-map.jpg?v=hires_132_complete'); background-size: ${(sx * 100).toFixed(1)}% ${(sy * 100).toFixed(1)}%; background-position: ${posX}% ${posY}%;`;
  }

  function getMedallionInnerIcon(node) {
    if (node.innerR) return '';
    const cat = getCategoryInfo(node.category);
    const col = node.nodeType === 'artist' ? '#ffffff' : cat.color;
    return getCategorySymbolSVG(cat.shape, col);
  }

  // -------------------- CAMERA CONTROLLER CLASS --------------------
  class MapCameraController {
    constructor(viewportEl, worldEl, overlaySvgEl, hotspotsLayerEl, options = {}) {
      this.viewport = viewportEl;
      this.world = worldEl;
      this.svg = overlaySvgEl;
      this.hotspotsLayer = hotspotsLayerEl;
      this.isStudio = !!options.isStudio;
      this.onZoomChange = options.onZoomChange || null;

      this.zoom = 1;
      this.panX = 0;
      this.panY = 0;
      this.baseWidth = 1000;
      this.baseHeight = 1000 / PDF_ASPECT;
      this.animFrame = null;

      this.isDragging = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.dragMoved = false;

      this.hotspotElements = new Map();
      this.arrowElements = [];
      this.initOriginalArrows();
      this.initHotspots();
      this.initEvents();
      this.measureAndFit();
    }

    initOriginalArrows() {
      this.svg.innerHTML = '';
      this.arrowElements = [];

      // Create defs and mask for figure spotlight / dimming overlay
      const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      const maskId = `map-scrim-mask-${this.isStudio ? 'studio' : 'scrolly'}`;
      const mask = document.createElementNS('http://www.w3.org/2000/svg', 'mask');
      mask.setAttribute('id', maskId);
      mask.setAttribute('maskUnits', 'userSpaceOnUse');
      mask.setAttribute('x', '0');
      mask.setAttribute('y', '0');
      mask.setAttribute('width', '1984.252');
      mask.setAttribute('height', '1417.323');

      // Base white rectangle (scrim covers entire map)
      const baseWhite = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      baseWhite.setAttribute('x', '0');
      baseWhite.setAttribute('y', '0');
      baseWhite.setAttribute('width', '1984.252');
      baseWhite.setAttribute('height', '1417.323');
      baseWhite.setAttribute('fill', 'white');
      mask.appendChild(baseWhite);

      // Cutout container group (black circles punch holes so active/connected nodes shine through)
      this.scrimCutouts = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      mask.appendChild(this.scrimCutouts);
      defs.appendChild(mask);
      this.svg.appendChild(defs);

      // Dimmer rect: covers base map with #f7f8fa, masked so active figures stay 100% visible
      this.dimmerRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      this.dimmerRect.setAttribute('x', '0');
      this.dimmerRect.setAttribute('y', '0');
      this.dimmerRect.setAttribute('width', '1984.252');
      this.dimmerRect.setAttribute('height', '1417.323');
      this.dimmerRect.setAttribute('fill', '#f7f8fa');
      this.dimmerRect.setAttribute('mask', `url(#${maskId})`);
      this.dimmerRect.setAttribute('class', 'map-dimmer');
      this.dimmerRect.setAttribute('pointer-events', 'none');
      this.svg.appendChild(this.dimmerRect);

      // Original vector arrows (appended AFTER dimmer so active arrows sit cleanly on top)
      (DATA.arrows || []).forEach((arr) => {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', arr.d);
        path.setAttribute('class', 'orig-arrow');
        this.svg.appendChild(path);
        this.arrowElements.push({ el: path, patronId: arr.patronId, artistId: arr.artistId });
      });
    }

    measureAndFit() {
      const rect = this.viewport.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const vpAspect = rect.width / rect.height;
      if (vpAspect > PDF_ASPECT) {
        this.baseHeight = rect.height * 0.96;
        this.baseWidth = this.baseHeight * PDF_ASPECT;
      } else {
        this.baseWidth = rect.width * 0.96;
        this.baseHeight = this.baseWidth / PDF_ASPECT;
      }
      this.focusNormalized(50, 50, 1.0, false);
    }

    // Focus camera on normalized [cx%, cy%] at given zoom level
    focusNormalized(cxPct, cyPct, targetZoom, animate = true) {
      const rect = this.viewport.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const clampedZoom = Math.max(0.85, Math.min(8.0, targetZoom));
      const targetX = (cxPct / 100) * this.baseWidth;
      const targetY = (cyPct / 100) * this.baseHeight;

      const targetPanX = rect.width / 2 - targetX * clampedZoom;
      const targetPanY = rect.height / 2 - targetY * clampedZoom;

      this.animateTo(targetPanX, targetPanY, clampedZoom, animate);
    }

    animateTo(targetPanX, targetPanY, targetZoom, animate = true) {
      if (this.animFrame) {
        cancelAnimationFrame(this.animFrame);
        this.animFrame = null;
      }

      if (!animate) {
        this.panX = targetPanX;
        this.panY = targetPanY;
        this.zoom = targetZoom;
        this.applyTransform();
        return;
      }

      const startPanX = this.panX;
      const startPanY = this.panY;
      const startZoom = this.zoom;
      const startTime = performance.now();
      const duration = 520;

      const step = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        this.panX = startPanX + (targetPanX - startPanX) * ease;
        this.panY = startPanY + (targetPanY - startPanY) * ease;
        this.zoom = startZoom + (targetZoom - startZoom) * ease;
        this.applyTransform();
        if (t < 1) {
          this.animFrame = requestAnimationFrame(step);
        } else {
          this.animFrame = null;
        }
      };

      this.animFrame = requestAnimationFrame(step);
    }

    applyTransform() {
      const w = this.baseWidth * this.zoom;
      const h = this.baseHeight * this.zoom;
      this.world.style.width = `${w.toFixed(1)}px`;
      this.world.style.height = `${h.toFixed(1)}px`;
      this.world.style.transform = `translate3d(${this.panX.toFixed(1)}px, ${this.panY.toFixed(1)}px, 0)`;
      if (this.onZoomChange) {
        this.onZoomChange(this.zoom);
      }
    }

    initHotspots() {
      this.hotspotsLayer.innerHTML = '';
      allNodes.forEach((node) => {
        const el = document.createElement('div');
        const isArtist = node.nodeType === 'artist';
        el.className = `map-hotspot ${isArtist ? 'artist-hotspot' : 'patron-hotspot'}`;
        el.dataset.nodeId = node.id;

        // Radius in % of width and height
        const rPct = isArtist ? Math.max(1.25, node.r * 1.38) : Math.max(1.15, (node.r || 1.0) * 1.15);
        const wPct = rPct * 2;
        const hPct = rPct * 2 * PDF_ASPECT;

        el.style.left = `${node.x}%`;
        el.style.top = `${node.y}%`;
        el.style.width = `${wPct}%`;
        el.style.height = `${hPct}%`;

        el.addEventListener('mouseenter', (e) => {
          showMapTooltip(e, node);
          if (!selectedNodeId) {
            this.renderNodeConnections(node, false);
          }
        });

        el.addEventListener('mousemove', (e) => {
          moveMapTooltip(e);
        });

        el.addEventListener('mouseleave', () => {
          hideMapTooltip();
          if (!selectedNodeId) {
            if (!this.isStudio) {
              applyScrollyChapterHighlights(activeChapterIndex, false);
            } else {
              this.clearConnections();
            }
          }
        });

        el.addEventListener('click', (e) => {
          e.stopPropagation();
          if (this.dragMoved) return;
          selectNodeAndInspect(node.id, this.isStudio);
        });

        this.hotspotsLayer.appendChild(el);
        this.hotspotElements.set(node.id, el);
      });
    }

    renderNodeConnections(node, markSelected = true) {
      this.hotspotElements.forEach((el) => {
        el.classList.remove('highlighted', 'selected');
      });

      const activeEl = this.hotspotElements.get(node.id);
      if (activeEl) {
        activeEl.classList.add(markSelected ? 'selected' : 'highlighted');
      }

      const isPatron = node.nodeType === 'patron';
      const connectedIds = isPatron ? (node.artists || []) : (node.patrons || []);
      connectedIds.forEach((connId) => {
        const connEl = this.hotspotElements.get(connId);
        if (connEl) connEl.classList.add('highlighted');
      });

      // Update dimming mask cutouts so ONLY active node and connected figures stay 100% visible
      if (this.scrimCutouts && this.dimmerRect) {
        if (this.dimmerClearTimeout) {
          clearTimeout(this.dimmerClearTimeout);
          this.dimmerClearTimeout = null;
        }
        this.scrimCutouts.innerHTML = '';
        const nodesToPunch = [node];
        connectedIds.forEach((cid) => {
          const cNode = getNodeById(cid);
          if (cNode) nodesToPunch.push(cNode);
        });

        nodesToPunch.forEach((n) => {
          const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          const cx = (n.x / 100) * 1984.252;
          const cy = (n.y / 100) * 1417.323;
          const isArt = n.nodeType === 'artist';
          const rPct = isArt ? Math.max(1.25, n.r * 1.38) : Math.max(1.15, (n.r || 1.0) * 1.15);
          const rSvg = (rPct / 100) * 1984.252 * 1.08;
          circle.setAttribute('cx', cx.toFixed(2));
          circle.setAttribute('cy', cy.toFixed(2));
          circle.setAttribute('r', rSvg.toFixed(2));
          circle.setAttribute('fill', 'black');
          this.scrimCutouts.appendChild(circle);
        });

        this.dimmerRect.classList.add('active');
        this.hotspotsLayer.classList.add('has-active-focus');
      }

      // Highlight ONLY the connected original Illustrator arrows by dimming unrelated ones
      this.arrowElements.forEach((item) => {
        const isMatch = isPatron ? item.patronId === node.id : item.artistId === node.id;
        item.el.classList.toggle('active-arrow', isMatch);
        item.el.classList.toggle('dimmed-arrow', !isMatch);
      });
    }

    renderSubsetHighlights(artistIds, patronIds) {
      this.hotspotElements.forEach((el) => {
        el.classList.remove('highlighted', 'selected');
      });

      const artSet = new Set(artistIds || []);
      const patSet = new Set(patronIds || []);
      const hasSubset = artSet.size > 0 || patSet.size > 0;

      artSet.forEach((id) => {
        const el = this.hotspotElements.get(id);
        if (el) el.classList.add('highlighted');
      });
      patSet.forEach((id) => {
        const el = this.hotspotElements.get(id);
        if (el) el.classList.add('highlighted');
      });

      if (this.scrimCutouts && this.dimmerRect) {
        if (this.dimmerClearTimeout) {
          clearTimeout(this.dimmerClearTimeout);
          this.dimmerClearTimeout = null;
        }
        this.scrimCutouts.innerHTML = '';
        if (hasSubset) {
          const punchNodes = [];
          artSet.forEach((id) => { const n = getNodeById(id); if (n) punchNodes.push(n); });
          patSet.forEach((id) => { const n = getNodeById(id); if (n) punchNodes.push(n); });

          punchNodes.forEach((n) => {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            const cx = (n.x / 100) * 1984.252;
            const cy = (n.y / 100) * 1417.323;
            const isArt = n.nodeType === 'artist';
            const rPct = isArt ? Math.max(1.25, n.r * 1.38) : Math.max(1.15, (n.r || 1.0) * 1.15);
            const rSvg = (rPct / 100) * 1984.252 * 1.08;
            circle.setAttribute('cx', cx.toFixed(2));
            circle.setAttribute('cy', cy.toFixed(2));
            circle.setAttribute('r', rSvg.toFixed(2));
            circle.setAttribute('fill', 'black');
            this.scrimCutouts.appendChild(circle);
          });
          this.dimmerRect.classList.add('active');
          this.hotspotsLayer.classList.add('has-active-focus');
        } else {
          this.dimmerRect.classList.remove('active');
          this.hotspotsLayer.classList.remove('has-active-focus');
        }
      }

      this.arrowElements.forEach((item) => {
        if (!hasSubset) {
          item.el.classList.remove('active-arrow', 'dimmed-arrow');
          return;
        }
        const isMatch = patSet.has(item.patronId) && artSet.has(item.artistId);
        item.el.classList.toggle('active-arrow', isMatch);
        item.el.classList.toggle('dimmed-arrow', !isMatch);
      });
    }

    clearConnections() {
      this.hotspotElements.forEach((el) => {
        el.classList.remove('highlighted', 'selected');
      });
      this.arrowElements.forEach((item) => {
        item.el.classList.remove('active-arrow', 'dimmed-arrow');
      });
      if (this.dimmerRect) {
        this.dimmerRect.classList.remove('active');
      }
      if (this.scrimCutouts) {
        if (this.dimmerClearTimeout) clearTimeout(this.dimmerClearTimeout);
        this.dimmerClearTimeout = setTimeout(() => {
          if (this.dimmerRect && !this.dimmerRect.classList.contains('active')) {
            this.scrimCutouts.innerHTML = '';
          }
        }, 240);
      }
      this.hotspotsLayer.classList.remove('has-active-focus');
    }

    initEvents() {
      // Wheel zoom around cursor
      this.viewport.addEventListener(
        'wheel',
        (e) => {
          // In Scrollytelling stage, only zoom if Ctrl/Cmd is pressed or zoom > 1.05 so normal page scroll works smoothly
          if (!this.isStudio && !e.ctrlKey && !e.metaKey) {
            return;
          }
          e.preventDefault();
          const rect = this.viewport.getBoundingClientRect();
          const mouseX = e.clientX - rect.left;
          const mouseY = e.clientY - rect.top;

          const worldX = (mouseX - this.panX) / this.zoom;
          const worldY = (mouseY - this.panY) / this.zoom;

          const factor = e.deltaY < 0 ? 1.14 : 0.88;
          const nextZoom = Math.max(0.85, Math.min(8.0, this.zoom * factor));

          this.panX = mouseX - worldX * nextZoom;
          this.panY = mouseY - worldY * nextZoom;
          this.zoom = nextZoom;
          this.applyTransform(false);
        },
        { passive: false }
      );

      // Mouse drag pan
      this.viewport.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        this.isDragging = true;
        this.dragMoved = false;
        this.dragStartX = e.clientX - this.panX;
        this.dragStartY = e.clientY - this.panY;
        this.viewport.classList.add('dragging');
      });

      window.addEventListener('mousemove', (e) => {
        if (!this.isDragging) return;
        const nx = e.clientX - this.dragStartX;
        const ny = e.clientY - this.dragStartY;
        if (Math.abs(nx - this.panX) > 4 || Math.abs(ny - this.panY) > 4) {
          this.dragMoved = true;
        }
        this.panX = nx;
        this.panY = ny;
        this.applyTransform(false);
      });

      window.addEventListener('mouseup', () => {
        if (this.isDragging) {
          this.isDragging = false;
          this.viewport.classList.remove('dragging');
        }
      });

      // Click empty map background clears selection
      this.viewport.addEventListener('click', () => {
        if (this.dragMoved) return;
        if (selectedNodeId) {
          closeInspectorDrawer();
        }
      });
    }
  }

  // -------------------- INITIALIZE CONTROLLERS --------------------
  let scrollyMap = null;
  let studioMap = null;

  function initMaps() {
    const scrollyVp = document.getElementById('scrolly-viewport');
    const scrollyWorld = document.getElementById('scrolly-world');
    const scrollySvg = document.getElementById('scrolly-overlay-svg');
    const scrollyHotspots = document.getElementById('scrolly-hotspots-layer');

    if (scrollyVp && scrollyWorld && scrollySvg && scrollyHotspots) {
      scrollyMap = new MapCameraController(scrollyVp, scrollyWorld, scrollySvg, scrollyHotspots, {
        isStudio: false
      });
    }

    const studioVp = document.getElementById('studio-viewport');
    const studioWorld = document.getElementById('studio-world');
    const studioSvg = document.getElementById('studio-overlay-svg');
    const studioHotspots = document.getElementById('studio-hotspots-layer');

    studioMap = new MapCameraController(studioVp, studioWorld, studioSvg, studioHotspots, {
      isStudio: true,
      onZoomChange: (z) => {
        const readout = document.getElementById('studio-zoom-readout');
        if (readout) readout.textContent = `${Math.round(z * 100)}%`;
      }
    });

    window.addEventListener('resize', () => {
      if (scrollyMap) {
        scrollyMap.measureAndFit();
        applyScrollyChapterHighlights(activeChapterIndex, false);
      }
      if (studioMap) studioMap.measureAndFit();
    });
  }

  // -------------------- TOOLTIP HELPERS --------------------
  const tooltipEl = document.getElementById('map-hover-tooltip');

  function showMapTooltip(e, node) {
    if (!tooltipEl) return;
    const dict = I18N[currentLang];
    const cat = getCategoryInfo(node.category);
    const catName = currentLang === 'tr' ? cat.name_tr : cat.name_en;
    const connUnit =
      node.nodeType === 'artist' ? dict.patronsCountUnit : dict.artistsCountUnit;

    tooltipEl.innerHTML = `
      <span class="tooltip-role">${catName}</span>
      <span class="tooltip-name">${node.name}</span>
      <span class="tooltip-conn">${node.degree} ${connUnit} · ${node.city || ''}</span>
    `;
    tooltipEl.hidden = false;
    moveMapTooltip(e);
  }

  function moveMapTooltip(e) {
    if (!tooltipEl || tooltipEl.hidden) return;
    const studioVp = document.getElementById('studio-viewport');
    const rect = studioVp.getBoundingClientRect();
    if (e.clientY >= rect.top && e.clientY <= rect.bottom && e.clientX >= rect.left && e.clientX <= rect.right) {
      tooltipEl.style.left = `${e.clientX - rect.left}px`;
      tooltipEl.style.top = `${e.clientY - rect.top}px`;
    } else {
      tooltipEl.hidden = true;
    }
  }

  function hideMapTooltip() {
    if (tooltipEl) tooltipEl.hidden = true;
  }

  // -------------------- RENDER HERO LEGEND --------------------
  function renderHeroLegend() {
    const grid = document.getElementById('hero-legend-grid');
    if (!grid) return;

    const counts = {
      artist: DATA.artists.length,
      person: 0,
      association: 0,
      clergy: 0,
      state: 0,
      church: 0,
      family: 0
    };
    DATA.patrons.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    const dict = I18N[currentLang];
    grid.innerHTML = DATA.categories
      .map((cat) => {
        const title = currentLang === 'tr' ? cat.name_tr : cat.name_en;
        const cnt = counts[cat.id] || 0;
        return `
          <div class="legend-chip" data-filter-cat="${cat.id}">
            <span class="legend-symbol">${getCategorySymbolSVG(cat.shape, cat.color)}</span>
            <div class="legend-chip-text">
              <span class="legend-chip-name">${title}</span>
              <span class="legend-chip-count">${cnt} ${dict.figuresUnit}</span>
            </div>
          </div>
        `;
      })
      .join('');

    grid.querySelectorAll('.legend-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const catId = chip.dataset.filterCat;
        studioCategoryFilter = catId;
        renderStudioCategoryPills();
        renderStudioDirectory();
        document.getElementById('explore-section').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  // -------------------- RENDER SCROLLYTELLING CHAPTERS --------------------
  function renderScrollyChapters() {
    const container = document.getElementById('scrolly-chapters-container');
    const dotsContainer = document.getElementById('scrolly-chapter-dots');
    if (!container || !dotsContainer) return;

    const dict = I18N[currentLang];

    container.innerHTML = DATA.chapters
      .map((ch, idx) => {
        const eyebrow = currentLang === 'tr' ? ch.eyebrow_tr : ch.eyebrow_en;
        const title = currentLang === 'tr' ? ch.title_tr : ch.title_en;
        const body = currentLang === 'tr' ? ch.body_tr : ch.body_en;
        const statLbl = currentLang === 'tr' ? ch.stat_label_tr : ch.stat_label_en;
        const statVal = currentLang === 'tr' ? ch.stat_value : ch.stat_value_en;

        // Collect featured nodes for quick click pills
        const featuredIds = [
          ...(ch.highlightPatrons || []).slice(0, 5),
          ...(ch.highlightArtists || []).slice(0, 6)
        ];

        const pillsHtml = featuredIds
          .map((id) => {
            const n = getNodeById(id);
            if (!n) return '';
            const cls = n.nodeType === 'artist' ? 'artist-pill' : 'patron-pill';
            return `<button type="button" class="node-mini-pill ${cls}" data-inspect-id="${n.id}">${n.name}</button>`;
          })
          .join('');

        return `
          <article class="chapter-card ${idx === activeChapterIndex ? 'active' : ''}" data-chapter-index="${idx}" id="chapter-card-${idx}">
            <div class="chapter-step-row">
              <span class="chapter-step-pill">${ch.step}</span>
              <span class="chapter-eyebrow">${eyebrow}</span>
            </div>
            <h3 class="chapter-title">${title}</h3>
            <p class="chapter-body">${body}</p>
            <div class="chapter-stat-box">
              <span class="chapter-stat-label">${statLbl}</span>
              <span class="chapter-stat-value">${statVal}</span>
            </div>
            ${
              pillsHtml
                ? `<span class="chapter-QuickNodes-label">${dict.chapterNodesLabel}</span>
                   <div class="chapter-node-chips">${pillsHtml}</div>`
                : ''
            }
          </article>
        `;
      })
      .join('');

    dotsContainer.innerHTML = DATA.chapters
      .map(
        (ch, idx) =>
          `<button type="button" class="hud-dot ${idx === activeChapterIndex ? 'active' : ''}" data-dot-index="${idx}" title="${
            currentLang === 'tr' ? ch.title_tr : ch.title_en
          }"></button>`
      )
      .join('');

    // Attach click listeners on pills
    container.querySelectorAll('[data-inspect-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.inspectId;
        selectNodeAndInspect(id, false);
      });
    });

    // Attach click listeners on HUD dots
    dotsContainer.querySelectorAll('[data-dot-index]').forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.dataset.dotIndex, 10);
        const card = document.getElementById(`chapter-card-${idx}`);
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    setupScrollyObserver();
  }

  let chapterObserver = null;
  function setupScrollyObserver() {
    if (chapterObserver) chapterObserver.disconnect();
    const cards = document.querySelectorAll('.chapter-card');

    chapterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.dataset.chapterIndex, 10);
            if (!isNaN(idx) && idx !== activeChapterIndex) {
              applyScrollyChapterHighlights(idx, true);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '-32% 0px -38% 0px',
        threshold: 0.05
      }
    );

    cards.forEach((c) => chapterObserver.observe(c));
  }

  function applyScrollyChapterHighlights(idx, animate = true) {
    activeChapterIndex = idx;
    const ch = DATA.chapters[idx];
    if (!ch || !scrollyMap) return;

    document.querySelectorAll('.chapter-card').forEach((c, i) => {
      c.classList.toggle('active', i === idx);
    });
    document.querySelectorAll('.hud-dot').forEach((d, i) => {
      d.classList.toggle('active', i === idx);
    });

    const stepBadge = document.getElementById('scrolly-hud-step');
    const titleEl = document.getElementById('scrolly-hud-title');
    if (stepBadge) stepBadge.textContent = ch.step;
    if (titleEl) titleEl.textContent = currentLang === 'tr' ? ch.title_tr : ch.title_en;

    scrollyMap.focusNormalized(ch.camera.cx, ch.camera.cy, ch.camera.zoom, animate);
    scrollyMap.renderSubsetHighlights(ch.highlightArtists, ch.highlightPatrons);
  }

  // -------------------- STUDIO SIDEBAR & DIRECTORY --------------------
  function renderStudioCategoryPills() {
    const container = document.getElementById('studio-category-pills');
    if (!container) return;

    const dict = I18N[currentLang];
    const pills = [
      { id: 'all', label: `${dict.allFilter} (${allNodes.length})` },
      ...DATA.categories.map((cat) => {
        const cnt =
          cat.id === 'artist'
            ? DATA.artists.length
            : DATA.patrons.filter((p) => p.category === cat.id).length;
        return {
          id: cat.id,
          label: `${currentLang === 'tr' ? cat.name_tr : cat.name_en} (${cnt})`
        };
      })
    ];

    container.innerHTML = pills
      .map(
        (p) =>
          `<button type="button" class="cat-pill ${studioCategoryFilter === p.id ? 'active' : ''}" data-cat-id="${p.id}">${p.label}</button>`
      )
      .join('');

    container.querySelectorAll('.cat-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        studioCategoryFilter = btn.dataset.catId;
        renderStudioCategoryPills();
        renderStudioDirectory();
      });
    });
  }

  function renderStudioDirectory() {
    const listEl = document.getElementById('studio-directory-list');
    const countBadge = document.getElementById('directory-count-badge');
    if (!listEl) return;

    const dict = I18N[currentLang];
    const q = studioSearchQuery.trim().toLowerCase();

    let filtered = allNodes.filter((n) => {
      if (studioCategoryFilter !== 'all' && n.category !== studioCategoryFilter) {
        return false;
      }
      if (!q) return true;
      const hay = `${n.name} ${n.fullName || ''} ${n.city || ''} ${n.bio_tr || ''} ${n.bio_en || ''}`.toLowerCase();
      return hay.includes(q);
    });

    filtered.sort((a, b) => {
      if (studioSortMode === 'connections-desc') {
        return b.degree - a.degree || a.name.localeCompare(b.name);
      }
      if (studioSortMode === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      if (studioSortMode === 'artists-first') {
        if (a.nodeType !== b.nodeType) return a.nodeType === 'artist' ? -1 : 1;
        return b.degree - a.degree;
      }
      if (studioSortMode === 'patrons-first') {
        if (a.nodeType !== b.nodeType) return a.nodeType === 'patron' ? -1 : 1;
        return b.degree - a.degree;
      }
      return 0;
    });

    if (countBadge) {
      countBadge.textContent = `${filtered.length} ${dict.figuresUnit}`;
    }

    listEl.innerHTML = filtered
      .map((node) => {
        const isArtist = node.nodeType === 'artist';
        const cat = getCategoryInfo(node.category);
        const catLabel = currentLang === 'tr' ? cat.name_tr : cat.name_en;
        const connUnit = isArtist ? dict.patronsCountUnit : dict.artistsCountUnit;

        return `
          <button type="button" class="dir-item ${isArtist ? 'is-artist' : ''} ${
            selectedNodeId === node.id ? 'active' : ''
          }" data-dir-id="${node.id}">
            <div class="dir-thumb" style="${getMedallionBackgroundStyle(node)}">${getMedallionInnerIcon(node)}</div>
            <div class="dir-info">
              <div class="dir-name">${node.name}</div>
              <div class="dir-sub">${catLabel} · ${node.city || ''}</div>
            </div>
            <span class="dir-degree-badge">${node.degree} ${connUnit}</span>
          </button>
        `;
      })
      .join('');

    listEl.querySelectorAll('.dir-item').forEach((item) => {
      item.addEventListener('click', () => {
        const id = item.dataset.dirId;
        selectNodeAndInspect(id, true);
      });
    });
  }

  // -------------------- INSPECTOR DRAWER & NODE SELECTION --------------------
  function selectNodeAndInspect(nodeId, focusInStudio = false) {
    const node = getNodeById(nodeId);
    if (!node) return;
    selectedNodeId = node.id;

    // Highlight in both maps
    if (scrollyMap) {
      scrollyMap.renderNodeConnections(node, true);
      if (!focusInStudio) {
        scrollyMap.focusNormalized(node.x, node.y, Math.max(scrollyMap.zoom, 2.2), true);
      }
    }
    if (studioMap) {
      studioMap.renderNodeConnections(node, true);
      if (focusInStudio) {
        studioMap.focusNormalized(node.x, node.y, Math.max(studioMap.zoom, 2.65), true);
      }
    }

    // Update directory active state
    document.querySelectorAll('.dir-item').forEach((el) => {
      el.classList.toggle('active', el.dataset.dirId === node.id);
    });

    // Populate Inspector Drawer
    const drawer = document.getElementById('inspector-drawer');
    const typeBadge = document.getElementById('inspector-type-badge');
    const medallion = document.getElementById('inspector-medallion');
    const nameEl = document.getElementById('inspector-name');
    const metaEl = document.getElementById('inspector-meta');
    const statsRow = document.getElementById('inspector-stats-row');
    const bioEl = document.getElementById('inspector-bio');
    const connTitle = document.getElementById('inspector-conn-title');
    const connPills = document.getElementById('inspector-conn-pills');

    const dict = I18N[currentLang];
    const isArtist = node.nodeType === 'artist';
    const cat = getCategoryInfo(node.category);

    typeBadge.textContent = currentLang === 'tr' ? cat.name_tr : cat.name_en;
    typeBadge.classList.toggle('patron-badge', !isArtist);

    medallion.setAttribute('style', getMedallionBackgroundStyle(node));
    medallion.innerHTML = getMedallionInnerIcon(node);
    medallion.classList.toggle('patron-medallion', !isArtist);

    nameEl.textContent = node.fullName || node.name;
    metaEl.textContent = [node.era, node.city].filter(Boolean).join(' · ');

    const connUnit = isArtist ? dict.patronsCountUnit : dict.artistsCountUnit;
    statsRow.innerHTML = `
      <div class="insp-stat-card">
        <div class="insp-stat-val">${node.degree} ${connUnit}</div>
        <div class="insp-stat-lbl">${dict.statConnections}</div>
      </div>
      <div class="insp-stat-card">
        <div class="insp-stat-val">${node.city || dict.defaultCountry}</div>
        <div class="insp-stat-lbl">${dict.statLocation}</div>
      </div>
    `;

    bioEl.textContent = currentLang === 'tr' ? node.bio_tr : node.bio_en;

    const connIds = isArtist ? node.patrons : node.artists;
    connTitle.textContent = `${
      isArtist ? dict.supportedByTitle : dict.supportedArtistsTitle
    } (${connIds.length})`;

    connPills.innerHTML = connIds
      .map((cid) => {
        const cn = getNodeById(cid);
        if (!cn) return '';
        const cls = cn.nodeType === 'artist' ? 'artist-pill' : 'patron-pill';
        return `<button type="button" class="node-mini-pill ${cls}" data-conn-jump="${cn.id}">${cn.name}</button>`;
      })
      .join('');

    connPills.querySelectorAll('[data-conn-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectNodeAndInspect(btn.dataset.connJump, focusInStudio);
      });
    });

    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');

    if (typeof populateEditorNodeForm === 'function') {
      populateEditorNodeForm(node);
    }
  }

  function closeInspectorDrawer() {
    selectedNodeId = null;
    const drawer = document.getElementById('inspector-drawer');
    if (drawer) {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (studioMap) studioMap.clearConnections();
    if (scrollyMap) applyScrollyChapterHighlights(activeChapterIndex, false);
    document.querySelectorAll('.dir-item').forEach((el) => el.classList.remove('active'));
  }

  // -------------------- ANALYTICS & TAXONOMY CHARTS --------------------
  function renderAnalyticsSection() {
    const taxGrid = document.getElementById('taxonomy-breakdown-grid');
    const topArtistsEl = document.getElementById('chart-top-artists');
    const topPatronsEl = document.getElementById('chart-top-patrons');
    if (!taxGrid || !topArtistsEl || !topPatronsEl) return;

    const dict = I18N[currentLang];

    // 1. Taxonomy Breakdown Cards
    taxGrid.innerHTML = DATA.categories
      .map((cat) => {
        const cnt =
          cat.id === 'artist'
            ? DATA.artists.length
            : DATA.patrons.filter((p) => p.category === cat.id).length;
        const name = currentLang === 'tr' ? cat.name_tr : cat.name_en;
        const desc = currentLang === 'tr' ? cat.desc_tr : cat.desc_en;

        return `
          <div class="tax-card" data-tax-cat="${cat.id}">
            <div class="tax-card-top">
              <span class="tax-card-count">${cnt}</span>
              <span>${getCategorySymbolSVG(cat.shape, cat.color)}</span>
            </div>
            <div class="tax-card-title">${name}</div>
            <div class="tax-card-desc">${desc}</div>
          </div>
        `;
      })
      .join('');

    taxGrid.querySelectorAll('.tax-card').forEach((card) => {
      card.addEventListener('click', () => {
        studioCategoryFilter = card.dataset.taxCat;
        openSpotlightModal(card.dataset.taxCat);
      });
    });

    // 2. Top 10 Supported Artists
    const sortedArtists = [... artistMap.values()]
      .sort((a, b) => b.degree - a.degree || b.r - a.r)
      .slice(0, 10);
    const maxArtDeg = sortedArtists[0] ? sortedArtists[0].degree : 18;

    topArtistsEl.innerHTML = sortedArtists
      .map((art, i) => {
        const pct = Math.round((art.degree / maxArtDeg) * 100);
        return `
          <div class="rank-row" data-rank-id="${art.id}">
            <span class="rank-num">${i + 1}</span>
            <div class="rank-avatar" style="${getMedallionBackgroundStyle(art)}">${getMedallionInnerIcon(art)}</div>
            <span class="rank-name">${art.name}</span>
            <div class="rank-bar-track">
              <div class="rank-bar-fill" style="width: ${pct}%"></div>
            </div>
            <span class="rank-val">${art.degree}</span>
          </div>
        `;
      })
      .join('');

    // 3. Top 10 Prolific Patrons
    const sortedPatrons = [...patronMap.values()]
      .sort((a, b) => b.degree - a.degree || (b.r || 1) - (a.r || 1))
      .slice(0, 10);
    const maxPatDeg = sortedPatrons[0] ? sortedPatrons[0].degree : 9;

    topPatronsEl.innerHTML = sortedPatrons
      .map((pat, i) => {
        const pct = Math.round((pat.degree / maxPatDeg) * 100);
        return `
          <div class="rank-row patron-rank" data-rank-id="${pat.id}">
            <span class="rank-num">${i + 1}</span>
            <div class="rank-avatar" style="${getMedallionBackgroundStyle(pat)}">${getMedallionInnerIcon(pat)}</div>
            <span class="rank-name">${pat.name}</span>
            <div class="rank-bar-track">
              <div class="rank-bar-fill" style="width: ${pct}%"></div>
            </div>
            <span class="rank-val">${pat.degree}</span>
          </div>
        `;
      })
      .join('');

    document.querySelectorAll('[data-rank-id]').forEach((row) => {
      row.addEventListener('click', () => {
        const id = row.dataset.rankId;
        (document.getElementById('artwork-stage') || document.getElementById('explore-section'))?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => selectNodeAndInspect(id, true), 350);
      });
    });
  }

  // -------------------- RENDER SOURCES --------------------
  function renderSourcesSection() {
    const container = document.getElementById('sources-list-container');
    if (!container) return;

    container.innerHTML = DATA.sources
      .map(
        (s) => `
        <div class="source-item-card">
          <div class="source-citation">${s.citation}</div>
          <div class="source-note">${currentLang === 'tr' ? s.note_tr : s.note_en}</div>
        </div>
      `
      )
      .join('');
  }

  // -------------------- LOSSLESS VECTOR PDF RENDERING (PDF.js) --------------------
  async function renderLosslessVectorPdfLayer(enable) {
    const canvas = document.getElementById('studio-pdf-canvas');
    const statusBadge = document.getElementById('pdf-render-status');
    const statusText = document.getElementById('pdf-render-status-text');
    if (!canvas) return;

    if (!enable) {
      canvas.hidden = true;
      if (statusBadge) statusBadge.hidden = true;
      return;
    }

    canvas.hidden = false;
    if (vectorPdfRendered) return;

    if (!window.pdfjsLib) {
      if (statusBadge) {
        statusBadge.hidden = false;
        statusText.textContent = 'Yüksek çözünürlüklü (4200×2999) kayıpsız katman aktif.';
        setTimeout(() => {
          statusBadge.hidden = true;
        }, 3000);
      }
      return;
    }

    try {
      if (statusBadge) {
        statusBadge.hidden = false;
        statusText.textContent =
          currentLang === 'tr'
            ? 'Orijinal PDF vektörel olarak işleniyor...'
            : 'Rendering lossless vector PDF layer...';
      }
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

      const loadingTask = window.pdfjsLib.getDocument('patronage.pdf');
      const pdf = await loadingTask.promise;
      const page = await pdf.getPage(1);

      const viewport = page.getViewport({ scale: 2.5 });
      const ctx = canvas.getContext('2d');
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      await page.render({ canvasContext: ctx, viewport }).promise;
      vectorPdfRendered = true;

      if (statusBadge) {
        statusText.textContent =
          currentLang === 'tr'
            ? 'Kayıpsız Vektörel PDF Katmanı Aktif'
            : 'Lossless Vector PDF Layer Active';
        setTimeout(() => {
          statusBadge.hidden = true;
        }, 2600);
      }
    } catch (err) {
      console.warn('PDF.js fallback to 4200px master raster:', err);
      canvas.hidden = true;
      if (statusBadge) statusBadge.hidden = true;
    }
  }

  // -------------------- APPLY LANGUAGE SWITCH --------------------
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    const dict = I18N[lang];
    if (dict.siteTitle) {
      document.title = dict.siteTitle;
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) {
        el.placeholder = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.dataset.i18nTitle;
      if (dict[key] !== undefined) {
        el.title = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    renderHeroLegend();
    renderScrollyChapters();
    renderStudioCategoryPills();
    renderStudioDirectory();
    renderAnalyticsSection();
    renderSourcesSection();

    const spotInput = document.getElementById('spotlight-input');
    if (spotInput && dict.spotlightPlaceholder) {
      spotInput.placeholder = dict.spotlightPlaceholder;
    }

    const txtSub = document.getElementById('ed-txt-subtitle');
    if (txtSub && dict.heroSubtitle) {
      txtSub.value = dict.heroSubtitle;
    }

    if (typeof window.renderSpotlightUI === 'function') {
      window.renderSpotlightUI();
    }

    if (selectedNodeId) {
      selectNodeAndInspect(selectedNodeId, false);
    }
  }

  // -------------------- BIND UI CONTROLS --------------------
  function bindUIControls() {
    // Language buttons
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.dataset.lang);
      });
    });

    // Scrolly reset focus button
    const resetScrollyBtn = document.getElementById('scrolly-reset-cam');
    if (resetScrollyBtn) {
      resetScrollyBtn.addEventListener('click', () => {
        applyScrollyChapterHighlights(activeChapterIndex, true);
      });
    }

    // Studio search input
    const searchInput = document.getElementById('studio-search-input');
    const clearBtn = document.getElementById('studio-search-clear');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        studioSearchQuery = searchInput.value;
        if (clearBtn) clearBtn.hidden = !studioSearchQuery;
        renderStudioDirectory();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        studioSearchQuery = '';
        if (searchInput) searchInput.value = '';
        clearBtn.hidden = true;
        renderStudioDirectory();
      });
    }

    // Studio sort select
    const sortSelect = document.getElementById('studio-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        studioSortMode = sortSelect.value;
        renderStudioDirectory();
      });
    }

    // Studio toolbar zoom controls
    document.getElementById('btn-zoom-in')?.addEventListener('click', () => {
      if (!studioMap) return;
      const rect = studioMap.viewport.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const nextZoom = Math.min(8.0, studioMap.zoom * 1.32);
      const wx = (cx - studioMap.panX) / studioMap.zoom;
      const wy = (cy - studioMap.panY) / studioMap.zoom;
      studioMap.animateTo(cx - wx * nextZoom, cy - wy * nextZoom, nextZoom, true);
    });

    document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
      if (!studioMap) return;
      const rect = studioMap.viewport.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const nextZoom = Math.max(0.85, studioMap.zoom * 0.76);
      const wx = (cx - studioMap.panX) / studioMap.zoom;
      const wy = (cy - studioMap.panY) / studioMap.zoom;
      studioMap.animateTo(cx - wx * nextZoom, cy - wy * nextZoom, nextZoom, true);
    });

    function resetToInitialState() {
      closeInspectorDrawer();
      const spotBackdrop = document.getElementById('spotlight-backdrop');
      if (spotBackdrop) spotBackdrop.hidden = true;
      const edDrawer = document.getElementById('design-editor-drawer');
      edDrawer?.classList.remove('open');
      const ws = document.getElementById('studio-workspace');
      if (ws?.classList.contains('is-fullscreen')) {
        ws.classList.remove('is-fullscreen');
        setTimeout(() => studioMap?.measureAndFit(), 50);
      } else if (studioMap) {
        studioMap.clearConnections();
        studioMap.focusNormalized(50, 50, 1.0, true);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    document.getElementById('btn-zoom-reset')?.addEventListener('click', resetToInitialState);

    // Toggle hotspots ring visibility
    const hotspotsToggle = document.getElementById('toggle-hotspots');
    if (hotspotsToggle) {
      hotspotsToggle.addEventListener('change', () => {
        const vp = document.getElementById('studio-viewport');
        vp.classList.toggle('show-hotspots', hotspotsToggle.checked);
      });
    }

    // Spotlight Command Modal (⌘K)
    const spotBackdrop = document.getElementById('spotlight-backdrop');
    const spotInput = document.getElementById('spotlight-input');
    const spotPills = document.getElementById('spotlight-filter-pills');
    const spotGrid = document.getElementById('spotlight-results-grid');
    const spotCount = document.getElementById('spotlight-count');
    let spotCategory = 'all';

    function renderSpotlightResults() {
      if (!spotGrid || !spotPills) return;
      const dict = I18N[currentLang];
      const q = (spotInput?.value || '').trim().toLowerCase();

      const pills = [
        { id: 'all', label: `${dict.allFilter} (${allNodes.length})` },
        ...DATA.categories.map((cat) => {
          const cnt =
            cat.id === 'artist'
              ? DATA.artists.length
              : DATA.patrons.filter((p) => p.category === cat.id).length;
          return {
            id: cat.id,
            label: `${currentLang === 'tr' ? cat.name_tr : cat.name_en} (${cnt})`
          };
        })
      ];

      spotPills.innerHTML = pills
        .map(
          (p) =>
            `<button type="button" class="spot-cat-btn ${spotCategory === p.id ? 'active' : ''}" data-spot-cat="${p.id}">${p.label}</button>`
        )
        .join('');

      spotPills.querySelectorAll('.spot-cat-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          spotCategory = btn.dataset.spotCat;
          renderSpotlightResults();
        });
      });

      const matches = allNodes
        .filter((n) => {
          if (spotCategory !== 'all' && n.category !== spotCategory) return false;
          if (!q) return true;
          return `${n.name} ${n.fullName || ''} ${n.city || ''} ${n.bio_tr || ''} ${n.bio_en || ''}`
            .toLowerCase()
            .includes(q);
        })
        .sort((a, b) => b.degree - a.degree || a.name.localeCompare(b.name));

      if (spotCount) {
        spotCount.textContent = `${matches.length} ${dict.figuresUnit}`;
      }

      spotGrid.innerHTML = matches
        .map((n) => {
          const isArtist = n.nodeType === 'artist';
          const connUnit = isArtist ? dict.patronsCountUnit : dict.artistsCountUnit;
          return `
            <button type="button" class="spot-item" data-spot-id="${n.id}">
              <div class="dir-thumb" style="width:36px;height:36px;${getMedallionBackgroundStyle(n)}">${getMedallionInnerIcon(n)}</div>
              <div class="dir-info">
                <div class="dir-name">${n.name}</div>
                <div class="dir-sub">${n.city || ''} · ${n.degree} ${connUnit}</div>
              </div>
            </button>
          `;
        })
        .join('');

      spotGrid.querySelectorAll('.spot-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (spotBackdrop) spotBackdrop.hidden = true;
          (document.getElementById('artwork-stage') || document.getElementById('explore-section'))?.scrollIntoView({ behavior: 'smooth' });
          setTimeout(() => selectNodeAndInspect(btn.dataset.spotId, true), 220);
        });
      });
    }

    window.renderSpotlightUI = renderSpotlightResults;

    window.openSpotlightModal = function (initialCat = 'all') {
      if (!spotBackdrop) return;
      spotCategory = initialCat;
      spotBackdrop.hidden = false;
      renderSpotlightResults();
      setTimeout(() => spotInput?.focus(), 40);
    };

    document.getElementById('btn-open-spotlight')?.addEventListener('click', () => {
      window.openSpotlightModal('all');
    });

    document.getElementById('nav-spotlight-btn')?.addEventListener('click', () => {
      window.openSpotlightModal('all');
    });

    document.getElementById('btn-close-spotlight')?.addEventListener('click', () => {
      if (spotBackdrop) spotBackdrop.hidden = true;
    });

    spotBackdrop?.addEventListener('click', (e) => {
      if (e.target === spotBackdrop) spotBackdrop.hidden = true;
    });

    spotInput?.addEventListener('input', renderSpotlightResults);

    // Toggle Vector PDF.js canvas render
    const vectorToggle = document.getElementById('toggle-vector-pdf');
    if (vectorToggle) {
      vectorToggle.addEventListener('change', () => {
        renderLosslessVectorPdfLayer(vectorToggle.checked);
      });
    }

    // Fullscreen studio toggle
    const fsBtn = document.getElementById('btn-fullscreen-studio');
    const workspace = document.getElementById('studio-workspace');
    if (fsBtn && workspace) {
      fsBtn.addEventListener('click', () => {
        workspace.classList.toggle('is-fullscreen');
        setTimeout(() => {
          if (studioMap) studioMap.measureAndFit();
        }, 60);
      });
    }

    // Inspector close & focus buttons
    document.getElementById('inspector-close-btn')?.addEventListener('click', closeInspectorDrawer);
    document.getElementById('btn-inspector-focus')?.addEventListener('click', () => {
      if (!selectedNodeId) return;
      const id = selectedNodeId;
      (document.getElementById('artwork-stage') || document.getElementById('explore-section'))?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => selectNodeAndInspect(id, true), 350);
    });

    // Global Keyboard Shortcuts: ⌘K / '/' opens Spotlight, 'R' or 'Escape' resets to initial state
    window.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        window.openSpotlightModal('all');
        return;
      }

      if (!isInput && e.key === '/') {
        e.preventDefault();
        window.openSpotlightModal('all');
        return;
      }

      if (!isInput && (e.key === 'r' || e.key === 'R')) {
        e.preventDefault();
        resetToInitialState();
        return;
      }

      if (e.key === 'Escape') {
        if (spotBackdrop && !spotBackdrop.hidden) {
          spotBackdrop.hidden = true;
          return;
        }
        resetToInitialState();
      }
    });
  }

  // -------------------- LIVE DESIGN & CONTENT EDITOR ENGINE --------------------
  const THEME_PRESETS = {
    parchment: {
      bg: '#efe7d8',
      card: '#faf6ee',
      ink: '#252718',
      ink2: '#4e5038',
      artist: '#274690',
      patron: '#53542c',
      gold: '#b88728'
    },
    'museum-dark': {
      bg: '#161712',
      card: '#22241c',
      ink: '#f5efe2',
      ink2: '#c5bda8',
      artist: '#5c87e8',
      patron: '#9b9e5c',
      gold: '#e0aa3e'
    },
    ivory: {
      bg: '#f8f7f4',
      card: '#ffffff',
      ink: '#18181b',
      ink2: '#52525b',
      artist: '#1d4ed8',
      patron: '#3f6212',
      gold: '#ca8a04'
    },
    medici: {
      bg: '#f2e5d5',
      card: '#fcf7f1',
      ink: '#2b1810',
      ink2: '#5c3a2e',
      artist: '#7c1d26',
      patron: '#4a4e26',
      gold: '#c88a1b'
    }
  };

  let pinDragEnabled = false;
  let draggingNode = null;
  let dynamicStyleEl = null;

  function ensureDynamicStyleEl() {
    if (!dynamicStyleEl) {
      dynamicStyleEl = document.createElement('style');
      dynamicStyleEl.id = 'customizer-dynamic-styles';
      document.head.appendChild(dynamicStyleEl);
    }
    return dynamicStyleEl;
  }

  function populateEditorNodeForm(node) {
    const emptyHint = document.getElementById('ed-node-empty-hint');
    const formEl = document.getElementById('ed-node-form');
    if (!formEl || !emptyHint) return;

    if (!node) {
      emptyHint.hidden = false;
      formEl.hidden = true;
      return;
    }

    emptyHint.hidden = true;
    formEl.hidden = false;
    document.getElementById('ed-node-name').value = node.name || '';
    document.getElementById('ed-node-fullname').value = node.fullName || node.name || '';
    document.getElementById('ed-node-city').value = node.city || '';
    document.getElementById('ed-node-era').value = node.era || '';
    document.getElementById('ed-node-x').value = node.x;
    document.getElementById('ed-node-y').value = node.y;
    document.getElementById('ed-node-r').value = node.r || 1.0;
    document.getElementById('ed-node-biotr').value = node.bio_tr || '';
  }

  function initDesignEditor() {
    const drawer = document.getElementById('design-editor-drawer');
    const openBtn = document.getElementById('btn-open-customizer');
    const closeBtn = document.getElementById('btn-close-customizer');
    if (!drawer) return;

    openBtn?.addEventListener('click', () => {
      drawer.classList.toggle('open');
      drawer.setAttribute('aria-hidden', drawer.classList.contains('open') ? 'false' : 'true');
    });

    closeBtn?.addEventListener('click', () => {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    });

    // Tab switching
    const tabs = drawer.querySelectorAll('.editor-tab');
    const panes = {
      theme: document.getElementById('ed-pane-theme'),
      map: document.getElementById('ed-pane-map'),
      layout: document.getElementById('ed-pane-layout'),
      content: document.getElementById('ed-pane-content')
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.edTab;
        tabs.forEach((t) => t.classList.toggle('active', t === tab));
        Object.keys(panes).forEach((k) => {
          panes[k]?.classList.toggle('active', k === target);
        });
      });
    });

    // 1. Color & Preset Controls
    const colInputs = {
      bg: document.getElementById('ed-col-bg'),
      card: document.getElementById('ed-col-card'),
      ink: document.getElementById('ed-col-ink'),
      ink2: document.getElementById('ed-col-ink2'),
      artist: document.getElementById('ed-col-artist'),
      patron: document.getElementById('ed-col-patron'),
      gold: document.getElementById('ed-col-gold')
    };

    function applyColorsFromInputs() {
      const r = document.documentElement.style;
      r.setProperty('--bg-parchment', colInputs.bg.value);
      r.setProperty('--bg-card-solid', colInputs.card.value);
      r.setProperty('--bg-card', colInputs.card.value);
      r.setProperty('--ink-primary', colInputs.ink.value);
      r.setProperty('--ink-secondary', colInputs.ink2.value);
      r.setProperty('--artist-blue', colInputs.artist.value);
      r.setProperty('--patron-olive', colInputs.patron.value);
      r.setProperty('--renaissance-gold', colInputs.gold.value);
    }

    Object.values(colInputs).forEach((inp) => {
      inp?.addEventListener('input', applyColorsFromInputs);
    });

    drawer.querySelectorAll('[data-theme-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = THEME_PRESETS[btn.dataset.themePreset];
        if (!p) return;
        colInputs.bg.value = p.bg;
        colInputs.card.value = p.card;
        colInputs.ink.value = p.ink;
        colInputs.ink2.value = p.ink2;
        colInputs.artist.value = p.artist;
        colInputs.patron.value = p.patron;
        colInputs.gold.value = p.gold;
        applyColorsFromInputs();
      });
    });

    // Typography & Radius
    document.getElementById('ed-font-display')?.addEventListener('change', (e) => {
      document.documentElement.style.setProperty('--font-display', e.target.value);
    });
    document.getElementById('ed-font-sans')?.addEventListener('change', (e) => {
      document.documentElement.style.setProperty('--font-sans', e.target.value);
    });

    const rngTitleSize = document.getElementById('ed-rng-titlesize');
    rngTitleSize?.addEventListener('input', () => {
      const val = rngTitleSize.value;
      document.getElementById('ed-val-titlesize').textContent = `${val} rem`;
      const heroTitle = document.querySelector('.hero-display-title');
      if (heroTitle) heroTitle.style.fontSize = `${val}rem`;
    });

    const rngRadius = document.getElementById('ed-rng-radius');
    rngRadius?.addEventListener('input', () => {
      const px = `${rngRadius.value}px`;
      document.getElementById('ed-val-radius').textContent = `${rngRadius.value} px`;
      document.querySelectorAll('.kpi-card, .hero-legend-panel, .studio-sidebar, .studio-canvas-area, .tax-card, .ranking-panel, .source-item-card, .author-signature-card').forEach((el) => {
        el.style.borderRadius = px;
      });
    });

    // 2. Map, Arrows & Hotspots Controls
    const rngGlow = document.getElementById('ed-rng-arrowglow');
    const rngFlow = document.getElementById('ed-rng-arrowflow');
    const rngSpeed = document.getElementById('ed-rng-arrowspeed');

    function updateArrowStyles() {
      const glowW = rngGlow ? rngGlow.value : 0.62;
      const flowW = rngFlow ? rngFlow.value : 0.24;
      const speedS = rngSpeed ? rngSpeed.value : 1.4;
      document.getElementById('ed-val-arrowglow').textContent = glowW;
      document.getElementById('ed-val-arrowflow').textContent = flowW;
      document.getElementById('ed-val-arrowspeed').textContent = `${speedS}s`;

      ensureDynamicStyleEl().textContent = `
        .existing-arrow-glow { stroke-width: ${glowW} !important; }
        .existing-arrow-flow { stroke-width: ${flowW} !important; animation-duration: ${speedS}s !important; }
      `;
    }

    [rngGlow, rngFlow, rngSpeed].forEach((el) => el?.addEventListener('input', updateArrowStyles));

    // Show All 193 Arrows Continuously
    const chkAllArrows = document.getElementById('ed-chk-allarrows');
    chkAllArrows?.addEventListener('change', () => {
      if (!studioMap) return;
      if (chkAllArrows.checked) {
        studioMap.svg.innerHTML = '';
        (DATA.arrows || []).forEach((arr) => studioMap.appendExistingArrow(arr, false));
      } else {
        studioMap.clearConnections();
      }
    });

    // Hotspot Scale
    const rngHotspotScale = document.getElementById('ed-rng-hotspotscale');
    rngHotspotScale?.addEventListener('input', () => {
      const sc = parseFloat(rngHotspotScale.value);
      document.getElementById('ed-val-hotspotscale').textContent = `${sc.toFixed(2)}x`;
      if (!studioMap) return;
      allNodes.forEach((node) => {
        const el = studioMap.hotspotElements.get(node.id);
        if (!el) return;
        const isArtist = node.nodeType === 'artist';
        const rPct = (isArtist ? Math.max(1.25, node.r * 1.38) : Math.max(1.15, (node.r || 1.0) * 1.15)) * sc;
        el.style.width = `${rPct * 2}%`;
        el.style.height = `${rPct * 2 * PDF_ASPECT}%`;
      });
    });

    // Pin Dragging Mode & Show Rings on Map
    document.getElementById('ed-chk-showrings')?.addEventListener('change', (e) => {
      document.getElementById('studio-viewport')?.classList.toggle('show-hotspots', e.target.checked);
    });

    const chkDragPins = document.getElementById('ed-chk-dragpins');
    chkDragPins?.addEventListener('change', () => {
      pinDragEnabled = chkDragPins.checked;
      document.getElementById('studio-viewport')?.classList.toggle('pin-drag-mode', pinDragEnabled);
    });

    if (studioMap) {
      studioMap.hotspotElements.forEach((el, nodeId) => {
        el.addEventListener('mousedown', (e) => {
          if (!pinDragEnabled) return;
          e.stopPropagation();
          e.preventDefault();
          draggingNode = getNodeById(nodeId);
        });
      });

      window.addEventListener('mousemove', (e) => {
        if (!pinDragEnabled || !draggingNode || !studioMap) return;
        const worldRect = studioMap.world.getBoundingClientRect();
        const nx = Math.max(0.5, Math.min(99.5, ((e.clientX - worldRect.left) / worldRect.width) * 100));
        const ny = Math.max(0.5, Math.min(99.5, ((e.clientY - worldRect.top) / worldRect.height) * 100));
        draggingNode.x = Number(nx.toFixed(2));
        draggingNode.y = Number(ny.toFixed(2));
        const el = studioMap.hotspotElements.get(draggingNode.id);
        if (el) {
          el.style.left = `${draggingNode.x}%`;
          el.style.top = `${draggingNode.y}%`;
        }
        if (selectedNodeId === draggingNode.id) {
          populateEditorNodeForm(draggingNode);
        }
      });

      window.addEventListener('mouseup', () => {
        draggingNode = null;
      });
    }

    // Image Filters (Brightness, Contrast, Saturate)
    const rngBright = document.getElementById('ed-rng-bright');
    const rngContrast = document.getElementById('ed-rng-contrast');
    const rngSaturate = document.getElementById('ed-rng-saturate');

    function updateMapImageFilter() {
      const b = rngBright.value;
      const c = rngContrast.value;
      const s = rngSaturate.value;
      document.getElementById('ed-val-bright').textContent = `${b}%`;
      document.getElementById('ed-val-contrast').textContent = `${c}%`;
      document.getElementById('ed-val-saturate').textContent = `${s}%`;
      const img = document.getElementById('studio-base-img');
      if (img) {
        img.style.filter = `brightness(${b}%) contrast(${c}%) saturate(${s}%)`;
      }
    }

    [rngBright, rngContrast, rngSaturate].forEach((el) => el?.addEventListener('input', updateMapImageFilter));

    // 3. Layout & Section Visibility Controls
    const visBindings = [
      { id: 'ed-vis-hero', sel: '#hero' },
      { id: 'ed-vis-howto', sel: '#how-to-read' },
      { id: 'ed-vis-closeups', sel: '#close-ups' },
      { id: 'ed-vis-sources', sel: '#colophon' }
    ];

    // Click on Curated Close-up Cards flies directly to that node on the artwork
    document.querySelectorAll('[data-focus-node]').forEach((card) => {
      card.addEventListener('click', () => {
        const nodeId = card.dataset.focusNode;
        document.getElementById('artwork-stage')?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => selectNodeAndInspect(nodeId, true), 350);
      });
    });

    visBindings.forEach(({ id, sel }) => {
      const chk = document.getElementById(id);
      chk?.addEventListener('change', () => {
        const target = document.querySelector(sel);
        if (target) target.style.display = chk.checked ? '' : 'none';
      });
    });

    const chkSidebar = document.getElementById('ed-vis-sidebar');
    const ws = document.getElementById('studio-workspace');
    chkSidebar?.addEventListener('change', () => {
      ws?.classList.toggle('sidebar-hidden', !chkSidebar.checked);
      setTimeout(() => studioMap?.measureAndFit(), 60);
    });

    document.getElementById('ed-sidebar-pos')?.addEventListener('change', (e) => {
      ws?.classList.toggle('sidebar-right', e.target.value === 'right');
      setTimeout(() => studioMap?.measureAndFit(), 60);
    });

    const rngMapHeight = document.getElementById('ed-rng-mapheight');
    rngMapHeight?.addEventListener('input', () => {
      const vh = rngMapHeight.value;
      document.getElementById('ed-val-mapheight').textContent = `${vh} vh`;
      if (ws) {
        ws.style.height = `${vh}vh`;
        setTimeout(() => studioMap?.measureAndFit(), 40);
      }
    });

    // 4. Live Text & Node Data Editing
    const chkInlineEdit = document.getElementById('ed-chk-inlineedit');
    chkInlineEdit?.addEventListener('change', () => {
      const enabled = chkInlineEdit.checked;
      document.body.classList.toggle('inline-edit-active', enabled);
      const editableSelectors =
        '.hero-eyebrow, .hero-display-title, .hero-subtitle, .kpi-number, .kpi-label, .kpi-sub, .section-eyebrow, .section-title, .explore-header-desc, .section-desc, .ranking-title, .ranking-sub, .sources-lead, .sig-name, .sig-role, .source-citation, .source-note';
      document.querySelectorAll(editableSelectors).forEach((el) => {
        if (enabled) {
          el.setAttribute('contenteditable', 'true');
        } else {
          el.removeAttribute('contenteditable');
        }
      });
    });

    const txtTitle = document.getElementById('ed-txt-title');
    const txtEyebrow = document.getElementById('ed-txt-eyebrow');
    const txtSubtitle = document.getElementById('ed-txt-subtitle');

    if (txtSubtitle) {
      const subEl = document.querySelector('.hero-subtitle');
      if (subEl) txtSubtitle.value = subEl.textContent.trim();
    }

    txtTitle?.addEventListener('input', () => {
      const el = document.querySelector('.hero-display-title em');
      if (el) el.textContent = txtTitle.value;
      const brandMain = document.querySelector('.brand-main');
      if (brandMain) brandMain.textContent = txtTitle.value;
    });

    txtEyebrow?.addEventListener('input', () => {
      const el = document.querySelector('.hero-eyebrow');
      if (el) el.textContent = txtEyebrow.value;
    });

    txtSubtitle?.addEventListener('input', () => {
      const el = document.querySelector('.hero-subtitle');
      if (el) el.innerHTML = txtSubtitle.value;
    });

    // Node Form Live Binding
    ['ed-node-name', 'ed-node-fullname', 'ed-node-city', 'ed-node-era', 'ed-node-x', 'ed-node-y', 'ed-node-r', 'ed-node-biotr'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', () => {
        if (!selectedNodeId) return;
        const node = getNodeById(selectedNodeId);
        if (!node) return;
        node.name = document.getElementById('ed-node-name').value;
        node.fullName = document.getElementById('ed-node-fullname').value;
        node.city = document.getElementById('ed-node-city').value;
        node.era = document.getElementById('ed-node-era').value;
        node.x = parseFloat(document.getElementById('ed-node-x').value) || node.x;
        node.y = parseFloat(document.getElementById('ed-node-y').value) || node.y;
        node.r = parseFloat(document.getElementById('ed-node-r').value) || node.r;
        node.bio_tr = document.getElementById('ed-node-biotr').value;

        const hs = studioMap?.hotspotElements.get(node.id);
        if (hs) {
          hs.style.left = `${node.x}%`;
          hs.style.top = `${node.y}%`;
        }
        renderStudioDirectory();
        renderAnalyticsSection();
        selectNodeAndInspect(node.id, false);
      });
    });

    // Export customized data.js
    document.getElementById('btn-ed-export-json')?.addEventListener('click', () => {
      const exportContent =
        '// Patronage in the Renaissance — Customized Dataset\nwindow.PATRONAGE_DATA = ' +
        JSON.stringify(DATA, null, 2) +
        ';\n';
      const blob = new Blob([exportContent], { type: 'application/javascript;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'data.js';
      a.click();
      URL.revokeObjectURL(url);
    });

    // Reset all customizations
    document.getElementById('btn-ed-reset')?.addEventListener('click', () => {
      window.location.reload();
    });
  }

  // -------------------- BOOTSTRAP --------------------
  document.addEventListener('DOMContentLoaded', () => {
    initMaps();
    bindUIControls();
    applyLanguage('tr');
    initDesignEditor();
  });
})();
