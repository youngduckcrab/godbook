# 수치해석 입문 (`numerical-analysis-intro`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 61개 항목. 분야는 numerical-analysis 53개, linear-algebra 6개(`strictly-diagonally-dominant-matrix`, `lu-factorization`, `cholesky-factorization`, `induced-matrix-norm`, `spectral-radius`, `powers-of-a-matrix-and-spectral-radius`), real-analysis 2개(`bernoulli-polynomials`, `euler-maclaurin-formula`)이다. **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 반복열과 수치해는 식과 재귀 정리로 하나로 정해진다.
- **정리로 적는 것은 오차의 어림**이다. 함수가 몇 번 미분가능한지와 어느 구간인지를 그때마다 밝힌다. "빠르다", "정확하다", "좋다"는 부등식이나 셈의 횟수로 적을 때만 말한다. "모든 n 에 통하는 상수"에는 큰 O 를 쓰지 않는다.
- 다항식은 선형대수 2 의 **다항함수**이고 차수가 n 이하인 것 전체가 𝒫_n(영함수 포함)이다. 형식적 다항식 ℝ[X] 는 룽게–쿠타 방법의 R, P, Q 에만 쓴다. 보간다항식이 형식적 다항식의 것과 같다는 것은 `polynomial-interpolation` (6)이다.
- 반올림은 모형으로만 다룬다(`rounding-model`). 실제 부동소수점 산술에 관한 말을 정리로 적지 않는다.
- 고전적 4단 룽게–쿠타 방법의 차수 4 는 F 가 시각만의 함수이거나 상수계수 선형일 때만 증명했다(`runge-kutta-methods` (5)). 크랭크–니컬슨 차분법은 값이 정해진다는 것과 0 으로 간다는 것만 말하고 오차는 말하지 않는다.
- 싣지 않은 것: 실제 부동소수점 산술, QR 알고리즘, 다단계법, 빠른 푸리에 변환, 난수를 쓰는 적분, 레메즈 알고리즘, 준뉴턴 방법, 걸음의 크기를 바꾸는 방법, 유한요소법.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 마디의 열, 마디 다항식 | $X = (x_0, \dots, x_n)$, $\mathsf{w}_X$, $\mathsf{w}_{X,j}$ | `polynomial-interpolation`. **마디는 0 번부터 n + 1 개**이고 크기순이 아니어도 된다. 𝗐_X(t) = (t − x₀)⋯(t − x_n), 𝗐_{X,j} 는 j 번째 인수를 뺀 것. 부정원 X, 확률변수 X, 수치해 X 와 글자가 겹친다. 가중치 함수 w 와 다르다 |
| 라그랑주 다항함수, 보간다항식 | $\ell_j$, $P_Xf$ | 같은 항목. P_Xf ∈ 𝒫_n 은 X 의 마디에서 f 와 값이 같은 하나뿐인 다항함수, Σf(x_j)ℓ_j 가 **라그랑주 꼴**. 사다리꼴의 피벗의 자리 (j, ℓ_j), 실행렬의 특성다항식 P_A(복소수 강의)와 다르다 |
| 나눈 차 | $f[x_0, \dots, x_k]$ | `divided-differences`. 대괄호 안은 서로 다른 점이고 순서와 무관하다((2)). 다항식환 F[X], 유도 부분그래프 G[S] 와 다르다 |
| 스플라인 | $h_i$, $M_i$ | `natural-cubic-spline`. h_i 는 칸의 길이, M_i 는 마디에서의 이계도함수의 값 |
| 행에서 대각성분을 뺀 합 | $R_j(A)$ | `strictly-diagonally-dominant-matrix`. Σ_{k≠j}\|a_{j,k}\|. 반복 부호 R_n, 기본행렬 R_{k,j}(c) 와 다르다 |
| 체비쇼프 다항식 | $\operatorname{Cheb}_n$ | `chebyshev-polynomials`. Cheb_n(cos θ) = cos nθ. 출처의 T_n 은 테일러 다항식 T_n^{x₀}f, 헤케 작용소 𝐓_p, T_A 와 겹쳐 쓰지 않는다 |
| 최량 근사 오차 | $E_n(f)$ | `best-uniform-approximation`. 닫힌구간 위의 연속함수 f 와 𝒫_n 의 원소의 고른 거리의 최솟값. 기댓값 𝔼, 정보이론·푸리에 급수의 항목 안의 E_n 과 다르다 |
| 번스타인 다항식 | $\operatorname{Bern}_n f$ | `bernstein-polynomials`. 베르누이의 Ber_n 과 한 글자 차이이다 |
| 르베그 상수, 보간 작용소 | $\operatorname{Leb}(X)$, $\mathsf{I}_X$ | `lebesgue-constant`. Leb(X) = max Σ\|ℓ_j\|, 𝖨_X(f) = P_Xf. 열린 덮개의 르베그 수, 르베그 적분과 이름만 같다. 폰 망골트 Λ(n) 과 겹쳐 출처의 Λ 를 쓰지 않는다 |
| 가중치 함수, 가중 내적 | $w$, $W$, $\langle f, g \rangle_w$, $\lVert f \rVert_w$ | `weight-function`. w 는 (a, b) 위의 연속인 양수 값 함수이고 이상적분이 수렴한다. **W = ∫_a^b w**. 체비쇼프 가중치 (1 − x²)^{−1/2} 에서 W = π |
| 직교다항식과 최소제곱 근사 | $p_k$, $S_nf$ | `orthogonal-polynomials`. p_k 는 **최고차계수가 1** 인 것. S_nf 는 f 의 𝒫_n 으로의 가중 최소제곱 근사. 푸리에 급수의 부분합 s_N(f; x), 대칭군 S_n 과 다르다 |
| 세 항 점화식의 자료 | $a_n$, $b_m$, $\mathbf{J}_n$ | `three-term-recurrence`. **𝐉_n 은 대칭인 삼중대각행렬이고 "야코비 행렬"이라 부르지 않는다**(전미분의 야코비 행렬 [Df(p)], 조르당 블록 J_p(λ), 야코비 방법과 다르다). 고윳값이 p_n 의 근이다 |
| 르장드르 다항식 | $\operatorname{Leg}_n$, $\kappa_n$ | `legendre-polynomials`. Leg_n(1) = 1 인 꼴, κ_n = (2n)!/(2ⁿ(n!)²) 은 그 최고차계수. 법곡률 κ_n^𝐱 와 다르다. 르장드르 기호·공식·정리와 이름만 같다 |
| 가우스 구적 | $x_1 < \dots < x_n$, $\omega_j$, $G_n(f)$ | `gauss-quadrature`. **여기의 마디는 1 번부터 n 개**. **무게 ω_j 는 가중치 함수 w 와 다르고**, 1 의 거듭제곱근 ω_n, 이완 매개변수 ω 와도 다르다. R_n(f) 는 `error-of-gauss-quadrature` 안의 오차 |
| 가우스–르장드르 마디와 무게 | $z_j$, $\lambda_j$ | `gauss-quadrature-examples`. [−1, 1] 에서 Leg_n 의 근과 무게. λ_j 는 고윳값이 아니다 |
| 보간 구적의 무게와 값 | $w_j$, $Q_X(f)$ | `interpolatory-quadrature`. w_j = ∫_a^b ℓ_j. **가중치 함수 w 의 값이 아니고** 가우스 구적의 ω_j 와도 다른 이름이다(음수일 수 있다, (4)) |
| 사다리꼴·중점·심프슨 공식 | $\operatorname{Trap}_N(f)$, $\operatorname{Mid}_N(f)$, $\operatorname{Simp}_{2N}(f)$ | `trapezoidal-and-simpson-rules`. **Simp 의 아래첨자 2N 은 등분의 개수**이고 N 은 심프슨 한 칸의 개수이다. 늘 "공식"을 붙인다(아래 용어) |
| 베르누이 다항함수 | $\operatorname{Ber}_n$ | `bernoulli-polynomials`. **베르누이 수의 기호는 없다**: Ber_n(0) 으로 쓴다. `zeta-at-even-integers` 의 b_k 와는 (5): Ber_{2k}(0) = ±(2k)! b_k/4^k. 이항분포의 베르누이 시행과 관계없다 |
| 오일러–매클로린 공식의 자료 | $\kappa_m$, $R_m$ | `euler-maclaurin-formula` 안에서만. κ_m 은 함수이고 르장드르의 상수 κ_n 과 다르다. R_m 은 나머지항 |
| 주기함수의 등분점 평균 | $A_N(f)$, $\theta_j$ | `trapezoidal-rule-for-periodic-functions`. θ_j = 2πj/N, A_N(f) = (1/N)Σf(θ_j) |
| 롬베르크 표 | $\operatorname{Rom}_{j,k}$ | `romberg-integration`. Rom_{j,0} 은 사다리꼴 공식, k 는 외삽한 횟수 |
| 이분법의 열 | $(a_n)$, $(b_n)$, $c_n$ | `bisection-and-order-of-convergence`. c_n = (a_n + b_n)/2 가 n번째 가운데 점 |
| 뉴턴 반복 함수 | $\nu_f$, $S_f$ | `newton-method`(한 변수), `newton-method-in-rn`(ν_f(x) = x − Df(x)⁻¹f(x)). S_f 는 도함수가 0 이 아닌(가역인) 점의 집합. 르베그 강의의 측도 ν_f 와 다르다. n = 1 의 일치는 뒤 항목의 (6) |
| 뉴턴–칸토로비치의 자료 | $A_0$, $b$, $L$, $t^*$, $t^{**}$, $x^*$, $\varphi$ | `newton-kantorovich-theorem`. **이 항목만 반복열의 번호가 0 부터이다.** 별은 켤레전치·수반이 아니다 |
| 할선법의 지수 | $F_n$ | `secant-method` (3). 조합론의 피보나치 수(F₁ = F₂ = 1)이다. 자유군 F(S), 누적분포함수와 다르다 |
| LU 분해, 촐레스키 분해 | $A = LU$, $PA = LU$, $A = CC^T$ | `lu-factorization`(L 은 **단위** 아래삼각행렬), `cholesky-factorization`(C 는 대각성분이 양수인 아래삼각행렬). L 을 립시츠 상수로도 쓴다. `jacobi-and-gauss-seidel-methods` 의 **A = D + L + U 의 L, U 는 LU 분해의 것이 아니다** |
| 유도 행렬 노름 | $\lVert A \rVert_N$, $\lVert A \rVert_{\mathrm{row}}$, $\lVert A \rVert_{\mathrm{col}}$, $\gamma_A$ | `induced-matrix-norm`. **N 은 𝕂ⁿ 위의 노름**이고 ‖A‖_N = sup{N(Ax) : N(x) ≤ 1}. 최대 행 합 = ‖A‖_{ℓ^∞}, 최대 열 합 = ‖A‖_{ℓ¹}((3)). 유클리드 노름의 것은 선형대수 3 의 γ_A 이고 **스펙트럼 노름**이라 부른다((2)). 아래첨자 없는 ‖A‖ 와 ‖A‖_∞ 는 쓰지 않는다. `splitting-iteration` 에서는 N 이 행렬이라 노름을 ν 로 쓴다 |
| 조건수 | $\operatorname{cond}_N(A)$, $\operatorname{cond}(A)$, $\operatorname{cond}_{\mathrm{row}}(A)$ | `condition-number`. 첨자가 없으면 유클리드 노름의 것이다. 가역행렬에만 정의한다. 조건수렴과 관계없다 |
| 반올림 산술 | $\mathsf{fl}_+$, $\mathsf{fl}_\times$, $\mathsf{fl}_\div$, $u$ | `rounding-model`. 뺄셈은 fl_+(a, −b). u 는 정밀도이고 이 항목 안의 글자. 미분형식의 fl_a(유량 형식)와 다르다 |
| 유효숫자 반올림 | $\operatorname{rd}_t(x)$, $e(x)$ | 같은 항목 (5). t 는 유효숫자의 개수, e(x) 는 10^{e−1} ≤ \|x\| < 10^e 인 정수(원의 함수 e(t) = exp(2πit) 와 다르다) |
| 스펙트럼 반지름 | $\operatorname{spr}(A)$ | `spectral-radius`. **실행렬에서도 ι(A) 의 고윳값을 모두 본다.** 스펙트럼 노름 γ_A 와 다르고 대칭행렬에서만 늘 같다((4)). 레일리 몫 ρ_A 와 다르다 |
| 분리와 반복 행렬 | $A = M - N$, $G = M^{-1}N$ | `splitting-iteration`. 반복은 Mx_{k+1} = Nx_k + b. x_* 는 해(별이 아래) |
| 세 방법의 반복 행렬 | $G_{\mathrm{J}}$, $G_{\mathrm{GS}}$, $G_\omega$, $M_\omega$, $N_\omega$ | `jacobi-and-gauss-seidel-methods`, `successive-over-relaxation`. ω 는 **이완 매개변수**, G₁ = G_GS |
| 행렬이 주는 노름 | $\lVert x \rVert_A$, $\lVert B \rVert_A$ | `successive-over-relaxation`. A 가 대칭이고 양의 정부호일 때 ‖x‖_A = √⟨Ax, x⟩, 행렬에 쓰면 그것이 유도하는 노름. 선형대수 3 의 ‖A‖_F 와 꼴이 닮았다 |
| 크릴로프 공간과 켤레기울기 방법 | $\operatorname{Kry}_k(A, v)$, $r_k$, $p_k$, $\alpha_k$, $\beta_k$ | `conjugate-gradient-method`. Kry_k 는 v, Av, …, A^{k−1}v 의 생성. p_k 는 방향이다(직교다항식 p_k 와 다르다) |
| 이산 라플라스 행렬 | $K_n$ | `iterative-methods-examples` 안의 이름. 다른 항목은 이름을 말로 쓴다(`implicit-scheme-for-the-heat-equation` 의 A). 완전그래프 K_n, 그래프의 라플라스 행렬 L_G 와 다르다 |
| 걸음의 정의역, 증분함수 | $I^{[h]}$, $\Phi$, $\Phi_N$ | `one-step-method`. I^{[h]} = {t ∈ I : t + h ∈ I}. Φ(t, x) 는 걸음마다 h 를 곱해 더하는 양 |
| 수치해 | $X_k$, $t_k$, $\mathcal{K}$ | 같은 항목. t_k = t₀ + kh 가 격자점, 𝒦 는 t_k ∈ I 인 번호 전체. 스칼라 방정식에서는 X_k = y_ke₁((4)) |
| 국소 절단오차, 대역 오차 | $\tau(t)$, $\tau_\Phi$, $\operatorname{TE}_N$, $\operatorname{GE}_N$ | 같은 항목. **τ 는 h 로 나눈 양이다**(한 걸음의 오차는 hτ). 걸음 h 를 곱한 것을 절단오차라 하는 책과 차수가 하나 다르다 |
| 이산 그론월의 함수 | $\mathsf{g}_L(s)$ | `convergence-of-one-step-methods`. (exp(Ls) − 1)/L, L = 0 이면 s |
| 룽게–쿠타 방법의 계수 | $s$, $a_{i,j}$, $b_i$, $c_i$, $K_i$, $\ell_i$, $L_\Phi$ | `runge-kutta-methods`. **s 단**. ℓ_i, L_Φ 는 립시츠 상수 |
| 방법의 함수, 절대 안정 영역 | $P$, $Q$, $R$, $\operatorname{AS}(R)$ | `absolute-stability-region`. P, Q ∈ ℝ[X], R(z) = P(z)/Q(z)(Q(z) ≠ 0 에서만)를 "**이 방법의 함수 R**"이라 부르고 "안정 함수"라 하지 않는다. AS(R) = {z : Q(z) ≠ 0, \|R(z)\| < 1}. 양함수 방법에서는 Q = 1 이고 R 은 `runge-kutta-methods` (3)의 다항식 |
| 고전적 4단 방법의 수, 회전·늘임 행렬 | $c$, $B_\lambda$ | 같은 항목 (6): −c 는 x³ + 4x² + 12x + 24 의 하나뿐인 실근(2.75 < c < 2.8). (4): λ = α + βi 에 대한 2 × 2 행렬 |
| 차분법의 간격과 격자비 | $h = \pi/J$, $k$, $r = k/h^2$ | `explicit-scheme-for-the-heat-equation`, `implicit-scheme-for-the-heat-equation`. **이 두 항목에서 h 는 자리의 간격, k 는 시각의 간격**이다. 앞의 여섯 항목에서는 h 가 시각의 걸음이고 k 는 번호이다. 시각의 번호는 m |
| 차분법의 값 | $U_{j,m}$, $V_{j,m}$, $Z_{j,m}$, $\mathsf{L}W$, $\mathsf{M}W$ | 같은 두 항목. U 는 양함수, V 는 음함수, Z 는 크랭크–니컬슨 차분법. 𝖫W, 𝖬W 는 격자함수 W 에 양함수·음함수 차분식을 쓴 것. **가장자리 값**은 m = 0 이거나 j = 0 이거나 j = J 인 자리의 값(m₁ 쪽 끝은 아니다) |

