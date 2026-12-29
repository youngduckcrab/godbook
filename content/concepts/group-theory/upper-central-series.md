---
title: 상승 중심열
title_en: Upper Central Series
aliases: [위 중심열, 오름 중심열, 이차 중심, upper central series, ascending central series, second center, Zu_k(G)]
kind: definition
field: group-theory
msc: ["20F14", "20F18"]
level: undergrad
summary: 자명한 부분군에서 시작하여, 앞의 항으로 나눈 몫군의 중심을 되돌린 것을 다음 항으로 삼는 부분군의 열을 상승 중심열이라 한다. 모든 항은 특성부분군이고, 이웃한 두 항이 한 번 같으면 그 뒤로는 바뀌지 않는다. 항으로 나눈 몫군의 상승 중심열은 원래 열의 뒷부분에서 나온다.
requires: [power-set, recursion-theorem, mathematical-induction, subset-of-finite-set, prime-number, well-ordering-principle, group, subgroup, subgroup-examples, normal-subgroup, quotient-group, canonical-homomorphism, group-homomorphism, group-isomorphism, subgroups-of-a-quotient-group, commutator, automorphism-group-of-a-group, characteristic-subgroup, dihedral-group, center-and-conjugacy-classes-of-dihedral-group, center-of-symmetric-group, symmetric-group]
proof: full
sources:
  - ref: mathlib4-group-theory
    loc: "GroupTheory/Nilpotent.lean:84–119(upperCentralSeriesStep 과 중심의 역상), 127–134, 178–204(정의, 특성부분군, 1번째 항), 214–221(동형사상), 300–305(단조), 570–578(전사 준동형), 672–690(중심으로 나눈 몫군), 809–828(멈춤)"
    checked: original
    note: "출처는 정규부분군 N 에 대하여 {x : 모든 y 에서 xyx⁻¹y⁻¹ ∈ N} 이 G/N 의 중심의 역상이라는 것을 보이고, 이것을 되풀이하여 upperCentralSeries 를 0 부터 정의한다. 특성부분군이라는 증명을 정의와 함께 만든다. (3)은 upperCentralSeries.eq_ge_of_eq_succ, (5)의 포함은 upperCentralSeries.map 과 같은 내용이다. 출처의 comap_upperCentralSeries_quotient_center 는 G/Z(G) 의 n 번째 항의 역상이 n + 1 번째 항이라는 것이고, (4)는 Z(G) 대신 k 번째 항으로 나눈 꼴이다. 출처는 역상으로 적고 이 항목은 집합으로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 중심 $Z(G)$는 [[subgroup-examples|부분군의 예]]의 (5)의 것이고, 교환자 $xyx^{-1}y^{-1}$은 [[commutator|교환자]], 몫군 $G/N$은 [[quotient-group|몫군]], 특성부분군은 [[characteristic-subgroup|특성부분군]]의 것이다. $G$의 정규부분군 $N$과 $N \subseteq H$인 부분군 $H$에 대하여 $H/N = \{hN : h \in H\}$는 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)의 것이고, $\mathscr{P}(G)$는 [[power-set|멱집합]]이다.

**상승 중심열.** $A \subseteq G$에 대하여
$$\begin{aligned} s(A) = \{x \in G :\ &\text{모든 } y \in G \text{에서} \\ &xyx^{-1}y^{-1} \in A\} \end{aligned}$$
로 두자. [[recursion-theorem|재귀 정리]]에 의해, $u(1) = s(\{e\})$이고 모든 자연수 $n$에서 $u(n + 1) = s(u(n))$인 함수 $u : \mathbb{N} \to \mathscr{P}(G)$가 정확히 하나 있다. $\operatorname{Zu}_0(G) = \{e\}$로 두고, 자연수 $k$에서 $\operatorname{Zu}_k(G) = u(k)$로 둔다. 그러면 $0$ 이상인 모든 정수 $k$에서
$$\begin{aligned} &\operatorname{Zu}_{k+1}(G) \\ &\quad = \{x \in G : \text{모든 } y \in G \text{에서} \\ &\qquad\quad xyx^{-1}y^{-1} \in \operatorname{Zu}_k(G)\} \end{aligned}$$
이다. $0$ 이상인 정수 $k$마다 $\operatorname{Zu}_k(G)$를 대응시킨 것을 $G$의 **상승 중심열**(upper central series)이라 한다.

