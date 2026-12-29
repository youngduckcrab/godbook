---
title: 조성열
title_en: Composition Series
aliases: [조성열의 존재, 극대인 정규부분군으로 만든 열, composition series, existence of composition series]
kind: definition
field: group-theory
msc: ["20E15", "20D30"]
level: undergrad
summary: "모든 인자가 단순군인 부분정규열을 조성열이라 한다. 되풀이 없는 부분정규열로서 더 잘게 나눌 수 없는 것과 같은 말이다. 유한군에는 언제나 조성열이 있고, 아벨군에 조성열이 있는 것은 유한군일 때뿐이다."
requires: [injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, natural-numbers-are-infinite, group, number-groups, subgroup, subgroup-examples, normal-subgroup, left-coset, quotient-group, group-homomorphism, canonical-homomorphism, homomorphism-kernel-and-image, first-isomorphism-theorem, group-isomorphism, subgroups-of-a-quotient-group, solvable-group, simple-group, equivalent-subnormal-series, dihedral-group, subgroups-of-dihedral-group, rational-numbers-field, symmetric-group, simplicity-of-alternating-group, index-two-subgroup-is-normal]
sources:
  - ref: judson-abstract-algebra
    loc: "13.2절 Solvable Groups, 조성열의 정의(번호 없음, p.163), Example 13.12 (p.162), Example 13.17 (p.164), 13.4 Exercises, 연습문제 4(h) (p.166), 연습문제 11 (p.166), 연습문제 17 (p.166)"
    checked: original
    note: "출처는 모든 인자가 단순군인 부분정규열을 조성열이라 하고, 정규열이면서 그런 것을 'principal series' 라 한다. 이 항목은 앞의 것만 다룬다. 연습문제 11 은 N 과 G/N 에 조성열이 있으면 G 에도 있는지를 묻고 이 항목 (5)의 (ii)가 그 답이다. Example 13.17 은 (ℤ, +) 에 조성열이 없다는 것을 첫째 인자가 무한 순환군이라는 것으로 보이고, 연습문제 4(h)는 ℚ 의 조성열을 묻는다. 이 항목의 (6)은 두 경우를 아벨군의 판정 하나로 얻는다. 반례 '전체 군의 정규부분군이 아닌 항이 있는 조성열'은 출처 Example 13.12 가 D₄ 에서 정규열이 아닌 부분정규열로 드는 것과 같은 종류의 열이다. 연습문제 17 은 G 에 조성열이 있고 N 이 정규부분군이면 N 과 G/N 에도 조성열이 있음을 보이는 문제이다. (5)의 (iii)이 N 이 조성열의 항인 경우에 같은 결론을 준다."
  - ref: kit-abstract-algebra
    loc: "Composition Series, 극대 정규부분군과 단순한 몫군의 정리, book/part1/composition-series.tex:81–89; 조성열의 정의와 참고, 100–112; ℤ 에 조성열이 없다는 예, 158–172; 유한군의 조성열의 존재, 176–195"
    checked: original
    note: "출처는 각 항이 다음 항의 극대 정규부분군인 부분정규열을 조성열이라 정의하고, 인자가 단순군인 것과 같은 말이라고 참고에 적는다. 이 항목 (3)의 (i)과 (ii)가 그 두 꼴이다. 존재 증명은 출처가 원소가 가장 많은 정규부분군을 위에서부터 차례로 잡는 것이고, 이 항목은 주어진 열의 되풀이 없는 세분 가운데 가장 긴 것을 잡는다."
  - ref: macdonald-modern-algebra
    loc: "Solvable Groups (*), 소절 Composition Series, def-composition-series 와 prop-solv-1, source/main.ptx:8655–8661, 8682–8696"
    checked: original
    note: "출처의 명제 prop-solv-1 은 N 과 G/N 에 조성열이 있으면 G 에도 있고 G 의 조성인자의 목록은 두 목록을 이어 붙인 것이라고 진술한다. 이 항목 (5)의 (ii)와 같다. 출처는 층 M_{i+1}/M_i 의 동형을 동형 정리에서 얻고, 이 항목은 (5)의 (i)로 따로 진술한다."
  - ref: mathlib4-group-theory
    loc: "Mathlib/Order/JordanHolder.lean:28–37, 74–79"
    checked: original
    note: "출처는 부분군의 격자에서 'H is a maximal normal subgroup of K' 라는 관계로 이웃한 항이 이어지는 유한 열을 조성열로 다루고, 열의 끝이 {e} 와 G 일 것을 요구하지 않는다고 적는다. 이 항목의 조성열은 부분정규열이므로 양 끝이 {e} 와 G 이다."
  - ref: chen-napkin
    loc: "Find all groups 장, (Optional) Simple groups and Jordan–Hölder 절, 조성열의 정의(번호 없음), tex/H113/sylow.tex:222–232"
    checked: original
    note: "출처는 항이 서로 다른 열 가운데 길이가 가장 긴 것을 조성열이라 정의하고, 그러면 인자가 모두 단순군임을 보일 수 있다고만 적는다. 유한군에서는 이 항목의 정의와 같은 열을 준다. 이 항목 (3)의 (iii)은 길이 대신 세분으로 적은 조건이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 부분정규열은 [[solvable-group|가해군]]의 것이고, 항, 인자, 세분, 동치, 되풀이 없는 열은 [[equivalent-subnormal-series|부분정규열의 세분과 동치]]의 것이다. 정규부분군과 몫군은 [[normal-subgroup|정규부분군]]과 [[quotient-group|몫군]], 단순군은 [[simple-group|단순군]]의 것이다. 원소가 하나인 군은 단순군이 아니다.

