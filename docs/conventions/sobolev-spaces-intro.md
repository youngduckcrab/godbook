# 표기와 약속: 약해와 소볼레프 공간 입문

강의 `sobolev-spaces-intro` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다. 글자를 새로 정할 때는 이 폴더 전체를 검색해 겹침을 확인한다.

## 강의 전체에서 지킨 것

- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 유계인 열에서 부분열을 고르는 대신 `attained-limits-in-closed-convex-sets`(노름이 가장 작은 점)를 쓴다.
- **𝐋²(Ω) 의 원소는 함수가 아니다.** 𝐋²(Ω) 는 콤팩트 집합 밖에서 0 인 연속함수의 공간 C_c(Ω) 에 내적 ∫_Ω fg 를 준 것의 완비화이고(`l2-space-of-an-open-set`), 원소는 그 완비화의 벡터이다. ∫_Ω 는 리만 적분의 소진열로 정한 `integral-on-an-open-set`(수리통계학 입문)의 것이다. 르베그 제곱적분가능한 함수의 공간과 같다고 쓰지 않는다.
- **함수 f 와 f 가 주는 원소 J_Ωf 를 늘 구별해 적는다.** f ∈ 𝓡²(Ω) 는 원소를 하나 주고, 연속인 점에서의 값은 원소가 정한다(`l2-space-of-an-open-set` (2)(iii)). 어떤 𝓡² 의 함수도 주지 않는 원소가 있다(`unbounded-function-of-finite-energy` (3)). "u(x)", "거의 어디서나"를 원소에 쓰지 않는다.
- 원소에 하는 일(제한, 영 연장, 곱, 변수변환, 합성, 부호)은 저마다 **조밀한 부분에서 정해지는 하나뿐인 연속 사상**이나 내적의 조건으로 정한다. u ≥ 0 은 0 ≤ φ 인 모든 시험함수와의 내적이 0 이상이라는 말이다.
- **스칼라는 늘 실수이다.**
- **영역**: 1·2단원의 Ω 는 아무 열린집합이다(공집합, 유계가 아닌 것, 연결이 아닌 것을 허락한다). 3단원부터는 유계인 것이 기본이지만 항목마다 가정이 다르므로 확인한다. 경계가 매끄럽다는 가정은 어디에도 없고, 경계까지의 정리는 바깥 공 조건이나 상자·원판·고리로 적는다.
- **"경계에서 0"은 u ∈ 𝐇¹₀(Ω) 라는 뜻이고 경계의 점에서 값을 읽는 말이 아니다.** n ≥ 2 이면 이 조건은 한 점을 보지 못한다(`logarithmic-cutoffs-at-a-point` (2)). n = 1 이면 본다((4)).
- **경계의 값(경계 자취)은 상자, 평면의 원판, 평면의 고리에서만 있다.**
- 시험함수는 C_c^1(Ω) 의 원소이다. C_c^∞(Ω) 만으로 충분하다는 것이 정리이다(`weak-derivative` (2), `sobolev-space-h1-zero` (1), `weak-solution-of-the-dirichlet-problem` (1)).
- 형식 a(v, u) 의 **둘째 자리가 해**이고 첫째 자리가 시험하는 원소이다.
- 다루지 않은 것: 르베그 측도, L^p 와 W^{k,p}(p ≠ 2), 영역 전체에서 매끄러운 함수로 어림하는 마이어스–세린의 정리, 경계가 C¹ 이거나 립시츠인 일반 영역의 자취와 연장, 경계까지의 𝐇² 정칙성(경계가 C^∞ 인 영역의 것은 laplace-and-poisson-equations 의 `regularity-up-to-the-boundary` 에 있다), 최선의 지수의 소볼레프 매장, 차수가 분수인 공간(원 위의 경계값만 7단원 `boundary-values-of-finite-energy` 에 있다), 분포 이론. 도구로서의 목록은 `missing-tools.md` 의 "약해와 소볼레프 공간 입문" 줄.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 제곱적분가능한 함수의 공간 | $\mathcal{R}^2(\Omega)$, $\langle f, g \rangle_\Omega$, $\lVert f \rVert_\Omega$ | 1단원. `square-integrable-functions-on-an-open-set`. 상자마다 적분가능하고 ∫_Ω f² < ∞ 인 함수. **‖·‖_Ω 는 노름이 아니라 반노름**이다 |
| 콤팩트 집합 밖에서 0 인 함수 | $C_c(\Omega)$, $C_c^k(\Omega)$, $C_c^\infty(\Omega)$ | 같은 항목. K ⊆ Ω 가 Ω 안의 콤팩트 집합. 0 으로 늘인 함수는 $\widetilde{\varphi}$ |
| 제곱적분의 힐베르트 공간, 함수가 주는 원소 | $\mathbf{L}^2(\Omega)$, $J_\Omega f$ | `l2-space-of-an-open-set`. 굵은 L. N 이 뺄 수 있는 집합이면 f ∈ 𝓡²(Ω − N) 이 주는 것도 J_Ωf. 상수함수의 것은 J_Ω1 |
| 벡터 꼴 | $\mathbf{L}^2(\Omega)^m$ | 같은 항목 (4)(iii). 내적은 성분의 합 |
| 제한, 영 연장 | $\operatorname{res}_V u$, $\operatorname{ext}_\Omega w$ | `restriction-and-zero-extension-in-l2`. res 의 첨자는 **가는 곳** V, ext 의 첨자도 **가는 곳** Ω |
| 유계 함수, 행렬값 함수를 곱하기 | $\mathsf{M}_g$, $\mathsf{M}_A$ | `multiplication-operators-on-l2-of-an-open-set` |
| 원소의 함수를 곱하기 | $\mathsf{M}_{g(u)}$ | `lipschitz-functions-of-l2-elements` (2). u 는 원소이고 g : ℝ → ℝ |
| 변수변환 | $S_T$, $T^*$, $\lvert \det DT \rvert$ | `change-of-variables-in-l2`. S_T 는 √\|det DT\| 를 곱해 내적을 보존한다. **T^\* 는 당김이고 수반작용소가 아니다.** 야코비 행렬식의 절댓값은 늘 풀어 적는다 |
| 매끄럽게 하는 핵과 결과 | $\varrho_\varepsilon$, $\Omega_{[\varepsilon]}$, $u^{[\varepsilon]}$ | `mollification-in-l2`. Ω_{[ε]} = {x : C(x, ε) ⊆ Ω}. u^{[ε]} 는 **함수**이고 Ω_{[ε]} 에서만 정해진다 |
| 합성한 원소, 양의 부분 | $\theta(u)$, $u^+$, $u^-$, $\lvert u \rvert$ | `lipschitz-functions-of-l2-elements`. u^- 는 max{−t, 0} 이라 **0 이상**이다 |
| 원소의 부호와 대소 | $u \ge 0$, $u \le v$, $m \le u$ | 같은 항목 (4), 수와의 비교는 `weak-maximum-principle-for-weak-solutions` |
| 약한 도함수, 약한 기울기 | $\mathsf{D}_j u$, $\mathsf{D}u$ | 2단원. `weak-derivative`. 보통의 편도함수는 $\partial_j$. 한 변수이면 𝖣u 가 𝖣₁u |
| 소볼레프 공간 | $\mathbf{H}^1(\Omega)$, $\langle u, v \rangle_{\mathbf{H}^1}$, $\lVert u \rVert_{\mathbf{H}^1}$ | `sobolev-space-h1`. 굵은 H. 코호몰로지가 아니다. ‖u‖² + ‖𝖣u‖² |
| 로그 잘라내기 | $\chi_\delta$, $N_\delta$, $E_n(\delta)$, $\eta_\delta$ | `weak-derivatives-of-classical-functions` (5). χ_δ 는 원점 가까이에서 **1**, η_δ 는 원점 가까이에서 **0**. E_2(δ) = 2π/ln(1/δ) |
| 깎은 양의 부분 | $g_\delta$, $\theta_\delta$ | `chain-rule-in-h1` (4). θ_δ′ = g_δ² |
| 경계에서 0 인 원소의 공간 | $\mathbf{H}^1_0(\Omega)$ | 3단원. `sobolev-space-h1-zero`. C_c^∞ 가 주는 원소의 𝐇¹ 에서의 폐포 |
| 평균 | $\overline{u}$ | `poincare-wirtinger-inequality-on-a-box`, `neumann-problem-in-weak-form`. **수**이다. $\overline{\Omega}$ 는 폐포 |
| 계수의 조건, 형식 | $(A, c_0)$, $c$, $C$, $a(v, u)$ | 4단원. `weak-solution-of-the-dirichlet-problem`. c 는 아래 상수, C 는 위 상수. c_0 은 상수가 아니라 0 이상인 함수. **A 의 대칭은 가정하지 않는다** |
| 해를 주는 작용소 | $S$ | 같은 항목 (4). 𝐋² 에서 𝐋² 로. S_T 와 다르다 |
| 경계값이 g 인 원소 전체, 에너지 | $\mathcal{K}_g$, $Q(v)$ | `dirichlet-principle-with-existence`, `inhomogeneous-boundary-values-in-h1`. Q = ½a(v, v) − ⟨v, f⟩ − ⟨𝖣v, F⟩. 상자 Q 와 글자가 같다 |
| 두 물질의 계수 | $\gamma$, $k$, $u_{\mathrm{i}}$, $u_{\mathrm{e}}$ | `transmission-conditions`. 원판 안이 k, 밖이 1 |
| 갤러킨 근사 | $u_V$, $u_h$ | `galerkin-method-and-cea-lemma`, `linear-finite-elements-on-an-interval`. V 는 부분공간이다. 모자 함수는 φ_i, 나눈 간격의 최댓값은 h |
| 무게의 변화를 재는 함수 | $b$, $\Psi_\varepsilon$ | 5단원. `weyl-lemma` 에서만 |
| 잇단 편미분, 안쪽 어림의 상수 | $\partial_\tau$, $\lvert \tau \rvert$, $C_\tau$ | `interior-estimates-for-harmonic-functions`. C_τ = ‖∂_τϱ₁‖ |
| 더 높은 차수의 공간 | $\mathbf{H}^k(\Omega)$, $\mathbf{H}^k_{\mathrm{loc}}(\Omega)$, $\mathsf{D}_\alpha u$ | `higher-sobolev-spaces-and-continuity`. 합은 길이 k 이하의 **번호 열** 전체에 걸친다(다중지수가 아니라서 노름의 상수가 책과 다르다) |
| 차분몫 | $\Delta_{h,j}u$ | `difference-quotients-and-interior-regularity`. 𝐋²(V) 의 원소. h 는 음수여도 된다 |
| 장벽함수 | $w$, $M_0$, $D$, $z$, $R$ | `boundary-continuity-by-barriers`. 항목 안의 이름 |
| 고유공간, 고유계 | $E_\lambda$, $(\lambda_k)_{k \in I}$, $(e_k)_{k \in I}$, $c_k(v)$ | 6단원. `eigenvalues-of-a-compactly-embedded-form`. I 는 ℕ 이거나 {1, …, d}. ‖ιe_k‖ = 1 |
| 디리클레 고윳값 | $\lambda_k(\Omega)$, $E_\lambda(\Omega)$, $\lambda_k(W)$, $E_\lambda(W)$ | `dirichlet-eigenvalues-of-a-bounded-open-set`. **작은 것부터, 중복도만큼 되풀이**. W 는 𝐇¹₀(Ω) 의 닫힌 부분공간 |
| 계수가 있는 디리클레 고윳값 | $\lambda_k(\Omega; \gamma)$ | `min-max-and-domain-monotonicity` (4) |
| 짝 | $(V, a, \iota)$ | 같은 항목. 이 항목에서만 쓰는 줄임 |
| 상자의 단면, 경계 자취 | $\mathsf{s}^j_t u$, $\mathsf{s}^j_{a_j}u$, $\mathsf{s}^j_{b_j}u$, $(t; y)_j$ | 7단원. `slices-and-boundary-trace-on-a-box`. n ≥ 2. 값은 한 차원 낮은 상자의 𝐋² 의 원소 |
| 원 위의 단면, 경계 자취 | $\mathsf{s}_r u$ | `boundary-trace-on-circles`. **값은 𝐋²((−π, π)) 의 원소이고 각 θ 로 잰다.** 길이로 재는 적분에는 r 을 곱한다 |
| 고른 면에서 0 인 원소 | $\mathbf{H}^1_\Gamma(Q)$ | `zero-trace-on-a-box` (3). Γ 는 면의 집합 |
| 늘이는 사상 | $\mathsf{E}$, $\mathsf{F}$ | `gluing-and-extension-across-circles-and-faces`, `neumann-problem-in-weak-form` (4). 𝖥u 는 u 가 아니라 **u 에서 평균을 뺀 것**을 늘인다 |
| 노이만 고윳값 | $\mu_k(\Omega)$, $N_\mu(\Omega)$ | `neumann-eigenvalues`. **μ_1(Ω) = 0** 부터 센다 |
| 경계값의 에너지 | $\mathcal{E}(g)$, $\alpha_n(g)$, $\beta_n(g)$ | `boundary-values-of-finite-energy`. ∞ 일 수 있다 |
| 틈이 있는 원판 | $S = B - N$ | 8단원. `slit-disc-example` |

