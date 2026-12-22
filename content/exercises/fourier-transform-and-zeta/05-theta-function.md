---
written_by: Claude
status: reviewed
sources:
  - ref: gelbart-miller-riemann-zeta
    loc: "9.4절 Applications to Number Theory (2001-), p.48 (정수를 제곱수의 합으로 쓰는 방법의 수와 보형 형식의 계수)"
added: 2026-12-22
---

:::exercise[3의 배수가 아닌 번호만 더한 합]
$t$를 양의 실수라 하고, 자연수 $n$이 $3$의 배수이면 $a_n = 0$, 아니면 $a_n = \exp(-\pi n^2 t)$로 두자.

1. $(a_n)$의 급수가 수렴하고
   $$
   \sum_{n=1}^{\infty} a_n = \frac{\mathsf{T}(t) - \mathsf{T}(9t)}{2}
   $$
   임을 보여라.
2. $t = \frac{1}{3}$일 때 이 합이 $\frac{\sqrt{3} - 1}{2}\,\mathsf{T}(3)$이고, $0.366$보다 크고 $0.369$보다 작음을 보여라.
:::

:::solution
1. [[theta-function|세타 함수]]의 정의에 의해
   $$
   \begin{aligned}
   \sum_{n=1}^{\infty} \exp(-\pi n^2 t) &= \frac{\mathsf{T}(t) - 1}{2}, \\
   \sum_{m=1}^{\infty} \exp(-9\pi m^2 t) &= \frac{\mathsf{T}(9t) - 1}{2}
   \end{aligned}
   $$
   이다. $3$의 배수인 자연수 $n$은 자연수 $m$으로 $n = 3m$이라 쓸 수 있고 그때 $\exp(-\pi n^2 t) = \exp(-9\pi m^2 t)$이다. 따라서 모든 자연수 $M$에서
   $$
   \begin{aligned}
   &\sum_{n=1}^{3M} \exp(-\pi n^2 t) \\
   &\ = \sum_{n=1}^{3M} a_n + \sum_{m=1}^{M} \exp(-9\pi m^2 t)
   \end{aligned}
   $$
   이다. $0 \le a_n \le \exp(-\pi n^2 t)$이므로 [[sum-of-a-series|급수의 합의 기호]]의 (4)의 (iii)에 의해 $(a_n)$의 급수는 수렴한다. 위의 등식에서 $M$을 크게 하면
   $$
   \begin{aligned}
   \sum_{n=1}^{\infty} a_n &= \frac{\mathsf{T}(t) - 1}{2} - \frac{\mathsf{T}(9t) - 1}{2} \\
   &= \frac{\mathsf{T}(t) - \mathsf{T}(9t)}{2}
   \end{aligned}
   $$
   이다.
2. $9t = 3$이고, [[theta-transformation-formula|세타 함수의 변환식]]의 (1)에 $3$을 넣으면 $\mathsf{T}(1/3) = \sqrt{3}\,\mathsf{T}(3)$이다. 따라서 합은
   $$
   \frac{\sqrt{3}\,\mathsf{T}(3) - \mathsf{T}(3)}{2} = \frac{\sqrt{3} - 1}{2}\,\mathsf{T}(3)
   $$
   이다. $1.732^2 = 2.999824$이고 $1.7321^2 = 3.00017041$이므로 $1.732 < \sqrt{3} < 1.7321$이고
   $$
   0.366 < \frac{\sqrt{3} - 1}{2} < 0.36605
   $$
   이다. [[theta-function-estimates|세타 함수의 어림]]의 (2)에 의해 $1 < \mathsf{T}(3) < 1 + 4\exp(-3\pi)$이다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $\pi > 3$이고 [[real-power|양수의 실수 거듭제곱]]의 (8)에 의해 $e > 2$이므로
   $$
   \begin{aligned}
   4\exp(-3\pi) &< 4 \cdot 2^{-9} \\
   &= \frac{1}{128} < 0.0079
   \end{aligned}
   $$
   이다. 그러므로 합은 $0.366$보다 크고 $0.36605 \cdot 1.0079 = 0.368941795$보다 작다.
:::

:::exercise[모든 양수에서 통하는 위와 아래의 어림]
1. 모든 양의 실수 $t$에서
   $$
   \frac{1}{\sqrt{t}} < \mathsf{T}(t) < 1 + \frac{1}{\sqrt{t}}
   $$
   임을 보여라.
2. 실수 $a$, $b$가 있어 모든 양의 실수 $t$에서
   $$
   a + \frac{1}{\sqrt{t}} \le \mathsf{T}(t) \le b + \frac{1}{\sqrt{t}}
   $$
   이면 $a \le 0$이고 $b \ge 1$임을 보여라.
