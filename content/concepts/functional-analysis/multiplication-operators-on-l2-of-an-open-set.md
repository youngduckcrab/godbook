---
title: 유계 함수를 곱하는 작용소
title_en: Multiplication by Bounded Functions on L²
aliases: [열린집합의 L² 위의 곱셈 작용소, 행렬값 함수를 곱하는 작용소, multiplication operator on L², matrix-valued multiplier]
kind: theorem
field: functional-analysis
msc: ["46E30", "47B38"]
level: undergrad
summary: 유계인 함수를 𝐋² 의 원소에 곱하는 작용소를 정하고 그 노름과 대칭성과 합성을 계산한다. 계수가 행렬인 경우로 넓혀, 점마다의 행렬 부등식이 작용소의 부등식으로 옮겨 간다는 것을 증명한다.
requires: [square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, integral-on-an-open-set, completion-of-an-inner-product-space, hilbert-space, bounded-linear-operator, space-of-bounded-operators, smooth-bump-functions, null-set-in-rn, boundary, matrix-product, matrix-vector-product, transpose, standard-inner-product, sum-over-a-finite-set, square-integral-completion, operators-on-sequence-spaces]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, Exercise 3.11 (p.64)"
    checked: original
    note: "Exercise 3.11 의 (i)은 Lᵖ(ℝ) 에서 가측함수를 곱하는 작용소의 노름이 그 함수의 L^∞ 노름이라는 것을 보이는 문제이고, (1)의 노름 어림은 그 한쪽 부등식에 해당한다. (ii)는 그 작용소의 수반작용소를 구하는 문제이고, (1)의 ⟨𝖬_g u, v⟩ = ⟨u, 𝖬_g v⟩ 가 실수값 함수와 p = 2 인 경우의 답에 해당한다. 출처는 르베그 적분을 쓴다. 진술과 증명은 이 강의의 정의에 맞추어 적었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 열린집합이다. $\mathcal{R}^2(\Omega)$와 $C_c(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이고, $\mathbf{L}^2(\Omega)$, $J_\Omega f$, $\mathbf{L}^2(\Omega)^m$은 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이며, $\operatorname{res}_V$와 $\operatorname{ext}_\Omega$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이다. 상자마다 적분가능과 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. $\mathscr{L}(H, H')$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이다.

이 항목에서 부분집합 $E \subseteq \Omega$가 **무시할 수 있다**는 것은 $\Omega$에 포함되는 모든 비퇴화 닫힌 상자 $R$에서 $E \cap R$이 $\mathbb{R}^n$의 [[null-set-in-rn|영집합]]이라는 뜻이다. 부피가 $0$인 집합과 $\Omega$에서 뺄 수 있는 집합은 무시할 수 있다. $g, h : \Omega \to \mathbb{R}$는 유계이고 상자마다 적분가능한 함수이다.

1. (곱하는 작용소) 모든 $f \in \mathcal{R}^2(\Omega)$에서
   $$
   \mathsf{M}_g(J_\Omega f) = J_\Omega(gf)
   $$
   인 연속 사상 $\mathsf{M}_g : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega)$가 정확히 하나 있다. $\mathsf{M}_g$는 선형이고, 실수 $\beta$가 $|g| \le \beta$를 만족하면 모든 $u$에서 $\lVert \mathsf{M}_g u \rVert \le \beta \lVert u \rVert$이다. 모든 $u, v \in \mathbf{L}^2(\Omega)$와 실수 $\alpha$에서
   $$
   \begin{gathered}
   \langle \mathsf{M}_g u, v \rangle = \langle u, \mathsf{M}_g v \rangle, \\
   \mathsf{M}_g \mathsf{M}_h = \mathsf{M}_{gh}, \\
   \mathsf{M}_{\alpha g + h} = \alpha \mathsf{M}_g + \mathsf{M}_h
   \end{gathered}
   $$
   이고, 값이 $1$인 상수함수를 곱하는 작용소는 항등사상이다.
