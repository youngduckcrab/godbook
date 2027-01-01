---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[상수 하나에 따라 달라지는 오일러 방정식의 해]
$q$가 실수일 때 $\mathbb{R}_{>0}$ 위의 방정식
$$
x^2y'' + 2xy' + qy = 0
$$
을 생각하자.

1. $q = -6$일 때 $y(1) = 0$, $y'(1) = 5$인 해를 구하여라.
2. 영함수가 아니면서 어떤 구간 $(0, \eta)$($\eta > 0$)에서 유계인 해가 있는 것은 정확히 $q \le 0$일 때임을 보여라.
:::

:::solution
$p_0 = 2$, $q_0 = q$이고 나머지 계수가 모두 $0$인 $(p, q)$의 방정식이다. 결정다항식은 $\mathcal{I}(\rho) = \rho(\rho - 1) + 2\rho + q = \rho^2 + \rho + q$이다.

**1.** $\mathcal{I}(\rho) = \rho^2 + \rho - 6 = (\rho - 2)(\rho + 3)$이므로 [[equation-with-a-regular-singular-point|확정 특이점을 갖는 방정식]]의 (5)의 (i)에 의해 모든 해는 $Ax^2 + Bx^{-3}$ 꼴이다. 조건은 $A + B = 0$, $2A - 3B = 5$이고, 풀면 $A = 1$, $B = -1$이다. 답은 $y(x) = x^2 - x^{-3}$이다.

**2.** 실근이 있으면 그것을 $r \ge s$라 하자. 확정 특이점을 갖는 방정식의 (4)의 (i)에 의해 $r + s = -1$, $rs = q$이다.

