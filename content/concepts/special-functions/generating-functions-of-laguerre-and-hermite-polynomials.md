---
title: 라게르 다항식과 에르미트 다항식의 생성함수
title_en: Generating Functions of the Laguerre and Hermite Polynomials
aliases: ["generating function of Hermite polynomials", "generating function of Laguerre polynomials"]
kind: theorem
field: special-functions
msc: ["33C45"]
level: undergrad
summary: "에르미트 다항식의 값을 n! 로 나누어 t 의 거듭제곱에 곱한 급수가 모든 복소수 t 에서 exp(2zt − t²) 이 되고, 라게르 다항식의 급수가 절댓값이 1 보다 작은 실수 t 에서 지수함수와 거듭제곱의 곱이 된다는 것을 증명한다. 변수의 유계인 범위에서 한꺼번에 쓸 수 있는 어림도 함께 얻는다."
requires: [complex-number, modulus-of-complex-number, power-of-a-complex-number, complex-finite-sum, complex-series, absolute-convergence-of-complex-series, cauchy-product-of-complex-series, complex-exponential-function, addition-law-of-complex-exponential, exponential-function, exponential-power-series, real-power, factorial-from-zero, series-indexed-from-zero, rising-factorial, binomial-series, finite-double-sum-of-reals, uniqueness-of-power-series-coefficients, laguerre-polynomials, hermite-polynomials]
proof: full
sources:
  - ref: koornwinder-orthogonal-polynomials
    loc: "4.3절 Laguerre polynomials, 식 (4.6), p.9; 4.4절 Hermite polynomials, 식 (4.8), p.10"
    checked: original
    note: "출처의 이 두 식이 생성함수를 계산할 때 쓰는 계수이다. 이 항목은 계수의 식에서 시작해 생성함수를 계산한다. 에르미트 쪽은 두 지수급수의 코시 곱으로, 라게르 쪽은 이항급수와 합의 순서를 바꾸는 것으로 얻는다."
  - ref: petronilho-orthogonal-polynomials
    loc: "8장 5.4절 Explicit formula for Hermite polynomials, 식 (8.70), p.110"
    checked: original
    note: "확인 질문 '생성함수에서 읽는 0 에서의 값'의 값은 (8.70)을 이 항목의 정규화로 적은 것이다. 출처는 그것을 점화식에서 얻는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 항등식을 기호 계산으로 확인하고 라게르 생성함수의 증명을 직접 증명으로 바꾸었다. 지휘자가 진술·증명과 예시의 값을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
라게르 다항식 $\operatorname{Lag}^{(\alpha)}_n$은 [[laguerre-polynomials|라게르 다항식]], 에르미트 다항식 $\operatorname{Hr}_n$은 [[hermite-polynomials|에르미트 다항식]]의 것이다. 복소 급수와 그 합은 [[complex-series|복소 급수]], 절대수렴은 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]], 복소 지수함수 $\exp$는 [[complex-exponential-function|복소 지수함수]], 실수의 급수는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]], 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이다. $n$은 $0$ 이상인 정수이고 $\alpha$는 $-1$보다 큰 실수이다.

복소수 $z$에서의 에르미트 다항식의 값을 같은 식
$$
\begin{aligned}
&\operatorname{Hr}_n(z) \\
&\quad = \sum_{0 \le 2k \le n} \frac{(-1)^k\,n!}{k!\,(n - 2k)!}\,(2z)^{n-2k}
\end{aligned}
$$
으로 정한다. $z$가 실수이면 이것은 실수에서의 값과 같다.

1. (**에르미트 다항식의 생성함수**) 모든 복소수 $z$, $t$에서 다음 급수는 절대수렴하고
   $$
   \sum_{n=0}^{\infty} \operatorname{Hr}_n(z)\,\frac{t^n}{n!} = \exp(2zt - t^2)
   $$
   이다.
