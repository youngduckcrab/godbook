# 측도론적 확률론 (`measure-theoretic-probability`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`. 측도공간과 적분은 '르베그 적분과 측도론'(`lebesgue-integration.md`), 집합대수는 '에르고딕 이론 입문'(`ergodic-theory-intro.md`)의 것을 잇는다.

## 강의 전체에서 지킨 것

- 측도론적 확률론(대학원, 8개 단원 60개 항목. 분야는 probability 이고 `pi-lambda-theorem`, `approximation-by-a-generating-algebra`, `density-on-a-finite-subalgebra`, `density-of-a-dominated-measure`, `energy-criterion-for-a-density`, `radon-nikodym-theorem`, `product-measure`, `tonelli-fubini-theorem`, `caratheodory-measurable-sets`, `measure-extension-theorem` 은 measure-theory). **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택과 의존 선택 포함)를 쓰지 않았다.**
- **확률공간은 P(Ω) = 1 인 측도공간**이다(`probability-space`). 이산 확률공간 (Ω, m) 은 𝓕 = 𝒫(Ω) 인 경우이고 기댓값·분산·독립·누적분포함수의 뜻이 같다(`probability-space` (2), `independence-of-sigma-algebras` (7), `law-of-a-random-variable` (3)(iv)). 집합대수 확률공간은 이 뜻의 확률공간이 아니다.
- **조건부 기댓값은 "판"으로만 말한다.** 진술은 "Y 가 X 의 𝒢-판이면", "판의 열 (Y_n) 이 주어지면" 꼴이다. 판이 **있다**고 쓸 수 있는 것은 (가) 𝒢 가 사건의 열로 생성될 때(`conditional-expectation-given-a-sigma-algebra` (4). 가산 분할은 (3), 확률변수의 열이 생성한 것은 `conditional-expectation-given-a-random-variable` (1)), (나) 𝒢 를 정렬할 수 있을 때((5)), (다) 수렴 정리의 극한으로 나올 때이다. "조건부 기댓값은 늘 있다/없을 수 있다"를 쓰지 않는다. n 마다 판을 고르는 일은 정해진 판 𝔼_C(X) 로 한다((4)(ii)).
- **라돈–니코딤 정리와 르베그 분해도 존재에 조건이 있다.** 𝓕 가 열로 생성되거나(`radon-nikodym-theorem` (1)) 밀도가 있거나 정렬할 수 있을 때((5))이다. 그 밖에는 "분해가 주어져 있으면"으로 쓴다.
- **가정 (L)**(`measure-extension-theorem`): 𝓑([0, 1)) 위의 측도로서 [a, b) 에 b − a 를 주는 것이 있다. 곧 르베그 측도가 있다는 가정이고 **받아들이는 사실이 아니다.** 쓰는 정리는 진술에 "(L)이 성립하면"을 적는다. ℝ 을 정렬할 수 있으면 성립한다((4)(ii)). "이 강의는 (L)을 증명하지 않는다"고만 쓴다. 이것을 쓰는 것: `coin-tosses-and-uniform-measure` (3)(4), `independent-sequences-with-given-laws` (2)(3)(4)(ii), `regular-conditional-distribution-function` (6), `kolmogorov-extension-theorem` (3)(4), `kakutani-product-martingale-theorem` (4)의 마지막 문장, `de-finetti-theorem` (5).
- 따라서 **분포를 미리 정한 독립인 무한열, 정규분포를 따르는 확률변수, [0, 1) 에서 고른 확률변수가 있다고 그냥 쓰지 않는다.** 가정 없이 있는 것은 이산 확률공간 위의 예(`convergence-of-random-series` (6)의 독립인 사건열 등)와 유한 개의 분포를 묶는 것(`independence-and-product-measures` (4). 분포가 측도로 주어졌을 때)이다. 극한 정리는 "(X_n) 이 독립이면" 꼴이라 (L)이 필요 없다.
- **정규분포는 분포함수 Φ 로 말한다.** 분포의 수렴은 분포함수의 말이고, 평균은 I_F(f) 로 잰다. F 를 분포함수로 갖는 확률변수가 있는지를 묻지 않는다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 확률공간, 사건 위의 적분 | $(\Omega, \mathcal{F}, P)$, $\mathbb{E}(X; A)$ | `probability-space`. 𝔼(X; A) = 𝔼(Xχ_A). 여러 공간이면 (Ω_n, 𝓕_n, P_n), 𝔼_n |
| 생성한 λ-계 | $\lambda(\mathcal{C})$ | `pi-lambda-theorem`. 그 항목에서만. (L)의 측도 λ 와 다르다 |
| 분포 | $P_T$, $P_X$, $P_{\vec{X}}$ | `law-of-a-random-variable`. 𝓢 나 𝓑(ℝᵈ) 위의 측도. 이산 확률의 m_X 는 값마다의 확률이다 |
| ℝᵈ 의 보렐 집합, 왼쪽 아래 구석 | $\mathscr{B}(\mathbb{R}^d)$, $R_c$ | 같은 항목. R_c = {x : 모든 i 에서 x_i ≤ c_i} 는 π-계를 이룬다((5)(i)) |
| 분포함수 | $F$, $F_X$, $F(x-)$ | 오른쪽 연속이고 inf 0, sup 1 인 단조함수. F(x−) 는 왼쪽 상한(`distribution-function-and-stieltjes-mean`). `glivenko-cantelli-almost-surely` 는 같은 것을 F⁻(x) 로 쓴다 |
| 생성한 σ-대수 | $\sigma(X)$, $\sigma(X_i : i \in J)$ | `independence-of-sigma-algebras`. **{X_i ≤ c} 꼴의 사건이 생성한 것**으로 정한다 |
| 꼬리 σ-대수 | $\mathcal{T}_n$, $\mathcal{T}$ | `kolmogorov-zero-one-law`. 𝓣_n 은 n 번째부터의 것 |
| Lᵖ | $\mathcal{L}^p(P)$, $\lVert X \rVert_p$ | `lp-seminorm-on-a-probability-space`. **함수의 집합**이고 동치류가 아니다. 1 ≤ p < ∞ 인 실수. r > 0 에서 0^r = 0. ℓ^p(I), 몫공간 L² 과 다르다 |
| 유한열에 대한 밀도, 에너지 | $\nu \le P$, $A_F(\omega)$, $h_F$, $e(F)$ | `density-on-a-finite-subalgebra`. F 는 사건의 유한열(분포함수가 아니다). ν ≤ P 는 모든 사건에서의 부등식 |
| 절대연속, 르베그 분해 | $\nu \ll \mu$, $(f, N)$ | `radon-nikodym-theorem`. 분해는 **쌍** (f, N) |
| 조건부 기댓값 | $\mathbb{E}(X \mid \mathcal{G}) = Y$, $P(E \mid \mathcal{G}) = Y$ | "거의 확실히"와 함께, **판 Y 가 주어졌을 때에만** 쓴다. 조건은 (CE1), (CE2) |
| 정해진 판 | $\mathbb{E}_C(X)$ | 같은 항목 (4). C = (C_k) 는 𝒢 를 생성하는 사건의 열. 이산 확률의 𝔼(X ∣ F)(수)와 다르다 |
| 여과, 변환 | $(\mathcal{F}_n)_{n \ge 0}$, $(H \cdot M)_n$ | `filtration-and-martingale`, `martingale-transform`. H_k 는 𝓕_{k−1}-가측(**예측가능**), k ≥ 1 |
| 멈춤 시각 | $\tau$, $\mathcal{F}_\tau$, $X_\tau$, $\widehat{M}_\tau$ | `stopping-time-sigma-algebra`. 𝓕_τ 는 **𝓕 의 원소** 가운데 A ∩ {τ = n} ∈ 𝓕_n 인 것(𝓕_∞ 가 아니다). τ = ∞ 에서 X_τ = 0, M̂_τ = M_∞(`uniformly-integrable-martingales`) |
| 두브 분해, 이차변동 | $X_n = M_n + A_n$, $\langle M \rangle_n$ | `doob-decomposition`. ⟨M⟩_n 은 판의 열 (V_k) 의 합이고 **내적이 아니다** |
| 극한 | $M_\infty$, $\mathcal{F}_\infty$, $\mathcal{G}_\infty$ | `almost-sure-martingale-convergence`. 수렴하지 않는 점에서 **0**. 𝓕_∞ 는 합집합이 생성한 것, 역방향의 𝒢_∞ 는 교집합(`backward-martingale-convergence`) |
| 분포함수에 대한 평균 | $I_F(f)$ | `distribution-function-and-stieltjes-mean`. f 는 유계 연속. 복소수값은 `characteristic-function-of-a-distribution` |
| 특성함수 | $\varphi_F$, $\varphi_X$ | φ_F(t) = I_F(exp(itx)). 표준정규 밀도 φ 와 글자가 같아 첨자를 꼭 붙인다 |
| 사인 적분 | $\operatorname{Si}(x)$ | `inversion-formula-for-characteristic-functions`. 로그적분 Li 와 다르다 |
| 삼각배열 | $(X_{n,k})$, $r_n$, $L_n(\varepsilon)$, $m_n$, $W_n$ | `lindeberg-feller-theorem`. 길이가 r_n 이고 m_n 은 분산의 최댓값 |
| 곱 σ-대수, 곱측도 | $\mathcal{M} \otimes \mathcal{N}$, $\mu \times \nu$, $D_x$, $D^y$ | `product-measure`. 집합대수의 ⊗ 는 직사각형의 유한 합집합이다. **두 σ-대수 사이에서는 늘 곱 σ-대수**. 관계는 (6) |
| 외측도, 가측집합 | $\mu^*$, $\mathcal{M}(\mu^*)$, $P_0^*$ | `caratheodory-measurable-sets`, `measure-extension-theorem`. 조건 (OM1)–(OM4). P₀\* 는 가정 없이는 (OM1)(OM2)(OM4)만 안다 |
| 르베그 측도 | $\lambda$, $\lambda_{\mathbb{R}}$ | (L)이 성립할 때만. `measure-extension-theorem` (4), `coin-tosses-and-uniform-measure` (3)(d) |
| 왼쪽 역함수 | $q_F$, $Q_F(s, u)$ | `independent-sequences-with-given-laws`, 족의 것은 `regular-conditional-distribution-function` |
| 분포함수의 표 | $t : \mathbb{Q} \to \mathbb{R}$, $H_t$ | `regular-conditional-distribution-function`. H_t 는 t 가 어떤 함수이든 분포함수 |
| 실수열의 공간 | $\mathbb{R}^{\mathbb{N}}$, $[B]_n$, $\mathcal{A}_\infty$, $\mathcal{B}_\infty$ | `kolmogorov-extension-theorem`. 낱말의 기둥집합 [u] 와 괄호가 같다 |
| 우도비 | $(Z_n)$, $Z_\infty$, $N$ | `likelihood-ratio-martingale`. N = {sup Z_n = ∞} |
| 곱 마팅게일 | $a_n = \mathbb{E}(\sqrt{X_n})$, $\pi_n$, $\pi$ | `kakutani-product-martingale-theorem`. 여기의 π 는 원주율이 아니고, a_n 은 아래 줄의 a_n 이 아니다 |
| 대칭집합, 교환가능 σ-대수 | $\mathcal{S}_n$, $\mathcal{S}_\infty$, $\mathcal{E}_n$, $\mathcal{E}_\infty$ | `hewitt-savage-zero-one-law`. 𝓢 는 ℝ^ℕ 의, 𝓔 는 Ω 의 σ-대수. 𝓔 는 {(X_i) ∈ E} 꼴이 **생성한** 것 |
| 평균의 극한, 극한 분포함수 | $A_n^f$, $V_f$, $F_\infty(\omega, x)$ | `exchangeable-strong-law`, `de-finetti-theorem` |
| 반복로그의 경계 | $L(n)$, $a_n = \sqrt{2nL(n)}$ | `upper-bound-in-the-iterated-logarithm`. L(1) = 1, L(n) = max{1, ln(ln n)}. 정보이론의 이진로그가 아니다 |

