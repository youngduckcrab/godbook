---
title: 1계 편미분방정식의 예
title_en: Examples of First-Order Partial Differential Equations
aliases: [특성곡선의 예, 1계 편미분방정식의 해의 예, examples of first-order PDE]
kind: proposition
field: partial-differential-equations
msc: ["35F10", "35F25"]
level: undergrad
summary: "∂₂u + x∂₁u = 2u 를 풀고, ∂₁u = 0 에는 t = 0 에서 값을 정하는 문제의 해가 없거나 무한히 많다는 것을 보인다. ∂₂u + x²∂₁u = 0 은 특성곡선이 초기선에 닿는 곳에서만 해가 정해지고 평면 전체에서는 초깃값이 같은 두 해가 있다. 초깃값이 κx 인 버거스 방정식의 해를 식으로 적는다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, derivative, derivative-rules, continuous-function, open-set-in-metric-space, continuity-of-maps-into-rn, exponential-function, laws-of-exponential-function, partial-derivative, continuously-differentiable-map, partial-differential-equation, first-order-linear-pde, continuously-differentiable, burgers-equation, derivative-and-monotonicity, chain-rule]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "1.9절 First-order linear PDEs, Example 1.9.3 (p.75–76), p.76 의 u_t 의 계수가 0 인 예, p.77 의 맺음말; 1.9.1 소절 Exercise 1.9.6 (p.77)"
    checked: original
    note: "(1)은 Example 1.9.3 의 xu_x + u_t + 2u = 0, u(x, 0) = cos(x) 와 계수의 부호와 초깃값만 다르다. 출처의 해는 e^{−2t}cos(xe^{−t}) 이다. (2)는 출처가 p.76 에서 드는 u_x + u = 0, u(x, 0) = sin(x) 처럼 u_t 의 계수가 0 인 경우이다. 출처는 그 문제에 해가 없는 까닭을 특성곡선이 직선 t = 0 이고 그 위에 해가 이미 주어져 있기 때문이라고 설명한다. (3)의 x² 은 Exercise 1.9.6 의 x²u_x + (1 + x²)u_t + eˣu = 0, u(x, 0) = 0 에서도 u_x 의 계수로 나온다. 그 연습문제는 해 하나를 찾게 한다."
  - ref: dionne-partial-differential-equations
    loc: "Method of Characteristics 장, Quasi-Linear First Order Partial Differential Equations 절, characteristics.tex:383–405 (예), 427–458 (예); Shock Waves 장, Discontinuous Solutions 절, shock_waves.tex:79–102, Rankine-Hugoniot Formula 절의 예, shock_waves.tex:413–455"
    checked: original
    note: "383–405행의 예 xu_x + u_y = u, u(x, 0) = ln(x) (x > 0) 는 (1)과 같은 특성곡선을 갖는다. 427–458행의 예 x²u_x + y²u_y = u², u(x, 2x) = 1 은 특성방정식 x′ = x² 을 풀어 x = s/(1 − st) 를 얻는데, (3)의 특성곡선도 이 식을 갖는다. (4)는 shock_waves.tex 의 음함수 꼴 u = h(x − g(u)y) 에서 g(u) = u, h(x) = κx 로 두고 u 에 대하여 푼 것이다. shock_waves.tex:413–455 의 버거스 방정식의 예는 0 < x ≤ 1 에서 초깃값이 1 − x 이고, 그 구간에서 나온 특성직선 위에서 u = (x − 1)/(y − 1) 을 얻는다. x 를 1 만큼 옮기면 예시 '(4) 에서 κ = 1 과 κ = −1'의 κ = −1 인 식이고, 특성직선이 시각 1 에 한 점에 모이는 것도 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$의 점을 $(x, t)$로 쓴다. 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 것이고 (1)–(4)의 방정식의 목록은 모두 $\mathcal{A}^{\le 1}$이다. 곧 해는 [[continuously-differentiable-map|연속미분가능]]하고 방정식을 만족하는 함수이다. 특성곡선은 [[first-order-linear-pde|1계 선형 편미분방정식과 특성곡선]]의 것이다. $f : \mathbb{R} \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능한 함수]]이다.

