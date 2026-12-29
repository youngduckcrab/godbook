---
title: 회전 지수와 안쪽
title_en: The Rotation Index and the Inside
aliases: [단순 닫힌 곡선의 왼쪽과 안쪽, 도는 방향과 회전 지수, 안쪽은 진행 방향의 왼쪽, rotation index and the interior, interior lies on the left]
kind: theorem
field: differential-geometry
msc: ["53A04", "55M25"]
level: undergrad
summary: 연속미분가능한 단순 주기 정칙 곡선의 회전 지수는 1 이거나 −1 이고, 이것은 안쪽의 점을 감는 수와 같다. 회전 지수가 1 이면 곡선은 반시계 방향으로 돌고, 접선 방향을 직각만큼 돌린 쪽으로 조금 옮긴 점은 안쪽에, 반대쪽으로 조금 옮긴 점은 바깥쪽에 있다. 회전 지수가 −1 이면 거꾸로이다.
requires: [plane-and-complex-plane, regular-curve, periodic-curve, rotation-index, signed-curvature, signed-area-of-periodic-curve, simple-closed-curve, jordan-curve-theorem, winding-number-of-a-simple-closed-curve, winding-number, rotation-index-theorem, winding-number-and-ray-crossings, green-theorem-inside-a-simple-closed-curve, examples-of-rotation-index, argument-principle-for-simple-closed-curves]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "6 Signed curvature, C Total signed curvature, Proposition 6.5 와 그 증명 (pp.58–59), plane-curves.tex:229–234 (진술)"
    checked: original
    note: "출처 Proposition 6.5 는 단순 닫힌 매끄러운 평면 곡선 γ 의 전부호곡률이 ±2π 이고, γ 가 두르는 영역이 γ 의 왼쪽에 있으면('if the region bounded by γ lies on the left from it') +2π, 아니면 −2π 라고 진술하고, 조각마다 매끄러운 곡선에서도 전부호곡률이 정의되면 같다고 덧붙인다. (4)가 2번 연속미분가능한 곡선에서 그 진술이고, 안쪽이 왼쪽에 있다는 말은 (2)의 식으로 쓴다. 출처의 증명은 내접하는 꺾은선의 내각의 합으로 하고, 이 항목은 회전 지수 정리와, 곡선을 한 번 건널 때 감는 수가 1 만큼 바뀐다는 것으로 한다."
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Definition 10.6.2 와 그 앞뒤 문단 (pp.128–129)"
    checked: original
    note: "출처 Definition 10.6.2 는 경계의 매개화 γ(t) = (x(t), y(t)) 에 대하여 벡터 n(t) = (−y′(t), x′(t)) 가 영역 안을 향할 때, 곧 작은 ε > 0 에서 γ(t) + εn(t) 가 영역에 들 때 경계가 양의 방향이라고 정한다. 이 n(t) 는 Jγ′(t) 이고, (2)는 경계가 단순 주기 정칙 곡선 하나일 때 이 조건이 회전 지수가 1 이라는 것과 같고 모든 t 에서 함께 성립하거나 함께 성립하지 않음을 말한다. 출처는 구멍이 없는 영역에서 양의 방향은 반시계 방향으로 도는 것이라고 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^2$, 사상 $\varpi : \mathbb{R}^2 \to \mathbb{C}$, 직각 회전 $Jx = (-x_2, x_1)$은 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이다. 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 단순 $L$-주기 곡선은 [[periodic-curve|주기 곡선]], 회전 지수는 [[rotation-index|회전 지수]], 부호 곡률 $k_\gamma$는 [[signed-curvature|부호 곡률]], 부호 있는 넓이 $A_L$은 [[signed-area-of-periodic-curve|주기 곡선의 부호 있는 넓이]]의 것이다. $\mathbb{R}^2$의 단순 닫힌 곡선은 [[simple-closed-curve|단순 닫힌 곡선]]의 (5), 그 안쪽 $\operatorname{ins}(\mathcal{J})$와 바깥쪽 $\operatorname{outs}(\mathcal{J})$는 [[jordan-curve-theorem|조르당 곡선 정리]]의 (7), "반시계 방향으로 돈다"는 [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (2)의 것이다. $W$는 [[winding-number|감는 수]]이다.

