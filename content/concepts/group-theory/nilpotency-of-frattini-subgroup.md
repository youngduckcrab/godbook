---
title: 프라티니 부분군과 멱영성
title_en: The Frattini Subgroup and Nilpotency
aliases: [프라티니 정리, 프라티니 부분군의 멱영성, nilpotency of the Frattini subgroup, Frattini's theorem]
kind: theorem
field: group-theory
msc: ["20D25", "20D15"]
level: undergrad
summary: 유한군의 프라티니 부분군은 멱영군이다. 유한군의 정규부분군이 프라티니 부분군을 품고 그것으로 나눈 몫이 멱영군이면 그 정규부분군도 멱영군이다. 따라서 유한군이 멱영군인 것은 정확히 프라티니 부분군으로 나눈 몫군이 멱영군일 때이고, 또 정확히 그 몫군이 아벨군일 때이다.
requires: [prime-number, group, subgroup, subgroup-examples, normal-subgroup, quotient-group, lagrange-theorem, order-divides-group-order, order-of-an-element, product-of-subsets-of-a-group, subgroups-of-a-quotient-group, centralizer-and-normalizer, characteristic-subgroup, commutator-subgroup, p-group, cauchy-theorem, sylow-subgroup, symmetric-group, alternating-group, simplicity-of-alternating-group, quaternion-group, semidirect-product-examples, nilpotent-group, subgroups-and-quotients-of-nilpotent-groups, maximal-subgroup, normalizers-in-nilpotent-groups, frattini-argument, finite-nilpotent-groups, frattini-subgroup]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 The Frattini subgroup 절, Theorem (thm:Frattini), schur_zassenhaus.tex:215–227"
    checked: original
    note: "출처는 (1)을 프라티니 논법과 'G=HΦ(G) 이면 H=G' 로 증명한다. 이 항목은 같은 논법을 프라티니 부분군을 품는 정규부분군으로 넓힌 (2)를 증명하고 (1)을 그 특별한 경우로 얻는다."
  - ref: mathlib4-group-theory
    loc: "GroupTheory/Frattini.lean:58–74(frattini_nilpotent)"
    checked: original
    note: "출처는 (1)을 실로우 부분군이 모두 정규이면 멱영군이라는 판정과 프라티니 논법으로 증명한다. 앞 출처와 같은 길이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한 [[group|군]]이고 $e$가 그 항등원이라 하자. 멱영군은 [[nilpotent-group|멱영군]], $\operatorname{Frat}(G)$는 [[frattini-subgroup|프라티니 부분군]], 교환자 부분군 $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]], 몫군은 [[quotient-group|몫군]]의 것이다.

1. (프라티니 부분군) 군 $\operatorname{Frat}(G)$는 멱영군이다.
2. (프라티니 부분군 위의 정규부분군) $N$이 $\operatorname{Frat}(G) \subseteq N$인 $G$의 [[normal-subgroup|정규부분군]]이고 $N/\operatorname{Frat}(G)$가 멱영군이면 $N$은 멱영군이다.
3. (판정) 다음 네 조건은 서로 동치이다.
   - (i) $G$는 멱영군이다.
   - (ii) $G/\operatorname{Frat}(G)$는 멱영군이다.
   - (iii) $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Frat}(G)$이다.
   - (iv) $G/\operatorname{Frat}(G)$는 아벨군이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Nilpotent groups, the Frattini subgroup $\operatorname{Frat}(G)$, the commutator subgroup $\langle \operatorname{Comm}(G) \rangle$ and quotient groups are those of the corresponding entries.

1. (The Frattini subgroup) The group $\operatorname{Frat}(G)$ is nilpotent.
2. (Normal subgroups above the Frattini subgroup) If $N$ is a normal subgroup of $G$ with $\operatorname{Frat}(G) \subseteq N$ and $N/\operatorname{Frat}(G)$ is nilpotent, then $N$ is nilpotent.
3. (Criterion) The following four conditions are equivalent.
   - (i) $G$ is nilpotent.
   - (ii) $G/\operatorname{Frat}(G)$ is nilpotent.
   - (iii) $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Frat}(G)$.
   - (iv) $G/\operatorname{Frat}(G)$ is abelian.
:::

## 직관

정규부분군 $N$과 몫군 $G/N$이 모두 멱영군이어도 $G$는 멱영군이 아닐 수 있습니다. $N$이 중심에 들어 있으면 괜찮다는 것을 앞에서 보았습니다. (2)는 괜찮은 경우를 하나 더 알려 줍니다. $N$이 프라티니 부분군이면 중심에 들어 있지 않아도 됩니다.

