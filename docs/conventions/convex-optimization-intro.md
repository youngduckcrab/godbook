# 볼록 최적화 입문 (`convex-optimization-intro`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`. 볼록집합·분리 정리·볼록함수·선형계획의 표기는 `convexity-and-linear-programming.md` 를 그대로 쓴다.

## 강의 전체에서 지킨 것

- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 부분기울기나 한 걸음의 점을 고르는 방법은 점열이 "주어졌다"고 하거나, 하나로 정해지는 점(가장 가까운 점, 근접 사상)으로 적는다.
- **±∞ 를 쓰지 않는다. 볼록함수는 언제나 짝 (K, f)이다.** f 는 K 위의 실함수이고, 책이 f = +∞ 로 두는 곳은 여기서는 정의역 밖이다. 책의 "닫힌 진볼록함수"(proper closed convex)는 K ≠ ∅ 인 **닫힌 볼록함수**이고, 책의 지시함수(집합 밖에서 +∞)는 **K 위의 영함수**이다. 켤레함수는 K^⋆, 쌍대함수는 Q, 값 함수는 V 위에서만 정한다.
- **최적값은 최적해가 있을 때만 말한다.** 최적해가 없을 수 있으면 **값의 하한** inf E 라 적고, inf 를 쓰기 전에 P ≠ ∅ 이고 E 가 아래로 유계임을 확인한다.
- **"닫힌 볼록함수"에서 닫힌 것은 에피그래프이다.** 정의역 K 가 닫혔다는 뜻이 아니다. {x > 0} 위의 −ln x 는 정의역이 닫히지 않은 닫힌 볼록함수이다.
- 상수 L, μ, G, ν 는 "부등식이 성립하는 수"이고 가장 좋은 수라는 뜻이 없다.
- 점열의 번호는 0 부터이다. N걸음 뒤의 점은 x_N 이고, 부분기울기법의 평균은 x_0, …, x_{N−1} 의 것이다. 점의 번호와 성분이 부딪히는 두 하한 항목에서만 성분을 z(i), x(i) 로 쓴다.
- 여러 변수의 세 번째 미분은 마지막 항목(`self-concordance-by-third-derivatives`)에서만 쓴다. 자기일치의 다른 항목은 두 번 연속미분가능까지만 가정한다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 에피그래프 | epi f | 1단원. `epigraph-and-closed-convex-function`. K 는 공집합이 아닌 부분집합, epi f = {x ⌢ βe₁ : x ∈ K, f(x) ≤ β} ⊆ ℝ^{n+1}. 정의에는 볼록을 가정하지 않는다 |
| 그래디언트 | grad f(p) | `first-order-optimality-and-normal-cone`. **p 한 점에서 미분가능하면 정한다.** 연속미분가능한 함수에서는 `vector-fields-and-forms` 의 grad 와 같다. ∇ 를 쓰지 않는다 |
| 법선 뿔 | N_K(p) | 같은 항목. K 볼록, p ∈ K, {z : 모든 x ∈ K 에서 ⟨z, x − p⟩ ≤ 0}. 일계 조건은 −grad f(p) ∈ N_K(p) 로 **부호가 음이다** |
| 최소점, 최소점 하나 | x_*, p | `minimizers-of-closed-convex-functions`. 별을 **아래**에 붙인다. 하위준위집합 S_β = {f ≤ β} 는 그 항목 안의 이름 |
| 강볼록의 상수, 립시츠 상수 | μ, L | `strongly-convex-function`(**μ-강볼록**), `functions-with-lipschitz-gradient`(그래디언트가 **L-립시츠**) |
| 부분기울기 전체 | ∂f(p) | 2단원. `subgradient`. **정의역 K 에도 달려 있다.** 더 넓은 정의역의 함수를 K 로 제한하면 ∂(f\|_K)(p) 가 커질 수 있으므로 어느 정의역의 것인지 적는다. 공집합일 수 있다 |
| 한쪽 방향 미분계수 | f′(p; h) | `directional-derivative-and-subgradients`. p ∈ Int K, t > 0 쪽의 극한. "**h 쪽** 한쪽 방향 미분계수"라 읽는다. 양쪽 극한인 "h 방향의 미분계수"(다변수 해석학)와 다르다 |
| 최댓값을 주는 번호 | I(p) | `subgradient-of-a-maximum`. f_i(p) = f(p) 인 i 전체 |
| 절댓값의 합 | ‖x‖₁ | `subgradient-examples` (2)와 뒤의 라쏘. ℝⁿ 의 벡터의 노름 |
| 켤레함수와 그 정의역 | f^⋆, K^⋆, f^⋆⋆, K^⋆⋆ | 3단원. `convex-conjugate`, `fenchel-moreau-theorem`. LaTeX 는 `^{\star}`. **K^⋆ 는 K 만이 아니라 f 로 정해진다.** K^⋆ = ∅ 이면 f^⋆ 를 정하지 않는다 |
| 받침함수 | σ_K | `conjugate-examples` (3). K 위의 영함수의 켤레함수 |
| 문제의 자료 | K, f, g_i, a_j, b_j, m, l | 4단원. `lagrange-dual-problem`. g_i(x) ≤ 0 이 m개, ⟨a_j, x⟩ = b_j 가 l개. **m = 0, l = 0 을 허락한다** |
| 가능한 점, 값의 집합 | P, E | 같은 항목. 값의 하한은 inf E |
| 라그랑지언, 승수의 쌍 | Λ(x, λ, κ), (λ, κ) | 같은 항목. **부등식의 승수가 λ(≥ 0), 등식의 승수가 κ**(부호가 자유롭다) |
| 쌍대함수 | q : Q → ℝ | 같은 항목. Q 는 {Λ(x, λ, κ) : x ∈ K} 가 아래로 유계인 승수의 쌍 전체이고 공집합일 수 있다 |
| 슬레이터 조건 | (S1), (S2), x̄ | `slater-condition-and-strong-duality`. (S1) g_i(x̄) < 0, (S2) **l ≥ 1 이면** 등식과 x̄ ∈ Int K |
| KKT 조건 | (K1)–(K4) | `saddle-points-and-kkt-conditions`. (K1) 가능 (K2) λ ≥ 0 (K3) 상보성 (K4) 정류 조건 −G ∈ N_K(x) |
| 제약을 흔든 문제 | P_u, E_u, V, v | `value-function-and-multipliers`. **l = 0 인 문제에서만.** g_i(x) ≤ u_i. v 는 V 위의 **값 함수**이고 승수는 −λ ∈ ∂v(0) 로 읽는다 |
| 경사하강의 한 걸음 | G_h(x) = x − h grad f(x) | 5단원. `gradient-descent`. h 는 **걸음**. c_h = h(1 − Lh/2) |
| 강볼록의 한 걸음의 비율 | q(h) = max{1 − μh, Lh − 1} | `gradient-descent-for-strongly-convex-functions` 안. 쌍대함수 q 와 다르다 |
| 가속의 열 | x_k, y_k, t_k, v_k, s, E_k | `nesterov-accelerated-gradient-method`: y₀ = x₀, **t₀ = 1**, 그래디언트는 **y_k** 에서 잰다. `accelerated-method-for-strongly-convex-functions`: s = √(μ/L), v_k = y_k + (1/s)(y_k − x_k) |
| 사영 부분기울기법의 열 | (x_k, z_k, h_k), H_N, x̂_N, x̄_N | 6단원. `projected-subgradient-method`. z_k ∈ ∂f(x_k), h_k ≥ 0, H_N = Σh_k. x̂_N 은 걸음으로 무게를 준 평균이고, `subgradient-method-for-strongly-convex-functions` 의 x̂_N 은 무게가 2(k + 1)/(N(N + 1)) 인 다른 평균이다 |
| 근접 사상 | prox_{τg} | `proximal-operator`. τ > 0. g 는 에피그래프가 닫힌 볼록함수이고 정의역이 ℝⁿ 이 아니어도 된다 |
| 연한 문턱 | S_τ | 같은 항목 (4). 성분마다 τ 만큼 0 쪽으로 줄이는 사상 |
| 모로 포락선, 극뿔 | M_τ, K° | `moreau-envelope-and-decomposition`. **K° = {z : 모든 y ∈ K 에서 ⟨z, y⟩ ≤ 0}** |
| 근접경사의 한 걸음 | T_h, F = f + g | `proximal-gradient-method`. f 가 매끈한 쪽, g 가 근접 사상을 아는 쪽 |
| 리지, 라쏘 | Ψ, Φ, γ, x_γ | `lasso-and-ridge-regression`. Ψ = ½‖Ax − b‖² + (γ/2)‖x‖², Φ = ½‖Ax − b‖² + γ‖x‖₁. x_γ 는 **리지**의 최소점이다. 벌점을 λ 가 아니라 γ 로 쓴다 |
| 국소 노름 | ‖v‖_x, ‖v‖_{f,x} | 7단원. `self-concordant-function`. √⟨Hess f(x)v, v⟩. 아래첨자가 **점**이다. 0 이 아닌 v 에서 0 일 수 있다 |
| 로그 장벽 | F, s_i(x) = b_i − ⟨r_i, x⟩ | 같은 항목 (5). 부등식계 Ax ≤ b 에 대해 정한다 |
| 두 어림 함수 | η(r) = r − ln(1 + r), η_*(r) = −r − ln(1 − r) | `growth-of-self-concordant-functions`. η 는 r ≥ 0, η_* 는 0 ≤ r < 1. **η_* 의 별은 켤레도 최소점도 아니다** |
| 뉴턴 걸음, 뉴턴 감소량 | step(x), dec(x) | `newton-decrement-and-quadratic-convergence`. 함수를 밝힐 때 step_f, dec_f. dec 의 값을 λ 로 줄여 쓰는 곳이 있다 |
| 장벽의 매개변수, 중심 경로 | ν, F_t, x(t), m_* | `self-concordant-barrier`, `central-path`. F_t = t⟨c, x⟩ + F, x(t) 는 F_t 의 최소점, m_* 는 목적함수의 최솟값 |
| 경로 추적법의 비율 | δ = 1/(15√ν) | `path-following-method`. t 를 (1 + δ)배로 키운다 |
| 세 번째 미분 | T_x(u, v, w) | `self-concordance-by-third-derivatives` 안 |
| 대칭행렬의 공간 | Sym_n(ℝ), ⟨A, B⟩ = tr(AB), ‖A‖_F | 8단원. `cone-of-positive-semidefinite-matrices`. 차원은 n(n + 1)/2 |
| 준정부호 뿔, 순서 | Sym_n⁺(ℝ), A ⪰ B | 같은 항목. A ⪰ B 는 A − B 가 양의 준정부호라는 뜻이다. **성분별 순서 M ≥ O 가 아니다** |
| 벡터가 만드는 행렬 | P_x = (x_jx_k) | 같은 항목. 계수가 1 이하인 대칭행렬 |
| 준정부호 계획 | (P), (D), Z(y), E_P, E_D | `semidefinite-program`. **(P)가 ⟨C, X⟩ 의 최소화, (D)가 ⟨b, y⟩ 의 최대화.** 여유 행렬 Z(y) = C − Σy_iA_i |
| 최대 절단과 완화 | cut_W(ε), mc(W), sd(W), \|W\|, ℰ_n, Q | `max-cut-relaxation`. W 는 성분이 0 이상이고 대각이 0 인 무게 행렬, ε ∈ {1, −1}ⁿ, **\|W\| = Σ_{i<j} w_{i,j}**, Q = ¼(Δ − W) |
| 두 반공간 사이의 부분 | W(a, b), B_ε, p_ε, σ(t) | `volume-between-two-half-spaces`. W(a, b) 는 닫힌 단위공 B 의 부분집합 |
| 괴만스–윌리엄슨 상수 | r(θ), α₀ | `goemans-williamson-theorem`. 0.878 < α₀ < 0.879 |
| 로바스 수의 두 문제 | 𝒜_G, 𝒳_G, J_n | `lovasz-theta-as-a-semidefinite-program`. 𝒜_G 는 대각과 **인접하지 않은** 자리가 1, 𝒳_G 는 **인접한** 자리가 0 이고 대각합이 1 인 준정부호 행렬. J_n 은 모든 성분이 1 인 행렬 |

