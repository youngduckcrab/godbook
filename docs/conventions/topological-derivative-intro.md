# 표기와 약속: 위상미분 입문

강의 `topological-derivative-intro` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다. 글자를 새로 정할 때는 이 폴더 전체를 검색해 겹침을 확인한다.

## 강의 전체에서 지킨 것

- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.**
- **공간과 원소의 표기는 약해와 소볼레프 공간 입문의 것**(`sobolev-spaces-intro.md`)을 그대로 쓴다: 𝐋²(Ω), J_Ω, 𝐇¹(Ω), 𝐇¹₀(Ω), 𝖣u, 𝖬_g, res_V, ext_Ω. 해 u, u_ε, q 는 함수가 아니라 원소이다. 점 z 에서의 값과 기울기는 z 의 둘레에서 그 원소를 주는 함수 U, Q 에서 읽는다.
- **구멍은 평면의 작은 닫힌 원판 C(z, ε) 하나뿐이고**, C(z, ρ₀) ⊆ Ω 인 ρ₀ 을 정해 둔다. Ω_ε = Ω − C(z, ε). Ω 는 유계 열린집합이고 연결이 아니어도 된다. 1–3단원은 아다마르 공식과 셈한 예를 빼면 ℝⁿ 의 것이다.
- **위상미분의 값은 크기 함수 s 와 구멍을 내는 방식에 따라 달라진다.** 값을 인용할 때 둘을 늘 함께 적는다. 노이만 구멍과 전도율이 다른 원판은 s(ε) = πε², 디리클레 구멍은 s(ε) = 1/ln(1/ε).
- **방정식의 부호는 −lap u = f, 수반 방정식은 a(v, q) = J(v)** 이다. 수반 상태의 부호가 반대인 출처가 있으므로 식을 옮길 때 확인한다. `sturm-topological-sensitivities` 의 5절은 u² 을 구멍 밖에서만 적분하지만 (5.23)과 (5.30)에 구멍 자리의 비용이 빠지는 항 −u(z)² 이 적혀 있지 않다.
- **미지의 벡터의 자리**: 2·3단원의 일반론에서 상태는 첫째 자리 a(u, v) = ℓ(v), 수반 상태는 둘째 자리 a(v, q) = J(v) 이다. 약해와 소볼레프 공간 입문의 형식은 상태가 둘째 자리이다. 대칭인 형식에서는 차이가 없다.
- 주된 정리는 f 와 h 가 **z 의 둘레에서만** 두 번 연속미분가능하다고 가정한다. 나머지의 크기가 최선이라고 말하지 않는다.
- **"구멍을 내면 나빠진다/좋아진다"를 조건 없이 쓰지 않는다.** 부호는 하중과 방식에 따라 다르다(`compliance-with-a-neumann-hole` (3), (4), `comparison-of-the-two-holes` (2)). 위상미분이 음수인 자리에 구멍을 내는 것은 작은 구멍 하나에 대한 말이고 최적화의 보장이 아니다.
- 디리클레 구멍을 "못 하나로 막을 눌렀다"고 그리지 않는다. 𝐇¹₀ 의 원소는 한 점을 보지 못한다(`logarithmic-cutoffs-at-a-point` (2)).
- 이름의 '위상'은 구멍의 수가 바뀐다는 데서 온 말이다. 위상공간의 이론이나 미분위상과 다르다.
- 다루지 않은 것: ℝ³ 의 공 모양 구멍, 타원을 비롯한 일반 모양의 구멍(분극 행렬), 탄성 방정식, 이차항의 전개, 등위집합을 쓰는 알고리즘, 여러 구멍을 한꺼번에 내는 것, 첫째가 아닌 고윳값의 전개, 노이만 구멍에서의 고윳값, 일반 영역에서의 아다마르 공식. 도구로서의 목록은 `missing-tools.md` 의 "위상미분 입문" 줄.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 변형장, 섭동 | $V$, $T_t(x) = x + tV(x)$, $T_t^V$, $M_V$ | 1단원. `domain-perturbation`. V 는 C¹ 이고 콤팩트 집합 밖에서 0. M_V 는 ‖DV(x)‖_op 의 최댓값이고 늘 \|t\|M_V < 1 |
| 모양 미분 | $\mathrm{d}J(\Omega)[V]$ | 같은 항목. 로만체 d, 대괄호. t 는 **양쪽에서** 0 으로 간다 |
| 섭동의 행렬식, 계수행렬 | $\delta(t)$, $A(t)$, $A'(0)$ | `derivatives-of-the-perturbation-coefficients`. δ 는 늘 양수라서 절댓값을 쓰지 않는다. A′(0) = div V·I − [DV] − [DV]ᵀ |
| 쌍선형 형식, 하중 | $a(u, v)$, $\ell(v)$, $a_t$, $\ell_t$, $a'$, $\ell'$ | 2단원. `differentiable-family-of-weak-problems`. 프라임은 0 에서의 도함수 |
| 상태, 수반 상태 | $u$, $q$, $\dot{u}$ | `adjoint-state`. 𝑢̇ 는 상태의 도함수(3단원에서는 물질 미분) |
| 제약으로 본 라그랑지언 | $\Lambda(t, v, w)$ | `lagrangian-of-a-state-equation`. 상태의 쪽 v, 수반의 쪽 w |
| 에너지 내적과 사영 | $\lVert v \rVert_a$, $P$, $u_W$ | `weak-problem-on-a-closed-subspace`. u_W = Pu₀ |
| 당긴 해, 물질 미분 | $\hat{u}_t = T_t^*u_t$, $\dot{u}[V]$ | 3단원. `pulled-back-poisson-problem`, `material-derivative`. T_t^\* 는 당김 |
| 에너지, 컴플라이언스 | $E(\Omega)$, $C(\Omega)$ | `shape-derivative-of-the-dirichlet-energy`, `compliance-with-a-neumann-hole`. **E = −½C**. C 는 상수와 글자가 같다 |
| 바깥 법벡터, 법선 도함수, 경계 적분 | $\nu$, $\partial_\nu u$, $\int_{\partial\Omega} h$ | `hadamard-formula`. 원판, 두 원 사이, 직사각형에서만 정한다 |
| 목표 | $u_{\mathrm{d}}$ | `shape-derivative-of-the-tracking-functional` |
| 크기 함수 | $s(\varepsilon)$ | 4단원. `topological-derivative`. 양수이고 0 으로 간다 |
| 위상미분 | $\mathrm{D}^{\mathrm{top}}_{s}J(z)$ | 같은 항목. 로만체 D, 첨자는 크기 함수. 방식은 기호에 보이지 않으므로 말로 밝힌다 |
| 첫 계수 | $j(\varepsilon)$, $j_0$, $D$ | 같은 항목. J(Ω) 의 것일 때만 위상미분이라 한다 |
| 가운데에 구멍이 있는 원판 | $K_\varepsilon$, $D_\varepsilon$, $C_\varepsilon$, $C_0$ | `radial-neumann-hole`, `radial-dirichlet-hole`, `annulus-with-linear-data`. K_ε 은 **닫힌** 고리. C_ε, C_0 은 해의 적분 |
| 전도율과 그 비 | $k$, $m = \frac{1-k}{1+k}$, $k_* = \min(1, k)$ | `annulus-with-linear-data` (4), 7단원. 원판 안이 k, 밖이 1 |
| 단위벡터 | $y(\theta) = (\cos\theta, \sin\theta)$ | 여러 항목 |
| 구멍 바깥의 공간 | $\mathbf{V}_\varepsilon$, $B_\varepsilon$, $\rho_0$, $R$ | 5단원. `function-space-with-a-hole`. ∂Ω 에서만 0 인 원소의 공간이고 **구멍의 원에는 조건이 없다**. C(z, ρ₀) ⊆ Ω ⊆ B(z, R) |
| 원의 범함수, 로그 | $\Gamma_g$, $\Lambda = \ln\frac{R}{\varepsilon}$ | `inequalities-outside-a-small-disc`. 길이로 재므로 ε 이 곱해져 있다 |
| 원에서 바깥으로 나가는 도함수 | $g_w(\theta)$ | `poisson-problem-with-a-neumann-hole`. z 에서 멀어지는 방향. Ω_ε 의 바깥 법선과 **반대** |
| 노이만 보정 함수 | $K_b$, $Z_b$, $k_b$, $\eta$, $M_\eta$, $C_\eta$ | `corrector-for-a-neumann-hole`. Z_b = J(ηK_b) 는 잘라 낸 것 |
| 나머지와 상수 | $e_\varepsilon$, $M_u$, $A_u$ | `estimate-of-the-neumann-corrector`. b = grad U(z) |
| 디리클레 구멍의 부분공간과 사영 | $W_\varepsilon$, $P_\varepsilon$, $u_\varepsilon = P_\varepsilon u$ | 6단원. `hole-with-dirichlet-condition`. 여기의 u_ε 은 **Ω 의 원소**이고 B(z, ε) 에서 0 |
| 작은 원 위의 적분 | $m_\varepsilon(v)$ | `circle-mean-functional`. 각 θ 로 적분한 것이고 **2π 로 나누지 않는다** |
| 로뱅 상수, 로그 윤곽 함수 | $\kappa_z$, $g_\varepsilon$, $H$, $L_\varepsilon = \ln\frac{1}{\varepsilon} + \kappa_z$ | `logarithmic-profile`. κ 에 늘 첨자 z. 부호는 L_ε 에 **더하는** 쪽이다 |
| 구멍이 없애는 부분의 상수 | $G_w$, $M_w$, $A_w$, $A_{w,w'}$, $\tau_\varepsilon$ | `part-removed-by-a-dirichlet-hole` |
| 용량 | $\operatorname{cap}_\Omega(z, \varepsilon)$, $e_\varepsilon$ | `capacity-of-a-small-disc`. 2π 로 나누지 않은 에너지 |
| 전도율이 다른 원판 | $\gamma_\varepsilon$, $a_\varepsilon$, $\operatorname{res}_\varepsilon$ | 7단원. `conductivity-inclusion-problem`. res_ε 은 두 성분에 res_{B_ε} 을 쓴 것 |
| 원판의 보정 함수 | $T_b$, $Y_b$, $G_b$ | `disc-in-a-uniform-field`. 원 바깥에서 T_b = K_b 이고 Z_b = res_{Ω_ε}Y_b |
| 분극 인수 | $\mu(k) = \frac{2(1-k)}{1+k} = 2m$ | `polarization-factor`. **늘 인자 k 와 함께** |
| 벌칙항을 더한 문제 | $\kappa$, $u_\kappa$, $F_\kappa$, $m_\kappa$, $m_\infty$ | `penalization-to-a-closed-subspace` |
| 기울기가 0 인 원판 | $\mathbf{U}_\varepsilon$, $u_{\varepsilon,k}$, $u_{\varepsilon,\infty}$ | `rigid-inclusion` |
| 방식마다의 값 | $D_{\mathrm{N}}$, $D_{\mathrm{D}}$, $D_k$, $D_\infty$ | 8단원. `where-to-make-a-hole-in-a-disc`. 컴플라이언스의 것. D_D 만 크기 함수가 다르다 |
| 첫 고윳값 | $\lambda_1$, $u_1$, $U_1$, $\delta_\varepsilon$ | `first-eigenvalue-with-a-dirichlet-hole`. ‖u₁‖ = 1 |

**강의 안에서 뜻이 여럿인 글자** (항목마다 새로 정한다. 두 항목을 함께 인용할 때 확인한다):

- **L_ε**: 2단원에서는 전도율의 일차 어림(`derivative-with-respect-to-conductivity` (5). 그 계수 1 − k 를 7단원의 `polarization-factor` (2)가 μ(k) 와 견준다), 6·8단원에서는 ln(1/ε) + κ_z.
- **κ**: (1 − k)/k(`inclusion-in-an-interval`), 벌칙의 크기, 사영의 어림의 상수(`weak-problem-on-a-closed-subspace` (2)(iii)). 로뱅 상수는 **κ_z**.
- **Λ**: 라그랑지언 Λ(t, v, w)와 수 ln(R/ε).
- **보정 함수**: 5단원 K_b(z 를 뺀 평면의 함수), 6단원 H(로그 윤곽 함수를 경계에서 0 으로 만드는 함수), 7단원 T_b(원판 안까지). 이름만 적지 말고 글자를 함께 적는다.
- **K_ε**: 4단원의 닫힌 고리와 6단원 `capacity-of-a-small-disc` 의 원소의 집합(B(z, ε) 에서 1 인 것). **D**: 첫 계수, 위상미분을 주는 함수 D(z), 적분의 미분계수(1단원), 원판 D_ε.
- **e_ε**: 5·7단원의 나머지와 6단원의 용량을 주는 원소. **u_ε**: 5단원은 Ω_ε 위의 원소, 6·7단원은 Ω 위의 원소.
- **m**: (1 − k)/(1 + k), 이차 범함수의 일차항. m_ε 은 원 위의 적분, m_κ 는 최소 에너지. **b**: 벡터 grad U(z), 쌍선형 형식, 범프 함수의 기울기의 최댓값(6단원).
- **V**: 변형장과 열린집합. `derivative-with-respect-to-the-hole-radius` 에서는 V 가 변형장이고 **열린집합은 O** 이다. **W**: 변형장, 벡터장, 부분공간. **𝐕_ε**, **W_ε**, **𝐔_ε** 은 저마다 노이만 구멍, 디리클레 구멍, 기울기가 0 인 원판의 공간이다.
- **J**: 범함수 J, 사상 J_Ω, 베셀 함수 J₀, J₁(로만체, `eigenvalue-of-a-punctured-disc`). **j**: 값의 함수 j(ε)와 그 항목의 영점 j = j_{0,1}. **B**: 그 항목의 단위원판, `first-eigenvalue-with-a-dirichlet-hole` 과 `expansion-of-the-first-eigenvalue` 의 증명의 상수.
- **γ**: 전도율 γ_ε, γ_t. `expansion-of-the-first-eigenvalue` 의 증명에서는 λ₂ − λ₁. **λ**: 고윳값, 넓이에 매긴 값(`topological-optimality-condition` (4)). **δ**: 섭동의 행렬식 δ(t), 없어지는 에너지 δ_ε.
- **t**: 섭동의 크기, 둘째 크기 함수(`topological-derivative` (3), `comparison-of-the-two-holes`). **g**: 원 위의 함수, g_w, g_ε, 목표(`topological-expansion-for-an-inclusion` (4)).

## 용어

- **1단원**: **변형장**·**섭동**·**모양 범함수**·**모양 미분**(`domain-perturbation`), 섭동의 **행렬식**·**계수행렬**(`derivatives-of-the-perturbation-coefficients`).
- **2단원**: **수반 상태**(`finite-dimensional-adjoint-method`, `adjoint-state`), **쌍선형 형식**·**약한 문제**·**상태방정식**·**고르게 미분가능**·**상태의 도함수**(`differentiable-family-of-weak-problems`), **수반 방정식**·**하중**·**컴플라이언스**(`adjoint-state`), **상태방정식을 제약으로 본 라그랑지언**(`lagrangian-of-a-state-equation`), **에너지 내적**·**에너지 노름**·**에너지 사영**(`weak-problem-on-a-closed-subspace`), **일차 어림**(`derivative-with-respect-to-conductivity` (5)).
- **3단원**: **당긴 해**(`pulled-back-poisson-problem`), **물질 미분**(`material-derivative`), 영역의 **에너지**(`shape-derivative-of-the-dirichlet-energy`), **바깥쪽 단위법벡터**·**경계 적분**·**아다마르 공식**(`hadamard-formula`), **목표 추적 범함수**(`shape-derivative-of-the-tracking-functional`).
- **4단원**: **크기 함수**·**첫 계수**·구멍을 내는 **방식** (가)(나)(다)·**위상미분**(`topological-derivative`). "첫 계수"는 이 사이트가 붙인 이름이다. 방식은 (가) 노이만 구멍, (나) 디리클레 구멍, (다) 영역은 그대로 두고 계수만 바꾸기.
- **5단원**: **노이만 구멍의 푸아송 문제의 해**(`poisson-problem-with-a-neumann-hole`), **노이만 보정 함수**(`corrector-for-a-neumann-hole`).
- **6단원**: **구멍이 있는 상태**(`hole-with-dirichlet-condition`), **로뱅 상수**·**로그 윤곽 함수**(`logarithmic-profile`), **z 의 둘레에서 매끈하다**(`part-removed-by-a-dirichlet-hole`), **용량**(`capacity-of-a-small-disc`).
- **7단원**: **z 가까이에서 매끄럽다**·**z 가까이에서 u 를 주는 함수**(`estimate-for-an-inclusion`), **분극 인수**(`polarization-factor`), **벌칙항**·**벌칙의 크기**(`penalization-to-a-closed-subspace`).

강의 안에서 가려 쓸 말:

- **z 의 둘레에서 매끈하다**(6단원)는 𝐇¹₀(Ω) 의 원소 w 의 말이고, **z 가까이에서 매끄럽다**(7단원)는 𝐋²(Ω) 의 하중 f 의 말이다. 둘 다 무한 번이 아니라 **두 번** 연속미분가능한 함수가 준다는 뜻이다. 뒤의 것은 그 함수가 𝓡² 에 든다는 것도 요구한다.
- **물질 미분** 𝑢̇[V] 는 영역 안쪽의 V 에도 의존하고(`material-derivative` (4)), **모양 미분**은 경계의 V 만으로 정해진다(`domain-perturbation` (4)).
- **첫 계수**는 함수 j 의 말, **위상미분**은 한 문제의 범함수 J 의 말이다. 전도율의 **일차 어림**은 k 가 1 에 가까울 때의 것이고 위상미분이 아니다.
- **컴플라이언스** C 는 작을수록 판이 단단하다는 뜻으로 읽는 값이고, **에너지** E = −½C 는 방향이 반대이다.
- **섭동의 계수행렬**을 "계수행렬"로만 줄이지 않는다. 선형대수에서는 연립일차방정식의 것이다.

다른 강의와 겹치는 이름과 기호:

- 약해와 소볼레프 공간 입문(`sobolev-spaces-intro.md`): 노이만 고윳값 **μ_k(Ω)** 와 분극 인수 **μ(k)**. 거기서는 첨자가 번호이고 여기서는 인자가 전도율이다. 거기의 디리클레 문제의 형식은 시험하는 원소가 첫째 자리이다. 거기의 Q 는 상자나 에너지이고 여기의 Q 는 q 를 주는 함수이다. 거기의 η_δ 는 원점 가까이에서 0 이고 여기의 η 는 z 가까이에서 1 이다.
- 힐베르트 공간과 함수해석 입문(`hilbert-spaces-intro.md`): **수반 상태**는 벡터이고 수반작용소가 아니다. 랙스–밀그램 정리의 형식에서 상태를 첫째 자리에 두는 꼴은 `differentiable-family-of-weak-problems` (1)이다.
- 범주론 입문(`category-theory-intro.md`): 함자의 **수반**과 다르다.
- 변분법 입문(`calculus-of-variations-intro.md`): 거기의 라그랑지언 L 은 적분하는 함수이다. 여기의 라그랑지언 Λ 는 방정식을 제약으로 본 것이다.
- 볼록최적화 입문(`convex-optimization-intro.md`): **Λ(x, λ, κ)** 의 λ, κ 는 승수이다. 여기의 Λ(t, v, w) 에서 승수에 해당하는 것은 w 이고, κ 는 승수가 아니다. 일계 최적성 조건은 볼록함수의 것이고 `topological-optimality-condition` 은 작은 구멍 하나에 대한 필요조건이다.
- 제어 이론 입문(`control-theory-intro.md`): **상태**는 시각마다의 ℝⁿ 의 점이고 여기서는 방정식의 해이다.
- 정보이론 입문(`information-theory-intro.md`)의 채널 용량 Cap(W), 스펙트럼 그래프 이론(`spectral-graph-theory.md`)의 섀넌 용량 Θ(G): 여기의 **용량** cap_Ω(z, ε) 은 에너지의 최솟값이다.
- 특수함수 입문(`special-functions-intro.md`): 베셀 함수 J₀, J₁ 과 영점 j_{0,1} 을 그대로 쓴다. 범함수 J, 값 j(ε) 와 글자가 같다.
- 에르고딕 이론 입문(`ergodic-theory-intro.md`)의 b배 사상과 집합론 2(`set-theory-2.md`)의 밑을 바꾸는 함수도 **T_b** 이다. 여기의 T_b 에서 b 는 벡터이다.
- 조합론과 그래프(`combinatorics-and-graphs.md`)의 이웃 집합 Γ_G(v), 다변수 해석학 2(`multivariable-analysis-2.md`)의 그래프 Γ_f: 여기의 **Γ_g** 는 공간 𝐕_ε 위의 선형 범함수이고 그래프가 아니다.
- 미분위상 입문(`differential-topology-intro.md`): 이름이 비슷하지만 **위상미분**과 관계없다. 범프 함수(`smooth-bump-functions`)만 빌려 쓴다.

## 증명되어 번호로 인용하는 것

폴더는 괄호 안에 적는다. 따로 적지 않으면 partial-differential-equations 이다.

위상미분 입문 1단원(영역의 섭동)에서 증명되어 번호로 인용하는 것: `domain-perturbation`의 (1)–(5) (파일은 calculus-of-variations. (1) **미분동형** (i) 거리의 두 쪽 어림 (ii) 미분동형 (iii) 행렬식은 양수 (2) 집합의 상 (i) 폐포·내부·경계 (ii) 움직이는 거리 (iii) 유계, 콤팩트 (3) 경계의 값이 정하는 영역 (4) **모양 미분은 경계의 값만 쓴다** (5) 상수배), `derivatives-of-the-perturbation-coefficients`의 (1)–(4) (파일은 real-analysis. (1) 연속과 대칭 (2) n = 2 의 정확한 식 (3) **일차 어림 Ct²** (4) 위아래 어림 ½, 2, ¼, 4), `derivative-of-a-domain-integral`의 (1)–(5) (파일은 calculus-of-variations. (1) 점마다의 어림 (2) 콤팩트 조르당 가측 집합 (3) **영역 적분의 모양 미분 ∫div(FV)** (4) 경계로 (i) 입방체 (ii) 원판 (iii) 고리 (5) 부피), `examples-of-domain-derivatives`의 (1)–(5) (파일은 calculus-of-variations. (1) 아핀 변형장 (2) 늘리기 (i)(ii) (3) 평행이동 (4) 한쪽으로 늘리기 (i)(ii) (5) 돌리는 방향).

위상미분 입문 2단원(수반법)에서 증명되어 번호로 인용하는 것: `finite-dimensional-adjoint-method`의 (1)–(4) (파일은 optimization. (1) 상태의 도함수 (2) **수반 상태** (3) 매개변수가 여럿 (4) 일차가 아닌 범함수), `differentiable-family-of-weak-problems`의 (1)–(4) (파일은 functional-analysis. (1) **첫째 자리에 미지의 벡터가 있는 랙스–밀그램** (2) 해의 차의 어림 (3) 도함수는 하나 (4) **상태의 미분** (i) 강압적이고 해가 있다 (ii) 도함수의 방정식 (iii) 어림), `adjoint-state`의 (1)–(5) (파일은 functional-analysis. (1) **있음, J(u) = ℓ(q)** (2) **ℓ′(q) − a′(u₀, q)** (3) 매개변수에도 의존하는 범함수 (4) 이차 범함수 (5) 컴플라이언스와 에너지), `lagrangian-of-a-state-equation`의 (1)–(3) (파일은 functional-analysis. (1) (i) 상태방정식 (ii) 수반 방정식 (2) 상태를 넣으면 w 에 관계없다 (3) 매개변수로만 미분하기), `difference-formula-with-the-perturbed-adjoint`의 (1)–(5) (파일은 functional-analysis. **강압적이라는 가정이 없는 등식** (1) 섭동된 수반 상태 (2) 섭동된 상태 (3) 나머지 (4) **이차 범함수** (5) 컴플라이언스), `weak-problem-on-a-closed-subspace`의 (1)–(5) (파일은 functional-analysis. 대칭 형식. (1) 에너지 내적 (2) 에너지 사영 (i) 판정 (ii) 직교와 최소 (iii) 어림 (iv) **W 만큼 달라도 v − Pv 는 같다** (3) 좁힌 문제, u_W = Pu₀ (4) **범함수의 차** (5) 컴플라이언스는 커지지 않는다), `derivative-with-respect-to-conductivity`의 (1)–(5) (ℝⁿ. (1) 형식의 미분 (2) 값의 미분 (3) 차와 오차 (4) 컴플라이언스 (5) 작은 원판의 일차 어림).

위상미분 입문 3단원(모양 미분)에서 증명되어 번호로 인용하는 것: `pulled-back-poisson-problem`의 (1)–(4) ((1) 당김은 전단사 (2) **두 문제는 같다** (3) 값의 이동 (i) 에너지와 하중 (ii) 목표와의 차 (4) 고른 어림), `material-derivative`의 (1)–(4) ((1) 형식과 하중의 미분 (2) **물질 미분** (3) V 에 대해 선형 (4) 경계의 값만으로는 정해지지 않는다), `shape-derivative-of-the-dirichlet-energy`의 (1)–(4) (파일은 calculus-of-variations. (1) E = −½C (2) **에너지의 모양 미분** (3) dC = −2dE (4) (i) 평행이동 (ii) 늘리기 (n + 2)E), `hadamard-formula`의 (1)–(6) (파일은 calculus-of-variations. 원판, 두 원 사이, 직사각형. (1) 발산 정리 (2) 경계에서의 기울기 (3) 발산으로 쓰기 (4) **아다마르 공식** (5) 법선 성분과 부호 (6) 직사각형의 꼭짓점), `shape-derivative-of-the-tracking-functional`의 (1)–(3) (파일은 calculus-of-variations. (1) 수반 상태 (2) **모양 미분** (3) 경계의 꼴), `shape-derivative-examples`의 (1)–(5) (파일은 calculus-of-variations. (1) 원판 −πR⁴/16 (2) 원판을 아무 방향으로나 (3) 타원 (i) 값 (ii) 미분 (iii) 넓이가 같은 타원 (4) 평행이동 (5) 자리에 따라 다른 하중).

위상미분 입문 4단원(위상미분의 정의와 셈할 수 있는 예)에서 증명되어 번호로 인용하는 것: `topological-derivative`의 (1)–(4) (파일은 calculus-of-variations. (1) **유일성과 전개식** (2) 선형성과 상수배 (3) **크기 함수 바꾸기** (i) 비가 수렴 (ii) 거꾸로 (iii) 발산 (4) 연쇄 법칙), `topological-derivative-of-domain-integrals`의 (1)–(3) (파일은 calculus-of-variations. (1) **구멍 −F(z)** (2) 오차 (3) 원판을 더하기), `radial-neumann-hole`의 (1)–(5) ((1) 유일성 (2) 해 (3) 적분 (4) **−R²/2** (5) 해의 차), `radial-dirichlet-hole`의 (1)–(5) ((1) 해 (2) 적분 (3) 넓이로 나누면 발산 (4) **−πR⁴/8** (5) 한 점에서의 수렴), `annulus-with-linear-data`의 (1)–(5) ((1) 함수 v_m (2) 노이만 −2 (3) 디리클레 2 (4) **전도율이 다른 원판 −2(1 − k)/(1 + k)** (5) 유일성 (i)–(iii)), `inclusion-in-an-interval`의 (1)–(4) (파일은 ordinary-differential-equations. (1) 해 (2) 적분의 변화 (3) **첫 계수 (1 − k)/k·u′(c)²** (4) k 가 작을 때).

위상미분 입문 5단원(노이만 조건의 작은 구멍)에서 증명되어 번호로 인용하는 것: `function-space-with-a-hole`의 (1)–(4) ((1) 힐베르트 공간 (2) 𝐇¹₀(Ω) 에서의 제한 (3) 구멍 안에서 정해지지 않은 함수 (4) 𝐇¹₀(Ω_ε) 보다 크다), `inequalities-outside-a-small-disc`의 (1)–(5) ((1) 원 위의 제곱 (2) **푸앵카레 부등식, 상수 R/2 는 ε 에 따르지 않는다** (3) **원의 범함수 Γ_g** (4) 실제의 적분 (5) 구멍 가까이의 고리), `poisson-problem-with-a-neumann-hole`의 (1)–(4) ((1) 해의 존재와 유일성, 최소 (2) 그린 등식 (3) **구멍이 없는 해와의 차** (4) 식으로 적은 해), `corrector-for-a-neumann-hole`의 (1)–(5) ((1) 모양 (2) 보정한 일차함수 (3) 제곱의 적분 (4) **약한 꼴의 등식** (5) 크기), `estimate-of-the-neumann-corrector`의 (1)–(4) ((1) **나머지 A_uε²√Λ** (2) 차의 노름 (3) 차의 에너지 (4) 기울기가 0 인 자리), `topological-expansion-for-a-neumann-hole`의 (1)–(4) ((1) 정확한 식 (2) **전개, 나머지 Cε³ln(R/ε)** (3) **위상미분 2⟨∇U, ∇Q⟩ − f₀Q − h₀U** (4) (i) 하중이 0 (ii) 수직), `compliance-with-a-neumann-hole`의 (1)–(4) ((1) 컴플라이언스 (2) 에너지 (3) 하중이 없는 자리 (4) **영역 전체의 적분은 0**).

위상미분 입문 6단원(디리클레 조건의 작은 구멍)에서 증명되어 번호로 인용하는 것: `hole-with-dirichlet-condition`의 (1)–(5) ((1) W_ε = ext(𝐇¹₀(Ω_ε)) (2) 구멍이 있는 문제 (3) **범함수의 차** (4) 구멍이 작아질 때 (5) 하중의 부호), `circle-mean-functional`의 (1)–(4) ((1) 원판 위의 적분으로 (2) 유계 (3) 함수로 주어진 원소 (4) 하나뿐임), `logarithmic-profile`의 (1)–(6) ((1) **m_ε 을 에너지 내적으로 주는 원소**, W_ε 과 직교 (2) 에너지 2πL_ε (3) 𝐋² 의 크기 (4) ρ₀ 에 따르지 않는다 (5) 영역이 커질 때 (6) **원판의 로뱅 상수**), `part-removed-by-a-dirichlet-hole`의 (1)–(3) ((1) 없어지는 부분의 모양 (2) **에너지 내적 2πw(z)w′(z)/L_ε** (3) 𝐋² 의 크기), `capacity-of-a-small-disc`의 (1)–(5) ((1) 가장 작은 에너지 (2) **2π/L_ε** (3) 비교 (4) 가운데의 원판 (5) 두 원판 사이), `topological-expansion-for-a-dirichlet-hole`의 (1)–(4) ((1) **전개, 나머지 A_{u,q}ε²** (2) **위상미분 −2πu(z)q(z)**, 그다음 항 (3) 컴플라이언스 (4) 넓이로 나누기), `comparison-of-the-two-holes`의 (1)–(3) ((1) 크기 함수의 비 (2) 부호 (3) 하중이 없는 조각).

위상미분 입문 7단원(전도율이 다른 작은 원판)에서 증명되어 번호로 인용하는 것: `conductivity-inclusion-problem`의 (1)–(5) ((1) 형식 (2) 해의 차 (3) **값의 차** (4) 컴플라이언스의 비교 (5) 식으로 적은 해), `disc-in-a-uniform-field`의 (1)–(5) ((1) 모양과 크기 (2) **원판 안의 기울기 2b/(1 + k)** (3) 잘라 낸 보정 함수 (4) **약한 꼴의 등식** (5) 에너지), `estimate-for-an-inclusion`의 (1)–(4) ((1) 남은 항의 방정식 (2) **남은 항 Cε²** (3) 원판 안의 기울기 (4) 보정하지 않은 차), `topological-expansion-for-an-inclusion`의 (1)–(4) ((1) **전개, 나머지 Cε³** (2) **위상미분** (3) 컴플라이언스 (4) 목표와의 차의 제곱), `polarization-factor`의 (1)–(4) ((1) 범위와 대칭 (2) **1 − k < μ(k) < (1 − k)/k**(k ≠ 1) (3) 컴플라이언스의 부호 (4) 구멍 난 원판과의 비교), `penalization-to-a-closed-subspace`의 (1)–(4) (파일은 functional-analysis. (1) 벌칙이 없는 부분공간 (2) 해의 존재 (3) 최소 에너지의 단조성 (4) **극한** (i) 해 (ii) 벌칙항 (iii) 범함수), `rigid-inclusion`의 (1)–(4) ((1) 문제 (2) 전도율이 끝없이 커질 때 (3) **전개, 첫 계수 −2⟨∇u, ∇q⟩** (4) 컴플라이언스).

위상미분 입문 8단원(쓰임)에서 증명되어 번호로 인용하는 것: `topological-derivative-of-the-tracking-functional`의 (1)–(3) (파일은 calculus-of-variations. (1) **노이만 구멍** (2) 전도율이 다른 원판 (3) 디리클레 구멍, 비용을 재는 두 방법), `topological-derivative-as-a-limit-of-shape-derivatives`의 (1)–(5) (파일은 calculus-of-variations. (1) 크기 함수 (2) **도함수의 몫의 극한** (3) 몫의 범위 (4) 두 크기 함수 (i)(ii) (5) **j′(ε) 은 모양 미분**), `derivative-with-respect-to-the-hole-radius`의 (1)–(3) (파일은 calculus-of-variations. 노이만 구멍의 에너지. (1) 미분계수 (2) 구멍이 작을 때 (3) 위상미분을 다시 얻기), `topological-optimality-condition`의 (1)–(4) (파일은 calculus-of-variations. (1) **필요조건** (2) 부호가 정하는 비교 (3) 모든 점에서 (4) 넓이에 값을 매기기), `where-to-make-a-hole-in-a-disc`의 (1)–(4) (파일은 calculus-of-variations. (1) 자리의 함수 (i) 노이만 (ii) 디리클레 (iii) 전도율 k (iv) 기울기가 0 인 원판 (2) 가장 작은 자리 (i)–(iv) (3) 두 자리의 비교 (4) 넓이에 값을 매기기), `first-eigenvalue-with-a-dirichlet-hole`의 (1)–(4) ((1) 단조성 (2) **위쪽 어림** (3) 없어지는 에너지 (4) 구멍이 작을 때), `expansion-of-the-first-eigenvalue`의 (1)–(3) (λ₁ < λ₂ 일 때. (1) **2πU₁(z)²/ln(1/ε)** (2) 고유벡터 (3) 위상미분), `eigenvalue-of-a-punctured-disc`의 (1)–(4) ((1) 구멍이 없을 때 (2) **2J₀(j‖z‖)²/J₁(j)²** (3) 자리 (4) 다른 크기의 원판).

## 인용할 때 조심할 것

- `domain-perturbation` (4)의 "경계의 값만 쓴다"는 모양 미분의 것이다. 물질 미분에는 쓰지 않는다. 이 정의에서 모양 미분이 V 에 대해 선형이라는 것은 일반으로는 말하지 않았고((5)는 상수배만), 영역 적분·에너지·목표 추적 범함수마다 따로 증명한다.
- `derivative-of-a-domain-integral` (3)은 조르당 가측인 유계 열린집합의 것이다. F 는 영역과 함께 움직이지 않는다.
- `hadamard-formula` (4)–(6)은 세 영역에서만이고, **해가 경계를 넘어까지 두 번 연속미분가능하다고 가정한다.** f 가 0 이 아닌 상수이면 직사각형에서는 그런 해가 없다((6)).
- `adjoint-state` (2)–(5)는 매개변수에 대해 고르게 미분가능할 때이다. 구멍을 낼 때에는 이 가정이 성립하지 않으므로 `difference-formula-with-the-perturbed-adjoint` 와 `weak-problem-on-a-closed-subspace` 를 쓴다.
- `weak-problem-on-a-closed-subspace` 의 a 는 대칭이다.
- `topological-derivative` (3)(ii)는 D ≠ 0 일 때이다. 첫 계수가 0 인 것만으로는 다른 크기 함수에 대한 첫 계수가 있는지 알 수 없다.
- `topological-expansion-for-a-neumann-hole` 의 J(Ω_ε) 은 **구멍 밖에서만 잰다**. 그래서 −f₀Q − h₀U 가 나온다. 전도율을 바꾸는 (다)의 방식에는 이 항이 없고, 그래서 μ(k) 에서 k → 0⁺ 로 보낸 값은 f₀(z)Q(z) + h₀(z)U(z) = 0 일 때만 노이만 구멍의 위상미분과 같다.
- 목표 추적 범함수의 노이만 구멍에서는 마지막 항이 −h₀U 가 아니라 **−½(U − u_d)²** 이다(`topological-derivative-of-the-tracking-functional` (1)).
- `compliance-with-a-neumann-hole` (3)은 구멍 자리에 하중이 없을 때이다. 하중이 있으면 컴플라이언스가 줄 수 있다.
- `part-removed-by-a-dirichlet-hole` 과 `topological-expansion-for-a-dirichlet-hole` 의 어림은 0 < ε ≤ ρ₀/8 일 때이다. 로그 윤곽 함수는 ε ≤ ρ₀/4, 노이만 구멍과 전도율이 다른 원판의 어림은 ε ≤ ρ₀/2, 기울기가 0 인 원판은 ε ≤ ρ₀/4 이다.
- 디리클레 구멍에서 나머지 A_{u,q}ε² 은 **1/L_ε 로 적은 전개**의 것이다. 1/ln(1/ε) 로 적으면 나머지는 그 제곱의 크기이고, 계수에 로뱅 상수가 나온다((2)).
- 컴플라이언스의 첫 계수는 두 구멍에서 크기 함수가 달라 그 수끼리 견줄 수 없다.
- 로뱅 상수의 부호: 원판의 가운데에서 κ_z = ln R 이다. 로뱅 함수를 반대 부호나 1/(2π) 배로 쓰는 문헌이 있다.
- `topological-expansion-for-an-inclusion` 의 상수 C 는 k 에 의존한다. **k 를 0 이나 ∞ 로 보내는 극한과 ε 의 극한을 바꾸는 데 쓸 수 없다.** k → ∞ 의 문제는 `rigid-inclusion` (3)이 따로 증명하고, k → 0⁺ 의 문제와 노이만 구멍을 잇는 정리는 없다.
- `rigid-inclusion` 의 원판에서는 값이 상수일 뿐 0 이 아니어도 된다. 디리클레 구멍과 다르다.
- `topological-optimality-condition` (1), (3)은 필요조건이다. 위상미분이 어디에서나 0 이상이라는 것에서 최적이라는 결론을 내지 않는다.
- `first-eigenvalue-with-a-dirichlet-hole` 은 λ₁ 이 단순하지 않아도 되지만 위쪽 어림만 준다. 두 쪽의 전개 `expansion-of-the-first-eigenvalue` 는 λ₁ < λ₂ 를 가정하며 연결이면 성립한다. 연결이 아니면 U₁(z) = 0 인 z 가 있을 수 있다.
