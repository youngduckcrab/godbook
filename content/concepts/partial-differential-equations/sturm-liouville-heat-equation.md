---
title: 스투름–리우빌 전개로 푸는 열방정식
title_en: Solving a Heat Equation by a Sturm–Liouville Expansion
aliases: [0차항이 있는 열방정식, 스투름–리우빌 열방정식, 고유함수 전개로 푸는 열방정식, 첫째 고유함수의 부호, heat equation with a potential, heat equation with a zeroth-order term, positivity of the first eigenfunction]
kind: theorem
field: partial-differential-equations
msc: ["35K20", "35C10", "34B24"]
level: undergrad
summary: "자리마다 다른 비율로 열을 잃거나 얻는 막대의 방정식 ∂₂u = ∂₁∂₁u − qu 를 두 끝에서 0 인 조건으로 푼다. 처음 온도가 끝값 0 인 연속함수이면 해가 정확히 하나 있고, t > 0 에서 스투름–리우빌 문제의 고유함수에 exp(−λₙt) 를 곱한 급수이다. 오랜 시간 뒤의 모양은 첫째 고유함수가 정하고, 이것으로 첫째 고유함수가 구간의 안쪽에서 양수라는 것을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, euclidean-metric-on-rn, open-set-in-metric-space, continuous-map, extreme-value-theorem, interior-extremum, rolle-theorem, mean-value-theorem, partial-derivative, second-partial-derivatives, partial-differential-equation, termwise-partial-differentiation-of-series, maximum-principle-for-the-heat-equation, laws-of-exponential-function, comparison-test, weierstrass-m-test, sum-of-a-series, uniform-convergence-and-integral, uniform-limit-of-continuous-maps, normed-space-examples, weierstrass-approximation-theorem, green-function-of-a-dirichlet-problem, sturm-liouville-eigenfunction-expansion, heat-equation-on-an-interval, intermediate-value-theorem, laplacian-eigenvalues-on-a-square, poincare-inequality-on-a-square]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "5.1절 Sturm–Liouville problems, 5.1.1 소절 Boundary value problems, Theorem 5.1.1 (pp.273–275), 5.1.4 소절 Eigenfunction series, Theorem 5.1.4 (p.279)"
    checked: original
    note: "p.273–274 는 열방정식을 변수분리로 풀 때 처음 온도를 고유함수로 펼치고 고유함수마다 시각의 함수 T_n(t) 를 곱해 더한다는 것을 돌아보고, 더 일반적인 문제를 이 방법으로 다루려면 더 일반적인 고윳값 문제가 필요하다고 말한다. Theorem 5.1.1 은 고윳값이 +∞ 로 가는 순증가 수열이라는 것과, q 와 경계 조건의 계수가 0 이상이면 고윳값이 0 이상이라는 것이다. 이 항목은 q 의 부호를 가정하지 않는다. (3)은 고윳값 문제가 −y″ + qy = λy 이고 끝값이 0 인 경우에 그 일을 한 것이다. Theorem 5.1.4 는 조각마다 매끄러운 연속함수의 전개를 구간의 안쪽에서 말하고, 이 항목은 처음 온도의 전개가 수렴하는지를 묻지 않고 t > 0 의 급수가 t = 0 에서 처음 온도로 이어진다는 것을 보인다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 1, What does the spectrum tell us about linear ODEs?, Example 1.1 (pp.9–10), Example 1.4 (p.11)와 Laplacian 에 대한 같은 예 (p.13); Chapter 13, Reaction–diffusion PDEs, 식 (13.1), Stability of the zero steady state (pp.68–71); 첫째 고유함수의 부호 (p.77)"
    checked: original
    note: "Example 1.1 은 유한차원의 방정식 v′ = −Av 의 해를 고유벡터로 펼치고, 오랜 뒤에는 첫째 항이 남으며 다가가는 빠르기를 λ₂ − λ₁ 이 정한다고 적는다('spectral gap'). (6)은 같은 셈을 무한 급수에서 한 것이다. p.13 은 v_t = Δv 의 해를 같은 꼴의 급수로 적는다. 13장은 u_t = u_xx + f(u) 를 정상상태 둘레에서 선형화하고, 영함수가 불안정할 조건을 첫째 고윳값의 부호로 말한다. 반례 '첫째 고윳값이 음수인데 0 으로 가는 해'의 방정식은 f(u) = 2u 인 경우이다. Example 1.4 는 유한차원에서 자라는 고유벡터의 계수가 0 이 아니어야 해가 한없이 커진다고 괄호 안에 적는데, 이 반례가 그 계수가 0 인 경우이다. p.77 은 한쪽 끝의 조건이 다른 문제에서 첫째 고유함수가 구간에서 양수이고 양수인 고유함수는 그것뿐이라는 것을 쓴다. 확인 질문 '안쪽에서 0 이 되지 않는 고유함수를 하나 찾았다면 그 고윳값은 몇째인가?' 와 같은 생각이다."
  - ref: teschl-ode-dynamical-systems
    loc: "5.1 Introduction, Problem 5.4 (Heat equation) (p.145); 5.4 Regular Sturm–Liouville problems, Theorem 5.11 (p.160); 5.5 Oscillation theory, Theorem 5.17 (p.169)"
    checked: original
    note: "Theorem 5.17 은 n번째 고유함수가 구간의 안쪽에서 정확히 n개의 영점을 갖는다는 정리이다(번호는 0 부터). (7)의 두 문장이 여기에 들어 있다. 출처의 증명은 프뤼퍼 변수의 각을 쓰고, 이 항목은 열방정식의 비교 원리와 (6)을 쓴다. Theorem 5.11 은 고유함수 전개이다. Problem 5.4 는 [0, 1] 에서 0차항이 없는 열방정식을 풀고 오랜 뒤의 극한을 묻는다. 끝값은 0 이 아닌 두 상수여도 되며, 힌트는 일차식을 더해 끝값이 0 인 경우로 옮기라는 것이다."
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Separation of Variables 절, heat.tex:1264–1323"
    checked: original
    note: "사인 급수로 적은 해가 고전적 해라는 것을, 항마다 편미분한 급수가 t ≥ ε 에서 고르게 수렴한다는 것으로 보인다. (2)와 (3)의 증명은 사인 대신 일반의 고유함수로 같은 일을 하며, 그때 필요한 고유함수와 그 도함수의 크기를 (2)의 (i)에서 어림한다."
  - ref: dionne-partial-differential-equations
    loc: "Review of some Special Functions 장, Sturm-Liouville Problems 절, special_functions.tex:858–888"
    checked: original
    note: "정칙 스투름–리우빌 문제의 고윳값이 +∞ 로 가는 순증가 수열이고 고유공간이 일차원이며 고유함수가 L² 의 완비 직교계를 이룬다는 것을, 그린 함수를 핵으로 하는 적분 작용소에 힐베르트–슈미트 정리를 쓰는 길로 설명한다. 이 항목이 전개 항목의 (1), (2)에서 가져오는 사실이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$a < b$는 실수이고 $q : [a, b] \to \mathbb{R}$는 연속함수이다. [[green-function-of-a-dirichlet-problem|디리클레 경계값 문제의 그린 함수]]에서처럼 $\min q$는 $q$의 최솟값이고, 두 번 연속미분가능한 $h : [a, b] \to \mathbb{R}$에 대하여 $\mathsf{A}_q h = -h'' + qh$이며, $C_{\mathrm{Dir}} = C_{\mathrm{Dir}}([a, b], \mathbb{R})$은 두 번 연속미분가능하고 끝값이 $0$인 함수 $[a, b] \to \mathbb{R}$ 전체이다. 고윳값의 순증가 수열 $(\lambda_n)$과 고유함수 $e_n$은 $\mathbb{K} = \mathbb{R}$로 둔 [[sturm-liouville-eigenfunction-expansion|스투름–리우빌 문제의 고유함수 전개]]의 (1), (2)의 것이다. 곧 $e_n \in C_{\mathrm{Dir}}$이고 $-e_n'' + qe_n = \lambda_ne_n$, $\int_a^b e_n^2 = 1$, $e_n'(a) > 0$이다. $\lambda_n > \min q$이지만 $\lambda_n$이 $0$ 이하일 수도 있다.

