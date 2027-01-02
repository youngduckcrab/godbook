---
title: 가치함수와 해밀턴–야코비–벨만 방정식
title_en: The Value Function and the Hamilton–Jacobi–Bellman Equation
aliases: [해밀턴–야코비–벨만 방정식, 가치함수, 동적 계획의 원리, 확인 정리, HJB 방정식, Hamilton-Jacobi-Bellman equation, value function, dynamic programming principle, verification theorem]
kind: theorem
field: partial-differential-equations
msc: ["49L25", "49L20", "35D40"]
level: grad
summary: 제어로 얻을 수 있는 가장 작은 비용을 출발점과 출발 시각의 함수로 본 것이 가치함수이다. 비용과 속도가 유계이고 립시츠이면 가치함수는 해밀턴–야코비–벨만 방정식의 유계인 점성해 하나뿐이다. 방정식의 매끄러운 해를 알면 그것이 비용의 하계를 주고, 등호를 이루는 제어가 최적이다.
requires: [viscosity-solution, comparison-principle-for-viscosity-solutions, smooth-solutions-of-the-hamilton-jacobi-equation, linear-control-system, piecewise-c1-function, global-existence-under-global-lipschitz, lipschitz-in-the-state-variable, gronwall-inequality, compact-space, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, continuous-on-compact-is-uniformly-continuous, infimum-exists, continuity-in-metric-spaces, cauchy-schwarz-inequality, norm-in-inner-product-space, chain-rule-along-a-curve, first-order-optimality-and-normal-cone, rn-identifications-and-concatenation, matrix-riccati-differential-equation, finite-horizon-lqr, positive-definite-matrix]
proof: full
sources:
  - ref: liu-zhou-hamilton-jacobi-metric-spaces
    loc: "3.4절, 식 (3.14)–(3.17), Theorem 3.6 과 그 뒤의 글 (p.15–16), Theorem 3.7 과 증명 (p.17), Theorem 3.8 과 증명 (p.18–19), 식 (3.26), Problem 3.4 (p.20)와 풀이 (p.50)"
    checked: original
    note: "출처는 영역을 빠져나갈 때까지의 비용과 가측인 제어를 다루고, 일반 제어계의 동적 계획의 원리는 엄밀한 증명을 생략한 뒤 아이코날 방정식의 경우를 증명한다. 거의 최적인 제어 하나를 이어 붙이는 방법은 같다. 가치함수가 점성해라는 것은 아이코날 방정식에서는 Theorem 3.8 로 증명하고, 일반 제어계의 방정식 (3.26)에서는 연습문제로 두어 풀이에 방법만 적는다. 이 항목은 끝 시각이 정해진 문제와 조각마다 연속인 제어를 다루고 (1)–(5)의 증명을 이 사이트에서 썼다."
  - ref: crandall-ishii-lions-users-guide
    loc: "1절 Example 1.3 (p.5), Example 1.6 (p.6–7)"
    checked: original
    note: "출처는 확률 제어에서 나오는 이계 방정식으로 해밀턴–야코비–벨만 방정식을 소개한다. 이 항목의 방정식은 이계 항이 없는 경우이고, Example 1.3 이 상미분방정식의 최적제어에서 나오는 일계 방정식을 말한다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "§10.2 Hamilton-Jacobi-Bellman equations, 식 (10.4)–(10.8), Theorem 10.1 과 증명 (pp.168–171), §10.3, 식 (10.10)–(10.12) (pp.172–173)"
    checked: original
    note: "출처는 (2)의 식을 (10.4)로 적고, 가치함수가 매끄럽다고 가정하여 방정식을 끌어낸다. Theorem 10.1 의 뒷부분은 (4)에 해당하고, 전미분의 부등식을 궤적 위에서 적분하는 증명도 같다. §10.3 은 이차식을 넣어 리카티 방정식과 되먹임을 얻으며 (5)의 (ii)에 해당한다. 이 항목은 가치함수를 하한으로 정하고, (3)에서 미분가능하지 않은 가치함수를 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $m$은 자연수이고 $T$는 양수이다. $\partial_t$, $\operatorname{grad}_x$와 점 $(x, t)$는 [[smooth-solutions-of-the-hamilton-jacobi-equation|해밀턴–야코비 방정식의 매끄러운 해]]의 것이고, 점성해는 [[viscosity-solution|점성해]]의 것이다. 조각마다 연속인 곡선과 그 적분은 [[linear-control-system|선형 제어계]]의 것이다.

