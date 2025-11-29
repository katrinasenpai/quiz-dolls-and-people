# Инструкция по развертыванию на Timeweb Cloud

## 🚀 Быстрый старт (через Git)

Если у вас есть SSH-доступ к серверу Timeweb Cloud:

```bash
# 1. Подключитесь к серверу через SSH
ssh username@your-server-ip

# 2. Перейдите в нужную директорию
cd ~/public_html

# 3. Клонируйте репозиторий
git clone https://github.com/ВАШ_НИКНЕЙМ/НАЗВАНИЕ_РЕПОЗИТОРИЯ.git

# 4. Перейдите в папку проекта
cd НАЗВАНИЕ_РЕПОЗИТОРИЯ

# 5. Установите зависимости и соберите
npm install
npm run build

# 6. Скопируйте файлы в public_html
cp -r dist/* ~/public_html/
cp .htaccess ~/public_html/
```

**Готово!** Откройте ваш домен в браузере.

---

## Вариант 1: Статический хостинг (рекомендуется)

### Шаг 1: Сборка проекта

На вашем локальном компьютере выполните:

```bash
npm install
npm run build
```

После сборки будет создана папка `dist/` с готовыми файлами для продакшена.

### Шаг 2: Подготовка файлов

1. Откройте папку `dist/` в проекте
2. Скопируйте все файлы из этой папки

### Шаг 3: Загрузка на Timeweb Cloud

#### Через панель управления Timeweb:

1. Войдите в панель управления Timeweb Cloud
2. Перейдите в раздел **Файловый менеджер** или **FTP**
3. Откройте папку вашего домена (обычно `public_html` или `www`)
4. Загрузите все файлы из папки `dist/` в корневую директорию домена

#### Через FTP/SFTP:

1. Получите данные для FTP-доступа в панели Timeweb:
   - Хост (обычно `ftp.timeweb.ru` или IP-адрес)
   - Логин
   - Пароль
   - Порт (обычно 21 для FTP или 22 для SFTP)

2. Используйте FTP-клиент (FileZilla, WinSCP) для загрузки:
   - Подключитесь к серверу
   - Перейдите в `public_html` или `www`
   - Загрузите все файлы из папки `dist/`

### Шаг 4: Настройка веб-сервера

Если у вас есть доступ к настройкам веб-сервера, создайте файл `.htaccess` в корневой директории (для Apache):

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

Это необходимо для корректной работы React Router (если будет использоваться) и обработки прямых ссылок.

---

## Вариант 2: Node.js приложение (если доступен Node.js)

### Шаг 1: Создание сервера

Создайте файл `server.js` в корне проекта:

```javascript
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Раздача статических файлов
app.use(express.static(join(__dirname, 'dist')));

// Обработка всех маршрутов (для SPA)
app.get('*', (req, res) => {
  const html = readFileSync(join(__dirname, 'dist', 'index.html'), 'utf-8');
  res.send(html);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
```

### Шаг 2: Обновление package.json

Добавьте в `package.json`:

```json
{
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  }
}
```

### Шаг 3: Загрузка на сервер

1. Загрузите весь проект на сервер (через Git, FTP или архивом)
2. На сервере выполните:
   ```bash
   npm install --production
   npm run build
   npm start
   ```

### Шаг 4: Настройка PM2 (для постоянной работы)

```bash
npm install -g pm2
pm2 start server.js --name "kukly-i-lyudi"
pm2 save
pm2 startup
```

---

## Вариант 3: Через Git (рекомендуется для автоматизации)

### Шаг 1: Подключение к серверу Timeweb Cloud

1. **Через SSH (если доступен):**
   - Получите данные для SSH-доступа в панели Timeweb
   - Подключитесь через терминал:
     ```bash
     ssh username@your-server-ip
     ```
   - Или используйте SSH-клиент (PuTTY, MobaXterm)

2. **Через панель управления:**
   - Войдите в панель Timeweb Cloud
   - Найдите раздел **SSH** или **Терминал**
   - Откройте веб-терминал

