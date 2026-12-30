---
title: 유한 순환군의 코호몰로지의 계산
title_en: Computing the Cohomology of Finite Cyclic Groups
aliases: [자명한 계수의 순환군 코호몰로지, 정수 계수의 순환군 코호몰로지, 부호를 바꾸는 작용의 코호몰로지, cohomology of cyclic groups with trivial coefficients]
kind: proposition
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 유한 순환군이 자명하게 작용하는 가군, 특히 정수와 법 m의 정수의 군에서 1차부터 모든 차수의 코호몰로지를 구한다. 원소가 둘인 군이 부호를 바꾸는 작용도 다룬다. 끝으로 순환군이 아닌 군에서는 1차와 3차가 다를 수 있음을 ℤ₂ × ℤ₂ 에서 보인다.
requires: [periodicity-of-cyclic-group-cohomology, tate-groups-in-degrees-zero-and-minus-one, cyclic-subgroup, g-module, invariants-and-norm-map, cohomology-groups-of-a-group, integers-modulo-n, greatest-common-divisor, torsion-subsets-of-abelian-groups, subgroups-of-cyclic-groups, quotient-group, classification-of-cyclic-groups, cohomology-with-integer-coefficients, low-degree-cocycles, external-direct-product]
proof: full
sources:
  - ref: class-field-theory-lean
    loc: "FiniteCyclic/UpDown.lean:494 (evenTrivialInt), 504 (isZero_odd_trivial_of_isAddTorsionFree); TateCohomology.lean:184 (zeroIsoOfIsTrivial), 200 (negOneIsoOfIsTrivial)"
    checked: original
    note: "(2)는 출처의 두 진술이다. 출처의 홀수 차수의 진술은 꼬임이 없는 자명한 가군에 대한 것이다. (1)은 출처의 자명한 가군의 0차와 −1차의 꼴을 주기성으로 옮긴 것이다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.4절, Proposition 2.14, Proposition 2.15 pp.21–22; 3.3절 p.28"
    checked: original
    note: "(5)는 출처의 2차 정수 계수 코호몰로지와 ℚ/ℤ 계수 1차 코호몰로지를 잇는 연결 준동형을 한 차수 올려 쓴 계산이다. 출처의 Proposition 2.15 는 순환군만 다룬다. 예시 '유리수를 정수로 나눈 계수'의 1차는 출처가 p.28 에서 Hom(G, ℚ/ℤ) 를 생성원에서의 값으로 (1/n)ℤ/ℤ 와 같게 보는 것과 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 유한군인 [[cyclic-subgroup|순환군]]이고 $n = |G|$라 하자. [[g-module|G-가군]]과 자명한 $G$-가군은 그 항목의 것이고, $H^q(G, A)$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이다. $\mathbb{Z}_m$은 [[integers-modulo-n|법 n의 정수]]의 덧셈군이고 $\gcd$는 [[greatest-common-divisor|최대공약수]]이다. 정수 $k$와 아벨군 $A$에 대하여 $kA = \{k \cdot a : a \in A\}$로 쓴다. 다음이 성립한다.

1. (자명한 작용) $A$가 자명한 $G$-가군이라 하자. $q \ge 2$가 짝수이면 $H^q(G, A) \cong A/nA$이고, $q \ge 1$이 홀수이면 $H^q(G, A) \cong \{a \in A : n \cdot a = 0\}$이다.
2. (정수) $G$가 $\mathbb{Z}$에 자명하게 작용한다고 하자. $q \ge 2$가 짝수이면 $H^q(G, \mathbb{Z}) \cong \mathbb{Z}_n$이고, $q \ge 1$이 홀수이면 $H^q(G, \mathbb{Z}) = \{0\}$이다.
3. (법 $m$의 정수) $m$이 자연수이고 $G$가 $\mathbb{Z}_m$에 자명하게 작용한다고 하자. $d = \gcd(m, n)$이면 $q \ge 1$인 모든 정수 $q$에서 $H^q(G, \mathbb{Z}_m) \cong \mathbb{Z}_d$이다.
4. (부호를 바꾸는 작용) $G = \{e, \sigma\}$가 원소가 둘인 군이고 $A$가 모든 $a \in A$에서 $\sigma a = -a$인 $G$-가군이라 하자. $q \ge 2$가 짝수이면 $H^q(G, A) \cong \{a \in A : 2 \cdot a = 0\}$이고, $q \ge 1$이 홀수이면 $H^q(G, A) \cong A/2A$이다.
5. (순환군이 아닌 군) $V = \mathbb{Z}_2 \times \mathbb{Z}_2$가 [[external-direct-product|두 군의 직곱]]이고 $\mathbb{Z}$에 자명하게 작용하면, $H^1(V, \mathbb{Z}) = \{0\}$이고 $H^3(V, \mathbb{Z}) \ne \{0\}$이다.
:::

