# 복소해석 3: 등각사상과 리만 사상 정리 (`complex-analysis-3`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 복소해석 3(8개 단원, 55개 항목, 모두 complex-analysis). **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택과 의존 선택 포함)와 조르당 곡선 정리를 쓰지 않았다.** 그래서 보통 책과 다른 곳이 있다.
  - **리만 사상 정리**는 극값을 이루는 함수를 고르는 대신, 다음 함수가 식으로 정해지는 **제곱근 반복의 열**로 증명한다(`koebe-sequence`, `riemann-mapping-theorem`). 몽텔 정리를 쓰지 않는다. 극값 성질은 뒤의 `extremal-property-of-the-riemann-map` 이 따름으로 준다.
  - **정규족의 역**("정규족이면 국소 유계")은 **함수열의 꼴로만** 진술한다(`montel-theorem` (2)). 함수족의 역을 이 사이트의 정리로 적지 않고, "선택 없이는 안 된다"고도 쓰지 않는다.
  - **단일연결 영역의 코시 정리**는 국소 원시함수가 만드는 피복 공간 Y_f 의 들어올림으로 한다(`covering-of-local-primitives`). 피복은 선택 없이 식으로 정해진다.
  - **면적 정리**는 그린 정리나 단순 닫힌 곡선 없이 원환의 상의 넓이로 한다.
