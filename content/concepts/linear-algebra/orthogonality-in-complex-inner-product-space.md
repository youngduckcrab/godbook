---
title: 복소 내적공간의 직교와 직교하는 열
title_en: Orthogonality and Orthogonal Sequences in a Complex Inner Product Space
aliases: [복소 내적공간의 직교, 직교하는 열, 정규직교 열, 복소 피타고라스 정리, orthogonal vectors in a complex inner product space, orthonormal sequence, orthonormal system]
kind: definition
field: linear-algebra
msc: ["15A63"]
level: undergrad
summary: 복소 내적공간의 두 벡터 x, y 가 직교한다는 것은 ⟨x, y⟩ = 0 이라는 것이다. 직교는 대칭이고, 생성하는 열의 항과 직교하면 그 생성과 직교한다. 직교하면 피타고라스 식이 성립하지만, 실수의 경우와 달리 그 역은 거짓이다. 피타고라스 식은 정확히 ⟨x, y⟩ 의 실수부가 0 일 때 성립하고, 직교는 x + y 와 x + iy 의 두 피타고라스 식과 같다. 직교하는 열에서는 계수를 ⟨x, vₖ⟩ 로 꺼내고, 영벡터가 없으면 일차독립이며, 일차결합의 노름의 제곱은 계수의 절댓값의 제곱에 노름의 제곱을 곱한 것의 합이다.
requires: [subset, function, finite-product-in-a-group, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, real-function-space, ring, ring-basic-properties, field, ring-homomorphism, finite-sums-in-a-ring, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, vector-space-over-a-field, span-and-independence-over-a-field, matrix-over-a-ring, standard-inner-product, orthogonal-vectors, orthonormal-list, complex-inner-product-space, standard-complex-inner-product, norm-in-complex-inner-product-space]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 2절 Orthogonality. Orthogonal and orthonormal bases 의 Definition 2.1, 피타고라스 항등식, Definition 2.2, p.125; Lemma 2.3, Definition 2.4, Lemma 2.5, Corollary 2.6, p.126; Remark, 2.1절의 식 (2.1), p.127; 1절 연습문제 1.4, p.124; 3.2절 끝의 Remark, p.133; 8절 8.1.2 Decomplexification of an inner product 의 식 (8.1), p.154
    checked: original
    note: "출처는 직교(Definition 2.1)와 피타고라스 항등식 ‖u + v‖² = ‖u‖² + ‖v‖²(u ⊥ v 일 때, 증명에서 (u, v) = (v, u) = 0 을 쓴다)을 실내적공간과 복소 내적공간을 함께 다루며 적는다. (5)의 (ii)는 출처 1절 연습문제 1.4(p.124)의 ‖x ± y‖² = ‖x‖² + ‖y‖² ± 2 Re(x, y) 에서 바로 나오는 꼴이다. 출처 8.1.2절(p.154)의 (8.1) (x, y)_ℝ = Re(x, y)_ℂ 은 복소 내적의 실수부가 실내적이 된다는 것으로, (5)의 (ii)가 말하는 실수부와 같은 대상을 다룬다. (4)는 출처 Lemma 2.3, 직교하는 열과 정규직교 열의 정의는 출처 Definition 2.4(출처는 system 이라 부르고, 정규직교의 조건을 ‖v_k‖ = 1 로 적는다)이다. (9)는 출처 Lemma 2.5(Generalized Pythagorean identity, ‖Σ α_k v_k‖² = Σ |α_k|²‖v_k‖²)이고, 출처의 증명도 이중합에서 j = k 인 항만 남긴다. (8)은 출처 Corollary 2.6 이다. 출처는 Corollary 2.6 을 Lemma 2.5 로 증명하고, 이 항목은 (7)의 계수 꺼내기로 증명했다. (7)의 계산은 출처 2.1절(p.127)의 좌표 공식 (2.1) 의 계산과 같다. 출처 p.127 의 Remark 는 영벡터가 든 직교계를 보통 생각하지 않는다고 적는다. 이 항목은 영벡터를 허락하고, 필요한 곳에서 '모든 항이 영벡터가 아닌'을 가정으로 적었다. (10)의 정규화는 출처 3.2절 끝의 Remark(p.133)가 그람–슈미트로 얻은 벡터를 노름으로 나누어 정규직교계를 만든다고 적는 것과 같은 일이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(피타고라스 역의 복소 반례, 출처 오식 주장 대조). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[complex-inner-product-space|복소 내적공간]]이라 하고, 그 항목의 읽는 약속을 따른다. 영벡터 $0_V$, 벡터의 열과 스칼라의 열, 합의 기호 $\sum$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 것이고, 부분공간, 생성 $\operatorname{span}_{\mathbb{C}}$, 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]에서 $F = \mathbb{C}$로 둔 것이다. 노름 $\lVert x \rVert$와 단위벡터는 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 것이고, 두 열을 이어 붙인 열은 [[finite-product-in-a-group|군의 유한 곱]]의 (3)에서 덧셈군 $(V, +)$의 원소의 열에 대해 정한 것이다.

**직교.** $x, y \in V$가 **직교한다**(orthogonal)는 것은 정확히 $\langle x, y \rangle = 0$일 때이고, 이것을 $x \perp y$로 쓴다. $S$가 $V$의 [[subset|부분집합]]일 때 $x$가 $S$와 **직교한다**는 것은 정확히 $S$의 모든 원소 $s$에서 $x \perp s$일 때이고, 이것을 $x \perp S$로 쓴다. $S$와 $T$가 $V$의 부분집합일 때 $S$와 $T$가 **직교한다**는 것은 정확히 모든 $s \in S$와 모든 $t \in T$에서 $s \perp t$일 때이다. 기호 $\perp$는 [[orthogonal-vectors|직교]]의 실내적공간의 직교와 같은 글자이지만, 두 원소가 복소 내적공간의 원소이면 이 항목의 뜻이다.

