---
title: 위수가 가장 큰 원소의 순환 부분군을 떼어 내기
title_en: Splitting Off the Cyclic Subgroup of an Element of Maximal Order
aliases: [순환 부분군 떼어 내기, 위수가 가장 큰 원소, element of maximal order, splitting off a cyclic subgroup]
kind: theorem
field: group-theory
msc: ["20K01"]
level: undergrad
summary: "유한 아벨군 G에서 위수가 가장 큰 원소 a는 모든 원소의 위수가 그 위수 m을 나누는 원소이고, ⟨a⟩와 교집합이 {e}이며 ⟨a⟩와의 곱이 G인 부분군 K가 있다. 따라서 G는 ⟨a⟩와 K의 내부 직곱이고 G ≅ ℤ_m × K이다. ⟨a⟩ 밖의 원소 가운데 위수가 가장 작은 것의 위수는 m을 나누는 소수이다."
requires: [set, subset, finite-set, number-of-elements-is-unique, subset-of-finite-set, strong-induction, prime-number, well-ordering-principle, divisibility, greatest-common-divisor, least-common-multiple, integer-cancellation, prime-factorization-exists, finite-product, group, subgroup, subgroup-examples, number-groups, integers-modulo-n, power-in-a-group, laws-of-exponents, order-of-an-element, cyclic-subgroup, order-of-cyclic-subgroup, order-of-a-power, subgroups-of-finite-cyclic-group, lagrange-theorem, left-coset, normal-subgroup, quotient-group, subgroups-of-a-quotient-group, product-of-subsets-of-a-group, group-isomorphism, classification-of-cyclic-groups, external-direct-product, internal-direct-product, finite-multiplicative-subgroup-is-cyclic]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, Lemma 13.9 와 증명 (p.161–162), 기본정리의 증명 문단 (p.162); 9.4 Exercises, 연습문제 16(a) (p.122); 3.3절 Subgroups, Example 3.28 (p.39)"
    checked: original
    note: "출처 Lemma 13.9(p.161)는 유한 아벨 p-군 G 에서 '위수가 극대(maximal order)인' g 에 대해 G ≅ ⟨g⟩ × H 인 부분군 H 가 있다고 진술한다. 출처는 'maximal order' 를 이 보조정리와 그 증명, 기본정리의 증명 문단(p.161–162)에서만 쓰고 정의하지 않는다(검색어 'maximal order', 'maximal', 'largest order'). 이 항목은 일반 유한 아벨군에서 진술하고 위수가 가장 큰 원소를 정의한 뒤 (1)로 다른 꼴과 맞춘다. 증명의 뼈대(⟨g⟩ 밖에서 위수가 가장 작은 원소 h 를 잡아 h^p ∈ ⟨g⟩ 로부터 위수가 p 인 원소를 만들고, H = ⟨h⟩ 로 나눈 몫군에 귀납 가정을 쓴 뒤 대응 정리로 되돌리는 것)는 출처와 같다. 출처의 증명(p.161–162, PDF 쪽 그림으로 확인)과 다른 점: (가) 출처는 마지막에 'It follows that G = ⟨g⟩K implies that G ≅ ⟨g⟩ × K' 라고 적고 G = ⟨g⟩K 를 보이지 않는다. 이 항목은 증명의 (다)에서 그것을 보인다. (나) 출처는 귀납 가정을 G/H ≅ ⟨gH⟩ × K/H 라는 동형으로 얻고 다음 줄에서 ⟨gH⟩ ∩ K/H = {H} 를 쓴다. 이 항목은 귀납할 명제를 (3)처럼 교집합과 곱의 꼴로 두어 그 둘을 함께 넘긴다. (다) 출처는 |G| = pⁿ 의 n 에 대한 귀납을 n = 1 에서 시작하고, 이 항목은 원소의 개수에 대한 강한 귀납으로 원소가 하나인 군도 다룬다. (라) 출처는 G 가 p-군이라는 것으로 모든 원소 a 에서 a^{p^m} = e 를 얻고, 이 항목은 그 자리를 '모든 원소의 위수가 m 을 나눈다'로 바꾸며 그 성질은 (1)과 '유한체의 곱셈군의 유한 부분군은 순환군' 항목의 (2)에서 가져온다. (마) 출처의 기본정리 증명 문단(p.162)은 이 보조정리를 p-군이 아닌 유한 아벨군 G 에 쓴다. 이 항목의 진술은 처음부터 일반 유한 아벨군이므로 그 문단의 쓰임이 정당화된다. (2)의 '최소 위수는 소수'는 출처 증명에서 |H| = p 를 보이는 부분에 해당하고, 출처는 그 소수가 p 라는 것을 p-군이라는 것으로 얻는다. 예시 '$\\mathbb{Z}_4 \\times \\mathbb{Z}_6$에서 떼어 내기'의 군 ℤ₄ × ℤ₆ 은 출처 연습문제 9.4.16(a)(p.122, 원소 (3, 4) 의 위수를 구하라)의 군과 같다. 반례 '$\\mathbb{Z}_4$의 원소 $[2]$'가 쓰는 ℤ₄ 의 부분군 {0, 2} 는 출처 Example 3.28(p.39)이 ℤ₄ 의 자명하지 않은 진부분군으로 든 것과 같다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(떼어 내기 (2)의 조건, 'invariant factor' 등이 출처에 없음을 직접 검색, 예의 불변 인자·기본 인자 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$가 유한 [[group|군]]이고 아벨군이며 $e$가 그 항등원이라 하자. 원소의 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]], $\langle a \rangle$는 [[cyclic-subgroup|순환 부분군]], 부분집합의 곱 $\langle a \rangle K$는 [[product-of-subsets-of-a-group|부분집합의 곱]], 내부 직곱은 [[internal-direct-product|내부 직곱]], 직곱은 [[external-direct-product|두 군의 직곱]], 동형과 $\cong$은 [[group-isomorphism|군의 동형]], $(\mathbb{Z}_m, +)$는 [[number-groups|수로 이루어진 군]]의 것이다. $G$가 유한군이므로 원소의 위수의 (6)에 의해 $G$의 모든 원소의 위수는 유한하다. $a \in G$가 $G$의 **위수가 가장 큰 원소**(element of maximal order)인 것은 정확히 모든 $b \in G$에서 $\operatorname{ord}(b) \le \operatorname{ord}(a)$일 때이다.

