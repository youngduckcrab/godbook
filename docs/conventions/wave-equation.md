# 표기와 약속: 파동방정식

강의 `wave-equation` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다. 글자를 새로 정할 때는 이 폴더 전체를 검색해 겹침을 확인한다.

## 강의 전체에서 지킨 것

- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 소리, 막, 전자기장의 식은 모형의 가정이다(`models-of-the-wave-equation`).
- **점은 (x, t) 이고 시각 t 가 마지막 좌표이다**(∂_t = ∂_{n+1}). grad, div, lap 은 x 에 대한 것이다. 특수상대성이론 입문은 시각이 첫 좌표이고 c = 1 이다.
- **방정식은 ∂_t∂_tu = c² lap u + h 이고 속력 c 를 1 로 두지 않는다.** 외력은 h 이다. 8단원에서만 h 가 격자 간격이고 외력은 H 이다.
- **해는 고전적 해이다.** Ω × I 에서의 해는 안쪽 I° 에서 C² 이고 1계 편도함수까지 끝 시각으로 이어지는 함수이다(`wave-equation-in-several-dimensions` 의 (가)(나)). 시각은 양쪽으로 간다. t ≥ 0 만 보는 항목은 그렇게 적는다.
- **초깃값의 매끄러움은 차원마다 다르다**: n = 3, 2 는 f ∈ C³, g ∈ C², 일반 차원(n = 2k + 1, 2k)은 f ∈ C^{k+2}, g ∈ C^{k+1}.
- **약한 해의 뜻이 둘이다**: 줄의 연속인 약한 해(`weak-solutions-of-the-wave-equation-on-the-line`)와 유계 열린집합의 유한 에너지 해(`finite-energy-solutions-of-the-wave-equation`). 둘을 "약한 해" 한마디로 적지 않는다.
- 푸리에 변환은 지수에 2π 가 있다. 그래서 각진동수는 ω(ξ) = 2πc‖ξ‖ 이다.
- 로뱅으로 적는다(로빈이 아니다). 하위헌스, 키르히호프, 구르사, 달랑베르로 적는다.
- 다루지 않은 것: 일반 차원의 t^{−(n−1)/2} 감소(n = 1, 2, 3 만), 3차원 −u³ 의 모든 시각의 해, 공간이 2차원 이상인 변수 계수 방정식의 해의 존재, 스트리카츠 어림, 유한 에너지 해의 경계까지의 정칙성, 유한요소법, 경계 제어, 헬름홀츠 방정식의 산란, 슈뢰딩거 방정식(강의 `schrodinger-equation` 에 있다). 도구로서의 목록은 `missing-tools.md`.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 초깃값 | $f = u(\cdot, 0)$, $g = \partial_tu(\cdot, 0)$ | 1단원. 처음 모양과 처음 속도 |
| 막의 장력 | $\mathcal{T}$ | `models-of-the-wave-equation` 안에서만. 속력은 √(𝒯/ρ). 삼각형 분할의 𝒯 와 다르다 |
| 로런츠 변환 | $D$, $L_\Lambda$, $M$ | `lorentz-invariance-of-the-wave-equation` 안에서만 |
| 에너지 밀도, 줄어드는 공 | $e_u$, $\Gamma(p, t_0)$, $\rho(t) = c(t_0 - t)$, $B_t$ | `energy-in-a-backward-cone`. e_u = ½(∂_tu)² + (c²/2)‖grad u‖² |
| 에너지 | $\mathfrak{E}_u(t)$ | `finite-propagation-speed-of-waves` (4)는 ℝⁿ 전체, `energy-method-for-the-wave-equation` 은 Ω 의 것 |
| 경계까지 이어지는 해의 모임 | $\mathcal{W}_T(\Omega)$ | `energy-method-for-the-wave-equation` 안에서만. 8단원의 격자의 𝒲 와 다르다 |
| 구면 평균 | $M(x, r, t)$, $\mathsf{m}$ | 2단원. `spherical-means-of-a-wave`. r 은 음수여도 된다. 𝗆 은 단위구면의 점 ω 에 대한 평균 |
| 변수를 더한 함수 | $\varphi^{\uparrow}$ | `method-of-descent`, `wave-equation-in-even-dimensions` |
| 홀수 차원의 상수와 연산자 | $T_k$, $b_k$, $\beta_{k,j}$, $\mathsf{D}\psi = \psi'/t$ | 3단원. `wave-equation-in-odd-dimensions`. n = 2k + 1, b_k = 1·3·5⋯(2k − 1). **𝖣 는 𝐇¹ 의 𝖣 가 아니다** |
| 짝수 차원의 무게 평균 | $N_\varphi(x, t)$ | `wave-equation-in-even-dimensions`. n = 2k |
| 뒤아멜의 핵 | $P(x, \tau, s)$ | `duhamel-principle-for-the-wave-equation`. τ 는 흐른 시간, s 는 출발 시각 |
| 지연 퍼텐셜 | $\operatorname{Ret} h$ | `retarded-potential`. 차원 3 |
| 진동하는 원천 | $\sigma$, $k = \sigma/c$, $A$, $B$ | `wave-from-a-periodic-source`. σ 는 각진동수 |
| 초깃값의 조건 (D) | | 4단원. `fourier-representation-of-waves`. f ∈ C^{n+3}, g ∈ C^{n+2} 가 공 밖에서 0 이거나, 둘 다 급감소함수 |
| 운동 에너지, 퍼텐셜 에너지 | $\mathcal{K}_u$, $\mathcal{P}_u$ | `equipartition-of-wave-energy` |
| 분산 관계, 속도 | $\omega(\xi) = \sqrt{4\pi^2c^2\lVert \xi \rVert^2 + \mu}$, $v_{\mathrm{ph}}$, $V_{\mathrm{gr}}$ | `dispersion-relation`. 군속도는 벡터이고 (1/2π) grad ω 이다. **분산적**: v_ph 가 상수함수가 아님 |
| 클라인–고르돈 핵 | $k_q(z, t)$ | `klein-gordon-equation`. q = −m² 이면 J_0 이 나온다. q 의 부호를 가리지 않는다 |
| 파군의 진폭 | $\mathfrak{a}$ | `group-velocity` |
| 거울점, 넓힌 함수 | $x^*$, $\varphi^{\pm}$ | 5단원. `reflection-method-for-waves`. 열방정식은 y^*, 라플라스는 x^∨ |
| 상자의 정상파 | $S_m$, $\mu_m$, $\omega_m$, $b_m$ | `standing-waves-in-a-box`. ω_m = c√μ_m |
| 0 으로 늘인 경계값 | $\tilde{p}$ | `laplace-transform-method-for-waves`, `boundary-data-at-both-ends`. t < 0 에서 0. **라플라스 변환한 것이 아니다**. 변환은 열방정식의 기호로 쓰고 s 는 실수이다 |
| 변하는 계수 | $\rho$, $p$, $q$, $c(x) = \sqrt{p/\rho}$ | 6단원. `wave-equation-with-variable-coefficients`. ρ∂_t²u = ∂_1(p∂_1u) − qu + h |
| 주행 시간과 그 역함수 | $\tau$, $X = \tau^{-1}$, $Y$ | 같은 항목 |
| 파동 임피던스 | $\sigma(y) = \sqrt{\rho p}$, $s = \sqrt{\sigma}$, $Q$; $Z_i$ | `travel-time-coordinates`, `reflection-and-transmission-of-waves` |
| 특성좌표의 작용소 | $\mathsf{L}$, $\mathsf{L}^*$, $\mathcal{G}(S)$ | `goursat-problem`, `riemann-function` |
| 리만 함수 | $R(\cdot; P)$ | `riemann-function` |
| 반사 계수, 투과 계수 | $\mathsf{r}$, $\mathsf{t}$ | `reflection-and-transmission-of-waves`. 시각 t 와 글자꼴로 나눈다 |
| 미분의 도약 | $[\partial_i\partial_ju]$ | `jumps-across-characteristics` |
| 유한 에너지 해 | $\dot{u}$, $\mathfrak{E}(t)$, $\omega_k = c\sqrt{\lambda_k}$, $\mathsf{W}(t)$ | 7단원. `finite-energy-solutions-of-the-wave-equation`. 𝖶(t)는 모든 실수 t 에서 군이다. 열 반군은 𝖲(t) |
| 최대 존재 시각 | $T^*$ | `semilinear-wave-equation-on-the-line` (3). **유계인** 해가 있는 T 의 상한 |
| 힘의 퍼텐셜, 처음 에너지 | $V$, $F = -V'$, $E_0$ | `global-solutions-of-a-defocusing-wave-equation` |
| 격자 | $h = \ell/N$, $k$, $r = ck/h$, $t_j = jk$, $U^j_i$ | 8단원. `leapfrog-scheme`. **r 은 쿠란트 수**이다. 위첨자는 시각의 번호 |
| 격자열 | $\mathcal{V}_N$, $\langle \cdot, \cdot \rangle_h$, $\delta^2$, $\mathsf{D}$, $s^m$, $\sigma_m$ | 같은 항목. 𝖣 는 (V_{i+1} − V_i)/h |
| 이산 에너지 | $E_j$ | `discrete-wave-energy` |
| 수치 분산의 비 | $q(r, p)$, $q_I(r, p)$ | `numerical-dispersion`, `implicit-scheme-for-the-wave-equation`. p 는 한 칸의 위상의 절반 |
| 불안정의 수 | $a_N = r\cos\frac{\pi}{2N}$ | `leapfrog-instability` |
| 여러 차원의 쿠란트 수 | $r_a = ck/h_a$, $R = r_1^2 + \dots + r_n^2$ | `leapfrog-scheme-in-two-dimensions`. 조건은 R ≤ 1 이다. **제곱근이 아니다** |