2. (무시할 수 있는 집합)
   - (i) $E \subseteq \Omega$가 무시할 수 있고 $\Omega - E$의 모든 점에서 $g(x) = h(x)$이면 $\mathsf{M}_g = \mathsf{M}_h$이다.
   - (ii) $N$이 $\Omega$에서 뺄 수 있는 집합이고 $g_0 : \Omega - N \to \mathbb{R}$가 유계이며 상자마다 적분가능하면, $N$에서 $0$으로 두어 $\Omega$로 늘인 함수는 유계이고 상자마다 적분가능하다. 이 함수를 곱하는 작용소를 $\mathsf{M}_{g_0}$으로도 쓴다. $f \in \mathcal{R}^2(\Omega - N)$이면 $\mathsf{M}_{g_0}(J_\Omega f) = J_\Omega(g_0 f)$이다.
3. (부등식) $E \subseteq \Omega$가 무시할 수 있다고 하자. 실수 $c$가 $\Omega - E$의 모든 점에서 $g(x) \ge c$를 만족하면 모든 $u$에서 $\langle \mathsf{M}_g u, u \rangle \ge c \lVert u \rVert^2$이다. 실수 $\beta \ge 0$이 $\Omega - E$의 모든 점에서 $|g(x)| \le \beta$를 만족하면 $\lVert \mathsf{M}_g u \rVert \le \beta \lVert u \rVert$이다.
4. (제한과 영 연장) $V \subseteq \Omega$가 열린집합이라 하자.
   - (i) $u \in \mathbf{L}^2(\Omega)$이면 $\operatorname{res}_V(\mathsf{M}_g u) = \mathsf{M}_{g|_V}(\operatorname{res}_V u)$이고, $w \in \mathbf{L}^2(V)$이면 $\mathsf{M}_g(\operatorname{ext}_\Omega w) = \operatorname{ext}_\Omega(\mathsf{M}_{g|_V} w)$이다.
   - (ii) $V$의 [[boundary|경계]] $\partial V$에 대하여 $\partial V \cap \Omega$가 $\Omega$에서 뺄 수 있는 집합이면, $V$의 지시함수 $\chi_V$는 상자마다 적분가능하고 $\mathsf{M}_{\chi_V} u = \operatorname{ext}_\Omega(\operatorname{res}_V u)$이다.
   - (iii) $g$가 $K \subseteq \Omega$ 밖에서 $0$이고 $\Omega - K$가 열린집합이면 $\operatorname{res}_{\Omega - K}(\mathsf{M}_g u) = 0$이다.
5. (행렬을 곱하는 작용소) $p$, $m$이 자연수이고, $j \in \{1, \dots, p\}$와 $k \in \{1, \dots, m\}$마다 $a_{jk} : \Omega \to \mathbb{R}$가 유계이며 상자마다 적분가능하다고 하자. $A(x)$는 $(j, k)$ 성분이 $a_{jk}(x)$인 $p \times m$ 행렬이다. $U \in \mathbf{L}^2(\Omega)^m$에 대하여
   $$
   (\mathsf{M}_A U)_j = \sum_{k=1}^{m} \mathsf{M}_{a_{jk}} U_k
   $$
   로 정한 $\mathsf{M}_A : \mathbf{L}^2(\Omega)^m \to \mathbf{L}^2(\Omega)^p$는 유계 작용소이다.
   - (i) $A^T$가 [[transpose|전치행렬]]이면 모든 $U \in \mathbf{L}^2(\Omega)^m$, $W \in \mathbf{L}^2(\Omega)^p$에서 $\langle \mathsf{M}_A U, W \rangle = \langle U, \mathsf{M}_{A^T} W \rangle$이다. $B$가 같은 조건의 성분을 갖는 $q \times p$ 행렬이면 $\mathsf{M}_B \mathsf{M}_A = \mathsf{M}_{BA}$이다.
   - (ii) $E \subseteq \Omega$가 무시할 수 있고, 실수 $C \ge 0$이 모든 $x \in \Omega - E$와 $\xi \in \mathbb{R}^m$에서 $\lVert A(x)\xi \rVert \le C \lVert \xi \rVert$를 만족하면 $\lVert \mathsf{M}_A U \rVert \le C \lVert U \rVert$이다.
   - (iii) $p = m$이고 $E \subseteq \Omega$가 무시할 수 있으며, 실수 $c$가 모든 $x \in \Omega - E$와 $\xi \in \mathbb{R}^m$에서 $\langle A(x)\xi, \xi \rangle \ge c \lVert \xi \rVert^2$을 만족하면 $\langle \mathsf{M}_A U, U \rangle \ge c \lVert U \rVert^2$이다.
