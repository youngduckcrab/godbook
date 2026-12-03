---
title: 선형 연립 방정식의 점근 안정
title_en: Asymptotic Stability of Linear Systems
aliases: [상수계수 선형 연립 방정식의 안정성, 고윳값과 점근 안정, 허위츠 행렬, asymptotic stability of linear systems, Hurwitz matrix, exponential decay of exp(tA)]
kind: theorem
field: ordinary-differential-equations
msc: ["34D20", "34A30"]
level: undergrad
proof: full
summary: "실행렬 A 에 대하여 x′ = Ax 의 원점이 점근 안정인 것은 정확히 A 의 특성다항식의 복소수 근의 실수부가 모두 음수일 때이고, 그때 양수 κ 와 상수 C 가 있어 t ≥ 0 에서 ‖exp(tA)x‖ ≤ C exp(−κt)‖x‖ 이다. 대각화할 수 없는 행렬도 조르당 표준형으로 얻은 exp(tA) 의 성분의 꼴로 다룬다. 실수부가 0 이상인 근이 있으면 0 으로 가지 않는 해를 그 근에서 직접 만든다. n계 상수계수 방정식의 모든 해가 0 으로 가는 것도 특성다항식의 근의 실수부로 판정한다."
requires: [set, function, finite-set, image-of-finite-set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, upper-bound-and-supremum, least-upper-bound-property, maximum-of-finite-set, archimedean-property, real-valued-function, limit-at-infinity, finite-sum-of-reals, linearity-and-order-of-finite-sums, series-indexed-from-zero, exponential-function, laws-of-exponential-function, exponential-power-series, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, real-function-space, standard-basis, finite-sum-of-vectors, linear-map, matrix, matrix-vector-product, matrix-of-a-linear-map, norm-in-inner-product-space, triangle-inequality-for-norm, euclidean-metric-on-rn, operator-norm, complex-number, complex-field, matrix-over-a-ring, eigenvalue-and-eigenvector, eigenvalue-over-a-field, complex-roots-of-characteristic-polynomial, eigenvalues-of-complexified-real-matrix, factorization-of-real-polynomials, higher-derivative, system-of-first-order-equations, higher-order-equation-as-system, linear-system-existence-and-uniqueness, linear-equation-of-order-n, constant-coefficient-linear-equation, matrix-exponential, matrix-exponential-and-jordan-form, constant-coefficient-linear-system, eigenvalue-method, real-solutions-for-complex-eigenvalues, equilibrium-and-stability]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.2절 Linear autonomous first-order systems, Theorem 3.4, Corollary 3.5, Corollary 3.6과 그 증명, 식 (3.43)–(3.46) (pp.71–72), Problem 3.7 (p.72), 행렬을 대각화할 수 없는 2 × 2 경우의 논의 (pp.67–69); 9.1절 Stability of linear systems, Theorem 9.1 (p.254), Problem 9.1 (p.255)"
    checked: original
    note: "출처 Corollary 3.6(p.71)은 선형계 (3.1)이 asymptotically stable 인 것은 정확히 A 의 모든 고윳값 α_j 가 Re(α_j) < 0 을 만족할 때이고, 그때 min{−Re(α_j)} 보다 작은 모든 α 에 상수 C 가 있어 t ≥ 0 에서 ‖exp(tA)‖ ≤ Ce^{−tα} 라고 진술한다. 이 항목의 (2)는 같은 판정과 어림이다. 출처는 첫 주장을 Theorem 3.4 에서 끌어내고 둘째 주장만 증명하며, 그 증명은 A 를 조르당 표준형으로 두고 exp(t(A + αI)) 의 성분이 유계라는 것을 Problem 3.7 로 넘긴다. 이 항목은 κ 를 근의 실수부의 최댓값의 절반의 부호를 바꾼 수 하나로 정하고 성분의 유계를 계승의 어림으로 직접 보인다. 출처 Problem 3.7(p.72)은 Re(α) < 0 에서 t^m e^{αt} 가 0 으로 가고 그 최댓값이 (m/(−Re α))^m e^{−m} 이라는 것을 묻는다. 증명의 어림 t^d exp(−κt) ≤ d! κ^{−d} 는 같은 양을 더 큰 상수로 누른 것이다. 출처는 선형계에 대해 'stable'(모든 해가 유계)과 'asymptotically stable'(모든 해가 0 으로 수렴)을 따로 정의한다(p.71). 이 항목의 (2)의 (iii)과 (iv)가 같다는 것은 그 정의와 평형점과 점근 안정의 정의가 선형계에서 같다는 것이다. 출처 Theorem 3.4(p.71)는 초깃값이 실수부가 음수인 고윳값의 일반화된 고유공간들이 생성하는 부분공간에 있을 때 정확히 해가 0 으로 간다고 진술한다. 이 항목은 일반화된 고유공간을 쓰지 않고 (3)에서 실수부가 0 이상인 근 하나로 0 으로 가지 않는 해를 만든다. 출처 Corollary 3.5(p.71)의 stable 판정은 이 항목이 진술하지 않는다. 출처 식 (3.45)–(3.46)(pp.71–72)은 고윳값의 실수부가 모두 음수인 행렬을 Hurwitz matrix 라 부르고 Routh–Hurwitz 판정을 증명 없이 적는다. 출처 Theorem 9.1(p.254)은 Corollary 3.5 와 3.6 을 다시 적는다. 출처 3.2절(pp.67–69)은 대각화할 수 없는 2 × 2 행렬에서 고윳값 α 가 음수이면 모든 해가 0 으로 가고, 다항식 항 t 는 exp(αt) 에 눌린다고 적는다. 예시 '대각화할 수 없는 행렬'은 α = −1 인 그 경우이다. 출처 Problem 9.1(p.255)은 Problem 3.9 의 두 행렬(첫째 행 (2, 1), 둘째 행 (0, 2) 인 행렬과 대각성분이 −1, 1 인 위삼각행렬)에서 원점의 안정성을 묻는다. 그 예시의 행렬은 앞의 것과 같은 꼴에서 대각성분이 −1 인 경우이다."
  - ref: lebl-diffyqs
    loc: "2.4.3 소절 Free damped motion (pp.99–101); 3.5절 Table 3.1 과 그 앞 문단 (p.150), Exercise 3.5.2 (p.151); 3.8.2 소절의 예 (pp.170–171); 8.2.2 소절 Table 8.1 (p.358)"
    checked: original
    note: "출처 2.4.3 소절(pp.100–101)은 mx″ + cx′ + kx = 0 (c > 0)의 해가 overdamped 와 underdamped 경우에 t → ∞ 에서 0 으로 간다고 일반해의 식에서 읽는다. 이 항목의 (4)는 n계 상수계수 방정식에서 같은 결론을 특성다항식의 근의 실수부로 진술한 것이다. 출처 Table 3.1(p.150)은 2 × 2 동차계를 고윳값에 따라 sink, spiral sink 등으로 나누고, Table 8.1(p.358)은 그 가운데 sink 와 spiral sink 를 asymptotically stable 로 적는다. 출처 3.8.2 소절(pp.170–171)은 반복 고윳값 3 을 갖는 2 × 2 행렬을 3I + B (B² = 0)로 쓰고 e^{tA} = e^{3t}(I + tB) 를 계산한다. 예시 '대각화할 수 없는 행렬'은 같은 방법으로 exp(tA) 를 구한다. 출처 Exercise 3.5.2(p.151)는 고윳값이 반복되고 독립인 고유벡터가 하나뿐인 행렬 P 의 벡터장을 묻는다. 출처는 Table 3.1 앞 문단(p.150)에서 실고윳값이 반복되는 경우를 아직 풀지 않았다고 하며 반복된 음의 고윳값이면 sink 라고 적는다. 예시 '대각화할 수 없는 행렬'이 그 경우이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(계승 어림과 (3)의 경계 경우 b = 0, 예시 행렬의 근 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이고 $A$는 $n \times n$ 실행렬이다. 실행렬, 그 곱, 행렬 지수 $\exp(tA)$, 동차 방정식 $x' = Ax$와 그 해는 [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 것을 구간 $\mathbb{R}$에서 쓴다. 행렬과 벡터의 곱 $Ax$와 선형사상 $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 것이고, $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|노름]]이다. "$A$의 특성다항식의 복소수 근"은 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 것이고, 복소수의 실수부 $\operatorname{Re}$와 허수부 $\operatorname{Im}$, $a + bi$ 꼴은 [[complex-field]]의 것이다. 자율 연립 방정식 $x' = f(x)$, 그 최대 해 $\varphi_{x_0}$과 최대 구간 $I_{x_0}$, 평형점, "$\varphi_{x_0}(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다", 점근 안정은 [[equilibrium-and-stability|평형점과 점근 안정]]의 것이다. 실수의 $\exp$, $\cos$, $\sin$은 [[exponential-function|지수함수]]와 [[cosine-and-sine|코사인과 사인]]의 것이다.

1. (자율 연립 방정식으로 보기) $f = T_A$, 곧 $f(x) = Ax$인 $f : \mathbb{R}^n \to \mathbb{R}^n$으로 정한 자율 연립 방정식 $x' = f(x)$는 $x' = Ax$와 같은 연립 1계 미분방정식이다. 곧 $(t, x) \in \mathbb{R} \times \mathbb{R}^n$에서 $F_f(t, x) = Ax$이고, 이것은 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 $F_{A,g}$를 값이 $A$인 상수 행렬값 함수와 값이 $0_{\mathbb{R}^n}$인 곡선으로 쓴 것과 같은 함수이다. $f$는 평형점과 점근 안정의 가정을 만족하고, $0$은 평형점이며, 모든 $x_0 \in \mathbb{R}^n$에서 $I_{x_0} = \mathbb{R}$이고 모든 실수 $t$에서
   $$
   \varphi_{x_0}(t) = \exp(tA)x_0
   $$
   이다. 아래에서 "$0$이 $x' = Ax$의 점근 안정인 평형점이다"는 이 $x' = f(x)$의 평형점 $0$이 점근 안정이라는 뜻이다.
2. (점근 안정의 판정) 다음 넷은 서로 같은 말이다.
   - (i) $A$의 특성다항식의 모든 복소수 근 $c$에서 $\operatorname{Re} c < 0$이다.
   - (ii) 양수 $\kappa$와 $0 \le C$인 실수 $C$가 있어, $0 \le t$인 모든 실수 $t$와 모든 $x \in \mathbb{R}^n$에서
     $$
     \begin{aligned}
     &\lVert \exp(tA)x \rVert \\
     &\quad \le C\exp(-\kappa t)\lVert x \rVert
     \end{aligned}
     $$
     이다.
   - (iii) 모든 $x_0 \in \mathbb{R}^n$에서 $\varphi_{x_0}(t)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴한다. 곧 $t$에서의 값이 $\lVert \exp(tA)x_0 \rVert$인 실함수 $\mathbb{R} \to \mathbb{R}$가 [[limit-at-infinity|무한대에서의 극한]]의 뜻으로 $\infty$에서 $0$으로 수렴한다.
   - (iv) $0$은 $x' = Ax$의 점근 안정인 평형점이다.

   (i)이 성립하면 (ii)의 $\kappa$로 $A$의 특성다항식의 복소수 근의 실수부 전체의 집합의 최댓값 $\mu$에 대한 $-\mu/2$를 잡을 수 있다.
3. ($0$으로 가지 않는 해) $a$, $b$가 실수이고 $c = a + bi$가 $A$의 특성다항식의 복소수 근이며 $0 \le a$라 하자. 그러면 $v \ne 0$인 $v \in \mathbb{R}^n$이 있어, 모든 실수 $K$에 대하여 $K < t$이고
   $$
   \lVert \exp(tA)v \rVert \ge \lVert v \rVert
   $$
   인 실수 $t$가 있다. 따라서 $\varphi_v(t)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴하지 않고, $0$은 $x' = Ax$의 점근 안정인 평형점이 아니다. $b = 0$이면 $a$는 $A$의 고윳값이고, $v$로 $a$에 속하는 $A$의 고유벡터를 아무것이나 잡을 수 있으며, 그때 모든 실수 $t$에서 $\exp(tA)v = \exp(at)v$이다.
4. ($n$계 상수계수 방정식) $f \in \mathbb{R}[X]$가 차수가 $n$인 모닉 다항식이라 하고, [[constant-coefficient-linear-equation|상수계수 선형 방정식]]의 $\mathbb{R}$ 위의 $f$의 방정식을 생각하자. 다항식의 복소수 근은 [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 것이고, $\Phi_y$는 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 도함수를 늘어놓은 곡선이며, $C_f$는 상수계수 선형 방정식의 (5)의 행렬이다. 다음 둘은 서로 같은 말이다.
   - (i) $f$의 모든 복소수 근 $c$에서 $\operatorname{Re} c < 0$이다.
   - (ii) $\mathbb{R}$ 위의 $f$의 방정식의 모든 해 $y$가 $\infty$에서 $0$으로 수렴한다.

   (i)이 성립하면, (2)의 (ii)를 $C_f$에 쓴 $\kappa$, $C$에 대하여 $\mathbb{R}$ 위의 모든 해 $y$와 $0 \le t$인 모든 실수 $t$에서 $|y(t)| \le \lVert \Phi_y(t) \rVert \le C\exp(-\kappa t)\lVert \Phi_y(0) \rVert$이다.
:::

:::english
Let $A$ be a real $n \times n$ matrix and view $x' = Ax$ as the autonomous system $x' = T_Ax$; its maximal solutions are $\varphi_{x_0}(t) = \exp(tA)x_0$ on $\mathbb{R}$. (2) The following are equivalent: (i) every complex root of the characteristic polynomial of $A$ has negative real part; (ii) there are $\kappa > 0$ and $C \ge 0$ with $\lVert \exp(tA)x \rVert \le Ce^{-\kappa t}\lVert x \rVert$ for all $t \ge 0$ and all $x$; (iii) every solution tends to $0$ as $t \to \infty$; (iv) the origin is asymptotically stable. (3) If some root $a + bi$ has $a \ge 0$, there is a nonzero $v$ with $\lVert \exp(tA)v \rVert \ge \lVert v \rVert$ for arbitrarily large $t$. (4) For a homogeneous linear equation of order $n$ with constant coefficients and characteristic polynomial $f$, every solution on $\mathbb{R}$ tends to $0$ exactly when every complex root of $f$ has negative real part.
:::

## 직관

$\exp(tA)$의 성분은 [[matrix-exponential-and-jordan-form|조르당 표준형과 행렬 지수]]의 (6)에 의해 $t^d\exp(\sigma t)\cos(\omega t)$, $t^d\exp(\sigma t)\sin(\omega t)$ 꼴 함수들의 일차결합이고, 여기서 $\sigma + \omega i$는 특성다항식의 복소수 근입니다. 대각화할 수 없는 행렬에서 생기는 $t^d$는 다항식으로 자라지만, $\sigma < 0$이면 $\exp(\sigma t)$가 더 빨리 줄어들어 곱이 $0$으로 갑니다. 그래서 근의 실수부가 모두 음수이면 모든 해가 $0$으로 갑니다. 실수부 가운데 가장 큰 것을 $\mu < 0$이라 하면, 줄어드는 빠르기 $\exp(\mu t)$의 절반을 $t^d$를 누르는 데 쓰고 남은 $\exp(\mu t/2)$가 (2)의 (ii)의 $\exp(-\kappa t)$가 됩니다.

거꾸로 실수부가 $0$ 이상인 근 $a + bi$가 있으면, 그 근에서 해를 하나 직접 만듭니다. 근이 실수이면 실고유벡터 $v$에서 $\exp(at)v$가 해이고 그 노름은 $0 \le t$에서 $\lVert v \rVert$ 아래로 내려가지 않습니다. $b \ne 0$이면 해는 $\exp(at)$에 $\cos(bt)$, $\sin(bt)$가 곱해진 꼴이라 노름이 들쭉날쭉하지만, $bt$가 $2\pi$의 정수배인 시각마다 출발점의 $\exp(at)$배로 돌아옵니다. 그런 시각이 얼마든지 크게 있으므로 이 해는 $0$으로 가지 않습니다.

$n$계 상수계수 방정식은 동반행렬 $C_f$의 연립 방정식과 같고, $C_f$의 특성다항식의 복소수 근은 $f$의 복소수 근과 같습니다. 그래서 같은 판정이 $f$의 근으로 옮겨집니다. 한 가지 조심할 곳은, 스칼라 해 $y$가 $0$으로 간다는 것은 $\Phi_y(t) = (y(t), y'(t), \dots, y^{(n-1)}(t))$의 첫 성분만 $0$으로 간다는 것이라는 점입니다. 상수계수 방정식에서는 해의 도함수도 해이므로, 모든 해가 $0$으로 가면 $y', \dots, y^{(n-1)}$도 $0$으로 가고 $\Phi_y$ 전체가 $0$으로 갑니다.

## 증명

:::idea
(1)은 두 방정식을 정하는 함수가 같다는 것과 [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (2)이다. (i)⇒(ii)는 조르당 표준형과 행렬 지수의 (6)의 성분 꼴을 항마다 누르고, $t^d\exp(-\kappa t) \le d!\,\kappa^{-d}$를 지수함수의 멱급수의 부분합으로 얻는다. (ii)⇒(iii)은 바로이고, (iii)과 (iv)는 [[equilibrium-and-stability|평형점과 점근 안정]]의 (5)의 (iii)으로 같다. (iii)⇒(i)은 대우로 (3)이다. (4)는 동반행렬로 (2)에 옮긴다.
:::

:::hint
$0 \le s$이면 [[exponential-power-series|지수함수의 멱급수]]의 (3)에서 부분합이 모두 $0$ 이상이므로 $s^d/d! \le \exp(s)$입니다. $s = \kappa t$를 넣으면 $t^d \le d!\,\kappa^{-d}\exp(\kappa t)$입니다.
:::

:::proof
**(1)** $T_A$는 선형사상이므로([[matrix-vector-product|행렬과 벡터의 곱]]의 (2)) 평형점과 점근 안정의 (5)를 $T = T_A$에 쓸 수 있다. 그러면 $f$는 가정을 만족하고, $0$은 평형점이며, 모든 $x_0$에서 $I_{x_0} = \mathbb{R}$이다. 정의에 의해 $F_f(t, x) = f(x) = Ax$이고, 값이 $A$인 상수 행렬값 함수와 값이 $0_{\mathbb{R}^n}$인 곡선으로 정한 $F_{A,g}$도 $(t, x)$에서 $Ax + 0_{\mathbb{R}^n} = Ax$이므로 두 함수는 같다. 따라서 두 방정식의 해와 초깃값 문제의 해는 같다. $\varphi_{x_0}$은 $\mathbb{R}$ 위에서 초깃값 문제 $x' = Ax$, $x(0) = x_0$의 해이므로, 상수계수 선형 연립 방정식의 (2)를 $t_0 = 0$에 쓰면 모든 실수 $t$에서 $\varphi_{x_0}(t) = \exp(tA)x_0$이다.

**(2)** (i)⇒(ii)⇒(iii), (iii)과 (iv)가 같다는 것, (iii)⇒(i)의 차례로 보인다.

(i)⇒(ii). [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 (2)에 의해 길이 $n$인 복소수의 열 $c_1, \dots, c_n$이 있고, $A$의 특성다항식의 복소수 근은 정확히 이 열의 항들이다. 따라서 집합 $R = \{\operatorname{Re} z : z \text{는 } A\text{의 특성다항식의 복소수 근}\}$은 $\{\operatorname{Re} c_1, \dots, \operatorname{Re} c_n\}$과 같고, [[image-of-finite-set|유한집합의 상]]에 의해 공집합이 아닌 유한집합이다. $R$의 최댓값을 $\mu$라 하자([[maximum-of-finite-set|유한집합의 최댓값]]의 (1)). (i)에 의해 $R$의 원소는 모두 음수이므로 같은 항목의 (5)에 의해 $\mu < 0$이다. $\kappa = -\mu/2$라 하면 $0 < \kappa$이고 $\mu = -2\kappa$이다.

먼저 $d$가 $0$ 이상인 정수이고 $0 \le t$이면
$$
t^d\exp(-\kappa t) \le d!\,\kappa^{-d}
$$
임을 보인다. $s = \kappa t$라 하면 $0 \le s$이다. 지수함수의 멱급수의 (3)을 $N = d - 1$($-1$ 이상)에 쓰면 $0$부터 $d - 1$까지의 부분합이 $0$ 이상이고, $0$부터 $d$까지의 부분합은 거기에 끝항 $s^d/d!$을 더한 것이므로 다시 (3)에 의해 $s^d/d! \le \sum_{m=0}^{d} s^m/m! \le \exp(s)$이다. $s^d = \kappa^d t^d$이고 $0 < \kappa^d$이므로 $t^d \le d!\,\kappa^{-d}\exp(\kappa t)$이며, 양변에 양수 $\exp(-\kappa t)$를 곱하고 [[laws-of-exponential-function|지수함수의 법칙]]의 (1)로 $\exp(\kappa t)\exp(-\kappa t) = \exp(0) = 1$을 쓰면 위 부등식이 나온다.

[[matrix-exponential-and-jordan-form|조르당 표준형과 행렬 지수]]의 (5)에 의해 가역인 $Q$와 조르당 행렬 $M$이 있어 $\iota(A) = QMQ^{-1}$이다. 이것을 하나 잡고 같은 항목의 (6)의 $\delta_w$, $\sigma_w$, $\omega_w$를 쓴다. $\delta_w$는 $A$의 특성다항식의 복소수 근이므로 $\sigma_w = \operatorname{Re}\delta_w \in R$이고 $\sigma_w \le \mu = -2\kappa$이다.

$j, l \in \{1, \dots, n\}$을 고정하고, (6)의 실수 $\alpha_{u,v}$, $\beta_{u,v}$와 정수 $d_{u,v}$를 잡는다. $0 \le t$이면 $\sigma_u t \le -2\kappa t$이므로 [[exponential-function|지수함수]]의 (2)와 지수함수의 법칙의 (1)에 의해 $\exp(\sigma_u t) \le \exp(-\kappa t)\exp(-\kappa t)$이다. 또 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $|\alpha_{u,v}\cos(\omega_u t) + \beta_{u,v}\sin(\omega_u t)| \le |\alpha_{u,v}| + |\beta_{u,v}|$이다. 따라서 위의 부등식에 의해 (6)의 합의 $(u, v)$ 항의 절댓값은
$$
\begin{aligned}
&\le t^{d_{u,v}}\exp(-\kappa t)\exp(-\kappa t) \\
&\qquad \cdot \bigl(|\alpha_{u,v}| + |\beta_{u,v}|\bigr) \\
&\le b_{u,v}\exp(-\kappa t)
\end{aligned}
$$
이다. 여기서 $b_{u,v} = d_{u,v}!\,\kappa^{-d_{u,v}}(|\alpha_{u,v}| + |\beta_{u,v}|)$는 $t$에 기대지 않는 $0$ 이상인 실수이다. [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (5)와 (3)을 안쪽 합과 바깥쪽 합에 차례로 쓰고 (1)로 $\exp(-\kappa t)$를 묶어 내면, $0 \le t$인 모든 $t$에서
$$
|\exp(tA)_{j,l}|\exp(\kappa t) \le \sum_{u=1}^{n}\sum_{v=1}^{n} b_{u,v}
$$
이다. 따라서 집합 $B_{j,l} = \{|\exp(tA)_{j,l}|\exp(\kappa t) : t \in \mathbb{R},\ 0 \le t\}$는 공집합이 아니고 위로 유계이며 원소가 모두 $0$ 이상이므로, [[least-upper-bound-property|최소상계 성질]]에 의해 상한 $C_{j,l} = \sup B_{j,l}$이 있고 $0 \le C_{j,l}$이다. $C_{j,l}$은 $A$와 $\kappa$만으로 정해지는 수이다.

집합 $\{C_{j,l} : j, l \in \{1, \dots, n\}\}$은 공집합이 아닌 유한집합이므로 최댓값 $C_0$을 갖고 $0 \le C_0$이다. $C = n^2C_0$이라 하자. $0 \le t$이면 모든 $j$, $l$에서 $|\exp(tA)_{j,l}| \le C_0\exp(-\kappa t)$이다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[T_{\exp(tA)}] = \exp(tA)$이므로, [[operator-norm|연산자 노름]]의 (5)의 (iii)에 의해 $\lVert T_{\exp(tA)} \rVert_{\mathrm{op}} \le n^2C_0\exp(-\kappa t)$이고, 같은 항목의 (2)에 의해 모든 $x \in \mathbb{R}^n$에서 $\lVert \exp(tA)x \rVert \le C\exp(-\kappa t)\lVert x \rVert$이다. 이 $\kappa$는 (2)의 끝 문장의 것이다.

(ii)⇒(iii). $x_0 \in \mathbb{R}^n$과 양수 $\varepsilon$이 주어졌다고 하자. 지수함수의 (4)에 의해 실수 $K_0$이 있어 $x < K_0$인 모든 $x$에서 $\exp(x) < \varepsilon(C\lVert x_0 \rVert + 1)^{-1}$이다. $K = \max\{0, -K_0/\kappa\}$라 하자. $K < t$이면 $0 \le t$이고 $-\kappa t < K_0$이므로, (1)과 (ii)에 의해
$$
\begin{aligned}
\lVert \varphi_{x_0}(t) \rVert &\le C\exp(-\kappa t)\lVert x_0 \rVert \\
&\le \exp(-\kappa t)(C\lVert x_0 \rVert + 1) \\
&< \varepsilon
\end{aligned}
$$
이다. $I_{x_0} = \mathbb{R}$은 위로 유계가 아니므로 $\varphi_{x_0}(t)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴한다.

(iii)과 (iv). (1)에 의해 평형점과 점근 안정의 (5)를 $T = T_A$에 쓸 수 있고, 그 (iii)이 곧 (iii)과 (iv)가 같다는 것이다.

(iii)⇒(i). (i)이 거짓이면 실수부가 $0$ 이상인 복소수 근이 있고, (3)에 의해 $0$으로 수렴하지 않는 해 $\varphi_v$가 있어 (iii)이 거짓이다.

**(3)** $b = 0$인 경우. [[eigenvalues-of-complexified-real-matrix|실행렬을 복소수로 옮긴 행렬의 고윳값]]의 (2)에 의해 $c$는 $\iota(A)$의 고윳값이고, $\operatorname{Im} c = 0$이므로 같은 항목의 (3)에 의해 $a = \operatorname{Re} c$는 $A$의 고윳값이다. $v$가 $a$에 속하는 $A$의 고유벡터이면 $v \ne 0$이고 $Av = av$이므로, [[eigenvalue-method|고윳값 방법]]의 (1)에 의해 모든 실수 $t$에서 $\exp(tA)v = \exp(at)v$이다. $0 \le t$이면 $0 \le at$이므로 지수함수의 (1), (2)에 의해 $1 \le \exp(at)$이고 $\lVert \exp(tA)v \rVert = \exp(at)\lVert v \rVert \ge \lVert v \rVert$이다. 실수 $K$가 주어지면 $t = \max\{K, 0\} + 1$이 $K < t$이고 $0 \le t$이다.

$b \ne 0$인 경우. [[real-solutions-for-complex-eigenvalues|복소수 고윳값에서 얻는 실수 해]]의 (4)에 의해 $\iota(A)$의 고윳값 $c$에 속하는 고유벡터 $z$가 있고, $u = \operatorname{Re} z$, $w = \operatorname{Im} z$로 두면 $z = \iota(u) + i\,\iota(w)$이며 같은 항목의 (1)의 두 식이 성립한다. $z \ne 0$이므로 $u$와 $w$가 둘 다 $0$일 수는 없다. 둘 다 $0$이면 $z = \iota(0) + i\,\iota(0) = 0$이기 때문이다. $u \ne 0$이면 $v = u$, 아니면 $v = w$라 하자. 자연수 $k$마다 $t_k = 2\pi k/|b|$라 하면 $0 < t_k$이고 $bt_k$는 $2\pi k$이거나 $-2\pi k$이므로, [[periodicity-of-trigonometric-functions|삼각함수의 주기]]의 (2)를 $x = 0$에 쓰고 코사인과 사인의 (2)를 쓰면 $\cos(bt_k) = 1$, $\sin(bt_k) = 0$이다. 같은 항목의 (2)에 의해 $\exp(t_kA)u = \exp(at_k)u$이고 $\exp(t_kA)w = \exp(at_k)w$이므로 $\exp(t_kA)v = \exp(at_k)v$이고, 위와 같이 $\lVert \exp(t_kA)v \rVert \ge \lVert v \rVert$이다. 실수 $K$가 주어지면 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K|b|/(2\pi) < k$인 자연수 $k$가 있고 $K < t_k$이다.

어느 경우이든 $v \ne 0$이므로 $0 < \lVert v \rVert$이다. $\varphi_v(t)$가 $0$으로 수렴한다면 $\varepsilon = \lVert v \rVert$에 맞는 $K$가 있어 $K < t$에서 $\lVert \varphi_v(t) \rVert < \lVert v \rVert$일 텐데, (1)에 의해 $\varphi_v(t) = \exp(tA)v$이므로 위의 $t$와 어긋난다. 따라서 $\varphi_v$는 $0$으로 수렴하지 않고, (2)에서 (iii)이 거짓이므로 (iv)도 거짓이다.

**(4)** [[constant-coefficient-linear-equation|상수계수 선형 방정식]]의 (5)에 의해 이 방정식의 동반행렬은 값이 $C_f$인 상수 행렬값 함수이므로, [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (1)에 의해 이 방정식을 연립으로 바꾼 방정식은 $x' = C_fx$이다. 같은 항목의 (2)의 (ii)에 의해, $n - 1$번 미분가능한 $y : \mathbb{R} \to \mathbb{R}$가 $\mathbb{R}$ 위의 해인 것은 정확히 $\Phi_y$가 $\mathbb{R}$ 위에서 $x' = C_fx$의 해일 때이다. 이때 상수계수 선형 연립 방정식의 (2)에 의해 모든 실수 $t$에서 $\Phi_y(t) = \exp(tC_f)\Phi_y(0)$이다. 또 상수계수 선형 방정식의 (5)의 (ii)에 의해 $C_f$의 특성다항식의 복소수 근은 정확히 $f$의 복소수 근이므로, (4)의 (i)은 (2)의 (i)을 $C_f$에 쓴 것과 같다.

(i)⇒(ii)와 끝 문장. (2)의 (i)⇒(ii)를 $C_f$에 써서 $\kappa$, $C$를 얻는다. $y$가 $\mathbb{R}$ 위의 해이면 $y(t)$는 $\Phi_y(t)$의 첫 성분이므로 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)과 (2)에 의해 $|y(t)| \le \lVert \Phi_y(t) \rVert$이고, $0 \le t$이면 $\lVert \Phi_y(t) \rVert = \lVert \exp(tC_f)\Phi_y(0) \rVert \le C\exp(-\kappa t)\lVert \Phi_y(0) \rVert$이다. (2)의 (ii)⇒(iii)의 증명과 같이 오른쪽은 $\infty$에서 $0$으로 가므로 $y$는 $\infty$에서 $0$으로 수렴한다.

(ii)⇒(i). $x_0 \in \mathbb{R}^n$이라 하자. n계 선형 방정식의 존재와 유일성의 (3)의 (i)에 의해 $\Phi_y(0) = x_0$인 $\mathbb{R}$ 위의 해 $y$가 있다. 상수계수 선형 방정식의 (2)의 (i)에 의해 $y$는 무한 번 미분가능하다. $0 \le k \le n - 1$인 모든 정수 $k$에서 $y^{(k)}$가 $\mathbb{R}$ 위의 해임을 $k$에 대한 귀납으로 보인다. $k = 0$이면 $y^{(0)} = y$이다. $y^{(k)}$가 해이면 같은 항목의 (2)의 (iii)에 의해 그 도함수도 해이고, (1)의 (i)에 의해 그 도함수는 $y^{(k+1)}$이다. 따라서 (ii)에 의해 모든 $k \in \{1, \dots, n\}$에서 $y^{(k-1)}$은 $\infty$에서 $0$으로 수렴한다. 양수 $\varepsilon$이 주어지면 "$|y^{(k-1)}(t)| < \varepsilon/n$"이 $k$마다 충분히 큰 $t$에서 성립하므로, [[limit-at-infinity|무한대에서의 극한]]의 (2)의 (i)을 $k$의 개수에 대한 귀납으로 쓰면 "모든 $k \in \{1, \dots, n\}$에서 $|y^{(k-1)}(t)| < \varepsilon/n$"이 충분히 큰 $t$에서 성립한다. $\Phi_y(t)$는 $k$번째 항이 $y^{(k-1)}(t)e_k$인 벡터의 열의 합이므로, [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (5)와 $\lVert y^{(k-1)}(t)e_k \rVert = |y^{(k-1)}(t)|$, 유한 합의 선형성과 부등식의 (3), (2)에 의해 그런 $t$에서 $\lVert \Phi_y(t) \rVert < n \cdot \varepsilon/n = \varepsilon$이다. 따라서 $\exp(tC_f)x_0 = \Phi_y(t)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴한다. $x_0$은 아무것이었으므로 (2)의 (iii)이 $C_f$에서 성립하고, (2)에 의해 $C_f$의 특성다항식의 모든 복소수 근의 실수부가 음수이다. 곧 (i)이 성립한다.
:::

## 예시와 반례

:::example[대각화할 수 없는 행렬]
$n = 2$이고 $A$의 성분이 차례로($(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$) $-1$, $1$, $0$, $-1$이라 합시다. $\det(A - xI_2) = (x + 1)^2$이므로 특성다항식의 복소수 근은 $-1$ 하나이고, (2)에 의해 원점은 점근 안정입니다. $A = -I_2 + N$이고 $N$의 성분은 $0$, $1$, $0$, $0$이며 $N^2 = O$이므로, [[matrix-exponential-and-jordan-form|조르당 표준형과 행렬 지수]]의 (3)에 의해 $\exp(tA) = \exp(-t)(I_2 + tN)$입니다. 곧 $x_0 = (p, q)$에서 출발한 해는
$$
\varphi_{x_0}(t) = \exp(-t)\,(p + qt,\ q)
$$
입니다. $q \ne 0$이면 첫 성분의 $t\exp(-t)$가 $t = 1$까지 커지지만, 결국 $\exp(-t)$에 눌려 $0$으로 갑니다. (2)의 증명의 $\kappa$는 $\mu = -1$에서 $1/2$이고, 실제로 $0 \le t$에서 $t\exp(-t) \le 1! \cdot 2 \cdot \exp(-t/2)$입니다. 근의 실수부 $-1$보다 느린 빠르기 $\exp(-t/2)$로 어림하는 것은 $t$가 곱해진 항 때문입니다.
:::

:::counterexample[근 하나만 실수부가 0 이상이어도]
$n = 3$이고 $A$가 대각성분이 차례로 $-1$, $-2$, $0$인 대각행렬이라 합시다. 특성다항식의 복소수 근은 $-1$, $-2$, $0$이고, $0$의 실수부는 음수가 아니므로 (3)에 의해 원점은 점근 안정이 아닙니다. (3)의 $v$로 고윳값 $0$의 고유벡터 $e_3$을 잡으면 $\exp(tA)e_3 = \exp(0t)e_3 = e_3$이어서 이 해는 늘 $e_3$에 머뭅니다. 나머지 두 근이 아무리 음수여도 근 하나가 실수부 $0$이면 점근 안정이 깨집니다.
:::

## 확인 질문

:::check[성분이 차례로 $0$, $1$, $-2$, $-3$인 $2 \times 2$ 행렬 $A$에서 원점은 점근 안정인가?]
$\det(A - xI_2) = (-x)(-3 - x) - (1)(-2) = x^2 + 3x + 2 = (x + 1)(x + 2)$이므로 특성다항식의 복소수 근은 $-1$과 $-2$이고, 실수부가 모두 음수입니다. (2)에 의해 원점은 점근 안정이고, (2)의 끝 문장의 $\kappa$는 $\mu = -1$에서 $1/2$입니다. 이 행렬은 (4)에서 $f = X^2 + 3X + 2$의 동반행렬 $C_f$이기도 하므로, $y'' + 3y' + 2y = 0$의 모든 해도 $0$으로 갑니다.
:::

:::check[(3)에서 $b \ne 0$일 때 $\lVert \exp(tA)v \rVert \ge \lVert v \rVert$를 모든 $t \ge 0$에서가 아니라 $t_k$에서만 말하는 까닭은 무엇인가?]
$\exp(tA)u = \exp(at)(\cos(bt)u - \sin(bt)w)$의 노름은 $t$에 따라 $u$와 $w$를 섞으므로 $\lVert u \rVert$보다 작아질 수 있습니다. 예컨대 $a = 0$이면 $t = \pi/(2|b|)$에서 이 값은 $\pm w$이고 $\lVert w \rVert < \lVert u \rVert$일 수 있습니다. $bt$가 $2\pi$의 정수배인 시각에서만 $\cos(bt) = 1$, $\sin(bt) = 0$이 되어 값이 정확히 $\exp(at)u$로 돌아옵니다. $0$으로 가지 않는다는 것을 보이는 데는 그런 시각이 얼마든지 크게 있는 것으로 충분합니다.
:::
