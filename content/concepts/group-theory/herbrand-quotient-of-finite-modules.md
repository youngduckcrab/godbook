---
title: 유한 가군의 에르브랑 몫
title_en: Herbrand Quotients of Finite Modules
aliases: [유한 가군의 에르브랑 몫은 1, 핵과 여핵이 유한한 준동형과 에르브랑 몫, Herbrand quotient of a finite module]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 유한 순환군의 가군이 유한집합이면 에르브랑 몫은 1이고, 그래서 1차 코호몰로지가 0이라는 것과 모든 불변원이 노름이라는 것이 같은 말이 된다. 핵과 여핵이 유한한 준동형은 에르브랑 몫을 바꾸지 않는다. 자명하게 작용하는 정수의 에르브랑 몫은 군의 위수이다.
requires: [herbrand-quotient, tate-groups-in-degrees-zero-and-minus-one, cyclic-subgroup, g-module, invariants-and-norm-map, cohomology-groups-of-a-group, coinduced-module-of-functions, dimension-shifting, first-isomorphism-theorem, quotient-group, cohomology-with-integer-coefficients, first-cohomology-examples]
proof: full
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.4절, Proposition 2.17, Corollary 2.2 p.23"
    checked: original
    note: "(1)의 h(A) = 1 과 (2)는 출처의 두 진술이다. 출처는 (1)을 불변원, 가군, 여불변 몫, 테이트 코호몰로지 군이 놓인 두 완전열에서 원소의 개수를 번갈아 곱해 보이고, 이 항목은 σ − 1 과 노름의 핵과 상의 원소의 개수로 보인다. (2)의 증명은 출처와 같은 두 짧은 완전열을 쓴다."
  - ref: class-field-theory-lean
    loc: "FiniteCyclic/HerbrandQuotient/Finite.lean:20 (herbrandQuotient_of_finite); FiniteCyclic/HerbrandQuotient/Trivial.lean:62 (herbrandQuotient_trivial_int_eq_card)"
    checked: original
    note: "출처는 (1)을 선형사상의 핵의 원소의 개수와 상의 원소의 개수의 곱이 가군의 원소의 개수라는 것으로 보이며, 이 항목의 (1)의 증명과 같은 셈이다. (4)의 (i)은 출처의 자명한 정수 가군의 계산이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 유한군인 [[cyclic-subgroup|순환군]]이라 하자. [[g-module|G-가군]] $A$의 에르브랑 몫 $h(A)$와 그것이 정해진다는 것은 [[herbrand-quotient|에르브랑 몫]]의 것이고, $\hat{H}^0(G, A) = A^G/\operatorname{Nm}_G(A)$와 $\hat{H}^{-1}(G, A) = \operatorname{Ker} \operatorname{Nm}_G/I_GA$는 [[tate-groups-in-degrees-zero-and-minus-one|0차와 −1차의 테이트 코호몰로지 군]]의 것이다. $A^G$, $I_GA$, $\operatorname{Nm}_G$는 [[invariants-and-norm-map|불변원과 노름 사상]]의 것, $H^1(G, A)$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이다. 다음이 성립한다.

1. (유한 가군) $G$-가군 $A$가 유한집합이면
   $$
   \begin{aligned}
   |A| &= |A^G|\,|I_GA| \\
   &= |\operatorname{Ker} \operatorname{Nm}_G|\,|\operatorname{Nm}_G(A)|
   \end{aligned}
   $$
   이고 $h(A) = 1$이다. 곧 $|\hat{H}^0(G, A)| = |H^1(G, A)|$이다. 따라서 $H^1(G, A) = \{0\}$인 것은 정확히 $A^G = \operatorname{Nm}_G(A)$일 때이다.
2. (핵과 여핵이 유한한 준동형) $\varphi : A \to B$가 $G$-가군의 $G$-준동형이고 $\operatorname{Ker} \varphi$와 $B/\varphi(A)$가 유한집합이라 하자. $h(A)$가 정해지는 것은 정확히 $h(B)$가 정해질 때이고, 그때 $h(A) = h(B)$이다.
3. (쌍대유도 가군과 차원 이동) $D$가 덧셈 표기로 쓰는 아벨군이고 $M_G(D)$가 [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]이면 $h(M_G(D)) = 1$이다. $A$가 $G$-가군이고 $A^{\uparrow}$, $A^{\downarrow}$가 [[dimension-shifting|차원 이동]]의 것이라 하자. $h(A)$가 정해지면 $h(A^{\uparrow})$와 $h(A^{\downarrow})$도 정해지고, 둘 다 $1/h(A)$이다.
4. (정수)
   - (i) $G$가 $\mathbb{Z}$에 자명하게 작용하면 $h(\mathbb{Z}) = |G|$이다.
   - (ii) $G = \{e, \sigma\}$가 원소가 둘인 군이고 모든 $a \in \mathbb{Z}$에서 $\sigma a = -a$이면 $h(\mathbb{Z}) = \frac{1}{2}$이다.
