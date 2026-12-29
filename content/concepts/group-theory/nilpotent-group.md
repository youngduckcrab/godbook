---
title: 멱영군
title_en: Nilpotent Groups
aliases: [멱영 단계, 중심열, 무능군, 영능군, nilpotent group, nilpotency class, central series, nilpotent of class c]
kind: definition
field: group-theory
msc: ["20F18", "20F14"]
level: undergrad
summary: 상승 중심열이 유한 번 만에 군 전체에 닿는 군을 멱영군이라 하고, 처음 닿는 번호를 멱영 단계라 한다. 이것은 하강 중심열이 그 번호에서 자명한 부분군이 되는 것과도, 그 길이의 중심열이 있는 것과도 같다. 멱영군은 가해군이고, 자명하지 않은 멱영군의 중심은 자명하지 않다.
requires: [mathematical-induction, well-ordering-principle, group, subgroup, subgroup-examples, normal-subgroup, quotient-group, group-isomorphism, subgroup-generated-by-a-subset, subgroups-of-a-quotient-group, commutator, commutator-subgroup, solvable-group, solvable-group-examples, symmetric-group, center-of-symmetric-group, dihedral-group, center-and-conjugacy-classes-of-dihedral-group, upper-central-series, lower-central-series]
proof: full
sources:
  - ref: mathlib4-group-theory
    loc: "GroupTheory/Nilpotent.lean:63–71(중심열이라는 말에 대한 주의), 230–233(IsNilpotent), 274–298, 307–366(중심열로 쓴 판정), 389–395(하강 중심열로 쓴 판정), 403–525(멱영 단계), 696–701(단계 0), 772–805(단계 1 이하), 888–891(중심), 963–970(가해군), 975–985(단순한 멱영군)"
    checked: original
    note: "출처도 상승 중심열이 군 전체에 닿는 것으로 멱영을 정의하고, 가장 작은 번호를 nilpotencyClass 라 한다. 멱영이 아닌 군의 단계는 형식상 0 으로 두는데(403–408줄, 'junk value 0'), 이 항목은 멱영군에만 단계를 정한다. 출처의 IsAscendingCentralSeries 는 무한한 열이고 군 전체에 닿을 것을 요구하지 않는다. 이 항목의 중심열은 {e} 에서 G 까지 가는 유한한 열이며, 출처가 63–71줄에서 보통의 정의라고 적는 것에 가깝다. 다만 항이 정규부분군이라는 것은 정의에 넣지 않고 (1)에서 얻는다. 975–985줄은 단순군인 멱영군이 가환이고 순환군이라는 것으로, 확인 질문 '아벨군이 아닌 단순군은 멱영군일 수 있는가?'와 같은 내용이다. 출처도 중심이 {e} 가 아닌 정규부분군이라는 것을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 상승 중심열의 항 $\operatorname{Zu}_k(G)$는 [[upper-central-series|상승 중심열]], 하강 중심열의 항 $\operatorname{Lc}_k(G)$와 $\operatorname{Comm}(A, B)$는 [[lower-central-series|하강 중심열]]의 것이다. 부분군의 길이 $c$인 열 $H_0, \dots, H_c$는 [[solvable-group|가해군]]의 것이고, 중심 $Z(G)$는 [[subgroup-examples|부분군의 예]]의 (5)의 것이다.

**중심열.** $c$가 $0$ 이상인 정수일 때, $G$의 부분군의 길이 $c$인 열 $H_0, \dots, H_c$가 $G$의 길이 $c$인 **중심열**(central series)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- (ㄱ) $H_0 = \{e\}$이고 $H_c = G$이다.
- (ㄴ) $0 \le i \le c - 1$인 모든 정수 $i$에서 $H_i \subseteq H_{i+1}$이고 $\operatorname{Comm}(H_{i+1}, G) \subseteq H_i$이다.

