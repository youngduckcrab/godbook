---
written_by: Claude
status: reviewed
sources:
  - ref: hahnle-lattices-and-convex-bodies
    loc: "4장 Successive minima and covering radius 절, Lemma(덮는 반지름과 λ_d)와 증명, chapter04-dual-fourier.tex:195–205 — 문제 '가장 가까운 격자점까지의 거리' 3의 아래쪽 한계를 K가 단위공일 때 말한다. 여기서는 대칭 볼록체로 넓히고 다른 방법으로 증명한다"
added: 2026-12-29
---

:::exercise[육각형으로 잰 길이]
$$
\begin{aligned}
K = \{x \in \mathbb{R}^2 :\ &|x_1| \le 1,\ |x_2| \le 1, \\
&|x_1 - x_2| \le 1\}
\end{aligned}
$$
이라 하자.

1. $K$가 대칭 볼록체임을 보이고, $\lVert x \rVert_K$를 $x_1$, $x_2$로 나타내어라. $\operatorname{vol}(K)$를 구하라.
2. $\mathfrak{L} = \{x \in \mathbb{Z}^2 : x_1 + x_2 \text{는 } 3 \text{의 배수}\}$일 때 $\lambda_1(K, \mathfrak{L})$과 $\lambda_2(K, \mathfrak{L})$을 구하라.
3. $\mathfrak{L}$과 $\mathbb{Z}^2$ 각각에서 $\lambda_1\lambda_2\operatorname{vol}(K)$를 [[minkowski-second-theorem|민코프스키의 둘째 정리]]의 두 한계와 견주어라.
:::

:::solution
**1.** $K$는 연속함수 $|x_1|$, $|x_2|$, $|x_1 - x_2|$의 값이 $1$ 이하인 점 전체이므로 닫혀 있고, 정사각형 $[-1, 1]^2$에 들어 있으므로 유계이다. 따라서 콤팩트이다. $x, y \in K$이고 $0 \le t \le 1$이면 $|(1 - t)x_1 + ty_1| \le (1 - t) + t = 1$이고, $x_2$와 $x_1 - x_2$에서도 같은 부등식이 성립하므로 $K$는 볼록이다. 세 식은 $x$를 $-x$로 바꾸어도 그대로이므로 $K$는 원점에 대해 대칭이다. $|x_1|, |x_2| \le \frac{1}{2}$이면 $x \in K$이므로 내부가 비어 있지 않다. 곧 $K$는 대칭 볼록체이다.

$t > 0$일 때 $x \in tK$인 것은 정확히 $\frac{1}{t}x \in K$일 때, 곧 $|x_1|, |x_2|, |x_1 - x_2| \le t$일 때이다. $x \in 0K = \{0\}$도 이 세 부등식의 $t = 0$인 경우와 같다. 따라서
$$
\lVert x \rVert_K = \max\{|x_1|, |x_2|, |x_1 - x_2|\}
$$
이다.

$x_2 = y$로 자른 단면은 $0 \le y \le 1$이면 $y - 1 \le x_1 \le 1$인 구간이고 길이가 $2 - y$이며, $-1 \le y \le 0$이면 $-1 \le x_1 \le y + 1$인 구간이고 길이가 $2 + y$이다. [[bounded-convex-set-is-jordan-measurable|유계 볼록집합의 부피]]의 (4)의 (ii)에 의해
$$
\operatorname{vol}(K) = \int_{-1}^{1} (2 - |y|)\,dy = 3
$$
이다.

**2.** $x \in \mathbb{Z}^2$이면 $\lVert x \rVert_K$는 정수이다. $\lVert x \rVert_K \le 1$인 $0$이 아닌 $x \in \mathfrak{L}$이 있다고 하자. $x_1$과 $x_2$는 $-1$, $0$, $1$ 가운데 하나이므로 $|x_1 + x_2| \le 2$이고, 이것이 $3$의 배수이므로 $x_1 + x_2 = 0$이다. $x \ne 0$이므로 $x$는 $(1, -1)$이나 $(-1, 1)$인데, 이때 $|x_1 - x_2| = 2$여서 모순이다. 따라서 [[successive-minima|연속 최소]]의 (2)의 (ii)에 의해 $\lambda_1(K, \mathfrak{L}) \ge 2$이다.

