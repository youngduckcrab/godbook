---
title: 에너지가 유한한 경계값
title_en: Boundary Values of Finite Energy
aliases: [경계 자취의 상, 원 위의 반차 소볼레프 조건, 푸리에 계수로 하는 경계 자취의 판정, trace space of a disc, half-order boundary data, minimal energy extension]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "31A05", "42A16"]
level: undergrad
summary: "원 위의 𝐋² 의 원소 g 가 원판의 𝐇¹ 의 원소의 경계 자취인 것은 푸리에 계수 αₙ, βₙ 에 대하여 n(αₙ² + βₙ²) 의 합이 유한한 것과 같다. 그때 g 를 경계 자취로 갖는 원소 가운데 에너지가 가장 작은 것은 조화함수가 주는 원소이고, 그 에너지는 위의 합에 π 를 곱한 것이다. 연속이지만 경계 자취가 아닌 함수가 있다."
requires: [sobolev-space-h1, boundary-trace-on-circles, fourier-series-and-dirichlet-problem, l2-space-of-an-open-set, mean-value-property-of-harmonic-functions, fourier-basis-of-square-integral-completion, sobolev-functions-on-an-interval, cauchy-schwarz-inequality, poincare-friedrichs-inequality, interior-estimates-for-harmonic-functions]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "Remark 1.11 (p.13)"
    checked: original
    note: "립시츠 영역에서 경계 자취가 되는 조건을 경계 위의 이중적분이 유한하다는 것으로 적고 증명은 다른 책에 맡긴다. 이 항목은 원판에서 같은 물음에 푸리에 계수의 합으로 답한다. 이중적분과의 비교는 하지 않는다."
  - ref: dionne-partial-differential-equations
    loc: "Trace Operators 절의 정리 TraceT0, sobolev.tex:4000–4012"
    checked: original
    note: "반공간에서 경계 자취가 H^k 에서 H^{k−1/2} 로 가는 연속인 전사라는 정리이다. k = 1 인 경우가 (1)과 같은 물음에 대한 답이고, 경계값의 공간을 푸리에 변환의 무게로 정한다. 이 항목은 원판에서 푸리에 계수에 무게 n 을 준 합으로 정한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$p \in \mathbb{R}^2$, $R > 0$이고 $B = B(p, R)$이다. $\mathbf{H}^1(B)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], 경계 자취 $\mathsf{s}_R : \mathbf{H}^1(B) \to \mathbf{L}^2((-\pi, \pi))$는 [[boundary-trace-on-circles|원 위의 경계 자취]], 조화다항식 $\operatorname{hc}_n$, $\operatorname{hs}_n$은 [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 것이고, $J$는 [[l2-space-of-an-open-set|𝐋²((−π, π))]]의 사상이다. $\lVert \mathsf{D}u \rVert^2 = \lVert \mathsf{D}_1u \rVert^2 + \lVert \mathsf{D}_2u \rVert^2$을 $u$의 에너지라 하자. $g \in \mathbf{L}^2((-\pi, \pi))$에 대하여
$$
\begin{aligned}
\alpha_n(g) &= \frac1\pi\langle g, J\kappa_n \rangle \quad (n \ge 0), \\
\beta_n(g) &= \frac1\pi\langle g, J\sigma_n \rangle \quad (n \ge 1)
\end{aligned}
$$
로 둔다. $\kappa_n$과 $\sigma_n$은 $\theta$에서의 값이 $\cos(n\theta)$와 $\sin(n\theta)$인 함수이다. 그리고
$$
\mathcal{E}(g) = \pi\sum_{n=1}^{\infty}n\bigl(\alpha_n(g)^2 + \beta_n(g)^2\bigr)
$$
로 쓴다. 합이 수렴하지 않으면 $\mathcal{E}(g) = \infty$이다.

