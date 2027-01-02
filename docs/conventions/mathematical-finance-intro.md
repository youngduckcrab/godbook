# 표기와 약속: 수리금융 입문

강의 `mathematical-finance-intro` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다. 글자를 새로 정할 때는 이 폴더 전체를 검색해 겹침을 확인한다.

## 강의 전체에서 지킨 것

- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.**
- **시장은 정의이고 정리는 모형 안의 말이다.** 살 때와 팔 때의 가격이 같고, 나누거나 빌려서 얼마든지 거래할 수 있고, 거래에 비용이 들지 않는다고 둔다. 실제 시장이 그렇다고 적지 않고 거래나 투자를 권하지 않는다.
- **상태의 집합은 늘 유한하고 시각은 0, 1, …, N 이다.** 연속인 시각은 1단원의 지급 시각 t_k 와 6단원의 식의 변수에만 나온다. 블랙–숄스의 식은 이항 모형의 극한과 편미분방정식의 해로만 얻고, 연속시간의 시장은 정하지 않는다.
- **2단원부터 6단원까지 실제로 일어날 확률을 두지 않는다.** 확률은 가격을 계산하는 도구(위험중립 확률)로만 나온다. 상태의 확률이 주어지는 것은 7단원과 8단원이다. 정합 위험측도의 정의에도 확률이 없고, 최대예상손실과 기대부족액은 확률 m 에 달려 있다.
- **벡터와 함수의 > 0 은 모든 성분(모든 상태)에서 양수라는 뜻이다**(성분별 순서). ≥ 0 이고 ≠ 0 인 것과 구별한다. 위험중립 확률과 상태가격은 > 0 인 것만이고, ≥ 0 까지 허락한 집합에는 윗줄을 긋는다(Ψ̄, 𝓜̄). 윗줄은 폐포의 기호가 아니다.
- **쌍대성의 최댓값은 윗줄을 그은 집합에서 잡고, 차익거래가 없는 가격은 윗줄이 없는 집합에서 나온다.** 그래서 복제할 수 없는 청구권의 가격은 양 끝을 뺀 열린구간이다.
- **차익거래의 정의는 처음 비용이 음수인 것까지 넣는다.** "비용이 0 인 차익거래"와 같은 말이 되는 것은 한 시기에서는 보수가 모두 양수인 포트폴리오가 있을 때(`one-period-market` (3)), 여러 시기에서는 늘이다(`multi-period-market` (4)).
- 5단원의 마팅게일·스넬 포락·최적 정지는 **표본공간이 유한집합이고 모든 점의 확률이 양수**일 때만이고, 등식과 부등식은 모든 ω 에서 성립한다. 상방 마팅게일의 정의만 일반 이산 확률공간의 것이다.
- 다루지 않은 것: 브라운 운동과 연속시간의 시장, 헤지의 오차의 극한, 배당과 선물과 외환, 이자율이 무작위로 변하는 모형, 완비가 아닌 시장의 효용 최대화의 일반론, 분포로만 정해지는 위험측도의 표현, 옵션의 가격에서 분포를 읽는 일반 공식, 자료에 모수를 맞추는 일, 거래의 방향이나 양이 제한된 시장. 도구로서의 목록은 `missing-tools.md` 의 "수리금융 입문" 줄.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 이자율, 현금흐름, 현재가치 | $i > -1$, $c = (c_0, \dots, c_n)$, $\operatorname{pv}(c; i)$ | 1단원. `present-value`. i 는 한 시기의 것이고 0 이거나 음수여도 된다 |
| 잔액 | $b_k$ | 같은 항목 (2). `annuity-and-loan` 의 b_k 는 **남은 빚**이고 지급을 뺀다 |
| 연금의 값, 원금의 몫 | $a_n(i)$, $p_k$ | `annuity-and-loan`. a_0(i) = 0 |
| 내부수익률 | $i^*$ | `internal-rate-of-return` |
| 채권의 가격, 무게, 듀레이션, 컨벡시티 | $P(y)$, $w_k(y)$, $D(y)$, $K(y)$ | `bond-price-and-duration`. **y 는 연속이율**이다. P′ = −DP, P″ = KP. (6)의 Q(i) 는 한 시기의 이자율로 쓴 가격 |
| 할인 인자, 현물이율, 선도이율 | $d_k$, $s_k$, $f_k$ | `discount-factors-and-forward-rates`. d_0 = 1, 모두 양수. **1 보다 커도 된다.** s_k, f_k 는 연속이율이 아니라 한 시기의 이율이다 |
| 액면 이표율 | $\gamma$ | 같은 항목 (4) |
| 한 시기의 유한 시장 | $(S, D)$ | 2단원. `one-period-market`. S ∈ ℝⁿ 는 가격, **D 는 행이 상태(m 개), 열이 자산(n 개)** 인 보수행렬 |
| 포트폴리오, 비용, 보수 | $\theta$, $\langle S, \theta \rangle$, $D\theta$ | 같은 항목. θ_i 는 자산의 **양**이다. 7단원의 비중 w 는 **금액** |
| 상태가격 벡터, 그 전체 | $\psi$, $\Psi$, $\overline{\Psi}$ | `fundamental-theorem-one-period`, `superhedging-duality`. Ψ 는 ψ > 0, Ψ̄ 는 ψ ≥ 0 인 것. 합이 1 이 아니다((2)에서 합은 1/R) |
| 한 시기의 이자를 붙인 비율 | $R$ | 같은 항목 (2), `put-call-parity-and-bounds`, `binomial-model`. 이율이 아니라 1 + 이율이다 |
| q 에 관한 평균 | $\mathbb{E}_q(H) = \langle q, H \rangle$ | `fundamental-theorem-one-period`. 3·5·7·8단원에서도 쓴다 |
| 기준자산으로 잰 확률 | $q^b$, $q^B$ | 앞의 것은 한 시기(`fundamental-theorem-one-period` (3)), 뒤의 것은 여러 시기(`change-of-numeraire`) |
| 청구권 | $H$ | `replication-and-completeness`, `arbitrage-free-price-process`. 음수여도 된다 |
| 초과복제 비용, 아래쪽 값 | $u(H)$, $l(H) = -u(-H)$ | `superhedging-duality`, `superhedging-in-several-periods`. 이항 모형의 u(오르는 비율), 기대효용 u(W) 와 글자가 같다 |
| 양의 부분 | $x^+$, $(Y - K)^+$ | `put-call-parity-and-bounds`. max{x, 0}. 역사의 h^+ 와 다르다 |
| 행사가격, 콜과 풋의 가격 | $K$, $c(K)$, $p(K)$ | 같은 항목. 행사가격의 집합은 $\mathcal{K}$ |
| 콜 가격의 기울기 | $\lambda_j$ | `options-and-state-prices`. c_1 = s − y_1/R, c_m = 0 은 약속으로 둔 수이다 |
| 여러 시기의 시장의 가격, 할인가격 | $S^i_t$, $X^i_t = S^i_t/S^0_t$ | 3단원. `multi-period-market`. 자산은 0, …, d 의 **d + 1 개**이고 S^0_t > 0. **자산 0 의 가격은 상수가 아니어도, 미리 알려지지 않아도 된다** |
| 역사의 자료 | $Z_0, \dots, Z_N$, $Z_{\le t}$ | `finite-martingale`(랜덤워크와 전기회로망)의 것. 시장에서는 Z_0 이 상수함수이다 |
| 다음 역사, 역사에서의 값 | $C(h)$, $Y(k)$ | `multi-period-market`. C(h) 는 역사의 집합이다. Y(k) 는 Z_{≤t}(ω) = k 인 ω 에서의 값 |
| 거래 전략, 가치, 할인 이득 | $\theta^i_t$, $V_t(\theta)$, $G_t(\theta)$ | 같은 항목. **θ^i_t 는 시각 t − 1 부터 t 까지 갖는 양**이고 시각 t − 1 까지로 정해진다. V_0 은 θ_1 로 정한다 |
| 마지막 할인 이득의 공간 | $\mathcal{G}$ | 같은 항목. ℝ^m 의 부분공간. 7단원 `utility-maximization-in-a-finite-market` 에서는 아무 부분공간 |
| 모은 한 시기 시장 | $(\bar{S}, \bar{D})$ | 같은 항목 (6) |
| 역사 h 에서의 한 시기 시장 | $(S_h, D_h)$ | `arbitrage-in-one-step`. 할인가격으로 정하고 자산 0 의 가격과 보수가 1 이다 |
| 위험중립 확률 전체 | $\mathcal{M}$, $\overline{\mathcal{M}}$ | `fundamental-theorem-multi-period`. 𝓜 은 q > 0, 𝓜̄ 는 q ≥ 0. **할인가격이 마팅게일**인 것이다 |
| 차익거래가 없는 가격 과정 | $W_0, \dots, W_N$ | `arbitrage-free-price-process`. W_N = H |
| 기준자산 | $B = (B_0, \dots, B_N)$, $\mathcal{M}^B$ | `change-of-numeraire`. B_t = V_t(η) > 0, η 는 자기조달 |
| 무게를 단 걷기 | $w_{n,p}$, $P_{n,p}$, $\mathbb{E}_{n,p}$, $r = p/(1 - p)$ | 4단원. `weighted-reflection-principle`. 𝖶_n, s_t, N(n, a), 𝖬_n 은 랜덤워크와 전기회로망의 것. 최솟값은 $\mathsf{m}_n$ |
| 이항 모형 | $S_0$, $u$, $d$, $R$, $\hat{p} = \frac{R - d}{u - d}$ | `binomial-model`. 자산 0 은 **현금** S^0_t = R^t, 자산 1 은 **주식** S_t. u > 1 이나 d < 1 을 가정하지 않는다. **S_0(처음 주가)과 S^0_t(현금)를 섞지 않는다** |
| 역사 h 의 두 다음 역사 | $h^+$, $h^-$ | 같은 항목. 다음 걸음이 1, −1 |
| 가격의 함수, 주식의 양 | $v_t(s)$, $\Delta_t(s)$ | `pricing-in-the-binomial-model` (2). θ^1_{t+1} = Δ_t(S_t) |
| 주식을 기준자산으로 한 확률 | $\tilde{p} = \hat{p}u/R$, $P_p$ | 같은 항목 (4). 풋의 가격은 p_K |
| 상태 과정 | $y_t$, $E_t$, $\phi_t$ | `path-dependent-claims`. 여기의 상태는 ω 가 아니라 역사에서 간추린 자료이다 |
| 장벽, 넉인과 넉아웃 | $S_0u^b$, $H_{\mathrm{in}}$, $H_{\mathrm{out}}$ | `barrier-and-lookback-options`. **ud = 1 일 때만**. b ≥ 1 |
| 두브 분해 | $U_t = M_t - A_t$ | 5단원. `finite-supermartingale`. **A 를 빼는 꼴**이고 A_0 = 0, A_t 는 시각 t − 1 까지로 정해진다. 상방 마팅게일이면 A 가 늘어난다 |
| 스넬 포락 | $Y_t$, $U_t$ | `snell-envelope`. Y 는 멈추면 받는 보수 |
| 처음 만나는 시각, 마지막 최적 시각 | $\tau_t$, $\tau_0$, $\tau^*$ | `optimal-stopping-in-finite-time`. 모든 최적인 τ 가 τ_0 ≤ τ ≤ τ^* |
| 미국형 청구권과 그 가격 | $Y_t$, $\Pi_t = S^0_tU_t$ | `american-option-price`. **U 는 할인한 보수 Y_t/S^0_t 의 스넬 포락**이다. 완비 시장에서만 |
| 기다리는 값, 행사 경계 | $k_t(s)$, $b_t$ | `american-put-in-the-binomial-model`. b_t 는 R ≥ 1 일 때 |
| 변동성과 n시기의 모수 | $\sigma$, $\eta_n$, $u_n$, $R_n$, $\hat{p}_n$, $\tilde{p}_n$ | 6단원. `binomial-parameters-and-log-price`. η_n = √(T/n), u_n = e^{ση_n}, 내리는 비율은 u_n⁻¹, R_n = e^{rT/n}. **r 는 연속이율** |
| 로그가격 | $X_n$ | 같은 항목 (3). 로그를 취한 가격 ln(S_n/S_0) |
| 블랙–숄스의 식 | $C(s, t)$, $P(s, t)$, $d_1$, $d_2$ | `black-scholes-formula`. **t 는 만기까지 남은 시간이고 시각이 아니다.** K, r, σ 는 고정한다. `implied-volatility` 에서는 C(σ), P(σ) |
| 민감도 | $\partial_s$, $\partial_s^2$, $\partial_\sigma$ 등 | `black-scholes-sensitivities`. 이름은 델타, 감마, 베가이고 **그리스 글자 기호는 두지 않는다**. `black-scholes-equation` 에서는 ∂_1, ∂_2 |
| 방정식의 영역 | $Q$, $\overline{Q}$, $Q_T$, $\overline{Q}_T$ | `black-scholes-equation`, `black-scholes-uniqueness`. Q̄ 는 s > 0, t ≥ 0 이고 폐포가 아니다 |
| 수익, 비중 | $R_i$, $R_x$, $w$ | 7단원. `portfolio-mean-and-variance`. R_i 는 금액 1 을 넣고 받는 **금액**(이득의 비율이 아니다). 비중은 합이 1 이고 음수여도 된다 |
| 평균벡터, 공분산행렬 | $\mu$, $\mathsf{C}$ | 같은 항목 |
| 투자선의 수 | $a$, $b$, $c$, $\Delta$, $w(e)$, $V(e)$, $w_0$ | `efficient-frontier`. Δ = ac − b². e 는 평균 |
| 무위험 수익과 초과수익 | $f$, $\nu = \mu - f\mathbf{1}_n$, $\kappa$, $\delta$, $t$ | `tangency-portfolio`. **t 는 접점 포트폴리오(벡터)** |
| 베타 | $\beta_i$, $\nu_z$, $J_\gamma$ | `capm-equation`. 벡터 z 에 관한 것 |
| 확실성 등가 | $\operatorname{ce}_U(X)$ | `certainty-equivalent`. U 는 구간 위의 연속인 순증가함수 |
| 위험회피도 | $\alpha_U$, $E_a$, $L_\gamma$ | `arrow-pratt-risk-aversion`. L_γ 는 상대 위험회피도가 상수 γ 인 효용 |
| 기대효용의 최대화 | $\mathcal{W}$, $u(W)$, $W^*$, $q^*$, $J$ | `utility-maximization-in-a-finite-market`. W 는 **할인한** 마지막 금액, J 는 U′ 의 역함수 |
| 켈리 | $f$, $g(f)$, $f^*$, $W_n(f)$ | `kelly-criterion`. f ∈ [0, 1) |
| 손실, 정합 위험측도, 수용 집합 | $L$, $\varrho$, $\mathcal{A}_\varrho$ | 8단원. `coherent-risk-measure`. **큰 값이 나쁘다**: L ≤ L′ 이면 ϱ(L) ≤ ϱ(L′), ϱ(L + c𝟏_n) = ϱ(L) + c. 𝒜_ϱ = {ϱ ≤ 0} |
| 확률벡터의 집합 | $\mathcal{Q}$, $\varrho_{\mathcal{Q}}$, $\mathcal{Q}_\varrho$, $\mathcal{Q}_\alpha$ | `representation-of-coherent-risk-measures`, `dual-form-of-expected-shortfall`. 𝒬_α 는 m 에도 달려 있다 |
| 최대예상손실, 기대부족액 | $\operatorname{VaR}_\alpha(L)$, $\operatorname{ES}_\alpha(L)$ | `value-at-risk`, `expected-shortfall`. **α 는 1 에 가까운 수준**이고 늘 아래첨자로 쓴다. 분산 Var 와 대문자 R 하나가 다르다 |
| 최소화하는 함수 | $h_L(c)$ | `expected-shortfall` |