**항목 안에서만 쓰는 이름**: `fenchel-duality-theorem` 의 P, E, W, ψ, `convex-theorem-of-the-alternative` 의 E_λ, `kkt-with-affine-constraints` 의 D, C, M(p), `lagrange-multipliers-in-rn` 의 D(제약 집합), I, `lagrange-duality-examples` 의 수면의 높이 τ 와 θ, `lower-bound-for-nonsmooth-minimization` 의 γ, α, i(x), z(x), `lasso-and-ridge-regression` 의 T, `damped-newton-method` 의 하계 m.

**0 에서의 약속**: `conjugate-examples` 에서 0 ln 0 = 0 이고 r > 0 이면 0^r = 0 이다. 뒤의 것은 `weighted-am-gm-inequality` 와 같은 약속이다. 엔트로피나 거듭제곱의 켤레를 인용하는 항목은 약속도 함께 적는다.

## 용어

- **에피그래프**·**닫힌 볼록함수**(`epigraph-and-closed-convex-function`), **법선 뿔**·**일계 최적성 조건**(`first-order-optimality-and-normal-cone`), **최소점**(`minimizers-of-closed-convex-functions`), **μ-강볼록**(`strongly-convex-function`), **부분기울기**(`subgradient`), **한쪽 방향 미분계수**(`directional-derivative-and-subgradients`), **켤레함수**·**펜셸 부등식**(`convex-conjugate`), **받침함수**(`conjugate-examples`).
- **제약이 있는 최소화 문제**는 볼록을 가정하지 않는 말이고, K 가 볼록집합이고 f, g_i 가 볼록함수이면 **볼록계획 문제**이다. **가능한 점**, **값의 집합**, **값의 하한**, **최적해**, **최적값**, **라그랑지언**, **승수의 쌍**, **쌍대함수**, **라그랑주 쌍대 문제**, **쌍대 틈**은 `lagrange-dual-problem`, **슬레이터 조건**·**슬레이터 점**은 `slater-condition-and-strong-duality`, **라그랑지언의 안장점**·**KKT 조건**·**상보성**·**정류 조건**은 `saddle-points-and-kkt-conditions`, **활성**·**제약 독립 조건**은 `lagrange-multipliers-in-rn`, **값 함수**는 `value-function-and-multipliers`.
- "**D ∩ K 에서 f 의 최소점**"은 제한 f|_{D∩K} 의 최소점이다(`constrained-optimality-by-subgradients`). D 전체에서의 최소점이 K 에 있다는 뜻이 아니다.
- **활성**은 부등식 제약에만 쓴다. 등식 제약은 가능한 점에서 늘 등호이므로 활성이라 하지 않는다.
- **쌍대 틈**은 P 와 Q 가 모두 공집합이 아닐 때만 말한다. "틈이 0"은 쌍대 문제나 주어진 문제에 최적해가 있다는 뜻이 아니다.
- **그래디언트 생성 조건**(`lower-bound-for-smooth-convex-minimization`)은 새 점과 처음 점의 차가 앞에서 잰 그래디언트의 일차결합이라는 것이다. 하한은 이 조건을 만족하는 방법에 대한 것이고 모든 알고리즘에 대한 것이 아니다.
- **폴랴크–워야시에비치 부등식**(`polyak-lojasiewicz-inequality`)의 상수도 μ 로 쓰지만 볼록을 뜻하지 않는다. **폴랴크 걸음**(`projected-subgradient-method` (6))은 (f(x_k) − f_*)/‖z_k‖² 이고 최솟값을 알아야 쓴다. 두 말은 사람 이름만 같다.
- **비퇴화**는 모든 점에서 Hess f 가 양의 정부호인 자기일치 함수이다. **해석적 중심**은 K 가 유계일 때의 장벽의 최소점이고 K 만이 아니라 장벽으로 정해진다.
- **엄격히 가능하다**(`strong-duality-for-semidefinite-programs`)는 준정부호 계획의 말이다. (P)에서는 양의 정부호인 가능한 점, (D)에서는 Z(y₀) 이 양의 정부호인 y₀ 이 있다는 뜻이다.
- **내점법**이라 쓴다. 볼록집합과 선형계획법의 문서가 "내부점 방법"이라 한 것과 같은 말이다.

