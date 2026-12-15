---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-15
---

:::exercise[N = 7 로 끼운 상수 H]
[[mertens-product-theorem|메르텐스의 곱 정리]]의 (2)를 $N = 7$에 써서
$$
\begin{aligned}
\ln \frac{35}{8} - \frac{247}{210} &\le H \\
&\le \ln \frac{35}{8} - \frac{31}{30}
\end{aligned}
$$
임을 보여라. 여기서 $H$는 그 항목의 (2)의 실수이다.
:::

:::solution
메르텐스의 곱 정리의 $h_p = -\ln(1 - 1/p) - 1/p$에 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)을 쓰면
$$
\begin{aligned}
\sum_{p \le 7} h_p &= -\sum_{p \le 7} \ln\Bigl(1 - \frac{1}{p}\Bigr) \\
&\quad - \sum_{p \le 7} \frac{1}{p}
\end{aligned}
$$
이다. [[euler-product-inequality|오일러 곱의 부등식]]의 재귀로 $E_N = \prod_{p \le N}(1 - 1/p)$를 차례로 구하면 $E_1 = 1$, $E_2 = \frac{1}{2}$, $E_3 = E_4 = \frac{1}{3}$, $E_5 = E_6 = \frac{4}{15}$, $E_7 = \frac{4}{15} \cdot \frac{6}{7} = \frac{8}{35}$이다. 오일러 곱의 부등식의 (2)와 [[laws-of-logarithm|로그의 성질]]의 (2)에 의해
$$
-\sum_{p \le 7} \ln\Bigl(1 - \frac{1}{p}\Bigr) = -\ln \frac{8}{35} = \ln \frac{35}{8}
$$
이다. 또 $\operatorname{Pr}(7) = \{2, 3, 5, 7\}$이므로
$$
\sum_{p \le 7} \frac{1}{p} = \frac{105 + 70 + 42 + 30}{210} = \frac{247}{210}
$$
이다. 메르텐스의 곱 정리의 (2)에 의해 $\sum_{p \le 7} h_p \le H \le \sum_{p \le 7} h_p + \frac{1}{7}$이고, $\frac{1}{7} = \frac{30}{210}$, $\frac{247 - 30}{210} = \frac{217}{210} = \frac{31}{30}$이므로 원하는 부등식이 된다.

계산하면 아래 끝은 약 $0.2997$, 위 끝은 약 $0.4426$이다.
:::

:::exercise[q_n 이 1 보다 큰 n]
정수 $n \ge 2$에 대하여 [[chebyshev-conditional-prime-number-theorem|체비쇼프의 조건부 정리]]에서처럼
$$
q_n = \frac{|\operatorname{Pr}(n)| \ln n}{n}
$$
으로 두자. $q_{27} = \ln 3$이고 $q_{30} = \frac{1}{3}\ln 30$이며, 둘 다 $1$보다 큼을 보여라.
:::

