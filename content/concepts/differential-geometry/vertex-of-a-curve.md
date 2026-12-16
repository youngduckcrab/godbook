---
title: 곡선의 꼭짓점
title_en: Vertices of a Plane Curve
aliases: [꼭짓점, 평면 곡선의 꼭짓점, vertex of a curve, vertex]
kind: definition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "3번 연속미분가능한 정칙 평면 곡선 γ 의 부호 곡률은 연속미분가능하고, 그 도함수가 0 이 되는 매개변수 t 를 γ 의 꼭짓점이라 한다. 꼭짓점은 점이 아니라 매개변수의 값이다. 다시 매기기가 꼭짓점을 꼭짓점으로 옮긴다는 것, 부호 곡률이 극값을 갖는 안쪽 점은 꼭짓점이라는 것, 주기 곡선에는 한 주기마다 꼭짓점이 둘 이상 있다는 것, 부호 곡률이 상수인 것은 모든 점이 꼭짓점일 때라는 것을 진술하고, 리마송의 꼭짓점이 한 주기에 둘뿐임을 계산한다."
requires: [real-number-arithmetic, order-properties-of-reals, cosine-and-sine, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, interval, periodic-function, extreme-value-theorem, interior-extremum, derivative, chain-rule, derivative-and-monotonicity, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, circle-curve, periodic-curve, signed-curvature, fundamental-theorem-of-plane-curves, examples-of-rotation-index]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "7 Supporting curves, B Supporting curves, p.65, supporting-curves.tex:66–69; F Four-vertex theorem, p.71, supporting-curves.tex:415–417, 425"
    checked: original
    note: "출처는 매끄러운 평면 곡선 γ 가 s 에서 vertex 를 갖는다는 것을 부호 곡률 함수가 s 에서 임계, 곧 부호 곡률의 도함수가 s 에서 0 일 때로 정의하고, γ 가 단순이면 점 p = γ(s) 를 γ 의 vertex 라 할 수도 있다고 덧붙인다(p.65). 이 항목은 출처의 첫 정의처럼 꼭짓점을 매개변수 s 의 이름으로 두고, 점의 이름으로는 쓰지 않는다. 출처의 smooth 는 무한 번 미분가능이고 이 항목은 3번 연속미분가능만 요구한다. F 절(p.71)은 vertex 가 부호 곡률의 임계점이므로 부호 곡률의 극소점이나 극대점은 모두 vertex 이고 원의 모든 점이 vertex 라고 적는다. (2)와 (4)의 원에 대한 문장이 이것이다. 같은 쪽의 'Evidently, any closed smooth curve has at least two vertices --- where the minimum and the maximum of the curvature are attained'는 (3)의 (ii)에 해당한다. 같은 쪽의 그림 설명은 자기 자신과 한 번 만나고 꼭짓점이 정확히 둘인 곡선을 보이는데, 그림의 곡선은 큰 고리 안에 작은 고리가 있는 모양이다. 예 '같은 점을 두 번 지나는 곡선에서는 시각마다 따로 센다'의 리마송도 그런 모양이다."
  - ref: deturck-four-vertex-theorem
    loc: "Abstract, p.1; I. Why is the Four Vertex Theorem true?, 1. A simple construction, p.3"
    checked: original
    note: "초록은 vertex 를 곡률이 극대나 극소가 되는 점(points where the curvature has a local maximum or local minimum)으로 설명한다. 이 항목의 정의(도함수가 0)는 출처 Petrunin 의 정의를 따른 것이고, 극대나 극소가 되는 안쪽 점이 꼭짓점이라는 것은 (2)이다. 예 '같은 점을 두 번 지나는 곡선에서는 시각마다 따로 센다'의 리마송은 1. A simple construction(p.3)의 극좌표 곡선 r = −1 − 2 sin θ 를 회전한 것과 같은 곡선이고, 그 글은 곡률의 최솟값 5/9 와 최댓값 3 을 적는다. (5)의 k_γ(0) = 5/9, k_γ(π) = 3 이 같은 두 값이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 네 꼭짓점 정리 증명을 통독했다"