**직교하는 열.** $r \ge 0$이 정수이고 $v_1, \dots, v_r$이 $V$의 길이 $r$인 벡터의 열이라 하자. 이 열이 **직교하는 열**(orthogonal sequence)인 것은 정확히 $i \ne j$인 모든 $i, j \in \{1, \dots, r\}$에서 $v_i \perp v_j$일 때이다. 직교하는 열이 **정규직교 열**(orthonormal sequence)인 것은 정확히 모든 $k \in \{1, \dots, r\}$에서 $v_k$가 단위벡터일 때이다. 곧 $v_1, \dots, v_r$이 정규직교 열인 것은 정확히 모든 $i, j \in \{1, \dots, r\}$에서 $\langle v_i, v_j \rangle$가 $i = j$일 때 $1$이고 $i \ne j$일 때 $0$일 때이다. 빈 열($r = 0$)은 정규직교 열이고, 길이 $1$인 열은 언제나 직교하는 열이다.

다음이 성립한다. 아래에서 $x$, $x'$, $y$는 $V$의 임의의 원소, $\alpha$, $\beta$는 임의의 복소수, $S$, $T$는 $V$의 임의의 부분집합이고, $v_1, \dots, v_r$은 위의 열, $\alpha_1, \dots, \alpha_r$은 길이 $r$인 스칼라의 열이다.

1. (대칭) $x \perp y$인 것은 정확히 $y \perp x$일 때이다. $S$와 $T$가 직교하는 것은 정확히 $T$와 $S$가 직교할 때이다. 특히 $x \perp S$이면 모든 $s \in S$에서 $\langle s, x \rangle = 0$이다.
2. (영벡터와 자기 자신) $0_V \perp x$이고 $x \perp 0_V$이며 $0_V \perp S$이다. $x \perp x$인 것은 정확히 $x = 0_V$일 때이다. $x \perp V$인 것은 정확히 $x = 0_V$일 때이다. $S$가 공집합이면 모든 $x$에서 $x \perp S$이다.
3. (일차결합) $x \perp S$이고 $x' \perp S$이면 $\alpha x + \beta x' \perp S$이다. 따라서 $S$와 직교하는 $V$의 원소 전체의 집합은 $V$의 부분공간이다. 또 $x \perp y$이면 $\alpha x \perp \beta y$이다.
4. (열의 생성) $u_1, \dots, u_m$이 $V$의 길이 $m \ge 0$인 벡터의 열이면, $x \perp \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_m)$인 것은 정확히 모든 $k \in \{1, \dots, m\}$에서 $x \perp u_k$일 때이다. $m = 0$이면 생성은 $\{0_V\}$이고 모든 $x$가 그것과 직교한다.
5. (피타고라스 식과 그 역) 아래의 등식은 실수 사이의 등식이다.
   - (i) $x \perp y$이면 $\lVert x + y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$이고 $\lVert x - y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$이다.
   - (ii) $\lVert x + y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$인 것은 정확히 $\operatorname{Re} \langle x, y \rangle = 0$일 때이고, 또 정확히 $\lVert x - y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$일 때이다.
   - (iii) $x \perp y$인 것은 정확히 $\lVert x + y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$이고 $\lVert x + iy \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$일 때이다.
   - (iv) (역은 거짓이다) [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (4)의 복소 내적공간 $\mathbb{C}$에서 $x = 1$, $y = i$이면 $\lVert x + y \rVert^2 = 2 = \lVert x \rVert^2 + \lVert y \rVert^2$이지만 $\langle x, y \rangle = -i \ne 0$이다. 따라서 [[orthogonal-vectors|직교]]의 (5)의 첫 문장에서 실내적공간을 복소 내적공간으로 바꾼 문장은 거짓이다.
6. (부분공간 안의 직교) $W$가 $V$의 부분공간이고 $W$를 [[complex-inner-product-space|복소 내적공간]]의 (5)의 내적으로 복소 내적공간으로 보자. $x, y \in W$이면 $W$에서 $x \perp y$인 것은 정확히 $V$에서 $x \perp y$일 때이다. $x \in W$이고 $S \subseteq W$이면 $W$에서 $x \perp S$인 것은 정확히 $V$에서 $x \perp S$일 때이다.
7. (계수 꺼내기) $v_1, \dots, v_r$이 직교하는 열이고 $x = \sum_{k=1}^{r} \alpha_k v_k$이면, 모든 $k \in \{1, \dots, r\}$에서
   $$
   \begin{aligned}
   \langle x, v_k \rangle &= \alpha_k \lVert v_k \rVert^2, \\
   \langle v_k, x \rangle &= \overline{\alpha_k}\, \lVert v_k \rVert^2
   \end{aligned}
   $$
   이다($\lVert v_k \rVert^2$은 $\iota(\lVert v_k \rVert^2)$이다). 따라서 $v_k \ne 0_V$이면 $\alpha_k = \langle x, v_k \rangle \lVert v_k \rVert^{-2}$, 곧 $\alpha_k = \langle x, v_k \rangle\, \iota\bigl((\lVert v_k \rVert^2)^{-1}\bigr)$이고, $v_1, \dots, v_r$이 정규직교 열이면 모든 $k$에서 $\alpha_k = \langle x, v_k \rangle$이다.
8. (일차독립) 모든 항이 영벡터가 아닌 직교하는 열은 $\mathbb{C}$ 위에서 일차독립이다. 정규직교 열은 일차독립이다.
9. (일반 피타고라스 식) $v_1, \dots, v_r$이 직교하는 열이면
   $$
   \Bigl\lVert \sum_{k=1}^{r} \alpha_k v_k \Bigr\rVert^2 = \sum_{k=1}^{r} |\alpha_k|^2 \lVert v_k \rVert^2
   $$
   이다. 오른쪽은 환 $\mathbb{R}$에서의 합이고 $|\alpha_k|$는 [[modulus-of-complex-number|복소수의 절댓값]]이다. 정규직교 열이면 이 값은 $\sum_{k=1}^{r} |\alpha_k|^2$이다. 특히 모든 $k$에서 $\alpha_k = 1$이면 $\lVert \sum_{k=1}^{r} v_k \rVert^2 = \sum_{k=1}^{r} \lVert v_k \rVert^2$이다.
10. (배수와 정규화) $v_1, \dots, v_r$이 직교하는 열이고 $c_1, \dots, c_r$이 길이 $r$인 스칼라의 열이면, $k$번째 항이 $c_k v_k$인 열도 직교하는 열이다. $v$가 정규직교 열이고 모든 $k$에서 $|c_k| = 1$이면 그 열은 정규직교 열이다. $v$가 모든 항이 영벡터가 아닌 직교하는 열이면, $k$번째 항이 $u_k = \lVert v_k \rVert^{-1} v_k$인 열 $u_1, \dots, u_r$은 정규직교 열이고 $\operatorname{span}_{\mathbb{C}}(u_1, \dots, u_r) = \operatorname{span}_{\mathbb{C}}(v_1, \dots, v_r)$이다. 이 열을 $v$를 **정규화한 열**이라 한다.
11. (이어 붙이기) $w_1, \dots, w_s$가 $V$의 길이 $s \ge 0$인 벡터의 열이라 하자. $v$와 $w$를 이어 붙인 열 $v_1, \dots, v_r, w_1, \dots, w_s$가 직교하는 열인 것은 정확히 $v$와 $w$가 각각 직교하는 열이고 모든 $i \in \{1, \dots, r\}$와 $j \in \{1, \dots, s\}$에서 $v_i \perp w_j$일 때이다. 이어 붙인 열이 정규직교 열인 것은 정확히 두 열이 각각 정규직교 열이고 모든 $i$, $j$에서 $v_i \perp w_j$일 때이다. 또 $0 \le q \le r$인 정수 $q$에 대하여, 직교하는 열(정규직교 열)의 처음 $q$개는 직교하는 열(정규직교 열)이다.
12. (부분공간 안의 열) $W$가 $V$의 부분공간이고 (6)처럼 복소 내적공간으로 보자. $v_1, \dots, v_r$의 모든 항이 $W$에 속하면, 이 열이 $W$에서 직교하는 열(정규직교 열)인 것은 정확히 $V$에서 직교하는 열(정규직교 열)일 때이다.
13. (실수의 경우) $n$이 자연수이고 $\mathbb{R}^n$에 [[standard-inner-product|ℝⁿ 의 표준내적]]을, $\mathbb{C}^n$에 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]을 준다. $x \in \mathbb{R}^n$의 $\iota(x)$는 [[matrix-over-a-ring|환 위의 행렬]]의 (6), (8)의 복소수로 옮긴 열이다. $x, y \in \mathbb{R}^n$이면, $\iota(x) \perp \iota(y)$인 것은 정확히 [[orthogonal-vectors|직교]]의 뜻에서 $x \perp y$일 때이다. $\mathbb{R}^n$의 벡터의 열 $x_1, \dots, x_r$이 [[orthonormal-list|직교하는 열과 정규직교 열]]의 뜻에서 직교하는 열(정규직교 열)인 것은 정확히 $k$번째 항이 $\iota(x_k)$인 $\mathbb{C}^n$의 열이 이 항목의 뜻에서 직교하는 열(정규직교 열)일 때이다.
:::

