---
written_by: Claude
status: reviewed
sources:
  - ref: mathlib4-prime-estimates
    loc: "NumberTheory_Chebyshev.lean:419–430 (psi_eq_theta_add_sum_theta), 630–633 (psi_sub_theta_ge_psi_add_psi_add_psi) — 문제 'ψ − ϑ 와 ϑ(√x)'와 같은 발상(ψ 를 ϑ 와 ϑ(x^{1/n}) 의 합으로 쓰고, ψ − ϑ 를 아래로 누른다)"
  - ref: mathlib4-prime-estimates
    loc: "NumberTheory_Chebyshev.lean:732–754 (theta_eq_primeCounting_mul_log_sub_integral), 918 (pi_le_log4_mul_div) — 문제 '부분합으로 얻는 소수의 개수의 위 어림'과 같은 발상(ϑ 를 소수의 개수와 로그의 차로 쓰고 ϑ ≤ x ln 4 로 소수의 개수를 누른다. mathlib 은 합 대신 적분으로 쓴다)"
  - ref: mathlib4-prime-estimates
    loc: "NumberTheory_Chebyshev.lean:315–319 (choose_dvd_lcmUpto), 517–521 (psi_ge) — 문제 'ψ 로 끼운 중심 이항계수'의 아래 어림 ψ(2n) ≥ n ln 4 − ln(2n) 과 같은 결론(mathlib 은 이항계수가 1, …, n 의 최소공배수를 나눈다는 것으로 얻는다)"
  - ref: villarino-mertens-proof
    loc: "3.5절 'Proof the the Grossehilfsatz 1', Theorem 11 의 증명 (3.5.3)–(3.5.5), pp. 14–15 (math_0504289.txt:771–830) — 문제 'ψ 로 끼운 중심 이항계수'와 같은 발상(ln[x]! − 2 ln[x/2]! 를 단조인 항의 교대 합 χ(x) − χ(x/2) + χ(x/3) − ⋯ 로 쓰고 χ(x) − χ(x/2) 를 위로 누른다)"
added: 2026-12-15
---

:::exercise[뫼비우스 함수로 구한 Λ(30) 과 Λ(27)]
[[von-mangoldt-function|폰 망골트 함수]]의 (3)의 둘째 식
$$
\Lambda(n) = -\sum_{d \mid n} \mu(d) \ln d
$$
로 $\Lambda(30)$과 $\Lambda(27)$을 구하고, 각각 같은 항목의 (1)이 주는 값과 같은지 확인하라.
:::

:::solution
**$n = 30$.** $1$부터 $30$까지의 자연수로 $30$을 나누어 보면 $\operatorname{Div}(30) = \{1, 2, 3, 5, 6, 10, 15, 30\}$이다. [[mobius-function|뫼비우스 함수]]의 (3)에 의해 $\mu(1) = 1$이고 $\mu(2) = \mu(3) = \mu(5) = -1$이다. 뫼비우스 함수의 (2)에 의해 $\mu$는 곱셈적이므로, $\gcd(2, 3) = \gcd(2, 5) = \gcd(3, 5) = \gcd(2, 15) = 1$에서
$$
\begin{aligned}
\mu(6) &= \mu(2)\mu(3) = 1, \\
\mu(10) &= \mu(2)\mu(5) = 1, \\
\mu(15) &= \mu(3)\mu(5) = 1, \\
\mu(30) &= \mu(2)\mu(15) = -1
\end{aligned}
$$
이다. $a = \ln 2$, $b = \ln 3$, $c = \ln 5$로 두면 [[natural-logarithm|자연로그]]의 (1)에 의해 $\ln 1 = 0$이고, [[laws-of-logarithm|로그의 성질]]의 (1)에 의해 $\ln 6 = a + b$, $\ln 10 = a + c$, $\ln 15 = b + c$, $\ln 30 = a + b + c$이다. 따라서
$$
\begin{aligned}
&\sum_{d \mid 30} \mu(d) \ln d \\
&\quad = 0 - a - b - c \\
&\qquad + (a + b) + (a + c) + (b + c) \\
&\qquad - (a + b + c) \\
&\quad = 0
\end{aligned}
$$
이고 $\Lambda(30) = 0$이다. 폰 망골트 함수의 (1)의 (iii)에 의해, 서로 다른 두 소수 $2$와 $3$으로 나누어떨어지는 $30$에서 $\Lambda(30) = 0$이므로 같다.