$(1, 2)$와 $(2, 1)$은 $\mathfrak{L}$의 일차독립인 원소이고 $\lVert \cdot \rVert_K$의 값이 모두 $2$이다. 그래서 $\lambda_2(K, \mathfrak{L}) \le 2$이고 $\lambda_1(K, \mathfrak{L}) = \lambda_2(K, \mathfrak{L}) = 2$이다.

**3.** $x_1 + x_2$가 $3$의 배수인 것은 $x_1 \equiv -x_2 \pmod 3$과 같으므로, [[minkowski-theorem-examples|민코프스키 정리의 예]]의 (2)에 의해 $\mathfrak{L}$의 여부피는 $3$이다. 둘째 정리의 두 한계는 $\frac{2^2}{2!} \cdot 3 = 6$과 $2^2 \cdot 3 = 12$이고 $\lambda_1\lambda_2\operatorname{vol}(K) = 2 \cdot 2 \cdot 3 = 12$이다. 위쪽 한계의 등호가 성립한다.

$\mathbb{Z}^2$에서는 $0$이 아닌 $x$의 $\lVert x \rVert_K$가 자연수이고 $\lVert e_1 \rVert_K = \lVert e_2 \rVert_K = 1$이므로 두 연속 최소가 모두 $1$이다. 두 한계는 $2$와 $4$이고 가운데 값은 $3$이다. 같은 $K$라도 격자에 따라 등호가 성립하기도 하고 성립하지 않기도 한다.
:::

:::exercise[두 원뿔을 맞붙인 도형]
$n \ge 2$이고
$$
\begin{aligned}
K = \{y \frown te_1 :\ &y \in \mathbb{R}^{n-1}, \\
&t \in \mathbb{R}, \\
&\lVert y \rVert + |t| \le 1\}
\end{aligned}
$$
이라 하자. 이것은 $\mathbb{R}^n$의 부분집합이다.

1. $K$가 대칭 볼록체이고 $\operatorname{vol}(K) = \dfrac{2\kappa_{n-1}}{n}$임을 보여라.
2. $1 \le i \le n$인 모든 $i$에서 $\lambda_i(K, \mathbb{Z}^n) = 1$임을 보여라.
3. $n = 3$일 때 $\lambda_1\lambda_2\lambda_3\operatorname{vol}(K)$는 [[minkowski-second-theorem|민코프스키의 둘째 정리]]의 두 한계 가운데 어느 쪽에 가까운가?
:::

:::solution
$x = y \frown te_1$로 쓰면 $\lVert x \rVert^2 = \lVert y \rVert^2 + t^2$이다. $N(x) = \lVert y \rVert + |t|$로 두자.

**1.** $N$은 연속이고 $\lVert x \rVert \le N(x)$이므로 $K$는 닫혀 있고 유계이며, 따라서 콤팩트이다. $N(-x) = N(x)$이므로 대칭이다. $0 \le s \le 1$이면 노름과 절댓값의 삼각부등식에서 $N((1 - s)x + sx') \le (1 - s)N(x) + sN(x')$이므로 $K$는 볼록이다. $\lVert x \rVert \le \frac{1}{2}$이면 $\lVert y \rVert$와 $|t|$가 모두 $\frac{1}{2}$ 이하여서 $x \in K$이므로 내부가 비어 있지 않다.

$-1 \le t \le 1$일 때 마지막 좌표가 $t$인 단면은 $\mathbb{R}^{n-1}$에서 원점이 중심이고 반지름이 $1 - |t|$인 닫힌 공이다. $|t| = 1$이면 한 점이고 부피는 $0$이다. [[volume-of-the-n-ball|n차원 공의 부피]]의 (1)에 의해 모든 경우에 단면의 부피는 $\kappa_{n-1}(1 - |t|)^{n-1}$이다. [[bounded-convex-set-is-jordan-measurable|유계 볼록집합의 부피]]의 (4)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{vol}(K) &= \kappa_{n-1}\int_{-1}^{1} (1 - |t|)^{n-1}\,dt \\
&= 2\kappa_{n-1}\int_0^1 (1 - t)^{n-1}\,dt \\
&= \frac{2\kappa_{n-1}}{n}
\end{aligned}
$$
이다.