$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 점을 $(x, t)$로 쓴다. 해의 뜻은 [[partial-differential-equation|편미분방정식과 고전적 해]]의 것이다. 이 항목에서
$$
\begin{aligned}
S &= [a, b] \times [0, \infty), \\
S^\circ &= (a, b) \times (0, \infty)
\end{aligned}
$$
로 쓰고, 끝값이 $0$인 연속함수 $[a, b] \to \mathbb{R}$ 전체의 집합을 $C_0$으로 쓴다. $C_{\mathrm{Dir}} \subseteq C_0$이다.

**문제.** $f \in C_0$이라 하자. 다음을 모두 만족하는 함수 $u : S \to \mathbb{R}$를 이 항목에서 **초깃값이 $f$인 해**라 한다.

- (가) $u$는 $S$에서 연속이다.
- (나) $S^\circ$의 모든 점에서 $\partial_1u$, $\partial_2u$, $\partial_1\partial_1u$가 있고 이들은 $S^\circ$에서 연속이며
  $$
  \begin{aligned}
  &\partial_2u(x, t) \\
  &\ = \partial_1\partial_1u(x, t) - q(x)\,u(x, t)
  \end{aligned}
  $$
  이다.
- (다) 모든 $t > 0$에서 $u(a, t) = u(b, t) = 0$이다.
- (라) 모든 $x \in [a, b]$에서 $u(x, 0) = f(x)$이다.

$q$의 부호에는 아무 가정도 두지 않는다. $f \in C_0$에 대하여 $c_n(f) = \int_a^b f\,e_n$으로 쓴다.

1. (크기, 유일성, 비교) $f, \tilde{f} \in C_0$이고 $u$, $\tilde{u}$가 각각 초깃값이 $f$, $\tilde{f}$인 해라 하자.
   - (i) 실수 $\eta$가 $[a, b]$에서 $|f - \tilde{f}| \le \eta$를 만족하면, $S$의 모든 점에서
     $$
     \begin{aligned}
     &|u(x, t) - \tilde{u}(x, t)| \\
     &\quad \le \eta\exp(-t\min q)
     \end{aligned}
     $$
     이다. 특히 초깃값이 $f$인 해는 많아야 하나이다.
   - (ii) $[a, b]$에서 $f \le \tilde{f}$이면 $S$에서 $u \le \tilde{u}$이다.
2. (고유함수의 크기) 자연수 $n$에 대하여 $\rho_n = \lambda_n - \min q + 1$로 두자. $\rho_n > 1$이다.
   - (i) 실수 $K$가 있어, 모든 자연수 $n$과 $x \in [a, b]$에서 $|e_n(x)|$는 $K\rho_n$ 이하이고 $|e_n'(x)|$와 $|e_n''(x)|$는 $K\rho_n^2$ 이하이다.
   - (ii) 모든 $\delta > 0$에서 $n$번째 항이 $\rho_n^3\exp(-\rho_n\delta)$인 급수는 수렴한다.
3. (해의 존재와 급수) $f \in C_0$이면 초깃값이 $f$인 해 $u$가 정확히 하나 있고, 모든 $x \in [a, b]$와 $t > 0$에서
   $$
   \begin{aligned}
   u(x, t) &= \sum_{n=1}^{\infty} c_n(f) \\
   &\qquad \cdot \exp(-\lambda_nt)\,e_n(x)
   \end{aligned}
   $$
   이다. 이 급수는 절대수렴하고, $S^\circ$에서 $\partial_1u$, $\partial_2u$, $\partial_1\partial_1u$는 항마다 편미분한 급수의 합이다.
4. ($t = 0$까지의 급수) $f \in C_{\mathrm{Dir}}$이면 (3)의 식은 $t = 0$에서도 성립하고, 모든 $T > 0$에서 그 급수의 부분합은 $[a, b] \times [0, T]$ 위에서 $u$로 고르게 수렴한다.