6. (곱하는 함수의 극한) $(g_l)$이 상자마다 적분가능한 함수 $\Omega \to \mathbb{R}$의 열이고, 모든 $l$에서 $|g_l| \le \beta$이며, $\Omega$에 포함되는 모든 콤팩트 집합 $K$ 위에서 $(g_l)$이 $g$로 고르게 수렴한다고 하자. 그러면 모든 $u \in \mathbf{L}^2(\Omega)$에서 $(\mathsf{M}_{g_l} u)$는 $\mathsf{M}_g u$로 수렴한다.
:::

:::english
Let $\Omega$ be an open subset of $\mathbb{R}^n$. The notations $\mathcal{R}^2(\Omega)$ and $C_c(\Omega)$ are as in the entry on square-integrable functions on an open set, $\mathbf{L}^2(\Omega)$, $J_\Omega f$ and $\mathbf{L}^2(\Omega)^m$ are as in the entry on the space $\mathbf{L}^2$ of an open set, and $\operatorname{res}_V$ and $\operatorname{ext}_\Omega$ are as in the entry on restriction and extension by zero in $\mathbf{L}^2$. Integrability on every box and negligible relatively closed subsets are as in the entry on the integral over an open set. The space $\mathscr{L}(H, H')$ is as in the entry on spaces of bounded operators.

In this entry a subset $E \subseteq \Omega$ is called **ignorable** if $E \cap R$ is a null set in $\mathbb{R}^n$ for every nondegenerate closed box $R$ contained in $\Omega$. Sets of content zero and negligible relatively closed subsets of $\Omega$ are ignorable. Let $g, h : \Omega \to \mathbb{R}$ be bounded functions that are integrable on every box.

1. (The multiplication operator) There is exactly one continuous map $\mathsf{M}_g : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega)$ with
   $$
   \mathsf{M}_g(J_\Omega f) = J_\Omega(gf)
   $$
   for all $f \in \mathcal{R}^2(\Omega)$. The map $\mathsf{M}_g$ is linear, and if a real number $\beta$ satisfies $|g| \le \beta$, then $\lVert \mathsf{M}_g u \rVert \le \beta \lVert u \rVert$ for all $u$. For all $u, v \in \mathbf{L}^2(\Omega)$ and real $\alpha$
   $$
   \begin{gathered}
   \langle \mathsf{M}_g u, v \rangle = \langle u, \mathsf{M}_g v \rangle, \\
   \mathsf{M}_g \mathsf{M}_h = \mathsf{M}_{gh}, \\
   \mathsf{M}_{\alpha g + h} = \alpha \mathsf{M}_g + \mathsf{M}_h,
   \end{gathered}
   $$
   and multiplication by the constant function $1$ is the identity map.
2. (Ignorable sets)
   - (i) If $E \subseteq \Omega$ is ignorable and $g(x) = h(x)$ at all points of $\Omega - E$, then $\mathsf{M}_g = \mathsf{M}_h$.
   - (ii) If $N$ is a negligible relatively closed subset of $\Omega$ and $g_0 : \Omega - N \to \mathbb{R}$ is bounded and integrable on every box, then the function extended to $\Omega$ by $0$ on $N$ is bounded and integrable on every box. The operator of multiplication by this function is also written $\mathsf{M}_{g_0}$. If $f \in \mathcal{R}^2(\Omega - N)$, then $\mathsf{M}_{g_0}(J_\Omega f) = J_\Omega(g_0 f)$.
3. (Inequalities) Let $E \subseteq \Omega$ be ignorable. If a real number $c$ satisfies $g(x) \ge c$ at all points of $\Omega - E$, then $\langle \mathsf{M}_g u, u \rangle \ge c \lVert u \rVert^2$ for all $u$. If a real number $\beta \ge 0$ satisfies $|g(x)| \le \beta$ at all points of $\Omega - E$, then $\lVert \mathsf{M}_g u \rVert \le \beta \lVert u \rVert$.
4. (Restriction and extension by zero) Let $V \subseteq \Omega$ be open.
   - (i) If $u \in \mathbf{L}^2(\Omega)$, then $\operatorname{res}_V(\mathsf{M}_g u) = \mathsf{M}_{g|_V}(\operatorname{res}_V u)$, and if $w \in \mathbf{L}^2(V)$, then $\mathsf{M}_g(\operatorname{ext}_\Omega w) = \operatorname{ext}_\Omega(\mathsf{M}_{g|_V} w)$.
   - (ii) If $\partial V \cap \Omega$, for the boundary $\partial V$ of $V$, is a negligible relatively closed subset of $\Omega$, then the indicator function $\chi_V$ of $V$ is integrable on every box and $\mathsf{M}_{\chi_V} u = \operatorname{ext}_\Omega(\operatorname{res}_V u)$.
   - (iii) If $g$ vanishes outside $K \subseteq \Omega$ and $\Omega - K$ is open, then $\operatorname{res}_{\Omega - K}(\mathsf{M}_g u) = 0$.