- **"등각사상"을 정의하지 않는다**(강의 제목과 책의 이름으로만). 정칙인 전단사는 **쌍정칙 함수**이고 미분계수가 0 이 아닌 것은 그대로 적는다. 곡면의 미분기하의 **등각 매개화**(`angle-and-orthogonal-parametrization`)는 곡면의 매개화에 대한 다른 말이다.
- **단일연결은 언제나 `simply-connected-space` 의 뜻**(경로연결이고 닫힌 경로가 한 점으로 줄어든다)이고, **단일연결 영역**은 그런 열린집합이다(`cauchy-theorem-for-simply-connected-regions`). **공집합도 단일연결 영역이다.** 영역도 공집합을 허락하므로 필요한 정리는 "공집합이 아닌"을 밝힌다. 공집합과 평면 전체의 자리는 `characterizations-of-simply-connected-regions` (2)(3)이 정리한다.
- 확장된 복소평면은 복소수 위의 사영직선 ℙ¹(ℂ) 이고(대수곡선 입문의 것) 새로 만들지 않는다. **기호 ∞ 를 점의 이름으로 쓰지 않는다**([1 : 0] 은 "ℙ¹(ℂ) 의 무한원점"). ℂ ⊆ ℙ¹(ℂ) 로 보지 않고 𝚥(z) = [z : 1] 로 옮긴다. ℝ ⊆ ℂ 로도 보지 않고 ι 로 옮긴다.
- **∏_{n=1}^∞ 는 절대수렴할 때만 쓴다**(`infinite-product`). 부분곱이 수렴하기만 하는 것은 무한곱이라 하지 않고 극한으로 적는다. 앞 강의가 부분곱의 극한으로 적은 곱(사인, 월리스, 𝚫, 오일러 곱)과의 일치는 `infinite-product-examples` 에 있다.
- **유리형 함수는 극에서 값을 갖지 않는다**(`meromorphic-function`). 정의역은 G − S 이고, 합과 곱은 (3)의 "극만 남기기"를 거친 것이다. ℙ¹(ℂ) 값 함수로 보지 않는다.
- **다루지 않은 것**: 쌍정칙 함수의 경계까지의 연장(카라테오도리), 감는 수로 진술한 일반 코시 정리와 유수 정리, 여집합의 연결성으로 하는 단일연결의 판정(이 셋은 뒤의 강의 '조르당 곡선 정리와 평면의 위상' 3–5단원에 있다. 판정은 ℂ − U 의 성분으로 진술한다), 슈바르츠–크리스토펠 공식, 단일연결이 아닌 영역의 분류, 균일화 정리와 리만 곡면, 룽게 정리, ℂ 아닌 열린집합의 곱 정리와 미타그레플레르 정리, 정함수의 차수와 아다마르의 분해, 피카르 정리, 비버바흐 추측의 일반항(\|a_n\| ≤ n), 디리클레 문제(편미분방정식 입문에 원판·직사각형·반평면의 것이 있다). `missing-tools.md` 에 한 줄로 있다.
- 주 출처 Lebl 의 *Guide to Cultivating Complex Analysis* 는 ∞ 를 점으로 쓴다. 책의 증명은 극값 함수의 길이고 그것은 출처의 말로만 적는다. Qu 는 후르비츠·몽텔·리만 사상·비탈리를 진술만 한다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 단위 원판, 자기동형군 | $\mathbb{D}$, $\operatorname{Bih}(G)$ | `biholomorphic-function`. 𝔻 = B(0, 1), **열린 원판만**. Bih(G) 는 G 의 쌍정칙 자기동형 전체의 군. 푸리에 급수의 디리클레 핵 D_N 과 다르다. Aut 은 체(다항식환과 체), 군(군론 3), 리 대수(리 대수와 근계)의 자기동형군에만 쓴다 |
| 두 복소수 사이의 각, 방향의 비 | $\angle(v, w)$, $\operatorname{dir}(v, w) = \overline{v}w/(\lvert v\rvert\lvert w\rvert)$ | `holomorphic-functions-preserve-angles`. 각에는 방향이 없고 dir 에는 있다 |
| 띠, 부채꼴 | $\operatorname{Strip}(\alpha, \beta)$, $\operatorname{Sect}(\alpha, \beta)$ | `elementary-biholomorphic-maps`. α < Im z < β 와 r exp(iθ)(α < θ < β). 0 은 부채꼴에 들지 않는다 |
| 쾨베 함수, 돌린 것 | $\mathsf{k}(z) = z/(1 - z)^2$, $\mathsf{k}_\lambda(z) = z/(1 - \lambda z)^2$ | `elementary-biholomorphic-maps` (5), `bieberbach-second-coefficient`. \|λ\| = 1, 𝗄₁ = 𝗄 |
| 확장된 복소평면, 거리 | $\mathbb{P}^1(\mathbb{C})$, $\jmath(z) = [z : 1]$, $d_{\mathbb{P}}$, $\operatorname{Sph}$ | `extended-complex-plane`. d_ℙ ≤ 1 이고 Sph : ℙ¹(ℂ) → 𝕊² 는 거리를 2배로 한다. 확률 ℙ, 소체 ℙ_F 와 다르다. **ℙ¹(ℂ) 의 무한원점** [1 : 0] 은 사영평면의 무한원점, 타원곡선의 무한원점 𝐨 와 다른 대상 |
| 뫼비우스 변환 | $NP = [Nv]$, $N \in GL_2(\mathbb{C})$ | `moebius-transformation`. 행렬이 정하는 ℙ¹(ℂ) 위의 함수. ℂ 위의 식 (az + b)/(cz + d) 는 (1), (6). T_β, D_α, R, U, f 는 그 항목 안에서만 |
| 교차비 | $(P_1, P_2; P_3, P_4)$ | `cross-ratio`. = [det(v, u)det(w, t) : det(w, u)det(v, t)] (P₁ = [v], P₂ = [w], P₃ = [u], P₄ = [t]). 복소수에서는 (z₃ − z₁)(z₄ − z₂)/((z₃ − z₂)(z₄ − z₁)). **(P, P₂; P₃, P₄) 는 P₂, P₃, P₄ 를 1, 0, 무한원점으로 보낸다. 차례는 Lebl 과 같고 Beck 과 다르다** |
| ℙ¹(ℂ) 의 원 | $\operatorname{Zer}(H)$ | `generalized-circle`. det H < 0 인 2 × 2 에르미트 행렬. ℂ 의 원이나 직선(에 무한원점을 더한 것). 늘 "ℙ¹(ℂ) 의"를 붙인다. **두 쪽**은 (4) |
| 케일리 변환 | $\operatorname{Cay}_p$, $\operatorname{Cay} = \operatorname{Cay}_i$ | `cayley-transform`. 𝔥 → 𝔻, (z − p)/(z − p̄). 스펙트럼 그래프 이론의 케일리 그래프 Cay(H, S)(`cayley-graph`)와 다르다 |
| 원판의 자기동형 | $\varphi_a(z) = \dfrac{z - a}{1 - \overline{a}z}$ | `disk-automorphisms`. **a 를 0 으로 보낸다.** φ_a^{−1} = φ_{−a}. 부호를 바꾼 (a − z)/(1 − āz) 를 쓰는 책이 있다. 오일러 φ, 표준정규 밀도 φ 와 다르다 |
| 유사쌍곡거리 | $\rho_{\mathbb{D}}(z, w)$ | `schwarz-pick-theorem`. \|φ_w(z)\| < 1. 이 강의는 쌍곡 거리를 정의하지 않았다 — 쌍곡 거리 d_𝔻 = 2 artanh ρ_𝔻 는 쌍곡기하 입문 `disc-model-of-hyperbolic-distance` 에 있다. 아래의 ρ(f) 와 다르다 |
| 상반평면의 자기동형 | $h_A$, $A_p$ | `half-plane-automorphisms`. 성분이 실수이고 det A > 0. A 의 성분이 정수이고 행렬식이 1 이면 모듈러 형식 입문의 작용 A·z |
| 국소 원시함수의 피복 | $Y_f$, $p_f$, $V(D, F)$, $\mathcal{T}_f$ | `covering-of-local-primitives`. 집합 G × ℂ 에 곱위상보다 섬세한 위상을 준 것 |
| 1 의 n제곱근 | $\mu_n$ | `holomorphic-logarithm-and-roots` 가 복소수 강의의 기호를 쓴다. 측도 μ, 뫼비우스 함수 μ, 중복도의 함수 μ(s)(7단원)와 다르다 |
| 빠진 점과 제곱근 걸음 | $\rho(f)$, $q(f)$, $\operatorname{step}(f)$, $f_n$, $c_n$, $\rho_n$ | `koebe-square-root-step`, `koebe-sequence`. **6단원에서만** 쓰는 이름. c_n = f_n′(p), ρ_n = ρ(f_n) |
| 무한곱 | $\prod_{n=1}^{\infty} c_n$, $P_N$ | `infinite-product`. 절대수렴할 때만. P₀ = 1. 정수 분할과 q-급수의 형식적 무한곱 ∏_{i≥m}, ∏_{i∈I}(`formal-infinite-product`)은 다른 정의이고, `values-of-formal-infinite-products` (3)이 잇는다 |
| 바이어슈트라스 기본 인수 | $\mathsf{E}_m(z) = (1 - z)\exp\bigl(\sum_{k=1}^{m} z^k/k\bigr)$ | `weierstrass-elementary-factor`. 늘 아래첨자. **아이젠슈타인 급수 𝐄_k(굵은 글자), 기댓값 𝔼 와 다르다** |
| 크기순 | $\prec_{\mathrm{abs}}$ | `weierstrass-product-theorem`. 절댓값이 먼저, 같으면 사전식 순서 ≺_lex. "μ 만큼 되풀이한 S 의 크기순 열거". ≺_lex 는 무리수와 초월수의 것 |
| 넓이 | $\mathsf{a}(A)$, $K_{s,r}(p)$ | `area-of-a-holomorphic-image`. ϖ^{−1}(A) 가 조르당 가측일 때만 있고 그 부피이다. K_{s,r}(p) 는 닫힌 원환 s ≤ \|z − p\| ≤ r(s = 0 이면 닫힌 원판) |
| 바깥까지의 거리 | $\operatorname{dist}(p, \mathbb{C} - U)$ | `riemann-map-and-boundary-distance`. 경계라는 말 대신 여집합까지의 거리 |

