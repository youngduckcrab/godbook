# 표기와 약속: 학습이론 입문

강의 `learning-theory-intro` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다. 글자를 새로 정할 때는 이 폴더 전체를 검색해 겹침을 확인한다.

## 강의 전체에서 지킨 것

- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 이진 나무와 학습기는 식과 "번호가 가장 작은 것", 정해 둔 동점 규칙으로 만들고, 재생핵 힐베르트 공간의 존재에는 이 사이트의 내적공간의 완비화를 쓴다.
- **자료분포는 가산집합 위의 확률 질량 함수이다.** 입력의 집합 X 와 라벨의 집합 Y 는 가산이 아니어도 되지만 확률은 가산인 표본공간 T ⊆ Z = X × Y 에만 놓인다. "모든 자료분포"는 늘 이 뜻이고 연속분포에 대한 정리는 없다. 표본의 집합마다 확률이 있으므로 무한한 가설류에 걸친 상한을 그대로 쓴다.
- **학습 규칙의 값은 가설의 집합이다**(`learning-rule-and-pac-learnability`). 𝒜(s) 는 공집합이 아닌 가설의 집합이고, 규칙에 관한 진술은 𝒜(s) 의 **모든** 가설에 관한 진술이며 risk_μ(𝒜(s)) 는 상한이다. 가설이 하나뿐이면 **한 값 규칙**이라 한다. 경험위험 최소화 ERM_ℋ(s) 도 집합이다. 안정성과 편향–분산의 항목(`uniform-stability`, `bias-variance-decomposition`)의 𝒜 는 표본마다 값 하나를 주는 함수이다.
- **라벨은 {0, 1} 과 {−1, 1} 을 함께 쓴다.** VC 차원·균등수렴·온라인 분류·하한은 {0, 1}, 라데마허 복잡도로 쓴 0–1 손실·선형 분류기·부스팅은 {−1, 1} 이다. 옮기는 것은 `supervised-learning-problem` (3), `empirical-risk-minimization` (6), `learning-rule-and-pac-learnability` (5)이고, 가설류 쪽은 `shattering-and-growth-function` 의 ℬ^{01} 이다. 항목을 인용할 때 그 항목의 라벨을 먼저 본다.
- **"확률 1 − δ 이상으로 모든 h 에서"** 는 모든 h 에서 부등식이 성립하는 표본 s 의 확률이 1 − δ 이상이라는 뜻이다(h 마다 따로가 아니다). 표본에 관한 조건을 괄호에 적은 P_{μⁿ}(…) 는 그 조건을 만족하는 s 전체의 확률이다.
- 상수를 밝힌 부등식만 진술하고 O 기호를 쓰지 않는다. log₂ t = ln t/ln 2 로 풀어 적는다.
- 다루지 않은 것: 연속인 자료분포, 덮개수와 연쇄 논법, 실숫값 함수류의 차원, PAC–베이즈 한계, 라벨이 여럿인 학습의 이론, 신경망, 적대적 밴딧, 불가지론적 온라인 학습, 로그 인자가 없는 VC 한계, 표본 압축 추측. 도구로서의 목록은 `missing-tools.md` 의 "학습이론 입문" 줄.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 입력, 라벨, 자료점 | $X$, $Y$, $Z = X \times Y$ | 1단원. `supervised-learning-problem`. 마지막 단원의 `ridge-risk-with-fixed-design` 만 수리통계학의 선형모형 (Y, A, β, σ) 을 쓰므로 거기서 Y 는 관측이다 |
| 자료분포 | $(T, \mu)$, $\mu$ | 같은 항목. T 밖에서는 μ(z) = 0 으로 쓴다. **T 는 표본공간**이고 온라인 학습·부스팅·밴딧에서는 횟수이다 |
| 자료분포의 확률과 기댓값 | $P_\mu(B)$, $\mathbb{E}_\mu(g)$, $P_{\mu^n}(A)$, $\mathbb{E}_{\mu^n}(g)$ | 같은 항목. g 는 T(Tⁿ) 위에서 0 이상이거나 유계일 때만 |
| 표본 | $s = (z_1, \dots, z_n) \in Z^n$, $z_i = (x_i, y_i)$, $(s, t)$ | 같은 항목. Zⁿ 은 함수 {1, …, n} → Z 전체. (s, t) 는 이어 붙인 것. 수리통계학의 표본(모형의 확률을 따르는 관측)에 대응하지만 여기서는 열 자신이다 |
| 가설, 가설류 | $h$, $\mathcal{H} \subseteq Y^X$ | 같은 항목 |
| 손실함수와 위험 | $\ell$, $\operatorname{risk}_\mu^{\ell}(w)$, $\operatorname{risk}_\mu(h)$ | 같은 항목. ℓ : W × Z → [0, ∞). 위첨자가 없으면 **0–1 손실**. risk_μ^ℓ 은 ∞ 일 수 있다 |
| 경험위험 | $\operatorname{risk}_s^{\ell}(w)$, $\operatorname{risk}_s(h)$ | `empirical-risk-minimization`. **아래첨자가 표본이면 경험위험, 분포이면 위험** |
| 경험위험 최소화 | $\operatorname{ERM}_{\mathcal{H}}(s)$ | 같은 항목. 최소점 전체의 집합 |
| 가설류의 가장 작은 위험, 규칙의 위험 | $\operatorname{risk}_\mu(\mathcal{H})$, $\operatorname{risk}_\mu(\mathcal{A}(s))$ | `learning-rule-and-pac-learnability`. **앞의 것은 하한, 뒤의 것은 상한이다.** 인수가 둘 다 가설의 집합이므로 어느 쪽인지 적는다 |
| 베이즈 분류기 | $h^*$, $\eta(x)$, $m(x)$, $S$ | `bayes-classifier`. η(x) = μ(x, 1)/m(x), S = {m > 0}. η(x) = 1/2 이면 h^*(x) = 1 |
| 가설의 무게 | $w(h)$, $r(h)$, $r_2(h)$, $\mathcal{S}(s)$ | `occam-bound` 안의 이름. 무게는 표본을 보기 전에 정한다 |
| 함수의 그래프 위의 균등 분포 | $\mu_f$ | `no-free-lunch-theorem`. f : C → {0, 1} |
| 제한, 무늬의 집합 | $\mathcal{H}\vert_C$, $\mathcal{H}[x_1, \dots, x_n]$ | 2단원. `shattering-and-growth-function`. 뒤의 것은 {0, 1} 의 길이 n 인 열의 집합이고 점이 되풀이되어도 된다. 앞의 것은 정보이론 입문의 S\|_F(`projection-inequality-from-entropy`)와 같은 꼴이다 |
| 성장함수 | $\operatorname{growth}_{\mathcal{H}}(n)$ | 같은 항목. 가설류는 공집합이어도 되고 그때 값이 0 이다 |
| 라벨이 1, −1 인 함수류를 옮긴 것 | $\mathcal{B}^{01}$ | 같은 항목. b 를 (1 + b)/2 로. growth_ℬ 와 VCdim ℬ 는 이것의 것을 뜻한다 |
| VC 차원 | $\operatorname{VCdim} \mathcal{H}$ | `vc-dimension`. **ℋ = ∅ 이면 정하지 않는다.** 무한하면 ∞ |
| 부수는 집합 전체 | $\operatorname{sh}(\mathcal{F})$ | `pajor-inequality`. 경로의 이동 sh_a, sh_m(마르코프 연쇄, 확률과정 입문), 샤피로 동형 sh_Bⁿ 과 다르다 |
| 값이 1 인 점이 d 개 이하인 함수류 | $\mathcal{H}_{\le d}$ | `sauer-shelah-lemma` (4) |
| 조건의 값 | $\mathbf{1}[P(x)]$ | `vc-dimension-examples`. 참이면 1, 거짓이면 0 |
| 0 이상인 곳의 표시 | $\operatorname{pos} f$ | `vc-dimension-of-function-spaces`. **f(x) = 0 이면 1** 이다. 선형 분류기 h_w 는 0 에서 −1 이므로 경계에서 다르다. 단체의 꼭짓점의 자리 pos_σ(단체 호몰로지)와 다르다 |
| 절편이 있는 일차함수, 차수 r 이하의 다항함수 | $f_{w,b}$, $E_{d,r}$, $A_{d,r}$ | `vc-dimension-of-half-spaces` |
| 결합한 가설류 | $\beta(\mathcal{H}_1, \dots, \mathcal{H}_k)$ | `vc-dimension-of-combined-classes`. β : {0, 1}^{{1,…,k}} → {0, 1} |
| 라데마허 복잡도 | $\mathfrak{R}(A)$, $\mathfrak{R}_u(F)$, $\mathfrak{R}_{\mu, n}(F)$ | 3단원. `rademacher-complexity`. 차례로 유계집합 A ⊆ ℝⁿ, 점의 열 u 에서의 함수류(**경험** 라데마허 복잡도), 분포로 평균한 것. **절댓값 없이 1/n 을 곱한 꼴**이다. **대수곡선 입문의 종결식 𝕽_{m,n}(f, g)(`sylvester-matrix-and-resultant`)와 글꼴이 같고**, 아래첨자가 둘인 𝕽_{μ,n}(F) 는 첫 첨자가 분포, 인수가 함수류 하나라는 것으로 구별한다 |
| 부호의 열 | $\sigma \in \{-1, 1\}^n$ | 같은 항목. 확률변수라 하지 않고 2ⁿ 개의 평균으로 쓴다 |
| 값의 집합 | $F(u)$ | 같은 항목. {(f(u_1), …, f(u_n)) : f ∈ F} ⊆ ℝⁿ |
| 가설의 0–1 손실을 자료점의 함수로 본 것 | $\ell_h$ | `rademacher-complexity` (6), `finite-class-rademacher-bound` (3), `shattering-and-growth-function` (7) |
| 표본평균, 가장 큰 차 | $\mathbb{E}_s(f)$, $\Phi_F(s)$, $\Psi_F(s)$, $D_F$ | `symmetrization-inequality`. Φ_F 는 𝔼_μ − 𝔼_s, Ψ_F 는 𝔼_s − 𝔼_μ 의 상한 |
| 한계의 이름 | $\varepsilon_n$, $\kappa$ | `vc-bound-for-consistent-hypotheses` 안 |
| 라벨이 붙은 점의 목록 | $(x_1, y_1), \dots, (x_n, y_n)$ | 4단원. `linear-classifier-and-margin`. 내적공간 V 의 점과 {1, −1} 의 라벨. 길이 n 인 표본과 같은 것이다 |
| 선형 분류기 | $h_w$ | 같은 항목. ⟨w, x⟩ > 0 이면 1, **⟨w, x⟩ ≤ 0 이면 −1** |
| 마진 | $\operatorname{mar}(w)$ | 같은 항목. min_i y_i⟨w, x_i⟩/‖w‖, w ≠ 0. **음수일 수 있다.** 목록은 기호에 적지 않는다 |
| 힌지 손실 | $\operatorname{hinge}(t)$ | 같은 항목. max{0, 1 − t} |
| 실수 횟수 | $M$ | `perceptron-mistake-bound`. 온라인 학습기의 것은 mist |
| 노름이 가장 작은 분리 벡터 | $w_*$, $W$ | `maximal-margin-separator`. W 는 y_i⟨w, x_i⟩ ≥ 1 인 w 전체 |
| 라벨을 곱한 점, 그 볼록 껍질, 원점까지의 거리 | $z_i = y_ix_i$, $K$, $d$, $p$ | `margin-and-distance-to-convex-hull` 안. z_i 는 자료점 (x_i, y_i) 가 아니다 |
| 부드러운 마진의 목적함수와 쌍대 | $J(w)$, $D(\alpha)$, $v_\alpha$, $w_C$, $B$ | `soft-margin-support-vector-machine`. C > 0 은 손실의 계수 |
| 마진에 못 미치는 점의 비율 | $\operatorname{err}_s^\gamma(f)$ | `margin-generalization-bound`. \|{i : y_if(x_i) < γ}\|/n(**부등호는 <**). 채널 부호의 오류 확률 err_m, Err(정보이론 입문)와 첨자로 구별한다 |
| 커널, 커널 행렬 | $k(x, y)$, $G$ | 5단원. `positive-semidefinite-kernel`. G 의 (i, j) 성분이 k(x_i, x_j) |
| 재생 커널이 주는 함수 | $k_x$ | `reproducing-kernel-hilbert-space`. k_y(x) = k(x, y) |
| 커널의 재생핵 힐베르트 공간 | $H_k$ | `moore-aronszajn-theorem`. 조화수 H_n, 이산 확률 안의 사건 H_k 와 다르다. 엔트로피는 곧은 글자이다 |
| 특징사상, 그것이 주는 함수 | $\varphi$, $f_v$ | `positive-semidefinite-kernel` (3), `feature-map-of-a-kernel` (2) |
| 값의 벡터 | $\operatorname{ev}(f)$ | `representer-theorem`. (f(x_1), …, f(x_n)). 첨자가 있는 ev_ℝ(다항함수), ev_t(상미분방정식), ev_P(가군 2)와 다르다 |
| 커널 리지의 해, 최소 노름 보간 | $f_\lambda$, $f_0$ | `kernel-ridge-regression`. 벌은 λ‖f‖²(1/2 이 없다), 경험위험은 **n 으로 나눈** 것이라 식에 nλ 가 나온다 |
| 가중 오차 | $\operatorname{werr}_s(p, b)$ | 6단원. `weak-learnability-and-margins`. p ∈ Mix_n |
| 에이다부스트의 수 | $D_t(i)$, $\varepsilon_t$, $\alpha_t$, $Z_t$, $\gamma_t$, $g$, $h_g$ | `adaboost`. γ_t = 1/2 − ε_t, g = Σα_tb_t, h_g 는 **투표 분류기**. 0 < ε_t < 1/2 인 것만 실행이다 |
| 한 회의 인수 | $\rho_\theta(u)$ | `adaboost-margin-bound`. 0 < u < 1/2 |
| 압축 함수, 번호의 열이 뽑은 점 | $\kappa : Z^k \to Y^X$, $z_J$ | `sample-compression-bound`. J ∈ {1, …, n}^k, 번호가 되풀이되어도 된다 |
| 약한 학습 규칙 | $\mathcal{W}$, $m_0$, $T(n)$, $k(n)$ | `weak-learning-implies-pac-learning` |
| 온라인 학습기, 예측 | $\mathcal{L}(r, x)$, $\hat{y}_t$ | 7단원. `online-classification-and-halving` |
| 틀린 횟수 | $\operatorname{mist}_{\mathcal{L}}(s)$, $\operatorname{mist}_h(s)$ | 같은 항목 |
| 열에 맞는 가설 | $\mathcal{H}[r]$ | 같은 항목. r 은 **자료점**의 열이다. 입력의 열을 넣은 무늬의 집합 ℋ[x_1, …, x_n](2단원)과 괄호가 같다 |
| 리틀스톤 차원 | $\operatorname{Ldim} \mathcal{H}$ | `littlestone-dimension`. **공집합이면 −1**(VC 차원은 정하지 않는다) |
| 한 점에서의 값으로 나눈 것 | $\mathcal{H}_{x \to y}$ | 같은 항목 |
| 이진 나무의 점, 처음 k 개 | $x_v$, $y\vert_k$ | 같은 항목. v 는 길이가 깊이 D 보다 작은 0/1 열 |
| 전문가의 손실과 분포 | $\ell_t(i)$, $L_t(i)$, $p_t$, $\eta$ | `hedge-algorithm`. K 는 전문가의 수. η 는 걸음에 해당하는 양수 |
| 되풀이의 평균 | $\bar{x}$, $\bar{y}$, $g$, $\varepsilon_T$ | `approximate-minimax-from-hedge` |
| 온라인 경사하강법의 열 | $w_t$, $z_t$, $\eta_t$ | `online-gradient-descent`. z_t ∈ ∂f_t(w_t). near_K 는 볼록집합과 선형계획법의 것. 번호는 1 부터(볼록 최적화 입문은 0 부터) |
| 온라인 후회 | $\operatorname{Regret}_T(u)$, $\operatorname{reg}(y)$ | 앞의 것은 `online-gradient-descent`, `online-to-batch-conversion`, 뒤의 것은 `lower-bound-for-online-regret` |
| 정칙화한 목적함수와 그 최소점 | $J_s(w)$, $w_s$ | 8단원. `stability-of-regularized-risk-minimization`. 벌은 **(λ/2)‖w‖²** |
| 회귀함수, 평균 예측, 예측의 분산 | $\eta(x)$, $a(x)$, $V(x)$ | `bias-variance-decomposition`. 라벨이 {0, 1} 이면 m(x) > 0 인 곳에서 베이즈 분류기의 η 와 같다 |
| 리지 추정량 | $b_g$ | `ridge-risk-with-fixed-design`. 벌은 g‖b‖²(n 으로 나누지 않는다) |
| 팔의 수, 시간 지평, 보상의 분포 | $K$, $T$, $\nu = (\nu_a)$, $m_a$, $m_*$, $\Delta_a$ | `stochastic-bandit-and-regret` |
| 보상표, 정책, 당긴 팔, 본 보상, 당긴 횟수 | $X_{a,j}$, $\pi$, $A_t$, $Y_t$, $N_a$ | 같은 항목. X_{a,j} 는 팔 a 의 **j 번째** 보상이고 시각 j 의 보상이 아니다 |
| 밴딧의 후회 | $\operatorname{Reg}(\pi, \nu)$ | 같은 항목. Σ_aΔ_a𝔼(N_a) |
| 상한 신뢰한계 | $U_a$, $q_a$, $j_a$ | `ucb-regret-bound`. ln T 를 쓰므로 T 를 미리 안다 |
| 하한의 밴딧 | $\nu^{(0)}$, $\nu^{(j)}$, $\mathbb{E}_i$, $p_i$ | `lower-bound-for-bandit-regret` |

