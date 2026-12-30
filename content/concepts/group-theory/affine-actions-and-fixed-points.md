---
title: 아핀 작용과 고정점
title_en: Affine Actions and Fixed Points
aliases: [아핀 작용, 교차 준동형이 주는 작용, 고정점과 1차 코호몰로지, affine action, fixed point of an affine action]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: G-가군에서 원소를 움직인 다음 교차 준동형의 값을 더하면 군의 작용이 된다. 이 작용에 고정점이 있는 것은 교차 준동형의 코호몰로지류가 0 일 때이고, 유한군의 위수로 나눌 수 있으면 궤도의 평균이 고정점이다.
requires: [group, g-module, crossed-homomorphism, cohomology-groups-of-a-group, group-action, stabilizer-and-fixed-points, invariants-and-norm-map, group-basic-properties, sum-over-a-finite-set-in-an-abelian-group]
sources:
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/LowDegree.lean:499–500 (IsCocycle₁), 550 (IsCoboundary₁)"
    checked: original
    note: "출처의 두 정의는 (1)과 (2)에 나오는 조건 f(gh) = g f(h) + f(g) 와 gx − x = f(g) 이다. 이 항목은 이 두 조건을 집합 A 위의 작용과 고정점의 말로 옮기고 직접 계산해 증명한다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $A$가 [[g-module|G-가군]]이라 하자. 교차 준동형과 $d^0a$는 [[crossed-homomorphism|교차 준동형]]의 것이고, $Z^1(G, A)$, $B^1(G, A)$, $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이다. 군이 집합에 작용한다는 것은 [[group-action|군의 작용]]의 뜻이고, 고정점은 [[stabilizer-and-fixed-points|안정자와 고정점]]의 것, $A^G$는 [[invariants-and-norm-map|불변원과 노름 사상]]의 것이다.

함수 $f : G \to A$에 대하여 $g \in G$, $a \in A$에서
$$
g \ast_f a = ga + f(g)
$$
로 둔다. 다음이 성립한다.

1. (작용일 조건) $g \ast_f a$가 집합 $A$ 위의 $G$의 작용인 것은 정확히 $f$가 교차 준동형일 때이다. 이때 이 작용을 $f$가 정하는 **아핀 작용**(affine action)이라 한다.
2. (고정점) $f \in Z^1(G, A)$라 하자. $a \in A$가 $f$가 정하는 아핀 작용의 고정점인 것은 정확히 $f = d^0(-a)$일 때이다. 따라서 고정점이 있는 것은 정확히 $f \in B^1(G, A)$일 때이고, $a$가 고정점이면 고정점 전체의 집합은 $a + A^G$이다.
3. (평행이동) $f, f' \in Z^1(G, A)$이고 $b \in A$라 하자. 모든 $g \in G$, $a \in A$에서 $(g \ast_f a) - b = g \ast_{f'} (a - b)$인 것은 정확히 $f' = f + d^0b$일 때이다. 따라서 이런 $b \in A$가 있는 것은 정확히 $[f] = [f']$일 때이다.
4. (평균) $G$가 유한군이고 각 $a \in A$를 $|G| \cdot a$로 보내는 함수 $\mu : A \to A$가 전단사라 하자. $f \in Z^1(G, A)$이면 모든 $a \in A$에서
   $$
   \mu^{-1}\Bigl(\sum_{g \in G} g \ast_f a\Bigr)
   $$
   는 $f$가 정하는 아핀 작용의 고정점이다. 특히 $a = 0$으로 두면 $\mu^{-1}\bigl(\sum_{g \in G} f(g)\bigr)$는 고정점이다.
:::

:::english
Let $G$ be a group with identity $e$ and let $A$ be a $G$-module. Crossed homomorphisms and $d^0a$ are those of the entry on crossed homomorphisms, and $Z^1(G, A)$, $B^1(G, A)$, $[f]$ are those of the entry on cohomology groups. Actions of a group on a set, fixed points and $A^G$ are those of their own entries.

For a function $f : G \to A$ put, for $g \in G$ and $a \in A$,
$$
g \ast_f a = ga + f(g).
$$
The following hold.

