# 변분법 입문 (`calculus-of-variations-intro`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 57개 항목. 분야는 calculus-of-variations 53개, real-analysis 3개(`piecewise-c1-function`, `legendre-transform`, `arzela-ascoli-on-an-interval`), ordinary-differential-equations 1개(`differentiable-dependence-on-initial-values`)이다. 연습문제는 content/exercises 에 있다. **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 최소점은 사전식 최소점으로, 부분수열은 정해진 첨자열로 고른다.
- **견주는 함수는 처음부터 조각마다 C¹ 인 함수**(𝖯𝖢¹[a, b])이다. 꺾인 점에서는 y′ 의 값을 정하지 않고 한쪽 값만 쓴다. 절대연속함수와 르베그 적분은 쓰지 않는다. C¹ 함수만 견주어도 하한은 같지만(`rounding-corners` (2)) 최소의 유무는 달라질 수 있다(`functionals-without-a-minimum` (2)).
- **최소의 존재**(`existence-of-minimizers`)도 𝖯𝖢¹[a, b] 안에서, 두 끝값이 정해진 문제에서 증명했다. a ≤ x ≤ b 인 모든 (x, u, q) 가 정의역에 들고 L ∈ C², L_pp > 0, 고르게 초선형(β 가 x 와 u 에 무관), 성장 조건(\|u\| ≤ R 에서 \|L_y\| ≤ C(1 + \|L\|))이라는 네 가정을 둔다. **유일성은 말하지 않는다**((4)가 둘 이상인 예). 가정을 뺀 예는 `functionals-without-coercivity`.
- 가정은 필요한 만큼만 둔다: 라그랑지언은 C¹ 이 기본이고, 둘째 변분과 5–7단원의 정리는 C² 이다. 미지함수가 하나인 것이 기본이고, 여럿인 것은 `euler-lagrange-for-several-functions`, `noether-theorem`, `geodesics-as-extremals` 와 `hamiltonian-examples` (3)뿐이다.
- 후보를 찾는 것(극값곡선)과 최소라는 증명을 늘 나눈다. "극값곡선이므로 최소"라 쓰지 않는다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 조각마다 C¹ 인 함수 전체 | $\mathsf{PC}^1[a, b]$, $\mathsf{PC}^1_0[a, b]$ | `piecewise-c1-function`. 연속이고 유한 개의 점에서 꺾여도 된다. 아래첨자 0 은 두 끝값이 모두 0 |
| 한쪽 값 | $f(c+)$, $f(c-)$, $f(c\pm)$ | 같은 항목. 조각마다 연속인 f 의 한쪽 극한. **f(a−), f(b+) 는 쓰지 않는다.** f(c±) 에 관한 조건은 정해진 것마다 성립한다는 뜻. y′(c±) 는 한쪽 미분계수와 같다((5)(ii)) |
| 조각마다 연속인 함수의 적분 | $\int_a^b f$ | 같은 항목 (3). 값이 없는 유한 개의 점은 아무 값으로 채운다 |
| 라그랑지언, 편도함수 | $L$, $\Omega$, $L_x$, $L_y$, $L_p$, $L_{pp}$ | `variational-functional`. Ω ⊆ ℝ³ 은 열린집합, 변수는 (x, y, p)이고 **p 는 기울기 변수이다(운동량이 아니다)**. L_yp = ∂₃L_y. 립시츠 상수, 제2 기본 형식의 계수 L_𝐱, 디리클레 L-함수와 다르다. 변수 y 가 함수 y 와 겹치면 (x, u, q) 로 쓴다 |
| y 가 지나는 점의 집합 | $K_y$ | 같은 항목. 모든 (c, y(c), y′(c±)). 콤팩트. K_y ⊆ Ω 일 때 y 가 **Ω 안에 있다** |
| 범함수 | $\mathfrak{J}_L(y)$ | 같은 항목. ∫L(x, y, y′)dx. 구간은 y 의 정의역. `dirichlet-principle` 의 𝔍_g(v)(이중적분, 첨자가 라그랑지언이 아니라 오른쪽 변 g)와 글자가 같다. **첨자를 빼지 않는다** |
| 일차 변분 | $\delta\mathfrak{J}_L(y; \eta)$ | `first-variation`. η 의 끝값은 0 이 아니어도 된다 |
| 둘째 변분 | $\delta^2\mathfrak{J}_L(y; \eta)$, $\delta^2\mathfrak{J}_L(y; \eta, \theta)$ | `second-variation`. **½ 을 붙이지 않는다**: φ″(0) = δ²𝔍_L 이고 어림에는 ½δ²𝔍_L 이 나온다 |
| 둘째 변분의 계수 | $P = L_{pp}$, $R = L_{yp}$, $T = L_{yy}$ | 같은 항목. y 를 따라간 x 의 함수. 분할 P, 반지름 R, `least-action-for-newtonian-motion` 의 구간 P, 내려가는 시간 T(y) 와 다르다 |
| 야코비 방정식의 운동량 꼴 | $Z_u = Pu' + Ru$ | `jacobi-equation`. 방정식은 Z_u′ = Ru′ + Tu. R 이 미분가능하지 않아도 뜻이 있다 |
| 켤레점을 정하는 해 | $u_a$ | `conjugate-point`. u_a(a) = 0, u_a′(a) = 1 |
| 현수선의 수 | $s_0$, $\rho_0$, $s_*$, $\rho_*$ | s₀ sinh s₀ = cosh s₀, ρ₀ = s₀/cosh s₀ ≈ 0.6627(`catenaries-through-two-points` (5)). 2s_* = 1 + exp(−2s_*), ρ_* = s_*/cosh s_* ≈ 0.5277(`catenary-calibration` (4)). ρ_* < ρ₀. h/R 와 견준다(h 는 두 원 사이 거리의 **반**) |
| 한 점을 지나는 현수선 | $Y_\omega$, $g_k(\omega)$, $\theta(t)$ | `catenaries-through-two-points` (2)(3). 왼쪽 끝의 기울기가 sinh ω. θ(t) = t − cosh t/sinh t |
| 현수선 띠, 비교 함수 | $W$, $S$ | `catenary-calibration`. W = {\|x\| < ρ₀y}. 퍼텐셜 W 가 아니다. (sinh s, S) 는 7단원의 뜻의 장이다(`field-examples` (5)) |
| 내려가는 시간 | $T(y)$ | `brachistochrone`. 상한으로 정하고 ∞ 를 허락. 견주는 함수는 𝖯𝖢¹[0, l] 이 아니라 열린구간 안에서만 조각마다 C¹ 이다(사이클로이드는 0 에서 미분가능하지 않다) |
| 승수 | $\lambda$ | `lagrange-multiplier-rule`. **늘 L + λM**. L − λM 으로 적는 문헌과 부호가 반대이다. 고윳값은 λ_n 이고 첫째 고윳값의 문제의 승수는 −λ₁(`first-eigenvalue-by-constrained-minimum` (3)) |
| 제약이 있는 문제의 이차식 | $\mathfrak{Q}(\eta)$, $c_n(\eta)$ | `first-eigenvalue-by-constrained-minimum`. 여기의 q 는 x 의 함수이고 기울기가 아니다 |
| 르장드르 변환 | $f^*$, $I^* = f'(I)$, $\theta$ | `legendre-transform`. f″ > 0 인 한 변수 함수에만. **f\* 의 정의역은 I\* 뿐이다.** 쌍대사상·수반 T\*, 당김과 다르다. θ 는 f′ 의 역함수 |
| 운동량, 해밀토니안 | $z = L_p$, $\Omega^*$, $\theta(x, y, z)$, $H(x, y, z)$ | `hamiltonian-and-canonical-equations`. 운동량은 **z**(물리책의 p). H = zθ − L, 정준방정식 y′ = H_z, z′ = −H_y. 부호는 `hamiltonian-system-in-the-plane` 과 같다((4)) |
| 가정 (가)와 (나) | (말로 쓴다) | 같은 항목. (가) L_pp > 0, (나) p 의 단면이 공집합이거나 구간. `hamilton-jacobi-equation`, `jacobi-complete-integral` 이 이 이름으로 인용한다 |
| 초깃값의 함수로 본 해 | $\varphi(t; \xi)$, $\mathcal{G}$, $A(t, x)$, $\Phi(t; \xi)$ | `differentiable-dependence-on-initial-values`. t₀ 을 고정한다. 자율 방정식의 φ_x(t) 와 꼴이 다르다. 변분방정식은 w′ = A(t, φ)w |
| 변환족 | $X$, $Y$, $\xi$, $\phi_j$, $g$, $Q$ | `noether-theorem`. ξ, φ_j 는 s = 0 에서의 도함수, Q 는 보존량. 같은 단원의 초깃값 ξ 와 다르다 |
| 초과함수 | $\mathcal{E}_L(x, y, p, q)$ | `weierstrass-excess-function`. L(q) − L(p) − (q − p)L_p(p), **p 가 바탕이고 q 가 견주는 기울기**. 켤레류 ℰ₁…, 파동방정식의 𝔈 와 섞이지 않게 **늘 첨자 L 을 붙인다** |
| 극값곡선의 장 | $(p, S)$ | `field-of-extremals`. G 위의 C¹ 함수 둘. ∂₁S = L − pL_p, ∂₂S = L_p. 여기의 p 는 (x, y) 의 함수(**기울기 함수**) |
| 극값곡선의 족 | $Y(x, \alpha)$, $Y_\alpha$, $Y_{x\alpha}$ | `conjugate-points-from-a-family`(한 곡선을 지나는 족), `field-from-a-family`(한 겹으로 덮는 족). 두 항목의 가정이 다르다 |
| 이산 범함수 | $\mathsf{S}_K(u)$, $E_K$, $p_k(u)$ | `discrete-minimizers`. h = (b − a)/K, 후진차분이고 L_y 는 x_k 에서의 값 |
| 넓힌 함수류의 값 | $\mathscr{Y}^*$, $J_\delta(y)$, $J(y)$ | `lavrentiev-phenomenon` 안의 이름. ∞ 를 허락 |