- **항목 안에서만 쓰는 이름**: `hermite-interpolation` 의 Q, N = Σm_i; `minimality-of-chebyshev-polynomials` 의 ψ, ξ, ρ; `runge-phenomenon` 의 P_m, q_m, v_m; `bernstein-polynomials` 의 무게 β_{n,k}; `romberg-integration` 의 h_j, C_k; `perturbation-of-linear-systems` 의 θ, E₀; `power-method` 의 q, s, E, d; `linear-systems-examples` 의 H(힐베르트 행렬)와 x̂; `conjugate-gradient-error-bound` 의 c = cond(A), ξ.

## 용어

- **혼자 쓰지 않는 말**: **적합하다**·**차수가 적어도 p**(`one-step-method`)와 **φ 로 수렴한다**(`convergence-of-one-step-methods` (5))는 방법에 대한 말이고 방정식과 해 φ 를 정한 뒤에만 쓴다. "방법의 차수", "구적의 정확도", "수렴의 차수", 다항함수의 차수를 구별해 적는다. 차수는 "적어도"로만 말한다.
- **적어도 일차로·적어도 r차로 수렴한다**(`bisection-and-order-of-convergence`): r > 1 일 때는 수렴한다는 가정이 정의에 들고, 일차에서는 상수가 1 보다 작아야 한다. (c_n) 처럼 오차의 상계가 반으로 줄어도 적어도 일차로 수렴하지 않을 수 있다((5)).
- **"반복열이 정의된다"**(`local-convergence-of-fixed-point-iteration`)는 모든 항이 정의역 S 에 드는 열이 있다는 뜻이다. S = X 이면 바나흐 고정점 정리의 반복열과 같다. **뉴턴 반복열**·**할선 반복열**도 이 꼴로 말하고, 할선 반복열은 근에 닿으면 멈춘 값을 되풀이한다.
- **뉴턴 방법의 두 쓰임**: 여기의 실수·ℝⁿ 의 뉴턴 방법과 p진수 입문 `hensel-lemma` (3)의 뉴턴 방법(p진 절댓값)은 식이 같고 수렴의 까닭이 다르다. 뉴턴 방정식(`newtonian-equation-and-energy`), 뉴턴 꼴(`divided-differences` (4)), 뉴턴–코츠 공식과도 구별한다.
- **마디**는 보간과 구적에서 값을 재는 점이다. 격자점(수치해의 시각, 차분법의 점), 평형점의 마디형, 정렬집합의 시작 마디, 연분수의 순환마디와 다르다. **체비쇼프 마디**(`minimality-of-chebyshev-polynomials` (3))는 Cheb_{n+1} 의 근을 [a, b] 로 옮긴 n + 1 개이다.
- **꺾은선 함수**·**꺾은선 보간**(`interpolation-error-formula` (6))은 ℝⁿ 의 꺾은선(벡터 미적분)과 다르다. **삼차 스플라인**, **자연**(양 끝의 이계도함수가 0).
- **최량 근사**(고른 노름, 𝒫_n)와 정수론 3 의 **최선 근사**(분수), 푸리에 급수의 부분합의 최선 근사(L² 반노름)를 나눠 부른다. **교대점**·**교대 정리**(`alternation-theorem`)는 교대군·교대형식·교대 텐서와 다르다.
- **번스타인**(Bernstein, 다항식)과 **베른슈타인**(칸토어–베른슈타인 정리)은 다른 사람이고 적는 법도 다르다.
- **"체비쇼프"** 는 혼자 쓰지 않는다: 체비쇼프 다항식·마디·가중치(이 강의), 체비쇼프 부등식(이산 확률), 체비쇼프 함수 ϑ·ψ 와 체비쇼프 어림(해석적 정수론 입문).
- **사다리꼴의 세 뜻**: 적분의 **사다리꼴 공식**(늘 "공식"), 미분방정식의 **사다리꼴 방법**(= 크랭크–니컬슨 방법, 늘 "방법". `absolute-stability-region`), 행렬의 사다리꼴(echelon form). **크랭크–니컬슨 방법**은 상미분방정식의 것, **크랭크–니컬슨 차분법**은 그것을 열방정식에 쓴 것이다. **중점 공식**(적분)과 **중점 방법**(룽게–쿠타)도 나눠 쓴다.
- **베르누이 다항함수**라 하고 "베르누이 다항식"은 책의 이름으로만 쓴다. 베르누이 부등식·시행·방정식과 다르다.
- **잔차**(`condition-number`)는 b − Ay, **상대 오차**는 N(y − x)/N(x)(x ≠ 0). 선형화의 나머지 q, 잔류유한과 관계없다.
- **분리**(`splitting-iteration`)는 A = M − N 이고 구간의 분할, 분리 정리, 변수분리와 다르다. **반복 행렬** G 와 부호 이론의 반복 부호를 구별한다. **이완 방법**(SOR), **거듭제곱 방법**, **역반복**, **리처드슨 방법**, **야코비 방법**, **가우스–자이델 방법**은 모두 "방법"까지 적는다. 가우스 소거·가우스 구적과 구별한다.
- **A-직교**·**켤레기울기 방법**(`conjugate-gradient-method`)의 켤레는 켤레복소수·군의 켤레가 아니다. **삼중대각행렬**(`iterative-methods-examples`)은 \|j − k\| ≥ 2 인 성분이 0 이라는 뜻으로 대칭을 요구하지 않는다.
- **절대 안정**·**A-안정**(`absolute-stability-region`, `a-stability`)은 **방법에 대한 말**이다. 평형점의 안정·점근 안정(상미분방정식 입문, 동역학계 입문), 안정 매칭, 안정자와 다르다. "안정"만 쓰지 않는다. **경직된 방정식**은 `a-stability` 의 글에서만 쓰고 정의하지 않는다.
- **양함수·음함수**(explicit, implicit) 방법과 차분법은 다음 값이 식으로 바로 주어지는지의 말이고, 음함수 정리와 직접 관계없다.
- **게르슈고린 원판**은 F = ℝ 이거나 ℂ 일 때의 말이다. **강한 대각우세**는 행에 대한 것이고, 열이면 "**열에 대하여** 강한 대각우세"라 한다.
- **직접법**(6단원, 연립일차방정식)은 변분법의 직접법(변분법 입문 `existence-of-minimizers` 의 별칭)과 다르다.
- 유클리드 평면기하(`euclidean-geometry.md`)와 겹치는 것: **헤론의 방법**(제곱근의 반복, `root-finding-examples` (1))과 **헤론의 공식**(삼각형의 넓이, `herons-formula`)은 다르다. **사다리꼴**의 넷째 뜻은 그 강의의 도형이다(`parallel-lines-and-ratios` (5)).
- 볼록다포체와 격자점 세기(`convex-polytopes-and-lattice-points.md`)와 겹치는 것: 여기의 격자점은 t_k 이고 그 강의의 격자점은 ℤ^d 의 점이다.
- 미분체와 초등함수로 적분하기(`differential-fields-and-elementary-integration.md`)와 겹치는 것: **에르미트 환원**(`hermite-reduction`)은 유리함수를 미분과 단순한 분모로 가르는 것이고 에르미트 보간(`hermite-interpolation`)과 다르다.
- 특수함수 입문(`special-functions-intro.md`)과 겹치는 것: 막의 **마디**(`vibrating-circular-membrane`)는 늘 0 인 점이다. Leg_n 과 Cheb_n 은 이 강의의 것을 그대로 쓰고, `jacobi-polynomials` (8)이 야코비 다항식과 잇는다. **에르미트 다항식** Hr_n 은 에르미트 보간과 관계없다.
- 약해와 소볼레프 공간 입문(`sobolev-spaces-intro.md`)과 겹치는 것: **갤러킨 근사**(`galerkin-method-and-cea-lemma`)와 구간의 일차 **유한요소**(`linear-finite-elements-on-an-interval`)는 그 강의에 있다. 거기의 작용소 𝖬_g 는 차분법의 𝖬W 와 다르고, h 는 나눈 간격 가운데 가장 큰 것이다.
- 함수해석(`functional-analysis.md`)과 겹치는 것: 바나흐 대수의 원소의 spr(a) 는 행렬에서 여기의 spr(A) 와 같다(`spectral-radius-in-a-banach-algebra` (5)(v)).