updated: 2026-12-16
---

:::statement
구간은 [[interval]]의 것이고, 정칙 곡선은 [[regular-curve|정칙 곡선과 단위 접벡터]], $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 부호 곡률 $k_\gamma$는 [[signed-curvature|부호 곡률]], 가역 다시 매기기와 방향은 [[regular-reparametrization|정칙 곡선의 다시 매기기]], $L$-주기 곡선은 [[periodic-curve|주기 곡선]]의 것이다. 실함수의 $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이고, 극대와 극소는 [[interior-extremum|극값과 미분계수]], 최댓값과 최솟값을 갖는다는 말은 [[extreme-value-theorem|최대·최소 정리]]의 것이다.

아래에서 $I$는 구간이고 $\gamma : I \to \mathbb{R}^2$는 $3$번 연속미분가능한 정칙 곡선이다. [[signed-curvature|부호 곡률]]의 (3)에 의해 $k_\gamma : I \to \mathbb{R}$는 $1$번 연속미분가능하고, 그 도함수를 $k_\gamma'$이라 쓴다.

**꼭짓점.** $k_\gamma'(t) = 0$인 $t \in I$를 $\gamma$의 **꼭짓점**(vertex)이라 한다. 꼭짓점은 매개변수 $t$의 이름이고 점 $\gamma(t)$의 이름이 아니다. 그래프의 꼭짓점, 닫힌 삼각형의 꼭짓점과 다른 말이다.

다음이 성립한다.

1. (다시 매기기) $K$가 구간이고 $h : K \to I$가 $3$번 연속미분가능한 가역 다시 매기기라 하자. 그러면 $\gamma \circ h$는 $3$번 연속미분가능한 정칙 곡선이고, $h$가 방향을 지키면 모든 $s \in K$에서 $k_{\gamma \circ h}'(s) = k_\gamma'(h(s))\,h'(s)$이며, $h$가 방향을 뒤집으면 $k_{\gamma \circ h}'(s) = -k_\gamma'(h(s))\,h'(s)$이다. 따라서 $s \in K$가 $\gamma \circ h$의 꼭짓점인 것은 정확히 $h(s)$가 $\gamma$의 꼭짓점일 때이다.
2. (극값) $t \in I$이고 $a < t < b$인 $I$의 원소 $a$, $b$가 있다고 하자. $k_\gamma$가 $t$에서 극대이거나 극소이면 $t$는 $\gamma$의 꼭짓점이다. 특히 $k_\gamma$가 $t$에서 최댓값이나 최솟값을 가지면 그렇다.
3. (주기 곡선) $I = \mathbb{R}$이고 $\gamma$가 $L$-주기 곡선이라 하자($L > 0$).
   - (i) $k_\gamma$와 $k_\gamma'$은 $L$-주기 실함수이다. 따라서 $t$가 꼭짓점이면 모든 정수 $j$에서 $t + jL$도 꼭짓점이다.
   - (ii) $k_\gamma$가 최댓값을 갖는 실수와 최솟값을 갖는 실수가 있고, 그런 실수는 모두 꼭짓점이다. 모든 실수 $a$에서 $[a, a + L)$에는 서로 다른 꼭짓점이 둘 이상 있다.
