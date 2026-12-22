---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[값이 음의 실수인 거듭제곱]
1. $3^s = -9$인 복소수 $s$를 모두 구하라.
2. 1의 해 가운데 실수가 있는가? 허수부의 절댓값이 가장 작은 해를 모두 구하라.
:::

:::solution
**1.** $s = a + ib$($a$, $b$는 실수)로 두자. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (2)에 의해 $|3^s| = 3^a$이므로, $3^s = -9$이면 $3^a = 9 = 3^2$이다. [[real-power|양수의 실수 거듭제곱]]의 (4)의 (i)로 양변의 자연로그를 쓰면 $a \ln 3 = 2 \ln 3$이고, $\ln 3 \ne 0$이므로 $a = 2$이다.

$a = 2$이면 양수의 복소 거듭제곱의 (3)의 (i)과 (1), 그리고 거듭제곱의 정의에 의해
$$
3^s = 3^2 \cdot 3^{ib} = 9 \exp(ib \ln 3)
$$
이다. 따라서 $3^s = -9$인 것은 정확히 $a = 2$이고 $\exp(ib \ln 3) = -1$일 때이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $-1 = \exp(i\pi)$이고, 그 (3′)에 의해 $\exp(ib \ln 3) = \exp(i\pi)$인 것은 정확히 $b \ln 3 - \pi = 2\pi k$인 정수 $k$가 있을 때이다. 그러므로 해는 정확히
$$
s = 2 + i\,\frac{(2k + 1)\pi}{\ln 3} \qquad (k \in \mathbb{Z})
$$
이다.

**2.** 모든 정수 $k$에서 $2k + 1$은 홀수이므로 $0$이 아니고, 따라서 해의 허수부는 $0$이 아니다. 실수인 해는 없다. $0$이 아닌 정수의 절댓값은 $1$ 이상이므로 $|2k + 1| \ge 1$이고, 등호는 $k = 0$과 $k = -1$에서만 성립한다. 따라서 허수부의 절댓값이 가장 작은 해는
$$
2 + \frac{i\pi}{\ln 3}, \qquad 2 - \frac{i\pi}{\ln 3}
$$
둘이다.
:::

:::exercise[오른쪽 반평면에서 0으로 가는 거듭제곱]
자연수 $n$에 대하여 $f_n : \mathbb{H}_0 \to \mathbb{C}$를 $f_n(s) = n^{-s}$으로 정한다.
1. $(f_n)$이 값이 $0$인 상수함수로 국소적으로 고르게 수렴함을 보여라.
2. 모든 자연수 $n$에서 $f_n(1/n) > 1/2$임을 보이고, $(f_n)$이 $\mathbb{H}_0$에서 $\mathbb{C}$로의 어떤 함수로도 고르게 수렴하지 않음을 보여라.
:::

:::solution
**1.** $a \in \mathbb{H}_0$이라 하고 $r = (\operatorname{Re} a)/2$로 두자. [[right-half-plane|오른쪽 반평면]]의 (3)을 $c = 0$에 쓰면 $r > 0$, $B(a, r) \subseteq \mathbb{H}_0$이고 $B(a, r)$의 모든 $s$에서 $r < \operatorname{Re} s$이다. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (2)에 의해 그런 $s$와 모든 자연수 $n$에서
$$
|f_n(s) - 0| = |n^{-s}| \le n^{-r}
$$
이다. $0 < r$이므로 [[p-series|p-급수]]의 (5)에 의해 $(n^{-r})$은 $0$으로 수렴하고, [[uniform-convergence|고른 수렴]]의 (4)에 의해 $(f_n)$은 $B(a, r)$ 위에서 $0$으로 고르게 수렴한다. $a$는 $\mathbb{H}_0$의 임의의 점이므로 $(f_n)$은 $0$으로 국소적으로 고르게 수렴한다.