## 증명되어 번호로 인용하는 것

수치해석 입문 1단원(다항식 보간)에서 증명되어 번호로 인용하는 것: `polynomial-interpolation`의 (1)–(6) ((1) 마디에서의 값 (2) 보간다항식의 존재와 유일 (3) 선형·다항함수·작은 경우 (4) ℓ_j 는 𝒫_n 의 기저 (5) 마디 다항식과의 관계 (6) 형식적 다항식의 보간과 일치), `divided-differences`의 (1)–(6) ((1) 값으로 쓴 식 (2) 순서와 무관 (3) 점화식 (4) **뉴턴 꼴** (5) 나눈 차로 쓴 오차 (6) 다항함수), `interpolation-error-formula`의 (1)–(8) ((1) 롤 정리의 되풀이 (2) **보간 오차의 식** (3) 나눈 차와 도함수 (4) 상계 (5) 같은 간격의 마디 (6) **꺾은선 보간** (7) 꺾은선 보간의 오차 (8) 연속함수), `hermite-interpolation`의 (1)–(5) ((1) 중복도와 도함수 (2) 중복도로 센 롤 정리 (3)(i) 존재와 유일 (ii) 오차 (4) 이중 마디 (5) 테일러 다항식과 보통 보간은 두 끝의 경우), `strictly-diagonally-dominant-matrix`의 (1)–(4) (F = ℝ 이거나 ℂ. (1) 해의 어림 (2) 가역 (3) **게르슈고린의 정리** (4) 양의 정부호), `natural-cubic-spline`의 (1)–(5) ((1) 이계도함수는 꺾은선 (2) 칸마다의 식과 M_i 의 방정식 (3) 존재와 유일 (4) **최소 곡률 성질** (5) 오차), `interpolation-examples`의 (1)–(5) ((1) ln (2) 사인의 꺾은선 표 (3) 1/x (4) √30 (5) 이중 마디로 √2).

