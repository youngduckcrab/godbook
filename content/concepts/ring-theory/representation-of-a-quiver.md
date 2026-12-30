---
title: 퀴버의 표현과 사상
title_en: Representations of a Quiver and Their Morphisms
aliases: [퀴버 표현, 표현의 사상, 표현의 동형사상, 차원벡터, 영표현, 한 꼭짓점의 표현, 표현의 자기준동형, representation of a quiver, morphism of representations, dimension vector, zero representation, simple representation at a vertex]
kind: definition
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 퀴버의 표현은 꼭짓점마다 벡터공간을, 화살표마다 선형사상을 놓은 것이고, 표현 사이의 사상은 화살표와 맞물리는 선형사상의 묶음이다. 사상 전체는 벡터공간을 이룬다. 유한차원 표현의 차원벡터는 동형인 표현에서 같지만 표현을 정하지는 못한다. 유한차원 표현은 행렬의 묶음으로 적을 수 있고, 동형은 꼭짓점마다 기저를 바꾸는 것이다.
requires: [set, function, function-composition, number-groups, ring, field, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, invertible-matrix-over-a-field, dual-space, tensor-algebra, direct-sum-of-modules, direct-sum-of-left-modules, modules-vector-spaces-and-abelian-groups, sum-over-a-finite-set-in-an-abelian-group, quiver]
sources:
  - ref: krause-quivers-reflection-functors
    loc: "1.2 Representations, p.2; 1.3 The category of representations, p.2–3; 1.4 Some special quivers, p.3; 1.6 Simple representations, p.3, Lemma 1.6.1, p.4; 9.3, p.31"
    checked: original
    note: "표현과 사상, 합성, 항등사상은 1.2, 사상의 덧셈과 스칼라배, 차원벡터는 1.3 의 것이다. 출처는 꼭짓점마다 동형사상인 사상을 동형사상이라 하고, 이 항목도 그렇게 정한 뒤 (2)에서 양쪽 역이 있는 것과 같음을 보인다. S(i) 는 1.6 의 것이고 이 항목의 𝖲_i 이다. Lemma 1.6.1 의 증명은 i 에서 시작하는 모든 화살표가 0 일 때 Hom(S(i), X) 가 X_i 와 동형이라는 것이다. (6)의 (iii)은 0 이 아닌 화살표도 있는 경우까지 적은 것이다. 출처는 표현 전체의 범주를 두지만 이 항목은 범주를 만들지 않고 표현과 사상에 관한 진술만 한다. 예시 '고리 퀴버의 표현은 선형변환 하나'는 1.4 에도 있다. 9.3 은 크로네커 퀴버의 표현 R_{p,λ} 를 사영직선의 점 λ 로 매기고, 그 가운데 p = 1 인 것이 두 꼭짓점의 차원이 1 이고 두 사상이 함께 0 은 아닌 표현이다. 크로네커 퀴버의 차원벡터 (1, 1) 을 묻는 확인 질문은 여기에 두 사상이 모두 0 인 표현을 더해 센다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 1.30, p.13; Definition 1.37, p.14; Problem 5.4 (a)의 Hint, p.80; Example 5.8, p.81"
    checked: original
    note: "Definition 1.30 은 표현을, Definition 1.37 은 표현 사이의 준동형을 꼭짓점마다의 사상 φ_i 의 묶음으로서 모든 화살표와 맞물리는 것으로 정의한다. Problem 5.4 의 힌트는 차원을 정해 둔 표현 전체의 공간에 꼭짓점마다의 일반선형군의 곱이 작용한다고 보고, (5)의 (ii)는 그 작용으로 옮겨지는 것을 행렬의 식으로 적은 것이다. Example 5.8 은 화살표 하나의 표현을 다루고, 차원벡터가 (1, 1) 이며 사상이 동형사상인 표현이 거기에 나온다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직합의 셋째 관계식과 유한차원 조건, 쌍대의 직합 사상을 보완했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이다. 벡터공간은 [[vector-space-over-a-field|체 위의 벡터공간]]의 것이고, 원소가 영벡터 하나뿐인 벡터공간을 영공간이라 한다. 선형사상, 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것, $L(V, W)$와 그 연산, 영사상, $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것, 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것, $V^\vee$는 [[dual-space|쌍대공간과 쌍대기저]]의 것, 유한집합 위의 합 $\sum_{i \in Q_0}$은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**표현.** $i \in Q_0$마다 $F$ 위의 벡터공간 $V_i$가, $a \in Q_1$마다 선형사상 $V_a : V_{\mathsf{s}(a)} \to V_{\mathsf{t}(a)}$가 하나씩 정해진 것을 $Q$의 ($F$ 위의) **표현**(representation)이라 하고 $V$로 쓴다. 두 표현이 같다는 것은 모든 $V_i$와 모든 $V_a$가 각각 같다는 뜻이다. 모든 $V_i$가 유한차원이면 $V$를 **유한차원 표현**이라 한다. 모든 $V_i$가 영공간인 표현을 **영표현**이라 하고 $0$으로 쓴다.