5. (Multiplication by a matrix) Let $p$, $m$ be natural numbers, and for $j \in \{1, \dots, p\}$ and $k \in \{1, \dots, m\}$ let $a_{jk} : \Omega \to \mathbb{R}$ be bounded and integrable on every box. Let $A(x)$ be the $p \times m$ matrix with $(j, k)$ entry $a_{jk}(x)$. For $U \in \mathbf{L}^2(\Omega)^m$ put
   $$
   (\mathsf{M}_A U)_j = \sum_{k=1}^{m} \mathsf{M}_{a_{jk}} U_k.
   $$
   Then $\mathsf{M}_A : \mathbf{L}^2(\Omega)^m \to \mathbf{L}^2(\Omega)^p$ is a bounded operator.
   - (i) If $A^T$ is the transpose, then $\langle \mathsf{M}_A U, W \rangle = \langle U, \mathsf{M}_{A^T} W \rangle$ for all $U \in \mathbf{L}^2(\Omega)^m$ and $W \in \mathbf{L}^2(\Omega)^p$. If $B$ is a $q \times p$ matrix with entries satisfying the same conditions, then $\mathsf{M}_B \mathsf{M}_A = \mathsf{M}_{BA}$.
   - (ii) If $E \subseteq \Omega$ is ignorable and a real number $C \ge 0$ satisfies $\lVert A(x)\xi \rVert \le C \lVert \xi \rVert$ for all $x \in \Omega - E$ and $\xi \in \mathbb{R}^m$, then $\lVert \mathsf{M}_A U \rVert \le C \lVert U \rVert$.
   - (iii) If $p = m$, $E \subseteq \Omega$ is ignorable, and a real number $c$ satisfies $\langle A(x)\xi, \xi \rangle \ge c \lVert \xi \rVert^2$ for all $x \in \Omega - E$ and $\xi \in \mathbb{R}^m$, then $\langle \mathsf{M}_A U, U \rangle \ge c \lVert U \rVert^2$.
6. (Limits of multipliers) Let $(g_l)$ be a sequence of functions $\Omega \to \mathbb{R}$ integrable on every box, with $|g_l| \le \beta$ for all $l$, that converges to $g$ uniformly on every compact set $K$ contained in $\Omega$. Then $(\mathsf{M}_{g_l} u)$ converges to $\mathsf{M}_g u$ for every $u \in \mathbf{L}^2(\Omega)$.
:::

## 직관

재료가 자리마다 다른 물체를 다루려면 $\mathbf{L}^2(\Omega)$의 원소에 함수를 곱해야 합니다. 두 $\mathbf{L}^2$ 원소를 곱하는 일은 일반적으로 정해지지 않지만, 한쪽이 유계인 함수이면 곱해도 제곱의 적분이 $\beta^2$배보다 커지지 않습니다. 그래서 함수가 주는 원소에서 정한 곱이 모든 원소로 넘어갑니다.

계수가 행렬이면 방향마다 늘어나는 정도가 다릅니다. 점마다 행렬이 벡터를 적어도 $c$만큼 제 방향으로 민다면, 전체로 적분한 값도 그만큼 밉니다. 이 사실이 뒤에서 방정식의 해가 하나 있다는 것을 떠받칩니다. 점마다의 부등식에서 예외가 되는 점이 조금 있어도 괜찮습니다. 물체 안에 그은 곡선 위에서는 행렬을 아무렇게나 정해도 결과가 같습니다.

## 증명

