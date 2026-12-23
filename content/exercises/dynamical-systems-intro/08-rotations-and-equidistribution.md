---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[배수의 바닥을 나눈 나머지]
$\alpha$가 무리수이고 $m$이 자연수, $r$이 $0 \le r \le m - 1$인 정수라 하자.
1. 실수 $x$에 대하여 $t = \dfrac xm - \left\lfloor \dfrac xm \right\rfloor$으로 두자. $\lfloor x \rfloor$를 $m$으로 나눈 나머지가 $r$인 것은 정확히 $\dfrac rm \le t < \dfrac{r + 1}{m}$일 때임을 보여라.
2. $n \le N$이고 $\lfloor n\alpha \rfloor$를 $m$으로 나눈 나머지가 $r$인 자연수 $n$의 개수를 $N$으로 나눈 수가 $N \to \infty$일 때 $\dfrac1m$로 감을 보여라.
3. $1 \le n \le 10$에서 $\lfloor n\sqrt2 \rfloor$가 $3$의 배수인 $n$을 모두 구하고, 이런 $n$의 비율은 $N \to \infty$일 때 얼마로 가는지 말하라.
:::

:::solution
**1.** $q = \left\lfloor \frac xm \right\rfloor$으로 두면 $x = mq + mt$이고 $mq$는 정수이다. [[floor-function|바닥 함수]]의 (2)에 의해 $\lfloor x \rfloor = mq + \lfloor mt \rfloor$이다. $0 \le t < 1$이므로 $0 \le mt < m$이고, 바닥 함수의 (1)에 의해 $0 \le \lfloor mt \rfloor \le m - 1$이다. 따라서 $\lfloor x \rfloor$를 $m$으로 나눈 나머지는 $\lfloor mt \rfloor$이다. 이것이 $r$인 것은 정확히 $r \le mt < r + 1$일 때, 곧 $\frac rm \le t < \frac{r+1}{m}$일 때이다.

**2.** $\frac\alpha m$은 무리수이다. 유리수라면 그 $m$배인 $\alpha$도 유리수가 되기 때문이다. [[equidistribution-of-irrational-rotations|nα 의 등분포]]의 (2)에 의해 $n$번째 항이 $\frac{n\alpha}{m}$인 수열은 법 $1$로 등분포이다. 1을 $x = n\alpha$에 쓰면, 세는 $n$은 $\frac{n\alpha}{m}$에서 그 바닥을 뺀 수가 $\frac rm$ 이상 $\frac{r+1}{m}$ 미만인 $n$이다. 등분포의 정의에 의해 그 비율은 $\frac{r+1}{m} - \frac rm = \frac1m$로 간다.

**3.** $n = 1, \dots, 10$에서 $\lfloor n\sqrt2 \rfloor$는 차례로
$$
1, 2, 4, 5, 7, 8, 9, 11, 12, 14
$$
이다. $3$의 배수는 $n = 7$일 때의 $9$와 $n = 9$일 때의 $12$이므로 구하는 $n$은 $7$과 $9$이다. $\sqrt2$는 무리수이므로 2에서 $m = 3$, $r = 0$으로 두면 비율은 $\frac13$로 간다.
:::

:::exercise[2의 거듭제곱의 둘째 자리 숫자]
$n \ge 4$이면 $2^n$은 두 자리 이상의 수이다. $n \le N$이고 $n \ge 4$이며 $2^n$의 앞에서 둘째 자리 숫자가 $0$인 자연수 $n$의 개수를 $c(N)$이라 하자. $N$번째 항이 $\dfrac{c(N)}{N}$인 수열의 극한을 구하고, 그것이 $\dfrac1{10}$보다 큼을 보여라.
:::

:::solution
$n \ge 4$일 때 $2^n$의 둘째 자리 숫자가 $0$인 것은 정확히 $2^n$이 $10, 20, \dots, 90$ 가운데 하나로 시작할 때이다. 처음 두 자리는 하나로 정해지므로 두 수로 함께 시작하지는 않는다. $n \le 3$이면 $2^n < 10$이므로 $2^n$은 이 수들로 시작하지 않는다. 따라서 $c(N)$은 $d = 1, \dots, 9$마다 $2^n$이 $10d$로 시작하는 $n \le N$의 개수를 세어 더한 것이다. [[leading-digits-of-powers|2의 거듭제곱의 첫째 자리 숫자]]의 (2)를 $M = 10d$에 쓰고 [[limit-of-sum-and-product|극한의 사칙연산]]의 (1)로 더하면 극한은
$$
L = \frac{1}{\ln 10} \sum_{d=1}^{9} \ln\left(1 + \frac{1}{10d}\right)
$$
이고, 어림값은 $0.1197$이다.