4. (부호 곡률이 상수인 곡선) $k_\gamma$가 상수함수인 것은 정확히 $I$의 모든 원소가 $\gamma$의 꼭짓점일 때이다. 특히 $p \in \mathbb{R}^2$, $r > 0$이면 원 곡선 $\tilde{c}_{p,r}$([[circle-curve|원 곡선]])의 모든 실수는 꼭짓점이다.
5. (리마송) $\gamma(t) = \bigl((1 + 2\cos t)\cos t,\ (1 + 2\cos t)\sin t\bigr)$로 정한 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$는 $3$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고, 모든 실수 $t$에서
   $$
   k_\gamma'(t) = \frac{12(2 + \cos t)\sin t}{(5 + 4\cos t)^{5/2}}
   $$
   이다. 따라서 $k_\gamma'(t)$의 부호는 $\sin t$의 부호와 같고, $\gamma$의 꼭짓점은 정확히 $\pi\mathbb{Z}$의 원소이며, $[0, 2\pi)$에 있는 꼭짓점은 $0$과 $\pi$ 둘뿐이다. $k_\gamma(0) = 5/9$는 $k_\gamma$의 최솟값이고 $k_\gamma(\pi) = 3$은 최댓값이다.
:::

:::english
Let $I$ be an interval and $\gamma : I \to \mathbb{R}^2$ a three times continuously differentiable regular curve; then its signed curvature $k_\gamma$ is continuously differentiable. A parameter $t \in I$ with $k_\gamma'(t) = 0$ is a **vertex** of $\gamma$. A vertex is a value of the parameter, not a point of the plane.

1. (Reparametrization) If $h : K \to I$ is a three times continuously differentiable invertible reparametrization, then $k_{\gamma \circ h}'(s) = \pm k_\gamma'(h(s))\,h'(s)$ (the sign $+$ when $h$ preserves orientation), so $s$ is a vertex of $\gamma \circ h$ exactly when $h(s)$ is a vertex of $\gamma$.
2. (Extrema) A point $t$ strictly inside $I$ at which $k_\gamma$ has a relative maximum or minimum is a vertex; in particular a point where $k_\gamma$ attains its maximum or minimum.
3. (Periodic curves) If $I = \mathbb{R}$ and $\gamma$ is $L$-periodic, then $k_\gamma$ and $k_\gamma'$ are $L$-periodic, so $t + jL$ is a vertex whenever $t$ is; $k_\gamma$ attains a maximum and a minimum, at vertices, and every $[a, a + L)$ contains at least two distinct vertices.
4. (Constant curvature) $k_\gamma$ is constant exactly when every point of $I$ is a vertex; in particular every real number is a vertex of the circle curve $\tilde{c}_{p,r}$.
5. (Limaçon) For $\gamma(t) = ((1 + 2\cos t)\cos t, (1 + 2\cos t)\sin t)$, $k_\gamma'(t) = 12(2 + \cos t)\sin t\,(5 + 4\cos t)^{-5/2}$; the vertices are exactly the elements of $\pi\mathbb{Z}$, only $0$ and $\pi$ lie in $[0, 2\pi)$, and $k_\gamma(0) = 5/9$ and $k_\gamma(\pi) = 3$ are the minimum and the maximum of $k_\gamma$.
:::

## 직관

꼭짓점은 부호 곡률이 잠깐 멈추는 시각이다. 곡선을 따라 움직이며 핸들을 꺾는 정도를 재면, 꼭짓점인 순간에는 꺾는 정도가 세지는 빠르기도 약해지는 빠르기도 $0$이다. 구간의 끝점이 아닌 시각에서 부호 곡률이 가장 크거나 가장 작으면 그 시각이 꼭짓점이다((2)). 끝점에서는 그렇지 않을 수 있다. [[fundamental-theorem-of-plane-curves|평면 곡선의 기본정리]]의 (1)에 의해 $[0, 1]$ 위의 $3$번 연속미분가능한 정칙 곡선으로서 모든 $t$에서 부호 곡률이 $t$인 것이 있고, 그 곡선의 부호 곡률은 끝점 $1$에서 가장 크지만 그 도함수의 $1$에서의 값은 $1$이다.

꼭짓점을 점이 아니라 매개변수로 정의하는 까닭은, 단순하지 않은 곡선에서는 같은 점을 두 번 지나는 두 시각에서 부호 곡률의 도함수가 다를 수 있기 때문이다(아래 리마송의 예). 한 주기 동안 꼭짓점을 셀 때도 매개변수의 값을 센다. 주기 곡선에서는 $t$와 $t + L$이 같은 시각을 한 주기 뒤에 다시 지나는 것이므로, 한 주기 $[a, a + L)$ 안에서 센다((3)).