2. (에르미트 쪽의 어림) $R$과 $r$이 $0$ 이상인 실수이면 다음을 만족하는 $0$ 이상인 실수의 열 $(M_n)_{n \ge 0}$이 있다. $|z| \le R$이고 $|t| \le r$인 모든 복소수 $z$, $t$와 모든 $n$에서
   $$
   \Bigl|\operatorname{Hr}_n(z)\,\frac{t^n}{n!}\Bigr| \le M_n
   $$
   이고
   $$
   \sum_{n=0}^{\infty} M_n = \exp(2Rr + r^2)
   $$
   이다.
3. (**라게르 다항식의 생성함수**) $x$가 실수이고 $t$가 $|t| < 1$인 실수이면 다음 급수는 절대수렴하고
   $$
   \begin{aligned}
   &\sum_{n=0}^{\infty} \operatorname{Lag}^{(\alpha)}_n(x)\,t^n \\
   &\quad = (1 - t)^{-\alpha-1} \exp\Bigl(-\frac{xt}{1 - t}\Bigr)
   \end{aligned}
   $$
   이다.
4. (라게르 쪽의 어림) $R \ge 0$이고 $|x| \le R$이면 모든 $n$에서
   $$
   |\operatorname{Lag}^{(\alpha)}_n(x)| \le \operatorname{Lag}^{(\alpha)}_n(-R)
   $$
   이다. $0 \le r < 1$이면
   $$
   \begin{aligned}
   &\sum_{n=0}^{\infty} \operatorname{Lag}^{(\alpha)}_n(-R)\,r^n \\
   &\quad = (1 - r)^{-\alpha-1} \exp\Bigl(\frac{Rr}{1 - r}\Bigr)
   \end{aligned}
   $$
   이다.
5. (고른 꼬리) $N$을 $0$ 이상인 정수라 하자. (2)의 $R$, $r$, $M_n$과 그 $z$, $t$에 대하여
   $$
   \begin{aligned}
   &\Bigl|\exp(2zt - t^2) - \sum_{n=0}^{N} \operatorname{Hr}_n(z)\,\frac{t^n}{n!}\Bigr| \\
   &\quad \le \sum_{n=N+1}^{\infty} M_n
   \end{aligned}
   $$
   이다. $|x| \le R$이고 $|t| \le r < 1$인 실수 $x$, $t$에 대하여
   $$
   \begin{aligned}
   &\Bigl|(1 - t)^{-\alpha-1} \exp\Bigl(-\frac{xt}{1 - t}\Bigr) \\
   &\qquad - \sum_{n=0}^{N} \operatorname{Lag}^{(\alpha)}_n(x)\,t^n\Bigr| \\
   &\quad \le \sum_{n=N+1}^{\infty} \operatorname{Lag}^{(\alpha)}_n(-R)\,r^n
   \end{aligned}
   $$
   이다. 두 오른쪽은 $z$, $x$, $t$와 상관없고, $N$이 커질 때 $0$으로 수렴한다.
:::

:::english
The Laguerre polynomials $\operatorname{Lag}^{(\alpha)}_n$ are those of the entry on Laguerre polynomials, and the Hermite polynomials $\operatorname{Hr}_n$ those of the entry on Hermite polynomials. Complex series and their sums are those of the entry on complex series, absolute convergence that of the entry on absolute convergence of complex series, the complex exponential function $\exp$ that of the entry with that name, real series those of the entry on series indexed from zero, and real powers of positive numbers those of the entry on real powers. Here $n$ is an integer at least $0$ and $\alpha$ is a real number greater than $-1$.

We define the value of a Hermite polynomial at a complex number $z$ by the same formula
$$
\begin{aligned}
&\operatorname{Hr}_n(z) \\
&\quad = \sum_{0 \le 2k \le n} \frac{(-1)^k\,n!}{k!\,(n - 2k)!}\,(2z)^{n-2k} .
\end{aligned}
$$
If $z$ is real, this is the same as the value at the real number.