- 랜덤워크와 전기회로망의 𝗄_c(D)(`weighted-matrix-tree-theorem`, 행렬식)는 쾨베 함수 𝗄 와 다르다.
- **항목 안에서만 쓰는 이름**: `harmonic-conjugate` 의 g_u, `riemann-map-examples` 의 m_U(리만 사상의 미분계수. "등각 반지름"이라 부르지 않는다), `area-theorem` 의 θ_s, Δ, Γ, `elementary-biholomorphic-maps` 의 q, J₀, `biholomorphic-maps-between-standard-regions` 의 √w, `simply-connected-regions-examples` 의 U, V.

## 용어

- **쌍정칙 함수**·**쌍정칙이다**·**쌍정칙 자기동형**(`biholomorphic-function`). "X 에서 Y 로의 쌍정칙 함수를 준다"는 말의 뜻은 `elementary-biholomorphic-maps` 가 정한다.
- **정칙 로그**·**정칙 n제곱근**·**정칙 제곱근**(`holomorphic-logarithm-and-roots`)은 값이 0 이 되지 않는 정칙함수 f 의 것이다. "가지"는 별칭으로만 쓴다. 주 로그 Log 는 Ω 위의 함수 z 의 정칙 로그 하나이다((8)).
- **이어 매긴 연속 경로**(`homotopy-invariance-of-path-integrals`): C¹ 경로의 유한 열인 경로열을 [0, 1] 위의 연속 경로 하나로 만든 것. 경로 호모토피는 연속 경로의 말이고 경로 적분은 경로열의 말이라 이것으로 잇는다.
- **조화함수**는 두 정의역에 있다: ℝ² 의 열린집합(벡터 미적분)과 **ℂ 의 열린집합**(`harmonic-functions-and-holomorphic-functions` — ϖ 로 옮긴 것). 진술을 옮길 때 ϖ 를 적는다. **조화켤레**(`harmonic-conjugate`)는 켤레복소수와 다른 말이고 없을 수도 있다.
- **함수족**·**국소 유계**(`locally-bounded-family`, 함수족과 함수열 두 꼴), **정규족**(`montel-theorem` — 부분수열의 극한이 족에 들 필요는 없다). 이상적분 쪽의 "국소 적분가능"과 다르다.
- **빠진 점**은 6단원에서 단사 정칙함수 f : U → 𝔻 의 상에 들지 않는 **𝔻 의 점**이다(`koebe-square-root-step`). 8단원의 "값을 **빠뜨린다**"는 상에 들지 않는 아무 복소수에 대한 말이라 섞지 않는다.
- **제곱근 성질**(`bounded-injective-function-from-square-roots`): 값이 0 이 되지 않는 모든 정칙함수가 정칙 제곱근을 갖는 열린집합. 공집합이 아닌 영역에서는 단일연결과 같은 말이다(`characterizations-of-simply-connected-regions` (1)의 (바)).
- **리만 사상**은 늘 "U 의 **점 p 에서의** 리만 사상"이다: f(p) = 0, f′(p) > 0 인 쌍정칙 U → 𝔻. 이런 조건이 없는 쌍정칙 함수를 리만 사상이라 부르지 않는다.
- **집적점을 갖지 않는다**(`weierstrass-product-theorem`)와 **G 안에 집적점을 갖지 않는다**(`meromorphic-function`)는 G = ℂ 일 때만 같다.
- **유리형 함수**·**극의 집합**·**f 가 정하는 유리형 함수**(`meromorphic-function`), **알맞은 차수의 열**(`mittag-leffler-theorem`).
- **단엽함수**(단사인 정칙함수의 다른 이름)·**정규화한 단엽함수**(f(0) = 0, f′(0) = 1)·**둘째 계수**·**돌린 쾨베 함수**(`bieberbach-second-coefficient`)는 8단원에서만 쓴다. 정규화한 단엽함수의 족에 𝓢 같은 기호를 두지 않았다. "정규화"는 벡터를 길이 1 로 만드는 것(선형대수 3)과 다르다.
- **특징짓기 정리의 이름표**: `characterizations-of-simply-connected-regions` (1)은 (가)–(카) 열한 조건이다. 인용할 때 번호와 이름표를 함께 적는다("(1)의 (나)와 (카)").
- **같은 이름의 다른 정리**:
  - **정칙함수열의 후르비츠 정리**(`hurwitz-theorem`)는 대수적 정수론 2 의 `hurwitz-approximation-lemma` 와 다르다.
  - **비탈리의 수렴 정리**(`vitali-convergence-theorem`, 정칙함수열)는 르베그–비탈리 정리(리만–르베그 판정 `riemann-lebesgue-criterion` 의 다른 이름)와 다르다.
  - **바이어슈트라스**의 이름이 붙은 것: 수렴 정리(소수 정리), 곱 정리·인수분해 정리·기본 인수(이 강의), 근사 정리(푸리에 급수), M 판정법(급수와 멱급수), 타원곡선의 바이어슈트라스 꼴.
  - **슈바르츠 보조정리**(Schwarz, `schwarz-lemma`)는 코시–슈바르츠 부등식과 다르고, 급감소함수의 다른 이름인 슈바르츠 함수(Schwartz)와는 이름만 닮았다.
  - **면적 정리**(`area-theorem`)는 그린 정리로 하는 넓이 공식과 다르다. **왜곡**·**성장** 정리는 `koebe-distortion-theorem` (2), (3)이다.
  - 호모토피와 기본군 강의의 원 위에 연속 제곱근이 없다는 것과 이 강의의 `holomorphic-logarithm-and-roots` (7)은 비슷한 말이고 정의역과 증명이 다르다.
