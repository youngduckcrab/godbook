---
title: 방향 미분계수가 모두 있어도 미분가능하지 않은 예
title_en: Directional Derivatives Without Differentiability
aliases: [편도함수가 있어도 미분가능하지 않은 함수, partial derivatives without differentiability]
kind: proposition
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: "ℝ² 의 원점 밖에서 x₁³/(x₁² + x₂²) 인 함수는 원점에서 연속이고 모든 방향으로 미분가능하지만, 방향의 미분계수가 편도함수의 결합과 달라 전미분가능하지 않다. 원점 밖에서 x₁³x₂/(x₁⁶ + x₂²) 인 함수는 원점에서 모든 방향의 미분계수가 0 이지만, 곡선 x₂ = x₁³ 위에서 값이 1/2 이라 원점에서 연속이 아니고 전미분가능하지 않다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, derivative, limit-of-a-function, real-function-space, standard-basis, norm-in-inner-product-space, metric-space-examples, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, euclidean-metric-on-rn, total-derivative, differentiable-implies-continuous-in-rn, partial-derivative, jacobian-matrix]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.5소절 연습문제 8.3.5, 8.3.6, 8.3.16 (p.43–45); 8.4절 8.4.2소절 Continuously differentiable functions, Proposition 8.4.6 뒤 문단 (p.48)"
    checked: original
    note: "(1)–(3)의 g 는 출처 연습문제 8.3.6(p.44: 원점 밖에서 x²y/(x² + y²) 인 함수에 대하여 편도함수와 모든 단위벡터 방향의 미분계수가 있고 원점에서 연속이지만 원점에서 미분가능하지 않음을 보여라)과 같은 발상이다. (4), (5)의 h 는 출처 연습문제 8.3.16(p.45: x ≠ 0 에서 y(x² + y²)/x 인 함수는 원점에서 모든 방향의 미분계수가 0 이지만 원점에서 연속이 아니다)과 같은 발상이다. 출처 연습문제 8.3.5(p.43–44: xy/(x² + y²) 는 편도함수가 모든 점에서 있지만 원점에서 연속이 아니다)도 편도함수만으로는 미분가능하지 않다는 것을 보이는 예이다. 출처는 p.48 의 Proposition 8.4.6 뒤에서 편도함수가 있다고 미분가능하지는 않고 'f may not even be continuous' 라고 적고 앞 절과 이 절의 연습문제를 가리킨다."
  - ref: trench-real-analysis
    loc: "5.2 Continuous Real-Valued Functions of n Variables, 연습문제 5.2.3, trench_real_analysis.tex:22358–22381; 5.3 Partial Derivatives and the Differential, 본문 tex:22920–22940; 연습문제 5.3.14, tex:23859–23870"
    checked: original
    note: "출처 본문(tex:22920–22940)은 xy/(x² + y²) 의 원점에서의 두 편도함수가 0 이지만 원점에서 연속이 아니라고 적고, 그래서 미분가능성의 정의는 편도함수의 존재보다 많은 것을 요구해야 한다고 적는다. (4), (5)의 h 는 출처 연습문제 5.3.14(tex:23859: 원점 밖에서 x²y/(x⁶ + 2y²) 인 함수는 원점에서 모든 단위벡터 방향의 미분계수가 있지만 원점에서 연속이 아니다)와 같은 발상이다. (5)와 확인 질문 '$0$이 아닌 실수 $t$에서 $h(t, t^2)$은?'은 출처 연습문제 5.2.3 (c)(tex:22374: x³y⁴/(x² + y⁶)³ 은 원점을 지나는 기울기 a 인 곡선 y = y(x) 를 따라서는 0 으로 다가가지만 원점에서의 극한은 없음을 보여라)와 같은 발상(어떤 곡선들을 따라서는 값이 0 으로 다가가지만 다른 곡선 위에서는 그렇지 않다)이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처 주장 대조, 경계 문장). 자기 검토에서 근거 없는 반례 문장·제목, ‖x‖ 의 원점에서 거짓이던 직관 문장 둘, 기호 겹침(J₁, ι)을 고쳤다."
added: 2026-12-02
updated: 2027-01-01
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를, $\mathbb{R}$에는 보통 거리([[metric-space-examples]]의 (1))를 준다. $e_1$, $e_2$는 $\mathbb{R}^2$의 [[standard-basis|표준기저]]이고 $0 = (0, 0)$은 영벡터이다. 방향으로 미분가능, 방향의 미분계수, 편도함수 $\partial_j$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 실숫값 함수의 미분가능은 [[total-derivative|전미분]]의 것이며, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다.

