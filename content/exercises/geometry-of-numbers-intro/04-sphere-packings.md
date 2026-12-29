---
written_by: Claude
status: reviewed
sources:
  - ref: cohn-packing-coding-ground-states
    loc: "3절, Proposition 3.1과 증명 (p.9) — 문제 '공을 더 넣을 자리가 없는 채우기' 1의 사실과 발상(반지름을 두 배로 하면 공간을 덮는다). 여기서는 격자 채우기만 다루고 기본 칸의 부피로 증명한다"
  - ref: hahnle-lattices-and-convex-bodies
    loc: "3장 연습문제, chapter03-voronoi.tex:672–681 — 문제 '가장 짧은 벡터의 개수' 1과 같은 발상(2배 격자의 잉여류마다 벡터가 두 개 이하). 그 연습문제는 보로노이 세포의 면을 정하는 벡터를 세고, 여기서는 가장 짧은 벡터를 센다"
added: 2026-12-29
---

:::exercise[근 격자의 쌍대 격자로 하는 채우기]
$n \ge 2$라 하자.

1. $\delta\bigl(\mathfrak{L}(\mathrm{D}_n)^{*}\bigr)$를 $\kappa_n$으로 나타내어라. $n = 2$, $n = 3$, $n \ge 4$로 나누어 답하라.
2. $n = 2, 3, 4$에서 1의 값을 $\pi$로 적고 $\delta_n$과 견주어라.
3. $n \ge 5$이면 $\delta\bigl(\mathfrak{L}(\mathrm{D}_n)^{*}\bigr) < \delta(\mathfrak{L}(\mathrm{D}_n))$임을 보여라.
:::

:::solution
**1.** [[root-lattices-a-and-d|근 격자]]의 (2)와 [[dual-lattice|쌍대 격자]]의 (2)에 의해 $\mathfrak{L}(\mathrm{D}_n)^{*}$의 여부피는 $\frac{1}{2}$이다. 근 격자의 (4)에 의해 이 격자는 $\mathbb{Z}^n \cup (s + \mathbb{Z}^n)$이고 $s = \frac{1}{2}(e_1 + \cdots + e_n)$이다. $\mathbb{Z}^n$의 $0$이 아닌 원소의 노름의 최솟값은 $1$이다. $s + \mathbb{Z}^n$의 원소는 모든 성분의 절댓값이 $\frac{1}{2}$ 이상이므로 노름이 $\frac{\sqrt{n}}{2}$ 이상이고, $s$의 노름이 그 값이다. 따라서 $\lambda_1$은 $1$과 $\frac{\sqrt{n}}{2}$ 가운데 크지 않은 쪽이고, [[lattice-packing-density|채우기 밀도]]의 정의에서 밀도는 $2\kappa_n\bigl(\frac{\lambda_1}{2}\bigr)^n$이다.

- $n = 2$이면 $\lambda_1 = \frac{\sqrt{2}}{2}$이고 밀도는 $2\kappa_2 \cdot \frac{1}{8} = \frac{\kappa_2}{4}$이다.
- $n = 3$이면 $\lambda_1 = \frac{\sqrt{3}}{2}$이고 밀도는 $2\kappa_3 \cdot \frac{3\sqrt{3}}{64} = \frac{3\sqrt{3}}{32}\kappa_3$이다.
- $n \ge 4$이면 $\lambda_1 = 1$이고 밀도는 $\frac{2\kappa_n}{2^n}$이다.

**2.** [[volume-of-the-n-ball|n차원 공의 부피]]의 (2)와 (3)에서 $\kappa_2 = \pi$, $\kappa_3 = \frac{4\pi}{3}$, $\kappa_4 = \frac{\pi^2}{2}$이다. $\delta_n$은 [[densest-lattice-packings-in-low-dimensions|가장 조밀한 격자 채우기]]의 (2), (3), (4)의 값이다.

