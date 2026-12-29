---
title: 멱영군의 부분군, 몫군, 직곱
title_en: Subgroups, Quotients and Direct Products of Nilpotent Groups
aliases: [멱영군의 부분군, 멱영군의 몫군, 멱영군의 직곱, p-군은 멱영군, subgroups of nilpotent groups, quotients of nilpotent groups, p-groups are nilpotent]
kind: theorem
field: group-theory
msc: ["20F18", "20D15"]
level: undergrad
summary: 멱영군의 부분군과 준동형의 상과 유한 개의 직곱은 멱영군이고, 부분군과 상의 멱영 단계는 커지지 않는다. 중심에 든 정규부분군으로 나눈 몫군이 멱영군이면 원래 군도 멱영군이며 단계는 많아야 하나 늘어난다. 이것으로 모든 유한 p-군이 멱영군임을 얻는다. 중심이라는 조건을 빼면 거짓이다.
requires: [mathematical-induction, well-ordering-principle, subset-of-finite-set, prime-number, prime-power-divisors, group, subgroup, subgroup-examples, normal-subgroup, quotient-group, canonical-homomorphism, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, lagrange-theorem, third-isomorphism-theorem, external-direct-product, finite-direct-product, p-group, center-of-p-group, cyclic-quotient-by-center, commutator, symmetric-group, alternating-group, center-of-symmetric-group, dihedral-group, center-and-conjugacy-classes-of-dihedral-group, upper-central-series, lower-central-series, solvable-subgroups-and-images, nilpotent-group]
proof: full
sources:
  - ref: mathlib4-group-theory
    loc: "GroupTheory/Nilpotent.lean:533–551(부분군), 580–608(핵이 중심에 든 준동형), 610–659(전사 준동형의 상과 몫군), 703–744(중심으로 나눈 몫군), 897–919(두 군의 직곱), 940–959(유한 개의 직곱), 1078–1089(p-군)"
    checked: original
    note: "(1)은 isNilpotent, nilpotencyClass_le, nilpotencyClass_le_of_surjective, nilpotencyClass_quotient_le, (2)의 (ii)는 nilpotencyClass_prod, (3)은 nilpotencyClass_pi, (4)의 (i)은 nilpotencyClass_le_of_ker_le_center, (4)의 (ii)는 nilpotencyClass_eq_quotient_center_add_one 과 같은 내용이다. 출처는 직곱을 하강 중심열로 다루고 이 항목은 상승 중심열로 다룬다. p-군은 출처도 중심으로 나눈 몫군에 대한 귀납으로 보인다."
  - ref: judson-abstract-algebra
    loc: "14.5절 Exercises, 연습문제 23 (p.180); 14.2절 The Class Equation, Theorem 14.15 (p.172)"
    checked: original
    note: "출처 연습문제 23 은 원소가 pⁿ 개인 아벨군이 아닌 군에서 |Z(G)| < p^{n−1} 임을 보이게 한다. (5)의 둘째 문장의 증명은 같은 논법을 G 의 몫군에 쓴다. Theorem 14.15 는 p-군의 중심이 자명하지 않다는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$와 $H$가 [[group|군]]이고 $e$, $e'$이 각각 그 항등원이라 하자. 멱영군과 멱영 단계는 [[nilpotent-group|멱영군]], $\operatorname{Zu}_k(G)$는 [[upper-central-series|상승 중심열]]의 것이다. 직곱 $G \times H$는 [[external-direct-product|두 군의 직곱]], $\prod_{i=1}^{n} G_i$는 [[finite-direct-product|여러 군의 직곱]], $p$-군은 [[p-group|p-군]]의 것이고, 중심 $Z(G)$는 [[subgroup-examples|부분군의 예]]의 (5)의 것이다. $c$는 $0$ 이상인 정수이다.