**강의 안에서 뜻이 여럿인 글자** (항목마다 새로 정한다. 두 항목을 함께 인용할 때 확인한다):

- **h**: 외력, 격자 간격. **k**: 차원의 절반(n = 2k + 1), 고유값과 급수의 번호, 시각 간격, σ/c, 핵 k_q. **r**: 반지름, 쿠란트 수, 반사 계수 𝗋.
- **σ**: 원천의 진동수, 파동 임피던스, 사인 벡터의 σ_m, 면적분 dσ. **τ**: 흐른 시간, 주행 시간. **ω**: 단위구면의 점, 각진동수. **ρ**: 밀도, 줄어드는 공의 반지름.
- **R**: 반지름, 리만 함수, 여러 차원의 쿠란트 수. **S**: 정상파 S_m, 구르사의 직사각형, 푸리에 쪽의 S(ξ, t). **T**: 끝 시각, 상수 T_k. 최대 존재 시각은 T^*.
- **μ**: 정상파의 수(아무 실수), 질량 항, 상자의 고윳값 μ_m. **q**: 0차항의 계수, 핵의 수, 수치 분산의 비. **p**: 점, 계수 p(x), 경계값 p(t), 위상의 절반.
- **E**: E_0 은 처음 에너지, E_j 는 이산 에너지. 에너지 𝔈 와 나눈다. **𝖣**: 𝐇¹ 의 기울기, ψ′/t, 격자의 차분. **𝖫**: 구르사 문제의 작용소.
- **F**: 반선형 방정식의 힘, 8단원의 격자열. **N**: 나눈 개수, N_φ. **β**: 계수 β_{k,j}, 로뱅 계수. **M**: 구면 평균, 상한.

