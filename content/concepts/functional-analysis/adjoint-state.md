---
title: 수반 상태
title_en: The Adjoint State
aliases: [수반 방정식, 수반 문제, 컴플라이언스, adjoint state, adjoint equation, adjoint problem, compliance]
kind: theorem
field: functional-analysis
msc: ["47A07", "49K40"]
level: undergrad
summary: "약한 문제의 해에서 유계 범함수의 값은 범함수를 오른쪽에 둔 수반 문제의 해에서 하중의 값과 같다. 형식과 하중이 매개변수에 따라 바뀔 때, 해의 도함수를 구하지 않고 처음의 상태와 수반 상태만으로 범함수의 값의 도함수를 쓴다. 이차 범함수와 컴플라이언스, 에너지의 도함수가 특별한 경우이다."
requires: [hilbert-space, lax-milgram-theorem, space-of-bounded-operators, bounded-linear-operator, differentiable-family-of-weak-problems, hilbert-space-adjoint]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "3장 Galerkin approach for elliptic problems, Lemma 3.4, 식 (3.4) (p.27), 증명과 그 뒤의 문단 (pp.27–28)"
    checked: original
    note: "식 (3.4)가 범함수를 오른쪽에 두고 미지의 벡터를 형식의 둘째 자리에 둔 수반 문제이다. 출처는 그것을 오차의 어림에 쓰고, 이 항목은 매개변수에 관한 미분에 쓴다."
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "2 Shape derivatives via averaged adjoint method, 식 (2.1)–(2.2) (p.5), Theorem 2.1 과 증명, Remark 2.2 (p.6)"
    checked: original
    note: "Theorem 2.1 은 상태방정식과 범함수를 더한 함수를 매개변수로 미분해 범함수의 값의 도함수를 얻는 정리이다. 출처는 상태의 도함수를 쓰지 않고 평균한 수반 방정식과 가정 (H0), (H1)을 쓴다. 이 항목의 증명은 상태의 도함수가 있다는 것을 먼저 쓰고 그것을 수반 방정식으로 없앤다. 출처의 수반 상태는 오른쪽에 음의 부호가 있어 이 항목과 부호가 반대이다."
  - ref: baumann-sturm-higher-order-topological-derivatives
    loc: "2.2 Amstutz' method, 식 (2.5) (p.5)"
    checked: original
    note: "식 (2.5)가 미지의 벡터를 형식의 둘째 자리에 둔 수반 방정식이다. 오른쪽에 음의 부호가 있어 이 항목의 수반 상태와 부호가 반대이고, 형식은 섭동된 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 실수 위의 [[hilbert-space|힐베르트 공간]]이고 $\mathscr{L}(H, \mathbb{R})$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이다. 쌍선형 형식, 상태, 고르게 미분가능한 모임, 상태의 도함수는 [[differentiable-family-of-weak-problems|매개변수를 갖는 약한 문제의 미분]]의 것이고, 유계와 강압적은 [[lax-milgram-theorem|랙스–밀그램 정리]]의 것이다.

**수반 상태.** $a$가 $H$ 위의 유계이고 강압적인 쌍선형 형식이고 $J \in \mathscr{L}(H, \mathbb{R})$라 하자. 모든 $v \in H$에서
$$
a(v, q) = J(v)
$$
인 $q \in H$를 $a$와 $J$의 **수반 상태**(adjoint state)라 하고, 이 등식을 **수반 방정식**이라 한다. 상태방정식과 달리 미지의 벡터가 형식의 둘째 자리에 있다. 상태방정식의 오른쪽 $\ell$을 **하중**이라고도 하고, 해 $u$에서의 값 $\ell(u)$를 그 문제의 **컴플라이언스**(compliance)라 한다.

