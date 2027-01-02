# 랜덤워크와 전기회로망 (`random-walks-and-electric-networks`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 58개 항목. 분야는 probability 53개, combinatorics 5개(`weighted-network`, `examples-of-networks`, `weighted-spanning-trees`, `kirchhoff-theorem-on-currents`, `weighted-matrix-tree-theorem`)이다. **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 점의 집합이 무한이어도 되고, 그것이 가산이라는 말은 진술하지 않는다.
- **회로망 (V, c) 정의 하나로 유한과 무한을 함께 다룬다.** 고리 c(x, x) > 0 을 허락한다. 항목마다 V 가 유한인지, 연결인지를 가정에 적는다. 유한할 때 마르코프 연쇄 강의의 대상과 같다는 것은 `path-space-of-a-network` (7), `finite-networks-and-reversible-chains`, `hitting-probability-in-a-network` (5), `recurrent-network` (5)가 진술한다.
- **확률은 유한한 시각 n 까지의 경로 공간에서만 셈한다.** 무한 경로의 확률공간을 두지 않는다. "언젠가 닿을 확률", "되돌아올 확률"은 n 이 커질 때의 극한이고, "확률 1로 되돌아온다"는 F(o) = 1 이라는 뜻이다.
- **전압, 전류, 저항, 에너지는 수학 대상의 이름이다.** 실제 회로가 그렇게 움직인다는 주장을 하지 않는다.
- **정의하지 않는 이름**: 본문에서는 "무작위 걷기"라 하고 "랜덤워크"는 강의 제목에만 쓴다. G_D 를 "그린 함수"라 부르지 않고, 흐름의 "발산"이라는 말을 쓰지 않는다. σ-대수와 확률변수로서의 조건부 기댓값을 두지 않는다. ∞ 를 값으로 쓰지 않는다(Ceff_∞, Reff_∞, En_∞ 의 ∞ 는 기호의 일부이다).
- 싣지 않은 것: 무한 경로 공간 위의 확률과 강한 마르코프 성질, 브라운 운동, 무한 그래프의 무작위 생성숲, 최적 정지, 올더스–브로더 알고리즘, 3차원 격자의 귀환 확률의 값, 덮는 시간과 섞이는 시간, 무한 회로망의 전류의 유일성, 마팅게일의 수렴 정리, 걸음의 분포가 일반인 폴리아 정리. 무한 시각의 경로 공간, 강한 마르코프 성질, 상방 마팅게일과 마팅게일 수렴 정리는 이제 강의 확률과정 입문(`stochastic-processes-intro.md`)에 있다. 그 강의의 F(o, o) 는 돌아올 확률이고 여기의 hit(o, o) = 1 과 다르며, 여기의 갱신 등식과 그 강의의 갱신 방정식은 다른 식이다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 회로망, 전도도, 저항 | $(V, c)$, $c(x, y)$, $1/c(x, y)$ | `weighted-network`. **저항은 c(x, y) > 0 일 때만 말한다.** 대칭이고 이웃이 유한 개이며 c_x > 0. 여기의 c 는 상수나 점이 아니라 함수이다 |
| 이웃 | $\operatorname{nb}(x)$ | 같은 항목. **고리가 있으면 x 자신도 이웃이다.** 그래프의 이웃 Γ_G 와 다르다 |
| 전도도의 합 | $c_x$, $c_V$ | 같은 항목. c_x = Σ_{y ∈ nb(x)} c(x, y)(고리도 한 번), c_V 는 V 가 유한일 때 c_x 의 합 |
| 거리 r 이하의 점, 바깥 이웃 | $D_r(o)$, $\partial A$ | 같은 항목. **∂A 는 A 밖에 있으면서 A 의 점의 이웃인 점 전체**로 A 와 서로소이다. 위상의 경계 ∂A, 단체의 경계 ∂_p 와 다르다. D_r 는 편미분방정식·조화함수의 원판과 다르다 |
| 그래프와의 관계 | $c^G$, $G_c = (V, E_c)$ | 같은 항목 (5). c^G 는 그래프의 변마다 전도도 1. G_c 는 서로 다른 이웃을 이은 그래프(V 가 유한일 때) |
| 격자 | $\mathbb{Z}^d$, $\lVert x \rVert_1$, $e_i$ | `examples-of-networks`. **{1, …, d} 에서 ℤ 로 가는 함수의 집합**이고 ℤ¹ ≠ ℤ. ‖x‖₁ 은 좌표의 절댓값의 합 |
| 나무 회로망 | $\mathsf{T}_{a,b}$, $L_n$, $\lvert t \rvert$, $t^\frown j$ | 같은 항목. ∅ 의 아들이 a 개, 나머지 점의 아들이 b 개. 𝖳_{b,b} 가 **b진 나무**. 푸리에 변환 강의의 세타 함수 𝖳 와 글자가 같다 |
| 전이확률 | $p(x, y) = c(x, y)/c_x$, $p_n(x, y)$ | `path-space-of-a-network`. n 걸음 뒤의 확률은 p_n |
| 경로 공간 | $\operatorname{Pa}_n(x)$, $m^x_n$, $\mathrm{P}^x_n$, $\mathbb{E}^x_n$ | 같은 항목. x 에서 출발하는 n걸음 경로 전체. **로만체 P 가 확률**이고 전이행렬 P 와 구별한다. 마르코프 연쇄 강의의 Ω_n 은 모든 열 위의 확률이다 |
| 경로 고쳐 읽기 | $\operatorname{sh}_a$, $\operatorname{rev}$, $\operatorname{pre}_x$ | 같은 항목. 마르코프 연쇄 강의의 sh_a, rev_n, pre_i 와 같은 방식이다. 땋임의 rev 와 다르다. 단어를 뒤집는 rev(w)(오토마타와 형식언어)와도 다르다. |
| 회로망의 라플라스 연산 | $\mathrm{L}_c v(x) = \sum_y c(x, y)(v(x) - v(y))$ | `harmonic-function-on-a-network`. **부호가 편미분방정식 입문의 lap 과 반대이다.** V 가 유한이고 c = c^G 이면 L_G v((4)). V 가 유한이면 스펙트럼 그래프 이론의 대칭 무게의 라플라스 사상 L_a 에서 a = c 로 둔 것이다(`symmetric-weight-operators` (4)(iii)) |
| 닿을 확률 | $h^D_{E,N}(x)$, $h^D_E(x)$ | `hitting-probability-in-a-network`. D 를 벗어나는 순간 E 에 드는 확률. E ⊆ V − D. **여기서 0부터 번호 붙은 실수열의 극한 lim_{N→∞} a_N 의 약속을 정한다** |
| 구간 위의 걷기 | $D_M$, $R_k$, $a_N(k)$, $\rho = q/p$ | `walk-on-an-interval`. R_k 는 0 에서 k 까지의 저항의 합. ρ 는 `martingales-of-the-simple-walk` 에서도 이 뜻이다 |
| 부분합 공식 | $\mathbf{E}(K)$, $\operatorname{net}_\theta(x)$ | `greens-identity-on-a-network`. 𝐄(K) 는 K 의 점에 닿는 이웃의 순서쌍 전체(아이젠슈타인 급수 𝐄_k 와 다르다). net_θ(x) 는 반대칭 함수 θ 의 x 에서 **나가는 양** |
| 전압 | $u_{A,B}$, $u_{a,b}$ | `effective-conductance`. **가정 (F)**: 연결 회로망이고 A, B 는 서로소이며 공집합이 아니고 A 와 V − (A ∪ B) 는 유한하다. A 에서 1, B 에서 0, 나머지에서 조화. 7단원의 확률 u_{2m} 과 다르다 |
| 유효 전도도, 유효저항 | $\operatorname{Ceff}(A, B)$, $\operatorname{Reff}(A, B) = 1/\operatorname{Ceff}(A, B)$ | 같은 항목. V 가 유한이면 A 와 B 를 맞바꾸어도 같다((3)). 원소 하나이면 Ceff(a, b) |
| 벗어날 확률, 돌아올 확률 | $\operatorname{esc}_N$, $\operatorname{ret}_N$, $\operatorname{esc}(a, B)$, $\operatorname{ret}(a, B)$ | `escape-probability-and-effective-conductance`. 앞은 a 로 돌아오기 전에 B 에 닿을 확률 |
| 방문 횟수의 기댓값 | $q^D_n(x, y)$, $G_D(x, y)$ | `voltage-and-expected-visits`. x 에서 출발해 D 를 벗어나기 전에 y 에 있는 횟수. **"그린 함수"라 부르지 않는다**(힐베르트 공간의 G_q, 편미분방정식의 𝔊). 매듭의 G_D(다이어그램의 그래프)와 다르다. [x = a] 는 참이면 1, 거짓이면 0 |
| 에너지 | $\operatorname{En}(f)$, $\operatorname{En}(\theta)$ | `energy-on-a-network`. **함수의 에너지는 B 에서 상수인 함수에만** 정한다. En(θ) 는 저항을 곱해 더한다. 파동방정식의 𝔈, 디리클레 적분 𝔍, 동역학의 역학적 에너지와 다르다. 덧셈 조합론의 덧셈 에너지 E₊(A, B)와 곱셈 에너지 E_×(A, B), 변분법 입문 `geodesics-as-extremals` 의 곡선의 에너지와도 다르다 |
| 경로가 정하는 흐름 | $\theta_\omega$ | 같은 항목 (6). 단순 경로를 따라 1 |
| 단락한 회로망 | $(W, c^\pi)$ | `rayleigh-monotonicity` (4). π : V → W 로 점을 붙인 것. V 는 유한 |
| 층과 절단 | $\lambda$, $\mathbf{P}_k$, $S_k$, $S_k(o)$ | `cut-bound-for-effective-resistance`. 𝐏_k 는 층 k 와 k + 1 을 건너는 순서쌍, S_k 는 그 전도도의 합. S_k(o) 는 D_k(o) 에서 밖으로 나가는 전도도의 합. 대칭군 S_n 이 아니다 |
| 단위 전류의 전위 | $\varphi_{a,b}$, $\theta_{a,b}$ | `unit-current-potential`(V 유한, 연결). **아래첨자 둘을 언제나 적는다.** φ_{a,b}(b) = 0. a = b 이면 0 함수이고 **Reff(a, a) = 0 이지만 Ceff(a, a) 는 정하지 않는다**. 정규밀도 φ(x), 오일러 φ(n) 과 다르다 |
| 통근 시간 | $\mu_{a,b} + \mu_{b,a}$, $h_b$ | `commute-time-identity`. μ 는 마르코프 연쇄 강의의 첫 도달 시간의 기댓값. h_b(x) = μ_{x,b} |
| 한 변의 유효저항 | $\operatorname{Reff}(e)$ | `foster-theorem`. 두 끝점 사이의 유효저항. 그 변의 저항 1/c(e) 와 다르다 |
| 한 변을 바꾼 회로망 | $\tilde c$, $\delta$, $\varepsilon$ | `changing-one-edge` 안에서만. δ 는 더하는 전도도(음수여도 된다) |
| 생성나무의 무게 | $c(e)$, $w(H)$, $\mathsf{ST}_c$, $\mathrm{W}_c$ | `weighted-spanning-trees`. w(H) 는 변의 전도도의 곱, 𝖲𝖳_c 는 생성나무의 집합, W_c 는 무게의 합 |
| 무작위 생성나무 | $\mathrm{P}_c$, $\mathbb{E}_c$ | 같은 항목. 𝖲𝖳_c 위의 확률 w(T)/W_c. 로만체이고 경로 공간의 P^x_n 과 첨자로 구별한다 |
| 두 조각 숲 | $\mathsf{F}(a, b)$, $\mathrm{W}_c(a, b)$ | 같은 항목. a 와 b 를 가르는 성분 둘짜리 숲의 집합과 그 무게의 합. **a 쪽**은 a 가 든 조각의 꼭짓점의 집합. 그래프 이론의 생성 숲(성분마다 나무 하나)이 아니다. 푸리에 변환 𝖥 와 글자가 같다 |
| 나무의 전류 | $\theta_T$ | `kirchhoff-theorem-on-currents`. 나무 T 안의 a 에서 b 로 가는 하나뿐인 경로의 흐름 |
| 고리 지우기 | $\operatorname{LE}(\omega)$, $\operatorname{lv}_\omega(t)$, $t_k$ | `loop-erasure`. lv_ω(t) 는 ω(t) 에 마지막으로 있는 시각. 여기서 "고리"는 되돌아온 토막이고 회로망의 고리 c(x, x) 와 다르다 |
| 걷기의 집합 | $\mathcal{W}_D(x)$, $\mathcal{S}_D(x)$, $m(\alpha)$ | `loop-erased-walk-distribution`. D 를 벗어나는 순간 멈추는 경로와 그 가운데 단순한 것. 마르코프 연쇄의 𝒲_r, 동역학계의 𝒲_f 와 다르다 |
| 고리를 지운 경로의 분포 | $\lambda_{D,N}(\gamma)$, $\lambda_D(\gamma)$, $\mathsf{d}(D)$ | 같은 항목. 뒤는 𝖽(∅) = 1 로 정한 수(D 는 유한)이고 외미분 d 와 다르다. λ_D 는 표현론의 류합의 스칼라 λ_C 와 다르다 |
| 윌슨 알고리즘 | $\rho_0$, $\sigma$, $\operatorname{first}(K)$, $\operatorname{Rcd}(K)$, $q(\boldsymbol{\gamma})$, $T(\boldsymbol{\gamma})$ | `wilson-algorithm`. **뿌리**, **차례**, 기록 전체의 집합, 기록의 확률, 기록이 만드는 나무. 여러 단계의 걷기를 한 확률공간에 두지 않는다 |
| 회로망의 라플라스 행렬 | $\ell_c$, $\mathsf{K}_c$, $\mathsf{k}_c(D)$ | `weighted-matrix-tree-theorem`. ℓ_c(x, y) 는 점의 순서쌍마다의 수(대각은 c_x − c(x, x)), **𝖪_c 는 V = {1, …, r} 일 때만의 행렬**. 𝗄_c(D) = 𝖽(D)·Π_{x ∈ D} c_x 이고 D 의 행과 열만 남긴 행렬식과 같다((1)). 열핵 𝖪_t, 쾨베 함수 𝗄 와 글자가 겹친다 |
| 되돌아올 확률 | $f_n(o)$, $F_N(o)$, $F(o)$ | `recurrent-network`. 처음 돌아오는 시각이 n 일 확률, 그 N 까지의 합, 그 극한 |
| 언젠가 닿을 확률 | $\operatorname{hit}_N(x, o)$, $\operatorname{hit}(x, o)$ | 같은 항목. **시각 0 도 센다**: hit(o, o) = 1 |
| 돌아온 횟수의 기댓값 | $G_N(o)$ | `renewal-equation-for-returns`. p_n(o, o) 를 n = 0 부터 N 까지 더한 것. G_D(x, y) 와 다르다 |
| 무한까지의 유효 전도도 | $\operatorname{Ceff}_r(o)$, $\operatorname{Ceff}_\infty(o)$, $\operatorname{Reff}_\infty(o)$ | `escape-to-infinity`. V 는 무한, 회로망은 연결. **Reff_∞(o) 는 Ceff_∞(o) > 0 일 때만** 정한다 |
| 무한으로 가는 흐름 | $\operatorname{En}_K(\theta)$, $\operatorname{En}_\infty(\theta)$, $\theta_o$, $u_r$, $h$ | `flow-to-infinity`. **En_∞ 는 유한할 때만** 정한다. θ_o 는 전압의 극한이 주는 흐름이고 그것이 하나뿐인 전류라고는 말하지 않는다 |
| 정수 위의 걷기 | $\mathsf{W}_n = \{1, -1\}^{\{1, \dots, n\}}$, $P_n$, $s_t$ | `simple-walk-on-integers`. **ω 는 걸음의 열**이고 s_t(ω) 가 위치이다. P_n 은 이탤릭. 𝖶_n 은 수체의 𝖶_K, p진수의 𝖶_p, 푸리에 변환의 𝖶(s) 와 글자가 겹친다 |
| 경로의 개수, 돌아올 확률 | $N(n, k)$, $u_{2m}$, $f_{2m}$ | 같은 항목, `first-return-of-simple-walk`. s_n = k 인 ω 의 개수, P_{2m}(s_{2m} = 0), 처음 돌아온 시각이 2m 일 확률. f_{2m} 과 6단원 f_n(o) 를 잇는 진술은 없다 |
| 걸음의 열 고치기 | $\omega_{\le t}$, $\omega_{> t}$, $-\omega$, $\overleftarrow{\omega}$ | `simple-walk-on-integers` |
| 최댓값 | $\mathsf{M}_n$ | `walk-reflection-principle`. s_0, …, s_n 의 최댓값. 곱셈 작용소 𝖬_a, 알렉산더 행렬 𝖬_D 와 글자가 겹친다 |
| 투표의 열 | $\mathsf{B}_{p,q}$ | `ballot-theorem`. 1 이 p 개, −1 이 q 개인 열. 민코프스키 한계 𝖡_K 와 글자가 겹친다 |
| 마지막으로 0 에 있는 시각 | $\mathsf{L}_{2m}$ | `last-visit-to-zero`. 행렬군의 국소 로그 𝖫_n 과 글자가 겹친다 |
| 양의 쪽에 있는 시간 | $\mathsf{U}_{2m}$ | `time-on-the-positive-side`. **0 위에 있는 걸음**(s_{t−1} > 0 이거나 s_t > 0)의 개수. 힐베르트 공간의 𝖴_E 와 글자가 겹친다 |
| 아크사인 법칙 | $\mathsf{A}(x)$, $K_m(a, b)$, $r_{m,k}$ | `arcsine-law`. 𝖠 는 0 ≤ x ≤ 1 에서의 누적함수. 힐베르트 공간의 𝖠_q 와 글자가 겹친다 |
| 역사의 자료 | $Z_0, \dots, Z_N$, $Z_{\le t}$ | `finite-martingale`. **시각 t 까지로 정해진다**는 Z_{≤t} 의 함수라는 뜻이다 |
| 멈춤 시각 | $\tau$, $M_\tau$, $\min\{\tau, t\}$, $\tau_D$ | `optional-stopping-theorem`. τ ≤ N 이다. τ_D 는 `harmonic-functions-and-martingales` 에서 D 를 처음 벗어나는 시각(없으면 N). 대척·꼬임의 τ 와 다르다 |
| 벗어나는 시간의 기댓값 | $e(x)$ | `harmonic-functions-and-martingales` (4). e(x) = Σ_{y ∈ D} G_D(x, y) 이고 D 밖에서 0 |