1. (부분군, 상, 몫군) $G$가 멱영 단계가 $c$인 멱영군이라 하자. $G$의 모든 [[subgroup|부분군]]은 멱영 단계가 $c$ 이하인 멱영군이다. $\varphi : G \to H$가 [[group-homomorphism|군 준동형]]이면 $\varphi(G)$는 멱영 단계가 $c$ 이하인 멱영군이다. 특히 $G$의 모든 [[quotient-group|몫군]]은 멱영 단계가 $c$ 이하인 멱영군이다.
2. (두 군의 직곱)
   - (i) $0$ 이상인 모든 정수 $k$에서 $\operatorname{Zu}_k(G \times H) = \operatorname{Zu}_k(G) \times \operatorname{Zu}_k(H)$이다.
   - (ii) $G \times H$가 멱영군인 것은 정확히 $G$와 $H$가 둘 다 멱영군일 때이다. 이때 $G \times H$의 멱영 단계는 $G$와 $H$의 멱영 단계 가운데 작지 않은 쪽이다.
3. (유한 개의 직곱) $n$이 $0$ 이상인 정수이고 $G_1, \dots, G_n$이 길이 $n$인 군의 열이라 하자. $\prod_{i=1}^{n} G_i$가 멱영군인 것은 정확히 모든 $G_i$가 멱영군일 때이다. 이때 $n \ge 1$이면 $\prod_{i=1}^{n} G_i$의 멱영 단계는 $G_1, \dots, G_n$의 멱영 단계 가운데 가장 큰 것이다.
4. (중심으로 나누기)
   - (i) $N$이 $N \subseteq Z(G)$인 $G$의 부분군이라 하자. $N$은 $G$의 [[normal-subgroup|정규부분군]]이다. $G/N$이 멱영 단계가 $c$인 멱영군이면 $G$는 멱영 단계가 $c + 1$ 이하인 멱영군이다.
   - (ii) $G \ne \{e\}$이고 $G/Z(G)$가 멱영 단계가 $c$인 멱영군이면 $G$는 멱영 단계가 $c + 1$인 멱영군이다.
5. ($p$-군) $p$가 [[prime-number|소수]]이면 모든 $p$-군은 멱영군이다. $|G| = p^n$이고 $n \ge 2$이면 $G$의 멱영 단계는 $n - 1$ 이하이다.
:::

:::english
Let $G$ and $H$ be groups with identities $e$ and $e'$. Nilpotent groups and the nilpotency class, and $\operatorname{Zu}_k(G)$, are those of the corresponding entries. The direct products $G \times H$ and $\prod_{i=1}^{n} G_i$ and $p$-groups are those of the corresponding entries, and the center $Z(G)$ is that of (5) of the examples of subgroups. $c$ is an integer with $c \ge 0$.

1. (Subgroups, images, quotients) Let $G$ be nilpotent of class $c$. Every subgroup of $G$ is nilpotent of class at most $c$. If $\varphi : G \to H$ is a homomorphism, then $\varphi(G)$ is nilpotent of class at most $c$. In particular every quotient group of $G$ is nilpotent of class at most $c$.
2. (Direct product of two groups)
   - (i) $\operatorname{Zu}_k(G \times H) = \operatorname{Zu}_k(G) \times \operatorname{Zu}_k(H)$ for every integer $k \ge 0$.
   - (ii) $G \times H$ is nilpotent if and only if $G$ and $H$ are both nilpotent. In that case the class of $G \times H$ is the larger of the classes of $G$ and $H$.
3. (Finite direct products) Let $n \ge 0$ be an integer and let $G_1, \dots, G_n$ be a sequence of groups of length $n$. $\prod_{i=1}^{n} G_i$ is nilpotent if and only if every $G_i$ is nilpotent. In that case, if $n \ge 1$, the class of $\prod_{i=1}^{n} G_i$ is the largest of the classes of $G_1, \dots, G_n$.
4. (Quotients by central subgroups)
   - (i) Let $N$ be a subgroup of $G$ with $N \subseteq Z(G)$. Then $N$ is a normal subgroup of $G$. If $G/N$ is nilpotent of class $c$, then $G$ is nilpotent of class at most $c + 1$.
   - (ii) If $G \ne \{e\}$ and $G/Z(G)$ is nilpotent of class $c$, then $G$ is nilpotent of class $c + 1$.
5. ($p$-groups) If $p$ is a prime, then every $p$-group is nilpotent. If $|G| = p^n$ and $n \ge 2$, then the class of $G$ is at most $n - 1$.
:::

## 직관

