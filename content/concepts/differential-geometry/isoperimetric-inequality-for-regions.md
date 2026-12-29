---
title: 둘러싼 넓이로 쓴 등주 부등식
title_en: The Isoperimetric Inequality for Enclosed Area
aliases: [단순 닫힌 곡선의 등주 부등식, 둘레와 넓이의 부등식, isoperimetric inequality for simple closed curves, isoperimetric theorem in the plane]
kind: corollary
field: differential-geometry
msc: ["53A04", "26B20"]
level: undergrad
summary: 연속미분가능한 단순 주기 정칙 곡선의 한 주기의 길이를 ℓ 이라 하면 안쪽의 넓이는 ℓ² 을 4π 로 나눈 수 이하이고, 등호는 정확히 상이 원일 때 성립한다. 그래서 둘레가 같은 곡선 가운데 원이 가장 넓은 안쪽을 갖고, 안쪽의 넓이가 같은 곡선 가운데 원이 가장 짧다.
requires: [standard-inner-product, norm-in-inner-product-space, regular-curve, periodic-curve, k-times-continuously-differentiable-curve, simple-closed-curve, jordan-curve-theorem, jordan-measurable-set, circle-curve, green-theorem-inside-a-simple-closed-curve, isoperimetric-inequality, intermediate-value-theorem, signed-area-of-periodic-curve, plane-and-complex-plane]
proof: full
sources:
  - ref: samarakkody-isoperimetric-formalization
    loc: "1.2 The Isoperimetric Inequality, Theorem 1.1 과 그 뒤 문단 (p.4); 'Equality case' 문단 (p.28)"
    checked: original
    note: "출처 Theorem 1.1 은 둘레 L 인 단순 닫힌 곡선 C 가 둘러싼 영역의 넓이 A 에 대하여 L² ≥ 4πA 이고 등호는 정확히 C 가 원일 때('with equality if and only if C is a circle')라고 진술한다. (1)과 (2)가 연속미분가능한 단순 주기 정칙 곡선에서 그 정리이다. 출처는 등호의 경우를 형식화하지 않고 p.28 에서 앞으로 할 일로 적는다. 정리 뒤의 문단은 원에서 L = 2πr, A = πr² 이라 등호임을 계산한다. 이 항목의 증명은 부호 있는 넓이로 쓴 등주 부등식과 안쪽의 넓이의 등식을 잇는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 정칙 곡선은 [[regular-curve|정칙 곡선과 단위 접벡터]], 단순 $L$-주기 곡선과 한 주기의 길이는 [[periodic-curve|주기 곡선]], $1$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이다. $\mathbb{R}^2$의 단순 닫힌 곡선은 [[simple-closed-curve|단순 닫힌 곡선]]의 (5), 안쪽 $\operatorname{ins}(\mathcal{J})$는 [[jordan-curve-theorem|조르당 곡선 정리]]의 (7), 부피(넓이) $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. 원은 [[circle-curve|원 곡선]]의 것, 곧 어떤 $p \in \mathbb{R}^2$와 $\rho > 0$에 대한 집합 $\{x : \lVert x - p \rVert = \rho\}$이고, 이 원의 둘레는 $2\pi\rho$, 곧 [[periodic-curve|주기 곡선]]의 (7)의 $\tilde{c}_{p,\rho}$의 한 주기의 길이를 말한다.

$L > 0$이고 $\gamma : \mathbb{R} \to \mathbb{R}^2$는 $1$번 연속미분가능한 단순 $L$-주기 정칙 곡선이라 하자. $\mathcal{J} = \gamma(\mathbb{R})$는 단순 닫힌 곡선이고 $\operatorname{ins}(\mathcal{J})$는 조르당 가측이다([[green-theorem-inside-a-simple-closed-curve|단순 닫힌 곡선의 안쪽의 그린 정리와 넓이]]의 (1), (4)). $\ell$을 $\gamma$의 한 주기의 길이라 하자. 다음이 성립한다.

1. (**등주 부등식**)
   $$
   4\pi \operatorname{vol}(\operatorname{ins}(\mathcal{J})) \le \ell^2
   $$
   이다.
