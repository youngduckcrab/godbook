---
title: 구면은 공의 수축이 아니다
title_en: The Sphere Is Not a Retract of the Ball
aliases: [수축사상이 없다는 정리, 구면의 항등함수는 영호모토픽이 아니다, 공으로 연장되는 함수, no-retraction theorem, the identity map of the sphere is not null-homotopic]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55M25", "55M15", "54C15"]
level: undergrad
summary: 단위구면의 항등함수는 상수함수와 호모토픽하지 않다. 단위구면에서 나가는 연속함수가 닫힌 단위 공 전체로 연장되면 상수함수와 호모토픽하므로, 단위구면은 닫힌 단위 공의 수축이 아니다. 차원이 2 인 공의 경우는 원이 닫힌 원판의 수축이 아니라는 정리와 같은 말이다.
requires: [unit-sphere-in-rn, homology-of-spheres, cross-polytope-complex, homotopy-of-maps, homotopy-is-an-equivalence-relation, contractible-space, retraction, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, adding-or-removing-an-element, open-ball, convex-set, connected-space, continuous-image-of-connected, continuity-of-maps-into-rn, euclidean-metric-on-rn, max-metric-and-product-topology, maps-into-a-product, plane-and-complex-plane, unit-circle-parametrization, complex-plane-as-metric-space, circle-not-retract-of-disk, homeomorphism, homotopy-invariance-of-homology, functoriality-for-continuous-maps, induced-homomorphism-of-a-continuous-map, norm-in-inner-product-space]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number, Theorem 4.1.29 의 2 와 그 증명, Theorem 4.1.30 과 그 증명, p.68; 소절 첫머리의 두 문단, p.67–68"
    checked: original
    note: "(3)의 근거이다. 출처는 수축사상 r : B^{n+1} → S^n 이 없다고 진술하고, r 은 항등함수의 연장인데 공으로 연장되는 함수의 사상도는 0 이고 항등함수의 사상도는 1 이라는 것으로 증명한다. 공으로 연장되는 함수의 사상도가 0 이라는 것은 포함함수와의 합성이 호몰로지에서 공의 호몰로지를 지난다는 것으로 보인다. 이 항목은 사상도 대신 호모토피로 말한다. (2)는 연장에서 상수함수로의 호모토피를 식으로 적은 것이고, (1)은 구면이 축약가능하지 않다는 것이다. 출처의 n 은 (3)의 n − 1 이다. 소절 첫머리는 (2)의 반대쪽, 곧 단체의 둘레에서 정한 함수가 상수함수와 호모토픽하면 단체의 안쪽으로 연장된다는 것을 증명 없이 적는다."
  - ref: ivanov-alexander-sperner
    loc: "5. Brouwer's fixed-point theorem 절, The no-retraction theorem 과 그 증명, p.21"
    checked: original
    note: "출처는 (3)에 해당하는 것을 단체 δ 와 그 둘레 bd δ 에 대하여 진술하고, 단체 근사와 알렉산더의 보조정리로 증명한다."
  - ref: bjorner-brouwer
    loc: "1.2절, Theorem 1.4 의 증명, p.8; 2.2절, Lemma 2.3 과 그 증명, p.18–19; 2장 연습문제 3, p.22"
    checked: original
    note: "(2)의 식과 같다. 출처는 연속함수 f : B^d → S^{d−1} 의 구면으로의 제한이 영호모토픽임을 h(x; t) := f((1 − t)x) 로 보인다. 같은 증명은 반대로 영호모토픽인 함수 S^{d−1} → S^{d−1} 을 공으로 연장하는 식도 적는다. 확인 질문 '구면의 점을 제자리에 두는 연속함수 $C(0, 1) \\to C(0, 1)$은 전사인가?' 는 2장 연습문제 3(p.22), 곧 공의 경계를 경계 전체로 보내는 연속함수가 전사가 아닐 수 있음을 보이라는 문제와 관계있다. Lemma 2.3 은 볼록 다면체에서 면마다 자기 자신 안으로 보내는 연속함수가 전사라는 것이고, 값이 아닌 점에서 뻗는 반직선으로 경계로 가는 함수를 만들어 브라우어 고정점 정리로 증명한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$인 정수 $n$에 대한 단위구면 $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. $n \ge 1$이면 $C(0, 1)$은 [[open-ball|열린 공]]에서 정한 $\mathbb{R}^n$의 닫힌 공 $\{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$이고, 단위구면의 (6)에 의해 $\mathbb{S}^{n-1} \subseteq C(0, 1)$이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 위상을, 그 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다. 영호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이고, 수축사상과 수축은 [[retraction|수축사상]]의 것이다. 함수의 제한 $F|_A$는 [[adding-or-removing-an-element]]의 것이다.

