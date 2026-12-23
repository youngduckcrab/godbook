---
title: 그래프의 정규직교 표현
title_en: Orthonormal Representations of a Graph
aliases: [정규직교 표현의 손잡이, 그래프의 벡터 표현, orthonormal representation of a graph, handle, 그래프의 직교 표현]
kind: definition
field: combinatorics
msc: ["05C62", "05C69", "15A63"]
level: undergrad
summary: 그래프의 꼭짓점마다 단위벡터를 하나씩 정하되, 서로 다르고 인접하지 않는 두 꼭짓점의 벡터는 직교하게 한 것을 정규직교 표현이라 한다. 단위벡터 c 가 모든 벡터와 직교하지 않으면 내적의 제곱의 역수 가운데 가장 큰 것을 값이라 하고, 안정집합의 크기는 베셀 부등식에 의해 이 값 이하이다. 두 그래프의 표현을 곱하면 강한 곱의 표현이 되고 값도 곱해진다.
requires: [cartesian-product, function, function-composition, injective-surjective-bijective, prime-number, well-ordering-principle, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, maximum-of-finite-set, sum-over-a-finite-set, finite-sum-of-vectors, real-function-space, linear-combination-and-span, matrix, dimension, dimension-of-subspace, matrix-in-bases, inner-product-space, standard-inner-product, norm-in-inner-product-space, orthogonal-vectors, orthonormal-list, orthogonal-projection, orthonormal-basis, orthonormal-basis-exists, inner-product-examples, graph, graph-coloring, graph-homogeneous-set, strong-product-of-graphs]
sources:
  - ref: lavi-sason-shannon-capacity
    loc: "2.3 The Lovász ϑ-function of graphs, Definition 2.25와 뒤의 문단, Definition 2.26, Figure 1, p. 13; Theorem 2.16, p. 14"
    checked: original
    note: "Definition 2.25 는 ℝ^d 의 0 이 아닌 벡터로 orthogonal representation 을, 길이가 1 인 벡터로 orthonormal representation 을 정한다. 뒤의 문단은 인접한 두 꼭짓점의 벡터에는 조건이 없다고 밝힌다. 출처는 ϑ(G) 의 최솟값을 이루는 단위벡터 c 를 handle 이라 하고, 이 항목은 모든 벡터와의 내적이 0 이 아닌 단위벡터를 모두 손잡이라 한다. 출처의 표현은 ℝ^d 안에 있고 이 항목은 아무 내적공간을 허락한 뒤 (3)에서 ℝ^d 로 옮긴다. Theorem 2.16 은 ϑ(G ⊠ H) = ϑ(G)ϑ(H) 를 진술한다. (4)는 그 가운데 ≤ 쪽에 쓰는 표현을 만드는 단계이다. Figure 1 은 5-사이클의 표현을 우산으로 그리고 'Lovász umbrella' 라 부른다."
  - ref: sason-strongly-regular-friendship
    loc: "Definition 2.3, p. 3; Definition 2.4, p. 4"
    checked: original
    note: "Definition 2.3 은 ℝ^d 의 단위벡터로 orthonormal representation 을 정한다. Definition 2.4 는 단위벡터 c 를 표현의 handle 이라 하고, ϑ(G) 를 정하는 식 안에서 꼭짓점에 걸친 최댓값 max 1/(cᵀu_i)² 을 쓴다. 이 최댓값이 이 항목의 값이다. 이어서 코시–슈바르츠 부등식으로 ϑ(G) ≥ 1 이고 등호는 완전그래프일 때뿐이라고 적는데, 예시 '완전그래프의 표현'과 확인 질문 '값이 1인 표현이 있는 그래프는 무엇일까요?'가 이것을 값의 말로 다룬다. 최솟값을 구할 때는 d = |V| 로 두어도 된다고도 적는다. (3)의 d ≤ |V| + 1 은 손잡이의 자리까지 센 어림이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프와 인접은 [[graph|그래프]], 안정집합과 $\alpha(G)$, 여그래프 $\overline{G}$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]], 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]], 강한 곱 $G \boxtimes G'$과 비인접을 지키는 함수는 [[strong-product-of-graphs|그래프의 강한 곱]]의 것이다. 내적공간은 [[inner-product-space|내적과 내적공간]], 단위벡터는 [[norm-in-inner-product-space|내적공간의 노름]], $\mathbb{R}^d$의 내적은 [[standard-inner-product|표준내적]]이다. 유한집합의 최댓값은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이고 원소의 개수는 실수로 본다. 아래에서 $G = (V, E)$와 $G' = (V', E')$은 그래프이고 $X$는 내적공간이다. $X$가 유한차원이라고 가정하지 않는다.