:::idea
모든 등식과 부등식은 함수가 주는 원소에서 적분의 등식과 부등식이고, 양쪽이 연속이므로 나머지 원소로 넘어간다. 행렬의 경우에는 점마다의 부등식을 $\xi = (f_1(x), \dots, f_m(x))$에 써서 적분한다.
:::

:::hint
(5)의 (iii)에서 $U_k = J_\Omega f_k$이면 $\langle \mathsf{M}_A U, U \rangle$는 $\sum_{j, k} a_{jk} f_k f_j$의 적분이다.
:::

:::proof
제곱적분가능한 함수의 번호를 "제곱 (1)", 𝐋² 공간의 번호를 "공간 (1)", 열린집합 위의 적분의 번호를 "적분 (1)"처럼 적는다. $\mathbf{L}^2(\Omega)$에서 $J_\Omega(C_c(\Omega))$는 조밀하고 내적과 유계 작용소는 연속이므로, 두 쪽이 연속인 등식과 부등식은 $J_\Omega(C_c(\Omega))$에서 확인하면 된다. $\mathbf{L}^2(\Omega)^m$에서는 성분마다 그렇게 한다.

**(1).** $\varphi \in C_c(\Omega)$를 $J_\Omega(g\varphi)$로 보내는 사상은 선형이고 제곱 (6)의 (iii)에 의해 $\lVert J_\Omega(g\varphi) \rVert \le \beta \lVert \varphi \rVert_\Omega$이다. [[completion-of-an-inner-product-space|내적공간의 완비화]]의 (3)에 의해 이것은 하나뿐인 방법으로 유계 작용소 $\mathsf{M}_g$로 늘어나고 $\lVert \mathsf{M}_g u \rVert \le \beta\lVert u \rVert$이다. $f \in \mathcal{R}^2(\Omega)$이고 $\varphi \in C_c(\Omega)$이면
$$
\begin{aligned}
&\lVert \mathsf{M}_g J_\Omega f - J_\Omega(gf) \rVert \\
&\quad \le \lVert \mathsf{M}_g(J_\Omega f - J_\Omega\varphi) \rVert + \lVert g\varphi - gf \rVert_\Omega \\
&\quad \le 2\beta \lVert f - \varphi \rVert_\Omega
\end{aligned}
$$
이고, 제곱 (3)에 의해 오른쪽을 얼마든지 작게 할 수 있으므로 왼쪽은 $0$이다. 나머지 등식은 $u = J_\Omega\varphi$, $v = J_\Omega\psi$에서 $\int_\Omega (g\varphi)\psi = \int_\Omega \varphi(g\psi)$, $g(h\varphi) = (gh)\varphi$, $(\alpha g + h)\varphi = \alpha g\varphi + h\varphi$이다. 둘째 식에서는 $h\varphi \in \mathcal{R}^2(\Omega)$에 처음 식을 쓴다.

**(2).** (i) $\varphi \in C_c(\Omega)$이면 $g\varphi$와 $h\varphi$는 $E$ 밖에서 같으므로 공간 (2)의 (ii)에 의해 같은 원소를 준다. (ii) 늘인 함수 $g$는 유계이고 적분 (6)의 (iii)에 의해 상자마다 적분가능하다. $f \in \mathcal{R}^2(\Omega - N)$이라 하자. $f = \psi$가 $C_c(\Omega - N)$의 원소이면 $\psi$를 $0$으로 늘인 함수에 (1)을 쓰고 공간 (3)의 (ii)를 쓴다. 일반적인 $f$는 (1)에서와 같이 $\Omega - N$에서 $\psi$로 어림한다.

**(3).** $u = J_\Omega\varphi$, $\varphi \in C_c(\Omega)$이면 $\langle \mathsf{M}_g u, u \rangle = \int_\Omega g\varphi^2$이다. $\Omega - E$에서 $g\varphi^2 \ge c\varphi^2$이고 두 함수는 절대적분가능하므로 적분 (6)의 (iv)에 의해 이 값은 $c\lVert u \rVert^2$ 이상이다. 둘째 부등식은 $(g\varphi)^2 \le \beta^2\varphi^2$에 같은 번호를 쓴 것이다.