아래에서 $L$은 양의 실수이고, $\gamma : \mathbb{R} \to \mathbb{R}^2$는 연속미분가능한 단순 $L$-주기 정칙 곡선이며, $m$은 주기 $L$에 대한 $\gamma$의 회전 지수이다. [[rotation-index-theorem|회전 지수 정리]]에 의해 $m = 1$이거나 $m = -1$이다. $\mathcal{J} = \gamma(\mathbb{R})$라 하고, 실수 $a$에 대하여 $s \in [0, 1]$에서의 값이 $\gamma(a + Ls)$인 연속 경로를 $\gamma_a : [0, 1] \to \mathbb{R}^2$라 하자. 다음이 성립한다.

1. (**안쪽의 감는 수는 회전 지수이다**) 모든 실수 $a$에서 $\varpi \circ \gamma_a$는 $\varpi(\mathcal{J})$의 매개화이고
   $$
   \begin{aligned}
   &W(\varpi \circ \gamma_a, \varpi(x)) = m \\
   &\qquad (x \in \operatorname{ins}(\mathcal{J})), \\
   &W(\varpi \circ \gamma_a, \varpi(x)) = 0 \\
   &\qquad (x \in \operatorname{outs}(\mathcal{J}))
   \end{aligned}
   $$
   이다. 따라서 $\gamma_a$가 $\mathcal{J}$를 반시계 방향으로 도는 것은 정확히 $m = 1$일 때이다.
2. (**안쪽이 놓인 쪽**) 모든 실수 $t$에 대하여 실수 $\rho > 0$이 있어 $0 < s < \rho$인 모든 $s$에서
   $$
   \begin{aligned}
   \gamma(t) + ms\,J\mathbf{t}_\gamma(t) &\in \operatorname{ins}(\mathcal{J}), \\
   \gamma(t) - ms\,J\mathbf{t}_\gamma(t) &\in \operatorname{outs}(\mathcal{J})
   \end{aligned}
   $$
   이다. $\varpi$로 옮기면 $u = \varpi(\mathbf{t}_\gamma(t))$에 대하여 $m = 1$일 때 $\varpi(\gamma(t)) + isu$가 안쪽의 점이고 $\varpi(\gamma(t)) - isu$가 바깥쪽의 점이다.
3. (넓이의 부호) $A_L(\gamma) = m \operatorname{vol}(\operatorname{ins}(\mathcal{J}))$이다. 특히 $0 < A_L(\gamma)$인 것은 정확히 $m = 1$일 때이다.
4. (전부호곡률) $\gamma$가 $2$번 연속미분가능하다고 하자. 모든 실수 $a$에서 $\int_a^{a+L} \lVert \gamma' \rVert\,k_\gamma = 2\pi m$이고, 이 값이 $2\pi$인 것은 정확히 $\gamma_a$가 $\mathcal{J}$를 반시계 방향으로 돌 때이다.
:::

:::english
$\mathbb{R}^2$, the map $\varpi : \mathbb{R}^2 \to \mathbb{C}$ and the rotation by a right angle $Jx = (-x_2, x_1)$ are as in the entry on $\mathbb{R}^2$ and $\mathbb{C}$. Regular curves and the unit tangent vector $\mathbf{t}_\gamma$, simple $L$-periodic curves, the rotation index, the signed curvature $k_\gamma$, and the signed area $A_L$ are as in their entries. Simple closed curves in $\mathbb{R}^2$ are as in (5) of the entry on simple closed curves, their inside $\operatorname{ins}(\mathcal{J})$ and outside $\operatorname{outs}(\mathcal{J})$ as in (7) of the entry on the Jordan curve theorem, and "traverses counterclockwise" as in (2) of the entry on the winding number of a simple closed curve. $W$ is the winding number.

Below, $L$ is a positive real, $\gamma : \mathbb{R} \to \mathbb{R}^2$ is a continuously differentiable simple $L$-periodic regular curve, and $m$ is the rotation index of $\gamma$ with respect to the period $L$. By the rotation index theorem, $m = 1$ or $m = -1$. Put $\mathcal{J} = \gamma(\mathbb{R})$, and for a real $a$ let $\gamma_a : [0, 1] \to \mathbb{R}^2$ be the continuous path whose value at $s \in [0, 1]$ is $\gamma(a + Ls)$. The following hold.

