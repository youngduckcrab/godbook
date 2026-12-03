---
title: 회오리 벡터장과 잘린 평면
title_en: The Vortex Field on Slit Planes
aliases: [회오리 벡터장과 잘린 평면, 잘린 평면 위의 회오리 벡터장, vortex field on slit planes]
kind: proposition
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "원점을 뺀 평면 위의 회오리 벡터장은 회전이 없지만 퍼텐셜이 없다. 두 잘린 평면 H, H′ 는 별 모양이라 그 위에서는 기준점 (1, 0), (−1, 0) 에서 가는 선분의 선적분이 퍼텐셜 g_H, g_{H′} 이 된다. 교집합의 위쪽 반평면에서 g_H − g_{H′} = 2κ, 아래쪽 반평면에서 −2κ 이고(κ = ∫_{−1}^{1}(1 + t²)⁻¹dt), 두 상수가 달라 어느 퍼텐셜끼리도 붙일 수 없다."
requires: [real-number-arithmetic, order-properties-of-reals, real-function-space, standard-basis, standard-inner-product, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, convex-set, continuity-of-sum-and-product, riemann-integral, linearity-of-the-integral, oriented-integral, change-of-variables, connected-space, zero-derivative-on-connected-open-set, curve-on-a-closed-interval, vector-field-and-line-integral, properties-of-line-integrals, potential-of-a-vector-field, vortex-vector-field, curl-free-vector-field, gluing-potentials, star-shaped-open-set-in-rn, poincare-lemma, potentials-on-unions-of-star-shaped-sets]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.1소절 Path independent integrals, Example 9.3.7 (p.88); 9.3.3소절 Exercises, Exercise 9.3.5, Exercise 9.3.6 (p.89), Exercise 9.3.10 의 Hint 2 (p.90)"
    checked: original
    note: "출처 Example 9.3.7 은 'Without some hypothesis on U, the theorem is not true' 라고 하고, ℝ² ∖ {(0, 0)} 위의 ω = −y/(x² + y²) dx + x/(x² + y²) dy 가 ∂/∂y(−y/(x² + y²)) = ∂/∂x(x/(x² + y²)) 를 만족하지만 df = ω 인 f 가 없다고 적는다. 그 근거로 출처는 단위원을 따른 적분 2π 를 든다. 이 항목의 (1)은 같은 사실을 회오리 벡터장의 (4)로 적은 것이고, 그 근거는 단위원 대신 회오리 벡터장의 (3)의 정사각형 둘레 Σ_a 를 따른 적분 4κ 이다. 출처 Exercise 9.3.5 는 ℝ² 에서 {(x, y) : x ≤ 0, y = 0} 을 뺀 집합(이 사이트의 H)이 star-shaped domain 임을 보이고 기준점이 될 수 있는 점을 모두 찾게 하며, 출처 Exercise 9.3.10 의 Hint 2 는 그 연습문제를 가리켜 ℝ² ∖ R 이 star-shaped 라고 적는다. 출처 Exercise 9.3.6 은 교집합이 공집합이 아니고 path connected 인 두 열린집합 위의 함수를 붙이게 하고, 이 항목의 (4)는 교집합 H ∩ H′ 이 연결이 아닐 때 그 결론이 회오리 벡터장에서 성립하지 않는다는 것이다. 이 항목의 값 g_H(0, 1) = κ 등은 이 사이트가 선분 곡선을 따라 계산한 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 g_H(0, ±1) = ±κ 와 차 4κ, 예의 퍼텐셜과 출처 위치(Exercise 9.3.5, 9.3.10)를 표본 확인했다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$의 원소 $(x, y)$, 벡터장, 선적분 $\int_\gamma F$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 선분 곡선 $\sigma_{p,q}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이다. 회오리 벡터장 $F$, 그 성분 $P$, $Q$, 원점을 뺀 평면 $U_0$, 정사각형 둘레 $\Sigma_a$는 [[vortex-vector-field|회오리 벡터장]]의 것이고, 잘린 평면 $H$, $H'$은 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (3)의 것이다. 연속미분가능한 벡터장과 회전이 없는 벡터장은 [[curl-free-vector-field|회전이 없는 벡터장]]의 것이고, 퍼텐셜은 [[potential-of-a-vector-field|퍼텐셜]]의 것이며, 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 도함수가 0 인 사상]]의 것이다. 아래에서