**제어와 궤적.** $\mathsf{A} \subseteq \mathbb{R}^m$은 공집합이 아닌 닫힌집합이고, $b : \mathbb{R}^n \times \mathsf{A} \to \mathbb{R}^n$, $\ell : \mathbb{R}^n \times \mathsf{A} \to \mathbb{R}$, $g : \mathbb{R}^n \to \mathbb{R}$는 [[continuity-in-metric-spaces|연속]]이다. $0 \le t < s \le T$일 때, 값이 모두 $\mathsf{A}$에 드는 $[t, s]$ 위의 조각마다 연속인 곡선 $\alpha$를 $[t, s]$ 위의 **제어**라 한다. 유한 개의 점에서는 값이 없어도 된다. $x \in \mathbb{R}^n$이고 연속인 곡선 $X : [t, s] \to \mathbb{R}^n$이 모든 $r \in [t, s]$에서
$$
X(r) = x + \int_t^r b(X(\tau), \alpha(\tau))\,d\tau
$$
를 만족하면 $X$를 $\alpha$와 $(x, t)$에 대한 **궤적**이라 한다.

**비용과 가치함수.** $\alpha$가 $[t, T]$ 위의 제어이고 $X$가 $\alpha$와 $(x, t)$에 대한 궤적일 때
$$
\begin{aligned}
&J(\alpha, X) \\
&\ = \int_t^T \ell(X(r), \alpha(r))\,dr + g(X(T))
\end{aligned}
$$
를 **비용**이라 한다. (1)–(3)에서는 다음 **표준 가정**을 둔다. $\mathsf{A}$는 콤팩트이고, $0$ 이상인 실수 $M_b$, $M_\ell$, $M_g$, $C$가 있어 모든 $x$, $y \in \mathbb{R}^n$과 $a \in \mathsf{A}$에서
$$
\begin{gathered}
\lVert b(x, a) \rVert \le M_b, \\
|\ell(x, a)| \le M_\ell, \quad |g(x)| \le M_g, \\
\lVert b(x, a) - b(y, a) \rVert \le C\lVert x - y \rVert, \\
|\ell(x, a) - \ell(y, a)| \le C\lVert x - y \rVert, \\
|g(x) - g(y)| \le C\lVert x - y \rVert
\end{gathered}
$$
이다. 이때 아래 증명의 처음에서 보이듯이 제어와 $(x, t)$마다 궤적이 정확히 하나 있다. 그 비용을 $J(x, t; \alpha)$로 쓰고, $0 \le t < T$에서
$$
\begin{aligned}
&V(x, t) = \inf\,\{J(x, t; \alpha) : \\
&\quad \alpha \text{는 } [t, T] \text{ 위의 제어}\}
\end{aligned}
$$
로, $V(x, T) = g(x)$로 정한 $V : \mathbb{R}^n \times [0, T] \to \mathbb{R}$를 **가치함수**라 한다. 또 $x$, $p \in \mathbb{R}^n$에서
$$
\begin{aligned}
&H(x, p) \\
&\ = \max_{a \in \mathsf{A}} \bigl(-\langle b(x, a), p \rangle - \ell(x, a)\bigr)
\end{aligned}
$$
로 둔다. 방정식
$$
-\partial_t v + H(x, \operatorname{grad}_x v) = 0
$$
을 **해밀턴–야코비–벨만 방정식**이라 한다. 이 방정식의 점성해는 $O = \mathbb{R}^n \times (0, T)$에서 $\Phi((x, t), r, (p, \tau)) = -\tau + H(x, p)$로 둔 $\Phi = 0$의 점성해이다.

다음이 성립한다.

1. (유계와 립시츠) 표준 가정을 둔다. $|V| \le M_\ell T + M_g$이다. $K = C(T + 1)\exp(CT)$라 하면 모든 $x$, $y \in \mathbb{R}^n$과 $t$, $s \in [0, T]$에서
   $$
   \begin{aligned}
   &|V(x, t) - V(y, s)| \le K\lVert x - y \rVert \\
   &\quad + (M_\ell + KM_b)|t - s|
   \end{aligned}
   $$
   이다.
2. (동적 계획의 원리) 표준 가정을 둔다. $0 \le t < s \le T$이고 $x \in \mathbb{R}^n$이면, $\alpha$가 $[t, s]$ 위의 제어이고 $X$가 $\alpha$와 $(x, t)$에 대한 궤적일 때의
   $$
   \begin{aligned}
   &\int_t^s \ell(X(r), \alpha(r))\,dr \\
   &\quad + V(X(s), s)
   \end{aligned}
   $$
   전체의 집합의 하한은 $V(x, t)$이다.