다시 매기면 부호 곡률은 그대로이거나 부호만 바뀌고 시각의 눈금만 바뀌므로, 꼭짓점은 꼭짓점으로 옮겨진다((1)). 방향을 뒤집어 다시 매기면 부호 곡률의 최댓점과 최솟점이 맞바뀌지만 꼭짓점이라는 것은 그대로이다.

## 증명

:::idea
(1)은 다시 매긴 곡선의 부호 곡률의 공식과 연쇄법칙이다. (2)는 극값을 갖는 안쪽 점에서 도함수가 $0$이라는 것이다. (3)은 주기함수의 최댓값과 최솟값에 (2)를 쓰고, (4)는 도함수가 $0$인 함수가 상수라는 것이다. (5)는 부호 곡률의 식을 미분하는 계산이다.
:::

:::proof
**(1).** [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (2)의 (i)을 $k = 3$에 쓰면 $\gamma \circ h$는 $3$번 연속미분가능한 정칙 곡선이다. $h$는 $2$번 연속미분가능한 가역 다시 매기기이기도 하므로 [[signed-curvature|부호 곡률]]의 (4)에 의해, $h$가 방향을 지키면 모든 $s \in K$에서 $k_{\gamma \circ h}(s) = k_\gamma(h(s))$이다. $k_\gamma$와 $h$는 미분가능하므로 [[chain-rule|연쇄법칙]]의 (2)에 의해 $k_{\gamma \circ h}'(s) = k_\gamma'(h(s))\,h'(s)$이다. $h$가 방향을 뒤집으면 $k_{\gamma \circ h}(s) = -k_\gamma(h(s))$이므로 같은 방법으로 $k_{\gamma \circ h}'(s) = -k_\gamma'(h(s))\,h'(s)$이다. 가역 다시 매기기의 정의에서 $h'(s) \ne 0$이므로, 두 경우 모두 $k_{\gamma \circ h}'(s) = 0$인 것은 정확히 $k_\gamma'(h(s)) = 0$일 때이다.

**(2).** $k_\gamma$는 $t$에서 미분가능하므로 [[interior-extremum|극값과 미분계수]]의 (3)에 의해 $k_\gamma'(t) = 0$이다. 최댓값이나 최솟값을 가지면 같은 항목의 (1)에 의해 극대이거나 극소이다.

**(3).** (i) [[periodic-curve|주기 곡선]]의 (2)에 의해 $\gamma'$과 $\gamma''$은 $L$-주기 곡선이다. 부호 곡률의 정의에서 $k_\gamma(t)$는 $\gamma'(t)$와 $\gamma''(t)$만으로 정해지므로 모든 실수 $t$에서 $k_\gamma(t + L) = k_\gamma(t)$이다. $t$에서의 값이 $k_\gamma(t + L)$인 함수는 연쇄법칙의 (2)와 [[derivative|미분]]의 (1)에 의해 미분가능하고 그 도함수의 $t$에서의 값은 $k_\gamma'(t + L)$이다. 이 함수는 $k_\gamma$와 같으므로 모든 $t$에서 $k_\gamma'(t + L) = k_\gamma'(t)$이다. 따라서 $k_\gamma'$은 $L$-주기이고, [[periodic-function|주기함수]]의 (2)에 의해 모든 정수 $j$에서 $k_\gamma'(t + jL) = k_\gamma'(t)$이다.

(ii) $k_\gamma$는 연속인 $L$-주기 실함수이므로 주기함수의 (6)에 의해 최댓값을 갖는 실수와 최솟값을 갖는 실수가 있다. $\mathbb{R}$의 모든 원소 $t$에는 $t - 1 < t < t + 1$인 $\mathbb{R}$의 원소가 있으므로 (2)에 의해 그런 실수는 모두 꼭짓점이다.

$a$가 실수라 하자. $k_\gamma$가 최댓값을 갖는 실수 $c$와 최솟값을 갖는 실수 $d$를 잡는다. 주기함수의 (4)의 (i)에 의해 $c - kL \in [a, a + L)$인 정수 $k$가 있고, (i)에 의해 $c - kL$에서도 $k_\gamma$는 최댓값을 가지므로 꼭짓점이다. 같은 방법으로 $k_\gamma$가 최솟값을 갖는 꼭짓점 $d' \in [a, a + L)$가 있다. $k_\gamma(c) \ne k_\gamma(d)$이면 $c - kL \ne d'$이므로 서로 다른 꼭짓점이 둘 있다. $k_\gamma(c) = k_\gamma(d)$이면 모든 $t$에서 $k_\gamma(d) \le k_\gamma(t) \le k_\gamma(c)$이므로 $k_\gamma$는 상수함수이고, (4)에 의해 $[a, a + L)$의 서로 다른 원소 $a$와 $a + L/2$가 꼭짓점이다.

**(4).** $k_\gamma$가 상수함수이면 [[derivative|미분]]의 (1)에 의해 모든 $t$에서 $k_\gamma'(t) = 0$이다. 거꾸로 모든 $t$에서 $k_\gamma'(t) = 0$이면 [[derivative-and-monotonicity|도함수와 단조성]]의 (1)에 의해 $k_\gamma$는 상수함수이다. 원 곡선 $\tilde{c}_{p,r}$는 [[periodic-curve|주기 곡선]]의 (7)에 의해 $3$번 연속미분가능한 정칙 곡선이고 [[signed-curvature|부호 곡률]]의 (6)의 (i)에 의해 부호 곡률이 늘 $1/r$이므로 모든 실수가 꼭짓점이다.

**(5).** [[examples-of-rotation-index|회전 지수의 예]]의 (6)에 의해 $\gamma$는 모든 $k$에서 $k$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고 모든 $t$에서 $k_\gamma(t) = (9 + 6\cos t)(5 + 4\cos t)^{-3/2}$이며 $5/9 \le k_\gamma(t) \le 3$이다. $5 + 4\cos t \ge 1 > 0$이므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (6)에 의해 $t$에서의 값이 $(5 + 4\cos t)^{-3/2}$인 함수의 도함수는 $-\tfrac{3}{2}(5 + 4\cos t)^{-5/2}(-4\sin t) = 6\sin t\,(5 + 4\cos t)^{-5/2}$이다([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)). 곱의 미분으로
$$
\begin{aligned}
k_\gamma'(t) &= (5 + 4\cos t)^{-5/2} \\
&\quad \cdot \bigl(-6\sin t\,(5 + 4\cos t) \\
&\qquad + 6(9 + 6\cos t)\sin t\bigr) \\
&= \frac{(24 + 12\cos t)\sin t}{(5 + 4\cos t)^{5/2}}
\end{aligned}
$$
이고 $24 + 12\cos t = 12(2 + \cos t)$이다. $2 + \cos t \ge 1 > 0$이고 분모가 양수이므로 $k_\gamma'(t)$의 부호는 $\sin t$의 부호와 같다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $\sin t = 0$인 것은 정확히 $t \in \pi\mathbb{Z}$일 때이다. $j\pi \in [0, 2\pi)$인 정수 $j$는 $0 \le j < 2$이므로 $j = 0, 1$뿐이다. 끝으로 $k_\gamma(0) = 15 \cdot 9^{-3/2} = 15/27 = 5/9$이고 $k_\gamma(\pi) = 3 \cdot 1^{-3/2} = 3$이므로, $5/9 \le k_\gamma \le 3$에서 이 둘이 최솟값과 최댓값이다.
:::

## 예시와 반례

:::example[직선의 모든 매개변수는 꼭짓점이다]
$p$, $w \in \mathbb{R}^2$이고 $w \ne 0_{\mathbb{R}^2}$이면 $t$에서의 값이 $p + tw$인 곡선 $\mathbb{R} \to \mathbb{R}^2$의 부호 곡률은 [[signed-curvature|부호 곡률]]의 (6)의 (ii)에 의해 늘 $0$이다. 성분이 일차함수이므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)에 의해 이 곡선은 $3$번 연속미분가능하고, (4)에 의해 모든 실수가 꼭짓점이다.
:::

