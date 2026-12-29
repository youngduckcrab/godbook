---
title: 멱영군의 정규화 부분군과 극대 부분군
title_en: Normalizers and Maximal Subgroups in Nilpotent Groups
aliases: [정규화 부분군 조건, 멱영군의 극대 부분군, normalizer condition, normalizers grow, maximal subgroups of nilpotent groups]
kind: theorem
field: group-theory
msc: ["20F18", "20D15", "20E28"]
level: undergrad
summary: 멱영군의 진부분군은 자기 정규화 부분군보다 언제나 작다. 따라서 멱영군의 극대 부분군은 정규부분군이고 지표가 소수이며 교환자 부분군을 품는다. 멱영군의 자명하지 않은 정규부분군은 중심과 자명하지 않게 만난다. 유한 멱영군에서는 교환자 부분군을 곱해 전체가 되는 부분군은 전체뿐이다.
requires: [prime-number, well-ordering-principle, prime-factorization-exists, prime-power-divisors, group, subgroup, subgroup-examples, normal-subgroup, lagrange-theorem, commutator-subgroup, product-of-subsets-of-a-group, centralizer-and-normalizer, cauchy-theorem, p-group, simple-group, order-divides-group-order, symmetric-group, dihedral-group, subgroups-of-dihedral-group, upper-central-series, nilpotent-group, subgroups-and-quotients-of-nilpotent-groups, maximal-subgroup]
proof: full
sources:
  - ref: mathlib4-group-theory
    loc: "GroupTheory/Nilpotent.lean:873–886(inf_center_ne_bot_of_normal), 975–985(단순한 멱영군), 994–1011(normalizerCondition_of_isNilpotent), 1034–1041(isCoatom_iff_index_prime), 1049–1057(isCoatom_iff_index_eq_prime)"
    checked: original
    note: "출처는 (1)을 중심으로 나눈 몫군에 대한 귀납으로 보이고, 이 항목은 H 에 드는 가장 큰 Zu_k(G) 를 잡아 직접 보인다. (3)의 첫 문장은 출처가 하강 중심열로, 이 항목이 상승 중심열로 보인다. 1034–1041줄은 멱영군에서 극대 부분군이 정확히 지표가 소수인 부분군이라는 것, 1049–1057줄은 멱영인 p-군에서 지표가 p 인 부분군이라는 것이다. 975–985줄은 단순군인 멱영군이 가환이고 순환군이라는 것으로, 확인 질문 '멱영군인 단순군은 어떤 군인가?'와 겹친다."
  - ref: mathcomp-solvable
    loc: "p_maximal_normal, p_maximal_index, p_index_maximal, maximal.v:125–155"
    checked: original
    note: "출처는 유한 p-군에서 극대 부분군이 정규이고 지표가 p 라는 것과, 지표가 소수인 부분군이 극대라는 것을 보인다. (5)에 해당한다."
  - ref: macdonald-modern-algebra
    loc: "부록 Qualifying Exams, May 2022, Section I: Group Theory, Problem 1, main.ptx:23997–24036"
    checked: original
    note: "출처는 유한 p-군의 {e} 가 아닌 정규부분군이 중심과 {e} 보다 크게 만난다는 것을 문제로 둔다. (3)의 첫 문장의 p-군의 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[nilpotent-group|멱영군]]이고 $e$가 그 항등원이라 하자. $G$는 무한군이어도 된다. 정규화 부분군 $N_G(H)$는 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]], 극대 부분군은 [[maximal-subgroup|극대 부분군]], 교환자 부분군 $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]], 중심 $Z(G)$는 [[subgroup-examples|부분군의 예]]의 (5), 부분집합의 곱 $HK$는 [[product-of-subsets-of-a-group|부분집합의 곱]], 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이다.