$$
\kappa = \int_{-1}^{1} \frac{1}{1 + t^2}\,dt
$$
로 둔다. 회오리 벡터장의 (3)에 의해 $\int_{\Sigma_a} F = 4\kappa$이고 $1 \le \kappa \le 2$이다.

1. (회전이 없지만 퍼텐셜이 없다) $F$는 $U_0$ 위의 연속미분가능한 벡터장이고 회전이 없지만, $F$에는 $U_0$에서 퍼텐셜이 없다. $U_0$은 연결 열린집합이지만 별 모양 열린집합이 아니다.
2. (잘린 평면 위의 퍼텐셜) $F|_H$와 $F|_{H'}$은 각각 $H$와 $H'$ 위의 회전이 없는 벡터장이다. $x \in H$에서 $g_H(x) = \int_{\sigma_{(1,0),x}} F$, $x \in H'$에서 $g_{H'}(x) = \int_{\sigma_{(-1,0),x}} F$로 정한 $g_H : H \to \mathbb{R}$와 $g_{H'} : H' \to \mathbb{R}$는 각각 $F|_H$와 $F|_{H'}$의 퍼텐셜이고, $g_H(1, 0) = 0$, $g_{H'}(-1, 0) = 0$이며
   $$
   \begin{aligned}
   g_H(0, 1) &= \kappa, \\
   g_H(0, -1) &= -\kappa, \\
   g_{H'}(0, 1) &= -\kappa, \\
   g_{H'}(0, -1) &= \kappa
   \end{aligned}
   $$
   이다.
3. (교집합의 두 반평면) $A_+ = \{z \in \mathbb{R}^2 : z_2 > 0\}$, $A_- = \{z \in \mathbb{R}^2 : z_2 < 0\}$이라 하자. $A_+$와 $A_-$는 볼록인 열린집합이고 연결 열린집합이며, $H \cap H' = A_+ \cup A_-$이다. 그리고 모든 $z \in A_+$에서 $g_H(z) - g_{H'}(z) = 2\kappa$이고, 모든 $z \in A_-$에서 $g_H(z) - g_{H'}(z) = -2\kappa$이다. 두 상수의 차 $2\kappa - (-2\kappa) = 4\kappa$는 $\int_{\Sigma_a} F$와 같다.
4. (붙일 수 없다) $h$가 $F|_H$의 퍼텐셜이고 $h'$이 $F|_{H'}$의 퍼텐셜이면, 모든 $z \in H \cap H'$에서 $h(z) = h'(z) + c$인 실수 $c$는 없다. 따라서 [[gluing-potentials|퍼텐셜 붙이기]]의 (2)와 [[potentials-on-unions-of-star-shaped-sets|별 모양 열린집합 둘의 합집합 위의 퍼텐셜]]의 (2)에서 교집합이 연결 열린집합이라는 가정을 뺄 수 없다.
:::

:::english
The vortex field $F$, its components $P$, $Q$, the punctured plane $U_0$ and the square perimeters $\Sigma_a$ are as in the entry on the vortex field; the slit planes $H$, $H'$ are as in item (3) of the entry on star-shaped open sets. Put $\kappa = \int_{-1}^{1} (1 + t^2)^{-1}\,dt$; then $\int_{\Sigma_a} F = 4\kappa$ and $1 \le \kappa \le 2$.

1. (Curl-free without a potential) $F$ is a continuously differentiable, curl-free vector field on $U_0$, but it has no potential on $U_0$. The set $U_0$ is a connected open set but not a star-shaped open set.
2. (Potentials on the slit planes) $F|_H$ and $F|_{H'}$ are curl-free. The functions $g_H(x) = \int_{\sigma_{(1,0),x}} F$ on $H$ and $g_{H'}(x) = \int_{\sigma_{(-1,0),x}} F$ on $H'$ are potentials of $F|_H$ and $F|_{H'}$, with $g_H(1, 0) = 0$, $g_{H'}(-1, 0) = 0$, $g_H(0, 1) = \kappa$, $g_H(0, -1) = -\kappa$, $g_{H'}(0, 1) = -\kappa$, $g_{H'}(0, -1) = \kappa$.
3. (The two half-planes of the intersection) Let $A_+ = \{z_2 > 0\}$ and $A_- = \{z_2 < 0\}$. They are convex open sets and connected open sets, and $H \cap H' = A_+ \cup A_-$. On $A_+$ we have $g_H - g_{H'} = 2\kappa$, and on $A_-$ we have $g_H - g_{H'} = -2\kappa$. The difference $4\kappa$ of the two constants equals $\int_{\Sigma_a} F$.
4. (No gluing) If $h$ is a potential of $F|_H$ and $h'$ a potential of $F|_{H'}$, there is no real $c$ with $h = h' + c$ on all of $H \cap H'$. Hence the hypothesis that the intersection is a connected open set cannot be dropped from item (2) of the entry on gluing potentials or from item (2) of the entry on potentials on unions of two star-shaped open sets.
:::

## 직관

[[poincare-lemma|푸앵카레 보조정리]]는 별 모양 열린집합 위에서만 말합니다. 원점을 뺀 평면 $U_0$은 연결이지만 별 모양이 아니고, 회오리 벡터장은 회전이 없는데도 $U_0$에서 퍼텐셜이 없습니다. 그래서 그 정리의 "별 모양"을 "연결"로 바꿀 수 없습니다.

$U_0$을 두 잘린 평면 $H$와 $H'$로 덮으면 각 조각에서는 퍼텐셜이 있습니다. $g_H$는 $(1, 0)$에서 출발해 원점의 오른쪽을 지나는 선분으로 재고, $g_{H'}$은 $(-1, 0)$에서 출발해 원점의 왼쪽을 지나는 선분으로 잽니다. 위쪽 반평면에서 두 값의 차는 $2\kappa$, 아래쪽에서는 $-2\kappa$이고, 이 두 상수를 동시에 맞추는 상수 $c$는 없습니다. 상수의 차 $4\kappa$가 원점을 한 바퀴 도는 정사각형 둘레의 적분과 같다는 것이 (3)의 끝 문장입니다.