**강의 안에서 뜻이 여럿인 글자** (항목마다 정의를 본다):
- **C**: 다음 역사의 집합 C(h) / 이항계수 C(n, k) / 콜의 식 C(s, t) / n시기 모형의 콜의 가격 C_n. 공분산행렬은 곧은 글꼴 𝖢 이다.
- **P**: 채권의 가격 P(y) / 풋의 식 P(s, t) / n시기 모형의 풋의 가격 P_n / 확률 P, P_p, P_{n,p}, `binomial-parameters-and-log-price` 와 `kelly-criterion` 의 확률 P_n. **D**: 듀레이션 / 보수행렬. 상대 엔트로피는 곧은 글자 D(p ‖ q) 이다. **K**: 컨벡시티 / 행사가격 / 역사 전체의 집합(`fundamental-theorem-multi-period` (6)).
- **R**: 한 시기의 이자를 붙인 비율 / R_n = e^{rT/n}(6단원) / 자산의 수익 R_i, R_x(7단원). **r**: p/(1 − p)(4단원) / 연속이율(6단원) / 1/o_j 를 늘어놓은 벡터(`kelly-criterion` (4)).
- **u**: 오르는 비율 / 초과복제 비용 u(H) / 기대효용 u(W). **d**: 할인 인자 d_k / 위험자산의 수(3단원) / 내리는 비율 / d_1, d_2.
- **b**: 잔액 b_k / 포트폴리오 b(2단원) / 장벽의 높이 / 행사 경계 b_t / 투자선의 수 / 건 금액마다 얻는 금액(켈리).
- **w**: 채권의 무게 w_k(y) / 역사마다의 확률 w(k) / 무게를 단 걷기 w_{n,p} / 비중 / 열방정식의 해(`black-scholes-equation`).
- **W**: 가격 과정 W_t / 마지막 금액 W, W_n(f) / 둘째 효용함수(`arrow-pratt-risk-aversion`). **U**: 스넬 포락 / 효용함수. **V**: 가치 V_t(θ) / 최소분산 V(e) / 수준의 함수 V(u)(`expected-shortfall` (4)).
- **G**: 할인 이득 / 나누어 거는 놀이의 로그 성장률 G(y). **M**: 마팅게일 / 쌓은 행렬(`one-period-market`) / 가장 큰 손실. **A**: 갚는 금액 / 두브 분해의 A_t / 가격의 합 A_t(`path-dependent-claims`) / 사건. **L**: 빌린 금액, 낼 빚 / 마팅게일 L_t(`snell-envelope` (2)) / 효용 L_γ / 손실.
- **σ**: 멈춤 시각(5단원) / 변동성(6단원). **τ** 는 멈춤 시각뿐이다. **η**: 둘째 포트폴리오나 전략 / η_n = √(T/n). **κ**: `one-period-market-examples`, `tangency-portfolio`, `dual-form-of-expected-shortfall` 에서 서로 다른 수. **μ**: 로그가격의 기울기(`binomial-parameters-and-log-price` (3)) / 평균벡터. **α**: 위험회피도 α_U / 수준.
- **f**: 선도이율 f_k / 무위험 수익 / 켈리의 비율. **g**: 보수의 함수 / 로그 성장률 g(f). **J**: U′ 의 역함수 / 이차식 J_γ. **H**: 청구권 / `black-scholes-equation` 의 열린집합. **T**: 만기까지의 시간 / 빚을 낼 시각(`bond-price-and-duration` (5)) / 1/γ_j 의 합(`capm-equation` (3)). **t**: 시각 / 남은 시간(6단원) / 접점 포트폴리오.