- $q \le 0$인 경우: $\mathcal{I}$의 판별식은 $1 - 4q > 0$이므로 실근이 있고 $r = \frac{-1 + \sqrt{1 - 4q}}{2} \ge 0$이다. $x^r$은 영함수가 아닌 해이고 $(0, 1)$에서 $1$ 이하이다.
- $0 < q < \frac{1}{4}$인 경우: 두 실근은 서로 다르고, 곱이 양수이고 합이 음수이므로 $s < r < 0$이다. 영함수가 아닌 해는 $(A, B) \ne (0, 0)$인 $y = Ax^r + Bx^s$이다. $B = 0$이면 $|y| = |A|x^r$이고, $B \ne 0$이면 $|y| = x^s|Ax^{r-s} + B|$이다. $x$가 오른쪽에서 $0$으로 가면 $x^r$과 $x^s$는 $\infty$로 발산하고 $x^{r-s}$은 $0$으로 가므로, 두 경우 모두 $|y|$는 유계가 아니다.
- $q = \frac{1}{4}$인 경우: 실근은 $-\frac{1}{2}$ 하나이고, 같은 항목의 (5)의 (ii)에 의해 해는 $y = x^{-1/2}(A + B\ln x)$이다. $(A, B) \ne (0, 0)$이면 $|A + B\ln x|$는 $0$에서 오른쪽에서 $|A| > 0$으로 수렴하거나 $\infty$로 발산하므로 $|y|$는 유계가 아니다.
- $q > \frac{1}{4}$인 경우: 실근이 없고, 같은 항목의 (5)의 (iii)에 의해 $\omega = \frac{\sqrt{4q - 1}}{2} > 0$으로 두면 해는
  $$
  \begin{aligned}
  y &= x^{-1/2}\bigl(A\cos(\omega\ln x) \\
  &\qquad + B\sin(\omega\ln x)\bigr)
  \end{aligned}
  $$
  이다. 자연수 $k$에 대하여 $x_k = \exp(-2\pi k/\omega)$, $x_k' = \exp\bigl((\frac{\pi}{2} - 2\pi k)/\omega\bigr)$로 두면 둘 다 양수이고 $k$가 커질 때 $0$으로 간다. $y(x_k) = Ax_k^{-1/2}$이고 $y(x_k') = B(x_k')^{-1/2}$이므로, $A$와 $B$ 가운데 $0$이 아닌 것이 있으면 $y$는 $0$의 근처에서 유계가 아니다.

따라서 그런 해가 있는 것은 정확히 $q \le 0$일 때이다.
:::

:::exercise[두 번째마다 나타나는 계수]
$\mathbb{R}_{>0}$ 위의 방정식
$$
3xy'' + 2y' - 3xy = 0
$$
을 생각하자.

1. 결정방정식의 두 실근을 구하고, 두 프로베니우스 급수해의 계수를 모두 올림 계승으로 써라.
2. 해 $y$가 어떤 구간 $(0, \eta)$($\eta > 0$)에서 도함수 $y'$이 유계인 것은 정확히 $y$가 작은 실근의 프로베니우스 급수해의 상수배일 때임을 보여라.
:::

:::solution
**1.** $\frac{x}{3}$를 곱하면 $x^2y'' + \frac{2}{3}xy' - x^2y = 0$이다. 곧 $p_0 = \frac{2}{3}$, $q_2 = -1$이고 나머지 계수가 모두 $0$인 $(p, q)$의 방정식이다. 결정다항식은 $\mathcal{I}(\rho) = \rho(\rho - 1) + \frac{2}{3}\rho = \rho\bigl(\rho - \frac{1}{3}\bigr)$이므로 실근은 $\frac{1}{3}$과 $0$이다. 차가 정수가 아니므로 두 실근 모두 프로베니우스 급수해를 가지고, 둘은 해 공간의 기저이다([[frobenius-series-solution|프로베니우스 급수해]]의 (5)).

$t$를 두 실근 가운데 하나라 하자. 프로베니우스 급수해의 (4)에 의해 계수는 $a_0 = 1$, $\mathcal{I}(t + 1)a_1 = 0$이고, $n \ge 2$이면 $\mathcal{I}(t + n)a_n = a_{n-2}$이다. $\mathcal{I}(t + 1) \ne 0$이므로 $a_1 = 0$이고, 홀수 번째 계수는 모두 $0$이다.

$t = 0$이면 $\mathcal{I}(2m) = 2m\bigl(2m - \frac{1}{3}\bigr) = 4m\bigl(\frac{5}{6} + m - 1\bigr)$이고, $t = \frac{1}{3}$이면 $\mathcal{I}\bigl(\frac{1}{3} + 2m\bigr) = 2m\bigl(2m + \frac{1}{3}\bigr) = 4m\bigl(\frac{7}{6} + m - 1\bigr)$이다. $m = 1$부터 차례로 곱하면 해는
$$
\begin{aligned}
u_0(x) &= \sum_{m=0}^{\infty} \frac{x^{2m}}{4^m\,m!\,(5/6)^{\overline{m}}}, \\
u_1(x) &= x^{1/3}\sum_{m=0}^{\infty} \frac{x^{2m}}{4^m\,m!\,(7/6)^{\overline{m}}}
\end{aligned}
$$
이다.

**2.** $u_0$은 모든 실수에서 수렴하는 멱급수의 합이고 $x$의 계수가 $0$이므로 $u_0'$은 $0$에서 오른쪽에서 $0$으로 수렴한다. 따라서 $u_0'$은 $0$의 근처에서 유계이다.

$u_1(x) = x^{1/3}g(x)$라 쓰자. $x > 0$에서
$$
u_1'(x) = x^{-2/3}\Bigl(\frac{1}{3}g(x) + xg'(x)\Bigr)
$$
이다. $g$와 $xg'$은 수렴하는 멱급수의 합이고 상수항이 차례로 $1$, $0$이므로([[equation-with-a-regular-singular-point|확정 특이점을 갖는 방정식]]의 (1)의 (ii), (iii)) 괄호 안은 $0$에서 오른쪽에서 $\frac{1}{3}$로 수렴한다. $x^{-2/3}$은 $0^+$에서 $\infty$로 발산하므로 $u_1'$도 그렇다.