- **항목 안에서만 쓰는 이름**: `half-line-and-tree-networks` 의 R⁺_r, R⁻_r; `lattice-walks-in-dimension-one-and-two` 의 Q_r; `lattice-walk-in-dimension-three` 의 P(좌표가 모두 0 이상인 점의 집합)와 θ; `voltage-and-expected-visits` 의 W_N, J^{x,y}_N; `eliminating-a-vertex-of-a-network` 의 κ; `effective-conductance` (6)의 κ(상수배); `loop-erased-walk-distribution` 의 Q_τ, D_k; `martingales-of-the-simple-walk` 의 a_N, c_N, w, L.

## 용어

- **n걸음 경로의 두 뜻**: 1–6·8단원에서는 이웃으로 이어진 **점의 열** ω : {0, …, n} → V(`weighted-network`)이고, `simple-walk-on-integers` 에서는 걸음의 열 ω 가 정하는 **위치의 열** s_0(ω), …, s_n(ω) 이다. 7단원의 ω 는 점의 열이 아니다. 마르코프 연쇄 강의의 n단계 경로는 이웃인지와 관계없이 상태의 열 전부이다. 점이 되풀이되지 않는 것은 **단순 경로**이고 그래프의 "경로"가 이것에 해당한다.
- **회로망의 갈래**: 연결 회로망, 단위 전도도 회로망, 줄 회로망(반직선·직선·구간), 부분회로망(`rayleigh-monotonicity`), **지운 회로망**(점 하나를 지우고 이웃 사이의 전도도를 고친 것), **붙인 회로망**(점의 집합의 교집합에서 붙인 것).
- **x 에서 조화, D 에서 조화**(`harmonic-function-on-a-network`)는 이웃의 가중평균과 값이 같다는 뜻이다. 열린집합 위의 조화함수와 다르다. **회로망의 최대 원리**(`maximum-principle-on-a-network`), 회로망의 디리클레 문제(`hitting-probability-in-a-network` (4)), **회로망의 디리클레 원리**(`dirichlet-principle-on-a-network`)도 편미분방정식·벡터 미적분의 같은 이름과 다른 정리이다. 인용할 때 "회로망의"를 붙인다.
- `greens-identity-on-a-network` 의 제목은 **회로망의 부분합 공식**이다. 그린 정리·그린 항등식, 급수의 부분합 공식(`summation-by-parts`)과 다르다.
- **흐름**(`energy-on-a-network`)은 A 에서 B 로의 반대칭 함수이고 미분방정식의 흐름과 다르다. **세기**는 A 에서 나가는 양의 합, **단위 흐름**은 세기가 1 인 것, **단위 전류**는 전압이 주는 전류를 세기 1 로 맞춘 것이다. **무한으로 가는 흐름**은 B 가 없는 것이다.
- **전압**은 A 에서 1, B 에서 0 인 함수(u), **전위**는 단위 전류가 흐를 때의 함수(φ_{a,b})이다.
- **다리**는 `effective-resistance-examples` (5)의 휘트스톤 다리에만 쓴다. 지우면 연결이 끊어지는 변을 이 이름으로 부르지 않는다.
- **레일리의 단조성**(`rayleigh-monotonicity`)과 레일리 몫, **윌슨 알고리즘**(`wilson-algorithm`)과 정수론의 윌슨 정리는 다르다.
- **되돌아오는 회로망, 되돌아오지 않는 회로망**(recurrent, transient. `recurrent-network`)은 **연결 회로망에만** 쓴다. 재귀 함수의 "재귀", 마르코프 연쇄의 일시적인 상태와 낱말을 나눴다. 유한한 연결 회로망은 언제나 되돌아온다.
- **갱신 등식**이라는 이름이 두 곳에 있다: `renewal-equation-for-returns` (1)(회로망)과 `first-return-of-simple-walk` (3)(정수 위의 걷기). 인용할 때 항목을 함께 적는다.
- **반사 원리의 세 뜻**: `walk-reflection-principle` 의 **걷기의 반사 원리**, 조화함수의 반사(편미분방정식 입문), 계산 가능성 2 의 반사 원리.
- **걷기의 투표 정리**(`ballot-theorem`): "끝까지 앞선다"는 모든 t ≥ 1 에서 s_t > 0, "뒤지지 않는다"는 s_t ≥ 0. 게임이론의 투표 규칙과 관계없다.
- **마팅게일**(`finite-martingale`)은 이산 확률공간 위의 **유한한 열** M_0, …, M_N 이다. 조건부 기댓값을 대상으로 두지 않고 시각 t 까지로 정해지는 사건 A 마다의 등식 𝔼(M_{t+1}χ_A) = 𝔼(M_tχ_A) 로 정의한다. **하방 마팅게일**(submartingale)은 이것이 ≥ 인 것이다. 상방 마팅게일은 정의하지 않았다.
- **멈춤 시각**(`optional-stopping-theorem`)은 계산 가능성의 정지 문제, 정보이론의 멈춤과 다르다. **두브의 최대 부등식**(`doob-maximal-inequality`)은 회로망의 최대 원리와 다르다.
- **회로망의 리우빌 성질**(`bounded-harmonic-functions-on-recurrent-networks` 의 별칭)은 "유계인 조화함수는 상수"이다. 복소해석과 조화함수의 리우빌 정리, 리우빌 수와 다르다.
- 볼록다포체와 격자점 세기(`convex-polytopes-and-lattice-points.md`)와 겹치는 것: D_r(o) 와 마방진의 다포체 D_r(`magic-square-counting`)은 다르다.
- 계산 복잡도 입문(`computational-complexity-intro.md`)과 겹치는 것: 불 **회로**는 회로망과 관계없다. 언어의 모임 𝖫 은 첨자가 없고 여기의 𝖫_{2m} 과 다르다.
- 고전역학의 수학(`classical-mechanics-intro.md`)과 겹치는 것: **되돌아오는 점**(`recurrence-in-bounded-invariant-sets`)은 사상의 반복에 관한 말이고 되돌아오는 회로망과 다르다.
- 리만 기하 입문(`riemannian-geometry-intro.md`)과 겹치는 것: 그 강의의 **고리**(`homotopy-of-nearby-loops`)는 닫힌 연속 경로이고 회로망의 고리와 다르다.
- 수리금융 입문(`mathematical-finance-intro.md`)과 겹치는 것: 유한 시각의 **상방 마팅게일**과 두브 분해는 `finite-supermartingale`, **최적 정지**는 `optimal-stopping-in-finite-time`, 오른쪽으로 갈 확률이 p 인 걷기의 반사 원리는 `weighted-reflection-principle` 에 있다. 역사의 자료와 멈춤 시각은 이 강의의 것을 그대로 쓴다. 그 강의의 시장의 전략과 이득은 `finite-martingale` (4)의 판돈을 자산마다 적은 꼴이다.
- 약해와 소볼레프 공간 입문(`sobolev-spaces-intro.md`)과 겹치는 것: **디리클레 원리**(`dirichlet-principle-with-existence`)는 𝐇¹(Ω) 의 원소의 에너지에 관한 것이다.
- 측도론적 확률론(`measure-theoretic-probability.md`)과 겹치는 것: σ-대수의 **여과**에 대한 마팅게일은 `filtration-and-martingale`, 그 선택적 멈춤과 최대 부등식은 `optional-sampling-theorem` 이다. 별칭이 "콜모고로프의 부등식"인 `doob-maximal-inequality` 와 그 강의의 **콜모고로프의 최대 부등식**(`convergence-of-random-series` (1))은 다른 진술이다.
- (다른 강의와의 겹침) 열대기하 입문(`tropical-geometry-intro.md`)의 회로망의 칩 배치·야코비 군은 이 강의의 회로망과 라플라스 행렬을 쓰고, 통계역학과 스며들기 입문(`statistical-mechanics-intro.md`)의 스며들기는 변의 무게가 없는 격자의 것이다.