$L > \frac1{10}$임을 보이자. [[laws-of-logarithm|로그의 성질]]의 (1)과 (3)에 의해
$$
\begin{gathered}
10L \ln 10 = \ln(P^{10}), \\
P = \prod_{d=1}^{9} \left(1 + \frac{1}{10d}\right)
\end{gathered}
$$
이므로 $P^{10} > 10$임을 보이면 된다. 앞의 네 인수만 곱해도 $P > \frac{11}{10} \cdot \frac{21}{20} \cdot \frac{31}{30} \cdot \frac{41}{40}$이고
$$
\begin{gathered}
\tfrac{11}{10} \cdot \tfrac{21}{20} = 1.155, \\
\tfrac{31}{30} \cdot \tfrac{41}{40} = \tfrac{1271}{1200} > 1.059
\end{gathered}
$$
이다. 다음 다섯 인수의 곱은 $1$에 $\frac1{50} + \frac1{60} + \frac1{70} + \frac1{80} + \frac1{90}$을 더한 것보다 크고, 이 합은 $0.074$보다 크다. 따라서
$$
P > 1.155 \cdot 1.059 \cdot 1.074 > 1.31
$$
이다. $1.31^2 > 1.71$, $1.71^2 > 2.92$, $2.92^2 > 8.52$이므로 $P^8 > 8.52$이고, $P^{10} = P^8 \cdot P^2 > 8.52 \cdot 1.71 > 14 > 10$이다.
:::

:::exercise[삼각수와 제곱의 절반]
$\alpha$는 무리수이고 $\beta$는 실수이다.
1. $n$번째 항이 $\dfrac{n(n + 1)}{2}\alpha$인 수열이 법 $1$로 등분포임을 보여라.
2. $n$번째 항이 $n^2\alpha$인 수열에서 홀수 번째 항만 뽑은 수열, 곧 $n$번째 항이 $(2n - 1)^2\alpha$인 수열이 법 $1$로 등분포임을 보여라.
3. $n$번째 항이 $\dfrac{n^2}{2} + n\beta$인 수열이 법 $1$로 등분포인 것은 정확히 $\beta$가 무리수일 때임을 보여라.
:::

:::solution
**1.** $\dfrac{n(n+1)}{2}\alpha = n^2 \cdot \dfrac\alpha2 + n \cdot \dfrac\alpha2$이다. $\alpha$가 무리수이면 $\frac\alpha2$도 무리수이므로 [[equidistribution-of-squares|n²α 의 등분포]]의 (2)를 $\alpha$와 $\beta$ 자리에 $\frac\alpha2$, $\gamma$ 자리에 $0$을 넣어 쓰면 된다.

**2.** $(2n - 1)^2\alpha = n^2 \cdot 4\alpha - n \cdot 4\alpha + \alpha$이다. $\alpha$가 무리수이면 $4\alpha$도 무리수이므로 같은 (2)를 $4\alpha$, $-4\alpha$, $\alpha$에 쓰면 된다.

**3.** 이웃한 두 정수의 곱 $n(n - 1)$은 짝수이므로
$$
\begin{aligned}
&\left(\frac{n^2}{2} + n\beta\right) - n\left(\beta + \frac12\right) \\
&\quad = \frac{n(n - 1)}{2}
\end{aligned}
$$
은 정수이다. [[equidistributed-sequence|법 1로 등분포인 수열]]의 (5)의 (i)을 양쪽 방향으로 쓰면, 주어진 수열이 등분포인 것은 정확히 $n$번째 항이 $n\left(\beta + \frac12\right)$인 수열이 등분포일 때이다. [[equidistribution-of-irrational-rotations|nα 의 등분포]]의 (3)에 의해 이것은 정확히 $\beta + \frac12$이 무리수일 때이고, 이것은 정확히 $\beta$가 무리수일 때이다.
:::

