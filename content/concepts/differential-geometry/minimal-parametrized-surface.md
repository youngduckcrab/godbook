---
title: 극소 곡면
title_en: Minimal Surface
aliases: [극소 곡면, 평균 곡률이 0 인 곡면, 현수면, minimal surface, catenoid]
kind: definition
field: differential-geometry
msc: ["53A10"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면의 평균 곡률이 모든 점에서 0 이면 극소 곡면이라 한다. 이것은 점마다 두 주곡률의 합이 0 이라는 것, 곧 EN − 2FM + GL = 0 이라는 것과 같다. 극소 곡면의 가우스 곡률은 −k₂² ≤ 0 이고, 0 인 것은 평면점에서뿐이다. 매개변수 바꾸기, 제한, 강체 운동, 수배와 평행이동으로 극소 곡면은 극소 곡면으로 간다. 평면, 나선면, 현수면은 극소 곡면이고, 구면, 원기둥, 안장은 아니다. 모든 점이 배꼽점인 극소 곡면은 모든 점이 평면점이다. 이름의 \"극소\"는 함수의 극소와 다른 뜻이다."
requires: [real-number-arithmetic, order-properties-of-reals, hyperbolic-cosine-and-sine, regular-curve, signed-curvature, regular-parametrized-surface, examples-of-parametrized-surfaces, surface-of-revolution, first-fundamental-form, second-fundamental-form, shape-operator, examples-of-shape-operator, principal-curvatures, gauss-and-mean-curvature, curvatures-under-change-of-parameters-and-rigid-motion, gauss-curvature-and-local-shape, examples-of-first-fundamental-form, umbilic-points, curvatures-of-surface-of-revolution]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Definition (Gaussian curvature, mean curvature, minimal surface, flat), p.49; Example 6, p.49–50; 2.2 Exercises, 연습문제 3(c), (d), p.53, 연습문제 20, p.55–56; 2.3 Exercises, 연습문제 6, p.64"
    checked: original
    note: "출처의 Definition(p.49)은 'We say M is a minimal surface if H = 0 and flat if K = 0.' 이라고 정의한다. 이 항목의 정의가 이것이고, 출처의 곡면 M 대신 매개 곡면에 이름을 붙인다. 연습문제 3(p.53)은 (c) 나선면 x(u, v) = (u cos v, u sin v, bv) 와 (d) 현수면 x(u, v) = a(cosh u cos v, cosh u sin v, u) 의 H 와 K 를 구하라 한다. (4)의 (ii), (iii)이 그 계산이다. 연습문제 20(p.55–56)은 극소 곡면인 회전면을 경선을 그래프 y = h(u), z = u 로 써서 분석하게 하고, (b)에서 H = 0 인 것이 h(u)h″(u) = 1 + h′(u)² 일 때임을, (c)에서 그 해가 h(u) = (1/c)cosh(cu + b) 임을 얻게 한다. 이 항목은 그 분류를 진술하지 않는다. (4)의 (iii)의 현수면은 c = 1, b = 0 인 경우를 z축 둘레로 돌린 것이다. 2.3 절의 연습문제 6(p.64)은 ℝ³ 안에 콤팩트한 극소 곡면이 없음을 보이라 한다. 반례 '원점에서 평균 곡률이 0 인 안장은 극소 곡면이 아니다'의 안장은 2.2절 Example 6(p.49–50)의 안장 x(u, v) = (u, v, uv) 와 같은 대상이고, 출처가 계산한 두 주곡률의 합은 uv = 0 일 때만 0 이다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, C More curvatures, p.94, surfaces-curvature.tex:172; 11 Curves in a surface, 11.8 Exercise 와 11.9 Exercise, p.101, surfaces-curvature.tex:630–642"
    checked: original
    note: "출처는 'A surface with vanishing mean curvature is called minimal.' 이라고 적는다(p.94). 출처의 평균 곡률은 두 주곡률의 합이지만, 0 이라는 조건은 합이든 평균이든 같다. 11.8 Exercise 는 (cosh z)² = x² + y² 로 음함수 꼴로 정한 현수면이, 11.9 Exercise 는 s(u, v) = (u·sin v, u·cos v, v) 로 정한 나선면이 극소 곡면임을 보이라 한다. 이 항목의 (4)의 (iii)의 현수면의 상의 점 y 는 y₁² + y₂² = (cosh y₃)² 를 만족하고, (4)의 (ii)의 나선면은 출처의 것과 첫 두 성분의 cos, sin 이 바뀐 꼴이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 [[second-fundamental-form|제2 기본 형식]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]], 주곡률 $k_{\mathbf{x},1}(p) \le k_{\mathbf{x},2}(p)$, 배꼽점, 평면점은 [[principal-curvatures|주곡률과 주방향]], 가우스 곡률 $K_{\mathbf{x}}$와 평균 곡률 $H_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 것이다. 매개변수 바꾸기와 $\mathbf{x}|_V$, $f \circ \mathbf{x}$, $a\mathbf{x} + b$는 [[curvatures-under-change-of-parameters-and-rigid-motion|매개변수 바꾸기·강체 운동과 곡률]]의 것이고, $\cosh$, $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이다.

**극소 곡면.** $2$번 연속미분가능한 정칙 매개 곡면 $\mathbf{x} : U \to \mathbb{R}^3$이 모든 $p \in U$에서 $H_{\mathbf{x}}(p) = 0$을 만족할 때 $\mathbf{x}$를 **극소 곡면**(minimal surface)이라 한다. 이 이름의 "극소"는 함수가 한 점에서 극소라는 것과 관계가 없다. 이 이름은 넓이와 관련해 붙은 것이지만, 이 항목은 극소 곡면이 넓이에 관해 어떤 성질을 갖는다는 것을 진술하지 않는다.

아래 (1), (2), (5)에서 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이다.

1. (한 점의 같은 조건) $p \in U$에서 $E$, $F$, $G$, $L$, $M$, $N$을 $p$에서의 값이라 하면 다음 넷은 서로 같다.
   - (가) $H_{\mathbf{x}}(p) = 0$이다.
   - (나) $\operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p) = 0$이다.
   - (다) $k_{\mathbf{x},1}(p) = -k_{\mathbf{x},2}(p)$이다.
   - (라) $EN - 2FM + GL = 0$이다.

   따라서 $\mathbf{x}$가 극소 곡면인 것은 정확히 모든 점에서 (나), (다), (라) 가운데 하나(따라서 모두)가 성립할 때이다.
