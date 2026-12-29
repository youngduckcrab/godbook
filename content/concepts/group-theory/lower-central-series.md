---
title: 하강 중심열
title_en: Lower Central Series
aliases: [아래 중심열, 내림 중심열, lower central series, descending central series, commutator of two subgroups, "Comm(A, B)", Lc_k(G)]
kind: definition
field: group-theory
msc: ["20F14", "20F12"]
level: undergrad
summary: 두 부분집합의 원소 사이의 교환자를 모은 집합을 정의하고, 군 전체에서 시작하여 앞의 항과 군 전체의 교환자가 생성하는 부분군을 다음 항으로 삼는 하강 중심열을 정의한다. 모든 항은 특성부분군이고, 유도열의 항을 포함하며, 이웃한 두 항의 몫은 몫군의 중심에 든다. 전사 준동형은 항을 항으로 옮긴다.
requires: [power-set, recursion-theorem, mathematical-induction, group, subgroup, normal-subgroup, quotient-group, canonical-homomorphism, subgroup-examples, group-homomorphism, homomorphism-kernel-and-image, subgroup-generated-by-a-subset, subgroups-of-a-quotient-group, commutator, commutator-subgroup, derived-series, automorphism-group-of-a-group, characteristic-subgroup, dihedral-group, center-and-conjugacy-classes-of-dihedral-group, symmetric-group, alternating-group, conjugate-of-a-cycle, products-of-three-cycles]
proof: full
sources:
  - ref: mathlib4-group-theory
    loc: "GroupTheory/Nilpotent.lean:21–23(⁅H, K⁆ 의 뜻), 516–525(하강 중심열과 상승 중심열이 같은 번호에서 끝난다는 것), 963–970(유도열과의 포함)"
    checked: original
    note: "출처 파일은 두 부분군 H, K 의 교환자 hkh⁻¹k⁻¹ 들이 생성하는 부분군을 ⁅H, K⁆ 로 쓴다. 하강 중심열의 정의는 이 파일이 불러오는 다른 파일(Mathlib.GroupTheory.Nilpotent.LowerCentralSeries, 9줄)에 있고 이 파일은 그것을 가져다 쓴다. 969–970줄의 가해군 증명은 유도열의 n 번째 항이 하강 중심열의 n 번째 항에 든다는 것을 쓰며, 이것이 (3)이다."
  - ref: judson-abstract-algebra
    loc: "15.2절 Examples and Applications, Theorem 15.13 (p.185); 15.4절 Exercises, 연습문제 26 (p.188)"
    checked: original
    note: "출처는 교환자들의 유한 곱 전체인 G′ 이 정규부분군이고 G/G′ 이 아벨군이라는 것을 다룬다. 이것이 하강 중심열의 1번째 항이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 교환자 $aba^{-1}b^{-1}$은 [[commutator|교환자]], 생성한 부분군 $\langle S \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]], $\operatorname{Comm}(A)$는 [[commutator-subgroup|교환자 부분군]], 유도열의 항 $G^{(k)}$는 [[derived-series|유도열]]의 것이다. 중심 $Z(G)$는 [[subgroup-examples|부분군의 예]]의 (5)의 것이고, $\mathscr{P}(G)$는 [[power-set|멱집합]]이다.

**두 부분집합의 교환자.** $A, B \subseteq G$에 대하여
$$\begin{aligned} &\operatorname{Comm}(A, B) \\ &\quad = \{aba^{-1}b^{-1} : a \in A,\ b \in B\} \end{aligned}$$
로 쓴다. $\operatorname{Comm}(A, A) = \operatorname{Comm}(A)$이다.

**하강 중심열.** [[recursion-theorem|재귀 정리]]에 의해, $v(1) = \langle \operatorname{Comm}(G, G) \rangle$이고 모든 자연수 $n$에서 $v(n + 1) = \langle \operatorname{Comm}(v(n), G) \rangle$인 함수 $v : \mathbb{N} \to \mathscr{P}(G)$가 정확히 하나 있다. $\operatorname{Lc}_0(G) = G$로 두고, 자연수 $k$에서 $\operatorname{Lc}_k(G) = v(k)$로 둔다. 그러면 $0$ 이상인 모든 정수 $k$에서
$$\operatorname{Lc}_{k+1}(G) = \langle \operatorname{Comm}(\operatorname{Lc}_k(G), G) \rangle$$
이다. $0$ 이상인 정수 $k$마다 $\operatorname{Lc}_k(G)$를 대응시킨 것을 $G$의 **하강 중심열**(lower central series)이라 한다.

