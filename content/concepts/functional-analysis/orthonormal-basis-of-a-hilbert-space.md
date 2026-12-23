---
title: 힐베르트 공간의 정규직교 기저
title_en: Orthonormal Bases of a Hilbert Space
aliases: [힐베르트 기저, 정규직교 기저의 판정, 파스발 항등식(힐베르트 공간), 극대 정규직교 집합, Hilbert basis, orthonormal basis of a Hilbert space, maximal orthonormal set, Parseval's identity]
kind: theorem
field: functional-analysis
msc: ["46C05", "42C05", "03E25"]
level: undergrad
summary: 생성이 조밀한 정규직교 집합을 힐베르트 공간의 정규직교 기저로 정의하고, 직교 여공간이 영공간인 것, 더 큰 정규직교 집합이 없는 것, 모든 벡터가 계수의 순서 없는 합인 것, 파스발 항등식이 서로 같은 조건임을 증명한다. 유한차원에서는 선형대수의 정규직교 기저와 같은 것임을 보인다.
requires: [normed-space, hilbert-space, orthonormal-family, orthogonal-decomposition-of-a-hilbert-space, lp-space-on-a-set, absolutely-summable-scalar-function, bounded-linear-operator, space-of-bounded-operators, extension-from-a-dense-subspace, norms-on-finite-dimensional-spaces, orthonormal-basis, orthonormal-basis-of-complex-inner-product-space, orthonormal-list, orthogonality-in-complex-inner-product-space, orthonormal-basis-exists, complex-gram-schmidt-process, orthogonal-complement, complex-orthogonal-complement, basis-over-a-field, dimension-over-a-field, span-and-independence-over-a-field, finite-set, dense-subset, finitely-supported-and-null-functions, injective-surjective-bijective]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "2.2.1 Orthogonal vectors, 정규직교 기저의 정의와 Exercise 2.9 (p.45); 2.2.2 Fourier analysis and synthesis of a vector, Theorem 2.4 (pp.46–47); 3.1 Zorn’s lemma and some of its consequences, Proposition 3.1 (p.57)"
    checked: original
    note: "출처는 정규직교 기저를 더 큰 정규직교 모임으로 늘릴 수 없는 것으로 정의하고, 생성이 조밀한 것과 같다는 것을 Exercise 2.9 로 남긴다. 이 항목은 생성이 조밀하다는 쪽을 정의로 삼고 (1)에서 둘이 같음을 증명한다. Theorem 2.4 의 (i)과 (ii)가 정규직교 기저일 때의 (1)의 (d)와 (e)이다. 출처는 (ii)를 'Plancherel Isometry' 라 부른다. Proposition 3.1 은 무한차원 힐베르트 공간에 가산인 선형대수의 기저가 없다는 것으로, 정규직교 수열 e_m 의 1/m 배를 모두 더한 벡터가 생성에 들지 않는다는 논법을 쓴다. (4)의 (iii)이 같은 발상이고 계수만 다르다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "4.0.1 (p.8); 6.0.3 Proposition 의 (vi) (p.22)"
    checked: original
    note: "4.0.1 은 유한차원 내적공간의 정규직교 집합을 정규직교 기저로 늘릴 수 있고 직교 차원이 선형대수의 차원과 같다는 것을 선택 없이 얻는 사실로 적는다. (4)의 (ii)가 이에 해당한다. 6.0.3 의 (vi)은 ℓ²(X) 의 표준 정규직교 기저가 선형대수의 기저라는 조건을 X 가 Cohen-finite 라는 조건과 같은 것으로 증명한다. (4)의 (iii)을 E 가 무한집합일 때가 아니라 자연수의 집합에서 E 로 가는 단사가 있을 때로 적은 것은 이 때문이다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/l2Space.lean, HilbertBasis.hasSum_repr :441, dense_span :445, tsum_inner_mul_inner :467, tsum_norm_inner_sq :483, HilbertBasis.mk :584, mkOfOrthogonalEqBot :600"
    checked: original
    note: "정규직교 기저에 관한 전개, 생성의 조밀성, 내적 꼴과 노름 꼴의 파스발 항등식, 생성이 조밀하거나 직교 여공간이 영공간인 정규직교 모임에서 힐베르트 기저를 만드는 정의이다. 각각 (1)과 (2)에 해당한다. 이 라이브러리의 힐베르트 기저는 ℓ² 로 가는 전단사 사상으로 정의되어 있다."
  - ref: treil-linear-algebra-done-wrong
    loc: "Chapter 5, §2. Orthogonality. Orthogonal and orthonormal bases., 2.1소절 의 정의와 식 (2.2) (pp.127–128), Exercise 2.3 (pp.128–129)"
    checked: original
    note: "출처의 공간은 유한차원이고 내적은 이 항목처럼 첫째 자리에 대하여 선형이다. 출처의 정규직교 기저는 벡터의 열로, (4)의 (i)이 말하는 정규직교 기저인 열이다. 식 (2.2)는 계수가 내적이라는 것으로 (1)의 (d), Exercise 2.3 은 내적과 노름을 계수로 쓰는 식으로 (2)와 (1)의 (e)의 유한차원인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이고, 힐베르트 공간은 [[hilbert-space|힐베르트 공간]]의 것이다. 정규직교 집합, 순서 없는 합 $\sum_{u \in E}$, 계수함수 $\mathsf{C}_E x$, 유니터리 사상의 뜻은 [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 것이고, 부분집합의 생성 $\operatorname{span}_{\mathbb{K}} S$와 $S^\perp$, $\operatorname{proj}_M$은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]에서처럼 쓴다. $\ell^2(E)$는 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 것이다.

**정규직교 기저.** $H$가 $\mathbb{K}$ 위의 힐베르트 공간이라 하자. $H$의 정규직교 집합 $E$가 $H$의 **정규직교 기저**(orthonormal basis)인 것은 정확히 $\operatorname{span}_{\mathbb{K}} E$가 $H$에서 조밀할 때이다. 선형대수 강의의 정규직교 기저는 벡터의 열이고 [[orthonormal-basis|내적공간의 정규직교 기저]]와 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]]의 것이다. 둘을 구별해야 할 때는 이 항목의 것을 정규직교 기저인 집합, 선형대수의 것을 정규직교 기저인 열이라 한다. 둘의 관계는 (4)에 있다.

