---
title: 등주 부등식의 예
title_en: Examples of the Isoperimetric Inequality
aliases: [타원의 둘레의 아래 어림, 여러 바퀴 도는 원의 넓이와 길이, examples of the isoperimetric inequality]
kind: proposition
field: differential-geometry
msc: ["53A04", "52A40"]
level: undergrad
summary: "원 곡선을 속력이 일정하지 않게 다시 매긴 곡선도 등주 부등식의 등호를 만든다. 원을 m 바퀴 도는 곡선은 부호 있는 넓이가 mπr², 한 주기의 길이가 2πmr 이어서 등호는 m = 1 일 때뿐이고, 거꾸로 도는 원은 넓이가 −πr² 이다. 반지름이 a, b 인 타원 (a cos t, b sin t) 의 부호 있는 넓이는 πab 이고, 등주 부등식에서 둘레가 2π√(ab) 이상이며 등호는 정확히 a = b 일 때라는 것이 나온다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, matrix, matrix-vector-product, determinant, square-root-exists, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, derivatives-of-cosine-and-sine, circle-curve, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, periodic-curve, signed-area-of-periodic-curve, isoperimetric-inequality]
proof: full
sources:
  - ref: samarakkody-isoperimetric-formalization
    loc: "1.2 The Isoperimetric Inequality, Theorem 1.1 아래 문단 (p.4)"
    checked: original
    note: "출처는 Theorem 1.1 바로 아래에서 반지름 r 인 원은 L = 2πr, A = πr² 이므로 L²/(4π) = πr² = A 가 되어 등호를 이룬다고 확인한다. (1)과 (2)의 m = 1 인 경우가 이 계산을 부호 있는 넓이와 한 주기의 길이로 한 것이다."
status: reviewed
added: 2026-12-16
updated: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(등호 경우 증명 통독). det = 0 경우에 거짓이던 직관 문장과 틀린 직관 한 문장을 고침"
---

:::statement
$\mathbb{R}^2$와 그 원소 $(x_1, x_2)$는 [[real-function-space|실숫값 함수의 공간]]의 것이고, $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. $1$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이고, 정칙 곡선은 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이며, $L$-주기 곡선과 한 주기의 길이는 [[periodic-curve|주기 곡선]]의 것이다. 부호 있는 넓이 $A_{2\pi}$는 [[signed-area-of-periodic-curve|주기 곡선의 부호 있는 넓이]]의 것이고, 원 곡선의 연장 $\tilde{c}_{p,r}$는 [[circle-curve|원 곡선]]의 것이며, 제곱근은 [[square-root-exists]]의 것이다.

다음이 성립한다. 아래에서 $p \in \mathbb{R}^2$이고 $r$, $a$, $b$는 양수이며, 곡선은 모두 $2\pi$-주기 곡선으로 본다.

1. (속력이 일정하지 않은 원) $g(t) = t + \frac{1}{2}\sin t$로 정한 $g : \mathbb{R} \to \mathbb{R}$와, $t$에서의 값이 $\tilde{c}_{p,r}(g(t))$인 곡선 $\gamma$를 생각한다. $\gamma$는 $1$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고, 모든 $t$에서 $\lVert \gamma'(t) \rVert = r\bigl(1 + \frac{1}{2}\cos t\bigr)$이다. 특히 $\lVert \gamma'(0) \rVert = \frac{3}{2}r$이고 $\lVert \gamma'(\pi) \rVert = \frac{1}{2}r$이다. 한 주기의 길이는 $2\pi r$이고 $A_{2\pi}(\gamma) = \pi r^2$이어서 [[isoperimetric-inequality|등주 부등식]]의 (1)은 등호이다.
2. (여러 바퀴 도는 원과 거꾸로 도는 원)
   - (i) $m$이 자연수이면, $t$에서의 값이 $\tilde{c}_{p,r}(mt)$인 곡선은 $1$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고, 그 상은 중심이 $p$이고 반지름이 $r$인 원이며, 한 주기의 길이는 $2\pi mr$, 부호 있는 넓이는 $A_{2\pi} = m\pi r^2$이다. 따라서 $4\pi A_{2\pi} = 4\pi^2 mr^2 \le 4\pi^2 m^2 r^2$이고, 등호인 것은 정확히 $m = 1$일 때이다.
   - (ii) $t$에서의 값이 $\tilde{c}_{p,r}(-t)$인 곡선은 $1$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고, 한 주기의 길이는 $2\pi r$, 부호 있는 넓이는 $-\pi r^2$이다. 따라서 등주 부등식의 (1)은 등호가 아니고 그 (4)의 $4\pi|A_{2\pi}| \le \ell^2$은 등호이다.
