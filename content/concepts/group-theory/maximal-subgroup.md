---
title: 극대 부분군
title_en: Maximal Subgroups
aliases: [극대부분군, 최대 부분군, maximal subgroup, maximal proper subgroup]
kind: definition
field: group-theory
msc: ["20E28", "20D25"]
level: undergrad
summary: 군 전체가 아니면서 그보다 큰 진부분군이 없는 부분군을 극대 부분군이라 한다. 유한군에서는 진부분군마다 그것을 품는 극대 부분군이 있고, 지표가 소수인 부분군은 극대이다. 정규부분군이 극대인 것은 정확히 지표가 유한하고 소수일 때이다. 유리수의 덧셈군에는 극대 부분군이 없다.
requires: [prime-number, well-ordering-principle, subset-of-finite-set, group, number-groups, subgroup, normal-subgroup, quotient-group, canonical-homomorphism, homomorphism-kernel-and-image, group-isomorphism, lagrange-theorem, order-divides-group-order, subgroups-of-a-quotient-group, group-action-examples, centralizer-and-normalizer, second-sylow-theorem, automorphism-group-of-a-group, alternating-group, a4-has-no-subgroup-of-order-6, rational-numbers-field, maximal-and-prime-ideals]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 The Frattini subgroup 절, 정의(Frattini subgroup)와 S₃, C₁₂ 의 예, schur_zassenhaus.tex:71–127"
    checked: original
    note: "출처는 극대 부분군이라는 말을 정의 없이 쓰고, S₃ 의 극대 부분군 넷(원소가 3 개인 것 하나와 2 개인 것 셋)을 적는다. 원소가 12 개인 순환군에서는 Φ(G) 를 ⟨g³⟩ ∩ ⟨g²⟩ 로 적으며, 이 둘이 극대 부분군 전체라는 문장은 LaTeX 원본의 주석(123–126)에만 있다."
  - ref: macdonald-modern-algebra
    loc: "부록 Qualifying Exams, May 2019, Section I: Group Theory, Problem 1, main.ptx:27201–27225"
    checked: original
    note: "출처는 진부분군 H 가 극대라는 것을 'whenever K is another subgroup of G containing H, either K = H or K = G' 로 정의하고, 자명하지 않은 유한생성 군에 극대 부분군이 있다는 것을 초른의 보조정리로 보이게 한다. 이 항목의 (1)은 유한군에서만 말하고 초른의 보조정리를 쓰지 않는다."
  - ref: mathlib4-group-theory
    loc: "GroupTheory/Nilpotent.lean:1034–1041(isCoatom_iff_index_prime)"
    checked: original
    note: "출처는 멱영군에서 극대 부분군이 정확히 지표가 소수인 부분군임을 보인다. 그 증명은 극대 부분군이 정규라는 것에서 몫군이 단순군이라는 것을 얻고 지표가 소수임을 끌어내며, 이 항목의 (3)과 같은 방향이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 부분군은 [[subgroup|부분군]], 정규부분군은 [[normal-subgroup|정규부분군]], 지표 $[G : H]$는 [[lagrange-theorem|라그랑주 정리]], 정규화 부분군 $N_G(H)$는 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]], 소수는 [[prime-number|소수]]의 것이다.

$G$의 부분군 $M$이 $G$의 **극대 부분군**(maximal subgroup)인 것은 정확히 $M \ne G$이고, $M \subseteq K$인 $G$의 모든 부분군 $K$에 대하여 $K = M$이거나 $K = G$일 때이다. 이것은 [[second-sylow-theorem|실로우 제2 정리]]의 극대 $p$-부분군($p$-부분군 가운데서 극대인 것)이나 [[maximal-and-prime-ideals|극대 아이디얼]]과 다른 개념이다.

다음이 성립한다.