**강의 안에서 뜻이 여럿인 글자** (항목마다 정의를 본다):
- **T**: 자료분포의 표본공간 / 부스팅의 회수 / 온라인 학습의 시행 횟수 / 밴딧의 시간 지평. `online-to-batch-conversion` 에서는 표본공간이고 횟수는 n 이다.
- **η**: 라벨이 1 일 조건부 확률 / 지수 가중의 계수 / 온라인 경사하강의 걸음 η_t / 회귀함수. **γ**: 마진 / 약한 분류기가 1/2 보다 나은 정도. `weak-learnability-and-margins` (3)에서 γ 만큼 나은 것이 마진 **2γ** 에 대응한다.
- **β**: 라벨을 바꾸는 전단사 / 결합 함수 / 안정성의 상수 / 선형모형의 계수. **κ**: 압축 함수 / `vc-bound-for-consistent-hypotheses` 의 수.
- **D**: 쌍대 문제의 목적함수 / 에이다부스트의 무게 D_t / 이진 나무의 깊이 / 집합의 지름의 한계 / `representer-theorem` 의 정의역. **V**: 내적공간 / 맞는 가설의 집합 / 예측의 분산 V(x) / 특잇값 분해의 행렬. **W**: 손실함수의 첫 인수의 집합 / `maximal-margin-separator` 의 집합 / 특잇값 분해의 행렬.
- **J**: 목적함수(SVM, 표현자 정리, 커널 리지, J_s) / 번호의 열. **M**: 손실의 한계 / 실수 횟수. **K**: 볼록 껍질·볼록집합 / 전문가의 수 / 팔의 수. **w**: 벡터 / 손실함수의 인수 / 가설의 무게 w(h).
- **d**: VC 차원의 한계 / ℝᵈ 의 차원 / 원점과 볼록 껍질 사이의 거리 / 리틀스톤 차원(`online-to-batch-conversion` (3)).