## 용어

- **π-계**는 공집합족도 된다. **λ-계**의 조건은 (λ1)–(λ3)이고 (λ3)은 서로소인 열의 합집합이다(`pi-lambda-theorem`).
- **확률변수**는 실숫값만이다. 값이 다른 가측공간에 있으면 "가측함수 T"라 하고 독립은 `independence-and-product-measures` 에서 따로 정한다.
- **거의 확실히**는 P-거의 어디서나이다. 성립하는 점 전체가 사건이라는 뜻이 아니다((1)(ii)).
- **쌍마다 독립**과 **독립**을 구별한다. 에테마디의 강법칙과 글리벤코–칸텔리는 쌍마다 독립이면 된다. 사건 여러 개의 독립은 여집합까지 넣은 뜻이다(`independence-of-sigma-algebras` (4)).
- **σ(X) 의 원소**: {X ∈ B} ∈ σ(X) 는 (6)(i)에 있다. "σ(X) 의 원소는 모두 {X ∈ B} 꼴이다", "σ(X)-가측이면 g(X) **이다**"는 진술에 없다. 있는 것은 거의 확실히 Y = g(X) 이다(`conditional-expectation-given-a-random-variable` (3)).
- **마팅게일**은 적분의 등식 (M1)–(M3)으로 정한다. 판과의 관계는 `filtration-and-martingale` (1)(i). **하방**이 submartingale(기댓값이 늘어난다), **상방**이 supermartingale 이다.
- **고르게 적분가능하다**는 𝓛¹(P) 의 부분집합의 성질이다(`uniform-integrability`). 적분가능성의 고른 꼴이고 고른 수렴과 다르다.
- **역방향 마팅게일**(`backward-martingale-convergence`)은 번호가 커질수록 𝒢_n 이 작아지는 것이다.
- **분포함수**는 어느 확률변수의 것이라는 뜻이 아니다. 이산 확률공간의 **누적분포함수**는 F_X 와 같은 함수이고, 중심극한정리 강의의 "연속인 누적분포함수"는 여기의 연속인 분포함수이다.
- **약하게 수렴한다**는 분포함수의 열, **분포수렴한다**는 확률변수의 열의 말이다(`weak-convergence-of-distribution-functions`). **꼬리가 고르게 작다**(tight)는 `helly-selection-theorem`.
- **σ-유한**은 증가하는 열로 정하고 판정은 `product-measure` (1). `radon-nikodym-theorem` (6)은 서로소인 열로 적는다.
- **공정한 동전의 열**, **[0, 1) 에서 고르다**는 `coin-tosses-and-uniform-measure`. 고르다는 P(U < x) = x 로 정한다.
- **조건부 분포함수**(`regular-conditional-distribution-function`)는 모든 ω 에서 분포함수이고 x 마다 판이다. **분포함수의 가측인 족**은 조건부가 아니어도 쓴다. "핵"이라 부르지 않는다.
- **일관된 분포의 열**과 **조건 (C)**(조건부 분포함수를 차례로 준 것)는 `kolmogorov-extension-theorem`.
- **서로 특이하다**(`likelihood-ratio-martingale`)는 부분 σ-대수 𝒢 를 밝혀 쓴다.
- **유한 치환**은 ℕ 의 전단사로 유한 개만 옮기는 것, **n 까지의 치환**은 n 뒤를 옮기지 않는 것이다. **교환가능**은 `exchangeable-strong-law`.