:::

:::solution
1. [[theta-function|세타 함수]]의 (1)에 의해 $\mathsf{T}(1/t) > 1$이고, [[theta-transformation-formula|세타 함수의 변환식]]의 (1)에 의해 $\sqrt{t}\,\mathsf{T}(t) = \mathsf{T}(1/t) > 1$이다. 곧 왼쪽 부등식이 성립한다.

   $n$이 자연수이고 $n - 1 \le x \le n$이면 $\exp(-\pi n^2 t) \le \exp(-\pi x^2 t)$이므로
   $$
   \begin{aligned}
   &\exp(-\pi n^2 t) \\
   &\quad \le \int_{n-1}^{n} \exp(-\pi t x^2)\,dx
   \end{aligned}
   $$
   이다. $n = 1$일 때는 $[0, \frac{1}{2}]$와 $[\frac{1}{2}, 1]$에서 따로 어림하여
   $$
   \begin{aligned}
   &\int_0^1 \exp(-\pi t x^2)\,dx \\
   &\quad \ge \frac{\exp(-\pi t/4) + \exp(-\pi t)}{2}
   \end{aligned}
   $$
   를 얻는다. 오른쪽에서 $\exp(-\pi t)$를 뺀 수를 $\delta$라 하면 $\delta > 0$이다. 그러므로 모든 자연수 $N$에서
   $$
   \begin{aligned}
   &\delta + \sum_{n=1}^{N} \exp(-\pi n^2 t) \\
   &\quad \le \int_0^N \exp(-\pi t x^2)\,dx \\
   &\quad \le \int_0^\infty \exp(-\pi t x^2)\,dx \\
   &\quad = \frac{1}{2\sqrt{t}}
   \end{aligned}
   $$
   이다. 둘째 부등식은 피적분함수가 양수이므로 남은 꼬리의 적분이 $0$ 이상이라는 것([[properties-of-improper-integrals|이상적분의 성질]]의 (3))이고, 마지막 등호는 [[gaussian-integral|가우스 적분]]의 (5)에 $\lambda = \pi t$를 넣은 것이다. $N$을 크게 하면 $\frac{\mathsf{T}(t) - 1}{2} \le \frac{1}{2\sqrt{t}} - \delta$이고, 따라서 $\mathsf{T}(t) < 1 + \frac{1}{\sqrt{t}}$이다.
2. $n$을 자연수라 하자. $t = 1/n$을 넣으면 [[theta-function-estimates|세타 함수의 어림]]의 (3)에 의해
   $$
   \begin{aligned}
   a &\le \mathsf{T}(1/n) - \sqrt{n} \\
   &< 4\sqrt{n}\,\exp(-\pi n)
   \end{aligned}
   $$
   이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 오른쪽은 $0$으로 수렴하므로 $a \le 0$이다. $t = n$을 넣으면 $b \ge \mathsf{T}(n) - \frac{1}{\sqrt{n}}$이다. "세타 함수의 어림"의 (5)와 "지수·로그·거듭제곱의 무한대에서의 극한"의 (3)에 의해 오른쪽은 $1$로 수렴하므로 $b \ge 1$이다.

곧 1번의 두 부등식에서 더한 수 $0$과 $1$은 어느 쪽도 더 좋은 상수로 바꿀 수 없다.
:::

:::exercise[0 가까이에서 도함수가 커지는 정도]
1. $s \ge 1$이면
   $$
   \begin{aligned}
   0 &< -\mathsf{T}'(s) \\
   &\le -\mathsf{T}'(1)\exp\bigl(-\pi(s - 1)\bigr)
   \end{aligned}
   $$
   임을 보여라.
2. $t$에서의 값이 $t^{3/2}\,\mathsf{T}'(t)$인 함수 $\mathbb{R}_{>0} \to \mathbb{R}$가 $0$에서 $-\frac{1}{2}$로 수렴함을 보여라.
:::