## 용어

- **1단원**: **시기**·**이자율**·**복리**·**현금흐름**·**현재가치**·**잔액**·**연속이율**(`present-value`), **연금**·**원금의 몫**(`annuity-and-loan`), **내부수익률**·**부호가 음에서 양으로 한 번 바뀐다**(`internal-rate-of-return`), **채권**·**듀레이션**·**컨벡시티**·**만기수익률**(`bond-price-and-duration`), **할인 인자**·**현물이율**·**선도이율**·**액면 이표율**(`discount-factors-and-forward-rates`).
- **2단원**: **한 시기의 유한 시장**·**자산**·**상태**·**가격**·**보수**·**보수행렬**·**포트폴리오**·**비용**·**차익거래**(`one-period-market`), **상태가격 벡터**·**위험중립 확률**·**기준자산**(`fundamental-theorem-one-period`), **청구권**·**복제 포트폴리오**·**복제할 수 있다**·**완비 시장**·**불완비 시장**·**무차익 가격**(`replication-and-completeness`), **초과복제 포트폴리오**·**초과복제 비용**(`superhedging-duality`), **콜옵션**·**풋옵션**·**행사가격**(`put-call-parity-and-bounds`).
- **3단원**: **여러 시기의 유한 시장**·**할인가격**·**다음 역사**·**거래 전략**·**가치**·**자기조달**·**할인 이득**(`multi-period-market`), **역사 h 에서의 한 시기 시장**(`arbitrage-in-one-step`), **위험중립 확률**(동치 마팅게일 측도, `fundamental-theorem-multi-period`), **차익거래가 없는 가격 과정**(`arbitrage-free-price-process`), **초과복제 전략**(`superhedging-in-several-periods`), **기준자산**(`change-of-numeraire`).
- **4단원**: **무게를 단 걷기**(`weighted-reflection-principle`), **이항 모형**·**현금**·**주식**(`binomial-model`), **상태 과정**(`path-dependent-claims`), **장벽**·**넉인**·**넉아웃**·**최댓값 옵션**(룩백 옵션, `barrier-and-lookback-options`).
- **5단원**: **적응된 열**·**상방 마팅게일**·**두브 분해**(`finite-supermartingale`), **스넬 포락**(`snell-envelope`), **최적**인 멈춤 시각·**최적 정지**(`optimal-stopping-in-finite-time`), **미국형 청구권**·**행사한다**·**유럽형**(`american-option-price`), **행사 경계**(`american-put-in-the-binomial-model`).
- **6단원**: **변동성**(`binomial-parameters-and-log-price`), **블랙–숄스의 식**(`black-scholes-formula`), **민감도**·**델타**·**감마**·**베가**(`black-scholes-sensitivities`), **내재변동성**(`implied-volatility`), **블랙–숄스 방정식**(`black-scholes-equation`).
- **7단원**: **수익**·**비중**·**평균벡터**·**공분산행렬**(`portfolio-mean-and-variance`), **효율적**·**효율적 투자선**(`efficient-frontier`), **무위험자산**·**초과수익**·**샤프 비율**·**접점 포트폴리오**(`tangency-portfolio`), **베타**(`capm-equation`), **효용함수**·**기대효용**·**확실성 등가**(`certainty-equivalent`), **애로–프랫 위험회피도**·**상대 위험회피도**(`arrow-pratt-risk-aversion`), **비율**·**로그 성장률**·**켈리 비율**(`kelly-criterion`).
- **8단원**: **손실**·**정합 위험측도**·**수용 집합**, 네 조건 **단조**·**평행이동**·**양의 동차**·**준가법**(`coherent-risk-measure`), **최대예상손실**(`value-at-risk`), **기대부족액**(`expected-shortfall`).

