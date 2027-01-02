# 표기와 약속: 슈뢰딩거 방정식

강의 `schrodinger-equation` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다. 글자를 새로 정할 때는 이 폴더 전체를 검색해 겹침을 확인한다. 1단원의 𝐋²(ℝⁿ; ℂ) 도구만 쓰러 온 사람은 "다른 강의에서 쓸 수 있는 도구"부터 읽는다.

## 강의 전체에서 지킨 것

- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 스톤의 정리, 자기수반성의 판정, 콤팩트성의 논법도 그렇다.
- **방정식은 i∂_tu = −½ lap u + Vu 이다**(ħ = m = 1). ½ 을 뺀 식이 아니다. 물리 상수가 있는 꼴과 오가는 법은 `schrodinger-equation-and-probability-current` (1)이다. 비선형항은 κ|u|^{2σ}u 이고 **κ < 0 이 모이는 쪽**이다.
- **점은 (x, t) 이고 시각 t 가 마지막 좌표이다.** grad, div, lap 은 x 에 대한 것이다. 시각은 양쪽으로 간다.
- **푸리에 변환은 지수에 2π 가 있다.** 그래서 운동량은 ξ 가 아니라 2πξ 이고, 자유 입자의 군은 exp(−2π²it‖ξ‖²) 을 곱하는 것이다.
- **내적은 첫째 자리에 대하여 선형이다.** 물리학 책의 꺾쇠를 둘로 나눈 표기는 쓰지 않는다. 계수는 ⟨u, e_k⟩ 이고 작용소의 평균은 ⟨Au, u⟩ 이다.
- **유계가 아닌 작용소는 정의역을 함께 적는다.** 값이 없는 곳에 작용소를 쓰지 않는다. "gu 가 𝐋² 에 있다"는 말도 `multiplication-by-unbounded-functions-in-l2` 의 뜻이다.
- **생성작용소의 부호**: U(t) = e^{−itA} 이고 iu′ = Au 이다. u′ = −Au 의 반군(열방정식)과 부호가 다르다.
- **퍼텐셜은 실수값이다.** 예외는 `schrodinger-equation-and-probability-current` (2)의 연속방정식과 `domain-truncation-for-the-schrodinger-equation` (4)의 흡수 퍼텐셜이다.
- **함수 f 와 f 가 주는 원소 Jf 를 구별한다**(약해와 소볼레프 공간 입문의 약속). s > n/2 인 𝐇ˢ 의 원소만 "u 의 함수"를 갖는다.
- 물리의 말(측정하면, 입자가 간다)은 설명 글에만 있고 진술은 내적과 적분으로 적는다.
- **증명하지 않은 것**:
  - 스펙트럼 측도와 스펙트럼 정리, 본질 스펙트럼, 파동작용소와 일반 산란 이론. 유계가 아닌 자기수반작용소의 유니터리 군은 스펙트럼 측도 없이 만들었다.
  - **파동묶음이 R 과 T 의 비율로 갈라진다는 것.** 증명한 것은 정상상태의 등식 R + T = 1 이다.
  - 수소 원자의 상태를 묶인 상태와 연속 상태로 펼치는 정리. 고유벡터만으로는 모자란다는 것까지이다.
  - 스트리카츠 어림과 그것에 기대는 대역 존재와 산란, **솔리톤의 안정성**.
  - 비선형 방정식의 모든 시각의 해는 n = 1(모이는 쪽이고 2σ + 1 ≥ 5 이면 작은 처음값)과 n = 2 의 세제곱(모이는 쪽이면 작은 질량)뿐이다. n = 3 은 짧은 시각의 해와 폭발만 있다.
  - 전환점을 지나는 준고전 어림은 퍼텐셜이 일차함수일 때만 증명했다. 일반의 이음 규칙과 보어–조머펠트 조건은 수로 견주기만 한다.
  - 황금률은 일차의 전이 확률을 에너지로 적분한 식의 극한까지이다. 비선형 방정식의 스트랭 분해가 2차라는 것은 계산으로만 본다.
  - 스핀, 여러 입자의 통계, 자기장 안의 방정식, 측정. 도구로서의 목록은 `missing-tools.md`.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 확률밀도, 확률흐름 | $\lvert u \rvert^2$, $\mathfrak{j}_u = \operatorname{Im}(\overline{u}\operatorname{grad} u)$ | `schrodinger-equation-and-probability-current`. 강의 전체에서 쓴다 |