해는 $y = Au_0 + Bu_1$이다. $B = 0$이면 $y'$은 $0$의 근처에서 유계이고, $B \ne 0$이면 $|y'| \ge |B|\,|u_1'| - |A|\,|u_0'|$이 $\infty$로 발산하므로 유계가 아니다.
:::

:::exercise[로그가 사라지는 매개변수]
$\lambda$, $\mu$가 실수일 때 $\mathbb{R}_{>0}$ 위의 방정식
$$
xy'' - y' + (\lambda + \mu x)y = 0
$$
을 생각하자.

1. 결정방정식의 실근이 $2$와 $0$임을 보이고, [[second-solution-at-a-regular-singular-point|확정 특이점에서의 둘째 해]]의 (3)의 상수 $\kappa$를 $\lambda$, $\mu$로 나타내어라. $\kappa = 0$인 것은 언제인가?
2. $\lambda = 1$, $\mu = -1$일 때 $x$에서의 값이 $\exp(x)$, $(1 + 2x)\exp(-x)$인 두 함수가 해임을 보여라.
3. 2의 경우에 실근 $2$의 프로베니우스 급수해 $y_1$과 확정 특이점에서의 둘째 해의 (3)의 $y_2$를 2의 두 함수로 나타내어라.
:::

:::solution
**1.** $x$를 곱하면 $x^2y'' - xy' + (\lambda x + \mu x^2)y = 0$이므로 $p_0 = -1$, $q_1 = \lambda$, $q_2 = \mu$이고 나머지 계수는 모두 $0$이다. $\mathcal{I}(\rho) = \rho(\rho - 1) - \rho = \rho(\rho - 2)$이므로 실근은 $r = 2$, $s = 0$이고 $N = 2$이다. 그 항목의 (3)에서 $b_0 = 1$이고
$$
\begin{aligned}
S_1 &= q_1b_0 = \lambda, \\
1 \cdot (1 - 2)\,b_1 &= -S_1
\end{aligned}
$$
이므로 $b_1 = \lambda$이다. 이어서 $S_2 = q_2b_0 + (p_1 + q_1)b_1 = \mu + \lambda^2$이므로
$$
\kappa = -\frac{S_2}{2} = -\frac{\mu + \lambda^2}{2}
$$
이다. $\kappa = 0$인 것은 정확히 $\mu = -\lambda^2$일 때이다.

**2.** $y = \exp(x)$이면 $y = y' = y''$이므로 왼쪽은 $(x - 1 + 1 - x)\exp(x) = 0$이다. $y = (1 + 2x)\exp(-x)$이면
$$
\begin{aligned}
y' &= (1 - 2x)\exp(-x), \\
y'' &= (2x - 3)\exp(-x)
\end{aligned}
$$
이고
$$
\begin{aligned}
&x(2x - 3) - (1 - 2x) \\
&\quad + (1 - x)(1 + 2x) = 0
\end{aligned}
$$
이므로 해이다.

**3.** $f_1(x) = \exp(x)$, $f_2(x) = (1 + 2x)\exp(-x)$로 두자. 두 함수는 모든 실수에서 수렴하는 멱급수의 합이고, $x^0$, $x^1$, $x^2$의 계수는 $f_1$이 $1$, $1$, $\frac{1}{2}$, $f_2$가 $1$, $-1 + 2 = 1$, $\frac{1}{2} - 2 = -\frac{3}{2}$이다.

$\frac{1}{2}(f_1 - f_2)$는 해이고, $x^0$, $x^1$의 계수가 $0$, $x^2$의 계수가 $1$이므로 $a_0 = 1$인 $J$의 계수열로 $x^2\sum_{n=0}^{\infty} a_nx^n$이라 쓸 수 있다. 프로베니우스 급수해는 하나뿐이므로([[frobenius-series-solution|프로베니우스 급수해]]의 (4))
$$
\begin{aligned}
y_1(x) &= \frac{1}{2}\bigl(\exp(x) \\
&\qquad - (1 + 2x)\exp(-x)\bigr)
\end{aligned}
$$
이다.