$x = (x_1, x_2) \ne 0$이면 $x_1^2 + x_2^2 \ne 0$이고 $x_1^6 + x_2^2 \ne 0$이다(아래 증명). 그래서 함수 $g, h : \mathbb{R}^2 \to \mathbb{R}$를

$$
\begin{aligned}
g(x) &= \begin{cases} \dfrac{x_1^3}{x_1^2 + x_2^2} & (x \ne 0), \\[1ex] 0 & (x = 0), \end{cases} \\[1ex]
h(x) &= \begin{cases} \dfrac{x_1^3 x_2}{x_1^6 + x_2^2} & (x \ne 0), \\[1ex] 0 & (x = 0) \end{cases}
\end{aligned}
$$

로 정한다. 다음이 성립한다.

1. ($g$의 방향의 미분계수) 모든 $v = (v_1, v_2) \in \mathbb{R}^2$에서 $g$는 $0$에서 $v$ 방향으로 미분가능하고, 그 미분계수는 $v \ne 0$이면 $v_1^3 (v_1^2 + v_2^2)^{-1}$이고 $v = 0$이면 $0$이다. 특히 $\partial_1 g(0) = 1$이고 $\partial_2 g(0) = 0$이다.
2. ($g$의 연속) 모든 $x \in \mathbb{R}^2$에서 $|g(x)| \le |x_1| \le \lVert x \rVert$이다. 따라서 $g$는 $0$에서 연속이다.
3. ($g$는 미분가능하지 않다) $g$는 $0$에서 미분가능하지 않다.
4. ($h$의 방향의 미분계수) 모든 $v \in \mathbb{R}^2$에서 $h$는 $0$에서 $v$ 방향으로 미분가능하고 그 미분계수는 $0$이다. 특히 $\partial_1 h(0) = \partial_2 h(0) = 0$이다.
5. ($h$는 연속이 아니다) $0$이 아닌 모든 실수 $t$에서 $h(t, t^3) = 2^{-1}$이다. 따라서 $h$는 $0$에서 연속이 아니고, $0$에서 미분가능하지 않다.
:::

:::english
$\mathbb{R}^2$ carries the euclidean metric and its norm $\lVert \cdot \rVert$, and $\mathbb{R}$ the standard metric. $e_1$, $e_2$ is the standard basis of $\mathbb{R}^2$, and $0 = (0, 0)$ is the zero vector. Differentiability in a direction, directional derivatives and the partial derivatives $\partial_j$ are as in the entry on partial and directional derivatives, differentiability of real-valued functions is as in the total derivative entry, and continuity is as in the entry on continuous maps between topological spaces.

If $x = (x_1, x_2) \ne 0$, then $x_1^2 + x_2^2 \ne 0$ and $x_1^6 + x_2^2 \ne 0$ (see the proof). So define functions $g, h : \mathbb{R}^2 \to \mathbb{R}$ by

$$
\begin{aligned}
g(x) &= \begin{cases} \dfrac{x_1^3}{x_1^2 + x_2^2} & (x \ne 0), \\[1ex] 0 & (x = 0), \end{cases} \\[1ex]
h(x) &= \begin{cases} \dfrac{x_1^3 x_2}{x_1^6 + x_2^2} & (x \ne 0), \\[1ex] 0 & (x = 0). \end{cases}
\end{aligned}
$$

The following hold.

1. (Directional derivatives of $g$) For every $v = (v_1, v_2) \in \mathbb{R}^2$, $g$ is differentiable at $0$ in the direction $v$, with directional derivative $v_1^3 (v_1^2 + v_2^2)^{-1}$ if $v \ne 0$ and $0$ if $v = 0$. In particular $\partial_1 g(0) = 1$ and $\partial_2 g(0) = 0$.
2. (Continuity of $g$) For every $x \in \mathbb{R}^2$, $|g(x)| \le |x_1| \le \lVert x \rVert$. Hence $g$ is continuous at $0$.
3. ($g$ is not differentiable) $g$ is not differentiable at $0$.
4. (Directional derivatives of $h$) For every $v \in \mathbb{R}^2$, $h$ is differentiable at $0$ in the direction $v$, with directional derivative $0$. In particular $\partial_1 h(0) = \partial_2 h(0) = 0$.
5. ($h$ is not continuous) For every nonzero real number $t$, $h(t, t^3) = 2^{-1}$. Hence $h$ is not continuous at $0$, and it is not differentiable at $0$.
:::

## 직관

