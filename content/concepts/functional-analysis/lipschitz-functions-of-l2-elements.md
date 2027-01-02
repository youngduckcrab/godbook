---
title: 립시츠 함수와의 합성과 부호
title_en: Lipschitz Functions of L² Elements and Positivity
aliases: [𝐋² 원소의 양의 부분, 𝐋² 원소의 부호, 0 이상인 원소, superposition by a Lipschitz function, positive part of an L² element, nonnegative element]
kind: theorem
field: functional-analysis
msc: ["46E30", "47H30"]
level: undergrad
summary: 점에서의 값이 없는 𝐋² 의 원소에도 립시츠 연속인 실함수를 합성할 수 있다는 것을 보인다. 이로써 양의 부분과 음의 부분과 절댓값을 정하고, 원소가 0 이상이라는 말을 시험함수와의 내적으로 정한 뒤 그 말과 양의 부분이 맞는다는 것을 증명한다.
requires: [square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, mollification-in-l2, integral-on-an-open-set, lipschitz-continuity, lipschitz-map, extension-from-a-dense-subspace, completion-of-an-inner-product-space, convex-set, bounded-linear-operator]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "2.1 Function spaces (p.13)"
    checked: original
    note: "출처에는 Lᵖ 공간의 정의가 있고, 그 원소는 거의 모든 점에서 같은 함수의 모임이므로 합성과 부호는 점마다의 값으로 정해진다. 이 강의의 𝐋² 의 원소에는 점에서의 값이 없어서 그렇게 할 수 없다. 진술과 증명은 이 강의의 정의에 맞추어 적었다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1 Preliminaries: Sobolev and Hölder spaces, 성질 (S9) (p.5), Proposition 1.13 의 증명 (p.15)"
    checked: original
    note: "출처는 W^{1,p} 의 함수에서 점마다의 값으로 u⁺ = max{u, 0}, u⁻ = max{−u, 0} 을 정하고 u = u⁺ − u⁻ 와 u⁺u⁻ = 0 을 쓴다. (3)의 앞의 두 줄에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 열린집합이다. $\mathcal{R}^2(\Omega)$와 $C_c(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\mathbf{L}^2(\Omega)$와 $J_\Omega f$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$와 $\operatorname{ext}_\Omega$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{M}_g$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 것이다. 립시츠 연속과 립시츠 상수는 [[lipschitz-continuity|립시츠 연속]]의 것이다.

실함수 $\theta : \mathbb{R} \to \mathbb{R}$가 립시츠 연속이고, $\Omega$가 유계이거나 $\theta(0) = 0$일 때 $\theta$를 $\Omega$에서 **합성할 수 있다**고 하자. 이 말은 이 강의에서 쓰려고 정한 것이다.

1. (합성) $\theta$가 $\Omega$에서 합성할 수 있고 $L$이 $\theta$의 립시츠 상수라 하자. 모든 $f \in \mathcal{R}^2(\Omega)$에서 $\theta \circ f \in \mathcal{R}^2(\Omega)$이고, $J_\Omega f$를 $J_\Omega(\theta \circ f)$로 보내는 연속 사상 $\mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega)$가 정확히 하나 있다. 이 사상에 의한 $u$의 상을 $\theta(u)$로 쓴다.
   - (i) 모든 $u, v \in \mathbf{L}^2(\Omega)$에서 $\lVert \theta(u) - \theta(v) \rVert \le L\lVert u - v \rVert$이다. $\theta(0) = 0$이면 $\lVert \theta(u) \rVert \le L\lVert u \rVert$이다.
   - (ii) $\eta$도 $\Omega$에서 합성할 수 있으면 $\theta \circ \eta$, $\theta + \eta$와 모든 실수 $\alpha$에 대한 $\alpha\theta$도 그렇고, $(\theta \circ \eta)(u) = \theta(\eta(u))$, $(\theta + \eta)(u) = \theta(u) + \eta(u)$, $(\alpha\theta)(u) = \alpha\,\theta(u)$이다.
   - (iii) $V \subseteq \Omega$가 열린집합이면 $\operatorname{res}_V(\theta(u)) = \theta(\operatorname{res}_V u)$이다. $\theta(0) = 0$이고 $w \in \mathbf{L}^2(V)$이면 $\theta(\operatorname{ext}_\Omega w) = \operatorname{ext}_\Omega(\theta(w))$이다.
   - (iv) $N$이 $\Omega$에서 [[integral-on-an-open-set|뺄 수 있는 집합]]이고 $f \in \mathcal{R}^2(\Omega - N)$이면 $\theta(J_\Omega f) = J_\Omega(\theta \circ f)$이다.