:::english
Let $G$ be a finite cyclic group and let $n = |G|$. $G$-modules and trivial $G$-modules are those of their own entry, and $H^q(G, A)$ is that of the entry on cohomology groups. $\mathbb{Z}_m$ is the additive group of the integers modulo $m$, and $\gcd$ is the greatest common divisor. For an integer $k$ and an abelian group $A$ write $kA = \{k \cdot a : a \in A\}$. The following hold.

1. (Trivial action) Let $A$ be a trivial $G$-module. If $q \ge 2$ is even, then $H^q(G, A) \cong A/nA$, and if $q \ge 1$ is odd, then $H^q(G, A) \cong \{a \in A : n \cdot a = 0\}$.
2. (The integers) Let $G$ act trivially on $\mathbb{Z}$. If $q \ge 2$ is even, then $H^q(G, \mathbb{Z}) \cong \mathbb{Z}_n$, and if $q \ge 1$ is odd, then $H^q(G, \mathbb{Z}) = \{0\}$.
3. (The integers modulo $m$) Let $m$ be a natural number and let $G$ act trivially on $\mathbb{Z}_m$. If $d = \gcd(m, n)$, then $H^q(G, \mathbb{Z}_m) \cong \mathbb{Z}_d$ for every integer $q \ge 1$.
4. (The sign action) Let $G = \{e, \sigma\}$ be a group with two elements and let $A$ be a $G$-module with $\sigma a = -a$ for all $a \in A$. If $q \ge 2$ is even, then $H^q(G, A) \cong \{a \in A : 2 \cdot a = 0\}$, and if $q \ge 1$ is odd, then $H^q(G, A) \cong A/2A$.
5. (A group that is not cyclic) If $V = \mathbb{Z}_2 \times \mathbb{Z}_2$ is the direct product of two groups and acts trivially on $\mathbb{Z}$, then $H^1(V, \mathbb{Z}) = \{0\}$ and $H^3(V, \mathbb{Z}) \ne \{0\}$.
:::

## 직관

주기성 덕분에 계산할 것은 두 가지뿐입니다. 짝수 차수에서는 불변원을 노름으로 나누고, 홀수 차수에서는 노름이 $0$인 원소를 $\sigma a - a$로 나눕니다.

자명한 작용이면 모든 원소가 불변원이고, 노름은 $n$배이며, $\sigma a - a$는 모두 $0$입니다. 그러므로 짝수 차수는 "$n$배로 만들 수 없는 만큼", 홀수 차수는 "$n$배하면 사라지는 만큼"입니다. $\mathbb{Z}$에는 $n$배해서 사라지는 원소가 $0$뿐이므로 홀수 차수가 모두 비고, 짝수 차수에는 $\mathbb{Z}_n$이 되풀이됩니다. $\mathbb{Q}/\mathbb{Z}$에서는 거꾸로입니다. 모든 원소가 어떤 원소의 $n$배이므로 짝수 차수가 비고, 홀수 차수에 원소가 $n$개 남습니다.

부호를 바꾸는 작용에서는 역할이 뒤집힙니다. 노름이 언제나 $a - a = 0$이고 $\sigma a - a = -2a$이므로, 이번에는 홀수 차수가 "$2$배로 만들 수 없는 만큼"입니다.

모든 유한군에서 이렇게 되풀이되지는 않습니다. $\mathbb{Z}_2 \times \mathbb{Z}_2$에서는 $1$차가 비어 있어도 $3$차가 비어 있지 않습니다.

## 증명

