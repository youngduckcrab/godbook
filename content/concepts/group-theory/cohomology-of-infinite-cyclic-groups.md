---
title: 무한 순환군의 코호몰로지
title_en: Cohomology of Infinite Cyclic Groups
aliases: [정수의 군의 코호몰로지, 무한 순환군의 2차 코호몰로지는 0, cohomology of the integers, cohomology of infinite cyclic groups]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 무한 순환군의 코호몰로지는 0차와 1차에만 남는다. 0차는 생성원이 움직이지 않는 원소이고, 1차는 가군을 생성원 빼기 1 의 상으로 나눈 몫이며, 2차부터는 계수가 무엇이든 0이다. 까닭은 함수로 만든 쌍대유도 가군에서 생성원 빼기 1 이 전사라는 것이다.
requires: [cyclic-subgroup, g-module, invariants-and-norm-map, cohomology-groups-of-a-group, coinduced-module-of-functions, first-cohomology-of-a-cyclic-group, order-of-cyclic-subgroup, dimension-shifting]
proof: full
sources:
  - ref: class-field-theory-lean
    loc: "Functors/UpDown.lean:62–89 (up, upSES, shortExact_upSES), 116–122 (δ_up_isIso, δUpIso)"
    checked: original
    note: "이 항목은 출처의 차원 이동을 무한 순환군에 쓴 것이다. (2)의 방정식을 풀어 A↑ 의 1차 코호몰로지가 0 임을 보이고, 차원 이동으로 2차부터의 소멸을 이끌어 낸다. 출처의 up M 은 이 사이트의 차원 이동의 A↑ 에 해당한다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.4절, Proposition 2.17 의 증명 p.23"
    checked: original
    note: "출처는 σ 로 생성되는 유한 순환군에서 0 → M^G → M → M → M_G → 0(가운데는 σ − 1)이 완전하다고 적는다. 이 완전열은 무한 순환군에서도 같고, (1)은 그 양 끝이 H⁰ 과 H¹ 이라는 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 무한군인 [[cyclic-subgroup|순환군]]이고 $\sigma$가 그 생성원, $e$가 항등원이며 $A$가 [[g-module|G-가군]]이라 하자. 각 $a \in A$를 $\sigma a - a$로 보내는 군 준동형 $\sigma - 1 : A \to A$와 불변원의 군 $A^G$는 [[invariants-and-norm-map|불변원과 노름 사상]]의 것이다. $H^n(G, A)$와 $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이고, $M_G(D)$는 [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]의 것이다. $M_G(D)$에서도 $\sigma - 1$은 각 $f$를 $\sigma f - f$로 보내는 함수이다.

다음이 성립한다.

1. (0차와 1차) $H^0(G, A) \cong A^G = \operatorname{Ker}(\sigma - 1)$이다. $[f]$를 $f(\sigma) + (\sigma - 1)(A)$로 보내는 함수는 동형사상
   $$
   H^1(G, A) \to A/(\sigma - 1)(A)
   $$
   이고, $a \in A$마다 $f(\sigma) = a$인 $f \in Z^1(G, A)$가 정확히 하나 있다.
2. (함수의 가군) $D$가 덧셈 표기로 쓰는 아벨군이고 $k \in M_G(D)$라 하자. $\sigma f - f = k$이고 $f(e) = 0$인 $f \in M_G(D)$가 정확히 하나 있고, 그 값은 $i \ge 0$인 정수와 $i < 0$인 정수에서 차례로
   $$
   \begin{aligned}
   f(\sigma^i) &= \sum_{j=0}^{i-1} k(\sigma^j), \\
   f(\sigma^i) &= -\sum_{j=i}^{-1} k(\sigma^j)
   \end{aligned}
   $$
   이다. 따라서 $\sigma - 1 : M_G(D) \to M_G(D)$는 전사이다.
3. (2차부터 사라진다) $n \ge 2$인 모든 정수 $n$에서 $H^n(G, A) = \{0\}$이다.
4. (자명한 작용) $A$가 자명한 $G$-가군이면 $H^0(G, A) \cong A$이고 $H^1(G, A) \cong A$이다.
:::

:::english
Let $G$ be an infinite cyclic group with generator $\sigma$ and identity element $e$, and let $A$ be a $G$-module. The group homomorphism $\sigma - 1 : A \to A$ sending $a \in A$ to $\sigma a - a$ and the group of invariants $A^G$ are those of the entry on invariants. $H^n(G, A)$ and $[f]$ are those of the entry on cohomology groups, and $M_G(D)$ is that of the entry on the coinduced module of functions. On $M_G(D)$ too, $\sigma - 1$ is the function sending $f$ to $\sigma f - f$.

