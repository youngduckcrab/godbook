---
title: 제1 기본 형식의 예
title_en: Examples of the First Fundamental Form
aliases: [평면과 원기둥, 현수면과 나선면, 회전면의 제1 기본 형식, plane and cylinder, catenoid and helicoid]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "원기둥 (r cos p₂, r sin p₂, p₁) 과 평면 (p₁, rp₂, 0) 은 E = 1, F = 0, G = r² 로 제1 기본 형식이 같아 곡선의 길이를 지키며 대응하지만, 공집합이 아닌 어떤 열린집합 위에서도 강체 운동 f 로 f ∘ (평면) = (원기둥) 이 되게 할 수 없다. 나선면의 매개변수 p₁ 을 sinh p₁ 로 바꾸면 현수면과 E = G = cosh² p₁, F = 0 으로 제1 기본 형식이 같아진다. 구면 좌표, 회전 원환면, 원뿔의 E, F, G 도 적는다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, rigid-motion-of-rn, cosine-and-sine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, definition-of-pi, periodicity-of-trigonometric-functions, hyperbolic-cosine-and-sine, k-times-continuously-differentiable, jacobian-matrix, regular-parametrized-surface, examples-of-parametrized-surfaces, surface-of-revolution, change-of-parameters-of-a-surface, first-fundamental-form, curve-on-a-parametrized-surface, angle-and-orthogonal-parametrization, transformation-of-first-fundamental-form, length-preserving-maps-and-first-fundamental-form]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, Example 6, p.40; Exercises 2.1 의 3, p.41; Exercises 2.1 의 10, p.42; Exercises 2.3 의 1, p.64; 9, p.65; 18, p.66"
    checked: original
    note: "Example 6(p.40)은 평면의 조각 x(u, v) = (u, v, 0) 과 원기둥의 조각 x*(u, v) = (cos u, sin u, v) 가 E = E* = 1, F = F* = 0, G = G* = 1 이어서 locally isometric 이라 하고, u 를 0 부터 2π 까지 움직이면 직사각형에서 멀리 떨어진 점이 원기둥에서 가깝거나 같아지므로 globally isometric 은 아니라고 적는다. 이 항목의 (1)은 원기둥의 매개변수 순서를 매개 곡면의 예의 (5)에 맞추고 반지름 r 을 둔 것이며, (1)의 (ii), 곧 공집합이 아닌 어떤 열린집합 위에서도 강체 운동으로 평면의 매개화를 원기둥의 매개화로 옮길 수 없다는 것은 출처의 'not globally isometric' 과 다른 주장이다. 예시 '평면 위의 원과 원기둥 위의 원'은 Example 6 의 이 설명과 같은 발상이다. Exercises 2.3 의 9(p.65)는 (a)에서 I = I* 이지만 국소적으로 합동이 아닌 두 매개 곡면의 예를 들게 한다. (1)의 (ii)가 그런 예이다. Exercises 2.1 의 3(p.41)은 반지름 a 인 구면 a(sin u cos v, sin u sin v, cos u), 원환면 ((a + b cos u) cos v, (a + b cos u) sin v, b sin u), 나선면 (u cos v, u sin v, bv), 현수면 a(cosh u cos v, cosh u sin v, u) 의 E, F, G 를 계산하게 한다. 구면은 위도 대신 북극에서 잰 각 u 를 쓴다. Exercises 2.3 의 18(p.66)은 현수면과 나선면 y(u, v) = (u cos v, u sin v, v) 에서, (c) 나선면의 u 를 sinh u 로 바꾸면 두 제1 기본 형식이 같아져 locally isometric 임을 보이게 하고 (d) 왜 globally isometric 이 아닌지 묻는다. 이 항목의 (2)가 (c)와 같은 바꾸기이다. Exercises 2.1 의 10(p.42)은 평면의 극좌표 (u cos v, u sin v, 0) 의 'pacman' 영역과 원뿔 (cu cos(v/c), cu sin(v/c), √(1 − c²) u) 에서 E = E*, F = F*, G = G* 를 계산하게 한다. 반례 '계수가 하나만 다른 원뿔과 평면'은 같은 두 대상을 다른 매개화로 짝지어 E 가 다르다는 것을 보이고, 반례의 마지막 문장이 가리키는 원뿔을 평면에 펴는 일이 그 연습문제의 결론이다. Exercises 2.3 의 1(p.64)의 원뿔 (u cos v, u sin v, u) 는 (3)의 (iii)의 원뿔과 같은 사상이다."
  - ref: petrunin-curves-and-surfaces
    loc: "18 Semigeodesic charts, G Intrinsic isometries, p.160, polar-chart.tex:690–691"
    checked: original
    note: "출처는 length-preserving map 의 예로 s(x, y) = (cos x, sin x, y) 로 평면을 원기둥에 감는 사상을 든다. 이 항목의 (1)과 같은 대상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]], $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $\mathbf{I}_{\mathbf{x}}(p)$는 [[first-fundamental-form|제1 기본 형식]], "곡선의 길이를 지키며 대응한다"는 [[length-preserving-maps-and-first-fundamental-form|곡선의 길이를 지키는 대응과 제1 기본 형식]], 강체 운동은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]], $\cosh$, $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], 회전면 $\mathbf{x}_\alpha$는 [[surface-of-revolution|회전면]]의 것이다. $r$, $R$은 $0 < r < R$인 실수이다.