:::idea
주기성으로 짝수 차수를 $\hat{H}^0$으로, 홀수 차수를 $\hat{H}^{-1}$로 바꾸고 불변원과 노름을 적는다. (5)는 $\mathbb{Q}/\mathbb{Z}$ 계수의 $2$-코사이클 가운데 대칭이 아닌 것을 찾아 차수를 하나 올린다.
:::

:::hint
아벨군이 자명하게 작용할 때 $2$-코경계 $c(h) - c(gh) + c(g)$에서 $g$와 $h$를 바꾸면 어떻게 되는가?
:::

:::proof
$q \ge 2$가 짝수이면 $H^q(G, A) \cong \hat{H}^0(G, A)$이고 $q \ge 1$이 홀수이면 $H^q(G, A) \cong \hat{H}^{-1}(G, A)$라는 것은 [[periodicity-of-cyclic-group-cohomology|순환군 코호몰로지의 주기성]]의 (3)이다. $\hat{H}^0$과 $\hat{H}^{-1}$은 [[tate-groups-in-degrees-zero-and-minus-one|0차와 −1차의 테이트 코호몰로지 군]]의 것이다.

**(1)** 그 항목의 (3)의 (ii)에 의해 $\hat{H}^0(G, A) = A/nA$이고 $\hat{H}^{-1}(G, A) \cong \{a \in A : n \cdot a = 0\}$이다.

**(2)** (1)을 $A = \mathbb{Z}$에 쓴다. [[quotient-group|몫군]]의 (6)에 의해 $\mathbb{Z}/n\mathbb{Z} = \mathbb{Z}_n$이고, $n \ge 1$이므로 $n \cdot a = 0$인 정수 $a$는 $0$뿐이다.