1. (항등함수) $n \ge 0$이면 $\mathbb{S}^n$의 항등함수 $\mathbb{S}^n \to \mathbb{S}^n$은 영호모토픽이 아니다.
2. (공으로 연장되는 함수) $n \ge 1$이고 $Y$가 위상공간이며 $F : C(0, 1) \to Y$가 연속이면, 제한 $F|_{\mathbb{S}^{n-1}} : \mathbb{S}^{n-1} \to Y$는 영호모토픽이다.
3. (수축사상이 없다) $n \ge 1$이면 $C(0, 1)$에서 $\mathbb{S}^{n-1}$로의 수축사상은 없다. 곧 $\mathbb{S}^{n-1}$은 $C(0, 1)$의 수축이 아니다.
4. (공을 품는 집합) $n \ge 1$이고 $C(0, 1) \subseteq S \subseteq \mathbb{R}^n$이면 $\mathbb{S}^{n-1}$은 $S$의 수축이 아니다. 특히 $\mathbb{S}^{n-1}$은 $\mathbb{R}^n$의 수축이 아니다.
5. (낮은 차원)
   - (i) ($n = 2$) $\mathbb{C}$와 그 부분집합에 [[complex-plane-as-metric-space|복소평면의 거리]]의 위상을 주고, $D = \{z \in \mathbb{C} : |z| \le 1\}$이라 하자. $\mathbb{T}$를 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 원, $\varpi : \mathbb{R}^2 \to \mathbb{C}$를 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 사상이라 하자. $\varpi$는 $C(0, 1)$을 $D$로, $\mathbb{S}^1$을 $\mathbb{T}$로 보내는 [[homeomorphism|위상동형사상]]을 주고, 함수 $r : C(0, 1) \to \mathbb{S}^1$이 수축사상인 것은 정확히 $\varpi \circ r \circ \varpi^{-1} : D \to \mathbb{T}$가 수축사상일 때이다. 따라서 $n = 2$일 때의 (3)은 [[circle-not-retract-of-disk|원은 닫힌 원판의 수축이 아니다]]의 (1)과 같은 말이다.
   - (ii) ($n = 1$) $\mathbb{S}^0 = \{e_1, -e_1\}$이고, $n = 1$일 때의 (3)은 $C(0, 1)$이 [[connected-space|연결공간]]이고 $\mathbb{S}^0$이 그렇지 않다는 것에서도 나온다.
:::

