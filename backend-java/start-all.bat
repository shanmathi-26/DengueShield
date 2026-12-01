@echo off
setlocal

if exist "%~dp0.env" (
    for /f "usebackq tokens=1,* delims==" %%A in ("%~dp0.env") do (
        if not "%%A"=="" set "%%A=%%B"
    )
)
if exist "%~dp0ai-prediction-service\.env" (
    for /f "usebackq tokens=1,* delims==" %%A in ("%~dp0ai-prediction-service\.env") do (
        if not "%%A"=="" set "%%A=%%B"
    )
)

if not defined SPRING_DATASOURCE_PASSWORD (
    echo ERROR: SPRING_DATASOURCE_PASSWORD environment variable is not set.
    echo Set SPRING_DATASOURCE_PASSWORD in your environment or in backend-java\.env before running this script.
    exit /b 1
)

echo Starting DengueShield services...

start "Gateway Service" cmd /k "cd /d %~dp0gateway-service && mvn spring-boot:run"
start "User Service" cmd /k "cd /d %~dp0user-service && mvn spring-boot:run -Dspring-boot.run.profiles=mysql"
start "Citizen Reporting Service" cmd /k "cd /d %~dp0citizen-reporting-service && mvn spring-boot:run -Dspring-boot.run.profiles=mysql"
start "Officer Service" cmd /k "cd /d %~dp0officer-service && mvn spring-boot:run -Dspring-boot.run.profiles=mysql"
start "Dashboard Service" cmd /k "cd /d %~dp0dashboard-service && mvn spring-boot:run -Dspring-boot.run.profiles=mysql"
start "AI Prediction Service" cmd /k "cd /d %~dp0ai-prediction-service && mvn spring-boot:run -Dspring-boot.run.profiles=mysql"

echo All backend services are starting...