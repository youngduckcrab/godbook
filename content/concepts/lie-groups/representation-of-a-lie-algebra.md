---
title: 리 대수의 표현
title_en: Representation of a Lie Algebra
aliases: [리 대수의 기약 표현, 리 대수의 표현의 동형, 리 대수의 부분표현, 리 대수의 표준 표현, 리 대수의 자명한 표현, sl(2) 의 표현, irreducible representation of a Lie algebra, isomorphism of representations of a Lie algebra, standard representation, trivial representation]
kind: definition
field: lie-groups
msc: ["17B10"]
level: undergrad
summary: 실수나 복소수 위의 리 대수에서 복소 유한차원 벡터공간의 선형사상의 리 대수로 가는 준동형을 표현이라 정의하고, 불변 부분공간, 부분표현, 얽힘 사상과 동형, 기약 표현의 기본 성질을 보인 뒤, 𝔰𝔩₂(ℂ) 의 표현을 주는 것이 세 관계식을 만족하는 세 선형사상을 주는 것과 같음을 보인다.
requires: [set, function, function-composition, inverse-function, injective-surjective-bijective, field, complex-field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, trace-over-a-field, eigenvalue-over-a-field, invariant-subspace-over-a-field, representation-of-a-group, irreducible-representation, lie-algebra]
sources:
  - ref: hall-groups-and-representations
    loc: "5장 Basic Representation Theory, 1절 Representations, Definition 5.1, Definition 5.2, p.67, Definition 5.3, p.67–68; 3절 Examples of Representations, 3.1–3.3소절, p.70, H, X, Y, p.72; 4절 The Irreducible Representations of su(2), p.75–76; 10절 Exercises, 연습문제 6, p.96, 연습문제 9, p.97, 연습문제 14, p.98"
    checked: original
    note: "출처 Definition 5.1 은 실수나 복소수 위의 리 대수의 복소 표현을 𝔤𝔩(V) 로의 리 대수 준동형으로 정의한다. 출처는 행렬군의 표현에서 dim(V) ≥ 1 을 요구하고, 이 항목은 영공간도 표현으로 허락하는 대신 기약 표현의 정의에서 영공간을 뺀다. 실벡터공간 위의 표현도 출처에 있으나 이 항목은 다루지 않는다. 불변 부분공간과 기약은 Definition 5.2 의 끝 문장이, 얽힘 사상('morphism (or intertwining map)')과 동형은 Definition 5.3 이 군의 표현에서와 같은 꼴로 둔다. H, X, Y 는 3절(p.72)에, 그 관계식은 4절(p.75)에 있고, 관계식을 만족하는 세 사상이 표현을 준다는 것은 4절(p.76)과 연습문제 6 의 괄호 안 문장이 말한다((7)의 (i)). 반례 '불변인 여공간이 없는 불변 부분공간' 은 연습문제 9(완전히 쪼개지지 않는 ℝ 의 표현을 찾는 문제)와, 반례 '전치로 정한 선형사상' 은 부호를 붙인 전치로 쌍대공간 위의 표현을 만드는 연습문제 14 와 발상이 겹친다. 3.1–3.3소절은 표준 표현, 자명한 표현, 딸림 표현을 들고((2)의 (i), (ii), (iv)) 1차원인 자명한 표현이 기약이라고 적는다((5)의 (ii))."
  - ref: etingof-lie-groups
    loc: "11절 Representations of Lie groups and Lie algebras, 11.1 Representations, Definition 11.1, Example 11.3, p.59, 쌍대 표현의 식, Definition 11.5 와 그 뒤의 예, p.60; 11.4 Representations of sl_2 의 첫 문단, p.63"
    checked: original
    note: "출처 Definition 11.1 은 체 k 위의 리 대수의 표현을 같은 체 위의 벡터공간 V 에서 gl(V) 로의 준동형으로 정의한다. 이 항목은 ℂ 위의 유한차원 벡터공간만 쓰고, 그 대신 ℝ 위의 리 대수의 복소 표현도 정의에 넣었다. Example 11.3 이 모든 값이 0 인 자명한 표현과 딸림 표현이고((2)의 (i), (iv)), Definition 11.5 는 V ≠ 0 을 요구하여 기약을 정의한다. (6)의 기저와 관계식은 11.4 의 첫 문단에서 e = X, h = H, f = Y 로 둔 것이다. Definition 11.5 뒤의 예 ρ(x) = (1 x; 0 1) 은 군 ℂ 의 표현이며, 반례 '불변인 여공간이 없는 불변 부분공간' 은 같은 생각을 리 대수에서 쓴 것이다. 쌍대 표현의 식 ρ_{V*}(x) = −ρ_V(x)* 의 음의 부호가 필요한 까닭을 반례 '전치로 정한 선형사상' 에서 볼 수 있다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 체 $\mathbb{R}$이거나 체 $\mathbb{C}$이고, $L$은 $F$ 위의 [[lie-algebra|리 대수]]이다. $V$와 $W$는 $\mathbb{C}$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이다. $L(V, V)$는 [[lie-algebra|리 대수]]의 (2)의 (ii)의 리 괄호 $[S, T] = S \circ T - T \circ S$로 $\mathbb{C}$ 위의 리 대수이고, $F = \mathbb{R}$이면 $L(V, V)$를 그 항목의 (8)에 의해 $\mathbb{R}$ 위로 본다. 생성은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], $S$-불변 부분공간과 제한한 사상 $S|_W$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간]], 영사상 $o$와 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 정수와 실수를 복소수 자리에 쓰면 [[complex-field|복소수체]]의 (3)의 약속으로 읽는다.