[[jacobian-matrix|야코비 행렬]]의 (3), (4)에 의해, 전미분가능한 함수라면 방향의 미분계수가 모든 방향에서 있을 뿐 아니라 방향 $v$에 대해 일차식 $\partial_1 g(0) v_1 + \partial_2 g(0) v_2$이어야 합니다. 두 함수는 이 조건이 어디서 깨지는지를 보여 줍니다.

$g$는 원점을 지나는 직선마다 그 위에서 일차함수입니다. $g(tv) = t \cdot v_1^3 (v_1^2 + v_2^2)^{-1}$이기 때문입니다. 그래서 모든 방향으로 미분가능하고 원점에서 연속이기도 하지만, 기울기 $v_1^3 (v_1^2 + v_2^2)^{-1}$이 $v$의 일차식이 아닙니다. 대각선 방향 $(1, 1)$에서 편도함수로 예상되는 값은 $1 \cdot 1 + 0 \cdot 1 = 1$인데 실제 기울기는 $\tfrac{1}{2}$입니다((3)).

$h$는 그 일차식 조건마저 통과합니다. 모든 방향의 미분계수가 $0$이므로 영사상이 그 조건에 맞습니다. 그런데 원점을 지나는 직선이 아니라 곡선 $x_2 = x_1^3$을 따라 다가가면 값이 줄곧 $\tfrac{1}{2}$이어서 원점에서 연속조차 아닙니다. 직선 위만 보는 방향의 미분계수로는 곡선을 따라 생기는 일을 알 수 없다는 것이 이 예의 요점입니다.

:::figure{name="partial-derivatives-without-differentiability" alt="함수 g의 그래프인 물결 모양의 파랑 곡면과, 편도함수가 정하는 초록 평면. 대각선 방향의 직선 둘이 원점에서 갈라지는데, 곡면에 놓인 주황 직선이 평면에 놓인 초록 점선보다 완만하다."}
파랑은 $g$의 그래프이고, 초록은 편도함수 $\partial_1 g(0) = 1$, $\partial_2 g(0) = 0$이 정하는 평면입니다. 길이가 $1$인 방향 $v$를 돌려 보면 그래프 위의 주황 직선이 좌표축의 방향에서만 평면에 놓입니다. $v$의 길이가 $1$이어서 대각선 방향의 값은 본문의 $(1, 1)$에서 구한 $\tfrac{1}{2}$과 $1$을 $\sqrt{2}$로 나눈 것입니다. 적힌 값은 반올림했습니다.
:::

## 증명

:::idea
원점을 지나는 직선 위에서 $g$는 일차함수이고 $h$는 $t$의 제곱만큼 빨리 $0$으로 가므로 방향의 미분계수는 정의대로 바로 계산된다. $g$는 대각선 방향의 값이 [[jacobian-matrix|야코비 행렬]]의 (4)의 식과 달라서, $h$는 곡선 위의 값이 $\tfrac{1}{2}$이라 연속이 아니어서 미분가능하지 않다.
:::

:::hint
$t \ne 0$이고 $v \ne 0$이면 $g(tv)$에서 $t^2$을 약분할 수 있습니다.
:::

:::hint
$h(tv)/t$를 약분하면 분모가 $t^4 v_1^6 + v_2^2$이고, 이것은 $v_2^2$보다 작지 않습니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals]]의 번호, "절댓값 (n)"은 [[absolute-value]]의 번호, "편도함수 (n)"은 [[partial-derivative|편도함수와 방향 미분계수]]의 번호, "유클리드 (n)"은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 번호이다. 실수의 계산 (K…)은 [[real-number-arithmetic]]의 것이고, 거듭제곱 $a^k$와 그 법칙은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. $\mathbb{R}^2$의 원소는 두 성분으로 정해지고 덧셈과 스칼라배는 성분마다 한다([[real-function-space|실숫값 함수의 공간]]). $\mathbb{R}^2$ 자신은 [[open-set-in-metric-space|열린집합]]의 (1)에 의해 열린집합이므로, 편도함수 항목의 정의에서 모든 양수 $r$가 "$-r < t < r$인 모든 $t$에서 $tv \in \mathbb{R}^2$"를 만족한다. 아래에서 $v \in \mathbb{R}^2$와 양수 $r$를 하나 잡고 $\alpha_r(t) = g(tv)$, $\beta_r(t) = h(tv)$ ($-r < t < r$)로 둔다.

**분모가 $0$이 아니다.** $x \ne 0$이면 $x_1 \ne 0$이거나 $x_2 \ne 0$이다. 순서 (5)의 (i), (iii)에 의해 $0 \le x_1^2$, $0 \le x_2^2$이고 둘 가운데 하나는 양수이므로 순서 (2)의 (iv)에 의해 $0 < x_1^2 + x_2^2$이다. $x_1^6 = (x_1^3)^2$이고 $x_1 \ne 0$이면 $x_1^3 \ne 0$이므로([[real-number-arithmetic]]의 (K10)) 같은 까닭으로 $0 < x_1^6 + x_2^2$이다. 같은 논법으로 $v \ne 0$이고 $t \ne 0$이면 $tv \ne 0$이다((K10)).