## 용어

- **1단원**: **파동방정식**·**비동차 파동방정식**·**초깃값**(`wave-equation-in-several-dimensions`), **평면파**·**정상파**, **속도 퍼텐셜**(`models-of-the-wave-equation`), **에너지 밀도**, **의존 영역**·**퍼지는 속력**, **흡수 경계조건**(`energy-method-for-the-wave-equation` (2)(4)).
- **2단원**: **구면 평균**, **오일러–푸아송–다르부 방정식**, **구면파**, **키르히호프 공식**, **내려오는 방법**(하강법이라 하지 않는다), **클라인–고르돈 방정식**(이름은 `method-of-descent` (3)에서 정한다), **푸아송 공식**, **하위헌스 원리**·**꼬리**.
- **3단원**: **뒤아멜 원리**, **지연 퍼텐셜**, **퍼지지 않는 원천**, **초점**(`focusing-of-waves`).
- **4단원**: **등분배**, **분산 관계**·**위상속도**·**군속도**·**분산적**, **맥놀이**, **전신 방정식**·**일그러지지 않는 선**, **파군**.
- **5단원**: **영상**·**메아리**(`reflection-method-for-waves`), **정상파**·**마디선**, **공명**, **반직선의 해**·**구간의 해**(저마다 그 항목 안의 말).
- **6단원**: **특성곡선**, **주행 시간**, **파동 임피던스**, **구르사 문제**, **리만 함수**·**리만의 방법**, **반사파**·**투과파**, **특성곡면**.
- **7단원**: **연속인 약한 해**·**평행사변형 등식**, **유한 에너지 해**, **반선형 파동방정식**, **최대 존재 시각**·**폭발한다**.
- **8단원**: **도약법**·**쿠란트 수**·**격자열**, **쿠란트–프리드리히스–레비 조건**(CFL 조건), **이산 에너지**, **수치 분산**.
- **9단원**(방법 고르기): `choosing-a-method-for-the-wave-equation`, `one-wave-problem-by-three-methods`, `when-a-method-fails-for-waves`.

