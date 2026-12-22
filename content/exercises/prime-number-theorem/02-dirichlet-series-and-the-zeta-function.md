---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[실수부가 클 때의 제타 함수]
1. $2 \le \operatorname{Re} s$인 모든 복소수 $s$에서
   $$
   |\zeta(s) - 1| \le 2^{2 - \operatorname{Re} s}
   $$
   임을 보여라.
2. $\operatorname{Re} s = 10$이면 $|\zeta(s) - 1| \le \dfrac{1}{256}$이고, $2 < \operatorname{Re} s$이면 $\operatorname{Re} \zeta(s) > 0$임을 보여라.
:::

:::solution
**1.** $u = \operatorname{Re} s$로 두자. $1^{-s} = 1$이므로 [[complex-series|복소 급수]]의 (4)에 의해 $\zeta(s) - 1 = \sum_{n=2}^{\infty} n^{-s}$이고, [[riemann-zeta-function|리만 제타 함수]]의 (1)과 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (2), 그리고 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (2)에 의해
$$
|\zeta(s) - 1| \le \sum_{n=2}^{\infty} |n^{-s}| = \sum_{n=2}^{\infty} n^{-u}
$$
이다. $n \ge 2$이고 $-(u - 2) \le 0$이므로 [[real-power|양수의 실수 거듭제곱]]의 (6)의 (ii)에 의해 $n^{-(u-2)} \le 2^{-(u-2)}$이고
$$
n^{-u} = n^{-2}\,n^{-(u-2)} \le 2^{2-u}\,n^{-2}
$$
이다. $n \ge 2$에서 더하면
$$
\begin{aligned}
|\zeta(s) - 1| &\le 2^{2-u} \sum_{n=2}^{\infty} n^{-2} \\
&= 2^{2-u}\,(\zeta(2) - 1)
\end{aligned}
$$
이다([[sum-of-a-series|급수의 합의 기호]]의 (3)과 (4)의 (i)). 리만 제타 함수의 (3)에서 $u = 2$로 두면 $\zeta(2) \le 2$이므로 $\zeta(2) - 1 \le 1$이고, 보이려는 부등식을 얻는다.

**2.** $\operatorname{Re} s = 10$이면 1에 의해 $|\zeta(s) - 1| \le 2^{-8} = \frac{1}{256}$이다. $2 < \operatorname{Re} s$이면 $2 - \operatorname{Re} s < 0$이므로 $|\zeta(s) - 1| \le 2^{2 - \operatorname{Re} s} < 1$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (6)에 의해
$$
\begin{aligned}
1 - \operatorname{Re} \zeta(s) &= \operatorname{Re}(1 - \zeta(s)) \\
&\le |1 - \zeta(s)| < 1
\end{aligned}
$$
이므로 $\operatorname{Re} \zeta(s) > 0$이다.
:::

:::exercise[부호가 번갈아 바뀌는 디리클레 급수]
1. $1 < \operatorname{Re} s$인 모든 복소수 $s$에서
   $$
   \begin{aligned}
   &\sum_{n=1}^{\infty} (-1)^{n+1} n^{-s} \\
   &\quad = \bigl(1 - 2^{1-s}\bigr)\,\zeta(s)
   \end{aligned}
   $$
   임을, 왼쪽의 계수를 $\mathbf{1}$과 어떤 산술함수의 디리클레 곱으로 써서 보여라.
2. $1 < \operatorname{Re} s$이면 $1 - 2^{1-s} \ne 0$임을 보이고, $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^2}$을 $\zeta(2)$로 나타내라.
:::

:::solution
**1.** 산술함수 $g$를 $g(1) = 1$, $g(2) = -2$, $n \ge 3$이면 $g(n) = 0$으로 정하자. [[dirichlet-convolution|디리클레 곱]]의 (2)와 (1)의 (iii)에 의해 $(\mathbf{1} \ast g)(n) = \sum_{d \mid n} g(d)$이다. $n$이 홀수이면 $2$는 $n$의 약수가 아니므로 이 값은 $g(1) = 1$이고, $n$이 짝수이면 $g(1) + g(2) = -1$이다. 어느 경우나 $(\mathbf{1} \ast g)(n) = (-1)^{n+1}$이다.

