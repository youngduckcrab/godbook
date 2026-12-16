---
title: 강볼록 주기 곡선
title_en: Strictly Convex Periodic Curves
aliases: [강볼록 L-주기 곡선, 높이 함수, strictly convex curve, strictly convex periodic curve, height function]
kind: definition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "2번 연속미분가능한 L-주기 정칙 평면 곡선의 부호 곡률이 늘 양수이고 주기 L 에 대한 회전 지수가 1 일 때 강볼록 L-주기 곡선이라 한다. 이런 곡선의 접벡터는 한 주기 동안 모든 방향을 정확히 한 번씩 지나고, 단위벡터 w 방향의 높이 ⟨γ(t), w⟩ 는 한 주기 동안 한 번 오르고 한 번 내려서 한 값을 많아야 두 번 갖는다. 이것으로 강볼록 곡선이 단순 주기 곡선이라는 것과, 곡선이 접선의 한쪽에만 있다는 것을 보인다. 부호 곡률이 늘 양수인 곡선에서는 강볼록인 것과 단순인 것이 같다."
requires: [real-number-arithmetic, order-properties-of-reals, prime-number, archimedean-property, interval, real-function-space, standard-inner-product, norm-in-inner-product-space, cosine-and-sine, periodicity-of-trigonometric-functions, periodic-function, extreme-value-theorem, interior-extremum, intermediate-value-theorem, mean-value-theorem, derivative, derivative-and-monotonicity, rules-for-higher-derivatives-of-real-functions, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, circle-curve, periodic-curve, plane-and-complex-plane, signed-curvature, angle-function-of-plane-curve, rotation-index, rotation-index-theorem, examples-of-rotation-index, consequences-of-rotation-index-theorem]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "2 Length, E Convex curves, p.20, length-new.tex:275–278; 3 Curvature, F Convex curves, Exercise 3.16, p.33, curve-curvature-new.tex:269–274; Proposition 3.17, p.33, curve-curvature-new.tex:278–291, 그 증명 (a), p.34, curve-curvature-new.tex:320–340; Corollary 3.18, p.34, curve-curvature-new.tex:296–307; 4 Polygonal lines, D What if Φ(γ) = 2·π?, Proposition 4.8, p.44, poly.tex:239–242; 7 Supporting curves, D Convex curves, Proposition 7.9, p.67, supporting-curves.tex:159–166"
    checked: original
    note: "출처는 볼록 영역을 둘러싸는 단순 평면 곡선을 convex 라 한다(p.20, 그리고 p.67 에서 다시). 이 항목의 '강볼록'은 둘러싼 영역을 쓰지 않고 부호 곡률이 늘 양수이고 회전 지수가 1 이라는 조건으로 정의한다. 출처 Proposition 7.9(p.67)는 단순 닫힌 매끄러운 평면 곡선이 둘러싼 도형 F 가 볼록인 것이 정확히 부호 곡률이 부호를 바꾸지 않을 때라고 진술한다. 출처 Proposition 3.17(p.33)은 매끄러운 볼록 닫힌 곡선의 접선 표시(tangent indicatrix) 𝕊¹ → 𝕊¹ 이 단조 사상(점의 역상이 연결이고 공집합이 아니다)이라고 한다. 이 항목의 (1)의 (ii)(한 주기에서 단위 접벡터가 각 방향을 정확히 한 번 지난다)는 같은 현상을 부호 곡률이 양수인 경우에 말한다. 출처 Exercise 3.16(p.33)은 볼록 곡선이 둘러싼 볼록 집합 F 에 대하여 직선이 p 에서 곡선에 접하는 것이 정확히 그 직선이 p 에서 F 를 받칠 때(직선이 p 를 지나고 F 가 그 직선으로 나뉜 닫힌 반평면 하나에 들 때)라는 것을 보이게 한다. (4)는 그 한 방향을 F 없이 곡선의 점들에 대해 말한다. Proposition 3.17 (a)의 증명(p.34)은 단위벡터 u 를 x 축 방향으로 하는 좌표에서 tan(s) = u 인 것이 정확히 γ(s) 가 F 위의 y 좌표 함수의 최소점일 때임을 보인다. (2)의 (ii), (iii)이 높이 함수 h_w 의 도함수가 0 인 시각과 최솟값·최댓값을 갖는 시각을 단위 접벡터로 가르는 것과 같은 발상이다. 출처 Corollary 3.18(p.34)은 닫힌 볼록 곡선의 전곡률(total curvature)이 2π 라고 하고, Proposition 4.8(p.44)은 매끄러운 공간 곡선의 전곡률이 2π 인 것이 정확히 그 곡선이 볼록 평면 곡선일 때라고 진술한다. 부호 곡률이 늘 양수인 평면 곡선에서 회전 지수가 1 이라는 것은 한 주기의 전곡률이 2π 라는 것과 같으므로, (3)과 (5)는 이 두 진술과 같은 결론을 둘러싼 영역 없이 얻은 것이다."
  - ref: deturck-four-vertex-theorem
    loc: "Abstract, p.1; I. Why is the Four Vertex Theorem true?, 1. A simple construction, p.3; IV. Dahlberg's proof of the Full Converse to the Four Vertex Theorem, 11. Dahlberg's proof plan, (1)과 (2), p.18"
    checked: original
    note: "초록(p.1)은 무코파디아야가 1909년에 네 꼭짓점 정리를 strictly convex curves 에 대해 증명했다고 적는다. 이 항목의 이름 '강볼록'은 이 말을 옮긴 것이다. 11절(p.18)의 (2)는 'A smooth closed curve with strictly positive curvature whose tangent line turns through an angle of 2π is automatically simple'이라고 적는다. 이 항목의 (3)은 이 진술을 이 사이트의 말로 옮겨 증명한 것이다. 같은 곳의 (1)은 곡률이 늘 양수인 매끄러운 단순 닫힌 곡선이 접선의 기울기각으로 매개화된다고 적는데, (1)의 (ii)(단위 접벡터가 한 주기에 각 방향을 정확히 한 번 지난다)와 같은 사실이다. 반례 '부호 곡률이 늘 양수여도 회전 지수가 2 이면 강볼록이 아니다'의 리마송은 1. A simple construction(p.3)의 극좌표 곡선 r = −1 − 2 sin θ 를 회전한 것과 같은 곡선이다. 그 글은 자기 교차를 허락한 곡선으로 이 곡선을 그리고, 곡률의 최솟값 5/9 와 최댓값 3 을 적는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 네 꼭짓점 정리 증명을 통독했다"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^2$와 그 원소 $(x_1, x_2)$는 [[real-function-space|실숫값 함수의 공간]]의 것이고, $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 직각 회전 $J$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이다. $L$-주기 곡선과 단순 $L$-주기 곡선은 [[periodic-curve|주기 곡선]]의 것이고, 정칙 곡선, 속력 $\lVert \gamma' \rVert$와 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 부호 곡률 $k_\gamma$는 [[signed-curvature|부호 곡률]], 각 함수는 [[angle-function-of-plane-curve|평면 곡선의 각 함수]], 회전 지수는 [[rotation-index|회전 지수]]의 것이다. 실함수가 최댓값이나 최솟값을 갖는다는 말은 [[extreme-value-theorem|최대·최소 정리]]의 것이고, 순증가와 순감소는 [[derivative-and-monotonicity|도함수와 단조성]]의 것이다. 아래에서 $L$은 양의 실수이다.

