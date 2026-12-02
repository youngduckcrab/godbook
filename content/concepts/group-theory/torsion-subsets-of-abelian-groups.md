---
title: 아벨군의 m-꼬임 부분군과 m제곱 부분군
title_en: The m-Torsion Subgroup and the Subgroup of m-th Powers of an Abelian Group
aliases: [m-꼬임 부분군, m제곱 부분군, m-torsion subgroup, subgroup of m-th powers]
kind: theorem
field: group-theory
msc: ["20K01"]
level: undergrad
summary: "아벨군 G와 자연수 m에 대하여 xᵐ = e인 원소 전체 T_m(G)와 m제곱 전체 P_m(G)는 x를 xᵐ으로 보내는 준동형의 핵과 상이므로 부분군이고, 유한군이면 두 부분군의 원소 수의 곱이 |G|이다. 동형사상과 직곱은 이 두 부분군을 지키고, 유한 순환군에서는 원소의 개수가 최대공약수로 정해진다."
requires: [set, subset, cartesian-product, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, divisibility, integer-cancellation, greatest-common-divisor, group, subgroup, number-groups, integers-modulo-n, power-in-a-group, laws-of-exponents, order-of-an-element, cyclic-subgroup, order-of-cyclic-subgroup, order-of-a-power, subgroups-of-finite-cyclic-group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, normal-subgroup, quotient-group, first-isomorphism-theorem, external-direct-product, finite-direct-product, finite-products-in-a-commutative-ring, mathematical-induction, function, symmetric-group, cycle-permutation]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, Lemma 13.8 의 Gᵢ 와 그 증명의 첫 문단 (p.160–161); 11.4 Exercises, 연습문제 8 (p.139); 4.5 Exercises, 연습문제 3(c), 11, 14 (p.55–56), 31 (p.57); 4.1절 Cyclic Subgroups, Theorem 4.13 (p.48)"
    checked: original
    note: "출처는 T_m(G), P_m(G) 에 이름이나 기호를 두지 않는다. 'm-꼬임 부분군', 'm제곱 부분군' 이라는 이름과 두 기호는 이 사이트가 붙였다. 출처의 가까운 곳: Lemma 13.8(p.160)의 Gᵢ 는 '어떤 정수 r 에 대하여 위수가 pᵢʳ 인 원소 전체'이고, 증명 첫 문단(p.160–161)이 아벨군이라는 것으로 그것이 부분군임을 보인다. 유한 아벨군에서 Gᵢ 는 이 항목의 기호로 T_{pᵢ^{αᵢ}}(G) 와 같은 집합이다(유한 아벨군의 p-성분 분해의 (2)). 연습문제 11.4.8(p.139)은 아벨군 G 와 자연수 n 에서 g 를 gⁿ 으로 보내는 함수가 준동형임을 보이게 한다 — (1)의 첫 문장과 같다. 연습문제 4.5.31(p.57)은 아벨군에서 위수가 유한한 원소 전체가 부분군임을 보이게 하고 그것을 torsion subgroup 이라 부른다. 이 항목의 T_m(G) 는 그 부분군의 원소 가운데 xᵐ = e 인 것만 모은 것이다. 연습문제 4.5.11(p.56)은 a²⁴ = e 인 원소의 위수가 될 수 있는 값을 묻는다 — T_{24}(G) 의 원소의 위수를 묻는 것과 같다. (6)의 |P_m(G)| = n' 은 출처 Theorem 4.13(p.48, 위수 n 인 순환군의 생성원 a 와 b = a^k 에서 b 의 위수는 n/gcd(k, n))으로 ⟨a^m⟩ 의 원소의 개수를 센 것과 같다. 증명은 이 사이트가 썼다. 반례 '대칭군 $S_3$에서 제곱이 항등치환인 원소'의 S₃ 는 출처 5장의 대칭군과 같은 대상이고, 아벨군이 아니어서 두 원소의 곱이 그 집합을 벗어나는 것은 출처 연습문제 4.5.14(p.56, GL₂(ℝ) 에서 위수가 유한한 두 행렬 A, B 의 곱 AB 의 위수가 유한하지 않음을 보이기)와 같은 발상이다. 확인 질문 '$(\\mathbb{Z}_{12}, +)$에서 $T_8(\\mathbb{Z}_{12})$와 $P_8(\\mathbb{Z}_{12})$는 각각 원소가 몇 개이고 무엇인가?'의 두 집합은 연습문제 4.5.3(c)(p.55, ℤ₁₂ 의 부분군을 모두 적어라)가 적게 하는 부분군에 든다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(떼어 내기 (2)의 조건, 'invariant factor' 등이 출처에 없음을 직접 검색, 예의 불변 인자·기본 인자 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$가 [[group|군]]이고 아벨군이며 $e$가 그 항등원이라 하자. $m$은 자연수이고, 거듭제곱 $x^m$은 [[power-in-a-group|군의 거듭제곱]]의 것이다. 준동형, 핵, 상은 [[group-homomorphism|군 준동형]]과 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 것이고, 동형사상과 $\cong$은 [[group-isomorphism|군의 동형]], 직곱 $G \times H$는 [[external-direct-product|두 군의 직곱]]의 것이다.