:::english
Let $V$ be a complex inner product space, and follow the reading convention of that entry. The zero vector $0_V$, sequences of vectors and of scalars, and the summation sign $\sum$ are those of vector spaces over a field; subspaces, the span $\operatorname{span}_{\mathbb{C}}$ and linear independence are those of span and independence over a field with $F = \mathbb{C}$. The norm $\lVert x \rVert$ and unit vectors are those of the norm in a complex inner product space, and the concatenation of two sequences is the one defined in (3) of finite products in a group for sequences of elements of the additive group $(V, +)$.

**Orthogonality.** Vectors $x, y \in V$ are **orthogonal** exactly when $\langle x, y \rangle = 0$, and we write $x \perp y$. For a subset $S$ of $V$, $x$ is **orthogonal** to $S$ exactly when $x \perp s$ for every element $s$ of $S$, and we write $x \perp S$. For subsets $S$ and $T$ of $V$, $S$ and $T$ are **orthogonal** exactly when $s \perp t$ for all $s \in S$ and all $t \in T$. The symbol $\perp$ is the same glyph as orthogonality in a real inner product space, but when the two elements belong to a complex inner product space it has the meaning of this entry.

**Orthogonal sequences.** Let $r \ge 0$ be an integer and let $v_1, \dots, v_r$ be a sequence of vectors of $V$ of length $r$. It is an **orthogonal sequence** exactly when $v_i \perp v_j$ for all $i, j \in \{1, \dots, r\}$ with $i \ne j$. An orthogonal sequence is an **orthonormal sequence** exactly when $v_k$ is a unit vector for every $k \in \{1, \dots, r\}$. Thus $v_1, \dots, v_r$ is an orthonormal sequence exactly when, for all $i, j \in \{1, \dots, r\}$, $\langle v_i, v_j \rangle$ is $1$ if $i = j$ and $0$ if $i \ne j$. The empty sequence ($r = 0$) is orthonormal, and a sequence of length $1$ is always orthogonal.

The following hold. Below, $x$, $x'$, $y$ are arbitrary elements of $V$, $\alpha$, $\beta$ are arbitrary complex numbers, $S$, $T$ are arbitrary subsets of $V$, $v_1, \dots, v_r$ is the sequence above, and $\alpha_1, \dots, \alpha_r$ is a sequence of scalars of length $r$.