**항목 안에서만 쓰는 이름**(다른 항목에서 인용하지 않는다): 𝓑_k(c, d)(`fundamental-lemma-of-the-calculus-of-variations`), 𝒴, V, Λ(사슬의 길이, `hanging-chain`), I(y), y₁(얕은 현수선, `minimal-surface-of-revolution`), 𝒟_ℓ, len(`dido-problem`), 𝒴_k(`lagrange-multiplier-rule`), 𝔊, 𝓕(`natural-boundary-condition`), S_c(닫힌구간, `erdmann-corner-conditions`), J_y(s)(`noether-theorem`), Ω_x 와 Ω_{x,y}(단면, 정의한 항목을 링크한다).

## 용어

- **"유한 개의 점을 빼고"** 는 빼는 유한집합이 있다는 뜻이고 공집합이어도 된다(`piecewise-c1-function`). 측도 0 의 "거의 어디서나"와 다르다. **꺾인 점**은 미분가능하지 않은 점이고 늘 (a, b) 에 있다. 분할의 점이 모두 꺾인 점은 아니다.
- **범함수**는 함수의 집합 위의 실숫값 함수이다. 선형대수의 선형범함수(`dual-space`)와 노름공간의 유계 범함수(`riesz-representation-in-hilbert-space`)처럼 선형인 것을 뜻하지 않는다. **허용함수**는 끝값을 지키고 Ω 안에 있는 𝖯𝖢¹ 함수이고, 최소가 있다는 뜻이 없다. **작용**은 L = ½p² − W 일 때의 𝔍_L 이고 군의 작용과 다르다.
- **전역 최소·강한 극소·약한 극소**(`weak-and-strong-minimum`): 강한 극소는 값만 가까운 함수와, 약한 극소는 값과 기울기가 모두 가까운 함수와 견준다. 그래서 **강한 극소이면 약한 극소**이다. "약한"은 약한 수렴과 무관하다. 자유 끝점과 움직이는 끝점의 문제에서는 `natural-boundary-condition`, `transversality-condition` 이 다시 정한다. "극소"만 쓰면 함수의 극소(`interior-extremum`), 극소 곡면과 섞이므로 앞말을 붙인다. **"최소 회전면"은 넓이의 최소**이고 극소 곡면(평균곡률 0)이 아니다.
- **적분 꼴**을 만족하는 것과 **극값곡선**은 다르다. 극값곡선은 C¹ 이고(꺾인 점이 없고) 적분 꼴을 만족하는 것이다. extremal 을 꺾인 함수까지 쓰는 문헌이 있다. "정상함수"는 `euler-lagrange-equation` 의 별칭에만 있고 본문의 용어로 쓰지 않는다.
- **접평면 부등식**(`convex-lagrangian-sufficiency`)은 (x, u₀, q₀)**에서** (x, u, q)**로** 방향을 밝힌다. **볼록 라그랑지언**은 (y, p) 에 대해 볼록한 것이고, L_pp > 0(p 에 대한 볼록)보다 강하다.
- **자연 경계조건**은 g = 0 일 때의 L_p = 0 만 가리킨다. 끝점 비용 g 가 있으면 L_p = −g′ 이고 "자유 끝점의 조건"이다. **횡단 조건**은 L + (ψ′ − y₀′)L_p = 0. 평면의 위상의 횡단 선분(`transversal-segment`)과 다르다.
- **정상·비정상**(`lagrange-multiplier-rule`)은 y₀ 이 **M** 의 적분 꼴을 만족하지 않는지·만족하는지이다. 정상 진동·정상상태(편미분방정식), 정규부분군과 다르다. 비정상이면 승수가 없을 수 있다((4)).
- **디도 문제**(`dido-problem`)는 그래프와 선분이 두르는 넓이의 문제이고, 등주 부등식(`isoperimetric-inequality`, 닫힌 정칙 곡선)과 다른 정리이다. 별칭 "등주 문제"는 적분 제약이 있는 문제 일반을 가리킨다.
- **르장드르 조건은 L_pp ≥ 0, 강한 르장드르 조건은 L_pp > 0** 이고 y 를 따라간 한쪽 값에만 묻는다. Ω 전체에서 L_pp > 0 이라는 가정과 구별한다. 정수론의 르장드르 기호·공식과 이름만 같다.
- **켤레점**(`conjugate-point`)은 늘 "y 를 따른 a 의" 켤레점이고 **b 를 포함하고 a 를 뺀다**. "켤레점이 없다"는 b 도 아니라는 뜻이다. **첫 켤레점**만 켤레점이라 하는 문헌이 있다. 켤레복소수, 군의 켤레, 조화켤레, 켤레기울기 방법, 위상 켤레와 다르다.
- **변분방정식**(`differentiable-dependence-on-initial-values`)은 해를 따라 선형화한 방정식이고 오일러–라그랑주 방정식이 아니다. 야코비 방정식과는 극값곡선의 족으로 이어진다.
- **무한소 대칭**은 J_y′(0) 이 끝점의 값의 차라는 것만 요구한다(값이 그대로일 필요가 없다). **보존량**은 두 쓰임이다: `noether-theorem` 의 Q(극값곡선을 따라 상수, x 가 들어 있어도 된다)와 `derivative-along-solutions` 의 제일적분의 별칭(자율 방정식). "이 대칭의 보존량"이라 쓴다. 벨트라미의 "첫 적분"도 제일적분의 정의를 쓰지 않는다.
- **에너지**의 쓰임: `geodesics-as-extremals` 의 ½∫‖(𝐱∘c)′‖²(적분값), `hamiltonian-examples` (3)의 E(한 시각의 값), 뉴턴 방정식의 E(`newtonian-equation-and-energy`), 디리클레 에너지 𝔍₀, 파동방정식의 𝔈, 회로망의 En, 덧셈 에너지. 혼자 쓰지 않는다. 작용과 에너지는 W 의 부호가 다르다.
- **퍼텐셜의 부호**: `least-action-for-newtonian-motion` 은 L = ½p² − W(y), y″ = −W′(y) 이고 `boundary-value-problems-by-minimization` 은 **L = ½p² + W(x, y), y″ = W_y** 이다. 두 항목의 사실을 섞을 때는 W 를 −W 로 바꾼다. 길이의 조건도 앞은 W″ ≤ k², 뒤는 W_yy ≥ −k² 이다.
- **장**은 늘 "극값곡선의 장"으로 처음 쓴다. 벡터장, 체(field)와 다르다. **장의 곡선**은 y′ = p(x, y) 의 해이고 저절로 극값곡선이다. 야코비장은 `conjugate-points-from-a-family` 의 별칭이다.
- **완전적분**(`jacobi-complete-integral`)은 매개변수 α 가 든 해밀턴–야코비 방정식의 해의 족이고 S_yα ≠ 0 이다. 적분값도 완전 형식도 아니다. **해**는 고전적 해(C²)뿐이고 점성해를 다루지 않는다(점성해는 강의 "1계 방정식과 보존법칙"에 있다).
- **고르게 유계·동등연속**(`arzela-ascoli-on-an-interval`)은 닫힌구간의 실함수의 **열**에 대해 정한다. δ 는 점에도 번호에도 따르지 않는다. 한 함수의 고른 연속, 복소함수족의 국소 유계(`locally-bounded-family`)와 구별한다. 중심극한정리 쪽의 "고르게 유계인 항"은 일상말이다.
- **고르게 초선형**은 이 사이트가 옮긴 말이고 β 가 u 에 무관해야 한다. −½k²u² 이 붙으면 초선형이 아니다(`functionals-without-coercivity` (3)). **사전식 최소점**(`discrete-minimizers` (2))은 콤팩트 집합에서 첫 좌표부터 최소로 고른 점이고, 그뢰브너 기저의 사전식 순서 ⪯_lex 를 정의에 쓰지 않는다.
- **직접법**은 `existence-of-minimizers` 의 별칭과 역사에만 나온다. 수치해석 입문 6단원의 직접법(연립일차방정식)과 다르다.
- **라브렌티예프 현상**은 𝖯𝖢¹ 의 하한이 더 넓은 함수류의 최솟값보다 진짜로 큰 것이다. 여기의 넓은 함수류 𝒴\* 는 절대연속함수 전체가 아니다. "토넬리의 정리"를 존재 정리의 이름으로 쓰지 않는다(르베그 적분의 토넬리 정리와 섞인다).
- **비르팅거 부등식의 둘**: `dirichlet-wirtinger-inequality`(끝값 0, 상수 (π/(b − a))²)와 `wirtinger-inequality`(2π-주기이고 평균 0). 서로 바꿔 인용하지 않는다.
- **사이클로이드 호**(`cycloid-through-two-points`)의 y 는 아래로 잰 깊이이고, `hanging-chain` 의 y 는 위로 잰다.
- **조각마다 C¹ 의 앞선 정의**: 곡선은 `piecewise-continuously-differentiable-curve`(같다는 것은 `piecewise-c1-function` (13)), 분할이 붙은 실함수는 벡터 미적분 `simple-regions-in-the-plane` 에 있다. 푸리에 급수의 "조각마다 연속미분가능"은 제목의 말이다. 새 항목은 `piecewise-c1-function` 을 인용한다.
- 에르고딕 이론 입문(`ergodic-theory-intro.md`)과 겹치는 것: 그 강의의 **정상**(stationary. `stationary-measure-on-sequences`)은 일관된 함수의 성질 p(u) = Σ_a p(au) 이고, 곧 시프트가 확률을 보존한다는 말이다. 이 강의의 정상·비정상과 다르다.
- 프랙털 기하 입문(`fractal-geometry-intro.md`)과 겹치는 것: **바이어슈트라스 함수** W(`weierstrass-function`)는 코사인 급수이고 바이어슈트라스의 초과함수와 다르다. 이진 에너지 합 𝓔_t(μ)(`dyadic-energy-bound`)도 초과함수 𝓔_L 이 아니다. 콤팩트 집합의 공간 𝒦(X)(`hausdorff-distance`)는 `hanging-chain` 의 𝒦 와 글자만 같다.
- 미분위상 입문(`differential-topology-intro.md`)과 겹치는 것: **모스 지수**(`nondegenerate-critical-point`)는 다양체 위의 함수의 헤세 행렬의 음의 관성지수이다. 범함수의 모스 지표는 이 사이트에 없다.
- 미분체와 초등함수로 적분하기(`differential-fields-and-elementary-integration.md`)와 겹치는 것: **리카티 방정식**(`riccati-equation-and-liouvillian-solutions`)은 미분체의 u′ + u² = r 꼴만 가리킨다. `jacobi-equation` 의 메모에 나오는 리카티 방정식은 실함수의 완전제곱을 만드는 것이고 진술에서 정의하지 않았다.
- 고전역학의 수학(`classical-mechanics-intro.md`)과 겹치는 것: 그 강의는 변수를 **(t, q, v, p)** 로 쓰고 이것이 여기의 (x, y, p, z) 이다. 그 강의의 p 는 운동량이고 여기의 p 는 기울기이다. **라그랑지언** ℒ(`natural-lagrangian`)은 처음 상태를 주고 푸는 방정식의 것이고, 극값곡선과의 관계는 그 (1)이다. **완전적분**(`complete-integral-in-several-variables`)은 미지함수가 여럿인 것이다. 그 강의의 **작용**(`action-angle-coordinates`)은 좌표의 이름이고 여기의 작용(적분)이 아니다. 매인 운동의 **구속 승수**(`constraint-force-and-existence`)는 시각의 함수이고 적분 제약의 승수는 수이다.
- 특수함수 입문(`special-functions-intro.md`)과 겹치는 것: \mathscr{Y}_n(`orthogonality-of-spherical-harmonics`)은 n차 구면조화함수의 공간이고 허용함수의 집합 \mathscr{Y} 가 아니다. 그 강의의 **정류점**(`stationary-phase`)은 위상 함수의 도함수가 0 인 점이다.
- 리만 기하 입문(`riemannian-geometry-intro.md`)과 겹치는 것: 여기의 **켤레점**(`conjugate-point`)은 그래프인 극값곡선의 것이고, 그 강의의 것은 늘 "측지선을 따른 켤레점"(`conjugate-points-along-a-geodesic`)이라 한다. **야코비 방정식**·**둘째 변분**도 거기서는 리만 다양체의 측지선의 에너지에 대한 것이다(`jacobi-field`, `second-variation-of-energy`). 변분의 매개변수는 거기서 s 이다.
- 약해와 소볼레프 공간 입문(`sobolev-spaces-intro.md`)과 겹치는 것: **약한 도함수·약한 해**의 "약한"은 약한 극소와 관계없다. 경계값의 에너지 𝓔(g)(`boundary-values-of-finite-energy`)는 초과함수 𝓔_L 이 아니다.
- 위상미분 입문(`topological-derivative-intro.md`)과 겹치는 것: 그 강의의 **라그랑지언** Λ(t, v, w)(`lagrangian-of-a-state-equation`)는 상태방정식을 제약으로 본 것이고, 적분하는 함수 L 이 아니다.
- 함수해석(`functional-analysis.md`)과 겹치는 것: 여기의 사전식 최소점(`discrete-minimizers`)은 좌표가 유한 개이고, 그 강의의 것(`compactness-of-a-product-over-a-well-ordered-set` (2))은 좌표의 번호가 정렬집합이다.
- 측도론적 확률론(`measure-theoretic-probability.md`)과 겹치는 것: 그 강의의 **절대연속**(`radon-nikodym-theorem`)은 측도 사이의 말이고 구간 위의 함수의 절대연속이 아니다. **토넬리의 정리**는 그 강의의 `tonelli-fubini-theorem` (1)이다.

