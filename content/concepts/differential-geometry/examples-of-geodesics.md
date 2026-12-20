---
title: 측지선의 예
title_en: Examples of Geodesics
aliases: [평면의 측지선, 원기둥의 측지선, 구면의 측지선, 회전면의 경선과 위선, geodesics on a cylinder, geodesics on surfaces of revolution]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "평면과 원기둥에서는 크리스토펠 기호가 모두 0 이라 측지선이 매개변수 평면의 일차식 곡선뿐이고, 원기둥 위에서는 직선, 수평한 원, 나선이 된다. 회전면에서 경선 (t, b) 는 생성 곡선의 속력의 제곱이 일정한 구간에서만 측지선이고, 위선은 축까지의 거리의 도함수가 0 인 곳에서만 측지선이다. 그래서 구면에서는 경선과 적도가 측지선이고 다른 위선은 아니며, 경선은 구면 좌표의 띠 위에서 최대 측지선이다. 원환면에서는 바깥과 안쪽의 적도만 측지선인 위선이다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, interval, real-valued-function, derivative, derivative-and-monotonicity, rules-for-higher-derivatives-of-real-functions, differentiable-implies-continuous, continuous-function, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, regular-parametrized-surface, examples-of-parametrized-surfaces, second-fundamental-form, christoffel-symbols, christoffel-symbols-from-first-fundamental-form, surface-of-revolution, geodesic-on-a-parametrized-surface, geodesic-equation, existence-and-uniqueness-of-geodesics]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Example 6 (a), (b), pp.71–72; 2.4 Exercises, 연습문제 5, 6, 7, p.75, 연습문제 13, p.76, 연습문제 19, 22, p.77, 연습문제 25, p.78; Solutions to Selected Exercises, 2.4.18, p.123; 1.1 Examples, Arclength Parametrization, Example 1 (g), p.3; 3.1 Holonomy and the Gauss-Bonnet Theorem, Exercises 3.1, 1 (b), 8, pp.89–90"
    checked: original
    note: "출처 Example 6 (a)는 평면의 매개화 x(u, v) = (u, v) 에서 크리스토펠 기호가 모두 0 이고 측지선이 u″ = v″ = 0 의 해, 곧 속력이 일정한 직선이라고 하며, (1)이 이것을 아무 평면 매개화로 적은 것이다. Example 6 (b)는 구면 좌표에서 측지선 방정식을 적고 u(t) = t, v(t) = v₀ 이 해임을 확인해 북극을 지나는 대원이 측지선이라고 적는다. (4)의 경선이 같은 곡선이고, 출처의 u 는 북극에서 잰다. 연습문제 6 은 회전면의 위선 u = u₀ 이 측지선인 것이 정확히 f′(u₀) = 0 일 때임을 보이라고 하며 (3)의 (ii)가 그 진술이다. 연습문제 19 는 클레로 관계로 구면의 측지선이 대원임을 보이라고 하고, 연습문제 22 는 원환면의 측지선을 클레로 관계로 다룬다. (5)와 예시 '원환면의 세 위선'은 연습문제 22 와 같은 곡면을 다룬다. 연습문제 18 의 풀이(p.123)는 그림의 회전면에서 경선이 측지선이고 가운데 원이 측지선인 유일한 위선이라고 적으며, (3)이 이것을 일반 회전면에서 진술한 것이다. 연습문제 13 의 a 는 F = 0 이고 u-곡선이 측지선이면 E 가 u 만의 함수임을 (♣♣)로 보이라고 하고, (3)의 (i)은 회전면의 u-곡선(경선)에서 같은 계산을 한다. 확인 질문 '원뿔 α(s) = (s, s), s > 0 의 회전면에서 어떤 경선과 위선이 측지선인가?'의 위선은 연습문제 5 가 측지 곡률을 구하라고 하는 원뿔의 원 u = u₀ 와 같은 대상이고, 연습문제 7 의 원뿔 x(u, v) = (u cos v, u sin v, cu) 는 c = 1 일 때 이 확인 질문의 원뿔과 같은 곡면이며 원 u = u₀ 둘레의 평행 이동을 묻는다. 반례 '속력이 일정하지 않은 경선'의 포물면은 연습문제 25 의 포물면 z = x² + y² 과 같은 곡면이고, 3.1절 연습문제 1 (b)와 8(pp.89–90)의 포물면 x(u, v) = (u cos v, u sin v, u²) 은 같은 생성 곡선 (s, s²) 의 회전면이다. 출처 1.1절 Example 1 (g)(p.3)는 나선을 종이 위의 직선을 원기둥으로 말아 얻는 곡선으로 설명하고, 직관의 원기둥 문단이 같은 그림이다."
  - ref: petrunin-curves-and-surfaces
    loc: "15 Geodesics, A Definition, 15.1 Exercise, p.123, geodesics-new.tex:9–11; 15.5 Exercise, p.124, geodesics-new.tex:63–67; E Shortest paths are geodesics, 15.13 Exercise, p.129, geodesics-new.tex:336–340"
    checked: original
    note: "출처 15.1 Exercise 는 원기둥 위의 나선이 측지선임을 보이라고 한다. (2)의 나선이 같은 곡선이다. 연습문제 15.13(p.129)도 같은 나선이 측지선이지만 최단 경로는 아님을 보이라고 한다. 연습문제 15.5(평면에 대해 거울 대칭인 곡면과 그 평면이 만나는 곡선을 호의 길이로 매개화하면 측지선이다)는 직관의 경선 문단(경선은 회전면을 거울처럼 둘로 나누는 평면 위에 있다)과 같은 발상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 측지선은 [[geodesic-on-a-parametrized-surface|측지선]], 측지선 방정식은 [[geodesic-equation|측지선 방정식]], 최대 측지선은 [[existence-and-uniqueness-of-geodesics|측지선의 존재와 유일성]]의 것이다. 크리스토펠 기호 $\Gamma^{\mathbf{x},k}_{ij}$는 [[christoffel-symbols|크리스토펠 기호]], 회전면 $\mathbf{x}_\alpha : U_I \to \mathbb{R}^3$과 생성 곡선, 경선과 위선은 [[surface-of-revolution|회전면]]의 것이다. 평면, 원기둥, 구면 좌표, 회전 원환면은 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2), (5), (4), (8)의 것이고, 평면의 매개화는 그 항목의 점 $c$를 $o$로 써서 $\mathbf{x}(p) = o + p_1 a + p_2 b$로 적는다. 구간은 [[interval]], 곡선과 그 미분계수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], 정칙 곡선은 [[regular-curve|정칙 곡선]]의 것이다. 아래에서 $J$는 구간이고 $t_0$은 실수이다.

