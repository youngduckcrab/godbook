---
title: 낮은 차수의 코사이클
title_en: Cocycles in Low Degrees
aliases: [1-코사이클, 2-코사이클, 1-코경계, 2-코경계, 코사이클 조건, 정규화된 2-코사이클, 1-cocycle, 2-cocycle, cocycle condition, normalized cocycle]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 1-코사이클과 2-코사이클의 조건을 식으로 적고, 그 조건에서 항등원과 역원에서의 값에 관한 등식을 얻는다. 모든 2차 코호몰로지류는 항등원이 든 자리에서 값이 0 인 정규화된 2-코사이클을 갖는다. 작용이 자명하면 1차 코호몰로지 군은 G 에서 A 로의 준동형의 군이다. 곱 표기로 쓴 조건도 함께 적는다.
requires: [group, g-module, group-cochain-complex, cohomology-groups-of-a-group, group-homomorphism, canonical-homomorphism, invariants-and-norm-map, order-divides-group-order]
proof: full
sources:
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/LowDegree.lean:96–100, 123–127, 133–142 (d₀₁, d₁₂, d₂₃), 499–504 (IsCocycle₁, IsCocycle₂), 512–538 (항등원과 역원에서의 값), 550–555 (IsCoboundary₁, IsCoboundary₂), 631–636, 683–688 (곱 표기의 조건), 999–1004 (H1IsoOfIsTrivial)"
    checked: original
    note: "출처의 두 코사이클 조건은 이 항목의 (1), (2)의 등식과 항의 순서만 다르다. map_one_of_isCocycle₁, map_one_fst_of_isCocycle₂, map_one_snd_of_isCocycle₂ 와 역원에 관한 두 정리가 (1)과 (2)의 뒷부분이다. H1IsoOfIsTrivial 은 작용이 자명한 표현에서 H¹ 이 군 준동형 G → A 의 군과 동형이라는 것이다. (4)이다. 곱 표기의 조건은 (5)와 같다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.1절, 비동차 코사슬을 말하는 문단 p.14"
    checked: original
    note: "출처는 1-코사이클의 조건 ϕ(gh) = gϕ(h) + ϕ(g) 를 적고 'behaving like a homomorphism, but not quite' 라고 덧붙인다. 반례 '준동형이 아닌 1-코사이클'이 이것의 예이다."
  - ref: hatui-singla-projective-representations
    loc: "1절, Definition 1.0.4 p.3, Definition 1.0.7 p.4"
    checked: original
    note: "출처는 값이 체의 곱셈군에 있고 작용이 자명한 경우에 α(x, 1) = α(1, x) = 1 까지 넣어 2-코사이클을 정의하고, 2-코경계를 μ(1) = 1 인 함수 μ 로 만든다. 이 항목의 정규화된 2-코사이클과, (3)의 (iii)에서 c(e) = 0 인 함수 c 로 만든 2-코경계에 해당한다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.4절, Proposition 2.14 의 증명 p.21"
    checked: original
    note: "출처는 유한군이 ℤ 에 자명하게 작용할 때 1-코사이클이 군 준동형이고 값이 0 뿐이라고 적는다. 예시 '유한군과 자명한 정수'와 같은 내용이다."
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/FiniteCyclic.lean:76–86 (groupCohomologyIsoEven)"
    checked: original
    note: "유한 순환군의 0 이 아닌 짝수 차수의 코호몰로지를 노름 사상과 ρ(g) − 1 로 적은 것이다. 예시 '원소가 둘인 군의 2차 코호몰로지'는 원소가 둘이고 차수가 2 인 경우와 같은 대상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $A$가 [[g-module|G-가군]]이라 하자. 코사슬 $C^n(G, A)$와 코경계 사상 $d^n$은 [[group-cochain-complex|군의 코사슬 복합체]]의 것이고, $Z^n(G, A)$, $B^n(G, A)$, $H^n(G, A)$와 코호몰로지류 $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이다. 아래에서 $g$, $h$, $k$는 $G$의 원소이다.

**정규화된 2-코사이클.** $f \in Z^2(G, A)$가 모든 $g$에서 $f(e, g) = 0$이고 $f(g, e) = 0$이면 $f$를 **정규화된**(normalized) 2-코사이클이라 한다.

