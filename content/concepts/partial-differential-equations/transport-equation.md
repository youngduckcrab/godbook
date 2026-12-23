---
title: 수송방정식
title_en: The Transport Equation
aliases: [수송방정식의 특성직선, 특성직선, 이류방정식, transport equation, advection equation, characteristic line]
kind: theorem
field: partial-differential-equations
msc: ["35F10", "35A30"]
level: undergrad
summary: "c 가 실수일 때 ∂₂u + c∂₁u = g 의 해는 기울기가 일정한 특성직선을 따라 g 를 적분한 것만큼 변한다. 초깃값 f 가 연속미분가능하고 g 와 ∂₁g 가 연속이면 평면 전체에서 해가 정확히 하나 있고 그것을 식으로 적는다. 초깃값이 정하는 자리가 어디까지인지, f 가 연속미분가능하지 않으면 고전적 해가 없다는 것도 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, derivative, continuous-function, chain-rule, oriented-integral, antiderivative-and-integral-of-power, metric-space-examples, continuous-map, composition-of-continuous-maps, cosine-and-sine, derivatives-of-cosine-and-sine, partial-derivative, open-set-in-metric-space, continuously-differentiable-map, interval, continuously-differentiable, partial-differential-equation, jacobian-matrix, chain-rule-along-a-curve, ode-integral-solutions, derivative-of-duhamel-integral]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "1.9절 First-order linear PDEs, Example 1.9.1 과 그림 1.20, 1.21 (p.72–73); 1.9.1 소절 Exercises 1.9.1–1.9.3 (p.77), 1.9.101, 1.9.103 (p.77)"
    checked: original
    note: "출처는 0 이 아닌 상수 α 에 대하여 αu_x + u_t = 0, u(x, 0) = f(x) 를 transport equation 이라 부르고, 좌표 ξ = x − αt, s = t 로 바꾸어 u_s = 0 을 얻어 u(x, t) = f(x − αt) 를 적는다. 곡선 ξ = constant 를 characteristic curves, 이 경우에는 characteristic lines 라 부른다(p.73). 이 항목은 α 를 c 로 쓰고 c = 0 도 허락하며, 좌표를 바꾸는 대신 특성직선 위의 한 변수 함수를 미분한다. Exercise 1.9.3 은 3u_x + u_t = x, u(x, 0) = eˣ 이고, 예시 '오른쪽이 x 인 수송방정식'은 이것과 같은 종류로 c 와 초깃값이 다르다. Exercise 1.9.2 와 1.9.103 은 오른쪽이 상수인 경우이다."
  - ref: dionne-partial-differential-equations
    loc: "Method of Characteristics 장, Quasi-Linear First Order Partial Differential Equations 절, characteristics.tex:362–381"
    checked: original
    note: "출처의 예는 ∂u/∂x + ∂u/∂y = 2, u(x, 0) = x² 이고 특성방정식을 풀어 u = 2y + (x − y)² 을 얻는다. 이 항목의 (2)에서 c = 1, g 가 값이 2 인 상수함수, f(x) = x² 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$의 점을 $(x, t)$로 쓴다. 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 연속미분가능은 $\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]] 위의 함수에서는 [[continuously-differentiable-map|연속미분가능한 사상]], [[interval|구간]] 위의 함수에서는 [[continuously-differentiable|연속미분가능한 함수]]의 것이다. $c$는 실수이고($0$이거나 음수여도 된다), $G$는 $\mathbb{R}^2$의 열린집합, $g : G \to \mathbb{R}$는 함수이다.

**수송방정식.** 편미분방정식
$$
\partial_2 u + c\,\partial_1 u = g
$$
를 **수송방정식**(transport equation)이라 한다. 그 목록은 $\mathcal{A}^{\le 1}$로 정한다. 곧 $u : G \to \mathbb{R}$가 $G$에서 [[partial-differential-equation|해]]인 것은 정확히 $u$가 연속미분가능하고 $G$의 모든 점에서 위 식이 성립할 때이다.

**특성직선.** 실수 $\xi$에 대하여 집합 $\{(\xi + ct,\ t) : t \in \mathbb{R}\}$를 이 방정식의 **특성직선**(characteristic line)이라 한다. 평면의 점 $(x, t)$를 지나는 특성직선은 $\xi = x - ct$인 것 하나뿐이다.