**2.** [[bernoulli-inequality|베르누이 부등식]]에 의해 $2^n \ge 1 + n > n$이다. [[real-power|양수의 실수 거듭제곱]]의 (6)의 (ii)를 $1/n > 0$에 쓰면 $n^{1/n} < (2^n)^{1/n}$이고, 그 (4)의 (iii)에 의해 $(2^n)^{1/n} = 2$이다. 따라서 $f_n(1/n) = n^{-1/n} = 1/n^{1/n} > 1/2$이다.

$(f_n)$이 함수 $f$로 고르게 수렴한다고 하자. [[locally-uniform-convergence|국소적으로 고른 수렴]]의 (1)에 의해 $(f_n)$은 $f$로 국소적으로도 고르게 수렴하고, 1과 극한의 유일성(같은 (1))에 의해 $f = 0$이다. 그러면 고른 수렴의 정의를 $\varepsilon = 1/2$에 써서, 어떤 자연수 $N$이 있어 $n \ge N$인 모든 $n$과 $\mathbb{H}_0$의 모든 $s$에서 $|f_n(s)| < 1/2$이다. 그러나 $1/N \in \mathbb{H}_0$이고 $|f_N(1/N)| > 1/2$이므로 모순이다.
:::

:::exercise[곱의 국소적으로 고른 수렴]
$G$를 $(\mathbb{C}, d)$의 열린집합이라 하자.
1. 연속함수의 열 $(f_n)$, $(g_n)$($f_n, g_n : G \to \mathbb{C}$)이 각각 $f$, $g$로 국소적으로 고르게 수렴하면 $(f_n g_n)$은 $fg$로 국소적으로 고르게 수렴함을 보여라.
2. 1에서 "국소적으로 고르게"를 두 곳 모두 "고르게"로 바꾸면 성립하지 않음을 $G = \mathbb{C}$, $f_n(z) = g_n(z) = z + \dfrac{1}{n}$으로 보여라.
:::

:::solution
**1.** $a \in G$라 하자. [[locally-uniform-convergence|국소적으로 고른 수렴]]의 (3)에 의해 $f$와 $g$는 연속이다. 국소적으로 고른 수렴의 정의와 $a$에서의 연속에서, 다음 조건을 모두 만족하는 실수 $r > 0$이 있다(조건마다 하나씩 얻는 유한 개의 양수 가운데 가장 작은 것을 쓰면 된다. 고른 수렴은 [[uniform-convergence|고른 수렴]]의 (6)에 의해 부분집합 위에서도 성립한다).

- $B(a, r) \subseteq G$이고, $B(a, r)$ 위에서 $(f_n)$은 $f$로, $(g_n)$은 $g$로 고르게 수렴한다.
- $B(a, r)$의 모든 $z$에서 $|f(z)| \le |f(a)| + 1$이고 $|g(z)| \le |g(a)| + 1$이다.

$M = |f(a)| + |g(a)| + 1$로 두면 $B(a, r)$ 위에서 $|f| \le M$, $|g| \le M$이다. 양의 실수 $\varepsilon$에 대하여
$$
\varepsilon' = \min\Bigl\{1,\ \frac{\varepsilon}{2M + 1}\Bigr\}
$$
로 두면 $\varepsilon' > 0$이다. 두 고른 수렴에서 얻는 자연수 가운데 큰 것을 $N$이라 하면, $n \ge N$인 모든 자연수 $n$과 $B(a, r)$의 모든 $z$에서 $|f_n(z) - f(z)| < \varepsilon'$이고 $|g_n(z) - g(z)| < \varepsilon'$이다. 그러면 $|g_n(z)| \le |g(z)| + \varepsilon' \le M + 1$이므로 [[complex-triangle-inequality|복소수의 삼각부등식]]에 의해
$$
\begin{aligned}
&|f_n(z) g_n(z) - f(z) g(z)| \\
&\quad \le |f_n(z) - f(z)|\,|g_n(z)| \\
&\qquad + |f(z)|\,|g_n(z) - g(z)| \\
&\quad < \varepsilon' (M + 1) + M \varepsilon' \\
&\quad = \varepsilon' (2M + 1) \le \varepsilon
\end{aligned}
$$
이다. 따라서 $(f_n g_n)$은 $B(a, r)$ 위에서 $fg$로 고르게 수렴한다.