## 증명되어 번호로 인용하는 것

랜덤워크와 전기회로망 1단원(회로망과 무작위 걷기)에서 증명되어 번호로 인용하는 것: `weighted-network`의 (1)–(6) (**회로망**·**n걸음 경로**·**연결 회로망**·**바깥 이웃**. (1) 이웃과 합 (i)–(iii) (2) 경로와 D_r (i)–(iv) (3) 유한한 부분집합 덮기 (4) 바깥 이웃이 있다 (5) 그래프와의 관계 (i)(ii) (6) 이름 바꾸기), `examples-of-networks`의 (1)–(4) ((1) 그래프, c_V = 2|E| (2) 줄 회로망 (i)–(iii) (3) 격자 (i)–(iii) (4) 나무 (i)–(iii)), `path-space-of-a-network`의 (1)–(8) ((1)(i)(ii) 확률공간 (2) 앞부분만 보기 (3) 첫걸음 (4) 자르기 (i)(ii) (5) n 걸음 뒤의 확률 (i)–(iii) (6) 거꾸로 읽기 (i)(ii) (7) 전이행렬 (8) 이름 바꾸기), `finite-networks-and-reversible-chains`의 (1)–(5) ((1) 갈 수 있다 (2) 에르고딕 ⇔ 연결 (3)(i)(ii) 고정 확률벡터 c_j/c_V (4) 가역 연쇄에서 회로망으로 (i)–(iii) (5) 그래프 위의 무작위 걷기), `harmonic-function-on-a-network`의 (1)–(4) ((1) 평균 (2) 선형 (3) 여러 걸음 뒤의 평균 (4) 유한한 회로망과 L_G), `maximum-principle-on-a-network`의 (1)–(4) ((1) 최대 원리 (2) 유일성 (3) 비교 (4) 안에서 끝값을 가질 때), `hitting-probability-in-a-network`의 (1)–(5) ((1) N 걸음 안에 닿을 확률 (i)–(v) (2) 조화 (3) 유한집합은 벗어난다 (4) 디리클레 문제 (5) 첫 도달 경로 공간과 같다), `walk-on-an-interval`의 (1)–(4) ((1) R_k/R_M (2) k/M (3) 도박꾼의 파산 (4) 반직선에서 0 에 닿을 확률 (i)–(iv)).

