---
title: 상태방정식을 제약으로 본 라그랑지언
title_en: The Lagrangian of a State Equation
aliases: [상태방정식의 라그랑지언, 라그랑지언 방법, Lagrangian of a state equation, Lagrangian method]
kind: proposition
field: functional-analysis
msc: ["49K40", "47A07"]
level: undergrad
summary: "범함수에 상태방정식의 오차를 더한 함수를 만들면, 둘째 변수로 미분해 상태방정식을, 첫째 변수로 미분해 수반 방정식을 얻는다. 상태와 수반 상태를 고정하고 매개변수로만 미분한 값이 범함수의 값의 도함수이다. 수반 상태가 아닌 벡터를 넣으면 얼마나 틀리는지도 적는다."
requires: [hilbert-space, space-of-bounded-operators, differentiable-family-of-weak-problems, adjoint-state]
proof: full
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "2 Shape derivatives via averaged adjoint method, 식 (2.1)–(2.2) (p.5), Theorem 2.1 과 증명, Remark 2.2 (p.6)"
    checked: original
    note: "Theorem 2.1 의 식 (2.5)가 이 항목의 (2)와 (3)의 둘째 등식에 해당한다. 출처의 함수 G 는 범함수와 형식의 합이라 형식 앞의 부호가 양이고, 이 항목은 형식 앞에 음의 부호를 둔다. 출처는 상태에 대하여 선형이 아닌 경우도 다루고 평균한 수반 방정식을 쓴다."
  - ref: baumann-sturm-higher-order-topological-derivatives
    loc: "2.1 Abstract setting (p.5), Proposition 2.2 와 증명, 식 (2.14)–(2.16) (p.6)"
    checked: original
    note: "출처의 라그랑지언도 형식 앞의 부호가 양이고 하중 앞의 부호가 음이다. 증명의 첫 등식은 라그랑지언의 상태 자리에 그 매개변수의 상태를 넣으면 값이 둘째 변수에 관계없다는 것으로, 이 항목의 (2)이다."
  - ref: sturm-topological-sensitivities
    loc: "2.1절, Definition 2.1, 2.2, 식 (2.1)–(2.2) (p.4), Definition 2.5 와 그 뒤의 식 (2.9)–(2.10) (p.5)"
    checked: original
    note: "출처는 둘째 변수에 대하여 아핀인 함수를 라그랑지언이라 하고, 둘째 변수로 미분한 것이 0 이 되는 것을 상태방정식으로, 상태의 변수로 미분한 것이 0 이 되는 것을 수반 방정식으로 정의한다. (1)의 (i)과 (ii)가 그 두 정의에 해당하고, 식 (2.10)의 첫 등식이 (2)에 해당한다. 출처는 범함수와 방정식의 꼴을 정하지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 실수 위의 [[hilbert-space|힐베르트 공간]]이고 $\mathscr{L}(H, \mathbb{R})$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이다. 상태방정식, 고르게 미분가능한 모임, 상태의 도함수는 [[differentiable-family-of-weak-problems|매개변수를 갖는 약한 문제의 미분]]의 것이고, 수반 상태는 [[adjoint-state|수반 상태]]의 것이다.

$t_0$은 양의 실수이고, $|t| < t_0$에서 정해진 모임 $(a_t)$와 $(\ell_t)$는 $0$에서 고르게 미분가능하며 도함수가 각각 $a'$, $\ell'$이고 $a_0$은 강압적이다. $u_t$는 $0$에 가까운 $t$마다 하나씩 있는 상태, 곧 모든 $v \in H$에서 $a_t(u_t, v) = \ell_t(v)$인 벡터이고 $\dot{u}$는 $0$에서의 상태의 도함수이다. 함수 $J_t : H \to \mathbb{R}$와 실수 $\dot{J}$, 범함수 $J' \in \mathscr{L}(H, \mathbb{R})$는 수반 상태의 (3)의 가정을 만족하고, $q$는 $a_0$과 $J'$의 수반 상태이다.