강의 안에서 가려 쓸 말:

- **의존 영역**은 해의 값을 정하는 초깃값의 자리(1·6단원)이고, 격자가 보는 자리는 `cfl-condition-is-necessary` 에서 따로 말한다.
- **진동수**는 시각의 각진동수(σ, ω), **주파수**는 푸리에 변환의 변수 ξ 이다.
- **"폭발한다"**는 T^* < ∞ 라는 말이고, 그 시각에 기울기가 발산한다는 1계 방정식의 말(`gradient-blow-up`)이 아니다.

다른 강의와 겹치는 이름과 기호:

- **쿠란트 수**: 여기의 r = ck/h, 열방정식의 격자비 r = k/h², 1계 방정식의 r = τ/h(속도가 들어 있지 않다)가 모두 r 이다.
- **리만 함수**는 제타함수나 리만 적분과, **구르사 문제**는 복소해석의 구르사 정리와, **키르히호프 공식**은 회로의 법칙·행렬–나무 정리와, 평면의 **푸아송 공식**은 푸아송 핵·합 공식과 관계가 없다. **파동 임피던스**는 회로의 임피던스가 아니다.
- **로뱅 계수의 부호**: 1단원은 ∂_νu 의 꼴이고 α, β ≥ 0 이다. `boundary-data-on-a-half-line` (4)의 β 는 아무 실수이다. 열방정식은 h > 0 과 안쪽 미분으로 적는다.
- **에너지**: 편미분방정식 입문의 줄의 에너지와 상수배까지 견준 뒤 쓴다. 열방정식의 E(t) = ∫u² 은 다른 것이다.
- **최대 존재 시각 T^\***: 1계 방정식 강의의 T^*(`gradient-blow-up`)는 고전적 해가 깨지는 시각의 식이다.

## 증명되어 번호로 인용하는 것

폴더는 따로 적지 않으면 partial-differential-equations 이다.