1. (정규화 부분군) $H$가 $H \ne G$인 $G$의 [[subgroup|부분군]]이면 $N_G(H) \ne H$이다. 곧 $x \notin H$이고 $xHx^{-1} = H$인 $x \in G$가 있다.
2. (극대 부분군) $M$이 $G$의 극대 부분군이면 $M$은 $G$의 [[normal-subgroup|정규부분군]]이고, $M$의 지표는 유한하고 [[prime-number|소수]]이며, $\langle \operatorname{Comm}(G) \rangle \subseteq M$이다.
3. (정규부분군과 중심) $N$이 $N \ne \{e\}$인 $G$의 정규부분군이면 $N \cap Z(G) \ne \{e\}$이다. $G$가 유한군이면, $A \subseteq N \cap Z(G)$이고 $|A|$가 소수인 $G$의 정규부분군 $A$가 있다.
4. (교환자 부분군과의 곱) $G$가 유한군이고 $H$가 $G$의 부분군이며 $H\langle \operatorname{Comm}(G) \rangle = G$이면 $H = G$이다.
5. ($p$-군의 극대 부분군) $p$가 소수이고 $G$가 [[p-group|p-군]]이라 하자. $G$의 부분군 $M$이 $G$의 극대 부분군인 것은 정확히 $[G : M] = p$일 때이다.
:::

:::english
Let $G$ be a nilpotent group with identity $e$; $G$ may be infinite. The normalizer $N_G(H)$, maximal subgroups, the commutator subgroup $\langle \operatorname{Comm}(G) \rangle$, the center $Z(G)$, the product $HK$ of subsets and the index are those of the corresponding entries.

1. (Normalizers) If $H$ is a subgroup of $G$ with $H \ne G$, then $N_G(H) \ne H$. That is, there is an $x \in G$ with $x \notin H$ and $xHx^{-1} = H$.
2. (Maximal subgroups) If $M$ is a maximal subgroup of $G$, then $M$ is a normal subgroup of $G$, the index of $M$ is finite and prime, and $\langle \operatorname{Comm}(G) \rangle \subseteq M$.
3. (Normal subgroups and the center) If $N$ is a normal subgroup of $G$ with $N \ne \{e\}$, then $N \cap Z(G) \ne \{e\}$. If $G$ is finite, there is a normal subgroup $A$ of $G$ with $A \subseteq N \cap Z(G)$ and $|A|$ prime.
4. (Product with the commutator subgroup) If $G$ is finite, $H$ is a subgroup of $G$ and $H\langle \operatorname{Comm}(G) \rangle = G$, then $H = G$.
5. (Maximal subgroups of $p$-groups) Let $p$ be a prime and let $G$ be a $p$-group. A subgroup $M$ of $G$ is a maximal subgroup of $G$ if and only if $[G : M] = p$.
:::

## 직관

아벨군에서는 모든 부분군이 정규이므로 $N_G(H) = G$입니다. 멱영군에서는 거기까지는 아니지만, 정규화 부분군이 적어도 한 걸음은 커집니다. 상승 중심열이 $\{e\}$에서 $G$까지 가는 도중에 $H$를 벗어나는 순간이 있는데, 막 벗어난 원소 $x$와 $H$의 원소의 교환자는 바로 앞의 항, 곧 아직 $H$ 안에 있는 항에 듭니다. 그래서 $x$는 $H$를 $H$로 옮깁니다.

극대 부분군의 위에는 $G$밖에 없으므로, 한 걸음 커지면 곧 $G$입니다. 그래서 극대 부분군은 정규입니다((2)). (4)는 이것을 유한군에서 쓴 것입니다. $H$가 $G$보다 작으면 어떤 극대 부분군에 들고, 교환자 부분군도 그 안에 있으므로 둘을 곱해도 $G$가 되지 못합니다. 유한 멱영군의 원소들이 $G$를 생성하는지는 아벨군 $G/\langle \operatorname{Comm}(G) \rangle$에서만 확인하면 된다는 뜻입니다.

## 증명

