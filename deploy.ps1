# 깃허브 배포 자동화 스크립트 (Aether Weather Pages Deployer)
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "      Aether Weather 깃허브 배포 도우미" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""

# Git 설치 여부 확인
if (!(Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "[오류] 시스템에 Git이 설치되어 있지 않습니다!" -ForegroundColor Red
    Write-Host "https://git-scm.com/ 에서 Git을 설치한 후 다시 시도해 주세요." -ForegroundColor Yellow
    Read-Host "종료하려면 Enter를 누르세요..."
    exit
}

# 깃허브 저장소 URL 입력받기
$repoUrl = Read-Host "생성하신 깃허브 저장소(Repository) URL을 입력해주세요`n(예: https://github.com/사용자명/저장소명.git)"
$repoUrl = $repoUrl.Trim()

if ([string]::IsNullOrEmpty($repoUrl)) {
    Write-Host "[오류] URL이 입력되지 않았습니다. 배포를 취소합니다." -ForegroundColor Red
    Read-Host "종료하려면 Enter를 누르세요..."
    exit
}

Write-Host ""
Write-Host "1. 로컬 Git 저장소 초기화 중..." -ForegroundColor Green
git init

Write-Host "2. 프로젝트 모든 파일 스테이징에 추가 중..." -ForegroundColor Green
git add .

Write-Host "3. 커밋 메시지 작성 중..." -ForegroundColor Green
git commit -m "Initialize premium weather dashboard with weather-reactive dynamic themes"

Write-Host "4. 기본 브랜치 이름을 'main'으로 설정 중..." -ForegroundColor Green
git branch -M main

# 기존 원격지 확인 및 교체
$existingRemote = git remote get-url origin 2>$null
if ($existingRemote) {
    git remote remove origin
}

Write-Host "5. 깃허브 원격 저장소 연동 중..." -ForegroundColor Green
git remote add origin $repoUrl

Write-Host ""
Write-Host "==================================================" -ForegroundColor Yellow
Write-Host "           원격 저장소로 코드 푸시(Push)..." -ForegroundColor Yellow
Write-Host " 로그인 창이 활성화되면 깃허브 계정 로그인을 완료해 주세요." -ForegroundColor Yellow
Write-Host "==================================================" -ForegroundColor Yellow
Write-Host ""

git push -u origin main -f

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "🎉 깃허브 원격 저장소로 코드 업로드가 완료되었습니다!" -ForegroundColor Green
    Write-Host ""
    Write-Host "==================================================" -ForegroundColor Cyan
    Write-Host "           [깃허브 Pages 호스팅 활성화 방법]" -ForegroundColor Cyan
    Write-Host "==================================================" -ForegroundColor Cyan
    Write-Host "1. 깃허브 웹사이트의 해당 저장소로 이동합니다."
    Write-Host "2. 상단 메뉴의 [Settings] (설정) 톱니바퀴 탭을 누릅니다."
    Write-Host "3. 좌측 메뉴에서 [Pages] 메뉴를 클릭합니다."
    Write-Host "4. 'Build and deployment' -> 'Branch' 부분에서 브랜치를 [main]으로 변경하고, 우측의 [Save]를 누릅니다."
    Write-Host "5. 약 1~2분 뒤 페이지 최상단에 생성되는 링크가 전 세계에서 접속 가능한 무료 호스팅 주소입니다! 🎉"
    Write-Host "==================================================" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "[오류] 깃허브 업로드 중 문제가 발생했습니다. 계정 로그인 정보나 저장소 주소를 다시 확인해 주세요." -ForegroundColor Red
}

Write-Host ""
Read-Host "배포 도우미를 종료하려면 Enter를 누르세요..."