**표현.** $F$ 위의 리 대수 준동형 $\sigma : L \to L(V, V)$를 $L$의 $V$ 위의 **표현**(representation)이라 하고, $V$와 함께 $(V, \sigma)$로도 쓴다. 곧 $\sigma$는 $F$-선형사상이고 모든 $x, y \in L$에서
$$
\begin{aligned}
\sigma([x, y]) &= \sigma(x) \circ \sigma(y) \\
&\quad - \sigma(y) \circ \sigma(x)
\end{aligned}
$$
이다. $\dim_{\mathbb{C}} V$를 이 표현의 **차원**이라 한다. $V = \{0_V\}$도 허락한다. 유한군에서 $GL(V)$로의 군 준동형인 [[representation-of-a-group|군의 표현]]과는 다른 정의이다. $\sigma(x)$는 가역이 아니어도 된다.

**불변 부분공간과 기약 표현.** $(V, \sigma)$가 $L$의 표현이고 $U$가 $V$의 ($\mathbb{C}$ 위의) 부분공간이라 하자. $U$가 **$\sigma$-불변**인 것은 정확히 모든 $x \in L$에서 $U$가 $\sigma(x)$-불변일 때이다. $(V, \sigma)$가 **기약 표현**(irreducible representation)인 것은 정확히 $V \ne \{0_V\}$이고 $V$의 $\sigma$-불변 부분공간이 $\{0_V\}$와 $V$뿐일 때이다. 유한군의 [[irreducible-representation|기약 표현]]과 조건의 모양은 같지만 리 대수의 표현에 대한 정의이다.

**얽힘 사상과 표현의 동형.** $(V, \sigma)$와 $(W, \tau)$가 $L$의 표현이라 하자. $\mathbb{C}$-선형사상 $T : V \to W$가 $(V, \sigma)$에서 $(W, \tau)$로의 **얽힘 사상**(intertwining map)인 것은 정확히 모든 $x \in L$에서 $T \circ \sigma(x) = \tau(x) \circ T$일 때이다. 전단사인 얽힘 사상을 **표현의 동형사상**이라 하고, $(V, \sigma)$에서 $(W, \tau)$로의 표현의 동형사상이 있을 때 두 표현이 **표현으로서 동형**이라 하며 $(V, \sigma) \cong (W, \tau)$로 쓴다.

다음이 성립한다. $(V, \sigma)$와 $(W, \tau)$는 $L$의 표현이다.

1. (생성하는 열로 판정) $x_1, \dots, x_r$($r \ge 0$)이 $F$ 위에서 $L$을 생성하는 열이라 하자.
   - (i) $\sigma' : L \to L(V, V)$가 $F$-선형사상이면, $\sigma'$이 표현인 것은 정확히 $j < k$인 모든 $j, k \in \{1, \dots, r\}$에서 $\sigma'([x_j, x_k]) = [\sigma'(x_j), \sigma'(x_k)]$일 때이다.
   - (ii) $V$의 부분공간 $U$가 $\sigma$-불변인 것은 정확히 모든 $k$에서 $U$가 $\sigma(x_k)$-불변일 때이다.
   - (iii) $\mathbb{C}$-선형사상 $T : V \to W$가 얽힘 사상인 것은 정확히 모든 $k$에서 $T \circ \sigma(x_k) = \tau(x_k) \circ T$일 때이다.
2. (예)
   - (i) (자명한 표현) 모든 $x \in L$에서 값이 영사상 $o$인 함수 $L \to L(V, V)$는 표현이다. 이것을 $V$ 위의 **자명한 표현**(trivial representation)이라 한다.
   - (ii) (표준 표현) $n$이 자연수이고, $L$이 $\mathfrak{gl}_n(\mathbb{C})$의 부분 리 대수이거나($F = \mathbb{C}$) $\mathbb{R}$ 위로 본 $\mathfrak{gl}_n(\mathbb{C})$의 부분 리 대수이면($F = \mathbb{R}$), $A \in L$에서의 값이 $T_A$인 함수는 $L$의 $\mathbb{C}^n$ 위의 표현이다. 이것을 $L$의 **표준 표현**(standard representation)이라 한다.
   - (iii) (준동형과의 합성) $L'$이 $F$ 위의 리 대수이고 $\varphi : L' \to L$이 리 대수 준동형이면 $(V, \sigma \circ \varphi)$는 $L'$의 표현이다. $F = \mathbb{C}$일 때, $L'$이 $\mathbb{R}$ 위의 리 대수이고 $\varphi$가 $L'$에서 $\mathbb{R}$ 위로 본 $L$로의 리 대수 준동형이어도 $(V, \sigma \circ \varphi)$는 $L'$의 표현이다.
   - (iv) (딸림 표현) $F = \mathbb{C}$이고 $L$이 유한차원이면 [[lie-algebra|리 대수]]의 (9)의 $\operatorname{ad}$는 $L$의 $L$ 위의 표현이다. $L$의 부분공간이 $\operatorname{ad}$-불변인 것은 정확히 그것이 리 대수 $L$의 아이디얼일 때이다.
