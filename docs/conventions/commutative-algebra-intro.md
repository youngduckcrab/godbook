# 가환대수 입문 (`commutative-algebra-intro`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`. 환·아이디얼·잉여류의 바탕 약속은 `abstract-algebra.md`, 뇌터 환과 아이디얼의 연산은 `ring-theory-2.md`, 가군은 `modules-over-euclidean-domains.md`, 여러 변수의 다항식과 근기는 `groebner-bases.md` 를 따른다.

## 강의 전체에서 지킨 것

- **받아들이는 사실을 새로 두지 않았고 선택(가산·의존 선택 포함)을 쓰지 않았다.** 그래서 유한성의 가정은 "뇌터 환"이 아니라 **극대 조건**(부분가군으로 이루어진 공집합이 아닌 모든 집합에 극대 원소가 있다, `maximal-condition-on-submodules`)이다. 극대 조건 ⇒ 뇌터 환(모든 아이디얼이 유한생성)은 그 항목의 (1)이고, 거꾸로는 **가산인 환에서만** 증명했다(`countable-noetherian-ring-has-the-maximal-condition`). "R 이 뇌터 환이면"이라는 가정으로 이 강의의 정리를 부르지 않는다. 뇌터 환을 가정하는 것은 `ideals-of-a-ring-of-fractions` (7)(ii)와 가산 뇌터 환의 항목뿐이다.
- 극대 조건을 갖는다고 바로 말할 수 있는 환: 유클리드 정역·체·유한환(`maximal-condition-on-submodules` (3)), 체나 ℤ 위의 다항식환과 그 몫환(`hilbert-basis-theorem-for-the-maximal-condition` (3)(4)), 체 위의 유한생성 가환 대수(`finitely-generated-algebra` (4)), 분수환(`ideals-of-a-ring-of-fractions` (7)(i)), 극대 조건을 갖는 환의 유한 확대(`lying-over-and-going-up` (4)), 이산 값매김환(`discrete-valuation-ring` (4)(ii)), 수체의 정수환(`rings-of-integers-are-dedekind` (1)). **주 아이디얼 정역은 여기에 없다**: 주 아이디얼 정역이 극대 조건을 갖는다고 쓰지 않고 "극대 조건을 갖는 주 아이디얼 정역"이라 적는다(`krull-dimension` (2)(iii), `dedekind-domain` (2)).
- **극대 조건이 필요 없는 번호는 진술에 그렇게 적었다**: 극대인 것이 소 아이디얼이라는 것(`prime-ideals-avoiding-a-multiplicative-set` (1), `associated-prime-ideal` (3)(i)), 비교 불가능성(`incomparability-in-integral-extensions` 전부), 사슬 내리기(`dimension-of-an-integral-extension` (1)), 소 아이디얼 회피, 나카야마 보조정리. 거꾸로 누워 있기·올라가기는 **큰 환 B** 의 극대 조건을, 극대 아이디얼마다 확인하기는 **환 R** 의 극대 조건을 쓴다(가군에는 아무 가정도 없다).
- 환은 늘 **단위원을 갖는 가환환이고 1 ≠ 0** 이다. 그래서 분수환 S⁻¹R 과 분수가군은 **0 ∉ S 일 때만** 정의하고, 몫환은 진아이디얼로만 만든다. 준동형을 쓸 때마다 "1 을 1 로 보내는"을 적는다.
- 극대 아이디얼은 극대 조건을 가질 때만 있다고 말한다(`maximal-condition-on-submodules` (4)). 크룰 차원의 항목은 소 아이디얼이 없을지도 모르는 환을 따로 적는다("소 아이디얼이 있으면").
- **무한대를 값으로 쓰지 않는다.** 크룰 차원과 높이는 "유한하다/유한하지 않다"를 먼저 말하고 유한할 때만 kdim R, ht P 를 쓴다. 길이 len_R M 도 유한 길이인 가군에만 있고, 이산 값매김의 v(0)은 정하지 않는다.
- 체 k 는 아무 체이다. 대수적으로 닫힌 체를 가정한 번호는 `weak-nullstellensatz-over-an-arbitrary-field` (4), `strong-nullstellensatz-over-an-arbitrary-field` (4), `nonsingular-point-and-discrete-valuation-ring` (4)뿐이다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 아이디얼과 가군의 곱 | $IM$ | `monic-relation-of-an-endomorphism`: Σaₖxₖ(aₖ ∈ I, xₖ ∈ M) 전체. 부분가군이다. M = J 가 아이디얼이면 아이디얼의 곱 IJ 와 같다((1)(iv)). 𝔪M 도 이것이다 |
| 자기준동형의 거듭제곱 | $\varphi^e$ | 같은 항목. φ⁰ 은 항등함수. (3)은 φ 가 정하는 R[X]-가군(X·x = φ(x))이고, 유클리드 정역 위의 가군의 V_T 와 같은 꼴이다 |
| 곱셈에 닫힌 집합, 분수, 분수환 | $S$, $\frac{a}{s}$, $S^{-1}R$ | `ring-of-fractions`: **1 ∈ S 이고 0 ∉ S**. a/s = b/t 는 "u(at − bs) = 0 인 u ∈ S 가 있다"이고, 영인자가 없을 때만 at = bs 로 줄인다((1)(ii)). 정역의 S⁻¹D 는 분수체 Frac D 안으로 단사로 들어간다((6)) |
| 분수환으로 가는 준동형 | $\lambda_S$ | a 를 a/1 로. **단사가 아닐 수 있다**(핵은 (4)(i)). 분수가군의 것은 $\lambda_M$(`module-of-fractions` (1)(v)). 부호 이론의 λₙ, 대수곡선 입문의 λ_{M,N} 과 다르다 |
| 소 아이디얼·원소에서의 분수환 | $R_P$, $R_f$ | `ring-of-fractions` (7). **R_P 의 분모는 P 밖의 원소, R_f 의 분모는 f 의 거듭제곱**(모든 fⁿ ≠ 0 일 때). 가군이면 $M_P$, $M_f$, 준동형이면 $\varphi_P$. 계산가능성과 불완전성의 규칙 모음 R_P, 수리논리 입문의 규칙 모음 R_f, 게임이론 입문의 M_P(매칭)와 글자만 같다 |
| 분수가군, 옮긴 준동형, 부분가군 | $S^{-1}M$, $S^{-1}\varphi$, $S^{-1}N$ | `module-of-fractions`. S⁻¹N 은 S⁻¹M **안의** 부분가군으로 본다(`exactness-of-fractions` (2)). x/t ∈ S⁻¹N 은 "sx ∈ N 인 s ∈ S 가 있다"이고 x ∈ N 이 아니다 |
| 분수환의 아이디얼 | $S^{-1}I$, $IR_P$ | `ideals-of-a-ring-of-fractions`. 되돌린 것은 λ_S⁻¹(J)로 적고 확장·수축의 기호를 두지 않는다. 소 아이디얼이면 a/s ∈ S⁻¹P 가 a ∈ P 와 같다((3)(i)) |
| 국소환 | $(R, \mathfrak{m})$ | `local-ring`: 𝔪 = R − R^× 가 아이디얼인 환. 잉여체는 R/𝔪(자주 k 로 쓴다) |
| 연관 소 아이디얼의 집합 | $\operatorname{Ass}_R(M)$ | `associated-prime-ideal`: Ann_R(x) 꼴의 소 아이디얼 전체. 아이디얼 I 의 분해에는 Ass_R(I) 가 아니라 **Ass_R(R/I)** 를 쓴다 |
| 아이디얼을 원소로 나눈 것 | $(J : x)$ | `uniqueness-of-primary-decomposition`: {a : ax ∈ J} = Ann_R(x + J). 원소 x 에 대한 것만 정했고 (J : K)는 없다 |
| 가환환의 확대, 생성한 부분환 | $R \subseteq B$, $R[b_1, \dots, b_n]$ | `integral-element-over-a-ring`: R 은 1 을 품는 B 의 부분환. 가환 R-대수에서는 구조 사상으로 계수를 옮긴 것이고(`finitely-generated-algebra`), 포함 함수이면 두 뜻이 같다 |
| 정수적 폐포 | $\widetilde{R}$ | `integral-closure-in-a-ring` 과 `integral-extension-basic-properties` **안에서만** 쓴다. 밖에서는 "B 안의 R 의 정수적 폐포"라고 말로 적는다. 정수환은 𝒪_K |
| 가환 R-대수, 구조 사상 | $A$, $\eta$ | `finitely-generated-algebra`. η 는 단사가 아닐 수 있다. 체 위에서는 단사이므로 k ⊆ A 로 본다((6)) |
| 점이 주는 극대 아이디얼 | $\mathfrak{m}_a$ | `weak-nullstellensatz-over-an-arbitrary-field`: a ∈ Lⁿ(L 은 가환 k-대수인 체)에서 0 이 되는 다항식 전체. L 이 k 위의 유한 확대체이면 극대이다. k 밖의 점에서는 a ≠ b 인데 𝔪_a = 𝔪_b 일 수 있다 |
| 영점 집합, 소멸 아이디얼, 근기 | $\mathbf{Z}(I)$, $\operatorname{Van}$, $\operatorname{rad} I$ | 그뢰브너 기저의 것 그대로. **𝐙(I)는 kⁿ 안의 점만** 이고, Lⁿ 안의 점은 "I 의 Lⁿ 안의 영점"이라고 적는다 |
| 크룰 차원 | $\operatorname{kdim} R$ | `krull-dimension`. **dim 이나 dim R 로 쓰지 않는다.** dim_k 는 벡터공간의 차원이다. 사슬 P₀, …, Pₙ 의 길이는 n(개수보다 1 작다) |
| 소 아이디얼의 높이 | $\operatorname{ht} P$ | `height-of-a-prime-ideal`. 소 아이디얼에만 정했다(아이디얼의 높이는 없다). 근의 높이 ht(β), 나무의 높이 ht(t), 유리점의 높이와 다르다 |
| 가군의 길이 | $\operatorname{len}_R M$ | `length-of-a-module`. 환을 아래첨자로 적는다. 낱말과 식의 길이 len(w), len(s)와 다르다 |
| 기호적 거듭제곱 | $P^{(n)}$ | `symbolic-power-of-a-prime-ideal`: λ⁻¹(PⁿR_P). 괄호가 없는 Pⁿ 은 보통의 거듭제곱. 고계 도함수 f^{(k)}, 군론 2 의 G^{(k)}와 모양만 같다 |
| 이산 값매김, 값매김환, 균등화원 | $v$, $D_v$, $\pi$ | `discrete-valuation-ring`: v : L^× → ℤ 는 **전사**. π 는 이 자리에서만 균등화원이고 표준 준동형은 π_N 처럼 첨자를 단다 |
| 아이디얼에서 소 아이디얼의 지수 | $e_P(I)$ | `ideal-factorization-in-a-dedekind-domain`: ID_P = (PD_P)^e 인 e. 수체에서는 "분해에 나오는 횟수"와 같고(`rings-of-integers-are-dedekind` (2)), 대수적 정수론 2 의 분기 지수 e_P 는 e_P(ι(p)𝒪_K)이다. 인수가 I 인지 꼭 적는다 |

