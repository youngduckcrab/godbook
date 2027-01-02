# 표기와 약속: 확률과정 입문

강의 `stochastic-processes-intro` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에, 이 사이트에 없는 도구는 [`missing-tools.md`](missing-tools.md) 에 있다. 이산 확률공간·기댓값·분포는 `discrete-probability.md`, 유한 상태의 연쇄는 `markov-chains.md`, 회로망 위의 걷기와 유한 시각의 마팅게일은 `random-walks-and-electric-networks.md`, 집합대수 위의 확률과 적분은 `ergodic-theory-intro.md` 를 따른다.

## 강의 전체에서 지킨 것

- 8단원 59개 항목이고 분야는 모두 probability 이다. **받아들이는 사실을 새로 두지 않았고 선택(가산·의존 선택 포함)을 쓰지 않았다.**
- **시각의 집합 T 와 상태의 집합 S 는 언제나 가산이다.** 확률은 경로 공간 S^T 의 집합대수 𝒞_{T,S}(유한 개의 시각으로 정해지는 집합 전체) 위에만 둔다(`path-space-over-countable-times`). σ-대수로 넓히지 않는다. 연속시간에서도 시각의 집합은 0 이상인 실수로 된 가산집합 𝒯 이고 0 ∈ 𝒯 이다. 모든 실수 시각은 거의 모든 경로의 모양에서 되찾는다($\overline{N}_t$, $\overline{X}_t$).
- **모든 사건에 확률이 있다고 말하지 않는다.** 𝒞_{T,S} 밖의 집합은 지시함수가 적분가능할 때만 "E 의 확률이 정해진다"고 하고(`events-with-determined-probability`), 쓰는 사건마다 그것을 보인다. **거의 확실히**는 예외인 경로의 집합이 P-영집합이라는 뜻이다.
- **가산 개를 한꺼번에 다룰 때에는 급수 표현의 족을 준다**(`expectation-on-a-path-space`). 하나하나가 적분가능하다는 것만으로 합집합·극한·"거의 확실히 모든 k 에서"를 말하지 않는다. 적분가능한 유한 시각의 함수들은 표준 급수 표현이 그런 족이고((5)(i)), 𝒞_{T,S} 의 원소로 된 사건열은 족을 따로 주지 않아도 된다(`events-with-determined-probability` (3)).
- **𝔼(f) = ∞ 는 값이 0 이상인 유한 시각의 함수에만 쓴다.** 기다림의 평균은 꼬리의 합 Σ_{n≥0} P(τ > n) ∈ [0, ∞] 로 정한다(𝔼(τ), m_ν(τ), m_i, 전체 자손 수의 평균 M).
- **다른 경로 공간에서 나타난 연쇄·포아송 과정·연속시간 연쇄**는 유한 시각의 확률이 같고 사건 {Y_t = a} 들의 급수 표현의 족이 주어진 함수의 족이다. 그러면 확률, 기댓값, 거의 확실한 성질이 `independent-coordinates-and-transfer` (3)으로 옮겨진다.
- 좁게 잡은 것: 함수로서의 조건부 기댓값은 이산 확률공간에서만 정한다(경로 공간에서는 `conditional-expectation-as-a-function` (8)(ii)의 M_n 까지). 갱신 과정의 간격은 자연수이다. 연속시간 연쇄는 **떠나는 비율이 위로 유계**인 것만이다. 포아송 과정의 특성화는 시각이 이진 시각일 때이다. M/M/1 의 기다리는 시간은 처음 분포가 정상분포인 줄 뒤에 선 손님의 것이다.
- 이름은 "포아송 과정"(푸아송이 아니다), "되돌아오는 상태"(재귀적이 아니다), "정상분포", "비율행렬"로 쓴다.

## 표기

### 경로 공간과 연쇄 (1단원)

| 뜻 | 표기 | 비고 |
|---|---|---|
| 경로 공간, 좌표 | $S^T$, $X_t(x) = x(t)$ | `path-space-over-countable-times`. 경로는 x |
| 유한 시각으로 정해지는 집합 | $[W]_F$, $[u]$, $\mathcal{C}_{T,S}$ | 같은 항목. F 는 T 의 유한 부분집합, W ⊆ S^F. 에르고딕 이론의 [W]_n, 𝒞_S 와의 일치는 (7) |
| 일관된 족 | $(\pi_F)$ | 같은 항목. **아래 첨자가 유한집합**이다. 정상분포 π, 짝짓기 함수 π 와 다르다 |
| S^F 를 세는 단사 | $c_F$ | 같은 항목 (1)(iv). 한꺼번에 정해 둔다. 표준 급수 표현이 이것을 쓴다 |
| 독립인 결합 | $Q$, $\operatorname{pr}$, $\operatorname{pr}'$ | `independent-coordinates-and-transfer` (2). (i)은 시각이 달라도 되고 (ii)는 시각이 같을 때. **Q 는 확률이다.** 행렬 Q 는 `uniformized-transition-semigroup` (5)(iii)에서만 |
| 전이함수, n단계 전이확률 | $p(i, j)$, $p_n(i, j)$, $\nu p$, $pf$ | `markov-chain-on-countable-states`. 분포 ν 는 왼쪽, 함수 f 는 오른쪽에 곱한다. 튜링 기계와 오토마톤의 전이함수와 다르다 |
| 연쇄의 확률 | $P_\nu$, $P_i$, $\mathbb{E}_\nu$, $\mathbb{E}_i$ | 같은 항목. 시각은 **0 부터**. Ω = S^{ℤ≥0} |
| 이동 | $\operatorname{sh}_m$ | 같은 항목. sh_m(x)(t) = x(m + t). 에르고딕 이론의 shift(첫 글자의 번호가 1)와 같은 일을 한다 |

