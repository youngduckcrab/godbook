---
title: 리만 거리의 예
title_en: "Examples of Riemannian Distances"
aliases: ["유클리드 공간의 리만 거리", "점을 뺀 평면의 거리", "가장 짧은 곡선이 없는 예", "examples of Riemannian distance"]
kind: proposition
field: differential-geometry
msc: ["53B20", "53C20"]
level: undergrad
summary: "부분공간에 내적 하나로 준 계량의 거리가 그 내적의 거리라는 것, 원점을 뺀 평면에서는 거리를 주는 가장 짧은 곡선이 없을 수 있다는 것, 상반평면의 계량의 거리가 쌍곡 거리라는 것, 원에서는 공간의 거리보다 크다는 것, 유한한 구간이 한쪽으로 무한히 길어지는 계량을 계산한다."
requires: [riemannian-distance, length-in-a-riemannian-metric, isometry-of-riemannian-manifolds, riemannian-metric-examples, hyperbolic-distance, plane-and-complex-plane, natural-logarithm, subspace, convex-set, piecewise-c1-function, path-connected-space, cauchy-schwarz-inequality, continuous-image-of-connected, intermediate-value-theorem-for-connected-spaces, chain-of-curves, hyperbolic-length, shortest-curves-in-the-half-plane, circle-curve]
proof: full
sources:
  - ref: bishop-riemannian-geometry
    loc: "1.3 Distance, Problem 1.17, p.8"
    checked: original
    note: "출처는 유클리드 공간의 표준 계량이 정하는 거리가 보통 거리와 같다는 것을 연습문제로 두고, 속도를 두 점을 잇는 벡터에 나란한 성분과 수직인 성분으로 나누라는 도움말을 준다. (1)은 그 나란한 성분을 적분하는 방법을 내적 하나로 준 계량에 쓴 것이다. (2)–(5)는 직접 계산했다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 길이 함수의 기호 충돌, 인용 번호 하나, 반례의 빠진 까닭을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $m$, $n$은 자연수이다. 리만 거리 $d_g$는 [[riemannian-distance|리만 거리와 그 위상]], 길이 $\ell_g$는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]], 리만 등거리사상은 [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 것이고, 유도 계량, 부분공간의 내적으로 준 계량, 상반공간 $\mathsf{U}^n$의 계량은 [[riemannian-metric-examples|리만 계량의 예]]의 것이다. 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], $\varpi(x) = x_1 + x_2i$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

다음이 성립한다.

1. (부분공간과 볼록한 열린집합)
   - (i) $E$가 $\mathbb{R}^N$의 $m$차원 [[subspace|부분공간]]이고 $\beta$가 $E$ 위의 내적이며 모든 점에서 $g_p = \beta$이면, 모든 $x, y \in E$에서 $d_g(x, y) = \sqrt{\beta(x - y, x - y)}$이다. 이 값은 $t \in [0, 1]$에서의 값이 $(1 - t)x + ty$인 선분 곡선의 길이이다.
   - (ii) $U \subseteq \mathbb{R}^n$이 공집합이 아니고 [[convex-set|볼록]]인 열린집합이고 $g$가 유도 계량이면 $d_g(x, y) = \lVert x - y \rVert$이다. 특히 $\mathbb{R}^n$의 유도 계량의 리만 거리는 유클리드 거리이다.
2. (가장 짧은 곡선이 없을 수 있다) $M = \mathbb{R}^2 - \{0\}$에 유도 계량을 주면 $d_g((-1, 0), (1, 0)) = 2$이지만, $(-1, 0)$에서 $(1, 0)$으로 가는 $M$ 안의 조각마다 연속미분가능한 곡선의 길이는 모두 $2$보다 크다.
3. (상반평면) $\mathsf{U}^2$의 계량 $g_p(v, w) = p_2^{-2}\langle v, w \rangle$에 대하여, 모든 $x, y \in \mathsf{U}^2$에서 $d_g(x, y) = d_{\mathfrak{H}}(\varpi(x), \varpi(y))$이다. 또 $x$에서 $y$로 가는 $\mathsf{U}^2$ 안의 조각마다 연속미분가능한 곡선 가운데 길이가 $d_g(x, y)$인 것이 있다.
4. (원) $\mathbb{S}^1$에 유도 계량을 주면 $2\sqrt{2} \le d_g((1, 0), (-1, 0)) \le \pi$이다. 따라서 $d_g((1, 0), (-1, 0)) > \lVert (1, 0) - (-1, 0) \rVert = 2$이다.
5. (한쪽으로 무한히 긴 구간) $M = \{te_1 : 0 < t < 1\}$에 $g_{te_1}(v, w) = t^{-2}v_1w_1$을, $M' = \{se_1 : s > 0\}$에 유도 계량을 주자. $F(te_1) = (-\ln t)e_1$은 $M$에서 $M'$으로 가는 리만 등거리사상이고, $d_g(se_1, te_1) = |\ln s - \ln t|$이다.
:::