**항목 안에서만 쓰는 이름**: 거듭제곱을 더해 모닉으로 만들기의 w(α), σ, α\*, e, c, N(`nagata-change-of-variables`), 좌표로 생성한 𝔭ᵢ(`dimension-of-a-polynomial-ring-over-a-field`), 준소 분해의 예의 Q_λ, Q′(`primary-decomposition-examples` (1)), 부분체 K_φ(`integrally-closed-domain` (1)), 최소 생성계의 개수 d 와 x̄(`minimal-generators-over-a-local-ring`). 밖에서 쓰려면 다시 정한다.

부정원은 X₁, …, Xₙ 이고 둘이나 셋이면 X, Y, Z 로 쓴다. 몫환의 잉여류는 소문자 x, y, z 이다. 체 위의 대수는 A, 환의 확대에서 큰 환은 B, 정역은 D, 소 아이디얼은 P, Q, 극대 아이디얼은 𝔪, 𝔫 이다.

## 용어

- 1단원: **극대 조건**, **뇌터 귀납법**(`maximal-condition-on-submodules` (5)), **곱** IM. "뇌터 가군"이라는 말은 쓰지 않고 "극대 조건을 갖는 가군"이라 한다. 나카야마 보조정리의 가정은 "모든 a ∈ I 에서 1 − a 가 가역원"이고 야콥슨 근기라는 말은 쓰지 않는다(비가환환의 제이컵슨 근기는 `jacobson-radical`, 그 나카야마 보조정리는 `radical-and-simple-modules` (4)).
- 2단원: **곱셈에 닫힌 집합**, **분수**, **분수환**, **분수가군**, **국소환**, **잉여체**, **최소 생성계**. "국소화"는 분수환 항목에서 같은 뜻의 다른 이름으로만 소개하고 본문의 말은 분수환이다. "최소 생성계"는 **길이가 d 인 생성하는 열**이고, 국소환 위에서만 "더 뺄 수 없는 생성하는 열"과 같다(`minimal-generators-over-a-local-ring` (3)(ii), (6)).
- 3단원: **I 위의 극소 소 아이디얼**, **R 의 극소 소 아이디얼**({0} 위의 것), **연관 소 아이디얼**, **준소 아이디얼**, **P-준소**, **교기약 아이디얼**, **준소 분해**, **군더더기 없는**. 준소 아이디얼은 진아이디얼이다. "소 아이디얼의 거듭제곱"과 "준소 아이디얼"은 어느 쪽으로도 같지 않다(`primary-ideal` (6), `primary-decomposition-examples` (4)). '고립 성분'은 별칭에만, '묻힌 성분'은 별칭과 설명 글에만 있고 진술에서는 "극소가 아닌/극소인 P_i 에 딸린 Q_i"라고 적는다.
- 4단원: **가환환의 확대**, **R 위에서 정수적**, **정수적 관계식**, **정수적 확대**, **유한 확대**, **정수적 폐포**, **B 안에서 정수적으로 닫혀 있다**, **정수적으로 닫힌 정역**, **P 위에 있다**. "정규"라는 말은 정역에 쓰지 않는다(별칭에만 있다). 유한 확대는 **가군으로** 유한생성이라는 뜻이고 체이면 다항식환과 체의 유한 확대와 같다(`integral-element-over-a-ring` (5)(ii)).
- 5단원: **가환 R-대수**, **구조 사상**, **R-대수 준동형**, **유한생성** 가환 R-대수, **k 위의 유한 확대체**, **뇌터 정규화**(열 y₁, …, y_d 의 이름이다), **I 의 Lⁿ 안의 영점**. 대수로 유한생성과 가군으로 유한생성을 늘 구별해 적는다(`finitely-generated-algebra` (5)).
- 6단원: **소 아이디얼의 사슬**, **크룰 차원**, **높이**, **k 위에서 대수적으로 독립**. "초월차수"는 쓰지 않는다(`dimension-and-algebraic-independence` (2)가 그 구실을 한다).
- 7단원: **단순 가군**, **부분가군의 사슬**({0} 에서 시작해 M 에서 끝나고 이웃한 둘이 다르다), **세분**, **조성열**, **유한 길이인 가군**, **길이**, **극소 조건**, 환이 **유한 길이이다**, **기호적 거듭제곱**. "아르틴 환"은 별칭에만 있고 본문은 "유한 길이인 환"이다. 극소 조건만으로 유한 길이가 된다고 쓰지 않는다.
- 8단원: **이산 값매김환**, **균등화원**, **이산 값매김**, D 의 **값매김**, **데데킨트 정역**(체도 넣는다), **I 에서 P 의 지수**. 이산 값매김환은 체가 아니다.

