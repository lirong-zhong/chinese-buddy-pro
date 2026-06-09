@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ========================================
echo   推送 chinese-buddy-pro
echo ========================================
echo.

:: 从 .env 文件读取 Token
if not exist ".env" (
    echo ❌ 找不到 .env 文件！
    echo 请创建 .env 文件，内容为: GIT_TOKEN=你的token
    pause
    exit /b 1
)
for /f "tokens=1,* delims==" %%a in (.env) do (
    if "%%a"=="GIT_TOKEN" set GIT_TOKEN=%%b
)

set REPO_NAME=chinese-buddy-pro
set GH_USER=lirong-zhong

echo [1/5] 创建 GitHub 仓库...
curl -s -o nul -w "%%{http_code}" -X POST https://api.github.com/user/repos ^
  -H "Authorization: token %GIT_TOKEN%" ^
  -H "Accept: application/vnd.github+json" ^
  -d "{\"name\":\"%REPO_NAME%\",\"private\":false,\"description\":\"语文思维训练系统 - AI引导式思维工具训练\"}" > tmp_code.txt
set /p HTTP_CODE=<tmp_code.txt
del tmp_code.txt
if "%HTTP_CODE%"=="201" (
    echo    ✅ 仓库创建成功
) else if "%HTTP_CODE%"=="422" (
    echo    ⚠️ 仓库已存在，继续推送...
) else (
    echo    ⚠️ HTTP %HTTP_CODE%，尝试继续...
)
echo.

echo [2/5] 初始化 Git...
rmdir /s /q .git 2>nul
git init

echo [3/5] 配置用户...
git config user.name "chinese-buddy"
git config user.email "chinese-buddy@users.noreply.github.com"

echo [4/5] 提交代码...
git add -A
git commit -m "feat: 语文思维训练系统 - AI引导思维工具 + 素材库 + 能力图谱"

echo [5/5] 推送到 GitHub...
git remote add origin https://%GIT_TOKEN%@github.com/%GH_USER%/%REPO_NAME%.git
git branch -M main
git push -u origin main --force

echo.
if %errorlevel% equ 0 (
    echo ========================================
    echo ✅ 推送成功！
    echo 仓库地址: https://github.com/%GH_USER%/%REPO_NAME%
    echo ========================================
) else (
    echo ❌ 推送失败
)
pause