$0$ 이상인 모든 정수 $k$에서 다음이 성립한다.

1. (특성부분군) $\operatorname{Zu}_k(G)$는 $G$의 특성부분군이고, 따라서 $G$의 [[normal-subgroup|정규부분군]]이다. 또 $\operatorname{Zu}_k(G) \subseteq \operatorname{Zu}_{k+1}(G)$이다. 따라서 $0 \le j \le k$인 모든 정수 $j$에서 $\operatorname{Zu}_j(G) \subseteq \operatorname{Zu}_k(G)$이다.
2. (몫군의 중심) $x \in G$에 대하여 $x \in \operatorname{Zu}_{k+1}(G)$인 것은 정확히 $x\operatorname{Zu}_k(G)$가 군 $G/\operatorname{Zu}_k(G)$의 중심에 속할 때이다. 따라서
   $$\begin{aligned} &\operatorname{Zu}_{k+1}(G)/\operatorname{Zu}_k(G) \\ &\quad = Z\bigl(G/\operatorname{Zu}_k(G)\bigr) \end{aligned}$$
   이다. 특히 $\operatorname{Zu}_1(G) = Z(G)$이다.
3. (멈춤) $\operatorname{Zu}_{k+1}(G) = \operatorname{Zu}_k(G)$이면 $k$ 이상인 모든 정수 $m$에서 $\operatorname{Zu}_m(G) = \operatorname{Zu}_k(G)$이다. 특히 $Z(G) = \{e\}$이면 모든 $m \ge 0$에서 $\operatorname{Zu}_m(G) = \{e\}$이다. $G$가 유한군이면 $\operatorname{Zu}_{k+1}(G) = \operatorname{Zu}_k(G)$인 $k$가 $0 \le k < |G|$에 있다.
4. (몫군의 상승 중심열) $0$ 이상인 모든 정수 $j$에서
   $$\begin{aligned} &\operatorname{Zu}_j\bigl(G/\operatorname{Zu}_k(G)\bigr) \\ &\quad = \operatorname{Zu}_{k+j}(G)/\operatorname{Zu}_k(G) \end{aligned}$$
   이다. 곧 $x \in G$에 대하여 $x\operatorname{Zu}_k(G) \in \operatorname{Zu}_j(G/\operatorname{Zu}_k(G))$인 것은 정확히 $x \in \operatorname{Zu}_{k+j}(G)$일 때이다.
5. (준동형) $G'$이 군이고 $\varphi : G \to G'$이 전사인 [[group-homomorphism|군 준동형]]이면 $\varphi(\operatorname{Zu}_k(G)) \subseteq \operatorname{Zu}_k(G')$이다. $\varphi$가 [[group-isomorphism|동형사상]]이면 $\varphi(\operatorname{Zu}_k(G)) = \operatorname{Zu}_k(G')$이다.
:::

:::english
Let $G$ be a group with identity $e$. The center $Z(G)$ is that of (5) of the examples of subgroups; commutators $xyx^{-1}y^{-1}$, quotient groups $G/N$ and characteristic subgroups are those of the corresponding entries. For a normal subgroup $N$ of $G$ and a subgroup $H$ with $N \subseteq H$, $H/N = \{hN : h \in H\}$ is that of (1) of the entry on subgroups of a quotient group, and $\mathscr{P}(G)$ is the power set.

