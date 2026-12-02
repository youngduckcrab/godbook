---
title: 제3 동형 정리
title_en: Third Isomorphism Theorem
aliases: [third isomorphism theorem, 몫군의 몫군]
kind: theorem
field: group-theory
msc: ["20A05"]
level: undergrad
summary: N과 H가 군 G의 정규부분군이고 N ⊆ H이면 H/N은 G/N의 정규부분군이고, 몫군 (G/N)/(H/N)은 G/H와 동형이다. 동형사상은 aN의 잉여류를 aH로 보낸다. G가 유한군이면 |G/N| = |G/H| · |H/N|이다.
requires: [set, subset, function, group, subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, left-coset, normal-subgroup, quotient-group, canonical-homomorphism, subgroups-of-a-quotient-group, first-isomorphism-theorem, homomorphism-through-a-quotient, number-groups, subgroup-examples, integers-modulo-n, division-theorem, symmetric-group, cycle-permutation]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "11.2절 The Isomorphism Theorems, Theorem 11.13 의 증명 p.137, Theorem 11.14 (Third Isomorphism Theorem) p.137, Example 11.15 p.137; 10.3 Reading Questions, 1–2 (p.130); 6.1절 Cosets, Example 6.2 (p.75)"
    checked: original
    note: "출처 Theorem 11.14(p.137)는 'N 과 H 가 G 의 정규부분군이고 N ⊂ H 이면 G/H ≅ (G/N)/(H/N)' 이다. 출처는 따로 증명하지 않고 대응 정리(Theorem 11.13)의 증명 안에서 이미 보였다고 적는다. 그 증명(p.137)은 'gN ↦ gH 가 준동형이고 그 핵이 H/N 임은 쉽게 확인된다'고만 적고, 함수로 정해진다는 것, 전사라는 것, 제1 동형 정리를 쓴다는 것은 말하지 않는다. 이 항목은 그 함수를 몫군을 거치는 준동형의 (5)로 얻고 제1 동형 정리를 쓴다. (2)는 출처 Example 11.15(p.137)의 '|ℤ/mnℤ| = mn, |ℤ/mℤ| = m 이므로 |mℤ/mnℤ| = n' 과 같은 셈이다. 예시 '$\\mathbb{Z}$에서 $12\\mathbb{Z} \\subseteq 4\\mathbb{Z}$'는 출처 Example 11.15 의 m = 4, n = 3 인 경우와 같은 군들이다. 반례 '$H$가 정규가 아니면 $G/H$가 몫군이 아니다'의 S₃ 와 {i, (1 2)} 는 출처 10.3절 읽기 문제 1–2(p.130)와 Example 6.2(p.75)와 같은 대상, 같은 결론이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(교환자 집합 기호를 Comm 으로 바꿈, 제2 동형 정리 메모의 출처 주장 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$가 [[group|군]]이고 $N$과 $H$가 $G$의 [[normal-subgroup|정규부분군]]이며 $N \subseteq H$라 하자. 왼쪽 잉여류는 [[left-coset|잉여류]], 몫군과 그 곱은 [[quotient-group|몫군]], 동형사상과 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다. $\pi_N : G \to G/N$, $\pi_N(a) = aN$은 [[canonical-homomorphism|표준 준동형]]이고, [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)에 의해 $N$은 군 $H$의 정규부분군이며 몫군 $H/N$은 집합으로 $\pi_N(H) = \{hN : h \in H\}$이다.

1. (몫군의 정규부분군) $H/N$은 군 $G/N$의 정규부분군이다. 따라서 몫군 $(G/N)/(H/N)$이 있고, 그 원소는 $a \in G$에 대한 왼쪽 잉여류 $(aN)(H/N)$이다.
2. (제3 동형 정리) 함수 $\tau : (G/N)/(H/N) \to G/H$로서 모든 $a \in G$에서
   $$\tau\bigl((aN)(H/N)\bigr) = aH$$
   인 것이 정확히 하나 있고, $\tau$는 군 $(G/N)/(H/N)$에서 군 $G/H$로의 동형사상이다. 따라서
   $$(G/N)/(H/N) \cong G/H$$
   이다.
3. (원소의 개수) $G$가 유한군이면 $|G/N| = |G/H| \cdot |H/N|$이다.
:::

:::english
Let $G$ be a group, and let $N$ and $H$ be normal subgroups of $G$ with $N \subseteq H$. Left cosets, quotient groups with their products, isomorphisms and $\cong$ are as in the corresponding entries. $\pi_N : G \to G/N$, $\pi_N(a) = aN$, is the canonical homomorphism, and by item (1) of the entry on subgroups of a quotient group, $N$ is a normal subgroup of the group $H$ and the quotient group $H/N$ is, as a set, $\pi_N(H) = \{hN : h \in H\}$.

