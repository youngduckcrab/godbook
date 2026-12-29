---
title: 쇤플리스 정리의 따름
title_en: Consequences of the Schoenflies Theorem
aliases: [단순 닫힌 곡선의 안쪽과 바깥쪽의 모양, 안쪽에서의 고정점 정리, 단순 호로 곡선에 닿기, consequences of the Schoenflies theorem, accessibility of boundary points, fixed point theorem for a closed Jordan domain]
kind: corollary
field: topology
msc: ["57N05", "54H25", "55M20"]
level: undergrad
summary: 단순 닫힌 곡선의 안쪽에 곡선을 붙인 집합은 닫힌 원판과, 바깥쪽에 곡선을 붙인 집합은 단위원의 바깥쪽에 단위원을 붙인 집합과 위상동형이다. 그래서 앞의 집합에서 자신으로 가는 연속함수는 고정점을 갖고, 곡선의 모든 점은 안쪽에서도 바깥쪽에서도 단순 호로 닿을 수 있으며, 바깥쪽의 기본군은 정수의 군과 동형이다.
requires: [simple-closed-curve, jordan-curve-theorem, schoenflies-theorem, homeomorphism, complex-plane-as-metric-space, unit-circle-parametrization, arcs-do-not-separate-the-plane, brouwer-fixed-point-theorem-dim-2, plane-and-complex-plane, polar-form, contractible-space, homotopy-equivalence, fundamental-group, induced-homomorphism, punctured-plane-not-simply-connected, continuity-of-complex-operations]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "Appendix A Preliminaries, Jordan's theorem, A.12 Theorem, p.177, prelim.tex:253–258"
    checked: original
    note: "출처는 평면의 위상동형사상이 있으므로 단순 닫힌 곡선이 위상 원판을 둘러싼다('bounds a topological disc')고 적는다. 이 항목의 (1)의 앞부분에 해당한다."
  - ref: teschl-ode-dynamical-systems
    loc: "6.3 Orbits and invariant sets, Lemma 6.8, p.195; 7.3 The Poincaré–Bendixson theorem, Lemma 7.17 의 증명, p.226"
    checked: original
    note: "출처는 주기 궤도의 안쪽에 궤도를 붙인 집합이 닫힌 원판과 위상동형이라는 것을 써서 안쪽에 흐름의 고정점이 있음을 보인다. 여기에 쓰는 Lemma 6.8 이 닫힌 원판과 위상동형인 집합에 브라우어의 정리를 쓴다. 이 항목의 (1)과 (2)는 곡선이 주기 궤도라는 가정 없이 진술한다."
  - ref: martelli-geometric-topology
    loc: "6.1.4 Surfaces of finite type, Corollary 6.1.10, p.157"
    checked: original
    note: "출처는 평면의 매끄러운 단순 닫힌 곡선이 원판을 둘러싼다는 것을 Smooth Jordan curve Theorem 이라 부르고, 구면을 곡선으로 잘라 얻은 곡면의 오일러 지표로 증명한다. 이 항목의 (1)의 (i)은 연속이기만 한 곡선에 대한 진술이다."
  - ref: lebl-guide-complex-analysis
    loc: "6.3.3 소절의 Exercise 6.3.12 (p.163)"
    checked: original
    note: "출처의 문제는 점이 둘 이상인 콤팩트 연결집합 K 의 여집합이 연결이면, K 의 여집합에서 닫힌 단위 원판의 여집합으로 가는 쌍정칙 함수가 있음을 보이는 것이다. K 가 곡선과 그 안쪽의 합집합이면 이 항목의 (1)의 (iii)의 앞부분보다 강한 결론이 된다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathcal{J}$는 [[simple-closed-curve|단순 닫힌 곡선]]이고, 안쪽 $\operatorname{ins}$와 바깥쪽 $\operatorname{outs}$는 [[jordan-curve-theorem|조르당 곡선 정리]], 위상동형은 [[homeomorphism|위상동형사상]], 닫힌 공 $C(0, 1)$은 [[complex-plane-as-metric-space|복소평면의 거리]], 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]], 단순 호와 그 끝점은 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 것이다. 다음이 성립한다.

1. (모양)
   - (i) $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$는 $C(0, 1)$과 위상동형이다.
   - (ii) $\operatorname{outs}(\mathcal{J}) \cup \mathcal{J}$는 $\{z \in \mathbb{C} : 1 \le |z|\}$와 위상동형이다.
   - (iii) $\operatorname{outs}(\mathcal{J})$는 $\{z \in \mathbb{C} : 1 < |z|\}$와 위상동형이고, $\mathbb{C} - \{0\}$과도 위상동형이다.
