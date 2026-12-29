---
title: 피팅 부분군
title_en: The Fitting Subgroup
aliases: [피팅부분군, 피팅 정리, 가장 큰 멱영 정규부분군, Fitting subgroup, Fitting's theorem, largest nilpotent normal subgroup]
kind: theorem
field: group-theory
msc: ["20D25", "20D10", "20D15"]
level: undergrad
summary: 유한군에는 멱영군인 정규부분군 가운데 나머지를 모두 품는 가장 큰 것이 있고, 이것을 피팅 부분군이라 한다. 소수 p마다 실로우 p-부분군 전체의 교집합을 구해 이들이 함께 생성한 부분군이다. 유한 가해군에서는 피팅 부분군의 모든 원소와 교환되는 원소가 피팅 부분군 안에만 있다.
requires: [prime-number, prime-factorization-exists, euclids-lemma, prime-power-divisors, finite-set, mathematical-induction, group, subgroup, subgroup-examples, normal-subgroup, quotient-group, lagrange-theorem, family-of-sets, product-of-subsets-of-a-group, product-formula-for-subgroups, subgroup-generated-by-a-subset, subgroups-of-a-quotient-group, centralizer-of-a-subgroup, characteristic-subgroup, commutator-subgroup, derived-series, solvable-group, solvable-subgroups-and-images, simplicity-of-alternating-group, symmetric-group, alternating-group, p-group, sylow-subgroup, second-sylow-theorem, elementary-abelian-group, nilpotent-group, subgroups-and-quotients-of-nilpotent-groups, finite-nilpotent-groups, frattini-subgroup, nilpotency-of-frattini-subgroup, minimal-normal-subgroup]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "The Fitting subgroup and Baer's theorem 의 The Fitting subgroup 절, 정의(p-radical), Lemma (lem:core:Op(G)), 정의(Fitting subgroup)와 연습문제 xca:Fitting_char 와 예, Theorem (thm:Fitting), Corollary (cor:Z(G)subsetF(G)), Corollary (cor:Fitting), Corollary (cor:McapF(G)), fitting.tex:60–188"
    checked: original
    note: "출처는 |G| 를 나누는 소수마다의 O_p(G) 의 곱으로 피팅 부분군을 정의하고 F(G) 로 쓴다. 이 항목은 모든 소수에 걸친 합집합이 생성하는 부분군으로 정의하고 Fit(G) 로 쓰며, 두 정의는 같은 부분군을 준다((1)의 증명). (1), (2)와 (3)의 중심에 관한 부분은 출처의 보조정리와 정리와 따름정리이다. S₃ 의 피팅 부분군은 출처의 예이고, S₄ 의 피팅 부분군은 출처의 연습문제(124–127)이다."
  - ref: mathcomp-solvable
    loc: "Fitting, Fitting_nil, Fitting_max, nilpotent_Fitting, FittingEgen, FittingS, Fitting_char, trivg_Fitting, maximal.v:61, 391–395, 397–411, 423–426, 434–445, 460–464, 483, 674–680"
    checked: original
    note: "Fitting_nil(391)과 Fitting_max(397)는 (2)의 (i)과 (ii), nilpotent_Fitting(423)은 (2)의 (iii)의 한 방향이다. Fitting_char(483)는 피팅 부분군이 특성부분군이라는 것((2)의 (i))이고, FittingS(460)는 정규가 아니어도 되는 부분군 H 에서 H ∩ F(G) ⊆ F(H) 라는 것으로 (2)의 (v)의 한쪽 포함을 넓힌 꼴이다. trivg_Fitting(674)은 가해군에서 피팅 부분군이 자명한 것과 군이 자명한 것이 같다는 것으로 (4)의 (ii)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한 [[group|군]]이고 $e$가 그 항등원이라 하자. 멱영군은 [[nilpotent-group|멱영군]], $p$-부분군은 [[p-group|p-군]], $\operatorname{Syl}_p(G)$는 [[sylow-subgroup|실로우 p-부분군]], 특성부분군은 [[characteristic-subgroup|특성부분군]], $\langle S \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이다. 이 항목에서 [[prime-number|소수]] $p$마다
$$O_p = \bigcap \operatorname{Syl}_p(G)$$
로 둔다. 곧 $O_p$는 $G$의 실로우 $p$-부분군 전체의 교집합이다. $O_p$는 이 항목에서만 쓰는 기호이다.
$$\begin{aligned} \operatorname{Fit}(G) = \langle \{x \in G : \ &\text{어떤 소수 } p \text{에서} \\ &x \in O_p\} \rangle \end{aligned}$$
를 $G$의 **피팅 부분군**(Fitting subgroup)이라 한다.

1. (정규인 $p$-부분군)
   - (i) $O_p$는 $G$의 특성부분군이고 $p$-부분군이다. $G$의 [[normal-subgroup|정규부분군]]인 $p$-부분군은 모두 $O_p$에 들어 있다. $p \nmid |G|$이면 $O_p = \{e\}$이다.
   - (ii) $O_p$는 $\operatorname{Fit}(G)$의 하나뿐인 실로우 $p$-부분군이다.
2. (가장 큰 멱영 정규부분군)
   - (i) $\operatorname{Fit}(G)$는 멱영군이고 $G$의 특성부분군이다.
   - (ii) $N$이 $G$의 정규부분군이고 멱영군이면 $N \subseteq \operatorname{Fit}(G)$이다.
   - (iii) $G$가 멱영군인 것은 정확히 $\operatorname{Fit}(G) = G$일 때이다.
   - (iv) $K$와 $L$이 $G$의 정규부분군이고 둘 다 멱영군이면 $KL$도 $G$의 정규부분군이고 멱영군이다.
   - (v) $N$이 $G$의 정규부분군이면 $\operatorname{Fit}(N) = N \cap \operatorname{Fit}(G)$이다.
3. (중심과 프라티니 부분군) 중심 $Z(G)$와 [[frattini-subgroup|프라티니 부분군]] $\operatorname{Frat}(G)$는 $\operatorname{Fit}(G)$에 들어 있다.
4. (가해군의 피팅 부분군) $G$가 [[solvable-group|가해군]]이라 하자.
   - (i) $C_G(\operatorname{Fit}(G)) \subseteq \operatorname{Fit}(G)$이다. $C_G(H)$는 [[centralizer-of-a-subgroup|부분군의 중심화 부분군]]의 것이다.
   - (ii) $G \ne \{e\}$이면 $\operatorname{Fit}(G) \ne \{e\}$이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Nilpotent groups, $p$-subgroups, the set $\operatorname{Syl}_p(G)$, characteristic subgroups and the subgroup $\langle S \rangle$ are those of the corresponding entries. In this entry, for each prime $p$ put
$$O_p = \bigcap \operatorname{Syl}_p(G).$$
That is, $O_p$ is the intersection of all Sylow $p$-subgroups of $G$. The symbol $O_p$ is used only in this entry. The subgroup
$$\begin{aligned} \operatorname{Fit}(G) = \langle \{x \in G : \ &x \in O_p \\ &\text{for some prime } p\} \rangle \end{aligned}$$
is called the **Fitting subgroup** of $G$.

1. (Normal $p$-subgroups)
   - (i) $O_p$ is a characteristic subgroup of $G$ and a $p$-subgroup. Every $p$-subgroup of $G$ that is a normal subgroup of $G$ is contained in $O_p$. If $p \nmid |G|$, then $O_p = \{e\}$.
   - (ii) $O_p$ is the only Sylow $p$-subgroup of $\operatorname{Fit}(G)$.
2. (The largest nilpotent normal subgroup)
   - (i) $\operatorname{Fit}(G)$ is nilpotent and is a characteristic subgroup of $G$.
   - (ii) If $N$ is a normal subgroup of $G$ and $N$ is nilpotent, then $N \subseteq \operatorname{Fit}(G)$.
   - (iii) $G$ is nilpotent if and only if $\operatorname{Fit}(G) = G$.
   - (iv) If $K$ and $L$ are normal subgroups of $G$ and both are nilpotent, then $KL$ is also a normal subgroup of $G$ and is nilpotent.
   - (v) If $N$ is a normal subgroup of $G$, then $\operatorname{Fit}(N) = N \cap \operatorname{Fit}(G)$.
3. (The center and the Frattini subgroup) The center $Z(G)$ and the Frattini subgroup $\operatorname{Frat}(G)$ are contained in $\operatorname{Fit}(G)$.
4. (The Fitting subgroup of a solvable group) Let $G$ be solvable.
   - (i) $C_G(\operatorname{Fit}(G)) \subseteq \operatorname{Fit}(G)$, where $C_G(H)$ is that of the entry on the centralizer of a subgroup.
   - (ii) If $G \ne \{e\}$, then $\operatorname{Fit}(G) \ne \{e\}$.
:::

## 직관

유한군에는 멱영군인 정규부분군이 여럿 있을 수 있습니다. 두 개를 곱하면 더 큰 정규부분군이 되는데, 이것도 멱영군일까요? 두 멱영군으로 만든 군이 늘 멱영군인 것은 아니므로 당연한 일이 아닙니다. (2)의 (iv)는 두 부분군이 모두 $G$에서 정규이면 그렇다고 말합니다. 그래서 가장 큰 것이 하나 있고, 그것이 피팅 부분군입니다.

만드는 방법은 소수마다 따로 하는 것입니다. 유한 멱영군은 소수마다 하나씩 있는 정규 실로우 부분군들로 이루어지므로, 소수마다 "정규인 $p$-부분군 가운데 가장 큰 것" $O_p$를 구해서 모으면 됩니다. 정규인 $p$-부분군은 모든 실로우 $p$-부분군에 들어가야 하니, 가장 큰 것은 교집합입니다.

(4)의 (i)은 유한 가해군에서 피팅 부분군이 충분히 크다는 말입니다. 피팅 부분군의 원소 모두와 교환되는 원소가 바깥에 있다면, 그 원소들로 피팅 부분군보다 큰 멱영 정규부분군을 만들 수 있습니다. 그 결과 유한 가해군의 원소는 피팅 부분군에 켤레로 어떻게 작용하는지에 따라 $\operatorname{Fit}(G)$의 원소만큼의 차이를 빼고 모두 구별됩니다. $A_5$처럼 가해군이 아닌 군에서는 피팅 부분군이 $\{e\}$일 수 있습니다.

## 증명

:::idea
$O_{p_1}, \dots, O_{p_t}$를 차례로 곱한 정규부분군의 원소의 개수를 세어, 각 $O_p$가 $\operatorname{Fit}(G)$의 실로우 $p$-부분군임을 보인다. 그러면 유한 멱영군의 판정을 쓸 수 있다. (4)는 귀류로 보인다. $C_G(\operatorname{Fit}(G))$가 바깥으로 나가면 몫군의 극소 정규부분군을 되돌려 너무 큰 멱영 정규부분군을 얻는다.
:::

:::hint
(4)의 (i)에서 $C = C_G(\operatorname{Fit}(G))$, $Z_0 = C \cap \operatorname{Fit}(G)$로 두십시오. $Z_0$의 원소는 $C$의 모든 원소와 교환됩니다.
:::

:::proof
이 증명에서 $F = \operatorname{Fit}(G)$로 쓴다.

**(1)의 (i)** [[second-sylow-theorem|실로우 제2 정리]]의 (3)에 의해 $\operatorname{Syl}_p(G)$는 공집합이 아니므로 $O_p$는 실로우 $p$-부분군 하나에 들어 있는 부분군이고, p-군의 (4)에 의해 $p$-부분군이다. $\varphi \in \operatorname{Aut}(G)$는 원소의 개수를 지키므로 실로우 $p$-부분군을 실로우 $p$-부분군으로 보낸다. $x \in O_p$이고 $P \in \operatorname{Syl}_p(G)$이면 $\varphi^{-1}(P) \in \operatorname{Syl}_p(G)$이므로 $x \in \varphi^{-1}(P)$, 곧 $\varphi(x) \in P$이다. 따라서 $\varphi(O_p) \subseteq O_p$이고, 특성부분군의 (1)에 의해 $O_p$는 특성부분군이다. 정규인 $p$-부분군은 실로우 제2 정리의 (5)에 의해 모든 $P \in \operatorname{Syl}_p(G)$에 들어 있으므로 $O_p$에 들어 있다. 끝 문장은 실로우 p-부분군의 (3)이다.

**(1)의 (ii)** $|G|$를 나누는 소수를 되풀이 없이 $p_1, \dots, p_t$로 적자. $K_0 = \{e\}$, $K_j = K_{j-1}O_{p_j}$로 두면 [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)에 의해 귀납적으로 모든 $K_j$는 $G$의 정규부분군이고 $K_j = \langle O_{p_1} \cup \cdots \cup O_{p_j} \rangle$이다. 다른 소수에서는 $O_p = \{e\}$이므로 $K_t = F$이다. [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]의 (2)에 의해 $|K_j|$는 $|K_{j-1}| \cdot |O_{p_j}|$를 나누므로, $|F|$는 $|O_{p_1}| \cdots |O_{p_t}|$를 나눈다.

$p = p_i$라 하자. $O_p \subseteq F$이므로 $|F| = [F : O_p] \cdot |O_p|$이고, 위에서 얻은 것의 양쪽에서 $|O_p|$를 약분하면 $[F : O_p]$는 $j \ne i$인 $|O_{p_j}|$들의 곱을 나눈다. 이 인수들은 $p$와 다른 소수의 거듭제곱이므로 [[euclids-lemma|유클리드 보조정리]]에 의해 $p$는 그 곱을 나누지 않고, $p \nmid [F : O_p]$이다. 실로우 p-부분군의 (2)에 의해 $O_p$는 $F$의 실로우 $p$-부분군이다. $p \nmid |G|$이면 $|F|$가 $|G|$를 나누므로 $p \nmid |F|$이고, $O_p = \{e\}$는 실로우 p-부분군의 (3)에 의해 $F$의 실로우 $p$-부분군이다. 어느 경우에나 $O_p$는 $F$의 정규부분군이고 $F$의 실로우 $p$-부분군은 모두 서로 켤레이므로 $O_p$ 하나뿐이다.

**(2)** (i) (1)의 (ii)에 의해 $F$의 실로우 부분군은 모두 $F$의 정규부분군이므로 [[finite-nilpotent-groups|유한 멱영군의 판정]]의 (1)에 의해 $F$는 멱영군이다. $F$를 생성하는 집합은 (1)의 (i)에 의해 자기동형으로 자기 안으로 옮겨지므로 특성부분군의 (6)에 의해 $F$는 특성부분군이다.

(ii) $p$가 소수이고 $P \in \operatorname{Syl}_p(N)$이라 하자. 유한 멱영군의 판정의 (1)에 의해 $P$는 $N$의 정규부분군이고, 특성부분군의 (5)의 (iii)에 의해 $N$의 특성부분군이며, 그 (3)의 (i)에 의해 $G$의 정규부분군이다. (1)의 (i)에 의해 $P \subseteq O_p \subseteq F$이다. 따라서 $N \cap F$는 $N$의 모든 실로우 부분군을 품고, 실로우 p-부분군의 (7)에 의해 $[N : N \cap F]$는 어떤 소수로도 나누어떨어지지 않는다. [[prime-factorization-exists|소인수분해의 존재]]에 의해 이 지표는 $1$이고 $N \subseteq F$이다.

(iii) $F = G$이면 (i)에 의해 $G$는 멱영군이고, $G$가 멱영군이면 (ii)를 $N = G$에 쓰면 된다.

(iv) $KL$은 부분집합의 곱의 (6)에 의해 정규부분군이고, (ii)에 의해 $K, L \subseteq F$이므로 $KL \subseteq F$이다. 멱영군의 부분군은 멱영군이다([[subgroups-and-quotients-of-nilpotent-groups|멱영군의 부분군, 몫군, 직곱]]의 (1)).

(v) $\operatorname{Fit}(N)$은 $N$의 특성부분군이므로 $G$의 정규부분군이고 멱영군이다. (ii)에 의해 $\operatorname{Fit}(N) \subseteq N \cap F$이다. $N \cap F$는 $F$의 부분군이므로 멱영군이고 $N$의 정규부분군이므로, (ii)를 군 $N$에 쓰면 $N \cap F \subseteq \operatorname{Fit}(N)$이다.

**(3)** $Z(G)$는 아벨군인 정규부분군이므로 멱영군의 (3)에 의해 멱영군이고, $\operatorname{Frat}(G)$는 정규부분군이고 [[nilpotency-of-frattini-subgroup|프라티니 부분군과 멱영성]]의 (1)에 의해 멱영군이다. (2)의 (ii)를 쓴다.

**(4)** (i) $C = C_G(F)$로 두자. 부분군의 중심화 부분군의 (3)에 의해 $C$는 $G$의 정규부분군이고, $Z_0 = C \cap F$도 $G$의 정규부분군이다. $C \not\subseteq F$라 하자. 그러면 $Z_0 \ne C$이고, [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (5)에 의해 $C/Z_0$은 $G/Z_0$의 자명하지 않은 정규부분군이다. $G/Z_0$은 [[solvable-subgroups-and-images|가해군의 부분군과 준동형상]]의 (4)에 의해 유한 가해군이므로, [[minimal-normal-subgroup|극소 정규부분군]]의 (1)과 (2)에 의해 $C/Z_0$에 들어 있는 $G/Z_0$의 극소 정규부분군이 있고 그것은 아벨군이다. 몫군의 부분군의 (3)과 (5)에 의해 이 부분군은 $Z_0 \subseteq M \subseteq C$인 $G$의 정규부분군 $M$에 대한 $M/Z_0$이고 $M \ne Z_0$이다.

$Z_0 \subseteq F$이고 $M \subseteq C$의 원소는 $F$의 모든 원소와 교환되므로 $Z_0 \subseteq Z(M)$이다. $M/Z_0$은 아벨군이므로 멱영군이고, 멱영군의 부분군, 몫군, 직곱의 (4)의 (i)에 의해 $M$은 멱영군이다. (2)의 (ii)에 의해 $M \subseteq F$이고, 따라서 $M \subseteq C \cap F = Z_0$이 되어 $M \ne Z_0$에 어긋난다.

(ii) $F = \{e\}$이면 $C_G(F) = G$이므로 (i)에 의해 $G \subseteq \{e\}$이다.
:::

## 예시와 반례

:::example[$S_3$]
$A_3$은 원소가 $3$개인 정규부분군이고 아벨군이므로 (2)의 (ii)에 의해 $A_3 \subseteq \operatorname{Fit}(S_3)$입니다. $S_3$은 멱영군이 아니므로 $\operatorname{Fit}(S_3) \ne S_3$이고, $A_3$의 지표가 $2$이므로 $\operatorname{Fit}(S_3) = A_3$입니다. $C_{S_3}(A_3) = A_3$이어서 (4)의 (i)이 말하는 포함이 성립합니다.
:::

:::example[$S_4$]
[[derived-series|유도열]]의 (7)에 의해 $V$는 $S_4$의 정규부분군이고 원소가 $4$개인 $2$-부분군이므로 $V \subseteq O_2$입니다. $|O_2|$는 $4$이거나 $8$입니다. $8$이라면 $S_4/O_2$는 원소가 $3$개인 아벨군이므로 [[commutator-subgroup|교환자 부분군]]의 (3)에 의해 원소가 $12$개인 $\langle \operatorname{Comm}(S_4) \rangle = A_4$가 $O_2$에 들어가야 하므로 어긋납니다. 따라서 $O_2 = V$입니다. $\langle (1\ 2\ 3) \rangle$과 $\langle (1\ 2\ 4) \rangle$는 교집합이 $\{i\}$인 실로우 $3$-부분군이므로 $O_3 = \{i\}$입니다. 그러므로 $\operatorname{Fit}(S_4) = V$입니다.
:::

:::counterexample[가해군이 아닌 $A_5$]
$A_5$는 [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 단순군이므로 $\operatorname{Fit}(A_5)$는 $\{i\}$이거나 $A_5$입니다. $A_5$가 멱영군이면 멱영군의 (4)에 의해 가해군이어야 하는데, $\langle \operatorname{Comm}(A_5) \rangle$는 $\{i\}$가 아닌 정규부분군이어서 $A_5$이고 유도열이 $\{i\}$에 이르지 않습니다. 따라서 $\operatorname{Fit}(A_5) = \{i\}$입니다. 이때 $C_{A_5}(\{i\}) = A_5$이므로 (4)의 (i)과 (ii)의 결론이 모두 깨집니다.
:::

:::counterexample[정규가 아닌 멱영 부분군]
$S_3$의 부분군 $\{i, (1\ 2)\}$는 아벨군이므로 멱영군이지만 $\operatorname{Fit}(S_3) = A_3$에 들어 있지 않습니다. (2)의 (ii)에서 정규라는 가정이 필요합니다. 또 $\{i, (1\ 2)\}A_3 = S_3$이므로, (2)의 (iv)에서 두 부분군 가운데 하나만 정규이면 곱이 멱영군이 아닐 수 있습니다.
:::

## 확인 질문

:::check[유한군 $G$의 피팅 부분군이 $\{e\}$이면 $G$의 중심은 무엇인가?]
(3)에 의해 $Z(G) \subseteq \operatorname{Fit}(G) = \{e\}$이므로 $Z(G) = \{e\}$입니다. 프라티니 부분군도 $\{e\}$입니다.
:::

:::check[유한 가해군 $G$의 피팅 부분군이 아벨군이면 $C_G(\operatorname{Fit}(G))$는 무엇인가?]
$\operatorname{Fit}(G)$ 자신입니다. 아벨군이면 [[centralizer-of-a-subgroup|부분군의 중심화 부분군]]의 (1)의 (ii)에 의해 $\operatorname{Fit}(G) \subseteq C_G(\operatorname{Fit}(G))$이고, 반대쪽 포함은 (4)의 (i)입니다. 이때 같은 항목의 (3)에 의해 $G/\operatorname{Fit}(G)$는 $\operatorname{Aut}(\operatorname{Fit}(G))$의 부분군과 동형입니다. $S_4$에서는 $S_4/V \cong S_3 \cong \operatorname{Aut}(V)$입니다.
:::
