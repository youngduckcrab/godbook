---
title: 1계 선형 편미분방정식과 특성곡선
title_en: First-Order Linear Partial Differential Equations and Characteristic Curves
aliases: [특성곡선, 특성곡선의 방법, 1계 선형 편미분방정식, characteristic curve, method of characteristics, first-order linear PDE]
kind: theorem
field: partial-differential-equations
msc: ["35F10", "35A30"]
level: undergrad
summary: "∂₂u + a∂₁u = bu + g 의 해는 ξ′ = a(ξ, t) 를 만족하는 특성곡선 위에서 1계 선형 상미분방정식을 만족한다. 그래서 초기선에 닿는 특성곡선이 지나는 점에서는 해의 값이 초깃값으로 정해진다. a 가 x 의 일차식 p(t)x + q(t) 이고 b 가 t 만의 함수이며 g = 0 이면 초깃값 문제의 해가 정확히 하나 있고 그것을 식으로 적는다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, derivative, derivative-rules, continuous-function, composition-of-continuous-maps, continuity-in-metric-spaces, oriented-integral, exponential-function, laws-of-exponential-function, square-root-exists, antiderivative-and-integral-of-power, partial-derivative, continuously-differentiable-map, interval, continuously-differentiable, open-set-in-metric-space, partial-differential-equation, transport-equation, first-order-linear-equation, jacobian-matrix, chain-rule-along-a-curve, fundamental-theorem-of-calculus-second-form, chain-rule]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "1.9절 First-order linear PDEs, p.72 의 첫머리, p.74 의 일반적인 경우와 식 (1.6), 그림 1.22, Example 1.9.2 (p.74–75), Example 1.9.3 (p.75–76), p.76–77 의 맺음말; 1.9.1 소절 Exercises 1.9.4–1.9.6, 1.9.102 (p.77)"
    checked: original
    note: "출처는 a(x, t)u_x + b(x, t)u_t + c(x, t)u = g(x, t) 를 다루고, dx/ds = a, dt/ds = b 인 곡선 위에서 du/ds + cu = g 가 된다고 계산한 뒤 이것을 적분인자로 푼다(p.74). 이 항목은 u_t 의 계수를 1 로 하고 곡선의 매개변수를 t 로 쓴다. 출처는 u_t 의 계수가 0 이 되면 곤란해진다며 해가 없는 예 u_x + u = 0, u(x, 0) = sin(x) 를 들고(p.76), a 와 b 가 상수나 일차함수가 아니면 특성좌표의 식을 구하지 못할 수도 있다고 적는다(p.77). 이 항목의 (3)은 a 가 x 에 대하여 일차인 경우이다. Example 1.9.3 은 xu_x + u_t + 2u = 0 이고, 이 항목의 (3)에서 p = 1, q = 0, b 가 값이 −2 인 상수함수인 경우이다. Exercise 1.9.102 의 u_x + u_t + tu = 0 은 p = 0, q = 1, b(t) = −t 인 경우이다."
  - ref: dionne-partial-differential-equations
    loc: "Method of Characteristics 장, Quasi-Linear First Order Partial Differential Equations 절, characteristics.tex:5–37 (방정식과 초기값 문제), 122–261 (정리와 증명), 383–425 (예)"
    checked: original
    note: "출처는 더 일반적인 준선형 방정식 a(x, y, u)u_x + b(x, y, u)u_y = c(x, y, u) 를 다루고, a 와 b 가 u 와 무관하고 c 가 u 의 일차식이면 linear 라 부른다. 특성방정식의 해들로 만든 곡면이 적분곡면이라는 정리의 증명은 Inverse Mapping Theorem 으로 (t, s) 를 점 가까이에서 (x, y) 의 함수로 적는다. 특성곡선의 족 전체에서 (t, s) 를 (x, y) 가 하나로 정하는지는 그 증명이 따로 말하지 않는다. 이 항목의 (3)은 이 정리를 쓰지 않고 h 의 식으로 직접 증명한다. 383–425행의 두 예 xu_x + u_y = u, u(x, 0) = ln(x) 와 u_x + u_y = u, u(x, 0) = cos(x) 는 b 가 상수함수인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$의 점을 $(x, t)$로 쓴다. 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 열린집합 위의 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]], [[interval|구간]] 위의 함수의 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이다. $G$는 $\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]]이고 $a, b, g : G \to \mathbb{R}$는 연속함수이다. 편미분방정식
