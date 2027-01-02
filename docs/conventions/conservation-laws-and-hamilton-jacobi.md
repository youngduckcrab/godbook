# 표기와 약속: 1계 방정식과 보존법칙

강의 `conservation-laws-and-hamilton-jacobi` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다. 글자를 새로 정할 때는 이 폴더 전체를 검색해 겹침을 확인한다.

## 강의 전체에서 지킨 것

- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 콤팩트성으로 부분수열을 고르는 증명(헬리, 약한 별 콤팩트성, 아르첼라–아스콜리)은 코시열이 되는 어림으로 바꿨다.
- **리만 적분만 쓴다.** 르베그 측도, "거의 모든 점", L^∞, 라데마허 정리를 쓰지 않는다. 약한 해는 시각에 이어지는 유계함수의 모임 𝔅_T 안에서 찾고, 같다는 말은 "거의 같다"(`integrable-functions-continuous-in-time`)이다. 출처들의 L^∞ 해와 모임이 다르므로 유일성의 진술을 그대로 옮기지 않는다.
- **점은 (x, t) 이고 시각이 마지막 좌표이다.** 공간이 1차원인 2–4·7·8단원은 ∂_1 이 x, ∂_2 가 t 에 대한 것이다. 5·6단원의 n 차원 해밀턴–야코비 방정식은 ∂_t 와 grad_x 를 쓴다. 1단원은 시각을 따로 두지 않는다.
- **E_T 와 G_T 는 t = 0 을 품는 것과 품지 않는 것이다**: E_T = ℝ × [0, T), G_T = ℝ × (0, T). 5·6단원은 ℝ 자리가 ℝⁿ 이다. T = ∞ 도 된다.
- **유량함수는 F, 초깃값은 f**(5·6단원의 해밀턴–야코비 방정식은 해밀토니안 H, 초깃값 g)이다. 출처들은 대개 거꾸로(유량 f)이다.
- F 의 가정은 정리마다 다르다. 엔트로피 해의 일반론은 국소 립시츠, 존재는 여기에 값의 범위에서 C¹, 볼록 유량의 공식은 C² 이고 F″ > 0(랙스–올레이닉은 F″ ≥ θ > 0)이다.
- 해의 이름을 나눈다: 고전적 해, 약한 해, 엔트로피 해(스칼라), 허용되는 약한 해(얕은 물), 점성해(해밀턴–야코비). "해"라고만 적지 않는다.
- 랙스, 올레이닉, 크루시코프, 고두노프, 랭킨–위고니오, 랙스–프리드릭스로 적는다. 열방정식 강의는 앞의 사람을 "락스"로 적었다(락스의 동치정리).
- 다루지 않은 것: 일반 연립방정식의 존재와 유일성, 글림의 방법, 공간이 2차원 이상인 보존법칙, 원천 항이 있는 보존법칙, 이계 방정식의 점성해, 경계조건이 있는 보존법칙, 고차 유한부피법, 연립방정식의 유한부피법의 수렴. 얕은 물의 유일성은 1-파와 2-파로 된 해 가운데에서만이다. 도구로서의 목록은 `missing-tools.md`.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 준선형 방정식과 자료 | $a$, $b$, $\gamma$, $f$ | 1단원. `method-of-characteristics-for-quasilinear-equations`. 자료는 u(γ(s)) = f(s) |
| 특성계의 해 | $X(s, r)$, $Z(s, r)$, $J(s, r)$ | 같은 항목. J 는 X 의 야코비 행렬식. 비특성 조건은 J(s, 0) ≠ 0 과 같다 |
| 비선형 방정식 | $\Phi(x, z, p) = 0$, $\Phi_p$ | `characteristic-system-of-a-nonlinear-equation`. 특성띠는 (X, Z, P). "p 가 s 에서 자료에 맞는다" |
| 포락면의 모수 | $\alpha$, $u(x; \alpha)$, $\mathcal{N}$ | `envelope-of-solutions` |
| 보존법칙 | $\partial_2u + \partial_1(F(u)) = 0$, $F : O \to \mathbb{R}^N$ | 2단원. `conservation-law`. N = 1 이 스칼라 |
| 특성 속도, 깨지는 시각 | $c = F' \circ f$, $\sigma_t$, $T^*$ | `gradient-blow-up`. m = inf c′ < 0 이면 T^* = −1/m |
| 시각에 이어지는 유계함수 | $\mathfrak{B}_T$, $E_T$, $G_T$ | `integrable-functions-continuous-in-time`. 땋임군 𝔅 와 관계가 없다 |
| 매끄럽게 하는 핵 | $\varrho_\varepsilon$, $v^{[\varepsilon]}$, $u^\varepsilon$ | `mollification-of-integrable-functions`. u^ε 은 위치로만 한 것 |
| 끊기는 집합과 양쪽 값 | $Z$, $u^-(p)$, $u^+(p)$, $\gamma'$ | `rankine-hugoniot-condition`. − 는 왼쪽, + 는 오른쪽 |
| 크루시코프 유량 | $q_F(a, b)$, $q_F^+(a, b)$ | 3단원. `entropy-solution`. q_F = F(max) − F(min) |
| 엔트로피 짝 | $(\eta, q_\eta)$ | 같은 항목 |
| 전변동 | $\operatorname{TV}(g; J)$, $\operatorname{TV}(g)$ | `total-variation-on-the-line`. 확률의 총변동 거리와 다르다 |
| 리만 문제의 답 | $S$, $R$, $\Theta$ | 4단원. `riemann-problem-with-convex-flux`. 왼쪽 값 a, 오른쪽 값 b. 경계의 점은 오른쪽 값 |
| 계단함수의 값의 집합 | $P$, $P$-계단함수 | `front-tracking` |
| 일반 유량의 리만 문제 | $\mathsf{m}(\xi)$, $\Upsilon(\xi)$ | `riemann-problem-with-general-flux`. a < b 이면 F(k) − ξk 의 최솟값, a > b 이면 최댓값. Υ 는 그것을 주는 가장 작은 k |
| 해밀토니안과 켤레 | $H$, $\mathsf{L} = H^\star$ | 5단원. `hopf-lax-formula`. H 는 볼록이고 초선형 |
| 호프–랙스 함수 | $w(x, t) = \min_y\{t\,\mathsf{L}(\frac{x - y}{t}) + g(y)\}$ | 같은 항목. 이 y 가 **최소점** |
| 반오목 | $C$-반오목 | `semiconcavity-of-the-hopf-lax-formula`. v(x + z) − 2v(x) + v(x − z) ≤ C‖z‖². 출처 Bernard 의 상수와 2 배 차이 |
| 랙스–올레이닉의 자료 | $\Theta = (F')^{-1}$, $h(y) = \int_0^y f$, $y^-$, $y^+$ | `lax-oleinik-formula`. u(x, t) = Θ((x − y^+)/t) |
| 특성직선이 가는 자리 | $X(y) = y + tF'(f(y))$ | `equal-area-rule` |
| N-파의 수 | $p$, $q$ | `n-wave-asymptotics`. −√(pt) < x < √(qt) 에서 x/t |
| 콜–호프 해 | $\varphi^\nu$, $u^\nu$, $\mathsf{G}(x, t, y)$ | 6단원. `cole-hopf-transformation`. ν 는 점성 |
| 점성 충격파의 모양 | $U$, 빠르기 $s$ | `viscous-shock-profile` |
| 점성이 있는 적분 함수 | $w^\nu = -2\nu\ln\varphi^\nu$, $e_\nu(t)$ | `vanishing-viscosity-for-burgers-equation` |
| 점성해의 방정식 | $\Phi(z, r, p) = 0$, 시험함수 $\varphi$ | `viscosity-solution`. 초깃값 문제는 Φ = τ + H(x, p) |
| 비교 원리의 가정 | (H1), (H2), (가), (나) | `comparison-principle-for-viscosity-solutions` |
| 제어 문제 | $\mathsf{A}$, $b$, $\ell$, $g$, $J$, $V(x, t)$ | `hamilton-jacobi-bellman-equation`. V 는 **가치함수**(최소 비용). 방정식은 −∂_tv + H(x, grad_x v) = 0, 끝값 문제 |
| 선형 연립 | $A$, $r_i$, $\ell_i$, $\lambda_1 \le \dots \le \lambda_N$ | 7단원. `linear-hyperbolic-system`. 고윳값은 **커지는 순서**이다 |
| 얕은 물의 상태 | $(h, m)$, $v = m/h$, $c = \sqrt{gh}$, $O_+$, $O_0$ | `shallow-water-equations`. g 는 중력 가속도. (0, 0)이 마른 상태 |
| 에너지와 그 유량 | $\eta_E$, $q_E$ | 같은 항목 |
| 지나는 물의 양 | $\mathsf{m} = h_l(v_l - s)$ | `shallow-water-wave-curves`. 4단원의 𝗆(ξ)와 다르다 |
| 파 함수, 가운데 상태 | $\phi_l$, $\phi_r$, $(h_m, h_mv_m)$ | `riemann-problem-for-shallow-water`. l 은 왼쪽, r 은 오른쪽, m 은 가운데 |
| 격자 | $h$, $\tau$, $r = \tau/h$, $x_j$, $t_n$, $I_j$, $u_j^n$, $u_h$ | 8단원. `finite-volume-method`. **r 에 속도가 들어 있지 않다**. u_h 는 평면의 함수 |
| 수치 유량 | $\mathsf{g}(a, b)$, $\mathsf{g}_D$, $\Lambda_1$, $\Lambda_2$ | 같은 항목. 첫째 자리가 왼쪽 칸 |
| 상류 방법의 수 | $\rho = cr$ | `upwind-scheme`. 쿠란트 수이다 |
| 한 걸음의 함수 | $\mathcal{H}(a, b, c)$ | `monotone-schemes`. b 가 가운데 칸 |
| 수치 엔트로피 유량 | $Q_k(a, b)$ | `discrete-entropy-inequality` |

**강의 안에서 뜻이 여럿인 글자** (항목마다 새로 정한다. 두 항목을 함께 인용할 때 확인한다):

- **h**: 초깃값의 적분(5단원), 깊이(7단원), 칸의 너비(8단원). **g**: 해밀턴–야코비의 초깃값, 끝 비용, 둘째 초깃값(3단원의 비교), 중력 가속도. 수치 유량은 산세리프 𝗀.
- **m**: inf c′, 물의 유량, 가운데 상태의 첨자, 값의 아래끝(8단원). **c**: F′∘f, 수송의 속도, 파의 빠르기 √(gh), 상수.
- **S**: 충격파. **R**: 희박파, 반지름. **T^***: 기울기가 폭발하는 시각. **P**: 특성띠의 성분, 계단함수의 값의 집합. **Z**: 특성계의 해, 끊기는 집합, 음향 임피던스(`linear-hyperbolic-system` (4)).
- **J**: 야코비 행렬식, a 와 b 를 끝점으로 하는 구간, 비용. **V**: 가치함수, 속도의 한계. **Φ**: 비선형 방정식의 함수(1·6단원).
- **Λ**: 늘 값의 범위에서의 F 의 립시츠 상수이거나 수치 유량의 것(Λ_1, Λ_2)이다. 7단원에서는 고윳값의 크기의 한계. **θ**: F″ 의 아래 한계. **Θ** 는 F′ 의 역함수이고 4단원은 J 로 제한한 것, 5단원은 ℝ 전체의 것.
- **r**: 특성곡선의 변수(1단원), 격자비(8단원), 오른쪽 첨자, 고유벡터 r_i. **s**: 자료의 변수, 충격파의 빠르기. **τ**: 시각 간격(8단원), 시각 쪽의 기울기 변수(6단원).
- **p, q**: p 는 기울기의 변수와 N-파의 수, q 는 엔트로피 유량 q_F, q_η 와 N-파의 수. **ν**: 점성. **ρ**: 밀도, 쿠란트 수.
- **φ**: 시험함수, φ^ν 는 콜–호프의 함수, φ_l, φ_r 은 파 함수.

## 용어

- **1단원**: **특성계**·**특성곡선**·**비특성 조건**, **특성띠**·**초기띠**(`characteristic-system-of-a-nonlinear-equation`), **아이코날 방정식**·**광선**, **포락면**.
- **2단원**: **보존법칙**·**유량**·**유량함수**, **매끄러운 해**, **시각에 이어지는 유계함수**·**거의 같다**, **약한 해**, **랭킨–위고니오 조건**, **곡선점**·**모서리점**, **충격파**·**팽창 충격파**·**희박파**(`nonuniqueness-of-weak-solutions`).
- **3단원**: **엔트로피 해**·**엔트로피 짝**, **올레이닉 조건**·**랙스 조건**, **변수 겹치기**, **L¹ 축소**, **전변동**, **한쪽 립시츠 조건**.
- **4단원**: **리만 문제**, **파면 추적**·**파면 추적 해**·**도약의 분해**.
- **5단원**: **초선형**, **호프–랙스 공식**·**최소점**, **반오목**, **랙스–올레이닉 함수**, **등면적 법칙**, **N-파**.
- **6단원**: **점성 버거스 방정식**·**콜–호프 변환**, **점성 충격파**, **점성 부분해**·**점성 초해**·**점성해**, **가치함수**·**동적 계획의 원리**·**확인 정리**.
- **7단원**: **쌍곡형 연립방정식**·**특성변수**, **얕은 물 방정식**·**마른 상태**·**리만 불변량**·**허용되는 약한 해**, **1-파**·**2-파**, **댐 붕괴 문제**.
- **8단원**: **유한부피법**·**수치 유량**·**격자해**·**수치해**·**격자비**, **상류 유량**·**중심 유량**·**랙스–프리드릭스 유량**·**고두노프 유량**, **단조 방법**, **수치 엔트로피 유량**.
- **9단원**(방법 고르기): `choosing-a-method-for-first-order-equations`, `traffic-light-problem`, `block-data-for-burgers-equation`, `where-first-order-methods-fail`.

강의 안에서 가려 쓸 말:

- **랙스 조건**(특성이 충격파로 모인다)과 **올레이닉 조건**(그래프와 현의 비교)은 두 값 사이에서 유량함수가 볼록하거나 오목하면 같고, 일반으로는 다르다(`entropy-condition-for-shocks` (3)(6)).
- **점성해**는 점성을 넣은 방정식의 해가 아니다. 점성이 있는 방정식의 해는 콜–호프 해 u^ν 처럼 이름을 준다.
- **유량**은 F(u)의 값, **유량함수**는 F 이다. 얕은 물의 m 도 유량이라 부른다.
- **점성해의 부호**: Φ = 0 의 점성해와 −Φ = 0 의 점성해는 다르다(`viscosity-solution` (4)).

다른 강의와 겹치는 이름과 기호:

- **약한 해**: 여기의 것은 E_T 의 점마다 값이 있는 함수이다. 𝐇¹ 의 약한 해(약해와 소볼레프 공간 입문), 유한 에너지 해(파동방정식)와 다르다.
- **엔트로피**는 정보이론·통계역학의 것과, **유량**은 벡터장이나 그래프의 흐름과, **쌍곡형**은 쌍곡기하와, **리만 문제**·**리만 불변량**은 리만 적분·제타와 관계가 없다.
- **초선형**: 여기의 것은 `hopf-lax-formula` 의 정의이고 f(p) ≥ R‖p‖ 의 꼴이다. 변분법 입문의 "고르게 초선형"은 라그랑지언에 붙인 말이다.
- **수치해**: 상미분방정식의 수치해는 격자점의 값이고 여기의 u_h 는 평면의 함수이다.
- **쿠란트 수**: 파동방정식의 r = ck/h 는 여기의 ρ = cr 에 맞는다.
- **가치함수** V(x, t)는 시각 t 에서 T 까지의 최소 비용이다. 제어 이론 입문은 이 말을 쓰지 않고 `finite-horizon-lqr` 의 ⟨P(t)x, x⟩ 가 그것에 맞는다((5)의 (ii)). 여기서는 미분가능하다고 가정하지 않는다.
- **해밀턴–야코비 방정식**: 변분법 입문과 고전역학의 수학의 것은 매끄러운 해와 완전적분이다.

## 증명되어 번호로 인용하는 것

폴더는 따로 적지 않으면 partial-differential-equations 이다.

1계 방정식과 보존법칙 1단원(특성곡선으로 푸는 1계 방정식)에서 증명되어 번호로 인용하는 것: `quasilinear-cauchy-problem`의 (1)–(5) ((1) 존재 (2) 유일성 (3) 매끄러움 (4) 비특성 조건이 깨진 예 (5) 해가 있으려면), `characteristic-system-of-a-nonlinear-equation`의 (1)–(4) ((1) Φ 는 특성띠를 따라 보존된다 (2) 해는 특성띠로 이루어진다 (3) 준선형이면 앞의 특성계 (4) 한 점의 기울기에서 가까운 점으로), `local-solution-by-characteristics`의 (1)–(4) ((1) 존재 (2) 유일성 (3) 특성띠로 읽기 (4) 매끄러움), `eikonal-equation`의 (1)–(5) ((1) 광선은 직선 (2) 초곡면에서 0 인 두 해 (3) 구면 (4) 타원의 안쪽 (5) 전체에서 매끄러운 해는 없다). 방법 항목은 글자로 인용한다: `method-of-characteristics-for-quasilinear-equations` 의 (가) 정당성 (나) 비특성 조건의 역할 (다) 해는 특성곡선을 따라간다, `envelope-of-solutions` 의 (가) 포락면은 해 (나) 모수를 풀 수 있다 (다) 자료.

1계 방정식과 보존법칙 2단원(보존법칙과 약한 해)에서 증명되어 번호로 인용하는 것: `conservation-law`의 (1)–(4) ((1) 구간 안의 양 (2) 세 모형. 얕은 물은 (iii) (3) 앞에서 배운 방정식 (4) 연립은 성분마다의 식), `gradient-blow-up`의 (1)–(4) ((1) 존재와 유일성. T ≤ T^* (2) 기울기의 식 (3) 폭발 (4) 곧바로 깨지는 자료), `integrable-functions-continuous-in-time`의 (1)–(7) ((1) 합성 (2) 연속함수와 적분 (3) 변수 변환과 이어 붙이기 (4) 거의 같다의 다른 꼴 (5) 진동으로 판정 (6) 불연속점의 자리로 판정 (7) 고른 극한), `mollification-of-integrable-functions`의 (1)–(5) (real-analysis. (1) 평행이동의 연속 (2) 매끄럽게 하기 (3) 볼록함수 (4) f(x − ct) (5) 위치로만 매끄럽게), `weak-solution-of-a-conservation-law`의 (1)–(8) ((1) 시각 구간의 꼴 (2) 미분가능한 곳에서는 방정식 (3) 시각에 대하여 립시츠 (4) 자르고 이어 붙이기 (5) 연립과 스칼라 (6) 거의 같은 함수 (7) 극한 (8) 위치로만 매끄럽게 한 것), `rankine-hugoniot-condition`의 (1)–(5) ((1) 부류와 Z (2) 조건 (3) 연립과 스칼라 (4) 곡선 하나 둘레의 식 (5) 등식과 부등식), `nonuniqueness-of-weak-solutions`의 (1)–(4) ((1) 0 에서 나오는 해 (2) 팽창 충격파와 희박파 (3) 보존하는 양이 다르면 빠르기가 다르다 (4) 에너지가 늘어난다).

1계 방정식과 보존법칙 3단원(엔트로피 해와 유일성)에서 증명되어 번호로 인용하는 것: `entropy-solution`의 (1)–(10) ((1) 약한 해이다 (2) 시각 구간의 꼴 (3) 볼록함수마다의 부등식 (4) 미분가능한 해 (5) 한쪽 부등식 (6) 대칭 (7) 값의 범위의 k 만으로 (8) 이어 붙이기 (9) 거의 같은 함수 (10) 극한), `entropy-condition-for-shocks`의 (1)–(6) ((1) 조건 (2) 기울기의 꼴 (3) 랙스 조건 (4) 볼록 유량 (5) 버거스 (6) 랙스 조건만으로 모자란 예), `kruzkov-doubling-of-variables`의 (1)–(3) ((1) 두 해의 차 (2) 한쪽의 차 (3) 유량이 다를 때), `l1-contraction-for-entropy-solutions`의 (1)–(7) ((1) L¹ 축소 (2) 유일성 (3) 비교 (4) 직선 전체 (5) 유한한 전파 속도 (6) 두 시각 (7) 원뿔에서의 어림), `total-variation-on-the-line`의 (1)–(8) (real-analysis. (1) 기본 성질 (2) 단조함수의 차 (3) 평행이동 (4) 점마다의 극한 (5) 상합과 하합 (6) 칸의 왼쪽 끝값 (7) 적분으로 되찾기 (8) 단조함수 되찾기), `bounds-for-entropy-solutions`의 (1)–(5) ((1) 최대 원리 (2) 단조성의 보존 (3) 전변동 (4) 시각에 대하여 립시츠 (5) 주기), `one-sided-lipschitz-condition`의 (1)–(5) ((1) 조건을 만족하면 엔트로피 해 (2) 유일성 (3) 오목 유량 (4) c/t 꼴 (5) 일차식 유량).

1계 방정식과 보존법칙 4단원(리만 문제와 존재 정리)에서 증명되어 번호로 인용하는 것: `riemann-problem-with-convex-flux`의 (1)–(5) ((1) 충격파 (2) 희박파 (3) 유일성 (4) 오목 유량 (5) 두 모형), `front-tracking`의 (1)–(4) ((1) 꺾은선 유량의 리만 문제 (2) 파면 추적 해 (3) 충돌은 유한 번 (4) 전변동), `stability-with-respect-to-the-flux`의 (1)–(2) ((1) 두 유량의 비교 (2) 유량의 열), `limits-of-uniformly-integrable-functions`의 (1)–(3) (real-analysis. (1) 극한 함수 (2) 값의 범위 (3) 다른 방법으로 정한 극한), `existence-of-entropy-solutions`의 (1)–(5) ((1) 존재 (2) 유일성 (3) 값의 범위의 유량만 (4) 파면 추적의 오차 (5) 다시 시작하기), `riemann-problem-with-general-flux`의 (1)–(6) ((1) Υ 의 단조성 (2) 오셔의 공식 (3) 볼록 껍질 (4) 버클리–레버럿 (5) 세제곱 (6) 원점을 지나는 양). `wave-interactions` 는 글자로 인용한다: (가) 두 충격파가 합쳐진다 (나) 부채꼴과 상수 사이의 충격파 (다) 덩어리.

1계 방정식과 보존법칙 5단원(호프–랙스와 랙스–올레이닉 공식)에서 증명되어 번호로 인용하는 것: `smooth-solutions-of-the-hamilton-jacobi-equation`의 (1)–(5) ((1) 특성직선이 한 겹 (2) 존재 (3) 유일성 (4) n = 1 이면 보존법칙 (5) 이차인 예), `hopf-lax-formula`의 (1)–(7) ((1) 켤레함수 (2) 최소점 (3) 반군 성질 (4) 립시츠 (5) 미분가능한 점 (6) 단조와 비확대 (7) 매끄러운 해와 같다), `semiconcavity-of-the-hopf-lax-formula`의 (1)–(5) ((1) 반오목의 보존 (2) 저절로 1/(θt)-반오목 (3) 모양 (4) 두 예 (5) 반오목이 아닌 것), `lax-oleinik-formula`의 (1)–(8) ((1) 최소점의 단조성 (2) 최소점에서의 값 (3) 한쪽 기울기 (4) 적분하면 w (5) 연속인 점 (6) 엔트로피 해 (7) 값의 범위의 유량만 (8) 오목 유량), `decay-of-entropy-solutions`의 (1)–(4) ((1) 주기인 초깃값 (2) 적분가능한 초깃값 (3) 상수를 줄일 수 없다 (4) 일차식이면 줄지 않는다), `n-wave-asymptotics`의 (1)–(5) ((1) x/t 가까이 (2) 양 끝의 자리 (3) N-파로 간다 (4) 변하지 않는 두 수 (5) 비율). `equal-area-rule` 은 글자로 인용한다: (가) 넓이 조건은 필요하다 (나) 그림의 넓이 (다) 접힌 데가 하나이면 충분하다.

1계 방정식과 보존법칙 6단원(점성과 점성해)에서 증명되어 번호로 인용하는 것: `viscous-shock-profile`의 (1)–(4) ((1) 있을 조건 (2) 모양과 유일성 (3) 버거스 (4) 점성이 사라지는 극한), `vanishing-viscosity-for-burgers-equation`의 (1)–(4) ((1) 적분한 함수의 수렴 (2) 두 평균 사이 (3) 해의 수렴 (4) 일반 유량), `viscosity-solution`의 (1)–(7) ((1) 엄격한 극대로 충분 (2) 매끄러운 함수 (3) 미분가능한 점 (4) 부호를 바꾼 방정식 (5) 둘의 최대와 최소 (6) 국소 성질 (7) 매끄러운 시험함수로 충분), `stability-of-viscosity-solutions`의 (1)–(3) ((1) 안정성 (2) 점성이 사라지는 극한 (3) 부호), `comparison-principle-for-viscosity-solutions`의 (1)–(3) ((1) 비교 (2) 상수의 차 (3) 유일성과 비확대), `hopf-lax-formula-and-viscosity-solutions`의 (1)–(4) ((1) 점성해이다 (2) 비교 (3) 유일성 (4) 오목한 해밀토니안), `distance-function-and-the-eikonal-equation`의 (1)–(5) ((1) 거리함수는 점성해 (2) 비교와 유일성 (3) −d (4) 미분가능하지 않은 점 (5) 예), `hamilton-jacobi-bellman-equation`의 (1)–(5) ((1) 유계이고 립시츠 (2) 동적 계획의 원리 (3) 점성해와 유일성 (4) 확인 정리 (5) 두 예). `cole-hopf-transformation` 은 글자로 인용한다: (가) 변환 (나) 공식은 해 (다) 크기와 기울기 (라) 초깃값 (마) 유일성 (바) 이차식인 유량함수.

1계 방정식과 보존법칙 7단원(쌍곡형 연립방정식)에서 증명되어 번호로 인용하는 것: `linear-hyperbolic-system`의 (1)–(6) ((1) 매끄러운 해 (2) 약한 해 (3) 리만 문제 (4) 음향 (5) 고윳값이 실수가 아닐 때 (6) 대각화되지 않을 때), `shallow-water-equations`의 (1)–(7) ((1) 특성 속도 (2) 리만 불변량 (3) 에너지 (4) 깊이와 속도의 식 (5) 마른 상태 둘레 (6) 허용되는 해의 판정 (7) 좌우 뒤집기), `shallow-water-wave-curves`의 (1)–(4) ((1) 충격파의 식 (2) 에너지 손실 (3) 랙스 조건 (4) 희박파), `riemann-problem-for-shallow-water`의 (1)–(6) ((1) 파 함수 (2) 존재와 유일성 (3) 파의 종류 (4) 두 파는 겹치지 않는다 (5) 가운데가 마를 때 (6) 희박파 둘의 공식), `dam-break-problem`의 (1)–(5) ((1) 아래쪽에 물이 있을 때 (2) 마른 바닥 (3) 댐의 자리 (4) 물을 없애는 극한 (5) 물벽 둘로 된 약한 해).

1계 방정식과 보존법칙 8단원(유한부피법)에서 증명되어 번호로 인용하는 것: `finite-volume-method`의 (1)–(5) ((1) 칸마다 상수인 함수 (2) 칸 평균 (3) 이산 보존 (4) 한 걸음에 한 칸 (5) CFL 조건의 필요성), `upwind-scheme`의 (1)–(6) ((1) 안정성 (2) 매끄러운 초깃값 (3) 전변동이 유한한 초깃값 (4) ρ = 1 (5) 가운데 차분의 불안정 (6) 바람의 방향), `monotone-schemes`의 (1)–(7) ((1) 판정 (2) 최대 원리 (3) 비교 (4) L¹ 축소 (5) 전변동 (6) 시각에 대한 어림 (7) 이름 있는 유량), `discrete-entropy-inequality`의 (1)–(4) ((1) 적합 (2) 부등식 (3) 크루시코프 유량과의 차 (4) 시험함수의 꼴), `godunov-flux`의 (1)–(6) ((1) 단조 방법 (2) 경계의 리만 문제 (3) 풀고 평균하기 (4) 골짜기 하나 (5) 봉우리 하나 (6) 단조 유량의 끝), `lax-wendroff-theorem`의 (1)–(2) ((1) 극한은 약한 해 (2) 단조이면 엔트로피 해), `error-estimate-for-monotone-schemes`의 (1)–(4) ((1) 오차 (2) 모든 시각 (3) 수렴 (4) 지수 1/2 은 줄일 수 없다), `nonconservative-schemes-and-wrong-shock-speeds`의 (1)–(4) ((1) 값의 범위 (2) 한 걸음의 오차 (3) 옮겨 간 양 (4) 움직이지 않는 충격파).

## 인용할 때 조심할 것

- 방법 항목(`method-of-characteristics-for-quasilinear-equations`, `envelope-of-solutions`, `wave-interactions`, `equal-area-rule`, `cole-hopf-transformation`)의 번호 (1), (2), …는 절차의 걸음이다. 사실은 (가), (나), …로 인용한다. `finite-volume-method` 는 걸음과 사실이 모두 번호이므로 "사실 (k)"처럼 가려 적는다.
- `quasilinear-cauchy-problem`, `local-solution-by-characteristics` 는 자료의 한 점 가까이의 것이다.
- `gradient-blow-up` 은 매끄러운 해의 것이다. T^* 뒤의 해는 `existence-of-entropy-solutions` 가 준다.
- 유일성은 늘 "거의 같다"는 뜻이다. 점마다의 값을 정하려면 오른쪽에서 연속인 것처럼 대표를 따로 고른다.
- `l1-contraction-for-entropy-solutions` 의 Λ 는 두 해의 값이 드는 구간의 립시츠 상수이다. F 전체의 것이 아니다.
- `existence-of-entropy-solutions` 는 F 가 국소 립시츠이고 [α, β] 에서 C¹ 일 때이다. 꺾은선 유량의 것은 `front-tracking` (2)이고 초깃값이 P-계단함수이다.
- `entropy-condition-for-shocks` (3)의 랙스 조건은 필요조건이다. 충분한 것은 볼록·오목 유량뿐이다.
- `one-sided-lipschitz-condition` 은 볼록(또는 (3)의 오목) 유량의 것이다.
- `riemann-problem-with-convex-flux` 는 a 와 b 사이에서만 F″ > 0(또는 < 0)이면 된다. 변곡점이 사이에 있으면 `riemann-problem-with-general-flux` 를 쓴다.
- `lax-oleinik-formula` 는 ℝ 전체에서 F″ ≥ θ > 0 이다. 값의 범위에서만 볼록하면 (7)을 쓴다.
- `n-wave-asymptotics`, `vanishing-viscosity-for-burgers-equation` (1)–(3)은 F(s) = s²/2 의 것이다.
- `viscosity-solution` 은 1계 방정식이고 연속함수의 것이다. 반연속 포락과 이계 방정식의 점성해는 없다.
- `comparison-principle-for-viscosity-solutions` 는 (H1), (H2)와 함수의 가정 (가)(나)를 확인해야 한다. 해밀토니안이 기울기에 대하여 볼록일 필요는 없다.
- `hamilton-jacobi-bellman-equation` (1)–(3)은 표준 가정(모두 유계이고 립시츠, 제어의 집합이 콤팩트)에서이다. 선형 이차 문제는 이 가정에 들지 않고 (4)의 확인 정리로 다룬다.
- `riemann-problem-for-shallow-water` (2)의 유일성은 1-파와 2-파로 된 해 가운데에서이다. 허용되는 약한 해 전체의 유일성으로 인용하지 않는다.
- `linear-hyperbolic-system` 의 쌍곡형은 실수 위에서 대각화 가능하다는 뜻이고 고윳값이 같아도 된다.
- `lax-wendroff-theorem` 은 수렴한다고 가정한 뒤의 말이다. 수렴 자체는 `error-estimate-for-monotone-schemes` (3)에 있고 스칼라이며 단조 방법일 때이다.
- CFL 조건의 상수가 방법마다 다르다. 고두노프 방법도 단조성은 rΛ ≤ 1, "풀고 평균하기"의 해석은 2rΛ ≤ 1 이다(`godunov-flux` (1)(3)).
- 9단원의 글자: 신호등(`traffic-light-problem`)의 $\beta$, $\alpha$(두 충격파의 경로), $s_\pm$, $s^*$, $q = F(\rho_0)$. 덩어리 자료(`block-data-for-burgers-equation`)의 $\gamma(t)$, $\mathsf{e}(z) = \int_z^\infty e^{-s^2}\,ds$, $\kappa = 2\sqrt{\nu t}$, $P$, $Q$, $R$. 안 되는 예(`where-first-order-methods-fail`)의 $u_\theta$, $v_m$. 그 항목 안에서만 쓴다.
