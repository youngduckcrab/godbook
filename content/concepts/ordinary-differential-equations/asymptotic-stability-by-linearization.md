---
title: 선형화에 의한 점근 안정 판정
title_en: Asymptotic Stability by Linearization
aliases: [선형화 판정, 간접적인 안정 판정, 지수적으로 다가가는 평형점, linearized stability, exponential stability by linearization]
kind: theorem
field: ordinary-differential-equations
msc: ["34D20", "34D05"]
level: undergrad
proof: full
summary: "자율 연립 방정식 x′ = f(x)의 평형점 p 에서 f 가 전미분가능하고 야코비 행렬의 특성다항식의 복소수 근의 실수부가 모두 음수이면 p 는 점근 안정이다. 더 정확히, p 가까이에서 출발한 해와 p 의 거리는 처음 거리의 상수배에 음수 지수의 지수함수를 곱한 값 이하이다. 뒤아멜 공식과 그론월 부등식으로 증명한다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, interval, unbounded-interval-notation, upper-bound-and-supremum, infimum-exists, continuous-function, derivative, exponential-function, laws-of-exponential-function, monotonicity-of-the-integral, matrix-vector-product, matrix-exponential, real-function-space, norm-in-inner-product-space, triangle-inequality-for-norm, open-ball, euclidean-metric-on-rn, heine-borel-in-rn, total-derivative, jacobian-matrix, complex-field, complex-roots-of-characteristic-polynomial, characteristic-polynomial-2x2, matrix-valued-functions, derivative-of-matrix-exponential, integral-of-vector-valued-function, system-of-first-order-equations, constant-coefficient-linear-system, gronwall-inequality, equilibrium-and-stability, stability-of-linear-systems, stability-examples, flow-of-an-autonomous-system, flow-examples, linearization-at-an-equilibrium]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.7절 Perturbed linear first order systems, Theorem 3.26, Corollary 3.27 과 그 증명 (p.101), Theorem 3.20 의 증명 (p.98); 6.5절 Stability of fixed points, 식 (6.27) (p.198), 식 (6.29), Theorem 6.10 (Exponential stability via linearization), 식 (6.30)의 예 (p.199), Problem 6.15 (p.200); 9.2절 Stable and unstable manifolds, Theorem 9.5 뒤의 문단 (p.260)"
    checked: original
    note: "출처 Theorem 6.10 은 C¹ 인 f 의 fixed point x₀ 에서 야코비 행렬의 고윳값의 실수부가 모두 음수이면 x₀ 가 exponentially stable 이라고 진술한다. exponentially stable 의 정의 (6.27)(p.198)은 x₀ 에서 δ 안에 있는 점에서 출발한 해와 x₀ 의 거리가 Ce^{−αt}|x − x₀| 이하라는 것이고, 진술 (2)와 같은 꼴의 어림이다. 증명은 Corollary 3.27(p.101)이고, 그것은 Theorem 3.26 을, 다시 Theorem 3.20 의 증명(p.98)을 가리킨다. 그 증명은 'variation of constants formula' 에 그론월 부등식을 쓴다. 이 항목의 1단계가 같은 길이다. 출처는 p.260 에서 Theorem 9.5 가 Theorem 6.10 의 다른 증명을 준다고 적는다. 출처의 fixed point 가 이 사이트의 평형점이다. 이 항목은 f 가 p 에서 전미분가능하고 콤팩트 부분집합마다 립시츠라는 가정에서 진술한다. 진술 (3)은 한 변수 방정식의 경우이고, 출처 Problem 6.15 는 f ∈ C¹(ℝ)일 때 fixed point x₀ 가 f′(x₀) < 0 이면 exponentially stable 이고 f′(x₀) > 0 이면 unstable 임을 직접 보이라고 한다. 출처 p.199 는 도함수 대신 (f(x) − f(x₀))/(x − x₀) ≤ −α 라는 조건 (6.29)에서 C = 1 인 어림을 얻는다. 반례 '실수부가 0 인 근이 있는 두 방정식'은 출처의 예 (6.30) ẋ = μx³ 에서 μ = −1 과 μ = 1 인 경우이다."
  - ref: lebl-diffyqs
    loc: "8.2.2 소절 Stability and classification of isolated critical points, Table 8.1 (p.358), Example 8.2.1 (p.358); 8.2.3 소절 The trouble with centers (pp.359–361); 8.2.5 소절 Exercises, Exercise 8.2.1 (p.362), 8.2.104 (p.363)"
    checked: original
    note: "출처는 평면의 방정식에서 야코비 행렬의 고윳값으로 평형점의 종류와 안정성을 읽는 표를 증명 없이 싣는다(Table 8.1). 고윳값의 실수부가 모두 음수인 줄이 진술 (1)에 해당한다. 예시 '비선형 항이 섞인 감쇠 방정식'은 Example 8.2.1, Exercise 8.2.1 처럼 평형점에서 야코비 행렬의 고윳값을 구해 안정성을 읽는 같은 종류의 계산이고, 그 방정식은 Example 8.1.1(p.352)의 x′ = y, y′ = −x + x² 에 감쇠 항 −y 를 더한 것이다. Exercise 8.2.104 는 한 변수 방정식에서 도함수의 값으로 critical point 의 안정성을 읽는 문제이고 진술 (3)과 같은 내용을 쓴다. 반례 '실수부가 0 인 근이 있는 두 방정식'은 출처가 8.2.3 소절에서 말하는, 선형화가 center 일 때 안정성이 선형화로 정해지지 않는다는 것을 한 변수에서 본 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이며, $f : U \to \mathbb{R}^n$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 자율 연립 방정식 $x' = f(x)$, $x \in U$에서 출발한 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$, 평형점, 점근 안정은 그 항목의 것이다. $p \in U$는 $x' = f(x)$의 평형점이고 $f$는 $p$에서 [[total-derivative|전미분가능]]하며, $A = [Df(p)]$는 [[linearization-at-an-equilibrium|평형점에서의 선형화]]의 $n \times n$ 실행렬이다. "$A$의 특성다항식의 복소수 근"은 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 것이다.

