---
title: 꼭짓점의 예
title_en: Examples of Vertices
aliases: [꼭짓점이 넷인 타원, 꼭짓점이 여섯인 곡선, examples of vertices, vertices of an ellipse]
kind: proposition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "원은 모든 매개변수가 꼭짓점이고, 축이 다른 타원은 한 주기에 꼭짓점이 정확히 넷이며, 리마송은 부호 곡률이 늘 양수인데도 꼭짓점이 한 주기에 둘이다. 부호 곡률이 1/(2 + cos 3φ) 인 강볼록 곡선을 식으로 만들면 꼭짓점이 한 주기에 여섯이다."
requires: [real-number-arithmetic, order-properties-of-reals, cosine-and-sine, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, derivative-rules, chain-rule, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, circle-curve, periodic-curve, signed-curvature, angle-function-of-plane-curve, rotation-index, examples-of-rotation-index, strictly-convex-periodic-curve, vertex-of-a-curve, four-vertex-theorem-for-strictly-convex-curves]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "7 Supporting curves, F Four-vertex theorem, p.71, supporting-curves.tex:405–417, 425–428"
    checked: original
    note: "출처 p.71 의 그림은 꼭짓점을 표시한 두 곡선을 보이고, 본문은 첫째 곡선이 자기 자신과 한 번 만나고 꼭짓점이 정확히 둘이며 둘째 곡선은 자기 자신과 만나지 않고 꼭짓점이 정확히 넷이라고 적는다. (3)의 리마송이 첫째 곡선과, (2)의 타원이 둘째 곡선과 같은 모양이다. 같은 쪽은 원의 모든 점이 꼭짓점이라고 적는다((1)과 예시 '원에서는 한 주기의 꼭짓점이 유한 개가 아니다')."
  - ref: deturck-four-vertex-theorem
    loc: "I. Why is the Four Vertex Theorem true?, 1. A simple construction, p.3; III. The converse in the case of strictly positive curvature, 4. Basic idea of the proof for strictly positive curvature, p.9; 20. Extensions and generalizations of the Four Vertex Theorem, (2), p.33"
    checked: original
    note: "1절(p.3)은 극좌표 r = −1 − 2 sin θ 의 곡선의 곡률이 가장 큰 고리의 아래에서 최솟값 5/9, 작은 고리의 아래에서 최댓값 3 을 갖고 그 사이에서 단조라고 적는다. (3)의 리마송이 이 곡선을 회전한 것이고 같은 두 값을 갖는다. 4절(p.9)은 양수인 곡률 함수 κ 가 주어지면 접선의 기울기각 θ 를 매개변수로 하여 α(θ) = ∫_0^θ (cos θ, sin θ) dθ / κ(θ) 로 곡선을 만든다. (4)의 곡선 β 가 같은 발상으로 κ(φ) = 1/(2 + cos 3φ) 에서 만든 곡선이다. 20절의 (2)(p.33)는 핑칼(Pinkall)이 어떤 회전 지수에 대해서도 꼭짓점이 둘뿐인 닫힌 곡선이 있다고 지적했다고 적는다. (3)의 리마송이 회전 지수 2 에서 그런 곡선이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 네 꼭짓점 정리 증명을 통독했다"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^2$에는 표준내적과 그 노름을 준다. 원 곡선 $\tilde{c}_{p,r}$는 [[circle-curve|원 곡선]], 부호 곡률 $k_\gamma$는 [[signed-curvature|부호 곡률]], 각 함수는 [[angle-function-of-plane-curve|평면 곡선의 각 함수]], 회전 지수는 [[rotation-index|회전 지수]], 강볼록 $L$-주기 곡선은 [[strictly-convex-periodic-curve|강볼록 주기 곡선]], 꼭짓점과 $k_\gamma'$은 [[vertex-of-a-curve|곡선의 꼭짓점]]의 것이다.