3. (타원) $e_{a,b}(t) = (a\cos t, b\sin t)$로 정한 곡선 $e_{a,b} : \mathbb{R} \to \mathbb{R}^2$는 $1$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고 $A_{2\pi}(e_{a,b}) = \pi ab$이다. $e_{a,b}$의 한 주기의 길이를 $\ell_{a,b}$라 하면
   $$
   2\pi\sqrt{ab} \le \ell_{a,b}
   $$
   이고, 등호인 것은 정확히 $a = b$일 때이다. $a = b$이면 $e_{a,a} = \tilde{c}_{o,a}$이다. 여기서 $o = (0, 0)$이다.

글자 $g$, $e_{a,b}$, $\ell_{a,b}$, $o$는 이 항목 안에서만 쓰는 이름이다.
:::

:::english
$\mathbb{R}^2$ carries the standard inner product and norm. Once continuously differentiable curves, regular curves, $L$-periodic curves and the length of one period are as in the entries cited; $A_{2\pi}$ is the signed area, $\tilde{c}_{p,r}$ is the extension of the circle curve, and square roots are as in "Square Roots Exist".

The following hold, where $p \in \mathbb{R}^2$, $r$, $a$, $b$ are positive, and all curves are regarded as $2\pi$-periodic.

1. (A circle with nonconstant speed) Let $g(t) = t + \frac{1}{2}\sin t$ and $\gamma(t) = \tilde{c}_{p,r}(g(t))$. Then $\gamma$ is a once continuously differentiable $2\pi$-periodic regular curve with $\lVert \gamma'(t) \rVert = r(1 + \frac{1}{2}\cos t)$; in particular $\lVert \gamma'(0) \rVert = \frac{3}{2}r$ and $\lVert \gamma'(\pi) \rVert = \frac{1}{2}r$. The length of one period is $2\pi r$ and $A_{2\pi}(\gamma) = \pi r^2$, so equality holds in (1) of the isoperimetric inequality.
2. (Circles traversed several times or backwards) (i) For natural $m$, the curve $\tilde{c}_{p,r}(mt)$ is a once continuously differentiable $2\pi$-periodic regular curve whose image is the circle with center $p$ and radius $r$; the length of one period is $2\pi mr$ and $A_{2\pi} = m\pi r^2$. Hence $4\pi A_{2\pi} = 4\pi^2 mr^2 \le 4\pi^2 m^2 r^2$, with equality exactly when $m = 1$. (ii) The curve $\tilde{c}_{p,r}(-t)$ is a once continuously differentiable $2\pi$-periodic regular curve with one-period length $2\pi r$ and signed area $-\pi r^2$; equality fails in (1) of the isoperimetric inequality and holds in its (4), $4\pi|A_{2\pi}| \le \ell^2$.
3. (Ellipses) The curve $e_{a,b}(t) = (a\cos t, b\sin t)$ is a once continuously differentiable $2\pi$-periodic regular curve with $A_{2\pi}(e_{a,b}) = \pi ab$. If $\ell_{a,b}$ is its length of one period, then $2\pi\sqrt{ab} \le \ell_{a,b}$, with equality exactly when $a = b$. If $a = b$ then $e_{a,a} = \tilde{c}_{o,a}$, where $o = (0, 0)$.

The letters $g$, $e_{a,b}$, $\ell_{a,b}$, $o$ are used only in this entry.
:::

## 직관

[[isoperimetric-inequality|등주 부등식]]의 등호는 "상이 원이다"가 아니라 "원 곡선을 방향을 지키며 주기를 맞춰 다시 매긴 곡선이다"라는 조건입니다. (1)은 그 조건이 속력에 대해서는 아무것도 묻지 않는다는 것을, (2)는 상이 같은 원이어도 몇 바퀴를 어느 방향으로 도는지에 따라 등호가 깨진다는 것을 보여 줍니다.

(3)의 타원의 둘레는 적분 $\int_0^{2\pi}\sqrt{a^2(\sin t)^2 + b^2(\cos t)^2}\,dt$로 주어지고, 이 항목은 그 값을 구하지 않습니다. 그래도 부호 있는 넓이는 원의 넓이에 행렬식 $ab$를 곱한 것이어서 바로 계산되므로, 등주 부등식이 둘레의 아래 어림을 줍니다.

## 증명

:::idea
(1)은 등주 부등식의 (2)의 (다)를 $g$로 확인하는 일이다. (2)는 부호 있는 넓이의 (5)와 주기 곡선의 길이 공식이다. (3)의 넓이는 원 곡선을 대각행렬로 옮긴 것으로 부호 있는 넓이의 (3)에서 나오고, 등호이면 타원 위의 모든 점이 한 점에서 같은 거리에 있어야 하므로 네 꼭짓점 $(\pm a, 0)$, $(0, \pm b)$에서 $a = b$가 나온다.
:::