파동방정식 1단원(모형과 기본 성질)에서 증명되어 번호로 인용하는 것: `wave-equation-in-several-dimensions`의 (1)–(6) ((1) 대칭. (i)–(v) (2) 차원 올리기 (3) 평면파 (4) 정상파 (5) C³ 인 해의 미분도 해 (6) 끝 시각에서의 미분계수), `models-of-the-wave-equation`의 (1)–(4) ((1) 소리 (2) 속도 퍼텐셜 (3) 막 (4) 전자기장의 성분), `lorentz-invariance-of-the-wave-equation`의 (1)–(4) ((1) 로런츠 변환이 해를 해로 (2) 한 방향의 것 (3) 거꾸로 (4) 갈릴레이 변환은 안 된다), `energy-in-a-backward-cone`의 (1)–(5) ((1) 에너지의 흐름의 발산 꼴 (2) 줄어드는 공의 에너지는 늘지 않는다 (3) 외력이 있을 때 (4) 낮은 차수의 항이 있을 때 (5) 움직이는 공 위의 적분의 미분), `finite-propagation-speed-of-waves`의 (1)–(5) ((1) 의존 영역 (2) 유일성 (3) 퍼지는 속력 (4) 에너지 보존. a = b = q = 0 (5) 열방정식과 다른 점), `energy-method-for-the-wave-equation`의 (1)–(4) ((1) 에너지 등식 (2) 네 경계조건의 에너지와 유일성 (3) 상자 (4) 한 차원에서 파동을 모두 내보내는 끝).

파동방정식 2단원(3차원과 2차원의 초깃값 문제)에서 증명되어 번호로 인용하는 것: `spherical-means-of-a-wave`의 (1)–(4) ((1) 오일러–푸아송–다르부 방정식 (2) 평균에서 해로 (3) 세 차원에서 rM 은 줄의 파동 (4) 다른 차원에서는 거듭제곱을 곱해도 안 된다), `radial-waves`의 (1)–(6) ((1) 거리를 곱하면 줄의 파동 (2) 원점까지 매끄러운 해 (3) 원점에서의 조건 (4) 한 번 두드린 공기 (5) 두 차원 (6) 반지름만의 함수의 매끄러움), `kirchhoff-formula-for-the-wave-equation`의 (1)–(4) ((1) 공식. f ∈ C³, g ∈ C² (2) 미분을 한 꼴 (3) 크기 (4) 모든 해의 꼴), `method-of-spherical-means`의 (1)–(3) ((1) 평균의 표 (2) 표로 쓴 답 (3) 고른 진동), `method-of-descent`의 (1)–(4) ((1) 해도 올린 함수이다 (2) 세 차원에서 한 차원으로 (3) 클라인–고르돈 (4) 구면의 평균에서 공의 적분으로), `wave-equation-in-the-plane`의 (1)–(4) ((1) 푸아송 공식 (2) 원판 위의 적분 (3) 모든 해와 크기 (4) 부호가 지켜지는 것), `huygens-principle`의 (1)–(4) ((1) n = 3 의 날카로운 신호 (2) n = 2 의 꼬리 (3) n = 1 에 남는 상수 (4) n = 3 의 에너지는 껍질 안).

파동방정식 3단원(일반 차원과 비동차 방정식)에서 증명되어 번호로 인용하는 것: `wave-equation-in-odd-dimensions`의 (1)–(5) ((1) 연산자의 항등식 (2) 공식 (3) 낮은 차원 (4) 하위헌스 (5) 잃는 도함수의 개수), `wave-equation-in-even-dimensions`의 (1)–(4) ((1) 한 차원 위의 구면 평균 (2) 공식 (3) 낮은 차원 (4) 공의 안쪽도 값에 든다), `duhamel-principle-for-the-wave-equation`의 (1)–(4) ((1) 원리 (2) 초깃값과 외력이 함께 (3) 다른 문제에도 쓰는 꼴 (4) 시각의 방향과 영향의 범위), `retarded-potential`의 (1)–(4) ((1) 늦은 시각의 외력. (i)–(iii) (2) 크기와 도함수 (3) 평면 (4) 정지한 원천), `wave-from-a-periodic-source`의 (1)–(4) ((1) 정확히 주기적이 된다 (2) 진폭의 방정식 (3) 둥근 원천과 퍼지지 않는 원천 (4) 진폭은 커지지 않는다), `decay-of-waves`의 (1)–(4) ((1) n = 3 (2) n = 2 (3) n = 1 (4) 더 좋게 할 수 없다), `focusing-of-waves`의 (1)–(3) ((1) 얼마든지 높아진다 (2) C² 초깃값으로는 모자라다 (3) 에너지는 그대로).