1. (원) $p \in \mathbb{R}^2$이고 $r > 0$이면 $\tilde{c}_{p,r}$는 $3$번 연속미분가능한 강볼록 $2\pi$-주기 곡선이고, 부호 곡률은 늘 $1/r$이며, 모든 실수가 꼭짓점이다.
2. (타원) $a > b > 0$이고 $\gamma(t) = (a\cos t, b\sin t)$라 하자.
   - (i) $\gamma$는 $3$번 연속미분가능한 강볼록 $2\pi$-주기 곡선이다.
   - (ii) $D(t) = a^2\sin^2 t + b^2\cos^2 t$로 두면 모든 실수 $t$에서 $b^2 \le D(t) \le a^2$이고
     $$
     \begin{aligned}
     &k_\gamma'(t) \\
     &\quad = -\frac{3ab(a^2 - b^2)\sin 2t}{2D(t)^{5/2}}
     \end{aligned}
     $$
     이다.
   - (iii) $\gamma$의 꼭짓점은 정확히 $(\pi/2)\mathbb{Z}$의 원소이고, $[0, 2\pi)$에 있는 꼭짓점은 $0$, $\pi/2$, $\pi$, $3\pi/2$ 넷뿐이다. $k_\gamma(0) = a/b^2$는 $k_\gamma$의 최댓값이고 $k_\gamma(\pi/2) = b/a^2$는 최솟값이다.
   - (iv) $t_1 = -\pi/4$, $t_2 = \pi/4$, $t_3 = 3\pi/4$, $t_4 = 5\pi/4$이면 $t_1 < t_2 < t_3 < t_4 < t_1 + 2\pi$이고 $0 < k_\gamma'(t_1)$, $k_\gamma'(t_2) < 0$, $0 < k_\gamma'(t_3)$, $k_\gamma'(t_4) < 0$이다.
3. (리마송) $\gamma(t) = \bigl((1 + 2\cos t)\cos t,\ (1 + 2\cos t)\sin t\bigr)$이면 $\gamma$는 부호 곡률이 늘 양수인 $3$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고, 주기 $2\pi$에 대한 회전 지수는 $2$이며, $[0, 2\pi)$에 있는 꼭짓점은 $0$과 $\pi$ 둘뿐이다. 따라서 $\gamma$는 강볼록 $2\pi$-주기 곡선이 아니다.
4. (꼭짓점이 여섯인 강볼록 곡선) 모든 실수 $\varphi$에서
   $$
   \begin{aligned}
   \beta_1(\varphi) &= 2\sin\varphi + \tfrac{1}{8}\sin 4\varphi \\
   &\quad + \tfrac{1}{4}\sin 2\varphi, \\
   \beta_2(\varphi) &= -2\cos\varphi - \tfrac{1}{8}\cos 4\varphi \\
   &\quad + \tfrac{1}{4}\cos 2\varphi
   \end{aligned}
   $$
   인 곡선 $\beta = (\beta_1, \beta_2) : \mathbb{R} \to \mathbb{R}^2$를 생각하자.
   - (i) 모든 실수 $\varphi$에서 $\beta'(\varphi) = (2 + \cos 3\varphi)(\cos\varphi, \sin\varphi)$이다.
   - (ii) $\beta$는 $3$번 연속미분가능한 강볼록 $2\pi$-주기 곡선이고, 모든 실수 $\varphi$에서
     $$
     \begin{aligned}
     k_\beta(\varphi) &= \frac{1}{2 + \cos 3\varphi}, \\
     k_\beta'(\varphi) &= \frac{3\sin 3\varphi}{(2 + \cos 3\varphi)^2}
     \end{aligned}
     $$
     이다.
   - (iii) $\beta$의 꼭짓점은 정확히 $(\pi/3)\mathbb{Z}$의 원소이고, $[0, 2\pi)$에 있는 꼭짓점은 $0$, $\pi/3$, $2\pi/3$, $\pi$, $4\pi/3$, $5\pi/3$ 여섯이다.
:::