$\mu = -\lambda^2$이므로 1에 의해 $\kappa = 0$이다. $f_1 - \frac{1}{2}y_1$은 해이고 $x^0$의 계수가 $1$, $x^2$의 계수가 $\frac{1}{2} - \frac{1}{2} = 0$이다. $b_0 = 1$, $b_2 = 0$인 짝 $(\kappa, b)$는 하나뿐이므로 $y_2 = f_1 - \frac{1}{2}y_1$, 곧
$$
\begin{aligned}
y_2(x) &= \frac{3}{4}\exp(x) \\
&\quad + \frac{1}{4}(1 + 2x)\exp(-x)
\end{aligned}
$$
이다. $x$의 계수는 $\frac{3}{4} + \frac{1}{4} = 1 = \lambda$로 1의 $b_1$과 맞는다.
:::

:::exercise[한 끝에서 유계이고 다른 끝에서 0 인 해]
$\lambda$가 실수일 때 $\mathbb{R}_{>0}$ 위의 방정식
$$
xy'' + 2y' + \lambda xy = 0
$$
을 생각하자. 다음 두 조건을 만족하는 영함수가 아닌 해 $y$가 있는 $\lambda$를 모두 구하여라.

- 어떤 구간 $(0, \eta)$($\eta > 0$)에서 $y$가 유계이다.
- $y(1) = 0$이다.
:::

:::solution
$x$를 곱하면 $p_0 = 2$, $q_2 = \lambda$이고 나머지 계수가 모두 $0$인 $(p, q)$의 방정식이다. $\mathcal{I}(\rho) = \rho(\rho + 1)$이므로 실근은 $r = 0$, $s = -1$이다. $r \ge 0$이고 $s < 0$이므로 $0$의 근처에서 유계인 해는 정확히 실근 $0$의 프로베니우스 급수해 $y_1$의 상수배이다([[second-solution-at-a-regular-singular-point|확정 특이점에서의 둘째 해]]의 (5)). 따라서 구하는 조건은 $y_1(1) = 0$이다.

[[frobenius-series-solution|프로베니우스 급수해]]의 (4)에 의해 $y_1$의 계수는 $a_0 = 1$, $a_1 = 0$이고 $n \ge 2$이면 $n(n + 1)a_n = -\lambda a_{n-2}$이다. 따라서 홀수 번째 계수는 $0$이고
$$
\begin{aligned}
a_{2m} &= \frac{(-\lambda)^m}{(2m + 1)!}, \\
y_1(x) &= \sum_{m=0}^{\infty} \frac{(-\lambda)^m}{(2m + 1)!}\,x^{2m}
\end{aligned}
$$
이다.

$\lambda \le 0$이면 모든 계수가 $0$ 이상이고 $a_0 = 1$이므로 $y_1(1) \ge 1$이다. 이때 조건을 만족하는 해는 없다.

$\lambda > 0$이면 $\omega = \sqrt{\lambda}$로 두자. [[power-series-of-cosine-and-sine|코사인과 사인의 멱급수]]에 의해
$$
\begin{aligned}
\omega x\,y_1(x) &= \sum_{m=0}^{\infty} \frac{(-1)^m(\omega x)^{2m+1}}{(2m + 1)!} \\
&= \sin(\omega x)
\end{aligned}
$$
이므로 $y_1(1) = \frac{\sin\omega}{\omega}$이다. 이것이 $0$인 것은 정확히 $\omega \in \pi\mathbb{Z}$일 때이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)). $\omega > 0$이므로 답은
$$
\lambda = n^2\pi^2 \quad (n = 1, 2, 3, \dots)
$$
이고, 그때의 해는 $\frac{\sin(n\pi x)}{x}$의 상수배이다.
:::