**The upper central series.** For $A \subseteq G$ put $s(A) = \{x \in G : xyx^{-1}y^{-1} \in A \text{ for every } y \in G\}$. By the recursion theorem there is exactly one function $u : \mathbb{N} \to \mathscr{P}(G)$ with $u(1) = s(\{e\})$ and $u(n+1) = s(u(n))$ for every positive integer $n$. Put $\operatorname{Zu}_0(G) = \{e\}$, and $\operatorname{Zu}_k(G) = u(k)$ for positive integers $k$. Then for every integer $k \ge 0$, $\operatorname{Zu}_{k+1}(G) = \{x \in G : xyx^{-1}y^{-1} \in \operatorname{Zu}_k(G) \text{ for every } y \in G\}$. The assignment of $\operatorname{Zu}_k(G)$ to each integer $k \ge 0$ is called the **upper central series** of $G$.

The following hold for every integer $k \ge 0$.

1. (Characteristic subgroups) $\operatorname{Zu}_k(G)$ is a characteristic subgroup of $G$, hence a normal subgroup of $G$. Moreover $\operatorname{Zu}_k(G) \subseteq \operatorname{Zu}_{k+1}(G)$. Hence $\operatorname{Zu}_j(G) \subseteq \operatorname{Zu}_k(G)$ for every integer $j$ with $0 \le j \le k$.
2. (Center of the quotient) For $x \in G$, $x \in \operatorname{Zu}_{k+1}(G)$ if and only if $x\operatorname{Zu}_k(G)$ lies in the center of the group $G/\operatorname{Zu}_k(G)$. Hence $\operatorname{Zu}_{k+1}(G)/\operatorname{Zu}_k(G) = Z(G/\operatorname{Zu}_k(G))$. In particular $\operatorname{Zu}_1(G) = Z(G)$.
3. (Stopping) If $\operatorname{Zu}_{k+1}(G) = \operatorname{Zu}_k(G)$, then $\operatorname{Zu}_m(G) = \operatorname{Zu}_k(G)$ for every integer $m \ge k$. In particular, if $Z(G) = \{e\}$, then $\operatorname{Zu}_m(G) = \{e\}$ for every $m \ge 0$. If $G$ is finite, there is a $k$ with $0 \le k < |G|$ and $\operatorname{Zu}_{k+1}(G) = \operatorname{Zu}_k(G)$.
4. (Upper central series of a quotient) For every integer $j \ge 0$, $\operatorname{Zu}_j(G/\operatorname{Zu}_k(G)) = \operatorname{Zu}_{k+j}(G)/\operatorname{Zu}_k(G)$. That is, for $x \in G$, $x\operatorname{Zu}_k(G) \in \operatorname{Zu}_j(G/\operatorname{Zu}_k(G))$ if and only if $x \in \operatorname{Zu}_{k+j}(G)$.
5. (Homomorphisms) If $G'$ is a group and $\varphi : G \to G'$ is a surjective homomorphism, then $\varphi(\operatorname{Zu}_k(G)) \subseteq \operatorname{Zu}_k(G')$. If $\varphi$ is an isomorphism, then $\varphi(\operatorname{Zu}_k(G)) = \operatorname{Zu}_k(G')$.
:::

## 직관

중심 $Z(G)$는 모든 원소와 교환되는 원소를 모은 것입니다. 중심으로 나누고 나면 $G/Z(G)$에 새로운 중심이 생길 수 있습니다. 원래 군에서는 교환되지 않았지만 그 차이인 교환자가 $Z(G)$ 안에 머무는 원소들이 몫군에서 중심에 들기 때문입니다. 이런 원소를 모은 것이 $\operatorname{Zu}_2(G)$이고, 같은 일을 되풀이하면 상승 중심열이 됩니다.

그래서 이 열은 "얼마나 교환되는가"를 단계로 잽니다. $\operatorname{Zu}_0(G)$는 항등원뿐이고, $\operatorname{Zu}_1(G)$의 원소는 누구와도 교환되며, $\operatorname{Zu}_2(G)$의 원소는 $\operatorname{Zu}_1(G)$만큼의 오차를 두고 누구와도 교환됩니다. 아벨군이면 첫 단계에서 이미 $G$ 전체가 됩니다.