랜덤워크와 전기회로망 2단원(전압, 전류, 유효저항)에서 증명되어 번호로 인용하는 것: `greens-identity-on-a-network`의 (1)–(4) ((1) 부분합 공식 (2) 전류 (3) 대칭 (4) 유한한 회로망), `effective-conductance`의 (1)–(7) ((1) 전압과 값의 범위 (2) 제곱의 합 (3) 맞바꾸기 (4) 값이 다른 전압 (5)(i) 고리 (ii) B 안의 전도도 (6) 상수배 (7) 이름), `escape-probability-and-effective-conductance`의 (1)–(6) ((1)(i)(ii) N 걸음의 어림 (2) **esc(a, B) = Ceff(a, B)/c_a** (3) ret = 1 − esc (4) 전압으로 적기 (5) 방향 바꾸기 (6) 두 확률의 비교), `voltage-and-expected-visits`의 (1)–(4) ((1) 방문 횟수 (i)–(iv) (2) c_xG_D(x, y) = c_yG_D(y, x) (3) 단위 전류의 전압 (4) 건넌 횟수), `eliminating-a-vertex-of-a-network`의 (1)–(4) ((1) 회로망이다 (2)(i)(ii) 조화함수 (3) 유효 전도도 (4) 걷기로 읽기), `series-and-parallel-laws`의 (1)–(4) ((1) 병렬 (2) 직렬 (3) 매달린 부분 (4) 이웃이 둘뿐인 점), `star-triangle-transformation`의 (1)–(3) ((1) 별에서 삼각형으로 (2) 삼각형에서 별로 (3) 저항으로 적기), `effective-resistance-examples`의 (1)–(6) ((1) 한 줄 (2) 둘러선 점 (3) 완전그래프 2/n (4) 정육면체 (5)(i)(ii) 휘트스톤 다리 (6) 끝없는 사다리).