## 용어

- **1단원**: **입력**·**라벨**·**자료점**·**자료분포**·**가설**·**가설류**·**손실함수**·**위험**·**0–1 손실**·**실현가능하다**·**표본**(`supervised-learning-problem`), **베이즈 분류기**(`bayes-classifier`), **경험위험**·**경험위험 최소화**(`empirical-risk-minimization`), **학습 규칙**·ℋ **안의** 학습 규칙·**한 값 규칙**·**불가지론적으로 PAC 학습한다**·**실현가능한 경우에 PAC 학습한다**·**PAC 학습가능하다**·**균등수렴 성질**(`learning-rule-and-pac-learnability`), **오컴 한계**·가설의 **무게**(`occam-bound`), **공짜 점심은 없다**(`no-free-lunch-theorem`).
- **2단원**: **이진 가설류**·**부순다**·**부서진다**·**무늬**·**성장함수**(`shattering-and-growth-function`), **VC 차원**(`vc-dimension`), **파조르 부등식**(`pajor-inequality`), **사우어–셸라흐 보조정리**(`sauer-shelah-lemma`).
- **3단원**: **라데마허 복잡도**·**경험 라데마허 복잡도**(`rademacher-complexity`), **표본평균**·**대칭화 부등식**(`symmetrization-inequality`), **통계적 학습의 기본정리**(`fundamental-theorem-of-statistical-learning`).
- **4단원**: **라벨이 붙은 점의 목록**·**선형 분류기**·**틀린다**·**마진**·**분리한다**·**분리 가능**·**힌지 손실**(`linear-classifier-and-margin`), **퍼셉트론 알고리즘**·**실수 횟수**(`perceptron-mistake-bound`), **부드러운 마진의 서포트 벡터 기계**·**쌍대 문제**(`soft-margin-support-vector-machine`). "서포트 벡터"는 `margin-and-distance-to-convex-hull` (5)의 이름표이다.
- **5단원**: **양의 준정부호 커널**·**커널 행렬**·**특징사상**(`positive-semidefinite-kernel`), **다항식 커널**·**가우스 커널**(`operations-on-kernels`), **함수의 힐베르트 공간**·**재생핵 힐베르트 공간**·**재생 커널**(`reproducing-kernel-hilbert-space`), **표준 특징사상**(`feature-map-of-a-kernel`), **표현자 정리**(`representer-theorem`), **커널 리지 회귀**(`kernel-ridge-regression`).
- **6단원**: **가중 오차**(`weak-learnability-and-margins`), **에이다부스트**·**실행**·**투표 분류기**(`adaboost`), **표본 압축 한계**(`sample-compression-bound`).
- **7단원**: **온라인 학습기**·**예측**·**틀린 횟수**·**실현된다**·**반씩 줄이기**(`online-classification-and-halving`), **이진 나무**·나무가 **부서진다**·**리틀스톤 차원**(`littlestone-dimension`), **표준 최적 알고리즘**(`standard-optimal-algorithm`), **전문가**·**지수 가중 알고리즘**(`hedge-algorithm`), **온라인 경사하강법**·**후회**(`online-gradient-descent`), **예측의 규칙**(`lower-bound-for-online-regret`).
- **8단원**: **β-균등 안정**(`uniform-stability`), **회귀함수**·**줄일 수 없는 오차**·**편향의 제곱**·**분산**(`bias-variance-decomposition`), **리지 추정량**(`ridge-risk-with-fixed-design`), **팔**·**확률적 밴딧**·**시간 지평**·**보상표**·**정책**·**후회**(`stochastic-bandit-and-regret`), **상한 신뢰한계 정책**(`ucb-regret-bound`).

