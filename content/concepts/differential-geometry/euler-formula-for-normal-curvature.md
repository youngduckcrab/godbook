---
title: 법곡률의 오일러 공식
title_en: Euler's Formula for Normal Curvature
aliases: [오일러 공식, Euler's formula, 법곡률의 최솟값과 최댓값]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "한 점에서 서로 수직인 두 주방향으로 접평면의 단위벡터를 쓰면, 그 방향의 법곡률은 두 주곡률에 첫째 주방향과 이루는 각의 코사인 제곱과 사인 제곱을 곱해 더한 것이다. 따라서 그 점의 법곡률은 정확히 두 주곡률 사이의 값을 모두 지나고, 주곡률이 다르면 각 값을 갖는 방향을 모두 적을 수 있다."
requires: [standard-inner-product, norm-in-inner-product-space, orthonormal-basis, basis, order-properties-of-reals, square-root-exists, cosine-and-sine, inverse-cosine, interval, regular-parametrized-surface, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, shape-operator, examples-of-shape-operator, principal-curvatures, angle-and-orthogonal-parametrization, curve-on-a-parametrized-surface, regular-curve, normal-and-geodesic-curvature, normal-curvature-and-shape-operator]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Proposition 2.3 (Euler's Formula)와 그 증명, p.47–48; Proposition 2.3 뒤 문단, p.49; Example 6, p.49–50; 2.2 Exercises, 연습문제 9, p.54"
    checked: original
    note: "출처의 Proposition 2.3 은 'Let e₁, e₂ be unit vectors in the principal directions at P with corresponding principal curvatures k₁ and k₂. Suppose V = cos θ e₁ + sin θ e₂ for some θ ∈ [0, 2π) ... Then II_P(V, V) = k₁cos²θ + k₂sin²θ' 이고, 증명은 S_P(e_i) = k_ie_i 를 넣어 전개하는 한 줄이다. (1)이 같은 진술과 증명이다. 이 항목은 주방향의 이름을 b₁, b₂ 로 쓴다. 출처는 p.49 첫 문단에서 'the principal curvatures are the maximum and minimum (signed) curvatures of the various normal slices' 라 하고 'Assume k₂ ≤ k₁' 로 두고 k₁cos²θ + k₂sin²θ = k₁ + (k₂ − k₁)sin²θ ≤ k₁ (and, similarly, ≥ k₂) 를 적는다. (1)의 둘째 등식과 (3)의 부등식이 이것을 k₁ ≤ k₂ 로 이름 붙여 적은 것이다. 출처의 법곡률(normal slice 의 곡률)은 2.2 절에서 단위벡터 V 의 II_P(V, V) 로 쓰이고, 곡선의 법곡률과의 연결은 p.51 이다. (2)는 그 연결을 법곡률은 방향에만 의존한다의 (1)로 한 것이다. 연습문제 9 는 '[κ_n(θ)] denote the normal curvature in the direction making angle θ with the first principal direction' 이라 두고 평균 곡률을 그 적분과 두 수직 방향의 평균으로 쓰게 한다. 다음 항목 수직인 두 방향의 법곡률의 합이 그 (b)이다. 반례 '안장의 원점에서 좌표 방향으로 잰 각에는 오일러 공식의 꼴이 맞지 않는다' 와 예 '안장의 원점에서 법곡률' 은 Example 6 의 안장 (u, v, uv) 이고, 출처는 그 원점이 아닌 점에서도 주곡률과 주방향 √(1 + u²)x_u ± √(1 + v²)x_v 를 계산한다."
  - ref: petrunin-curves-and-surfaces
    loc: "11 Curves in a surface, B Euler's formula, 11.2 Observation, p.99, surfaces-curvature.tex:519–547"
    checked: original
    note: "출처는 접-법 좌표를 헤세 행렬이 대각이 되게 잡고 단위벡터 w = a·i + b·j 에서 ⟨Shape w, w⟩ = a²·k₁(p) + b²·k₂(p) 를 얻은 뒤 11.2 Observation 에서 'the principal curvatures k₁(p) and k₂(p) are respectively the minimum and maximum of the normal curvatures at p. Moreover, if θ is the angle between a unit vector w ∈ T_p and the first principal direction at p, then k_w(p) = k₁(p)·(cos θ)² + k₂(p)·(sin θ)²' 라고 진술하고, 이 등식을 'Euler's formula' 라 부른다. (1)이 이 등식이고, (1)의 마지막 문장이 '첫째 주방향과의 각' 을 θ 로 잡을 수 있는 경우를 밝힌다. (3)이 최솟값·최댓값의 진술이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^3$의 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]], 주곡률 $k_{\mathbf{x},1}(p) \le k_{\mathbf{x},2}(p)$, 주방향, 배꼽점은 [[principal-curvatures|주곡률과 주방향]], 법곡률 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$는 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]], 두 벡터 사이의 각 $\angle(v, w)$는 [[angle-and-orthogonal-parametrization|각과 직교 매개화]], $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]], $\pi$와 $\arccos$는 [[inverse-cosine|아크코사인]]의 것이다. 정규직교 기저는 [[orthonormal-basis|정규직교 기저]]의 것이다.

아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고, $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이며, $p \in U$이다. $k_1 = k_{\mathbf{x},1}(p)$, $k_2 = k_{\mathbf{x},2}(p)$, $S = \operatorname{Shape}_{\mathbf{x}}(p)$로 줄여 쓴다. 주곡률과 주방향의 (1)에 의해 $T_p\mathbf{x}$의 정규직교 기저 $b_1, b_2$로서 $S(b_1) = k_1 b_1$, $S(b_2) = k_2 b_2$인 것이 있다. 이런 $b_1, b_2$를 하나 고정한다(글자 $b_1$, $b_2$는 이 항목 안에서만 쓴다). $b_1$은 $k_1$에, $b_2$는 $k_2$에 속하는 주방향이다.

다음이 성립한다.

1. (오일러 공식) $\theta$가 실수이고 $v = \cos\theta\, b_1 + \sin\theta\, b_2$이면 $v \in T_p\mathbf{x}$, $\lVert v \rVert = 1$이고
   $$
   \begin{aligned}
   \langle S(v), v \rangle &= k_1 \cos^2\theta + k_2 \sin^2\theta \\
   &= k_1 + (k_2 - k_1)\sin^2\theta
   \end{aligned}
   $$
   이다. 거꾸로 $v \in T_p\mathbf{x}$이고 $\lVert v \rVert = 1$이면 $v = \cos\theta\, b_1 + \sin\theta\, b_2$인 실수 $\theta$가 $-\pi \le \theta \le \pi$에 있다. 특히 $\langle v, b_2 \rangle \ge 0$이면 $\theta = \angle(b_1, v)$로 잡을 수 있다.
2. (곡선의 법곡률) $J$가 구간이고 $c : J \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이며, $\gamma = \mathbf{x} \circ c$이고 $t \in J$에서 $c(t) = p$라 하자. 실수 $\theta$에서 $\mathbf{t}_\gamma(t) = \cos\theta\, b_1 + \sin\theta\, b_2$이면
   $$
   \kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = k_1 \cos^2\theta + k_2 \sin^2\theta
   $$
   이다. 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이다.
3. (값마다 방향) $v \in T_p\mathbf{x}$이고 $\lVert v \rVert = 1$이면 $k_1 \le \langle S(v), v \rangle \le k_2$이다.
   - (i) $k_1 = k_2$이면 모든 단위벡터 $v \in T_p\mathbf{x}$에서 $\langle S(v), v \rangle = k_1$이다.
   - (ii) $k_1 < k_2$이고 $k_1 \le \lambda \le k_2$인 실수 $\lambda$에 대하여
     $$
     \begin{aligned}
     \alpha &= \sqrt{\frac{k_2 - \lambda}{k_2 - k_1}}, \\
     \beta &= \sqrt{\frac{\lambda - k_1}{k_2 - k_1}}
     \end{aligned}
     $$
     로 두자(글자 $\alpha$, $\beta$는 이 번호 안에서만 쓴다). 그러면 $\alpha^2 + \beta^2 = 1$이고, $\langle S(v), v \rangle = \lambda$인 단위벡터 $v \in T_p\mathbf{x}$는 정확히 부호를 따로 고른 네 벡터 $\pm\alpha\, b_1 \pm \beta\, b_2$이다. 특히 $\lambda = k_1$이면 그런 $v$는 정확히 $\pm b_1$이고, $\lambda = k_2$이면 정확히 $\pm b_2$이며, $k_1 < \lambda < k_2$이면 서로 다른 네 벡터이다.
   - (iii) [[normal-curvature-and-shape-operator|법곡률은 방향에만 의존한다]]의 (3)의 집합, 곧 $p$에서의 법곡률 전체의 집합은 닫힌구간 $\{\lambda \in \mathbb{R} : k_1 \le \lambda \le k_2\}$이다.
:::

:::english
Let $\mathbf{x}$ be a $C^2$ regular parametrized surface, $p \in U$, $k_1 \le k_2$ its principal curvatures at $p$, $S = \operatorname{Shape}_{\mathbf{x}}(p)$, and $b_1, b_2$ an orthonormal basis of $T_p\mathbf{x}$ with $S(b_j) = k_j b_j$.
1. (Euler's formula) For $v = \cos\theta\, b_1 + \sin\theta\, b_2$, $\langle S(v), v \rangle = k_1\cos^2\theta + k_2\sin^2\theta = k_1 + (k_2 - k_1)\sin^2\theta$. Every unit $v \in T_p\mathbf{x}$ has this form with $-\pi \le \theta \le \pi$, and $\theta = \angle(b_1, v)$ if $\langle v, b_2 \rangle \ge 0$.
2. For a curve on $\mathbf{x}$ through $p$ with $\mathbf{t}_\gamma(t) = \cos\theta\, b_1 + \sin\theta\, b_2$, $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = k_1\cos^2\theta + k_2\sin^2\theta$.
3. For unit $v$, $k_1 \le \langle S(v), v \rangle \le k_2$. If $k_1 = k_2$ the value is always $k_1$. If $k_1 < k_2$ and $k_1 \le \lambda \le k_2$, the unit vectors with value $\lambda$ are exactly $\pm\alpha b_1 \pm \beta b_2$ with $\alpha = \sqrt{(k_2 - \lambda)/(k_2 - k_1)}$, $\beta = \sqrt{(\lambda - k_1)/(k_2 - k_1)}$; for $\lambda = k_1$ these are $\pm b_1$, for $\lambda = k_2$ they are $\pm b_2$. The set of normal curvatures at $p$ is the closed interval $[k_1, k_2]$.
:::

## 직관

모양 연산자는 주방향의 기저 $b_1, b_2$에서 대각행렬 $\operatorname{diag}(k_1, k_2)$입니다. 그래서 단위 접벡터를 $b_1$과 이루는 각 $\theta$로 돌려 가며 법곡률을 재면, $b_1$ 쪽 몫 $\cos^2\theta$에는 $k_1$이, $b_2$ 쪽 몫 $\sin^2\theta$에는 $k_2$가 곱해져 더해집니다. 두 몫의 합이 $1$이므로 법곡률은 $k_1$과 $k_2$를 가중 평균한 값이고, 늘 두 주곡률 사이에 있습니다.

각 $\theta$를 주방향 $b_1$에서 잰다는 것이 중요합니다. 좌표 방향 $\partial_1 \mathbf{x}(p)$에서 잰 각으로는 같은 꼴의 식이 나오지 않을 수 있습니다(아래 반례). 또 $\sin^2\theta$는 $\theta$를 $-\theta$나 $\pi - \theta$로 바꿔도 같으므로, 주곡률이 다르면 주어진 값을 갖는 단위 방향은 $b_1$에 대해 대칭인 쌍으로 나옵니다. 그 값이 주곡률 자체일 때만 쌍이 $\pm b_1$이나 $\pm b_2$로 겹칩니다((3)의 (ii)).

## 증명

:::idea
$S$는 $b_1$, $b_2$를 각각 $k_1$배, $k_2$배 하므로 $v = c_1 b_1 + c_2 b_2$에서 $\langle S(v), v \rangle = k_1 c_1^2 + k_2 c_2^2$이다(주곡률과 주방향의 (3)). 단위벡터의 좌표 $(c_1, c_2)$는 $c_1^2 + c_2^2 = 1$이므로 $(\cos\theta, \sin\theta)$로 쓸 수 있고, 거꾸로 값이 $\lambda$라는 조건은 $c_2^2$을 하나로 정한다.
:::

:::hint[힌트 1]
$\lVert v \rVert = 1$이면 $v$의 $b_1, b_2$에 관한 좌표 $c_1$, $c_2$는 $c_1^2 + c_2^2 = 1$을 만족한다. 이런 두 실수를 코사인과 사인으로 쓰는 것은 아크코사인의 (4)의 (ii)이다.
:::

:::hint[힌트 2]
(3)의 (ii)에서 $k_1 c_1^2 + k_2 c_2^2 = \lambda$와 $c_1^2 + c_2^2 = 1$을 함께 풀면 $c_2^2$과 $c_1^2$이 정해진다.
:::

:::proof
**(1)** $b_1$, $b_2 \in T_p\mathbf{x}$이고 $T_p\mathbf{x}$는 부분공간이므로 $v \in T_p\mathbf{x}$이다. [[orthonormal-basis|정규직교 기저]]의 (3)에 의해 $\lVert v \rVert^2 = \cos^2\theta + \sin^2\theta$이고, [[cosine-and-sine|코사인과 사인]]의 $\cos^2\theta + \sin^2\theta = 1$에 의해 $\lVert v \rVert = 1$이다. $S$가 선형이므로 $S(v) = k_1\cos\theta\, b_1 + k_2\sin\theta\, b_2$이고, 정규직교 기저의 (3)에 의해 $\langle S(v), v \rangle = k_1\cos^2\theta + k_2\sin^2\theta$이다. $\cos^2\theta = 1 - \sin^2\theta$를 넣으면 둘째 등식이다. 이것은 [[principal-curvatures|주곡률과 주방향]]의 (3)의 식 $\langle S(v), v \rangle = k_1 c_1^2 + k_2 c_2^2$에 $c_1 = \cos\theta$, $c_2 = \sin\theta$를 넣은 것과 같다.

거꾸로 $\lVert v \rVert = 1$이라 하자. 정규직교 기저의 (2)에 의해 $v = c_1 b_1 + c_2 b_2$, $c_j = \langle v, b_j \rangle$이고, (3)에 의해 $c_1^2 + c_2^2 = \lVert v \rVert^2 = 1$이다. [[inverse-cosine|아크코사인]]의 (4)의 (ii)에 의해 $c_2 \ge 0$이면 $\theta = \arccos c_1 \in [0, \pi]$가, $c_2 < 0$이면 $\theta = -\arccos c_1 \in [-\pi, 0]$이 $\cos\theta = c_1$, $\sin\theta = c_2$를 만족한다. 따라서 $v = \cos\theta\, b_1 + \sin\theta\, b_2$이다. $c_2 = \langle v, b_2 \rangle \ge 0$인 경우 $\lVert b_1 \rVert = \lVert v \rVert = 1$이므로 [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 각의 정의에 의해 $\angle(b_1, v) = \arccos \langle b_1, v \rangle = \arccos c_1 = \theta$이다.

**(2)** [[normal-curvature-and-shape-operator|법곡률은 방향에만 의존한다]]의 (1)에 의해 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = \langle S(\mathbf{t}_\gamma(t)), \mathbf{t}_\gamma(t) \rangle$이다. 여기에 (1)을 $v = \mathbf{t}_\gamma(t)$에 쓴다.

**(3)** 첫 문장은 주곡률과 주방향의 (3)에서 $\langle v, v \rangle = 1$로 둔 것이다. 아래에서 $v$는 단위벡터이고, (1)의 증명처럼 $v = c_1 b_1 + c_2 b_2$, $c_1^2 + c_2^2 = 1$, $\langle S(v), v \rangle = k_1 c_1^2 + k_2 c_2^2 = k_1 + (k_2 - k_1)c_2^2$이다.

(i) $k_1 = k_2$이면 이 값은 $k_1$이다.

(ii) $k_2 - k_1 > 0$이고 $k_2 - \lambda \ge 0$, $\lambda - k_1 \ge 0$이므로 근호 안은 $0$ 이상이고, [[square-root-exists|제곱근의 존재]]에 의해 $\alpha$, $\beta$는 $0$ 이상인 실수이며 $\alpha^2 + \beta^2 = (k_2 - \lambda + \lambda - k_1)/(k_2 - k_1) = 1$이다. $\langle S(v), v \rangle = \lambda$인 것은 정확히 $(k_2 - k_1)c_2^2 = \lambda - k_1$, 곧 $c_2^2 = \beta^2$일 때이고, 이때 $c_1^2 = 1 - \beta^2 = \alpha^2$이다. $\beta \ge 0$이므로 제곱근의 존재의 (1)의 유일성에 의해, $c_2^2 = \beta^2$이면 $c_2 \ge 0$일 때 $c_2 = \beta$이고 $c_2 < 0$일 때 $(-c_2)^2 = \beta^2$, $-c_2 > 0$이므로 $c_2 = -\beta$이다. 곧 $c_2^2 = \beta^2$인 것은 정확히 $c_2 = \beta$이거나 $c_2 = -\beta$일 때이고, $c_1$과 $\alpha$도 같다. 거꾸로 $c_1 = \pm\alpha$, $c_2 = \pm\beta$이면 $c_1^2 + c_2^2 = 1$이어서 $v$는 단위벡터이고 값이 $\lambda$이다. 따라서 그런 $v$는 정확히 $\pm\alpha\, b_1 \pm \beta\, b_2$이다. $\lambda = k_1$이면 $\alpha = 1$, $\beta = 0$이어서 $\pm b_1$이고, $\lambda = k_2$이면 $\alpha = 0$, $\beta = 1$이어서 $\pm b_2$이다. $k_1 < \lambda < k_2$이면 $\alpha > 0$, $\beta > 0$이므로 [[basis|기저]]의 좌표가 하나로 정해진다는 것에 의해 네 벡터는 좌표가 모두 달라 서로 다르다.

(iii) 법곡률은 방향에만 의존한다의 (3)에 의해 그 집합은 $\{\langle S(v), v \rangle : v \in T_p\mathbf{x},\ \lVert v \rVert = 1\}$이다. 첫 문장에 의해 이 집합은 닫힌구간에 들어 있다. 거꾸로 $k_1 \le \lambda \le k_2$이면, $k_1 = k_2$일 때는 $\lambda = k_1$이고 (i)에 의해 $\lambda = \langle S(b_1), b_1 \rangle$이며, $k_1 < k_2$일 때는 (ii)의 $v = \alpha\, b_1 + \beta\, b_2$가 값 $\lambda$를 갖는다.
:::

## 예시와 반례

:::example[안장의 원점에서 법곡률]
[[examples-of-shape-operator|모양 연산자의 예]]의 (3)의 안장 $\mathbf{x}(p) = (p_1, p_2, p_1p_2)$를 원점 $0_{\mathbb{R}^2}$에서 보자. 그 항목에 의해 $S$의 고윳값은 $-1$과 $1$이고, [[principal-curvatures|주곡률과 주방향]]의 (6)에 의해 $k_1 = -1$, $k_2 = 1$이며 $b_1 = 2^{-1/2}(1, -1, 0)$, $b_2 = 2^{-1/2}(1, 1, 0)$으로 잡을 수 있다. (1)에 의해 $b_1$과 각 $\theta$를 이루는 단위 접벡터의 법곡률은 $-\cos^2\theta + \sin^2\theta$이다. $\theta = 0$에서 $-1$, $\theta = \pi/2$에서 $1$이고, $\cos^2\theta = \sin^2\theta$인 곳에서 $0$이다. (3)의 (ii)를 $\lambda = 0$에 쓰면 $\alpha = \beta = 2^{-1/2}$이어서 법곡률이 $0$인 단위 접벡터는 $\pm 2^{-1/2}b_1 \pm 2^{-1/2}b_2$, 곧 $\pm(1, 0, 0)$과 $\pm(0, 1, 0)$이다. 이 두 방향은 안장에 놓인 두 직선 $(t, 0, 0)$과 $(0, t, 0)$의 방향이다.
:::

:::counterexample[안장의 원점에서 좌표 방향으로 잰 각에는 오일러 공식의 꼴이 맞지 않는다]
같은 안장의 원점에서 $\partial_1 \mathbf{x}(0) = (1, 0, 0)$, $\partial_2 \mathbf{x}(0) = (0, 1, 0)$은 정규직교 기저이지만 주방향이 아니다. [[examples-of-shape-operator|모양 연산자의 예]]의 (3)의 행렬에 의해 $S(\partial_1 \mathbf{x}(0)) = \partial_2 \mathbf{x}(0)$, $S(\partial_2 \mathbf{x}(0)) = \partial_1 \mathbf{x}(0)$이므로, $v = \cos\varphi\,\partial_1 \mathbf{x}(0) + \sin\varphi\,\partial_2 \mathbf{x}(0)$에서 $\langle S(v), v \rangle = 2\cos\varphi\sin\varphi$이다. 실수 $A$, $B$가 있어 모든 $\varphi$에서 이 값이 $A\cos^2\varphi + B\sin^2\varphi$라면 $\varphi = 0$에서 $A = 0$, $\varphi = \pi/2$에서 $B = 0$이므로 값이 늘 $0$이어야 하는데, $\cos\varphi = \sin\varphi = 2^{-1/2}$인 $\varphi$에서 값은 $1$이다. 오일러 공식의 각은 주방향에서 재야 한다.
:::

## 확인 질문

:::check[k₁ = 1, k₂ = 3 이고 θ = π/3 이면 (1)의 값은?]
$\cos(\pi/3) = 1/2$이므로 $\cos^2\theta = 1/4$, $\sin^2\theta = 1 - 1/4 = 3/4$이고, 값은 $1 \cdot 1/4 + 3 \cdot 3/4 = 5/2$이다. 둘째 꼴로는 $1 + (3 - 1) \cdot 3/4 = 5/2$이다.
:::

:::check[한 점에서 모든 단위 접벡터의 법곡률이 같으면 그 점은?]
(3)의 (iii)에 의해 법곡률 전체의 집합이 닫힌구간 $[k_1, k_2]$이므로, 값이 하나뿐이면 $k_1 = k_2$이고 그 점은 배꼽점이다. 거꾸로 배꼽점에서는 (3)의 (i)에 의해 모든 방향의 법곡률이 같다.
:::