1. (평면과 원기둥) $\mathbf{z}, \mathbf{q} : \mathbb{R}^2 \to \mathbb{R}^3$을
   $$
   \begin{aligned}
   \mathbf{z}(p) &= (r\cos p_2,\ r\sin p_2,\ p_1), \\
   \mathbf{q}(p) &= (p_1,\ rp_2,\ 0)
   \end{aligned}
   $$
   으로 정하자.
   - (i) 둘 다 정칙 매개 곡면이고, 모든 $p \in \mathbb{R}^2$에서 $E = 1$, $F = 0$, $G = r^2$이다. 따라서 $\mathbf{z}$와 $\mathbf{q}$는 곡선의 길이를 지키며 대응한다.
   - (ii) $V$가 공집합이 아닌 $\mathbb{R}^2$의 열린집합이면, 모든 $p \in V$에서 $f(\mathbf{q}(p)) = \mathbf{z}(p)$인 $\mathbb{R}^3$의 강체 운동 $f$는 없다.
2. (현수면과 나선면) $\mathbf{k}(p) = (\cosh p_1 \cos p_2,$ $\cosh p_1 \sin p_2,$ $p_1)$로 정한 현수면 $\mathbf{k} : \mathbb{R}^2 \to \mathbb{R}^3$과, $\mathbf{h}(q) = (q_1\cos q_2,\ q_1\sin q_2,\ q_2)$로 정한 나선면 $\mathbf{h} : \mathbb{R}^2 \to \mathbb{R}^3$을 생각하자. $\varphi(p) = (\sinh p_1,\ p_2)$로 정한 $\varphi : \mathbb{R}^2 \to \mathbb{R}^2$에 대하여 $\mathbf{y} = \mathbf{h} \circ \varphi$, 곧
   $$
   \begin{aligned}
   \mathbf{y}(p) = (&\sinh p_1 \cos p_2, \\
   &\sinh p_1 \sin p_2,\ p_2)
   \end{aligned}
   $$
   로 두자.
   - (i) $\mathbf{h}$는 정칙 매개 곡면이고 $E_{\mathbf{h}}(q) = 1$, $F_{\mathbf{h}}(q) = 0$, $G_{\mathbf{h}}(q) = 1 + q_1^2$이다.
   - (ii) $\varphi$는 전단사이고 $\det\,[D\varphi(p)] = \cosh p_1 > 0$이다. $\mathbf{y}$는 정칙 매개 곡면이고 그 상은 $\mathbf{h}$의 상과 같다.
   - (iii) 모든 $p \in \mathbb{R}^2$에서 $E_{\mathbf{y}}(p) = G_{\mathbf{y}}(p) = (\cosh p_1)^2$, $F_{\mathbf{y}}(p) = 0$이다. 이것은 $\mathbf{k}$의 계수와 같으므로 $\mathbf{k}$와 $\mathbf{y}$는 곡선의 길이를 지키며 대응한다.