$|t| < t_0$이고 $v, w \in H$일 때
$$
\begin{aligned}
\Lambda(t, v, w) = {}&J_t(v) + \ell_t(w) \\
&- a_t(v, w)
\end{aligned}
$$
로 정한 함수 $\Lambda$를 **상태방정식을 제약으로 본 라그랑지언**이라 한다.

1. (두 변수의 방향으로 미분하기) $v, w, z, h \in H$라 하자.
   - (i) $s$에서의 값이 $\Lambda(0, v, w + sz)$인 실함수의 $0$에서의 미분계수는 $\ell_0(z) - a_0(v, z)$이다. 이 값이 모든 $z \in H$에서 $0$인 것은 정확히 $v = u_0$일 때이다.
   - (ii) $s$에서의 값이 $\Lambda(0, u_0 + sh, w)$인 실함수의 $0$에서의 미분계수는 $J'(h) - a_0(h, w)$이다. 이 값이 모든 $h \in H$에서 $0$인 것은 정확히 $w = q$일 때이다.
2. (상태를 넣으면 둘째 변수에 관계없다) $t$가 $0$에 가까우면 모든 $w \in H$에서
   $$
   \Lambda(t, u_t, w) = J_t(u_t)
   $$
   이다.
3. (매개변수로만 미분하기) $w \in H$이면 $t$에서의 값이 $\Lambda(t, u_0, w)$인 함수는 $0$에서 미분가능하다. 그 미분계수를 $\partial_t \Lambda(0, u_0, w)$로 쓰고, $t$에서의 값이 $J_t(u_t)$인 함수의 $0$에서의 미분계수를 $j'(0)$으로 쓰면
   $$
   \begin{aligned}
   &\partial_t \Lambda(0, u_0, w) \\
   &\quad = \dot{J} + \ell'(w) - a'(u_0, w), \\
   &j'(0) = \partial_t \Lambda(0, u_0, q), \\
   &j'(0) - \partial_t \Lambda(0, u_0, w) \\
   &\quad = a_0(\dot{u}, q - w)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $H$ be a Hilbert space over the reals and let $\mathscr{L}(H, \mathbb{R})$ be as in the entry on spaces of bounded operators. The state equation, uniformly differentiable families and the derivative of the state are as in the entry on weak problems with a parameter, and adjoint states as in the entry on the adjoint state.

Let $t_0$ be a positive real number, let the families $(a_t)$ and $(\ell_t)$, given for $|t| < t_0$, be uniformly differentiable at $0$ with derivatives $a'$ and $\ell'$, and let $a_0$ be coercive. Let $u_t$ be the state, of which there is one for each $t$ close to $0$, that is, the vector with $a_t(u_t, v) = \ell_t(v)$ for all $v \in H$, and let $\dot{u}$ be the derivative of the state at $0$. Let the functions $J_t : H \to \mathbb{R}$, the real number $\dot{J}$ and the functional $J' \in \mathscr{L}(H, \mathbb{R})$ satisfy the assumption of (3) of the entry on the adjoint state, and let $q$ be the adjoint state of $a_0$ and $J'$.

The function $\Lambda$ defined for $|t| < t_0$ and $v, w \in H$ by
$$
\begin{aligned}
\Lambda(t, v, w) = {}&J_t(v) + \ell_t(w) \\
&- a_t(v, w)
\end{aligned}
$$
is called the **Lagrangian with the state equation as constraint**.

1. (Differentiating in the directions of the two variables) Let $v, w, z, h \in H$.
   - (i) The derivative at $0$ of the real function whose value at $s$ is $\Lambda(0, v, w + sz)$ is $\ell_0(z) - a_0(v, z)$. This value is $0$ for all $z \in H$ if and only if $v = u_0$.
   - (ii) The derivative at $0$ of the real function whose value at $s$ is $\Lambda(0, u_0 + sh, w)$ is $J'(h) - a_0(h, w)$. This value is $0$ for all $h \in H$ if and only if $w = q$.