**멱영군.** $G$가 **멱영군**(nilpotent group)인 것은 정확히 $\operatorname{Zu}_c(G) = G$인 $0$ 이상의 정수 $c$가 있을 때이다. 이때 그런 $c$ 가운데 가장 작은 것([[well-ordering-principle|정렬 원리]]의 (3))을 $G$의 **멱영 단계**(nilpotency class)라 한다. 선형사상과 행렬에 쓰는 "멱영"은 몇 제곱하면 영사상이나 영행렬이 된다는 뜻이고, 군에 쓰는 이 말과 다른 정의이다.

다음이 성립한다.

1. (중심열의 항) $H_0, \dots, H_c$가 $G$의 중심열이고 $0 \le i \le c$라 하자.
   - (i) $H_i$는 $G$의 [[normal-subgroup|정규부분군]]이고, $i \le c - 1$이면 $H_{i+1}/H_i \subseteq Z(G/H_i)$이다.
   - (ii) $H_i \subseteq \operatorname{Zu}_i(G)$이고 $\operatorname{Lc}_i(G) \subseteq H_{c-i}$이다.
2. (판정) $0$ 이상인 정수 $c$에 대하여 다음 네 조건은 서로 동치이다.
   - (i) $G$는 멱영군이고 그 멱영 단계는 $c$ 이하이다.
   - (ii) $\operatorname{Zu}_c(G) = G$이다.
   - (iii) $G$의 길이 $c$인 중심열이 있다.
   - (iv) $\operatorname{Lc}_c(G) = \{e\}$이다.
3. (작은 단계) $G$가 멱영 단계가 $0$인 멱영군인 것은 정확히 $G = \{e\}$일 때이고, 멱영 단계가 $1$ 이하인 멱영군인 것은 정확히 $G$가 아벨군일 때이며, 멱영 단계가 $2$ 이하인 멱영군인 것은 정확히 $\langle \operatorname{Comm}(G) \rangle \subseteq Z(G)$일 때이다.
4. (가해군) $G$의 중심열은 $G$의 가해열이다. 따라서 멱영군은 가해군이다.
5. (중심) $G$가 멱영군이고 $G \ne \{e\}$이면 $Z(G) \ne \{e\}$이다.
6. (동형) $G'$이 군이고 $G \cong G'$이면, $G$가 멱영군인 것은 정확히 $G'$이 멱영군일 때이고, 그때 두 군의 멱영 단계는 같다.
:::

:::english
Let $G$ be a group with identity $e$. The terms $\operatorname{Zu}_k(G)$ of the upper central series, and the terms $\operatorname{Lc}_k(G)$ of the lower central series together with $\operatorname{Comm}(A, B)$, are those of the corresponding entries. A sequence $H_0, \dots, H_c$ of subgroups of length $c$ is as in the entry on solvable groups, and the center $Z(G)$ is that of (5) of the examples of subgroups.

**Central series.** For an integer $c \ge 0$, a sequence $H_0, \dots, H_c$ of subgroups of $G$ of length $c$ is a **central series** of $G$ of length $c$ exactly when the following two conditions both hold.

- (a) $H_0 = \{e\}$ and $H_c = G$.
- (b) For every integer $i$ with $0 \le i \le c - 1$ we have $H_i \subseteq H_{i+1}$ and $\operatorname{Comm}(H_{i+1}, G) \subseteq H_i$.

**Nilpotent groups.** $G$ is a **nilpotent group** exactly when there is an integer $c \ge 0$ with $\operatorname{Zu}_c(G) = G$. The least such $c$ (it exists by (3) of the well-ordering principle) is then called the **nilpotency class** of $G$. For linear maps and matrices, "nilpotent" means that some power is the zero map or the zero matrix; this is a different definition from the one used here for groups.

The following hold.