### 다른 강의와 겹치는 이름

- **특성함수**: 분포의 φ_F. 계산 가능성의 χ_R·χ_A 는 집합의 것이고(여기서는 **지시함수**라 한다), 협조 게임의 w 도 책에서 특성함수라 한다. 군의 지표, 겔판트의 곱셈적 범함수와도 다르다.
- **약한 수렴**: 힐베르트 공간·노름공간의 약한 수렴, 약*수렴(`functional-analysis.md`), 약해·약한 도함수와 다른 말이다. 둘을 잇는 진술은 없다.
- **헬리**: 헬리의 **선택 정리**(`helly-selection-theorem`), 볼록집합의 헬리의 정리(`helly-theorem`), 범함수의 헬리의 보조정리(`helly-lemma-for-functionals`)는 서로 다르다.
- **절대연속**은 측도 사이의 말이다. 변분법 입문이 "쓰지 않는다"고 한 것은 구간 위의 **함수**의 절대연속이고 이 사이트에 없다.
- **분포의 수렴**: 연속인 극한으로의 것은 중심극한정리 `convergence-in-distribution`, 일반의 것은 여기. (1)(ii)에서 일치한다. 연속성 정리·린데베르그도 이산 꼴이 그 강의에 따로 있다.
- **큰 수의 강법칙** 셋: 무한 열의 집합대수 위의 `strong-law-of-large-numbers`(에르고딕), 분산의 합을 쓰는 `strong-law-with-summable-variances`, 평균만 쓰는 `etemadi-strong-law`. 교환가능한 것은 `exchangeable-strong-law`.
- **콜모고로프의 최대 부등식**은 독립인 합의 `convergence-of-random-series` (1)이다. 별칭이 "콜모고로프의 부등식"인 `doob-maximal-inequality` 는 유한 시각의 마팅게일의 것이고 다른 진술이다. 여과에 대한 최대 부등식은 `optional-sampling-theorem` (5).
- **두브 분해의 부호**: 여기는 X = M **+** A. 수리금융 `finite-supermartingale` 은 U = M **−** A 이고 유한 시각·이산 확률공간이다.
- **마팅게일의 여러 판**: 유한 시각 `finite-martingale`, 경로 공간 `martingale-on-a-path-space`, 여과 `filtration-and-martingale`. 가산 상태의 열이 정하는 여과와의 연결은 (5). 선택적 멈춤 정리(`optional-stopping-theorem`)의 일반 꼴이 임의 표본 정리이다.
- **비탈리의 정리**(`uniform-integrability` (4))는 정칙함수의 비탈리 수렴 정리(`vitali-convergence-theorem`)와 다르다.
- **가쿠타니의 정리**(`kakutani-product-martingale-theorem`), 함수해석의 **마르코프–가쿠타니** 고정점 정리, 집합값 함수의 카쿠타니 고정점 정리(없다)는 서로 다르다.
- **우도비**: 통계의 LR(x) 는 고른 밀도의 비, Λ 는 우도비 통계량이다. 여기의 Z_n 은 𝓕_n 위의 밀도이다.
- **경험분포함수**는 수리통계학 입문의 F̂_n 과 같은 식이다. 그 강의의 것은 확률로 수렴하고(`glivenko-cantelli-theorem`) 여기는 거의 확실히 수렴한다.
- **(M1)–(M3)**: 여기서는 마팅게일의 조건이다. 측도의 조건 (M1)(M2)는 르베그 적분과 측도론 `measure` 의 것이다. 항목을 밝혀 인용한다.
- **에너지 e(F)** 는 전기회로망·위상·변분의 에너지와, **원자** A_F(ω) 는 부분순서집합의 원자와, **여과**는 지속성 가군의 여과와, **𝓣** 는 위상과 다르다.
- **외측도**(outer measure)와 **상측도** f_*μ(image measure)를 섞지 않는다. 확률에서는 상측도가 곧 분포 P_T 이다. 에르고딕 `factor-map-and-entropy` 의 μ\* 는 여기의 P₀\* 와 같은 수이다.
- **곱확률**: 이산의 곱 확률공간(`product-probability-space`), 집합대수의 곱확률(에르고딕), 곱측도(여기)가 있다. 집합대수의 것과는 `product-measure` (6)에서 맞는다.