**(3)** [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 (6)에 의해 $\{a \in \mathbb{Z}_m : n \cdot a = 0\}$의 원소는 $d$개이고, 그 (3)에 의해 $n\mathbb{Z}_m$의 원소는 $m/d$개이다. 따라서 $\mathbb{Z}_m/n\mathbb{Z}_m$의 원소도 몫군의 (5)에 의해 $d$개이다. [[subgroups-of-cyclic-groups|순환군의 부분군]]의 (1)과 몫군의 (4)에 의해 두 군은 순환군이므로, [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 모두 $\mathbb{Z}_d$와 동형이다.

**(4)** $\sigma a = a$인 것은 $2 \cdot a = 0$이라는 것이고, [[invariants-and-norm-map|불변원과 노름 사상]]의 (4)에 의해 $A^G = \{a \in A : 2 \cdot a = 0\}$, $\operatorname{Nm}_G(a) = a + \sigma a = 0$, $I_GA = \{-2 \cdot a : a \in A\} = 2A$이다. 따라서 $\hat{H}^0(G, A) = A^G/\{0\} \cong A^G$이고 $\hat{H}^{-1}(G, A) = A/2A$이다.

**(5)** 첫 등식은 [[cohomology-with-integer-coefficients|정수 계수의 코호몰로지]]의 (2)이다. $V$가 $\mathbb{Q}/\mathbb{Z}$에 자명하게 작용한다고 하면 같은 항목의 (3)에 의해 $H^3(V, \mathbb{Z}) \cong H^2(V, \mathbb{Q}/\mathbb{Z})$이다. 정수 $a$, $b$, $c$, $d$에 대하여
$$
f(([a], [b]), ([c], [d])) = \frac{bc}{2} + \mathbb{Z}
$$
로 정하자. $b$나 $c$를 $2$를 법으로 합동인 정수로 바꾸면 $bc$는 짝수만큼 달라지므로 $f$는 잘 정의된다. $f$는 한 변수를 고정하면 다른 변수에 대하여 준동형이다. 따라서 $V$의 곱을 $gh$로 쓰면 모든 $g, h, k \in V$에서
$$
\begin{aligned}
&f(h, k) + f(g, hk) \\
&\quad = f(h, k) + f(g, h) + f(g, k) \\
&\quad = f(gh, k) + f(g, h)
\end{aligned}
$$
이고, [[low-degree-cocycles|낮은 차수의 코사이클]]의 (2)에 의해 $f \in Z^2(V, \mathbb{Q}/\mathbb{Z})$이다.

$f$가 $2$-코경계라 하자. 같은 (2)에 의해 $f(g, h) = c(h) - c(gh) + c(g)$인 함수 $c$가 있고, $V$가 아벨군이므로 $f(g, h) = f(h, g)$이다. 그러나 $g = ([0], [1])$, $h = ([1], [0])$이면 $f(g, h) = \frac{1}{2} + \mathbb{Z} \ne 0$이고 $f(h, g) = 0$이다. 이것은 모순이다. 따라서 $H^2(V, \mathbb{Q}/\mathbb{Z}) \ne \{0\}$이고 $H^3(V, \mathbb{Z}) \ne \{0\}$이다.
:::

## 예시와 반례

:::example[원소가 넷인 순환군]
$|G| = 4$이고 자명하게 작용할 때 $1$차, $2$차, $3$차, $4$차의 원소의 개수는 다음과 같습니다.

| 계수 | 1차 | 2차 | 3차 | 4차 |
|---|---|---|---|---|
| $\mathbb{Z}$ | 1 | 4 | 1 | 4 |
| $\mathbb{Z}_2$ | 2 | 2 | 2 | 2 |
| $\mathbb{Z}_3$ | 1 | 1 | 1 | 1 |
| $\mathbb{Z}_6$ | 2 | 2 | 2 | 2 |
| $\mathbb{Z}_8$ | 4 | 4 | 4 | 4 |

$\mathbb{Z}_3$에서 모두 $1$인 것은 $\gcd(3, 4) = 1$이기 때문입니다.
:::

:::example[유리수를 정수로 나눈 계수]
$G$가 $\mathbb{Q}/\mathbb{Z}$에 자명하게 작용한다고 합시다. $q + \mathbb{Z} = n \cdot (q/n + \mathbb{Z})$이므로 $n(\mathbb{Q}/\mathbb{Z}) = \mathbb{Q}/\mathbb{Z}$이고, $0$보다 큰 짝수 차수의 군은 $\{0\}$입니다. $n \cdot (q + \mathbb{Z}) = 0$인 것은 $nq$가 정수라는 것이므로 홀수 차수의 군은 $1/n + \mathbb{Z}$가 생성하는 원소 $n$개의 순환군과 동형입니다. (2)와 한 차수 어긋난 모양입니다.
:::

:::example[부호를 바꾸는 작용에서 정수와 법 m의 정수]
$G = \{e, \sigma\}$가 $\mathbb{Z}$에 $\sigma a = -a$로 작용하면 홀수 차수의 군은 $\mathbb{Z}/2\mathbb{Z}$, $0$보다 큰 짝수 차수의 군은 $\{0\}$입니다. 자명한 작용일 때와 홀짝이 바뀝니다. $\mathbb{Z}_m$에 같은 식으로 작용하면 $m$이 홀수일 때 $1$차부터 모두 $\{0\}$이고, $m$이 짝수일 때 $1$차부터 모두 원소가 $2$개입니다. $\mathbb{Z}_2$에서는 $-a = a$이므로 (3)과 (4)가 같은 가군을 말하고, 두 답이 같습니다.
:::

:::counterexample[같은 아벨군에 다른 작용을 준 가군]
원소가 둘인 군 $G$가 $\mathbb{Z}$에 작용하는 방법은 자명한 것과 부호를 바꾸는 것, 둘입니다. 자명한 작용이면 $H^2(G, \mathbb{Z})$의 원소가 $2$개이고 부호를 바꾸면 $1$개입니다. 군과 아벨군이 같아도 작용이 다르면 코호몰로지가 다를 수 있습니다.
:::

## 확인 질문

:::check[$G$가 원소가 $6$개인 순환군이고 $\mathbb{Z}_4$에 자명하게 작용하면 $H^5(G, \mathbb{Z}_4)$의 원소는 몇 개인가?]
$\gcd(4, 6) = 2$이므로 (3)에 의해 $2$개입니다.
:::

:::check[$G$가 유한 순환군이고 자명하게 작용할 때, $q \ge 1$인 모든 $q$에서 $H^q(G, \mathbb{Z}) = \{0\}$이면 $G$는?]
$G = \{e\}$입니다. (2)에 의해 $H^2(G, \mathbb{Z}) \cong \mathbb{Z}_n$이므로 $n = 1$입니다.
:::