**강볼록 주기 곡선.** $\gamma : \mathbb{R} \to \mathbb{R}^2$가 $2$번 연속미분가능한 $L$-주기 정칙 곡선이고 다음 둘을 만족할 때 $\gamma$를 **강볼록 $L$-주기 곡선**(strictly convex $L$-periodic curve)이라 한다.

- (i) 모든 실수 $t$에서 $0 < k_\gamma(t)$이다.
- (ii) 주기 $L$에 대한 $\gamma$의 회전 지수가 $1$이다.

어떤 양수 $L$에 대하여 강볼록 $L$-주기 곡선인 곡선을 **강볼록 주기 곡선**이라 한다.

**높이 함수.** $\gamma : \mathbb{R} \to \mathbb{R}^2$가 곡선이고 $w \in \mathbb{R}^2$이며 $\lVert w \rVert = 1$일 때, 실수 $t$에서의 값이 $\langle \gamma(t), w \rangle$인 함수 $h_w : \mathbb{R} \to \mathbb{R}$를 $\gamma$의 **$w$ 방향 높이 함수**라 한다. 글자 $h_w$는 곡선 $\gamma$와 $w$에 따라 정해지는 이름이고, 다른 항목은 "강볼록 주기 곡선의 $h_w$"처럼 가리킨다. [[periodic-curve|주기 곡선]]의 (4)의 $h$와 다르다.

다음이 성립한다. (1)–(4)에서 $\gamma : \mathbb{R} \to \mathbb{R}^2$는 강볼록 $L$-주기 곡선이고 $\theta$는 $\gamma$의 각 함수이다.

1. (각 함수)
   - (i) $\theta$는 연속미분가능하고 순증가이며, 모든 실수 $t$에서 $\theta(t + L) = \theta(t) + 2\pi$이다.
   - (ii) 모든 실수 $a$와 $\lVert v \rVert = 1$인 모든 $v \in \mathbb{R}^2$에 대하여, $\mathbf{t}_\gamma(t) = v$인 $t \in [a, a + L)$가 정확히 하나 있다.
