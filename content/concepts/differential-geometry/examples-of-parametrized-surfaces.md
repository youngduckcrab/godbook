---
title: 매개 곡면의 예
title_en: Examples of Parametrized Surfaces
aliases: [그래프 매개화, 위반구, 구면 좌표, 원기둥, 원뿔, 나선면, 회전 원환면, graph parametrization, spherical coordinates, helicoid, torus of revolution]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "함수의 그래프, 평면, 위반구, 구면 좌표, 원기둥, 원뿔, 나선면, 회전 원환면을 매개 곡면으로 쓰고, 두 편도함수와 그 외적을 계산해 어디서 정칙인지, 단사인지, 상이 어떤 방정식을 만족하는지를 진술한다. 구면 좌표는 cos p₁ = 0 인 점에서, 원뿔은 p₁ = 0 인 점에서 정칙이 아니다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, linear-independence, matrix-vector-product, square-root-exists, partial-derivative, jacobian-matrix, total-derivative, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, rules-for-higher-derivatives-of-real-functions, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, cross-product, regular-parametrized-surface]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "8 Definitions, B Smooth surfaces, Examples, p.76–77, surfaces-def.tex:29–53; 11 Curves in a surface, B Euler's formula, 11.9 Exercise, p.101, surfaces-curvature.tex:638–642"
    checked: original
    note: "출처 B 절의 Examples(p.76–77)는 평면을 일차함수의 그래프로, 단위 구를 열린 단위 원판 위의 여섯 그래프 z = ±√(1 − x² − y²) 등으로 덮어 곡면임을 보인다. 이 항목의 (1)의 그래프 매개화, (2)의 평면, (3)의 위반구가 그 쓰임이다(출처는 반지름 1, 이 항목은 반지름 r). 출처 11.9 Exercise(p.101)의 나선면은 s(u, v) = (u sin v, u cos v, v) 이고, (7)은 첫 두 성분을 바꾸고 셋째 성분에 b 를 곱한 꼴이다."
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, Example 1 (a)–(d), p.35–37; Example 3 (1), (2), p.38; Exercises 2.1 의 3, p.41; 10, p.42; 2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, Exercises 2.3 의 1, 2, p.64"
    checked: original
    note: "출처 Example 1 은 (a) 그래프 x(u, v) = (u, v, f(u, v)) 의 외적 (−f_u, −f_v, 1)(p.35), (b) 나선면 (u cos v, u sin v, bv), u > 0 과 그 외적 (b sin v, −b cos v, u)(p.36), (c) 원환면 ((a + b cos u) cos v, (a + b cos u) sin v, b sin u), 0 < b < a 와 그 외적 −b(a + b cos u)(cos u cos v, cos u sin v, sin u)(p.36–37), (d) 단위 구의 구면 좌표 (sin u cos v, sin u sin v, cos u) 와 외적 sin u · x(p.37)를 계산한다. 이 항목의 (1), (7), (8)은 (a), (b), (c)와 같은 계산이고(나선면은 정의역을 ℝ² 전체로 둔다), (4)는 북극에서 잰 각 u 대신 적도에서 잰 각 p₁ 을 쓴 꼴이어서 외적이 −r cos p₁ 𝐱(p) 가 된다. 출처 Example 3(p.38)은 선직면 α(u) + vβ(u) 의 특수한 경우로 원기둥과, 꼭짓점에서 정칙이 아닌 원뿔을 든다. (5), (6)이 그 예이다. 출처 연습문제 2.1.3(p.41)은 구 a(sin u cos v, sin u sin v, cos u), 원환면, 나선면 (u cos v, u sin v, bv) 의 E, F, G 를 구하라고 한다. 출처 연습문제 2.3.1(p.64)의 원뿔 (u cos v, u sin v, u) 는 (6)과 같은 사상이고(크리스토펠 기호를 구하라고 한다), 연습문제 2.3.2(p.64)는 평면의 극좌표 (u cos v, u sin v, 0), 나선면 (u cos v, u sin v, v), 원뿔 (u cos v, u sin v, cu) 를 든다. 반례 '높이가 없는 나선면'의 사상은 그 극좌표와 같고, 출처 연습문제 2.1.10(p.42)의 'pacman' 영역도 같은 식 (u cos v, u sin v, 0) 을 0 ≤ u ≤ R, 0 ≤ v ≤ V 로 제한해 쓴다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 외적 $\times$는 [[cross-product|외적]]의 것이다. $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율의 정의]], 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]], 열린 공 $B(c, r)$는 [[open-ball]]의 것이다. 아래 각 번호의 $\mathbf{x}$는 그 번호에서 정한 사상을 가리키고, 다른 항목은 "(4)의 사상"처럼 번호로 인용한다. "모든 $k$에서"는 $1$ 이상인 모든 정수 $k$에서라는 뜻이다.