The following hold.

1. (Degrees 0 and 1) $H^0(G, A) \cong A^G = \operatorname{Ker}(\sigma - 1)$. The function sending $[f]$ to $f(\sigma) + (\sigma - 1)(A)$ is an isomorphism
   $$
   H^1(G, A) \to A/(\sigma - 1)(A),
   $$
   and for each $a \in A$ there is exactly one $f \in Z^1(G, A)$ with $f(\sigma) = a$.
2. (Modules of functions) Let $D$ be an abelian group written additively and let $k \in M_G(D)$. There is exactly one $f \in M_G(D)$ with $\sigma f - f = k$ and $f(e) = 0$, and its values for integers $i \ge 0$ and for integers $i < 0$ are respectively
   $$
   \begin{aligned}
   f(\sigma^i) &= \sum_{j=0}^{i-1} k(\sigma^j), \\
   f(\sigma^i) &= -\sum_{j=i}^{-1} k(\sigma^j).
   \end{aligned}
   $$
   Hence $\sigma - 1 : M_G(D) \to M_G(D)$ is surjective.
3. (Vanishing from degree 2 on) $H^n(G, A) = \{0\}$ for all integers $n \ge 2$.
4. (Trivial action) If $A$ is a trivial $G$-module, then $H^0(G, A) \cong A$ and $H^1(G, A) \cong A$.
:::

## 직관

무한 순환군의 원소는 $\dots, \sigma^{-1}, e, \sigma, \sigma^2, \dots$처럼 양쪽으로 끝없이 늘어선 점들입니다. $\sigma f - f = k$라는 방정식은 이웃한 두 점에서 $f$의 값의 차를 정해 줍니다. 한 점에서 값을 정하면 차를 차례로 더하거나 빼서 나머지 값을 모두 정할 수 있고, 되돌아오는 길이 없으므로 앞뒤가 맞지 않을 일도 없습니다. 유한 순환군에서는 한 바퀴를 돌아 처음 점으로 돌아오기 때문에 $k$의 값의 합이 $0$이어야 한다는 조건이 붙습니다.

이 차이가 $2$차부터의 코호몰로지를 없앱니다. $1$차 코호몰로지는 $\sigma - 1$이 전사에서 얼마나 모자라는지를 재는데, 차원 이동으로 $A$의 $2$차를 $A^{\uparrow}$의 $1$차로 옮기면 $A^{\uparrow}$에서는 $\sigma - 1$이 전사입니다.

## 증명

:::idea
$M_G(A)$에서 $\sigma - 1$이 전사이면 그 몫 $A^{\uparrow}$에서도 전사이다. 그러면 (1)에 의해 $H^1(G, A^{\uparrow}) = \{0\}$이고 차원 이동에 의해 $H^2(G, A) = \{0\}$이다. $A$가 아무 $G$-가군이므로 귀납법을 쓸 수 있다.
:::

:::hint
$\sigma f - f = k$를 $\sigma^i$에서 읽으면 $f(\sigma^{i+1}) - f(\sigma^i) = k(\sigma^i)$이다. $f(e) = 0$에서 시작하여 $i$를 늘려 가고, 또 줄여 간다.
:::

:::proof
**(1)** 군의 코호몰로지 군의 (2)에 의해 $H^0(G, A) \cong A^G$이고, 불변원과 노름 사상의 (4)에 의해 $A^G = \operatorname{Ker}(\sigma - 1)$이다. 나머지는 [[first-cohomology-of-a-cyclic-group|순환군의 1차 코호몰로지]]의 (2)이다.