| $n$ | 1의 값 | 어림값 | $\delta_n$의 어림값 |
|---|---|---|---|
| $2$ | $\pi/4$ | $0.785$ | $0.907$ |
| $3$ | $\sqrt{3}\,\pi/8$ | $0.680$ | $0.740$ |
| $4$ | $\pi^2/16$ | $0.617$ | $0.617$ |

$n = 4$에서는 $\delta_4 = \frac{\pi^2}{16}$과 정확히 같고, $n = 2, 3$에서는 더 작다.

**3.** [[packing-examples|격자 채우기 밀도의 예]]의 (2)에 의해 $\delta(\mathfrak{L}(\mathrm{D}_n)) = \frac{\kappa_n}{2^{n/2} \cdot 2}$이다. $n \ge 4$에서 1의 값을 이것으로 나누면
$$
\frac{2\kappa_n}{2^n} \cdot \frac{2^{n/2} \cdot 2}{\kappa_n} = 2^{2 - n/2}
$$
이고, $n \ge 5$이면 지수가 음수이므로 $1$보다 작다.
:::

:::exercise[육각 격자의 부분격자]
$L$은 $\mathbb{R}^2$의 육각 격자이고 $m$은 자연수이다. $\mathfrak{L}'$은 $L$에서 지표가 $m$인 $L$의 부분군이다.