:::proof
$o = (0, 0)$으로 둔다. [[periodic-curve|주기 곡선]]의 (7)에 의해 모든 $p$와 $r$에서 $\tilde{c}_{p,r}$는 $1$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고 한 주기의 길이는 $2\pi r$이다. [[circle-curve|원 곡선]]의 (1)의 (i)에 의해 $\tilde{c}_{p,r}'(t) = (-r\sin t, r\cos t)$이고 $\lVert \tilde{c}_{p,r}'(t) \rVert = r$이다.

**(1).** [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)와 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $g$는 $1$번 연속미분가능하고 $g'(t) = 1 + \frac{1}{2}\cos t$이다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $-1 \le \cos t$이므로 $\frac{1}{2} \le g'(t)$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (4)에 의해 $\sin(t + 2\pi) = \sin t$이므로 $g(t + 2\pi) = g(t) + 2\pi$이다. 주기 곡선의 (5)의 (i)과 (ii)에 의해 $\gamma = \tilde{c}_{p,r} \circ g$는 $1$번 연속미분가능한 $2\pi$-주기 정칙 곡선이다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (3)에 의해 $\gamma'(t) = g'(t)\,\tilde{c}_{p,r}'(g(t))$이고 $0 < g'(t)$이므로 $\lVert \gamma'(t) \rVert = g'(t)\,r$이다. 삼각함수의 주기성의 (1)에 의해 $\cos\pi = -1$이고 코사인과 사인의 (2)에 의해 $\cos 0 = 1$이므로 두 특수값이 나온다. 주기 곡선의 (5)의 (iii)에 의해 한 주기의 길이는 $\tilde{c}_{p,r}$의 것인 $2\pi r$이고, [[signed-area-of-periodic-curve|부호 있는 넓이]]의 (4)의 (i)과 (5)에 의해 $A_{2\pi}(\gamma) = A_{2\pi}(\tilde{c}_{p,r}) = \pi r^2$이다. $4\pi \cdot \pi r^2 = (2\pi r)^2$이다.

**(2).** (i) $h(t) = mt$로 두면 $h$는 $1$번 연속미분가능하고 $h'(t) = m > 0$이다. 주기 곡선의 (1)의 (ii)에 의해 $\tilde{c}_{p,r}$는 $2\pi m$-주기 곡선이고 $h(t + 2\pi) = h(t) + 2\pi m$이므로, 주기 곡선의 (5)의 (i)과 (ii)에 의해 $\tilde{c}_{p,r} \circ h$는 $1$번 연속미분가능한 $2\pi$-주기 정칙 곡선이다. 같은 항목의 (5)의 (iii)에 의해 그 한 주기의 길이는 $2\pi m$-주기 곡선 $\tilde{c}_{p,r}$의 한 주기의 길이 $\ell(\tilde{c}_{p,r}|_{[0, 2\pi m]})$이고, 이것은 같은 항목의 (3)의 (iii)에 의해 $m \cdot 2\pi r$이다. 부호 있는 넓이의 (5)에 의해 $A_{2\pi} = m\pi r^2$이다. 상은 $\{\tilde{c}_{p,r}(mt) : t \in \mathbb{R}\}$인데, 모든 실수 $u$에서 $\tilde{c}_{p,r}(u) = \tilde{c}_{p,r}(m \cdot (u/m))$이므로 $\tilde{c}_{p,r}$의 상과 같고, 원 곡선의 (1)의 (i)과 (iii)에 의해 그것은 중심이 $p$이고 반지름이 $r$인 원이다. 끝으로 $m \ge 1$이므로 $m \le m^2$이고, $m = m^2$인 것은 정확히 $m = 1$일 때이다.

(ii) 주기 곡선의 (5)의 (iv)에 의해 이 곡선은 $1$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고 한 주기의 길이는 $2\pi r$이며, 부호 있는 넓이의 (5)에 의해 넓이는 $-\pi r^2$이다. $4\pi \cdot (-\pi r^2) < 0 < 4\pi^2 r^2$이고 $4\pi \cdot |-\pi r^2| = (2\pi r)^2$이다.

**(3).** $M$을 첫째 행이 $(a, 0)$, 둘째 행이 $(0, b)$인 $2 \times 2$ 행렬이라 하자. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 모든 $t$에서 $M\tilde{c}_{o,1}(t) = M(\cos t, \sin t) = (a\cos t, b\sin t) = e_{a,b}(t)$이다. 부호 있는 넓이의 (3)에 의해 $e_{a,b}$는 $1$번 연속미분가능한 $2\pi$-주기 곡선이고, [[determinant|행렬식]]의 (4)에 의해 $\det M = ab$이므로 같은 항목의 (5)와 함께 $A_{2\pi}(e_{a,b}) = ab \cdot \pi \cdot 1^2 = \pi ab$이다. k번 연속미분가능한 곡선의 (2)의 (iv)에 의해 $e_{a,b}'(t) = M\tilde{c}_{o,1}'(t) = (-a\sin t, b\cos t)$이다. 이것이 $(0, 0)$이면 $a$, $b$가 양수이므로 $\sin t = \cos t = 0$이 되어 코사인과 사인의 (4)와 어긋난다. 따라서 $e_{a,b}$는 정칙 곡선이다.