[[dirichlet-series|디리클레 급수]]의 (5)를 $K = 2$에 쓰면 $g$의 디리클레 급수는 모든 $s$에서 절대수렴하고 합은
$$
1 - 2 \cdot 2^{-s} = 1 - 2^{1-s}
$$
이며, 모든 실수 $c$에서 $\sum |g(n)|\,n^{-c}$이 수렴한다. $1 < \operatorname{Re} s$이고 $c = \operatorname{Re} s$이면 [[p-series|p-급수]]의 (1)에 의해 $\sum n^{-c}$도 수렴한다. 따라서 [[product-of-dirichlet-series|디리클레 급수의 곱]]의 (2)를 $f = \mathbf{1}$과 $g$에 써서 $\zeta(s)\,(1 - 2^{1-s}) = \sum_{n=1}^{\infty} (-1)^{n+1} n^{-s}$을 얻는다.

**2.** $1 < \operatorname{Re} s$이면 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (2)에 의해 $|2^{1-s}| = 2^{1 - \operatorname{Re} s} < 1$이므로 $2^{1-s} \ne 1$이다. $s = 2$를 1에 넣으면 $1 - 2^{-1} = \frac{1}{2}$이므로
$$
\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^2} = \frac{\zeta(2)}{2}
$$
이다.
:::

:::exercise[약수의 합과 오일러 피 함수의 디리클레 급수]
$s$를 $2 < \operatorname{Re} s$인 복소수라 하자.
1. $\displaystyle\sum_{n=1}^{\infty} \sigma_1(n)\,n^{-s} = \zeta(s)\,\zeta(s - 1)$임을 보여라.
2. $\displaystyle\sum_{n=1}^{\infty} \varphi(n)\,n^{-s} = \frac{\zeta(s - 1)}{\zeta(s)}$임을 보여라. 여기서 $\varphi$는 오일러 피 함수이다.
3. $s = 2$에서 $\sigma_1$의 디리클레 급수는 수렴하지 않음을 보여라.
:::

:::solution
$c = \operatorname{Re} s$로 두자. $2 < c$이다. 자연수 $n$에서 $n \cdot n^{-c} = n^{-(c-1)}$이고 $1 < c - 1$이므로 [[p-series|p-급수]]의 (1)에 의해 $\sum |\operatorname{id}(n)|\,n^{-c}$은 수렴한다. 또 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)의 (i)에 의해 $n \cdot n^{-s} = n^{-(s-1)}$이고 $1 < \operatorname{Re}(s - 1)$이므로, 산술함수 $\operatorname{id}$의 디리클레 급수의 $s$에서의 합은
$$
\sum_{n=1}^{\infty} n \cdot n^{-s} = \zeta(s - 1)
$$
이다.

**1.** [[divisor-functions|약수의 개수와 합]]의 정의에 의해 $\sigma_1 = \operatorname{id} \ast \mathbf{1}$이다. $1 < c$이므로 $\sum \mathbf{1}(n)\,n^{-c}$도 수렴한다. [[product-of-dirichlet-series|디리클레 급수의 곱]]의 (2)를 $f = \operatorname{id}$, $g = \mathbf{1}$에 쓰면 $\zeta(s - 1)\,\zeta(s) = \sum_{n=1}^{\infty} \sigma_1(n)\,n^{-s}$이다.

**2.** [[sum-of-euler-phi-over-divisors|약수 위의 오일러 피 함수의 합]]의 (3)에 의해 $\varphi = \mu \ast \operatorname{id}$이다. [[zeta-times-mobius-series|제타 함수의 역수]]의 (1)에 의해 $\sum |\mu(n)|\,n^{-c}$이 수렴하고, 그 (2)에 의해 $\zeta(s) \ne 0$이며 $\mu$의 디리클레 급수의 합은 $1/\zeta(s)$이다. 디리클레 급수의 곱의 (2)를 $f = \mu$, $g = \operatorname{id}$에 쓰면
$$
\sum_{n=1}^{\infty} \varphi(n)\,n^{-s} = \frac{1}{\zeta(s)} \cdot \zeta(s - 1)
$$
이다.

**3.** 약수의 개수와 합의 (1)에 의해 $\sigma_1(n)$은 $n$의 양의 약수의 합이고 $n$은 그 가운데 하나이므로 $\sigma_1(n) \ge n$이다. 따라서 모든 자연수 $n$에서 $\sigma_1(n)\,n^{-2} \ge n^{-1}$이다. $\sum n^{-1}$은 p-급수의 (1)에 의해 수렴하지 않으므로, 비교 판정법([[sum-of-a-series|급수의 합의 기호]]의 (4)의 (iii))에 의해 $\sum \sigma_1(n)\,n^{-2}$도 수렴하지 않는다. [[dirichlet-series|디리클레 급수]]의 (6)의 (i)에 의해 복소수 $s = 2$에서의 급수도 그렇다.
:::