:::

:::english
Let $G$ be a finite cyclic group. The Herbrand quotient $h(A)$ of a $G$-module $A$, and what it means for it to be defined, are those of the entry on the Herbrand quotient. The groups $\hat{H}^0(G, A) = A^G/\operatorname{Nm}_G(A)$ and $\hat{H}^{-1}(G, A) = \operatorname{Ker} \operatorname{Nm}_G/I_GA$ are those of the entry on Tate cohomology groups in degrees $0$ and $-1$. The notation $A^G$, $I_GA$, $\operatorname{Nm}_G$ is that of the entry on invariants and the norm map, and $H^1(G, A)$ is that of the entry on cohomology groups. The following hold.

1. (Finite modules) If a $G$-module $A$ is a finite set, then
   $$
   \begin{aligned}
   |A| &= |A^G|\,|I_GA| \\
   &= |\operatorname{Ker} \operatorname{Nm}_G|\,|\operatorname{Nm}_G(A)|
   \end{aligned}
   $$
   and $h(A) = 1$. That is, $|\hat{H}^0(G, A)| = |H^1(G, A)|$. Hence $H^1(G, A) = \{0\}$ if and only if $A^G = \operatorname{Nm}_G(A)$.
2. (Homomorphisms with finite kernel and cokernel) Let $\varphi : A \to B$ be a $G$-homomorphism of $G$-modules such that $\operatorname{Ker} \varphi$ and $B/\varphi(A)$ are finite sets. Then $h(A)$ is defined if and only if $h(B)$ is defined, and then $h(A) = h(B)$.
3. (Coinduced modules and dimension shifting) If $D$ is an additively written abelian group and $M_G(D)$ is the coinduced module of functions, then $h(M_G(D)) = 1$. Let $A$ be a $G$-module and let $A^{\uparrow}$ and $A^{\downarrow}$ be those of the entry on dimension shifting. If $h(A)$ is defined, then $h(A^{\uparrow})$ and $h(A^{\downarrow})$ are also defined, and both are $1/h(A)$.
4. (The integers)
   - (i) If $G$ acts trivially on $\mathbb{Z}$, then $h(\mathbb{Z}) = |G|$.
   - (ii) If $G = \{e, \sigma\}$ is a group with two elements and $\sigma a = -a$ for all $a \in \mathbb{Z}$, then $h(\mathbb{Z}) = \frac{1}{2}$.
:::

## 직관

순환군의 가군 $A$에는 준동형이 둘 있습니다. 하나는 $a$를 $\sigma a - a$로 보내고, 다른 하나는 노름입니다. 첫째의 핵은 불변원이고 상은 $I_GA$입니다. 테이트 코호몰로지의 두 군은 이 두 준동형의 핵과 상을 엇갈려 나눈 것입니다. $\hat{H}^0$은 첫째의 핵을 둘째의 상으로, $\hat{H}^{-1}$은 둘째의 핵을 첫째의 상으로 나눕니다.

$A$가 유한집합이면 어느 준동형에서나 핵과 상의 원소의 개수의 곱이 $|A|$입니다. 그래서 엇갈려 나눈 두 몫의 크기가 같아집니다. 두 군이 각각 얼마나 큰지는 알 수 없지만, 같은 크기라는 것은 셈만으로 나옵니다.

이 사실은 두 가지로 쓰입니다. 첫째, 유한 가군에서는 $H^1$이 $0$임을 보이면 모든 불변원이 노름이라는 것이 따라 나옵니다. 둘째, 에르브랑 몫은 유한한 차이를 보지 못합니다. $\mathbb{Z}^r$ 꼴의 가군을 다룰 때 유한 지표의 부분가군으로 바꾸어도 몫은 그대로이므로, 계산하기 쉬운 부분가군을 골라 쓸 수 있습니다.

유한하지 않은 차이는 몫을 바꿀 수 있습니다. $\{0\}$의 몫은 $1$이지만, 자명하게 작용하는 $\mathbb{Z}$의 몫은 $|G|$입니다.

## 증명

:::idea
유한군에서 나가는 준동형의 핵과 상의 원소의 개수를 센다. 나머지는 에르브랑 몫의 곱셈성을 짧은 완전열에 쓴다.
:::

:::hint
생성원 $\sigma$에 대하여 $\sigma - 1$과 $\operatorname{Nm}_G$의 핵과 상을 적고 $|A|$를 두 가지로 센다.
:::

