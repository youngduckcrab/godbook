---
written_by: Claude
status: reviewed
sources:
  - ref: mathlib4-prime-estimates
    loc: "Mathlib/Data/Nat/Choose/Central.lean 의 two_dvd_centralBinom_succ (Central.lean:144–147), two_dvd_centralBinom_of_one_le (Central.lean:149–151) — 문제 '중심 이항계수에서 2의 지수'의 1과 같은 진술(n ≥ 1 이면 2 가 C(2n, n) 을 나눈다. 출처의 증명도 C(2n, n) = 2·C(2n − 1, n − 1) 꼴을 파스칼 규칙과 대칭으로 얻는다)"
  - ref: mathlib4-prime-estimates
    loc: "Mathlib/Data/Nat/Choose/Central.lean 의 succ_dvd_centralBinom (Central.lean:155–163) — 문제 'n + 1은 중심 이항계수를 나눈다'와 같은 진술(출처는 n + 1 과 2n + 1 이 서로소라는 것과 (n + 1)·C(2n + 2, n + 1) = 2(2n + 1)·C(2n, n) 으로 증명한다)"
added: 2026-12-15
---

:::exercise[3의 거듭제곱이 계승을 나누는 문턱]
$3^{10}$이 $n!$을 나누는 가장 작은 자연수 $n$을 구하라.
:::

:::solution
자연수 $n$마다 $e(n)$을 $n!$에서 $3$의 지수라 하자. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)에 의해 $3^{10} \mid n!$인 것은 정확히 $10 \le e(n)$일 때이다.