$G$의 부분정규열 $H_0, \dots, H_m$이 $G$의 **조성열**(composition series)인 것은 정확히 $1 \le i \le m$인 모든 정수 $i$에서 인자 $H_i/H_{i-1}$이 단순군일 때이다. 인자가 없는 길이 $0$인 부분정규열은 조성열이다.

다음이 성립한다.

1. (동형으로 옮기기) 단순군과 [[group-isomorphism|동형]]인 군은 단순군이다. $\varphi : G \to G'$이 군의 동형사상이고 $H_0, \dots, H_m$이 $G$의 조성열이면 $\varphi(H_0), \dots, \varphi(H_m)$은 $G'$의 조성열이다.
2. (길이) 조성열에는 되풀이가 없다. $G = \{e\}$이면 $G$의 조성열은 길이 $0$인 열 하나뿐이다. $G \ne \{e\}$이면 $G$의 조성열의 길이는 모두 $1$ 이상이다. $G$에 길이 $1$인 조성열이 있는 것은 정확히 $G$가 단순군일 때이다.
3. (판정) $G$의 부분정규열 $H_0, \dots, H_m$에 대하여 다음 세 조건은 서로 동치이다.
   - (i) $H_0, \dots, H_m$은 조성열이다.
   - (ii) $1 \le i \le m$인 모든 $i$에서 $H_{i-1} \ne H_i$이고, $H_{i-1} \subseteq M$인 군 $H_i$의 정규부분군 $M$은 $H_{i-1}$과 $H_i$뿐이다.
   - (iii) $H_0, \dots, H_m$에 되풀이가 없고, 이 열의 되풀이 없는 세분은 자기 자신뿐이다.