### 분기과정 (2단원, 4단원의 마지막 항목)

| 뜻 | 표기 | 비고 |
|---|---|---|
| 자손 분포, 거듭 합성곱 | $\rho$, $\rho^{*i}$ | `galton-watson-process`. ρ^{*0} = δ_0. 블록 설계의 f^{∗j}(군 위의 합성곱)와 공간이 다르다 |
| 세대의 크기 | $Z_n$ | 같은 항목. p(i, j) = ρ^{*i}(j). 8단원의 들르는 상태 Z_n 과 글자가 같다 |
| 생성함수 | $G_\mu$, $f = G_\rho$, $f_n$ | `generating-function-of-a-generation`. [0, 1] 위에서만. f_n 은 f 를 n번 합성한 것이고 f_n(i, j) 가 아니다 |
| 자손 수의 평균과 분산 | $m_\rho$, $\sigma_\rho^2$ | `mean-and-variance-of-a-generation`. m_ρ ∈ [0, ∞] |
| 멸종 확률 | $q$ | `extinction-probability`. f 의 [0, 1] 에서의 가장 작은 고정점. 여사건의 확률 q 가 아니다 |
| 임계 분기과정, 생존 확률 | $P_1(Z_n > 0)$ | `critical-branching-survival`. m_ρ = 1. "임계"만 떼어 쓰지 않는다. 임계인데 거의 확실히 멸종하는 것은 ρ(1) < 1 일 때 |
| 전체 자손 수 | $W$ | `total-progeny-of-a-branching-process`. 처음에 있던 사람도 센다 |
| 정규화한 세대의 크기 | $M_n = Z_n/m^n$, $M_\infty$, $\varphi(\lambda)$ | `limit-of-the-normalized-generation-size`. 0 < m_ρ < ∞. 문헌의 W 를 쓰지 않는다. φ(λ) = 𝔼_1(exp(−λM_∞)) |

### 마팅게일과 집중 부등식 (3·4단원)

| 뜻 | 표기 | 비고 |
|---|---|---|
| 마팅게일, 하방, 상방 | $(M_n)_{n \ge 0}$ | `martingale-on-a-path-space`. 조건 (c)는 [u] 마다의 등식. **상방 마팅게일**(supermartingale)은 여기서 처음 정했다. 유한 시각의 것과의 관계는 (1) |
| 양의 부분, 음의 부분 | $z^+$, $z^-$ | z^+ 는 같은 항목, z^- 는 `upcrossing-inequality` |
| 함수로서의 조건부 기댓값 | $\mathbb{E}(X \mid Y)$, $\Omega_Y$ | `conditional-expectation-as-a-function`. 확률 0 인 조각에서는 0. 그래서 등식을 **Ω_Y 위에서** 말한다 |
| 멈춤 시각, 멈춘 값, 멈춘 과정 | $\tau$, $M_\tau$, $M_{\min\{\tau, n\}}$ | `stopping-times-on-a-path-space`. 값 ∞ 를 허락하고, τ = ∞ 이면 M_τ = 0. 유한 시각의 τ ≤ N 과의 관계는 (1)(iii) |
| 멈춤 시각의 평균 | $\mathbb{E}(\tau)$ | 같은 항목. 5단원의 $m_\nu(\tau)$ 와 같은 꼴 |
| 상향 교차의 횟수 | $U_N[a, b]$, $U_N^M[a, b]$ | `upcrossing-inequality`. a < b |
| 마팅게일의 극한 | $M_\infty$ | `martingale-convergence-theorem`. 실수로 수렴하지 않는 경로에서는 0 |
| 꼭짓점마다(변마다) c 이하로 변한다 | (말로) | `concentration-of-the-chromatic-number`. 문헌의 vertex/edge Lipschitz |
| 폴리아 항아리 | $(R_n, B_n)$, $M_n$, $U$ | `polya-urn`. 처음에 빨강 a개, 파랑 b개. U 는 비율의 극한 |

### 되돌아옴과 정상분포 (5·6단원)

