---
title: ℝⁿ⁺¹ 의 단위구면
title_en: Unit Sphere in Euclidean Space
aliases: [단위구면, n차원 구면, 노름으로 나누는 함수, unit sphere, n-sphere]
kind: definition
field: algebraic-topology
msc: ["55M25", "54D30"]
level: undergrad
summary: 노름이 1 인 점 전체로 단위구면을 정의한다. 단위구면은 콤팩트하고, 원점을 뺀 공간은 노름으로 나누는 함수를 거쳐 단위구면으로 변형 수축된다. 어느 점에서도 서로 반대쪽 점을 값으로 갖지 않는 두 연속함수는 호모토픽이고, 전사가 아닌 연속함수는 상수함수와 호모토픽이다.
requires: [real-function-space, standard-basis, norm-in-inner-product-space, euclidean-metric-on-rn, continuity-of-maps-into-rn, continuity-of-sum-and-product, continuity-in-metric-spaces, heine-borel-in-rn, convex-set, open-ball, compact-space, connected-space, continuous-map, continuity-criteria, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, metric-subspace-topology, metric-space-is-hausdorff, product-topology, maps-into-a-product, max-metric-and-product-topology, homotopy-of-maps, homotopy-is-an-equivalence-relation, homotopy-equivalence, continuous-image-of-compact, deformation-retraction, contractible-space, plane-and-complex-plane, unit-circle-parametrization]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "2.1.2 소절 Functions and Relations, p.7"
    checked: original
    note: "출처는 좌표의 제곱의 합이 1 인 점 전체를 'the hollow n−sphere' 라 하고 S^n 으로 쓴다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 소절 Topological Invariance, Example 4.1.7, p.66; Theorem 4.1.27, pp.66–67"
    checked: original
    note: "(2)의 근거이다. 출처는 S^{n−1} 이 원점을 뺀 R^n 의 변형 수축임을 진술하고 F(x, t) = (1 − t)x + tx/||x|| 를 적는다. 식의 값이 원점이 아니라는 것과 F 가 연속이라는 것은 이 항목의 증명에서 따로 보인다. Example 4.1.7 은 단위 공이 축약가능하다는 것을 F(x, t) = (1 − t)x 로 보인다. (6)에 있는 것이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절, Theorem 4.1.33 의 증명, Theorem 4.1.35 와 그 증명, p.69"
    checked: original
    note: "(3)의 식과 같은 발상이다. 출처는 고정점이 없는 h : S^n → S^n 과 대척점을 주는 함수 a 에 대하여 (1 − t)h(x) + t(−x) 를 그 노름으로 나눈 것을 호모토피로 쓰고, 분모가 0 이면 노름을 비교해 1 − t = t = 1/2 이고 h(x) = x 가 된다고 적는다. 이 항목은 h 와 a 자리에 두 연속함수 f, g 를 둔다. Theorem 4.1.35 의 증명은 홀수 차원 구면에서 좌표를 둘씩 묶어 v(x) = (−x₂, x₁, …) 로 접벡터장을 만들고, x 와 수직인 단위벡터를 값으로 갖는 함수는 x 도 −x 도 값으로 갖지 않는다는 것을 쓴다. 예시 '반대쪽 점을 피하는 함수의 짝' 과 반례 '(3)의 식을 쓸 수 없지만 호모토픽한 두 함수' 는 n = 1 에서 같은 함수를 쓴다."
status: reviewed
added: 2026-12-22
updated: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
---

:::statement
$n \ge 0$은 정수이다. $\mathbb{R}^{n+1}$과 그 원소의 $k$에서의 값 $x_k$는 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]]의 것이고, $e_k$는 [[standard-basis|ℝⁿ의 표준기저]], $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|내적공간의 노름]]이다. $\mathbb{R}^{n+1}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 위상을, 그 부분집합에는 [[subspace-topology|부분공간 위상]]을, 두 공간의 곱집합에는 [[product-topology|곱위상]]을 준다. $\mathbb{R}^{n+1} - \{0\}$의 $0$은 영벡터이다. 콤팩트는 [[compact-space]], 연결은 [[connected-space]], 호모토피와 호모토픽, 영호모토픽은 [[homotopy-of-maps]], 변형 수축은 [[deformation-retraction]], 축약가능은 [[contractible-space]]의 것이다. $\varpi$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 사상이고 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋]]이다.

**단위구면.**
$$
\mathbb{S}^n = \{x \in \mathbb{R}^{n+1} : \lVert x \rVert = 1\}
$$
을 $\mathbb{R}^{n+1}$의 **단위구면**(unit sphere)이라 한다.

