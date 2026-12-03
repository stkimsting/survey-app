# 측량 계산 야장 v1.0.0 (오프라인 설치형 웹앱)

수준측량, 트래버스, 좌표변환(원점 이동, 특정점 이동, 3차원 변환)을 현장에서 계산하는 앱입니다.
한 번 설치하면 인터넷이 없어도 실행됩니다. 입력한 데이터는 그 폰에만 저장됩니다.

## 파일 구성
- index.html : 앱 본체
- sw.js : 오프라인 실행용 저장 장치(서비스 워커)
- manifest.webmanifest : 앱 이름, 아이콘 등 설치 정보
- icons/ : 앱 아이콘
- vendor/ : 엑셀 읽기 모듈(SheetJS, Apache 2.0 라이선스)

## GitHub Pages에 올리기 (무료, 코딩 불필요)
1. https://github.com 에 가입하고 로그인합니다.
2. 오른쪽 위 + → New repository. 이름은 survey-app, Public을 선택하고 Create repository를 누릅니다.
3. 새 저장소 화면에서 "uploading an existing file"을 누릅니다.
4. 압축을 푼 survey-fieldbook 폴더 **안의** 파일과 폴더(index.html, sw.js, manifest.webmanifest, icons, vendor, README.md)를 모두 끌어다 놓고 Commit changes를 누릅니다.
5. Settings → Pages → Build and deployment에서 Source를 "Deploy from a branch", Branch를 main / (root)로 두고 Save를 누릅니다.
6. 1~2분 뒤 https://(GitHub 아이디).github.io/survey-app/ 주소로 앱이 열립니다.

## 폰에 설치하기
1. 안드로이드 Chrome에서 위 주소를 엽니다.
2. ⋮ 메뉴 → "앱 설치"(또는 "홈 화면에 추가")를 누릅니다.
3. 화면 맨 아래에 "오프라인 사용 가능"이 보이면 준비 완료입니다. 비행기 모드에서 앱 아이콘으로 실행해 확인해 보세요.

## 새 버전으로 바꿀 때
수정한 파일을 같은 저장소에 다시 올리면 됩니다. sw.js의 CACHE 버전 숫자가 바뀌어 있어야 폰에 반영되며,
폰에서는 인터넷이 될 때 앱을 한 번 열면 다음 실행부터 새 버전이 나옵니다.

## 참고
- 저장소를 Public으로 두면 앱 코드는 공개되지만, 입력한 측량 데이터는 각 폰에만 저장되어 공개되지 않습니다.
- 결과는 참고용입니다. 성과 제출 전에는 검증된 프로그램이나 수기 계산으로 확인하세요.