**2.** $s > 0$일 때 $x \in sK$인 것은 정확히 $N(x) \le s$일 때이므로 $\lVert x \rVert_K = N(x)$이다. $x \in \mathbb{Z}^n$이 $0$이 아니라 하자. $t \ne 0$이면 $N(x) \ge |t| \ge 1$이고, $t = 0$이면 $y$는 $0$이 아닌 정수점이므로 $N(x) = \lVert y \rVert \ge 1$이다. [[successive-minima|연속 최소]]의 (2)의 (ii)에 의해 $\lambda_1(K, \mathbb{Z}^n) \ge 1$이다. 표준기저 $e_1, \dots, e_n$은 일차독립이고 $N(e_i) = 1$이므로 $\lambda_n(K, \mathbb{Z}^n) \le 1$이다. 같은 항목의 (2)의 (i)에 의해 모든 연속 최소는 $1$이다.

**3.** $\kappa_2 = \pi$이므로 가운데 값은 $\frac{2\pi}{3} \approx 2.09$이다. 두 한계는 $\frac{2^3}{3!} = \frac{4}{3}$와 $2^3 = 8$이므로 아래쪽 한계에 가깝다.
:::

:::exercise[부분격자의 연속 최소]
$K \subseteq \mathbb{R}^n$은 대칭 볼록체이고, $\mathfrak{L}$과 $\mathfrak{L}'$은 $\mathfrak{L}' \subseteq \mathfrak{L}$인 $\mathbb{R}^n$의 격자이며 $m = [\mathfrak{L} : \mathfrak{L}']$이다.

1. $1 \le i \le n$이면
   $$
   \begin{aligned}
   \lambda_i(K, \mathfrak{L}) &\le \lambda_i(K, \mathfrak{L}') \\
   &\le m\,\lambda_i(K, \mathfrak{L})
   \end{aligned}
   $$
   임을 보여라.
2. 자연수 $m$마다, 1의 첫 부등식은 $i = 1$에서, 둘째 부등식은 $i = 2$에서 등식이 되는 $n = 2$의 예를 들어라.
3. 1의 둘째 부등식이 모든 $i$에서 등식이면 $m^{n-1} \le n!$임을 보여라. $n = 2$, $m = 2$일 때 모든 $i$에서 등식인 예를 들어라.
:::

:::solution
**1.** $v_1, \dots, v_n$이 [[successive-minima|연속 최소]]의 (3)의 (i)의 열로서 $\mathfrak{L}'$의 원소이고 $\lVert v_i \rVert_K = \lambda_i(K, \mathfrak{L}')$이라 하자. $t = \lambda_i(K, \mathfrak{L}')$이면 같은 항목의 (1)의 (iii)과 (2)의 (i)에 의해 $tK$는 $v_1, \dots, v_i$를 품는다. 이들은 $\mathfrak{L}$의 일차독립인 점이므로 $\lambda_i(K, \mathfrak{L}) \le t$이다.

$x \in \mathfrak{L}$이면 $mx \in \mathfrak{L}'$이다. 몫군 $\mathfrak{L}/\mathfrak{L}'$의 원소가 $m$개이므로 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 이 몫군의 모든 원소를 $m$번 더하면 항등원이 되기 때문이다. $w_1, \dots, w_n$이 $\mathfrak{L}$의 일차독립인 원소이고 $\lVert w_i \rVert_K = \lambda_i(K, \mathfrak{L})$이라 하자. $mw_1, \dots, mw_i$는 $\mathfrak{L}'$의 일차독립인 원소이고 $\lVert mw_j \rVert_K = m\lVert w_j \rVert_K \le m\lambda_i(K, \mathfrak{L})$이므로 $\lambda_i(K, \mathfrak{L}') \le m\lambda_i(K, \mathfrak{L})$이다.

**2.** $K = C(0, 1)$, $\mathfrak{L} = \mathbb{Z}^2$이고 $\mathfrak{L}'$은 $e_1$, $me_2$가 정하는 격자라 하자. 여부피의 비가 $m$이므로 지표는 $m$이다. [[successive-minima-examples|연속 최소의 예]]의 (1)에 의해 $\lambda_1(\mathfrak{L}) = \lambda_2(\mathfrak{L}) = 1$이고 $\lambda_1(\mathfrak{L}') = 1$, $\lambda_2(\mathfrak{L}') = m$이다.

**3.** 모든 $i$에서 등식이라 하자. $\operatorname{covol}(\mathfrak{L}') = m\operatorname{covol}(\mathfrak{L})$이다. $\Pi = \lambda_1(K, \mathfrak{L}) \cdots \lambda_n(K, \mathfrak{L})$로 두고 [[minkowski-second-theorem|민코프스키의 둘째 정리]]의 (1)을 $\mathfrak{L}'$에, (2)를 $\mathfrak{L}$에 쓰면
$$
\begin{aligned}
m^n\,\Pi\operatorname{vol}(K) &\le 2^n m \operatorname{covol}(\mathfrak{L}), \\
\Pi\operatorname{vol}(K) &\ge \frac{2^n}{n!}\operatorname{covol}(\mathfrak{L})
\end{aligned}
$$
이다. 둘째 식을 첫 식에 넣고 양수 $2^n\operatorname{covol}(\mathfrak{L})$로 나누면 $\frac{m^n}{n!} \le m$, 곧 $m^{n-1} \le n!$이다.

$n = 2$, $m = 2$일 때는 $K = \{x \in \mathbb{R}^2 : |x_1| + |x_2| \le 1\}$, $\mathfrak{L} = \mathbb{Z}^2$, $\mathfrak{L}' = \mathfrak{L}(\mathrm{D}_2)$로 둔다. [[root-lattices-a-and-d|근 격자]]의 (2)에 의해 지표는 $2$이다. $\lVert x \rVert_K = |x_1| + |x_2|$이고 이 값은 $x_1 + x_2$와 짝수인지 홀수인지가 같으므로, $\mathfrak{L}'$의 $0$이 아닌 원소에서는 $2$ 이상이다. $(1, 1)$과 $(1, -1)$에서 $2$이므로 $\mathfrak{L}'$의 두 연속 최소는 모두 $2$이다. 연속 최소의 예의 (3)의 (ii)에 의해 $\mathbb{Z}^2$의 두 연속 최소는 모두 $1$이다.
:::

:::exercise[쌍대 격자의 연속 최소와 짝지은 곱의 위쪽 한계]
$\mathfrak{L}$은 $\mathbb{R}^n$의 격자이다.

1. $1 \le i \le n$이면
   $$
   \begin{aligned}
   \lambda_i(\mathfrak{L})\,\lambda_{n+1-i}(\mathfrak{L}^{*}) &\le \Bigl(\frac{2^n}{\kappa_n}\Bigr)^2 \\
   &\le n^n
   \end{aligned}
   $$
   임을 보여라.
2. $n = 2$일 때 1의 첫 한계를 계산하고, 육각 격자에서의 값과 견주어라.
3. $n = 2$이고 $c$가 실수일 때, $\lambda_2(\mathfrak{L})\,\lambda_2(\mathfrak{L}^{*}) > c$인 격자 $\mathfrak{L}$이 있음을 보여라.
:::

:::solution
**1.** $p_j = \lambda_j(\mathfrak{L})\,\lambda_{n+1-j}(\mathfrak{L}^{*})$로 두자. $j$가 $1$부터 $n$까지 돌면 $n + 1 - j$도 $1$부터 $n$까지를 한 번씩 돈다. 따라서 $p_1 \cdots p_n$은 $\mathfrak{L}$의 연속 최소 $n$개와 $\mathfrak{L}^{*}$의 연속 최소 $n$개를 모두 곱한 것이다. [[minkowski-second-theorem|민코프스키의 둘째 정리]]의 (3)을 두 격자에 쓰고 [[dual-lattice|쌍대 격자]]의 (2)를 쓰면
$$
\begin{aligned}
&p_1 \cdots p_n \\
&\quad \le \Bigl(\frac{2^n}{\kappa_n}\Bigr)^2 \operatorname{covol}(\mathfrak{L})\operatorname{covol}(\mathfrak{L}^{*}) \\
&\quad = \Bigl(\frac{2^n}{\kappa_n}\Bigr)^2
\end{aligned}
$$
이다. [[successive-minima-and-dual-lattice|쌍대 격자의 연속 최소]]의 (1)에 의해 모든 $j$에서 $p_j \ge 1$이므로 $p_i \le p_1 \cdots p_n$이고, 첫 부등식이 나온다. [[volume-of-the-n-ball|n차원 공의 부피]]의 (4)에 의해 $\frac{2^n}{\kappa_n} \le (\sqrt{n})^n$이고, 제곱하면 둘째 부등식이다.

**2.** $\kappa_2 = \pi$이므로 한계는 $\frac{16}{\pi^2} \approx 1.62$이다. 가장 짧은 벡터의 노름이 $c$인 육각 격자 $L$에서는 [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (4)에 의해 $\lambda_1(L) = \lambda_2(L) = c$이다. [[lattice-examples|격자의 예]]의 (3)의 (iii)에 의해 $L^{*}$는 가장 짧은 벡터의 노름이 $\frac{2}{\sqrt{3}\,c}$인 육각 격자이다. 따라서 $i = 1$과 $i = 2$에서 곱은 모두 $\frac{2}{\sqrt{3}} \approx 1.15$이고 한계보다 작다. 두 곱을 다시 곱한 $\frac{4}{3}$도 $\frac{16}{\pi^2}$보다 작다.

**3.** $N$이 $c$보다 큰 자연수이고 $\mathfrak{L}$이 $e_1$과 $Ne_2$가 정하는 격자라 하자. $\mathfrak{L}^{*}$는 격자의 예의 (2)의 (i)에 의해 $\frac{1}{N}e_2$와 $e_1$이 정하는 격자이다. [[successive-minima-examples|연속 최소의 예]]의 (1)에 의해 $\lambda_2(\mathfrak{L}) = N$이고, 두 좌표를 맞바꾸는 직교행렬로 옮겨 같은 항목을 쓰면 $\lambda_2(\mathfrak{L}^{*}) = 1$이다. 곱은 $N > c$이다. 1에서 번호를 $i$와 $n + 1 - i$로 짝짓는 것은 꼭 필요하다.
:::

:::exercise[성분의 절댓값의 합이 작은 일차독립인 점]
$x \in \mathbb{R}^n$에 대하여 $\lvert x \rvert_1 = |x_1| + \cdots + |x_n|$으로 쓴다.

1. $\mathfrak{L}$이 $\mathbb{R}^n$의 격자이면 $|v_1|_1 \cdots |v_n|_1 \le n!\operatorname{covol}(\mathfrak{L})$인 일차독립인 $v_1, \dots, v_n \in \mathfrak{L}$이 있고, 일차독립인 모든 $w_1, \dots, w_n \in \mathfrak{L}$에서 $|w_1|_1 \cdots |w_n|_1 \ge \operatorname{covol}(\mathfrak{L})$임을 보여라.
2. $\mathfrak{L}$이 $x_1 + 2x_2 + 4x_3$이 $7$의 배수인 $x \in \mathbb{Z}^3$ 전체일 때, $|\cdot|_1$이 가장 작은 $0$이 아닌 원소를 모두 구하라.
3. 2의 원소 가운데 셋을 골라 $\mathfrak{L}$의 $\mathbb{Z}$-기저를 만들고, 1의 두 부등식을 확인하라.
:::

:::solution
**1.** $K = \{x \in \mathbb{R}^n : |x|_1 \le 1\}$이라 하자. $|\cdot|_1$은 연속이고 삼각부등식을 만족하며 $\lVert x \rVert \le |x|_1 \le n\lVert x \rVert$이므로 $K$는 대칭 볼록체이다. $t > 0$에서 $x \in tK$인 것은 정확히 $|x|_1 \le t$일 때이므로 $\lVert x \rVert_K = |x|_1$이다. [[successive-minima-examples|연속 최소의 예]]의 (3)의 (ii)에서 모든 $\lambda_i(K, \mathbb{Z}^n)$이 $1$이고 그 곱에 $\operatorname{vol}(K)$를 곱한 값이 $\frac{2^n}{n!}$이므로 $\operatorname{vol}(K) = \frac{2^n}{n!}$이다. 이것을 [[minkowski-second-theorem|민코프스키의 둘째 정리]]의 (1)과 (2)에 넣고 $\lambda_i = \lambda_i(K, \mathfrak{L})$로 쓰면
$$
\operatorname{covol}(\mathfrak{L}) \le \lambda_1 \cdots \lambda_n \le n!\operatorname{covol}(\mathfrak{L})
$$
이다. [[successive-minima|연속 최소]]의 (3)의 (i)의 열을 $v_1, \dots, v_n$으로 잡으면 첫 주장이 나온다.

$w_1, \dots, w_n$이 일차독립이라 하고 $|w_1|_1 \le \cdots \le |w_n|_1$이 되게 순서를 바꾸자. $t = |w_i|_1$이면 $t > 0$이고 $tK$는 일차독립인 $w_1, \dots, w_i$를 품으므로 $\lambda_i \le |w_i|_1$이다. 모두 곱하면 둘째 주장이 나온다.

**2.** $f(x) = x_1 + 2x_2 + 4x_3$으로 두자. $|x|_1 = 1$이면 $f(x)$는 $\pm 1$, $\pm 2$, $\pm 4$이고 $7$의 배수가 아니다. $|x|_1 = 2$이면 $x$는 $\pm 2e_i$이거나 $\pm e_i \pm e_j$($i < j$)이고, $|f(x)|$는 $2$, $4$, $8$, $1$, $3$, $5$, $6$ 가운데 하나이므로 역시 $7$의 배수가 아니다.

$|x|_1 = 3$이라 하자. $|f(x)| \le 12$이므로 $f(x)$는 $0$이나 $\pm 7$이다. $x$와 $-x$ 가운데 하나만 살펴도 된다.

- $x = \pm 3e_i$이면 $|f(x)|$는 $3$, $6$, $12$이므로 해당하지 않는다.
- $x = 2\varepsilon e_i + \varepsilon' e_j$($i \ne j$, $\varepsilon, \varepsilon' = \pm 1$)이면 $e_i$, $e_j$에서의 값의 두 배와 한 배를 더하거나 뺀 것이 $0$이나 $\pm 7$이어야 한다. $(i, j) = (1, 2)$이면 $2 \pm 2$에서 $0$이 나오고 $x = \pm(2, -1, 0)$이다. $(2, 3)$이면 $4 \pm 4$에서 $0$이 나오고 $x = \pm(0, 2, -1)$이다. $(3, 1)$이면 $8 \pm 1$에서 $7$이 나오고 $x = \pm(-1, 0, 2)$이다. $(1, 3)$이면 $2 \pm 4$, $(2, 1)$이면 $4 \pm 1$, $(3, 2)$이면 $8 \pm 2$이므로 해당하지 않는다.
- $x = (\pm 1, \pm 1, \pm 1)$이면 $f(x)$는 홀수이고 $\pm 1 \pm 2 \pm 4$ 가운데 $\pm 7$인 것은 부호가 모두 같을 때뿐이다. $x = \pm(1, 1, 1)$이다.

따라서 최솟값은 $3$이고, 그 값을 갖는 원소는 $\pm(2, -1, 0)$, $\pm(0, 2, -1)$, $\pm(-1, 0, 2)$, $\pm(1, 1, 1)$의 $8$개이다.

**3.** $x$를 $f(x)$의 $7$을 법으로 하는 동치류로 보내는 함수 $\mathbb{Z}^3 \to \mathbb{Z}_7$은 덧셈군의 준동형이고 $f(e_1) = 1$이므로 전사이며 핵이 $\mathfrak{L}$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $[\mathbb{Z}^3 : \mathfrak{L}] = 7$이고, [[lattice-in-rn|ℝⁿ 의 격자]]의 (2)의 (i)에 의해 $\mathfrak{L}$은 여부피가 $7$인 격자이다.

$(1, 1, 1)$, $(2, -1, 0)$, $(0, 2, -1)$을 열로 하는 행렬의 행렬식은 $7$이다. 이 세 벡터가 정하는 격자는 $\mathfrak{L}$의 부분군이고 여부피가 $7$로 같으므로 ℝⁿ 의 격자의 (2)의 (ii)에 의해 $\mathfrak{L}$과 같다. 곧 세 벡터는 $\mathfrak{L}$의 $\mathbb{Z}$-기저이다. $|\cdot|_1$의 곱은 $3^3 = 27$이고 $7 \le 27 \le 3! \cdot 7 = 42$이다.
:::

:::exercise[연속 최소를 이루는 벡터들의 지표]
$\mathfrak{L}$은 $\mathbb{R}^n$의 격자, $K \subseteq \mathbb{R}^n$은 대칭 볼록체이고, $v_1, \dots, v_n$은 모든 $i$에서 $\lVert v_i \rVert_K = \lambda_i(K, \mathfrak{L})$인 $\mathfrak{L}$의 일차독립인 원소이다. $N = \operatorname{span}_{\mathbb{Z}}(v_1, \dots, v_n)$으로 두자.

1. $[\mathfrak{L} : N] \le n!$임을 보여라.
2. $n = 3$이고 $K = C(0, 1)$이면 $v_1, v_2, v_3$은 $\mathfrak{L}$의 $\mathbb{Z}$-기저임을 보여라.
3. $K = C(0, 1)$일 때 2가 $n = 4$에서는 거짓임을 보여라.
:::

:::solution
$v_1, \dots, v_n$은 일차독립이므로 $\mathbb{R}^n$의 기저이고 $N$은 격자이다. $N \subseteq \mathfrak{L}$이므로 [[lattice-in-rn|ℝⁿ 의 격자]]의 (2)의 (i)에 의해 $\operatorname{covol}(N) = [\mathfrak{L} : N]\operatorname{covol}(\mathfrak{L})$이다. $\lambda_i = \lambda_i(K, \mathfrak{L})$로 쓴다.

**1.** 모든 $i$에서 $\lambda_i(K, N) = \lambda_i$이다. $t > 0$일 때 $tK$에 든 $N$의 일차독립인 점은 $\mathfrak{L}$의 일차독립인 점이므로 $\lambda_i \le \lambda_i(K, N)$이다. 또 $\lambda_iK$는 $N$의 일차독립인 점 $v_1, \dots, v_i$를 품으므로 $\lambda_i(K, N) \le \lambda_i$이다. [[minkowski-second-theorem|민코프스키의 둘째 정리]]의 (2)를 $N$에, (1)을 $\mathfrak{L}$에 쓰면
$$
\begin{aligned}
\frac{2^n}{n!}\operatorname{covol}(N) &\le \lambda_1 \cdots \lambda_n\operatorname{vol}(K) \\
&\le 2^n\operatorname{covol}(\mathfrak{L})
\end{aligned}
$$
이고, 정리하면 $[\mathfrak{L} : N] \le n!$이다.

**2.** 먼저 $\operatorname{covol}(N) \le \lVert v_1 \rVert\lVert v_2 \rVert\lVert v_3 \rVert$임을 보인다. $W = \operatorname{span}(v_1, v_2)$라 하고 $P$를 $W^\perp$로의 직교사영이라 하자. $v_1, v_2, v_3$은 $N$의 $\mathbb{Z}$-기저이므로 [[basis-adapted-to-sublattice-flag|부분공간의 열에 맞춘 ℤ-기저]]의 (2)의 (ii)에 의해 $v_1, v_2$는 $N \cap W$의 $\mathbb{Z}$-기저이고,
$$
\begin{aligned}
&\operatorname{covol}_W(N \cap W)^2 \\
&\quad = \lVert v_1 \rVert^2\lVert v_2 \rVert^2 - \langle v_1, v_2 \rangle^2 \\
&\quad \le \lVert v_1 \rVert^2\lVert v_2 \rVert^2
\end{aligned}
$$
이다. [[sections-and-projections-of-a-lattice|격자의 단면과 사영]]의 (1)의 (i)에 의해 $Pv_3$은 직선 $W^\perp$의 격자 $P(N)$의 $\mathbb{Z}$-기저이므로 그 여부피는 $\lVert Pv_3 \rVert \le \lVert v_3 \rVert$이다. 같은 항목의 (1)의 (ii)에 의해 두 여부피의 곱이 $\operatorname{covol}(N)$이다.

둘째 정리의 (3)과 $\kappa_3 = \frac{4\pi}{3}$에서
$$
\begin{aligned}
\operatorname{covol}(N) &\le \lambda_1\lambda_2\lambda_3 \\
&\le \frac{8}{\kappa_3}\operatorname{covol}(\mathfrak{L}) \\
&= \frac{6}{\pi}\operatorname{covol}(\mathfrak{L})
\end{aligned}
$$
이다. $\pi > 3$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)) $[\mathfrak{L} : N] \le \frac{6}{\pi} < 2$이다. 지표는 자연수이므로 $1$이고 $N = \mathfrak{L}$이다.