**노름으로 나누기.** $x \in \mathbb{R}^{n+1} - \{0\}$에서의 값이
$$
\rho(x) = \lVert x \rVert^{-1} x
$$
인 함수 $\rho : \mathbb{R}^{n+1} - \{0\} \to \mathbb{S}^n$을 둔다. 값이 $\mathbb{S}^n$에 든다는 것은 [[norm-in-inner-product-space|내적공간의 노름]]의 (4)이다.

다음이 성립한다.

1. (콤팩트) $\mathbb{S}^n$은 공집합이 아니고 콤팩트하다. $\mathbb{S}^0 = \{e_1, -e_1\}$은 원소를 둘 갖고, 그 위상은 이산위상이며, 연결이 아니다.
2. (원점을 뺀 공간) $\rho$는 연속이다. 실수 $c > 0$과 $x \in \mathbb{R}^{n+1} - \{0\}$에 대하여 $\rho(cx) = \rho(x)$이고, $x \in \mathbb{S}^n$이면 $\rho(x) = x$이다. $x \in \mathbb{R}^{n+1} - \{0\}$, $t \in [0, 1]$에서
   $$
   H(x, t) = (1 - t)x + t\rho(x)
   $$
   는 영벡터가 아니고, 이렇게 정한 $H$는 $\mathbb{R}^{n+1} - \{0\}$에서 $\mathbb{S}^n$으로의 변형 수축이다. $H$가 주는 수축사상은 $\rho$이다.
3. (반대쪽 점을 피하는 두 함수) $X$가 거리공간이고 $f, g : X \to \mathbb{S}^n$이 연속이며 모든 $x \in X$에서 $g(x) \ne -f(x)$라 하자. 그러면 모든 $x \in X$, $t \in [0, 1]$에서 $(1 - t)f(x) + tg(x)$는 영벡터가 아니고,
   $$
   F(x, t) = \rho\bigl((1 - t)f(x) + tg(x)\bigr)
   $$
   로 정한 $F : X \times [0, 1] \to \mathbb{S}^n$은 $f$에서 $g$로의 호모토피이다.
4. (전사가 아닌 함수) $X$가 거리공간이고 $f : X \to \mathbb{S}^n$이 연속이며 $y \in \mathbb{S}^n$이 $f$의 값이 아니면, $f$는 모든 값이 $-y$인 상수함수와 호모토픽이다. 따라서 전사가 아닌 연속함수 $X \to \mathbb{S}^n$은 영호모토픽이다.
5. (원) $\varpi$를 $\mathbb{S}^1$에서 $\mathbb{T}$로의 함수로 본 것은 위상동형사상이다.
6. (공) $n \ge 1$이라 하자. $\mathbb{R}^n$의 [[open-ball|닫힌 공]]
   $$
   C(0, 1) = \{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}
   $$
   은 콤팩트하고 [[convex-set|볼록]]이며 축약가능하다. 또
   $$
   \begin{aligned}
   \mathbb{S}^{n-1} &= \{x \in C(0, 1) : \lVert x \rVert = 1\} \\
   &\subseteq C(0, 1)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n \ge 0$ and give $\mathbb{R}^{n+1}$ the euclidean topology. The **unit sphere** is $\mathbb{S}^n = \{x \in \mathbb{R}^{n+1} : \lVert x \rVert = 1\}$, and $\rho : \mathbb{R}^{n+1} - \{0\} \to \mathbb{S}^n$ is $\rho(x) = \lVert x \rVert^{-1}x$. (1) $\mathbb{S}^n$ is nonempty and compact; $\mathbb{S}^0 = \{e_1, -e_1\}$ is a two-point discrete space and is not connected. (2) $\rho$ is continuous, $\rho(cx) = \rho(x)$ for $c > 0$, $\rho(x) = x$ on $\mathbb{S}^n$, and $H(x,t) = (1-t)x + t\rho(x)$ is a deformation retraction of $\mathbb{R}^{n+1} - \{0\}$ onto $\mathbb{S}^n$ whose retraction is $\rho$. (3) If $X$ is a metric space and $f, g : X \to \mathbb{S}^n$ are continuous with $g(x) \ne -f(x)$ for all $x$, then $(1-t)f(x) + tg(x)$ is never zero and $\rho((1-t)f(x) + tg(x))$ is a homotopy from $f$ to $g$. (4) If $X$ is a metric space and a continuous $f : X \to \mathbb{S}^n$ misses the point $y \in \mathbb{S}^n$, then $f$ is homotopic to the constant map with value $-y$; so a continuous map $X \to \mathbb{S}^n$ that is not surjective is null-homotopic. (5) $\varpi$ restricts to a homeomorphism from $\mathbb{S}^1$ onto $\mathbb{T}$. (6) For $n \ge 1$ the closed ball $C(0,1) \subseteq \mathbb{R}^n$ is compact, convex and contractible, and $\mathbb{S}^{n-1} = \{x \in C(0,1) : \lVert x \rVert = 1\} \subseteq C(0,1)$.