3. (점성해) 표준 가정을 둔다. $V$는 $\mathbb{R}^n \times [0, T]$에서 연속이고 유계이며, $V(\cdot, T) = g$이고, $\mathbb{R}^n \times (0, T)$에서 해밀턴–야코비–벨만 방정식의 점성해이다. 거꾸로 이 성질을 모두 갖는 함수는 $V$ 하나뿐이다.
4. (확인 정리) 표준 가정을 두지 않는다. 함수 $v : \mathbb{R}^n \times [0, T] \to \mathbb{R}$가 연속이고, $\mathbb{R}^n \times (0, T)$에서 연속미분가능하며, $v(\cdot, T) = g$이고, 모든 $(x, t) \in \mathbb{R}^n \times (0, T)$와 $a \in \mathsf{A}$에서
   $$
   \begin{aligned}
   &\partial_t v(x, t) \\
   &\ + \langle b(x, a), \operatorname{grad}_x v(x, t) \rangle \\
   &\ + \ell(x, a) \ge 0
   \end{aligned}
   $$
   이라 하자. $0 \le t < T$, $x \in \mathbb{R}^n$이라 하자.
   - (i) $\alpha$가 $[t, T]$ 위의 제어이고 $X$가 $\alpha$와 $(x, t)$에 대한 궤적이면 $J(\alpha, X) \ge v(x, t)$이다.
   - (ii) $\alpha_*$가 $[t, T]$ 위의 제어이고 $X_*$가 $\alpha_*$와 $(x, t)$에 대한 궤적이며, 유한 개의 점을 뺀 모든 $r \in (t, T)$에서 위의 부등식이 점 $(X_*(r), r)$과 $a = \alpha_*(r)$에서 등호이면, $J(\alpha_*, X_*) = v(x, t)$이다. 따라서 $v(x, t)$는 비용의 최솟값이고 $\alpha_*$가 그것을 이룬다.
5. (두 예)
   - (i) (빠르기가 $1$ 이하인 이동) $m = n$, $\mathsf{A} = \{a : \lVert a \rVert \le 1\}$, $b(x, a) = a$, $\ell = 0$이고 $g$가 유계이고 립시츠이면 $H(x, p) = \lVert p \rVert$이고
     $$
     \begin{aligned}
     &V(x, t) = \min\,\{g(y) : \\
     &\quad \lVert y - x \rVert \le T - t\}
     \end{aligned}
     $$
     이다.
   - (ii) (선형 이차 문제) $A$, $B$, $Q$, $F$, $R$, $P$가 [[finite-horizon-lqr|유한 구간의 선형 이차 최적제어]]의 것이고 $\mathsf{A} = \mathbb{R}^m$, $b(x, a) = Ax + Ba$, $\ell(x, a) = \langle Qx, x \rangle + \langle Ra, a \rangle$, $g(x) = \langle Fx, x \rangle$이면, $v(x, t) = \langle P(t)x, x \rangle$는 (4)의 가정을 만족하고, 등호는 정확히 $a = -R^{-1}B^TP(t)x$일 때이다.
:::

:::english
Let $n$, $m$ be natural numbers and $T > 0$. Let $\mathsf{A} \subseteq \mathbb{R}^m$ be a nonempty closed set and let $b : \mathbb{R}^n \times \mathsf{A} \to \mathbb{R}^n$, $\ell : \mathbb{R}^n \times \mathsf{A} \to \mathbb{R}$, $g : \mathbb{R}^n \to \mathbb{R}$ be continuous. For $0 \le t < s \le T$, a **control** on $[t, s]$ is a piecewise continuous curve $\alpha$ on $[t, s]$ with values in $\mathsf{A}$ (possibly undefined at finitely many points). A continuous $X : [t, s] \to \mathbb{R}^n$ with $X(r) = x + \int_t^r b(X(\tau), \alpha(\tau))\,d\tau$ for all $r \in [t, s]$ is a **trajectory** for $\alpha$ and $(x, t)$. For a control $\alpha$ on $[t, T]$ with trajectory $X$, the **cost** is $J(\alpha, X) = \int_t^T \ell(X(r), \alpha(r))\,dr + g(X(T))$.

In (1)–(3) we make the **standard assumptions**: $\mathsf{A}$ is compact, and there are $M_b, M_\ell, M_g, C \ge 0$ with $\lVert b \rVert \le M_b$, $|\ell| \le M_\ell$, $|g| \le M_g$, and $b(\cdot, a)$, $\ell(\cdot, a)$, $g$ are $C$-Lipschitz for every $a \in \mathsf{A}$. Then every control and every $(x, t)$ have exactly one trajectory; write $J(x, t; \alpha)$ for its cost. The **value function** $V : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ is $V(x, t) = \inf\{J(x, t; \alpha) : \alpha \text{ a control on } [t, T]\}$ for $0 \le t < T$ and $V(x, T) = g(x)$. Put $H(x, p) = \max_{a \in \mathsf{A}} (-\langle b(x, a), p \rangle - \ell(x, a))$. The equation $-\partial_t v + H(x, \operatorname{grad}_x v) = 0$ is the **Hamilton–Jacobi–Bellman equation**; its viscosity solutions are those of $\Phi = 0$ on $O = \mathbb{R}^n \times (0, T)$ with $\Phi((x, t), r, (p, \tau)) = -\tau + H(x, p)$. The following hold.

