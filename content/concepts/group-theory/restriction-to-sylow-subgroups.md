---
title: 실로우 부분군으로의 제한
title_en: Restriction to Sylow Subgroups
aliases: [실로우 부분군으로 제한하기, 코호몰로지의 p-부분, 제한 사상의 단사성, restriction to a Sylow subgroup, p-primary part of cohomology]
kind: theorem
field: group-theory
msc: ["20J06", "20D20"]
level: undergrad
summary: 유한군의 1차 이상의 코호몰로지류 가운데 소수 p 의 거듭제곱을 곱하면 0 이 되는 것은 실로우 p-부분군에 제한해도 잃지 않는다. 그래서 모든 소인수의 실로우 부분군에서 0 인 류는 0 이고, p 의 거듭제곱을 곱하면 0 이 되는 가군이 계수이면 실로우 p-부분군 하나로의 제한이 단사이다.
requires: [group, subgroup, order-of-an-element, prime-number, prime-factorization-exists, prime-power-divisors, bezout-identity, sylow-subgroup, first-sylow-theorem, order-divides-group-order, g-module, cohomology-groups-of-a-group, group-order-annihilates-cohomology, restriction-and-inflation, corestriction, cyclic-group-cohomology-examples]
proof: full
sources:
  - ref: class-field-theory-lean
    loc: "Functors/Corestriction.lean:305 (torsion_of_finite_of_neZero), 329 (pTorsion_eq_sylowTorsion), 341 (injects_to_sylowCoh), 369 (groupCohomology_Sylow)"
    checked: original
    note: "출처는 제한한 뒤 여제한하면 지표를 곱한 것이 된다는 등식으로, p 의 거듭제곱을 곱해 0 이 되는 0 이 아닌 류를 실로우 p-부분군에 제한하면 0 이 아님을 보인다. 이 항목의 (1)이다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "3.2절, Proposition 3.1 의 증명의 끝 부분 pp.27–28"
    checked: original
    note: "출처는 실로우 부분군들의 테이트 코호몰로지가 0 이면 전체의 것도 0 이라는 것을 같은 등식으로 얻는다. 이 항목의 (2)의 (ii)와 같은 논법이고, 이 항목은 1차 이상의 보통의 코호몰로지에서 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 유한 [[group|군]]이고 $e$가 그 항등원이며, $A$가 [[g-module|G-가군]]이고 $n$이 $1$ 이상인 정수라 하자. $A$는 유한집합이 아니어도 된다. $H^n$은 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이고 $\operatorname{res}$는 [[restriction-and-inflation|제한 사상과 팽창 사상]]의 것이다. $p$는 [[prime-number|소수]]이고, 실로우 $p$-부분군과 $\operatorname{Syl}_p(G)$는 [[sylow-subgroup|실로우 p-부분군]]의 것이다. [[first-sylow-theorem|실로우 제1 정리]]의 (3)에 의해 $\operatorname{Syl}_p(G)$는 공집합이 아니다. $p$가 $|G|$를 나누지 않아도 된다. 다음이 성립한다.

1. ($p$의 거듭제곱이 없애는 류) $P \in \operatorname{Syl}_p(G)$라 하자. $\xi \in H^n(G, A)$이고 $p^k \cdot \xi = 0$인 $0$ 이상인 정수 $k$가 있으며 $\operatorname{res}_P^G(\xi) = 0$이면 $\xi = 0$이다. 곧 제한 사상 $\operatorname{res}_P^G$는 $H^n(G, A)$의 부분군
   $$
   \begin{aligned}
   \{&\xi \in H^n(G, A) : \\
   &\ p^k \cdot \xi = 0 \text{인 } k \ge 0 \text{이 있다}\}
   \end{aligned}
   $$
   위에서 단사이다.
2. (모든 소인수) $|G|$를 나누는 소수 $q$마다 $P_q \in \operatorname{Syl}_q(G)$가 하나씩 주어졌다고 하자.
   - (i) $\xi \in H^n(G, A)$이고, $|G|$를 나누는 모든 소수 $q$에서 $\operatorname{res}_{P_q}^G(\xi) = 0$이면 $\xi = 0$이다.
   - (ii) $|G|$를 나누는 모든 소수 $q$에서 $H^n(P_q, A) = \{0\}$이면 $H^n(G, A) = \{0\}$이다.
3. (계수가 $p$의 거듭제곱으로 없어지는 경우) $0$ 이상인 정수 $k$가 있어 모든 $a \in A$에서 $p^k \cdot a = 0$이면, 모든 $P \in \operatorname{Syl}_p(G)$에서 $\operatorname{res}_P^G : H^n(G, A) \to H^n(P, A)$는 단사이다. 특히 $A$가 유한집합이고 $|A|$가 $p$의 거듭제곱이면 그렇다.
:::