강의 안에서 가려 쓸 말:
- **실현가능하다와 실현된다**: 자료분포 μ 가 ℋ 로 실현가능하다(risk_μ(h) = 0 인 h 가 있다)와, 온라인 학습의 **열** s 가 ℋ 로 실현된다(ℋ[s] ≠ ∅)는 대상이 다르다. 표본이나 열에는 "실현된다", 분포에는 "실현가능하다"만 쓴다.
- **후회는 셋이다**: 정해 둔 점 u 에 대한 Regret_T(u), 두 전문가에 대한 reg(y), 밴딧의 Reg(π, ν). 밴딧의 것만 기댓값이 들어 있다. 대소문자만 다르므로 항목을 함께 적는다.
- **부순다**의 대상은 점의 집합(`shattering-and-growth-function`)과 이진 나무(`littlestone-dimension`) 둘이다.
- **틀린다**: 벡터 w 가 (x, y) 에서 틀린다는 y⟨w, x⟩ ≤ 0 이고, 분류기 h_w 가 틀린다는 h_w(x) ≠ y 이다. 경계 ⟨w, x⟩ = 0 에서만 다르다(`linear-classifier-and-margin` (1)).
- **마진**: 벡터의 것 mar(w) 는 노름으로 나누고, 볼록 결합 f 의 투표의 마진 y_if(x_i) 는 나누지 않는다(`adaboost-margin-bound`).
- **무게**는 가설의 것(오컴), 자료점의 것(에이다부스트), 전문가의 것(지수 가중)이 따로이다.
- **리지가 셋이다**: `lasso-and-ridge-regression`(볼록 최적화 입문), `kernel-ridge-regression`, `ridge-risk-with-fixed-design`. 벌의 계수를 적는 방법이 다르다(위 표).