2. (원소의 함수를 곱하기) $g : \mathbb{R} \to \mathbb{R}$가 유계이고 립시츠 연속이며 $|g| \le \beta$라 하자. $g(0) = 0$일 필요도 $\Omega$가 유계일 필요도 없다. $u \in \mathbf{L}^2(\Omega)$마다 유계 작용소 $\mathsf{M}_{g(u)} : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega)$를 대응시키는 방법 가운데, 모든 $f \in \mathcal{R}^2(\Omega)$에서 $\mathsf{M}_{g(J_\Omega f)} = \mathsf{M}_{g \circ f}$이고 모든 $v \in \mathbf{L}^2(\Omega)$에서 $u$를 $\mathsf{M}_{g(u)}v$로 보내는 사상이 연속인 것이 정확히 하나 있다. 모든 $u, v, w \in \mathbf{L}^2(\Omega)$에서 다음이 성립한다.
   - (i) $\lVert \mathsf{M}_{g(u)}v \rVert \le \beta\lVert v \rVert$이고 $\langle \mathsf{M}_{g(u)}v, w \rangle = \langle v, \mathsf{M}_{g(u)}w \rangle$이다.
   - (ii) $h : \mathbb{R} \to \mathbb{R}$도 유계이고 립시츠 연속이면 $gh$와 $g + h$도 그렇고 $\mathsf{M}_{g(u)}\mathsf{M}_{h(u)} = \mathsf{M}_{(gh)(u)}$, $\mathsf{M}_{g(u)} + \mathsf{M}_{h(u)} = \mathsf{M}_{(g + h)(u)}$이다. $a : \Omega \to \mathbb{R}$가 유계이고 상자마다 적분가능하면 $\mathsf{M}_a\mathsf{M}_{g(u)} = \mathsf{M}_{g(u)}\mathsf{M}_a$이다.
   - (iii) 실수 $c$가 $c \le g$를 만족하면 $\langle \mathsf{M}_{g(u)}v, v \rangle \ge c\lVert v \rVert^2$이다.
   - (iv) $g$가 $\Omega$에서 합성할 수 있고 $\varphi \in C_c(\Omega)$이면 $\mathsf{M}_{g(u)}J_\Omega\varphi = \mathsf{M}_\varphi(g(u))$이다.
   - (v) $V \subseteq \Omega$가 열린집합이면 $\operatorname{res}_V(\mathsf{M}_{g(u)}v) = \mathsf{M}_{g(\operatorname{res}_V u)}(\operatorname{res}_V v)$이다.
3. (양의 부분) 실수 $t$에 대하여 $t^+ = \max\{t, 0\}$, $t^- = \max\{-t, 0\}$으로 둔다. $t$를 $t^+$, $t^-$, $|t|$로 보내는 함수는 모든 열린집합에서 합성할 수 있다. $u \in \mathbf{L}^2(\Omega)$에 이 함수들을 합성한 원소를 $u^+$, $u^-$, $|u|$로 쓰면
   $$
   \begin{gathered}
   u = u^+ - u^-, \quad |u| = u^+ + u^-, \\
   \langle u^+, u^- \rangle = 0, \\
   \langle u, u^- \rangle = -\lVert u^- \rVert^2, \\
   \lVert u \rVert^2 = \lVert u^+ \rVert^2 + \lVert u^- \rVert^2 = \lVert\,|u|\,\rVert^2
   \end{gathered}
   $$
   이다.