**강의 안에서 뜻이 여럿인 글자** (항목마다 새로 정한다. 두 항목을 함께 인용할 때 확인한다):

- **E**: 무시할 수 있는 집합, 열린 부분집합(3단원), 에너지 E_n(δ), 소진열 E_m(Ω), 고유공간 E_λ, 부분공간(`min-max-and-domain-monotonicity`). 늘이는 사상은 𝖤.
- **N**: 뺄 수 있는 집합, 나눈 개수(4단원), 고유공간 N_μ(Ω), 틈(8단원). **S**: 유한집합, 원, 해를 주는 작용소, 변환 S_T, 사인의 곱 S_m, 틈이 있는 원판.
- **Q**: 상자, 에너지 Q(v), 직교행렬(2단원. 6·7단원의 직교행렬은 P). **W**: 열린집합, 𝐇¹₀(Ω) 의 부분공간, 조각마다 일차인 함수의 공간(`linear-finite-elements-on-an-interval`).
- **h**: 조화함수, 차분몫의 걸음, 나눈 간격, 곱하는 함수. **γ** 는 늘 계수이다.
- **κ_n**: 닫힌 단위 공의 부피(`weak-derivatives-of-classical-functions`), 코사인 cos(nθ)(`boundary-values-of-finite-energy`). **σ** 는 이음 함수, **σ_n** 은 sin(nθ).
- **η**: 잘라내는 함수, 로그 잘라내기 η_δ, 합성하는 함수, 매끄럽게 하는 반지름(`weyl-lemma` (1)(iii)). **θ**: 합성하는 함수와 각. **m(ε)** 는 무게를 준 평균이고 m 은 아래 한계나 번호의 열이다.
- **c, C**: 계수의 조건의 두 상수, C_m(x) 는 코사인의 곱, C_τ 는 안쪽 어림의 상수, C_Ω 는 푸앵카레–비르팅거 부등식의 상수, C(p, r) 는 닫힌 공.