강의 안에서 가려 쓸 말:
- **차익거래, 위험중립 확률, 완비 시장, 초과복제, 기준자산은 한 시기와 여러 시기에 정의가 따로 있다.** 잇는 것은 `multi-period-market` (5)(6), `fundamental-theorem-multi-period` (4)(5)이다. 한 시기의 위험중립 확률은 R 이 있을 때의 것과 기준자산 b 의 것이 있고, 여러 시기의 것은 자산 0 이 기준자산이다.
- **완비 시장**: 여러 시기에서는 차익거래가 없고 서로 다른 상태의 마지막 역사가 다르다는 가정 위에서만 정한다(`complete-multi-period-market`). 한 시기에서는 아무 가정이 없다.
- **보수**는 시장에서 자산이나 포트폴리오가 주는 금액, 5단원에서 멈추면 받는 Y_t 이다. 게임의 것은 **이득**이라 쓴다. **할인 이득** G_t 는 거래에서 번 것이다.
- **가격**: 시각을 말하지 않으면 시각 0 의 것이다(`pricing-in-the-binomial-model`). 복제할 수 없는 청구권에는 가격 하나가 아니라 가격 과정들이 있다.
- **최적**은 멈춤 시각(`optimal-stopping-in-finite-time`)과 마지막 금액 W^*(`utility-maximization-in-a-finite-market`)의 두 말이다.
- **컨벡시티**는 채권의 수 K(y) 이고 함수의 볼록과 다른 말로 적는다. **베타**는 CAPM 의 수, **베가**는 ∂_σ 이다.
- **블랙–숄스의 식**은 두 함수 C, P 이고, **블랙–숄스 공식**은 이항 모형의 가격이 그리로 수렴한다는 정리이며, **블랙–숄스 방정식**은 편미분방정식이다.
- **초과복제**(보수 이상을 만든다), **초과수익**(무위험 수익을 뺀 평균)은 다른 말이다.