1. (평면) $\mathbf{x}(p) = o + p_1 a + p_2 b$가 평면의 매개화이면 모든 $p \in \mathbb{R}^2$와 $i, j, k$에서 $\Gamma^{\mathbf{x},k}_{ij}(p) = 0$이다. 곡선 $c : J \to \mathbb{R}^2$가 $\mathbf{x}$의 측지선인 것은 정확히 $q$, $w \in \mathbb{R}^2$가 있어 모든 $t \in J$에서 $c(t) = q + tw$일 때이다. $p, w \in \mathbb{R}^2$이면 $(t_0, p, w)$에서 출발하는 최대 측지선은 $t$에서의 값이 $p + (t - t_0)w$인 곡선 $\mathbb{R} \to \mathbb{R}^2$이고, 그 곡면 위의 곡선은 $t$에서 $\mathbf{x}(p) + (t - t_0)(w_1 a + w_2 b)$이다.
2. (원기둥) $r > 0$이고 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$이 원기둥이면 모든 $p$와 $i, j, k$에서 $\Gamma^{\mathbf{x},k}_{ij}(p) = 0$이다. 따라서 (1)의 둘째와 셋째 문장이 이 $\mathbf{x}$에 대해서도 성립한다. $q, w \in \mathbb{R}^2$이고 $c(t) = q + tw$이면
   $$
   \begin{aligned}
   &\mathbf{x}(c(t)) \\
   &\quad = \bigl(r\cos(q_2 + tw_2), \\
   &\qquad\ r\sin(q_2 + tw_2), \\
   &\qquad\ q_1 + tw_1\bigr)
   \end{aligned}
   $$
   이다. 이 곡면 위의 곡선은 $w_2 = 0 \ne w_1$이면 직선 위를 달리고, $w_1 = 0 \ne w_2$이면 반지름 $r$인 수평한 원 위를 돌며, $w_1 \ne 0$이고 $w_2 \ne 0$이면 나선이다.