## 용어

- **1단원**: **제곱적분가능**, **시험함수**와 매끄러운 시험함수(`square-integrable-functions-on-an-open-set`), **f 가 주는 원소**(`l2-space-of-an-open-set`), **무시할 수 있다**(`multiplication-operators-on-l2-of-an-open-set`), **당김**(`change-of-variables-in-l2`), **시험함수로 하는 판정**(`mollification-in-l2` (5). 모든 매끄러운 시험함수와의 내적이 0 이면 원소가 0), **합성할 수 있다**와 **0 이상**(`lipschitz-functions-of-l2-elements`).
- **2단원**: **약한 도함수**·**약한 기울기**(`weak-derivative`), **j번째 직선 조건**(`weak-derivatives-of-classical-functions`), **소볼레프 공간**(`sobolev-space-h1`).
- **3단원**: **Ω 의 경계에서 0 이다**(`sobolev-space-h1-zero`), **평균**(`poincare-wirtinger-inequality-on-a-box`).
- **4단원**: **계수의 조건**, **약한 꼴로 만족한다**, **디리클레 문제의 약한 해**(`weak-solution-of-the-dirichlet-problem`), **u 의 경계값이 g 이다**(`inhomogeneous-boundary-values-in-h1`), **갤러킨 근사**·**갤러킨 직교성**·**세아의 보조정리**(`galerkin-method-and-cea-lemma`), **모자 함수**(`linear-finite-elements-on-an-interval`).
- **5단원**: **초조화함수**(`weighted-means-of-superharmonic-functions`), **결론 (ㄱ)**(`weak-solutions-near-smooth-data` 안의 이름), **차분몫**(`difference-quotients-and-interior-regularity`), **바깥 공 조건**·**장벽함수**(`boundary-continuity-by-barriers`).
- **6단원**: **고유계**·**고유벡터**·**고유공간**(`eigenvalues-of-a-compactly-embedded-form`), **디리클레 고윳값**(`dirichlet-eigenvalues-of-a-bounded-open-set`), **고유함수**(`smoothness-of-eigenfunctions` (2)(ii)).
- **7단원**: **단면**·**경계 자취**(`slices-and-boundary-trace-on-a-box`, `boundary-trace-on-circles`), **노이만 문제의 약한 해**(`neumann-problem-in-weak-form`), **노이만 고윳값**(`neumann-eigenvalues`).
- **8단원**: **틈이 있는 원판**(`slit-disc-example`).

강의 안에서 가려 쓸 말:

- **고유벡터는 원소, 고유함수는 그 원소를 주는 매끄러운 함수**이다.
- **경계 자취**를 "자취"로 줄이지 않는다. 자취는 대각합의 별칭이고 호모토피에도 쓰인다.
- **뺄 수 있는 집합**(`integral-on-an-open-set` (6). 빼고 남은 것이 열린집합이다)은 **무시할 수 있는 집합**이지만 거꾸로는 아니다. 직선 조건은 뺄 수 있는 집합에 더 거는 조건이다.
- **약한 꼴로 만족한다**는 방정식만의 말이고 경계를 말하지 않는다. **약한 해**는 거기에 경계 조건까지 더한 것이다. 노이만 문제에서는 시험하는 원소가 𝐇¹(Ω) 전체를 움직이는 것이 경계 조건을 대신한다.
- **영 연장**(ext_Ω. 아무 원소에나 있고 𝐇¹ 을 벗어날 수 있다)과 **늘이기**(𝖤. 𝐇¹ 안에 남지만 원판·상자·고리에서만 있다)를 나눠 쓴다.
- −div(A grad u) 같은 식은 **줄임**이다. 원소에 div, grad, lap 을 실제로 쓰지 않는다.