**$n = 27$.** $27 = 3^3$이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $\operatorname{Div}(27) = \{1, 3, 9, 27\}$이다. 뫼비우스 함수의 (3)에 의해 $\mu(1) = 1$, $\mu(3) = -1$, $\mu(3^2) = \mu(3^3) = 0$이므로
$$
\Lambda(27) = -\bigl(0 - \ln 3 + 0 + 0\bigr) = \ln 3
$$
이다. 폰 망골트 함수의 (1)의 (i)에 의해 $\Lambda(3^3) = \ln 3$이므로 같다.
:::

:::exercise[ϑ 로 쓴 ln p / p 의 합]
1. $N \ge 2$인 모든 정수 $N$에서
   $$
   \begin{aligned}
   \sum_{p \le N} \frac{\ln p}{p} &= \frac{\vartheta(N)}{N} \\
   &\quad + \sum_{n=2}^{N-1} \frac{\vartheta(n)}{n(n+1)}
   \end{aligned}
   $$
   임을 보여라.
2. $N = 7$에서 양변을 각각 $\ln 2$, $\ln 3$, $\ln 5$, $\ln 7$에 유리수를 곱한 것의 합으로 써서 계수가 같음을 확인하라.
:::

:::solution
**1.** [[summation-by-parts-over-primes|소수 위에서 부분합으로 바꾸어 더하기]]의 (1)을 $g(p) = \ln p$, $h(n) = 1/n$에 쓴다. 이때
$$
G(y) = \sum_{p \le y} \ln p = \vartheta(y)
$$
는 [[chebyshev-theta|체비쇼프 함수 ϑ]]의 정의 그대로이고, $g(p)h(p) = \ln p / p$이며
$$
\begin{aligned}
h(n) - h(n+1) &= \frac{1}{n} - \frac{1}{n+1} \\
&= \frac{1}{n(n+1)}
\end{aligned}
$$
이다. 이것을 그 (1)에 넣으면 1의 등식이 된다. $N = 2$이면 오른쪽의 합은 빈 합 $0$이다.

**2.** $\operatorname{Pr}(7) = \{2, 3, 5, 7\}$이므로 왼쪽은
$$
\frac{1}{2}\ln 2 + \frac{1}{3}\ln 3 + \frac{1}{5}\ln 5 + \frac{1}{7}\ln 7
$$
이다. 체비쇼프 함수 ϑ의 (3)으로 한 칸씩 더하면
$$
\begin{aligned}
\vartheta(2) &= \ln 2, \\
\vartheta(3) &= \vartheta(4) = \ln 2 + \ln 3, \\
\vartheta(5) &= \vartheta(6) = \ln 2 + \ln 3 + \ln 5, \\
\vartheta(7) &= \ln 2 + \ln 3 + \ln 5 + \ln 7
\end{aligned}
$$
이다. 오른쪽은
$$
\begin{aligned}
&\frac{\vartheta(7)}{7} + \frac{\vartheta(2)}{6} + \frac{\vartheta(3)}{12} \\
&\quad + \frac{\vartheta(4)}{20} + \frac{\vartheta(5)}{30} + \frac{\vartheta(6)}{42}
\end{aligned}
$$
이다. $\frac{1}{n(n+1)} = \frac{1}{n} - \frac{1}{n+1}$이므로 [[telescoping-sum|망원 합]]의 (3)을 $x_i = -\frac{1}{i}$로 정한 수열에 쓰면 $2 \le j \le 6$에서
$$
\sum_{n=j}^{6} \frac{1}{n(n+1)} = \frac{1}{j} - \frac{1}{7}
$$
이다. 각 로그의 계수를 모으면 다음과 같다.

