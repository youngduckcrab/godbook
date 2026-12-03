---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2절 Path integrals, Example 9.2.16 (p.79)과 9.2.4소절 Exercises, 연습문제 9.2.7 (p.81)"
    note: "문제 '속력이 1 + t² 인 곡선'과 'V 자로 꺾인 곡선'은 출처 Example 9.2.16(반원을 따른 f(x, y) = x 의 호의 길이에 대한 적분)과 연습문제 9.2.7(주어진 매개화로 단위 정사각형과 단위원의 호의 길이를 정의대로 계산하라)과 같은 종류의 계산이다. 출처의 곡선은 단위원과 단위 정사각형이고 sin, cos 를 쓴다."
added: 2026-12-03
---

:::exercise[속력이 1 + t² 인 곡선]
$t \in [0, 1]$에서의 값이 $\gamma(t) = \bigl(t - \tfrac{1}{3}t^3,\ t^2\bigr)$인 $\gamma : [0, 1] \to \mathbb{R}^2$를 생각한다.

1. $\gamma$가 $[0, 1]$ 위의 연속미분가능한 곡선이고 모든 $t \in [0, 1]$에서 $\lVert \gamma'(t) \rVert = 1 + t^2$임을 보여라.
2. 호의 길이 함수 $s_\gamma$와 길이 $\ell(\gamma)$를 구하고, $\ell(\gamma)$를 $\lVert \gamma(1) - \gamma(0) \rVert$와 비교하라.
3. $\gamma$를 호의 길이로 다시 매길 때 쓰는 함수 $h : [0, \ell(\gamma)] \to [0, 1]$에 대하여 $h(\tfrac{13}{24})$와 $h'(\tfrac{13}{24})$를 구하라.
4. $x \in \mathbb{R}^2$에서의 값이 $x_2$인 함수의 선적분 $\int_\gamma x_2\,ds$를 구하라.
:::