$$
\partial_2 u + a\,\partial_1 u = b\,u + g
$$
를 생각한다. 목록은 $\mathcal{A}^{\le 1}$로 정한다. 곧 $u : G \to \mathbb{R}$가 $G$에서 [[partial-differential-equation|해]]인 것은 정확히 $u$가 연속미분가능하고 $G$의 모든 점에서 위 식이 성립할 때이다.

**특성곡선.** $I$가 구간이고 $\xi : I \to \mathbb{R}$가 미분가능한 함수이며, 모든 $t \in I$에서 $(\xi(t), t) \in G$이고
$$
\xi'(t) = a(\xi(t), t)
$$
이면, $t$를 $(\xi(t), t)$로 보내는 곡선을 $I$ 위의 **특성곡선**(characteristic curve)이라 하고, $I$의 $t$마다 점 $(\xi(t), t)$를 지난다고 한다. $a$가 값이 $c$인 상수함수이면 특성곡선은 [[transport-equation|수송방정식]]의 특성직선 위를 움직인다.

다음이 성립한다.

1. (특성곡선 위에서) $u$가 $G$에서 해이고 $t$에서의 값이 $(\xi(t), t)$인 곡선이 $I$ 위의 특성곡선이라 하자. $\varphi(t) = u(\xi(t), t)$, $\beta(t) = b(\xi(t), t)$, $\gamma(t) = g(\xi(t), t)$로 정한 $\varphi, \beta, \gamma : I \to \mathbb{R}$는 연속이고, $\varphi$는 $I$ 위에서 [[first-order-linear-equation|1계 선형 방정식]] $y' = \beta(t)\,y + \gamma(t)$의 해이다. 따라서 $t_0 \in I$이고 $\Lambda(t) = \int_{t_0}^{t} \beta$이면 모든 $t \in I$에서
   $$
   \begin{aligned}
   \varphi(t) &= \exp(\Lambda(t))\Bigl(\varphi(t_0) \\
   &+ \int_{t_0}^{t} \exp(-\Lambda(s))\,\gamma(s)\,ds\Bigr)
   \end{aligned}
   $$
   이다.
2. (유일성) $u$와 $v$가 모두 $G$에서 위 방정식의 해라 하자.
   - (i) 한 특성곡선이 두 점 $z, w \in G$를 지나고 $u(w) = v(w)$이면 $u(z) = v(z)$이다.
   - (ii) $(x, 0) \in G$인 모든 $x$에서 $u(x, 0) = v(x, 0)$이라 하자. $(x, 0) \in G$인 어떤 점 $(x, 0)$과 $z$를 함께 지나는 특성곡선이 있는 모든 점 $z \in G$에서 $u(z) = v(z)$이다.
3. ($a$가 $x$의 일차식인 경우) $J$가 $0$을 원소로 갖는 구간이고 $\mathbb{R}$의 열린집합이며, $p, q, r : J \to \mathbb{R}$가 연속함수라 하자. $G = \{(x, t) \in \mathbb{R}^2 : t \in J\}$이고, $G$에서 $a(x, t) = p(t)\,x + q(t)$, $b(x, t) = r(t)$, $g(x, t) = 0$이라 하자. $t \in J$에 대하여 $P(t) = \int_0^t p$, $R(t) = \int_0^t r$로 두고, $G$의 점 $(x, t)$에 대하여
   $$
   \begin{aligned}
   &h(x, t) = \exp(-P(t))\,x \\
   &\quad - \int_0^t \exp(-P(s))\,q(s)\,ds
   \end{aligned}
   $$
   로 둔다.
   - (i) $J$ 위의 특성곡선은 정확히, 실수 $\xi_0$에 대하여
     $$
     \begin{aligned}
     &\xi(t) = \exp(P(t))\Bigl(\xi_0 \\
     &+ \int_0^t \exp(-P(s))\,q(s)\,ds\Bigr)
     \end{aligned}
     $$
     로 정한 $\xi$로 만든 것이다. 이때 $\xi(0) = \xi_0$이고, $G$의 점 $(x, t)$를 지나는 것은 $\xi_0 = h(x, t)$인 것 하나뿐이다.
   - (ii) $h : G \to \mathbb{R}$는 연속미분가능하고 $G$에서 $\partial_2 h + a\,\partial_1 h = 0$이며, 모든 $x$에서 $h(x, 0) = x$이다.
   - (iii) $f : \mathbb{R} \to \mathbb{R}$가 연속미분가능하면, $G$에서 $\partial_2 u + a\,\partial_1 u = b\,u$의 해이고 모든 $x$에서 $u(x, 0) = f(x)$인 함수 $u$는 정확히 하나 있으며, 그것은
     $$
     \begin{aligned}
     &u(x, t) \\
     &\quad = \exp(R(t))\,f(h(x, t))
     \end{aligned}
     $$
     이다.