1. (그래프) $W$가 $\mathbb{R}^2$의 열린집합이고 $k$가 자연수이며 $h : W \to \mathbb{R}$가 $k$번 연속미분가능하다고 하자. $\mathbf{x}(p) = (p_1,\ p_2,\ h(p))$로 정한 $\mathbf{x} : W \to \mathbb{R}^3$은 $k$번 연속미분가능한 정칙 매개 곡면이고 단사이며,
   $$
   \begin{aligned}
   &\partial_1 \mathbf{x}(p) = (1,\ 0,\ \partial_1 h(p)), \\
   &\partial_2 \mathbf{x}(p) = (0,\ 1,\ \partial_2 h(p)), \\
   &\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \\
   &\quad = (-\partial_1 h(p),\ -\partial_2 h(p),\ 1)
   \end{aligned}
   $$
   이다. 따라서 $\lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert^2 = 1 + \partial_1 h(p)^2 + \partial_2 h(p)^2$이다. 이 $\mathbf{x}$를 $h$의 **그래프 매개화**라 한다.
2. (평면) $c$, $a$, $b \in \mathbb{R}^3$이고 길이 $2$인 열 $a, b$가 [[linear-independence|일차독립]]이라 하자. $\mathbf{x}(p) = c + p_1 a + p_2 b$로 정한 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$은 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이고 단사이며, $\partial_1 \mathbf{x}(p) = a$, $\partial_2 \mathbf{x}(p) = b$, $\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) = a \times b$이다.
3. (위반구) $r > 0$이고 $W = B(0_{\mathbb{R}^2}, r)$이며 $h(p) = \sqrt{r^2 - p_1^2 - p_2^2}$라 하자. $h$는 $W$ 위에서 양수이고 모든 $k$에서 $k$번 연속미분가능하며 $\partial_j h(p) = -p_j / h(p)$이다. (1)에 의해 그 그래프 매개화 $\mathbf{x}$는 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이고
   $$
   \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) = \frac{1}{h(p)}\,\mathbf{x}(p)
   $$
   이다. 또 $\lVert \mathbf{x}(p) \rVert = r$이고, $\mathbf{x}$의 상은 $\{y \in \mathbb{R}^3 : \lVert y \rVert = r,\ y_3 > 0\}$이다.
4. (구면 좌표) $r > 0$이고 $\mathbf{x}(p) = r(\cos p_1 \cos p_2,\ \cos p_1 \sin p_2,\ \sin p_1)$로 정한 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$은 모든 $k$에서 $k$번 연속미분가능하고 $\lVert \mathbf{x}(p) \rVert = r$이며
   $$
   \begin{aligned}
   &\partial_1 \mathbf{x}(p) = r\bigl(-\sin p_1 \cos p_2, \\
   &\qquad -\sin p_1 \sin p_2,\ \cos p_1\bigr), \\
   &\partial_2 \mathbf{x}(p) = r\bigl(-\cos p_1 \sin p_2, \\
   &\qquad \cos p_1 \cos p_2,\ 0\bigr), \\
   &\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \\
   &\quad = -r \cos p_1\, \mathbf{x}(p)
   \end{aligned}
   $$
   이다. 따라서 외적의 노름은 $r^2 |\cos p_1|$이고, 외적이 $0_{\mathbb{R}^3}$인 것은 정확히 $p_1 - \pi/2$가 $\pi$의 정수배일 때이다. 띠 $S = \{p \in \mathbb{R}^2 : |p_1| < \pi/2\}$는 열린집합이고 $\mathbf{x}|_S$는 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이다. $\mathbf{x}|_S$는 단사가 아니다: $\mathbf{x}((p_1, p_2 + 2\pi)) = \mathbf{x}(p)$이다.