랜덤워크와 전기회로망 3단원(에너지와 단조성)에서 증명되어 번호로 인용하는 것: `energy-on-a-network`의 (1)–(6) ((1) 더하는 범위 (2) 함수의 에너지 (3) 흐름 (i)–(iii) (4) **에너지 보존** (5) 전압의 전류 (6) 단순 경로의 흐름), `dirichlet-principle-on-a-network`의 (1)–(3) ((1) 넘치는 몫 (2) 디리클레 원리 (3) 최솟값은 Ceff), `thomson-principle`의 (1)–(4) ((1) 넘치는 몫 (2) **톰슨 원리** (3) 위아래로 끼우기 (4) 단순 경로로 하는 어림), `rayleigh-monotonicity`의 (1)–(4) ((1) 부분회로망 (2) 전도도를 키우기 (3) 두 집합을 키우기 (4) 점을 붙이기), `cut-bound-for-effective-resistance`의 (1)–(4) ((1) S_k > 0 (2) Reff ≥ ΣS_k⁻¹ (3) 등호 (4) 걸음 수로 나눈 층).

랜덤워크와 전기회로망 4단원(통근 시간과 포스터 정리)에서 증명되어 번호로 인용하는 것: `unit-current-potential`의 (1)–(6) ((1) 있고 하나뿐이다 (i)–(iii) (2) 값의 범위 (3) 나가는 양 (4) 중첩 (5) 상반성 (6) 푸아송 문제), `effective-resistance-metric`의 (1)–(4) ((1) 거리이다 (2) 전위를 유효저항으로 (3) 삼각부등식의 등호 (4) 경로의 저항), `commute-time-identity`의 (1)–(3) ((1) 기대 시간의 나가는 양 (2) **통근 시간 = c_V·Reff(a, b)** (3) 그래프이면 2|E|·Reff(a, b)), `hitting-times-from-effective-resistances`의 (1)–(5) ((1) 첫 도달 시간 (2) 순환 등식 (3) 건너갈 길이 하나뿐인 변 (4) 귀환 시간 c_V/c_a (5) 대칭인 회로망), `foster-theorem`의 (1)–(3) ((1) Σc(e)Reff(e) = |V| − 1 (2) 그래프 (3) 평균으로 읽기 (i)–(iii)), `changing-one-edge`의 (1)–(4) ((1) 모든 유효저항 (2) 바꾼 두 점 (3) 지워도 연결일 조건 (4) 늘릴 때와 줄일 때), `commute-time-examples`의 (1)–(5) ((1) 한 줄 (2) 둘러선 점 (3) 완전그래프 (4) 정육면체 (5) 별 모양).

