---
title: 모노이드
title_en: Monoid
aliases: [모노이드 준동형, 모노이드 동형사상, 가역원, 곱셈 모노이드, monoid, monoid homomorphism, monoid isomorphism, invertible element, multiplicative monoid]
kind: definition
field: category-theory
msc: ["20M99"]
level: undergrad
summary: 모노이드는 결합적이고 항등원을 갖는 이항연산이 주어진 집합이다. 모노이드 준동형은 연산과 항등원을 지키는 함수이다. 군, 정수의 덧셈과 곱셈, 함수의 합성, 환의 곱셈이 모노이드를 이루고, 준동형의 합성과 동형사상의 역함수가 준동형이며, 가역원 전체가 군을 이루고 준동형이 가역원을 가역원으로 보낸다는 것을 보인다.
requires: [set, cartesian-product, function, function-composition, composition-is-associative, inverse-function, injective-surjective-bijective, bijective-iff-inverse-is-a-function, composition-preserves-injectivity-and-surjectivity, binary-operation, well-ordering-principle, group, group-homomorphism, ring, field]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.1절 Categories, Examples 1.1.8(d), p.15. 준동형은 1.2절 Functors, Example 1.2.7, pp.21–22. 가역원 전체는 2.1절 Definition and examples, Examples 2.1.3(d), p.45
    checked: original
    note: "출처 Examples 1.1.8(d)(p.15)는 모노이드를 'a set equipped with an associative binary operation and a two-sided unit element' 라 하고, 예로 집합 X 위의 함수 X → X 전체와 합성(단위원은 항등함수), (N, +, 0), (N, ·, 1) 을 든다. 출처의 N = {0, 1, 2, …} 은 이 사이트의 ℤ_{≥0} 이다(이 사이트의 ℕ 은 1 부터이다). 이 항목은 결합법칙과 항등원을 추상대수의 이항연산 항목의 뜻으로 쓰고 모노이드를 쌍 (M, ∗) 로 적는다. 출처 Example 1.2.7(pp.21–22)은 대상이 하나인 두 범주 사이의 함자가 'a function F : G → H such that F(g′g) = F(g′)F(g) for all g′, g ∈ G, and F(1) = 1' 과 같다고 하고 이것을 모노이드의 준동형이라 부른다. 이 항목의 준동형의 정의는 그 두 조건이다. 출처 Examples 2.1.3(d)(p.45)는 모노이드 M 에서 'the submonoid of M consisting of all the invertible elements' 를 군으로 쓴다. 이 항목의 (5)의 M^× 가 그것이다. 예시 '함수 전체의 모노이드의 가역원'은 출처 Examples 1.1.8(d)(p.15)가 나란히 드는 X → X 함수 전체의 모노이드와 전단사 전체의 군과 같은 대상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
이항연산, 결합법칙, 항등원, 역원, 닫힌 부분집합과 제한한 연산은 [[binary-operation|이항연산]]의 것이고, 군과 군 준동형은 [[group|군]]과 [[group-homomorphism|군 준동형]]의 것이다.

**모노이드.** $M$이 [[set|집합]]이고 $\ast$가 $M$ 위의 이항연산일 때, 순서쌍 $(M, \ast)$가 **모노이드**(monoid)인 것은 정확히 $\ast$가 결합법칙을 만족하고 항등원을 가질 때이다. [[binary-operation|이항연산]]의 (1)에 의해 항등원은 하나뿐이고, 이것을 $(M, \ast)$의 **항등원**이라 하며 $e$로, 여러 모노이드를 함께 다룰 때는 $e_M$으로 쓴다. 연산이 문맥에서 분명하면 $(M, \ast)$를 "모노이드 $M$"이라 부르고, $a \ast b$를 $ab$로 줄여 쓰며, 결합법칙에 의해 $(ab)c = a(bc)$를 $abc$로 쓴다.