2. (높이 함수) $w \in \mathbb{R}^2$이고 $\lVert w \rVert = 1$이라 하자.
   - (i) $h_w$는 $2$번 연속미분가능한 $L$-주기 실함수이고, 모든 실수 $t$에서 $h_w'(t) = \langle \gamma'(t), w \rangle = \lVert \gamma'(t) \rVert\, \langle \mathbf{t}_\gamma(t), w \rangle$이다.
   - (ii) $h_w'(t) = 0$인 것은 정확히 $\mathbf{t}_\gamma(t) = Jw$이거나 $\mathbf{t}_\gamma(t) = -Jw$일 때이다. 모든 실수 $a$에서 $h_w'(t) = 0$인 $t \in [a, a + L)$는 정확히 둘이다.
   - (iii) 모든 실수 $a$에서 $[a, a + L)$의 원소 $s$, $u$가 있어, $h_w$는 $s$에서 최솟값을 갖고 $u$에서 최댓값을 가지며, $h_w(s) < h_w(u)$이고, $h_w'(t) = 0$인 $t \in [a, a + L)$는 $s$와 $u$뿐이다. 따라서 $h_w'(t) = 0$인 모든 실수 $t$에서 $h_w$는 $t$에서 최솟값을 갖거나 최댓값을 갖는다.
   - (iv) $h_w$가 실수 $s$에서 최솟값을 갖고 $u \in [s, s + L)$에서 최댓값을 가지면 $s < u < s + L$이고, $h_w$는 $[s, u]$에서 순증가이고 $[u, s + L]$에서 순감소이다.
   - (v) 모든 실수 $a$와 $y$에서, $h_w(t) = y$인 $t \in [a, a + L)$는 많아야 둘이다. $y$가 $h_w$의 최솟값이거나 최댓값이면 그런 $t$는 정확히 하나이다. 따라서 $[a, a + L)$의 서로 다른 두 원소에서 $h_w$의 값이 같으면 그 값은 $h_w$의 최솟값도 최댓값도 아니다.
3. (단순성) $\gamma$는 단순 $L$-주기 곡선이다.
4. (곡선은 접선의 한쪽에 있다) 모든 실수 $s$에서, 모든 실수 $t$에 대하여 $0 \le \langle \gamma(t) - \gamma(s), J\mathbf{t}_\gamma(s) \rangle$이거나, 모든 실수 $t$에 대하여 $\langle \gamma(t) - \gamma(s), J\mathbf{t}_\gamma(s) \rangle \le 0$이다. 어느 경우이든 이 값이 $0$인 것은 정확히 $t - s \in L\mathbb{Z}$일 때이다.
5. (부호 곡률이 양수인 곡선의 판정) $\gamma : \mathbb{R} \to \mathbb{R}^2$가 $2$번 연속미분가능한 $L$-주기 정칙 곡선이고 모든 실수 $t$에서 $0 < k_\gamma(t)$라 하자. $\gamma$가 강볼록 $L$-주기 곡선인 것은 정확히 $\gamma$가 단순 $L$-주기 곡선일 때이다.
:::

:::english
$\mathbb{R}^2$ carries the standard inner product and norm, and $J$ is the rotation by a right angle. $L$ is a positive real number.

**Strictly convex periodic curves.** A twice continuously differentiable $L$-periodic regular curve $\gamma : \mathbb{R} \to \mathbb{R}^2$ is a **strictly convex $L$-periodic curve** if (i) $0 < k_\gamma(t)$ for all real $t$ and (ii) its rotation index for the period $L$ is $1$. A curve that is a strictly convex $L$-periodic curve for some $L > 0$ is a **strictly convex periodic curve**.

**Height functions.** For a curve $\gamma : \mathbb{R} \to \mathbb{R}^2$ and a unit vector $w$, the function $h_w(t) = \langle \gamma(t), w \rangle$ is the **height function of $\gamma$ in the direction $w$**.

In (1)–(4), $\gamma$ is a strictly convex $L$-periodic curve and $\theta$ an angle function of $\gamma$.

1. (Angle function) (i) $\theta$ is continuously differentiable and strictly increasing, with $\theta(t + L) = \theta(t) + 2\pi$. (ii) For every real $a$ and unit vector $v$ there is exactly one $t \in [a, a + L)$ with $\mathbf{t}_\gamma(t) = v$.
2. (Height functions) Let $\lVert w \rVert = 1$. (i) $h_w$ is a twice continuously differentiable $L$-periodic function with $h_w' = \langle \gamma', w \rangle = \lVert \gamma' \rVert \langle \mathbf{t}_\gamma, w \rangle$. (ii) $h_w'(t) = 0$ exactly when $\mathbf{t}_\gamma(t) = \pm Jw$; every $[a, a + L)$ contains exactly two zeros of $h_w'$. (iii) In every $[a, a + L)$ there are $s$, $u$ at which $h_w$ attains its minimum and its maximum, $h_w(s) < h_w(u)$, and these are the only zeros of $h_w'$ there; hence every zero of $h_w'$ is a point of minimum or of maximum. (iv) If $h_w$ attains its minimum at $s$ and its maximum at $u \in [s, s + L)$, then $s < u < s + L$, and $h_w$ is strictly increasing on $[s, u]$ and strictly decreasing on $[u, s + L]$. (v) For every real $a$ and $y$, there are at most two $t \in [a, a + L)$ with $h_w(t) = y$, and exactly one if $y$ is the minimum or the maximum of $h_w$; so a value taken at two distinct points of $[a, a + L)$ is neither the minimum nor the maximum.
3. (Simplicity) $\gamma$ is a simple $L$-periodic curve.
4. (The curve lies on one side of each tangent line) For every real $s$, either $0 \le \langle \gamma(t) - \gamma(s), J\mathbf{t}_\gamma(s) \rangle$ for all $t$, or this quantity is $\le 0$ for all $t$; in either case it vanishes exactly when $t - s \in L\mathbb{Z}$.
5. (A test for curves of positive curvature) If $\gamma$ is a twice continuously differentiable $L$-periodic regular curve with $k_\gamma > 0$ everywhere, then $\gamma$ is a strictly convex $L$-periodic curve if and only if it is a simple $L$-periodic curve.
:::