수치해석 입문 2단원(체비쇼프 다항식과 최량 근사)에서 증명되어 번호로 인용하는 것: `chebyshev-polynomials`의 (1)–(5) ((1) Cheb_n(cos θ) = cos nθ (2) 다항함수로서의 성질 (3) 근 (4) 크기와 극값의 자리 (5) 구간 밖에서의 식), `minimality-of-chebyshev-polynomials`의 (1)–(5) ((1) 최고차계수 1 의 고른 노름 ≥ 2^{−(n−1)} (2) [a, b] 로 옮긴 꼴 (3) **체비쇼프 마디**와 보간 오차 (4) 구간 밖의 크기 (5) q(0) = 1 인 다항함수의 최솟값), `best-uniform-approximation`의 (1)–(6) ((1) 최량 근사의 존재 (2) E_n 의 성질 (3) **드라발레푸생의 정리** (4) 대칭 (5) 옮기기 (6) 상수), `alternation-theorem`의 (1)–(4) ((1) **교대 정리** (2) 유일 (3) 끝점 (4) t^{n+1} 의 최량 근사), `bernstein-polynomials`의 (1)–(6) ((1) 무게의 합 (2) 기본 성질 (3) 립시츠이면 L/(2√n) (4) 연속이면 고른 수렴 (5) 볼록이면 위에서 (6) [a, b] 로 옮기기와 E_n 의 어림), `lebesgue-constant`의 (1)–(7) ((1) 작용소 노름 (2) 최량 근사와의 비교, 값의 오차 (3) 옮기기 (4) 같은 간격이면 ≥ 2ⁿ/(4n²) (5) 체비쇼프 마디이면 ≤ 4 + (4/π)(1 + ln(n + 1)) (6) 립시츠 함수의 수렴 (7) 보간이 유계가 아닌 연속함수), `runge-phenomenon`의 (1)–(4) ((1) 오차의 식 (2) 끝 가까이 (3) **룽게 현상** (4) 체비쇼프 마디에서는 수렴), `uniform-approximation-examples`의 (1)–(4) ((1) \|x\| (2) 일차 최량 근사 (3) 두 쪽 어림 (4) 작은 n 의 르베그 상수).