1. (When it is an action) $g \ast_f a$ is an action of $G$ on the set $A$ exactly when $f$ is a crossed homomorphism. This action is then called the **affine action** given by $f$.
2. (Fixed points) Let $f \in Z^1(G, A)$. An element $a \in A$ is a fixed point of the affine action given by $f$ exactly when $f = d^0(-a)$. Hence there is a fixed point exactly when $f \in B^1(G, A)$, and if $a$ is a fixed point, the set of all fixed points is $a + A^G$.
3. (Translations) Let $f, f' \in Z^1(G, A)$ and $b \in A$. We have $(g \ast_f a) - b = g \ast_{f'} (a - b)$ for all $g \in G$, $a \in A$ exactly when $f' = f + d^0b$. Hence such $b \in A$ exists exactly when $[f] = [f']$.
4. (Averages) Let $G$ be a finite group and suppose the function $\mu : A \to A$ sending each $a \in A$ to $|G| \cdot a$ is bijective. If $f \in Z^1(G, A)$, then for every $a \in A$
   $$
   \mu^{-1}\Bigl(\sum_{g \in G} g \ast_f a\Bigr)
   $$
   is a fixed point of the affine action given by $f$. In particular, taking $a = 0$, $\mu^{-1}\bigl(\sum_{g \in G} f(g)\bigr)$ is a fixed point.
:::

## 직관

$G$가 $A$에 작용하면 $0$은 언제나 고정됩니다. 여기에 $g$마다 평행이동 $f(g)$를 덧붙이면 $0$이 움직이는 작용을 만들 수 있습니다. 평면의 강체 운동이 회전이나 반사에 평행이동을 더한 것과 같은 모양입니다. $g$와 $h$를 이어서 한 것이 $gh$와 같으려면 평행이동들이 $f(gh) = f(g) + g\,f(h)$를 만족해야 하고, 이것이 교차 준동형입니다.

고정점 $a$가 있으면 $a$를 새 원점으로 삼아 원래의 작용으로 돌아갈 수 있습니다. 덧붙인 평행이동은 원점을 잘못 잡아서 생긴 것이었던 셈입니다. $f$의 코호몰로지류는 원점을 어떻게 잡아도 없앨 수 없는 평행이동이 있는지를 말합니다.

유한군에서 $|G|$로 나눌 수 있으면 고정점을 찾는 방법이 있습니다. 아무 점이나 잡고 그 점이 옮겨 가는 곳들의 평균을 내면 됩니다. $G$는 그 점들을 자리만 바꾸므로 평균은 움직이지 않습니다.

## 증명

:::idea
정의를 대입해 두 식을 견준다. (4)는 $G$의 원소가 $x \ast_f a$들의 자리만 바꾸므로 그 평균이 움직이지 않는다는 것이다.
:::

:::hint
(4)에서는 $t = \sum_x x \ast_f a$, $m = \mu^{-1}(t)$로 두고 $|G| \cdot (g \ast_f m) = t$임을 보인다.
:::

:::proof
**(1)** $g, h \in G$, $a \in A$이면
$$
\begin{aligned}
(gh) \ast_f a &= gha + f(gh), \\
g \ast_f (h \ast_f a) &= gha + g\,f(h) + f(g)
\end{aligned}
$$
이다. 따라서 군의 작용의 조건 (ii)는 $f$가 교차 준동형이라는 것과 같다. 그때 $f(e) = 0$이므로 $e \ast_f a = a$이고 조건 (i)도 성립한다.

**(2)** $g \ast_f a = a$인 것은 정확히 $f(g) = a - ga = (d^0(-a))(g)$일 때이다. 이것이 모든 $g$에서 성립하는 것이 첫 주장이고, $B^1(G, A)$는 $d^0b$ 전체이므로 둘째 주장이 나온다. $a$가 고정점이라 하자. $a' \in A$도 고정점인 것은 정확히 $d^0(-a') = d^0(-a)$일 때이고, 교차 준동형의 (4)에 의해 이것은 $a' - a \in A^G$라는 것이다.

**(3)** 왼쪽은 $ga + f(g) - b$이고 오른쪽은 $ga - gb + f'(g)$이다. 둘이 같은 것은 정확히 $f'(g) = f(g) + gb - b$일 때이다. $f' - f \in B^1(G, A)$인 것은 정확히 $[f] = [f']$일 때이다.