$$\begin{aligned} T_m(G) &= \{x \in G : x^m = e\}, \\ P_m(G) &= \{x^m : x \in G\} \end{aligned}$$
로 두고, $T_m(G)$를 $G$의 **$m$-꼬임 부분군**($m$-torsion subgroup), $P_m(G)$를 $G$의 **$m$제곱 부분군**(subgroup of $m$-th powers)이라 한다. 곧 $x \in P_m(G)$인 것은 정확히 $x = y^m$인 $y \in G$가 있을 때이다. $G$가 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓰는 아벨군이면 $x^m$을 $m \cdot x$로, $e$를 $0$으로 읽는다. 곧 $T_m(G) = \{x \in G : m \cdot x = 0\}$, $P_m(G) = \{m \cdot x : x \in G\}$이다.

1. (부분군) 각 $x \in G$에서의 값이 $x^m$인 함수 $G \to G$는 군 $G$에서 군 $G$로의 준동형이고, 그 핵은 $T_m(G)$, 상은 $P_m(G)$이다. 따라서 $T_m(G)$와 $P_m(G)$는 $G$의 부분군이다.
2. ($m = 1$과 나누어떨어짐) $T_1(G) = \{e\}$이고 $P_1(G) = G$이다. $n$이 자연수이고 $m \mid n$이면 $T_m(G) \subseteq T_n(G)$이고 $P_n(G) \subseteq P_m(G)$이다.
3. (원소의 개수) $G$가 유한군이면 $|G| = |T_m(G)| \cdot |P_m(G)|$이다.
4. (준동형과 동형사상) $G'$이 아벨군이고 $\varphi : G \to G'$이 준동형이면 $\varphi(T_m(G)) \subseteq T_m(G')$이고 $\varphi(P_m(G)) \subseteq P_m(G')$이다. $\varphi$가 동형사상이면 $\varphi(T_m(G)) = T_m(G')$이고 $\varphi(P_m(G)) = P_m(G')$이며, 따라서 $T_m(G) \cong T_m(G')$이고 $P_m(G) \cong P_m(G')$이다. 이때 $G$가 유한군이면 $|T_m(G)| = |T_m(G')|$이고 $|P_m(G)| = |P_m(G')|$이다.
5. (직곱) $H$가 아벨군이면 $T_m(G \times H) = T_m(G) \times T_m(H)$이고 $P_m(G \times H) = P_m(G) \times P_m(H)$이다. 여기서 $G \times H$는 [[external-direct-product|두 군의 직곱]]의 (7)에 의해 아벨군이다.
6. (유한 순환군) $G$가 유한군인 순환군이고 $a$가 그 생성원이며 $n = |G|$라 하자. $d = \gcd(m, n)$이고 $n = d \cdot n'$이라 하자([[order-of-a-power|거듭제곱의 위수]]의 (2)에 의해 $n'$은 하나뿐인 자연수이다). 그러면 $P_m(G) = \langle a^m \rangle = \langle a^d \rangle$이고 $|P_m(G)| = n'$이다. 또 $T_m(G) = T_d(G)$이고, $T_m(G)$는 원소가 $d$개인 $G$의 하나뿐인 부분군이다. 덧셈 표기로 쓰는 $(\mathbb{Z}_n, +)$에서는 생성원 $[1]$에 대하여 $P_m(\mathbb{Z}_n) = \langle [m] \rangle = \langle [d] \rangle$이다.
7. (여러 군의 직곱) $n$이 $0$ 이상인 정수이고 $G_1, \dots, G_n$이 모든 $G_i$가 아벨군인 길이 $n$인 군의 열이며, $\Pi = \prod_{i=1}^{n} G_i$가 [[finite-direct-product|여러 군의 직곱]]이라 하자(그 (1)에 의해 $\Pi$는 아벨군이다). 그러면
   $$\begin{aligned} T_m(\Pi) &= \{g \in \Pi : \\ &\quad \text{모든 } i \text{에서} \\ &\quad g(i) \in T_m(G_i)\}, \\ P_m(\Pi) &= \{g \in \Pi : \\ &\quad \text{모든 } i \text{에서} \\ &\quad g(i) \in P_m(G_i)\} \end{aligned}$$
   이다. 모든 $G_i$가 유한군이면 $|T_m(\Pi)|$와 $|P_m(\Pi)|$는 각각 환 $\mathbb{Z}$에서 $i$번째 항이 $|T_m(G_i)|$인 열의 곱과 $i$번째 항이 $|P_m(G_i)|$인 열의 곱이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 것, $n = 0$이면 빈 곱 $1$).