2. (**고정점**)
   - (i) 연속함수 $k : \operatorname{ins}(\mathcal{J}) \cup \mathcal{J} \to \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$는 고정점을 갖는다. 곧 $k(x) = x$인 $x$가 있다.
   - (ii) $\mathcal{J}_0$이 $\mathbb{R}^2$의 단순 닫힌 곡선이면 연속함수 $k : \operatorname{ins}(\mathcal{J}_0) \cup \mathcal{J}_0 \to \operatorname{ins}(\mathcal{J}_0) \cup \mathcal{J}_0$은 고정점을 갖는다.
3. (단순 호로 닿기) $O$가 $\operatorname{ins}(\mathcal{J})$이거나 $\operatorname{outs}(\mathcal{J})$라 하자.
   - (i) $x \in \mathcal{J}$이고 $c \in O$이면, 끝점이 $x$, $c$이고 $A - \{x\} \subseteq O$인 단순 호 $A$가 있다.
   - (ii) $x$, $y$가 $\mathcal{J}$의 서로 다른 점이면, 끝점이 $x$, $y$이고 $A - \{x, y\} \subseteq O$인 단순 호 $A$가 있다.
4. (호모토피) $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$는 [[contractible-space|축약가능]]하다. 모든 $x_0 \in \operatorname{outs}(\mathcal{J})$에서 [[fundamental-group|기본군]] $\pi_1(\operatorname{outs}(\mathcal{J}), x_0)$은 군 $(\mathbb{Z}, +)$와 동형이다.
:::

:::english
Let $\mathcal{J}$ be a simple closed curve.

1. (Shape)
   - (i) $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$ is homeomorphic to $C(0, 1)$.
   - (ii) $\operatorname{outs}(\mathcal{J}) \cup \mathcal{J}$ is homeomorphic to $\{z \in \mathbb{C} : 1 \le |z|\}$.
   - (iii) $\operatorname{outs}(\mathcal{J})$ is homeomorphic to $\{z \in \mathbb{C} : 1 < |z|\}$, and also to $\mathbb{C} - \{0\}$.
2. (Fixed points)
   - (i) Every continuous function $k : \operatorname{ins}(\mathcal{J}) \cup \mathcal{J} \to \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$ has a fixed point, that is, a point $x$ with $k(x) = x$.
   - (ii) If $\mathcal{J}_0$ is a simple closed curve of $\mathbb{R}^2$, every continuous function $k : \operatorname{ins}(\mathcal{J}_0) \cup \mathcal{J}_0 \to \operatorname{ins}(\mathcal{J}_0) \cup \mathcal{J}_0$ has a fixed point.
3. (Reaching the curve by simple arcs) Let $O$ be $\operatorname{ins}(\mathcal{J})$ or $\operatorname{outs}(\mathcal{J})$.
   - (i) If $x \in \mathcal{J}$ and $c \in O$, there is a simple arc $A$ with endpoints $x$, $c$ such that $A - \{x\} \subseteq O$.
   - (ii) If $x$, $y$ are distinct points of $\mathcal{J}$, there is a simple arc $A$ with endpoints $x$, $y$ such that $A - \{x, y\} \subseteq O$.
4. (Homotopy) $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$ is contractible. For every $x_0 \in \operatorname{outs}(\mathcal{J})$ the fundamental group $\pi_1(\operatorname{outs}(\mathcal{J}), x_0)$ is isomorphic to $(\mathbb{Z}, +)$.
:::

## 직관

[[schoenflies-theorem|쇤플리스 정리]]가 주는 위상동형사상 $\Psi$는 원과 곡선 사이의 번역기입니다. 위상동형사상으로 옮겨도 변하지 않는 성질은 원에서 확인하면 됩니다. 네 진술은 모두 이렇게 얻습니다.

(3)은 당연해 보이지만 곡선이 몹시 구불구불할 때는 눈으로 알 수 없습니다. 곡선의 어떤 점은 깊은 소용돌이의 한가운데에 있을 수도 있습니다. 그래도 안쪽에서 그 점까지 곡선을 건너지 않고 걸어 들어갈 수 있습니다. 원에서는 반지름을 따라가면 되고, 그 길을 $\Psi$로 옮기면 됩니다.

## 증명