1. (Generating function of the Hermite polynomials) For all complex numbers $z$, $t$ the following series converges absolutely, and
   $$
   \sum_{n=0}^{\infty} \operatorname{Hr}_n(z)\,\frac{t^n}{n!} = \exp(2zt - t^2) .
   $$
2. (Bound for the Hermite side) If $R$ and $r$ are real numbers at least $0$, there is a sequence $(M_n)_{n \ge 0}$ of real numbers at least $0$ with the following property. For all complex numbers $z$, $t$ with $|z| \le R$ and $|t| \le r$ and for every $n$,
   $$
   \Bigl|\operatorname{Hr}_n(z)\,\frac{t^n}{n!}\Bigr| \le M_n ,
   $$
   and
   $$
   \sum_{n=0}^{\infty} M_n = \exp(2Rr + r^2) .
   $$
3. (Generating function of the Laguerre polynomials) If $x$ is real and $t$ is a real number with $|t| < 1$, the following series converges absolutely, and
   $$
   \begin{aligned}
   &\sum_{n=0}^{\infty} \operatorname{Lag}^{(\alpha)}_n(x)\,t^n \\
   &\quad = (1 - t)^{-\alpha-1} \exp\Bigl(-\frac{xt}{1 - t}\Bigr) .
   \end{aligned}
   $$
4. (Bound for the Laguerre side) If $R \ge 0$ and $|x| \le R$, then for every $n$
   $$
   |\operatorname{Lag}^{(\alpha)}_n(x)| \le \operatorname{Lag}^{(\alpha)}_n(-R) .
   $$
   If $0 \le r < 1$, then
   $$
   \begin{aligned}
   &\sum_{n=0}^{\infty} \operatorname{Lag}^{(\alpha)}_n(-R)\,r^n \\
   &\quad = (1 - r)^{-\alpha-1} \exp\Bigl(\frac{Rr}{1 - r}\Bigr) .
   \end{aligned}
   $$
5. (Uniform tails) Let $N$ be an integer at least $0$. For $R$, $r$, $M_n$ and $z$, $t$ as in (2),
   $$
   \begin{aligned}
   &\Bigl|\exp(2zt - t^2) - \sum_{n=0}^{N} \operatorname{Hr}_n(z)\,\frac{t^n}{n!}\Bigr| \\
   &\quad \le \sum_{n=N+1}^{\infty} M_n .
   \end{aligned}
   $$
   For real numbers $x$, $t$ with $|x| \le R$ and $|t| \le r < 1$,
   $$
   \begin{aligned}
   &\Bigl|(1 - t)^{-\alpha-1} \exp\Bigl(-\frac{xt}{1 - t}\Bigr) \\
   &\qquad - \sum_{n=0}^{N} \operatorname{Lag}^{(\alpha)}_n(x)\,t^n\Bigr| \\
   &\quad \le \sum_{n=N+1}^{\infty} \operatorname{Lag}^{(\alpha)}_n(-R)\,r^n .
   \end{aligned}
   $$
   Both right-hand sides do not depend on $z$, $x$, $t$, and they converge to $0$ as $N$ grows.
:::

## 직관

다항식이 번호마다 하나씩 무한히 많이 있을 때, $n$번째 것에 $t^n$을 곱해 모두 더하면 한 함수가 됩니다. 이 함수를 생성함수라 부릅니다. 다항식 하나하나의 계수는 복잡해도 모두 더한 함수는 간단할 수 있고, 그러면 무한히 많은 등식을 함수 하나로 다룰 수 있습니다.

에르미트 다항식의 계수에는 $\frac{1}{k!}$과 $\frac{1}{(n - 2k)!}$이 나란히 있습니다. 앞의 것은 $\exp(-t^2)$의 급수에서, 뒤의 것은 $\exp(2zt)$의 급수에서 나옵니다. $t$의 지수를 맞추면 $2k + (n - 2k) = n$이므로, 두 지수급수를 곱해 $t^n$의 계수를 모은 것이 바로 $\operatorname{Hr}_n(z)/n!$입니다.