:::

:::english
Let $G$ be an abelian group with identity $e$, and let $m$ be a natural number; powers $x^m$ are as in the entry on powers in a group. Homomorphisms, kernels and images, isomorphisms and $\cong$, and the direct product $G \times H$ are as in the corresponding entries. Put
$$\begin{aligned} T_m(G) &= \{x \in G : x^m = e\}, \\ P_m(G) &= \{x^m : x \in G\}, \end{aligned}$$
and call $T_m(G)$ the **$m$-torsion subgroup** of $G$ and $P_m(G)$ the **subgroup of $m$-th powers** of $G$. Thus $x \in P_m(G)$ if and only if $x = y^m$ for some $y \in G$. If $G$ is an abelian group written additively as in the entry on groups of numbers, read $x^m$ as $m \cdot x$ and $e$ as $0$; that is, $T_m(G) = \{x \in G : m \cdot x = 0\}$ and $P_m(G) = \{m \cdot x : x \in G\}$.

1. (Subgroups) The function $G \to G$ whose value at each $x \in G$ is $x^m$ is a homomorphism from the group $G$ to itself, with kernel $T_m(G)$ and image $P_m(G)$. Hence $T_m(G)$ and $P_m(G)$ are subgroups of $G$.
2. ($m = 1$ and divisibility) $T_1(G) = \{e\}$ and $P_1(G) = G$. If $n$ is a natural number with $m \mid n$, then $T_m(G) \subseteq T_n(G)$ and $P_n(G) \subseteq P_m(G)$.
3. (Number of elements) If $G$ is finite, then $|G| = |T_m(G)| \cdot |P_m(G)|$.
4. (Homomorphisms and isomorphisms) If $G'$ is an abelian group and $\varphi : G \to G'$ is a homomorphism, then $\varphi(T_m(G)) \subseteq T_m(G')$ and $\varphi(P_m(G)) \subseteq P_m(G')$. If $\varphi$ is an isomorphism, then $\varphi(T_m(G)) = T_m(G')$ and $\varphi(P_m(G)) = P_m(G')$, hence $T_m(G) \cong T_m(G')$ and $P_m(G) \cong P_m(G')$; in that case, if $G$ is finite, then $|T_m(G)| = |T_m(G')|$ and $|P_m(G)| = |P_m(G')|$.
5. (Direct products) If $H$ is an abelian group, then $T_m(G \times H) = T_m(G) \times T_m(H)$ and $P_m(G \times H) = P_m(G) \times P_m(H)$. Here $G \times H$ is abelian by (7) of the entry on the direct product of two groups.
6. (Finite cyclic groups) Let $G$ be a finite cyclic group with generator $a$, and let $n = |G|$. Let $d = \gcd(m, n)$ and $n = d \cdot n'$ (by (2) of the entry on the order of a power, $n'$ is a uniquely determined natural number). Then $P_m(G) = \langle a^m \rangle = \langle a^d \rangle$ and $|P_m(G)| = n'$. Moreover $T_m(G) = T_d(G)$, and $T_m(G)$ is the unique subgroup of $G$ with $d$ elements. In $(\mathbb{Z}_n, +)$, written additively, with generator $[1]$ we have $P_m(\mathbb{Z}_n) = \langle [m] \rangle = \langle [d] \rangle$.
7. (Finite direct products) Let $n$ be a nonnegative integer, let $G_1, \dots, G_n$ be a sequence of groups of length $n$ in which every $G_i$ is abelian, and let $\Pi = \prod_{i=1}^{n} G_i$ be their direct product as in the entry on direct products of several groups (by its (1), $\Pi$ is abelian). Then
   $$\begin{aligned} T_m(\Pi) &= \{g \in \Pi : \\ &\quad g(i) \in T_m(G_i) \\ &\qquad \text{for every } i\}, \\ P_m(\Pi) &= \{g \in \Pi : \\ &\quad g(i) \in P_m(G_i) \\ &\qquad \text{for every } i\}. \end{aligned}$$
   If every $G_i$ is finite, then $|T_m(\Pi)|$ and $|P_m(\Pi)|$ are, respectively, the product in the ring $\mathbb{Z}$ of the sequence whose $i$-th term is $|T_m(G_i)|$ and the product of the sequence whose $i$-th term is $|P_m(G_i)|$ (as in the entry on finite products in a commutative ring; the empty product $1$ if $n = 0$).