**(1).** $v = 0$이면 편도함수 (4)의 (i)이다. $v \ne 0$이라 하고 $c = v_1^3 (v_1^2 + v_2^2)^{-1}$로 둔다. $t \ne 0$이면 $tv = (tv_1, tv_2) \ne 0$이고, 거듭제곱의 법칙과 (K1)–(K3), (K6)에 의해

$$
\begin{aligned}
g(tv) &= \frac{t^3 v_1^3}{t^2 (v_1^2 + v_2^2)} \\
&= t \cdot c
\end{aligned}
$$

이다. $t = 0$이면 $g(0v) = g(0) = 0 = 0 \cdot c$이다((K9)). 따라서 $\alpha_r(t) = ct$인 일차함수이고, [[derivative|미분계수와 도함수]]의 (1)에 의해 $\alpha_r$은 $0$에서 미분가능하고 $\alpha_r'(0) = c$이다. 편도함수 항목의 정의에 의해 $g$는 $0$에서 $v$ 방향으로 미분가능하고 그 미분계수는 $c$이다. $v = e_1 = (1, 0)$이면 $c = 1 \cdot 1^{-1} = 1$이고, $v = e_2 = (0, 1)$이면 $c = 0$이다.

**(2).** $x = 0$이면 $g(x) = 0$이고 양변이 $0$이다. $x \ne 0$이고 $x_1 = 0$이면 $g(x) = 0 \le |x_1|$이다(절댓값 (2)). $x_1 \ne 0$이면 순서 (5)의 (i), (iii)과 (2)의 (i)에 의해 $0 < x_1^2 \le x_1^2 + x_2^2$이고, 순서 (6)의 (i), (iv)에 의해 $x_1^2 (x_1^2 + x_2^2)^{-1} \le 1$이다. 절댓값 (1), (4), (5), (9)에 의해 $|g(x)| = |x_1| \cdot x_1^2 (x_1^2 + x_2^2)^{-1}$이므로 순서 (4)의 (iii)에 의해 $|g(x)| \le |x_1|$이다. 유클리드 (3)의 (i)과 (2)에 의해 $|x_1| = |x_1 - 0| \le d(x, 0) = \lVert x \rVert$이다.

연속: 양수 $\varepsilon$에 대하여 $\delta = \varepsilon$으로 두면, $d(x, 0) < \delta$인 모든 $x$에서 $|g(x) - g(0)| = |g(x)| \le \lVert x \rVert < \varepsilon$이다. [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)에 의해 $g$는 $0$에서 연속이다.