2. (가우스 곡률은 0 이하) $\mathbf{x}$가 극소 곡면이면 모든 $p \in U$에서 $k_{\mathbf{x},1}(p) \le 0 \le k_{\mathbf{x},2}(p)$이고
   $$
   K_{\mathbf{x}}(p) = -k_{\mathbf{x},2}(p)^2 \le 0
   $$
   이다. $K_{\mathbf{x}}(p) = 0$인 것은 정확히 $p$가 평면점일 때이다.
3. (옮겨도 극소 곡면) $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이라 하자.
   - (i) $V$, $\varphi$가 매개변수 바꾸기·강체 운동과 곡률의 (1)의 것이면, $\mathbf{x}$가 극소 곡면일 때 $\mathbf{x} \circ \varphi$도 극소 곡면이다.
   - (ii) $\mathbf{x}$가 극소 곡면이면 열린집합 $V \subseteq U$로의 제한 $\mathbf{x}|_V$도 극소 곡면이다.
   - (iii) $f$가 $\mathbb{R}^3$의 강체 운동이면 $f \circ \mathbf{x}$가 극소 곡면인 것은 정확히 $\mathbf{x}$가 극소 곡면일 때이다.
   - (iv) $a$가 $0$이 아닌 실수이고 $b \in \mathbb{R}^3$이면 $a\mathbf{x} + b$가 극소 곡면인 것은 정확히 $\mathbf{x}$가 극소 곡면일 때이다.
4. (예)
   - (i) [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2)의 평면은 극소 곡면이다.
   - (ii) 매개 곡면의 예의 (7)의 나선면 $\mathbf{x}(p) = (p_1\cos p_2,\ p_1\sin p_2,\ bp_2)$($b \ne 0$)는 극소 곡면이다.
   - (iii) [[examples-of-first-fundamental-form|제1 기본 형식의 예]]의 (2)의 현수면 $\mathbf{k}(p) = (\cosh p_1 \cos p_2,$ $\cosh p_1 \sin p_2,$ $p_1)$은 $I = \mathbb{R}$ 위의 $\alpha(t) = (\cosh t,\ t)$의 회전면이고 극소 곡면이다. 모든 $p \in \mathbb{R}^2$에서
     $$
     \begin{aligned}
     k_{\mathbf{k},1}(p) &= -\frac{1}{\cosh^2 p_1}, \\
     k_{\mathbf{k},2}(p) &= \frac{1}{\cosh^2 p_1}, \\
     K_{\mathbf{k}}(p) &= -\frac{1}{\cosh^4 p_1}
     \end{aligned}
     $$
     이고, 어느 점도 평면점이 아니다. 상의 모든 점 $y$는 $y_1^2 + y_2^2 = (\cosh y_3)^2$을 만족한다.
