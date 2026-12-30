---
title: 대칭군 S₃의 낮은 차수의 코호몰로지
title_en: Low-Degree Cohomology of the Symmetric Group S₃
aliases: [S₃의 코호몰로지, 원소가 여섯인 대칭군의 코호몰로지, cohomology of S3, cohomology of the symmetric group on three letters]
kind: proposition
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 대칭군 S₃이 자명하게 작용하는 ℤ₂와 ℤ₃을 계수로 하는 코호몰로지를 구한다. ℤ₂ 계수에서는 1차부터 모든 차수의 군이 원소를 두 개 갖고, 원소가 둘인 부분군으로의 제한이 동형사상이다. ℤ₃ 계수에서는 원소가 셋인 정규부분군에 제한한 류가 호환의 켤레로 부호가 바뀌어야 하므로 1차와 2차의 군이 0 이다.
requires: [group, symmetric-group, cycle-permutation, alternating-group, integers-modulo-n, sylow-subgroup, order-divides-group-order, g-module, cohomology-groups-of-a-group, group-order-annihilates-cohomology, low-degree-cocycles, extension-with-abelian-kernel, second-cohomology-classifies-extensions, periodicity-of-cyclic-group-cohomology, cyclic-group-cohomology-examples, restriction-and-inflation, conjugation-on-group-cohomology, restriction-to-sylow-subgroups, inflation-restriction-sequence]
proof: full
sources:
  - ref: class-field-theory-lean
    loc: "Functors/Corestriction.lean:341 (injects_to_sylowCoh); Functors/InflationRestriction.lean:121 (inflation_restriction_mono), 143 (inflation_restriction_exact)"
    checked: original
    note: "실로우 부분군으로의 제한이 단사라는 정리와 팽창과 제한의 완전열이 출처의 이 자리에 있다. 이 항목은 두 정리를 S₃ 과 그 부분군에 써서 계산한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$S_3$은 $\{1, 2, 3\}$ 위의 [[symmetric-group|대칭군]]이고, $e$는 그 항등원, $\sigma = (1\ 2\ 3)$, $\tau = (1\ 2)$는 [[cycle-permutation|순환치환]]이다. $A_3 = \{e, \sigma, \sigma^2\}$은 [[alternating-group|교대군]]의 (4)의 것이고 $S_3$의 정규부분군이다. $C = \{e, \tau\}$로 둔다. $\mathbb{Z}_2$와 $\mathbb{Z}_3$은 [[integers-modulo-n|법 n의 정수]]의 덧셈군이고 자명한 [[g-module|S₃-가군]]으로 본다. $H^n$은 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이고 $\operatorname{res}$와 $\operatorname{inf}$는 [[restriction-and-inflation|제한 사상과 팽창 사상]]의 것이다. 다음이 성립한다.

1. ($\mathbb{Z}_2$ 계수) $n \ge 1$인 모든 정수 $n$에서 $H^n(S_3, \mathbb{Z}_2)$의 원소는 $2$개이다. 두 사상
   $$
   \begin{aligned}
   &\operatorname{inf}_{S_3/A_3}^{S_3} : \\
   &\quad H^n(S_3/A_3, \mathbb{Z}_2) \to H^n(S_3, \mathbb{Z}_2), \\
   &\operatorname{res}_C^{S_3} : \\
   &\quad H^n(S_3, \mathbb{Z}_2) \to H^n(C, \mathbb{Z}_2)
   \end{aligned}
   $$
   는 동형사상이다.
2. ($\mathbb{Z}_3$ 계수)
   - (i) $H^1(A_3, \mathbb{Z}_3)$과 $H^2(A_3, \mathbb{Z}_3)$의 원소는 각각 $3$개이고, [[conjugation-on-group-cohomology|켤레가 코호몰로지에 하는 일]]의 $\tau_*$는 이 두 군에서 $\xi$를 $-\xi$로 보낸다.
   - (ii) $H^1(S_3, \mathbb{Z}_3) = \{0\}$이고 $H^2(S_3, \mathbb{Z}_3) = \{0\}$이다.
