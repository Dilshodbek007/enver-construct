import type {
  FaqItem,
  FeatureItem,
  Lang,
  PillarTabItem,
  ProjectItem,
  ServiceCardItem,
  TeamMember,
} from '../types';

export interface LocaleDictionary {
  metaTitle: string;
  topbar: {
    hours: string;
    region: string;
  };
  nav: {
    projects: string;
    services: string;
    company: string;
    calculator: string;
    contacts: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    statNumber: string;
    statLabel: string;
    primaryCta: string;
    secondaryCta: string;
    coords: string;
    scrollHint: string;
  };
  marquee: {
    line1: string;
    line2: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    p1: string;
    p2: string;
    stats: {
      val1: string;
      lbl1: string;
      val2: string;
      lbl2: string;
      val3: string;
      lbl3: string;
    };
    partnersEyebrow: string;
  };
  servicesDark: {
    eyebrow: string;
    headline: string;
    allBtn: string;
    cards: ServiceCardItem[];
  };
  servicesMatrix: {
    eyebrow: string;
    headline: string;
    actionLabel: string;
    rows: {
      num: string;
      title: string;
      desc: string;
      image: string;
      tag: string;
    }[];
  };
  projects: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    filters: {
      all: string;
      residential: string;
      commercial: string;
      industrial: string;
    };
    floorsLabel: string;
    areaLabel: string;
    handoverLabel: string;
    inspectBtn: string;
    modalClose: string;
    modalStages: string;
    modalSpecs: string;
    modalCta: string;
    items: ProjectItem[];
  };
  pillars: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    tabs: PillarTabItem[];
  };
  calculator: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    typeLabel: string;
    types: {
      id: 'residential' | 'commercial' | 'industrial' | 'fitout';
      label: string;
      monthsPer1k: number;
      baseMonths: number;
      concreteFactor: number;
      rateUsdMin: number;
      rateUsdMax: number;
    }[];
    classLabel: string;
    classes: {
      id: 'standard' | 'business' | 'heavy';
      label: string;
      mult: number;
    }[];
    areaLabel: string;
    resultTitle: string;
    estDuration: string;
    monthsUnit: string;
    estConcrete: string;
    estCrews: string;
    crewsUnit: string;
    estBudget: string;
    disclaimer: string;
    applyBtn: string;
  };
  featuresSticky: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    items: FeatureItem[];
  };
  faq: {
    eyebrow: string;
    headline: string;
    items: FaqItem[];
  };
  team: {
    eyebrow: string;
    headline: string;
    members: TeamMember[];
  };
  ctaBanner: {
    headline: string;
    subtext: string;
    btn: string;
  };
  contact: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    phoneLabel: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursValue: string;
    emailLabel: string;
    formName: string;
    formNamePh: string;
    formPhone: string;
    formType: string;
    formNote: string;
    formNotePh: string;
    submitBtn: string;
    successTitle: string;
    successBody: string;
    resetBtn: string;
    prefillNote: string;
  };
  footer: {
    touchTitle: string;
    companyTitle: string;
    servicesTitle: string;
    companyLinks: { label: string; href: string }[];
    serviceLinks: string[];
    copyright: string;
    watermark: string;
  };
}