다음이 성립한다.

1. (특성직선 위에서) $u$가 $G$에서 해이고, $I$가 구간, $\xi$가 실수이며 모든 $t \in I$에서 $(\xi + ct, t) \in G$라 하자. 그러면 $\varphi(t) = u(\xi + ct, t)$로 정한 $\varphi : I \to \mathbb{R}$는 연속미분가능하고 $\varphi'(t) = g(\xi + ct, t)$이다. 따라서 $I$의 모든 $t_0$, $t$에서
   $$
   \begin{aligned}
   &u(\xi + ct, t) \\
   &\quad = u(\xi + ct_0, t_0) \\
   &\qquad + \int_{t_0}^{t} g(\xi + cs, s)\,ds
   \end{aligned}
   $$
   이다. $g$가 영함수이면 $\varphi$는 상수함수이다.
2. (평면 전체의 초깃값 문제) $f : \mathbb{R} \to \mathbb{R}$가 연속미분가능하고, $G = \mathbb{R}^2$이며, $g$가 연속이고, $\mathbb{R}^2$의 모든 점에서 $\partial_1 g$가 있고 연속이라 하자. 그러면 $\mathbb{R}^2$에서 수송방정식의 해이고 모든 실수 $x$에서 $u(x, 0) = f(x)$인 함수 $u$는 정확히 하나 있으며, 그것은
   $$
   \begin{aligned}
   &u(x, t) = f(x - ct) \\
   &\quad + \int_0^t g(x - c(t - s), s)\,ds
   \end{aligned}
   $$
   이다. 특히 $g$가 영함수이면 $u(x, t) = f(x - ct)$이다.
3. (초깃값이 정하는 자리) $u$와 $v$가 모두 $G$에서 같은 수송방정식의 해이고 $(x, t) \in G$라 하자. $0$과 $t$ 사이의 모든 $s$에서($0$과 $t$를 넣는다) $(x - c(t - s), s) \in G$이고 $u(x - ct, 0) = v(x - ct, 0)$이면 $u(x, t) = v(x, t)$이다. 특히 $T > 0$이고 $\{(x, t) \in \mathbb{R}^2 : 0 \le t \le T\} \subseteq G$이며 모든 $x$에서 $u(x, 0) = v(x, 0)$이면, 이 띠에서 $u = v$이다.
4. (경계까지 연속인 해) $E = \{(x, t) \in \mathbb{R}^2 : 0 \le t\}$, $G = \{(x, t) \in \mathbb{R}^2 : 0 < t\}$라 하고 $f : \mathbb{R} \to \mathbb{R}$가 함수라 하자.
   - (i) $E$에서 연속이고 $G$에서 $\partial_2 u + c\,\partial_1 u = g$의 해이며 모든 $x$에서 $u(x, 0) = f(x)$인 함수 $u : E \to \mathbb{R}$는 많아야 하나이다.
   - (ii) $g$가 영함수일 때, (i)의 $u$가 있는 것은 정확히 $f$가 연속미분가능할 때이다. 이때 $u(x, t) = f(x - ct)$이다.
:::

:::english
Points of $\mathbb{R}^2$ are written $(x, t)$. Let $c$ be a real number (zero and negative values are allowed), $G$ an open set of $\mathbb{R}^2$ and $g : G \to \mathbb{R}$ a function. The equation $\partial_2 u + c\,\partial_1 u = g$ is the **transport equation**; a function $u : G \to \mathbb{R}$ is a solution on $G$ exactly when it is continuously differentiable and satisfies the equation at every point of $G$. For real $\xi$ the set $\{(\xi + ct, t) : t \in \mathbb{R}\}$ is a **characteristic line**. The point $(x, t)$ lies on exactly one of them, the one with $\xi = x - ct$.