1. (Terms of a central series) Let $H_0, \dots, H_c$ be a central series of $G$ and let $0 \le i \le c$.
   - (i) $H_i$ is a normal subgroup of $G$, and $H_{i+1}/H_i \subseteq Z(G/H_i)$ if $i \le c - 1$.
   - (ii) $H_i \subseteq \operatorname{Zu}_i(G)$ and $\operatorname{Lc}_i(G) \subseteq H_{c-i}$.
2. (Criterion) For an integer $c \ge 0$ the following four conditions are equivalent.
   - (i) $G$ is nilpotent and its nilpotency class is at most $c$.
   - (ii) $\operatorname{Zu}_c(G) = G$.
   - (iii) $G$ has a central series of length $c$.
   - (iv) $\operatorname{Lc}_c(G) = \{e\}$.
3. (Small class) $G$ is nilpotent of class $0$ if and only if $G = \{e\}$; it is nilpotent of class at most $1$ if and only if $G$ is abelian; and it is nilpotent of class at most $2$ if and only if $\langle \operatorname{Comm}(G) \rangle \subseteq Z(G)$.
4. (Solvability) A central series of $G$ is a solvable series of $G$. Hence every nilpotent group is solvable.
5. (Center) If $G$ is nilpotent and $G \ne \{e\}$, then $Z(G) \ne \{e\}$.
6. (Isomorphism) If $G'$ is a group and $G \cong G'$, then $G$ is nilpotent if and only if $G'$ is nilpotent, and in that case the two groups have the same nilpotency class.
:::

## 직관

아벨군은 모든 원소가 중심에 드는 군입니다. 멱영군은 이 조건을 한 번에 요구하지 않고 층마다 요구합니다. $\{e\}$에서 $G$까지 부분군을 쌓되, 각 층 $H_{i+1}/H_i$가 $G/H_i$의 중심에 들도록 쌓을 수 있으면 멱영군입니다.

[[solvable-group|가해군]]의 조건과 견주면 차이가 분명합니다. 가해열에서는 층 $H_{i+1}/H_i$의 원소들이 저희끼리 교환되면 됩니다. 중심열에서는 층의 원소가 $G/H_i$의 모든 원소와 교환되어야 합니다. 그래서 멱영군은 가해군이지만, 그 역은 성립하지 않습니다.

중심열을 아래에서부터 되도록 빨리 쌓은 것이 상승 중심열이고, 위에서부터 되도록 빨리 벗긴 것이 하강 중심열입니다((1)의 (ii)). 어떤 중심열도 이 둘보다 빠를 수 없으므로 두 열은 같은 걸음 수에 목적지에 닿고, 그 걸음 수가 멱영 단계입니다. 걸음 수가 같다고 해서 한 열을 뒤집은 것이 언제나 다른 열이 되는 것은 아닙니다.

## 증명

:::idea
중심열의 조건 $\operatorname{Comm}(H_{i+1}, G) \subseteq H_i$를 상승 중심열의 정의에 넣으면 $H_i \subseteq \operatorname{Zu}_i(G)$가, 하강 중심열의 정의에 넣으면 $\operatorname{Lc}_i(G) \subseteq H_{c-i}$가 귀납으로 나온다.
:::

:::hint
(2)의 (iii)에서 (iv)로 갈 때는 (1)의 (ii)에 $i = c$를 넣습니다. (iv)에서 (iii)으로 갈 때는 하강 중심열을 뒤집습니다.
:::

:::proof
$\operatorname{Zu}_k(G)$, $\operatorname{Lc}_k(G)$를 $\operatorname{Zu}_k$, $\operatorname{Lc}_k$로 줄여 쓴다.

**(1)** *(i).* $H_0 = \{e\}$는 정규부분군이다. $i \ge 1$이고 $h \in H_i$, $g \in G$라 하자. $hgh^{-1}g^{-1} \in H_{i-1} \subseteq H_i$이고 $ghg^{-1}h^{-1}$은 이것의 역원이므로 $ghg^{-1} = (ghg^{-1}h^{-1})h \in H_i$이다. 따라서 $H_i$는 정규부분군이다. $i \le c - 1$이면 [[lower-central-series|하강 중심열]]의 (4)를 $H = H_{i+1}$, $N = H_i$에 써서 $H_{i+1}/H_i \subseteq Z(G/H_i)$를 얻는다.