- 유클리드 평면기하(`euclidean-geometry.md`)의 **원에 대한 반전** Inv_{M,R} 은 ℂ − {M} 위의 함수이고 켤레를 거친 뫼비우스 변환이다(`plane-geometry-and-other-courses` (6)). 그 강의는 확장된 복소평면을 두지 않으므로 직선과 원을 따로 적는다. 이 강의의 "ℙ¹(ℂ) 의 원"은 둘을 함께 부르는 말이다.
- 볼록다포체와 격자점 세기(`convex-polytopes-and-lattice-points.md`)와 겹치는 것: 슈바르츠–픽 정리와 격자다각형의 **픽의 정리**(`pick-theorem`)는 다른 정리이다.
- 미분체와 초등함수로 적분하기(`differential-fields-and-elementary-integration.md`)와 겹치는 것: 비어 있지 않은 영역 G 위의 유리형 함수 전체가 체이고 미분체라는 것과 그 기호 Mer(G)는 `field-of-meromorphic-functions` 에 있다. 거기서 "z 에서 정칙"은 z 가 극이 아니라는 뜻이다. 계수가 정칙인 다항식의 정칙인 근은 `holomorphic-roots-of-polynomials` 에 있다.
- 특수상대성이론의 수학(`special-relativity-intro.md`)과 겹치는 것: 천구와 ℙ¹(ℂ) 를 잇는 Dir(`celestial-sphere`)은 Sph 에 회전 W 를 합성한 것이라 무한원점이 북극이 아니라 𝐞₁ 로 간다. 뫼비우스 변환의 군은 SO⁺(1, 3) 과 동형이다(그 (6)).
- 약해와 소볼레프 공간 입문(`sobolev-spaces-intro.md`)과 겹치는 것: 거기의 𝖤(`gluing-and-extension-across-circles-and-faces`)는 원판·상자·고리에서 바깥으로 늘이는 사상이고 기본 인수 𝖤_m 이 아니다.
- 측도론적 확률론(`measure-theoretic-probability.md`)과 겹치는 것: 그 강의의 **비탈리의 정리**(`uniform-integrability` (4))는 고르게 적분가능한 열의 것이고 정칙함수열의 `vitali-convergence-theorem` 과 다르다.