:::example[같은 점을 두 번 지나는 곡선에서는 시각마다 따로 센다]
(5)의 리마송은 [[examples-of-rotation-index|회전 지수의 예]]의 (6)에 의해 $\gamma(2\pi/3) = \gamma(4\pi/3) = 0_{\mathbb{R}^2}$이다. 같은 항목의 식 $k_\gamma(t) = (9 + 6\cos t)(5 + 4\cos t)^{-3/2}$에서 $\cos(2\pi/3) = \cos(4\pi/3) = -1/2$이므로 두 시각의 부호 곡률은 $(9 - 3)/(5 - 2)^{3/2} = 2/\sqrt{3}$으로 같다. 그러나 (5)의 식과 [[cosine-and-sine|코사인과 사인]]의 (3)에 의해 모든 $t$에서 $k_\gamma'(-t) = -k_\gamma'(t)$이고, (3)의 (i)에 의해 $k_\gamma'$은 $2\pi$-주기이므로 $k_\gamma'(4\pi/3) = k_\gamma'(-2\pi/3) = -k_\gamma'(2\pi/3)$이다. $0 < 2/3 < 1$이므로 $2\pi/3 \notin \pi\mathbb{Z}$이고, (5)에 의해 $k_\gamma'(2\pi/3) \ne 0$이다. 같은 점을 지나는 두 시각에서 부호 곡률은 같아도 그 변화는 반대 부호이고, 둘 다 꼭짓점이 아니다.
:::

