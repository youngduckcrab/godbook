---
title: 회전면
title_en: Surfaces of Revolution
aliases: [회전면, 생성 곡선, 경선, 위선, surface of revolution, profile curve, meridian, parallel]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "열린구간 I 위의 정칙 곡선 α = (α₁, α₂) 가 늘 α₁ > 0 이면, α 를 z축 둘레로 돌린 사상 𝐱_α(p) = (α₁(p₁) cos p₂, α₁(p₁) sin p₂, α₂(p₁)) 은 정칙 매개 곡면이다. 두 편도함수는 늘 직교하고 길이가 ‖α′‖ 와 α₁ 이며, 외적의 노름은 α₁‖α′‖ 이다. 경선은 α 를 돌린 것이고 위선은 원이며, z축 둘레의 회전이 p₂ 를 옮긴다는 것, 상이 어떤 집합인지, 구면 좌표·원기둥·원뿔·회전 원환면이 회전면이라는 것을 진술한다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, interval, matrix, matrix-vector-product, orthogonal-matrix, determinant, partial-derivative, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, cosine-and-sine, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, square-root-exists, complex-number, modulus-of-complex-number, polar-form, cross-product, regular-parametrized-surface, examples-of-parametrized-surfaces]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, Example 2, p.37–38; 각주 2, p.37"
    checked: original
    note: "출처 Example 2 는 yz-평면의 정칙 곡선 α(u) = (0, f(u), g(u)), f(u) > 0 을 z축 둘레로 돌려 x(u, v) = (f(u) cos v, f(u) sin v, g(u)), u ∈ I, 0 ≤ v < 2π 로 매개화하고, x_u × x_v = f(u)(−g′(u) cos v, −g′(u) sin v, f′(u)) 이므로 정칙이라고 한다(p.38). u-곡선을 profile curves 또는 meridians 라 부르고 α 를 z축 둘레로 각 v 만큼 돌린 것이라 하며, v-곡선은 parallels 라 부르는 원이라 한다. 이 항목의 정의와 (1)의 외적, (2)의 경선·위선은 이것과 같다. 출처는 v 를 [0, 2π) 로 제한하고 각주 2(p.37)에서 정칙 곡선을 단사로 가정하지만, 이 항목은 p₂ 를 ℝ 전체에 두고 단사를 요구하지 않는다((3)). 출처의 f, g 를 이 항목은 생성 곡선의 성분 α₁, α₂ 로 쓴다."
  - ref: petrunin-curves-and-surfaces
    loc: "8 Definitions, F Local parametrizations, p.80, surfaces-def.tex:215–223; 8.9 Exercise, p.80, surfaces-def.tex:225–228"
    checked: original
    note: "출처는 평면 곡선 γ(t) = (x(t), y(t)) 를 x축 둘레로 돌린 회전면을 사상 (t, s) ↦ (x(t), y(t)·cos s, y(t)·sin s) 의 상으로 적고, 매개변수 t, s 를 latitude, longitude, t 나 s 를 고정해 얻는 곡선을 parallels, meridians, γ 를 generatrix 라 부르며, parallels 는 회전축에 수직인 평면 안의 원이라고 적는다(p.80). 이 항목은 z축 둘레로 돌리고, 출처의 첫 성분 x(t) 가 이 항목의 α₂ 의 자리에, y(t) 가 α₁ 의 자리에 온다. 출처는 이 자리에서 y 의 부호를 정하지 않는다. 8.9 Exercise(p.80)는 x축과 만나지 않는 단순 닫힌 매끄러운 평면 곡선을 x축 둘레로 돌린 회전면이 매끄러운 곡면임을 보이라고 한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면과 $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이다. 곡선, 그 성분 함수 $\alpha_1$, $\alpha_2$, 도함수 $\alpha'$과 $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선은 [[regular-curve|정칙 곡선]]의 것이다. 외적 $\times$는 [[cross-product|외적]], $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]], 직교행렬은 [[orthogonal-matrix|직교행렬]]의 것이다. 구간은 [[interval]]의 것이고, $\mathbb{R}$에는 보통 거리를 준다.