:::hint
$\varphi$를 $A \to \varphi(A)$와 $\varphi(A) \to B$로 나눈다. 짧은 완전열이 둘 생긴다.
:::

:::proof
**(1)** $\sigma$를 $G$의 생성원이라 하자. 불변원과 노름 사상의 (4)에 의해, $a$를 $\sigma a - a$로 보내는 준동형 $\sigma - 1 : A \to A$의 핵은 $A^G$이고 상은 $I_GA$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (1)과 [[quotient-group|몫군]]의 (5)에 의해 유한군에서 나가는 준동형의 핵과 상의 원소의 개수의 곱은 그 군의 원소의 개수이다. 이것을 $\sigma - 1$과 $\operatorname{Nm}_G$에 쓰면 첫 등식들이 나온다. 따라서
$$
\begin{aligned}
|\hat{H}^0(G, A)| &= \frac{|A^G|}{|\operatorname{Nm}_G(A)|} \\
&= \frac{|\operatorname{Ker} \operatorname{Nm}_G|}{|I_GA|} \\
&= |\hat{H}^{-1}(G, A)|
\end{aligned}
$$
이다. 에르브랑 몫의 (1)에 의해 이것은 $|H^1(G, A)|$와 같으므로 $h(A) = 1$이다. $H^1(G, A) = \{0\}$인 것은 $|H^1(G, A)| = 1$, 곧 $|\hat{H}^0(G, A)| = 1$인 것이고, 이것은 $A^G = \operatorname{Nm}_G(A)$라는 것이다.

**(2)** G-가군의 (3)에 의해 $\operatorname{Ker} \varphi$, $\varphi(A)$, $B/\varphi(A)$는 $G$-가군이고
$$
\begin{gathered}
0 \to \operatorname{Ker} \varphi \to A \to \varphi(A) \to 0, \\
0 \to \varphi(A) \to B \to B/\varphi(A) \to 0
\end{gathered}
$$
은 $G$-가군의 짧은 완전열이다. (1)에 의해 $h(\operatorname{Ker} \varphi) = 1$이고 $h(B/\varphi(A)) = 1$이다. 에르브랑 몫의 (4)를 첫째 것에 쓰면, $h(A)$와 $h(\varphi(A))$ 가운데 하나가 정해지면 다른 하나도 정해지고 $h(A) = 1 \cdot h(\varphi(A))$이다. 둘째 것에 쓰면, $h(\varphi(A))$와 $h(B)$ 가운데 하나가 정해지면 다른 하나도 정해지고 $h(B) = h(\varphi(A)) \cdot 1$이다.

**(3)** 0차와 −1차의 테이트 코호몰로지 군의 (3)의 (iii)에 의해 $\hat{H}^0(G, M_G(D)) = \{0\}$이고, 함수로 만든 쌍대유도 가군의 (3)에 의해 $H^1(G, M_G(D)) = \{0\}$이다. 따라서 $h(M_G(D)) = 1$이다. 차원 이동의 (1)과 (6)의 짧은 완전열 $0 \to A \to M_G(A) \to A^{\uparrow} \to 0$과 $0 \to A^{\downarrow} \to M_G(A) \to A \to 0$에 에르브랑 몫의 (4)를 쓰면 $h(A^{\uparrow})$와 $h(A^{\downarrow})$가 정해지고 $1 = h(A)\,h(A^{\uparrow})$, $1 = h(A^{\downarrow})\,h(A)$이다.

**(4)** (i) 0차와 −1차의 테이트 코호몰로지 군의 (3)의 (ii)에 의해 $\hat{H}^0(G, \mathbb{Z}) = \mathbb{Z}/|G|\mathbb{Z}$이고 그 원소는 $|G|$개이다. [[cohomology-with-integer-coefficients|정수 계수의 코호몰로지]]의 (2)에 의해 $H^1(G, \mathbb{Z}) = \{0\}$이다.

(ii) $\sigma a = a$이면 $2a = 0$이므로 $\mathbb{Z}^G = \{0\}$이고 $\hat{H}^0(G, \mathbb{Z}) = \{0\}$이다. [[first-cohomology-examples|1차 코호몰로지의 계산]]의 (1)에 의해 $H^1(G, \mathbb{Z})$의 원소는 $2$개이다.
:::

## 예시와 반례

