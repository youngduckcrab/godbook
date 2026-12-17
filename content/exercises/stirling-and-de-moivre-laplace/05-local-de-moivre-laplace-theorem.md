---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "3.2절 Combinations, 연습문제 7 (p.114) — 문제 '시행 $23$번의 최빈값'과 '최빈값이 $0$이 되는 성공 확률'과 같은 발상(이웃한 두 이항확률의 비로 확률이 가장 큰 $j$를 찾는다). 이 두 문제는 그 답(이항분포의 최빈값 항목의 (3))을 구체적인 $n$, $p$와 $p$의 범위에 쓴다"
added: 2026-12-17
---

:::exercise[시행 $23$번의 최빈값]
1. $n = 23$, $p = 1/4$일 때 이항분포 $b_{23,1/4}$의 최빈값을 모두 구하라. 또 $\delta = m - np$($m = \lfloor (n + 1)p \rfloor$)를 구하고, 이항확률의 값을 계산하지 않고 이웃한 두 확률의 등식만으로 가장 큰 두 확률이 같음을 확인하라.
2. $n = 23$, $p = 3/10$일 때 최빈값을 모두 구하고 $\delta = m - np$를 구하라.
:::

:::solution
**1.** $(n + 1)p = 24/4 = 6$은 정수이므로 [[mode-of-binomial-distribution|이항분포의 최빈값]]의 (3)의 (ii)에 의해 $m = 6$이고 최빈값은 $5$와 $6$ 둘이다. $np = 23/4$이므로 $\delta = 6 - 23/4 = 1/4 = p$이고, $5 - np = -3/4 = -q$이다. 이것은 같은 항목의 (4)가 (3)의 (ii)의 경우에 말하는 값과 같다.

같은 항목의 (1)을 $j = 6$에 쓰면
$$
\begin{aligned}
&6 \cdot \frac34\,b_{23,1/4}(6) \\
&\quad = (23 - 6 + 1) \cdot \frac14\,b_{23,1/4}(5)
\end{aligned}
$$
이고, 양쪽의 계수는 $6 \cdot 3/4 = 9/2$와 $18/4 = 9/2$로 같다. 같은 항목의 (2)에 의해 $b_{23,1/4}(5)$는 양수이고 따라서 $b_{23,1/4}(6)$도 양수이므로, 양쪽을 $9/2$로 나누면 $b_{23,1/4}(6) = b_{23,1/4}(5)$이다. 계산하면 두 값은 $13036312034361/2^{46} = 0.185257\ldots$이고, 이웃한 $b_{23,1/4}(4) = 0.146255\ldots$, $b_{23,1/4}(7) = 0.149970\ldots$은 이보다 작다.

**2.** $(n + 1)p = 24 \cdot 3/10 = 36/5 = 7.2$이고 $7 \le 7.2 < 8$이므로 [[floor-function|바닥 함수]]의 (1)에 의해 $m = 7$이다. $7.2$는 정수가 아니므로(바닥 함수의 (3)에 의해 정수라면 $\lfloor 7.2 \rfloor = 7.2$여야 한다) 최빈값의 (3)의 (i)에 의해 최빈값은 $7$ 하나뿐이다. $np = 69/10$이므로 $\delta = 7 - 69/10 = 1/10$이고, 이것은 (4)의 범위 $-q = -7/10 < \delta \le 3/10 = p$ 안에 있다. 계산하면 $b_{23,3/10}(6) = 0.17119\ldots$, $b_{23,3/10}(7) = 0.17818\ldots$, $b_{23,3/10}(8) = 0.15272\ldots$이다.
:::

:::exercise[최빈값이 $0$이 되는 성공 확률]
$n$을 자연수, $p$를 $0 < p < 1$인 실수라 하자.

1. $0$이 이항분포 $b_{n,p}$의 최빈값인 것은 정확히 $p \le 1/(n + 1)$일 때임을 보여라. 또 $0$이 하나뿐인 최빈값인 것은 정확히 $p < 1/(n + 1)$일 때임을 보여라.
2. $p = 1/2$이면, $n$이 짝수일 때 최빈값은 $n/2$ 하나뿐이고 $n$이 홀수일 때 최빈값은 $(n - 1)/2$와 $(n + 1)/2$ 둘임을 보여라.
:::

