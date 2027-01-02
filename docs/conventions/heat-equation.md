# 표기와 약속: 열방정식

강의 `heat-equation` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다. 글자를 새로 정할 때는 이 폴더 전체를 검색해 겹침을 확인한다.

## 강의 전체에서 지킨 것

- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 푸리에의 법칙, 뉴턴의 냉각, 픽의 법칙은 모형의 가정이지 정리가 아니다(`heat-conduction-model`).
- **점은 (x, t) 이고 시각 t 가 마지막 좌표이다.** lap, grad, div, Hess 는 x 에 대한 것이다.
- **방정식은 ∂_tu = lap u + F 이고 확산계수는 1 이다.** 확산계수가 드는 곳만 κ 로 적고 `heat-equation-in-n-variables` (3)으로 1 로 맞춘다. 편미분방정식 입문의 k 와 같은 것이다. **이 강의의 k 는 고윳값의 번호이거나 시각 간격(8단원)이다.**
- **해는 고전적 해이다.** 7단원에서만 약해를 쓰고 그때는 "약해"라고 적는다. 해의 모임(처음 시각까지 연속인지, 유계인지, 크기의 조건이 있는지)은 정리마다 진술에 있다.
- **영역의 가정이 단원마다 다르다**: 3단원은 ℝⁿ 전체(최대 원리는 유계 Ω), 4단원은 반직선·반공간·수직인 벽의 구석, 5단원은 모든 경계점에서 바깥 공 조건이 있는 유계 열린집합(거친 처음 온도의 것은 아무 유계 열린집합), 6단원의 에너지 방법은 경계가 매끄러운 유계 열린집합, 7단원은 추상적인 짝 (V, H, a)이다.
- **유계가 아닌 영역의 최대 원리는 ℝⁿ 전체, 반직선, 수직인 벽의 구석의 것만 있다.** `maximum-principle-for-parabolic-equations` 는 유계 Ω 의 것이고, 아무 유계가 아닌 영역에서 쓸 수 있는 것은 3단원에 없다. 반공간의 유일성은 4단원의 `image-method-for-the-heat-equation` (1)(2)에서 나온다.
- 디리클레 고유함수는 경계에서 0 으로 늘인 연속함수 U_k 로 쓰고, 𝐋² 의 원소 e_k 와 구별한다. 𝐋²(Ω), 𝐇¹(Ω), J_Ω, 𝖣, 바깥 공 조건, λ_k, μ_k 는 약해와 소볼레프 공간 입문의 것이다.
- **푸리에 변환은 지수에 2π 가 있고 앞에 상수가 없다.** 출처들과 다르다.
- 로뱅으로 적는다(로빈이 아니다).
- 다루지 않은 것: 계수가 유계이기만 한 방정식의 해의 연속성(드 조르지–내시–모저), 포물형 방정식의 샤우더 어림, 모든 양의 해의 적분 표현, 닮음해가 아닌 스테판 문제, 바일의 법칙, 공간이 2차원 이상인 유한요소법의 오차, 반응항이 있는 방정식의 해의 존재(이제 강의 `reaction-diffusion-equations` 2단원에 있다). 도구로서의 목록은 `missing-tools.md`.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 포물 경계 | $\Gamma_T$ | 1단원. `heat-equation-in-n-variables`. Ω̄ × {0} 과 ∂Ω × [0, T] 의 합집합. 윗면은 들지 않는다 |
| 열전도의 자료 | $q = -A\operatorname{grad} u$, $c$, $\rho$, $A_0$, $u_{\mathrm{out}}$ | `heat-conduction-model`. κ = A_0/(cρ). 그 항목의 c, ρ 는 비열과 밀도이다 |
| 걷기의 평균 | $A_h$ | `random-walk-and-diffusion` 안에서만. n = 1 |
| 닮음 변수, 모양 함수 | $\eta = x/\sqrt{t}$, $\varphi$ | `similarity-method-for-the-heat-equation`. u = t^{−α}φ(x/√t) |
| 오차함수, 여오차함수 | $\operatorname{erf}$, $\operatorname{erfc}$ | `error-function-and-step-data`. erf(z) = (2/√π)∫_0^z e^{−s²}ds, erfc = 1 − erf. 정규분포의 Φ 와 눈금이 다르다: erfc(z) = 2(1 − Φ(√2 z)) |
| 열침투율 | $e_i = A_i/\sqrt{\kappa_i}$ | `constant-flux-and-contact-temperature` 안에서만. **자연로그의 밑 e 와 글자가 겹친다** |
| 스테판 문제 | $\ell_0$, $B$, $s(t)$ | `stefan-problem-with-one-phase`. ℓ_0 은 닮음의 상수, B 는 스테판 수, s(t)는 자유경계 |
| 좌표의 곱, 급감소함수 | $x_\alpha$, $\mathcal{S}(\mathbb{R}^n)$ | 2단원. `rapidly-decreasing-functions-on-rn`. α 는 **번호 열**이고 다중지수가 아니다. 순서까지 셈한다 |
| ℝⁿ 의 푸리에 변환 | $\mathsf{F}f(\xi) = \int f(x)\exp(-2\pi i\langle x, \xi \rangle)\,dx$ | `fourier-transform-on-rn`. 절대적분가능한 함수에만. n = 1 이면 `fourier-transform` 의 것 |
| ℝⁿ 의 가우스 핵, 열핵 | $\mathsf{K}^n_t$, $\mathsf{K}^n_{4\pi t}$ | 같은 항목. 𝖪ⁿ_t(x) = t^{−n/2}exp(−π‖x‖²/t). **열핵은 첨자에 4πt 를 넣은 것**이다. 𝖪¹_t = 𝖪_t |
| ℝⁿ 의 합성곱 | $f * g$ | `convolution-on-rn`. 앞이 절대적분가능, 뒤가 연속이고 유계. 두 자리의 가정이 다르다 |
| 조건 (P) | | `plancherel-formula-on-rn` 안의 이름 |
| 포물형 작용소 | $\mathsf{P}$ | 3단원. `maximum-principle-for-parabolic-equations`. 0차항의 계수는 c ≤ 0 이거나 c ≤ κ_0 |
| 시공간으로 늘인 열핵 | $H(x, t)$ | `heat-kernel-on-rn` (6). ℝ^{n+1} − {0} 에서 정하고 t ≤ 0 이면 0 |
| 포물 길이 | $\lvert \alpha \rvert_*$ | 같은 항목. x 의 미분을 1, t 의 미분을 2 로 센다 |
| 열핵 적분 | $u(x, t) = \int \mathsf{K}^n_{4\pi t}(x - y)f(y)\,dy$ | `initial-value-problem-on-rn`. \|f\| ≤ Ae^{a‖y‖²}, 4at < 1. f 는 연속이 아니어도 된다 |
| 뒤아멜의 핵 | $P(x, \tau, s)$ | `inhomogeneous-heat-equation-on-rn`. τ 는 흐른 시간, s 는 출발 시각 |
| 라플라스 변환 | $\mathscr{L}f(s)$ | 4단원. `laplace-transform`. **s 는 실수**이다 |
| 반직선의 합성곱 | $f \star g$ | `laplace-transform-of-derivatives-and-convolutions`. ∫_0^t. ℝⁿ 의 ∗ 와 기호를 나눴다 |
| 반직선의 끝 온도의 핵 | $\psi(x, \tau)$ | `boundary-temperature-on-a-half-line` |
| 감쇠 깊이 | $d = \sqrt{2\kappa/\omega}$, $a = \sqrt{\omega/2}$ | `periodic-boundary-temperature` |
| 영상법의 거울점과 부호 | $y^*$, $\varepsilon_i$, $K_\Omega$ | `image-method-for-the-heat-equation`. ε_i = −1 이 디리클레, 1 이 노이만 |
| 로뱅 계수와 그 핵 | $h > 0$, $R_h(x, y, t)$ | `robin-condition-on-a-half-line`. 조건은 ∂_1u(0, t) = h u(0, t). **8단원의 h 는 격자 간격, R_h 는 사영** |
| 디리클레 고유계의 함수 | $U_k$, $\lambda_k$, $e_k$ | 5단원. `bounds-for-dirichlet-eigenfunctions`. J_ΩU_k = e_k. C_n = 2cosh(1)κ_n^{1/2}/κ_{n+1} |
| 영역의 열핵, 열 자취 | $p_\Omega(x, y, t)$, $\sum_k e^{-\lambda_kt}$ | `dirichlet-heat-kernel-of-a-domain`. (e_k)를 어떻게 골라도 같다((1)). x, y 는 폐포의 점이고 경계에서 0 이다 |
| 경계까지의 거리 | $\delta(y)$ | `short-time-and-long-time-expansions` |
| 반응항의 작용소 | $\mathsf{N}u$ | 6단원. `comparison-for-semilinear-heat-equations` 안에서만 |
| 에너지의 모임과 양 | $\mathcal{E}_T$, $E(t) = \int u^2$, $D(t) = \int \lVert \operatorname{grad} u \rVert^2$ | `energy-method-for-the-heat-equation`. **물리의 에너지가 아니다** |
| 레일리 몫 | $N(t) = \lVert \mathsf{D}u \rVert^2/\lVert u \rVert^2$ | `backward-uniqueness-for-the-heat-equation` (3). 단조감소 |
| 선험 한계, 끊는 자리 | $M$, $\Lambda = \frac{1}{T}\ln\frac{M}{\delta}$ | `regularized-backward-heat-problem` |
| 시각의 힐베르트 공간 값 함수 | $C([0, T]; H)$, $C^1(J; H)$, $u'$ | 7단원. `hilbert-space-valued-functions-of-time`. `space-of-bounded-functions-is-banach` 의 C([0, T], H)와 같다. 르베그–보흐너 공간을 쓰지 않는다 |
| 포물형 문제의 틀 | $V$, $H$, $a$, $H_0$, $\lambda_k$, $e_k$ | `weak-solution-of-a-parabolic-problem`. H_0 은 V 의 H 에서의 폐포이고 (e_k)는 **H_0 의** 기저이다. a 는 대칭이고 강압적 |
| 열 반군, 작용소 A 와 거듭제곱 | $\mathsf{S}(t)$, $A$, $D(A^j)$ | `heat-semigroup`. 𝖲(t)는 H_0 위의 작용소. f 의 열흐름의 시각 t 의 값((6)) |
| 형식 a 의 사영 | $R_m$, $R_h$ | `galerkin-method-for-parabolic-problems`, `semidiscrete-finite-elements-for-the-heat-equation`. 4단원의 로뱅 핵 R_h 와 다르다 |
| 격자의 수 | $k$, $h$, $r = k/h^2$, $W_{j,m}$, $\theta$ | 8단원. `theta-scheme-for-the-heat-equation`. k 는 시각 간격. 구간은 [0, π], h = π/J |
| θ-방법의 작용소, 증폭 인자 | $\mathsf{L}_\theta$, $\delta^2W$, $s_\nu$, $\gamma_\nu$ | 같은 항목. **γ_ν 는 수치의 증폭 인자**이고 다른 강의의 계수 γ 가 아니다 |
| 주기격자함수, 그 크기 | $\mathcal{P}_N$, $\lVert U \rVert_h$, $g(\xi)$ | `von-neumann-stability-analysis` |
| 질량 행렬, 강성 행렬 | $M$, $K$ | `galerkin-method-for-parabolic-problems`, `semidiscrete-finite-elements-for-the-heat-equation` |
| 끊은 급수와 끊은 영상의 합 | $S_K$, $I_N$ | 9단원. `one-heat-problem-four-ways`. 합의 번호는 ν 이다(k 는 시각 간격) |