## 직관

부호 곡률이 늘 양수이면 접벡터는 언제나 시계 반대 방향으로 돌고([[angle-function-of-plane-curve|평면 곡선의 각 함수]]의 (6)), 회전 지수가 $1$이면 한 주기 동안 정확히 한 바퀴 돈다. 그래서 한 주기 동안 접벡터는 모든 방향을 정확히 한 번씩 지난다((1)).

단위벡터 $w$를 "위쪽"으로 정하면 $h_w(t)$는 시각 $t$에서의 높이이다. 높이가 오르다가 내리거나 내리다가 오르는 순간에는 접벡터가 $w$와 수직, 곧 $Jw$이거나 $-Jw$이다. 이 두 방향은 한 주기에 한 번씩만 나오므로, 높이는 한 주기 동안 가장 낮은 곳에서 가장 높은 곳까지 한 번 오르고 다시 한 번 내린다((2)의 (iv)). 그래서 수평선 하나는 한 주기의 곡선과 많아야 두 번 만나고, 가장 높은 높이나 가장 낮은 높이의 수평선과는 한 번만 만난다((2)의 (v)).

회전 지수 $1$이 쓰이는 곳은 (1)의 (ii), 곧 "모든 방향이 한 주기에 정확히 한 번씩 나온다"는 한 곳이고, 뒤의 것은 모두 그것을 $Jw$와 $-Jw$에 쓴다. 회전 지수가 $2$인 리마송에서는 접벡터가 한 주기에 두 바퀴 돌아 높이 함수의 도함수가 한 주기에 네 번 $0$이 되고, 실제로 리마송은 자기 자신과 만난다([[examples-of-rotation-index|회전 지수의 예]]의 (6)).

곡선이 자기 자신과 만난다면 만나는 점을 지나는 접선 방향 하나를 골라 그 접선에 수직인 방향을 높이로 삼으면, 그 점의 높이는 가장 높거나 가장 낮은 높이인데 두 번 나온다. 이것이 (3)의 증명이다. (3)은 회전 지수 정리의 역이 아니다. [[rotation-index-theorem|회전 지수 정리]]는 "단순이면 회전 지수가 $\pm 1$"이고, (3)은 부호 곡률이 늘 양수라는 가정을 더해 "회전 지수가 $1$이면 단순"을 말한다. 부호 곡률에 대한 가정 없이 회전 지수만으로 단순성을 판정하는 것은 이 항목이 다루지 않는다.

## 증명

:::idea
(1)은 각 함수가 순증가이고 한 주기에 $2\pi$만큼 늘어난다는 것과 사잇값 정리이다. (2)는 높이 함수의 도함수가 $0$이 되는 점을 (1)로 세고, 주기함수의 최댓값·최솟값과 평균값 정리로 오르내림을 정한다. (3)과 (4)는 접선에 수직인 방향의 높이 함수에 (2)를 쓴다. (5)는 (3)과 회전 지수 정리의 따름이다.
:::

:::proof
"각 (n)"은 [[angle-function-of-plane-curve|평면 곡선의 각 함수]]의 번호, "주기 (n)"은 [[periodic-curve|주기 곡선]]의 번호, "주기함수 (n)"은 [[periodic-function|주기함수]]의 번호, "평면 (n)"은 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 번호이다. 정수의 순서는 [[prime-number]]의 (Z1)로 다룬다.

**(1).** (i) 각 (4)의 (i)에 의해 $\theta$는 연속미분가능하고, 각 (6)의 (i)에 의해 순증가이다. 회전 지수가 $1$이므로 [[rotation-index|회전 지수]]의 (1)의 (iii)을 $j = 1$에 쓰면 $\theta(t + L) = \theta(t) + 2\pi$이다.

