---
title: 닫힌 부분공간으로 좁힌 약한 문제
title_en: A Weak Problem Restricted to a Closed Subspace
aliases: [에너지 내적, 에너지 노름, 에너지 사영, energy inner product, energy norm, energy projection]
kind: theorem
field: functional-analysis
msc: ["47A07", "46C05", "65N30"]
level: undergrad
summary: "대칭이고 강압적인 형식을 내적으로 보면, 닫힌 부분공간으로 좁힌 약한 문제의 해는 전체 공간의 해를 그 내적으로 직교사영한 것이다. 범함수의 값의 차는 상태와 수반 상태에서 사영이 없애는 부분끼리의 형식의 값으로 오차 없이 적히고, 공간을 좁히면 컴플라이언스는 커지지 않는다."
requires: [hilbert-space, normed-space, banach-space, space-of-bounded-operators, inner-product-space, norm-in-inner-product-space, orthogonal-decomposition-of-a-hilbert-space, lax-milgram-theorem, differentiable-family-of-weak-problems, adjoint-state, finitely-supported-and-null-functions, lp-space-on-a-set]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "3장 Galerkin approach for elliptic problems, Theorem 3.1 (p.25), Lemma 3.2 와 증명, 식 (3.3) (p.26), Theorem 3.3 과 증명 (pp.26–27), 그 뒤의 문단 (p.27), Lemma 3.4 와 증명 (pp.27–28)"
    checked: original
    note: "Theorem 3.1 이 (3)의 첫 문장이고, 식 (3.3)이 좁힌 문제의 해가 에너지 사영이라는 것이다. Theorem 3.3 은 전체 공간에서의 최소 성질이다. Theorem 3.3 뒤의 문단은 대칭인 형식이 내적이고 좁힌 문제의 해가 그 내적으로 가장 가까운 점이라고 적는다. Lemma 3.4 의 증명은 상태의 차와 수반 문제의 해에서 부분공간의 벡터를 뺀 것의 형식의 값을 쓰는데, (4)의 등식이 그 계산에서 부분공간의 벡터를 수반 상태의 사영으로 둔 것이다. 출처는 유한요소법의 오차를 어림하는 데 쓰고, 부분공간은 대개 유한차원이다. 대칭이 아닌 형식도 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 실수 위의 [[hilbert-space|힐베르트 공간]]이다. 쌍선형 형식과 약한 문제의 해는 [[differentiable-family-of-weak-problems|매개변수를 갖는 약한 문제의 미분]], 유계와 강압적은 [[lax-milgram-theorem|랙스–밀그램 정리]], 컴플라이언스는 [[adjoint-state|수반 상태]]의 것이고, $\mathscr{L}(H, \mathbb{R})$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이다.

$a$는 $H$ 위의 쌍선형 형식이고, 양의 실수 $c$, $C$가 있어 모든 $v, w \in H$에서
$$
\begin{aligned}
a(v, w) &= a(w, v), \\
|a(v, w)| &\le C\, \lVert v \rVert\, \lVert w \rVert, \\
a(v, v) &\ge c\, \lVert v \rVert^2
\end{aligned}
$$
라 하자. $W$는 $H$의 닫힌 부분공간이고 $\ell \in \mathscr{L}(H, \mathbb{R})$이다. $u_0 \in H$는 전체 공간의 약한 문제의 해, 곧 모든 $v \in H$에서 $a(u_0, v) = \ell(v)$인 벡터이다.

1. (에너지 내적) $a$는 벡터공간 $H$ 위의 [[inner-product-space|내적]]이다. 이 내적을 **에너지 내적**이라 하고 [[norm-in-inner-product-space|그것이 정하는 노름]]을 $\lVert v \rVert_a = \sqrt{a(v, v)}$로 쓰며 **에너지 노름**이라 한다. 모든 $v \in H$에서
   $$
   c\, \lVert v \rVert^2 \le \lVert v \rVert_a^2 \le C\, \lVert v \rVert^2
   $$
   이다. 에너지 내적을 준 $H$도 힐베르트 공간이고, $H$의 부분집합이 닫힌집합인지와 수열이 수렴하는지는 두 노름에서 같다.