랜덤워크와 전기회로망 5단원(무작위 생성나무와 전류)에서 증명되어 번호로 인용하는 것: `weighted-spanning-trees`의 (1)–(5) ((1)(i)(ii) 유한하고 양수 (2) 전도도가 모두 같을 때 (3)(i)(ii) 고리와 상수배 (4) 변 하나 빼고 더하기 (i)–(iv) (5) 이름), `kirchhoff-theorem-on-currents`의 (1)–(3) ((1) **단위 전류는 나무의 전류의 평균** (2) 전위는 두 조각 숲으로 (3) Reff(a, b) = W_c(a, b)/W_c), `edge-probability-in-a-random-spanning-tree`의 (1)–(4) ((1) **P_c(e ∈ T) = c(e)Reff(e)** (2) 합 (3) 반드시 드는 변 (4)(i)(ii) 전도도를 바꿀 때), `loop-erasure`의 (1)–(5) ((1) 유한 번에 끝난다 (2) 단순 경로 (3)(i)(ii) 걸음 수 (4) 쪼개기 (5)(i)(ii) 첫 조각 떼기), `loop-erased-walk-distribution`의 (1)–(5) ((1) 무게의 합 (2)(i)(ii) 곱의 공식 (3) 합은 1 (4)(i)(ii) G_D(y, y) 와 𝖽 (5) 행렬식의 비), `wilson-algorithm`의 (1)–(6) ((1) 끝난다 (2) 생성나무가 나온다 (3) 기록과 나무의 전단사 (4) 기록의 확률 (5) **T 가 나올 확률은 w(T)/W_c** (6) 무작위 생성나무 안의 경로), `weighted-matrix-tree-theorem`의 (1)–(4) ((1) 행렬식 (2) **무게 행렬-나무 정리** (3) 전도도가 1 이면 `matrix-tree-theorem` (4) 두 점의 행과 열을 지우기), `random-spanning-tree-examples`의 (1)–(4) ((1) 완전그래프의 변 2/n (2) 사이클 (3) 정육면체의 변 7/12 (4) 완전그래프의 경로의 길이 (i)–(iii)).

