/**
 * @description Модуль для работы с API книжного магазина
 */
import { booksData } from '../books-data';

/**
 * Асинхронно загружает список книг с сервера
 * @returns {Promise<Array<Book>>} Промис с массивом книг
 * @throws {Error} Ошибка загрузки данных
 */
const fetchBooks = async () => {
  try {
    // Имитируем асинхронную загрузку для совместимости со старым кодом
    return await Promise.resolve(booksData);
  } catch (error) {
    console.error('Failed to fetch books:', error);
    throw error;
  }
};

export default fetchBooks;