| 복소화 | $H_{\mathbb{C}}$, $T_{\mathbb{C}}$, $a_{\mathbb{C}}$, $\operatorname{Re}u$, $\overline{u}$ | `complex-l2-and-sobolev-spaces`. ū 는 **켤레**이고 평균이 아니다. **실수인 원소**는 Im u = 0 |
| 복소수값 공간 | $\mathbf{L}^2(\Omega; \mathbb{C})$, $\mathbf{H}^k(\Omega; \mathbb{C})$, $\mathbf{H}^1_0(\Omega; \mathbb{C})$, $\mathcal{R}^2(\Omega; \mathbb{C})$ | 같은 항목. 실수의 𝐋²(Ω) 와 그 부분공간의 복소화. 항목 안에서는 $\mathbf{L}^2$, $\mathbf{H}^s$ 로 줄인다 |
| 유계가 아닌 함수를 곱하기 | $gu = \mathsf{M}_gu$, $D(\mathsf{M}_g)$ | `multiplication-by-unbounded-functions-in-l2`. **안쪽 열린집합**은 그 항목의 말 |
| 푸리에–플랑셰렐 변환 | $\mathbf{F}$ | `fourier-transform-on-l2-of-rn`. 굵은 𝐅 는 원소의 변환, 산세리프 𝖥 는 함수의 변환 |
| 뒤집기, 옮기기, 늘이기, 돌리기 | $R$, $\tau_a$, $\delta_\lambda$, $\rho_P$, $e_a$ | 같은 항목. Rf(x) = f(−x), τ_af(x) = f(x − a), δ_λf(x) = f(x/λ), e_a(x) = exp(2πi⟨a, x⟩) |
| 푸리에 곱셈 작용소 | $m(\mathsf{D}) = \mathbf{F}^{-1}m\mathbf{F}$, $m^\sharp$ | 같은 항목 (5). m 은 주파수 ξ 의 함수이다. m(𝖣) 에 2πi 를 넣지 않는다 |
| 소볼레프 공간과 무게 | $\mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$, $\lVert u \rVert_s$, $\varpi$ | `sobolev-spaces-on-rn-by-fourier`. ϖ(ξ) = (1 + 4π²‖ξ‖²)^{1/2}. **s ≥ 0 만** |
| 매장과 곱의 상수 | $c_{n,s}$, $C_s$, $A(u)$ | 같은 항목 (4)(6). A(u) 는 𝐅u 의 절대적분을 대신하는 수이고 작용소가 아니다 |
| 네제곱과 여섯제곱의 노름 | $N_4(u)$, $N_6(u)$, $K_n$, $L_n$, $uv$, $uvz$ | `ladyzhenskaya-and-sobolev-inequalities` (5)(8). n ≤ 3 이고 𝐇¹₀(Ω; ℂ) 의 원소 |
| 유니터리 군, 생성작용소 | $U(t)$, $A$, $D(A)$ | `unitary-groups-and-their-generators`. Ax = lim (i/h)(U(h)x − x) |
| 자유 입자의 군 | $U_0(t)$, $A_0$ | `free-schrodinger-equation`. A₀ = −½ lap, 정의역 𝐇² |
| 자유 전파핵 | $K_t$, $e_t$, $\mathcal{D}_t$ | `free-schrodinger-propagator`. K_t(x) = (2πit)^{−n/2}e^{i‖x‖²/(2t)}. **e_t 는 e_a 와 다르다**. t ≠ 0 |
| 가우스 파동묶음 | $z = 1 + it/s^2$, $\sigma(t)$, $\widehat{\rho}(k)$ | `gaussian-wave-packets`. s 는 너비, σ(t)² 은 위치의 분산 |
| 운동량, 평균과 분산 | $P_j = -i\mathsf{D}_j$, $\overline{x}_j$, $\overline{p}_j$, $\mathsf{V}_x$, $\mathsf{V}_p$, $\mathsf{C}$ | `uncertainty-principle-in-l2`. 여기의 윗줄은 **평균**이다 |
| 고른 힘 | $\theta_t$, $U_F(t)$ | `particle-in-a-uniform-field`. V(x) = −⟨F, x⟩ |
| 유계 영역의 형식 | $\mathfrak{a}(u, v)$ | `schrodinger-equation-by-eigenfunctions`. 첫째 자리에 선형이고 𝔞(u, v) = ⟨Au, v⟩ |
| 상자 | $S_m$, $E_m$, $s_m$ | `particle-in-a-box` |
| 원 위의 입자 | $\theta$, $\kappa_k = k + \theta/2\pi$, $w_k$, $U^\theta$, $A^\theta$ | `particle-on-a-circle`. θ 는 경계조건의 위상 |
| 되살아남 | $T = 4\ell^2/\pi$, $c_j$, $\tau_a$ | `quantum-revivals`. 여기의 τ_a 는 원의 회전 |
| 영상 | $W_\mp$, $U_\mp$, $A_\mp$, $x^*$ | `images-for-the-schrodinger-equation`. 위의 부호가 디리클레 |
| 산란의 진폭과 계수 | $\mathsf{t}$, $\mathsf{r}$, $T$, $R$, $k_\pm$, $\operatorname{Wr}$ | `scattering-by-a-one-dimensional-potential`. 소문자가 복소 진폭, 대문자가 흐름의 비율 |
| 우물의 크기 | $Z = a\sqrt{2V_0}$ | `finite-square-well`. **너비가 2a** 이다 |
| 점 퍼텐셜 | $g$, $f_u$ | `delta-potential`. 퍼텐셜은 −gδ 이고 g > 0 이 끄는 쪽. δ 는 형식의 이름이다 |
| 전달행렬 | $M_V$, $\alpha$, $\beta$, $\tau$, $T_N$ | `transfer-matrix-method`. **왼쪽 계수를 오른쪽 계수로** 보낸다. τ = Re(αe^{ikd}), T_N 은 토막 N개의 투과 계수 |
| 비르만–슈윙거 | $q_V$, $b_s$, $K_s$, $N(V)$ | `bound-states-by-the-birman-schwinger-method`. N(V) 는 음의 고윳값의 개수(중복도까지) |
| 조화진동자 | $\eta_n$, $e_n$, $c_n(u)$, $\mathcal{X}$, $\mathcal{D}$, $A$, $A_\omega$, $S_\omega$ | `quantum-harmonic-oscillator`. 번호는 0 부터, 𝒟 는 A 의 정의역 |
| 일차 작용소 | $\mathsf{a}$, $\mathsf{a}^*$ | `quantum-harmonic-oscillator` 는 (x ± 𝖣)/√2, `reflectionless-potential` 은 𝖣 + tanh 쪽. 항목마다 다르다 |
| 멜러 핵 | $M_r$, $G_t$, $T_c$, $\mathbf{G}$ | `mehler-kernel-and-oscillator-propagator` |
| 결맞은 상태 | $q(t)$, $p(t)$, $\alpha(t)$, $\mu$ | `coherent-states` |
| 중심 퍼텐셜 | $T_Y$, $T_{l,m}$, $J_+$, $\widehat{\mathsf{Y}}_{l,m}$ | `central-potentials-and-the-radial-equation`. n = 3. J₊ 는 반직선의 함수가 주는 원소 |
| 수소 원자 | $Z$, $N$, $w_{N,l,m}$ | `hydrogen-atom-energy-levels`. Z 는 핵전하, N 은 **주양자수**. 에너지 −Z²/(2N²) |
| 자기수반작용소 | $A \subseteq B$, $\overline{A}$, $A^*$, $\operatorname{Sp}(A)$, $A \ge m$ | `unbounded-self-adjoint-operators`. 윗줄은 **폐포**이다 |
| 아래로 유계인 형식 | $X$, $\iota$, $a(v, u)$, $c_0$, $c_1$ | `operators-from-semibounded-forms`. **a(v, u) = ⟨v, Au⟩** 이고 u 가 둘째 자리이다 |
| 자기수반작용소의 군 | $e^{-itA}$ | `unitary-group-of-a-self-adjoint-operator` |
| 시각에 따르는 퍼텐셜 | $B(t)$, $b$, $\mathfrak{b}(t) = \int_0^tb$, $D_m$, $U(t, s)$ | `dyson-series-for-time-dependent-potentials`. U 의 변수가 둘이다 |
| 리츠 값 | $\mu_k$, $\lambda_k^F$, $K$, $M$ | `rayleigh-ritz-method`. F 는 시험공간, M 은 질량행렬 |
| 줄인 분해 작용소 | $S$, $d$, $\beta$ | `perturbation-of-an-isolated-eigenvalue`. d 는 나머지 스펙트럼까지의 거리, β ≤ 1/8 |
| 전이 진폭 | $\mathsf{a}(t)$, $\mathsf{a}_1(t)$, $I_t(y)$, $\omega = E_f - E_i$ | `time-dependent-perturbation` |
| 리우빌–그린 어림 | $\Lambda$, $F$, $S$, $\mathcal{V}$ | `liouville-green-approximation`. 𝒱 는 오차를 재는 변동 |
| 준고전 개수 | $a_h$, $N_h(E)$, $\Sigma(E)$ | `semiclassical-counting-of-eigenvalues`. h 는 작은 상수이고 격자 간격이 아니다 |
| 비선형 방정식 | $\kappa$, $\sigma$, $\mathsf{N}(u)$, $f_u$, $T_\pm$ | `local-existence-for-the-nonlinear-schrodinger-equation`. s > n/2. T_− < 0 < T_+ |
| 질량, 에너지, 운동량 | $\lVert u \rVert^2$, $\mathcal{E}(u)$, $\mathsf{P}_j(u)$ | `conservation-laws-of-the-nonlinear-schrodinger-equation`. 비선형항의 계수는 κ/(σ + 1) |
| 무게의 제곱 | $G(t) = \lVert \lvert x \rvert u(t) \rVert^2$ | `virial-identity-and-blow-up` |
| 주기적 소볼레프 공간 | $\mathbf{H}^s_{\mathrm{per}}$, $\widehat{u}(\nu)$, $\mathcal{T}_M$, $P_M$, $I_M$, $N = 2M + 1$ | 9단원. `periodic-sobolev-spaces-and-trigonometric-interpolation`. P_M 은 자르기, I_M 은 보간 |
| 격자열, 이산 작용소 | $\mathcal{V}_J^{\mathbb{C}}$, $L_h$, $\mu_n$, $\mu_*$ | `crank-nicolson-for-the-schrodinger-equation`, `explicit-schemes-for-the-schrodinger-equation`. k 는 시각 간격, h 는 자리 간격 |
| 나눈 걸음 | $L_k$, $S_k$, $S_{k,M}$, $\mathsf{N}_t$, $\Phi_k$, $\Psi_k$ | `strang-splitting-for-the-schrodinger-equation` 은 선형, 뒤의 셋은 `split-step-method-for-the-nonlinear-schrodinger-equation` |