(5), (6)에서 $f \in C_0$이고 $u$는 초깃값이 $f$인 해이며 $c_n = c_n(f)$이다.

5. (제곱의 적분) 모든 $t \ge 0$과 자연수 $n$에서 $\int_a^b u(x, t)\,e_n(x)\,dx = c_n\exp(-\lambda_nt)$이고
   $$
   \begin{aligned}
   &\int_a^b u(x, t)^2\,dx \\
   &\quad = \sum_{n=1}^{\infty} c_n^2\exp(-2\lambda_nt) \\
   &\quad \le \exp(-2\lambda_1t)\int_a^b f^2
   \end{aligned}
   $$
   이다. $t > 0$일 때 부등식의 등호는 정확히 $f = c_1e_1$일 때 성립한다.
6. (오랜 시간 뒤) $a$, $b$, $q$만으로 정해지는 실수 $C$가 있어, 모든 $x \in [a, b]$와 $t \ge 1$에서
   $$
   \begin{aligned}
   &\bigl|\exp(\lambda_1t)\,u(x, t) - c_1e_1(x)\bigr| \\
   &\ \le C\max|f|\exp(-(\lambda_2 - \lambda_1)t)
   \end{aligned}
   $$
   이다. 따라서 $t$가 커질 때 $\exp(\lambda_1t)\,u(\cdot, t)$는 $[a, b]$에서 $c_1e_1$로 고르게 다가간다. $\lambda_1 > 0$이면 모든 해가 $0$으로 고르게 다가가고, $\lambda_1 = 0$이면 해가 $c_1e_1$로 고르게 다가가며, $\lambda_1 < 0$이고 $c_1 \ne 0$이면 $u$는 $S$에서 유계가 아니다.
7. (고유함수의 부호) $(a, b)$의 모든 점에서 $e_1 > 0$이다. $n \ge 2$이면 $e_n$은 $(a, b)$에서 양의 값과 음의 값을 모두 갖는다. 따라서 $f \in C_0$이 $f \ge 0$이고 영함수가 아니면 $c_1(f) > 0$이다.
8. ($q$에 상수를 더할 때) $d$가 실수이고 $u$가 $q$에 대한 초깃값이 $f$인 해이면, $(x, t)$에서의 값이 $\exp(-dt)\,u(x, t)$인 함수는 $q + d$에 대한 초깃값이 $f$인 해이다. $[a, b] = [0, \pi]$이고 $q = 0$이면 초깃값이 $f$인 해는 [[heat-equation-on-an-interval|구간 위의 열방정식]]의 $f$를 초깃값으로 하는 디리클레 문제의 해이다.
:::

:::english
Let $a < b$, let $q : [a, b] \to \mathbb{R}$ be continuous, and let $(\lambda_n)$ and $e_n$ be the eigenvalues and normalized eigenfunctions of the Sturm–Liouville problem $-h'' + qh = \lambda h$, $h(a) = h(b) = 0$, so that $\int_a^b e_n^2 = 1$ and $e_n'(a) > 0$. The $\lambda_n$ may be negative or $0$. Let $S = [a, b] \times [0, \infty)$ and $S^\circ = (a, b) \times (0, \infty)$, let $C_0$ be the set of continuous functions on $[a, b]$ with end values $0$, and let $C_{\mathrm{Dir}}$ be the set of twice continuously differentiable ones among them. For $f \in C_0$, a **solution with initial value $f$** is a continuous $u : S \to \mathbb{R}$ such that $\partial_1u$, $\partial_2u$, $\partial_1\partial_1u$ exist and are continuous on $S^\circ$, $\partial_2u = \partial_1\partial_1u - qu$ there, $u(a, t) = u(b, t) = 0$ for $t > 0$, and $u(x, 0) = f(x)$. No sign of $q$ is assumed. Put $c_n(f) = \int_a^b f\,e_n$.

1. (Size, uniqueness, comparison) Let $u$, $\tilde{u}$ be solutions with initial values $f$, $\tilde{f}$. (i) If $|f - \tilde{f}| \le \eta$, then $|u - \tilde{u}| \le \eta\exp(-t\min q)$ on $S$. In particular there is at most one solution with a given initial value. (ii) If $f \le \tilde{f}$, then $u \le \tilde{u}$.
2. (Size of the eigenfunctions) Put $\rho_n = \lambda_n - \min q + 1 > 1$. (i) There is a real $K$ with $|e_n| \le K\rho_n$, $|e_n'| \le K\rho_n^2$ and $|e_n''| \le K\rho_n^2$ on $[a, b]$ for all $n$. (ii) For every $\delta > 0$ the series with terms $\rho_n^3\exp(-\rho_n\delta)$ converges.
3. (Existence and series) For $f \in C_0$ there is exactly one solution $u$ with initial value $f$, and $u(x, t) = \sum_{n=1}^{\infty} c_n(f)\exp(-\lambda_nt)\,e_n(x)$ for $x \in [a, b]$ and $t > 0$. The series converges absolutely, and on $S^\circ$ the derivatives $\partial_1u$, $\partial_2u$, $\partial_1\partial_1u$ are the sums of the termwise differentiated series.
4. (The series up to $t = 0$) If $f \in C_{\mathrm{Dir}}$, the formula in (3) also holds for $t = 0$, and for every $T > 0$ the partial sums converge to $u$ uniformly on $[a, b] \times [0, T]$.
5. (Integral of the square) With $c_n = c_n(f)$ we have $\int_a^b u(x, t)\,e_n(x)\,dx = c_n\exp(-\lambda_nt)$ and $\int_a^b u(x, t)^2\,dx = \sum_{n=1}^{\infty} c_n^2\exp(-2\lambda_nt) \le \exp(-2\lambda_1t)\int_a^b f^2$ for all $t \ge 0$. For $t > 0$ equality in the inequality holds exactly when $f = c_1e_1$.
6. (Large time) There is a real $C$ depending only on $a$, $b$, $q$ with $|\exp(\lambda_1t)\,u(x, t) - c_1e_1(x)| \le C\max|f|\exp(-(\lambda_2 - \lambda_1)t)$ for all $x$ and $t \ge 1$. Hence, as $t$ grows, all solutions tend to $0$ uniformly if $\lambda_1 > 0$, the solution tends to $c_1e_1$ uniformly if $\lambda_1 = 0$, and $u$ is unbounded on $S$ if $\lambda_1 < 0$ and $c_1 \ne 0$.
7. (Signs of the eigenfunctions) $e_1 > 0$ on $(a, b)$. If $n \ge 2$, then $e_n$ takes both positive and negative values on $(a, b)$. Hence $c_1(f) > 0$ for every $f \in C_0$ with $f \ge 0$ that is not the zero function.
8. (Adding a constant to $q$) If $u$ is the solution for $q$ with initial value $f$ and $d$ is real, then $\exp(-dt)\,u(x, t)$ is the solution for $q + d$ with initial value $f$. If $[a, b] = [0, \pi]$ and $q = 0$, the solution is the solution of the Dirichlet problem for the heat equation.
:::