3. (회전면 셋) [[surface-of-revolution|회전면]]의 (5)의 회전면에서 $F = 0$이고 다음이 성립한다.
   - (i) 구면 좌표 $\alpha(t) = (r\cos t, r\sin t)$, $-\pi/2 < p_1 < \pi/2$: $E = r^2$, $G = r^2(\cos p_1)^2$.
   - (ii) 회전 원환면 $\alpha(t) = (R + r\cos t, r\sin t)$, $p \in \mathbb{R}^2$: $E = r^2$, $G = (R + r\cos p_1)^2$.
   - (iii) 원뿔 $\alpha(t) = (t, t)$, $p_1 > 0$: $E = 2$, $G = p_1^2$.
:::

:::english
1. The cylinder $(r\cos p_2, r\sin p_2, p_1)$ and the plane $(p_1, rp_2, 0)$ both have $E = 1$, $F = 0$, $G = r^2$, so they correspond preserving lengths of curves; but on no nonempty open set is the cylinder a rigid motion of the plane.
2. Replacing $q_1$ by $\sinh p_1$ in the helicoid $(q_1\cos q_2, q_1\sin q_2, q_2)$ gives a regular parametrization $\mathbf{y}$ of the same image with $E = G = \cosh^2 p_1$, $F = 0$, the coefficients of the catenoid $(\cosh p_1\cos p_2, \cosh p_1\sin p_2, p_1)$.
3. For spherical coordinates, the torus of revolution and the cone: $F = 0$ and $(E, G) = (r^2, r^2\cos^2 p_1)$, $(r^2, (R + r\cos p_1)^2)$, $(2, p_1^2)$.
:::

## 직관

제1 기본 형식은 곡면 위에 사는 작은 벌레가 잴 수 있는 것, 곧 길이와 각과 넓이만 담습니다. 종이 한 장을 구기지 않고 말아서 원기둥을 만들면 벌레는 차이를 느끼지 못합니다. (1)의 (i)이 그것입니다. 그러나 밖에서 보면 평면은 곧고 원기둥은 휘어 있어서, 평면의 조각을 회전과 평행이동으로 옮겨 원기둥의 대응하는 조각에 겹칠 수는 없습니다. 조각이 아무리 작아도 그렇습니다. (1)의 (ii)가 그것입니다. 곧 제1 기본 형식은 곡면이 공간에서 어떻게 휘었는지를 다 알려 주지 않습니다.

(2)는 덜 뻔한 짝입니다. 현수면은 회전면이고 나선면은 나사 모양인데, 매개변수를 알맞게 바꾸면 제1 기본 형식이 같아집니다.

## 증명

:::idea
계수는 편도함수의 내적으로 계산하거나 앞 항목의 공식에 넣는다. (1)의 (ii)는 강체 운동이 선분의 중점을 중점으로 보내는데, 원기둥에서는 같은 원 위의 두 점의 중점이 원 안쪽에 들어간다는 것으로 보인다.
:::

:::proof
**(1)의 (i).** $\mathbf{z}$는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5)의 원기둥이고 $\partial_1\mathbf{z}(p) = (0, 0, 1)$, $\partial_2\mathbf{z}(p) = (-r\sin p_2,\ r\cos p_2,\ 0)$이다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $E_{\mathbf{z}} = 1$, $F_{\mathbf{z}} = 0$, $G_{\mathbf{z}} = r^2$이다. $\mathbf{q}$는 같은 항목의 (2)의 평면($c = 0$, $a = e_1$, $b = re_2$ — 일차독립이다)이고 $\partial_1\mathbf{q} = e_1$, $\partial_2\mathbf{q} = re_2$이므로 $E_{\mathbf{q}} = 1$, $F_{\mathbf{q}} = 0$, $G_{\mathbf{q}} = r^2$이다. 계수가 같으므로 [[length-preserving-maps-and-first-fundamental-form|곡선의 길이를 지키는 대응과 제1 기본 형식]]의 (1)의 (가) ⇒ (나)에 의해 길이를 지키며 대응한다.