**에너지 사영.** (1)에 의해, 에너지 내적으로 $W$에 [[orthogonal-decomposition-of-a-hilbert-space|직교사영]]하는 사상 $P : H \to H$가 있다. 곧 $Pv$는 $Pv \in W$이고 모든 $w \in W$에서 $a(v - Pv, w) = 0$인 하나뿐인 벡터이다. $P$를 $W$로의 **에너지 사영**이라 한다.

2. (에너지 사영의 성질) $v, g \in H$라 하자.
   - (i) $P$는 선형이다. $Pv = v$인 것은 정확히 $v \in W$일 때이고, $Pv = 0_H$인 것은 정확히 모든 $w \in W$에서 $a(v, w) = 0$일 때이다.
   - (ii) $a(v - Pv, g) = a(v - Pv, g - Pg)$이고 $\lVert v \rVert_a^2 = \lVert Pv \rVert_a^2 + \lVert v - Pv \rVert_a^2$이다. 모든 $w \in W$에서 $\lVert v - Pv \rVert_a \le \lVert v - w \rVert_a$이다.
   - (iii) 실수 $\kappa \ge 0$이 모든 $w \in W$에서 $|a(v, w)| \le \kappa\, \lVert w \rVert_a$를 만족하면 $\lVert Pv \rVert_a \le \kappa$이다.
   - (iv) $y \in H$이고 $y - v \in W$이면 $v - Pv = y - Py$이다.
3. (좁힌 문제) 모든 $w \in W$에서 $a(u_W, w) = \ell(w)$인 $u_W \in W$가 정확히 하나 있고
   $$
   u_W = Pu_0
   $$
   이다. $F(v) = \frac{1}{2}\, a(v, v) - \ell(v)$로 두면 $F(u_W) = -\frac{1}{2}\, \ell(u_W)$이고, 모든 $w \in W$에서
   $$
   F(w) = F(u_W) + \tfrac{1}{2} \lVert w - u_W \rVert_a^2
   $$
   이다. 따라서 $u_W$는 $W$에서 $F$의 값을 가장 작게 하는 하나뿐인 벡터이다.
4. (범함수의 차) $J(v) = \frac{1}{2}\, b(v, v) + m(v) + d$라 하자. $b$는 $H$ 위의 유계이고 대칭인 쌍선형 형식, $m \in \mathscr{L}(H, \mathbb{R})$, $d \in \mathbb{R}$이고, $b = 0$이어도 된다. $q \in H$가 모든 $v \in H$에서 $a(v, q) = b(u_0, v) + m(v)$를 만족하는 벡터이면
   $$
   \begin{aligned}
   &J(u_W) - J(u_0) \\
   &\quad = -a(u_0 - Pu_0,\, q - Pq) \\
   &\qquad + \tfrac{1}{2}\, b(u_0 - Pu_0,\, u_0 - Pu_0)
   \end{aligned}
   $$
   이다. 특히 $J \in \mathscr{L}(H, \mathbb{R})$이면 $J(u_W) - J(u_0) = -a(u_0 - Pu_0,\, q - Pq)$이다.
5. (컴플라이언스는 커지지 않는다)
   $$
   \ell(u_W) - \ell(u_0) = -\lVert u_0 - Pu_0 \rVert_a^2
   $$
   이다. 따라서 $\ell(u_W) \le \ell(u_0)$이고, 등호가 성립하는 것은 정확히 $u_0 \in W$일 때이다. $W_1 \subseteq W_2$가 $H$의 닫힌 부분공간이고 $u_{W_1}$, $u_{W_2}$가 각각으로 좁힌 문제의 해이면 $\ell(u_{W_1}) \le \ell(u_{W_2})$이다.
:::