다음 항은 바로 앞의 항만으로 정해집니다. 그래서 한 번 제자리걸음을 하면 그 뒤로 움직이지 않습니다((3)). 유한군에서는 언젠가 반드시 멈추지만, 멈춘 자리가 $G$ 전체라는 보장은 없습니다.

이 사이트는 번호를 $0$부터 셉니다. $\operatorname{Zu}$는 한 덩어리의 기호입니다.

## 증명

:::idea
$N = \operatorname{Zu}_k(G)$가 정규부분군이면, $xyx^{-1}y^{-1} \in N$이라는 조건은 $xN$과 $yN$이 $G/N$에서 교환된다는 것과 같다. 따라서 $\operatorname{Zu}_{k+1}(G)$는 $G/N$의 중심을 $G$로 되돌린 부분군이다.
:::

:::hint
(4)는 $j$에 대한 귀납입니다. $xN$과 $yN$의 교환자는 $(xyx^{-1}y^{-1})N$입니다.
:::

:::proof
$\operatorname{Zu}_k(G)$를 $\operatorname{Zu}_k$로 줄여 쓴다. 정의의 등식은 $k = 0$이면 $u(1) = s(\{e\})$이고 $k \ge 1$이면 $u(k + 1) = s(u(k))$이다.

먼저 다음을 보인다. (가) $N$이 $G$의 정규부분군이면 $x \in s(N)$인 것은 정확히 $xN \in Z(G/N)$일 때이고, $s(N)$은 $N \subseteq s(N)$인 $G$의 부분군이며 $s(N)/N = Z(G/N)$이다. [[commutator|교환자]]의 (5)에 의해 $xyx^{-1}y^{-1} \in N$인 것은 정확히 $(xN)(yN) = (yN)(xN)$일 때이다. $G/N$의 모든 원소는 $yN$($y \in G$) 꼴이므로 첫 문장이 나온다. $Z(G/N)$은 $G/N$의 부분군이고 $s(N) = \{x \in G : xN \in Z(G/N)\}$이므로, 나머지는 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (2)이다.

**(1)** $k$에 대한 귀납으로 $\operatorname{Zu}_k$가 특성부분군임을 보인다. $\operatorname{Zu}_0 = \{e\}$는 [[characteristic-subgroup|특성부분군]]의 (4)의 (i)에 의해 그렇다. $N = \operatorname{Zu}_k$가 특성부분군이라 하자. 그 항목의 (2)에 의해 $N$은 정규부분군이므로, (가)에 의해 $\operatorname{Zu}_{k+1} = s(N)$은 $N$을 포함하는 부분군이다. $\varphi \in \operatorname{Aut}(G)$, $x \in s(N)$, $y \in G$라 하고 $y' = \varphi^{-1}(y)$로 두면
$$\begin{aligned} &\varphi(x)y\varphi(x)^{-1}y^{-1} \\ &\quad = \varphi(xy'x^{-1}y'^{-1}) \in \varphi(N) = N \end{aligned}$$
이다. $y$는 아무 원소이므로 $\varphi(x) \in s(N)$이다. 곧 $\varphi(s(N)) \subseteq s(N)$이고, 특성부분군의 (1)에 의해 $s(N)$은 특성부분군이다. 이 과정에서 $\operatorname{Zu}_k \subseteq \operatorname{Zu}_{k+1}$도 얻었고, 이 포함을 이어 붙이면 마지막 문장이 나온다.

**(2)** (1)에 의해 $\operatorname{Zu}_k$는 정규부분군이므로 (가)를 $N = \operatorname{Zu}_k$에 쓴다. $k = 0$이면 $xyx^{-1}y^{-1} = e$인 것은 교환자의 (2)에 의해 정확히 $xy = yx$일 때이므로 $\operatorname{Zu}_1 = Z(G)$이다.