3. (회전면의 경선과 위선) $I$가 구간이면서 $\mathbb{R}$의 열린집합이고, $\alpha : I \to \mathbb{R}^2$가 $2$번 연속미분가능한 정칙 곡선이며 모든 $s \in I$에서 $\alpha_1(s) > 0$이라 하자.
   - (i) $J \subseteq I$이고 $b$가 실수이면, $c(t) = (t, b)$로 정한 $c : J \to \mathbb{R}^2$가 $\mathbf{x}_\alpha$의 측지선인 것은 정확히 $t$에서의 값이 $\lVert \alpha'(t) \rVert^2$인 실함수 $J \to \mathbb{R}$가 상수함수일 때이다.
   - (ii) $s_0 \in I$이고 $\omega$, $b$가 실수이며 $\omega \ne 0$이면, $c(t) = (s_0,\ \omega t + b)$로 정한 $c : J \to \mathbb{R}^2$가 $\mathbf{x}_\alpha$의 측지선인 것은 정확히 $\alpha_1'(s_0) = 0$일 때이다.
4. (구면) $r > 0$이고 $\mathbf{x}$가 구면 좌표, $S = \{p : |p_1| < \pi/2\}$라 하자.
   - (i) $b$가 실수이면 경선 $c(t) = (t, b)$, $c : (-\pi/2, \pi/2) \to \mathbb{R}^2$는 $\mathbf{x}|_S$의 측지선이고, $(0, (0, b), (1, 0))$에서 출발하는 $\mathbf{x}|_S$의 최대 측지선이다.
   - (ii) $\beta \in (-\pi/2, \pi/2)$이고 $\omega$, $b$가 실수이며 $\omega \ne 0$이면, 위선 $c(t) = (\beta,\ \omega t + b)$, $c : J \to \mathbb{R}^2$가 $\mathbf{x}|_S$의 측지선인 것은 정확히 $\beta = 0$일 때이다. 특히 적도 $c(t) = (0,\ \omega t + b)$, $c : \mathbb{R} \to \mathbb{R}^2$는 $(t_0,\ (0, \omega t_0 + b),\ (0, \omega))$에서 출발하는 최대 측지선이다.
5. (회전 원환면) $0 < r < R$이고 $\mathbf{x}$가 회전 원환면이라 하자. $s_0$, $\omega$, $b$가 실수이고 $\omega \ne 0$이면 위선 $c(t) = (s_0,\ \omega t + b)$, $c : J \to \mathbb{R}^2$가 $\mathbf{x}$의 측지선인 것은 정확히 $s_0 \in \pi\mathbb{Z}$일 때이다. 또 $b$가 실수이면 경선 $c(t) = (t, b)$, $c : \mathbb{R} \to \mathbb{R}^2$는 $\mathbf{x}$의 측지선이고, $(t_0, (t_0, b), (1, 0))$에서 출발하는 최대 측지선이다.
:::

:::english
1. For a plane $\mathbf{x}(p) = o + p_1a + p_2b$ all Christoffel symbols vanish; the geodesics are the curves $c(t) = q + tw$, and the maximal geodesic starting from $(t_0, p, w)$ is the curve on $\mathbb{R}$ with value $p + (t - t_0)w$ at $t$.
2. The same holds for the cylinder $(r\cos p_2, r\sin p_2, p_1)$; on the surface these geodesics are lines, horizontal circles of radius $r$, or helices.
3. On a surface of revolution with generating curve $\alpha$: (i) the meridian $c(t) = (t, b)$ on $J \subseteq I$ is a geodesic if and only if $\lVert \alpha' \rVert^2$ is constant on $J$; (ii) the parallel $c(t) = (s_0, \omega t + b)$ with $\omega \ne 0$ is a geodesic if and only if $\alpha_1'(s_0) = 0$.
4. On the sphere (spherical coordinates on $|p_1| < \pi/2$) the meridians $(t, b)$ on $(-\pi/2, \pi/2)$ are maximal geodesics; a parallel $(\beta, \omega t + b)$ with $\omega \ne 0$ is a geodesic only for $\beta = 0$, and the equator on $\mathbb{R}$ is a maximal geodesic.
5. On the torus of revolution ($0 < r < R$) a parallel $(s_0, \omega t + b)$ with $\omega \ne 0$ is a geodesic if and only if $s_0 \in \pi\mathbb{Z}$, and the meridians $(t, b)$ on $\mathbb{R}$ are maximal geodesics.
:::

## 직관

평면에서 측지선이 한 직선 위를 일정한 빠르기로 달리는 곡선(빠르기가 $0$이면 멈춰 있는 점)이라는 것은 정의를 그대로 읽은 것입니다. 원기둥은 종이를 말아 만든 곡면이라 길이와 각을 재는 법이 평면과 같고, 그래서 측지선도 펼친 종이 위의 직선을 다시 말아 놓은 것, 곧 멈춰 있는 점을 빼면 직선, 수평한 원, 나선이 됩니다.

