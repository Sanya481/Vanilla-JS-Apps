import showResultsPopup from './components/results-popup';
import { validateEmail, validateNameField } from './components/validate-field';
import { DOM, state } from './constants';
import './styles/main.scss';
import '@scss/main.scss';

if (document.querySelector('[data-game-survey]')) {
  const gameFieldRating = document.querySelector('[data-game-field-rating]');

  const surveyFormSection = document.querySelectorAll(
    '[data-survey-form-section]',
  );

  const totalSteps = surveyFormSection.length - 1;

  /**
   * Обновление состояния прогресс бара и текста
   */
  function updateProgress() {
    state.progress = (state.currentStep / totalSteps) * 100;
    DOM.surveyProgressBar.style.width = `${state.progress}%`;
    DOM.surveyProgressText.textContent = `${state.progress}% завершено`;
  }

  const handleInputChange = (evt) => {
    if (evt.target.dataset.validate === 'name') {
      validateNameField(evt.target);
    }

    if (evt.target.dataset.validate === 'email') {
      validateEmail(evt.target);
    }
  };

  // Шаг назад
  const prevStep = (step) => {
    state.currentStep--;

    step.previousElementSibling.classList.add('survey-form__section--active');
    step.classList.remove('survey-form__section--active');

    updateProgress();
  };

  // Шаг вперёд
  const nextStep = (step) => {
    if (step.querySelector('[data-validate="name"]')) {
      const nameField = step.querySelector('[data-validate="name"]');
      if (!validateNameField(nameField)) return;
    }

    if (step.querySelector('[data-validate="email"]')) {
      const mailField = step.querySelector('[data-validate="email"]');
      if (!validateEmail(mailField)) return;
    }

    state.currentStep++;

    step.classList.remove('survey-form__section--active');
    const nextSection = step.nextElementSibling;
    if (nextSection) {
      nextSection.classList.add('survey-form__section--active');
    }

    updateProgress();
  };

  const onClickMove = (evt) => {
    const prevBtn = evt.target.closest('.survey-form__prev');
    const nextBtn = evt.target.closest('.survey-form__next');
    if (!prevBtn && !nextBtn) return;

    const surveyFormSection = evt.target.closest('[data-survey-form-section]');
    if (!surveyFormSection) return;

    if (nextBtn && state.currentStep < totalSteps) {
      nextStep(surveyFormSection);
    }

    if (prevBtn && state.currentStep > 0) {
      prevStep(surveyFormSection, prevBtn);
    }
  };

  const onChangeRange = (evt) => {
    DOM.levelValue.textContent = evt.target.value;
  };

  const onSubmitForm = (evt) => {
    evt.preventDefault();
    // 1. Собираем данные
    const formData = new FormData(evt.target);

    // Удаляем старые значения (если были)
    // formData.delete('skills')

    const skills = formData.getAll('skills'); // ['sport', 'music'] (если выбраны оба)

    // Преобразуем в объект (для проверки)
    const data = {
      ...Object.fromEntries(formData.entries()),
      skills: skills.length > 0 ? skills : null, // Добавляем массив вручную
    };

    // Далее можно отправить данные на сервер
    // или показать в попапе:
    showResultsPopup(data);
  };

  DOM.gameSurvey.addEventListener('click', onClickMove);
  DOM.gameSurvey.addEventListener('change', handleInputChange);
  gameFieldRating.addEventListener('input', onChangeRange);
  DOM.gameSurvey.addEventListener('submit', onSubmitForm);
}