**2.** $f(z) = z$로 두면 모든 복소수 $z$에서 $|f_n(z) - f(z)| = 1/n$이므로 고른 수렴의 (4)에 의해 $(f_n)$은 $f$로 고르게 수렴한다. 곱 $f_n(z)^2$과 $f(z)^2$의 차는
$$
\Bigl(z + \frac{1}{n}\Bigr)^2 - z^2 = \frac{2z}{n} + \frac{1}{n^2}
$$
이다. $z = n$에서 이 값은 $2 + 1/n^2 > 2$이므로, $n \ge N$인 모든 $n$과 모든 $z$에서 차의 절댓값이 $1$보다 작아지는 자연수 $N$은 없다. 따라서 $(f_n^2)$은 $f^2$으로 고르게 수렴하지 않는다. (1에 의해 국소적으로는 고르게 수렴한다.)
:::

:::exercise[돌면서 더해지는 적분]
1. $\displaystyle I = \int_1^{\exp(\pi)} x^{-1 + i}\,dx$를 구하라.
2. $1 \le b$인 모든 실수 $b$에서 $\Bigl| \displaystyle\int_1^b x^{-1+i}\,dx \Bigr| \le 2$임을 보여라.
3. $1 \le b$에서 $\displaystyle\int_1^b |x^{-1+i}|\,dx$를 구하고, $b = \exp(\pi)$에서 1의 $|I|$와 비교하라.
:::