1. (Bounds and Lipschitz continuity) Under the standard assumptions $|V| \le M_\ell T + M_g$, and with $K = C(T + 1)\exp(CT)$, $|V(x, t) - V(y, s)| \le K\lVert x - y \rVert + (M_\ell + KM_b)|t - s|$ for all $x, y \in \mathbb{R}^n$, $t, s \in [0, T]$.
2. (Dynamic programming principle) Under the standard assumptions, if $0 \le t < s \le T$ and $x \in \mathbb{R}^n$, then $V(x, t)$ is the infimum of $\int_t^s \ell(X(r), \alpha(r))\,dr + V(X(s), s)$ over all controls $\alpha$ on $[t, s]$ with trajectory $X$ for $\alpha$ and $(x, t)$.
3. (Viscosity solution) Under the standard assumptions $V$ is continuous and bounded on $\mathbb{R}^n \times [0, T]$, $V(\cdot, T) = g$, and $V$ is a viscosity solution of the Hamilton–Jacobi–Bellman equation on $\mathbb{R}^n \times (0, T)$. Conversely, $V$ is the only function with all these properties.
4. (Verification theorem) Without the standard assumptions, let $v : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ be continuous, continuously differentiable on $\mathbb{R}^n \times (0, T)$, with $v(\cdot, T) = g$ and $\partial_t v(x, t) + \langle b(x, a), \operatorname{grad}_x v(x, t) \rangle + \ell(x, a) \ge 0$ for all $(x, t) \in \mathbb{R}^n \times (0, T)$ and $a \in \mathsf{A}$. Let $0 \le t < T$ and $x \in \mathbb{R}^n$. (i) If $\alpha$ is a control on $[t, T]$ and $X$ a trajectory for $\alpha$ and $(x, t)$, then $J(\alpha, X) \ge v(x, t)$. (ii) If $\alpha_*$ is a control on $[t, T]$ and $X_*$ a trajectory for $\alpha_*$ and $(x, t)$ such that, for all $r \in (t, T)$ except finitely many, equality holds in the inequality at the point $(X_*(r), r)$ with $a = \alpha_*(r)$, then $J(\alpha_*, X_*) = v(x, t)$. Hence $v(x, t)$ is the minimum of the cost and $\alpha_*$ attains it.
5. (Two examples) (i) (Motion with speed at most $1$) If $m = n$, $\mathsf{A} = \{a : \lVert a \rVert \le 1\}$, $b(x, a) = a$, $\ell = 0$ and $g$ is bounded and Lipschitz, then $H(x, p) = \lVert p \rVert$ and $V(x, t) = \min\{g(y) : \lVert y - x \rVert \le T - t\}$. (ii) (The linear quadratic problem) Let $A$, $B$, $Q$, $F$, $R$, $P$ be as in the finite-horizon linear quadratic regulator, $\mathsf{A} = \mathbb{R}^m$, $b(x, a) = Ax + Ba$, $\ell(x, a) = \langle Qx, x \rangle + \langle Ra, a \rangle$, $g(x) = \langle Fx, x \rangle$. Then $v(x, t) = \langle P(t)x, x \rangle$ satisfies the assumptions of (4), with equality exactly for $a = -R^{-1}B^TP(t)x$.
:::

## 직관

시각 $t$에 $x$에 있는 사람이 $T$까지 가장 싸게 움직이려고 합니다. 제어 하나하나를 모두 비교하는 것은 무한히 많은 곡선을 비교하는 일입니다. 벨만의 생각은 지금의 결정과 나머지를 나누는 것입니다. 아주 짧은 동안 $a$로 움직이고 그 뒤로는 가장 잘 움직인다면 전체 비용은 그동안의 비용과 새 위치에서의 $V$의 합입니다. 나머지를 가장 잘하는 방법은 거기까지 어떻게 왔는지와 상관이 없습니다. 이것이 (2)입니다.

(2)를 짧은 시각 $h$에 쓰고 $h$로 나누면 $0 = \min_a(\partial_t V + \langle b(x, a), \nabla V \rangle + \ell(x, a))$입니다. 부호를 바꾸면 해밀턴–야코비–벨만 방정식입니다. 무한히 많은 곡선에 대한 최소화가 점마다의 $a$에 대한 최소화로 바뀌었습니다.

