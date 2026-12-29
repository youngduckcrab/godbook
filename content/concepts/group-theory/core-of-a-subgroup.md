---
title: 부분군에 들어 있는 가장 큰 정규부분군
title_en: The Largest Normal Subgroup Contained in a Subgroup
aliases: [부분군의 핵심, 켤레들의 교집합, 가장 작은 소인수 지표의 부분군, normal core, core of a subgroup, subgroup of smallest prime index]
kind: theorem
field: group-theory
msc: ["20E07", "20B05"]
level: undergrad
summary: 부분군 H 의 켤레를 모두 겹친 것은 왼쪽 잉여류 위의 왼쪽 곱 작용의 핵이고, H 에 들어 있는 정규부분군 가운데 가장 크다. H 의 지표가 n 이면 이것의 지표는 n!을 나눈다. 따라서 지표가 원소의 개수의 가장 작은 소인수인 부분군은 정규부분군이고, 지표가 n 인 진부분군을 갖는 단순군은 S_n 의 부분군과 동형이다.
requires: [group, subgroup, left-coset, lagrange-theorem, group-action-examples, group-action, family-of-sets, normal-subgroup, group-isomorphism, prime-number, simple-group, orbit-of-an-action, alternating-group, stabilizer-and-fixed-points, first-isomorphism-theorem, homomorphism-kernel-and-image, order-of-symmetric-group, prime-factorization-exists, finite-product, factorial, integer-cancellation, euclids-lemma, subset-of-finite-set, sign-of-a-permutation, cycle-type-of-a-permutation, first-sylow-theorem]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Self Actions and Conjugacy 절의 소절 Self Actions (subsec-self-action), Lemma 'Largest Normal Subgroup' (lem-largest-normal-subgroup), source/main.ptx:7019–7040, Theorem 'Smallest Prime Index is Normal' (thm-smallest-prime-normal), 7048–7077; Theorem 'A₅ the Unique Simple Group of Order 60' (thm-simple-60)의 증명, 8379–8387; 소절 A Wealth of Problems on Simple Groups (subsec-simple-qual)의 연습문제, 8589–8611; Qualifying Exams 부록, Section I(Group Theory. June 2010 은 Groups)의 문제들: January 2023 절의 Problem 1, 23670–23698; May 2016 절의 Problem 1, 29216–29266; January 2015 절의 Problem 1, 30071–30101; June 2010 절의 Problem 2, 32554–32591"
    checked: original
    note: "출처의 Lemma(main.ptx:7019–7040)는 G/H 위의 왼쪽 곱 작용이 추이적이고 핵이 켤레들의 교집합이며 이것이 H 에 들어 있는 가장 큰 정규부분군이라는 것을 증명 없이 진술한다((1)). Theorem(7048–7077)은 지표가 |G| 의 가장 작은 소인수인 부분군이 정규부분군이라는 것이고((3)), 이 항목의 증명도 h = [H : K] 를 두는 같은 길이다. 그 증명은 7064, 7073줄에서 '|K|\\big|p!' 라 적는데, 앞 문장 G/K ≅ im(ρ) ≤ S_p 와 라그랑주 정리에서 나오는 것은 |G/K| 가 p! 을 나눈다는 것이다. 23670–23698줄과 30071–30101줄은 (3)과 같은 문제이고 앞의 풀이는 [G:K]|p! 로 적는다. 29216–29266줄은 지표가 n 인 부분군에서 (1)의 (ii)와 (2)를 유한군이라는 가정 없이 묻는 문제이고, 32554–32591줄은 지표가 7 인 경우와 7! 이 가장 좋은 한계라는 것을 묻는다. 예시 '$S_4$에서 $4$를 고정하는 부분군'은 이 물음에서 7 대신 4 를 쓴 것이다. (5)에서 핵이 자명하다는 논법은 8379–8387줄이 원소가 5 개인 집합 위의 작용에 쓴 것이다. 8589–8611줄은 원소가 150개인 단순군이 없음을 실로우 부분군 6개의 집합 위의 작용으로 보이며, 150 이 6! 을 나누지 않는다는 것을 쓴다. (5)의 '|G|는 n! 을 나눈다'를 쓰는 것과 같은 논법이다."
  - ref: judson-abstract-algebra
    loc: "15.2절 Examples and Applications, Theorem 15.10, Example 15.11 (p.184), Example 15.19 (p.186)"
    checked: original
    note: "Theorem 15.10 은 p < q 인 소수에서 원소가 pq개인 군의 원소가 q개인 부분군이 정규임을 실로우 정리로 보이고, Example 15.11 은 원소가 15개인 군이 순환군이라고 적는다. 예시 '원소가 $15$개인 군'은 같은 군에서 (3)으로 정규성을 얻는다. Example 15.19 는 원소가 48개인 군이 단순군이 아님을 원소가 16개인 두 부분군의 교집합의 정규화 부분군으로 보인다. 확인 질문 '원소가 $48$개인 군은 단순군일 수 있는가?'는 같은 결론을 (4)로 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $H$가 $G$의 [[subgroup|부분군]]이라 하자. 왼쪽 잉여류 전체의 집합 $G/H$와 지표 $[G : H]$는 [[left-coset|잉여류]]와 [[lagrange-theorem|라그랑주 정리]]의 것이고, $G/H$ 위의 왼쪽 곱 작용 $g \cdot aH = (ga)H$와 $gHg^{-1}$은 [[group-action-examples|군의 작용의 예]]의 (5), (6)의 것이다. 이 작용이 정하는 준동형을 $\theta : G \to S_{G/H}$라 하고([[group-action|군의 작용]]의 (2)), [[family-of-sets|집합족]] $\{gHg^{-1} : g \in G\}$의 교집합을