1. (Symmetry) $x \perp y$ exactly when $y \perp x$. $S$ and $T$ are orthogonal exactly when $T$ and $S$ are. In particular, if $x \perp S$, then $\langle s, x \rangle = 0$ for every $s \in S$.
2. (The zero vector and the vector itself) $0_V \perp x$, $x \perp 0_V$, and $0_V \perp S$. $x \perp x$ exactly when $x = 0_V$. $x \perp V$ exactly when $x = 0_V$. If $S$ is empty, then $x \perp S$ for every $x$.
3. (Linear combinations) If $x \perp S$ and $x' \perp S$, then $\alpha x + \beta x' \perp S$. Hence the set of all elements of $V$ orthogonal to $S$ is a subspace of $V$. Moreover, if $x \perp y$, then $\alpha x \perp \beta y$.
4. (Span of a sequence) If $u_1, \dots, u_m$ is a sequence of vectors of $V$ of length $m \ge 0$, then $x \perp \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_m)$ exactly when $x \perp u_k$ for every $k \in \{1, \dots, m\}$. If $m = 0$, the span is $\{0_V\}$ and every $x$ is orthogonal to it.
5. (The Pythagorean identity and its converse) The equalities below are equalities of real numbers.
   - (i) If $x \perp y$, then $\lVert x + y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$ and $\lVert x - y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$.
   - (ii) $\lVert x + y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$ exactly when $\operatorname{Re} \langle x, y \rangle = 0$, and also exactly when $\lVert x - y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$.
   - (iii) $x \perp y$ exactly when $\lVert x + y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$ and $\lVert x + iy \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$.
   - (iv) (The converse is false) In the complex inner product space $\mathbb{C}$ of (4) of the standard inner product on $\mathbb{C}^n$, with $x = 1$ and $y = i$ we have $\lVert x + y \rVert^2 = 2 = \lVert x \rVert^2 + \lVert y \rVert^2$, but $\langle x, y \rangle = -i \ne 0$. Hence the sentence obtained from the first sentence of (5) of orthogonality by replacing the real inner product space with a complex inner product space is false.
6. (Orthogonality inside a subspace) Let $W$ be a subspace of $V$, regarded as a complex inner product space with the inner product of (5) of complex inner product spaces. If $x, y \in W$, then $x \perp y$ in $W$ exactly when $x \perp y$ in $V$. If $x \in W$ and $S \subseteq W$, then $x \perp S$ in $W$ exactly when $x \perp S$ in $V$.
7. (Extracting coefficients) If $v_1, \dots, v_r$ is an orthogonal sequence and $x = \sum_{k=1}^{r} \alpha_k v_k$, then for every $k \in \{1, \dots, r\}$
   $$
   \begin{aligned}
   \langle x, v_k \rangle &= \alpha_k \lVert v_k \rVert^2, \\
   \langle v_k, x \rangle &= \overline{\alpha_k}\, \lVert v_k \rVert^2
   \end{aligned}
   $$
   (where $\lVert v_k \rVert^2$ stands for $\iota(\lVert v_k \rVert^2)$). Hence if $v_k \ne 0_V$, then $\alpha_k = \langle x, v_k \rangle \lVert v_k \rVert^{-2}$, that is, $\alpha_k = \langle x, v_k \rangle\, \iota\bigl((\lVert v_k \rVert^2)^{-1}\bigr)$, and if $v_1, \dots, v_r$ is orthonormal, then $\alpha_k = \langle x, v_k \rangle$ for every $k$.
8. (Linear independence) An orthogonal sequence none of whose terms is the zero vector is linearly independent over $\mathbb{C}$. An orthonormal sequence is linearly independent.
9. (Generalized Pythagorean identity) If $v_1, \dots, v_r$ is an orthogonal sequence, then
   $$
   \Bigl\lVert \sum_{k=1}^{r} \alpha_k v_k \Bigr\rVert^2 = \sum_{k=1}^{r} |\alpha_k|^2 \lVert v_k \rVert^2,
   $$
   where the right-hand side is a sum in the ring $\mathbb{R}$ and $|\alpha_k|$ is the modulus of a complex number. If the sequence is orthonormal, this value is $\sum_{k=1}^{r} |\alpha_k|^2$. In particular, if $\alpha_k = 1$ for every $k$, then $\lVert \sum_{k=1}^{r} v_k \rVert^2 = \sum_{k=1}^{r} \lVert v_k \rVert^2$.
10. (Multiples and normalization) If $v_1, \dots, v_r$ is an orthogonal sequence and $c_1, \dots, c_r$ is a sequence of scalars of length $r$, then the sequence whose $k$-th term is $c_k v_k$ is also orthogonal. If $v$ is orthonormal and $|c_k| = 1$ for every $k$, that sequence is orthonormal. If $v$ is an orthogonal sequence none of whose terms is the zero vector, then the sequence $u_1, \dots, u_r$ with $k$-th term $u_k = \lVert v_k \rVert^{-1} v_k$ is orthonormal and $\operatorname{span}_{\mathbb{C}}(u_1, \dots, u_r) = \operatorname{span}_{\mathbb{C}}(v_1, \dots, v_r)$. This sequence is called the **normalization** of $v$.
11. (Concatenation) Let $w_1, \dots, w_s$ be a sequence of vectors of $V$ of length $s \ge 0$. The concatenation $v_1, \dots, v_r, w_1, \dots, w_s$ of $v$ and $w$ is an orthogonal sequence exactly when $v$ and $w$ are each orthogonal and $v_i \perp w_j$ for all $i \in \{1, \dots, r\}$ and $j \in \{1, \dots, s\}$. The concatenation is orthonormal exactly when the two sequences are each orthonormal and $v_i \perp w_j$ for all $i$, $j$. Moreover, for an integer $q$ with $0 \le q \le r$, the first $q$ terms of an orthogonal (orthonormal) sequence form an orthogonal (orthonormal) sequence.
12. (Sequences inside a subspace) Let $W$ be a subspace of $V$, regarded as a complex inner product space as in (6). If all terms of $v_1, \dots, v_r$ belong to $W$, then the sequence is orthogonal (orthonormal) in $W$ exactly when it is orthogonal (orthonormal) in $V$.
13. (The real case) Let $n$ be a natural number, give $\mathbb{R}^n$ the standard inner product on $\mathbb{R}^n$ and $\mathbb{C}^n$ the standard inner product on $\mathbb{C}^n$. For $x \in \mathbb{R}^n$, $\iota(x)$ is the sequence carried to complex numbers in (6) and (8) of matrices over a ring. If $x, y \in \mathbb{R}^n$, then $\iota(x) \perp \iota(y)$ exactly when $x \perp y$ in the sense of orthogonality. A sequence $x_1, \dots, x_r$ of vectors of $\mathbb{R}^n$ is an orthogonal (orthonormal) sequence in the sense of orthogonal and orthonormal sequences exactly when the sequence of $\mathbb{C}^n$ whose $k$-th term is $\iota(x_k)$ is an orthogonal (orthonormal) sequence in the sense of this entry.
:::