**강의 안에서 뜻이 여럿인 글자** (항목마다 새로 정한다. 두 항목을 함께 인용할 때 확인한다):

- **h**: 로뱅 계수(1·4단원), 격자 간격(8·9단원), 처음 온도를 주는 𝐋² 의 원소(5단원), 걷기의 걸음. **R_h**: 로뱅 핵, 사영.
- **H**: 시공간으로 늘인 열핵, 힐베르트 공간. H_0 은 V 의 H 에서의 폐포이다.
- **K**: 강성 행렬, 끊는 번호, 구석의 핵 K_Ω. 열핵은 늘 산세리프 𝖪. **M**: 상한, 질량 행렬, 선험 한계. **S**: 𝖲(t)는 반군, S_K 는 부분합, 𝒮 는 급감소함수, 등거리사상 S(x) = Qx + p(`choosing-a-method-for-the-heat-equation` (4)).
- **E**: 에너지 E(t), 닮음해의 함수(`similarity-method-for-the-heat-equation` (4)), 고유공간 E_λ, 변환표의 함수. **Λ** 는 끊는 자리. **N**: 작용소 𝖭, 몫 N(t), 나눈 개수, 영상의 합의 개수.
- **ψ**: 반직선의 핵 ψ(x, τ), 닮음해의 함수. **φ**: 모양 함수, 방사형 처음 온도. **w**: 온도파, 차, 장벽.
- **α**: 닮음의 지수, 번호 열. **β**: 로뱅의 계수(6단원의 에너지 방법), 상한, 부호가 반대인 로뱅 예. **γ**: 횔더 지수(3단원), 에너지 방법의 비율, 증폭 인자 γ_ν. **δ**: 거리, 잰 오차, 차분 δ²W.
- **C_n**: 고유함수의 크기의 상수. 앞 강의의 횔더 상수 C_n 과 다르다. **κ_0**: 0차항의 상한. **κ_n**: 공의 부피. **κ**: 확산계수.
- **c**: 비열, 0차항의 계수, 푸리에 변환법의 상수. **s**: 라플라스 변환의 변수, 자유경계 s(t), 출발 시각, s_ν.