:::solution
$m = \lfloor (n + 1)p \rfloor$로 둔다. 아래에서 쓰는 (3)은 [[mode-of-binomial-distribution|이항분포의 최빈값]]의 (3)이다. 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다. $0 < n + 1$이므로 $p < 1/(n + 1)$, $p = 1/(n + 1)$, $p > 1/(n + 1)$인 것은 차례로 $(n + 1)p < 1$, $(n + 1)p = 1$, $(n + 1)p > 1$인 것과 같다.

**1.** 세 경우로 나눈다.

*$(n + 1)p < 1$일 때.* $0 \le (n + 1)p < 0 + 1$이므로 [[floor-function|바닥 함수]]의 (1)에 의해 $m = 0$이다. $(n + 1)p$가 정수라면 바닥 함수의 (3)에 의해 $(n + 1)p = m = 0$이어야 하는데 $0 < (n + 1)p$이므로 그렇지 않다. 따라서 (3)의 (i)에 의해 최빈값은 $0$ 하나뿐이다.

*$(n + 1)p = 1$일 때.* $(n + 1)p$는 정수이므로 (3)의 (ii)에 의해 $m = 1$이고 최빈값은 $0$과 $1$ 둘이다. $0$은 최빈값이지만 하나뿐인 최빈값은 아니다.

*$(n + 1)p > 1$일 때.* 바닥 함수의 (1)의 (i)을 정수 $1$에 쓰면 $1 \le m$이다. (3)의 (i)의 경우 최빈값은 $m$ 하나이고 $m \ne 0$이다. (3)의 (ii)의 경우 $m = (n + 1)p > 1$이고 $m$은 정수이므로 $m \ge 2$이어서, 최빈값 $m - 1$과 $m$은 모두 $1$ 이상이다. 어느 경우든 $0$은 최빈값이 아니다.

세 경우를 모으면 $0$이 최빈값인 것은 정확히 앞의 두 경우, 곧 $p \le 1/(n + 1)$일 때이고, 하나뿐인 최빈값인 것은 정확히 첫째 경우, 곧 $p < 1/(n + 1)$일 때이다.