4. ($0$ 이상인 원소) $u \in \mathbf{L}^2(\Omega)$가 $0 \le \varphi$인 모든 $\varphi \in C_c(\Omega)$에서 $\langle u, J_\Omega\varphi \rangle \ge 0$을 만족할 때 $u \ge 0$으로 쓰고 $u$가 **$0$ 이상**이라고 한다. $v - u \ge 0$이면 $u \le v$로 쓴다.
   - (i) 다음 셋은 서로 같다. (가) $u \ge 0$이다. (나) $u = u^+$이다. (다) $0 \le \varphi$인 모든 $\varphi \in C_c^\infty(\Omega)$에서 $\langle u, J_\Omega\varphi \rangle \ge 0$이다.
   - (ii) $\{u \in \mathbf{L}^2(\Omega) : u \ge 0\}$은 [[convex-set|볼록집합]]인 닫힌집합이고, 그 두 원소의 합과 $0$ 이상인 실수배에 대하여 닫혀 있다. $u \ge 0$이고 $v \ge 0$이면 $\langle u, v \rangle \ge 0$이다. $u \ge 0$이고 $-u \ge 0$이면 $u = 0$이다.
   - (iii) $f \in \mathcal{R}^2(\Omega)$라 하자. $0 \le f$이면 $J_\Omega f \ge 0$이다. 거꾸로 $J_\Omega f \ge 0$이면 $f$가 연속인 $\Omega$의 모든 점 $x$에서 $f(x) \ge 0$이다.
   - (iv) $u \ge 0$이면 $\operatorname{res}_V u \ge 0$이고, $w \in \mathbf{L}^2(V)$가 $0$ 이상이면 $\operatorname{ext}_\Omega w \ge 0$이다. $\theta$가 $\Omega$에서 합성할 수 있고 $0 \le \theta$이면 모든 $u$에서 $\theta(u) \ge 0$이다. 특히 $u^+$, $u^-$, $|u|$는 $0$ 이상이다. $g$가 (2)와 같고 $0 \le g$이며 $v \ge 0$이면 $\mathsf{M}_{g(u)}v \ge 0$이다.
:::

:::english
Let $\Omega$ be an open subset of $\mathbb{R}^n$. The notations $\mathcal{R}^2(\Omega)$ and $C_c(\Omega)$ are as in the entry on square-integrable functions on an open set, $\mathbf{L}^2(\Omega)$ and $J_\Omega f$ as in the entry on the space $\mathbf{L}^2$ of an open set, $\operatorname{res}_V$ and $\operatorname{ext}_\Omega$ as in the entry on restriction and extension by zero, and $\mathsf{M}_g$ as in the entry on multiplication by bounded functions. Lipschitz continuity and Lipschitz constants are as in the corresponding entry.

We say that a real function $\theta : \mathbb{R} \to \mathbb{R}$ is **composable** on $\Omega$ if $\theta$ is Lipschitz continuous and either $\Omega$ is bounded or $\theta(0) = 0$. This term is introduced for use in this course.

1. (Composition) Let $\theta$ be composable on $\Omega$ and let $L$ be a Lipschitz constant of $\theta$. For every $f \in \mathcal{R}^2(\Omega)$ we have $\theta \circ f \in \mathcal{R}^2(\Omega)$, and there is exactly one continuous map $\mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega)$ sending $J_\Omega f$ to $J_\Omega(\theta \circ f)$. The image of $u$ under this map is written $\theta(u)$.
   - (i) For all $u, v \in \mathbf{L}^2(\Omega)$ we have $\lVert \theta(u) - \theta(v) \rVert \le L\lVert u - v \rVert$. If $\theta(0) = 0$, then $\lVert \theta(u) \rVert \le L\lVert u \rVert$.
   - (ii) If $\eta$ is also composable on $\Omega$, so are $\theta \circ \eta$, $\theta + \eta$ and $\alpha\theta$ for every real $\alpha$, and $(\theta \circ \eta)(u) = \theta(\eta(u))$, $(\theta + \eta)(u) = \theta(u) + \eta(u)$, $(\alpha\theta)(u) = \alpha\,\theta(u)$.
   - (iii) If $V \subseteq \Omega$ is open, then $\operatorname{res}_V(\theta(u)) = \theta(\operatorname{res}_V u)$. If $\theta(0) = 0$ and $w \in \mathbf{L}^2(V)$, then $\theta(\operatorname{ext}_\Omega w) = \operatorname{ext}_\Omega(\theta(w))$.
   - (iv) If $N$ is a negligible relatively closed subset of $\Omega$ and $f \in \mathcal{R}^2(\Omega - N)$, then $\theta(J_\Omega f) = J_\Omega(\theta \circ f)$.