(ii) 있다는 것. 평면 (7)에 의해 $v = (\cos\alpha, \sin\alpha)$인 실수 $\alpha$가 있다. [[archimedean-property|아르키메데스 성질]]의 (4)에 의해 $n - 1 \le (\alpha - \theta(a))/(2\pi) < n$인 정수 $n$이 있다. $\beta = \alpha - 2\pi(n - 1)$로 두면 $\theta(a) \le \beta < \theta(a) + 2\pi = \theta(a + L)$이다. $\theta$는 $[a, a + L]$에서 연속이므로 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $\theta(t) = \beta$인 $t \in [a, a + L]$가 있고, $\theta(a + L) \ne \beta$이므로 $t \ne a + L$, 곧 $t \in [a, a + L)$이다. $\beta - \alpha \in 2\pi\mathbb{Z}$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $\mathbf{t}_\gamma(t) = (\cos\beta, \sin\beta) = (\cos\alpha, \sin\alpha) = v$이다.

하나뿐이라는 것. $a \le s < t < a + L$이고 $\mathbf{t}_\gamma(s) = \mathbf{t}_\gamma(t)$라 하자. 각 함수의 정의에 의해 $(\cos\theta(s), \sin\theta(s)) = (\cos\theta(t), \sin\theta(t))$이므로 평면 (7)에 의해 $\theta(t) - \theta(s) = 2\pi j$인 정수 $j$가 있다. $\theta$가 순증가이므로 $\theta(s) < \theta(t)$이고, $t < a + L$이므로 $\theta(t) < \theta(a + L) = \theta(a) + 2\pi \le \theta(s) + 2\pi$이다. 따라서 $0 < 2\pi j < 2\pi$, 곧 $0 < j < 1$인데, (Z1)에 의해 $1 \le j$여야 하므로 어긋난다.

**(2).** (i) $h_w(t) = w_1\gamma_1(t) + w_2\gamma_2(t)$이고 성분 함수 $\gamma_1$, $\gamma_2$는 $2$번 연속미분가능하므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)에 의해 $h_w$도 그렇고, $h_w'(t) = w_1\gamma_1'(t) + w_2\gamma_2'(t) = \langle \gamma'(t), w \rangle$이다. 정칙 곡선의 정의에서 $\gamma'(t) = \lVert \gamma'(t) \rVert\, \mathbf{t}_\gamma(t)$이므로 둘째 등호가 나온다. 주기 (1)의 (ii)에 의해 $h_w(t + L) = \langle \gamma(t), w \rangle = h_w(t)$이다.

(ii) $\lVert \gamma'(t) \rVert > 0$이므로 $h_w'(t) = 0$인 것은 정확히 $\langle \mathbf{t}_\gamma(t), w \rangle = 0$일 때이다. 이때 평면 (6)의 (iv)를 $u = w$, $y = \mathbf{t}_\gamma(t)$에 쓰면 $\mathbf{t}_\gamma(t) = \pm Jw$이다. 거꾸로 평면 (5)의 (iv)에 의해 $\langle Jw, w \rangle = 0$이므로 $\mathbf{t}_\gamma(t) = \pm Jw$이면 $\langle \mathbf{t}_\gamma(t), w \rangle = 0$이다. 평면 (5)의 (iv)에 의해 $\lVert Jw \rVert = \lVert -Jw \rVert = 1$이고, $Jw = -Jw$이면 $Jw = 0_{\mathbb{R}^2}$이 되어 $\lVert Jw \rVert = 1$과 어긋나므로 $Jw \ne -Jw$이다. (1)의 (ii)에 의해 $[a, a + L)$에 $\mathbf{t}_\gamma(t) = Jw$인 $t$와 $\mathbf{t}_\gamma(t) = -Jw$인 $t$가 하나씩 있고, 이 둘은 다르다. 따라서 $h_w'(t) = 0$인 $t \in [a, a + L)$는 정확히 둘이다.

(iii) $h_w$는 연속인 $L$-주기 실함수이므로 주기함수 (6)에 의해 $h_w$가 최댓값을 갖는 점 $c$와 최솟값을 갖는 점 $d$가 있다(정의역 $\mathbb{R}$ 위에서). 주기함수 (4)의 (i)에 의해 $a + kL \le c < a + (k + 1)L$인 정수 $k$가 있고, $u = c - kL \in [a, a + L)$로 두면 주기함수 (2)에 의해 $h_w(u) = h_w(c)$이므로 $h_w$는 $u$에서도 최댓값을 갖는다. 같은 방법으로 $h_w$가 최솟값을 갖는 $s \in [a, a + L)$를 얻는다. $\mathbb{R}$의 원소 $u - 1 < u < u + 1$이 있으므로 [[interior-extremum|극값과 미분계수]]의 (1)과 (3)에 의해 $h_w'(u) = 0$이고, 같은 이유로 $h_w'(s) = 0$이다.