## 직관

정의는 실내적공간의 [[orthogonal-vectors|직교]]와 같은 꼴입니다. 내적의 값이 $0$이면 직교한다고 합니다. 복소 내적은 두 자리를 바꾸면 값이 켤레가 되지만 $\overline{0} = 0$이므로, 직교는 여전히 대칭입니다((1)). 비유로, 두 사람이 서로에게 매긴 점수가 서로 켤레여서 한쪽이 $0$이면 다른 쪽도 $0$인 것과 같습니다. 비유가 맞아떨어지는 곳은 내적의 조건 (i)인 켤레대칭입니다.

실수와 달라지는 곳은 피타고라스 식의 역입니다. $\lVert x + y \rVert^2$을 펼치면 가운데 항이 $\langle x, y \rangle + \langle y, x \rangle = 2 \operatorname{Re} \langle x, y \rangle$이어서, 피타고라스 식은 내적의 실수부만 $0$이라고 알려 줍니다((5)의 (ii)). 허수부는 $y$ 대신 $iy$를 넣은 식이 알려 주므로, 두 식을 함께 쓰면 직교와 같은 조건이 됩니다((5)의 (iii)). $\mathbb{C}$에서 $1$과 $i$는 평면 그림에서 수직으로 보이고 피타고라스 식도 만족하지만, 복소 내적은 $-i$입니다((5)의 (iv)). 복소 내적의 직교는 평면 그림의 수직보다 강한 조건입니다.

직교하는 열에서 계수를 꺼낼 때는 자리 순서가 중요합니다. $x = \sum \alpha_k v_k$에서 $\langle x, v_k \rangle$는 $\alpha_k$에 $\lVert v_k \rVert^2$을 곱한 것이고, 자리를 바꾼 $\langle v_k, x \rangle$는 그 켤레입니다((7)). 내적이 첫째 자리에 선형이므로, 계수를 그대로 꺼내려면 $x$를 첫째 자리에 둡니다. 일반 피타고라스 식 (9)에서 계수의 제곱이 아니라 절댓값의 제곱이 나오는 것도 같은 까닭입니다. $\alpha_k$가 첫째 자리에서, $\overline{\alpha_k}$가 둘째 자리에서 나와 곱이 $|\alpha_k|^2$이 됩니다.

## 성질의 증명

:::proof
아래에서 "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "노름의 ($n$)"은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], "생성의 ($n$)"은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], "벡터공간의 ($n$)"은 [[vector-space-over-a-field|체 위의 벡터공간]], "합의 ($n$)"은 [[finite-sums-in-a-ring|환의 유한 합]], "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]], "절댓값의 ($n$)"은 [[modulus-of-complex-number|복소수의 절댓값]], "복소수체의 ($n$)"은 [[complex-field|복소수체]], "순서의 ($n$)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. 복소수체의 (1)에 의해 $\mathbb{C}$는 [[field|체]]이므로 복소수끼리의 계산에 가환환의 법칙과 [[ring-basic-properties|환의 기본 성질]]을 쓰고, 실수끼리의 계산은 [[real-number-arithmetic|실수의 계산 법칙]] (K1)–(K12)를 쓴다. 복소수체의 (2)에 의해 $\iota$는 단사인 [[ring-homomorphism|환 준동형]]이고 $\iota(0) = 0$, $\iota(1) = 1$이다. 벡터공간의 정의에 의해 $(V, +)$는 아벨군이다. 합의 (6)의 (iv)에 의해 모든 항이 $0$인 합은 $0$이다.

**(1)의 증명.** 내적의 조건 (i)에 의해 $\langle y, x \rangle = \overline{\langle x, y \rangle}$이다. 켤레의 (4)에 의해 $\overline{0} = 0$이고 켤레의 (1)에 의해 $\overline{\overline{z}} = z$이므로, $\langle x, y \rangle = 0$이면 $\langle y, x \rangle = 0$이고, $\langle y, x \rangle = 0$이면 $\langle x, y \rangle = \overline{\langle y, x \rangle} = 0$이다. 둘째 문장은 첫 문장을 모든 $s \in S$, $t \in T$에 쓴 것이고, 셋째 문장은 첫 문장을 모든 $s \in S$에 쓴 것이다.

**(2)의 증명.** 내적의 (2)에 의해 $\langle 0_V, x \rangle = \langle x, 0_V \rangle = 0$이므로 $0_V \perp x$, $x \perp 0_V$이고, $S$의 모든 원소 $s$에서 $0_V \perp s$이다. $x \perp x$는 $\langle x, x \rangle = 0$이고, 내적의 (4)에 의해 이것은 정확히 $x = 0_V$일 때이다. $x \perp V$는 모든 $y \in V$에서 $\langle x, y \rangle = 0$이라는 것이고, 내적의 (6)에 의해 이것은 정확히 $x = 0_V$일 때이다. $S$가 공집합이면 "$S$의 모든 원소 $s$에서 $x \perp s$"는 $s$가 없어서 참이다.

**(3)의 증명.** $x \perp S$, $x' \perp S$이고 $s \in S$라 하자. 내적의 조건 (ii)에 의해 $\langle \alpha x + \beta x', s \rangle = \alpha \langle x, s \rangle + \beta \langle x', s \rangle = \alpha 0 + \beta 0 = 0$이다. $s$는 임의였으므로 $\alpha x + \beta x' \perp S$이다. $S$와 직교하는 원소 전체의 집합을 $U$라 하자. (2)에 의해 $0_V \in U$이다. $u, u' \in U$이고 $\gamma \in \mathbb{C}$이면, 벡터공간의 스칼라배의 조건 (iv)에 의해 $u + u' = 1u + 1u'$이므로 앞 문장에 의해 $u + u' \in U$이고, 벡터공간의 (1)의 (i)에 의해 $0u = 0_V$이므로 $\gamma u = \gamma u + 0u$이고 앞 문장에 의해 이것은 $U$에 속한다. 생성의 부분공간의 정의의 (i)–(iii)에 의해 $U$는 부분공간이다. 끝으로 $x \perp y$이면 내적의 조건 (ii)와 (1)에 의해 $\langle \alpha x, \beta y \rangle = \alpha \langle x, \beta y \rangle = \alpha(\overline{\beta} \langle x, y \rangle) = \alpha(\overline{\beta} \cdot 0) = 0$이다.