3. (부분표현) $\{0_V\}$와 $V$는 $\sigma$-불변이다. $U$가 $\sigma$-불변이면 $x$에서의 값이 $\sigma(x)|_U$인 함수 $\sigma_U : L \to L(U, U)$는 $L$의 $U$ 위의 표현이다. $(U, \sigma_U)$를 $(V, \sigma)$의 **부분표현**(subrepresentation)이라 한다. $U$의 부분공간이 $\sigma_U$-불변인 것은 정확히 $V$의 부분공간으로서 $\sigma$-불변일 때이다.
4. (얽힘 사상)
   - (i) $T : V \to W$가 얽힘 사상이면 $\operatorname{Ker} T$는 $V$의 $\sigma$-불변 부분공간이고 $\operatorname{Ran} T$는 $W$의 $\tau$-불변 부분공간이다. $T$가 표현의 동형사상이고 $U$가 $V$의 $\sigma$-불변 부분공간이면 $\{Tu : u \in U\}$는 $W$의 $\tau$-불변 부분공간이다.
   - (ii) $i_V$는 $(V, \sigma)$에서 $(V, \sigma)$로의 표현의 동형사상이다. 얽힘 사상의 합성은 얽힘 사상이고, 표현의 동형사상의 역함수는 표현의 동형사상이다.
   - (iii) $(V, \sigma) \cong (W, \tau)$이면 $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W$이다.
5. (기약 표현)
   - (i) $\dim_{\mathbb{C}} V = 1$이면 $(V, \sigma)$는 기약 표현이다.
   - (ii) $V$ 위의 자명한 표현이 기약 표현인 것은 정확히 $\dim_{\mathbb{C}} V = 1$일 때이다.
   - (iii) $(V, \sigma)$가 기약 표현이고 $(V, \sigma) \cong (W, \tau)$이면 $(W, \tau)$도 기약 표현이다.
6. ($\mathfrak{sl}_2(\mathbb{C})$의 기저) $\mathfrak{sl}_2(\mathbb{C})$([[lie-algebra|리 대수]]의 (6))의 세 원소
   $$
   \begin{aligned}
   H &= \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \\
   X &= \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \\
   Y &= \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}
   \end{aligned}
   $$
   로 된 열 $H, X, Y$는 $\mathbb{C}$ 위의 기저이다. 따라서 $\dim_{\mathbb{C}} \mathfrak{sl}_2(\mathbb{C}) = 3$이다. 또
   $$
   \begin{aligned}
   [H, X] &= 2X, \\
   [H, Y] &= -2Y, \\
   [X, Y] &= H
   \end{aligned}
   $$
   이다. $H$, $X$, $Y$는 이 뜻으로만 쓴다.
7. ($\mathfrak{sl}_2(\mathbb{C})$의 표현을 주는 세 사상)
   - (i) $\mathsf{h}, \mathsf{e}, \mathsf{f} \in L(V, V)$가
     $$
     \begin{aligned}
     \mathsf{h} \circ \mathsf{e} - \mathsf{e} \circ \mathsf{h} &= 2\mathsf{e}, \\
     \mathsf{h} \circ \mathsf{f} - \mathsf{f} \circ \mathsf{h} &= -2\mathsf{f}, \\
     \mathsf{e} \circ \mathsf{f} - \mathsf{f} \circ \mathsf{e} &= \mathsf{h}
     \end{aligned}
     $$
     를 만족하면, $\sigma(H) = \mathsf{h}$, $\sigma(X) = \mathsf{e}$, $\sigma(Y) = \mathsf{f}$인 $\mathfrak{sl}_2(\mathbb{C})$의 $V$ 위의 표현 $\sigma$가 정확히 하나 있다. 거꾸로 $\sigma$가 $\mathfrak{sl}_2(\mathbb{C})$의 $V$ 위의 표현이면 $\mathsf{h} = \sigma(H)$, $\mathsf{e} = \sigma(X)$, $\mathsf{f} = \sigma(Y)$는 이 세 등식을 만족한다.
   - (ii) $(V, \sigma)$와 $(W, \tau)$가 $\mathfrak{sl}_2(\mathbb{C})$의 표현이라 하자. $V$의 부분공간이 $\sigma$-불변인 것은 정확히 $\sigma(H)$, $\sigma(X)$, $\sigma(Y)$ 셋 모두에 대하여 불변일 때이다. $\mathbb{C}$-선형사상 $T : V \to W$가 얽힘 사상인 것은 정확히 $x$가 $H$, $X$, $Y$일 때 모두 $T \circ \sigma(x) = \tau(x) \circ T$일 때이다.