| 뜻 | 표기 | 비고 |
|---|---|---|
| 멈춘 자리, 멈춘 뒤의 경로 | $X_\tau$, $\operatorname{sh}_\tau$ | `strong-markov-property`. τ < ∞ 인 경로에서만. "**시각 τ 까지로 정해진다**"도 이 항목 |
| 이어 붙인 멈춤 시각 | $\sigma + \tau \circ \operatorname{sh}_\sigma$ | 같은 항목 (1)(iii) |
| 첫 도달 시각, r번째 도달 | $T_D$, $T_j$, $T_D^{(r)}$ | 같은 항목 (1)(ii)(iv). **시각 0 을 세지 않는다**(T_D ≥ 1) |
| 처음 도달할 확률, 도달할 확률, 방문의 합 | $f_n(i, j)$, $F(i, j)$, $G(i, j)$ | `recurrent-and-transient-states`. G 는 n = 0 부터 더한다 |
| 기다림의 평균, 평균 귀환 시각 | $m_\nu(\tau)$, $m_i(\tau)$, $m_i = m_i(T_i)$ | 같은 항목. **양으로 되돌아온다**는 되돌아오고 m_i < ∞, **영으로 되돌아온다**는 되돌아오고 m_i = ∞ |
| 방문 횟수 | $V_j$ | `number-of-visits-to-a-state`. **시각 0 을 세지 않는다.** 마르코프 연쇄 강의의 V_y 와 다르다 |
| 갈 수 있다, 서로 오간다, 류, 기약 | $i \to j$, $i \leftrightarrow j$ | `communicating-classes`. n = 0 도 허락한다. **닫힌 집합**은 "p 에 대하여"의 말이다 |
| 정상측도, 정상분포, 상세 균형 | $\gamma$, $\pi$ | `stationary-distribution`. 정상측도의 값은 유한하지만 합은 ∞ 일 수 있다 |
| 소풍의 측도 | $\gamma_k$ | `excursion-measure`. 시각 0 은 세고 돌아온 시각은 세지 않는다. k 가 되돌아오지 않으면 정상측도라고 하지 않는다 |
| 주기 | $R(i)$, $d(i)$ | `period-of-a-state`. R(i) = ∅ 이면 정하지 않는다. 기약이면 **연쇄의 주기** |
| 0에서 막힌 걷기 | $q = a/b$ | `stationary-distribution` (5)(ii). 멸종 확률 q, 비율행렬 q 와 다르다 |
| 갱신: 간격의 분포, 꼬리, 평균, 이음매일 확률 | $f$, $\overline{F}(a)$, $\mu$, $u_n$ | `integer-renewal-theorem`. $\overline{F}(a) = \sum_{k > a} f(k)$ |
| 간격, 이음매, 갱신 횟수, 나이, 남은 시간 | $\xi_i$, $R_k$, $K_n$, $A_n$, $B_n$ | `renewal-counts-and-inspection-paradox`. A_n ≥ 0, B_n ≥ 1 |
| 머문 횟수 | $N_{j,n}$ | `long-run-frequencies-of-a-chain`. 시각 0, …, n − 1. **시각 0 을 센다** |

### 포아송 과정 (7단원)

| 뜻 | 표기 | 비고 |
|---|---|---|
| 실수 시각의 가산집합 | $\mathcal{T}$, $\mathcal{T}'$, $\mathcal{T}^*$ | `poisson-process`. 0 ∈ 𝒯. **위상 𝒯 가 아니다** |
| 포아송 과정의 확률 | $\pi^\lambda_F$, $P_{\lambda,\mathcal{T}}$, $N_t$ | 같은 항목. λ ≥ 0 은 **비율**. λ = 0 도 허락한다 |
| 이진 시각 | $D$, $t^+_m$, $t^-_m$ | `arrival-times-of-a-poisson-process`. t^±_m 은 t 와 **다른** 2^{−m} 의 정수배이다. 5단원의 상태의 집합 D 와 다르다 |
| 도착 시각, 모든 실수 시각의 횟수 | $T_n$, $\overline{N}_t$ | 같은 항목. D ⊆ 𝒯, λ > 0. **셈 경로**가 아닌 x 에서는 T_n = n 으로 둔다 |
| 대기시간 | $W_n = T_n - T_{n-1}$ | `exponential-waiting-times` (5) |
| 서로 독립이고 지수분포를 따른다 | $Y_i$ | 같은 항목. 이진 시각에서의 꼬리의 곱으로 정한다. 밀도로 정한 지수분포와의 일치는 (2) |
| 대기시간의 합, 센 횟수 | $U_n$, $M_t$ | `poisson-counts-from-waiting-times`. M_t 는 마팅게일이 아니다 |
| 표 | $\eta_i$, $\varepsilon_i$ | `superposition-and-thinning`. marks. η_i 로 솎아내고, ε_i 는 겹친 과정에서 출처를 적은 것 |
| 사건의 조건부 확률 | $P(E \mid H)$ | `arrivals-given-the-count`. 두 사건의 확률이 정해지고 P(H) > 0 일 때 |

