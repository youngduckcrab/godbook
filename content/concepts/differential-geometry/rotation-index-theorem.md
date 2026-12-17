---
title: 회전 지수 정리
title_en: The Rotation Index Theorem
aliases: [접선 회전 정리, Umlaufsatz, rotation index theorem, theorem of turning tangents]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "연속미분가능한 단순 주기 정칙 평면 곡선의 회전 지수는 1 이거나 −1 이다. 어느 쪽인지는 곡선의 가장 낮은 점에서 단위 접벡터가 오른쪽을 가리키는지 왼쪽을 가리키는지로 정해진다. 증명은 한 주기 안의 두 점을 잇는 현의 방향을 정사각형 위로 옮겨 들어 올리고, 네 변에서 들어올림이 움직이는 양을 두 가지로 센다."
requires: [function, real-number-arithmetic, order-properties-of-reals, interval, cartesian-product, product-topology, complex-number, norm-in-inner-product-space, continuity-of-maps-into-rn, extreme-value-theorem, interior-extremum, cosine-and-sine, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, unit-circle-parametrization, circle-from-interval, covering-map, exponential-covering-of-circle, continuous-path, path-lifting, homotopy-lifting, winding-number, curves-and-mean-value-inequality, regular-curve, periodic-curve, circle-curve, rigid-motion-of-rn, plane-and-complex-plane, rotation-index, examples-of-rotation-index, half-turn-lemma, secant-map-of-periodic-curve]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "6 Signed curvature, C Total signed curvature, Proposition 6.5 와 그 증명, p.58–59, plane-curves.tex:229–318; 3 Curvature, G Bow lemma, Lemma 3.19 의 증명, p.36, curve-curvature-new.tex:426–444"
    checked: original
    note: "출처 Proposition 6.5 는 단순 닫힌 매끄러운 평면 곡선의 전부호곡률이 ±2π 이고, 'the region bounded by γ lies on the left' 이면 +2π 라고 진술한다. 회전 지수의 (4)에 의해 2번 연속미분가능한 곡선에서 이 항목의 (1)은 그 진술의 앞부분과 같은 말이고, 이 항목은 1번 연속미분가능한 곡선에서 진술한다. 이 항목은 부호를 가장 낮은 점의 단위 접벡터로 정한다((2)). 출처의 증명은 'the region bounded by γ lies on its left' 가 되도록 방향을 잡고 단위 속력으로 둔 뒤, 내접하는 닫힌 꺾은선과 chord lemma(4.2), 다각형의 내각의 합(A.13)으로 한다. 출처는 '더 개념적인 증명은 하인츠 호프가 했다'며 Hopf 의 1935년 논문 [43]과 [44, p. 42]를 인용만 한다. 이 항목의 할선 사상을 들어 올리는 증명은 출처에 없다(검색어 Hopf, secant, chord, Umlaufsatz, lowest, winding, turning number 로 책 전체를 찾았다). 가장 낮은 점의 접벡터를 쓰는 발상은 출처 Lemma 3.19(bow lemma)의 증명에 있다: '가장 낮은 점 γ₁(s₀)' 의 단위 접벡터 u₁ = t₁(s₀) 를 잡고, 곡선이 한 직선의 아래에 있다는 데서 γ₁(b) 가 γ₁(a) 에서 u₁ 의 방향에 있다고 적는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 회전 지수 정리 증명을 통독하고 역사 문장의 출처 주장을 바로잡았다"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^2$와 그 원소 $(x_1, x_2)$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이다. $L$-주기 곡선과 단순 $L$-주기 곡선은 [[periodic-curve|주기 곡선]]의 것이고, 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이며, 성분 함수 $\gamma_1$, $\gamma_2$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이다. 회전 지수는 [[rotation-index|회전 지수]]의 것이다.