:::

## 직관

$\rho$는 원점이 아닌 점을 원점에서 그 점으로 가는 반직선을 따라 노름이 $1$인 자리로 옮깁니다. 같은 반직선 위의 점은 모두 같은 곳으로 가므로, 원점을 뺀 공간을 반직선을 따라 구면으로 모을 수 있습니다. (2)가 이것을 말합니다.

(3)은 구면 안에서 두 점을 잇는 방법입니다. 두 점을 $\mathbb{R}^{n+1}$ 안에서 선분으로 이은 다음 $\rho$로 구면에 옮깁니다. 이 방법이 막히는 것은 선분이 원점을 지날 때뿐이고, 구면의 두 점을 잇는 선분이 원점을 지나는 것은 두 점이 서로 반대쪽 점일 때입니다. (4)에서는 $f$의 값이 아닌 점 $y$의 반대쪽 점 $-y$를 상수함수의 값으로 잡습니다. $f(x)$의 반대쪽에 $-y$가 놓이려면 $f(x) = y$여야 하는데 그런 $x$가 없으므로 (3)을 쓸 수 있습니다.

## 증명

:::idea
(2)와 (3)은 모두 "선분이 원점을 지나지 않는다"를 확인하고 $\rho$를 합성하는 것이다. (2)의 선분은 한 반직선 위에 있어 양수배로만 움직인다. (3)에서는 원점을 지난다고 하고 노름을 비교한다. (4)는 (3)에서 $g$를 상수함수로 둔 것이다.
:::

:::hint
$(1 - t)f(x) + tg(x)$가 영벡터이면 $(1 - t)f(x) = -tg(x)$이다. 양변의 노름을 비교해 $t$를 구한다.
:::