1. (A normal subgroup of the quotient group) $H/N$ is a normal subgroup of the group $G/N$. Hence the quotient group $(G/N)/(H/N)$ exists, and its elements are the left cosets $(aN)(H/N)$ for $a \in G$.
2. (Third Isomorphism Theorem) There is exactly one function $\tau : (G/N)/(H/N) \to G/H$ such that
   $$\tau\bigl((aN)(H/N)\bigr) = aH$$
   for every $a \in G$, and $\tau$ is an isomorphism from the group $(G/N)/(H/N)$ to the group $G/H$. Hence
   $$(G/N)/(H/N) \cong G/H.$$
3. (Number of elements) If $G$ is a finite group, then $|G/N| = |G/H| \cdot |H/N|$.
:::

## 직관

$G/N$은 $N$만큼의 차이를 무시한 군이고, 거기서 다시 $H/N$만큼의 차이를 무시하면, 처음부터 $H$만큼의 차이를 무시한 것과 같습니다. 차이를 두 번에 나눠 무시해도 한 번에 무시한 것과 같은 결과라는 것이 이 정리입니다.

비유로, 초 단위로 적은 시각을 먼저 분 단위로 버림하고(작은 차이 $N$을 무시), 그 결과를 다시 시 단위로 버림하는 것(남은 차이 $H/N$을 무시)은 처음부터 시 단위로 버림하는 것(큰 차이 $H$를 무시)과 같습니다. 이 비유에서 "분이 같다"는 관계가 "시가 같다"는 관계보다 촘촘하다는 것이 $N \subseteq H$에 해당합니다.

(3)은 셈으로 읽으면 $G$를 $N$으로 나눈 조각 수가, $H$로 나눈 조각 수와 $H$ 하나를 $N$으로 나눈 조각 수의 곱이라는 것입니다. $N = H$이면 $(G/N)/(H/N)$은 $G/N$을 자명한 부분군 $\{N\}$으로 나눈 것이고, $H = G$이면 양쪽 모두 원소가 하나인 군입니다.

## 증명

:::idea
$aN$을 $aH$로 보내는 전사 준동형 $G/N \to G/H$의 핵이 $H/N$이다. 제1 동형 정리를 쓴다.
:::