$A$의 특성다항식의 모든 복소수 근 $c$에서 $\operatorname{Re} c < 0$이라 하자. 그러면 다음이 성립한다.

1. (점근 안정) $p$는 $x' = f(x)$의 점근 안정인 평형점이다.
2. (지수함수로 다가간다) 양수 $\delta$, $C$, $\kappa$가 있어, $\lVert x - p \rVert < \delta$인 모든 $x \in \mathbb{R}^n$은 $x \in U$이고, $0 \le t$인 모든 실수 $t$가 $I_x$에 들며, 그 모든 $t$에서
   $$
   \begin{aligned}
   &\lVert \varphi_x(t) - p \rVert \\
   &\quad \le C\exp(-\kappa t)\lVert x - p \rVert
   \end{aligned}
   $$
   이다.

또 한 변수 방정식에서는 다음이 성립한다.

3. ($n = 1$) $J$와 $g : J \to \mathbb{R}$가 평형점과 점근 안정의 (4)의 것이고, $c \in J$, $g(c) = 0$이며 $g$가 $c$에서 [[derivative|미분가능]]하다고 하자. $g'(c) < 0$이면 $c$는 $y' = g(y)$의 점근 안정인 평형점이다.
:::

:::english
$n$ is a natural number, $U$ is an open subset of $\mathbb{R}^n$, and $f : U \to \mathbb{R}^n$ satisfies the assumption of the entry on equilibrium points and asymptotic stability; the system $x' = f(x)$, the maximal solution $\varphi_x : I_x \to \mathbb{R}^n$ starting at $x \in U$, equilibrium points and asymptotic stability are those of that entry. Let $p \in U$ be an equilibrium point of $x' = f(x)$ at which $f$ is totally differentiable, and let $A = [Df(p)]$ be the real $n \times n$ matrix of the entry on linearization.