export const TRANSLATIONS: Record<Lang, LocaleDictionary> = {
  ru: {
    metaTitle: 'ENVER — Генподрядная строительная компания полного цикла',
    topbar: {
      hours: 'Пн–Сб: 09:00 – 19:00',
      region: 'Ташкент · Самарканд · Узбекистан',
    },
    nav: {
      projects: 'Проекты',
      services: 'Услуги',
      company: 'Компания',
      calculator: 'Смета',
      contacts: 'Контакты',
      cta: 'Получить расчёт',
    },
    hero: {
      eyebrow: 'от проекта и нулевого цикла до ввода в эксплуатацию',
      titleLine1: 'НАДЁЖНОЕ СТРОИТЕЛЬСТВО,',
      titleLine2: 'ЧЁТКИЕ СРОКИ.',
      subtitle:
        'ENVER — генеральный подрядчик жилых комплексов, бизнес-центров и промышленных объектов в Узбекистане. Фиксируем сроки в договоре, открываем каждый этап стройки и контролируем материалы собственной лабораторией.',
      statNumber: '120 000+',
      statLabel: 'м² монолита и металлоконструкций в работе и сдано',
      primaryCta: 'Обсудить проект',
      secondaryCta: 'Смотреть объекты',
      coords: '41°18′N 69°14′E · ШНК / ГОСТ · ISO 9001:2015',
      scrollHint: 'ЛИСТАЙТЕ ВНИЗ',
    },
    marquee: {
      line1: 'ВАШЕ ВИДЕНИЕ — НАШЕ СТРОИТЕЛЬСТВО · ТОЧНОСТЬ В КАЖДОМ МИЛЛИМЕТРЕ · ',
      line2: 'ГЕНПОДРЯД · МОНОЛИТ · BIM-ИНЖИНИРИНГ · ПРОМЫШЛЕННЫЕ ОБЪЕКТЫ · ',
    },
    about: {
      eyebrow: 'инженерная дисциплина',
      headline: 'МЫ СТРОИМ НЕ ПРОСТО ЗДАНИЯ — МЫ ЗАКЛАДЫВАЕМ ОПОРУ ГОРОДОВ',
      p1: 'С 2020 года команда ENVER реализует жилые кварталы, коммерческие здания и логистические терминалы в Ташкенте, Ташкентской области и Самарканде. Каждая стройплощадка подключена к цифровому графику и недельному фотоотчёту.',
      p2: 'Мы объединяем собственную службу ПТО, парк строительной техники, сертифицированных монолитчиков и жёсткий входной контроль бетона B25–B40 и арматуры А500С по нормам ШНК.',
      stats: {
        val1: '46+',
        lbl1: 'Успешных этапов и корпусов по всему Узбекистану',
        val2: '99.4%',
        lbl2: 'Соблюдение договорных сроков сдачи объектов',
        val3: '240+',
        lbl3: 'Штатных инженеров, прорабов и монолитчиков',
      },
      partnersEyebrow: 'стандарты и технологические партнёры',
    },
    servicesDark: {
      eyebrow: 'от проектирования до сдачи',
      headline: 'КОМПЛЕКСНЫЕ ПОДРЯДНЫЕ РЕШЕНИЯ ДЛЯ ЛЮБОГО МАСШТАБА',
      allBtn: 'Рассчитать объём',
      cards: [
        {
          id: 'gen',
          num: '01',
          title: 'ГЕНЕРАЛЬНЫЙ ПОДРЯД',
          shortDesc:
            'Полное управление стройплощадкой, субподрядчиками, графиком поставок и вводом объекта в госприёмку.',
          scope: ['Нулевой цикл и свайное поле', 'Координация всех подрядчиков', 'Исполнительная документация и ГАСН'],
          metricLabel: 'Контроль сроков',
          metricValue: '100% по ГПР',
          image: './images/hero-excavator.jpg',
        },
        {
          id: 'mono',
          num: '02',
          title: 'МОНОЛИТ И КАРКАС',
          shortDesc:
            'Высокоточное возведение железобетонных каркасов любой этажности с расчётом сейсмостойкости до 9 баллов.',
          scope: ['Собственная опалубочная система', 'Бетон марок B25–B40', 'Ультразвуковой контроль швов'],
          metricLabel: 'Темп заливки',
          metricValue: 'до 3 этажей / мес',
          image: './images/project-residence.jpg',
        },
        {
          id: 'bim',
          num: '03',
          title: 'DESIGN & BIM-ИНЖИНИРИНГ',
          shortDesc:
            'Разработка КР/АР и 3D-моделирование в BIM до выхода техники на площадку — исключаем коллизии и перерасход сметы.',
          scope: ['Revit / Navisworks координация', 'Оптимизация расхода арматуры до 12%', 'Ведомость объёмов работ (ВОР)'],
          metricLabel: 'Точность сметы',
          metricValue: '±1.8%',
          image: './images/hero-engineer.jpg',
        },
        {
          id: 'ind',
          num: '04',
          title: 'КОММЕРЦИЯ И ИНДУСТРИЯ',
          shortDesc:
            'Строительство бизнес-центров, производственных цехов и складских терминалов класса А из металлоконструкций.',
          scope: ['Большепролётные фермы и сэндвич-панели', 'Топпинговые промышленные полы', 'Наружные и внутренние сети ОВиК/ЭОМ'],
          metricLabel: 'Пролёты без опор',
          metricValue: 'до 36 м',
          image: './images/steel-frame.jpg',
        },
      ],
    },
    servicesMatrix: {
      eyebrow: 'специализация подрядчика',
      headline: 'КЛЮЧЕВЫЕ НАПРАВЛЕНИЯ СТРОИТЕЛЬНОГО ПРОИЗВОДСТВА',
      actionLabel: 'Запросить КП',
      rows: [
        {
          num: '01',
          title: 'ЖИЛЫЕ КОМПЛЕКСЫ ПОД КЛЮЧ',
          desc: 'Возведение многоэтажных жилых домов от котлована и подземного паркинга до фасадной отделки и благоустройства.',
          tag: 'B2C / B2B Девелопмент',
          image: './images/project-residence.jpg',
        },
        {
          num: '02',
          title: 'БИЗНЕС-ЦЕНТРЫ И ПЛАЗЫ',
          desc: 'Современные офисные и торгово-деловые пространства с панорамным остеклением и вентилируемыми фасадами.',
          tag: 'Коммерческая архитектура',
          image: './images/project-plaza.jpg',
        },
        {
          num: '03',
          title: 'СКЛАДЫ И ПРОМЫШЛЕННЫЕ ЦЕХА',
          desc: 'Быстровозводимые металлокаркасные комплексы, логистические хабы и производственные площадки с тяжёлой нагрузкой.',
          tag: 'Индустриальный подряд',
          image: './images/steel-frame.jpg',
        },
        {
          num: '04',
          title: 'ФАСАДЫ, КРОВЛЯ И РЕКОНСТРУКЦИЯ',
          desc: 'Усиление несущих конструкций, замена инженерных магистралей, монтаж навесных фасадных систем и мембранной кровли.',
          tag: 'Капитальный инжиниринг',
          image: './images/modern-facade.jpg',
        },
      ],
    },
    projects: {
      eyebrow: 'портфель объектов',
      headline: 'НАШИ ПРОЕКТЫ И ПРОГРЕСС ПО ЭТАЖАМ',
      subtitle:
        'Этажные индикаторы отражают реальную строительную готовность каркаса и фасадных работ. Нажмите на любой объект, чтобы открыть инженерный паспорт.',
      filters: {
        all: 'Все объекты',
        residential: 'Жилые комплексы',
        commercial: 'Бизнес-центры',
        industrial: 'Промышленность',
      },
      floorsLabel: 'Готовность этажей',
      areaLabel: 'Общая площадь',
      handoverLabel: 'Сдача',
      inspectBtn: 'Паспорт объекта',
      modalClose: 'Закрыть',
      modalStages: 'Прогресс конструктивных этапов',
      modalSpecs: 'Технические параметры',
      modalCta: 'Запросить аналогичный подряд',
      items: [
        {
          id: 'enver-residence',
          code: 'ENV-01 / TAS',
          category: 'residential',
          title: 'ENVER RESIDENCE',
          location: 'г. Ташкент, Мирзо-Улугбекский р-н',
          status: 'Идёт строительство',
          statusTone: 'orange',
          year: '2027',
          floorsBuilt: 14,
          floorsTotal: 16,
          area: '28 400 м²',
          contractType: 'Генподряд полного цикла',
          concreteSpec: 'B30 / W8 · Арматура А500С',
          image: './images/project-residence.jpg',
          summary:
            'Двухсекционный жилой комплекс бизнес-класса с двухуровневым подземным паркингом и панорамным угловым остеклением.',
          specs: [
            { label: 'Конструктив', value: 'Монолитный железобетон, сейсмика 9 баллов' },
            { label: 'Подземный паркинг', value: '2 уровня · 190 машиномест' },
            { label: 'Фасад', value: 'Фиброцемент + алюминиевые витражи' },
            { label: 'Текущий этап', value: 'Монтаж 15-го этажа и остекление 1–9 эт.' },
          ],
          stages: [
            { name: 'Котлован и свайное основание', pct: 100 },
            { name: 'Монолитный каркас (14/16 эт.)', pct: 88 },
            { name: 'Кладка стен и перегородок', pct: 64 },
            { name: 'Фасад и инженерные сети', pct: 42 },
          ],
        },
        {
          id: 'enver-plaza',
          code: 'ENV-02 / SKD',
          category: 'commercial',
          title: 'ENVER PLAZA',
          location: 'г. Самарканд, деловой квартал',
          status: 'Сдан в эксплуатацию',
          statusTone: 'emerald',
          year: '2025',
          floorsBuilt: 12,
          floorsTotal: 12,
          area: '19 600 м²',
          contractType: 'Design & Build',
          concreteSpec: 'B35 / Безригельный каркас',
          image: './images/project-plaza.jpg',
          summary:
            'Современный деловой и апарт-комплекс в Самарканде с безригельной планировкой офисов open-space и централизованной системой чиллер-фанкойл.',
          specs: [
            { label: 'Конструктив', value: 'Безригельный монолитный каркас' },
            { label: 'Остекление', value: 'Энергоэффективные стеклопакеты мультифункционального типа' },
            { label: 'Инженерия', value: 'Чиллер-фанкойл, 4 скоростных лифта' },
            { label: 'Статус', value: 'Акт госкомиссии подписан в 2025 г.' },
          ],
          stages: [
            { name: 'Нулевой цикл и фундаментная плита', pct: 100 },
            { name: 'Монолитный каркас (12/12 эт.)', pct: 100 },
            { name: 'Вентилируемый фасад и витражи', pct: 100 },
            { name: 'Ввод в эксплуатацию', pct: 100 },
          ],
        },
        {
          id: 'enver-park',
          code: 'ENV-03 / TOR',
          category: 'residential',
          title: 'ENVER PARK',
          location: 'Ташкентская область, Кибрайский р-н',
          status: 'Идёт каркас · В продаже',
          statusTone: 'orange',
          year: '2028',
          floorsBuilt: 5,
          floorsTotal: 10,
          area: '22 100 м²',
          contractType: 'Генподряд + благоустройство',
          concreteSpec: 'B25 / Газоблок D500',
          image: './images/project-park.jpg',
          summary:
            'Среднеэтажный клубный жилой квартал с двором без машин, тёплыми сборно-монолитными перекрытиями и энергоэффективным контуром.',
          specs: [
            { label: 'Этажность', value: '10 этажей · 3 жилых блока' },
            { label: 'Стены', value: 'Автоклавный газоблок + минвата 100 мм' },
            { label: 'Инфраструктура', value: 'Двор без авто, детские и спортивные зоны' },
            { label: 'График', value: 'Сдача I очереди — III кв. 2028 г.' },
          ],
          stages: [
            { name: 'Земляные работы и фундамент', pct: 100 },
            { name: 'Монолитный каркас (5/10 эт.)', pct: 50 },
            { name: 'Наружная кладка и коммуникации', pct: 22 },
            { name: 'Фасадные работы', pct: 0 },
          ],
        },
        {
          id: 'enver-hills',
          code: 'ENV-04 / BST',
          category: 'residential',
          title: 'ENVER HILLS',
          location: 'Ташкентская область, Бостанлык',
          status: 'Нулевой цикл · Новый проект',
          statusTone: 'navy',
          year: '2029',
          floorsBuilt: 2,
          floorsTotal: 8,
          area: '14 800 м²',
          contractType: 'Генподряд в горной местности',
          concreteSpec: 'B30 / Морозостойкий F200',
          image: './images/project-hills.jpg',
          summary:
            'Террасированный архитектурный комплекс в предгорье с усиленной противооползневой подпорной стеной и панорамными атриумами.',
          specs: [
            { label: 'Сложность', value: 'Горный рельеф, буронабивные сваи' },
            { label: 'Морозостойкость', value: 'Гидротехнический бетон W8 / F200' },
            { label: 'Архитектура', value: 'Стеклянные атриумы и открытые террасы' },
            { label: 'График', value: 'Завершение свайного поля, выход на 2-й этаж' },
          ],
          stages: [
            { name: 'Геодезия и подпорные стены', pct: 100 },
            { name: 'Свайное поле и ростверки', pct: 90 },
            { name: 'Каркас нижних уровней (2/8 эт.)', pct: 25 },
            { name: 'Остекление и террасы', pct: 0 },
          ],
        },
        {
          id: 'sergeli-hub',
          code: 'ENV-05 / IND',
          category: 'industrial',
          title: 'SERGELI LOGISTICS HUB',
          location: 'г. Ташкент, Сергелийский р-н',
          status: 'Сдан в эксплуатацию',
          statusTone: 'emerald',
          year: '2025',
          floorsBuilt: 4,
          floorsTotal: 4,
          area: '18 400 м²',
          contractType: 'Металлокаркас + сети под ключ',
          concreteSpec: 'Промышленный пол 8 т/м²',
          image: './images/steel-frame.jpg',
          summary:
            'Логистический и производственный терминал класса А с большепролётными стальными фермами, 14 докшелтерами и сверхровными топпинговыми полами.',
          specs: [
            { label: 'Пролёт', value: '24 м без промежуточных колонн' },
            { label: 'Высота до ферм', value: '12.5 м' },
            { label: 'Полы', value: 'Фибробетон с кварцевым топпингом' },
            { label: 'Срок стройки', value: '9.5 месяцев от выхода на площадку' },
          ],
          stages: [
            { name: 'Планировка и стаканные фундаменты', pct: 100 },
            { name: 'Монтаж металлоконструкций (1 120 т)', pct: 100 },
            { name: 'Сэндвич-панели и мембранная кровля', pct: 100 },
            { name: 'Топпинговые полы и запуск', pct: 100 },
          ],
        },
        {
          id: 'axis-facade',
          code: 'ENV-06 / COM',
          category: 'commercial',
          title: 'AXIS CORPORATE PAVILION',
          location: 'г. Ташкент, Шайхантахурский р-н',
          status: 'Сдан в эксплуатацию',
          statusTone: 'emerald',
          year: '2024',
          floorsBuilt: 7,
          floorsTotal: 7,
          area: '9 200 м²',
          contractType: 'Каркас + фасадный инжиниринг',
          concreteSpec: 'B35 / Анодированные панели',
          image: './images/modern-facade.jpg',
          summary:
            'Камерный корпоративный офис с вентилируемым фасадом из тёмного анодированного алюминия, интегрированными системами диспетчеризации и подземным паркингом.',
          specs: [
            { label: 'Фасадная система', value: 'Анодированный композит + закалённое стекло' },
            { label: 'Автоматизация', value: 'BMS управление климатом и светом' },
            { label: 'Перекрытия', value: 'Постнапряжённый монолит' },
            { label: 'Сдача', value: '2024 г., без единого переноса сроков' },
          ],
          stages: [
            { name: 'Фундамент и подземный этаж', pct: 100 },
            { name: 'Монолитные работы (7/7 эт.)', pct: 100 },
            { name: 'Анодированный фасад', pct: 100 },
            { name: 'Чистовая отделка и сдача', pct: 100 },
          ],
        },
      ],
    },
    pillars: {
      eyebrow: 'почему выбирают enver',
      headline: 'ДОВЕРИЕ В СТРОИТЕЛЬСТВЕ НАЧИНАЕТСЯ С КОНКРЕТИКИ',
      subtitle:
        'Никаких размытых обещаний — только инженерные регламенты, открытая площадка и договорная ответственность.',
      tabs: [
        {
          id: 'deadlines',
          num: '01',
          tabLabel: 'Чёткие сроки',
          headline: 'ГРАФИК ПРОИЗВОДСТВА РАБОТ ЗАФИКСИРОВАН В ДОГОВОРЕ',
          description:
            'Дата сдачи каждого этапа и всего объекта прописывается в календарном графике (ГПР). За просрочку предусмотрена прямая финансовая ответственность подрядчика.',
          bullets: [
            'Еженедельный фото- и видеоотчёт с привязкой к BIM-модели',
            'Собственный парк башенных кранов и опалубки без ожидания аренды',
            'Параллельное ведение монолита и инженерной подготовки',
          ],
          metric: '99.4%',
          metricLabel: 'сдача точно в срок',
        },
        {
          id: 'quality',
          num: '02',
          tabLabel: 'Контроль материалов',
          headline: 'СЕРТИФИЦИРОВАННЫЕ МАТЕРИАЛЫ И ЛАБОРАТОРНЫЙ НАДЗОР',
          description:
            'Каждый миксер бетона и каждая партия арматуры проходят входной контроль. Заказчик может посетить стройку или проверить протоколы испытаний в любой момент.',
          bullets: [
            'Испытание кубиков бетона на 7-е и 28-е сутки в аккредитованной лаборатории',
            'Ультразвуковая и магнитная проверка защитного слоя арматуры',
            'Полная исполнительная документация на скрытые работы',
          ],
          metric: 'B25–B40',
          metricLabel: 'сертифицированный бетон',
        },
        {
          id: 'payment',
          num: '03',
          tabLabel: 'Прозрачная оплата',
          headline: 'ОТКРЫТАЯ СМЕТА БЕЗ СКРЫТЫХ КОЭФФИЦИЕНТОВ',
          description:
            'Мы заранее согласовываем ведомость объёмов работ (ВОР), условия поэтапной оплаты и фиксируем стоимость ключевых конструктивных узлов.',
          bullets: [
            'Оплата строго по закрытым актам выполненных работ (форма КС-2 / КС-3)',
            'Гибкие условия рассрочки и поэтапного финансирования',
            'Прямые контракты с заводами ЖБИ, металлопроката и фасадных систем',
          ],
          metric: '0 ₽/$',
          metricLabel: 'скрытых доплат сверх ВОР',
        },
        {
          id: 'safety',
          num: '04',
          tabLabel: 'Сейсмостойкость и HSE',
          headline: 'ИНЖЕНЕРНАЯ БЕЗОПАСНОСТЬ ПО НОРМАМ ШНК И ISO',
          description:
            'Строительство в сейсмоактивном регионе требует безупречной культуры узлов сопряжения, анкеровки и контроля качества сварных соединений.',
          bullets: [
            'Расчётная сейсмостойкость каркасов до 9 баллов по шкале MSK-64',
            'Ежедневный инструктаж HSE и сертифицированные страховочные системы',
            'Гарантийное сопровождение конструктива на 5 лет после сдачи',
          ],
          metric: '9 Б.',
          metricLabel: 'сейсмический запас прочности',
        },
      ],
    },
    calculator: {
      eyebrow: 'инженерный калькулятор',
      headline: 'ПРЕДВАРИТЕЛЬНЫЙ РАСЧЁТ СРОКОВ И ОБЪЁМОВ',
      subtitle:
        'Выберите параметры будущего объекта, чтобы получить ориентировочный срок строительства, потребность в бетоне и сразу передать заявку в тендерный отдел.',
      typeLabel: 'Тип объекта',
      types: [
        {
          id: 'residential',
          label: 'Жилой комплекс',
          monthsPer1k: 0.72,
          baseMonths: 8,
          concreteFactor: 0.44,
          rateUsdMin: 420,
          rateUsdMax: 560,
        },
        {
          id: 'commercial',
          label: 'Бизнес-центр / Плаза',
          monthsPer1k: 0.65,
          baseMonths: 7,
          concreteFactor: 0.48,
          rateUsdMin: 480,
          rateUsdMax: 650,
        },
        {
          id: 'industrial',
          label: 'Склад / Производство',
          monthsPer1k: 0.42,
          baseMonths: 4,
          concreteFactor: 0.24,
          rateUsdMin: 290,
          rateUsdMax: 390,
        },
        {
          id: 'fitout',
          label: 'Реконструкция и фасад',
          monthsPer1k: 0.48,
          baseMonths: 3,
          concreteFactor: 0.12,
          rateUsdMin: 220,
          rateUsdMax: 340,
        },
      ],
      classLabel: 'Конструктивный класс',
      classes: [
        { id: 'standard', label: 'Базовый ШНК', mult: 1 },
        { id: 'business', label: 'Бизнес / Сейсмо+', mult: 1.16 },
        { id: 'heavy', label: 'Спец. нагрузка', mult: 1.24 },
      ],
      areaLabel: 'Общая площадь застройки',
      resultTitle: 'ОРИЕНТИРОВОЧНАЯ СПЕЦИФИКАЦИЯ',
      estDuration: 'Срок возведения',
      monthsUnit: 'мес.',
      estConcrete: 'Объём бетона',
      estCrews: 'Состав бригад',
      crewsUnit: 'чел.',
      estBudget: 'Ориентир бюджета (коробка + сети)',
      disclaimer:
        'Расчёт является предварительным. Точная смета (ВОР) формируется отделом ПТО за 48 часов после получения проекта АР/КР.',
      applyBtn: 'Перенести расчёт в заявку',
    },
    featuresSticky: {
      eyebrow: 'надёжный партнёр на площадке',
      headline: 'ПОЧЕМУ ЗАКАЗЧИКИ ДОВЕРЯЮТ НАМ СЛОЖНЫЕ ОБЪЕКТЫ',
      subtitle:
        'Каждая стройка сопровождается персональным руководителем проекта и прозрачной отчётностью.',
      items: [
        {
          id: 'f1',
          num: '01',
          title: 'СОБСТВЕННАЯ ТЕХНИКА И ОПАЛУБКА',
          desc: 'Не зависим от срывов у сторонних арендодателей: экскаваторы, бетононасосы и щитовая опалубка уже на балансе компании.',
        },
        {
          id: 'f2',
          num: '02',
          title: 'ПЕРСОНАЛЬНЫЙ ДОСТУП НА ПЛОЩАДКУ',
          desc: 'Заказчик в любой момент видит реальный темп работ как онлайн в еженедельном дашборде, так и при очном осмотре с инженером.',
        },
        {
          id: 'f3',
          num: '03',
          title: 'КОНТРОЛЬ БЮДЖЕТА И ЗАКУПОК',
          desc: 'Закупаем цемент, металлопрокат и фасадные системы напрямую у производителей с фиксацией стоимости траншей.',
        },
        {
          id: 'f4',
          num: '04',
          title: 'ГАРАНТИЯ И ПОЛНАЯ ДОКУМЕНТАЦИЯ',
          desc: 'Передаём полный комплект исполнительных схем, актов скрытых работ и несём гарантийные обязательства 60 месяцев.',
        },
      ],
    },
    faq: {
      eyebrow: 'ответы на частые вопросы',
      headline: 'ВАШ ПРОЕКТ — НАШ ПРИОРИТЕТ',
      items: [
        {
          id: 'q1',
          q: 'Какие минимальные объёмы и регионы вы берёте в генподряд?',
          a: 'Мы работаем по объектам от 1 500 м² в Ташкенте, Ташкентской области, Самарканде и крупных промышленных зонах Узбекистана. Для коммерческого подряда возможен выезд на площадки по всей республике.',
        },
        {
          id: 'q2',
          q: 'Как фиксируются сроки и стоимость в договоре?',
          a: 'До подписания контракта наш отдел ПТО проверяет чертежи и формирует детальную ведомость объёмов работ (ВОР). Итоговая стоимость узлов и график этапов фиксируются приложением к договору.',
        },
        {
          id: 'q3',
          q: 'Можно ли контролировать качество бетона и арматуры во время стройки?',
          a: 'Да. На каждую партию бетона отбираются контрольные образцы-кубики, а скрытые работы (армирование, гидроизоляция, закладные детали) принимаются по актам с фотофиксацией до заливки.',
        },
        {
          id: 'q4',
          q: 'Вы работаете по нашему готовому проекту или проектируете с нуля?',
          a: 'Возможны оба формата: классический генподряд по вашему проекту АР/КР, либо формат Design & Build — разработка архитектурной концепции, конструктива, прохождение экспертизы и последующее строительство.',
        },
      ],
    },
    team: {
      eyebrow: 'инженерное руководство',
      headline: 'СИЛЬНЫЙ ФУНДАМЕНТ. ОПЫТНАЯ КОМАНДА.',
      members: [
        {
          id: 't1',
          name: 'РУСТАМ КАРИМОВ',
          role: 'Главный инженер проектов',
          exp: '16 лет в монолитном строительстве',
          bio: 'Руководил возведением свыше 150 000 м² жилых и офисных комплексов в Ташкенте и Самарканде. Эксперт по сейсмостойким конструкциям.',
          image: './images/hero-engineer.jpg',
        },
        {
          id: 't2',
          name: 'ТИМУР И МАДИНА АЗИМОВЫ',
          role: 'Отдел ПТО и BIM-координации',
          exp: 'Смета, технадзор и календарный контроль',
          bio: 'Обеспечивают точность ведомостей объёмов работ, цифровой аудит чертежей и лабораторную приёмку каждого этапа строительства.',
          image: './images/bim-team.jpg',
        },
      ],
    },
    ctaBanner: {
      headline: 'ГОТОВЫ ЗАПУСТИТЬ СТРОИТЕЛЬСТВО БЕЗ РИСКОВ?',
      subtext:
        'Отправьте эскиз или ТЗ — инженер-сметчик подготовит предварительный расчёт и график работ за 48 часов.',
      btn: 'Оставить заявку',
    },
    contact: {
      eyebrow: 'отдел тендеров и консультаций',
      headline: 'ОБСУДИМ ВАШ ПРОЕКТ ИЛИ ПОМОЖЕМ С ВЫБОРОМ',
      subtitle:
        'Оставьте контакты — ведущий инженер или менеджер свяжется в рабочее время, ответит по срокам, смете и условиям оплаты.',
      phoneLabel: 'Телефон',
      addressLabel: 'Офис',
      addressValue: 'г. Ташкент, Мирзо-Улугбекский р-н, ул. Осиё, 15',
      hoursLabel: 'Режим работы',
      hoursValue: 'Ежедневно 09:00 – 19:00 (Вс по записи)',
      emailLabel: 'Для тендеров и ТЗ',
      formName: 'Ваше имя или компания',
      formNamePh: 'Например, Сардор / Orient Development',
      formPhone: 'Телефон',
      formType: 'Тип задачи',
      formNote: 'Площадь и детали проекта',
      formNotePh: 'Укажите локацию, примерную площадь (м²) или интересующий объект...',
      submitBtn: 'Отправить заявку',
      successTitle: 'Заявка принята в работу',
      successBody:
        'Спасибо! Инженерный отдел ENVER получил параметры вашего запроса и свяжется с вами в течение рабочего дня.',
      resetBtn: 'Отправить ещё запрос',
      prefillNote: 'Параметры из калькулятора прикреплены',
    },
    footer: {
      touchTitle: 'КОНТАКТЫ',
      companyTitle: 'НАВИГАЦИЯ',
      servicesTitle: 'НАПРАВЛЕНИЯ',
      companyLinks: [
        { label: 'Проекты и этажность', href: '#projects' },
        { label: 'Услуги подрядчика', href: '#services' },
        { label: 'О компании и стандарты', href: '#company' },
        { label: 'Калькулятор сметы', href: '#calculator' },
        { label: 'Частые вопросы', href: '#faq' },
      ],
      serviceLinks: [
        'Генеральный подряд',
        'Монолитно-каркасные работы',
        'Design & BIM-проектирование',
        'Склады и промздания',
        'Фасады и инженерные сети',
      ],
      copyright: '© 2026 ENVER. Строительная компания полного цикла. Все права защищены.',
      watermark: '©2026 ENVER',
    },
  },

  uz: {
    metaTitle: 'ENVER — To‘liq sikldagi bosh pudratchi qurilish kompaniyasi',
    topbar: {
      hours: 'Du–Sha: 09:00 – 19:00',
      region: 'Toshkent · Samarqand · O‘zbekiston',
    },
    nav: {
      projects: 'Loyihalar',
      services: 'Xizmatlar',
      company: 'Kompaniya',
      calculator: 'Smeta',
      contacts: 'Aloqa',
      cta: 'Hisob-kitob olish',
    },
    hero: {
      eyebrow: 'loyihalash va poydevordan topshirishgacha — yagona pudratchi',
      titleLine1: 'ISHONCHLI QURILISH,',
      titleLine2: 'ANIQ MUDDATLAR.',
      subtitle:
        'ENVER — O‘zbekistonda turar-joy majmualari, biznes markazlar va sanoat obyektlarini quruvchi bosh pudratchi. Muddatlarni shartnomada qat’iy belgilaymiz, har bir bosqichni ochiq ko‘rsatamiz va materiallarni laboratoriyada tekshiramiz.',
      statNumber: '120 000+',
      statLabel: 'm² monolit va metall konstruksiyalar topshirilgan va jarayonda',
      primaryCta: 'Loyihani muhokama qilish',
      secondaryCta: 'Obyektlarni ko‘rish',
      coords: '41°18′N 69°14′E · SHNQ / GOST · ISO 9001:2015',
      scrollHint: 'PASTGA SURING',
    },
    marquee: {
      line1: 'SIZNING G‘OYANGIZ — BIZNING QURILISH · HAR BIR MILLIMETRDA ANIQLIK · ',
      line2: 'BOSH PUDRAT · MONOLIT · BIM MUHANDISLIK · SANOAT OBYEKTLARI · ',
    },
    about: {
      eyebrow: 'muhandislik intizomi',
      headline: 'BIZ SHUNCHAKI BINO EMAS — SHAHARLAR TAYANCHINI QURAMIZ',
      p1: '2020-yildan buyon ENVER jamoasi Toshkent shahri, Toshkent viloyati va Samarqandda zamonaviy turar-joylar, ofis majmualari va logistika terminallarini barpo etib kelmoqda. Har bir maydon raqamli jadval va haftalik hisobot bilan nazorat qilinadi.',
      p2: 'Bizda o‘z PTO bo‘limi, maxsus texnika parki, malakali monolitchilar brigadasi hamda SHNQ me’yorlari asosida B25–B40 beton va A500C armatura kirish nazorati mavjud.',
      stats: {
        val1: '46+',
        lbl1: 'O‘zbekiston bo‘ylab muvaffaqiyatli bosqich va korpuslar',
        val2: '99.4%',
        lbl2: 'Shartnoma muddatlariga qat’iy rioya etilishi',
        val3: '240+',
        lbl3: 'Shtatdagi muhandislar, prorablar va ustalar',
      },
      partnersEyebrow: 'standartlar va texnologik hamkorlar',
    },
    servicesDark: {
      eyebrow: 'loyihadan foydalanishga topshirishgacha',
      headline: 'HAR QANDAY KO‘LAMDAGI OBYEKTLAR UCHUN KOMPLEKS YECHIMLAR',
      allBtn: 'Hajmni hisoblash',
      cards: [
        {
          id: 'gen',
          num: '01',
          title: 'BOSH PUDRAT XIZMATI',
          shortDesc:
            'Qurilish maydonchasini to‘liq boshqarish, subpudratchilarni muvofiqlashtirish, ta’minot grafigi va davlat qabuliga topshirish.',
          scope: ['Kotlovan va qoziq poydevor', 'Barcha pudratchilar koordinatsiyasi', 'Ijro hujjatlari va GASN'],
          metricLabel: 'Muddat nazorati',
          metricValue: '100% jadval bo‘yicha',
          image: './images/hero-excavator.jpg',
        },
        {
          id: 'mono',
          num: '02',
          title: 'MONOLIT VA KARKAS',
          shortDesc:
            '9 ballgacha seysmik bardoshlilik hisobi bilan har qanday qavatli temir-beton karkaslarni yuqori aniqlikda ko‘tarish.',
          scope: ['O‘z qolip (opalubka) tizimi', 'B25–B40 markali beton', 'Choklarni ultratovushda tekshirish'],
          metricLabel: 'Quyish sur’ati',
          metricValue: 'oyiga 3 qavatgacha',
          image: './images/project-residence.jpg',
        },
        {
          id: 'bim',
          num: '03',
          title: 'DESIGN & BIM LOYIHALASH',
          shortDesc:
            'Texnika maydonga chiqmasidan oldin Revit / BIM da 3D model yaratib, xatolar va ortiqcha xarajatlarni bartaraf etamiz.',
          scope: ['Revit / Navisworks tahlili', 'Armatura sarfini 12% gacha tejash', 'Aniq ish hajmlari qaydnomasini tuzish'],
          metricLabel: 'Smeta aniqligi',
          metricValue: '±1.8%',
          image: './images/hero-engineer.jpg',
        },
        {
          id: 'ind',
          num: '04',
          title: 'TIJORAT VA SANOAT',
          shortDesc:
            'Biznes markazlar, ishlab chiqarish sexlari va A toifali metall karkasli logistika omborlarini kalit topshirish asosida qurish.',
          scope: ['Katta oraliqli fermalar va sendvich-panellar', 'Toppingli sanoat pollari', 'Tashqi va ichki muhandislik tarmoqlari'],
          metricLabel: 'Tayanchsiz oraliq',
          metricValue: '36 m gacha',
          image: './images/steel-frame.jpg',
        },
      ],
    },
    servicesMatrix: {
      eyebrow: 'pudratchi ixtisosligi',
      headline: 'QURILISH ISHLAB CHIQARISHINING ASOSIY YO‘NALISHLARI',
      actionLabel: 'Taklif olish',
      rows: [
        {
          num: '01',
          title: 'KO‘P QAVATLI TURAR-JOYLAR',
          desc: 'Kotlovan va yerosti avtoturargohidan tortib fasad bezagi hamda hududni obodonlashtirishgacha to‘liq qurilish.',
          tag: 'B2C / B2B Development',
          image: './images/project-residence.jpg',
        },
        {
          num: '02',
          title: 'BIZNES MARKAZLAR VA PLAZALAR',
          desc: 'Panoramali vitraj oynalar va ventilyatsiyali fasadlarga ega zamonaviy ofis va savdo majmualari.',
          tag: 'Tijorat arxitekturasi',
          image: './images/project-plaza.jpg',
        },
        {
          num: '03',
          title: 'OMBORLAR VA ZAVOD BINOLARI',
          desc: 'Tez tiklanadigan metall karkasli komplekslar, logistika markazlari va og‘ir yuklamali ishlab chiqarish maydonlari.',
          tag: 'Sanoat pudrati',
          image: './images/steel-frame.jpg',
        },
        {
          num: '04',
          title: 'FASAD, TOM VA REKONSTRUKSIYA',
          desc: 'Tayanch konstruksiyalarni kuchaytirish, muhandislik tizimlarini yangilash, osma fasad va membrana tom o‘rnatish.',
          tag: 'Kapital muhandislik',
          image: './images/modern-facade.jpg',
        },
      ],
    },
    projects: {
      eyebrow: 'obyektlar portfeli',
      headline: 'LOYIHALARIMIZ VA QAVATLAR BO‘YICHA JARAYON',
      subtitle:
        'Har bir kartadagi qavat ko‘rsatkichi karkas va fasad ishlarining real tayyorligini aks ettiradi. Muhandislik pasportini ochish uchun loyihani bosing.',
      filters: {
        all: 'Barcha obyektlar',
        residential: 'Turar-joylar',
        commercial: 'Biznes markazlar',
        industrial: 'Sanoat',
      },
      floorsLabel: 'Qavatlar tayyorligi',
      areaLabel: 'Umumiy maydon',
      handoverLabel: 'Topshirish',
      inspectBtn: 'Obyekt pasporti',
      modalClose: 'Yopish',
      modalStages: 'Konstruktiv bosqichlar progressi',
      modalSpecs: 'Texnik ko‘rsatkichlar',
      modalCta: 'Shunga o‘xshash pudrat so‘rash',
      items: [
        {
          id: 'enver-residence',
          code: 'ENV-01 / TAS',
          category: 'residential',
          title: 'ENVER RESIDENCE',
          location: 'Toshkent sh., Mirzo Ulug‘bek tumani',
          status: 'Qurilish ketmoqda',
          statusTone: 'orange',
          year: '2027',
          floorsBuilt: 14,
          floorsTotal: 16,
          area: '28 400 m²',
          contractType: 'To‘liq siklli bosh pudrat',
          concreteSpec: 'B30 / W8 · A500C armatura',
          image: './images/project-residence.jpg',
          summary:
            'Ikki qavatli yerosti avtoturargohi va panoramali burchak vitrajlariga ega biznes-klassdagi ikki seksiyali turar-joy majmuasi.',
          specs: [
            { label: 'Konstruksiya', value: 'Monolit temir-beton, 9 ball seysmobardosh' },
            { label: 'Yerosti avtoturargoh', value: '2 daraja · 190 ta o‘rin' },
            { label: 'Fasad', value: 'Fibrosement + alyuminiy vitrajlar' },
            { label: 'Joriy bosqich', value: '15-qavat montaji va 1–9-qavat oynalari' },
          ],
          stages: [
            { name: 'Kotlovan va qoziq poydevori', pct: 100 },
            { name: 'Monolit karkas (14/16 qavat)', pct: 88 },
            { name: 'Tashqi va ichki devor terish', pct: 64 },
            { name: 'Fasad va muhandislik tarmoqlari', pct: 42 },
          ],
        },
        {
          id: 'enver-plaza',
          code: 'ENV-02 / SKD',
          category: 'commercial',
          title: 'ENVER PLAZA',
          location: 'Samarqand sh., ishbilarmonlar hududi',
          status: 'Topshirilgan',
          statusTone: 'emerald',
          year: '2025',
          floorsBuilt: 12,
          floorsTotal: 12,
          area: '19 600 m²',
          contractType: 'Design & Build',
          concreteSpec: 'B35 / Rigerzsiz karkas',
          image: './images/project-plaza.jpg',
          summary:
            'Samarqanddagi open-space ofislar va markazlashgan chiller-fankoyl tizimiga ega zamonaviy biznes va apart-majmua.',
          specs: [
            { label: 'Konstruksiya', value: 'Rigerzsiz monolit karkas' },
            { label: 'Oynalash', value: 'Energiya tejovchi multifunksional paketlar' },
            { label: 'Muhandislik', value: 'Chiller-fankoyl, 4 ta tezkor lift' },
            { label: 'Holati', value: '2025-yilda davlat qabulidan o‘tgan' },
          ],
          stages: [
            { name: 'Nol sikli va poydevor plitasi', pct: 100 },
            { name: 'Monolit karkas (12/12 qavat)', pct: 100 },
            { name: 'Ventilyatsiyali fasad va vitraj', pct: 100 },
            { name: 'Foydalanishga topshirish', pct: 100 },
          ],
        },
        {
          id: 'enver-park',
          code: 'ENV-03 / TOR',
          category: 'residential',
          title: 'ENVER PARK',
          location: 'Toshkent viloyati, Qibray tumani',
          status: 'Karkas ko‘tarilmoqda · Sotuvda',
          statusTone: 'orange',
          year: '2028',
          floorsBuilt: 5,
          floorsTotal: 10,
          area: '22 100 m²',
          contractType: 'Bosh pudrat + obodonlashtirish',
          concreteSpec: 'B25 / D500 gazoblok',
          image: './images/project-park.jpg',
          summary:
            'Avtomobilsiz hovli, issiqlik saqlovchi yig‘ma-monolit orayopmalar va energiya tejamkor tashqi devorlarga ega klub turar-joy kvartali.',
          specs: [
            { label: 'Qavatlar', value: '10 qavat · 3 ta turar-joy bloki' },
            { label: 'Devorlar', value: 'Avtoklav gazoblok + 100 mm bazalt paxta' },
            { label: 'Infratuzilma', value: 'Avtosiz hovli, bolalar va sport maydoni' },
            { label: 'Muddat', value: 'I navbat topshirish — 2028-yil III chorak' },
          ],
          stages: [
            { name: 'Yer ishlari va poydevor', pct: 100 },
            { name: 'Monolit karkas (5/10 qavat)', pct: 50 },
            { name: 'Devor terish va tarmoqlar', pct: 22 },
            { name: 'Fasad ishlari', pct: 0 },
          ],
        },
        {
          id: 'enver-hills',
          code: 'ENV-04 / BST',
          category: 'residential',
          title: 'ENVER HILLS',
          location: 'Toshkent viloyati, Bo‘stonliq',
          status: 'Nol sikli · Yangi loyiha',
          statusTone: 'navy',
          year: '2029',
          floorsBuilt: 2,
          floorsTotal: 8,
          area: '14 800 m²',
          contractType: 'Tog‘li hududda bosh pudrat',
          concreteSpec: 'B30 / Sovuqqa chidamli F200',
          image: './images/project-hills.jpg',
          summary:
            'Kuchaytirilgan tayanch devorlari va panoramali atriumlarga ega tog‘oldi hududidagi zamonaviy terrasali majmua.',
          specs: [
            { label: 'Murakkablik', value: 'Tog‘ relyefi, burg‘ulangan qoziqlar' },
            { label: 'Beton xossasi', value: 'Gidrotexnik beton W8 / F200' },
            { label: 'Arxitektura', value: 'Oynali atriumlar va ochiq terrasalar' },
            { label: 'Jadval', value: 'Qoziq maydoni yakunlandi, 2-qavat boshlandi' },
          ],
          stages: [
            { name: 'Geodeziya va tayanch devorlar', pct: 100 },
            { name: 'Qoziq maydoni va rostverklar', pct: 90 },
            { name: 'Quyi qavatlar karkasi (2/8 qavat)', pct: 25 },
            { name: 'Oynalash va terrasalar', pct: 0 },
          ],
        },
        {
          id: 'sergeli-hub',
          code: 'ENV-05 / IND',
          category: 'industrial',
          title: 'SERGELI LOGISTICS HUB',
          location: 'Toshkent sh., Sergeli tumani',
          status: 'Topshirilgan',
          statusTone: 'emerald',
          year: '2025',
          floorsBuilt: 4,
          floorsTotal: 4,
          area: '18 400 m²',
          contractType: 'Metall karkas + tarmoqlar',
          concreteSpec: 'Sanoat poli 8 t/m²',
          image: './images/steel-frame.jpg',
          summary:
            'Katta oraliqli po‘lat fermalar, 14 ta dokshelter va kvarts toppingli tekis sanoat pollariga ega A toifali logistika terminali.',
          specs: [
            { label: 'Oraliq', value: 'Oraliq ustunlarsiz 24 metr' },
            { label: 'Balandlik', value: 'Fermagacha 12.5 metr' },
            { label: 'Pol', value: 'Kvarts toppingli fibrobeton' },
            { label: 'Qurilish muddati', value: '9.5 oy ichida to‘liq topshirilgan' },
          ],
          stages: [
            { name: 'Tekislash va poydevor stakanlari', pct: 100 },
            { name: 'Metall konstruksiya montaji (1 120 t)', pct: 100 },
            { name: 'Sendvich-panel va membrana tom', pct: 100 },
            { name: 'Topping pollar va ishga tushirish', pct: 100 },
          ],
        },
        {
          id: 'axis-facade',
          code: 'ENV-06 / COM',
          category: 'commercial',
          title: 'AXIS CORPORATE PAVILION',
          location: 'Toshkent sh., Shayxontohur tumani',
          status: 'Topshirilgan',
          statusTone: 'emerald',
          year: '2024',
          floorsBuilt: 7,
          floorsTotal: 7,
          area: '9 200 m²',
          contractType: 'Karkas + fasad muhandisligi',
          concreteSpec: 'B35 / Anodlangan panellar',
          image: './images/modern-facade.jpg',
          summary:
            'To‘q anodlangan alyuminiy ventilyatsiyali fasad, BMS dispetcherlik tizimi va yerosti avtoturargohiga ega korporativ ofis binosi.',
          specs: [
            { label: 'Fasad tizimi', value: 'Anodlangan kompozit + toblangan oyna' },
            { label: 'Avtomatlashtirish', value: 'BMS iqlim va yorug‘lik boshqaruvi' },
            { label: 'Orayopma', value: 'Oldindan zo‘riqtirilgan monolit' },
            { label: 'Topshirish', value: '2024-yil, muddatdan kechikishsiz' },
          ],
          stages: [
            { name: 'Poydevor va yerosti qavati', pct: 100 },
            { name: 'Monolit ishlari (7/7 qavat)', pct: 100 },
            { name: 'Anodlangan fasad tizimi', pct: 100 },
            { name: 'Pardozlash va topshirish', pct: 100 },
          ],
        },
      ],
    },
    pillars: {
      eyebrow: 'nega aynan enver',
      headline: 'QURILISHDAGI ISHONCH ANIQ FAKTLARDAN BOSHLANADI',
      subtitle:
        'Mavhum va’dalar emas — qat’iy muhandislik reglamenti, ochiq maydon va shartnoma mas’uliyati.',
      tabs: [
        {
          id: 'deadlines',
          num: '01',
          tabLabel: 'Aniq muddatlar',
          headline: 'ISHLAR JADVALI SHARTNOMADA QAT’IY BELGILANADI',
          description:
            'Har bir bosqich va butun obyektning topshirish sanasi kalendar jadvalda qayd etiladi. Kechikish uchun pudratchining moliyaviy javobgarligi ko‘zda tutiladi.',
          bullets: [
            'BIM-modelga bog‘langan haftalik foto va video hisobotlar',
            'Ijaraga qaram bo‘lmagan o‘z minora kranlari va qolip parki',
            'Monolit va muhandislik tayyorgarligini parallel olib borish',
          ],
          metric: '99.4%',
          metricLabel: 'o‘z vaqtida topshirish',
        },
        {
          id: 'quality',
          num: '02',
          tabLabel: 'Material nazorati',
          headline: 'SERTIFIKATLANGAN MATERIALLAR VA LABORATORIYA NAZORATI',
          description:
            'Har bir beton partiyasi va armatura kirish tekshiruvidan o‘tadi. Buyurtmachi istalgan vaqtda maydonga tashrif buyurib, sinov bayonnomalarini ko‘rishi mumkin.',
          bullets: [
            'Akkreditatsiyali laboratoriyada 7 va 28 kunlik beton kubik sinovlari',
            'Armatura himoya qatlamini ultratovush va magnit bilan tekshirish',
            'Yashirin ishlar uchun to‘liq ijro dalolatnomalari',
          ],
          metric: 'B25–B40',
          metricLabel: 'sertifikatlangan beton',
        },
        {
          id: 'payment',
          num: '03',
          tabLabel: 'Qulay to‘lov',
          headline: 'YASHIRIN KOEFFITSIYENTLARSIZ OCHIQ SMETA',
          description:
            'Ish hajmlari qaydnomasini (VOR) oldindan kelishamiz, bosqichma-bosqich to‘lov va bo‘lib to‘lash shartlarini shaffof tushuntiramiz.',
          bullets: [
            'To‘lov faqat bajarilgan ishlar dalolatnomasi (KS-2 / KS-3) bo‘yicha',
            'Bosqichli moliyalashtirish va qulay bo‘lib to‘lash shartlari',
            'JBI, metall prokat va fasad zavodlari bilan to‘g‘ridan-to‘g‘ri shartnomalar',
          ],
          metric: '0%',
          metricLabel: 'smetadan tashqari yashirin to‘lovlar',
        },
        {
          id: 'safety',
          num: '04',
          tabLabel: 'Seysmika va HSE',
          headline: 'SHNQ VA ISO ME’YORLARI BO‘YICHA MUHANDISLIK XAVFSIZLIGI',
          description:
            'Seysmik faol hududda qurilish tugunlar birikmasi, ankerlash va payvand choklari sifatiga mukammal yondashuvni talab qiladi.',
          bullets: [
            'MSK-64 shkalasi bo‘yicha 9 ballgacha hisoblangan seysmik zaxira',
            'Har kunlik HSE yo‘riqnomasi va sertifikatlangan xavfsizlik tizimlari',
            'Topshirilgandan so‘ng konstruksiyaga 5 yillik kafolat xizmati',
          ],
          metric: '9 B.',
          metricLabel: 'seysmik mustahkamlik zaxirasi',
        },
      ],
    },
    calculator: {
      eyebrow: 'muhandislik kalkulyatori',
      headline: 'MUDDAT VA HAJMLARNI DASTLABKI HISOBLASH',
      subtitle:
        'Kelajakdagi obyektingiz parametrlarini tanlab, taxminiy qurilish muddati va beton hajmini bilib oling hamda so‘rovni darhol tender bo‘limiga yuboring.',
      typeLabel: 'Obyekt turi',
      types: [
        {
          id: 'residential',
          label: 'Turar-joy majmuasi',
          monthsPer1k: 0.72,
          baseMonths: 8,
          concreteFactor: 0.44,
          rateUsdMin: 420,
          rateUsdMax: 560,
        },
        {
          id: 'commercial',
          label: 'Biznes markaz / Plaza',
          monthsPer1k: 0.65,
          baseMonths: 7,
          concreteFactor: 0.48,
          rateUsdMin: 480,
          rateUsdMax: 650,
        },
        {
          id: 'industrial',
          label: 'Ombor / Ishlab chiqarish',
          monthsPer1k: 0.42,
          baseMonths: 4,
          concreteFactor: 0.24,
          rateUsdMin: 290,
          rateUsdMax: 390,
        },
        {
          id: 'fitout',
          label: 'Rekonstruksiya va fasad',
          monthsPer1k: 0.48,
          baseMonths: 3,
          concreteFactor: 0.12,
          rateUsdMin: 220,
          rateUsdMax: 340,
        },
      ],
      classLabel: 'Konstruktiv toifa',
      classes: [
        { id: 'standard', label: 'Bazaviy SHNQ', mult: 1 },
        { id: 'business', label: 'Biznes / Seysmo+', mult: 1.16 },
        { id: 'heavy', label: 'Maxsus yuklama', mult: 1.24 },
      ],
      areaLabel: 'Umumiy qurilish maydoni',
      resultTitle: 'DASTLABKI SPETSIFIKATSIYA',
      estDuration: 'Qurilish muddati',
      monthsUnit: 'oy',
      estConcrete: 'Beton hajmi',
      estCrews: 'Brigada tarkibi',
      crewsUnit: 'kishi',
      estBudget: 'Taxminiy byudjet (karkas + tarmoq)',
      disclaimer:
        'Hisob-kitob dastlabki xarakterga ega. Aniq smeta (VOR) AR/KR chizmalari olingandan so‘ng 48 soat ichida PTO bo‘limi tomonidan tuziladi.',
      applyBtn: 'Hisobni arizaga biriktirish',
    },
    featuresSticky: {
      eyebrow: 'maydondagi ishonchli hamkor',
      headline: 'NEGA BUYURTMACHILAR MURAKKAB OBYEKTLARNI BIZGA ISHONADI',
      subtitle:
        'Har bir qurilishga shaxsiy loyiha rahbari va shaffof hisobot tizimi biriktiriladi.',
      items: [
        {
          id: 'f1',
          num: '01',
          title: 'O‘Z TEXNIKA VA QOLIP PARKI',
          desc: 'Tashqi ijarachilarning kechikishiga bog‘liq emasmiz: ekskavatorlar, beton nasoslari va qolip tizimlari kompaniya balansida.',
        },
        {
          id: 'f2',
          num: '02',
          title: 'QURILISH MAYDONIGA SHAXSIY KIRISH',
          desc: 'Buyurtmachi ish sur’atini ham haftalik onlayn hisobotda, ham muhandis hamrohligida joyida bemalol tekshirishi mumkin.',
        },
        {
          id: 'f3',
          num: '03',
          title: 'BYUDJET VA XARIDLAR NAZORATI',
          desc: 'Sement, armatura va fasad tizimlarini bevosita zavodlardan xarid qilib, transh narxlarini qat’iy ushlab turamiz.',
        },
        {
          id: 'f4',
          num: '04',
          title: '60 OYLIK KAFOLAT VA HUJJATLAR',
          desc: 'Barcha ijro chizmalari, yashirin ishlar dalolatnomalarini topshiramiz va 5 yil davomida kafolat javobgarligini olamiz.',
        },
      ],
    },
    faq: {
      eyebrow: 'ko‘p so‘raladigan savollar',
      headline: 'SIZNING LOYIHANGIZ — BIZNING USTUVORLIGIMIZ',
      items: [
        {
          id: 'q1',
          q: 'Qaysi minimal hajm va hududlarda bosh pudratga kirasiz?',
          a: 'Toshkent shahri, Toshkent viloyati, Samarqand hamda respublikaning yirik sanoat zonalarida 1 500 m² dan boshlangan obyektlarni qabul qilamiz.',
        },
        {
          id: 'q2',
          q: 'Muddat va narx shartnomada qanday mustahkamlanadi?',
          a: 'Shartnoma imzolanishidan avval PTO bo‘limimiz chizmalarni tekshirib, batafsil ish hajmlari qaydnomasini (VOR) tuzadi. Narx va kalendar grafik shartnomaga ilova qilinadi.',
        },
        {
          id: 'q3',
          q: 'Qurilish davomida beton va armatura sifatini tekshirish mumkinmi?',
          a: 'Albatta. Har bir beton partiyasidan nazorat kubiklari olinadi, yashirin ishlar (armaturalash, gidroizolyatsiya) esa beton quyishdan oldin foto-dalolatnoma bilan qabul qilinadi.',
        },
        {
          id: 'q4',
          q: 'Tayyor loyiha bilan ishlaysizmi yoki noldan loyihalaysizmi?',
          a: 'Har ikki formatda ishlaymiz: sizning tayyor AR/KR loyihangiz bo‘yicha klassik bosh pudrat yoki Design & Build — konsepsiyadan ekspertiza va to‘liq qurilishgacha.',
        },
      ],
    },
    team: {
      eyebrow: 'muhandislik rahbariyati',
      headline: 'MUSTAHKAM POYDEVOR. TAJRIBALI JAMOA.',
      members: [
        {
          id: 't1',
          name: 'RUSTAM KARIMOV',
          role: 'Bosh loyiha muhandisi',
          exp: 'Monolit qurilishda 16 yillik tajriba',
          bio: 'Toshkent va Samarqandda 150 000 m² dan ortiq turar-joy va ofis majmualari qurilishiga rahbarlik qilgan. Seysmobardosh konstruksiyalar eksperti.',
          image: './images/hero-engineer.jpg',
        },
        {
          id: 't2',
          name: 'TIMUR VA MADINA AZIMOVLAR',
          role: 'PTO va BIM koordinatsiya bo‘limi',
          exp: 'Smeta, texnik nazorat va kalendar jadval',
          bio: 'Ish hajmlari qaydnomasining aniqligini, chizmalarning raqamli auditini va har bir bosqichning laboratoriya qabulini ta’minlaydi.',
          image: './images/bim-team.jpg',
        },
      ],
    },
    ctaBanner: {
      headline: 'XAVFSIZ VA ANIQ QURILISHNI BOSHLASHGA TAYYORMISIZ?',
      subtext:
        'Eskiz yoki texnik topshiriqni yuboring — smeta muhandisimiz 48 soat ichida dastlabki hisob va jadvalni tayyorlaydi.',
      btn: 'Ariza qoldirish',
    },
    contact: {
      eyebrow: 'tender va maslahat bo‘limi',
      headline: 'LOYIHANGIZNI MUHOKAMA QILAMIZ YOKI TANLOVDA YORDAM BERAMIZ',
      subtitle:
        'Ism va telefon raqamingizni qoldiring — yetakchi muhandis yoki menejer bog‘lanib, muddat, smeta va to‘lov shartlarini tushuntirib beradi.',
      phoneLabel: 'Telefon',
      addressLabel: 'Ofis manzili',
      addressValue: 'Toshkent sh., Mirzo Ulug‘bek tumani, Osiyo ko‘chasi, 15',
      hoursLabel: 'Ish tartibi',
      hoursValue: 'Har kuni 09:00 – 19:00 (Yak — kelishuv asosida)',
      emailLabel: 'Tender va TZ uchun',
      formName: 'Ismingiz yoki kompaniya nomi',
      formNamePh: 'Masalan, Sardor / Orient Development',
      formPhone: 'Telefon',
      formType: 'Murojaat turi',
      formNote: 'Maydon va loyiha tafsilotlari',
      formNotePh: 'Hudud, taxminiy maydon (m²) yoki qiziqtirgan obyektni yozing...',
      submitBtn: 'Ariza yuborish',
      successTitle: 'Arizangiz qabul qilindi',
      successBody:
        'Rahmat! ENVER muhandislik bo‘limi so‘rovingiz parametrlarini oldi va ish kuni davomida siz bilan bog‘lanadi.',
      resetBtn: 'Yana so‘rov yuborish',
      prefillNote: 'Kalkulyator parametrlari arizaga biriktirildi',
    },
    footer: {
      touchTitle: 'ALOQA',
      companyTitle: 'BO‘LIMLAR',
      servicesTitle: 'YO‘NALISHLAR',
      companyLinks: [
        { label: 'Loyihalar va qavatlar', href: '#projects' },
        { label: 'Pudrat xizmatlari', href: '#services' },
        { label: 'Kompaniya haqida', href: '#company' },
        { label: 'Smeta kalkulyatori', href: '#calculator' },
        { label: 'Ko‘p beriladigan savollar', href: '#faq' },
      ],
      serviceLinks: [
        'Bosh pudrat',
        'Monolit-karkas ishlari',
        'Design & BIM loyihalash',
        'Ombor va sanoat binolari',
        'Fasad va muhandislik tarmoqlari',
      ],
      copyright: '© 2026 ENVER. To‘liq sikldagi qurilish kompaniyasi. Barcha huquqlar himoyalangan.',
      watermark: '©2026 ENVER',
    },
  },

  en: {
    metaTitle: 'ENVER — Full-Cycle General Construction Contractor',
    topbar: {
      hours: 'Mon–Sat: 09:00 – 19:00',
      region: 'Tashkent · Samarkand · Uzbekistan',
    },
    nav: {
      projects: 'Projects',
      services: 'Services',
      company: 'Company',
      calculator: 'Estimator',
      contacts: 'Contacts',
      cta: 'Request Quote',
    },
    hero: {
      eyebrow: 'from concept & foundation to state commissioning',
      titleLine1: 'RELIABLE CONSTRUCTION,',
      titleLine2: 'FIXED TIMELINES.',
      subtitle:
        'ENVER is a general construction contractor delivering residential towers, commercial plazas, and industrial hubs across Uzbekistan. We lock handover dates by contract, give open site visibility, and verify every concrete batch in certified labs.',
      statNumber: '120,000+',
      statLabel: 'm² of monolithic & steel structures delivered and active',
      primaryCta: 'Discuss Project',
      secondaryCta: 'View Developments',
      coords: '41°18′N 69°14′E · SHNK / GOST · ISO 9001:2015',
      scrollHint: 'SCROLL DOWN',
    },
    marquee: {
      line1: 'YOUR VISION, OUR BUILD · PRECISION IN EVERY MILLIMETER · ',
      line2: 'GENERAL CONTRACTING · MONOLITHIC FRAMES · BIM ENGINEERING · INDUSTRIAL · ',
    },
    about: {
      eyebrow: 'engineering discipline',
      headline: 'WE BUILD MORE THAN STRUCTURES — WE ENGINEER URBAN BACKBONES',
      p1: 'Since 2020, ENVER has delivered residential quarters, commercial offices, and logistics hubs in Tashkent, Tashkent Region, and Samarkand. Every active site runs on a digital milestone schedule with weekly photographic verification.',
      p2: 'We combine an in-house technical engineering department (PTO), owned heavy machinery, certified concrete crews, and strict lab testing of B25–B40 concrete and A500C rebar.',
      stats: {
        val1: '46+',
        lbl1: 'Completed structural phases & buildings nationwide',
        val2: '99.4%',
        lbl2: 'On-schedule contractual delivery rate',
        val3: '240+',
        lbl3: 'In-house structural engineers & site specialists',
      },
      partnersEyebrow: 'compliance & technology partners',
    },
    servicesDark: {
      eyebrow: 'from design to delivery',
      headline: 'COMPREHENSIVE CONTRACTING SOLUTIONS FOR EVERY PROJECT',
      allBtn: 'Estimate Scope',
      cards: [
        {
          id: 'gen',
          num: '01',
          title: 'GENERAL CONTRACTING',
          shortDesc:
            'End-to-end site management, subcontractor orchestration, procurement logistics, and state commissioning.',
          scope: ['Excavation & deep piling', 'Multi-trade site coordination', 'As-built dossiers & regulatory handover'],
          metricLabel: 'Schedule adherence',
          metricValue: '100% Milestone',
          image: './images/hero-excavator.jpg',
        },
        {
          id: 'mono',
          num: '02',
          title: 'MONOLITHIC & STRUCTURAL',
          shortDesc:
            'High-precision reinforced concrete frames engineered for seismic resilience up to 9 points on the MSK-64 scale.',
          scope: ['Owned modular formwork systems', 'Certified B25–B40 concrete', 'Ultrasonic joint inspection'],
          metricLabel: 'Pouring pace',
          metricValue: 'up to 3 floors / mo',
          image: './images/project-residence.jpg',
        },
        {
          id: 'bim',
          num: '03',
          title: 'DESIGN & BIM ENGINEERING',
          shortDesc:
            'Full architectural/structural coordination in 3D BIM before mobilization — eliminating clashes and budget overruns.',
          scope: ['Revit / Navisworks clash detection', 'Up to 12% rebar optimization', 'Verified Bill of Quantities (BOQ)'],
          metricLabel: 'BOQ accuracy',
          metricValue: '±1.8%',
          image: './images/hero-engineer.jpg',
        },
        {
          id: 'ind',
          num: '04',
          title: 'COMMERCIAL & INDUSTRIAL',
          shortDesc:
            'Turnkey delivery of business centers, manufacturing plants, and Class-A steel-frame logistics terminals.',
          scope: ['Long-span trusses & insulated cladding', 'Heavy-duty laser-screed topping floors', 'Full HVAC, electrical & MEP networks'],
          metricLabel: 'Clear span',
          metricValue: 'up to 36 m',
          image: './images/steel-frame.jpg',
        },
      ],
    },
    servicesMatrix: {
      eyebrow: 'contractor specialization',
      headline: 'CORE CONSTRUCTION PRODUCTION CAPABILITIES',
      actionLabel: 'Request Proposal',
      rows: [
        {
          num: '01',
          title: 'TURNKEY RESIDENTIAL COMPLEXES',
          desc: 'Multi-storey residential developments from deep excavation and underground parking through ventilated facades and landscaping.',
          tag: 'B2C / B2B Development',
          image: './images/project-residence.jpg',
        },
        {
          num: '02',
          title: 'BUSINESS CENTERS & PLAZAS',
          desc: 'Modern corporate headquarters and mixed-use commercial spaces featuring curtain-wall glazing and architectural panels.',
          tag: 'Commercial Architecture',
          image: './images/project-plaza.jpg',
        },
        {
          num: '03',
          title: 'LOGISTICS & INDUSTRIAL PLANTS',
          desc: 'Rapid-erection steel-frame warehouses, distribution hubs, and high-load production facilities engineered to spec.',
          tag: 'Industrial Contracting',
          image: './images/steel-frame.jpg',
        },
        {
          num: '04',
          title: 'FACADES, ROOFING & RETROFIT',
          desc: 'Structural strengthening, MEP backbone upgrades, ventilated aluminum facades, and EPDM/PVC membrane roofing.',
          tag: 'Capital Engineering',
          image: './images/modern-facade.jpg',
        },
      ],
    },
    projects: {
      eyebrow: 'active portfolio',
      headline: 'PROJECT SHOWCASE & FLOOR PROGRESS TRACKER',
      subtitle:
        'Horizontal floor strata on each card indicate live structural frame completion. Select any development to inspect its full engineering passport.',
      filters: {
        all: 'All Projects',
        residential: 'Residential',
        commercial: 'Commercial',
        industrial: 'Industrial',
      },
      floorsLabel: 'Floor Progress',
      areaLabel: 'Gross Area',
      handoverLabel: 'Handover',
      inspectBtn: 'Engineering Passport',
      modalClose: 'Close',
      modalStages: 'Structural Milestone Progress',
      modalSpecs: 'Technical Specifications',
      modalCta: 'Request Similar Contract',
      items: [
        {
          id: 'enver-residence',
          code: 'ENV-01 / TAS',
          category: 'residential',
          title: 'ENVER RESIDENCE',
          location: 'Tashkent, Mirzo-Ulugbek District',
          status: 'Under Construction',
          statusTone: 'orange',
          year: '2027',
          floorsBuilt: 14,
          floorsTotal: 16,
          area: '28,400 m²',
          contractType: 'Full-Cycle General Contract',
          concreteSpec: 'B30 / W8 · A500C Rebar',
          image: './images/project-residence.jpg',
          summary:
            'Two-wing business-class residential tower featuring two underground parking levels and floor-to-ceiling corner glazing.',
          specs: [
            { label: 'Structure', value: 'Monolithic RC frame, 9-point seismic rating' },
            { label: 'Underground Parking', value: '2 levels · 190 bays' },
            { label: 'Envelope', value: 'Fiber-cement + thermally broken aluminum' },
            { label: 'Current Phase', value: 'Level 15 slab & glazing on floors 1–9' },
          ],
          stages: [
            { name: 'Excavation & Deep Piling', pct: 100 },
            { name: 'Monolithic Frame (14/16 floors)', pct: 88 },
            { name: 'Masonry & Interior Partitions', pct: 64 },
            { name: 'Facade & MEP Rough-In', pct: 42 },
          ],
        },
        {
          id: 'enver-plaza',
          code: 'ENV-02 / SKD',
          category: 'commercial',
          title: 'ENVER PLAZA',
          location: 'Samarkand, Central Business District',
          status: 'Completed & Commissioned',
          statusTone: 'emerald',
          year: '2025',
          floorsBuilt: 12,
          floorsTotal: 12,
          area: '19,600 m²',
          contractType: 'Design & Build',
          concreteSpec: 'B35 / Flat-Slab System',
          image: './images/project-plaza.jpg',
          summary:
            'Contemporary business & serviced apartment plaza in Samarkand built with column-free flat slabs and centralized chiller-fancoil HVAC.',
          specs: [
            { label: 'Structure', value: 'Beamless flat-slab concrete frame' },
            { label: 'Glazing', value: 'Solar-control double-glazed curtain wall' },
            { label: 'MEP Systems', value: 'Chiller-fancoil + 4 high-speed elevators' },
            { label: 'Status', value: 'Commissioned and handed over in 2025' },
          ],
          stages: [
            { name: 'Substructure & Raft Foundation', pct: 100 },
            { name: 'Monolithic Frame (12/12 floors)', pct: 100 },
            { name: 'Curtain Wall & Ventilated Facade', pct: 100 },
            { name: 'State Commissioning', pct: 100 },
          ],
        },
        {
          id: 'enver-park',
          code: 'ENV-03 / TOR',
          category: 'residential',
          title: 'ENVER PARK',
          location: 'Tashkent Region, Kibray District',
          status: 'Frame Active · Sales Open',
          statusTone: 'orange',
          year: '2028',
          floorsBuilt: 5,
          floorsTotal: 10,
          area: '22,100 m²',
          contractType: 'General Contract + Site Works',
          concreteSpec: 'B25 / D500 Aerated Block',
          image: './images/project-park.jpg',
          summary:
            'Mid-rise residential quarter designed around car-free courtyards, insulated composite slabs, and high-efficiency thermal envelopes.',
          specs: [
            { label: 'Scale', value: '10 storeys · 3 residential blocks' },
            { label: 'Masonry', value: 'Autoclaved AAC + 100 mm mineral wool' },
            { label: 'Amenities', value: 'Car-free landscaped courtyard & sports deck' },
            { label: 'Schedule', value: 'Phase I handover — Q3 2028' },
          ],
          stages: [
            { name: 'Earthworks & Foundations', pct: 100 },
            { name: 'Monolithic Frame (5/10 floors)', pct: 50 },
            { name: 'Blockwork & Riser Utilities', pct: 22 },
            { name: 'Facade Cladding', pct: 0 },
          ],
        },
        {
          id: 'enver-hills',
          code: 'ENV-04 / BST',
          category: 'residential',
          title: 'ENVER HILLS',
          location: 'Tashkent Region, Bostanlyk Foothills',
          status: 'Substructure · New Project',
          statusTone: 'navy',
          year: '2029',
          floorsBuilt: 2,
          floorsTotal: 8,
          area: '14,800 m²',
          contractType: 'Mountain-Terrain General Contract',
          concreteSpec: 'B30 / Frost-Resistant F200',
          image: './images/project-hills.jpg',
          summary:
            'Terraced foothill residential complex anchored by engineered retaining walls, bored piles, and cantilevered glass stair atriums.',
          specs: [
            { label: 'Engineering', value: 'Sloped terrain, bored concrete piles' },
            { label: 'Concrete Grade', value: 'Hydrotechnical W8 / F200 mix' },
            { label: 'Architecture', value: 'Glazed circulation cores & stepped terraces' },
            { label: 'Schedule', value: 'Piling complete, lower podium active' },
          ],
          stages: [
            { name: 'Geotechnics & Retaining Walls', pct: 100 },
            { name: 'Bored Piles & Pile Caps', pct: 90 },
            { name: 'Lower Level Frame (2/8 floors)', pct: 25 },
            { name: 'Glazing & Terraces', pct: 0 },
          ],
        },
        {
          id: 'sergeli-hub',
          code: 'ENV-05 / IND',
          category: 'industrial',
          title: 'SERGELI LOGISTICS HUB',
          location: 'Tashkent, Sergeli Industrial Zone',
          status: 'Completed & Commissioned',
          statusTone: 'emerald',
          year: '2025',
          floorsBuilt: 4,
          floorsTotal: 4,
          area: '18,400 m²',
          contractType: 'Steel Structure + Turnkey MEP',
          concreteSpec: '8 t/m² Industrial Slab',
          image: './images/steel-frame.jpg',
          summary:
            'Class-A logistics and assembly terminal featuring wide-span structural steel trusses, 14 hydraulic dock levelers, and quartz-topped floors.',
          specs: [
            { label: 'Clear Span', value: '24 m column-free bays' },
            { label: 'Clear Height', value: '12.5 m to underside of truss' },
            { label: 'Flooring', value: 'Fiber-reinforced slab with quartz hardener' },
            { label: 'Build Duration', value: '9.5 months from mobilization to handover' },
          ],
          stages: [
            { name: 'Grading & Pad Foundations', pct: 100 },
            { name: 'Structural Steel Erection (1,120 t)', pct: 100 },
            { name: 'PIR Cladding & Membrane Roof', pct: 100 },
            { name: 'Industrial Flooring & Launch', pct: 100 },
          ],
        },
        {
          id: 'axis-facade',
          code: 'ENV-06 / COM',
          category: 'commercial',
          title: 'AXIS CORPORATE PAVILION',
          location: 'Tashkent, Shaykhantakhur District',
          status: 'Completed & Commissioned',
          statusTone: 'emerald',
          year: '2024',
          floorsBuilt: 7,
          floorsTotal: 7,
          area: '9,200 m²',
          contractType: 'Structure + Facade Engineering',
          concreteSpec: 'B35 / Anodized Cladding',
          image: './images/modern-facade.jpg',
          summary:
            'Boutique corporate office building wrapped in dark anodized aluminum rainscreen panels, integrated BMS controls, and underground parking.',
          specs: [
            { label: 'Facade System', value: 'Anodized aluminum cassettes + tempered glass' },
            { label: 'Automation', value: 'Full BMS climate & lighting integration' },
            { label: 'Slabs', value: 'Post-tensioned monolithic concrete' },
            { label: 'Handover', value: '2024, delivered with zero schedule drift' },
          ],
          stages: [
            { name: 'Basement & Foundation', pct: 100 },
            { name: 'Monolithic Frame (7/7 floors)', pct: 100 },
            { name: 'Anodized Rainscreen Facade', pct: 100 },
            { name: 'Fit-Out & Commissioning', pct: 100 },
          ],
        },
      ],
    },
    pillars: {
      eyebrow: 'why clients choose enver',
      headline: 'TRUST IN CONSTRUCTION BEGINS WITH MEASURABLE SPECIFICS',
      subtitle:
        'No vague assurances — only engineering protocols, open site inspections, and binding contractual guarantees.',
      tabs: [
        {
          id: 'deadlines',
          num: '01',
          tabLabel: 'Fixed Deadlines',
          headline: 'COMPLETION DATES LOCKED BY BINDING SCHEDULE',
          description:
            'Every milestone and final handover date is written into the master construction schedule with direct contractor accountability.',
          bullets: [
            'Weekly visual progress reports synced against BIM milestones',
            'Owned tower cranes and modular formwork eliminating rental delays',
            'Parallel execution of structural concrete and MEP rough-in',
          ],
          metric: '99.4%',
          metricLabel: 'on-time milestone rate',
        },
        {
          id: 'quality',
          num: '02',
          tabLabel: 'Lab Quality Control',
          headline: 'CERTIFIED MATERIALS & INDEPENDENT LAB TESTING',
          description:
            'Every ready-mix truck and steel delivery undergoes incoming verification. Clients can inspect the active site and lab reports anytime.',
          bullets: [
            '7-day and 28-day concrete cube crush tests in accredited labs',
            'Ultrasonic & cover-meter verification of rebar placement',
            'Complete hidden-work sign-off certificates prior to pours',
          ],
          metric: 'B25–B40',
          metricLabel: 'lab-verified concrete',
        },
        {
          id: 'payment',
          num: '03',
          tabLabel: 'Transparent Terms',
          headline: 'OPEN-BOOK BOQ PRICING WITH ZERO HIDDEN MARKUPS',
          description:
            'We present the full Bill of Quantities upfront, align staged payment milestones, and outline installment options transparently.',
          bullets: [
            'Milestone invoicing strictly tied to signed completion acts',
            'Flexible staged financing and installment structures',
            'Direct mill & batching-plant procurement locking material rates',
          ],
          metric: '0%',
          metricLabel: 'hidden fees beyond BOQ',
        },
        {
          id: 'safety',
          num: '04',
          tabLabel: 'Seismic & HSE',
          headline: 'ENGINEERING SAFETY TO SHNK & ISO STANDARDS',
          description:
            'Building in an active seismic zone demands rigorous detailing at beam-column joints, anchorage zones, and welded connections.',
          bullets: [
            'Structural safety margins engineered for 9-point MSK-64 earthquakes',
            'Daily on-site HSE briefings and certified fall-arrest systems',
            '60-month structural warranty following state commissioning',
          ],
          metric: '9 PT',
          metricLabel: 'seismic resilience rating',
        },
      ],
    },
    calculator: {
      eyebrow: 'engineering estimator',
      headline: 'PRELIMINARY TIMELINE & VOLUME CALCULATOR',
      subtitle:
        'Configure your building parameters to estimate construction duration, concrete volume, and transfer the specification directly into our tender desk.',
      typeLabel: 'Building Type',
      types: [
        {
          id: 'residential',
          label: 'Residential Complex',
          monthsPer1k: 0.72,
          baseMonths: 8,
          concreteFactor: 0.44,
          rateUsdMin: 420,
          rateUsdMax: 560,
        },
        {
          id: 'commercial',
          label: 'Business Center / Plaza',
          monthsPer1k: 0.65,
          baseMonths: 7,
          concreteFactor: 0.48,
          rateUsdMin: 480,
          rateUsdMax: 650,
        },
        {
          id: 'industrial',
          label: 'Warehouse / Plant',
          monthsPer1k: 0.42,
          baseMonths: 4,
          concreteFactor: 0.24,
          rateUsdMin: 290,
          rateUsdMax: 390,
        },
        {
          id: 'fitout',
          label: 'Retrofit & Facade',
          monthsPer1k: 0.48,
          baseMonths: 3,
          concreteFactor: 0.12,
          rateUsdMin: 220,
          rateUsdMax: 340,
        },
      ],
      classLabel: 'Structural Grade',
      classes: [
        { id: 'standard', label: 'Standard SHNK', mult: 1 },
        { id: 'business', label: 'Business / Seismic+', mult: 1.16 },
        { id: 'heavy', label: 'Heavy Industrial', mult: 1.24 },
      ],
      areaLabel: 'Gross Building Area',
      resultTitle: 'PRELIMINARY SPECIFICATION',
      estDuration: 'Est. Build Duration',
      monthsUnit: 'mos',
      estConcrete: 'Est. Concrete Volume',
      estCrews: 'Site Crew Allocation',
      crewsUnit: 'specialists',
      estBudget: 'Indicative Budget (Shell & MEP)',
      disclaimer:
        'Figures are indicative engineering estimates. A binding BOQ and schedule are delivered within 48 hours after reviewing architectural/structural drawings.',
      applyBtn: 'Attach Estimate to Request',
    },
    featuresSticky: {
      eyebrow: 'reliable partner on site',
      headline: 'WHY DEVELOPERS & INVESTORS TRUST OUR EXECUTION',
      subtitle:
        'Every project receives a dedicated project director and transparent milestone tracking.',
      items: [
        {
          id: 'f1',
          num: '01',
          title: 'OWNED MACHINERY & FORMWORK',
          desc: 'Zero dependency on third-party equipment shortages: excavators, concrete pumps, and modular formwork are company-owned.',
        },
        {
          id: 'f2',
          num: '02',
          title: 'OPEN ACCESS TO SITE & DATA',
          desc: 'Clients inspect real progress both via weekly digital dashboards and through scheduled walk-throughs with our chief engineer.',
        },
        {
          id: 'f3',
          num: '03',
          title: 'LOCKED PROCUREMENT & BUDGETS',
          desc: 'Direct contracts with cement plants, steel mills, and facade fabricators protect project cashflow from seasonal spikes.',
        },
        {
          id: 'f4',
          num: '04',
          title: '60-MONTH STRUCTURAL WARRANTY',
          desc: 'We hand over complete executive drawings, hidden-work logs, and stand behind every structure with a 5-year warranty.',
        },
      ],
    },
    faq: {
      eyebrow: 'frequently asked questions',
      headline: 'YOUR PROJECT, OUR PRIORITY',
      items: [
        {
          id: 'q1',
          q: 'What minimum project scale and regions do you contract in?',
          a: 'We take on general contracting and structural packages starting from 1,500 m² in Tashkent, Tashkent Region, Samarkand, and major industrial zones across Uzbekistan.',
        },
        {
          id: 'q2',
          q: 'How are deadlines and contract pricing locked in?',
          a: 'Before signing, our PTO department audits your drawings and produces a line-by-line Bill of Quantities (BOQ). Unit rates and milestone dates become binding appendices to the contract.',
        },
        {
          id: 'q3',
          q: 'Can clients verify concrete and rebar quality during construction?',
          a: 'Yes. Test cubes are cast from every batch for 7-day and 28-day compression testing, and all reinforcement and waterproofing stages are signed off with photo logs before pouring.',
        },
        {
          id: 'q4',
          q: 'Do you build from existing drawings or offer Design & Build?',
          a: 'Both models are available: pure general contracting based on your AR/KR drawings, or turnkey Design & Build covering concept, structural engineering, state expertise, and full construction.',
        },
      ],
    },
    team: {
      eyebrow: 'leadership & engineering',
      headline: 'STRONG FOUNDATIONS. PROVEN TEAM.',
      members: [
        {
          id: 't1',
          name: 'RUSTAM KARIMOV',
          role: 'Chief Structural Engineer',
          exp: '16 years in monolithic high-rise builds',
          bio: 'Directed structural delivery of 150,000+ m² of residential and commercial complexes across Tashkent and Samarkand.',
          image: './images/hero-engineer.jpg',
        },
        {
          id: 't2',
          name: 'TIMUR & MADINA AZIMOV',
          role: 'PTO & BIM Coordination Lead',
          exp: 'BOQ Estimation, QC & Schedule Control',
          bio: 'Oversee 3D BIM clash audits, precise material takeoffs, and accredited laboratory sign-offs at every structural milestone.',
          image: './images/bim-team.jpg',
        },
      ],
    },
    ctaBanner: {
      headline: 'READY TO BUILD ON TIME AND ON BUDGET?',
      subtext:
        'Share your drawings or brief — our chief estimator will prepare a preliminary schedule and BOQ within 48 hours.',
      btn: 'Get in Touch',
    },
    contact: {
      eyebrow: 'tender & consultation desk',
      headline: 'DISCUSS YOUR BUILD OR SELECT AN APARTMENT',
      subtitle:
        'Leave your name and phone number — our lead engineer or project manager will call back to cover timelines, BOQ estimates, or payment terms.',
      phoneLabel: 'Phone',
      addressLabel: 'Office',
      addressValue: '15 Osiyo St, Mirzo-Ulugbek District, Tashkent',
      hoursLabel: 'Working Hours',
      hoursValue: 'Daily 09:00 – 19:00 (Sun by appointment)',
      emailLabel: 'Tenders & RFPs',
      formName: 'Your Name or Company',
      formNamePh: 'e.g., Sardor / Orient Development',
      formPhone: 'Phone Number',
      formType: 'Inquiry Type',
      formNote: 'Area & Project Details',
      formNotePh: 'Share location, approximate area (m²), or the project you are inquiring about...',
      submitBtn: 'Submit Request',
      successTitle: 'Request Received',
      successBody:
        'Thank you! The ENVER engineering desk has logged your specification and will reach out within one business day.',
      resetBtn: 'Send Another Inquiry',
      prefillNote: 'Calculator parameters attached',
    },
    footer: {
      touchTitle: 'GET IN TOUCH',
      companyTitle: 'NAVIGATION',
      servicesTitle: 'CAPABILITIES',
      companyLinks: [
        { label: 'Projects & Floor Progress', href: '#projects' },
        { label: 'Contracting Services', href: '#services' },
        { label: 'About & Standards', href: '#company' },
        { label: 'Cost Estimator', href: '#calculator' },
        { label: 'FAQ', href: '#faq' },
      ],
      serviceLinks: [
        'General Contracting',
        'Monolithic Concrete Frames',
        'Design & BIM Engineering',
        'Industrial & Logistics Hubs',
        'Facades & MEP Networks',
      ],
      copyright: '© 2026 ENVER. Full-Cycle Construction Contractor. All rights reserved.',
      watermark: '©2026 ENVER',
    },
  },
};