:::solution
**1.** $\gamma$의 성분은 $\gamma_1(t) = t - \tfrac{1}{3}t^3$, $\gamma_2(t) = t^2$이다. [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 거듭제곱 함수 $t$, $t^2$, $t^3$을 $[0, 1]$로 제한한 것은 연속미분가능하고 도함수는 차례로 $1$, $2t$, $3t^2$이며, 같은 항목의 (3)에 의해 그 상수배와 차도 연속미분가능하다. 그래서 $\gamma_1$, $\gamma_2$는 연속미분가능하고 $\gamma_1'(t) = 1 - t^2$, $\gamma_2'(t) = 2t$이다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 정의에 의해 $\gamma$는 연속미분가능한 곡선이고 $\gamma'(t) = (1 - t^2, 2t)$이다.

[[norm-in-inner-product-space|내적공간의 노름]]의 (8)에 의해
$$
\begin{aligned}
\lVert \gamma'(t) \rVert^2 &= (1 - t^2)^2 + (2t)^2 \\
&= 1 + 2t^2 + t^4 = (1 + t^2)^2
\end{aligned}
$$
이다. $0 \le 1 + t^2$이므로 [[square-root-exists]]의 (2)($\sqrt{aa} = a$)에 의해 $\lVert \gamma'(t) \rVert = 1 + t^2$이다.

**2.** $0 < t \le 1$이면 [[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해
$$
s_\gamma(t) = \int_0^t (1 + \tau^2)\,d\tau = t + \tfrac{1}{3}t^3
$$
이고, $t = 0$이면 [[arc-length-function|호의 길이 함수]]의 (1)에 의해 $s_\gamma(0) = 0$이어서 같은 식이 성립한다. 같은 항목의 (1)에 의해 $\ell(\gamma) = s_\gamma(1) = \tfrac{4}{3}$이다.

$\gamma(0) = (0, 0)$, $\gamma(1) = (\tfrac{2}{3}, 1)$이므로 $\lVert \gamma(1) - \gamma(0) \rVert = \sqrt{\tfrac{4}{9} + 1} = \tfrac{\sqrt{13}}{3}$이다. $\tfrac{13}{9} < \tfrac{16}{9}$이므로 [[square-root-exists]]의 (2)에 의해 $\tfrac{\sqrt{13}}{3} < \tfrac{4}{3} = \ell(\gamma)$이고, [[length-of-a-curve|곡선의 길이]]의 (1)이 말하는 부등식이 등호 없이 성립한다.

**3.** 1에서 모든 $t$에서 $\lVert \gamma'(t) \rVert = 1 + t^2 \ge 1$이므로 $\gamma'(t) \ne 0_{\mathbb{R}^2}$이다. [[arc-length-function|호의 길이 함수]]의 (3)의 (i), (ii)에 의해 $s_\gamma : [0, 1] \to [0, \tfrac{4}{3}]$는 전단사이고 $h$는 그 역함수이다. $s_\gamma(\tfrac{1}{2}) = \tfrac{1}{2} + \tfrac{1}{24} = \tfrac{13}{24}$이므로 $h(\tfrac{13}{24}) = \tfrac{1}{2}$이다. 같은 (ii)에 의해
$$
h'(\tfrac{13}{24}) = \lVert \gamma'(\tfrac{1}{2}) \rVert^{-1} = \bigl(1 + \tfrac{1}{4}\bigr)^{-1} = \tfrac{4}{5}
$$
이다.

**4.** [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $|y_2 - z_2| \le \lVert y - z \rVert$이므로 $x \in \mathbb{R}^2$에서의 값이 $x_2$인 함수는 연속이고(양수 $\varepsilon$마다 $\delta = \varepsilon$으로 잡는다), 따라서 $\gamma$의 상 위에서 연속이다. [[line-integral-of-a-function|함수의 선적분]]의 정의와 1에 의해
$$
\begin{aligned}
\int_\gamma x_2\,ds &= \int_0^1 t^2 (1 + t^2)\,dt \\
&= \int_0^1 (t^2 + t^4)\,dt \\
&= \tfrac{1}{3} + \tfrac{1}{5} = \tfrac{8}{15}
\end{aligned}
$$
이다. 마지막 계산은 2와 같이 적분의 선형성과 거듭제곱의 적분으로 한다.
:::

:::exercise[V 자로 꺾인 곡선]
$t \in [-1, 1]$에서의 값이 $\gamma(t) = (t, |t|)$인 $\gamma : [-1, 1] \to \mathbb{R}^2$와 분할 $P = \{-1, 0, 1\}$을 생각한다.

1. $\gamma$가 $P$에 대해 조각마다 연속미분가능함을 보이고 $\ell(\gamma)$를 구하라.
2. $\int_\gamma x_2\,ds$와 $\int_\gamma x_1\,ds$를 구하라. 여기서 피적분함수는 $x \in \mathbb{R}^2$에서의 값이 각각 $x_2$, $x_1$인 함수이다.
:::

:::solution
**1.** $-1 \le t \le 0$이면 $|t| = -t$이고 $0 \le t \le 1$이면 $|t| = t$이므로 $\gamma|_{[-1, 0]}(t) = (t, -t)$, $\gamma|_{[0, 1]}(t) = (t, t)$이다. [[continuously-differentiable|연속미분가능한 함수]]의 (3), (4)에 의해 두 제한의 성분은 연속미분가능하므로 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 정의에 의해 두 제한은 연속미분가능한 곡선이고, 도함수는 늘 $(1, -1)$과 $(1, 1)$이다. 따라서 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]]의 정의에 의해 $\gamma$는 $P$에 대해 조각마다 연속미분가능하고 $\gamma_P = (\gamma|_{[-1, 0]}, \gamma|_{[0, 1]})$이다.

[[norm-in-inner-product-space|내적공간의 노름]]의 (8)에 의해 $\lVert (1, \pm 1) \rVert = \sqrt{2}$이다. [[riemann-integral]]의 (5)(상수함수의 적분)에 의해 두 곡선의 길이는 모두 $\sqrt{2} \cdot 1 = \sqrt{2}$이고, [[length-of-a-curve|곡선의 길이]]의 (7)과 곡선열의 길이의 정의에 의해
$$
\ell(\gamma) = \ell(\gamma_P) = \sqrt{2} + \sqrt{2} = 2\sqrt{2}
$$
이다.

**2.** $x$에서의 값이 $x_1$, $x_2$인 좌표 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 연속이므로 두 곡선의 상 위에서 연속이다. [[line-integral-of-a-function|함수의 선적분]]의 (7)의 (v)와 곡선열을 따른 선적분의 정의에 의해 $\int_\gamma x_2\,ds$는 두 곡선을 따른 선적분의 합이다. [[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해 $\int_{-1}^{0} t\,dt = -\tfrac{1}{2}$, $\int_0^1 t\,dt = \tfrac{1}{2}$이므로
$$
\begin{aligned}
\int_\gamma x_2\,ds &= \int_{-1}^{0} (-t)\sqrt{2}\,dt \\
&\quad + \int_0^1 t\sqrt{2}\,dt \\
&= \tfrac{\sqrt{2}}{2} + \tfrac{\sqrt{2}}{2} = \sqrt{2}
\end{aligned}
$$
이고
$$
\begin{aligned}
\int_\gamma x_1\,ds &= \int_{-1}^{0} t\sqrt{2}\,dt \\
&\quad + \int_0^1 t\sqrt{2}\,dt \\
&= -\tfrac{\sqrt{2}}{2} + \tfrac{\sqrt{2}}{2} = 0
\end{aligned}
$$
이다. $x_2 \ge 0$인 곡선 위에서 첫째 값은 $0$ 이상이고([[line-integral-of-a-function|함수의 선적분]]의 (3)), 둘째 값은 두 조각에서 부호만 다르다.
:::

:::exercise[길이가 0 인 곡선열]
$\Gamma = (\gamma_1, \dots, \gamma_k)$가 곡선열이라 하자. $\ell(\Gamma) = 0$인 것은 정확히 모든 $\gamma_j$가 상수 곡선일 때임을 보이고, 이때 $\Gamma$의 상이 한 점으로 된 집합임을 보여라.
:::

:::solution
$\gamma_j$의 정의역을 $[a_j, b_j]$라 하자.

모든 $\gamma_j$가 상수 곡선이면 [[length-of-a-curve|곡선의 길이]]의 (3)에 의해 모든 $j$에서 $\ell(\gamma_j) = 0$이므로 $\ell(\Gamma) = \sum_{j=1}^{k} \ell(\gamma_j) = 0$이다.

거꾸로 $\ell(\Gamma) = 0$이라 하자. 같은 항목의 (1)에 의해 모든 $j$에서 $0 \le \ell(\gamma_j)$이다. 어떤 $j_0$에서 $0 < \ell(\gamma_{j_0})$이면 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (6)에 의해 $0 < \ell(\Gamma)$가 되어 가정과 어긋난다. 그래서 모든 $j$에서 $\ell(\gamma_j) = 0$이고, (3)에 의해 모든 $\gamma_j$는 상수 곡선이다.

이때 $\gamma_j$의 값을 $c_j$라 하자. [[chain-of-curves|곡선열]]의 정의에 의해 $1 \le j < k$이면 $c_j = \gamma_j(b_j) = \gamma_{j+1}(a_{j+1}) = c_{j+1}$이다. $j$에 대한 귀납으로 모든 $j$에서 $c_j = c_1$이다. $\Gamma$의 상은 $\gamma_j$의 상 $\{c_j\}$들의 합집합이므로 $\{c_1\}$이다. $k = 1$이어도 같다.
:::

:::exercise[닫힌 곡선과 지나는 점까지의 거리]
$\gamma : [a, b] \to \mathbb{R}^n$이 $[a, b]$ 위의 연속미분가능한 닫힌 곡선이라 하자.

1. 모든 $t \in [a, b]$에서 $2\lVert \gamma(t) - \gamma(a) \rVert \le \ell(\gamma)$임을 보여라.
2. "닫힌"이라는 가정을 빼면 1의 부등식이 성립하지 않는 곡선을 하나 들어라.
:::

:::solution
**1.** $t = a$이거나 $t = b$이면 $\gamma(b) = \gamma(a)$이므로 왼쪽은 $0$이고, [[length-of-a-curve|곡선의 길이]]의 (1)에 의해 $0 \le \ell(\gamma)$이다.

$a < t < b$라 하자. 같은 항목의 (2)에 의해
$$
\ell(\gamma) = \ell(\gamma|_{[a, t]}) + \ell(\gamma|_{[t, b]})
$$
이고, 같은 (2)의 마지막 부등식을 두 제한에 쓰면 $\lVert \gamma(t) - \gamma(a) \rVert \le \ell(\gamma|_{[a, t]})$, $\lVert \gamma(b) - \gamma(t) \rVert \le \ell(\gamma|_{[t, b]})$이다. $\gamma(b) = \gamma(a)$이고 [[norm-in-inner-product-space|내적공간의 노름]]의 (3)에 의해 $\lVert \gamma(a) - \gamma(t) \rVert = \lVert \gamma(t) - \gamma(a) \rVert$이므로, 두 부등식을 더해 $2\lVert \gamma(t) - \gamma(a) \rVert \le \ell(\gamma)$를 얻는다.

**2.** $p \ne q$인 $p$, $q \in \mathbb{R}^n$에 대한 선분 곡선 $\sigma_{p,q}$는 닫힌 곡선이 아니다($\sigma_{p,q}(0) = p \ne q = \sigma_{p,q}(1)$). [[length-of-a-curve|곡선의 길이]]의 (4)에 의해 $\ell(\sigma_{p,q}) = \lVert q - p \rVert$이고, $t = 1$에서 $2\lVert \sigma_{p,q}(1) - \sigma_{p,q}(0) \rVert = 2\lVert q - p \rVert$이다. [[norm-in-inner-product-space|내적공간의 노름]]의 (1)에 의해 $0 < \lVert q - p \rVert$이므로 $2\lVert q - p \rVert > \lVert q - p \rVert = \ell(\sigma_{p,q})$이다.
:::

:::exercise[그래프 곡선의 길이의 아래 어림]
$a < b$이고 $u : [a, b] \to \mathbb{R}$가 연속미분가능한 실함수라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\sqrt{(b - a)^2 + (u(b) - u(a))^2} \\
   &\quad \le \int_a^b \sqrt{1 + u'(x)^2}\,dx
   \end{aligned}
   $$
2. 실수 $m$, $k$에 대하여 $u(x) = mx + k$이면 1의 두 변이 같음을 보여라.
3. $\tfrac{\sqrt{5}}{2} \le \int_0^1 \sqrt{1 + x^2}\,dx \le \sqrt{2}$임을 보여라.
:::

:::solution
**1.** $u$의 그래프 곡선 $\beta$([[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (8)의 1)는 $[a, b]$ 위의 연속미분가능한 곡선이고 시작점이 $(a, u(a))$, 끝점이 $(b, u(b))$이다. [[length-of-a-curve|곡선의 길이]]의 (8)에 의해 $\ell(\beta) = \int_a^b \sqrt{1 + u'(x)^2}\,dx$이고, 같은 항목의 (1)에 의해 $\lVert \beta(b) - \beta(a) \rVert \le \ell(\beta)$이다. [[norm-in-inner-product-space|내적공간의 노름]]의 (8)에 의해
$$
\begin{aligned}
&\lVert (b - a,\ u(b) - u(a)) \rVert \\
&\quad = \sqrt{(b - a)^2 + (u(b) - u(a))^2}
\end{aligned}
$$
이므로 부등식이 성립한다.

**2.** [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 $u$는 연속미분가능하고 $u'$은 값이 $m$인 상수함수이다. [[riemann-integral]]의 (5)에 의해 오른쪽은 $(b - a)\sqrt{1 + m^2}$이다. 왼쪽은 $u(b) - u(a) = m(b - a)$이고 $0 < b - a$이므로 [[square-root-exists]]의 (2)에 의해
$$
\begin{aligned}
&\sqrt{(b - a)^2(1 + m^2)} \\
&\quad = \sqrt{(b - a)^2}\,\sqrt{1 + m^2} \\
&\quad = (b - a)\sqrt{1 + m^2}
\end{aligned}
$$
이다.

**3.** $u(x) = \tfrac{1}{2}x^2$인 $u : [0, 1] \to \mathbb{R}$는 연속미분가능하고 $u'(x) = x$이다([[continuously-differentiable|연속미분가능한 함수]]의 (3), (4)). $u(1) - u(0) = \tfrac{1}{2}$이므로 1의 왼쪽은 $\sqrt{1 + \tfrac{1}{4}} = \tfrac{\sqrt{5}}{2}$이고, 아래 어림이 나온다. $0 \le x \le 1$이면 $1 + x^2 \le 2$이므로 [[square-root-exists]]의 (2)에 의해 $\sqrt{1 + x^2} \le \sqrt{2}$이다. 피적분함수는 연속이어서 적분가능하고(곡선의 길이의 정의), [[monotonicity-of-the-integral|적분의 단조성]]과 [[riemann-integral]]의 (5)에 의해 적분은 $\sqrt{2} \cdot 1 = \sqrt{2}$ 이하이다.
:::

:::exercise[x₁ 이 유리수인지로 정한 함수]
$f : \mathbb{R}^2 \to \mathbb{R}$를 $x_1$이 유리수이면 $f(x) = 1$, 무리수이면 $f(x) = 0$으로 정한다.

1. 선분 곡선 $\sigma = \sigma_{(0,0),(1,0)}$에 대하여, $t$에서의 값이 $f(\sigma(t))\,\lVert \sigma'(t) \rVert$인 함수 $[0, 1] \to \mathbb{R}$가 리만 적분가능하지 않음을 보여라. 이로부터 $f$가 $\sigma$의 상 위에서 연속이 아님을 이끌어라.
2. 선분 곡선 $\tau = \sigma_{(0,0),(0,1)}$에 대하여 $f$는 $\tau$의 상 위에서 연속임을 보이고 $\int_\tau f\,ds$를 구하라.
:::

:::solution
**1.** [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (3)에 의해 $\sigma(t) = (t, 0)$이고 $\sigma'(t) = (1, 0)$이므로 $\lVert \sigma'(t) \rVert = 1$이다. 따라서 주어진 함수의 $t$에서의 값은 $t$가 유리수이면 $1$, 무리수이면 $0$이고, 이 함수는 $[0, 1]$ 위의 [[dirichlet-function|디리클레 함수]] $D$이다. 같은 항목의 (4)에 의해 $D$의 하적분은 $0$, 상적분은 $1$이어서 서로 다르므로, [[riemann-integral]]의 정의에 의해 $D$는 리만 적분가능하지 않다.

$f$가 $\sigma$의 상 $K$ 위에서 연속이라면 [[line-integral-of-a-function|함수의 선적분]]의 정의 문단이 말하는 대로 이 함수는 연속이고 리만 적분가능해야 한다. 그러므로 $f$는 $K$ 위에서 연속이 아니고, $\int_\sigma f\,ds$는 정의되지 않는다. 선적분의 정의에서 "상 위에서 연속"이라는 가정은 피적분함수가 적분가능하도록 보장하는 몫을 한다.

**2.** $\tau(t) = (0, t)$이므로 $\tau$의 상 $K'$의 모든 점의 첫째 좌표는 유리수 $0$이고 $f$는 $K'$ 위에서 값이 $1$이다. 제한 $f|_{K'}$은 상수함수이므로 [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 연속이고, $f$는 $K'$ 위에서 연속이다. $\lVert \tau'(t) \rVert = \lVert (0, 1) \rVert = 1$이므로 [[riemann-integral]]의 (5)에 의해
$$
\int_\tau f\,ds = \int_0^1 1 \cdot 1\,dt = 1
$$
이다. 이 값은 [[length-of-a-curve|곡선의 길이]]의 (4)의 $\ell(\tau) = 1$과 같다.
:::