- $\ln 2$는 $\vartheta(2), \dots, \vartheta(7)$에 모두 들어 있으므로 계수는 $\frac{1}{7} + \bigl(\frac{1}{2} - \frac{1}{7}\bigr) = \frac{1}{2}$이다.
- $\ln 3$은 $\vartheta(3), \dots, \vartheta(7)$에 들어 있으므로 계수는 $\frac{1}{7} + \bigl(\frac{1}{3} - \frac{1}{7}\bigr) = \frac{1}{3}$이다.
- $\ln 5$는 $\vartheta(5), \vartheta(6), \vartheta(7)$에 들어 있으므로 계수는 $\frac{1}{7} + \bigl(\frac{1}{5} - \frac{1}{7}\bigr) = \frac{1}{5}$이다.
- $\ln 7$은 $\vartheta(7)$에만 들어 있으므로 계수는 $\frac{1}{7}$이다.

계수가 왼쪽과 모두 같으므로 양변이 같다. 계수가 $\frac{1}{p}$로 돌아오는 것은 $p$ 이상의 $n$에 걸친 $\frac{1}{n(n+1)}$의 합이 망원 합이기 때문이다.
:::

:::exercise[ψ − ϑ 와 ϑ(√x)]
$x \ge 1$인 모든 실수 $x$에서
$$
\psi(x) - \vartheta(x) \ge \vartheta(\sqrt{x})
$$
이고, 등호는 정확히 $1 \le x < 8$일 때 성립함을 보여라.
:::

:::solution
[[chebyshev-psi|체비쇼프 함수 ψ]]의 (3)에 의해
$$
\psi(x) - \vartheta(x) = \sum_{p \le \sqrt{x}} \bigl(c_p(x) - 1\bigr) \ln p
$$
이고, [[chebyshev-theta|체비쇼프 함수 ϑ]]의 정의에 의해 $\vartheta(\sqrt{x}) = \sum_{p \le \sqrt{x}} \ln p$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)로 빼면
$$
\begin{aligned}
D &= \psi(x) - \vartheta(x) - \vartheta(\sqrt{x}) \\
&= \sum_{p \le \sqrt{x}} \bigl(c_p(x) - 2\bigr) \ln p
\end{aligned}
$$
이다. $p \le \sqrt{x}$이면 [[von-mangoldt-function|폰 망골트 함수]]의 (4)의 (ii)에 의해 $c_p(x) \ge 2$이고, $p \ge 2$이므로 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln p > 0$이다. 따라서 각 항은 $0$ 이상이고, 유한집합 위의 합의 (4)의 (ii)에 의해 $D \ge 0$이다.

먼저 소수 $p$에서 $c_p(x) \ge 3$인 것은 정확히 $p^3 \le x$일 때임을 본다. 폰 망골트 함수의 (4)에 의해 $\{k \in \mathbb{N} : p^k \le x\} = \{1, \dots, c_p(x)\}$이다. $c_p(x) \ge 3$이면 $3$이 오른쪽에 들므로 $p^3 \le x$이고, $p^3 \le x$이면 $3$이 왼쪽에 들므로 $3 \le c_p(x)$이다.

*$1 \le x < 8$일 때.* 모든 소수 $p$에서 $p \ge 2$이므로 $p^3 \ge 8 > x$이고, 위에 의해 $c_p(x) \le 2$이다. $p \le \sqrt{x}$이면 $c_p(x) \ge 2$이기도 하므로 $c_p(x) = 2$이고, $D$의 모든 항이 $0$이어서 $D = 0$이다.

*$x \ge 8$일 때.* $4 \le x$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $2 = \sqrt{4} \le \sqrt{x}$이고, $2 \in \operatorname{Pr}(\sqrt{x})$이다. $2^3 = 8 \le x$이므로 위에 의해 $c_2(x) \ge 3$이고, $p = 2$의 항은 $\ln 2$ 이상이다. 유한집합 위의 합의 (5)의 (ii)로 $p = 2$의 항과 나머지를 나누면, 나머지의 합은 $0$ 이상이므로
$$
D \ge \bigl(c_2(x) - 2\bigr) \ln 2 \ge \ln 2 > 0
$$
이다. 따라서 이때는 등호가 성립하지 않는다.
:::