1. (위수가 가장 큰 원소) $a \in G$에 대하여, $a$가 위수가 가장 큰 원소인 것은 정확히 모든 $b \in G$에서 $\operatorname{ord}(b) \mid \operatorname{ord}(a)$일 때이다. 위수가 가장 큰 원소는 있다.

(2)–(4)에서 $a$는 $G$의 위수가 가장 큰 원소이고 $m = \operatorname{ord}(a)$이다.

2. (밖에서 위수가 가장 작은 원소) $G \ne \langle a \rangle$이면 $D = \{\operatorname{ord}(x) : x \in G,\ x \notin \langle a \rangle\}$는 $\mathbb{N}$의 공집합이 아닌 부분집합이고, 그 최소 원소 $q$는 소수이며 $q \mid m$이다. 곧 $\langle a \rangle$ 밖의 원소 가운데 위수가 가장 작은 것의 위수는 $m$을 나누는 소수이다.
3. (떼어 내기) $\langle a \rangle \cap K = \{e\}$이고 $\langle a \rangle K = G$인 $G$의 부분군 $K$가 있다.
4. ($K$의 성질) (3)의 성질을 가진 $G$의 부분군 $K$마다 다음이 성립한다. $G$는 $\langle a \rangle$와 $K$의 내부 직곱이고, $G \cong \mathbb{Z}_m \times K$이며 $G \cong K \times \mathbb{Z}_m$이다. $K$는 유한 아벨군이고 $|G| = m \cdot |K|$이며, $K$의 모든 원소의 위수는 $m$을 나눈다.
:::