:::english
Let $H$ be a Hilbert space over the reals. Bilinear forms and solutions of weak problems are as in the entry on weak problems with a parameter, boundedness and coercivity as in the Lax–Milgram theorem, compliance as in the entry on the adjoint state, and $\mathscr{L}(H, \mathbb{R})$ as in the entry on spaces of bounded operators.

Let $a$ be a bilinear form on $H$ and suppose there are positive real numbers $c$, $C$ such that for all $v, w \in H$
$$
\begin{aligned}
a(v, w) &= a(w, v), \\
|a(v, w)| &\le C\, \lVert v \rVert\, \lVert w \rVert, \\
a(v, v) &\ge c\, \lVert v \rVert^2.
\end{aligned}
$$
Let $W$ be a closed subspace of $H$ and $\ell \in \mathscr{L}(H, \mathbb{R})$. Let $u_0 \in H$ be the solution of the weak problem on the whole space, that is, $a(u_0, v) = \ell(v)$ for all $v \in H$.

1. (Energy inner product) $a$ is an inner product on the vector space $H$. We call it the **energy inner product**, write $\lVert v \rVert_a = \sqrt{a(v, v)}$ for the norm it determines and call this the **energy norm**. For all $v \in H$,
   $$
   c\, \lVert v \rVert^2 \le \lVert v \rVert_a^2 \le C\, \lVert v \rVert^2.
   $$
   With the energy inner product $H$ is again a Hilbert space, and whether a subset of $H$ is closed and whether a sequence converges are the same for both norms.

**Energy projection.** By (1) there is the map $P : H \to H$ of orthogonal projection onto $W$ with respect to the energy inner product. That is, $Pv$ is the only vector with $Pv \in W$ and $a(v - Pv, w) = 0$ for all $w \in W$. We call $P$ the **energy projection** onto $W$.

2. (Properties of the energy projection) Let $v, g \in H$.
   - (i) $P$ is linear. We have $Pv = v$ if and only if $v \in W$, and $Pv = 0_H$ if and only if $a(v, w) = 0$ for all $w \in W$.
   - (ii) $a(v - Pv, g) = a(v - Pv, g - Pg)$ and $\lVert v \rVert_a^2 = \lVert Pv \rVert_a^2 + \lVert v - Pv \rVert_a^2$. For all $w \in W$, $\lVert v - Pv \rVert_a \le \lVert v - w \rVert_a$.
   - (iii) If a real number $\kappa \ge 0$ satisfies $|a(v, w)| \le \kappa\, \lVert w \rVert_a$ for all $w \in W$, then $\lVert Pv \rVert_a \le \kappa$.
   - (iv) If $y \in H$ and $y - v \in W$, then $v - Pv = y - Py$.
3. (The restricted problem) There is exactly one $u_W \in W$ with $a(u_W, w) = \ell(w)$ for all $w \in W$, and
   $$
   u_W = Pu_0.
   $$
   Put $F(v) = \frac{1}{2}\, a(v, v) - \ell(v)$. Then $F(u_W) = -\frac{1}{2}\, \ell(u_W)$, and for all $w \in W$
   $$
   F(w) = F(u_W) + \tfrac{1}{2} \lVert w - u_W \rVert_a^2.
   $$
   Hence $u_W$ is the only vector at which $F$ takes its smallest value on $W$.
4. (Difference of a functional) Let $J(v) = \frac{1}{2}\, b(v, v) + m(v) + d$, where $b$ is a bounded symmetric bilinear form on $H$, $m \in \mathscr{L}(H, \mathbb{R})$ and $d \in \mathbb{R}$; $b = 0$ is allowed. If $q \in H$ is a vector with $a(v, q) = b(u_0, v) + m(v)$ for all $v \in H$, then
   $$
   \begin{aligned}
   &J(u_W) - J(u_0) \\
   &\quad = -a(u_0 - Pu_0,\, q - Pq) \\
   &\qquad + \tfrac{1}{2}\, b(u_0 - Pu_0,\, u_0 - Pu_0).
   \end{aligned}
   $$
   In particular, if $J \in \mathscr{L}(H, \mathbb{R})$, then $J(u_W) - J(u_0) = -a(u_0 - Pu_0,\, q - Pq)$.