:::exercise[로그의 크기에서 계수로 돌아가기]
$0 < x < 1$이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\lim_{x \to 1^-} \frac{1}{-\ln(1 - x)} \\
   &\quad \cdot \sum_{n=1}^{\infty} \ln\Bigl(1 + \frac{1}{n}\Bigr)x^n = 1
   \end{aligned}
   $$
2. 다음을 보여라.
   $$
   \begin{aligned}
   &\lim_{x \to 1^-} \frac{1 - x}{-\ln(1 - x)} \\
   &\quad \cdot \sum_{n=1}^{\infty} \ln(n + 1)\,x^n = 1
   \end{aligned}
   $$
3. 실수열 $(t_n)$이 $0 < x < 1$에서 $(t_nx^n)$의 급수가 수렴하고
   $$
   \lim_{x \to 1^-} \frac{1}{-\ln(1 - x)}\sum_{n=1}^{\infty} t_nx^n = 1
   $$
   을 만족해도, $n$번째 항이 $n\,t_n$인 수열이 수렴한다고 할 수는 없음을 보여라.
:::

:::solution
**1.** [[mean-value-theorem|평균값 정리]]에 의해 $\ln(n + 1) - \ln n = \frac{1}{\xi}$인 $\xi \in (n, n + 1)$이 있다. 따라서 $t_n = \ln\bigl(1 + \frac{1}{n}\bigr)$으로 두면
$$
\frac{n}{n + 1} < n\,t_n < 1
$$
이고 $n\,t_n$은 $1$로 수렴한다. [[logarithmic-singularity-of-the-hypergeometric-function|초기하함수의 로그 특이성]]의 (1)에 의해 구하는 극한은 $1$이다.

**2.** $0 < x < 1$이면 $0 < \ln(n + 1) \le n$이고 $nx^n$의 급수가 수렴하므로 $S(x) = \sum_{n=1}^{\infty} \ln(n + 1)\,x^n$은 수렴한다. $\ln 1 = 0$이므로
$$
\begin{aligned}
\sum_{n=1}^{\infty} (\ln n)\,x^n &= \sum_{n=2}^{\infty} (\ln n)\,x^n \\
&= x\sum_{m=1}^{\infty} \ln(m + 1)\,x^m \\
&= x\,S(x)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\sum_{n=1}^{\infty} \ln\Bigl(1 + \frac{1}{n}\Bigr)x^n \\
&\quad = S(x) - xS(x) = (1 - x)S(x)
\end{aligned}
$$
이고, 1에 의해 구하는 극한은 $1$이다.

**3.** $t_n = \frac{1 + (-1)^n}{n}$으로 두자. [[logarithm-power-series|로그함수의 멱급수]]의 (1)에 의해 $0 < x < 1$에서
$$
\begin{aligned}
\sum_{n=1}^{\infty} \frac{x^n}{n} &= -\ln(1 - x), \\
\sum_{n=1}^{\infty} \frac{(-1)^nx^n}{n} &= -\ln(1 + x)
\end{aligned}
$$
이므로
$$
\begin{aligned}
&\frac{1}{-\ln(1 - x)}\sum_{n=1}^{\infty} t_nx^n \\
&\quad = 1 - \frac{\ln(1 + x)}{-\ln(1 - x)}
\end{aligned}
$$
이다. $x \to 1^-$일 때 $\ln(1 + x)$는 $\ln 2$로 수렴하고 $-\ln(1 - x)$는 $\infty$로 발산하므로 오른쪽은 $1$로 수렴한다. 그러나 $n\,t_n = 1 + (-1)^n$은 $0$과 $2$를 번갈아 가지므로 수렴하지 않는다.
:::

:::exercise[완전 타원적분의 도함수의 크기]
1. $0 < k < 1$에서
   $$
   K'(k) = \frac{\pi k}{4}\;{}_2F_1\Bigl(\frac{3}{2}, \frac{3}{2}; 2; k^2\Bigr)
   $$
   임을 보여라.