:::english
1. (Circle) For $p \in \mathbb{R}^2$ and $r > 0$, $\tilde{c}_{p,r}$ is a three times continuously differentiable strictly convex $2\pi$-periodic curve with signed curvature $1/r$, and every real number is a vertex.
2. (Ellipse) Let $a > b > 0$ and $\gamma(t) = (a\cos t, b\sin t)$. Then $\gamma$ is a three times continuously differentiable strictly convex $2\pi$-periodic curve; with $D = a^2\sin^2 t + b^2\cos^2 t$ we have $b^2 \le D \le a^2$ and $k_\gamma' = -3ab(a^2 - b^2)\sin 2t/(2D^{5/2})$. Its vertices are exactly the elements of $(\pi/2)\mathbb{Z}$, so $[0, 2\pi)$ contains exactly four of them; $k_\gamma(0) = a/b^2$ is the maximum and $k_\gamma(\pi/2) = b/a^2$ the minimum. The signs of $k_\gamma'$ at $-\pi/4$, $\pi/4$, $3\pi/4$, $5\pi/4$ are $+, -, +, -$.
3. (Limaçon) The limaçon $\gamma(t) = ((1 + 2\cos t)\cos t, (1 + 2\cos t)\sin t)$ has positive signed curvature and rotation index $2$, and $[0, 2\pi)$ contains only two vertices, $0$ and $\pi$. It is not strictly convex.
4. (A strictly convex curve with six vertices) For the curve $\beta$ above, $\beta' = (2 + \cos 3\varphi)(\cos\varphi, \sin\varphi)$; $\beta$ is a three times continuously differentiable strictly convex $2\pi$-periodic curve with $k_\beta = 1/(2 + \cos 3\varphi)$ and $k_\beta' = 3\sin 3\varphi/(2 + \cos 3\varphi)^2$; its vertices are exactly the elements of $(\pi/3)\mathbb{Z}$, six in each $[0, 2\pi)$.
:::

## 직관

[[four-vertex-theorem-for-strictly-convex-curves|강볼록 곡선의 네 꼭짓점 정리]]는 강볼록 곡선의 꼭짓점이 한 주기에 넷 이상이라고 말한다. 이 항목의 예들은 그 정리의 가정과 결론이 어디까지 맞는지 보여 준다. 타원은 꼭짓점이 정확히 넷이라 "넷"을 더 늘릴 수 없고, 리마송은 부호 곡률이 늘 양수여도 회전 지수가 $2$이면 꼭짓점이 둘뿐일 수 있음을 보이며, (4)의 곡선은 강볼록 곡선의 꼭짓점이 넷보다 많을 수 있음을 보인다.

(4)의 곡선은 접선의 각이 매개변수와 같아지도록 만들었다. 단위 접벡터가 $(\cos\varphi, \sin\varphi)$이고 속력이 $2 + \cos 3\varphi$이면 [[angle-function-of-plane-curve|평면 곡선의 각 함수]]의 (4)의 (i)에서 부호 곡률은 속력의 역수이다. 그래서 속력의 식만 고르면 부호 곡률이 정해지고, $\beta'$을 적분해 $\beta$를 얻는다. 곡선이 닫히는 것은 $(2 + \cos 3\varphi)(\cos\varphi, \sin\varphi)$의 한 주기 적분이 $0$이기 때문이다.

## 증명

:::idea
(1)과 (3)은 앞 항목들의 진술을 모은다. (2)는 [[examples-of-rotation-index|회전 지수의 예]]의 (4)의 부호 곡률을 미분하고 $\sin 2t$의 부호를 특수값으로 읽는다. (4)는 덧셈정리로 $\beta'$을 계산하고, 매개변수 자체가 각 함수라는 것에서 부호 곡률과 회전 지수를 읽는다.
:::

:::proof
**(1).** [[examples-of-rotation-index|회전 지수의 예]]의 (3)에 의해 $\tilde{c}_{p,r}$는 모든 $k$에서 $k$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고 주기 $2\pi$에 대한 회전 지수는 $1$이다. [[signed-curvature|부호 곡률]]의 (6)의 (i)에 의해 부호 곡률은 늘 $1/r > 0$이다. 따라서 강볼록 $2\pi$-주기 곡선이고, [[vertex-of-a-curve|곡선의 꼭짓점]]의 (4)에 의해 모든 실수가 꼭짓점이다.

**(2).** (i) 회전 지수의 예의 (4)에 의해 $\gamma$는 모든 $k$에서 $k$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고, 부호 곡률은 늘 양수이며 주기 $2\pi$에 대한 회전 지수는 $1$이다. 곧 강볼록 $2\pi$-주기 곡선이다.

