export type Locale = 'en' | 'ru';

const translations = {
  en: {
    // Header & Nav
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.technology': 'Technology',
    'nav.contacts': 'Contacts',
    
    // Hero Section
    'hero.title': 'Precision Engineering for Tomorrow',
    'hero.subtitle': 'Advanced manufacturing solutions with AI-powered optimization',
    'hero.cta': 'Start Project',
    'hero.explore': 'Explore Solutions',
    
    // USP Section
    'usp.title': 'Why Choose Us',
    'usp.quality': 'Premium Quality',
    'usp.quality.desc': 'ISO certified manufacturing with zero-defect processes',
    'usp.speed': 'Lightning Fast',
    'usp.speed.desc': '48-hour turnaround for prototypes and custom orders',
    'usp.cost': 'Smart Pricing',
    'usp.cost.desc': 'AI-optimized costs with transparent quote calculator',
    'usp.support': 'Expert Support',
    'usp.support.desc': '24/7 technical team ready to solve your challenges',
    
    // Projects Page
    'projects.title': 'Featured Projects',
    'projects.subtitle': 'Showcase of recent engineering solutions',
    
    'project.case1.title': 'Aerospace Components',
    'project.case1.desc': 'High-precision CNC machining for satellite components',
    'project.case2.title': 'Medical Devices',
    'project.case2.desc': 'Biocompatible materials processing and assembly',
    
    'project.view': 'View Details',
    'project.specs': 'Specifications',
    'project.materials': 'Materials',
    'project.timeline': 'Timeline',
    'project.gallery': 'Gallery',
    
    // Calculator
    'calc.title': 'Cost Calculator',
    'calc.volume': 'Production Volume',
    'calc.complexity': 'Complexity Level',
    'calc.material': 'Material',
    'calc.complexity.low': 'Low',
    'calc.complexity.medium': 'Medium',
    'calc.complexity.high': 'High',
    'calc.material.steel': 'Steel',
    'calc.material.aluminum': 'Aluminum',
    'calc.material.titanium': 'Titanium',
    'calc.calculate': 'Calculate Cost',
    'calc.total': 'Estimated Total',
    'calc.pay': 'Pay Now',
    'calc.delivery': 'Calculate Delivery',
    'calc.days': 'days',
    'calc.shipping': 'Shipping Cost',
    
    // Comments
    'comments.title': 'Leave a Comment',
    'comments.name': 'Your Name',
    'comments.email': 'Email',
    'comments.message': 'Message',
    'comments.submit': 'Submit',
    'comments.success': 'Thank you! Your message has been sent.',
    
    // Technology Section
    'tech.title': 'Technology & Innovation',
    'tech.patents': 'Patents & IP',
    'tech.publications': 'Publications',
    'tech.skolkovo': 'Skolkovo Resident',
    
    // Footer
    'footer.year': '2024',
    'footer.rights': 'All rights reserved',
    'footer.contact': 'Contact',
    
    // Modal
    'modal.paymentTitle': 'Payment Details',
    'modal.processing': 'Processing...',
    'modal.close': 'Close',
  },
  ru: {
    // Header & Nav
    'nav.home': 'Главная',
    'nav.projects': 'Проекты',
    'nav.technology': 'Технология',
    'nav.contacts': 'Контакты',
    
    // Hero Section
    'hero.title': 'Прецизионная инженерия будущего',
    'hero.subtitle': 'Передовые производственные решения с ИИ-оптимизацией',
    'hero.cta': 'Начать проект',
    'hero.explore': 'Исследовать',
    
    // USP Section
    'usp.title': 'Почему выбирают нас',
    'usp.quality': 'Премиум качество',
    'usp.quality.desc': 'Сертифицированное производство ISO с безошибочными процессами',
    'usp.speed': 'Молниеносно',
    'usp.speed.desc': 'Прототипы за 48 часов и пользовательские заказы',
    'usp.cost': 'Умное ценообразование',
    'usp.cost.desc': 'ИИ-оптимизированные цены с прозрачным калькулятором',
    'usp.support': 'Экспертная поддержка',
    'usp.support.desc': 'Круглосуточная техническая команда, решающая ваши задачи',
    
    // Projects Page
    'projects.title': 'Избранные проекты',
    'projects.subtitle': 'Примеры недавних инженерных решений',
    
    'project.case1.title': 'Компоненты для аэрокосмоса',
    'project.case1.desc': 'Высокоточная обработка на ЧПУ для компонентов спутников',
    'project.case2.title': 'Медицинские устройства',
    'project.case2.desc': 'Обработка биосовместимых материалов и сборка',
    
    'project.view': 'Подробнее',
    'project.specs': 'Спецификации',
    'project.materials': 'Материалы',
    'project.timeline': 'График',
    'project.gallery': 'Галерея',
    
    // Calculator
    'calc.title': 'Калькулятор стоимости',
    'calc.volume': 'Объем производства',
    'calc.complexity': 'Уровень сложности',
    'calc.material': 'Материал',
    'calc.complexity.low': 'Низкий',
    'calc.complexity.medium': 'Средний',
    'calc.complexity.high': 'Высокий',
    'calc.material.steel': 'Сталь',
    'calc.material.aluminum': 'Алюминий',
    'calc.material.titanium': 'Титан',
    'calc.calculate': 'Рассчитать стоимость',
    'calc.total': 'Примерная сумма',
    'calc.pay': 'Оплатить',
    'calc.delivery': 'Рассчитать доставку',
    'calc.days': 'дней',
    'calc.shipping': 'Стоимость доставки',
    
    // Comments
    'comments.title': 'Оставить комментарий',
    'comments.name': 'Ваше имя',
    'comments.email': 'Email',
    'comments.message': 'Сообщение',
    'comments.submit': 'Отправить',
    'comments.success': 'Спасибо! Ваше сообщение отправлено.',
    
    // Technology Section
    'tech.title': 'Технология и инновации',
    'tech.patents': 'Патенты и ИС',
    'tech.publications': 'Публикации',
    'tech.skolkovo': 'Резидент Сколково',
    
    // Footer
    'footer.year': '2024',
    'footer.rights': 'Все права защищены',
    'footer.contact': 'Контакты',
    
    // Modal
    'modal.paymentTitle': 'Детали платежа',
    'modal.processing': 'Обработка...',
    'modal.close': 'Закрыть',
  },
};

export function t(key: string, locale: Locale): string {
  const keys = key.split('.');
  let value: unknown = translations[locale];
  
  for (const k of keys) {
    if (typeof value === 'object' && value !== null && k in value) {
      value = (value as Record<string, unknown>)[k];
    } else {
      value = undefined;
    }
  }
  
  return (typeof value === 'string' ? value : key);
}

export function getTranslations(locale: Locale) {
  return (key: string) => t(key, locale);
}