4. (유한군) $G$가 유한군이면 $G$의 모든 부분정규열은 조성열인 세분을 갖는다. 특히 모든 유한군에는 조성열이 있다.
5. (이어 붙이기와 쪼개기) $N$이 $G$의 정규부분군이라 하자. $G/N$의 부분군 $S$에 대하여 $H_S = \{g \in G : gN \in S\}$는 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (2)의 부분군이고, $\pi : G \to G/N$은 [[canonical-homomorphism|표준 준동형]]이다.
   - (i) $S$가 $G/N$의 부분군이고 $S'$이 군 $S$의 정규부분군이면, $H_{S'}$은 군 $H_S$의 정규부분군이고 $H_S/H_{S'} \cong S/S'$이다.
   - (ii) $N_0, \dots, N_k$가 군 $N$의 부분정규열이고 $S_0, \dots, S_l$이 군 $G/N$의 부분정규열이면, $0 \le i \le k$에서 $T_i = N_i$, $0 \le j \le l$에서 $T_{k+j} = H_{S_j}$로 정한 $T_0, \dots, T_{k+l}$은 $G$의 부분정규열이다. $1 \le i \le k$이면 $T_i/T_{i-1} = N_i/N_{i-1}$이고, $1 \le j \le l$이면 $T_{k+j}/T_{k+j-1} \cong S_j/S_{j-1}$이다. 두 열이 모두 조성열이면 $T_0, \dots, T_{k+l}$은 $G$의 조성열이다. 따라서 $N$과 $G/N$에 조성열이 있으면 $G$에도 조성열이 있다.
   - (iii) $H_0, \dots, H_m$이 $G$의 부분정규열이고 $H_k = N$이면, $H_0, \dots, H_k$는 군 $N$의 부분정규열이고, $\pi(H_k), \pi(H_{k+1}), \dots, \pi(H_m)$은 군 $G/N$의 길이 $m - k$인 부분정규열이며, $k + 1 \le i \le m$이면 $\pi(H_i)/\pi(H_{i-1}) \cong H_i/H_{i-1}$이다. $H_0, \dots, H_m$이 조성열이면 두 열도 조성열이다.
6. (아벨군) 아벨군 $G$에 조성열이 있는 것은 정확히 $G$가 유한군일 때이다. 따라서 [[number-groups|수로 이루어진 군]]의 $(\mathbb{Z}, +)$와, [[rational-numbers-field|유리수체]]의 덧셈군 $(\mathbb{Q}, +)$에는 조성열이 없다.
:::

:::english
Let $G$ be a group with identity $e$. Subnormal series are as in the entry on solvable groups; terms, factors, refinement, equivalence and series without repetition are as in the entry on refinement and equivalence of subnormal series. Normal subgroups, quotient groups and simple groups are as in the corresponding entries. A group with one element is not simple.

A subnormal series $H_0, \dots, H_m$ of $G$ is a **composition series** of $G$ exactly when the factor $H_i/H_{i-1}$ is a simple group for every integer $i$ with $1 \le i \le m$. A subnormal series of length $0$, which has no factors, is a composition series.

The following hold.

1. (Transport by isomorphism) A group isomorphic to a simple group is simple. If $\varphi : G \to G'$ is an isomorphism of groups and $H_0, \dots, H_m$ is a composition series of $G$, then $\varphi(H_0), \dots, \varphi(H_m)$ is a composition series of $G'$.
2. (Length) A composition series has no repetition. If $G = \{e\}$, the only composition series of $G$ is the one of length $0$. If $G \ne \{e\}$, every composition series of $G$ has length at least $1$. $G$ has a composition series of length $1$ if and only if $G$ is simple.
3. (Criterion) For a subnormal series $H_0, \dots, H_m$ of $G$ the following three conditions are equivalent.
   - (i) $H_0, \dots, H_m$ is a composition series.
   - (ii) For every $i$ with $1 \le i \le m$ we have $H_{i-1} \ne H_i$, and the only normal subgroups $M$ of the group $H_i$ with $H_{i-1} \subseteq M$ are $H_{i-1}$ and $H_i$.
   - (iii) $H_0, \dots, H_m$ has no repetition, and its only refinement without repetition is itself.
4. (Finite groups) If $G$ is finite, every subnormal series of $G$ has a refinement that is a composition series. In particular every finite group has a composition series.
5. (Joining and splitting) Let $N$ be a normal subgroup of $G$. For a subgroup $S$ of $G/N$, $H_S = \{g \in G : gN \in S\}$ is the subgroup of (2) of the entry on subgroups of a quotient group, and $\pi : G \to G/N$ is the canonical homomorphism.
   - (i) If $S$ is a subgroup of $G/N$ and $S'$ is a normal subgroup of the group $S$, then $H_{S'}$ is a normal subgroup of the group $H_S$ and $H_S/H_{S'} \cong S/S'$.
   - (ii) If $N_0, \dots, N_k$ is a subnormal series of the group $N$ and $S_0, \dots, S_l$ is a subnormal series of the group $G/N$, then $T_0, \dots, T_{k+l}$, defined by $T_i = N_i$ for $0 \le i \le k$ and $T_{k+j} = H_{S_j}$ for $0 \le j \le l$, is a subnormal series of $G$. For $1 \le i \le k$ we have $T_i/T_{i-1} = N_i/N_{i-1}$, and for $1 \le j \le l$ we have $T_{k+j}/T_{k+j-1} \cong S_j/S_{j-1}$. If both series are composition series, then $T_0, \dots, T_{k+l}$ is a composition series of $G$. Hence if $N$ and $G/N$ have composition series, so does $G$.
   - (iii) If $H_0, \dots, H_m$ is a subnormal series of $G$ and $H_k = N$, then $H_0, \dots, H_k$ is a subnormal series of the group $N$, $\pi(H_k), \pi(H_{k+1}), \dots, \pi(H_m)$ is a subnormal series of the group $G/N$ of length $m - k$, and $\pi(H_i)/\pi(H_{i-1}) \cong H_i/H_{i-1}$ for $k + 1 \le i \le m$. If $H_0, \dots, H_m$ is a composition series, then so are these two series.
6. (Abelian groups) An abelian group $G$ has a composition series if and only if $G$ is finite. Hence the group $(\mathbb{Z}, +)$ and the additive group $(\mathbb{Q}, +)$ of the field of rational numbers have no composition series.
:::

## 직관

부분정규열의 층 $H_i/H_{i-1}$에 자명하지도 전체도 아닌 정규부분군이 있으면, 그것을 $H_i$ 안으로 되돌려 $H_{i-1}$과 $H_i$ 사이에 항을 하나 더 끼울 수 있습니다. 끼울 것이 하나도 남지 않은 열이 조성열입니다. (3)은 이 말을 세 가지로 적은 것입니다. 층마다 단순하다는 것, 이웃한 두 항 사이가 비어 있다는 것, 열 전체로 보아 되풀이 없이는 더 세분되지 않는다는 것이 모두 같은 말입니다.

(ii)에서 $M$은 $H_i$의 정규부분군이면 되고 $G$의 정규부분군일 필요는 없습니다. 그래서 조성열의 항도 $G$의 정규부분군이 아닐 수 있습니다(아래 반례).

유한군에서는 항을 끼울 때마다 길이가 늘지만 되풀이 없는 열의 길이는 $|G|$를 넘지 못하므로 언젠가 멈춥니다. 무한군에서는 멈춘다는 보장이 없습니다. $(\mathbb{Z}, +)$에서는 $\{0\}$ 바로 위의 항 $k\mathbb{Z}$($k \ge 1$) 아래로 언제나 $2k\mathbb{Z}$를 끼울 수 있습니다. (6)은 아벨군에서는 유한할 때만 멈춘다고 말합니다. 아벨군인 단순군이 원소가 소수 개인 군뿐이기 때문입니다.

## 성질의 증명

:::proof
**(1)** $S$가 단순군이고 $\psi : S \to S'$이 동형사상이라 하자. $S \ne \{e_S\}$이므로 $S' \ne \{e_{S'}\}$이다. $M'$이 $S'$의 정규부분군이면 $M = \psi^{-1}(M')$은 동형사상 $\psi^{-1}$의 상이므로 $S$의 부분군이고, $g \in S$, $x \in M$이면 $\psi(gxg^{-1}) = \psi(g)\psi(x)\psi(g)^{-1} \in M'$이므로 $gxg^{-1} \in M$이다. 따라서 $M$은 $S$의 정규부분군이고 $M = \{e_S\}$이거나 $M = S$이다. $M' = \psi(M)$이므로 $M' = \{e_{S'}\}$이거나 $M' = S'$이다. 곧 $S'$은 단순군이다. 둘째 문장은 [[equivalent-subnormal-series|부분정규열의 세분과 동치]]의 (9)와 첫째 문장에서 나온다.