1. (유한군) $G$가 유한군이고 $H$가 $H \ne G$인 $G$의 부분군이면, $H \subseteq M$인 $G$의 극대 부분군 $M$이 있다. $G = \{e\}$이면 $G$에는 극대 부분군이 없다.
2. (소수 지표) $G$가 유한군이고 $M$이 $G$의 부분군이며 $[G : M]$이 소수이면 $M$은 $G$의 극대 부분군이다.
3. (정규부분군) $M$이 $G$의 정규부분군이라 하자. $M$이 $G$의 극대 부분군인 것은 정확히 $M$의 지표가 유한하고 $[G : M]$이 소수일 때이다. $G$가 유한군이라는 가정은 없다.
4. (정규화 부분군) $M$이 $G$의 극대 부분군이면 $N_G(M) = M$이거나 $M$은 $G$의 정규부분군이다.
5. (동형) $G'$이 군이고 $\varphi : G \to G'$이 [[group-isomorphism|동형사상]]이며 $M$이 $G$의 극대 부분군이면 $\varphi(M)$은 $G'$의 극대 부분군이다. 특히 모든 $\varphi \in \operatorname{Aut}(G)$([[automorphism-group-of-a-group|군의 자기동형군]])에서 $\varphi(M)$은, 모든 $g \in G$에서 켤레 $gMg^{-1}$은 $G$의 극대 부분군이다.
6. (몫군) $N$이 $G$의 정규부분군이고 $M$이 $N \subseteq M$인 $G$의 부분군이라 하자. $M$이 $G$의 극대 부분군인 것은 정확히 $M/N$이 군 $G/N$의 극대 부분군일 때이다. $M/N$은 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)의 것이다.
7. (극대 부분군이 없는 무한군) 유리수의 덧셈군 $(\mathbb{Q}, +)$에는 극대 부분군이 없다.
:::

:::english
Let $G$ be a group with identity $e$. Subgroups, normal subgroups, the index $[G : H]$, the normalizer $N_G(H)$ and primes are those of the corresponding entries.

A subgroup $M$ of $G$ is a **maximal subgroup** of $G$ exactly when $M \ne G$ and, for every subgroup $K$ of $G$ with $M \subseteq K$, either $K = M$ or $K = G$. This is a different notion from a maximal $p$-subgroup in the entry on the second Sylow theorem (one that is maximal among $p$-subgroups) and from a maximal ideal.

The following hold.

1. (Finite groups) If $G$ is finite and $H$ is a subgroup of $G$ with $H \ne G$, then there is a maximal subgroup $M$ of $G$ with $H \subseteq M$. If $G = \{e\}$, then $G$ has no maximal subgroup.
2. (Prime index) If $G$ is finite, $M$ is a subgroup of $G$ and $[G : M]$ is prime, then $M$ is a maximal subgroup of $G$.
3. (Normal subgroups) Let $M$ be a normal subgroup of $G$. Then $M$ is a maximal subgroup of $G$ if and only if the index of $M$ is finite and $[G : M]$ is prime. It is not assumed that $G$ is finite.
4. (Normalizer) If $M$ is a maximal subgroup of $G$, then $N_G(M) = M$ or $M$ is a normal subgroup of $G$.
5. (Isomorphisms) If $G'$ is a group, $\varphi : G \to G'$ is an isomorphism and $M$ is a maximal subgroup of $G$, then $\varphi(M)$ is a maximal subgroup of $G'$. In particular $\varphi(M)$ for every $\varphi \in \operatorname{Aut}(G)$, and the conjugate $gMg^{-1}$ for every $g \in G$, are maximal subgroups of $G$.
6. (Quotient groups) Let $N$ be a normal subgroup of $G$ and let $M$ be a subgroup of $G$ with $N \subseteq M$. Then $M$ is a maximal subgroup of $G$ if and only if $M/N$ is a maximal subgroup of the group $G/N$. Here $M/N$ is that of (1) of the entry on subgroups of a quotient group.
7. (An infinite group with no maximal subgroup) The additive group of rational numbers $(\mathbb{Q}, +)$ has no maximal subgroup.
:::

## 직관

극대 부분군은 $G$ 바로 아래에 있는 부분군입니다. 원소가 가장 많은 부분군이라는 뜻은 아닙니다. 한 군에 크기가 서로 다른 극대 부분군이 여럿 있을 수 있습니다. 중요한 것은 $G$와의 사이에 다른 부분군이 끼어들지 못한다는 것입니다.

지표가 소수이면 끼어들 자리가 없습니다. 사이에 부분군이 있으면 지표가 두 수의 곱으로 나뉘기 때문입니다((2)). 거꾸로 극대이면 지표가 소수인지는 $M$이 정규인지에 달려 있습니다. 정규이면 $G/M$은 부분군이 둘뿐인 군이 되어 원소가 소수 개여야 합니다((3)). 정규가 아니면 지표가 $4$인 극대 부분군도 있습니다.