## 직관

옆면까지 완전히 단열하지 않은 막대를 생각합니다. 둘레의 온도를 $0$으로 두면 막대는 자리 $x$에서 제 온도에 비례하는 만큼 열을 잃고, 그 비율이 $q(x)$입니다. $q(x)$가 음수인 곳에서는 온도에 비례해 열이 생깁니다. 그래서 열방정식에 $-qu$라는 항이 붙습니다.

변수를 나누어 $\exp(-\lambda t)\,h(x)$ 꼴의 해를 찾으면 $-h'' + qh = \lambda h$가 나옵니다. $q = 0$일 때의 사인 자리에 스투름–리우빌 문제의 고유함수가 들어온 것입니다. 처음 온도를 고유함수로 펼치고 항마다 $\exp(-\lambda_nt)$를 곱한다는 방법은 그대로입니다. 달라지는 것은 두 가지입니다.

- 사인은 크기도 도함수의 크기도 바로 보이지만 $e_n$의 식은 모릅니다. (2)는 고윳값의 크기만으로 이것들을 어림합니다. $\lambda_n$이 커질수록 $\exp(-\lambda_nt)$가 훨씬 빨리 작아지므로 거친 어림으로 충분합니다.
- $\lambda_1$이 $0$이거나 음수일 수 있습니다. 두 끝에서 빠져나가는 열보다 안에서 생기는 열이 많으면 온도가 한없이 올라갑니다.

$t = 0$에서는 조심해야 합니다. $f$가 연속이기만 할 때 $f$의 전개가 점마다 $f$로 수렴한다는 것을 우리는 증명하지 않았습니다. 그래서 $t > 0$의 급수에 $t = 0$을 넣어 볼 수 없습니다. 대신 $f$를 두 번 연속미분가능한 함수로 조금 바꿉니다. 바꾼 함수에서는 $t = 0$까지 급수가 고르게 수렴하고, 최대 원리에서 나온 (1)이 바꾼 만큼만 답이 달라진다고 말해 줍니다.

(7)은 방정식을 거꾸로 쓴 것입니다. 처음 온도가 어디서도 음수가 아니면 나중에도 그렇습니다. 오래 기다리면 온도의 모양이 $e_1$에 가까워지므로 $e_1$도 음수가 될 수 없습니다.

## 증명

:::idea
$\exp(t\min q)$를 곱하면 $0$차항의 계수가 $q - \min q \ge 0$이 되어 0차항이 있는 최대 원리를 쓸 수 있습니다. $t > 0$에서는 고유함수의 크기를 어림해 급수를 항마다 미분하고, $t = 0$에서의 연속은 먼저 $C_{\mathrm{Dir}}$에서 보인 다음 바이어슈트라스 근사 정리와 (1)로 $C_0$까지 넓힙니다.
:::

:::hint
$\mu = \min q - 1$로 두면 전개 항목의 (3)의 (ii)가 $e_n(x)^2/\rho_n^2$의 급수와 $1/\rho_n^2$의 급수를 함께 줍니다. $e_n''$은 방정식에서, $e_n'$은 롤의 정리에서 어림하세요.
:::

:::hint
$f \in C_0$에 가까운 다항함수에서 끝값이 같은 일차함수를 빼면 $C_{\mathrm{Dir}}$의 원소입니다.
:::

:::hint
(7)은 $f = \max\{e_1, 0\}$으로 시작하는 해에 (1)의 (ii)와 (6)을 쓰세요.
:::

:::proof
$m = \min q$로 쓴다. $f \in C_0$이면 전개 항목의 (5)의 (i)에 의해 $c_n(f)^2 \le \int_a^b f^2$이므로
$$
|c_n(f)| \le \sqrt{b - a}\,\max|f|
$$
이다. 이것을 (A)라 부른다. 그리고 $c_n$은 적분이므로 $c_n(\alpha f + \beta g) = \alpha c_n(f) + \beta c_n(g)$이다.

**1의 증명.** $T > 0$이라 하고 $[a, b] \times [0, T]$에서 $w(x, t) = \exp(mt)\bigl(u(x, t) - \tilde{u}(x, t)\bigr)$로 두자. $w$는 연속이고, $a < x < b$, $0 < t < T$에서 $\partial_1w$, $\partial_2w$, $\partial_1\partial_1w$가 있으며
$$
\begin{aligned}
\partial_2w &= mw + \exp(mt)\,\partial_2(u - \tilde{u}) \\
&= mw + \partial_1\partial_1w - qw
\end{aligned}
$$
이다([[partial-derivative|편도함수와 방향 미분계수]]의 (2), (5), [[second-partial-derivatives|이계 편도함수]]의 (3)). $\kappa(x, t) = q(x) - m$으로 두면 $\kappa \ge 0$이고 $\partial_2w - \partial_1\partial_1w + \kappa w = 0$이다. 포물 경계에서는 $t = 0$일 때 $w = f - \tilde{f}$이고 $x = a$나 $x = b$일 때 $w = 0$이다.