## 증명되어 번호로 인용하는 것

[판]은 판이 주어져 있다는 가정, [L]은 가정 (L)을 쓴다는 뜻이다.

1단원(확률공간과 독립): `probability-space`의 (1)–(5) ((2) 이산 확률공간 (3) 수렴하는 점 전체는 사건 (4) (i) 거의 확실하면 확률수렴 (ii) 부분수열 (iii) 부분수열 판정 (5) 분산과 체비쇼프), `pi-lambda-theorem`의 (1)–(4) ((2) **π-λ 정리** (3) 유한 측도의 유일성, 전체의 측도가 같아야 한다 (4) 유한한 집합으로 덮을 때), `law-of-a-random-variable`의 (1)–(5) ((2) 변수 바꾸기 (3) 분포함수 (4) 분포가 같다 ⇔ F_X = F_Y ⇔ 유계 연속함수의 기댓값 (5) 여러 변수), `independence-of-sigma-algebras`의 (1)–(7) ((2) π-계에서 확인 (3) 확률변수의 판정 (5) 묶기 (6)(iii) 묶음의 함수), `expectation-of-independent-products`의 (1)–(5) ((4) 합의 분산), `second-borel-cantelli-lemma`의 (1)–(4) (**쌍마다 독립이면 된다**. 첫째 보조정리는 `borel-cantelli-lemma`), `approximation-by-a-generating-algebra`의 (1)–(4) ((2) 집합 (3) 적분가능한 함수 (4) 커지는 σ-대수의 열), `kolmogorov-zero-one-law`의 (1)–(4), `lp-seminorm-on-a-probability-space`의 (1)–(5) ((1) 횔더 (2) 민코프스키 (3) p 에 관한 단조 (4) 완비 (5) 코시–슈바르츠).