다음이 성립한다. 아래에서 $k$는 $0$ 이상인 아무 정수이다.

1. (두 정규부분군의 교환자) $A$와 $B$가 $G$의 [[normal-subgroup|정규부분군]]이면 $\langle \operatorname{Comm}(A, B) \rangle$는 $G$의 정규부분군이고 $\langle \operatorname{Comm}(A, B) \rangle \subseteq A \cap B$이다. 또 $A, B \subseteq G$이면 $\langle \operatorname{Comm}(A, B) \rangle = \langle \operatorname{Comm}(B, A) \rangle$이다.
2. (특성부분군) $\operatorname{Lc}_k(G)$는 $G$의 [[characteristic-subgroup|특성부분군]]이고, 따라서 $G$의 정규부분군이다. 또 $\operatorname{Lc}_{k+1}(G) \subseteq \operatorname{Lc}_k(G)$이다. $\operatorname{Lc}_{k+1}(G) = \operatorname{Lc}_k(G)$이면 $k$ 이상인 모든 정수 $m$에서 $\operatorname{Lc}_m(G) = \operatorname{Lc}_k(G)$이다.
3. (유도열과의 관계) $\operatorname{Lc}_1(G) = \langle \operatorname{Comm}(G) \rangle$이고 $G^{(k)} \subseteq \operatorname{Lc}_k(G)$이다.
4. (몫군의 중심) $H \subseteq G$이고 $N$이 $G$의 정규부분군이면, $\langle \operatorname{Comm}(H, G) \rangle \subseteq N$인 것은 정확히 모든 $h \in H$에서 $hN \in Z(G/N)$일 때이다. 특히 $\operatorname{Lc}_k(G)/\operatorname{Lc}_{k+1}(G) \subseteq Z(G/\operatorname{Lc}_{k+1}(G))$이다.
5. (준동형과 부분군) $G'$이 군이고 $\varphi : G \to G'$이 [[group-homomorphism|군 준동형]]이면 $\varphi(\operatorname{Lc}_k(G)) = \operatorname{Lc}_k(\varphi(G))$이다. 따라서 $\varphi$가 전사이면 $\varphi(\operatorname{Lc}_k(G)) = \operatorname{Lc}_k(G')$이다. $K$가 $G$의 부분군이면 $\operatorname{Lc}_k(K) \subseteq \operatorname{Lc}_k(G)$이다.
:::

:::english
Let $G$ be a group with identity $e$. Commutators $aba^{-1}b^{-1}$, generated subgroups $\langle S \rangle$, $\operatorname{Comm}(A)$ and the terms $G^{(k)}$ of the derived series are those of the corresponding entries. The center $Z(G)$ is that of (5) of the examples of subgroups, and $\mathscr{P}(G)$ is the power set.

**Commutators of two subsets.** For $A, B \subseteq G$ write $\operatorname{Comm}(A, B) = \{aba^{-1}b^{-1} : a \in A,\ b \in B\}$. We have $\operatorname{Comm}(A, A) = \operatorname{Comm}(A)$.

**The lower central series.** By the recursion theorem there is exactly one function $v : \mathbb{N} \to \mathscr{P}(G)$ with $v(1) = \langle \operatorname{Comm}(G, G) \rangle$ and $v(n+1) = \langle \operatorname{Comm}(v(n), G) \rangle$ for every positive integer $n$. Put $\operatorname{Lc}_0(G) = G$, and $\operatorname{Lc}_k(G) = v(k)$ for positive integers $k$. Then $\operatorname{Lc}_{k+1}(G) = \langle \operatorname{Comm}(\operatorname{Lc}_k(G), G) \rangle$ for every integer $k \ge 0$. The assignment of $\operatorname{Lc}_k(G)$ to each integer $k \ge 0$ is called the **lower central series** of $G$.

The following hold. Below, $k$ is any integer with $k \ge 0$.

1. (Commutators of two normal subgroups) If $A$ and $B$ are normal subgroups of $G$, then $\langle \operatorname{Comm}(A, B) \rangle$ is a normal subgroup of $G$ and $\langle \operatorname{Comm}(A, B) \rangle \subseteq A \cap B$. Also, if $A, B \subseteq G$, then $\langle \operatorname{Comm}(A, B) \rangle = \langle \operatorname{Comm}(B, A) \rangle$.
2. (Characteristic subgroups) $\operatorname{Lc}_k(G)$ is a characteristic subgroup of $G$, hence a normal subgroup of $G$. Moreover $\operatorname{Lc}_{k+1}(G) \subseteq \operatorname{Lc}_k(G)$. If $\operatorname{Lc}_{k+1}(G) = \operatorname{Lc}_k(G)$, then $\operatorname{Lc}_m(G) = \operatorname{Lc}_k(G)$ for every integer $m \ge k$.
3. (Relation to the derived series) $\operatorname{Lc}_1(G) = \langle \operatorname{Comm}(G) \rangle$ and $G^{(k)} \subseteq \operatorname{Lc}_k(G)$.
4. (Center of the quotient) If $H \subseteq G$ and $N$ is a normal subgroup of $G$, then $\langle \operatorname{Comm}(H, G) \rangle \subseteq N$ if and only if $hN \in Z(G/N)$ for every $h \in H$. In particular $\operatorname{Lc}_k(G)/\operatorname{Lc}_{k+1}(G) \subseteq Z(G/\operatorname{Lc}_{k+1}(G))$.
5. (Homomorphisms and subgroups) If $G'$ is a group and $\varphi : G \to G'$ is a homomorphism, then $\varphi(\operatorname{Lc}_k(G)) = \operatorname{Lc}_k(\varphi(G))$. Hence $\varphi(\operatorname{Lc}_k(G)) = \operatorname{Lc}_k(G')$ if $\varphi$ is surjective. If $K$ is a subgroup of $G$, then $\operatorname{Lc}_k(K) \subseteq \operatorname{Lc}_k(G)$.
:::

## 직관

[[derived-series|유도열]]은 교환자 부분군의 교환자 부분군을 차례로 만든 것입니다. 하강 중심열은 교환자의 한쪽을 언제나 $G$ 전체에서 뽑습니다. 한쪽을 더 넓은 곳에서 뽑으므로, 하강 중심열의 항은 번호가 같은 유도열의 항을 품습니다((3)).

왜 $G$ 전체에서 뽑을까요? 몫군 $G/N$에서 $hN$이 중심에 든다는 것은 $h$가 $G$의 모든 원소와 $N$만큼의 오차로 교환된다는 뜻입니다. 이것을 교환자로 적으면 $\operatorname{Comm}(H, G) \subseteq N$이 됩니다((4)). 곧 $\operatorname{Lc}_{k+1}(G)$는 $\operatorname{Lc}_k(G)$가 몫군의 중심에 들도록 만드는 가장 작은 정규부분군입니다. 상승 중심열이 아래에서 중심을 쌓아 올린다면, 하강 중심열은 위에서부터 중심인 층을 벗겨 냅니다.

번호는 $0$부터 셉니다. 하강 중심열의 번호를 $1$부터 세어 $G$ 자신을 첫째 항으로 부르는 글도 있으므로, 다른 글과 견줄 때는 첫 항의 번호를 먼저 확인해야 합니다. $\operatorname{Lc}$는 한 덩어리의 기호입니다.

## 증명

:::idea
교환자를 켤레로 옮기거나 준동형으로 옮기면 옮긴 원소들의 교환자가 된다. 생성한 부분군에서는 생성 집합만 확인하면 되므로, 모든 번호는 교환자 하나에 대한 등식에서 나온다.
:::

:::hint
(1)에서 $aba^{-1}b^{-1}$을 $a(ba^{-1}b^{-1})$로도, $(aba^{-1})b^{-1}$로도 묶어 보십시오.
:::

:::proof
$\operatorname{Lc}_k(G)$를 $\operatorname{Lc}_k$로 줄여 쓴다.

**(1)** $a \in A$, $b \in B$, $g \in G$이면 [[commutator-subgroup|교환자 부분군]]의 (2)에 의해 $g(aba^{-1}b^{-1})g^{-1}$은 $gag^{-1} \in A$와 $gbg^{-1} \in B$의 교환자이므로 $\operatorname{Comm}(A, B)$에 속한다. [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (9)에 의해 $\langle \operatorname{Comm}(A, B) \rangle$는 정규부분군이다. 또 $ba^{-1}b^{-1} \in A$이므로 $aba^{-1}b^{-1} = a(ba^{-1}b^{-1}) \in A$이고, $aba^{-1} \in B$이므로 $aba^{-1}b^{-1} = (aba^{-1})b^{-1} \in B$이다. 따라서 $\operatorname{Comm}(A, B) \subseteq A \cap B$이고, 그 항목의 (2)에 의해 생성한 부분군도 $A \cap B$에 든다.

$A$, $B$가 부분집합이면 $(aba^{-1}b^{-1})^{-1} = bab^{-1}a^{-1}$이므로, $\operatorname{Comm}(A, B)$의 원소는 $\operatorname{Comm}(B, A)$의 원소의 역원이고 그 역도 맞다. 따라서 각각이 다른 쪽이 생성하는 부분군에 들고, 같은 (2)에 의해 두 부분군은 같다.

**(2)** $k$에 대한 귀납으로 $\operatorname{Lc}_k$가 특성부분군임을 보인다. $\operatorname{Lc}_0 = G$는 [[characteristic-subgroup|특성부분군]]의 (4)의 (i)에 의해 그렇다. $\operatorname{Lc}_k$가 특성부분군이라 하고 $\varphi \in \operatorname{Aut}(G)$라 하자. $a \in \operatorname{Lc}_k$, $b \in G$이면 $\varphi(aba^{-1}b^{-1})$은 $\varphi(a) \in \operatorname{Lc}_k$와 $\varphi(b)$의 교환자이므로 $\varphi(\operatorname{Comm}(\operatorname{Lc}_k, G)) \subseteq \operatorname{Comm}(\operatorname{Lc}_k, G)$이다. 특성부분군의 (6)에 의해 $\operatorname{Lc}_{k+1}$은 특성부분군이다. 특성부분군은 정규부분군이므로(그 항목의 (2)) (1)을 $A = \operatorname{Lc}_k$, $B = G$에 써서 $\operatorname{Lc}_{k+1} \subseteq \operatorname{Lc}_k$를 얻는다.

$\operatorname{Lc}_{k+1} = \operatorname{Lc}_k$라 하고 $m \ge k$에 대한 귀납을 한다. $\operatorname{Lc}_m = \operatorname{Lc}_k$이면 $\operatorname{Lc}_{m+1} = \langle \operatorname{Comm}(\operatorname{Lc}_m, G) \rangle = \langle \operatorname{Comm}(\operatorname{Lc}_k, G) \rangle = \operatorname{Lc}_{k+1} = \operatorname{Lc}_k$이다.

**(3)** $\operatorname{Comm}(G, G) = \operatorname{Comm}(G)$이므로 첫 등식이 나온다. $G^{(0)} = G = \operatorname{Lc}_0$이다. $G^{(k)} \subseteq \operatorname{Lc}_k$라 하자. $G^{(k)} \subseteq G$이기도 하므로 $\operatorname{Comm}(G^{(k)}) \subseteq \operatorname{Comm}(\operatorname{Lc}_k, G)$이고, 부분집합으로 생성한 부분군의 (4)에 의해 $G^{(k+1)} = \langle \operatorname{Comm}(G^{(k)}) \rangle \subseteq \operatorname{Lc}_{k+1}$이다.

**(4)** 부분집합으로 생성한 부분군의 (2)에 의해 $\langle \operatorname{Comm}(H, G) \rangle \subseteq N$인 것은 정확히 모든 $h \in H$, $g \in G$에서 $hgh^{-1}g^{-1} \in N$일 때이다. [[commutator|교환자]]의 (5)에 의해 이것은 정확히 모든 $h \in H$, $g \in G$에서 $(hN)(gN) = (gN)(hN)$일 때이고, $G/N$의 모든 원소는 $gN$ 꼴이므로 정확히 모든 $h \in H$에서 $hN \in Z(G/N)$일 때이다. (2)에 의해 $\operatorname{Lc}_{k+1}$은 정규부분군이고 $\operatorname{Lc}_{k+1} \subseteq \operatorname{Lc}_k$이므로 $H = \operatorname{Lc}_k$, $N = \operatorname{Lc}_{k+1}$로 두면 마지막 문장이 나온다.

**(5)** $k$에 대한 귀납이다. $k = 0$이면 두 쪽 모두 $\varphi(G)$이다. $k$에서 성립한다고 하자. 교환자의 (4)에 의해 $A \subseteq G$이면 $\varphi(\operatorname{Comm}(A, G)) = \operatorname{Comm}(\varphi(A), \varphi(G))$이다. 부분집합으로 생성한 부분군의 (6)과 귀납 가정에 의해
$$\begin{aligned} &\varphi(\operatorname{Lc}_{k+1}(G)) \\ &\quad = \langle \varphi(\operatorname{Comm}(\operatorname{Lc}_k(G), G)) \rangle \\ &\quad = \langle \operatorname{Comm}(\operatorname{Lc}_k(\varphi(G)), \varphi(G)) \rangle \\ &\quad = \operatorname{Lc}_{k+1}(\varphi(G)) \end{aligned}$$
이다. $\operatorname{Lc}_k(\varphi(G))$는 군 $\varphi(G)$에서 만든 것이고, 그 항목의 (5)에 의해 생성한 부분군을 $\varphi(G)$에서 만들든 $G'$에서 만들든 같다.

$K$가 부분군이면 $\operatorname{Lc}_0(K) = K \subseteq G$이고, $\operatorname{Lc}_k(K) \subseteq \operatorname{Lc}_k(G)$이면 $\operatorname{Comm}(\operatorname{Lc}_k(K), K) \subseteq \operatorname{Comm}(\operatorname{Lc}_k(G), G)$이므로 그 항목의 (4)와 (5)에 의해 $\operatorname{Lc}_{k+1}(K) \subseteq \operatorname{Lc}_{k+1}(G)$이다.
:::

## 예시와 반례

:::example[$D_8$의 하강 중심열]
[[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (1)의 식에 역원을 곱하면, [[dihedral-group|이면체군]] $D_n$에서 두 원소의 교환자는 $e$, $r^{2l}$, $r^{-2k}$, $r^{2l-2k}$ 가운데 하나의 꼴이고, 특히 $r^l$과 반사의 교환자는 $r^{2l}$, $r^l$과 회전의 교환자는 $e$입니다. $r$과 $s$의 교환자가 $r^2$이므로 $\operatorname{Lc}_1(D_n) = \langle r^2 \rangle$입니다. $r^{2l}$ 꼴의 원소와 $D_n$의 원소의 교환자는 $e$이거나 $r^{4l}$이므로 $\operatorname{Lc}_2(D_n) = \langle r^4 \rangle$이고, 같은 까닭으로 $\operatorname{Lc}_3(D_n) = \langle r^8 \rangle$입니다.

$n = 8$이면 원소의 개수는 차례로 $16, 4, 2, 1$입니다.
:::

:::counterexample[$S_4$에서 갈라지는 두 열]
[[derived-series|유도열]]의 (7)에 의해 $S_4$의 유도열은 $S_4$, $A_4$, $V$, $\{i\}$로 내려가고 원소의 개수는 $24, 12, 4, 1$입니다. 하강 중심열도 $\operatorname{Lc}_1(S_4) = A_4$까지는 같습니다. 그런데 $c = (x\ y\ z)$가 길이 $3$인 순환치환이고 $t = (x\ y)$이면, [[conjugate-of-a-cycle|순환치환의 켤레]]에 의해 $tct^{-1} = (y\ x\ z) = c^{-1}$이고 따라서 $tc^{-1}t^{-1} = c$이므로
$$ctc^{-1}t^{-1} = c(tc^{-1}t^{-1}) = c^2 = c^{-1}$$
입니다. $c^{-1}$은 길이 $3$인 아무 순환치환이 될 수 있으므로 $\operatorname{Lc}_2(S_4)$는 길이 $3$인 순환치환을 모두 품고, [[products-of-three-cycles|길이 3인 순환치환의 곱]]의 (3)에 의해 $\operatorname{Lc}_2(S_4) = A_4$입니다. 하강 중심열은 $24, 12$에서 멈춥니다. $G^{(k)} \subseteq \operatorname{Lc}_k(G)$의 반대쪽 포함은 이 군에서 $k = 2$일 때 깨집니다.
:::

## 확인 질문

:::check[$G$가 아벨군이면 하강 중심열은 어떻게 되는가?]
$\operatorname{Lc}_0(G) = G$이고 $k \ge 1$이면 $\operatorname{Lc}_k(G) = \{e\}$입니다. 모든 교환자가 $e$이므로 $\operatorname{Lc}_1(G) = \langle \{e\} \rangle = \{e\}$이고, 그 뒤로는 (2)에 의해 더 작아질 수 없습니다. $G = \{e\}$이면 처음부터 $\{e\}$입니다.
:::

:::check[두 정규부분군 $A$, $B$에 대하여 $\langle \operatorname{Comm}(A, B) \rangle = A \cap B$는 언제나 성립하는가?]
아닙니다. (1)이 말하는 것은 포함뿐입니다. $G$가 $\{e\}$가 아닌 아벨군이고 $A = B = G$이면 왼쪽은 $\{e\}$이고 오른쪽은 $G$입니다. 같아지는 경우도 있습니다. $G = S_4$, $A = A_4$, $B = S_4$이면 위의 계산에서 두 쪽이 모두 $A_4$입니다.
:::