## 다른 강의와 겹치는 이름과 기호

- **별이 붙은 글자 넷**: 켤레함수 f^⋆(이 강의), 르장드르 변환 f^*·I^*(변분법 입문 `legendre-transform`. 도함수의 상 위에서만 정하므로 I^* ⊆ I^⋆ 이고 그 위에서 값이 같다. `conjugate-examples` (7)), 선형계획의 최적해 x^*(`linear-program`), 이 강의의 최소점 x_*. 켤레전치와 언어의 별 L^⋆(오토마타와 형식언어)도 다른 것이다. **L^⋆ 는 글자까지 같으므로** 두 강의를 함께 쓰는 글에서는 밝힌다.
- **∂**: 부분기울기 ∂f(p), 편도함수 ∂_jf, 집합의 경계 ∂A, 사슬의 경계 ∂_p, 둘레 경로열 ∂Δ, 편도함수의 값의 열 ∂F(v)(대수기하 입문 `smooth-projective-hypersurface`). 이 강의에서 ∂ 뒤에 함수와 점이 있으면 부분기울기이다.
- **닫힌**: 닫힌 볼록함수는 닫힌 사상, 닫힌 형식과 관계없다. **에피그래프**는 에피사상과 관계없다.
- **받침함수** σ_K 는 함수·치환·다항식의 받침 supp, 받침 초평면, 받침 직선과 다르다. σ 는 특잇값(라쏘 항목에도 나온다)과 부호 함수 σ(t)(`volume-between-two-half-spaces`)로도 쓰인다.
- **강볼록**: 곡선의 미분기하의 "강볼록 주기 곡선"과 다르다. 이 강의에서는 늘 상수를 붙여 μ-강볼록이라 한다. 순볼록(볼록집합과 선형계획법)보다 강한 조건이다.
- **라그랑지언**: 이 강의의 Λ 는 점과 승수의 함수이고, 변분법 입문의 라그랑지언 L 은 적분하는 함수이다. **Λ** 는 폰 망골트 함수 Λ(n)(해석적 정수론), 큰 스펙트럼 Λ_η(A)(덧셈 조합론), 커링 Λ_{A,C}(범주론)로도 쓰인다. **L** 은 이 강의에서 그래디언트나 함수의 립시츠 상수이다.
- **승수**: 이 강의의 승수, 변분법 입문의 승수(`lagrange-multiplier-rule`. 적분 제약 하나이고 L + λM 으로 쓴다), 차이집합의 승수(블록 설계). 앞의 둘은 같은 생각이지만 정리가 다르다.
- **λ**: 부등식의 승수(4단원), 뉴턴 감소량의 값(7단원), 고윳값(λ^↓_k 는 스펙트럼 그래프 이론의 것), 심플렉스의 옮기는 양, 설계의 지표. **κ**: 등식의 승수, 곡률 κ_γ(곡선·곡면의 미분기하), 꼭짓점 연결도 κ(G). **ν**: 장벽의 매개변수, `max-cut-relaxation` (2)의 벡터 ν ∈ ℝⁿ, 뉴턴 반복 함수 ν_f(수치해석 입문 `newton-method-in-rn`), 확률분포 ν. 뉴턴 방법의 두 항목을 함께 인용할 때 ν 와 ν_f 를 조심한다.
- **안장점**: 라그랑지언의 안장점은 (x, (λ, κ)) 이고 x 쪽이 최소이다. 행렬 게임의 안장점 (x^*, y^*)(볼록집합과 선형계획법)과 부등식의 꼴은 같고 자리의 뜻이 다르다. 동역학의 안장점, 곡면의 안장점과는 다른 말이다.
- **쌍대 문제**: 선형계획의 쌍대 문제(`dual-linear-program`)는 주어진 문제가 **최대화**이고, 이 강의의 라그랑주 쌍대와 준정부호 계획은 주어진 문제가 **최소화**이다. 부호를 맞추면 같다는 것이 `lagrange-dual-problem` (4), `semidefinite-program` (5)이다. **상보성**은 선형계획의 상보 여유 조건을 넓힌 것이다.
- **값 함수** v 는 게임의 값 v(`minimax-theorem-for-matrix-games`)와 글자가 같다. **값의 집합** E 는 확률변수의 값의 집합과 다르다.
- **P, Q, E, D**: P 는 가능한 점 전체이고 다포체, 구간의 분할과 글자가 같다. Q 는 쌍대함수의 정의역과 `max-cut-relaxation` 의 행렬 Q 두 가지이다. D 는 대개 함수의 정의역(열린 볼록집합)이지만 `lagrange-multipliers-in-rn` 에서는 **제약 집합**이고 (D)는 쌍대 문제이다.
- **활성인 번호**: `lagrange-multipliers-in-rn` 의 I 는 볼록집합과 선형계획법의 "등호가 되는 번호 집합" I(x)와 같은 생각이고, `subgradient-of-a-maximum` 의 I(p) 는 최댓값을 주는 번호로 다른 집합이다.
- **K°**: 극뿔은 이 강의의 것이고, 볼록다포체와 격자점 세기의 극쌍대는 P^△ 로 쓴다. 그 강의의 L_{P°} 의 P° 는 상대 내부이다. 준정부호 뿔의 자기쌍대성(`cone-of-positive-semidefinite-matrices` (5))은 부등식이 ⟨A, B⟩ **≥ 0** 이라 K° 와 부호가 반대이다. 곧 Sym_n⁺(ℝ) 의 극뿔은 −Sym_n⁺(ℝ) 에 해당한다.
- **⪰**: 부분순서 ⪯, 단항식 순서 ⪯_lex, 준순서 ⪯(범주론), 게임이론의 선호 ⪰_x 와 글자가 같거나 비슷하다. 8단원의 ⪰ 는 대칭행렬 사이에만 쓴다. **Sym_n(ℝ)** 은 가군 2 의 대칭 거듭제곱 Sym^k_R(M), 표현론 2 의 대칭 제곱 Sym²V 와 다르다(이 강의의 n 은 아래에 있다).
- **γ**: 라쏘의 벌점, 비매끈 하한의 상수, 가장 큰 특잇값 γ_A(선형대수 3 `largest-singular-value`), 경로·곡선 γ. 라쏘 항목의 상수 M 은 γ_A² 이상이면 된다.
- **Φ, Ψ**: 라쏘와 리지의 목적함수. 표준정규 누적함수 Φ, 근계 Φ 와 다르다.
- **‖·‖₁** 은 벡터의 노름이고 르베그 적분의 L¹ 반노름, 힐베르트 공간 강의의 함수의 ‖f‖₁ 과 다르다. **‖·‖_x** 의 x 는 점이고 노름의 종류가 아니다.
- **step, dec**: 뉴턴 걸음 step(x)는 복소해석 3 의 step(f)(쾨베의 제곱근 단계), 계산 복잡도 입문의 기계의 step 과 다르고, 뉴턴 감소량 dec(x)는 계수기 기계의 명령 dec(i, p, p′)(오토마타와 형식언어)와 다르다. **걸음**은 이 강의에서 방법의 한 단계와 그 길이 h 를 함께 가리킨다. 그래프의 걸음, 기계의 걸음과 다르다.
- **η**: `growth-of-self-concordant-functions` 의 함수. 변분법의 변분 η, 큰 스펙트럼의 문턱 η 와 다르다.
- **비퇴화**: 이차형식의 비퇴화, 퇴화한 삼각형과 다른 말이다. 다만 비퇴화는 점마다 헤세 행렬이 정하는 이차형식이 비퇴화라는 것과 같다(양의 준정부호이므로).
- **\|W\|** 는 원소의 개수도 행렬식도 아닌 무게의 합이다. **W** 는 무게 행렬이고 W(a, b) 는 공의 부분집합이다. 스펙트럼 그래프 이론의 대칭 무게 a(x, y)는 음수도 고리도 허락한다. **α₀** 는 그래프의 α(G)와 다르다. **절단**은 꼭짓점 절단 집합·변 절단 집합(그래프 이론 2), 데데킨트 절단과 다르다.
- **J_n** 은 블록 설계의 J_m 과 같은 뜻이고(모든 성분이 1), 조르당 블록 J_p(λ), 산술 위계의 J_n(계산 가능성 2)과 다르다. **𝒜_G** 는 직교 배열 𝒜, 오토마톤 𝒜 와 다르다.
- **S_τ, M_τ, T_h, F_t** 처럼 아래첨자가 양수인 이름은 이 강의에서 모두 매개변수가 있는 사상이나 함수이다. S_β(하위준위집합), M(p)(승수의 집합), T_x(세 번째 미분)는 다른 것이다.
- **G**: 5단원의 G_h 는 사상, 6단원의 G 는 부분기울기의 길이의 상계, (K4)의 G 는 벡터, 8단원의 G 는 그래프이다.
- 수리통계학 입문(`mathematical-statistics-intro.md`)과 겹치는 것: 우도비 통계량 Λ(`likelihood-ratio-test`)는 라그랑지언이 아니고, 공통 조건부 밀도 κ 는 승수가 아니다. **켤레족**(`conjugate-priors`)은 켤레함수와 관계없다. 정규화 함수 K(η) 는 정의역 K 가 아니다.
- 미분위상 입문(`differential-topology-intro.md`)과 겹치는 것: **비퇴화**(`nondegenerate-critical-point`)는 임계점에서 헤세 행렬이 가역이라는 것이고 양의 정부호를 요구하지 않는다. 자기일치 함수의 비퇴화와 다르다.
- 고전역학의 수학(`classical-mechanics-intro.md`)과 겹치는 것: 그 강의의 **라그랑지언** ℒ(`natural-lagrangian`)은 자리와 속도의 함수이고 제약의 라그랑지언이 아니다. **구속 승수**(`constraint-force-and-existence`)는 부호의 조건이 없다.
- 학습이론 입문(`learning-theory-intro.md`)과 겹치는 것: 리지가 둘 더 있다. `kernel-ridge-regression` 은 (1/n)Σ(f(x_i) − y_i)² + λ‖f‖², `ridge-risk-with-fixed-design` 은 ‖Y − Ab‖² + g‖b‖² 을 가장 작게 하므로 여기의 Ψ 와 계수가 다르다(뒤의 것은 g = γ 일 때 2Ψ 이다). 온라인 경사하강법(`online-gradient-descent`)의 번호는 1 부터이고 강볼록의 상수는 λ 이다.
- 수리금융 입문(`mathematical-finance-intro.md`)과 겹치는 것: 옵션의 **장벽**(`barrier-and-lookback-options`)은 주가가 닿는지를 보는 수이고 로그 장벽·자기일치 장벽과 관계없다. **최적**은 그 강의에서 멈춤 시각과 마지막 금액의 말이다.
- 약해와 소볼레프 공간 입문(`sobolev-spaces-intro.md`)과 겹치는 것: **장벽함수**(`boundary-continuity-by-barriers`)는 경계의 한 점에서 0 이 되어 해를 위에서 누르는 함수이고 로그 장벽과 관계없다.
- 위상미분 입문(`topological-derivative-intro.md`)과 겹치는 것: 그 강의의 **라그랑지언** Λ(t, v, w)(`lagrangian-of-a-state-equation`)에서 승수에 해당하는 것은 벡터 w 이다. 그 강의의 κ 는 승수가 아니라 전도율의 비나 벌칙의 크기이고, κ_z 는 로뱅 상수이다. `topological-optimality-condition` 은 작은 구멍에 대한 필요조건이고 일계 최적성 조건과 다르다.
- 알고리즘 입문(`algorithms-intro.md`)과 겹치는 것: 화살표를 **완화한다**(`tentative-distance`)는 잠정 거리를 줄이는 일이고 문제의 완화가 아니다. 흐름 네트워크의 **절단**(`cut-in-a-flow-network`)은 s 를 품고 t 를 품지 않는 집합이다.