수치해석 입문 3단원(직교다항식과 가우스 구적)에서 증명되어 번호로 인용하는 것: `weight-function`의 (1)–(6) ((1) 수렴과 크기 (2) W > 0 과 양수 (3) **가중 내적** (4) **가중 평균값 정리** (5) 보통 적분 (6) 체비쇼프 가중치), `orthogonal-polynomials`의 (1)–(8) ((1) 존재와 유일 (2) 직교 (3) 𝒫_n 의 기저 (4) 노름이 가장 작다 (5) 가중 최소제곱 S_nf (6) 노름으로의 수렴 (7) 대칭 (8) 체비쇼프 다항식), `three-term-recurrence`의 (1)–(3) ((1) **세 항 점화식** (2) 계수의 성질과 예 (3) p_n(x) = det(xI_n − 𝐉_n)), `roots-of-orthogonal-polynomials`의 (1)–(4) ((1) (a, b) 안의 서로 다른 근 n 개 (2) 이웃한 것은 공통근이 없다 (3) **근의 엇갈림** (4) 근은 𝐉_n 의 고윳값), `legendre-polynomials`의 (1)–(6) ((1) 차수·끝값·홀짝 (2) 직교와 2/(2n + 1) (3) p_n = κ_n⁻¹Leg_n (4) 점화식 (5) 처음 다섯 (6) [a, b] 로 옮기기), `gauss-quadrature`의 (1)–(6) ((1) 𝒫_{2n−1} 에서 정확 (2) 무게는 양수이고 합이 W (3) 정확도의 한계 (4) 유일성 (5) 1/ω_j 의 식 (6) 대칭), `error-of-gauss-quadrature`의 (1)–(6) ((1) **오차**의 식 (2) 다항함수 p 와의 비교 (3) 연속함수에서 **수렴** (4) 가중치 1 의 상수 (5) 체비쇼프 가중치의 상수 (6) 값에 든 오차), `gauss-quadrature-examples`의 (1)–(3) ((1) 가우스–르장드르 구적과 [a, b] (2) n = 1, 2, 3 (3) 체비쇼프 가중치의 무게는 모두 π/n).