## 증명되어 번호로 인용하는 것

변분법 입문 1단원(범함수와 극소)에서 증명되어 번호로 인용하는 것: `piecewise-c1-function`의 (1)–(13) ((1)(i)–(iii) 한쪽 값과 연속인 점 (2) 연산 (3)(i)–(iv) 적분 (4) **적분이 0 인 0 이상의 함수** (5)(i)–(v) 도함수와 꺾인 점, 립시츠 (6) 도함수의 적분, 도함수가 같으면 상수 차이 (7) 적분으로 만든 함수 (8)(i)–(iv) 합·곱·합성 (9)(i)–(iii) 제한, 이어 붙이기, 0 으로 넓히기 (10) **부분적분** (11) **코시–슈바르츠**와 ∫y² 의 어림 (12) 치환 (13) 곡선과의 관계), `variational-functional`의 (1)–(6) ((1) 피적분함수 (2)(i)(ii) **여유** ρ, K (3) 구간 나누기 (4) L 에 대한 선형 (5)(i)(ii) 끝점의 값만으로 정해지는 적분 (6) 그래프의 길이), `weak-and-strong-minimum`의 (1)–(5) ((1) 세 뜻의 관계 (2) 집합 줄이기 (3)(i)–(iii) η 로 쓰기 (4) 작은 구간 (5) p² + p³), `rounding-corners`의 (1)–(3) ((1)(i)(ii) 다듬은 함수 (2)(i)(ii) **하한이 같다** (3)(i)(ii) C¹ 함수의 극소는 C¹ 끼리만 견주어도 된다), `fundamental-lemma-of-the-calculus-of-variations`의 (1)–(4) ((1) 봉우리 함수 (2) 부등식 꼴 (3) 등식 꼴 (4) 구간 전체), `du-bois-reymond-lemma`의 (1)–(4) (**η′ 에 곱하는 것이 f**. (1) 상수 (2) f = C + ∫g (3) C¹ 인 η 로 충분 (4)(i)(ii) 한쪽 값과 미분가능), `functionals-without-a-minimum`의 (1)–(3) ((1) x²p² (2) C¹ 에서만 최소가 없는 경우 (3) 톱니).