**(2)** 단순군의 원소는 하나가 아니므로, 부분정규열의 세분과 동치의 (1)에 의해 조성열에는 되풀이가 없다. 둘째와 셋째 문장은 그 항목의 (8)에서 나온다. 길이 $1$인 부분정규열은 $H_0 = \{e\}$, $H_1 = G$인 것뿐이고 그 인자 $G/\{e\}$는 [[first-isomorphism-theorem|제1 동형 정리]]의 (4)의 (i)에 의해 $G$와 동형이다. 따라서 (1)에 의해 이 열이 조성열인 것은 정확히 $G$가 단순군일 때이다.

**(3)** *(i)과 (ii).* $1 \le i \le m$이라 하고 $L = H_i$, $L' = H_{i-1}$로 둔다. [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (3)과 (5)를 군 $L$과 그 정규부분군 $L'$에 쓰면, $L' \subseteq M$인 $L$의 정규부분군 $M$ 전체와 $L/L'$의 정규부분군 전체 사이에 $M$을 $M/L'$으로 보내는 전단사가 있다. $L'$은 $L/L'$의 항등원만으로 이루어진 부분군으로, $L$은 $L/L'$으로 간다. $L/L'$의 원소가 하나뿐인 것은 정확히 $L = L'$일 때이다. 따라서 $L/L'$이 단순군인 것은 정확히 $L \ne L'$이고 그런 $M$이 $L'$과 $L$뿐일 때이다.