파동방정식 4단원(푸리에 방법과 분산)에서 증명되어 번호로 인용하는 것: `fourier-representation-of-waves`의 (1)–(4) ((1) 해의 식 (2) 해의 변환과 에너지 (3) 낮은 차수의 어림 (4) 다른 공식과 같다), `fourier-method-for-the-wave-equation`의 (1)–(3) ((1) 주파수마다의 답 (2) 되돌린 식은 해이다 (3) 푼 예), `equipartition-of-wave-energy`의 (1)–(4) ((1) 차의 식 (2) 등분배(극한) (3) 줄에서는 유한한 시각 뒤 정확히 (4) 유계 구간에서는 아니다), `dispersion-relation`의 (1)–(5) ((1) 파동 (2) 질량 항 (3) 감쇠 (4) 맥놀이 (5) 한 차원의 볼록함), `klein-gordon-equation`의 (1)–(6) ((1) 에너지와 전파 속도 (2) 푸리에 변환의 식 (3) 줄에서의 식 (4) 뒤에 남는 떨림 (5) 한 차원 높은 파동 (6) 부호를 가리지 않는 식), `telegraph-equation`의 (1)–(5) ((1) 일계 항 없애기 (2) 일그러지지 않는 선 (3) 줄에서의 식 (4) 에너지의 감소 (5) 긴 물결은 열처럼), `group-velocity`의 (1)–(4) ((1) 너무 빠른 관찰자 (2) 군속도로 가는 관찰자 (3) 파군이 있는 곳 (4) 분산이 없을 때).

파동방정식 5단원(영역과 경계)에서 증명되어 번호로 인용하는 것: `reflection-method-for-waves`의 (1)–(4) ((1) 반공간 (2) 메아리 (3) 쐐기 (4) 반공간의 유일성), `standing-waves-in-a-box`의 (1)–(6) ((1) 정상파의 합 (2) n ≤ 3 의 매끄러운 자료 (3) 모서리의 조건 (4) 주기와 겹친 고윳값 (5) 마디선 (6) 계수가 합쳐지면 해), `eigenfunction-method-for-waves`의 (1)–(3) ((1) 계수의 방정식과 답 (2) 원형 막 (3) 외력과 공명), `waves-in-a-ball`의 (1)–(5) ((1) 해의 식 (2) 같은 주기 2R/c (3) 정상파 (4) 중심 (5) 노이만 벽), `boundary-data-on-a-half-line`의 (1)–(6) ((1) 경계에서 보낸 신호 (2) 움직이던 줄 (3) 끝의 기울기 (4) 로뱅 조건 (5) 끝에 단 추 (6) 끝에서 한 일), `laplace-transform-method-for-waves`의 (1)–(3) ((1) 방정식의 변환 (2) 변환한 방정식의 해 (3) 되돌리는 규칙), `boundary-data-at-both-ends`의 (1)–(4) ((1) 한끝 흔들기 (2) 일반 자료 (3) 경계에서의 공명 (4) 경계값을 빼는 길).

파동방정식 6단원(변하는 계수와 특성)에서 증명되어 번호로 인용하는 것: `wave-equation-with-variable-coefficients`의 (1)–(5) ((1) 특성곡선 (2) 특성곡선 사이의 에너지 (3) 의존 영역과 유일성 (4) 여러 차원의 속도의 상한 (5) 끝이 있는 구간의 에너지), `travel-time-coordinates`의 (1)–(4) ((1) 표준꼴 (2) 임피던스가 상수일 때 (3) 임피던스의 제곱근이 일차식일 때 (4) 처음 값의 대응), `goursat-problem`의 (1)–(6) ((1) 존재와 유일성 (2) 크기 (3) 매끄러움 (4) 꼭짓점의 두 변 (5) 특성선 하나로는 모자라다 (6) 𝒢(S) 의 원소의 꼴), `riemann-function`의 (1)–(5) ((1) 발산 꼴의 항등식 (2) 정의역 줄이기 (3) 표현식 (4) 대칭 (5) 상수 계수), `cauchy-problem-with-lower-order-terms`의 (1)–(5) ((1) 존재와 유일성 (2) 의존 영역 (3) 상수 계수 (4) 일차항 없애기 (5) 밀도와 탄성이 변하는 줄), `reflection-and-transmission-of-waves`의 (1)–(5) ((1) 반사파와 투과파 (2) 에너지의 나뉨 (3) 두 극단 (4) 사이에 낀 층 (5) 일반 초깃값), `jumps-across-characteristics`의 (1)–(5) ((1) 도약의 꼴 (2) 특성곡면에서만 뛴다 (3) t = φ(x) 꼴 (4) 한 차원에서 도약은 변하지 않는다 (5) 정말로 뛰는 해). `riemann-method` 의 번호는 절차뿐이고, 인용할 사실은 그 진술의 (∗)와 (∗∗)이다.