:::hint
[[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (5)를 $M = H$에 쓴다.
:::

:::proof
**(1)과 (2)** [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (5)를 $M = H$에 쓰면, 함수 $\theta : G/N \to G/H$로서 모든 $a \in G$에서 $\theta(aN) = aH$인 것이 정확히 하나 있고, $\theta$는 전사인 준동형이며 $\operatorname{Ker} \theta = \pi_N(H) = H/N$이다. [[normal-subgroup|정규부분군]]의 (4)에 의해 준동형의 핵은 정규부분군이므로 $H/N$은 군 $G/N$의 정규부분군이다. [[quotient-group|몫군]]의 (2)에 의해 몫군 $(G/N)/(H/N)$이 있고, [[left-coset|잉여류]]의 정의에 의해 그 원소는 $G/N$의 원소 $P$에 대한 $P(H/N)$이며, $G/N$의 원소는 모두 어떤 $a \in G$의 $aN$이다. 이것으로 (1)이 나온다.

[[first-isomorphism-theorem|제1 동형 정리]]의 (1)과 (3)을 전사 준동형 $\theta : G/N \to G/H$에 쓰면, 함수 $\tau : (G/N)/(H/N) \to G/H$로서 모든 $P \in G/N$에서 $\tau(P(H/N)) = \theta(P)$인 것이 정확히 하나 있고, $\tau$는 동형사상이다. $P = aN$으로 쓰면 $\tau((aN)(H/N)) = \theta(aN) = aH$이다. 거꾸로 모든 $a$에서 이 등식을 만족하는 함수는 모든 $P$에서 $P(H/N)$을 $\theta(P)$로 보내므로 $\tau$와 같다. 따라서 (2)가 나온다.

**(3)** $G$가 유한군이면 [[quotient-group|몫군]]의 (5)에 의해 $G/N$은 유한군이고, 군 $G/N$과 그 정규부분군 $H/N$에 같은 (5)를 쓰면 $|G/N| = |(G/N)/(H/N)| \cdot |H/N|$이다. [[subgroup|부분군]]의 (8)에 의해 $H/N$은 유한집합이다. (2)의 동형사상과 [[group-isomorphism|군의 동형]]의 (3)의 (iii)에 의해 $|(G/N)/(H/N)| = |G/H|$이다. 따라서 $|G/N| = |G/H| \cdot |H/N|$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}$에서 $12\mathbb{Z} \subseteq 4\mathbb{Z}$]
[[number-groups|수로 이루어진 군]]의 $(\mathbb{Z}, +)$에서 $N = 12\mathbb{Z}$, $H = 4\mathbb{Z}$라 합시다. [[subgroup-examples|부분군의 예]]의 (1)에 의해 둘 다 부분군이고, $(\mathbb{Z}, +)$는 아벨군이므로 [[normal-subgroup|정규부분군]]의 (3)에 의해 정규부분군입니다. $12k = 4(3k)$이므로 $N \subseteq H$입니다.

(2)에 의해 덧셈 표기로 $(a + 12\mathbb{Z}) + (4\mathbb{Z}/12\mathbb{Z})$를 $a + 4\mathbb{Z}$로 보내는 함수는 $(\mathbb{Z}/12\mathbb{Z})/(4\mathbb{Z}/12\mathbb{Z})$에서 $\mathbb{Z}/4\mathbb{Z}$로의 동형사상입니다. [[quotient-group|몫군]]의 (6)에 의해 $\mathbb{Z}/12\mathbb{Z} = \mathbb{Z}_{12}$, $\mathbb{Z}/4\mathbb{Z} = \mathbb{Z}_4$이고 $4\mathbb{Z}/12\mathbb{Z} = \{[4k] : k \in \mathbb{Z}\}$입니다. $k$를 $3$으로 나눈 [[division-theorem|나머지]]를 $r$이라 하면 $k = 3q + r$, $4k - 4r = 12q$이므로 $[4k] = [4r]$이고, $r \in \{0, 1, 2\}$이므로 $4\mathbb{Z}/12\mathbb{Z} = \{[0], [4], [8]\}$입니다. 예를 들어 $\mathbb{Z}_{12}$의 원소 $[5]$와 $[9]$는 차이 $[4]$가 $4\mathbb{Z}/12\mathbb{Z}$에 들어 같은 잉여류에 속하고, 둘 다 $\mathbb{Z}_4$의 $5 + 4\mathbb{Z} = 9 + 4\mathbb{Z}$로 갑니다. (3)은 $12 = 4 \cdot 3$입니다.
:::

:::counterexample[$H$가 정규가 아니면 $G/H$가 몫군이 아니다]
$G = S_3$, $N = \{i\}$, $H = \{i, (1\ 2)\}$라 합시다. $N \subseteq H$이고 $N$은 정규부분군이지만, $(1\ 3)(1\ 2)(1\ 3) = (2\ 3)$이므로([[cycle-permutation|순환치환]]의 표기, 오른쪽부터 적용하면 $1 \to 3 \to 3 \to 1$, $2 \to 2 \to 1 \to 3$, $3 \to 1 \to 2 \to 2$) $H$는 정규부분군이 아닙니다. [[quotient-group|몫군]]의 (1)에 의해 $S_3/H$에는 몫군의 연산이 없고, [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (5)에 의해 $H/N$도 $S_3/N$의 정규부분군이 아니어서 $(S_3/N)/(H/N)$도 몫군이 아닙니다. 정리에서 $H$가 정규부분군이라는 가정은 두 몫군을 정하는 데 쓰입니다.
:::

## 확인 질문

:::check[$N = H$이면 (2)의 동형사상은 무엇인가?]
$H/N = \{N\}$은 군 $G/N$의 자명한 부분군이고, $(aN)\{N\} = \{aN\}$입니다([[quotient-group|몫군]]의 (7)). 따라서 $\tau$는 $\{aN\}$을 $aN$으로 보내는 함수이고, 이것은 [[first-isomorphism-theorem|제1 동형 정리]]의 (4)의 (i)의 동형사상 $(G/N)/\{N\} \to G/N$과 같습니다.
:::

:::check[$G$가 원소 $24$개인 군이고 $N \subseteq H$가 원소가 각각 $2$개, $8$개인 정규부분군이면 $(G/N)/(H/N)$은 원소를 몇 개 갖는가?]
$3$개입니다. (2)에 의해 이 군은 $G/H$와 동형이고, [[quotient-group|몫군]]의 (5)에 의해 $|G/H| \cdot 8 = 24$이므로 $|G/H| = 3$입니다. (3)으로 확인하면 $|G/N| = 12$, $|H/N| = 4$이고 $12 = 3 \cdot 4$입니다.
:::