:::

:::english
Let $F$ be the field $\mathbb{R}$ or the field $\mathbb{C}$, and let $L$ be a Lie algebra over $F$. Let $V$ and $W$ be finite-dimensional vector spaces over $\mathbb{C}$. $L(V, V)$ is a Lie algebra over $\mathbb{C}$ with the Lie bracket $[S, T] = S \circ T - T \circ S$ of (2)(ii) of the entry on Lie algebras, and if $F = \mathbb{R}$, we view $L(V, V)$ over $\mathbb{R}$ by (8) of that entry. Spans are those of the entry on spans and independence over a field, $S$-invariant subspaces and restrictions $S|_W$ are those of the entry on invariant subspaces over a field, the zero map $o$ and $T_A$ are those of the entry on matrices and linear maps over a field, and isomorphisms are those of the entry on linear maps over a field. Integers and real numbers written in the place of a complex number are read by the convention of (3) of the entry on the field of complex numbers.

**Representations.** A Lie algebra homomorphism $\sigma : L \to L(V, V)$ over $F$ is called a **representation** of $L$ on $V$, also written $(V, \sigma)$ together with $V$. That is, $\sigma$ is $F$-linear and, for all $x, y \in L$,
$$
\begin{aligned}
\sigma([x, y]) &= \sigma(x) \circ \sigma(y) \\
&\quad - \sigma(y) \circ \sigma(x).
\end{aligned}
$$
We call $\dim_{\mathbb{C}} V$ the **dimension** of the representation. $V = \{0_V\}$ is allowed. This is a different definition from that of a representation of a group, which is a group homomorphism from a finite group to $GL(V)$. The map $\sigma(x)$ need not be invertible.

**Invariant subspaces and irreducible representations.** Let $(V, \sigma)$ be a representation of $L$ and let $U$ be a subspace of $V$ (over $\mathbb{C}$). Then $U$ is **$\sigma$-invariant** exactly when $U$ is $\sigma(x)$-invariant for every $x \in L$. And $(V, \sigma)$ is an **irreducible representation** exactly when $V \ne \{0_V\}$ and the only $\sigma$-invariant subspaces of $V$ are $\{0_V\}$ and $V$. The condition has the same shape as for irreducible representations of finite groups, but this is a definition for representations of Lie algebras.

**Intertwining maps and isomorphisms of representations.** Let $(V, \sigma)$ and $(W, \tau)$ be representations of $L$. A $\mathbb{C}$-linear map $T : V \to W$ is an **intertwining map** from $(V, \sigma)$ to $(W, \tau)$ exactly when $T \circ \sigma(x) = \tau(x) \circ T$ for every $x \in L$. A bijective intertwining map is called an **isomorphism of representations**, and when there is an isomorphism of representations from $(V, \sigma)$ to $(W, \tau)$, we say that the two representations are **isomorphic as representations** and write $(V, \sigma) \cong (W, \tau)$.

The following hold. $(V, \sigma)$ and $(W, \tau)$ are representations of $L$.

1. (Criteria on a spanning sequence) Let $x_1, \dots, x_r$ ($r \ge 0$) be a sequence spanning $L$ over $F$.
   - (i) If $\sigma' : L \to L(V, V)$ is $F$-linear, then $\sigma'$ is a representation exactly when $\sigma'([x_j, x_k]) = [\sigma'(x_j), \sigma'(x_k)]$ for all $j, k \in \{1, \dots, r\}$ with $j < k$.
   - (ii) A subspace $U$ of $V$ is $\sigma$-invariant exactly when $U$ is $\sigma(x_k)$-invariant for every $k$.
   - (iii) A $\mathbb{C}$-linear map $T : V \to W$ is an intertwining map exactly when $T \circ \sigma(x_k) = \tau(x_k) \circ T$ for every $k$.