수치해석 입문 4단원(수치적분)에서 증명되어 번호로 인용하는 것: `interpolatory-quadrature`의 (1)–(6) ((1) 𝒫_n 에서 정확, 무게는 하나 (2) 대칭인 마디 (3) 닫힌 뉴턴–코츠 공식의 n = 1, …, 4 (4) n = 8 의 음수 무게 (5) 값에 든 오차 (6) 상계), `trapezoidal-and-simpson-rules`의 (1)–(6) ((1) 한 칸의 오차 (2) **N칸의 오차** (3) 세 공식의 관계 (4) 적분가능하면 수렴 (5) 볼록함수 (6) 값에 든 오차), `bernoulli-polynomials`의 (1)–(6) ((1) 차수와 처음 다섯 (2) Ber_n(x + 1) − Ber_n(x) = n x^{n−1} (3) 대칭 (4) Ber_{2k}(x) − Ber_{2k}(0) 의 부호 (5) Ber_{2k}(0) 과 ζ(2k) (6) 거듭제곱의 합), `euler-maclaurin-formula`의 (1)–(4) ((1) **오일러–매클로린 공식** (2) 나머지항의 크기 (3) 처음 두 경우 (4) 정수에서의 값의 합), `trapezoidal-rule-for-periodic-functions`의 (1)–(4) ((1) 2m 번 연속미분가능할 때의 오차 (2) 삼각다항식에서 정확 (3) 번호가 N 의 배수인 푸리에 계수의 합 (4) 등비수열로 줄어드는 계수), `romberg-integration`의 (1)–(5) ((1) **오차** (2) Rom_{j,1} 은 심프슨 공식 (3) 정확한 차수 (4) 열마다 수렴 (5) 다섯 점), `numerical-integration-examples`의 (1)–(4) ((1) π (2) ln 2 (3) √x (4) 필요한 점의 수).