3. (확대) $S_3$의 자명한 가군 $\mathbb{Z}_3$에 의한 [[extension-with-abelian-kernel|확대]]는 모두 갈라진다. 단면을 갖는 $S_3$의 자명한 가군 $\mathbb{Z}_2$에 의한 확대는 동치를 같은 것으로 보면 정확히 둘이다.
:::

:::english
$S_3$ is the symmetric group on $\{1, 2, 3\}$, $e$ is its identity, and $\sigma = (1\ 2\ 3)$, $\tau = (1\ 2)$ are cycles. $A_3 = \{e, \sigma, \sigma^2\}$ is that of (4) of the entry on alternating groups, a normal subgroup of $S_3$. Put $C = \{e, \tau\}$. $\mathbb{Z}_2$ and $\mathbb{Z}_3$ are the additive groups of integers modulo $2$ and $3$, viewed as trivial $S_3$-modules. $H^n$ is that of the entry on cohomology groups, and $\operatorname{res}$ and $\operatorname{inf}$ are those of the entry on restriction and inflation. The following hold.

1. (Coefficients $\mathbb{Z}_2$) $H^n(S_3, \mathbb{Z}_2)$ has $2$ elements for every integer $n \ge 1$. The two maps
   $$
   \begin{aligned}
   &\operatorname{inf}_{S_3/A_3}^{S_3} : \\
   &\quad H^n(S_3/A_3, \mathbb{Z}_2) \to H^n(S_3, \mathbb{Z}_2), \\
   &\operatorname{res}_C^{S_3} : \\
   &\quad H^n(S_3, \mathbb{Z}_2) \to H^n(C, \mathbb{Z}_2)
   \end{aligned}
   $$
   are isomorphisms.
2. (Coefficients $\mathbb{Z}_3$)
   - (i) $H^1(A_3, \mathbb{Z}_3)$ and $H^2(A_3, \mathbb{Z}_3)$ have $3$ elements each, and the map $\tau_*$ of the entry on conjugation on group cohomology sends $\xi$ to $-\xi$ on both groups.
   - (ii) $H^1(S_3, \mathbb{Z}_3) = \{0\}$ and $H^2(S_3, \mathbb{Z}_3) = \{0\}$.
3. (Extensions) Every extension of $S_3$ by the trivial module $\mathbb{Z}_3$ splits. Up to equivalence there are exactly two extensions of $S_3$ by the trivial module $\mathbb{Z}_2$ which have a section.
:::

## 직관

$|S_3| = 6$이므로 코호몰로지에는 소수 $2$와 $3$에 관한 부분만 있습니다. 계수가 $\mathbb{Z}_2$이면 $3$에 관한 부분이 없으므로 정규부분군 $A_3$을 지워도 되고, 남는 것은 원소가 둘인 순환군의 계산입니다.

계수가 $\mathbb{Z}_3$이면 $A_3$에 제한해도 잃는 것이 없습니다. 그런데 $S_3$에서 온 류는 $S_3$의 원소로 켤레해도 그대로여야 합니다. $\tau$로 켤레하면 $\sigma$가 $\sigma^{-1}$이 되고, 그 결과 $1$차와 $2$차의 류는 모두 부호가 바뀝니다. 부호를 바꾸어도 그대로인 $\mathbb{Z}_3$의 원소는 $0$뿐입니다.

$1$차에서 부호가 바뀌는 것은 준동형의 성질이고, $2$차에서 바뀌는 것은 주기성의 동형사상이 생성원의 선택에 기대기 때문입니다. 생성원을 $\sigma$에서 $\sigma^2$으로 바꾸면 동형사상이 $2$배만큼 달라지고, $3$을 법으로 $2$는 $-1$과 같습니다.

## 증명

:::idea
(1)은 팽창 사상이 동형사상인 경우와 유한 순환군의 계산이다. (2)는 실로우 $3$-부분군으로의 제한이 단사라는 것과, 제한한 류가 $\tau_*$로 움직이지 않는다는 것을 함께 쓴다.
:::