:::english
Let $N$, $m$, $n$ be positive integers.

1. (Subspaces and convex open sets)
   - (i) If $E$ is an $m$-dimensional subspace of $\mathbb{R}^N$, $\beta$ is an inner product on $E$ and $g_p = \beta$ at every point, then $d_g(x, y) = \sqrt{\beta(x - y, x - y)}$ for all $x, y \in E$. This is the length of the segment curve on $[0, 1]$ with value $(1 - t)x + ty$ at $t$.
   - (ii) If $U \subseteq \mathbb{R}^n$ is a nonempty convex open set and $g$ is the induced metric, then $d_g(x, y) = \lVert x - y \rVert$. In particular the Riemannian distance of the induced metric on $\mathbb{R}^n$ is the Euclidean distance.
2. (There may be no shortest curve) For the induced metric on $M = \mathbb{R}^2 - \{0\}$ we have $d_g((-1, 0), (1, 0)) = 2$, but every piecewise continuously differentiable curve in $M$ from $(-1, 0)$ to $(1, 0)$ has length greater than $2$.
3. (The half-plane) For the metric $g_p(v, w) = p_2^{-2}\langle v, w \rangle$ on $\mathsf{U}^2$, $d_g(x, y) = d_{\mathfrak{H}}(\varpi(x), \varpi(y))$ for all $x, y \in \mathsf{U}^2$. Moreover some piecewise continuously differentiable curve in $\mathsf{U}^2$ from $x$ to $y$ has length $d_g(x, y)$.
4. (The circle) For the induced metric on $\mathbb{S}^1$, $2\sqrt{2} \le d_g((1, 0), (-1, 0)) \le \pi$. Hence $d_g((1, 0), (-1, 0)) > \lVert (1, 0) - (-1, 0) \rVert = 2$.
5. (An interval that is infinitely long at one end) Give $M = \{te_1 : 0 < t < 1\}$ the metric $g_{te_1}(v, w) = t^{-2}v_1w_1$ and $M' = \{se_1 : s > 0\}$ the induced metric. Then $F(te_1) = (-\ln t)e_1$ is a Riemannian isometry from $M$ to $M'$, and $d_g(se_1, te_1) = |\ln s - \ln t|$.
:::

## 직관

리만 거리는 길의 길이로 정했으므로, 평면에서 정말 보통 거리가 나오는지는 확인해야 할 일입니다. (1)이 그것을 확인합니다. 어느 길로 가든 도착점 쪽으로 나아간 몫만 모아도 이미 두 점 사이의 거리이고, 옆으로 벗어난 만큼은 길이를 늘릴 뿐입니다.

(2)에서는 평면에서 점 하나를 뺐습니다. 거리는 그대로 $2$입니다. 빠진 점을 아주 가까이 비켜 가면 되기 때문입니다. 그러나 비켜 가는 만큼은 반드시 길어지므로 길이가 꼭 $2$인 길은 없습니다. 거리를 최솟값이 아니라 하한으로 정한 까닭을 보여 주는 예입니다.

(5)의 구간은 눈으로 보기에는 길이가 $1$보다 짧지만, $0$ 쪽으로 갈수록 자가 촘촘해져 아무리 가도 끝에 닿지 않습니다. $1$ 쪽의 끝은 유한한 거리에 있습니다.

## 증명

:::idea
아래쪽에서 누르는 부등식은 속도와 고정된 단위벡터의 내적을 적분해 얻는다. 점을 뺀 평면과 원에서는 곡선이 지나야 하는 점을 사잇값 정리로 찾고 거기서 둘로 나눈다.
:::

:::hint
(2)에서 곡선의 첫째 성분은 $-1$에서 $1$로 간다. 첫째 성분이 $0$인 순간의 점은 원점이 아니다.
:::

:::proof
아래에서 "길이 (n)"은 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]], "거리 (n)"은 [[riemannian-distance|리만 거리와 그 위상]], "PC (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다.

**(1).** (i) $E$는 볼록하므로 두 점을 잇는 선분이 $E$ 안의 연속 경로이고, 따라서 연결이다([[path-connected-space|경로연결 공간]]의 (3)). 아래에서도 볼록집합이 연결이라는 것을 이렇게 쓴다. $|v|_\beta = \sqrt{\beta(v, v)}$로 쓴다. $x = y$이면 양쪽이 $0$이다. $x \ne y$라 하고 $e = |y - x|_\beta^{-1}(y - x)$라 하자. 선분 곡선은 $E$ 안에 있고 속도가 늘 $y - x$이므로 길이가 $|y - x|_\beta$이고, $d_g(x, y) \le |y - x|_\beta$이다.