*$e(n)$은 $n$에 대하여 줄지 않는다.* [[factorial|계승]]의 (1)에 의해 $(n + 1)! = n! \cdot (n + 1)$이므로 [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (1)에 의해 $e(n + 1)$은 $e(n)$과 $n + 1$에서 $3$의 지수의 합이고, 지수는 $0$ 이상이므로 $e(n) \le e(n + 1)$이다. 귀납으로 $m \le n$이면 $e(m) \le e(n)$이다.

*$e(23)$과 $e(24)$.* $3^3 = 27$이고 $23 < 24 < 27$이므로 [[legendre-formula-for-factorials|르장드르 공식]]의 (2)를 $L = 2$로 쓰면
$$
\begin{aligned}
e(23) &= \left\lfloor \frac{23}{3} \right\rfloor + \left\lfloor \frac{23}{9} \right\rfloor, \\
e(24) &= \left\lfloor \frac{24}{3} \right\rfloor + \left\lfloor \frac{24}{9} \right\rfloor
\end{aligned}
$$
이다. $3 \cdot 7 \le 23 < 3 \cdot 8$, $9 \cdot 2 \le 23 < 9 \cdot 3$, $3 \cdot 8 \le 24 < 3 \cdot 9$, $9 \cdot 2 \le 24 < 9 \cdot 3$이므로 [[floor-function|바닥 함수]]의 (1)에 의해 $\lfloor 23/3 \rfloor = 7$, $\lfloor 23/9 \rfloor = 2$, $\lfloor 24/3 \rfloor = 8$, $\lfloor 24/9 \rfloor = 2$이다. 곧 $e(23) = 9$, $e(24) = 10$이다.

따라서 $n \le 23$이면 $e(n) \le e(23) = 9 < 10$이어서 $3^{10} \nmid n!$이고, $e(24) = 10$이므로 $3^{10} \mid 24!$이다. 답은 $n = 24$이다.

$23$에서 $24$로 갈 때 지수가 $1$만 늘어나는 것은 $24 = 3 \cdot 8$에서 $3$의 지수가 $1$이기 때문입니다.
:::

:::exercise[n + 1은 중심 이항계수를 나눈다]
$n$이 $0$ 이상인 정수이고 $q = C(2n, n) - C(2n, n + 1)$이라 하자. $C(2n, n) = (n + 1)\,q$임을 보이고, 따라서 $n + 1 \mid C(2n, n)$임을 보여라.
:::

:::solution
$n = 0$이면 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(0, 0) = 1$이고 $C(0, 1) = 0$이므로 $q = 1$이고 양변이 모두 $1$이다.

$n \ge 1$이면 $2n$은 자연수이므로 [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 (1)을 $m = 2n$, $k = n$으로 쓰면
$$
(n + 1) \cdot C(2n, n + 1) = n \cdot C(2n, n)
$$
이다. $(n + 1)\,q = (n + 1)\,C(2n, n) - (n + 1)\,C(2n, n + 1)$이므로 위 등식을 넣으면
$$
\begin{aligned}
(n + 1)\,q &= (n + 1)\,C(2n, n) \\
&\quad - n\,C(2n, n) \\
&= C(2n, n)
\end{aligned}
$$
이다.

이항계수는 정수이므로 $q$는 정수이고, 위 등식은 [[divisibility|나누어떨어짐 (약수와 배수)]]의 정의에 의해 $n + 1 \mid C(2n, n)$을 뜻한다.

몫 $q$는 $n = 0, 1, 2, 3, 4$에서 $1, 1, 2, 5, 14$입니다.
:::

:::exercise[중심 이항계수에서 2의 지수]
1. $n$이 자연수이면 $C(2n, n) = 2 \cdot C(2n - 1, n - 1)$이고, 따라서 $2 \mid C(2n, n)$임을 보여라.
2. $k$가 $0$ 이상인 정수이고 $n = 2^k$이면 $C(2n, n)$에서 $2$의 지수는 정확히 $1$임을 보여라.
:::

:::solution
**1.** $n \ge 1$이므로 $2n - 1$은 $0$ 이상인 정수이다. [[binomial-coefficient|이항계수]]의 파스칼 규칙에 의해
$$
\begin{aligned}
C(2n, n) &= C(2n - 1, n - 1) \\
&\qquad + C(2n - 1, n)
\end{aligned}
$$
이고, 그 항목의 (3)에 의해 $C(2n - 1, n) = C(2n - 1, (2n - 1) - n) = C(2n - 1, n - 1)$이다. 따라서 $C(2n, n) = 2 \cdot C(2n - 1, n - 1)$이고, $C(2n - 1, n - 1)$은 정수이므로 $2 \mid C(2n, n)$이다.

**2.** $n = 2^k$이면 $2n = 2^{k+1} < 2^{k+2}$이다([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)). [[primes-in-central-binomial|중심 이항계수의 소인수]]의 (1)의 (ii)를 $p = 2$, $L = k + 1$로 쓰면 $C(2n, n)$에서 $2$의 지수는
$$
\sum_{i=1}^{k+1} \left( \left\lfloor \frac{2^{k+1}}{2^i} \right\rfloor - 2 \left\lfloor \frac{2^k}{2^i} \right\rfloor \right)
$$
이다. 항을 하나씩 본다.

- $1 \le i \le k$이면 소수의 거듭제곱과 그 약수의 (1)의 (ii)에 의해 $2^{k+1} = 2^i \cdot 2^{k+1-i}$, $2^k = 2^i \cdot 2^{k-i}$이므로 $\frac{2^{k+1}}{2^i} = 2^{k+1-i}$, $\frac{2^k}{2^i} = 2^{k-i}$는 정수이다. [[floor-function|바닥 함수]]의 (3)에 의해 그 바닥은 자기 자신이고, 항은 $2^{k+1-i} - 2 \cdot 2^{k-i} = 0$이다.
- $i = k + 1$이면 $\frac{2^{k+1}}{2^{k+1}} = 1$이고 $\frac{2^k}{2^{k+1}} = \frac{1}{2}$이다. $0 \le \frac{1}{2} < 1$이므로 바닥 함수의 (1)에 의해 $\lfloor 1/2 \rfloor = 0$이고, 항은 $1 - 0 = 1$이다.

따라서 합은 $0 + \cdots + 0 + 1 = 1$이다.

$n = 3$이면 $C(6, 3) = 20 = 2^2 \cdot 5$에서 $2$의 지수가 $2$이므로, 2의 결론은 모든 $n$에서 성립하지는 않습니다.
:::

:::exercise[계승의 어림으로 얻는 중심 이항계수의 어림]
$n$이 자연수이면
$$
\begin{aligned}
\ln C(2n, n) &\ge n \ln 4 - 2 \ln n - 1, \\
\ln C(2n, n) &\le n \ln 4 + \ln(2n) - 1
\end{aligned}
$$
임을 [[bounds-for-log-factorial|계승의 로그의 어림]]으로 보이고, 이 두 어림을 [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 (6)의 두 어림과 견주어라.
:::

:::solution
**계승으로 쓰기.** $n \ge 1$이므로 $2n \ge 2$이고 $1 \le n \le 2n - 1$이다. [[binomial-coefficient|이항계수]]의 (6)에 의해 $n! \cdot n! \cdot C(2n, n) = (2n)!$이고, 세 수는 양의 정수이다(그 항목의 (2)와 [[factorial|계승]]의 (2)). [[laws-of-logarithm|로그의 성질]]의 (1)에 의해
$$
\ln C(2n, n) = \ln (2n)! - 2 \ln n!
$$
이다. 아래에서 $u = \ln (2n)!$, $v = \ln n!$로 쓴다. 또 로그의 성질의 (1)과 (3)에 의해 $\ln(2n) = \ln 2 + \ln n$이고 $\ln 4 = 2 \ln 2$이다.

**아래 어림.** 계승의 로그의 어림의 (2)를 $2n$과 $n$에 쓰면 $u \ge 2n \ln(2n) - 2n + 1$이고 $v \le n \ln n - n + 1 + \ln n$이다. 따라서
$$
\begin{aligned}
u - 2v &\ge 2n \ln(2n) - 2n + 1 \\
&\qquad - 2(n \ln n - n + 1) \\
&\qquad - 2 \ln n \\
&= 2n \ln 2 - 1 - 2 \ln n \\
&= n \ln 4 - 2 \ln n - 1
\end{aligned}
$$
이다.

**위 어림.** 같은 (2)에서 $u \le 2n \ln(2n) - 2n + 1 + \ln(2n)$이고 $v \ge n \ln n - n + 1$이므로
$$
\begin{aligned}
u - 2v &\le 2n \ln(2n) - 2n + 1 \\
&\qquad + \ln(2n) \\
&\qquad - 2(n \ln n - n + 1) \\
&= n \ln 4 + \ln(2n) - 1
\end{aligned}
$$
이다.

**견주기.** 중심 이항계수의 어림의 (6)은 $n \ln 4 - \ln(2n) \le \ln C(2n, n) \le n \ln 4$이다.

- 아래 어림: $(n \ln 4 - \ln(2n)) - (n \ln 4 - 2 \ln n - 1) = 1 - \ln 2 + \ln n$이다. [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln 2 < 1$이고, $n \ge 1$이므로 자연로그의 (1)과 (3)에 의해 $\ln n \ge 0$이다. 그래서 이 차는 양수이고, 모든 자연수 $n$에서 (6)의 아래 어림이 더 좋다.
- 위 어림: $(n \ln 4 + \ln(2n) - 1) - n \ln 4 = \ln(2n) - 1$이다. $n = 1$이면 이것은 $\ln 2 - 1 < 0$이어서 이 문제의 위 어림이 더 좋다. $n \ge 2$이면 $2n \ge 4$이므로 자연로그의 (3)에 의해 $\ln(2n) \ge \ln 4 = 2 \ln 2$이고, 자연로그의 (6)에 의해 $2 \ln 2 > 1$이므로 차는 양수이다. 곧 $n \ge 2$에서는 (6)의 위 어림이 더 좋다.

계승의 로그의 어림만으로도 $\ln C(2n, n)$이 $n \ln 4$에서 $\ln$ 몇 개만큼만 떨어져 있다는 것이 나옵니다. 파스칼 삼각형의 행의 합을 쓰는 (6)의 증명이 조금 더 정밀합니다.
:::

:::exercise[n과 2n 사이의 소수의 개수의 위 어림]
$n \ge 2$인 정수이면
$$
|\operatorname{Pr}(2n)| - |\operatorname{Pr}(n)| \le \frac{n \ln 4}{\ln n}
$$
임을 보여라.
:::

:::solution
소수 $p$마다 $e_p$를 $C(2n, n)$에서 $p$의 지수라 하자. [[prime-counting|x 이하인 소수의 집합과 개수]]의 (2)에 의해 $\operatorname{Pr}(n) \subseteq \operatorname{Pr}(2n)$이고, 그 항목의 (5)의 (i)에 의해 $A = \operatorname{Pr}(2n) - \operatorname{Pr}(n)$은 $n < p \le 2n$인 소수 전체의 유한집합이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|A| = |\operatorname{Pr}(2n)| - |\operatorname{Pr}(n)|$이다.

[[primes-in-central-binomial|중심 이항계수의 소인수]]의 (3)과 x 이하인 소수의 집합과 개수의 (5)의 (ii)에 의해
$$
\begin{aligned}
\ln C(2n, n) &= \sum_{p \le 2n} e_p \ln p \\
&= \sum_{p \le n} e_p \ln p \\
&\qquad + \sum_{n < p \le 2n} e_p \ln p
\end{aligned}
$$
이다. 소수 $p$에서 $e_p \ge 0$이고 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln p > 0$이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii)에 의해 첫째 합은 $0$ 이상이다.

$p \in A$이면 중심 이항계수의 소인수의 (2)의 (v)에 의해 $e_p = 1$이고, $n < p$이므로 자연로그의 (3)에 의해 $\ln n < \ln p$이다. 유한집합 위의 합의 (4)의 (ii)와 (iv)에 의해
$$
\begin{aligned}
\sum_{n < p \le 2n} e_p \ln p &= \sum_{p \in A} \ln p \\
&\ge \sum_{p \in A} \ln n = |A| \ln n
\end{aligned}
$$
이다. [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 (6)과 합치면
$$
|A| \ln n \le \ln C(2n, n) \le n \ln 4
$$
이다. $n \ge 2 > 1$이므로 자연로그의 (3)에 의해 $\ln n > 0$이고, 양변을 $\ln n$으로 나누면 원하는 부등식이 나온다.

$n = 10$이면 $(10, 20]$의 소수는 $11, 13, 17, 19$의 네 개이고 오른쪽은 $10 \ln 4 / \ln 10 \approx 6.02$입니다.
:::

:::exercise[2n/3 < p 를 2n/3 ≤ p 로 바꾸면]
[[primes-in-central-binomial|중심 이항계수의 소인수]]의 (2)의 (iv)는 $n \ge 3$이고 $\frac{2n}{3} < p \le n$인 소수 $p$의 $C(2n, n)$에서의 지수가 $0$이라는 것이다.

1. $n \ge 3$이고 $p$가 소수이며 $\frac{2n}{3} = p$이면 $n = 3$, $p = 2$임을 보여라.
2. 조건 $\frac{2n}{3} < p$를 $\frac{2n}{3} \le p$로 바꾸면 이 진술은 거짓임을 보여라.
:::

:::solution
**1.** $\frac{2n}{3} = p$이면 $2n = 3p$이므로 $2 \mid 3p$이다. $2$는 [[prime-number|소수]]이므로 [[euclids-lemma|유클리드 보조정리]]의 1에 의해 $2 \mid 3$이거나 $2 \mid p$이다. $3 = 2 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2 \nmid 3$이고, 따라서 $2 \mid p$이다. $2$는 $p$의 양의 약수이고 $2 \ne 1$이므로 소수의 정의에 의해 $p = 2$이다. 그러면 $2n = 6$이고 $n = 3$이다.

**2.** $n = 3$, $p = 2$이면 $n \ge 3$이고 $\frac{2n}{3} = 2 \le p = 2 \le 3 = n$이므로 바꾼 조건을 만족한다. 그런데 $C(6, 3) = 20 = 2^2 \cdot 5$이고 $5$는 홀수이므로, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)의 유일성에 의해 $C(6, 3)$에서 $2$의 지수는 $2$이다. $2 \ne 0$이므로 바꾼 진술은 거짓이다.

$C(6, 3) = 20$은 파스칼 규칙으로 $C(6, 3) = C(5, 2) + C(5, 3) = 10 + 10$에서 얻습니다. 1에 의해 바꾼 진술이 깨지는 것은 $n = 3$, $p = 2$뿐이고, 그 밖의 $n \ge 3$과 소수 $p$에서는 바꾼 조건과 원래 조건이 같은 뜻입니다.
:::