2. 다음을 보여라.
   $$
   \lim_{k \to 1^-} (1 - k^2)\,K'(k) = 1
   $$
3. $L(k) = \ln\frac{4}{\sqrt{1 - k^2}}$로 두면 $(1 - k^2)L'(k) = k$이므로 2는 $K$를 $L$로 바꾸어도 성립한다. 그러나 $k \to 1^-$일 때 $K(k) - L(k)$가 $0$으로 수렴한다는 것만으로는 2를 이끌어 낼 수 없다. $f - L$이 $0$으로 수렴하지만 $(1 - k^2)f'(k)$는 $1$로 수렴하지 않는 미분가능한 함수 $f : (0, 1) \to \mathbb{R}$의 예를 들어라.
:::

:::solution
**1.** [[hypergeometric-series-examples|초기하급수로 쓰는 함수들]]의 (4)의 (i)에 의해 $K(k) = \frac{\pi}{2}\,{}_2F_1\bigl(\frac{1}{2}, \frac{1}{2}; 1; k^2\bigr)$이다. [[hypergeometric-series|초기하급수]]의 (7), (3)과 연쇄 법칙에 의해
$$
\begin{aligned}
K'(k) &= \frac{\pi}{2}\cdot\frac{\frac{1}{2}\cdot\frac{1}{2}}{1} \\
&\quad \cdot {}_2F_1\Bigl(\frac{3}{2}, \frac{3}{2}; 2; k^2\Bigr)\cdot 2k
\end{aligned}
$$
이고, 정리하면 구하는 식이다.