:::english
Let $G$ be a finite abelian group with identity $e$. The order $\operatorname{ord}$ of an element, $\langle a \rangle$, the product $\langle a \rangle K$ of subsets, internal direct products, direct products, isomorphism and $\cong$, and $(\mathbb{Z}_m, +)$ are as in the corresponding entries. Since $G$ is finite, every element of $G$ has finite order by (6) of the entry on the order of an element. An element $a \in G$ is an **element of maximal order** of $G$ if and only if $\operatorname{ord}(b) \le \operatorname{ord}(a)$ for every $b \in G$.

1. (Elements of maximal order) For $a \in G$, $a$ is an element of maximal order if and only if $\operatorname{ord}(b) \mid \operatorname{ord}(a)$ for every $b \in G$. An element of maximal order exists.

In (2)–(4), $a$ is an element of maximal order of $G$ and $m = \operatorname{ord}(a)$.

2. (An element of least order outside) If $G \ne \langle a \rangle$, then $D = \{\operatorname{ord}(x) : x \in G,\ x \notin \langle a \rangle\}$ is a nonempty subset of $\mathbb{N}$, and its least element $q$ is a prime with $q \mid m$. That is, the least order of an element outside $\langle a \rangle$ is a prime dividing $m$.
3. (Splitting off) There is a subgroup $K$ of $G$ with $\langle a \rangle \cap K = \{e\}$ and $\langle a \rangle K = G$.
4. (Properties of $K$) For every subgroup $K$ of $G$ with the properties in (3), the following hold. $G$ is the internal direct product of $\langle a \rangle$ and $K$, and $G \cong \mathbb{Z}_m \times K$ and $G \cong K \times \mathbb{Z}_m$. $K$ is a finite abelian group, $|G| = m \cdot |K|$, and the order of every element of $K$ divides $m$.
:::

## 직관

유한 아벨군을 순환군의 직곱으로 쪼개려면, 먼저 순환 부분군 하나를 "인자"로 떼어 내야 합니다. 아무 원소의 순환 부분군이나 떼어 낼 수 있는 것은 아닙니다(아래 반례). 위수가 가장 큰 원소를 고르면 떼어 낼 수 있다는 것이 이 항목의 내용입니다.

비유로, 여러 톱니바퀴가 맞물린 장치에서 가장 큰 톱니바퀴 하나를 빼내려 한다고 합시다. 다른 모든 바퀴의 한 바퀴 주기가 가장 큰 바퀴의 주기를 나누면, 큰 바퀴의 회전은 나머지 바퀴들과 따로 떼어 생각할 수 있습니다. 여기서 "주기가 나눈다"가 (1)의 $\operatorname{ord}(b) \mid \operatorname{ord}(a)$이고, "따로 떼어 생각한다"가 $\langle a \rangle \cap K = \{e\}$, $\langle a \rangle K = G$입니다.

증명은 원소의 개수에 대한 귀납입니다. $G = \langle a \rangle$이면 $K = \{e\}$로 끝납니다. 그렇지 않으면 $\langle a \rangle$ 밖에서 위수가 가장 작은 원소의 위수는 소수 $q$이고((2)), 그런 원소 $h$가 만드는 원소 $q$개짜리 부분군 $H$는 $\langle a \rangle$와 $e$만 공유합니다. $H$로 나눈 몫군에서도 $aH$는 여전히 위수가 가장 큰 원소이므로 귀납 가정으로 몫군에서 떼어 내고, 그것을 $G$로 되돌립니다. $H$는 되돌린 부분군 $K$ 안에 들어가므로, 몫군에서 "남는 것"이 $G$에서도 빠짐없이 덮입니다.

## 증명

