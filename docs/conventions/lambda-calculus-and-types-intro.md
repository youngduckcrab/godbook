# 람다 계산과 유형론 입문 (`lambda-calculus-and-types-intro`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 기호열·닫힘·논리식·자연연역은 `mathematical-logic-intro.md`, 원시 재귀·부분 재귀 함수와 계산 가능 열거 집합은 `computability-and-incompleteness.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 9단원 57개 항목이고 분야는 모두 logic-foundations 이다.
- **항은 드브라윈 지표로 정한다.** 묶인 자리를 이름이 아니라 수로 적는 기호열이 람다 항이고, 점이 있는 λx.M 은 항에서 항을 만드는 연산의 표기이다. 그래서 λx.x 와 λy.y 는 처음부터 **같은 항**이고 "알파 동치를 무시한다"는 말이 필요 없다. 이름 있는 기호열과의 대응은 `alpha-equivalence-of-named-terms` (4)(5)이다.
- **M[N] 과 M[N/x] 를 섞지 않는다.** M[N] 은 0번 변수에 N 을 넣고 **나머지 번호를 하나씩 내린다**. M[N/x] 는 x 자리에 넣고 나머지를 그대로 둔다. 레덱스는 (λM)N → M[N], 이름을 쓰면 (λx.M)N → M[N/x] 이다. 둘은 `named-abstraction` (1)이 잇는다.
- **수는 0 이상인 정수이다**(ℤ_{≥0}). 변수·처치 숫자·걸음 수가 모두 0 부터이다. 명제 변수 p_n 의 n 만 자연수(1 부터)이다.
- **새로 받아들이는 사실은 없고 선택 공리를 쓰지 않는다.** 새 변수는 쓰이지 않은 가장 작은 번호로 잡는다. "끝없이 줄어든다"는 "모든 n 에서 길이 n 인 열이 있다"로 적고, 강정규화는 열의 길이에 상한이 있다는 것으로 정한다. 함수 ℕ → A 로서의 끝없는 열과는 `strongly-normalizing-term` (6)이 잇는다(그 가정도 함께 본다).
- **유형은 명제 논리식 그대로이다**(Frm). 커리–하워드 대응에서 유형을 논리식으로 옮기는 번역이 없다. 유형은 항에 적지 않으므로 한 항이 여러 유형을 가질 수 있다.
- 상수 𝖼_n 은 처음부터 있다. 6단원은 그 둘을 𝐒, 𝐊 로, 8단원은 아홉을 자연연역 규칙의 상수로 쓴다. **𝐒 와 𝗉𝖺𝗂𝗋 는 둘 다 𝖼_0 이고 𝐊 와 𝗉𝗋_1 은 둘 다 𝖼_1 이다.** 두 단원의 것을 한 항에 섞지 않는다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 기호 | λ = (6, 0), @ = (6, 1), v_n = ⟨(7, n)⟩, 𝖼_n = ⟨(8, n)⟩, λ_n = (9, n) | 알파벳은 명제 논리식의 Σ = ℤ × ℤ. v_n, 𝖼_n 은 길이 1 인 **기호열**(원자 항)이고 λ_n 은 이름 있는 항의 **기호**(`alpha-equivalence-of-named-terms`)이다. 새 기호를 두려면 이 번호를 피한다 |
| 람다 항 전체, 순수한 항 전체 | Λ, Λ_0 | `lambda-term`. 순수한 항은 상수가 나오지 않는 항. 적용 MN 은 왼쪽부터 묶는다 |
| 이름 바꾸기, 동시 대입 | ξ, ren_ξ, σ, sub_σ, ξ↑, σ↑, N·σ, v | `renaming-and-simultaneous-substitution`. 위첨자 없는 v 는 n 에서 v_n 인 대입. ↑ 는 λ 하나 아래로 들어갈 때의 것 |
| 밀기 | 𝗌(n) = n + 1 | 같은 항목. **작은 𝗌 는 이름 바꾸기, 큰 𝖲 는 람다 항이다** |
| 자유 변수 | FV(M) | `free-variables-of-a-lambda-term`. **수의 집합이다.** 1차 논리의 FV(변수 기호의 집합)와 다르다. x = v_n 일 때 x ∈ FV(M) 은 n ∈ FV(M) 의 줄임말 |
| 세 닫힌 항 | 𝖨, 𝖪, 𝖲 | `named-abstraction` (8). 산세리프. λ-추상화로 된 항이다 |
| 끝나지 않는 항 | **Ω** = (λx.xx)(λx.xx) | `beta-reduction` (10). 굵은 글자. 표본공간·열린집합 Ω 와 구별한다 |
| 여러 걸음 | →ⁿ, ↠, →^{≤1}, ↔* | `confluence-of-a-relation`. **아무 집합 위의 관계**의 것이고 아래의 모든 축약이 물려받는다. ↔* 의 가운데 항은 양쪽으로 가도 된다 |
| 베타 | →_β, ↠_β, =_β, B_β, R_Λ | `beta-reduction`. B_β 는 레덱스와 그 결과의 쌍, R_Λ 는 적용과 추상화에 맞는 규칙. →_β, →_η, →_δ 는 모두 Clo_{R_Λ}(…) 이다 |
| 나란한 축약, 한꺼번에 줄인 항, m 겹 추상화 | ▷_β, M^*, λ^m M | `parallel-beta-reduction`, `complete-development`, `beta-normal-form`. **M^* 는 항이고 기호열 전체 X^* 가 아니다** |
| 에타 | →_η, =_η, →_{βη}, =_{βη} | `eta-reduction` |
| 머리·표준·가장 왼쪽 축약 | →_h, ▷_s, →_ℓ | 3단원. ▷_s 는 한 걸음이 아니라 여러 걸음 전체이고 ↠_β 와 같은 관계이다(`standardization-theorem`) |
| 거듭 적용, 처치 숫자 | FⁿX, n̄ | `church-numerals`. FⁿX 는 한 덩어리의 표기이고 **Fⁿ 만으로는 뜻이 없다**. n̄ 은 상수 𝖼_n 이 아니다. 산술의 숫자항 n̲ 과도 다르다 |
| 셈하는 항 | 𝗌𝗎𝖼, 𝖺𝖽𝖽, 𝗆𝗎𝗅, 𝖾𝗑𝗉, 𝗉𝗋𝖾𝖽 | `church-numerals`, `booleans-and-pairs-as-lambda-terms`. 산세리프 𝗉𝗋𝖾𝖽 는 항, 곧은 pred 는 수의 함수 |
| 참·거짓, 짝, 숫자로 가르기 | 𝖳, 𝖥, ⟨⟨M, N⟩⟩, 𝖿𝗌𝗍, 𝗌𝗇𝖽, 𝖹 | `booleans-and-pairs-as-lambda-terms`. **𝖹DAB 는 D 가 0̄ 이면 A(첫째)를 고른다.** 𝖥 = 0̄ 이고 𝖳 = 𝖪 이다. 짝은 기호열 ⟨M, N⟩ 이 아니다 |
| 숫자들을 준 항 | F x⃗̄ (`F\,\overline{\vec{x}}`) | `lambda-definable-function`. k = 0 이면 F |
| 고정점 결합자 | Θ(튜링), 𝖸(커리) | `fixed-point-combinators` |
| 항의 부호 | #M, #𝒜 | `codes-of-lambda-terms`. **이 강의의 # 은 원소의 개수가 아니다.** ⌜·⌝ 를 쓰지 않는다. 부호의 숫자는 \overline{\#M} |
| 부호의 함수 | ap, la, put, ch, vl, inp_k, lstep, run_k | 4단원의 원시 재귀 함수(run_k 만 부분 재귀). ch(n) = #n̄, vl 은 그 거꾸로 |
| 네 집합 가운데 하나 | Λ′ | 5단원의 두 항목에서만. Λ, Λ_0, 닫힌 항 전체, 닫힌 순수한 항 전체 가운데 하나 |
| 조합항 | CL, 𝐒 = 𝖼_0, 𝐊 = 𝖼_1, 𝐈 = 𝐒𝐊𝐊 | `combinatory-term-and-weak-reduction`. CL ⊆ Λ. **굵은 𝐒, 𝐊, 𝐈 는 조합항, 산세리프는 람다 항이다** |
| 약한 축약 | →_w, ↠_w, =_w, B_w, R_CL | 같은 항목. 규칙 R_CL 에는 λ 가 없다 |
| 괄호 추상화 | λ^*x.M | `bracket-abstraction`. [x]M 으로 쓰지 않는다. x 가 없는 부분은 통째로 𝐊 에 맡긴다 |
| 적용 다항함수, 조합항의 값 | AP_n(A), (k, s), val | `combinatory-algebra`. AP_n 은 **함수의 집합**이다(부호의 함수 ap 가 아니다) |
| 번역 | φ : CL → Λ_0, ψ : Λ_0 → CL | `combinatory-terms-and-lambda-terms` |
| 유형 맥락 | Γ ∈ Frm^*, Γ_n = Γ(n + 1), A·Γ | `simply-typed-lambda-terms`. **기호열이다.** Γ_n 은 변수 v_n 의 유형이고 A·Γ 는 앞에 붙인다. 린덴바움 구성의 Γ_n 과 다르다 |
| 상수의 유형 배정, 유형 판단 | 𝒯(n) ⊆ Frm, Γ ⊢_𝒯 M : A | 같은 항목. 𝒯 가 모두 공집합이면 Γ ⊢ M : A 이고 M 은 순수한 항이다((3)) |
| 강정규화하는 항, 축약 높이 | SN, h(M) | `strongly-normalizing-term`. h 는 가장 긴 열의 길이 |
| 테이트 집합 | RED_A | `tait-reducibility-sets`. 화살표가 아닌 유형에서는 모두 SN |
| 직관주의 도출 | Γ ⊢_i A, ⊬_i, R_NJ, Der_i | `intuitionistic-natural-deduction`. 여기의 Γ 는 논리식의 **집합**이다. R_NJ 는 ⊥C 를 뺀 아홉 꼴의 규칙 전체(R_ND 에서 빼서 정하지 않는다) |
| 고전 논리의 원리 | LEM, DNE, PL | `classical-principles-over-intuitionistic-logic`. 논리식의 집합 |
| 증명 항 | As(Γ), 𝒯_i, Γ ⊢_i M : A | `curry-howard-correspondence`. **⊢_i 의 오른쪽에 쌍점이 있으면 유형 판단(Γ 는 기호열), 없으면 도출(Γ 는 집합)이다.** 둘을 As 가 잇는다 |
| 규칙의 상수 | 𝗉𝖺𝗂𝗋, 𝗉𝗋_1, 𝗉𝗋_2, 𝗂𝗇_1, 𝗂𝗇_2, 𝖼𝖺𝗌𝖾, 𝖺𝖻𝗈𝗋𝗍, 𝗇𝖾𝗀, 𝗎𝗇𝗇𝖾𝗀 | 차례로 𝖼_0, …, 𝖼_8. 상수 𝗉𝖺𝗂𝗋 는 4단원의 짝 ⟨⟨M, N⟩⟩ 도 짝짓기 함수 pair 도 아니다 |
| 델타 | →_δ, →_{βδ}, B_δ | `reduction-of-proof-terms` |
| 크립키 모형 | 𝒦 = (W, ⪯, V), w ⊩ A, T_𝒦(A), Γ ⊩ A | `kripke-model`. **⊩ 의 왼쪽이 세계이면 참, 논리식의 집합이면 귀결이다.** T_𝒦(A) 는 A 가 참인 세계의 집합 |
| 유한 완전성의 재료 | Sub[Γ], Φ, W_Φ, 𝒦_Φ | `prime-sets-of-formulas`, `finite-kripke-completeness`. Φ 는 부분논리식에 대해 닫힌 유한집합 |
| 조건문만 쓰는 논리식 | Frm_→, Δ ⊢_→ A, Δ^+, 𝒦_→ | `implicational-fragment-of-intuitionistic-logic`. Frm_→ 은 1차 논리의 Frm_M 과 다르다. Δ^+ 는 순수한 항으로 도출되는 것 전체 |