## 다른 강의와 겹치는 이름

- **준소 분해**: 선형대수 4 의 `generalized-eigenspace-decomposition`(벡터공간을 일반화된 고유공간의 직합으로)도 별칭이 준소 분해이다. 여기의 것은 아이디얼을 교집합으로 쓰는 것이다.
- **영점정리**: 그뢰브너 기저의 `weak-nullstellensatz`, `strong-nullstellensatz` 는 ℂ 위, 모형론 입문의 `nullstellensatz-over-algebraically-closed-fields` 는 대수적으로 닫힌 체 위, 이 강의의 `weak-nullstellensatz-over-an-arbitrary-field`, `strong-nullstellensatz-over-an-arbitrary-field` 는 아무 체 위의 것이다. 링크할 때 어느 것인지 표시 글에 적는다.
- **힐베르트 기저 정리**: 환론 2 의 것은 뇌터 환(유한생성)에 대한 것이고, 여기의 것은 극대 조건에 대한 것이다. 둘은 서로를 바로 주지 않는다.
- **잉여체와 잔류체**: 국소환의 R/𝔪 은 잉여체, 대수적 정수론 2 의 𝒪_K/P 는 잔류체이다. `local-ring` (4)에 의해 P 가 극대이면 R/P ≅ R_P/PR_P 이다.
- **조성열**: 군론 3 의 `composition-series` 는 군의 것. 아벨군을 ℤ-가군으로 보면 같다(`composition-series-of-a-module` (5)). 군의 부분정규열은 되풀이를 허락하지만 부분가군의 사슬은 이웃한 둘이 다르다.
- **사슬**: 소 아이디얼의 사슬, 부분가군의 사슬은 유한 열이고 집합론 기초의 사슬(전순서인 부분집합), 단체 호몰로지 입문의 사슬(p-사슬)과 다르다. **세분**은 적분의 분할의 세분과 다르다.
- **대수적으로 독립**: 초월수 입문의 것은 ℂ 안에서 ι(ℚ) 위의 것이고 여기의 특수한 경우이다(`dimension-and-algebraic-independence` 의 정의 끝).
- **대수**: 가환 R-대수는 σ-대수, 리 대수와 관계없다. **정규화**(뇌터 정규화)는 벡터를 길이 1 로 만드는 정규화, 복소해석학 3 의 정규화한 단엽함수와 관계없다. **뇌터 정리**(변분법 입문)는 다른 정리이다.
- **국소–대역 원리**(`local-global-principle-for-modules` 의 별칭)는 푸리에 급수의 국소화 원리와 다르다.
- **케일리–해밀턴**: `monic-relation-of-an-endomorphism` (2)는 행렬식 없이 "모닉 관계식이 있다"만 말한다. 특성다항식을 대입하면 0 이라는 정리가 아니다.
- **p의 지수**: p진수 입문의 "x 에서 p의 지수"가 ℤ̂_p 의 값매김이다(`rings-of-integers-are-dedekind` (3)).
- **볼록다포체와 격자점 세기**(`convex-polytopes-and-lattice-points.md`)와 겹치는 것: 그 강의의 **높이**는 ℝ^{n+1} 의 점의 마지막 좌표이다(`lattice-polytope-and-counting-function` (4)). 소 아이디얼의 높이와 관계없다.
- 가군 2(`modules-2.md`)와 겹치는 것: 가환환의 확대, 그 강의의 가군의 **확대**(`extensions-of-modules`)와 **스칼라의 확대**(`extension-of-scalars`)는 서로 다르다. 그 강의의 **R-대수**(`tensor-algebra`)는 가환이 아니어도 된다. S 는 그 강의에서 대개 환이고 `tensor-product-and-fractions` 에서만 곱셈에 닫힌 집합이다.
- 미분체와 초등함수로 적분하기(`differential-fields-and-elementary-integration.md`)와 겹치는 것: 표수 0 인 체의 이산 값매김환을 유한 확대로 늘이는 것과 **분기 지수** e(`extension-of-a-discrete-valuation-ring`)가 그 강의에 있다. 거기의 W 는 늘인 값매김환, w 는 그 값매김이다. **극대 미분 아이디얼**(`simple-differential-ring`)은 극대 아이디얼이 아닐 수 있다.
- 퀴버의 표현론 입문(`quiver-representations-intro.md`)과 겹치는 것: 그 강의의 **국소환**(`local-endomorphism-ring`)은 비가환환도 포함하고 가역원이 아닌 두 원소의 합으로 정한다. 크룰–슈미트 정리는 크룰 차원과 관계없다.
- 수리생물학 입문(`mathematical-biology-intro.md`)과 겹치는 것: **영속적**(`average-lyapunov-function`)은 해가 경계에서 떨어져 있다는 말이고 극대 조건의 `permanence-of-the-maximal-condition` 과 관계없다.