:::idea
(1)은 "모든 위수가 나누는 원소"가 있다는 기존 정리로 얻는다. (2)는 밖에서 위수가 가장 작은 원소 $h$와 그 위수의 소인수 $q$에 대해 $h^q \in \langle a \rangle$에서 위수가 $q$인 원소 $a^{-s}h$를 만들어 최소성과 맞춘다. (3)은 원소의 개수에 대한 강한 귀납으로, $\langle h \rangle$로 나눈 몫군에 귀납 가정을 쓰고 몫군의 부분군의 되돌림으로 $K$를 만든다.
:::

:::hint
(2)에서 $h^q = a^r$이라 하면, $m = q m_1$일 때 $(a^r)^{m_1} = h^m = e$입니다. 여기서 $q \mid r$을 얻어 보세요.
:::

:::hint
(3)에서 $K$는 몫군에서 얻은 부분군 $\bar K$의 되돌림 $\{g \in G : gH \in \bar K\}$입니다. $\langle a \rangle K = G$를 보일 때 $H \subseteq K$를 씁니다.
:::

:::proof
**(1)** [[finite-multiplicative-subgroup-is-cyclic|유한체의 곱셈군의 유한 부분군은 순환군]]의 (2)에 의해 모든 $b \in G$에서 $\operatorname{ord}(b) \mid \operatorname{ord}(a_0)$인 $a_0 \in G$가 있다.

$a$가 모든 $b$에서 $\operatorname{ord}(b) \mid \operatorname{ord}(a)$를 만족하면, 위수는 자연수이므로 [[prime-number|소수]]의 진술("자연수 $n$의 양의 약수 $d$는 $1 \le d \le n$")에 의해 $\operatorname{ord}(b) \le \operatorname{ord}(a)$이다. 따라서 $a$는 위수가 가장 큰 원소이다. 특히 $a_0$은 위수가 가장 큰 원소이므로 그런 원소가 있다.

거꾸로 $a$가 위수가 가장 큰 원소라 하자. $\operatorname{ord}(a_0) \le \operatorname{ord}(a)$이고, $\operatorname{ord}(a) \mid \operatorname{ord}(a_0)$이므로 위와 같이 $\operatorname{ord}(a) \le \operatorname{ord}(a_0)$이다. 따라서 [[well-ordering-principle]]의 (L2)에 의해 $\operatorname{ord}(a) = \operatorname{ord}(a_0)$이고, 모든 $b$에서 $\operatorname{ord}(b) \mid \operatorname{ord}(a)$이다.

**(2)** $G \ne \langle a \rangle$이므로 $x \notin \langle a \rangle$인 $x \in G$가 있고 그 위수는 자연수이다. 따라서 $D$는 $\mathbb{N}$의 공집합이 아닌 부분집합이고, [[well-ordering-principle|정렬 원리]]의 (2)에 의해 최소 원소 $k$를 갖는다. $D$의 정의에 의해 $h \notin \langle a \rangle$이고 $\operatorname{ord}(h) = k$인 $h \in G$가 있다. [[cyclic-subgroup|순환 부분군]]의 (1)과 [[subgroup|부분군]]의 (1)에 의해 $e \in \langle a \rangle$이므로 $h \ne e$이고, 원소의 위수의 (1)에 의해 $k \ne 1$이다. $k$는 자연수이므로 [[well-ordering-principle]]의 (Z5)와 [[prime-number]]의 (Z1)에 의해 $k \ge 2$이다. [[prime-factorization-exists|소인수분해의 존재]]와 [[finite-product|유한 곱]]의 (P4)에 의해 $k$를 나누는 소수 $q$가 있다. $k = q k'$인 정수 $k'$을 잡으면 $q \ge 2$, $k \ge 2$이므로 (Z2)에 의해 $k' \ge 1$이고, (Z3)에 의해 $k' < 2k' \le qk' = k$이다.