## 증명되어 번호로 인용하는 것

복소해석 3 1단원(쌍정칙 함수와 등각성)에서 증명되어 번호로 인용하는 것: `injective-holomorphic-function`의 (1)–(4) ((1) **단사이면 f′(z) ≠ 0**, (2)(i) 열린집합의 상은 열린집합 (ii) 역함수는 정칙, (3) f′(p) ≠ 0 ⇔ p 가까이에서 단사, (4) N(f − w; p, r) 는 1 이거나 0), `biholomorphic-function`의 (1)–(6) (**단위 원판 𝔻**, **쌍정칙 함수**, **쌍정칙 자기동형**, Bih(G). (1) 역함수, (2) 합성과 군, (3) 위상동형·영역·단일연결을 보존, (4) 단사이면 상으로의 쌍정칙 함수, (5)(i) 정칙함수 옮기기 (ii) 원시함수 옮기기 (iii) 원시함수·로그·제곱근을 갖는 성질 (가)–(다), (6) 자기동형군 옮기기), `holomorphic-functions-preserve-angles`의 (1)–(6) (**각**, **방향의 비**. (1) dir 의 성질, (2) **각의 보존**, (3)(i)(ii) 전미분의 꼴 αz + βz̄, (4) 방향까지 보존 ⇔ 복소 미분가능하고 미분계수가 0 이 아님, (5) 각만 보존, (6) 야코비 행렬과 행렬식 \|f′\|²), `local-form-of-a-holomorphic-function`의 (1)–(3) ((1) **국소 꼴** f = f(p) + ζ^m, (2) m개의 점, (3)(가)–(다) m = 1), `elementary-biholomorphic-maps`의 (1)–(5) (**띠**, **부채꼴**. (1) 일차함수, (2) exp : Strip → Sect, (3) 거듭제곱 (i) ℍ₀ → Ω (ii) 제1사분면 → 𝔥, (4)(i)–(iii) z + 1/z, (5) **쾨베 함수** (i) (1 + z)/(1 − z) (ii) 식과 도함수 (iii) 상).

복소해석 3 2단원(확장된 복소평면과 뫼비우스 변환)에서 증명되어 번호로 인용하는 것: `extended-complex-plane`의 (1)–(6) (**확장된 복소평면**, 𝚥, d_ℙ, Sph. (1) 구면으로 옮기기, (2) 거리, d_ℙ ≤ 1 과 등호, (3) 복소수에서의 식, (4) 𝚥 는 상으로의 위상동형사상, (5)(i) 무한원점의 근방 (ii) 무한원점으로 수렴, (6) 콤팩트와 연결), `stereographic-projection`의 (1)–(4) (**입체사영**. (1) Sph 는 위상동형사상, (2) 좌표식, (3)(i) 역 (ii) 북극에서 나간 직선, (4) 켤레·역수·부호), `moebius-transformation`의 (1)–(9) (**뫼비우스 변환**. (1)(i)–(iii) 좌표식, (2) 합성·역·군, (3) 같은 변환 ⇔ 상수배, (4) 행렬식이 1 인 행렬, (5) **고정점**, (6) 정칙성과 도함수, (7)(i) det(Nv, Nw) (ii) 립시츠와 위상동형, (8) 세 가지 변환의 합성, (9) 상반평면 위의 작용과의 일치), `three-points-determine-a-moebius-transformation`의 (1)–(4) ((1) 행렬의 식, (2) **세 점 정리**, (3) 세 점을 고정하면 항등함수, (4) 두 점을 고정하는 변환), `cross-ratio`의 (1)–(7) (**교차비**. (1) 잘 정의됨, (2)(i)–(iii) 점이 겹칠 때, (3)(i)(ii) 복소수에서의 식, (4) **뫼비우스 변환이 보존한다**, (5) 한 점의 함수로, (6) 자리 바꾸기, (7) 네 점을 네 점으로), `generalized-circle`의 (1)–(6) (**ℙ¹(ℂ) 의 원**, Zer(H). (1)(i) 원 (ii) 직선, (2) 모두 이렇게 나온다, (3) 같은 원을 주는 행렬, (4) **두 쪽**, (5) 구면의 원, (6) 두 예), `moebius-transformations-preserve-circles`의 (1)–(6) ((1) **원을 원으로**, (2) 두 쪽의 상, (3) 세 점을 지나는 원은 하나, (4) 원과 한쪽을 함께 옮기기, (5) 네 점이 한 원 위 ⇔ 교차비가 실수나 무한원점, (6)(i)–(iii) 복소평면에서), `cayley-transform`의 (1)–(5) (**Cay_p**. (1) 𝔥 → 𝔻 의 쌍정칙 함수, (2) 절댓값, (3) **케일리 변환**, (4) 경계, (5) 오른쪽 반평면과의 관계).

