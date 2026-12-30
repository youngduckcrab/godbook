---
title: 에르브랑 몫
title_en: The Herbrand Quotient
aliases: [에르브랑 지수, 순환군의 에르브랑 몫, 여섯 군의 고리, Herbrand quotient, exact hexagon]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 유한 순환군의 가군에서 0차 테이트 코호몰로지 군의 원소의 개수를 1차 코호몰로지 군의 원소의 개수로 나눈 유리수를 에르브랑 몫이라 한다. 두 군이 모두 유한할 때만 정해진다. 짧은 완전열에서 여섯 군이 고리로 이어지므로, 세 가군 가운데 둘의 몫이 정해지면 셋째도 정해지고 가운데의 몫은 양 끝의 몫의 곱이다.
requires: [tate-groups-in-degrees-zero-and-minus-one, cyclic-subgroup, g-module, invariants-and-norm-map, cohomology-groups-of-a-group, induced-maps-in-group-cohomology, long-exact-sequence-in-group-cohomology, exact-sequence-of-modules, finite-set, number-of-elements-is-unique, rational-numbers-field, finitely-generated-abelian-group, group-order-annihilates-cohomology, first-isomorphism-theorem, quotient-group]
proof: full
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.4절, Definition 2.3, Proposition 2.16 pp.22–23"
    checked: original
    note: "정의의 방향(0차를 1차로 나눈다)과 (4)의 진술이 출처와 같다. 출처는 0차부터 1차까지의 여섯 군의 양 끝에 핵과 여핵을 붙인 완전열에서 원소의 개수를 번갈아 곱하고, 이 항목은 여섯 군을 고리로 이은 완전열에서 상의 원소의 개수로 센다."
  - ref: class-field-theory-lean
    loc: "FiniteCyclic/HerbrandQuotient/Defs.lean:47, 58, 68 (herbrandQuotient_eq_zero); FiniteCyclic/HerbrandQuotient/SES.lean:36 (herbrandSixTermSequence), 114 (herbrandSixTermSequence_exactAt), 132–169, 171 (herbrandQuotient_eq_of_shortExact)"
    checked: original
    note: "출처는 두 군 가운데 하나라도 무한하면 몫을 0 으로 정하고, 이 항목은 그때 정하지 않는다. 고리의 여섯 군으로 출처는 2차와 1차 코호몰로지 군을 쓰고 이 항목은 0차 테이트 코호몰로지 군과 1차 코호몰로지 군을 쓴다. 여섯 상의 원소의 개수를 견주는 계산은 출처와 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 유한군인 [[cyclic-subgroup|순환군]]이고 $A$가 [[g-module|G-가군]]이라 하자. $\hat{H}^0(G, A)$, $\hat{H}^{-1}(G, A)$, $\hat{\delta}^{-1}$, $\hat{\delta}^0$, $u_*$, 생성원 $\sigma$에 대한 동형사상 $\bar{\varepsilon}_\sigma : H^1(G, A) \to \hat{H}^{-1}(G, A)$는 [[tate-groups-in-degrees-zero-and-minus-one|0차와 −1차의 테이트 코호몰로지 군]]의 것이고, $H^1(G, A)$와 $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것, 노름 사상 $\operatorname{Nm}_G$와 $I_GA$는 [[invariants-and-norm-map|불변원과 노름 사상]]의 것이다. $G$-가군의 짧은 완전열은 [[long-exact-sequence-in-group-cohomology|군 코호몰로지의 긴 완전열]]의 것이고, 완전하다는 것은 아벨군을 $\mathbb{Z}$-가군으로 본 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. 유한집합과 원소의 개수 $|X|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

**에르브랑 몫.** $\hat{H}^0(G, A)$와 $H^1(G, A)$가 모두 유한집합일 때 $A$의 **에르브랑 몫이 정해진다**고 하고, 양의 [[rational-numbers-field|유리수]]
$$
h(A) = \frac{|\hat{H}^0(G, A)|}{|H^1(G, A)|}
$$
을 $A$의 **에르브랑 몫**(Herbrand quotient)이라 한다. 두 군 가운데 하나라도 무한집합이면 $h(A)$를 정하지 않는다. $h(A)$는 군 $G$에도 달려 있다.