**(3).** $g$가 $0$에서 미분가능하다고 하자. [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $g$의 $0$에서의 $(1, 1)$ 방향의 미분계수는 $\partial_1 g(0) \cdot 1 + \partial_2 g(0) \cdot 1 = 1$이다((1)). 그런데 (1)에 의해 그 미분계수는 $1^3 (1^2 + 1^2)^{-1} = 2^{-1}$이다. 편도함수 (1)의 (ii)에 의해 방향의 미분계수는 하나로 정해지므로 $2^{-1} = 1$이어야 한다. 그런데 순서 (5)의 (ii)와 (2)의 (ii)에 의해 $1 = 0 + 1 < 1 + 1 = 2$이므로 순서 (6)의 (ii)에 의해 $2^{-1} < 1^{-1} = 1$이고, 순서 (1)의 (i)에 의해 $2^{-1} \ne 1$이다. 이것은 어긋난다. 따라서 $g$는 $0$에서 미분가능하지 않다.

**(4).** $v = 0$이면 편도함수 (4)의 (i)이다. $v_2 = 0$이고 $v_1 \ne 0$이면, 모든 $t$에서 $tv$의 둘째 성분이 $0$이므로 $t \ne 0$에서 $h(tv)$의 분자가 $0$이고 $h(tv) = 0$이며, $h(0) = 0$이다. 그래서 $\beta_r$은 값이 $0$인 상수함수이고 [[derivative|미분계수와 도함수]]의 (1)에 의해 $\beta_r'(0) = 0$이다.

$v_2 \ne 0$이라 하고 $K = |v_1|^3 |v_2|^{-1}$로 둔다. $t \ne 0$이면 $tv \ne 0$이고, 거듭제곱의 법칙과 (K1)–(K3), (K6)에 의해

$$
\begin{aligned}
\frac{\beta_r(t) - \beta_r(0)}{t - 0} &= \frac{t^4 v_1^3 v_2}{t (t^6 v_1^6 + t^2 v_2^2)} \\
&= \frac{t\, v_1^3 v_2}{t^4 v_1^6 + v_2^2}
\end{aligned}
$$

이다. 순서 (5)의 (iii)과 (2)의 (i)에 의해 $0 < v_2^2 \le t^4 v_1^6 + v_2^2$이므로 순서 (6)의 (i), (iv)에 의해 $(t^4 v_1^6 + v_2^2)^{-1} \le (v_2^2)^{-1}$이고, 절댓값 (4), (5), (9)에 의해 위 차분몫의 절댓값은 $|t|\,|v_1|^3 |v_2| (t^4 v_1^6 + v_2^2)^{-1} \le |t|\,|v_1|^3 |v_2|^{-1} = K|t|$ 이하이다(순서 (4)의 (iii)). 양수 $\varepsilon$에 대하여 $\delta = \varepsilon (K + 1)^{-1}$로 두면, $0 < |t| < \delta$이고 $|t| < r$인 모든 $t$에서 차분몫과 $0$의 차의 절댓값은 $K|t| \le (K + 1)|t| < \varepsilon$이다(순서 (2)의 (i), (4)의 (i)). [[limit-of-a-function|함수의 극한]]의 정의에 의해 차분몫은 $0$에서 $0$으로 수렴하고, [[derivative|미분계수와 도함수]]의 정의에 의해 $\beta_r'(0) = 0$이다.

어느 경우든 편도함수 항목의 정의에 의해 $h$는 $0$에서 $v$ 방향으로 미분가능하고 그 미분계수는 $0$이다. $v = e_1$, $e_2$를 넣으면 끝 문장이다.

**(5).** $t \ne 0$이면 $(t, t^3) \ne 0$이고, 거듭제곱의 법칙에 의해 $h(t, t^3) = t^3 t^3 (t^6 + (t^3)^2)^{-1} = t^6 (2t^6)^{-1} = 2^{-1}$이다.

$h$가 $0$에서 연속이라 하자. [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)을 $\varepsilon = 2^{-1}$에 쓰면, $d(x, 0) < \delta$인 모든 $x$에서 $|h(x) - h(0)| < 2^{-1}$인 $\delta > 0$이 있다. $t = 4^{-1}\min\{\delta, 1\}$로 두면 $0 < t \le 4^{-1} < 1$이므로 순서 (4)의 (iii)을 두 번 써서 $t^3 \le t$이다. 유클리드 (3)의 (ii)에 의해 $d((t, t^3), 0) \le |t| + |t^3| \le 2t \le 2^{-1}\min\{\delta, 1\} < \delta$이다(순서 (8)). 그런데 $|h(t, t^3) - h(0)| = 2^{-1}$이므로 $2^{-1} < 2^{-1}$이 되어 순서 (1)의 (i)과 어긋난다. 따라서 $h$는 $0$에서 연속이 아니다. [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (3)에 의해 미분가능한 실숫값 함수는 그 점에서 연속이므로, 그 대우로 $h$는 $0$에서 미분가능하지 않다.
:::

## 확인 질문

:::check[$g$의 원점에서 $v = (1, 2)$ 방향의 미분계수와, 편도함수로 만든 식 $\partial_1 g(0) v_1 + \partial_2 g(0) v_2$의 값은?]
(1)에 의해 미분계수는 $1^3 (1 + 4)^{-1} = \tfrac{1}{5}$입니다. 편도함수로 만든 식의 값은 $1 \cdot 1 + 0 \cdot 2 = 1$입니다. 두 값이 다르므로 [[jacobian-matrix|야코비 행렬]]의 (4)에 의해서도 $g$는 원점에서 미분가능하지 않습니다.
:::

:::check[$0$이 아닌 실수 $t$에서 $h(t, t^2)$은?]
$h(t, t^2) = t^3 t^2 (t^6 + t^4)^{-1} = t^5 \bigl(t^4 (t^2 + 1)\bigr)^{-1} = t (t^2 + 1)^{-1}$입니다. $1 \le t^2 + 1$이므로 이 값의 절댓값은 $|t|$ 이하이고, 그래서 곡선 $x_2 = x_1^2$을 따라 원점에 다가가면 값도 $0$에 다가갑니다. 이 곡선으로는 $h$의 불연속이 보이지 않습니다. 불연속은 (5)의 곡선 $x_2 = x_1^3$에서 드러납니다.
:::