:::exercise[소수 부분의 평균]
1. $(x_n)$이 법 $1$로 등분포인 실수열이고 $t_n = x_n - \lfloor x_n \rfloor$이면
   $$
   \lim_{N \to \infty} \frac1N \sum_{n=1}^{N} t_n = \frac12
   $$
   임을 보여라.
2. 1을 법 $1$로 등분포인 수열의 (4)에서 $u(x) = x - \lfloor x \rfloor$로 두어 바로 얻을 수 없는 까닭을 말하라.
3. $\alpha$가 무리수이면 $N \to \infty$일 때
   $$
   \frac1N \sum_{n=1}^{N} \lfloor n\alpha \rfloor - \frac{(N + 1)\alpha}{2}
   $$
   가 $-\dfrac12$로 감을 보여라.
:::

:::solution
**1.** $K$를 자연수라 하고 $v_n = \dfrac{\lfloor K t_n \rfloor}{K}$로 두자. $0 \le t_n < 1$이므로 $\lfloor K t_n \rfloor$은 $0$ 이상 $K - 1$ 이하인 정수이고, 그 값이 $k$인 것은 정확히 $\frac kK \le t_n < \frac{k+1}{K}$일 때이다. 따라서 [[equidistributed-sequence|법 1로 등분포인 수열]]의 $Z$로 쓰면
$$
\begin{aligned}
&\frac1N \sum_{n=1}^{N} v_n \\
&= \sum_{k=0}^{K-1} \frac kK \cdot \frac{Z\left(N; \frac kK, \frac{k+1}{K}\right)}{N}
\end{aligned}
$$
이고, 등분포이므로 이것은 $N \to \infty$일 때
$$
\sum_{k=0}^{K-1} \frac{k}{K^2} = \frac{K - 1}{2K} = \frac12 - \frac{1}{2K}
$$
로 간다. $v_n \le t_n < v_n + \frac1K$이므로 $t_1, \dots, t_N$의 평균 $A_N$은
$$
\frac1N \sum_{n=1}^{N} v_n \le A_N \le \frac1N \sum_{n=1}^{N} v_n + \frac1K
$$
을 만족한다. $\varepsilon$이 양의 실수일 때 $\frac1K < \varepsilon$인 $K$를 잡자. 위의 극한에 의해 충분히 큰 모든 $N$에서
$$
\begin{gathered}
\frac12 - \frac{1}{2K} - \frac\varepsilon2 < A_N, \\
A_N < \frac12 + \frac{1}{2K} + \frac\varepsilon2
\end{gathered}
$$
이다. $\frac{1}{2K} < \frac\varepsilon2$이므로 $\left|A_N - \frac12\right| < \varepsilon$이다. 따라서 $A_N$은 $\frac12$로 수렴한다.

**2.** 그 (4)는 연속인 $1$-주기함수 $u$에 대한 것이다. $u(x) = x - \lfloor x \rfloor$는 $1$-주기이지만 정수에서 연속이 아니다. $n$번째 항이 $1 - \frac{1}{n+1}$인 수열은 $1$로 수렴하고 그 점에서의 $u$의 값은 $1$로 가지만 $u(1) = 0$이기 때문이다.

**3.** $x_n = n\alpha$로 두면 [[equidistribution-of-irrational-rotations|nα 의 등분포]]의 (2)에 의해 $(x_n)$은 법 $1$로 등분포이다. $\lfloor n\alpha \rfloor = n\alpha - t_n$이고 $1$부터 $N$까지의 합은 $\frac{N(N+1)}{2}$이므로
$$
\begin{aligned}
&\frac1N \sum_{n=1}^{N} \lfloor n\alpha \rfloor \\
&= \frac{(N + 1)\alpha}{2} - \frac1N \sum_{n=1}^{N} t_n
\end{aligned}
$$
이다. 1에 의해 마지막 평균은 $\frac12$로 가므로, 주어진 수는 $-\frac12$로 간다.
:::

:::exercise[수렴하는 수열을 더하기]
1. $(x_n)$이 법 $1$로 등분포인 실수열이고 $(c_n)$이 실수 $c$로 수렴하는 수열이면, $n$번째 항이 $x_n + c_n$인 수열도 법 $1$로 등분포임을 보여라.
2. $n$번째 항이 $\sqrt{2n^2 + n}$인 수열이 법 $1$로 등분포임을 보여라.
3. $(x_n)$과 $(y_n)$이 모두 법 $1$로 등분포여도 $n$번째 항이 $x_n + y_n$인 수열은 등분포가 아닐 수 있음을 보여라.
:::