## 증명되어 번호로 인용하는 것

가환대수 입문 1단원(극대 조건과 나카야마 보조정리)에서 증명되어 번호로 인용하는 것: `maximal-condition-on-submodules`의 (1)–(7) ((1) 부분가군이 모두 유한생성, 뇌터 환 (2) 오름차순 열이 멈춘다 (3) 유한·유클리드 정역 (4) 진아이디얼을 포함하는 극대 아이디얼 (5) 뇌터 귀납법 (6) 주어진 원소 위의 극대 원소 (7) 전사와 동형), `permanence-of-the-maximal-condition`의 (1)–(6) ((1) 부분가군·몫가군 (2) 확장 (3) 유한 직합, (ii) 유한생성 가군 (4) 몫환 (5) 가군으로 유한생성인 환 (6) 스칼라의 제한), `hilbert-basis-theorem-for-the-maximal-condition`의 (1)–(4) ((1) R[X] (2) 부정원 n개와 몫환 (3) 체 위 (4) ℤ 위), `countable-noetherian-ring-has-the-maximal-condition`의 (1)(2), `monic-relation-of-an-endomorphism`의 (1)–(3) ((1)(i)–(v) IM 의 성질 (2) φ(M) ⊆ IM 이면 a_e ∈ I^{D−e} 인 모닉 관계식 (3) R[X]-가군), `nakayama-lemma`의 (1)–(6) ((1) (1 − a)M = 0 인 a ∈ I (2) M = 0 (3) M = N + IM 이면 M = N (4) 생성원 들어 올리기 (5) ℚ 의 반례 (6) 부분가군 P 만 유한생성일 때), `surjective-endomorphism-of-a-finitely-generated-module`의 (1)–(3) ((1) 전사이면 동형 (2) Rⁿ 을 생성하는 n개는 기저 (3) 기저의 길이는 하나).

