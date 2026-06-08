import { motion } from "framer-motion";
import { usePortfolio } from "@/hooks/use-portfolio";
import { ArrowRight, Sparkles, GripVertical } from "lucide-react";
import { useState, useRef, useEffect } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
const PORTFOLIO_ITEMS_DEMO = [
  {
    id: "apparel",
    categoryName: "Одежда и аксессуары",
    items: [
      { title: "Рюкзак", image: "https://i.ibb.co/WvDwxCVS/1.png" },
      { title: "Худи", image: "https://i.ibb.co/v44xrtsR/2.png" },
    ],
  },
  {
    id: "home",
    categoryName: "Товары для дома",
    items: [
      { title: "Наволочка", image: "https://i.ibb.co/HLtfSpPW/1.png" },
      { title: "Светильник", image: "https://i.ibb.co/mCxv7Rkg/2.png" },
      { title: "Сушилка", image: "https://i.ibb.co/3Y0hkxCq/3.png" },
    ],
  },
  {
    id: "auto",
    categoryName: "Автотовары",
    items: [
      { title: "Зимняя шина", image: "https://i.ibb.co/jkWMGTY4/1.png" },
      { title: "Свечи зажигания", image: "https://i.ibb.co/h1y2xyhD/2.png" },
    ],
  },
];

const BENEFITS = [
  {
    stat: "+150%",
    title: "Внимание к товару",
    description:
      "Сочный и выверенный дизайн выделяет ваш продукт среди сотен конкурентов в поисковой выдаче.",
  },
  {
    stat: "В 3 раза",
    title: "Больше заказов",
    description:
      "Грамотная инфографика снимает все вопросы и сомнения покупателя еще до чтения скучного описания.",
  },
  {
    stat: "1 клик",
    title: "До покупки",
    description:
      "Максимально сокращаем путь клиента от просмотра до оплаты за счет понятных смысловых акцентов",
  },
];

const SERVICES = [
  { title: "Главная обложка товара", price: "от 4690 тг" },
  { title: "Дополнительные слайды в карточке", price: "от 2000 тг/шт" },
  { title: "Генерация с ИИ (Нейрофотосессия)", price: "от 1600 тг" },
  { title: "Motion-дизайн (Анимация карточек)", price: "от 6700 тг" },
];

const PROMOS = [
  "Скидка до 30% на оптовые партии карточек",
  "Спецпредложение 3+1: при заказе трех слайдов, четвертый идет в подарок!",
];

const WORKFLOW_STEPS = [
  { num: 1, title: "Обговариваем ТЗ и сроки" },
  { num: 2, title: "Предоплата 50%" },
  { num: 3, title: "Согласование обложки" },
  { num: 4, title: "Вношу правки (включены)" },
  { num: 5, title: "Оставшиеся 50% оплаты" },
  { num: 6, title: "Сдача файлов (png/jpeg)" },
];