(i) $\eta \ge 0$이므로 포물 경계에서 $|w| \le \eta$이다. [[maximum-principle-for-the-heat-equation|열방정식의 최대 원리]]의 (6)의 (ii)에 의해 $[a, b] \times [0, T]$에서 $|w| \le \eta$이고, 양변에 $\exp(-mt)$를 곱하면 부등식이 나온다. $T$는 아무 양수이다. $f = \tilde{f}$이면 $\eta = 0$으로 둘 수 있으므로 $u = \tilde{u}$이다.

(ii) $f \le \tilde{f}$이면 포물 경계에서 $w \le 0$이다. 같은 항목의 (6)의 (i)을 거기서의 $m$을 $0$으로 두고 쓰면 $w \le 0$이다.

**2의 증명.** $\mu = m - 1$로 두면 $\mu \le \min q$이고 $\lambda_n - \mu = \rho_n$이다. $\lambda_n > m$이므로 $\rho_n > 1$이다. 전개 항목의 (3)의 (ii)에 의해 $[a, b]$ 위의 연속함수 $v_\mu$가 있어 $e_n(x)^2/\rho_n^2$의 급수의 합은 $v_\mu(x)$이고, $1/\rho_n^2$의 급수는 수렴한다.

(i) $V = \sqrt{\max v_\mu}$로 두자. 항이 $0$ 이상인 급수에서 항 하나는 합 이하이므로 $|e_n(x)| \le V\rho_n$이다. $W = \max q - m + 1$로 두면 $W \ge 1$이고 $0 < q(x) - \mu \le W$이다. $q(x) - \lambda_n = (q(x) - \mu) - \rho_n$은 $0$ 이상인 두 수의 차이므로 그 절댓값은 $W$와 $\rho_n$ 가운데 큰 것 이하이고, 따라서 $W\rho_n$ 이하이다. $e_n'' = (q - \lambda_n)e_n$이므로
$$
|e_n''(x)| \le W\rho_n \cdot V\rho_n = VW\rho_n^2
$$
이다. $e_n(a) = e_n(b) = 0$이므로 [[rolle-theorem|롤의 정리]]에 의해 $e_n'(\xi) = 0$인 $\xi \in (a, b)$가 있고, $e_n'$에 [[mean-value-theorem|평균값 정리]]를 쓰면 $|e_n'(x)| \le (b - a)\,VW\rho_n^2$이다. $K = VW\max\{1, b - a\}$로 둔다.

(ii) $y \ge 0$이면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3), (4)에 의해 $\exp(y) = \exp(y/5)^5 \ge (y/5)^5$이다. $y = \rho_n\delta$로 두면
$$
\rho_n^3\exp(-\rho_n\delta) \le \Bigl(\frac{5}{\delta}\Bigr)^5\frac{1}{\rho_n^2}
$$
이다. $1/\rho_n^2$의 급수가 수렴하므로 [[comparison-test|비교 판정법]]의 (2)에 의해 왼쪽의 급수도 수렴한다.

**급수로 만든 함수.** $f \in C_0$이라 하고 $x \in [a, b]$, $t \ge 0$에서
$$
g_n(x, t) = c_n(f)\exp(-\lambda_nt)\,e_n(x)
$$
로 두자. $0 < \delta < T$이고 $\delta < t < T$이면 $\exp(-\lambda_nt) = \exp(-\mu t)\exp(-\rho_nt)$이므로
$$
\exp(-\lambda_nt) \le \exp(|\mu|T)\exp(-\rho_n\delta)
$$
이다. $|\lambda_n| = |\rho_n + \mu| \le (1 + |\mu|)\rho_n$이고 $\rho_n > 1$이므로, (A)와 (2)의 (i)에 의해 $B = (1 + |\mu|)\,K\sqrt{b - a}\,\max|f|\exp(|\mu|T)$에 대하여 $x \in [a, b]$, $\delta < t < T$에서 $|g_n(x, t)|$와, $x \in (a, b)$, $\delta < t < T$에서
$$
\begin{aligned}
\partial_1g_n &= c_n(f)\exp(-\lambda_nt)\,e_n'(x), \\
\partial_1\partial_1g_n &= c_n(f)\exp(-\lambda_nt)\,e_n''(x), \\
\partial_2g_n &= -\lambda_n\,g_n(x, t)
\end{aligned}
$$
의 절댓값은 모두 $B\rho_n^3\exp(-\rho_n\delta)$ 이하이다. (2)의 (ii)에 의해 이 수들의 급수는 수렴한다. $\delta$와 $T$를 바꾸면 $\delta < t < T$인 부분들이 $[a, b] \times (0, \infty)$와 $S^\circ$를 덮으므로, [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]의 (1)에 의해 $(g_n)$은 $[a, b] \times (0, \infty)$에서, 네 함수열은 $S^\circ$에서 국소적으로 지배된다. 같은 항목의 (2)에 의해 $(g_n)$의 급수는 $t > 0$에서 절대수렴하고 그 합
$$
z_f(x, t) = \sum_{n=1}^{\infty} g_n(x, t)
$$
는 $[a, b] \times (0, \infty)$에서 연속이다. $L v = \partial_2v - \partial_1\partial_1v + qv$는 $S^\circ$ 위의 선형 미분 연산자이고 그 목록은 $\{\emptyset, (1), (2), (1, 1)\}$이다. $S^\circ$에서
$$
\begin{aligned}
Lg_n &= c_n(f)\exp(-\lambda_nt) \\
&\quad \cdot \bigl(-\lambda_ne_n - e_n'' + qe_n\bigr) = 0
\end{aligned}
$$
이므로 같은 항목의 (4)에 의해 $z_f$는 $S^\circ$에서 (나)를 만족하고 세 편도함수는 항마다 편미분한 급수의 합이다. $e_n(a) = e_n(b) = 0$이므로 $z_f$는 (다)를 만족한다. 또 $z_f$는 $f$에 대하여 선형이다.