(ii) [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\cos^2 t + \sin^2 t = 1$이므로 $D(t) = b^2 + (a^2 - b^2)\sin^2 t = a^2 - (a^2 - b^2)\cos^2 t$이고, $0 \le \sin^2 t$, $0 \le \cos^2 t$, $0 < a^2 - b^2$에서 $b^2 \le D(t) \le a^2$이다. 회전 지수의 예의 (4)에 의해 $k_\gamma = ab\,D^{-3/2}$이다. $D(t) = b^2 + (a^2 - b^2)\sin t \sin t$에 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)을 쓰면
$$
\begin{aligned}
D'(t) &= 2(a^2 - b^2)\sin t\cos t \\
&= (a^2 - b^2)\sin 2t
\end{aligned}
$$
이다. 마지막 등식은 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에서 $\sin 2t = 2\sin t\cos t$이다. $D > 0$이므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (6)에 의해 $k_\gamma'(t) = ab \cdot (-\tfrac{3}{2})D(t)^{-5/2}D'(t)$이고, 이것이 적힌 식이다.

(iii) $a$, $b$, $a^2 - b^2$, $D(t)$가 양수이므로 $k_\gamma'(t) = 0$인 것은 정확히 $\sin 2t = 0$일 때이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 정확히 $2t \in \pi\mathbb{Z}$, 곧 $t \in (\pi/2)\mathbb{Z}$일 때이다. $(\pi/2)\mathbb{Z}$의 원소 $j\pi/2$가 $[0, 2\pi)$에 드는 것은 정확히 정수 $j$가 $0 \le j < 4$일 때이다. $b^2 \le D(t) \le a^2$이므로 $b/a^2 = ab/a^3 \le k_\gamma(t) \le ab/b^3 = a/b^2$이고, $D(0) = b^2$, $D(\pi/2) = a^2$(코사인과 사인의 (2), 주기성의 (1))이므로 $k_\gamma(0) = a/b^2$, $k_\gamma(\pi/2) = b/a^2$이다.

(iv) 순서는 바로 확인된다. $2t_1 = -\pi/2$, $2t_2 = \pi/2$, $2t_3 = 3\pi/2$, $2t_4 = 5\pi/2 = \pi/2 + 2\pi$이므로, 주기성의 (1)과 (2), [[cosine-and-sine|코사인과 사인]]의 (3)에 의해 $\sin 2t_1 = -\sin(\pi/2) = -1$, $\sin 2t_2 = 1$, $\sin 2t_3 = -1$, $\sin 2t_4 = 1$이다. (ii)의 식에서 $k_\gamma'(t)$의 부호는 $\sin 2t$의 부호와 반대이므로 적힌 부호가 나온다.

**(3).** 회전 지수의 예의 (6)에 의해 $\gamma$는 모든 $k$에서 $k$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고, 부호 곡률은 늘 $5/9$ 이상이며, 주기 $2\pi$에 대한 회전 지수는 $2$이다. 꼭짓점에 관한 주장은 곡선의 꼭짓점의 (5)이다. 회전 지수가 $1$이 아니므로 강볼록 $2\pi$-주기 곡선이 아니다.

**(4).** (i) $\beta$의 성분은 $\sin$, $\cos$에 일차함수를 합성한 것의 상수배의 합이므로, 코사인과 사인의 도함수의 (2), 연쇄법칙, 고계 도함수의 규칙의 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하고
$$
\begin{aligned}
\beta_1'(\varphi) &= 2\cos\varphi + \tfrac{1}{2}\cos 4\varphi \\
&\quad + \tfrac{1}{2}\cos 2\varphi, \\
\beta_2'(\varphi) &= 2\sin\varphi + \tfrac{1}{2}\sin 4\varphi \\
&\quad - \tfrac{1}{2}\sin 2\varphi
\end{aligned}
$$
이다. 덧셈정리의 (1)과 (2)를 $x = 3\varphi$, $y = \varphi$에 쓰고 더하거나 빼면
$$
\begin{aligned}
\cos 4\varphi + \cos 2\varphi &= 2\cos 3\varphi\cos\varphi, \\
\sin 4\varphi - \sin 2\varphi &= 2\cos 3\varphi\sin\varphi
\end{aligned}
$$
이므로 $\beta_1'(\varphi) = (2 + \cos 3\varphi)\cos\varphi$, $\beta_2'(\varphi) = (2 + \cos 3\varphi)\sin\varphi$이다.