:::english
Let $G$ be a finite group with identity $e$, $A$ a $G$-module and $n$ an integer with $n \ge 1$. $A$ need not be finite. $H^n$ is that of the entry on cohomology groups and $\operatorname{res}$ that of the entry on restriction and inflation. $p$ is a prime number, and Sylow $p$-subgroups and $\operatorname{Syl}_p(G)$ are those of the entry on Sylow $p$-subgroups. By (3) of the entry on the first Sylow theorem, $\operatorname{Syl}_p(G)$ is not empty. $p$ need not divide $|G|$. The following hold.

1. (Classes killed by a power of $p$) Let $P \in \operatorname{Syl}_p(G)$. If $\xi \in H^n(G, A)$, there is an integer $k \ge 0$ with $p^k \cdot \xi = 0$, and $\operatorname{res}_P^G(\xi) = 0$, then $\xi = 0$. In other words, the restriction map $\operatorname{res}_P^G$ is injective on the subgroup
   $$
   \begin{aligned}
   \{&\xi \in H^n(G, A) : \\
   &\ p^k \cdot \xi = 0 \text{ for some } k \ge 0\}
   \end{aligned}
   $$
   of $H^n(G, A)$.
2. (All prime divisors) Suppose that for each prime $q$ dividing $|G|$ one $P_q \in \operatorname{Syl}_q(G)$ is given.
   - (i) If $\xi \in H^n(G, A)$ and $\operatorname{res}_{P_q}^G(\xi) = 0$ for every prime $q$ dividing $|G|$, then $\xi = 0$.
   - (ii) If $H^n(P_q, A) = \{0\}$ for every prime $q$ dividing $|G|$, then $H^n(G, A) = \{0\}$.
3. (Coefficients killed by a power of $p$) If there is an integer $k \ge 0$ with $p^k \cdot a = 0$ for all $a \in A$, then $\operatorname{res}_P^G : H^n(G, A) \to H^n(P, A)$ is injective for every $P \in \operatorname{Syl}_p(G)$. This holds in particular if $A$ is finite and $|A|$ is a power of $p$.
:::

## 직관

실로우 $p$-부분군 $P$의 지표에는 $p$가 들어 있지 않습니다. $P$에 제한해서 $0$이 된 류는 여제한으로 되돌려 보면 지표를 곱해 $0$이 되는 류입니다. 그런데 그 류가 $p$의 거듭제곱을 곱해서도 $0$이 된다면, 서로소인 두 수가 모두 그 류를 없애므로 류는 처음부터 $0$입니다.

그래서 유한군의 코호몰로지에서 $p$에 관한 부분은 $P$만 보아도 놓치지 않습니다. 유한군의 $1$차 이상의 류는 모두 $|G|$를 곱하면 $0$이 되므로 소인수마다 나누어 볼 수 있고, 모든 소인수의 실로우 부분군에서 $0$이면 전체에서도 $0$입니다. $p$-군은 일반의 유한군보다 다루기 쉬우므로 이것은 실제로 계산을 줄여 줍니다.

제한이 단사라는 것이지 전사라는 것은 아닙니다. $P$의 류 가운데 $G$에서 온 것만 상에 들어 있습니다.

## 증명

:::idea
$\operatorname{cor}_P^G \circ \operatorname{res}_P^G$는 $[G : P]$를 곱하는 함수이고 $p \nmid [G : P]$이다.
:::

:::hint
$d \cdot \xi = 0$이고 $m \cdot \xi = 0$이며 $\gcd(d, m) = 1$이면 베주 항등식은 $\xi$에 대해 무엇을 말하는가?
:::

:::proof
**(1)** $m = [G : P]$라 하자. 실로우 $p$-부분군의 (2)에 의해 $p \nmid m$이므로, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(p^k, m) = 1$이다. [[corestriction|여제한 사상]]의 (2)에 의해
$$
\begin{aligned}
m \cdot \xi &= \operatorname{cor}_P^G(\operatorname{res}_P^G(\xi)) \\
&= \operatorname{cor}_P^G(0) = 0
\end{aligned}
$$
이다. [[bezout-identity|베주 항등식]]에 의해 $p^kx + my = 1$인 정수 $x$, $y$가 있으므로 $\xi = x \cdot (p^k \cdot \xi) + y \cdot (m \cdot \xi) = 0$이다.

진술의 집합이 부분군이라는 것은, $p^k \cdot \xi = 0$이고 $p^l \cdot \xi' = 0$이면 $p^{k+l} \cdot (\xi - \xi') = 0$이고 $p^0 \cdot 0 = 0$이기 때문이다. $\operatorname{res}_P^G$를 이 부분군에 제한한 준동형의 핵이 $\{0\}$이므로 단사이다.