## 용어

- **1단원**: **열방정식의 해**·**포물 경계**·**확산계수**(`heat-equation-in-n-variables`), **로뱅 조건**(`heat-conduction-model`. 뉴턴의 냉각), **닮음해**·**닮음 변수**·**모양 함수**, **오차함수**·**여오차함수**, **열침투율**, **접촉 온도**, **스테판 수**·**자유경계**.
- **2단원**: **다항식으로 눌린다**·**급감소함수**(`rapidly-decreasing-functions-on-rn`).
- **3단원**: **허용된다**(`maximum-principle-for-parabolic-equations`. 최대 원리를 쓸 함수의 조건이고 이 항목의 말이다), **열핵 적분**.
- **4단원**: **σ 에서 변환된다**(`laplace-transform`. e^{−σt}f(t) 가 [0, ∞) 에서 절대적분가능하다), **온도파**·**감쇠 깊이**, **로뱅 문제**의 **유계 해**.
- **5단원**: **열흐름**(`dirichlet-heat-problem-on-a-domain` (1)(5). 연속인 처음 온도의 것과 𝐋² 의 원소의 것이 같은 이름이고 (5)가 잇는다), **노이만 열흐름**, **디리클레 열핵**, **열 자취**.
- **6단원**: **국소 립시츠**, **에너지**, **로그 볼록성**, **선험 한계**, **준가역법**.
- **7단원**: **약해**, **열 반군**, **분해식**, **맞음 조건**(`heat-semigroup` (5)), **반이산 갤러킨 근사**, **형식 a 의 사영**.
- **8단원**: **θ-방법**, **증폭 인자**, **절단오차**, **주기격자함수**, **반이산 유한요소법**, **후진 오일러 유한요소법**.