**한 글자의 여러 뜻(항목마다 다시 정한다)**: Γ(유형 맥락 / 논리식의 집합), Δ(유형 맥락 / 논리식의 집합 / Φ-세계), Θ(고정점 결합자 / `intuitionistic-natural-deduction` 의 논리식의 집합), σ(람다 항의 대입 / `intuitionistic-natural-deduction` (7)의 명제 변수의 대입), v(대입 / 할당), T(귀납의 집합 / 진릿값), h(축약 높이 / 재귀의 자료).

## 용어

- **"축약"은 앞말을 떼지 않는다**: 베타 축약, 에타 축약, 약한 축약, 머리 축약, 델타 축약. "환원"은 다대일 환원·다항 시간 환원의 말이라 쓰지 않는다. **"타입"도 쓰지 않는다**(모형론의 n-타입). 이 강의의 것은 "유형", "단순 유형"이다.
- **1–2단원**: 원자 항(변수와 상수), 적용, 추상화, 머리와 인수, 순수한 항, **닫힌 람다 항**(1차 언어의 닫힌 항과 다르다. 이 강의 안에서는 "닫힌 항"), 위로 유계, 이름 있는 항, 알파 동치 / 합류한다, 국소 합류한다, 다이아몬드 성질, 교환한다, 베타 레덱스, 베타 정규형(λ 아래까지 레덱스가 없는 항), 베타 동치, 외연적.
- **3단원**: **머리 축약은 λ 아래를 줄이지 않는다**(책의 약한 머리 축약). 그래서 추상화는 언제나 머리 축약이 멈춘 항이고, 멈췄다고 베타 정규형이 있는 것은 아니다(`reduction-order-and-normal-forms` (4)). 갈 길이 하나인 관계, 멈춘 꼴, 표준 축약, 가장 왼쪽 축약(λ 아래로 들어간다).
- **4–5단원**: **λ-정의한다**, **λ-정의 가능**. 닫힌 **순수한** 항만 λ-정의하고, 정의되지 않는 곳에서는 베타 정규형이 없어야 한다. 산술의 "표현한다"와 다른 말이다. 고정점, 고정점 결합자, 부호, **원시 재귀 집합**(1자리 관계로 읽어 원시 재귀인 집합), "Λ′ 안에서 베타 동치에 닫혀 있다", 둘째 고정점 정리, 스콧–커리 정리.
- **6단원**: 조합항, 약한 동치, **막혀 있는 쌍** (a, k), 괄호 추상화, **조합 대수**(k, s 가 **있다**는 것만 요구한다. 고른 쌍은 "조합 쌍"), 적용 다항함수.
- **7단원**: 화살표 유형, 유형 맥락, 상수의 유형 배정, 유형을 갖는다, 되읽기, 주어 축약, 강정규화한다(원소·항의 성질), **끝난다**(관계의 성질. 모든 원소가 강정규화한다), 갈래가 유한하다, 끝없는 열, **중립 항**(추상화가 아닌 항), 테이트 집합.
- **8–9단원**: 직관주의로 도출된다, "고전 논리에서 도출된다"(⊢), 배중률, 이중부정 제거, **퍼스의 법칙**(별칭 파스의 법칙), 가정의 집합, 증명 항, 델타 레덱스 / 세계, 위에 있다, 위로 닫혀 있다, 부분논리식에 대해 닫혀 있다, **Φ-세계**(책의 prime set 을 Φ 안에서 자른 것), 유한한 크립키 모형, 조건문만 쓰는 논리식, 순수한 항에 대해 닫혀 있다.

