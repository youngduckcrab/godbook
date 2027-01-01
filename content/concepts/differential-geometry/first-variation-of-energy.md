---
title: 에너지의 첫째 변분
title_en: First Variation of Energy
aliases: [첫째 변분 공식, 곡선의 변분, 변분장, 에너지의 임계점, first variation formula, variation of a curve, variation field, critical points of the energy]
kind: theorem
field: differential-geometry
msc: ["53C22", "58E10"]
level: undergrad
summary: 곡선을 매개변수 하나로 조금씩 움직일 때 에너지의 변화율은 양 끝의 항, 꺾인 점의 항, 가속도와의 내적의 적분으로 나뉜다. 곡선을 따른 벡터장은 모두 이런 움직임에서 나온다. 끝점을 고정한 모든 움직임에서 변화율이 0인 곡선은 정확히 측지선이다.
requires: [covariant-derivative-along-a-map, energy-of-a-curve, length-in-a-riemannian-metric, riemannian-geodesic, exponential-map-of-a-riemannian-manifold, smooth-manifold-in-rn, riemannian-metric, heine-borel-in-rn, lebesgue-number-lemma, leibniz-integral-rule, parallel-transport]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Variations of arc length and energy 소절 (원고 1486–1560행)"
    checked: original
    note: "변분장에서 지수 사상으로 변분을 만드는 방법과 (2)의 식, (4), (5)에 해당하는 내용이 있다. 출처는 변분이 묻기가 아니어도 두 편도함수를 부분다양체 위의 벡터장처럼 다룬다고 가정하고 계산하며, 이 항목은 사상을 따른 공변미분으로 그 가정 없이 계산한다. 출처의 식은 매끄러운 곡선의 것이고, 이 항목은 꺾인 점의 항을 더해 적는다. 출처는 길이와의 비교에서 모든 곡선의 속력이 일정하다고 가정하지만 (5)는 처음 곡선의 속력만 일정하면 된다."
  - ref: bishop-riemannian-geometry
    loc: "5.1 Variations of Curves–Smooth Rectangles, pp.30–31; 5.2 Existence of Smooth Rectangles, given the Variation Field, p.31; Theorem 5.2, Theorem 5.4, p.32"
    checked: original
    note: "변분과 변분장의 정의, 지수 사상으로 만드는 변분, 첫째 변분의 식과 길이의 식이 있다. 출처에서는 s가 곡선의 시각이고 t가 변분의 매개변수여서 이 항목과 글자가 반대이다. 에너지에 1/2이 없어 식의 앞에 2가 붙어 있다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공변미분 $\nabla_t$, $\nabla_s$와 곡선을 따른 벡터장, 조각마다 매끄러운 곡선과 그것을 따른 조각마다 매끄러운 벡터장은 [[covariant-derivative-along-a-map|사상을 따른 공변미분]], 에너지 $E_g$는 [[energy-of-a-curve|곡선의 에너지와 길이]], 길이 $\ell_g$와 한쪽 속도 $\gamma'(t\pm)$는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]], 측지선은 [[riemannian-geodesic|리만 측지선]], 지수 사상 $\exp$는 [[exponential-map-of-a-riemannian-manifold|지수 사상]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이고 공변미분은 그 레비치비타 접속의 것이다. $a < b$는 실수이고 $\gamma : [a, b] \to M$은 조각마다 매끄러운 곡선이다.

**변분.** $\delta > 0$이고 $f : [a, b] \times (-\delta, \delta) \to M$이 모든 $t$에서 $f(t, 0) = \gamma(t)$라 하자. $a = t_0 < t_1 < \cdots < t_r = b$인 점들과, $i \in \{1, \dots, r\}$마다 $[t_{i-1}, t_i] \times (-\delta, \delta)$를 포함하는 열린집합 $Q_i \subseteq \mathbb{R}^2$와 매끄러운 $f_i : Q_i \to M$이 있어 $[t_{i-1}, t_i] \times (-\delta, \delta)$에서 $f = f_i$이면, $f$를 $\gamma$의 **조각마다 매끄러운 변분**이라 하고 $t_0, \dots, t_r$을 $f$의 **나누는 점**이라 한다. $r = 1$로 잡을 수 있으면 **매끄러운 변분**이라 한다. 변수는 $(t, s)$로 쓰고, $t$는 곡선의 시각, $s$는 변분의 매개변수이다. $s$를 고정한 곡선을 $f_s(t) = f(t, s)$로 쓴다.