$$K = \bigcap_{g \in G} gHg^{-1}$$
로 쓴다. 다음이 성립한다.

1. (가장 큰 정규부분군)
   - (i) $K = \operatorname{Ker} \theta$이고, $K$는 $G$의 [[normal-subgroup|정규부분군]]이며 $K \subseteq H$이다.
   - (ii) $N$이 $G$의 정규부분군이고 $N \subseteq H$이면 $N \subseteq K$이다. 곧 $K$는 $H$에 들어 있는 $G$의 정규부분군 가운데 가장 크다.
   - (iii) $H$가 $G$의 정규부분군인 것은 정확히 $K = H$일 때이다.
2. (유한한 지표) $H$의 지표가 유한하고 $n = [G : H]$라 하자. $G$는 무한군이어도 된다. 그러면 $G/K$는 $S_{G/H}$의 부분군과 [[group-isomorphism|동형]]이고, $K$의 지표는 유한하며 $[G : K]$는 $n!$을 나눈다.
3. (가장 작은 소인수) $G$가 유한군이고, $p = [G : H]$가 [[prime-number|소수]]이며 $|G|$를 나누는 모든 소수 $q$가 $p \le q$를 만족하면, $H$는 $G$의 정규부분군이다.
4. (단순군의 부분군) $G$가 [[simple-group|단순군]]이고 $H \ne G$이며 $H$의 지표가 유한하고 $n = [G : H]$라 하자. 그러면 $n \ge 2$이고, $G$는 유한군이고 $S_n$의 부분군과 동형이며 $|G|$는 $n!$을 나눈다. $G$가 아벨군이 아니면 $G$는 $A_n$의 부분군과 동형이다.
5. (단순군의 추이적 작용) $G$가 단순군이고, 원소가 $n \ge 2$개인 집합 $X$에 [[orbit-of-an-action|추이적으로]] 작용한다고 하자. 그러면 이 작용이 정하는 준동형 $G \to S_X$는 단사이고, $G$는 유한군이고 $S_X$의 부분군과 동형이며 $|G|$는 $n!$을 나눈다. $G$가 아벨군이 아니면 이 준동형의 상은 [[alternating-group|교대군]] $A_X$에 포함된다.
:::

:::english
Let $G$ be a group with identity $e$ and let $H$ be a subgroup of $G$. The set $G/H$ of all left cosets and the index $[G : H]$ are those of the entries on cosets and on Lagrange's theorem, and the action $g \cdot aH = (ga)H$ of $G$ on $G/H$ by left multiplication and $gHg^{-1}$ are those of items (5) and (6) of the examples of group actions. Let $\theta : G \to S_{G/H}$ be the homomorphism determined by this action (item (2) of the entry on group actions), and write
$$K = \bigcap_{g \in G} gHg^{-1}$$
for the intersection of the family $\{gHg^{-1} : g \in G\}$. The following hold.