부분군으로 줄이거나 준동형으로 뭉개면 교환자는 적어지거나 뭉개질 뿐 새로 생기지 않습니다. 그래서 하강 중심열이 $\{e\}$에 닿는 걸음 수가 늘지 않습니다. 직곱에서는 두 성분이 따로 움직이므로 늦게 닿는 쪽이 전체의 걸음 수를 정합니다.

거꾸로 작은 군에서 큰 군을 쌓을 때는 조심해야 합니다. $N$과 $G/N$이 가해군이면 $G$도 가해군입니다([[solvable-subgroups-and-images|가해군의 부분군과 준동형상]]). 멱영군에서는 이 말이 거짓이고, $N$이 중심에 들어 있어야 합니다((4)). 가해열의 층은 저희끼리만 교환되면 되지만 중심열의 층은 군 전체와 교환되어야 하기 때문입니다.

(5)는 (4)를 되풀이한 것입니다. $\{e\}$가 아닌 $p$-군에는 언제나 자명하지 않은 중심이 있으므로, 중심으로 나누기를 거듭하면 유한 번 만에 원소가 하나인 군에 이릅니다. 단계의 상한이 $n$이 아니라 $n - 1$인 것은 마지막 층의 크기가 $p$일 수 없기 때문입니다. 중심으로 나눈 몫군이 순환군이면 이미 아벨군입니다.

## 증명

:::idea
(1)과 (4)는 하강 중심열과 상승 중심열이 부분군, 준동형, 몫군에서 어떻게 바뀌는지로 읽는다. (2)는 교환자가 성분마다 계산된다는 것이다. (5)는 $|G|$에 대한 귀납으로 (4)를 쓴다.
:::

:::hint
(4)의 (ii)에서 $\operatorname{Zu}_j(G/Z(G)) = \operatorname{Zu}_{j+1}(G)/Z(G)$입니다.
:::

:::hint
(5)의 둘째 문장에서 단계가 $c \ge 2$이면, $Q = G/\operatorname{Zu}_{c-2}(G)$는 아벨군이 아닙니다. $Q/Z(Q)$의 원소는 몇 개입니까?
:::

:::proof
멱영군 항목의 (2), 곧 "단계가 $c$ 이하인 멱영군이다", "$\operatorname{Zu}_c(G) = G$이다", "$\operatorname{Lc}_c(G) = \{e\}$이다"가 같은 말이라는 것을 "판정"이라 부른다. $\operatorname{Lc}_k$는 [[lower-central-series|하강 중심열]]의 것이다.