다른 강의와 겹치는 이름과 기호:
- 수리통계학 입문(`mathematical-statistics-intro.md`): 그 강의의 **베이즈 위험**·**최대 위험**(`bayes-and-minimax-estimators`)은 모수의 추정량의 평균제곱오차로 정한 수이고, 여기의 **위험**은 자료분포에서의 손실의 기댓값이다. **베이즈 분류기**는 사전밀도를 쓰지 않고 베이즈 추정량과 다르다. **가설**은 여기서 함수 X → Y, 검정(`statistical-test`)에서 모수의 집합이다. **편향**은 여기서 평균 예측과 회귀함수의 차이고 추정량의 편향 Bias_θ(W) 와 다르다. 베이즈 정리(이산 확률 `bayes-theorem`)의 가설은 사건이다. 회귀함수 η 와 자연모수 η 도 글자만 같다.
- 수리금융 입문(`mathematical-finance-intro.md`)과 겹치는 것: **위험측도**(`coherent-risk-measure`)는 손실 벡터에 실수를 정하는 함수이고 여기의 위험이 아니다. 그 강의의 **손실**은 상태마다의 수를 늘어놓은 벡터이고 손실함수 ℓ 이 아니다. 지수 가중 알고리즘의 별칭 **헤지**(`hedge-algorithm`)는 거래로 위험을 더는 헤지가 아니다. **초과수익**(`tangency-portfolio`)·**초과복제**(`superhedging-duality`)는 초과위험과 다르다.
- 이산 확률(`discrete-probability.md`): **분산** Var(X) 는 확률변수 하나의 것이다. 편향–분산 분해의 **분산**은 x 마다의 분산 V(x) 를 다시 μ 로 평균한 수이다.
- 램지 이론과 확률론적 방법(`ramsey-and-probabilistic-method.md`)의 **무늬** (F, g)(`compactness-for-finite-colorings`), 평면과 공간의 대칭(`symmetry-of-plane-and-space.md`)의 무늬·띠무늬는 여기의 무늬(0/1 열)와 다르다.
- 모형론 입문(`model-theory-intro.md`)의 "T 에서 **실현가능**", "실현한다"(`type-of-a-tuple`)는 논리식의 집합에 대한 말이다.
- 볼록집합과 선형계획법(`convexity-and-linear-programming.md`): a 가 두 집합을 **분리한다**는 평행이동한 초평면을 허락하고 등호도 허락한다. 여기의 분리는 **원점을 지나는** 초평면이고 부등호가 엄격하다. 절편은 `linear-classifier-and-margin` (5)로 없앤다. 다항식의 "분리 가능"(다항식환과 체는 쓰지 않는다)과도 다르다.
- 선형대수 3(`linear-algebra-3.md`): **그람 행렬**은 기저의 벡터끼리의 내적을 성분으로 하는 행렬이다(`positive-definite-matrix` (8)). 커널의 것은 **커널 행렬**이라 부르고 그람 행렬이라 하지 않는다. 특징사상 φ 가 있으면 φ(x_1), …, φ(x_n) 의 내적의 행렬이지만 이 벡터들은 일차독립이 아니어도 된다.
- **커널·핵**: 5단원의 커널은 X × X 위의 함수이고, 선형사상의 핵 Ker, 적분핵 k(s, t)(힐베르트 공간과 함수해석 입문), 디리클레 핵·페예르 핵(푸리에 급수. 별칭에 "커널"이 있다), 가우스 핵 𝖪_t(푸리에 변환)와 다르다. **가우스 커널**은 두 점의 함수 exp(−‖x − y‖²/(2τ²)) 이고 가우스 핵은 한 변수의 함수이다. 공간의 이름에서만 "재생핵"이라 쓰고 함수는 "재생 커널"이라 한다.
- **이진 나무**: 여기의 것은 0/1 열마다 점을 정한 함수이고 그래프가 아니다. 그래프로서의 이진 나무는 `percolation-on-trees` (4), `half-line-and-tree-networks` 의 예에 있다.
- **고른 수렴과 균등수렴**: 이 사이트에서 함수열의 것은 **고른 수렴**(`uniform-convergence`)이다. **균등수렴 성질**은 가설류의 성질을 가리키는 이 강의의 말이고, 경험위험이 확률적으로 한꺼번에 가까워진다는 뜻이다.
- **안정**: β-균등 안정은 학습 방법의 성질이고 평형점의 안정(상미분방정식, 동역학계 입문), A-안정(수치해석 입문)과 다르다.
- **투표·다수결**: 투표 분류기는 부호가 정해진 함수의 가중합의 부호이고 게임이론 입문의 투표 규칙이 아니다.
- **VC**: 계산 복잡도 입문의 VC 는 꼭짓점 덮개의 언어이다. 여기서는 VC 차원, VCdim 으로만 쓴다.
- **정보이론 입문**: err_m·Err 와 err_s^γ, 채널의 문턱과 마진은 다르다. 상대 엔트로피 D 와 확률 질량 함수의 집합 PM 은 그 강의의 것을 `lower-bound-for-bandit-regret` 에서 그대로 쓴다. Zⁿ 은 그 강의의 Aⁿ 과 같이 함수의 집합이다.
- **부호의 합**: 중심극한정리·램지 강의의 **공정한 부호**는 확률변수이고 `lower-bound-for-online-regret` 만 그것을 쓴다. 라데마허 복잡도의 σ 는 열이다.
- **강볼록의 상수**: 볼록 최적화 입문은 μ-강볼록이라 쓰고, `online-gradient-descent` (5)는 λ-강볼록이라 쓴다. 이 강의의 μ 는 자료분포이다.

