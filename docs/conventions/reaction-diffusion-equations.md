# 표기와 약속: 반응확산 방정식

강의 `reaction-diffusion-equations` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다. 글자를 새로 정할 때는 이 폴더 전체를 검색해 겹침을 확인한다. 존재와 비교의 도구만 쓰러 온 사람은 "다른 강의에서 쓸 수 있는 도구"부터 읽는다.

## 강의 전체에서 지킨 것

- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 픽의 법칙과 질량작용의 법칙은 정리가 아니라 모형의 가정이다.
- **점은 (x, t) 이고 시각 t 가 마지막 좌표이다.** grad 와 lap 은 x 에 대한 것이다.
- **방정식은 ∂_tu = lap u + f(u) 이다.** 확산계수는 대개 1 로 맞추고 필요할 때만 κ 로 적는다. 연립방정식은 ∂_tu_i = d_i lap u_i + f_i(u) 이고 **확산계수 d_i 는 모두 양수이며 서로 달라도 된다.** 확산하지 않는 성분이 있는 방정식의 존재는 증명하지 않았다(`epidemic-waves` 는 S 가 퍼지지 않는 방정식의 진행파만 만든다).
- **반응항의 가정은 단원마다 다르다.** 2–4·7·10단원의 방정식 하나에서는 f : ℝ → ℝ 가 국소 립시츠이고 필요하면 더 매끄럽다. 5·6단원에서는 f 가 [0, 1] 을 품는 열린구간에서 C¹ 이고 f(0) = f(1) = 0 이다. 그 사이는 `spatially-homogeneous-solutions` (6)의 상수 연장이 잇는다.
- **ℝᵐ 의 크기는 |y| = max_i |y_i| 이다.** 예외는 유클리드 크기를 쓰는 `large-diffusion-forces-homogeneity` 이다.
- **해는 적분방정식의 해와 고전적 해가 같은 것이다**(`regularity-and-limits-of-reaction-diffusion-solutions` (1)). 초깃값은 유계인 연속함수이다.
- **F(s) = ∫_0^s f 이다.** 에너지의 퍼텐셜은 −F 이다.
- **노이만 조건은 구간과 상자에서만 쓴다.** 경계까지의 미분이 반사법에서 나오기 때문이다. 디리클레 조건은 바깥 공 조건이 있는 유계 열린집합에서도 쓴다.
- **안정은 최댓값 노름으로 잰다.** 처음 값도 그 뒤의 값도 sup |·| 이다.
- **증명하지 않은 것**:
  - **처음 값을 키워 갈 때 사라짐과 퍼짐 사이의 문턱이 하나라는 것.** `extinction-and-propagation-for-bistable-reactions` (4)는 σ₁ ≤ σ₂ 까지이다.
  - 2차원 이상의 볼록한 영역에서 안정한 노이만 정상해가 상수라는 것(캐스턴–홀랜드, 마타노). 구간에서만 증명했다.
  - KPP형에서 앞머리의 자리가 로그만큼 늦는다는 것(브램슨). 빠르기만 증명했다.
  - **튜링 분기로 생긴 무늬의 안정성.** 무늬가 있다는 것과 갈라지는 방향까지이다.
  - 피츠휴–나구모 방정식의 펄스의 존재. 단안정인 경쟁의 진행파.
  - 쌍안정인 경쟁의 진행파가 모든 확산계수에서 있다는 것. 식으로 적은 한 경우(α = 11/6, d = 11/2)만 있다.
  - 쌍안정형의 디리클레 양의 정상해가 정확히 둘이라는 것. L > L* 이면 적어도 둘이라는 것까지이다.
  - 격자 위의 진행파의 존재, 계산한 빠르기가 c_{h,k} 와 같다는 것. `numerical-wave-speed` 는 그보다 빨리 퍼지지 않는다는 쪽만 증명한다.