**(4)** $t = \sum_{x \in G} x \ast_f a$, $m = \mu^{-1}(t)$라 하자. $g \in G$이면
$$
\begin{aligned}
\mu(g \ast_f m) &= g(|G| \cdot m) + |G| \cdot f(g) \\
&= gt + |G| \cdot f(g) \\
&= \sum_{x \in G} \bigl(g(x \ast_f a) + f(g)\bigr) \\
&= \sum_{x \in G} g \ast_f (x \ast_f a) \\
&= \sum_{x \in G} (gx) \ast_f a = t
\end{aligned}
$$
이다. 끝의 등호는 $x$를 $gx$로 보내는 함수가 $G$에서 $G$로의 전단사이기 때문이다([[group-basic-properties|군의 기본 성질]]의 (10), [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)). $t = \mu(m)$이고 $\mu$가 단사이므로 $g \ast_f m = m$이다. $a = 0$이면 $x \ast_f 0 = f(x)$이다.
:::

## 예시와 반례

:::example[수직선의 뒤집기]
$G = \{e, \sigma\}$가 원소가 둘인 군이고 덧셈군 $\mathbb{R}$에 $\sigma a = -a$로 작용한다고 합시다. $f(e) = 0$, $f(\sigma) = 4$이면 $\sigma \ast_f a = 4 - a$이고, 이것은 $2$를 중심으로 뒤집는 것입니다. (4)의 식은 $\tfrac{1}{2}(0 + 4) = 2$로 고정점을 줍니다. $\mathbb{R}^G = \{0\}$이므로 고정점은 $2$ 하나입니다.
:::

:::example[정삼각형의 회전]
$G = \{e, \sigma, \sigma^2\}$의 $\sigma$가 덧셈군 $\mathbb{C}$에 $\omega = -\tfrac{1}{2} + \tfrac{\sqrt{3}}{2}i$를 곱하는 것으로 작용하고, $c \in \mathbb{C}$에 대하여 $f(\sigma) = c$인 교차 준동형 $f$가 주는 아핀 작용을 봅시다. $\omega^2 + \omega + 1 = 0$이므로 $\sigma$의 거듭제곱 셋으로 옮긴 것을 더하면 $0$이고, 이런 $f$가 있습니다. $f(\sigma^2) = c + \omega c$입니다. $0$은 $\sigma$에 의해 $c$로, $\sigma^2$에 의해 $c + \omega c$로 갑니다. 세 점의 평균 $\tfrac{1}{3}(2c + \omega c)$가 고정점이고, $c \ne 0$이면 세 점은 이 점을 중심으로 하는 정삼각형의 꼭짓점입니다.
:::

:::counterexample[고정점이 없는 유한군의 작용]
(4)에서 $\mu$가 전단사라는 가정을 뺄 수 없습니다. $G = \{e, \sigma\}$가 $\mathbb{Z}$에 $\sigma a = -a$로 작용하고 $f(\sigma) = 1$이면 $\sigma \ast_f a = 1 - a$입니다. $a = 1 - a$인 정수는 없으므로 고정점이 없습니다. 수직선에서 보면 $\tfrac{1}{2}$을 중심으로 뒤집는 것인데 $\tfrac{1}{2}$이 정수가 아닙니다. (2)에 의해 $[f] \ne 0$입니다.
:::

:::counterexample[무한군의 평행이동]
$G = (\mathbb{Z}, +)$가 $\mathbb{R}$에 자명하게 작용하고 $f(n) = n$이면 $n \ast_f a = a + n$입니다. 고정점이 없습니다. $\mathbb{R}$에서는 어떤 자연수로도 나눌 수 있지만 $G$가 무한하므로 평균을 낼 수 없습니다.
:::

## 확인 질문

:::check[$f = 0$이면 아핀 작용의 고정점 전체는?]
$g \ast_f a = ga$이므로 $A^G$입니다. $0$이 고정점이므로 (2)의 $a + A^G$에 $a = 0$을 넣은 것과 같습니다.
:::

:::check[$A$가 $G$-가군이고 $A^G = \{0\}$이면 아핀 작용의 고정점은 몇 개까지 있을 수 있는가?]
하나까지입니다. (2)에 의해 고정점이 있으면 고정점 전체는 $a + \{0\}$입니다. 위의 정수의 예처럼 하나도 없을 수도 있습니다.
:::
