---
title: 두 준위 유니터리의 곱
title_en: Decomposition into Two-Level Unitaries
aliases: [two-level unitary, 두 준위 유니터리, Givens rotation, 기븐스 회전, 유니터리 행렬의 분해]
kind: theorem
field: quantum-theory
msc: ["81P68", "15A23"]
level: undergrad
summary: "기준 기저의 두 벡터만 움직이는 유니터리 사상을 두 준위 유니터리라 한다. 원소가 N 개인 레지스터의 모든 유니터리 사상은 두 준위 유니터리 N(N−1)/2 개 이하의 곱이다. 열을 하나씩 기준 기저의 벡터로 만들어 가는 소거로 증명한다. n 큐비트에서 한 자리만 다른 두 비트열에 작용하는 두 준위 유니터리가 여러 큐비트로 제어한 게이트임도 보인다."
requires: [quantum-register, joint-register, pauli-and-hadamard-operators, quantum-circuit, multiply-controlled-gates, complex-adjoint-map, unitary-map, complex-conjugate, modulus-of-complex-number, disjoint-union-count, injective-surjective-bijective, matrices-and-linear-maps-over-a-field, mathematical-induction]
proof: full
sources:
  - ref: li-decomposition-of-unitary-matrices
    loc: "1절 Introduction, pp.1–2; 2절, Proposition 2.1, pp.2–4; 3절, p.5"
    checked: original
    note: "p.1 은 두 준위 유니터리 행렬을 정하고 모든 d × d 유니터리 행렬이 d(d−1)/2 개 이하의 곱임을 적는다. Proposition 2.1 은 정해진 순열의 이웃한 자리에만 작용하는 것들을 쓰고 인자의 행렬식도 미리 정하는 더 강한 결과이다. 이 항목은 자리의 짝과 행렬식에 조건을 두지 않으며, 두 원소가 남았을 때 남은 부분 전체를 인자 하나로 쓴다. p.5 는 두 큐비트에서 한쪽으로 제어하는 게이트의 행렬을 제어하는 값마다 적고 그것이 두 준위 행렬임을 말한다. (5)와 '두 큐비트에서 한 자리만 다른 비트열'이 같은 내용이다."
  - ref: barenco-elementary-gates
    loc: "8절, pp.27–28"
    checked: original
    note: "유니터리 행렬을 두 좌표에만 작용하는 행렬들의 곱으로 쓰는 것을 만능성의 첫 단계로 적은 개요이다. p.28 은 제어 비트가 모두 1 이 아닐 때 NOT 을 앞뒤에 쓴다고 적는다. (5)와 이어진다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간, $e_x$, 작용소, 성분 $T(y, x)$, 줄임 $ST$, $\mathsf{I}$, 큐비트, $\mathbb{Z}_2^n$은 [[quantum-register|레지스터와 상태공간]]의 것이고, 유니터리 사상은 [[unitary-map|유니터리 사상]], 수반사상 $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 것이다. $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. 자리에 놓은 작용소 $A_J$와 한 큐비트 게이트는 [[quantum-circuit|양자 회로와 게이트]], $C_c(G)$는 [[multiply-controlled-gates|여러 큐비트로 제어하는 게이트]]의 것이다. 작용소의 유한열 $T_1, \dots, T_r$의 곱은 $T_1T_2 \cdots T_r$이고, $r = 0$이면 $\mathsf{I}$이다.

**두 준위 유니터리.** $X$가 레지스터이고 $x, y \in X$, $x \ne y$라 하자. 유니터리 사상 $T \in L(\mathbb{C}^X, \mathbb{C}^X)$가 모든 $z \in X - \{x, y\}$에서 $Te_z = e_z$이면, $T$를 $\{x, y\}$에 작용하는 **두 준위 유니터리**(two-level unitary)라 한다. 어떤 서로 다른 $x, y \in X$에 대하여 그러하면 그냥 두 준위 유니터리라 한다. $\mathsf{I}$는 $x \ne y$인 모든 $\{x, y\}$에 작용하는 두 준위 유니터리이다.