:::proof
**(1)** [[norm-in-inner-product-space|내적공간의 노름]]의 (8)에 의해 $e_1$은 단위벡터이므로 $e_1 \in \mathbb{S}^n$이다. $x$에서의 값이 $\lVert x \rVert$인 함수 $\mathbb{R}^{n+1} \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 연속이고, $\{1\}$은 [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (2)에 의해 $\mathbb{R}$의 닫힌집합이다. $\mathbb{S}^n$은 이 함수에 의한 $\{1\}$의 역상이므로 [[continuity-criteria|연속의 판정]]의 (1)에 의해 닫힌집합이다. $x \in \mathbb{S}^n$이면 같은 (4)의 (i)에서 $z = 0$으로 두어 모든 $k$에서 $|x_k| \le \lVert x \rVert = 1$이므로, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에 의해 $\mathbb{S}^n$은 유계이다. 같은 항목의 (3)에 의해 $\mathbb{S}^n$은 콤팩트하다.

$n = 0$이라 하자. $x \in \mathbb{R}^1$이면 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (2)와 (4)에 의해 $\lVert x \rVert = |x_1|$이므로, $x \in \mathbb{S}^0$인 것은 정확히 $x_1 = 1$이거나 $x_1 = -1$일 때, 곧 $x = e_1$이거나 $x = -e_1$일 때이다. $1 \ne -1$이므로 두 점은 다르다. $x$에서의 값이 $x_1$인 함수는 (4)의 (i)에 의해 연속이므로 $\{e_1\} = \{x \in \mathbb{S}^0 : x_1 > 0\}$과 $\{-e_1\} = \{x \in \mathbb{S}^0 : x_1 < 0\}$은 $\mathbb{S}^0$에서 열려 있다. 따라서 $\mathbb{S}^0$의 네 부분집합이 모두 열려 있어 위상은 이산위상이고, $(\{e_1\}, \{-e_1\})$은 [[connected-space|연결공간]]의 뜻에서 $\mathbb{S}^0$의 분리이다. 곧 $\mathbb{S}^0$은 연결이 아니다.

**(2)** $E = \mathbb{R}^{n+1} - \{0\}$이라 하자. $x \in E$이면 $\lVert x \rVert > 0$이다([[norm-in-inner-product-space|내적공간의 노름]]의 (1)). $x$에서의 값이 $\lVert x \rVert$인 함수를 $E$에서 $\mathbb{R} - \{0\}$으로의 함수로 본 것은 [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)와 (3)의 (i)에 의해 연속이고, 실수 $r \ne 0$에서의 값이 $r^{-1}$인 함수 $\mathbb{R} - \{0\} \to \mathbb{R}$는 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)과 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)에 의해 연속이다. 그 합성, 곧 $x$에서의 값이 $\lVert x \rVert^{-1}$인 함수 $u : E \to \mathbb{R}$는 연속이다([[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (1)). $\rho(x) = u(x)x$이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)과 부분공간 위상과 연속의 (3)의 (i)에 의해 $\rho$는 연속이다($E$의 위상은 [[metric-subspace-topology|거리 부분공간의 위상]]의 (1)에 의해 부분공간 거리의 위상이다).

$c > 0$이면 $\lVert cx \rVert = c\lVert x \rVert$이므로([[norm-in-inner-product-space|내적공간의 노름]]의 (3)) $\rho(cx) = c^{-1}\lVert x \rVert^{-1}cx = \rho(x)$이다. $\lVert x \rVert = 1$이면 $\rho(x) = x$이다.

$x \in E$, $t \in [0, 1]$이라 하면
$$
H(x, t) = \bigl((1 - t) + t\lVert x \rVert^{-1}\bigr)x
$$
이다. $1 - t$와 $t\lVert x \rVert^{-1}$은 $0$ 이상이고 둘이 함께 $0$일 수 없으므로 괄호 안은 양수이고, $H(x, t) \ne 0$이다. 따라서 $H : E \times [0, 1] \to E$이다. $E \times [0, 1]$의 곱위상은 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)에 의해 최대 거리의 위상이고, 두 사영은 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)의 (i)에 의해 연속이다. 그래서 $(x, t)$에서의 값이 각각 $x$, $\rho(x)$, $t$, $1 - t$인 함수는 모두 연속이고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (3)에 의해 $H$는 $\mathbb{R}^{n+1}$로 가는 함수로서, 따라서 $E$로 가는 함수로서 연속이다. $H(x, 0) = x$, $H(x, 1) = \rho(x) \in \mathbb{S}^n$이고, $a \in \mathbb{S}^n$이면 $\rho(a) = a$이므로 모든 $t$에서 $H(a, t) = a$이다. 곧 $H$는 [[deformation-retraction|변형 수축]]의 조건 (i)–(iii)을 만족하고, 그 항목의 (1)의 (a)에 의해 $H$가 주는 수축사상은 $\rho$이다.

