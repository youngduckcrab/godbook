---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[한쪽 끝으로 기운 가중치의 전개]
$(-1, 1)$에서 $w(x) = 1 - x$라 하자.

1. $\operatorname{Jcb}^{(1,0)}_1$과 $\operatorname{Jcb}^{(1,0)}_2$를 $x$의 다항식으로 쓰고, $n = 0, 1, 2$에서 $\lVert \operatorname{Jcb}^{(1,0)}_n \rVert_w^2$을 구하여라.
2. $x^2$을 $\operatorname{Jcb}^{(1,0)}_0$, $\operatorname{Jcb}^{(1,0)}_1$, $\operatorname{Jcb}^{(1,0)}_2$의 일차결합으로 쓰고, 파스발 등식을 직접 계산해 확인하여라.
3. 실수 $a$, $b$를 바꾸어 가며 생각할 때 다음 적분의 최솟값과, 최소가 되는 $a$, $b$를 구하여라.
   $$
   \int_{-1}^1 (x^2 - ax - b)^2(1 - x)\,dx
   $$
:::

:::solution
**1.** $w = w_{1,0}$이다. [[jacobi-polynomials|야코비 다항식]]의 정의식에 $\alpha = 1$, $\beta = 0$을 넣으면 $n = 1$일 때 $c_0 = 2$, $c_1 = 3$이고, $n = 2$일 때 $c_0 = \frac{2 \cdot 3}{2} = 3$, $c_1 = 3 \cdot 4 = 12$, $c_2 = \frac{4 \cdot 5}{2} = 10$이다. 따라서
$$
\begin{aligned}
\operatorname{Jcb}^{(1,0)}_1(x) &= 2 + \frac{3(x - 1)}{2} \\
&= \frac{3x + 1}{2}, \\
\operatorname{Jcb}^{(1,0)}_2(x) &= 3 + 6(x - 1) \\
&\quad + \frac{5}{2}(x - 1)^2 \\
&= \frac{5x^2 + 2x - 1}{2}
\end{aligned}
$$
이다.

야코비 다항식의 (7)에 의해 $n \ge 1$이면
$$
\begin{aligned}
&\lVert \operatorname{Jcb}^{(1,0)}_n \rVert_w^2 \\
&\quad = \frac{4}{2n + 2}\cdot\frac{\Gamma(n + 2)\,\Gamma(n + 1)}{n!\,\Gamma(n + 2)} \\
&\quad = \frac{2}{n + 1}
\end{aligned}
$$
이다. $n = 0$이면 $\int_{-1}^1 (1 - x)\,dx = 2$이다. 세 값은 차례로 $2$, $1$, $\frac{2}{3}$이다.

**2.** 높은 차수부터 맞춘다. $x^2$의 계수를 보면 $\operatorname{Jcb}^{(1,0)}_2$의 계수는 $\frac{2}{5}$이고
$$
\begin{aligned}
&x^2 - \frac{2}{5}\operatorname{Jcb}^{(1,0)}_2(x) \\
&\quad = -\frac{2}{5}x + \frac{1}{5}
\end{aligned}
$$
이다. 이어서 $x$의 계수를 맞추면 $\operatorname{Jcb}^{(1,0)}_1$의 계수는 $-\frac{2}{5}\cdot\frac{2}{3} = -\frac{4}{15}$이고, 남는 상수는 $\frac{1}{5} + \frac{2}{15} = \frac{1}{3}$이다. 곧
$$
\begin{aligned}
x^2 &= \frac{1}{3}\operatorname{Jcb}^{(1,0)}_0(x) \\
&\quad - \frac{4}{15}\operatorname{Jcb}^{(1,0)}_1(x) \\
&\quad + \frac{2}{5}\operatorname{Jcb}^{(1,0)}_2(x)
\end{aligned}
$$
이다. 직교하는 다항식의 일차결합이므로 이 계수가 [[jacobi-differential-equation|야코비 다항식의 미분방정식과 전개]]의 (4)의 $c_n$이고, $n \ge 3$이면 $c_n = 0$이다. 파스발 등식의 두 쪽은
$$
\begin{gathered}
\int_{-1}^1 x^4(1 - x)\,dx = \frac{2}{5}, \\
\frac{1}{9}\cdot 2 + \frac{16}{225}\cdot 1 + \frac{4}{25}\cdot\frac{2}{3} \\
= \frac{50 + 16 + 24}{225} = \frac{2}{5}
\end{gathered}
$$
로 같다.