1. (판정) $g = \mathsf{s}_Ru$인 $u \in \mathbf{H}^1(B)$가 있는 것은 정확히 $\mathcal{E}(g) < \infty$일 때이다.
2. (에너지가 가장 작은 원소) $\mathcal{E}(g) < \infty$라 하자. $\mathsf{s}_Rh = g$이고 모든 $v \in \mathbf{H}^1_0(B)$에서 $\langle \mathsf{D}v, \mathsf{D}h \rangle = 0$인 $h \in \mathbf{H}^1(B)$가 정확히 하나 있다. $\lVert \mathsf{D}h \rVert^2 = \mathcal{E}(g)$이고, $\mathsf{s}_Ru = g$인 모든 $u \in \mathbf{H}^1(B)$에서
   $$
   \lVert \mathsf{D}u \rVert^2 = \mathcal{E}(g) + \lVert \mathsf{D}(u - h) \rVert^2
   $$
   이다. 따라서 $h$는 경계 자취가 $g$인 원소 가운데 에너지가 가장 작은 하나뿐인 원소이다.
3. (조화함수) (2)의 $h$는 $B$ 위의 [[mean-value-property-of-harmonic-functions|조화함수]] $H$가 주는 원소이고, $B$의 모든 점 $x$에서
   $$
   \begin{aligned}
   H(x) &= \frac{\alpha_0(g)}{2} + \sum_{n=1}^{\infty}R^{-n} \\
   &\quad \cdot \bigl(\alpha_n(g)\operatorname{hc}_n(x - p) \\
   &\qquad + \beta_n(g)\operatorname{hs}_n(x - p)\bigr)
   \end{aligned}
   $$
   이다.
4. (연속이지만 경계 자취가 아닌 함수) $\theta$에서의 값이
   $$
   \sum_{k=1}^{\infty}2^{-k}\cos(4^k\theta)
   $$
   인 함수는 실수 전체에서 연속이고 주기가 $2\pi$이지만, 이것이 주는 $\mathbf{L}^2((-\pi, \pi))$의 원소는 $\mathbf{H}^1(B)$의 어떤 원소의 경계 자취도 아니다.
:::

:::english
Let $p \in \mathbb{R}^2$, $R > 0$ and $B = B(p, R)$. Let $\mathsf{s}_R : \mathbf{H}^1(B) \to \mathbf{L}^2((-\pi, \pi))$ be the boundary trace, $\operatorname{hc}_n$, $\operatorname{hs}_n$ the harmonic polynomials of the Fourier series item, and $J$ the map of $\mathbf{L}^2((-\pi, \pi))$. Call $\lVert \mathsf{D}u \rVert^2 = \lVert \mathsf{D}_1u \rVert^2 + \lVert \mathsf{D}_2u \rVert^2$ the energy of $u$. For $g \in \mathbf{L}^2((-\pi, \pi))$ put
$$
\begin{aligned}
\alpha_n(g) &= \frac1\pi\langle g, J\kappa_n \rangle \quad (n \ge 0), \\
\beta_n(g) &= \frac1\pi\langle g, J\sigma_n \rangle \quad (n \ge 1),
\end{aligned}
$$
where $\kappa_n$, $\sigma_n$ have the values $\cos(n\theta)$, $\sin(n\theta)$ at $\theta$, and
$$
\mathcal{E}(g) = \pi\sum_{n=1}^{\infty}n\bigl(\alpha_n(g)^2 + \beta_n(g)^2\bigr),
$$
with $\mathcal{E}(g) = \infty$ if the sum does not converge.

1. (Criterion) There is $u \in \mathbf{H}^1(B)$ with $g = \mathsf{s}_Ru$ exactly when $\mathcal{E}(g) < \infty$.
2. (The element of least energy) Let $\mathcal{E}(g) < \infty$. There is exactly one $h \in \mathbf{H}^1(B)$ with $\mathsf{s}_Rh = g$ and $\langle \mathsf{D}v, \mathsf{D}h \rangle = 0$ for every $v \in \mathbf{H}^1_0(B)$. We have $\lVert \mathsf{D}h \rVert^2 = \mathcal{E}(g)$, and for every $u \in \mathbf{H}^1(B)$ with $\mathsf{s}_Ru = g$
   $$
   \lVert \mathsf{D}u \rVert^2 = \mathcal{E}(g) + \lVert \mathsf{D}(u - h) \rVert^2.
   $$
   Hence $h$ is the only element of least energy among those with boundary trace $g$.