**정규직교 표현.** 함수 $u : V \to X$의 $v$에서의 값을 $u_v$로 쓴다. $u$가 $G$의 $X$ 안의 **정규직교 표현**(orthonormal representation)인 것은 정확히 다음 두 조건이 성립할 때이다.

- 모든 $v \in V$에서 $u_v$는 단위벡터이다.
- 서로 다르고 $G$에서 인접하지 않는 모든 $v, w \in V$에서 $\langle u_v, u_w \rangle = 0$이다.

인접하는 두 꼭짓점의 벡터에는 아무 조건이 없다.

**손잡이와 값.** $u$가 $G$의 $X$ 안의 정규직교 표현일 때, 모든 $v \in V$에서 $\langle c, u_v \rangle \ne 0$인 단위벡터 $c \in X$를 $u$의 **손잡이**(handle)라 하고, 양의 실수
$$
\max_{v \in V}\ \bigl(\langle c, u_v \rangle^2\bigr)^{-1}
$$
을 표현 $u$와 손잡이 $c$의 **값**이라 한다.

다음이 성립한다.

1. (언제나 있는 표현) $V = \{v_1, \dots, v_n\}$이고 $n = |V|$라 하자. $u_{v_i} = e_i$는 $G$의 $\mathbb{R}^n$ 안의 정규직교 표현이고, 모든 좌표가 $1/\sqrt{n}$인 $c$는 그 손잡이이며 값은 $n$이다.
2. (안정집합의 어림) $u$가 $G$의 $X$ 안의 정규직교 표현이고 $c \in X$가 단위벡터라 하자.
   - (i) $S$가 $G$의 안정집합이면 $\sum_{v \in S} \langle c, u_v \rangle^2 \le 1$이다.
   - (ii) $t$가 양의 실수이고 모든 $v \in V$에서 $t\,\langle c, u_v \rangle^2 \ge 1$이면, $c$는 $u$의 손잡이이고 그 값은 $t$ 이하이며 $\alpha(G) \le t$이다. 거꾸로 $c$가 값이 $t_0$인 손잡이이면 모든 $v \in V$에서 $t_0\,\langle c, u_v \rangle^2 \ge 1$이다. 특히 값은 늘 $\alpha(G)$ 이상이고, 따라서 $1$ 이상이다.