1. (Along a characteristic line) Let $u$ be a solution on $G$, $I$ an interval and $\xi$ a real number with $(\xi + ct, t) \in G$ for all $t \in I$. Then $\varphi(t) = u(\xi + ct, t)$ is continuously differentiable on $I$ and $\varphi'(t) = g(\xi + ct, t)$. Hence $u(\xi + ct, t) = u(\xi + ct_0, t_0) + \int_{t_0}^{t} g(\xi + cs, s)\,ds$ for all $t_0, t \in I$. If $g$ is zero, $\varphi$ is constant.
2. (Initial value problem on the plane) Let $f : \mathbb{R} \to \mathbb{R}$ be continuously differentiable, $G = \mathbb{R}^2$, and let $g$ be continuous with a continuous partial derivative $\partial_1 g$ on $\mathbb{R}^2$. Then there is exactly one solution $u$ on $\mathbb{R}^2$ with $u(x, 0) = f(x)$ for all $x$, namely $u(x, t) = f(x - ct) + \int_0^t g(x - c(t - s), s)\,ds$. If $g$ is zero, $u(x, t) = f(x - ct)$.
3. (Where the initial values determine the solution) Let $u$ and $v$ be solutions of the same transport equation on $G$ and $(x, t) \in G$. If $(x - c(t - s), s) \in G$ for all $s$ between $0$ and $t$ (both included) and $u(x - ct, 0) = v(x - ct, 0)$, then $u(x, t) = v(x, t)$. In particular, if $T > 0$, $\{(x, t) : 0 \le t \le T\} \subseteq G$ and $u(x, 0) = v(x, 0)$ for all $x$, then $u = v$ on this strip.
4. (Solutions continuous up to the boundary) Let $E = \{(x, t) : 0 \le t\}$, $G = \{(x, t) : 0 < t\}$ and let $f : \mathbb{R} \to \mathbb{R}$ be a function. (i) There is at most one function $u : E \to \mathbb{R}$ that is continuous on $E$, solves $\partial_2 u + c\,\partial_1 u = g$ on $G$ and satisfies $u(x, 0) = f(x)$ for all $x$. (ii) If $g$ is zero, such a $u$ exists exactly when $f$ is continuously differentiable, and then $u(x, t) = f(x - ct)$.
:::

## 직관

강물에 물감을 풀었다고 합시다. 물이 속도 $c$로 흐르고 물감이 번지지 않으면, 물감의 농도 분포는 모양을 그대로 지킨 채 흘러갑니다. 시각 $t$에 자리 $x$에 있는 물은 처음에 $x - ct$에 있던 물이므로 농도는 $f(x - ct)$입니다. $c < 0$이면 왼쪽으로 흐르고, $c = 0$이면 멈춰 있습니다.

방정식 $\partial_2 u + c\,\partial_1 u = 0$은 물과 함께 움직이는 사람이 보는 농도가 변하지 않는다는 말입니다. 그 사람의 자리는 $\xi + ct$이고, 평면에 그리면 특성직선이 됩니다. 이 직선 위에서 $u$는 변수 하나의 함수이고 편미분방정식은 $\varphi' = 0$이라는 상미분방정식으로 바뀝니다. 오른쪽에 $g$가 있으면 흘러가는 동안 물감이 더해지거나 빠지는 것이고, 지나온 자리에서의 $g$를 시간에 대하여 모두 더한 만큼 농도가 달라집니다.

정보가 특성직선을 따라서만 전해지므로, 초깃값이 어느 점의 값을 정하는지는 그 점에서 특성직선을 따라 $t = 0$까지 정의역 안으로만 갈 수 있는지에 달려 있습니다((3)). 또 옮기기만 할 뿐 다듬지 않으므로, 처음에 꺾인 곳이 있으면 그 꺾임도 그대로 흘러갑니다((4)의 (ii)).

## 증명

:::idea
특성직선 위에서 연쇄법칙을 쓰면 상미분방정식이 됩니다. 유일성은 여기서 바로 나오고, 존재는 $f(x - ct)$와 뒤아멜 적분을 더해 얻습니다.
:::

:::hint
(4)에서는 $t = 0$에서 편도함수를 쓸 수 없습니다. $t > 0$에서 상수인 것을 보인 다음 연속으로 $t = 0$까지 넘기세요.
:::