변분법 입문 2단원(오일러–라그랑주 방정식)에서 증명되어 번호로 인용하는 것: `first-variation`의 (1)–(5) ((1) 선형 (2)(i)(ii) 고른 어림 (3) 한 방향 (4) 두 방향 (5)(i)–(iii) **극소이면 δ𝔍 = 0**, 한쪽으로만 움직일 수 있으면 ≥ 0), `euler-lagrange-equation`의 (1)–(7) ((1) **필요조건** (2) (가)(나)(다)의 동치 (3) 꺾인 점에서 L_p 가 이어진다 (4) 끝점의 항 (5) **미분방정식의 꼴** (6) 전개한 꼴, y 가 두 번 미분가능할 때만 (7) 작은 구간), `regularity-of-extremals`의 (1)–(4) (L 이 C^k, k ≥ 2. (1) 한 점 근처 (2) **L_pp ≠ 0 이면 C^k** (3) 두 꼴의 일치 (4) 곡선을 따라간 함수의 미분 횟수), `beltrami-identity`의 (1)–(4) ((1) h′ = L_x (2) **L − y′L_p = C** (3)(i)(ii) 역과 그 조건 (4) 상수함수는 늘 h 가 상수), `convex-lagrangian-sufficiency`의 (1)–(5) ((1) 접평면 부등식의 적분 (2) **볼록이면 적분 꼴 ⇔ 약한 극소 ⇔ 전역 최소** (3) 유일성 (4)(i)(ii) 판정 (5) 최대), `euler-lagrange-examples`의 (1)–(6) ((1) 선분 (2) 포물선 (3) 상반평면의 원호 (4)(i)–(iii) 굴절 법칙 (5) y² (6) 모든 함수가 해), `euler-lagrange-for-several-functions`의 (1)–(6) ((1) 여유와 일차 변분 (2) 방정식 (3) 끝점의 항 (4) 정칙성 (5) 볼록이면 최소 (6) 벨트라미).