파동방정식 7단원(약한 해와 반선형 방정식)에서 증명되어 번호로 인용하는 것: `weak-solutions-of-the-wave-equation-on-the-line`의 (1)–(7) ((1) 평행사변형 등식 (2) 두 파동의 합 (3) 고전적 해의 극한 (4) C² 이면 고전적 해 (5) 꺾인 자료 (6) 초깃값과 유일성 (7) 급수가 준 함수), `finite-energy-solutions-of-the-wave-equation`의 (1)–(6) ((1) 존재와 유일성 (2) 에너지 보존 (3) 연속과 군 (4) 고전적 해는 유한 에너지 해 (5) 구간에서는 달랑베르 (6) 더 매끄러워지지 않는다), `forced-finite-energy-solutions`의 (1)–(4) ((1) 존재와 유일성 (2) 에너지 (3) 감쇠. 외력 0 (4) 공명), `regularity-of-finite-energy-solutions`의 (1)–(5) ((1) 고유함수의 안쪽 어림 (2) 시험함수인 초깃값 (3) 유한한 매끄러움 (4) 모든 시각에서 유계 (5) 꺾인 점은 남는다), `semilinear-wave-equation-on-the-line`의 (1)–(5) ((1) 짧은 시간의 해 (2) 유일성과 전파 속도 (3) 최대 존재 시각. (i)–(iii) (4) 립시츠인 힘 (5) 대칭과 구간), `semilinear-wave-equation-in-space`의 (1)–(3) ((1) n = 3 의 존재 (2) 유일성과 전파. 모든 n (3) 평면), `global-solutions-of-a-defocusing-wave-equation`의 (1)–(4) ((1) 에너지 보존 (2) 모든 시각의 해 (3) 예와 고른 유계 (4) 구간), `blow-up-of-semilinear-waves`의 (1)–(4) ((1) 잘라 만든 자료 (2) 음의 에너지 (3) 사인 자료 (4) 충분조건일 뿐이다).

파동방정식 8단원(수치 방법, 모두 numerical-analysis)에서 증명되어 번호로 인용하는 것: `leapfrog-scheme`의 (1)–(6) ((1) 차례로 정해진다 (2) 어긋남 (3) r = 1 이면 정확하다 (4) 자유로운 끝 (5) 부분합과 크기 (6) 사인 벡터), `cfl-condition-is-necessary`의 (1)–(4) ((1) 격자가 보는 곳 (2) r > 1 이면 수렴하지 않는 처음 값 (3) 다른 양함수법 (4) 자리마다 다른 속력), `discrete-wave-energy`의 (1)–(4) ((1) 보존 (2) 양인 부분 (3) r < 1 의 어림 (4) r = 1), `convergence-of-the-leapfrog-scheme`의 (1)–(6) ((1) 세 항 점화식 (2) 오차의 어림 (3) 차수 h² (4) 최대 오차 (5) 안정성 (6) r < 1 의 최대 오차), `numerical-dispersion`의 (1)–(5) ((1) 수치 분산 관계 (2) 짧을수록 느리다 (3) 군속도 (4) r 이 클수록 정확하다 (5) sin y/y 의 어림), `leapfrog-instability`의 (1)–(4) ((1) 가장 잔 떨림 (2) 아무리 작은 처음 값도 (3) 한 걸음의 배율 (4) 뾰족한 모양), `leapfrog-scheme-in-two-dimensions`의 (1)–(5) ((1) R ≤ 1 의 안정성과 오차 (2) 조건이 깨지면 (3) 격자가 보는 곳 (4) 방향에 따른 속력 (5) 세 차원), `implicit-scheme-for-the-wave-equation`의 (1)–(5) ((1) 풀린다 (2) 조건 없는 안정성 (3) 오차 (4) 수치 분산 (5) 한 걸음에 모든 곳이 바뀐다).