아래에서 $L$은 양의 실수이고, $\gamma : \mathbb{R} \to \mathbb{R}^2$는 연속미분가능한 단순 $L$-주기 정칙 곡선이며, $m$은 주기 $L$에 대한 $\gamma$의 회전 지수이다.

1. (**회전 지수 정리**) $m = 1$이거나 $m = -1$이다.
2. (가장 낮은 점) 모든 실수 $t$에서 $\gamma_2(a) \le \gamma_2(t)$인 실수 $a$가 있다. 그런 $a$마다 $\mathbf{t}_\gamma(a) = (m, 0)$이다.
3. (가장 높은 점) 모든 실수 $t$에서 $\gamma_2(t) \le \gamma_2(b)$인 실수 $b$가 있다. 그런 $b$마다 $\mathbf{t}_\gamma(b) = (-m, 0)$이다.

곧 $m = 1$인 것은 정확히 가장 낮은 점 하나에서 $\mathbf{t}_\gamma = (1, 0)$일 때이고, $m = -1$인 것은 정확히 그 점에서 $\mathbf{t}_\gamma = (-1, 0)$일 때이다.
:::

:::english
$\mathbb{R}^2$ and its elements $(x_1, x_2)$ are as in "ℝ² and ℂ, Rotation by a Right Angle". $L$-periodic and simple $L$-periodic curves are as in "Periodic Curves", regular curves and unit tangent vectors $\mathbf{t}_\gamma$ as in "Regular Curves and the Unit Tangent Vector", and the component functions $\gamma_1$, $\gamma_2$ as in "Curves and the Mean Value Inequality". The rotation index is that of "Rotation Index".

Below, $L$ is a positive real number, $\gamma : \mathbb{R} \to \mathbb{R}^2$ is a continuously differentiable simple $L$-periodic regular curve, and $m$ is the rotation index of $\gamma$ for the period $L$.

1. (**Rotation index theorem**) $m = 1$ or $m = -1$.
2. (Lowest point) There is a real number $a$ with $\gamma_2(a) \le \gamma_2(t)$ for all real $t$. For every such $a$, $\mathbf{t}_\gamma(a) = (m, 0)$.
3. (Highest point) There is a real number $b$ with $\gamma_2(t) \le \gamma_2(b)$ for all real $t$. For every such $b$, $\mathbf{t}_\gamma(b) = (-m, 0)$.

That is, $m = 1$ exactly when $\mathbf{t}_\gamma = (1, 0)$ at one lowest point, and $m = -1$ exactly when $\mathbf{t}_\gamma = (-1, 0)$ there.
:::

## 직관

회전 지수는 한 주기 동안 접선이 몇 바퀴 도는지이다. 곡선이 자기 자신과 만나지 않으면 접선은 시계 반대 방향이든 시계 방향이든 정확히 한 바퀴 돈다는 것이 이 정리이다. 원을 한 번 돌면 접선도 한 바퀴 돌지만, 원을 두 번 돌거나(회전 지수 $2$) 8자를 그리면(회전 지수 $0$) 곡선이 자기 자신과 만난다.

증명은 접선 대신 현을 본다. 한 주기 안의 두 시각 $s \le t$마다 $\gamma(s)$에서 $\gamma(t)$로 가는 현의 방향을 적은 것이 [[secant-map-of-periodic-curve|주기 곡선의 할선 사상]]이다. 곡선이 단순하므로 현의 길이는 $0$이 되지 않고, 이 방향은 삼각형 위에서 연속으로 변한다. 삼각형의 한 변(두 시각이 같은 대각선)에서는 현의 방향이 접선의 방향이므로, 그 변을 따라 방향이 도는 양이 회전 지수이다.