**준동형.** $(M, \ast)$와 $(N, \star)$가 모노이드라 하자. [[function|함수]] $\varphi : M \to N$이 $M$에서 $N$으로의 **모노이드 준동형**(monoid homomorphism)인 것은 정확히 다음 두 조건이 성립할 때이다.

- 모든 $a, b \in M$에서 $\varphi(a \ast b) = \varphi(a) \star \varphi(b)$이다.
- $\varphi(e_M) = e_N$이다.

모노이드 준동형 $\varphi : M \to N$이 [[injective-surjective-bijective|전단사]]이면 **모노이드 동형사상**(monoid isomorphism)이라 한다.

**가역원.** 모노이드 $M$의 원소 $a$가 **가역원**(invertible element)인 것은 정확히 $a$가 $M$의 연산에 대한 역원을 가질 때이다. [[binary-operation|이항연산]]의 (2)에 의해 그 역원은 하나뿐이고, 이것을 $a^{-1}$로 쓴다. $M$의 가역원 전체의 집합을 $M^{\times}$로 쓴다.

다음이 성립한다. $(M, \ast)$, $(N, \star)$, $(P, \diamond)$는 모노이드이다.

1. (군) 군 $(G, \ast)$는 모노이드이고, 모노이드로서의 항등원은 군의 항등원이다. $G$와 $G'$이 군이면 함수 $\varphi : G \to G'$이 모노이드 준동형인 것은 정확히 군 준동형일 때이다.
2. (예)
   - (i) $\mathbb{Z}_{\geq 0} = \{n \in \mathbb{Z} : n \geq 0\}$은 정수의 덧셈에 대해 닫혀 있고, 덧셈을 $\mathbb{Z}_{\geq 0}$으로 제한한 연산으로 $(\mathbb{Z}_{\geq 0}, +)$는 항등원이 $0$인 모노이드이다. $(\mathbb{Z}, +)$도 항등원이 $0$인 모노이드이다.
   - (ii) 정수의 곱셈으로 $(\mathbb{Z}, \cdot)$는 항등원이 $1$인 모노이드이다.
   - (iii) $A$가 집합이고 $\mathcal{F}$가 $A$에서 $A$로의 함수 전체의 집합이면, [[binary-operation|이항연산]]의 (5)의 합성으로 $(\mathcal{F}, \circ)$는 항등원이 항등함수 $i_A$인 모노이드이다.
   - (iv) $(R, +, \cdot)$가 곱셈의 항등원 $1$을 갖는 [[ring|환]]이면(영환도 된다) $(R, \cdot)$는 항등원이 $1$인 모노이드이다. 이것을 $R$의 **곱셈 모노이드**라 한다.
   - (v) $x$가 대상이면 $\{x\}$ 위의 하나뿐인 이항연산 $x \ast x = x$로 $(\{x\}, \ast)$는 모노이드이고 항등원은 $x$이다. 공집합 위의 어떤 이항연산 $\ast$에 대해서도 $(\emptyset, \ast)$는 모노이드가 아니다.
3. (항등함수와 합성) [[inverse-function|항등함수]] $i_M : M \to M$은 모노이드 준동형이다. $\varphi : M \to N$과 $\psi : N \to P$가 모노이드 준동형이면 [[function-composition|합성]] $\psi \circ \varphi : M \to P$도 모노이드 준동형이다.
4. (동형사상) $\varphi : M \to N$이 모노이드 동형사상이면 [[inverse-function|역함수]] $\varphi^{-1} : N \to M$도 모노이드 동형사상이다. 모노이드 동형사상의 합성은 모노이드 동형사상이고 $i_M$은 모노이드 동형사상이다.
5. (가역원)
   - (i) $e_M \in M^{\times}$이고 $e_M^{-1} = e_M$이다. $a, b \in M^{\times}$이면 $a^{-1} \in M^{\times}$, $(a^{-1})^{-1} = a$이고 $ab \in M^{\times}$, $(ab)^{-1} = b^{-1}a^{-1}$이다.
   - (ii) $M^{\times}$는 $\ast$에 대해 닫혀 있고, $\ast$를 $M^{\times}$로 제한한 연산으로 $(M^{\times}, \ast)$는 항등원이 $e_M$인 군이다. 이 군에서 $a$의 역원은 $a^{-1}$이다.
   - (iii) $(M, \ast)$가 군인 것은 정확히 $M^{\times} = M$일 때이다.
   - (iv) $\varphi : M \to N$이 모노이드 준동형이고 $a \in M^{\times}$이면 $\varphi(a) \in N^{\times}$이고 $\varphi(a^{-1}) = \varphi(a)^{-1}$이다.