**3.** 구하는 것은 차수가 $1$ 이하인 다항함수 $ax + b$로 $x^2$을 $\lVert \cdot \rVert_w$에서 가장 가깝게 하는 문제이다. [[orthogonal-polynomials|직교다항식]]의 (5)의 (i)에 의해 최소가 되는 것은 2의 처음 두 항의 합 하나뿐이고, 그것은 $x^2 - \frac{2}{5}\operatorname{Jcb}^{(1,0)}_2(x) = -\frac{2}{5}x + \frac{1}{5}$이다. 따라서 $a = -\frac{2}{5}$, $b = \frac{1}{5}$이고 최솟값은
$$
\begin{aligned}
&\Bigl(\frac{2}{5}\Bigr)^2\lVert \operatorname{Jcb}^{(1,0)}_2 \rVert_w^2 \\
&\quad = \frac{4}{25}\cdot\frac{2}{3} = \frac{8}{75}
\end{aligned}
$$
이다.
:::

:::exercise[에르미트 방정식의 다항식인 해]
$\nu$가 실수일 때 $\mathbb{R}$ 위의 방정식
$$
f'' - 2xf' + 2\nu f = 0
$$
을 생각하자.

1. 영함수가 아닌 다항함수 $f$가 해이면 $\nu$는 $f$의 차수와 같음을 보여라.
2. $n$이 $0$ 이상인 정수이고 $\nu = n$이면, 다항함수인 해는 $\operatorname{Hr}_n$의 상수배가 전부임을 보여라.
3. $\nu = -1$일 때 $x$에서의 값이 $\exp(x^2)$인 함수가 해임을 보이고, 이 함수가 $w(x) = \exp(-x^2)$에 대한 $C_w(\mathbb{R})$의 원소인지 판정하여라.
:::

:::solution
**1.** $f$의 차수를 $n$, 최고차계수를 $c \ne 0$이라 하자. $f''$은 영함수이거나 차수가 $n$보다 작으므로, 방정식의 왼쪽의 $x^n$의 계수는 $-2nc + 2\nu c$이다. 이것이 $0$이므로 $\nu = n$이다.

**2.** $\operatorname{Hr}_n$은 해이고([[hermite-polynomials|에르미트 다항식]]의 (2)) 방정식은 선형이므로 그 상수배도 해이다. 거꾸로 $f$가 영함수가 아닌 다항함수인 해라 하자. 1에 의해 $f$의 차수는 $n$이다. 최고차계수를 $c$라 하고 $g = f - \frac{c}{2^n}\operatorname{Hr}_n$으로 두면, $\operatorname{Hr}_n$의 최고차계수가 $2^n$이므로(에르미트 다항식의 (1)) $g$는 영함수이거나 차수가 $n$보다 작다. $g$도 해이므로, 영함수가 아니면 1에 의해 그 차수가 $\nu = n$이어야 해 모순이다. 따라서 $f = \frac{c}{2^n}\operatorname{Hr}_n$이다.

**3.** $f(x) = \exp(x^2)$이면 $f'(x) = 2x\exp(x^2)$, $f''(x) = (2 + 4x^2)\exp(x^2)$이므로
$$
\begin{aligned}
&f''(x) - 2xf'(x) - 2f(x) \\
&\quad = (2 + 4x^2 - 4x^2 - 2)\exp(x^2) \\
&\quad = 0
\end{aligned}
$$
이다. 그런데 $f(x)^2w(x) = \exp(x^2) \ge 1$이므로 $f^2w$의 이상적분은 수렴하지 않는다. 따라서 $f \notin C_w(\mathbb{R})$이다.
:::

:::exercise[라게르 다항식의 제곱의 평균]
$\alpha$는 $-1$보다 큰 실수이고 $n$은 $0$ 이상인 정수이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\int_0^\infty x^{\alpha+1}\exp(-x) \\
   &\qquad \cdot \operatorname{Lag}^{(\alpha)}_n(x)^2\,dx \\
   &\quad = (2n + \alpha + 1) \\
   &\qquad \cdot \frac{\Gamma(n + \alpha + 1)}{n!}
   \end{aligned}
   $$