복소해석 3 3단원(슈바르츠 보조정리와 자기동형)에서 증명되어 번호로 인용하는 것: `schwarz-lemma`의 (1)–(4) ((1) **슈바르츠 보조정리**, (2) 등호, (3) 중복도가 m 이상일 때, (4)(i)(ii) B(a, R) 에서의 꼴 — (4)의 h 는 앞의 f 와 무관하다), `disk-automorphisms`의 (1)–(6) (**φ_a**. (1) 성질과 도함수, (2) 절댓값의 등식, (3) **모든 자기동형은 λφ_a**, (4) 점 옮기기, (5) f(p) = 0, f′(p) > 0 이면 φ_p, (6) 행렬), `schwarz-pick-theorem`의 (1)–(5) (**ρ_𝔻**. (1) **슈바르츠–픽 부등식**, (2) 도함수, (3) 등호, (4)(i)–(iv) 거리임, (5) 함숫값의 어림), `self-maps-close-to-the-identity`의 (1)–(3) (ψ(0) = 0, ψ′(0) = c ≥ 0. (1) \|ψ(z) − z\| 의 어림, (2) 작은 원판에서 고른 어림 2(1 − c)/(1 − r), (3) 등식), `injective-entire-functions`의 (1)–(5) ((1) **단사인 정함수는 az + b**, (2) Bih(ℂ), (3) 무한원점을 고정하는 뫼비우스 변환, (4) 두 점의 상, (5) ℂ 는 다른 열린집합과 쌍정칙이 아니다), `half-plane-automorphisms`의 (1)–(7) (**h_A**. (1) 허수부와 도함수, (2) **Bih(𝔥) = {h_A : A ∈ SL₂(ℝ)}**, (3) SL₂(ℝ)/{±I₂}, (4) A_p, (5) i 를 고정하는 것, (6) 상반평면의 슈바르츠–픽, (7)(i)–(iii) ℙ¹(ℂ) 에서 보기), `biholomorphic-maps-between-standard-regions`의 (1)–(8) ((1) 띠, (2) 제1사분면, (3) 위쪽 반원판, (4) Ω, (5) 부채꼴, (6) 초승달, (7) f(p) = 0, f′(p) > 0 이면 하나뿐, (8)(i)–(iii) 경계에서의 식의 값).

복소해석 3 4단원(단일연결 영역의 코시 정리)에서 증명되어 번호로 인용하는 것: `covering-of-local-primitives`의 (1)–(5) (**Y_f**, p_f. (1) 위상의 기저, (2) 피복 사상, (3) 연속인 단면 ⇔ 원시함수, (4) C¹ 경로의 들어올림의 끝점은 경로 적분, (5) 곱위상과의 비교), `homotopy-invariance-of-path-integrals`의 (1)–(4) (**이어 매긴 연속 경로**. (1)(i)–(iii) 존재와 상, (2) 들어올림의 끝점, (3) **호모토피 불변성**, (4) 한 점으로 줄어드는 닫힌 경로열), `cauchy-theorem-for-simply-connected-regions`의 (1)–(4) (**단일연결 영역**. (1) **원시함수가 있다**, (2)(i)(ii) **코시 정리**, (3) 한 점의 값을 정한 원시함수, (4) 영역에서 원시함수의 판정 — 단일연결이 아니어도 된다), `holomorphic-logarithm-and-roots`의 (1)–(8) (**정칙 로그**, **정칙 n제곱근**. (1)(i)–(iii) f′/f 의 원시함수, (2)(i)(ii) 연속이면 정칙, (3) 로그의 차, (4)(i) 로그에서 (ii) n개, (5) **단일연결 영역이면 있다**, (6) 적분으로 판정, (7)(i)(ii) 없는 경우, (8) 주 로그), `harmonic-functions-and-holomorphic-functions`의 (1)–(6) (ℂ 의 열린집합 위의 **조화함수**. (1)(i)–(iii) 편도함수로 말하기와 국소성, (2) **Re f, Im f 는 조화함수**, (3) g = u_x − u_y i 는 정칙, (4)(i) 원판에서 정칙함수의 실수부 (ii) 국소적 판정 (iii) 몇 번이든 연속미분가능, (5) 정칙함수와의 합성, (6) ln\|f\|), `harmonic-conjugate`의 (1)–(6) (**조화켤레**. (1) 코시–리만 방정식, (2) 상수 차이, (3)(i) 원시함수로 (ii) 닫힌 경로열로, (4) **단일연결 영역이면 있다**, (5) ln\|z − a\| 는 없는 경우, (6) 벡터장의 퍼텐셜로), `simply-connected-regions-examples`의 (1)–(5) ((1) 별 모양과 볼록, (2)(i)(ii) 단사인 정칙함수의 상, (3) 별 모양이 아닌 예, (4)(i)–(iii) **원 안쪽에 빠진 점이 있으면 아니다**, (5)(i)–(iii) 합집합과 교집합).