1. (Largest normal subgroup)
   - (i) $K = \operatorname{Ker} \theta$, and $K$ is a normal subgroup of $G$ with $K \subseteq H$.
   - (ii) If $N$ is a normal subgroup of $G$ with $N \subseteq H$, then $N \subseteq K$. That is, $K$ is the largest of the normal subgroups of $G$ contained in $H$.
   - (iii) $H$ is a normal subgroup of $G$ exactly when $K = H$.
2. (Finite index) Suppose that $H$ has finite index and put $n = [G : H]$. The group $G$ may be infinite. Then $G/K$ is isomorphic to a subgroup of $S_{G/H}$, $K$ has finite index, and $[G : K]$ divides $n!$.
3. (Smallest prime divisor) If $G$ is a finite group, $p = [G : H]$ is a prime, and every prime $q$ dividing $|G|$ satisfies $p \le q$, then $H$ is a normal subgroup of $G$.
4. (Subgroups of simple groups) Suppose that $G$ is a simple group, $H \ne G$, $H$ has finite index and $n = [G : H]$. Then $n \ge 2$, $G$ is a finite group isomorphic to a subgroup of $S_n$, and $|G|$ divides $n!$. If $G$ is not abelian, then $G$ is isomorphic to a subgroup of $A_n$.
5. (Transitive actions of simple groups) Suppose that $G$ is a simple group acting transitively on a set $X$ with $n \ge 2$ elements. Then the homomorphism $G \to S_X$ determined by this action is injective, $G$ is a finite group isomorphic to a subgroup of $S_X$, and $|G|$ divides $n!$. If $G$ is not abelian, then the image of this homomorphism is contained in the alternating group $A_X$.
:::

## 직관

$H$가 정규부분군이 아니면 켤레 $gHg^{-1}$들이 $H$와 다른 자리에 놓입니다. 이 켤레를 모두 겹쳐 놓았을 때 남는 부분이 $K$입니다. 켤레 전체의 모임은 켤레로 옮겨도 그대로이므로 $K$도 그대로이고, $H$ 안의 정규부분군은 어느 켤레에나 들어 있으므로 $K$ 안에 있습니다.

같은 $K$가 작용의 핵으로도 나타납니다. $G$는 $H$의 왼쪽 잉여류 $n$개를 치환하는데, $K$는 그 잉여류를 하나도 움직이지 않는 원소들입니다. 그래서 $G/K$는 잉여류 $n$개의 치환으로 된 군 안에 들어가고, 원소의 개수가 $n!$을 나눕니다. 지표가 작은 부분군이 있으면 지표가 그리 크지 않은 정규부분군이 반드시 따라 나온다는 뜻입니다.

단순군에서는 정규부분군이 둘뿐이라 $H \ne G$이면 $K = \{e\}$가 됩니다((4)). 그러면 군 전체가 $S_n$ 안에 들어가야 하므로, $|G|$가 $n!$을 나누지 않는 $n$은 진부분군의 지표가 될 수 없습니다. 원소의 개수가 주어진 군이 단순군인지 따질 때 이 셈을 씁니다.

## 증명

:::idea
$gHg^{-1}$은 $gH$의 안정자이므로 $K$는 모든 잉여류를 고정하는 원소 전체, 곧 $\theta$의 핵이다. (2)는 제1 동형 정리와 라그랑주 정리이고, (3)은 $[G : K]$가 $p!$과 $|G|$를 함께 나눈다는 것이다. (4)는 (5)를 $G/H$에 쓴 것이다.
:::

:::hint
(3)에서 $[G : K] = p \cdot h$로 두면 $h$는 $(p - 1)!$을 나눈다. $h$를 나누는 소수는 얼마나 클 수 있는가?
:::

:::hint
(5)의 마지막 문장: 부호를 취하는 준동형과 합성하여 $G$에서 $\{1, -1\}$로의 준동형을 만들고 그 핵을 보라.
:::

:::proof
**(1)** (i) [[stabilizer-and-fixed-points|안정자와 고정점]]의 (5)의 (iii)에 의해 $aH \in G/H$의 안정자는 $aHa^{-1}$이다. $G/H$의 모든 원소는 $aH$ 꼴이므로, $g \in G$가 $G/H$의 모든 원소를 고정하는 것은 정확히 모든 $a \in G$에서 $g \in aHa^{-1}$일 때, 곧 $g \in K$일 때이다. [[group-action|군의 작용]]의 (6)에 의해 $K = \operatorname{Ker} \theta$이고 $K$는 정규부분군이다. $K \subseteq eHe^{-1} = H$이다.