2. (Examples)
   - (i) (Trivial representation) The function $L \to L(V, V)$ whose value at every $x \in L$ is the zero map $o$ is a representation. It is called the **trivial representation** on $V$.
   - (ii) (Standard representation) Let $n$ be a natural number, and let $L$ be a Lie subalgebra of $\mathfrak{gl}_n(\mathbb{C})$ (with $F = \mathbb{C}$) or a Lie subalgebra of $\mathfrak{gl}_n(\mathbb{C})$ viewed over $\mathbb{R}$ (with $F = \mathbb{R}$). The function whose value at $A \in L$ is $T_A$ is a representation of $L$ on $\mathbb{C}^n$. It is called the **standard representation** of $L$.
   - (iii) (Composition with a homomorphism) If $L'$ is a Lie algebra over $F$ and $\varphi : L' \to L$ is a Lie algebra homomorphism, then $(V, \sigma \circ \varphi)$ is a representation of $L'$. When $F = \mathbb{C}$, $(V, \sigma \circ \varphi)$ is also a representation of $L'$ if $L'$ is a Lie algebra over $\mathbb{R}$ and $\varphi$ is a Lie algebra homomorphism from $L'$ to $L$ viewed over $\mathbb{R}$.
   - (iv) (Adjoint representation) If $F = \mathbb{C}$ and $L$ is finite-dimensional, the map $\operatorname{ad}$ of (9) of the entry on Lie algebras is a representation of $L$ on $L$. A subspace of $L$ is $\operatorname{ad}$-invariant exactly when it is an ideal of the Lie algebra $L$.
3. (Subrepresentations) $\{0_V\}$ and $V$ are $\sigma$-invariant. If $U$ is $\sigma$-invariant, the function $\sigma_U : L \to L(U, U)$ whose value at $x$ is $\sigma(x)|_U$ is a representation of $L$ on $U$. We call $(U, \sigma_U)$ a **subrepresentation** of $(V, \sigma)$. A subspace of $U$ is $\sigma_U$-invariant exactly when it is $\sigma$-invariant as a subspace of $V$.
4. (Intertwining maps)
   - (i) If $T : V \to W$ is an intertwining map, then $\operatorname{Ker} T$ is a $\sigma$-invariant subspace of $V$ and $\operatorname{Ran} T$ is a $\tau$-invariant subspace of $W$. If $T$ is an isomorphism of representations and $U$ is a $\sigma$-invariant subspace of $V$, then $\{Tu : u \in U\}$ is a $\tau$-invariant subspace of $W$.
   - (ii) $i_V$ is an isomorphism of representations from $(V, \sigma)$ to $(V, \sigma)$. A composition of intertwining maps is an intertwining map, and the inverse function of an isomorphism of representations is an isomorphism of representations.
   - (iii) If $(V, \sigma) \cong (W, \tau)$, then $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W$.
5. (Irreducible representations)
   - (i) If $\dim_{\mathbb{C}} V = 1$, then $(V, \sigma)$ is an irreducible representation.
   - (ii) The trivial representation on $V$ is an irreducible representation exactly when $\dim_{\mathbb{C}} V = 1$.
   - (iii) If $(V, \sigma)$ is an irreducible representation and $(V, \sigma) \cong (W, \tau)$, then $(W, \tau)$ is also an irreducible representation.
6. (A basis of $\mathfrak{sl}_2(\mathbb{C})$) The sequence $H, X, Y$ of the three elements
   $$
   \begin{aligned}
   H &= \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \\
   X &= \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \\
   Y &= \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}
   \end{aligned}
   $$
   of $\mathfrak{sl}_2(\mathbb{C})$ (see (6) of the entry on Lie algebras) is a basis over $\mathbb{C}$. Hence $\dim_{\mathbb{C}} \mathfrak{sl}_2(\mathbb{C}) = 3$. Moreover,
   $$
   \begin{aligned}
   [H, X] &= 2X, \\
   [H, Y] &= -2Y, \\
   [X, Y] &= H.
   \end{aligned}
   $$
   $H$, $X$, $Y$ are used only in this sense.
7. (Three maps that give a representation of $\mathfrak{sl}_2(\mathbb{C})$)
   - (i) If $\mathsf{h}, \mathsf{e}, \mathsf{f} \in L(V, V)$ satisfy
     $$
     \begin{aligned}
     \mathsf{h} \circ \mathsf{e} - \mathsf{e} \circ \mathsf{h} &= 2\mathsf{e}, \\
     \mathsf{h} \circ \mathsf{f} - \mathsf{f} \circ \mathsf{h} &= -2\mathsf{f}, \\
     \mathsf{e} \circ \mathsf{f} - \mathsf{f} \circ \mathsf{e} &= \mathsf{h},
     \end{aligned}
     $$
     then there is exactly one representation $\sigma$ of $\mathfrak{sl}_2(\mathbb{C})$ on $V$ with $\sigma(H) = \mathsf{h}$, $\sigma(X) = \mathsf{e}$, $\sigma(Y) = \mathsf{f}$. Conversely, if $\sigma$ is a representation of $\mathfrak{sl}_2(\mathbb{C})$ on $V$, then $\mathsf{h} = \sigma(H)$, $\mathsf{e} = \sigma(X)$, $\mathsf{f} = \sigma(Y)$ satisfy these three equations.
   - (ii) Let $(V, \sigma)$ and $(W, \tau)$ be representations of $\mathfrak{sl}_2(\mathbb{C})$. A subspace of $V$ is $\sigma$-invariant exactly when it is invariant under all three of $\sigma(H)$, $\sigma(X)$, $\sigma(Y)$. A $\mathbb{C}$-linear map $T : V \to W$ is an intertwining map exactly when $T \circ \sigma(x) = \tau(x) \circ T$ for each of $x = H$, $X$, $Y$.