$h_w(s) = h_w(u)$라 하자. 그러면 모든 실수 $t$에서 $h_w(s) \le h_w(t) \le h_w(u) = h_w(s)$이므로 $h_w$는 상수함수이고, 모든 $t$에서 $h_w'(t) = 0$이다. 그러면 $[a, a + L)$의 서로 다른 세 원소 $a$, $a + L/3$, $a + 2L/3$에서 $h_w'$이 $0$이 되어 (ii)와 어긋난다. 따라서 $h_w(s) < h_w(u)$이고, 특히 $s \ne u$이다. $s$와 $u$는 $[a, a + L)$에서 $h_w'$이 $0$인 서로 다른 두 점이므로 (ii)에 의해 그런 점은 이 둘뿐이다.

마지막 문장. $h_w'(t) = 0$이면 $a = t$에 앞의 것을 쓴다. $t \in [t, t + L)$이고 $h_w'(t) = 0$이므로 $t$는 그 $s$나 $u$이고, $h_w$는 $t$에서 최솟값이나 최댓값을 갖는다.

(iv) $h_w$가 $s$에서 최솟값을 갖고 $u \in [s, s + L)$에서 최댓값을 갖는다고 하자. (iii)에 의해 $h_w$의 최솟값은 최댓값보다 작으므로 $h_w(s) < h_w(u)$이고 $u \ne s$, 곧 $s < u < s + L$이다. (iii)의 증명에서처럼 극값과 미분계수의 (1)과 (3)에 의해 $h_w'(s) = h_w'(u) = 0$이므로, (ii)에 의해 $[s, s + L)$에서 $h_w'$이 $0$인 점은 $s$와 $u$뿐이다.

$h_w$가 $[s, u]$에서 순증가임을 보인다. 열린구간 $(s, u)$에서 $h_w'$은 $0$이 되지 않는다. $s < x < y < u$이고 $h_w'(x)$와 $h_w'(y)$의 부호가 다르면, $h_w'$은 연속이므로 사잇값 정리의 (1)에 의해 $(x, y)$의 점에서 $0$이 되어 어긋난다. 따라서 $h_w'$은 $(s, u)$에서 모두 양수이거나 모두 음수이다. [[mean-value-theorem|평균값 정리]]에 의해 $h_w(u) - h_w(s) = h_w'(c)(u - s)$인 $c \in (s, u)$가 있고, 왼쪽이 양수이므로 $h_w'(c) > 0$이다. 따라서 $(s, u)$의 모든 점에서 $h_w' > 0$이다. $s \le x < y \le u$이면 평균값 정리에 의해 $h_w(y) - h_w(x) = h_w'(c')(y - x)$인 $c' \in (x, y) \subseteq (s, u)$가 있으므로 $h_w(x) < h_w(y)$이다.

$[u, s + L]$에서도 같다. $(u, s + L)$은 $[s, s + L)$에 들고 $s$, $u$를 품지 않으므로 그 위에서 $h_w'$은 $0$이 되지 않고, 같은 논법으로 부호가 하나이다. 주기함수 (2)에 의해 $h_w(s + L) - h_w(u) = h_w(s) - h_w(u) < 0$이므로 평균값 정리에 의해 그 부호는 음이고, 같은 방법으로 $u \le x < y \le s + L$이면 $h_w(y) < h_w(x)$이다.

(v) (iii)을 $a$에 써서 $h_w$가 최솟값을 갖는 $s \in [a, a + L)$를 잡고, (iii)을 $s$에 써서 $h_w$가 최댓값을 갖는 $u \in [s, s + L)$를 잡는다. (iv)에 의해 $s < u < s + L$이다.

먼저 $[s, s + L)$에서 센다. $h_w(t) = y$인 $t$는 $[s, u]$에 많아야 하나이고((iv)의 순증가), $(u, s + L)$에 많아야 하나이다((iv)의 순감소). 따라서 $[s, s + L)$에 많아야 둘이다. $y = h_w(s)$이면 $s < t \le u$에서 $h_w(t) > h_w(s)$이고, $u < t < s + L$에서 $h_w(t) > h_w(s + L) = h_w(s)$이므로 그런 $t$는 $s$ 하나뿐이다. $y = h_w(u)$이면 $s \le t < u$에서 $h_w(t) < h_w(u)$이고 $u < t < s + L$에서 $h_w(t) < h_w(u)$이므로 그런 $t$는 $u$ 하나뿐이다.

이제 $[a, a + L)$로 옮긴다. $t \in [a, a + L)$마다 주기함수 (4)의 (i)에 의해 $s + kL \le t < s + (k + 1)L$인 정수 $k$가 하나 있고, $t^\ast = t - kL \in [s, s + L)$이며 $h_w(t^\ast) = h_w(t)$이다. $t_1$, $t_2 \in [a, a + L)$에서 $t_1^\ast = t_2^\ast$이면 $t_1 - t_2$는 $L$의 정수배이고 $|t_1 - t_2| < L$이므로, (Z1)에 의해 그 정수배는 $0$이고 $t_1 = t_2$이다. 따라서 $h_w(t) = y$인 $t \in [a, a + L)$의 개수는 $h_w(t^\ast) = y$인 $t^\ast \in [s, s + L)$의 개수 이하이고, 많아야 둘이다. $y$가 최솟값이면 $[a, a + L)$에 $h_w(s) = y$인 $s$가 있으므로 정확히 하나이다. $y$가 최댓값이면 (iii)이 주는 최댓점이 $[a, a + L)$에 있으므로 정확히 하나이다. 마지막 문장은 대우이다.