:::

:::english
Points of $\mathbb{R}^2$ are written $(x, t)$. Let $G$ be an open set of $\mathbb{R}^2$ and $a, b, g : G \to \mathbb{R}$ continuous functions. A function $u : G \to \mathbb{R}$ is a solution on $G$ of $\partial_2 u + a\,\partial_1 u = b\,u + g$ exactly when it is continuously differentiable and satisfies the equation at every point of $G$. If $I$ is an interval and $\xi : I \to \mathbb{R}$ is a differentiable function with $(\xi(t), t) \in G$ and $\xi'(t) = a(\xi(t), t)$ for all $t \in I$, the curve sending $t$ to $(\xi(t), t)$ is a **characteristic curve** on $I$; it passes through the points $(\xi(t), t)$, $t \in I$.

1. (Along a characteristic curve) Let $u$ be a solution on $G$ and let $\xi$ give a characteristic curve on $I$. Put $\varphi(t) = u(\xi(t), t)$, $\beta(t) = b(\xi(t), t)$, $\gamma(t) = g(\xi(t), t)$. These functions are continuous and $\varphi$ solves the first-order linear equation $y' = \beta(t)\,y + \gamma(t)$ on $I$. Hence, for $t_0 \in I$ and $\Lambda(t) = \int_{t_0}^{t} \beta$, we have $\varphi(t) = \exp(\Lambda(t))\bigl(\varphi(t_0) + \int_{t_0}^{t} \exp(-\Lambda(s))\,\gamma(s)\,ds\bigr)$ for all $t \in I$.
2. (Uniqueness) Let $u$ and $v$ be solutions on $G$ of the same equation. (i) If one characteristic curve passes through $z, w \in G$ and $u(w) = v(w)$, then $u(z) = v(z)$. (ii) If $u(x, 0) = v(x, 0)$ whenever $(x, 0) \in G$, then $u(z) = v(z)$ at every point $z \in G$ for which some characteristic curve passes through both $z$ and a point $(x, 0) \in G$.
3. (The case where $a$ has degree at most one in $x$) Let $J$ be an interval containing $0$ that is open in $\mathbb{R}$, let $p, q, r : J \to \mathbb{R}$ be continuous, $G = \{(x, t) : t \in J\}$, and $a(x, t) = p(t)\,x + q(t)$, $b(x, t) = r(t)$, $g(x, t) = 0$ on $G$. Put $P(t) = \int_0^t p$, $R(t) = \int_0^t r$ and $h(x, t) = \exp(-P(t))\,x - \int_0^t \exp(-P(s))\,q(s)\,ds$. (i) The characteristic curves on $J$ are exactly those given by $\xi(t) = \exp(P(t))\bigl(\xi_0 + \int_0^t \exp(-P(s))\,q(s)\,ds\bigr)$ with $\xi_0$ real. Then $\xi(0) = \xi_0$, and the only one through the point $(x, t)$ of $G$ is the one with $\xi_0 = h(x, t)$. (ii) $h$ is continuously differentiable, $\partial_2 h + a\,\partial_1 h = 0$ on $G$, and $h(x, 0) = x$ for all $x$. (iii) If $f : \mathbb{R} \to \mathbb{R}$ is continuously differentiable, there is exactly one solution $u$ on $G$ of $\partial_2 u + a\,\partial_1 u = b\,u$ with $u(x, 0) = f(x)$ for all $x$, namely $u(x, t) = \exp(R(t))\,f(h(x, t))$.
:::

## 직관

강물의 속도가 자리와 시각에 따라 다르다고 합시다. 자리 $x$, 시각 $t$에서의 속도가 $a(x, t)$이면, 물을 따라 떠내려가는 나뭇잎의 자리 $\xi(t)$는 $\xi' = a(\xi, t)$를 만족합니다. 이 나뭇잎이 그리는 것이 특성곡선입니다. 나뭇잎을 타고 본 농도 $\varphi(t) = u(\xi(t), t)$는 변수 하나의 함수이고, 연쇄법칙으로 미분하면 $\partial_2 u + a\,\partial_1 u$가 나옵니다. 그래서 편미분방정식이 나뭇잎마다 상미분방정식 하나로 갈라집니다. $b$는 그 자리에서 농도가 늘거나 줄어드는 비율이고, $g$는 밖에서 들어오는 양입니다.