**(1)의 (ii).** 그런 $f$와 $V$가 있다고 하자. $f(y) = Qy + d$ ($Q$는 직교행렬, $d \in \mathbb{R}^3$)이다. $p \in V$를 잡고 $B(p, \rho) \subseteq V$인 $\rho > 0$을 잡아 $\delta = \min(\rho/3,\ 1)$로 두면 $p$, $p + \delta e_2$, $p + 2\delta e_2$는 $V$에 있다. $\mathbf{q}(p + \delta e_2) = \frac{1}{2}\bigl(\mathbf{q}(p) + \mathbf{q}(p + 2\delta e_2)\bigr)$이고 $f$는 $f\bigl(\frac{1}{2}(y + y')\bigr) = \frac{1}{2}\bigl(f(y) + f(y')\bigr)$를 만족하므로
$$
\mathbf{z}(p + \delta e_2) = \tfrac{1}{2}\bigl(\mathbf{z}(p) + \mathbf{z}(p + 2\delta e_2)\bigr)
$$
이다. $\theta = p_2$로 두고 양변의 첫째·둘째 성분의 제곱의 합을 비교하자. 왼쪽은 코사인과 사인의 (4)에 의해 $r^2$이다. 오른쪽은
$$
\begin{aligned}
&\tfrac{r^2}{4}\bigl((\cos\theta + \cos(\theta + 2\delta))^2 \\
&\qquad + (\sin\theta + \sin(\theta + 2\delta))^2\bigr) \\
&\quad = \tfrac{r^2}{4}\bigl(2 + 2\cos(2\delta)\bigr)
\end{aligned}
$$
이다. 여기서 코사인과 사인의 (4)와 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)의 $\cos\bigl((\theta + 2\delta) - \theta\bigr) = \cos(\theta + 2\delta)\cos\theta + \sin(\theta + 2\delta)\sin\theta$를 썼다. $0 < 2\delta \le 2$이므로 [[definition-of-pi|원주율]]의 (2)의 (i)과 코사인과 사인의 (2)에 의해 $\cos(2\delta) < \cos 0 = 1$이고, 오른쪽은 $r^2$보다 작다. 모순이다.

**(2)의 (i).** 매개 곡면의 예의 (7)($b = 1$)에 의해 $\mathbf{h}$는 정칙 매개 곡면이다. $\partial_1\mathbf{h}(q) = (\cos q_2,\ \sin q_2,\ 0)$, $\partial_2\mathbf{h}(q) = (-q_1\sin q_2,\ q_1\cos q_2,\ 1)$이므로 코사인과 사인의 (4)에 의해 $E_{\mathbf{h}} = 1$, $F_{\mathbf{h}} = 0$, $G_{\mathbf{h}} = q_1^2 + 1$이다.

**(2)의 (ii).** 쌍곡코사인과 쌍곡사인의 (6)에 의해 $\sinh$는 전단사이므로 $\varphi$는 전단사이다. 같은 항목의 (4)에 의해 $\sinh' = \cosh$는 연속이고 $\varphi$의 야코비 행렬은 대각성분이 $\cosh p_1$, $1$이고 나머지가 $0$인 행렬이므로 $\varphi$는 연속미분가능하고 $\det\,[D\varphi(p)] = \cosh p_1$이며, 같은 항목의 (3)의 (i)에 의해 $\cosh p_1 \ge 1 > 0$이다. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (ii)와 [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (2)의 (i)($k = 1$)에 의해 $\mathbf{y}$는 정칙 매개 곡면이다. $\varphi$가 전사이므로 $\mathbf{y}(\mathbb{R}^2) = \mathbf{h}(\varphi(\mathbb{R}^2)) = \mathbf{h}(\mathbb{R}^2)$이다.

