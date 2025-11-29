#!/bin/bash

# Скрипт для автоматического деплоя проекта на Timeweb Cloud
# Использование: ./deploy.sh

# Цвета для вывода
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Начинаем деплой...${NC}"

# Получаем последние изменения из Git
echo -e "${YELLOW}Получаем изменения из Git...${NC}"
git pull origin main

if [ $? -ne 0 ]; then
    echo -e "${RED}Ошибка при получении изменений из Git!${NC}"
    exit 1
fi

# Устанавливаем зависимости
echo -e "${YELLOW}Устанавливаем зависимости...${NC}"
npm install

if [ $? -ne 0 ]; then
    echo -e "${RED}Ошибка при установке зависимостей!${NC}"
    exit 1
fi

# Собираем проект
echo -e "${YELLOW}Собираем проект...${NC}"
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}Ошибка при сборке проекта!${NC}"
    exit 1
fi

# Копируем файлы в public_html
# ВАЖНО: Измените путь на ваш реальный путь к public_html
PUBLIC_HTML_PATH="~/public_html"

echo -e "${YELLOW}Копируем файлы в public_html...${NC}"
cp -r dist/* $PUBLIC_HTML_PATH/
cp .htaccess $PUBLIC_HTML_PATH/

if [ $? -ne 0 ]; then
    echo -e "${RED}Ошибка при копировании файлов!${NC}"
    echo -e "${YELLOW}Убедитесь, что путь к public_html указан правильно в скрипте.${NC}"
    exit 1
fi

echo -e "${GREEN}Деплой завершен успешно!${NC}"