## 증명되어 번호로 인용하는 것

볼록 최적화 입문 1단원(볼록함수를 더 들여다보기)에서 증명되어 번호로 인용하는 것: `epigraph-and-closed-convex-function`의 (1)–(7) ((1) epi f 가 볼록 ⇔ f 가 볼록 (2) 에피그래프가 닫혀 있다는 것과 같은 네 조건 (3) 수열로 쓰기 (4) 정의역이 닫힌 연속함수, 제한 (5) 합·배수·아핀 사상과의 합성 (6) 상한 (7) 예), `convex-functions-are-locally-lipschitz`의 (1)–(4) ((1) 유계 (2) 립시츠 어림 (3) **내부에서 연속**, 내부의 콤팩트 부분집합에서 립시츠 (4) 경계의 반례), `partial-minimization-and-perspective`의 (1)–(5) ((1) 부분 최소화 (2) dist 와 dist² 는 볼록 (3) 원근 함수 (4) 하한 합성곱 (5) 에피그래프가 닫혀 있을 조건), `first-order-optimality-and-normal-cone`의 (1)–(8) (grad, N_K. (1) 그래디언트의 계산 (2) 접평면 부등식과 단조 (3) 법선 뿔의 성질 (4) **일계 최적성 조건** (5) 가장 가까운 점 (6) 연립방정식 (7) 일차부등식계 (8) Mix_n), `minimizers-of-closed-convex-functions`의 (1)–(4) ((1) **최소점의 존재** (2) 하나가 유계이면 모두 유계, 선형 성장 (3) 최소점 전체는 닫힌 볼록집합 (4) 반례), `strongly-convex-function`의 (1)–(6) ((1) f − (μ/2)‖·‖² 의 볼록 (2) 그래디언트로 판정 (3) 헤세 행렬로 판정 (4) 성장 부등식, 최소점이 정확히 하나 (5) 합과 배수 (6) 예), `functions-with-lipschitz-gradient`의 (1)–(6) ((1) **이차 어림**과 한 걸음 (2) 헤세 행렬로 판정 (3) 볼록일 때 같은 말인 다섯 조건 (4) 최소점 둘레 (5) μ-강볼록이기도 할 때 (6) 예).