**(4).** (i) $u = J_\Omega\varphi$이면 두 쪽이 모두 $J_V((g\varphi)|_V)$이다. $w \in \mathbf{L}^2(V)$이면, 모든 $u \in \mathbf{L}^2(\Omega)$에서 제한과 영 연장의 (2)의 (ii)와 앞의 식, (1)의 대칭에 의해
$$
\begin{aligned}
&\langle \operatorname{ext}_\Omega(\mathsf{M}_{g|_V} w), u \rangle \\
&\quad = \langle w, \mathsf{M}_{g|_V}(\operatorname{res}_V u) \rangle \\
&\quad = \langle w, \operatorname{res}_V(\mathsf{M}_g u) \rangle \\
&\quad = \langle \mathsf{M}_g(\operatorname{ext}_\Omega w), u \rangle
\end{aligned}
$$
이므로 둘은 같다.

(ii) $\chi_V$는 $V$와 $\Omega - (V \cup \partial V)$에서 각각 상수이므로 $\Omega - \partial V$에서 연속이고 유계이다. 적분 (6)의 (iii)에 의해 상자마다 적분가능하다. $u = J_\Omega\varphi$이면 $\chi_V\varphi$는 $\Omega - \partial V$에서 $\varphi|_V$를 $0$으로 채운 함수이므로 제한과 영 연장의 (2)의 (iii)에 의해 $\mathsf{M}_{\chi_V}u = \operatorname{ext}_\Omega(J_V(\varphi|_V)) = \operatorname{ext}_\Omega(\operatorname{res}_V u)$이다.

(iii) (i)에서 $V = \Omega - K$로 두면 $g|_V = 0$이다.

**(5).** 성분마다 유계 작용소의 유한 합이므로 $\mathsf{M}_A$는 유계 작용소이다. (i) 내적은 $\langle \mathsf{M}_A U, W \rangle = \sum_{j, k} \langle \mathsf{M}_{a_{jk}} U_k, W_j \rangle$이고 (1)의 대칭을 쓰면 첫째 식이다. 둘째 식은 $\sum_j \mathsf{M}_{b_{ij}}\mathsf{M}_{a_{jk}} = \mathsf{M}_{c_{ik}}$, $c_{ik} = \sum_j b_{ij}a_{jk}$이다. (ii), (iii) $U_k = J_\Omega\varphi_k$, $\varphi_k \in C_c(\Omega)$라 하고 $\xi(x) = (\varphi_1(x), \dots, \varphi_m(x))$로 두면
$$
\begin{aligned}
\lVert \mathsf{M}_A U \rVert^2 &= \int_\Omega \lVert A(x)\xi(x) \rVert^2\,dx, \\
\langle \mathsf{M}_A U, U \rangle &= \int_\Omega \langle A(x)\xi(x), \xi(x) \rangle\,dx, \\
\lVert U \rVert^2 &= \int_\Omega \lVert \xi(x) \rVert^2\,dx
\end{aligned}
$$
이다. 세 피적분함수는 절대적분가능하고 $\Omega - E$에서 점마다의 부등식이 있으므로 적분 (6)의 (iv)에서 나온다.

**(6).** 각 점에서 $|g| \le \beta$이다. $\varepsilon > 0$이라 하고 $\lVert u - J_\Omega\varphi \rVert < \varepsilon$인 $\varphi \in C_c(\Omega)$를 잡는다. $\varphi$가 콤팩트 집합 $K$ 밖에서 $0$이면 $|(g_l - g)\varphi| \le \sup_K |g_l - g| \cdot |\varphi|$이므로 $(\mathsf{M}_{g_l}J_\Omega\varphi)$는 $\mathsf{M}_g J_\Omega\varphi$로 수렴한다($K = \emptyset$이면 $\varphi = 0$이다). $\lVert \mathsf{M}_{g_l}u - \mathsf{M}_g u \rVert \le 2\beta\varepsilon + \lVert \mathsf{M}_{g_l}J_\Omega\varphi - \mathsf{M}_g J_\Omega\varphi \rVert$이므로 $l$이 크면 이 값은 $(2\beta + 1)\varepsilon$보다 작다.
:::

## 예시와 반례