:::

:::english
Binary operations, associativity, identity elements, inverses, closed subsets and restricted operations are those of the item on binary operations; groups and group homomorphisms are those of the items on groups.

**Monoid.** Let $M$ be a set and $\ast$ a binary operation on $M$. The ordered pair $(M, \ast)$ is a **monoid** exactly when $\ast$ is associative and has an identity element. By uniqueness of identities this identity is unique; it is called the **identity** of $(M, \ast)$ and written $e$, or $e_M$ when several monoids are involved. When the operation is clear we speak of "the monoid $M$", write $ab$ for $a \ast b$, and write $abc$ for $(ab)c = a(bc)$.

**Homomorphisms.** Let $(M, \ast)$ and $(N, \star)$ be monoids. A function $\varphi : M \to N$ is a **monoid homomorphism** from $M$ to $N$ exactly when $\varphi(a \ast b) = \varphi(a) \star \varphi(b)$ for all $a, b \in M$ and $\varphi(e_M) = e_N$. A bijective monoid homomorphism is a **monoid isomorphism**.

**Invertible elements.** An element $a$ of a monoid $M$ is **invertible** exactly when it has an inverse for the operation of $M$. This inverse is unique and written $a^{-1}$. The set of invertible elements of $M$ is written $M^{\times}$.

The following hold, where $(M, \ast)$, $(N, \star)$ and $(P, \diamond)$ are monoids.

1. (Groups) A group $(G, \ast)$ is a monoid whose identity is the identity of the group. If $G$ and $G'$ are groups, a function $\varphi : G \to G'$ is a monoid homomorphism exactly when it is a group homomorphism.
2. (Examples)
   - (i) $\mathbb{Z}_{\geq 0} = \{n \in \mathbb{Z} : n \geq 0\}$ is closed under addition of integers, and with the restricted operation $(\mathbb{Z}_{\geq 0}, +)$ is a monoid with identity $0$. Also $(\mathbb{Z}, +)$ is a monoid with identity $0$.
   - (ii) With multiplication of integers, $(\mathbb{Z}, \cdot)$ is a monoid with identity $1$.
   - (iii) If $A$ is a set and $\mathcal{F}$ is the set of all functions $A \to A$, then with composition $(\mathcal{F}, \circ)$ is a monoid whose identity is the identity function $i_A$.
   - (iv) If $(R, +, \cdot)$ is a ring with a multiplicative identity $1$ (the zero ring allowed), then $(R, \cdot)$ is a monoid with identity $1$, called the **multiplicative monoid** of $R$.
   - (v) If $x$ is an object, then $(\{x\}, \ast)$ with the only binary operation $x \ast x = x$ is a monoid with identity $x$. For no binary operation $\ast$ on the empty set is $(\emptyset, \ast)$ a monoid.