:::solution
**1.** $k$를 자연수라 하고 $w_n = \exp(2\pi i k x_n)$, $v_n = \exp(2\pi i k c_n)$, $v = \exp(2\pi i k c)$로 두자. 모두 절댓값이 $1$인 복소수이고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]에 의해 $\exp(2\pi i k(x_n + c_n)) = w_n v_n$이다. $v_n$의 실수부와 허수부는 $\cos(2\pi k c_n)$과 $\sin(2\pi k c_n)$이고 코사인과 사인은 연속이므로 $v_n$은 $v$로 수렴한다.
$$
\begin{aligned}
\frac1N \sum_{n=1}^{N} w_n v_n = {}&\frac vN \sum_{n=1}^{N} w_n \\
&+ \frac1N \sum_{n=1}^{N} w_n(v_n - v)
\end{aligned}
$$
로 나눈다. 첫째 항은 [[weyl-criterion|바일의 등분포 판정법]]의 (1)에 의해 $0$으로 간다. 둘째 항의 절댓값은 $\dfrac1N \sum_{n=1}^{N} |v_n - v|$ 이하이다. $\varepsilon$이 양의 실수이면 $n > M$인 모든 $n$에서 $|v_n - v| < \varepsilon$인 자연수 $M$이 있고, 모든 $n$에서 $|v_n - v| \le 2$이다. 따라서 $N > M$이면 둘째 항의 절댓값은 $\dfrac{2M}{N} + \varepsilon$ 이하이고, $N > \dfrac{2M}{\varepsilon}$이면 $2\varepsilon$보다 작다. 그러므로 둘째 항도 $0$으로 간다. 이것이 모든 자연수 $k$에서 성립하므로 바일의 등분포 판정법의 (1)과 (2)에 의해 $n$번째 항이 $x_n + c_n$인 수열은 법 $1$로 등분포이다.

**2.** $c_n = \sqrt{2n^2 + n} - n\sqrt2$로 두면
$$
\begin{aligned}
c_n &= \frac{n}{\sqrt{2n^2 + n} + n\sqrt2} \\
&= \frac{1}{\sqrt{2 + \frac1n} + \sqrt2}
\end{aligned}
$$
이고, $\sqrt2 \le \sqrt{2 + \frac1n} \le \sqrt2 + \frac1n$이므로 $c_n$은 $\dfrac{1}{2\sqrt2}$로 수렴한다. $\sqrt2$는 무리수이므로 [[equidistribution-of-irrational-rotations|nα 의 등분포]]의 (2)에 의해 $n$번째 항이 $n\sqrt2$인 수열은 법 $1$로 등분포이다. 1에 의해 이 둘을 더한 $n$번째 항이 $\sqrt{2n^2 + n}$인 수열도 법 $1$로 등분포이다.

**3.** $x_n = n\sqrt2$, $y_n = -n\sqrt2$로 두자. $-\sqrt2$도 무리수이므로 둘 다 법 $1$로 등분포이다. 그러나 $x_n + y_n = 0$은 값이 하나뿐이므로 [[equidistributed-sequence|법 1로 등분포인 수열]]의 (6)에 의해 등분포가 아니다.
:::

:::exercise[두 토막으로 나누어 담은 수열]
$\alpha$가 무리수이고 $t_n = n\alpha - \lfloor n\alpha \rfloor$이라 하자. 자연수 $n$마다
$$
x_{2n-1} = \frac{t_n}{2}, \qquad x_{2n} = \frac{t_n + 1}{2}
$$
으로 수열 $(x_n)$을 정한다.
1. $(x_n)$이 법 $1$로 등분포임을 보여라.
2. $(x_n)$에서 홀수 번째 항만 뽑은 수열은 법 $1$로 등분포가 아님을 보여라.
:::