**강의 안에서 뜻이 여럿인 글자** (항목마다 다시 정한다):

- **A**: 생성작용소와 그것에 첨자를 단 것(A₀ 자유 입자, A_g 섭동, A_ω 진동수 ω, A^θ 원, A_∓ 반공간). **A(u) 는 수**이다(`sobolev-spaces-on-rn-by-fourier` (6)). `modulational-instability-of-plane-waves` 의 A₀ 는 양수인 진폭이다.
- **T**: 투과 계수, 끝 시각, 되살아나는 시간, 천천히 바뀌는 시간(`adiabatic-theorem`). T_Y, T_{l,m}, T_c 는 사상이고 T_± 는 최대 해의 끝 시각이다. **R**: 반사 계수, 뒤집기, 반지름.
- **S**: 줄인 분해 작용소, 준고전 어림의 적분, 스트랭의 한 걸음 S_k, 늘이기 S_ω, 상자의 정상상태 S_m.
- **M**: 전달행렬 M_V, 멜러 핵 M_r, 질량행렬, 고유공간, 질량의 값, 자르는 차수. 산세리프 𝖬_g 만 곱셈 작용소이다.
- **N**: 묶인 상태의 개수 N(V), 준위의 개수 N_h(E), 주양자수, 자리의 개수 2M + 1, 토막의 개수, 노름 N₄·N₆, 뺄 수 있는 집합. **𝖭(u)** 는 비선형항이고 **𝖭_t** 는 비선형항만 푸는 흐름이다.
- **Z**: 우물의 크기, 핵전하. **κ**: 비선형항의 계수, 공의 부피 κ_n, 원의 운동량 κ_k, `coherent-states` (5)의 계수 κ(t). **σ**: 비선형항의 차수, 파동묶음의 너비 σ(t). **ω**: 진동수, E_f − E_i, 정상파의 진동수.
- **k**: 파수 √(2E), 시각 간격, 번호. k′ 는 장벽 안의 감쇠율이다. **h**: 준고전 상수, 자리 간격. **μ**: 최소최대값 μ_k, 격자의 고윳값 μ_n, 결맞은 상태의 평균 준위.
- **ϖ**: 𝐇ˢ 의 무게이다. `coherent-states` (5)에서만 Im(z′z̄) 이다. 두 항목을 함께 쓰는 곳에서는 뒤의 것을 풀어 적는다.
- **𝖺**: 내림 작용소(조화진동자), sech² 퍼텐셜의 일차 작용소, 전이 진폭 𝖺(t).
- **c_n**: 에르미트 계수 c_n(u), 하디 상수 (n − 2)/2, 매장의 상수 c_{n,s}, 되살아남의 계수 c_j. **C_s** 도 𝐇ˢ 와 𝐇ˢ_per 에서 값이 다르다.
- **τ_a**: ℝⁿ 의 옮기기, 원의 회전(`quantum-revivals`). **e** 에 첨자를 단 것: 기저 e_n, 진동 e_a, 이차 위상 e_t.
- **𝒟**: 조화진동자의 정의역, 첨자가 있는 𝒟_t 는 유니터리 사상. **𝒱**: 리우빌–그린의 오차, 𝒱_J^ℂ 는 격자열의 공간.
- **윗줄**: 켤레 ū, 평균 x̄_j, 폐포 Ā. 켤레가 아니면 그 항목에서 밝힌다.
- **노름**: ‖·‖_s 는 푸리에 무게의 것, ‖·‖_{𝐇^k} 는 도함수의 것이고 k ≥ 2 이면 값이 다르다(`sobolev-spaces-on-rn-by-fourier` (2)(ii)).
- **형식의 자리**: 3단원의 𝔞(u, v) = ⟨Au, v⟩ 와 6단원의 a(v, u) = ⟨v, Au⟩ 는 u 의 자리가 반대이다. 7단원의 레일리–리츠는 다시 a(u, v) 로 적는다. 실수인 값에서만 차이가 사라진다.

## 용어