:::solution
**1.** $s = 1 - i$로 두면 $x^{-1+i} = x^{-s}$이고 $s - 1 = -i$, $1 - s = i$이다. [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (3)에 의해 $1 \le b$인 모든 실수 $b$에서
$$
-i \int_1^b x^{-1+i}\,dx = 1^{i} - b^{i} = 1 - b^{i}
$$
이다. $b = \exp(\pi)$이면 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (6)에 의해 $b^i = \exp(i\pi)$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 이것은 $-1$이다. 따라서 $-iI = 2$이고, 양변에 $i$를 곱하면 $I = 2i$이다.

**2.** $|-i| = 1$이므로 1의 등식에서
$$
\Bigl| \int_1^b x^{-1+i}\,dx \Bigr| = |1 - b^i| \le 1 + |b^i|
$$
이고, 양수의 복소 거듭제곱의 (2)에 의해 $|b^i| = b^0 = 1$이다. 따라서 왼쪽은 $2$ 이하이다.

**3.** 양수의 복소 거듭제곱의 (2)에 의해 $|x^{-1+i}| = x^{-1}$이므로 [[natural-logarithm|자연로그]]의 정의에 의해
$$
\int_1^b |x^{-1+i}|\,dx = \int_1^b x^{-1}\,dx = \ln b
$$
이다. $b = \exp(\pi)$이면 $\pi$이다. 1에서 $|I| = 2$이고 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $2 < 3 < \pi$이므로 $|I|$가 더 작다. $b$가 커지면 $\ln b$는 얼마든지 커지지만 2에 의해 적분의 절댓값은 $2$를 넘지 않는다.
:::

:::exercise[항이 n의 z제곱인 급수]
복소수 $z$에 대하여 $F(z) = \displaystyle\sum_{n=1}^{\infty} 2^{-n}\,n^{z}$으로 둔다.
1. 모든 복소수 $z$에서 급수가 절대수렴하고 $F$가 정함수이며
   $$
   F'(z) = \sum_{n=1}^{\infty} 2^{-n}(\ln n)\,n^{z}
   $$
   임을 보여라.
2. $F(0) = 1$이고 $F(1) = 2$임을 보여라.
3. 모든 자연수 $n$과 모든 복소수 $z$에서 $|2^{-n} n^z| \le M_n$인 실수열 $(M_n)$은 없음을 보여라. 1의 증명이 이것 때문에 막히지 않는 까닭은 무엇인가?
:::

:::solution
**1.** $f_n(z) = 2^{-n} n^z$으로 두자. [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (1)에 의해 $f_n$은 정함수이고 $f_n'(z) = 2^{-n}(\ln n)\,n^z$이다. [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 원판마다 누르는 조건을 확인하자.

$a$를 복소수라 하고, $\operatorname{Re} a + 1 \le k$인 자연수 $k$를 하나 잡는다. $B(a, 1)$의 모든 $z$에서 [[modulus-of-complex-number|복소수의 절댓값]]의 (6)에 의해 $\operatorname{Re} z - \operatorname{Re} a \le |z - a| < 1$이므로 $\operatorname{Re} z \le k$, 곧 $-k \le \operatorname{Re}(-z)$이다. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (2)에 의해 모든 자연수 $n$에서 $|n^z| = |n^{-(-z)}| \le n^k$이고
$$
|f_n(z)| \le M_n, \qquad M_n = 2^{-n} n^k
$$
이다. $M_n > 0$이고 $M_{n+1}/M_n = \frac{1}{2}\bigl(1 + \frac{1}{n}\bigr)^k$은 $\frac{1}{2}$로 수렴하므로, [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (4)의 (iii)과 (1)에 의해 $(M_n)$의 급수는 수렴한다. 따라서 조건이 성립하고, 정칙함수항 급수의 항별 미분의 (1), (2)에 의해 급수는 모든 $z$에서 절대수렴하며 $F$는 $\mathbb{C}$에서 정칙이고 $F'(z) = \sum_{n=1}^{\infty} f_n'(z)$이다.

**2.** $n^0 = 1$이므로 [[sum-of-a-series|급수의 합의 기호]]의 (6)의 (iii)에 의해 $F(0) = \sum_{n=1}^{\infty} 2^{-n} = 1$이다.

$0$ 이상인 정수 $n$에 대하여 $c_n = (n + 2) 2^{-n}$으로 두자. 자연수 $n$에서
$$
\begin{aligned}
c_{n-1} - c_n &= \frac{2(n + 1) - (n + 2)}{2^n} \\
&= \frac{n}{2^n}
\end{aligned}
$$
이므로 [[telescoping-sum|망원 합]]의 (2)에 의해
$$
\sum_{n=1}^{N} \frac{n}{2^n} = c_0 - c_N = 2 - \frac{N + 2}{2^N}
$$
이다. 1에서 $z = 0$과 $z = 1$의 급수가 수렴하므로 [[complex-series|복소 급수]]의 (7)에 의해 $2^{-N}$과 $N 2^{-N}$은 $0$으로 수렴하고, 따라서 $(N + 2)/2^N$도 $0$으로 수렴한다. 그러므로 $F(1) = 2$이다.

**3.** 그런 $(M_n)$이 있다고 하자. $n = 2$와 실수 $z = x$에서 $2^{-2} \cdot 2^x \le M_2$이다. 그러나 $x$가 자연수이면 $2^x \ge 1 + x$([[bernoulli-inequality|베르누이 부등식]])이므로, $x \ge 4 M_2$인 자연수 $x$를 잡으면 $2^{-2} \cdot 2^x \ge (1 + x)/4 > M_2$가 되어 모순이다.

원판마다 누르는 조건에서는 실수열 $(M_n)$을 점 $a$마다 따로 잡아도 된다. 1에서 $M_n = 2^{-n} n^k$의 $k$는 $a$에 따라 달라지고, 하나의 $k$로 평면 전체를 누르지 않는다.
:::

:::exercise[합이 상수인 급수의 항별 미분]
자연수 $n$과 $s \in \mathbb{H}_0$에 대하여 $f_n(s) = n^{-s} - (n + 1)^{-s}$으로 둔다.
1. $\mathbb{H}_0$의 모든 $s$에서 $(f_n(s))$의 급수가 절대수렴하고 합이 $1$임을 보여라.
2. $\mathbb{H}_0$의 모든 $s$에서
   $$
   \begin{aligned}
   &\sum_{n=1}^{\infty} \bigl( (\ln (n + 1))(n + 1)^{-s} \\
   &\qquad - (\ln n)\,n^{-s} \bigr) = 0
   \end{aligned}
   $$
   임을 보여라.
3. $s = 0$에서 $\sum_{n=1}^{\infty} \bigl( n^{-s} - (n + 1)^{-s} \bigr)$의 합은 무엇인가? 1의 증명은 $s = 0$에서 어디가 성립하지 않는가?
:::

:::solution
**1.** 먼저 원판마다 누르는 조건([[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]])을 확인한다. $a \in \mathbb{H}_0$이라 하고 $r = (\operatorname{Re} a)/2$로 두면, [[right-half-plane|오른쪽 반평면]]의 (3)을 $c = 0$에 써서 $B(a, r) \subseteq \mathbb{H}_0$이고 $B(a, r)$의 모든 $s$에서 $r < \operatorname{Re} s$, $|s| < |a| + r$이다. [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (4)를 두 밑 $n$, $n + 1$에 쓰면
$$
\begin{aligned}
|f_n(s)| &\le |s|\,n^{-\operatorname{Re} s - 1} \\
&\le (|a| + r)\,n^{-r - 1}
\end{aligned}
$$
이다. 둘째 부등식에는 $n \ge 1$이고 $-\operatorname{Re} s - 1 \le -r - 1$이라는 것을 썼다([[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)). $1 < r + 1$이므로 [[p-series|p-급수]]의 (1)에 의해 오른쪽을 항으로 하는 급수는 수렴한다. 따라서 조건이 성립하고, 정칙함수항 급수의 항별 미분의 (1)에 의해 급수는 절대수렴한다.

합을 구하자. $N$에 대한 귀납법으로
$$
\sum_{n=1}^{N} f_n(s) = 1 - (N + 1)^{-s}
$$
이다. $N = 1$이면 양쪽이 $1 - 2^{-s}$이고, $N$에서 성립하면 $f_{N+1}(s) = (N + 1)^{-s} - (N + 2)^{-s}$을 더해 $N + 1$에서도 성립한다. $|(N + 1)^{-s}| = (N + 1)^{-\operatorname{Re} s}$이고 $0 < \operatorname{Re} s$이므로 p-급수의 (5)에 의해 이것은 $0$으로 수렴한다. 따라서 합은 $1$이다.

**2.** 1에 의해 급수의 합의 함수 $F : \mathbb{H}_0 \to \mathbb{C}$는 값이 $1$인 상수함수이므로 $F'(s) = 0$이다([[complex-derivative|복소 미분]]의 (5)). 정칙함수항 급수의 항별 미분의 (2)에 의해 $F'(s) = \sum_{n=1}^{\infty} f_n'(s)$이고, 양수의 복소 거듭제곱의 미분과 적분의 (1)에 의해
$$
\begin{aligned}
f_n'(s) &= -(\ln n)\,n^{-s} \\
&\quad + (\ln (n + 1))(n + 1)^{-s}
\end{aligned}
$$
이다. 이것이 보이려는 등식이다.

**3.** $s = 0$이면 모든 자연수 $n$에서 $n^0 - (n + 1)^0 = 0$이므로 합은 $0$이고, $1$이 아니다. 부분합의 식 $1 - (N + 1)^{-s}$은 $s = 0$에서도 옳아 값이 $1 - 1 = 0$이다. 성립하지 않는 것은 마지막 단계이다. $\operatorname{Re} s = 0$이면 $|(N + 1)^{-s}| = 1$이어서 $(N + 1)^{-s}$이 $0$으로 수렴하지 않는다.
:::