### 연속시간 연쇄와 대기행렬 (8단원)

| 뜻 | 표기 | 비고 |
|---|---|---|
| 비율행렬, 떠나는 비율 | $q(i, j)$, $q_i = -q(i, i)$ | `uniformized-transition-semigroup`. q_i 가 **위로 유계**라는 것이 정의에 들어 있다. 별명 생성행렬(선형부호의 생성행렬과 다르다) |
| 균등화 상수, 균등화한 전이함수 | $c$, $R^{(c)} = \delta + q/c$ | 같은 항목. c > 0, 모든 i 에서 q_i ≤ c. 이산 값매김환의 균등화원과 다른 말이다 |
| 전이 반군 | $\Pi_t$, $v\Pi_t$, $\Pi_t g$ | 같은 항목. c 에 관계없다((1)(ii)). 절대합가능한 v, 유계인 g 에 쓰는 것은 `kolmogorov-equations` |
| 연속시간 연쇄의 확률 | $P^q_\nu$, $P^q_i$, $\pi^{\nu,q}_F$ | `continuous-time-markov-chain` |
| 계단 경로, 모든 실수 시각의 상태, 뛰는 시각 | $\overline{X}_t$, $J_n$ | 같은 항목 (6). D ⊆ 𝒯. J_0 = 0 이고 J_n = ∞ 일 수 있다 |
| 뜀의 전이함수 | $\widehat{q}$ | `holding-times-and-jump-chain`. q_i = 0 이면 $\widehat{q}(i, i) = 1$. 푸리에 변환의 모자와 관계없다 |
| 들르는 상태, 머무는 시간 | $Z_n$, $H_n$ | 같은 항목. H_n 은 Z_{n−1} 에 머문 시간. J_n = ∞ 이면 Z_n = Z_{n−1} |
| 출생–사망 과정 | $\lambda_n$, $\mu_n$, $\gamma(n)$, $\rho_n$ | `birth-death-process`. μ_0 = 0. γ(n) 은 정상측도, Σρ_n 은 되돌아오는지를 가른다 |
| 이용률 | $r = \lambda/\mu$ | `m-m-1-queue`. 문헌의 ρ 를 쓰지 않는다. M/M/s 의 창구의 수는 $s_0$ |
| 기다리는 시간, 체류 시간 | $W$, $V$ | 같은 항목 (3). V 는 일을 보는 시간까지 센다 |
| 떠난 손님까지 세는 연쇄 | $\widetilde{q}$, $\widetilde{P}_\nu$, $(X_t, K_t)$ | `burke-theorem` |
| 도착과 떠남의 기록 | $a_i$, $d_i$, $w_i$, $A(t)$, $L(t)$, $W$ | `littles-law`. 확률이 없다. W 는 머문 시간의 평균 |

## 강의 안에서 뜻이 여럿인 글자

| 글자 | 뜻 |
|---|---|
| $W$ | 전체 자손 수(`total-progeny-of-a-branching-process`), 기다리는 시간(`m-m-1-queue`), 머문 시간의 평균(`littles-law`), [W]_F 의 집합. W_n 은 대기시간 |
| $Z_n$ | 세대의 크기(`galton-watson-process`), 들르는 상태(`holding-times-and-jump-chain`), 역사의 자료(`conditional-expectation-as-a-function` (7)) |
| $q$ | 멸종 확률, a/b(`stationary-distribution` (5)), 1 − p(`superposition-and-thinning`), 비율행렬 |
| $\rho$ | 자손 분포와 좌표의 분포 ρ, ρ_t. 출생–사망 과정의 ρ_n 은 곱이다 |
| $T$ | 시각의 집합 T, 첫 도달 시각 T_j, 도착 시각 T_n, 실수 T(`littles-law`) |
| $N$, $K$ | N_{j,n} 은 머문 횟수, N_t 는 포아송 과정. K_n 은 갱신 횟수, K_t 는 떠난 손님의 수 |
| $R$ | 갱신의 이음매 R_k, 빨간 공 R_n, 돌아올 수 있는 시각 R(i), 전이함수 R^{(c)} |
| $U$ | 상향 교차 U_N[a, b], 항아리의 극한 U, 대기시간의 합 U_n, 갱신 과정의 상태의 집합 U |
| $f$, $F$, $G$ | f 는 생성함수이거나 간격의 분포, f_n(s) 와 f_n(i, j) 는 다르다. F 는 유한한 시각의 집합이고 F(i, j) 는 확률. G_μ 는 생성함수, G(i, j) 는 합 |
| $\mu$, $\lambda$ | μ 는 간격의 평균이거나 서비스 비율. λ 는 비율, 집중 부등식의 폭, `excursion-measure` 의 S 위의 함수 |
| $A_n$, $B_n$ | 나이와 남은 시간. 항아리의 B_n 은 파란 공, 7단원의 A_t, B_t 는 두 포아송 과정 |

## 다른 강의와 겹치는 이름과 기호