볼록 최적화 입문 2단원(부분기울기)에서 증명되어 번호로 인용하는 것: `subgradient`의 (1)–(7) ((1) 닫힌 볼록집합 (2) **0 ∈ ∂f(p) ⇔ 최소점**, 국소성, 제한 (3) 미분가능한 함수를 더하기 (4) 단조 (5) 어디서나 있으면 볼록 (6) 강볼록 (7) 예), `existence-of-subgradients`의 (1)–(5) ((1) **내부에서 공집합이 아닌 콤팩트 볼록집합** (2) 립시츠이면 길이의 상계 (3) 열린 정의역의 역 (4) 가장 짧은 부분기울기 (5) 내부가 아닌 점), `directional-derivative-and-subgradients`의 (1)–(7) ((1) 존재 (2) h 에 대하여 볼록 (3) 부분기울기를 읽는 법 (4) **최댓값 공식** (5) n = 1 (6) 하나뿐 ⇔ 미분가능 (7) 가장 가파르게 내려가는 방향), `subgradient-sum-and-chain-rule`의 (1)–(4) ((1) 양수배 (2) **합** (3) 행렬과의 합성 (4) 조건을 뺀 반례), `subgradient-of-a-maximum`의 (1)–(4) ((1) 쉬운 쪽 (2) 한쪽 방향 미분계수 (3) **볼록 껍질** (4) 미분가능한 함수의 최댓값), `constrained-optimality-by-subgradients`의 (1)–(4) ((1) 충분조건 (2) **판정** (3) 가장 가까운 점으로 적기 (4) 반례), `subgradient-examples`의 (1)–(6) ((1) 노름 (2) 절댓값의 합 (3) 가장 큰 좌표 (4) 거리 (5) 중앙값 (6) 라쏘의 최소점 조건).