수치해석 입문 5단원(비선형 방정식)에서 증명되어 번호로 인용하는 것: `bisection-and-order-of-convergence`의 (1)–(5) (**이분법**, **적어도 일차로·r차로 수렴한다**. (1) 줄어드는 구간 (2) \|c_n − p\| ≤ (b − a)/2ⁿ (3) 차수의 비교 (4) 이차 부등식의 되풀이 (5) 7t − 4: 적어도 일차로 수렴하지 않는다), `local-convergence-of-fixed-point-iteration`의 (1)–(5) (**반복열이 정의된다**. (1)(i) 유일 (ii) 불변인 집합 (iii) 극한은 고정점 (2) \|g′(p)\| < 1: (ii) 어림 (iii) 비의 극한 (3) 도함수가 0 이면 적어도 m차 (4) \|g′(p)\| > 1 이면 끝내 p 와 같은 열만 (5) \|g′(p)\| = 1 의 두 예), `newton-method`의 (1)–(4) (ν_f. (1) 근과 고정점 (2) f′(p) ≠ 0: (i) J, m, K (ii) 적어도 이차로 수렴 (iii) 비의 극한 (iv) \|t − p\| ≤ \|f(t)\|/m (3) 단조인 수렴 (4) 중복근: (i) 비는 1 − 1/k (ii) k 를 곱한 방법), `secant-method`의 (1)–(3) ((1) 유일성과 극한 (2) 근 가까이: (i) 정의된다 (ii) 두 오차의 곱 (iii) 적어도 일차 (3) C\|x_n − p\| ≤ q^{F_n}), `newton-method-in-rn`의 (1)–(6) ((1) 근과 고정점 (2) 일차 근사의 오차 (3) 근 가까이의 수렴과 반지름 r (4) 두 번 연속미분가능이면 립시츠 (5) 방정식과 변수를 바꾸기 (6) n = 1), `newton-kantorovich-theorem`의 (1)–(4) (가정 (가)(나)(다), 2bL ≤ 1. (1) **뉴턴–칸토로비치 정리** (2) C(x₀, t*) 안의 유일성 (3) 이차함수와 견준 어림 (4) 차수), `root-finding-examples`의 (1)–(4) ((1) **헤론의 방법** (2) 0 과 1 사이를 도는 뉴턴 반복열 (3) 두 변수의 연립방정식 (4) cos p = p).

수치해석 입문 6단원(직접법과 조건수)에서 증명되어 번호로 인용하는 것: `lu-factorization`의 (1)–(7) (**단위 아래삼각행렬**. (1) 삼각행렬의 곱과 역 (2)(i) **전진 대입** (ii) **후진 대입** (3) det A^{[k]} = u_{1,1}⋯u_{k,k} (4) 존재와 유일 (5) 가역행렬의 판정 (6) 치환행렬을 왼쪽에서 곱하기 (7) 행을 바꾼 분해 PA = LU, \|l_{j,k}\| ≤ 1), `cholesky-factorization`의 (1)–(6) ((1) **촐레스키 분해** ⇔ 양의 정부호, 유일 (2) 성분의 식 (3) A = LDLᵀ (4) 크기와 행렬식 (5) 제곱의 합 (6) √A 와 같은 것은 대각행렬일 때), `induced-matrix-norm`의 (1)–(8) ((1) 기본 성질: (iv) 부분곱셈적 (v) \|λ\| ≤ ‖A‖_N (2) 유클리드 노름은 γ_A(**스펙트럼 노름**) (3) 행 합과 열 합 (4) γ_A 의 어림 (5) 좌표를 바꾼 노름 (6) 노름의 비교와 성분마다의 수렴 (7) ‖A‖_N < 1 이면 I − A 는 가역 (8) 복소수로 옮기기), `condition-number`의 (1)–(5) (**상대 오차**·**잔차**. (1) 기본 성질 (2) 특잇값·고윳값으로, (iii) 1 이 되는 때 (iv) cond(AᵀA) = cond(A)² (3) 가역이 아닌 행렬까지의 거리 (4) 오른쪽 변의 상대 오차 (5) 잔차와 오차), `perturbation-of-linear-systems`의 (1)–(4) ((1) 바뀐 행렬의 역 (2) 섭동 정리 (3) y 로 나눈 상대 오차 (4) 후진 오차), `rounding-model`의 (1)–(6) (**정밀도 u 인 반올림 산술**. (1) 오차의 인자 (2) 인자의 곱 (3) 차례로 셈한 합 (4) 차례로 셈한 내적 (5) 유효숫자 t 개의 산술은 정밀도 5·10^{−t} (6) 결합법칙이 깨지는 예), `linear-systems-examples`의 (1)–(3) ((1) 작은 피벗 (2) 3 × 3 힐베르트 행렬 (3) 작은 잔차와 큰 오차).

