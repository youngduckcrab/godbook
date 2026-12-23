---
title: 정규직교 집합과 순서 없는 합
title_en: Orthonormal Sets and Unordered Sums
aliases: [정규직교계, 순서 없는 합, 베셀 부등식(정규직교 집합), 계수함수, orthonormal set, orthonormal system, unordered sum, Bessel's inequality for orthonormal sets, analysis and synthesis operators]
kind: definition
field: functional-analysis
msc: ["46C05", "42C05"]
level: undergrad
summary: 노름공간에서 항을 늘어놓지 않고 정하는 순서 없는 합을 정의하고, 크기에 제한이 없는 정규직교 집합에서 베셀 부등식을 증명한다. 힐베르트 공간에서는 제곱합가능한 계수마다 순서 없는 합이 있고, 그 합 전체가 닫힌 부분공간이며, 그 부분공간으로의 직교사영이 내적을 계수로 하는 합임을 보인다.
requires: [normed-space, hilbert-space, orthogonal-decomposition-of-a-hilbert-space, extension-from-a-dense-subspace, bounded-linear-operator, space-of-bounded-operators, lp-space-on-a-set, finitely-supported-and-null-functions, absolutely-summable-scalar-function, sum-over-a-finite-set-in-an-abelian-group, finite-set, orthonormal-list, orthogonal-vectors, orthogonality-in-complex-inner-product-space, orthogonal-projection, complex-orthogonal-projection, orthogonal-complement, complex-orthogonal-complement, orthogonal-map, unitary-map, injective-surjective-bijective, sequence-in-a-space, harmonic-series-diverges, alternating-series-test]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "2.2.1 Orthogonal vectors, Theorem 2.3 (p.45), Corollary 2.2, Exercise 2.10 (p.46); 2.2.2 Fourier analysis and synthesis of a vector, Theorem 2.4 (pp.46–47)"
    checked: original
    note: "출처는 번호 집합 I 를 붙인 벡터의 모임 {f_a} 로 orthonormal system 을 정의한다. 이 항목은 벡터의 집합으로 정의한다. Theorem 2.3 은 유한 개일 때의 베셀 부등식이고, Theorem 2.4 의 증명 첫 줄이 임의의 유한 부분집합 위의 부등식에서 전체 합의 부등식을 얻는다. Corollary 2.2 는 유한 개의 생성으로의 직교사영이고 (5)의 유한한 경우이다. Theorem 2.4 의 (iii)이 정규직교 기저일 때의 (4)의 (i)이다. 출처는 (i)의 증명에서 0 이 아닌 계수를 수열로 늘어놓아 부분합이 코시 수열임을 보인다. (4)를 증명할 때 이 항목은 늘어놓지 않고 유한 개의 점 밖에서 0 인 함수의 공간에서 연장한다. 출처의 내적은 둘째 자리에 대하여 선형이므로 계수가 ⟨e_a, x⟩ 로 적혀 있다. Exercise 2.10 은 0 이상인 수의 합이 유한하면 0 이 아닌 항이 가산 개라는 것을 보이라는 문제이고, 절대수렴하는 복소수의 합은 늘어놓는 차례와 무관하다고 적는다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "3절 Orthonormal Bases and ℓ²-Spaces, 3.0.5 (p.8)"
    checked: original
    note: "ℓ²(X) 의 원소가 유한 부분집합 위의 합의 노름 극한이라는 문장이 (1)의 순서 없는 합을 ℓ²(X) 에서 쓴 것이다. 출처는 제곱합가능한 수의 모임이 모두 계수로 나타난다는 것도 적는다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/l2Space.lean, OrthogonalFamily.summable_of_lp :176, Orthonormal.isHilbertSum :341"
    checked: original
    note: "서로 직교하는 내적공간들의 모임에서 제곱합가능한 원소의 합이 있다는 것과, 생성이 조밀한 정규직교 모임이 힐베르트 합을 준다는 것이다. 각각 (4)의 (i)과, (5)에서 M 이 전체인 경우를 일반화한다. 이 라이브러리의 Summable 은 유한 부분집합으로 재는 합이고 (1)의 순서 없는 합과 같은 생각이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "Chapter 5, §2. Orthogonality. Orthogonal and orthonormal bases., Definition 2.4, Lemma 2.5, Corollary 2.6 (p.126); Chapter 5, §3. Orthogonal projection and Gram-Schmidt orthogonalization, Proposition 3.3 (pp.130–131)"
    checked: original
    note: "출처의 공간은 유한차원이고 내적은 이 항목처럼 첫째 자리에 대하여 선형이다. Lemma 2.5 는 서로 직교하는 유한 개의 벡터의 일차결합의 노름을 구하는 식, Corollary 2.6 은 0 이 아니고 서로 직교하는 벡터의 일차독립으로 (2)의 (iii)에 해당한다. Proposition 3.3 은 직교기저로 쓴 직교사영의 식이고, (5)에서 E 가 유한집합인 경우와 같다."
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.3소절 Orthonormal systems, Definition 11.8.7 (p.197), Theorem 11.8.8 과 증명 (pp.198–199), Theorem 11.8.9 (p.199)"
    checked: original
    note: "출처는 [a, b] 위의 리만 적분가능한 복소함수의 수열로 정규직교계를 정의한다. Theorem 11.8.8 은 처음 k 개의 함수의 일차결합 가운데 계수가 내적인 것이 f 에 가장 가깝다는 것이고, 그 뒤의 식이 (3)의 (i)의 노름 등식과 같은 꼴이다. Theorem 11.8.9 는 베셀 부등식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$, 노름공간, $\mathbb{K}$ 위의 내적공간과 급수의 합은 [[normed-space|노름공간]]의 것이고, 힐베르트 공간은 [[hilbert-space|힐베르트 공간]]의 것이다. $\ell^2(I)$와 그 내적, 한 점의 함수 $e_s$는 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]], $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이다. 벡터를 유한집합 위에서 더하는 합 $\sum_{s \in F}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]], 절대합가능한 함수의 합은 [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수]]의 것이다. 부분집합의 생성 $\operatorname{span}_{\mathbb{K}} S$, 직교 여공간 $S^\perp$, 직교사영 $\operatorname{proj}_M$은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]에서처럼 쓴다.

**유니터리 사상.** 이 항목과 이 단원의 뒤 항목에서 유니터리 사상은 $\mathbb{K} = \mathbb{R}$이면 [[orthogonal-map|직교사상]], $\mathbb{K} = \mathbb{C}$이면 [[unitary-map|유니터리 사상]]을 뜻한다. 곧 내적을 보존하는 선형사상이고, 전사가 아니어도 된다.

**순서 없는 합.** $X$가 $\mathbb{K}$ 위의 노름공간, $I$가 집합, $w : I \to X$가 함수이고 $y \in X$라 하자. $y$가 $w$의 $I$ 위의 **순서 없는 합**(unordered sum)인 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 유한집합 $F_0 \subseteq I$가 있어 $F_0 \subseteq F \subseteq I$인 모든 유한집합 $F$에서
$$
\Bigl\lVert y - \sum_{s \in F} w(s) \Bigr\rVert_X < \varepsilon
$$
일 때이다. 아래 (1)의 (i)에 의해 그런 $y$는 많아야 하나이고, 있으면
$$
y = \sum_{s \in I} w(s)
$$
로 쓴다. 순서 없는 합이 없으면 이 기호를 쓰지 않는다. $I$가 유한집합이거나 $X = \mathbb{K}$이면 (1)의 (i)에 의해 이미 쓰던 합과 같다.

**정규직교 집합.** $V$가 $\mathbb{K}$ 위의 내적공간이라 하자. $V$의 부분집합 $E$가 **정규직교 집합**(orthonormal set)인 것은 정확히 모든 $u, v \in E$에서 $\langle u, v \rangle$가 $u = v$이면 $1$이고 $u \ne v$이면 $0$일 때이다.

1. (순서 없는 합) $X$, $Y$는 $\mathbb{K}$ 위의 노름공간, $I$는 집합, $w, w' : I \to X$는 함수이다.
   - (i) $w$의 순서 없는 합은 많아야 하나이다. $I$가 유한집합이면 유한집합 위의 합이 $w$의 순서 없는 합이다. $X = \mathbb{K}$이면, $w$의 순서 없는 합이 있는 것은 정확히 $w$가 절대합가능할 때이고 그때 두 합은 같다.
   - (ii) $w$와 $w'$의 순서 없는 합이 $y$와 $y'$이고 $\alpha \in \mathbb{K}$, $T \in \mathscr{L}(X, Y)$이면, $s$에서의 값이 $\alpha w(s) + w'(s)$인 함수의 순서 없는 합은 $\alpha y + y'$이고, 값이 $Tw(s)$인 함수의 순서 없는 합은 $Ty$이다.
   - (iii) $\varphi : J \to I$가 전단사이면, $y$가 $w$의 순서 없는 합인 것은 정확히 $w \circ \varphi$의 순서 없는 합일 때이다. $I_0 \subseteq I$이고 $I - I_0$에서 $w$의 값이 모두 $0_X$이면, $y$가 $w$의 $I$ 위의 순서 없는 합인 것은 정확히 $I_0$ 위의 순서 없는 합일 때이다.
   - (iv) $a : \mathbb{N} \to I$가 전단사이고 $y$가 $w$의 순서 없는 합이면, $w(a(n))$의 급수는 $y$로 수렴한다. 곧 $y = \sum_{n=1}^{\infty} w(a(n))$이다.
2. (정규직교 집합의 기본 성질) $E$가 $V$의 정규직교 집합이라 하자.
   - (i) $\emptyset$과 $E$의 부분집합은 정규직교 집합이다. $V$의 벡터의 열 $v_1, \dots, v_r$이 정규직교 열인 것은 정확히 항이 모두 서로 다르고 $\{v_1, \dots, v_r\}$이 정규직교 집합일 때이다.
   - (ii) $u, v \in E$이고 $u \ne v$이면 $\lVert u - v \rVert = \sqrt{2}$이다.
   - (iii) $F$가 $E$의 유한 부분집합이고 $c : F \to \mathbb{K}$이며 $y = \sum_{u \in F} c(u)\,u$라 하자. $v \in F$이면 $\langle y, v \rangle = c(v)$이고 $v \in E - F$이면 $\langle y, v \rangle = 0$이다. 또 $\lVert y \rVert^2 = \sum_{u \in F} |c(u)|^2$이다. 따라서 $E$의 서로 다른 원소로 된 열은 일차독립이다.
3. (**베셀 부등식**, Bessel's inequality) $E$가 $V$의 정규직교 집합이고 $x \in V$라 하자.
   - (i) $F$가 $E$의 유한 부분집합이면 $x - \sum_{u \in F} \langle x, u \rangle u$는 $F$와 직교하고
     $$
     \begin{aligned}
     &\Bigl\lVert x - \sum_{u \in F} \langle x, u \rangle u \Bigr\rVert^2 \\
     &\quad = \lVert x \rVert^2 - \sum_{u \in F} |\langle x, u \rangle|^2
     \end{aligned}
     $$
     이다.
   - (ii) $u$에서의 값이 $\langle x, u \rangle$인 함수 $E \to \mathbb{K}$를 $\mathsf{C}_E x$로 쓰고 $x$의 $E$에 관한 **계수함수**라 한다. $\mathsf{C}_E x \in \ell^2(E)$이고
     $$
     \sum_{u \in E} |\langle x, u \rangle|^2 \le \lVert x \rVert^2
     $$
     이다. $x$를 $\mathsf{C}_E x$로 보내는 사상 $\mathsf{C}_E : V \to \ell^2(E)$는 유계 작용소이고 $\lVert \mathsf{C}_E \rVert_{\mathrm{op}} \le 1$이다.
   - (iii) 실수 $r > 0$에 대하여 $\{u \in E : |\langle x, u \rangle| \ge r\}$은 유한집합이고, 그 원소의 개수 $n$은 $n r^2 \le \lVert x \rVert^2$을 만족한다.
4. (계수로 벡터 만들기) $E$가 정규직교 집합이라 하자.
   - (i) $H$가 힐베르트 공간이고 $E \subseteq H$이면, $c \in \ell^2(E)$마다 $u$에서의 값이 $c(u)\,u$인 함수의 순서 없는 합이 $H$에 있다. 그 합을 $\mathsf{U}_E c$라 하면 $\mathsf{U}_E : \ell^2(E) \to H$는 유니터리 사상이다. 특히 $\bigl\lVert \sum_{u \in E} c(u)\,u \bigr\rVert^2 = \sum_{u \in E} |c(u)|^2$이다. 모든 $u \in E$에서 $\mathsf{U}_E e_u = u$이다.
   - (ii) (i)에서 $\mathsf{C}_E \mathsf{U}_E$는 $\ell^2(E)$의 항등함수이다. 곧 $\langle \mathsf{U}_E c, v \rangle = c(v)$이다. 모든 $c \in \ell^2(E)$와 $x \in H$에서 $\langle \mathsf{U}_E c, x \rangle = \langle c, \mathsf{C}_E x \rangle$이다.
   - (iii) (거꾸로) $E$가 내적공간 $V$의 정규직교 집합이고, $c : E \to \mathbb{K}$에 대하여 $c(u)\,u$의 순서 없는 합 $y \in V$가 있으면 $c = \mathsf{C}_E y$이고 $c \in \ell^2(E)$이다. $V$는 힐베르트 공간이 아니어도 된다.
5. (생성의 폐포로의 직교사영) $H$가 힐베르트 공간, $E$가 $H$의 정규직교 집합, $M$이 $\operatorname{span}_{\mathbb{K}} E$의 폐포라 하자. $\mathsf{U}_E$의 상은 $M$이고 $M^\perp = E^\perp$이다. 모든 $x \in H$에서
   $$
   \begin{aligned}
   \operatorname{proj}_M x &= \mathsf{U}_E \mathsf{C}_E x \\
   &= \sum_{u \in E} \langle x, u \rangle u
   \end{aligned}
   $$
   이고 $\lVert x - \operatorname{proj}_M x \rVert^2 = \lVert x \rVert^2 - \sum_{u \in E} |\langle x, u \rangle|^2$이다. 따라서 $x$에서 베셀 부등식의 등호가 성립하는 것은 정확히 $x \in M$일 때이다.
:::

:::english
The convention on scalars $\mathbb{K}$, normed spaces, inner product spaces over $\mathbb{K}$, and sums of series are as in the entry on normed spaces, and Hilbert spaces are as in the entry on Hilbert spaces. The space $\ell^2(I)$ with its inner product and the one-point functions $e_s$ are as in the entry on ℓᵖ spaces on a set, and $\mathscr{L}(X, Y)$ is as in the entry on the space of bounded operators. A sum $\sum_{s \in F}$ of vectors over a finite set is as in the entry on sums over a finite set in an abelian group, and sums of absolutely summable functions are as in the entry on absolutely summable scalar-valued functions. The linear span $\operatorname{span}_{\mathbb{K}} S$ of a subset, the orthogonal complement $S^\perp$ and the orthogonal projection $\operatorname{proj}_M$ are used as in the entry on orthogonal decomposition of a Hilbert space.

**Unitary maps.** In this entry and the later entries of this unit, a unitary map means an orthogonal map if $\mathbb{K} = \mathbb{R}$ and a unitary map if $\mathbb{K} = \mathbb{C}$. That is, it is a linear map preserving the inner product, and it need not be surjective.

**Unordered sums.** Let $X$ be a normed space over $\mathbb{K}$, $I$ a set, $w : I \to X$ a function and $y \in X$. We say that $y$ is the **unordered sum** of $w$ over $I$ exactly when for every positive real number $\varepsilon$ there is a finite set $F_0 \subseteq I$ such that for every finite set $F$ with $F_0 \subseteq F \subseteq I$
$$
\Bigl\lVert y - \sum_{s \in F} w(s) \Bigr\rVert_X < \varepsilon.
$$
By (1)(i) below there is at most one such $y$, and if there is one we write
$$
y = \sum_{s \in I} w(s).
$$
If there is no unordered sum, the symbol is not used. If $I$ is finite or $X = \mathbb{K}$, then by (1)(i) this agrees with the sums already in use.

**Orthonormal sets.** Let $V$ be an inner product space over $\mathbb{K}$. A subset $E$ of $V$ is an **orthonormal set** exactly when, for all $u, v \in E$, $\langle u, v \rangle$ is $1$ if $u = v$ and $0$ if $u \ne v$.

1. (Unordered sums) Let $X$, $Y$ be normed spaces over $\mathbb{K}$, $I$ a set and $w, w' : I \to X$ functions.
   - (i) $w$ has at most one unordered sum. If $I$ is finite, the sum over the finite set is the unordered sum of $w$. If $X = \mathbb{K}$, then $w$ has an unordered sum exactly when $w$ is absolutely summable, and then the two sums are equal.
   - (ii) If $w$ and $w'$ have unordered sums $y$ and $y'$, $\alpha \in \mathbb{K}$ and $T \in \mathscr{L}(X, Y)$, then the function with value $\alpha w(s) + w'(s)$ has unordered sum $\alpha y + y'$, and the function with value $Tw(s)$ has unordered sum $Ty$.
   - (iii) If $\varphi : J \to I$ is a bijection, then $y$ is the unordered sum of $w$ exactly when it is the unordered sum of $w \circ \varphi$. If $I_0 \subseteq I$ and all values of $w$ on $I - I_0$ are $0_X$, then $y$ is the unordered sum of $w$ over $I$ exactly when it is the unordered sum over $I_0$.
   - (iv) If $a : \mathbb{N} \to I$ is a bijection and $y$ is the unordered sum of $w$, then the series of $w(a(n))$ converges to $y$, that is, $y = \sum_{n=1}^{\infty} w(a(n))$.
2. (Basic properties of orthonormal sets) Let $E$ be an orthonormal set in $V$.
   - (i) $\emptyset$ and every subset of $E$ are orthonormal sets. A list $v_1, \dots, v_r$ of vectors of $V$ is an orthonormal list exactly when its terms are distinct and $\{v_1, \dots, v_r\}$ is an orthonormal set.
   - (ii) If $u, v \in E$ and $u \ne v$, then $\lVert u - v \rVert = \sqrt{2}$.
   - (iii) Let $F$ be a finite subset of $E$, $c : F \to \mathbb{K}$ and $y = \sum_{u \in F} c(u)\,u$. Then $\langle y, v \rangle = c(v)$ if $v \in F$, and $\langle y, v \rangle = 0$ if $v \in E - F$. Moreover $\lVert y \rVert^2 = \sum_{u \in F} |c(u)|^2$. Hence a list of distinct elements of $E$ is linearly independent.
3. (**Bessel's inequality**) Let $E$ be an orthonormal set in $V$ and $x \in V$.
   - (i) If $F$ is a finite subset of $E$, then $x - \sum_{u \in F} \langle x, u \rangle u$ is orthogonal to $F$ and
     $$
     \begin{aligned}
     &\Bigl\lVert x - \sum_{u \in F} \langle x, u \rangle u \Bigr\rVert^2 \\
     &\quad = \lVert x \rVert^2 - \sum_{u \in F} |\langle x, u \rangle|^2.
     \end{aligned}
     $$
   - (ii) The function $E \to \mathbb{K}$ whose value at $u$ is $\langle x, u \rangle$ is written $\mathsf{C}_E x$ and called the **coefficient function** of $x$ with respect to $E$. We have $\mathsf{C}_E x \in \ell^2(E)$ and
     $$
     \sum_{u \in E} |\langle x, u \rangle|^2 \le \lVert x \rVert^2.
     $$
     The map $\mathsf{C}_E : V \to \ell^2(E)$ sending $x$ to $\mathsf{C}_E x$ is a bounded operator with $\lVert \mathsf{C}_E \rVert_{\mathrm{op}} \le 1$.
   - (iii) For a real number $r > 0$ the set $\{u \in E : |\langle x, u \rangle| \ge r\}$ is finite, and the number $n$ of its elements satisfies $n r^2 \le \lVert x \rVert^2$.
4. (Building vectors from coefficients) Let $E$ be an orthonormal set.
   - (i) If $H$ is a Hilbert space and $E \subseteq H$, then for each $c \in \ell^2(E)$ the function with value $c(u)\,u$ at $u$ has an unordered sum in $H$. Write $\mathsf{U}_E c$ for this sum. Then $\mathsf{U}_E : \ell^2(E) \to H$ is a unitary map. In particular $\bigl\lVert \sum_{u \in E} c(u)\,u \bigr\rVert^2 = \sum_{u \in E} |c(u)|^2$. We have $\mathsf{U}_E e_u = u$ for all $u \in E$.
   - (ii) In (i), $\mathsf{C}_E \mathsf{U}_E$ is the identity function of $\ell^2(E)$, that is, $\langle \mathsf{U}_E c, v \rangle = c(v)$. For all $c \in \ell^2(E)$ and $x \in H$ we have $\langle \mathsf{U}_E c, x \rangle = \langle c, \mathsf{C}_E x \rangle$.
   - (iii) (Conversely) Let $E$ be an orthonormal set in an inner product space $V$ and let $c : E \to \mathbb{K}$. If $c(u)\,u$ has an unordered sum $y \in V$, then $c = \mathsf{C}_E y$ and $c \in \ell^2(E)$. Here $V$ need not be a Hilbert space.
5. (Orthogonal projection onto the closure of the span) Let $H$ be a Hilbert space, $E$ an orthonormal set in $H$ and $M$ the closure of $\operatorname{span}_{\mathbb{K}} E$. The image of $\mathsf{U}_E$ is $M$, and $M^\perp = E^\perp$. For all $x \in H$
   $$
   \begin{aligned}
   \operatorname{proj}_M x &= \mathsf{U}_E \mathsf{C}_E x \\
   &= \sum_{u \in E} \langle x, u \rangle u
   \end{aligned}
   $$
   and $\lVert x - \operatorname{proj}_M x \rVert^2 = \lVert x \rVert^2 - \sum_{u \in E} |\langle x, u \rangle|^2$. Hence equality holds in Bessel's inequality at $x$ exactly when $x \in M$.
:::

## 직관

유한차원에서는 서로 수직인 단위벡터를 몇 개 세우고, 벡터를 각 방향의 그림자로 나누어 다시 더했습니다. 여기서는 방향이 몇 개든 상관없이 같은 일을 합니다. 방향이 무한히 많으면 "다시 더한다"는 말부터 정해야 합니다.

방향의 집합에는 정해진 순서가 없습니다. 그래서 첫째 항, 둘째 항을 차례로 더하는 급수 대신 유한 개를 골라 더한 값들을 봅니다. 어떤 유한집합 $F_0$이 있어서 거기에 무엇을 더 보태도 합이 $y$ 근처를 벗어나지 않으면 $y$를 합이라고 부릅니다. 순서를 말하지 않으므로 순서를 바꿔도 합이 같은지 물을 일이 없습니다.

(3)은 그림자의 제곱을 모두 더해도 벡터의 제곱보다 크지 않다고 말합니다. (4)는 거꾸로 제곱의 합이 유한한 수를 방향마다 마음대로 적어 두면 그것을 그림자로 갖는 벡터가 있다고 말합니다. 여기서 공간에 구멍이 없다는 것, 곧 힐베르트 공간이라는 가정이 쓰입니다. (5)는 두 일을 이어서 합니다. 벡터의 그림자를 잰 뒤 다시 더하면, 그 방향들이 닿을 수 있는 범위로 내린 수선의 발이 나옵니다.

## 증명

:::idea
유한 개일 때의 등식은 선형대수의 정규직교 열에 관한 정리이다. 베셀 부등식은 유한 부분집합마다의 부등식에서 나온다. 계수 $c$에서 벡터를 만드는 일은 유한 개의 점 밖에서 $0$인 계수에서 노름을 지키므로 $\ell^2(E)$ 전체로 연장된다.
:::

:::hint
(1)의 (i)에서 두 합에 대한 유한집합 $F_0$과 $F_0'$의 합집합을 쓰라.
:::

:::hint
(4)에서는 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (5)의 (ii)에 $w(u) = u$를 넣고, 순서 없는 합은 그 (3)의 (ii)를 작용소로 옮겨 얻으라.
:::

:::hint
(5)에서는 유니터리 사상의 상이 힐베르트 공간이라는 것과 $\langle x - \mathsf{U}_E \mathsf{C}_E x, v \rangle = 0$을 확인하라.
:::

:::proof
$\mathbb{K} = \mathbb{R}$이면 [[orthonormal-list|직교하는 열과 정규직교 열]]과 [[orthogonal-projection|직교사영]]을, $\mathbb{K} = \mathbb{C}$이면 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]과 [[complex-orthogonal-projection|복소 내적공간의 직교사영]]을 인용한다.

**(1).** (i) $y$, $y'$이 모두 $w$의 순서 없는 합이고 $\varepsilon > 0$이라 하자. 각각의 유한집합을 $F_0$, $F_0'$이라 하고 $F = F_0 \cup F_0'$으로 두면 $\lVert y - y' \rVert_X < 2\varepsilon$이다. $\varepsilon$은 임의의 양수이므로 $y = y'$이다. $I$가 유한집합이면 $F_0 = I$로 두면 된다. $X = \mathbb{K}$인 경우는 절대합가능한 스칼라값 함수의 (6)이다.

(ii) $\varepsilon > 0$에 대하여 $w$와 $w'$의 유한집합을 $F_0$, $F_0'$이라 하자. 유한집합 $F$가 $F_0 \cup F_0'$을 포함하면
$$
\begin{aligned}
&\Bigl\lVert \alpha y + y' - \sum_{s \in F} \bigl(\alpha w(s) + w'(s)\bigr) \Bigr\rVert_X \\
&\quad \le |\alpha|\,\varepsilon + \varepsilon
\end{aligned}
$$
이다. 또 $F_0 \subseteq F$이면 $Ty - \sum_{s \in F} Tw(s) = T\bigl(y - \sum_{s \in F} w(s)\bigr)$의 노름은 $\lVert T \rVert_{\mathrm{op}}\,\varepsilon$ 이하이다.

(iii) 유한집합 $G \subseteq J$에서 $\sum_{t \in G} w(\varphi(t)) = \sum_{s \in \varphi(G)} w(s)$이고, $G$를 $\varphi(G)$로 보내는 것은 $J$의 유한 부분집합과 $I$의 유한 부분집합 사이의, 포함 관계를 지키는 전단사이다. 그래서 두 조건은 같은 말이다. 둘째 문장에서는 유한집합 $F \subseteq I$마다 $\sum_{s \in F} w(s) = \sum_{s \in F \cap I_0} w(s)$이다. $I$ 위의 조건을 만족하는 $F_0$이 있으면 $F_0 \cap I_0$이 $I_0$ 위의 조건을 만족한다. $F_0 \cap I_0 \subseteq G \subseteq I_0$인 유한집합 $G$에 $F = G \cup F_0$을 쓰면 $F \cap I_0 = G$이기 때문이다. 거꾸로 $I_0$ 위의 조건을 만족하는 $F_0$은 $I$ 위의 조건도 만족한다.

(iv) $\varepsilon > 0$과 그 $F_0$에 대하여 $F_0 \subseteq a(\{1, \dots, N_0\})$인 자연수 $N_0$이 있다. $N \ge N_0$이면 $F = a(\{1, \dots, N\})$에서 $\bigl\lVert y - \sum_{n=1}^{N} w(a(n)) \bigr\rVert_X < \varepsilon$이다.

**(2).** (i) 첫 문장은 정의에서 바로 나온다. $v_1, \dots, v_r$이 정규직교 열이면 $i \ne j$일 때 $\langle v_i, v_j \rangle = 0 \ne 1 = \langle v_i, v_i \rangle$이므로 $v_i \ne v_j$이다. 항이 서로 다르면 $i = j$인 것과 $v_i = v_j$인 것이 같은 말이므로 두 조건은 같다.

(ii) $u \perp v$이므로 피타고라스 식([[orthogonal-vectors|직교]]의 (5), 복소수판의 (5)의 (i))에 의해 $\lVert u - v \rVert^2 = 1 + 1$이다.

(iii) $F$의 원소를 서로 다른 항 $u_1, \dots, u_n$으로 늘어놓으면 (i)에 의해 정규직교 열이고 $y = \sum_{k=1}^{n} c(u_k)\,u_k$이다. 노름의 식은 정규직교 열의 (3)(복소수판의 (9))이고, $v \in F$일 때의 식은 그 (1)(복소수판의 (7))이다. $v \in E - F$이면 $\langle y, v \rangle = \sum_{u \in F} c(u) \langle u, v \rangle = 0$이다. 일차독립은 정규직교 열의 (2)(복소수판의 (8))이다.

**(3).** (i) $F$를 (2)의 (iii)처럼 늘어놓으면 $p = \sum_{u \in F} \langle x, u \rangle u$는 직교사영의 (3)에 의해 $x$의 $\operatorname{span}_{\mathbb{K}} F$로의 직교사영이다. 따라서 $x - p$는 $F$와 직교하고, 직교사영의 (5)에 의해 $\lVert x - p \rVert^2 = \lVert x \rVert^2 - \lVert p \rVert^2$이다. (2)의 (iii)에 의해 $\lVert p \rVert^2 = \sum_{u \in F} |\langle x, u \rangle|^2$이다.

(ii) (i)의 왼쪽은 $0$ 이상이므로, $E$의 모든 유한 부분집합 $F$에서 $\sum_{u \in F} |\langle x, u \rangle|^2 \le \lVert x \rVert^2$이다. 집합 위의 ℓᵖ 공간의 (4)의 (iii)에 의해 $\mathsf{C}_E x \in \ell^2(E)$이고 $\lVert \mathsf{C}_E x \rVert_{\ell^2} \le \lVert x \rVert$이다. 내적은 첫째 자리에 대하여 선형이므로 $\mathsf{C}_E$는 선형이고, 이 부등식에 의해 유계이며 $\lVert \mathsf{C}_E \rVert_{\mathrm{op}} \le 1$이다.

(iii) $u$에서의 값이 $|\langle x, u \rangle|^2$인 함수는 (ii)에 의해 절대합가능하고 합이 $\lVert x \rVert^2$ 이하이다. 절대합가능한 스칼라값 함수의 (7)을 $r^2$에 쓴다.

**(4).** (i) $c \in \mathrm{c}_{00}(E)$이고 $c$가 $0$이 아닌 점 전체의 집합이 $F$이면 (2)의 (iii)에 의해 $\bigl\lVert \sum_{u \in F} c(u)\,u \bigr\rVert = \lVert c \rVert_{\ell^2}$이다. $H$는 바나흐 공간이므로 유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수의 (5)의 (ii)에 의해, 모든 $u \in E$에서 $Te_u = u$인 $T \in \mathscr{L}(\ell^2(E), H)$가 정확히 하나 있다. $T$는 $\mathrm{c}_{00}(E)$에서 노름을 지키고, $\mathrm{c}_{00}(E)$는 $\ell^2(E)$에서 조밀하다(그 (4)). $T$는 $\mathrm{c}_{00}(E)$로의 제한의 하나뿐인 연속인 연장이므로, [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 $\ell^2(E)$ 전체에서 노름을 지킨다. 직교사상의 (1)과 유니터리 사상의 (1)에 의해 $T$는 유니터리 사상이다.

$c \in \ell^2(E)$이고 $\varepsilon > 0$이라 하자. 유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수의 (3)의 (ii)에 의해, $c(u)\,e_u$의 순서 없는 합이 $\ell^2(E)$에서 $c$이다. (1)의 (ii)에 의해 $T(c(u)\,e_u) = c(u)\,u$의 순서 없는 합은 $Tc$이다. 따라서 $\mathsf{U}_E = T$이다.

(ii) $v \in E$를 고정하자. $c$를 $\langle \mathsf{U}_E c, v \rangle$로 보내는 사상과 $c(v)$로 보내는 사상은 $\ell^2(E)$에서 $\mathbb{K}$로의 유계 작용소이고, $e_u$에서의 값이 $u = v$이면 둘 다 $1$, 아니면 둘 다 $0$이다. 유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수의 (5)의 (i)에 의해 두 사상은 같다. $x \in H$를 고정하면 $c$를 $\langle \mathsf{U}_E c, x \rangle$와 $\langle c, \mathsf{C}_E x \rangle$로 보내는 두 유계 작용소의 $e_u$에서의 값은 각각 $\langle u, x \rangle$와 $\overline{\langle x, u \rangle}$로 같다. 그러므로 두 작용소도 같다.

(iii) $v \in E$라 하자. $z$를 $\langle z, v \rangle$로 보내는 사상은 유계 작용소이므로 (1)의 (ii)에 의해 $\langle y, v \rangle$는 $u$에서의 값이 $c(u) \langle u, v \rangle$인 함수의 순서 없는 합이다. 이 함수는 $v$에서만 $0$이 아닐 수 있고 그 값은 $c(v)$이므로, (1)의 (iii)에 의해 합은 $c(v)$이다. 따라서 $c = \mathsf{C}_E y$이고, (3)의 (ii)에 의해 $c \in \ell^2(E)$이다.

**(5).** $\mathsf{U}_E$의 상을 $R$라 하자. $\mathsf{U}_E$는 $\ell^2(E)$에서 $R$로 가는 전사인 유니터리 사상이고 $\ell^2(E)$는 힐베르트 공간이므로, 힐베르트 공간의 (8)에 의해 $R$도 힐베르트 공간이고 그 (2)의 (ii)에 의해 $H$의 닫힌집합이다. $E \subseteq R$이므로 $M \subseteq R$이다. 거꾸로 $\mathsf{U}_E c$는 $\sum_{u \in F} c(u)\,u \in \operatorname{span}_{\mathbb{K}} E$로 얼마든지 가깝게 어림되므로 $M$의 원소이다. 따라서 $R = M$이다. $M^\perp = E^\perp$는 힐베르트 공간의 직교분해의 (1)의 (ii)이다.

$x \in H$이고 $y = \mathsf{U}_E \mathsf{C}_E x$라 하자. $y \in M$이고, 모든 $v \in E$에서 (4)의 (ii)에 의해 $\langle y, v \rangle = (\mathsf{C}_E x)(v) = \langle x, v \rangle$이다. 그러므로 $x - y \in E^\perp = M^\perp$이고 $y = \operatorname{proj}_M x$이다. $\lVert y \rVert^2 = \sum_{u \in E} |\langle x, u \rangle|^2$이므로 힐베르트 공간의 직교분해의 (3)의 (iv)에서 거리의 식이 나온다. 이 값이 $0$인 것은 정확히 $x = \operatorname{proj}_M x$, 곧 $x \in M$일 때이다.
:::

## 예시와 반례

:::example[두 칸씩 평균 내는 직교사영]
$\ell^2(\mathbb{N})$에서 자연수 $n$마다 $u_n = \frac{1}{\sqrt{2}}(e_{2n-1} + e_{2n})$으로 두고 $E = \{u_n : n \in \mathbb{N}\}$이라 합시다. $E$는 정규직교 집합입니다. $\langle x, u_n \rangle u_n$의 $2n - 1$번째와 $2n$번째 좌표는 모두 $\frac{1}{2}\bigl(x(2n-1) + x(2n)\bigr)$이므로, (5)의 직교사영은 이웃한 두 좌표를 그 평균으로 바꿉니다. $x(n) = 2^{-n}$이면
$$
\begin{aligned}
|\langle x, u_n \rangle|^2 &= \frac{1}{2}\bigl(3 \cdot 4^{-n}\bigr)^2 \\
&= \frac{9}{2} \cdot 16^{-n}
\end{aligned}
$$
이고 그 합은 $\frac{3}{10}$입니다. $\lVert x \rVert^2 = \frac{1}{3}$이므로 $x$에서 $\operatorname{span}_{\mathbb{K}} E$의 폐포까지의 거리의 제곱은 $\frac{1}{3} - \frac{3}{10} = \frac{1}{30}$입니다.
:::

:::example[노름의 급수가 발산하는 순서 없는 합]
$\ell^2(\mathbb{N})$에서 $c(n) = \frac{1}{n}$은 $\ell^2(\mathbb{N})$의 원소이므로 $\sum_{n \in \mathbb{N}} \frac{1}{n} e_n$은 순서 없는 합으로 있습니다. 그런데 항의 노름은 $\frac{1}{n}$이고 그 급수는 발산합니다([[harmonic-series-diverges|조화급수의 발산]]). 스칼라에서는 순서 없는 합이 있는 것과 절대합가능한 것이 같은 말이지만, 이 공간에서는 노름의 합이 유한하지 않아도 순서 없는 합이 있을 수 있습니다.
:::

:::counterexample[0 으로 가지만 제곱합가능하지 않은 계수]
$\ell^2(\mathbb{N})$의 정규직교 집합 $\{e_n : n \in \mathbb{N}\}$에서 $c(n) = \frac{1}{\sqrt{n}}$이라 합시다. $c(n)$은 $0$으로 수렴하지만 $\sum_{n=1}^{N} |c(n)|^2 = \sum_{n=1}^{N} \frac{1}{n}$은 유계가 아닙니다. (4)의 (iii)에 의해 $c(n)\,e_n$의 순서 없는 합은 없습니다.
:::

:::counterexample[완비가 아닌 내적공간의 계수]
$\ell^2(\mathbb{N})$의 부분공간 $V = \mathrm{c}_{00}(\mathbb{N})$에서 $c(n) = 2^{-n}$이라 합시다. $c \in \ell^2(\mathbb{N})$이지만 $c(n)\,e_n$의 순서 없는 합은 $V$에 없습니다. 있다면 (4)의 (iii)에 의해 모든 좌표가 $2^{-n}$인 벡터여야 하는데, $V$의 원소는 유한 개의 점 밖에서 $0$입니다. (4)의 (i)에는 힐베르트 공간이라는 가정이 필요합니다.
:::

:::counterexample[조화급수의 부호를 번갈아 바꾼 것]
$X = \mathbb{R}$이고 $w(n) = \frac{(-1)^{n+1}}{n}$이면 $w(n)$의 급수는 [[alternating-series-test|교대급수 판정법]]에 의해 수렴합니다. 그러나 $w$는 절대합가능하지 않으므로 (1)의 (i)에 의해 $\mathbb{N}$ 위의 순서 없는 합이 없습니다. (1)의 (iv)의 거꾸로는 성립하지 않습니다.
:::

## 확인 질문

:::check[$E = \emptyset$이면 (4)와 (5)는 무엇을 말하는가?]
$\ell^2(\emptyset)$은 원소가 하나인 영공간이고, 공집합 위의 순서 없는 합은 $0_H$입니다. $\operatorname{span}_{\mathbb{K}} \emptyset = \{0_H\}$이므로 $M = \{0_H\}$이고 $\operatorname{proj}_M x = 0_H$입니다. 거리의 식은 $\lVert x \rVert^2 = \lVert x \rVert^2 - 0$이 됩니다.
:::

:::check[$\lVert x \rVert = 1$이고 $E$가 정규직교 집합일 때 $|\langle x, u \rangle| \ge \frac{1}{3}$인 $u \in E$는 많아야 몇 개인가?]
(3)의 (iii)에 $r = \frac{1}{3}$을 넣으면 $\frac{n}{9} \le 1$이므로 많아야 $9$개입니다. $\ell^2(\mathbb{N})$에서 $x = \frac{1}{3}(e_1 + \dots + e_9)$이면 $\lVert x \rVert = 1$이고 꼭 $9$개입니다.
:::