[[hopf-lax-formula|호프–랙스 공식]]은 시각 $0$의 값에서 출발해 앞으로 갔고, 여기서는 시각 $T$의 값에서 출발해 거꾸로 갑니다. 그래서 $\partial_t$ 앞의 부호가 다릅니다. 시각을 뒤집으면 [[comparison-principle-for-viscosity-solutions|비교 원리]]의 방정식이 됩니다. 부호를 마음대로 바꿀 수 없다는 것은 점성해의 (4)에서 보았습니다.

(3)과 (4)는 쓰임이 다릅니다. (3)은 $V$가 미분가능하지 않아도 성립하는 대신 비용과 속도가 유계라고 가정합니다. 공식을 모르는 문제에서 방정식을 풀어 $V$를 계산할 수 있다는 근거입니다. (4)는 매끄러운 해를 이미 찾은 경우의 도구이고 유계일 필요가 없습니다. 최적인 제어가 있다는 것은 (3)에서는 말하지 않습니다. $V$는 하한일 뿐입니다.

## 증명

:::idea
궤적은 처음 값에 립시츠로 기대고, 제어는 이어 붙이거나 자를 수 있다. 여기서 (1)과 (2)가 나온다. (3)은 (2)에서 $V$의 차를 시험함수의 차로 바꾼 것이고, (4)는 $v$를 궤적 위에서 미분해 적분한 것이다.
:::

:::hint
(2)에서 한쪽은 제어를 $[t, s]$로 자르고, 다른 쪽은 $X(s)$에서 출발하는 거의 최적인 제어를 하나 이어 붙이세요.
:::

:::hint
(3)의 초해 조건은 거짓이라고 하세요. 그러면 $(x, t)$ 가까이에서 모든 $a$에 대해 한꺼번에 같은 양만큼 부등식이 어긋나고, 어떤 제어로도 그 둘레를 $h$ 동안 벗어나지 못합니다.
:::

:::proof
**궤적의 존재와 유일성.** 표준 가정을 둔다. $\alpha$가 $[t, s]$ 위의 제어이면 분할이 있어, 작은 구간마다 $\alpha$는 그 닫힌구간 위의 연속인 곡선 $\alpha_i$와 안쪽의 유한 개의 점을 빼고 같다. $\mathsf{A}$는 닫힌집합이므로 $\alpha_i$의 값은 모두 $\mathsf{A}$에 든다. 작은 구간에서 궤적의 식은 미분방정식 $X' = b(X, \alpha_i(r))$과 같고, 오른쪽은 연속이며 상태 변수에 대하여 $C$-립시츠이므로 처음 값마다 해가 정확히 하나 있다([[global-existence-under-global-lipschitz|전역 립시츠이면 전역 해가 있다]]의 (1), (2)). 왼쪽 구간부터 차례로 이으면 궤적이 정확히 하나 있다. 같은 까닭으로, 궤적을 $[t, r]$로 자른 것은 자른 제어의 궤적이고, 두 제어를 이어 붙인 제어의 궤적은 이어 붙인 궤적이다. 또 $r \le r'$이면 $\lVert X(r') - X(r) \rVert \le M_b(r' - r)$이다(선형 제어계의 (6)의 (iii)).

**1의 증명.** 모든 제어에서 $|J(x, t; \alpha)| \le M_\ell T + M_g$이므로 $V$가 정해지고 첫 부등식이 성립한다. $t < T$이고 $\alpha$가 $[t, T]$ 위의 제어이며 $X$, $Y$가 $(x, t)$, $(y, t)$에 대한 궤적이라 하자. $\psi(r) = \lVert X(r) - Y(r) \rVert$은 $\psi(r) \le \lVert x - y \rVert + \int_t^r C\psi$를 만족하므로 [[gronwall-inequality|그론월 부등식]]의 (1)에 의해 $\psi(r) \le \lVert x - y \rVert\exp(CT)$이다. 따라서
$$
\begin{aligned}
&|J(x, t; \alpha) - J(y, t; \alpha)| \\
&\ \le \int_t^T C\psi + C\psi(T) \\
&\ \le K\lVert x - y \rVert
\end{aligned}
$$
이다. 제어마다 $J$의 차가 이 수 이하이므로 하한의 차도 그렇다. 곧 $|V(x, t) - V(y, t)| \le K\lVert x - y \rVert$이고, $C \le K$이므로 $t = T$에서도 성립한다. 시각에 대한 부분은 (2) 뒤에 보인다.

**2의 증명.** 진술의 하한을 $I$라 하자. $s = T$이면 정의이다. $s < T$라 하자.