[[order-of-a-power|거듭제곱의 위수]]의 (4)에 의해 $\operatorname{ord}(h^q) = k'$이다. $h^q \notin \langle a \rangle$라면 $k' \in D$이고 $k' < k$가 되어 $k$의 최소성과 어긋나므로, $h^q \in \langle a \rangle$이다. $h^q = a^r$인 정수 $r$을 잡는다.

(1)에 의해 $k = \operatorname{ord}(h) \mid m$이고 $q \mid k$이므로 $m = q m_1$인 자연수 $m_1$이 있다($m = k c$이면 $m_1 = k'c$이고, $m$과 $q$가 양수이므로 (Z2)에 의해 $m_1 > 0$). 원소의 위수의 (2)에 의해 $h^m = e$이므로, [[laws-of-exponents|지수법칙]]의 (2)에 의해
$$\begin{aligned} (a^r)^{m_1} &= (h^q)^{m_1} = h^{q m_1} \\ &= h^m = e \end{aligned}$$
이다. 원소의 위수의 (2)에 의해 $m \mid r m_1$이고, $r m_1 = m c' = q m_1 c'$인 정수 $c'$에서 $m_1 \ne 0$이므로 [[integer-cancellation|소거 법칙]]의 (2)에 의해 $r = q c'$이다. $s = c'$로 두고 $c_0 = a^{-s} h$라 하자.

$c_0 \in \langle a \rangle$라면 $h = a^s c_0 \in \langle a \rangle$가 되므로 $c_0 \notin \langle a \rangle$이다. $G$가 아벨군이므로 지수법칙의 (4)와 (2), (1)에 의해
$$\begin{aligned} c_0^q &= (a^{-s})^q h^q = a^{-sq} a^r \\ &= a^{-r} a^r = a^0 = e \end{aligned}$$
이다. 따라서 원소의 위수의 (2)에 의해 $\operatorname{ord}(c_0) \mid q$이고, $q$가 소수이므로 $\operatorname{ord}(c_0)$는 $1$이거나 $q$이다. $c_0 \ne e$($e \in \langle a \rangle$)이므로 원소의 위수의 (1)에 의해 $\operatorname{ord}(c_0) = q$이다. 곧 $q \in D$이고 $k \le q$이다. 또 $q \mid k$이고 $k$는 자연수이므로 $q \le k$이다. 따라서 (L2)에 의해 $k = q$이다. 곧 $D$의 최소 원소는 소수 $q$이고, (1)에 의해 $q = \operatorname{ord}(h) \mid m$이다.

**(3)** $n \ge 1$인 정수 $n$에 대한 명제 $R_n$을 "원소가 $n$개인 모든 유한 아벨군 $G$와 $G$의 모든 위수가 가장 큰 원소 $a$에 대하여 $\langle a \rangle \cap K = \{e\}$이고 $\langle a \rangle K = G$인 $G$의 부분군 $K$가 있다"로 두고 [[strong-induction|강한 귀납법]]으로 증명한다. 먼저 $G$가 유한 아벨군이고 $a$가 그 위수가 가장 큰 원소이며 $G = \langle a \rangle$인 경우를 본다. 이때 $K = \{e\}$로 두면([[subgroup|부분군]]의 (4)) $\langle a \rangle \cap \{e\} = \{e\}$이고 $\langle a \rangle \{e\} = \{ge : g \in \langle a \rangle\} = \langle a \rangle = G$이다. 이것을 '순환인 경우'라 부른다.

*기초 단계.* $|G| = 1$이면 $G = \{e\}$이고 $a = e$이며, [[cyclic-subgroup|순환 부분군]]의 (4)에 의해 $\langle e \rangle = \{e\} = G$이므로 순환인 경우에 의해 $R_1$이 성립한다.

*귀납 단계.* $k \ge 1$이고 $R_1, \dots, R_k$가 성립한다고 하자. $G$가 원소가 $k + 1$개인 유한 아벨군이고 $a$가 위수가 가장 큰 원소라 하자. $G = \langle a \rangle$이면 순환인 경우로 끝난다. $G \ne \langle a \rangle$라 하자. (2)에 의해 $D$의 최소 원소 $q$는 소수이고, $q \in D$이므로 $D$의 정의에 의해 $h \notin \langle a \rangle$이고 $\operatorname{ord}(h) = q$인 $h \in G$가 있다. $H = \langle h \rangle$로 두면 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $|H| = q$이다.

(가) $\langle a \rangle \cap H = \{e\}$. [[subgroup-examples|부분군의 예]]의 (4)에 의해 $\langle a \rangle \cap H$는 $G$의 부분군이고 $H$에 포함되므로 부분군의 (6)에 의해 군 $H$의 부분군이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 그 원소의 개수는 $q$의 양의 약수, 곧 $1$이거나 $q$이다. $q$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\langle a \rangle \cap H = H$이고 $h \in \langle a \rangle$가 되어 어긋난다. 따라서 원소가 하나이고, $e$를 품으므로 $\{e\}$이다.

(나) 몫군에서의 위수가 가장 큰 원소. [[normal-subgroup|정규부분군]]의 (3)에 의해 $H$는 정규부분군이고, $\bar G = G/H$는 [[quotient-group|몫군]]의 (4)와 (5)에 의해 유한 아벨군이며 $k + 1 = |\bar G| \cdot q$이다. $q \ge 2$이고 $|\bar G| \ge 1$이므로 (Z3)에 의해 $|\bar G| < 2|\bar G| \le k + 1$이고, (Z1)에 의해 $|\bar G| \le k$이다. 몫군의 (3)에 의해 모든 정수 $j$에서 $(aH)^j = a^j H$이다. $a^m = e$이므로 $(aH)^m = eH = H$이다. 자연수 $j$가 $(aH)^j = H$를 만족하면 $a^jH = H$이므로 [[left-coset|잉여류]]의 (5)에 의해 $a^j \in H$이고, $a^j \in \langle a \rangle$이므로 (가)에 의해 $a^j = e$, 따라서 원소의 위수의 (2)에 의해 $m \mid j$이고 $m \le j$이다. 원소의 위수의 정의의 "거꾸로"로 시작하는 문장에 의해 $\operatorname{ord}(aH) = m$이다. 모든 $xH \in \bar G$에서 (1)에 의해 $\operatorname{ord}(x) \mid m$이므로 $x^m = e$이고 $(xH)^m = x^m H = H$이며, 원소의 위수의 (2)에 의해 $\operatorname{ord}(xH) \mid m = \operatorname{ord}(aH)$이다. (1)에 의해 $aH$는 $\bar G$의 위수가 가장 큰 원소이다.

(다) 되돌리기. $1 \le |\bar G| \le k$이므로 귀납 가정 $R_{|\bar G|}$에 의해 $\langle aH \rangle \cap \bar K = \{H\}$이고 $\langle aH \rangle \bar K = \bar G$인 $\bar G$의 부분군 $\bar K$가 있다. [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (2)에 의해 $K = \{g \in G : gH \in \bar K\}$는 $H \subseteq K$인 $G$의 부분군이다.

$\langle a \rangle \cap K = \{e\}$: $y \in \langle a \rangle \cap K$이면 $y = a^j$인 정수 $j$가 있고 $yH = a^jH = (aH)^j \in \langle aH \rangle$이며 $K$의 정의에 의해 $yH \in \bar K$이다. 따라서 $yH \in \langle aH \rangle \cap \bar K = \{H\}$이고, 잉여류의 (5)에 의해 $y \in H$이다. $y \in \langle a \rangle \cap H = \{e\}$이므로 $y = e$이다. $e$는 두 부분군에 다 있다.

$\langle a \rangle K = G$: $\langle a \rangle K \subseteq G$는 $G$가 곱에 대해 닫혀 있기 때문이다. $x \in G$라 하자. $xH \in \bar G = \langle aH \rangle \bar K$이므로 $xH = uw$인 $u \in \langle aH \rangle$와 $w \in \bar K$가 있다. $u = (aH)^i = a^iH$인 정수 $i$가 있고, $w = zH$인 $z \in G$가 있으며 $zH \in \bar K$이므로 $z \in K$이다. 몫군의 곱에 의해 $xH = (a^iH)(zH) = (a^iz)H$이므로 잉여류의 (3)에 의해 $x \in (a^iz)H$, 곧 $x = a^i z h'$인 $h' \in H$가 있다. $H \subseteq K$이고 $K$는 부분군이므로 $zh' \in K$이고, $x = a^i (zh') \in \langle a \rangle K$이다.

따라서 $R_{k+1}$이 성립하고, 강한 귀납법에 의해 모든 $n \ge 1$에서 $R_n$이 성립한다. $G$의 원소의 개수 $|G| \ge 1$에 $R_{|G|}$를 쓰면 (3)이다.

**(4)** $G$가 아벨군이고 $\langle a \rangle \cap K = \{e\}$, $\langle a \rangle K = G$이므로 [[internal-direct-product|내부 직곱]]의 (6)에 의해 $G$는 $\langle a \rangle$와 $K$의 내부 직곱이고, 그 (2)에 의해 $G \cong \langle a \rangle \times K$이다. [[classification-of-cyclic-groups|순환군의 분류]]의 (3)에 의해 $\langle a \rangle \cong (\mathbb{Z}_m, +)$이므로, [[external-direct-product|두 군의 직곱]]의 (6)(둘째 인자에는 항등함수 $i_K$를 쓴다 — [[group-isomorphism|군의 동형]]의 (2))에 의해 $\langle a \rangle \times K \cong \mathbb{Z}_m \times K$이다. 군의 동형의 (2)의 추이에 의해 $G \cong \mathbb{Z}_m \times K$이고, 직곱의 (6)의 마지막 문장과 추이에 의해 $G \cong K \times \mathbb{Z}_m$이다.

$K$는 유한군 $G$의 부분군이므로 부분군의 (7)과 (8)에 의해 유한 아벨군이다. 직곱의 (3)과 순환 부분군의 크기의 (1)에 의해 $|\langle a \rangle \times K| = m \cdot |K|$이고, 군의 동형의 (3)의 (iii)에 의해 $|G| = m \cdot |K|$이다. $y \in K$이면 (1)에 의해 $\operatorname{ord}(y) \mid m$이고, 원소의 위수의 (9)에 의해 이 위수는 군 $K$에서 따져도 같다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}_4 \times \mathbb{Z}_6$에서 떼어 내기]
$G = \mathbb{Z}_4 \times \mathbb{Z}_6$([[external-direct-product|두 군의 직곱]], 덧셈 표기)은 원소가 $24$개인 아벨군입니다. $a = ([1], [1])$의 위수는 직곱의 (2)에 의해 $\operatorname{lcm}(4, 6)$이고, [[least-common-multiple|최소공배수]]의 (5)에 의해 $\operatorname{lcm}(4, 6) \cdot \gcd(4, 6) = 24$, $\gcd(4, 6) = 2$이므로 $12$입니다. $G$의 모든 원소 $([x], [y])$는 $12 \cdot ([x], [y]) = ([12x], [12y]) = ([0], [0])$을 만족하므로 위수가 $12$를 나누고, (1)에 의해 $a$는 위수가 가장 큰 원소입니다. $\langle a \rangle = \{([j], [j]) : 0 \le j \le 11\}$은 원소가 $12$개입니다.