5. (극소 곡면이 아닌 것) 반지름 $r$인 위반구와 구면 좌표의 띠, 원기둥은 어느 점에서도 평균 곡률이 $0$이 아니다. 안장 $\mathbf{x}(p) = (p_1,\ p_2,\ p_1p_2)$는 $p_1 p_2 = 0$인 점에서만 평균 곡률이 $0$이고, 극소 곡면이 아니다.
6. (배꼽점과 함께) $\mathbf{x}$가 극소 곡면이고 $p$가 배꼽점이면 $p$는 평면점이다. 따라서 $U$가 공집합이 아닌 연결 열린집합이고 극소 곡면 $\mathbf{x}$의 모든 점이 배꼽점이면, [[umbilic-points|모든 점이 배꼽점인 곡면]]의 (3)에 의해 $\mathbf{x}$의 상은 한 아핀 접평면에 포함된다.
:::

:::english
A twice continuously differentiable regular parametrized surface $\mathbf{x}$ is a minimal surface if its mean curvature vanishes at every point. The word "minimal" here has nothing to do with local minima of functions.

1. At a point, $H = 0$ iff $\operatorname{tr}\operatorname{Shape} = 0$ iff $k_1 = -k_2$ iff $EN - 2FM + GL = 0$.
2. On a minimal surface $k_1 \le 0 \le k_2$ and $K = -k_2^2 \le 0$, with $K = 0$ exactly at planar points.
3. Changes of parameters, restrictions, rigid motions, and maps $a\mathbf{x} + b$ ($a \ne 0$) preserve minimality.
4. The plane, the helicoid and the catenoid $\mathbf{k}(p) = (\cosh p_1\cos p_2,$ $\cosh p_1\sin p_2,$ $p_1)$ are minimal; the catenoid has principal curvatures $\mp 1/\cosh^2 p_1$ and $K = -1/\cosh^4 p_1$.
5. Spheres, cylinders and the saddle $(p_1, p_2, p_1p_2)$ are not minimal.
6. An umbilic point of a minimal surface is planar; a minimal surface on a connected domain all of whose points are umbilic lies in a plane.
:::

## 직관

평균 곡률이 $0$이라는 것은 두 주곡률이 크기는 같고 부호가 반대라는 뜻입니다. 한 주방향으로 위로 휘는 만큼 수직인 주방향으로 아래로 휘므로, 극소 곡면은 어느 점에서나 안장처럼 생겼거나(가우스 곡률이 음수) 그 점에서 휘지 않습니다(평면점). 그래서 가우스 곡률은 $0$ 이하입니다((2)).

비누막이 철사 틀에 걸려 만드는 곡면이 그 예로 알려져 있습니다. 이 이름은 그런 곡면이 넓이를 작게 하는 곡면이라는 데서 왔지만, 이 사이트에서 "극소 곡면"은 평균 곡률이 $0$이라는 조건의 이름일 뿐이고 넓이에 관한 사실은 증명하지 않았습니다. 같은 강의의 [[gauss-curvature-and-local-shape|가우스 곡률의 부호와 접평면 근처의 모양]]이 쓰는 "엄격한 극소"는 함수의 값에 관한 말이어서 이 이름과 다릅니다.

## 증명

:::idea
(1)은 평균 곡률의 정의와 가우스 곡률과 평균 곡률의 (1), (2)이다. (2)는 $k_1 = -k_2$와 $k_1 \le k_2$에서 나온다. (3)은 평균 곡률이 매개변수 바꾸기와 강체 운동에서 부호만 바뀐다는 것이다. 현수면은 회전면의 곡률로 계산한다.
:::