3. (Identities and composites) The identity function $i_M : M \to M$ is a monoid homomorphism. If $\varphi : M \to N$ and $\psi : N \to P$ are monoid homomorphisms, so is the composite $\psi \circ \varphi : M \to P$.
4. (Isomorphisms) If $\varphi : M \to N$ is a monoid isomorphism, then the inverse function $\varphi^{-1} : N \to M$ is also a monoid isomorphism. Composites of monoid isomorphisms are monoid isomorphisms, and $i_M$ is a monoid isomorphism.
5. (Invertible elements)
   - (i) $e_M \in M^{\times}$ and $e_M^{-1} = e_M$. If $a, b \in M^{\times}$, then $a^{-1} \in M^{\times}$ with $(a^{-1})^{-1} = a$, and $ab \in M^{\times}$ with $(ab)^{-1} = b^{-1}a^{-1}$.
   - (ii) $M^{\times}$ is closed under $\ast$, and with the restricted operation $(M^{\times}, \ast)$ is a group with identity $e_M$, in which the inverse of $a$ is $a^{-1}$.
   - (iii) $(M, \ast)$ is a group exactly when $M^{\times} = M$.
   - (iv) If $\varphi : M \to N$ is a monoid homomorphism and $a \in M^{\times}$, then $\varphi(a) \in N^{\times}$ and $\varphi(a^{-1}) = \varphi(a)^{-1}$.
:::

## 직관

모노이드는 "역원을 요구하지 않는 군"입니다. 군이 되돌릴 수 있는 변환들의 모임이라면, 모노이드는 되돌릴 수 없는 것도 포함한 변환들의 모임입니다. 집합 $A$ 위의 함수 전체와 합성((2)의 (iii))이 대표적인 예입니다. $A$의 원소가 둘 이상이면 상수함수처럼 되돌릴 수 없는 함수도 원소로 들어 있습니다.

준동형의 둘째 조건 $\varphi(e_M) = e_N$은 군에서는 첫째 조건에서 따라 나오지만([[group-homomorphism|군 준동형]]의 (1)), 모노이드에서는 따로 요구해야 합니다. 군에서 그것을 끌어내는 계산은 $\varphi(e)\varphi(e) = \varphi(e)$의 양쪽에 $\varphi(e)^{-1}$을 곱하는 것인데, 모노이드에서는 $\varphi(e)$가 역원을 갖는다는 보장이 없기 때문입니다(아래 반례).

(5)는 모노이드 안에 군이 하나 들어 있다는 것입니다. 되돌릴 수 있는 원소만 모으면 군이 되고, 준동형은 되돌릴 수 있는 원소를 되돌릴 수 있는 원소로 보냅니다. 여기서도 $\varphi(e_M) = e_N$이 쓰입니다. $\varphi(a)\varphi(a^{-1}) = \varphi(e_M)$이 $N$의 항등원이어야 $\varphi(a^{-1})$이 $\varphi(a)$의 역원이 됩니다.

:::remark[(1)과 (2)의 증명]
(1) [[group|군]]의 조건 (1), (2)가 모노이드의 두 조건이고, 두 항등원은 같은 연산의 항등원이므로 [[binary-operation|이항연산]]의 (1)에 의해 같다. 모노이드 준동형이면 첫째 조건이 군 준동형의 정의이다. 거꾸로 군 준동형이면 [[group-homomorphism|군 준동형]]의 (1)에 의해 $\varphi(e) = e'$이므로 둘째 조건도 성립한다.

(2) (i) $a, b \in \mathbb{Z}_{\geq 0}$이면 $0 \le a$에서 [[well-ordering-principle|정렬 원리]]의 (Z7)에 의해 $b = 0 + b \le a + b$이고, $0 \le b$와 (Z6)에 의해 $0 \le a + b$이다. 따라서 $\mathbb{Z}_{\geq 0}$은 덧셈에 대해 닫혀 있다. $0 \in \mathbb{Z}_{\geq 0}$이므로 [[binary-operation|이항연산]]의 (3)의 (i), (ii)와 (4)에 의해 제한한 연산은 결합적이고 $0$이 항등원이다. $(\mathbb{Z}, +)$와 (ii)는 [[binary-operation|이항연산]]의 (4)이다. (iii)은 [[binary-operation|이항연산]]의 (5)이다. (iv) [[ring|환]]의 정의에서 곱셈은 결합적이고, $1$은 곱셈의 항등원이다. (v) $\{x\}$ 위의 이항연산이 하나뿐이고 결합적이며 $x$가 항등원이라는 것은 [[group|군]]의 (5)이다. 공집합에는 원소가 없으므로 항등원도 없다.
:::