- **1단원**: **퍼텐셜**·**자유 슈뢰딩거 방정식**·**확률밀도**·**확률흐름**·**정상상태**(`schrodinger-equation-and-probability-current`), **복소화**·**실수인 원소**, **안쪽 열린집합**, **푸리에–플랑셰렐 변환**·**푸리에 곱셈 작용소**, **u 의 함수**·**소볼레프 매장**·**아그몬 부등식**(`sobolev-spaces-on-rn-by-fourier`), **라디젠스카야 부등식**·**소볼레프 부등식**(`ladyzhenskaya-and-sobolev-inequalities`), **유니터리 군**·**생성작용소**·**뒤아멜 공식**(`unitary-groups-and-their-generators`).
- **2단원**: **자유 전파핵**·**분산 어림**, **가우스 파동묶음**, **불확정성 부등식**.
- **3단원**: **되살아남**(`quantum-revivals`). 고유함수의 방법과 영상의 방법은 절차가 있는 항목이다.
- **4단원**: **투과 계수**·**반사 계수**·**투과 진폭**·**반사 진폭**, **터널링**, **묶인 상태**, **점 퍼텐셜**, **전달행렬**, **비르만–슈윙거 작용소**·**비르만–슈윙거 원리**, **바르그만 부등식**.
- **5단원**: **조화진동자**·**사다리 작용소**, **멜러 핵**·**렌즈 변환**, **결맞은 상태**, **하디 부등식**·**쿨롱 부등식**, **반지름 방정식**·**원심 퍼텐셜**, **주양자수**.
- **6단원**: **확장**·**대칭작용소**·**자기수반**·**극한쌍**·**닫혀 있다**·**폐포**·**본질적으로 자기수반**·**심**·**분해집합**·**분해 작용소**(`unbounded-self-adjoint-operators`), **형식의 정의역**·**디리클레 작용소**·**노이만 작용소**·**프리드리히스 확장**(`operators-from-semibounded-forms`), **상대적으로 유계**, **스톤의 정리**, **무한소로 유계**·**슈뢰딩거 작용소**, **다이슨 급수**, **에렌페스트 정리**.
- **7단원**: **최소최대값**·**레일리–리츠 방법**, **템플 부등식**·**템플–가토 부등식**, **줄인 분해 작용소**, **전이 진폭**·**전이 확률**·**라비의 공식**, **리우빌–그린 어림**(**WKB 어림**)·**전환점**, **단열 정리**.
- **8단원**: **비선형 슈뢰딩거 방정식**·**𝐇ˢ-해**·**최대 해**·**폭발한다**, **질량**·**에너지**·**운동량**, **정상파**·**솔리톤**, **비리얼 등식**, **유사등각 변환**, **선형화한 방정식**.
- **9단원**: **주기적 소볼레프 공간**·**삼각다항식 보간**·**겹침**, **크랭크–니컬슨 방법**, **도약법**, **리 분해**·**스트랭 분해**, **분할 단계 방법**, **흡수 퍼텐셜**·**투명 경계 조건**.
- **10단원**(방법 고르기): `choosing-a-method-for-the-schrodinger-equation`, `one-wave-packet-by-several-methods`, `where-methods-fail-for-the-schrodinger-equation`.

강의 안에서 가려 쓸 말:

- **정상상태**는 선형 방정식의 e^{−iEt}φ 이고 제곱적분가능하지 않아도 된다(평면파, 산란의 해, 에어리 함수). **묶인 상태**는 제곱적분가능한 것이다. **정상파**는 비선형 방정식의 e^{iωt}Q 이고 지수의 부호가 반대이다.
- **묶인 상태**의 뜻이 항목마다 적혀 있다. `finite-square-well` 은 미분방정식의 해로, `bound-states-by-the-birman-schwinger-method` 는 형식으로 정하고, 둘이 같다는 것이 뒤 항목의 (7)이다. 본문에서는 "속박 상태"라 하지 않는다.
- **고윳값**은 4·5단원에서 형식의 등식으로, 6단원부터 작용소로 정한다. 두 뜻을 잇는 것은 `operators-from-semibounded-forms` (1)이다.
- **해**의 뜻이 다섯이다: 모든 점에서 성립하는 해(1단원), 시험함수로 적은 약한 해(`unitary-groups-and-their-generators` (4), `free-schrodinger-equation` (3)), 뛰는 점에서 C¹ 인 1차원의 해(4단원), 적분방정식의 해(`dyson-series-for-time-dependent-potentials`), 𝐇ˢ-해(8단원). 어느 것인지 적는다.
- **공명**은 투과 계수가 1 인 에너지(`tunnelling-through-a-rectangular-barrier` (3), `transfer-matrix-method` (3))와 섭동의 진동수가 맞는 경우(`time-dependent-perturbation` (3))의 둘이다.
- **겹침**은 셋이다: 정상상태를 더한 것(`schrodinger-equation-and-probability-current` (4)), 고윳값이 같은 것(`particle-in-a-box` (2)), 격자에서 두 진동이 같아 보이는 것(`periodic-sobolev-spaces-and-trigonometric-interpolation` (6)).
- **비리얼 등식**은 수소 원자의 에너지의 것(`hydrogen-atom-energy-levels` (4))과 비선형 방정식의 G″ 의 것(`virial-identity-and-blow-up` (3))이 있다.

다른 강의와 겹치는 이름과 기호:

- **열방정식**(`heat-equation.md`): 생성작용소 A 는 iu′ = Au, 그 강의의 생성자는 u′ = −Au 이다. **정상상태**는 거기서 시각에 따르지 않는 온도이다. K_t(자유 전파핵)와 열핵 𝖪 는 글꼴이 다르다. **뒤아멜 공식**은 꼴이 같고 −i 가 붙는다.
- **파동방정식**(`wave-equation.md`): 거기의 **반사 계수**·**투과 계수**는 𝗋, 𝗍(진폭의 비율, 실수)이고, 여기서는 𝗋, 𝗍 가 복소수인 **진폭**이고 **계수**는 흐름의 비율 R, T 이다. **정상파**는 상자 안의 선형 파동(`standing-waves-in-a-box`)이다. 최대 존재 시각은 거기 T^*, 여기 T_± 이다. **도약법**은 두 방정식의 것이 다르다.
- **반응확산 방정식**(`reaction-diffusion-equations`): 리 **분할**·스트랭 **분할**(`lie-splitting-for-reaction-diffusion`, `strang-splitting-for-reaction-diffusion`)이라 하고 여기는 리 **분해**·스트랭 **분해**라 한다. 같은 생각이고 정리는 따로 있다. 𝖭_t 의 뜻도 비슷하지만 미분방정식이 다르다. **최대 해**와 **폭발한다**는 거기서 최댓값 노름, 여기서 ‖·‖_s 로 정한다. 상미분방정식 입문의 **최대 해**(`maximal-solution`)와도 다른 정의이다.
- **전달행렬**: 1차원 이징 모형의 것(`ising-chain-transfer-matrix`)과 이름만 같다.
- **푸리에 변환과 제타 함수**(`fourier-transform-and-zeta.md`): 𝖥 는 함수의 변환이고 𝐅 가 그것을 𝐋² 으로 넓힌 것이다. 굵은 𝐅 를 기본 영역으로 쓰는 강의(모듈러 형식, 쌍곡기하)와 글자가 같다. **불확정성 부등식**은 셋이다: 함수의 `heisenberg-uncertainty-principle`, 유한차원의 두 관측량의 `uncertainty-for-observables`, 𝐋² 의 원소의 `uncertainty-principle-in-l2`.
- **힐베르트 공간 입문**(`hilbert-spaces-intro.md`)·**함수해석**(`functional-analysis.md`): Sp(A) 는 같은 기호이고 유계이면 뜻이 같다(`unbounded-self-adjoint-operators` (7)). 유계 작용소의 고른 정리(스펙트럼 반지름, 보렐 함수 계산)를 유계가 아닌 A 에 쓰지 않는다. 𝖬_g, 𝖢 의 글자가 겹친다.
- **약해와 소볼레프 공간 입문**(`sobolev-spaces-intro.md`): 𝐇^k 는 그 강의의 것의 복소화이고 𝐇ˢ 의 노름만 다르다. 산세리프 𝖥, 𝖤 는 거기서 다른 사상이다. κ_n 은 같은 뜻이다.
- **곡선의 미분기하**(`differential-geometry-of-curves.md`): ϖ 는 거기서 평면을 ℂ 로 옮기는 사상이다.
- **특수함수 입문**(`special-functions-intro.md`): η_n, Ai, 𝓨_l, 𝖸_{l,m} 을 그대로 쓴다. 거기의 **평면파**는 exp(ix⟨ξ, w⟩) 이다.
- **양자정보 입문**(`quantum-information-intro.md`): 유한차원이다. 산세리프 𝖢, 𝖯 가 겹치고, 내적의 어느 자리가 선형인지는 같다.
- **심**(`unbounded-self-adjoint-operators`)과 **확장**(정의역을 넓힌 작용소)은 논리·가군·부분함수의 같은 낱말과 관계없다. **질량**은 입자의 질량이 아니라 ‖u‖² 이다. **나머지**는 잔차 Ax − ηx 이고 나눗셈의 나머지가 아니다.
- **변분법**(`calculus-of-variations-intro.md`)의 허용함수의 집합 𝓨, 구면조화함수의 공간 𝓨_l 과 `where-methods-fail-for-the-schrodinger-equation` (4)의 𝒴 는 저마다 다르다.