변분법 입문 3단원(고전 문제)에서 증명되어 번호로 인용하는 것: `cycloid-through-two-points`의 (1)–(4) ((1)(i)–(iii) 그래프 (2) 두 좌표의 비 (3) **끝점을 지나는 호는 하나** (4) 바닥), `brachistochrone`의 (1)–(3) ((1) 시간 θ₁√(r/g) (2) **최단강하선**, 유일 (3) 안쪽에서 극값곡선), `catenaries-through-two-points`의 (1)–(5) ((1) **극값곡선은 현수선** (2) Y_ω (3)(i)–(iii) 끝의 높이 (4) 개수 0, 1, 2 (5)(i)(ii) 높이가 같을 때, s₀), `catenary-calibration`의 (1)–(4) ((1) W 를 한 겹으로 (2) S 의 편도함수 (3) **비교 부등식** (4)(i)–(iii) y²/2 와의 크기, s_*), `minimal-surface-of-revolution`의 (1)–(4) (두 원의 반지름이 같을 때. (1) h/R ≤ ρ_* 이면 얕은 현수선이 최소 (2) h/R > ρ_* 이면 최소가 없다 (3) h/R < ρ₀ 이면 강한 극소 (4) 극값곡선의 개수), `hanging-chain`의 (1)–(3) ((1) 수 t (2) 길이가 Λ 인 현수선 (3) **위치에너지의 최소**), `geodesics-as-extremals`의 (1)–(4) ((1) **에너지의 극값곡선 = 측지선** (2) ℓ² ≤ 2(b − a)𝔍 (3) 두 최소의 관계 (4) 회전면의 경선).