## 증명되어 번호로 인용하는 것

학습이론 입문 1단원(학습 문제와 유한 가설류)에서 증명되어 번호로 인용하는 것: `supervised-learning-problem`의 (1)–(5) ((1) 값의 범위 (2) 위험이 0 인 가설 (3) 라벨 바꾸기 (i) 위험 (ii) 표본의 확률 (iii) 실현가능 (4) (i) 실현가능하면 하한이 0 (ii) 확률 1 로 표본을 모두 맞힌다 (iii) 모든 함수로 실현가능할 조건 (5) 표본의 확률 (i) 좌표의 독립 (ii) 한 자리의 기댓값 (iii) **나누어 평균하기** (iv) 순서 바꾸기), `bayes-classifier`의 (1)–(4) (라벨 {0, 1}. (1) 입력마다 나눈 위험 (2) **위험의 차** (3) 가장 작은 위험과 0, 1/2 이 되는 조건 (4) 위험이 가장 작은 가설 전체), `empirical-risk-minimization`의 (1)–(6) ((1) (i) ERM 은 공집합이 아니다 (ii) 경험위험이 0 인 가설이 있을 때 (2) 경험위험의 평균 (3) **정해 둔 가설 하나**의 회프딩 어림 (4) 한꺼번에 가까울 때 (i) ERM 의 위험 ≤ 하한 + 2ε (ii) 일반 손실, 근사 최소점 (5) 표본만 외우는 가설의 반례 (6) 라벨 바꾸기), `learning-rule-and-pac-learnability`의 (1)–(5) ((1) 불가지론적이면 실현가능한 경우에도 (2) 평균으로 쓴 꼴 (3) 작은 가설류 (4) **균등수렴 성질이면 ERM 이 학습한다** (5) 라벨 바꾸기), `realizable-bound-for-finite-classes`의 (1)–(4) ((1) 가설 하나가 표본을 모두 맞힐 확률 (2) 모두 맞힌 나쁜 가설 (3) 충분한 표본의 길이 (ln|ℋ| + ln(1/δ))/ε (4) 위험의 한계), `uniform-bound-for-finite-classes`의 (1)–(4) ((1) 모든 가설에서 한꺼번에 (2) 오차의 한계 ρ 와 2ρ (3) 충분한 표본의 길이 2 ln(2|ℋ|/δ)/ε² (4) 균등수렴 성질과 학습), `occam-bound`의 (1)–(4) (가산 가설류와 무게. (1) 한쪽 (2) 양쪽 (3) 벌점을 더한 최소점이 있다 (4) 고른 가설의 위험), `no-free-lunch-theorem`의 (1)–(3) ((1) 평균 위험 ≥ 1/4, 확률 1/7 이상으로 위험 ≥ 1/8 (2) 크기 2m 인 집합을 늘 부수면 배울 수 없다 (3) 무한집합 위의 모든 함수).

학습이론 입문 2단원(VC 차원)에서 증명되어 번호로 인용하는 것: `shattering-and-growth-function`의 (1)–(7) ((1) 열과 집합, 단조 (2) 위와 아래의 한계 (3) 2ⁿ 이 되는 조건 (4) (i) 부분집합 (ii) 공집합과 한 점 (iii) 포함 (5) 나누어 세기 (6) 집합족으로 읽기 (7) 표시와 견주기 (i) |h − g| (ii) **0–1 손실의 함수류의 성장함수는 같다**), `vc-dimension`의 (1)–(5) ((1) (i) 성장함수로 읽기 (ii) 무한할 조건 (iii) 꼭 n 일 조건 (2) 유한한 경우 ≤ log₂|ℋ| (3) 포함 (4) 정해진 함수와 견주기 (5) 0 ⇔ 가설 하나), `pajor-inequality`의 (1)–(3) ((1) 파조르 부등식 (2) 아래로 닫힌 모임에서 등호 (3) 가설류의 꼴), `sauer-shelah-lemma`의 (1)–(4) ((1) **growth(n) ≤ Σ_{i≤d} C(n, i)** (2) **n ≥ d ≥ 1 이면 (en/d)^d 이하** (3) 두 갈래 (4) 한계가 나타나는 가설류), `vc-dimension-examples`의 (1)–(5) ((1) 문턱값 1 (2) 구간 2 (3) 상자 2k (4) 유한 부분집합 ∞ (5) 사인 ∞), `vc-dimension-of-function-spaces`의 (1)–(3) ((1) 값을 마음대로 정할 수 있는 점 (2) **VC 차원 = dim E**, g 를 더해도 (3) 엄격한 부등호), `vc-dimension-of-half-spaces`의 (1)–(4) ((1) 반공간 d + 1 (2) 원점을 지나는 것 d (3) 다항식 C(d + r, r) (4) 공 d + 1), `vc-dimension-of-combined-classes`의 (1)–(3) ((1) 성장함수의 곱 (2) 2dk log₂(3k) 보다 작다 (3) 모두 0 인 경우).

