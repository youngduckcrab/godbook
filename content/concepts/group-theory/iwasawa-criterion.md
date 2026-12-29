---
title: 이와사와 판정
title_en: The Iwasawa Criterion for Simplicity
aliases: [이와사와의 단순성 판정, 이와사와 보조정리, 작용으로 하는 단순성 판정, 이중 추이적 작용과 정규부분군, Iwasawa criterion, Iwasawa's lemma]
kind: theorem
field: group-theory
msc: ["20E32", "20B20"]
level: undergrad
summary: 군이 집합에 작용할 때, 한 점의 안정자 안의 아벨 정규부분군의 켤레들이 군 전체를 생성하면 추이적으로 작용하는 정규부분군은 모두 교환자 부분군을 포함한다. 군이 자신의 교환자 부분군과 같고 작용이 이중 추이적이면, 모든 점을 고정하는 원소들로 나눈 몫군은 단순군이다.
requires: [group, subgroup, normal-subgroup, quotient-group, canonical-homomorphism, group-action, orbit-of-an-action, stabilizer-and-fixed-points, doubly-transitive-actions, subgroup-generated-by-a-subset, product-of-subsets-of-a-group, normal-closure, left-coset, commutator-subgroup, subgroups-of-a-quotient-group, simple-group, alternating-group, commutator-subgroups-of-permutation-groups, three-cycles-are-conjugate-in-alternating-group, external-direct-product]
proof: full
sources:
  - ref: mathlib4-group-theory
    loc: "GroupTheory/GroupAction/Iwasawa.lean:11–35 (설명), 45–54 (IwasawaStructure), 62–80 (commutator_le), 82–95 (isSimpleGroup)"
    checked: original
    note: "출처의 IwasawaStructure 는 점마다 부분군 T x 를 정하고 T x 가 가환, T (g • x) 가 T x 의 켤레, 모든 T x 가 군을 생성한다는 세 조건을 둔다. 이 항목은 한 점 x 의 안정자의 아벨 정규부분군 A 하나로 적었다. T x = A 이면 셋째 조건은 A 의 정규닫힘이 G 라는 것이다. commutator_le 는 작용이 quasiprimitive 일 때 비자명하게 작용하는 정규부분군이 교환자 부분군을 포함한다는 것이고, 그 증명은 먼저 정규부분군이 추이적임을 얻은 뒤 추이성만 쓴다. (2)는 그 뒷부분이고, '모든 점을 고정하지는 않는 정규부분군이 추이적'이라는 (3)의 가정이 앞부분에 해당한다. isSimpleGroup 은 작용이 faithful 인 경우이고, 이 항목은 모든 점을 고정하는 부분군 K 로 나눈 몫군까지 적었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며, $G$가 집합 $X$에 작용한다고 하자($G$와 $X$는 무한집합이어도 된다). 작용은 [[group-action|군의 작용]], 추이적 작용은 [[orbit-of-an-action|궤도]]의 (6), 안정자 $G_x$는 [[stabilizer-and-fixed-points|안정자와 고정점]], $\operatorname{Ncl}_G(A)$는 [[normal-closure|정규닫힘]], $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]], 부분집합의 곱 $NA$는 [[product-of-subsets-of-a-group|부분집합의 곱]], 단순군은 [[simple-group|단순군]]의 것이다. $G$의 부분군 $N$이 추이적으로 작용한다는 것은 군의 작용의 (4)로 제한한 $N$의 작용이 추이적이라는 뜻이다.
$$
\begin{aligned}
K = \{&g \in G : \text{모든 } x \in X \text{에서} \\
&g \cdot x = x\}
\end{aligned}
$$
로 쓴다. $K$는 군의 작용의 (6)에 의해 $G$의 정규부분군이다.

이 작용이 **이중 추이적**(doubly transitive)인 것은 정확히 $X$에 서로 다른 두 원소가 있고, $x \ne y$이고 $x' \ne y'$인 모든 $x, y, x', y' \in X$에 대하여 $g \cdot x = x'$이고 $g \cdot y = y'$인 $g \in G$가 있을 때이다. $G$가 유한군이고 $X$가 유한집합이면 [[doubly-transitive-actions|이중 추이적 작용]]의 정의와 같은 말이다.

다음이 성립한다.

1. (이중 추이적 작용의 정규부분군) 작용이 이중 추이적이고 $N$이 $N \nsubseteq K$인 $G$의 정규부분군이면, $N$은 $X$에 추이적으로 작용한다.
2. (교환자 부분군을 포함한다) $x \in X$이고 $A$가 군 $G_x$의 정규부분군인 아벨군이며 $\operatorname{Ncl}_G(A) = G$라 하자. $N$이 $X$에 추이적으로 작용하는 $G$의 정규부분군이면 $G = NA$이고 $\langle \operatorname{Comm}(G) \rangle \subseteq N$이다.
3. (이와사와 판정) $x$와 $A$가 (2)와 같고, $\langle \operatorname{Comm}(G) \rangle = G$이며, $N \nsubseteq K$인 $G$의 모든 정규부분군 $N$이 $X$에 추이적으로 작용한다고 하자. 그러면 $G$의 모든 정규부분군 $N$에 대하여 $N \subseteq K$이거나 $N = G$이다. $K \ne G$이면 몫군 $G/K$는 단순군이다.
4. (이중 추이적인 경우) 작용이 이중 추이적이고, $x$와 $A$가 (2)와 같으며, $\langle \operatorname{Comm}(G) \rangle = G$이면 $K \ne G$이고 $G/K$는 단순군이다. 특히 $K = \{e\}$이면 $G$는 단순군이다.
:::

:::english
Let $G$ be a group with identity $e$ acting on a set $X$ ($G$ and $X$ may be infinite). Actions, transitive actions, stabilizers $G_x$, the normal closure $\operatorname{Ncl}_G(A)$, the commutator subgroup $\langle \operatorname{Comm}(G) \rangle$, the product $NA$ of subsets, and simple groups are those of the corresponding entries. A subgroup $N$ of $G$ acts transitively if the action restricted to $N$ is transitive. We write
$$
\begin{aligned}
K = \{&g \in G : g \cdot x = x \\
&\text{for all } x \in X\}.
\end{aligned}
$$
It is a normal subgroup of $G$.

The action is **doubly transitive** if and only if $X$ has two distinct elements and for all $x, y, x', y' \in X$ with $x \ne y$ and $x' \ne y'$ there is $g \in G$ with $g \cdot x = x'$ and $g \cdot y = y'$. If $G$ and $X$ are finite, this is the same as the definition in the entry on doubly transitive actions.

The following hold.

1. (Normal subgroups of a doubly transitive action) If the action is doubly transitive and $N$ is a normal subgroup of $G$ with $N \nsubseteq K$, then $N$ acts transitively on $X$.
2. (Containing the commutator subgroup) Let $x \in X$, let $A$ be an abelian group that is a normal subgroup of the group $G_x$, and suppose $\operatorname{Ncl}_G(A) = G$. If $N$ is a normal subgroup of $G$ acting transitively on $X$, then $G = NA$ and $\langle \operatorname{Comm}(G) \rangle \subseteq N$.
3. (The Iwasawa criterion) Let $x$ and $A$ be as in (2), let $\langle \operatorname{Comm}(G) \rangle = G$, and suppose that every normal subgroup $N$ of $G$ with $N \nsubseteq K$ acts transitively on $X$. Then every normal subgroup $N$ of $G$ satisfies $N \subseteq K$ or $N = G$. If $K \ne G$, then the quotient group $G/K$ is simple.
4. (The doubly transitive case) If the action is doubly transitive, $x$ and $A$ are as in (2), and $\langle \operatorname{Comm}(G) \rangle = G$, then $K \ne G$ and $G/K$ is simple. In particular, if $K = \{e\}$, then $G$ is simple.
:::

## 직관

단순군임을 보이려면 정규부분군 $N$을 아무거나 하나 잡아 그것이 너무 작거나 전체라는 것을 보여야 합니다. 군의 원소를 직접 다루는 대신 군이 어떤 집합에 작용하는 모습을 이용하는 것이 이와사와의 판정입니다.

생각은 두 걸음입니다. 첫째, 작용이 점들을 충분히 자유롭게 옮기면 정규부분군 $N$도 점 하나를 움직이기만 하면 모든 점을 모든 곳으로 옮깁니다((1)). 점 $y$를 $z$로 옮기는 $n \in N$이 있으면, $n$의 켤레는 여전히 $N$의 원소이면서 다른 두 점에서 같은 일을 하기 때문입니다. 둘째, $N$이 추이적이면 $G$의 원소는 $N$의 원소와 점 $x$를 고정하는 원소의 곱입니다. 그래서 $A$를 $G$의 원소로 켤레 취한 것은 $N$의 원소로 켤레 취한 것과 같아지고, 몫군 $G/N$에서는 $N$이 사라지므로 $A$의 켤레들이 모두 $A$의 상 하나로 겹칩니다. $A$의 켤레들이 $G$를 생성하므로 $G/N$은 $A$의 상이고, $A$가 아벨군이니 $G/N$도 아벨군입니다((2)). $G$가 자신의 교환자 부분군과 같으면 아벨군인 몫군은 자명군뿐이므로 $N = G$입니다((3)).

(3)의 가정은 이중 추이성보다 약합니다. 이 항목에서는 (4)의 꼴만 다음 항목에 쓰지만, 증명이 실제로 쓰는 것은 정규부분군의 추이성뿐이라는 것을 보이려고 나누어 적었습니다.

## 증명

:::idea
(1)은 $n \cdot y \ne y$인 점 $y$에서 출발해, 순서쌍 $(y, n \cdot y)$를 원하는 순서쌍 $(u, v)$로 옮기는 $g$로 $n$의 켤레를 취합니다. (2)는 $g = nk$($n \in N$, $k \in G_x$)로 쓰고 $gAg^{-1} \subseteq NA$를 봅니다. (3)은 (2)와 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 대응입니다.
:::

:::hint
(2)에서 $nan^{-1}$을 $n \cdot (an^{-1}a^{-1}) \cdot a$로 묶어 보세요. 가운데가 $N$의 원소입니다.
:::

:::proof
**(1)** $N \nsubseteq K$이므로 $n \cdot y \ne y$인 $n \in N$과 $y \in X$가 있다. $u, v \in X$라 하자. $u = v$이면 $e \cdot u = v$이다. $u \ne v$이면 이중 추이성에 의해 $g \cdot y = u$이고 $g \cdot (n \cdot y) = v$인 $g \in G$가 있다. $N$이 [[normal-subgroup|정규부분군]]이므로 $gng^{-1} \in N$이고
$$
\begin{aligned}
(gng^{-1}) \cdot u &= g \cdot \bigl(n \cdot (g^{-1} \cdot u)\bigr) \\
&= g \cdot (n \cdot y) = v
\end{aligned}
$$
이다. $X \ne \emptyset$이므로 $N$은 추이적으로 작용한다.

**(2)** [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)에 의해 $NA$는 $G$의 부분군이다. $g \in G$와 $a \in A$를 잡자. $N$이 추이적으로 작용하므로 $n \cdot x = g \cdot x$인 $n \in N$이 있다. $k = n^{-1}g$로 두면 $k \cdot x = n^{-1} \cdot (g \cdot x) = x$이므로 $k \in G_x$이다. $A$가 $G_x$의 정규부분군이므로 $a' = kak^{-1} \in A$이고
$$
\begin{aligned}
gag^{-1} &= n(kak^{-1})n^{-1} = na'n^{-1} \\
&= n\bigl(a'n^{-1}a'^{-1}\bigr)a'
\end{aligned}
$$
이다. $N$이 정규부분군이므로 $a'n^{-1}a'^{-1} \in N$이고, 따라서 $gag^{-1} \in NA$이다. 곧 $A$의 원소의 켤레는 모두 부분군 $NA$의 원소이므로, 정규닫힘의 정의와 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $G = \operatorname{Ncl}_G(A) \subseteq NA$이다. 곧 $G = NA$이다.

$G$의 원소 $na$($n \in N$, $a \in A$)에 대하여 $na = a(a^{-1}na)$이고 $a^{-1}na \in N$이므로, [[left-coset|잉여류]]의 (3)에 의해 $(na)N = aN$이다. 따라서 [[quotient-group|몫군]] $G/N$의 모든 원소는 $aN$($a \in A$) 꼴이다. $a, b \in A$이면 $(aN)(bN) = (ab)N = (ba)N = (bN)(aN)$이므로 $G/N$은 아벨군이고, [[commutator-subgroup|교환자 부분군]]의 (3)에 의해 $\langle \operatorname{Comm}(G) \rangle \subseteq N$이다.

**(3)** $N$이 $G$의 정규부분군이고 $N \nsubseteq K$라 하자. 가정에 의해 $N$은 추이적으로 작용하고, (2)에 의해 $G = \langle \operatorname{Comm}(G) \rangle \subseteq N$이므로 $N = G$이다.

$K \ne G$라 하자. $K \in G/K$와 다른 잉여류가 있으므로 $G/K$는 자명군이 아니다. $S$가 $G/K$의 정규부분군이라 하고 $\pi : G \to G/K$를 [[canonical-homomorphism|표준 준동형]]이라 하자. [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (3), (5)에 의해 $K \subseteq H$이고 $S = \pi(H)$인 $G$의 정규부분군 $H$가 있다. 앞의 결론에 의해 $H \subseteq K$이거나 $H = G$이다. $H \subseteq K$이면 $H = K$이고 $S = \{K\}$이며, $H = G$이면 $S = G/K$이다. 따라서 $G/K$는 단순군이다.

**(4)** $X$에 서로 다른 두 원소 $y, z$가 있고, 순서쌍 $(y, z)$를 $(z, y)$로 옮기는 $g \in G$가 있다. $g \cdot y = z \ne y$이므로 $g \notin K$이고 $K \ne G$이다. (1)에 의해 (3)의 가정이 성립하므로 $G/K$는 단순군이다.

$K = \{e\}$이면 $K \ne G$에서 $G \ne \{e\}$이고, (3)의 앞 결론에 의해 $G$의 정규부분군 $N$은 $\{e\}$이거나 $G$이다. 따라서 $G$는 단순군이다.
:::

## 예시와 반례

:::example[다섯 점 위의 교대군에 판정 쓰기]
$X = \{1, 2, 3, 4, 5\}$ 위의 [[alternating-group|교대군]] $A_5$의 작용은 이중 추이적이고([[doubly-transitive-actions|이중 추이적 작용]]의 (5)) $K = \{i_X\}$입니다. 점 $5$의 안정자 $G_5$는 $5$를 고정하는 짝치환들이고, 그 안에서
$$
\begin{aligned}
A = \{&i_X,\ (1\ 2)(3\ 4), \\
&(1\ 3)(2\ 4),\ (1\ 4)(2\ 3)\}
\end{aligned}
$$
는 아벨 정규부분군입니다. $\operatorname{Ncl}_{A_5}(A)$는 $(1\ 2)(3\ 4)$를 $A_5$의 원소 $(3\ 4\ 5)$로 켤레 취한 $(1\ 2)(4\ 5)$도 원소로 갖고, 두 원소의 곱 $(1\ 2)(3\ 4)(1\ 2)(4\ 5) = (3\ 4)(4\ 5) = (3\ 4\ 5)$도 원소로 갖습니다. 길이 $3$인 순환치환을 하나라도 원소로 갖는 정규부분군은 $A_5$이므로([[three-cycles-are-conjugate-in-alternating-group|교대군에서 길이 3인 순환치환의 켤레]]의 (3)) $\operatorname{Ncl}_{A_5}(A) = A_5$입니다. 또 $\langle \operatorname{Comm}(A_5) \rangle = A_5$입니다([[commutator-subgroups-of-permutation-groups|대칭군과 교대군의 교환자 부분군]]의 (2)). 따라서 (4)에 의해 $A_5$는 단순군입니다.
:::

:::counterexample[네 점 위의 교대군은 자신의 교환자 부분군과 다르다]
$A_4$가 $\{1, 2, 3, 4\}$에 작용하면 작용은 이중 추이적이고 $K$는 자명한 부분군입니다. 점 $4$의 안정자 $A = \{i, (1\ 2\ 3), (1\ 3\ 2)\}$는 그 자신이 아벨군이고, $\operatorname{Ncl}_{A_4}(A)$는 길이 $3$인 순환치환을 원소로 갖는 정규부분군이라 $A_4$입니다. 그런데 교환자 부분군은 원소가 $4$개인 $V$이므로(대칭군과 교대군의 교환자 부분군의 (3)) (4)의 마지막 가정만 깨집니다. $V$는 $A_4$의 정규부분군이고 $A_4$는 단순군이 아닙니다. (2)는 이 경우에도 맞습니다. $V$는 네 점 위에 추이적으로 작용하고, $A_4 = VA$이며, 교환자 부분군 $V$를 포함합니다.
:::

:::counterexample[다섯 점의 순서쌍 위의 A₅ × A₅의 작용]
$X = \{1, \dots, 5\} \times \{1, \dots, 5\}$에 $G = A_5 \times A_5$([[external-direct-product|두 군의 직곱]])가 $(\sigma, \tau) \cdot (y, z) = (\sigma(y), \tau(z))$로 작용한다고 합시다. 앞의 예의 $A$로 $A \times A$를 만들면 이것은 $(5, 5)$의 안정자 $G_5 \times G_5$의 아벨 정규부분군입니다. $A \times A$의 정규닫힘과 $G$의 교환자 부분군은 둘 다 $A_5 \times \{i\}$와 $\{i\} \times A_5$를 포함하므로 $G$ 전체입니다. 그러나 정규부분군 $A_5 \times \{i\}$는 둘째 좌표를 바꾸지 못해 추이적이지 않고, $K$에 들지도 않습니다. (3)의 가정 가운데 정규부분군의 추이성만 깨지고 $G$는 단순군이 아닙니다.
:::

## 확인 질문

:::check[$X$의 원소가 하나뿐이면 (3)은 무엇을 말하는가?]
$K = G$이므로 모든 정규부분군이 $K$에 들고, (3)의 결론 '$N \subseteq K$이거나 $N = G$'는 저절로 참입니다. 몫군에 관한 문장은 $K \ne G$일 때만 말하므로 단순군에 대해서는 아무것도 말하지 않습니다. 이 작용은 서로 다른 두 원소가 없으므로 이중 추이적이 아닙니다.
:::

:::check[$S_3$이 $\{1, 2, 3\}$에 작용할 때 $A = \{i, (1\ 2)\}$로 (2)를 쓰면 무엇이 나오는가?]
$A$는 점 $3$의 안정자 전체이고 아벨군입니다. $(1\ 2)$의 켤레는 호환 셋이고 이들이 $S_3$을 생성하므로 $\operatorname{Ncl}_{S_3}(A) = S_3$입니다. $N = A_3$은 세 점 위에 추이적으로 작용하는 정규부분군이므로 (2)에 의해 $S_3 = A_3A$이고 교환자 부분군은 $A_3$에 포함됩니다. 실제로 둘은 같습니다([[commutator-subgroups-of-permutation-groups|대칭군과 교대군의 교환자 부분군]]의 (1)). $\langle \operatorname{Comm}(S_3) \rangle \ne S_3$이므로 (3)과 (4)는 쓸 수 없습니다.
:::
