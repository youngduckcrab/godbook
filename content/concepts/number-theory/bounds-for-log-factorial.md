---
title: 계승의 로그의 어림
title_en: Bounds for the Logarithm of a Factorial
aliases: [ln n! 의 어림, log factorial bounds, 계승의 어림, elementary Stirling bounds]
kind: theorem
field: number-theory
msc: ["05A10", "26D15"]
level: undergrad
summary: 자연수 n 에 대하여 ln n! = ln 1 + ln 2 + ⋯ + ln n 이고, n ln n − n + 1 ≤ ln n! ≤ n ln n − n + 1 + ln n 이며, 특히 ln n! ≤ n ln n 이다. 증명은 차 (n + 1) ln(n + 1) − n ln n − ln(n + 1) = n ln(1 + 1/n) 을 1 − 1/(n + 1) 과 1 사이에 끼우는 것이다.
requires: [prime-number, well-ordering-principle, even-and-odd, mathematical-induction, factorial, real-number-arithmetic, real-order-axioms, order-properties-of-reals, finite-sum-of-reals, natural-logarithm, laws-of-logarithm]
proof: full
sources:
  - ref: villarino-mertens-proof
    loc: 3.2절 Euler-Maclurin and Stirling, Theorem 8 (Stirling's Formula), (3.2.2), (3.2.4) (p.9)
    checked: original
    note: "출처는 메르텐스의 증명에 쓰려고 스털링 공식을 증명 없이 인용한다(증명은 출처의 참고문헌 [10] 에 미룬다). (3.2.4) 는 n ≥ 5 인 정수에서 ln(n!) = n ln n − n + (1/2) ln n + ln √(2π) + λ/(12n), |λ| < 1 이다(p.9). 이 항목은 스털링 공식을 쓰지 않고 n ln n − n 과의 차를 1 과 ln n + 1 사이에 끼우는 거친 어림만 증명한다. 출처의 식에서 그 차는 (1/2) ln n + ln √(2π) + λ/(12n) 이고, 이 항목의 (2)는 그 차가 1 이상 ln n + 1 이하라는 것을 모든 자연수 n 에서 말한다. 같은 Theorem 8 의 (3.2.2)는 실수 x ⩾ 4 에서 ln(1 · 2 ⋯ [x]) < x ln x + (1/2) ln x − x + ln √(2π) + 1/(12x) 라는 위 어림이고, (2)의 둘째 부등식과 같은 꼴의 위 어림이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
계승 $n!$은 [[factorial|계승]]의 것이고, (K7)에 의해 정수 $n!$은 양의 실수이다. $\ln$은 [[natural-logarithm|자연로그]]의 것이고, 실수의 유한 합 $\sum_{k=1}^{n}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

다음이 성립한다. 아래에서 $n$은 자연수이다.

1. (합으로 쓰기) $\ln (n + 1)! = \ln n! + \ln(n + 1)$이고
   $$
   \ln n! = \sum_{k=1}^{n} \ln k
   $$
   이다.
2. (두 쪽 어림)
   $$
   \begin{aligned}
   \ln n! &\ge n \ln n - n + 1, \\
   \ln n! &\le n \ln n - n + 1 + \ln n
   \end{aligned}
   $$
   이다. $n = 1$이면 세 수가 모두 $0$이다.
3. (위 어림) $\ln n! \le n \ln n$이다. 등호는 정확히 $n = 1$일 때이다.
:::

:::english
The factorial $n!$ is as in the entry on the factorial, and by (K7) the integer $n!$ is a positive real number. $\ln$ is as in the entry on the natural logarithm, and the finite sum of reals $\sum_{k=1}^{n}$ is as in the entry on finite sums of reals.

The following hold. Below, $n$ is a natural number.

1. (As a sum) $\ln (n + 1)! = \ln n! + \ln(n + 1)$, and
   $$
   \ln n! = \sum_{k=1}^{n} \ln k.
   $$
2. (Two-sided bounds)
   $$
   \begin{aligned}
   \ln n! &\ge n \ln n - n + 1, \\
   \ln n! &\le n \ln n - n + 1 + \ln n.
   \end{aligned}
   $$
   If $n = 1$, all three numbers are $0$.
3. (Upper bound) $\ln n! \le n \ln n$, with equality exactly when $n = 1$.
:::

## 직관

$\ln n! = \ln 1 + \ln 2 + \cdots + \ln n$은 높이가 $\ln k$인 막대 $n$개의 넓이와 같고, 곡선 $y = \ln t$ 아래의 넓이 $\int_1^n \ln t\,dt = n \ln n - n + 1$과 견줄 수 있습니다. 막대의 오른쪽 끝을 곡선에 맞추면 막대가 곡선 위로 튀어나오고, 튀어나온 조각들의 넓이를 모두 더해도 $\ln n$을 넘지 않습니다. 이 항목은 적분 대신, $n$을 $1$ 늘릴 때 $n \ln n - \ln n!$이 얼마나 느는지를 $\ln$의 어림으로 재어 같은 결과를 얻습니다. 그 증가량 $n \ln(1 + 1/n)$은 $1$보다 작고 $1 - \tfrac{1}{n+1}$ 이상입니다.

## 증명

:::idea
$D_n = n \ln n - \ln n!$로 두면 $D_1 = 0$이고 $D_{n+1} - D_n = n \ln \dfrac{n+1}{n}$이다. 자연로그의 어림 $1 - x^{-1} \le \ln x \le x - 1$을 $x = \dfrac{n+1}{n}$에 쓰면 이 차는 $1 - \dfrac{1}{n+1}$ 이상 $1$ 이하이므로, $D_n$은 $n - 1$ 이하이고 $n - 1 - \left(\tfrac{1}{2} + \cdots + \tfrac{1}{n}\right)$ 이상이다. 뒤의 합은 $\ln n$ 이하이다.
:::

:::hint
$\dfrac{1}{2} + \cdots + \dfrac{1}{n} \le \ln n$은 $\dfrac{1}{k} \le \ln k - \ln(k - 1)$($k \ge 2$)을 더한 것입니다. 이것도 같은 어림을 $x = \dfrac{k}{k-1}$에 쓰면 나옵니다.
:::

:::proof
정수의 부등식은 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)로 다루고, [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 실수의 부등식으로 읽는다. 실수의 순서는 그 항목의 번호를 "순서의"로 인용한다. 자연수 $n$은 양의 실수이고 $0 < n^{-1}$이다(순서의 (10)).

**(1)** [[factorial|계승]]의 (1)에 의해 $(n + 1)! = n! \cdot (n + 1)$이고, (K7)에 의해 이것은 실수의 곱이다. [[laws-of-logarithm|로그의 법칙]]의 (1)에 의해 $\ln (n + 1)! = \ln n! + \ln(n + 1)$이다. 합의 식은 $n$에 대한 [[mathematical-induction|수학적 귀납법]]이다. $n = 1$이면 $1! = 1$이고 [[natural-logarithm|자연로그]]의 (1)과 [[finite-sum-of-reals|실수의 유한 합]]의 (2)에 의해 양변이 $\ln 1 = 0$이다. $n$에서 성립하면 실수의 유한 합의 (3)과 방금 보인 식에 의해 $n + 1$에서도 성립한다.

**보조 부등식.** $m$이 자연수이면
$$
\frac{1}{m + 1} \le \ln(m + 1) - \ln m \le \frac{1}{m}
$$
이다. 실제로 $x = (m + 1)m^{-1}$은 양수이고 $x - 1 = m^{-1}$, $x^{-1} = m(m + 1)^{-1}$, $1 - x^{-1} = (m + 1)^{-1}$이다. 자연로그의 (6)에 의해 $1 - x^{-1} \le \ln x \le x - 1$이고, 로그의 법칙의 (2)에 의해 $\ln x = \ln(m + 1) - \ln m$이다.

**(2)** 자연수 $n$에 대하여 $D_n = n \ln n - \ln n!$, $h_n = \sum_{k=1}^{n} \dfrac{1}{k}$로 두자. $n$에 대한 귀납법으로 다음 세 부등식을 함께 보인다.
$$
\begin{aligned}
&D_n \le n - 1, \qquad h_n - 1 \le \ln n, \\
&n - h_n \le D_n
\end{aligned}
$$
$n = 1$이면 $1! = 1$, $\ln 1 = 0$이므로 $D_1 = 0$이고, 실수의 유한 합의 (2)에 의해 $h_1 = 1$이어서 세 부등식이 모두 $0 \le 0$꼴로 성립한다.

$n$에서 세 부등식이 성립한다고 하자. (1)과 [[real-number-arithmetic|실수의 계산 법칙]]에 의해
$$
\begin{aligned}
D_{n+1} - D_n &= (n + 1)\ln(n + 1) \\
&\quad - n \ln n - \ln(n + 1) \\
&= n \bigl( \ln(n + 1) - \ln n \bigr)
\end{aligned}
$$
이다. 보조 부등식을 $m = n$에 쓰고 양변에 $0 < n$을 곱하면(순서의 (4)의 (iii))
$$
\begin{aligned}
1 - \frac{1}{n + 1} &= \frac{n}{n + 1} \\
&\le D_{n+1} - D_n \le 1
\end{aligned}
$$
이다. 따라서 $D_{n+1} \le (n - 1) + 1 = n$이다. 또 실수의 유한 합의 (3)에 의해 $h_{n+1} = h_n + \dfrac{1}{n+1}$이므로
$$
\begin{aligned}
D_{n+1} &\ge (n - h_n) + 1 - \frac{1}{n+1} \\
&= (n + 1) - h_{n+1}
\end{aligned}
$$
이다. 마지막으로 보조 부등식의 첫 부등식을 $m = n$에 쓰면
$$
\begin{aligned}
h_{n+1} - 1 &= (h_n - 1) + \frac{1}{n+1} \\
&\le \ln n + \bigl( \ln(n+1) - \ln n \bigr) \\
&= \ln(n + 1)
\end{aligned}
$$
이다(순서의 (2)의 (iii)). 따라서 $n + 1$에서도 세 부등식이 성립한다.

$D_n \le n - 1$을 옮기면 $n \ln n - n + 1 \le \ln n!$이다. $n - h_n \le D_n$과 $h_n \le 1 + \ln n$에서 $n - 1 - \ln n \le n - h_n \le D_n$이고, 옮기면 $\ln n! \le n \ln n - n + 1 + \ln n$이다. $n = 1$이면 $\ln 1! = 0$이고 $1 \cdot \ln 1 - 1 + 1 = 0$, $0 + \ln 1 = 0$이다.

**(3)** 자연로그의 (6)에 의해 $\ln n \le n - 1$이므로 $-n + 1 + \ln n \le 0$이고, (2)의 오른쪽 부등식에서 $\ln n! \le n \ln n$이다. $n = 1$이면 양변이 $0$이다. $n \ge 2$이면 $n \ne 1$이므로 자연로그의 (6)에 의해 $\ln n < n - 1$이고, 같은 계산으로 $\ln n! < n \ln n$이다.
:::

## 예시와 반례

:::example[n = 10 에서 세 수]
$\ln 10! = \ln 3628800 \approx 15.104$입니다. $\ln 10 \approx 2.3026$이므로 왼쪽 어림은 $10 \ln 10 - 9 \approx 14.026$, 오른쪽 어림은 $14.026 + 2.303 \approx 16.328$이고, (3)의 위 어림은 $10 \ln 10 \approx 23.026$입니다. $\ln 10!$은 (2)의 두 어림의 가운데쯤에 있고, (3)의 위 어림은 그보다 꽤 큽니다.
:::

:::example[n = 2 와 n = 3]
$n = 2$이면 $\ln 2! = \ln 2 \approx 0.693$이고 (2)의 두 어림은 $2 \ln 2 - 1 \approx 0.386$과 $0.386 + 0.693 \approx 1.079$입니다. $n = 3$이면 $\ln 6 \approx 1.792$이고 두 어림은 $3 \ln 3 - 2 \approx 1.296$과 $1.296 + 1.099 \approx 2.394$입니다. 어느 쪽도 등호가 아닙니다.
:::

:::counterexample[위 어림을 n ln n − n 으로 바꾸면]
(2)의 왼쪽에서 $+1$을 뺀 $n \ln n - n \le \ln n!$은 맞지만, 거꾸로 $\ln n! \le n \ln n - n$은 모든 자연수에서 거짓입니다. (2)의 왼쪽 부등식에 의해 $\ln n! \ge n \ln n - n + 1 > n \ln n - n$이기 때문입니다. $n = 1$이면 $\ln 1! = 0 > -1$입니다. 그래서 위 어림에는 $n \ln n - n$에 무엇인가 더한 꼴이 필요하고, (2)는 그것을 $1 + \ln n$으로 줍니다.
:::

## 확인 질문

:::check[(1)의 합의 식으로 $\ln 4!$을 쓰면?]
$\ln 4! = \ln 1 + \ln 2 + \ln 3 + \ln 4 = 0 + \ln 2 + \ln 3 + 2 \ln 2 = 3 \ln 2 + \ln 3 = \ln 24$입니다. 마지막 등식은 로그의 법칙으로 $\ln(2^3 \cdot 3)$을 펼친 것과 같습니다.
:::

:::check[(2)의 두 어림의 차는 얼마인가?]
오른쪽에서 왼쪽을 빼면 $\ln n$입니다. 그래서 (2)는 $\ln n!$을 길이 $\ln n$인 구간 안에 넣습니다. $n$이 커지면 이 길이도 커지지만, $n \ln n$에 비하면 작습니다.
:::