:::hint
$\eta = \operatorname{res}(\xi)$이면 $\tau_*(\eta) = \eta$이다. $\tau_*(\eta) = -\eta$이기도 하면 $2 \cdot \eta$는 무엇인가? $3 \cdot \eta$는?
:::

:::hint
$2$차에서는 $P_\sigma a$에 $\tau_*$를 쓰면 다른 생성원으로 만든 $P_{\sigma^2}a$가 된다.
:::

:::proof
**(1)** $|A_3| = 3$이고, $a$를 $3 \cdot a = a$로 보내는 함수는 $\mathbb{Z}_2$에서 전단사이다. 작용이 자명하므로 $\mathbb{Z}_2^{A_3} = \mathbb{Z}_2$이다. [[inflation-restriction-sequence|팽창–제한 완전열]]의 (3)에 의해 $n \ge 1$에서 팽창 사상은 동형사상이다. 교대군의 (2)에 의해 $S_3/A_3$은 원소가 $2$개인 군이고, [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 순환군이다. [[cyclic-group-cohomology-examples|유한 순환군의 코호몰로지의 계산]]의 (3)에 의해 $n \ge 1$이면 $H^n(S_3/A_3, \mathbb{Z}_2)$와 $H^n(C, \mathbb{Z}_2)$는 원소가 각각 $2$개이다.

$|S_3| = 2 \cdot 3$이므로 $C$는 $S_3$의 [[sylow-subgroup|실로우 2-부분군]]이다. [[restriction-to-sylow-subgroups|실로우 부분군으로의 제한]]의 (3)에 의해 $\operatorname{res}_C^{S_3}$은 단사이고, 양쪽의 원소가 $2$개이므로 동형사상이다.

**(2)** (i) 원소의 개수는 유한 순환군의 코호몰로지의 계산의 (3)이다. $\tau\sigma\tau^{-1} = (2\ 1\ 3) = \sigma^{-1}$이고 $\tau^{-1} = \tau$이므로, 모든 $x \in A_3$에서 $\tau^{-1}x\tau = x^{-1}$이다.

$1$차에서 류는 [[low-degree-cocycles|낮은 차수의 코사이클]]의 (4)에 의해 준동형 $\psi : A_3 \to \mathbb{Z}_3$의 류이고, 켤레가 코호몰로지에 하는 일의 (7)에 의해 $\tau_*[\psi]$는 $x$를 $\psi(x^{-1}) = -\psi(x)$로 보내는 준동형의 류이다. 곧 $\tau_*[\psi] = -[\psi]$이다.

$2$차를 보자. [[periodicity-of-cyclic-group-cohomology|순환군 코호몰로지의 주기성]]의 (3)의 (i)에 의해 $H^2(A_3, \mathbb{Z}_3)$의 모든 원소는 $a \in \mathbb{Z}_3$에 대한 $[P_\sigma a]$이다. 생성원 $\sigma$에 대한 $P_\sigma a$는, $0 \le i, l \le 2$일 때 $(\sigma^i, \sigma^l)$에서 $i + l \ge 3$이면 $a$이고 아니면 $0$이다. $\rho = \sigma^2 = \sigma^{-1}$도 $A_3$의 생성원이다. $\tau_*[P_\sigma a]$를 나타내는 코사이클의 $(\rho^i, \rho^l)$에서의 값은
$$
\begin{aligned}
&\tau\,(P_\sigma a)(\tau^{-1}\rho^i\tau, \tau^{-1}\rho^l\tau) \\
&\quad = (P_\sigma a)(\sigma^i, \sigma^l)
\end{aligned}
$$
이고, 이것은 $(P_\rho a)(\rho^i, \rho^l)$이다. 따라서 $\tau_*[P_\sigma a] = [P_\rho a]$이다. 주기성의 (4)를 $k = 2$에 쓰면 $[P_\sigma a] = 2 \cdot [P_\rho a]$이다. 양변에 $2$를 곱하고, 군의 코호몰로지 군의 (5)에 의해 $H^2(A_3, \mathbb{Z}_3)$에서 $3$을 곱하면 $0$이라는 것을 쓰면
$$
\begin{aligned}
[P_\rho a] &= 4 \cdot [P_\rho a] = 2 \cdot [P_\sigma a] \\
&= -[P_\sigma a]
\end{aligned}
$$
이다. 곧 $\tau_*[P_\sigma a] = -[P_\sigma a]$이다.

(ii) $n$이 $1$이나 $2$이고 $\xi \in H^n(S_3, \mathbb{Z}_3)$이라 하자. $\eta = \operatorname{res}_{A_3}^{S_3}(\xi)$라 하면 켤레가 코호몰로지에 하는 일의 (6)과 $\tau A_3\tau^{-1} = A_3$에 의해 $\tau_*(\eta) = \eta$이다. (i)에 의해 $\tau_*(\eta) = -\eta$이므로 $2 \cdot \eta = 0$이고, $3 \cdot \eta = 0$이므로 $\eta = 3 \cdot \eta - 2 \cdot \eta = 0$이다. $A_3$은 $S_3$의 실로우 $3$-부분군이고 $|\mathbb{Z}_3| = 3$이므로, 실로우 부분군으로의 제한의 (3)에 의해 $\xi = 0$이다.

**(3)** $S_3$이 유한군이므로 모든 확대가 단면을 갖는다. 앞의 주장은 (2)의 (ii)와 [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (4)이고, 뒤의 주장은 (1)과 그 항목의 (5)이다.
:::

## 예시와 반례

:::example[ℤ₂ 에 의한 두 확대]
$S_3$의 자명한 가군 $\mathbb{Z}_2$에 의한 확대 가운데 하나는 갈라지는 $\mathbb{Z}_2 \times S_3$입니다. 다른 하나는 $H^2(S_3/A_3, \mathbb{Z}_2)$의 $0$이 아닌 류를 팽창한 것입니다. 그 류의 확대는 갈라지지 않는 $1 \to \mathbb{Z}_2 \to \mathbb{Z}_4 \to \mathbb{Z}_2 \to 1$이므로, 제한 사상과 팽창 사상의 (6)의 (ii)에 의해 가운데 군은 $(x, g) \in \mathbb{Z}_4 \times S_3$ 가운데 $x$가 홀수의 류인 것과 $g$가 홀치환인 것이 함께 일어나는 쌍 전체입니다. 이 군의 원소는 $12$개이고 $([1], \tau)$의 위수는 $4$입니다.
:::

:::counterexample[부호로 작용하면 달라진다]
$S_3$이 $\mathbb{Z}_3$에 짝치환은 $a$를 $a$로, 홀치환은 $a$를 $-a$로 보내며 작용한다고 합시다. $f(\sigma) = [1]$, $f(\tau) = [0]$인 교차 준동형이 있습니다. $0 \le i \le 2$일 때 $f(\sigma^i) = f(\sigma^i\tau) = [i]$로 정하면 됩니다. $a \in \mathbb{Z}_3$이 주는 $1$-코경계는 $\sigma$에서 $\sigma a - a = 0$이므로 $f$는 코경계가 아닙니다. 따라서 이 작용에서는 $1$차 코호몰로지 군이 $\{0\}$이 아닙니다. (2)에서 작용이 자명하다는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$H^1(S_3, \mathbb{Z}_3) = \{0\}$을 제한 사상 없이 보일 수 있는가?]
작용이 자명하므로 $H^1(S_3, \mathbb{Z}_3)$은 준동형 $S_3 \to \mathbb{Z}_3$ 전체의 군입니다. 호환은 위수가 $2$이므로 $2 \cdot a = 0$인 $a$로 가야 하고, 그런 $a \in \mathbb{Z}_3$은 $0$뿐입니다. $S_3$의 모든 원소는 호환의 곱이므로 준동형은 $0$뿐입니다.
:::

:::check[$A$가 유한집합이고 $\gcd(6, |A|) = 1$이면 $n \ge 1$에서 $H^n(S_3, A)$는 무엇인가?]
작용이 무엇이든 $\{0\}$입니다. 유한군의 위수가 코호몰로지를 없앤다는 정리의 (3)의 (i)입니다.
:::