2. 다음 적분을 $n$으로 나타내어라.
   $$
   \int_0^\infty x^2\operatorname{Lag}^{(0)}_n(x)^2\exp(-x)\,dx
   $$
:::

:::solution
**1.** $n \ge 1$이라 하자. [[laguerre-polynomials|라게르 다항식]]의 (7)을 $x\operatorname{Lag}^{(\alpha)}_n$에 대하여 풀면
$$
\begin{aligned}
&x\operatorname{Lag}^{(\alpha)}_n \\
&\quad = (2n + \alpha + 1)\operatorname{Lag}^{(\alpha)}_n \\
&\qquad - (n + 1)\operatorname{Lag}^{(\alpha)}_{n+1} \\
&\qquad - (n + \alpha)\operatorname{Lag}^{(\alpha)}_{n-1}
\end{aligned}
$$
이다. $n = 0$이면 $\operatorname{Lag}^{(\alpha)}_1(x) = \alpha + 1 - x$에서 $x = (\alpha + 1)\operatorname{Lag}^{(\alpha)}_0 - \operatorname{Lag}^{(\alpha)}_1$이므로, 마지막 항을 뺀 같은 식이 성립한다. $w_\alpha$에 대하여 $\operatorname{Lag}^{(\alpha)}_n$과 내적하면 직교에 의해 첫 항만 남고, 라게르 다항식의 (6)에 의해 구하는 값은
$$
\begin{aligned}
&(2n + \alpha + 1)\,\lVert \operatorname{Lag}^{(\alpha)}_n \rVert_{w_\alpha}^2 \\
&\quad = (2n + \alpha + 1)\,\frac{\Gamma(n + \alpha + 1)}{n!}
\end{aligned}
$$
이다.

**2.** $\alpha = 0$이면 모든 $\operatorname{Lag}^{(0)}_n$의 노름은 $1$이다. 구하는 적분은 $x\operatorname{Lag}^{(0)}_n$의 노름의 제곱이고, 1의 전개는 서로 직교하는 세 항의 합이므로 ($n = 0$이면 마지막 항의 계수가 $0$이라고 보면 된다)
$$
\begin{aligned}
&(2n + 1)^2 + (n + 1)^2 + n^2 \\
&\quad = 6n^2 + 6n + 2
\end{aligned}
$$
이다. $n = 0$이면 $\int_0^\infty x^2\exp(-x)\,dx = 2$와 맞는다.
:::

:::exercise[거듭제곱을 에르미트 다항식으로 쓰기]
1. 생성함수를 써서, $0$ 이상인 모든 정수 $n$과 모든 실수 $x$에서
   $$
   \begin{aligned}
   &(2x)^n = \sum_{0 \le 2k \le n} \\
   &\quad \frac{n!}{k!\,(n - 2k)!}\operatorname{Hr}_{n-2k}(x)
   \end{aligned}
   $$
   임을 보여라.
2. $x^4$을 에르미트 다항식의 일차결합으로 써라.
3. 1로부터, $0$ 이상인 모든 정수 $m$에서 다음을 이끌어 내어라.
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} x^{2m}\exp(-x^2)\,dx \\
   &\quad = \frac{(2m)!}{4^m\,m!}\sqrt{\pi}
   \end{aligned}
   $$
:::