5. (원기둥) $r > 0$이고 $\mathbf{x}(p) = (r \cos p_2,\ r \sin p_2,\ p_1)$로 정한 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$은 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이고, $\partial_1 \mathbf{x}(p) = (0, 0, 1)$, $\partial_2 \mathbf{x}(p) = (-r \sin p_2,\ r \cos p_2,\ 0)$, $\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) = (-r \cos p_2,\ -r \sin p_2,\ 0)$이며 그 노름은 $r$이다. 상의 모든 점 $y$는 $y_1^2 + y_2^2 = r^2$를 만족한다.
6. (원뿔) $\mathbf{x}(p) = (p_1 \cos p_2,\ p_1 \sin p_2,\ p_1)$로 정한 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$은 모든 $k$에서 $k$번 연속미분가능하고
   $$
   \begin{aligned}
   &\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \\
   &\quad = (-p_1 \cos p_2,\ -p_1 \sin p_2,\ p_1)
   \end{aligned}
   $$
   이며 그 노름의 제곱은 $2p_1^2$이다. 따라서 외적이 $0_{\mathbb{R}^3}$인 것은 정확히 $p_1 = 0$일 때이고, [[regular-parametrized-surface|정칙 매개 곡면]]의 (2)의 (ii)의 집합 $U_0$은 $\{p \in \mathbb{R}^2 : p_1 \ne 0\}$이다. $p_1 = 0$인 모든 점은 $0_{\mathbb{R}^3}$으로 간다. 상의 모든 점 $y$는 $y_3^2 = y_1^2 + y_2^2$를 만족한다.
7. (나선면) $b$가 $0$이 아닌 실수이고 $\mathbf{x}(p) = (p_1 \cos p_2,\ p_1 \sin p_2,\ b p_2)$로 정한 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$은 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이고 단사이며
   $$
   \begin{aligned}
   &\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \\
   &\quad = (b \sin p_2,\ -b \cos p_2,\ p_1)
   \end{aligned}
   $$
   이고 그 노름의 제곱은 $b^2 + p_1^2$이다. 이 $\mathbf{x}$를 **나선면**이라 한다.
8. (회전 원환면) $0 < r < R$이고
   $$
   \begin{aligned}
   &\mathbf{x}(p) = \bigl((R + r\cos p_1)\cos p_2, \\
   &\qquad (R + r\cos p_1)\sin p_2, \\
   &\qquad r\sin p_1\bigr)
   \end{aligned}
   $$
   로 정한 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$은 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이고
   $$
   \begin{aligned}
   &\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \\
   &\quad = -r\,(R + r\cos p_1) \\
   &\qquad \cdot \bigl(\cos p_1 \cos p_2, \\
   &\qquad\quad \cos p_1 \sin p_2, \\
   &\qquad\quad \sin p_1\bigr)
   \end{aligned}
   $$
   이며 그 노름은 $r(R + r\cos p_1) > 0$이다. $\mathbf{x}$는 단사가 아니다: $\mathbf{x}((p_1 + 2\pi, p_2)) = \mathbf{x}((p_1, p_2 + 2\pi)) = \mathbf{x}(p)$이다. 이 $\mathbf{x}$를 **회전 원환면**이라 한다. 위상수학 2 의 원환면 $\mathbb{T} \times \mathbb{T}$는 위상공간이고, 이 매개 곡면과는 다른 대상이다.
:::

:::english
Each item gives a map $\mathbf{x}$ into $\mathbb{R}^3$ with its partial derivatives and their cross product.