라게르 다항식에서는 $x^k$을 하나 고정하고 $n$에 대하여 먼저 더합니다. 올림 계승을 계승으로 나눈 계수의 급수는 이항급수이고 합은 $(1 - t)$의 거듭제곱입니다. $k$가 하나 커질 때마다 $\frac{-xt}{1 - t}$가 하나씩 더 곱해지므로 $k$에 대한 합은 지수급수입니다.

(2), (4), (5)는 이 등식을 적분이나 근사에 쓰기 위한 것입니다. 급수를 어디서 끊어야 오차가 작은지가 $x$마다 다르면 적분할 때 곤란합니다. 여기서는 변수의 범위만 정하면 끊을 자리를 한꺼번에 정할 수 있습니다.

## 증명

:::idea
에르미트 쪽은 $\exp(2zt)$와 $\exp(-t^2)$의 급수의 코시 곱이 그대로 왼쪽의 급수이다. 라게르 쪽은 $x^k t^n$이 든 항을 $n$을 고정해 먼저 더하면 왼쪽, $k$를 고정해 먼저 더하면 오른쪽이 되는 것을 본다. 어림은 모든 항을 절댓값으로 바꾸어도 같은 꼴의 급수가 된다는 데서 나온다.
:::

:::hint
$\exp(-t^2)$의 급수를 $t$의 거듭제곱의 급수로 보면 홀수 번째 항은 $0$이다.
:::

:::hint
라게르 쪽에서 $k$를 고정하고 $m = n - k$로 두면 $\sum_m (\alpha + k + 1)^{\overline{m}}\,t^m/m!$이 나온다. 올림 계승을 이항계수로 바꾸어 보라.
:::

:::hint
$\operatorname{Lag}^{(\alpha)}_n$의 $x^k$의 계수의 부호는 $(-1)^k$이다. $x$ 자리에 음수를 넣으면 모든 항이 $0$ 이상이 된다.
:::

:::proof
**1단계: (1).** $z$, $t$를 복소수라 하자. $0$ 이상인 정수 $j$에 대하여
$$
\begin{aligned}
x_j &= \frac{(2zt)^j}{j!}, \\
y_j &= \begin{cases} \dfrac{(-t^2)^k}{k!} & (j = 2k), \\[2ex] 0 & (j \text{는 홀수}) \end{cases}
\end{aligned}
$$
로 둔다. [[complex-exponential-function|복소 지수함수]]의 (1)에 의해 $(x_j)_{j \ge 0}$의 급수는 절대수렴하고 합은 $\exp(2zt)$이다. $(|y_j|)_{j \ge 0}$의 $2K$번째와 $2K + 1$번째까지의 부분합은 모두 $\sum_{k=0}^{K} |t|^{2k}/k!$이므로, $(y_j)_{j \ge 0}$의 급수는 절대수렴하고 $\sum_j |y_j| = \exp(|t|^2)$이며, 같은 까닭으로 $\sum_j y_j = \exp(-t^2)$이다.

코시 곱의 $n$번째 항은 홀수 번째 $y_j$가 $0$이므로
$$
\begin{aligned}
\sum_{j=0}^{n} y_j\,x_{n-j} &= \sum_{0 \le 2k \le n} \frac{(-t^2)^k}{k!} \cdot \frac{(2zt)^{n-2k}}{(n - 2k)!} \\
&= \operatorname{Hr}_n(z)\,\frac{t^n}{n!}
\end{aligned}
$$
이다. [[cauchy-product-of-complex-series|복소 급수의 코시 곱]]의 (4)에 의해 이 급수는 절대수렴하고 합은 $\exp(-t^2)\exp(2zt)$이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 이것은 $\exp(2zt - t^2)$이다.