1. ($\partial_2 u + x\,\partial_1 u = 2u$) $\mathbb{R}^2$에서 이 방정식의 해이고 모든 $x$에서 $u(x, 0) = f(x)$인 함수는 정확히 하나 있고, 그것은
   $$
   u(x, t) = \exp(2t)\,f(\exp(-t)\,x)
   $$
   이다.
2. ($\partial_1 u = 0$) $\mathbb{R}^2$에서 $\partial_1 u = 0$의 해는 정확히, 연속미분가능한 함수 $h : \mathbb{R} \to \mathbb{R}$로 $u(x, t) = h(t)$로 적은 함수이다. 따라서 $\mathbb{R}^2$에서 $\partial_1 u = 0$의 해이고 모든 $x$에서 $u(x, 0) = f(x)$인 함수가 있는 것은 정확히 $f$가 상수함수일 때이고, 그때 그런 함수는 무한히 많다.
3. ($\partial_2 u + x^2\,\partial_1 u = 0$) $G = \{(x, t) \in \mathbb{R}^2 : 0 < 1 + xt\}$라 하자. $G$는 $\mathbb{R}^2$의 열린집합이고 모든 $x$에서 $(x, 0) \in G$이다.
   - (i) $G$에서 이 방정식의 해이고 모든 $x$에서 $u(x, 0) = f(x)$인 함수는 정확히 하나 있고, 그것은
     $$
     u(x, t) = f\Bigl(\frac{x}{1 + xt}\Bigr)
     $$
     이다.
   - (ii) $x < 0$이고 $1 + xt < 0$이면 $v(x, t) = \bigl(t + \frac{1}{x}\bigr)^2$, 그 밖의 점에서는 $v(x, t) = 0$으로 정한 함수 $v : \mathbb{R}^2 \to \mathbb{R}$는 $\mathbb{R}^2$에서 이 방정식의 해이다. $v$는 영함수가 아니고 모든 $x$에서 $v(x, 0) = 0$이다. 따라서 $\mathbb{R}^2$에서 이 방정식의 해는 $t = 0$에서의 값으로 정해지지 않는다.
4. ([[burgers-equation|버거스 방정식]], 초깃값이 일차함수) $\kappa$가 실수이고 $T > 0$이며 $E_T = \{(x, t) \in \mathbb{R}^2 : 0 \le t < T\}$라 하자. 초깃값이 $f(x) = \kappa x$인 $E_T$ 위의 해가 있는 것은 정확히 $-1/T \le \kappa$일 때이고, 그때 해는
   $$
   u(x, t) = \frac{\kappa x}{1 + \kappa t}
   $$
   하나이다.
:::

:::english
Points of $\mathbb{R}^2$ are written $(x, t)$. A solution of any equation in (1)–(4) is a continuously differentiable function satisfying it. Let $f : \mathbb{R} \to \mathbb{R}$ be continuously differentiable.