변분법 입문 4단원(끝점, 꺾인 점, 제약)에서 증명되어 번호로 인용하는 것: `natural-boundary-condition`의 (1)–(4) ((1) L_p = −g′ (2) 일차 변분으로 (3) 볼록이면 충분 (4) 양쪽 끝, 왼쪽은 L_p = h′), `transversality-condition`의 (1)–(4) ((1) 끝점을 옮길 때의 변화율 (2) **횡단 조건** (3) 왼쪽 끝 (4)(i)(ii) 수평선, 직교), `erdmann-corner-conditions`의 (1)–(4) ((1) 첫째 조건, 약한 극소 (2) **둘째 조건은 강한 극소**(또는 꺾인 점이 없는 약한 극소)에서만 (3)(i)(ii) 꺾이지 않을 조건 (4) 약한 극소로 모자란 예), `lagrange-multiplier-rule`의 (1)–(4) (제약은 하나. (1) **정상이면 승수가 하나** (2) μ₀L + λM (3) 충분조건, λ ≥ 0 이면 부등식 제약도 (4) 비정상인 예), `dido-problem`의 (1)–(3) ((1) 원호 (2) **최대**, d < ℓ < πd/2 (3)(i)(ii) 나머지 길이), `first-eigenvalue-by-constrained-minimum`의 (1)–(3) ((1) 전개한 부분 떼기 (2) **최소 성질**을 𝖯𝖢¹₀ 에서 (3) 제약이 있는 문제), `endpoint-and-constraint-examples`의 (1)–(4) ((1) 점에서 직선까지 (2)(i)(ii) (p² − 1)² (3) 적분값이 정해진 문제 (4) 한쪽 끝이 자유로운 문제).