$([2], [0])$은 $j = 6$에서 $([6], [6]) = ([2], [0])$이므로 $\langle a \rangle$에 있습니다. $([0], [3])$과 $([2], [3])$은 $\langle a \rangle$ 밖에 있습니다. $([j], [j]) = ([0], [3])$이면 $j$는 $4$의 배수이면서 $6$으로 나눈 나머지가 $3$이어야 하는데, 앞의 것은 $j$가 짝수, 뒤의 것은 $j$가 홀수라는 뜻이라 그런 $j$는 없습니다. $([2], [3])$도 같은 까닭으로 $j$가 짝수이면서 홀수여야 합니다. 두 원소의 위수는 모두 $2$이고, $\langle a \rangle$ 밖의 원소는 $e$가 아니므로 위수가 $1$이 아닙니다. 따라서 (2)의 최소 위수는 $2$이고, $2 \mid 12$입니다.

위수가 $2$이므로 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $K_1 = \langle ([0], [3]) \rangle = \{([0], [0]), ([0], [3])\}$과 $K_2 = \langle ([2], [3]) \rangle = \{([0], [0]), ([2], [3])\}$은 원소가 $2$개인 부분군이고, $\langle a \rangle$와의 교집합은 $\{([0], [0])\}$입니다. $G$가 유한 아벨군이고 $12 \cdot 2 = 24 = |G|$이므로 [[internal-direct-product|내부 직곱]]의 (6)에 의해 $G$는 $\langle a \rangle$와 $K_1$의 내부 직곱이고 $\langle a \rangle$와 $K_2$의 내부 직곱이기도 합니다. 곧 $K_1$과 $K_2$가 모두 (3)의 성질을 가지므로 (3)의 $K$는 하나로 정해지지 않고, (4)에 의해 어느 쪽이든 $G \cong \mathbb{Z}_{12} \times K$이며 $K \cong (\mathbb{Z}_2, +)$입니다([[classification-of-cyclic-groups|순환군의 분류]]의 (3)).
:::