:::

## 직관

아벨군에서 "$m$번 곱하면 항등원이 되는 원소"를 모으면 곱에 대해 닫혀 있습니다. $x^m = e$이고 $y^m = e$이면 $(xy)^m = x^m y^m = e$이기 때문입니다. 마찬가지로 "어떤 원소의 $m$제곱인 원소"끼리 곱하면 $x^m y^m = (xy)^m$이어서 다시 $m$제곱입니다. 두 계산 모두 $(xy)^m = x^m y^m$, 곧 군이 아벨군이라는 것을 씁니다. 이 등식이 바로 $x$를 $x^m$으로 보내는 함수가 준동형이라는 뜻이고, 두 집합은 이 준동형의 핵과 상이어서 부분군입니다.

비유로, 시계 바늘을 $m$칸씩 돌리는 장치를 생각해 봅시다. $T_m(G)$는 이 장치를 거치면 $0$으로 가는 위치들, $P_m(G)$는 이 장치가 닿을 수 있는 위치들입니다. 덧셈 표기의 $\mathbb{Z}_n$에서 이 장치는 $[x]$를 $[mx]$로 보내는 함수이고, 제1 동형 정리는 "닿는 곳의 개수 × 한 곳에 겹쳐 닿는 위치의 개수 = 전체"라는 (3)이 됩니다.

이 두 부분군은 다음 항목들의 재료입니다. 동형사상과 직곱이 이 두 부분군을 그대로 옮기므로((4), (5), (7)), 원소의 개수 $|T_m(G)|$, $|P_m(G)|$는 직곱으로 쓴 군에서 인자마다 따로 셀 수 있습니다. 순환군 하나에서는 그 개수가 최대공약수 하나로 정해집니다((6)).

## 증명

:::idea
아벨군에서 $(xy)^m = x^m y^m$이므로 $x$를 $x^m$으로 보내는 함수는 준동형이다. 나머지는 이 준동형의 핵과 상에 관한 일반 사실(제1 동형 정리, 동형사상이 거듭제곱을 지킨다는 것, 직곱의 성분마다의 계산)과 순환군의 부분군에 관한 정리를 차례로 쓴다.
:::

:::hint
(3)은 제1 동형 정리에서 $G/T_m(G) \cong P_m(G)$를 얻고, 몫군의 원소의 개수를 셉니다.
:::

:::hint
(6)의 $T_m(G)$는 직접 세지 않고, (3)으로 원소의 개수를 먼저 구한 뒤 $T_d(G) \subseteq T_m(G)$와 원소의 개수를 비교합니다.
:::

:::proof
아래에서 $\mu : G \to G$는 각 $x \in G$에서의 값이 $x^m$인 함수이다.