극대 부분군의 정규화 부분군은 $M$과 $G$ 사이에 있으므로 둘 중 하나입니다((4)). 그래서 극대 부분군은 정규이거나, 자기 자신만이 자기를 지키거나 둘 중 하나입니다.

무한군에서는 진부분군을 아무리 키워도 바로 아래에 이르지 못할 수 있습니다. (7)의 $\mathbb{Q}$가 그런 군입니다.

## 증명

:::idea
극대라는 것은 $M$을 품는 부분군이 $M$과 $G$ 둘뿐이라는 말이다. $M$이 정규이면 이 부분군들은 $G/M$의 부분군과 일대일로 짝지어진다.
:::

:::hint
(7)에서는 (3)으로 지표가 소수 $p$라는 것을 얻은 다음, 유리수 $x$를 $p \cdot (x/p)$로 쓰십시오.
:::

:::proof
**(1)** $H \subseteq K$이고 $K \ne G$인 $G$의 부분군 $K$의 원소의 개수가 되는 정수 전체의 집합은 $|H|$를 품고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 그 원소는 모두 $|G|$ 이하이다. 따라서 이 집합에는 [[well-ordering-principle|정렬 원리]]의 (4)에 의해 가장 큰 원소가 있다. $M$을 원소의 개수가 이 수인 그런 부분군이라 하자. $M \subseteq K$이고 $K \ne G$인 부분군 $K$는 $H \subseteq K$이므로 $|K| \le |M|$이고, 유한집합의 부분집합의 (1)과 (2)에 의해 $K = M$이다. 따라서 $M$은 극대 부분군이다. $G = \{e\}$이면 $M \ne G$인 부분군이 없다.

**(2)** $[G : M]$은 소수이므로 $1$이 아니고 $M \ne G$이다. $M \subseteq K$인 부분군 $K$에 대하여 라그랑주 정리의 (3)에 의해 $[G : M] = [G : K] \cdot [K : M]$이다. 소수의 양의 약수는 $1$과 자신뿐이므로 $[G : K] = 1$이거나 $[K : M] = 1$이다. 앞의 경우 라그랑주 정리의 (1)에 의해 $|K| = |G|$이고 $K = G$이며, 뒤의 경우 $|K| = |M|$이고 $K = M$이다.

**(3)** 몫군의 부분군의 (3)에 의해, $M \subseteq K$인 $G$의 부분군 $K$에 $\pi(K) = \{xM : x \in K\}$를 대응시키는 것은 그런 $K$ 전체에서 $G/M$의 부분군 전체로의 전단사이고, $M$은 $\{M\}$으로, $G$는 $G/M$으로 간다. 따라서 $M$이 극대 부분군인 것은 정확히 $G/M$에 서로 다른 두 원소가 있고 $G/M$의 부분군이 $\{M\}$과 $G/M$뿐일 때이다. 이때 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (4)에 의해 $G/M$은 유한군이고 $|G/M| = [G : M]$은 소수이다. 거꾸로 $G/M$이 유한집합이고 $|G/M|$이 소수이면 원소가 둘 이상이고, 같은 항목의 (3)에 의해 부분군은 $\{M\}$과 $G/M$뿐이다.

**(4)** 중심화 부분군과 정규화 부분군의 (3)에 의해 $N_G(M)$은 $M \subseteq N_G(M)$인 부분군이므로 $N_G(M) = M$이거나 $N_G(M) = G$이다. 그 항목의 (4)에 의해 뒤의 경우 $M$은 정규부분군이다.

**(5)** $\varphi(M)$은 $G'$의 부분군이고, $\varphi$가 전단사이므로 $\varphi(M) \ne G'$이다. $\varphi(M) \subseteq K'$인 $G'$의 부분군 $K'$에 대하여 $K = \varphi^{-1}(K')$은 $M \subseteq K$인 $G$의 부분군이므로 $K = M$이거나 $K = G$이고, 따라서 $K' = \varphi(K)$는 $\varphi(M)$이거나 $G'$이다. 각 $x$에서의 값이 $gxg^{-1}$인 함수는 군의 자기동형군의 (2)에 의해 $\operatorname{Aut}(G)$에 속하고, $M$을 $gMg^{-1}$로 보낸다.

