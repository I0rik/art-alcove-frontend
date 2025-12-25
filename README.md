# Описание фронтенда Art Alcove

## Структура

Написано на SVelte Kit.

    📁 frontend
    ├── 📁 messages \\ i18n локализации
    └── 📁 src
        ├── 📁 domain       \\ доменные модели данных
        ├── 📁 lib          \\ стандартная для sveltekit директория для библиотек
        ├── 📁 providers    \\ провайдеры данных по типам источника
        ├── 📁 repositories \\ репозитории данных. Реализуют хранилища данных
        ├── 📁 routes       \\ роутеры приложения
        └── 📁 ui           \\ переиспользуемые компоненты

Подробнее о модуле:

- [domain](/src/domain/README.md)
- [lib](/src/lib/README.md)
- [providers](/src/providers/README.md)
- [repositories](/src/repositories/README.md)
- [routes](/src/routes/README.md)
- [ui](/src/ui/README.md)

## О стеке

Проект написан на svelte kit с typescript типизацией. Автогенерации api нет (по крайней мере пока что).
В качестве менеджера асинхронных обращений используется Svelte query.
Общение с сервером axios REST.

## Основные команды

Запуск dev сервера. **В данный момент бэкенд поднимается только локально**

```bash
npm dev
```

Превью проекта

```bash
npm preview
```