회전면에서는 대칭이 많은 것을 정해 줍니다. 경선은 회전면을 거울처럼 둘로 나누는 평면 위에 있으므로 옆으로 휠 까닭이 없고, 생성 곡선을 일정한 빠르기로 따라가기만 하면 측지선입니다. 위선은 원이므로 가속도가 원의 중심, 곧 회전축 쪽을 향합니다. 그 방향이 곡면에 수직인 것은 그 점에서 곡면의 접평면이 회전축과 평행할 때, 곧 축까지의 거리 $\alpha_1$의 변화율 $\alpha_1'$이 그 점에서 $0$일 때입니다. 구면에서는 적도가, 원환면에서는 가장 바깥과 가장 안쪽의 원이 그런 위선입니다.

## 증명

:::idea
평면과 원기둥은 크리스토펠 기호가 모두 $0$이므로 측지선 방정식의 (3)이 모든 것을 준다. 회전면의 경선과 위선은 측지선 방정식의 (5)의 두 식에 곡선을 넣어 계산한다. 구면의 경선이 최대라는 것은, 더 긴 측지선이 있다면 그 앞 성분이 연속이어서 띠의 경계 $\pm\pi/2$에 닿아야 한다는 것으로 보인다.
:::

:::proof
**(1)** 평면은 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이다. [[second-fundamental-form|제2 기본 형식]]의 (7)의 (ii)에 의해 이계 편도함수가 모두 $0_{\mathbb{R}^3}$이므로, 크리스토펠 기호의 (1)의 좌표의 유일성에서 크리스토펠 기호가 모두 $0$이다. 측지선 방정식의 (3)에 의해 측지선은 정확히 $c(t) = q + tw$ 꼴의 곡선이다. $t$에서의 값이 $p + (t - t_0)w$인 곡선 $e : \mathbb{R} \to \mathbb{R}^2$는 $q = p - t_0 w$로 두면 이 꼴이므로 측지선이고, $e(t_0) = p$이며 곡선의 미분과 평균값 부등식의 (4)에 의해 $e'(t_0) = w$이다. 정의역이 $\mathbb{R}$이므로 최대 측지선의 정의의 (b)가 성립한다. 마지막 식은 $\mathbf{x}$의 정의에 $e(t)$를 넣은 것이다.

**(2)** [[surface-of-revolution|회전면]]의 (5)의 (ii)에 의해 원기둥은 $I = \mathbb{R}$ 위의 $\alpha(s) = (r, s)$의 회전면이다. $\alpha'(s) = (0, 1)$, $\alpha''(s) = (0, 0)$, $\alpha_1'(s) = 0$이므로 [[christoffel-symbols-from-first-fundamental-form|크리스토펠 기호의 제1 기본 형식 표현]]의 (5)의 여섯 값이 모두 $0$이다. 원기둥은 모든 $k$에서 $k$번 연속미분가능하므로 (1)의 증명의 나머지가 그대로 성립한다. 곡면 위의 곡선의 식은 $\mathbf{x}$의 정의에 $c(t)$를 넣은 것이다. $w_2 = 0 \ne w_1$이면 이 곡선은 $(r\cos q_2,\ r\sin q_2,\ 0) + t(0, 0, w_1)$, 곧 한 직선 위의 점이다. $w_1 = 0 \ne w_2$이면 셋째 성분이 늘 $q_1$이고 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 앞 두 성분의 제곱의 합이 $r^2$이다.

**(3)** 회전면의 (1)에 의해 $\mathbf{x}_\alpha$는 $2$번 연속미분가능한 정칙 매개 곡면이고, 두 곡선 모두 $2$번 연속미분가능하며 값이 $U_I$에 있다. 측지선 방정식의 (5)를 쓴다.