다른 강의와 겹치는 이름과 기호:
- 랜덤워크와 전기회로망(`random-walks-and-electric-networks.md`): 역사의 자료, 멈춤 시각, 마팅게일은 그 강의의 것 그대로이다. 그 강의에는 상방 마팅게일이 없고 여기의 `finite-supermartingale` 이 유한 시각의 것을 정한다. `walk-reflection-principle` 은 p = 1/2 의 것, `weighted-reflection-principle` 은 일반 p 의 것이다.
- 확률과정 입문(`stochastic-processes-intro.md`): 상방 마팅게일이 두 곳에 있다. 무한 시각은 `martingale-on-a-path-space`, 유한 시각은 `finite-supermartingale`. 그 강의의 전이 반군 Π_t 는 여기의 미국형의 가격 Π_t 와 글자가 같고, 대기시간 W_n 은 W_n(f) 와 다르다.
- 게임이론 입문(`game-theory-intro.md`): 그 강의의 **할인 인자** θ(`discounted-repeated-game`)는 0 과 1 사이의 수 하나이고, 여기의 할인 인자는 수의 열 d_k 이며 θ 는 포트폴리오이다. 사람의 **전략**은 거래 전략과 다르다. **이득 함수**를 효용이라 부르는 책이 있지만 여기의 **효용함수**는 구간 위의 순증가하는 연속함수이다. 협상 문제의 Π_d 와 Π_t 도 다르다.
- 학습이론 입문(`learning-theory-intro.md`): 그 강의의 **위험**(`supervised-learning-problem`)은 자료분포에서의 손실의 기댓값, **손실함수**는 가설과 자료점의 함수이다. 여기의 **손실**은 벡터이고 **위험측도**는 손실에 실수를 정하는 함수이다. 지수 가중 알고리즘(`hedge-algorithm`)의 별칭 "헤지"는 거래로 위험을 더는 헤지가 아니다. 초과위험과 초과수익·초과복제도 다르다.
- 수리통계학 입문(`mathematical-statistics-intro.md`): 통계량의 **평균벡터와 공분산행렬**(`linear-model-and-least-squares`)은 모형의 확률마다의 것이고 𝖢 는 확률공간 하나의 것이다. 그 강의의 위험은 평균제곱오차이다. **완비 통계량**은 완비 시장과 관계없고, 𝒢(S) 는 𝓖 가 아니다. 감마분포·베타분포와 여기의 감마·베타도 이름만 같다.
- 이산 확률(`discrete-probability.md`): 분산 Var(X) 와 최대예상손실 VaR_α(L) 은 다르다. VaR_α 는 누적분포함수가 α 이상이 되는 가장 작은 수(아래 분위수)이다.
- 중심극한정리(`central-limit-theorem.md`): **상위 α 분위수** z_α(`upper-normal-quantile`)는 1 − Φ(z_α) = α 이고 VaR_α 와 α 를 재는 쪽이 반대이다.
- 스털링 공식과 드무아브르–라플라스 정리(`stirling-and-de-moivre-laplace.md`): φ, Φ 는 그 강의의 것이다. 상태 과정의 φ_t, 오목함수 φ(`arrow-pratt-risk-aversion` (1))와 다르다.
- 편미분방정식 입문(`partial-differential-equations.md`): 시각이 둘째 변수라는 약속은 같지만 블랙–숄스 방정식의 둘째 변수는 **남은 시간**이다. 열방정식은 k = 1 인 것이다.
- 볼록집합과 선형계획법(`convexity-and-linear-programming.md`): Mix_n, 𝟏_n, 성분별 순서는 그 강의의 것이다. 슈팀케의 보조정리(`stiemke-lemma`)는 그 강의의 고르당 정리와 > 와 ≥ 의 자리가 바뀐 짝이다.
- 볼록 최적화 입문(`convex-optimization-intro.md`): 로그 **장벽**과 자기일치 장벽은 옵션의 장벽과 관계없다.
- 힐베르트 공간과 함수해석 입문(`hilbert-spaces-intro.md`): 계수 사상 𝖢_E 는 공분산행렬 𝖢 와 글꼴이 같다.
- 르베그 적분과 측도론(`lebesgue-integration.md`): σ-대수 𝓜 은 위험중립 확률의 집합 𝓜 과 글자가 같다. "동치 마팅게일 측도"의 측도는 확률 질량 함수이고, 위험측도는 측도가 아니다.
- 램지 이론과 확률론적 방법(`ramsey-and-probabilistic-method.md`): 볼록 다각형의 수 ES(n)(`erdos-szekeres-convex-polygon`)과 기대부족액 ES_α(L) 은 다르다.
- 수리생물학 입문(`mathematical-biology-intro.md`): **성장률**은 개체 수의 것이고 여기의 **로그 성장률**은 금액의 로그의 평균이다.
- 양자 정보와 양자 계산 입문(`quantum-information-intro.md`): 상태를 **복제한다**(`no-cloning-theorem`)와 청구권을 복제한다는 다르다. 그 강의의 **놀이**는 두 사람이 한편인 것이고 켈리 기준의 놀이는 되풀이하는 내기이다.
- 마르코프 연쇄(`markov-chains.md`): 연쇄의 상태는 시각마다 움직이지만 시장의 **상태** ω 는 처음부터 끝까지의 일 하나이다.
- 거리공간과 완비성(`metric-spaces-and-completeness.md`): 완비 거리공간과 완비 시장은 이름만 같다.
- 약해와 소볼레프 공간 입문(`sobolev-spaces-intro.md`): 매끄럽게 하는 핵 **ϱ_ε**(`mollification-in-l2`)은 위험측도 ϱ 가 아니다. **장벽함수**(`boundary-continuity-by-barriers`)는 옵션의 장벽과 관계없다.

## 증명되어 번호로 인용하는 것