**2단계: (2).** $R, r \ge 0$에 대하여
$$
M_n = \sum_{0 \le 2k \le n} \frac{r^{2k}}{k!} \cdot \frac{(2Rr)^{n-2k}}{(n - 2k)!}
$$
로 둔다. 이것은 $0$ 이상인 실수이다. $|z| \le R$이고 $|t| \le r$이면 1단계의 합에 삼각부등식을 써서 $|\operatorname{Hr}_n(z)\,t^n/n!| \le M_n$을 얻는다. $(M_n)_{n \ge 0}$은 1단계에서 $2zt$를 $2Rr$로, $-t^2$을 $r^2$으로 바꾼 두 급수의 코시 곱이므로 같은 논법으로 그 급수는 수렴하고 합은 $\exp(r^2)\exp(2Rr) = \exp(2Rr + r^2)$이다.

**3단계: 이항급수의 다른 꼴.** $a$가 실수이고 $|t| < 1$이면
$$
(1 - t)^{-a} = \sum_{m=0}^{\infty} \frac{a^{\overline{m}}}{m!}\,t^m \qquad (\ast)
$$
이다. [[rising-factorial|올림 계승]]의 (5)에 $-a$를 넣으면 $\binom{-a}{m} = (-1)^m a^{\overline{m}}/m!$이므로, 이것은 [[binomial-series|이항급수]]의 (4)에서 지수를 $-a$, 변수를 $-t$로 둔 것이다.

**4단계: (3).** $x$가 실수이고 $|t| < 1$이라 하자. $0$ 이상인 정수 $k$, $n$에 대하여 $k \le n$이면
$$
a_{k,n} = (-1)^k\,\frac{(\alpha + k + 1)^{\overline{n-k}}}{(n - k)!\,k!}\,x^k t^n
$$
으로, $k > n$이면 $a_{k,n} = 0$으로 둔다. $\alpha + k + 1 > 0$이므로 올림 계승은 양수이고, $k \le n$이면
$$
|a_{k,n}| = \frac{(\alpha + k + 1)^{\overline{n-k}}}{(n - k)!\,k!}\,|x|^k |t|^n
$$
이다.