## 역사와 맥락

Petrunin 과 Zamora Barrera 의 *What is differential geometry: curves and surfaces* 는 매끄러운 평면 곡선이 매개변수 $s$에서 꼭짓점을 갖는다는 것을 부호 곡률의 도함수가 $s$에서 $0$이라는 것으로 정의하고, 곡선이 단순일 때는 점 $\gamma(s)$를 꼭짓점이라 불러도 된다고 적는다. 같은 책은 원의 모든 점이 꼭짓점이고, 닫힌 곡선에는 부호 곡률이 가장 큰 곳과 가장 작은 곳에 꼭짓점이 적어도 둘 있다고 적는다. DeTurck, Gluck, Pomerleano, Vick 의 해설은 꼭짓점을 곡률이 극대나 극소가 되는 점으로 설명한다.

## 확인 질문

:::check[$3$번 연속미분가능한 정칙 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$에 대하여 $t$에서의 값이 $\gamma(-t)$인 곡선의 꼭짓점은?]
$t$에서의 값이 $-t$인 함수 $h : \mathbb{R} \to \mathbb{R}$는 $3$번 연속미분가능한 가역 다시 매기기이고 방향을 뒤집는다. (1)에 의해 $s$가 $\gamma \circ h$의 꼭짓점인 것은 정확히 $-s$가 $\gamma$의 꼭짓점일 때이다.
:::

:::check[$3$번 연속미분가능한 $L$-주기 정칙 곡선의 부호 곡률이 상수가 아니면, 부호 곡률이 최댓값을 갖는 꼭짓점과 최솟값을 갖는 꼭짓점이 같을 수 있는가?]
같을 수 없다. 한 점에서 최댓값과 최솟값을 함께 가지면 모든 $t$에서 최솟값 $\le k_\gamma(t) \le$ 최댓값이 같은 수가 되어 부호 곡률이 상수함수가 된다. 그래서 (3)의 (ii)의 두 꼭짓점은 서로 다르다.
:::