:::remark[(3)과 (4)의 증명]
(3) $i_M(a \ast b) = a \ast b = i_M(a) \ast i_M(b)$이고 $i_M(e_M) = e_M$이다. $\varphi$와 $\psi$가 준동형이면 $a, b \in M$에서
$$
\begin{aligned}
(\psi \circ \varphi)(a \ast b) &= \psi(\varphi(a) \star \varphi(b)) \\
&= \psi(\varphi(a)) \diamond \psi(\varphi(b))
\end{aligned}
$$
이고 $(\psi \circ \varphi)(e_M) = \psi(e_N) = e_P$이다.

(4) [[bijective-iff-inverse-is-a-function|전단사와 역함수]]에 의해 $\varphi^{-1} : N \to M$은 전단사 함수이고 $\varphi \circ \varphi^{-1} = i_N$, $\varphi^{-1} \circ \varphi = i_M$이다. $x, y \in N$이라 하고 $a = \varphi^{-1}(x)$, $b = \varphi^{-1}(y)$로 두면 $\varphi(a \ast b) = \varphi(a) \star \varphi(b) = x \star y$이므로, 양쪽에 $\varphi^{-1}$을 적용하여 $\varphi^{-1}(x \star y) = a \ast b = \varphi^{-1}(x) \ast \varphi^{-1}(y)$이다. 또 $\varphi(e_M) = e_N$이므로 $\varphi^{-1}(e_N) = e_M$이다. 합성은 (3)과 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 지킨다]]에서, $i_M$은 (3)과 $i_M$이 전단사라는 것에서 나온다.
:::

:::remark[(5)의 증명]
(i) $e_M e_M = e_M$이므로 $e_M$은 자기 자신의 역원이다. $a a^{-1} = a^{-1} a = e_M$은 $a$가 $a^{-1}$의 역원이라는 말이기도 하므로 $a^{-1} \in M^{\times}$이고, 역원의 유일성에 의해 $(a^{-1})^{-1} = a$이다. 결합법칙에 의해
$$
\begin{aligned}
(ab)(b^{-1}a^{-1}) &= a(bb^{-1})a^{-1} \\
&= a e_M a^{-1} \\
&= aa^{-1} = e_M
\end{aligned}
$$
이고 같은 방법으로 $(b^{-1}a^{-1})(ab) = e_M$이다. 따라서 $ab \in M^{\times}$이고 $(ab)^{-1} = b^{-1}a^{-1}$이다.

(ii) (i)에 의해 $M^{\times}$는 $\ast$에 대해 닫혀 있다. [[binary-operation|이항연산]]의 (3)의 (i), (ii), (iii)에 의해 제한한 연산은 결합적이고, $e_M \in M^{\times}$가 항등원이며, $a \in M^{\times}$의 역원 $a^{-1}$이 $M^{\times}$에 속하므로(i) 제한한 연산에 대해서도 $a^{-1}$이 $a$의 역원이다. 따라서 $(M^{\times}, \ast)$는 [[group|군]]이다.

(iii) $(M, \ast)$가 군이면 군의 조건 (3)에 의해 모든 원소가 역원을 가지므로 $M^{\times} = M$이다. 거꾸로 $M^{\times} = M$이면 모든 원소가 역원을 가지므로 군의 세 조건이 성립한다.

(iv) $\varphi(a)\varphi(a^{-1}) = \varphi(aa^{-1}) = \varphi(e_M) = e_N$이고 같은 방법으로 $\varphi(a^{-1})\varphi(a) = e_N$이다. 따라서 $\varphi(a^{-1})$은 $\varphi(a)$의 역원이고 $\varphi(a) \in N^{\times}$, $\varphi(a)^{-1} = \varphi(a^{-1})$이다.
:::