2단원(조건부 기댓값): `density-on-a-finite-subalgebra`의 (1)–(5) ((3) 피타고라스 꼴 (4) 에너지의 증가), `density-of-a-dominated-measure`의 (1)–(4) ((1) 열로 생성된 𝒢 위의 밀도, 모든 점에서 0 ≤ h ≤ 1 (4) 한꺼번에 정하기), `energy-criterion-for-a-density`의 (1)–(4) ((1) 밀도가 있다 ⇔ 에너지의 상한에 다가가는 열이 있다 (4) 정렬할 수 있을 때), `radon-nikodym-theorem`의 (1)–(6) ((1) 르베그 분해, 열로 생성된 𝓕 (2) 유일성 (3) 동치, (d) 는 ε–δ (4) 밀도로 적분하기 (5) 정렬할 수 있을 때 (6) σ-유한), `conditional-expectation-given-a-sigma-algebra`의 (1)–(6) ((1) 유일성 (2) π-계에서 확인 (3) 가산 분할 (4) 정해진 판 (5) 정렬 (6) 이산의 𝔼(X ∣ Y) 는 판이다), `properties-of-conditional-expectation`의 (1)–(7) ([판]. (2) 단조와 크기 (4) 아는 것 꺼내기 (5) 탑 성질 (6) 독립 (7) 국소성), `conditional-convergence-theorems`의 (1)–(5) ([판의 열]. (1) L¹, **극한의 판의 존재까지** (2) 지배 (3) 단조 (4) 파투 (5) 급수), `conditional-jensen-inequality`의 (1)–(5) ((2) 적분 꼴 (3) 점마다의 꼴 (4) Lᵖ 수축 (5) 제곱 오차), `conditional-expectation-given-a-random-variable`의 (1)–(5) ((1) σ(X_i : i ∈ J) 를 생성하는 열 (2) g 를 분포 쪽에서 만든다 (3) Y = g(X) (5) 가장 좋은 예측).