다른 강의와 겹치는 이름과 기호:

- 위상미분 입문(`topological-derivative-intro.md`): 그 강의의 분극 인수 **μ(k)** 는 전도율 k 의 함수이고 노이만 고윳값 μ_k(Ω) 가 아니다. 전도율 k 는 `transmission-conditions` 의 k 와 같다.
- 힐베르트 공간과 함수해석 입문(`hilbert-spaces-intro.md`): 𝐋²([a, b])(`square-integral-completion`, J)와 𝐋²((a, b))(J_Ω)는 다른 완비화이고 `sobolev-functions-on-an-interval` (1)의 Φ 가 잇는다. 거기의 **T^\*** 는 수반작용소이다. 𝖬_a 는 수열공간의 곱셈 작용소이다. 콤팩트 작용소의 고윳값 λ_k 는 0 으로 가고 여기의 것은 무한히 커진다.
- 편미분방정식 입문(`partial-differential-equations.md`): **디리클레 원리**(`dirichlet-principle`)는 함수의 것이고 최소의 존재를 말하지 않는다. `dirichlet-principle-with-existence` (4)가 둘을 잇는다. 거기의 𝖵_λ 는 정사각형까지 매끄러운 함수의 공간, **N_λ** 는 정수의 순서쌍의 집합이다. **최대 원리**도 함수의 것과 원소의 것(`weak-maximum-principle-for-weak-solutions`)이 따로이다.
- 특수함수 입문(`special-functions-intro.md`): 원판의 고윳값 j²/R² 는 `laplacian-eigenvalues-on-a-disc` 에서 함수로, 여기의 `dirichlet-eigenvalues-of-a-bounded-open-set` (6)에서 원소로 얻는다.
- 수리통계학 입문(`mathematical-statistics-intro.md`): ∫_Ω, 상자마다 적분가능, 뺄 수 있는 집합을 그대로 쓴다. 그 강의의 **상자마다 영집합**이 여기의 **무시할 수 있는 집합**이다. 그 강의의 시험함수는 콤팩트 집합 밖에서 0 일 필요가 없고, **단면** f_x 는 함수이다.
- 중심극한정리(`central-limit-theorem.md`): **시험함수**는 분포수렴을 판정하는 함수이고 여기의 것과 다르다.
- 수리금융 입문(`mathematical-finance-intro.md`): **ϱ** 는 위험측도이고 여기의 핵 ϱ_ε 이 아니다. 옵션의 **장벽**과 장벽함수는 관계없다.
- 볼록최적화 입문(`convex-optimization-intro.md`): **로그 장벽**은 부등식 제약을 벌점으로 바꾸는 함수이다.
- 암호론 입문(`cryptography-intro.md`): **무시할 수 있는 함수**(`negligible-function`)는 빨리 작아지는 함수이다.
- 수치해석 입문(`numerical-analysis-intro.md`): 차분법의 𝖬W 와 간격 h 는 격자 위의 값의 것이다. 유한요소는 이 강의에 구간의 일차 꼴만 있다.
- 선형대수 2(`linear-algebra-2.md`), 호모토피와 기본군(`homotopy-and-fundamental-group.md`), 고전역학의 수학(`classical-mechanics-intro.md`): **자취**는 차례로 대각합의 별칭, 호모토피에서 한 점이 지나는 경로, 운동의 그림이다.
- 스펙트럼 그래프 이론(`spectral-graph-theory.md`): **최소최대 원리**(`courant-fischer-theorem`)는 유한차원의 것이고 여기의 `min-max-and-domain-monotonicity` (1)은 콤팩트하게 들어가는 공간의 것이다.
- 랜덤워크와 전기회로망(`random-walks-and-electric-networks.md`): **디리클레 원리**는 회로망의 에너지의 것이다.
- 미분형식과 스토크스 정리(`differential-forms-and-stokes.md`): T^\*α 는 형식의 당김이다. 여기의 T^\* 는 함수의 당김을 원소로 늘인 것이고 |det DT| 를 곱하지 않는다.
- 군 코호몰로지 입문(`group-cohomology-intro.md`): **res** 는 부분군으로의 제한, 𝐇 가 아닌 H^n 은 코호몰로지, **단면**은 사영의 오른쪽 역이다. 볼록다포체와 격자점 세기(`convex-polytopes-and-lattice-points.md`)의 단면은 다포체와 초평면의 교집합이다.
- 행렬군과 리 대수 입문(`matrix-groups-and-lie-algebras.md`): 위첨자 없는 **𝐇** 는 사원수이다. 여기의 𝐇 에는 늘 위첨자와 열린집합을 적는다.
- 수리생물학 입문(`mathematical-biology-intro.md`): **𝓡** 는 기초 재생산수나 반응의 집합이다. 제어 이론 입문(`control-theory-intro.md`)의 𝓡(A, B) 는 도달가능한 부분공간이다. 여기서는 늘 위첨자 2 를 붙인다.
- 상미분방정식 입문(`ordinary-differential-equations.md`): **𝖣** 는 매끄러운 함수의 미분 사상이다. 여기의 𝖣u 는 원소의 약한 기울기이다.
- 푸리에 변환과 제타 함수의 함수 방정식(`fourier-transform-and-zeta.md`): **𝖥** 는 푸리에 변환이고 여기의 늘이는 사상 𝖥 와 다르다. 복소해석 3(`complex-analysis-3.md`)의 **𝖤_m** 은 바이어슈트라스 기본 인수이다.
- 변분법 입문(`calculus-of-variations-intro.md`): **약한 극소**의 "약한"은 약한 도함수·약한 해와 관계없다. 초과함수 𝓔_L 과 경계값의 에너지 𝓔(g) 도 다르다.
- 복소해석(`complex-analysis.md`): **정칙함수**와 여기의 (안쪽) **정칙성**(해가 매끄럽다는 것)은 다른 말이다.

## 증명되어 번호로 인용하는 것

폴더는 따로 적지 않으면 partial-differential-equations 이다.