1. (**The winding number of the inside is the rotation index**) For every real $a$, $\varpi \circ \gamma_a$ is a parametrization of $\varpi(\mathcal{J})$ and
   $$
   \begin{aligned}
   &W(\varpi \circ \gamma_a, \varpi(x)) = m \\
   &\qquad (x \in \operatorname{ins}(\mathcal{J})), \\
   &W(\varpi \circ \gamma_a, \varpi(x)) = 0 \\
   &\qquad (x \in \operatorname{outs}(\mathcal{J})).
   \end{aligned}
   $$
   Hence $\gamma_a$ traverses $\mathcal{J}$ counterclockwise exactly when $m = 1$.
2. (**The side on which the inside lies**) For every real $t$ there is a real $\rho > 0$ such that, for all $s$ with $0 < s < \rho$,
   $$
   \begin{aligned}
   \gamma(t) + ms\,J\mathbf{t}_\gamma(t) &\in \operatorname{ins}(\mathcal{J}), \\
   \gamma(t) - ms\,J\mathbf{t}_\gamma(t) &\in \operatorname{outs}(\mathcal{J}).
   \end{aligned}
   $$
   In terms of $\varpi$ and $u = \varpi(\mathbf{t}_\gamma(t))$, if $m = 1$, then $\varpi(\gamma(t)) + isu$ is a point of the inside and $\varpi(\gamma(t)) - isu$ is a point of the outside.
3. (The sign of the area) $A_L(\gamma) = m \operatorname{vol}(\operatorname{ins}(\mathcal{J}))$. In particular, $0 < A_L(\gamma)$ exactly when $m = 1$.
4. (Total signed curvature) Suppose that $\gamma$ is $2$ times continuously differentiable. For every real $a$ we have $\int_a^{a+L} \lVert \gamma' \rVert\,k_\gamma = 2\pi m$, and this value is $2\pi$ exactly when $\gamma_a$ traverses $\mathcal{J}$ counterclockwise.
:::

## 직관

단순 주기 정칙 곡선에는 도는 방향을 말하는 수가 셋 있습니다. 접선 방향이 한 주기 동안 몇 바퀴 도는지를 세는 회전 지수, 안쪽의 점 둘레를 곡선이 몇 번 감는지를 세는 감는 수, 그리고 부호 있는 넓이의 부호입니다. 앞의 둘은 서로 다른 것을 셉니다. 회전 지수는 $\gamma'$이 $0$ 둘레를 도는 횟수이고, 감는 수는 $\gamma$가 안쪽의 점 둘레를 도는 횟수입니다. 이 정리는 곡선이 단순할 때 셋이 같은 방향을 가리킨다고 말합니다.

셋을 이어 주는 것은 가장 낮은 점입니다. 그 점 바로 아래는 곡선이 없는 쪽으로 끝없이 내려갈 수 있으므로 바깥쪽입니다. 가장 낮은 점에서 곡선은 수평으로 지나가고, 단위 접벡터가 $(1, 0)$이면 $m = 1$, $(-1, 0)$이면 $m = -1$입니다. 곡선을 한 번 건너면 감는 수가 $1$만큼 바뀌므로 바로 위의 점의 감는 수가 $m$이 됩니다.

(2)는 "반시계 방향으로 돌면 안쪽은 늘 왼쪽에 있다"는 말을 식으로 적은 것입니다. 진행 방향이 $\mathbf{t}_\gamma(t)$일 때 $J\mathbf{t}_\gamma(t)$를 왼쪽 방향이라 부르는 셈입니다. 얼마나 가까이 있어야 하는지를 정하는 $\rho$는 $t$에 따라 달라도 됩니다. 멀리 가면 곡선의 다른 부분을 건널 수 있습니다.

## 증명

:::idea
가장 낮은 점 $\gamma(a)$에서 회전 지수 정리의 (2)가 $\mathbf{t}_\gamma(a) = (m, 0)$을 준다. 그 바로 아래의 점은 바깥쪽에 있으므로, 경로를 한 번 건널 때의 감는 수의 차에서 바로 위의 점의 감는 수를 얻는다. (2)는 같은 차를 모든 점에서 본 것이다.
:::

:::hint
가장 낮은 점에서 아래로 뻗은 반직선은 곡선과 어떻게 만나는가? 그 위의 점은 안쪽과 바깥쪽 가운데 어디에 있는가?
:::