Suppose that $\operatorname{Re} c < 0$ for every complex root $c$ of the characteristic polynomial of $A$. Then the following hold.

1. (Asymptotic stability) $p$ is an asymptotically stable equilibrium point of $x' = f(x)$.
2. (Exponential approach) There are positive $\delta$, $C$, $\kappa$ such that every $x \in \mathbb{R}^n$ with $\lVert x - p \rVert < \delta$ lies in $U$, every real $t \ge 0$ lies in $I_x$, and $\lVert \varphi_x(t) - p \rVert \le C\exp(-\kappa t)\lVert x - p \rVert$ for all such $t$.

For equations in one variable the following holds.

3. ($n = 1$) Let $J$ and $g : J \to \mathbb{R}$ be as in (4) of the entry on equilibrium points and asymptotic stability, let $c \in J$, $g(c) = 0$, and let $g$ be differentiable at $c$. If $g'(c) < 0$, then $c$ is an asymptotically stable equilibrium point of $y' = g(y)$.
:::

## 직관

평형점에서 잰 위치 $y$의 방정식은 $y' = Ay + q(y)$입니다. $q$가 없으면 해는 $\exp(tA)y(0)$이고, 근의 실수부가 모두 음수이므로 지수함수의 빠르기로 $0$에 다가갑니다. $q$는 이 다가감을 방해할 수 있지만, 그 크기는 $\lVert y \rVert$의 아주 작은 배수보다 작습니다. 줄어드는 빠르기가 정해져 있고 방해의 비율은 얼마든지 작게 잡을 수 있으니, $p$ 가까이에서는 줄어드는 쪽이 이깁니다.

"$p$ 가까이에서"라는 말에 순환이 있어 보입니다. 해가 $p$ 가까이에 있어야 $q$를 어림할 수 있고, $q$를 어림해야 해가 $p$ 가까이에 있다는 것을 압니다. 증명은 "처음으로 멀어진 시각"이 있다고 하고 그때까지의 어림으로 모순을 얻어 이 순환을 끊습니다.

근의 실수부가 음수라는 가정은 $\exp(tA)$가 지수함수의 빠르기로 줄어든다는 한 곳에서만 쓰입니다. 전미분가능하다는 가정은 $q$의 어림에서만 쓰입니다.

## 증명

:::idea
뒤아멜 공식으로 $y(t)$를 $\exp(tA)y(0)$과 $q$가 든 적분의 합으로 쓰고, 양쪽에 $\exp(2\kappa t)$를 곱한 함수에 그론월 부등식을 쓴다. 이 어림은 해가 작은 닫힌 공에 머무는 동안에만 맞으므로, 해가 그 공을 벗어나지 않는다는 것을 따로 보인다.
:::

:::hint
$\lVert \exp(tA)v \rVert \le C\exp(-2\kappa t)\lVert v \rVert$인 상수를 먼저 잡고, $\lVert q(y) \rVert \le \eta\lVert y \rVert$의 $\eta$를 $\kappa/C$로 잡아 본다.
:::

:::hint
해가 닫힌 공 $C(p, r)$를 벗어난다면, $p$까지의 거리가 $r$ 이상인 시각들의 하한 $T$가 있다. $T$까지는 어림이 맞는다.
:::

:::proof
**상수 잡기.** 근의 실수부가 모두 음수이므로 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)에서 (i)이 성립하고, 따라서 (ii)가 성립한다. 그 두 수를 $\kappa'$, $C'$이라 하고 $\kappa = \kappa'/2$, $C = \max\{C', 1\}$이라 하면, $0 \le t$인 모든 $t$와 모든 $v \in \mathbb{R}^n$에서
$$
\lVert \exp(tA)v \rVert \le C\exp(-2\kappa t)\lVert v \rVert
$$
이다. $q$를 $p$에서의 선형화의 나머지라 하자. [[linearization-at-an-equilibrium|평형점에서의 선형화]]의 (1)의 (iii)을 $\eta = \kappa/C$에 쓰면, $C(p, r) \subseteq U$이고 $\lVert y \rVert \le r$인 모든 $y$에서 $\lVert q(y) \rVert \le (\kappa/C)\lVert y \rVert$인 양수 $r$이 있다. $\delta = r/(2C)$라 하자. $1 \le C$이므로 $\delta \le r/2 < r$이다.