**사상.** $V$, $W$가 $Q$의 표현일 때, $i \in Q_0$마다 정해진 선형사상 $f_i : V_i \to W_i$의 묶음 $f = (f_i)$가 $V$에서 $W$로의 **사상**(morphism)인 것은 정확히 모든 $a \in Q_1$에서
$$
W_a \circ f_{\mathsf{s}(a)} = f_{\mathsf{t}(a)} \circ V_a
$$
일 때이고, 이때 $f : V \to W$로 쓴다. $f_i$를 $f$의 $i$-성분이라 한다. $V$에서 $W$로의 사상 전체의 집합을 $\operatorname{Hom}_Q(V, W)$로, $\operatorname{Hom}_Q(V, V)$를 $\operatorname{End}_Q(V)$로 쓴다. $g : W \to X$도 사상이면 $i$-성분이 $g_i \circ f_i$인 묶음을 $g \circ f$로 쓰고 $f$와 $g$의 **합성**이라 한다. $i$-성분이 $V_i$의 항등함수인 묶음을 $1_V$로 쓰고 $V$의 **항등사상**이라 한다. 모든 성분이 영사상인 묶음을 **영 사상**이라 하고 $0$으로 쓴다.

**동형.** 사상 $f : V \to W$의 모든 성분 $f_i$가 동형사상일 때 $f$를 **동형사상**이라 한다. $V$에서 $W$로의 동형사상이 있을 때 $V$와 $W$가 **동형**이라 하고 $V \cong W$로 쓴다.

**차원벡터.** $Q_0$에서 $\mathbb{Z}$로의 함수 전체의 집합 $\mathbb{Z}^{Q_0}$을 꼭짓점마다의 덧셈으로 [[number-groups|아벨군]]으로 본다. $x \in \mathbb{Z}^{Q_0}$의 $i$에서의 값을 $x_i$로 쓰고, 모든 $i$에서 $x_i \le y_i$인 것을 $x \le y$로 쓴다. $i$에서 값이 $1$이고 다른 꼭짓점에서 값이 $0$인 원소를 $e_i$로 쓴다. $V$가 유한차원 표현일 때 $(\underline{\dim}\,V)_i = \dim_F V_i$인 $\underline{\dim}\,V \in \mathbb{Z}^{Q_0}$을 $V$의 **차원벡터**(dimension vector)라 한다.

**한 꼭짓점의 표현.** $i \in Q_0$일 때, $i$에서는 $F$이고 다른 꼭짓점에서는 영공간 $\{0\}$이며 모든 화살표에서 영사상인 표현을 $\mathsf{S}_i$로 쓴다. $i$에 고리가 있으면 그 고리에서도 영사상이다.

다음이 성립한다. $V$, $W$, $X$, $Y$는 $Q$의 표현이다.

