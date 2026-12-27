import { company } from './company';
import type { FaqItem, IsoCertificate, Lang, ProjectItem } from '../types';

export interface LocaleDictionary {
  metaTitle: string;
  nav: {
    menu: string;
    home: string;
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
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
    process: string;
    mode3d: string;
    modeVideo: string;
    stages: { label: string; title: string; text: string }[];
    ai: {
      badge: string;
      title: string;
      welcome: string;
      placeholder: string;
      send: string;
      prompts: { label: string; query: string }[];
      replies: {
        timeline: string;
        certs: string;
        cost: string;
        contact: string;
        fallback: string;
      };
      ctaCalculator: string;
      ctaContact: string;
    };
  };
  about: {
    name: string;
    description: string;
    region: string;
    location: string;
    tin: string;
    director: string;
    date: string;
    code: string;
    ratingBadge: {
      code: string;
      org: string;
      title: string;
      desc: string;
    };
    isoTitle: string;
    isoItems: IsoCertificate[];
  };
  services: {
    headline: string;
    action: string;
    rows: { title: string; desc: string; image: string }[];
  };
  projects: {
    sample: string;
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
  faq: { headline: string; items: FaqItem[] };
  contact: {
    headline: string;
    subtitle: string;
    formName: string;
    formPhone: string;
    formNote: string;
    formNotePh: string;
    prepare: string;
    sms: string;
    instructions: string;
    copy: string;
    copied: string;
    socialsLabel: string;
    domainLabel: string;
  };
}

export const TRANSLATIONS: Record<Lang, LocaleDictionary> = {
  ru: {
    metaTitle: 'Enver Invest — Строительно-монтажные работы',
    nav: {
      menu: 'Меню',
      home: 'Главная',
      projects: 'Проекты',
      services: 'Услуги',
      company: 'Компания',
      calculator: 'Смета',
      contacts: 'Контакты',
      cta: 'Связаться',
    },
    hero: {
      eyebrow: 'Строительно-монтажные работы',
      titleLine1: 'От фундамента',
      titleLine2: 'до ключей',
      subtitle: 'Пройдите с Enver Invest все этапы строительства от первого эскиза до готового здания.',
      primaryCta: 'Проекты',
      secondaryCta: 'Рассчитать смету',
      scrollHint: 'Листайте вниз',
      process: 'Этапы строительства',
      mode3d: '3D-модель',
      modeVideo: 'Видео',
      stages: [
        {
          label: 'Проект',
          title: 'Первый эскиз',
          text: 'Обсуждаем, кто и как будет пользоваться зданием. Изучаем участок, готовим планировки, смету и график работ.'
        },
        {
          label: 'Фундамент',
          title: 'Прочное основание',
          text: 'Подбираем фундамент с учётом грунта и нагрузки. Перед заливкой бетона проверяем армирование и опалубку.'
        },
        {
          label: 'Каркас',
          title: 'Этаж за этажом',
          text: 'Последовательно возводим колонны и перекрытия. На каждом этаже проверяем геометрию и прочность бетона.'
        },
        {
          label: 'Фасад',
          title: 'Облик здания',
          text: 'Утепляем фасад, устанавливаем остекление. Внутри подключаем электричество, воду и вентиляцию.'
        },
        {
          label: 'Сдача',
          title: 'Ключи у вас',
          text: 'Тестируем инженерные системы и благоустраиваем территорию. Вместе осматриваем здание и передаём вам документы и ключи.'
        }
      ],
      ai: {
        badge: 'ENVER AI · Ассистент',
        title: 'AI-консультант по стройке',
        welcome: 'Здравствуйте! Подскажу по срокам строительства, рейтингу Шаффоф Курилиш ААА, сертификатам ISO и предварительному расчёту сметы.',
        placeholder: 'Спросите про сроки, смету или ISO...',
        send: 'Спросить',
        prompts: [
          { label: 'Срок строительства', query: 'Какие сроки строительства здания?' },
          { label: 'AAA и ISO 9001/14001/45001', query: 'Какие сертификаты и рейтинг у компании?' },
          { label: 'Расчёт сметы', query: 'Сколько стоит построить объект?' },
        ],
        replies: {
          timeline: 'Срок зависит от площади и этажности: промышленный объект от 4–9 мес., жилой или офисный комплекс 10–20 мес. Все этапы фиксируются в графике работ.',
          certs: 'ООО «Enver Invest» (ИНН 312039275) имеет высший рейтинг надёжности «AAA» в системе «Шаффоф Курилиш», а также сертификаты ISO 9001:2015, ISO 14001:2015 и ISO 45001:2018.',
          cost: 'Базовый расчёт можно сделать прямо на сайте в калькуляторе сметы: выберите тип здания, класс конструкций и площадь от 500 до 25 000 м².',
          contact: `Свяжитесь с нами по номеру +998 93 221 55 11, в Telegram (${company.telegramHandle}) или Instagram (${company.instagramHandle}). Домен: enverinvest.uz.`,
          fallback: `Мы выполняем полный цикл строительно-монтажных работ по нормативам ШНК. Откройте калькулятор ниже или напишите в Telegram ${company.telegramHandle} для расчёта по чертежам.`,
        },
        ctaCalculator: 'Открыть калькулятор',
        ctaContact: 'Связаться',
      },
    },
    about: {
      name: 'ООО «Enver Invest»',
      description: 'Начинаем с чертежей и осмотра площадки. Согласуем с вами объём работ, материалы и сроки монтажа.',
      region: 'Регион регистрации',
      location: 'Самаркандская область, Нарпайский район',
      tin: 'ИНН',
      director: 'Руководитель',
      date: 'Дата регистрации',
      code: 'ОКЭД',
      ratingBadge: {
        code: 'AAA',
        org: 'SHAFFOF QURILISH',
        title: 'Высшая категория надёжности',
        desc: 'Подтверждённый рейтинг прозрачности, финансовой устойчивости и качества строительных работ в национальной системе.',
      },
      isoTitle: 'Международные стандарты ISO',
      isoItems: [
        {
          code: 'ISO 9001:2015',
          year: 'QMS',
          title: 'Система менеджмента качества',
          scope: 'Контроль всех этапов СМР, входная проверка бетона B25–B40 и арматуры.',
          status: 'Действующий',
        },
        {
          code: 'ISO 14001:2015',
          year: 'EMS',
          title: 'Экологический менеджмент',
          scope: 'Снижение строительных отходов, шума и пыли, рациональное использование ресурсов.',
          status: 'Действующий',
        },
        {
          code: 'ISO 45001:2018',
          year: 'OH&S',
          title: 'Охрана труда и безопасность',
          scope: 'Строгие регламенты HSE на высоте, страховка персонала и ежедневный инструктаж.',
          status: 'Действующий',
        },
      ],
    },
    services: {
      headline: 'Что нужно построить?',
      action: 'Обсудить работы',
      rows: [
        {
          title: 'Площадка и фундамент',
          desc: 'Обсудим земляные работы, тип фундамента и материалы по чертежам.',
          image: './images/hero-excavator.jpg'
        },
        {
          title: 'Железобетонный каркас',
          desc: 'Рассчитаем объём опалубки, арматуры и бетона для колонн, стен и перекрытий.',
          image: './images/project-residence.jpg'
        },
        {
          title: 'Металлоконструкции',
          desc: 'Согласуем порядок монтажа опор, балок и кровельных конструкций.',
          image: './images/steel-frame.jpg'
        },
        {
          title: 'Фасад и отделка',
          desc: 'Подберём материалы фасада, остекление и отделку с учётом назначения здания и бюджета.',
          image: './images/modern-facade.jpg'
        }
      ]
    },
    projects: {
      sample: 'Пример',
      eyebrow: 'Проекты',
      headline: 'Типы зданий',
      subtitle: 'Примеры помогают сравнить площадь, этажность и этапы строительства. Данные приведены для иллюстрации и не отражают портфель Enver Invest.',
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
    calculator: {
      eyebrow: 'Калькулятор',
      headline: 'Стоимость строительства',
      subtitle: 'Укажите тип и площадь здания для предварительной оценки бюджета и сроков на основе условных расценок.',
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
      disclaimer: 'Расчёт приведён для планирования. Итоговая цена и сроки зависят от проекта.',
      applyBtn: 'Добавить расчёт в сообщение',
    },
    faq: {
      headline: 'Частые вопросы',
      items: [
        {
          id: 'q1',
          q: 'Что нужно для сметы?',
          a: 'Укажите расположение, площадь и этажность здания, приложите чертежи при наличии.'
        },
        {
          id: 'q2',
          q: 'Как определяются сроки?',
          a: 'График зависит от объёма работ, поставок и готовности площадки.'
        },
        {
          id: 'q3',
          q: 'Работаете в других регионах?',
          a: 'Уточните район и вид работ по телефону, чтобы обсудить возможность выезда.'
        },
        {
          id: 'q4',
          q: 'Как связаться с компанией?',
          a: 'Позвоните по номеру ниже или подготовьте сообщение для отправки по SMS.'
        }
      ]
    },
    contact: {
      headline: 'Обсудим ваш проект',
      subtitle: 'Позвоните или подготовьте сообщение с описанием проекта и отправьте его с телефона.',
      formName: 'Имя или компания',
      formPhone: 'Телефон',
      formNote: 'Детали проекта',
      formNotePh: 'Район, площадь, виды работ',
      prepare: 'Подготовить текст',
      sms: 'Открыть SMS',
      instructions: 'Скопируйте сообщение или проверьте и отправьте его в приложении SMS.',
      copy: 'Копировать',
      copied: 'Скопировано',
      socialsLabel: 'Мессенджеры и соцсети',
      domainLabel: 'Официальный домен',
    },
  },

  uz: {
    metaTitle: 'Enver Invest — Qurilish-montaj ishlari',
    nav: {
      menu: 'Menyu',
      home: 'Bosh sahifa',
      projects: 'Loyihalar',
      services: 'Xizmatlar',
      company: 'Kompaniya',
      calculator: 'Smeta',
      contacts: 'Aloqa',
      cta: 'Bog‘lanish',
    },
    hero: {
      eyebrow: 'Qurilish-montaj ishlari',
      titleLine1: 'Poydevordan',
      titleLine2: 'kalitgacha',
      subtitle: 'Enver Invest bilan qurilish jarayonini birinchi chizmadan tayyor binogacha bosqichma-bosqich kuzating.',
      primaryCta: 'Loyihalar',
      secondaryCta: 'Smeta hisoblash',
      scrollHint: 'Pastga suring',
      process: 'Qurilish jarayoni',
      mode3d: '3D-model',
      modeVideo: 'Video',
      stages: [
        {
          label: 'Loyihalash',
          title: 'Birinchi chizma',
          text: 'Binodan kim va qanday foydalanishini siz bilan aniqlaymiz. Maydonni o‘rganib, qavatlar rejasini, smeta va ish jadvalini tayyorlaymiz.'
        },
        {
          label: 'Poydevor',
          title: 'Mustahkam asos',
          text: 'Tuproq xususiyatlari va bino yukiga mos poydevor tanlaymiz. Beton quyishdan oldin armatura va qoliplarni tekshiramiz.'
        },
        {
          label: 'Karkas',
          title: 'Qavatma-qavat',
          text: 'Ustunlar va qavatlararo plitalarni ketma-ket quyamiz. Har bir qavatda o‘lchamlar va beton mustahkamligini tekshiramiz.'
        },
        {
          label: 'Fasad',
          title: 'Binoning qiyofasi',
          text: 'Fasadga issiqlik izolyatsiyasi va oynalarni o‘rnatamiz. Ichkarida elektr, suv va shamollatish tizimlarini ulaymiz.'
        },
        {
          label: 'Topshirish',
          title: 'Kalit sizda',
          text: 'Barcha tizimlarni sinovdan o‘tkazamiz, hovlini obodonlashtiramiz. Binoni siz bilan ko‘zdan kechirib, hujjatlar va kalitlarni topshiramiz.'
        }
      ],
      ai: {
        badge: 'ENVER AI · Aqlli maslahatchi',
        title: 'Qurilish bo‘yicha AI yordamchi',
        welcome: 'Assalomu alaykum! Qurilish muddati, Shaffof Qurilish AAA reytingi, ISO sertifikatlari va dastlabki smeta bo‘yicha savollaringizga javob beraman.',
        placeholder: 'Muddat, smeta yoki ISO haqida yozing...',
        send: 'So‘rash',
        prompts: [
          { label: 'Qurilish muddati', query: 'Bino qurilishi qancha vaqt oladi?' },
          { label: 'AAA va ISO 9001/14001/45001', query: 'Qanday sertifikat va reyting mavjud?' },
          { label: 'Smeta hisobi', query: 'Qurilish narxi qancha bo‘ladi?' },
        ],
        replies: {
          timeline: 'Muddat maydon va qavatlar soniga bog‘liq: sanoat binolari 4–9 oy, turar-joy va biznes markazlar 10–20 oy. Har bir bosqich jadvalda belgilanadi.',
          certs: '«Enver Invest» MChJ (STIR 312039275) «Shaffof Qurilish» tizimida eng yuqori «AAA» ishonchlilik reytingiga hamda ISO 9001:2015, ISO 14001:2015 va ISO 45001:2018 sertifikatlariga ega.',
          cost: 'Saytimizdagi Smeta kalkulyatori orqali bino turi, toifasi va 500 dan 25 000 m² gacha maydon bo‘yicha darhol dastlabki hisob chiqarishingiz mumkin.',
          contact: `+998 93 221 55 11 raqami, Telegram (${company.telegramHandle}) yoki Instagram (${company.instagramHandle}) orqali bog‘laning. Domen: enverinvest.uz.`,
          fallback: `Biz SHNQ me’yorlari asosida to‘liq qurilish-montaj ishlarini bajaramiz. Aniq smeta uchun kalkulyatordan foydalaning yoki Telegram ${company.telegramHandle} ga yozing.`,
        },
        ctaCalculator: 'Kalkulyatorga o‘tish',
        ctaContact: 'Bog‘lanish',
      },
    },
    about: {
      name: '«Enver Invest» MChJ',
      description: 'Qurilish-montaj ishlari uchun avval chizmangizni va maydon holatini ko‘rib chiqamiz. Siz bilan ish hajmi, materiallar va bajarish muddatini kelishamiz.',
      region: 'Ro‘yxatdan o‘tgan hudud',
      location: 'Samarqand viloyati, Narpay tumani',
      tin: 'STIR',
      director: 'Rahbar',
      date: 'Ro‘yxatdan o‘tgan sana',
      code: 'IFUT',
      ratingBadge: {
        code: 'AAA',
        org: 'SHAFFOF QURILISH',
        title: 'Eng yuqori ishonchlilik toifasi',
        desc: 'Milliy reyting tizimida shaffoflik, moliyaviy barqarorlik va qurilish-montaj sifati bo‘yicha tasdiqlangan eng yuqori daraja.',
      },
      isoTitle: 'Xalqaro ISO sertifikatlari',
      isoItems: [
        {
          code: 'ISO 9001:2015',
          year: 'QMS',
          title: 'Sifat menejmenti tizimi',
          scope: 'Barcha qurilish bosqichlari nazorati, B25–B40 beton va armatura kirish tekshiruvi.',
          status: 'Amalda',
        },
        {
          code: 'ISO 14001:2015',
          year: 'EMS',
          title: 'Ekologik menejment tizimi',
          scope: 'Qurilish chiqindilari, chang va shovqinni kamaytirish, resurslardan oqilona foydalanish.',
          status: 'Amalda',
        },
        {
          code: 'ISO 45001:2018',
          year: 'OH&S',
          title: 'Mehnat muhofazasi va xavfsizlik',
          scope: 'Balandlikdagi ishlar uchun qat’iy HSE qoidalari, sug‘urta va kundalik yo‘riqnoma.',
          status: 'Amalda',
        },
      ],
    },
    services: {
      headline: 'Qaysi ishlar kerak?',
      action: 'Ishni muhokama qilish',
      rows: [
        {
          title: 'Maydon va poydevor',
          desc: 'Yer ishlari, poydevor turi va zarur materiallarni loyiha chizmasi asosida muhokama qilamiz.',
          image: './images/hero-excavator.jpg'
        },
        {
          title: 'Temir-beton karkas',
          desc: 'Ustunlar, devorlar va qavatlararo plitalar uchun qolip, armatura va beton hajmini aniqlaymiz.',
          image: './images/project-residence.jpg'
        },
        {
          title: 'Metall konstruksiyalar',
          desc: 'Tayanchlar, to‘sinlar va tom konstruksiyalarini montaj qilish tartibini kelishamiz.',
          image: './images/steel-frame.jpg'
        },
        {
          title: 'Fasad va pardoz',
          desc: 'Fasad materiali, oynalar va pardoz turini bino vazifasi hamda budjetga qarab tanlaymiz.',
          image: './images/modern-facade.jpg'
        }
      ]
    },
    projects: {
      sample: 'Namuna',
      eyebrow: 'Loyihalar',
      headline: 'Bino turlari',
      subtitle: 'Bu namunalar bino maydoni, qavatlari va qurilish bosqichlarini taqqoslash uchun berilgan. Ular Enver Invest bajargan obyektlar ro‘yxatini aks ettirmaydi.',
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
    calculator: {
      eyebrow: 'Smeta kalkulyatori',
      headline: 'Qurilish qancha turadi?',
      subtitle: 'Bino turi va maydonini tanlang. Kalkulyator namunaviy narxlar asosida taxminiy budjet va muddatni hisoblaydi.',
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
      disclaimer: 'Bu hisob faqat rejalashtirish uchun. Aniq narx va muddatni loyiha chizmalari asosida kelishamiz.',
      applyBtn: 'Hisobni xabarga qo‘shish',
    },
    faq: {
      headline: 'Ko‘p so‘raladigan savollar',
      items: [
        {
          id: 'q1',
          q: 'Smeta uchun nima kerak?',
          a: 'Bino joylashuvi, maydoni va qavatlar sonini ayting. Chizma bo‘lsa, qaysi ishlarni bajarish kerakligini ham belgilang.'
        },
        {
          id: 'q2',
          q: 'Qurilish muddati qanday belgilanadi?',
          a: 'Ish hajmi, material yetkazib berish va maydonning tayyorligiga qarab har bir bosqich uchun muddat kelishiladi.'
        },
        {
          id: 'q3',
          q: 'Boshqa hududdagi obyektni muhokama qilsak bo‘ladimi?',
          a: 'Obyekt joylashgan tuman va ish turini telefon orqali ayting. Maydonga chiqish imkoniyatini aniqlaymiz.'
        },
        {
          id: 'q4',
          q: 'Loyiha bo‘yicha kimga murojaat qilaman?',
          a: 'Enver Invest bilan quyidagi raqam orqali bog‘laning yoki loyiha tafsilotlarini SMS uchun tayyorlang.'
        }
      ]
    },
    contact: {
      headline: 'Loyihangizni muhokama qilaylik',
      subtitle: 'Qo‘ng‘iroq qiling yoki loyiha tafsilotlarini yozing. Tayyor xabarni telefoningiz orqali yuborishingiz mumkin.',
      formName: 'Ism yoki kompaniya',
      formPhone: 'Telefon',
      formNote: 'Loyiha tafsilotlari',
      formNotePh: 'Hudud, maydon va kerakli ishlarni yozing',
      prepare: 'Xabar tayyorlash',
      sms: 'SMS ochish',
      instructions: 'Xabarni nusxalang yoki SMS ilovasida tekshirib, yuboring.',
      copy: 'Nusxalash',
      copied: 'Nusxalandi',
      socialsLabel: 'Messenjer va ijtimoiy tarmoqlar',
      domainLabel: 'Rasmiy domen',
    },
  },

  en: {
    metaTitle: 'Enver Invest — Construction and installation',
    nav: {
      menu: 'Menu',
      home: 'Home',
      projects: 'Projects',
      services: 'Services',
      company: 'Company',
      calculator: 'Estimator',
      contacts: 'Contacts',
      cta: 'Contact us',
    },
    hero: {
      eyebrow: 'Construction and installation',
      titleLine1: 'From foundation',
      titleLine2: 'to handover',
      subtitle: 'Follow a building from the first drawing to the final handover with Enver Invest.',
      primaryCta: 'View projects',
      secondaryCta: 'Estimate costs',
      scrollHint: 'Scroll down',
      process: 'Construction process',
      mode3d: '3D Model',
      modeVideo: 'Video',
      stages: [
        {
          label: 'Design',
          title: 'The first sketch',
          text: 'We start with the people who will use your building. We survey the site, draw up floor plans and agree on a budget and schedule.'
        },
        {
          label: 'Foundation',
          title: 'Solid ground',
          text: 'Soil conditions and structural loads guide the foundation design. We inspect the reinforcement and formwork before pouring concrete.'
        },
        {
          label: 'Structure',
          title: 'Floor by floor',
          text: 'We cast the columns and slabs in sequence, checking dimensions and concrete strength on every floor.'
        },
        {
          label: 'Façade',
          title: 'Taking shape',
          text: 'We insulate the façade and install the glazing while our interior crews connect power, water and ventilation.'
        },
        {
          label: 'Handover',
          title: 'Keys in hand',
          text: 'We test the systems, landscape the grounds and walk you through the finished building before handing over the documents and keys.'
        }
      ],
      ai: {
        badge: 'ENVER AI · Smart Concierge',
        title: 'AI Construction Assistant',
        welcome: 'Hello! Ask me about construction timelines, our Shaffof Qurilish AAA rating, ISO certificates, or preliminary cost estimates.',
        placeholder: 'Ask about timeline, cost, or ISO...',
        send: 'Ask',
        prompts: [
          { label: 'Build timeline', query: 'How long does construction take?' },
          { label: 'AAA & ISO 9001/14001/45001', query: 'What certificates and rating do you have?' },
          { label: 'Cost estimate', query: 'How much does a project cost?' },
        ],
        replies: {
          timeline: 'Timelines depend on floor area and storeys: industrial facilities take 4–9 months, residential and business complexes 10–20 months under a binding schedule.',
          certs: 'Enver Invest LLC (TIN 312039275) holds the top "AAA" reliability rating in Shaffof Qurilish alongside ISO 9001:2015, ISO 14001:2015, and ISO 45001:2018 certifications.',
          cost: 'Use the interactive Cost Calculator below to choose building type, structural class, and area (500–25,000 m²) for an instant draft estimate.',
          contact: `Call +998 93 221 55 11, message Telegram (${company.telegramHandle}), or visit Instagram (${company.instagramHandle}). Domain: enverinvest.uz.`,
          fallback: `We deliver full-cycle construction works to SHNK standards. Use our cost estimator below or contact ${company.telegramHandle} on Telegram for a drawing-based quote.`,
        },
        ctaCalculator: 'Open calculator',
        ctaContact: 'Contact us',
      },
    },
    about: {
      name: 'Enver Invest LLC',
      description: 'We start with your drawings and site conditions. Together we agree on the work, materials and installation schedule.',
      region: 'Registered region',
      location: 'Narpay district, Samarkand region',
      tin: 'TIN',
      director: 'Director',
      date: 'Registration date',
      code: 'Activity code',
      ratingBadge: {
        code: 'AAA',
        org: 'SHAFFOF QURILISH',
        title: 'Highest Reliability Category',
        desc: 'Top-tier verified rating for transparency, financial stability, and construction quality in the national contractor registry.',
      },
      isoTitle: 'International ISO Certifications',
      isoItems: [
        {
          code: 'ISO 9001:2015',
          year: 'QMS',
          title: 'Quality Management System',
          scope: 'Stage-by-stage QA/QC supervision, incoming lab testing of B25–B40 concrete and rebar.',
          status: 'Active',
        },
        {
          code: 'ISO 14001:2015',
          year: 'EMS',
          title: 'Environmental Management',
          scope: 'Construction waste reduction, dust and noise mitigation, and resource efficiency.',
          status: 'Active',
        },
        {
          code: 'ISO 45001:2018',
          year: 'OH&S',
          title: 'Occupational Health & Safety',
          scope: 'Strict working-at-height HSE standards, personnel insurance, and daily site briefings.',
          status: 'Active',
        },
      ],
    },
    services: {
      headline: 'What are you building?',
      action: 'Discuss this work',
      rows: [
        {
          title: 'Site and foundations',
          desc: 'Review the drawings to plan excavation, foundation type and materials.',
          image: './images/hero-excavator.jpg'
        },
        {
          title: 'Concrete frames',
          desc: 'Calculate the formwork, reinforcement and concrete for columns, walls and slabs.',
          image: './images/project-residence.jpg'
        },
        {
          title: 'Steel structures',
          desc: 'Plan the assembly sequence for supports, beams and roof structures.',
          image: './images/steel-frame.jpg'
        },
        {
          title: 'Façade and finishes',
          desc: 'Choose glazing, cladding and finishes to match the building’s purpose and budget.',
          image: './images/modern-facade.jpg'
        }
      ]
    },
    projects: {
      sample: 'Example',
      eyebrow: 'Projects',
      headline: 'Building types',
      subtitle: 'Compare floor areas, storeys and construction stages. These illustrative examples do not represent completed Enver Invest contracts.',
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
    calculator: {
      eyebrow: 'Cost calculator',
      headline: 'Estimate your build',
      subtitle: 'Select the building type and floor area to estimate cost and duration using example rates.',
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
      disclaimer: 'For planning only. Final costs and timing depend on the project drawings.',
      applyBtn: 'Add estimate to message',
    },
    faq: {
      headline: 'Common questions',
      items: [
        {
          id: 'q1',
          q: 'What do I need for an estimate?',
          a: 'Tell us the location, area and number of floors. Include drawings if available.'
        },
        {
          id: 'q2',
          q: 'How is the timeline set?',
          a: 'The schedule depends on the scope, material deliveries and site readiness.'
        },
        {
          id: 'q3',
          q: 'Can we discuss sites in other regions?',
          a: 'Call with the district and scope of work so we can check availability.'
        },
        {
          id: 'q4',
          q: 'How can I get in touch?',
          a: 'Use the number below to call or prepare a text message about your project.'
        }
      ]
    },
    contact: {
      headline: 'Tell us about your project',
      subtitle: 'Call us or prepare a message with your project details to send from your phone.',
      formName: 'Name or company',
      formPhone: 'Phone',
      formNote: 'Project details',
      formNotePh: 'Location, floor area and work required',
      prepare: 'Prepare message',
      sms: 'Open SMS',
      instructions: 'Copy the message or review and send it in your SMS app.',
      copy: 'Copy',
      copied: 'Copied',
      socialsLabel: 'Social & Messaging',
      domainLabel: 'Official Domain',
    },
  },
};