:::proof
**(1)** 평균 곡률의 정의 $H = \tfrac{1}{2}\operatorname{tr} \operatorname{Shape}$에 의해 (가)와 (나)가 같다. [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (1)에 의해 $H = \tfrac{1}{2}(k_1 + k_2)$이므로 (가)와 (다)가 같고, 같은 항목의 (2)에 의해 $H = (EN - 2FM + GL)/(2(EG - F^2))$이고 분모가 양수이므로 (가)와 (라)가 같다.

**(2)** (1)에 의해 $k_1 = -k_2$이다. $k_2 < 0$이라 하면 [[order-properties-of-reals|실수의 순서의 성질]]의 (3)의 (ii)에 의해 $0 < -k_2 = k_1$이어서 같은 항목의 (1)의 (v)에 의해 $k_2 < k_1$이 되고, 이것은 $k_1 \le k_2$와 함께 성립하지 않는다(같은 항목의 (1)의 (i)). 따라서 같은 항목의 (1)의 (iii)에 의해 $0 \le k_2$이고, (3)의 (iii)에 의해 $k_1 = -k_2 \le -0 = 0$이다. 가우스 곡률과 평균 곡률의 (1)에 의해 $K = k_1 k_2 = -k_2^2$이고, 실수의 순서의 성질의 (5)의 (iii)에 의해 $0 \le k_2^2$이므로 (3)의 (iii)에 의해 $K \le 0$이다. $k_2 \ne 0$이면 (5)의 (i)에 의해 $0 < k_2^2$이어서 $K < 0$이므로, $K = 0$이면 $k_2 = 0$이고 $k_1 = -k_2 = 0$이어서 $p$는 평면점이다. 거꾸로 평면점이면 $k_2 = 0$이어서 $K = 0$이다.

**(3)** [[curvatures-under-change-of-parameters-and-rigid-motion|매개변수 바꾸기·강체 운동과 곡률]]의 (1)의 (iii)에 의해 $H_{\mathbf{x} \circ \varphi}(q) = \varepsilon H_{\mathbf{x}}(\varphi(q)) = 0$이므로 (i)이 나온다. (ii)는 같은 항목의 (3)이다. (iii) 같은 항목의 (4)의 (iii)에 의해 $H_{f \circ \mathbf{x}}(p) = \delta H_{\mathbf{x}}(p)$이고 $\delta \ne 0$이므로 한쪽이 $0$인 것은 정확히 다른 쪽이 $0$일 때이다. (iv) 같은 항목의 (5)의 (iii)에 의해 $H_{a\mathbf{x} + b}(p) = a^{-1}H_{\mathbf{x}}(p)$이고 $a^{-1} \ne 0$이므로 같은 이유로 나온다.

**(4)** (i) 가우스 곡률과 평균 곡률의 (6)의 (i)에 의해 평면의 평균 곡률은 모든 점에서 $0$이다.

(ii) 같은 항목의 (6)의 (v)에 의해 나선면의 평균 곡률은 모든 점에서 $0$이다.

(iii) $\alpha(t) = (\cosh t,\ t)$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (4)에 의해 모든 $k$에서 $k$번 연속미분가능하고 $\alpha'(t) = (\sinh t,\ 1) \ne 0_{\mathbb{R}^2}$, $\alpha''(t) = (\cosh t,\ 0)$이며, 같은 항목의 (3)의 (i)에 의해 $\alpha_1(t) = \cosh t \ge 1 > 0$이다. 따라서 $\alpha$는 정칙 곡선이고 [[surface-of-revolution|회전면]]의 정의에 넣으면 $\mathbf{x}_\alpha = \mathbf{k}$이다. 같은 항목의 (2)에 의해 $\lVert \alpha'(t) \rVert^2 = \sinh^2 t + 1 = \cosh^2 t$이고 $\cosh t > 0$이므로 $\lVert \alpha'(t) \rVert = \cosh t$이다. 부호 곡률의 정의에 의해
$$
\begin{aligned}
k_\alpha(t) &= \frac{\sinh t \cdot 0 - 1 \cdot \cosh t}{\cosh^3 t} \\
&= -\frac{1}{\cosh^2 t}
\end{aligned}
$$
이고, [[curvatures-of-surface-of-revolution|회전면의 곡률]]의 정의에 의해 $\lambda_\alpha(t) = 1/(\cosh t \cdot \cosh t) = 1/\cosh^2 t$이다. $k_\alpha < 0 < \lambda_\alpha$이므로 회전면의 곡률의 (2)의 (i)과 (3)에 의해 주곡률의 식이 나오고, $H_{\mathbf{k}}(p) = \tfrac{1}{2}(k_\alpha + \lambda_\alpha) = 0$, $K_{\mathbf{k}}(p) = k_\alpha\lambda_\alpha = -1/\cosh^4 p_1$이다. $K_{\mathbf{k}}(p) \ne 0$이므로 (2)에 의해 평면점이 아니다. 마지막으로 $y = \mathbf{k}(p)$이면 $y_1^2 + y_2^2 = \cosh^2 p_1(\cos^2 p_2 + \sin^2 p_2) = \cosh^2 p_1$이고 $y_3 = p_1$이다.

**(5)** 가우스 곡률과 평균 곡률의 (6)의 (ii)에 의해 위반구와 구면 좌표의 띠의 평균 곡률은 모양 연산자의 예의 (1)의 $\sigma$에 대하여 $-\sigma r^{-1} \ne 0$이고, (6)의 (iii)에 의해 원기둥의 평균 곡률은 $(2r)^{-1} \ne 0$이다. (6)의 (iv)에 의해 안장의 평균 곡률은 $-p_1p_2w^{-3}$이고 $w > 0$이므로, 이것이 $0$인 것은 정확히 $p_1 p_2 = 0$일 때이다. 예를 들어 $p = (1, 1)$에서 $0$이 아니므로 안장은 극소 곡면이 아니다.

**(6)** $p$가 배꼽점이면 $k_1 = k_2$이고, (1)에 의해 $k_1 = -k_2$이므로 $2k_2 = 0$, $k_2 = 0 = k_1$이다. 곧 $p$는 평면점이다. 모든 점이 배꼽점이면 모든 점이 평면점이므로 마지막 문장은 모든 점이 배꼽점인 곡면의 (3)의 둘째 문장이다.
:::

## 예시와 반례

:::example[현수면을 늘린 것도 극소 곡면이다]
$a > 0$이고 $\mathbf{y} = a\mathbf{k}$, 곧 $\mathbf{y}(p) = a(\cosh p_1 \cos p_2,\ \cosh p_1 \sin p_2,\ p_1)$이라 하면 (3)의 (iv)에 의해 $\mathbf{y}$도 극소 곡면입니다. [[curvatures-under-change-of-parameters-and-rigid-motion|매개변수 바꾸기·강체 운동과 곡률]]의 (5)의 (i)과 (iii)에 의해 주곡률은 $\mp a^{-1}\cosh^{-2} p_1$, 가우스 곡률은 $-a^{-2}\cosh^{-4} p_1$입니다. 허리, 곧 $p_1 = 0$인 위선에서 가장 많이 휘고, 거기서 주곡률은 $\mp a^{-1}$입니다. $p_1$이 커질수록 $\cosh p_1$이 커져 곡률은 $0$에 다가가므로 현수면은 위아래로 갈수록 평평해집니다.
:::

:::counterexample[원점에서 평균 곡률이 0 인 안장은 극소 곡면이 아니다]
안장 $\mathbf{x}(p) = (p_1,\ p_2,\ p_1p_2)$의 원점에서 주곡률은 $-1$과 $1$이어서 $H = 0$입니다. 그러나 $p = (1, 1)$에서는 $w = \sqrt{3}$이고 $H = -3^{-3/2} \ne 0$입니다([[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (iv)). 극소 곡면은 한 점이 아니라 모든 점에서 평균 곡률이 $0$이어야 하고, 안장은 두 좌표축 위의 점에서만 그렇습니다.
:::

## 확인 질문

:::check[극소 곡면의 한 점에서 가우스 곡률이 양수일 수 있는가?]
없습니다. (2)에 의해 극소 곡면의 가우스 곡률은 모든 점에서 $-k_2^2 \le 0$입니다. [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (4)의 (i)로 보아도, $K > 0$이면 $H \ne 0$이어서 그 점에서 평균 곡률이 $0$일 수 없습니다. 예를 들어 구면의 어느 조각도 극소 곡면이 아닙니다.
:::

:::check[나선면과 현수면의 한 점에서 가우스 곡률을 비교하면?]
나선면에서는 $K = -b^2(b^2 + p_1^2)^{-2}$이고, 현수면에서는 $K = -\cosh^{-4} p_1$입니다. $b = 1$이고 $p_1 = 0$이면 둘 다 $-1$입니다. 두 곡면 모두 극소 곡면이므로 (2)에 의해 주곡률은 $\pm\sqrt{-K}$, 곧 둘 다 $\pm 1$입니다.
:::