1. (1-코사이클과 1-코경계) $f \in C^1(G, A)$가 $Z^1(G, A)$에 속하는 것은 정확히 모든 $g$, $h$에서
   $$
   f(gh) = f(g) + g\,f(h)
   $$
   일 때이다. 그때 $f(e) = 0$이고 모든 $g$에서 $f(g^{-1}) = -g^{-1}f(g)$이다. $B^1(G, A)$의 원소는 정확히 $a \in A$에 대하여 각 $g$를 $ga - a$로 보내는 함수이다.
2. (2-코사이클과 2-코경계) $f \in C^2(G, A)$가 $Z^2(G, A)$에 속하는 것은 정확히 모든 $g$, $h$, $k$에서
   $$
   \begin{aligned}
   &g\,f(h, k) + f(g, hk) \\
   &\quad = f(gh, k) + f(g, h)
   \end{aligned}
   $$
   일 때이다. 이 등식을 **2-코사이클 조건**(2-cocycle condition)이라 한다. 그때 모든 $g$에서 $f(e, g) = f(e, e)$, $f(g, e) = g\,f(e, e)$이고
   $$
   \begin{aligned}
   &g\,f(g^{-1}, g) + g\,f(e, e) \\
   &\quad = f(g, g^{-1}) + f(e, e)
   \end{aligned}
   $$
   이다. $B^2(G, A)$의 원소는 정확히 함수 $c : G \to A$에 대하여 각 $(g, h)$를 $g\,c(h) - c(gh) + c(g)$로 보내는 함수이다.
3. (정규화)
   - (i) $f \in Z^2(G, A)$가 정규화된 것은 정확히 $f(e, e) = 0$일 때이다.
   - (ii) $f \in Z^2(G, A)$이고 $c : G \to A$가 모든 값이 $f(e, e)$인 함수이면 $f - d^1c$는 정규화된 2-코사이클이고 $[f - d^1c] = [f]$이다. 따라서 $H^2(G, A)$의 원소는 모두 정규화된 2-코사이클의 코호몰로지류이다.
   - (iii) $f \in Z^2(G, A)$가 정규화되어 있고 $c : G \to A$가 함수일 때, $f + d^1c$가 정규화된 것은 정확히 $c(e) = 0$일 때이다. 따라서 정규화된 두 2-코사이클 $f$, $f'$에 대하여 $[f] = [f']$인 것은 정확히 $c(e) = 0$이고 $f' = f + d^1c$인 함수 $c : G \to A$가 있을 때이다.
4. (자명한 작용) $A$가 자명한 $G$-가군이면 $B^1(G, A) = \{0\}$이고, $Z^1(G, A)$는 $G$에서 $A$로의 [[group-homomorphism|군 준동형]] 전체에 값마다의 덧셈을 준 군이다. 따라서 준동형 $f$를 $[f]$로 보내는 함수는 이 군에서 $H^1(G, A)$로의 동형사상이다.
5. (곱 표기) $A$를 곱 표기로 쓰고 작용의 값을 $g(a)$로 쓰면, (1)의 조건은 $f(gh) = f(g) \cdot g(f(h))$이고 1-코경계는 $a \in A$에 대하여 $g$를 $g(a)\,a^{-1}$로 보내는 함수이다. 2-코사이클 조건은
   $$
   \begin{aligned}
   &g(f(h, k)) \cdot f(g, hk) \\
   &\quad = f(gh, k) \cdot f(g, h)
   \end{aligned}
   $$
   이고, 2-코경계는 함수 $c : G \to A$에 대하여 $(g, h)$를 $g(c(h))\,c(gh)^{-1}c(g)$로 보내는 함수이다.
:::

:::english
Let $G$ be a group with identity $e$ and let $A$ be a $G$-module. The cochains $C^n(G, A)$ and the coboundary maps $d^n$ are those of the entry on the cochain complex of a group; $Z^n(G, A)$, $B^n(G, A)$, $H^n(G, A)$ and cohomology classes $[f]$ are those of the entry on cohomology groups. Below, $g$, $h$, $k$ are elements of $G$.

**Normalized 2-cocycles.** If $f \in Z^2(G, A)$ satisfies $f(e, g) = 0$ and $f(g, e) = 0$ for all $g$, then $f$ is called a **normalized** 2-cocycle.