### Шаг 2: Переход в рабочую директорию

```bash
# Перейдите в директорию вашего домена
cd ~/public_html
# или
cd ~/www
# или в корневую директорию пользователя
cd ~
```

### Шаг 3: Клонирование репозитория

```bash
# Клонируйте ваш репозиторий
git clone https://github.com/ВАШ_НИКНЕЙМ/НАЗВАНИЕ_РЕПОЗИТОРИЯ.git

# Перейдите в папку проекта
cd НАЗВАНИЕ_РЕПОЗИТОРИЯ
```

**Пример:**
```bash
git clone https://github.com/username/kukly-i-lyudi.git
cd kukly-i-lyudi
```

### Шаг 4: Установка зависимостей

```bash
# Установите Node.js зависимости
npm install
```

**Если Node.js не установлен:**
- Обратитесь в поддержку Timeweb для установки Node.js
- Или используйте nvm (Node Version Manager):
  ```bash
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
  source ~/.bashrc
  nvm install 18
  nvm use 18
  ```

### Шаг 5: Сборка проекта

```bash
# Соберите проект для продакшена
npm run build
```

После сборки будет создана папка `dist/` с готовыми файлами.

### Шаг 6: Настройка веб-сервера

#### Вариант A: Символическая ссылка (рекомендуется)

```bash
# Вернитесь в корневую директорию домена
cd ~/public_html

# Создайте символическую ссылку на папку dist
ln -s ~/НАЗВАНИЕ_РЕПОЗИТОРИЯ/dist ./dist

# Или скопируйте содержимое dist в корень
cp -r ~/НАЗВАНИЕ_РЕПОЗИТОРИЯ/dist/* ./
```

#### Вариант B: Прямая раздача из папки проекта

Если у вас есть доступ к настройкам веб-сервера, настройте его на раздачу папки `dist/` проекта.

### Шаг 7: Копирование .htaccess

```bash
# Скопируйте .htaccess в корень домена
cp ~/НАЗВАНИЕ_РЕПОЗИТОРИЯ/.htaccess ~/public_html/
```

### Шаг 8: Обновление проекта (для будущих изменений)

Когда вы обновляете код на GitHub, на сервере выполните:

```bash
cd ~/НАЗВАНИЕ_РЕПОЗИТОРИЯ

# Получите последние изменения
git pull origin main

# Пересоберите проект
npm run build

# Обновите файлы в public_html
cp -r dist/* ~/public_html/
```

### Автоматизация обновлений (опционально)

Создайте скрипт `deploy.sh`:

```bash
#!/bin/bash
cd ~/НАЗВАНИЕ_РЕПОЗИТОРИЯ
git pull origin main
npm install
npm run build
cp -r dist/* ~/public_html/
cp .htaccess ~/public_html/
echo "Deployment completed!"
```

Сделайте его исполняемым:
```bash
chmod +x deploy.sh
```

Запуск:
```bash
./deploy.sh
```

---

## Проверка после деплоя

1. Откройте ваш домен в браузере
2. Проверьте, что приложение загружается
3. Проверьте консоль браузера (F12) на наличие ошибок
4. Убедитесь, что шрифты загружаются корректно

---

## Решение проблем

### Файлы не загружаются (404 ошибки)
- Проверьте, что все файлы из `dist/` загружены
- Убедитесь, что пути к файлам корректны
- Проверьте настройки веб-сервера

### Белый экран
- Откройте консоль браузера (F12) и проверьте ошибки
- Убедитесь, что `index.html` находится в корневой директории
- Проверьте, что все пути к ресурсам корректны

### Шрифты не загружаются
- Проверьте, что папка `fonts/` загружена вместе с остальными файлами
- Убедитесь, что пути в CSS корректны

---

## Полезные команды

```bash
# Локальная сборка для проверки
npm run build
npm run preview

# Проверка размера сборки
du -sh dist/
```

---

## Контакты поддержки Timeweb

Если возникнут проблемы с доступом или настройкой сервера, обратитесь в поддержку Timeweb через панель управления.