*(ii)이면 (iii)이다.* (ii)에 의해 되풀이가 없다. $K_0, \dots, K_n$이 $H_0, \dots, H_m$의 되풀이 없는 세분이고, $H$의 항이 아닌 항 $K_j$가 있다고 하자. $K_j \subseteq G = H_m$이므로 $K_j \subseteq H_i$인 가장 작은 $i$가 있다. $K_j \ne \{e\}$이므로 $i \ge 1$이고, $K_j \not\subseteq H_{i-1}$이다. $H_{i-1} = K_a$, $H_i = K_b$인 $a$, $b$를 잡는다. $K$의 항은 첨자가 커지면 커지므로, $K_j \not\subseteq K_a$에서 $a < j$이고, $K_j \subseteq K_b$와 $K_j \ne K_b$에서 $j < b$이다($j \ge b$이면 $K_b \subseteq K_j$가 되어 $K_j = K_b$이다). $M = K_{b-1}$은 군 $K_b = H_i$의 정규부분군이고 $a < j \le b - 1$이므로 $H_{i-1} = K_a \subseteq K_j \subseteq M$이다. $K_j \not\subseteq H_{i-1}$이므로 $M \ne H_{i-1}$이고, $K$에 되풀이가 없으므로 $M \ne H_i$이다. 이는 (ii)와 모순이다. 따라서 $K$의 모든 항은 $H$의 항이고, 두 열의 항의 집합이 같으므로 부분정규열의 세분과 동치의 (4)에 의해 두 열은 같다.

*(iii)이면 (ii)이다.* 되풀이가 없으므로 $H_{i-1} \ne H_i$이다. $H_{i-1} \subseteq M$이고 $M \ne H_{i-1}$, $M \ne H_i$인 군 $H_i$의 정규부분군 $M$이 있다고 하자. $H_{i-1}$은 군 $H_i$의 정규부분군이고 $H_{i-1} \subseteq M \subseteq H_i$이므로 군 $M$의 정규부분군이다. 따라서 $H_{i-1}$과 $H_i$ 사이에 $M$을 끼운 열은 길이가 $m + 1$인 되풀이 없는 부분정규열이고 $H$의 세분이며 $H$와 길이가 다르다. 이는 (iii)과 모순이다.