$\gamma : [a, b] \to E$가 $x$에서 $y$로 가는 조각마다 연속미분가능한 곡선이라 하자. $w \in E$에서의 값이 $\beta(w, e)$인 함수는 선형이므로 $\theta(t) = \beta(\gamma(t), e)$는 $\mathsf{PC}^1[a, b]$에 들고 유한 개의 점을 빼고 $\theta'(t) = \beta(\gamma'(t), e)$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $\theta'(t) \le |\gamma'(t)|_\beta$이므로 PC (3)의 (iii)과 (6)에 의해
$$
\begin{aligned}
\ell_g(\gamma) &\ge \int_a^b \theta' = \beta(y - x, e) \\
&= |y - x|_\beta
\end{aligned}
$$
이다. 하한을 취하면 반대쪽 부등식이 나온다.

(ii) $U$는 볼록하므로 연결이고, $x$에서 $y$로 가는 선분 곡선은 $U$ 안에 있고 길이가 $\lVert x - y \rVert$이다. 거리 (5)의 (iv)에 의해 $\lVert x - y \rVert \le d_g(x, y)$이다.

**(2).** $M$은 $(s, \tau)$에서의 값이 $(s\cos\tau, s\sin\tau)$인 연속함수에 의한 볼록집합 $\{(s, \tau) : s > 0\}$의 상이므로 연결이다([[continuous-image-of-connected|연결공간의 연속 상]]의 (2)). $p = (-1, 0)$, $q = (1, 0)$이라 하자. 거리 (5)의 (iv)에 의해 $d_g(p, q) \ge 2$이다. $\varepsilon > 0$이면 $p$에서 $(0, \varepsilon)$으로, 다시 $q$로 가는 선분 둘을 이은 곡선은 원점을 지나지 않고 길이가 $2\sqrt{1 + \varepsilon^2} \le 2 + 2\varepsilon$이다. 따라서 $d_g(p, q) = 2$이다.

$\gamma : [a, b] \to M$이 $p$에서 $q$로 가는 조각마다 연속미분가능한 곡선이라 하자. 첫째 성분은 연속이고 $a$에서 $-1$, $b$에서 $1$이므로 [[intermediate-value-theorem-for-connected-spaces|연결공간에서의 사잇값 정리]]의 (3)에 의해 $\gamma(t) = (0, s)$인 $t \in (a, b)$가 있다. $\gamma(t) \in M$이므로 $s \ne 0$이다. 길이 (2)의 (i)과 거리 (4)의 (i), (5)의 (iv)에 의해
$$
\begin{aligned}
\ell_g(\gamma) &\ge \lVert (0, s) - p \rVert + \lVert q - (0, s) \rVert \\
&= 2\sqrt{1 + s^2} > 2
\end{aligned}
$$
이다.

**(3).** $\mathsf{U}^2$은 볼록하므로 연결이다. $\gamma : [a, b] \to \mathsf{U}^2$이 $x$에서 $y$로 가는 곡선이고 분할 $P$에 대해 조각마다 연속미분가능하다고 하자. $\gamma_P$는 $\varpi(x)$에서 $\varpi(y)$로 가는 $\mathfrak{H}$ 안의 [[chain-of-curves|곡선열]]이다. $|\gamma'(t)|_g = \lVert \gamma'(t) \rVert/\gamma_2(t)$이고 $\varpi$는 노름을 보존하므로, [[hyperbolic-length|곡선의 쌍곡 길이]]의 (1)과 PC (3)의 (i)에 의해 $\ell_g(\gamma) = \ell_{\mathfrak{H}}(\gamma_P)$이다. [[shortest-curves-in-the-half-plane|두 점을 잇는 가장 짧은 곡선]]의 (2)에 의해 $\ell_g(\gamma) \ge d_{\mathfrak{H}}(\varpi(x), \varpi(y))$이므로 $d_g(x, y) \ge d_{\mathfrak{H}}(\varpi(x), \varpi(y))$이다. 같은 항목의 (4)에 의해 쌍곡 길이가 $d_{\mathfrak{H}}(\varpi(x), \varpi(y))$이고 $x$에서 $y$로 가는 연속미분가능한 곡선이 있으므로, 등호와 둘째 문장이 성립한다.