**(3)** $m \ge k$에 대한 귀납으로 보인다. $m = k$이면 맞다. $\operatorname{Zu}_m = \operatorname{Zu}_k$이면 $\operatorname{Zu}_{m+1} = s(\operatorname{Zu}_m) = s(\operatorname{Zu}_k) = \operatorname{Zu}_{k+1} = \operatorname{Zu}_k$이다. $Z(G) = \{e\}$이면 $\operatorname{Zu}_1 = \operatorname{Zu}_0$이므로 $k = 0$으로 둔다.

$G$가 유한군이고 $0 \le k < |G|$인 모든 $k$에서 $\operatorname{Zu}_{k+1} \ne \operatorname{Zu}_k$라고 하자. (1)과 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $|\operatorname{Zu}_k| < |\operatorname{Zu}_{k+1}|$이고, $|\operatorname{Zu}_0| = 1$에서 귀납으로 $0 \le k \le |G|$인 모든 $k$에서 $|\operatorname{Zu}_k| \ge k + 1$이다. $k = |G|$에서 $|\operatorname{Zu}_k| \ge |G| + 1$이 되어 같은 항목의 (1)에 어긋난다.

**(4)** $N = \operatorname{Zu}_k$로 두고, $j$에 대한 귀납으로 "$xN \in \operatorname{Zu}_j(G/N)$인 것은 정확히 $x \in \operatorname{Zu}_{k+j}$일 때"임을 보인다. $j = 0$이면 $xN = N$인 것은 정확히 $x \in N$일 때이다. $j$에서 성립한다고 하자. $G/N$에서 $xN$과 $yN$의 교환자는 $(xyx^{-1}y^{-1})N$이므로, $xN \in \operatorname{Zu}_{j+1}(G/N)$인 것은 정확히 모든 $y \in G$에서 $(xyx^{-1}y^{-1})N \in \operatorname{Zu}_j(G/N)$일 때이고, 귀납 가정에 의해 정확히 모든 $y \in G$에서 $xyx^{-1}y^{-1} \in \operatorname{Zu}_{k+j}$일 때, 곧 $x \in \operatorname{Zu}_{k+j+1}$일 때이다. (1)에 의해 $N \subseteq \operatorname{Zu}_{k+j}$이고 $G/N$의 모든 원소는 $xN$ 꼴이므로 $\operatorname{Zu}_j(G/N) = \{xN : x \in \operatorname{Zu}_{k+j}\} = \operatorname{Zu}_{k+j}/N$이다.