**(2)** (i) [[group-order-annihilates-cohomology|유한군의 위수가 코호몰로지를 없앤다]]의 (2)에 의해 $|G| \cdot \xi = 0$이므로 $\xi$의 위수 $d$는 유한하고, [[order-of-an-element|원소의 위수]]의 (2)에 의해 $d \mid |G|$이다. $d \ge 2$라 가정하자. [[prime-factorization-exists|소인수분해의 존재]]에 의해 $d$를 나누는 소수 $q$가 있고, $q$는 $|G|$를 나눈다. (1)의 증명에서와 같이 $[G : P_q] \cdot \xi = 0$이므로 $d \mid [G : P_q]$이고 $q \mid [G : P_q]$이다. 이것은 실로우 $p$-부분군의 (2)와 모순이다. 따라서 $d = 1$이고 $\xi = 0$이다.

(ii) 이때 모든 $\xi \in H^n(G, A)$가 (i)의 조건을 만족한다.

**(3)** 군의 코호몰로지 군의 (5)에 의해 모든 $\xi \in H^n(G, A)$에서 $p^k \cdot \xi = 0$이므로 (1)의 부분군은 $H^n(G, A)$ 전체이다. $|A| = p^k$이면 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 모든 $a \in A$에서 $p^k \cdot a = 0$이다.
:::

## 예시와 반례

:::example[원소가 여섯인 순환군]
$G = \mathbb{Z}_6$이고 $A$가 자명한 가군 $\mathbb{Z}_2$라 합시다. $n \ge 1$이면 [[cyclic-group-cohomology-examples|유한 순환군의 코호몰로지의 계산]]의 (3)에 의해 $H^n(G, \mathbb{Z}_2)$의 원소는 $2$개입니다. $P = \{[0], [3]\}$은 원소가 둘인 순환군이므로 $H^n(P, \mathbb{Z}_2)$의 원소도 $2$개입니다. (3)에 의해 $\operatorname{res}_P^G$는 단사이므로 이 경우에는 동형사상입니다.
:::

:::counterexample[다른 소수의 실로우 부분군으로는 부족하다]
앞의 $G = \mathbb{Z}_6$, $A = \mathbb{Z}_2$에서 $Q = \{[0], [2], [4]\}$는 실로우 $3$-부분군입니다. $\gcd(2, 3) = 1$이므로 $n \ge 1$이면 $H^n(Q, \mathbb{Z}_2) = \{0\}$이고, $\operatorname{res}_Q^G$는 영 준동형입니다. $H^n(G, \mathbb{Z}_2) \ne \{0\}$이므로 단사가 아닙니다. (2)에서 모든 소인수를 살펴야 하는 까닭입니다.
:::

:::counterexample[제한은 전사가 아닐 수 있다]
$S_3$의 실로우 $3$-부분군 $P = \{e, \sigma, \sigma^2\}$과 자명한 가군 $\mathbb{Z}_3$에서, $H^1(S_3, \mathbb{Z}_3)$은 준동형 $S_3 \to \mathbb{Z}_3$ 전체의 군입니다. 호환은 위수가 $2$이므로 $0$으로 가고 호환들이 $S_3$을 생성하므로 이 군은 $\{0\}$입니다. 그러나 $H^1(P, \mathbb{Z}_3)$의 원소는 $3$개입니다.
:::

## 확인 질문

:::check[$p$가 $|G|$를 나누지 않으면 (1)은 무엇을 말하는가?]
$P = \{e\}$이고 $H^n(P, A) = \{0\}$이므로 $\operatorname{res}_P^G$는 영 준동형입니다. (1)은 $p$의 거듭제곱을 곱해 $0$이 되는 류가 $0$뿐이라는 말입니다. $|G| \cdot \xi = 0$이고 $\gcd(p^k, |G|) = 1$이라는 것에서도 나옵니다.
:::

:::check[$n = 0$이면 (2)의 (i)은 성립하는가?]
$|G| \ge 2$이면 성립하지만 다른 까닭에서입니다. $0$차의 제한 사상은 $A^G$를 $A^{P_q}$ 안에 넣는 단사이므로 실로우 부분군 하나로 충분합니다. $|G| = 1$이면 $|G|$를 나누는 소수가 없어 조건이 비어 있고, $A \ne \{0\}$이면 $0$차에서는 성립하지 않습니다. $n \ge 1$이면 $|G| = 1$일 때도 $H^n(G, A) = \{0\}$이므로 (2)는 참입니다.
:::