:::idea
(1)은 $\operatorname{Zu}_k(G) \subseteq H$인 가장 큰 $k$를 잡는다. (3)은 $N$과 $\{e\}$보다 크게 만나는 $\operatorname{Zu}_k(G)$ 가운데 $k$가 가장 작은 것을 잡는다.
:::

:::hint
$x \in \operatorname{Zu}_{k+1}(G)$, $h \in H$이면 $xhx^{-1} = (xhx^{-1}h^{-1})h$입니다.
:::

:::proof
$\operatorname{Zu}_k(G)$를 $\operatorname{Zu}_k$로 쓰고, $c$를 $\operatorname{Zu}_c = G$인 $0$ 이상의 정수라 하자.

**(1)** $\operatorname{Zu}_m \subseteq H$가 아닌 $0$ 이상의 정수 $m$이 있다($m = c$). 그런 $m$ 가운데 가장 작은 것을 잡으면([[well-ordering-principle|정렬 원리]]의 (3)) $\operatorname{Zu}_0 = \{e\} \subseteq H$이므로 $m \ge 1$이다. $k = m - 1$로 두면 $\operatorname{Zu}_k \subseteq H$이고, $x \in \operatorname{Zu}_{k+1}$이며 $x \notin H$인 $x$가 있다. $h \in H$이면 $xhx^{-1}h^{-1} \in \operatorname{Zu}_k \subseteq H$이므로 $xhx^{-1} = (xhx^{-1}h^{-1})h \in H$이다. $\operatorname{Zu}_{k+1}$은 부분군이므로 $x^{-1}$도 같은 조건을 만족하고 $x^{-1}hx \in H$이다. 따라서 $xHx^{-1} \subseteq H$이고 $H = x(x^{-1}Hx)x^{-1} \subseteq xHx^{-1}$이므로 $xHx^{-1} = H$, 곧 $x \in N_G(H)$이다.

**(2)** (1)에 의해 $N_G(M) \ne M$이므로 [[maximal-subgroup|극대 부분군]]의 (4)에 의해 $M$은 정규부분군이고, 그 항목의 (3)에 의해 $M$의 지표는 유한하고 소수이다. $G/M$은 원소가 소수 개인 군이므로 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 순환군이고 아벨군이다. [[commutator-subgroup|교환자 부분군]]의 (3)에 의해 $\langle \operatorname{Comm}(G) \rangle \subseteq M$이다.

**(3)** $N \cap \operatorname{Zu}_c = N \ne \{e\}$이므로 $N \cap \operatorname{Zu}_k \ne \{e\}$인 가장 작은 $k \ge 0$이 있고, $\operatorname{Zu}_0 = \{e\}$이므로 $k \ge 1$이다. $x \in N \cap \operatorname{Zu}_k$이고 $x \ne e$라 하자. $y \in G$이면 $xyx^{-1}y^{-1} \in \operatorname{Zu}_{k-1}$이고, $N$은 정규부분군이므로 $xyx^{-1}y^{-1} = x(yx^{-1}y^{-1}) \in N$이다. $k$가 가장 작으므로 $N \cap \operatorname{Zu}_{k-1} = \{e\}$이고 $xyx^{-1}y^{-1} = e$, 곧 $xy = yx$이다. 따라서 $x \in N \cap Z(G)$이다.

$G$가 유한군이면 $B = N \cap Z(G)$는 원소가 둘 이상인 유한군이므로 [[prime-factorization-exists|소인수분해의 존재]]에 의해 $|B|$를 나누는 소수 $p$가 있고, [[cauchy-theorem|코시 정리]]의 (1)에 의해 원소가 $p$개인 $B$의 부분군 $A$가 있다. $A \subseteq Z(G)$이므로 [[subgroups-and-quotients-of-nilpotent-groups|멱영군의 부분군, 몫군, 직곱]]의 (4)의 (i)에 의해 $A$는 $G$의 정규부분군이다.