:::idea
$\Psi$로 옮겨 원의 경우로 바꿉니다. (2)는 브라우어의 고정점 정리이고, (3)은 원판에서는 선분, 원의 바깥에서는 절댓값과 편각을 함께 천천히 바꾸는 곡선을 씁니다. (4)는 $1 < |z|$인 점 전체가 한 점을 뺀 평면과 위상동형이라는 것에서 나옵니다.
:::

:::hint
$k$가 $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$에서 자신으로 가는 함수일 때 $\Psi^{-1} \circ k \circ \Psi$는 어디에서 어디로 가는 함수입니까?
:::

:::hint
원 위의 두 점을 원의 바깥쪽으로 돌아서 잇는 단순 호를 식으로 적어 보십시오.
:::

:::proof
위상동형사상 $\psi : \mathbb{T} \to \mathcal{J}$와 [[schoenflies-theorem|쇤플리스 정리]]의 (2)의 $\Psi : \mathbb{C} \to \mathbb{C}$를 하나 잡는다.

**(1).** $\Psi$를 $C(0, 1)$, $\{z : 1 \le |z|\}$, $\{z : 1 < |z|\}$로 제한한 것은 각각의 상 $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$, $\operatorname{outs}(\mathcal{J}) \cup \mathcal{J}$, $\operatorname{outs}(\mathcal{J})$로의 위상동형사상이다. $1 < |z|$인 $z$에서의 값이 $(|z| - 1)\,\dfrac{z}{|z|}$인 함수는 $\{z : 1 < |z|\}$에서 $\mathbb{C} - \{0\}$으로의 연속함수이고, $w \ne 0$에서의 값이 $(|w| + 1)\,\dfrac{w}{|w|}$인 연속함수가 그 역함수이다([[continuity-of-complex-operations|복소수 연산의 연속]]).