1. (있음과 값의 교환) $a$가 상수 $c$로 강압적이면 수반 상태 $q$는 정확히 하나 있고 $\lVert q \rVert \le c^{-1} \lVert J \rVert_{\mathrm{op}}$이다. $\ell \in \mathscr{L}(H, \mathbb{R})$이고 $u$가 모든 $v \in H$에서 $a(u, v) = \ell(v)$인 벡터이면
   $$
   J(u) = \ell(q)
   $$
   이다.

(2)–(5)에서는 $t_0$이 양의 실수이고, $|t| < t_0$에서 정해진 모임 $(a_t)$와 $(\ell_t)$가 $0$에서 고르게 미분가능하고 도함수가 각각 $a'$, $\ell'$이며, $a_0$이 강압적이라 하자. $u_t$는 $0$에 가까운 $t$마다 하나씩 있는 상태이다. 곧 모든 $v \in H$에서 $a_t(u_t, v) = \ell_t(v)$이다.

2. (선형인 범함수의 미분) $J \in \mathscr{L}(H, \mathbb{R})$이고 $q$가 $a_0$과 $J$의 수반 상태이면, $t$에서의 값이 $J(u_t)$인 함수는 $0$에서 미분가능하고 미분계수는
   $$
   \ell'(q) - a'(u_0, q)
   $$
   이다.
3. (매개변수에도 의존하는 범함수) $|t| < t_0$인 $t$마다 함수 $J_t : H \to \mathbb{R}$가 정해져 있고, 실수 $\dot{J}$와 $J' \in \mathscr{L}(H, \mathbb{R})$가 다음을 만족한다고 하자. 모든 양수 $\varepsilon$에 대하여 양수 $\delta \le t_0$이 있어, $|t| < \delta$이고 $\lVert h \rVert < \delta$이면
   $$
   \begin{aligned}
   &|J_t(u_0 + h) - J_0(u_0) \\
   &\qquad - t\dot{J} - J'(h)| \\
   &\quad \le \varepsilon\, (|t| + \lVert h \rVert)
   \end{aligned}
   $$
   이다. $q$가 $a_0$과 $J'$의 수반 상태이면, $t$에서의 값이 $J_t(u_t)$인 함수는 $0$에서 미분가능하고 미분계수는
   $$
   \dot{J} + \ell'(q) - a'(u_0, q)
   $$
   이다.
4. (이차 범함수) $|t| < t_0$에서 $J_t(v) = \frac{1}{2}\, b_t(v, v) + m_t(v) + d_t$라 하자. 쌍선형 형식의 모임 $(b_t)$와 범함수의 모임 $(m_t)$는 $0$에서 고르게 미분가능하고 도함수가 $b'$, $m'$이며, $b_0$은 대칭, 곧 모든 $v$, $w$에서 $b_0(v, w) = b_0(w, v)$이고, $t$에서의 값이 $d_t$인 실함수는 $0$에서 미분가능하고 미분계수가 $d'$이다. 그러면 (3)의 가정이 성립하고
   $$
   \begin{aligned}
   \dot{J} &= \tfrac{1}{2}\, b'(u_0, u_0) \\
   &\quad + m'(u_0) + d', \\
   J'(h) &= b_0(u_0, h) + m_0(h)
   \end{aligned}
   $$
   이다.
5. (컴플라이언스와 에너지) $a_0$이 대칭이라 하자. $a_0$과 $\ell_0$의 수반 상태는 $u_0$이다. $t$에서의 값이 $\ell_t(u_t)$인 함수는 $0$에서 미분가능하고 미분계수는
   $$
   2\ell'(u_0) - a'(u_0, u_0)
   $$
   이다. $E_t(v) = \frac{1}{2}\, a_t(v, v) - \ell_t(v)$로 두면 $E_t(u_t) = -\frac{1}{2}\, \ell_t(u_t)$이고, $t$에서의 값이 $E_t(u_t)$인 함수의 $0$에서의 미분계수는
   $$
   \tfrac{1}{2}\, a'(u_0, u_0) - \ell'(u_0)
   $$
   이다.
:::