강의 안에서 가려 쓸 말:

- **열 자취**는 Σe^{−λ_kt} 라는 수이고 **경계 자취**(Trc, 𝗌)와 상관없다. 선형대수의 대각합의 별칭이기도 하다. "자취"로 줄이지 않는다.
- **최대 원리**는 약한 것(유계 영역, `maximum-principle-for-parabolic-equations`), 전체 공간의 것(`uniqueness-for-the-heat-equation-on-rn`), 강한 것(`strong-maximum-principle-for-the-heat-equation`), 모서리를 뺀 것(`one-heat-problem-four-ways` (1))이 있다. 이름을 붙여 인용한다.
- **맞음 조건**은 `heat-semigroup` (5)의 이름이고 시각 0 까지 미분가능할 조건(f ∈ D(A))이다. 처음 온도와 경계 온도가 모서리에서 같다는 조건은 진술마다 식으로 적는다(`heat-problem-with-source-and-boundary-data` (1)(2)).
- **안정성**은 여러 뜻이다: 자료에 대한 연속, 최댓값으로 재는 안정성, 제곱합으로 재는 안정성, 격자를 바꾸어도 고른 안정성, 반이산 근사의 안정성. 무엇으로 재는지를 붙인다.

다른 강의와 겹치는 이름과 기호:

- 라플라스 방정식과 푸아송 방정식(`laplace-and-poisson-equations.md`): 로뱅 계수가 거기서는 β 이다(법선도함수 꼴). `energy-method-for-the-heat-equation` 은 그 β 를 쓴다. 거울점은 여기서 y*, 거기서 y^∨ 이고 그 강의의 y* 는 구면의 반사점이다. 𝖳(Ω), 𝖫_h 는 그 강의의 것, 𝖫_θ 는 여기의 것이다.
- 편미분방정식 입문(`partial-differential-equations.md`): 시각이 둘째 변수인 u(x, t)와 ∂_2u 를 쓰고 확산계수가 k 이다. 포물 경계는 거기서 직사각형의 Γ 이다. `heat-kernel` 의 𝖪_{4πt} 는 n = 1 의 것이다. `decay-for-the-heat-equation` 의 E(t) 와 여기의 E(t) 는 같은 꼴이다. 거기의 파동방정식 에너지 𝔈 와는 다르다.
- 푸리에 변환과 제타 함수의 함수 방정식(`fourier-transform-and-zeta.md`): 𝖥, 𝖪_t 를 ℝⁿ 으로 넓혀 쓴다. ∗ 는 ℝ 의 것과 기호가 같고 가정이 다르다.
- 수치해석 입문(`numerical-analysis-intro.md`): 격자비 r, J, k, h 는 그 강의 8단원(`explicit-scheme-for-the-heat-equation`)과 같다.
- 약해와 소볼레프 공간 입문(`sobolev-spaces-intro.md`): 해를 주는 작용소 S 와 𝖲(t)는 다르다. 고유공간 E_λ(Ω) 는 그대로이다.
- 확률과정 입문(`stochastic-processes-intro.md`): 전이 반군 Π_t 는 가산집합 위의 것이다.
- 힐베르트 공간과 함수해석 입문(`hilbert-spaces-intro.md`): 작용소의 공간 ℒ(X, Y)와 라플라스 변환 ℒf 가 같은 필기체 𝓛 이다. 뒤에 공간이 오는지 함수가 오는지로 가른다.
- 위상미분 입문(`topological-derivative-intro.md`): 위상미분을 주는 함수 D(z)와 여기의 D(t), D(A^j)는 모두 다르다.
- 반응확산 방정식(`reaction-diffusion-equations.md`): 열핵 적분을 거기서 𝖧_tφ 로 적는다. 여기의 𝖭u, 𝖯, 𝖲(t)와 거기의 𝖭_t(반응의 흐름), 𝖯_t(확산의 흐름), 𝖲_k(분할의 한 걸음)는 다르다. 제곱의 적분 E(t)는 거기서 y(t)이고, 거기의 E 는 에너지이다. r 은 거기서 격자비가 아니라 늘어나는 빠르기이다.