**(4)의 증명.** $E = \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_m)$이라 하자. $x \perp E$이면, 생성의 (2)의 (i)에 의해 모든 $k$에서 $u_k \in E$이므로 $x \perp u_k$이다. 거꾸로 모든 $k$에서 $x \perp u_k$라 하고 $z \in E$라 하자. 생성의 정의에 의해 $z = \sum_{k=1}^{m} \beta_k u_k$인 스칼라의 열 $\beta_1, \dots, \beta_m$이 있다. 내적의 (3)의 (i)의 둘째 등식에 의해 $\langle x, z \rangle = \sum_{k=1}^{m} \overline{\beta_k} \langle x, u_k \rangle$이고 모든 항이 $\overline{\beta_k} \cdot 0 = 0$이므로 $\langle x, z \rangle = 0$이다. $z$는 임의였으므로 $x \perp E$이다. $m = 0$이면 생성의 정의에 의해 $E = \{0_V\}$이고, (2)에 의해 모든 $x$가 $0_V$와 직교하므로 $E$와 직교한다.

**(5)의 증명.** $a = \lVert x \rVert^2$, $b = \lVert y \rVert^2$, $p = \langle x, y \rangle$로 두자. 노름의 (5)에 의해
$$
\begin{aligned}
\lVert x + y \rVert^2 &= a + b + 2 \operatorname{Re} p, \\
\lVert x - y \rVert^2 &= a + b - 2 \operatorname{Re} p, \\
\lVert x + iy \rVert^2 &= a + b + 2 \operatorname{Im} p
\end{aligned}
$$
이다. (K1), (K2), (K4), (K8)에 의해 실수 $c$에 대하여 $(a + b) + c = a + b$인 것은 정확히 $c = 0$일 때이다. (K7)에 의해 $2 \ne 0$이므로 (K9), (K10)에 의해 $2c = 0$인 것은 정확히 $c = 0$일 때이고, (K9)에 의해 $-(2c) = 0$인 것도 정확히 $2c = 0$일 때이다.

(i) $p = 0$이면 복소수체의 (1)에 의해 $0 = (0, 0)$이므로 $\operatorname{Re} p = 0$이고 $2 \operatorname{Re} p = 0$이다((K9)). 위의 첫 두 식에서 (K4)와 $-0 = 0$을 쓰면 두 등식이 나온다.

(ii) 앞 문단의 사실을 $c = 2 \operatorname{Re} p$와 $c = -(2 \operatorname{Re} p)$에 쓰면, $\lVert x + y \rVert^2 = a + b$인 것과 $\lVert x - y \rVert^2 = a + b$인 것은 둘 다 정확히 $2 \operatorname{Re} p = 0$, 곧 $\operatorname{Re} p = 0$일 때이다.

(iii) 같은 사실을 $c = 2 \operatorname{Im} p$에 쓰면, $\lVert x + iy \rVert^2 = a + b$인 것은 정확히 $\operatorname{Im} p = 0$일 때이다. 따라서 두 등식이 함께 성립하는 것은 정확히 $\operatorname{Re} p = 0$이고 $\operatorname{Im} p = 0$일 때이다. [[complex-number|복소수]]는 실수의 순서쌍 $(\operatorname{Re} p, \operatorname{Im} p)$이고 복소수체의 (1)에 의해 $0 = (0, 0)$이므로, 이것은 정확히 $p = 0$일 때, 곧 $x \perp y$일 때이다.