$f$의 편도함수와 공변미분은 $[t_{i-1}, t_i] \times (-\delta, \delta)$마다 $f_i$의 것으로 정한다. 아래 (1)에 의해 이것은 $f$로 정해지고, $\partial_sf$와 $\nabla_s\partial_sf$의 값은 $t = t_i$에서도 하나이다. $V(t) = \partial_sf(t, 0)$을 $f$의 **변분장**(variation field)이라 한다. 모든 $s$에서 $f(a, s) = \gamma(a)$이고 $f(b, s) = \gamma(b)$이면 $f$가 **끝점을 고정한다**고 한다. $(-\delta, \delta)$에서 정한 함수 $E_f(s) = E_g(f_s)$를 $f$의 에너지 함수라 한다.

다음이 성립한다. $f$는 $\gamma$의 조각마다 매끄러운 변분이고 $V$는 그 변분장이다.

1. (정해진다) $f$는 연속이고 모든 $f_s$는 조각마다 매끄러운 곡선이며 $V$는 $\gamma$를 따른 조각마다 매끄러운 벡터장이다. $[t_{i-1}, t_i] \times (-\delta, \delta)$에서 $f_i$의 편도함수와 공변미분은 $f$로 정해진다. $\partial_sf(t, s)$와 $\nabla_s\partial_sf(t, s)$는 곡선 $f(t, \cdot)$만으로 정해지므로 $t = t_i$에서 왼쪽 조각으로 구한 값과 오른쪽 조각으로 구한 값이 같다.
2. (첫째 변분 공식) $E_f$는 무한 번 미분가능하고, 모든 $s \in (-\delta, \delta)$에서
   $$
   \begin{aligned}
   &E_f'(s) \\
   &= \sum_{i=1}^{r}\int_{t_{i-1}}^{t_i} g(\nabla_t\partial_sf, \partial_tf)\,dt
   \end{aligned}
   $$
   이다. 적분 안의 값은 $(t, s)$에서의 것이다. $s = 0$에서는
   $$
   \begin{aligned}
   &E_f'(0) \\
   &= g(V, \gamma')(b) - g(V, \gamma')(a) \\
   &\quad + \sum_{i=1}^{r-1} g\bigl(V(t_i), \\
   &\qquad\quad \gamma'(t_i-) - \gamma'(t_i+)\bigr) \\
   &\quad - \sum_{i=1}^{r}\int_{t_{i-1}}^{t_i} g(V, \nabla_t\gamma')\,dt
   \end{aligned}
   $$
   이다. $a$와 $b$에서 $\gamma'$은 $\gamma'(a+)$와 $\gamma'(b-)$이다.
3. (변분을 만들기) $X$가 $\gamma$를 따른 조각마다 매끄러운 벡터장이면, 양수 $\delta$가 있어 $[a, b] \times (-\delta, \delta)$에서
   $$
   f(t, s) = \exp\bigl(\gamma(t) \frown sX(t)\bigr)
   $$
   가 정해지고 $f$는 변분장이 $X$인 $\gamma$의 조각마다 매끄러운 변분이다. 이것을 $X$가 주는 **지수 변분**이라 한다. $\gamma$와 $X$가 매끄러우면 $f$는 매끄러운 변분이다. 모든 $(t, s)$에서 $f(t, \cdot)$은 측지선이고 $\nabla_s\partial_sf = 0$이다. $X(t) = 0$이면 모든 $s$에서 $f(t, s) = \gamma(t)$이다. $\gamma(a) = \gamma(b)$이고 $X(a) = X(b)$이면 모든 $s$에서 $f(a, s) = f(b, s)$이다.
4. (임계점은 측지선이다) 다음 둘은 서로 같다.
   - (가) 끝점을 고정하는 $\gamma$의 모든 조각마다 매끄러운 변분 $f$에서 $E_f'(0) = 0$이다.
   - (나) $\gamma$는 측지선이다.
5. (길이의 첫째 변분) 유한 개의 점을 빼고 $|\gamma'(t)|_g$가 양의 상수 $c$라 하자. 그러면 $0$을 품는 어떤 열린구간에서 $s$를 $\ell_g(f_s)$로 보내는 함수는 무한 번 미분가능하고, 그 $0$에서의 미분계수는 $c^{-1}E_f'(0)$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$ and its Levi-Civita connection. Let $a < b$ be real and let $\gamma : [a, b] \to M$ be a piecewise smooth curve.

**Variations.** Let $\delta > 0$ and let $f : [a, b] \times (-\delta, \delta) \to M$ satisfy $f(t, 0) = \gamma(t)$ for all $t$. Suppose there are points $a = t_0 < t_1 < \cdots < t_r = b$ and, for each $i \in \{1, \dots, r\}$, an open set $Q_i \subseteq \mathbb{R}^2$ containing $[t_{i-1}, t_i] \times (-\delta, \delta)$ and a smooth $f_i : Q_i \to M$ with $f = f_i$ on $[t_{i-1}, t_i] \times (-\delta, \delta)$. Then $f$ is called a **piecewise smooth variation** of $\gamma$, and $t_0, \dots, t_r$ are its **dividing points**. If one can take $r = 1$, it is called a **smooth variation**. The variables are $(t, s)$, where $t$ is the time of the curve and $s$ is the parameter of the variation. The curve with $s$ fixed is $f_s(t) = f(t, s)$.

Partial derivatives and covariant derivatives of $f$ are those of $f_i$ on each $[t_{i-1}, t_i] \times (-\delta, \delta)$. By (1) below they are determined by $f$, and $\partial_sf$ and $\nabla_s\partial_sf$ have a single value also at $t = t_i$. The field $V(t) = \partial_sf(t, 0)$ is the **variation field** of $f$. If $f(a, s) = \gamma(a)$ and $f(b, s) = \gamma(b)$ for all $s$, we say that $f$ **fixes the endpoints**. The function $E_f(s) = E_g(f_s)$ on $(-\delta, \delta)$ is the energy function of $f$.

Let $f$ be a piecewise smooth variation of $\gamma$ with variation field $V$.

1. (Well defined) $f$ is continuous, every $f_s$ is a piecewise smooth curve, and $V$ is a piecewise smooth field along $\gamma$. On $[t_{i-1}, t_i] \times (-\delta, \delta)$ the partial and covariant derivatives of $f_i$ are determined by $f$. Since $\partial_sf(t, s)$ and $\nabla_s\partial_sf(t, s)$ are determined by the curve $f(t, \cdot)$ alone, their values at $t = t_i$ computed from the left piece and from the right piece agree.
2. (First variation formula) $E_f$ is infinitely differentiable, and for all $s \in (-\delta, \delta)$ we have $E_f'(s) = \sum_{i=1}^{r}\int_{t_{i-1}}^{t_i} g(\nabla_t\partial_sf, \partial_tf)\,dt$, where the integrand is taken at $(t, s)$. At $s = 0$ we have $E_f'(0) = g(V, \gamma')(b) - g(V, \gamma')(a) + \sum_{i=1}^{r-1} g(V(t_i), \gamma'(t_i-) - \gamma'(t_i+)) - \sum_{i=1}^{r}\int_{t_{i-1}}^{t_i} g(V, \nabla_t\gamma')\,dt$. At $a$ and $b$ the symbol $\gamma'$ means $\gamma'(a+)$ and $\gamma'(b-)$.
3. (Constructing variations) If $X$ is a piecewise smooth field along $\gamma$, there is $\delta > 0$ such that $f(t, s) = \exp(\gamma(t) \frown sX(t))$ is defined on $[a, b] \times (-\delta, \delta)$ and is a piecewise smooth variation of $\gamma$ with variation field $X$. It is called the **exponential variation** given by $X$. If $\gamma$ and $X$ are smooth, $f$ is a smooth variation. At all $(t, s)$ the curve $f(t, \cdot)$ is a geodesic and $\nabla_s\partial_sf = 0$. If $X(t) = 0$, then $f(t, s) = \gamma(t)$ for all $s$. If $\gamma(a) = \gamma(b)$ and $X(a) = X(b)$, then $f(a, s) = f(b, s)$ for all $s$.
4. (Critical points are geodesics) The following two are equivalent.
   - (a) $E_f'(0) = 0$ for all piecewise smooth variations $f$ of $\gamma$ that fix the endpoints.
   - (b) $\gamma$ is a geodesic.
5. (First variation of length) Suppose that $|\gamma'(t)|_g$ is a positive constant $c$ except at finitely many points. Then on some open interval containing $0$ the function sending $s$ to $\ell_g(f_s)$ is infinitely differentiable, and its derivative at $0$ is $c^{-1}E_f'(0)$.
:::

## 직관

양 끝을 못에 걸어 땅 위에 놓은 고무줄을 생각합시다. 고무줄의 모양을 조금 바꾸어 보면 에너지가 늘거나 줄어듭니다. 어느 쪽으로 밀어도 처음 변화율이 $0$이면 고무줄은 가만히 있습니다. 그런 모양이 측지선이라는 것이 (4)입니다.

(2)의 식은 어느 쪽으로 밀면 에너지가 줄어드는지 알려 줍니다. 곡선의 안쪽에서는 가속도 $\nabla_t\gamma'$의 방향으로 밀면 줄어듭니다. 굽은 길을 안쪽으로 당기는 것과 같습니다. 꺾인 점에서는 두 속도의 차 $\gamma'(t_i+) - \gamma'(t_i-)$의 방향으로, 곧 모서리의 안쪽으로 밀면 줄어듭니다. 양 끝의 항은 끝점을 끌고 갈 때의 변화입니다. 오른쪽 끝을 속도의 방향으로 당기면 길어집니다.

어떤 방향으로 밀지 마음대로 정할 수 있어야 (4)를 증명할 수 있습니다. (3)이 그 일을 합니다. 시각 $t$의 점을 $X(t)$ 방향의 측지선을 따라 $s$만큼 밀면 됩니다.

## 증명

:::idea
적분 안에서 $s$로 미분한다. 미분의 순서를 바꾸면 $\nabla_s\partial_tf = \nabla_t\partial_sf$이고, 내적의 미분법을 거꾸로 쓰면 조각마다 끝의 항이 나온다. (4)는 가속도에 조각의 끝에서 $0$인 함수를 곱한 벡터장과, 한 꺾인 점에서만 $0$이 아닌 벡터장을 차례로 쓴다.
:::

:::hint
(4)에서 먼저 $V(t_i) = 0$이 되는 벡터장으로 조각마다 측지선이라는 것을 보이라. 그러면 (2)에는 꺾인 점의 항만 남는다.
:::

:::hint
(3)에서 $\delta$를 시각에 상관없이 하나로 잡으려면 $[t_{i-1}, t_i] \times \{0\}$이 콤팩트라는 것을 쓰라.
:::

:::proof
"공변미분 (n)"은 사상을 따른 공변미분, "지수 (n)"은 지수 사상의 번호이다. $K_i = [t_{i-1}, t_i]$로 쓴다. 다음을 두 번 쓴다.

(띠) $O \subseteq \mathbb{R}^2$가 열린집합이고 $K_i \times \{0\} \subseteq O$이면 양수 $\delta'$이 있어 $K_i \times (-\delta', \delta') \subseteq O$이다.

$K_i \times \{0\}$은 콤팩트이므로([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)) [[lebesgue-number-lemma|르베그 수 보조정리]]의 (1)에 의해 양수 $\delta'$이 있어 그 모든 점에서 반지름이 $\delta'$인 열린 공이 $O$에 포함된다. 이것이 (띠)이다.

**(1).** $f$는 유한 개의 닫힌 띠 $K_i \times (-\delta, \delta)$마다 연속이므로 연속이다. $f_s$는 $K_i$마다 매끄럽다. $K_i$의 안쪽에서 $f_i$의 편도함수와 공변미분은 열린집합 위의 $f$로 정해지고(공변미분 (1)의 (나)), $t = t_{i-1}$과 $t = t_i$에서는 안쪽에서의 값의 극한이다. $s$를 $(t, s)$로 보내는 사상에 공변미분 (5)를 쓰면, $\partial_sf(t, \cdot)$은 곡선 $f(t, \cdot)$의 속도이고 $\nabla_s\partial_sf(t, \cdot)$은 그 속도의 공변미분이다. 따라서 둘은 곡선 $f(t, \cdot)$만으로 정해진다. $V$는 $K_i$마다 $t$에서의 값이 $\partial_sf_i(t, 0)$인 매끄러운 사상이고 $t_i$에서 값이 하나이므로 조각마다 매끄러운 벡터장이다.

**(2).** $F_i = \frac{1}{2}g(\partial_tf_i, \partial_tf_i)$는 $Q_i$에서 매끄럽고 $E_f(s) = \sum_i\int_{K_i}F_i(t, s)\,dt$이다. $0 < c < \delta$이면 $F_i$와 그 편도함수는 $K_i \times [-c, c]$에서 연속이므로, [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)에 의해 $|s| < c$에서 적분 안을 미분할 수 있다. $\partial_sF_i$에도 같은 말을 되풀이하면 $E_f$는 무한 번 미분가능하다. 공변미분 (3)과 (4)에 의해
$$
\begin{aligned}
\partial_sF_i &= g(\nabla_s\partial_tf_i, \partial_tf_i) \\
&= g(\nabla_t\partial_sf_i, \partial_tf_i)
\end{aligned}
$$
이다. 이것이 첫 식이다. $s = 0$에서 $K_i$ 위의 적분할 함수는 공변미분 (3)과 (5)에 의해
$$
\begin{aligned}
&g(\nabla_tV, \gamma') \\
&\quad = g(V, \gamma')' - g(V, \nabla_t\gamma')
\end{aligned}
$$
이다. 적분하면 $K_i$에서 끝의 항 $g(V(t_i), \gamma'(t_i-)) - g(V(t_{i-1}), \gamma'(t_{i-1}+))$가 나온다. $i$에 대하여 더하고 $V(t_i)$를 포함한 항을 모으면 둘째 식이다.

**(3).** 점들을 잘 잡아 $K_i$마다 $\gamma$와 $X$가 매끄럽다고 하자. 공변미분 (7)에 의해 $K_i$를 포함하는 열린구간 $\hat{K}_i$ 위로 $\gamma|_{K_i}$와 $X|_{K_i}$를 늘린 매끄러운 $\hat{\gamma}_i$와 $\hat{X}_i$가 있다. $(t, s)$를 $\hat{\gamma}_i(t) \frown s\hat{X}_i(t)$로 보내는 사상 $\hat{K}_i \times \mathbb{R} \to TM$은 매끄럽고, 지수 (1)에 의해 $\mathscr{E}$는 $TM$에서 열린집합이므로
$$
\begin{aligned}
&Q_i = \{(t, s) \in \hat{K}_i \times \mathbb{R} : \\
&\quad \hat{\gamma}_i(t) \frown s\hat{X}_i(t) \in \mathscr{E}\}
\end{aligned}
$$
는 열린집합이다. $\gamma(t) \frown 0 \in \mathscr{E}$이므로 $K_i \times \{0\} \subseteq Q_i$이다. (띠)의 $\delta'$ 가운데 가장 작은 것을 $\delta$라 하면 $K_i \times (-\delta, \delta) \subseteq Q_i$이다. $f_i(t, s) = \exp(\hat{\gamma}_i(t) \frown s\hat{X}_i(t))$는 매끄럽고 $K_i \times (-\delta, \delta)$에서 $f$와 같다. 지수 (1)에 의해 $f(t, 0) = \gamma(t)$이다. $\gamma$와 $X$가 매끄러우면 $r = 1$로 잡는다.

지수 (2)에 의해 $f(t, s)$는 $\gamma(t)$에서 속도 $X(t)$로 출발한 측지선의 $s$에서의 값이다. 따라서 $f(t, \cdot)$은 측지선이고 $\nabla_s\partial_sf = 0$이며 $\partial_sf(t, 0) = X(t)$이다. $X(t) = 0$이면 이 측지선은 상수 곡선이다. 마지막 문장은 $f$의 식에서 나온다.

**(4).** $\gamma$가 측지선이면 매끄럽고 $\nabla_t\gamma' = 0$이므로 $f$가 끝점을 고정하면 (2)의 모든 항이 $0$이다.

거꾸로 (가)를 가정하고, $\gamma$가 매끄러운 조각 $K_1, \dots, K_r$을 잡는다. $K_i$에서 $X(t) = (t - t_{i-1})(t_i - t)\nabla_t\gamma'(t)$로 정한 $X$는 모든 $t_i$에서 $0$이므로 조각마다 매끄러운 벡터장이고, $X$가 주는 지수 변분은 끝점을 고정한다. (2)에 의해
$$
\begin{aligned}
0 = -\sum_{i=1}^{r}\int_{t_{i-1}}^{t_i} &(t - t_{i-1})(t_i - t) \\
&\cdot |\nabla_t\gamma'|_g^2\,dt
\end{aligned}
$$
이다. 적분할 함수는 연속이고 $0$ 이상이므로 $K_i$의 안쪽에서, 따라서 연속성에 의해 $K_i$ 전체에서 $\nabla_t\gamma' = 0$이다. 곧 $\gamma|_{K_i}$는 측지선이다.

이제 $1 \le i \le r - 1$이라 하고 $z = \gamma'(t_i-) - \gamma'(t_i+)$라 하자. $z$를 $\gamma$를 따라 평행하게 옮긴 벡터장([[parallel-transport|평행 운반]]의 (4)의 (ii))에, $t_i$에서 $1$이고 다른 $t_j$에서 $0$이며 $K_j$마다 일차식인 함수를 곱한 것을 $X$라 하자. $X$가 주는 지수 변분은 끝점을 고정하고, (2)에서 남는 항은 $E_f'(0) = g(z, z)$뿐이다. 따라서 $z = 0$이다. $p = \gamma(t_i)$, $v = \gamma'(t_i+) = \gamma'(t_i-)$라 하면 리만 측지선의 (4)의 (ii)에 의해 $K_i$와 $K_{i+1}$에서 모두 $\gamma(t) = \gamma_{p,v}(t - t_i)$이므로 $\gamma$는 $K_i \cup K_{i+1}$에서 측지선이다. 모든 $i$에서 그러하므로 $\gamma$는 $[a, b]$에서 측지선이다(리만 측지선의 (2)의 (ii)).

**(5).** $K_i$에서 $|\gamma'|_g$는 연속이므로 $c$이고, $\partial_tf_i(t, 0) \ne 0$이다. $\{(t, s) \in Q_i : \partial_tf_i(t, s) \ne 0\}$은 $K_i \times \{0\}$을 포함하는 열린집합이므로 (띠)에 의해 양수 $\delta' \le \delta$가 있어 모든 $i$와 $K_i \times (-\delta', \delta')$에서 $\partial_tf_i \ne 0$이다. 거기서 $|\partial_tf_i|_g$는 매끄럽고
$$
\begin{aligned}
\partial_s|\partial_tf_i|_g &= \frac{g(\nabla_s\partial_tf_i, \partial_tf_i)}{|\partial_tf_i|_g} \\
&= \frac{\partial_sF_i}{|\partial_tf_i|_g}
\end{aligned}
$$
이다. (2)에서처럼 적분 안을 미분할 수 있고, $s = 0$에서 분모는 $c$이다.
:::

## 예시와 반례

:::example[구면의 위도원]
단위구면 $\mathbb{S}^2$에서 $0 < \theta < \pi$인 상수 $\theta$에 대하여 $\gamma(t) = (\sin\theta\cos t, \sin\theta\sin t, \cos\theta)$($0 \le t \le 2\pi$)는 위도원입니다. 모든 점을 경선을 따라 남쪽으로 미는 변분 $f(t, s) = (\sin(\theta + s)\cos t, \sin(\theta + s)\sin t, \cos(\theta + s))$의 에너지 함수는 $E_f(s) = \pi\sin^2(\theta + s)$이고 $E_f'(0) = 2\pi\sin\theta\cos\theta$입니다. 북반구($\theta < \pi/2$)에서 남쪽으로 밀면 에너지가 커지고 적도에서는 $0$입니다. 적도만 측지선이라는 것과 맞습니다.
:::

:::example[꺾인 점 펴기]
$\mathbb{R}^2$에서 $(-1, 0)$부터 $(0, 1)$까지, 다시 $(1, 0)$까지 각각 시간 $1$ 동안 고르게 가는 곡선은 시각 $1$에서 꺾입니다. 앞의 속도는 $(1, 1)$, 뒤의 속도는 $(1, -1)$이고 차는 $(0, 2)$입니다. 꺾인 점을 $(0, 1 - s)$로 내리는 변분에서 $V(1) = (0, -1)$이므로 (2)에 의해 $E_f'(0) = -2$입니다. 직접 계산하면 $E_f(s) = 1 + (1 - s)^2$이고 미분계수는 $-2$입니다.
:::

:::example[끝점을 움직일 때]
$\gamma$가 단위 속력 측지선이고 왼쪽 끝은 고정한 채 오른쪽 끝을 $V(b)$ 방향으로 움직이면 (5)에 의해 길이의 변화율은 $g(V(b), \gamma'(b))$입니다. 오른쪽 끝이 측지선과 수직으로 움직이면 변화율은 $0$입니다. 평면에서 원 위의 점이 중심까지의 거리를 바꾸지 않고 움직이는 것이 그 예입니다.
:::

:::counterexample[임계점이지만 최소가 아닌 곡선]
(4)는 측지선이 에너지를 가장 작게 한다고 말하지 않습니다. 단위구면의 적도를 따라 $(1, 0, 0)$에서 $(0, 1, 0)$까지 길게 도는 호는 측지선이므로 끝점을 고정한 모든 변분에서 $E_f'(0) = 0$입니다. 그러나 [[energy-of-a-curve|곡선의 에너지와 길이]]의 (2)에 의해 속력이 일정한 곡선의 에너지는 시간이 같으면 길이의 제곱에 비례하므로, 고르게 가는 짧은 호의 에너지가 더 작습니다.
:::

:::counterexample[속력이 일정하지 않으면 길이와 에너지의 변화율은 다르다]
(5)에서 속력의 조건을 뺄 수 없습니다. $\mathbb{R}^1$에서 $\gamma(t) = t + t^2$($0 \le t \le 1$)과 $f(t, s) = t + t^2 + s(t - t^2)$을 생각합시다. 끝점이 고정되고 작은 $s$에서 $f_s$는 증가하므로 길이는 늘 $2$입니다. 길이의 변화율은 $0$입니다. 그러나 $E_f'(0) = \int_0^1 (1 - 2t)(1 + 2t)\,dt = -\frac{1}{3}$입니다.
:::

## 확인 질문

:::check[(3)의 지수 변분이 $X(t) = 0$인 시각에서 점을 움직이지 않는 까닭은 무엇인가?]
$f(t, s) = \exp(\gamma(t) \frown 0)$이고 이것은 $\gamma(t)$입니다. 그래서 $X(a) = 0$이고 $X(b) = 0$이면 지수 변분은 끝점을 고정합니다.
:::

:::check[상수 곡선에서 (2)의 식은 무엇을 말하는가?]
$\gamma' = 0$이고 $\nabla_t\gamma' = 0$이므로 모든 변분에서 $E_f'(0) = 0$입니다. 끝점을 고정하지 않아도 그렇습니다. 에너지는 $0$ 이상이고 상수 곡선에서 $0$이므로 $s = 0$에서 가장 작다는 것과 맞습니다.
:::