**(4)** $H$가 유한군 $G$의 부분정규열이라 하자. 되풀이 없는 부분정규열 $K_0, \dots, K_n$에서는 $K_{i-1}$이 $K_i$의 부분집합이고 같지 않으므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $|K_{i-1}| < |K_i|$이고, $|K_0| = 1$에서 귀납으로 $|K_i| \ge i + 1$이다. 따라서 $n + 1 \le |G|$이다. $H$의 되풀이 없는 세분의 길이 전체의 집합은 $H^{\flat}$의 길이를 품으므로 공집합이 아니고 위로 유계이다. [[well-ordering-principle|정렬 원리]]의 (4)에 의해 길이가 가장 큰 되풀이 없는 세분 $K$가 있다. $K$의 되풀이 없는 세분 $L$은 $H$의 세분이기도 하므로 길이가 $K$의 길이를 넘지 않고, 부분정규열의 세분과 동치의 (4)에 의해 $L = K$이다. (3)에 의해 $K$는 조성열이다. 둘째 문장은 $H_0 = \{e\}$, $H_1 = G$인 부분정규열에 첫째 문장을 쓴 것이다.

**(5)** *(i).* 몫군의 부분군의 (2)에 의해 $H_S$는 $G$의 부분군이다. $g \in H_S$를 $(gN)S'$으로 보내는 함수 $\theta : H_S \to S/S'$은 $\pi$를 $H_S$로 제한한 준동형 $H_S \to S$와 표준 준동형 $S \to S/S'$의 합성이므로 준동형이다. $\pi(H_S) = S$이므로 앞의 것이 전사이고 뒤의 것도 전사이므로 $\theta$는 전사이다. $\theta(g)$가 항등원 $S'$인 것은 정확히 $gN \in S'$일 때이므로 $\operatorname{Ker} \theta = H_{S'}$이다. 따라서 $H_{S'}$은 군 $H_S$의 정규부분군이고, 제1 동형 정리의 (3)에 의해 $H_S/H_{S'} \cong S/S'$이다.

*(ii).* $S_0 = \{N\}$이므로 $H_{S_0} = \{g \in G : gN = N\} = N = N_k$이고, $T_k$의 두 정의가 맞는다. $T_0 = N_0 = \{e\}$이고 $T_{k+l} = H_{G/N} = G$이다. $1 \le i \le k$이면 $T_{i-1} = N_{i-1}$은 군 $T_i = N_i$의 정규부분군이고 인자는 같은 몫군이다. $1 \le j \le l$이면 $S_{j-1}$이 군 $S_j$의 정규부분군이므로 (i)에 의해 $T_{k+j-1}$은 군 $T_{k+j}$의 정규부분군이고 인자의 동형이 나온다. 조성열에 관한 문장은 (1)에서 나온다.

*(iii).* $H_0, \dots, H_k$는 $\{e\}$에서 $N$까지 가는 부분정규열이고 인자는 그대로이다. $k \le i \le m$이면 $N = H_k \subseteq H_i$이다. $S_j = \pi(H_{k+j})$로 두면 몫군의 부분군의 (1)과 (3)에 의해 $S_j$는 $G/N$의 부분군이고 $H_{S_j} = H_{k+j}$이다. $S_0 = \pi(N) = \{N\}$, $S_{m-k} = \pi(G) = G/N$이다. $1 \le j \le m - k$이면 $S_{j-1} \subseteq S_j$이고, $g \in H_{k+j}$, $x \in H_{k+j-1}$에 대하여 $\pi(g)\pi(x)\pi(g)^{-1} = \pi(gxg^{-1}) \in S_{j-1}$이므로 $S_{j-1}$은 군 $S_j$의 정규부분군이다. (i)에 의해 $H_{k+j}/H_{k+j-1} \cong S_j/S_{j-1}$이다. 조성열에 관한 문장은 (1)에서 나온다.

