---
title: 기본 아벨군
title_en: Elementary Abelian Groups
aliases: [기본 아벨 p-군, 기본 아벨 군, elementary abelian group, elementary abelian p-group]
kind: definition
field: group-theory
msc: ["20K01", "15A03"]
level: undergrad
summary: 소수 p 에 대하여 모든 원소의 p제곱이 항등원인 유한 아벨군을 기본 아벨 p-군이라 한다. 이런 군은 원소가 p 개인 체 ℤ_p 위의 벡터공간과 같은 것이고, 부분군은 부분공간, 준동형은 선형사상, 자기동형군은 일반선형군이다. 원소의 개수는 pⁿ 이며 그 수가 같으면 서로 동형이고, 특성부분군은 자명한 부분군과 전체뿐이다.
requires: [prime-number, field, finite-integral-domain-is-a-field, power-in-a-group, group, fundamental-theorem-of-finite-abelian-groups, vector-space-over-a-field, span-and-independence-over-a-field, linear-maps-over-a-field, dimension-over-a-field, subgroup, quotient-group, group-homomorphism, automorphism-group-of-a-group, general-linear-group-of-a-vector-space, cyclic-subgroup, characteristic-subgroup, laws-of-exponents, number-of-elements-of-finite-vector-space, group-isomorphism, prime-power-divisors, order-of-an-element, order-of-cyclic-subgroup, order-divides-group-order, cycle-type-of-a-permutation, basis-extension-over-a-field, alternating-group]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 The Frattini subgroup 절, Lemma (lem:minimal_normal), schur_zassenhaus.tex:38–52; Hall's theorems on solvable groups 의 Wielandt's solvability theorem 절, 연습문제 (xca:minimal_normal), hall.tex:40–44"
    checked: original
    note: "출처는 유한 가해군인 극소 정규부분군이 'elementary abelian p-group' 이라 하고(schur_zassenhaus.tex:41), 증명에서 M 이 아벨군이고 M = {x ∈ M : x^p = 1} 이라는 것을 보인다. 이 항목의 정의는 증명이 보이는 이 두 조건이다."
  - ref: mathcomp-solvable
    loc: "abelem_charsimple, maximal.v:538–560"
    checked: original
    note: "출처의 maximal.v 는 기본 아벨 p-군을 p.-abelem 으로 쓰고, 보조정리 abelem_charsimple(538줄)이 원소가 하나가 아닌 기본 아벨 p-군이 charsimple 이라는 것을 형식 증명으로 싣는다. 이 항목의 (7)의 특성부분군에 관한 부분이 같은 내용이다. 출처의 증명은 원소 하나가 생성하는 부분군을 직곱의 인자로 떼어 내는 것으로, 이 항목의 증명은 기저로 한다."
  - ref: judson-abstract-algebra
    loc: "3.5절 Exercises, 연습문제 31, 34 (p.42)"
    checked: original
    note: "출처의 연습문제 31 은 모든 원소 a 에서 a² = e 인 군이 아벨군임을 보이는 문제이고, 확인 질문 '유한군 $G$의 모든 원소 $x$에서 $x^2 = e$이면 $G$는 기본 아벨 $2$-군인가?'의 답이 같은 내용이다. 연습문제 34 는 ℤ₃ × ℤ₃ 의 부분군을 모두 찾아 ℤ₉ 와 같은 군이 아님을 보이게 하며, 예시 '$\\mathbb{Z}_3 \\times \\mathbb{Z}_3$의 원소가 $3$개인 부분군'이 같은 대상이다."
  - ref: macdonald-modern-algebra
    loc: "부록 Qualifying Exams, May 2018, Section I: Group Theory, Problem 1, source/main.ptx:28111–28171"
    checked: original
    note: "출처는 Aut(H) × Aut(K)와 Aut(H × K)가 동형이 아닌 예를 묻고, 풀이는 H = K = ℤ₂ 를 들어 Aut(ℤ₂ × ℤ₂)에 비아벨 부분군이 있다고 적는다(28155–28164줄). (6)은 이 군이 S₃ 과 동형임을 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$p$가 [[prime-number|소수]]라 하자. $\mathbb{Z}_p$는 원소가 $p$개인 [[field|체]]이다([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)). 거듭제곱 $x^k$는 [[power-in-a-group|군의 거듭제곱]]의 것이다.