약해와 소볼레프 공간 입문 1단원(열린집합의 𝐋² 공간)에서 증명되어 번호로 인용하는 것: `square-integrable-functions-on-an-open-set`의 (1)–(6) (파일은 real-analysis. (1) 코시–슈바르츠와 삼각부등식 (2) 크기가 0 인 함수는 연속인 점에서 0 (3) **C_c 로 어림하기**, 범위를 지킨다 (4) 예 (i) 상자에 드는 유계 함수 (ii) **부피가 0 인 집합 밖에서 연속인 유계 함수** (iii) 콤팩트 집합 밖에서 0 (iv) 조르당 가측이면 리만 적분 (5) 시험함수를 0 으로 늘이기 (6) (i) 제한 (ii) 뺄 수 있는 집합 (iii) 유계 함수를 곱하기), `l2-space-of-an-open-set`의 (1)–(4) (파일은 functional-analysis. (1) **함수가 주는 원소** (2) 같은 원소를 주는 함수 (i) 판정 (ii) 영집합에서만 다르면 같다 (iii) 연속인 점의 값은 정해진다 (3) 뺄 수 있는 집합 (i) Ω − N 위의 함수가 주는 원소 (ii) 잘 맞는다 (iii) 𝐋²(Ω − N) 과 𝐋²(Ω) (4) (i) 가분 (ii) 무한차원 (iii) 𝐋²(Ω)^m), `restriction-and-zero-extension-in-l2`의 (1)–(7) (파일은 functional-analysis. (1) **제한** (2) **영 연장** (i) 정의 (ii) 서로 수반이고 res∘ext = id (iii) 함수의 영 연장 (3) **나누기**, 노름의 제곱의 합 (4) 국소성 (5) 두 번 하기 (6) 어떤 집합 밖에서 0 (7) 커지는 열린집합), `multiplication-operators-on-l2-of-an-open-set`의 (1)–(6) (파일은 functional-analysis. (1) 𝖬_g 의 계산 (2) 무시할 수 있는 집합 (i)(ii) (3) 아래와 위의 부등식 (4) (i) 제한·영 연장과 바꾸기 (ii) **𝖬_{χ_V} = ext∘res** (iii) 밖에서 0 (5) 행렬 (i) 전치와 곱 (ii) 위 한계 (iii) **강압** (6) 곱하는 함수의 극한), `change-of-variables-in-l2`의 (1)–(4) (파일은 functional-analysis. (1) 내적을 지키는 S_T (2) **당김 T^\*** (i) 노름과 내적 (ii) 역과 합성 (iii) 𝖬_g 와 바꾸기 (iv) 제한 (v) 뺄 수 있는 집합 (3) 아핀 사상 (4) 평행이동과 늘이기의 연속), `attained-limits-in-closed-convex-sets`의 (1)(2) (파일은 functional-analysis. (1) **선택 없이 극한을 얻기** (2) T 가 단사이면 하나), `mollification-in-l2`의 (1)–(6) (파일은 functional-analysis. (1) 매끄러움 (2) ℝⁿ 에서 수렴 (3) 안쪽에서 수렴 (4) 연속함수 (i) 고른 수렴 (ii) 편미분과 바꾸기 (iii) 콤팩트 집합 밖에서 0 (5) **시험함수로 하는 판정** (6) 대칭), `lipschitz-functions-of-l2-elements`의 (1)–(4) (파일은 functional-analysis. (1) θ(u) (i) 립시츠 (ii) 합성과 합 (iii) 제한과 영 연장 (iv) 뺄 수 있는 집합 (2) 𝖬_{g(u)} (i)–(v) (3) **양의 부분** (4) **0 이상** (i) 세 가지 말 (ii) 닫힌 볼록집합 (iii) 함수의 부호 (iv) 제한·합성·곱).

약해와 소볼레프 공간 입문 2단원(약한 도함수)에서 증명되어 번호로 인용하는 것: `weak-derivative`의 (1)–(6) ((1) 유일성 (2) **C_c^∞ 로 충분하다** (3) 부등식으로 하는 판정 (4) (i) 선형 (ii) 극한 (iii) 유계이면 있다 (5) **국소성** (i) 제한 (ii) 붙이기 (6) 미분의 순서), `weak-derivatives-of-classical-functions`의 (1)–(5) ((1) 연속미분가능한 함수 (i)–(iii) (2) **이은 자리가 있는 함수** (i) 직선 조건이 있으면 보통의 도함수 (ii) **구면** (iii) **초평면** (iv) 합치기 (3) 한 점은 보이지 않는다(n ≥ 2) (i)(ii) (4) 뛰는 함수 (i) 있으면 0 (ii) 초평면 (iii) 공 (5) **로그 잘라내기** (i) 에너지 (ii) 매끄러운 꼴), `sobolev-space-h1`의 (1)–(4) ((1) **가분인 힐베르트 공간** (2) (i) 제한 (ii) 서로소인 두 조각 (3) 점을 빼기(n ≥ 2) (4) (i) 조밀 (ii) 𝐋² 와 다르다), `local-approximation-in-h1`의 (1)–(4) ((1) 𝖣_j 와 매끄럽게 하기의 교환 (2) (i) **안쪽에서의 수렴** (ii) ℝⁿ 에서의 조밀성 (3) **𝖣u = 0 이면 상수**(연결) (4) 콤팩트 집합 밖에서 0 인 원소 (i) 영 연장 (ii) C_c^∞ 로 어림), `product-and-change-of-variables-in-h1`의 (1)–(5) ((1) **곱** (2) **변수변환** 𝖣(T^\*v) = 𝖬_{DTᵀ}T^\*(𝖣v) (3) **에너지의 변환**, 계수 B (4) (i) 강체 운동 (ii) 늘이기 (iii) 평면의 등각인 변환 (5) 이은 자리가 있는 함수를 곱하기), `chain-rule-in-h1`의 (1)–(5) ((1) **연쇄법칙** (2) 크기 (3) 에너지 부등식 (4) θ_δ (i) 성질 (ii) u^+ 로 수렴 (iii) C_c 에 들 조건 (5) 합성의 연속), `sobolev-functions-on-an-interval`의 (1)–(6) ((1) 𝐋²([a, b]) 와의 비교 (2) **연속함수로 읽기**와 값의 한계 (3) 적분해서 만들기 (4) 부분적분 (5) 약한 도함수가 연속이면 C¹ (6) 조밀성).