- **되돌아온다.** 이 강의에서는 상태의 말이다(F(i, i) = 1). **되돌아오는 연쇄**는 기약일 때만(`recurrence-of-irreducible-chains` (1)), 비율행렬 q 가 되돌아온다는 것도 기약일 때만(`stationary-distribution-in-continuous-time` (4)) 쓴다. 되돌아오는 **회로망**(`recurrent-network`)은 연결 회로망의 말이고, 가산인 회로망에서 "연결이고 모든 점이 되돌아오는 상태"와 같다(`recurrent-and-transient-states` (7)(i), `recurrence-of-irreducible-chains` (5)(ii)). 푸앵카레의 재귀 정리는 보측변환의 것이다.
- **일시 상태**(`absorbing-chain`)는 흡수 연쇄에서만 쓰는 말이고, 여기서는 "되돌아오지 않는 상태"라 한다.
- **`markov-chains.md`**: 상태가 {1, …, r} 이면 전이함수는 전이행렬이고(`markov-chain-on-countable-states` (6)), 기약 = 에르고딕 연쇄(`communicating-classes` (6)(i)), 기약이고 주기 1 = 정칙 연쇄(`period-of-a-state` (5)), 정상분포 = 고정 확률벡터(`stationary-distribution` (4)(i)), m_j = 평균 귀환 시간 ρ_j(`recurrent-and-transient-states` (7)(ii))이다. 그 강의의 P 는 전이행렬이고 여기의 P 는 확률이다. V_y 는 A 에 닿기 전까지 시각 0 부터 센다. 상세 균형은 그 강의에서 고정 확률벡터 w 의 조건이고 여기서는 아무 γ : S → [0, ∞) 의 말이다. "가역 연쇄"라는 이름은 여기서 새로 넓히지 않았다.
- **`random-walks-and-electric-networks.md`**: 회로망의 F(o) 는 F(o, o), x ≠ o 이면 hit(x, o) = F(x, o) 이다. **hit 은 시각 0 을 세어 hit(o, o) = 1** 이고 F(o, o) 와 다르다. `finite-martingale` 과 `optional-stopping-theorem` 은 시각이 유한할 때의 것이고, 무한 시각은 이 강의의 항목을 인용한다. 그 강의의 G_D(x, y), G_N(o) 는 G(i, j) 와 다르다. **갱신 등식**은 돌아올 확률의 것(`renewal-equation-for-returns`), **갱신 방정식**은 u_n 을 정하는 것(`integer-renewal-theorem`)이다.
- **`ergodic-theory-intro.md`**: 급수 표현, 영집합, 적분가능은 그 강의의 뜻 그대로이다. 그 강의의 **정상**은 일관된 함수의 성질이고 정상분포와의 관계는 `stationary-distribution` (4)(ii)이다. 그 강의의 "에르고딕"은 보측변환의 성질이라 가산 상태의 연쇄에는 쓰지 않고 "기약"이라 한다. 평균 귀환 시각은 그 강의에서 1/μ(A) 이다. 큰 수의 강법칙은 `strong-law-of-large-numbers` 에 있고 경로 공간의 함수열로 옮긴 것이 `independent-coordinates-and-transfer` (4)이다.
- **`discrete-probability.md`**: 사건이 주어졌을 때의 조건부 기댓값 𝔼(X | F) 는 수이고(`conditional-expectation`), 𝔼(X | Y) 는 함수이다. 포아송분포 ψ_a, 기하분포 g^0_p 는 그 강의의 것이다.
- **`mathematical-statistics-intro.md`**: 지수밀도 γ_{1,λ} 의 γ 는 정상측도 γ 와 다르다. 그 강의의 독립은 밀도의 뜻이고 여기의 독립인 지수분포는 꼬리의 곱이다.
- **`topology-intro.md`, `topology-2.md`**: 𝒯 는 위상이다. 위상의 닫힌집합과 p 에 대하여 닫힌 집합도 다르다.
- **`plane-topology.md`**: 횡단 선분의 도착 시각(`transversal-segment`)과 포아송 과정의 도착 시각은 다르다.
- **`commutative-algebra-intro.md`**: 균등화원(`discrete-valuation-ring`)과 균등화는 다르다.
- **`set-theory-2.md`**: 정렬집합의 **정상집합**(`stationary-set`)은 정상분포·정상측도와 관계없다.
- **기약**은 다항식·표현의 기약과, **류**는 동치류의 하나이지만 아이디얼 류군·켤레류와, **주기**는 함수·궤도의 주기와, **균형 방정식**은 게임이론의 균형과 다르다. `recurrence-by-a-lyapunov-function` 의 h 는 동역학계의 랴푸노프 함수와 생각이 닮았을 뿐 정의가 다르다. 집중 부등식은 `chernoff-bound`(램지 이론과 확률론적 방법), `concentration-inequality-for-sums`(중심극한정리)에도 있다.
- 군 코호몰로지 입문(`group-cohomology-intro.md`)과 겹치는 것: 샤피로 보조정리의 동형 sh_Bⁿ(`shapiro-lemma`)은 경로의 이동 sh_m 과 다르다.
- 수리생물학 입문(`mathematical-biology-intro.md`)과 겹치는 것: **출생–사망 연쇄**(`fixation-in-birth-death-chains`)는 이산시간의 흡수 연쇄이고 `birth-death-process` 는 연속시간이다.
- 수리금융 입문(`mathematical-finance-intro.md`)과 겹치는 것: 유한 시각의 **상방 마팅게일**은 `finite-supermartingale` 에, 무한 시각의 것은 이 강의의 `martingale-on-a-path-space` 에 있다. 전이 반군 Π_t 와 미국형 청구권의 가격 Π_t(`american-option-price`)는 글자만 같고, 대기시간 W_n 은 가격 과정 W_t, 켈리 기준의 W_n(f) 와 다르다.
- 측도론적 확률론(`measure-theoretic-probability.md`)과 겹치는 것: 경로 공간의 마팅게일(`martingale-on-a-path-space`)과 σ-대수의 여과에 대한 마팅게일(`filtration-and-martingale`)은 정의가 다르고 그 항목 (5)가 잇는다. 𝔼(X \| Y) 는 여기서는 함수이고, 그 강의의 𝔼(X \| 𝒢) 는 **판**이 주어졌을 때만 쓴다(`conditional-expectation-given-a-sigma-algebra`).