가환대수 입문 2단원(분수환과 국소환)에서 증명되어 번호로 인용하는 것: `ring-of-fractions`의 (1)–(8) ((1) 같음 (2) 연산 (3) 환, (ii) 0 인 분수, (iii) 공통 분모 (4) λ_S, (i) 핵, (iii) 가역원 (5) 가역원만 분모 (6) 정역 (7) R_P, R_f (8) ℤ₆), `universal-property-of-the-ring-of-fractions`의 (1)–(5) ((1) 뻗기 (2) 분수환 알아보기 (3) 분수환 사이의 준동형 (4) 두 번 만든 분수 (5) R_f ≅ R[X]/(fX − 1)), `module-of-fractions`의 (1)–(6) ((1) 잘 정해짐, (ii) 0 인 분수, (iii) 공통 분모 (2) 준동형 옮기기 (3) 뻗기 (4) 생성, (ii) 영가군 (5) Rⁿ (6) 더 큰 환), `exactness-of-fractions`의 (1)–(5) ((1) 완전열 (2) 부분가군·몫가군 (3) 합·유한 교집합·핵·상 (4) IM 과 소멸 아이디얼 (5) 모든 부분가군은 S⁻¹N 꼴), `ideals-of-a-ring-of-fractions`의 (1)–(7) ((2) 진아이디얼 (3) 소 아이디얼의 대응, (iii) R_P 의 소 아이디얼 (4) 몫환 (5) 연산과 근기 (6) 소 아이디얼에서 다시 분수 (7) 극대 조건·뇌터 환·주 아이디얼 정역), `local-ring`의 (1)–(7) ((1) 판정 네 가지 (2) 하나뿐인 극대 아이디얼 (3) 극대 조건 아래의 역 (4) R_P 와 잉여체 (5) 나카야마의 꼴 (6) rad I 가 극대인 몫환 (7) 예), `minimal-generators-over-a-local-ring`의 (1)–(6) ((2) M/𝔪M 으로 판정 (3) 최소 개수 (4) 영가군 (5) 𝔪 의 생성원과 𝔪/𝔪² (6) ℤ 의 반례), `local-global-principle-for-modules`의 (1)–(5) ((1) 원소 (2) 영가군 (3) 부분가군 (4) 단사·전사·동형 (5) 정역 D 는 D_𝔪 의 교집합).

