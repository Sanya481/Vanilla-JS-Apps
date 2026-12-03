/**
 * Получает значение куки по имени через Cookie Store API.
 * @param {string} name - Имя куки
 * @returns {Promise<string | undefined>} Значение куки или undefined
 */
export const getCookie = async (name) => {
  try {
    const cookie = await cookieStore.get(name);
    return cookie ? cookie.value : undefined;
  } catch (error) {
    console.warn('Cookie Store API недоступен или произошла ошибка:', error);
    return undefined;
  }
};

/**
 * Устанавливает куку через Cookie Store API.
 * @param {string} name - Имя куки
 * @param {string} value - Значение куки
 * @param {number} days - Срок жизни в днях (по умолчанию 30)
 */
export const setCookie = async (name, value, days = 30) => {
  try {
    const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000);

    await cookieStore.set({
      name,
      value,
      expires,
      path: '/',
      // secure: true, // если HTTPS
      // sameSite: 'Lax',
    });
  } catch (error) {
    console.error('Не удалось установить куку:', error);
  }
};

/**
 * Удаляет куку через Cookie Store API.
 * @param {string} name - Имя куки
 */
export const removeCookie = async (name) => {
  try {
    await cookieStore.delete(name);
  } catch (error) {
    console.error('Не удалось удалить куку:', error);
  }
};

/**
 * Получает ВСЕ куки как объект (аналог старого getCookie без аргументов).
 * Полезно, если где-то использовался старый метод для получения всех кук.
 * @returns {Promise<Object>} Объект со всеми куками
 */
export const getAllCookies = async () => {
  try {
    const cookies = await cookieStore.getAll();
    return cookies.reduce((acc, cookie) => {
      acc[cookie.name] = cookie.value;
      return acc;
    }, {});
  } catch (error) {
    console.warn('Не удалось получить все куки:', error);
    return {};
  }
};