약해와 소볼레프 공간 입문 3단원(경계에서 0 인 원소와 부등식)에서 증명되어 번호로 인용하는 것: `sobolev-space-h1-zero`의 (1)–(7) ((1) (i) **C_c^1 의 폐포와 같다** (ii) 콤팩트 집합 밖에서 0 (2) 힐베르트 공간 (3) 곱 (i) 유계인 η (ii) **η ∈ C_c^1 이면 𝐇¹ 에서 𝐇¹₀ 로** (4) 변수변환 (5) **부분적분** (6) 합성 (7) 상수는 들지 않는다), `zero-extension-and-zero-on-a-ball`의 (1)–(3) ((1) (i) **영 연장은 𝐇¹₀ 를 지킨다** (ii) 작은 집합으로 줄이기 (2) **공 위에서 0 인 원소 = 공을 뺀 집합의 𝐇¹₀** (3) 유계 볼록 열린집합의 판정), `vanishing-boundary-values-criterion`의 (1)–(4) ((1) 경계값이 0 인 연속함수 (2) (i) 연속미분가능 (ii) 이은 자리가 있는 함수 (3) 구간 (4) **구면에서 꺾인 함수**), `positive-part-in-h1`의 (1)–(4) ((1) u^+, u^-, \|u\| (2) 끼인 원소 (3) 0 이상인 시험함수로 어림 (4) 최대와 최소), `poincare-friedrichs-inequality`의 (1)–(5) ((1) **띠에 드는 영역, 상수 d/π** (2) 상자에 드는 영역 (3) **⟨𝖣u, 𝖣v⟩ 는 𝐇¹₀ 의 내적** (4) 등호 (5) 가정을 뺄 수 없다 (i)(ii)), `poincare-wirtinger-inequality-on-a-box`의 (1)–(3) ((1) **부등식** (2) 등호 (3) (i) 𝖣u = 0 (ii) 평균이 0 이면 𝖣u 로 잰다), `logarithmic-cutoffs-at-a-point`의 (1)–(4) ((1) 에너지가 작은 봉우리 (2) **점을 빼도 𝐇¹₀ 는 같다**(n ≥ 2) (3) 점에서의 값은 눌리지 않는다 (4) n = 1 은 다르다).

약해와 소볼레프 공간 입문 4단원(약한 해)에서 증명되어 번호로 인용하는 것: `weak-solution-of-the-dirichlet-problem`의 (1)–(5) ((1) **시험함수의 세 가지** (2) **존재와 유일성**, 상수 d/(cπ) 와 1/c (3) (i) 자료에 대해 연속 (ii) 계수에 대한 의존 (4) 해를 주는 작용소 S (5) 국소성 (i)(ii)), `inhomogeneous-boundary-values-in-h1`의 (1)–(4) ((1) 존재와 유일성 (2) (i) 연속 (ii) 경계값이 같을 조건 (iii) 경계에서 같은 연속함수 (3) 에너지 (4) 가장 작은 기울기), `dirichlet-principle-with-existence`의 (1)–(4) ((1) **최소인 원소가 정확히 하나** (2) 최솟값에 가까우면 해에 가깝다 (3) 시험함수만 더할 때 (4) 함수의 디리클레 원리와), `classical-and-weak-solutions`의 (1)–(4) ((1) **고전적 해는 약한 해** (2) 매끄러운 약한 해는 방정식을 만족한다 (3) 구간 (4) 경계의 항이 없는 부분적분), `transmission-conditions`의 (1)–(3) ((1) **원을 사이에 둔 두 물질** (가)–(다) (2) 평면을 사이에 둔 두 물질 (3) **고른 장 속의 원판**), `galerkin-method-and-cea-lemma`의 (1)–(6) (파일은 functional-analysis. (1) 존재와 직교성 (2) **세아의 보조정리** (3) 대칭인 경우 (i)–(iii) (4) 수렴 (5) 연립방정식 (6) 벡터의 수열로), `linear-finite-elements-on-an-interval`의 (1)–(3) ((1) 연립방정식 (2) 나눈 점에서 정확하다 (3) **오차**), `weak-maximum-principle-for-weak-solutions`의 (1)–(4) ((1) 비교 원리 (2) 두 해의 비교 (3) **최대 원리** (4) 크기의 어림 M₀d²/8).

약해와 소볼레프 공간 입문 5단원(안쪽의 정칙성과 고전적 해)에서 증명되어 번호로 인용하는 것: `weyl-lemma`의 (1)–(5) ((1) 무게의 변화 (i)–(iii) (2) 무게를 준 평균의 변화 (3) **바일의 보조정리** (i) 조화함수가 준다 (ii) 값의 식 (iii) 거꾸로 (4) **조화함수는 매끄럽다**, 무게를 준 평균값 (5) 약한 기울기로), `interior-estimates-for-harmonic-functions`의 (1)–(5) ((1) **한 점에서의 어림** (2) 콤팩트 집합 위에서 (3) 𝐋² 에서의 극한 (4) 유계인 조화함수 (5) 리우빌의 정리), `weighted-means-of-superharmonic-functions`의 (1)–(4) ((1) 평균은 줄어든다 (2) **강한 최소 원리** (3) 0 이거나 양수 (4) 강한 최대 원리), `weak-solutions-near-smooth-data`의 (1)–(4) ((1) 고전적 해가 하나 있는 곳 (2) **평면, f₀ 이 두 번 연속미분가능** (3) 한 변수 (4) 오른쪽이 0), `higher-sobolev-spaces-and-continuity`의 (1)–(5) ((1) (i)–(iv) 기본 성질 (2) 값을 누르는 부등식 (3) **𝐇^{n+k}_loc 이면 C^k 함수** (4) 모든 차수이면 매끄럽다 (5) 거꾸로), `difference-quotients-and-interior-regularity`의 (1)–(4) ((1) 차분몫의 크기 (2) 차분몫으로 하는 판정 (3) **𝐇²_loc** (i) 어림 (ii) 방정식 (4) (i) 차수 올리기 (ii) **매끄러운 자료이면 매끄러운 해**), `boundary-continuity-by-barriers`의 (1)–(3) ((1) 장벽함수 (2) 끼우기 (3) (i) 경계값 0 (ii) 경계값 g), `classical-solvability-of-the-poisson-problem`의 (1)–(3) ((1) 바깥 공 조건 (i) 볼록 (ii) 공의 바깥 (iii) 교집합 (2) **고전적 해의 존재와 유일성** (가)–(다) (3) 약한 해와 같다).