복소해석 3 5단원(정칙함수열과 정규족)에서 증명되어 번호로 인용하는 것: `hurwitz-theorem`의 (1)–(5) ((1) **후르비츠 정리** — 영점의 개수가 같아진다, (2) 영점이 없는 함수들의 극한, (3) **단사인 함수들의 극한은 단사이거나 상수**, (4) 값의 범위, (5) 영점 하나의 둘레), `locally-bounded-family`의 (1)–(5) (**함수족**, **국소 유계**. (1) 콤팩트 집합으로 판정, (2)(i) 도함수의 어림 (ii) 같은 립시츠 상수, (3) 도함수의 족, (4) 수렴하는 함수열, (5)(i)–(iii) 부분족·제한·합집합), `convergence-on-a-dense-set`의 (1)–(3) ((1) **조밀한 집합의 점마다 수렴하면** 국소적으로 고르게 수렴, (2) 점별 수렴이면 된다, (3) 극한을 알아보기), `montel-theorem`의 (1)–(3) (**정규족**. (1)(i)(ii) **몽텔 정리**, (2)(i)(ii) 함수열에 대한 역, (3) 부분수열의 극한이 하나뿐이면 전체가 수렴), `vitali-convergence-theorem`의 (1)–(3) ((1) **비탈리의 수렴 정리**, (2) 극한을 알아보기, (3) 수렴하는 점의 집합), `normal-family-examples`의 (1)–(4) ((1)(i)(ii) zⁿ, (2) 유계인 함수 전체, (3)(i)–(iii) 실수부가 양수인 함수, (4) exp(cz)).

복소해석 3 6단원(리만 사상 정리)에서 증명되어 번호로 인용하는 것: `bounded-injective-function-from-square-roots`의 (1)–(4) (**제곱근 성질**. (1) 제곱근의 상, (2) 유계로, (3) 점과 방향 맞추기 — 제곱근 성질을 쓰지 않는다, (4) **단사 정칙 f₀ : U → 𝔻 가 있다**), `koebe-square-root-step`의 (1)–(6) (**빠진 점**, ρ(f), q(f), step(f). (1) 빠진 점의 반지름, (2) **제곱근 걸음**, (3) 미분계수가 커진다, (4) 여전히 채우지 못한다, (5) 되돌리는 함수, (6) 비의 어림), `uniform-bound-for-maps-into-the-disk`의 (1)–(3) (h(p) = 0 인 모든 정칙 h : U → 𝔻. (1) 점마다 고른 어림, (2) 콤팩트 집합 위에서, (3) \|h(z)\| ≤ \|z − p\|/R 와 \|h′(p)\| ≤ 1/R), `koebe-sequence`의 (1)–(5) (**제곱근 반복의 열**, c_n, ρ_n. (1) 미분계수, (2) **ρ_n → 1**, (3) 앞뒤 함수의 차, (4) **수렴**, (5) 극한과의 차), `riemann-mapping-theorem`의 (1)–(5) (**점 p 에서의 리만 사상**. (1) **리만 사상 정리**, (2) 제곱근 성질만으로, 그리고 반복의 수렴, (3) 두 영역 사이, (4) 원판으로의 모든 쌍정칙 함수, (5) 평면 전체), `extremal-property-of-the-riemann-map`의 (1)–(6) ((1)(i)(ii) 미분계수, (2) 함숫값, (3) 두 점의 거리, (4)(i)–(iii) **극값으로 정하기**, (5) 영역이 커지면, (6)(i)(ii) 미분계수를 1 로 맞추면), `characterizations-of-simply-connected-regions`의 (1)–(3) ((1)**(가)–(카)** 공집합이 아닌 영역에서 같은 말: (가) 단일연결 (나) 원시함수 (다) 코시 (라) 정칙 로그 (마) 모든 n 의 제곱근 (바) 제곱근 (사) 어떤 n ≥ 2 의 n제곱근 (아) ℂ 이거나 𝔻 와 쌍정칙 (자) 𝔻 와 위상동형 (차) 축약가능 (카) 조화켤레, (2)(i)–(iii) 공집합과 영역이 아닌 경우, (3)(i)–(iii) 두 종류), `riemann-map-examples`의 (1)–(6) ((1) 아무 쌍정칙 함수에서, (2) 영역 옮기기, (3)(i)–(iv) 원판·반평면·띠·부채꼴의 모든 점에서의 미분계수, (4) 자른 원판, (5) 두 반직선을 뺀 평면, (6)(i)(ii) 대칭).