3. (Harmonic function) The $h$ of (2) is given by a harmonic function $H$ on $B$, and at every $x \in B$
   $$
   \begin{aligned}
   H(x) &= \frac{\alpha_0(g)}{2} + \sum_{n=1}^{\infty}R^{-n} \\
   &\quad \cdot \bigl(\alpha_n(g)\operatorname{hc}_n(x - p) \\
   &\qquad + \beta_n(g)\operatorname{hs}_n(x - p)\bigr).
   \end{aligned}
   $$
4. (A continuous function that is not a trace) The function with value
   $$
   \sum_{k=1}^{\infty}2^{-k}\cos(4^k\theta)
   $$
   at $\theta$ is continuous on the real line with period $2\pi$, but the element of $\mathbf{L}^2((-\pi, \pi))$ it gives is not the boundary trace of any element of $\mathbf{H}^1(B)$.
:::

## 직관

원 모양의 철사 틀을 구부려 놓고 비누막을 씌운다고 합시다. 틀의 높이가 $g$이고, 막의 에너지는 기울기의 제곱을 모두 더한 것입니다. 물음은 어떤 틀에 유한한 에너지로 막을 씌울 수 있느냐는 것입니다.

틀이 $\cos(n\theta)$처럼 한 바퀴에 $n$번 물결치면, 물결은 안으로 들어가면서 $(r/R)^n$으로 사그라집니다. $n$이 크면 가장자리의 얇은 띠에서만 휘지만 그만큼 가파릅니다. 띠의 두께는 $\frac1n$쯤이고 기울기의 제곱은 $n^2$쯤이므로 에너지는 $n$쯤입니다. 물결마다 $n$배의 값을 치러야 하고, 그 합이 유한해야 합니다.

원 위의 기울기까지 제곱적분가능하려면 $n^2$배의 값을 치러야 하고, 단지 제곱적분가능하려면 $1$배면 됩니다. 경계 자취의 조건은 그 중간입니다. 그래서 연속이라는 것만으로는 모자랄 수 있고, 아래 반례처럼 값이 뛰는 함수는 들지 못합니다.

## 증명

:::idea
푸리에 급수를 $N$에서 자른 조화다항식 $h_N$을 씁니다. 부분적분으로 $\langle \mathsf{D}u, \mathsf{D}h_N \rangle$을 경계 자취의 푸리에 계수로 적으면, 모든 $u$의 에너지가 부분합을 누른다는 것과 합이 유한할 때 $h_N$이 수렴한다는 것이 함께 나옵니다.
:::

:::hint
$h_N$의 반지름 방향의 미분계수는 반지름이 $R$인 원 위에서 $\frac1R\sum n(\alpha_n\cos n\theta + \beta_n\sin n\theta)$입니다.
:::

:::proof
평행이동하여 $p = 0$으로 둔다. $\alpha_n = \alpha_n(g)$, $\beta_n = \beta_n(g)$로 쓰고
$$
\begin{aligned}
h_N &= \frac{\alpha_0}{2} + \sum_{n=1}^{N}R^{-n}(\alpha_n\operatorname{hc}_n + \beta_n\operatorname{hs}_n), \\
S_N &= \pi\sum_{n=1}^{N}n(\alpha_n^2 + \beta_n^2)
\end{aligned}
$$
으로 둔다. $h_N$은 조화다항식이고 $\mathcal{E}(g)$는 $S_N$의 극한이다. $J_Bh_N$도 $h_N$으로 쓴다.