## 증명되어 번호로 인용하는 것

**1단원(경로 공간과 거의 확실한 사건)**: `path-space-over-countable-times` (2) **일관된 족은 확률을 하나 정한다**, (3) 일관됨의 확인 (i) 시각 하나씩 (ii) 늘어나는 유한집합 (iii) 두 확률의 비교, (4) 시각 바꾸기, (6) 시각이 유한 개일 때, (7) 무한 열과의 일치. `expectation-on-a-path-space` (1) 유한 시각의 함수의 기댓값, (3) 유한 시각의 계산 옮기기 (ii) 독립, (4) 상태로 나누기, (5) 급수 표현의 족을 만드는 방법 (i)–(iv). `events-with-determined-probability` (1)(iii) 거의 같은 사건, (3) 𝒞 의 원소의 열 (iii) 가산 번의 합집합과 교집합을 두 겹까지, (4) 족이 주어진 사건열 (iii) **보렐–칸텔리**, (5) 끼우기. `almost-sure-limits-and-expectations` (1) 수렴의 판정, (2) 뒤의 흔들림(확률수렴), (3) 단조 수렴, (4) 평균에서 코시, (5) 지배 수렴, (6) 파투의 부등식, (7) 여러 열을 한꺼번에. `independent-coordinates-and-transfer` (1) 독립인 좌표, (2) 독립인 결합, (3) **확률을 옮기는 함수**, (4) 큰 수의 강법칙 옮기기. `markov-chain-on-countable-states` (2) 채프먼–콜모고로프 등식, (3) 시각 n 의 상태, (4) **마르코프 성질** (i)–(v), (5) 처음 상태로 나누기, (6) 상태가 유한 개일 때, (7) 다른 경로 공간에서 나타난 연쇄. `examples-of-countable-markov-chains` (3) 정수 위의 걷기, (4) 성공의 이어짐, (5) 회로망 위의 걷기.

**2단원(갈톤–왓슨 분기과정)**: `galton-watson-process` (3) 자손을 세어 만들기, (4) 분기 성질, (5) 0 에 머무름, (7) 떠난 크기로 돌아올 확률. `generating-function-of-a-generation` (1) i명에서 시작할 때, (2) 거듭 합성, (4) P_i(Z_n = 0) = f_n(0)^i. `mean-and-variance-of-a-generation` (2) 평균, (3) 분산, (5) 살아 있을 확률의 상계. `extinction-probability` (2) **가장 작은 고정점**, (3) 다른 처음 분포. `extinction-criterion` (1) **평균이 1 이하이고 ρ(1) < 1 이면 멸종**, (2) 평균이 1 보다 크면 q < 1(m_ρ = ∞ 도), (3) 꼭 한 명씩, (4) 거듭 합성의 극한. `critical-branching-survival` (1) nP_1(Z_n > 0) → 2/σ_ρ²(분산이 양수이고 유한), (3) 살아남은 집안의 평균 크기. `total-progeny-of-a-branching-process` (3) 전체 자손 수의 분포, (4) 평균, (5) 돌림 보조정리.