## 증명되어 번호로 인용하는 것

폴더는 따로 적지 않으면 partial-differential-equations 이다.

열방정식 1단원(모형과 닮음해)에서 증명되어 번호로 인용하는 것: `heat-equation-in-n-variables`의 (1)–(7) ((1) n = 1 (2) **대칭** (3) **확산계수 맞추기** (4) 곱 (5) 시간을 뒤집을 수 없다 (6) 정상해 (7) 포물 경계의 성질), `heat-conduction-model`의 (1)–(6) ((1) 보존과 방정식은 같은 말 (2) 고른 물질 (3) 좌표로 쓴 경계 조건 (4) 단위 (5) 픽의 법칙 (6) 더운 쪽에서 찬 쪽으로), `random-walk-and-diffusion`의 (1)–(4) ((1) 오차의 어림 (2) 수렴 (3) 차분법으로 읽기 (4) 걷기의 평균), `similarity-method-for-the-heat-equation`의 (1)–(5) ((1) 상미분방정식 (2) **점 열원** (3) 계단 (4) 꺾인 자료 (5) 크기 바꾸기), `error-function-and-step-data`의 (1)–(5) ((1) 기본 성질 (2) **어림** (3) 계단 자료의 해 (4) 유계인 해는 하나 (5) 끝을 데운 반직선), `constant-flux-and-contact-temperature`의 (1)–(3) ((1) 일정한 열류 (2) 접촉 온도 (3) 유한한 막대), `stefan-problem-with-one-phase`의 (1)–(2) ((1) 닮음해가 정확히 하나 (2) 작은 스테판 수).

열방정식 2단원(ℝⁿ 의 푸리에 변환)에서 증명되어 번호로 인용하는 것(파일은 첫 항목만 real-analysis 이고 나머지는 harmonic-analysis): `complex-valued-integrals-over-open-sets`의 (1)–(6) ((1) 절댓값 (2) 곱과 비교 (3) **변수 바꾸기, 반복적분, 극한, 매개변수** (4) n = 1 (5) 부분적분 (6) 편도함수의 규칙), `rapidly-decreasing-functions-on-rn`의 (1)–(4) ((1) 적분의 잣대 (2) 연산 (3) 예 (4) n = 1), `fourier-transform-on-rn`의 (1)–(6) ((1) 기본 (2) 옮기기 (3) 일차 변환 (4) **곱꼴** (5) **가우스 함수** (6) 켤레), `fourier-transform-and-derivatives-on-rn`의 (1)–(5) ((1) **편미분의 변환** (2) 변환의 편미분 (3) 감소 (4) 급감소함수, lap (5) 무한대에서 0), `convolution-on-rn`의 (1)–(5) ((1) 기본 (2) 적분과 푸리에 변환 (3) 편미분 (4) 급감소 (5) **가우스 핵과의 합성곱**), `fourier-inversion-on-rn`의 (1)–(6) ((1) 곱셈 공식 (2) 가우스 함수를 곱한 반전 (3) **반전 공식** (4) 유일성 (5) 급감소함수 (6) 변환 쪽에서 함수 만들기), `plancherel-formula-on-rn`의 (1)–(4) ((1) **플랑셰렐 공식** (2) 두 함수 (3) 그래디언트 (4) 한쪽만 좋은 경우).

열방정식 3단원(전체 공간)에서 증명되어 번호로 인용하는 것: `maximum-principle-for-parabolic-equations`의 (1)–(4) ((1) **약한 최대 원리** (2) 0차항 (3) **비교와 유일성** (4) β + Mt), `heat-kernel-on-rn`의 (1)–(9) ((1) 해 (2) 편도함수의 꼴 (3) **적분 1 과 꼬리** (4) **반군** (5) 푸리에 변환 (6) 시공간으로 늘이기 (7) 기울기 (8) 시각에 대한 증가 (9) 크기 바꾸기), `fourier-method-for-the-heat-equation`의 (1)–(4) ((1) 해 (2) 변환의 식 (3) 크기 (4) 이 부류에서 하나), `initial-value-problem-on-rn`의 (1)–(8) ((1) **매끄러운 해** (2) **초깃값** (3) 크기 (4) 값의 범위와 양수 (5) 반군 (6) 도함수의 크기 (7) 무작위 걷기 (8) 절대적분가능한 처음 온도), `uniqueness-for-the-heat-equation-on-rn`의 (1)–(4) ((1) **전체 공간의 최대 원리** (2) 유일성과 안정성 (3) 열핵 적분뿐이다 (4) 뺄 수 있는 처음 점), `tychonoff-nonuniqueness-example`의 (1)–(5) ((1) 도함수의 크기 k!(8/t)^k exp(−1/(2t²)) (2) **영 초깃값의 영이 아닌 해** (3) 크기 (4) 한쪽 상한으로도 안 된다 (5) 모든 차원), `inhomogeneous-heat-equation-on-rn`의 (1)–(4) ((1) 연속과 크기 (2) 매끄러운 열원 (3) **횔더 연속인 열원** (4) 비동차 문제), `interior-regularity-for-the-heat-equation`의 (1)–(3) ((1) **약한 해는 매끄러운 해** (2) 극한도 해 (3) 안쪽 도함수의 어림), `long-time-behaviour-on-rn`의 (1)–(4) ((1) 열핵으로의 수렴과 빠르기 (2) 적률 없이 (3) 공 평균 (4) 극한이 없는 해).