5. (Compliance does not increase) We have
   $$
   \ell(u_W) - \ell(u_0) = -\lVert u_0 - Pu_0 \rVert_a^2.
   $$
   Hence $\ell(u_W) \le \ell(u_0)$, with equality if and only if $u_0 \in W$. If $W_1 \subseteq W_2$ are closed subspaces of $H$ and $u_{W_1}$, $u_{W_2}$ are the solutions of the problems restricted to them, then $\ell(u_{W_1}) \le \ell(u_{W_2})$.
:::

## 직관

팽팽한 막의 한 부분을 더 붙들면 막이 움직일 수 있는 모양이 줄어듭니다. 수학에서는 허락하는 벡터의 공간이 $H$에서 부분공간 $W$로 좁아지는 것입니다. 이 정리는 좁아진 문제의 해를 처음 해에서 바로 얻는 방법을 말합니다. 형식 $a$를 내적으로 삼아 길이와 각도를 재면, 새 해는 처음 해에서 $W$에 내린 수선의 발입니다.

이 그림에서 나머지가 모두 나옵니다. 잃은 것은 수선 $u_0 - Pu_0$입니다. 하중이 한 일 $\ell(u)$는 에너지 노름의 제곱이므로, 피타고라스 정리에 의해 수선의 길이의 제곱만큼 줄어듭니다. 다른 범함수 $J$의 변화는 상태의 수선과 수반 상태의 수선의 내적으로 적힙니다. 수선끼리의 내적은 부호가 정해져 있지 않으므로 $J(u)$는 커질 수도 작아질 수도 있습니다.

(2)의 (iv)는 셈하는 요령입니다. $u_0$과 $W$의 벡터만큼 다른 $y$를 아무거나 찾으면, 수선은 $y$에서 내려도 같습니다. 그래서 다루기 쉬운 $y$를 만들고, (iii)으로 $Py$가 작다는 것만 보이면 수선이 거의 $y$임을 압니다.

## 증명

:::idea
$a$가 내적이고 그 노름이 처음 노름과 동치임을 보이면, 나머지는 이 내적에 대한 직교사영의 성질을 옮겨 적는 일이다.
:::

:::hint
$u_W \in W$이고 모든 $w \in W$에서 $a(u_0 - u_W, w) = 0$이라는 것이 무엇을 말하는가?
:::

:::hint
(4)에서는 $a(u_0 - Pu_0, Pq) = 0$을 쓴다.
:::

:::proof
**(1).** $a$는 대칭이고 첫째 자리에 대하여 선형이며 $a(v, v) \ge c\, \lVert v \rVert^2 \ge 0$이다. $a(v, v) = 0$이면 $\lVert v \rVert = 0$이므로 $v = 0_H$이다. 따라서 $a$는 내적이다. 두 부등식은 가정에서 $w = v$로 둔 것이다. 양변의 제곱근을 취하면 $\sqrt{c}\, \lVert v \rVert \le \lVert v \rVert_a \le \sqrt{C}\, \lVert v \rVert$이므로 두 노름은 [[normed-space|동치]]이다. [[banach-space|바나흐 공간]]의 (6)에 의해 $H$는 에너지 노름으로도 바나흐 공간이고, 힐베르트 공간의 정의에 의해 에너지 내적을 준 $H$는 힐베르트 공간이다. 노름공간의 (9)에 의해 동치인 두 노름은 같은 위상을 주므로 닫힌집합과 수렴은 같다.