수치해석 입문 7단원(반복법과 고윳값)에서 증명되어 번호로 인용하는 것: `spectral-radius`의 (1)–(6) ((1) 닮음·전치·스칼라배·거듭제곱 (2) 유도 노름 이하 (3) 삼각행렬 (4) 실행렬: (ii) 대칭이면 γ_A (iii) spr(AᵀA) = γ_A² (5) 0 인 것은 Aⁿ = O 일 때 (6) 작용소의 스펙트럼), `powers-of-a-matrix-and-spectral-radius`의 (1)–(6) ((1) spr(A) + ε 이하인 노름 (2) A^k → O 의 다섯 동치 (3) 유도 노름의 하한 (4) **겔판트 공식** (5) spr < 1 이면 I − A 의 역은 노이만 급수 (6) spr > 1 이면 유계가 아닌 궤도), `splitting-iteration`의 (1)–(5) (**분리**·**반복 행렬**. (1) 고정점과 잔차 (2) 오차 G^k(x₀ − x_*) (3) 수렴 ⇔ spr(G) < 1 (4) 오차의 어림 (5) **리처드슨 방법**: (ii) 0 < α < 2/λ_max (iii) 가장 좋은 α), `jacobi-and-gauss-seidel-methods`의 (1)–(5) ((1) 성분의 식 (2) 강한 대각우세이면 q^k (3) 열에 대한 조건 (4) 삼각행렬 (5) 한쪽만 수렴하는 두 행렬), `successive-over-relaxation`의 (1)–(5) ((1) M + Mᵀ − A 가 양의 정부호이면 ‖G‖_A < 1 (2) 한 걸음의 식 (3) det G_ω = (1 − ω)ⁿ 과 0 < ω < 2 (4) 양의 정부호이면 0 < ω < 2 에서 수렴 (5) 야코비 방법과의 차이), `conjugate-gradient-method`의 (1)–(4) ((1) 잔차의 직교와 방향의 A-직교 (2) x₀ + Kry_k 안의 가장 가까운 점 (3) 끝나는 걸음: n 걸음, 서로 다른 고윳값의 개수 (4) 오차의 감소), `conjugate-gradient-error-bound`의 (1)–(4) (q(A). (1) 다항함수로 쓴 오차 (2) 1/Cheb_k(ξ) 와 2((√c − 1)/(√c + 1))^k (3) 리처드슨 방법과의 비교 (4) 충분한 걸음 수), `power-method`의 (1)–(5) (실대칭행렬. (1) 방향의 수렴 (2) 레일리 몫의 수렴 q^{2k} (3) 출발점의 조건 (4) **역반복** (5) 잔차로 확인하기), `iterative-methods-examples`의 (1)–(4) (**이산 라플라스 행렬**·**삼중대각행렬**. (1) 고윳값 2 − 2cos(jθ) (2) 조건수 (3) 삼중대각이면 spr(G_GS) = spr(G_J)² (4) K_n 에서 줄어드는 비).

수치해석 입문 8단원(미분방정식의 수치해법)에서 증명되어 번호로 인용하는 것: `one-step-method`의 (1)–(5) (**증분함수**·**수치해**·**국소 절단오차**·**적합하다**·**차수가 적어도 p**. (1) 수치해는 정확히 하나 (2) 한 걸음의 오차 hτ (3) 차수의 비교 (4) 스칼라 방정식 (5) 해의 매끄러움), `convergence-of-one-step-methods`의 (1)–(6) ((1) 𝗀_L 의 성질 (2) **이산 그론월 부등식** (3) 걸음마다 오차가 섞일 때 (4) 두 수치해의 차 (5) **수렴한다**: (i) 어림 (ii) 적합하면 수렴 (iii) 차수 p 이면 C h_N^p (6) 걸음을 줄이는 것의 한계), `euler-methods`의 (1)–(6) ((1) 도함수의 어림을 적분하기 (2) 오일러 방법의 오차 (3) 두 번 미분가능 없이 수렴 (4) Y = y + cH(Y) 의 해 (5) 후진 오일러 방법의 오차 (6) 상수계수 선형), `runge-kutta-methods`의 (1)–(5) (**중점 방법**·**호인 방법**·**고전적 4단 룽게–쿠타 방법**. (1) 립시츠 상수 (2) 세 방법의 상수 (3) 선형 방정식에서 R(hB) (4) 중점·호인의 차수 2 (5) 4단 방법의 두 경우의 차수 4), `absolute-stability-region`의 (1)–(6) (**사다리꼴 방법**, AS(R). (1) 사다리꼴 방법의 오차 (2) 선형 방정식의 한 걸음 (3) 고윳값으로 하는 판정 (4) z′ = λz (5) 세 방법의 영역 (6) 실수축과 허수축), `a-stability`의 (1)–(5) ((1) 방정식으로 쓴 A-안정 (2) 양함수 룽게–쿠타 방법은 아니고 후진 오일러와 사다리꼴 방법은 맞다 (3) 대칭행렬에서 h < σ/K (4) 노름이 커지지 않는 조건 (5) 음의 실수축에서의 R), `explicit-scheme-for-the-heat-equation`의 (1)–(5) (**격자비**·**가장자리 값**. (1) 차분 몫의 오차 (2) **이산 최대 원리** r ≤ ½ (3) 오차 (4) 사인함수에서 시작할 때 (5) r > ½ 이면 커지는 예), `implicit-scheme-for-the-heat-equation`의 (1)–(6) ((1) 값은 정확히 하나 (2) r 에 조건이 없는 이산 최대 원리 (3) 오차 (4) 사인함수 (5) 자리만 격자로 바꾼 방정식의 오일러·후진 오일러 방법 (6) **크랭크–니컬슨 차분법**).