약해와 소볼레프 공간 입문 6단원(콤팩트성과 고윳값)에서 증명되어 번호로 인용하는 것: `rellich-theorem`의 (1)–(4) ((1) **𝐇¹₀(Ω) → 𝐋²(Ω), Ω 유계** (2) 상자 (i) 𝐇¹(Q) 전체 (ii) 유한 계수 작용소로 어림 (3) 부분공간 (4) 콤팩트하지 않은 것 (i)(ii)), `eigenvalues-of-a-compactly-embedded-form`의 (1)–(6) (파일은 functional-analysis. (1) **고유계의 존재** (2) 목록과 중복도 (3) 펼치기 (4) 계수의 판정 (i)(ii) (5) 몫의 최솟값 (i)(ii) (6) 방정식의 풀이 (i)–(iii)), `dirichlet-eigenvalues-of-a-bounded-open-set`의 (1)–(8) ((1) (i) **닫힌 부분공간 W 의 목록과 펼치기** (ii) **나타나는 최솟값 λ₁(W)** (iii) 𝐋²(Ω) 의 정규직교 기저 (2) 늘이기 (3) 아래 어림 (4) 목록 알아보기 (5) 상자 (i)–(iii) (6) 원판 (7) 고윳값을 뺀 방정식 (i)(ii) (8) 떨어진 두 조각), `min-max-and-domain-monotonicity`의 (1)–(5) ((1) **최소최대 원리** (2) 비교 (3) 단조성 (i) 영역 (ii) 부분공간 (4) 계수의 단조성 (5) k^{2/n} 의 빠르기), `smoothness-of-eigenfunctions`의 (1)–(3) ((1) 매끄러움 (2) (i) 약한 기울기로 (ii) **고유함수** (iii) **부분공간 W 의 것, V 안에서** (3) 안쪽 어림), `first-dirichlet-eigenfunction`의 (1)–(5) ((1) **첫째 고유함수의 부호, 중복도 1**(연결) (2) 나머지 (3) 부호로 알아보기 (4) 강한 단조성 (5) 연결이 아니면), `small-holes-and-the-first-eigenvalue`의 (1)–(3) ((1) 두 쪽의 어림 (2) 1/ln(1/ε) 의 한계 (3) 반드시 커진다(연결)).

약해와 소볼레프 공간 입문 7단원(경계 자취와 노이만 문제)에서 증명되어 번호로 인용하는 것: `slices-and-boundary-trace-on-a-box`의 (1)–(7) ((1) 조밀성 (2) **단면과 경계 자취** (3) **부분적분** (4) 단면으로 적분하기 (5) 이미 아는 함수 (6) (i) 곱 (ii) 자르기 (iii) 𝐇¹₀ 이면 0 (7) 𝐋² 에서는 안 된다), `zero-trace-on-a-box`의 (1)–(3) ((1) **𝐇¹₀(Q) ⇔ 경계 자취 0** (2) 한 면에서 0 이면 ℓ_j/√2 (3) 고른 면), `boundary-trace-on-circles`의 (1)–(6) ((1) 조밀성 (2) **단면과 경계 자취** (3) 단면으로 적분하기 (4) **부분적분** (5) (i) 이미 아는 함수 (ii) 곱 (iii) 자르기 (6) 𝐇¹₀ ⇔ 경계 자취 0), `gluing-and-extension-across-circles-and-faces`의 (1)–(5) ((1) **이어 붙이기** (i) 원 (ii) 면 (2) 원판에서 늘이기, 상수는 크기에 따르지 않는다 (3) 상자 (4) 고리 (5) 𝐇¹ 전체의 콤팩트성), `neumann-problem-in-weak-form`의 (1)–(5) ((1) 푸앵카레–비르팅거 부등식 (2) **풀리는 조건** (3) 0차 항이 있으면 (4) **원판의 크기에 따르지 않는 상수** (5) 고전적인 해와 (가)(나)), `neumann-eigenvalues`의 (1)–(6) ((1) 목록 (2) 0 과 연결성 (3) 가장 좋은 상수 (4) μ_k ≤ λ_k (5) 늘이기와 옮기기 (6) 상자), `boundary-values-of-finite-energy`의 (1)–(4) ((1) **경계 자취가 될 조건** (2) 에너지가 가장 작은 원소 (3) 조화함수 (4) 연속이지만 경계 자취가 아닌 함수).

약해와 소볼레프 공간 입문 8단원(예와 한계)에서 증명되어 번호로 인용하는 것: `unbounded-function-of-finite-energy`의 (1)–(3) ((1) ln ln(1/\|x\|) 의 에너지 2π (2) 중심의 둘레에서 유계인 함수가 주지 않는다 (3) **어디에서도 함수가 주지 않는 원소**), `slit-disc-example`의 (1)–(5) ((1) 유한한 에너지 (2) 원판의 원소의 제한이 아니다 (3) 제한들의 공간은 닫혀 있고 전체가 아니다 (4) **늘일 수 없다** (5) 𝐇¹₀ 도 틈을 본다), `reentrant-corner-example`의 (1)–(3) ((1) 해 (2) 기울기가 유계가 아니다 (3) **𝐇² 가 아니다**), `neumann-eigenvalues-are-not-monotone`의 (1)–(3) ((1) 대각선을 따라 놓은 직사각형 (2) **단조가 아니다** (3) 디리클레 고윳값과 다른 점).

### 위상미분 입문이 기대는 것

뒤의 강의 `topological-derivative-intro` 의 항목들이 번호로 인용하는 것이다(2027-01-02 에 항목 52개를 검색해 모았다). 진술을 고칠 때 먼저 본다.