1. There is exactly one solution of $\partial_2 u + x\,\partial_1 u = 2u$ on $\mathbb{R}^2$ with $u(x, 0) = f(x)$ for all $x$, namely $u(x, t) = \exp(2t)\,f(\exp(-t)\,x)$.
2. The solutions of $\partial_1 u = 0$ on $\mathbb{R}^2$ are exactly the functions $u(x, t) = h(t)$ with $h : \mathbb{R} \to \mathbb{R}$ continuously differentiable. Hence a solution with $u(x, 0) = f(x)$ for all $x$ exists exactly when $f$ is constant, and then there are infinitely many.
3. Consider $\partial_2 u + x^2\,\partial_1 u = 0$ and let $G = \{(x, t) : 0 < 1 + xt\}$, an open set containing every point $(x, 0)$. (i) There is exactly one solution on $G$ with $u(x, 0) = f(x)$ for all $x$, namely $u(x, t) = f\bigl(\frac{x}{1 + xt}\bigr)$. (ii) Let $v(x, t) = \bigl(t + \frac{1}{x}\bigr)^2$ if $x < 0$ and $1 + xt < 0$, and $v(x, t) = 0$ at all other points. Then $v : \mathbb{R}^2 \to \mathbb{R}$ is a solution on $\mathbb{R}^2$, it is not the zero function, and $v(x, 0) = 0$ for all $x$. Hence solutions of this equation on $\mathbb{R}^2$ are not determined by their values at $t = 0$.
4. (Burgers' equation with an initial value of degree at most one) Let $\kappa$ be a real number, $T > 0$ and $E_T = \{(x, t) : 0 \le t < T\}$. A solution on $E_T$ with initial value $f(x) = \kappa x$ exists exactly when $-1/T \le \kappa$, and then the only one is $u(x, t) = \dfrac{\kappa x}{1 + \kappa t}$.
:::

## 직관

네 방정식은 특성곡선이 초기선 $t = 0$과 만나는 모양이 서로 다릅니다.

(1)의 특성곡선 $x = \xi_0\exp(t)$는 모두 초기선을 한 번씩 지나고 평면을 빈틈없이 덮습니다. 그래서 평면 전체에서 해가 하나로 정해집니다.

(2)의 방정식은 $t$를 고정한 가로 직선 위에서 $u$가 일정하다고 말합니다. 초기선 자신도 그런 직선이므로 그 위의 값을 마음대로 정할 수 없고, 다른 가로 직선은 초기선과 만나지 않으므로 그 위의 값은 초깃값과 아무 상관이 없습니다. 그래서 해가 없거나 너무 많습니다.

(3)의 특성곡선 $x = \xi_0(1 - \xi_0t)^{-1}$은 점점 빨라져서 유한한 시간에 끝없이 멀어집니다. $\xi_0 > 0$이면 $t = 1/\xi_0$에 다가갈 때 오른쪽 끝으로 사라집니다. 거꾸로 왼쪽 끝에서 유한한 시각에 나타나는 특성곡선도 있습니다. 초기선에 닿지 않는 그런 곡선 위의 값은 초깃값이 정하지 못합니다. $v$는 그 곡선들에만 $0$이 아닌 값을 실은 것입니다.

(4)의 특성직선은 $x = \xi(1 + \kappa t)$입니다. $\kappa < 0$이면 시각 $-1/\kappa$에 모두 $x = 0$에서 만나고, 바로 그 앞까지만 해가 있습니다. $\kappa > 0$이면 $t \ge 0$에서 서로 멀어지기만 하고, $\kappa = 0$이면 모두 나란합니다.

## 증명

:::idea
(1)과 (4)는 앞의 정리에 넣고, (2)는 가로 직선 위에서 미분합니다. (3)은 특성곡선을 식으로 적어 초기선까지 이어지는지를 봅니다.
:::

:::hint
(3)의 (ii)에서 $v$가 연속미분가능한지는 두 곳에서 따집니다. $xt = -1$인 곡선에서는 제곱이 매끄럽게 이어 주고, $x = 0$인 직선의 둘레에서는 $v$가 $0$입니다.
:::

:::proof
**1의 증명.** [[first-order-linear-pde|1계 선형 편미분방정식과 특성곡선]]의 (3)에서 $J = \mathbb{R}$, $p = 1$, $q = 0$, $r = 2$로 둔다. $P(t) = t$, $R(t) = 2t$, $h(x, t) = \exp(-t)\,x$이므로 (iii)이 말한 식을 준다.

**2의 증명.** $h$가 연속미분가능하고 $u(x, t) = h(t)$이면 $\partial_1 u = 0$, $\partial_2 u = h'(t)$이므로 $u$는 해이다. 거꾸로 $u$가 해이면 $t$를 고정할 때 $x$에서의 값이 $u(x, t)$인 함수의 도함수가 $0$이므로 이 함수는 상수함수이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)). $h(t) = u(0, t)$로 두면 $u(x, t) = h(t)$이고 $h' = \partial_2 u(0, t)$는 연속이다.

$u(x, 0) = f(x)$이면 $f(x) = h(0)$이므로 $f$는 상수함수이다. $f$가 값이 $k$인 상수함수이면 실수 $a$마다 $u(x, t) = k + at$가 조건을 만족하고, 서로 다른 $a$는 서로 다른 함수를 준다.

**3의 증명.** $(x, t)$에서의 값이 $1 + xt$인 함수는 연속이므로 $G$는 열린집합이다. $(x, 0)$에서 그 값은 $1$이다.

(i) $h(x, t) = x(1 + xt)^{-1}$이라 하면 $G$에서
$$
\begin{aligned}
\partial_1 h &= (1 + xt)^{-2}, \\
\partial_2 h &= -x^2(1 + xt)^{-2}
\end{aligned}
$$
이다. 둘 다 연속이고 $\partial_2 h + x^2\,\partial_1 h = 0$이다. $u = f \circ h$이면 [[chain-rule|연쇄 법칙]]에 의해 $\partial_j u = f'(h)\,\partial_j h$이므로 $u$는 연속미분가능하고 방정식의 해이며 $u(x, 0) = f(x)$이다.

유일성을 보인다. $(x, t) \in G$이고 $t \ne 0$이라 하자. $0$과 $t$를 끝점으로 하는 닫힌구간 $I$에서 $m(s) = 1 + x(t - s)$는 $s$의 일차 이하의 함수이고 끝점에서의 값 $m(0) = 1 + xt$와 $m(t) = 1$이 모두 양수이다. 따라서 $I$에서 $m > 0$이다. $\xi(s) = x\,m(s)^{-1}$로 두면 $\xi'(s) = x^2m(s)^{-2} = \xi(s)^2$이고
$$
\begin{aligned}
1 + s\,\xi(s) &= \frac{m(s) + sx}{m(s)} \\
&= \frac{1 + xt}{m(s)} > 0
\end{aligned}
$$
이므로 $(\xi(s), s) \in G$이다. 곧 $\xi$는 $I$ 위의 특성곡선을 주고, 그것은 $(x, t)$와 초기선의 점 $(\xi(0), 0)$을 지난다. [[first-order-linear-pde|1계 선형 편미분방정식과 특성곡선]]의 (2)의 (ii)에 의해 초깃값이 같은 두 해는 $(x, t)$에서 같다. $t = 0$이면 분명하다.

(ii) $W = \{(x, t) : x < 0\}$은 열린집합이다. $\rho(x, t) = t + 1/x$는 $W$에서 연속미분가능하고, $W$에서 $1 + xt < 0$인 것은 정확히 $\rho > 0$일 때이다. $\mathbb{R}$에서 $r > 0$이면 $r^2$, $r \le 0$이면 $0$을 값으로 갖는 함수 $\theta$는 연속미분가능하고 $r > 0$에서 $\theta'(r) = 2r$, $r \le 0$에서 $\theta'(r) = 0$이다. $W$에서 $v = \theta \circ \rho$이므로 $v$는 $W$에서 연속미분가능하고
$$
\begin{aligned}
&\partial_2 v + x^2\,\partial_1 v \\
&\quad = \theta'(\rho)\Bigl(1 + x^2 \cdot \frac{-1}{x^2}\Bigr) = 0
\end{aligned}
$$
이다. 또 $W' = \{(x, t) : 0 < 1 + xt\} \cup \{(x, t) : 0 < x\}$도 열린집합이고 그 위에서 $v = 0$이므로 $v$는 $W'$에서 해이다. $x = 0$이면 $1 + xt = 1$이므로 $W \cup W' = \mathbb{R}^2$이고, [[partial-differential-equation|편미분방정식과 고전적 해]]의 (4)의 (ii)에 의해 $v$는 $\mathbb{R}^2$에서 해이다. $v(-1, 2) = 1$이므로 영함수가 아니고, $t = 0$이면 $1 + xt = 1$이므로 $v(x, 0) = 0$이다. 영함수도 초깃값이 $0$인 해이므로 초깃값이 같은 두 해가 있다.

**4의 증명.** $f' = \kappa$이므로 [[burgers-equation|버거스 방정식의 초깃값 문제]]의 (4)에 의해 해가 있는 것은 정확히 $-1/T \le \kappa$일 때이고, (3)에 의해 해는 하나이다. 이때 $0 \le t < T$에서 $1 + \kappa t > 0$이고, $\xi + t\kappa\xi = x$이면 $\xi = x(1 + \kappa t)^{-1}$이다. (2)에 의해 $u(x, t) = \kappa\xi$이다.
:::

## 예시와 반례

:::example[(1) 에서 초깃값이 x² 인 경우]
$f(x) = x^2$이면
$$
\begin{aligned}
u(x, t) &= \exp(2t)\,(\exp(-t)\,x)^2 \\
&= x^2
\end{aligned}
$$
입니다. 특성곡선을 따라 $\exp(2t)$로 커지는 것과 $x$ 방향으로 늘어나 낮아지는 것이 꼭 상쇄되어 시간에 따라 변하지 않는 해가 되었습니다. $x \cdot 2x = 2x^2$이므로 방정식이 성립하는 것을 바로 볼 수 있습니다.
:::

:::example[(4) 에서 κ = 1 과 κ = −1]
$\kappa = 1$이면 $u(x, t) = x(1 + t)^{-1}$이고 (4)의 조건이 모든 $T$에서 성립합니다. 빠른 것이 앞에 있으므로 값들이 서로 멀어지고 그래프는 점점 누워 갑니다. $\kappa = -1$이면 $u(x, t) = -x(1 - t)^{-1}$이고 조건은 $T \le 1$입니다. $t$가 $1$에 다가가면 기울기 $-(1 - t)^{-1}$의 절댓값이 한없이 커지고, 특성직선 $x = \xi(1 - t)$는 모두 점 $(0, 1)$을 지납니다.
:::

:::counterexample[(3) 의 G 밖으로 식을 그대로 쓰기]
$f(x) = x$이면 (3)의 (i)의 해는 $u(x, t) = x(1 + xt)^{-1}$입니다. $t = 1$에서 $x$가 $-1$의 오른쪽에서 $-1$로 다가가면 $u(x, 1) = x(1 + x)^{-1}$은 한없이 작아집니다. 그러므로 이 해를 점 $(-1, 1)$까지 연속으로 넓힐 수 없습니다. $\mathbb{R}^2$ 전체에서 초깃값이 $x$인 해는 없습니다. 있다면 $G$에서는 (i)에 의해 이 $u$와 같아야 하기 때문입니다.
:::

## 확인 질문

:::check[(3) 의 v 는 어느 특성곡선 위에서 0 이 아닌가?]
$k$가 양의 실수일 때 $t > k$에서 $\xi(t) = -(t - k)^{-1}$로 정한 특성곡선입니다. 그 위에서 $t + 1/\xi(t) = k$이므로 $v = k^2$으로 일정합니다. 이 곡선은 $t > k$에서만 있고, $t$가 $k$로 줄어들면 왼쪽으로 한없이 멀어집니다. 그래서 초기선 $t = 0$에 닿지 않습니다.
:::

:::check[∂₁u = 0 에 어떤 조건을 주면 해가 하나로 정해지는가?]
세로 직선 $x = 0$ 위의 값을 주면 됩니다. $h : \mathbb{R} \to \mathbb{R}$가 연속미분가능하면 (2)에 의해 $u(0, t) = h(t)$인 해는 $u(x, t) = h(t)$ 하나입니다. 방정식이 값을 옮겨 주는 방향과 나란하지 않은 직선에서 값을 주어야 합니다.
:::