볼록 최적화 입문 3단원(켤레함수와 펜셸 쌍대)에서 증명되어 번호로 인용하는 것: `convex-conjugate`의 (1)–(7) ((1) 그래프 아래의 일차함수 (2) 켤레함수는 닫힌 볼록함수 (3) **펜셸 부등식** (4) 순서가 뒤집힌다 (5) 계산 법칙 (6) K^⋆ ≠ ∅ 일 조건 (7) 예), `fenchel-moreau-theorem`의 (1)–(6) ((1) 원래 함수 아래 (2) **펜셸–모로 정리** (3) 아래의 닫힌 볼록함수 가운데 가장 크다 (4) 켤레함수가 정하는 것 (5) 값의 하한 (6) 다른 예), `subgradients-and-the-conjugate`의 (1)–(5) ((1) **등호 ⇔ z ∈ ∂f(x)** (2) 한쪽 방향 (3) 서로 거꾸로 (4) 최소점 읽기 (5) K^⋆ 의 내부), `conjugate-examples`의 (1)–(7) ((1) 이차식 (2) 켤레가 자기 자신 (3) 받침함수 (4) 노름과 가장 큰 좌표 (5) 한 변수 (6) 지수의 합의 로그와 엔트로피 (7) 르장드르 변환), `strong-convexity-and-the-conjugate`의 (1)–(4) ((1) μ-강볼록이면 켤레의 그래디언트가 1/μ-립시츠 (2) 거꾸로의 쪽 (3)·(4) 켤레로 하는 판정), `fenchel-duality-theorem`의 (1)–(5) ((1) 약한 쌍대성 (2) **펜셸 쌍대 정리** (3) 최소점의 조건 (4) 예 (5) 반례).

볼록 최적화 입문 4단원(라그랑주 쌍대와 KKT 조건)에서 증명되어 번호로 인용하는 것: `convex-theorem-of-the-alternative`의 (1)–(3) ((1) 양자택일 (2) 유한개 함수의 최소최대 (3) 일차함수의 경우), `lagrange-dual-problem`의 (1)–(5) ((1) 쌍대함수는 오목 (2) **약 쌍대성** (3) 라그랑지언의 최소점과 어림 (4) 선형계획의 세 꼴 (5) 볼록이 아닐 때의 틈), `slater-condition-and-strong-duality`의 (1)–(3) ((1) **강 쌍대성** (2) 승수의 크기 (3) 반례), `saddle-points-and-kkt-conditions`의 (1)–(5) ((1) 안장점의 세 가지 말 (2) 두 문제의 최적해 (3) 슬레이터 조건 아래의 판정 (4) **KKT 조건**: (i) (K4)의 뜻 (ii) 충분조건 (iii) 슬레이터이면 필요충분 (5) 아핀 제약), `kkt-with-affine-constraints`의 (1)–(4) ((1) 법선 뿔 (2) **판정, 슬레이터 불필요** (3) 승수 전체 = 쌍대 최적해 전체 (4) 미분가능한 경우), `lagrange-multipliers-in-rn`의 (1)–(4) ((1) **승수의 존재와 유일성** (2) 등식만 (3) 제약 독립 조건을 뺀 반례 (4) 단위구면 위의 이차형식), `value-function-and-multipliers`의 (1)–(6) ((1) 정의역 V, 0 ∈ Int V ⇔ 슬레이터 점 (2) 값 함수가 있을 조건 (3) 볼록이고 증가하지 않는다 (4) **−λ ∈ ∂v(0) ⇔ q(λ) = v(0)** (5) 한쪽 방향 미분계수 (6) 가장자리의 반례), `lagrange-duality-examples`의 (1)–(5) ((1) 노름이 가장 작은 해 (2) 수면의 높이 (3) 물 채우기 (4) Mix_n 으로의 사영 (5) 등식만 승수로).