## 다른 강의에서 쓸 수 있는 도구

1단원의 여섯 항목은 이 방정식과 관계없이 쓸 수 있게 적었다. 나비에–스토크스 방정식과 헬름홀츠 방정식의 강의가 이미 인용한다.

- **`complex-l2-and-sobolev-spaces`** (functional-analysis): 실수의 𝐋²(Ω), 𝐇^k(Ω), 𝐇¹₀(Ω) 의 정리를 복소수값으로 옮길 때. **아무 열린집합 Ω 에서나** 쓴다. (1) 기저와 조밀성은 복소화에서도 그대로 (2) 작용소의 노름, 수반, 역, 콤팩트성 (3) 유계·강압적·대칭인 형식 (4) 함수가 주는 원소와 내적의 적분 (5) 시험함수가 조밀하다. (ii)에 𝐇¹₀(ℝⁿ) = 𝐇¹(ℝⁿ) (6) 약한 도함수의 판정과 부분적분 (7) 유계 함수를 곱하기.
- **`multiplication-by-unbounded-functions-in-l2`** (functional-analysis): 유계가 아닌 g 를 곱한다는 말의 뜻. g 는 상자마다 적분가능하면 되고 Ω 의 콤팩트 집합마다 유계이다. 빠진 점이 있는 1/|x| 같은 함수도 된다. (1) 시험함수로 하는 판정 (2) 연산 (i)–(ix) (3) 닫혀 있음과 수반, **시험함수가 심** (4) 보간 (5) 극한 (6) 군 e^{−itg} 와 **g ≥ 0 일 때의 반군 e^{−tg}**((iv)(v). 열방정식 쪽에서 쓸 수 있다) (7) 나누기.
- **`fourier-transform-on-l2-of-rn`** (harmonic-analysis): **𝐋²(ℝⁿ; ℂ) 전체의 푸리에 변환**. (1) 유니터리이고 𝐅𝐅 = R (2) 절대적분가능하면 적분으로 쓴 것과 같다. (ii) 끊은 함수의 극한 (3) 약한 도함수가 있는 것 ⇔ ξ_j𝐅u 가 𝐋² 에 있는 것 (4) 옮기기·늘이기·돌리기 (5) 푸리에 곱셈 작용소 (6) 절대적분가능한 h 와 𝐋² 의 원소의 합성곱.
- **`sobolev-spaces-on-rn-by-fourier`** (partial-differential-equations): **s ≥ 0 인 모든 실수의 𝐇ˢ(ℝⁿ; ℂ)**. (1) 완비성과 시험함수의 조밀성 (2) 정수 차수이면 약한 도함수의 것과 같은 집합. (iii) lap u 가 𝐋² 에 있으면 𝐇² (3) 보간 (4) **s > k + n/2 이면 C^k**, 상수 c_{n,s} (5) 아그몬 부등식. n = 1, 2, 3 의 상수까지 (6) s > n/2 이면 곱에 닫혀 있다, 다항식의 국소 립시츠 (7) 푸리에 곱셈 작용소의 차수. 음수 차수와 ℝⁿ 이 아닌 영역의 것은 없다.
- **`ladyzhenskaya-and-sobolev-inequalities`** (partial-differential-equations): (1) n = 1 (2) **n = 2 의 네제곱**(라디젠스카야) (3) n = 3 의 네제곱 (4) **n = 3 의 여섯제곱**(소볼레프)과 n = 2 의 여섯제곱. 여기까지 ℝⁿ 의 C_c¹ 의 함수이다. (5)–(8)은 **n ≤ 3 과 아무 열린집합의 𝐇¹₀(Ω; ℂ)**: (5) 두 원소의 곱 uv ∈ 𝐋² 과 N₄ (6) 삼중 적분의 등식 (7) 유계이고 𝐋² 에서 수렴하면 N₄ 로 수렴 (8) 세 원소의 곱과 N₆. 상수는 가장 좋은 것이 아니고, 일반 차원과 일반 지수의 것은 없다.
- **`unitary-groups-and-their-generators`** (functional-analysis): 아무 복소 힐베르트 공간(가분일 필요가 없다). (1) 생성작용소의 정의역은 조밀하고 군을 따라 미분된다 (2) 대칭이고 닫혀 있다 (3) A ± i 는 전단사 (4) **약한 해의 유일성과 뒤아멜 공식** (5) 미분가능한 해가 되는 조건 (6) 유계 작용소·곱셈·기저·옮기기로 만드는 군. 거꾸로 자기수반작용소에서 군을 만드는 것은 `unitary-group-of-a-self-adjoint-operator` (1)이다.

그 밖에: `hardy-and-coulomb-inequalities` (1)(n ≥ 3 의 하디)·(3)(n ≥ 2 이면 원점 근처에서 0 인 시험함수도 𝐇¹(ℝⁿ; ℂ) 에서 조밀하다), `unbounded-self-adjoint-operators`·`operators-from-semibounded-forms`·`kato-rellich-theorem`(추상적인 자기수반작용소), `residual-bounds-for-eigenvalues`(계산한 고윳값의 오차), `periodic-sobolev-spaces-and-trigonometric-interpolation`(원 위의 𝐇ˢ 와 보간의 오차)도 이 방정식과 관계없이 쓴다.

## 증명되어 번호로 인용하는 것

폴더는 따로 적지 않으면 partial-differential-equations 이다. 1단원의 여섯 도구의 번호는 위 절에 있다.