:::english
Let $H$ be a Hilbert space over the reals and let $\mathscr{L}(H, \mathbb{R})$ be as in the entry on spaces of bounded operators. Bilinear forms, states, uniformly differentiable families and the derivative of the state are as in the entry on weak problems with a parameter, and boundedness and coercivity are as in the Lax–Milgram theorem.

**Adjoint state.** Let $a$ be a bounded coercive bilinear form on $H$ and $J \in \mathscr{L}(H, \mathbb{R})$. A vector $q \in H$ such that for all $v \in H$
$$
a(v, q) = J(v)
$$
is called the **adjoint state** of $a$ and $J$, and this equation is called the **adjoint equation**. Unlike in the state equation, the unknown vector is in the second slot of the form. The right-hand side $\ell$ of the state equation is also called the **load**, and the value $\ell(u)$ at the solution $u$ is called the **compliance** of the problem.

1. (Existence and exchange of values) If $a$ is coercive with constant $c$, then there is exactly one adjoint state $q$, and $\lVert q \rVert \le c^{-1} \lVert J \rVert_{\mathrm{op}}$. If $\ell \in \mathscr{L}(H, \mathbb{R})$ and $u$ is a vector with $a(u, v) = \ell(v)$ for all $v \in H$, then
   $$
   J(u) = \ell(q).
   $$

In (2)–(5) let $t_0$ be a positive real number, let the families $(a_t)$ and $(\ell_t)$, given for $|t| < t_0$, be uniformly differentiable at $0$ with derivatives $a'$ and $\ell'$, and let $a_0$ be coercive. Let $u_t$ be the state, of which there is one for each $t$ close to $0$. That is, $a_t(u_t, v) = \ell_t(v)$ for all $v \in H$.

2. (Derivative of a linear functional) If $J \in \mathscr{L}(H, \mathbb{R})$ and $q$ is the adjoint state of $a_0$ and $J$, then the function whose value at $t$ is $J(u_t)$ is differentiable at $0$ and its derivative is
   $$
   \ell'(q) - a'(u_0, q).
   $$
3. (Functionals that also depend on the parameter) Suppose a function $J_t : H \to \mathbb{R}$ is given for each $t$ with $|t| < t_0$, and a real number $\dot{J}$ and $J' \in \mathscr{L}(H, \mathbb{R})$ satisfy the following. For every positive $\varepsilon$ there is a positive $\delta \le t_0$ such that $|t| < \delta$ and $\lVert h \rVert < \delta$ imply
   $$
   \begin{aligned}
   &|J_t(u_0 + h) - J_0(u_0) \\
   &\qquad - t\dot{J} - J'(h)| \\
   &\quad \le \varepsilon\, (|t| + \lVert h \rVert).
   \end{aligned}
   $$
   If $q$ is the adjoint state of $a_0$ and $J'$, then the function whose value at $t$ is $J_t(u_t)$ is differentiable at $0$ and its derivative is
   $$
   \dot{J} + \ell'(q) - a'(u_0, q).
   $$
4. (Quadratic functionals) Let $J_t(v) = \frac{1}{2}\, b_t(v, v) + m_t(v) + d_t$ for $|t| < t_0$. Here the family $(b_t)$ of bilinear forms and the family $(m_t)$ of functionals are uniformly differentiable at $0$ with derivatives $b'$ and $m'$, the form $b_0$ is symmetric, that is, $b_0(v, w) = b_0(w, v)$ for all $v$, $w$, and the real function whose value at $t$ is $d_t$ is differentiable at $0$ with derivative $d'$. Then the assumption of (3) holds with
   $$
   \begin{aligned}
   \dot{J} &= \tfrac{1}{2}\, b'(u_0, u_0) \\
   &\quad + m'(u_0) + d', \\
   J'(h) &= b_0(u_0, h) + m_0(h).
   \end{aligned}
   $$