2. (**등호**) $4\pi \operatorname{vol}(\operatorname{ins}(\mathcal{J})) = \ell^2$인 것은 정확히 $\mathcal{J}$가 원일 때이다. 이때 그 원의 반지름은 $\ell / (2\pi)$이다.
3. (둘레나 넓이가 정해진 곡선) $V = \operatorname{vol}(\operatorname{ins}(\mathcal{J}))$라 하자.
   - (i) $V$는 둘레가 $\ell$인 원의 안쪽의 넓이 $\pi\bigl(\ell/(2\pi)\bigr)^2$ 이하이고, 같은 것은 정확히 $\mathcal{J}$가 원일 때이다.
   - (ii) $\ell$은 안쪽의 넓이가 $V$인 원의 둘레 $2\sqrt{\pi V}$ 이상이고, 같은 것은 정확히 $\mathcal{J}$가 원일 때이다.
:::

:::english
$\mathbb{R}^2$ carries the standard inner product and its norm $\lVert \cdot \rVert$. Regular curves are as in the entry on regular curves and unit tangent vectors, simple $L$-periodic curves and the length of one period as in the entry on periodic curves, and curves that are $1$ time continuously differentiable as in the entry on $k$ times continuously differentiable curves. Simple closed curves in $\mathbb{R}^2$ are as in (5) of the entry on simple closed curves, the inside $\operatorname{ins}(\mathcal{J})$ as in (7) of the entry on the Jordan curve theorem, and the volume (area) $\operatorname{vol}$ as in the entry on Jordan measurable sets. Circles are as in the entry on circle curves, that is, sets $\{x : \lVert x - p \rVert = \rho\}$ for some $p \in \mathbb{R}^2$ and $\rho > 0$; the perimeter of this circle means $2\pi\rho$, the length of one period of $\tilde{c}_{p,\rho}$ in (7) of the entry on periodic curves.