:::exercise[소수에 걸친 1 + (소수의 −s제곱)의 곱]
$s$를 $1 < \operatorname{Re} s$인 복소수라 하자. $P_N(s)$는 [[riemann-zeta-euler-product|제타 함수의 오일러 곱]]의 것이다. 복소수열 $(Q_N(s))$를 $Q_1(s) = 1$로, $N + 1$이 소수이면 $Q_{N+1}(s) = Q_N(s)\,\bigl(1 + (N + 1)^{-s}\bigr)$로, 소수가 아니면 $Q_{N+1}(s) = Q_N(s)$로 정한다. 곧 $Q_N(s)$는 $N$ 이하인 소수 $p$에 걸친 $1 + p^{-s}$의 곱이다.
1. 모든 자연수 $N$에서 $P_N(s)\,Q_N(s) = P_N(2s)$임을 보여라.
2. $(Q_N(s))$가 $\dfrac{\zeta(s)}{\zeta(2s)}$로 수렴함을 보여라.
3. $Q_5(2)$를 분수로 구하고, 2의 극한이 $s = 2$에서 $2$ 이하임을 보여라.
:::

:::solution
**1.** $N$에 대한 귀납법을 쓴다. $N = 1$이면 양쪽이 $1$이다. $N$에서 성립한다고 하자. $N + 1$이 소수가 아니면 세 수가 모두 $N$에서의 값과 같으므로 성립한다. $N + 1 = p$가 소수이면 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)의 (iv)에 의해 $(p^{-s})^2 = p^{-2s}$이고
$$
\begin{aligned}
&P_{N+1}(s)\,Q_{N+1}(s) \\
&\quad = P_N(s)\,Q_N(s) \\
&\qquad \cdot (1 - p^{-s})(1 + p^{-s}) \\
&\quad = P_N(2s)\,(1 - p^{-2s}) \\
&\quad = P_{N+1}(2s)
\end{aligned}
$$
이다.

