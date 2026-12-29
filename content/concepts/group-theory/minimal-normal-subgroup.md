---
title: 극소 정규부분군
title_en: Minimal Normal Subgroups
aliases: [극소정규부분군, 최소 정규부분군, 가해군의 극대 부분군의 지표, minimal normal subgroup, chief factor, index of a maximal subgroup of a solvable group]
kind: theorem
field: group-theory
msc: ["20D10", "20D30", "20E28"]
level: undergrad
summary: 자명하지 않은 정규부분군 가운데 더 작은 것이 들어 있지 않은 것을 극소 정규부분군이라 한다. 유한 가해군인 극소 정규부분군은 어떤 소수 p에 대한 기본 아벨 p-군이다. 따라서 유한 가해군의 극대 부분군의 지표는 소수의 거듭제곱이다. 유한 멱영군의 극소 정규부분군은 중심에 들어 있고 원소가 소수 개이다.
requires: [prime-number, well-ordering-principle, prime-factorization-exists, prime-power-divisors, group, number-groups, subgroup, subgroup-examples, normal-subgroup, quotient-group, lagrange-theorem, order-divides-group-order, product-of-subsets-of-a-group, product-formula-for-subgroups, subgroups-of-a-quotient-group, group-action-examples, core-of-a-subgroup, commutator-subgroup, derived-series, solvable-group, solvable-subgroups-and-images, simple-group, simplicity-of-alternating-group, symmetric-group, alternating-group, cauchy-theorem, torsion-subsets-of-abelian-groups, characteristic-subgroup, elementary-abelian-group, p-group, nilpotent-group, maximal-subgroup, normalizers-in-nilpotent-groups]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 The Frattini subgroup 절, Lemma (lem:minimal_normal), schur_zassenhaus.tex:38–52; An application to solvable groups 절, Theorem (thm:solvable_maximal), schur_zassenhaus.tex:703–722"
    checked: original
    note: "앞의 보조정리는 (2)의 첫 문장이고 증명도 같은 길이다. 출처는 극소 정규부분군이라는 말을 정의 없이 쓴다. 뒤의 정리는 유한 가해군 G 와 |G| 를 나누는 소수 p 마다 지표가 p 의 거듭제곱인 극대 부분군이 있다는 것으로, (3)과 다른 진술이다."
  - ref: mathcomp-solvable
    loc: "minnormal_charsimple, charsimple_solvable, minnormal_solvable, solvable_norm_abelem, maximal.v:498–503, 642–661, 663–672"
    checked: original
    note: "minnormal_solvable(654)은 (2)에 해당하고, minnormal_charsimple(498)은 (5)에 해당한다. 출처는 특성부분군이 둘뿐인 가해군이 기본 아벨군이라는 것(642)을, 그런 군이 서로 동형인 단순군들의 직곱이라는 것으로 증명한다. 이 항목의 증명은 교환자 부분군과 p-꼬임 부분군만 쓴다."
  - ref: judson-abstract-algebra
    loc: "13.4절 Exercises, 연습문제 19 (p.166)"
    checked: original
    note: "출처 연습문제 19 는 원소가 둘 이상인 유한 가해군에 자명하지 않은 아벨 정규부분군이 있음을 보이게 한다. 이 항목의 (1)과 (2)를 함께 쓰면 그 결론이 나온다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 기본 아벨 $p$-군은 [[elementary-abelian-group|기본 아벨군]], 가해군은 [[solvable-group|가해군]], 멱영군은 [[nilpotent-group|멱영군]], 극대 부분군은 [[maximal-subgroup|극대 부분군]], 지표는 [[lagrange-theorem|라그랑주 정리]], 중심 $Z(G)$는 [[subgroup-examples|부분군의 예]]의 (5)의 것이다.

$G$의 [[normal-subgroup|정규부분군]] $N$이 $G$의 **극소 정규부분군**(minimal normal subgroup)인 것은 정확히 $N \ne \{e\}$이고, $K \subseteq N$인 $G$의 모든 정규부분군 $K$에 대하여 $K = \{e\}$이거나 $K = N$일 때이다. $K$가 군 $N$의 정규부분군이기만 한 것은 따지지 않는다.

다음이 성립한다.