**(6)** $G$가 유한군이면 (4)에 의해 조성열이 있다. 아벨군 $G$에 조성열 $H_0, \dots, H_m$이 있다고 하자. [[subgroup|부분군]]의 (7)과 [[quotient-group|몫군]]의 (4)에 의해 모든 인자는 아벨군이고 단순군이므로, [[simple-group|단순군]]의 (3)에 의해 유한군이다. 부분정규열의 세분과 동치의 (7)에 의해 $G$는 유한군이다. $\mathbb{Z}$와 $\mathbb{Q}$는 $\mathbb{N}$을 포함하므로 [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 (2)에 의해 무한집합이고, 두 군은 아벨군이다.
:::

## 예시와 반례

:::example[조성열 하나와 조성열이 아닌 열 하나]
$S_3$에서 $\{i\}, A_3, S_3$은 부분정규열이고 인자의 원소는 $3$개, $2$개입니다. [[simple-group|단순군]]의 (2)에 의해 둘 다 단순군이므로 이 열은 조성열입니다. $\{i\}, S_3$도 부분정규열이지만, $A_3$을 끼울 수 있으므로 (3)에 의해 조성열이 아닙니다. 여기서 $i$는 항등치환입니다.
:::

:::example[정규부분군과 몫군의 조성열 이어 붙이기]
$n = 4$인 [[dihedral-group|이면체군]] $D_4$에서 $N = \{e, r^2\}$로 둡니다. $N$은 [[subgroups-of-dihedral-group|이면체군의 부분군]]의 (6)에 의해 정규부분군입니다. $N$의 조성열은 $\{e\}, N$이고, $D_4/N$은 원소가 $4$개인 군입니다. $s \notin N$이고 $s^2 = e$이므로 $S = \{N, sN\}$은 $D_4/N$에서 원소가 $2$개인 부분군이고, [[index-two-subgroup-is-normal|지표가 2인 부분군]]이므로 정규부분군입니다. 따라서 $\{N\}, S, D_4/N$은 $D_4/N$의 조성열입니다. (5)의 (ii)로 이어 붙이면
$$
\begin{gathered}
\{e\}, \quad \{e, r^2\}, \\
\{e, r^2, s, r^2 s\}, \quad D_4
\end{gathered}
$$
라는 길이 $1 + 2 = 3$인 조성열을 얻습니다.
:::

:::counterexample[전체 군의 정규부분군이 아닌 항이 있는 조성열]
$D_4$에서 $\{e\}, \{e, s\}, \{e, r^2, s, r^2 s\}, D_4$를 봅니다. 원소의 개수가 $1, 2, 4, 8$이고, $\{e, s\}$는 원소가 $4$개인 아벨군 $\{e, r^2, s, r^2 s\}$의 정규부분군이며, 이 군은 $D_4$의 정규부분군입니다. 인자의 원소가 모두 $2$개이므로 조성열입니다. 그러나 이면체군의 부분군의 (6)에 의해 $\{e, s\}$는 $D_4$의 정규부분군이 아닙니다. 조성열의 항은 바로 다음 항에서만 정규이면 됩니다.
:::

## 확인 질문

:::check[(3)의 (ii)에서 "정규부분군 $M$"을 "부분군 $M$"으로 바꾸어도 조성열의 조건이 되는가?]
되지 않습니다. 바꾼 조건은 더 강합니다. [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 $A_5$는 단순군이므로 $\{i\}, A_5$는 조성열입니다. 그러나 $\{i\}$와 $A_5$ 사이에는 $\langle (1\ 2\ 3) \rangle$ 같은 부분군이 있습니다. 이 부분군은 $A_5$의 정규부분군이 아니어서 끼울 수 없습니다.
:::

:::check[$(\mathbb{Z}, +)$의 정규부분군 $2\mathbb{Z}$에 대하여 몫군 $\mathbb{Z}/2\mathbb{Z}$에는 조성열이 있다. 이것이 (6)과 어긋나는가?]
어긋나지 않습니다. (5)의 (ii)는 $N$과 $G/N$ 둘 다에 조성열이 있을 때 $G$에 조성열이 있다고 말합니다. $2\mathbb{Z}$는 무한 아벨군이므로 (6)에 의해 조성열이 없습니다.
:::