$k$를 고정하고 $n = k + m$으로 쓰면 $(\ast)$에 의해
$$
\begin{aligned}
&\sum_{n=0}^{\infty} |a_{k,n}| \\
&\quad = \frac{|x|^k |t|^k}{k!} \sum_{m=0}^{\infty} \frac{(\alpha + k + 1)^{\overline{m}}}{m!}\,|t|^m \\
&\quad = (1 - |t|)^{-\alpha-1}\,\frac{1}{k!}\Bigl(\frac{|x|\,|t|}{1 - |t|}\Bigr)^k
\end{aligned}
$$
이다. 이것을 $k$에 대하여 더하면 [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해
$$
(1 - |t|)^{-\alpha-1} \exp\Bigl(\frac{|x|\,|t|}{1 - |t|}\Bigr)
$$
이다. 이 값을 $B$라 하고 $\rho_k = \sum_{n=0}^{\infty} |a_{k,n}|$로 두자. $\sum_k \rho_k = B$이다. 절댓값을 씌우지 않고 같은 계산을 하면 $s_k = \sum_{n=0}^{\infty} a_{k,n}$은
$$
s_k = (1 - t)^{-\alpha-1}\,\frac{1}{k!}\Bigl(\frac{-xt}{1 - t}\Bigr)^k
$$
이고, $\sum_{k=0}^{\infty} s_k$는 (3)의 오른쪽이다.

$n$을 고정하면 $\operatorname{Lag}^{(\alpha)}_n(x)\,t^n = \sum_{k=0}^{n} a_{k,n}$이다. 유한 합의 순서를 바꾸면([[finite-double-sum-of-reals|실수의 이중 합]]의 (1)) $0$ 이상인 모든 정수 $N$에서
$$
\begin{aligned}
&\sum_{n=0}^{N} |\operatorname{Lag}^{(\alpha)}_n(x)\,t^n| \\
&\quad \le \sum_{k=0}^{N} \sum_{n=0}^{N} |a_{k,n}| \le B
\end{aligned}
$$
이므로 (3)의 급수는 절대수렴한다.

이제 합을 구한다. 같은 방법으로
$$
\begin{aligned}
&\sum_{k=0}^{N} s_k - \sum_{n=0}^{N} \operatorname{Lag}^{(\alpha)}_n(x)\,t^n \\
&\quad = \sum_{k=0}^{N} \sum_{n=N+1}^{\infty} a_{k,n}
\end{aligned}
$$
이다. 양의 실수 $\varepsilon$에 대하여 $\sum_{k=K+1}^{\infty} \rho_k < \frac{\varepsilon}{2}$인 $K$를 잡는다. $0 \le k \le K$인 유한 개의 $k$에서 꼬리 $\sum_{n=N+1}^{\infty} |a_{k,n}|$은 $N$이 커질 때 $0$으로 수렴하므로, 충분히 큰 모든 $N$에서 그 $K + 1$개의 꼬리의 합이 $\frac{\varepsilon}{2}$보다 작다. $k > K$인 꼬리는 $\rho_k$ 이하이다. 따라서 그런 $N$에서 오른쪽의 절댓값은 $\varepsilon$보다 작다. 곧 두 부분합의 차는 $0$으로 수렴하고, (3)의 왼쪽은 $\sum_{k=0}^{\infty} s_k$와 같다.

**5단계: (4).** $|x| \le R$이면 계수의 절댓값을 써서
$$
\begin{aligned}
&|\operatorname{Lag}^{(\alpha)}_n(x)| \\
&\quad \le \sum_{k=0}^{n} \frac{(\alpha + k + 1)^{\overline{n-k}}}{(n - k)!\,k!}\,R^k \\
&\quad = \operatorname{Lag}^{(\alpha)}_n(-R)
\end{aligned}
$$
이다. 둘째 식은 (3)에 $x = -R$, $t = r$을 넣은 것이다.

**6단계: (5).** 에르미트 쪽의 왼쪽은 (1)에 의해 $n \ge N + 1$인 항의 합의 절댓값이다. 항마다 절댓값이 $M_n$ 이하이므로 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)에 의해 $\sum_{n=N+1}^{\infty} M_n$ 이하이다. 라게르 쪽도 (3)과 (4)에서 같은 방법으로 나온다. $|\operatorname{Lag}^{(\alpha)}_n(x)\,t^n| \le \operatorname{Lag}^{(\alpha)}_n(-R)\,r^n$이기 때문이다. 수렴하는 급수의 꼬리의 합은 $0$으로 수렴한다([[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (8)).
:::

## 예시와 반례

:::example[지수함수를 라게르 다항식으로 펼치기]
$m \ge 0$이 실수이고 $t = \frac{m}{1 + m}$이면 $0 \le t < 1$이고 $1 - t = \frac{1}{1 + m}$, $\frac{t}{1 - t} = m$입니다. (3)에 넣으면 모든 실수 $x$에서
$$
\begin{aligned}
&\exp(-mx) = (1 + m)^{-\alpha-1} \\
&\quad \cdot \sum_{n=0}^{\infty} \Bigl(\frac{m}{1 + m}\Bigr)^n \operatorname{Lag}^{(\alpha)}_n(x)
\end{aligned}
$$
입니다. $\alpha = 0$, $m = 1$, $x = 2$이면 $\operatorname{Lag}^{(0)}_n(2)$의 처음 다섯 값은 $1$, $-1$, $-1$, $-\frac{1}{3}$, $\frac{1}{3}$입니다. 다섯 항까지의 합에 $\frac{1}{2}$을 곱하면 약 $0.115$이고, 참값 $\exp(-2)$는 약 $0.135$입니다.
:::

:::example[삼각함수의 진동을 에르미트 다항식으로 펼치기]
$a$가 실수일 때 (1)에 $z = x$(실수), $t = \frac{ia}{2}$를 넣으면 $2xt - t^2 = iax + \frac{a^2}{4}$이므로
$$
\begin{aligned}
&\exp(iax) = \exp\Bigl(-\frac{a^2}{4}\Bigr) \\
&\quad \cdot \sum_{n=0}^{\infty} \frac{1}{n!}\Bigl(\frac{ia}{2}\Bigr)^n \operatorname{Hr}_n(x)
\end{aligned}
$$
입니다. $t$를 복소수까지 허용해 둔 덕분에 지수함수 하나의 식에서 코사인과 사인의 전개가 함께 나옵니다.
:::

:::example[매개변수와 변수를 함께 더하기]
$\alpha$, $\beta$가 $-1$보다 큰 실수이면 (3)의 오른쪽을 $(\alpha, x)$와 $(\beta, y)$에서 곱한 것은 매개변수가 $\alpha + \beta + 1$이고 변수가 $x + y$인 오른쪽입니다. 왼쪽끼리 코시 곱을 만들고, 같은 함수를 나타내는 두 멱급수의 계수는 같다는 것([[uniqueness-of-power-series-coefficients|멱급수의 계수는 하나로 정해진다]]의 (4))으로 $t^n$의 계수를 비교하면
$$
\begin{aligned}
&\sum_{k=0}^{n} \operatorname{Lag}^{(\alpha)}_k(x) \operatorname{Lag}^{(\beta)}_{n-k}(y) \\
&\quad = \operatorname{Lag}^{(\alpha+\beta+1)}_n(x + y)
\end{aligned}
$$
가 나옵니다. $n = 1$이면 $(\alpha + 1 - x) + (\beta + 1 - y) = \alpha + \beta + 2 - (x + y)$입니다.
:::

:::counterexample[t = −1 에서의 라게르 급수]
$\alpha = 0$, $x = 0$이면 모든 $n$에서 $\operatorname{Lag}^{(0)}_n(0) = 1$이므로 (3)의 급수는 등비급수 $\sum t^n$입니다. $t = -1$이면 오른쪽은 $\frac{1}{2}$로 잘 정해지지만 왼쪽은 발산합니다. 오른쪽이 뜻을 가진다고 해서 등식을 $|t| < 1$ 밖에서 쓸 수는 없습니다. 에르미트 쪽에는 이런 제한이 없습니다. $n!$로 나누었기 때문입니다.
:::

## 확인 질문

:::check[생성함수에서 읽는 0 에서의 값]
(1)에 $z = 0$을 넣어 $\operatorname{Hr}_n(0)$을 구하십시오.

**답.** 모든 실수 $t$에서 $\sum_n \operatorname{Hr}_n(0)\,t^n/n! = \exp(-t^2) = \sum_k (-1)^k t^{2k}/k!$입니다. [[uniqueness-of-power-series-coefficients|멱급수의 계수는 하나로 정해진다]]의 (4)에 의해 $n$이 홀수이면 $0$이고 $n = 2k$이면 $\operatorname{Hr}_{2k}(0) = (-1)^k\,\frac{(2k)!}{k!}$입니다.
:::

:::check[0 이상인 x 에서도 어림에 음수를 쓰는 까닭]
$0 \le x \le R$일 때 (4)의 오른쪽을 $\operatorname{Lag}^{(\alpha)}_n(R)$로 바꾸어도 됩니까?

**답.** 안 됩니다. $\alpha = 0$, $n = 1$, $R = 1$이면 $\operatorname{Lag}^{(0)}_1(1) = 0$이지만 $\operatorname{Lag}^{(0)}_1(0) = 1$입니다. 계수의 부호가 번갈아 나오므로 양수를 넣으면 항들이 서로 지워집니다. $-R$을 넣으면 모든 항이 $0$ 이상이 되어 지워지는 것이 없습니다.
:::