:::exercise[부분합으로 얻는 소수의 개수의 위 어림]
$N \ge 2$인 모든 정수 $N$에서
$$
|\operatorname{Pr}(N)| < \frac{(1 + \ln 4)\, N}{\ln N}
$$
임을 보여라. [[chebyshev-bounds-for-primes|소수의 개수에 대한 체비쇼프 어림]]의 (3)의 상수 $6$과 비교하면 $1 + \ln 4 < 3$이다.
:::

:::solution
[[summation-by-parts-over-primes|소수 위에서 부분합으로 바꾸어 더하기]]의 (2)를 $h(n) = \ln n$에 쓰면, 왼쪽 $\sum_{p \le N} \ln p$는 [[chebyshev-theta|체비쇼프 함수 ϑ]]의 정의에 의해 $\vartheta(N)$이므로
$$
\begin{aligned}
\vartheta(N) &= |\operatorname{Pr}(N)| \ln N \\
&\quad - \sum_{n=2}^{N-1} |\operatorname{Pr}(n)| \\
&\qquad\quad \cdot \bigl(\ln(n+1) - \ln n\bigr)
\end{aligned}
$$
이다. 곧
$$
\begin{aligned}
|\operatorname{Pr}(N)| \ln N &= \vartheta(N) \\
&\quad + \sum_{n=2}^{N-1} t_n
\end{aligned}
$$
이고, 여기서 $t_n = |\operatorname{Pr}(n)| \bigl(\ln(n+1) - \ln n\bigr)$이다.