:::solution
**1.** $k$를 자연수라 하고 $S_N = \sum_{j=1}^{N} \exp(2\pi i k x_j)$로 두자. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\exp(\pi i) = -1$이므로 $\exp(\pi i k) = (-1)^k$이고
$$
\begin{aligned}
&\exp(2\pi i k x_{2n-1}) + \exp(2\pi i k x_{2n}) \\
&\quad = \exp(\pi i k t_n)\bigl(1 + (-1)^k\bigr)
\end{aligned}
$$
이다.

*$k$가 홀수일 때.* 오른쪽이 $0$이므로 모든 자연수 $N$에서 $S_{2N} = 0$이다.

*$k$가 짝수일 때.* $k = 2l$로 두면 $l$은 자연수이고 오른쪽은 $2\exp(2\pi i l t_n)$이다. $t_n - n\alpha$는 정수이므로 이것은 $2\exp(2\pi i l n\alpha)$와 같다. 따라서
$$
\frac{S_{2N}}{2N} = \frac1N \sum_{n=1}^{N} \exp(2\pi i l n\alpha)
$$
이다. $n$번째 항이 $n\alpha$인 수열은 [[equidistribution-of-irrational-rotations|nα 의 등분포]]의 (2)에 의해 등분포이므로, [[weyl-criterion|바일의 등분포 판정법]]의 (1)에 의해 이것은 $0$으로 간다.

어느 경우든 $\dfrac{S_{2N}}{2N}$은 $0$으로 간다. 또 $|S_{2N+1}| \le |S_{2N}| + 1$이므로 $\dfrac{|S_{2N+1}|}{2N + 1} \le \dfrac{|S_{2N}|}{2N} + \dfrac{1}{2N}$도 $0$으로 간다. 따라서 $N \to \infty$일 때 $\dfrac{S_N}{N}$은 $0$으로 가고, 바일의 등분포 판정법의 (1)과 (2)에 의해 $(x_n)$은 법 $1$로 등분포이다.

**2.** 홀수 번째 항은 모두 $0 \le x_{2n-1} < \frac12$이다. 그래서 바닥을 뺀 값이 $\frac12$ 이상 $1$ 미만인 항이 하나도 없다. 등분포라면 그런 항의 비율이 $\frac12$로 가야 하므로, 뽑은 수열은 등분포가 아니다.
:::

:::exercise[자연수의 첫째 자리 숫자]
자연수 $N$에 대하여, $n \le N$이고 $n$의 첫째 자리 숫자가 $1$인 자연수 $n$의 개수를 $c(N)$이라 하자.
1. 모든 자연수 $k$에서 $\dfrac{c(10^k - 1)}{10^k - 1} = \dfrac19$이고 $\dfrac{c(2 \cdot 10^k - 1)}{2 \cdot 10^k - 1} > \dfrac59$임을 보여라.
2. $n$번째 항이 $\dfrac{\ln n}{\ln 10}$인 수열은 법 $1$로 등분포가 아님을 보여라.
:::

:::solution
**1.** 첫째 자리 숫자가 $1$인 자연수는 $0$ 이상인 정수 $j$에 대하여 $10^j \le n < 2 \cdot 10^j$인 $n$이고, $j$마다 $10^j$개이다. $10^k - 1$ 이하인 것은 $j = 0, \dots, k - 1$에서 나오므로
$$
\begin{aligned}
c(10^k - 1) &= 1 + 10 + \cdots + 10^{k-1} \\
&= \frac{10^k - 1}{9}
\end{aligned}
$$
이다. $10^k - 1$로 나누면 $\frac19$이다. $2 \cdot 10^k - 1$ 이하인 것은 $j = 0, \dots, k$에서 나오므로 같은 셈으로 $c(2 \cdot 10^k - 1) = \dfrac{10^{k+1} - 1}{9}$이다. 그런데
$$
\begin{aligned}
5(2 \cdot 10^k - 1) &= 10^{k+1} - 5 \\
&< 10^{k+1} - 1
\end{aligned}
$$
이므로 비율은 $\frac59$보다 크다.