(i): $c_1(t) = t$, $c_2(t) = b$이므로 $c_1' = 1$, $c_1'' = 0$, $c_2' = c_2'' = 0$이다. 두 수는 $\langle \alpha'(t), \alpha''(t) \rangle$과 $0$이다. 따라서 $c$가 측지선인 것은 정확히 모든 $t \in J$에서 $\langle \alpha'(t), \alpha''(t) \rangle = 0$일 때이다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (ii)에 의해 $\alpha'$은 미분가능하고 $(\alpha')' = \alpha''$이므로, 곡선의 미분과 평균값 부등식의 (3)의 내적 규칙에 의해 $t$에서의 값이 $\lVert \alpha'(t) \rVert^2$인 함수 $J \to \mathbb{R}$는 미분가능하고 $t$에서의 미분계수는 $2\langle \alpha'(t), \alpha''(t) \rangle$이다. 이 도함수가 늘 $0$이면 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 이 함수는 상수함수이고, 거꾸로 상수함수이면 [[derivative|미분계수와 도함수]]의 (1)에 의해 도함수가 늘 $0$이다.

(ii): $c_1' = c_1'' = 0$, $c_2' = \omega$, $c_2'' = 0$이므로 두 수는 $-\alpha_1(s_0)\,\alpha_1'(s_0)\,\omega^2$과 $0$이다. $\alpha_1(s_0) > 0$이고 $\omega^2 > 0$이므로 첫째 수가 $0$인 것은 정확히 $\alpha_1'(s_0) = 0$일 때이다.

**(4)** 회전면의 (5)의 (i)에 의해 $\mathbf{x}|_S$는 $I = (-\pi/2, \pi/2)$ 위의 $\alpha(s) = (r\cos s,\ r\sin s)$의 회전면이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]에 의해 $\alpha'(s) = (-r\sin s,\ r\cos s)$이고, 코사인과 사인의 (4)에 의해 $\lVert \alpha'(s) \rVert^2 = r^2$이며, $\alpha_1'(s) = -r\sin s$이다.