슈뢰딩거 방정식 1단원(방정식과 도구)에서 증명되어 번호로 인용하는 것: `schrodinger-equation-and-probability-current`의 (1)–(5) ((1) 물리 상수가 있는 꼴 (2) 연속방정식 (3) 확률의 보존과 유일성. (i) ℝⁿ (ii) 유계 영역 (4) 정상상태와 겹침 (5) 평면파와 분산 관계), `symmetries-of-the-schrodinger-equation`의 (1)–(6) ((1) 평행이동, 회전, 상수배 (2) 갈릴레이 변환 (3) 크기 바꾸기 (4) 시간 반전 (5) 게이지 변환 (6) 가속하는 좌표계).

슈뢰딩거 방정식 2단원(자유 입자)에서 증명되어 번호로 인용하는 것: `free-schrodinger-equation`의 (1)–(5) ((1) 군과 생성작용소 (2) 고전적 해. (i) 급감소함수 (ii) s > n/2 + 2 (3) **시험함수만으로 하는 약한 해의 유일성** (4) 보존되는 양 (5) 더 매끄러워지지 않는다), `free-schrodinger-propagator`의 (1)–(6) ((1) 복소 가우스 함수의 변환 (2) 핵으로 적은 해 (3) **분산 어림** (4) 인수분해 (5) 곧바로 퍼진다 (6) 핵의 적분), `gaussian-wave-packets`의 (1)–(6) ((1) 해 (2) 위치 (3) 운동량 (4) 흐름 (5) 최댓값 (6) 퍼지는 시간), `large-time-profile-of-a-free-particle`의 (1)–(5) ((1) 점근 모양 (2) 오차 (3) 속도의 분포 (4) 국소 감쇠 (5) 정상상태가 없다), `uncertainty-principle-in-l2`의 (1)–(4) ((1) 부등식 (2) 교환 관계 (3) 자유 입자의 퍼짐 (4) 여러 변수), `particle-in-a-uniform-field`의 (1)–(4) ((1) 해의 공식 (2) 평균과 분산 (3) 정상상태 (4) 제곱적분가능한 정상상태가 없다).

슈뢰딩거 방정식 3단원(갇힌 입자)에서 증명되어 번호로 인용하는 것: `schrodinger-equation-by-eigenfunctions`의 (1)–(5) ((1) 고유함수의 기저 (2) 군과 생성작용소. (i)–(iii) (3) 에너지 (4) 유일성 (5) 거의 되돌아온다), `particle-in-a-box`의 (1)–(5) ((1) 준위 (2) 겹치는 준위 (3) 포물선 모양의 처음 상태 (4) 상수인 처음 상태 (5) 벽이 받는 힘), `particle-on-a-circle`의 (1)–(4) ((1) 군과 경계조건 (2) 준위와 흐름 (3) 직선의 해를 감는다 (4) 핵의 급수는 수렴하지 않는다), `quantum-revivals`의 (1)–(4) ((1) 원 (2) 복사본의 합 (3) 구간 (4) 변이 둘인 상자), `images-for-the-schrodinger-equation`의 (1)–(4) ((1) 반공간 (2) 구간 (3) 핵의 영상은 더할 수 없다 (4) 벽에 부딪친 파동묶음).

슈뢰딩거 방정식 4단원(1차원의 퍼텐셜)에서 증명되어 번호로 인용하는 것: `scattering-by-a-one-dimensional-potential`의 (1)–(6) ((1) 해 공간과 보존량 (2) 진폭 (3) **R + T = 1** (4) 어느 쪽에서 보내도 같다 (5) 모두 되돌아오는 에너지 (6) 계단), `tunnelling-through-a-rectangular-barrier`의 (1)–(4) ((1) 터널링 (2) E = V₀ (3) 공명 (4) 두꺼운 장벽), `finite-square-well`의 (1)–(7) ((1) 에너지의 조건 (2) 개수 (3) 무한히 깊은 우물과 비교 (4) 그려서 찾기 (5) 벽에 붙은 우물 (6) 마디의 수 (7) 문턱), `delta-potential`의 (1)–(6) ((1) 아래로 유계 (2) 두 가지로 적은 같은 문제 (3) 묶인 상태 (4) 투과와 반사 (5) 좁은 우물의 극한 (6) 두 점), `transfer-matrix-method`의 (1)–(6) ((1) 읽는 법 (2) 곱하기 (3) 공명 투과 (4) 같은 토막 N개 (5) 띠와 틈 (6) 계단으로 어림하기), `bound-states-by-the-birman-schwinger-method`의 (1)–(7) ((1) 콤팩트 (2) **비르만–슈윙거 원리** (3) 세는 공식 (4) 바닥 상태 (5) 최소최대 공식 (6) 얕은 우물 (7) 상미분방정식의 해와 같다), `bounds-on-the-number-of-bound-states`의 (1)–(6) ((1) 영점을 세기 (2) 바르그만 부등식 (3) 온 직선 (4) 반직선 (5) 적어도 하나 (6) 네모 우물), `reflectionless-potential`의 (1)–(4) ((1) 일차 작용소로 나누기 (2) 묶인 상태는 하나 (3) 되비치지 않는다 (4) 시간에 따르는 해).

슈뢰딩거 방정식 5단원(조화진동자와 수소 원자)에서 증명되어 번호로 인용하는 것: `quantum-harmonic-oscillator`의 (1)–(7) ((1) 사다리 (2) 에너지 준위 (3) 정의역과 에너지 (4) 시간에 따르는 해, U(2π) = −1 (5) 진동수 ω (6) 여러 변수 (7) 고전역학에서 갈 수 없는 곳), `mehler-kernel-and-oscillator-propagator`의 (1)–(6) ((1) 멜러 공식 (2) 렌즈 변환 (3) 전파핵 (4) 사분의 일 주기와 반 주기 (5) 분산 어림 (6) 열핵), `coherent-states`의 (1)–(5) ((1) 고전역학의 길을 따른다 (2) 내림 연산자의 고유벡터 (3) 준위의 분포 (4) 불확정성 (5) 이차식인 퍼텐셜), `hardy-and-coulomb-inequalities`의 (1)–(6) ((1) 하디 (2) 쿨롱 (3) 원점은 빼도 된다 (4) 상수와 등호 (5) 역제곱 퍼텐셜 (6) 반직선), `central-potentials-and-the-radial-equation`의 (1)–(5) ((1) 구면조화함수로 나누기 (2) 라플라시안 (3) 고유벡터의 성분 (4) 거꾸로 (5) 공 속의 입자), `hydrogen-atom-energy-levels`의 (1)–(6) ((1) 가장 낮은 에너지 (2) 고유함수 (3) **이것이 모두이다** (4) 비리얼 등식 (5) 바닥 상태의 크기 (6) 고유벡터로는 모자란다).