**2.** 제타 함수의 오일러 곱의 (3)의 (i)에 의해 $P_N(s) \ne 0$이므로 1에서
$$
Q_N(s) = \frac{1}{P_N(s)} \cdot P_N(2s)
$$
이다. $1 < \operatorname{Re} s$이고 $1 < 2 \operatorname{Re} s = \operatorname{Re}(2s)$이므로, 제타 함수의 오일러 곱의 (3)의 (ii)에 의해 $(1/P_N(s))$는 $\zeta(s)$로, $(P_N(2s))$는 $1/\zeta(2s)$로 수렴한다. [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (2)에 의해 $(Q_N(s))$는 $\zeta(s)/\zeta(2s)$로 수렴한다.

**3.** $5$ 이하인 소수는 $2$, $3$, $5$이므로
$$
\begin{aligned}
Q_5(2) &= \Bigl(1 + \frac{1}{4}\Bigr)\Bigl(1 + \frac{1}{9}\Bigr)\Bigl(1 + \frac{1}{25}\Bigr) \\
&= \frac{5}{4} \cdot \frac{10}{9} \cdot \frac{26}{25} = \frac{13}{9}
\end{aligned}
$$
이다. 극한은 $\zeta(2)/\zeta(4)$이고, [[riemann-zeta-function|리만 제타 함수]]의 (3)에 의해 $\zeta(2) \le 2$, $1 \le \zeta(4)$이므로 $\zeta(2)/\zeta(4) \le 2$이다.
:::

:::exercise[디리클레 급수의 계수는 하나로 정해지는가]
$f$를 산술함수, $c$를 실수라 하고 $\sum |f(n)|\,n^{-c}$이 수렴한다고 하자.
1. $c \le u$인 모든 실수 $u$에서 $\displaystyle\sum_{n=1}^{\infty} f(n)\,n^{-u} = 0$이면, 모든 자연수 $n$에서 $f(n) = 0$임을 보여라.
2. 산술함수 $f$, $g$와 실수 $c$에서 $\sum |f(n)|\,n^{-c}$과 $\sum |g(n)|\,n^{-c}$이 수렴하고, $c \le u$인 모든 실수 $u$에서 $f$와 $g$의 디리클레 급수의 합이 같으면 $f = g$임을 보여라.
3. $0$이 아닌 값을 갖는 산술함수 $f$ 가운데, 서로 다른 무한히 많은 복소수 $s$에서 디리클레 급수의 합이 $0$인 것을 하나 들어라.
:::

:::solution
**1.** $f(n) \ne 0$인 자연수 $n$이 있다고 하고, 그런 $n$ 가운데 가장 작은 것을 $k$라 하자([[well-ordering-principle|정렬 원리]]의 (2)). $A = \sum_{n=1}^{\infty} |f(n)|\,n^{-c}$으로 둔다. $u \ge c$이면 $n < k$인 항은 $0$이므로 가정에서
$$
f(k)\,k^{-u} = -\sum_{n=k+1}^{\infty} f(n)\,n^{-u}
$$
이다. 양변에 $k^u$을 곱하고 절댓값을 쓰면([[sum-of-a-series|급수의 합의 기호]]의 (3)과 (5))
$$
|f(k)| \le \sum_{n=k+1}^{\infty} |f(n)|\,\Bigl(\frac{k}{n}\Bigr)^{u}
$$
이다. $n \ge k + 1$이면 $k/n \le k/(k+1)$이고 $u - c \ge 0$이므로 [[real-power|양수의 실수 거듭제곱]]의 (6)의 (ii)에 의해
$$
\begin{aligned}
\Bigl(\frac{k}{n}\Bigr)^{u} &= \Bigl(\frac{k}{n}\Bigr)^{c}\Bigl(\frac{k}{n}\Bigr)^{u-c} \\
&\le k^c\,n^{-c}\,\Bigl(\frac{k}{k+1}\Bigr)^{u-c}
\end{aligned}
$$
이다. 따라서
$$
|f(k)| \le k^c A\,\Bigl(\frac{k}{k+1}\Bigr)^{u-c}
$$
이다. 자연수 $m$마다 $u = c + m$으로 두면 $|f(k)| \le k^c A\,\bigl(\frac{k}{k+1}\bigr)^m$이고, $0 < \frac{k}{k+1} < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 오른쪽은 $m$이 커질 때 $0$으로 수렴한다. [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $|f(k)| \le 0$, 곧 $f(k) = 0$이 되어 $k$를 잡은 것과 모순이다.

**2.** $h = f - g$로 두자. $|h(n)|\,n^{-c} \le |f(n)|\,n^{-c} + |g(n)|\,n^{-c}$이므로 급수의 합의 기호의 (3)과 (4)의 (iii)에 의해 $\sum |h(n)|\,n^{-c}$이 수렴한다. 또 (3)에 의해 $c \le u$인 모든 $u$에서 $\sum_{n=1}^{\infty} h(n)\,n^{-u} = 0$이다. 1에 의해 $h = 0$, 곧 $f = g$이다.

**3.** $f(1) = 1$, $f(2) = -2$, $n \ge 3$이면 $f(n) = 0$이라 하자. [[dirichlet-series|디리클레 급수]]의 (5)에 의해 모든 복소수 $s$에서 합은 $1 - 2 \cdot 2^{-s} = 1 - 2^{1-s}$이다. 정수 $k$마다 $s_k = 1 + \dfrac{2\pi i k}{\ln 2}$로 두면
$$
2^{1 - s_k} = \exp(-2\pi i k) = 1
$$
이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)). 따라서 서로 다른 무한히 많은 점 $s_k$에서 합이 $0$이지만 $f(1) \ne 0$이다. $s_k$의 실수부는 모두 $1$이고, 이 가운데 실수는 $s_0 = 1$뿐이다. 1의 가정은 $c$ 이상인 모든 실수에서 합이 $0$이라는 것이므로 이 예에서는 성립하지 않는다.
:::

:::exercise[제타 함수의 이계 도함수와 폰 망골트 함수]
산술함수 $h$를 $h(n) = \Lambda(n) \ln n + (\Lambda \ast \Lambda)(n)$으로 정한다. 아래에서 $s$는 $1 < \operatorname{Re} s$인 복소수이고, $(\ln n)^2$이 값인 산술함수를 $\ell$로 쓴다.
1. $\displaystyle\zeta''(s) = \sum_{n=1}^{\infty} (\ln n)^2\,n^{-s}$이고 이 급수가 절대수렴함을 보여라.
2. $-\zeta'/\zeta$를 두 가지로 미분하여
   $$
   \frac{\zeta''(s)}{\zeta(s)} = \sum_{n=1}^{\infty} h(n)\,n^{-s}
   $$
   임을 보여라.