[[fourier-basis-of-square-integral-completion|𝐋² 의 푸리에 기저]]의 (5)와 [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (1)에 의해 $\frac{1}{\sqrt{2\pi}}J\kappa_0$, $\frac{1}{\sqrt\pi}J\kappa_n$, $\frac{1}{\sqrt\pi}J\sigma_n$($n \ge 1$)은 $\mathbf{L}^2((-\pi, \pi))$의 정규직교 기저이다.

**경계에서의 식.** 모든 $v \in \mathbf{H}^1(B)$에서
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}h_N \rangle \\
&\ = \pi\sum_{n=1}^{N}n\bigl(\alpha_n\alpha_n(\mathsf{s}_Rv) + \beta_n\beta_n(\mathsf{s}_Rv)\bigr)
\end{aligned}
$$
이다. 실제로 [[boundary-trace-on-circles|원 위의 경계 자취]]의 (4)를 $v$와 $\partial_jh_N$이 주는 원소에 쓰고 $j$에 대하여 더하면, $\operatorname{lap}h_N = 0$이므로 왼쪽은 $R\langle \mathsf{s}_Rv, Jq \rangle$이다. $q(\theta)$는 반지름이 $R$인 원 위의 각이 $\theta$인 점에서 $h_N$의 바깥 방향의 미분계수이고, 푸리에 급수와 원판의 디리클레 문제의 (2)에 의해 $h_N$의 값이 $\frac{\alpha_0}{2} + \sum_{n=1}^{N}(r/R)^n(\alpha_n\cos n\theta + \beta_n\sin n\theta)$이므로 $q(\theta) = \frac1R\sum_{n=1}^{N}n(\alpha_n\cos n\theta + \beta_n\sin n\theta)$이다.

$v = h_N$이면 $\alpha_n(\mathsf{s}_Rh_N) = \alpha_n$, $\beta_n(\mathsf{s}_Rh_N) = \beta_n$($1 \le n \le N$)이므로 $\lVert \mathsf{D}h_N \rVert^2 = S_N$이다. 같은 식을 계수를 바꾸어 쓰면 $M < N$일 때 $\lVert \mathsf{D}(h_N - h_M) \rVert^2 = S_N - S_M$이다.

**1과 2의 증명.** $g = \mathsf{s}_Ru$라 하자. 경계에서의 식에서 $v = u$로 두면 $\langle \mathsf{D}u, \mathsf{D}h_N \rangle = S_N = \lVert \mathsf{D}h_N \rVert^2$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $S_N \le \lVert \mathsf{D}u \rVert^2$이다. $N$은 아무 것이나 되므로 $\mathcal{E}(g) \le \lVert \mathsf{D}u \rVert^2 < \infty$이다.

거꾸로 $\mathcal{E}(g) < \infty$라 하자. $M < N$이면 원 위의 경계 자취의 (3)에 의해
$$
\begin{aligned}
&\lVert h_N - h_M \rVert^2 \\
&\ = \int_0^Rr\,\pi\sum_{n=M+1}^{N}\Bigl(\frac rR\Bigr)^{2n}(\alpha_n^2 + \beta_n^2)\,dr \\
&\ \le \pi R^2\sum_{n=M+1}^{N}(\alpha_n^2 + \beta_n^2)
\end{aligned}
$$
이므로 $(h_N)$은 $\mathbf{H}^1(B)$의 코시 수열이다. 극한을 $h$라 하자. $\mathsf{s}_R$은 연속이고 $\mathsf{s}_Rh_N = J\bigl(\frac{\alpha_0}{2} + \sum_{n \le N}(\alpha_n\kappa_n + \beta_n\sigma_n)\bigr)$은 $g$를 위의 기저로 펼친 것의 부분합이므로 $\mathsf{s}_Rh = g$이다. $\lVert \mathsf{D}h \rVert^2 = \lim S_N = \mathcal{E}(g)$이다. $v \in \mathbf{H}^1_0(B)$이면 $\mathsf{s}_Rv = 0$이므로 경계에서의 식의 극한에서 $\langle \mathsf{D}v, \mathsf{D}h \rangle = 0$이다.