**(2)** [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (5)에 의해 $G$의 원소마다 그것과 같은 $\sigma^i$인 정수 $i$가 정확히 하나 있다. 따라서 주어진 식은 함수 $f : G \to D$를 정하고, $i = 0$에서 빈 합이므로 $f(e) = 0$이다. $(\sigma f)(\sigma^i) = f(\sigma^{i+1})$이므로 모든 정수 $i$에서
$$
f(\sigma^{i+1}) - f(\sigma^i) = k(\sigma^i)
$$
임을 보이면 된다. $i \ge 0$이면 $\sum_{j=0}^{i} k(\sigma^j)$에서 $\sum_{j=0}^{i-1} k(\sigma^j)$를 뺀 것이므로 성립한다. $i = -1$이면 왼쪽은 $0 + k(\sigma^{-1})$이다. $i \le -2$이면 왼쪽은 $-\sum_{j=i+1}^{-1} k(\sigma^j) + \sum_{j=i}^{-1} k(\sigma^j) = k(\sigma^i)$이다.

$f'$도 $\sigma f' - f' = k$이고 $f'(e) = 0$이라 하자. $f_0 = f - f'$은 모든 정수 $i$에서 $f_0(\sigma^{i+1}) = f_0(\sigma^i)$이고 $f_0(e) = 0$이므로, $i$를 $0$에서 하나씩 늘리는 귀납법과 하나씩 줄이는 귀납법에 의해 모든 값이 $0$이다. 따라서 $f = f'$이다.

**(3)** "모든 $G$-가군 $A$에서 $H^n(G, A) = \{0\}$이다"를 $n \ge 2$에 대한 귀납법으로 보인다. $A$가 $G$-가군이라 하고 [[dimension-shifting|차원 이동]]의 $A^{\uparrow}$와 $\pi_A : M_G(A) \to A^{\uparrow}$를 쓴다. 그 (2)에 의해 $n \ge 2$이면 $H^n(G, A) \cong H^{n-1}(G, A^{\uparrow})$이다.

$n = 2$라 하자. $\xi \in A^{\uparrow}$이면 $\xi = \pi_A(k)$인 $k \in M_G(A)$가 있고, (2)에 의해 $\sigma f - f = k$인 $f \in M_G(A)$가 있다. $\pi_A$는 $G$-준동형이므로 $\sigma\pi_A(f) - \pi_A(f) = \xi$이다. 곧 $(\sigma - 1)(A^{\uparrow}) = A^{\uparrow}$이고, (1)에 의해 $H^1(G, A^{\uparrow}) = \{0\}$이다. 따라서 $H^2(G, A) = \{0\}$이다.

$n \ge 3$이고 $n - 1$에서 성립한다고 하자. $A^{\uparrow}$도 $G$-가군이므로 귀납 가정에 의해 $H^{n-1}(G, A^{\uparrow}) = \{0\}$이고, 따라서 $H^n(G, A) = \{0\}$이다.

**(4)** 작용이 자명하면 $\sigma - 1$은 값이 $0$뿐인 함수이므로 $\operatorname{Ker}(\sigma - 1) = A$이고 $(\sigma - 1)(A) = \{0\}$이다. (1)을 쓰면 된다.
:::

## 예시와 반례

:::example[정수 계수]
$G$가 $\mathbb{Z}$에 자명하게 작용하면 $H^0(G, \mathbb{Z})$와 $H^1(G, \mathbb{Z})$는 $\mathbb{Z}$와 동형이고 $2$차부터는 $\{0\}$입니다. $\sigma a = -a$로 작용하면 $\sigma - 1$은 $a$를 $-2a$로 보내므로 $H^0(G, \mathbb{Z}) = \{0\}$, $H^1(G, \mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z}$이고 역시 $2$차부터는 $\{0\}$입니다.
:::

:::example[상수함수의 방정식]
$k \in M_G(\mathbb{Z})$가 값이 $1$뿐인 함수이면 (2)의 $f$는 모든 정수 $i$에서 $f(\sigma^i) = i$입니다. $i < 0$일 때는 $-1$부터 $i$까지 $-i$개의 $1$을 더하고 부호를 바꾼 것입니다.
:::

:::counterexample[유한 순환군에서는 전사가 아니다]
$G = \{e, \sigma\}$가 원소가 둘인 군이면 $M_G(\mathbb{Z})$에서 $\sigma f - f$의 두 값은 $f(\sigma) - f(e)$와 $f(e) - f(\sigma)$이므로 합이 $0$입니다. 따라서 값이 $1$뿐인 함수는 $\sigma f - f$ 꼴이 아닙니다. (3)도 성립하지 않습니다. 차원 이동의 예 '원소가 둘인 군의 정수 계수 코호몰로지'에서 자명한 작용의 $H^2(G, \mathbb{Z})$는 원소가 둘입니다.
:::

## 확인 질문

:::check[$G$가 무한 순환군이고 $H^1(G, A) = \{0\}$이라는 것은 $A$의 원소에 대한 어떤 말과 같은가?]
모든 $a \in A$에 대하여 $\sigma b - b = a$인 $b \in A$가 있다는 말과 같습니다. (1)에 의해 $A/(\sigma - 1)(A)$의 원소가 하나라는 것이기 때문입니다.
:::

:::check[$G$가 무한 순환군이고 $A \to C$가 전사인 $G$-준동형일 때 $H^1(G, A) \to H^1(G, C)$는 전사인가?]
전사입니다. (1)의 동형사상으로 옮기면 $a + (\sigma - 1)(A)$를 $a$의 상의 잉여류로 보내는 함수이고, $C$의 원소는 모두 $A$의 원소의 상입니다.
:::