(i): (3)의 (i)에 의해 $c$는 측지선이다. $c(0) = (0, b)$이고 $c'(0) = (1, 0)$이다. 최대 측지선의 정의의 (b)를 보이자. 구간 $I'$ 위의 $\mathbf{x}|_S$의 측지선 $d$가 $0 \in I'$, $d(0) = (0, b)$, $d'(0) = (1, 0)$을 만족한다고 하자. $\mathbf{x}|_S$는 모든 $k$에서 $k$번 연속미분가능하므로 측지선의 존재와 유일성의 (4)에 의해 $I' \cap (-\pi/2, \pi/2)$의 모든 점에서 $d = c$이고, 특히 그런 $s$에서 $d_1(s) = s$이다. $I'$에 $\pi/2$ 이상인 원소 $t$가 있다고 하자. $0 < \pi/2 \le t$이고 $0$, $t \in I'$이므로 [[interval]]의 (ii)에 의해 $[0, \pi/2] \subseteq I'$이다. 측지선 $d$는 $2$번 연속미분가능하므로 그 정의에 의해 성분 $d_1$은 $2$번 연속미분가능한 실함수이고, 특히 미분가능하므로([[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (ii)) [[differentiable-implies-continuous|미분가능하면 연속]]에 의해 $d_1$은 $\pi/2$에서 연속이다. 양수 $\varepsilon$를 잡으면 [[continuous-function|연속함수]]의 정의에 의해 양수 $\delta$가 있어 $s \in I'$, $|s - \pi/2| < \delta$이면 $|d_1(s) - d_1(\pi/2)| < \varepsilon$이다. $\eta = \min\{\delta, \varepsilon, \pi/2\}/2$로 두고 $s = \pi/2 - \eta$로 두면 $0 < s < \pi/2$이므로 $d_1(s) = s$이고
$$
\begin{aligned}
&|d_1(\pi/2) - \pi/2| \\
&\quad \le |d_1(\pi/2) - s| + |s - \pi/2| \\
&\quad < \varepsilon + \varepsilon = 2\varepsilon
\end{aligned}
$$
이다. 모든 양수 $\varepsilon$에서 이렇게 되므로 $d_1(\pi/2) = \pi/2$이다. 그러나 $d$의 값은 $S$에 있으므로 $|d_1(\pi/2)| < \pi/2$이어야 하고, 이것은 모순이다. 같은 방법으로 $I'$에는 $-\pi/2$ 이하인 원소도 없다. 따라서 $I' \subseteq (-\pi/2, \pi/2)$이다.

(ii): (3)의 (ii)에 의해 $c$가 측지선인 것은 정확히 $-r\sin\beta = 0$, 곧 $\sin\beta = 0$일 때이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 이것은 $\beta \in \pi\mathbb{Z}$와 같고, $|\beta| < \pi/2$인 $\pi\mathbb{Z}$의 원소는 $0$뿐이다([[definition-of-pi|원주율의 정의]]의 (1)에 의해 $\pi > 0$이다). 적도의 정의역은 $\mathbb{R}$이므로 최대 측지선의 정의의 (b)가 성립하고, $c(t_0) = (0, \omega t_0 + b)$, $c'(t_0) = (0, \omega)$이다.

**(5)** 회전면의 (5)의 (iv)에 의해 원환면은 $I = \mathbb{R}$ 위의 $\alpha(s) = (R + r\cos s,\ r\sin s)$의 회전면이다. 코사인과 사인의 도함수에 의해 $\alpha'(s) = (-r\sin s,\ r\cos s)$이므로 $\alpha_1'(s) = -r\sin s$이고 $\lVert \alpha'(s) \rVert^2 = r^2$이다. (3)의 (ii)에 의해 위선이 측지선인 것은 정확히 $\sin s_0 = 0$일 때이고, 삼각함수의 주기성의 (5)에 의해 이것은 $s_0 \in \pi\mathbb{Z}$와 같다. (3)의 (i)에 의해 경선은 측지선이고, 정의역이 $\mathbb{R}$이므로 최대 측지선의 정의의 (b)가 성립하며, $c(t_0) = (t_0, b)$, $c'(t_0) = (1, 0)$이다.
:::

## 예시와 반례

:::example[원환면의 세 위선]
$0 < r < R$인 원환면에서 (5)를 $s_0 = 0$, $\pi$, $\pi/2$에 쓴다. $s_0 = 0$이면 위선 $(0, t)$는 축까지의 거리가 $R + r$인 가장 바깥의 원이고, $s_0 = \pi$이면 $(\pi, t)$는 거리가 $R - r$인 가장 안쪽의 원이다. 둘 다 $\pi\mathbb{Z}$에 들므로 측지선이다. $s_0 = \pi/2$이면 $(\pi/2, t)$는 원환면의 꼭대기를 도는 반지름 $R$인 원이고, [[definition-of-pi|원주율의 정의]]의 (3)의 (i)에 의해 $\sin(\pi/2) > 0$이므로 $\pi/2 \notin \pi\mathbb{Z}$이고 측지선이 아니다.
:::

:::counterexample[속력이 일정하지 않은 경선]
(3)의 (i)이 말하듯 경선이 측지선인지는 매개변수가 생성 곡선을 따라가는 빠르기에 달려 있고, 그 빠르기가 일정하지 않으면 측지선이 아니다. $I = (0, \infty)$ 위의 $\alpha(s) = (s, s^2)$은 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 $\alpha_1 > 0$이며, 그 회전면은 포물면 $(p_1\cos p_2,\ p_1\sin p_2,\ p_1^2)$이다. $\alpha'(s) = (1, 2s)$이므로 $\lVert \alpha'(s) \rVert^2 = 1 + 4s^2$이고, 이 함수는 $J = (1, 2)$에서 $1.5$와 $1.25$의 값이 각각 $10$과 $7.25$로 다르므로 상수함수가 아니다. 따라서 (3)의 (i)에 의해 경선 $c(t) = (t, 0)$, $c : (1, 2) \to \mathbb{R}^2$는 측지선이 아니다.
:::

## 확인 질문

:::check[원뿔 α(s) = (s, s), s > 0 의 회전면에서 어떤 경선과 위선이 측지선인가?]
회전면의 (5)의 (iii)의 원뿔입니다. $\alpha'(s) = (1, 1)$이므로 $\lVert \alpha' \rVert^2 = 2$가 상수이고, (3)의 (i)에 의해 모든 경선 $(t, b)$가 측지선입니다. $\alpha_1'(s) = 1 \ne 0$이므로 (3)의 (ii)에 의해 $\omega \ne 0$인 위선 $(s_0, \omega t + b)$는 어느 것도 측지선이 아닙니다.
:::

:::check[(3)의 (ii)에서 ω ≠ 0 을 가정하는 까닭은 무엇인가?]
$\omega = 0$이면 $c$는 값이 늘 $(s_0, b)$인 상수 곡선이고, [[geodesic-on-a-parametrized-surface|측지선]]의 (2)의 (i)에 의해 $\alpha_1'(s_0)$와 상관없이 측지선입니다. 그래서 $\alpha_1'(s_0) \ne 0$이면 "정확히 $\alpha_1'(s_0) = 0$일 때"라는 동치가 깨집니다. 계산에서도 첫째 수 $-\alpha_1\alpha_1'\omega^2$이 $\omega = 0$이면 늘 $0$입니다.
:::