$z_f$를 $t = 0$에서 $z_f(x, 0) = f(x)$로 두어 $S$ 위의 함수로 넓힌다. 이 함수가 $S$에서 연속이면 $z_f$는 초깃값이 $f$인 해이다.

**4의 증명.** $f \in C_{\mathrm{Dir}}$이고 $T > 0$이라 하자. $\lambda_n > \mu$이므로 $0 \le t \le T$에서 $\exp(-\lambda_nt) \le \exp(|\mu|T)$이고 $|g_n(x, t)| \le \exp(|\mu|T)\,|c_n(f)e_n(x)|$이다. 전개 항목의 (4)의 (ii)에 의해 $t = 0$에서도 $(g_n(x, 0))$의 급수는 절대수렴하고 합은 $f(x)$이다. 따라서 $z_f$는 $t = 0$에서도 급수의 합이다. 그 (4)의 (iii)에 의해 $[a, b] \times [0, T]$의 모든 점과 $0$ 이상인 정수 $N$에서
$$
\begin{aligned}
&\Bigl|z_f(x, t) - \sum_{n=1}^{N} g_n(x, t)\Bigr| \\
&\ \le \exp(|\mu|T)\sum_{n=N+1}^{\infty} |c_n(f)e_n(x)| \\
&\ \le \exp(|\mu|T)\,V \\
&\quad \cdot \Bigl(\sum_{n=N+1}^{\infty} \rho_n^2c_n(f)^2\Bigr)^{1/2}
\end{aligned}
$$
이다. 마지막 줄은 $x$와 $t$에 따르지 않고, 전개 항목의 (4)의 (i)과 (5)의 (i)에 의해 $\lambda_n^2c_n(f)^2$과 $c_n(f)^2$의 급수가 수렴하므로 $\rho_n^2c_n(f)^2 \le 2\lambda_n^2c_n(f)^2 + 2\mu^2c_n(f)^2$의 급수도 수렴하여, $N$이 커지면 $0$으로 간다. 곧 부분합은 $[a, b] \times [0, T]$에서 $z_f$로 고르게 수렴한다. 부분합은 연속이므로 [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한]]의 (2)에 의해 $z_f$는 $[a, b] \times [0, T]$에서 연속이다. $S$의 모든 점은 $T$를 크게 잡으면 $S$에서 열린 집합 $[a, b] \times [0, T)$에 들므로 $z_f$는 $S$에서 연속이다. 그러므로 $z_f$는 초깃값이 $f$인 해이고, (1)의 (i)에 의해 하나뿐인 해 $u$이다.

**3의 증명.** 유일성은 (1)의 (i)이다. $z_f$가 $S$에서 연속임을 보이면 된다. $f \in C_0$이라 하자.

*준비.* 모든 $\varepsilon > 0$에 대하여 $[a, b]$에서 $|f - h| \le 2\varepsilon$인 $h \in C_{\mathrm{Dir}}$이 있다. [[weierstrass-approximation-theorem|바이어슈트라스 근사 정리]]의 (1)에 의해 $[a, b]$에서 $|f - p| < \varepsilon$인 다항함수 $p$가 있다. $\ell$을 $\ell(a) = p(a)$, $\ell(b) = p(b)$인 일차 이하의 다항함수라 하자. $f(a) = f(b) = 0$이므로 $|p(a)|$와 $|p(b)|$는 $\varepsilon$보다 작고, $[a, b]$에서 $\ell$의 값은 $p(a)$와 $p(b)$ 사이에 있으므로 $|\ell| \le \varepsilon$이다. $h = p - \ell$로 두면 된다.

*$t > 0$에서의 크기.* 모든 $f \in C_0$, $x \in [a, b]$, $t > 0$에서
$$
|z_f(x, t)| \le \exp(-mt)\max|f|
$$
이다. $x$와 $t$를 고정하자. 급수의 항별 편미분을 쓸 때의 어림에 의해 $\exp(-\lambda_nt)\,|e_n(x)|$의 급수는 수렴한다. 그 합을 $\sigma$라 하자. $\varepsilon > 0$에 대하여 준비의 $h$를 하나 잡으면, $z_f - z_h = z_{f-h}$이고 (A)에 의해 $|z_{f-h}(x, t)| \le 2\varepsilon\sqrt{b - a}\,\sigma$이다. $z_h$는 (4)에 의해 초깃값이 $h$인 해이고 영함수는 초깃값이 $0$인 해이므로 (1)의 (i)에 의해 $|z_h(x, t)| \le \exp(-mt)(\max|f| + 2\varepsilon)$이다. 두 부등식을 더하면
$$
\begin{aligned}
&|z_f(x, t)| \\
&\ \le \exp(-mt)(\max|f| + 2\varepsilon) \\
&\quad + 2\varepsilon\sqrt{b - a}\,\sigma
\end{aligned}
$$
이다. $\sigma$는 $\varepsilon$에 따르지 않고 $\varepsilon$은 아무 양수이므로 주장이 나온다.

*$S$에서의 연속.* $T > 0$이라 하자. $\varepsilon > 0$에 대하여 준비의 $h$를 잡으면 $f - h \in C_0$이고 $z_f - z_h = z_{f-h}$이다. 앞의 크기와 $z_{f-h}(x, 0) = f(x) - h(x)$에 의해 $[a, b] \times [0, T]$의 모든 점에서
$$
|z_f(x, t) - z_h(x, t)| \le 2\varepsilon\exp(|m|T)
$$
이다. $z_h$는 (4)에 의해 연속이다. $\varepsilon$은 아무 양수이므로 연속 사상의 고른 극한의 (7)에 의해 $z_f$는 $[a, b] \times [0, T]$에서 연속이고, (4)의 증명에서처럼 $S$에서 연속이다.