$2 \le n \le N - 1$이라 하자. [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (5)에 의해 $0 < \ln(n+1) - \ln n < \frac{1}{n}$이고, [[prime-counting|x 이하인 소수의 집합과 개수]]의 (1)의 (iii)에 의해 $0 \le |\operatorname{Pr}(n)| \le n - 1$이다. 따라서
$$
t_n \le (n - 1) \cdot \frac{1}{n} < 1
$$
이다. 항이 $N - 2$개이므로 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (3)과 (2)에 의해 $\sum_{n=2}^{N-1} t_n \le N - 2$이다($N = 2$이면 빈 합 $0$이다). 체비쇼프 함수 ϑ의 (5)의 (ii)에 의해 $\vartheta(N) < N \ln 4$이므로
$$
\begin{aligned}
|\operatorname{Pr}(N)| \ln N &\le \vartheta(N) + N - 2 \\
&< N \ln 4 + N
\end{aligned}
$$
이다. $N > 1$이므로 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln N > 0$이고, 양변을 $\ln N$으로 나누면 원하는 부등식이 된다.

끝으로 자연로그의 (6)에 의해 $\ln 2 < 1$이고 [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\ln 4 = 2 \ln 2 < 2$이므로 $1 + \ln 4 < 3 < 6$이다.
:::

:::exercise[ψ 로 끼운 중심 이항계수]
$n$을 자연수라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   \psi(2n) - \psi(n) &\le \ln C(2n, n) \\
   &\le \psi(2n)
   \end{aligned}
   $$
2. $n \ln 4 - \ln(2n) \le \psi(2n)$이고 $\psi(2n) - \psi(n) \le n \ln 4$임을 보여라.
3. $0$ 이상인 모든 정수 $k$에서 $\psi(2^k) \le (2^k - 1) \ln 4$임을 보여라.

힌트: 1은 [[chebyshev-identity|체비쇼프 항등식]]의 (3)을 $x = 2n$과 $x = n$에 쓴다.
:::

:::solution
**보조 사실.** $(b_k)$를 실수의 수열이라 하면 모든 자연수 $m$에서
$$
\sum_{k=1}^{2m} b_k = \sum_{j=1}^{m} (b_{2j-1} + b_{2j})
$$
이고
$$
\begin{aligned}
&\sum_{j=1}^{m} (b_{2j-1} - b_{2j}) \\
&\quad = b_1 - b_{2m} - \sum_{j=1}^{m-1} (b_{2j} - b_{2j+1})
\end{aligned}
$$
이다. $m$에 대한 귀납법으로 보인다. $m = 1$이면 첫 식의 양변은 $b_1 + b_2$이고, 둘째 식의 오른쪽 합은 빈 합 $0$이어서([[finite-sum-of-reals|실수의 유한 합]]의 (2)) 양변이 $b_1 - b_2$이다. $m$에서 성립하면, 실수의 유한 합의 (3)으로 끝항을 떼어
$$
\sum_{k=1}^{2m+2} b_k = \sum_{k=1}^{2m} b_k + b_{2m+1} + b_{2m+2}
$$
이므로 첫 식이 $m + 1$에서 성립한다. 둘째 식은 왼쪽에 $b_{2m+1} - b_{2m+2}$가 더해지고, 오른쪽은
$$
\begin{aligned}
&b_1 - b_{2m+2} - \sum_{j=1}^{m} (b_{2j} - b_{2j+1}) \\
&\quad = \Bigl(b_1 - b_{2m} - \sum_{j=1}^{m-1} (b_{2j} - b_{2j+1})\Bigr) \\
&\qquad + b_{2m} - b_{2m+2} - (b_{2m} - b_{2m+1})
\end{aligned}
$$
에서 바뀐 몫이 $b_{2m+1} - b_{2m+2}$이므로 $m + 1$에서도 성립한다.

**1.** 자연수 $k$에 대하여 $b_k = \psi(2n/k)$로 둔다. $2n \ge 2$는 정수이므로 [[floor-function|바닥 함수]]의 (3)에 의해 $\lfloor 2n \rfloor = 2n$이고, 체비쇼프 항등식의 (3)을 $x = 2n$에 쓰면
$$
\ln (2n)! = \sum_{k=1}^{2n} b_k
$$
이다. $x = n$에 쓰면, $\frac{2n}{2j} = \frac{n}{j}$이므로
$$
\ln n! = \sum_{j=1}^{n} \psi\Bigl(\frac{n}{j}\Bigr) = \sum_{j=1}^{n} b_{2j}
$$
이다. 보조 사실의 첫 식($m = n$)과 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1)에 의해
$$
\ln (2n)! - 2 \ln n! = \sum_{j=1}^{n} (b_{2j-1} - b_{2j})
$$
이다. 한편 $2n \ge 2$이고 $1 \le n \le 2n - 1$이므로 [[binomial-coefficient|이항계수]]의 (6)에 의해 $n! \cdot n! \cdot C(2n, n) = (2n)!$이고, 세 수는 모두 자연수이므로(이항계수의 (2)) [[laws-of-logarithm|로그의 성질]]의 (1)에 의해 $2 \ln n! + \ln C(2n, n) = \ln (2n)!$이다. 따라서
$$
\ln C(2n, n) = \sum_{j=1}^{n} (b_{2j-1} - b_{2j})
$$
이다.

$k < k'$이면 $\frac{2n}{k'} < \frac{2n}{k}$이므로 [[chebyshev-psi|체비쇼프 함수 ψ]]의 (2)에 의해 $b_{k'} \le b_k$이다. 따라서 모든 $j$에서 $b_{2j-1} - b_{2j} \ge 0$이고 $b_{2j} - b_{2j+1} \ge 0$이다.

- *아래.* 첫 항 $j = 1$을 떼고 나머지가 $0$ 이상이므로(유한 합의 선형성과 부등식의 (6)) $\ln C(2n, n) \ge b_1 - b_2 = \psi(2n) - \psi(n)$이다.
- *위.* 보조 사실의 둘째 식($m = n$)에서 빼는 합이 $0$ 이상이므로 $\ln C(2n, n) \le b_1 - b_{2n} = \psi(2n) - \psi(1)$이고, 체비쇼프 함수 ψ의 (1)에 의해 $\psi(1) = 0$이다.

**2.** [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 (6)에 의해
$$
\begin{aligned}
n \ln 4 - \ln(2n) &\le \ln C(2n, n) \\
&\le n \ln 4
\end{aligned}
$$
이다. 왼쪽 부등식과 1의 위 어림을 이으면 $n \ln 4 - \ln(2n) \le \psi(2n)$이고, 오른쪽 부등식과 1의 아래 어림을 이으면 $\psi(2n) - \psi(n) \le n \ln 4$이다.

**3.** $k$에 대한 귀납법이다. $k = 0$이면 $2^0 = 1$이고 $\psi(1) = 0 = (1 - 1) \ln 4$이다. $k$에서 성립하면, 2를 자연수 $n = 2^k$에 쓰고 $2 \cdot 2^k = 2^{k+1}$이므로
$$
\begin{aligned}
\psi(2^{k+1}) &\le \psi(2^k) + 2^k \ln 4 \\
&\le (2^k - 1) \ln 4 + 2^k \ln 4 \\
&= (2^{k+1} - 1) \ln 4
\end{aligned}
$$
이다.
:::

:::exercise[ψ 를 ϑ 로 바꾼 체비쇼프 항등식]
$x \ge 1$인 실수 $x$와 $N = \lfloor x \rfloor$에 대하여
$$
\sum_{n=1}^{N} \vartheta\Bigl(\frac{x}{n}\Bigr) \le \ln N!
$$
이고, 등호는 정확히 $1 \le x < 4$일 때 성립함을 보여라. 따라서 [[chebyshev-identity|체비쇼프 항등식]]의 (3)에서 $\psi$를 $\vartheta$로 바꾸면 $x \ge 4$에서 거짓이다. $x = 4$에서 양변을 구하라.
:::

:::solution
체비쇼프 항등식의 (3)에 의해 $\ln N! = \sum_{n=1}^{N} \psi(x/n)$이고, [[chebyshev-psi|체비쇼프 함수 ψ]]의 (4)에 의해 모든 실수 $y$에서 $\vartheta(y) \le \psi(y)$이다. [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (3)에 의해 부등식이 성립한다. 같은 항목의 (7)에 의해, 어느 한 $n$에서라도 $\vartheta(x/n) < \psi(x/n)$이면 부등식은 진짜 부등식이고, 모든 $n$에서 $\vartheta(x/n) = \psi(x/n)$이면 등호이다.

*$1 \le x < 4$일 때.* $1 \le n \le N$이면 $y = x/n$은 $0 < y \le x < 4$이다.

- $y < 1$이면 체비쇼프 함수 ψ의 (1)과 [[chebyshev-theta|체비쇼프 함수 ϑ]]의 (1)에 의해 $\psi(y) = 0 = \vartheta(y)$이다.
- $1 \le y < 4$이면 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{y} < \sqrt{4} = 2$이고, [[prime-counting|x 이하인 소수의 집합과 개수]]의 (1)의 (ii)에 의해 $\operatorname{Pr}(\sqrt{y}) = \emptyset$이다. 체비쇼프 함수 ψ의 (4)에 의해 $0 \le \psi(y) - \vartheta(y) \le |\operatorname{Pr}(\sqrt{y})| \ln y = 0$이다.

따라서 모든 항에서 $\vartheta(x/n) = \psi(x/n)$이고 등호가 성립한다.

*$x \ge 4$일 때.* $n = 1$의 항을 본다. 문제 3에 의해 $\psi(x) - \vartheta(x) \ge \vartheta(\sqrt{x})$이다. 제곱근의 존재의 (2)에 의해 $\sqrt{x} \ge 2$이므로 체비쇼프 함수 ϑ의 (2)에 의해 $\vartheta(\sqrt{x}) \ge \vartheta(2) = \ln 2 > 0$이다. 따라서 $\vartheta(x) < \psi(x)$이고 부등식은 진짜 부등식이다.

*$x = 4$.* $N = 4$이고 $\vartheta(4) = \ln 2 + \ln 3$, $\vartheta(2) = \ln 2$, $\vartheta(4/3) = \vartheta(1) = 0$이므로 왼쪽은 [[laws-of-logarithm|로그의 성질]]의 (1)에 의해 $2\ln 2 + \ln 3 = \ln 12$이다. 오른쪽은 $\ln 4! = \ln 24$이다. 차 $\ln 2$는 체비쇼프 함수 ψ의 (3)에서 $p = 2$의 항 $\bigl(c_2(4) - 1\bigr) \ln 2 = \ln 2$이다.
:::