:::

## 직관

리 대수의 표현은 추상적인 리 대수의 원소마다 한 공간 위의 선형사상을 하나씩 맡기되, 괄호가 "두 순서로 합성한 것의 차"로 옮겨지게 하는 것입니다. 원소를 구체적인 행렬로 바꾸어 보면 고윳값 같은 선형대수의 도구를 쓸 수 있습니다.

연극의 배역에 비유할 수 있습니다. 대본(리 대수)에는 인물 사이의 관계(괄호)만 적혀 있고, 극단마다 배우(선형사상)를 세워 그 관계를 실제로 보여 줍니다. 무대의 크기(차원)와 배우는 극단마다 달라도 관계는 대본대로여야 합니다. 비유가 맞지 않는 곳도 있습니다. 표현은 서로 다른 원소에 같은 사상을 맡겨도 됩니다. 자명한 표현은 모든 원소에 영사상을 맡깁니다.

자명한 표현의 값이 항등사상이 아니라 영사상인 까닭은 표현이 선형이기 때문입니다. 군의 표현에서는 곱을 합성으로 옮기므로 모든 원소를 항등사상으로 보내는 것이 자명한 표현이고, 리 대수의 표현에서는 합을 합으로, 괄호를 괄호로 옮기므로 모든 원소를 $0$으로 보내는 것이 자명한 표현입니다.

$\mathfrak{sl}_2(\mathbb{C})$에서는 표현 하나를 주는 일이 관계식 세 개를 만족하는 사상 세 개를 주는 일로 줄어듭니다((7)). 불변인지, 얽힘 사상인지도 이 셋만 보면 됩니다.

## 성질의 증명

:::proof
**쓰는 사실.** [[lie-algebra|리 대수]]의 진술은 "리 대수 항목"의 번호로 인용한다. $F = \mathbb{R}$이면 $L$의 스칼라는 실수이고, 실수 $c$와 $S \in L(V, V)$의 스칼라배는 $\iota(c)S$이다(리 대수 항목의 (8)의 (i)). 그래서 $\sigma$의 값들의 $F$-일차결합은 언제나 $\mathbb{C}$-일차결합이다.

**1의 증명.** (i) 리 대수 항목의 (7)의 (iii)이다. (ii) 불변이면 조건은 그 특별한 경우이다. 거꾸로 $x = \sum_{k} \alpha_k x_k \in L$이면 $\sigma(x)$는 $\sigma(x_1), \dots, \sigma(x_r)$의 일차결합이므로 $u \in U$에서 $\sigma(x)u$는 $\sigma(x_k)u \in U$들의 일차결합이고 $U$에 속한다. ($r = 0$이면 $L = \{0_L\}$이고 $\sigma(0_L) = o$이다.) (iii) $T$가 $\mathbb{C}$-선형이므로 $T \circ \sigma(x)$와 $\tau(x) \circ T$는 둘 다 $x$에 대하여 $F$-선형이다. 두 선형사상이 생성하는 열의 항에서 같으면 모든 $x$에서 같다.

**2의 증명.** (i) 영사상만을 값으로 갖는 함수는 선형이고, $o \circ o - o \circ o = o$이다. (ii) $A$에서의 값이 $T_A$인 함수 $\mathfrak{gl}_n(\mathbb{C}) \to L(\mathbb{C}^n, \mathbb{C}^n)$은 $\mathbb{C}$ 위의 리 대수 준동형이고(리 대수 항목의 (2)의 (iii)) $\mathbb{R}$ 위로 보아도 준동형이다(그 항목의 (8)의 (ii)). 부분 리 대수의 연산은 제한한 연산이므로 부분 리 대수로 제한한 함수도 준동형이다. (iii) 준동형의 합성이다(그 항목의 (7)의 (i)). 둘째 문장에서는 $\sigma$를 $\mathbb{R}$ 위로 본 것 사이의 준동형으로 본다(그 항목의 (8)의 (ii)). (iv) 그 항목의 (9)의 (ii)와 아이디얼의 정의이다. $\operatorname{ad}$-불변은 "모든 $x \in L$과 $y \in U$에서 $[x, y] \in U$"이다.

**3의 증명.** 첫 문장은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간]]의 (1)의 (i)이다. $U$는 유한차원이다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)). $\sigma(x)|_U \in L(U, U)$이고(체 위의 불변 부분공간의 (3)의 (i)) $u \in U$에서의 값은 $\sigma(x)u$이므로, $\sigma$의 선형성과 괄호의 등식을 $u \in U$에서 읽으면 $\sigma_U$의 것이 된다. 마지막 문장은 체 위의 불변 부분공간의 (3)의 (v)를 모든 $\sigma(x)$에 쓴 것이다.