**(1)** 판정에 의해 $\operatorname{Lc}_c(G) = \{e\}$이다. $K$가 부분군이면 하강 중심열의 (5)에 의해 $\operatorname{Lc}_c(K) \subseteq \operatorname{Lc}_c(G) = \{e\}$이고, $\operatorname{Lc}_c(\varphi(G)) = \varphi(\operatorname{Lc}_c(G)) = \{e'\}$이다. 판정을 $K$와 $\varphi(G)$에 쓴다. 몫군 $G/N$은 [[canonical-homomorphism|표준 준동형]]의 상이다.

**(2)** *(i).* $k$에 대한 귀납이다. $k = 0$이면 $\{(e, e')\} = \{e\} \times \{e'\}$이다. $k$에서 성립한다고 하고 $(x, x') \in G \times H$라 하자. $(x, x')$과 $(y, y')$의 교환자는 $(xyx^{-1}y^{-1},\ x'y'x'^{-1}y'^{-1})$이므로, $(x, x') \in \operatorname{Zu}_{k+1}(G \times H)$인 것은 정확히 모든 $y \in G$와 $y' \in H$에서 $xyx^{-1}y^{-1} \in \operatorname{Zu}_k(G)$이고 $x'y'x'^{-1}y'^{-1} \in \operatorname{Zu}_k(H)$일 때이다. 두 조건은 각각 $y$와 $y'$에만 달려 있으므로 이것은 $x \in \operatorname{Zu}_{k+1}(G)$이고 $x' \in \operatorname{Zu}_{k+1}(H)$인 것과 같다.

*(ii).* (i)에 의해 $\operatorname{Zu}_k(G \times H) = G \times H$인 것은 정확히 $\operatorname{Zu}_k(G) = G$이고 $\operatorname{Zu}_k(H) = H$일 때이다. 따라서 $G \times H$가 멱영군이면 $G$와 $H$도 멱영군이다. 거꾸로 $G$와 $H$가 단계 $a$, $b$인 멱영군이면 판정에 의해 $\operatorname{Zu}_k(G) = G$인 것은 $k \ge a$일 때, $\operatorname{Zu}_k(H) = H$인 것은 $k \ge b$일 때이므로, 두 조건이 함께 성립하는 가장 작은 $k$는 $a$와 $b$ 가운데 작지 않은 쪽이다.

**(3)** $n$에 대한 귀납이다. $n = 0$이면 빈 직곱은 원소가 하나인 군이므로 멱영군이고, 오른쪽 조건은 확인할 $G_i$가 없으므로 성립한다. $n = 1$이면 [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 $\prod_{i=1}^{1} G_i \cong G_1$이므로 [[nilpotent-group|멱영군]]의 (6)에서 나온다. $n \ge 1$에서 성립한다고 하자. 여러 군의 직곱의 (3)에 의해 $\prod_{i=1}^{n+1} G_i \cong \left(\prod_{i=1}^{n} G_i\right) \times G_{n+1}$이므로, 멱영군의 (6)과 (2)의 (ii)와 귀납 가정에서 $n + 1$의 경우가 나온다.

**(4)** *(i).* $x \in N$, $g \in G$이면 $gxg^{-1} = x \in N$이므로 $N$은 정규부분군이다. $\pi : G \to G/N$을 표준 준동형이라 하면 하강 중심열의 (5)와 판정에 의해 $\pi(\operatorname{Lc}_c(G)) = \operatorname{Lc}_c(G/N) = \{N\}$이다. 따라서 $\operatorname{Lc}_c(G) \subseteq N \subseteq Z(G)$이다. $Z(G)$의 원소와 $G$의 원소의 교환자는 $e$이므로 $\operatorname{Lc}_{c+1}(G) = \langle \operatorname{Comm}(\operatorname{Lc}_c(G), G) \rangle = \{e\}$이고, 판정에 의해 결론이 나온다.

*(ii).* [[upper-central-series|상승 중심열]]의 (2)에 의해 $Z(G) = \operatorname{Zu}_1(G)$이므로, 그 항목의 (4)를 $k = 1$에 쓰면 $0$ 이상인 모든 $j$에서 $\operatorname{Zu}_j(G/Z(G)) = \operatorname{Zu}_{j+1}(G)/Z(G)$이다. 따라서 $\operatorname{Zu}_j(G/Z(G)) = G/Z(G)$인 것은 정확히 $\operatorname{Zu}_{j+1}(G) = G$일 때이다. $j \ge 0$에서 이것이 성립하는 가장 작은 $j$가 $c$이므로, $m \ge 1$에서 $\operatorname{Zu}_m(G) = G$인 가장 작은 $m$은 $c + 1$이다. $G \ne \{e\}$이므로 $\operatorname{Zu}_0(G) \ne G$이고, $G$의 단계는 $c + 1$이다.

**(5)** *첫 문장.* $|G| = p^n$이라 하고 $n$에 대한 강한 귀납을 한다. $n = 0$이면 $G = \{e\}$는 멱영군이다. $n \ge 1$이고 원소가 $p^m$개($m < n$)인 군은 모두 멱영군이라 하자. [[center-of-p-group|p-군의 중심]]의 (1)에 의해 $|Z(G)| = p^k$이고 $1 \le k \le n$인 정수 $k$가 있다. [[p-group|p-군]]의 (6)에 의해 $|G/Z(G)| = p^{n-k}$이고 $n - k < n$이므로 $G/Z(G)$는 멱영군이다. (4)의 (i)에 의해 $G$는 멱영군이다.

*둘째 문장.* $c$가 $G$의 단계이고 $n \ge 2$라 하자. $c \le 1$이면 $c \le n - 1$이다. $c \ge 2$라 하고 $\operatorname{Zu}_i(G)$를 $\operatorname{Zu}_i$로 쓴다. 상승 중심열의 (1)과 p-군의 (4)에 의해 $|\operatorname{Zu}_i| = p^{a_i}$인 정수 $a_i \ge 0$이 있다. $0 \le i \le c - 1$이면 $\operatorname{Zu}_i \ne \operatorname{Zu}_{i+1}$이다. 같다면 상승 중심열의 (3)에 의해 $\operatorname{Zu}_i = \operatorname{Zu}_c = G$가 되어 $c$가 가장 작다는 것에 어긋나기 때문이다. $\operatorname{Zu}_i \subseteq \operatorname{Zu}_{i+1}$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $p^{a_i} < p^{a_{i+1}}$이고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $a_i < a_{i+1}$이다($a_i \ge a_{i+1}$이면 $p^{a_i} \ge p^{a_{i+1}}$이다). 따라서 귀납으로 $a_{c-1} \ge c - 1$이다.

$Q = G/\operatorname{Zu}_{c-2}$라 하자. 상승 중심열의 (2)에 의해 $Z(Q) = \operatorname{Zu}_{c-1}/\operatorname{Zu}_{c-2}$이다. $\operatorname{Zu}_{c-1} \ne G$이므로 $Z(Q) \ne Q$이고 $Q$는 아벨군이 아니다. [[third-isomorphism-theorem|제3 동형 정리]]의 (2)에 의해 $Q/Z(Q) \cong G/\operatorname{Zu}_{c-1}$이므로 $[Q : Z(Q)] = |G/\operatorname{Zu}_{c-1}| = p^{n - a_{c-1}}$이다(p-군의 (6)). [[cyclic-quotient-by-center|중심에 대한 몫군이 순환군이면 아벨군이다]]의 (2)에 의해 이 수는 $1$도 소수도 아니므로 $n - a_{c-1} \ge 2$이다. 따라서 $c - 1 \le a_{c-1} \le n - 2$, 곧 $c \le n - 1$이다.
:::

## 예시와 반례

:::counterexample[$S_3$과 정규부분군 $A_3$]
$A_3$은 원소가 $3$개인 순환군이고 $S_3/A_3$은 원소가 $2$개인 군입니다([[alternating-group|교대군]]의 (2), (4)). 둘 다 아벨군이므로 멱영군입니다. 그러나 [[center-of-symmetric-group|대칭군의 중심]]의 (1)에 의해 $S_3$의 중심은 항등치환뿐이므로 $S_3$은 멱영군이 아닙니다. (4)의 (i)에서 $N \subseteq Z(G)$라는 가정은 뺄 수 없습니다.
:::

:::example[$D_4 \times \mathbb{Z}_2$의 두 중심열]
$G = D_4 \times \mathbb{Z}_2$는 원소가 $16$개입니다. [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (4)에 의해 $Z(D_4) = \{e, r^2\}$이고, (1)에서 $D_4$의 교환자는 $e$와 $r^2$뿐이므로 $D_4$는 단계가 $2$입니다. $\mathbb{Z}_2$는 아벨군이므로 단계가 $1$이고, (2)에 의해 $G$의 단계는 $2$입니다.

(2)의 (i)에 의해 상승 중심열은 $\{e\} \times \{[0]\}$, $\{e, r^2\} \times \mathbb{Z}_2$, $G$이고 원소의 개수는 $1, 4, 16$입니다. $G$의 교환자는 $(e, [0])$과 $(r^2, [0])$뿐이므로 하강 중심열은 $G$, $\{e, r^2\} \times \{[0]\}$, $\{(e, [0])\}$이고 원소의 개수는 $16, 2, 1$입니다. 두 열은 같은 걸음 수에 끝나지만 가운데 항이 서로 다릅니다.
:::

## 확인 질문

:::check[$G$의 모든 진부분군이 멱영군이면 $G$도 멱영군인가?]
아닙니다. $S_3$의 진부분군은 [[lagrange-theorem|라그랑주 정리]]에 의해 원소가 $1$, $2$, $3$개이므로 원소가 하나이거나 소수 개이고, 모두 아벨군입니다. 그러나 $S_3$은 멱영군이 아닙니다.
:::

:::check[원소가 $p^3$개인 아벨군이 아닌 군의 멱영 단계는 얼마인가?]
$2$입니다. (5)에 의해 멱영 단계는 $3 - 1 = 2$ 이하이고, 아벨군이 아니므로 [[nilpotent-group|멱영군]]의 (3)에 의해 $1$ 이하가 아닙니다.
:::