*(ii).* $i$에 대한 귀납이다. $H_0 = \{e\} = \operatorname{Zu}_0$이고 $\operatorname{Lc}_0 = G = H_c$이다. $i \le c - 1$이고 $i$에서 두 포함이 성립한다고 하자. $x \in H_{i+1}$이면 모든 $y \in G$에서 $xyx^{-1}y^{-1} \in H_i \subseteq \operatorname{Zu}_i$이므로 $x \in \operatorname{Zu}_{i+1}$이다. 또 $\operatorname{Comm}(\operatorname{Lc}_i, G) \subseteq \operatorname{Comm}(H_{c-i}, G) \subseteq H_{c-i-1}$이므로 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\operatorname{Lc}_{i+1} \subseteq H_{c-i-1}$이다.

**(2)** *(i)과 (ii).* 단계가 $c' \le c$이면 [[upper-central-series|상승 중심열]]의 (1)에 의해 $G = \operatorname{Zu}_{c'} \subseteq \operatorname{Zu}_c$이다. 거꾸로 $\operatorname{Zu}_c = G$이면 멱영군이고, 단계는 그런 번호 가운데 가장 작은 것이므로 $c$ 이하이다.

*(ii)이면 (iii)이다.* $H_i = \operatorname{Zu}_i$($0 \le i \le c$)로 둔다. 상승 중심열의 (1)에 의해 부분군이고 $H_i \subseteq H_{i+1}$이며, 정의에 의해 $\operatorname{Comm}(H_{i+1}, G) \subseteq H_i$이다. $H_0 = \{e\}$이고 $H_c = G$이다.

*(iii)이면 (iv)이다.* (1)의 (ii)에 의해 $\operatorname{Lc}_c \subseteq H_0 = \{e\}$이다.

*(iv)이면 (iii)이다.* $H_i = \operatorname{Lc}_{c-i}$($0 \le i \le c$)로 둔다. $H_0 = \operatorname{Lc}_c = \{e\}$, $H_c = \operatorname{Lc}_0 = G$이다. $0 \le i \le c - 1$이면 하강 중심열의 (2)에 의해 $H_i = \operatorname{Lc}_{c-i} \subseteq \operatorname{Lc}_{c-i-1} = H_{i+1}$이고, 정의에 의해 $\operatorname{Comm}(H_{i+1}, G) \subseteq \operatorname{Lc}_{c-i} = H_i$이다.

*(iii)이면 (ii)이다.* (1)의 (ii)에 의해 $G = H_c \subseteq \operatorname{Zu}_c$이다.

**(3)** (2)의 (i)과 (ii)를 $c = 0, 1, 2$에 쓴다. $\operatorname{Zu}_0 = \{e\}$이므로 단계가 $0$인 것은 정확히 $G = \{e\}$일 때이다. $\operatorname{Zu}_1 = Z(G)$이고 $Z(G) = G$인 것은 정확히 $G$가 아벨군일 때이다. $\operatorname{Zu}_2 = G$인 것은 정확히 모든 $x, y \in G$에서 $xyx^{-1}y^{-1} \in \operatorname{Zu}_1 = Z(G)$일 때이고, 이것은 부분집합으로 생성한 부분군의 (2)에 의해 $\langle \operatorname{Comm}(G) \rangle \subseteq Z(G)$와 같다.