랜덤워크와 전기회로망 6단원(무한 회로망과 폴리아 정리)에서 증명되어 번호로 인용하는 것: `recurrent-network`의 (1)–(5) ((1) 유한한 시각까지의 확률 (i)–(iii) (2) 정하는 자료 (3) 동치 조건 (i)–(iii) (4) 유한한 회로망 (5) 첫 도달 경로 공간), `renewal-equation-for-returns`의 (1)–(5) ((1) 갱신 등식 (2) 두 부등식 (3) **되돌아온다 ⇔ Σp_n(o, o) 가 발산한다** (4) 방문 횟수 (5)(i)(ii) 점에 따르지 않는다), `escape-to-infinity`의 (1)–(5) ((1)(i)(ii) 극한 (2) 키우는 방법에 따르지 않는다 (3) **1 − F(o) = Ceff_∞(o)/c_o** (i)–(iii) (4) 되돌아오지 않을 때 (5) 고리·상수배·이름 (i)–(iii)), `comparison-of-infinite-networks`의 (1)–(4) ((1) 유효 전도도의 비교 (2) 되돌아옴의 비교 (3) 상수배로 끼우기 (4) 유한 개의 변), `flow-to-infinity`의 (1)–(5) ((1)(i)(ii) 전압의 극한 (2) 흐름이 있으면 (3) θ_o (4) **되돌아오지 않는다 ⇔ 에너지가 유한한 단위 흐름이 있다** (5) 한 길로 가는 흐름), `half-line-and-tree-networks`의 (1)–(4) ((1) 반직선 (2) 나무 (3) 직선 (4) 치우친 걷기), `lattice-walks-in-dimension-one-and-two`의 (1)–(4) ((1)(i)(ii) 1차원 (2) 2차원 (3) 걸음의 열 (4) 원점에 있을 확률), `lattice-walk-in-dimension-three`의 (1)–(3) ((1) 단위 흐름 (2) 에너지는 3/4 이하 (3) 돌아오지 않을 확률은 2/9 이상), `polya-theorem`의 (1)–(3) ((1) **폴리아 정리** (2)(i)(ii) 확률로 읽기 (3) 전도도를 바꾸어도).