2. (With the state inserted it does not depend on the second variable) If $t$ is close to $0$, then for all $w \in H$
   $$
   \Lambda(t, u_t, w) = J_t(u_t).
   $$
3. (Differentiating only in the parameter) For $w \in H$ the function whose value at $t$ is $\Lambda(t, u_0, w)$ is differentiable at $0$. Writing $\partial_t \Lambda(0, u_0, w)$ for its derivative and $j'(0)$ for the derivative at $0$ of the function whose value at $t$ is $J_t(u_t)$, we have
   $$
   \begin{aligned}
   &\partial_t \Lambda(0, u_0, w) \\
   &\quad = \dot{J} + \ell'(w) - a'(u_0, w), \\
   &j'(0) = \partial_t \Lambda(0, u_0, q), \\
   &j'(0) - \partial_t \Lambda(0, u_0, w) \\
   &\quad = a_0(\dot{u}, q - w).
   \end{aligned}
   $$
:::

## 직관

여러 변수의 미적분에서 제약이 있는 함수의 도함수를 구할 때 라그랑주 승수를 씁니다. 여기서 제약은 상태방정식이고, 승수는 수 하나가 아니라 벡터 $w$입니다. 상태방정식은 $v$가 만족해야 할 등식이 벡터의 방향마다 하나씩 있는 것이기 때문입니다.

상태를 넣으면 제약의 항 $\ell_t(w) - a_t(u_t, w)$는 늘 $0$입니다. 그래서 $w$를 무엇으로 잡든 $\Lambda(t, u_t, w)$는 구하려는 값입니다((2)). 이 자유를 써서 $w$를 잘 고릅니다. $t$가 바뀌면 $\Lambda$의 첫째 변수 $u_t$도 바뀌는데, $w = q$로 잡으면 (1)의 (ii)에 의해 첫째 변수의 일차 변화가 값에 나타나지 않습니다. 그러면 직접 눈에 보이는 $t$만 미분하면 됩니다.

다른 $w$를 넣어도 식은 그럴듯하게 나옵니다. (3)의 마지막 등식은 그때 얼마나 틀리는지를 말합니다. 이 방법은 식을 찾는 데 편하지만, 상태의 도함수가 있다는 것은 따로 확인해야 합니다. 여기서는 모임이 고르게 미분가능하다는 가정이 그 일을 합니다.

## 증명

:::idea
형식과 하중은 변수마다 일차이므로 직접 미분한다. (3)은 수반 상태의 (3)의 결과와 비교한다.
:::

:::hint
$\dot{u}$의 방정식에 $v = w$를 넣으면 $\ell'(w) - a'(u_0, w)$는 $a_0(\dot{u}, w)$이다.
:::

:::proof
**(1).** (i) $\Lambda(0, v, w + sz) = \Lambda(0, v, w) + s(\ell_0(z) - a_0(v, z))$이므로 미분계수가 적힌 값이다. 모든 $z$에서 $a_0(v, z) = \ell_0(z)$인 $v$는 $u_0$ 하나이다. (ii) 수반 상태의 (3)의 가정에서 $t = 0$으로 두면, 모든 양수 $\varepsilon$에 대하여 $|s|$가 충분히 작을 때 $|J_0(u_0 + sh) - J_0(u_0) - sJ'(h)| \le \varepsilon\, |s|\, \lVert h \rVert$이다. 따라서 $s$에서의 값이 $J_0(u_0 + sh)$인 함수의 미분계수는 $J'(h)$이다. $\ell_0(w) - a_0(u_0 + sh, w)$는 $s$의 일차식이고 미분계수가 $-a_0(h, w)$이다. 모든 $h$에서 $a_0(h, w) = J'(h)$인 $w$는 수반 상태 $q$ 하나이다.

**(2).** 상태방정식에 $v = w$를 넣으면 $\ell_t(w) - a_t(u_t, w) = 0$이다.