$\alpha$가 $[t, T]$ 위의 제어이고 $X$가 그 궤적이면, $[s, T]$로 자른 것은 $(X(s), s)$에서 출발하는 제어와 궤적이므로
$$
\begin{aligned}
&J(x, t; \alpha) \ge \int_t^s \ell(X, \alpha)\,dr \\
&\quad + V(X(s), s) \ge I
\end{aligned}
$$
이다. 따라서 $V(x, t) \ge I$이다. 거꾸로 $\alpha$가 $[t, s]$ 위의 제어이고 $X$가 그 궤적이며 $\varepsilon > 0$이라 하자. $J(X(s), s; \beta) \le V(X(s), s) + \varepsilon$인 $[s, T]$ 위의 제어 $\beta$를 하나 잡아 $\alpha$에 이어 붙이면
$$
\begin{aligned}
&V(x, t) \le \int_t^s \ell(X, \alpha)\,dr \\
&\quad + V(X(s), s) + \varepsilon
\end{aligned}
$$
이다. $\varepsilon$과 $\alpha$는 임의이므로 $V(x, t) \le I$이다.

**1의 나머지.** $t < s$라 하자. (2)의 집합의 원소는 모두 $V(x, s)$와의 차가 $M_\ell(s - t) + K\lVert X(s) - x \rVert \le (M_\ell + KM_b)(s - t)$ 이하이다. 따라서 하한 $V(x, t)$도 그렇다. 공간변수에 대한 부등식과 합치면 (1)이다.

**3의 증명.** (1)에 의해 $V$는 연속이고 유계이다. $\mathsf{A}$는 콤팩트이므로 $H$의 최댓값이 있다. 모든 $a$에서
$$
\begin{aligned}
&\bigl|\langle b(x, a) - b(y, a), p \rangle \\
&\qquad + \ell(x, a) - \ell(y, a)\bigr| \\
&\quad \le C(1 + \lVert p \rVert)\lVert x - y \rVert
\end{aligned}
$$
이고 $|\langle b(x, a), p - q \rangle| \le M_b\lVert p - q \rVert$이므로
$$
\begin{aligned}
&|H(x, p) - H(y, p)| \\
&\quad \le C(1 + \lVert p \rVert)\lVert x - y \rVert, \\
&|H(x, p) - H(x, q)| \le M_b\lVert p - q \rVert
\end{aligned}
$$
이다. 곧 $H$는 비교 원리의 (H1)과 (H2)를 만족한다.

$(x, t) \in \mathbb{R}^n \times (0, T)$라 하고 $\varphi$를 $(x, t)$에서의 시험함수라 하자. $(y, s)$가 $\varphi$의 정의역에 들고 $a \in \mathsf{A}$일 때
$$
\begin{aligned}
&\Lambda(y, s, a) = \partial_t\varphi(y, s) \\
&\quad + \langle b(y, a), \operatorname{grad}_x\varphi(y, s) \rangle + \ell(y, a)
\end{aligned}
$$
로 둔다. $\Lambda$는 연속이고, 부분해의 조건은 모든 $a$에서 $\Lambda(x, t, a) \ge 0$이라는 것, 초해의 조건은 $\Lambda(x, t, a) \le 0$인 $a$가 있다는 것이다. $\alpha$가 $[t, t + h]$ 위의 제어이고 그 궤적 $X$에 대하여 $(X(r), r)$가 모두 $\varphi$의 정의역에 들면, 연쇄법칙과 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (6)에 의해
$$
\begin{aligned}
&\varphi(X(t + h), t + h) - \varphi(x, t) \\
&\ = \int_t^{t+h} \Lambda(X(r), r, \alpha(r))\,dr \\
&\qquad - \int_t^{t+h} \ell(X(r), \alpha(r))\,dr
\end{aligned}
$$
이다. 이것을 (가)라 하자.

(부분해) $V - \varphi$가 $(x, t)$에서 극대라 하고 $a \in \mathsf{A}$라 하자. 값이 늘 $a$인 제어와 그 궤적 $X$를 쓰면 작은 $h > 0$에서 (2)에 의해
$$
\begin{aligned}
&\varphi(x, t) - \varphi(X(t + h), t + h) \\
&\ \le V(x, t) - V(X(t + h), t + h) \\
&\ \le \int_t^{t+h} \ell(X(r), a)\,dr
\end{aligned}
$$
이다. (가)에 의해 $\int_t^{t+h} \Lambda(X(r), r, a)\,dr \ge 0$이고, $h$로 나누고 $h \to 0$으로 보내면 $\Lambda(x, t, a) \ge 0$이다.