**(1)** $x, y \in G$이면 $G$가 아벨군이므로 [[laws-of-exponents|지수법칙]]의 (4)에 의해 $\mu(xy) = (xy)^m = x^m y^m = \mu(x)\mu(y)$이다. 따라서 $\mu$는 준동형이다. 핵은 $\{x \in G : x^m = e\} = T_m(G)$이고, 상은 $\{x^m : x \in G\} = P_m(G)$이다([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 정의). 그 항목의 (1)과 (4)에 의해 둘 다 $G$의 부분군이다.

**(2)** $x \in G$에 대하여 [[power-in-a-group|군의 거듭제곱]]의 (1)에 의해 $x^1 = x$이다. 따라서 $x \in T_1(G)$인 것은 정확히 $x = e$일 때이고, $T_1(G) = \{e\}$이다. 또 $P_1(G) = \{x : x \in G\} = G$이다.

$m \mid n$이므로 $n = mc$인 정수 $c$가 있다([[divisibility|나누어떨어짐]]). $x \in T_m(G)$이면 지수법칙의 (2)와 거듭제곱의 (3)에 의해 $x^n = x^{mc} = (x^m)^c = e^c = e$이므로 $x \in T_n(G)$이다. $z \in P_n(G)$이면 $z = x^n$인 $x \in G$가 있고, 지수법칙의 (2)에 의해 $z = x^{cm} = (x^c)^m$이며 $x^c \in G$이므로 $z \in P_m(G)$이다.

**(3)** $G$가 유한군이라 하자. (1)에 의해 $T_m(G) = \operatorname{Ker} \mu$이고, [[normal-subgroup|정규부분군]]의 (4)에 의해 $T_m(G)$는 $G$의 정규부분군이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (1)에 의해 $G/T_m(G) \cong P_m(G)$이다. [[quotient-group|몫군]]의 (5)에 의해 $G/T_m(G)$는 유한군이고 $|G| = |G/T_m(G)| \cdot |T_m(G)|$이며, [[group-isomorphism|군의 동형]]의 (3)의 (iii)에 의해 $|G/T_m(G)| = |P_m(G)|$이다. 따라서 $|G| = |T_m(G)| \cdot |P_m(G)|$이다.

**(4)** $e'$을 $G'$의 항등원이라 하자. $x \in T_m(G)$이면 [[group-homomorphism|군 준동형]]의 (3)과 (1)에 의해 $\varphi(x)^m = \varphi(x^m) = \varphi(e) = e'$이므로 $\varphi(x) \in T_m(G')$이다. 따라서 $\varphi(T_m(G)) \subseteq T_m(G')$이다. $z \in P_m(G)$이면 $z = x^m$인 $x \in G$가 있고 $\varphi(z) = \varphi(x)^m$이며 $\varphi(x) \in G'$이므로 $\varphi(z) \in P_m(G')$이다. 따라서 $\varphi(P_m(G)) \subseteq P_m(G')$이다.

$\varphi$가 동형사상이라 하자. $y \in T_m(G')$이면 $\varphi$가 전사이므로 $y = \varphi(x)$인 $x \in G$가 있고, $\varphi(x^m) = \varphi(x)^m = y^m = e'$이므로 $x^m \in \operatorname{Ker} \varphi$이다. $\varphi$가 단사이므로 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $\operatorname{Ker} \varphi = \{e\}$이고 $x^m = e$, 곧 $x \in T_m(G)$이다. 따라서 $y \in \varphi(T_m(G))$이고 $\varphi(T_m(G)) = T_m(G')$이다. $w \in P_m(G')$이면 $w = y^m$인 $y \in G'$이 있고, $y = \varphi(x)$인 $x \in G$를 잡으면 $w = \varphi(x)^m = \varphi(x^m)$이며 $x^m \in P_m(G)$이므로 $w \in \varphi(P_m(G))$이다. 따라서 $\varphi(P_m(G)) = P_m(G')$이다. (1)에 의해 $T_m(G)$와 $P_m(G)$는 $G$의 부분군이므로, [[group-isomorphism|군의 동형]]의 (3)의 (iv)에 의해 $T_m(G) \cong \varphi(T_m(G)) = T_m(G')$, $P_m(G) \cong \varphi(P_m(G)) = P_m(G')$이고, $G$가 유한군이면 같은 곳에 의해 원소의 개수가 같다.

**(5)** $e_H$를 $H$의 항등원이라 하자. [[external-direct-product|두 군의 직곱]]의 (2)에 의해 모든 $(x, y) \in G \times H$에서 $(x, y)^m = (x^m, y^m)$이고, 그 (1)에 의해 $G \times H$의 항등원은 $(e, e_H)$이다. [[cartesian-product|순서쌍과 곱집합]]의 순서쌍의 같음에 의해 $(x^m, y^m) = (e, e_H)$인 것은 정확히 $x^m = e$이고 $y^m = e_H$일 때이다. 따라서 $(x, y) \in T_m(G \times H)$인 것은 정확히 $x \in T_m(G)$이고 $y \in T_m(H)$일 때, 곧 $(x, y) \in T_m(G) \times T_m(H)$일 때이다.

$z \in P_m(G \times H)$이면 $z = (x, y)^m = (x^m, y^m)$인 $(x, y) \in G \times H$가 있으므로 $z \in P_m(G) \times P_m(H)$이다. 거꾸로 $(u, v) \in P_m(G) \times P_m(H)$이면 $u = x^m$인 $x \in G$와 $v = y^m$인 $y \in H$가 있고, $(u, v) = (x^m, y^m) = (x, y)^m \in P_m(G \times H)$이다.

**(6)** [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 $a$의 위수는 유한하고 $\operatorname{ord}(a) = n$이다. [[cyclic-subgroup|순환 부분군]]의 정의에 의해 $G = \langle a \rangle$의 원소는 정확히 $a^j$($j$는 정수) 꼴의 원소이다.

*$P_m(G)$.* $z \in P_m(G)$이면 $z = x^m$인 $x \in G$가 있고 $x = a^j$인 정수 $j$가 있으므로, 지수법칙의 (2)에 의해 $z = (a^j)^m = a^{jm} = (a^m)^j \in \langle a^m \rangle$이다. 거꾸로 정수 $j$에 대하여 $(a^m)^j = a^{mj} = (a^j)^m \in P_m(G)$이다. 따라서 $P_m(G) = \langle a^m \rangle$이다. [[order-of-a-power|거듭제곱의 위수]]의 (5)에 의해 $\langle a^m \rangle = \langle a^d \rangle$이고, 그 (3)에 의해 $\operatorname{ord}(a^m) = n'$이므로 순환 부분군의 크기의 (1)에 의해 $|P_m(G)| = |\langle a^m \rangle| = n'$이다.

*$T_m(G)$.* (3)에 의해 $n = |T_m(G)| \cdot n'$이고 $n = d \cdot n'$이다. $n' \ne 0$이므로 [[integer-cancellation|소거 법칙]]의 (2)에 의해 $|T_m(G)| = d$이다. [[greatest-common-divisor|최대공약수]]의 정의에 의해 $d$는 $m$과 $n$의 공약수이고 그 (i)에 의해 $d \ge 1$이므로 $d$는 자연수이고 $d \mid m$, $d \mid n$이다. (2)에 의해 $T_d(G) \subseteq T_m(G)$이다. $d \mid n$이므로 [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 기호로 $d \in \mathrm{Div}(n)$이고, 그 항목의 (4)에 의해 $T_d(G) = \{x \in G : x^d = e\} = H_d$이며, 그 (2)에 의해 $H_d$는 원소가 $d$개인 $G$의 하나뿐인 부분군이다. $T_d(G) \subseteq T_m(G)$이고 두 집합의 원소의 개수가 모두 $d$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $T_m(G) = T_d(G) = H_d$이다.

*$(\mathbb{Z}_n, +)$.* [[cyclic-subgroup|순환 부분군]]의 (5)와 (6)에 의해 $(\mathbb{Z}_n, +)$는 순환군이고 $[1]$은 그 생성원이며, [[number-groups|수로 이루어진 군]]의 (4)에 의해 $|\mathbb{Z}_n| = n$이다. 덧셈 표기에서 $a^m$은 $m \cdot [1]$이고, [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해 $m \cdot [1] = [m]$, $d \cdot [1] = [d]$이다. 앞 문단을 $a = [1]$에 쓰면 $P_m(\mathbb{Z}_n) = \langle [m] \rangle = \langle [d] \rangle$이다.

**(7)** [[finite-direct-product|여러 군의 직곱]]의 (1)에 의해 $\Pi$의 항등원 $e_\Pi$는 모든 $i$에서 $e_\Pi(i) = e_i$($G_i$의 항등원)인 원소이고, 모든 $g \in \Pi$와 모든 $i$에서 $g^m(i) = g(i)^m$이다. 함수의 같음에 의해 $g^m = e_\Pi$인 것은 정확히 모든 $i$에서 $g(i)^m = e_i$일 때이므로 $T_m(\Pi)$에 관한 등식이 성립한다. $g = h^m$($h \in \Pi$)이면 모든 $i$에서 $g(i) = h(i)^m \in P_m(G_i)$이므로 $P_m(\Pi)$는 오른쪽 집합에 포함된다.

거꾸로의 포함은 길이 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. 명제 $Q_n$을 "모든 아벨군의 길이 $n$인 열 $G_1, \dots, G_n$과, 모든 $i$에서 $g(i) \in P_m(G_i)$인 모든 $g \in \prod_{i=1}^{n} G_i$에 대하여 $h^m = g$인 $h \in \prod_{i=1}^{n} G_i$가 있다"로 둔다. $n = 0$이면 직곱의 (1)에 의해 $\Pi$는 원소가 하나인 군이므로 $g = e_\Pi = e_\Pi^m$이다([[power-in-a-group|군의 거듭제곱]]의 (3)). $Q_n$이 성립한다고 하고 $G_1, \dots, G_{n+1}$과 $g$가 $Q_{n+1}$의 가정을 만족한다고 하자. 직곱의 (3)의 동형사상 $\theta : \prod_{i=1}^{n+1} G_i \to \left(\prod_{i=1}^{n} G_i\right) \times G_{n+1}$은 $\theta(g) = (g', g(n+1))$이고, $g'$은 $g$의 $\{1, \dots, n\}$으로의 제한이므로 모든 $i \le n$에서 $g'(i) = g(i) \in P_m(G_i)$이다. $Q_n$에 의해 $h'^m = g'$인 $h' \in \prod_{i=1}^{n} G_i$가 있고, $g(n+1) \in P_m(G_{n+1})$이므로 $y^m = g(n+1)$인 $y \in G_{n+1}$이 있다. $\theta$가 전사이므로 $\theta(h) = (h', y)$인 $h$가 있고, [[group-homomorphism|군 준동형]]의 (3)과 [[external-direct-product|두 군의 직곱]]의 (2)에 의해 $\theta(h^m) = (h', y)^m = (h'^m, y^m) = (g', g(n+1)) = \theta(g)$이다. $\theta$가 단사이므로 $h^m = g$이다. 따라서 $Q_{n+1}$이 성립한다.

원소의 개수: $H_i$가 $G_i$의 부분군($i = 1, \dots, n$)일 때 집합 $\{g \in \Pi : \text{모든 } i \text{에서 } g(i) \in H_i\}$는 군의 열 $H_1, \dots, H_n$의 직곱 $\prod_{i=1}^{n} H_i$와 같은 집합이다. 두 집합의 원소는 모두 정의역이 $\{1, \dots, n\}$이고 각 $i$에서 값이 $H_i$에 있는 함수(순서쌍의 집합)이기 때문이다. (1)에 의해 $T_m(G_i)$와 $P_m(G_i)$는 부분군이므로, 직곱의 (5)를 군의 열 $T_m(G_1), \dots, T_m(G_n)$과 $P_m(G_1), \dots, P_m(G_n)$에 쓰면 원소의 개수에 관한 문장을 얻는다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}_2 \times \mathbb{Z}_8$에서 $m = 2$]
$G = \mathbb{Z}_2 \times \mathbb{Z}_8$([[external-direct-product|두 군의 직곱]], 덧셈 표기)은 원소가 $16$개인 아벨군입니다. (5)에 의해 $T_2(G) = T_2(\mathbb{Z}_2) \times T_2(\mathbb{Z}_8)$, $P_2(G) = P_2(\mathbb{Z}_2) \times P_2(\mathbb{Z}_8)$이고, 각 인자는 (6)으로 셉니다. $\mathbb{Z}_2$에서는 $\gcd(2, 2) = 2$, $2 = 2 \cdot 1$이므로 $T_2(\mathbb{Z}_2)$는 원소가 $2$개, 곧 $\mathbb{Z}_2$ 전체이고 $P_2(\mathbb{Z}_2) = \langle [2] \rangle = \{[0]\}$입니다. $\mathbb{Z}_8$에서는 $\gcd(2, 8) = 2$, $8 = 2 \cdot 4$이므로 $T_2(\mathbb{Z}_8)$은 원소가 $2$개이고, $2 \cdot [0] = [0]$, $2 \cdot [4] = [8] = [0]$이므로 $T_2(\mathbb{Z}_8) = \{[0], [4]\}$입니다. $P_2(\mathbb{Z}_8) = \langle [2] \rangle = \{[0], [2], [4], [6]\}$입니다.

따라서
$$\begin{aligned} T_2(G) &= \mathbb{Z}_2 \times \{[0], [4]\}, \\ P_2(G) &= \{[0]\} \times \{[0], [2], [4], [6]\} \end{aligned}$$
이고 둘 다 원소가 $4$개입니다. $4 \cdot 4 = 16 = |G|$이므로 (3)과 맞습니다. 두 부분군은 원소의 개수가 같지만 같은 집합이 아닙니다. 예를 들어 $([1], [0])$은 $T_2(G)$에 있고 $P_2(G)$에는 없습니다.
:::

:::counterexample[대칭군 $S_3$에서 제곱이 항등치환인 원소]
(1)은 $G$가 아벨군이라는 가정을 씁니다. 아벨군이 아닌 [[symmetric-group|대칭군]] $S_3$에서 같은 식으로 집합 $\{x \in S_3 : x^2 = i_{\{1,2,3\}}\}$를 만들어 봅니다. [[cycle-permutation|순환치환]]의 (5)에 의해 호환 $(1\ 2)$와 $(2\ 3)$은 이 집합에 있습니다. 그런데 곱 $(1\ 2)(2\ 3)$은 $(2\ 3)$을 먼저 적용하므로 $1$을 $2$로, $2$를 $3$으로, $3$을 $1$로 보내는 $(1\ 2\ 3)$이고, 순환치환의 (4)에 의해 그 위수는 $3$이므로 $(1\ 2\ 3)^2$은 항등치환이 아닙니다. 따라서 이 집합은 곱에 대해 닫혀 있지 않아 부분군이 아닙니다.
:::

## 확인 질문

:::check[$(\mathbb{Z}_{12}, +)$에서 $T_8(\mathbb{Z}_{12})$와 $P_8(\mathbb{Z}_{12})$는 각각 원소가 몇 개이고 무엇인가?]
$\gcd(8, 12) = 4$이고 $12 = 4 \cdot 3$이므로 (6)에 의해 $P_8(\mathbb{Z}_{12}) = \langle [4] \rangle = \{[0], [4], [8]\}$로 원소가 $3$개이고, $T_8(\mathbb{Z}_{12}) = T_4(\mathbb{Z}_{12})$는 원소가 $4$개입니다. $4 \cdot [3] = [12] = [0]$이므로 $[3] \in T_4(\mathbb{Z}_{12})$이고, (1)에 의해 이것은 부분군이므로 [[cyclic-subgroup|순환 부분군]]의 (2)와 (5)에 의해 $\langle [3] \rangle = \{[0], [3], [6], [9]\}$를 포함합니다. 원소가 $4$개로 같으므로 $T_8(\mathbb{Z}_{12}) = \{[0], [3], [6], [9]\}$입니다. $4 \cdot 3 = 12$로 (3)과도 맞습니다.
:::

:::check[유한 아벨군 $G$에서 $P_m(G) = G$이면 $T_m(G)$는 무엇인가?]
$\{e\}$입니다. (3)에 의해 $|G| = |T_m(G)| \cdot |G|$이고 $G$는 $e$를 원소로 가지므로 $|G| \ne 0$입니다. 따라서 [[integer-cancellation|소거 법칙]]으로 $|T_m(G)| = 1$입니다. $e \in T_m(G)$이므로 $T_m(G) = \{e\}$입니다. 곧 유한 아벨군에서 $x$를 $x^m$으로 보내는 준동형이 전사이면 단사이기도 합니다.
:::