**2.** $x_n = \dfrac{\ln n}{\ln 10}$, $t_n = x_n - \lfloor x_n \rfloor$으로 두자. $10^j \le n < 10^{j+1}$이면 [[laws-of-logarithm|로그의 성질]]의 (3)과 [[natural-logarithm|자연로그]]의 순증가에 의해 $j \le x_n < j + 1$이므로 $\lfloor x_n \rfloor = j$이고
$$
t_n = \frac{\ln n - \ln(10^j)}{\ln 10}
$$
이다. 따라서 $0 \le t_n < \dfrac{\ln 2}{\ln 10}$인 것은 정확히 $10^j \le n < 2 \cdot 10^j$일 때, 곧 $n$의 첫째 자리 숫자가 $1$일 때이다. [[equidistributed-sequence|법 1로 등분포인 수열]]의 기호로 $c(N) = Z\left(N; 0, \frac{\ln 2}{\ln 10}\right)$이다. $(x_n)$이 등분포라면 $\dfrac{c(N)}{N}$은 수렴해야 한다. 그러나 1에 의해 $N = 10^k - 1$에서는 늘 $\frac19$이고 $N = 2 \cdot 10^k - 1$에서는 늘 $\frac59$보다 크므로 수렴하지 않는다. 따라서 $(x_n)$은 등분포가 아니다.
:::

:::exercise[무리수 회전과 바꾸어 합성할 수 있는 함수]
$\alpha$가 실수이고 $f : \mathbb{T} \to \mathbb{T}$가 $f \circ \operatorname{rot}_\alpha = \operatorname{rot}_\alpha \circ f$인 연속함수라 하자.
1. $\alpha$가 무리수이면 $f = \operatorname{rot}_\beta$인 실수 $\beta$가 있음을 보여라.
2. $\alpha = \frac12$이고 $f(z) = z^3$일 때 위의 등식은 성립하지만 $f$는 회전이 아님을 보여라.
:::

:::solution
**1.** $e(x) = \exp(2\pi i x)$이고 $e : \mathbb{R} \to \mathbb{T}$는 전사이므로 $f(1) = e(\beta)$인 실수 $\beta$가 있다. 곧 $f(1) = \operatorname{rot}_\beta(1)$이다. $n$을 $0$ 이상인 정수라 하자. [[topological-conjugacy|위상 켤레]]의 (1)을 $h = f$에 쓰면 $f \circ \operatorname{rot}_\alpha^n = \operatorname{rot}_\alpha^n \circ f$이다. [[circle-rotation|원의 회전]]의 (1)에 의해 회전끼리는 바꾸어 합성해도 같으므로
$$
\begin{aligned}
f(\operatorname{rot}_\alpha^n(1)) &= \operatorname{rot}_\alpha^n(\operatorname{rot}_\beta(1)) \\
&= \operatorname{rot}_\beta(\operatorname{rot}_\alpha^n(1))
\end{aligned}
$$
이다. 따라서 $f$와 $\operatorname{rot}_\beta$는 $1$의 $\operatorname{rot}_\alpha$에 의한 궤도 $O$에서 같은 값을 갖는다.

$z \in \mathbb{T}$에서의 값이 $|f(z) - \operatorname{rot}_\beta(z)|$인 실함수 $\varphi$는 연속이다. $\varphi(z_0) > 0$인 $z_0 \in \mathbb{T}$가 있다고 하자. 그러면 $\{z \in \mathbb{T} : \varphi(z) > 0\}$은 공집합이 아닌 열린집합이다. [[dense-orbits-of-irrational-rotations|무리수 회전의 조밀한 궤도]]의 (2)에 의해 $O$는 $\mathbb{T}$에서 조밀하므로 이 열린집합에 $O$의 점이 있는데, $O$에서는 $\varphi$의 값이 $0$이므로 모순이다. 따라서 모든 $z \in \mathbb{T}$에서 $f(z) = \operatorname{rot}_\beta(z)$이다.

**2.** $e\left(\frac12\right) = \exp(\pi i) = -1$이므로 $\operatorname{rot}_{1/2}(z) = -z$이다. $(-z)^3 = -z^3$이므로 $f$는 $\operatorname{rot}_{1/2}$과 바꾸어 합성할 수 있다. $f$는 연속이고 $|z| = 1$이면 $|z^3| = 1$이므로 $\mathbb{T}$에서 $\mathbb{T}$로의 함수이다. $f = \operatorname{rot}_\beta$라면 $f(1) = 1$에서 $e(\beta) = 1$이므로 $f$는 항등함수여야 한다. 그러나 $f(i) = i^3 = -i \ne i$이다. 따라서 $f$는 회전이 아니다.
:::
