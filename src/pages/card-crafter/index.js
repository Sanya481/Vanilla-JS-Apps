import formatCardNumber from './utils';
import './styles/main.scss';
import '@scss/main.scss';

// 🎵 СИНТЕЗАТОР ЗВУКА (Web Audio API)
// Генерирует короткий цифровой тон без внешних файлов
const playCyberSound = () => {
  // Создаём аудио-контекст (совместимость с Safari)
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  // Настройка осциллятора (тип волны "sine" даёт мягкий электронный звук)
  osc.type = 'sine';
  osc.frequency.setValueAtTime(880, ctx.currentTime); // Старт на высокой частоте
  osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.15); // Плавное падение

  // Настройка громкости (чтобы звук не был резким)
  gain.gain.setValueAtTime(0.1, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

  // Соединяем узлы: Осциллятор -> Громкость -> Выход
  osc.connect(gain);
  gain.connect(ctx.destination);

  // Запускаем и останавливаем через 150мс
  osc.start();
  osc.stop(ctx.currentTime + 0.15);
};

// цвета для корпораций
const corpColors = {
  arasaka: {
    primary: '#FF2A6D',
    secondary: '#00FF9D',
    qrStyle:
      'linear-gradient(45deg, #000 25%, #00FF9D 25%, #00FF9D 50%, #000 50%, #000 75%, #00FF9D 75%)',
  },
  militech: {
    primary: '#05D9FE',
    secondary: '#FFEE00',
    qrStyle:
      'repeating-linear-gradient(45deg, #05D9FE, #05D9FE 5px, #000 5px, #000 10px)',
  },
  kangtao: {
    primary: '#FF00FF',
    secondary: '#00FF9D',
    qrStyle: 'radial-gradient(circle, #FF00FF 0%, #000 50%, #FF00FF 100%)',
  },
};

if (document.querySelector('[data-cyber-card-app]')) {
  const cyberCardApp = document.querySelector('[data-cyber-card-app]');

  // Получаем элементы один раз
  const elements = {
    cyberForm: cyberCardApp.querySelector('[data-cyber-card-form]'),
    nameInput: cyberCardApp.querySelector('[data-cyber-card-name]'),
    nameDisplay: cyberCardApp.querySelector('[data-cyber-visual-name]'),
    numberInput: cyberCardApp.querySelector('[data-cyber-card-number]'),
    numberDisplay: cyberCardApp.querySelector('[data-cyber-visual-number]'),
    corpSelect: cyberCardApp.querySelector('[data-cyber-card-corp]'),
    corpDisplay: cyberCardApp.querySelector('[data-cyber-visual-corp]'),
    colorSelect: cyberCardApp.querySelector('[data-cyber-card-color]'),
    visualCard: cyberCardApp.querySelector('[data-cyber-visual-card]'),
    qrCode: cyberCardApp.querySelector('[data-cyber-card-qr-code]'),
    qrScanline: cyberCardApp.querySelector('[data-cyber-card-qr-scanline]'),
  };

  // Обработчики событий
  const handlers = {
    handleInput: (evt) => {
      const target = evt.target;
      const value = evt.target.value?.trim();

      if (target === elements.nameInput) {
        elements.nameDisplay.textContent =
          value.toUpperCase() || elements.nameInput.placeholder;
      } else if (target === elements.numberInput) {
        elements.numberDisplay.textContent =
          formatCardNumber(value) || elements.numberInput.placeholder;
      }
    },

    handleChange: (evt) => {
      if (evt.target === elements.corpSelect) {
        const corp = evt.target.value;
        elements.corpDisplay.textContent = corp.toUpperCase();

        // Устанавливаем уникальный стиль штрихкода для каждой корпорации
        elements.qrCode.style.background = corpColors[corp].qrStyle;
        elements.qrCode.style.backgroundSize = '10px 10px';

        // Обновляем цвет сканера
        elements.qrScanline.style.background = corpColors[corp].secondary;

        // 🎵 ВОСПРОИЗВОДИМ ЗВУК ПРИ СМЕНЕ КОРПОРАЦИИ
        playCyberSound();

        // Глитч-эффект
        elements.visualCard.style.animation = 'glitch 0.5s linear';
        setTimeout(() => (elements.visualCard.style.animation = ''), 500);
      } else if (evt.target === elements.colorSelect) {
        elements.visualCard.style.background = evt.target.value;
      }
    },

    handleFocusBlur: (evt) => {
      const isFocus = evt.type === 'focus';
      const wrapper = evt.target.closest('[data-glitch]');

      if (wrapper) {
        wrapper.classList.toggle('cyber-input--focused', isFocus);
        elements.visualCard.classList.toggle('active-input', isFocus);
      }
    },
  };

  elements.cyberForm.addEventListener('input', handlers.handleInput);
  elements.cyberForm.addEventListener('change', handlers.handleChange);
  elements.cyberForm.addEventListener('focus', handlers.handleFocusBlur, true);
  elements.cyberForm.addEventListener('blur', handlers.handleFocusBlur, true);
}