## 증명

:::idea
(1)은 회오리 벡터장의 진술을 모은 것입니다. (2)는 푸앵카레 보조정리에 선분 넷의 계산을 더한 것이고, 계산은 모두 일차 치환으로 $\kappa$가 됩니다. (3)은 볼록인 반평면이 연결이라는 것과 퍼텐셜의 상수 차이, (4)는 (3)의 두 상수가 다르다는 것입니다.
:::

:::proof
"회오리 ($n$)", "별 ($n$)", "회전 ($n$)", "퍼텐셜 ($n$)", "푸앵카레 ($n$)"은 차례로 [[vortex-vector-field|회오리 벡터장]], [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]], [[curl-free-vector-field|회전이 없는 벡터장]], [[potential-of-a-vector-field|퍼텐셜]], [[poincare-lemma|푸앵카레 보조정리]]의 번호이다. 회오리 (3)에 의해 $4 \le 4\kappa \le 8$이므로 $1 \le \kappa \le 2$이다.

**1의 증명.** 회오리 (1)에 의해 성분 $P = F_1$, $Q = F_2$가 $U_0$에서 연속미분가능하므로, 회전 (1)에 의해 $F$는 $U_0$ 위의 연속미분가능한 벡터장이다. 회오리 (2)에 의해 $U_0$의 모든 점에서 $\partial_2 F_1 = \partial_1 F_2$이므로 회전 (2)의 (iii)에 의해 $F$는 회전이 없다. 회오리 (4)에 의해 $F$에는 $U_0$에서 퍼텐셜이 없다. 별 (5)의 (ii)와 (iv)에 의해 $U_0$은 연결 부분집합인 열린집합, 곧 연결 열린집합이고 별 모양 열린집합이 아니다.

**2의 증명.** 별 (3)의 (ii), (iv)에 의해 $H$는 $(1, 0)$에 대해 별 모양인 열린집합이고, 별 (5)의 (i)에 의해 $H \subseteq U_0$이다. 회전 (4)의 (i)에 의해 $F|_H$는 $H$ 위의 회전이 없는 벡터장이다. 푸앵카레 (1)에 의해 $x \in H$이면 $\sigma_{(1,0),x}$는 $H$ 안의 곡선이고, $x$에서의 값이 $\int_{\sigma_{(1,0),x}} F|_H$인 함수는 $F|_H$의 퍼텐셜이며 $(1, 0)$에서 $0$이다. [[properties-of-line-integrals|선적분의 성질]]의 (2)의 (ii)에 의해 $\int_{\sigma_{(1,0),x}} F|_H = \int_{\sigma_{(1,0),x}} F$이므로 그 함수는 $g_H$이다. $H'$과 $(-1, 0)$에 대해서도 같다.