**(2)의 (iii).** [[transformation-of-first-fundamental-form|매개변수 바꾸기와 제1 기본 형식]]의 (1)에 의해
$$
\begin{aligned}
\mathbf{I}_{\mathbf{y}}(p) &= [D\varphi(p)]^T\,\mathbf{I}_{\mathbf{h}}(\varphi(p))\,[D\varphi(p)]
\end{aligned}
$$
이다. $\mathbf{I}_{\mathbf{h}}(\varphi(p))$는 대각성분이 $1$, $1 + (\sinh p_1)^2$인 대각행렬이고, 쌍곡코사인과 쌍곡사인의 (2)에 의해 $1 + (\sinh p_1)^2 = (\cosh p_1)^2$이다. 대각행렬의 곱이므로 $E_{\mathbf{y}}(p) = (\cosh p_1)^2 \cdot 1$, $F_{\mathbf{y}}(p) = 0$, $G_{\mathbf{y}}(p) = 1 \cdot (\cosh p_1)^2$이다. [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (ii)에 의해 $\mathbf{k}$는 $E_{\mathbf{k}} = G_{\mathbf{k}} = (\cosh p_1)^2$이고 같은 항목의 (5)의 (i)에 의해 $F_{\mathbf{k}} = 0$이다. 곡선의 길이를 지키는 대응의 (1)의 (가) ⇒ (나)를 쓴다.

**(3).** 곡면 위의 각과 직교 매개화의 (5)의 (i)에 의해 $F = 0$, $E = \lVert \alpha'(p_1) \rVert^2$, $G = \alpha_1(p_1)^2$이다. (i)과 (ii)에서 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\alpha'(t) = (-r\sin t,\ r\cos t)$이고 코사인과 사인의 (4)에 의해 $\lVert \alpha'(t) \rVert^2 = r^2$이다. (iii)에서 $\alpha'(t) = (1, 1)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[평면 위의 원과 원기둥 위의 원]
(1)에서 매개변수 평면의 곧은 곡선 $c(t) = (0, t)$ ($0 \le t \le 2\pi$)를 생각합시다. $\mathbf{z} \circ c$는 원기둥을 한 바퀴 도는 반지름 $r$인 원이고([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (4)에 의해 $\mathbf{z}(c(2\pi)) = \mathbf{z}(c(0))$), $\mathbf{q} \circ c(t) = (0, rt, 0)$은 길이 $2\pi r$인 선분입니다. 두 곡선의 길이는 (1)의 (i)대로 모두 $2\pi r$입니다. 그러나 $\mathbf{z} \circ c$는 시작점과 끝점이 같고 $\mathbf{q} \circ c$는 그렇지 않습니다. 길이를 지키는 대응이 두 점 사이의 공간의 거리까지 늘 지키지는 않습니다.
:::

:::counterexample[계수가 하나만 다른 원뿔과 평면]
(3)의 (iii)의 원뿔은 $E = 2$, $G = p_1^2$이고, 평면 $(p_1, p_2, 0)$의 매개변수를 극좌표 $\varphi(p) = (p_1\cos p_2,\ p_1\sin p_2)$ ($p_1 > 0$)로 바꾼 $(p_1\cos p_2,\ p_1\sin p_2,\ 0)$은 $[D\varphi(p)]$의 두 열이 $(\cos p_2, \sin p_2)$, $(-p_1\sin p_2,\ p_1\cos p_2)$이므로 [[transformation-of-first-fundamental-form|매개변수 바꾸기와 제1 기본 형식]]의 (1)로 계산하면 $E = 1$, $F = 0$, $G = p_1^2$입니다. $E$가 다르므로 [[length-preserving-maps-and-first-fundamental-form|곡선의 길이를 지키는 대응과 제1 기본 형식]]의 (1)에 의해 이 두 매개화는 길이를 지키며 대응하지 않습니다. 실제로 $p_1$ 방향의 곧은 곡선 $c(t) = (1 + t, 0)$ ($0 \le t \le 1$)의 길이가 $\sqrt{2}$와 $1$입니다. 이것은 원뿔을 평면에 펼 수 없다는 뜻이 아닙니다. 이 두 매개화의 짝이 대응하지 않는다는 것뿐입니다.
:::

## 확인 질문

:::check[(2)의 $\mathbf{y}$에서 $\varphi$ 대신 $p_1$을 그대로 쓰면, 곧 $\mathbf{h}$ 자체를 쓰면 $\mathbf{k}$와 길이를 지키며 대응하는가?]
대응하지 않습니다. $E_{\mathbf{h}}(q) = 1$인데 $E_{\mathbf{k}}(q) = (\cosh q_1)^2$이므로 $q_1 \ne 0$인 점에서 다릅니다(쌍곡코사인과 쌍곡사인의 (3)의 (i)에 의해 $q_1 \ne 0$이면 $\cosh q_1 > 1$). 같은 상을 다른 매개화로 써야 계수가 맞습니다.
:::