## 인용할 때 조심할 것

- `energy-in-a-backward-cone`, `finite-propagation-speed-of-waves` 의 유일성은 원뿔 안의 것이라 경계가 없는 ℝⁿ 에서 크기의 가정 없이 쓴다. 경계가 있으면 `energy-method-for-the-wave-equation` (2)를 쓰고, 그것은 𝒲_T(Ω) 의 함수에만 성립한다.
- **에너지 보존**은 초깃값이 어떤 공 밖에서 0 이거나(`finite-propagation-speed-of-waves` (4)) 조건 (D) 일 때(`fourier-representation-of-waves` (2))만 있다.
- `energy-method-for-the-wave-equation`, `eigenfunction-method-for-waves` 처럼 방법 항목은 절차의 걸음과 사실의 번호가 따로 있다. 번호로 인용하는 것은 사실 쪽이다.
- `kirchhoff-formula-for-the-wave-equation` 은 f ∈ C³ 가 있어야 한다. C² 만으로는 안 되는 것이 `focusing-of-waves` (2)이다.
- `wave-equation-in-the-plane` (4)의 부호는 n = 1, 2, 3 에서 f = 0 일 때의 것이다. 파동방정식에는 최대 원리가 없다.
- `huygens-principle` (1)은 상수 계수이고 낮은 차수의 항이 없는 n = 3 이다. 질량 항이 있으면 안쪽에 떨림이 남는다(`klein-gordon-equation` (4)).
- `decay-of-waves` 는 n = 1, 2, 3 뿐이다. 일반 차원의 지수를 인용하지 않는다.
- `equipartition-of-wave-energy` (2)는 극한이다. 유한한 시각 뒤에 정확한 것은 (3)의 줄뿐이다.
- `standing-waves-in-a-box` (2)는 n ≤ 3 이다. 그 밖의 차원에서는 (1)이나 (6)의 가정을 직접 확인한다.
- `waves-in-a-ball` 은 ℝ³ 의 공이고 반지름만의 함수이다. 각도에 따르는 정상파는 이 사이트에 없다.
- `laplace-transform-method-for-waves` 는 답의 후보를 얻는 길이다. 얻은 것이 해라는 것은 `boundary-data-on-a-half-line` 이나 `boundary-data-at-both-ends` 로 확인한다.
- `wave-equation-with-variable-coefficients` 에는 유일성과 의존 영역만 있고, 해의 존재는 한 차원에서 `cauchy-problem-with-lower-order-terms` (5)가 준다.
- `forced-finite-energy-solutions` (3)의 감쇠는 외력이 0 일 때만이다. 감쇠와 외력이 함께 있는 유한 에너지 해는 없다.
- `regularity-of-finite-energy-solutions` 는 안쪽의 것이다. 경계까지의 매끄러움은 없다.
- `semilinear-wave-equation-on-the-line` 의 T^* 는 유계인 해로 정한다. 초깃값이 유계가 아닌 자료에 그대로 쓰지 않는다.
- `global-solutions-of-a-defocusing-wave-equation` 은 공간이 1차원이다. (4)의 구간은 V 가 짝함수일 때이다.
- `convergence-of-the-leapfrog-scheme` 은 `leapfrog-scheme` 의 매끄러움 가정((가)–(다))과 r ≤ 1 을 쓴다. 꺾인 처음 모양에는 쓸 수 없다.
- `numerical-dispersion` 은 격자 전체에서의 떨림 하나의 속력이다. 오차의 크기는 `convergence-of-the-leapfrog-scheme` 을 인용한다.