3단원(마팅게일과 멈춤 시각): `filtration-and-martingale`의 (1)–(5) ((2) 볼록함수 (3) 증분의 직교 (4) 독립인 합과 곱 (5) 가산 상태의 열), `martingale-transform`의 (1)–(4) ((2) 공평함은 지켜진다 (3) 거꾸로 (4) 제곱의 기댓값), `stopping-time-sigma-algebra`의 (1)–(4) ((1)(iii) 처음 드는 시각 (2) 𝓕_τ (4) 판 이어 붙이기), `optional-sampling-theorem`의 (1)–(6) ((1) 멈춘 과정 (2) **유계인 멈춤 시각** (4) 0 이상인 상방 마팅게일 (5) 최댓값의 부등식 (6) 유계가 아닌 멈춤 시각), `doob-decomposition`의 (1)–(6) ([판]. (2) 유일성 (3) 종류의 판정 (4) 판의 열을 얻는 법 (5) 이차변동 (6) 멈추기), `doob-lp-inequality`의 (1)–(4) (p > 1. 상수 p/(p − 1)).

4단원(마팅게일의 수렴): `uniform-integrability`의 (1)–(4) ((1) 작은 사건으로 판정 (2) 충분조건 (3) 한 확률변수의 판 전체 (4) 비탈리), `almost-sure-martingale-convergence`의 (1)–(4) ((1) 상향 교차 (2) 하방 마팅게일, 𝔼(M_n⁺) 이 유계 (3) 0 이상인 상방 마팅게일 (4) L² 유계), `uniformly-integrable-martingales`의 (1)–(4) ((1) 세 조건 (3) 아무 멈춤 시각에서, M̂_τ (4) Lᵖ, p > 1), `levy-upward-theorem`의 (1)–(5) ([판의 열]. (1) **𝓕_∞-판의 존재까지** (4) 사건의 열로 만든 비가 𝔼_C(X) 로 (5) 함께 움직일 때), `martingales-with-bounded-increments`의 (1)–(3) ((2) 조건부 보렐–칸텔리 (3) 이차변동과 수렴), `backward-martingale-convergence`의 (1)–(3).