:::proof
**1의 증명.** $u$는 연속미분가능하므로 $G$의 모든 점에서 미분가능하고 그 벡터는 $(\partial_1 u, \partial_2 u)$이다([[jacobian-matrix|야코비 행렬]]의 (4)). 곡선 $\gamma(t) = (\xi + ct, t)$의 미분계수는 $(c, 1)$이다. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $\varphi = u \circ \gamma$는 $I$에서 미분가능하고
$$
\begin{aligned}
\varphi'(t) &= c\,\partial_1 u(\gamma(t)) + \partial_2 u(\gamma(t)) \\
&= g(\gamma(t))
\end{aligned}
$$
이다. 가운데 식은 $t$의 연속함수이므로 $\varphi$는 연속미분가능하다. 적분으로 적은 식은 [[ode-integral-solutions|적분으로 푸는 방정식]]의 (1)이다. $g$가 영함수이면 적분은 $0$이다.

**3의 증명.** $t = 0$이면 가정 그대로이다. $t \ne 0$이면 $0$과 $t$를 끝점으로 하는 닫힌구간을 $I$라 하고 $\xi = x - ct$로 둔다. $s \in I$이면 $(\xi + cs, s) = (x - c(t - s), s) \in G$이다. (1)을 $u$와 $v$에 $t_0 = 0$으로 쓰면
$$
\begin{aligned}
&u(x, t) - v(x, t) \\
&\quad = u(\xi, 0) - v(\xi, 0) = 0
\end{aligned}
$$
이다. 띠의 점 $(x, t)$에서는 $0 \le s \le t \le T$이므로 $(x - c(t - s), s)$가 띠에 들고, 앞의 것을 쓸 수 있다.

**2의 증명.** $G = \mathbb{R}^2$이면 (3)의 가정이 모든 점에서 성립하므로 해는 많아야 하나이다. 해가 있다는 것을 보인다.

$w(x, t) = f(x - ct)$라 하자. 한 변수의 [[chain-rule|연쇄 법칙]]에 의해 $\partial_1 w = f'(x - ct)$, $\partial_2 w = -c\,f'(x - ct)$이고 둘 다 연속이다. 따라서 $w$는 연속미분가능하고 $\partial_2 w + c\,\partial_1 w = 0$, $w(x, 0) = f(x)$이다.

$P(x, \tau, s) = g(x - c\tau, s)$로 정한 $P : \mathbb{R} \times \mathbb{R} \times \mathbb{R} \to \mathbb{R}$는 연속이다. $x$에 대한 미분계수는 $Q(x, \tau, s) = \partial_1 g(x - c\tau, s)$이고, 한 변수의 연쇄 법칙에 의해 $\tau$에 대한 미분계수는 $D(x, \tau, s) = -c\,\partial_1 g(x - c\tau, s)$이다. $Q$와 $D$는 연속이므로 [[derivative-of-duhamel-integral|뒤아멜 적분의 미분]]의 (2)와 (3)의 가정이 $X = I = \mathbb{R}$에서 성립한다. $P$의 뒤아멜 적분을 $v$라 하면
$$
v(x, t) = \int_0^t g(x - c(t - s), s)\,ds
$$
이다. $D = -c\,Q$이고 $P(x, 0, s) = g(x, s)$이므로 같은 항목의 (5)를 $a_0 = a_2 = 0$, $a_1 = -c$로 쓰면 $v$는 연속이고 $v(x, 0) = 0$이며 $\partial_2 v = -c\,\partial_1 v + g$이다. $c = 0$일 때에도 $\partial_1 v$가 있고 연속이라는 것은 같은 항목의 (4)의 (iii)과 (iv)가 말한다. 그러므로 $v$는 연속미분가능하고 $\mathbb{R}^2$에서 수송방정식의 해이다.

$u = w + v$는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (3)의 (ii)에 의해 해이고 $u(x, 0) = f(x)$이다.

**4의 증명.** 먼저 $u : E \to \mathbb{R}$가 연속이고 $G$에서 $\partial_2 u + c\,\partial_1 u = 0$의 해이면 모든 $x$와 $t \ge 0$에서
$$
u(x, t) = u(x - ct, 0)
$$
임을 보인다. $\xi = x - ct$라 하자. (1)에 의해 $s$에서의 값이 $u(\xi + cs, s)$인 함수는 $\{s : 0 < s\}$에서 상수함수이다. 이 함수는 $\{s : 0 \le s\}$에서 연속이므로 $s = 0$에서도 같은 값을 갖는다. $s = t$와 $s = 0$의 값을 견주면 된다.