**3.** [[successive-minima-examples|연속 최소의 예]]의 (2)에서 $n = 4$로 두자. $h = \frac{1}{2}(e_1 + e_2 + e_3 + e_4)$이고 $\mathfrak{L} = \mathbb{Z}^4 \cup \{x + h : x \in \mathbb{Z}^4\}$이면 여부피는 $\frac{1}{2}$이고 네 연속 최소가 모두 $1$이다. $v_i = e_i$로 두면 조건을 만족하지만 $N = \mathbb{Z}^4$이고 $[\mathfrak{L} : N] = 2$이다. 이 격자에는 같은 조건을 만족하면서 $\mathbb{Z}$-기저가 되는 $e_1, e_2, e_3, h$도 있다. $n = 4$에서는 고르는 방법에 따라 되기도 하고 안 되기도 한다.
:::

:::exercise[가장 가까운 격자점까지의 거리]
$\mathfrak{L}$은 $\mathbb{R}^n$의 격자, $K \subseteq \mathbb{R}^n$은 대칭 볼록체이고 $\lambda_i = \lambda_i(K, \mathfrak{L})$이다.

1. 모든 $y \in \mathbb{R}^n$에 대하여
   $$
   \lVert y - x \rVert_K \le \frac{\lambda_1 + \cdots + \lambda_n}{2}
   $$
   인 $x \in \mathfrak{L}$이 있음을 보여라.