변분법 입문 5단원(둘째 변분)에서 증명되어 번호로 인용하는 것: `second-variation`의 (1)–(6) ((1) 이차식 (2) 이계도함수 (3) 고른 어림 (4) 극소이면 ≥ 0 (5) 부분적분한 꼴 T − R′ (6) 작은 구간), `legendre-condition`의 (1)–(4) ((1) 둘째 변분에서 (2) **필요조건** (3) 여유 m (4) 정칙성), `jacobi-equation`의 (1)–(6) ((1)(i)–(iii) 연립 방정식, 존재와 유일 (2) 영점 (3) (Pu′)′ = (T − R′)u (4)(i)(ii) 둘째 변분과의 관계 (5) 완전제곱 (6) 두 해), `conjugate-point`의 (1)–(5) ((1) 다른 해로 (2) 유한 개 (3) **없다 ⇔ 양수인 해가 있다** (4) 구간 줄이기 (5) T − R′ ≥ 0), `jacobi-sufficient-condition`의 (1)–(4) ((1) 하계 κ∫η′² 과의 동치 (2) **엄격한 약한 극소** (3) b 가 첫 켤레점일 때 (4) 짧은 구간), `jacobi-necessary-condition`의 (1)–(3) ((1) 음수인 둘째 변분 (2) **a < d < b 인 켤레점이 있으면 약한 극소가 아니다** (3) b 만 켤레점이면 정해지지 않는다), `conjugate-points-from-a-family`의 (1)–(4) ((1) 매개변수로 미분하면 해 (2) 한 점에서 나오는 족 (3) 두 해로 (4) L_x = 0 이면 y′), `dirichlet-wirtinger-inequality`의 (1)–(4) ((1) 부등식 (2) 등호 (3) **∫(η′² − k²η²)** 과 \|k\|(b − a) ≤ π (4) 상수를 키울 수 없다), `second-variation-examples`의 (1)–(5) ((1)(i)–(iii) 조화진동자 (2) 끝점이 켤레점인 세 경우 (3)(i)–(iii) 적도 (4)(i)–(iii) 현수선 (5)(i)–(iii) 두 현수선).

변분법 입문 6단원(해밀턴 방정식과 보존량)에서 증명되어 번호로 인용하는 것: `legendre-transform`의 (1)–(6) ((1) 정의역 (2) 도함수 (3) 두 번 하면 돌아온다 (4) **영의 부등식** (5) 최댓값 (6) I\* 의 크기), `hamiltonian-and-canonical-equations`의 (1)–(5) ((1) 변수 바꾸기 (2) H ∈ C² 과 편도함수 (3)(i)(ii) **극값곡선 ⇔ 정준방정식** (4) 해를 따른 H (5)(i)–(iii) 최대 해, **극값곡선의 연장**, 유일성), `differentiable-dependence-on-initial-values`의 (1)–(6) ((1) 최대 해 (2) 정의역은 열린집합, 이웃한 초깃값도 같은 구간 (3) **변분방정식** (4) C¹, Φ 는 가역 (5) C^k (6) 초깃값이 한 변수로 움직일 때), `noether-theorem`의 (1)–(4) ((1) 일차 항 (2) 점마다의 판정 (3) **뇌터 정리** (4)(i)–(iii) 이동·평행이동·회전), `least-action-for-newtonian-motion`의 (1)–(4) ((1) 해 = 극값곡선 (2) **b − a ≤ π/k 이면 전역 최소**, <이면 유일 (3) W″ ≤ 0 (4)(i)(ii) 늘릴 수 없다), `hamiltonian-examples`의 (1)–(4) ((1) 갈릴레이 변환 (2) 조화진동자 (3)(i)–(iii) 평면의 중심력 (4) H = −√(y² − z²)).

변분법 입문 7단원(극값곡선의 장과 바이어슈트라스의 조건)에서 증명되어 번호로 인용하는 것: `weierstrass-excess-function`의 (1)–(5) ((1) 기본 성질 (2) ½(q − p)²L_pp(r) (3) p 에 대한 볼록과의 동치 (4) 일차식을 더해도 같다 (5) L_pp ≥ 0), `weierstrass-necessary-condition`의 (1)–(4) ((1) **강한 극소의 필요조건** (2) 약한 극소이면 가까운 q 에서만 (3) 르장드르 조건 (4) 꺾인 점), `field-of-extremals`의 (1)–(4) ((1) S ∈ C² (2) **𝔍_L(φ) = S 의 차 + ∫ℰ_L** (3)(i)–(iii) 장의 곡선 (4)(i)–(iii) 장 안의 최소), `field-from-a-family`의 (1)–(3) ((1) 한 겹으로 덮는다 (2) 장 (3) 한 점에서 나오는 족), `weierstrass-sufficient-condition`의 (1)–(3) (극값곡선, 강한 르장드르, 켤레점 없음. (1) **장 안에 넣기** (2) **충분조건** (3) p 에 대해 볼록하면 엄격한 강한 극소), `hamilton-jacobi-equation`의 (1)–(4) ((1) **장 ⇔ 해** (2) 해에서 극값곡선 (3) 𝔍_L 의 하계 (4) 한 점에서 잰 작용), `jacobi-complete-integral`의 (1)–(3) ((1) **S_α = β 이면 극값곡선** (2) 점마다 하나 (3) 거꾸로), `field-examples`의 (1)–(5) ((1) 자유 입자 (2) 조화진동자 (3) b − a ≥ π/k 이면 띠 전체의 장이 없다 (4) 길이 (5) 현수선).