**(4).** $\mathbb{S}^1$은 [[circle-curve|원 곡선]]의 (1)의 (iii)에 의해 구간의 연속 상이므로 연결이다. $p = (1, 0)$, $q = (-1, 0)$이라 하자. $t$에서의 값이 $(\cos t, \sin t)$인 $[0, \pi]$ 위의 곡선은 $p$에서 $q$로 가고 속도의 노름이 $1$이므로 $d_g(p, q) \le \pi$이다. $\gamma : [a, b] \to \mathbb{S}^1$이 $p$에서 $q$로 가는 조각마다 연속미분가능한 곡선이면 (2)에서처럼 첫째 성분이 $0$인 $t \in (a, b)$가 있고, 그때 $\gamma(t)$는 $(0, 1)$이거나 $(0, -1)$이다. 두 점은 모두 $p$, $q$와의 유클리드 거리가 $\sqrt{2}$이므로 (2)에서처럼 $\ell_g(\gamma) \ge 2\sqrt{2}$이다.

**(5).** $F$는 매끄러운 전단사이고 $se_1$에서의 값이 $\exp(-s)e_1$인 역함수도 매끄럽다. $d_{te_1}F(v) = -t^{-1}v$이므로 $\lVert d_{te_1}F(v) \rVert = t^{-1}|v_1| = |v|_g$이다. 따라서 $F$는 리만 등거리사상이다. $M$과 $M'$은 볼록하므로 연결이고, 거리 (5)의 (ii)와 (1)의 (ii)에 의해 $d_g(se_1, te_1) = |(-\ln s) - (-\ln t)| = |\ln s - \ln t|$이다.
:::

## 예시와 반례

:::example[상반평면의 세로 방향]
$0 < a < b$이면 (3)에 의해 $d_g((0, a), (0, b)) = d_{\mathfrak{H}}(ai, bi)$입니다. 쌍곡 거리의 (1)에서 $\cosh d = (a^2 + b^2)/(2ab)$이고, 이것은 $\cosh\ln(b/a)$와 같으므로 거리는 $\ln(b/a)$입니다. $(0, a)$에서 $(0, b)$로 곧게 오르는 곡선의 길이와 같습니다.
:::

:::example[기울어진 자로 잰 평면의 거리]
$\mathbb{R}^2$에 $\beta(v, w) = 2v_1w_1 + v_1w_2 + v_2w_1 + 2v_2w_2$로 준 계량의 거리는 (1)에 의해 $\sqrt{2a^2 + 2ab + 2b^2}$입니다. 여기서 $(a, b)$는 두 점의 차입니다. 원점에서 $(1, 1)$까지는 $\sqrt{6}$이고 $(1, -1)$까지는 $\sqrt{2}$입니다. 가장 짧은 곡선은 여전히 선분이지만 방향에 따라 거리가 다릅니다.
:::

:::counterexample[볼록하지 않으면 유도 계량의 거리는 유클리드 거리보다 클 수 있다]
$M = \mathbb{R}^2 - \{(x, 0) : x \le 0\}$은 열린집합이고, 모든 점이 $(1, 0)$과 $M$ 안의 선분으로 이어지므로 연결입니다. 유도 계량을 줍시다. $p = (-1, 1)$, $q = (-1, -1)$이면 $\lVert p - q \rVert = 2$이지만, $p$에서 $q$로 가는 $M$ 안의 곡선은 둘째 성분이 $0$인 점 $(s, 0)$을 지나야 하고 이때 $s > 0$입니다. 따라서 길이는 $2\sqrt{(1 + s)^2 + 1}$ 이상이고, 이 수는 $2\sqrt{2}$보다 큽니다. 그러므로 $d_g(p, q) \ge 2\sqrt{2}$입니다.
:::

## 확인 질문

:::check[(2)의 $M$에서 $(-1, 0)$과 $(0, 1)$의 거리는 얼마이고, 그 길이의 곡선이 있는가?]
거리는 $\sqrt{2}$이고 있습니다. 두 점을 잇는 선분은 원점을 지나지 않으므로 $M$ 안에 있고 길이가 $\sqrt{2}$입니다. 유클리드 거리보다 짧은 곡선은 없으므로 이것이 가장 짧습니다.
:::

:::check[(5)에서 $s$를 고정하고 $t$를 $0$과 $1$에 가까이 보내면 $d_g(se_1, te_1)$은 어떻게 되는가?]
$t$가 $0$에 가까워지면 $-\ln t$가 한없이 커지므로 거리도 한없이 커집니다. $t$가 $1$에 가까워지면 $\ln t$가 $0$에 가까워지므로 거리는 $-\ln s$에 가까워집니다. $0$ 쪽의 끝은 무한히 멀고 $1$ 쪽의 끝은 유한한 거리에 있습니다.
:::