:::example[두 재료로 된 원판]
$\Omega = B(0, 2) \subseteq \mathbb{R}^2$에서 $\gamma$를 $B(0, 1)$에서 $k > 0$, 나머지에서 $1$이라 합시다. $\gamma = 1 + (k - 1)\chi_{B(0, 1)}$이므로 (1)과 (4)의 (ii)에 의해
$$
\begin{aligned}
&\langle \mathsf{M}_\gamma u, u \rangle \\
&\quad = k\lVert \operatorname{res}_{B(0, 1)} u \rVert^2 + \lVert \operatorname{res}_{\Omega - C(0, 1)} u \rVert^2
\end{aligned}
$$
입니다. 이 값은 $\min\{1, k\}\lVert u \rVert^2$ 이상이고 $\max\{1, k\}\lVert u \rVert^2$ 이하입니다. 원 위에서 $\gamma$의 값이 무엇인지는 상관없습니다.
:::

:::example[방향마다 다른 계수]
$A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$이 상수 행렬이면 $\langle A\xi, \xi \rangle = 2\xi_1^2 + \xi_1\xi_2 + 3\xi_2^2$입니다. 이 이차형식의 가장 작은 고윳값은 $\frac{5 - \sqrt{2}}{2}$이므로 $\langle \mathsf{M}_A U, U \rangle \ge \frac{5 - \sqrt{2}}{2}\lVert U \rVert^2$입니다. $A$는 대칭행렬이 아니어도 됩니다.
:::

:::counterexample[유계가 아닌 함수]
$\Omega = (0, 1)$에서 $g(x) = x^{-1/4}$는 상자마다 적분가능하지만 유계가 아닙니다. $f(x) = x^{-1/4}$은 $\int_0^1 x^{-1/2}\,dx = 2$이므로 $\mathcal{R}^2(\Omega)$의 원소인데, $gf = x^{-1/2}$은 제곱의 적분이 $\infty$이므로 $\mathcal{R}^2(\Omega)$의 원소가 아닙니다. 그래서 $J_\Omega(gf)$가 정해지지 않습니다.
:::

:::counterexample[점마다 수렴하는 것으로는 모자란다]
$\Omega = \mathbb{R}$에서 $g_l = \chi_{[-l, l]}$은 모든 콤팩트 집합 위에서 $1$로 고르게 수렴하므로 (6)에 의해 $\mathsf{M}_{g_l}u$는 $u$로 수렴합니다. 그러나 $\lVert \mathsf{M}_{g_l} - \mathsf{M}_1 \rVert_{\mathrm{op}} = 1$입니다. $[l, l + 1]$ 밖에서 $0$인 연속함수가 주는 원소는 $\mathsf{M}_{g_l}$에 의해 $0$으로 가기 때문입니다. (6)은 원소마다의 수렴이지 작용소 노름의 수렴이 아닙니다.
:::

:::remark[같은 기호의 다른 작용소]
[[operators-on-sequence-spaces|수열공간 위의 작용소]]와 [[square-integral-completion|닫힌구간의 𝐋² 공간]]에도 곱하는 작용소 $\mathsf{M}_g$가 있습니다. 하는 일은 같지만 놓인 공간이 다릅니다. 닫힌구간의 것은 연속함수만 곱하고, 이 항목의 것은 불연속인 함수도 곱합니다.
:::

## 확인 질문

:::check[$g \ge 0$이고 $\langle \mathsf{M}_g u, u \rangle = 0$이면 $u = 0$인가?]
아닙니다. $g$가 $\Omega$의 공집합이 아닌 열린 부분집합 $V$에서 $0$이면, $V$의 콤팩트 집합 밖에서 $0$이고 $0$이 아닌 연속함수가 주는 원소 $u$에서 $\mathsf{M}_g u = 0$입니다. 어떤 $c > 0$에 대하여 $g \ge c$이면 (3)에 의해 $u = 0$입니다.
:::

:::check[$\mathsf{M}_g$가 가역이려면 $g$가 어떤 조건을 만족하면 충분한가?]
어떤 $c > 0$에 대하여 $|g| \ge c$이면 충분합니다. 이때 $1/g$은 유계이고, 연속함수와의 합성이므로 상자마다 적분가능합니다. (1)에 의해 $\mathsf{M}_g\mathsf{M}_{1/g}$은 항등사상입니다. 모든 점에서 $g(x) \ne 0$인 것만으로는 모자랍니다. $(0, 1)$에서 $g(x) = x$이면 $\mathsf{M}_g$는 단사이지만, $\mathsf{M}_g u = J_\Omega 1$인 $u$는 없습니다.
:::