열방정식 4단원(반공간과 라플라스 변환)에서 증명되어 번호로 인용하는 것: `laplace-transform`의 (1)–(5) (파일은 harmonic-analysis. (1) 존재와 크기 (2) 매끄러움 (3) 셈의 규칙 (4) **유일성** (5) 항별 변환), `laplace-transform-of-derivatives-and-convolutions`의 (1)–(5) (harmonic-analysis. (1) 도함수 (2) 고계 (3) 적분 (4) 반직선의 합성곱 (5) **합성곱의 변환**), `laplace-transform-table`의 (1)–(6) (harmonic-analysis. (1) 기본 (2) 가우스 함수 (3) x > 0 (4) 여오차함수 (5) 매개변수 h (6) 한 번 더 적분), `laplace-transform-method`의 (1)–(3) ((1) 방정식의 변환 (2) 경계값의 변환 (3) 변환한 방정식의 해), `boundary-temperature-on-a-half-line`의 (1)–(6) ((1) 핵 (2) **끝 온도가 g 인 해** (3) 유일성 (4) 변화율로 적은 꼴 (5) 변환 (6) 끝의 열류가 g 인 해), `periodic-boundary-temperature`의 (1)–(5) ((1) 주기적인 해 (2) 처음을 잊는다 (3) 계절이 뒤집히는 깊이 (4) 표면의 열류 (5) 확산계수 κ), `image-method-for-the-heat-equation`의 (1)–(3) ((1) 반공간 (2) **수직인 벽의 구석** (3) **구간: 영상의 합과 급수**), `robin-condition-on-a-half-line`의 (1)–(5) ((1) **핵과 유일성** (2) 두 핵의 사이, R_h > 0 (3) 처음 온도 1 (4) 두 극한 (5) 부호가 반대이면 자란다).

열방정식 5단원(유계 영역)에서 증명되어 번호로 인용하는 것: `bounds-for-dirichlet-eigenfunctions`의 (1)–(4) ((1) **\|U\| ≤ C_nλ^{n/4}‖J_ΩU‖** (2) 경계값 (3) 고른 수렴 (4) 지수함수를 곱한 합, Σλ_k^{−n} < ∞), `dirichlet-heat-problem-on-a-domain`의 (1)–(5) ((1) **존재와 유일성** (2) 급수 (3) 크기와 비교 (4) 긴 시간 (5) **거친 처음 온도**), `neumann-heat-flow-on-a-domain`의 (1)–(4) ((1) 해 (2) **열의 보존과 평균으로의 수렴** (3) 값의 범위 (4) 상자), `separation-on-boxes-discs-and-balls`의 (1)–(5) ((1) 직교하는 고유함수로 적기 (2) 상자 (3) 원판 (4) 삼차원 공 (5) 공의 가운데 온도), `heat-problem-with-source-and-boundary-data`의 (1)–(4) ((1) 정상 자료 (2) **변하는 자료** (3) 계수 (4) 크기), `dirichlet-heat-kernel-of-a-domain`의 (1)–(5) ((1) 수렴 (2) 해의 식 (3) 반군의 식 (4) **크기와 단조성** (5) **열 자취**), `short-time-and-long-time-expansions`의 (1)–(5) ((1) **경계를 느끼기 전** (2) 부피 (3) 첫 고윳값 (4) 구간의 정확한 식 (5) 앞부분만 쓸 때의 오차).