- **다루지 않은 것**: 밀도에 따르는 확산, 확률 항이 있는 방정식, 자리에 따르는 반응항(비교 원리와 단조 반복법만 허용한다), 상자가 아닌 영역의 노이만 문제, 로뱅 조건, 폭발한 뒤의 해와 폭발하는 모양, 공간이 2차원 이상인 차분법. 도구로서의 목록은 `missing-tools.md`.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 확산계수, 반응항 | $\kappa$, $d_i$, $f$, $f_i$ | `reaction-diffusion-equation`. 강의 전체에서 쓴다 |
| 비율상수와 반응 공간 | $\kappa_{y \to y'}$, $S$, $\ell \in S^\perp$ | `mass-action-kinetics`. 여기의 κ 는 확산계수가 아니다 |
| 척도의 단위 | $X_0$, $T_0$, $U_0$, $\gamma = L^2/d_1$, $d = d_2/d_1$, $u_\lambda$ | `scaling-of-reaction-diffusion-equations`. u_λ 는 거듭제곱 반응항의 배율 |
| 반응항의 적분 | $F(s) = \int_0^s f$ | `types-of-scalar-reaction-terms`. 강의 전체에서 쓴다 |
| 반응항의 문턱, 적분의 영점 | $a$, $\theta$ | 같은 항목. F(θ) = 0 이고 a < θ (F(1) > 0 일 때) |
| 반응항의 보기의 매개변수 | $\nu$ | 같은 항목. s(1 − s)(1 + νs). 5단원에서도 같은 뜻이다 |
| 두 상태를 맞바꾼 반응항 | $\tilde{f}(s) = -f(1 - s)$ | 같은 항목 (4) |
| 자리에 관계없는 해 | $y_a$, $T_a$ | `spatially-homogeneous-solutions`. y′ = f(y), y(0) = a 의 해와 그 끝 시각 |
| 일차 반응항의 계수 | $r$ | `linear-reaction-and-critical-patch-size`. 격자비가 아니다 |
| 첫째 고윳값과 고유함수 | $\lambda_1$, $U_1$, $c_1$ | 같은 항목. **∫U₁² = 1** |
| 값이 1 인 자리 | $\varrho(t)$ | 같은 항목 (4). 반지름의 제곱이다 |
| 모형의 상수 | $a$, $b$, $\rho$ / $\beta$, $\gamma$ / $\alpha_0$, $\beta_0$ / $\varepsilon$ / $A$, $B$ | `classical-reaction-diffusion-systems`. 모형마다 뜻이 다르다 |
| 전체 공간의 열흐름 | $\mathsf{H}_t\varphi$ | `mild-solutions-of-reaction-diffusion-equations`. 핵은 $\mathsf{K}^n_{4\pi t}$ 이고 𝖧_0φ = φ |
| 열원의 항 | $\mathsf{W}^d[g]$, $\mathsf{W} = \mathsf{W}^1$ | 같은 항목. d 는 확산계수이고 거듭제곱이 아니다 |
| 립시츠의 수 | $\mathcal{L}_R$ | 같은 항목. \|y\|, \|z\| ≤ R 일 때 |
| 확실히 사는 시간 | $T(M)$ | 같은 항목 (1). f 와 M 만으로 정해진다 |
| 마지막 시각을 품는 집합 | $\mathsf{E}_T$, $Q$, $Q^\circ$, $C^{2,1}(Q)$ | `regularity-and-limits-of-reaction-diffusion-solutions`. Q° 는 t < T 인 부분이고 위상의 내부가 아니다 |
| 과거 쪽 원기둥 | $Z_R(P_0)$ | 같은 항목. t₀ − R² < t ≤ t₀ |
| 최대 존재 시각, 크기 | $T^*(u_0)$, $\lVert u(t) \rVert_\infty$ | `maximal-solutions-of-reaction-diffusion-equations` |
| 시공간 영역과 그 가장자리 | $G$, $\Gamma_G = \overline{G} - G$ | `comparison-on-space-time-regions`. t = T 인 점은 Γ_G 에 들지 않는다 |
| 일반 꼴의 계수 | $b$, $g(P, s)$ | 같은 항목. P 에 대한 연속을 가정하지 않는다 |
| 영역의 열흐름 | $\mathsf{H}^\Omega_t$, $\mathsf{W}^d_\Omega$, $D_T$ | `reaction-diffusion-on-bounded-domains`. D_T 는 처음 시각의 경계점만 뺀 집합 |
| 상자, 접기, 부호, 연장 | $\mathsf{B}$, $\ell_j$, $\varpi$, $\sigma$, $\varphi^\sharp$ | `reflection-method-for-reaction-diffusion`. φ♯ = σ·(φ∘ϖ) |
| 지켜지는 직사각형 | $\mathsf{R}$, $\alpha_i$, $\beta_i$ | `invariant-rectangles-for-reaction-diffusion-systems`. 자리 (가) ℝⁿ (나) 노이만 상자 (다) 디리클레 |
| 정상해의 문제 | (D), (N), $u(x, t; \varphi)$, $\underline{V}$, $\overline{V}$, $U_{\min}$, $U_{\max}$ | `monotone-flow-to-steady-states`. V̄ 는 **윗해**이고 켤레나 평균이 아니다 |
| 허용되는 높이, 길이 함수 | $\mathcal{A}$, $\Lambda(m)$, $R(m, y)$ | `time-map-for-steady-states`. Λ(m) = √2 ∫_0^m ds/√(F(m) − F(s)) 이 구간의 길이 |
| 단조 반복 | $\kappa_0$, $g = f + \kappa_0s$, $V_j$, $G(x, y)$, $q_0$, $\theta$, $\mathcal{N}(w)$ | `monotone-iteration-for-steady-states`. θ 는 줄어드는 비율 |
| 지수 반응항의 문턱 | $I_*$, $\lambda_*$, $z_*$ | 같은 항목 (4). λ* ≈ 3.51383 |
| 문턱까지의 여유 | $\vartheta = 1 - \lambda_1/r$ | `diffusive-logistic-equation`. r = f′(0) |
| 쌍안정의 두 정상해 | $m_0$, $D = (1 - 2a)(2 - a)$, $L^*$, $m_\pm(L)$, $U^+$ | `bistable-steady-states-on-an-interval`. D 는 판별식이고 행렬이 아니다 |
| 직선 위의 혹 | $B$, $s_\infty$, $s_\pm$, $\nu = \sqrt{-f'(0)}$ | `steady-states-on-the-line` |
| 선형화의 첫째 고윳값 | $\mu_1$, $\varphi_1$, $\eta$ | `linearized-stability-of-steady-states`. **−v″ − f′(U)v = μv 이므로 μ₁ > 0 이 안정** |
| 에너지 | $E(v) = \int_{\mathsf{B}}(\tfrac{1}{2}\lVert\operatorname{grad} v\rVert^2 - F(v))$, $E_\Phi$ | `energy-functional-for-reaction-diffusion`. E_Φ 는 연립의 것 |
| 오래 지난 뒤의 모양의 집합 | $\mathcal{S}_K$, $\lvert v \rvert_1$ | `convergence-to-steady-states`. \|v\|₁ = max\|v\| + max\|v′\| 이고 적분이 아니다 |
| 쏘기 사상과 분기 | (N), $H(\xi, \lambda)$, $B(\lambda) = D_wG(0, \lambda)$, $B_0$, $q = N\pi/\ell$, $v_0$, $w_s$, $\lambda_2$, $\mathcal{D}(\lambda)$ | `bifurcation-of-steady-states-by-shooting`. H 는 열핵이 아니다 |
| 차피–인판테의 목록 | $\lambda$, $U_j$, $m_j$ | `chafee-infante-problem`. 구간은 (0, π), **λ 는 반응의 세기**이고 고윳값이 아니다. U₁ 은 고유함수가 아니라 정상해 |
| 진행파 | $\varphi(x - ct)$, $c$ | `travelling-wave-of-reaction-diffusion`. φ″ + cφ′ + f(φ) = 0, φ′ < 0, **왼쪽 끝이 1, 오른쪽 끝이 0** |
| 기울기 함수 | $p(u) = -\varphi'$, $P_c$, $Q_c$, $\kappa_\mp$ | `slope-equation-of-a-travelling-wave`. p′ = c − f(u)/p. u 는 높이이다. P_c 는 0 에서 출발하고 Q_c 는 1 에서 끝난다 |
| 가장 느린 빠르기, 하나뿐인 빠르기 | $c^*$ | `minimal-speed-of-monostable-waves`, `unique-speed-of-bistable-waves`. 단안정형과 쌍안정형에서 뜻이 다르다 |
| 반응항의 기울기의 상한 | $K = \sup f(s)/s$ | 5·6단원. KPP형이면 K = f′(0) |
| 꼬리의 지수 | $\kappa_\pm(c)$ | `pulled-and-pushed-fronts`. κ² − cκ + f′(0) = 0 의 근 |
| 아랫해의 조각 | $m_c$, $q$, $\ell$, $R(t) = R_0 + c't$ | `moving-subsolutions-from-the-phase-plane`. q 는 반쪽의 모양 |
| 씨앗과 방향 | $e(x)$, $\varepsilon_0$, $e_0$ | 같은 항목 (3)(4). e(x) 는 코사인의 곱, e₀ 는 **단위벡터** |
| 처음 값의 가족의 두 문턱 | $\sigma_1$, $\sigma_2$ | `extinction-and-propagation-for-bistable-reactions` (4) |
| 진행파를 가두는 함수 | $q^\pm$, $V^\pm$, $\xi_i$, $B = \max\lvert\varphi'\rvert$ | `stability-of-bistable-fronts-up-to-shift` |
| 옮겨 간 거리, 수렴의 지수 | $x_0$, $\omega$ | `convergence-to-a-shifted-front` |
| 적분이 1 인 고유함수 | $e_1$, $y(t) = \int ue_1$, $s_1$ | `kaplan-eigenfunction-method`. **∫e₁ = 1** 이다. U₁ 과 배율이 다르다 |
| 후지타 지수 | $p_F = 1 + 2/n$ | `fujita-blow-up` |
| 열흐름의 크기 | $S(t)$, $I(u_0)$, $\lambda_*$ | `small-data-global-existence-above-the-fujita-exponent`. λ_* 는 상수배의 문턱 |
| 제곱의 적분 | $y(t) = \int_\Omega u^2$ | `energy-method-for-blow-up` |
| 큰 확산 | $d = \min_id_i$, $\mu_2$, $M$, $\theta = d\mu_2 - M$, $\overline{u}$ | `large-diffusion-forces-homogeneity`. ū 는 **평균** |
| 경쟁의 랴푸노프 함수 | $h_c$, $V(t)$ | `lyapunov-functional-for-competition-diffusion` |
| 가장 큰 성장률 | $\Lambda_0$, $k_0$, $v$, $\phi(x)$, $t_\varepsilon$ | `nonlinear-turing-instability` |
| 슈나켄베르크의 상수 | $S = a + b$, $\omega$, $\rho_*$, $d_c$, $P(\omega)$, $\omega_0$ | `turing-bifurcation-in-the-schnakenberg-system` |
| 경쟁의 진행파 | $(U, V)$, $\alpha$, $d$ | `competition-diffusion-fronts` |
| 감염병의 진행파 | $(S, I)$, $w = s_0 - S$, $w_-$, $S_-$, $\chi(w)$, $\mathcal{R} = \beta s_0/\gamma$ | `epidemic-waves` |
| 차분법 | $J$, $h = \ell/J$, $k$, $\theta$, $A$, $\Phi(U)$ | 9단원. (AU)_j = 2U_j − U_{j−1} − U_{j+1} 이고 **h² 으로 나누지 않는다**. 격자비 k/h² 에는 글자를 두지 않는다 |
| 반응항의 기울기의 하한, 상한 | $\Lambda_0$, $L$ | `implicit-explicit-scheme-for-reaction-diffusion` |
| 오차의 상수 | $B_1$, $B_2$, $B_4$, $\mathsf{g}_L$, $e^m$ | `convergence-of-implicit-explicit-schemes`. 𝗀_L 은 수치해석 입문의 것, e^m 은 거듭제곱이 아니다 |
| 확산의 흐름, 반응의 흐름 | $\mathsf{P}_t$, $\mathsf{N}_t$ | `lie-splitting-for-reaction-diffusion`. 𝖭_t 는 y′ = f(y) 를 값마다 푸는 것 |
| 분할의 한 걸음 | $\mathsf{S}_k$ | 리 분할은 $\mathsf{N}_k\mathsf{P}_k$, 스트랭 분할은 $\mathsf{H}_{k/2}\mathsf{N}_k\mathsf{H}_{k/2}$. **두 항목에서 같은 글자의 뜻이 다르다** |
| 격자의 에너지 | $E_h$, $\langle \cdot, \cdot \rangle_h$, $\omega_j$, $\mathsf{D}$ | `discrete-energy-decay-for-reaction-diffusion`. ω_j 는 무게 |
| 차분법의 빠르기 | $s_h(\lambda)$, $c_{h,k}(\lambda)$, $c_{h,k}$ | `numerical-wave-speed` |

**강의 안에서 뜻이 여럿인 글자.** 항목마다 다시 정했으므로 옮겨 쓸 때 정의를 함께 옮긴다.

- Λ 는 길이 함수 Λ(m), 계수의 상한이고, Λ₁ 은 `chafee-infante-problem` 의 첫째 길이 함수, **Λ₀ 은 `nonlinear-turing-instability` 에서 가장 큰 성장률, 9단원에서 f 의 기울기의 하한**이다.
- κ 는 확산계수, 비율상수, 꼬리의 지수(κ_±, κ_∓), 단조 반복에서 더하는 수 κ₀ 이다.
- L 은 구간의 길이, max|f′|(5단원), 한쪽 립시츠 상수(9·10단원)이다. 𝓛_R 은 립시츠의 수이다.
- K 는 sup f(s)/s, max|f″|(9단원), 진행파를 가두는 데 쓰는 상수, 해의 값이 드는 범위(𝓢_K)이다.
- S 는 반응 공간, 열흐름의 크기 S(t), a + b, 아직 걸리지 않은 사람, 사인 함수 S(x)(`one-reaction-diffusion-problem-by-several-methods`)이다. 𝖲_k 는 분할의 한 걸음이다.
- ω 는 √(2b/(a + b)), 수렴의 지수, 격자점의 무게 ω_j 이다. θ 는 F 의 영점, 단조 반복의 비율, dμ₂ − M, 차분법의 θ 이다.
- λ 는 고윳값, 반응의 세기(`chafee-infante-problem`, 지수 반응항), 분기의 매개변수, 지수함수의 지수, 처음 값에 곱하는 수이다.
- m 은 물질의 개수, 정상해의 높이, 처음 값의 적분(7단원), −F(a)(`unique-speed-of-bistable-waves`), 걸음의 번호이다.
- D 는 확산 행렬 diag(d_i) 와 (1 − 2a)(2 − a), D_T 는 집합, 𝓓(λ) 는 매개변수에 따르는 확산 행렬이다.
- Q 는 시공간의 집합, 이차 부분, 1 에서 끝나는 기울기 함수 Q_c 이다. q 는 평형점, 물결의 파수 Nπ/ℓ, 아랫해의 반쪽 모양, 가두는 함수 q^± 이다.
- B 는 혹, max|φ′|, 반응을 선형화한 행렬 B(λ), 브뤼셀레이터의 상수이고, 상자는 산세리프 𝖡 이다.
- e 는 자연로그의 밑, 코사인 씨앗 e(x), 단위벡터 e·e₀, 고유함수 e₁, 오차 e^m 이다.
- **V 는 정상해의 후보, 가두는 함수 V^±, 경쟁의 둘째 종, 랴푸노프 함수의 값 V(t), 반응항을 연장한 방정식의 해이다.**
- ϑ 는 3단원에서 1 − λ₁/r, 10단원에서 r = 1 로 둔 1 − λ₁ 이다.
- (가)(나)(다)는 항목마다 다른 경우의 이름이고, (D)와 (N)은 디리클레와 노이만 문제이다. 분기 항목의 (N)은 일반의 비선형 이계 연립방정식의 것이다.

## 용어

- **1단원**: **반응항**, **반응확산 방정식**, **반응확산 연립방정식**, **정상해**. **준양성**: x_i = 0 인 면에서 f_i ≥ 0 인 것. **단안정형**: (0, 1) 에서 f > 0. **점화형**: a 까지 0 이고 그 위에서 양수. **쌍안정형**: a 아래에서 음수이고 위에서 양수. 점화형과 쌍안정형의 a 가 **문턱**이다. **KPP형**: 단안정형이고 f′(0) > 0, f(s) ≤ f′(0)s. 모형의 이름은 **경쟁 모형**, **SIR 모형**, **슈나켄베르크 모형**, **그레이–스콧 모형**, **피츠휴–나구모 모형**, **브뤼셀레이터**.
- **2단원**: **적분방정식의 해**(mild solution), **고전적 해**, **과거 쪽 원기둥**, **최대 존재 시각**, **최대 해**. **폭발한다**: T* < ∞ 인 것. **아랫해·윗해**: 과거 쪽으로 위(아래)에서 닿는 함수로 정하므로 미분가능하지 않아도 된다. **정상 아랫해·정상 윗해**는 시각에 따르지 않는 것. **상자의 문제**, **면**, **벽**, **반사법**. **지켜지는 직사각형**: 거기에서 출발한 해가 나가지 않는 것. **협력한다**: i ≠ j 이면 ∂_jf_i ≥ 0 인 것.
- **3단원**: **허용되는 높이**, **길이 함수**(time map). **갇혀 있다**: 직선 위의 정상해의 값이 유계인 구간에 드는 것. **혹**: u′ 이 한 점에서만 0 이고 양쪽 끝에서 같은 값으로 가는 정상해. 아래로 패인 것도 혹이라 한다.
- **4단원**: **안정하다**, **점근 안정**, **비율 η 로 지수적으로 안정**. **선형화**. **쏘기 사상**과 **분기**.
- **5단원**: **진행파**, **옮긴 것**, **평면 진행파**, **기울기 방정식**. **끌린 진행파**(pulled)·**밀린 진행파**(pushed): 가장 느린 빠르기가 2√(f′(0)) 인 것과 그보다 큰 것.
- **6단원**: **퍼짐의 빠르기**. **소멸한다**: 고르게 0 으로 간다. **퍼진다**: 콤팩트 집합마다 고르게 1 로 간다.
- **7단원**: **후지타 지수**. **한 점 판정**은 `fujita-blow-up` (4).
- **8단원**: **무늬**는 상수가 아닌 정상해이다. **튜링 불안정성**은 수리생물학 입문의 `turing-instability-criterion` 의 말이다.
- **9단원**: **음함수–양함수 차분법**(θ = 1 이면 IMEX), **완전 음함수 차분법**, **순서 조건**, **거울 끝**, **차분 정상해**, **리 분할**, **스트랭 분할**, **격자 방정식**.

강의 안에서 가려 쓸 말:

- **아랫해·윗해의 정의가 둘이다.** 2단원의 것은 닿는 함수로 정하고 연속이면 된다. `monotone-iteration-for-steady-states` 의 것은 두 번 미분가능한 함수의 부등식 −V″ ≤ f(x, V) 이다. `monotone-flow-to-steady-states` 는 앞의 것에 경계의 조건을 더한 "경계조건에 맞는" 것을 쓴다.
- **정상해와 차분 정상해.** 뒤의 것은 격자의 방정식을 만족하는 것이고 분할법의 멈춘 모양과도 다르다(`lie-splitting-for-reaction-diffusion` (6)).
- **진행파의 빠르기, 퍼짐의 빠르기, 계산한 빠르기.** 단안정형에서 앞의 둘이 같다는 것은 정리이고(`spreading-speed-of-compactly-supported-data` (4)), 셋째는 걸음과 간격에 따른다.
- **분할**은 방정식을 나누어 번갈아 푸는 것이다. 구간의 분할이 아니다.
- **불안정하다**는 어떤 처음 값에서 벗어난다는 뜻이다. 벗어난 뒤에 어디로 가는지는 말하지 않는다.

다른 강의와 겹치는 이름과 기호:

- **열방정식**(`heat-equation.md`): **𝖧_tφ 는 그 강의의 열핵 적분**이고, 여기의 𝖲_k 는 그 강의의 열 반군 𝖲(t) 가 아니다. 𝖭u(그 강의의 반응항의 작용소)와 여기의 𝖭_t(반응의 흐름), 𝖯(포물형 작용소)와 𝖯_t(확산의 흐름)도 다르다. 거기의 **E(t) 는 온도의 제곱의 적분**이고 여기의 E 는 늘지 않는 에너지이다(제곱의 적분은 7단원의 y). r 은 거기서 격자비, 여기서 늘어나는 빠르기이다. H(x, t) 는 그 강의의 열핵을 그대로 쓰지만 H(ξ, λ) 는 쏘기 사상이다. "정상상태"와 여기의 **정상해**는 같은 뜻이다.
- **파동방정식**(`wave-equation.md`): T* 와 **폭발한다**는 같은 생각이고 방정식이 다르다. 𝖶(t) 는 그 강의에서 파동의 군, 여기의 𝖶^d 는 열원의 항이다. 에너지의 부호로 폭발을 보이는 정리는 `blow-up-of-semilinear-waves` 와 `energy-method-for-blow-up` 에 따로 있다.
- **슈뢰딩거 방정식**(`schrodinger-equation.md`): **리 분해·스트랭 분해**라고 적은 것을 여기서는 **리 분할·스트랭 분할**이라 한다. ϖ 는 거기서 푸리에 변환의 무게, 여기서 상자로 접는 함수이다. 위첨자 ♯ 는 거기서 곱셈 작용소의 함수, 여기서 반사한 연장이다. 비선형항의 κ·σ 도 다르다. 최대 해와 폭발은 거기서 𝐇ˢ 의 노름으로, 여기서 최댓값으로 잰다.
- **1계 방정식과 보존법칙**(`conservation-laws-and-hamilton-jacobi.md`): **점성 부분해·점성 초해**는 여기의 아랫해·윗해와 같은 생각이지만 1계 방정식의 것이고, 여기서는 과거 쪽으로만 닿게 한다. T* 는 거기서 기울기가 폭발하는 시각이다. 점성 충격파(`viscous-shock-profile`)도 모양이 바뀌지 않고 움직이는 해이지만 이 강의의 진행파의 정의에 들지 않는다. 𝗀 는 거기서 수치 유량이다.
- **라플라스 방정식과 푸아송 방정식**(`laplace-and-poisson-equations.md`): Γ_G 는 거기의 `five-point-scheme` 에서 격자의 경계이다.
- **약해와 소볼레프 공간 입문**(`sobolev-spaces-intro.md`): 산세리프 𝖤 는 거기서 늘이기 사상, 여기의 𝖤_T 는 시공간의 집합이다.
- **상미분방정식 입문**(`ordinary-differential-equations.md`): **최대 해**(`maximal-solution`)는 구간을 더 늘일 수 없는 해이고, 안정·점근 안정(`equilibrium-and-stability`)은 ℝᵐ 의 점의 것이다. 정상해의 안정은 함수의 최댓값 노름의 것이다.
- **수치해석 입문**(`numerical-analysis-intro.md`): Φ 는 거기서 한 단계 방법의 증분 함수, 여기서 한 걸음 전체 Φ(U) 이다.
- **수리생물학 입문**(`mathematical-biology-intro.md`): 경쟁 모형의 a, b, ρ 는 같다. **쌍안정**은 거기서 두 평형점이 점근 안정인 경쟁 모형, 여기의 **쌍안정형**은 함수의 부호이다. 문턱도 그 강의의 글자는 A 이다. 튜링 불안정성은 그 강의에서 행렬의 쌍 (J, D) 의 성질이고, 비선형 방정식에서 상수해가 불안정하다는 것은 이 강의의 `nonlinear-turing-instability` 이다. 𝓡 은 두 강의에서 기초 재생산수이지만 반응망에서는 반응의 집합이다.
- **길이 함수**는 벡터해석과 기하 강의에서 곡선의 호의 길이이고 여기서는 높이를 구간의 길이로 보내는 함수이다. **소멸**은 대수 강의의 소멸자와 관계없다. **문턱**은 강의마다 다른 수의 이름이다.

## 다른 강의에서 쓸 수 있는 도구

- **해의 존재와 유일성**: 전체 공간은 `mild-solutions-of-reaction-diffusion-equations` (1)(2)와 `maximal-solutions-of-reaction-diffusion-equations` (1)(2), 경계값이 0 인 유계 영역은 `reaction-diffusion-on-bounded-domains` (2)(3), 노이만 조건의 상자는 `reflection-method-for-reaction-diffusion` (1), 면마다 조건이 다른 상자는 그 (6).
- **열원이 주어진 열방정식의 미분가능성**: `regularity-and-limits-of-reaction-diffusion-solutions` (7). 열원이 x 에 대해 립시츠이면 해가 C^{2,1} 이다.
- **비교 원리**: 닿는 함수로 정한 아랫해와 유계가 아닌 영역까지 `comparison-on-space-time-regions` (4)(5), 경계조건이 섞인 상자는 `reflection-method-for-reaction-diffusion` (5), 연립방정식은 `comparison-for-reaction-diffusion-systems`.
- **부호와 범위**: `invariant-rectangles-for-reaction-diffusion-systems` (1)–(3).
- **−u″ = f(x, u) 의 경계값 문제**: `monotone-iteration-for-steady-states` (2), f 가 x 에 따르지 않으면 `time-map-for-steady-states` (1).
- **lap U + f(U) = 0 의 해**: 순서가 맞는 아랫해와 윗해가 있으면 그 사이에 있다. `monotone-flow-to-steady-states` (1). 유계 영역의 디리클레 조건과 상자의 노이만 조건.
- **매개변수가 있는 정상해의 분기**: `bifurcation-of-steady-states-by-shooting` (2)–(6). 1차원만이다.

## 증명되어 번호로 인용하는 것

번호는 항목의 진술의 번호이다. 폴더는 따로 적지 않으면 partial-differential-equations 이고, 9단원은 numerical-analysis 이다.

반응확산 방정식 1단원(모형과 척도)에서 증명되어 번호로 인용하는 것: `reaction-diffusion-equation`의 (1)–(4) ((1) 장부와 방정식은 같은 말 (2) 열방정식과의 관계 (3) 두 극단 (4) 확산은 꼭대기를 낮추고 바닥을 높인다), `mass-action-kinetics`(mathematical-biology)의 (1)–(4) ((1) 다항식과 부호의 꼴 (2) 준양성 (3) **보존량** (4) 두 반응망), `scaling-of-reaction-diffusion-equations`의 (1)–(5) ((1) 기본식 (2) 로지스틱 반응항 (3) 구간의 길이 (4) 물질이 둘일 때 (5) **거듭제곱의 배율과 p = 1 + 2/n**), `types-of-scalar-reaction-terms`의 (1)–(4) ((1) 단안정형의 보기: ν ≤ 1 이면 KPP형 (2) 쌍안정형의 보기: F(1) = (1 − 2a)/12 (3) 적분의 부호 (4) 두 상태를 맞바꾸기), `spatially-homogeneous-solutions`의 (1)–(6) ((1) 처음 값이 상수인 해 (2) 세 식 (3) **위아래의 장벽** (4) 평형점으로 고르게 간다 (5) 하한이 평형점이면 장벽은 움직이지 않는다 (6) 구간에서만 주어진 반응항), `linear-reaction-and-critical-patch-size`의 (1)–(5) ((1) 열방정식으로 바꾸기 (2) 경계에서 죽는 영역 (3) **임계 크기 L = π√(κ/r)** (4) 한 점에서 퍼지는 빠르기 2√r (5) 일차식 아래의 반응항), `classical-reaction-diffusion-systems`(mathematical-biology)의 (1)–(3) ((1) 평형점 (2) 준양성. 피츠휴–나구모만 아니다 (3) 선형화).

반응확산 방정식 2단원(존재와 유일성)에서 증명되어 번호로 인용하는 것: `mild-solutions-of-reaction-diffusion-equations`의 (1)–(5) ((1) **짧은 시간의 존재** (2) 유일성 (3) 처음 값에 대한 의존 (4) 다시 시작하기와 잇기 (5) 대칭은 보존된다)와 그 앞의 (가)–(다), `regularity-and-limits-of-reaction-diffusion-solutions`의 (1)–(7) ((1) **두 해는 같다** (2) 안쪽 추정 (3) 해의 극한 (4) 긴 시간의 극한은 정상해 (5) 매끄러움 (6) 약한 해는 고전적 해 (7) 열원이 주어진 방정식), `maximal-solutions-of-reaction-diffusion-equations`의 (1)–(5) ((1) 최대 해 (2) **폭발의 양자택일** (3) 상미분방정식의 장벽 (4) 최대 존재 시각은 갑자기 짧아지지 않는다 (5) 거듭제곱 꼴에서 폭발의 아래 한계), `comparison-on-space-time-regions`의 (1)–(6) ((1) 고전적인 경우 (2) 둘 가운데 큰 것 (3) 상수와 잇기 (4) **비교 원리** (5) 유계가 아닌 영역 (6) 엄격한 비교), `reaction-diffusion-on-bounded-domains`의 (1)–(6) ((1) 열흐름과 열원의 항 (2) 존재와 유일성 (3) 최대 존재 시각 (4) 처음 값의 순서 (5) 정상 아랫해·윗해와의 순서 (6) 영역의 단조성), `reflection-method-for-reaction-diffusion`의 (1)–(6) ((1) 노이만 문제 (2) 디리클레 문제 (3) 경계까지의 추정 (4) 물질의 장부 (5) 경계조건이 있는 비교 (6) 섞인 조건), `invariant-rectangles-for-reaction-diffusion-systems`의 (1)–(5) ((1) **나가지 않는다** (2) 경계조건이 있을 때 (3) 음이 아닌 해 (4) 거꾸로 (5) 두 보기), `comparison-for-reaction-diffusion-systems`의 (1)–(5) ((1) 협력하는 선형방정식 (2) 협력하는 연립방정식 (3) **두 종의 경쟁** (4) 부호의 조건이 없을 때 (5) 부호의 조건은 뺄 수 없다), `global-existence-for-reaction-diffusion-systems`의 (1)–(5) ((1) 일차식만큼만 자랄 때 (2) 유계인 직사각형 (3) 큰 값에서 줄어들 때 (4) 한 성분씩 (5) 막히는 곳).

반응확산 방정식 3단원(정상해)에서 증명되어 번호로 인용하는 것: `monotone-flow-to-steady-states`의 (1)–(4) ((1) **단조로운 수렴** (2) 사이의 정상해 (3) 사이의 처음 값 (4) 아랫해와 윗해를 만드는 법), `time-map-for-steady-states`의 (1)–(6) ((1) **해와 높이** (2) 매끄러움 (3) 낮은 높이 (4) 단조성 (5) 그 밖의 끝 (6) 배율과 거듭제곱), `monotone-iteration-for-steady-states`의 (1)–(4) ((1) 선형 문제 (2) 수렴 (3) 빠르기와 유일성 (4) 지수 반응항), `diffusive-logistic-equation`의 (1)–(5) ((1) r ≤ λ₁ 이면 사라진다 (2) **r > λ₁ 이면 하나뿐인 양의 정상해로** (3) 단조성 (4) 구간 (5) 문턱 가까이의 크기), `bistable-steady-states-on-an-interval`의 (1)–(4) ((1) a ≥ ½ 이면 없다 (2) a < ½ 이면 길이 L* 부터 (3) 언제나 사라지는 경우 (4) L ≥ L* 이면 처음 크기가 정한다), `steady-states-on-the-line`의 (1)–(6) ((1) 갇힌 정상해의 분류 (2) 0 으로 가는 혹 (3) 두 평형을 잇는 정상해 (4) 이을 수 없는 경우 (5) 거듭제곱 (6) 미분한 방정식).

반응확산 방정식 4단원(안정성과 분기)에서 증명되어 번호로 인용하는 것: `linearized-stability-of-steady-states`의 (1)–(5) ((1) 상수 정상해 (2) 유계 영역의 0 (3) **μ₁ > 0 이면 안정** (4) μ₁ < 0 이면 불안정 (5) 경계의 경우), `energy-functional-for-reaction-diffusion`의 (1)–(7) ((1) 줄어드는 빠르기 (2) 에너지 등식 (3) 되풀이되는 해는 멈춰 있다 (4) 유계인 해 (5) 정상해는 에너지가 멈추는 곳 (6) 연립방정식 (7) 상자 위의 부분적분), `convergence-to-steady-states`의 (1)–(3) ((1) 정상해의 집합으로 간다 (2) **유한 개이면 하나로** (3) 시각의 열의 극한), `bifurcation-of-steady-states-by-shooting`의 (1)–(6) ((1) 쏘기 사상 (2) **분기** (3) 필요조건 (4) 방향 (5) 양 끝이 0 (6) 확산 행렬), `chafee-infante-problem`의 (1)–(5) ((1) **정상해의 목록 2N + 1개** (2) 갈라져 나오는 모양 (3) 안정성 (4) 모든 해의 끝 (5) 부호가 일정한 처음 값), `instability-of-nonconstant-neumann-steady-states`의 (1)–(3) ((1) 음의 고윳값 (2) 불안정성 (3) 안정한 정상해는 상수).

반응확산 방정식 5단원(진행파)에서 증명되어 번호로 인용하는 것: `travelling-wave-of-reaction-diffusion`의 (1)–(6) ((1) 끝에서 평평하다 (2) **빠르기의 부호는 F(1) 의 부호** (3) 뒤집기 (4) 단위 √(κr) (5) 적분 (6) 평면 진행파), `slope-equation-of-a-travelling-wave`의 (1)–(5) ((1) 진행파와 기울기 함수 (2) 0 에서 출발한 P_c (3) 1 에서 끝나는 Q_c (4) 견주기 (5) 일반 꼴과 0 에서의 기울기), `minimal-speed-of-monostable-waves`의 (1)–(7) ((1) **가장 느린 빠르기** (2) 어림 (3) **KPP형이면 2√(f′(0))** (4) 견주는 함수 (5) 순서 (6) 꼬리 (7) 더 느릴 때), `unique-speed-of-bistable-waves`의 (1)–(5) ((1) **하나뿐인 빠르기** (2) 어림 (3) 꼬리 (4) F(1) 의 부호가 일반일 때 (5) 더 느릴 때), `explicit-travelling-fronts`의 (1)–(6) ((1) 포물선인 기울기 (2) **삼차식: (1 − 2a)/√2** (3) 로지스틱: 5/√6 (4) ν 가 있는 단안정형 (5) 거듭제곱이 높은 것 (6) 찾은 빠르기가 가장 느린 것은 아니다), `pulled-and-pushed-fronts`의 (1)–(4) ((1) **정확한 경계 ν = 2** (2) 꼬리의 기울기 (3) KPP형과의 관계 (4) 선형 방정식의 빠르기).

반응확산 방정식 6단원(퍼짐의 빠르기)에서 증명되어 번호로 인용하는 것: `moving-subsolutions-from-the-phase-plane`의 (1)–(4) ((1) 0 에 닿는 조각 (2) 넓어지는 아랫해 (3) 작은 씨앗 (4) 위에서 막는 함수), `spreading-speed-of-compactly-supported-data`의 (1)–(5) ((1) 진행파보다 빠를 수 없다 (2) 넓고 높으면 퍼진다 (3) 멀리 있는 것의 영향 (4) **퍼짐의 빠르기는 c*** (5) 선형 어림), `hair-trigger-effect`의 (1)–(3) ((1) **아무리 작아도 1 로** (2) 퍼진다 (3) 걸리는 시간), `extinction-and-propagation-for-bistable-reactions`의 (1)–(5) ((1) 낮으면 사라진다 (2) 적으면 사라진다 (3) 넓고 높으면 퍼진다 (4) 한 가족의 두 문턱 (5) F(1) < 0 일 때), `stability-of-bistable-fronts-up-to-shift`의 (1)–(4) ((1) 두 진행파로 가두기 (2) 갇히는 처음 값 (3) 같은 빠르기 (4) 안정성), `convergence-to-a-shifted-front`의 (1)–(3) ((1) **옮긴 진행파로의 수렴** (2) 지수적으로 (3) 옮겨 간 거리).

반응확산 방정식 7단원(폭발)에서 증명되어 번호로 인용하는 것: `kaplan-eigenfunction-method`의 (1)–(5) ((1) 한 수의 부등식 (2) 폭발과 그 시각의 위 한계 (3) 거듭제곱 (4) 언제나 폭발하는 경우 (5) 단열된 상자), `fujita-blow-up`의 (1)–(5) ((1) 모든 시각에 있으면 열흐름이 작다 (2) **p < 1 + 2/n** (3) **p = 1 + 2/n** (4) 한 점 판정 (5) 천천히 줄어드는 처음 값), `small-data-global-existence-above-the-fujita-exponent`의 (1)–(5) ((1) **I(u₀) < 1 이면 모든 시각** (2) 높이와 적분 (3) 줄어드는 빠르기 (4) 유계 영역 (5) 상수배의 문턱), `energy-method-for-blow-up`의 (1)–(4) ((1) 제곱의 적분의 부등식 (2) **E ≤ 0 이면 폭발** (3) 큰 상수배 (4) 영원히 사는 해), `blow-up-rate-for-semilinear-heat-equations`의 (1)–(4) ((1) 아래에서 (2) 늘어나는 해는 위에서도 (3) 빠르기 (4) 벽에서의 어림), `steady-state-as-a-threshold-for-blow-up`의 (1)–(4) ((1) 아래에서 출발하면 0 으로 (2) 위에서 출발하면 폭발 (3) 경계 (4) 불안정).

반응확산 방정식 8단원(연립과 무늬)에서 증명되어 번호로 인용하는 것: `large-diffusion-forces-homogeneity`의 (1)–(5) ((1) 평균에서 벗어난 정도 (2) 고르게 된다 (3) **무늬가 없다** (4) 선형화와의 관계 (5) 제곱의 적분에서 최댓값으로), `lyapunov-functional-for-competition-diffusion`(mathematical-biology)의 (1)–(4) ((1) 줄어드는 양 (2) **공존으로 수렴** (3) 무늬가 없다 (4) 성분마다 나뉜 볼록함수), `nonlinear-turing-instability`의 (1)–(4) ((1) 선형 어림 (2) **상수해는 불안정하다** (3) 그때까지의 모양 (4) 성장률이 음수이면 안정), `turing-bifurcation-in-the-schnakenberg-system`(mathematical-biology)의 (1)–(4) ((1) 문턱 d_c (2) **무늬가 갈라져 나온다** (3) 방향과 진폭 (4) 방향을 정하는 비), `competition-diffusion-fronts`(mathematical-biology)의 (1)–(6) ((1) 확산이 없을 때 (2) 부호의 뜻 (3) 식으로 적는 진행파 (4) 맞바꾸기 (5) d = 1 (6) 두 진행파 사이에서), `epidemic-waves`(mathematical-biology)의 (1)–(5) ((1) 첫 적분 (2) 기울기 꼴 (3) **있을 조건: βs₀ > γ 이고 c ≥ 2√(βs₀ − γ)** (4) 남는 사람의 수 (5) 감염된 사람의 한계).

반응확산 방정식 9단원(수치 방법)에서 증명되어 번호로 인용하는 것: `implicit-explicit-scheme-for-reaction-diffusion`의 (1)–(6) ((1) 한 걸음은 하나로 정해진다 (2) 순서 (3) 지켜지는 범위 (4) 완전 음함수 (5) 차분 정상해 (6) 음이 아닌 연립), `convergence-of-implicit-explicit-schemes`의 (1)–(4) ((1) **오차의 상한** (2) 가정이 성립하는 때 (3) 시각에 대해서는 1차 (4) 한쪽 기울기), `lie-splitting-for-reaction-diffusion`의 (1)–(7) ((1) **오차 O(k)** (2) 지켜지는 것 (3) 정확한 경우 (4) 흐름의 식 (5) 오차가 한쪽인 경우 (6) 멈춘 모양이 어긋난다 (7) 두 도구), `strang-splitting-for-reaction-diffusion`의 (1)–(4) ((1) **오차 O(k²)** (2) 지켜지는 것 (3) 리 분할과의 관계 (4) 상자), `discrete-energy-decay-for-reaction-diffusion`의 (1)–(5) ((1) 한 걸음의 감소 (2) 범위와 에너지 (3) 완전 음함수 (4) 차분 정상해로 (5) 부분합), `propagation-failure-on-a-lattice`의 (1)–(4) ((1) 비교와 존재 (2) **건너가지 못한다** (3) 시각도 격자일 때 (4) 원래 방정식과의 대비), `numerical-wave-speed`의 (1)–(3) ((1) 지수함수 꼴의 해 (2) 이보다 빨리 퍼지지 않는다 (3) 간격이 작을 때).

반응확산 방정식 10단원(방법 고르기)에서 증명되어 번호로 인용하는 것: `choosing-a-method-for-reaction-diffusion-equations`의 (1)–(3) ((1) 일차식으로 누르기 (2) 어림한 해의 오차 (3) 공간을 자를 때의 오차), `one-reaction-diffusion-problem-by-several-methods`의 (1)–(8) ((1) 위아래로 막기 (2) 길이 함수 (3) 단조로운 흐름 (4) 선형화 (5) 단조 반복 (6) 분기 (7) 차분법 (8) 분할), `reaction-diffusion-methods-that-fail`의 (1)–(11) ((1) 고윳값이 0 인 선형화 (2) 선형으로 잰 빠르기 (3) 반응을 양함수로 둔 큰 걸음 (4) 확산을 양함수로 둔 큰 걸음 (5) 성긴 격자 (6) 순서가 없는 연립방정식 (7) 고유함수의 방법과 에너지의 방법이 모두 말이 없는 경우 (8) 해를 겹치기 (9) 줄어드는 양이 없는 경우 (10) 분할의 정상해 (11) 선형으로 짐작한 무늬).

## 인용할 때 조심할 것

- 번호로 인용하는 것은 사실 쪽이다. 방법 항목은 절차의 걸음(단계 1, 첫째 단계)과 사실의 번호가 따로 있다.
- **최대 해의 존재는 자리에 따르는 f(x, u) 에 대한 것이 아니다.** f 는 u 만의 함수이다. 자리에 따르는 반응항은 비교 원리와 `monotone-iteration-for-steady-states` 에만 있다.
- `comparison-on-space-time-regions` (4)는 둘 가운데 **하나가 고전적**이어야 한다. 아랫해와 윗해가 모두 미분가능하지 않으면 사이에 해를 놓고 두 번 쓴다. (5)는 v, w, b 가 유계일 때이다.
- 같은 항목의 (6)은 b = 0 이고 영역이 연결일 때이다. 경계에서도 엄격한 것은 노이만 상자의 `reflection-method-for-reaction-diffusion` (5)(ii)뿐이다.
- **디리클레 면이 있으면 반사법은 f(0) = 0 을 요구한다.** `reaction-diffusion-on-bounded-domains` 는 요구하지 않지만 경계까지의 미분을 주지 않는다.
- `invariant-rectangles-for-reaction-diffusion-systems` 는 디리클레 조건이면 0 이 직사각형에 들어야 한다.
- `comparison-for-reaction-diffusion-systems` (2)(3)의 부호 조건은 뺄 수 없다((5)). 포식자와 먹이의 방정식에는 순서가 없다.
- `time-map-for-steady-states` 는 **공간이 1차원이고 양 끝이 0 이며 f(0) ≥ 0 일 때**이다. 해의 개수는 Λ(m) = L 인 m 의 개수이다.
- `linearized-stability-of-steady-states` (3)(4)는 구간의 디리클레 조건이다. 노이만의 상수가 아닌 정상해는 `instability-of-nonconstant-neumann-steady-states` 를 본다. μ₁ = 0 이면 아무 말도 하지 않는다.
- `convergence-to-steady-states` 는 구간의 것이다. 정상해가 무한히 많으면 집합으로 간다는 것까지이다.
- `chafee-infante-problem` 은 구간이 (0, π) 이다. 길이를 바꾸면 λ 도 바뀐다(`scaling-of-reaction-diffusion-equations` (1)).
- **진행파는 1 에서 0 으로 내려가고 오른쪽으로 움직이면 c > 0 이다.** 왼쪽으로 가는 것은 `travelling-wave-of-reaction-diffusion` (3)으로 뒤집는다.
- `minimal-speed-of-monostable-waves` 의 c* 가 2√(f′(0)) 인 것은 KPP형에서 확실하고, KPP형이 아니어도 그럴 수 있다(s(1 − s)(1 + νs) 에서 1 < ν ≤ 2 일 때). **선형화로 잰 빠르기는 아래 한계일 뿐이다.**
- `unique-speed-of-bistable-waves` (1)–(3)은 F(1) > 0 일 때이고 일반은 (4)이다.
- `spreading-speed-of-compactly-supported-data` (4)는 해가 콤팩트 집합마다 1 로 간다는 가정이 있다. 그 가정은 `hair-trigger-effect` 나 `extinction-and-propagation-for-bistable-reactions` (3)이 준다.
- `hair-trigger-effect` 는 f′(0) > 0 일 때이다. s²(1 − s) 같은 단안정형에는 쓸 수 없다.
- **고유함수의 배율이 둘이다.** `linear-reaction-and-critical-patch-size` 는 제곱의 적분이 1, `kaplan-eigenfunction-method` 는 적분이 1 이다.
- `fujita-blow-up` 은 처음 값이 0 이상이고 영함수가 아닐 때이다. p > 1 + 2/n 이어도 큰 처음 값은 폭발한다(그 (4)).
- `blow-up-rate-for-semilinear-heat-equations` 의 위 한계는 구간에서 시각에 대해 늘어나는 해의 것이다. 아래 한계는 그런 가정이 없다.
- `nonlinear-turing-instability` (2)는 상수해에서 벗어난다는 것이고 무늬로 간다는 것이 아니다. 무늬가 있다는 것은 `turing-bifurcation-in-the-schnakenberg-system` (2)의 문턱 가까이에서이고, 그 안정성은 증명하지 않았다.
- `epidemic-waves` 의 첫째 성분은 퍼지지 않는다. 두 성분이 모두 퍼지는 방정식의 진행파로 인용하지 않는다.
- 9단원의 차분법은 구간에서만이다. A 를 h² 으로 나누지 않았고 부호가 lap 과 반대이다.
- `strang-splitting-for-reaction-diffusion` (4)의 디리클레 상자는 **f 가 홀함수일 때**이다.
- `numerical-wave-speed` (2)는 위 한계이다. 계산한 해가 그 빠르기로 퍼진다는 말로 인용하지 않는다.