**(2).** (i) $k' = \Psi^{-1} \circ k \circ \Psi$는 $C(0, 1)$에서 $C(0, 1)$로의 연속함수이다. [[brouwer-fixed-point-theorem-dim-2|2차원 브라우어 고정점 정리]]의 (1)에 의해 $k'(z) = z$인 $z \in C(0, 1)$이 있고, $x = \Psi(z)$로 두면 $k(x) = \Psi(k'(z)) = x$이다.

(ii) $\varpi$를 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 ℝ² 를 ℂ 로 옮기는 사상이라 하면 $\mathcal{J} = \varpi(\mathcal{J}_0)$은 $\mathbb{C}$의 단순 닫힌 곡선이고 $\varpi$는 $\operatorname{ins}(\mathcal{J}_0) \cup \mathcal{J}_0$을 $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$로 옮기는 위상동형사상을 준다([[jordan-curve-theorem|조르당 곡선 정리]]의 (7)). $\varpi \circ k \circ \varpi^{-1}$에 (i)을 쓰면 된다.

**(3).** $\Psi$는 단순 호를 단순 호로, 끝점을 끝점으로 옮기므로 $\mathcal{J} = \mathbb{T}$이고 $O$가 $\mathbb{D}$이거나 $\{z : 1 < |z|\}$일 때 보이면 된다. 아래에서 단순 호는 모두 $[0, 1]$ 위의 단사인 연속함수의 상으로 준다.

$O = \mathbb{D}$라 하자. $z \in \mathbb{T}$이고 $w \in C(0, 1)$, $w \ne z$이며 $0 < t < 1$이면
$$
\begin{aligned}
&|(1 - t)z + tw|^2 \\
&\quad = (1 - t)|z|^2 + t|w|^2 \\
&\qquad - t(1 - t)|z - w|^2 < 1
\end{aligned}
$$
이다. 따라서 $t$에서의 값이 $(1 - t)z + tw$인 함수의 상은 끝점이 $z$, $w$이고 $0 < t < 1$에서의 값이 $\mathbb{D}$에 드는 단순 호이다. $w \in \mathbb{D}$이면 (i), $w \in \mathbb{T}$이면 (ii)이다.

$O = \{z : 1 < |z|\}$라 하자. $z \in \mathbb{T}$, $w \in O$이면 $z = \exp(i\alpha)$, $w = \rho\exp(i\beta)$이고 $1 < \rho$, $\alpha \le \beta < \alpha + 2\pi$인 실수들이 있다([[polar-form|극형식과 편각]]의 (1)). $t$에서의 값이
$$
\bigl(1 + (\rho - 1)t\bigr)\exp\bigl(i(\alpha + (\beta - \alpha)t)\bigr)
$$
인 함수는 절댓값이 $t$에 대해 순증가이므로 단사이고, $0 < t \le 1$에서의 값은 $O$에 든다. 이것이 (i)이다. $z = \exp(i\alpha)$와 $w = \exp(i\beta)$가 $\mathbb{T}$의 서로 다른 점이고 $\alpha < \beta < \alpha + 2\pi$이면, $t$에서의 값이
$$
\bigl(1 + t(1 - t)\bigr)\exp\bigl(i(\alpha + (\beta - \alpha)t)\bigr)
$$
인 함수는 편각 $\alpha + (\beta - \alpha)t$가 길이 $2\pi$보다 짧은 닫힌구간에서 순증가이므로 단사이고, $0 < t < 1$에서 절댓값이 $1$보다 크다. 이것이 (ii)이다.

**(4).** $C(0, 1)$은 축약가능하므로([[contractible-space|축약가능한 공간]]의 (6)의 (iii)) (1)의 (i)에 의해 $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$도 축약가능하다([[homotopy-equivalence|호모토피 동치]]의 (1), 축약가능한 공간의 (3)). (1)의 (iii)과 [[induced-homomorphism|연속사상이 유도하는 준동형]]의 (4)에 의해 $\pi_1(\operatorname{outs}(\mathcal{J}), x_0)$은 $\mathbb{C} - \{0\}$의 어떤 점에서의 기본군과 동형이고, 그것은 $(\mathbb{Z}, +)$와 동형이다([[punctured-plane-not-simply-connected|원점을 뺀 복소평면의 기본군]]의 (2)).
:::

## 예시와 반례

:::example[안쪽을 접는 함수]
$\mathcal{J}$가 점 $0$, $4$, $4 + i$, $1 + i$, $1 + 3i$, $3i$를 차례로 이은 L자 모양 다각형의 둘레이고 $D = \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$라 합시다. $D$는 볼록하지 않습니다. $k(x + yi) = y + xi$는 L자의 두 팔을 맞바꾸려 하지만 세로 팔의 끝 $3i$는 $3 \in D$로, 가로 팔의 끝 $4$는 $4i \notin D$로 가므로 $D$에서 $D$로의 함수가 아닙니다. $4i$ 쪽을 눌러 $k(x + yi) = y + \min\{x, 3\}\,i$로 고치면 $D$에서 $D$로의 연속함수가 됩니다. (2)에 의해 고정점이 있어야 하고, 실제로 $0 \le x \le 1$인 $x + xi$는 모두 고정점입니다.
:::

:::counterexample[안쪽만으로는 고정점이 없을 수 있다]
$k(z) = \tfrac{1}{2}(z + 1)$은 $\mathbb{D}$에서 $\mathbb{D}$로의 연속함수이고 $k(z) = z$이면 $z = 1$이므로 $\mathbb{D}$에 고정점이 없습니다. $\Psi$로 옮기면 어떤 단순 닫힌 곡선 $\mathcal{J}$에서나 $\operatorname{ins}(\mathcal{J})$에서 자신으로 가며 고정점이 없는 연속함수를 얻습니다. (2)에는 곡선을 붙인 집합이 필요합니다.
:::

:::counterexample[바깥쪽에 곡선을 붙인 집합]
$k(z) = -z$는 $\{z : 1 \le |z|\}$에서 자신으로 가는 연속함수이고 고정점이 없습니다. 따라서 어떤 단순 닫힌 곡선 $\mathcal{J}$에서나 $\operatorname{outs}(\mathcal{J}) \cup \mathcal{J}$에서 자신으로 가며 고정점이 없는 연속함수가 있습니다. (2)의 안쪽을 바깥쪽으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$와 $\operatorname{outs}(\mathcal{J}) \cup \mathcal{J}$는 위상동형일 수 있는가?]
없습니다. 앞의 집합은 콤팩트이고 뒤의 집합은 유계가 아니어서 콤팩트가 아닙니다.
:::

:::check[(3)의 (ii)에서 $x = y$이면 어떻게 되는가?]
끝점이 같은 단순 호는 없으므로 진술이 뜻을 잃습니다. 대신 $x$에서 나가 $O$를 지나 $x$로 돌아오는 단순 닫힌 곡선은 있습니다. $\mathcal{J} = \mathbb{T}$, $x = 1$이면 중심이 $\tfrac{1}{2}$이고 반지름이 $\tfrac{1}{2}$인 원은 $1$에서만 $\mathbb{T}$에 닿고 나머지는 안쪽에 있습니다. 중심이 $2$이고 반지름이 $1$인 원은 나머지가 바깥쪽에 있습니다. 이것을 $\Psi$로 옮기면 됩니다.
:::