수리금융 입문 1단원(이자와 채권)에서 증명되어 번호로 인용하는 것: `present-value`의 (1)–(5) ((1) (i) 선형성 (ii) 미루기 (2) 잔액의 식 (3) 이자율에 대해 연속이고 순감소 (4) (1 + x/m)^m ≤ e^x 와 극한 (5) (i) 나눈 시기의 이자율 (ii) **연속이율**), `annuity-and-loan`의 (1)–(5) ((1) 닫힌 식과 점화식 (2) 횟수를 늘릴 때의 극한 1/i (3) (i) 갚는 금액 L/a_n(i) (ii) 남은 빚은 남은 지급의 현재가치 (4) 원금의 몫은 등비수열 (5) 이자율에 대해 순감소), `internal-rate-of-return`의 (1)–(5) ((1) **부호가 한 번 바뀌면 정확히 하나** (2) 그 부호 (3) 빌리는 쪽 (4) 둘이거나 없는 예 (5) 현재가치의 크기와 순서가 다른 예), `bond-price-and-duration`의 (1)–(6) ((1) 순감소·순볼록과 만기수익률 (2) P′ = −DP, P″ = KP (3) (i) 듀레이션의 범위 (ii) K − D² ≥ 0 (iii) D′ = −(K − D²) (4) 모든 이율에서의 지수 아래 어림 (5) **면역화** (6) 한 시기의 이자율과의 관계), `discount-factors-and-forward-rates`의 (1)–(5) ((1) (i) 곱 (ii) 현물과 선도 (iii) 서로 정한다 (2) 선도이율이 모두 0 이상일 조건 (3) 현물이율이 오를 조건 (4) 액면 이표율 (5) **차례로 되찾기**), `interest-and-bond-examples`의 (1)–(4) ((1) 세 번에 갚는 대출 (2) 액면가 채권 (3) 할인 인자에서 읽기 (4) 두 지급으로 빚을 덮기).

수리금융 입문 2단원(한 시기의 유한 시장)에서 증명되어 번호로 인용하는 것: `one-period-market`의 (1)–(3) ((1) 행렬 하나로 적기 (2) (i) 보수가 크면 비용이 크다 (ii) 엄격한 꼴 (iii) **한 가격의 법칙** (iv) 모두 양수인 보수의 비용 (3) 비용이 0 인 차익거래), `stiemke-lemma`의 (1)–(3) (파일은 convex-geometry. (1) **행렬의 꼴** (2) 부분공간의 꼴 (3) 합이 1 이 되게), `fundamental-theorem-one-period`의 (1)–(5) ((1) **차익거래가 없다 ⇔ 상태가격이 있다** (2) 위험중립 확률 (3) 기준자산 (4) 비용이 음수인 것만 금하는 약한 꼴 (5) Ψ 는 볼록), `replication-and-completeness`의 (1)–(5) ((1) 완비 ⇔ rank D = m (2) 복제 비용 (3) 복제할 수 있을 조건 (4) 복제할 수 없으면 위아래로 더 간다 (5) **완비 ⇔ 상태가격이 하나**), `superhedging-duality`의 (1)–(4) ((1) **초과복제의 쌍대성**(최솟값과 최댓값이 있다) (2) 아래쪽 값 (3) 새 자산의 가격의 집합 (4) u 의 성질 (i) 단조 (ii) 준가법 (iii) 양의 동차 (iv) 평행이동 (v) 양수), `put-call-parity-and-bounds`의 (1)–(5) ((1) **풋–콜 패리티** (2) 범위 (3) 행사가격에 따른 변화 (4) 볼록 (5) 가격이 0 인 옵션), `options-and-state-prices`의 (1)–(4) ((1) 청구권을 콜로 (2) 콜 가격에서 상태가격으로 (3) 차익거래가 없을 조건 (4) 청구권의 가격), `arbitrage-free-discount-factors`의 (1)–(3) ((1) 할인 인자가 있을 조건 (2) 하나일 조건 (3) 만기가 차례로 긴 채권), `one-period-market-examples`의 (1)–(3) ((1) **상태가 둘인 시장** (2) 상태가 셋인 시장 (3) 콜을 더해 완비로).

수리금융 입문 3단원(여러 시기의 유한 시장)에서 증명되어 번호로 인용하는 것: `multi-period-market`의 (1)–(6) ((1) (i) 언제까지로 정해지는가 (ii) 일차결합 (iii) **할인한 가치 = 처음 + 할인 이득** (2) 자산 0 으로 맞추기 (3) 이득의 공간의 생성 (4) 차익거래의 판정 (5) 한 시기일 때 (6) 한 시기의 시장 하나로 모으기), `arbitrage-in-one-step`의 (1)–(3) ((1) **차익거래가 없다 ⇔ 역사마다 없다** (2) 역사마다의 확률 (3) 위험자산이 하나일 때), `fundamental-theorem-multi-period`의 (1)–(6) ((1) 위험중립의 네 꼴 (2) **자산가격 기본정리** (3) 볼록 (4) 한 시기일 때 (5) 모은 시장의 상태가격 (6) 역사마다의 확률을 잇기. 마지막 역사가 상태를 구별할 때), `arbitrage-free-price-process`의 (1)–(4) ((1) 복제의 판정 (2) 복제하는 전략의 가치 (3) **가격 과정은 q ∈ 𝓜 의 조건부 기댓값** (4) 하나뿐인 경우), `complete-multi-period-market`의 (1)–(3) ((1) **완비 ⇔ 𝓜 의 원소가 하나** (2) 역사마다의 판정 (3) 다음 역사의 개수), `superhedging-in-several-periods`의 (1)–(4) ((1) **쌍대성** (2) 아래쪽 값 (3) 시각 0 의 가격의 집합 (4) 중간 시각), `change-of-numeraire`의 (1)–(3) ((1) 끝이 양수이면 늘 양수 (2) **기준자산의 변환** (3) 조건부 기댓값의 변환), `multi-period-market-examples`의 (1)–(4) ((1) 세 갈래 나무의 위험중립 확률 (2) 가격의 구간 (3) 자산을 더해 완비로 (4) 두 배 걸기).