볼록 최적화 입문 5단원(경사하강법과 가속)에서 증명되어 번호로 인용하는 것: `gradient-descent`의 (1)–(4) ((1) 값의 감소 (2) 그래디언트가 작은 점 (3) 걸음의 한계 2/L (4) 되돌아가며 걸음 정하기), `gradient-descent-for-convex-functions`의 (1)–(4) ((1) **한 걸음의 부등식** (2) 값의 속도 ‖x₀ − y‖²/(2hN) (3) 점의 수렴 (4) 되돌아가며 정한 걸음), `gradient-descent-for-strongly-convex-functions`의 (1)–(4) ((1) 비율 q(h) (2) 속도 (3) 비율의 도달 (4) 걸음의 수), `polyak-lojasiewicz-inequality`의 (1)–(6) ((1) 강볼록이면 성립 (2) 그래디언트가 0 인 점 (3) 값의 속도 (4) 점의 수렴 (5) 이차 성장 (6) 최소제곱), `lower-bound-for-smooth-convex-minimization`의 (1)–(3) ((1) 경사하강법은 조건을 만족한다 (2) **n ≥ 2N + 1 일 때 하한** (3) 점의 거리), `nesterov-accelerated-gradient-method`의 (1)–(4) ((1) t_k (2) **값의 속도** (3) 차수로는 더 줄일 수 없다 (4) 값이 줄기만 하지 않는다), `accelerated-method-for-strongly-convex-functions`의 (1)–(3) ((1) 값의 속도 (1 − s)^k (2) 점의 속도와 걸음의 수 (3) 이차함수의 정확한 값).

볼록 최적화 입문 6단원(부분기울기법과 근접 사상)에서 증명되어 번호로 인용하는 것: `projected-subgradient-method`의 (1)–(7) ((1) 열과 크기의 상계 (2) **한 걸음** (3) 걸음을 더하기 (4) 일정한 걸음 GR/√N (5) 줄어드는 걸음 (6) 폴랴크 걸음 (7) 값이 줄지 않는 예), `subgradient-method-for-strongly-convex-functions`의 (1)–(3) ((1) 값 2G²/(μ(N + 1)) (2) 마지막 점 (3) 부분기울기가 짧으면 K 는 유계), `lower-bound-for-nonsmooth-minimization`의 (1)–(4) ((1) 함수의 성질 (2) 최소점 (3) **하한** (4) 부분기울기법과의 비교), `proximal-operator`의 (1)–(5) ((1) **부분기울기로 하는 판정** (2) 거리를 늘리지 않는다 (3) 움직이지 않는 점 = 최소점 (4) 계산: (i) near_K (ii) 연한 문턱 등 (5) 계산 규칙), `moreau-envelope-and-decomposition`의 (1)–(5) ((1) 최소점이 같다 (2) **그래디언트** (3) **모로 분해**, 뿔의 경우 (4) 계산 (5) 근접점 방법), `proximal-gradient-method`의 (1)–(6) ((1) 움직이지 않는 점 (2) 한 걸음 (3) 값의 속도 (4) 점의 수렴 (5) 강볼록 (6) 특수한 경우), `accelerated-proximal-gradient-method`의 (1)·(2) ((1) 점의 자리와 특수한 경우 (2) **값의 속도**), `lasso-and-ridge-regression`의 (1)–(5) ((1) 리지 (2) 라쏘의 최소점 (3) 0 이 해일 조건 (4) 열이 정규직교일 때 (5) 되풀이하여 풀기).

볼록 최적화 입문 7단원(뉴턴 방법과 내점법)에서 증명되어 번호로 인용하는 것: `self-concordant-function`의 (1)–(6) ((1) 국소 노름의 성질 (2) 퇴화한 방향 (3) 예 (4) 연산 (5) **로그 장벽** (6) −c ln x 는 c ≥ 1 일 때만), `growth-of-self-concordant-functions`의 (1)–(4) ((1) η, η_* (2) 두 점에서 잰 거리 (3) **값의 위아래 어림** (4) 가장자리에서 커진다, 닫힌 볼록함수), `newton-decrement-and-quadratic-convergence`의 (1)–(4) ((1) 걸음과 감소량, 아핀 변환 (2) **이차 수렴** (3) **최소점의 존재와 거리** (4) 경계값 1), `damped-newton-method`의 (1)–(5) ((1) 한 걸음 (2) 걸음의 수 (3) 온전한 걸음으로 바꾸기 (4) 아래로 유계 ⇔ 최소점 (5) 예), `self-concordant-barrier`의 (1)–(4) ((1) ν 의 성질, ν ≥ 1 (2) 연산 (3) 로그 장벽은 m (4) 해석적 중심), `central-path`의 (1)–(5) ((1) 중심 경로 (2) **ν/t** (3) 경로 가까이의 값 2ν/t (4) 매끈한 경로 (5) 쌍대 문제의 점, 차이가 정확히 m/t), `path-following-method`의 (1)–(5) ((1) 한 단계 (2) 값의 어림 (3) **걸음의 수** (4) 시작점 (5) 선형계획), `self-concordance-by-third-derivatives`의 (1)–(4) ((1) 세 번째 미분 (2) 한 방향과 두 방향 (3) **판정** (4) 한 변수).