(ii) $N$이 정규부분군이고 $N \subseteq H$이면 모든 $g \in G$에서 $N = gNg^{-1} \subseteq gHg^{-1}$이므로([[normal-subgroup|정규부분군]]의 (1)) $N \subseteq K$이다.

(iii) $K = H$이면 (i)에 의해 $H$는 정규부분군이다. $H$가 정규부분군이면 (ii)를 $N = H$에 써서 $H \subseteq K$이고, $K \subseteq H$이므로 $K = H$이다.

**(2)** [[first-isomorphism-theorem|제1 동형 정리]]의 (1)에 의해 $G/K \cong \theta(G)$이고, $\theta(G)$는 $S_{G/H}$의 부분군이다([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4)). $|G/H| = n$이고 $G/H \ne \emptyset$이므로 $n$은 자연수이고, [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)에 의해 $|S_{G/H}| = n!$이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $\theta(G)$는 유한군이고 $|\theta(G)|$는 $n!$을 나눈다. 군의 동형의 (3)의 (iii)에 의해 $G/K$는 유한집합이고 $[G : K] = |G/K| = |\theta(G)|$이다.

**(3)** (1)의 (i)에 의해 $K \subseteq H$이므로 라그랑주 정리의 (3)에 의해 $h = [H : K]$로 두면 $[G : K] = p \cdot h$이다. (2)에 의해 $p \cdot h$는 $p!$을 나눈다.

$h \ge 2$라 하자. [[prime-factorization-exists|소인수분해의 존재]]와 [[finite-product|유한 곱]]의 (P4)에 의해 $h$를 나누는 소수 $q$가 있다. $h \mid [G : K]$이고 라그랑주 정리의 (1)에 의해 $[G : K] \mid |G|$이므로 $q \mid |G|$이고, 가정에 의해 $p \le q$이다. 한편 [[factorial|계승]]의 (1)에 의해 $p! = (p - 1)! \cdot p$이므로, $p \cdot h \mid p!$에서 $p$를 소거하면([[integer-cancellation|소거 법칙]]) $h \mid (p - 1)!$이다. 따라서 $q \mid (p - 1)!$이고, $(p - 1)!$은 열 $1, 2, \dots, p - 1$의 곱이므로 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $q \mid j$이고 $1 \le j \le p - 1$인 정수 $j$가 있다. 그러면 $q \le j \le p - 1 < p$이고 이것은 $p \le q$와 어긋난다.