슈뢰딩거 방정식 6단원(존재와 유일성)에서 증명되어 번호로 인용하는 것(앞의 넷은 functional-analysis): `unbounded-self-adjoint-operators`의 (1)–(10) ((1) 수반과 폐포 (2) 허수를 더한 것의 노름 (3) **판정** (4) 역 (5) 스펙트럼 (6) 예 (7) 유계인 경우와의 일치 (8) 나누기 (9) 외딴 점 (10) 고유벡터의 기저), `operators-from-semibounded-forms`의 (1)–(5) ((1) 작용소 (2) 형식은 작용소로 정해진다 (3) **프리드리히스 확장** (4) 스펙트럼의 가장 작은 값 (5) 예), `kato-rellich-theorem`의 (1)–(5) ((1) 정리 (2) 심 (3) 아래로 유계 (4) α = 1 이면 안 된다 (5) 유계인 B), `unitary-group-of-a-self-adjoint-operator`의 (1)–(6) ((1) 존재 (2) **스톤의 정리** (3) 교환 (4) 에너지 (5) 약한 해 (6) 정상상태), `schrodinger-operators-with-singular-potentials`의 (1)–(6) ((1) 자기수반성. (ii) n ≤ 3 이고 제곱적분가능 + 유계 (2) 예 (3) 방정식의 해. (i)–(iii) (4) 여러 입자 (5) 수소 원자의 고유벡터는 모자란다 (6) 커지는 퍼텐셜), `dyson-series-for-time-dependent-potentials`의 (1)–(7) ((1) 존재와 유일성 (2) 다이슨 급수 (3) 노름과 진화 (4) 미분가능한 해 (5) 퍼텐셜을 바꾸면 (6) 시각에 따르지 않을 때 (7) 슈뢰딩거 방정식), `ehrenfest-theorem`의 (1)–(4) ((1) 모멘트가 남는다 (2) 정리 (3) 평균 위치의 힘과 같은 경우 (4) 차이), `nonuniqueness-for-the-schrodinger-equation`의 (1)–(5) ((1) 처음값이 영이지만 영이 아닌 해 (2) 제곱적분가능한 해가 아니다 (3) 벽의 조건에 따라 다르다 (4) 자기수반인 확장이 없다 (5) 시간의 거듭제곱 급수).

슈뢰딩거 방정식 7단원(어림의 방법)에서 증명되어 번호로 인용하는 것(`residual-bounds-for-eigenvalues`, `perturbation-of-an-isolated-eigenvalue`, `adiabatic-theorem` 은 functional-analysis): `rayleigh-ritz-method`의 (1)–(4) ((1) 언제나 위쪽 한계 (2) 수렴 (3) 오차는 제곱으로 준다 (4) 준위와의 관계), `residual-bounds-for-eigenvalues`의 (1)–(7) ((1) 가까운 스펙트럼 (2) 가장 좋은 수 (3) 템플 (4) 템플–가토 (5) 고유벡터의 오차 (6) 나머지가 0 일 때 (7) 둘째 점의 한계), `perturbation-of-an-isolated-eigenvalue`의 (1)–(5) ((1) 고윳값이 남는다 (2) 일차 (3) 이차 (4) 고유벡터 (5) 겹친 고윳값), `time-dependent-perturbation`의 (1)–(6) ((1) 일차의 진폭과 오차 (2) 일정한 섭동 (3) 진동하는 섭동과 공명 (4) 라비의 공식 (5) 전이율의 적분 (6) 천천히 켜고 끄기), `liouville-green-approximation`의 (1)–(6) ((1) 진동하는 쪽 (2) 지수함수인 쪽 (3) 고전역학의 말 (4) 언제 작은가 (5) 일차함수인 퍼텐셜 (6) 벽 사이의 에너지), `semiclassical-counting-of-eigenvalues`의 (1)–(4) ((1) 세는 공식 (2) 상공간의 넓이 (3) 정확히 풀리는 경우 (4) 거듭제곱 퍼텐셜과 높은 준위), `adiabatic-theorem`의 (1)–(5) ((1) 고유공간은 매끄럽게 움직인다 (2) 가토의 진화 (3) 단열 정리 (4) 위상 (5) 돌아가는 자기장).

슈뢰딩거 방정식 8단원(비선형 방정식)에서 증명되어 번호로 인용하는 것: `local-existence-for-the-nonlinear-schrodinger-equation`의 (1)–(6) ((1) 최대 해 (2) **폭발의 양자택일** (3) 처음값에 대한 연속성 (4) 매끄러움의 보존 (5) 방정식과의 관계. (i)–(iii) (6) 대칭. (i)–(iv)), `conservation-laws-of-the-nonlinear-schrodinger-equation`의 (1)–(4) ((1) 질량 (2) 에너지 (3) 운동량 (4) 국소적인 보존), `sharp-sextic-gagliardo-nirenberg-inequality`의 (1)–(3) ((1) 부등식. 상수 4/π² (2) 등호 (3) 에너지의 아래 한계), `global-solutions-of-the-nonlinear-schrodinger-equation`의 (1)–(4) ((1) 1차원. (i)–(iv) (2) 2차원의 세제곱 (3) 로그가 든 부등식 (4) 거친 노름의 성장), `solitons-of-the-nonlinear-schrodinger-equation`의 (1)–(5) ((1) 정상파를 모두 찾기 (2) 움직이는 솔리톤 (3) 흩어지는 쪽 (4) 정상파의 적분 (5) 다른 계수), `virial-identity-and-blow-up`의 (1)–(7) ((1) 무게가 유지된다 (2) 첫 도함수 (3) **비리얼 등식** (4) 폭발. (i)–(iii) (5) 시각의 위 한계 (6) 그런 처음값 (7) 1차원에서 무엇이 발산하는가), `pseudo-conformal-transformation`의 (1)–(4) ((1) 변환 (2) 질량 (3) 폭발하는 해 (4) 문턱을 올릴 수 없다), `modulational-instability-of-plane-waves`의 (1)–(4) ((1) 고른 해 (2) 선형화 (3) 물결무늬의 성장 (4) 원 위의 무늬).

슈뢰딩거 방정식 9단원(수치 방법, 모두 numerical-analysis)에서 증명되어 번호로 인용하는 것: `periodic-sobolev-spaces-and-trigonometric-interpolation`의 (1)–(7) ((1) 기본 성질 (2) 연속함수가 된다 (3) 곱 (4) 자유 입자의 시간 변화 (5) 자르기의 오차 (6) 보간 (7) 계수가 등비수열로 줄 때), `crank-nicolson-for-the-schrodinger-equation`의 (1)–(7) ((1) 풀리고 보존된다 (2) 오차 (3) 위상의 오차 (4) 큰 걸음은 지우지 않는다 (5) 한 걸음의 연산 (6) 변하는 퍼텐셜 (7) 세제곱 비선형항), `explicit-schemes-for-the-schrodinger-equation`의 (1)–(5) ((1) 오일러 방법 (2) 도약법 (3) 고전적 4단 룽게–쿠타 (4) 실수부와 허수부를 번갈아 고치기 (5) 후진 오일러), `strang-splitting-for-the-schrodinger-equation`의 (1)–(5) ((1) 참해 (2) 리 분해의 오차 O(k) (3) 스트랭 분해의 오차 O(k²) (4) 자리까지 바꾼 방법 (5) 교환자), `split-step-method-for-the-nonlinear-schrodinger-equation`의 (1)–(5) ((1) 원 위의 해 (2) 나눈 방정식과 보존 (3) 리 분해의 오차 (4) 평면파는 정확하다 (5) 상수 해 둘레의 성장), `domain-truncation-for-the-schrodinger-equation`의 (1)–(6) ((1) 자른 오차 (2) 필요한 길이 (3) 파가 빠져나간 뒤 (4) 흡수 퍼텐셜 (5) 투명 경계 조건 (6) 주기 상자).