:::english
For an integer $n \ge 0$ let $\mathbb{S}^n$ be the unit sphere in $\mathbb{R}^{n+1}$. For $n \ge 1$ let $C(0, 1) = \{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$, so that $\mathbb{S}^{n-1} \subseteq C(0, 1)$.

1. (Identity map) If $n \ge 0$, the identity map $\mathbb{S}^n \to \mathbb{S}^n$ is not null-homotopic.
2. (Maps extending to the ball) If $n \ge 1$, $Y$ is a topological space and $F : C(0, 1) \to Y$ is continuous, then the restriction $F|_{\mathbb{S}^{n-1}} : \mathbb{S}^{n-1} \to Y$ is null-homotopic.
3. (No retraction) If $n \ge 1$, there is no retraction of $C(0, 1)$ onto $\mathbb{S}^{n-1}$; that is, $\mathbb{S}^{n-1}$ is not a retract of $C(0, 1)$.
4. (Sets containing the ball) If $n \ge 1$ and $C(0, 1) \subseteq S \subseteq \mathbb{R}^n$, then $\mathbb{S}^{n-1}$ is not a retract of $S$. In particular $\mathbb{S}^{n-1}$ is not a retract of $\mathbb{R}^n$.
5. (Low dimensions)
   - (i) ($n = 2$) Let $D = \{z \in \mathbb{C} : |z| \le 1\}$, let $\mathbb{T}$ be the unit circle in $\mathbb{C}$, and let $\varpi : \mathbb{R}^2 \to \mathbb{C}$ be the map $\varpi(x) = x_1 + x_2 i$. Then $\varpi$ gives homeomorphisms of $C(0, 1)$ onto $D$ and of $\mathbb{S}^1$ onto $\mathbb{T}$, and a function $r : C(0, 1) \to \mathbb{S}^1$ is a retraction exactly when $\varpi \circ r \circ \varpi^{-1} : D \to \mathbb{T}$ is one. Hence (3) for $n = 2$ says the same as (1) of the entry stating that the circle is not a retract of the closed disk.
   - (ii) ($n = 1$) Here $\mathbb{S}^0 = \{e_1, -e_1\}$, and (3) for $n = 1$ also follows from the fact that $C(0, 1)$ is connected while $\mathbb{S}^0$ is not.
:::

## 직관

구면 위의 함수가 공 전체로 연장된다는 것은, 구면을 공 안에서 원점으로 줄여 가는 동안 함수의 값을 계속 정할 수 있다는 말입니다. 반지름이 $1 - t$인 구면 위의 값을 시각 $t$의 함수로 읽으면 상수함수로 끝나는 호모토피가 됩니다. (2)가 이것입니다.

수축사상은 구면의 항등함수를 공으로 연장한 것입니다. 그러므로 수축사상이 있으면 구면의 항등함수를 구면 안에서 한 점으로 모을 수 있어야 하는데, 그것이 되지 않는다는 것이 (1)입니다. (1)은 구면이 축약가능하지 않다는 말과 같고, 구면의 축약 호몰로지가 모두 영가군은 아니라는 데서 나옵니다. 이 정리에서 호몰로지가 쓰이는 곳은 (1)뿐입니다.

## 증명

:::idea
(1)은 축약가능한 공간의 정의를 그대로 읽는다. (2)는 $F((1 - t)x)$를 쓴다. (3)은 수축사상이 항등함수의 연장이라는 것으로 (1)과 (2)를 맞댄다. (4)는 공으로 제한한다.
:::

:::hint
$r : C(0, 1) \to \mathbb{S}^{n-1}$이 수축사상이면 $x \in \mathbb{S}^{n-1}$에서 $r(x) = x$이다. $r$에 (2)를 써 본다.
:::

:::proof
**(1)** $\mathbb{S}^n$은 공집합이 아니다([[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (1)). 항등함수가 영호모토픽이면 [[contractible-space|축약가능한 공간]]의 정의에 의해 $\mathbb{S}^n$은 축약가능하고, 이것은 [[homology-of-spheres|구면의 호몰로지]]의 (5)와 어긋난다.

**(2)** $x \in \mathbb{S}^{n-1}$, $t \in [0, 1]$이면 $\lVert (1 - t)x \rVert = 1 - t \le 1$이므로($1 - t \ge 0$. [[norm-in-inner-product-space|내적공간의 노름]]의 (3)) $(1 - t)x \in C(0, 1)$이고
$$
G(x, t) = F((1 - t)x)
$$
로 $G : \mathbb{S}^{n-1} \times [0, 1] \to Y$를 정할 수 있다. $\mathbb{S}^{n-1} \times [0, 1]$의 곱위상은 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)에 의해 최대 거리의 위상이고 두 사영은 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)의 (i)에 의해 연속이므로, $(x, t)$에서의 값이 $(1 - t)x$인 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (3)에 의해 $\mathbb{R}^n$으로의 함수로서, 따라서 [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 $C(0, 1)$로의 함수로서 연속이다. $G$는 이것과 $F$의 합성이므로 연속이다([[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (1)). $G(x, 0) = F(x)$이고 $G(x, 1) = F(0)$이므로 $G$는 $F|_{\mathbb{S}^{n-1}}$에서 모든 값이 $F(0)$인 상수함수로의 호모토피이다. $F|_{\mathbb{S}^{n-1}}$은 부분공간 위상과 연속의 (2)에 의해 연속이다.

**(3)** $r : C(0, 1) \to \mathbb{S}^{n-1}$이 수축사상이라 하자. $r$은 연속이고 $x \in \mathbb{S}^{n-1}$에서 $r(x) = x$이므로 $r|_{\mathbb{S}^{n-1}}$은 $\mathbb{S}^{n-1}$의 항등함수이다. (2)에서 $Y = \mathbb{S}^{n-1}$, $F = r$로 두면 이 항등함수는 영호모토픽이고, $n - 1 \ge 0$이므로 $n$ 자리에 $n - 1$을 둔 (1)과 어긋난다.

**(4)** $r : S \to \mathbb{S}^{n-1}$이 수축사상이면 $r|_{C(0,1)}$은 부분공간 위상과 연속의 (2)에 의해 연속이고 $\mathbb{S}^{n-1}$의 점을 제자리에 두므로 $C(0, 1)$에서 $\mathbb{S}^{n-1}$로의 수축사상이다. 이것은 (3)과 어긋난다. $S = \mathbb{R}^n$은 가정을 만족한다.

**(5)** (i) ℝ² 와 ℂ, 직각 회전의 (3)의 (i)에 의해 $\varpi$는 위상동형사상이고 $|\varpi(x)| = \lVert x \rVert$이므로 $\varpi(C(0, 1)) = D$이고, $\varpi(\mathbb{S}^1) = \mathbb{T}$이다. 부분공간 위상과 연속의 (5)에 의해 그 제한 $C(0, 1) \to D$와 $\mathbb{S}^1 \to \mathbb{T}$는 위상동형사상이다. $r' = \varpi \circ r \circ \varpi^{-1}$이라 하면 $r = \varpi^{-1} \circ r' \circ \varpi$이므로, $r$이 연속인 것은 정확히 $r'$이 연속일 때이다. 또 $z \in \mathbb{T}$이고 $x = \varpi^{-1}(z) \in \mathbb{S}^1$이면 $r'(z) = z$인 것은 정확히 $r(x) = x$일 때이다. 따라서 $r$이 수축사상인 것은 정확히 $r'$이 수축사상일 때이다. $D$에서 $\mathbb{T}$로의 함수 $r'$마다 $\varpi^{-1} \circ r' \circ \varpi$가 있으므로, 한쪽에 수축사상이 있는 것은 정확히 다른 쪽에 있을 때이다.

(ii) 단위구면의 (1)에 의해 $\mathbb{S}^0 = \{e_1, -e_1\}$은 연결이 아니다. $C(0, 1)$은 [[convex-set|볼록집합]]의 (3)과 (5)에 의해 연결이다. $r : C(0, 1) \to \mathbb{S}^0$이 수축사상이면 $r$은 연속인 전사이므로([[retraction|수축사상]]의 (1)) [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)에 의해 $\mathbb{S}^0$이 연결이 되어 어긋난다.
:::

:::remark[(1)을 유도하는 준동형으로 바로 읽기]
$K = \operatorname{Oct}_n$, $\eta = \eta_n : X_K \to \mathbb{S}^n$이 [[cross-polytope-complex|십자다면체 모양 복합체]]의 (3)의 위상동형사상이라 하자. $f : \mathbb{S}^n \to \mathbb{S}^n$이 연속이면 $\varphi = \eta^{-1} \circ f \circ \eta : X_K \to X_K$도 연속이다. $f$에서 상수 $y_0$으로의 호모토피가 있으면 [[homotopy-of-maps|연속사상의 호모토피]]의 (3)과 (4)에 의해 $\varphi$는 상수 $\eta^{-1}(y_0)$과 호모토픽하고, [[homotopy-invariance-of-homology|유도하는 준동형의 호모토피 불변성]]의 (3)의 (i)에 의해 $\tilde{H}_n^{K,K}(\varphi)$는 $\tilde{H}_n(K; \mathbb{Z})$의 영 준동형이다. $f$가 항등함수이면 $\varphi$도 항등함수이고, [[functoriality-for-continuous-maps|연속함수의 합성과 유도하는 준동형]]의 (2)와 (6)에 의해 $\tilde{H}_n^{K,K}(\varphi)$는 항등함수이다. $\tilde{H}_n(K; \mathbb{Z}) \cong \mathbb{Z}$에서는 두 준동형이 다르므로 (1)을 다시 얻는다. 여기서 $\tilde{H}_n^{K,K}$는 [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 (6)의 것이다.
:::

## 예시와 반례

:::example[구면을 반쪽으로 접는 함수의 연장]
$n \ge 1$이고 $f : \mathbb{S}^{n-1} \to \mathbb{S}^{n-1}$이 $f(x) = (x_1, \dots, x_{n-1}, |x_n|)$이라 하자. $x \in C(0, 1)$에서
$$
\begin{aligned}
g(x) = (&x_1, \dots, x_{n-1}, \\
&|x_n| + 1 - \lVert x \rVert)
\end{aligned}
$$
는 영벡터가 아니다. $x_1, \dots, x_{n-1}$이 모두 $0$이면 $\lVert x \rVert = |x_n|$이라 마지막 좌표가 $1$이기 때문이다. $F = \rho \circ g : C(0, 1) \to \mathbb{S}^{n-1}$은 연속이고 $x \in \mathbb{S}^{n-1}$이면 $g(x) = f(x)$이므로 $F(x) = f(x)$이다. 곧 $f$는 공으로 연장되고 (2)에 의해 영호모토픽이다. $f$의 값의 마지막 좌표는 $0$ 이상이라 $f$는 전사가 아니고, [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (4)로도 같은 결론을 얻는다.

$A = \{x \in \mathbb{S}^{n-1} : x_n \ge 0\}$의 점에서는 $F(x) = f(x) = x$이고 $F$의 값은 모두 $A$에 든다. 따라서 $F$를 $C(0, 1)$에서 $A$로의 함수로 본 것은 수축사상이다. 구면 전체는 공의 수축이 아니지만 그 반쪽은 공의 수축이다.
:::

:::counterexample[원점을 뺀 공에서의 수축사상]
$n \ge 1$이고 $C' = C(0, 1) - \{0\}$이라 하자. $\rho$를 $C'$으로 제한한 함수 $C' \to \mathbb{S}^{n-1}$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (2)에 의해 연속이고 구면의 점을 제자리에 두므로 수축사상이다. 곧 $\mathbb{S}^{n-1}$은 $C'$의 수축이다. $C'$은 $C(0, 1)$을 품지 않으므로 (4)와 어긋나지 않는다. (2)의 식도 여기서는 쓸 수 없다. $t = 1$에서 $(1 - t)x = 0$이 되어 $C'$을 벗어나기 때문이다.
:::

## 확인 질문

:::check[구면의 점을 제자리에 두는 연속함수 $C(0, 1) \to C(0, 1)$은 전사인가?]
전사이다. $F : C(0, 1) \to C(0, 1)$이 연속이고 $x \in \mathbb{S}^{n-1}$에서 $F(x) = x$인데 $p \in C(0, 1)$이 $F$의 값이 아니라 하자. $\lVert p \rVert = 1$이면 $F(p) = p$이므로 $\lVert p \rVert < 1$이다. $\rho(F(x) - p)$는 $x \in C(0, 1)$에 대하여 연속이므로 (2)에 의해, $x \in \mathbb{S}^{n-1}$에서의 값이 $\rho(x - p)$인 함수는 영호모토픽이다. 한편 $x \in \mathbb{S}^{n-1}$, $t \in [0, 1]$이면 $\lVert tp \rVert < 1 = \lVert x \rVert$이므로 $x - tp \ne 0$이고, $\rho(x - tp)$는 $\mathbb{S}^{n-1}$의 항등함수에서 그 함수로의 호모토피이다. 그러면 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)에 의해 항등함수가 영호모토픽이 되어 (1)과 어긋난다.
:::

:::check[$A \subseteq C(0, 1)$이 어떤 구면 $\mathbb{S}^m$과 위상동형이면 $A$는 $C(0, 1)$의 수축일 수 있는가?]
없다. $r : C(0, 1) \to A$가 수축사상이고 $j : A \to C(0, 1)$이 포함함수라 하자. $C(0, 1)$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (6)에 의해 축약가능하므로 $j$는 [[contractible-space|축약가능한 공간]]의 (4)의 (i)에 의해 영호모토픽이고, [[homotopy-of-maps|연속사상의 호모토피]]의 (3)에 의해 $r \circ j$도 상수함수와 호모토픽하다. $r \circ j$는 $A$의 항등함수이므로 $A$는 축약가능하다. 그러면 $A$와 위상동형인 $\mathbb{S}^m$도 축약가능한 공간의 (3)에 의해 축약가능해져 [[homology-of-spheres|구면의 호몰로지]]의 (5)와 어긋난다.
:::