이제 네 값을 계산한다. $u$에서의 값이 $(1 + u^2)^{-1}$인 함수 $f : \mathbb{R} \to \mathbb{R}$는 [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)에 의해 연속함수이다($1 + u^2 \ge 1 > 0$). [[change-of-variables|치환적분]]의 (3)을 $m = 2$, $k = -1$, $[a, b] = [0, 1]$로 쓰면
$$
\int_0^1 2 f(2t - 1)\,dt = \int_{-1}^{1} f = \kappa
$$
이다(오른쪽은 $-1 < 1$이므로 [[oriented-integral]]의 정의에 의해 보통의 리만 적분이다).

$\varepsilon$, $\delta$가 각각 $1$이거나 $-1$이라 하고 $p = (\varepsilon, 0)$, $q = (0, \delta)$로 두자. 위에서 본 대로 $(1 - t)p + tq = (\varepsilon(1 - t), \delta t)$는 $0 \le t \le 1$에서 $H_\varepsilon$의 점이고 $U_0$의 점이다. 그 점에서 $r(t) = (1 - t)^2 + t^2 = \tfrac12 (1 + (2t - 1)^2) > 0$이고
$$
\begin{aligned}
P(\varepsilon(1 - t), \delta t) &= -\delta t\,r(t)^{-1}, \\
Q(\varepsilon(1 - t), \delta t) &= \varepsilon(1 - t)\,r(t)^{-1}
\end{aligned}
$$
이다. $q - p = (-\varepsilon, \delta)$이므로 [[standard-inner-product|표준내적]]의 정의에 의해, $\varepsilon^2 = 1$을 쓰면
$$
\begin{aligned}
&\langle F((1 - t)p + tq),\, q - p \rangle \\
&\quad = \varepsilon\delta t\,r(t)^{-1} + \varepsilon\delta(1 - t)\,r(t)^{-1} \\
&\quad = \varepsilon\delta\,r(t)^{-1} = \varepsilon\delta \cdot 2 f(2t - 1)
\end{aligned}
$$
이다. [[vector-field-and-line-integral|벡터장의 선적분]]의 (2)와 [[linearity-of-the-integral|적분의 선형성]]에 의해
$$
\int_{\sigma_{p,q}} F = \varepsilon\delta \int_0^1 2 f(2t - 1)\,dt = \varepsilon\delta\,\kappa
$$
이다. $\varepsilon = 1$이면 이것은 $g_H(q)$이고 $\varepsilon = -1$이면 $g_{H'}(q)$이다. 그래서 $g_H(0, 1) = \kappa$, $g_H(0, -1) = -\kappa$, $g_{H'}(0, 1) = -\kappa$, $g_{H'}(0, -1) = \kappa$이다.

**3의 증명.** 별 (5)의 (i)에 의해 $H \cap H' = \{z : z_2 \ne 0\} = A_+ \cup A_-$이다. $A_+$를 보자. $z \in A_+$이고 $y \in B(z, z_2)$이면 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (i)에 의해 $|y_2 - z_2| \le d(y, z) < z_2$이므로 $y_2 > 0$이다. 그래서 $B(z, z_2) \subseteq A_+$이고 [[open-set-in-metric-space]]의 정의에 의해 $A_+$는 열린집합이다. $z, w \in A_+$이고 $0 \le t \le 1$이면 $(1 - t)z + tw$의 둘째 성분은 $(1 - t)z_2 + tw_2$이고, $1 - t$와 $t$는 $0$ 이상이며 둘 다 $0$일 수는 없으므로 이 값은 양수이다. 그래서 $A_+$는 [[convex-set|볼록집합]]이고, 그 (5)에 의해 연결 부분집합이다. 곧 $A_+$는 연결 열린집합이다. $A_-$도 $z_2$ 대신 $-z_2$를 쓰면 같다.

$A_+ \subseteq H$이므로 퍼텐셜 (3)의 (ii)에 의해 $g_H|_{A_+}$는 $(F|_H)|_{A_+} = F|_{A_+}$의 퍼텐셜이고, 같은 까닭으로 $g_{H'}|_{A_+}$도 $F|_{A_+}$의 퍼텐셜이다. $A_+$가 연결 열린집합이므로 퍼텐셜 (2)의 (ii)에 의해 모든 $z \in A_+$에서 $g_H(z) = g_{H'}(z) + c_+$인 실수 $c_+$가 있다. $z = (0, 1)$을 넣으면 (2)에 의해 $c_+ = \kappa - (-\kappa) = 2\kappa$이다. $A_-$에서는 같은 방법으로 상수 $c_-$가 있고 $z = (0, -1)$을 넣으면 $c_- = -\kappa - \kappa = -2\kappa$이다. 끝 문장은 첫머리의 $\int_{\Sigma_a} F = 4\kappa$이다.

**4의 증명.** 푸앵카레 (3)에 의해 모든 $x \in H$에서 $h(x) = g_H(x) + k$, 모든 $x \in H'$에서 $h'(x) = g_{H'}(x) + k'$인 실수 $k$, $k'$이 있다. 모든 $z \in H \cap H'$에서 $h(z) = h'(z) + c$인 $c$가 있다고 하자. $(0, 1) \in A_+$와 $(0, -1) \in A_-$에서 (3)에 의해
$$
\begin{aligned}
c &= h(0, 1) - h'(0, 1) \\
&= 2\kappa + k - k', \\
c &= h(0, -1) - h'(0, -1) \\
&= -2\kappa + k - k'
\end{aligned}
$$
이므로 $4\kappa = 0$인데, $\kappa \ge 1$이므로 모순이다. 그래서 그런 $c$는 없다.

[[gluing-potentials|퍼텐셜 붙이기]]의 (2)에서 $U_1 = H$, $U_2 = H'$로 두면 $W = H \cap H'$이고, 그 결론("$g_1 = g_2 + c$인 $c$가 있다")이 $g_1 = g_H$, $g_2 = g_{H'}$에서 성립하지 않는다. [[potentials-on-unions-of-star-shaped-sets|별 모양 열린집합 둘의 합집합 위의 퍼텐셜]]의 (2)에서 $p_1 = (1, 0)$, $p_2 = (-1, 0)$으로 두면 그 $g_1$, $g_2$가 $g_H$, $g_{H'}$이고, 같은 결론이 성립하지 않는다. 두 진술의 가정 가운데 이 경우에 성립하지 않는 것은 교집합이 연결 열린집합이라는 것뿐이다(별 (5)의 (iii)에 의해 $H \cap H'$은 연결이 아니다). 그래서 그 가정을 뺄 수 없다. $\blacksquare$
:::

## 확인 질문

:::check[(4)에서 $U_0$에 퍼텐셜이 없다는 것을 다시 얻을 수 있는가?]
얻을 수 있습니다. $G$가 $F$의 퍼텐셜이라면 [[potential-of-a-vector-field|퍼텐셜]]의 (3)의 (ii)에 의해 $h = G|_H$는 $F|_H$의 퍼텐셜, $h' = G|_{H'}$은 $F|_{H'}$의 퍼텐셜이고, $H \cap H'$에서 $h = h' + 0$입니다. 이것은 (4)와 어긋납니다. 이 논증은 정사각형 둘레의 적분을 직접 쓰지 않고 [[gluing-potentials|퍼텐셜 붙이기]]의 (3)과 같은 길을 갑니다.
:::

:::check[$H$의 기준점을 $(1, 0)$ 대신 $(2, 0)$으로 잡으면 (3)의 두 상수는 어떻게 되는가?]
[[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (3)의 (iii)에 의해 $H$는 $(2, 0)$에 대해서도 별 모양이므로, $(2, 0)$에서 가는 선분의 선적분 $\tilde g_H$도 $F|_H$의 퍼텐셜입니다. [[poincare-lemma|푸앵카레 보조정리]]의 (3)에 의해 $\tilde g_H = g_H + k$이고 $x = (2, 0)$을 넣으면 $k = -g_H(2, 0)$입니다. 그래서 두 상수는 $2\kappa + k$와 $-2\kappa + k$로 함께 옮겨 가고, 그 차는 여전히 $4\kappa$입니다.
:::