2. $K = \{x : |x_1| + \cdots + |x_n| \le 1\}$, $\mathfrak{L} = \mathbb{Z}^n$일 때 1의 한계를 더 줄일 수 없음을 보여라.
3. 모든 $x \in \mathfrak{L}$에서 $\lVert y - x \rVert_K \ge \frac{1}{2}\lambda_n$인 $y \in \mathbb{R}^n$이 있음을 보여라.
:::

:::solution
[[successive-minima|연속 최소]]의 (3)의 (i)에 의해 모든 $i$에서 $\lVert v_i \rVert_K = \lambda_i$인 일차독립인 $v_1, \dots, v_n \in \mathfrak{L}$이 있다. 이 열은 $\mathbb{R}^n$의 기저이다.

**1.** $y = t_1v_1 + \cdots + t_nv_n$으로 쓰고 $m_i = \lfloor t_i + \frac{1}{2} \rfloor$로 두자. $m_i \le t_i + \frac{1}{2} < m_i + 1$이므로 $|t_i - m_i| \le \frac{1}{2}$이다. $x = m_1v_1 + \cdots + m_nv_n \in \mathfrak{L}$이고, 연속 최소의 (1)의 (ii)에 의해
$$
\begin{aligned}
\lVert y - x \rVert_K &\le |t_1 - m_1|\lambda_1 + \cdots \\
&\quad + |t_n - m_n|\lambda_n \\
&\le \frac{\lambda_1 + \cdots + \lambda_n}{2}
\end{aligned}
$$
이다.