5. (Compliance and energy) Let $a_0$ be symmetric. The adjoint state of $a_0$ and $\ell_0$ is $u_0$. The function whose value at $t$ is $\ell_t(u_t)$ is differentiable at $0$ and its derivative is
   $$
   2\ell'(u_0) - a'(u_0, u_0).
   $$
   Put $E_t(v) = \frac{1}{2}\, a_t(v, v) - \ell_t(v)$. Then $E_t(u_t) = -\frac{1}{2}\, \ell_t(u_t)$, and the derivative at $0$ of the function whose value at $t$ is $E_t(u_t)$ is
   $$
   \tfrac{1}{2}\, a'(u_0, u_0) - \ell'(u_0).
   $$
:::

## 직관

하중 $\ell$을 받아 생긴 상태 $u$를 계기 $J$로 잰다고 합시다. 하중을 여러 가지로 바꾸어 보려면 그때마다 방정식을 풀어야 할 것 같지만, (1)에 의하면 한 번만 풀면 됩니다. 계기 $J$를 하중의 자리에 놓고 형식의 두 자리를 바꾸어 푼 것이 수반 상태 $q$이고, 그다음에는 하중마다 $\ell(q)$를 셈하면 됩니다. $q$는 어디에 준 하중이 계기를 얼마나 움직이는지를 적은 표입니다.

미분에서도 같은 일이 일어납니다. 상태의 도함수 $\dot{u}$는 처음과 같은 형식의 방정식을 만족하고, 그 오른쪽은 $\ell' - a'(u_0, \cdot)$입니다. 이것을 하중으로 보고 표 $q$에서 읽은 값이 (2)입니다. 바꿀 수 있는 것이 천 가지이면 $\dot{u}$는 천 개이지만 $q$는 하나입니다.

대칭인 형식에서 계기가 하중 자신이면 표를 새로 만들 필요가 없습니다. 상태가 곧 수반 상태입니다. 그래서 컴플라이언스와 에너지의 도함수에는 $u_0$만 나옵니다.

## 증명

:::idea
수반 방정식에 $v = \dot{u}$를 넣고, $\dot{u}$의 방정식에 $v = q$를 넣는다.
:::

:::hint
$J(u_t) - J(u_0)$에서 $tJ(\dot{u})$를 뺀 것은 $J(u_t - u_0 - t\dot{u})$이다.
:::

:::hint
(4)에서는 $v = u_0 + h$에서 $b_t$를 $b_0 + tb'$으로, $m_t$를 $m_0 + tm'$으로 바꾼 오차와, 바꾼 뒤에 남는 $h$와 $t$의 이차항을 따로 어림한다.
:::

:::proof
**(1).** 첫 문장은 랙스–밀그램 정리의 (3)이다. 수반 방정식에 $v = u$를, 상태방정식에 $v = q$를 넣으면 $J(u) = a(u, q) = \ell(q)$이다.