같은 출발점과 도착점을 삼각형의 다른 두 변을 따라 이을 수도 있다. 시작점 $a$를 곡선의 가장 낮은 점으로 잡으면, $s = a$인 변에서는 현이 가장 낮은 점에서 출발하므로 아래를 향하지 않고(둘째 성분이 $0$ 이상), $t = a + L$인 변에서는 가장 낮은 점으로 들어오므로 위를 향하지 않는다. 가장 낮은 점의 접벡터가 오른쪽을 가리킨다고 하자. 첫 변에서 현의 방향은 둘째 성분이 $0$ 이상인 단위벡터만 거치며 오른쪽에서 왼쪽으로 가므로 시계 반대 방향으로 반 바퀴를 돈다. 둘째 변에서는 둘째 성분이 $0$ 이하인 단위벡터만 거치며 왼쪽에서 오른쪽으로 가므로 역시 시계 반대 방향으로 반 바퀴이다([[half-turn-lemma|반바퀴 보조정리]]). 접벡터가 왼쪽을 가리키면 두 변 모두 시계 방향으로 반 바퀴이다. 두 길이 같은 양을 돌아야 하므로 회전 지수는 같은 쪽으로 반 바퀴 둘, 곧 $\pm 1$이다. 단순성이 쓰이는 곳은 현의 길이가 $0$이 아니라는 한 곳뿐이다.

## 증명

:::idea
가장 낮은 점 $a$에서 접선은 수평이므로 $\mathbf{t}_\gamma(a) = (\varepsilon, 0)$, $\varepsilon = \pm 1$이다. 할선 사상을 정사각형으로 옮긴 연속사상 $G_a : [0, 1] \times [0, 1] \to \mathbb{T}$를 들어 올린 $\tilde G$의 $(0, 0)$에서 $(1, 1)$까지의 차를 두 길로 센다. 아래 변과 오른쪽 변을 거치면 $0 + m$이고, 왼쪽 변과 위 변을 거치면 반바퀴 보조정리로 $\varepsilon/2 + \varepsilon/2$이다. 따라서 $m = \varepsilon$이다. 가장 높은 점은 곡선을 $-\gamma$로 뒤집어 가장 낮은 점으로 바꾼다.
:::

:::hint
가장 낮은 점: $[0, L]$ 위의 최솟값과 주기성, 극값에서 미분계수는 $0$.
:::

:::hint
들어올림: $e$는 피복 사상이고, 정사각형 위의 연속사상은 들어 올릴 수 있다. 네 변은 들어올림의 단면과 옆변이다.
:::

:::hint
왼쪽 변의 허수부는 $\gamma_2(a + wL) - \gamma_2(a) \ge 0$의 양수배이다.
:::

:::hint
가장 높은 점: $-\gamma$는 직교행렬 부분이 $-I_2$인 강체 운동으로 옮긴 곡선이다.
:::

:::proof
"할선 (n)"은 [[secant-map-of-periodic-curve|주기 곡선의 할선 사상]]의 번호이고, $\Delta_a$, $S_a$, $\Phi_a$, $G_a$는 그 항목의 것이다. "들어올림 (n)"은 [[homotopy-lifting|호모토피 들어올림]], "반바퀴 (n)"은 [[half-turn-lemma|반바퀴 보조정리]], "평면 (n)"은 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]], "주기 (n)"은 [[periodic-curve|주기 곡선]]의 번호이다. 원 $\mathbb{T}$와 $e : \mathbb{R} \to \mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다.