:::solution
**1.** 실수 $x$를 고정하자. 모든 실수 $t$에서 $\exp(2xt) = \exp(t^2)\exp(2xt - t^2)$이다. [[generating-functions-of-laguerre-and-hermite-polynomials|라게르 다항식과 에르미트 다항식의 생성함수]]의 (1)에 의해
$$
\begin{aligned}
\exp(2xt - t^2) &= \sum_{n=0}^{\infty} \frac{\operatorname{Hr}_n(x)}{n!}\,t^n, \\
\exp(t^2) &= \sum_{k=0}^{\infty} \frac{1}{k!}\,t^{2k}
\end{aligned}
$$
이고 두 급수는 절대수렴한다. 둘의 코시 곱은 $\exp(2xt)$로 수렴하고([[cauchy-product-of-complex-series|복소 급수의 코시 곱]]의 (3)), $t^n$의 계수는
$$
\sum_{0 \le 2k \le n} \frac{1}{k!}\cdot\frac{\operatorname{Hr}_{n-2k}(x)}{(n - 2k)!}
$$
이다. 한편 $\exp(2xt) = \sum_{n=0}^{\infty} \frac{(2x)^n}{n!}t^n$이다. 모든 실수 $t$에서 합이 같은 두 멱급수는 계수가 같으므로([[uniqueness-of-power-series-coefficients|멱급수의 계수는 하나로 정해진다]]의 (4)) $n!$을 곱하면 구하는 식이다.

**2.** $n = 4$이면 계수는 $k = 0, 1, 2$에서 차례로 $1$, $\frac{24}{1 \cdot 2} = 12$, $\frac{24}{2 \cdot 1} = 12$이다. 따라서
$$
\begin{aligned}
x^4 &= \frac{1}{16}\operatorname{Hr}_4(x) + \frac{3}{4}\operatorname{Hr}_2(x) \\
&\quad + \frac{3}{4}\operatorname{Hr}_0(x)
\end{aligned}
$$
이다.

**3.** [[hermite-polynomials|에르미트 다항식]]의 (5)에 의해 $j \ge 1$이면 $\int_{-\infty}^{\infty} \operatorname{Hr}_j(x)\exp(-x^2)\,dx = \langle \operatorname{Hr}_j, 1 \rangle_w = 0$이고, $j = 0$이면 이 적분은 $\lVert \operatorname{Hr}_0 \rVert_w^2 = \sqrt{\pi}$이다. $n = 2m$인 1의 양쪽에 $\exp(-x^2)$을 곱해 적분하면 $k = m$인 항만 남아
$$
\begin{aligned}
&4^m\int_{-\infty}^{\infty} x^{2m}\exp(-x^2)\,dx \\
&\quad = \frac{(2m)!}{m!}\sqrt{\pi}
\end{aligned}
$$
이다.
:::

:::exercise[평균이 0 인 다항함수와 그 도함수]
$\alpha$와 $\beta$는 $-1$보다 큰 실수이다. $(-1, 1)$에서 $w = w_{\alpha,\beta}$, $w^+ = w_{\alpha+1,\beta+1}$로 쓰고, $\lambda_n = n(n + \alpha + \beta + 1)$이라 하자.

1. $J_n = \operatorname{Jcb}^{(\alpha,\beta)}_n$으로 쓰면 $0$ 이상인 모든 정수 $m$, $n$에서
   $$
   \int_{-1}^1 J_m'J_n'\,w^+ = \lambda_n\int_{-1}^1 J_mJ_n\,w
   $$
   임을 보여라.