**(3).** $\dot{u}$를 상태의 도함수라 하자. 약한 문제의 미분의 (4)의 (ii)의 방정식에 $v = q$를 넣으면
$$
\begin{aligned}
J'(\dot{u}) &= a_0(\dot{u}, q) \\
&= \ell'(q) - a'(u_0, q)
\end{aligned}
$$
이다. 따라서 미분계수가 $\dot{J} + J'(\dot{u})$임을 보이면 된다. $L = \lVert \dot{u} \rVert + 1$이라 하고 양수 $\varepsilon$을 잡자. 약한 문제의 미분의 (4)의 (iii)에 의해 $0$에 가까운 모든 $t$에서 $\lVert u_t - u_0 \rVert \le L|t|$이고 $\lVert u_t - u_0 - t\dot{u} \rVert \le \varepsilon |t|$이다. $h = u_t - u_0$으로 두면 $t$가 $0$에 가까울 때 $\lVert h \rVert$도 가정의 $\delta$보다 작으므로
$$
\begin{aligned}
&|J_t(u_t) - J_0(u_0) \\
&\qquad - t(\dot{J} + J'(\dot{u}))| \\
&\quad \le \varepsilon\, (|t| + \lVert h \rVert) \\
&\qquad + |J'(h - t\dot{u})| \\
&\quad \le \varepsilon\, (1 + L + \lVert J' \rVert_{\mathrm{op}})\, |t|
\end{aligned}
$$
이다. 마지막 부등식은 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (2)의 (i)을 쓴 것이다. $1 + L + \lVert J' \rVert_{\mathrm{op}}$는 $t$와 $\varepsilon$에 관계없으므로 미분계수의 정의가 만족된다.

**(2).** 모든 $t$에서 $J_t = J$로 두면 $J(u_0 + h) - J(u_0) = J(h)$이므로 (3)의 가정이 $\dot{J} = 0$, $J' = J$로 성립한다.

**(4).** $v = u_0 + h$이고 $\lVert h \rVert \le 1$이라 하자. $R = \lVert u_0 \rVert + 1$이면 $\lVert v \rVert \le R$이다. $b_0$이 대칭이므로 $\frac{1}{2}\, b_0(v, v) = \frac{1}{2}\, b_0(u_0, u_0) + b_0(u_0, h) + \frac{1}{2}\, b_0(h, h)$이다. 따라서
$$
\begin{aligned}
&J_t(u_0 + h) - J_0(u_0) \\
&\qquad - t\dot{J} - J'(h) \\
&\quad = \tfrac{1}{2} (b_t - b_0 - tb')(v, v) \\
&\qquad + (m_t - m_0 - tm')(v) \\
&\qquad + (d_t - d_0 - td') \\
&\qquad + \tfrac{1}{2}\, b_0(h, h) \\
&\qquad + \tfrac{t}{2} \bigl(b'(v, v) - b'(u_0, u_0)\bigr) \\
&\qquad + t\, m'(h)
\end{aligned}
$$
이다. 양수 $\eta$에 대하여 $|t|$가 충분히 작으면 처음 세 항의 절댓값의 합은 $\eta(\frac{1}{2}R^2 + R + 1)|t|$ 이하이다. $b_0$과 $b'$이 상수 $C$로 유계라 하자. 넷째 항은 $\frac{C}{2} \lVert h \rVert^2$ 이하이다. $b'(v, v) - b'(u_0, u_0) = b'(v, h) + b'(h, u_0)$이므로 다섯째 항은 $|t|\, CR\, \lVert h \rVert$ 이하이고, 마지막 항은 $|t|\, \lVert m' \rVert_{\mathrm{op}} \lVert h \rVert$ 이하이다. 주어진 $\varepsilon$에 대하여 먼저 $\eta$를, 그다음 $\lVert h \rVert$의 한계를 작게 잡으면 전체가 $\varepsilon(|t| + \lVert h \rVert)$ 이하이다. $J'$은 선형이고 절댓값이 $(C \lVert u_0 \rVert + \lVert m_0 \rVert_{\mathrm{op}}) \lVert h \rVert$ 이하이므로 $\mathscr{L}(H, \mathbb{R})$의 원소이다.

**(5).** $a_0$이 대칭이므로 모든 $v$에서 $a_0(v, u_0) = a_0(u_0, v) = \ell_0(v)$이다. 곧 $u_0$이 수반 상태이다. $J_t = \ell_t$는 (4)에서 $b_t = 0$, $d_t = 0$, $m_t = \ell_t$인 경우이므로 $\dot{J} = \ell'(u_0)$, $J' = \ell_0$이고, (3)에 $q = u_0$을 넣으면 첫 미분계수이다. 상태방정식에 $v = u_t$를 넣으면 $a_t(u_t, u_t) = \ell_t(u_t)$이므로 $E_t(u_t) = -\frac{1}{2}\, \ell_t(u_t)$이고, 둘째 미분계수는 첫째의 $-\frac{1}{2}$배이다.
:::

## 예시와 반례

:::example[수 하나로 된 문제]
$H = \mathbb{R}$, $a_t(x, y) = (2 + t)\, xy$, $\ell_t(y) = 6y$라 합시다. $u_t = \frac{6}{2 + t}$이고 $u_0 = 3$입니다.

- $J(v) = v$이면 $q = \frac{1}{2}$이고 (2)의 값은 $-3 \cdot \frac{1}{2} = -\frac{3}{2}$입니다. $\frac{6}{2 + t}$를 미분한 값과 같습니다.
- $J_t(v) = v^2$이면 $J'(h) = 6h$이므로 $q = 3$이고 (3)의 값은 $-9$입니다. $\frac{36}{(2 + t)^2}$을 미분하면 $t = 0$에서 $-\frac{72}{8} = -9$입니다.
- 컴플라이언스는 $\frac{36}{2 + t}$이고 미분계수는 $-9$입니다. (5)의 $-a'(u_0, u_0) = -9$와 같습니다.
:::

:::counterexample[두 자리를 바꾸어 푼 수반 방정식]
형식이 대칭이 아니면 수반 방정식에서 미지의 벡터를 첫째 자리에 둘 수 없습니다. $H = \mathbb{R}^2$이고
$$
\begin{aligned}
a_t(x, y) = {}&(1 + t)\, x_1y_1 \\
&+ x_2y_2 + x_1y_2
\end{aligned}
$$
라 합시다. $a_0(x, x) = x_1^2 + x_2^2 + x_1x_2 \ge \frac{1}{2}(x_1^2 + x_2^2)$입니다. $\ell_t(y) = y_1$, $J(v) = v_2$로 둡시다. $(1 + t)u_1 = 1$, $u_1 + u_2 = 0$이므로 $J(u_t) = -\frac{1}{1 + t}$이고 $0$에서의 미분계수는 $1$입니다.

수반 방정식 $a_0(v, q) = v_2$는 $q_1 + q_2 = 0$, $q_2 = 1$이므로 $q = (-1, 1)$입니다. $u_0 = (1, -1)$이고 $-a'(u_0, q) = -1 \cdot (-1) = 1$로 맞습니다. 두 자리를 바꾸어 $a_0(q, v) = v_2$를 풀면 $q = (0, 1)$이고 $-a'(u_0, q) = 0$이 되어 틀립니다.
:::

:::remark[수반작용소와의 관계]
이름이 비슷한 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]와는 다른 것이지만 이어져 있습니다. 랙스–밀그램 정리의 (1)에 의해 $a(x, y) = \langle x, By \rangle$인 유계 작용소 $B$가 있습니다. $\ell(v) = \langle g, v \rangle$, $J(v) = \langle p, v \rangle$로 쓰면 상태방정식은 $B^*u = g$이고 수반 방정식은 $Bq = p$입니다. 수반 상태는 벡터이고, 두 방정식의 작용소가 서로 수반작용소입니다. $a$가 대칭이면 $B^* = B$입니다.
:::

## 확인 질문

:::check[하중 백 개와 계기 하나가 있을 때, 모든 하중에서 계기의 값을 얻으려면 방정식을 몇 번 풀면 되는가? 하중 하나와 계기 백 개이면 어떤가?]
두 경우 모두 한 번입니다. 앞의 경우에는 수반 방정식을 한 번 풀어 하중마다 $\ell(q)$를 셈합니다. 뒤의 경우에는 상태방정식을 한 번 풀어 계기마다 $J(u)$를 셈합니다.
:::

:::check[하중은 바뀌지 않고 $a_0$이 대칭이며 모든 $v$에서 $a'(v, v) \ge 0$이면 컴플라이언스의 미분계수의 부호는 무엇인가?]
$0$ 이하입니다. (5)에서 $\ell' = 0$이므로 미분계수는 $-a'(u_0, u_0)$입니다. 형식이 커지는 쪽으로 매개변수를 움직일 때 컴플라이언스의 미분계수는 양수일 수 없습니다.
:::