2. (Multiplying by a function of an element) Let $g : \mathbb{R} \to \mathbb{R}$ be bounded and Lipschitz continuous with $|g| \le \beta$. Neither $g(0) = 0$ nor boundedness of $\Omega$ is needed. There is exactly one way to assign to each $u \in \mathbf{L}^2(\Omega)$ a bounded operator $\mathsf{M}_{g(u)} : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega)$ such that $\mathsf{M}_{g(J_\Omega f)} = \mathsf{M}_{g \circ f}$ for all $f \in \mathcal{R}^2(\Omega)$ and such that the map sending $u$ to $\mathsf{M}_{g(u)}v$ is continuous for every $v \in \mathbf{L}^2(\Omega)$. For all $u, v, w \in \mathbf{L}^2(\Omega)$ the following hold.
   - (i) $\lVert \mathsf{M}_{g(u)}v \rVert \le \beta\lVert v \rVert$ and $\langle \mathsf{M}_{g(u)}v, w \rangle = \langle v, \mathsf{M}_{g(u)}w \rangle$.
   - (ii) If $h : \mathbb{R} \to \mathbb{R}$ is also bounded and Lipschitz continuous, so are $gh$ and $g + h$, and $\mathsf{M}_{g(u)}\mathsf{M}_{h(u)} = \mathsf{M}_{(gh)(u)}$, $\mathsf{M}_{g(u)} + \mathsf{M}_{h(u)} = \mathsf{M}_{(g + h)(u)}$. If $a : \Omega \to \mathbb{R}$ is bounded and integrable on every box, then $\mathsf{M}_a\mathsf{M}_{g(u)} = \mathsf{M}_{g(u)}\mathsf{M}_a$.
   - (iii) If a real number $c$ satisfies $c \le g$, then $\langle \mathsf{M}_{g(u)}v, v \rangle \ge c\lVert v \rVert^2$.
   - (iv) If $g$ is composable on $\Omega$ and $\varphi \in C_c(\Omega)$, then $\mathsf{M}_{g(u)}J_\Omega\varphi = \mathsf{M}_\varphi(g(u))$.
   - (v) If $V \subseteq \Omega$ is open, then $\operatorname{res}_V(\mathsf{M}_{g(u)}v) = \mathsf{M}_{g(\operatorname{res}_V u)}(\operatorname{res}_V v)$.
3. (Positive part) For real $t$ put $t^+ = \max\{t, 0\}$ and $t^- = \max\{-t, 0\}$. The functions sending $t$ to $t^+$, $t^-$ and $|t|$ are composable on every open set. Writing $u^+$, $u^-$, $|u|$ for the elements obtained by composing them with $u \in \mathbf{L}^2(\Omega)$, we have
   $$
   \begin{gathered}
   u = u^+ - u^-, \quad |u| = u^+ + u^-, \\
   \langle u^+, u^- \rangle = 0, \\
   \langle u, u^- \rangle = -\lVert u^- \rVert^2, \\
   \lVert u \rVert^2 = \lVert u^+ \rVert^2 + \lVert u^- \rVert^2 = \lVert\,|u|\,\rVert^2.
   \end{gathered}
   $$
4. (Nonnegative elements) If $u \in \mathbf{L}^2(\Omega)$ satisfies $\langle u, J_\Omega\varphi \rangle \ge 0$ for all $\varphi \in C_c(\Omega)$ with $0 \le \varphi$, we write $u \ge 0$ and call $u$ **nonnegative**. We write $u \le v$ if $v - u \ge 0$.
   - (i) The following three are equivalent. (a) $u \ge 0$. (b) $u = u^+$. (c) $\langle u, J_\Omega\varphi \rangle \ge 0$ for all $\varphi \in C_c^\infty(\Omega)$ with $0 \le \varphi$.
   - (ii) The set $\{u \in \mathbf{L}^2(\Omega) : u \ge 0\}$ is a closed convex set, and it is closed under sums of two elements and under multiples by nonnegative real numbers. If $u \ge 0$ and $v \ge 0$, then $\langle u, v \rangle \ge 0$. If $u \ge 0$ and $-u \ge 0$, then $u = 0$.
   - (iii) Let $f \in \mathcal{R}^2(\Omega)$. If $0 \le f$, then $J_\Omega f \ge 0$. Conversely, if $J_\Omega f \ge 0$, then $f(x) \ge 0$ at every point $x$ of $\Omega$ at which $f$ is continuous.
   - (iv) If $u \ge 0$, then $\operatorname{res}_V u \ge 0$, and if $w \in \mathbf{L}^2(V)$ is nonnegative, then $\operatorname{ext}_\Omega w \ge 0$. If $\theta$ is composable on $\Omega$ and $0 \le \theta$, then $\theta(u) \ge 0$ for all $u$. In particular $u^+$, $u^-$, $|u|$ are nonnegative. If $g$ is as in (2), $0 \le g$ and $v \ge 0$, then $\mathsf{M}_{g(u)}v \ge 0$.