가환대수 입문 3단원(소 아이디얼과 준소 분해)에서 증명되어 번호로 인용하는 것: `prime-ideals-avoiding-a-multiplicative-set`의 (1)–(3) ((1) 극대인 것은 소 아이디얼(가정 없음) (2) 있음 (3) rad I 는 소 아이디얼의 교집합), `minimal-prime-ideals`의 (1)–(4) ((1) 소 아이디얼의 곱이 I 안에 (2) 유한 개이고 하나 이상 (3) 근기와 (rad I)ⁿ ⊆ I (4) 예), `prime-avoidance`의 (1)–(3) (소가 아닌 것은 많아야 둘. (3) 셋이면 거짓인 예), `associated-prime-ideal`의 (1)–(5) ((1) R/P (2) 부분가군·몫가군·직합 (3) 있음 (4) 0 이 아닌 원소를 소멸시키는 스칼라 (5) 분수가군), `prime-filtration-of-a-module`의 (1)–(3) ((1) 몫이 R/Pᵢ 인 열 (2) 연관 소 아이디얼은 유한 개 (3) Ann 위의 극소 소 아이디얼은 연관), `primary-ideal`의 (1)–(6) ((1) 근기는 소 아이디얼 (2) 근기가 극대이면 준소 (3) 교집합 (4) Ass(R/I) = {P} (5) 주 아이디얼 정역 (6) P² 이 준소가 아닌 예), `existence-of-primary-decomposition`의 (1)–(4) ((1) 교기약 아이디얼의 교집합 (2) 교기약이면 준소 (3) 라스커–뇌터 정리 (4) 근기 아이디얼), `uniqueness-of-primary-decomposition`의 (1)–(3) ((1) 근기의 집합 = Ass_R(R/I) (2) 극소인 것 (3) 극소인 자리의 성분), `primary-decomposition-examples`의 (1)–(4) ((1) X²A + XYA 의 여러 분해 (2) nℤ (3) XYA (4) 거듭제곱이 아닌 준소 아이디얼).

가환대수 입문 4단원(정수적 확대)에서 증명되어 번호로 인용하는 것: `integral-element-over-a-ring`의 (1)–(6) ((1) 생성한 부분환 (2) 판정 네 가지 (3) 유한 확대와 정수적 확대, (iv) 유한 확대의 추이성 (4) IB 의 원소의 관계식, IB ∩ R ⊆ rad I (5) 대수적·유한 확대·대수적 정수와의 관계 (6) 준동형), `integral-closure-in-a-ring`의 (1)–(5) ((1) 부분환 (2) 추이성 (3) 폐포의 폐포 (4) 사이의 환 (5) 𝒪_K), `integral-extension-basic-properties`의 (1)–(4) ((1) 몫환 (2) 분수환 (3) R 에 드는 0 이 아닌 배수 (4) 한쪽이 체이면 다른 쪽도), `integrally-closed-domain`의 (1)–(8) ((1) 다른 체 안에서 (2) 체 (3) 유일 인수분해 정역·주 아이디얼 정역 (4) 분수환 (5) 극대 아이디얼마다(극대 조건) (6) 최소다항식의 계수 (7) 체 안의 정수적 폐포 (8) 닫혀 있지 않은 예), `lying-over-and-going-up`의 (1)–(4) ((1) J 를 품고 P 위에 있는 것 (2) 누워 있기 (3) 올라가기 (4) B 가 극대 조건을 갖는 경우), `incomparability-in-integral-extensions`의 (1)–(4) ((2) 비교 불가능성 (3) 극대 아이디얼 (4) 정역의 아이디얼은 R 과 {0} 아니게 만난다), `integral-extension-examples`의 (1)–(4) ((1) ℤ[i] (2) X² 과 X³ (3) X² (4) 정수적이 아닌 확대).

가환대수 입문 5단원(뇌터 정규화와 영점정리)에서 증명되어 번호로 인용하는 것: `finitely-generated-algebra`의 (1)–(6) ((1) 대입 준동형 (2) 다항식환의 몫환 (3) 몫환·A_g·이어 붙이기 (4) 극대 조건 (5) 가군으로 유한생성과의 차이 (6) 체 위, (iii) 유한 확대체, (iv) 사이의 환은 체), `nagata-change-of-variables`의 (1)–(4) ((2) 모닉이 된다 (4) k[X]/f 는 다항식환의 유한 확대), `noether-normalization`의 (1)–(3) ((1) 존재, d ≤ n (2) 관계식이 있으면 d ≤ n − 1 (3) d = 0), `zariski-lemma`의 (1)–(4) ((1) 유한생성 대수인 체 (2) 잉여환 (3) 극대 아이디얼의 역상은 극대 (4) 체가 아닌 환의 반례), `weak-nullstellensatz-over-an-arbitrary-field`의 (1)–(5) ((1)(2) 극대 아이디얼은 유한 확대체의 점에서 온다 (3) 약한 영점정리 (4) 대수적으로 닫힌 체 (5) 한 부정원과 역), `strong-nullstellensatz-over-an-arbitrary-field`의 (1)–(5) ((1) rad J 는 극대 아이디얼의 교집합 (2) J 가 {0} 이거나 소 아이디얼인 경우 (3) 강한 영점정리 (4) 대수적으로 닫힌 체 (5) 체가 아닌 환의 반례), `nullstellensatz-over-non-closed-fields-examples`의 (1)–(5) ((1) 𝔪_a = 𝔪_b 의 판정 (2)(3) 실수체 (4) X² + Y² (5) 원소가 둘인 체).