어느 점에서의 값을 알고 싶으면 그 점을 지나는 나뭇잎이 처음에 어디에 있었는지를 찾습니다. (3)의 $h(x, t)$가 바로 그 처음 자리입니다. 처음 자리의 농도 $f(h(x, t))$에, 떠내려오는 동안 곱해진 $\exp(R(t))$를 곱하면 답입니다.

(2)는 초깃값으로 정해지는 점이 어디인지만 말하고, 해가 있다고는 말하지 않습니다. 일반적인 $a$에서는 특성곡선이 초기선에 닿기 전에 끝나거나 여러 갈래로 갈라질 수 있습니다. $a$가 $x$의 일차식이면 특성곡선의 방정식이 1계 선형 방정식이므로 그런 일이 생기지 않습니다.

## 증명

:::idea
특성곡선 위에서 연쇄법칙을 씁니다. (3)에서는 특성곡선을 식으로 구하고, 그 처음 자리 $h$를 직접 편미분해 확인합니다.
:::

:::hint
(3)의 (iii)에서 $\exp(R)\,f(h)$를 편미분하면 $f'(h)$가 붙은 항은 (ii) 때문에 지워집니다.
:::

:::proof
**1의 증명.** $\xi$는 미분가능하므로 연속이고, $\beta$와 $\gamma$는 연속함수의 합성이므로 연속이다. $u$는 연속미분가능하므로 $G$의 모든 점에서 미분가능하고 그 벡터는 $(\partial_1 u, \partial_2 u)$이다([[jacobian-matrix|야코비 행렬]]의 (4)). $t$에서의 값이 $(\xi(t), t)$인 곡선의 미분계수는 $(\xi'(t), 1)$이므로 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $\varphi$는 미분가능하고, $(\xi(t), t)$에서의 값으로
$$
\begin{aligned}
\varphi'(t) &= \xi'(t)\,\partial_1 u + \partial_2 u \\
&= a\,\partial_1 u + \partial_2 u \\
&= b\,u + g \\
&= \beta(t)\,\varphi(t) + \gamma(t)
\end{aligned}
$$
이다. 식은 [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (3)이다.

**2의 증명.** (i) 특성곡선이 $w$를 $t_0$에서, $z$를 $t_1$에서 지난다고 하자. (1)의 식에서 오른쪽은 $\varphi(t_0)$, $\beta$, $\gamma$로 정해지고, $\beta$와 $\gamma$는 해에 기대지 않는다. $u$와 $v$에서 $\varphi(t_0)$의 값이 같으므로 $\varphi(t_1)$의 값도 같다. (ii)는 (i)에서 $w = (x, 0)$으로 둔 것이다.

**3의 증명.** $J$가 열린집합이므로 $G$는 $\mathbb{R}^2$의 열린집합이고, $a$와 $b$는 연속이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $P' = p$, $R' = r$이다. $S(t) = \int_0^t \exp(-P(s))\,q(s)\,ds$로 두면 $S' = \exp(-P)\,q$이다.

(i) $J$ 위의 특성곡선은 정확히 1계 선형 방정식 $y' = p(t)\,y + q(t)$의 $J$ 위의 해 $\xi$로 만든 것이다. [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (2)에서 $x_0 = 0$으로 두면 그 해는 정확히 $\xi = \exp(P)(\xi_0 + S)$이다. $P(0) = S(0) = 0$이므로 $\xi(0) = \xi_0$이다. 이 곡선이 $(x, t)$를 지나는 것은 정확히 $x = \exp(P(t))(\xi_0 + S(t))$일 때, 곧 $\xi_0 = \exp(-P(t))\,x - S(t) = h(x, t)$일 때이다.

(ii) $h$를 편미분하면
$$
\begin{aligned}
\partial_1 h &= \exp(-P(t)), \\
\partial_2 h &= -p(t)\exp(-P(t))\,x \\
&\quad - \exp(-P(t))\,q(t) \\
&= -a(x, t)\exp(-P(t))
\end{aligned}
$$
이다. 둘 다 연속이므로 $h$는 연속미분가능하고 $\partial_2 h + a\,\partial_1 h = 0$이다. $h(x, 0) = x$는 $P(0) = S(0) = 0$에서 나온다.

(iii) $u = \exp(R)\,f(h)$라 하자. 한 변수의 [[chain-rule|연쇄 법칙]]과 곱의 편도함수([[partial-derivative|편도함수와 방향 미분계수]]의 (5))에 의해
$$
\begin{aligned}
\partial_1 u &= \exp(R)\,f'(h)\,\partial_1 h, \\
\partial_2 u &= r\exp(R)\,f(h) \\
&\quad + \exp(R)\,f'(h)\,\partial_2 h
\end{aligned}
$$
이다. 둘 다 연속이므로 $u$는 연속미분가능하다. (ii)에 의해 $\partial_2 u + a\,\partial_1 u = r\,u = b\,u$이고, $u(x, 0) = f(x)$이다. 유일성은 (2)의 (ii)에서 나온다. (i)에 의해 $G$의 모든 점에 대하여 그 점과 어떤 $(\xi_0, 0)$을 함께 지나는 특성곡선이 있기 때문이다.
:::

## 예시와 반례

:::example[속도가 x + 1 이고 농도가 줄어드는 방정식]
$\mathbb{R}^2$에서 $\partial_2 u + (x + 1)\,\partial_1 u = -u$, $u(x, 0) = f(x)$를 풉시다. $f$는 연속미분가능하다고 합시다. (3)에서 $p = q = 1$, $r = -1$이므로 $P(t) = t$, $R(t) = -t$이고
$$
\begin{aligned}
h(x, t) &= \exp(-t)\,x \\
&\quad - \int_0^t \exp(-s)\,ds \\
&= \exp(-t)(x + 1) - 1
\end{aligned}
$$
입니다. 따라서 해는
$$
\begin{aligned}
&u(x, t) = \exp(-t) \\
&\quad \cdot f\bigl(\exp(-t)(x + 1) - 1\bigr)
\end{aligned}
$$
하나입니다. $x = -1$에서는 속도가 $0$이므로 특성곡선이 $x = -1$에 머물고, 그곳에서 $u(-1, t) = \exp(-t)\,f(-1)$입니다.
:::

:::counterexample[속도가 2√|x| 이고 초깃값이 상수함수가 아닌 문제]
$\mathbb{R}^2$에서 $a(x, t) = 2\sqrt{|x|}$, $b = g = 0$이라 합시다. $a$는 연속입니다. $k$가 실수일 때, $t \ge k$에서 $\xi(t) = (t - k)^2$인 것과 $t \le k$에서 $\xi(t) = -(t - k)^2$인 것은 모두 특성곡선이고, 값이 $0$인 상수함수 $\xi$로 만든 것도 특성곡선입니다. $u$가 해이고 $u(x, 0) = f(x)$라 합시다. (1)에 의해 $u$는 특성곡선마다 일정합니다.

상수함수로 만든 특성곡선에서 $u(0, t) = f(0)$입니다. $x > 0$이면 $k = -\sqrt{x}$인 첫째 꼴이 $(x, 0)$과 $(0, -\sqrt{x})$를 지나고, $x < 0$이면 $k = \sqrt{-x}$인 둘째 꼴이 $(x, 0)$과 $(0, \sqrt{-x})$를 지납니다. 어느 쪽이든 $f(x) = f(0)$입니다. 따라서 $f$가 상수함수가 아니면 $\mathbb{R}^2$에서 해가 없습니다. 계수가 연속이라는 것만으로는 해가 있다고 할 수 없습니다.
:::

## 확인 질문

:::check[(3) 에서 수송방정식은 어떤 경우인가?]
$J = \mathbb{R}$, $p = 0$, $q = c$, $r = 0$인 경우입니다. $P = 0$이므로 $h(x, t) = x - ct$이고, 해는 $f(x - ct)$입니다. [[transport-equation|수송방정식]]의 (2)에서 $g$가 영함수인 것과 같습니다.
:::

:::check[특성곡선 위에서 u 가 일정한 것은 언제인가?]
$b$와 $g$가 모두 영함수이면 (1)의 방정식이 $\varphi' = 0$이므로 모든 해가 특성곡선마다 일정합니다. $b$나 $g$가 영함수가 아니면 (1)의 식만큼 변합니다. 위의 예시에서는 특성곡선을 따라 $\exp(-t)$에 비례해 줄어듭니다.
:::