## 다른 강의와 겹치는 이름과 기호

- **뉴먼**: 뉴먼 보조정리(`newmans-lemma-for-terminating-relations`)와 소수 정리의 뉴먼의 핵·경로·타우버 정리(`newman-kernel`, `newman-contour`, `newman-tauberian-theorem`)는 다른 사람의 것이다.
- **유형**: 정보이론의 기호열의 유형 t_x 와 유형류(`type-of-a-string`), 수체의 매장의 유형 (r, s)(`signature-of-a-number-field`)와 다르다.
- **테이트**: 테이트 집합은 군 코호몰로지의 테이트 코호몰로지 군(`tate-groups-in-degrees-zero-and-minus-one`)과 다른 사람의 이름이다.
- **퍼스·파스**: "파스의 법칙"은 퍼스의 법칙의 별칭일 뿐이다. 파스발 등식, 파스칼 규칙, 파스 트리(`derivation-tree`)와 관계없다.
- **글리벤코**: `glivenko-theorem-for-propositional-logic` 과 글리벤코–칸텔리 정리(`glivenko-cantelli-theorem`)는 다른 정리이다.
- **처치·라이스·클리니**: 처치–로서 정리, 처치 숫자, 처치의 정리(`church-theorem`)는 셋 다 다르다. 스콧–커리 정리는 라이스 정리(`rice-theorem`)의 람다 항 판이고 가정이 "베타 동치에 닫혀 있다"이다. 둘째 고정점 정리(그 (1))도 클리니의 고정점 정리(`kleene-fixed-point-theorem`)와 다르다.
- **𝖪 와 정지 집합 K**: 글꼴만 다르다. 한 항목에 나란히 쓰지 않는다.
- **맥락**: 자연연역의 맥락(`natural-deduction-propositional`)은 논리식의 유한**집합**, 유형 맥락은 순서와 되풀이가 있는 **기호열**이다.
- **대입**: 람다 항의 sub_σ, 명제 논리의 sub_σ(`uniform-substitution`), 1차 논리의 A(t/x)(닫힌 항만)는 서로 다른 함수이다. 람다 항에는 닫히지 않은 항도 넣는다.
- **짝**: 항 ⟨⟨M, N⟩⟩, 상수 𝗉𝖺𝗂𝗋, 수의 함수 pair(`pairing-on-nonnegative-integers`)의 셋이다.
- **높이 h**: 축약 높이는 미르스키의 높이, 정초 관계의 높이, 나무의 높이, 에르브랑 몫 h(A) 와 다르다.
- **정규형**: 촘스키 정규형, 자유곱의 정규형, 스미스 정규형이 있으므로 "베타 정규형"이라 쓴다. **축약**은 매트로이드의 축약(`minors-of-a-matroid`), 축약가능한 공간(`contractible-space`)에도 있다.
- **다이아몬드 성질**: 관계의 것이고 면 순서격자의 것(`two-step-intervals-of-the-face-lattice`)과 다르다.