export function HeroSection() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (event) => {
    if (!isDragging || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const x = event.touches ? event.touches[0].clientX : event.clientX;

    let position = ((x - containerRect.left) / containerRect.width) * 100;
    position = Math.min(Math.max(position, 0), 100);
    setSliderPosition(position);
  };

  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleMove, { passive: false });
      window.addEventListener("touchend", handleMouseUp);
    } else {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("touchmove", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section
      id="hero"
      className="px-6 py-24 md:py-32 bg-white flex items-center min-h-[80vh]"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* Левая колонка: Текст и кнопки */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8"
          >
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium text-blue-900">
              Дизайн, который продает за вас
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-foreground mb-6 leading-tight"
          >
            Превращаем обычные товары в <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2AABEE] to-purple-600">
              хиты продаж
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl leading-relaxed"
          >
            Ваш товар может быть идеальным, но без цепляющего визуала он
            затеряется в поиске. Я создаю сочную инфографику для маркетплейсов,
            которая пробивает баннерную слепоту и кратно увеличивает ваши
            заказы.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto"
          >
            <a
              href="#work"
              className="w-full sm:w-auto px-8 py-4 bg-[#2AABEE] text-white font-bold rounded-lg hover:bg-[#229ce1] active:scale-95 transition-all shadow-sm hover:shadow-md text-center"
            >
              Смотреть работы
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto px-8 py-4 bg-white text-foreground font-bold rounded-lg border border-[#e5e5e5] hover:border-gray-300 hover:bg-gray-50 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              Узнать стоимость
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Правая колонка: ИНТЕРАКТИВНЫЙ СЛАЙДЕР ДО/ПОСЛЕ */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="relative w-full max-w-md mx-auto aspect-[3/4] bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100 select-none touch-none"
          ref={containerRef}
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
        >
          {/* ========================================== */}
          {/* 1. ФОТО "ДО" (Черновик, белый фон)         */}
          {/* ========================================== */}
          <img
            src="https://i.ibb.co.com/RTpLBSPp/c.jpg"
            alt="Исходник ДО"
            // Заменили object-contain на object-cover
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          {/* ========================================== */}
          {/* 2. ФОТО "ПОСЛЕ" (Готовый дизайн с эффектами) */}
          {/* ========================================== */}
          <div
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{
              clipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)`,
            }}
          >
            <img
              src="https://i.ibb.co/bqdbvMG/image.png"
              alt="Дизайн ПОСЛЕ"
              // Заменили object-contain на object-cover
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
          </div>

          {/* Линия ползунка */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.3)] z-10"
            style={{
              left: `${sliderPosition}%`,
              transform: "translateX(-50%)",
            }}
          >
            {/* Круглая ручка (Handle) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-200 hover:scale-110 transition-transform">
              <GripVertical className="w-5 h-5 text-gray-500" />
            </div>
          </div>

          {/* Плашки с текстом */}
          <div
            className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-md shadow-sm pointer-events-none transition-opacity duration-200"
            style={{ opacity: sliderPosition < 15 ? 0 : 1 }}
          >
            <span className="text-xs md:text-sm font-bold text-gray-600 uppercase tracking-widest">
              до
            </span>
          </div>

          <div
            className="absolute bottom-6 right-6 bg-[#2AABEE] shadow-lg shadow-blue-500/30 px-3 py-1.5 rounded-md pointer-events-none transition-opacity duration-200"
            style={{ opacity: sliderPosition > 85 ? 0 : 1 }}
          >
            <span className="text-xs md:text-sm font-bold text-white uppercase tracking-widest">
              после
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function BenefitsSection() {
  return (
    <section id="benefits" className="px-6 py-20 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-display font-bold text-center mb-16 text-foreground"
        >
          ПОЧЕМУ ЭТО РАБОТАЕТ
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-8 bg-white rounded-lg border border-[#e5e5e5] shadow-sm hover:shadow-md transition-shadow"
              data-testid={`benefit-card-${index + 1}`}
            >
              <div className="text-5xl md:text-6xl font-display font-bold text-[#2AABEE] mb-4">
                {benefit.stat}
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="px-6 py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16 text-foreground">
          ПОСЛЕДНИЕ РАБОТЫ
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PORTFOLIO_ITEMS_DEMO.map((block) => (
            <div key={block.id} className="relative group">
              <Carousel className="w-full">
                <CarouselContent>
                  {block.items.map((item, idx) => (
                    <CarouselItem key={idx}>
                      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gray-100 shadow-lg">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none z-10" />
                        <div className="absolute bottom-0 left-0 p-6 w-full pointer-events-none z-20">
                          <span className="inline-block bg-[#B2AC88] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2 shadow-sm">
                            {block.categoryName}
                          </span>
                          <h3 className="text-xl font-bold text-white leading-tight drop-shadow-md">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>

                <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-30 bg-white/50 hover:bg-white text-black border-none" />
                <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-30 bg-white/50 hover:bg-white text-black border-none" />
              </Carousel>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="px-6 py-20 bg-[#f5f5f5] scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-display font-bold text-center mb-16 text-foreground"
        >
          УСЛУГИ И ЦЕНЫ
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Services List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            {SERVICES.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 border border-[#e5e5e5] hover:shadow-md transition-shadow"
                data-testid={`service-item-${index + 1}`}
              >
                <div className="flex justify-between items-start gap-4">
                  <h3 className="text-foreground font-medium flex-1">
                    {service.title}
                  </h3>
                  <span className="text-[#2AABEE] font-bold whitespace-nowrap">
                    {service.price}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Promotions Block */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            <div className="bg-blue-50 rounded-lg p-8 border border-blue-200">
              <p className="text-sm font-bold text-blue-900 uppercase tracking-widest mb-6">
                Акции и бонусы
              </p>
              <div className="space-y-4">
                {PROMOS.map((promo, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex gap-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                    <p className="text-foreground text-sm leading-relaxed">
                      {promo}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function StepsSection() {
  return (
    <section id="steps" className="px-6 py-20 bg-[#f5f5f5] scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-display font-bold text-center mb-16 text-foreground"
        >
          ЭТАПЫ РАБОТЫ
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WORKFLOW_STEPS.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-[#e5e5e5] rounded-lg p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow"
              data-testid={`step-card-${step.num}`}
            >
              <div className="w-12 h-12 rounded-full bg-[#f0f0f0] flex items-center justify-center font-display font-bold text-lg text-foreground mb-4">
                {step.num}
              </div>
              <p className="text-sm md:text-base font-medium text-foreground leading-snug">
                {step.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="px-6 py-20 scroll-mt-20">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-display font-bold text-center mb-16 text-foreground"
        >
          СВЯЗЬ СО МНОЙ
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-8 w-full max-w-lg"
        >
          {/* Блок с двумя QR-кодами */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 w-full">
            {/* Telegram QR */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-36 h-36 md:w-44 md:h-44 bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-200 p-2">
                <img
                  src="https://i.ibb.co.com/FLqxzMVw/image.jpg"
                  alt="Telegram QR"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xs font-bold text-[#2AABEE] uppercase tracking-wider">
                Telegram
              </span>
            </div>

            {/* WhatsApp QR */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-36 h-36 md:w-44 md:h-44 bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-200 p-2">
                <img
                  src="https://i.ibb.co.com/0RQF0n4P/image.jpg"
                  alt="WhatsApp QR"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xs font-bold text-[#25D366] uppercase tracking-wider">
                WhatsApp
              </span>
            </div>
          </div>

          {/* Текст и Кнопки */}
          <div className="text-center w-full max-w-sm mt-4">
            <p className="text-lg font-medium text-foreground mb-8">
              ОТСКАНИРУЙ, чтобы связаться со мной
            </p>

            <div className="flex flex-col gap-4">
              <a
                href="https://t.me/sell_infograf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full px-6 py-4 bg-[#2AABEE] text-white font-bold rounded-lg hover:bg-[#229ce1] active:scale-95 transition-all shadow-sm hover:shadow-md text-lg"
                data-testid="button-telegram"
              >
                ПЕРЕЙТИ В TELEGRAM
              </a>

              <a
                href="https://wa.me/77066771487"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full px-6 py-4 bg-[#25D366] text-white font-bold rounded-lg hover:bg-[#20b958] active:scale-95 transition-all shadow-sm hover:shadow-md text-lg"
                data-testid="button-whatsapp"
              >
                НАПИСАТЬ В WHATSAPP
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
