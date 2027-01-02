---
title: 매개변수를 갖는 약한 문제의 미분
title_en: Differentiating a Weak Problem with Respect to a Parameter
aliases: [약한 문제, 상태방정식, 고르게 미분가능한 형식의 모임, 상태의 미분, weak problem, state, differentiable family of bilinear forms, derivative of the state]
kind: theorem
field: functional-analysis
msc: ["47A07", "49K40", "47A55"]
level: undergrad
summary: "힐베르트 공간 위의 약한 문제에서 형식과 범함수가 매개변수에 따라 고르게 미분가능하면 해도 미분가능하다. 해의 도함수는 같은 형식을 갖고 오른쪽만 바뀐 약한 문제의 해이다. 먼저 형식과 범함수가 조금 바뀔 때 해가 얼마나 바뀌는지를 어림한다."
requires: [hilbert-space, lax-milgram-theorem, space-of-bounded-operators, bounded-linear-operator, norm-in-inner-product-space, lp-space-on-a-set]
proof: full
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "2 Shape derivatives via averaged adjoint method, 식 (2.1)–(2.2) (p.5); Lemma 3.8 (p.11)"
    checked: original
    note: "출처는 모양을 바꾸는 매개변수 t 에 따라 상태방정식의 형식이 바뀌는 문제를 다루고, Lemma 3.8 에서 상태의 차가 t 의 상수배 이하라는 것을 디리클레 문제에서 적는다. 이 항목의 (2)는 그런 어림을 힐베르트 공간의 형식에서 적은 것이고, (4)는 도함수까지 구한다. 출처의 방법은 상태의 도함수를 쓰지 않는다."
  - ref: clason-finite-element-methods
    loc: "2장, Theorem 2.7 (p.20); 8장 Generalized Galerkin approach, Theorem 8.3 과 증명 (p.62)"
    checked: original
    note: "Theorem 2.7 은 미지의 벡터를 첫째 자리에 둔 랙스–밀그램 정리로 이 항목의 (1)이다. Theorem 8.3 은 형식과 범함수를 근사한 문제의 해와 본래 해의 차를 형식의 차와 범함수의 차로 어림한다. 공간이 바뀌지 않는 경우가 (2)와 같은 종류의 어림이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 실수 위의 [[hilbert-space|힐베르트 공간]]이고 $\mathscr{L}(H, \mathbb{R})$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이다. $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 것이다.

**쌍선형 형식과 약한 문제.** [[lax-milgram-theorem|랙스–밀그램 정리]]의 반쌍선형 형식은 스칼라가 실수일 때 두 자리 각각에 대하여 선형인 함수 $a : H \times H \to \mathbb{R}$이다. 이것을 $H$ 위의 **쌍선형 형식**이라 한다. 유계와 강압적이라는 말은 그 정리의 것이다. $\ell \in \mathscr{L}(H, \mathbb{R})$일 때, 모든 $v \in H$에서
$$
a(u, v) = \ell(v)
$$
인 $u \in H$를 찾는 문제를 **약한 문제**라 하고, 그런 $u$를 이 문제의 **해** 또는 **상태**라 한다. 이 등식을 **상태방정식**이라 한다. 미지의 벡터가 형식의 첫째 자리에 있다.

**고르게 미분가능한 모임.** $t_0$이 양의 실수이고, $|t| < t_0$인 실수 $t$마다 $H$ 위의 유계인 쌍선형 형식 $a_t$가 정해져 있다고 하자. 모임 $(a_t)$가 $0$에서 **고르게 미분가능**하고 그 도함수가 유계인 쌍선형 형식 $a'$이라는 것은, 모든 양수 $\varepsilon$에 대하여 양수 $\delta \le t_0$이 있어 $|t| < \delta$인 모든 $t$와 모든 $v, w \in H$에서
$$
\begin{aligned}
&|a_t(v, w) - a_0(v, w) - t\, a'(v, w)| \\
&\quad \le \varepsilon\, |t|\, \lVert v \rVert\, \lVert w \rVert
\end{aligned}
$$
라는 것이다. 마찬가지로 $\ell_t \in \mathscr{L}(H, \mathbb{R})$의 모임 $(\ell_t)$가 $0$에서 고르게 미분가능하고 그 도함수가 $\ell' \in \mathscr{L}(H, \mathbb{R})$이라는 것은, 모든 양수 $\varepsilon$에 대하여 양수 $\delta \le t_0$이 있어 $|t| < \delta$인 모든 $t$와 모든 $v \in H$에서
$$
\begin{aligned}
&|\ell_t(v) - \ell_0(v) - t\, \ell'(v)| \\
&\quad \le \varepsilon\, |t|\, \lVert v \rVert
\end{aligned}
$$
라는 것이다.