수리금융 입문 4단원(이항 모형)에서 증명되어 번호로 인용하는 것: `weighted-reflection-principle`의 (1)–(5) (파일은 probability. (1) (i) 확률 질량 함수 (ii) 곱 확률공간 (iii) 위치의 분포 (2) **반사 원리** (3) 높이 b 에 닿은 경로 위의 기댓값 (4) 최댓값의 꼬리 (5) 최솟값), `binomial-model`의 (1)–(4) ((1) **d < R < u** (2) 완비이고 위험중립 확률은 하나 (3) 한 걸음의 조건부 기댓값 (4) 가격의 분포), `pricing-in-the-binomial-model`의 (1)–(5) ((1) **거꾸로 셈하기**와 복제하는 양 (2) 마지막 가격의 함수 (3) 이항분포로 쓴 가격 (4) (i) 1 을 주는 것 (ii) 주식을 주는 것 (iii) **콜의 가격** (5) (i) 단조 (ii) 볼록), `path-dependent-claims`의 (1)–(4) ((1) **상태의 함수로 쓴 가격** (2) 모든 청구권 (3) 위치와 최댓값 (4) 가격과 합), `barrier-and-lookback-options`의 (1)–(5) (ud = 1. (1) 넉인과 넉아웃의 합 (2) **넉인의 가격** (3) 마지막 가격만의 보수로 (4) 최댓값의 가격 (5) 아래쪽 장벽), `binomial-model-examples`의 (1)–(5) ((1) 콜 (2) 풋 (3) 두 확률 (4) 장벽이 있는 콜 (5) 최고가와 마지막 가격의 차).

수리금융 입문 5단원(최적 정지와 미국형 옵션)에서 증명되어 번호로 인용하는 것: `finite-supermartingale`의 (1)–(4) (파일은 probability. (1) 조건부 기댓값 (i) 정해진 것 (ii) 선형과 단조 (iii) 꺼내기 (iv) 탑 성질 (v) 같아질 조건 (2) (i) 상방 마팅게일의 판정 (ii) 떨어진 두 시각 (3) **두브 분해** (4) (i) 멈춘 값의 평균 (ii) 멈춘 상방 마팅게일과 두 멈춤 시각), `snell-envelope`의 (1)–(4) (파일은 probability. (1) (i) 보수 이상인 상방 마팅게일 (ii) **그 가운데 가장 작다** (2) (i) 단조 (ii) 상수배와 마팅게일 더하기 (3) (i) 상방이면 그대로 (ii) 하방이면 끝까지 기다린다 (4) 두브 분해의 증분), `optimal-stopping-in-finite-time`의 (1)–(3) (파일은 probability. (1) (i) U_t 가 위 한계 (ii) τ_t 가 이룬다 (iii) **값은 𝔼(U_0)** (2) 최적의 판정 (3) (i) τ^* 는 최적 (ii) 판정 (iii) 가장 이른 것과 가장 늦은 것), `optimal-stopping-examples`의 (1)–(3) (파일은 probability. (1) 독립인 값 고르기 (i) 문턱은 늘어난다 (ii) 최적 규칙 (2) 주사위 (3) **가장 좋은 것 고르기** (i) 위 한계 (ii) 최적 규칙 (iii) n = 4, 10), `american-option-price`의 (1)–(3) ((1) **가장 싼 대비** (i) 있다 (ii) 가장 싸다 (2) 최적 정지의 값, 유럽형 이상 (3) 다른 가격에서의 거래 (i) 비쌀 때 (ii) 쌀 때 (iii) 같을 때), `early-exercise`의 (1)–(4) ((1) 볼록하고 g(0) ≤ 0 인 보수 (2) **콜은 일찍 행사할 까닭이 없다** (3) 이자가 없을 때 (4) 콜과 미국형 풋의 부등식), `american-put-in-the-binomial-model`의 (1)–(5) ((1) 가격 (2) 모양 (3) 남은 시기 (4) **행사 경계** (5) 이자가 없을 때).

수리금융 입문 6단원(블랙–숄스 공식)에서 증명되어 번호로 인용하는 것: `binomial-parameters-and-log-price`의 (1)–(4) ((1) 차익거래가 없을 n (2) 1/2 에서 벗어나는 크기 (3) **로그가격의 극한** (4) 두 확률에서), `black-scholes-formula`의 (1)–(3) ((1) 두 식의 차 (2) **블랙–숄스 공식** (3) 두 조각), `black-scholes-sensitivities`의 (1)–(4) ((1) sφ(d_1) = Ke^{−rt}φ(d_2) (2) 콜의 민감도 (3) 풋의 민감도 (4) (i) 콜의 증감 (ii) 풋의 증감 (iii) s 와 K 에 대해 순볼록), `implied-volatility`의 (1)–(4) ((1) 두 경계 (2) **변동성이 꼭 하나** (3) 연속이고 순증가 (4) 콜과 풋의 일치), `black-scholes-equation`의 (1)–(3) ((1) 네 해 (2) 만기의 보수로 이어진다 (3) **열방정식으로 바꾸기**), `black-scholes-uniqueness`의 (1)–(4) ((1) 해가 있다 (2) **커지는 정도를 제한하면 하나뿐** (3) 보수의 대소 (4) 콜과 풋, 적분으로 쓴 식), `black-scholes-examples`의 (1)–(3) ((1) K = se^{rt} 일 때의 식과 어림 (2) 한 가지 수 (3) 한 시기와 두 시기 (i) C_1 (ii) C_2 (iii) 단조가 아니다).