$\lVert x - p \rVert < \delta$라 하자. 그러면 $x \in C(p, r) \subseteq U$이다. $t \in I_x$에서 $y(t) = \varphi_x(t) - p$라 하면, 평형점에서의 선형화의 (2)에 의해 $I_x$ 위에서 $y'(t) = Ay(t) + q(y(t))$이고, $\lVert y(0) \rVert = \lVert x - p \rVert < \delta$이다.

**1단계 (공에 머무는 동안의 어림).** $T \in I_x$, $0 \le T$이고 $0 \le t \le T$인 모든 $t$에서 $\lVert y(t) \rVert \le r$이라 하자. 그러면 $0 \le t \le T$인 모든 $t$에서
$$
\lVert y(t) \rVert \le C\exp(-\kappa t)\lVert y(0) \rVert \qquad (\ast)
$$
임을 보인다. $T = 0$이면 $\exp(0) = 1 \le C$이므로 자명하다. $0 < T$라 하자. $[0, T] \subseteq I_x$이고, $y$와 $q$가 연속이므로 $s \in [0, T]$에서의 값이 $q(y(s))$인 곡선은 연속이다. $y$를 $[0, T]$로 제한한 곡선은 이 곡선을 $g$로 둔 방정식 $x' = Ax + g(t)$의 해이고 $0$에서의 값이 $y(0)$이다. [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (5)에 의해 $0 \le t \le T$이면
$$
\begin{aligned}
&y(t) = \exp(tA)y(0) \\
&\quad + \int_0^t \exp((t - s)A)\,q(y(s))\,ds
\end{aligned}
$$
이다. 피적분 곡선은 연속이고([[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)에 의해 연속인 $E_A$에 $s$에서의 값이 $t - s$인 연속함수를 합성한 것과 $q(y(s))$의 곱이므로 [[matrix-valued-functions|행렬값 함수]]의 (2)를 쓴다), $0 \le s \le t$에서 그 노름은
$$
\begin{aligned}
&C\exp(-2\kappa(t - s))\lVert q(y(s)) \rVert \\
&\quad \le \kappa\exp(-2\kappa(t - s))\lVert y(s) \rVert
\end{aligned}
$$
이하이다. 따라서 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 (7)과 [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)에 의해
$$
\begin{aligned}
&\lVert y(t) \rVert \le C\exp(-2\kappa t)\lVert y(0) \rVert \\
&\quad + \int_0^t \kappa\exp(-2\kappa(t - s))\lVert y(s) \rVert\,ds
\end{aligned}
$$
이다. $\psi(t) = \exp(2\kappa t)\lVert y(t) \rVert$라 하고 양쪽에 $\exp(2\kappa t)$를 곱하면, $\exp(2\kappa t)\exp(-2\kappa(t - s)) = \exp(2\kappa s)$이므로
$$
\psi(t) \le C\lVert y(0) \rVert + \int_0^t \kappa\psi(s)\,ds
$$
이다. $\psi$는 $[0, T]$ 위의 연속함수이다. [[gronwall-inequality|그론월 부등식]]의 (1)을 상수함수 $\alpha = C\lVert y(0) \rVert$, $\beta = \kappa$에 쓰면 $\psi(t) \le C\lVert y(0) \rVert\exp(\kappa t)$이고, 양쪽에 $\exp(-2\kappa t)$를 곱하면 $(\ast)$이다.

**2단계 (공을 벗어나지 않는다).** $0 \le t$인 모든 $t \in I_x$에서 $\lVert y(t) \rVert \le r$임을 보인다. 그렇지 않다고 하자. 그러면 $0 \le t_1$이고 $\lVert y(t_1) \rVert > r$인 $t_1 \in I_x$가 있다. 집합
$$
E = \{t \in [0, t_1] : \lVert y(t) \rVert \ge r\}
$$
은 $t_1$을 품고 $0$이 그 하계이므로([[upper-bound-and-supremum|상계와 상한]]. $\lVert y(0) \rVert < r$이므로 $0 < t_1$이다) [[infimum-exists|하한의 존재]]에 의해 하한 $T$가 있고 $0 \le T \le t_1$이다.

먼저 $\lVert y(T) \rVert \ge r$이다. $\lVert y(T) \rVert < r$이라면 $\lVert y \rVert$가 $T$에서 연속이므로 양수 $\varepsilon$이 있어 $|t - T| < \varepsilon$인 모든 $t \in [0, t_1]$에서 $\lVert y(t) \rVert < r$이고, 그러면 $T \le t < T + \varepsilon$인 $t$는 $E$에 들지 않아 $T + \varepsilon$이 $E$의 하계가 된다. 이것은 $T$가 가장 큰 하계라는 것에 어긋난다.

$\lVert y(0) \rVert < \delta < r$이므로 $T \ne 0$, 곧 $0 < T$이다. $0 \le t < T$이면 $t \notin E$이므로 $\lVert y(t) \rVert < r$이고, $T$에서의 연속에 의해 $\lVert y(T) \rVert \le r$이다($\lVert y(T) \rVert > r$이라면 $T$ 가까이의 $t < T$에서도 $\lVert y(t) \rVert > r$이다). 따라서 $[0, T]$ 위에서 $\lVert y(t) \rVert \le r$이고 1단계에 의해
$$
\begin{aligned}
\lVert y(T) \rVert &\le C\exp(-\kappa T)\lVert y(0) \rVert \\
&\le C\delta = r/2 < r
\end{aligned}
$$
이다. 이것은 $\lVert y(T) \rVert \ge r$에 어긋난다.

**(2)의 증명.** 2단계에 의해 $0 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in C(p, r)$이다. $C(p, r)$는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이고 $U$에 들므로, [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (i)을 $t_1 = 0$에 쓰면 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다. 이제 $0 \le t$인 $t$마다 $T = t$로 1단계를 쓰면 $(\ast)$에 의해 (2)의 부등식이 성립한다.

**(1)의 증명.** (2)의 $\delta$, $C$, $\kappa$를 쓴다. $\varepsilon$이 양수이면 $\delta' = \min\{\delta, \varepsilon/(2C)\}$라 하자. $\lVert x - p \rVert < \delta'$이면 $0 \le t$인 모든 $t$가 $I_x$에 들고 $\exp(-\kappa t) \le 1$이므로 $\lVert \varphi_x(t) - p \rVert \le C\delta' < \varepsilon$이다. 곧 $p$는 안정이다.

$\lVert x - p \rVert < \delta$라 하자. $I_x$는 위로 유계가 아니다. $\varepsilon$이 양수이고 $K = C\delta/(\kappa\varepsilon)$이라 하면, $K < t$인 모든 $t$에서 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $\exp(\kappa t) \ge 1 + \kappa t > C\delta/\varepsilon$이므로
$$
\lVert \varphi_x(t) - p \rVert \le C\delta\exp(-\kappa t) < \varepsilon
$$
이다. 따라서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴하고, $p$는 점근 안정이다.

**(3)의 증명.** 평형점에서의 선형화의 (3)에 의해 $f_g$는 $ce_1$에서 전미분가능하고 $A = [Df_g(ce_1)]$은 $(1, 1)$ 성분이 $g'(c)$인 $1 \times 1$ 행렬이다. 특성다항식의 복소수 근의 (2), (3)에 의해 그 복소수 근은 하나뿐이고 $\iota(\operatorname{tr} A) = \iota(g'(c))$와 같으므로 실수부가 $g'(c) < 0$이다. (1)에 의해 $ce_1$은 $x' = f_g(x)$의 점근 안정인 평형점이고, 이것이 $c$가 $y' = g(y)$의 점근 안정인 평형점이라는 말의 뜻이다(평형점과 점근 안정의 (4)의 (iii)).
:::

## 예시와 반례

:::example[비선형 항이 섞인 감쇠 방정식]
$n = 2$이고 $f(x) = (x_2,\ -x_1 - x_2 + x_1^2)$라 합시다. $f$는 연속미분가능하고 $0$은 평형점입니다. $A = [Df(0)]$의 성분은 차례로 $0$, $1$, $-1$, $-1$이고, $\operatorname{tr} A = -1$, $\det A = 1$이므로 [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]에 의해 특성다항식은 $t^2 + t + 1$입니다. 두 복소수 근의 실수부는 모두 $-1/2$이므로 (1)에 의해 $0$은 점근 안정입니다. 이 방정식에는 $(1, 0)$이라는 다른 평형점도 있습니다. 거기에서 출발한 해는 $0$으로 가지 않으므로, (2)의 $\delta$는 $1$보다 클 수 없습니다. 판정은 $p$ 가까이의 이야기이고, 얼마나 가까워야 하는지는 말해 주지 않습니다.
:::

:::example[한 변수 로지스틱 방정식]
$g(y) = y(2 - y)$이면 $g'(2) = -2 < 0$이므로 (3)에 의해 $2$는 $y' = g(y)$의 점근 안정인 평형점입니다. [[stability-examples|안정성의 예]]의 (1)이 $g$의 부호로 얻은 것과 같은 결론입니다. (2)는 여기에 다가가는 빠르기를 더해 줍니다.
:::

:::counterexample[실수부가 0 인 근이 있는 두 방정식]
$y' = -y^3$과 $y' = y^3$은 $0$에서의 선형화가 모두 $y' = 0$이고 복소수 근은 $0$ 하나입니다. 앞의 방정식에서 $0$은 점근 안정이고 뒤의 방정식에서는 불안정입니다(안정성의 예의 (2)). 실수부가 음수라는 가정을 $0$ 이하로 늦추면 (1)은 거짓이 됩니다. 또 $y' = -y^3$에서처럼 이 가정이 깨져도 점근 안정일 수 있으므로, (1)의 역도 성립하지 않습니다.
:::

## 확인 질문

:::check[$y' = -y^3$의 평형점 $0$에서 (2)의 부등식이 성립하는 $\delta$, $C$, $\kappa$가 있는가?]
없습니다. [[flow-examples|흐름의 예]]의 (2)에 의해 $0 < y_0$에서 출발한 해의 $t \ge 0$에서의 값은 $y_0/\sqrt{1 + 2ty_0^2}$입니다. 이것이 $C\exp(-\kappa t)y_0$ 이하라면 $\exp(2\kappa t) \le C^2(1 + 2ty_0^2)$이 모든 $t \ge 0$에서 성립해야 합니다. 그런데 $\exp(2\kappa t) = \exp(\kappa t)^2 \ge (1 + \kappa t)^2$이고, $t$가 크면 이차식 $(1 + \kappa t)^2$은 일차식 $C^2(1 + 2ty_0^2)$보다 큽니다. 점근 안정이지만 지수함수로 다가가지는 않는 예입니다.
:::

:::check[1단계에서 $\eta$를 $\kappa/C$ 대신 $2\kappa/C$로 잡으면 무엇이 달라지는가?]
그론월 부등식이 $\psi(t) \le C\lVert y(0) \rVert\exp(2\kappa t)$를 주므로 $\lVert y(t) \rVert \le C\lVert y(0) \rVert$만 남습니다. 2단계는 그대로 되어 해가 공을 벗어나지 않는다는 것과 안정은 얻지만, $p$로 수렴한다는 결론은 이 어림에서 나오지 않습니다. 나머지를 $\exp(tA)$가 줄어드는 빠르기보다 확실히 작게 잡아야 줄어드는 몫이 남습니다.
:::