**(3).** 수반 상태의 (3)의 가정에서 $h = 0_H$으로 두면 $t$에서의 값이 $J_t(u_0)$인 함수의 미분계수는 $\dot{J}$이다. 고르게 미분가능한 모임의 정의에서 벡터를 고정하면 $\ell_t(w)$와 $a_t(u_0, w)$의 미분계수는 $\ell'(w)$와 $a'(u_0, w)$이다. 이것이 첫 등식이다. 둘째 등식은 여기에 $w = q$를 넣어 수반 상태의 (3)의 미분계수와 견준 것이다. 약한 문제의 미분의 (4)의 (ii)에 의해 모든 $w$에서 $\ell'(w) - a'(u_0, w) = a_0(\dot{u}, w)$이므로
$$
\begin{aligned}
&j'(0) - \partial_t \Lambda(0, u_0, w) \\
&\quad = a_0(\dot{u}, q) - a_0(\dot{u}, w)
\end{aligned}
$$
이고 이것이 셋째 등식이다.
:::

## 예시와 반례

:::example[수 하나로 된 문제]
$H = \mathbb{R}$, $a_t(x, y) = (2 + t)\, xy$, $\ell_t(y) = 6y$, $J_t(v) = v^2$이라 합시다.
$$
\begin{aligned}
&\Lambda(t, v, w) \\
&\quad = v^2 + 6w - (2 + t)\, vw
\end{aligned}
$$
입니다. $t = 0$에서 $w$로 미분한 $6 - 2v$가 $0$이 되는 것은 $v = 3$일 때이고, $v = 3$에서 $v$로 미분한 $6 - 2w$가 $0$이 되는 것은 $w = 3$일 때입니다. 곧 $u_0 = 3$, $q = 3$입니다. $t$로 미분하면 $-vw$이므로 $\partial_t \Lambda(0, 3, 3) = -9$입니다. $J_t(u_t) = \frac{36}{(2 + t)^2}$의 $0$에서의 미분계수도 $-9$입니다.
:::

:::counterexample[수반 상태가 아닌 벡터를 넣은 미분]
앞의 예에서 $w = 1$을 넣으면 (2)에 의해 $\Lambda(t, u_t, 1)$은 여전히 $J_t(u_t)$이지만, $\partial_t \Lambda(0, 3, 1) = -3$이라 바른 값 $-9$가 아닙니다. $\dot{u} = -\frac{3}{2}$이므로 $a_0(\dot{u}, q - 1) = 2 \cdot (-\frac{3}{2}) \cdot 2 = -6$이고, 이것이 두 값의 차입니다.
:::

:::remark[최댓값도 최솟값도 아닌 점]
점 $(u_0, q)$에서 두 방향의 미분이 모두 $0$이라고 해서 $\Lambda(0, \cdot, \cdot)$가 그 점에서 가장 크거나 작은 것은 아닙니다. 앞의 예에서 $\Lambda(0, 3, 3) = 9$인데 $\Lambda(0, 3 + s, 3) = 9 + s^2$이고 $\Lambda(0, 3 + s, 3 + s) = 9 - s^2$입니다.
:::

## 확인 질문

:::check[모든 $t$에서 $a_t = a_0$이고 $\ell_t = \ell_0$이면 (3)의 첫 등식의 오른쪽은 $w$에 의존하는가?]
의존하지 않습니다. $a' = 0$, $\ell' = 0$이므로 값은 늘 $\dot{J}$입니다. 상태가 움직이지 않아 $\dot{u} = 0_H$이고, 셋째 등식의 오른쪽도 $0$입니다.
:::

:::check[라그랑지언에서 제약의 항의 부호를 바꾸어 $J_t(v) - \ell_t(w) + a_t(v, w)$로 두면 (1)의 (ii)에서 무엇이 달라지는가?]
미분계수가 $J'(h) + a_0(h, w)$가 되어, 모든 $h$에서 $0$이 되는 벡터는 $-q$입니다. 그 벡터를 넣어 $t$로 미분하면 값은 $\dot{J} - \ell'(-q) + a'(u_0, -q)$로 (3)과 같습니다.
:::