**4의 증명.** (i) 핵과 상은 부분공간이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)). $Tv = 0_W$이면 $T(\sigma(x)v) = \tau(x)(Tv) = 0_W$이다. $u \in V$이면 $\tau(x)(Tu) = T(\sigma(x)u)$이므로 $\operatorname{Ran} T$는 불변이고, $u \in U$이면 $\sigma(x)u \in U$이므로 $\{Tu : u \in U\}$도 불변이다. 이 집합이 부분공간인 것은 $T$를 $U$로 제한한 선형사상의 상이기 때문이다. (ii) 첫 문장은 분명하다. $T$, $S$가 얽힘 사상이면 $S \circ T \circ \sigma(x) = S \circ \tau(x) \circ T$이고, 이것은 $S$의 도착 표현의 값과 $S \circ T$의 합성이다. $T$가 동형사상이면 $T \circ \sigma(x) = \tau(x) \circ T$의 양쪽에 왼쪽과 오른쪽에서 $T^{-1}$을 합성하여 $\sigma(x) \circ T^{-1} = T^{-1} \circ \tau(x)$를 얻는다. $T^{-1}$은 선형이다(같은 항목의 (4)). (iii) 같은 항목의 (4)이다.

**5의 증명.** (i) $\dim_{\mathbb{C}} V = 1$이면 $V \ne \{0_V\}$이고([[dimension-over-a-field|체 위의 차원]]의 (6)), 부분공간의 차원은 $0$이거나 $1$이므로 부분공간은 $\{0_V\}$와 $V$뿐이다(기저로 늘리기와 줄이기의 (5)). (ii) $1$차원이면 (i)이다. $\dim_{\mathbb{C}} V = 0$이면 $V = \{0_V\}$이므로 기약 표현이 아니다. $\dim_{\mathbb{C}} V \ge 2$이면 $v \ne 0_V$인 $v$를 잡아 $U = \operatorname{span}_{\mathbb{C}}(v)$로 두자. $U$는 $1$차원이므로 $\{0_V\}$도 $V$도 아니고, 모든 $\sigma(x) = o$에 대하여 불변이므로 기약 표현이 아니다. (iii) $T : V \to W$가 표현의 동형사상이라 하자. (4)의 (iii)에 의해 $W \ne \{0_W\}$이다. $U'$이 $W$의 $\tau$-불변 부분공간이면 (4)를 $T^{-1}$에 써서 $U = \{T^{-1}w : w \in U'\}$은 $\sigma$-불변이고, $U$는 $\{0_V\}$이거나 $V$이다. $U' = \{Tu : u \in U\}$이므로 $U'$은 $\{0_W\}$이거나 $W$이다.

**6의 증명.** 세 행렬의 대각합은 $0$이다. $a, b, c \in \mathbb{C}$에서
$$
aH + bX + cY = \begin{pmatrix} a & b \\ c & -a \end{pmatrix}
$$
이다. $A \in \mathfrak{sl}_2(\mathbb{C})$이면 $a_{2,2} = -a_{1,1}$이므로 $A = aH + bX + cY$인 $a$, $b$, $c$가 정확히 하나 있다. 그것은 $a = a_{1,1}$, $b = a_{1,2}$, $c = a_{2,1}$이다. [[basis-over-a-field|체 위의 기저와 좌표]]의 (1)에 의해 $H, X, Y$는 기저이다. 곱을 계산하면 $HX = X$, $XH = -X$, $HY = -Y$, $YH = Y$이고, $XY$는 $(1, 1)$ 성분만, $YX$는 $(2, 2)$ 성분만 $1$이고 나머지가 $0$인 행렬이다. 빼면 세 등식이 나온다.

**7의 증명.** (i) $A \in \mathfrak{sl}_2(\mathbb{C})$의 기저 $H, X, Y$에 관한 좌표를 $a$, $b$, $c$라 하고 $\sigma(A) = a\mathsf{h} + b\mathsf{e} + c\mathsf{f}$로 두자. 좌표는 합과 스칼라배를 지키므로(체 위의 기저와 좌표의 (3)) $\sigma$는 선형이고, $\sigma(H) = \mathsf{h}$, $\sigma(X) = \mathsf{e}$, $\sigma(Y) = \mathsf{f}$이다. (1)의 (i)을 열 $H, X, Y$에 쓰면 확인할 것은 $\sigma([H, X]) = [\mathsf{h}, \mathsf{e}]$, $\sigma([H, Y]) = [\mathsf{h}, \mathsf{f}]$, $\sigma([X, Y]) = [\mathsf{e}, \mathsf{f}]$이다. (6)에 의해 왼쪽은 차례로 $2\mathsf{e}$, $-2\mathsf{f}$, $\mathsf{h}$이므로 이것은 가정한 세 등식이다. 선형사상은 기저에서의 값으로 정해지므로 하나뿐이다. 거꾸로 $\sigma$가 표현이면 (6)의 세 등식에 $\sigma$를 쓰면 된다. (ii) (1)의 (ii), (iii)을 열 $H, X, Y$에 쓴 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[특수선형 리 대수의 2차원 표준 표현]
$\mathfrak{sl}_2(\mathbb{C})$의 $\mathbb{C}^2$ 위의 표준 표현 $\sigma(A) = T_A$는 기약 표현입니다. $U$가 $\{0\}$도 $\mathbb{C}^2$도 아닌 $\sigma$-불변 부분공간이라 하면 $U$는 $1$차원이고, $U = \operatorname{span}_{\mathbb{C}}(u)$인 $u \ne 0$은 $T_H$의 고유벡터이다([[invariant-subspace-over-a-field|체 위의 불변 부분공간]]의 (1)의 (iv)). $Hu = (u_1, -u_2)$가 $u$의 배수이면 $u_1 = 0$이거나 $u_2 = 0$입니다. $u_2 = 0$이면 $Yu = (0, u_1)$이고, $u_1 = 0$이면 $Xu = (u_2, 0)$인데, 둘 다 $0$이 아니고 $u$의 배수도 아니어서 불변이라는 것과 어긋납니다.
:::