$G$가 한 큐비트 게이트일 때, 다음 식으로 정한 작용소를 $G^{[x, y]} \in L(\mathbb{C}^X, \mathbb{C}^X)$로 쓴다.
$$
\begin{aligned}
G^{[x, y]}e_x &= G(0, 0)\,e_x + G(1, 0)\,e_y, \\
G^{[x, y]}e_y &= G(0, 1)\,e_x + G(1, 1)\,e_y, \\
G^{[x, y]}e_z &= e_z \quad (z \in X - \{x, y\})
\end{aligned}
$$
$e_0$, $e_1$의 자리에 $e_x$, $e_y$를 놓고 $G$를 쓰는 것이다.

다음이 성립한다. 아래에서 $X$는 레지스터이고 $x, y \in X$, $x \ne y$이다.

1. (두 준위 유니터리의 꼴)
   - (i) $G$가 한 큐비트 게이트이면 $G^{[x, y]}$는 $\{x, y\}$에 작용하는 두 준위 유니터리이다. 거꾸로 $T$가 $\{x, y\}$에 작용하는 두 준위 유니터리이면 $T = G^{[x, y]}$인 한 큐비트 게이트 $G$가 정확히 하나 있다.
   - (ii) $G$, $G'$이 한 큐비트 게이트이면 $G^{[x, y]}G'^{[x, y]} = (GG')^{[x, y]}$이고 $(G^{[x, y]})^* = (G^*)^{[x, y]}$이다. $\{x, y\}$에 작용하는 두 준위 유니터리의 역도 $\{x, y\}$에 작용하는 두 준위 유니터리이다.
   - (iii) $G$가 한 큐비트 게이트이면 $G^{[y, x]} = (\mathsf{X}G\mathsf{X})^{[x, y]}$이다. $z \in X - \{x, y\}$이면 $\mathsf{X}^{[x, y]}G^{[y, z]}\mathsf{X}^{[x, y]} = G^{[x, z]}$이다. 여기서 $\mathsf{X}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 것이다.
2. (성분 하나 없애기) $v \in \mathbb{C}^X$이고 $r = \sqrt{|v(x)|^2 + |v(y)|^2}$이라 하자. $\{x, y\}$에 작용하는 두 준위 유니터리 $T$가 있어 $(Tv)(x) = r$, $(Tv)(y) = 0$이고, 모든 $z \in X - \{x, y\}$에서 $(Tv)(z) = v(z)$이다.
3. (분해) $S \subseteq X$이고 $m = |S| \ge 2$라 하자. $U \in L(\mathbb{C}^X, \mathbb{C}^X)$가 유니터리 사상이고 모든 $z \in X - S$에서 $Ue_z = e_z$이면, $U$는 $S$의 서로 다른 두 원소에 작용하는 두 준위 유니터리 $m(m-1)/2$개의 곱이다. 특히 $N = |X| \ge 2$이면 $L(\mathbb{C}^X, \mathbb{C}^X)$의 모든 유니터리 사상은 두 준위 유니터리 $N(N-1)/2$개의 곱이다.
4. (원소가 하나인 경우) $|X| = 1$이면 두 준위 유니터리가 없고, $L(\mathbb{C}^X, \mathbb{C}^X)$의 유니터리 사상은 $|\lambda| = 1$인 복소수 $\lambda$로 $\lambda\mathsf{I}$라 쓰이는 것 전부이다.
5. (한 자리만 다른 비트열) $n$이 $2$ 이상인 자연수, $X = \mathbb{Z}_2^n$, $i \in \{1, \dots, n\}$이고, $x$와 $y$가 자리 $i$에서만 다르며 $x_i = 0$, $y_i = 1$이라 하자. $K = (k_1, \dots, k_{n-1})$이 $i$가 아닌 자리들을 작은 것부터 늘어놓은 것이고 $c = x \circ K \in \mathbb{Z}_2^{n-1}$이면, 모든 한 큐비트 게이트 $G$에서
   $$
   G^{[x, y]} = C_c(G)_{(k_1, \dots, k_{n-1}, i)}
   $$
   이다.
:::

:::english
Registers, state spaces, $e_x$, entries $T(y, x)$, $\mathsf{I}$, qubits and $\mathbb{Z}_2^n$ are as in the entry on registers. Placed operators $A_J$ and one-qubit gates are as in the entry on quantum circuits, and $C_c(G)$ is as in the entry on multiply controlled gates. The product of a finite sequence $T_1, \dots, T_r$ of operators is $T_1T_2 \cdots T_r$, and $\mathsf{I}$ if $r = 0$.

**Two-level unitaries.** Let $X$ be a register and $x, y \in X$ with $x \ne y$. A unitary map $T \in L(\mathbb{C}^X, \mathbb{C}^X)$ with $Te_z = e_z$ for all $z \in X - \{x, y\}$ is a **two-level unitary** acting on $\{x, y\}$. If this holds for some distinct $x, y \in X$, $T$ is called a two-level unitary. For a one-qubit gate $G$, the operator $G^{[x, y]}$ is given by $G^{[x, y]}e_x = G(0, 0)\,e_x + G(1, 0)\,e_y$, $G^{[x, y]}e_y = G(0, 1)\,e_x + G(1, 1)\,e_y$ and $G^{[x, y]}e_z = e_z$ for $z \in X - \{x, y\}$.

Let $X$ be a register and $x, y \in X$ with $x \ne y$.

1. (Form)
   - (i) If $G$ is a one-qubit gate, $G^{[x, y]}$ is a two-level unitary acting on $\{x, y\}$. Conversely, if $T$ is a two-level unitary acting on $\{x, y\}$, there is exactly one one-qubit gate $G$ with $T = G^{[x, y]}$.
   - (ii) For one-qubit gates $G$, $G'$ we have $G^{[x, y]}G'^{[x, y]} = (GG')^{[x, y]}$ and $(G^{[x, y]})^* = (G^*)^{[x, y]}$. The inverse of a two-level unitary acting on $\{x, y\}$ is again one.
   - (iii) For a one-qubit gate $G$, $G^{[y, x]} = (\mathsf{X}G\mathsf{X})^{[x, y]}$, and $\mathsf{X}^{[x, y]}G^{[y, z]}\mathsf{X}^{[x, y]} = G^{[x, z]}$ for $z \in X - \{x, y\}$, where $\mathsf{X}$ is the Pauli operator.
2. (Removing one entry) Let $v \in \mathbb{C}^X$ and $r = \sqrt{|v(x)|^2 + |v(y)|^2}$. There is a two-level unitary $T$ acting on $\{x, y\}$ with $(Tv)(x) = r$, $(Tv)(y) = 0$ and $(Tv)(z) = v(z)$ for all $z \in X - \{x, y\}$.
3. (Decomposition) Let $S \subseteq X$ and $m = |S| \ge 2$. If $U \in L(\mathbb{C}^X, \mathbb{C}^X)$ is unitary and $Ue_z = e_z$ for all $z \in X - S$, then $U$ is a product of $m(m-1)/2$ two-level unitaries, each acting on two distinct elements of $S$. In particular, if $N = |X| \ge 2$, every unitary map in $L(\mathbb{C}^X, \mathbb{C}^X)$ is a product of $N(N-1)/2$ two-level unitaries.
4. (One element) If $|X| = 1$, there are no two-level unitaries, and the unitary maps in $L(\mathbb{C}^X, \mathbb{C}^X)$ are exactly the $\lambda\mathsf{I}$ with $\lambda$ complex and $|\lambda| = 1$.
5. (Bit strings differing in one position) Let $n \ge 2$ be a natural number, $X = \mathbb{Z}_2^n$, $i \in \{1, \dots, n\}$, and let $x$ and $y$ differ only at position $i$, with $x_i = 0$ and $y_i = 1$. If $K = (k_1, \dots, k_{n-1})$ lists the positions other than $i$ in increasing order and $c = x \circ K \in \mathbb{Z}_2^{n-1}$, then $G^{[x, y]} = C_c(G)_{(k_1, \dots, k_{n-1}, i)}$ for every one-qubit gate $G$.
:::

## 직관

카드 여러 장을 섞어 놓은 것을 한 번에 두 장씩만 만져서 제자리로 돌려놓는 일과 비슷합니다. 두 준위 유니터리는 두 좌표만 만지는 조작입니다. 다만 두 좌표의 자리를 바꾸는 것만이 아니라 둘을 섞는 것도 허락합니다.

방법은 행렬의 소거법과 같습니다. $U$의 첫째 열을 봅니다. 두 좌표씩 섞어서 한 성분씩 $0$으로 만들면, $N - 1$번 뒤에는 첫째 성분만 남습니다. 열의 길이가 $1$이므로 그 성분은 $1$입니다. 이때 유니터리라는 것이 큰 도움이 됩니다. 첫째 열이 $e_1$이 되면 다른 열은 이것과 직교하므로 첫째 행의 나머지 성분은 저절로 $0$이 됩니다. 그래서 크기가 하나 작은 문제가 남습니다. 필요한 개수는 $(N - 1) + (N - 2) + \dots + 1$입니다.

마지막에 두 좌표만 남으면 소거를 하지 않고 남은 것 전체를 두 준위 유니터리 하나로 씁니다. 소거만 하면 끝에 절댓값이 $1$인 수가 하나 남을 수 있는데, 이렇게 하면 그 수를 따로 처리할 필요가 없습니다.

## 증명

:::idea
$U$의 왼쪽에 두 준위 유니터리를 곱해 열 하나를 $e_s$로 만든다. 그러면 남은 작용소는 원소가 하나 적은 집합 밖의 $e_z$를 모두 그대로 두므로 귀납법을 쓸 수 있다.
:::

:::hint
(2)에서 $a = v(x)$, $b = v(y)$, $r > 0$이면 첫째 행이 $\overline{a}/r$, $\overline{b}/r$이고 둘째 행이 $-b/r$, $a/r$인 $G$를 쓴다.
:::

:::hint
(3)에서 $T_{m-1} \cdots T_1U = U'$이면 $U = T_1^* \cdots T_{m-1}^*U'$이다.
:::

:::proof
이 증명에서 레지스터와 상태공간을 **R** 로 줄여 쓴다.

**(1)** (i) $G$의 두 열 $Ge_0$, $Ge_1$은 R 의 (3)의 (i)에 의해 정규직교 족이다. $G^{[x, y]}e_x$와 $G^{[x, y]}e_y$의 내적과 노름은 성분이 같으므로 $Ge_0$, $Ge_1$의 것과 같고, 두 벡터는 $z \notin \{x, y\}$인 $e_z$와 직교한다. 따라서 $(G^{[x, y]}e_w)_{w \in X}$는 정규직교 족이고, R 의 (3)의 (i)에 의해 $G^{[x, y]}$는 유니터리 사상이다.

거꾸로 $T$가 $\{x, y\}$에 작용하는 두 준위 유니터리라 하자. $w \in \{x, y\}$이고 $z \in X - \{x, y\}$이면 $(Te_w)(z) = \langle Te_w, e_z \rangle = \langle Te_w, Te_z \rangle = \langle e_w, e_z \rangle = 0$이다. 그러므로 $Te_x$와 $Te_y$는 $e_x$, $e_y$의 일차결합이다. $T = G^{[x, y]}$이려면 $G(0, 0) = T(x, x)$, $G(1, 0) = T(y, x)$, $G(0, 1) = T(x, y)$, $G(1, 1) = T(y, y)$이어야 하고, 이 성분을 갖는 $G \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$는 R 의 (2)의 (ii)에 의해 정확히 하나 있다. $Ge_0$, $Ge_1$은 $Te_x$, $Te_y$와 내적과 노름이 같으므로 정규직교 족이고, $G$는 유니터리 사상이다.

(ii) $\iota_0 = x$, $\iota_1 = y$로 쓰면 $a \in \mathbb{Z}_2$에서 $G^{[x, y]}e_{\iota_a} = G(0, a)e_{\iota_0} + G(1, a)e_{\iota_1}$이다. 따라서 $G^{[x, y]}G'^{[x, y]}e_{\iota_a}$에서 $e_{\iota_b}$의 계수는 $G(b, 0)G'(0, a) + G(b, 1)G'(1, a)$이고, R 의 (2)의 (iii)에 의해 이것은 $(GG')(b, a)$이다. 다른 $e_z$는 양쪽이 모두 그대로 두므로 첫 식이 나온다. $\mathsf{I}^{[x, y]} = \mathsf{I}$이므로 $(G^*)^{[x, y]}G^{[x, y]} = \mathsf{I}$이고, R 의 (3)의 (ii)에 의해 $(G^{[x, y]})^* = (G^{[x, y]})^{-1} = (G^*)^{[x, y]}$이다. 역에 관한 문장은 이것과 (i)에서 나온다.

(iii) $\mathsf{X}e_a = e_{a+1}$이므로 $(\mathsf{X}G\mathsf{X})(b, a) = G(b + 1, a + 1)$이고, 첫 식은 정의에서 $x$와 $y$의 자리를 바꾸어 적은 것이다. $\mathsf{X}^{[x, y]}$는 $e_x$와 $e_y$를 맞바꾸고 다른 $e_w$를 그대로 둔다. 따라서 둘째 식의 왼쪽은 $e_x$를 차례로 $e_y$, $G(0, 0)e_y + G(1, 0)e_z$, $G(0, 0)e_x + G(1, 0)e_z$로, $e_z$를 $e_z$, $G(0, 1)e_y + G(1, 1)e_z$, $G(0, 1)e_x + G(1, 1)e_z$로 옮긴다. $e_y$는 $e_x$를 거쳐 $e_y$로 돌아오고, 그 밖의 $e_w$는 바뀌지 않는다. 이것은 $G^{[x, z]}$이다.

**(2)** $r = 0$이면 $v(x) = v(y) = 0$이므로 $T = \mathsf{I}$이면 된다. $r > 0$이라 하고 $a = v(x)$, $b = v(y)$로 둔다. 성분이
$$
\begin{aligned}
G(0, 0) &= \overline{a}/r, & G(0, 1) &= \overline{b}/r, \\
G(1, 0) &= -b/r, & G(1, 1) &= a/r
\end{aligned}
$$
인 $G$를 잡는다. [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 두 열의 노름의 제곱은 모두 $(|a|^2 + |b|^2)/r^2 = 1$이고, 두 열의 내적은
$$
\begin{aligned}
&\langle Ge_0, Ge_1 \rangle \\
&\quad = \bigl(\overline{a}\,b + (-b)\,\overline{a}\bigr)/r^2 = 0
\end{aligned}
$$
이다. R 의 (3)의 (i)에 의해 $G$는 유니터리 사상이다. $T = G^{[x, y]}$로 두면 $(Tv)(x) = (\overline{a}a + \overline{b}b)/r = r$, $(Tv)(y) = (-ba + ab)/r = 0$이고 다른 $z$에서 $(Tv)(z) = v(z)$이다.

**(3)** $m \ge 2$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $m = 2$이면 $U$ 자신이 $S$에 작용하는 두 준위 유니터리이고 $m(m-1)/2 = 1$이다.

$m \ge 3$이고 $m - 1$에서 성립한다고 하자. $s \in S$를 하나 잡고 $S - \{s\}$의 원소를 $t_1, \dots, t_{m-1}$로 늘어놓는다. $v_0 = Ue_s$로 둔다. $j = 1, \dots, m - 1$에 대하여 차례로, (2)에서 $x = s$, $y = t_j$, $v = v_{j-1}$로 두어 얻는 두 준위 유니터리를 $T_j$라 하고 $v_j = T_jv_{j-1}$로 둔다. $j$단계는 $s$와 $t_j$ 밖의 값을 바꾸지 않으므로 $v_{m-1}(t_1) = \dots = v_{m-1}(t_{m-1}) = 0$이고, $v_{m-1}(s)$는 (2)의 $r$이므로 $0$ 이상인 실수이다. $z \in X - S$이면
$$
\begin{aligned}
v_0(z) &= \langle Ue_s, e_z \rangle = \langle Ue_s, Ue_z \rangle \\
&= \langle e_s, e_z \rangle = 0
\end{aligned}
$$
이고, $T_j$들은 $z$에서의 값을 바꾸지 않으므로 $v_{m-1}(z) = 0$이다. 따라서 $v_{m-1} = v_{m-1}(s)\,e_s$이다. 유니터리 사상은 노름을 바꾸지 않으므로 $\lVert v_{m-1} \rVert = \lVert e_s \rVert = 1$이고, $v_{m-1}(s) \ge 0$이므로 $v_{m-1}(s) = 1$이다. 곧 $v_{m-1} = e_s$이다.

$U' = T_{m-1} \cdots T_1U$로 두면 $U'$은 유니터리 사상이고 $U'e_s = e_s$이다. $z \in X - S$이면 $U$와 모든 $T_j$가 $e_z$를 그대로 두므로 $U'e_z = e_z$이다. 그러므로 $U'$은 $S - \{s\}$에 속하지 않는 모든 $z$에서 $e_z$를 그대로 둔다. $S - \{s\}$는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 원소가 $m - 1$개이므로, 귀납 가정에 의해 $U'$은 $S - \{s\}$의 두 원소에 작용하는 두 준위 유니터리 $(m-1)(m-2)/2$개의 곱이다. $U = T_1^{-1} \cdots T_{m-1}^{-1}U'$이고 (1)의 (ii)에 의해 $T_j^{-1}$은 $\{s, t_j\}$에 작용하는 두 준위 유니터리이다. 인자의 개수는
$$
\begin{aligned}
&(m - 1) + \frac{(m-1)(m-2)}{2} \\
&\quad = \frac{m(m-1)}{2}
\end{aligned}
$$
이다. 마지막 문장은 $S = X$로 두면 나온다. 이때 $X - S$가 공집합이므로 $U$에 관한 조건은 저절로 성립한다.

**(4)** $X = \{x\}$이면 서로 다른 두 원소가 없다. $U \in L(\mathbb{C}^X, \mathbb{C}^X)$이면 $Ue_x = \lambda e_x$인 $\lambda \in \mathbb{C}$가 있고 $U = \lambda\mathsf{I}$이다. 유니터리 사상의 (9)에 의해 이것이 유니터리 사상인 것은 정확히 $|\lambda| = 1$일 때이다.

**(5)** $J = (k_1, \dots, k_{n-1}, i)$는 $\{1, \dots, n\}$에서 자신으로의 전단사이다. $w \in \mathbb{Z}_2^n$이면 $w \circ J = (w \circ K, w_i)$이다. $w \circ K = c$인 $w$는 $i$ 밖에서 $x$와 같으므로 $x$와 $y$뿐이고, $x \circ J = (c, 0)$, $y \circ J = (c, 1)$이다. $w \notin \{x, y\}$이면 여러 큐비트로 제어하는 게이트의 (1)의 (i)에 의해 $C_c(G)e_{w \circ J} = e_{w \circ J}$이므로, 양자 회로와 게이트의 (1)의 (i)에 의해 오른쪽의 작용소는 $e_w$를 그대로 둔다. 또
$$
\begin{aligned}
&C_c(G)e_{(c, 0)} \\
&\quad = G(0, 0)\,e_{(c, 0)} + G(1, 0)\,e_{(c, 1)}
\end{aligned}
$$
이므로 같은 번호에 의해 오른쪽의 작용소는 $e_x$를 $G(0, 0)e_x + G(1, 0)e_y$로 보낸다. $e_y$에서도 $G(0, 1)$, $G(1, 1)$로 바꾸면 그렇다. 따라서 두 작용소는 같다.
:::

## 예시와 반례

:::example[원소가 셋인 레지스터에서의 소거]
$X = \{0, 1, 2\}$이고 $U$의 성분이 행과 열을 $0, 1, 2$의 차례로 하여
$$
\frac{1}{3}\begin{pmatrix} 1 & 2 & 2 \\ 2 & 1 & -2 \\ 2 & -2 & 1 \end{pmatrix}
$$
이라 합시다. 열들은 정규직교 족입니다. $s = 0$으로 두고 먼저 $\{0, 1\}$에 작용하여 첫째 열의 $1$번 성분을 없앱니다. $r = \sqrt{5}/3$이고 $G$의 행은 $\tfrac{1}{\sqrt{5}}(1, 2)$, $\tfrac{1}{\sqrt{5}}(-2, 1)$입니다. 첫째 열은 $(\sqrt{5}/3, 0, 2/3)$이 됩니다. 다음에 $\{0, 2\}$에 작용하는 행이 $(\sqrt{5}/3, 2/3)$, $(-2/3, \sqrt{5}/3)$인 것을 쓰면 첫째 열이 $e_0$이 되고, 남은 작용소는 성분이
$$
\begin{pmatrix} 1 & 0 & 0 \\ 0 & -1/\sqrt{5} & -2/\sqrt{5} \\ 0 & -2/\sqrt{5} & 1/\sqrt{5} \end{pmatrix}
$$
입니다. 이것은 $\{1, 2\}$에 작용하는 두 준위 유니터리입니다. 첫째 행의 나머지 성분은 따로 없애지 않았는데도 $0$입니다. 이렇게 $U$는 두 준위 유니터리 $3$개의 곱입니다.
:::

:::example[두 큐비트에서 한 자리만 다른 비트열]
$n = 2$, $x = 00$, $y = 10$이면 $i = 1$이고 $K = (2)$, $c = 0$입니다. (5)에 의해 $G^{[00, 10]} = C_0(G)_{(2, 1)}$입니다. 둘째 큐비트가 $0$일 때만 첫째 큐비트에 $G$를 쓰는 것입니다. $\mathsf{CNOT}$은 $x = 10$, $y = 11$인 $\mathsf{X}^{[10, 11]}$입니다.
:::

:::counterexample[두 준위 유니터리의 곱이 두 준위가 아닌 경우]
$X = \{0, 1, 2\}$에서 $e_0$을 $e_1$로, $e_1$을 $e_2$로, $e_2$를 $e_0$으로 보내는 유니터리 사상은 기준 기저의 벡터를 하나도 그대로 두지 않으므로 두 준위 유니터리가 아닙니다. 그러나 $\mathsf{X}^{[0, 1]}\mathsf{X}^{[1, 2]}$는 $e_0$을 $e_1$로, $e_1$을 $e_2$로, $e_2$를 $e_1$을 거쳐 $e_0$으로 보내므로 이 사상과 같습니다.
:::

:::counterexample[한 큐비트에만 쓰는 게이트]
두 큐비트에서 $\mathsf{H} \otimes \mathsf{I}$는 한 큐비트에만 쓰지만 두 준위 유니터리가 아닙니다. $e_{00}$, $e_{01}$, $e_{10}$, $e_{11}$ 가운데 그대로 두는 것이 없기 때문입니다. "큐비트 하나에 작용한다"와 "기준 기저의 두 벡터에 작용한다"는 다른 말입니다. 이 작용소는 $\mathsf{H}^{[00, 10]}\mathsf{H}^{[01, 11]}$입니다.
:::

## 확인 질문

:::check[$n$ 큐비트의 유니터리 사상에 (3)을 쓰면 두 준위 유니터리 몇 개의 곱이 될까요?]
$N = 2^n$이므로 $2^n(2^n - 1)/2 = 2^{n-1}(2^n - 1)$개입니다. $n = 1$이면 $1$개, $n = 2$이면 $6$개, $n = 3$이면 $28$개입니다.
:::

:::check[원소가 셋인 레지스터에서 $i\mathsf{I}$는 두 준위 유니터리 하나일까요?]
아닙니다. 두 준위 유니터리는 기준 기저의 벡터를 적어도 하나 그대로 두어야 하는데 $i\mathsf{I}$는 모든 $e_z$를 $ie_z$로 보냅니다. $\{0, 1\}$에서 $e_0$과 $e_1$에 $i$를 곱하는 것과 $\{1, 2\}$에서 $e_2$에만 $i$를 곱하는 것의 곱이므로 두 개로는 됩니다.
:::