:::solution
$2$부터 $27$까지의 자연수 가운데 소수는 $2, 3, 5, 7, 11, 13, 17, 19, 23$이므로 $|\operatorname{Pr}(27)| = 9$이다. [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\ln 27 = 3 \ln 3$이므로
$$
q_{27} = \frac{9 \cdot 3 \ln 3}{27} = \ln 3
$$
이다. [[real-power|양수의 실수 거듭제곱]]의 (8)에 의해 $e < 3$이고 (5)에 의해 $\ln e = 1$이므로, [[natural-logarithm|자연로그]]의 (3)에 의해 $1 = \ln e < \ln 3$이다. 따라서 $q_{27} > 1$이다.

$28$부터 $30$까지에서 소수는 $29$뿐이므로 $|\operatorname{Pr}(30)| = 10$이고 $q_{30} = \frac{10 \ln 30}{30} = \frac{1}{3} \ln 30$이다. 자연로그의 (3)에 의해 $\ln 30 > \ln 27 = 3 \ln 3 > 3$이므로 $q_{30} > 1$이다.

체비쇼프의 조건부 정리의 (2)는 $q_n$이 수렴한다면 극한이 $1$이라는 것이고, $1$보다 큰 항이 있는 것과 어긋나지 않는다.
:::

:::exercise[곱 정리의 상수의 위 어림]
정수 $N \ge 2$에 대하여 $Q_N = \prod_{p \le N}(1 - 1/p) \cdot \ln N$으로 두자.

1. 모든 정수 $N \ge 2$에서 $Q_N < 1$임을 보여라.
2. [[mertens-product-theorem|메르텐스의 곱 정리]]의 (4)의 상수 $c$가 $c \le 1$을 만족하고, [[mertens-second-theorem|메르텐스의 제2 정리]]의 (3)의 상수 $B$가 $B \ge -1$을 만족함을 보여라.
:::

:::solution
**1.** $E_N = \prod_{p \le N}(1 - 1/p)$로 쓰면 [[euler-product-inequality|오일러 곱의 부등식]]의 (1)에 의해 $E_N > 0$이다. 같은 항목의 (3)과 (4)의 (i)에 의해
$$
\ln(N + 1) \le \sum_{n=1}^{N} \frac{1}{n} \le E_N^{-1}
$$
이고, 양변에 양수 $E_N$을 곱하면 $E_N \ln(N + 1) \le 1$이다. [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln N < \ln(N + 1)$이므로
$$
Q_N = E_N \ln N < E_N \ln(N + 1) \le 1
$$
이다.

**2.** 메르텐스의 곱 정리의 (5)에 의해 $n \ge 2$에서 정해진 항 $Q_n$을 1부터 다시 번호 붙인 수열은 $c$로 수렴한다. 1에 의해 이 수열의 모든 항이 $1$보다 작으므로 [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $c \le 1$이다.

메르텐스의 곱 정리의 (4)에 의해 $c = \exp(-B - H)$이고, [[exponential-function|지수함수]]의 (1)에 의해 $\exp(0) = 1$이다. $\exp(-B - H) \le \exp(0)$이므로 지수함수의 (2)에 의해 $-B - H \le 0$, 곧 $B \ge -H$이다. 메르텐스의 곱 정리의 (2)에 의해 $H \le 1$이므로 $B \ge -1$이다.
:::

:::exercise[메르텐스의 제1 정리로 찾는 N 과 128N 사이의 소수]
[[bertrand-postulate|베르트랑 공준]]을 쓰지 않고, [[mertens-first-theorem|메르텐스의 제1 정리]]의 (3)으로 다음을 보여라. $N \ge 2$인 모든 정수 $N$에 대하여 $N < p \le 128N$인 소수 $p$가 있다.
:::

:::solution
메르텐스의 제1 정리에서처럼 정수 $M \ge 2$에 대하여 $A(M) = \sum_{p \le M} \ln p / p$로 두자. [[prime-counting|x 이하인 소수의 집합과 개수]]의 (5)의 (ii)에 의해
$$
\sum_{N < p \le 128N} \frac{\ln p}{p} = A(128N) - A(N)
$$
이다. 메르텐스의 제1 정리의 (3)을 $128N$과 $N$에 쓰면
$$
\begin{aligned}
A(128N) &> \ln(128N) - 2 - \ln 2, \\
A(N) &< \ln N + \ln 4
\end{aligned}
$$
이다. [[laws-of-logarithm|로그의 성질]]의 (1)과 (3)에 의해 $\ln(128N) = 7 \ln 2 + \ln N$이고 $\ln 4 = 2 \ln 2$이므로
$$
\begin{aligned}
&A(128N) - A(N) \\
&\quad > 7 \ln 2 - 2 - \ln 2 - 2\ln 2 \\
&\quad = 4 \ln 2 - 2
\end{aligned}
$$
이다. [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln 2 > \frac{1}{2}$이므로 이 수는 $0$보다 크다.

$N < p \le 128N$인 소수가 없다면, x 이하인 소수의 집합과 개수의 (5)의 (i)에 의해 $\operatorname{Pr}(128N) - \operatorname{Pr}(N) = \emptyset$이고 [[sum-over-a-finite-set|유한집합 위의 합]]의 (1)의 (ii)에 의해 왼쪽 합은 $0$이다. 이것은 위의 $0$보다 크다는 것과 어긋난다.
:::

:::exercise[N 에서 N² 까지의 소수의 역수의 합]
정수 $N \ge 2$에 대하여 다음을 보여라.

1. 다음 부등식이 성립한다.
   $$
   \Bigl| \sum_{N < p \le N^2} \frac{1}{p} - \ln 2 \Bigr| < \frac{12}{\ln N}
   $$
2. $n \ge 2$에서 정해진 항 $\sum_{n < p \le n^2} \frac{1}{p}$를 1부터 다시 번호 붙인 수열은 $\ln 2$로 수렴한다.
3. 다음과 같이 두면
   $$
   t_N = \frac{\prod_{p \le N^2}(1 - 1/p)}{\prod_{p \le N}(1 - 1/p)}
   $$
   $|\ln t_N + \ln 2| < \dfrac{27}{2 \ln N}$이고, $n \ge 2$에서 정해진 항 $t_n$을 1부터 다시 번호 붙인 수열은 $\frac{1}{2}$로 수렴한다.
:::

:::solution
$S(M) = \sum_{p \le M} 1/p$로 두고, $B$는 [[mertens-second-theorem|메르텐스의 제2 정리]]의 (3)의 실수이다. $N \ge 2$이면 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln N > 0$이고, [[laws-of-logarithm|로그의 성질]]의 (3)과 (1)에 의해
$$
\begin{aligned}
\ln N^2 &= 2 \ln N, \\
\ln \ln N^2 &= \ln 2 + \ln \ln N
\end{aligned}
$$
이다.

**1.** [[prime-counting|x 이하인 소수의 집합과 개수]]의 (5)의 (ii)에 의해 왼쪽 합은 $S(N^2) - S(N)$이다. 위의 식으로
$$
\begin{aligned}
&S(N^2) - S(N) - \ln 2 \\
&\quad = \bigl(S(N^2) - \ln \ln N^2 - B\bigr) \\
&\qquad - \bigl(S(N) - \ln \ln N - B\bigr)
\end{aligned}
$$
이다. 메르텐스의 제2 정리의 (4)를 $N^2 \ge 2$와 $N$에 쓰고 [[triangle-inequality|삼각부등식]]의 (3)을 쓰면 절댓값은
$$
\begin{aligned}
\frac{8}{\ln N^2} + \frac{8}{\ln N} &= \frac{4}{\ln N} + \frac{8}{\ln N} \\
&= \frac{12}{\ln N}
\end{aligned}
$$
보다 작다.

**2.** $\varepsilon > 0$이라 하자. 로그의 성질의 (5)에 의해 양의 실수 $K$가 있어 $K < x$인 모든 양수 $x$에서 $\frac{12}{\varepsilon} < \ln x$이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K < M$이고 $2 \le M$인 자연수 $M$이 있다. $N \ge M$이면 $K < N$이므로 $\frac{12}{\ln N} < \varepsilon$이고, 1에 의해 $\bigl| S(N^2) - S(N) - \ln 2 \bigr| < \varepsilon$이다. [[limit-of-sequence|수열의 극한]]의 정의에 의해 수열은 $\ln 2$로 수렴한다.

**3.** $Q_M = \prod_{p \le M}(1 - 1/p) \cdot \ln M$으로 두면, 두 곱은 양수이므로([[euler-product-inequality|오일러 곱의 부등식]]의 (1))
$$
t_N = \frac{Q_{N^2} / \ln N^2}{Q_N / \ln N} = \frac{Q_{N^2}}{2\, Q_N}
$$
이다. 로그의 성질의 (1)과 (2)에 의해 $\ln t_N = \ln Q_{N^2} - \ln 2 - \ln Q_N$이므로, [[mertens-product-theorem|메르텐스의 곱 정리]]의 (2)의 $H$에 대하여
$$
\begin{aligned}
\ln t_N + \ln 2 &= \bigl(\ln Q_{N^2} + B + H\bigr) \\
&\quad - \bigl(\ln Q_N + B + H\bigr)
\end{aligned}
$$
이다. 메르텐스의 곱 정리의 (3)을 $N^2$과 $N$에 쓰고 삼각부등식의 (3)을 쓰면 절댓값은
$$
\frac{9}{2 \ln N} + \frac{9}{\ln N} = \frac{27}{2 \ln N}
$$
보다 작다.

극한을 보자. [[exponential-function|지수함수]]의 (1)과 로그의 성질의 (2)에 의해 $\exp(-\ln 2) = \exp(\ln \frac{1}{2}) = \frac{1}{2}$이고 $\exp(\ln t_N) = t_N$이다. $\varepsilon > 0$이라 하자. 지수함수의 (2)에 의해 $\exp$는 $-\ln 2$에서 연속이므로, [[continuous-function|연속함수]]의 정의에 의해 양의 실수 $\delta$가 있어 $|y - (-\ln 2)| < \delta$인 모든 실수 $y$에서 $|\exp(y) - \frac{1}{2}| < \varepsilon$이다. 2와 같이 $\frac{27}{2\delta}$에 로그의 성질의 (5)와 아르키메데스 성질의 (1)을 써서 자연수 $M \ge 2$를 잡으면, $N \ge M$에서 $\frac{27}{2 \ln N} < \delta$이므로 $|\ln t_N + \ln 2| < \delta$이고 $|t_N - \frac{1}{2}| < \varepsilon$이다.
:::

:::exercise[곱 정리의 수열 Q_N 의 오르내림]
정수 $N \ge 2$에 대하여 $Q_N = \prod_{p \le N}(1 - 1/p) \cdot \ln N$으로 두자.

1. $N \ge 3$이고 $N$이 소수가 아니면 $Q_N > Q_{N-1}$임을 보여라.
2. $N \ge 11$이고 $N$이 소수이면 $Q_N < Q_{N-1}$임을 보여라.
3. 모든 실수 $K$에 대하여 $K < N$이고 $Q_{N-1} > Q_N < Q_{N+1}$인 정수 $N$이 있음을 보여라. 따라서 $(Q_n)$은 [[mertens-product-theorem|메르텐스의 곱 정리]]의 (5)에 의해 수렴하지만, 어떤 번호 이후로도 단조가 아니다.
4. 2에서 $N \ge 11$을 빼면 거짓임을 $N = 3$으로 보여라.
:::

:::solution
$E_N = \prod_{p \le N}(1 - 1/p)$로 쓰면 [[euler-product-inequality|오일러 곱의 부등식]]의 (1)에 의해 $E_N > 0$이고, 그 재귀에 의해 $N$이 소수가 아니면 $E_N = E_{N-1}$, 소수이면 $E_N = E_{N-1}(1 - 1/N)$이다.

**1.** $N$이 소수가 아니므로 $E_N = E_{N-1}$이고, $2 \le N - 1 < N$이므로 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln(N - 1) < \ln N$이다. 따라서
$$
\begin{aligned}
Q_N &= E_{N-1} \ln N \\
&> E_{N-1} \ln(N - 1) = Q_{N-1}
\end{aligned}
$$
이다.

**2.** $N$이 소수이므로
$$
\begin{aligned}
&Q_{N-1} - Q_N \\
&\quad = E_{N-1}\Bigl(\ln(N - 1) \\
&\qquad\quad - \bigl(1 - \tfrac{1}{N}\bigr)\ln N\Bigr) \\
&\quad = E_{N-1}\Bigl(\frac{\ln N}{N} \\
&\qquad\quad - \bigl(\ln N - \ln(N - 1)\bigr)\Bigr)
\end{aligned}
$$
이다. [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (5)를 $k = N - 1$에 쓰면 $\ln N - \ln(N - 1) < \frac{1}{N - 1}$이다. [[real-power|양수의 실수 거듭제곱]]의 (8)과 (5)에 의해 $e < 3$, $\ln e = 1$이므로 자연로그의 (3)에 의해 $\ln 3 > 1$이고, [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\ln N \ge \ln 11 > \ln 9 = 2 \ln 3 > 2$이다. $N \ge 2$이면 $2(N - 1) \ge N$이므로
$$
\begin{aligned}
\frac{\ln N}{N} &> \frac{2}{N} \ge \frac{1}{N - 1} \\
&> \ln N - \ln(N - 1)
\end{aligned}
$$
이다. 괄호 안이 양수이고 $E_{N-1} > 0$이므로 $Q_{N-1} > Q_N$이다.

**3.** [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K < M$인 자연수 $M$이 있다. $M$과 $10$ 가운데 작지 않은 쪽을 $M'$이라 하면 [[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (2)에 의해 $M' < p$인 소수 $p$가 있다. $p \ge 11$이다. [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 $p$는 짝수이거나 홀수이다. $p = 2a$라면 $2$가 $p$를 나누고 $2 \ne 1$, $2 \ne p$이므로 $p$가 소수라는 것과 어긋난다. 따라서 $p = 2a + 1$인 정수 $a$가 있고, $p + 1 = 2(a + 1)$은 $1 < 2 < p + 1$인 $2$로 나누어떨어지므로 소수가 아니다. 2에 의해 $Q_{p-1} > Q_p$이고, $p + 1 \ge 3$이므로 1에 의해 $Q_{p+1} > Q_p$이다. $N = p$로 두면 $K < M \le M' < N$이다.

어떤 번호 $K$ 이후로 $(Q_n)$이 단조증가라면 $Q_{N-1} \le Q_N$이어야 하고, 단조감소라면 $Q_N \ge Q_{N+1}$이어야 하므로, 위의 $N$이 둘 다 막는다.

**4.** $3$은 소수이다. $Q_2 = \frac{1}{2}\ln 2$, $Q_3 = \frac{1}{2} \cdot \frac{2}{3} \ln 3 = \frac{1}{3}\ln 3$이다. 로그의 성질의 (3)에 의해 $6 Q_3 = 2 \ln 3 = \ln 9$이고 $6 Q_2 = 3 \ln 2 = \ln 8$이며, 자연로그의 (3)에 의해 $\ln 9 > \ln 8$이다. 따라서 $Q_3 > Q_2$이고, 소수 $N = 3$에서 2의 결론이 거짓이다.
:::