(초해) $V - \varphi$가 $(x, t)$에서 극소인데 모든 $a$에서 $\Lambda(x, t, a) > 0$이라 하자. 콤팩트 집합 $\mathsf{A}$ 위의 최솟값을 $2c$라 하면 $c > 0$이다. $\Lambda$는 $(x, t)$ 둘레의 작은 닫힌 공과 $\mathsf{A}$의 곱에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로, 양수 $\delta$가 있어 $\lVert y - x \rVert \le \delta$, $|s - t| \le \delta$이면 모든 $a \in \mathsf{A}$에서 $\Lambda(y, s, a) \ge c$이고 $(V - \varphi)(y, s) \ge (V - \varphi)(x, t)$이다. $h > 0$을 $h \le \delta$, $M_bh \le \delta$, $t + h < T$가 되게 잡는다. $[t, t + h]$ 위의 어떤 제어 $\alpha$에서도 궤적은 $\lVert X(r) - x \rVert \le M_bh \le \delta$를 만족하므로, (가)에 의해
$$
\begin{aligned}
&V(X(t + h), t + h) - V(x, t) \\
&\ \ge \varphi(X(t + h), t + h) - \varphi(x, t) \\
&\ \ge ch - \int_t^{t+h} \ell(X(r), \alpha(r))\,dr
\end{aligned}
$$
이다. 따라서 (2)의 집합($s = t + h$)의 모든 원소가 $V(x, t) + ch$ 이상이고, 하한이 $V(x, t)$라는 것에 어긋난다.

(유일성) $v$가 진술의 성질을 모두 갖는다고 하자. $0 \le t < T$에서 $\tilde v(x, t) = v(x, T - t)$, $\tilde V(x, t) = V(x, T - t)$로 둔다. $\varphi$가 $(x, t)$에서의 시험함수이면 $\varphi(y, T - s)$는 $(x, T - t)$에서의 시험함수이고, 그 $\partial_t$의 값은 부호가 바뀌고 $\operatorname{grad}_x$의 값은 그대로이다. 그러므로 $\tilde v$와 $\tilde V$는 $E_T$ 위에서
$$
\partial_t w + H(x, \operatorname{grad}_x w) = 0
$$
의 초깃값이 $g$인 점성해이다. 둘 다 유계이고 (1)에 의해 $\tilde V$는 $x$에 대해 $K$-립시츠이므로, [[comparison-principle-for-viscosity-solutions|점성해의 비교 원리]]의 (3)에 의해 $\tilde v = \tilde V$이다. 곧 $0 < t \le T$에서 $v = V$이고, 연속이므로 $t = 0$에서도 같다.