슈뢰딩거 방정식 10단원(방법 고르기)에서 증명되어 번호로 인용하는 것: `choosing-a-method-for-the-schrodinger-equation`의 (1)–(2) ((1) 어느 길로 가도 같다 (2) 나머지로 재는 오차), `one-wave-packet-by-several-methods`의 (1)–(5) ((1) 답 (2) 렌즈 변환 (3) 전파핵 (4) 에르미트 함수의 급수 (5) 평균과 분산만 따라가기), `where-methods-fail-for-the-schrodinger-equation`의 (1)–(9) ((1) 영상으로 만든 핵 (2) 오래 지난 뒤의 일차 섭동 (3) 시간의 거듭제곱 급수 (4) **결합상수의 거듭제곱 급수**(½x² + gx⁴) (5) 전환점에서의 WKB (6) 오일러 방법 (7) 벽에 닿은 뒤의 상자 (8) 크랭크–니컬슨의 큰 걸음 (9) 폭발한 뒤의 계산).

## 인용할 때 조심할 것

- 번호로 인용하는 것은 사실 쪽이다. 방법 항목은 절차의 걸음(첫째·둘째, 단계 1–3)과 사실의 번호가 따로 있고, `strang-splitting-for-the-schrodinger-equation` 은 절차에도 (1)–(3)처럼 번호가 있다.
- `fourier-transform-on-l2-of-rn` 의 𝐅 는 원소의 변환이다. 적분으로 적으려면 (2)의 (i)이나 (iii)의 절대적분가능이 있어야 한다.
- `sobolev-spaces-on-rn-by-fourier` 의 (4)(6)은 s > n/2 이다. 같으면 안 된다. (2)(ii)의 두 노름은 k ≥ 2 에서 상수배만큼 다르다.
- `ladyzhenskaya-and-sobolev-inequalities` 의 (5)–(8)은 **𝐇¹₀** 의 것이다. 경계값이 0 이 아닌 𝐇¹(Ω) 의 원소에 쓰지 않는다. (8)(ii)의 수렴은 n ≤ 2 에서만이다.
- `free-schrodinger-propagator` (2)(3)은 절대적분가능하고 제곱적분가능한 f 의 것이다. K_t 는 절대적분가능하지 않으므로((6)) 핵의 무한합이나 영상의 합을 말없이 쓰지 않는다.
- `free-schrodinger-equation` (3)과 `schrodinger-operators-with-singular-potentials` (3)(iii)의 유일성은 **𝐋² 의 값을 갖는 연속인 해** 안에서이다. 점마다 방정식을 만족하는 함수로는 유일하지 않다(`nonuniqueness-for-the-schrodinger-equation` (1)).
- `schrodinger-equation-by-eigenfunctions` 는 유계 영역과 유계 퍼텐셜의 것이다. 조화진동자와 수소 원자에는 저마다의 항목을 쓴다.
- `bounds-on-the-number-of-bound-states` 는 1차원이다. `semiclassical-counting-of-eigenvalues` 도 1차원이고 V ≥ 0 의 립시츠 조건이 있다. 바일의 법칙으로 인용하지 않는다.
- `bound-states-by-the-birman-schwinger-method` (6)의 얕은 우물은 n = 1, 2 이다.
- `central-potentials-and-the-radial-equation` 의 퍼텐셜은 |V(r)| ≤ C(1 + 1/r) 이다. 역제곱 퍼텐셜은 `hardy-and-coulomb-inequalities` (5)뿐이다.
- `unbounded-self-adjoint-operators` 의 판정을 쓸 때 **대칭**만으로 끝내지 않는다. 대칭이지만 자기수반인 확장이 없는 예가 `nonuniqueness-for-the-schrodinger-equation` (4)이다.
- `kato-rellich-theorem` 은 α < 1 이다. `schrodinger-operators-with-singular-potentials` (2)는 s < n/2 이므로 n = 3 에서 쿨롱까지이다. (6)의 커지는 퍼텐셜은 형식으로 정한 작용소이고 시험함수가 심이라는 말은 없다.
- `perturbation-of-an-isolated-eigenvalue`, `time-dependent-perturbation`, `dyson-series-for-time-dependent-potentials` 의 섭동은 **유계 작용소**이다. ½x² 에 gx⁴ 를 더하는 것은 들지 않는다. `adiabatic-theorem` 은 A(s) 자체가 유계이다.
- `ehrenfest-theorem` 은 V 와 그 도함수가 유계일 때이다. (3)의 2차식 W 는 평균에 관한 등식이고 그 퍼텐셜의 해에 관한 것이 아니다. 조화진동자는 `coherent-states` 를 본다.
- `time-dependent-perturbation` (5)는 적분의 극한이다. 연속스펙트럼이 있는 계의 전이율로 인용하지 않는다.
- `liouville-green-approximation` 의 (1)(2)는 전환점이 없는 구간의 것이다. 전환점은 (5)의 일차함수에서만 지난다.
- `local-existence-for-the-nonlinear-schrodinger-equation` 은 σ 가 자연수이고 s > n/2 이다. n = 2, 3 에서 에너지 공간 𝐇¹ 의 해는 없다.
- `global-solutions-of-the-nonlinear-schrodinger-equation` (2)는 s ≥ 2 이다. (1)(iii)의 조건 ‖u₀‖⁴ < 3π²/(8|κ|) 은 `pseudo-conformal-transformation` (4)에서 올릴 수 없지만, (2)의 2/|κ| 가 가장 좋다는 말은 없다.
- `virial-identity-and-blow-up` 은 |x|u₀ 가 𝐋² 에 있어야 한다. (7)만 이 가정이 없다. T_+ 를 구하는 식이 아니라 위 한계이다((5)).
- `strang-splitting-for-the-schrodinger-equation` 은 주기적인 C⁴ 퍼텐셜의 선형 방정식이다. 비선형 방정식은 `split-step-method-for-the-nonlinear-schrodinger-equation` (3)의 리 분해만 증명되어 있다.
- `crank-nicolson-for-the-schrodinger-equation` (1)의 보존은 걸음이 아무리 커도 성립한다. 그것이 정확하다는 뜻이 아니라는 것이 (4)이다.