수리금융 입문 7단원(포트폴리오와 효용)에서 증명되어 번호로 인용하는 것: `portfolio-mean-and-variance`의 (1)–(3) ((1) 평균·분산·공분산의 식 (2) 양의 준정부호와 정부호일 조건 (3) 같은 비중), `efficient-frontier`의 (1)–(5) ((1) **평균을 정한 최소분산 비중** (2) 가장 작은 분산 (3) 두 펀드 정리 (4) 효율적 비중 (5) 자산이 둘일 때), `tangency-portfolio`의 (1)–(4) ((1) **샤프 비율의 한계** (2) 최소분산 (3) 접점 포트폴리오, δ ≠ 0 일 때만 (4) 투자선과의 접점), `capm-equation`의 (1)–(3) ((1) **등식 ⇔ ν = s𝖢z** (2) 평균과 분산의 이차식 (3) 여러 사람의 선택의 합), `certainty-equivalent`의 (1)–(3) ((1) (i) 범위 (ii) 견주기 (iii) 효용을 바꾸기 (2) **오목 ⇔ 평균 이하** (3) 순오목), `arrow-pratt-risk-aversion`의 (1)–(4) ((1) **견주기** (2) 같은 위험회피도 (3) 상수인 위험회피도 (4) 상수인 상대 위험회피도), `utility-maximization-in-a-finite-market`의 (1)–(4) ((1) **최적의 조건** (2) 조건 하나로 정해지는 공간 (3) 로그 효용과 상대 엔트로피 (4) 시장의 경우), `kelly-criterion`의 (1)–(4) ((1) **켈리 비율** (2) 되풀이한 금액 (i) 로그의 평균이 g(f) 로 (ii) 커지거나 작아진다 (iii) 평균 (3) 다른 비율과의 비교 (4) 결과가 여럿인 놀이), `portfolio-and-utility-examples`의 (1)–(3) ((1) 세 자산 (i) 투자선의 수 (ii) 평균 2 인 비중 (iii) 접점 (iv) 베타 (2) 확실성 등가 (3) 로그 효용의 최적 금액).

수리금융 입문 8단원(위험측도)에서 증명되어 번호로 인용하는 것: `coherent-risk-measure`의 (1)–(5) ((1) (i) 상수에서의 값 (ii) min 과 max 사이 (iii) 립시츠 (2) 준가법 ⇔ 볼록 (3) 수용 집합의 성질 (4) 수용 집합으로 정하기 (5) 예 (i) 기댓값 (ii) 유한 개의 최댓값 (iii) 가장 큰 손실 (iv) n = 1), `representation-of-coherent-risk-measures`의 (1)–(5) ((1) 집합에서 함수로 (2) **함수에서 집합으로** (3) 닫힌 볼록집합은 하나 (4) 대소와 포함 (5) 기댓값 하나인 경우), `value-at-risk`의 (1)–(5) ((1) 존재와 특징짓기 (2) 부등식으로 읽기 (3) (i) 단조 (ii) 단조증가함수 (iii) 일차식 (iv) 분포에만 달려 있다 (4) 수준을 바꿀 때 (5) **준가법이 아니다**), `expected-shortfall`의 (1)–(5) ((1) 최소점 전체 (2) 크기 (3) 넘는 손실의 평균 (4) **최대예상손실의 평균** (5) 확률이 같은 상태), `dual-form-of-expected-shortfall`의 (1)–(5) ((1) **쌍대 표현** (2) 최댓값을 주는 확률벡터 (3) 정합 위험측도이다 (4) 수준에 따른 변화 (5) 높은 수준), `minimizing-expected-shortfall`의 (1)–(4) ((1) 가능한 점 (2) 최적해가 있고 최솟값과 같다 (3) 최적해 읽기 (4) 볼록), `risk-measure-examples`의 (1)–(4) ((1) 사건 하나의 손실 (2) 서로 독립인 사건들 (3) 수로 견주기 (4) **초과복제 비용은 위험측도**).

## 인용할 때 조심할 것

- `superhedging-duality` 는 차익거래가 없고 **Db > 0 인 포트폴리오가 있을 때**이다. 여러 시기의 것(`superhedging-in-several-periods`)에서는 자산 0 이 그 일을 하므로 차익거래가 없다는 가정뿐이다.
- `fundamental-theorem-one-period` (1)의 상태가격은 합이 1 이 아니다. 확률로 바꾸는 (2)는 모든 상태에서 R 을 주는 비용 1 의 포트폴리오가 있을 때, (3)은 보수가 모두 양수인 포트폴리오가 있을 때이다.
- `internal-rate-of-return` (1)은 부호가 한 번 바뀔 때만이다. 두 번 바뀌면 둘이거나 없을 수 있다((4)).
- 두브 분해의 부호: 여기는 U = M − A 이다. 하방 마팅게일에 M + A 로 적는 문헌과 A 의 부호가 반대이다. 측도론적 확률론의 `doob-decomposition`(무한 시각)이 X = M + A 꼴이다.
- `optimal-stopping-in-finite-time` 과 `snell-envelope` 를 확률이 0 인 점이 있는 공간이나 무한 시각에 쓰지 않는다.
- `american-option-price` 는 완비 시장에서만이다. `early-exercise` 는 배당이 없고 S_t ≥ 0 일 때이며, (1)과 (2)는 자산 0 의 가격이 줄지 않을 때이다. 미국형 풋은 이자가 있으면 유럽형보다 비쌀 수 있다.
- `barrier-and-lookback-options` 는 ud = 1 일 때의 식이다. 일반의 u, d 에서는 `path-dependent-claims` (1)로 셈한다.
- `black-scholes-formula` (2)는 u_n = e^{σ√(T/n)}, 내리는 비율 u_n⁻¹ 로 고른 이항 모형의 극한이다. 다른 모수나 연속시간의 모형에 대해서는 말하지 않는다. C_n 은 단조가 아니다(`black-scholes-examples` (3)(iii)).
- `black-scholes-uniqueness` 의 유일성은 |v| ≤ B exp(b(ln s)²) 인 해 가운데서이다.
- `efficient-frontier` 는 𝖢 가 양의 정부호이고 μ 가 𝟏_n 의 실수배가 아닐 때, `capm-equation` (1)의 앞부분은 준정부호에서도 쓴다.
- `utility-maximization-in-a-finite-market` (1)은 최적인 것이 있다고 말하지 않는다. 있다는 것은 (2)의 가정에서이다.
- `kelly-criterion` (2)(3)은 n 마다 다른 확률공간 위의 확률의 극한이다. 확률 1 로 수렴한다는 말이 아니다.
- 위험측도의 부호와 수준: 문헌은 이득 X 에 ϱ(−X) 꼴로 적거나 작은 α 를 쓰기도 한다. 여기는 손실에 쓰고 α 가 1 에 가깝다. 기대부족액은 "VaR 를 넘는 손실의 조건부 평균"과 늘 같지는 않다(`expected-shortfall` (3)의 둘째 항).
- 측도론적 확률론(`measure-theoretic-probability.md`)과 겹치는 것: 무한 시각의 **상방 마팅게일**은 `filtration-and-martingale`, 두브 분해는 `doob-decomposition` 이고 부호가 여기와 반대이다.