(iv) [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (4)에 의해 복소 내적공간 $\mathbb{C}$에서 $\langle z, w \rangle = z\overline{w}$이고, 노름의 (8)에 의해 $\lVert z \rVert = |z|$이다. 켤레의 (1)에 의해 $\overline{i} = -i$이므로 $\langle 1, i \rangle = 1 \cdot (-i) = -i$이고, 복소수체의 (4)에 의해 $\operatorname{Im}(-i) = -1 \ne 0$이므로 $-i \ne 0$이다. 절댓값의 (1)에 의해 $|1|^2 = 1 \cdot 1 + 0 \cdot 0 = 1$, $|i|^2 = 0 \cdot 0 + 1 \cdot 1 = 1$, $|1 + i|^2 = 1 \cdot 1 + 1 \cdot 1 = 2$이다((K4), (K7), (K9)). 따라서 $\lVert 1 + i \rVert^2 = 2 = 1 + 1 = \lVert 1 \rVert^2 + \lVert i \rVert^2$이다. 이 $x$, $y$에서 "$\lVert x + y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$이면 $x \perp y$"의 가정은 참이고 결론은 거짓이다.

**(6)의 증명.** 내적의 (5)에 의해 $x, y \in W$이면 $W$의 내적의 $(x, y)$에서의 값은 $\langle x, y \rangle$이다. 따라서 두 직교는 같은 등식 $\langle x, y \rangle = 0$이다. $S \subseteq W$이면 $S$의 모든 원소에 앞 문장을 쓴다.

**(7)의 증명.** $k \in \{1, \dots, r\}$라 하자. 내적의 (3)의 (i)의 첫 등식에 의해 $\langle x, v_k \rangle = \sum_{j=1}^{r} \alpha_j \langle v_j, v_k \rangle$이다. $j \ne k$이면 $v_j \perp v_k$이므로 그 항은 $\alpha_j \cdot 0 = 0$이고, 합의 (6)의 (v)에 의해 합은 $j = k$인 항 $\alpha_k \langle v_k, v_k \rangle$이다. 노름의 (2)에 의해 $\langle v_k, v_k \rangle = \iota(\lVert v_k \rVert^2)$이다. 같은 항목의 둘째 등식에 의해 $\langle v_k, x \rangle = \sum_{j=1}^{r} \overline{\alpha_j} \langle v_k, v_j \rangle$이고, 같은 까닭으로 이것은 $\overline{\alpha_k} \langle v_k, v_k \rangle$이다.

$v_k \ne 0_V$이면 노름의 (1)에 의해 $0 < \lVert v_k \rVert$이고 순서의 (5)의 (i)에 의해 $0 < \lVert v_k \rVert \lVert v_k \rVert$이므로 $c = \lVert v_k \rVert^2 \ne 0$이다. 복소수체의 (2)의 (i)에 의해 $\iota(c) \ne 0$이고 $\iota(c^{-1}) = \iota(c)^{-1}$이므로, 첫 등식의 양변에 $\iota(c^{-1})$을 곱하면 $\alpha_k = \alpha_k (\iota(c)\iota(c)^{-1}) = \langle x, v_k \rangle\, \iota(c^{-1})$이다. 정규직교 열이면 $\lVert v_k \rVert = 1$이고 $c = 1$, $\iota(1) = 1$이므로 $\langle x, v_k \rangle = \alpha_k$이다.

**(8)의 증명.** $v_1, \dots, v_r$이 모든 항이 영벡터가 아닌 직교하는 열이고 $\sum_{k=1}^{r} \alpha_k v_k = 0_V$라 하자. (7)을 $x = 0_V$에 쓰면 모든 $k$에서 $\alpha_k = \langle 0_V, v_k \rangle\, \iota\bigl((\lVert v_k \rVert^2)^{-1}\bigr)$이고, 내적의 (2)에 의해 $\langle 0_V, v_k \rangle = 0$이므로 $\alpha_k = 0$이다. 생성의 일차독립의 정의에 의해 열은 일차독립이다. 정규직교 열의 항은 단위벡터이고, 노름의 (4)에 의해 $0_V$는 단위벡터가 아니므로 모든 항이 영벡터가 아니다. 따라서 앞 문장에 의해 일차독립이다.

**(9)의 증명.** 내적의 (3)의 (ii)에서 $n = m = r$로 두고 두 스칼라의 열을 모두 $\alpha$로, 두 벡터의 열을 모두 $v$로 두면
$$
\begin{aligned}
&\Bigl\langle \sum_{j=1}^{r} \alpha_j v_j, \sum_{k=1}^{r} \alpha_k v_k \Bigr\rangle \\
&\quad = \sum_{j=1}^{r} \sum_{k=1}^{r} \alpha_j \overline{\alpha_k} \langle v_j, v_k \rangle
\end{aligned}
$$
이다. $j$를 고정하면 안쪽 합에서 $k \ne j$인 항은 $\alpha_j \overline{\alpha_k} \cdot 0 = 0$이므로, 합의 (6)의 (v)에 의해 안쪽 합은 $\alpha_j \overline{\alpha_j} \langle v_j, v_j \rangle$이다. 절댓값의 (2)와 노름의 (2)에 의해 이것은 $\iota(|\alpha_j|^2)\,\iota(\lVert v_j \rVert^2) = \iota(|\alpha_j|^2 \lVert v_j \rVert^2)$이다. $\iota$는 덧셈군 $(\mathbb{R}, +)$에서 $(\mathbb{C}, +)$로의 준동형이므로 합의 (7)에 의해 바깥 합은 $\iota\bigl(\sum_{j=1}^{r} |\alpha_j|^2 \lVert v_j \rVert^2\bigr)$이다. 왼쪽은 노름의 (2)에 의해 $\iota\bigl(\lVert \sum_{k} \alpha_k v_k \rVert^2\bigr)$이므로, $\iota$가 단사라는 것에서 등식이 나온다. 정규직교 열이면 모든 $k$에서 $\lVert v_k \rVert^2 = 1$이고 (K4)에 의해 항은 $|\alpha_k|^2$이다. 모든 $\alpha_k = 1$이면 스칼라배의 조건 (iv)에 의해 $\alpha_k v_k = v_k$이고 절댓값의 (1)에 의해 $|1|^2 = 1$이므로 마지막 문장이 나온다.

**(10)의 증명.** $i \ne j$이면 내적의 조건 (ii)와 (1)에 의해 $\langle c_i v_i, c_j v_j \rangle = c_i \overline{c_j} \langle v_i, v_j \rangle = c_i \overline{c_j} \cdot 0 = 0$이므로 첫 문장이 성립한다. $v$가 정규직교 열이고 $|c_k| = 1$이면 노름의 (4)의 마지막 문장에 의해 $c_k v_k$는 단위벡터이므로 둘째 문장이 성립한다.

셋째 문장: 모든 $k$에서 $v_k \ne 0_V$이므로 노름의 (4)에 의해 $u_k = \iota(\lVert v_k \rVert^{-1}) v_k$는 단위벡터이고 $v_k = \lVert v_k \rVert u_k$이다. 첫 문장을 $c_k = \iota(\lVert v_k \rVert^{-1})$에 쓰면 $u$는 직교하는 열이므로 정규직교 열이다. 생성의 정의에 의해 모든 $k$에서 $u_k$는 $v$의 일차결합이고(계수는 $k$번째만 $\iota(\lVert v_k \rVert^{-1})$이고 나머지는 $0$이다. 벡터공간의 (4)의 (v)), 같은 까닭으로 $v_k$는 $u$의 일차결합이다. 생성의 (2)의 (iii)을 두 방향으로 쓰면 두 생성은 서로를 포함하므로 같다.

**(11)의 증명.** 이어 붙인 열을 $c_1, \dots, c_{r+s}$라 하자. 곧 $1 \le i \le r$에서 $c_i = v_i$이고 $1 \le j \le s$에서 $c_{r+j} = w_j$이다. [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 $\{1, \dots, r + s\}$의 서로 다른 두 자리 $p \ne q$는 둘 다 $r$ 이하이거나, 둘 다 $r$보다 크거나, 하나는 $r$ 이하이고 다른 하나는 $r$보다 크다. 첫째 경우의 조건 $c_p \perp c_q$는 정확히 $v$의 서로 다른 두 자리의 조건이고, 둘째 경우는 $p = r + j$, $q = r + j'$ ($j \ne j'$)로 써서 $w$의 서로 다른 두 자리의 조건이며, 셋째 경우는 (1)에 의해 $v_i \perp w_j$의 조건이다. 따라서 첫 문장이 성립한다. 정규직교 열은 거기에 모든 항이 단위벡터라는 조건을 더한 것이고, $c$의 항 전체는 $v$의 항 전체와 $w$의 항 전체를 합친 것이므로 둘째 문장이 성립한다. 처음 $q$개의 서로 다른 두 자리는 원래 열의 서로 다른 두 자리이고 그 항들은 원래 열의 항이므로 셋째 문장이 성립한다.

**(12)의 증명.** (6)에 의해 두 공간에서 직교는 같은 조건이고, 노름의 (2)의 마지막 문장에 의해 $W$에서 잰 노름은 $V$에서 잰 노름과 같으므로 단위벡터라는 조건도 같다.

**(13)의 증명.** [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (3)에 의해 $\langle \iota(x), \iota(y) \rangle = \iota(\langle x, y \rangle)$이다. $\iota$가 단사이고 $\iota(0) = 0$, $\iota(1) = 1$이므로, $\langle \iota(x), \iota(y) \rangle = 0$인 것은 정확히 $\langle x, y \rangle = 0$일 때이고, $\langle \iota(x), \iota(y) \rangle = 1$인 것은 정확히 $\langle x, y \rangle = 1$일 때이다. 앞의 것이 첫 문장이다. [[orthonormal-list|직교하는 열과 정규직교 열]]의 정의에 의해 $\mathbb{R}^n$의 열이 직교하는 열인 것은 서로 다른 두 자리의 내적이 모두 $0$일 때이고, 정규직교 열인 것은 같은 자리의 내적이 $1$이고 서로 다른 두 자리의 내적이 $0$일 때이다. 이 항목의 두 열의 정의도 같은 꼴이므로, 앞 문장을 모든 두 자리 $x_i$, $x_j$에 쓰면 둘째 문장이 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ² 의 직교하는 두 벡터에서 계수를 꺼내기]
[[standard-complex-inner-product|ℂⁿ 의 표준내적]]을 준 $\mathbb{C}^2$에서 $v_1 = (1, i)$, $v_2 = (i, 1)$이라 합시다. $\langle v_1, v_2 \rangle = 1 \cdot \overline{i} + i \cdot \overline{1} = -i + i = 0$이므로 $v_1 \perp v_2$이고, $\lVert v_1 \rVert^2 = |1|^2 + |i|^2 = 2$, $\lVert v_2 \rVert^2 = 2$입니다. $x = (1, 0)$을 $\alpha_1 v_1 + \alpha_2 v_2$로 쓰면 (7)에 의해 $\alpha_1 = \langle x, v_1 \rangle / 2 = 1/2$이고 $\alpha_2 = \langle x, v_2 \rangle / 2 = \overline{i} / 2 = -i/2$입니다. 실제로 $\tfrac{1}{2}(1, i) - \tfrac{i}{2}(i, 1) = (\tfrac{1}{2} + \tfrac{1}{2}, \tfrac{i}{2} - \tfrac{i}{2}) = (1, 0)$입니다. 자리를 바꾼 $\langle v_2, x \rangle / 2 = i/2$를 계수로 쓰면 $\tfrac{1}{2}(1, i) + \tfrac{i}{2}(i, 1) = (0, i)$가 나와 $x$가 아닙니다.
:::

:::counterexample[ℂ² 의 (1, 1) 과 (i, 2i) 에서 피타고라스 식은 성립하지만 직교하지 않는 예]
$\mathbb{C}^2$에서 $x = (1, 1)$, $y = (i, 2i)$이면 $\langle x, y \rangle = \overline{i} + \overline{2i} = -3i$이므로 직교하지 않습니다. 그러나 실수부가 $0$이므로 (5)의 (ii)에 의해 피타고라스 식이 성립합니다. 직접 계산하면 $\lVert x \rVert^2 = 2$, $\lVert y \rVert^2 = 1 + 4 = 5$이고 $x + y = (1 + i, 1 + 2i)$에서 $\lVert x + y \rVert^2 = 2 + 5 = 7$입니다. (5)의 (iii)의 둘째 식은 깨집니다. $iy = (-1, -2)$이므로 $x + iy = (0, -1)$이고 $\lVert x + iy \rVert^2 = 1 \ne 7$입니다. 차이 $1 - 7 = -6$은 $2 \operatorname{Im} \langle x, y \rangle = 2 \cdot (-3)$입니다.
:::

## 확인 질문

:::check[표준내적을 준 $\mathbb{C}^2$에서 $(a, 1)$이 $(1, i)$와 직교하는 복소수 $a$는 무엇인가?]
$\langle (a, 1), (1, i) \rangle = a \cdot \overline{1} + 1 \cdot \overline{i} = a - i$이므로 이것이 $0$인 것은 정확히 $a = i$일 때입니다. (1)에 의해 자리를 바꾼 $\langle (1, i), (a, 1) \rangle = \overline{a} + i$로 따져도 같은 답입니다. $\overline{a} = -i$이면 켤레의 (1)에 의해 $a = i$이기 때문입니다.
:::

:::check[$u_1, u_2$가 정규직교 열이고 $x = 2u_1 + iu_2$이면 $\langle x, u_2 \rangle$, $\langle u_2, x \rangle$, $\lVert x \rVert^2$은 무엇인가?]
(7)에 의해 $\langle x, u_2 \rangle = i$이고 $\langle u_2, x \rangle = \overline{i} = -i$입니다. (9)에 의해 $\lVert x \rVert^2 = |2|^2 + |i|^2 = 4 + 1 = 5$입니다. 계수의 제곱을 그대로 더한 $2^2 + i^2 = 3$은 틀린 값입니다.
:::