**2.** $(n + 1)p = (n + 1)/2$이다. [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 $n$은 짝수이거나 홀수이다.

*$n$이 홀수일 때.* $n = 2a + 1$인 정수 $a$가 있고 $(n + 1)/2 = a + 1$은 정수이다. (3)의 (ii)에 의해 $m = a + 1 = (n + 1)/2$이고 최빈값은 $m - 1 = (n - 1)/2$와 $m = (n + 1)/2$ 둘이다.

*$n$이 짝수일 때.* $n = 2a$인 정수 $a$가 있고 $(n + 1)/2 = a + 1/2$이다. $a \le a + 1/2 < a + 1$이므로 바닥 함수의 (1)에 의해 $m = a = n/2$이고, $m \ne a + 1/2$이므로 바닥 함수의 (3)에 의해 $(n + 1)/2$는 정수가 아니다. (3)의 (i)에 의해 최빈값은 $n/2$ 하나뿐이다.
:::

:::exercise[$G$와 $x^2/2$의 차]
[[stirling-bound-for-binomial-probability|이항확률의 스털링 꼴]]의 기호 $s$, $x$, $u$, $v$, $G$를 쓴다.

1. $n = 10$, $p = 2/5$, $k = 6$에서 $u$, $v$, $x^2$을 구하고, 그 항목의 (1)의 (i)–(iii)을 수로 확인하라. 또 $G$를 구하고 $x^2/2$와 견주어라.
2. $0 < p < 1$, $q = 1 - p$이고 자연수 $n$과 정수 $k$($1 \le k \le n - 1$)에서 $u \le 1$이고 $v \le 1$이면
   $$
   \Bigl|G - \frac{x^2}{2}\Bigr| \le \frac32 \cdot \frac{|x|^3\,(p^2 + q^2)}{s}
   $$
   임을 보여라.
3. 1의 수가 2의 가정을 만족함을 보이고, 2의 오른쪽을 계산하라.
:::

:::solution
**1.** $np = 4$, $nq = 6$, $s^2 = npq = 12/5$이다. 정의에 의해
$$
\begin{gathered}
u = \frac{6 - 4}{4} = \frac12, \\
v = \frac{4 - 6}{6} = -\frac13
\end{gathered}
$$
이고 $x^2 = (k - np)^2/s^2 = 4 \cdot 5/12 = 5/3$이다. (1)의 (i): $4 \cdot \frac12 + 6 \cdot \bigl(-\frac13\bigr) = 2 - 2 = 0$이다. (ii): $4 \cdot \frac14 + 6 \cdot \frac19 = 1 + \frac23 = \frac53 = x^2$이다. (iii): 왼쪽은 $4 \cdot \frac18 + 6 \cdot \frac{1}{27} = \frac12 + \frac29 = \frac{13}{18}$이다. 오른쪽은 $|x|^3/s = |k - np|^3/s^4 = 8 \cdot \frac{25}{144} = \frac{25}{18}$에 $p^2 + q^2 = \frac{4}{25} + \frac{9}{25} = \frac{13}{25}$을 곱한 $\frac{13}{18}$이어서 같다.

$1 + u = 3/2$, $1 + v = 2/3$이므로
$$
\begin{aligned}
G &= 4 \cdot \frac32 \ln\frac32 + 6 \cdot \frac23 \ln\frac23 \\
&= 6\ln\frac32 - 4\ln\frac32 = 2\ln\frac32
\end{aligned}
$$
이다. 여기서 $\ln(2/3) = -\ln(3/2)$는 [[laws-of-logarithm|로그의 성질]]의 (2)이다. 계산하면 $G = 0.810930\ldots$이고 $x^2/2 = 5/6 = 0.833333\ldots$이어서 차는 $-0.022403\ldots$이다.

**2.** 그 항목의 (1)에 의해 $0 < 1 + u$, $0 < 1 + v$, 곧 $-1 < u$, $-1 < v$이고, 가정에 의해 $u \le 1$, $v \le 1$이다. 실수의 계산([[real-number-arithmetic]])으로
$$
\begin{aligned}
G - \frac{x^2}{2} &= np\Bigl[(1 + u)\ln(1 + u) \\
&\qquad\quad - u - \frac{u^2}{2}\Bigr] \\
&\quad + nq\Bigl[(1 + v)\ln(1 + v) \\
&\qquad\quad - v - \frac{v^2}{2}\Bigr] \\
&\quad + (np\,u + nq\,v) \\
&\quad + \frac12\bigl(np\,u^2 + nq\,v^2 - x^2\bigr)
\end{aligned}
$$
이고, 그 항목의 (1)의 (i)과 (ii)에 의해 마지막 두 줄은 $0$이다. [[logarithm-quadratic-bounds|로그의 이차 어림]]의 (1)을 $u$와 $v$에 쓰면 두 대괄호의 절댓값은 각각 $\frac32|u|^3$, $\frac32|v|^3$ 이하이다. $np$, $nq$는 양수이므로 [[triangle-inequality|삼각부등식]]의 (1)과 [[absolute-value|절댓값]]의 (4)에 의해
$$
\Bigl|G - \frac{x^2}{2}\Bigr| \le \frac32\bigl(np\,|u|^3 + nq\,|v|^3\bigr)
$$
이고, 그 항목의 (1)의 (iii)에 의해 오른쪽은 $\frac32 |x|^3 (p^2 + q^2)/s$이다.

**3.** $u = 1/2 \le 1$, $v = -1/3 \le 1$이고 $1 \le 6 \le 9$이므로 가정을 만족한다. 2의 오른쪽은 1의 (iii)의 계산으로 $\frac32 \cdot \frac{13}{18} = \frac{13}{12}$이다. 실제 차의 절댓값 $0.0224\ldots$은 이보다 훨씬 작다.
:::

:::exercise[두 이항확률의 비의 극한]
$p = 1/2$로 두고 자연수 $n$마다 $k_n = \lfloor n/2 + \sqrt{n} \rfloor$, $l_n = \lfloor n/2 \rfloor$로 두자.

1. 모든 자연수 $n$에서 $0 \le l_n \le k_n \le n$임을 보여라.
2. $n$번째 항이 $b_{n,1/2}(k_n)/b_{n,1/2}(l_n)$인 수열이 $\exp(-2)$로 수렴함을 보여라.
:::

:::solution
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다.

**1.** $0 \le n/2$이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $0 \le l_n$이고, $n/2 \le n/2 + \sqrt{n}$이므로 바닥 함수의 (2)에 의해 $l_n \le k_n$이다. 또 $t = \sqrt{n}$으로 두면 $t^2 = n$이고
$$
\begin{aligned}
&(n + 1) - \Bigl(\frac{n}{2} + \sqrt{n}\Bigr) \\
&\quad = \frac{t^2 - 2t + 1}{2} + \frac12 \\
&\quad = \frac{(t - 1)^2}{2} + \frac12 > 0
\end{aligned}
$$
이므로 $n/2 + \sqrt{n} < n + 1$이다. 바닥 함수의 (1)의 (ii)에 의해 $k_n < n + 1$, 곧 $k_n \le n$이다.

**2.** $p = q = 1/2$이면 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{npq} = \sqrt{n}\sqrt{1/4} = \sqrt{n}/2$이다. 바닥 함수의 (3)에 의해 실수 $t$에서 $0 \le t - \lfloor t \rfloor < 1$이므로
$$
\begin{aligned}
&\Bigl|k_n - \frac{n}{2} - 2 \cdot \frac{\sqrt{n}}{2}\Bigr| \le 1, \\
&\Bigl|l_n - \frac{n}{2} - 0 \cdot \frac{\sqrt{n}}{2}\Bigr| \le 1
\end{aligned}
$$
이다. 1에 의해 $b_{n,1/2}(k_n)$, $b_{n,1/2}(l_n)$은 정해진다. [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 (4)를 $x = 2$와 $x = 0$에 쓰면, $n$번째 항이
$$
\begin{gathered}
a_n = \frac{\sqrt{n}}{2}\,b_{n,1/2}(k_n), \\
c_n = \frac{\sqrt{n}}{2}\,b_{n,1/2}(l_n)
\end{gathered}
$$
인 두 수열은 각각 $\varphi(2)$와 $\varphi(0)$으로 수렴한다. [[mode-of-binomial-distribution|이항분포의 최빈값]]의 (2)에 의해 $b_{n,1/2}(l_n) > 0$이므로 모든 $n$에서 $c_n \ne 0$이고, [[standard-normal-density|표준정규 밀도함수]]의 (1)에 의해 $\varphi(0) \ne 0$이다. [[limit-of-sum-and-product|극한의 사칙연산]]의 (4)에 의해 $a_n/c_n = b_{n,1/2}(k_n)/b_{n,1/2}(l_n)$인 수열은
$$
\frac{\varphi(2)}{\varphi(0)} = \frac{\exp(-2)}{\exp(0)} = \exp(-2)
$$
로 수렴한다. 여기서 $\varphi$의 정의를 쓰고, [[exponential-function|지수함수]]의 (1)에 의해 $\exp(0) = 1$이다.

계산하면 $n = 100$에서 $b_{100,1/2}(60)/b_{100,1/2}(50) = 0.136247\ldots$, $n = 10000$에서 $b_{10000,1/2}(5100)/b_{10000,1/2}(5000) = 0.135344\ldots$이고 $\exp(-2) = 0.135335\ldots$이다.
:::

:::exercise[시행을 두 배로 늘린 가장 큰 확률]
$p$를 $0 < p < 1$인 실수, $q = 1 - p$라 하고, 자연수 $n$마다 $m_n = \lfloor (n + 1)p \rfloor$로 두자. $n$번째 항이
$$
\frac{b_{n,p}(m_n)}{b_{2n,p}(m_{2n})}
$$
인 수열이 $\sqrt{2}$로 수렴함을 보여라. 곧 시행 횟수를 두 배로 늘리면 가장 큰 이항확률은 대략 $\sqrt{2}$로 나뉜다.
:::

:::solution
[[mode-of-binomial-distribution|이항분포의 최빈값]]의 (3)에 의해 $0 \le m_n \le n$이고 $0 \le m_{2n} \le 2n$이므로 두 확률은 정해지고, 같은 항목의 (2)에 의해 양수이다. $L = 1/\sqrt{2\pi}$로 두고, 자연수 $j$마다
$$
y_j = \sqrt{jpq}\;b_{j,p}(m_j)
$$
로 둔다. [[central-binomial-probability-limit|가운데 이항확률의 극한]]의 (2)에 의해 $(y_j)$는 $L$로 수렴한다.

$n$번째 항이 $z_n = y_{2n}$인 수열도 $L$로 수렴한다. 실제로 $\varepsilon$을 양의 실수라 하면 [[limit-of-sequence|수열의 극한]]의 정의에 의해 자연수 $N$이 있어 $j \ge N$인 모든 $j$에서 $|y_j - L| < \varepsilon$이고, $n \ge N$이면 $2n \ge N$이므로 $|z_n - L| < \varepsilon$이다.

[[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{2npq} = \sqrt{2}\sqrt{npq}$이므로
$$
\begin{aligned}
\frac{b_{n,p}(m_n)}{b_{2n,p}(m_{2n})} &= \frac{y_n/\sqrt{npq}}{z_n/\sqrt{2npq}} \\
&= \sqrt{2} \cdot \frac{y_n}{z_n}
\end{aligned}
$$
이다. 모든 $n$에서 $z_n > 0$이고 $L \ne 0$이므로 [[limit-of-sum-and-product|극한의 사칙연산]]의 (4)와 (5)에 의해 이 수열은 $\sqrt{2} \cdot L/L = \sqrt{2}$로 수렴한다.

계산하면 $p = 3/10$일 때 $n = 10$, $100$, $1000$에서 비는 $1.39234\ldots$, $1.41199\ldots$, $1.41399\ldots$이고 $\sqrt{2} = 1.41421\ldots$이다.
:::

:::exercise[표준화한 자리가 두 값을 오가는 수열]
$p = 1/2$로 두고 $s = \sqrt{n}/2$라 하자. 자연수 $n$마다
$$
k_n = \begin{cases} \lfloor n/2 \rfloor & (n \text{이 짝수}) \\ \lfloor n/2 + \sqrt{n}/2 \rfloor & (n \text{이 홀수}) \end{cases}
$$
로 둔다.

1. 모든 자연수 $n$에서 $0 \le k_n \le n$이고 $|k_n - n/2| \le s$임을 보여라.
2. $n$번째 항이 $\sqrt{npq}\,b_{n,1/2}(k_n)$인 수열은 수렴하지 않음을 보여라. [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 (4)의 가정 가운데 이 수열이 어기는 것은 무엇인가?
3. 그런데도 $n$번째 항이 $s\,b_{n,1/2}(k_n)/\varphi(x_{k_n})$인 수열은 $1$로 수렴함을 보여라. 여기서 $x_k = (k - n/2)/s$이다.
:::

:::solution
$p = q = 1/2$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{npq} = \sqrt{n}/2 = s$이다. 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다.

**1.** $n$이 짝수이면 $n/2$는 정수이므로 [[floor-function|바닥 함수]]의 (3)에 의해 $k_n = n/2$이고, $0 \le k_n \le n$이며 $|k_n - n/2| = 0 \le s$이다. $n$이 홀수이면 $t = n/2 + \sqrt{n}/2$로 두자. $0 \le t$이므로 바닥 함수의 (1)의 (i)에 의해 $0 \le k_n$이다. 또 $1 \le n$이므로 제곱근의 존재의 (2)에 의해 $1 \le \sqrt{n}$이고, 양변에 $\sqrt{n}$을 곱하면 $\sqrt{n} \le n$이다. 따라서 $t \le n/2 + n/2 = n < n + 1$이고, 바닥 함수의 (1)의 (ii)에 의해 $k_n \le n$이다. 바닥 함수의 (3)에 의해 $t - 1 < k_n \le t$이고 $s = \sqrt{n}/2 \ge 1/2$이므로
$$
-s \le s - 1 < k_n - \frac{n}{2} \le s
$$
이고, 곧 $|k_n - n/2| \le s$이다.

**2.** 모든 자연수 $n$에서 $k'_n = \lfloor n/2 \rfloor$, $k''_n = \lfloor n/2 + \sqrt{n}/2 \rfloor$로 두고, $n$번째 항이 각각 $a_n = s\,b_{n,1/2}(k_n)$, $a'_n = s\,b_{n,1/2}(k'_n)$, $a''_n = s\,b_{n,1/2}(k''_n)$인 수열을 생각한다. $k'_n$과 $k''_n$은 1과 같은 이유로 $\{0, \dots, n\}$에 들고, 바닥 함수의 (3)에 의해 $|k'_n - n/2 - 0 \cdot s| \le 1$, $|k''_n - n/2 - 1 \cdot s| \le 1$이다. 국소 극한 정리의 (4)에 의해 $(a'_n)$은 $\varphi(0)$으로, $(a''_n)$은 $\varphi(1)$로 수렴한다. [[standard-normal-density|표준정규 밀도함수]]의 (5)에 의해 $\varphi(1) < \varphi(0)$이므로 $\varepsilon = \bigl(\varphi(0) - \varphi(1)\bigr)/4$는 양수이다.

$(a_n)$이 어떤 실수 $L$로 수렴한다고 하자. 자연수 $N$이 있어 $n \ge N$이면 $|a_n - L| < \varepsilon$, $|a'_n - \varphi(0)| < \varepsilon$, $|a''_n - \varphi(1)| < \varepsilon$이다. 짝수 $n \ge N$을 잡으면 $a_n = a'_n$이므로 [[triangle-inequality|삼각부등식]]의 (1)에 의해 $|L - \varphi(0)| < 2\varepsilon$이고, 홀수 $n \ge N$을 잡으면 $a_n = a''_n$이므로 $|L - \varphi(1)| < 2\varepsilon$이다. 다시 삼각부등식에 의해 $\varphi(0) - \varphi(1) < 4\varepsilon = \varphi(0) - \varphi(1)$이 되어 모순이다. 따라서 $(a_n)$은 수렴하지 않는다.

국소 극한 정리의 (4)는 실수 $x$ 하나를 정하고 모든 $n$에서 $|k_n - np - x\sqrt{npq}| \le 1$일 것을 요구한다. 이 수열의 표준화한 자리는 짝수 번째에서 $0$, 홀수 번째에서 $1$ 근처여서 그런 $x$ 하나가 없다.

**3.** $\varepsilon$을 양의 실수라 하자. 국소 극한 정리의 (3)을 $A = 1$과 $\varepsilon$에 쓰면 자연수 $N$이 있어, $n \ge N$이고 $|k - n/2| \le 1 \cdot s$인 모든 정수 $k$에서 $|s\,b_{n,1/2}(k)/\varphi(x_k) - 1| < \varepsilon$이다. 1에 의해 $k = k_n$이 그 조건을 만족하므로 $n \ge N$이면 $|s\,b_{n,1/2}(k_n)/\varphi(x_{k_n}) - 1| < \varepsilon$이다. 곧 이 수열은 $1$로 수렴한다. 2에서 수렴하지 않은 것은 어림이 나빠서가 아니라 어림의 기준값 $\varphi(x_{k_n})$이 두 값 근처를 오가기 때문이다.

계산하면 $n = 10000$에서 $a_n = 0.398932\ldots$, $n = 10001$에서 $a_n = 0.244406\ldots$이고, $\varphi(0) = 0.398942\ldots$, $\varphi(1) = 0.241970\ldots$이다.
:::