**2.** $a = b = \frac{3}{2}$, $c = 2$이면 $\delta = c - a - b = -1 < 0$이다. [[hypergeometric-connection-formula|초기하함수의 접속 공식]]의 (4)에 의해
$$
\begin{aligned}
&\lim_{x \to 1^-} (1 - x)\;{}_2F_1\Bigl(\frac{3}{2}, \frac{3}{2}; 2; x\Bigr) \\
&\quad = \frac{\Gamma(2)\,\Gamma(1)}{\Gamma(\frac{3}{2})^2} = \frac{4}{\pi}
\end{aligned}
$$
이다. 여기서 $\Gamma\bigl(\frac{3}{2}\bigr) = \frac{\sqrt{\pi}}{2}$이다([[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (2)). $k \to 1^-$이면 $k^2 \to 1^-$이므로 1에 의해
$$
\lim_{k \to 1^-} (1 - k^2)K'(k) = \frac{\pi}{4}\cdot\frac{4}{\pi} = 1
$$
이다.

**3.** $h(k) = (1 - k)\sin\bigl((1 - k)^{-3}\bigr)$, $f = L + h$로 두자. $|h(k)| \le 1 - k$이므로 $f - L = h$는 $0$으로 수렴한다. 한편
$$
\begin{aligned}
h'(k) &= -\sin\bigl((1 - k)^{-3}\bigr) \\
&\quad + 3(1 - k)^{-3}\cos\bigl((1 - k)^{-3}\bigr)
\end{aligned}
$$
이다. 자연수 $j$마다 $(1 - k_j)^{-3} = 2\pi j$가 되도록 $k_j = 1 - (2\pi j)^{-1/3}$을 잡으면 $0 < k_j < 1$이고 $k_j$는 $1$로 수렴한다. $h'(k_j) = 3(1 - k_j)^{-3}$이고 $1 - k_j^2 \ge 1 - k_j$이므로
$$
\begin{aligned}
(1 - k_j^2)\,h'(k_j) &\ge 3(1 - k_j)^{-2} \\
&= 3(2\pi j)^{2/3}
\end{aligned}
$$
이고 오른쪽은 $\infty$로 발산한다. 따라서 $(1 - k^2)f'(k) = k + (1 - k^2)h'(k)$는 수렴하지 않는다. 두 함수의 차가 작다는 것은 도함수의 차가 작다는 것을 뜻하지 않는다.
:::

:::exercise[접속 공식으로 읽는 코사인의 덧셈정리]
$\nu$는 $0$이 아닌 실수이고 $0 < \varphi < \frac{\pi}{2}$이다.

1. $y$가 $(0, 1)$ 위의 방정식 $\mathcal{H}\bigl(\nu, -\nu, \frac{1}{2}\bigr)$의 해이면, $v(\varphi) = y\bigl((\sin\varphi)^2\bigr)$으로 정한 $v : (0, \frac{\pi}{2}) \to \mathbb{R}$는
   $$
   v'' + 4\nu^2v = 0
   $$
   의 해임을 보여라.
2. $x = (\sin\varphi)^2$으로 두면
   $$
   \begin{aligned}
   &\cos(2\nu\varphi) = {}_2F_1\Bigl(\nu, -\nu; \frac{1}{2}; x\Bigr), \\
   &\sin(2\nu\varphi) = 2\nu\sin\varphi \\
   &\quad \cdot {}_2F_1\Bigl(\frac{1}{2} + \nu, \frac{1}{2} - \nu; \frac{3}{2}; x\Bigr)
   \end{aligned}
   $$
   임을 보여라.
3. 매개변수가 $\nu$, $-\nu$, $\frac{1}{2}$인 초기하함수의 접속 공식을 $z = (\sin\varphi)^2$에서 쓰고, 계수를 모두 계산한 뒤 2로 바꾸어 적으면 어떤 등식이 되는가?
:::

:::solution
**1.** $a = \nu$, $b = -\nu$, $c = \frac{1}{2}$이면 $a + b + 1 = 1$, $ab = -\nu^2$이므로 방정식에 $x(1 - x)$를 곱한 것은
$$
\begin{aligned}
&x(1 - x)y'' + \Bigl(\frac{1}{2} - x\Bigr)y' \\
&\quad + \nu^2y = 0
\end{aligned}
$$
이다. $x = (\sin\varphi)^2$이면 $\frac{dx}{d\varphi} = 2\sin\varphi\cos\varphi = \sin(2\varphi)$이고 이것의 도함수는 $2\cos(2\varphi) = 2(1 - 2x)$이며, $(\sin(2\varphi))^2 = 4x(1 - x)$이다([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)). 따라서
$$
\begin{aligned}
v''(\varphi) &= 4x(1 - x)y''(x) \\
&\quad + 2(1 - 2x)y'(x) \\
&= 4\Bigl(x(1 - x)y''(x) \\
&\qquad + \Bigl(\frac{1}{2} - x\Bigr)y'(x)\Bigr) \\
&= -4\nu^2y(x) = -4\nu^2v(\varphi)
\end{aligned}
$$
이다.

**2.** $\cos(2\nu\varphi)$와 $\sin(2\nu\varphi)$는 $v'' + 4\nu^2v = 0$의 일차독립인 두 해이고 해 공간은 $2$차원이므로([[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 (3)), 모든 해는 $A\cos(2\nu\varphi) + B\sin(2\nu\varphi)$ 꼴이다. 일차독립인 것은, 일차결합이 영함수이면 $\varphi \to 0^+$인 극한에서 $A = 0$이고 $\nu \ne 0$이므로 $B = 0$이기 때문이다.

[[solutions-of-the-hypergeometric-equation|초기하 방정식의 두 특이점에서의 해]]의 (3)에 의해 $(0, 1)$에서
$$
\begin{aligned}
y_1(x) &= {}_2F_1\Bigl(\nu, -\nu; \frac{1}{2}; x\Bigr), \\
y_2(x) &= x^{1/2} \\
&\quad \cdot {}_2F_1\Bigl(\nu + \frac{1}{2}, \frac{1}{2} - \nu; \frac{3}{2}; x\Bigr)
\end{aligned}
$$
은 해이다. 1에 의해 $v_j(\varphi) = y_j\bigl((\sin\varphi)^2\bigr) = A_j\cos(2\nu\varphi) + B_j\sin(2\nu\varphi)$인 실수 $A_j$, $B_j$가 있다.

$\varphi \to 0^+$이면 $v_1 \to 1$이므로 $A_1 = 1$이다. 또 $v_1'(\varphi) = \sin(2\varphi)\,y_1'\bigl((\sin\varphi)^2\bigr)$이고 $y_1'$은 $0$의 둘레에서 정칙인 함수의 값이라 $0$의 근처에서 유계이므로 $v_1' \to 0$이다. $v_1'$의 극한은 $2\nu B_1$이므로 $B_1 = 0$이다. 곧 첫째 식이 성립한다.

$v_2(\varphi) = \sin\varphi\;{}_2F_1\bigl(\nu + \frac{1}{2}, \frac{1}{2} - \nu; \frac{3}{2}; (\sin\varphi)^2\bigr)$은 $0$으로 수렴하므로 $A_2 = 0$이고, $\frac{\sin\varphi}{\varphi} \to 1$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (4)) $\frac{v_2(\varphi)}{\varphi} \to 1$이다. $\frac{B_2\sin(2\nu\varphi)}{\varphi} \to 2\nu B_2$이므로 $B_2 = \frac{1}{2\nu}$이다. 곧 둘째 식이 성립한다.

**3.** $\delta = \frac{1}{2}$은 정수가 아니므로 [[hypergeometric-connection-formula|초기하함수의 접속 공식]]의 (3)을 쓸 수 있다. $x = (\sin\varphi)^2$이면 $1 - x = (\cos\varphi)^2$이고
$$
\begin{aligned}
&{}_2F_1\Bigl(\nu, -\nu; \frac{1}{2}; x\Bigr) \\
&\ = A\;{}_2F_1\Bigl(\nu, -\nu; \frac{1}{2}; (\cos\varphi)^2\Bigr) \\
&\quad + B\cos\varphi \\
&\qquad \cdot {}_2F_1\Bigl(\frac{1}{2} - \nu, \frac{1}{2} + \nu; \\
&\qquad\qquad \frac{3}{2}; (\cos\varphi)^2\Bigr)
\end{aligned}
$$
이다. $\Gamma\bigl(\frac{1}{2}\bigr)^2 = \pi$이고 [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (4)에 의해
$$
\begin{aligned}
A &= \pi\,\mathsf{G}\Bigl(\frac{1}{2} - \nu\Bigr)\,\mathsf{G}\Bigl(\frac{1}{2} + \nu\Bigr) \\
&= \cos(\pi\nu)
\end{aligned}
$$
이다. 또 $\Gamma\bigl(-\frac{1}{2}\bigr) = -2\,\Gamma\bigl(\frac{1}{2}\bigr)$이고, [[rising-factorial|올림 계승]]의 (2)에 의해 $\mathsf{G}(-\nu) = -\nu\,\mathsf{G}(1 - \nu)$이므로 사인의 곱과 반사 공식의 (2)를 써서
$$
\begin{aligned}
B &= -2\pi\,\mathsf{G}(\nu)\,\mathsf{G}(-\nu) \\
&= 2\pi\nu\,\mathsf{G}(\nu)\,\mathsf{G}(1 - \nu) \\
&= 2\nu\sin(\pi\nu)
\end{aligned}
$$
이다.

$\psi = \frac{\pi}{2} - \varphi$로 두면 $0 < \psi < \frac{\pi}{2}$이고 $\sin\psi = \cos\varphi$이다. 2를 왼쪽에는 $\varphi$로, 오른쪽에는 $\psi$로 쓰면
$$
\begin{aligned}
\cos(2\nu\varphi) &= \cos(\pi\nu)\cos(2\nu\psi) \\
&\quad + \sin(\pi\nu)\sin(2\nu\psi)
\end{aligned}
$$
이다. $2\nu\varphi = \pi\nu - 2\nu\psi$이므로 이것은 코사인의 덧셈정리의 빼기 꼴이다.
:::