복소해석 3 7단원(무한곱과 유리형 함수)에서 증명되어 번호로 인용하는 것: `infinite-product`의 (1)–(7) (**무한곱이 절대수렴한다**. (1) 부분곱의 차, (2) 수렴과 어림, (3) **값이 0 ⇔ 0 인 인수가 있다**, (4) 앞의 인수 떼기, (5)(i)(ii) 항별 곱과 역수, (6) 재배열, (7) 절댓값의 곱으로 판정), `infinite-product-of-holomorphic-functions`의 (1)–(4) (f_n − 1 이 원판마다 누르는 조건. (1) **정칙**, (2) 영점, (3) 중복도, (4) **로그 도함수**), `weierstrass-elementary-factor`의 (1)–(4) (**𝖤_m**. (1) 영점, (2) 도함수, (3) **\|𝖤_m(z) − 1\| ≤ \|z\|^{m+1}**, (4) 영점을 a 로), `weierstrass-product-theorem`의 (1)–(5) (**크기순 열거**. (1) 집적점을 갖지 않는 집합, (2)(i)(ii) 크기순 열거, (3) 기본 인수의 무한곱, (4)(i) m_n = n − 1 (ii) 상수 m, (5) **곱 정리** (i)(ii) 와 그 역), `weierstrass-factorization-theorem`의 (1)–(5) ((1)(i)(ii) 영점이 없는 정함수, (2) 영점과 중복도가 같은 두 정함수, (3)(i)(ii) **인수분해 정리**, (4) 다른 지수, (5)(i)(ii) k제곱인 정함수), `meromorphic-function`의 (1)–(7) (**유리형 함수**, **극의 집합**. (1) 점을 뺀 열린집합, (2) 하나로 정해짐, (3) **극만 남기기**, (4) 정칙함수의 몫, (5)(i) 합과 곱 (ii) 역수, (6) **정함수의 몫**, (7) 영점과 극을 정하기), `mittag-leffler-theorem`의 (1)–(5) (**알맞은 차수의 열**. (1) 차수를 정하는 규칙, (2)(i)(ii) **미타그레플레르 정리**, (3) 극, (4) 주요부가 같은 함수, (5) 값을 정한 정함수), `infinite-product-examples`의 (1)–(5) ((1)(i)–(iii) **사인의 무한곱**, (2)(i)–(iii) 부분분수, (3) **감마함수의 역수의 무한곱**(γ_E 를 쓰는 꼴), (4) ∏(1 + z^{2ⁿ}), (5)(i) 월리스 곱 (ii) 𝚫 (iii) 오일러 곱과의 일치).

복소해석 3 8단원(단엽함수와 쾨베의 1/4 정리)에서 증명되어 번호로 인용하는 것: `area-of-a-holomorphic-image`의 (1)–(6) (**넓이 𝖺(A)**. (1)(i)–(iii) 성질, (2) **콤팩트 집합의 상의 넓이 ∫\|f′\|²**, (3) 원환과 원판, (4) 멱급수의 계수로, (5) 단순극이 있을 때의 부등식, (6)(i)(ii) 열린 원판의 상), `area-theorem`의 (1)–(4) ((1) **면적 정리** Σn\|b_n\|² ≤ 1, (2) 계수마다, (3) \|b₁\| = 1, (4) 원판 바깥의 함수로), `bieberbach-second-coefficient`의 (1)–(5) (**단엽함수**, **둘째 계수**, 𝗄_λ. (1) 정규화하기, (2)(i)–(iii) 만드는 법, (3) **제곱근 변환**, (4) **\|a₂\| ≤ 2**, (5) 등호 ⇔ 돌린 쾨베 함수), `koebe-quarter-theorem`의 (1)–(5) ((1) **1/4 정리**, (2) 아무 원판에서, (3) 1/4 은 가장 크다, (4) 등호, (5) 위쪽의 한도), `koebe-distortion-theorem`의 (1)–(6) ((1) 로그 도함수, (2) **왜곡 정리**, (3) **성장 정리**, (4)(i)(ii) 등호, (5) 국소 유계, (6) 아무 원판에서), `riemann-map-and-boundary-distance`의 (1)–(5) ((1) 거리의 뜻, (2) **δ ≤ 1/f′(p) ≤ 4δ**, (3) 아무 쌍정칙 함수에서, (4) 왼쪽의 등호 — 원판, (5) 오른쪽의 등호 — 반직선을 뺀 평면).