- 우변과 내적: `square-integrable-functions-on-an-open-set` (1), (4)(i)(ii)(iv), (5), `l2-space-of-an-open-set` (1), (2)(iii).
- 원판과 그 바깥으로 나누기: `restriction-and-zero-extension-in-l2` (1), (2)(ii), (3), (4), (5), `multiplication-operators-on-l2-of-an-open-set` (1), (2)(i), (3), (4)(ii), (5)(ii).
- 원에서 꺾인 함수: `weak-derivatives-of-classical-functions` (1)(i)(ii), (2)(ii), `vanishing-boundary-values-criterion` (2)(i)(ii), (4).
- 𝐇¹, 𝐇¹₀ 의 계산: `weak-derivative` (5)(i), `sobolev-space-h1` (2)(i), `local-approximation-in-h1` (3), `product-and-change-of-variables-in-h1` (1), `sobolev-space-h1-zero` (1)(i), (3)(i), (5), `lipschitz-functions-of-l2-elements` (4)(ii)(iv).
- 구멍과 한 점: `zero-extension-and-zero-on-a-ball` (1)(i), (2), `logarithmic-cutoffs-at-a-point` (2), (3).
- 해와 에너지: `poincare-friedrichs-inequality` (1), (3), `weak-solution-of-the-dirichlet-problem` (1), (2), (3)(ii), (5)(i), `dirichlet-principle-with-existence` (1), `classical-and-weak-solutions` (1), (2), (4), `transmission-conditions` (1), `weak-maximum-principle-for-weak-solutions` (2).
- 한 점 둘레의 매끄러움: `weak-solutions-near-smooth-data` (2).
- 영역을 옮기기: `change-of-variables-in-l2` (2)(i), `product-and-change-of-variables-in-h1` (2), `sobolev-space-h1-zero` (4).
- 고윳값: `dirichlet-eigenvalues-of-a-bounded-open-set` (1)(i)(ii), (2), (5), (6), `min-max-and-domain-monotonicity` (3)(i), `smoothness-of-eigenfunctions` (2)(ii), `first-dirichlet-eigenfunction` (1), (4), `small-holes-and-the-first-eigenvalue` (1).

## 인용할 때 조심할 것

- `weak-derivatives-of-classical-functions` (2)(i)는 **직선 조건**이 있어야 한다. 뺄 수 있는 집합이라는 것만으로는 모자란다. 구면과 초평면은 (ii), (iii)이 준다. f 가 이은 자리에서 연속이어야 하고, 뛰면 (4)가 말하듯 약한 도함수가 없을 수 있다.
- `local-approximation-in-h1` (2)(i)의 수렴은 폐포가 Ω 에 포함되는 콤팩트 집합인 V 에서만이다. 영역 전체에서의 조밀성은 ℝⁿ, 구간, 상자, 원판, 고리에서만 있다. 틈이 있는 원판에서는 닫힌 원판까지 매끄러운 함수로 어림할 수 없다(`slit-disc-example` (3)). 마이어스–세린의 정리를 이 강의에서 인용하지 않는다.
- `change-of-variables-in-l2` (2)는 |det DT| 가 두 양수 사이에 있을 때, `product-and-change-of-variables-in-h1` (2)는 DT 와 D(T⁻¹) 의 성분이 모두 유계일 때이다.
- `chain-rule-in-h1` (1)의 θ 는 θ′ 이 유계이고 립시츠 연속인 것이다. u^+ 의 약한 도함수를 식으로 적은 진술은 없고, `positive-part-in-h1` 에는 노름의 부등식만 있다.
- `positive-part-in-h1` 과 `vanishing-boundary-values-criterion` (1)–(3)은 Ω 가 유계일 때이다. 경계에서 0 인 연속함수라는 것만으로는 𝐇¹ 의 원소가 아닐 수 있으므로 (1)은 그것을 가정한다.
- `vanishing-boundary-values-criterion` (1)의 역은 일반 영역에서 말하지 않았다. 점을 뺀 영역에서는 𝐇¹₀ 의 원소를 주는 연속함수가 그 점에서 0 이 아닐 수 있다.
- `poincare-friedrichs-inequality` 는 𝐇¹₀ 의 것이다. 𝐇¹ 에서는 평균을 빼야 하고(`poincare-wirtinger-inequality-on-a-box`, `neumann-problem-in-weak-form` (1)), 뒤의 것은 연결이고 포함사상이 콤팩트일 때이다.
- `weak-solution-of-the-dirichlet-problem` 의 (2)–(4)는 유계인 영역의 것이다. 에너지의 최소로 읽는 것(`dirichlet-principle-with-existence`)은 A 가 대칭일 때만이다.
- `weak-solutions-near-smooth-data` (2)는 n = 2 이고 f₀ 이 두 번 연속미분가능할 때이다. n ≥ 3 에서는 f₀ 이 매끄러울 때 `difference-quotients-and-interior-regularity` (4)(ii)를 쓴다. f₀ 이 연속이기만 한 것은 n = 1 에서만 된다.
- 𝐇² 는 **안쪽에서만**이다. 경계까지는 거짓일 수 있다(`reentrant-corner-example`). 볼록한 영역이나 매끄러운 영역에서는 된다는 정리도 이 강의에 없다.
- `higher-sobolev-spaces-and-continuity` (3)의 차수 n + k 는 최선이 아니다. "𝐇² 이면 연속"을 n = 2, 3 에서 인용하지 않는다.
- `classical-solvability-of-the-poisson-problem` (2)의 g 는 폐포를 품는 열린집합에서 두 번 연속미분가능한 것이다. 경계에서 연속이기만 한 g 는 다루지 않는다.
- `rellich-theorem` (1)은 𝐇¹₀ 의 것이다. 𝐇¹ 전체는 상자·원판·고리에서만 있다. 노이만 고윳값은 이 콤팩트성을 가정으로 둔다.
- `dirichlet-eigenvalues-of-a-bounded-open-set` (1)(iii)의 기저는 W = 𝐇¹₀(Ω) 의 것이다. 일반의 W 에서는 W 의 𝐋² 에서의 폐포의 기저이다. λ₁(W) 의 고유벡터는 v ∈ W 에서만 방정식을 만족하므로 매끄러움은 `smoothness-of-eigenfunctions` (2)(iii)의 조건을 확인하고 쓴다.
- 첫째 고유함수의 부호와 λ₁ < λ₂ 는 연결일 때만이다.
- `min-max-and-domain-monotonicity` (5)는 빠르기만 말한다. 바일의 법칙(부피가 드는 극한)은 없다. `small-holes-and-the-first-eigenvalue` 에는 첫 항의 정확한 계수가 없다. 그것은 위상미분 입문의 `expansion-of-the-first-eigenvalue` (1)에 있다.
- 노이만 고윳값은 영역에 단조가 아니다. μ_k(Ω) ≤ λ_k(Ω) 만 있고, 첨자를 하나 옮긴 부등식은 없다.
- 원 위의 경계 자취는 θ 로 잰 것이라, `boundary-trace-on-circles` (4)의 부분적분에는 반지름이 곱해진다.
- `gluing-and-extension-across-circles-and-faces` (4)의 상수는 두 반지름에 따른다. 크기에 따르지 않는 것은 원판의 (2)와 `neumann-problem-in-weak-form` (4)이다.