열방정식 6단원(정성적 이론)에서 증명되어 번호로 인용하는 것: `comparison-for-semilinear-heat-equations`의 (1)–(4) ((1) **비교 원리** (2) 상미분방정식의 장벽 (3) 지켜지는 구간 (4) 유한한 시각의 폭발), `strong-maximum-principle-for-the-heat-equation`의 (1)–(5) ((1) 안쪽의 0 (2) **강한 최대 원리** (3) 뒤의 시각은 정해지지 않는다 (4) 공의 열핵은 양수 (5) 처음에 한 곳만 따뜻해도), `energy-method-for-the-heat-equation`의 (1)–(5) ((1) **에너지 등식** (2) 세 경계 조건 (3) 유일성 (4) 기울기의 감소 (5) 변하는 계수), `backward-uniqueness-for-the-heat-equation`의 (1)–(6) ((1) 가운데 시각의 어림 (2) **거꾸로의 유일성** (3) **로그 볼록성** (4) 등호 (5) 과거가 있는 온도 (6) 노이만 조건), `regularized-backward-heat-problem`의 (1)–(5) ((1) 불안정 (2) **오차의 한계** (3) 더 좋은 방법은 없다 (4) 처음 시각 (5) 준가역법), `harnack-inequality-for-the-heat-equation`의 (1)–(6) ((1) 헤세 행렬의 어림 (2) **리–야우 부등식** (3) **하르나크 부등식** (4) 열핵에서의 등호 (5) 같은 시각의 비교는 없다 (6) 먼 과거부터 유계인 해).

열방정식 7단원(약해와 반군)에서 증명되어 번호로 인용하는 것: `hilbert-space-valued-functions-of-time`의 (1)–(5) ((1) 완비 (2) 미분과 내적 (3) 부분합의 고른 수렴 (4) 두 변수의 함수 (5) 계수로 연속함수 만들기), `weak-solution-of-a-parabolic-problem`의 (1)–(5) ((1) **유일성** (2) 고전적 해는 약해 (3) 적분한 꼴 (4) 보이지 않는 열원 (5) 계수 판정), `existence-of-weak-parabolic-solutions`의 (1)–(5) ((1) **존재** (2) **에너지 등식** (3) 안정성 (4) 곧바로 V 에 든다 (5) 초깃값이 V 에 있을 때), `heat-semigroup`의 (1)–(6) ((1) 반군 (2) **생성자** (3) **매끄러워짐** (4) 분해식 (5) 맞음 조건 (6) 열방정식의 해와의 일치), `galerkin-method-for-parabolic-problems`의 (1)–(4) (절차의 번호 1–5 와 겹친다. 진술은 (1) 존재와 안정성 (2) **오차** (3) 수렴 (4) 고유벡터를 쓰면).

열방정식 8단원(수치 방법)에서 증명되어 번호로 인용하는 것(`heat-numerics-examples` 까지 모두 numerical-analysis): `theta-scheme-for-the-heat-equation`의 (1)–(5) ((1) 값은 정확히 하나 (2) **최댓값으로 재는 안정성** (3) **제곱합으로 재는 안정성** (4) 부호와 큰 격자비 (5) 한 점에만 값이 있는 초깃값), `von-neumann-stability-analysis`의 (1)–(3) ((1) 파는 파로 간다 (2) 가장 좋은 상수 (3) **격자를 바꾸어도 고르게 안정할 조건**), `convergence-of-the-theta-scheme`의 (1)–(5) ((1) 절단오차 (2) 최댓값으로 잰 오차 (3) 제곱합으로 잰 오차 (4) **안정하고 일관하면 수렴한다** (5) 쓸모 있는 범위), `alternating-direction-implicit-method`의 (1)–(5) ((1) 한 걸음의 일 (2) **제한 없는 안정성** (3) 크랭크–니컬슨과의 차이 (4) 오차 (5) 최댓값으로 잰 안정성, r ≤ 1), `semidiscrete-finite-elements-for-the-heat-equation`의 (1)–(4) ((1) 행렬로 쓰기 (2) **반이산 오차** (3) 시각까지 나눈 오차 (4) 최대 원리는 조건부), `heat-numerics-examples`의 (1)–(5) ((1) 정확한 오차 (2) 오차의 앞부분 (3) 차수는 더 좋아지지 않는다 (4) 오차가 지워지는 무게 (5) 다른 두 방법의 정확한 값).

열방정식 9단원(방법 고르기)에서 증명되어 번호로 인용하는 것: `choosing-a-method-for-the-heat-equation`의 (1)–(4) ((1) 겹치기 (2) 정상해 빼기 (3) **후보의 오차** (4) 대칭은 이어진다), `one-heat-problem-four-ways`의 (1)–(6) ((1) **모서리를 뺀 최대 원리** (2) 해의 두 식 (3) 변환 (4) 몇 항이면 되는가 (5) 모서리와 끝의 열류 (6) 차분법), `heat-methods-that-fail`의 (1)–(7) ((1) 너무 빨리 커지는 처음 온도 (2) 크기를 묻지 않은 해 (3) 유한한 막대의 닮음해 (4) 로뱅 벽에서의 반사 (5) 어긋난 모서리의 사인 급수 (6) 과거가 없는 온도 (7) 큰 격자비).

## 인용할 때 조심할 것