**(5)** $\varphi$가 전사라 하고 $k$에 대한 귀납으로 보인다. $\varphi(\{e\})$는 $G'$의 항등원만으로 된 집합이다. $k$에서 성립한다고 하고 $x \in \operatorname{Zu}_{k+1}(G)$, $y' \in G'$이라 하자. $y' = \varphi(y)$인 $y \in G$가 있고, 교환자의 (4)에 의해 $\varphi(x)y'\varphi(x)^{-1}y'^{-1} = \varphi(xyx^{-1}y^{-1}) \in \varphi(\operatorname{Zu}_k(G)) \subseteq \operatorname{Zu}_k(G')$이다. 따라서 $\varphi(x) \in \operatorname{Zu}_{k+1}(G')$이다. $\varphi$가 동형사상이면 [[group-isomorphism|군의 동형]]의 (1)에 의해 $\varphi^{-1}$도 동형사상이므로, 방금 보인 것을 $\varphi^{-1}$에 쓰면 $\varphi^{-1}(\operatorname{Zu}_k(G')) \subseteq \operatorname{Zu}_k(G)$이고 양변에 $\varphi$를 적용하면 반대쪽 포함을 얻는다.
:::

## 예시와 반례

:::example[$D_8$의 상승 중심열]
[[dihedral-group|이면체군]] $D_8$은 원소가 $16$개입니다. [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (1)의 식에 역원을 곱하면 $D_n$의 교환자는 다음과 같습니다. 왼쪽은 앞에 적은 원소와 뒤에 적은 원소의 교환자입니다.
$$\begin{aligned} r^l,\ r^k &: \quad e, \\ r^l,\ r^k s &: \quad r^{2l}, \\ r^l s,\ r^k &: \quad r^{-2k}, \\ r^l s,\ r^k s &: \quad r^{2l-2k} \end{aligned}$$
$n = 8$이라 합시다. $\operatorname{Zu}_1(D_8)$에는 $2l$이 $8$의 배수인 $r^l$, 곧 $e$와 $r^4$가 듭니다. $\operatorname{Zu}_2(D_8)$에는 $r^{2l} \in \{e, r^4\}$인 $r^l$, 곧 $e, r^2, r^4, r^6$이 듭니다. 반사 $r^l s$는 $r$과의 교환자가 $r^{-2}$이므로 여기까지는 들지 못합니다. $r^2$의 거듭제곱이 모두 $\operatorname{Zu}_2(D_8)$에 있으므로 $\operatorname{Zu}_3(D_8) = D_8$입니다. 원소의 개수는 차례로 $1, 2, 4, 16$입니다.
:::

:::counterexample[$D_6$에서 멈추는 자리]
같은 식을 $n = 6$에 쓰면 $\operatorname{Zu}_1(D_6) = \{e, r^3\}$입니다. 다음 단계에서 $r^{2l} \in \{e, r^3\}$이 되려면 $2l$이 $6$의 배수이거나 $2l - 3$이 $6$의 배수여야 하는데, 뒤의 것은 홀수라서 될 수 없습니다. 반사는 $r$과의 교환자가 $r^{-2}$이므로 들지 못합니다. 따라서 $\operatorname{Zu}_2(D_6) = \operatorname{Zu}_1(D_6)$이고, (3)에 의해 상승 중심열은 원소가 $2$개인 부분군에서 멈춥니다. $D_6$ 전체에는 닿지 않습니다.
:::

:::counterexample[$S_3$의 상승 중심열]
[[center-of-symmetric-group|대칭군의 중심]]의 (1)에 의해 $S_3$의 중심은 항등치환뿐입니다. (3)에 의해 모든 $m$에서 $\operatorname{Zu}_m(S_3)$은 원소가 하나입니다. 첫걸음부터 움직이지 않는 경우입니다.
:::

## 확인 질문

:::check[군 $G/Z(G)$의 중심이 자명한 부분군이면 $G$의 상승 중심열은 어디에서 멈추는가?]
늦어도 $\operatorname{Zu}_1(G) = Z(G)$에서 멈춥니다. (2)에 의해 $\operatorname{Zu}_2(G)/\operatorname{Zu}_1(G)$는 $G/Z(G)$의 중심이므로 원소가 하나이고, 따라서 $\operatorname{Zu}_2(G) = \operatorname{Zu}_1(G)$입니다. $Z(G) = \{e\}$이면 이미 $\operatorname{Zu}_0(G)$에서 멈춰 있습니다.
:::

:::check[$D_{12}$의 상승 중심열은 $D_{12}$ 전체에 닿는가?]
닿지 않습니다. 예시의 교환자 식에서 $\operatorname{Zu}_1(D_{12}) = \{e, r^6\}$이고, $r^{2l} \in \{e, r^6\}$인 것은 $l$이 $3$의 배수일 때이므로 $\operatorname{Zu}_2(D_{12}) = \{e, r^3, r^6, r^9\}$입니다. 반사는 $r$과의 교환자가 $r^{-2}$이므로 들지 못합니다. 다음 단계에서 $r^{2l}$이 이 집합에 들려면 $2l$이 $3$의 배수, 곧 $l$이 $3$의 배수여야 하므로 $\operatorname{Zu}_3(D_{12}) = \operatorname{Zu}_2(D_{12})$입니다. 원소가 $4$개인 부분군에서 멈춥니다.
:::