**1단계: 가장 낮은 점.** [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (2)에 의해 $\gamma$는 연속이므로 [[continuity-of-maps-into-rn|ℝᵐ 으로 가는 사상의 연속]]의 (1)에 의해 $\gamma_2 : \mathbb{R} \to \mathbb{R}$는 연속이다. [[extreme-value-theorem|최대·최소 정리]]의 (3)에 의해 모든 $x \in [0, L]$에서 $\gamma_2(d) \le \gamma_2(x)$인 $d \in [0, L]$가 있다. 실수 $t$마다 주기 (1)의 (iii)에 의해 $t - kL \in [0, L)$이고 $\gamma(t) = \gamma(t - kL)$인 정수 $k$가 있으므로 $\gamma_2(d) \le \gamma_2(t - kL) = \gamma_2(t)$이다. 곧 (2)의 앞 문장의 $a$로 $d$를 잡을 수 있다.

이제 $a$가 모든 실수 $t$에서 $\gamma_2(a) \le \gamma_2(t)$를 만족하는 아무 실수라 하자. $\gamma_2$는 구간 $\mathbb{R}$ 위에서 $a$에서 최솟값을 가지므로 [[interior-extremum|극값에서 미분계수는 0 이다]]의 (1)에 의해 $a$에서 극소이고, $a - 1 < a < a + 1$이며 $\gamma_2$가 $a$에서 미분가능하므로 같은 항목의 (3)에 의해 $\gamma_2'(a) = 0$이다. 곧 $\gamma'(a) = (\gamma_1'(a), 0)$이다. $\gamma$가 정칙 곡선이므로 [[norm-in-inner-product-space|노름]]의 (8)에 의해 $0 < \lVert \gamma'(a) \rVert = |\gamma_1'(a)|$이고, [[regular-curve|정칙 곡선과 단위 접벡터]]의 (1)의 (i)에 의해
$$
\mathbf{t}_\gamma(a) = \lVert \gamma'(a) \rVert^{-1}\gamma'(a) = (\varepsilon, 0)
$$
이다. 여기서 $\varepsilon$은 $\gamma_1'(a) > 0$이면 $1$, $\gamma_1'(a) < 0$이면 $-1$이다. 평면 (1), (2)에 의해 $\varpi(\mathbf{t}_\gamma(a)) = \varepsilon\,\varpi(e_1) = \varepsilon$이다.

이 $a$로 할선 사상을 만든다. 2단계부터 $m = \varepsilon$을 보인다. 그러면 (1)이 성립하고, $a$를 가장 낮은 점 아무것으로 잡았으므로 (2)의 뒤 문장 $\mathbf{t}_\gamma(a) = (\varepsilon, 0) = (m, 0)$도 성립한다.

**2단계: 정사각형 위의 연속사상.** 할선 (5)의 (ii)에 의해 $G_a : [0, 1] \times [0, 1] \to \mathbb{T}$는 연속이다($[0, 1] \times [0, 1]$에는 곱위상). 할선 (5)의 (iii)과 1단계에 의해
$$
\begin{aligned}
G_a(0, 0) &= G_a(1, 0) = G_a(1, 1) = \varepsilon, \\
G_a(0, 1) &= -\varepsilon
\end{aligned}
$$
이다.

**3단계: 들어올림.** [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (iii)에 의해 $e$는 피복 사상이다. 반바퀴 (2)에 의해 $e(0) = 1$, $e(1/2) = -1$이므로, $y_0$을 $\varepsilon = 1$이면 $0$, $\varepsilon = -1$이면 $1/2$로 두면 $e(y_0) = \varepsilon = G_a(0, 0)$이다. 들어올림 (1)에 의해 $e$를 통한 $G_a$의 들어올림 $\tilde G : [0, 1] \times [0, 1] \to \mathbb{R}$로서 $\tilde G(0, 0) = y_0$인 것이 있다. 들어올림 (2)의 $F_t$는 여기서 $s$에서의 값이 $G_a(s, t)$인 함수 $[0, 1] \to \mathbb{T}$이다.

**4단계: 아래 변.** 할선 (5)의 (iii)에 의해 모든 $u$에서 $G_a(u, 0) = \varepsilon$이므로 $G_a$의 $t = 0$인 단면은 상수 연속 경로이다. 들어올림 (2)의 (i)에 의해 $u$에서의 값이 $\tilde G(u, 0)$인 함수는 $y_0$에서 시작하는 이 경로의 들어올림이고, [[path-lifting|경로 들어올림]]의 (4)와 (1)(하나뿐이다)에 의해 그것은 $y_0$의 상수 연속 경로이다. 따라서
$$
\tilde G(1, 0) - \tilde G(0, 0) = 0
$$
이다.

**5단계: 오른쪽 변.** 할선 (5)의 (iii)에 의해 $w$에서의 값이 $G_a(1, w)$인 경로는 [[rotation-index|회전 지수]]의 (3)의 $\lambda_a$이다. 들어올림 (2)의 (ii)에 의해 $w$에서의 값이 $\tilde G(1, w)$인 함수는 $\lambda_a$의 들어올림이다. 회전 지수의 (3)에 의해 $\lambda_a$는 $\lambda_a(0) = \lambda_a(1)$이고 값이 $\mathbb{T}$에 드는 연속 경로이며 $W(\lambda_a, 0) = m$이므로, [[winding-number|감는 수]]의 (4)에 의해
$$
\tilde G(1, 1) - \tilde G(1, 0) = W(\lambda_a, 0) = m
$$
이다.

**6단계: 왼쪽 변.** $c(w) = G_a(0, w) = \varpi(S_a(a, a + wL))$로 두자. 들어올림 (2)의 (ii)에 의해 $c : [0, 1] \to \mathbb{T}$는 연속 경로이고 $w$에서의 값이 $\tilde G(0, w)$인 함수는 그 들어올림이다. $c(0) = \varepsilon$, $c(1) = -\varepsilon$이므로 $\operatorname{Im} c(0) = \operatorname{Im} c(1) = 0$이다. $0 < w < 1$이면 $(a, a + wL)$은 $a < a + wL < a + L$이므로 대각선 위의 점도 구석점도 아니고, $x = \gamma(a + wL) - \gamma(a)$에 대하여 $S_a(a, a + wL) = \lVert x \rVert^{-1}x$이다. 평면 (1)과 (2)에 의해
$$
\operatorname{Im} c(w) = \frac{\gamma_2(a + wL) - \gamma_2(a)}{\lVert x \rVert} \ge 0
$$
이다($a$가 가장 낮은 점이다). 곧 모든 $w$에서 $0 \le \operatorname{Im} c(w)$이다. $\varepsilon = 1$이면 $c$는 $1$에서 $-1$로 가므로 반바퀴 (5)와 (3)의 (i)에 의해 차는 $1/2$이고, $\varepsilon = -1$이면 $-1$에서 $1$로 가므로 (3)의 (ii)에 의해 차는 $-1/2$이다. 두 경우 모두
$$
\tilde G(0, 1) - \tilde G(0, 0) = \varepsilon / 2
$$
이다.

**7단계: 위 변.** $d(u) = G_a(u, 1) = \varpi(S_a(a + uL, a + L))$로 두자. 들어올림 (2)의 (i)을 $t = 1$에 쓰면 $d$는 연속 경로이고 $u$에서의 값이 $\tilde G(u, 1)$인 함수는 그 들어올림이다. $d(0) = G_a(0, 1) = -\varepsilon$이고 $d(1) = G_a(1, 1) = \varepsilon$이다. $0 < u < 1$이면 $(a + uL, a + L)$은 $a + uL < a + L$이고 $a + uL \ne a$이므로 대각선 위의 점도 구석점도 아니며, 할선 (1)의 (ii)에 의해 $\gamma(a + L) = \gamma(a)$이므로 $x = \gamma(a) - \gamma(a + uL)$에 대하여 $S_a(a + uL, a + L) = \lVert x \rVert^{-1}x$이다. 따라서
$$
\operatorname{Im} d(u) = \frac{\gamma_2(a) - \gamma_2(a + uL)}{\lVert x \rVert} \le 0
$$
이고, 끝점에서도 허수부는 $0$이다. $\varepsilon = 1$이면 $d$는 $-1$에서 $1$로 가므로 반바퀴 (5)와 (4)의 (ii)에 의해 차는 $1/2$이고, $\varepsilon = -1$이면 $1$에서 $-1$로 가므로 (4)의 (i)에 의해 차는 $-1/2$이다. 두 경우 모두
$$
\tilde G(1, 1) - \tilde G(0, 1) = \varepsilon / 2
$$
이다.

**8단계: 두 길의 비교.** $\tilde G(1, 1) - \tilde G(0, 0)$을 4단계와 5단계로 쓰면 $0 + m$이고, 6단계와 7단계로 쓰면 $\varepsilon/2 + \varepsilon/2 = \varepsilon$이다. 따라서 $m = \varepsilon$이다. 1단계 끝에서 말한 대로 (1)과 (2)가 성립한다.

**(3).** $f : \mathbb{R}^2 \to \mathbb{R}^2$를 $f(x) = -x$로 두면 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (5)의 (ii)에 의해 $f$는 직교행렬 부분이 $-I_2$인 강체 운동이고 $\det(-I_2) = (-1)^2 = 1$이다. $\eta = f \circ \gamma$, 곧 $\eta(t) = -\gamma(t)$로 두자. 회전 지수의 (6)의 (iii)에 의해 $\eta$는 연속미분가능한 $L$-주기 정칙 곡선이고 주기 $L$에 대한 회전 지수는 $1 \cdot m = m$이다. $\eta(s) = \eta(t)$인 것은 정확히 $\gamma(s) = \gamma(t)$일 때이므로 $\eta$도 단순 $L$-주기 곡선이다. 강체 운동의 (6)의 (ii)에 의해 $\mathbf{t}_\eta = -\mathbf{t}_\gamma$이고, $\eta_2 = -\gamma_2$이다. (2)를 $\eta$에 쓰면 모든 $t$에서 $\eta_2(b) \le \eta_2(t)$, 곧 $\gamma_2(t) \le \gamma_2(b)$인 $b$가 있다. 또 $\gamma_2(t) \le \gamma_2(b)$인 $b$는 $\eta_2(b) \le \eta_2(t)$를 만족하므로 (2)에 의해 $\mathbf{t}_\eta(b) = (m, 0)$이고, $\mathbf{t}_\gamma(b) = (-m, 0)$이다.

마지막 문장은 (1), (2)에 의해 $m$이 $1$, $-1$ 가운데 하나이고 가장 낮은 점의 $\mathbf{t}_\gamma$가 $(m, 0)$이라는 것을 다시 쓴 것이다.
:::

## 예시와 반례

:::example[타원의 회전 지수를 가장 낮은 점 하나로 읽는다]
$p$, $q$가 양수이고 $\gamma(t) = (p\cos t, q\sin t)$라 하자. [[examples-of-rotation-index|회전 지수의 예]]의 (4)에 의해 $\gamma$는 연속미분가능한 $2\pi$-주기 정칙 곡선이다. $\gamma$는 단순 $2\pi$-주기 곡선이다. $0 \le s < t < 2\pi$이고 $\gamma(s) = \gamma(t)$이면 성분을 $p$, $q$로 나누어 $\cos s = \cos t$, $\sin s = \sin t$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $t - s \in 2\pi\mathbb{Z}$인데 $0 < t - s < 2\pi$이므로 그럴 수 없다.

[[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $q\sin t \ge -q$이고, 주기성의 (1)에 의해 $\exp(3\pi i/2) = -i$이므로 $\cos(3\pi/2) = 0$, $\sin(3\pi/2) = -1$이다. 곧 $t = 3\pi/2$가 가장 낮은 점이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\gamma'(t) = (-p\sin t, q\cos t)$이므로 $\gamma'(3\pi/2) = (p, 0)$이고 $\mathbf{t}_\gamma(3\pi/2) = (1, 0)$이다. (2)에 의해 회전 지수는 $1$이다. 각 함수를 구하지 않고 한 점에서 읽은 값이 회전 지수의 예의 (4)와 같다. 가장 높은 점 $t = \pi/2$에서는 $\gamma'(\pi/2) = (-p, 0)$이고 $\mathbf{t}_\gamma(\pi/2) = (-1, 0)$이다. (3)이 말하는 대로이다.
:::

:::counterexample[원을 두 번 도는 주기]
$\gamma = \tilde{c}_{p,1}$([[circle-curve|원 곡선]])은 [[periodic-curve|주기 곡선]]의 (1)의 (ii)에 의해 $4\pi$-주기 곡선이기도 하다. [[examples-of-rotation-index|회전 지수의 예]]의 (3)에 의해 주기 $2\pi$에 대한 회전 지수는 $1$이므로, [[rotation-index|회전 지수]]의 (5)에 의해 주기 $4\pi$에 대한 회전 지수는 $2$이다. (1)의 결론이 거짓이고, 실제로 주기 곡선의 (6)의 (iii)에 의해 $\gamma$는 단순 $4\pi$-주기 곡선이 아니다. 가장 낮은 점 $t = 3\pi/2$에서 $\mathbf{t}_\gamma(3\pi/2) = (-\sin(3\pi/2), \cos(3\pi/2)) = (1, 0)$인데 $(2, 0)$은 단위벡터도 아니다. 증명이 깨지는 곳은 할선의 분모이다. $a = 3\pi/2$, $L = 4\pi$이면 $(a, a + 2\pi)$는 대각선 위의 점도 구석점도 아닌데 $\gamma(a + 2\pi) = \gamma(a)$이다. 단순성은 회전 지수를 재는 바로 그 주기에 대한 것이어야 한다.
:::

## 역사와 맥락

곡선의 접선이 정확히 한 바퀴 돈다는 이 정리를 독일어로 Umlaufsatz(돌기 정리)라 부른다. Petrunin 과 Zamora Barrera 의 *What is differential geometry: curves and surfaces* 는 이 정리를 전부호곡률이 $\pm 2\pi$라는 꼴로 진술하고 다각형의 내각의 합과 닮은 미분기하의 사실로 소개한다. 그 책은 내접 다각형으로 증명하고, 더 개념적인 증명은 호프(H. Hopf)가 했다며 그의 1935년 논문을 인용한다. 이 항목의 증명은 그 책의 증명과 다르다. 한 주기 안의 두 시각을 잇는 현의 방향을 [[secant-map-of-periodic-curve|할선 사상]]으로 적고, 그것을 들어 올려 두 길로 잰다.

## 확인 질문

:::check[증명의 4단계에서 아래 변이 차에 아무것도 보태지 않는 까닭은?]
$\Phi_a(u, 0) = (a, a)$이므로 아래 변 전체가 삼각형의 한 점으로 눌린다. 그래서 $G_a$는 아래 변에서 상수이고, 상수 경로의 들어올림은 상수이다.
:::

:::check[$t$에서의 값이 $\tilde{c}_{p,1}(-t)$인 곡선에 (2)를 쓰면 회전 지수는?]
이 곡선은 $(p_1 + \cos t,\ p_2 - \sin t)$이고 둘째 성분은 $\sin t = 1$인 $t = \pi/2$에서 가장 작다. 속도는 $(-\sin t, -\cos t)$이므로 $t = \pi/2$에서 $(-1, 0)$이고, 단위 접벡터도 $(-1, 0)$이다. (2)에 의해 회전 지수는 $-1$이다. 이 곡선이 단순 $2\pi$-주기 곡선이라는 것은 [[periodic-curve|주기 곡선]]의 (5)의 (iv)와 (6)의 (i)에서 나온다(단순성은 $\gamma(s) = \gamma(t)$인지만 보므로 $t$를 $-t$로 바꾸어도 지켜진다). [[examples-of-rotation-index|회전 지수의 예]]의 (3)의 값과 같다.
:::