**(4)** $H_0, \dots, H_c$가 중심열이라 하자. (1)의 (i)에 의해 $H_i$는 $G$의 정규부분군이므로 군 $H_{i+1}$의 정규부분군이다. 따라서 이 열은 부분정규열이다. $a, b \in H_{i+1}$이면 $aba^{-1}b^{-1} \in \operatorname{Comm}(H_{i+1}, G) \subseteq H_i$이므로 [[solvable-group|가해군]]의 (1)에 의해 가해열이다. 멱영군에는 (2)에 의해 중심열이 있다.

**(5)** $Z(G) = \{e\}$이면 상승 중심열의 (3)에 의해 모든 $k$에서 $\operatorname{Zu}_k = \{e\}$이다. $G$가 멱영군이면 $G = \operatorname{Zu}_c = \{e\}$가 되어 가정에 어긋난다.

**(6)** $\varphi : G \to G'$이 동형사상이면 상승 중심열의 (5)에 의해 모든 $k$에서 $\varphi(\operatorname{Zu}_k(G)) = \operatorname{Zu}_k(G')$이다. $\varphi$는 전단사이므로 $\operatorname{Zu}_k(G) = G$인 것은 정확히 $\operatorname{Zu}_k(G') = G'$일 때이다.
:::

## 예시와 반례

:::example[단계가 $2$인 이면체군]
[[dihedral-group|이면체군]] $D_4$는 원소가 $8$개이고 아벨군이 아닙니다. [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (4)에 의해 $Z(D_4) = \{e, r^2\}$입니다. 그 항목의 (1)에서 $D_4$의 두 원소의 교환자는 모두 $r^{2m}$ 꼴이므로 $\langle \operatorname{Comm}(D_4) \rangle \subseteq Z(D_4)$입니다. (3)에 의해 $D_4$는 멱영 단계가 $2$인 멱영군입니다.
:::

:::counterexample[가해군이지만 멱영군이 아닌 $S_3$]
[[solvable-group-examples|가해군의 예]]의 (2)에 의해 $S_3$은 가해군입니다. [[center-of-symmetric-group|대칭군의 중심]]의 (1)에 의해 $S_3$의 중심은 항등치환뿐이므로 (5)에 의해 멱영군이 아닙니다. 가해열 $\{i\}, A_3, S_3$에서 $A_3$의 원소는 저희끼리 교환되지만 $(1\ 2)$와는 교환되지 않습니다.
:::

:::counterexample[중심이 자명하지 않은데 멱영군이 아닌 $D_6$]
(5)의 역은 성립하지 않습니다. $Z(D_6) = \{e, r^3\}$은 자명하지 않습니다. $D_6$의 교환자 $rsr^{-1}s^{-1} = r^2$에서 시작하여, $r^m$과 $s$의 교환자가 $r^{2m}$이라는 것을 되풀이해 쓰면 모든 $k \ge 1$에서 $r^{2^k} \in \operatorname{Lc}_k(D_6)$입니다. $2^k$은 $6$의 배수가 아니므로 $r^{2^k} \ne e$이고, (2)에 의해 $D_6$은 멱영군이 아닙니다.
:::

## 확인 질문

:::check[군 $G$에 길이 $5$인 중심열이 있으면 $G$의 멱영 단계는 $5$인가?]
$5$ 이하라는 것만 알 수 있습니다((2)). 중심열에는 같은 항이 되풀이되어도 되고, 층을 필요보다 잘게 나누어도 됩니다. 예컨대 $G$가 아벨군이면 $\{e\}, \{e\}, \{e\}, \{e\}, \{e\}, G$도 길이 $5$인 중심열이지만 멱영 단계는 $1$ 이하입니다.
:::

:::check[아벨군이 아닌 단순군은 멱영군일 수 있는가?]
없습니다. $G$가 멱영군이고 단순군이면 $G \ne \{e\}$이므로 (5)에 의해 $Z(G) \ne \{e\}$입니다. 중심은 정규부분군이므로 단순군의 정의에 의해 $Z(G) = G$이고, 그러면 $G$는 아벨군입니다.
:::