**5의 증명.** $t = 0$이면 첫 등식은 $c_n$의 정의이다. $t > 0$이라 하자. 급수로 만든 함수에서의 어림에 의해 $(g_j(\cdot, t))_j$는 $x$에 따르지 않고 급수가 수렴하는 수들로 눌리므로, [[weierstrass-m-test|바이어슈트라스 M 판정법]]의 (2)에 의해 그 부분합은 $[a, b]$에서 $u(\cdot, t)$로 고르게 수렴한다. 유계인 $e_n$을 곱해도 그렇다. [[uniform-convergence-and-integral|고른 수렴과 적분]]의 (2)와 $\{e_j\}$가 정규직교 집합이라는 것(전개 항목의 (2))에 의해 $\int_a^b u(x, t)\,e_n(x)\,dx = c_n\exp(-\lambda_nt)$이다. $u(\cdot, t) \in C_0$에 전개 항목의 (5)의 (i)을 쓰면 제곱의 적분의 식이 나온다. $\lambda_n \ge \lambda_1$이므로
$$
\begin{aligned}
&\exp(-2\lambda_1t)\int_a^b f^2 - \int_a^b u(x, t)^2\,dx \\
&\ = \sum_{n=1}^{\infty} c_n^2 \\
&\quad \cdot \bigl(\exp(-2\lambda_1t) - \exp(-2\lambda_nt)\bigr)
\end{aligned}
$$
의 항은 모두 $0$ 이상이다. $t > 0$이면 $n \ge 2$에서 괄호 안이 양수이므로, 등호는 정확히 $n \ge 2$인 모든 $c_n$이 $0$일 때 성립한다. 이때 $f - c_1e_1$의 계수가 모두 $0$이므로 전개 항목의 (5)의 (i)에 의해 $f = c_1e_1$이다. 거꾸로 $f = c_1e_1$이면 $n \ge 2$에서 $c_n = 0$이다.

**6의 증명.** $t \ge 1$이고 $n \ge 2$이면
$$
\begin{aligned}
&(\lambda_n - \lambda_1)t \\
&\ = (\lambda_n - \lambda_1)(t - 1) + (\lambda_n - \lambda_1) \\
&\ \ge (\lambda_2 - \lambda_1)(t - 1) + (\lambda_n - \lambda_1)
\end{aligned}
$$
이다. $\lambda_n - \lambda_1 = \rho_n - \rho_1$이므로 (3), (A), (2)의 (i)에 의해
$$
\begin{aligned}
&\bigl|\exp(\lambda_1t)\,u(x, t) - c_1e_1(x)\bigr| \\
&\ \le \sum_{n=2}^{\infty} |c_n|\exp(-(\lambda_n - \lambda_1)t)\,|e_n(x)| \\
&\ \le \exp(-(\lambda_2 - \lambda_1)(t - 1)) \\
&\quad \cdot \sqrt{b - a}\,\max|f| \\
&\quad \cdot K\exp(\rho_1)\sum_{n=2}^{\infty} \rho_n\exp(-\rho_n)
\end{aligned}
$$
이다. $\rho_n \le \rho_n^3$이므로 마지막 급수는 (2)의 (ii)에 의해 수렴한다. $C = \exp(\lambda_2 - \lambda_1)\sqrt{b - a}\,K\exp(\rho_1)\sum_{n=2}^{\infty} \rho_n\exp(-\rho_n)$으로 두면 부등식이 나온다. $\lambda_2 > \lambda_1$이므로 오른쪽은 $t$가 커지면 $0$으로 간다. $u(x, t) = \exp(-\lambda_1t) \cdot \exp(\lambda_1t)\,u(x, t)$이고 둘째 인수는 $t \ge 1$에서 유계이므로, $\lambda_1 > 0$이면 $u(\cdot, t)$가 $0$으로 고르게 다가가고, $\lambda_1 = 0$이면 $c_1e_1$로 고르게 다가간다. $\lambda_1 < 0$이고 $c_1 \ne 0$이면 $e_1(x) \ne 0$인 $x$에서 $\exp(\lambda_1t)\,u(x, t)$는 $0$이 아닌 $c_1e_1(x)$로 가고 $\exp(-\lambda_1t)$는 한없이 커지므로 $|u(x, t)|$는 한없이 커진다.

**7의 증명.** $f(x) = \max\{e_1(x), 0\}$으로 두면 $f \in C_0$이고 $f \ge 0$이며 $f\,e_1 = f^2$이다. $e_1(a) = 0$이고 $e_1'(a) > 0$이므로 $a$에 가까운 $x > a$에서 $e_1(x) > 0$이고, 따라서 $c_1(f) = \int_a^b f^2 > 0$이다([[normed-space-examples|노름공간의 예]]의 (1)의 (ii)). 초깃값이 $f$인 해를 $u$라 하면 영함수가 초깃값이 $0$인 해이므로 (1)의 (ii)에 의해 $u \ge 0$이다. (6)에 의해 $\exp(\lambda_1t)\,u(x, t)$는 $c_1(f)\,e_1(x)$로 가므로 모든 $x$에서 $e_1(x) \ge 0$이다.

$c \in (a, b)$이고 $e_1(c) = 0$이라 하자. $e_1$은 $c$에서 최솟값을 가지므로 [[interior-extremum|극값에서 미분계수는 0 이다]]의 (3)에 의해 $e_1'(c) = 0$이다. $\mathsf{A}_{q - \lambda_1}e_1 = 0$이므로 디리클레 경계값 문제의 그린 함수의 (4)의 (i)에 의해 $e_1 = 0$이다. 이것은 $\int_a^b e_1^2 = 1$과 어긋난다. 그러므로 $(a, b)$에서 $e_1 > 0$이다.

$f \in C_0$이 $f \ge 0$이고 영함수가 아니면 $f\,e_1$은 $0$ 이상인 연속함수이고 $f(x) > 0$인 $x \in (a, b)$에서 양수이므로 $c_1(f) = \int_a^b f\,e_1 > 0$이다(노름공간의 예의 (1)의 (i)). $n \ge 2$라 하자. $\int_a^b e_ne_1 = 0$이고 $e_n$은 영함수가 아니므로, 방금 보인 것에 의해 $e_n \ge 0$일 수도 $-e_n \ge 0$일 수도 없다. 따라서 $e_n$은 양의 값과 음의 값을 모두 갖고, 끝값은 $0$이므로 그 값은 $(a, b)$에서 나온다.