:::proof
**(1).** $a$를 실수라 하자. $t$에서의 값이 $\gamma(a + t)$인 곡선은 상이 $\mathcal{J}$인 단순 $L$-주기 곡선이므로([[periodic-curve|주기 곡선]]의 (5)의 (iv), (6)의 (i)), [[simple-closed-curve|단순 닫힌 곡선]]의 (5)에 의해 $\varpi \circ \gamma_a$는 $\varpi(\mathcal{J})$의 매개화이다. [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (1)에 의해 $\varepsilon \in \{1, -1\}$이 있어 감는 수는 안쪽에서 $\varepsilon$, 바깥쪽에서 $0$이다. $0 \le a' - a < L$이면 $\varpi \circ \gamma_{a'}$은 $\varpi \circ \gamma_a$의 시작점을 $(a' - a)/L$만큼 옮긴 것이므로 두 연속 경로의 감는 수는 같다([[winding-number-and-ray-crossings|반직선을 건너는 횟수와 감는 수]]의 (3)). $\gamma_{a + L} = \gamma_a$이므로 $\varepsilon$은 $a$에 따르지 않는다.

$\varepsilon = m$을 보이자. [[rotation-index-theorem|회전 지수 정리]]의 (2)에 의해 모든 $t$에서 $\gamma_2(b) \le \gamma_2(t)$인 실수 $b$가 있고 $\mathbf{t}_\gamma(b) = (m, 0)$이다. $\delta = \varpi \circ \gamma_{b - L/2}$, $p = \varpi(\gamma(b))$라 하면 $\delta(\frac{1}{2}) = p$이고, $\delta(s) = p$인 $s \in [0, 1]$은 $Ls - \frac{L}{2} \in L\mathbb{Z}$이어야 하므로 $\frac{1}{2}$뿐이다([[periodic-curve|주기 곡선]]의 (6)의 (i)). 또 $\delta'(\frac{1}{2}) = L\varpi(\gamma'(b)) \ne 0$이고 그것을 절댓값으로 나눈 $u$는 $\varpi(\mathbf{t}_\gamma(b)) = m$이다. [[winding-number-and-ray-crossings|반직선을 건너는 횟수와 감는 수]]의 (2)의 (iii)에 의해, 작은 $s > 0$에서 $p + ims$와 $p - ims$는 $\delta$의 상에 들지 않고
$$
\begin{aligned}
&W(\delta, p + ims) \\
&\quad = W(\delta, p - ims) + 1
\end{aligned}
$$
이다. 한편 $\{p - is : s > 0\}$의 점은 허수부가 $\gamma_2(b)$보다 작으므로 $\varpi(\mathcal{J})$에 들지 않는다. 이 집합은 연결이고 유계가 아니므로 $\operatorname{outs}(\varpi(\mathcal{J}))$에 포함되고([[jordan-curve-theorem|조르당 곡선 정리]]의 (4)), 거기에서 감는 수는 $0$이다. $m = 1$이면 $W(\delta, p + is) = 0 + 1 = 1$이고, $m = -1$이면 $0 = W(\delta, p - is) = W(\delta, p + is) + 1$이므로 $W(\delta, p + is) = -1$이다. 어느 경우에도 작은 $s > 0$에서 $W(\delta, p + is) = m \ne 0$이므로 $\varepsilon = m$이다. 마지막 문장은 반시계 방향의 정의이다.