**회전면.** $k$가 자연수이고, $I$가 구간이면서 $\mathbb{R}$의 열린집합이며, $\alpha : I \to \mathbb{R}^2$가 $k$번 연속미분가능한 정칙 곡선이고 모든 $t \in I$에서 $\alpha_1(t) > 0$이라 하자. $U_I = \{p \in \mathbb{R}^2 : p_1 \in I\}$로 두고, $\mathbf{x}_\alpha : U_I \to \mathbb{R}^3$을
$$
\begin{aligned}
&\mathbf{x}_\alpha(p) = \bigl(\alpha_1(p_1) \cos p_2, \\
&\qquad \alpha_1(p_1) \sin p_2,\ \alpha_2(p_1)\bigr)
\end{aligned}
$$
로 정한다. $\mathbf{x}_\alpha$를 $\alpha$를 $z$축 둘레로 돌린 **회전면**(surface of revolution)이라 하고, $\alpha$를 그 **생성 곡선**(profile curve)이라 한다. 실수 $v$마다 $t \in I$에서의 값이 $\mathbf{x}_\alpha((t, v))$인 곡선 $I \to \mathbb{R}^3$을 **경선**(meridian), $t_0 \in I$마다 $v \in \mathbb{R}$에서의 값이 $\mathbf{x}_\alpha((t_0, v))$인 곡선 $\mathbb{R} \to \mathbb{R}^3$을 **위선**(parallel)이라 한다. 실수 $\theta$마다
$$
Z_\theta = \begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
를 **$z$축 둘레의 회전행렬**이라 한다.

다음이 성립한다. 아래에서 $\alpha$는 위의 곡선이고 $p \in U_I$이다. 오른쪽의 $\alpha_1$, $\alpha_2$, $\alpha_1'$, $\alpha_2'$, $\alpha'$은 모두 $p_1$에서의 값이다.