다음이 성립한다.

1. (생성원과 동형) $h(A)$의 정의에는 $G$의 생성원이 쓰이지 않는다. $h(A)$가 정해지는 것은 정확히 $\hat{H}^0(G, A)$와 $\hat{H}^{-1}(G, A)$가 유한집합일 때이고, 그때 $|H^1(G, A)| = |\hat{H}^{-1}(G, A)|$이다. $A$와 $A'$이 $G$-동형이면, $h(A)$가 정해지는 것과 $h(A')$이 정해지는 것은 동치이고 그때 $h(A) = h(A')$이다.
2. (유한생성) $A$의 덧셈군이 [[finitely-generated-abelian-group|유한생성 아벨군]]이면 $h(A)$가 정해진다.

(3)과 (4)에서 $0 \to A \xrightarrow{u} B \xrightarrow{v} C \to 0$은 $G$-가군의 짧은 완전열이다.

3. (여섯 군의 고리) $\sigma$가 $G$의 생성원이라 하고 $\eta_\sigma = \hat{\delta}^{-1} \circ \bar{\varepsilon}_\sigma : H^1(G, C) \to \hat{H}^0(G, A)$라 하자.
   - (i) $[f] \in H^1(G, C)$, $b \in B$, $a \in A$가 $v(b) = f(\sigma)$, $u(a) = \operatorname{Nm}_G(b)$를 만족하면 $\eta_\sigma([f]) = a + \operatorname{Nm}_G(A)$이다. $[f]$마다 이런 $b$와 $a$가 있다.
   - (ii) 다음은 완전열이다.
     $$
     \begin{aligned}
     &\hat{H}^0(G, A) \xrightarrow{u_*} \hat{H}^0(G, B) \\
     &\ \xrightarrow{v_*} \hat{H}^0(G, C) \\
     &\ \xrightarrow{\hat{\delta}^0} H^1(G, A) \\
     &\ \xrightarrow{u_*} H^1(G, B) \\
     &\ \xrightarrow{v_*} H^1(G, C) \\
     &\ \xrightarrow{\eta_\sigma} \hat{H}^0(G, A) \\
     &\ \xrightarrow{u_*} \hat{H}^0(G, B)
     \end{aligned}
     $$
     마지막 두 군은 처음 두 군이므로, 서로 다른 여섯 자리가 고리로 이어진다.
   - (iii) $k \ge 0$이 정수이고 $\sigma^k$도 $G$의 생성원이면 모든 $\xi \in H^1(G, C)$에서 $\eta_{\sigma^k}(\xi) = k \cdot \eta_\sigma(\xi)$이다.
4. (곱셈성) $h(A)$, $h(B)$, $h(C)$ 가운데 둘이 정해지면 나머지 하나도 정해지고
   $$
   h(B) = h(A)\,h(C)
   $$
   이다.
:::

:::english
Let $G$ be a finite cyclic group and let $A$ be a $G$-module. The groups $\hat{H}^0(G, A)$ and $\hat{H}^{-1}(G, A)$, the maps $\hat{\delta}^{-1}$, $\hat{\delta}^0$, $u_*$ and, for a generator $\sigma$, the isomorphism $\bar{\varepsilon}_\sigma : H^1(G, A) \to \hat{H}^{-1}(G, A)$ are those of the entry on Tate cohomology groups in degrees $0$ and $-1$. The group $H^1(G, A)$ and the classes $[f]$ are those of the entry on cohomology groups, and the norm map $\operatorname{Nm}_G$ and $I_GA$ are those of the entry on invariants and the norm map. Short exact sequences of $G$-modules are those of the entry on the long exact sequence, and exactness is that of modules, with abelian groups regarded as $\mathbb{Z}$-modules. Finite sets and the number of elements $|X|$ are those of their own entries.

**The Herbrand quotient.** When $\hat{H}^0(G, A)$ and $H^1(G, A)$ are both finite sets, we say that the **Herbrand quotient of $A$ is defined**, and the positive rational number
$$
h(A) = \frac{|\hat{H}^0(G, A)|}{|H^1(G, A)|}
$$
is called the **Herbrand quotient** of $A$. If at least one of the two groups is infinite, $h(A)$ is not defined. The number $h(A)$ also depends on the group $G$.

The following hold.

1. (Generators and isomorphism) No generator of $G$ is used in the definition of $h(A)$. The quotient $h(A)$ is defined if and only if $\hat{H}^0(G, A)$ and $\hat{H}^{-1}(G, A)$ are finite sets, and then $|H^1(G, A)| = |\hat{H}^{-1}(G, A)|$. If $A$ and $A'$ are $G$-isomorphic, then $h(A)$ is defined if and only if $h(A')$ is defined, and then $h(A) = h(A')$.
2. (Finitely generated modules) If the additive group of $A$ is a finitely generated abelian group, then $h(A)$ is defined.

In (3) and (4), $0 \to A \xrightarrow{u} B \xrightarrow{v} C \to 0$ is a short exact sequence of $G$-modules.

3. (A ring of six groups) Let $\sigma$ be a generator of $G$ and put $\eta_\sigma = \hat{\delta}^{-1} \circ \bar{\varepsilon}_\sigma : H^1(G, C) \to \hat{H}^0(G, A)$.
   - (i) If $[f] \in H^1(G, C)$, $b \in B$ and $a \in A$ satisfy $v(b) = f(\sigma)$ and $u(a) = \operatorname{Nm}_G(b)$, then $\eta_\sigma([f]) = a + \operatorname{Nm}_G(A)$. For every $[f]$ there are such $b$ and $a$.
   - (ii) The following sequence is exact.
     $$
     \begin{aligned}
     &\hat{H}^0(G, A) \xrightarrow{u_*} \hat{H}^0(G, B) \\
     &\ \xrightarrow{v_*} \hat{H}^0(G, C) \\
     &\ \xrightarrow{\hat{\delta}^0} H^1(G, A) \\
     &\ \xrightarrow{u_*} H^1(G, B) \\
     &\ \xrightarrow{v_*} H^1(G, C) \\
     &\ \xrightarrow{\eta_\sigma} \hat{H}^0(G, A) \\
     &\ \xrightarrow{u_*} \hat{H}^0(G, B)
     \end{aligned}
     $$
     The last two groups are the first two, so six different places are joined in a ring.
   - (iii) If $k \ge 0$ is an integer and $\sigma^k$ is also a generator of $G$, then $\eta_{\sigma^k}(\xi) = k \cdot \eta_\sigma(\xi)$ for all $\xi \in H^1(G, C)$.
4. (Multiplicativity) If two of $h(A)$, $h(B)$, $h(C)$ are defined, then so is the third, and
   $$
   h(B) = h(A)\,h(C).
   $$
:::

## 직관

$\hat{H}^0(G, A)$와 $H^1(G, A)$를 하나씩 구하는 일은 어려울 수 있습니다. 그런데 두 군의 원소의 개수의 비는 훨씬 다루기 쉽습니다. 가군을 작은 조각으로 나누면 비는 조각마다의 비의 곱이 되기 때문입니다.

까닭은 완전열이 고리로 닫힌다는 데 있습니다. 보통의 긴 완전열은 끝없이 이어지지만, 순환군에서는 $H^1$이 $\hat{H}^{-1}$과 동형이므로 여섯 군을 지나면 처음으로 돌아옵니다. 고리의 각 자리에서 원소의 개수는 "들어오는 준동형의 상의 크기"와 "나가는 준동형의 상의 크기"의 곱입니다. 여섯 자리를 하나 걸러 곱하면 양쪽에 같은 여섯 수가 나타나 서로 지워집니다.

여섯 칸으로 나눈 원탁을 떠올려도 좋습니다. 칸마다의 수가 왼쪽 경계의 수와 오른쪽 경계의 수의 곱이면, 홀수 번째 칸의 곱과 짝수 번째 칸의 곱은 둘 다 여섯 경계의 수를 모두 곱한 것입니다. 칸은 군이고 경계는 이웃한 두 군 사이의 준동형입니다.

고리를 만드는 준동형 $\eta_\sigma$는 생성원 $\sigma$를 골라야 정해집니다. 하지만 원소의 개수만 쓰는 $h(A)$에는 그 선택이 남지 않습니다.

## 증명

:::idea
0차와 −1차의 테이트 코호몰로지 군의 완전열에서 $\hat{H}^{-1}(G, C)$를 $H^1(G, C)$로 바꾸어 고리를 만든다. 유한군 $X$에서 나가는 준동형의 핵과 상의 원소의 개수의 곱이 $|X|$라는 것을 여섯 자리에 쓴다.
:::

:::hint
완전열 $X \to Y \to Z$에서 $X$와 $Z$가 유한집합이면 $Y$도 유한집합임을 보인다. 고리에서 $A$의 두 군의 이웃은 어느 가군의 군인가?
:::

:::proof
**(1)** 첫 문장은 $\hat{H}^0(G, A)$와 $H^1(G, A)$의 정의에서 바로 나온다. $\bar{\varepsilon}_\sigma$는 전단사이므로 둘째 문장이 성립한다. $w : A \to A'$이 $G$-동형사상이면 0차와 −1차의 테이트 코호몰로지 군의 (2)와 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 (4)에 의해 $\hat{H}^0(G, A) \cong \hat{H}^0(G, A')$이고 $H^1(G, A) \cong H^1(G, A')$이다.

**(2)** $\hat{H}^0(G, A)$는 0차와 −1차의 테이트 코호몰로지 군의 (1)의 (ii)에 의해, $H^1(G, A)$는 [[group-order-annihilates-cohomology|유한군의 위수는 코호몰로지를 없앤다]]의 (4)에 의해 유한군이다.

**(3)** (i) $\bar{\varepsilon}_\sigma([f]) = f(\sigma) + I_GC$이고 $f(\sigma) \in \operatorname{Ker} \operatorname{Nm}_G$이므로, 0차와 −1차의 테이트 코호몰로지 군의 (5)의 (i)을 $c = f(\sigma)$에 쓰면 된다. $v$가 전사이므로 $b$가 있고, 그 (i)에 의해 $a$가 있다.

(ii) 0차와 −1차의 테이트 코호몰로지 군의 (6)이 $\hat{H}^0(G, B)$, $\hat{H}^0(G, C)$, $H^1(G, A)$, $H^1(G, B)$에서의 완전성이다. 그 (4)에 의해 $\bar{\varepsilon}_\sigma \circ v_* = v_* \circ \bar{\varepsilon}_\sigma$이고 $\bar{\varepsilon}_\sigma$는 동형사상이므로, $\xi \in H^1(G, C)$에 대하여 $\eta_\sigma(\xi) = 0$인 것은 $\bar{\varepsilon}_\sigma(\xi)$가 $\hat{\delta}^{-1}$의 핵, 곧 $v_* : \hat{H}^{-1}(G, B) \to \hat{H}^{-1}(G, C)$의 상에 속하는 것이고, 이것은 $\xi$가 $v_* : H^1(G, B) \to H^1(G, C)$의 상에 속하는 것이다. 따라서 $H^1(G, C)$에서 완전하다. $\bar{\varepsilon}_\sigma$가 전사이므로 $\eta_\sigma$의 상은 $\hat{\delta}^{-1}$의 상이고, 이것은 $u_* : \hat{H}^0(G, A) \to \hat{H}^0(G, B)$의 핵이다. 따라서 둘째로 나온 $\hat{H}^0(G, A)$에서도 완전하다.

(iii) 0차와 −1차의 테이트 코호몰로지 군의 (4)에 의해 $\bar{\varepsilon}_{\sigma^k}(\xi) = k \cdot \bar{\varepsilon}_\sigma(\xi)$이고 $\hat{\delta}^{-1}$은 준동형이다.

**(4)** $X \xrightarrow{\varphi} Y \xrightarrow{\psi} Z$가 $Y$에서 완전하다고 하자. [[first-isomorphism-theorem|제1 동형 정리]]의 (1)에 의해 $Y/\operatorname{Ker} \psi \cong \psi(Y)$이다. $X$와 $Z$가 유한집합이면 $\operatorname{Ker} \psi = \varphi(X)$와 $\psi(Y)$가 유한집합이다. $Y$는 $\operatorname{Ker} \psi$의 잉여류들의 합집합이고, 잉여류는 $|\psi(Y)|$개이며 모두 원소의 개수가 $|\varphi(X)|$이므로 $Y$도 유한집합이다. $Y$가 유한집합이면 [[quotient-group|몫군]]의 (5)에 의해
$$
\begin{aligned}
|Y| &= |\operatorname{Ker} \psi|\,|\psi(Y)| \\
&= |\varphi(X)|\,|\psi(Y)|
\end{aligned}
$$
이다.

(3)의 고리의 여섯 군을 차례로 $X_1 = \hat{H}^0(G, A)$, $X_2 = \hat{H}^0(G, B)$, $X_3 = \hat{H}^0(G, C)$, $X_4 = H^1(G, A)$, $X_5 = H^1(G, B)$, $X_6 = H^1(G, C)$라 하자. $X_1$의 두 이웃은 $X_6$과 $X_2$이고 $X_4$의 두 이웃은 $X_3$과 $X_5$이다. 따라서 $h(B)$와 $h(C)$가 정해지면 $X_1$과 $X_4$는 유한집합이고 $h(A)$가 정해진다. $X_2$의 이웃은 $X_1$과 $X_3$, $X_5$의 이웃은 $X_4$와 $X_6$이므로 $h(A)$와 $h(C)$가 정해지면 $h(B)$가 정해진다. $X_3$의 이웃은 $X_2$와 $X_4$, $X_6$의 이웃은 $X_5$와 $X_1$이므로 $h(A)$와 $h(B)$가 정해지면 $h(C)$가 정해진다.

이제 여섯 군이 모두 유한집합이다. $1 \le i \le 6$에서 $X_i$에서 다음 군으로 나가는 준동형의 상의 원소의 개수를 $r_i$라 하자($X_6$의 다음은 $X_1$이다). 위의 등식에 의해 $|X_1| = r_6r_1$이고 $2 \le i \le 6$이면 $|X_i| = r_{i-1}r_i$이다. 따라서
$$
\begin{aligned}
|X_1|\,|X_3|\,|X_5| &= r_1r_2r_3r_4r_5r_6 \\
&= |X_2|\,|X_4|\,|X_6|
\end{aligned}
$$
이다. $h(A) = |X_1|/|X_4|$, $h(B) = |X_2|/|X_5|$, $h(C) = |X_3|/|X_6|$이고 모든 $|X_i|$가 양수이므로, 양변을 $|X_4|\,|X_5|\,|X_6|$으로 나누면 $h(A)\,h(C) = h(B)$이다.
:::

## 예시와 반례

:::example[정수에 2를 곱하는 완전열]
$G = \{e, \sigma\}$가 자명하게 작용하는 $0 \to \mathbb{Z} \xrightarrow{2} \mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \to 0$에서 여섯 군의 원소의 개수를 봅시다. $\hat{H}^0(G, \mathbb{Z}) = \mathbb{Z}/2\mathbb{Z}$이고 $H^1(G, \mathbb{Z}) = \{0\}$이므로 $h(\mathbb{Z}) = 2$입니다. $C = \mathbb{Z}/2\mathbb{Z}$에서는 $\hat{H}^0(G, C)$와 $H^1(G, C)$가 모두 원소가 둘이므로 $h(C) = 1$입니다. (4)는 $2 = 2 \cdot 1$입니다.

고리의 원소의 개수는 $\hat{H}^0(G, A)$부터 차례로 $2, 2, 2, 1, 1, 2$입니다. 하나 걸러 곱하면 $2 \cdot 2 \cdot 1 = 4$와 $2 \cdot 1 \cdot 2 = 4$입니다. $\sigma$에서의 값이 $1 + 2\mathbb{Z}$인 준동형 $f$에 $b = 1$을 잡으면 $\operatorname{Nm}_G(1) = 2 = u(1)$이므로 $\eta_\sigma([f]) = 1 + 2\mathbb{Z} \ne 0$입니다.
:::

:::example[몫으로 얻은 에르브랑 몫]
$G = \{e, \sigma, \sigma^2\}$이 순환군이고 $\mathbb{Z}^3$에 세 성분을 돌려 $\sigma(x, y, z) = (z, x, y)$로 작용한다고 합시다. 불변원은 $(t, t, t)$이고 $\operatorname{Nm}_G(x, y, z)$는 세 성분이 모두 $x + y + z$입니다. $(t, t, t) = \operatorname{Nm}_G(t, 0, 0)$이므로 $\hat{H}^0(G, \mathbb{Z}^3) = \{0\}$입니다. 노름이 $0$이면 $z = -x - y$이고 $(x, y, -x - y) = \sigma w - w$는 $w = (0, -y, x)$로 풀리므로 $\hat{H}^{-1}(G, \mathbb{Z}^3) = \{0\}$입니다. 따라서 $h(\mathbb{Z}^3) = 1$입니다.

불변원의 부분가군은 자명한 $\mathbb{Z}$와 $G$-동형이고, $\hat{H}^0(G, \mathbb{Z}) = \mathbb{Z}/3\mathbb{Z}$, $H^1(G, \mathbb{Z}) = \{0\}$이므로 $h(\mathbb{Z}) = 3$입니다. (4)에 의해 몫 $\mathbb{Z}^3/\mathbb{Z}(1, 1, 1)$의 에르브랑 몫은 $1/3$입니다. 몫가군의 두 군을 따로 구하지 않고 얻은 값입니다.
:::

:::counterexample[에르브랑 몫이 정해지지 않는 가군]
$G = \{e, \sigma\}$가 $\mathbb{N}$에서 $\mathbb{Z}_2$로의 함수 전체의 군 $A$에 자명하게 작용한다고 합시다. $\operatorname{Nm}_G(a) = 2 \cdot a = 0$이므로 $\hat{H}^0(G, A) = A/\{0\}$은 무한집합이고 $h(A)$는 정해지지 않습니다. 이때 $H^1(G, A)$도 무한집합입니다. 두 군이 크기가 같은 무한집합이라고 해서 몫을 $1$로 정하지 않습니다.
:::

:::counterexample[원소의 개수가 곱이 되지 않는 예]
(4)는 비에 대한 것이고, 원소의 개수 하나하나에 대해서는 성립하지 않을 수 있습니다. 첫째 예에서 $|\hat{H}^0(G, B)| = 2$이지만 $|\hat{H}^0(G, A)|\,|\hat{H}^0(G, C)| = 4$이고, $|H^1(G, B)| = 1$이지만 $|H^1(G, A)|\,|H^1(G, C)| = 2$입니다.
:::

## 확인 질문

:::check[$h(A)$와 $h(A')$이 정해지면 $h(A \oplus A')$은?]
$h(A)\,h(A')$입니다. 첫 성분에 넣는 함수와 둘째 성분을 읽는 함수가 $G$-가군의 짧은 완전열 $0 \to A \to A \oplus A' \to A' \to 0$을 주므로 (4)를 쓰면 됩니다.
:::

:::check[$G = \{e\}$이면 $h(A)$는?]
모든 $A$에서 $1$입니다. $\hat{H}^0(\{e\}, A)$와 $H^1(\{e\}, A)$가 모두 원소가 하나인 군이기 때문입니다. $A$가 무한집합이어도 정해집니다.
:::