:::

## 직관

함수 $f$에서는 $\max\{f(x), 0\}$을 점마다 계산하면 양의 부분이 됩니다. $\mathbf{L}^2(\Omega)$의 원소에는 점에서의 값이 없으므로 이렇게 할 수 없습니다. 대신 두 함수의 거리가 $d$이면 양의 부분끼리의 거리도 $d$를 넘지 않는다는 사실을 씁니다. 함수들이 어떤 원소에 가까워지면 그 양의 부분들도 어떤 원소에 가까워지고, 그것을 원소의 양의 부분이라고 부르면 됩니다. 이 방법은 기울기가 유계인 함수, 곧 립시츠 연속인 $\theta$에서 그대로 통합니다.

부호도 값 없이 정합니다. $0$ 이상인 가중치로 낸 모든 평균이 $0$ 이상이면 원소가 $0$ 이상이라고 합니다. 음의 부분이 남아 있으면 그곳에 놓인 가중치의 평균이 음수가 되므로 들키게 됩니다. 이것이 (4)의 (i)의 내용입니다.

## 증명

:::idea
점마다의 부등식 $|\theta(s) - \theta(t)| \le L|s - t|$가 $\mathbf{L}^2$의 부등식이 되므로, 조밀한 부분집합에서 정한 사상이 연속적으로 늘어난다. 등식은 함수가 주는 원소에서 확인하고 연속성으로 넘긴다.
:::

:::hint
(2)에서는 먼저 $v = J_\Omega\varphi$, $\varphi \in C_c(\Omega)$를 고정하고 $u$에 대하여 늘인 뒤, $v$에 대하여 늘인다.
:::

:::hint
(4)에서 $u \ge 0$이면 $u^-$는 $0$ 이상인 시험함수가 주는 원소의 극한이므로 $\langle u, u^- \rangle \ge 0$이다. 이것을 (3)의 $\langle u, u^- \rangle = -\lVert u^- \rVert^2$과 견주어 보라.
:::

:::proof
제곱적분가능한 함수의 번호를 "제곱 (1)", 유계 함수를 곱하는 작용소의 번호를 "곱 (1)"처럼 적는다. $D = J_\Omega(C_c(\Omega))$는 $\mathbf{L}^2(\Omega)$에서 조밀하다.