2. 다항함수 $p$가 $\int_{-1}^1 p\,w = 0$을 만족하면
   $$
   \begin{aligned}
   &(\alpha + \beta + 2)\int_{-1}^1 p^2\,w \\
   &\quad \le \int_{-1}^1 (p')^2\,w^+
   \end{aligned}
   $$
   임을 보이고, 등호가 성립하는 $p$를 모두 구하여라.
3. $\int_{-1}^1 p\,w = 0$이라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
**1.** $u = J_m$, $v = w^+J_n'$으로 두면 [[jacobi-differential-equation|야코비 다항식의 미분방정식과 전개]]의 (1)에 의해 $(-1, 1)$에서 $v' = -\lambda_nwJ_n$이다. $w^+(x) = (1 - x)^{\alpha+1}(1 + x)^{\beta+1}$의 두 지수가 양수이므로 $uv = J_mJ_n'w^+$는 양 끝에서 $0$으로 수렴한다. $uv' = -\lambda_nJ_mJ_nw$의 이상적분은 수렴하므로 [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (ii)에 의해
$$
\begin{aligned}
&-\lambda_n\int_{-1}^1 J_mJ_n\,w \\
&\quad = -\int_{-1}^1 J_m'J_n'\,w^+
\end{aligned}
$$
이다.

**2.** $p$가 영함수이면 양쪽이 $0$이다. $p$가 영함수가 아니면 차수를 $N$이라 하자. $J_0, \dots, J_N$은 차수가 차례로 $0, \dots, N$이므로 $p = \sum_{n=0}^{N} c_nJ_n$으로 쓸 수 있다. $J_0 = 1$이고 직교하므로([[jacobi-polynomials|야코비 다항식]]의 (6)) $0 = \int_{-1}^1 p\,w = c_0\lVert J_0 \rVert_w^2$이고 $c_0 = 0$이다. 직교와 1에 의해
$$
\begin{aligned}
\int_{-1}^1 p^2\,w &= \sum_{n=1}^{N} c_n^2\lVert J_n \rVert_w^2, \\
\int_{-1}^1 (p')^2\,w^+ &= \sum_{n=1}^{N} \lambda_nc_n^2\lVert J_n \rVert_w^2
\end{aligned}
$$
이다. 야코비 다항식의 미분방정식과 전개의 (3)에 의해 $n \ge 2$이면 $\lambda_n > \lambda_1 = \alpha + \beta + 2$이므로 부등식이 성립하고, 두 쪽의 차는
$$
\sum_{n=2}^{N} (\lambda_n - \lambda_1)\,c_n^2\lVert J_n \rVert_w^2
$$
이다. 이것이 $0$인 것은 정확히 $n \ge 2$인 모든 $n$에서 $c_n = 0$일 때이다. 따라서 등호가 성립하는 것은 정확히 $p$가 $\operatorname{Jcb}^{(\alpha,\beta)}_1$의 상수배일 때이다(영함수를 포함한다).

**3.** $p = 1$이면 왼쪽은 $(\alpha + \beta + 2)\int_{-1}^1 w > 0$이고 오른쪽은 $0$이므로 부등식이 성립하지 않는다.
:::

:::exercise[푸리에 변환해도 그대로인 함수]
차수가 $4$ 이하인 다항함수 $p$에 대하여(영함수도 포함한다) $x$에서의 값이 $p(x)\exp(-\pi x^2)$인 함수를 $f_p$라 하자.

1. $\mathsf{F}f_p = f_p$인 $p$를 모두 구하여라.
2. $\mathsf{F}f_p = -f_p$인 $p$를 모두 구하여라.
:::

:::solution
$h_n(x) = \operatorname{Hr}_n\bigl(\sqrt{2\pi}\,x\bigr)$로 두면 $h_n$은 차수가 $n$인 다항함수이므로 $h_0, \dots, h_4$는 차수가 $4$ 이하인 다항함수의 공간의 기저이다. $p = \sum_{n=0}^{4} a_nh_n$으로 쓰면 $f_p = \sum_{n=0}^{4} a_ng_n$이고, 여기서 $g_n$은 [[hermite-functions|에르미트 함수와 푸리에 변환]]의 (4)의 함수이다. 그 번호와 푸리에 변환의 선형성([[fourier-transform|푸리에 변환]]의 (3))에 의해 $\mathsf{F}f_p = \sum_{n=0}^{4} (-i)^na_ng_n$이다.

$\varepsilon$이 $1$이나 $-1$이라 하자. $\mathsf{F}f_p = \varepsilon f_p$인 것은 정확히 모든 실수 $x$에서
$$
\sum_{n=0}^{4} \bigl((-i)^n - \varepsilon\bigr)a_nh_n(x) = 0
$$
일 때이다($\exp(-\pi x^2) \ne 0$으로 나누었다). 실수부와 허수부는 실수 계수의 일차결합이고 $h_0, \dots, h_4$는 일차독립이므로, 이것은 모든 $n$에서 $\bigl((-i)^n - \varepsilon\bigr)a_n = 0$인 것과 같다. $n = 0, 1, 2, 3, 4$에서 $(-i)^n$은 차례로 $1$, $-i$, $-1$, $i$, $1$이다.

**1.** $\varepsilon = 1$이면 $a_1 = a_2 = a_3 = 0$이다. [[hermite-polynomials|에르미트 다항식]]의 (1)에 의해
$$
\begin{aligned}
h_4(x) &= 64\pi^2x^4 - 96\pi x^2 + 12 \\
&= 4\,(16\pi^2x^4 - 24\pi x^2 + 3)
\end{aligned}
$$
이므로 답은 실수 $a$, $b$에 대하여
$$
\begin{aligned}
p(x) &= a \\
&\quad + b\,(16\pi^2x^4 - 24\pi x^2 + 3)
\end{aligned}
$$
이다.

**2.** $\varepsilon = -1$이면 $a_2$만 $0$이 아닐 수 있다. $h_2(x) = 8\pi x^2 - 2 = 2(4\pi x^2 - 1)$이므로 답은 실수 $b$에 대하여 $p(x) = b\,(4\pi x^2 - 1)$이다.
:::

:::exercise[반직선에서는 짝수 번째 거듭제곱으로 충분하다]
$f : [0, \infty) \to \mathbb{R}$는 유계인 연속함수이다.

1. $0$ 이상인 모든 정수 $n$에서
   $$
   \int_0^\infty x^{2n}f(x)\exp(-x^2)\,dx = 0
   $$
   이면 $f$는 영함수임을 보여라.
2. 1에서 $x^{2n}$을 $x^{2n+1}$로 바꾸어도 같은 결론이 성립함을 보여라.
3. $\mathbb{R}$에서는 그렇지 않음을 보여라. 곧 영함수가 아닌 유계인 연속함수 $g : \mathbb{R} \to \mathbb{R}$로서 $0$ 이상인 모든 정수 $n$에서
   $$
   \int_{-\infty}^{\infty} x^{2n}g(x)\exp(-x^2)\,dx = 0
   $$
   인 것의 예를 들어라.
:::

:::solution
$h(u) = f(\sqrt{u})$로 정한 $h : [0, \infty) \to \mathbb{R}$는 유계인 연속함수이다. $|h| \le B$라 하자. $\alpha > -1$이면 $0 \le h^2w_\alpha \le B^2w_\alpha$이고 $w_\alpha$의 $(0, \infty)$에서의 이상적분은 수렴하므로 $h \in C_{w_\alpha}([0, \infty))$이다([[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (5)).

**1.** $(0, \infty)$를 $(0, \infty)$로 옮기는 순증가 치환 $u = x^2$을 쓰면([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (1))
$$
\begin{aligned}
&\int_0^\infty u^{n-1/2}\,h(u)\exp(-u)\,du \\
&\ = \int_0^\infty x^{2n-1}f(x)\exp(-x^2)\,2x\,dx \\
&\ = 2\int_0^\infty x^{2n}f(x)\exp(-x^2)\,dx \\
&\ = 0
\end{aligned}
$$
이다. 곧 $\alpha = -\frac{1}{2}$인 라게르의 경우에 $0$ 이상인 모든 $n$에서 $\int_0^\infty u^nh(u)w_\alpha(u)\,du = 0$이다. [[completeness-of-laguerre-and-hermite-polynomials|라게르 다항식과 에르미트 다항식의 완비성]]의 (5)에 의해 $h$는 영함수이고, $f(x) = h(x^2)$이므로 $f$도 영함수이다.

**2.** 같은 치환으로
$$
\begin{aligned}
&\int_0^\infty u^n\,h(u)\exp(-u)\,du \\
&\quad = 2\int_0^\infty x^{2n+1}f(x)\exp(-x^2)\,dx \\
&\quad = 0
\end{aligned}
$$
이다. 이번에는 $\alpha = 0$인 라게르의 경우이고, 완비성의 (5)에 의해 $h$와 $f$는 영함수이다.

**3.** $g(x) = \sin x$로 두자. $g$는 영함수가 아니고 연속이며 $|g| \le 1$이다. $x^{2n}\sin x\exp(-x^2)$의 절댓값은 $x^{2n}\exp(-x^2)$ 이하이므로 이상적분은 수렴하고, $x$를 $-x$로 바꾸면 부호만 바뀌는 함수이므로 적분값은 자기 자신의 $-1$배, 곧 $0$이다(복소수값 이상적분의 치환과 부분적분의 (2)의 (ii)). $\mathbb{R}$에서는 짝수 번째와 홀수 번째 거듭제곱이 모두 있어야 하고, 그때는 에르미트의 경우의 완비성이 같은 결론을 준다.
:::