3. 앞 문제의 2를 써서 $\mu \ast \ell = h$임을 보이고, $n = 6$에서 양쪽을 계산해 확인하라.
:::

:::solution
**1.** [[riemann-zeta-function|리만 제타 함수]]의 (1)에 의해 $1 < \operatorname{Re} s$에서 $\zeta'(s) = -\sum_{n=1}^{\infty} (\ln n)\,n^{-s}$이다. $|-\ln n| \le \ln n$이므로 [[dirichlet-series|디리클레 급수]]의 (4)에 의해 $1 < c$인 모든 $c$에서 $\sum (\ln n)\,n^{-c}$이 수렴한다. 따라서 그 (3)의 (ii)를 $c_0 = 1$과 산술함수 $-\ln$에 쓸 수 있고
$$
\begin{aligned}
\zeta''(s) &= -\sum_{n=1}^{\infty} (-\ln n)(\ln n)\,n^{-s} \\
&= \sum_{n=1}^{\infty} (\ln n)^2\,n^{-s}
\end{aligned}
$$
이며 이 급수는 절대수렴한다.

**2.** $F(s) = -\zeta'(s)/\zeta(s)$로 두자. [[logarithmic-derivative-of-zeta|제타 함수의 로그 도함수]]의 (1), (2)에 의해 $1 < c$인 모든 $c$에서 $\sum \Lambda(n)\,n^{-c}$이 수렴하고 $F(s) = \sum_{n=1}^{\infty} \Lambda(n)\,n^{-s}$이다. 디리클레 급수의 (3)의 (ii)에 의해
$$
F'(s) = -\sum_{n=1}^{\infty} \Lambda(n)(\ln n)\,n^{-s}
$$
이고 이 급수는 절대수렴한다. 한편 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)에 의해
$$
\begin{aligned}
F'(s) &= -\frac{\zeta''(s)\,\zeta(s) - \zeta'(s)^2}{\zeta(s)^2} \\
&= -\frac{\zeta''(s)}{\zeta(s)} + F(s)^2
\end{aligned}
$$
이다. 따라서 $\zeta''(s)/\zeta(s) = F(s)^2 - F'(s)$이다. [[product-of-dirichlet-series|디리클레 급수의 곱]]의 (2)를 $f = g = \Lambda$, $c = \operatorname{Re} s$에 쓰면 $F(s)^2 = \sum_{n=1}^{\infty} (\Lambda \ast \Lambda)(n)\,n^{-s}$이다. 두 급수를 더하면([[complex-series|복소 급수]]의 (5)) 보이려는 등식을 얻는다.

**3.** [[zeta-times-mobius-series|제타 함수의 역수]]의 (1), (2)에 의해 $\mu$의 디리클레 급수는 $1 < c$인 $c$에서 절대수렴하고 합은 $1/\zeta(s)$이다. 1과 디리클레 급수의 곱의 (2)에 의해
$$
\frac{\zeta''(s)}{\zeta(s)} = \sum_{n=1}^{\infty} (\mu \ast \ell)(n)\,n^{-s}
$$
이다. 디리클레 급수의 곱의 (1)에 의해 $\sum |(\mu \ast \ell)(n)|\,n^{-2}$이 수렴하고, 같은 (1)과 2의 절대수렴에 의해 $\sum |h(n)|\,n^{-2}$도 수렴한다. $2 \le u$인 모든 실수 $u$에서 두 디리클레 급수의 합이 모두 $\zeta''(u)/\zeta(u)$이므로, 앞 문제의 2를 $c = 2$에 써서 $\mu \ast \ell = h$이다.

$n = 6$에서 확인하자. $6$은 소수의 거듭제곱이 아니므로 $\Lambda(6) = 0$이고, $\Lambda(1) = 0$이므로
$$
\begin{aligned}
h(6) &= \Lambda(2)\Lambda(3) + \Lambda(3)\Lambda(2) \\
&= 2 \ln 2 \ln 3
\end{aligned}
$$
이다. 왼쪽은 $\mu(1) = \mu(6) = 1$, $\mu(2) = \mu(3) = -1$과 $\ln 1 = 0$에서
$$
\begin{aligned}
&(\mu \ast \ell)(6) \\
&\quad = (\ln 6)^2 - (\ln 3)^2 - (\ln 2)^2 \\
&\quad = (\ln 2 + \ln 3)^2 \\
&\qquad - (\ln 3)^2 - (\ln 2)^2 \\
&\quad = 2 \ln 2 \ln 3
\end{aligned}
$$
이다.
:::