**(1).** 적분 (2)의 (v)에 의해 $\theta \circ f$는 상자마다 적분가능하고 $|\theta \circ f| \le |\theta(0)| + L|f|$이다. $\theta(0) = 0$이거나, $\Omega$가 유계여서 상수함수가 $\mathcal{R}^2(\Omega)$의 원소이므로 $\theta \circ f \in \mathcal{R}^2(\Omega)$이다. 점마다 $|\theta \circ f - \theta \circ f_1| \le L|f - f_1|$이므로
$$
\begin{aligned}
&\lVert J_\Omega(\theta \circ f) - J_\Omega(\theta \circ f_1) \rVert \\
&\quad \le L\lVert J_\Omega f - J_\Omega f_1 \rVert
\end{aligned}
$$
이다. 따라서 $J_\Omega(\theta \circ f)$는 원소 $J_\Omega f$만으로 정해지고, 조밀한 부분집합 $J_\Omega(\mathcal{R}^2(\Omega))$에서 정의된 이 사상은 [[lipschitz-map|립시츠 사상]]이다. [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (2)와 (3)의 (i)에 의해 하나뿐인 연속 사상으로 늘어나고 (i)의 첫 부등식이 성립한다. $\theta(0) = 0$이면 $v = 0$으로 둔다.

(ii) 함수의 립시츠 상수는 곱과 합과 $|\alpha|$배로 주어지고, $\Omega$가 유계가 아니면 $\theta(0) = \eta(0) = 0$이므로 세 함수도 $0$에서 $0$이다. 등식의 두 쪽은 $u$에 대하여 연속이고 $u = J_\Omega f$에서 같다. (iii) $\theta$는 $V$에서도 합성할 수 있다. 첫 식은 $u = J_\Omega f$에서 두 쪽이 $J_V(\theta \circ f|_V)$이다. 둘째 식은 $w = J_V\varphi$, $\varphi \in C_c(V)$에서 두 쪽이 모두 $\theta \circ \varphi$를 $0$으로 늘인 함수가 주는 원소이다. (iv) $\mathbf{L}^2(\Omega - N)$에서 $\mathbf{L}^2(\Omega)$로의 사상 가운데 열린집합의 𝐋² 공간의 (3)의 (iii)의 것을 $\iota$라 하자. $\theta(\iota(w)) = \iota(\theta(w))$는 $w = J_{\Omega - N}\varphi$, $\varphi \in C_c(\Omega - N)$에서 (iii)의 둘째 식과 같은 이유로, $\theta(0) \ne 0$이면 $\theta - \theta(0)$에 상수함수를 더하여 성립하고, 두 쪽이 연속이므로 모든 $w$에서 성립한다. $w = J_{\Omega - N}f$로 둔다.

**(2).** $\Lambda$를 $g$의 립시츠 상수라 하자. 조건을 만족하는 방법은 많아야 하나이다. $v$를 고정하면 $u$의 연속 사상이 조밀한 부분집합에서 정해지기 때문이다.

$\varphi \in C_c(\Omega)$라 하자. $f, f_1 \in \mathcal{R}^2(\Omega)$이면
$$
\begin{aligned}
&\lVert (g \circ f)\varphi - (g \circ f_1)\varphi \rVert_\Omega \\
&\quad \le \Lambda \sup|\varphi| \cdot \lVert f - f_1 \rVert_\Omega
\end{aligned}
$$
이므로 (1)에서처럼 $J_\Omega f$를 $J_\Omega((g \circ f)\varphi)$로 보내는 사상은 연속 사상 $G_\varphi : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega)$로 늘어난다. 모든 $u$에서 $G_{\alpha\varphi + \psi}(u) = \alpha G_\varphi(u) + G_\psi(u)$이고 $\lVert G_\varphi(u) \rVert \le \beta\lVert \varphi \rVert_\Omega$이다. 둘 다 $u = J_\Omega f$에서 분명하고 두 쪽이 연속이다. 따라서 $u$를 고정하면 $\varphi$를 $G_\varphi(u)$로 보내는 사상은 [[completion-of-an-inner-product-space|내적공간의 완비화]]의 (3)에 의해 노름이 $\beta$ 이하인 작용소로 늘어난다. 이것을 $\mathsf{M}_{g(u)}$로 둔다. $u = J_\Omega f$이면 $\mathsf{M}_{g(u)}$와 $\mathsf{M}_{g \circ f}$는 $D$에서 같으므로 같다. $v$를 고정하고 $\varepsilon > 0$이라 하자. $\lVert v - J_\Omega\varphi \rVert < \varepsilon$인 $\varphi \in C_c(\Omega)$를 잡으면
$$
\begin{aligned}
&\lVert \mathsf{M}_{g(u)}v - \mathsf{M}_{g(u_1)}v \rVert \\
&\quad \le 2\beta\varepsilon + \lVert G_\varphi(u) - G_\varphi(u_1) \rVert
\end{aligned}
$$
이므로 $u$를 $\mathsf{M}_{g(u)}v$로 보내는 사상은 연속이다.