- **열핵의 첨자**: 시각 t 의 열핵은 𝖪ⁿ_{4πt} 이고 𝖪ⁿ_t 가 아니다.
- 유일성은 크기의 조건과 함께 적는다. ℝⁿ 에서는 \|u\| ≤ Ae^{a‖x‖²} 가 있어야 하고(`uniqueness-for-the-heat-equation-on-rn`), 없으면 거짓이다(`tychonoff-nonuniqueness-example`). 편미분방정식 입문의 `tychonoff-uniqueness-theorem` 은 n = 1 의 같은 정리이다.
- `tychonoff-nonuniqueness-example` 의 상수는 함수 exp(−t^{−2}) 의 것이다. (1)의 어림의 8 과 1/2 를 최선이라고 적지 않는다.
- `inhomogeneous-heat-equation-on-rn` 은 열원이 매끄럽거나 횔더 연속일 때이다. 연속이기만 한 열원의 고전적 해를 쓰지 않는다.
- `convolution-on-rn` 의 f 와 g 는 자리를 마음대로 바꿀 수 없다. 앞이 절대적분가능하고 뒤가 연속이고 유계이다.
- `fourier-inversion-on-rn` (3)은 함수와 변환이 모두 절대적분가능할 때이고, `plancherel-formula-on-rn` 은 조건 (P) 일 때이다. 이 강의는 𝐋²(ℝⁿ) 전체 위의 변환을 만들지 않았다. 그것은 슈뢰딩거 방정식의 `fourier-transform-on-l2-of-rn` 에 있다.
- 라플라스 변환의 유일성(`laplace-transform` (4))은 두 함수가 모두 연속인 시각에서만 값이 같다는 것이고 s 는 실수이다. 복소수의 반전 공식은 없다.
- `image-method-for-the-heat-equation` 은 벽이 평면이고 조건이 디리클레나 노이만일 때이다. 로뱅 조건에는 영상 하나로 안 된다(`heat-methods-that-fail` (4)).
- `robin-condition-on-a-half-line` 은 h > 0 이고 안쪽을 향한 미분의 꼴 ∂_1u(0, t) = h u(0, t) 이다. 바깥 법선으로 쓰면 ∂_νu + hu = 0 이다.
- `dirichlet-heat-problem-on-a-domain` 은 (1)–(4)와 (5)의 가정이 다르다. 아무 유계 열린집합에서 쓸 수 있는 것은 (5)뿐이고, 처음 시각까지의 연속은 𝐋² 에서의 것이다.
- `dirichlet-heat-kernel-of-a-domain` (4)에는 p_Ω > 0 이 없다. 공에서만 `strong-maximum-principle-for-the-heat-equation` (4)이 준다. 연결 영역 일반의 것은 진술에 없다.
- `short-time-and-long-time-expansions` (2)는 부피의 항까지만이다. 경계의 항, 바일의 법칙은 없다((4)의 구간만 정확하다).
- `neumann-heat-flow-on-a-domain` 은 𝐇¹(Ω) → 𝐋²(Ω) 의 콤팩트성을 가정한다. 경계가 매끄러우면 앞 강의의 `approximation-on-smooth-domains` (3)이 준다. 노이만 조건을 경계의 점마다 읽는 것은 상자에서만 (4)에 있다.
- `energy-method-for-the-heat-equation` 은 𝓔_T 의 함수에만 쓴다. 해가 𝓔_T 에 드는지는 따로 확인해야 하고 이 강의는 일반으로 증명하지 않는다.
- `harnack-inequality-for-the-heat-equation` (1)–(3)은 **열핵 적분으로 주어진 해**의 것이다. "모든 양의 해"로 적지 않는다. (6)은 그 가정이 없다.
- `comparison-for-semilinear-heat-equations` 는 해가 있다는 것을 주장하지 않는다.
- `backward-uniqueness-for-the-heat-equation` 은 하나뿐이라는 것이지 거꾸로 푸는 것이 안정하다는 말이 아니다(`regularized-backward-heat-problem` (1)). (3)의 N(t) ≥ λ_1 은 노이만 조건에서는 N(t) ≥ 0 이다.
- 7단원의 형식 a 는 대칭이다. 대류항이 있는 방정식에는 그대로 쓰지 못한다. 약해의 정의 (다)는 t > 0 에서만이고 t = 0 은 `heat-semigroup` (5)의 맞음 조건이 있어야 한다.
- `convergence-of-the-theta-scheme` (1)–(3)은 해의 도함수가 [0, T] 전체에서 유계일 때이다. 모서리가 맞지 않는 자료에는 쓸 수 없다((5)).
- 폰 노이만의 계산은 주기격자의 것이다. 경계가 있는 θ-방법의 안정성은 `theta-scheme-for-the-heat-equation` (3)을 인용한다.
- `semidiscrete-finite-elements-for-the-heat-equation` 은 공간이 1차원이다.