볼록 최적화 입문 8단원(준정부호 계획과 응용)에서 증명되어 번호로 인용하는 것: `cone-of-positive-semidefinite-matrices`의 (1)–(9) ((1) 공간과 내적 (2) ℝ^N 으로 옮기기 (3) 가장 가까운 점과 분리 (4) 닫힌 볼록 뿔 (5) **내적의 부호와 자기쌍대성** (6) 성분과 대각합 (7) 합동과 그람 행렬 (8) 순서 (9) 가장 큰 고윳값), `semidefinite-program`의 (1)–(6) ((1) 약 쌍대성 (2) Z(y)X = O (3) 유계와 쌍대 틈 (4) 볼록성 (5) 대각행렬이면 선형계획 (6) 가장 큰 고윳값), `strong-duality-for-semidefinite-programs`의 (1)–(4) ((1) (P)가 엄격히 가능할 때 (2) (D)가 엄격히 가능할 때 (3) 둘 다 (4) 최적해의 판정), `semidefinite-duality-examples`의 (1)–(4) ((1) 틈이 1 (2) 쌍대 최적해가 없다 (3) 주어진 문제의 최적해가 없다 (4) 불가능한데 쌍대 최적해가 있다), `max-cut-relaxation`의 (1)–(5) ((1) 완화 (2) 쌍대 문제 (3) 위아래의 어림 (4) 모두 가를 수 있는 경우 (5) 5-사이클), `volume-between-two-half-spaces`의 (1)–(4) ((1) 가측 (2) θ/(2π) (3) θ/π (4) **부호로 나눈 조각의 평균**), `goemans-williamson-theorem`의 (1)–(3) ((1) 상수 α₀ (2) 반올림 (3) **mc(W) ≥ α₀ sd(W)**), `lovasz-theta-as-a-semidefinite-program`의 (1)–(5) ((1) 가장 큰 고윳값의 최솟값, **하한이 도달된다** (2) 성분의 합의 최댓값 (3) **ϑ(G ⊠ G′) = ϑ(G)ϑ(G′)** (4) 안정집합 (5) 5-사이클).

## 인용할 때 조심할 것

- **∂f 의 합과 제한에는 조건이 있다.** `subgradient-sum-and-chain-rule` (2)와 `constrained-optimality-by-subgradients` (2)의 등호는 한쪽 정의역의 내부가 다른 쪽과 만날 때이다. 조건 없이 쓸 수 있는 것은 ⊇ 쪽과 충분조건이다.
- **최소점의 존재에는 에피그래프가 닫혔다는 것과 유계인 하위준위집합이 필요하다**(`minimizers-of-closed-convex-functions` (1)). μ-강볼록도 에피그래프가 닫혀 있을 때만 최소점을 준다(`strongly-convex-function` (4)).
- **슬레이터 조건은 아핀 부등식의 등호를 허락하는 약한 꼴이 아니다.** 제약이 모두 아핀이면 `kkt-with-affine-constraints` 를 쓴다. 등식 제약이 있으면 x̄ ∈ Int K 도 확인한다.
- **`lagrange-multipliers-in-rn` 은 필요조건이다.** 볼록이 아니면 조건을 만족하는 점이 극소인지 따로 본다.
- **준정부호 계획의 강 쌍대성에는 엄격히 가능한 점이 필요하다.** 선형계획처럼 "가능하고 유계이면 최적해가 있다"고 쓰면 거짓이다(`semidefinite-duality-examples`).
- `goemans-williamson-theorem` 은 무게가 0 이상일 때의 부등식이고 확률 대신 공의 부피의 비로 증명한다. 절단을 찾는 알고리즘의 계산량을 말하지 않는다.
- `lovasz-theta-bound` 의 진술은 하한이 도달되는지를 말하지 않는다. 도달된다는 것은 이 강의의 `lovasz-theta-as-a-semidefinite-program` (1)(ii)로 인용한다.

**다루지 않은 것**: 확률 경사법, 프랑크–울프 방법, 거울 하강, 평면 자르기와 타원체 방법, ADMM 과 원시–쌍대 방법, 그래디언트가 립시츠인 강볼록함수에서 일차 방법의 하한, 약한 슬레이터 조건, 모든 볼록체에 자기일치 장벽이 있다는 정리, −ln det 장벽과 준정부호 계획의 내점법, 일반 뿔 계획과 면 축소, 네스테로프의 π/2 정리, 로바스 수의 다항 시간 계산.

## 출처와 글자나 정의가 다른 것

- **±∞**: 함수의 값으로 +∞ 를 허락하는 출처의 진술은 짝 (K, f)로 옮긴다. 값이 유한한 곳 전체(dom f)가 K 이다.
- **자기일치**: Bubeck(Definition 5.1)과 Chewi(Definition 13.3)는 세 번째 미분의 부등식으로 정의한다. 이 사이트는 두 점의 국소 노름을 비교하는 것으로 정의하고, 세 번 연속미분가능한 함수에서는 닫힌 볼록함수라는 조건을 더하면 같은 말임을 `self-concordance-by-third-derivatives` (3)에서 증명한다.
- **가속의 x, y**: Bubeck(3.7.2)은 1 부터 번호를 붙이고 그래디언트를 재는 점을 x, 이 사이트가 x 로 쓰는 점을 y 로 적는다. 이름이 반대이다. Chewi 의 λ_{k+1} 이 이 사이트의 t_k 이다.
- **경로 추적법의 상수**: Bubeck 의 Theorem 5.6 은 1/(13√ν) 이다. 그 책이 인용하는 Theorem 5.4 의 가정(감소량 1/4 이하)이 그 자리의 어림에서 확인되지 않아 이 사이트는 1/(15√ν) 로 바꾸었다.
- **로바스 수**: Sason 의 두 글은 로바스 수를 최솟값으로 적고 최대화 문제와 같다는 것을 증명 없이 인용한다. 이 사이트는 하한으로 정의하고 도달된다는 것과 두 문제가 같다는 것을 증명한다.
- **출처의 잘못으로 보이는 것**: Habring 의 Theorem 2.28(p.29) 첫 줄의 f − ½‖·‖² 은 ½ 이 아니라 μ/2 이어야 한다. 옮기지 않는다. 빠진 가정과 생략된 증명은 `sources.md` 의 그 출처 줄에 적었다.
- **Bubeck 과 Chewi 는 열린 라이선스가 아니다.** 문장, 그림, 예를 옮기지 않는다.