1. (존재) $G$가 유한군이고 $K$가 $K \ne \{e\}$인 $G$의 정규부분군이면, $N \subseteq K$인 $G$의 극소 정규부분군 $N$이 있다.
2. (가해군인 경우) $N$이 $G$의 극소 정규부분군이고 $N$이 유한군이며 가해군이면, $N$은 어떤 [[prime-number|소수]] $p$에 대한 기본 아벨 $p$-군이다. 이런 소수 $p$는 하나뿐이고 $|N| = p^k$인 자연수 $k$가 있다. 특히 $G$가 유한 가해군이면 $G$의 모든 극소 정규부분군이 그렇다.
3. (가해군의 극대 부분군) $G$가 유한 가해군이고 $M$이 $G$의 극대 부분군이면, $[G : M] = p^k$인 소수 $p$와 자연수 $k$가 있다.
4. (멱영군인 경우) $G$가 유한 멱영군이고 $N$이 $G$의 극소 정규부분군이면 $N \subseteq Z(G)$이고 $|N|$은 소수이다.
5. (특성부분군과 다른 정규부분군) $N$이 $G$의 극소 정규부분군이라 하자. 군 $N$의 [[characteristic-subgroup|특성부분군]]은 $\{e\}$와 $N$뿐이다. $L$이 $G$의 정규부분군이면 $N \subseteq L$이거나 $N \cap L = \{e\}$이다.
:::

:::english
Let $G$ be a group with identity $e$. Elementary abelian $p$-groups, solvable groups, nilpotent groups, maximal subgroups, the index and the center $Z(G)$ are those of the corresponding entries.

A normal subgroup $N$ of $G$ is a **minimal normal subgroup** of $G$ exactly when $N \ne \{e\}$ and, for every normal subgroup $K$ of $G$ with $K \subseteq N$, either $K = \{e\}$ or $K = N$. Subgroups $K$ that are only normal in the group $N$ are not considered.

The following hold.

1. (Existence) If $G$ is finite and $K$ is a normal subgroup of $G$ with $K \ne \{e\}$, then there is a minimal normal subgroup $N$ of $G$ with $N \subseteq K$.
2. (The solvable case) If $N$ is a minimal normal subgroup of $G$ and $N$ is finite and solvable, then $N$ is an elementary abelian $p$-group for some prime $p$. This prime $p$ is unique, and $|N| = p^k$ for some natural number $k$. In particular this holds for every minimal normal subgroup of $G$ if $G$ is a finite solvable group.
3. (Maximal subgroups of solvable groups) If $G$ is a finite solvable group and $M$ is a maximal subgroup of $G$, then there are a prime $p$ and a natural number $k$ with $[G : M] = p^k$.
4. (The nilpotent case) If $G$ is a finite nilpotent group and $N$ is a minimal normal subgroup of $G$, then $N \subseteq Z(G)$ and $|N|$ is prime.
5. (Characteristic subgroups and other normal subgroups) Let $N$ be a minimal normal subgroup of $G$. The only characteristic subgroups of the group $N$ are $\{e\}$ and $N$. If $L$ is a normal subgroup of $G$, then $N \subseteq L$ or $N \cap L = \{e\}$.
:::

## 직관

큰 군을 알아보는 흔한 방법은 정규부분군으로 나누어 작은 군으로 옮겨 가는 것입니다. 나눌 정규부분군을 가장 작게 잡으면 그것이 극소 정규부분군입니다. 이 정리는 군이 가해군이면 그 조각이 아주 단순하다고 말합니다. 조각은 언제나 원소가 $p$개인 체 위의 벡터공간입니다((2)). 그래서 유한 가해군에 관한 귀납법은 극소 정규부분군으로 나누는 것에서 시작하는 일이 많습니다.

극소라는 조건은 $N$을 혼자 놓고 보아서는 알 수 없습니다. $S_4$의 부분군 $V$에는 원소가 $2$개인 부분군이 셋 있지만, 어느 것도 $S_4$에서 정규가 아닙니다. $S_4$의 켤레가 셋을 서로 옮기기 때문입니다.

(2)의 증명은 "$N$에서 자연스럽게 정해지는 부분군"을 차례로 살펴봅니다. 교환자 부분군도, $x^p = e$인 원소 전체도 $N$의 특성부분군이므로 $G$의 정규부분군이 되고, 극소라는 조건 때문에 $\{e\}$이거나 $N$ 전체일 수밖에 없습니다.

(3)은 멱영군에서 극대 부분군의 지표가 소수였던 것을 가해군으로 넓힌 것입니다. 가해군에서는 소수 대신 소수의 거듭제곱이 됩니다. $A_4$의 원소가 $3$개인 부분군은 지표가 $4$인 극대 부분군입니다.

## 증명