가환대수 입문 6단원(크룰 차원)에서 증명되어 번호로 인용하는 것: `krull-dimension`의 (1)–(5) ((1) 세 경우 (2) 체 0, 유한환 0, 극대 조건을 갖고 체가 아닌 주 아이디얼 정역 1 (3) 크룰 차원이 0인 환 (4) 몫환·분수환, (iii) 정역에서는 1 이상 준다 (5) 극소 소 아이디얼로 나누기), `dimension-of-an-integral-extension`의 (1)–(3) ((1) kdim B ≤ kdim R(가정 없음) (2) B 가 극대 조건을 가지면 같다 (3) 유한 확대), `dimension-of-a-polynomial-ring-over-a-field`의 (1)–(3) ((1) 좌표의 사슬 (2) kdim k[X₁, …, Xₙ] = n (3) 유한생성 대수는 n 이하), `dimension-and-algebraic-independence`의 (1)–(5) ((1) 뇌터 정규화의 길이 = kdim (2) 독립인 열의 가장 큰 길이 (3) 생성원의 개수 (4) 포함되는 대수 (5) kdim 0 과 유한차원), `height-of-a-prime-ideal`의 (1)–(6) ((1) ht P = kdim R_P (2) 높이 0 (3) 커지면 높아진다 (4) (ii) ht P + kdim R/P ≤ kdim R (5) 좌표로 생성한 것 (6) 유일 인수분해 정역의 높이 1), `dimension-of-a-hypersurface`의 (1)–(4) ((1) kdim P/fP = n − 1 (2) 기약 다항식과 극소 소 아이디얼 (3) k[X, Y] 의 소 아이디얼 세 가지 (4) 평면곡선의 환).

가환대수 입문 7단원(유한 길이와 주 아이디얼 정리)에서 증명되어 번호로 인용하는 것: `composition-series-of-a-module`의 (1)–(5) ((1) 단순 가군 ≅ R/𝔪 (2) 조성열의 판정 (3) 이어 붙이기와 쪼개기 (4) 체 (5) 아벨군), `length-of-a-module`의 (1)–(6) ((1) 조성열의 길이는 하나 (2) 조성열로 세분 (3) 덧셈 (4) 길이가 같으면 전체 (5) 동형과 스칼라, (iii) 𝔪M = 0 이면 차원 (6) 오르는 열도 내려가는 열도 멈춘다), `finite-length-criterion`의 (1)–(3) ((1) 극대 조건과 극소 조건 (2) Ann 을 품는 소 아이디얼이 모두 극대 (3) 체), `rings-of-finite-length`의 (1)–(6) ((1) 극대 조건과 kdim R = 0 (2) 소 아이디얼은 유한 개 (3) 국소환의 직곱 (4) 국소환이면 𝔪ⁿ = 0 (5) 체 위의 유한생성 대수 (6) 예), `symbolic-power-of-a-prime-ideal`의 (1)–(4) ((1) λ⁻¹(PⁿR_P) (2) Pⁿ 을 포함하는 가장 작은 P-준소 (3) 극대이면 Pⁿ (4) P^{(2)} ≠ P²), `krull-principal-ideal-theorem`의 (1)–(3) ((1) ht P ≤ 1 (2) 영인자가 아니면 1 (3) Q 와 P 사이), `krull-height-theorem`의 (1)–(4) ((1) ht P ≤ r (2) 높이는 유한 (3) 국소환의 kdim R = ht 𝔪 ≤ dim 𝔪/𝔪² (4) 소 아이디얼의 내려가는 열은 멈춘다).

가환대수 입문 8단원(이산 값매김환과 데데킨트 정역)에서 증명되어 번호로 인용하는 것: `discrete-valuation-ring`의 (1)–(5) ((1) 지수는 하나 (2) 값매김 (3) D_v (4) 아이디얼, (ii) 유클리드 정역·극대 조건, (iii) 국소환, kdim 1 (5) 유일 인수분해 정역의 B_P), `characterizations-of-discrete-valuation-rings`의 (가)–(바) (번호가 아니라 글자이다. (나) 𝔪 이 주 아이디얼 (다) 주 아이디얼 정역 (라) 정수적으로 닫혔고 소 아이디얼이 둘 (마) 아이디얼이 𝔪ⁿ (바) dim 𝔪/𝔪² = 1), `dedekind-domain`의 (1)–(4) ((1) D_P 가 이산 값매김환 (2) 예 (3) 분수환 (4) kdim ≤ 1), `ideal-factorization-in-a-dedekind-domain`의 (1)–(6) ((1) 유일 분해 (2) 지수로 읽기, (ii) 포함과 나눔 (3) 소거 (4) 준소 분해 (5) 유일 인수분해 정역 ⇔ 주 아이디얼 정역 (6) 원소 둘로 생성), `nonsingular-point-and-discrete-valuation-ring`의 (1)–(4) ((1) 편도함수로 판정 (2) 균등화원 (3) 단순점 (4) 대수적으로 닫힌 체에서 데데킨트), `rings-of-integers-are-dedekind`의 (1)–(4) ((1) 𝒪_K (2) e_P(I)는 나오는 횟수 (3) ℤ̂_p (4) ι(ℤ)[√−3]).

## 다루지 않은 것과 조심할 것