학습이론 입문 3단원(라데마허 복잡도와 균등수렴)에서 증명되어 번호로 인용하는 것: `rademacher-complexity`의 (1)–(6) ((1) 범위 (i) r/√n (ii) 한 점이면 0 (iii) (b − a)/2 (2) 단조성 (3) 상수배와 평행이동 (4) **볼록 껍질** (5) 자료점 하나를 바꿀 때 (6) **라벨 {−1, 1} 의 0–1 손실은 반**), `finite-class-rademacher-bound`의 (1)–(3) ((1) 유한집합 r√(2 ln|A|)/n (2) 함수류 (i) |f| ≤ M (ii) a ≤ f ≤ b (3) 라벨 {0, 1} 의 0–1 손실과 성장함수), `symmetrization-inequality`의 (1)·(2) ((1) 표본을 하나 더 뽑기 (2) 대칭화 부등식, 두 방향), `rademacher-generalization-bound`의 (1)–(5) (a < b. (1) 기댓값 가까이에 모이기 (2) **평균한** 복잡도로 쓴 한계 (3) **표본에서의** 복잡도로 쓴 한계(계수 3, ln(2/δ)) (4) 양쪽 (5) 라벨 {−1, 1} 의 0–1 손실), `vc-uniform-convergence`의 (1)–(4) (라벨 {0, 1}. (1) 성장함수로 (2) VC 차원으로, 1 ≤ d ≤ n (3) ERM 의 위험 ≤ 하한 + 2ρ (4) 유한하면 균등수렴 성질과 학습), `vc-bound-for-consistent-hypotheses`의 (1)–(3) ((1) n ≥ 8/ε 에서 표본을 모두 맞힌 나쁜 가설 (2) 위험의 한계 ε_n (3) 실현가능한 경우의 ERM), `fundamental-theorem-of-statistical-learning`의 (1)–(3) ((1) **조건 (가)–(마)의 동치** (2) VC 차원이 무한할 때 모든 규칙의 실패 (3) 라벨이 1 과 −1 일 때).

학습이론 입문 4단원(선형 분류기와 마진)에서 증명되어 번호로 인용하는 것: `linear-classifier-and-margin`의 (1)–(6) ((1) 틀림과 분류기 (2) 마진의 성질 (3) 마진은 거리 (4) 분리 가능의 여러 꼴 (a)–(c) (5) **절편 없애기** (6) 힌지 손실), `perceptron-mistake-bound`의 (1)–(3) ((1) **M ≤ R²/γ²** (2) 아무 u 와 힌지 손실의 합 L (3) 되풀이해 읽기), `maximal-margin-separator`의 (1)–(4) (분리 가능한 목록. (1) w_* 가 하나 있다 (2) 점들의 일차결합 (3) 가장 큰 마진 1/‖w_*‖ 와 등호 (4) 판정), `margin-and-distance-to-convex-hull`의 (1)–(5) ((1) 원점에 가장 가까운 점과 판정 (2) **쌍대 등식** (3) 분리 가능의 판정 (4) 가장 좋은 방향 (5) 서포트 벡터), `soft-margin-support-vector-machine`의 (1)–(5) ((1) 두 값의 차 (2) 최소점과 최대점 (3) 판정 (i)(ii) (4) 최소점의 크기 (5) C ≥ ‖w_*‖² 이면 w_C = w_*), `rademacher-contraction-inequality`의 (1)–(3) ((1) 좌표마다 씌우기 (2) 함수류에 씌우기 (3) 부호 곱하기), `rademacher-complexity-of-linear-classes`의 (1)–(3) ((1) 노름 ≤ B 이면 BR/√n (2) 자료분포에서 (3) 좌표의 절댓값의 합 ≤ B 이면 BR√(2 ln(2d)/n)), `margin-generalization-bound`의 (1)–(4) ((1) 정해 둔 마진, 𝕽_{μ,n} (2) 경험 라데마허 복잡도로 (3) 선형함수 (4) **표본을 본 뒤에 고르는 마진** 0 < γ ≤ R).

학습이론 입문 5단원(커널과 재생핵 힐베르트 공간)에서 증명되어 번호로 인용하는 것: `positive-semidefinite-kernel`의 (1)–(5) (정의의 조건은 (i)(ii). (1) 커널 행렬로 쓴 판정 (a)–(c) (2) 두 점의 부등식 (3) 특징사상이 있으면 커널 (4) 점 옮기기 (5) 유한집합), `operations-on-kernels`의 (1)–(6) ((1) 합과 상수배 (2) 곱과 거듭제곱 (3) 함수로 눈금 바꾸기 (4) 점마다의 극한 (5) 지수함수 (6) 다항식 커널과 가우스 커널), `reproducing-kernel-hilbert-space`의 (1)–(6) ((1) **재생 성질** (2) 조밀성 (3) **|f(x)| ≤ √k(x, x)‖f‖** 와 두 점의 차 (4) 알아보기 (5) 커널이 공간을 정한다 (6) 유한차원), `moore-aronszajn-theorem`의 (1)–(3) ((1) H_k 가 정확히 하나 있다 (2) 일차결합의 내적 (3) H_k 에 드는 함수의 판정 (a)–(c)), `feature-map-of-a-kernel`의 (1)–(3) ((1) 커널 ⇔ 특징사상이 있다 (2) 특징사상으로 쓴 H_k 와 노름 (3) 유한집합), `representer-theorem`의 (1)–(4) ((1) 사영은 값을 바꾸지 않는다 (2) g 가 단조증가이면 S 에 드는 최소점이 있다(최솟값이 있을 때) (3) **g 가 순증가이면 모든 최소점이 S 에 든다** (4) 계수로 쓴 목적함수), `kernel-ridge-regression`의 (1)–(3) ((1) c = (G + nλI)⁻¹y, 하나뿐인 최소점, 나머지의 등식 (2) 선형 커널 (3) 최소 노름 보간).