## 번호로 인용하기 좋은 사실

- **1단원**: `lambda-term` (1) 귀납 (2) 유일한 읽기 (3) 재귀 (7) **머리와 인수**. `renaming-and-simultaneous-substitution` (3) 넣기의 계산 (4) 이름 바꾸기는 모양을 지킨다 (5) 순수한 항. `composition-of-substitutions` (3)–(5) 합성 (6) **넣은 뒤의 대입** (7) 밀기와 넣기 (8) ren_ξ 의 단사 (9) 여러 겹. `free-variables-of-a-lambda-term` (1) 가장 작은 새 번호 (2) 자유 변수에서만 본다 (3) 대입한 항 (4) 닫힌 항 (5) 0번이 없는 항. `named-abstraction` (1) **두 대입을 잇는다** (2) FV (3) 본체는 하나 (5) 새 변수로 이름 붙이기 (6) 이름을 쓰는 귀납 (8) 𝖨, 𝖪, 𝖲. `substitution-lemma-for-lambda-terms` (2) 추상화 안으로(x ∉ FV(N)) (3) 없는 변수 (4) 묶인 이름 바꾸기 (6) **대입 보조정리** (8) 차례로와 한꺼번에. `alpha-equivalence-of-named-terms` (4) ≡_α ⇔ 같은 항 (5) 전단사.
- **2단원**: `confluence-of-a-relation` (5) 옮기기 (6) 다이아몬드 ⇒ 합류 (7) 사이에 낀 관계 (8) 한 걸음 이하 (9)(10) 합류의 결과 (11) 교환의 조건 (12) 합집합. `beta-reduction` (1) 한 걸음의 꼴 (2) 여러 걸음과 동치 (3) 바뀌지 않는 머리 (4) 대입 (5) 이름 바꾸기 되읽기 (6) FV 는 줄어든다 (7) 유한 개 (9) **인수 여러 개** (10) 𝖨, 𝖪, 𝖲, **Ω** (11) 베타를 포함하는 동치관계. `parallel-beta-reduction` (1) 되읽기 (3) →_β 와 ↠_β 사이 (4) 대입. `complete-development` (2) 다이아몬드. `church-rosser-theorem` 본문 **합류** (1) 공통의 항 (2) 정규형은 하나 (3)–(6) **베타 동치가 아니라는 것을 보이는 길**. `beta-normal-form` (2) 꼴 λ^m(aN_1⋯N_k) (3) 닫힌 순수한 정규형은 추상화 (4) 정규형을 갖는 성질 (5) **Ω** (6) 𝖪𝖨**Ω**. `eta-reduction` (2) 길이가 3 씩 준다 (5) 이름을 쓴 꼴 (6) 외연성 (7) 베타로는 안 된다. `church-rosser-theorem-for-beta-eta` (1) 에타와 베타 (3) 합류 (4) 정규형.
- **3단원**: `head-reduction-of-lambda-terms` (2) 맨 앞의 레덱스와 멈춘 꼴 (3) 대입과 인수 (4) 갈 길이 하나인 관계(**(iv) 끝없이 이어지는 열**) (5) 인수 여러 개. `standard-reduction-relation` (1) 되읽기 (3) 머리 축약 잇기 (5) 대입. `standardization-theorem` 본문 ↠_β = ▷_s (1) 추상화로 (2) 원자 항이 머리인 항으로 (3) 적용으로 (4) **머리 축약이 멈출 조건, 끝없으면 정규형이 없다**. `leftmost-reduction-theorem` (2) 갈 길이 하나 (3) **정규형에 닿는다** (4) 정규형의 유무. `reduction-order-and-normal-forms` (2)(3) 걸음의 수의 예.
- **4단원**: `church-numerals` (2) 꼴과 서로 다름 (3) n̄FX →_h² FⁿX (4) 셈. `booleans-and-pairs-as-lambda-terms` (1) 고르기 (2) 짝 (3) 성분 (4) **가르기** (5) 앞의 수. `lambda-definable-function` (1) 값 읽기 (3) 베타 동치인 항 (4) **전역** 함수의 합성 (5) 기본 함수와 ∅. `primitive-recursive-functions-are-lambda-definable` (1)(2). `fixed-point-combinators` (1) Θ (2)(3) 𝖸 (4) **재귀 방정식**. `head-reduction-of-a-numeral-test` (1)(2) 인수가 숫자와 베타 동치이기만 할 때. `partial-recursive-functions-are-lambda-definable` (1) 최소화 (2) **모두 λ-정의 가능**. `codes-of-lambda-terms` (1) 단사 (2) 원시 재귀 집합들 (3) put (4) ch, vl (5) inp_k. `beta-equality-is-ce` (1) 정규형의 부호 (3) lstep (4) 정규형 찾기 (5)(i)–(iv) 열거. `lambda-definable-functions-are-partial-recursive` (1) run_k (2) **일치** (3) 닫혀 있다 (4) 결정가능 집합.
- **5단원**: `scott-curry-theorem` (1) **둘째 고정점 정리** (3) 분리되지 않는다 (4) 결정가능한 것은 둘뿐 (5) 참·거짓으로 답하는 항. `undecidability-of-beta-equality` (1) 고정한 항과의 동치 (2) 두 항의 동치 (3) **정규형의 유무** (4) 계산 가능한 불변량 (5) 걸음 수의 상한 (7) 둘 다 정규형이 있을 때의 eq.
- **6단원**: `combinatory-term-and-weak-reduction` (1)(2) 귀납과 재귀 (4) 한 걸음의 꼴 (6) 대입 (7)(8) 막힌 머리와 정규형 (9) 𝐈. `weak-reduction-is-confluent` 본문 합류 (3)(4) 약한 동치가 아닌 것. `bracket-abstraction` (2) 인수를 주면 (3) 대입과 자리바꿈 (5) **조합 완전성** (6) 추상화는 =_w 를 보존하지 않는다. `combinatory-algebra` (1) 조합 완전성 (3) 원소가 둘 이상일 때 (4) CL/=_w 와 Λ/=_β (5) val. `combinatory-terms-and-lambda-terms` (2) φ 와 축약 (4) φ(ψ(M)) ↠_β M (5) ψ 와 대입 (6) 보존하지 않는 것 (7) 𝖲 와 𝖪 로 충분하다.
- **7단원**: `simply-typed-lambda-terms` (1) 네 규칙 (2) 유형에 대한 귀납 (3) 상수의 유형 늘리기 (5) 𝖨, 𝖪, 𝖲 의 유형. `generation-and-substitution-for-typing` (1) **되읽기** (2) 이름 바꾸기와 약화 (3) **대입** (4) 이름을 쓴 꼴 (5) 자기 적용. `subject-reduction` (1) 베타 (2) 에타 (3) 정규형 (4) 거꾸로는 아니다. `strongly-normalizing-term` (1) 높이 (2) 갈래가 유한할 때 (3) 정규형 ⇔ 높이 0 (4) 귀납 (5) 옮기기 (6) 끝없는 열 (7)(i)–(vii) 람다 항. `newmans-lemma-for-terminating-relations` (1) 한 원소에서 (2) **뉴먼 보조정리** (3) ν 로 견주기. `tait-reducibility-sets` (1)–(3) 세 조건 (4) 원자 항이 머리. `strong-normalization-of-simple-types` (2) 기본 보조정리 (3) **강정규화** (4) 정규형. `closed-normal-forms-of-simple-types` (1) 유형이 없는 항 (3) 닫힌 항이 없는 유형 (4) 인수 하나를 돌려주는 항 (5) (C → C) → C → C 의 닫힌 정규형.
- **8단원**: `intuitionistic-natural-deduction` (1) ⊢_i ⇒ ⊢ (2)(ii) Der_i 의 귀납 (3) 구조적 성질 (4) **규칙의 ⊢_i 판** (5) 연역 정리 (7) 대입. `intuitionistic-laws-of-negation` (2) 겹친 부정 (4) 벗기기 (5)(6) 드모르간 가운데 되는 쪽 (8) ¬¬(A ∨ ¬A) (9) 이중부정과 연결사. `classical-principles-over-intuitionistic-logic` (1) 논리식을 정했을 때 (2) **LEM, DNE, PL 을 더하면 고전 논리**. `disjunction-property-of-intuitionistic-logic` (1) **논리합 성질** (2) 도출되지 않는 법칙. `glivenko-theorem-for-propositional-logic` (1) Γ ⊢ A ⇔ Γ ⊢_i ¬¬A (2) 부정 (3) 무모순. `curry-howard-correspondence` (1) As (2) 증명 항의 되읽기 (4) **대응** (5) 항에 대해 말하는 것. `reduction-of-proof-terms` (2) βδ 의 주어 축약 (4) 베타만 (5) 델타만.
- **9단원**: `kripke-model` (1) 참의 조건 (2) 단조성 (3) 세계 하나 = 할당 (4) 부정 (5) 제한. `soundness-for-kripke-models` (2) 건전성 (3)(i)–(viii) **반례 모형이 있는 논리식** (4) 전순서인 모형. `prime-sets-of-formulas` (2) 원소 (3) 늘리기 (5) 위의 Φ-세계. `finite-kripke-completeness` (1) 진리 보조정리 (2) 반례 모형 (3) **유한 완전성**. `implicational-fragment-of-intuitionistic-logic` (2) ⊢_→ 의 성질 (4) **⊢_i, ⊢_→, ⊩ 가 같다** (5) 닫힌 정규형 (6) 퍼스의 법칙.