(i) 그런 함수가 $u$, $v$ 둘이면 $u - v$는 $E$에서 연속이고 $G$에서 동차 방정식의 해이며([[partial-differential-equation|편미분방정식과 고전적 해]]의 (3)의 (i)) $t = 0$에서 $0$이다. 앞의 식에 의해 $u - v = 0$이다.

(ii) $f$가 연속미분가능하면 (2)의 해를 $E$로 제한한 것이 조건을 만족한다. 거꾸로 그런 $u$가 있으면 앞의 식에 의해 $u(x, t) = f(x - ct)$이다. $t = 1$로 두면 모든 $x$에서 $f(x) = u(x + c, 1)$이다. $u$는 $G$에서 연속미분가능하므로 $x$에서의 값이 $u(x + c, 1)$인 함수는 미분가능하고 그 도함수 $\partial_1 u(x + c, 1)$은 연속이다. 따라서 $f$는 연속미분가능하다.
:::

## 예시와 반례

:::example[오른쪽이 x 인 수송방정식]
$\mathbb{R}^2$에서 $\partial_2 u - \partial_1 u = x$, $u(x, 0) = \sin x$를 풉시다. $c = -1$, $g(x, t) = x$입니다. (2)에 의해
$$
\begin{aligned}
&u(x, t) \\
&\quad = \sin(x + t) + \int_0^t (x + t - s)\,ds \\
&\quad = \sin(x + t) + xt + \frac{t^2}{2}
\end{aligned}
$$
입니다. $\partial_2 u = \cos(x + t) + x + t$이고 $\partial_1 u = \cos(x + t) + t$이므로 차는 $x$입니다. 이 식은 $t < 0$에서도 해입니다.
:::

:::counterexample[꺾인 초깃값 |x| 를 옮긴 함수]
$c = 1$, $f(x) = |x|$라 합시다. $u(x, t) = |x - t|$는 연속이고 $x \ne t$인 점에서는 $\partial_2 u + \partial_1 u = 0$을 만족합니다. 그러나 특성직선 $x = t$ 위에서는 $\partial_1 u$가 없습니다. $f$가 연속미분가능하지 않으므로 (4)의 (ii)에 의해, $t \ge 0$에서 연속이고 $t > 0$에서 고전적 해이면서 초깃값이 $|x|$인 함수는 없습니다.
:::

:::counterexample[초깃값이 같지만 서로 다른 두 해]
$c = 1$이고 $G$가 평면에서 $\{(x, 1) : x \le 1\}$을 뺀 집합이라 합시다. $1 < t$이고 $x < t$이면 $v(x, t) = (x - t)^2$, 그 밖의 $G$의 점에서는 $v(x, t) = 0$으로 정합니다. $v$는 $G$에서 연속미분가능하고 $\partial_2 v + \partial_1 v = 0$이며 $v(x, 0) = 0$이지만, $v(0, 2) = 4$이므로 영함수가 아닙니다. 점 $(0, 2)$에서 특성직선을 따라 $t = 0$으로 가려면 뺀 점 $(-1, 1)$을 지나야 하므로 (3)의 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[c = 0 이면 (2) 는 무엇이 되는가?]
방정식은 $\partial_2 u = g$이고 특성직선은 $x$가 일정한 직선입니다. 해는 $u(x, t) = f(x) + \int_0^t g(x, s)\,ds$입니다. $x$마다 따로 적분한 것입니다. 이때에도 $f$가 연속미분가능하고 $\partial_1 g$가 연속이라는 가정이 $u$를 연속미분가능하게 합니다. 목록에 $\partial_1 u$가 들어 있기 때문입니다.
:::

:::check[초깃값의 최댓값은 시간이 지나면 어떻게 되는가?]
$g$가 영함수이면 $u(x, t) = f(x - ct)$이므로, 시각 $t$마다 $x$를 움직일 때 $u$가 갖는 값 전체는 $f$의 값 전체와 같습니다. $f$에 최댓값이 있으면 그 값은 변하지 않고 자리만 $ct$만큼 옮겨집니다.
:::