까닭은 프라티니 부분군이 생성에 아무 도움을 주지 않는다는 데 있습니다. 프라티니 논법은 $G$를 정규부분군과 정규화 부분군 $N_G(P)$의 곱으로 씁니다. 그 정규부분군이 프라티니 부분군이면 곱에서 빼도 되므로 $N_G(P)$ 혼자서 $G$를 채웁니다. 곧 실로우 부분군 $P$가 정규입니다.

(3)은 유한군이 멱영군인지를 $\operatorname{Frat}(G)$로 나눈 더 작은 군에서 판정하게 해 줍니다. 게다가 그 작은 군에서는 멱영군과 아벨군의 차이가 사라집니다.

## 증명

:::idea
유한군은 실로우 부분군이 모두 정규이면 멱영군이다. $N$의 실로우 부분군 $P$를 잡고 $L = P\operatorname{Frat}(G)$가 $G$의 정규부분군임을 보인 다음, $L$과 $P$에 프라티니 논법을 쓴다. (1)은 (2)에서 $N = \operatorname{Frat}(G)$인 경우이다.
:::

:::hint
$L/\operatorname{Frat}(G)$는 멱영군 $N/\operatorname{Frat}(G)$의 실로우 부분군입니다. 이것이 $G/\operatorname{Frat}(G)$에서도 정규인 까닭을 특성부분군으로 설명해 보십시오.
:::

:::hint
$G = L \cdot N_G(P)$에서 $L = \operatorname{Frat}(G)P$이고 $P \subseteq N_G(P)$입니다.
:::

:::proof
이 증명에서 $R = \operatorname{Frat}(G)$로 쓴다. [[frattini-subgroup|프라티니 부분군]]의 (1)에 의해 $R$는 $G$의 정규부분군이다.

**(2)** $p$가 소수이고 $P$가 $N$의 [[sylow-subgroup|실로우 p-부분군]]이라 하자. $P$가 $N$의 정규부분군임을 보이면 [[finite-nilpotent-groups|유한 멱영군의 판정]]의 (1)에 의해 $N$은 멱영군이다.

$L = PR$로 두자. [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)에 의해 $L = RP$는 $G$의 부분군이고 $R \subseteq L \subseteq N$이다. $L/R = \{xR : x \in P\}$는 $P$를 표준 준동형으로 옮긴 상이므로 [[p-group|p-군]]의 (7)에 의해 $p$-군이다. [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)에 의해 $|N| = |N/R| \cdot |R|$, $|L| = |L/R| \cdot |R|$이므로 $[N/R : L/R] = [N : L]$이다. 이 수는 [[lagrange-theorem|라그랑주 정리]]의 (3)에 의해 $[N : P]$를 나누고, 실로우 p-부분군의 (2)에 의해 $p \nmid [N : P]$이므로 $p$로 나누어떨어지지 않는다. 따라서 같은 (2)에 의해 $L/R$는 $N/R$의 실로우 $p$-부분군이다.

$N/R$는 멱영군이므로 유한 멱영군의 판정의 (1)에 의해 $L/R$는 $N/R$의 정규부분군이고, [[characteristic-subgroup|특성부분군]]의 (5)의 (iii)에 의해 $N/R$의 특성부분군이다. $N/R$는 몫군의 부분군의 (5)에 의해 $G/R$의 정규부분군이므로, 특성부분군의 (3)의 (i)에 의해 $L/R$는 $G/R$의 정규부분군이고, 다시 몫군의 부분군의 (5)에 의해 $L$은 $G$의 정규부분군이다.