## 인용할 때 조심할 것

- **뉴먼 보조정리에는 "끝난다"가 필요하다.** 유형 없는 →_β 는 끝나지 않으므로 처치–로서 정리의 증명에 쓸 수 없다. 처치–로서 정리는 나란한 축약으로 증명한다.
- **λ-정의하는 항의 합성은 전역 함수일 때만 그대로 쓴다**(`lambda-definable-function` (4)). 버려지는 인수가 있으면 정규형이 없는 것이 사라진다. 부분함수의 것은 `lambda-definable-functions-are-partial-recursive` (3)이고 항의 꼴을 말하지 않는다.
- **𝖾𝗑𝗉 m̄ 0̄ 은 1̄ 이 아니라 𝖨 로 간다**(`church-numerals` (4)). n ≥ 1 일 때만 거듭제곱의 숫자이다.
- **𝖸F 가 F(𝖸F) 로 축약되는 것은 아니다**(`fixed-point-combinators` (3)). 축약이 필요하면 Θ 를 쓴다.
- **조합항의 =_w 는 추상화에 맞지 않는다.** λ^*x. 를 양쪽에 붙일 수 없고, ψ 는 베타 동치를 약한 동치로 보내지 않는다.
- **주어 확대는 성립하지 않는다**(`subject-reduction` (4)). 강정규화한다고 유형이 있는 것도 아니다(`closed-normal-forms-of-simple-types` (1)).
- **¬A 와 A → ⊥ 는 다른 논리식이다.** 서로 도출되지만(`intuitionistic-laws-of-negation` (1)) 유형으로는 같지 않아서 상수 𝗇𝖾𝗀, 𝗎𝗇𝗇𝖾𝗀 이 있다.
- **논리식 하나의 DNE 에서 그 논리식의 LEM 은 나오지 않는다**(`disjunction-property-of-intuitionistic-logic` (3)). 같아지는 것은 모든 논리식의 것을 더했을 때이다.
- **논리합 성질은 가정이 없을 때의 진술이다.**
- 글리벤코의 정리는 명제 논리의 것이다. `finite-kripke-completeness` 는 **유한한** Γ 의 것이다. 무한한 가정의 완전성은 조건문만 쓰는 논리식에서만 있다(`implicational-fragment-of-intuitionistic-logic` (4)).
- 세계가 둘인 모형으로 되는 것은 `soundness-for-kripke-models` (3)(i)–(v)이고 (vi)–(viii)은 세계 셋의 모형으로 보인다. 전순서인 모형으로는 (vi)–(viii)을 반박할 수 없다((4)).
- 다루지 않은 것: 시스템 F 와 그 밖의 다형 유형, 자연수 유형과 재귀 상수를 더한 체계, 유형 추론, 표시 의미론, 뵘의 정리, 1차 직관주의 논리, 무한한 가정의 크립키 완전성, βδ 를 섞은 축약의 강정규화(`reduction-of-proof-terms` 가 다루지 않는다고 적는다). 직관주의 도출 가능성이 결정가능하다는 것은 진술로 두지 않았다.

## 책마다 다른 것

- **항**: Selinger 와 Open Logic 은 이름 있는 항을 알파 동치로 묶고, plfa 는 맥락의 범위 안에 있는 드브라윈 항만 다루며, cslib 은 묶인 변수만 지표로 쓴다(locally nameless). 진술을 옮길 때 새 변수 조건이 달라진다.
- **조합 대수**: Selinger 는 k, s 를 자료에 넣는다. 여기는 있다는 것만 요구한다.
- **강정규화**: Selinger 는 끝없는 열이 없다는 것으로 정하고 단순 유형의 두 정리의 증명은 다른 책에 맡긴다. 여기는 길이의 상한으로 정하고 증명한다. 그 책의 유형에는 쌍과 단위 유형이 있다.