변분법 입문 8단원(최소의 존재)에서 증명되어 번호로 인용하는 것: `arzela-ascoli-on-an-interval`의 (1)–(4) ((1) 한 점의 유계로 충분 (2) **아르첼라–아스콜리**, 첨자열은 식으로 (3) 립시츠 함수의 열 (4) 여러 함수열을 함께), `discrete-minimizers`의 (1)–(4) ((1) 최소점의 존재 (2) 사전식 최소점 (3) **이산 오일러–라그랑주** (4) 𝖲_K(y^{[K]}) → 𝔍_L(y)), `existence-of-minimizers`의 (1)–(4) ((1) **존재** (2) 정칙성, 처음의 두 조건만 (3)(i)–(iii) 이산 문제에서 얻기 (4) 둘 이상인 예), `boundary-value-problems-by-minimization`의 (1)–(4) (y″ = W_y. (1) 해 = 극값곡선 (2) **W 가 아래로 유계이면 해가 있다** (3) k(b − a) < π 이면 유일 (4) 조건을 뺀 경우), `functionals-without-coercivity`의 (1)–(4) ((1) 초선형이 아님 (2) 볼록이 아님 (3) 높이에 고르지 않음 (4) 정의역이 모든 높이를 품지 않음), `lavrentiev-phenomenon`의 (1)–(3) ((1) 넓힌 함수류의 최소 0 (2) **𝖯𝖢¹ 의 하한은 양수** (3) 왼쪽 끝을 풀면 0).

## 다루지 않은 것과 조심할 것

- 다루지 않은 것: 절대연속함수의 범위의 토넬리 정리와 부분 정칙성, 점마다 거는 제약, 제약이 둘 이상인 적분 제약, 최적제어, 반지름이 다른 두 원의 회전면의 전역 비교, 그래프가 아닌 최단강하 곡선, 측지선의 국소 최단성(이제 리만 기하 입문 `uniform-normal-radius` (4)에 있다), 모스 지표, 미지함수가 여럿일 때의 둘째 변분·켤레점·장(해밀토니안과 완전적분은 이제 고전역학의 수학 `legendre-transform-in-several-variables`, `complete-integral-in-several-variables` 에 있다), 변수가 여럿인 함수의 범함수(원판과 정사각형의 `dirichlet-principle` 만 있고 최소의 존재는 말하지 않는다).
- **b 만 켤레점인 경우**는 둘째 변분만으로 정해지지 않는다(`second-variation-examples` (2)에 세 답이 있다). "켤레점이 없는 것과 약한 극소가 동치"라 쓰지 않는다.
- **극값곡선 + L_pp > 0 만으로 강한 극소가 아니다.** 켤레점이 없다는 조건이 있어야 하고, 그 결론도 전역 최소가 아니다. 전역 최소는 볼록성, 비교 함수, 둘 다 없으면 따로 하는 증명으로 얻는다.
- 바이어슈트라스 조건의 부호를 y₀ 의 기울기에서만 확인하고 충분조건 (2)를 쓰지 않는다. (2)는 y₀ 둘레의 모든 (x, u, r) 에서 묻는다.
- 존재 정리는 Ω 가 a ≤ x ≤ b 의 모든 (u, q) 를 품을 때의 것이다. y > 0 인 회전면의 문제나 L = √(1 + p²) 꼴(초선형이 아니다)에는 쓸 수 없다.
- 측지선에 대해 이 강의가 증명한 최단성은 에너지와 길이의 최소의 관계와 회전면의 경선뿐이다. "가까운 두 점 사이에서 가장 짧다"를 이 강의를 근거로 쓰지 않는다(그것은 리만 기하 입문 `uniform-normal-radius` (4)이다). 상반평면은 `shortest-curves-in-the-half-plane` 이다.
- 아르첼라–아스콜리는 닫힌구간의 실함수열의 것이다. 페아노 존재 정리는 아직 항목이 없다(필요하면 (3)과 (4)로 증명할 수 있는지 먼저 따진다).

## 출처의 잘못과 판에 따라 다른 것

- Mardanov–Melikov–Malik p.3: 두 에르트만 조건을 모두 약한 극소의 필요조건으로 적었다. 둘째는 약한 극소에서 거짓일 수 있다(`erdmann-corner-conditions` (4)). p.4 는 꺾인 함수도 extremal 이라 한다.
- López–Molgado–Vallejo Theorem 2.6, 3.6: 둘째 변분이 C¹ 노름의 제곱의 상수배 이상이라 하지만 증명이 주는 것은 ∫η′² 의 상수배까지이다. 여기서는 ∫η′² 으로 쓴다. ½ 은 식 (3)에는 없고 식 (6)에는 있다. 켤레점은 첫 켤레점만 뜻한다. Lemma 2.10 은 f 와 g 의 자리가 여기와 반대이다.
- Cerf–Mariconda p.10: 현수선의 1계 방정식 y²(1 + y′²) = c² 은 y² = c²(1 + y′²) 이어야 한다.
- Chua: 승수를 F − λ(P − c) 로 적어 부호가 반대이다. 측지선의 예(원고 968–980행)는 cos²θ 자리에 sin²θ 를 적었다. 최단강하선이 최소라는 것은 증명하지 않고, 둘째 변분이 양수라는 데서 바로 극소라고 결론짓는다.
- Höllwieser–Altarawneh 의 임계비 1.055 와 1.325 는 두 원 사이의 거리 **전체**를 반지름으로 나눈 값이다. 반으로 나눈 것이 ρ_*, ρ₀ 이다.
- Soga 의 넷째 가정은 해가 모든 시각까지 늘어난다는 것이고, 여기서는 성장 조건으로 바꾸었다. 출처는 최소점과 부분수열을 고르는 규칙을 적지 않는다.