1. $\lambda_1(\mathfrak{L}') \le \sqrt{m}\,\lambda_1(L)$이고, 등호가 성립하는 것은 정확히 $\mathfrak{L}'$이 육각 격자일 때임을 보여라.
2. 지표가 $m$이고 1의 등호가 성립하는 부분군이 있는 것은 정확히 $m = k^2 - kl + l^2$인 정수 $k$, $l$이 있을 때임을 보여라.
3. $m = 2$일 때 $\lambda_1(\mathfrak{L}')$의 가장 큰 값을 구하라.
:::

:::solution
$v$를 $L$의 가장 짧은 벡터, $c = \lVert v \rVert = \lambda_1(L)$이라 하고 $R = \operatorname{Rt}(2\pi/3)$으로 두자.

**1.** [[lattice-in-rn|ℝⁿ 의 격자]]의 (2)의 (i)에 의해 $\mathfrak{L}'$은 격자이고 $\operatorname{covol}(\mathfrak{L}') = m\operatorname{covol}(L)$이다. [[gauss-reduced-basis-in-the-plane|가우스 축소 기저]]의 (4)에 의해 $\gamma(\mathfrak{L}') \le \gamma_2 = \gamma(L)$이고, 등호가 성립하는 것은 정확히 $\mathfrak{L}'$이 육각 격자일 때이다. $n = 2$일 때 $\gamma(\mathfrak{L}') = \frac{\lambda_1(\mathfrak{L}')^2}{\operatorname{covol}(\mathfrak{L}')}$이므로 이 부등식은
$$
\frac{\lambda_1(\mathfrak{L}')^2}{m\operatorname{covol}(L)} \le \frac{\lambda_1(L)^2}{\operatorname{covol}(L)}
$$
이고, 정리하면 $\lambda_1(\mathfrak{L}')^2 \le m\lambda_1(L)^2$이다. 등호의 조건도 그대로 옮겨진다.

**2.** 등호가 성립하는 $\mathfrak{L}'$이 있다고 하자. $\mathfrak{L}'$의 가장 짧은 벡터는 $L$의 원소이므로 [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (4)의 (i)에 의해 $kv + lRv$($k, l \in \mathbb{Z}$)의 꼴이고, 노름의 제곱은 $(k^2 - kl + l^2)c^2$이다. 이것이 $mc^2$이므로 $m = k^2 - kl + l^2$이다.

거꾸로 $m = k^2 - kl + l^2$이라 하자. $v' = kv + lRv \in L$로 두면 $\lVert v' \rVert^2 = mc^2 > 0$이다. $v + Rv + R^2v = 0$이므로 $R^2v = -v - Rv$이고
$$
\begin{aligned}
Rv' &= kRv + lR^2v \\
&= -lv + (k - l)Rv \in L
\end{aligned}
$$
이다. $v'$과 $Rv'$은 일차독립이므로 육각 격자 $\mathfrak{L}'$을 정하고, $\mathfrak{L}' \subseteq L$이다. 두 벡터를 $v, Rv$로 적은 계수의 행렬 $\begin{pmatrix} k & -l \\ l & k - l \end{pmatrix}$의 행렬식은 $k^2 - kl + l^2 = m$이므로 $\operatorname{covol}(\mathfrak{L}') = m\operatorname{covol}(L)$이고 지표는 $m$이다. 1에 의해 등호가 성립한다.

**3.** $k^2 - kl + l^2 = 2$이면 $(2k - l)^2 + 3l^2 = 8$이다. $l^2 \ge 4$이면 왼쪽이 $12$ 이상이므로 $l^2$은 $0$이나 $1$이고, $(2k - l)^2$은 $8$이나 $5$인데 둘 다 정수의 제곱이 아니다. 2에 의해 $\lambda_1(\mathfrak{L}')^2 < 2c^2$이다. $\lambda_1(\mathfrak{L}')^2$은 $k^2 - kl + l^2$ 꼴의 정수와 $c^2$의 곱이므로 $c^2$ 이하이고, $\mathfrak{L}' \subseteq L$이므로 $c^2$ 이상이다. 따라서 지표가 $2$인 모든 부분군에서 $\lambda_1(\mathfrak{L}') = \lambda_1(L)$이다. 그런 부분군으로 $v$와 $2Rv$가 정하는 격자가 있다.
:::

:::exercise[5를 법으로 하는 평면 격자 여섯 개]
[[lattices-from-lines-modulo-p|소수를 법으로 하는 직선이 정하는 격자]]의 $\mathcal{M}_p$에서 $n = 2$, $p = 5$로 둔다.

1. $\mathcal{M}_5$의 원소를 모두 적고 각각의 $\lambda_1$과 밀도 $\delta$를 구하라.
2. $D = \{x \in \mathbb{Z}^2 : 1 \le \lVert x \rVert^2 \le 4\}$일 때, 모든 $\mathfrak{L} \in \mathcal{M}_5$에서 $|D \cap \mathfrak{L}|$을 구하고 그 항목의 (3)의 등식을 확인하라.
3. (3)의 따름은 $|D \cap \mathfrak{L}| \le 2$인 원소가 있다고만 말한다. 이 예에서 실제로 얻는 것과 견주어라.
:::

:::solution
**1.** 그 항목의 (2)에 의해 원소는 $\frac{25 - 1}{4} = 6$개이다. $a = (0, 1)$과 $a = (1, u)$($0 \le u \le 4$)의 격자는 모두 다르다. $u \ne u'$이면 $(1, u') \equiv t(1, u) \pmod 5$에서 $t \equiv 1$, $u \equiv u'$이 되어 모순이고, $(0, 1) \equiv t(1, u)$이면 $t \equiv 0$이 되어 모순이기 때문이다. 따라서 이 여섯이 전부이고, 여부피는 모두 $5$이다. 밀도는 $\frac{\pi\lambda_1^2}{20}$이다.

$\mathfrak{L}_{5,(1,u)}$는 $x_2 \equiv ux_1 \pmod 5$인 $x \in \mathbb{Z}^2$ 전체이다. $x$의 노름의 제곱이 작은 차례로 보면 $1$인 것은 $\pm e_1, \pm e_2$, $2$인 것은 $(\pm 1, \pm 1)$, $4$인 것은 $\pm 2e_1, \pm 2e_2$이고 $3$인 것은 없다.

- $u = 0$이면 $e_1$이 들고, $a = (0, 1)$이면 $e_2$가 든다. $\lambda_1 = 1$이다.
- $u = 1$이면 $(1, 1)$이, $u = 4$이면 $(1, -1)$이 들고, $\pm e_1$, $\pm e_2$는 들지 않는다. $\lambda_1 = \sqrt{2}$이다.
- $u = 2$이면 $e_1, e_2, 2e_1, 2e_2$와 $(1, \pm 1)$이 모두 $x_2 \equiv 2x_1$을 만족하지 않는다. $(1, 2)$가 들어 있으므로 $\lambda_1 = \sqrt{5}$이다. $u = 3$이면 같은 방법으로 $(2, 1)$이 가장 짧은 벡터이고 $\lambda_1 = \sqrt{5}$이다.

밀도는 차례로 $\frac{\pi}{20}$, $\frac{\pi}{10}$, $\frac{\pi}{4}$이다. $u = 2$와 $u = 3$에서 가장 크고, 이 값은 $\delta(\mathbb{Z}^2)$과 같다.

**2.** $D$의 원소는 1에서 적은 $12$개이다.

| $a$ | $D \cap \mathfrak{L}$ | 개수 |
|---|---|---|
| $(1, 0)$ | $\pm e_1, \pm 2e_1$ | $4$ |
| $(0, 1)$ | $\pm e_2, \pm 2e_2$ | $4$ |
| $(1, 1)$ | $\pm(1, 1)$ | $2$ |
| $(1, 4)$ | $\pm(1, -1)$ | $2$ |
| $(1, 2)$ | 없음 | $0$ |
| $(1, 3)$ | 없음 | $0$ |

합은 $12 = |D|$이다.

**3.** 평균은 $\frac{12}{6} = 2$이고, 실제로는 $D$와 만나지 않는 격자가 둘 있다. $D \cap \mathfrak{L} = \emptyset$이라는 결론을 평균만으로 얻으려면 평균이 $1$보다 작아야 한다. $D = -D$이고 $x$와 $-x$는 같은 격자에 들므로 개수는 언제나 짝수이고, 이것까지 쓰면 평균이 $2$보다 작기만 해도 된다. 이 예의 평균은 정확히 $2$여서 어느 쪽으로도 결론이 나오지 않는다. 평균은 아래쪽 한계를 줄 뿐이고 가장 좋은 격자의 값을 주지 않는다.
:::

:::exercise[공을 더 넣을 자리가 없는 채우기]
$\mathfrak{L}$은 $\mathbb{R}^n$의 격자이고 $\rho = \frac{1}{2}\lambda_1(\mathfrak{L})$이다. 모든 $x \in \mathfrak{L}$에서 $B(y, \rho) \cap B(x, \rho) = \emptyset$인 $y \in \mathbb{R}^n$을 $\mathfrak{L}$의 **빈자리**라 부르자.

1. 빈자리가 없으면 $\delta(\mathfrak{L}) \ge 2^{-n}$임을 보여라.
2. $\mathfrak{L}$이 $e_1$과 $5e_2$가 정하는 $\mathbb{R}^2$의 격자일 때, $\delta(\mathfrak{L}) < 2^{-2}$임을 확인하고 빈자리를 하나 찾아라.
3. 1의 역이 거짓임을 $\mathbb{Z}^4$으로 보여라.
:::

:::solution
**1.** $y \in \mathbb{R}^n$이라 하자. $y$는 빈자리가 아니므로 $B(y, \rho)$와 $B(x, \rho)$에 모두 드는 점이 있는 $x \in \mathfrak{L}$이 있고, 삼각부등식에서 $\lVert y - x \rVert < 2\rho$이다. 곧 $\mathbb{R}^n$의 모든 점은 어떤 $x \in \mathfrak{L}$의 $B(x, 2\rho)$에 든다.

$F$를 $\mathfrak{L}$의 한 기본 칸이라 하자. [[lattice-in-rn|ℝⁿ 의 격자]]의 (5)의 (ii)에 의해 $F$는 유계이고 조르당 가측이며 부피는 $\operatorname{covol}(\mathfrak{L})$이다. $B(x, 2\rho)$가 $F$와 만나는 $x \in \mathfrak{L}$은 어떤 유계집합에 들므로 같은 항목의 (3)에 의해 유한 개이다. 그것을 $x_1, \dots, x_N$이라 하고 $F_i = F \cap B(x_i, 2\rho)$로 두면 $F = F_1 \cup \cdots \cup F_N$이다.

$F_i - x_i = (F - x_i) \cap B(0, 2\rho)$는 $F_i$를 평행이동한 것이다. $i \ne j$이면 이 둘은 서로소이다. $z$가 둘에 모두 들면 $z - (-x_i)$와 $z - (-x_j)$가 모두 $F$의 원소인데, 같은 항목의 (5)의 (i)에 의해 그런 격자점은 하나뿐이므로 $x_i = x_j$가 되기 때문이다. [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)와 (4), [[volume-under-linear-map|선형사상과 부피]]의 (2), [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (6)에서
$$
\begin{aligned}
\operatorname{covol}(\mathfrak{L}) &\le \sum_{i=1}^N \operatorname{vol}(F_i) \\
&= \sum_{i=1}^N \operatorname{vol}(F_i - x_i) \\
&= \operatorname{vol}\Bigl(\bigcup_{i=1}^N (F_i - x_i)\Bigr) \\
&\le \operatorname{vol}(B(0, 2\rho)) = 2^n\kappa_n\rho^n
\end{aligned}
$$
이다. 양변을 $2^n\operatorname{covol}(\mathfrak{L})$로 나누면 $2^{-n} \le \delta(\mathfrak{L})$이다.

**2.** [[successive-minima-examples|연속 최소의 예]]의 (1)에 의해 $\lambda_1(\mathfrak{L}) = 1$이므로 $\rho = \frac{1}{2}$이고, $\delta(\mathfrak{L}) = \frac{\pi/4}{5} = \frac{\pi}{20} < \frac{1}{4}$이다. $y = (0, 2)$로 두자. $\mathfrak{L}$의 점의 둘째 성분은 $5$의 배수이므로 $y$와의 거리는 $2$ 이상이다. $B(y, \frac{1}{2})$과 $B(x, \frac{1}{2})$에 모두 드는 점이 있으면 $\lVert y - x \rVert < 1$이어야 하므로 $y$는 빈자리이다.

**3.** [[packing-examples|격자 채우기 밀도의 예]]의 (1)에 의해 $\delta(\mathbb{Z}^4) = \frac{\kappa_4}{16} = \frac{\pi^2}{32} \approx 0.308$이고 $2^{-4} = 0.0625$보다 크다. $\rho = \frac{1}{2}$이고 $s = \frac{1}{2}(e_1 + e_2 + e_3 + e_4)$로 두면, 모든 $x \in \mathbb{Z}^4$에서 $s - x$의 네 성분의 절댓값이 $\frac{1}{2}$ 이상이므로 $\lVert s - x \rVert \ge 1 = 2\rho$이다. 따라서 $s$는 빈자리이다. $\mathbb{Z}^4$과 $s + \mathbb{Z}^4$의 점을 모두 중심으로 하면 $\mathfrak{L}(\mathrm{D}_4)^{*}$가 정하는 채우기가 된다.
:::

:::exercise[가장 짧은 벡터의 개수]
$\mathfrak{L}$은 $\mathbb{R}^n$의 격자이고 $\tau(\mathfrak{L})$은 $\mathfrak{L}$의 가장 짧은 벡터의 개수이다.

1. $v$, $w$가 $\mathfrak{L}$의 가장 짧은 벡터이고 $v - w \in 2\mathfrak{L}$이면 $w = v$이거나 $w = -v$임을 보여라.
2. $\tau(\mathfrak{L}) \le 2(2^n - 1)$임을 보여라.
3. $n = 2$이면 2의 등호가 성립하는 것은 정확히 $\mathfrak{L}$이 육각 격자일 때임을 보여라. $n = 3$과 $n = 4$에서 $\mathfrak{L}(\mathrm{D}_n)$의 개수를 2의 한계와 견주어라.
:::

:::solution
$\lambda = \lambda_1(\mathfrak{L})$로 쓴다.

**1.** $w \ne v$이고 $w \ne -v$라 하자. $v - w = 2x$인 $x \in \mathfrak{L}$이 있고, $y = \frac{1}{2}(v + w) = v - x$도 $\mathfrak{L}$의 원소이다. $x$와 $y$는 $0$이 아니므로 노름이 $\lambda$ 이상이다. [[norm-in-inner-product-space|내적공간의 노름]]의 (7)에 의해
$$
\begin{aligned}
&4\lVert x \rVert^2 + 4\lVert y \rVert^2 \\
&\quad = \lVert v - w \rVert^2 + \lVert v + w \rVert^2 \\
&\quad = 2\lVert v \rVert^2 + 2\lVert w \rVert^2 = 4\lambda^2
\end{aligned}
$$
이다. 왼쪽은 $8\lambda^2$ 이상이므로 모순이다.

**2.** [[lattice-in-a-subspace|부분공간의 격자]]의 (3)의 (iii)과 (4)에 의해 $\operatorname{covol}(2\mathfrak{L}) = 2^n\operatorname{covol}(\mathfrak{L})$이고 $\mathfrak{L}$에서 $2\mathfrak{L}$의 잉여류는 $2^n$개이다. 가장 짧은 벡터는 $2\mathfrak{L}$에 들지 않는다. $v = 2x$이면 $x \in \mathfrak{L}$은 $0$이 아니고 $v$보다 짧기 때문이다. 나머지 $2^n - 1$개의 잉여류마다 1에 의해 가장 짧은 벡터가 두 개 이하이다. 따라서 $\tau(\mathfrak{L}) \le 2(2^n - 1)$이다.

**3.** $n = 2$이면 한계는 $6$이고, 육각 격자에서는 [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (4)의 (ii)에 의해 $\tau = 6$이다.

거꾸로 $\tau(\mathfrak{L}) = 6$이라 하자. 한 직선 위에 있는 가장 짧은 벡터는 둘뿐이므로 일차독립인 가장 짧은 벡터 $v_1$, $v_2$가 있다. [[gauss-reduced-basis-in-the-plane|가우스 축소 기저]]의 (1)에 의해 $v_1, v_2$는 가우스 축소 기저이다. $u = \langle v_1, v_2 \rangle$로 두면 $2|u| \le \lambda^2$이다. $\tau = 6$이므로 세 잉여류마다 가장 짧은 벡터가 두 개씩 있고, $v_1 + v_2$가 드는 잉여류에도 있다. 그것은 $w = kv_1 + lv_2$($k$, $l$은 홀수)의 꼴이고
$$
\begin{aligned}
\lambda^2 = \lVert w \rVert^2 &= (k^2 + l^2)\lambda^2 + 2klu \\
&\ge (k^2 + l^2 - |kl|)\lambda^2 \\
&\ge |kl|\lambda^2 \ge \lambda^2
\end{aligned}
$$
이다. 셋째 줄은 $(|k| - |l|)^2 \ge 0$에서 나온다. 따라서 모든 부등호가 등호이고, 첫째 부등호에서 $|kl| \ne 0$이므로 $2|u| = \lambda^2$이다. 그러면 $\operatorname{covol}(\mathfrak{L})^2 = \lambda^4 - u^2 = \frac{3}{4}\lambda^4$이고 $\gamma(\mathfrak{L}) = \frac{2}{\sqrt{3}} = \gamma_2$이다. 가우스 축소 기저의 (4)에 의해 $\mathfrak{L}$은 육각 격자이다.

[[root-lattices-a-and-d|근 격자]]의 (3)에 의해 $\tau(\mathfrak{L}(\mathrm{D}_n)) = 2n(n - 1)$이다. $n = 3$이면 $12$이고 한계는 $14$, $n = 4$이면 $24$이고 한계는 $30$이다. 둘 다 한계보다 작다.
:::

:::exercise[격자점을 피하는 타원체]
$A$는 [[positive-definite-matrix|양의 정부호]]인 $n \times n$ 대칭행렬이고 $S = \{x \in \mathbb{R}^n : q_A(x) \le 1\}$이다.

1. $\operatorname{vol}(S) = \dfrac{\kappa_n}{\sqrt{\det A}}$임을 보여라.
2. $\operatorname{vol}(S) < 2$이면, 여부피가 $1$이고 $\mathfrak{L} \cap S = \{0\}$인 $\mathbb{R}^n$의 격자 $\mathfrak{L}$이 있음을 보여라. $\operatorname{vol}(S) \ge 2^n$이면 그런 격자가 없음을 보여라.
3. $n = 2$일 때 그런 격자가 없는 것은 정확히 $\operatorname{vol}(S) \ge \dfrac{2\pi}{\sqrt{3}}$일 때임을 보여라.
:::

:::solution
[[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 (3)에 의해 $A = B^TB$인 가역인 $n \times n$ 행렬 $B$가 있다. $q_A(x) = \lVert Bx \rVert^2$이다. $d = |\det B| = \sqrt{\det A}$로 두자.

**1.** $x \in S$인 것은 정확히 $Bx \in C(0, 1)$일 때이므로 $S = T_{B^{-1}}(C(0, 1))$이다. [[volume-under-linear-map|선형사상과 부피]]의 (3)에 의해 $\operatorname{vol}(S) = \frac{\kappa_n}{d}$이다.

**2.** 먼저 다음을 본다. $\mathfrak{L}$이 여부피가 $1$인 격자이면 $T_B(\mathfrak{L})$은 여부피가 $d$인 격자이고, 여부피가 $d$인 모든 격자 $M$은 $\mathfrak{L} = T_{B^{-1}}(M)$으로 이렇게 얻는다. $x \in S$가 $\lVert Bx \rVert \le 1$과 같으므로, $\mathfrak{L} \cap S = \{0\}$인 것은 정확히 $\lambda_1(T_B(\mathfrak{L})) > 1$일 때이다. 이것을 (가)라 부른다.

$\operatorname{vol}(S) = \frac{\kappa_n}{d} < 2$라 하자. $r = \bigl(\frac{1}{2\kappa_n}(\frac{\kappa_n}{d} + 2)\bigr)^{1/n}$으로 두면 $\frac{\kappa_n}{d} < \kappa_nr^n < 2$이다. [[minkowski-hlawka-bound|격자 채우기 밀도의 아래쪽 한계]]의 (1)에 의해 여부피가 $1$이고 $\lambda_1(M_0) \ge r$인 격자 $M_0$이 있다. $M = d^{1/n}M_0$은 여부피가 $d$이고 $\lambda_1(M) \ge d^{1/n}r > 1$이다. (가)에 의해 $\mathfrak{L} = T_{B^{-1}}(M)$이 구하는 격자이다.

$\operatorname{vol}(S) \ge 2^n$이라 하자. [[successive-minima|연속 최소]]의 (5)의 (i)에 의해 $S$는 대칭 볼록체이다. $\mathfrak{L}$의 여부피가 $1$이면 [[minkowski-second-theorem|민코프스키의 둘째 정리]]의 (1)에 의해
$$
\begin{aligned}
\lambda_1(S, \mathfrak{L})^n \operatorname{vol}(S) &\le \lambda_1 \cdots \lambda_n\operatorname{vol}(S) \\
&\le 2^n
\end{aligned}
$$
이므로 $\lambda_1(S, \mathfrak{L}) \le 1$이고, $S$에는 $0$이 아닌 $\mathfrak{L}$의 점이 있다.

**3.** (가)에 의해, 그런 격자가 없는 것은 정확히 여부피가 $d$인 $\mathbb{R}^2$의 모든 격자 $M$에서 $\lambda_1(M)^2 \le 1$일 때이다. $\lambda_1(M)^2 = \gamma(M)d$이고 [[gauss-reduced-basis-in-the-plane|가우스 축소 기저]]의 (4)에 의해 $\gamma(M)$의 최댓값은 $\frac{2}{\sqrt{3}}$이며 육각 격자가 그 값을 갖는다. 육각 격자를 상수배해 여부피를 $d$로 맞출 수 있으므로, 조건은 $\frac{2d}{\sqrt{3}} \le 1$과 같다. $\operatorname{vol}(S) = \frac{\pi}{d}$이므로 이것은 $\operatorname{vol}(S) \ge \frac{2\pi}{\sqrt{3}} \approx 3.63$과 같다. 이 값은 2의 두 한계 $2$와 $4$ 사이에 있다.
:::

:::exercise[근 격자가 가장 조밀하지 않은 차원]
$m$은 자연수이고 $n = 2m$이다.

1. $m! \ge \Bigl(\dfrac{m}{e}\Bigr)^m$임을 보여라. 여기서 $e$는 [[real-power|실수 거듭제곱]]의 수 $e$이다.
2. $\gamma_n > \dfrac{n}{2\pi e}$임을 보여라.
3. $n$이 $40$ 이상인 짝수이면 $\delta(\mathfrak{L}(\mathrm{A}_n)) < \delta_n$이고 $\delta(\mathfrak{L}(\mathrm{D}_n)) < \delta_n$임을 보여라.
:::

:::solution
**1.** [[exponential-power-series|지수함수의 멱급수]]의 (3)에서 $x = m$, $N = m$으로 두면, $0$ 이상인 항들의 합 가운데 마지막 항만 남겨 $\frac{m^m}{m!} \le \exp(m)$을 얻는다. 실수 거듭제곱의 (5)에 의해 $\exp(m) = e^m$이므로 $m! \ge \frac{m^m}{e^m}$이다.

**2.** [[volume-of-the-n-ball|n차원 공의 부피]]의 (3)에 의해 $\kappa_{2m} = \frac{\pi^m}{m!}$이고 $\frac{2}{n} = \frac{1}{m}$이다. [[minkowski-hlawka-bound|격자 채우기 밀도의 아래쪽 한계]]의 (2)와 1에서
$$
\begin{aligned}
\gamma_n &\ge \Bigl(\frac{2 \cdot m!}{\pi^m}\Bigr)^{1/m} \\
&\ge 2^{1/m} \cdot \frac{m}{\pi e} \\
&> \frac{m}{\pi e} = \frac{n}{2\pi e}
\end{aligned}
$$
이다.

**3.** [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $\pi < \frac{16}{5}$이고, 실수 거듭제곱의 (8)에 의해 $e < 3$이다. 따라서 $2\pi e < \frac{96}{5}$이고 $n \ge 40$이면 2에 의해
$$
\gamma_n > \frac{5 \cdot 40}{96} = \frac{25}{12} > 2
$$
이다.

[[reduction-examples|축소의 예]]의 (4)에 의해 $\gamma(\mathfrak{L}(\mathrm{D}_n)) = 2^{1 - 2/n} < 2$이다. $\mathfrak{L}(\mathrm{A}_n)$과 등거리 동치인 $\mathbb{R}^n$의 격자를 $\mathfrak{L}$이라 하면 [[root-lattices-a-and-d|근 격자]]의 (2)와 (3)에 의해 $\lambda_1(\mathfrak{L})^2 = 2$이고 $\operatorname{covol}(\mathfrak{L}) = \sqrt{n + 1}$이므로
$$
\gamma(\mathfrak{L}) = \frac{2}{(n + 1)^{1/n}} < 2
$$
이다. 두 값 모두 $\gamma_n$보다 작다. [[lattice-packing-density|격자 채우기와 채우기 밀도]]의 (3)과 (4)에 의해 밀도는 $\kappa_n\bigl(\frac{\gamma}{4}\bigr)^{n/2}$이고 이것은 $\gamma$에 대해 순증가하므로, 두 근 격자의 밀도는 $\delta_n$보다 작다.
:::