**(6)** 몫군의 부분군의 (3)에 의해, $N \subseteq K$인 $G$의 부분군 $K$에 $K/N$을 대응시키는 것은 $G/N$의 부분군 전체로의 전단사이고 포함 관계를 양쪽으로 지킨다. $M \subseteq K$이면 $N \subseteq K$이므로, $M$을 품는 $G$의 부분군은 $M/N$을 품는 $G/N$의 부분군과 짝지어지고 $M$은 $M/N$과, $G$는 $G/N$과 짝지어진다. 따라서 한쪽에 둘뿐이고 그 둘이 서로 다른 것은 정확히 다른 쪽에서 그럴 때이다.

**(7)** $M$이 극대 부분군이라 하자. $(\mathbb{Q}, +)$는 아벨군이므로 $M$은 정규부분군이고, (3)에 의해 $\mathbb{Q}/M$은 원소가 소수 $p$개인 군이다. 원소의 위수와 군의 위수의 (2)에 의해 모든 $y \in \mathbb{Q}$에서 $p \cdot (y + M) = M$, 곧 $py \in M$이다. $x \in \mathbb{Q}$이면 $\mathbb{Q}$는 체이므로([[rational-numbers-field|유리수체]]의 (1)) $y = x/p \in \mathbb{Q}$이고 $x = py \in M$이다. 따라서 $M = \mathbb{Q}$가 되어 극대라는 것에 어긋난다.
:::

## 예시와 반례

:::example[$n\mathbb{Z}$가 극대 부분군인 $n$]
$n$이 자연수이면 [[lagrange-theorem|라그랑주 정리]]의 (5)에 의해 $\mathbb{Z}$에서 $n\mathbb{Z}$의 지표는 $n$입니다. $\mathbb{Z}$는 아벨군이므로 (3)에 의해 $n\mathbb{Z}$가 극대 부분군인 것은 정확히 $n$이 소수일 때입니다. $\{0\}$은 극대 부분군이 아닙니다. $\{0\}$과 $\mathbb{Z}$ 사이에 $2\mathbb{Z}$가 있습니다.
:::

:::counterexample[$A_4$에서 지표가 $4$인 극대 부분군]
(2)의 역은 성립하지 않습니다. $P = \langle (1\ 2\ 3) \rangle$은 원소가 $12$개인 $A_4$의 원소 $3$개짜리 부분군입니다. $P \subseteq K$인 부분군 $K$에서 $|K|$는 $3$의 배수이고 $12$의 약수이므로 $3$, $6$, $12$ 가운데 하나입니다. [[a4-has-no-subgroup-of-order-6|A₄ 에는 원소가 6개인 부분군이 없다]]의 (2)에 의해 $6$은 될 수 없으므로 $K = P$이거나 $K = A_4$입니다. 따라서 $P$는 극대 부분군인데 지표는 $4$이고 소수가 아닙니다.

(3)에 의해 $P$는 정규부분군이 아니고, (4)에 의해 $N_{A_4}(P) = P$입니다. 같은 군에서 [[alternating-group|교대군]]의 (6)의 $V$는 원소가 $4$개이고 지표가 $3$이므로 (2)에 의해 극대 부분군입니다. 한 군에 원소의 개수가 다른 극대 부분군이 함께 있습니다.
:::

## 확인 질문

:::check[원소가 소수 개인 군의 극대 부분군은 무엇인가?]
$\{e\}$ 하나입니다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 부분군은 $\{e\}$와 $G$뿐이고 둘은 다르므로, $\{e\}$와 $G$ 사이에 끼어드는 부분군이 없습니다.
:::

:::check[극대 부분군이 하나뿐인 유한군 $G$는 순환군인가?]
그렇습니다. 그 극대 부분군을 $M$이라 하면 $M \ne G$이므로 $a \notin M$인 $a \in G$가 있습니다. $\langle a \rangle \ne G$라면 (1)에 의해 $\langle a \rangle$를 품는 극대 부분군이 있고 그것은 $M$이므로 $a \in M$이 되어 어긋납니다. 따라서 $\langle a \rangle = G$입니다. 극대 부분군이 하나도 없는 유한군은 (1)에 의해 $\{e\}$뿐이고, 이것도 순환군입니다.
:::