따라서 $W$는 에너지 내적을 준 $H$에서도 닫힌 부분공간이고, [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (2)에 의해 모든 $v$에 $W$로의 직교사영이 정확히 하나 있다. 아래에서 그 항목의 번호는 이 내적에 쓴다.

**(2).** (i) 직교분해의 (3)의 (i)에 의해 $P$는 선형이다. $v \in W$이면 $v$ 자신이 $Pv$의 조건을 만족하고, $Pv = v$이면 $v = Pv \in W$이다. 모든 $w \in W$에서 $a(v, w) = 0$이면 $0_H$가 $Pv$의 조건을 만족하고, $Pv = 0_H$이면 그 조건이 $a(v, w) = 0$이다. (ii) $Pg \in W$이므로 $a(v - Pv, Pg) = 0$이다. 나머지 둘은 직교분해의 (3)의 (iv)와 (2)이다. 가장 가까운 점이 $Pv$라는 것이 마지막 부등식이다. (iii) $Pv \in W$이므로 $\lVert Pv \rVert_a^2 = a(Pv, Pv) = a(v, Pv) \le \kappa\, \lVert Pv \rVert_a$이다. 가운데 등식은 $a(v - Pv, Pv) = 0$이다. $Pv \ne 0_H$이면 $\lVert Pv \rVert_a$로 나누고, $Pv = 0_H$이면 당연하다. (iv) $y - v \in W$이므로 (i)에 의해 $Py - Pv = P(y - v) = y - v$이다.

**(3).** $u_W \in W$가 좁힌 문제의 해라는 것은 모든 $w \in W$에서 $a(u_W, w) = \ell(w) = a(u_0, w)$라는 것이고, $a(u_0 - u_W, w) = 0$과 같은 말이다. 이런 $u_W \in W$는 $Pu_0$ 하나이다. $w = u_W$를 넣으면 $a(u_W, u_W) = \ell(u_W)$이므로 $F(u_W) = -\frac{1}{2}\, \ell(u_W)$이다. $w \in W$이고 $h = w - u_W$이면 $h \in W$이므로
$$
\begin{aligned}
F(w) &= F(u_W) + a(u_W, h) - \ell(h) \\
&\quad + \tfrac{1}{2}\, a(h, h) \\
&= F(u_W) + \tfrac{1}{2} \lVert h \rVert_a^2
\end{aligned}
$$
이다. $w \ne u_W$이면 둘째 항은 양수이다.

**(4).** $h = u_W - u_0 = -(u_0 - Pu_0)$이라 하자. $b$가 대칭이므로 $J(u_0 + h) - J(u_0) = b(u_0, h) + m(h) + \frac{1}{2}\, b(h, h)$이고, $q$의 방정식과 (2)의 (ii)에 의해
$$
\begin{aligned}
&b(u_0, h) + m(h) = a(h, q) \\
&\quad = -a(u_0 - Pu_0,\, q) \\
&\quad = -a(u_0 - Pu_0,\, q - Pq)
\end{aligned}
$$
이다. 또 $b(h, h) = b(u_0 - Pu_0, u_0 - Pu_0)$이다. $b = 0$이고 $d = 0$인 경우가 마지막 문장이다.

**(5).** $a$가 대칭이므로 모든 $v$에서 $a(v, u_0) = \ell(v)$이다. (4)에서 $J = \ell$, $q = u_0$으로 둔다. 등호는 $u_0 = Pu_0$일 때이고, (2)의 (i)에 의해 $u_0 \in W$일 때이다.

$W_1 \subseteq W_2$라 하자. 모든 $w \in W_1$에서 $a(u_{W_2}, w) = \ell(w) = a(u_{W_1}, w)$이므로 $u_{W_1}$은 $u_{W_2}$를 $W_1$로 에너지 사영한 것이다. (2)의 (ii)에 의해 $\lVert u_{W_1} \rVert_a \le \lVert u_{W_2} \rVert_a$이고, (3)의 증명에서 본 대로 $\ell(u_{W_i}) = a(u_{W_i}, u_{W_i}) = \lVert u_{W_i} \rVert_a^2$이다.
:::

## 예시와 반례

:::example[평면에서 한 좌표를 묶기]
$H = \mathbb{R}^2$이고
$$
\begin{aligned}
a(x, y) = {}&2x_1y_1 + x_1y_2 \\
&+ x_2y_1 + 2x_2y_2
\end{aligned}
$$
라 합시다. $a(x, x) = x_1^2 + x_2^2 + (x_1 + x_2)^2$이므로 상수 $1$로 강압적입니다. $W = \{x : x_2 = 0\}$이고 $\ell(y) = 3y_2$라 합시다. $u_0 = (-1, 2)$입니다. $2 \cdot (-1) + 2 = 0$, $-1 + 2 \cdot 2 = 3$이기 때문입니다.

$Pu_0 = (s, 0)$은 $a(u_0 - (s, 0), (1, 0)) = 2(-1 - s) + 2 = 0$에서 $s = 0$입니다. 곧 $u_W = (0, 0)$입니다. 보통의 내적으로 사영하면 $(-1, 0)$이 되어 다른 점입니다. 컴플라이언스는 $\ell(u_0) = 6$에서 $0$으로 줄고, $\lVert u_0 - Pu_0 \rVert_a^2 = a(u_0, u_0) = 1 + 4 + 1 = 6$입니다.
:::

:::example[커질 수도 작아질 수도 있는 범함수]
앞의 예에서 $J(v) = v_1$이라 합시다. $J(u_0) = -1$이고 $J(u_W) = 0$이므로 $J$의 값은 $1$만큼 커집니다. $-J$의 값은 $1$만큼 작아집니다. (4)로도 셈해 봅시다. $2q_1 + q_2 = 1$, $q_1 + 2q_2 = 0$에서 $q = (\frac{2}{3}, -\frac{1}{3})$이고, $2(\frac{2}{3} - s) - \frac{1}{3} = 0$에서 $Pq = (\frac{1}{2}, 0)$입니다. $q - Pq = (\frac{1}{6}, -\frac{1}{3})$이므로 $a(u_0, q - Pq) = \ell(q - Pq) = -1$이고, 부호를 바꾸면 $1$입니다.
:::

:::example[다른 벡터에서 내린 수선]
같은 예에서 $y = (5, 2)$로 둡시다. $y - u_0 = (6, 0) \in W$입니다. $Py = (s, 0)$은 $2(5 - s) + 2 = 0$에서 $s = 6$이고, $y - Py = (-1, 2)$는 $u_0 - Pu_0$과 같습니다.
:::

:::counterexample[닫혀 있지 않은 부분공간]
$W$가 닫힌집합이 아니면 좁힌 문제에 해가 없을 수 있습니다. $H = \ell^2(\mathbb{N})$([[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (6))이고 $a$는 내적, $W = \mathrm{c}_{00}(\mathbb{N})$은 유한 개의 점 밖에서 $0$인 함수 전체의 집합([[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]])이라 합시다. $w(s) = \frac{1}{s}$는 $H$의 원소이고, $\ell(v) = \langle v, w \rangle$라 합시다. 모든 $v \in W$에서 $a(u_W, v) = \ell(v)$인 $u_W \in W$가 있다면 $v = e_s$를 넣어 모든 $s$에서 $u_W(s) = \frac{1}{s}$입니다. 이것은 $\mathrm{c}_{00}(\mathbb{N})$의 원소가 아닙니다.
:::

## 확인 질문

:::check[$W = \{0_H\}$일 때 (4)는 선형인 $J$에서 어떤 등식이 되는가?]
$u_W = 0_H$이고 $P$는 영사상이므로 $0 - J(u_0) = -a(u_0, q)$, 곧 $J(u_0) = a(u_0, q)$입니다. 수반 방정식에 $v = u_0$을 넣은 것입니다.
:::

:::check[선형인 $J$에서 $u_0 \notin W$이고 $q \in W$이면 $J(u_W)$와 $J(u_0)$은 어떻게 다른가?]
같습니다. $q - Pq = 0_H$이므로 (4)의 오른쪽이 $0$입니다. 상태는 바뀌었지만 $J$는 그 변화를 보지 못합니다. 한편 컴플라이언스는 (5)에 의해 줄어듭니다.
:::
