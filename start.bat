@echo off
echo ========================================
echo   Запуск генератора графика дежурств
echo ========================================
echo.

REM Проверка наличия node_modules
if not exist "node_modules\" (
    echo Установка зависимостей...
    call npm install
    echo.
)

echo Запуск приложения...
echo Приложение откроется в браузере по адресу http://localhost:3000
echo.
echo Для остановки нажмите Ctrl+C
echo.

start http://localhost:3000
call npm run dev