아래에서 $H$는 $\mathbb{K}$ 위의 힐베르트 공간이고 $E$는 $H$의 정규직교 집합이다.

1. (판정) 다음은 서로 같은 말이다.
   - (a) $E$는 $H$의 정규직교 기저이다.
   - (b) $E^\perp = \{0_H\}$이다. 곧 모든 $u \in E$에서 $\langle x, u \rangle = 0$인 $x \in H$는 $0_H$뿐이다.
   - (c) $E$는 극대이다. 곧 $E \subseteq E'$인 정규직교 집합 $E' \subseteq H$는 $E$뿐이다.
   - (d) 모든 $x \in H$에서 $x = \sum_{u \in E} \langle x, u \rangle u$이다.
   - (e) 모든 $x \in H$에서 $\lVert x \rVert^2 = \sum_{u \in E} |\langle x, u \rangle|^2$이다.
2. (**파스발 항등식**, Parseval's identity) $E$가 정규직교 기저이고 $x, y \in H$이면, $u$에서의 값이 $\langle x, u \rangle\, \overline{\langle y, u \rangle}$인 함수는 $E$에서 절대합가능하고
   $$
   \langle x, y \rangle = \sum_{u \in E} \langle x, u \rangle\, \overline{\langle y, u \rangle}
   $$
   이다.
3. (계수는 하나로 정해지고 마음대로 줄 수 있다) $E$가 정규직교 기저라 하자. $c : E \to \mathbb{K}$에 대하여, $c(u)\,u$의 순서 없는 합이 $x$인 $x \in H$가 있는 것은 정확히 $c \in \ell^2(E)$일 때이다. 이때 $x$는 하나뿐이고 모든 $u \in E$에서 $c(u) = \langle x, u \rangle$이다.
4. (유한차원과 선형대수의 기저)
   - (i) $b_1, \dots, b_n$이 $H$의 벡터의 열이라 하자. 이것이 정규직교 기저인 열인 것은 정확히, 항이 모두 서로 다르고 집합 $\{b_1, \dots, b_n\}$이 $H$의 정규직교 기저일 때이다. $n = 0$이면 두 조건은 모두 $H = \{0_H\}$라는 것이다.
   - (ii) $H$가 유한차원이고 $\dim_{\mathbb{K}} H = d$이면 $H$에 정규직교 기저가 있고, $H$의 정규직교 기저는 모두 원소를 $d$개 갖는다. 거꾸로 유한집합인 정규직교 기저가 있으면 $H$는 유한차원이다.
   - (iii) $E$가 정규직교 기저이고 단사 $a : \mathbb{N} \to E$가 있으면 $\operatorname{span}_{\mathbb{K}} E \ne H$이다. 더 자세히 $\sum_{n=1}^{\infty} 2^{-n} a(n)$은 $\operatorname{span}_{\mathbb{K}} E$에 들지 않는다.
5. (부분공간의 정규직교 기저를 모으기) 모든 정규직교 집합 $E$는 $\operatorname{span}_{\mathbb{K}} E$의 폐포인 힐베르트 공간의 정규직교 기저이다. $M$이 $H$의 닫힌 부분공간이고 $E_1$, $E_2$가 각각 힐베르트 공간 $M$, $M^\perp$의 정규직교 기저이면 $E_1 \cap E_2 = \emptyset$이고 $E_1 \cup E_2$는 $H$의 정규직교 기저이다.
6. (기저에서 정해지는 작용소) $E$가 정규직교 기저이고 $Y$가 $\mathbb{K}$ 위의 노름공간, $T, T' \in \mathscr{L}(H, Y)$라 하자. 모든 $x \in H$에서 $Tx = \sum_{u \in E} \langle x, u \rangle\, Tu$이다. 따라서 모든 $u \in E$에서 $Tu = T'u$이면 $T = T'$이다.
:::

:::english
The convention on scalars $\mathbb{K}$ is as in the entry on normed spaces, and Hilbert spaces are as in the entry on Hilbert spaces. Orthonormal sets, unordered sums $\sum_{u \in E}$, the coefficient function $\mathsf{C}_E x$ and the meaning of unitary maps are as in the entry on orthonormal sets and unordered sums. The linear span $\operatorname{span}_{\mathbb{K}} S$ of a subset, $S^\perp$ and $\operatorname{proj}_M$ are used as in the entry on orthogonal decomposition of a Hilbert space, and $\ell^2(E)$ is as in the entry on ℓᵖ spaces on a set.

**Orthonormal bases.** Let $H$ be a Hilbert space over $\mathbb{K}$. An orthonormal set $E$ in $H$ is an **orthonormal basis** of $H$ exactly when $\operatorname{span}_{\mathbb{K}} E$ is dense in $H$. In the linear algebra courses an orthonormal basis is a list of vectors, as in the entries on orthonormal bases of an inner product space and of a complex inner product space. When the two must be distinguished, we call the one in this entry a set that is an orthonormal basis and the one from linear algebra a list that is an orthonormal basis. Their relation is given in (4).

Below, $H$ is a Hilbert space over $\mathbb{K}$ and $E$ is an orthonormal set in $H$.

1. (Criteria) The following are equivalent.
   - (a) $E$ is an orthonormal basis of $H$.
   - (b) $E^\perp = \{0_H\}$, that is, the only $x \in H$ with $\langle x, u \rangle = 0$ for all $u \in E$ is $0_H$.
   - (c) $E$ is maximal, that is, the only orthonormal set $E' \subseteq H$ with $E \subseteq E'$ is $E$.
   - (d) $x = \sum_{u \in E} \langle x, u \rangle u$ for all $x \in H$.
   - (e) $\lVert x \rVert^2 = \sum_{u \in E} |\langle x, u \rangle|^2$ for all $x \in H$.
2. (**Parseval's identity**) If $E$ is an orthonormal basis and $x, y \in H$, then the function with value $\langle x, u \rangle\, \overline{\langle y, u \rangle}$ at $u$ is absolutely summable on $E$ and
   $$
   \langle x, y \rangle = \sum_{u \in E} \langle x, u \rangle\, \overline{\langle y, u \rangle}.
   $$
3. (Coefficients are unique and can be prescribed) Let $E$ be an orthonormal basis and $c : E \to \mathbb{K}$. There is an $x \in H$ that is the unordered sum of $c(u)\,u$ exactly when $c \in \ell^2(E)$. In that case $x$ is unique and $c(u) = \langle x, u \rangle$ for all $u \in E$.
4. (Finite dimension and bases in linear algebra)
   - (i) Let $b_1, \dots, b_n$ be a list of vectors of $H$. It is a list that is an orthonormal basis exactly when its terms are distinct and the set $\{b_1, \dots, b_n\}$ is an orthonormal basis of $H$. If $n = 0$, both conditions say that $H = \{0_H\}$.
   - (ii) If $H$ is finite-dimensional with $\dim_{\mathbb{K}} H = d$, then $H$ has an orthonormal basis, and every orthonormal basis of $H$ has $d$ elements. Conversely, if $H$ has a finite orthonormal basis, then $H$ is finite-dimensional.
   - (iii) If $E$ is an orthonormal basis and there is an injection $a : \mathbb{N} \to E$, then $\operatorname{span}_{\mathbb{K}} E \ne H$. More precisely, $\sum_{n=1}^{\infty} 2^{-n} a(n)$ does not belong to $\operatorname{span}_{\mathbb{K}} E$.
5. (Combining orthonormal bases of subspaces) Every orthonormal set $E$ is an orthonormal basis of the Hilbert space that is the closure of $\operatorname{span}_{\mathbb{K}} E$. If $M$ is a closed subspace of $H$ and $E_1$, $E_2$ are orthonormal bases of the Hilbert spaces $M$, $M^\perp$, then $E_1 \cap E_2 = \emptyset$ and $E_1 \cup E_2$ is an orthonormal basis of $H$.
6. (Operators are determined on a basis) Let $E$ be an orthonormal basis, $Y$ a normed space over $\mathbb{K}$ and $T, T' \in \mathscr{L}(H, Y)$. Then $Tx = \sum_{u \in E} \langle x, u \rangle\, Tu$ for all $x \in H$. Hence $Tu = T'u$ for all $u \in E$ implies $T = T'$.
:::

## 직관

정규직교 기저는 "빠진 방향이 없는" 정규직교 집합입니다. 빠진 방향이 없다는 말을 여러 가지로 할 수 있습니다. 모두에 수직인 벡터가 $0$뿐이라고 해도 되고, 단위벡터를 하나도 더 넣을 수 없다고 해도 되고, 그림자를 다시 더하면 원래 벡터가 된다고 해도 됩니다. 그림자의 제곱을 모두 더했을 때 길이의 제곱에서 모자라는 것이 없다고 해도 됩니다. (1)은 이 말들이 모두 같다고 말합니다.

선형대수의 기저에서는 유한 개의 일차결합으로 모든 벡터를 만들었습니다. 여기서는 유한 개로 얼마든지 가깝게 다가가기만 하면 됩니다. 유한차원에서는 부분공간이 모두 닫혀 있어서 두 요구가 같습니다. 무한차원에서는 (4)의 (iii)처럼 유한 개의 일차결합으로 닿지 못하는 벡터가 있을 수 있습니다.

(2)는 두 벡터의 내적을 좌표로 계산하는 익숙한 식입니다. 좌표의 개수가 무한해도 식의 모양은 그대로이고, 차례를 정하지 않아도 더할 수 있습니다.

이 항목은 주어진 정규직교 집합이 기저인지를 판정합니다. 모든 힐베르트 공간에 정규직교 기저가 있다는 것은 이 항목의 주장이 아닙니다.

## 증명

:::idea
$M$을 $\operatorname{span}_{\mathbb{K}} E$의 폐포라 하면, 앞 항목에 의해 계수로 다시 만든 벡터는 $\operatorname{proj}_M x$이고 베셀 부등식의 차이는 $\lVert x - \operatorname{proj}_M x \rVert^2$이다. 그래서 다섯 조건은 모두 $M = H$라는 말이다.
:::

:::hint
(c)가 아니면 $E$에 속하지 않는 단위벡터 $v$로서 $E$와 직교하는 것이 있다. 거꾸로 $E^\perp$에 영벡터가 아닌 $x$가 있으면 정규화해서 $E$에 넣어 보라.
:::

:::hint
(4)의 (iii)에서는 유한 개의 원소의 일차결합 $y$에 대하여 $\langle y, a(n) \rangle \ne 0$인 $n$이 유한 개뿐이라는 것을 쓰라.
:::

:::hint
(5)의 둘째 문장은 (1)의 (b)로 판정하라. $M$과도 $M^\perp$와도 직교하는 벡터는 무엇인가?
:::

:::proof
$M$을 $\operatorname{span}_{\mathbb{K}} E$의 폐포라 하자. (a)는 $M = H$라는 뜻이다.

**(1).** (a)와 (b)가 같다는 것은 힐베르트 공간의 직교분해의 (5)이다.

(b)이면 (c)이다. $E \subseteq E'$이고 $E'$이 정규직교 집합이며 $v \in E' - E$라 하자. 모든 $u \in E$에서 $v \ne u$이므로 $\langle v, u \rangle = 0$이고 $v \in E^\perp = \{0_H\}$이다. 이것은 $\lVert v \rVert = 1$과 어긋난다. 그러므로 $E' = E$이다.

(c)이면 (b)이다. $x \in E^\perp$이고 $x \ne 0_H$라 하자. $v = \lVert x \rVert^{-1} x$는 단위벡터이고 $E$의 모든 원소와 직교하므로 $E \cup \{v\}$는 정규직교 집합이다. $\langle v, v \rangle = 1$이므로 $v \notin E$이고, 이것은 (c)와 어긋난다.

앞 항목 정규직교 집합과 순서 없는 합의 (5)에 의해 모든 $x \in H$에서
$$
\begin{gathered}
\sum_{u \in E} \langle x, u \rangle u = \operatorname{proj}_M x, \\
\begin{aligned}
&\lVert x \rVert^2 - \sum_{u \in E} |\langle x, u \rangle|^2 \\
&\quad = \lVert x - \operatorname{proj}_M x \rVert^2
\end{aligned}
\end{gathered}
$$
이다. 그러므로 (d)와 (e)는 각각 모든 $x$에서 $x = \operatorname{proj}_M x$라는 것이고, 이것은 모든 $x$가 $M$에 든다는 것, 곧 (a)이다.

**(2).** (1)의 (d)에 의해 $x = \mathsf{U}_E \mathsf{C}_E x$이다. 앞 항목의 (4)의 (ii)에 의해
$$
\langle x, y \rangle = \langle \mathsf{U}_E \mathsf{C}_E x, y \rangle = \langle \mathsf{C}_E x, \mathsf{C}_E y \rangle
$$
이고, 오른쪽은 $\ell^2(E)$의 내적의 정의에 의해 구하는 합이다.

**(3).** 순서 없는 합이 있으면 앞 항목의 (4)의 (iii)에 의해 $c = \mathsf{C}_E x \in \ell^2(E)$이다. 거꾸로 $c \in \ell^2(E)$이면 그 (4)의 (i)이 합을 준다. 합은 많아야 하나이다.

**(4).** (i) 앞 항목의 (2)의 (i)에 의해, 열이 정규직교 열인 것은 정확히 항이 서로 다르고 집합 $B = \{b_1, \dots, b_n\}$이 정규직교 집합일 때이다. $\operatorname{span}_{\mathbb{K}} B$는 유한차원이므로 [[norms-on-finite-dimensional-spaces|유한차원 노름공간]]의 (3)에 의해 닫힌집합이다. 따라서 $B$의 생성이 조밀한 것은 정확히 생성이 $H$일 때이다. 정규직교 열은 일차독립이므로 생성이 $H$인 정규직교 열은 기저이고, 거꾸로 기저의 생성은 $H$이다. $n = 0$이면 빈 열과 공집합의 생성은 모두 $\{0_H\}$이다.

(ii) 유한차원 내적공간에는 길이 $d$인 정규직교 기저인 열이 있다([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (1), [[complex-gram-schmidt-process|복소 그람–슈미트 과정]]의 (6)). (i)에 의해 그 항들의 집합이 정규직교 기저이다. $E$가 정규직교 기저라 하자. $E$의 서로 다른 원소로 된 열은 정규직교 열이므로 길이가 $d$ 이하이다(정규직교 기저 항목의 (1), 실수와 복소수의 번호가 같다). 그래서 $E$는 유한집합이고, 원소를 늘어놓은 열은 (i)에 의해 정규직교 기저인 열이며 그 길이는 $d$이다. 거꾸로 유한집합 $E$가 정규직교 기저이면 (i)에 의해 $H$는 유한한 열의 생성이므로 유한차원이다.

(iii) $u = a(n)$이면 $c(u) = 2^{-n}$이고 $u \notin a(\mathbb{N})$이면 $c(u) = 0$인 함수 $c$는 $\ell^2(E)$의 원소이다. $x = \sum_{u \in E} c(u)\,u$라 하면 앞 항목의 (1)의 (iii)과 (iv)에 의해 $x = \sum_{n=1}^{\infty} 2^{-n} a(n)$이고, (3)에 의해 모든 $n$에서 $\langle x, a(n) \rangle = 2^{-n} \ne 0$이다. $y \in \operatorname{span}_{\mathbb{K}} E$이면 $y = \sum_{u \in F} b(u)\,u$인 유한집합 $F \subseteq E$와 $b : F \to \mathbb{K}$가 있고, $u \notin F$이면 $\langle y, u \rangle = 0$이다. $a$는 단사이므로 $a(n) \notin F$인 $n$이 있고, 거기서 $\langle y, a(n) \rangle = 0 \ne \langle x, a(n) \rangle$이다. 따라서 $x \ne y$이다.

**(5).** $M$은 닫힌 부분공간이므로 힐베르트 공간이고, $E$의 생성은 정의에 의해 $M$에서 조밀하다. 이제 $M$이 아무 닫힌 부분공간이고 $E_1$, $E_2$가 주어진 것과 같다고 하자. $E_1 \cap E_2$의 원소는 자기 자신과 직교하므로 영벡터이고, 단위벡터는 영벡터가 아니므로 $E_1 \cap E_2 = \emptyset$이다. $M$의 원소와 $M^\perp$의 원소는 직교하므로 $E_1 \cup E_2$는 정규직교 집합이다. $x \in H$가 $E_1 \cup E_2$와 직교한다고 하자. $M$은 $\operatorname{span}_{\mathbb{K}} E_1$의 폐포이고 $M^\perp$는 $\operatorname{span}_{\mathbb{K}} E_2$의 폐포이므로, 힐베르트 공간의 직교분해의 (1)의 (ii)에 의해 $x \in M^\perp$이고 $x \in (M^\perp)^\perp$이다. 그래서 $\langle x, x \rangle = 0$이고 $x = 0_H$이다. (1)의 (b)에 의해 $E_1 \cup E_2$는 정규직교 기저이다.

**(6).** (1)의 (d)에 앞 항목의 (1)의 (ii)를 쓰면 첫 등식이 나온다. 순서 없는 합은 많아야 하나이므로 둘째 문장이 따라온다.
:::

## 예시와 반례

:::example[ℓ² 의 다른 정규직교 기저]
$\ell^2(\mathbb{N})$에서 자연수 $n$마다
$$
\begin{aligned}
u_n &= \frac{1}{\sqrt{2}}(e_{2n-1} + e_{2n}), \\
v_n &= \frac{1}{\sqrt{2}}(e_{2n-1} - e_{2n})
\end{aligned}
$$
로 두면 $\{u_n\}$과 $\{v_n\}$을 합친 집합은 정규직교 집합입니다. $x$가 모두와 직교하면 모든 $n$에서 $x(2n-1) + x(2n) = 0$이고 $x(2n-1) - x(2n) = 0$이므로 $x = 0$입니다. (1)의 (b)에 의해 정규직교 기저입니다. 이 가운데 $v_1$ 하나만 빼도 $v_1$이 나머지 모두와 직교하므로 정규직교 기저가 아닙니다.
:::

:::example[파스발 항등식으로 구하는 합]
위의 기저로 $x(n) = 2^{-n}$과 $y(n) = 3^{-n}$의 내적을 계산해 봅시다. 바로 계산하면 $\sum_{n=1}^{\infty} 6^{-n} = \frac{1}{5}$입니다. 계수로 계산하면
$$
\begin{gathered}
\langle x, u_n \rangle \langle y, u_n \rangle = 6 \cdot 36^{-n}, \\
\langle x, v_n \rangle \langle y, v_n \rangle = 36^{-n}
\end{gathered}
$$
이고 $7 \sum_{n=1}^{\infty} 36^{-n} = \frac{7}{35} = \frac{1}{5}$로 같습니다.
:::

:::counterexample[방향 하나가 빠진 정규직교 집합]
$\ell^2(\mathbb{N})$에서 $E = \{e_n : n \ge 2\}$는 원소가 무한히 많은 정규직교 집합이지만 정규직교 기저가 아닙니다. $\langle e_1, e_n \rangle = 0$이므로 $e_1$의 계수는 모두 $0$이고, 파스발 항등식의 왼쪽은 $1$, 오른쪽은 $0$입니다.
:::

:::counterexample[완비가 아닌 내적공간의 극대 정규직교 집합]
$\ell^2(\mathbb{N})$에서 $a(n) = 2^{-n}$이라 하고, 힐베르트 공간이 아닌 $V = \mathrm{c}_{00}(\mathbb{N})$에서 $n \ge 2$마다
$$
\begin{gathered}
A_n = \sum_{k=1}^{n-1} 4^{-k}, \\
v_n = 2^{-n} \sum_{k=1}^{n-1} 2^{-k} e_k - A_n e_n
\end{gathered}
$$
으로 둡시다. $\langle v_n, a \rangle = 2^{-n} A_n - 2^{-n} A_n = 0$입니다. $n < m$이면 $v_m$의 처음 $m - 1$개 좌표는 $a$의 $2^{-m}$배이므로 $\langle v_n, v_m \rangle = 2^{-m} \langle v_n, a \rangle = 0$입니다. 그래서 $v_n$을 정규화한 벡터 전체 $E$는 $V$의 정규직교 집합입니다.

$x \in V$가 $E$와 직교하면 $A_n x(n) = 2^{-n} \sum_{k=1}^{n-1} 2^{-k} x(k)$이고, 귀납하면 모든 $n$에서 $x(n) = 2x(1) \cdot 2^{-n}$입니다. $x$는 유한 개의 점 밖에서 $0$이므로 $x = 0$입니다. 곧 $E$는 $V$에서 (b)와 (c)를 만족합니다. 그런데 $\operatorname{span}_{\mathbb{K}} E$의 폐포는 $a$와 직교하는 벡터로만 이루어져 있고 $\langle e_1, a \rangle = \frac{1}{2}$이므로, 생성은 $V$에서 조밀하지 않습니다. (1)에는 $H$가 힐베르트 공간이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[$E$가 정규직교 기저이고 $E' \subseteq E$가 진부분집합이면 $E'$도 정규직교 기저일 수 있는가?]
아닙니다. $u \in E - E'$이면 $u$는 $E'$의 모든 원소와 직교하고 $u \ne 0_H$이므로 (1)의 (b)가 $E'$에서 깨집니다. (1)의 (c)로 보아도 $E'$은 더 큰 정규직교 집합 $E$에 포함되므로 극대가 아닙니다.
:::

:::check[$H = \{0_H\}$의 정규직교 기저는 무엇인가?]
공집합입니다. $H$에는 단위벡터가 없으므로 정규직교 집합은 $\emptyset$뿐이고, 그 생성은 $\{0_H\} = H$입니다. (1)의 (d)는 $0_H = 0_H$이고 (e)는 $0 = 0$입니다.
:::