:::counterexample[$\mathbb{Z}_4$의 원소 $[2]$]
(3)은 $a$가 위수가 가장 큰 원소라는 가정을 씁니다. $(\mathbb{Z}_4, +)$에서 $[2]$의 위수는 $2$이고 $[1]$의 위수 $4$보다 작으므로 $[2]$는 위수가 가장 큰 원소가 아닙니다. $\langle [2] \rangle = \{[0], [2]\}$입니다. [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (2)에 의해 $\mathbb{Z}_4$의 부분군은 $4$의 양의 약수 $1$, $2$, $4$마다 하나씩, 곧 $\{[0]\}$, $\{[0], [2]\}$, $\mathbb{Z}_4$뿐입니다. $K = \{[0]\}$이면 $\langle [2] \rangle + K = \{[0], [2]\} \ne \mathbb{Z}_4$이고, 나머지 둘은 $[2]$를 품으므로 $\langle [2] \rangle \cap K \ne \{[0]\}$입니다. 따라서 $\langle [2] \rangle$는 떼어 낼 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_9 \times \mathbb{Z}_3$에서 $a = ([1], [0])$에 대하여 (3)의 $K$는 원소가 몇 개인가?]
$3$개입니다. 모든 원소 $(x, y)$에서 $9 \cdot (x, y) = ([0], [0])$이므로 위수가 $9$를 나누고, $a$의 위수는 $9$이므로 (1)에 의해 $a$는 위수가 가장 큰 원소입니다. (4)에 의해 $27 = |G| = 9 \cdot |K|$이므로 $|K| = 3$입니다. 예를 들어 $K = \{[0]\} \times \mathbb{Z}_3$이 그런 부분군입니다.
:::

:::check[$G$가 순환군이고 $a$가 그 생성원이면 (3)의 $K$는 무엇인가?]
$\{e\}$뿐입니다. [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 $m = \operatorname{ord}(a) = |G|$이고, 모든 원소의 위수가 $|G|$를 나누므로 $a$는 위수가 가장 큰 원소입니다. (4)에 의해 $|G| = |G| \cdot |K|$이므로 $|K| = 1$이고, $K$는 $e$를 품으므로 $K = \{e\}$입니다.
:::
