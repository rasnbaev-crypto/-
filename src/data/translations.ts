import { CategoryId, Language, PaymentMethod, PriceRangeId, SortOption } from '../types/store';

export interface TranslationDictionary {
  nav: {
    collections: string;
    catalog: string;
    delivery: string;
    returns: string;
    faq: string;
    contact: string;
  };
  header: {
    searchPlaceholder: string;
    searchToggleLabel: string;
    cartLabel: string;
    instagramLabel: string;
    menuLabel: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaWhatsapp: string;
    imageAlt: string;
    featuredProductLabel: string;
    featuredProductPrice: string;
  };
  trustStrip: {
    items: Array<{ title: string; detail: string }>;
  };
  collections: {
    sectionTitle: string;
    sectionSubtitle: string;
    viewAll: string;
    openSection: string;
    selectedLabel: string;
    countLabel: (count: number) => string;
    cards: Array<{
      id: 'men' | 'women' | 'kids';
      title: string;
      subtitle: string;
      sizeRange: string;
      image: string;
      imageAlt: string;
    }>;
  };
  catalog: {
    sectionTitle: string;
    sectionSubtitle: string;
    searchPlaceholder: string;
    clearFilters: string;
    resultsCount: (count: number) => string;
    emptyTitle: string;
    emptySubtitle: string;
    categories: Record<CategoryId, string>;
    sizeLabel: string;
    allSizes: string;
    priceLabel: string;
    priceRanges: Record<PriceRangeId, string>;
    sortLabel: string;
    sortOptions: Record<SortOption, string>;
    card: {
      sizeTitle: string;
      addToCart: string;
      buyOnline: string;
      addedFeedback: string;
      inStock: string;
      currency: string;
    };
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptySubtitle: string;
    browseCatalog: string;
    size: string;
    remove: string;
    subtotal: string;
    deliveryNote: string;
    proceedToOrder: string;
    backToCart: string;
    clearCart: string;
    itemsCount: (count: number) => string;
  };
  checkout: {
    title: string;
    subtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    paymentLabel: string;
    paymentMethods: Record<PaymentMethod, string>;
    commentLabel: string;
    commentPlaceholder: string;
    submitOnline: string;
    submittingLabel: string;
    submitWhatsapp: string;
    requiredError: string;
    phoneError: string;
    orderError: string;
    successTitle: string;
    successSubtitle: string;
    onlineSuccessTitle: string;
    onlineSuccessSubtitle: string;
    orderNumberLabel: string;
    paymentDetailsLabel: string;
    openWhatsappAgain: string;
    sendCopyWhatsapp: string;
    messagePreviewLabel: string;
    startNewOrder: string;
  };
  info: {
    deliveryTitle: string;
    deliveryItems: Array<{ label: string; text: string }>;
    returnsTitle: string;
    returnsItems: Array<{ label: string; text: string }>;
    contactTitle: string;
    contactAddressLabel: string;
    contactPhoneLabel: string;
    contactWhatsappButton: string;
    contactInstagramButton: string;
  };
  faq: {
    title: string;
    subtitle: string;
    items: Array<{ q: string; a: string }>;
  };
  footer: {
    tagline: string;
    rights: string;
    instagramLink: string;
    whatsappLink: string;
    floatingWhatsapp: string;
  };
  whatsappTemplates: {
    greeting: string;
    newOrderHeader: string;
    itemsHeader: string;
    sizeLabel: string;
    qtyLabel: string;
    totalLabel: string;
    customerHeader: string;
    nameLabel: string;
    phoneLabel: string;
    addressLabel: string;
    paymentLabel: string;
    commentLabel: string;
  };
  chatbot: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    welcomeMessage: string;
    inputPlaceholder: string;
    sendLabel: string;
    closeLabel: string;
    thinkingLabel: string;
    errorFallback: string;
    retryLabel: string;
    whatsappHandoff: string;
    quickQuestions: string[];
  };
  productDetail: {
    viewDetailsHint: string;
    detailsSectionTitle: string;
    specsTitle: string;
    sizeChartTitle: string;
    euCol: string;
    cmCol: string;
    photoGalleryTitle: string;
    closeLabel: string;
    photoCounter: (current: number, total: number) => string;
    deliveryGuarantee: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  ky: {
    nav: {
      collections: 'Бөлүмдөр',
      catalog: 'Каталог',
      delivery: 'Жеткирүү',
      returns: 'Кайтаруу',
      faq: 'Суроолор',
      contact: 'Байланыш',
    },
    header: {
      searchPlaceholder: 'Бут кийим издөө...',
      searchToggleLabel: 'Издөө',
      cartLabel: 'Себет',
      instagramLabel: 'Instagram баракчабыз',
      menuLabel: 'Меню',
      closeMenu: 'Менюну жабуу',
    },
    hero: {
      kicker: 'Жаңы коллекция · Бишкектен бүт Кыргызстанга жеткирүү',
      title: 'Ар бир кадамда ыңгайлуулук жана сапат',
      subtitle:
        'Эркектерге, аялдарга, балдарга жана спортко арналган заманбап бут кийимдер. Өлчөмүңүздү тандап, WhatsApp аркылуу оңой буйрутма бериңиз.',
      ctaPrimary: 'Азыр сатып алуу',
      ctaWhatsapp: 'WhatsApp аркылуу жазуу',
      imageAlt: 'Ала-Тоо тоолорунун фонунда IZIM бут кийимдерин кийген кыргыз кыздары',
      featuredProductLabel: 'Тандалган модель · IZIM Apex Stone',
      featuredProductPrice: '6 400 сом',
    },
    trustStrip: {
      items: [
        { title: '1 күндө жеткирүү', detail: 'Бишкек ичинде курьер менен' },
        { title: 'Кийип көрүп алыңыз', detail: 'Төлөөдөн мурун өлчөмдү текшерүү' },
        { title: '14 күн алмаштыруу', detail: 'Өлчөм туура келбесе оңой кайтаруу' },
        { title: 'WhatsApp колдоо', detail: 'Өлчөм тандоого тез кеңеш берүү' },
      ],
    },
    collections: {
      sectionTitle: 'Бут кийим бөлүмдөрү',
      sectionSubtitle: 'Эркектер, аялдар жана балдар үчүн тандалган коллекциялар.',
      viewAll: 'Бүт каталогду көрүү',
      openSection: 'Бөлүмгө өтүү',
      selectedLabel: 'Тандалды',
      countLabel: (count: number) => `${count} модель`,
      cards: [
        {
          id: 'men',
          title: 'Эркектерге',
          subtitle: 'Күнүмдүк булгаары кроссовкалар жана күзгү-кышкы ботинкалар.',
          sizeRange: 'EU 40–45',
          image: '/src/assets/images/cat_men_footwear_1796402142232.jpg',
          imageAlt: 'IZIM эркектер бөлүмү — булгаары бут кийим кийген мырза',
        },
        {
          id: 'women',
          title: 'Аялдарга',
          subtitle: 'Назик түстөгү булгаары кедылар жана карамель замша челси өтүктөр.',
          sizeRange: 'EU 36–40',
          image: '/src/assets/images/cat_women_kyrgyz_1796402143557.jpg',
          imageAlt: 'Кыргыз кыздары IZIM аялдар бут кийим коллекциясында',
        },
        {
          id: 'kids',
          title: 'Балдарга',
          subtitle: 'Оюнга жана мектепке ыңгайлуу кош липучкалуу жеңил кроссовкалар.',
          sizeRange: 'EU 28–34',
          image: '/src/assets/images/cat_kids_footwear_1796402143988.jpg',
          imageAlt: 'Кыргыз балдары IZIM балдар кроссовкасында',
        },
      ],
    },
    catalog: {
      sectionTitle: 'Бут кийим каталогу',
      sectionSubtitle: 'Категория, өлчөм жана баа боюнча өзүңүзгө ылайыктуу моделди тандаңыз.',
      searchPlaceholder: 'Аталышы же материалы боюнча издөө...',
      clearFilters: 'Чыпканы тазалоо',
      resultsCount: (count: number) => `${count} модель табылды`,
      emptyTitle: 'Тандалган чыпка боюнча товар табылган жок',
      emptySubtitle: 'Өлчөмдү, баа чегин же издөө сөзүн өзгөртүп көрүңүз.',
      categories: {
        all: 'Баары',
        men: 'Эркектерге',
        women: 'Аялдарга',
        kids: 'Балдарга',
        sport: 'Спорттук',
      },
      sizeLabel: 'Өлчөмү',
      allSizes: 'Баары',
      priceLabel: 'Баасы',
      priceRanges: {
        all: 'Бардык баалар',
        under_4500: '4 500 сомго чейин',
        '4500_7000': '4 500 – 7 000 сом',
        over_7000: '7 000 сомдон жогору',
      },
      sortLabel: 'Иреттөө',
      sortOptions: {
        featured: 'Сунушталган',
        price_asc: 'Алгач арзандары',
        price_desc: 'Алгач кымбаттары',
      },
      card: {
        sizeTitle: 'Өлчөмүн тандаңыз:',
        addToCart: 'Себетке кошуу',
        buyOnline: 'Онлайн сатып алуу',
        addedFeedback: 'Себетке кошулду',
        inStock: 'Сатууда бар',
        currency: 'сом',
      },
    },
    cart: {
      title: 'Сиздин себет',
      emptyTitle: 'Себетиңиз азырынча бош',
      emptySubtitle: 'Каталогдон жаккан бут кийимдин өлчөмүн тандап, себетке кошуңуз.',
      browseCatalog: 'Каталогго өтүү',
      size: 'Өлчөмү',
      remove: 'Өчүрүү',
      subtotal: 'Жалпы сумма',
      deliveryNote: 'Жеткирүү баасы дарекке жараша менеджер тарабынан такталат.',
      proceedToOrder: 'Онлайн сатып алуу',
      backToCart: 'Себетке кайтуу',
      clearCart: 'Себетти тазалоо',
      itemsCount: (count: number) => `${count} даана`,
    },
    checkout: {
      title: 'Онлайн сатып алуу',
      subtitle: 'Маалыматыңызды толтуруп онлайн буйрутма бериңиз же WhatsApp аркылуу жөнөтүңүз.',
      fullNameLabel: 'Аты-жөнүңүз',
      fullNamePlaceholder: 'Мисалы: Азамат Токтогулов',
      phoneLabel: 'Телефон номериңиз',
      phonePlaceholder: '+996 700 123 456',
      addressLabel: 'Жеткирүү дареги',
      addressPlaceholder: 'Шаар, көчө, үй / батир номери',
      paymentLabel: 'Төлөм ыкмасы',
      paymentMethods: {
        cash: 'Алган учурда накталай',
        qr: 'MBank / Элсом / О!Деньги QR',
        card: 'Банк картасы менен',
      },
      commentLabel: 'Кошумча пикир (милдеттүү эмес)',
      commentPlaceholder: 'Мисалы: 2 өлчөмдү кийип көрүү үчүн алып келиңиз',
      submitOnline: 'Онлайн сатып алуу',
      submittingLabel: 'Буйрутма жөнөтүлүүдө...',
      submitWhatsapp: 'WhatsApp аркылуу буйрутма берүү',
      requiredError: 'Аты-жөнүңүздү, телефонуңузду жана дарегиңизди толтуруңуз.',
      phoneError: 'Телефон номерин туура киргизиңиз (кеминде 9 сан).',
      orderError: 'Буйрутманы жөнөтүүдө ката кетти. Кайра аракет кылыңыз.',
      successTitle: 'Буйрутма билдирүүсү даяр!',
      successSubtitle:
        'Эгер WhatsApp автоматтык түрдө ачылбаса, төмөнкү баскычты басып буйрутманы жөнөтүңүз.',
      onlineSuccessTitle: 'Онлайн буйрутма кабыл алынды!',
      onlineSuccessSubtitle:
        'Менеджер жакында сиз менен байланышып, жеткирүү убактысын тактайт.',
      orderNumberLabel: 'Буйрутма номери',
      paymentDetailsLabel: 'Төлөм ыкмасы',
      openWhatsappAgain: 'WhatsAppты ачуу',
      sendCopyWhatsapp: 'Чекти WhatsAppка жөнөтүү',
      messagePreviewLabel: 'Буйрутманын маалыматы',
      startNewOrder: 'Жаңы буйрутма түзүү',
    },
    info: {
      deliveryTitle: 'Жеткирүү шарттары',
      deliveryItems: [
        {
          label: 'Бишкек шаары боюнча',
          text: 'Буйрутма берген күнү 2–4 сааттын ичинде жеткиребиз. Кийип көрүү мүмкүнчүлүгү бар.',
        },
        {
          label: 'Аймактарга жеткирүү',
          text: 'Ош, Жалал-Абад, Каракол, Нарын, Талас жана Баткенге 1–3 жумушчу күндө почта же такси аркылуу.',
        },
        {
          label: 'Өлчөм тандоо',
          text: 'Күмөн санасаңыз, бут кийимдин 2 өлчөмүн (мисалы 41 жана 42) жеткирүүгө кошо буйрутма кылсаңыз болот.',
        },
      ],
      returnsTitle: 'Кайтаруу жана алмаштыруу',
      returnsItems: [
        {
          label: '14 күн кепилдик',
          text: 'Сатып алган күндөн тартып 14 күндүн ичинде өлчөмүн алмаштырууга же товарды кайтарууга болот.',
        },
        {
          label: 'Товардын абалы',
          text: 'Бут кийим көчөдө кийилбеген, таза жана заводдук кутучасы сакталган болушу шарт.',
        },
        {
          label: 'Тез чечүү',
          text: 'Алмаштыруу үчүн WhatsApp аркылуу чек же буйрутма номерин жөнөтүү жетиштүү.',
        },
      ],
      contactTitle: 'Байланыш маалыматы',
      contactAddressLabel: 'Дүкөндүн дареги',
      contactPhoneLabel: 'Телефон',
      contactWhatsappButton: 'WhatsAppка жазуу',
      contactInstagramButton: 'Instagramга өтүү',
    },
    faq: {
      title: 'Көп берилүүчү суроолор',
      subtitle: 'Өлчөм тандоо, жеткирүү жана төлөм боюнча негизги жооптор.',
      items: [
        {
          q: 'Туура өлчөмдү кантип тандасам болот?',
          a: 'Бут кийимдер стандарттуу европалык өлчөм (EU) боюнча берилген. Эгер эки өлчөмдүн ортосунда болсоңуз, WhatsApp аркылуу таманыңыздын сантиметрин жазсаңыз, так өлчөмдү тандап беребиз.',
        },
        {
          q: 'Жеткирүү учурунда бут кийимди кийип көрүүгө болобу?',
          a: 'Ооба, Бишкек шаары боюнча курьер сизге 15 мүнөт убакыт берет. Кийип көрүп, туура келсе гана төлөм жасайсыз.',
        },
        {
          q: 'Төлөмдү кандай ыкмалар менен кылсам болот?',
          a: 'Бут кийимди колуңузга алгандан кийин накталай, MBank / Элсом / О!Деньги QR аркылуу же банк картасы менен төлөй аласыз.',
        },
        {
          q: 'Өлчөмү туура келбей калса эмне болот?',
          a: 'Товар колдонулбаган жана кутучасы сакталган болсо, 14 күндүн ичинде башка өлчөмгө алмаштырып же акчасын толук кайтарып беребиз.',
        },
      ],
    },
    footer: {
      tagline: 'Кыргызстан боюнча сапаттуу бут кийимдер дүкөнү.',
      rights: 'Бардык укуктар корголгон.',
      instagramLink: 'Instagram',
      whatsappLink: 'WhatsApp чат',
      floatingWhatsapp: 'WhatsApp',
    },
    whatsappTemplates: {
      greeting: 'Саламатсызбы! Бут кийим боюнча суроом бар эле.',
      newOrderHeader: 'ЖАҢЫ БУЙРУТМА — IZIM',
      itemsHeader: 'Товарлар:',
      sizeLabel: 'Өлчөмү',
      qtyLabel: 'Саны',
      totalLabel: 'Жалпы сумма',
      customerHeader: 'Кардардын маалыматы:',
      nameLabel: 'Аты-жөнү',
      phoneLabel: 'Телефон',
      addressLabel: 'Дареги',
      paymentLabel: 'Төлөм ыкмасы',
      commentLabel: 'Пикир',
    },
    chatbot: {
      buttonLabel: 'Онлайн бот',
      title: 'IZIM онлайн-кеңешчи',
      subtitle: 'Өлчөм, баа жана жеткирүү боюнча заматта жооп берет',
      welcomeMessage:
        'Саламатсызбы! Мен IZIM дүкөнүнүн онлайн жардамчысымын. Бут кийимдин өлчөмү, баасы же жеткирүү тууралуу сурооңузду жазыңыз.',
      inputPlaceholder: 'Сурооңузду жазыңыз...',
      sendLabel: 'Жөнөтүү',
      closeLabel: 'Чатты жабуу',
      thinkingLabel: 'Жооп даярдалууда...',
      errorFallback: 'Кечиресиз, жооп алууда ката кетти. Кайра аракет кылып көрүңүз же WhatsAppка жазыңыз.',
      retryLabel: 'Кайра жөнөтүү',
      whatsappHandoff: 'Операторго WhatsApp аркылуу жазуу',
      quickQuestions: [
        'Өлчөмдү кантип тандайм?',
        'Бишкекке жеткирүү канча убакыт?',
        'Спорттук кроссовкалар барбы?',
      ],
    },
    productDetail: {
      viewDetailsHint: 'Сүрөттөр жана толук сүрөттөмө',
      detailsSectionTitle: 'Товар тууралуу толук маалымат',
      specsTitle: 'Мүнөздөмөлөрү',
      sizeChartTitle: 'Өлчөм жадыбалы (тамандын узундугу)',
      euCol: 'Өлчөм (EU)',
      cmCol: 'Таман (см)',
      photoGalleryTitle: 'Деталдуу сүрөттөр',
      closeLabel: 'Жабуу',
      photoCounter: (current: number, total: number) => `${current} / ${total}`,
      deliveryGuarantee: 'Бишкекке 2–4 саатта жеткирүү · 14 күн алмаштыруу · кийип көрүү бар',
    },
  },
  ru: {
    nav: {
      collections: 'Разделы',
      catalog: 'Каталог',
      delivery: 'Доставка',
      returns: 'Возврат',
      faq: 'Вопросы',
      contact: 'Контакты',
    },
    header: {
      searchPlaceholder: 'Поиск обуви...',
      searchToggleLabel: 'Поиск',
      cartLabel: 'Корзина',
      instagramLabel: 'Наш Instagram',
      menuLabel: 'Меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      kicker: 'Новая коллекция · Доставка из Бишкека по всему Кыргызстану',
      title: 'Уверенность и комфорт в каждом шаге',
      subtitle:
        'Современная обувь для мужчин, женщин, детей и спорта. Выберите нужный размер и оформите заказ в один клик через WhatsApp.',
      ctaPrimary: 'Купить сейчас',
      ctaWhatsapp: 'Написать в WhatsApp',
      imageAlt: 'Кыргызские девушки в обуви IZIM на фоне гор Ала-Тоо',
      featuredProductLabel: 'Модель сезона · IZIM Apex Stone',
      featuredProductPrice: '6 400 сом',
    },
    trustStrip: {
      items: [
        { title: 'Доставка за 1 день', detail: 'Курьером по Бишкеку до двери' },
        { title: 'Примерка перед оплатой', detail: 'Убедитесь в размере на месте' },
        { title: 'Обмен 14 дней', detail: 'Лёгкий возврат, если не подошёл размер' },
        { title: 'Помощь в WhatsApp', detail: 'Быстрый подбор размера по стельке' },
      ],
    },
    collections: {
      sectionTitle: 'Основные разделы',
      sectionSubtitle: 'Мужская, женская и детская обувь с примеркой и быстрой доставкой.',
      viewAll: 'Смотреть весь каталог',
      openSection: 'Открыть раздел',
      selectedLabel: 'Выбрано',
      countLabel: (count: number) => `Моделей: ${count}`,
      cards: [
        {
          id: 'men',
          title: 'Мужская обувь',
          subtitle: 'Городские кожаные кроссовки и прочные демисезонные ботинки.',
          sizeRange: 'EU 40–45',
          image: '/src/assets/images/cat_men_footwear_1796402142232.jpg',
          imageAlt: 'Мужская коллекция обуви IZIM',
        },
        {
          id: 'women',
          title: 'Женская обувь',
          subtitle: 'Элегантные кеды из мягкой кожи и замшевые ботинки челси.',
          sizeRange: 'EU 36–40',
          image: '/src/assets/images/cat_women_kyrgyz_1796402143557.jpg',
          imageAlt: 'Кыргызские девушки в женской коллекции обуви IZIM',
        },
        {
          id: 'kids',
          title: 'Детская обувь',
          subtitle: 'Удобные и прочные кроссовки на двойных липучках для активных игр.',
          sizeRange: 'EU 28–34',
          image: '/src/assets/images/cat_kids_footwear_1796402143988.jpg',
          imageAlt: 'Детская коллекция обуви IZIM',
        },
      ],
    },
    catalog: {
      sectionTitle: 'Каталог обуви',
      sectionSubtitle: 'Подберите модель по категории, нужному размеру и бюджету.',
      searchPlaceholder: 'Поиск по названию или материалу...',
      clearFilters: 'Сбросить фильтры',
      resultsCount: (count: number) => `Найдено моделей: ${count}`,
      emptyTitle: 'По выбранным фильтрам ничего не найдено',
      emptySubtitle: 'Попробуйте изменить размер, ценовой диапазон или поисковый запрос.',
      categories: {
        all: 'Все',
        men: 'Мужская обувь',
        women: 'Женская обувь',
        kids: 'Детская обувь',
        sport: 'Спортивная обувь',
      },
      sizeLabel: 'Размер',
      allSizes: 'Все',
      priceLabel: 'Цена',
      priceRanges: {
        all: 'Любая цена',
        under_4500: 'До 4 500 сом',
        '4500_7000': '4 500 – 7 000 сом',
        over_7000: 'От 7 000 сом',
      },
      sortLabel: 'Сортировка',
      sortOptions: {
        featured: 'Популярные',
        price_asc: 'Сначала дешевле',
        price_desc: 'Сначала дороже',
      },
      card: {
        sizeTitle: 'Выберите размер:',
        addToCart: 'Добавить в корзину',
        buyOnline: 'Купить онлайн',
        addedFeedback: 'Добавлено',
        inStock: 'В наличии',
        currency: 'сом',
      },
    },
    cart: {
      title: 'Ваша корзина',
      emptyTitle: 'Корзина пока пуста',
      emptySubtitle: 'Выберите понравившуюся пару и размер в каталоге, чтобы оформить заказ.',
      browseCatalog: 'Перейти в каталог',
      size: 'Размер',
      remove: 'Удалить',
      subtotal: 'Итого',
      deliveryNote: 'Стоимость доставки уточняется менеджером в зависимости от адреса.',
      proceedToOrder: 'Купить онлайн',
      backToCart: 'Назад в корзину',
      clearCart: 'Очистить корзину',
      itemsCount: (count: number) => `${count} шт.`,
    },
    checkout: {
      title: 'Онлайн-покупка',
      subtitle: 'Заполните данные для онлайн-покупки на сайте или отправьте заказ через WhatsApp.',
      fullNameLabel: 'ФИО',
      fullNamePlaceholder: 'Например: Азамат Токтогулов',
      phoneLabel: 'Номер телефона',
      phonePlaceholder: '+996 700 123 456',
      addressLabel: 'Адрес доставки',
      addressPlaceholder: 'Город, улица, номер дома / квартиры',
      paymentLabel: 'Способ оплаты',
      paymentMethods: {
        cash: 'Наличными при получении',
        qr: 'MBank / Элсом / О!Деньги QR',
        card: 'Банковской картой',
      },
      commentLabel: 'Комментарий к заказу (необязательно)',
      commentPlaceholder: 'Например: привезите 2 размера на примерку',
      submitOnline: 'Купить онлайн',
      submittingLabel: 'Оформляем заказ...',
      submitWhatsapp: 'Оформить через WhatsApp',
      requiredError: 'Пожалуйста, укажите ФИО, телефон и адрес доставки.',
      phoneError: 'Введите корректный номер телефона (минимум 9 цифр).',
      orderError: 'Не удалось оформить заказ. Пожалуйста, попробуйте ещё раз.',
      successTitle: 'Заказ сформирован!',
      successSubtitle:
        'Если WhatsApp не открылся автоматически, нажмите кнопку ниже, чтобы отправить заказ.',
      onlineSuccessTitle: 'Онлайн-заказ подтверждён!',
      onlineSuccessSubtitle:
        'Менеджер свяжется с вами в ближайшее время для подтверждения доставки.',
      orderNumberLabel: 'Номер заказа',
      paymentDetailsLabel: 'Способ оплаты',
      openWhatsappAgain: 'Открыть WhatsApp',
      sendCopyWhatsapp: 'Отправить копию в WhatsApp',
      messagePreviewLabel: 'Детали заказа',
      startNewOrder: 'Новый заказ',
    },
    info: {
      deliveryTitle: 'Условия доставки',
      deliveryItems: [
        {
          label: 'По городу Бишкек',
          text: 'Доставляем в день заказа за 2–4 часа. Возможна примерка перед оплатой.',
        },
        {
          label: 'Доставка в регионы',
          text: 'Отправляем в Ош, Джалал-Абад, Каракол, Нарын, Талас и Баткен за 1–3 рабочих дня.',
        },
        {
          label: 'Примерка двух размеров',
          text: 'Если сомневаетесь, укажите в комментарии соседний размер — курьер привезёт обе пары.',
        },
      ],
      returnsTitle: 'Возврат и обмен',
      returnsItems: [
        {
          label: '14 дней на обмен',
          text: 'Вы можете обменять размер или вернуть обувь в течение 14 дней с момента покупки.',
        },
        {
          label: 'Сохранность товара',
          text: 'Обувь должна оставаться новой, без следов носки на улице и в оригинальной коробке.',
        },
        {
          label: 'Быстрое оформление',
          text: 'Напишите нам в WhatsApp с номером заказа или фото чека — мы сразу согласуем обмен.',
        },
      ],
      contactTitle: 'Контакты',
      contactAddressLabel: 'Адрес шоурума',
      contactPhoneLabel: 'Телефон',
      contactWhatsappButton: 'Написать в WhatsApp',
      contactInstagramButton: 'Наш Instagram',
    },
    faq: {
      title: 'Частые вопросы',
      subtitle: 'Ответы о подборе размера, доставке, примерке и оплате.',
      items: [
        {
          q: 'Как правильно подобрать размер?',
          a: 'Все модели указаны в стандартной европейской сетке (EU). Если сомневаетесь между двумя размерами, напишите длину стопы в сантиметрах в WhatsApp — мы точно подскажем.',
        },
        {
          q: 'Можно ли примерить обувь при доставке?',
          a: 'Да, по Бишкеку у вас есть 15 минут на примерку при курьере. Вы оплачиваете заказ только после того, как убедитесь, что обувь идеально сидит.',
        },
        {
          q: 'Какие способы оплаты доступны?',
          a: 'Вы можете оплатить наличными при получении, переводом через MBank / Элсом / О!Деньги QR или банковской картой.',
        },
        {
          q: 'Что делать, если размер не подошёл?',
          a: 'В течение 14 дней мы без лишних вопросов обменяем пару на другой размер или вернём оплату при сохранении товарного вида и коробки.',
        },
      ],
    },
    footer: {
      tagline: 'Современный онлайн-магазин обуви с доставкой по Кыргызстану.',
      rights: 'Все права защищены.',
      instagramLink: 'Instagram',
      whatsappLink: 'Чат в WhatsApp',
      floatingWhatsapp: 'WhatsApp',
    },
    whatsappTemplates: {
      greeting: 'Здравствуйте! У меня есть вопрос по обуви.',
      newOrderHeader: 'НОВЫЙ ЗАКАЗ — IZIM',
      itemsHeader: 'Товары:',
      sizeLabel: 'Размер',
      qtyLabel: 'Кол-во',
      totalLabel: 'Итого',
      customerHeader: 'Данные клиента:',
      nameLabel: 'ФИО',
      phoneLabel: 'Телефон',
      addressLabel: 'Адрес',
      paymentLabel: 'Способ оплаты',
      commentLabel: 'Комментарий',
    },
    chatbot: {
      buttonLabel: 'Онлайн-бот',
      title: 'Онлайн-консультант IZIM',
      subtitle: 'Быстрые ответы по размерам, наличию и доставке',
      welcomeMessage:
        'Здравствуйте! Я онлайн-помощник магазина IZIM. Подскажите, какая пара вас интересует, или задайте вопрос по размерам и доставке.',
      inputPlaceholder: 'Напишите ваш вопрос...',
      sendLabel: 'Отправить',
      closeLabel: 'Закрыть чат',
      thinkingLabel: 'Печатает ответ...',
      errorFallback: 'Не удалось получить ответ. Попробуйте ещё раз или напишите нам в WhatsApp.',
      retryLabel: 'Повторить',
      whatsappHandoff: 'Написать оператору в WhatsApp',
      quickQuestions: [
        'Как подобрать размер?',
        'Сколько идёт доставка по Бишкеку?',
        'Какие кроссовки есть в наличии?',
      ],
    },
    productDetail: {
      viewDetailsHint: 'Фото и полное описание',
      detailsSectionTitle: 'Подробное описание товара',
      specsTitle: 'Характеристики',
      sizeChartTitle: 'Таблица размеров (длина стопы)',
      euCol: 'Размер (EU)',
      cmCol: 'Стопа (см)',
      photoGalleryTitle: 'Фотографии и детали',
      closeLabel: 'Закрыть',
      photoCounter: (current: number, total: number) => `${current} / ${total}`,
      deliveryGuarantee: 'Доставка по Бишкеку за 2–4 часа · Примерка перед оплатой · Обмен 14 дней',
    },
  },
};