1. (1-cocycles and 1-coboundaries) $f \in C^1(G, A)$ belongs to $Z^1(G, A)$ exactly when
   $$
   f(gh) = f(g) + g\,f(h)
   $$
   for all $g$, $h$. In that case $f(e) = 0$, and $f(g^{-1}) = -g^{-1}f(g)$ for all $g$. The elements of $B^1(G, A)$ are exactly the functions sending each $g$ to $ga - a$, for $a \in A$.
2. (2-cocycles and 2-coboundaries) $f \in C^2(G, A)$ belongs to $Z^2(G, A)$ exactly when
   $$
   \begin{aligned}
   &g\,f(h, k) + f(g, hk) \\
   &\quad = f(gh, k) + f(g, h)
   \end{aligned}
   $$
   for all $g$, $h$, $k$. This equation is called the **2-cocycle condition**. In that case, for all $g$, $f(e, g) = f(e, e)$, $f(g, e) = g\,f(e, e)$ and
   $$
   \begin{aligned}
   &g\,f(g^{-1}, g) + g\,f(e, e) \\
   &\quad = f(g, g^{-1}) + f(e, e).
   \end{aligned}
   $$
   The elements of $B^2(G, A)$ are exactly the functions sending each $(g, h)$ to $g\,c(h) - c(gh) + c(g)$, for functions $c : G \to A$.
3. (Normalization)
   - (i) $f \in Z^2(G, A)$ is normalized exactly when $f(e, e) = 0$.
   - (ii) If $f \in Z^2(G, A)$ and $c : G \to A$ is the function all of whose values are $f(e, e)$, then $f - d^1c$ is a normalized 2-cocycle and $[f - d^1c] = [f]$. Hence every element of $H^2(G, A)$ is the cohomology class of a normalized 2-cocycle.
   - (iii) If $f \in Z^2(G, A)$ is normalized and $c : G \to A$ is a function, then $f + d^1c$ is normalized exactly when $c(e) = 0$. Hence for two normalized 2-cocycles $f$, $f'$ we have $[f] = [f']$ exactly when there is a function $c : G \to A$ with $c(e) = 0$ and $f' = f + d^1c$.
4. (Trivial actions) If $A$ is a trivial $G$-module, then $B^1(G, A) = \{0\}$, and $Z^1(G, A)$ is the group of all group homomorphisms from $G$ to $A$ with pointwise addition. Hence the function sending a homomorphism $f$ to $[f]$ is an isomorphism from this group to $H^1(G, A)$.
5. (Multiplicative notation) If $A$ is written multiplicatively and the values of the action are written $g(a)$, then the condition in (1) reads $f(gh) = f(g) \cdot g(f(h))$, and the 1-coboundaries are the functions sending $g$ to $g(a)\,a^{-1}$, for $a \in A$. The 2-cocycle condition reads
   $$
   \begin{aligned}
   &g(f(h, k)) \cdot f(g, hk) \\
   &\quad = f(gh, k) \cdot f(g, h),
   \end{aligned}
   $$
   and the 2-coboundaries are the functions sending $(g, h)$ to $g(c(h))\,c(gh)^{-1}c(g)$, for functions $c : G \to A$.
:::

## 직관

$1$-코사이클의 조건 $f(gh) = f(g) + g\,f(h)$는 준동형의 조건 $f(gh) = f(g) + f(h)$에 작용이 끼어든 것입니다. 작용이 자명하면 둘은 같고, 그때 $1$차 코호몰로지 군은 준동형의 군입니다.

$2$-코사이클의 조건은 결합법칙에서 나온 식으로 읽을 수 있습니다. 세 원소 $g$, $h$, $k$를 곱하는 두 가지 순서 $g(hk)$와 $(gh)k$가 등식의 두 변에 하나씩 들어 있습니다. 왼쪽 변은 $h$와 $k$를 먼저 묶을 때, 오른쪽 변은 $g$와 $h$를 먼저 묶을 때 나오는 두 값의 합입니다.

(3)은 계산을 줄여 줍니다. 코호몰로지류만 알면 되는 자리에서는 항등원이 든 값이 모두 $0$인 대표를 쓸 수 있습니다. 그런 대표끼리의 차이는 $c(e) = 0$인 함수 $c$로만 적힙니다. $1$-코사이클에서는 $f(e) = 0$이 저절로 성립하므로 따로 정규화할 것이 없습니다.

## 증명