:::idea
정규부분군의 특성부분군은 전체 군의 정규부분군이다. 그러므로 극소 정규부분군 $N$에는 자명하지 않은 특성부분군이 $N$ 자신뿐이다. (3)은 $M$에 들어 있는 가장 큰 정규부분군으로 나눈 다음, 몫의 극소 정규부분군이 $M$에 들어 있지 않다는 것을 쓴다.
:::

:::hint
(3)에서 $K$를 $M$에 들어 있는 $G$의 가장 큰 정규부분군, $L/K$를 $G/K$의 극소 정규부분군이라 하면 $LM = G$입니다. $[G : M]$을 $L$의 원소의 개수로 나타내 보십시오.
:::

:::proof
**(5)** $K$가 군 $N$의 특성부분군이면 [[characteristic-subgroup|특성부분군]]의 (3)의 (i)에 의해 $K$는 $G$의 정규부분군이므로 $K = \{e\}$이거나 $K = N$이다. $L$이 $G$의 정규부분군이면 [[normal-subgroup|정규부분군]]의 (5)에 의해 $N \cap L$은 $N$에 들어 있는 $G$의 정규부분군이므로 $\{e\}$이거나 $N$이다. 뒤의 경우 $N \subseteq L$이다.

**(1)** $K' \subseteq K$이고 $K' \ne \{e\}$인 $G$의 정규부분군 $K'$의 원소의 개수 전체의 집합은 $|K|$를 품으므로, [[well-ordering-principle|정렬 원리]]의 (2)에 의해 최소 원소가 있다. 원소의 개수가 이 최소 원소인 그런 정규부분군을 $N$이라 하자. $K' \subseteq N$이고 $K' \ne \{e\}$인 $G$의 정규부분군 $K'$은 $K' \subseteq K$이므로 $|K'| \ge |N|$이고, 따라서 $K' = N$이다.

**(2)** 특성부분군의 (4)의 (iii)에 의해 $C = \langle \operatorname{Comm}(N) \rangle$은 $N$의 특성부분군이므로 (5)에 의해 $C = \{e\}$이거나 $C = N$이다. $C = N$이면 [[derived-series|유도열]]의 (4)에 의해 $N$의 유도열의 항은 모두 $N$이고, $N \ne \{e\}$이므로 그 (5)에 의해 $N$은 가해군이 아니다. 따라서 $C = \{e\}$이고 [[commutator-subgroup|교환자 부분군]]의 (4)에 의해 $N$은 아벨군이다.

$|N| \ge 2$이므로 $|N|$을 나누는 소수 $p$가 있다([[prime-factorization-exists|소인수분해의 존재]]). [[cauchy-theorem|코시 정리]]에 의해 $T_p(N) = \{x \in N : x^p = e\}$는 $\{e\}$가 아니고, 특성부분군의 (4)의 (iv)에 의해 $N$의 특성부분군이다. (5)에 의해 $T_p(N) = N$이므로 $N$은 기본 아벨 $p$-군이다. 기본 아벨군의 (3)에 의해 $|N| = p^k$이고 $N \ne \{e\}$이므로 $k \ge 1$이다. $N$은 $p$-군이고 원소가 둘 이상이므로 [[p-group|p-군]]의 (2)에 의해 $p$는 하나뿐이다. $G$가 유한 가해군이면 [[solvable-subgroups-and-images|가해군의 부분군과 준동형상]]의 (1)에 의해 $N$도 유한 가해군이다.