$P \subseteq L \subseteq N$이므로 실로우 p-부분군의 (7)에 의해 $P$는 $L$의 실로우 $p$-부분군이다. [[frattini-argument|프라티니 논법]]의 (1)과 $P \subseteq N_G(P)$에 의해
$$\begin{aligned} G &= L \cdot N_G(P) = RP \cdot N_G(P) \\ &= R \cdot N_G(P) \end{aligned}$$
이다. $R$는 정규부분군이므로 $N_G(P)R = G$이고, 프라티니 부분군의 (2)에 의해 $N_G(P) = G$이다. [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (4)에 의해 $P$는 $G$의 정규부분군이고, 따라서 $N$의 정규부분군이다.

**(1)** $N = R$로 두면 $N/R$는 원소가 하나인 군이고, 이 군은 멱영군이다([[nilpotent-group|멱영군]]의 (3)). (2)에 의해 $R$는 멱영군이다.

**(3)** (i)이면 [[subgroups-and-quotients-of-nilpotent-groups|멱영군의 부분군, 몫군, 직곱]]의 (1)에 의해 (ii)이고, (ii)이면 (2)를 $N = G$에 써서 (i)이다. (i)이면 [[normalizers-in-nilpotent-groups|멱영군의 정규화 부분군과 극대 부분군]]의 (2)에 의해 모든 극대 부분군 $M$이 $\langle \operatorname{Comm}(G) \rangle \subseteq M$을 만족하므로 (iii)이다. (iii)과 (iv)는 [[commutator-subgroup|교환자 부분군]]의 (3)에 의해 동치이다. 아벨군은 멱영군의 (3)에 의해 멱영군이므로 (iv)이면 (ii)이다.
:::

## 예시와 반례

:::example[사원수군]
$Q_8$의 원소가 $4$개인 부분군은 [[quaternion-group|사원수군]]의 (6)에 의해 $\langle a \rangle$, $\langle b \rangle$, $\langle ab \rangle$이고, 나머지 진부분군 $\{e\}$와 $\{e, a^2\}$는 이들에 들어 있습니다. 따라서 이 셋이 극대 부분군 전체이고 교집합은 $\operatorname{Frat}(Q_8) = \{e, a^2\}$입니다. 몫군은 원소가 $4$개이므로 아벨군이고, (3)에 의해 $Q_8$은 멱영군입니다.
:::

:::example[프라티니 부분군이 자명하지 않은데 멱영군이 아닌 군]
$G = \mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$라 하고 $z = ([0], [2])$로 둡시다. [[semidirect-product-examples|반직곱의 예]]의 (5)에 의해 $G$는 원소가 $12$개인 비아벨군이고, 위수가 $2$인 원소는 $z$ 하나뿐입니다.

$M$이 $G$의 극대 부분군이라 합시다. $|M|$이 짝수이면 [[cauchy-theorem|코시 정리]]에 의해 $M$에 위수가 $2$인 원소가 있고 그것은 $z$입니다. $|M|$이 홀수이면 $|M|$은 $1$이거나 $3$이고 $M \cap \{e, z\} = \{e\}$입니다. $z$는 하나뿐인 위수 $2$의 원소이므로 $\{e, z\}$는 정규부분군이고, $M\{e, z\}$는 원소가 $2|M|$개, 곧 $6$개 이하인 부분군으로서 $M$과 $G$ 사이에 끼므로 어긋납니다. 따라서 $z \in \operatorname{Frat}(G)$입니다.

지표가 $3$인 $\{([0], [j]) : j \in \mathbb{Z}\}$와 지표가 $2$인 $\{([x], [2j]) : x, j \in \mathbb{Z}\}$는 극대 부분군이고 교집합은 $\{e, z\}$입니다. 그러므로 $\operatorname{Frat}(G) = \{e, z\}$입니다. 한편 $x = ([1], [0])$과 $y = ([0], [1])$의 교환자 $xyx^{-1}y^{-1}$은 $([2], [0])$이고 $\{e, z\}$에 들지 않으므로, (3)에 의해 $G$는 멱영군이 아닙니다.
:::

:::counterexample[$S_3$과 $A_3$]
$A_3$은 $S_3$의 정규부분군이고 $A_3$과 $S_3/A_3$은 아벨군이므로 멱영군입니다. 그러나 $S_3$은 실로우 $2$-부분군 $\{i, (1\ 2)\}$가 정규가 아니어서 멱영군이 아닙니다. (2)에서 $\operatorname{Frat}(G)$ 대신 다른 정규부분군으로 나누면 결론이 깨질 수 있습니다.
:::

## 확인 질문

:::check[유한군 $G$의 프라티니 부분군이 $\{e\}$이고 $G$가 멱영군이면, $G$는 아벨군인가?]
그렇습니다. (3)에 의해 $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Frat}(G) = \{e\}$이므로 [[commutator-subgroup|교환자 부분군]]의 (4)에 의해 $G$는 아벨군입니다. 거꾸로는 성립하지 않습니다. $\mathbb{Z}_4$는 아벨군이지만 프라티니 부분군이 $\{[0], [2]\}$입니다.
:::

:::check[$A_5$와 $\operatorname{Frat}(G)$가 동형인 유한군 $G$가 있는가?]
없습니다. (1)에 의해 $\operatorname{Frat}(G)$는 멱영군입니다. $A_5$가 멱영군이라면 [[nilpotent-group|멱영군]]의 (5)에 의해 중심이 $\{i\}$가 아닌 정규부분군이고, $A_5$는 [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 단순군이므로 중심이 $A_5$ 전체가 되어 $A_5$가 아벨군이 됩니다. 그런데 $(1\ 2\ 3)$과 $(3\ 4\ 5)$는 교환되지 않습니다.
:::