5단원(독립인 항의 급수와 강법칙): `convergence-of-random-series`의 (1)–(6) ((1) 콜모고로프의 최대 부등식 (2) 에테마디의 최대 부등식 (3) 분산의 합 (4) 잘라 낸 항 (5) 확률수렴이면 거의 확실히 수렴 (6) 이산 확률공간 위의 독립인 사건열), `strong-law-with-summable-variances`의 (1)–(4) ((2) 크로네커 보조정리 (3) 콜모고로프의 강법칙), `etemadi-strong-law`의 (1)–(4) ((1) 꼬리 확률의 합 (2) 쌍마다 독립·같은 분포·적분가능 (3) L¹), `strong-law-without-a-mean`의 (1)–(3), `glivenko-cantelli-almost-surely`의 (1)–(3) (F 의 연속을 가정하지 않는다).

6단원(분포의 수렴과 특성함수): `distribution-function-and-stieltjes-mean`의 (1)–(5) ((1)(ii) **분포함수의 불연속점은 가산** (5) I_F(f) = 𝔼(f(X))), `weak-convergence-of-distribution-functions`의 (1)–(7) ((2) 평균으로 쓴 판정 (3) 극한이 연속이면 고른 수렴 (5) 확률수렴 (6) 슬러츠키 꼴 (7) 연속함수), `helly-selection-theorem`의 (1)–(3) ((1) 첨자열이 (F_n) 으로 정해진다 (2) 꼬리가 고르게 작을 때), `characteristic-function-of-a-distribution`의 (1)–(6) ((2) 복소수의 어림 (3) 기본 성질, (iv) 독립인 합의 특성함수는 곱 (4) 적률과 미분 (5) φ_Φ(t) = exp(−t²/2) (6) 먼 곳의 무게), `inversion-formula-for-characteristic-functions`의 (1)–(4) ((1) Si(x) → π/2 (2) 반전 공식, 연속점에서 (3) 유일성 (4) 밀도), `levy-continuity-theorem`의 (1)–(3), `central-limit-theorem-on-a-probability-space`의 (1)–(5) (n 마다 공간이 달라도 된다. (4) 분산 0 (5) 확률수렴하지 않는다), `lindeberg-feller-theorem`의 (1)–(4) ((3) **필요충분** (4) 표준화하지 않은 배열), `three-series-theorem`의 (1)–(3).