1. (Graph) For $k$ times continuously differentiable $h : W \to \mathbb{R}$ on open $W \subseteq \mathbb{R}^2$, $\mathbf{x}(p) = (p_1, p_2, h(p))$ is an injective $k$ times continuously differentiable regular parametrized surface with $\partial_1 \mathbf{x} \times \partial_2 \mathbf{x} = (-\partial_1 h, -\partial_2 h, 1)$.
2. (Plane) $\mathbf{x}(p) = c + p_1 a + p_2 b$ with $a, b$ independent; cross product $a \times b$.
3. (Upper hemisphere) The graph of $\sqrt{r^2 - p_1^2 - p_2^2}$ on the open disc of radius $r$; cross product $\mathbf{x}(p)/h(p)$; image is the open upper hemisphere.
4. (Spherical coordinates) $r(\cos p_1 \cos p_2, \cos p_1 \sin p_2, \sin p_1)$; cross product $-r\cos p_1\,\mathbf{x}(p)$; regular exactly where $\cos p_1 \ne 0$, in particular on the strip $|p_1| < \pi/2$, where it is not injective.
5. (Cylinder) $(r\cos p_2, r\sin p_2, p_1)$, regular everywhere.
6. (Cone) $(p_1\cos p_2, p_1\sin p_2, p_1)$, regular exactly where $p_1 \ne 0$.
7. (Helicoid) $(p_1\cos p_2, p_1\sin p_2, bp_2)$ with $b \ne 0$, regular and injective on $\mathbb{R}^2$.
8. (Torus of revolution) $((R + r\cos p_1)\cos p_2, (R + r\cos p_1)\sin p_2, r\sin p_1)$ with $0 < r < R$, regular everywhere, not injective.
:::

## 직관

정칙인지 알려면 두 편도함수를 구하고 외적을 계산하면 됩니다. 그래프는 외적의 셋째 성분이 늘 $1$이어서 언제나 정칙입니다. 구면 좌표는 지구의 위도 $p_1$과 경도 $p_2$이고, 극점($p_1 = \pm \pi/2$)에서는 경도를 바꿔도 점이 움직이지 않아 $\partial_2 \mathbf{x} = 0_{\mathbb{R}^3}$이 됩니다. 원뿔은 꼭짓점에서 같은 일이 일어납니다. 정칙은 매개화의 성질이어서, 구 위의 극점 자체에 문제가 있는 것이 아니라 그 점을 그리는 이 매개화에 문제가 있는 것입니다(위반구 그래프는 북극을 정칙으로 그립니다).

나선면은 직선 하나가 높이를 올리며 돌아가는 곡면이고, 높이 $bp_2$가 각을 기억하므로 단사입니다. 회전 원환면은 반지름 $r$인 원을 중심이 반지름 $R$인 원을 따라 돌린 곡면입니다.

## 증명

:::idea
모든 성분 함수가 좌표 함수와 상수, $\cos$, $\sin$, 제곱근의 합·곱·합성이므로 미분 횟수는 규칙으로 나온다. 편도함수는 성분마다 규칙의 (6)의 식과 곱의 미분으로 계산하고, 외적은 정의대로 계산한다.
:::