**(2).** $t$를 실수라 하고 $\delta = \varpi \circ \gamma_{t - L/2}$, $p = \varpi(\gamma(t))$, $u = \varpi(\mathbf{t}_\gamma(t))$라 하자. (1)의 증명에서와 같이 $\delta$는 $p$를 $\frac{1}{2}$에서만 지나고 $\delta'(\frac{1}{2}) = L\varpi(\gamma'(t))$이므로, 실수 $\rho > 0$이 있어 $0 < s < \rho$인 모든 $s$에서 $p \pm isu$는 상에 들지 않고 $W(\delta, p + isu) = W(\delta, p - isu) + 1$이다. (1)에 의해 두 수는 $m$이거나 $0$이다. $m = 1$이면 $W(\delta, p + isu) = 1$, $W(\delta, p - isu) = 0$일 수밖에 없고, $m = -1$이면 $W(\delta, p + isu) = 0$, $W(\delta, p - isu) = -1$일 수밖에 없다. 곧 $W(\delta, p + imsu) = m$이고 $W(\delta, p - imsu) = 0$이다. $\varpi(J\mathbf{t}_\gamma(t)) = iu$이므로([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (5)의 (ii)) (1)에서 결론을 얻는다.

**(3).** $\gamma|_{[0, L]}$ 하나로 된 곡선열이 $\mathcal{J}$를 반시계 방향으로 도는 것은 정확히 $\gamma_0$이 그럴 때이고, (1)에 의해 정확히 $m = 1$일 때이다. [[green-theorem-inside-a-simple-closed-curve|단순 닫힌 곡선의 안쪽의 그린 정리와 넓이]]의 (4)에 의해 $|A_L(\gamma)| = \operatorname{vol}(\operatorname{ins}(\mathcal{J})) > 0$이고, $0 < A_L(\gamma)$인 것은 정확히 $m = 1$일 때이다.

**(4).** 등식은 [[rotation-index|회전 지수]]의 (4)이고, 나머지는 (1)이다.
:::

## 예시와 반례

:::example[거꾸로 도는 원]
$\gamma(t) = (\cos t, -\sin t)$는 단순 $2\pi$-주기 정칙 곡선이고, 상 $\mathcal{J}$는 단위원입니다. $\mathbf{t}_\gamma(t) = (-\sin t, -\cos t)$이므로 $J\mathbf{t}_\gamma(t) = (\cos t, -\sin t) = \gamma(t)$입니다. 그래서 $\gamma(t) + sJ\mathbf{t}_\gamma(t) = (1 + s)\gamma(t)$는 바깥쪽에, $\gamma(t) - sJ\mathbf{t}_\gamma(t) = (1 - s)\gamma(t)$는 $0 < s < 2$에서 안쪽에 있습니다. (2)에 의해 회전 지수는 $-1$입니다. $\rho$를 $2$보다 크게 잡을 수는 없습니다. $s > 2$이면 $(1 - s)\gamma(t)$가 원의 건너편을 지나 다시 바깥쪽에 있기 때문입니다.
:::

:::counterexample[단순 주기 곡선이 아닌 리마송]
$\gamma(t) = \bigl((1 + 2\cos t)\cos t,\ (1 + 2\cos t)\sin t\bigr)$는 $2\pi$-주기 정칙 곡선이고 회전 지수는 $2$입니다([[examples-of-rotation-index|회전 지수의 예]]의 (6)). $s \in [0, 1]$에서 $z = \exp(2\pi i s)$라 하면 $\varpi(\gamma(2\pi s)) = 1 + z + z^2$입니다. [[argument-principle-for-simple-closed-curves|단순 닫힌 곡선의 편각 원리와 루셰 정리]]의 (2)를 단위원에 쓰면, 복소수 $w$ 둘레의 감는 수는 단위원 안에 있는 $z^2 + z + 1 - w$의 영점의 개수입니다($w$가 상에 들지 않을 때). $w = \frac{1}{2}$이면 두 영점의 곱이 $\frac{1}{2}$이고 둘은 켤레이므로 모두 단위원 안에 있어 감는 수는 $2$입니다. $w = 2$이면 영점은 $\frac{-1 \pm \sqrt{5}}{2}$이고 하나만 단위원 안에 있어 감는 수는 $1$입니다. 곡선 밖의 점에서 $0$이 아닌 감는 수가 두 가지 나오므로 (1)의 결론이 성립하지 않습니다. $\gamma$가 $\gamma(\frac{2\pi}{3}) = \gamma(\frac{4\pi}{3})$이어서 단순 $2\pi$-주기 곡선이 아니기 때문입니다.
:::

## 확인 질문

:::check[$\gamma$를 $\gamma(-t)$로 바꾸면 (1)–(3)의 수는 어떻게 되는가?]
회전 지수는 $-m$이 되고, 안쪽의 점의 감는 수도 $-m$이 되며, 부호 있는 넓이도 부호가 바뀝니다. 안쪽과 바깥쪽은 점의 집합 $\mathcal{J}$만으로 정해지므로 그대로입니다. 단위 접벡터의 부호가 바뀌어 $-m\,J(-\mathbf{t}_\gamma) = m\,J\mathbf{t}_\gamma$이므로, (2)가 가리키는 안쪽의 방향도 그대로입니다.
:::

:::check[한 점에서 (2)를 확인하면 도는 방향을 알 수 있는가?]
그렇습니다. 어떤 $t$ 하나에서 작은 $s > 0$마다 $\gamma(t) + sJ\mathbf{t}_\gamma(t)$가 안쪽에 있음을 알면 $m = 1$입니다. $m = -1$이라면 (2)에 의해 작은 $s$에서 그 점이 바깥쪽에 있어야 하기 때문입니다. 그러면 다른 모든 $t$에서도 안쪽이 같은 쪽에 있습니다.
:::