등주 부등식의 (1)에 의해 $4\pi^2 ab \le \ell_{a,b}^2$이고, 등호인 것은 정확히 이 부등식이 등호일 때이다. 주기 곡선의 (4)의 (i)에 의해 $0 < \ell_{a,b}$이므로 [[square-root-exists]]의 (2)에 의해 $\ell_{a,b} = \sqrt{\ell_{a,b}^2}$이고 $2\pi\sqrt{ab} = \sqrt{4\pi^2}\sqrt{ab} = \sqrt{4\pi^2 ab}$이다. 같은 번호의 첫 문장과 제곱근의 유일성((1))에 의해 $2\pi\sqrt{ab} \le \ell_{a,b}$이고, 두 수가 같은 것은 정확히 $4\pi^2 ab = \ell_{a,b}^2$일 때이다.

등호라 하자. 등주 부등식의 (2)에 의해 (다)가 성립하므로 $q \in \mathbb{R}^2$, 양수 $r'$, 실함수 $g_1$이 있어 모든 $t$에서 $e_{a,b}(t) = \tilde{c}_{q,r'}(g_1(t))$이다. 원 곡선의 (1)의 (i)에 의해 모든 $t$에서 $\lVert e_{a,b}(t) - q \rVert = r'$이다. 삼각함수의 주기성의 (1)과 코사인과 사인의 (2)에 의해 $e_{a,b}(0) = (a, 0)$, $e_{a,b}(\pi) = (-a, 0)$, $e_{a,b}(\pi/2) = (0, b)$, $e_{a,b}(3\pi/2) = (0, -b)$이다. $q = (q_1, q_2)$로 쓰면 처음 두 점에서 $(a - q_1)^2 + q_2^2 = r'^2 = (a + q_1)^2 + q_2^2$이므로 $4aq_1 = 0$, 곧 $q_1 = 0$이다. 같은 방법으로 뒤의 두 점에서 $q_2 = 0$이다. 그러면 $a^2 = r'^2 = b^2$이고 $a$, $b$가 양수이므로 $a = b$이다.

거꾸로 $a = b$이면 원 곡선의 정의에 의해 $e_{a,a}(t) = (a\cos t, a\sin t) = \tilde{c}_{o,a}(t)$이다. 한 주기의 길이는 $2\pi a$이고 넓이는 $\pi a^2$이므로 $2\pi\sqrt{a \cdot a} = 2\pi a = \ell_{a,a}$이다.
:::

## 예시와 반례

:::example[가로 반지름 2, 세로 반지름 1 인 타원]
$a = 2$, $b = 1$이면 (3)에 의해 $A_{2\pi}(e_{2,1}) = 2\pi$이고 둘레는 $\ell_{2,1} \ge 2\pi\sqrt{2} \approx 8.886$입니다. 둘레를 수치적분으로 구하면 $\ell_{2,1} = \int_0^{2\pi}\sqrt{4(\sin t)^2 + (\cos t)^2}\,dt \approx 9.688$이므로, 어림은 성립하지만 등호와는 거리가 있습니다. $a \ne b$이므로 (3)이 말하는 대로 등호가 아닙니다.
:::

## 확인 질문

:::check[(1)의 곡선을 호의 길이로 다시 매기면 어떤 곡선이 되는가?]
(1)의 곡선은 한 주기의 길이가 $2\pi r$이므로 [[isoperimetric-inequality|등주 부등식]]의 $\ell/(2\pi)$는 이 $r$와 같고, 등호이므로 그 (2)의 (나)가 성립합니다. 곧 주기 곡선의 (4)의 $h$에 대하여 $p' \in \mathbb{R}^2$와 실수 $\varphi$가 있어 모든 $s$에서 $\gamma(h(s)) = \tilde{c}_{p',r}(s/r + \varphi)$이고, 이것은 속력이 늘 $1$인 원 곡선입니다.
:::

:::check[$m = 3$이면 (2)의 (i)의 곡선에서 $\ell^2 - 4\pi A_{2\pi}$는 얼마인가?]
$\ell = 6\pi r$, $A_{2\pi} = 3\pi r^2$이므로 $\ell^2 - 4\pi A_{2\pi} = 36\pi^2 r^2 - 12\pi^2 r^2 = 24\pi^2 r^2$입니다.
:::