따라서 $h = 1$이고 $|H| = |K|$이므로([[lagrange-theorem|라그랑주 정리]]의 (1)) [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $H = K$이다. (1)에 의해 $H$는 정규부분군이다.

**(5)** (4)의 증명이 (5)를 쓰므로 먼저 보인다. 이 작용이 정하는 준동형을 $f : G \to S_X$라 하자. $\operatorname{Ker} f$는 $G$의 정규부분군이므로 $\{e\}$이거나 $G$이다. $\operatorname{Ker} f = G$라 하자. $X$에 서로 다른 두 원소 $x$, $y$가 있고 작용이 추이적이므로 $g \cdot x = y$인 $g \in G$가 있는데, $f(g) = i_X$이므로 $y = x$가 되어 어긋난다. 따라서 $\operatorname{Ker} f = \{e\}$이고 $f$는 단사이다. [[group-isomorphism|군의 동형]]의 (4)에 의해 $G$는 $S_X$의 부분군 $f(G)$와 동형이고, $|S_X| = n!$이므로 라그랑주 정리의 (1)에 의해 $G$는 유한군이고 $|G| = |f(G)|$는 $n!$을 나눈다.

$G$가 아벨군이 아니라 하자. 부호 $\operatorname{sgn} : S_X \to \{1, -1\}$은 준동형이므로([[sign-of-a-permutation|치환의 부호]]의 (1)) $\sigma = \operatorname{sgn} \circ f : G \to \{1, -1\}$도 준동형이다. $\operatorname{Ker} \sigma$는 $\{e\}$이거나 $G$이다. $\{e\}$라 하면 $\sigma$는 단사이므로 $G$는 아벨군 $\{1, -1\}$의 부분군과 동형이고, 따라서 아벨군이 되어 어긋난다. 그러므로 $\operatorname{Ker} \sigma = G$이고, 모든 $g \in G$에서 $\operatorname{sgn} f(g) = 1$, 곧 $f(g) \in A_X$이다([[alternating-group|교대군]]의 (1)).

**(4)** $H \ne G$이므로 $g \notin H$인 $g \in G$가 있고 $gH \ne H$이다([[left-coset|잉여류]]의 (5)). 따라서 $n = |G/H| \ge 2$이다. [[orbit-of-an-action|궤도]]의 (6)의 (다)에 의해 $G$는 $G/H$에 추이적으로 작용하므로, $X = G/H$에 (5)를 쓰면 $G$는 유한군이고 $S_{G/H}$의 부분군과 동형이며 $|G|$는 $n!$을 나눈다. $|G/H| = n$이므로 전단사 $h : \{1, \dots, n\} \to G/H$가 있고, [[cycle-type-of-a-permutation|치환의 순환형]]의 (3)의 (i)에 의해 동형사상 $\Phi_h : S_{G/H} \to S_n$이 있다. 따라서 $G$는 $S_n$의 부분군 $\Phi_h(\theta(G))$와 동형이다. $G$가 아벨군이 아니면 (5)에 의해 $\theta(G) \subseteq A_{G/H}$이고, 같은 항목의 (3)의 (iv)에 의해 $\Phi_h(A_{G/H}) = A_n$이므로 $\Phi_h(\theta(G)) \subseteq A_n$이다.
:::

## 예시와 반례

:::example[$S_4$에서 $4$를 고정하는 부분군]
$G = S_4$이고 $H = \{\sigma \in S_4 : \sigma(4) = 4\}$라 합시다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (5)에 의해 $|H| = 3! = 6$이고 $[G : H] = 4$입니다. $g \in G$이면 $gHg^{-1}$은 $g(4)$를 고정하는 치환 전체입니다([[stabilizer-and-fixed-points|안정자와 고정점]]의 (3)). 따라서 $K$는 $1$, $2$, $3$, $4$를 모두 고정하는 치환 전체, 곧 $\{i\}$입니다.

이때 $[G : K] = 24 = 4!$이므로 (2)의 "$n!$을 나눈다"에서 $n!$과 같아지는 경우가 실제로 있습니다.
:::

:::example[원소가 $15$개인 군]
$|G| = 15$이고 $H$가 원소가 $5$개인 부분군이면 $[G : H] = 3$이고, $3$은 $15$의 가장 작은 소인수입니다. (3)에 의해 $H$는 정규부분군입니다. 원소가 $3$개인 부분군의 지표는 $5$이고 가장 작은 소인수가 아니므로, (3)은 그 부분군에 대해서는 아무 말도 하지 않습니다.
:::

:::counterexample[(3)에서 가장 작은 소인수라는 가정을 빼면: $S_3$의 $\{i, (1\ 2)\}$]
$H = \{i, (1\ 2)\}$는 $S_3$에서 지표가 $3$인 부분군입니다. $3$은 $|S_3| = 6$을 나누는 소수이지만 가장 작은 것은 $2$입니다. $(1\ 3)(1\ 2)(1\ 3)^{-1} = (2\ 3) \notin H$이므로 $H$는 정규부분군이 아니고, $H \cap (1\ 3)H(1\ 3)^{-1} = \{i\}$이므로 $K = \{i\}$입니다. 여기서 $[S_3 : K] = 6 = 3 \cdot 2$이고, 증명의 $h = 2$는 $(3 - 1)! = 2$를 나누며 $2 < 3$입니다.
:::

## 확인 질문

:::check[원소가 $48$개인 군은 단순군일 수 있는가?]
없습니다. $48 = 2^4 \cdot 3$이므로 [[first-sylow-theorem|실로우 제1 정리]]의 (3)에 의해 원소가 $16$개인 부분군 $H$가 있고 $[G : H] = 3$입니다. $G$가 단순군이면 (4)에 의해 $48$이 $3! = 6$을 나누어야 하는데 그렇지 않습니다.
:::

:::check[$G$가 무한군이고 지표가 유한한 진부분군 $H$를 가지면 $G$는 단순군일 수 있는가?]
없습니다. (4)에 의하면 그런 단순군은 유한군이어야 합니다. 직접 보면, (2)에 의해 $K$의 지표가 유한하므로 $K \ne \{e\}$이고($K = \{e\}$이면 $G$가 유한군입니다), $K \subseteq H \ne G$이므로 $K \ne G$입니다. 곧 $K$가 둘 사이의 정규부분군입니다.
:::