:::example[원소가 넷인 가군]
$G = \{e, \sigma\}$가 $A = \mathbb{Z}_4$에 $\sigma a = -a$로 작용한다고 합시다. $A^G = \{[0], [2]\}$이고 $\sigma a - a = -2a$이므로 $I_GA = \{[0], [2]\}$입니다. $\operatorname{Nm}_G(a) = a - a = [0]$이므로 $\operatorname{Ker} \operatorname{Nm}_G = A$이고 $\operatorname{Nm}_G(A) = \{[0]\}$입니다. (1)의 두 곱은 $2 \cdot 2$와 $4 \cdot 1$이고, $\hat{H}^0(G, A)$와 $\hat{H}^{-1}(G, A)$는 모두 원소가 $2$개입니다.
:::

:::example[두 좌표를 맞바꾸는 가군]
$G = \{e, \sigma\}$가 $\mathbb{Z}^2$에 $\sigma(x, y) = (y, x)$로 작용한다고 합시다. $B$를 $\sigma(s, t) = (s, -t)$로 작용하는 $\mathbb{Z}^2$이라 하면 $\varphi(x, y) = (x + y, x - y)$는 $G$-준동형 $\mathbb{Z}^2 \to B$입니다. $\varphi$는 단사이고, 상은 $s + t$가 짝수인 $(s, t)$ 전체이므로 여핵의 원소는 $2$개입니다.

$B$는 자명한 $\mathbb{Z}$와 부호를 바꾸는 $\mathbb{Z}$의 직합이므로 (4)와 [[herbrand-quotient|에르브랑 몫]]의 (4)에 의해 $h(B) = 2 \cdot \frac{1}{2} = 1$입니다. (2)에 의해 좌표를 맞바꾸는 가군의 에르브랑 몫도 $1$입니다.
:::

:::example[90도 회전]
원소가 넷인 순환군 $G$의 생성원 $\sigma$가 $\mathbb{Z}^2$에 $\sigma(x, y) = (-y, x)$로 작용한다고 합시다. 불변원은 $(0, 0)$뿐이므로 $\hat{H}^0(G, \mathbb{Z}^2) = \{0\}$입니다. $\sigma^2(x, y) = (-x, -y)$이므로 $\operatorname{Nm}_G = 0$이고 노름의 핵은 전체입니다. $\sigma(x, y) - (x, y) = (-x - y, x - y)$의 두 성분의 합은 $-2y$로 짝수이고, 거꾸로 $s + t$가 짝수인 $(s, t)$는 $y = -(s + t)/2$, $x = t + y$로 이 꼴입니다. 따라서 $\hat{H}^{-1}(G, \mathbb{Z}^2)$의 원소는 $2$개이고 $h(\mathbb{Z}^2) = \frac{1}{2}$입니다.
:::

:::counterexample[순환군이 아닌 군의 유한 가군]
$G = \mathbb{Z}_2 \times \mathbb{Z}_2$가 $\mathbb{Z}_2$에 자명하게 작용하면 $\operatorname{Nm}_G(a) = 4 \cdot a = [0]$이므로 $\mathbb{Z}_2^G/\operatorname{Nm}_G(\mathbb{Z}_2)$의 원소는 $2$개입니다. [[first-cohomology-examples|1차 코호몰로지의 계산]]의 (4)에 의해 $H^1(G, \mathbb{Z}_2)$의 원소는 준동형 $G \to \mathbb{Z}_2$의 개수인 $4$개입니다. 두 수가 다르므로 (1)의 등식은 순환군이라는 가정 없이는 성립하지 않습니다.
:::

:::counterexample[핵이 유한하지 않은 준동형]
$G$가 원소가 둘 이상인 유한 순환군이고 $\mathbb{Z}$에 자명하게 작용한다고 합시다. $\mathbb{Z} \to \{0\}$은 전사이지만 핵이 무한집합이고, $h(\mathbb{Z}) = |G|$는 $h(\{0\}) = 1$과 다릅니다. $\{0\} \to \mathbb{Z}$는 단사이지만 여핵이 무한집합이고, 역시 두 몫이 다릅니다.
:::

## 확인 질문

:::check[$A$가 유한 가군이고 $H^1(G, A)$의 원소가 $5$개이면 $\hat{H}^0(G, A)$의 원소는 몇 개인가?]
$5$개입니다. (1)에 의해 두 군의 원소의 개수가 같습니다.
:::

:::check[$G$가 원소가 셋인 순환군이고 $A$가 유한 가군이며 $|A| = 10$이면 $A^G = \operatorname{Nm}_G(A)$인가?]
그렇습니다. [[tate-groups-in-degrees-zero-and-minus-one|0차와 −1차의 테이트 코호몰로지 군]]의 (1)의 (i)에 의해 $\hat{H}^0(G, A)$의 모든 원소는 $3$배하면 $0$입니다. $|A| = 10$이므로 $10$배해도 $0$이고, $10 - 3 \cdot 3 = 1$이므로 모든 원소가 $0$입니다.
:::
