# Описание модуля routes

Стандартная система роутов svelteKit

## Структура модуля

    └── 📁 routes
        ├── 📁 (auth)
        │   ├── 📁 login
        │   ├── 📁 register
        │   └── 📄 +layout.svelte // auth|register layout
        ├── 📁 library
        │   ├── 📁 fine-arts
        │   ├── 📁 literature
        │   └── 📁 music
        ├── 📁 user
        │   └── 📁 [id]
        ├── 📄 +layout.svelte // global layout
        └── 📄 +page.svelte