Let $L > 0$ and let $\gamma : \mathbb{R} \to \mathbb{R}^2$ be a simple $L$-periodic regular curve that is $1$ time continuously differentiable. Then $\mathcal{J} = \gamma(\mathbb{R})$ is a simple closed curve and $\operatorname{ins}(\mathcal{J})$ is Jordan measurable (by (1) and (4) of the entry on Green's theorem and area inside a simple closed curve). Let $\ell$ be the length of one period of $\gamma$. The following hold.

1. (**The isoperimetric inequality**)
   $$
   4\pi \operatorname{vol}(\operatorname{ins}(\mathcal{J})) \le \ell^2.
   $$
2. (**Equality**) $4\pi \operatorname{vol}(\operatorname{ins}(\mathcal{J})) = \ell^2$ holds exactly when $\mathcal{J}$ is a circle. In that case the radius of the circle is $\ell / (2\pi)$.
3. (Curves of given perimeter or given area) Let $V = \operatorname{vol}(\operatorname{ins}(\mathcal{J}))$.
   - (i) $V$ is at most the area $\pi\bigl(\ell/(2\pi)\bigr)^2$ of the inside of a circle of perimeter $\ell$, with equality exactly when $\mathcal{J}$ is a circle.
   - (ii) $\ell$ is at least the perimeter $2\sqrt{\pi V}$ of a circle whose inside has area $V$, with equality exactly when $\mathcal{J}$ is a circle.
:::

## 직관

[[isoperimetric-inequality|등주 부등식]]은 부호 있는 넓이 $A_L(\gamma)$로 진술되어 있었고, 단순 곡선이 아니어도 성립했습니다. 그 대신 그 수가 어떤 집합의 넓이인지는 말하지 않았습니다. 단순 주기 곡선에서는 $|A_L(\gamma)|$가 안쪽의 넓이이므로, 이제 "둘레가 정해진 울타리로 두를 수 있는 가장 넓은 땅은 둥근 땅이다"라는 말을 그대로 정리로 쓸 수 있습니다.

등호의 조건도 간단해집니다. 앞의 정리에서 등호는 곡선이 원을 한 방향으로 꼭 한 바퀴 돈다는 뜻이어서, 상이 원이라는 것만으로는 모자랐습니다. 원을 두 바퀴 도는 곡선이나 원 위에서 앞뒤로 오가는 곡선도 상은 원이기 때문입니다. $\gamma$가 단순 주기 곡선이면 그런 일이 없으므로 "상이 원이다"가 등호의 조건이 됩니다.

## 증명

:::idea
$\operatorname{vol}(\operatorname{ins}(\mathcal{J})) = |A_L(\gamma)|$를 앞의 등주 부등식에 넣는다. $\mathcal{J}$가 원이면 등호라는 것은, 원 위에서는 $\gamma'$이 중심에서 뻗은 벡터에 직각이라는 데서 둘레를 셈하여 보인다.
:::

:::hint
$\lVert \gamma(t) - p \rVert$가 상수이면 $\gamma'(t)$는 어느 방향인가? 그 방향이 도중에 뒤집힐 수 있는가?
:::

:::proof
$V = \operatorname{vol}(\operatorname{ins}(\mathcal{J}))$로 쓴다. [[green-theorem-inside-a-simple-closed-curve|단순 닫힌 곡선의 안쪽의 그린 정리와 넓이]]의 (4)에 의해 $V = |A_L(\gamma)|$이다.

**(1).** [[isoperimetric-inequality|등주 부등식]]의 (4)에 의해 $4\pi |A_L(\gamma)| \le \ell^2$이다.

**(2).** $4\pi V = \ell^2$이라 하자. $A_L(\gamma) > 0$이면 $\delta = \gamma$로, $A_L(\gamma) < 0$이면 $\delta(t) = \gamma(-t)$로 둔다. 어느 경우에도 $\delta(\mathbb{R}) = \mathcal{J}$이고, [[isoperimetric-inequality|등주 부등식]]의 (2)와 (4)에 의해 $\delta$는 그 (2)의 (다)를 만족한다. 곧 $p \in \mathbb{R}^2$와 연속함수 $g : \mathbb{R} \to \mathbb{R}$가 있어, 모든 $t$에서 $g(t + L) = g(t) + 2\pi$이고 $r = \ell/(2\pi)$에 대하여 $\delta(t) = \tilde{c}_{p,r}(g(t))$이다. $g$의 값은 위로도 아래로도 유계가 아니므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $g$는 모든 실수를 값으로 갖는다. 따라서 $\mathcal{J}$는 $\tilde{c}_{p,r}$의 상, 곧 중심이 $p$이고 반지름이 $r$인 원이다([[circle-curve|원 곡선]]의 (1)).

거꾸로 $\mathcal{J}$가 중심이 $p$이고 반지름이 $\rho$인 원이라 하자. [[green-theorem-inside-a-simple-closed-curve|단순 닫힌 곡선의 안쪽의 그린 정리와 넓이]]의 (4)를 단순 $2\pi$-주기 곡선 $\tilde{c}_{p,\rho}$에 쓰면 [[signed-area-of-periodic-curve|주기 곡선의 부호 있는 넓이]]의 (5)에 의해 $V = \pi\rho^2$이다. 이제 $\ell = 2\pi\rho$를 보인다. $u(t) = \rho^{-1}(\gamma(t) - p)$라 하면 모든 $t$에서 $\lVert u(t) \rVert = 1$이므로 $\langle u(t), u'(t) \rangle = 0$이고([[regular-curve|정칙 곡선과 단위 접벡터]]의 (3)), 따라서 $\langle u(t), \mathbf{t}_\gamma(t) \rangle = 0$이다. [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (6)의 (iv)에 의해 실수 $\langle Ju(t), \mathbf{t}_\gamma(t) \rangle$는 $1$이거나 $-1$이다. 이것은 $t$의 연속함수이므로 사잇값 정리에 의해 상수 $\varepsilon \in \{1, -1\}$이다. 그러면 모든 $t$에서
$$
\begin{aligned}
&\langle J(\gamma(t) - p),\, \gamma'(t) \rangle \\
&\quad = \rho\,\lVert \gamma'(t) \rVert\,\langle Ju(t), \mathbf{t}_\gamma(t) \rangle \\
&\quad = \varepsilon\rho\,\lVert \gamma'(t) \rVert
\end{aligned}
$$
이다. [[signed-area-of-periodic-curve|주기 곡선의 부호 있는 넓이]]의 (3)의 (i)과 (1)을 $t$에서의 값이 $\gamma(t) - p$인 곡선에 쓰면
$$
\begin{aligned}
A_L(\gamma) &= \frac{1}{2}\int_0^L \varepsilon\rho\,\lVert \gamma'(t) \rVert\,dt \\
&= \frac{\varepsilon\rho\ell}{2}
\end{aligned}
$$
이다([[periodic-curve|주기 곡선]]의 (3)의 (ii)). 따라서 $\pi\rho^2 = V = \rho\ell/2$이고 $\ell = 2\pi\rho$이다. 그러므로 $4\pi V = 4\pi^2\rho^2 = \ell^2$이고 $\rho = \ell/(2\pi)$이다.

**(3).** 반지름이 $s$인 원의 안쪽의 넓이는 $\pi s^2$이고 둘레는 $2\pi s$이다([[signed-area-of-periodic-curve|주기 곡선의 부호 있는 넓이]]의 (5), [[green-theorem-inside-a-simple-closed-curve|단순 닫힌 곡선의 안쪽의 그린 정리와 넓이]]의 (4)). $\pi(\ell/(2\pi))^2 = \ell^2/(4\pi)$이므로 (i)은 (1)과 (2)이다. 안쪽의 넓이가 $V$인 원의 반지름은 $\sqrt{V/\pi}$이고 둘레는 $2\sqrt{\pi V}$이다. $\ell$과 $2\sqrt{\pi V}$는 양수이므로 (1)의 부등식은 $2\sqrt{\pi V} \le \ell$과 같은 말이고 등호도 그렇다. 이것이 (ii)이다.
:::

## 예시와 반례

:::example[타원의 둘레의 아래 어림]
$\gamma(t) = (2\cos t, \sin t)$는 단순 $2\pi$-주기 정칙 곡선이고
$$
\begin{aligned}
&A_{2\pi}(\gamma) \\
&\; = \frac{1}{2}\int_0^{2\pi} (2\cos^2 t + 2\sin^2 t)\,dt \\
&\; = 2\pi
\end{aligned}
$$
이므로 안쪽의 넓이는 $2\pi$입니다. 이 타원의 둘레 $\int_0^{2\pi} \sqrt{4\sin^2 t + \cos^2 t}\,dt$를 직접 셈하는 대신 (3)의 (ii)를 쓰면 $\ell \ge 2\sqrt{\pi \cdot 2\pi} = 2\sqrt{2}\,\pi$입니다. 두 점 $(2, 0)$과 $(0, 1)$은 원점에서 떨어진 거리가 다르고, $\mathcal{J}$는 $\gamma(t + \pi) = -\gamma(t)$이어서 원이라면 중심이 원점이어야 하므로 원이 아닙니다. 따라서 부등호는 순부등호입니다.
:::

:::counterexample[원 위에서 앞뒤로 오가는 곡선]
$\gamma(t) = (\cos(\pi\sin t), \sin(\pi\sin t))$는 연속미분가능한 $2\pi$-주기 곡선입니다. $t$가 $-\frac{\pi}{2}$에서 $\frac{\pi}{2}$까지 가는 동안 $\pi\sin t$가 $-\pi$에서 $\pi$까지 가므로 상은 원 전체입니다. 한 주기의 길이는 $\int_0^{2\pi} \pi|\cos t|\,dt = 4\pi$이고, 부호 있는 넓이는 $\frac{1}{2}\int_0^{2\pi} \pi\cos t\,dt = 0$입니다. 상의 안쪽의 넓이는 $\pi$이므로 $4\pi \cdot \pi = 4\pi^2$은 $\ell^2 = 16\pi^2$과 다릅니다. 상이 원인데 등호가 아닌 까닭은 $\gamma$가 단순 $2\pi$-주기 곡선이 아니기 때문입니다. $t = \frac{\pi}{2}$에서 $\gamma'(t) = 0_{\mathbb{R}^2}$이어서 정칙 곡선도 아닙니다.
:::

## 확인 질문

:::check[원을 두 바퀴 도는 정칙 곡선에서도 (2)를 쓸 수 있는가?]
쓸 수 없습니다. $\gamma(t) = (\cos 2t, \sin 2t)$를 $2\pi$-주기 곡선으로 보면 정칙 곡선이지만 단순 $2\pi$-주기 곡선이 아닙니다. 한 주기의 길이는 $4\pi$이고 상의 안쪽의 넓이는 $\pi$이므로 $4\pi^2 < 16\pi^2$입니다. $\pi$-주기 곡선으로 보면 단순하고, 한 주기의 길이가 $2\pi$여서 등호가 성립합니다.
:::

:::check[둘레가 $4$이고 안쪽의 넓이가 $1.4$인 단순 주기 정칙 곡선이 있는가?]
연속미분가능한 것 가운데에는 없습니다. (1)에 의해 안쪽의 넓이는 $\dfrac{16}{4\pi} = \dfrac{4}{\pi}$ 이하이고, $\pi > 3$이므로 $\dfrac{4}{\pi} < \dfrac{4}{3} < 1.4$입니다.
:::