- 강의에 없는 것: 내려가기 정리, 정칙 국소환, 힐베르트 다항식, 완비화, 소 아이디얼 전체의 위상(Spec. kⁿ 의 자리스키 위상은 대수기하 입문 `zariski-topology` 에 있다), 텐서곱으로 본 분수가군, 야콥슨 근기(비가환환 입문의 `jacobson-radical` 에 있다), 초월 기저, 일반 값매김환, 분수 아이디얼, 극소 조건만으로 환이 유한 길이라는 것.
- **ht P + kdim R/P 는 kdim R 이하**라고만 쓴다(`height-of-a-prime-ideal` (4)(ii)). 등호는 기약 다항식의 fP(`dimension-of-a-hypersurface` (2)(i))처럼 증명한 경우에만 쓴다. **R 이 체 위의 유한생성 정역이면 등호이다**: 대수기하 입문 `height-and-dimension-in-affine-domains` (1)(극대 아이디얼의 높이는 (2)), 원소 하나 위의 극소 소 아이디얼은 `minimal-primes-over-an-element-of-an-affine-domain` (2). 정역이 아니면 `height-and-dimension-in-affine-domains` (4)를 본다. "식 하나로 자르면 크룰 차원이 많아야 하나 준다"는 일반의 환에서 거짓이다: V 가 ℤ 의 2ℤ 에서의 분수환이고 x = 2X − 1 이면 V[X] 의 크룰 차원은 2 인데 V[X]/(x) ≅ ℚ 이다(`krull-principal-ideal-theorem` 의 예).
- 극대 아이디얼의 역상이 극대라는 것은 체 위의 유한생성 대수로 가는 준동형에서만이다(`zariski-lemma` (3)(4)).
- rad J 가 **극대** 아이디얼의 교집합이라는 것은 체 위의 유한생성 대수에서만이고, **소** 아이디얼의 교집합이라는 것은 극대 조건을 갖는 모든 환에서이다.
- "정수적 확대이면 유한 확대"라고 쓰지 않는다. 유한 확대이려면 유한 개의 정수적인 원소로 생성되어야 한다(`integral-element-over-a-ring` (3)(iii)).
- 정수환이 데데킨트 정역이라는 것은 대수적 정수론 2 에서 증명한 사실을 이 강의의 말로 옮긴 것이다. 대수적 정수론 2 의 항목에서는 이 강의의 정리를 인용하지 않는다.

## 책마다 다른 것

- **환**: Stacks Project 의 Commutative Algebra 는 영환도 환으로 센다. 이 강의는 1 ≠ 0 이므로 S⁻¹R 에 0 ∉ S, 몫환에 진아이디얼이라는 조건이 붙는다.
- **뇌터 환**: Stacks 와 mathlib 는 모든 아이디얼(부분가군)이 유한생성이라는 뜻으로 정하고 오름차순 열 조건이나 극대 조건과 같다고 한다. 그 책들의 "Noetherian"은 이 강의에서 "극대 조건을 갖는"으로 옮긴다.
- **국소환**: Stacks 는 극대 아이디얼이 정확히 하나인 환이다. 이 강의는 가역원이 아닌 원소 전체가 아이디얼인 환이고, 두 뜻이 같다는 것은 극대 조건 아래에서만 증명했다(`local-ring` (2)(3)).
- **준소 아이디얼**: Stevens 의 정의(Definition 6.1, p.20)는 진아이디얼이라는 조건을 적지 않는다. mathlib 의 판정에는 I ≠ ⊤ 가 들어 있다. 이 강의는 진아이디얼만 준소라 한다.
- **차원·높이·길이**: Stacks 는 상한으로 정해 무한도 값으로 쓰고, mathlib 의 크룰 차원은 ±∞ 를 더한 값을 갖는다. 이 강의는 유한할 때만 값을 준다.
- **아르틴 환**: Stacks 는 아이디얼의 내림차순 열 조건으로 정한다. 이 강의는 그 이름 대신 유한 길이인 환을 쓴다.
- **기호적 거듭제곱**: Stacks 는 R → R_P/PⁿR_P 의 핵으로 정한다. `symbolic-power-of-a-prime-ideal` (1)에 의해 같다.
- **이산 값매김환**: Stacks 는 값의 군이 ℤ 인 값매김환으로 정한다. 이 강의는 a = uπⁿ 으로 정하고 값매김은 (2)에서 얻는다.
- **데데킨트 정역**: Stacks 는 {0} 이 아닌 아이디얼이 소 아이디얼의 곱으로 하나로 분해되는 정역으로 정한다. 이 강의는 세 조건(극대 조건, 정수적으로 닫힘, {0} 이 아닌 소 아이디얼이 극대)으로 정하고 분해는 정리이다. 이 강의에서 거꾸로(분해가 있으면 데데킨트)는 증명하지 않았다.
- **뇌터 정규화의 변수**: mathlib 는 첫 변수에 대해 모닉으로 만들고, 이 강의는 마지막 부정원 Xₙ 에 대해 모닉으로 만든다. X_i 를 X_i + X_n^{N^i} 으로 보낸다.