**(3)** $x \in X$, $t \in [0, 1]$이고 $(1 - t)f(x) + tg(x) = 0$이라 하자. $(1 - t)f(x) = -tg(x)$의 양변의 노름은 $1 - t$와 $t$이므로 $t = 1/2$이고, 그러면 $g(x) = -f(x)$가 되어 가정과 어긋난다. 따라서 $(1 - t)f(x) + tg(x)$는 영벡터가 아니고 $F$가 정해진다. $f$, $g$를 $\mathbb{R}^{n+1}$로 가는 함수로 본 것은 연속이고([[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)), $X \times [0, 1]$의 곱위상은 최대 거리의 위상이므로, (2)에서와 같이 $(x, t)$에서의 값이 $(1 - t)f(x) + tg(x)$인 함수 $X \times [0, 1] \to E$는 연속이다. 여기에 $\rho$를 합성한 $F$는 연속이다. $F(x, 0) = \rho(f(x)) = f(x)$이고 $F(x, 1) = \rho(g(x)) = g(x)$이다.

**(4)** $\lVert -y \rVert = 1$이므로 $-y \in \mathbb{S}^n$이고, 모든 값이 $-y$인 함수 $g : X \to \mathbb{S}^n$은 연속이다([[continuous-map|위상공간 사이의 연속함수]]의 (2)). $g(x) = -f(x)$이면 $f(x) = y$인데 그런 $x \in X$는 없다. (3)에 의해 $f$는 $g$와 호모토픽이다. 전사가 아니면 그런 $y$가 있으므로 뒤의 말이 따른다.

**(5)** [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (3)의 (i)에 의해 $\varpi : \mathbb{R}^2 \to \mathbb{C}$는 위상동형사상이고, $\varpi(x) \in \mathbb{T}$인 것은 정확히 $x \in \mathbb{S}^1$일 때이다. 따라서 $\varpi(\mathbb{S}^1) = \mathbb{T}$이고, [[subspace-and-continuity|부분공간 위상과 연속]]의 (5)에 의해 제한은 위상동형사상이다.

**(6)** 콤팩트한 것은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3), 볼록인 것은 [[convex-set|볼록집합]]의 (3)이다. $0 \in C(0, 1)$이므로 공집합이 아니다. $x \in C(0, 1)$, $t \in [0, 1]$이면 $\lVert (1 - t)x \rVert = (1 - t)\lVert x \rVert \le 1$이므로 $(x, t)$에서의 값이 $(1 - t)x$인 함수 $C(0, 1) \times [0, 1] \to C(0, 1)$이 있고, (2)에서와 같이 연속이다. $t = 0$에서 $x$, $t = 1$에서 $0$이므로 이것은 항등함수에서 상수함수로의 호모토피이다. 따라서 [[contractible-space|축약가능한 공간]]의 정의에 의해 $C(0, 1)$은 축약가능하다. $\lVert x \rVert = 1$이면 $\lVert x \rVert \le 1$이므로 마지막 식이 성립한다.
:::

## 예시와 반례

:::example[반대쪽 점을 피하는 함수의 짝]
$n = 1$이고 $J$가 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 직각 회전 $Jx = (-x_2, x_1)$이라 하자. 그 항목의 (5)의 (iv)에 의해 $\lVert Jx \rVert = \lVert x \rVert$이고 $\langle Jx, x \rangle = 0$이다. $x \in \mathbb{S}^1$에서 $Jx = -x$이면 $\langle Jx, x \rangle = -1$이 되어 어긋나므로 $Jx \ne -x$이다. 따라서 (3)에 의해 $\mathbb{S}^1$의 항등함수는 $x$에서의 값이 $Jx$인 함수와 호모토픽이다. 가운데 시각 $t = 1/2$의 값은 $\rho\bigl(\tfrac{1}{2}(x + Jx)\bigr) = \rho(x + Jx)$이다.
:::

:::counterexample[(3)의 식을 쓸 수 없지만 호모토픽한 두 함수]
$f$가 $\mathbb{S}^1$의 항등함수이고 $g(x) = -x$이면 모든 $x$에서 $g(x) = -f(x)$이고, $t = 1/2$에서 $(1 - t)f(x) + tg(x) = 0$이 되어 $F$의 식이 정해지지 않는다. 그래도 $f$와 $g$는 호모토픽이다. 위 예시에 의해 $f$는 $J$를 $\mathbb{S}^1$로 제한한 함수와 호모토픽이다. 또 $-x = -Jx$이면 $Jx = x$이고 $\langle Jx, x \rangle = 1$이 되어 어긋나므로 $-x \ne -Jx$이고, (3)에 의해 $J$의 제한은 $g$와 호모토픽이다. 호모토픽이라는 관계는 추이적이다([[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)). 곧 (3)의 조건은 호모토픽이기 위한 필요조건이 아니다.
:::

## 확인 질문

:::check[$\mathbb{S}^0$에서 $\mathbb{S}^0$으로의 함수 가운데 영호모토픽인 것은 무엇인가?]
(1)에 의해 $\mathbb{S}^0$의 위상은 이산위상이므로 $\mathbb{S}^0 \to \mathbb{S}^0$인 함수 넷은 모두 연속이고, [[homotopy-of-maps|연속사상의 호모토피]]의 (8)에 의해 두 함수가 호모토픽한 것은 같을 때뿐이다. 따라서 영호모토픽인 것은 상수함수 둘이고, 항등함수와 두 점을 맞바꾸는 함수는 영호모토픽이 아니다. 뒤의 둘은 전사이므로 (4)와 어긋나지 않는다.
:::

:::check[$\mathbb{R}^{n+1} - \{0\}$은 $\mathbb{S}^n$과 호모토피 동치이고 위상동형이기도 한가?]
호모토피 동치이지만 위상동형은 아니다. (2)와 [[homotopy-equivalence|호모토피 동치]]의 (4)에 의해 두 공간은 호모토피 동치이다. 한편 자연수 $k$마다 $ke_1 \in \mathbb{R}^{n+1} - \{0\}$이고 그 첫째 좌표는 $k$이므로 $\mathbb{R}^{n+1} - \{0\}$은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에 의해 유계가 아니고, 그 (3)에 의해 콤팩트하지 않다. $\mathbb{S}^n$은 (1)에 의해 콤팩트하고 콤팩트성은 위상동형사상으로 옮겨진다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)).
:::