(i)의 대칭과 (iii)은 곱 (1), (3)에 의해 $u = J_\Omega f$에서 성립하고 두 쪽이 $u$에 대하여 연속이다. (ii) $|gh(s) - gh(t)|$는 두 립시츠 상수와 두 상계로 눌리므로 $gh$도 립시츠 연속이고, $g + h$는 분명하다. $v$를 고정한다. $|h| \le \beta'$이면
$$
\begin{aligned}
&\lVert \mathsf{M}_{g(u_1)}\mathsf{M}_{h(u_1)}v - \mathsf{M}_{g(u)}\mathsf{M}_{h(u)}v \rVert \\
&\quad \le \beta\lVert \mathsf{M}_{h(u_1)}v - \mathsf{M}_{h(u)}v \rVert \\
&\qquad + \lVert (\mathsf{M}_{g(u_1)} - \mathsf{M}_{g(u)})\mathsf{M}_{h(u)}v \rVert
\end{aligned}
$$
이므로 곱의 식의 왼쪽도 $u$에 대하여 연속이고, $u = J_\Omega f$에서는 곱 (1)이다. 나머지 두 식도 같다. (iv) $u = J_\Omega f$이면 두 쪽이 $J_\Omega((g \circ f)\varphi)$이고, 두 쪽이 연속이다. (v) $u = J_\Omega f$에서는 곱 (4)의 (i)이고, 두 쪽이 $u$에 대하여 연속이다.

**(3).** 세 함수는 $1$이 립시츠 상수이고 $0$에서 $0$이다. $t = t^+ - t^-$, $|t| = t^+ + t^-$와 (1)의 (ii)에서 첫 줄이 나온다. $t^+t^- = 0$, $t\,t^- = -(t^-)^2$이므로 둘째 줄은 $u = J_\Omega f$에서 적분의 등식이고, 두 쪽은 $u$에 대하여 연속이다. 셋째 줄은 첫 줄과 $\langle u^+, u^- \rangle = 0$에서 나온다.

**(4).** $P = \{J_\Omega\varphi : \varphi \in C_c(\Omega),\ 0 \le \varphi\}$로 쓴다. 먼저 모든 $u$에서 $u^+$와 $u^-$가 $\overline{P}$의 원소라는 것을 보인다. $u$에 얼마든지 가까운 $J_\Omega\varphi$가 있고, $\varphi^+$, $\varphi^-$는 $0$ 이상인 $C_c(\Omega)$의 원소이며, (1)의 (i)에 의해 $J_\Omega(\varphi^+)$와 $u^+$의 거리는 $J_\Omega\varphi$와 $u$의 거리 이하이다. $u^-$도 같다.

(i) (가)이면 내적의 연속성에 의해 $\overline{P}$의 모든 원소와 $u$의 내적은 $0$ 이상이다. 따라서 $0 \le \langle u, u^- \rangle = -\lVert u^- \rVert^2$이고 $u^- = 0$이므로 $u = u^+$이다. (나)이면 $u \in \overline{P}$이다. $0 \le \varphi, \psi$인 $\varphi, \psi \in C_c(\Omega)$에서 $\int_\Omega \psi\varphi \ge 0$이므로 $\langle u, J_\Omega\varphi \rangle \ge 0$이다. (가)이면 (다)이다. (다)라 하고 $\varphi \in C_c(\Omega)$가 $0 \le \varphi$라 하자. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (4)의 (iii)에 의해 작은 $\varepsilon$에서 $\varphi^{[\varepsilon]} \in C_c^\infty(\Omega)$는 $0$ 이상이고, 한 콤팩트 집합 밖에서 $0$이면서 $\varphi$로 고르게 수렴하므로 $J_\Omega(\varphi^{[\varepsilon]})$은 $J_\Omega\varphi$로 수렴한다. 따라서 $\langle u, J_\Omega\varphi \rangle \ge 0$이다.

(ii) 이 집합은 $\varphi$마다의 닫힌집합 $\{u : \langle u, J_\Omega\varphi \rangle \ge 0\}$의 교집합이므로 닫힌집합이고, 합과 $0$ 이상인 실수배에 대하여 닫혀 있으므로 볼록하다. $u \ge 0$, $v \ge 0$이면 $v = v^+ \in \overline{P}$이므로 $\langle u, v \rangle \ge 0$이다. $-u \ge 0$이기도 하면 $v = -u$로 두어 $-\lVert u \rVert^2 \ge 0$이다.

(iii) $0 \le f$이면 $\langle J_\Omega f, J_\Omega\varphi \rangle = \int_\Omega f\varphi \ge 0$이다. 거꾸로 $J_\Omega f \ge 0$이면 (i)에 의해 $J_\Omega(f^-) = (J_\Omega f)^- = 0$이다. $f$가 $x$에서 연속이면 $f^-$도 그러하므로 제곱 (2)에 의해 $f^-(x) = 0$이다.