[[group|군]] $G$가 **기본 아벨 $p$-군**(elementary abelian $p$-group)인 것은 정확히 $G$가 유한군이고 아벨군이며 모든 $x \in G$에서 $x^p = e$일 때이다. 여기서 $e$는 $G$의 항등원이다. 원소가 하나인 군은 모든 소수 $p$에 대하여 기본 아벨 $p$-군이다. 어떤 소수 $p$에 대하여 기본 아벨 $p$-군인 군을 **기본 아벨군**(elementary abelian group)이라 한다. 이 말은 [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 이름과는 관계가 없다.

다음이 성립한다. 아래에서 $G$는 기본 아벨 $p$-군이고, 벡터공간, 부분공간, 선형사상, 차원은 $\mathbb{Z}_p$ 위의 [[vector-space-over-a-field|벡터공간]], [[span-and-independence-over-a-field|부분공간]], [[linear-maps-over-a-field|선형사상]], [[dimension-over-a-field|차원]]의 것이다.

1. (벡터공간) 모든 정수 $k$와 모든 $x \in G$에서
   $$[k] \cdot x = x^k$$
   인 함수 $\mathbb{Z}_p \times G \to G$가 정확히 하나 있다. $G$의 연산을 덧셈으로, 이 함수를 스칼라배로 하면 $G$는 $\mathbb{Z}_p$ 위의 벡터공간이다. 또 집합 $G$ 위의 $\mathbb{Z}_p$-벡터공간 구조로서 덧셈이 $G$의 연산인 것은 이것 하나뿐이다. 아래에서 $G$를 벡터공간으로 볼 때는 이 구조를 뜻하고, 영벡터는 $e$이다.
2. (부분군, 준동형, 몫군)
   - (i) $H \subseteq G$가 $G$의 [[subgroup|부분군]]인 것은 정확히 $H$가 $G$의 부분공간일 때이다. 이때 $H$와 [[quotient-group|몫군]] $G/H$는 기본 아벨 $p$-군이다.
   - (ii) $G_1$도 기본 아벨 $p$-군이면, 함수 $f : G \to G_1$이 [[group-homomorphism|군 준동형]]인 것은 정확히 $f$가 선형사상일 때이다.
3. (원소의 개수) $G$는 유한차원이고 $n = \dim_{\mathbb{Z}_p} G$이면 $|G| = p^n$이다. $n \ge 1$이면 $G$는 벡터공간 $(\mathbb{Z}_p)^n$의 덧셈군과 동형이고, $n = 0$이면 $G = \{e\}$이다. 거꾸로 $n \ge 1$이면 $(\mathbb{Z}_p)^n$의 덧셈군은 원소가 $p^n$개인 기본 아벨 $p$-군이다. 원소의 개수가 같은 두 기본 아벨 $p$-군은 서로 동형이다.
4. (자기동형) $\operatorname{Aut}(G) = GL(G)$이다. 왼쪽은 [[automorphism-group-of-a-group|군의 자기동형군]], 오른쪽은 [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]이고, 두 군은 같은 집합이며 연산도 같다. $|G| = p^n$이고 $n \ge 1$이면 $\operatorname{Aut}(G) \cong GL_n(\mathbb{Z}_p)$이다.
5. (순환군인 경우) $G$가 [[cyclic-subgroup|순환군]]인 것은 정확히 $|G| = 1$이거나 $|G| = p$일 때이다.
6. (원소가 $4$개인 경우) $p = 2$이고 $|G| = 4$라 하자. $e$가 아닌 서로 다른 두 원소의 곱은 $e$도 아니고 그 두 원소도 아닌 나머지 하나이다. $\varphi(e) = e$인 전단사 $\varphi : G \to G$는 모두 $G$의 자기동형이고, $\operatorname{Aut}(G) \cong S_3$이다.
7. (옮기기와 특성부분군) $v, w \in G$이고 $v \ne e$, $w \ne e$이면 $\varphi(v) = w$인 $\varphi \in \operatorname{Aut}(G)$가 있다. $G$의 [[characteristic-subgroup|특성부분군]]은 $\{e\}$와 $G$뿐이다.
:::

:::english
Let $p$ be a prime. $\mathbb{Z}_p$ is a field with $p$ elements (item (3) of the entry on finite integral domains). The power $x^k$ is that of powers in a group.

A group $G$ is an **elementary abelian $p$-group** exactly when $G$ is finite and abelian and $x^p = e$ for every $x \in G$, where $e$ is the identity of $G$. A group with one element is an elementary abelian $p$-group for every prime $p$. A group that is an elementary abelian $p$-group for some prime $p$ is called an **elementary abelian group**. This term has nothing to do with the name of the fundamental theorem of finite abelian groups.

The following hold. Below $G$ is an elementary abelian $p$-group, and vector spaces, subspaces, linear maps and dimension are those of vector spaces over $\mathbb{Z}_p$.

1. (Vector space) There is exactly one function $\mathbb{Z}_p \times G \to G$ with
   $$[k] \cdot x = x^k$$
   for every integer $k$ and every $x \in G$. With the operation of $G$ as addition and this function as scalar multiplication, $G$ is a vector space over $\mathbb{Z}_p$. Moreover, this is the only $\mathbb{Z}_p$-vector space structure on the set $G$ whose addition is the operation of $G$. Below, whenever $G$ is regarded as a vector space, this structure is meant, and the zero vector is $e$.
2. (Subgroups, homomorphisms, quotient groups)
   - (i) $H \subseteq G$ is a subgroup of $G$ exactly when $H$ is a subspace of $G$. In this case $H$ and the quotient group $G/H$ are elementary abelian $p$-groups.
   - (ii) If $G_1$ is also an elementary abelian $p$-group, then a function $f : G \to G_1$ is a group homomorphism exactly when $f$ is a linear map.
3. (Number of elements) $G$ is finite-dimensional, and if $n = \dim_{\mathbb{Z}_p} G$ then $|G| = p^n$. If $n \ge 1$, then $G$ is isomorphic to the additive group of the vector space $(\mathbb{Z}_p)^n$, and if $n = 0$, then $G = \{e\}$. Conversely, if $n \ge 1$, then the additive group of $(\mathbb{Z}_p)^n$ is an elementary abelian $p$-group with $p^n$ elements. Two elementary abelian $p$-groups with the same number of elements are isomorphic.
4. (Automorphisms) $\operatorname{Aut}(G) = GL(G)$. The left side is the automorphism group of a group and the right side is the general linear group of a vector space; the two groups are the same set with the same operation. If $|G| = p^n$ with $n \ge 1$, then $\operatorname{Aut}(G) \cong GL_n(\mathbb{Z}_p)$.
5. (The cyclic case) $G$ is cyclic exactly when $|G| = 1$ or $|G| = p$.
6. (Four elements) Let $p = 2$ and $|G| = 4$. The product of two distinct elements other than $e$ is the remaining element, which is neither $e$ nor one of the two. Every bijection $\varphi : G \to G$ with $\varphi(e) = e$ is an automorphism of $G$, and $\operatorname{Aut}(G) \cong S_3$.
7. (Moving elements and characteristic subgroups) If $v, w \in G$ with $v \ne e$ and $w \ne e$, then there is $\varphi \in \operatorname{Aut}(G)$ with $\varphi(v) = w$. The only characteristic subgroups of $G$ are $\{e\}$ and $G$.
:::

## 직관

아벨군에서는 원소를 정수 번 거듭제곱할 수 있습니다. 모든 원소의 $p$제곱이 $e$이면 지수는 법 $p$에서만 의미가 있으므로, 정수 대신 $\mathbb{Z}_p$의 원소를 지수로 써도 됩니다. 곱을 덧셈으로, 거듭제곱을 스칼라배로 읽으면 이것이 바로 체 $\mathbb{Z}_p$ 위의 벡터공간입니다. 지수법칙이 벡터공간의 조건에 하나씩 대응합니다.

이 번역이 쓸모 있는 까닭은 군에 관한 물음이 선형대수의 물음으로 바뀌기 때문입니다. 부분군은 부분공간, 준동형은 선형사상, 자기동형은 가역 선형사상입니다((2), (4)). 스칼라가 정수의 잉여류뿐이라 스칼라배는 덧셈을 되풀이한 것이고, 그래서 덧셈만 지키는 함수가 저절로 선형입니다. 다른 체에서는 그렇지 않을 수 있습니다. 복소수에 켤레복소수를 대응시키는 함수는 덧셈을 지키지만, $i$배를 지키지 않으므로 $\mathbb{C}$ 위의 선형사상이 아닙니다.

(7)은 기본 아벨군에서는 $e$가 아닌 원소들이 자기동형으로 서로 구별되지 않는다는 말입니다. 그러니 군의 구조만으로 가리킬 수 있는 부분군은 양 끝의 둘뿐입니다.

## 증명

:::idea
$x^p = e$이면 $x^k$는 $k$의 법 $p$ 동치류로 정해진다. 이것을 스칼라배로 잡고, 벡터공간의 조건을 지수법칙으로 확인한다. 나머지는 유한체 위의 벡터공간에 관한 사실을 옮긴 것이다.
:::

:::hint
어떤 $\mathbb{Z}_p$-벡터공간에서든 $k \ge 1$이면 $[k] = [1] + \cdots + [1]$이다. 스칼라배가 덧셈으로 정해지는가?
:::

:::hint
(7)은 $v$로 시작하는 기저와 $w$로 시작하는 기저를 하나씩 잡아 보라.
:::

:::proof
**(1)** $k \equiv l \pmod p$이면 $k = l + pc$인 정수 $c$가 있고 [[laws-of-exponents|지수법칙]]의 (1), (2)에 의해 $x^k = x^l (x^p)^c = x^l e^c = x^l$이다. 따라서 $P \in \mathbb{Z}_p$와 $x \in G$에 대하여 $P = [k]$인 정수 $k$로 계산한 $x^k$는 $k$를 어떻게 잡든 같고, 진술의 함수는 정확히 하나 있다.

$G$는 아벨군이므로 덧셈의 조건은 성립한다. 스칼라배의 조건은 모든 정수 $k$, $l$과 $x, y \in G$에서 지수법칙의 (2), (1), (4)와 군의 거듭제곱의 (1)에 의해 차례로
$$\begin{aligned} [k] \cdot ([l] \cdot x) &= (x^l)^k = x^{kl} \\ &= ([k][l]) \cdot x, \\ ([k] + [l]) \cdot x &= x^{k+l} \\ &= ([k] \cdot x)([l] \cdot x), \\ [k] \cdot (xy) &= (xy)^k = x^k y^k \\ &= ([k] \cdot x)([k] \cdot y), \\ [1] \cdot x &= x^1 = x \end{aligned}$$
이다.

유일성: 집합 $G$ 위의 $\mathbb{Z}_p$-벡터공간 구조로서 덧셈이 $G$의 연산인 것이 있다고 하고 그 스칼라배를 $\alpha x$로 쓰자. $\mathbb{Z}_p$에서 $[k]$는 단위원 $[1]$의 정수배 $k \cdot [1]$이므로([[power-in-a-group|군의 거듭제곱]]의 (7)) [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (v)에 의해 $[k]x$는 덧셈군에서 $x$의 $k$배, 곧 $G$에서의 거듭제곱 $x^k$이다. 따라서 이 스칼라배는 위의 것과 같다.

**(2)** (i) 부분공간은 덧셈군의 부분군이다([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)의 (ii)). 거꾸로 $H$가 부분군이면 $e \in H$이고 $H$는 곱에 닫혀 있으며, 모든 정수 $k$와 $x \in H$에서 $[k] \cdot x = x^k \in H$이므로([[power-in-a-group|군의 거듭제곱]]의 (5)) $H$는 부분공간이다. $H$는 유한군이고 아벨군이며([[subgroup|부분군]]의 (7), (8)) 그 원소의 $p$제곱은 $e$이다. $G/H$는 [[quotient-group|몫군]]의 (3)–(5)에 의해 유한군이고 아벨군이며 $(xH)^p = x^pH = H$이다.

(ii) 선형사상은 덧셈을 지키므로 준동형이다. $f$가 준동형이면 군 준동형의 (3)에 의해 모든 정수 $k$에서 $f([k] \cdot x) = f(x^k) = f(x)^k = [k] \cdot f(x)$이므로 $f$는 선형사상이다.

**(3)** $G$는 유한집합이므로 [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (4)에 의해 유한차원이고 $|G| = |\mathbb{Z}_p|^n = p^n$이다. $n = 0$이면 $|G| = 1$이므로 $G = \{e\}$이다. $n \ge 1$이면 $G$의 기저가 정하는 좌표 동형사상 $(\mathbb{Z}_p)^n \to G$([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (7))는 전단사이고 덧셈을 지키므로 군의 [[group-isomorphism|동형사상]]이다.

거꾸로 $n \ge 1$이면 $(\mathbb{Z}_p)^n$의 덧셈군은 아벨군이고, 유한체 위 벡터공간의 원소 개수의 (2)에 의해 원소가 $p^n$개이며, $x$의 $p$배는 $[p]x = [0]x = 0$이므로(체 위의 벡터공간의 (1)의 (v), (i)) 기본 아벨 $p$-군이다.

$|G| = |G_1|$인 두 기본 아벨 $p$-군의 차원을 $n$, $m$이라 하면 $p^n = p^m$이므로 $n = m$이고([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)), $n \ge 1$이면 둘 다 $(\mathbb{Z}_p)^n$의 덧셈군과 동형이며 $n = 0$이면 둘 다 원소가 하나이다. 따라서 $G \cong G_1$이다.

**(4)** $\varphi \in \operatorname{Aut}(G)$인 것은 정확히 $\varphi : G \to G$가 준동형이고 전단사일 때이고, (2)의 (ii)에 의해 이것은 정확히 $\varphi$가 선형사상이고 전단사일 때, 곧 $\varphi \in GL(G)$일 때이다. 두 군의 연산은 모두 합성이다. $n \ge 1$이면 [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (3)에 의해 $GL(G) \cong GL_n(\mathbb{Z}_p)$이다.

**(5)** $G$가 순환군이고 $g$가 생성원이면 $g^p = e$이므로 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $|G| = \operatorname{ord}(g)$([[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4))는 $p$를 나눈다. $p$는 소수이므로 $|G|$는 $1$이거나 $p$이다. 거꾸로 $|G| = 1$이면 $G = \langle e \rangle$이고, $|G| = p$이면 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 $G$는 순환군이다.

**(6)** 모든 $x \in G$에서 $x^2 = e$이므로 $x^{-1} = x$이다. $a \ne b$가 $e$가 아닌 두 원소라 하자. $ab = e$이면 $b = a^{-1} = a$이고, $ab = a$이면 $b = e$이고, $ab = b$이면 $a = e$이므로 모두 어긋난다. 따라서 $ab$는 $e$, $a$, $b$가 아니고, $|G| = 4$이므로 $G = \{e, a, b, ab\}$이고 $ab$는 나머지 하나이다.

$\varphi : G \to G$가 $\varphi(e) = e$인 전단사라 하고 $x, y \in G$라 하자. $x = e$이거나 $y = e$이면 $\varphi(xy) = \varphi(x)\varphi(y)$이다. $x = y$이면 $\varphi(xy) = \varphi(e) = e = \varphi(x)\varphi(x)$이다. $x$, $y$가 $e$가 아니고 서로 다르면 $x$, $y$, $xy$는 $e$가 아닌 세 원소이고, $\varphi$는 전단사이며 $\varphi(e) = e$이므로 $\varphi(x)$, $\varphi(y)$, $\varphi(xy)$도 $e$가 아닌 서로 다른 세 원소이다. 앞 문단에 의해 $\varphi(x)\varphi(y)$는 $e$가 아닌 원소 가운데 $\varphi(x)$, $\varphi(y)$가 아닌 나머지 하나이므로 $\varphi(xy)$이다. 따라서 $\varphi$는 자기동형이다.

$X = G - \{e\}$라 하자. [[automorphism-group-of-a-group|군의 자기동형군]]의 (7)에 의해 $\varphi$에 $\varphi|_X$를 대응시키는 함수 $\operatorname{Aut}(G) \to S_X$는 단사인 준동형이다. $\pi \in S_X$이면 $e$를 $e$로, $x \in X$를 $\pi(x)$로 보내는 함수는 전단사이므로 방금 보인 것에 의해 자기동형이고, 그 제한은 $\pi$이다. 따라서 이 함수는 동형사상이다. $|X| = 3$이므로 [[cycle-type-of-a-permutation|치환의 순환형]]의 (3)의 (i)에 의해 $S_X \cong S_3$이다.

**(7)** $n = \dim_{\mathbb{Z}_p} G$라 하자. $v \ne e$이므로 $n \ge 1$이고, 길이 $1$인 열 $v$는 일차독립이다([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)). [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)에 의해 $v$로 시작하는 $G$의 기저가 있고, 마찬가지로 $w$로 시작하는 기저가 있다. 체 위의 선형사상과 핵의 (7)에 의해 두 기저의 좌표 동형사상 $C, D : (\mathbb{Z}_p)^n \to G$는 $Ce_1 = v$, $De_1 = w$를 만족한다. $\varphi = D \circ C^{-1}$은 선형사상이고 전단사이므로(같은 항목의 (1), (4)) (4)에 의해 $\varphi \in \operatorname{Aut}(G)$이고 $\varphi(v) = D(e_1) = w$이다.

$\{e\}$와 $G$는 특성부분군이다([[characteristic-subgroup|특성부분군]]의 (4)의 (i)). $H$가 특성부분군이고 $H \ne \{e\}$라 하자. $v \ne e$인 $v \in H$가 있다. $w \in G$이고 $w \ne e$이면 $\varphi(v) = w$인 $\varphi \in \operatorname{Aut}(G)$가 있고 $w \in \varphi(H) = H$이다. 따라서 $H = G$이다.
:::

## 예시와 반례

:::example[$A_4$ 안의 $V$]
[[alternating-group|교대군]]의 (6)의 $V$는 원소가 $4$개인 군입니다. 그 항목의 (5)에 의해 항등원이 아닌 세 원소의 위수가 $2$이므로 모든 원소의 제곱이 항등원이고, (6)에 의해 서로 다른 두 원소의 곱이 순서와 상관없이 나머지 하나이므로 아벨군입니다. 따라서 $V$는 기본 아벨 $2$-군이고, (3)에 의해 $\mathbb{Z}_2$ 위의 $2$차원 벡터공간이며 $V \cong \mathbb{Z}_2 \times \mathbb{Z}_2$입니다.
:::

:::example[$\mathbb{Z}_3 \times \mathbb{Z}_3$의 원소가 $3$개인 부분군]
이 군은 원소가 $9$개인 기본 아벨 $3$-군이고 $\mathbb{Z}_3$ 위에서 $2$차원입니다. 원소가 $3$개인 부분군은 (2)에 의해 $1$차원 부분공간입니다. $e$가 아닌 원소 $8$개는 저마다 $1$차원 부분공간 하나를 생성하고, 한 부분공간에는 $e$가 아닌 원소가 $2$개씩 있으므로 그런 부분군은 $4$개입니다. (7)에 의해 이 넷은 자기동형으로 서로 옮겨지고, 어느 것도 특성부분군이 아닙니다.
:::

:::counterexample[원소가 $p^2$개인 아벨군 $\mathbb{Z}_{p^2}$]
$(\mathbb{Z}_{p^2}, +)$는 원소가 $p^2$개인 아벨군이지만 $[1]$의 $p$배는 $[p] \ne [0]$이므로 기본 아벨군이 아닙니다. 원소의 개수가 $p$의 거듭제곱인 아벨군이라는 것만으로는 모자랍니다. 이 군에는 $\mathbb{Z}_p$-벡터공간 구조로서 덧셈이 원래의 덧셈인 것이 없습니다. 있다면 모든 $x$의 $p$배가 $[p]x = [0]x$, 곧 영벡터여야 하기 때문입니다.
:::

## 확인 질문

:::check[유한군 $G$의 모든 원소 $x$에서 $x^2 = e$이면 $G$는 기본 아벨 $2$-군인가?]
그렇습니다. 아벨군이라는 것만 보이면 됩니다. $x, y \in G$이면 $x^{-1} = x$, $y^{-1} = y$이고 $(xy)^{-1} = xy$이므로 $xy = (xy)^{-1} = y^{-1}x^{-1} = yx$입니다.
:::

:::check[$G$가 기본 아벨 $p$-군이면서 $q \ne p$인 소수 $q$에 대하여 기본 아벨 $q$-군이면 $G$는 무엇인가?]
원소가 하나인 군입니다. (3)에 의해 $|G| = p^n = q^m$인데, $n \ge 1$이면 $p$가 $q^m$을 나누게 되어 $p = q$입니다. 따라서 $n = 0$입니다.
:::