1. (미지의 벡터가 첫째 자리에 있는 랙스–밀그램 정리) $a$가 유계이고 상수 $c$로 강압적인 쌍선형 형식이며 $\ell \in \mathscr{L}(H, \mathbb{R})$이면, 모든 $v \in H$에서 $a(u, v) = \ell(v)$인 $u \in H$가 정확히 하나 있고 $\lVert u \rVert \le c^{-1} \lVert \ell \rVert_{\mathrm{op}}$이다.
2. (해의 차의 어림) $a_0$, $a_1$이 유계인 쌍선형 형식이고 $a_1$은 상수 $c_1$로 강압적이며, $\ell_0, \ell_1 \in \mathscr{L}(H, \mathbb{R})$이라 하자. $u_0$, $u_1$은 모든 $v \in H$에서 $a_0(u_0, v) = \ell_0(v)$, $a_1(u_1, v) = \ell_1(v)$인 벡터이다. $0$ 이상인 실수 $\delta$, $\delta'$이 모든 $v, w \in H$에서 $|a_1(v, w) - a_0(v, w)| \le \delta\, \lVert v \rVert\, \lVert w \rVert$와 $|\ell_1(v) - \ell_0(v)| \le \delta' \lVert v \rVert$를 만족하면
   $$
   \lVert u_1 - u_0 \rVert \le c_1^{-1} (\delta' + \delta\, \lVert u_0 \rVert)
   $$
   이다.
3. (도함수는 하나이다) 모임 $(a_t)$가 $0$에서 고르게 미분가능하면 그 도함수는 하나뿐이다. $(\ell_t)$도 그렇다.
4. (상태의 미분) $(a_t)$와 $(\ell_t)$가 $0$에서 고르게 미분가능하고 도함수가 각각 $a'$, $\ell'$이며 $a_0$이 상수 $c$로 강압적이라 하자.
   - (i) 양수 $t_1 \le t_0$이 있어, $|t| < t_1$이면 $a_t$는 상수 $\frac{c}{2}$로 강압적이고 모든 $v \in H$에서 $a_t(u_t, v) = \ell_t(v)$인 $u_t \in H$가 정확히 하나 있다.
   - (ii) 모든 $v \in H$에서
     $$
     a_0(\dot{u}, v) = \ell'(v) - a'(u_0, v)
     $$
     인 $\dot{u} \in H$가 정확히 하나 있다.
   - (iii) 모든 양수 $\varepsilon$에 대하여 양수 $\delta \le t_1$이 있어, $|t| < \delta$이면
     $$
     \lVert u_t - u_0 - t\dot{u} \rVert \le \varepsilon\, |t|
     $$
     이다. 이 뜻에서 $\dot{u}$를 $0$에서의 **상태의 도함수**라 한다. 또 $|t| < \delta$이면 $\lVert u_t - u_0 \rVert \le (\lVert \dot{u} \rVert + 1)\, |t|$인 양수 $\delta \le t_1$이 있다.
:::

:::english
Let $H$ be a Hilbert space over the reals and let $\mathscr{L}(H, \mathbb{R})$ be as in the entry on spaces of bounded operators. The norm $\lVert \cdot \rVert_{\mathrm{op}}$ is that of the entry on bounded operators and the operator norm.

**Bilinear forms and weak problems.** When the scalars are real, a sesquilinear form in the sense of the Lax–Milgram theorem is a function $a : H \times H \to \mathbb{R}$ that is linear in each of its two slots. We call this a **bilinear form** on $H$. The words bounded and coercive are those of that theorem. For $\ell \in \mathscr{L}(H, \mathbb{R})$, the problem of finding $u \in H$ such that for all $v \in H$
$$
a(u, v) = \ell(v)
$$
is called a **weak problem**, and such a $u$ is called a **solution** of the problem or a **state**. This equation is called the **state equation**. The unknown vector is in the first slot of the form.

**Uniformly differentiable families.** Let $t_0$ be a positive real number and suppose a bounded bilinear form $a_t$ on $H$ is given for each real $t$ with $|t| < t_0$. We say that the family $(a_t)$ is **uniformly differentiable** at $0$ with derivative the bounded bilinear form $a'$ if for every positive $\varepsilon$ there is a positive $\delta \le t_0$ such that for all $t$ with $|t| < \delta$ and all $v, w \in H$
$$
\begin{aligned}
&|a_t(v, w) - a_0(v, w) - t\, a'(v, w)| \\
&\quad \le \varepsilon\, |t|\, \lVert v \rVert\, \lVert w \rVert.
\end{aligned}
$$
Likewise, a family $(\ell_t)$ of elements $\ell_t \in \mathscr{L}(H, \mathbb{R})$ is uniformly differentiable at $0$ with derivative $\ell' \in \mathscr{L}(H, \mathbb{R})$ if for every positive $\varepsilon$ there is a positive $\delta \le t_0$ such that for all $t$ with $|t| < \delta$ and all $v \in H$
$$
\begin{aligned}
&|\ell_t(v) - \ell_0(v) - t\, \ell'(v)| \\
&\quad \le \varepsilon\, |t|\, \lVert v \rVert.
\end{aligned}
$$

1. (The Lax–Milgram theorem with the unknown in the first slot) If $a$ is a bounded bilinear form that is coercive with constant $c$ and $\ell \in \mathscr{L}(H, \mathbb{R})$, then there is exactly one $u \in H$ with $a(u, v) = \ell(v)$ for all $v \in H$, and $\lVert u \rVert \le c^{-1} \lVert \ell \rVert_{\mathrm{op}}$.
2. (Estimate for the difference of solutions) Let $a_0$, $a_1$ be bounded bilinear forms with $a_1$ coercive with constant $c_1$, and let $\ell_0, \ell_1 \in \mathscr{L}(H, \mathbb{R})$. Let $u_0$, $u_1$ be vectors with $a_0(u_0, v) = \ell_0(v)$ and $a_1(u_1, v) = \ell_1(v)$ for all $v \in H$. If real numbers $\delta, \delta' \ge 0$ satisfy $|a_1(v, w) - a_0(v, w)| \le \delta\, \lVert v \rVert\, \lVert w \rVert$ and $|\ell_1(v) - \ell_0(v)| \le \delta' \lVert v \rVert$ for all $v, w \in H$, then
   $$
   \lVert u_1 - u_0 \rVert \le c_1^{-1} (\delta' + \delta\, \lVert u_0 \rVert).
   $$
3. (There is only one derivative) If the family $(a_t)$ is uniformly differentiable at $0$, it has only one derivative. The same holds for $(\ell_t)$.
4. (Derivative of the state) Let $(a_t)$ and $(\ell_t)$ be uniformly differentiable at $0$ with derivatives $a'$ and $\ell'$, and let $a_0$ be coercive with constant $c$.
   - (i) There is a positive $t_1 \le t_0$ such that for $|t| < t_1$ the form $a_t$ is coercive with constant $\frac{c}{2}$ and there is exactly one $u_t \in H$ with $a_t(u_t, v) = \ell_t(v)$ for all $v \in H$.
   - (ii) There is exactly one $\dot{u} \in H$ such that for all $v \in H$
     $$
     a_0(\dot{u}, v) = \ell'(v) - a'(u_0, v).
     $$
   - (iii) For every positive $\varepsilon$ there is a positive $\delta \le t_1$ such that $|t| < \delta$ implies
     $$
     \lVert u_t - u_0 - t\dot{u} \rVert \le \varepsilon\, |t|.
     $$
     In this sense $\dot{u}$ is called the **derivative of the state** at $0$. Moreover there is a positive $\delta \le t_1$ such that $\lVert u_t - u_0 \rVert \le (\lVert \dot{u} \rVert + 1)\, |t|$ whenever $|t| < \delta$.
:::

## 직관

미지수가 하나인 방정식 $a(t)\, u(t) = \ell(t)$를 $t$로 미분하면 $a'u + a\dot{u} = \ell'$이고, $\dot{u}$는 $a\dot{u} = \ell' - a'u$를 풀어 얻습니다. (4)는 이 계산이 무한히 많은 미지수를 가진 방정식에서도 맞는다는 것을 말합니다. 도함수를 구하는 방정식에는 처음과 같은 형식 $a_0$이 다시 나오고 오른쪽만 바뀝니다.

무한차원에서 달라지는 것은 미분가능하다는 가정입니다. 벡터 $v$, $w$를 하나씩 고정하고 $a_t(v, w)$가 $t$로 미분가능하다는 것만으로는 부족합니다. 오차가 $\lVert v \rVert\, \lVert w \rVert$에 비하여 한꺼번에 작아야 합니다. 아래 첫째 반례에서는 벡터마다는 미분가능한데 해가 미분가능하지 않습니다.

유한 개의 수로 된 매개변수 가운데 하나만 움직일 때도, $0$이 아닌 점 $s_0$에서 미분할 때도 이 정리를 씁니다. 뒤의 경우에는 $s_0 + t$에서의 문제를 $t$의 문제로 봅니다.

## 증명

:::idea
구하려는 차를 $a_0$의 첫째 자리에 넣고, 남은 것을 방정식으로 바꾼다. 그 차 자신을 둘째 자리에 넣으면 강압적이라는 가정이 노름을 어림해 준다.
:::

:::hint
(1)은 두 자리를 맞바꾼 형식에 랙스–밀그램 정리의 (3)을 쓴다.
:::

:::hint
(4)에서는 $w_t = u_t - u_0 - t\dot{u}$로 두고 $a_0(w_t, v)$를 셋으로 나눈다. $t\, a'(u_t - u_0, v)$가 나오면 (2)로 어림한다.
:::

:::proof
**(1).** $\tilde{a}(x, y) = a(y, x)$로 두면 $\tilde{a}$는 쌍선형 형식이고 $a$와 같은 상수로 유계이며 강압적이다. 랙스–밀그램 정리의 (3)을 $\tilde{a}$와 $\ell$에 쓰면 모든 $x$에서 $\tilde{a}(x, u) = \ell(x)$, 곧 $a(u, x) = \ell(x)$인 $u$가 정확히 하나 있고 어림도 그 정리의 것이다.

**(2).** $h = u_1 - u_0$이라 하자. 모든 $v$에서
$$
\begin{aligned}
a_1(h, v) &= \ell_1(v) - a_1(u_0, v) \\
&= (\ell_1(v) - \ell_0(v)) \\
&\quad - (a_1(u_0, v) - a_0(u_0, v))
\end{aligned}
$$
이다. $v = h$를 넣으면 $c_1 \lVert h \rVert^2 \le |a_1(h, h)| \le (\delta' + \delta\, \lVert u_0 \rVert)\, \lVert h \rVert$이다. $h \ne 0_H$이면 $\lVert h \rVert$로 나누고, $h = 0_H$이면 당연하다.

**(3).** $a'$과 $a''$이 모두 도함수라 하자. 양수 $\varepsilon$에 대하여 두 정의의 $\delta$ 가운데 작은 것보다 절댓값이 작고 $0$이 아닌 $t$를 잡으면, 모든 $v$, $w$에서
$$
\begin{aligned}
&|t|\, |a'(v, w) - a''(v, w)| \\
&\quad \le 2\varepsilon\, |t|\, \lVert v \rVert\, \lVert w \rVert
\end{aligned}
$$
이다. $|t|$로 나누면 왼쪽은 $t$에도 $\varepsilon$에도 관계없는 수이므로 $a'(v, w) = a''(v, w)$이다. $(\ell_t)$도 같다.

**(4).** $a'$이 상수 $C'$으로 유계라 하자.

(i) 정의에서 $\varepsilon = 1$로 둔 두 $\delta$와 $\frac{c}{2(C' + 1)}$ 가운데 가장 작은 것을 $t_1$이라 하자. $|t| < t_1$이면 모든 $v$, $w$에서
$$
\begin{aligned}
&|a_t(v, w) - a_0(v, w)| \\
&\quad \le (C' + 1)\, |t|\, \lVert v \rVert\, \lVert w \rVert \\
&\quad \le \tfrac{c}{2}\, \lVert v \rVert\, \lVert w \rVert
\end{aligned}
$$
이다. $w = v$로 두면 $|a_t(v, v)| \ge |a_0(v, v)| - \frac{c}{2} \lVert v \rVert^2 \ge \frac{c}{2} \lVert v \rVert^2$이다. $u_t$가 하나 있다는 것은 (1)이다.

(ii) $v$를 $\ell'(v) - a'(u_0, v)$로 보내는 함수는 선형이고 그 절댓값은 $(\lVert \ell' \rVert_{\mathrm{op}} + C' \lVert u_0 \rVert)\, \lVert v \rVert$ 이하이므로 $\mathscr{L}(H, \mathbb{R})$의 원소이다. (1)을 쓴다.

(iii) $|t| < t_1$이면 $|\ell_t(v) - \ell_0(v)| \le (\lVert \ell' \rVert_{\mathrm{op}} + 1)\, |t|\, \lVert v \rVert$이다. (i)의 첫 부등식과 함께 (2)를 $a_0$과 $a_t$에 쓰면
$$
\begin{aligned}
&\lVert u_t - u_0 \rVert \le K\, |t|, \\
&K = \tfrac{2}{c} \bigl(\lVert \ell' \rVert_{\mathrm{op}} + 1 \\
&\qquad + (C' + 1)\, \lVert u_0 \rVert\bigr)
\end{aligned}
$$
이다. 따라서 $\lVert u_t \rVert \le M$이다. 여기서 $M = \lVert u_0 \rVert + K t_1$이다.

$w_t = u_t - u_0 - t\dot{u}$라 하자. $a_0(u_t, v) = \ell_t(v) - (a_t(u_t, v) - a_0(u_t, v))$이므로 모든 $v$에서
$$
\begin{aligned}
&a_0(w_t, v) \\
&\quad = \ell_t(v) - \ell_0(v) - t\, \ell'(v) \\
&\qquad - \bigl(a_t(u_t, v) - a_0(u_t, v) \\
&\qquad\qquad - t\, a'(u_t, v)\bigr) \\
&\qquad - t\, a'(u_t - u_0, v)
\end{aligned}
$$
이다. 양수 $\eta$에 대하여 두 정의의 $\delta$와 $t_1$ 가운데 가장 작은 것을 $\delta_\eta$라 하고 $|t| < \delta_\eta$라 하자. $v = w_t$를 넣으면
$$
\begin{aligned}
c\, \lVert w_t \rVert^2 \le \bigl(&\eta\, |t| + \eta\, |t|\, M \\
&+ C' K\, |t|^2\bigr)\, \lVert w_t \rVert
\end{aligned}
$$
이므로 $\lVert w_t \rVert \le c^{-1} (\eta(1 + M) + C'K\, |t|)\, |t|$이다. 주어진 $\varepsilon$에 대하여 $\eta = \frac{c\,\varepsilon}{2(1 + M)}$으로 두고, $C'K\delta \le \frac{c\,\varepsilon}{2}$인 양수 $\delta \le \delta_\eta$를 잡으면 $|t| < \delta$에서 $\lVert w_t \rVert \le \varepsilon\, |t|$이다. 마지막 문장은 $\varepsilon = 1$로 두고 [[norm-in-inner-product-space|노름]]의 삼각부등식을 쓴 것이다.
:::

## 예시와 반례

:::example[수 하나로 된 문제]
$H = \mathbb{R}$, $a_t(x, y) = (2 + t)\, xy$, $\ell_t(y) = 6y$라 하고 $|t| < 2$라 합시다. $a'(x, y) = xy$, $\ell' = 0$이고 정의의 차는 모두 $0$입니다. $u_0 = 3$이고 $\dot{u}$의 방정식은 $2\dot{u}y = -3y$이므로 $\dot{u} = -\frac{3}{2}$입니다. 실제로 $u_t = \frac{6}{2 + t}$이고
$$
\begin{aligned}
&u_t - 3 + \tfrac{3}{2}\, t \\
&\quad = \frac{3t^2}{2(2 + t)}
\end{aligned}
$$
이므로 나머지는 $|t| \le 1$에서 $\frac{3}{2}\, t^2$ 이하입니다.
:::

:::example[계수의 수열]
$\varphi : \mathbb{N} \to \mathbb{R}$의 모든 값이 $[-1, 1]$에 있다고 하고, $H = \ell^2(\mathbb{N})$([[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (6)), $|t| < 1$에서 $a_t(x, y) = \langle x, y \rangle + t\, \langle \varphi x, y \rangle$라 합시다. $\varphi x$는 $s$에서의 값이 $\varphi(s)\, x(s)$인 벡터입니다. $a_t$는 $t$의 일차식이라 정의의 차가 $0$이고, $a'(x, y) = \langle \varphi x, y \rangle$입니다. $\ell_t(v) = \langle g, v \rangle$이면 $u_0 = g$이고 $\dot{u} = -\varphi g$입니다. 해는 $u_t(s) = \frac{g(s)}{1 + t\varphi(s)}$입니다.
:::

:::counterexample[벡터마다 미분가능한 것으로는 부족하다]
$H = \ell^2(\mathbb{N})$이라 하고 $|t| < 1$에서 $a_t$를 다음과 같이 정합니다. $n \ge 2$인 자연수 $n$으로 $t = \frac{1}{n}$이라 쓸 수 있으면 $a_t(x, y) = \langle x, y \rangle - \frac{1}{n}\, x(1)\, y(n)$이고, 다른 $t$에서는 $a_t(x, y) = \langle x, y \rangle$입니다.

$v$, $w$를 고정하면 $t = \frac{1}{n}$에서 $\frac{1}{t}(a_t(v, w) - a_0(v, w)) = -v(1)\, w(n)$이고, $w(n)$은 $n$이 커질 때 $0$으로 갑니다. 그래서 $t$에서의 값이 $a_t(v, w)$인 함수는 $0$에서 미분가능하고 미분계수는 $0$입니다. 도함수의 후보는 $a' = 0$뿐입니다. 그런데 $v = e_1$, $w = e_n$이면 이 값의 절댓값이 $1 = \lVert v \rVert\, \lVert w \rVert$이므로 고르게 미분가능하지 않습니다.

(4)의 결론도 깨집니다. $\ell_t(v) = v(1)$이면 $u_0 = e_1$이고, $t = \frac{1}{n}$에서 $u_t = e_1 + \frac{1}{n}\, e_n$입니다. $a' = 0$, $\ell' = 0$을 넣으면 $\dot{u} = 0_H$이어야 하지만, 이 $t$에서 $\lVert u_t - u_0 \rVert = |t|$입니다.
:::

## 확인 질문

:::check[$a_t = a_0$이 $t$에 관계없으면 (4)의 $\dot{u}$는 어떤 문제의 해인가?]
범함수를 $\ell'$으로 바꾼 약한 문제의 해입니다. $a' = 0$이므로 모든 $v$에서 $a_0(\dot{u}, v) = \ell'(v)$입니다.
:::

:::check[$H = \mathbb{R}$, $a_t(x, y) = txy$, $\ell_t(y) = y$에서는 (4)의 어느 가정이 빠지고 결론은 어떻게 되는가?]
$a_0 = 0$이 강압적이지 않습니다. $t \ne 0$에서는 $u_t = \frac{1}{t}$이고, $t = 0$에서는 모든 $y$에서 $0 = y$여야 하므로 해가 없습니다.
:::