(iv) $\varphi \in C_c(V)$가 $0 \le \varphi$이면 $\langle \operatorname{res}_V u, J_V\varphi \rangle = \langle u, \operatorname{ext}_\Omega J_V\varphi \rangle \ge 0$이다. $\varphi \in C_c(\Omega)$가 $0 \le \varphi$이면 $\langle \operatorname{ext}_\Omega w, J_\Omega\varphi \rangle = \langle w, J_V(\varphi|_V) \rangle$이고, (ii)와 (iii)에 의해 $0$ 이상이다. $0 \le \theta$이면 $f \in \mathcal{R}^2(\Omega)$마다 $J_\Omega(\theta \circ f) \ge 0$이고, $\theta(u)$는 이런 원소의 극한이므로 닫힌집합이라는 (ii)에 의해 $0$ 이상이다. 마지막으로 $v = v^+$이므로 $v$는 $\overline{P}$에 들고, $\varphi \in C_c(\Omega)$가 $0 \le \varphi$이면 $\mathsf{M}_{g \circ f}J_\Omega\varphi = J_\Omega((g \circ f)\varphi) \ge 0$이다. $\mathsf{M}_{g(u)}v$가 $u$와 $v$에 대하여 각각 연속이므로 결론이 성립한다.
:::

## 예시와 반례

:::example[양의 부분의 계산]
$\Omega = (0, 2\pi)$이고 $u = J_\Omega\sin$이라 합시다. $u^+$는 $(0, \pi)$에서 $\sin x$이고 나머지에서 $0$인 함수가 주는 원소입니다. $\lVert u^+ \rVert^2 = \int_0^\pi \sin^2 x\,dx = \frac{\pi}{2}$이고 $\lVert u^- \rVert^2$도 $\frac{\pi}{2}$이므로 합은 $\lVert u \rVert^2 = \pi$입니다.
:::

:::example[위아래를 자르기]
$a \le 0 \le b$이고 $\theta(t) = \min\{\max\{t, a\}, b\}$이면 $1$이 $\theta$의 립시츠 상수이고 $\theta(0) = 0$입니다. $\theta(u)$는 $u$의 크기를 $[a, b]$ 안으로 자른 원소입니다. $b - \theta(t) \ge 0$이고 $\theta(t) - a \ge 0$이므로, $\Omega$가 유계이면 (4)의 (iv)에 의해 $aJ_\Omega 1 \le \theta(u) \le bJ_\Omega 1$입니다.
:::

:::counterexample[립시츠 연속이 아닌 함수]
$\Omega = (0, 1)$에서 $\theta(t) = t^2$은 립시츠 연속이 아닙니다. $f(x) = x^{-1/4}$은 $\mathcal{R}^2(\Omega)$의 원소이지만 $\theta \circ f = x^{-1/2}$은 아닙니다. 그래서 $\mathbf{L}^2(\Omega)$의 원소의 제곱은 일반적으로 $\mathbf{L}^2(\Omega)$의 원소가 아닙니다.
:::

:::counterexample[유계가 아닌 열린집합과 $\theta(0) \ne 0$]
$\Omega = \mathbb{R}$이고 $\theta$가 값이 $1$인 상수함수이면 $\theta$는 립시츠 연속이지만, $\theta \circ f = 1$은 제곱의 적분이 $\infty$입니다. 그래서 (1)에서는 $\Omega$가 유계이거나 $\theta(0) = 0$이라고 가정합니다. (2)의 곱하는 작용소는 이때에도 있고, 항등사상입니다.
:::

## 확인 질문

:::check[$u \ge 0$이고 $\lVert u - v \rVert < \varepsilon$이면 $v^-$의 노름은 얼마나 작은가?]
$u^- = 0$이고 $t$를 $t^-$로 보내는 함수의 립시츠 상수가 $1$이므로 $\lVert v^- \rVert = \lVert v^- - u^- \rVert \le \lVert v - u \rVert < \varepsilon$입니다.
:::

:::check[$u \ge 0$이 아니면 $-u \ge 0$인가?]
아닙니다. $(0, 2\pi)$에서 $\sin$이 주는 원소는 $u^+ \ne 0$이고 $u^- \ne 0$이므로 $u$도 $-u$도 $0$ 이상이 아닙니다. $\le$는 부분적인 순서일 뿐입니다.
:::
