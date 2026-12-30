---
title: 번사이드의 정규 p-여부분군 정리
title_en: Burnside's Normal p-Complement Theorem
aliases: [정규 p-여부분군, 번사이드의 이행 정리, 번사이드 정규 여부분군 정리, normal p-complement, Burnside's transfer theorem, Burnside normal complement theorem]
kind: theorem
field: group-theory
msc: ["20D20"]
level: undergrad
summary: 유한군의 실로우 p-부분군이 자신의 정규화 부분군의 중심에 들어 있으면, 그것과 e 에서만 만나고 함께 군 전체를 이루는 정규부분군이 있다. 이행 준동형의 핵이 그 정규부분군이다. 가장 작은 소인수의 실로우 부분군이 순환군이면 이 조건이 언제나 성립하고, 그런 군은 원소의 개수가 소수일 때만 단순군이다.
requires: [group, subgroup, normal-subgroup, quotient-group, lagrange-theorem, order-of-an-element, order-divides-group-order, cyclic-subgroup, prime-number, prime-factorization-exists, prime-power-divisors, homomorphism-kernel-and-image, first-isomorphism-theorem, automorphism-group-of-cyclic-groups, euler-phi-of-prime-power, subgroup-examples, centralizer-and-normalizer, centralizer-of-a-subgroup, internal-semidirect-product, simple-group, sylow-subgroup, second-sylow-theorem, transfer-homomorphism, alternating-group, dihedral-group]
proof: full
sources:
  - ref: mathlib4-group-cohomology
    loc: "GroupTheory/Transfer.lean:254 (transferSylow_eq_pow_aux), 265 (transferSylow_eq_pow), 281 (ker_transferSylow_isComplement'), 292 (not_dvd_card_ker_transferSylow), 314 (normalizer_le_centralizer), 345 (isComplement')"
    checked: original
    note: "출처의 가정은 N(P) ≤ C(P) 이고, P ≤ N(P) 이므로 이 항목의 가정 P ⊆ Z(N_G(P)) 와 같다. 이행 준동형이 P 에서 지표를 거듭제곱하는 함수이고 그 핵이 P 의 여부분군이라는 줄거리가 이 항목의 (3)과 같다. 두 켤레 원소에 관한 (2)는 출처에서 다른 파일의 보조정리를 인용하는 부분이고, 이 항목은 실로우 제2 정리로 증명한다. (4)는 출처의 IsCyclic 이름공간의 두 정리이다."
  - ref: vendramin-transfer
    loc: "Proposition, transfer.tex:369–406"
    checked: original
    note: "출처는 유한군 G 의 중심에 포함된 부분군 H 의 지표가 |H| 와 서로소이면 G = N × H 인 정규부분군 N 이 있음을, 이행 준동형이 H 에서 지표를 거듭제곱하는 전단사이고 그 핵이 N 이라는 것으로 보인다. (3)의 마지막 단계와 같은 논법이고, 이 항목은 P 가 G 의 중심이 아니라 N_G(P) 의 중심에 들어 있는 경우를 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$p$가 [[prime-number|소수]]이고 $G$가 유한 [[group|군]]이며 $e$가 그 항등원이라 하자. 실로우 $p$-부분군, $\operatorname{Syl}_p(G)$와, $|G| = p^r \cdot m$이고 $p \nmid m$인 쌍 $(r, m)$은 [[sylow-subgroup|실로우 p-부분군]]의 것이다. $P \in \operatorname{Syl}_p(G)$이면 $[G : P] = m$이다. 정규화 부분군 $N_G(P)$는 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 것이고, $Z(N_G(P))$는 군 $N_G(P)$의 중심([[subgroup-examples|부분군의 예]]의 (5))이다. 여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 것, $V_P^G$는 [[transfer-homomorphism|이행 준동형]]이다.

원소가 $m$개인 $G$의 [[normal-subgroup|정규부분군]]을 $G$의 **정규 $p$-여부분군**(normal $p$-complement)이라 한다. 다음이 성립한다.

1. (정규 $p$-여부분군의 원소) $K$가 $G$의 정규 $p$-여부분군이면, 모든 $P \in \operatorname{Syl}_p(G)$가 $K$의 여부분군이다. 곧 $K \cap P = \{e\}$이고 $KP = G$이다. 또
   $$
   K = \{g \in G : p \nmid \operatorname{ord}(g)\}
   $$
   이다. 따라서 $G$의 정규 $p$-여부분군은 많아야 하나이다.

(2)와 (3)에서는 $P \in \operatorname{Syl}_p(G)$이고 $P \subseteq Z(N_G(P))$라 하자. 이때 $P$는 아벨군이다.

2. (켤레인 원소) $x, y \in P$이고 $y = gxg^{-1}$인 $g \in G$가 있으면 $x = y$이다.
3. (번사이드의 정규 $p$-여부분군 정리) 모든 $x \in P$에서 $V_P^G(x) = x^m$이고, $V_P^G : G \to P$는 전사이며, $\operatorname{Ker} V_P^G$는 $G$의 정규 $p$-여부분군이다.
4. (가장 작은 소인수) $p$가 $|G|$를 나누고 $|G|$를 나누는 모든 소수 $q$가 $p \le q$를 만족한다고 하자. $P \in \operatorname{Syl}_p(G)$가 [[cyclic-subgroup|순환군]]이면 $P \subseteq Z(N_G(P))$이고, 따라서 $G$는 정규 $p$-여부분군을 갖는다.
5. (단순군) (4)의 조건에서 $G$가 [[simple-group|단순군]]이면 $|G| = p$이다.
:::

:::english
Let $p$ be a prime number and $G$ a finite group with identity $e$. Sylow $p$-subgroups, $\operatorname{Syl}_p(G)$, and the pair $(r, m)$ with $|G| = p^r \cdot m$ and $p \nmid m$ are those of the entry on Sylow $p$-subgroups. If $P \in \operatorname{Syl}_p(G)$, then $[G : P] = m$. The normalizer $N_G(P)$ is that of the entry on centralizers and normalizers, and $Z(N_G(P))$ is the center of the group $N_G(P)$ ((5) of the entry on examples of subgroups). Complements are those of the entry on internal semidirect products, and $V_P^G$ is the transfer homomorphism.

A normal subgroup of $G$ with $m$ elements is called a **normal $p$-complement** of $G$. The following hold.

1. (Elements of a normal $p$-complement) If $K$ is a normal $p$-complement of $G$, then every $P \in \operatorname{Syl}_p(G)$ is a complement of $K$, that is, $K \cap P = \{e\}$ and $KP = G$. Moreover
   $$
   K = \{g \in G : p \nmid \operatorname{ord}(g)\}.
   $$
   Hence $G$ has at most one normal $p$-complement.

In (2) and (3) let $P \in \operatorname{Syl}_p(G)$ and $P \subseteq Z(N_G(P))$. Then $P$ is abelian.

2. (Conjugate elements) If $x, y \in P$ and there is $g \in G$ with $y = gxg^{-1}$, then $x = y$.
3. (Burnside's normal $p$-complement theorem) $V_P^G(x) = x^m$ for all $x \in P$, $V_P^G : G \to P$ is surjective, and $\operatorname{Ker} V_P^G$ is a normal $p$-complement of $G$.
4. (The smallest prime divisor) Suppose that $p$ divides $|G|$ and that every prime $q$ dividing $|G|$ satisfies $p \le q$. If $P \in \operatorname{Syl}_p(G)$ is cyclic, then $P \subseteq Z(N_G(P))$, and hence $G$ has a normal $p$-complement.
5. (Simple groups) If, under the conditions of (4), $G$ is a simple group, then $|G| = p$.
:::

## 직관

$P$를 여부분군으로 갖는 정규부분군을 찾으려면, $G$에서 $P$로 가는 준동형 가운데 $P$를 $P$ 전체로 보내는 것을 찾으면 됩니다. 그 핵이 바라던 정규부분군입니다. 이행 준동형은 $P$가 아벨군일 때 언제나 있는 준동형 $G \to P$입니다. 문제는 $P$의 원소를 어디로 보내는가입니다.

궤도로 계산한 식에서 $x \in P$의 값은 $s^{-1}x^ks$ 꼴의 $P$의 원소들의 곱입니다. $P$의 원소와 그 켤레가 둘 다 $P$에 있으면서 서로 다를 수 있다면 이 곱을 더 정리할 수 없습니다. 가정은 바로 그런 일이 없다는 것을 보장합니다. 두 원소가 $G$에서 켤레이면 $N_G(P)$에서도 켤레이고, $N_G(P)$의 중심에 있는 원소는 켤레해도 움직이지 않기 때문입니다. 그러면 값은 $x$를 모두 $m$번 곱한 $x^m$이고, $p \nmid m$이므로 이것은 $P$에서 전단사입니다.

(4)가 성립하는 까닭은 $P$를 켤레로 움직이는 방법의 수에 있습니다. $P$가 순환군이면 $P$의 자기동형은 $p^{r-1}(p-1)$개뿐이고, $P$ 자신은 아벨군이라 아무것도 움직이지 않습니다. 남는 움직임의 수는 $p - 1$의 약수인데 $|G|$에는 $p$보다 작은 소인수가 없으므로 움직임이 없습니다.

## 증명

:::idea
$P$의 두 원소가 $G$에서 켤레이면 $N_G(P)$에서 켤레라는 것을 중심화 부분군에 실로우 제2 정리를 써서 보인다. 그러면 이행 준동형을 거듭제곱으로 계산하는 식을 $P$의 원소에 쓸 수 있다.
:::

:::hint
$y = gxg^{-1}$이면 $P$와 $gPg^{-1}$은 모두 $C_G(y)$에 포함된다. 두 부분군은 군 $C_G(y)$에서 어떤 부분군인가?
:::

:::hint
(4)에서는 $N_G(P)/C_G(P)$의 원소의 개수를 나누는 소수가 있다고 가정하고, 그것이 $p$보다 작다는 것을 보인다.
:::

:::proof
**(1)** $|K| = m$이고 $|P| = p^r$이므로 $|K| \cdot |P| = |G|$이고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(|K|, |P|) = 1$이다. 여부분군과 내부 반직곱의 (4)의 (ii)에 의해 $P$는 $K$의 여부분군이다.

$g \in K$이면 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $\operatorname{ord}(g) \mid m$이므로 $p \nmid \operatorname{ord}(g)$이다. 거꾸로 $d = \operatorname{ord}(g)$이고 $p \nmid d$라 하자. [[quotient-group|몫군]] $G/K$의 원소는 $p^r$개이므로 $(gK)^{p^r} = K$이고, $(gK)^d = K$이다. [[order-of-an-element|원소의 위수]]의 (2)에 의해 $gK$의 위수는 $p^r$과 $d$를 모두 나누고, $\gcd(p^r, d) = 1$이므로 $1$이다. 따라서 $gK = K$이고 $g \in K$이다. 이 등식이 $K$를 정하므로 정규 $p$-여부분군은 많아야 하나이다.

**(2)** 중심화 부분군과 정규화 부분군의 (3)에 의해 $P \subseteq N_G(P)$이고, $P$의 원소는 $N_G(P)$의 모든 원소와 교환되므로 $P$는 아벨군이다.

$y \in P$이므로 $P \subseteq C_G(y)$이다. $gPg^{-1}$도 아벨군이고 $y = gxg^{-1} \in gPg^{-1}$이므로 $gPg^{-1} \subseteq C_G(y)$이다. 실로우 $p$-부분군의 (5)에 의해 $gPg^{-1} \in \operatorname{Syl}_p(G)$이고, 그 (7)에 의해 $P$와 $gPg^{-1}$은 군 $C_G(y)$의 실로우 $p$-부분군이다. [[second-sylow-theorem|실로우 제2 정리]]의 (2)를 군 $C_G(y)$에 쓰면 $c(gPg^{-1})c^{-1} = P$인 $c \in C_G(y)$가 있다. $n = cg$라 하면 $nPn^{-1} = P$이므로 $n \in N_G(P)$이고
$$
nxn^{-1} = c(gxg^{-1})c^{-1} = cyc^{-1} = y
$$
이다. $x \in P \subseteq Z(N_G(P))$이므로 $nxn^{-1} = x$이다. 따라서 $x = y$이다.

**(3)** $P$는 아벨군이므로 $V_P^G$는 $G$에서 $P$로의 준동형이다. $x \in P$라 하자. $s \in G$이고 $k$가 자연수이며 $s^{-1}x^ks \in P$이면, $x^k \in P$이고 $s^{-1}x^ks$는 $x^k$의 켤레이므로 (2)에 의해 $s^{-1}x^ks = x^k$이다. 따라서 이행 준동형의 (3)에 의해 $V_P^G(x) = x^{[G : P]} = x^m$이다.

$x \in P$이고 $x^m = e$이면 $\operatorname{ord}(x)$는 $m$과 $|P| = p^r$을 모두 나누므로 $1$이고 $x = e$이다. 따라서 $V_P^G$를 $P$에 제한한 준동형 $P \to P$는 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 단사이고, $P$가 유한집합이므로 전사이다. 그러므로 $V_P^G : G \to P$는 전사이다. $K = \operatorname{Ker} V_P^G$는 $G$의 정규부분군이고, [[first-isomorphism-theorem|제1 동형정리]]에 의해 $G/K \cong P$이므로 $|K| = |G|/|P| = m$이다.

**(4)** $N = N_G(P)$, $C = C_G(P)$라 하자. $C_G(P)$는 [[centralizer-of-a-subgroup|부분군의 중심화 부분군]]의 것이다. $P$는 순환군이어서 아벨군이므로 그 항목의 (1)에 의해 $P \subseteq C$이고 $C$는 $N$의 정규부분군이다. $d = |N/C|$라 하고 $d = 1$임을 보인다.

그 항목의 (2)에 의해 $N/C$는 $\operatorname{Aut}(P)$의 부분군과 동형이므로 $d$는 $|\operatorname{Aut}(P)|$를 나눈다. $p$가 $|G|$를 나누므로 $r \ge 1$이고, [[automorphism-group-of-cyclic-groups|순환군의 자기동형군]]의 (2)와 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $|\operatorname{Aut}(P)| = p^{r-1}(p - 1)$이다. 또 실로우 $p$-부분군의 (7)과 (2)에 의해 $P$는 군 $N$의 실로우 $p$-부분군이고 $p \nmid [N : P]$이다. [[lagrange-theorem|라그랑주 정리]]의 (3)에 의해 $[N : P] = d \cdot [C : P]$이므로 $p \nmid d$이다.

$d \ge 2$라 가정하자. [[prime-factorization-exists|소인수분해의 존재]]에 의해 $d$를 나누는 소수 $q$가 있다. $p \nmid d$이므로 $q \ne p$이다. $q$는 $p^{r-1}(p-1)$을 나눈다. $p^{r-1}$을 나누는 소수는 소수의 거듭제곱과 그 약수의 (3)과 (6)에 의해 $p$뿐이므로 $q \nmid p^{r-1}$이고, 그 (4)를 소수 $q$에 쓰면 $q \mid p - 1$이다. 따라서 $q \le p - 1 < p$이다. 한편 $q$는 $|N|$을 나누고 $|N|$은 $|G|$를 나누므로 가정에 의해 $p \le q$이다. 모순이다.

따라서 $N = C$이다. $N$의 모든 원소가 $P$의 모든 원소와 교환되므로 $P \subseteq Z(N)$이고, (3)에 의해 정규 $p$-여부분군이 있다.

**(5)** $K$를 (4)의 정규 $p$-여부분군이라 하자. $G$가 단순군이면 $K = \{e\}$이거나 $K = G$이다. $K = G$이면 $m = |G|$이고 $p \nmid |G|$이므로 가정과 모순이다. 따라서 $K = \{e\}$이고 $m = 1$이므로 $G = P$는 순환군이다. 단순군의 (3)에 의해 $|G|$는 소수이고, $p$가 $|G|$를 나누므로 $|G| = p$이다.
:::

## 예시와 반례

:::example[원소의 개수가 홀수의 두 배인 군]
$|G| = 2m$이고 $m$이 홀수라 합시다. $p = 2$이면 $P$의 원소가 $2$개이므로 순환군이고, $2$는 가장 작은 소수입니다. (4)와 (1)에 의해 $G$에는 원소가 $m$개인 정규부분군이 있고, 그것은 위수가 홀수인 원소 전체입니다. $G = S_3$이면 $\{e, (1\ 2\ 3), (1\ 3\ 2)\}$입니다. (5)에 의해 $m > 1$이면 $G$는 단순군이 아닙니다.
:::

:::counterexample[교대군 A₄ 와 순환군이 아닌 실로우 부분군]
$|A_4| = 12 = 2^2 \cdot 3$이고, [[alternating-group|교대군]]의 (5)에 의해 $A_4$에는 위수가 $3$인 원소가 $8$개, 위수가 $2$인 원소가 $3$개 있습니다. 위수가 홀수인 원소가 항등원까지 $9$개이므로, (1)에 의해 원소가 $3$개인 정규 $2$-여부분군은 없습니다. 실로우 $2$-부분군이 순환군이 아니어서 (4)를 쓸 수 없는 경우입니다.
:::

:::counterexample[가장 작은 소인수가 아닌 경우]
$S_3$에서 $p = 3$이면 $P = \{e, \sigma, \sigma^2\}$($\sigma = (1\ 2\ 3)$)은 순환군이지만 $N_{S_3}(P) = S_3$이고 $\sigma$는 $(1\ 2)$와 교환되지 않으므로 $P \not\subseteq Z(N_{S_3}(P))$입니다. 위수가 $3$의 배수가 아닌 원소가 $4$개이므로 원소가 $2$개인 정규 $3$-여부분군도 없습니다.
:::

:::counterexample[가정이 성립하지 않아도 여부분군이 있을 수 있다]
$G$가 아벨군이 아닌 $p$-군이면 $P = G$이고 $P \not\subseteq Z(G)$이지만, $m = 1$이고 $\{e\}$가 정규 $p$-여부분군입니다. $p = 2$이고 $G$가 [[dihedral-group|이면체군]] $D_4$인 경우가 그렇습니다.
:::

## 확인 질문

:::check[$p$가 $|G|$를 나누지 않으면 (3)은 무엇을 말하는가?]
$P = \{e\}$이고 $N_G(P) = G$이므로 가정은 언제나 성립합니다. $V_P^G$는 원소가 하나인 군으로 가는 준동형이고 그 핵은 $G$입니다. $m = |G|$이므로 $G$가 자기 자신의 정규 $p$-여부분군이라는 당연한 말입니다.
:::

:::check[$G$가 아벨군이 아닌 유한 단순군이고 소수 $p$가 $|G|$를 나누면, $P \in \operatorname{Syl}_p(G)$는 $N_G(P)$의 중심에 들어 있을 수 있는가?]
없습니다. 들어 있다면 (3)에 의해 원소가 $m$개인 정규부분군 $K$가 있습니다. $p$가 $|G|$를 나누므로 $K \ne G$이고, $K = \{e\}$이면 $m = 1$이어서 $G = P$가 아벨군이 됩니다. 어느 쪽도 가정과 맞지 않습니다.
:::