(ii) 주기성의 (2)에 의해 $\sin(n(\varphi + 2\pi)) = \sin(n\varphi + 2\pi n) = \sin n\varphi$이고 $\cos$도 같으므로($n = 1, 2, 4$), $\beta$는 $2\pi$-주기 곡선이다. $s(\varphi) = 2 + \cos 3\varphi$로 두면 코사인과 사인의 (4)에 의해 $-1 \le \cos 3\varphi$이므로 $1 \le s(\varphi)$이다. (i)과 $\lVert (\cos\varphi, \sin\varphi) \rVert = 1$에서 $\lVert \beta'(\varphi) \rVert = s(\varphi) > 0$이므로 $\beta$는 정칙 곡선이고 단위 접벡터는 $\mathbf{t}_\beta(\varphi) = (\cos\varphi, \sin\varphi)$이다. 따라서 $\varphi$에서의 값이 $\varphi$인 연속함수는 $\beta$의 각 함수이고, 평면 곡선의 각 함수의 (4)의 (i)에 의해 $1 = s(\varphi)\,k_\beta(\varphi)$, 곧 $k_\beta(\varphi) = 1/(2 + \cos 3\varphi) > 0$이다. 이 각 함수는 $(\varphi + 2\pi) - \varphi = 2\pi$를 만족하므로 [[rotation-index|회전 지수]]의 정의에 의해 주기 $2\pi$에 대한 회전 지수는 $1$이다. 따라서 $\beta$는 강볼록 $2\pi$-주기 곡선이다. $s > 0$이고 연쇄법칙에 의해 $s'(\varphi) = -3\sin 3\varphi$이므로, 고계 도함수의 규칙의 (6)을 $s^{-1}$에 쓰면 $k_\beta' = -s'/s^2$이고, 이것이 적힌 식이다.

(iii) $(2 + \cos 3\varphi)^2 > 0$이므로 $k_\beta'(\varphi) = 0$인 것은 정확히 $\sin 3\varphi = 0$일 때이고, 주기성의 (5)에 의해 정확히 $3\varphi \in \pi\mathbb{Z}$, 곧 $\varphi \in (\pi/3)\mathbb{Z}$일 때이다. $j\pi/3$가 $[0, 2\pi)$에 드는 것은 정확히 정수 $j$가 $0 \le j < 6$일 때이다.
:::

## 예시와 반례

:::example[원에서는 한 주기의 꼭짓점이 유한 개가 아니다]
(1)에 의해 원 $\tilde{c}_{p,r}$는 반지름이 무엇이든 모든 실수가 꼭짓점이다. 그래서 $[0, 2\pi)$의 꼭짓점은 유한 개가 아니다. [[four-vertex-theorem-for-strictly-convex-curves|강볼록 곡선의 네 꼭짓점 정리]]의 (3)은 "넷 이상"만 말하므로 원도 그 결론을 만족한다.
:::


## 확인 질문

:::check[(2)의 타원에서 $t$에서의 값이 $\gamma(-t)$인 곡선은 강볼록 $2\pi$-주기 곡선인가?]
아니다. [[rotation-index|회전 지수]]의 (6)의 (ii)에 의해 이 곡선의 주기 $2\pi$에 대한 회전 지수는 $-1$이다. 그래도 [[vertex-of-a-curve|곡선의 꼭짓점]]의 (1)에 의해 꼭짓점은 $-t$가 $\gamma$의 꼭짓점인 $t$, 곧 $(\pi/2)\mathbb{Z}$의 원소이다.
:::

:::check[(4)의 $\beta$에서 부호 곡률이 가장 큰 꼭짓점 $\varphi$로서 $0 \le \varphi < 2\pi$인 것은 몇 개인가?]
셋이다. $k_\beta = 1/(2 + \cos 3\varphi)$는 $\cos 3\varphi = -1$일 때 가장 크고 그 값은 $1$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)과 (2)에 의해 $\cos 3\varphi = -1$인 것은 정확히 $3\varphi - \pi \in 2\pi\mathbb{Z}$일 때이므로, $[0, 2\pi)$에서 $\varphi = \pi/3$, $\pi$, $5\pi/3$이다.
:::
