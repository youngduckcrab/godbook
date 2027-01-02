---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[부호만 바뀌는 함수]
$G(x) = \exp(-\pi\lVert x \rVert^2)$이라 하자($x \in \mathbb{R}^n$).

1. $x$에서의 값이 $\lVert x \rVert^2G(x)$인 함수의 푸리에 변환을 구하라.
2. $h(x) = (\lVert x \rVert^2 - c)G(x)$가 $\mathsf{F}h = -h$를 만족하는 실수 $c$를 구하라.
3. 2의 $h$에 대하여 $\int_{\mathbb{R}^n} h$를 적분하지 않고 구하라.
:::

:::solution
**1.** $G$는 급감소함수이고 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 (5)에서 $t = 1$로 두면 $\mathsf{F}G = G$이다. [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (2)를 $\alpha = (j, j)$에 써서 $j$에 대해 더하면
$$
\operatorname{lap}\mathsf{F}G(\xi) = -4\pi^2\,\mathsf{F}\bigl(\lVert x \rVert^2G(x)\bigr)(\xi)
$$
이다. $\partial_jG = -2\pi\xi_jG$이므로 $\operatorname{lap}G(\xi) = (4\pi^2\lVert \xi \rVert^2 - 2\pi n)G(\xi)$이다. 따라서
$$
\begin{aligned}
&\mathsf{F}\bigl(\lVert x \rVert^2G(x)\bigr)(\xi) \\
&\quad = \Bigl(\frac{n}{2\pi} - \lVert \xi \rVert^2\Bigr)G(\xi)
\end{aligned}
$$
이다.

**2.** 1과 $\mathsf{F}G = G$에서
$$
\mathsf{F}h(\xi) = \Bigl(\frac{n}{2\pi} - c - \lVert \xi \rVert^2\Bigr)G(\xi)
$$
이다. 이것이 $-h(\xi) = (c - \lVert \xi \rVert^2)G(\xi)$와 같은 것은 정확히 $\frac{n}{2\pi} - c = c$, 곧 $c = \frac{n}{4\pi}$일 때이다.

**3.** ℝⁿ 의 푸리에 변환의 (1)에 의해 $\int_{\mathbb{R}^n} h = \mathsf{F}h(0) = -h(0) = c = \frac{n}{4\pi}$이다.
:::

:::exercise[합성곱하면 퍼진 정도가 더해진다]
$f \in \mathcal{S}(\mathbb{R}^n)$이 실수값이고 $\int_{\mathbb{R}^n} f = 1$이라 하자. $f$의 값은 음수여도 된다. 성분이 $a_j(f) = \int_{\mathbb{R}^n} x_jf(x)\,dx$인 벡터를 $a(f)$라 하고
$$
V(f) = \int_{\mathbb{R}^n} \lVert x - a(f) \rVert^2f(x)\,dx
$$
로 둔다.

1. $a(f)$와 $V(f)$를 $\mathsf{F}f$의 원점에서의 편도함수로 적어라.
2. $g$도 같은 조건을 만족하면 $a(f * g) = a(f) + a(g)$이고 $V(f * g) = V(f) + V(g)$임을 보여라.
3. $t > 0$일 때 $V(f * \mathsf{K}^n_{4\pi t})$를 $V(f)$로 적어라.
:::

:::solution
**1.** [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (4)에 의해 (2)의 식을 쓸 수 있다. $\xi = 0$을 넣으면
$$
\begin{aligned}
\partial_j\mathsf{F}f(0) &= -2\pi i\,a_j(f), \\
\operatorname{lap}\mathsf{F}f(0) &= -4\pi^2\int_{\mathbb{R}^n} \lVert x \rVert^2f(x)\,dx
\end{aligned}
$$
이다. 또 $\int f = 1$이므로 제곱을 펼치면
$$
\begin{aligned}
&V(f) \\
&\ = \int_{\mathbb{R}^n} \lVert x \rVert^2f(x)\,dx - \lVert a(f) \rVert^2 \\
&\ = -\frac{\operatorname{lap}\mathsf{F}f(0)}{4\pi^2} - \lVert a(f) \rVert^2
\end{aligned}
$$
이고 $a_j(f) = -\dfrac{\partial_j\mathsf{F}f(0)}{2\pi i}$이다.

**2.** [[convolution-on-rn|ℝⁿ 의 합성곱]]의 (4)의 (i)과 (2)에 의해 $f * g \in \mathcal{S}(\mathbb{R}^n)$이고 $\int f * g = 1$이며 $\mathsf{F}(f * g) = \mathsf{F}f\,\mathsf{F}g$이다. $\mathsf{F}f(0) = \mathsf{F}g(0) = 1$이므로 곱의 미분법에서
$$
\begin{aligned}
&\partial_j\mathsf{F}(f * g)(0) \\
&\ = \partial_j\mathsf{F}f(0) + \partial_j\mathsf{F}g(0), \\
&\operatorname{lap}\mathsf{F}(f * g)(0) \\
&\ = \operatorname{lap}\mathsf{F}f(0) + \operatorname{lap}\mathsf{F}g(0) \\
&\quad + 2\sum_{j=1}^{n}\partial_j\mathsf{F}f(0)\,\partial_j\mathsf{F}g(0)
\end{aligned}
$$
이다. 첫 식에서 $a(f * g) = a(f) + a(g)$이다. 둘째 식의 마지막 합은 $(-2\pi i)^2 = -4\pi^2$이므로 $-8\pi^2\langle a(f), a(g) \rangle$이다. 1의 식에 넣으면
$$
\begin{aligned}
&V(f * g) \\
&\ = V(f) + \lVert a(f) \rVert^2 \\
&\quad + V(g) + \lVert a(g) \rVert^2 \\
&\quad + 2\langle a(f), a(g) \rangle \\
&\quad - \lVert a(f) + a(g) \rVert^2 \\
&\ = V(f) + V(g)
\end{aligned}
$$
이다.

**3.** $\mathsf{K}^n_{4\pi t}$는 적분이 $1$인 실수값 급감소함수이고 $a(\mathsf{K}^n_{4\pi t}) = 0$이다($x$를 $-x$로 바꾸어도 그대로이다). ℝⁿ 의 합성곱의 (5)에 의해 $V(\mathsf{K}^n_{4\pi t}) = \frac{n\cdot 4\pi t}{2\pi} = 2nt$이다. 따라서 $V(f * \mathsf{K}^n_{4\pi t}) = V(f) + 2nt$이다. 처음 모양이 무엇이든 퍼진 정도는 $t$에 비례해 늘어난다.
:::

:::exercise[모서리가 있는 함수와 그 변환의 크기]
실수 $s$에서 $\tau(s) = \max\{0, 1 - |s|\}$라 하고 $\mathbb{R}^n$에서 $f(x) = \tau(x_1)\cdots\tau(x_n)$이라 하자.

1. $\mathsf{F}f$를 구하고, 그것이 절대적분가능함을 보여라.
2. $\lVert \xi \rVert\,\mathsf{F}f(\xi)$는 절대적분가능하지 않음을 보여라. 적분을 직접 어림하지 않는 길을 찾아라.
3. $f * f$는 두 번 연속미분가능함을 보여라.
:::

:::solution
**1.** $n = 1$일 때 $\tau$는 짝함수이므로 $\xi \ne 0$에서 부분적분하여
$$
\begin{aligned}
\mathsf{F}\tau(\xi) &= 2\int_0^1 (1 - s)\cos(2\pi\xi s)\,ds \\
&= \frac{1 - \cos 2\pi\xi}{2\pi^2\xi^2} \\
&= \Bigl(\frac{\sin\pi\xi}{\pi\xi}\Bigr)^2
\end{aligned}
$$
이고 $\mathsf{F}\tau(0) = 1$이다. $S(\xi) = \mathsf{F}\tau(\xi)$로 쓰면 $0 \le S(\xi) \le \min\bigl\{1, \frac{1}{\pi^2\xi^2}\bigr\}$이므로 $S$는 절대적분가능하다. [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 (4)를 되풀이하면 $\mathsf{F}f(\xi) = S(\xi_1)\cdots S(\xi_n)$이고, 절대적분가능한 함수들의 곱꼴이므로 같은 (4)에 의해 이것도 절대적분가능하다.

**2.** 절대적분가능하다고 하자. $f$는 연속이고 $f$와 $\mathsf{F}f$가 절대적분가능하므로 [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (3)에 의해 모든 $x$에서 $f(x) = \int \mathsf{F}f(\xi)\exp(2\pi i\langle x, \xi \rangle)\,d\xi$이다. 그러면 (6)의 (i)을 $w = \mathsf{F}f$, $m = 1$로 써서 $f$는 연속미분가능하다. 그러나 $f(se_1) = \tau(s)$는 $s = 0$에서 미분가능하지 않다. 모순이다.

**3.** $f$는 연속이고 유계이고 절대적분가능하므로 [[convolution-on-rn|ℝⁿ 의 합성곱]]의 (1)과 (2)에 의해 $f * f$는 연속이고 절대적분가능하며 변환은 $S(\xi_1)^2\cdots S(\xi_n)^2$이다. $0 \le S \le 1$이고 $\xi_j^2S(\xi_j)^2 \le \frac{1}{\pi^2}S(\xi_j)$이므로
$$
\begin{aligned}
&\lVert \xi \rVert^2S(\xi_1)^2\cdots S(\xi_n)^2 \\
&\quad \le \frac{n}{\pi^2}S(\xi_1)\cdots S(\xi_n)
\end{aligned}
$$
이다. 오른쪽은 절대적분가능하다. 그래서 반전 공식과 (6)의 (i)을 $m = 2$로 쓰면 $f * f$는 두 번 연속미분가능하다.
:::

:::exercise[세제곱의 적분]
$$
\int_{-\infty}^{\infty} \Bigl(\frac{\sin\pi\xi}{\pi\xi}\Bigr)^3d\xi
$$
를 구하라. $\xi = 0$에서 피적분함수의 값은 $1$로 둔다. 이 단원의 도구 가운데 어느 것을 쓸지 정하고, 쓰기 위한 조건을 확인하라. 다른 도구를 쓰면 어디가 달라지는지도 적어라.
:::

:::solution
**고르기.** 세제곱을 아는 두 변환의 곱으로 나눈다. $\chi$를 $|s| \le \frac{1}{2}$에서 $1$, 밖에서 $0$인 함수, $\tau(s) = \max\{0, 1 - |s|\}$라 하면 직접 적분하여
$$
\begin{aligned}
\mathsf{F}\chi(\xi) &= \frac{\sin\pi\xi}{\pi\xi}, \\
\mathsf{F}\tau(\xi) &= \Bigl(\frac{\sin\pi\xi}{\pi\xi}\Bigr)^2
\end{aligned}
$$
이다(앞 문제의 1). 구하는 것은 두 변환의 곱의 적분이므로 두 함수의 꼴의 플랑셰렐 공식이 맞는다. 다만 $\chi$는 연속이 아니어서 [[plancherel-formula-on-rn|ℝⁿ 의 플랑셰렐 공식]]의 (2)의 조건 (P)를 만족하지 않는다. 한쪽만 좋으면 되는 (4)를 쓴다.

**조건.** $\chi$는 절대적분가능하다. $\tau$는 연속이고 절대적분가능하며 $\mathsf{F}\tau$는 $\min\bigl\{1, \frac{1}{\pi^2\xi^2}\bigr\}$ 이하라 절대적분가능하다. (4)의 가정이 모두 성립한다.

**계산.** 두 변환이 모두 실수값이므로
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \Bigl(\frac{\sin\pi\xi}{\pi\xi}\Bigr)^3d\xi \\
&\ = \int_{-\infty}^{\infty} \chi(s)\tau(s)\,ds \\
&\ = 2\int_0^{1/2} (1 - s)\,ds = \frac{3}{4}
\end{aligned}
$$
이다.

**다른 도구.**

- 같은 항목의 (1)은 한 함수의 변환의 제곱을 적분한다. 여기에 쓰려면 변환의 절댓값이 $\bigl|\frac{\sin\pi\xi}{\pi\xi}\bigr|^{3/2}$인 함수를 알아야 한다.
- [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (3)으로 $\chi * \tau$의 원점에서의 값을 읽어도 된다. 합성곱이 연속이라는 것과 변환이 곱이라는 것을 먼저 확인해야 하고, 그다음의 적분은 위와 같다.
- 같은 항목의 곱셈 공식 (1)을 $\int (\mathsf{F}\chi)g$, $g = \mathsf{F}\tau$에 쓰려면 $\mathsf{F}(\mathsf{F}\tau) = \tau$를 알아야 하고, 그것은 반전 공식에서 나온다.
- 변환 없이 부분적분을 되풀이하면 분모의 차수가 줄어 $\frac{\sin c\xi}{\xi}$ 꼴의 이상적분이 남는다. 그 값을 따로 알아야 하고 셈도 더 길다.
:::

:::exercise[섞인 편도함수를 라플라시안으로 누르기]
$n \ge 2$이다. 모든 $f \in \mathcal{S}(\mathbb{R}^n)$에서
$$
\int_{\mathbb{R}^n} |\partial_1\partial_2f|^2 \le C\int_{\mathbb{R}^n} |\operatorname{lap} f|^2
$$
인 실수 $C$가 있는가? 있으면 가장 작은 $C$를 구하라. 어느 도구를 쓸지 까닭을 적고, 점마다의 부등식 $|\partial_1\partial_2f(x)|^2 \le C|\operatorname{lap} f(x)|^2$으로는 왜 안 되는지도 보여라.
:::

:::solution
**고르기.** 점마다 견주는 것은 안 된다. $f(x) = x_1x_2\exp(-\pi\lVert x \rVert^2)$은 원점 가까이에서 $x_1x_2$에 사차 이상의 항을 더한 것이므로 $\partial_1\partial_2f(0) = 1$이고 $\operatorname{lap} f(0) = 0$이다. 어떤 $C$로도 점마다의 부등식은 성립하지 않는다. 제곱의 적분은 플랑셰렐 공식으로 변환의 제곱의 적분이 되고, 변환 쪽에서는 두 미분이 모두 곱하기가 되어 점마다 견줄 수 있다. 그래서 이것을 쓴다.

**어림.** $\partial_1\partial_2f$와 $\operatorname{lap} f$는 급감소함수이다. [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (4)와 [[plancherel-formula-on-rn|ℝⁿ 의 플랑셰렐 공식]]의 (1)에 의해
$$
\begin{aligned}
&\int |\partial_1\partial_2f|^2 \\
&\quad = 16\pi^4\int \xi_1^2\xi_2^2|\mathsf{F}f(\xi)|^2\,d\xi, \\
&\int |\operatorname{lap} f|^2 \\
&\quad = 16\pi^4\int \lVert \xi \rVert^4|\mathsf{F}f(\xi)|^2\,d\xi
\end{aligned}
$$
이다. $|\xi_1\xi_2| \le \frac{1}{2}(\xi_1^2 + \xi_2^2) \le \frac{1}{2}\lVert \xi \rVert^2$이므로 $C = \frac{1}{4}$이면 된다.

**더 작게 할 수 없다.** $\xi_1^2\xi_2^2 = \frac{1}{4}\lVert \xi \rVert^4$인 점 $a = e_1 + e_2$ 가까이에 변환이 모이게 한다. $G(x) = \exp(-\pi\lVert x \rVert^2)$과 $\lambda > 0$에 대하여
$$
f_\lambda(x) = \exp(2\pi i\langle a, x \rangle)\,G(x/\lambda)
$$
로 두면 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 (2), (3), (5)에 의해 $\mathsf{F}f_\lambda(\xi) = \lambda^nG(\lambda(\xi - a))$이다. $\xi = a + \eta/\lambda$로 바꾸면 두 적분의 비는
$$
\begin{aligned}
&\frac{\int |\partial_1\partial_2f_\lambda|^2}{\int |\operatorname{lap} f_\lambda|^2} \\
&\ = \frac{\int \bigl(1 + \frac{\eta_1}{\lambda}\bigr)^2\bigl(1 + \frac{\eta_2}{\lambda}\bigr)^2G(\eta)^2d\eta}{\int \bigl\lVert a + \frac{\eta}{\lambda}\bigr\rVert^4G(\eta)^2d\eta}
\end{aligned}
$$
이다. 분자와 분모는 $\frac{1}{\lambda}$의 다항식이고 상수항은 $\int G^2$과 $4\int G^2$이다. $\lambda \to \infty$이면 비는 $\frac{1}{4}$로 간다. 따라서 가장 작은 $C$는 $\frac{1}{4}$이다.

**다른 길.** $n = 2$이면 부분적분을 두 번 하여 $\int |\partial_1\partial_2f|^2 = \int \partial_1\partial_1f\,\overline{\partial_2\partial_2f}$를 얻고, 왼쪽이 실수이므로 복소수의 부등식 $\operatorname{Re}(z\overline{w}) \le \frac{1}{4}|z + w|^2$을 써서 같은 어림을 얻는다. $n \ge 3$이면 $\partial_3\partial_3f$ 등이 더 나와 섞인 항의 부호를 하나씩 따져야 하고, $\frac{1}{4}$이 가장 작다는 것은 이 길에서 잘 보이지 않는다.
:::

:::exercise[열방정식에 허수를 곱하면]
$f \in \mathcal{S}(\mathbb{R}^n)$이다. 실수 $t$와 $x \in \mathbb{R}^n$에서
$$
\begin{aligned}
&u(x, t) = \int_{\mathbb{R}^n} \exp(-4\pi^2it\lVert \xi \rVert^2) \\
&\qquad \cdot \mathsf{F}f(\xi)\exp(2\pi i\langle x, \xi \rangle)\,d\xi
\end{aligned}
$$
로 정한다.

1. $u$는 $\mathbb{R}^{n+1}$에서 모든 번 연속미분가능하고 $\partial_tu = i\operatorname{lap} u$, $u(x, 0) = f(x)$임을 보여라.
2. 모든 실수 $t$에서 $\int_{\mathbb{R}^n} |u(x, t)|^2\,dx = \int_{\mathbb{R}^n} |f|^2$임을 보여라.
3. 위의 식에서 $i$를 지운 함수 $v$를 $t \ge 0$에서 생각하자. $f$가 영함수가 아니면 $\int_{\mathbb{R}^n} |v(x, t)|^2\,dx$는 $t$에 대하여 순감소함을 보여라. 2와 달라지는 곳은 어디인가?
:::

:::solution
**1.** $a(\xi, t) = \exp(-4\pi^2it\lVert \xi \rVert^2)$, $w = \mathsf{F}f$로 두고 [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (6)의 (ii)를 $I = \mathbb{R}$와 아무 자연수 $m$에 쓴다. $|\partial_t^ra| = (4\pi^2\lVert \xi \rVert^2)^r$이므로 $0 \le r \le m$에서
$$
\begin{aligned}
&(1 + \lVert \xi \rVert)^{m-r}|\partial_t^ra(\xi, t)|\,|w(\xi)| \\
&\quad \le (2\pi)^{2m}(1 + \lVert \xi \rVert)^{2m}|\mathsf{F}f(\xi)|
\end{aligned}
$$
이다. $\mathsf{F}f$가 급감소하므로 오른쪽은 절대적분가능하고 $t$와 무관하다. 그래서 $u$는 $m$번 연속미분가능하고 적분 안에서 미분할 수 있다. $\partial_t$는 $-4\pi^2i\lVert \xi \rVert^2$을, $\operatorname{lap}$은 $(2\pi i)^2\lVert \xi \rVert^2 = -4\pi^2\lVert \xi \rVert^2$을 곱하는 것이므로 $\partial_tu = i\operatorname{lap} u$이다. $t = 0$이면 같은 항목의 (3)에 의해 $u(x, 0) = f(x)$이다.

**2.** $t$를 고정한다. $a(\cdot, t)$의 편도함수는 $\xi$의 다항식에 $a(\cdot, t)$를 곱한 것이라 모두 다항식으로 눌린다. [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]]의 (2)의 (iii)에 의해 $a(\cdot, t)\,\mathsf{F}f \in \mathcal{S}(\mathbb{R}^n)$이다. ℝⁿ 의 푸리에 반전 공식의 (5)에 의해 이것은 어떤 급감소함수의 변환이고, (3)에 의해 그 함수는 $u(\cdot, t)$이다. $|a| = 1$이므로 [[plancherel-formula-on-rn|ℝⁿ 의 플랑셰렐 공식]]의 (1)을 두 번 써서
$$
\begin{aligned}
&\int_{\mathbb{R}^n} |u(x, t)|^2\,dx \\
&\ = \int_{\mathbb{R}^n} |a(\xi, t)\,\mathsf{F}f(\xi)|^2\,d\xi \\
&\ = \int_{\mathbb{R}^n} |\mathsf{F}f|^2 = \int_{\mathbb{R}^n} |f|^2
\end{aligned}
$$
이다.

**3.** $t \ge 0$이면 $\exp(-4\pi^2t\lVert \xi \rVert^2)$의 편도함수도 다항식으로 눌리므로 2와 같이
$$
\begin{aligned}
&\int_{\mathbb{R}^n} |v(x, t)|^2\,dx \\
&\ = \int_{\mathbb{R}^n} e^{-8\pi^2t\lVert \xi \rVert^2}|\mathsf{F}f(\xi)|^2\,d\xi
\end{aligned}
$$
이다. $0 \le t_1 < t_2$이면 $\xi \ne 0$에서 지수함수의 값이 $t_2$일 때 더 작다. $f \ne 0$이면 $\mathsf{F}f$는 영함수가 아닌 연속함수이므로 $\xi \ne 0$인 어떤 열린 공에서 $0$이 아니다. 따라서 적분은 순감소한다.

달라지는 곳은 곱하는 인수의 절댓값이다. 앞의 것은 $1$이어서 진동수마다의 크기를 그대로 두고, 뒤의 것은 $\xi \ne 0$인 진동수를 모두 줄인다. 그래서 $u(\cdot, 1)$의 변환에 $\exp(4\pi^2i\lVert \xi \rVert^2)$을 곱하면 다시 급감소함수인 $\mathsf{F}f$가 나오지만, $v(\cdot, 1)$에서 되돌아가려면 한없이 커지는 $\exp(4\pi^2\lVert \xi \rVert^2)$을 곱해야 한다.
:::

:::exercise[자료가 급감소해도 해는 급감소하지 않는다]
$n \ge 2$이고 $g \in \mathcal{S}(\mathbb{R}^n)$이라 하자.

1. $-\operatorname{lap} u = g$인 $u \in \mathcal{S}(\mathbb{R}^n)$이 있으면
   $$
   \begin{gathered}
   \int_{\mathbb{R}^n} g = 0, \quad \int_{\mathbb{R}^n} x_jg(x)\,dx = 0, \\
   \int_{\mathbb{R}^n} x_1x_2g(x)\,dx = 0
   \end{gathered}
   $$
   임을 보여라($1 \le j \le n$).
2. 적분이 $0$이라는 조건만으로는 급감소하는 해가 있다고 할 수 없음을 $g(x) = x_1x_2\exp(-\pi\lVert x \rVert^2)$으로 보여라.
3. $\int_{\mathbb{R}^n} x_1^2g(x)\,dx$도 $0$이어야 하는가?
:::

:::solution
**1.** [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (4)에 의해 $U = \mathsf{F}u$와 $\mathsf{F}g$는 매끄럽고
$$
4\pi^2\lVert \xi \rVert^2U(\xi) = \mathsf{F}g(\xi)
$$
이다. 왼쪽의 함수는 원점에서 $0$이다. 한 번 미분한 $4\pi^2(2\xi_jU + \lVert \xi \rVert^2\partial_jU)$도 원점에서 $0$이다. $\partial_1\partial_2$로 미분한 것은
$$
\begin{aligned}
&4\pi^2\bigl(2\xi_1\partial_2U + 2\xi_2\partial_1U \\
&\qquad + \lVert \xi \rVert^2\partial_1\partial_2U\bigr)
\end{aligned}
$$
이고 역시 원점에서 $0$이다. 한편 같은 항목의 (2)에 의해 $\mathsf{F}g(0) = \int g$, $\partial_j\mathsf{F}g(0) = -2\pi i\int x_jg$, $\partial_1\partial_2\mathsf{F}g(0) = -4\pi^2\int x_1x_2g$이다. 따라서 세 적분은 모두 $0$이다.

**2.** $g$는 급감소함수이고 $x_1$에 대하여 홀함수이므로 $\int g = 0$이다. 그러나
$$
\begin{aligned}
&\int_{\mathbb{R}^n} x_1x_2g(x)\,dx \\
&\ = \int_{\mathbb{R}^n} x_1^2x_2^2\exp(-\pi\lVert x \rVert^2)\,dx > 0
\end{aligned}
$$
이다. 1에 의해 급감소하는 해는 없다.

**3.** 아니다. $\partial_1\partial_1$로 미분하면 원점에서 $8\pi^2U(0)$이 남는다. 그래서 $-4\pi^2\int x_1^2g = 8\pi^2\int u$, 곧 $\int x_1^2g = -2\int u$이다. $u(x) = \exp(-\pi\lVert x \rVert^2)$과 $g = -\operatorname{lap} u$이면 1의 세 조건은 성립하지만 이 적분은 $-2$이다. 다만 $x_1$을 $x_2$로 바꾸어도 같은 값이므로 $\int (x_1^2 - x_2^2)g = 0$은 필요하다.
:::