$\mathsf{s}_Ru = g$이면 $\mathsf{s}_R(u - h) = 0$이므로 원 위의 경계 자취의 (6)에 의해 $u - h \in \mathbf{H}^1_0(B)$이고 $\langle \mathsf{D}(u - h), \mathsf{D}h \rangle = 0$이다. 이로부터 (2)의 식이 나온다. $u$가 $h$와 같은 두 조건을 만족하거나 에너지가 $\mathcal{E}(g)$이면 $\lVert \mathsf{D}(u - h) \rVert = 0$이고, [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에 의해 $u = h$이다.

**3의 증명.** $h_N$은 $B$에서 조화이고 $\mathbf{L}^2(B)$에서 $h$로 수렴하므로 [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (3)에 의해 $h = J_BH$인 조화함수 $H$가 있고 $B$의 모든 점에서 $h_N(x) \to H(x)$이다.

**4의 증명.** 함수를 $\phi$, 그것이 주는 원소를 $g$라 하자. $2^{-k}$의 합이 수렴하므로 급수는 고르게 수렴하고 $\phi$는 연속이다. 항별로 적분하면 $\alpha_{4^k}(g) = 2^{-k}$이므로 $n = 4^k$인 항 $n\alpha_n(g)^2$은 모두 $4^k \cdot 4^{-k} = 1$이다. 따라서 $\mathcal{E}(g) = \infty$이고 (1)에 의해 $g$는 경계 자취가 아니다.
:::

## 예시와 반례

:::example[물결 하나]
$g = J\kappa_m$($m \in \mathbb{N}$)이면 $\alpha_m(g) = 1$이고 다른 계수는 $0$이므로 $\mathcal{E}(g) = \pi m$입니다. $h$는 $(r/R)^m\cos(m\theta)$가 주는 원소입니다. $m = 1$이면 $h$는 $x_1/R$이 주고, 기울기의 크기가 $1/R$인 평면이므로 에너지는 $\pi R^2 \cdot R^{-2} = \pi$입니다.
:::

:::example[꺾인 경계값]
$-\pi < \theta < \pi$에서 $|\theta|$가 주는 원소를 $g$라 합시다. $n$이 홀수이면 $\alpha_n(g) = -\frac{4}{\pi n^2}$이고 짝수인 $n \ge 2$에서는 $0$이며 $\beta_n(g) = 0$입니다. $n\alpha_n(g)^2 = \frac{16}{\pi^2n^3}$의 합은 수렴하므로 $g$는 경계 자취입니다. 이 꺾인 틀에는 유한한 에너지로 막을 씌울 수 있습니다.
:::

:::counterexample[뛰는 경계값]
$0 < \theta < \pi$에서 $1$, $-\pi < \theta < 0$에서 $-1$인 함수가 주는 원소를 $g$라 합시다. $n$이 홀수이면 $\beta_n(g) = \frac{4}{\pi n}$이고 다른 계수는 모두 $0$입니다. $n\beta_n(g)^2 = \frac{16}{\pi^2n}$을 홀수 $n$에 대하여 더하면 발산하므로 $\mathcal{E}(g) = \infty$입니다. 반은 $1$, 반은 $-1$인 경계값은 $\mathbf{L}^2$의 원소이지만 $\mathbf{H}^1(B)$의 원소의 경계 자취가 아닙니다.
:::

## 확인 질문

:::check[원판의 반지름을 바꾸면 경계 자취가 되는 g 의 범위가 달라지는가?]
달라지지 않습니다. $\mathcal{E}(g)$에는 $R$가 나오지 않습니다. 평면에서는 원판을 늘여도 에너지가 그대로이기 때문입니다.
:::

:::check[경계 자취가 g 인 원소는 몇 개이며 그 에너지의 범위는 어떠한가?]
$\mathcal{E}(g) < \infty$이면 그런 원소 전체는 $h + v$($v \in \mathbf{H}^1_0(B)$)이므로 무한히 많습니다. 에너지는 $\mathcal{E}(g) + \lVert \mathsf{D}v \rVert^2$이고, $v$에 상수를 곱하여 바꾸면 $\mathcal{E}(g)$ 이상의 모든 실수가 나옵니다.
:::