:::example[특수선형 리 대수의 1차원 표현]
$\dim_{\mathbb{C}} V = 1$이면 $V$ 위의 선형사상은 모두 스칼라를 곱하는 사상이므로 서로 교환합니다. $(V, \sigma)$가 $\mathfrak{sl}_2(\mathbb{C})$의 표현이면 (7)의 세 등식의 왼쪽이 모두 $o$이고, 따라서 $\sigma(X) = o$, $\sigma(Y) = o$, $\sigma(H) = o$입니다. 곧 $\mathfrak{sl}_2(\mathbb{C})$의 $1$차원 표현은 자명한 표현뿐입니다. 다른 리 대수에서는 자명하지 않은 $1$차원 표현이 있을 수 있습니다. 괄호가 $0$인 $L = \mathbb{C}$에서는 복소수 $c$마다 $\sigma(x) = (cx)\,i_{\mathbb{C}}$가 $\mathbb{C}$ 위의 $1$차원 표현입니다.
:::

:::counterexample[불변인 여공간이 없는 불변 부분공간]
$L = \mathbb{C}$를 괄호가 $0$인 리 대수로 보고 $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이라 합시다. $\sigma(x) = xT_N$은 $L$의 $\mathbb{C}^2$ 위의 표현입니다. $L$은 $1$ 하나로 생성되므로 (1)의 (ii)에 의해 $\sigma$-불변은 $T_N$-불변과 같습니다. $U = \operatorname{span}_{\mathbb{C}}(e_1)$은 $Ne_1 = 0$이므로 불변입니다. $u \ne 0$이 $T_N$의 고유벡터이면 $Nu = (u_2, 0) = \lambda u$에서 $\lambda u_2 = 0$이고 $u_2 = \lambda u_1$입니다. $u_2 \ne 0$이면 $\lambda = 0$이고 $u_2 = 0$이 되어 모순이므로 $u_2 = 0$입니다. 그래서 $1$차원 불변 부분공간은 $U$ 하나뿐이고, $U \cap U' = \{0\}$이고 $U + U' = \mathbb{C}^2$인 불변 부분공간 $U'$은 없습니다.
:::

:::counterexample[전치로 정한 선형사상]
$A \in \mathfrak{sl}_2(\mathbb{C})$에서의 값이 $T_{A^T}$인 함수 $\sigma'$은 선형이지만 표현이 아닙니다. $X^T = Y$, $Y^T = X$, $H^T = H$이므로 $\sigma'([X, Y]) = T_H$이지만 $[\sigma'(X), \sigma'(Y)] = [T_Y, T_X] = -T_H$입니다. 부호를 바꾼 $\sigma(A) = -T_{A^T}$는 표현입니다. $(AB)^T = B^T A^T$이므로 $-[A, B]^T = A^T B^T - B^T A^T = [-A^T, -B^T]$입니다.
:::

## 확인 질문

:::check[$\sigma$가 표현이고 $V \ne \{0_V\}$일 때, 모든 $x \in L$에서 $\sigma(x) = i_V$일 수 있는가?]
없습니다. $\sigma$는 선형이므로 $\sigma(0_L) = o$이고, $V \ne \{0_V\}$이면 $o \ne i_V$입니다.
:::

:::check[행렬의 곱으로 $XX = O$이다. $\mathfrak{sl}_2(\mathbb{C})$의 모든 표현에서 $\sigma(X) \circ \sigma(X) = o$인가?]
아닙니다. 표현은 괄호를 지킬 뿐 행렬의 곱을 지키지 않습니다. 딸림 표현에서 $\operatorname{ad}(X)Y = H$이고 $\operatorname{ad}(X)H = [X, H] = -2X$이므로 $\operatorname{ad}(X)(\operatorname{ad}(X)Y) = -2X \ne O$입니다.
:::