1. (합성) $f : V \to W$, $g : W \to X$, $h : X \to Y$가 사상이면 $g \circ f$는 사상이고 $h \circ (g \circ f) = (h \circ g) \circ f$이다. $1_V$와 영 사상은 사상이고 $f \circ 1_V = f = 1_W \circ f$이다.
2. (동형사상) 사상 $f : V \to W$가 동형사상인 것은 정확히 $g \circ f = 1_V$이고 $f \circ g = 1_W$인 사상 $g : W \to V$가 있을 때이다. 이때 $g$는 하나뿐이고 $g_i = f_i^{-1}$이며 동형사상이다. 이 $g$를 $f^{-1}$로 쓴다. 동형사상의 합성은 동형사상이다. 따라서 $V \cong V$이고, $V \cong W$이면 $W \cong V$이며, $V \cong W$이고 $W \cong X$이면 $V \cong X$이다.
3. (사상의 공간)
   - (i) $\operatorname{Hom}_Q(V, W)$는 성분마다의 덧셈 $(f + f')_i = f_i + f'_i$와 스칼라배 $(\alpha f)_i = \alpha f_i$로 $F$ 위의 벡터공간이고, 영벡터는 영 사상이다. $f, f' \in \operatorname{Hom}_Q(V, W)$, $g, g' \in \operatorname{Hom}_Q(W, X)$, $\alpha \in F$이면 $g \circ (f + f') = g \circ f + g \circ f'$, $(g + g') \circ f = g \circ f + g' \circ f$, $(\alpha g) \circ f = \alpha(g \circ f) = g \circ (\alpha f)$이다.
   - (ii) $V$와 $W$가 유한차원 표현이면 $\operatorname{Hom}_Q(V, W)$는 유한차원이고 그 차원은 $\sum_{i \in Q_0} \dim_F V_i \cdot \dim_F W_i$ 이하이다.
   - (iii) $V$가 영표현이 아니면 $\operatorname{End}_Q(V)$는 (i)의 덧셈과 합성을 곱으로 하여 단위원이 $1_V$인 환이고, $c$를 $c\,1_V$로 보내는 함수를 구조 사상으로 하는 [[tensor-algebra|F-대수]]이다. $\operatorname{End}_Q(V)$의 가역원은 정확히 $V$에서 $V$로의 동형사상이다. $V$가 영표현이면 $\operatorname{End}_Q(V)$의 원소는 $1_V = 0$ 하나뿐이다.
4. (차원벡터) $V$, $W$가 유한차원 표현이라 하자.
   - (i) $V \cong W$이면 $\underline{\dim}\,V = \underline{\dim}\,W$이다. 역은 성립하지 않을 수 있다.
   - (ii) $\underline{\dim}\,V = 0$인 것은 정확히 $V$가 영표현일 때이다. 영표현끼리는 모두 동형이다.
5. (행렬의 묶음) $d \in \mathbb{Z}^{Q_0}$이 $d \ge 0$이라 하자. $d_{\mathsf{s}(a)} \ge 1$이고 $d_{\mathsf{t}(a)} \ge 1$인 $a \in Q_1$마다 행렬 $M_a \in M_{d_{\mathsf{t}(a)} \times d_{\mathsf{s}(a)}}(F)$를 정한 묶음 $M = (M_a)$에 대하여, $i$에서는 $F^{d_i}$($d_i = 0$이면 영공간 $\{0\}$)이고, $M_a$가 정해진 화살표 $a$에서는 $T_{M_a}$, 나머지 화살표에서는 영사상인 표현을 $F^d_M$으로 쓴다.
   - (i) $\underline{\dim}\,F^d_M = d$이고, $\underline{\dim}\,V = d$인 모든 유한차원 표현 $V$는 어떤 $M$에 대한 $F^d_M$과 동형이다.
   - (ii) $M$, $M'$이 이런 두 묶음일 때 $F^d_M \cong F^d_{M'}$인 것은 정확히, $d_i \ge 1$인 $i$마다 가역행렬 $g_i \in M_{d_i \times d_i}(F)$가 있어서 $M_a$가 정해진 모든 화살표 $a$에서 $M'_a\, g_{\mathsf{s}(a)} = g_{\mathsf{t}(a)}\, M_a$일 때이다.
6. (한 꼭짓점의 표현) $i \in Q_0$이라 하자.
   - (i) $\underline{\dim}\,\mathsf{S}_i = e_i$이다. 따라서 $i \ne j$이면 $\mathsf{S}_i$와 $\mathsf{S}_j$는 동형이 아니다.
   - (ii) $\underline{\dim}\,V = e_i$이고 $i$의 모든 고리 $a$에서 $V_a$가 영사상이면 $V \cong \mathsf{S}_i$이다. 특히 $i$에 고리가 없으면 $\underline{\dim}\,V = e_i$인 $V$는 $\mathsf{S}_i$와 동형이다.
   - (iii) $f$를 $f_i(1)$로 보내는 함수는 $\operatorname{Hom}_Q(\mathsf{S}_i, V)$에서 $V_i$의 부분공간 $\{x \in V_i : \mathsf{s}(a) = i\text{인 모든 } a \in Q_1\text{에서 } V_a x = 0\}$으로의 동형사상이다.
   - (iv) $f$를 $f_i$로 보내는 함수는 $\operatorname{Hom}_Q(V, \mathsf{S}_i)$에서 $V_i^\vee$의 부분공간 $\{\varphi \in V_i^\vee : \mathsf{t}(a) = i\text{인 모든 } a \in Q_1\text{에서 } \varphi \circ V_a\text{는 영사상}\}$으로의 동형사상이다.
:::

:::english
$F$ is a field and $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver. Vector spaces are those of the item on vector spaces over a field, and a vector space whose only element is the zero vector is called a zero space. Linear maps and isomorphisms are those of the item on linear maps over a field; $L(V, W)$ and its operations, zero maps and $T_A$ are those of the item on matrices and linear maps over a field; finite-dimensionality and $\dim_F$ are those of the item on dimension over a field; $V^\vee$ is that of the item on dual spaces; and the sum $\sum_{i \in Q_0}$ over a finite set is that of the item on sums over finite sets in an abelian group.

**Representation.** An assignment of a vector space $V_i$ over $F$ to each $i \in Q_0$ and of a linear map $V_a : V_{\mathsf{s}(a)} \to V_{\mathsf{t}(a)}$ to each $a \in Q_1$ is a **representation** of $Q$ (over $F$), written $V$. Two representations are equal when all $V_i$ and all $V_a$ are respectively equal. If all $V_i$ are finite-dimensional, $V$ is a **finite-dimensional representation**. A representation all of whose $V_i$ are zero spaces is a **zero representation**, written $0$.

**Morphism.** For representations $V$, $W$ of $Q$, a family $f = (f_i)$ of linear maps $f_i : V_i \to W_i$, one for each $i \in Q_0$, is a **morphism** from $V$ to $W$ exactly when, for all $a \in Q_1$,
$$
W_a \circ f_{\mathsf{s}(a)} = f_{\mathsf{t}(a)} \circ V_a ,
$$
and then we write $f : V \to W$. $f_i$ is the $i$-component of $f$. The set of all morphisms from $V$ to $W$ is written $\operatorname{Hom}_Q(V, W)$, and $\operatorname{Hom}_Q(V, V)$ is written $\operatorname{End}_Q(V)$. If $g : W \to X$ is also a morphism, the family with $i$-component $g_i \circ f_i$ is written $g \circ f$ and called the **composite** of $f$ and $g$. The family whose $i$-component is the identity function of $V_i$ is written $1_V$ and called the **identity morphism** of $V$. The family all of whose components are zero maps is the **zero morphism**, written $0$.

**Isomorphism.** A morphism $f : V \to W$ is an **isomorphism** when all its components $f_i$ are isomorphisms. When there is an isomorphism from $V$ to $W$, $V$ and $W$ are **isomorphic**, written $V \cong W$.

**Dimension vector.** The set $\mathbb{Z}^{Q_0}$ of all functions from $Q_0$ to $\mathbb{Z}$ is regarded as an abelian group under vertexwise addition. The value of $x \in \mathbb{Z}^{Q_0}$ at $i$ is written $x_i$, and $x \le y$ means $x_i \le y_i$ for all $i$. The element with value $1$ at $i$ and value $0$ at the other vertices is written $e_i$. For a finite-dimensional representation $V$, the element $\underline{\dim}\,V \in \mathbb{Z}^{Q_0}$ with $(\underline{\dim}\,V)_i = \dim_F V_i$ is the **dimension vector** of $V$.

**The representation at a vertex.** For $i \in Q_0$, the representation that is $F$ at $i$, the zero space $\{0\}$ at the other vertices, and the zero map at every arrow is written $\mathsf{S}_i$. If there is a loop at $i$, it is the zero map at that loop as well.

The following hold. $V$, $W$, $X$, $Y$ are representations of $Q$.

1. (Composition) If $f : V \to W$, $g : W \to X$, $h : X \to Y$ are morphisms, then $g \circ f$ is a morphism and $h \circ (g \circ f) = (h \circ g) \circ f$. $1_V$ and zero morphisms are morphisms, and $f \circ 1_V = f = 1_W \circ f$.
2. (Isomorphisms) A morphism $f : V \to W$ is an isomorphism exactly when there is a morphism $g : W \to V$ with $g \circ f = 1_V$ and $f \circ g = 1_W$. Then $g$ is unique, $g_i = f_i^{-1}$, and $g$ is an isomorphism. This $g$ is written $f^{-1}$. A composite of isomorphisms is an isomorphism. Hence $V \cong V$; if $V \cong W$ then $W \cong V$; and if $V \cong W$ and $W \cong X$ then $V \cong X$.
3. (The space of morphisms)
   - (i) $\operatorname{Hom}_Q(V, W)$ is a vector space over $F$ under the componentwise addition $(f + f')_i = f_i + f'_i$ and scalar multiplication $(\alpha f)_i = \alpha f_i$, and its zero vector is the zero morphism. If $f, f' \in \operatorname{Hom}_Q(V, W)$, $g, g' \in \operatorname{Hom}_Q(W, X)$ and $\alpha \in F$, then $g \circ (f + f') = g \circ f + g \circ f'$, $(g + g') \circ f = g \circ f + g' \circ f$ and $(\alpha g) \circ f = \alpha(g \circ f) = g \circ (\alpha f)$.
   - (ii) If $V$ and $W$ are finite-dimensional representations, then $\operatorname{Hom}_Q(V, W)$ is finite-dimensional and its dimension is at most $\sum_{i \in Q_0} \dim_F V_i \cdot \dim_F W_i$.
   - (iii) If $V$ is not a zero representation, then $\operatorname{End}_Q(V)$, with the addition of (i) and composition as multiplication, is a ring with identity $1_V$, and it is an $F$-algebra whose structure map sends $c$ to $c\,1_V$. The units of $\operatorname{End}_Q(V)$ are exactly the isomorphisms from $V$ to $V$. If $V$ is a zero representation, then the only element of $\operatorname{End}_Q(V)$ is $1_V = 0$.
4. (Dimension vectors) Let $V$, $W$ be finite-dimensional representations.
   - (i) If $V \cong W$, then $\underline{\dim}\,V = \underline{\dim}\,W$. The converse may fail.
   - (ii) $\underline{\dim}\,V = 0$ exactly when $V$ is a zero representation. Any two zero representations are isomorphic.
5. (Families of matrices) Let $d \in \mathbb{Z}^{Q_0}$ with $d \ge 0$. For a family $M = (M_a)$ consisting of a matrix $M_a \in M_{d_{\mathsf{t}(a)} \times d_{\mathsf{s}(a)}}(F)$ for each $a \in Q_1$ with $d_{\mathsf{s}(a)} \ge 1$ and $d_{\mathsf{t}(a)} \ge 1$, let $F^d_M$ be the representation that is $F^{d_i}$ at $i$ (the zero space $\{0\}$ if $d_i = 0$), $T_{M_a}$ at each arrow $a$ for which $M_a$ is given, and the zero map at the remaining arrows.
   - (i) $\underline{\dim}\,F^d_M = d$, and every finite-dimensional representation $V$ with $\underline{\dim}\,V = d$ is isomorphic to $F^d_M$ for some $M$.
   - (ii) For two such families $M$, $M'$, $F^d_M \cong F^d_{M'}$ exactly when there are invertible matrices $g_i \in M_{d_i \times d_i}(F)$, one for each $i$ with $d_i \ge 1$, such that $M'_a\, g_{\mathsf{s}(a)} = g_{\mathsf{t}(a)}\, M_a$ for every arrow $a$ for which $M_a$ is given.
6. (The representation at a vertex) Let $i \in Q_0$.
   - (i) $\underline{\dim}\,\mathsf{S}_i = e_i$. Hence $\mathsf{S}_i$ and $\mathsf{S}_j$ are not isomorphic if $i \ne j$.
   - (ii) If $\underline{\dim}\,V = e_i$ and $V_a$ is the zero map for every loop $a$ at $i$, then $V \cong \mathsf{S}_i$. In particular, if there is no loop at $i$, every $V$ with $\underline{\dim}\,V = e_i$ is isomorphic to $\mathsf{S}_i$.
   - (iii) The function sending $f$ to $f_i(1)$ is an isomorphism from $\operatorname{Hom}_Q(\mathsf{S}_i, V)$ to the subspace $\{x \in V_i : V_a x = 0 \text{ for all } a \in Q_1 \text{ with } \mathsf{s}(a) = i\}$ of $V_i$.
   - (iv) The function sending $f$ to $f_i$ is an isomorphism from $\operatorname{Hom}_Q(V, \mathsf{S}_i)$ to the subspace $\{\varphi \in V_i^\vee : \varphi \circ V_a \text{ is the zero map for all } a \in Q_1 \text{ with } \mathsf{t}(a) = i\}$ of $V_i^\vee$.
:::

## 직관

퀴버라는 도면의 점마다 벡터공간을, 화살표마다 선형사상을 놓은 것이 표현입니다. 화살표가 하나인 $1 \to 2$의 표현은 선형사상 하나이고, 고리 하나의 표현은 벡터공간 하나와 그 위의 선형변환 하나입니다. 크로네커 퀴버의 표현은 같은 두 공간 사이의 선형사상의 쌍입니다. 그림을 바꾸면 선형대수의 여러 문제가 같은 말로 적힙니다. 화살표를 이은 두 길의 값이 같아야 한다는 조건은 두지 않습니다.

어떤 두 표현을 같은 것으로 볼까요? 각 공간의 기저를 따로따로 바꾸어 한쪽에서 다른 쪽을 얻을 수 있으면 같은 것으로 봅니다. (5)가 그것을 행렬로 적은 것입니다. $1 \to 2$에서는 행렬 $M$을 $g_2 M g_1^{-1}$로 바꾸는 것이고, 고리에서는 두 끝이 같은 꼭짓점이므로 $gMg^{-1}$로 바꾸는 것, 곧 닮음입니다. 같은 정의가 도면에 따라 쉬운 문제도 어려운 문제도 됩니다.

사상의 조건은 어느 길로 가도 결과가 같다는 것입니다. $V_{\mathsf{s}(a)}$에서 출발해 화살표를 먼저 따라가고 $f$로 건너가나, $f$로 먼저 건너가고 화살표를 따라가나 같은 곳에 닿습니다.

차원벡터는 표현의 크기만 적은 것입니다. 기호 $\underline{\dim}$은 프랙털에서 쓰는 아래 상자 차원의 기호와 모양이 비슷하지만, 여기서는 아래첨자 B 가 없고 값이 수 하나가 아니라 꼭짓점마다의 정수이며 둘은 관계가 없습니다.

## 증명

:::idea
모든 것을 꼭짓점마다 본다. 꼭짓점 하나에서는 선형사상에 관한 앞의 정리를 그대로 쓰고, 화살표에서는 맞물림의 등식만 확인한다. (6)에서는 $\mathsf{S}_i$에서 나가거나 $\mathsf{S}_i$로 들어가는 사상의 성분이 $i$에서만 $0$이 아닐 수 있다는 것을 쓴다.
:::

:::hint
(2)에서 $W_a \circ f_{\mathsf{s}(a)} = f_{\mathsf{t}(a)} \circ V_a$의 왼쪽에 $f_{\mathsf{t}(a)}^{-1}$을, 오른쪽에 $f_{\mathsf{s}(a)}^{-1}$을 합성한다.
:::

:::hint
(5)의 (i)에서는 꼭짓점마다 기저를 하나 잡고 그 좌표 동형사상을 성분으로 하는 묶음을 생각한다. $M_a$는 그 기저들에 관한 $V_a$의 행렬이다.
:::

:::proof
**(1)의 증명.** $a \in Q_1$이고 $i = \mathsf{s}(a)$, $j = \mathsf{t}(a)$라 하자. $X_a \circ g_i \circ f_i = g_j \circ W_a \circ f_i = g_j \circ f_j \circ V_a$이므로 $g \circ f$는 사상이다. 항등함수와 합성하면 그대로이고 영사상과 합성하면 영사상이므로 $1_V$와 영 사상은 사상이다. 나머지 등식은 성분마다 함수의 합성의 성질이다.

**(2)의 증명.** $f$가 동형사상이라 하자. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)에 의해 $g_i = f_i^{-1}$은 선형사상이고 동형사상이다. $W_a \circ f_{\mathsf{s}(a)} = f_{\mathsf{t}(a)} \circ V_a$의 왼쪽에 $g_{\mathsf{t}(a)}$를, 오른쪽에 $g_{\mathsf{s}(a)}$를 합성하면 $g_{\mathsf{t}(a)} \circ W_a = V_a \circ g_{\mathsf{s}(a)}$이므로 $g = (g_i)$는 사상이다. $g \circ f = 1_V$, $f \circ g = 1_W$이다. 거꾸로 이런 사상 $g$가 있으면 모든 $i$에서 $g_i \circ f_i$와 $f_i \circ g_i$가 항등함수이므로 $f_i$는 전단사이고 $g_i = f_i^{-1}$이다. 따라서 $f$는 동형사상이고 $g$는 하나뿐이다. 동형사상의 합성은 성분마다 전단사인 선형사상의 합성이므로 동형사상이다. 끝의 세 문장은 $1_V$, $f^{-1}$, 합성에서 나온다.

**(3)의 증명.** (i) $f, f' \in \operatorname{Hom}_Q(V, W)$이고 $\alpha \in F$라 하자. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (2)에 의해
$$
\begin{aligned}
&W_a \circ (f_{\mathsf{s}(a)} + \alpha f'_{\mathsf{s}(a)}) \\
&\quad = W_a \circ f_{\mathsf{s}(a)} + \alpha\,(W_a \circ f'_{\mathsf{s}(a)}) \\
&\quad = f_{\mathsf{t}(a)} \circ V_a + \alpha\,(f'_{\mathsf{t}(a)} \circ V_a) \\
&\quad = (f_{\mathsf{t}(a)} + \alpha f'_{\mathsf{t}(a)}) \circ V_a
\end{aligned}
$$
이므로 $f + \alpha f'$은 사상이다. 벡터공간의 조건은 성분마다 $L(V_i, W_i)$에서 성립하므로 성립한다. 합성에 관한 등식도 성분마다 같은 항목의 (2)이다.

(ii) $Q_0$의 나열 $i_1, \dots, i_n$을 하나 정한다. $f$를 $(f_{i_1}, \dots, f_{i_n})$으로 보내는 함수는 $\operatorname{Hom}_Q(V, W)$에서 [[direct-sum-of-modules|직합]] $\bigoplus_{k=1}^{n} L(V_{i_k}, W_{i_k})$로의 단사인 선형사상이다. [[dual-space|쌍대공간과 쌍대기저]]의 (1)에 의해 $L(V_{i_k}, W_{i_k})$의 차원은 $\dim_F V_{i_k} \cdot \dim_F W_{i_k}$이다. [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (2)의 (iv)와 (6)을 $R = F$에 쓰면 직합의 차원은 그 합이다. $\operatorname{Hom}_Q(V, W)$는 그 부분공간과 동형이므로 유한차원이고 차원은 그 합 이하이다.

(iii) $V_i$가 영공간이 아닌 $i$가 있으면 $1_V \ne 0$이다. 합성의 결합법칙과 $1_V$의 성질은 (1), 분배법칙은 (i)이므로 $\operatorname{End}_Q(V)$는 단위원이 $1_V$인 환이다. (i)에 의해 $(c\,1_V) \circ f = cf = f \circ (c\,1_V)$이고, $c$를 $c\,1_V$로 보내는 함수는 $1$을 $1_V$로 보내는 환 준동형이므로 $F$-대수이다. 가역원에 관한 문장은 (2)이다. $V$가 영표현이면 모든 성분은 영공간에서 영공간으로의 하나뿐인 함수이다.

**(4)의 증명.** (i) 동형사상 $f : V \to W$가 있으면 체 위의 선형사상과 핵의 (4)에 의해 모든 $i$에서 $\dim_F V_i = \dim_F W_i$이다. 역이 거짓인 예로, $F$ 위에서 화살표가 $a : 1 \to 2$ 하나인 퀴버의 두 표현 $V$, $W$를 $V_1 = V_2 = W_1 = W_2 = F$, $V_a = i_F$, $W_a = 0$으로 두자. 차원벡터는 같다. $f : V \to W$가 사상이면 $f_2 = f_2 \circ V_a = W_a \circ f_1 = 0$이므로 $f_2$는 동형사상이 아니다.

(ii) [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_F V_i = 0$인 것은 정확히 $V_i$가 영공간일 때이다. 두 영표현 사이의 영 사상은 모든 성분이 전단사이므로 동형사상이다.

**(5)의 증명.** (i) $\underline{\dim}\,F^d_M = d$는 체 위의 차원의 (6)이다. $\underline{\dim}\,V = d$라 하자. $d_i \ge 1$인 $i$마다 $V_i$의 기저 $\mathcal{B}_i$를 하나 잡고($Q_0$은 유한집합이므로 유한 번이다) $f_i : F^{d_i} \to V_i$를 그 [[matrix-in-bases-over-a-field|좌표 동형사상]] $C_{\mathcal{B}_i}$로 둔다. $d_i = 0$이면 $f_i$는 영공간 사이의 하나뿐인 함수이다. $d_{\mathsf{s}(a)}, d_{\mathsf{t}(a)} \ge 1$이면 $M_a$를 두 기저에 관한 $V_a$의 행렬로 둔다. 정의에 의해 $T_{M_a} = f_{\mathsf{t}(a)}^{-1} \circ V_a \circ f_{\mathsf{s}(a)}$이므로 $V_a \circ f_{\mathsf{s}(a)} = f_{\mathsf{t}(a)} \circ T_{M_a}$이다. 나머지 화살표에서는 시작점이나 끝점의 공간이 영공간이므로 양변이 모두 영사상이다. 따라서 $f : F^d_M \to V$는 동형사상이다.

(ii) $f : F^d_M \to F^d_{M'}$이 동형사상이면 $d_i \ge 1$인 $i$에서 $g_i = [f_i]$로 둔다. [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (2)에 의해 $g_i$는 가역이고, $T_{M'_a} \circ f_{\mathsf{s}(a)} = f_{\mathsf{t}(a)} \circ T_{M_a}$에 체 위의 행렬과 선형사상의 (5)를 쓰면 $M'_a\, g_{\mathsf{s}(a)} = g_{\mathsf{t}(a)}\, M_a$이다. 거꾸로 이런 $g_i$가 있으면 $d_i \ge 1$일 때 $f_i = T_{g_i}$, $d_i = 0$일 때 하나뿐인 함수로 둔다. 체 위의 행렬과 선형사상의 (5)에 의해 행렬이 정해진 화살표에서 맞물리고, 나머지 화살표에서는 양변이 영사상이다. 모든 $f_i$는 동형사상이다.

**(6)의 증명.** (i) $\dim_F F = 1$이고 영공간의 차원은 $0$이다. $i \ne j$이면 $e_i \ne e_j$이므로 (4)의 (i)에 의해 동형이 아니다.

(ii) $V_i$의 $0$이 아닌 원소 $v$를 잡고, $f_i : F \to V_i$를 $f_i(c) = cv$로, $j \ne i$이면 $f_j$를 영공간 사이의 하나뿐인 함수로 둔다. $\dim_F V_i = 1$이므로 $f_i$는 동형사상이다. $a$가 $i$의 고리이면 $V_a$와 $(\mathsf{S}_i)_a$가 모두 영사상이고, 다른 화살표는 양 끝 가운데 하나가 $i$가 아니어서 두 표현 모두에서 영사상이다. 따라서 $f$는 사상이고 동형사상이다.

(iii) $j \ne i$이면 $(\mathsf{S}_i)_j$가 영공간이므로 $f \in \operatorname{Hom}_Q(\mathsf{S}_i, V)$의 $j$-성분은 영사상이고, $f$는 $f_i$로 정해진다. 선형사상 $f_i : F \to V_i$는 $x = f_i(1)$로 정해지며, $x$는 $V_i$의 아무 원소나 될 수 있다. 이런 묶음이 사상일 조건은 모든 $a$에서 $V_a \circ f_{\mathsf{s}(a)} = f_{\mathsf{t}(a)} \circ (\mathsf{S}_i)_a = 0$이다. $\mathsf{s}(a) \ne i$이면 $f_{\mathsf{s}(a)} = 0$이므로 성립하고, $\mathsf{s}(a) = i$이면 이 조건은 $V_a x = 0$이다. $f$를 $f_i(1)$로 보내는 함수는 선형이므로 동형사상이다. $V_a x = 0$인 $x$의 집합은 $\operatorname{Ker} V_a$이고 부분공간의 교집합은 부분공간이다.

(iv) $j \ne i$이면 $f_j$는 영공간으로 가는 함수이므로 영사상이고, $f \in \operatorname{Hom}_Q(V, \mathsf{S}_i)$는 $f_i \in V_i^\vee$로 정해진다. 사상일 조건은 모든 $a$에서 $f_{\mathsf{t}(a)} \circ V_a = (\mathsf{S}_i)_a \circ f_{\mathsf{s}(a)} = 0$이다. $\mathsf{t}(a) \ne i$이면 성립하고, $\mathsf{t}(a) = i$이면 $f_i \circ V_a = 0$이라는 조건이다. $f$를 $f_i$로 보내는 함수는 선형이고 단사이며, 그 상이 진술의 부분공간이다.
:::

## 예시와 반례

:::example[고리 퀴버의 표현은 선형변환 하나]
고리 $a : 1 \to 1$ 하나인 퀴버의 표현은 벡터공간 $V_1$과 $V_a \in L(V_1, V_1)$입니다. $\underline{\dim}\,V = \underline{\dim}\,W = n$이고 $n \ge 1$이면 (5)의 (ii)에 의해 두 행렬 $M$, $M'$이 주는 표현이 동형인 것은 $M'g = gM$인 가역행렬 $g$가 있을 때, 곧 $M$과 $M'$이 닮았을 때입니다. $\mathsf{S}_1$은 $1 \times 1$ 행렬 $(0)$에 해당합니다. 행렬 $(1)$에 해당하는 표현은 차원벡터가 $e_1$이지만 $\mathsf{S}_1$과 동형이 아닙니다. (6)의 (ii)에서 고리에 관한 조건을 뺄 수 없습니다.
:::

:::example[화살표 하나의 표현과 사상의 공간]
$1 \to 2$에서 $V_1 = V_2 = F$, $V_a = i_F$라 합시다. (6)의 (iii)에 의해 $\operatorname{Hom}_Q(\mathsf{S}_2, V) \cong F$이고, $V_a$가 단사이므로 $\operatorname{Hom}_Q(\mathsf{S}_1, V)$는 영 사상뿐입니다. (6)의 (iv)에 의해 $\operatorname{Hom}_Q(V, \mathsf{S}_1) \cong F$이고 $\operatorname{Hom}_Q(V, \mathsf{S}_2)$는 영 사상뿐입니다. 화살표의 방향이 두 꼭짓점의 구실을 가릅니다.
:::

:::counterexample[꼭짓점마다 동형이어도 표현은 동형이 아닐 수 있다]
(4)의 증명에 나온 두 표현 $V_a = i_F$와 $W_a = 0$은 모든 꼭짓점에서 $V_i \cong W_i$이지만 동형이 아닙니다. 동형사상의 정의는 꼭짓점마다 동형사상이 있다는 것이 아니라, 화살표와 맞물리는 묶음 하나가 모든 꼭짓점에서 동형사상이라는 것입니다. 어느 체에서나 $0$이 아닌 스칼라는 기저를 바꾸어 $1$로 만들 수 있으므로, 차원벡터가 $(1, 1)$인 $1 \to 2$의 표현은 모두 이 둘 가운데 정확히 하나와 동형입니다.
:::

## 확인 질문

:::check[크로네커 퀴버에서 차원벡터가 (1, 1) 인 표현은 동형을 빼고 몇 가지일까요?]
스칼라의 쌍 $(\lambda, \mu)$로 정해지고, (5)의 (ii)에 의해 $(\lambda, \mu)$와 $(\lambda', \mu')$이 동형인 것은 $0$이 아닌 $c$로 $(\lambda', \mu') = (c\lambda, c\mu)$일 때입니다. $(0, 0)$ 하나와, $0$이 아닌 쌍의 비의 가짓수만큼 있습니다. $F$가 원소 $q$개인 체이면 $q + 2$가지이고, $F$가 무한집합이면 무한히 많습니다.
:::

:::check[화살표가 없는 퀴버에서 동형인지는 무엇으로 정해질까요?]
사상의 조건이 없으므로 표현은 벡터공간의 묶음일 뿐이고, 유한차원이면 차원벡터가 같은 두 표현은 동형입니다. 이때는 (4)의 (i)의 역도 성립하고, (3)의 (ii)의 부등식은 등식입니다.
:::