**(3).** $0 \le s < t < L$이고 $\gamma(s) = \gamma(t)$라 하자. $w = J\mathbf{t}_\gamma(s)$로 두면 평면 (5)의 (iv)에 의해 $\lVert w \rVert = 1$이고 $\langle \mathbf{t}_\gamma(s), w \rangle = 0$이므로, (2)의 (i)에 의해 $h_w'(s) = 0$이다. (2)의 (iii)에 의해 $h_w(s)$는 $h_w$의 최솟값이거나 최댓값이다. 그런데 $h_w(t) = \langle \gamma(t), w \rangle = \langle \gamma(s), w \rangle = h_w(s)$이고 $s \ne t$는 $[0, L)$의 원소이므로 (2)의 (v)에 의해 $h_w(s)$는 최솟값도 최댓값도 아니다. 어긋나므로 $\gamma$는 단순 $L$-주기 곡선이다.

**(4).** $w = J\mathbf{t}_\gamma(s)$로 두면 (3)의 증명처럼 $h_w$는 $s$에서 최솟값이나 최댓값을 갖는다. 모든 $t$에서 $\langle \gamma(t) - \gamma(s), w \rangle = h_w(t) - h_w(s)$이므로, 최솟값이면 모든 $t$에서 이 값이 $0$ 이상이고 최댓값이면 $0$ 이하이다. $t - s \in L\mathbb{Z}$이면 주기 (1)의 (ii)에 의해 $\gamma(t) = \gamma(s)$이므로 값은 $0$이다. 거꾸로 값이 $0$이면 $h_w(t) = h_w(s)$이다. 주기함수 (4)의 (i)에 의해 $t - kL \in [s, s + L)$인 정수 $k$가 있고 $h_w(t - kL) = h_w(t) = h_w(s)$이다. $h_w(s)$는 최솟값이거나 최댓값이므로 (2)의 (v)를 $a = s$에 쓰면 $[s, s + L)$에서 그 값을 갖는 점은 $s$ 하나뿐이고, $t - kL = s$, 곧 $t - s = kL \in L\mathbb{Z}$이다.

**(5).** $\gamma$가 강볼록 $L$-주기 곡선이면 (3)에 의해 단순 $L$-주기 곡선이다. 거꾸로 $\gamma$가 단순 $L$-주기 곡선이면 [[consequences-of-rotation-index-theorem|회전 지수 정리의 따름]]의 (4)의 (i)에 의해 주기 $L$에 대한 회전 지수는 $1$이고, 가정에 의해 부호 곡률은 늘 양수이므로 강볼록 $L$-주기 곡선이다.
:::

## 예시와 반례

:::example[원과 타원은 강볼록 2π-주기 곡선이다]
$p \in \mathbb{R}^2$이고 $r > 0$이면 원 곡선 $\tilde{c}_{p,r}$는 [[periodic-curve|주기 곡선]]의 (7)에 의해 $2$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고, [[signed-curvature|부호 곡률]]의 (6)의 (i)에 의해 부호 곡률은 늘 $1/r > 0$이며, [[examples-of-rotation-index|회전 지수의 예]]의 (3)을 $n = 1$에 쓰면 주기 $2\pi$에 대한 회전 지수는 $1$이다. 따라서 강볼록 $2\pi$-주기 곡선이다.

$a$, $b$가 양수이고 $\gamma(t) = (a\cos t, b\sin t)$이면 회전 지수의 예의 (4)에 의해 $\gamma$는 $2$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고 부호 곡률이 늘 양수이며 주기 $2\pi$에 대한 회전 지수는 $1$이므로 강볼록 $2\pi$-주기 곡선이다. (3)에 의해 단순 $2\pi$-주기 곡선이고, $w = (0, 1)$ 방향의 높이 함수 $h_w(t) = b\sin t$는 $[0, 2\pi)$에서 $3\pi/2$에서만 최솟값 $-b$를, $\pi/2$에서만 최댓값 $b$를 갖는다.
:::