1. (정칙과 편도함수) $U_I$는 $\mathbb{R}^2$의 열린집합이고, $\mathbf{x}_\alpha$는 $k$번 연속미분가능한 정칙 매개 곡면이다.
   $$
   \begin{aligned}
   &\partial_1 \mathbf{x}_\alpha(p) \\
   &\quad = (\alpha_1' \cos p_2,\ \alpha_1' \sin p_2, \\
   &\qquad \alpha_2'), \\
   &\partial_2 \mathbf{x}_\alpha(p) \\
   &\quad = (-\alpha_1 \sin p_2,\ \alpha_1 \cos p_2,\ 0), \\
   &\partial_1 \mathbf{x}_\alpha(p) \times \partial_2 \mathbf{x}_\alpha(p) \\
   &\quad = \alpha_1\,(-\alpha_2' \cos p_2, \\
   &\qquad -\alpha_2' \sin p_2,\ \alpha_1')
   \end{aligned}
   $$
   이고, $\langle \partial_1 \mathbf{x}_\alpha(p), \partial_2 \mathbf{x}_\alpha(p) \rangle = 0$, $\lVert \partial_1 \mathbf{x}_\alpha(p) \rVert = \lVert \alpha' \rVert$, $\lVert \partial_2 \mathbf{x}_\alpha(p) \rVert = \alpha_1$, $\lVert \partial_1 \mathbf{x}_\alpha(p) \times \partial_2 \mathbf{x}_\alpha(p) \rVert = \alpha_1 \lVert \alpha' \rVert$이다.
2. (경선과 위선)
   - (i) $Z_\theta$는 직교행렬이고 $\det Z_\theta = 1$이다.
   - (ii) $v$가 실수이면 모든 $t \in I$에서 $\mathbf{x}_\alpha((t, v)) = Z_v\,(\alpha_1(t),\ 0,\ \alpha_2(t))$이다. 곧 경선은 생성 곡선을 $xz$-평면에 놓은 곡선, 곧 $t$에서의 값이 $(\alpha_1(t), 0, \alpha_2(t))$인 곡선을 $Z_v$로 돌린 것이다.
   - (iii) $t_0 \in I$이면 위선의 모든 값 $y$는 $y_3 = \alpha_2(t_0)$이고 $y_1^2 + y_2^2 = \alpha_1(t_0)^2$이다. 곧 위선은 높이 $\alpha_2(t_0)$의 수평 평면 안에서 $z$축 위의 점 $(0, 0, \alpha_2(t_0))$을 중심으로 하는 반지름 $\alpha_1(t_0)$인 원 위를 돈다.
3. (회전과 주기) 실수 $\theta$에 대하여 $Z_\theta\,\mathbf{x}_\alpha(p) = \mathbf{x}_\alpha((p_1, p_2 + \theta))$이다. 특히 $\mathbf{x}_\alpha((p_1, p_2 + 2\pi)) = \mathbf{x}_\alpha(p)$이므로 $\mathbf{x}_\alpha$는 단사가 아니다.
4. (상) $\mathbf{x}_\alpha$의 상은
   $$
   \begin{aligned}
   &\Bigl\{y \in \mathbb{R}^3 : \\
   &\qquad \bigl(\sqrt{y_1^2 + y_2^2},\ y_3\bigr) \in \alpha(I)\Bigr\}
   \end{aligned}
   $$
   이다. 여기서 $\alpha(I)$는 $\alpha$의 상이다.
5. (예) [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 사상들은 다음 생성 곡선의 회전면이다($r$, $R$은 그 항목의 수이다).
   - (i) (4)의 구면 좌표를 띠 $\{p : |p_1| < \pi/2\}$로 제한한 것은 $I = (-\pi/2, \pi/2)$ 위의 $\alpha(t) = (r\cos t,\ r\sin t)$의 회전면이다.
   - (ii) (5)의 원기둥은 $I = \mathbb{R}$ 위의 $\alpha(t) = (r, t)$의 회전면이다.
   - (iii) (6)의 원뿔을 $\{p : p_1 > 0\}$로 제한한 것은 $I = (0, \infty)$ 위의 $\alpha(t) = (t, t)$의 회전면이다.
   - (iv) (8)의 회전 원환면은 $I = \mathbb{R}$ 위의 $\alpha(t) = (R + r\cos t,\ r\sin t)$의 회전면이다.

   이 네 곡선은 모두 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 첫 성분이 양수이다.
:::

:::english
Let $I$ be an open interval and $\alpha = (\alpha_1, \alpha_2) : I \to \mathbb{R}^2$ a $k$ times continuously differentiable regular curve with $\alpha_1 > 0$. The **surface of revolution** of $\alpha$ about the $z$-axis is $\mathbf{x}_\alpha(p) = (\alpha_1(p_1)\cos p_2, \alpha_1(p_1)\sin p_2, \alpha_2(p_1))$ on $U_I = \{p : p_1 \in I\}$; $\alpha$ is its profile curve, the curves $p_2 = $ const are meridians and $p_1 = $ const are parallels. $Z_\theta$ denotes the rotation matrix about the $z$-axis.

1. $\mathbf{x}_\alpha$ is a $k$ times continuously differentiable regular parametrized surface; its partial derivatives are orthogonal, of lengths $\lVert \alpha' \rVert$ and $\alpha_1$, and their cross product is $\alpha_1(-\alpha_2'\cos p_2, -\alpha_2'\sin p_2, \alpha_1')$ of length $\alpha_1 \lVert \alpha' \rVert$.
2. $Z_\theta$ is orthogonal with determinant $1$; meridians are rotated copies of $(\alpha_1, 0, \alpha_2)$; parallels lie on horizontal circles of radius $\alpha_1(t_0)$ centred on the $z$-axis.
3. $Z_\theta\,\mathbf{x}_\alpha(p) = \mathbf{x}_\alpha((p_1, p_2 + \theta))$; in particular $\mathbf{x}_\alpha$ is $2\pi$-periodic in $p_2$ and not injective.
4. The image is $\{y : (\sqrt{y_1^2 + y_2^2}, y_3) \in \alpha(I)\}$.
5. Spherical coordinates on $|p_1| < \pi/2$, the cylinder, the cone on $p_1 > 0$ and the torus of revolution are surfaces of revolution.
:::

## 직관

평면 위의 곡선 하나를 $z$축 옆에 세워 두고 축을 따라 한 바퀴 돌리면 곡면이 생깁니다. 곡선 위의 점 하나는 원(위선)을 그리고, 곡선 전체는 여러 각도로 돌려 놓은 복사본(경선)이 됩니다. 매개변수 $p_1$은 곡선 위의 자리, $p_2$는 돌린 각입니다.

$p_1$ 방향의 속도는 곡선을 따라 움직이는 속도이므로 길이가 $\lVert \alpha' \rVert$이고, $p_2$ 방향의 속도는 반지름 $\alpha_1$인 원을 도는 속도이므로 길이가 $\alpha_1$입니다. 경선과 위선은 늘 직각으로 만납니다. 그래서 외적의 노름은 두 길이의 곱 $\alpha_1 \lVert \alpha' \rVert$이고, $\alpha_1 > 0$과 $\alpha' \ne 0$이 함께 정칙을 줍니다. $\alpha_1 = 0$인 점, 곧 곡선이 축에 닿는 점에서는 위선이 한 점으로 줄어들어 정칙이 깨집니다(구면 좌표의 극점, 원뿔의 꼭짓점).

## 증명

:::idea
(1)은 성분마다 미분하고 외적을 정의대로 계산한 것이다. 직교는 $\cos^2 + \sin^2 = 1$에서 나온다. (2)와 (3)은 행렬의 곱과 삼각함수의 덧셈정리, (4)는 복소수의 극형식으로 각 $p_2$를 찾는 것이다.
:::

:::proof
이 증명에서 $c = \cos p_2$, $s = \sin p_2$로 쓰고, "규칙"은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 번호이다.

**(1).** $U_I$가 열린집합임을 보인다. $p \in U_I$이면 $p_1 \in I$이고 $I$가 $\mathbb{R}$의 열린집합이므로 $(p_1 - \varepsilon, p_1 + \varepsilon) \subseteq I$인 양수 $\varepsilon$이 있다([[open-set-in-metric-space]]의 정의와 [[open-ball]]의 (5)). $x \in B(p, \varepsilon)$이면 $|x_1 - p_1| \le \lVert x - p \rVert < \varepsilon$이므로 $x_1 \in I$, 곧 $x \in U_I$이다.

$\alpha$가 $k$번 연속미분가능한 곡선이므로 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 정의에 의해 $\alpha_1$, $\alpha_2$는 $I$ 위의 $k$번 연속미분가능한 실함수이다([[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 뜻). $p$에서의 값이 $p_1$인 좌표 함수는 $U_I$ 위에서 값이 $I$에 들므로, 규칙의 (6)에 의해 $p$에서의 값이 $\alpha_i(p_1)$인 함수는 $k$번 연속미분가능하고 $\partial_1$은 $\alpha_i'(p_1)$, $\partial_2$는 $0$이다. [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 증명 첫 문단과 같이 $\cos p_2$, $\sin p_2$는 모든 차수로 연속미분가능하고 $\partial_2(\cos p_2) = -s$, $\partial_2(\sin p_2) = c$, $\partial_1$은 $0$이다. 규칙의 (2)와 [[partial-derivative|편도함수와 방향 미분계수]]의 (5)에 의해 $\mathbf{x}_\alpha$는 $k$번 연속미분가능하고 편도함수는 위의 식이다. 외적의 정의에 의해 세 성분은
$$
\begin{aligned}
&\alpha_1' s \cdot 0 - \alpha_2' \cdot \alpha_1 c = -\alpha_1 \alpha_2' c, \\
&\alpha_2' \cdot (-\alpha_1 s) - \alpha_1' c \cdot 0 = -\alpha_1 \alpha_2' s, \\
&\alpha_1' c \cdot \alpha_1 c - \alpha_1' s \cdot (-\alpha_1 s) \\
&\quad = \alpha_1 \alpha_1'(c^2 + s^2) = \alpha_1 \alpha_1'
\end{aligned}
$$
이다. 마지막 등호는 [[cosine-and-sine|코사인과 사인]]의 (4)이다. 같은 (4)로
$$
\begin{aligned}
&\langle \partial_1 \mathbf{x}_\alpha(p), \partial_2 \mathbf{x}_\alpha(p) \rangle \\
&\quad = -\alpha_1'\alpha_1 cs + \alpha_1'\alpha_1 sc + 0 = 0, \\
&\lVert \partial_1 \mathbf{x}_\alpha(p) \rVert^2 \\
&\quad = \alpha_1'^2(c^2 + s^2) + \alpha_2'^2 = \lVert \alpha' \rVert^2, \\
&\lVert \partial_2 \mathbf{x}_\alpha(p) \rVert^2 = \alpha_1^2(s^2 + c^2) = \alpha_1^2
\end{aligned}
$$
이다. $\alpha_1 > 0$이므로 $\lVert \partial_2 \mathbf{x}_\alpha(p) \rVert = \alpha_1$이다. 외적의 노름의 제곱은 $\alpha_1^2(\alpha_2'^2(c^2 + s^2) + \alpha_1'^2) = \alpha_1^2 \lVert \alpha' \rVert^2$이므로 노름은 $\alpha_1 \lVert \alpha' \rVert$이다. [[regular-curve|정칙 곡선]]의 정의에 의해 $\alpha'(p_1) \ne 0_{\mathbb{R}^2}$이므로 이 수는 양수이고, 외적은 $0_{\mathbb{R}^3}$이 아니다.

**(2).** (i) $Z_\theta$의 세 열은 $(\cos\theta, \sin\theta, 0)$, $(-\sin\theta, \cos\theta, 0)$, $(0, 0, 1)$이고, 코사인과 사인의 (4)에 의해 이 셋은 서로 직교하는 단위벡터이므로 $Z_\theta^T Z_\theta = I_3$이다([[orthogonal-matrix|직교행렬]]의 (2)의 (라)). [[determinant|행렬식]]의 (4)의 $3 \times 3$ 식에 넣으면 $\det Z_\theta = \cos^2\theta + \sin^2\theta = 1$이다.

(ii) [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $Z_v(\alpha_1(t), 0, \alpha_2(t)) = (\alpha_1(t)\cos v,\ \alpha_1(t)\sin v,\ \alpha_2(t))$이다.

(iii) 위선의 값 $y = \mathbf{x}_\alpha((t_0, v))$는 $y_3 = \alpha_2(t_0)$이고 $y_1^2 + y_2^2 = \alpha_1(t_0)^2(\cos^2 v + \sin^2 v) = \alpha_1(t_0)^2$이다.

**(3).** 행렬과 벡터의 곱의 (1)과 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에 의해 $Z_\theta\,\mathbf{x}_\alpha(p)$의 첫 성분은 $\alpha_1(p_1)(\cos\theta \cos p_2 - \sin\theta \sin p_2) = \alpha_1(p_1)\cos(p_2 + \theta)$, 둘째 성분은 $\alpha_1(p_1)(\sin\theta \cos p_2 + \cos\theta \sin p_2) = \alpha_1(p_1)\sin(p_2 + \theta)$, 셋째 성분은 $\alpha_2(p_1)$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (4)에 의해 $\cos(p_2 + 2\pi) = \cos p_2$, $\sin(p_2 + 2\pi) = \sin p_2$이므로 $\mathbf{x}_\alpha((p_1, p_2 + 2\pi)) = \mathbf{x}_\alpha(p)$이고, $(p_1, p_2 + 2\pi) \ne p$이다.

**(4).** $y = \mathbf{x}_\alpha(p)$이면 (2)의 (iii)과 같은 계산으로 $y_1^2 + y_2^2 = \alpha_1(p_1)^2$이고 $\alpha_1(p_1) > 0$이므로 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $\sqrt{y_1^2 + y_2^2} = \alpha_1(p_1)$이며, $y_3 = \alpha_2(p_1)$이다. 따라서 $(\sqrt{y_1^2 + y_2^2}, y_3) = \alpha(p_1) \in \alpha(I)$이다.

거꾸로 $(\sqrt{y_1^2 + y_2^2}, y_3) = \alpha(t)$인 $t \in I$가 있다고 하자. $\rho = \sqrt{y_1^2 + y_2^2} = \alpha_1(t) > 0$이다. [[complex-number|복소수]] $z = (y_1, y_2)$는 $\operatorname{Re} z = y_1$, $\operatorname{Im} z = y_2$이고 [[modulus-of-complex-number|복소수의 절댓값]]의 정의에 의해 $|z| = \rho \ne 0$이므로 $z \ne 0$이다. [[polar-form|편각과 극형식]]의 (1)에 의해 $z$의 편각 $v$가 있고, 그 항목의 (4)에 의해 $y_1 = \rho\cos v$, $y_2 = \rho\sin v$이다. 그러면 $\mathbf{x}_\alpha((t, v)) = (\alpha_1(t)\cos v, \alpha_1(t)\sin v, \alpha_2(t)) = y$이다.

**(5).** (i)–(iv)의 곡선의 성분은 좌표 함수, 상수, $\cos$, $\sin$의 합과 곱이므로 실함수의 고계 도함수의 규칙의 (1)의 (iv), (2), (3)과 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하다. 도함수는 차례로 $(-r\sin t, r\cos t)$, $(0, 1)$, $(1, 1)$, $(-r\sin t, r\cos t)$이고, 코사인과 사인의 (4)에 의해 노름이 $r$, $1$, $\sqrt{2}$, $r$로 양수이다. 첫 성분은 차례로 $r\cos t > 0$([[definition-of-pi|원주율의 정의]]의 (2)의 (iii)), $r > 0$, $t > 0$, $R + r\cos t \ge R - r > 0$이다. 각 회전면의 정의역 $U_I$는 차례로 띠 $\{|p_1| < \pi/2\}$, $\mathbb{R}^2$, $\{p_1 > 0\}$, $\mathbb{R}^2$이고, 정의에 넣으면 매개 곡면의 예의 해당 식과 같다. $\blacksquare$
:::

## 예시와 반례

:::example[포물선을 돌린 곡면]
$I = (0, \infty)$ 위의 $\alpha(t) = (t,\ t^2)$는 첫 성분이 양수이고 $\alpha'(t) = (1,\ 2t) \ne 0_{\mathbb{R}^2}$인 정칙 곡선이며, 성분이 다항식이므로 모든 $k$에서 $k$번 연속미분가능하다. 그 회전면은 $\mathbf{x}_\alpha(p) = (p_1\cos p_2,\ p_1\sin p_2,\ p_1^2)$이고, (1)에 의해
$$
\begin{aligned}
&\partial_1 \mathbf{x}_\alpha(p) \\
&\quad \times \partial_2 \mathbf{x}_\alpha(p) \\
&\quad = p_1\,(-2p_1\cos p_2, \\
&\qquad -2p_1\sin p_2,\ 1)
\end{aligned}
$$
이며 그 노름은 $p_1\sqrt{1 + 4p_1^2}$이다. (4)에 의해 상은 $y_3 = y_1^2 + y_2^2$이고 $(y_1, y_2) \ne (0, 0)$인 점 전체이다.
:::

:::counterexample[축에 닿는 생성 곡선]
$I = \mathbb{R}$ 위의 $\alpha(t) = (t, t)$는 정칙 곡선이지만 $t \le 0$에서 첫 성분이 양수가 아니다. 그래도 같은 식 $(p_1\cos p_2, p_1\sin p_2, p_1)$은 정의되고, 이것이 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (6)의 원뿔이며 $p_1 = 0$에서 정칙이 아니다. (1)의 증명과 같은 계산으로 외적은 $p_1(-\cos p_2, -\sin p_2, 1)$이고 그 노름은 $\sqrt{2}\,|p_1|$이다. 첫 성분이 $0$인 점에서는 (1)과 같은 계산으로 외적이 늘 $0_{\mathbb{R}^3}$이 되고, 회전면의 정의의 $\alpha_1 > 0$은 그런 점을 막는다.
:::

## 확인 질문

:::check[회전면에서 경선과 위선은 어떤 각으로 만나는가?]
직각으로 만난다. 경선의 속도는 $\partial_1 \mathbf{x}_\alpha(p)$, 위선의 속도는 $\partial_2 \mathbf{x}_\alpha(p)$이고, (1)에 의해 둘의 내적은 $0$이며 둘 다 $0_{\mathbb{R}^3}$이 아니다.
:::

:::check[원기둥의 생성 곡선 $\alpha(t) = (r, t)$에서 (1)의 외적은 무엇인가?]
$\alpha_1 = r$, $\alpha_1' = 0$, $\alpha_2' = 1$이므로 외적은 $r(-\cos p_2, -\sin p_2, 0)$이고 노름은 $r$이다. [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5)와 같다.
:::