**(3)** $K = \bigcap_{g \in G} gMg^{-1}$로 두자. [[core-of-a-subgroup|부분군에 들어 있는 가장 큰 정규부분군]]의 (1)에 의해 $K$는 $G$의 정규부분군이고, $M$에 들어 있는 $G$의 정규부분군은 모두 $K$에 들어 있다. $K \subseteq M \ne G$이므로 $G/K$는 원소가 둘 이상이고, 가해군의 부분군과 준동형상의 (4)에 의해 유한 가해군이다. (1)과 (2)에 의해 $G/K$의 극소 정규부분군 $S$가 있고 $|S| = p^j$인 소수 $p$와 자연수 $j$가 있다. [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (2), (3), (5)에 의해 $S = L/K$이고 $K \subseteq L$인 $G$의 정규부분군 $L$이 있으며 $L \ne K$이다.

$L \subseteq M$이면 $L \subseteq K$가 되어 어긋나므로 $L \not\subseteq M$이다. [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)에 의해 $LM$은 $M$을 품는 부분군이고 $M$과 다르므로 $LM = G$이다. [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]의 (2)에 의해 $|G| \cdot |L \cap M| = |L| \cdot |M|$이므로
$$[G : M] = [L : L \cap M]$$
이다. $K \subseteq L \cap M \subseteq L$이므로 라그랑주 정리의 (3)에 의해 이 수는 $[L : K] = |S| = p^j$를 나눈다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $[G : M] = p^k$($0 \le k \le j$)이고, $M \ne G$이므로 $k \ge 1$이다.

**(4)** [[normalizers-in-nilpotent-groups|멱영군의 정규화 부분군과 극대 부분군]]의 (3)에 의해 $A \subseteq N \cap Z(G)$이고 $|A|$가 소수인 $G$의 정규부분군 $A$가 있다. $N$이 극소이므로 $A = N$이다.
:::

## 예시와 반례

:::example[$S_4$의 부분군 $V$]
[[alternating-group|교대군]]의 (6)의 $V = \{i, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\}$는 [[derived-series|유도열]]의 (7)과 (1)에 의해 $S_4$의 정규부분군입니다. $(1\ 2\ 3)$으로 만든 켤레는 $(1\ 2)(3\ 4)$를 $(2\ 3)(1\ 4)$로, 이것을 $(3\ 1)(2\ 4)$로 보냅니다. 따라서 $V$에 들어 있고 $\{i\}$가 아닌 $S_4$의 정규부분군은 세 원소를 모두 품어 $V$입니다. 곧 $V$는 $S_4$의 극소 정규부분군이고, (2)가 말하는 대로 기본 아벨 $2$-군입니다. $V$를 전체 군으로 보면 $V$는 $V$의 극소 정규부분군이 아닙니다. $\{i, (1\ 2)(3\ 4)\}$가 더 작은 정규부분군입니다.
:::

:::counterexample[가해군이 아닌 극소 정규부분군 $A_5$]
$A_5$는 [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 단순군이므로 $A_5$의 극소 정규부분군은 $A_5$ 자신입니다. $A_5$는 아벨군이 아니므로 기본 아벨군이 아니고, 원소의 개수 $60$은 소수의 거듭제곱이 아닙니다. (2)에서 가해군이라는 가정을 뺄 수 없습니다.

(3)도 깨집니다. $a = (1\ 2\ 3\ 4\ 5)$, $b = (2\ 5)(3\ 4)$로 두면 $a, b \in A_5$이고 $bab^{-1} = (1\ 5\ 4\ 3\ 2) = a^{-1}$입니다. 따라서 $D = \langle a \rangle \cup \langle a \rangle b$는 원소가 $10$개인 $A_5$의 부분군이고 지표는 $6$입니다. 이것은 극대 부분군입니다. $D \subseteq K$이고 $K \ne D$, $K \ne A_5$인 부분군 $K$가 있으면 $|K|$는 $10$의 배수이고 $60$의 약수이므로 $20$이나 $30$이고 지표는 $3$이나 $2$입니다. 그러면 [[core-of-a-subgroup|부분군에 들어 있는 가장 큰 정규부분군]]의 (4)에 의해 $60$이 $3! = 6$이나 $2! = 2$를 나누어야 하므로 어긋납니다. 지표 $6$은 소수의 거듭제곱이 아닙니다.
:::

:::counterexample[극소 정규부분군이 없는 군 $\mathbb{Z}$]
$(\mathbb{Z}, +)$에서 $\{0\}$이 아닌 부분군은 $0$이 아닌 정수 $n$을 하나 품고, 그러면 $2n\mathbb{Z}$를 품습니다. $n$을 그 부분군의 가장 작은 양의 원소로 잡으면 $2n\mathbb{Z}$는 $n$을 품지 않으므로 더 작은 정규부분군이고 $\{0\}$이 아닙니다. 따라서 $\mathbb{Z}$에는 극소 정규부분군이 없습니다. (1)에서 유한군이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[단순군의 극소 정규부분군은 무엇인가?]
군 자신 하나입니다. [[simple-group|단순군]]의 정규부분군은 $\{e\}$와 군 전체뿐이고 둘은 다르기 때문입니다.
:::

:::check[유한 가해군이면서 단순군인 군은 어떤 군인가?]
원소가 소수 개인 군입니다. 그런 군 $G$는 자기 자신의 극소 정규부분군이므로 (2)에 의해 아벨군이고, [[simple-group|단순군]]의 (3)에 의해 $|G|$는 소수입니다. 거꾸로 원소가 소수 개인 군은 단순군이고 아벨군이므로 가해군입니다.
:::