:::idea
군의 코사슬 복합체의 (4)에 적은 $d^0$, $d^1$, $d^2$의 식을 옮겨 적고, 조건에 $e$나 $g^{-1}$를 대입한다.
:::

:::hint
(2)의 등식은 2-코사이클 조건에 $(e, e, g)$, $(g, e, e)$, $(g, g^{-1}, g)$를 넣어 얻는다. (3)은 값 $f(e, e)$ 하나만 살피면 된다.
:::

:::proof
**(1)** 군의 코사슬 복합체의 (4)에 의해 $d^1f = 0$은 모든 $g$, $h$에서 $g\,f(h) - f(gh) + f(g) = 0$이라는 것이고, $B^1(G, A)$의 원소는 $d^0a$이다. $f \in Z^1(G, A)$라 하자. $g = h = e$로 두면 $f(e) = f(e) + f(e)$이므로 $f(e) = 0$이다. 조건에 $(g^{-1}, g)$를 넣으면 $0 = f(g^{-1}) + g^{-1}f(g)$이다.

**(2)** 같은 (4)에 의해 $d^2f = 0$은 $g\,f(h, k) - f(gh, k) + f(g, hk) - f(g, h) = 0$이라는 것이고, $B^2(G, A)$의 원소는 $c \in C^1(G, A)$에 대한 $d^1c$이다. $f \in Z^2(G, A)$라 하자. 조건에 $(e, e, g)$를 넣으면
$$
f(e, g) + f(e, g) = f(e, g) + f(e, e)
$$
이므로 $f(e, g) = f(e, e)$이다. $(g, e, e)$를 넣으면
$$
\begin{aligned}
&g\,f(e, e) + f(g, e) \\
&\quad = f(g, e) + f(g, e)
\end{aligned}
$$
이므로 $f(g, e) = g\,f(e, e)$이다. $(g, g^{-1}, g)$를 넣으면
$$
\begin{aligned}
&g\,f(g^{-1}, g) + f(g, e) \\
&\quad = f(e, g) + f(g, g^{-1})
\end{aligned}
$$
이고, 앞의 두 등식을 넣으면 셋째 등식이 된다.

**(3)** (i) 정규화되어 있으면 정의에 의해 $f(e, e) = 0$이다. 거꾸로 $f(e, e) = 0$이면 (2)에 의해 모든 $g$에서 $f(e, g) = 0$이고 $f(g, e) = g0 = 0$이다.

(ii) $(d^1c)(g, h) = g\,f(e, e) - f(e, e) + f(e, e) = g\,f(e, e)$이므로 $(d^1c)(e, e) = f(e, e)$이다. $B^2(G, A) \subseteq Z^2(G, A)$이므로 $f - d^1c \in Z^2(G, A)$이고, $(e, e)$에서의 값이 $0$이므로 (i)에 의해 정규화된 것이다. $f - (f - d^1c) = d^1c$이므로 두 류는 같다.