:::proof
이 증명에서 "규칙"은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]], "편도함수"는 [[partial-derivative|편도함수와 방향 미분계수]]의 번호이다. $p$에서의 값이 $p_1$, $p_2$인 좌표 함수는 규칙의 (1)에 의해 모든 차수로 연속미분가능하고, 편도함수의 (6)의 (ii)에 의해 $\partial_j$를 쓰면 $j$번째 좌표 함수는 $1$, 다른 좌표 함수는 $0$이 된다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), (2)에 의해 $\cos$, $\sin$은 무한 번 미분가능하고 $\cos' = -\sin$, $\sin' = \cos$이므로, [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (iv)와 규칙의 (6)에 의해 $p$에서의 값이 $\cos p_j$, $\sin p_j$인 함수는 모든 $k$에서 $k$번 연속미분가능하고 $\partial_j(\cos p_j) = -\sin p_j$, $\partial_j(\sin p_j) = \cos p_j$이며 다른 변수에 대한 편도함수는 $0$이다. 사상의 미분가능과 편도함수는 성분마다이고([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 정의, 편도함수의 사상판의 정의), 곱의 편도함수는 편도함수의 (5)이다. 정칙인지는 [[regular-parametrized-surface|정칙 매개 곡면]]의 정의로 판정한다.

**(1).** 성분 함수는 $p_1$, $p_2$, $h$이므로 $\mathbf{x}$는 $k$번 연속미분가능하다. 편도함수는 위의 식이고, 외적의 정의에 의해
$$
\begin{aligned}
&(1, 0, \partial_1 h) \times (0, 1, \partial_2 h) \\
&\quad = \bigl(0 \cdot \partial_2 h - \partial_1 h \cdot 1, \\
&\qquad \partial_1 h \cdot 0 - 1 \cdot \partial_2 h, \\
&\qquad 1 \cdot 1 - 0 \cdot 0\bigr)
\end{aligned}
$$
이다. 셋째 성분이 $1$이므로 외적은 $0_{\mathbb{R}^3}$이 아니다. $\mathbf{x}(p) = \mathbf{x}(q)$이면 첫째와 둘째 성분에서 $p_1 = q_1$, $p_2 = q_2$이므로 $\mathbf{x}$는 단사이다. 노름의 제곱은 성분의 제곱의 합이다.

**(2).** 성분 함수는 좌표 함수의 일차식이므로 규칙의 (1), (2)에 의해 모든 차수로 연속미분가능하고, $\partial_1 \mathbf{x}(p) = a$, $\partial_2 \mathbf{x}(p) = b$이다. [[cross-product|외적]]의 (5)에 의해 $a \times b \ne 0_{\mathbb{R}^3}$이다. $\mathbf{x}(p) = \mathbf{x}(q)$이면 $(p_1 - q_1)a + (p_2 - q_2)b = 0_{\mathbb{R}^3}$이므로 일차독립에 의해 $p = q$이다.

**(3).** $p \in W$이면 $p_1^2 + p_2^2 = \lVert p \rVert^2 < r^2$이므로 $u(p) = r^2 - p_1^2 - p_2^2 > 0$이다. $u$는 규칙의 (1), (2)에 의해 모든 차수로 연속미분가능하고 $\partial_j u(p) = -2p_j$이다. 실함수의 고계 도함수의 규칙의 (6)을 $(0, \infty)$ 위의 항등함수에 쓰면, $(0, \infty)$ 위의 제곱근 함수는 모든 $k$에서 $k$번 연속미분가능하고 $t$에서의 미분계수가 $(2\sqrt{t})^{-1}$이다. 규칙의 (6)에 의해 $h$는 모든 $k$에서 $k$번 연속미분가능하고 $\partial_j h(p) = (2h(p))^{-1}(-2p_j) = -p_j/h(p)$이며, [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $h(p) > 0$이다. (1)의 외적에 넣으면 $(p_1/h(p),\ p_2/h(p),\ 1)$이고 $h(p)/h(p) = 1$이므로 이것은 $h(p)^{-1}\mathbf{x}(p)$이다. $\lVert \mathbf{x}(p) \rVert^2 = p_1^2 + p_2^2 + h(p)^2 = r^2$이고 $h(p) > 0$이므로 상은 오른쪽 집합에 든다. 거꾸로 $\lVert y \rVert = r$이고 $y_3 > 0$이면 $q = (y_1, y_2)$는 $q_1^2 + q_2^2 = r^2 - y_3^2 < r^2$이어서 $q \in W$이고, $h(q)$와 $y_3$은 둘 다 $r^2 - q_1^2 - q_2^2$의 양의 제곱근이므로 제곱근의 존재의 (1)에 의해 $h(q) = y_3$, 곧 $\mathbf{x}(q) = y$이다.

**(4).** 성분 함수는 $\cos p_1$, $\sin p_1$, $\cos p_2$, $\sin p_2$의 곱의 상수배이므로 규칙의 (2)에 의해 모든 차수로 연속미분가능하고, 편도함수는 위의 식이다. 이 증명에서 $c_j = \cos p_j$, $s_j = \sin p_j$로 쓴다. 외적의 정의에 의해 $\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$의 세 성분은
$$
\begin{aligned}
&r^2\bigl((-s_1 s_2) \cdot 0 - c_1 \cdot c_1 c_2\bigr) \\
&\quad = -r^2 c_1^2 c_2, \\
&r^2\bigl(c_1 \cdot (-c_1 s_2) - (-s_1 c_2) \cdot 0\bigr) \\
&\quad = -r^2 c_1^2 s_2, \\
&r^2\bigl((-s_1 c_2)(c_1 c_2) - (-s_1 s_2)(-c_1 s_2)\bigr) \\
&\quad = -r^2 c_1 s_1
\end{aligned}
$$
이다. 셋째 줄에서 [[cosine-and-sine|코사인과 사인]]의 (4)의 $c_2^2 + s_2^2 = 1$을 썼다. 이것은 $-rc_1 \cdot r(c_1 c_2, c_1 s_2, s_1) = -rc_1\,\mathbf{x}(p)$이다. 같은 (4)를 두 번 쓰면 $\lVert \mathbf{x}(p) \rVert^2 = r^2(c_1^2(c_2^2 + s_2^2) + s_1^2) = r^2$이므로, 외적의 노름은 $r|c_1| \cdot r = r^2|\cos p_1|$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $\cos p_1 = 0$인 것은 정확히 $p_1 - \pi/2$가 $\pi$의 정수배일 때이다.

띠 $S$가 열린집합임을 보인다. $q \in S$이고 $\rho = \pi/2 - |q_1| > 0$이라 하자. $x \in B(q, \rho)$이면 $|x_1 - q_1| \le \lVert x - q \rVert < \rho$이므로 $|x_1| \le |q_1| + |x_1 - q_1| < \pi/2$, 곧 $x \in S$이다. $q \in S$이면 [[definition-of-pi|원주율의 정의]]의 (2)의 (iii)에 의해 $\cos q_1 > 0$이므로 외적이 $0_{\mathbb{R}^3}$이 아니다. 곧 $S$는 정칙 매개 곡면의 (2)의 (ii)의 집합 $U_0$에 포함되고, 같은 (2)의 (ii)와 (3)의 (i)에 의해 $\mathbf{x}|_S = (\mathbf{x}|_{U_0})|_S$는 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이다. 삼각함수의 주기성의 (4)에 의해 $\cos(p_2 + 2\pi) = \cos p_2$, $\sin(p_2 + 2\pi) = \sin p_2$이므로 $\mathbf{x}((p_1, p_2 + 2\pi)) = \mathbf{x}(p)$이고, $p \in S$이면 $(p_1, p_2 + 2\pi) \in S$이다.

**(5).** 미분 횟수와 편도함수는 (4)와 같은 근거이다. 외적의 정의에 의해 $(0, 0, 1) \times (-rs_2, rc_2, 0) = (0 \cdot 0 - 1 \cdot rc_2,\ 1 \cdot (-rs_2) - 0 \cdot 0,\ 0 \cdot rc_2 - 0 \cdot (-rs_2))$이고, 그 노름의 제곱은 $r^2(c_2^2 + s_2^2) = r^2$이다. 상의 점에서 $y_1^2 + y_2^2 = r^2(c_2^2 + s_2^2) = r^2$이다.

**(6).** 미분 횟수는 (4)와 같은 근거이다. $\partial_1 \mathbf{x}(p) = (c_2, s_2, 1)$, $\partial_2 \mathbf{x}(p) = (-p_1 s_2, p_1 c_2, 0)$이고, 외적의 정의에 의해 그 외적은 $(s_2 \cdot 0 - 1 \cdot p_1 c_2,\ 1 \cdot (-p_1 s_2) - c_2 \cdot 0,\ c_2 \cdot p_1 c_2 - s_2 \cdot (-p_1 s_2)) = (-p_1 c_2, -p_1 s_2, p_1)$이다. 노름의 제곱은 $p_1^2(c_2^2 + s_2^2) + p_1^2 = 2p_1^2$이고, 이것이 $0$인 것은 정확히 $p_1 = 0$일 때이다. $p_1 = 0$이면 $\mathbf{x}(p)$의 세 성분은 모두 $0$이다. 상의 점에서 $y_1^2 + y_2^2 = p_1^2 = y_3^2$이다.

**(7).** 미분 횟수는 (4)와 같은 근거이다. $\partial_1 \mathbf{x}(p) = (c_2, s_2, 0)$, $\partial_2 \mathbf{x}(p) = (-p_1 s_2, p_1 c_2, b)$이고, 외적은 $(s_2 b - 0 \cdot p_1 c_2,\ 0 \cdot (-p_1 s_2) - c_2 b,\ c_2 \cdot p_1 c_2 - s_2 \cdot (-p_1 s_2)) = (bs_2, -bc_2, p_1)$이다. 노름의 제곱은 $b^2(s_2^2 + c_2^2) + p_1^2 = b^2 + p_1^2 \ge b^2 > 0$이다. $\mathbf{x}(p) = \mathbf{x}(q) = y$이면 셋째 성분에서 $bp_2 = bq_2$이고 $b \ne 0$이므로 $p_2 = q_2$이다. 그러면 $p_1 = p_1(c_2^2 + s_2^2) = y_1 c_2 + y_2 s_2 = q_1$이므로 $p = q$이다.

**(8).** 미분 횟수는 (4)와 같은 근거이다. $\rho(p) = R + r c_1$로 쓰면 $-1 \le c_1 \le 1$(코사인과 사인의 (4))과 $r < R$에서 $\rho(p) \ge R - r > 0$이다. 편도함수는
$$
\begin{aligned}
\partial_1 \mathbf{x}(p) &= (-rs_1 c_2,\ -rs_1 s_2,\ rc_1), \\
\partial_2 \mathbf{x}(p) &= (-\rho(p) s_2,\ \rho(p) c_2,\ 0)
\end{aligned}
$$
이고, 외적의 세 성분은 $-rs_1 s_2 \cdot 0 - rc_1 \cdot \rho c_2 = -r\rho c_1 c_2$, $rc_1 \cdot (-\rho s_2) - (-rs_1 c_2) \cdot 0 = -r\rho c_1 s_2$, $(-rs_1 c_2)(\rho c_2) - (-rs_1 s_2)(-\rho s_2) = -r\rho s_1$이다. 노름은 $r\rho(p)\sqrt{c_1^2(c_2^2 + s_2^2) + s_1^2} = r\rho(p) > 0$이다. 단사가 아니라는 것은 삼각함수의 주기성의 (4)를 $p_1$과 $p_2$에 쓴 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[위반구의 북극]
(3)에서 $p = 0_{\mathbb{R}^2}$이면 $h(p) = r$, $\partial_1 \mathbf{x}(p) = (1, 0, 0)$, $\partial_2 \mathbf{x}(p) = (0, 1, 0)$이고 외적은 $(0, 0, 1) = r^{-1}\mathbf{x}(p)$이다. 구면 좌표 (4)에서는 같은 점 $(0, 0, r)$이 $p_1 = \pi/2$인 점들의 상이고, 거기서 외적은 $0_{\mathbb{R}^3}$이다. 같은 점이라도 매개화에 따라 정칙인지가 다르다.
:::

:::counterexample[높이가 없는 나선면]
(7)에서 $b = 0$으로 두면 $\mathbf{x}(p) = (p_1 \cos p_2,\ p_1 \sin p_2,\ 0)$이고, 같은 계산으로 외적은 $(0, 0, p_1)$이다. 이 사상은 $p_1 = 0$인 점에서 정칙이 아니고, $\mathbf{x}((p_1, p_2 + 2\pi)) = \mathbf{x}(p)$이므로 $\{p_1 > 0\}$로 제한해도 단사가 아니다. (7)에서 $b \ne 0$이 정칙과 단사를 함께 준다.
:::

## 확인 질문

:::check[(8)에서 $r = R$로 두면 무엇이 달라지는가?]
외적의 노름은 여전히 $r(R + r\cos p_1) = R^2(1 + \cos p_1)$이고, $p_1 = \pi$에서 $0$이 된다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)의 $\exp(i\pi) = -1$과 [[cosine-and-sine|코사인과 사인]]의 (6)에 의해 $\cos \pi = -1$이기 때문이다. 그 점들은 모두 원점으로 가고, 사상은 거기서 정칙이 아니다.
:::

:::check[(6)의 원뿔을 $\{p \in \mathbb{R}^2 : p_1 > 0\}$로 제한하면 정칙 매개 곡면인가?]
그렇다. 이 집합은 열린집합이고($q_1 > 0$이면 $B(q, q_1)$이 그 안에 든다) 그 위에서 외적의 노름 $\sqrt{2}\,p_1$이 양수이므로, [[regular-parametrized-surface|정칙 매개 곡면]]의 (2)의 (ii)의 $U_0$에 포함된 열린집합으로의 제한이고 (3)의 (i)에 의해 정칙이다.
:::