**3단원(무한 시각의 마팅게일)**: `martingale-on-a-path-space` (2) 시각과 곱, (3)(ii) 판돈, (4) 양의 부분·절댓값·제곱, (5) 증분의 직교, (6) 연쇄의 함수, (7) 독립인 좌표의 합과 곱. `conditional-expectation-as-a-function` (1) 정하는 등식, (3) 아는 것 꺼내기, (4) 탑 성질, (5) 독립, (6) 가장 좋은 예측, (8) 정보를 늘려 가는 예측. `stopping-times-on-a-path-space` (2) 멈춘 과정, (3) **선택적 멈춤** (a)–(c), (4) 0 이상인 상방 마팅게일, (5) 언젠가 큰 값에 이를 확률. `walds-equation` (1) 왈드 등식, (2) 둘째 등식. `upcrossing-inequality` (2) 상향 교차 부등식 (i) 하방 (ii) 상방, (3) 수렴의 판정. `martingale-convergence-theorem` (1) **하방 마팅게일의 수렴**, (2) 0 이상인 상방 마팅게일, (3) 유계인 마팅게일, (4) 정숫값. `square-bounded-martingales` (1) 수렴과 평균제곱, (2) 최댓값의 제곱, (3) 독립인 항의 급수.

**4단원(집중 부등식과 마팅게일의 응용)**: `azuma-hoeffding-inequality` (1) 지수의 평균, (2) 꼬리 exp(−λ²/(2v)), (3) 도중의 최댓값, (4) 무한 시각에서 M_n/n → 0. `hoeffding-inequality` (1) 회프딩 보조정리, (2) 움직이는 폭, (3) 독립인 합 exp(−2λ²/v), (4) 표본평균. `mcdiarmid-inequality` (1), (2)(한도가 모두 같을 때). `concentration-of-the-chromatic-number` (2) 채색수, (3) 꼭짓점마다, (4) 변마다. 채색수의 평균이 얼마인지는 말하지 않는다. `polya-urn` (1) 비율의 수렴, (2) 색의 차례에 달려 있지 않다, (3) a = b = 1 이면 고른 분포. `exponential-martingale-bound` (1) 최댓값의 상계, (2) 한 칸씩 움직이는 걷기, (3) θ 의 존재. `limit-of-the-normalized-generation-size` (1) 수렴, (3) 지수의 평균의 함수방정식, (4) P_1(M_∞ = 0) 은 q 이거나 1, (5) 분산이 유한하고 m > 1 일 때.

**5단원(되돌아옴)**: `strong-markov-property` (1) 멈춤 시각의 보기, (2) 시각 τ 까지로 정해지는 집합, (3) **강한 마르코프 성질** (i)–(iv), (4) 되풀이 (ii) 간격의 독립. `recurrent-and-transient-states` (1) 첫걸음으로 나누기, (2) 첫 귀환 등식, (3) 합의 등식, (4) **되돌아온다 ⇔ Σp_n(j, j) = ∞**, (5) 되돌아오지 않는 상태, (6) 기다림의 평균의 뜻, (7) 앞의 강의와의 일치. `number-of-visits-to-a-state` (1) 분포, (2) 무한히 자주이거나 유한 번, (4) 모든 상태를 한꺼번에, (5) 유한집합을 떠난다. `communicating-classes` (2)(iii) 닫힌 집합으로의 제한, (3) 되돌아오는 상태에서 갈 수 있는 상태, (4) 류의 성질과 분해, (5) 유한한 닫힌 집합. `recurrence-of-irreducible-chains` (1) **동치 다섯**, (2) 모든 상태를 무한히 자주, (3) 되돌아오지 않는 연쇄, (4) 유한집합 하나로 하는 판정. `recurrence-of-integer-walks` (1) 닿을 확률, (2) F(i, i) = 1 − |2a − 1|, (3) 공정한 걷기는 영으로, (4) 치우친 걷기, (5) ℤ^d. `recurrence-by-a-lyapunov-function` (1) 되돌아오는 판정, (2) 유한집합으로 돌아오는 시간, (3) 양으로 되돌아오는 판정, (4) 되돌아오지 않는 판정.

**6단원(정상분포와 수렴)**: `stationary-distribution` (1) 기본 성질, (2) 정상분포에서 출발한 연쇄, (3) 상세 균형, (5) 보기. `excursion-measure` (1) 크기와 합 m_k, (2) 정상측도, (3) 가장 작다, (4) **유일성**, (5) 소풍 동안의 합. `positive-recurrence-theorem` (1) **정상분포가 있다 ⇔ m_i < ∞**, (2) π(i) = 1/m_i, (3) 정상측도로 하는 판정, (4) 기약이 아닐 때, (6) 보기. `period-of-a-state` (1) 덧셈에 닫힌 자연수의 집합, (2) 류의 성질, (3) 돌아올 수 있는 시각, (4) 조각을 차례로 돈다. `convergence-to-the-stationary-distribution` (1) **전체 차의 합이 0 으로**, (2) 정상분포가 없으면 0 으로, (3) 1/m_j, (4) 주기가 있을 때, (5) 기약이 아닐 때. `integer-renewal-theorem` (1) u_n 의 뜻, (2) 나이의 연쇄, (3) **갱신 정리**, (4) 더해지는 항이 있을 때, (5) 간격이 끝나지 않을 수 있을 때. `renewal-counts-and-inspection-paradox` (1) 갱신 횟수, (2) 갱신–보상, (3) 시각 n 을 품은 간격, (4) 검사 역설. `long-run-frequencies-of-a-chain` (1) **머문 시간의 비율**, (2) 함수의 시간 평균, (3) 확률의 시간 평균, (4) 머문 횟수의 비. 주기의 조건이 없다.