(iii) $f + d^1c \in Z^2(G, A)$이고
$$
\begin{aligned}
&(f + d^1c)(e, e) \\
&\quad = 0 + c(e) - c(e) + c(e) \\
&\quad = c(e)
\end{aligned}
$$
이므로 (i)에 의해 첫 문장이 성립한다. $[f] = [f']$인 것은 정확히 $f' - f = d^1c$인 $c : G \to A$가 있을 때이고, 그런 $c$에 대하여 $f' = f + d^1c$가 정규화되어 있으므로 $c(e) = 0$이다.

**(4)** 작용이 자명하면 $ga - a = 0$이므로 $B^1(G, A) = \{0\}$이고, (1)의 조건은 $f(gh) = f(g) + f(h)$이다. $C^1(G, A)$의 덧셈은 값마다의 덧셈이다. $f$를 $f + \{0\}$으로 보내는 함수 $Z^1(G, A) \to H^1(G, A)$는 전사인 준동형이고 핵이 $\{0\}$이므로 동형사상이다([[canonical-homomorphism|표준 준동형]]).

**(5)** (1)과 (2)의 식에서 합을 곱으로, $-a$를 $a^{-1}$로, $g\,a$를 $g(a)$로 바꾸어 적은 것이다.
:::

## 예시와 반례

:::example[원소가 둘인 군의 2차 코호몰로지]
$G = \{e, \sigma\}$가 원소가 둘인 군이고 $A$가 $G$-가군이라 합시다. 정규화된 $2$-코사이클은 값 $a = f(\sigma, \sigma)$ 하나로 정해집니다. 어떤 $a$가 나올까요? $f(e, e) = f(e, \sigma) = f(\sigma, e) = 0$이고 $f(\sigma, \sigma) = a$인 함수 $f$를 생각합시다. $g$, $h$, $k$ 가운데 하나가 $e$이면 2-코사이클 조건의 양변은 저절로 같습니다. $g = e$이면 양변이 $f(h, k)$, $h = e$이면 양변이 $f(g, k)$, $k = e$이면 양변이 $f(g, h)$입니다. 남은 $(\sigma, \sigma, \sigma)$에서 조건은 $\sigma a = a$입니다. 따라서 $a$는 $A^G$의 아무 원소나 됩니다.

$c(e) = 0$이고 $c(\sigma) = b$이면 $(d^1c)(\sigma, \sigma) = \sigma b - c(e) + b = \operatorname{Nm}_G(b)$입니다. (3)의 (iii)에 의해 두 류가 같은 것은 정확히 $a$의 차가 $\operatorname{Nm}_G(b)$ 꼴일 때이므로
$$
H^2(G, A) \cong A^G / \operatorname{Nm}_G(A)
$$
입니다. $A = \mathbb{Z}$이면 작용이 자명할 때 $\mathbb{Z}/2\mathbb{Z}$이고, $\sigma a = -a$일 때 $\{0\}$입니다. $A^G$와 $\operatorname{Nm}_G$는 [[invariants-and-norm-map|불변원과 노름 사상]]의 것입니다.
:::

:::example[유한군과 자명한 정수]
$G$가 유한군이고 $\mathbb{Z}$에 자명하게 작용하면 (4)에 의해 $H^1(G, \mathbb{Z})$는 준동형 $f : G \to \mathbb{Z}$의 군입니다. $g \in G$이면 $|G| \cdot f(g) = f(g^{|G|}) = f(e) = 0$이므로([[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)) $f(g) = 0$입니다. 따라서 $H^1(G, \mathbb{Z}) = \{0\}$입니다.
:::

:::counterexample[준동형이 아닌 1-코사이클]
$G = \{e, \sigma\}$가 $\mathbb{Z}$에 $\sigma a = -a$로 작용하면 $f(e) = 0$, $f(\sigma) = 1$은 $1$-코사이클입니다. $f(\sigma) + \sigma f(\sigma) = 1 - 1 = 0 = f(\sigma^2)$이고, $e$가 든 경우에는 조건이 저절로 성립합니다. 그러나 $f(\sigma) + f(\sigma) = 2 \ne f(\sigma^2)$이므로 $f$는 준동형이 아닙니다. (4)에서 작용이 자명하다는 가정을 뺄 수 없습니다.
:::

:::counterexample[정규화되지 않은 2-코사이클]
$A$가 자명한 $G$-가군이고 $a \in A$가 $0$이 아니면, 모든 값이 $a$인 함수 $f : G^2 \to A$는 $2$-코사이클입니다. 조건의 양변이 모두 $a + a$이기 때문입니다. $f(e, e) = a \ne 0$이므로 정규화된 것은 아닙니다. 모든 값이 $a$인 $c : G \to A$에 대하여 $d^1c = f$이므로 $[f] = 0$이고, (3)의 (ii)가 주는 정규화된 대표는 모든 값이 $0$인 함수입니다.
:::

## 확인 질문

:::check[$f$가 정규화된 $2$-코사이클이면 $f(g, g^{-1})$과 $f(g^{-1}, g)$는 어떤 관계인가?]
(2)의 셋째 등식에 $f(e, e) = 0$을 넣으면 $f(g, g^{-1}) = g\,f(g^{-1}, g)$입니다. 작용이 자명하면 두 값은 같습니다.
:::

:::check[$f$가 $1$-코사이클이고 $f(g) = 0$, $f(h) = 0$이면 $f(gh)$와 $f(g^{-1})$은?]
둘 다 $0$입니다. $f(gh) = f(g) + g\,f(h) = 0 + g0 = 0$이고 $f(g^{-1}) = -g^{-1}f(g) = 0$입니다. $f(e) = 0$이므로 $f(g) = 0$인 $g$ 전체는 $G$의 부분군입니다.
:::