학습이론 입문 6단원(부스팅)에서 증명되어 번호로 인용하는 것: `weak-learnability-and-margins`의 (1)–(4) ((1) 오차와 마진의 평균 (2) 쌍대성 (3) 약한 분류기 ⇔ 마진 2γ, (a)(b) (4) **무게 없는 다수결**, T > ln n/(2γ²)), `adaboost`의 (1)–(6) ((1) 한 회와 Z_t (2) 무게의 변화 (3) 무게를 푼 식 (4) **훈련 오차 ≤ exp(−2Σγ_t²)** (5) 모두 맞출 때까지의 회수 (6) 실행의 존재), `adaboost-margin-bound`의 (1)–(3) ((1) 마진의 분포 (2) 한 회의 인수 ρ_θ(γ) < 1 (3) 모든 점의 마진), `sample-compression-bound`의 (1)–(3) (k 는 정해 둔 수. (1) nᵏ(1 − ε)^{n−k} (2) 확률을 정해 둔 꼴 (3) 압축에서 학습으로, 가정 (i)(ii)), `weak-learning-implies-pac-learning`의 (1)–(3) ((1) 표본을 모두 맞추는 다수결 (2) 실현가능한 경우의 PAC 학습과 한계 (3) VC 차원이 유한하다), `generalization-of-voting-classifiers`의 (1)–(3) ((1) 성장함수로 (2) VC 차원으로 (3) 에이다부스트의 투표 분류기).

학습이론 입문 7단원(온라인 학습)에서 증명되어 번호로 인용하는 것: `online-classification-and-halving`의 (1)–(4) ((1) 반씩 줄이기 ≤ log₂|ℋ| (2) 한계에 이르는 가설류 (3) 맞는 가설 하나를 따르기 ≤ N − 1 (4) 실현된다는 가정이 없으면), `littlestone-dimension`의 (1)–(6) ((1) 깊이를 줄이기 (2) 포함, 0 ⇔ 가설 하나 (3) 한 점으로 나누기 (4) 줄어드는 쪽 (5) **VCdim ≤ Ldim ≤ log₂|ℋ|** (6) 문턱값 (i) 유한 (ii) VC 차원 1, 리틀스톤 차원 ∞), `standard-optimal-algorithm`의 (1)–(3) ((1) 상계 (2) 하계 (3) **최적의 한계는 Ldim**), `hedge-algorithm`의 (1)–(3) ((1) 후회의 한계 ln K/η + ηT/8 (2) 알맞은 η, √(T ln K/2) (3) 가중 다수결), `approximate-minimax-from-hedge`의 (1)–(4) (성분이 [0, 1] 인 행렬, m ≥ 2. (1) 평균의 두 부등식 (2) 값과의 차이 ε_T (3) 횟수 (4) 적은 열), `online-gradient-descent`의 (1)–(5) ((1) 한 걸음 (2) 일정한 걸음 (3) T 를 알 때 DG√T (4) 줄어드는 걸음 (3/2)DG√T (5) 강볼록 함수), `lower-bound-for-online-regret`의 (1)–(3) ((1) √(T/3) ≤ 𝔼|Q| ≤ √T (2) 두 전문가 (3) 구간 위의 일차함수), `online-to-batch-conversion`의 (1)–(3) ((1) 볼록한 손실과 평균 w̄ (2) 틀린 횟수에서 위험의 평균으로 (3) 리틀스톤 차원이 유한한 가설류).

학습이론 입문 8단원(안정성, 하한과 밴딧)에서 증명되어 번호로 인용하는 것: `uniform-stability`의 (1)–(3) ((1) 기댓값 ≤ β (2) 확률 (3) 신뢰수준으로 쓴 꼴), `stability-of-regularized-risk-minimization`의 (1)–(4) ((1) 최소점이 하나 (2) **2C²/(λn)** (3) 위험의 기댓값 (4) λ 를 고른 경우 2BC/√n), `bias-variance-decomposition`의 (1)·(2) ((1) 회귀함수가 가장 좋다 (2) 편향–분산 분해), `ridge-risk-with-fixed-design`의 (1)·(2) ((1) 위험의 식 (2) 최소제곱과의 비교, g‖β‖² ≤ 2σ²), `vc-lower-bound-for-excess-risk`의 (1)–(3) ((1) 초과위험 ≥ (1/10)√(d/n) (2) 필요한 표본의 길이 d/(100ε²) (3) VC 차원이 무한일 때), `stochastic-bandit-and-regret`의 (1)–(3) ((1) 값의 범위 (2) 받은 보상으로 쓴 후회 (3) 본 보상의 분포), `ucb-regret-bound`의 (1)–(3) (K ≤ T. (1) 나쁜 팔을 당긴 횟수 (2) 차이로 쓴 한계 (3) 차이와 관계없는 한계 √(8KT ln T) + K + 2/T), `lower-bound-for-bandit-regret`의 (1)–(3) (2 ≤ K ≤ T. (1) 분포의 차이는 당긴 횟수에 비례한다 (2) 후회 ≥ (1/20)√(KT) (3) 정책을 제비로 뽑을 때).

## 인용할 때 조심할 것

- **가설 하나의 어림을 표본을 보고 고른 가설에 쓰지 않는다.** `empirical-risk-minimization` (3)은 정해 둔 가설의 것이고, 고른 가설에는 한꺼번에 성립하는 어림((4)와 `uniform-bound-for-finite-classes` (1) 등)을 쓴다.
- **표본의 길이에 관한 식은 거의 다 "충분한" 길이이다.** 필요하다는 쪽은 `vc-lower-bound-for-excess-risk` (2)이다.
- **통계적 학습의 기본정리는 라벨이 둘인 경우, 가산집합 위의 자료분포의 것이다.** VC 차원이 유한하면 온라인으로도 배울 수 있다는 말은 거짓이다(`littlestone-dimension` (6)(ii)와 `standard-optimal-algorithm` (3)).
- `sauer-shelah-lemma` (2)와 `vc-uniform-convergence` (2), `generalization-of-voting-classifiers` (2)는 **1 ≤ d ≤ n** 일 때이다. `vc-bound-for-consistent-hypotheses` (1)은 1 ≤ d ≤ 2n 이다.
- `weak-learning-implies-pac-learning` 은 실현가능한 경우의 학습만 준다. 그 역은 진술하지 않았다.
- `margin-generalization-bound` (1)–(3)의 마진 γ 는 표본을 보기 전에 정한다. 본 뒤에 고르려면 (4)를 쓴다.
- `representer-theorem` (2)(3)은 최소점이 있다는 것을 말하지 않는다.
- `uniform-stability` 의 𝒜 는 값이 하나인 함수이고 손실은 **모든** z ∈ Z 에서 M 이하이다(T 위에서만이 아니다).