3. ($\mathbb{R}^d$로 옮기기) $u$가 $G$의 $X$ 안의 정규직교 표현이고 $c \in X$이면, $d \le |V| + 1$인 자연수 $d$와 $G$의 $\mathbb{R}^d$ 안의 정규직교 표현 $\hat{u}$와 $\hat{c} \in \mathbb{R}^d$가 있어서, 모든 $v, w \in V$에서 $\langle \hat{u}_v, \hat{u}_w \rangle = \langle u_v, u_w \rangle$, $\langle \hat{c}, \hat{u}_v \rangle = \langle c, u_v \rangle$이고 $\langle \hat{c}, \hat{c} \rangle = \langle c, c \rangle$이다. $c$가 값이 $t$인 $u$의 손잡이이면 $\hat{c}$는 값이 $t$인 $\hat{u}$의 손잡이이다.
4. (강한 곱의 표현) $u$가 $G$의 $\mathbb{R}^d$ 안의 정규직교 표현이고 $c$가 값이 $t$인 손잡이이며, $u'$이 $G'$의 $\mathbb{R}^{d'}$ 안의 정규직교 표현이고 $c'$이 값이 $t'$인 손잡이라 하자. $a \in \mathbb{R}^d$, $b \in \mathbb{R}^{d'}$에 대하여 $(i, j)$ 성분이 $a_i b_j$인 $d \times d'$ 행렬을 $\mathsf{m}(a, b)$로 쓰자. $M_{d \times d'}$에 [[inner-product-examples|내적의 예]]의 (2)의 프로베니우스 내적을 준다. 그러면
   $$
   \begin{aligned}
   &\langle \mathsf{m}(a, b), \mathsf{m}(p, q) \rangle \\
   &\quad = \langle a, p \rangle\,\langle b, q \rangle
   \end{aligned}
   $$
   이고, $(v, v')$을 $\mathsf{m}(u_v, u'_{v'})$으로 보내는 함수는 $G \boxtimes G'$의 $M_{d \times d'}$ 안의 정규직교 표현이며, $\mathsf{m}(c, c')$은 그 손잡이이고 값은 $tt'$이다.
5. (비인접을 지키는 함수로 당겨 오기) $f : V \to V'$이 $G$에서 $G'$으로 비인접을 지키고 $u'$이 $G'$의 $X$ 안의 정규직교 표현이면, $v$를 $u'_{f(v)}$로 보내는 함수는 $G$의 정규직교 표현이다. $c$가 값이 $t'$인 $u'$의 손잡이이면 $c$는 이 표현의 손잡이이고 그 값은 $t'$ 이하이다.
6. (여그래프의 색칠이 주는 표현) $m = \chi(\overline{G})$이면 $G$의 $\mathbb{R}^m$ 안의 정규직교 표현과 그 손잡이로 값이 $m$인 것이 있다.
:::

:::english
Graphs and adjacency are as in the entry on graphs, stable sets, $\alpha(G)$ and the complement $\overline{G}$ as in the entry on homogeneous sets, the chromatic number $\chi(G)$ as in the entry on vertex colourings, and the strong product $G \boxtimes G'$ and functions preserving non-adjacency as in the entry on strong products. Inner product spaces are as in the entry on them, unit vectors as in the entry on the norm of an inner product space, and the inner product of $\mathbb{R}^d$ is the standard one. The maximum of a finite set is as in the entry on it, and numbers of elements are regarded as real numbers. Below, $G = (V, E)$ and $G' = (V', E')$ are graphs and $X$ is an inner product space. We do not assume that $X$ is finite-dimensional.

**Orthonormal representations.** We write $u_v$ for the value at $v$ of a function $u : V \to X$. The function $u$ is an **orthonormal representation** of $G$ in $X$ if and only if the following two conditions hold.

- For every $v \in V$, $u_v$ is a unit vector.
- For all $v, w \in V$ that are distinct and not adjacent in $G$, $\langle u_v, u_w \rangle = 0$.

There is no condition on the vectors of two adjacent vertices.

**Handles and values.** Let $u$ be an orthonormal representation of $G$ in $X$. A unit vector $c \in X$ with $\langle c, u_v \rangle \ne 0$ for every $v \in V$ is called a **handle** of $u$, and the positive real number
$$
\max_{v \in V}\ \bigl(\langle c, u_v \rangle^2\bigr)^{-1}
$$
is called the **value** of the representation $u$ and the handle $c$.

The following hold.

1. (A representation that always exists) Let $V = \{v_1, \dots, v_n\}$ with $n = |V|$. Then $u_{v_i} = e_i$ is an orthonormal representation of $G$ in $\mathbb{R}^n$, the vector $c$ all of whose coordinates are $1/\sqrt{n}$ is a handle of it, and the value is $n$.
2. (Bound for stable sets) Let $u$ be an orthonormal representation of $G$ in $X$ and $c \in X$ a unit vector.
   - (i) If $S$ is a stable set of $G$, then $\sum_{v \in S} \langle c, u_v \rangle^2 \le 1$.
   - (ii) If $t$ is a positive real number and $t\,\langle c, u_v \rangle^2 \ge 1$ for every $v \in V$, then $c$ is a handle of $u$, its value is at most $t$, and $\alpha(G) \le t$. Conversely, if $c$ is a handle with value $t_0$, then $t_0\,\langle c, u_v \rangle^2 \ge 1$ for every $v \in V$. In particular a value is always at least $\alpha(G)$, and hence at least $1$.
3. (Moving to $\mathbb{R}^d$) If $u$ is an orthonormal representation of $G$ in $X$ and $c \in X$, then there are a natural number $d \le |V| + 1$, an orthonormal representation $\hat{u}$ of $G$ in $\mathbb{R}^d$ and a vector $\hat{c} \in \mathbb{R}^d$ such that $\langle \hat{u}_v, \hat{u}_w \rangle = \langle u_v, u_w \rangle$ and $\langle \hat{c}, \hat{u}_v \rangle = \langle c, u_v \rangle$ for all $v, w \in V$, and $\langle \hat{c}, \hat{c} \rangle = \langle c, c \rangle$. If $c$ is a handle of $u$ with value $t$, then $\hat{c}$ is a handle of $\hat{u}$ with value $t$.
4. (Representations of strong products) Let $u$ be an orthonormal representation of $G$ in $\mathbb{R}^d$ with a handle $c$ of value $t$, and let $u'$ be an orthonormal representation of $G'$ in $\mathbb{R}^{d'}$ with a handle $c'$ of value $t'$. For $a \in \mathbb{R}^d$ and $b \in \mathbb{R}^{d'}$ write $\mathsf{m}(a, b)$ for the $d \times d'$ matrix whose $(i, j)$ entry is $a_i b_j$. Give $M_{d \times d'}$ the Frobenius inner product of (2) of the entry on examples of inner products. Then
   $$
   \begin{aligned}
   &\langle \mathsf{m}(a, b), \mathsf{m}(p, q) \rangle \\
   &\quad = \langle a, p \rangle\,\langle b, q \rangle,
   \end{aligned}
   $$
   the function sending $(v, v')$ to $\mathsf{m}(u_v, u'_{v'})$ is an orthonormal representation of $G \boxtimes G'$ in $M_{d \times d'}$, and $\mathsf{m}(c, c')$ is a handle of it with value $tt'$.
5. (Pulling back along a function preserving non-adjacency) If $f : V \to V'$ preserves non-adjacency from $G$ to $G'$ and $u'$ is an orthonormal representation of $G'$ in $X$, then the function sending $v$ to $u'_{f(v)}$ is an orthonormal representation of $G$. If $c$ is a handle of $u'$ with value $t'$, then $c$ is a handle of this representation and its value is at most $t'$.
6. (Representations given by colourings of the complement) If $m = \chi(\overline{G})$, then there are an orthonormal representation of $G$ in $\mathbb{R}^m$ and a handle of it with value $m$.
:::

## 직관

안정집합은 "서로 아무 관계가 없는 꼭짓점"의 모임입니다. 이것을 벡터의 말로 옮기면 "서로 직교하는 벡터"가 됩니다. 정규직교 표현은 그래프를 그렇게 옮긴 것입니다. 이어지지 않은 두 꼭짓점은 반드시 직각이고, 이어진 두 꼭짓점은 마음대로 가까이 두어도 됩니다.

우산을 떠올리면 값의 뜻이 보입니다. 벡터 $u_v$가 우산살이고 $c$가 손잡이입니다. 서로 직각인 살들은 한 손잡이에 모두 바짝 붙을 수 없습니다. 단위벡터 $c$를 직교하는 방향들로 나눈 성분의 제곱을 더하면 $1$을 넘지 못하기 때문입니다. 이것이 (2)의 (i)이고 베셀 부등식입니다. 그래서 모든 살이 손잡이에 가깝게 우산을 접을 수 있다면, 서로 직각인 살은 적을 수밖에 없고 안정집합도 작습니다. 값은 손잡이에서 가장 먼 살이 얼마나 먼지를 잰 수이고, 작을수록 좋은 어림입니다.

이 어림을 강한 거듭제곱에도 쓸 수 있는 까닭은 (4)입니다. 그래프를 곱하면 벡터도 곱해지고 값도 그대로 곱해집니다. 그래서 $G$에서 표현을 하나 찾으면 모든 강한 거듭제곱에서 어림을 얻습니다.

여기의 "표현"은 군의 표현과 다른 말입니다. 또 이 항목은 인접하지 않는 쌍을 직교하게 하는 약속을 씁니다. 다른 글을 읽을 때는 어느 쌍을 직교하게 하는지 먼저 확인하세요.

## 증명

:::idea
(2)는 안정집합의 벡터들이 정규직교 열이라는 것에 베셀 부등식을 쓴 것이다. (3)은 유한 개의 벡터가 생성하는 부분공간의 정규직교 기저로 좌표를 잡는다. (4)는 이중 합을 두 합의 곱으로 나눈 것이고, (6)은 변이 없는 그래프의 (1)의 표현을 (5)로 당겨 온 것이다.
:::

:::proof
**(1).** [[standard-inner-product|표준내적]]의 (2)에 의해 $\langle e_i, e_i \rangle = 1$이고 $i \ne j$이면 $\langle e_i, e_j \rangle = 0$이다. 그래서 정규직교 표현이다. $\langle c, c \rangle = n \cdot (1/n) = 1$이므로 $c$는 단위벡터이고, $\langle c, e_i \rangle = 1/\sqrt{n} \ne 0$이다. $\langle c, e_i \rangle^2$의 역수는 모든 $i$에서 $n$이다.

**(2).** (i) $S = \emptyset$이면 합은 $0$이다. 아니면 $S$의 원소에 번호를 매겨 $w_1, \dots, w_r$이라 하자. 서로 다른 두 원소는 인접하지 않으므로 $u_{w_1}, \dots, u_{w_r}$은 [[orthonormal-list|정규직교 열]]이다. [[orthogonal-projection|직교사영]]의 (5)의 베셀 부등식에 의해 $\langle c, u_{w_1} \rangle^2 + \cdots + \langle c, u_{w_r} \rangle^2 \le \langle c, c \rangle = 1$이고, 왼쪽은 [[sum-over-a-finite-set]]의 (2)의 (ii)와 (3)에 의해 $S$ 위의 합이다.

(ii) $t\,\langle c, u_v \rangle^2 \ge 1 > 0$이므로 $\langle c, u_v \rangle \ne 0$이고, 그 제곱의 역수는 $t$ 이하이다. 모든 $v$에서 그러므로 최댓값도 $t$ 이하이다. $S$를 원소가 $\alpha(G)$개인 안정집합이라 하면 (i)에 의해
$$
\begin{aligned}
\alpha(G) &\le \sum_{v \in S} t\,\langle c, u_v \rangle^2 \\
&= t \sum_{v \in S} \langle c, u_v \rangle^2 \le t
\end{aligned}
$$
이다. 거꾸로 $c$가 값이 $t_0$인 손잡이이면 모든 $v$에서 $\langle c, u_v \rangle^2$의 역수가 $t_0$ 이하이므로 $t_0\,\langle c, u_v \rangle^2 \ge 1$이다. 앞의 것을 $t = t_0$으로 쓰면 $t_0 \ge \alpha(G)$이고, [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (1)의 (ii)에 의해 $\alpha(G) \ge 1$이다.

**(3).** $V = \{v_1, \dots, v_n\}$, $n = |V|$라 하고 $E_0 = \operatorname{span}(u_{v_1}, \dots, u_{v_n}, c)$라 하자. [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 $E_0$은 유한차원이고 차원 $d$는 $n + 1$ 이하이다. $E_0$에는 단위벡터 $u_{v_1}$이 있고 이것은 영벡터가 아니므로 [[dimension|유한차원과 차원]]의 (3)에 의해 $d \ge 1$이다. [[orthonormal-basis-exists|정규직교 기저의 존재]]의 (3)에 의해 $E_0$에는 길이 $d$인 정규직교 기저 $\mathcal{B}$가 있다. $x \in E_0$의 좌표벡터 $[x]_{\mathcal{B}} \in \mathbb{R}^d$를 $\hat{x}$로 쓰면, [[orthonormal-basis|정규직교 기저]]의 (3)에 의해 모든 $x, y \in E_0$에서 $\langle \hat{x}, \hat{y} \rangle = \langle x, y \rangle$이다. $\hat{u}_v$를 $u_v$의 좌표벡터, $\hat{c}$를 $c$의 좌표벡터로 정하면 세 등식이 성립한다. 정규직교 표현, 손잡이, 값의 정의는 이 내적들만으로 쓰여 있으므로 나머지도 따른다.

**(4).** [[inner-product-examples|내적의 예]]의 (2)의 행마다 먼저 더한 꼴에 의해 왼쪽은 $i$번째 항이
$$
\begin{aligned}
&\sum_{j=1}^{d'} (a_i b_j)(p_i q_j) \\
&\quad = a_i p_i \sum_{j=1}^{d'} b_j q_j \\
&\quad = a_i p_i\,\langle b, q \rangle
\end{aligned}
$$
인 길이 $d$인 열의 합이다. 이것은 $\langle a, p \rangle\,\langle b, q \rangle$이다([[sum-over-a-finite-set]]의 (2)와 (4)의 (i)).

이 등식에 의해 $\mathsf{m}(u_v, u'_{v'})$과 $\mathsf{m}(c, c')$은 자신과의 내적이 $1$이므로 단위벡터이다. $(v, v')$과 $(w, w')$이 서로 다르고 $G \boxtimes G'$에서 인접하지 않으면, [[strong-product-of-graphs|그래프의 강한 곱]]의 (1)의 (ii)에 의해 $v$와 $w$가 서로 다르고 인접하지 않거나 $v'$과 $w'$이 그러하다. 그러면 $\langle u_v, u_w \rangle$와 $\langle u'_{v'}, u'_{w'} \rangle$ 가운데 하나가 $0$이므로 두 행렬의 내적은 $0$이다. 또
$$
\begin{aligned}
&\langle \mathsf{m}(c, c'), \mathsf{m}(u_v, u'_{v'}) \rangle \\
&\quad = \langle c, u_v \rangle\,\langle c', u'_{v'} \rangle
\end{aligned}
$$
은 $0$이 아니다. 그 제곱의 역수는 $t$ 이하인 양수와 $t'$ 이하인 양수의 곱이므로 $tt'$ 이하이고, 두 최댓값을 이루는 $v$, $v'$에서 $tt'$이다.

**(5).** 값 $u'_{f(v)}$는 단위벡터이다. $v$와 $w$가 서로 다르고 $G$에서 인접하지 않으면 $f(v)$와 $f(w)$가 서로 다르고 $G'$에서 인접하지 않으므로 두 벡터는 직교한다. 모든 $v$에서 $\langle c, u'_{f(v)} \rangle \ne 0$이고, 그 제곱의 역수들은 $u'$과 $c$의 값을 정하는 유한집합의 부분집합을 이룬다. [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (3)에 의해 최댓값은 $t'$ 이하이다.

**(6).** $N_m$을 $\{1, \dots, m\}$ 위의 변이 없는 그래프라 하자. [[strong-product-of-graphs|그래프의 강한 곱]]의 (5)에 의해 $\overline{G}$의 올바른 $m$-색칠은 $G$에서 $N_m$으로 비인접을 지키는 함수이다. (1)의 $N_m$의 표현과 손잡이를 (5)로 당겨 온다. (1)에서 내적의 제곱의 역수는 모든 꼭짓점에서 $m$이므로 당겨 온 것의 값도 $m$이다.
:::

## 예시와 반례

:::example[4-사이클의 표현과 두 손잡이]
$V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{1, 4\}$인 그래프를 $G$라 합시다. 인접하지 않는 서로 다른 두 꼭짓점은 $1$과 $3$, $2$와 $4$입니다. $\mathbb{R}^2$에서
$$
u_1 = u_2 = e_1, \qquad u_3 = u_4 = e_2
$$
로 두면 정규직교 표현입니다. 꼭짓점이 다르다고 벡터가 다를 필요는 없습니다.

손잡이 $c = (1/\sqrt{2}, 1/\sqrt{2})$에서는 네 내적이 모두 $1/\sqrt{2}$이고 값이 $2$입니다. $\{1, 3\}$이 안정집합이므로 (2)와 합치면 $\alpha(G) = 2$입니다. 손잡이 $c = (3/5, 4/5)$에서는 내적의 제곱이 $9/25$와 $16/25$이고 값이 $25/9$입니다. 이 손잡이도 옳은 어림 $\alpha(G) \le 25/9$를 주지만 앞의 것보다 못합니다. $c = e_1$은 $u_3$과 직교하므로 손잡이가 아닙니다.
:::

:::example[완전그래프의 표현]
$G$가 완전그래프이면 둘째 조건이 말하는 두 꼭짓점이 없습니다. 단위벡터 $x$를 하나 잡아 모든 $v$에서 $u_v = x$로 두고 손잡이도 $c = x$로 두면 값이 $1$입니다. (2)에 의해 값은 $1$보다 작을 수 없으므로 이것이 가장 작은 값입니다.
:::

:::counterexample[직교해야 할 두 벡터를 같게 둔 함수]
$G$가 $\{1, 2\}$ 위의 변이 없는 그래프라 합시다. $u_1 = u_2 = e_1$, $c = e_1$로 두면 내적은 모두 $1$이고 정의의 식은 $1$을 줍니다. 그러나 $\alpha(G) = 2$입니다. $1$과 $2$가 인접하지 않는데 두 벡터가 직교하지 않으므로 이 함수는 정규직교 표현이 아니고, (2)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[값이 1인 표현이 있는 그래프는 무엇일까요?]
$G$의 정규직교 표현과 손잡이 가운데 값이 $1$인 것이 있는 것은 정확히 $G$가 완전그래프일 때임을 보이세요.

풀이: 완전그래프이면 위의 예가 값이 $1$인 표현이다. 거꾸로 값이 $1$이면 (2)의 (ii)에 의해 $\alpha(G) \le 1$이다. $G$가 완전그래프가 아니면 인접하지 않는 서로 다른 두 꼭짓점이 원소가 $2$개인 안정집합을 이루므로 $\alpha(G) \ge 2$가 되어 모순이다.
:::

:::check[한 표현의 손잡이를 바꾸면 값은 얼마나 작아질까요?]
$G$가 $\{1, 2\}$ 위의 변이 없는 그래프이고 $u_1 = e_1$, $u_2 = e_2$가 $\mathbb{R}^2$ 안의 표현일 때, 손잡이 $c$의 값이 $2$가 되는 $c$를 모두 구하고 값이 $2$보다 작을 수 없음을 설명하세요.

풀이: $c = (x, y)$가 단위벡터이면 $x^2 + y^2 = 1$이고 값은 $x^2$과 $y^2$의 역수 가운데 큰 것이다. $x^2$과 $y^2$ 가운데 작은 것은 $1/2$ 이하이므로 값은 $2$ 이상이다. 이것은 (2)의 $\alpha(G) = 2$에서도 나온다. 값이 $2$이려면 $x^2$과 $y^2$이 모두 $1/2$ 이상이고 합이 $1$이므로 $x^2 = y^2 = 1/2$이다. 따라서 $c$는 $(\pm 1/\sqrt{2}, \pm 1/\sqrt{2})$의 네 벡터이다.
:::