:::counterexample[부호 곡률이 늘 양수여도 회전 지수가 2 이면 강볼록이 아니다]
리마송 $\gamma(t) = \bigl((1 + 2\cos t)\cos t,\ (1 + 2\cos t)\sin t\bigr)$은 [[examples-of-rotation-index|회전 지수의 예]]의 (6)에 의해 $2$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고 부호 곡률이 늘 양수이지만, 주기 $2\pi$에 대한 회전 지수가 $2$이므로 강볼록 $2\pi$-주기 곡선이 아니다. 같은 항목이 적는 대로 $\gamma(2\pi/3) = \gamma(4\pi/3)$이어서 단순 $2\pi$-주기 곡선도 아니다. 곧 (3)에서 회전 지수 $1$이라는 조건을 "부호 곡률이 늘 양수"만으로 바꿀 수 없다.
:::

:::counterexample[시계 방향으로 도는 원은 강볼록 주기 곡선이 아니다]
$t$에서의 값이 $\tilde{c}_{0,1}(-t) = (\cos t, -\sin t)$인 곡선은 단순 $2\pi$-주기 정칙 곡선이지만 [[signed-curvature|부호 곡률]]의 (6)의 (i)에 의해 부호 곡률이 늘 $-1$이므로 어떤 양수 $L$에 대해서도 강볼록 $L$-주기 곡선이 아니다. 정의의 (i)이 부호 곡률의 부호까지 정하기 때문이다. 이 곡선을 거꾸로 돌리면 원 곡선 $\tilde{c}_{0,1}$로 돌아오고, 그것은 강볼록이다.
:::

## 역사와 맥락

Petrunin 과 Zamora Barrera 의 *What is differential geometry: curves and surfaces* 는 볼록 영역을 둘러싸는 단순 평면 곡선을 볼록 곡선이라 하고, 단순 닫힌 매끄러운 곡선이 둘러싼 도형이 볼록인 것이 정확히 부호 곡률이 부호를 바꾸지 않을 때라는 명제를 증명한다. 같은 책은 볼록 닫힌 곡선의 접선 표시가 단조 사상이라는 것도 진술한다. 이 항목은 "둘러싼 영역"을 쓰지 않으려고, 부호 곡률이 늘 양수이고 회전 지수가 $1$인 곡선을 정의로 삼고 단순성을 정리 (3)으로 얻었다.

DeTurck, Gluck, Pomerleano, Vick 의 해설 "The Four Vertex Theorem and its Converse"(arXiv:math/0609268)는 무코파디아야(Syamadas Mukhopadhyaya)가 1909년에 네 꼭짓점 정리를 strictly convex 곡선에 대해 증명했다고 적는다. 같은 글은 곡률이 늘 양수이고 접선이 $2\pi$만큼 도는 매끄러운 닫힌 곡선은 저절로 단순하다고 적는데, (3)이 그 진술이다.

## 확인 질문

:::check[$\eta(t) = (\cos 2t, \sin 2t)$는 강볼록 $2\pi$-주기 곡선인가? 강볼록 주기 곡선인가?]
$\eta(t) = \tilde{c}_{0,1}(2t)$이다. [[examples-of-rotation-index|회전 지수의 예]]의 (3)을 $n = 2$에 쓰면 주기 $2\pi$에 대한 회전 지수는 $2$이므로 강볼록 $2\pi$-주기 곡선이 아니다. 그러나 $\tilde{c}_{0,1}$의 주기 $2\pi$에 대한 회전 지수가 $1$이므로 [[rotation-index|회전 지수]]의 (6)의 (ii)를 $c = 2$에 쓰면 주기 $\pi$에 대한 $\eta$의 회전 지수는 $1$이다. [[signed-curvature|부호 곡률]]의 (4)를 $t$에서의 값이 $2t$인 방향을 지키는 다시 매기기에 쓰면 $\eta$의 부호 곡률은 늘 $1$이다. $\eta$는 [[periodic-curve|주기 곡선]]의 (5)의 (iv)에 의해 $2$번 연속미분가능한 $\pi$-주기 정칙 곡선이므로 강볼록 $\pi$-주기 곡선이고, 따라서 강볼록 주기 곡선이다. 강볼록인지는 주기 $L$을 밝혀야 정해진다.
:::

:::check[$\gamma$가 $2$번 연속미분가능한 단순 $L$-주기 정칙 곡선이고 부호 곡률이 늘 음수이면, $t$에서의 값이 $\gamma(-t)$인 곡선 $\eta$는 강볼록 $L$-주기 곡선인가?]
그렇다. [[periodic-curve|주기 곡선]]의 (5)의 (iv)에 의해 $\eta$는 $2$번 연속미분가능한 $L$-주기 정칙 곡선이다. [[signed-curvature|부호 곡률]]의 (4)를 방향을 뒤집는 다시 매기기에 쓰면 $k_\eta(t) = -k_\gamma(-t) > 0$이다. [[consequences-of-rotation-index-theorem|회전 지수 정리의 따름]]의 (4)의 (ii)에 의해 주기 $L$에 대한 $\gamma$의 회전 지수는 $-1$이고, [[rotation-index|회전 지수]]의 (6)의 (ii)에 의해 $\eta$의 회전 지수는 $1$이다.
:::