**4의 증명.** $X$가 $\alpha$와 $(x, t)$에 대한 궤적이라 하자. $f(r) = v(X(r), r)$는 $[t, T]$에서 연속이다. $\varepsilon > 0$이 작을 때 $[t + \varepsilon, T - \varepsilon]$에서 $f$는 조각마다 연속미분가능하고, 유한 개의 점을 뺀 모든 $r$에서
$$
\begin{aligned}
&f'(r) = \partial_t v(X(r), r) \\
&\ + \langle b(X(r), \alpha(r)), \\
&\qquad\quad \operatorname{grad}_x v(X(r), r) \rangle \\
&\ \ge -\ell(X(r), \alpha(r))
\end{aligned}
$$
이다([[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)). 적분하면
$$
\begin{aligned}
&f(T - \varepsilon) - f(t + \varepsilon) \\
&\ \ge -\int_{t+\varepsilon}^{T-\varepsilon} \ell(X(r), \alpha(r))\,dr
\end{aligned}
$$
이다. $\varepsilon \to 0$으로 보내면 $g(X(T)) - v(x, t) \ge -\int_t^T \ell(X, \alpha)\,dr$, 곧 $J(\alpha, X) \ge v(x, t)$이다. (ii)에서는 모든 부등호가 등호이므로 $J(\alpha_*, X_*) = v(x, t)$이고, (i)에 의해 이것이 최솟값이다.

**5의 증명.** (i) 표준 가정이 성립한다($M_b = 1$, $M_\ell = 0$). $\max_{\lVert a \rVert \le 1}(-\langle a, p \rangle) = \lVert p \rVert$이다([[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]). $t = T$이면 정의이다. $t < T$이면 모든 궤적에서 $\lVert X(T) - x \rVert \le T - t$이므로 비용 $g(X(T))$는 진술의 최솟값 이상이다. 그 최솟값은 콤팩트 집합 위의 연속함수의 최솟값이므로 있고, 그것을 이루는 $y$에 대하여 값이 늘 $(y - x)/(T - t)$인 제어의 궤적은 $X(T) = y$를 만족한다.

(ii) $P$는 미분가능하고 $P'$은 [[matrix-riccati-differential-equation|리카티 미분방정식]]에 의해 연속이므로 $v$는 연속미분가능하고, $v(x, T) = \langle Fx, x \rangle$이다. $P(t)$는 대칭이므로 $\operatorname{grad}_x v(x, t) = 2P(t)x$이다. $G = BR^{-1}B^T$, $k = R^{-1}B^TP(t)x$라 하면 $P' = -A^TP - PA + PGP - Q$이므로
$$
\begin{aligned}
&\partial_t v + \langle Ax + Ba, 2Px \rangle \\
&\qquad + \langle Qx, x \rangle + \langle Ra, a \rangle \\
&\ = \langle PGPx, x \rangle \\
&\qquad + 2\langle B^TPx, a \rangle + \langle Ra, a \rangle \\
&\ = \langle Rk, k \rangle + 2\langle Rk, a \rangle + \langle Ra, a \rangle \\
&\ = \langle R(a + k), a + k \rangle
\end{aligned}
$$
이다. $R$는 양의 정부호이므로 이것은 $0$ 이상이고, $0$인 것은 정확히 $a = -k$일 때이다.
:::

## 예시와 반례

:::example[가장 가까운 집까지]
(5)의 (i)에서 $n = 1$, $g(y) = \min\{|y|, 1\}$이라 합시다. $V(x, t)$는 $|y - x| \le T - t$에서의 $g$의 최솟값이므로 $\min\{\max\{|x| - (T - t), 0\}, 1\}$입니다. $|x| \le T - t$이면 원점에 닿을 수 있어 $0$이고, 그보다 멀면 곧장 원점 쪽으로 가는 것이 가장 좋습니다. $|x| \ge T - t + 1$이면 무엇을 해도 비용이 $1$입니다. 이때는 최적제어가 하나가 아닙니다.
:::

:::example[방향을 고르는 데 차이가 없는 점]
$n = 1$, $g(y) = \max\{-|y|, -1\}$이면 원점에서 멀어질수록 비용이 작습니다. $(0, t)$에서 $0 < T - t < 1$이면 왼쪽으로 가도 오른쪽으로 가도 비용이 $-(T - t)$입니다. $0$에 가까운 $x$에서 $V(x, t) = -|x| - (T - t)$이므로 $V$는 $(0, t)$에서 미분가능하지 않습니다. (4)를 쓸 수 없고 (3)은 그대로 성립합니다.
:::

:::counterexample[하한을 이루는 제어가 없다]
표준 가정이 있어도 최적제어가 없을 수 있습니다. $n = m = 1$, $\mathsf{A} = \{-1, 1\}$, $T = 1$, $b(x, a) = a$, $\ell(x, a) = \min\{|x|, 1\}$, $g = 0$이라 하고 $(0, 0)$에서 출발합니다. $[0, 1]$을 $k$개로 똑같이 나누어 작은 구간마다 반씩 $1$과 $-1$을 쓰면 $|X| \le \tfrac{1}{2k}$이므로 비용은 $\tfrac{1}{2k}$ 이하이고, $V(0, 0) = 0$입니다. 비용이 $0$이면 연속함수 $X$가 늘 $0$이어야 하는데, $X$는 유한 개의 점을 뺀 모든 점에서 미분계수가 $1$이거나 $-1$이므로 그럴 수 없습니다.
:::

## 확인 질문

:::check[(4)에서 v가 모든 점에서 부등식만 만족하고 등호를 이루는 제어를 찾지 못했다면 무엇을 알 수 있는가?]
(4)의 (i)은 그대로 성립하므로 $v(x, t)$는 모든 비용의 하계입니다. 표준 가정이 있으면 $v \le V$입니다. 어떤 제어의 비용이 $v(x, t) + \varepsilon$ 이하인 것을 알면, 그 제어가 최적에서 $\varepsilon$ 이상 벗어나지 않는다는 보증이 됩니다.
:::

:::check[방정식을 ∂_t v − H(x, grad_x v) = 0으로 적으면 V는 여전히 점성해인가?]
일반적으로 아닙니다. $\Phi$의 부호가 바뀌었기 때문입니다. 위의 예 "방향을 고르는 데 차이가 없는 점"에서 $V$는 $(0, t)$ 가까이에서 $-|x| - (T - t)$이고 $H(x, p) = |p|$입니다. 시험함수 $\varphi = -(T - t)$와의 차는 $(0, t)$에서 극대인데 $\partial_t\varphi - |\partial_1\varphi| = 1 > 0$이므로 부분해의 조건이 깨집니다.
:::