**7단원(포아송 과정)**: `poisson-process` (1) 정해진다, (2) 증분 (iii) 증분으로 알아보기, (3) 시각 바꾸기 (ii) 새 출발 (iii) 시간의 단위, (6) 비율은 긴 시간의 평균, (7) 같은 간격의 시각. `arrival-times-of-a-poisson-process` (1) 거의 모든 경로는 셈 경로, (2) 셈 경로의 모양, (3) 모든 실수 시각의 횟수, (4) 도착 시각의 확률, (5) 긴 시간의 평균, (6) 다른 경로 공간에서. `exponential-waiting-times` (1) 실수에서의 꼬리, (3) 무기억성·단위·최솟값, (4) 평균, (5) **대기시간은 독립인 지수분포**. `poisson-counts-from-waiting-times` (1) **거꾸로 포아송 과정**, (2) 합의 분포, (3) 되찾은 대기시간, (4) 비율이 저마다 다른 독립인 열이 있다. `superposition-and-thinning` (1) 겹치기, (2) 솎아내기, (3) 도착의 출처, (4) 먼저 오는 쪽. `arrivals-given-the-count` (1) 구간마다의 도착 수, (3) i번째 도착 시각, (4) 모든 도착 시각. `characterization-of-the-poisson-process` (1) 특성화, (2) 거꾸로, (3) 비율은 하나.

**8단원(연속시간 연쇄와 대기행렬)**: `uniformized-transition-semigroup` (1) 정해진다, (2) 반군, (3) 작은 시간, (4) 갈 수 있는 상태와 q 의 기약, (5) 보기 (iii) 행렬 지수. `kolmogorov-equations` (1) 뒤쪽·앞쪽 방정식, (2) 분포와 함수의 방정식, (3) 앞쪽 방정식의 유일성, (4) 뒤쪽 방정식의 유일성. `continuous-time-markov-chain` (1) 정해진다, (2) 마르코프 성질(정해진 시각에서만), (3) 같은 간격으로 보기, (4) **포아송 시계**, (5) 거의 모든 경로는 계단 경로, (6) 계단 경로의 모양. `holding-times-and-jump-chain` (1) 처음 n번, (2) 다음 뜀까지, (3) **뜀의 연쇄**, (4) 비율이 모두 같을 때. `stationary-distribution-in-continuous-time` (1) 같은 말 셋, (3) 상세 균형, (4) 되돌아옴의 종류, (5) **수렴**(주기의 조건이 없다), (6) 같은 간격으로 센 비율. `birth-death-process` (1) 정상측도, (2) 정상분포, (3) 되돌아옴, (4) 세 경우, (5) 상태가 유한 개일 때, (6) M/M/1/N 과 M/M/s. `m-m-1-queue` (1) 세 경우, (2) 줄의 길이, (3) 정상분포인 줄 뒤에 선 손님. `burke-theorem` (1) 줄의 길이, (2) **버크 정리**, (3) 이어 놓은 두 창구. `littles-law` (1) 넓이를 두 가지로 재기, (2) **리틀의 법칙**, (3) M/M/1 의 평균.

## 인용할 때 조심할 것

- `continuous-time-markov-chain` (2)는 정해진 시각 s 에서의 마르코프 성질이다. 연속시간의 멈춤 시각에서의 강한 마르코프 성질은 진술하지 않았다.
- 정상분포의 유일성과 수렴은 **기약**일 때이다. 기약이 아닌 것은 `positive-recurrence-theorem` (4)와 `convergence-to-the-stationary-distribution` (5)를 본다.
- $\overline{N}_t$, T_n, $\overline{X}_t$, J_n 을 쓰려면 𝒯 가 이진 시각을 모두 담아야 한다. 담지 않은 𝒯 에서는 유한 시각의 확률만 쓴다.
- `littles-law` (2)는 두 극한이 있다는 것을 가정한다. M/M/1 의 경로에서 그 극한이 있다는 것은 말하지 않고, (3)은 평균들 사이의 등식이다.
- `limit-of-the-normalized-generation-size` 에서 극한이 0 이 아닌 것은 분산이 유한할 때만 보인다((5)). 평균만 유한할 때의 필요충분조건은 없다.

## 다루지 않은 것

모든 실수 시각을 한꺼번에 담은 경로 공간, 브라운 운동과 확률적분, σ-대수에 대한 조건부 기댓값, 떠나는 비율이 위로 유계가 아닌 연속시간 연쇄(창구가 무한히 많은 대기행렬 M/M/∞ 와 유한한 시간에 끝없이 뛰는 연쇄), 간격이 자연수가 아닌 갱신 과정.