**8의 증명.** $v(x, t) = \exp(-dt)\,u(x, t)$는 $S$에서 연속이고 $S^\circ$에서 (나)의 편도함수를 연속으로 가지며 $\partial_2v = -dv + \exp(-dt)\,\partial_2u = \partial_1\partial_1v - (q + d)v$이다. 끝값은 $0$이고 $v(x, 0) = f(x)$이다. $q = 0$이면 (가)–(라)는 구간 위의 열방정식의 디리클레 문제의 네 조건과 같은 말이다. 두 문제의 해는 각각 하나뿐이다.
:::

## 예시와 반례

:::example[상수 q 와 세 가지 오랜 뒤의 모습]
$[a, b] = [0, \pi]$이고 $q$가 값이 $\gamma$인 상수함수이면 $\lambda_n = n^2 + \gamma$이고 $e_n(x) = \sqrt{2/\pi}\sin(nx)$입니다. 처음 온도를 $f(x) = \sin x + \sin(3x)$로 두면
$$
\begin{aligned}
u(x, t) &= \exp(-(1 + \gamma)t)\sin x \\
&\quad + \exp(-(9 + \gamma)t)\sin(3x)
\end{aligned}
$$
입니다.

- $\gamma = 0$이면 $\lambda_1 = 1$이고 온도는 $0$으로 갑니다.
- $\gamma = -1$이면 $\lambda_1 = 0$이고 온도는 $\sin x$로 갑니다. 생기는 열과 두 끝으로 나가는 열이 비깁니다.
- $\gamma = -5$이면 $\lambda_1 = -4$이고 첫째 항이 $\exp(4t)\sin x$이므로 가운데의 온도가 한없이 올라갑니다. 둘째 항 $\exp(-4t)\sin(3x)$는 $0$으로 갑니다.
:::

:::example[열을 잃는 막대에서 두 어림의 비교]
$[0, \pi]$에서 $q \ge 1$이라 합시다. (1)의 (i)은 $|u(x, t)| \le \exp(-t)\max|f|$라고 말합니다. $h \in C_{\mathrm{Dir}}$이면 $\int_0^\pi (h'^2 + qh^2) \ge \int_0^\pi h'^2 + \int_0^\pi h^2 \ge 2\int_0^\pi h^2$입니다([[poincare-inequality-on-a-square|정사각형 위의 푸앵카레 부등식]]의 (5)). 그래서 전개 항목의 (6)에 의해 $\lambda_1 \ge 2$이고, (5)는 제곱의 적분이 $\exp(-4t)\int_0^\pi f^2$ 이하라고 말합니다. (1)만으로 얻는 제곱의 적분의 어림에는 $\exp(-2t)$가 붙습니다. (1)은 옆면으로 잃는 열만 세고, (5)는 두 끝으로 나가는 열까지 셉니다.
:::

:::counterexample[첫째 고윳값이 음수인데 0 으로 가는 해]
$[0, \pi]$에서 $q = -2$라 하면 $\lambda_1 = -1$, $\lambda_2 = 2$입니다. 처음 온도가 $\sin(2x)$이면 $c_1 = 0$이고 $u(x, t) = \exp(-2t)\sin(2x)$는 $0$으로 갑니다. (6)의 마지막 문장에서 $c_1 \ne 0$을 뺄 수 없습니다. 처음 온도에 $\eta\sin x$를 더하면 $\eta \ne 0$이 아무리 작아도 $\eta\exp(t)\sin x$가 더해져 해가 유계가 아닙니다.
:::

:::counterexample[끝값이 0 이 아닌 처음 온도]
$f$가 연속이고 $f(a) \ne 0$이면 (가), (다), (라)를 함께 만족하는 $u$는 없습니다. $t$가 $0$으로 갈 때 $u(a, t) = 0$은 $u(a, 0) = f(a)$로 가야 하기 때문입니다. $t > 0$에서의 급수는 이런 $f$에서도 만들 수 있지만, $x = a$에서 그 합은 늘 $0$이므로 점 $(a, 0)$에서 값을 $f(a)$로 두면 연속이 아닙니다.
:::

## 확인 질문

:::check[q 가 음수인 곳이 있어도 최대 원리를 쓸 수 있는 까닭은 무엇인가?]
$u$에 $\exp(t\min q)$를 곱한 함수가 만족하는 방정식에서는 $0$차항의 계수가 $q - \min q$여서 $0$ 이상이기 때문입니다. 그 대신 결론에 $\exp(-t\min q)$가 남습니다. $\min q < 0$이면 이 수는 $1$보다 크므로, 해의 크기가 처음 온도의 크기를 넘지 않는다는 말은 할 수 없습니다.
:::

:::check[f 가 연속이기만 할 때 (3)의 식에 t = 0 을 넣어도 되는가?]
이 정리는 그렇다고 말하지 않습니다. (3)의 급수는 $t > 0$에서만 다룹니다. $t$가 $0$으로 갈 때 급수의 합이 $f(x)$로 간다는 것은 (가)와 (라)에서 나옵니다. 이것은 $t = 0$을 넣은 급수가 수렴한다는 말과 다릅니다. $f \in C_{\mathrm{Dir}}$이면 (4)에 의해 넣어도 됩니다.
:::

:::check[안쪽에서 0 이 되지 않는 고유함수를 하나 찾았다면 그 고윳값은 몇째인가?]
첫째입니다. 안쪽에서 $0$이 되지 않는 연속함수는 [[intermediate-value-theorem|사잇값 정리]]에 의해 안쪽에서 부호가 하나이고, (7)에 의해 $n \ge 2$인 $e_n$의 배수는 두 부호를 모두 갖습니다. 그래서 고윳값을 모두 구하지 않고도 가장 작은 고윳값을 알아볼 수 있습니다. [[laplacian-eigenvalues-on-a-square|정사각형 위의 라플라시안의 고윳값]]에서도 $s_{1,1}$은 안쪽에서 양수이고 가장 작은 고윳값 $2$에 속합니다.
:::
