// 포트폴리오 내용은 이 파일만 고치면 바뀝니다.
const PORTFOLIO = {
  name: "이우진",
  role: "백엔드 개발자",
  tagline: "동작하는 것과 안전한 것을 구분하는 백엔드 개발자",
  intro: [
    "코드가 돌아가는 것과 어떤 상황에서도 깨지지 않는 것은 다르다고 생각합니다. 기능을 만들고 나면 정상 경로보다 경계 조건을 먼저 확인합니다. 값이 비었을 때, 두 요청이 동시에 들어올 때, 주소창을 직접 고쳤을 때입니다.",
    "검증을 자바 if 하나로 끝내지 않고 SQL의 WHERE 절까지 내려 두는 편이고, 완벽하게 하지 못한 부분은 감추지 않고 트레이드오프로 문서에 남깁니다."
  ],

  projects: [
    {
      id: "surit",
      title: "수릿(Surit)",
      subtitle: "출장 수리 중개 플랫폼",
      period: "2026.08 ~ 2026.09",
      team: "6인 팀",
      role: "기사 측 기능 4종(F-14~F-17) 화면·서비스·매퍼 전 계층 단독 설계 및 구현",
      problem:
        "고객이 수리를 접수하면 주변 기사가 견적을 내고 매칭되는 흐름에서, 기사 측 기능은 인증 → 접수 조회 → 견적 → 작업 관리로 이어졌고 각 단계에 입력 한계, 동시 제출, 권한 우회 같은 경계 조건이 있었습니다.",
      solution:
        "권한 검사를 서비스 앞단 한 곳(FixerGuard)에 모으고, 중복 제출과 권한 조건은 자바 if가 아니라 SQL의 WHERE 절에서 막았습니다.",
      result:
        "테스트케이스 71건 전수 수행(Pass 71), 권한 우회 5건 차단 확인, 통합 후 타 파트 결함 3건 발견·공유",
      stack: ["Java 17", "Spring Boot", "Spring MVC", "MyBatis", "Oracle", "JSP/JSTL", "Spring Security", "Maven", "Git/GitHub"],
      links: [{ label: "GitHub 저장소", url: "https://github.com/yoell1/surit-repair-platform" }],
      features: [
        ["F-14 기사 인증 신청", "자격증·사진 업로드와 4개 테이블 저장을 한 트랜잭션으로 처리. 파일은 롤백되지 않으므로 보상 삭제와 삭제 시점 지연을 따로 설계"],
        ["F-15 내 주변 접수 조회", "기사의 분야·지역에 맞는 접수만 노출. 노출 조건을 공용 SQL 조각으로 분리해 여러 기능이 공유"],
        ["F-16 예상 견적 제시", "중복 제출을 자바 검사가 아닌 SQL 조건으로 차단"],
        ["F-17 내 작업 관리", "상태 전환을 조회 없이 UPDATE 한 번으로 처리하고, 권한 조건을 같은 WHERE에 포함"]
      ],
      cases: [
        {
          title: "한글을 길게 입력하면 DB 오류가 그대로 노출된 문제",
          problem: "자기소개를 한글로 길게 입력하면 안내 문구 대신 ORA-12899 오류가 화면에 나왔습니다. 길이 검증이 있는데도 통과한 뒤 INSERT에서 실패했습니다.",
          cause: "자바의 length()는 글자 수를, 오라클 VARCHAR2(4000)은 바이트를 셉니다. UTF-8에서 한글 1자가 3바이트라 한글 1,334자부터 어긋났습니다.",
          fix: "검증을 UTF-8 바이트 기준으로 바꾸고, 현재 바이트 수를 안내에 담았으며 화면에 실시간 바이트 카운터를 붙였습니다.",
          learned: "설계 문서에 위험으로 적어두고도 최초 테스트를 영문으로만 해서 놓쳤습니다. 인코딩이 얽힌 검증은 실제 데이터로 테스트해야 합니다."
        },
        {
          title: "예외 핸들러를 만들었는데 호출되지 않은 문제",
          problem: "10MB를 넘는 파일을 올리면 안내 화면 대신 본문 없는 413 응답이 나갔습니다.",
          cause: "멀티파트 파싱은 담당 컨트롤러가 정해지기 전에 일어납니다. 담당 범위를 좁힌 @ControllerAdvice는 그 시점에 담당 여부를 판단하지 못해 건너뜁니다.",
          fix: "범위를 좁히지 않은 @ControllerAdvice를 별도 클래스로 분리하고 이 예외 하나만 처리하도록 한정했습니다. 팀원 코드에는 영향이 없습니다.",
          learned: "프레임워크 기능이 기대대로 동작하지 않으면 설정보다 실행 순서를 먼저 의심해야 합니다."
        },
        {
          title: "트랜잭션이 되돌려주지 않는 것: 파일",
          problem: "기사 인증은 4개 테이블 저장과 파일 업로드를 함께 합니다. @Transactional은 DB만 되돌리므로 실패하면 디스크에 파일이 남을 수 있었습니다.",
          cause: "파일 저장의 IOException은 체크 예외라 스프링 기본 설정에서는 롤백되지 않고 커밋됩니다.",
          fix: "rollbackFor를 명시하고, 이번에 새로 만든 파일은 실패 시 직접 삭제하며, 기존 옛 파일 삭제는 모든 DB 작업 뒤로 미뤘습니다.",
          learned: "커밋 직전에 옛 파일을 지우는 좁은 구간의 한계가 남아 있고, afterCommit 콜백으로 옮기면 해결된다는 점을 트레이드오프로 문서에 남겼습니다."
        },
        {
          title: "동시 제출로 견적이 중복될 수 있던 문제",
          problem: "이미 냈는지 자바로 조회한 뒤 저장하면, 두 동작 사이에 다른 요청이 끼어들어 같은 사람의 견적이 두 건 들어갈 수 있습니다.",
          cause: "검사와 저장 사이의 틈(TOCTOU)입니다.",
          fix: "검사와 삽입을 INSERT ... SELECT ... WHERE NOT EXISTS 한 문장으로 묶었습니다.",
          learned: "없는 행은 잠글 수 없어 아주 드물게 둘 다 통과할 수 있습니다. 완전한 방어는 UNIQUE 제약인데, 팀 공유 DB 변경 위험 때문에 적용하지 않기로 팀에서 정했고 그 한계를 문서에 남겼습니다."
        }
      ],
      tradeoffs: [
        "견적 테이블 UNIQUE 제약 미적용: 팀 공유 DB 스키마 변경 위험. 애플리케이션 단에서만 방어하고 잔여 위험을 인지하고 감수",
        "옛 파일 삭제가 커밋 직전에 일어남: 일정상 afterCommit 콜백 미반영",
        "지역 매칭이 문자열 LIKE 비교: 현 스키마에 지역 코드 컬럼이 없어 택한 방식"
      ]
    },
    {
      id: "hope-refund",
      title: "희망환급",
      subtitle: "청년 맞춤형 연말정산 예측 및 절세 전략 추천 서비스",
      period: "2026.10 ~ 2026.12",
      team: "5인 팀",
      role: "DB·데이터 관리자, 세액 계산·혜택 진단·대시보드·시뮬레이션·실시간 알림·상담 채팅 담당",
      problem:
        "청년 근로자가 연중에 연말정산 예상 결과(환급 또는 추가 납부)와 남은 기간의 절세 방법을 미리 알 수 있어야 했고, 세법 숫자가 바뀌어도 코드를 고치지 않는 구조가 필요했습니다.",
      solution:
        "세율·공제율·한도를 코드가 아닌 연도별 DB 기준값으로 분리하고, 계산은 FastAPI 서버가 맡고 저장은 Spring 한 곳에서만 하도록 나눴습니다. 기준값이 없으면 0원으로 계산하지 않고 오류로 멈춥니다.",
      result:
        "담당 기능 8개 완료, 자동 테스트 백엔드 406개 · 계산 서버 132개 통과, 화면 점검 중 표시 오류 4건 수정, 발표 후 개선 15건 반영",
      stack: ["Java 17", "Spring Boot", "MyBatis", "Python", "FastAPI", "Oracle", "React", "SSE", "WebSocket(STOMP)", "Git/GitHub", "Jira"],
      links: [
        { label: "GitHub 팀 저장소", url: "https://github.com/KH-Team2/two-trillion" },
        { label: "GitHub 개인 저장소 (발표 후 개선 반영)", url: "https://github.com/yoell1/two-trillion" }
      ],
      features: [
        ["DB 설계 · 세법 기준값 DB화", "ERD v4.6(테이블 22개). 세법이 바뀌면 행만 고치면 되고, 변경 이력은 트리거로 자동 기록"],
        ["예상 세액 계산", "둘 중 하나만 받는 공제는 두 경우를 끝까지 계산해 유리한 쪽을 선택"],
        ["청년 혜택 자격 진단", "해당 · 비해당 · 정보 부족 세 가지로 나눠, 입력이 없는 회원을 비해당으로 단정하지 않음"],
        ["대시보드 · 그룹 비교 · 시뮬레이션", "시나리오는 실제 소득 정보를 덮어쓰지 않고 따로 저장"],
        ["실시간 알림(SSE) · 상담 채팅(WebSocket)", "연결 수 제한과 보내기 주소 제한으로 자원 고갈과 사칭 위험을 막음"]
      ],
      cases: [],
      tradeoffs: []
    },
    {
      id: "secure-coding",
      title: "시큐어 코딩 과제",
      subtitle: "취약한 금융 웹 애플리케이션 점검 및 수정",
      period: "아카데미 과제",
      team: "개인",
      role: "소스 전체 점검과 수정",
      problem:
        "취약하게 작성된 금융 웹 애플리케이션의 소스 전체를 점검하고 수정하는 과제였습니다.",
      solution:
        "과제가 지정한 8개 영역(SQL 삽입, IDOR, 민감정보 노출, 에러 처리, 입력값 검증, 해시와 키 관리, 이자 계산, XSS/CSRF)을 모두 수정하고, 같은 확인을 반복할 수 있도록 44개 항목 점검 스크립트를 작성했습니다.",
      result:
        "지정 범위 밖에서 13건을 추가 발견해 12건 수정, SpotBugs 우선순위 1 경고 5건 → 0건, 자가 점검 테스트 21/21 통과",
      stack: ["Java", "Spring", "SpotBugs"],
      links: [{ label: "GitHub 저장소", url: "https://github.com/yoell1/secure-coding-assignment" }],
      features: [],
      cases: [],
      tradeoffs: []
    }
  ],

  // 숙련도 점수 대신, 각 기술로 실제 무엇을 해봤는지 적습니다.
  skills: [
    {
      group: "Backend",
      items: [
        ["Java · Spring Boot", "Spring MVC 계층 구조, 생성자 주입, @Transactional의 롤백 규칙 이해. @ControllerAdvice 전역 예외 처리에서 멀티파트 파싱이 핸들러 결정보다 먼저 일어난다는 점을 파악해 적용"],
        ["MyBatis", "동적 SQL과 SQL 조각(sql/include)으로 공통 조회 조건을 분리해 여러 기능이 공유. #{} 바인딩 일관 적용, 카멜케이스 자동 매핑 실패 사례를 직접 진단"],
        ["Python · FastAPI", "세액 계산 서버를 분리해 계산만 담당하게 구현, pytest 자동 테스트 132개"],
        ["SSE · WebSocket(STOMP)", "알림은 DB에 먼저 저장한 뒤 전송, 재연결 시 놓친 알림만 수신. 채팅은 방 주인과 관리자만 구독"]
      ]
    },
    {
      group: "Database",
      items: [
        ["Oracle · SQL", "조인·서브쿼리로 조회 설계, N+1 회피. INSERT ... SELECT ... WHERE NOT EXISTS로 검사와 삽입을 한 문장에 묶고, 팬텀 리드가 남는 한계까지 문서화"],
        ["DB 설계 · 관리", "ERD v4.6(테이블 22개), 변경 이력 트리거, 용도별 DB 계정 분리(계산 서버는 기준값 읽기 전용)"],
        ["Secure Coding", "IDOR, XSS, SQL 인젝션, 오픈 리다이렉트 등에 대한 방어 설계와 실제 우회 시도로 검증"]
      ]
    },
    {
      group: "Frontend · Tools",
      items: [
        ["React · JSP/JSTL · HTML/CSS", "대시보드·시뮬레이션·알림 화면을 서버 API와 연동. JSP 출력 이스케이프와 제출 전 클라이언트 검증"],
        ["Git · GitHub · Jira", "기능별 브랜치와 PR 기반 병합, 병합 전 회귀 검토, Jira 카드 단위 작업 분리"]
      ]
    }
  ],

  timeline: {
    education: [
      { period: "2026.06 ~ 2026.12 (수료 예정)", title: "KH 정보교육원 Python & Elasticsearch 기반 금융솔루션 개발자 아카데미", note: "웹 표준과 프레임워크, RESTful API 설계, 관계형 DB 모델링, 시큐어 코딩" },
      { period: "2007.03 ~ 2013.02", title: "한국폴리텍Ⅰ대학 서울정수캠퍼스 컴퓨터응용기계과", note: "전문학사 졸업" }
    ],
    experience: [
      { period: "2017 ~ 2023", title: "드론방제 개인사업", note: "지역 농협 대상 방제 작업" },
      { period: "2014 ~ 2016", title: "소방·전기 배선·설비 시공", note: "" },
      { period: "2012 ~ 2013", title: "고이테크 기술연구소 (조기취업)", note: "자동차 프레스금형 해석·설계" },
      { period: "2010 ~ 2012", title: "헬스 트레이너", note: "재학 중 병행" }
    ],
    certificates: [
      { period: "2017.06", title: "초경량비행장치 조종자 증명 (무인멀티콥터)", note: "한국교통안전공단" },
      { period: "2013", title: "1종 보통 운전면허", note: "서울특별시경찰청" },
      { period: "2012.12", title: "컴퓨터응용가공산업기사", note: "한국산업인력공단" }
    ],
    activities: [
      { period: "상시", title: "GitHub에 학습 코드와 프로젝트 기록", note: "github.com/yoell1" }
    ]
  },

  contact: {
    email: "govj@naver.com",
    github: "https://github.com/yoell1"
  }
};