**2.** [[successive-minima-examples|연속 최소의 예]]의 (3)의 (ii)에 의해 모든 $\lambda_i$가 $1$이므로 한계는 $\frac{n}{2}$이다. $y = \frac{1}{2}(e_1 + \cdots + e_n)$으로 두면 모든 $x \in \mathbb{Z}^n$과 모든 $i$에서 $|\frac{1}{2} - x_i| \ge \frac{1}{2}$이므로
$$
\begin{aligned}
&\lVert y - x \rVert_K \\
&\quad = |\tfrac{1}{2} - x_1| + \cdots + |\tfrac{1}{2} - x_n| \\
&\quad \ge \frac{n}{2}
\end{aligned}
$$
이다.

**3.** $y = \frac{1}{2}v_n$으로 두자. $\lVert y - x \rVert_K < \frac{1}{2}\lambda_n$인 $x \in \mathfrak{L}$이 있다고 하자. $u = v_n - 2x$는 $\mathfrak{L}$의 원소이고 $\lVert u \rVert_K < \lambda_n$이므로, 연속 최소의 (3)의 (ii)에 의해 $u \in E = \operatorname{span}(v_1, \dots, v_{n-1})$이다. 또
$$
\begin{aligned}
2\lVert x \rVert_K &= \lVert v_n - u \rVert_K \\
&\le \lVert v_n \rVert_K + \lVert u \rVert_K < 2\lambda_n
\end{aligned}
$$
이므로 $\lVert x \rVert_K < \lambda_n$이고, 같은 까닭으로 $x \in E$이다. 그러면 $v_n = u + 2x \in E$가 되어 $v_1, \dots, v_n$이 일차독립이라는 데 어긋난다. $n = 1$이면 $E = \{0\}$이고 같은 논법이 성립한다.
:::