**(4)** $H \ne G$라 하자. 극대 부분군의 (1)에 의해 $H \subseteq M$인 극대 부분군 $M$이 있고, (2)에 의해 $\langle \operatorname{Comm}(G) \rangle \subseteq M$이다. 따라서 $H\langle \operatorname{Comm}(G) \rangle \subseteq MM = M \ne G$가 되어 가정에 어긋난다.

**(5)** $p$-군은 유한군이다. $[G : M] = p$이면 극대 부분군의 (2)에 의해 $M$은 극대 부분군이다. 거꾸로 $M$이 극대 부분군이면 (2)에 의해 $[G : M]$은 소수이다. p-군의 (4)에 의해 $[G : M] = p^j$인 $0$ 이상인 정수 $j$가 있고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (6)에 의해 $j = 1$이다.
:::

## 예시와 반례

:::example[$D_4$에서 커지는 정규화 부분군]
[[nilpotent-group|멱영군]] $D_4$에서 $H = \{e, s\}$로 둡니다. [[dihedral-group|이면체군]]의 (3)과 (4)에 의해 $r^k s (r^k)^{-1} = r^{2k}s$이므로 $r^k \in N_{D_4}(H)$인 것은 정확히 $2k$가 $4$의 배수일 때, 곧 $k$가 짝수일 때입니다. $s \in H \subseteq N_{D_4}(H)$이므로 $N_{D_4}(H) = \{e, r^2, s, r^2s\}$입니다. 이 부분군은 지표가 $2$라서 정규이고, 그 정규화 부분군은 $D_4$입니다. 두 걸음 만에 $D_4$에 이릅니다.

(5)에 의해 $D_4$의 극대 부분군은 지표가 $2$인 것, 곧 원소가 $4$개인 부분군이고, [[subgroups-of-dihedral-group|이면체군의 부분군]]의 (6)에 의해 $\langle r \rangle$, $\{e, r^2, s, r^2s\}$, $\{e, r^2, rs, r^3s\}$의 셋입니다. 모두 $\langle \operatorname{Comm}(D_4) \rangle = \{e, r^2\}$를 품습니다.
:::

:::counterexample[$S_3$의 부분군 $\{i, (1\ 2)\}$]
$H = \{i, (1\ 2)\}$는 지표가 $3$이므로 [[maximal-subgroup|극대 부분군]]의 (2)에 의해 $S_3$의 극대 부분군입니다. $(1\ 3)(1\ 2)(1\ 3) = (2\ 3) \notin H$이므로 $H$는 정규부분군이 아니고, 극대 부분군의 (4)에 의해 $N_{S_3}(H) = H$입니다. $S_3$은 가해군이지만 멱영군이 아니어서 (1)과 (2)의 결론이 모두 깨집니다. 또 $\langle \operatorname{Comm}(S_3) \rangle = A_3$이고 $HA_3 = S_3$인데 $H \ne S_3$이므로 (4)의 결론도 깨집니다.
:::

## 확인 질문

:::check[멱영군인 단순군은 어떤 군인가?]
원소가 소수 개인 군입니다. $G$가 [[simple-group|단순군]]이고 멱영군이면 $G \ne \{e\}$이므로 (3)을 $N = G$에 써서 $Z(G) \ne \{e\}$를 얻습니다. 중심은 정규부분군이므로 $Z(G) = G$이고 $G$는 아벨군입니다. 단순군의 (3)에 의해 $G$는 유한군이고 $|G|$는 소수입니다.
:::

:::check[멱영군에 지표가 $4$인 극대 부분군이 있을 수 있는가?]
없습니다. (2)에 의해 극대 부분군의 지표는 소수인데 $4$는 소수가 아닙니다. [[maximal-subgroup|극대 부분군]]의 (4)와 (3)이 보여 주듯이, 지표가 소수가 아닌 극대 부분군은 정규가 아니고 자기 자신이 정규화 부분군입니다.
:::