7단원(측도의 구성): `product-measure`의 (1)–(6) (곱측도는 σ-유한일 때. (2) 자른 면 (4) 곱측도와 유일성 (5) 유클리드 공간의 보렐 σ-대수), `tonelli-fubini-theorem`의 (1)–(4) ((1) 토넬리 (2) 푸비니, (ii) 예외는 N 에서 0 으로 (3) 이중급수 (4) 꼬리 공식), `independence-and-product-measures`의 (1)–(4) ((1) 독립 ⇔ 결합분포가 곱측도 (2) 독립인 쪽을 먼저 적분 (3) 합의 분포함수 (4) 유한 개의 분포를 묶기), `caratheodory-measurable-sets`의 (1)–(2), `measure-extension-theorem`의 (1)–(4) ((1)(ii) 많아야 하나 (2) 𝒜^ℕ 에 선택함수가 있으면 확장된다 (3) ℝ 을 정렬할 수 있으면 가산인 집합대수에서 (4) (L)), `coin-tosses-and-uniform-measure`의 (1)–(4) ((3) (L)과 같은 말 다섯 (4) 계단함수로 만든 르베그 적분과 일치 [L]), `independent-sequences-with-given-laws`의 (1)–(4) ((1) q_F(u) ≤ x ⇔ u ≤ F(x) (3) 독립인 열 [L] (4)(ii) 거의 확실한 수렴으로 [L]), `regular-conditional-distribution-function`의 (1)–(6) ((2) 존재 (3) 유일성 (5) 고른 확률변수를 넣기 (6) 측도로 [L]), `kolmogorov-extension-theorem`의 (1)–(4) ((3) [L] (4) (L)과 같은 말).

8단원(응용): `likelihood-ratio-martingale`의 (1)–(5) ((2) 극한이 주는 르베그 분해 (3) 절대연속 (4) 서로 특이 (5) 사건의 열), `kakutani-product-martingale-theorem`의 (1)–(4) ((2) 여섯 조건의 동치 (3) 두 확률 (4) 치우친 동전), `hewitt-savage-zero-one-law`의 (1)–(5) ((2) 꼬리 사건과의 관계 (3) 0–1 법칙 (5) 독립이고 분포가 같은 합의 네 경우), `exchangeable-strong-law`의 (1)–(5) ((2) A_n^f 는 𝓔_n-판 (3) 강법칙), `de-finetti-theorem`의 (1)–(5) ((2) 분포함수의 꼴 (3) 0 과 1 의 열 (4) 역 (5) 측도의 꼴 [L]), `upper-bound-in-the-iterated-logarithm`의 (1)–(5) ((2) 지수 부등식), `law-of-the-iterated-logarithm`의 (1)–(4) ((2) 상극한 1, 하극한 −1 (3) 일반의 평균과 분산, 분산 0 도).

## 다루지 않은 것과 조심할 것

- **없는 것**: (L)의 증명(르베그 측도의 존재), 임의의 σ-대수에 대한 조건부 기댓값의 무조건적 존재, ℝᵈ 의 여러 변수 특성함수와 다차원 중심극한정리, 폴란드 공간의 조건부 분포, 비가산인 지표의 확장 정리, 연속시간 과정과 브라운 운동, 부호 있는 측도와 한 분해, 리스–마르코프 정리, 𝓛^∞(P), 안정분포와 무한분해가능분포.
- **푸비니를 쓸 때** 곱 σ-대수에 대한 가측성과 σ-유한을 먼저 본다. 연속함수는 `product-measure` (5)와 `law-of-a-random-variable` (5)(iii)으로 확인한다.
- **리만 적분과 𝔼 를 잇는 것**은 꼬리 공식(`tonelli-fubini-theorem` (4))과 [L] 의 `coin-tosses-and-uniform-measure` (4)뿐이다.
- `levy-upward-theorem` (1)과 `conditional-convergence-theorems` (1)은 판의 열이 **주어져 있을 때** 극한의 판이 있다는 것이다. n 마다 판이 있다는 것만으로 열을 만들지 않는다.