## 예시와 반례

:::example[정수의 곱셈 모노이드의 가역원]
$(\mathbb{Z}, \cdot)$의 가역원은 $1$과 $-1$뿐입니다. $1 \cdot 1 = 1$, $(-1)(-1) = 1$이므로 둘은 가역원입니다. 거꾸로 $ab = 1$인 정수 $a$, $b$가 있으면 [[field|체]]의 (2)의 (i), 곧 $\mathbb{Z}^{\times} = \{1, -1\}$에 의해 $a \in \{1, -1\}$입니다. 따라서 $(\mathbb{Z}, \cdot)^{\times} = \{1, -1\}$이고, (5)의 (ii)에 의해 이것은 곱셈으로 군입니다. $(\mathbb{Z}, \cdot)$는 군이 아닙니다. $0$이 가역원이 아니기 때문입니다($0 \cdot b = 0 \ne 1$).
:::

:::example[함수 전체의 모노이드의 가역원]
(2)의 (iii)의 모노이드 $(\mathcal{F}, \circ)$에서 $f$가 가역원인 것은 정확히 $f \circ g = i_A$이고 $g \circ f = i_A$인 $g \in \mathcal{F}$가 있을 때입니다. [[bijective-iff-inverse-is-a-function|전단사와 역함수]]에 의해 이것은 정확히 $f$가 전단사일 때이고, 그때 $f^{-1}$은 역함수입니다. 따라서 $\mathcal{F}^{\times}$는 $A$에서 $A$로의 전단사 전체이고, (5)의 (ii)에 의해 합성으로 군입니다. $A = \{1, 2\}$이면 $\mathcal{F}$의 원소는 넷이고 그중 전단사는 $i_A$와 $\{(1, 2), (2, 1)\}$의 둘입니다.
:::

:::counterexample[곱셈은 지키지만 항등원을 지키지 않는 함수]
$M = \{0, 1\}$은 정수의 곱셈에 대해 닫혀 있고 $1 \in M$이므로, 제한한 연산으로 $(M, \cdot)$는 항등원이 $1$인 모노이드입니다([[binary-operation|이항연산]]의 (3)). 모든 $a \in M$에서 $\varphi(a) = 0$인 함수 $\varphi : M \to M$은 $\varphi(ab) = 0 = 0 \cdot 0 = \varphi(a)\varphi(b)$를 만족하지만 $\varphi(1) = 0 \ne 1$이므로 모노이드 준동형이 아닙니다. 이 $\varphi$는 가역원 $1$을 가역원이 아닌 $0$으로 보냅니다. 모노이드 준동형의 정의에서 항등원의 조건을 빼면 (5)의 (iv)가 깨집니다.
:::

## 확인 질문

:::check[(ℤ_{≥0}, +) 의 가역원은 무엇인가?]
$0$ 하나뿐입니다. $a + b = 0$이고 $a, b \geq 0$이면 $a \le a + b = 0$이므로 $a \le 0$이고 $0 \le a$와 함께 $a = 0$입니다([[well-ordering-principle|정렬 원리]]의 (L2)). $0 + 0 = 0$이므로 $0$은 가역원입니다. 같은 집합이라도 연산을 $(\mathbb{Z}, +)$로 넓히면 모든 원소가 역원을 갖습니다. 가역원은 모노이드에 따라 정해집니다.
:::

:::check[군 G 에서 모노이드 M 으로의 모노이드 준동형 φ 의 상은 어디에 들어가는가?]
$M^{\times}$에 들어갑니다. $G$의 모든 원소는 가역원이므로((5)의 (iii)) (5)의 (iv)에 의해 $\varphi(G) \subseteq M^{\times}$입니다.
:::