:::solution
1. [[theta-function-examples|세타 함수의 도함수와 값]]의 (1)에 의해
   $$
   \begin{aligned}
   &{-\mathsf{T}'(s)} \\
   &\quad = 2\pi \sum_{n=1}^{\infty} n^2 \exp(-\pi n^2 s) \\
   &\quad > 0
   \end{aligned}
   $$
   이다. $s \ge 1$이고 $n \ge 1$이면 $n^2(s - 1) \ge s - 1$이므로
   $$
   \begin{aligned}
   &\exp(-\pi n^2 s) \\
   &\ = \exp(-\pi n^2) \\
   &\qquad \cdot \exp\bigl(-\pi n^2(s - 1)\bigr) \\
   &\ \le \exp(-\pi n^2)\exp\bigl(-\pi(s - 1)\bigr)
   \end{aligned}
   $$
   이다. $2\pi n^2$을 곱해 더하면 [[sum-of-a-series|급수의 합의 기호]]의 (3), (4)의 (i)에 의해 구하는 부등식이 된다.
2. $0 < t \le 1$이라 하고 $s = 1/t$로 두면 $s \ge 1$이다. "세타 함수의 도함수와 값"의 (2)에 의해
   $$
   \begin{aligned}
   \mathsf{T}'(t) &= -\frac{1}{2}s^{3/2}\,\mathsf{T}(s) \\
   &\quad - s^{5/2}\,\mathsf{T}'(s)
   \end{aligned}
   $$
   이다. $t^{3/2} = s^{-3/2}$을 곱하면
   $$
   \begin{aligned}
   &t^{3/2}\,\mathsf{T}'(t) + \frac{1}{2} \\
   &\quad = -\frac{\mathsf{T}(s) - 1}{2} - s\,\mathsf{T}'(s)
   \end{aligned}
   $$
   이다. [[theta-function-estimates|세타 함수의 어림]]의 (2)와 1번에 의해, $C = -\mathsf{T}'(1)\exp(\pi)$로 두면
   $$
   \begin{aligned}
   &\Bigl| t^{3/2}\,\mathsf{T}'(t) + \frac{1}{2} \Bigr| \\
   &\ \le 2\exp(-\pi s) + C s\exp(-\pi s)
   \end{aligned}
   $$
   이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 오른쪽은 $s$가 커질 때 $0$으로 수렴한다. $s = 1/t$이므로 [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (1)의 (iii)에 의해 $t$가 양수에서 $0$으로 갈 때 왼쪽은 $0$으로 수렴한다.

$t^{-1/2}$의 도함수는 $-\frac{1}{2}t^{-3/2}$이다. 곧 $0$ 가까이에서는 $\mathsf{T}(t)$의 값만이 아니라 도함수의 값도 $t^{-1/2}$의 것과 견줄 수 있다.
:::

:::exercise[변환식과 극한만으로 세타 함수가 정해진다는 주장]
다음 주장을 생각하자. "$F : \mathbb{R}_{>0} \to \mathbb{R}$가 연속미분가능하고 순감소하며, 모든 양의 실수 $t$에서 $F(1/t) = \sqrt{t}\,F(t)$이고, $\infty$에서 $1$로 수렴하면 $F = \mathsf{T}$이다."

1. $F(t) = \sqrt{1 + \frac{1}{t}}$로 정한 $F : \mathbb{R}_{>0} \to \mathbb{R}$가 주장의 가정을 모두 만족하지만 $F \ne \mathsf{T}$임을 보여라.
2. $t$에서의 값이 $t\,(F(t) - 1)$인 함수와 $t\,(\mathsf{T}(t) - 1)$인 함수의 $\infty$에서의 극한을 각각 구하여라.
:::

:::solution
1. $1 + \frac{1}{t}$은 값이 양수이고 연속미분가능하며, 양수에서 $x^{1/2}$도 [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)에 의해 연속미분가능하다. [[chain-rule|연쇄 법칙]]에 의해 $F$는 미분가능하고
   $$
   F'(t) = -\frac{1}{2t^2\,F(t)} < 0
   $$
   이다. 이 도함수는 연속이므로 $F$는 연속미분가능하고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 순감소한다. 또
   $$
   \begin{aligned}
   F(1/t) &= \sqrt{1 + t} \\
   &= \sqrt{t}\,\sqrt{\frac{1}{t} + 1} \\
   &= \sqrt{t}\,F(t)
   \end{aligned}
   $$
   이다. $1 < F(t)$이고 $F(t) \le F(t)^2 = 1 + \frac{1}{t}$이므로 $F$는 $\infty$에서 $1$로 수렴한다. 가정이 모두 성립한다.

   그러나 $F(1) = \sqrt{2} > 1.4$이고 [[theta-function-examples|세타 함수의 도함수와 값]]의 (3)에 의해 $\mathsf{T}(1) < 1.1$이다. 따라서 $F \ne \mathsf{T}$이고 주장은 틀렸다.
2. $(F(t) - 1)(F(t) + 1) = F(t)^2 - 1 = \frac{1}{t}$이므로
   $$
   t\,(F(t) - 1) = \frac{1}{F(t) + 1}
   $$
   이고, 이것은 $\infty$에서 $\frac{1}{2}$로 수렴한다. 한편 $t \ge 1$이면 [[theta-function-estimates|세타 함수의 어림]]의 (2)에 의해
   $$
   0 < t\,(\mathsf{T}(t) - 1) < 4t\exp(-\pi t)
   $$
   이고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 오른쪽은 $0$으로 수렴한다. 따라서 $t\,(\mathsf{T}(t) - 1)$은 $\infty$에서 $0$으로 수렴한다.

변환식은 $t \ge 1$에서의 값과 $0 < t \le 1$에서의 값을 이을 뿐이다. $\infty$로 갈 때 $1$에 얼마나 빨리 다가가는지는 변환식이 아니라 $\mathsf{T}$를 정하는 급수에서 나온다.
:::

:::exercise[두 정수의 제곱의 합으로 쓰는 방법의 수]
$0$ 이상인 정수 $n$에 대하여 $a^2 + b^2 = n$인 정수의 순서쌍 $(a, b)$의 개수를 $r(n)$이라 하자. $a^2 + b^2 = n$이면 $|a| \le n$이고 $|b| \le n$이므로 이 개수는 유한하다. $r(0) = 1$이다.

1. $r(1)$, $r(2)$, $r(3)$, $r(4)$, $r(5)$를 구하여라.
2. $t$가 양의 실수이면 $n$번째 항이 $r(n)\exp(-\pi n t)$인 급수가 수렴하고
   $$
   \begin{aligned}
   &1 + \sum_{n=1}^{\infty} r(n)\exp(-\pi n t) \\
   &\quad = \mathsf{T}(t)^2
   \end{aligned}
   $$
   임을 보여라.
3. $t$가 양의 실수일 때 다음을 보여라.
   $$
   \begin{aligned}
   &1 + \sum_{n=1}^{\infty} r(n)\exp\Bigl(-\frac{\pi n}{t}\Bigr) \\
   &\quad = t + t\sum_{n=1}^{\infty} r(n)\exp(-\pi n t)
   \end{aligned}
   $$
:::

:::solution
1. 제곱수 $0$, $1$, $4$ 두 개의 합으로 쓰면 $1 = 1 + 0$, $2 = 1 + 1$, $4 = 4 + 0$, $5 = 4 + 1$이고 $3$은 쓸 수 없다. 순서와 부호를 세면
   $$
   \begin{gathered}
   r(1) = 4, \quad r(2) = 4, \\
   r(3) = 0, \quad r(4) = 4, \\
   r(5) = 8
   \end{gathered}
   $$
   이다.
2. $e(a, b) = \exp\bigl(-\pi(a^2 + b^2)t\bigr)$로 두자. $0$ 이상인 정수 $M$에 대하여
   $$
   \begin{aligned}
   D_M = \{&(a, b) \in \mathbb{Z} \times \mathbb{Z} : \\
   &a^2 + b^2 \le M\}
   \end{aligned}
   $$
   은 유한집합이고, $a^2 + b^2$의 값에 따라 나누어 더하면([[sum-over-a-finite-set|유한집합 위의 합]]의 (6))
   $$
   \begin{aligned}
   S_M &= \sum_{(a, b) \in D_M} e(a, b) \\
   &= 1 + \sum_{n=1}^{M} r(n)\exp(-\pi n t)
   \end{aligned}
   $$
   이다. 자연수 $N$에 대하여
   $$
   A_N = 1 + 2\sum_{n=1}^{N} \exp(-\pi n^2 t)
   $$
   로 두면, 이것은 $|a| \le N$인 정수 $a$에 걸친 $\exp(-\pi a^2 t)$의 합이다. $e(a, b) = \exp(-\pi a^2 t)\exp(-\pi b^2 t)$이므로 "유한집합 위의 합"의 (4), (7)에 의해 $A_N^2$은 $|a| \le N$이고 $|b| \le N$인 순서쌍 전체의 집합 $K_N$ 위의 $e(a, b)$의 합이다.

   $a^2 + b^2 \le N^2$이면 $|a|$, $|b| \le N$이고, $|a|$, $|b| \le N$이면 $a^2 + b^2 \le 2N^2$이다. 곧 $D_{N^2} \subseteq K_N \subseteq D_{2N^2}$이다. $e(a, b) > 0$이므로 "유한집합 위의 합"의 (5)의 (iii)에 의해
   $$
   S_{N^2} \le A_N^2 \le S_{2N^2}
   $$
   이다. $(A_N)$은 단조증가하고 $\mathsf{T}(t)$로 수렴하므로, 모든 자연수 $M$에서 $S_M \le S_{M^2} \le A_M^2 \le \mathsf{T}(t)^2$이다. $(S_M)$은 단조증가하고 위로 유계이므로 [[monotone-convergence-theorem|단조수렴정리]]의 (1)에 의해 어떤 실수 $L$로 수렴하고, $L \le \mathsf{T}(t)^2$이다. 거꾸로 모든 $N$에서 $A_N^2 \le S_{2N^2} \le L$이므로 $\mathsf{T}(t)^2 \le L$이다. 따라서 $L = \mathsf{T}(t)^2$이다.
3. [[theta-transformation-formula|세타 함수의 변환식]]의 (1)의 양쪽을 제곱하면 $\mathsf{T}(1/t)^2 = t\,\mathsf{T}(t)^2$이다. 양쪽에 2번을 $1/t$와 $t$에서 쓰면 된다.
:::

:::exercise[t의 4제곱근을 곱한 함수의 최솟값]
$g(t) = t^{1/4}\,\mathsf{T}(t)$로 정한 $g : \mathbb{R}_{>0} \to \mathbb{R}$를 생각하자.

1. 양의 실수 $t$에 대하여
   $$
   \begin{aligned}
   \varphi(t) &= 1 + 2\sum_{n=1}^{\infty} (1 - 4\pi n^2 t) \\
   &\qquad\qquad \cdot \exp(-\pi n^2 t)
   \end{aligned}
   $$
   로 두면 $4t^{3/4}\,g'(t) = \varphi(t)$임을 보여라.
2. $t > 1$이면 $\varphi(t) > 0$임을 보여라.
3. 모든 양의 실수 $t$에서 $\mathsf{T}(t) \ge t^{-1/4}\,\mathsf{T}(1)$이고, 등호는 정확히 $t = 1$일 때 성립함을 보여라.
:::

:::solution
1. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)와 [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)에 의해
   $$
   g'(t) = \frac{1}{4}t^{-3/4}\,\mathsf{T}(t) + t^{1/4}\,\mathsf{T}'(t)
   $$
   이다. $4t^{3/4}$을 곱하면 $\mathsf{T}(t) + 4t\,\mathsf{T}'(t)$이고, [[theta-function|세타 함수]]의 정의와 [[theta-function-examples|세타 함수의 도함수와 값]]의 (1)의 급수를 넣어 [[sum-of-a-series|급수의 합의 기호]]의 (3)으로 합치면 $\varphi(t)$이다. $\varphi(t)$의 급수가 수렴한다는 것도 여기에서 나온다.
2. "세타 함수의 도함수와 값"의 (2)에 의해 $\mathsf{T}'(1) = -\frac{1}{4}\mathsf{T}(1)$이므로 $\varphi(1) = \mathsf{T}(1) + 4\,\mathsf{T}'(1) = 0$이다.

   실수 $y$에 대하여 $q(y) = (1 - 4y)\exp(-y)$로 두면
   $$
   q'(y) = (4y - 5)\exp(-y)
   $$
   이다. $y \ge \frac{3}{2}$이면 $q'(y) > 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $q$는 $[\frac{3}{2}, \infty)$에서 순증가한다. $t > 1$이면 모든 자연수 $n$에서 $\frac{3}{2} < \pi n^2 < \pi n^2 t$이므로 $q(\pi n^2) < q(\pi n^2 t)$이다. $n \ge 2$인 항은 "급수의 합의 기호"의 (4)의 (i)로 비교하고 $n = 1$인 항을 따로 보면
   $$
   \begin{aligned}
   \varphi(t) &= \varphi(t) - \varphi(1) \\
   &\ge 2\bigl(q(\pi t) - q(\pi)\bigr) \\
   &> 0
   \end{aligned}
   $$
   이다.
3. 1번과 2번에 의해 $(1, \infty)$에서 $g' > 0$이므로 $g$는 그 구간에서 순증가한다. $t > 1$이라 하고 $1 < u < t$인 $u$를 하나 잡자. $1 < v < u$인 모든 $v$에서 $g(v) < g(u)$이고 $g$는 연속이므로 $g(1) \le g(u) < g(t)$이다. [[theta-transformation-formula|세타 함수의 변환식]]의 (1)에 의해
   $$
   \begin{aligned}
   g(1/t) &= t^{-1/4}\,\sqrt{t}\,\mathsf{T}(t) \\
   &= g(t)
   \end{aligned}
   $$
   이므로 $0 < t < 1$이면 $g(t) = g(1/t) > g(1)$이다. 따라서 모든 양의 실수 $t$에서 $g(t) \ge g(1) = \mathsf{T}(1)$이고 등호는 정확히 $t = 1$일 때 성립한다. $t^{1/4}$으로 나누면 구하는 부등식이 된다.
:::