랜덤워크와 전기회로망 7단원(정수 위의 걷기)에서 증명되어 번호로 인용하는 것: `simple-walk-on-integers`의 (1)–(7) ((1)(i)(ii) 한 걸음 (2) 개수 N(n, k) (3) 등식 (i)–(iii) (4)(i)(ii) 자르기 (5) 뒤집기 (i)–(iii) (6) u_{2m} (i)–(iv) (7) 공정한 부호의 합), `walk-reflection-principle`의 (1)–(5) ((1) 반사 (2) 최댓값의 꼬리 (3) 최댓값의 분포 (4) 처음 닿는 시각 (5) 닿지 않을 확률의 어림), `ballot-theorem`의 (1)–(4) ((1) 정한 위치에서 끝나는 경로 (2) (p − q)/(p + q) (3) 뒤지지 않을 확률 (4) 카탈란 수), `first-return-of-simple-walk`의 (1)–(6) ((1) f_{2m} (2)(i)(ii) 돌아오지 않을 확률은 u_{2m} (3) 갱신 등식 (4) 2m 까지 돌아올 확률 (5) 횟수 (6) 기다리는 시간), `last-visit-to-zero`의 (1)–(4) ((1) u_{2k}u_{2m−2k} (2) 합은 1 (3)(i)(ii) 대칭과 모양 (4) 뒤쪽 절반), `time-on-the-positive-side`의 (1)–(3) ((1) 두 쪽 가운데 하나 (2) u_{2k}u_{2m−2k} (3) 𝖫_{2m} 과 같은 분포), `arcsine-law`의 (1)–(6) ((1) 한 항의 어림 (2) 𝖠 (3) 가운데 합 (4) 극한 (5) 구간 (6) **아크사인 법칙**).

랜덤워크와 전기회로망 8단원(유한 시각의 마팅게일)에서 증명되어 번호로 인용하는 것: `finite-martingale`의 (1)–(7) ((1) 시각 t 까지로 정해지는 것 (i)–(iv) (2) 조건부 기댓값 (3) 시각과 곱 (i)–(iii) (4) 판돈 (5)(i)(ii) 절댓값과 제곱 (6) 일차결합 (7)(i)(ii) 서로 독립인 확률변수의 합), `optional-stopping-theorem`의 (1)–(4) ((1) 멈춤 시각 만들기 (i)–(iii) (2) 멈춘 과정 (3) **선택적 멈춤 정리** (i)–(iii) (4) 거꾸로), `martingales-of-the-simple-walk`의 (1)–(5) ((1) 세 마팅게일 (i)–(iii) (2) 멈춘 자리 (i)–(iii) (3) 두 벽 (i)–(iv) (4) 극한 (5) `gamblers-ruin` 과 같다), `doob-maximal-inequality`의 (1)–(3) ((1)(i)(ii) 부등식 (2) 독립인 합 (3) 정수 위의 걷기), `harmonic-functions-and-martingales`의 (1)–(4) ((1) 한 걸음의 평균 (2) 멈춘 과정 (i)–(iii) (3)(i)(ii) 디리클레 문제를 마팅게일로 (4)(i)(ii) 벗어나는 시간), `bounded-harmonic-functions-on-recurrent-networks`의 (1)–(5) ((1) 한 점에 닿을 때까지 (2) 되돌아오는 회로망의 유계 조화함수 (i)–(iii) (3) 판정 (4) 1·2차원의 격자에서 아래로 유계인 조화함수 (5) 되돌아오지 않는 예 𝖳_{2,2}).
