---
written_by: Claude
status: reviewed
sources:
  - ref: stein-algebraic-number-theory
    loc: "20 Exercises, 209쪽의 연습문제 9 (p.209) — 문제 '세 급수의 수렴과 합의 크기'의 첫째 급수와 닮은 급수(출처는 부호를 번갈아 붙인 계승의 급수가 수렴함을 보이라고 한다)"
  - ref: de-gosson-p-adic-differential-equations
    loc: "3절, 식 (3.1)–(3.3) — 문제 'n²(n+1)! 의 급수'와 같은 발상(다항식과 계승을 곱한 항의 급수의 합을 유리수로 구한다. 출처는 n²·n! 과 n! 의 급수 사이의 관계식을 적는다)"
added: 2026-12-22
---

:::exercise[세 급수의 수렴과 합의 크기]
다음 급수가 $\mathbb{Q}_3$에서 수렴하는지 판정하고, 수렴하면 합의 $3$진 절댓값을 구하여라.

1. $\displaystyle\sum_{k=1}^{\infty} k!$
2. $\displaystyle\sum_{k=1}^{\infty} \frac{3^k}{k^2}$
3. $\displaystyle\sum_{k=1}^{\infty} \frac{1}{3^k + 1}$
:::

:::solution
수렴은 [[p-adic-series|p진 급수]]의 (2)로 판정한다. 급수가 수렴하는 것은 정확히 항이 $0$으로 갈 때이다.

**1.** $m$이 자연수이고 $k \ge 3m$이면 $k!$은 $3, 6, \dots, 3m$의 곱의 배수이므로 $3^m \mid k!$이다. 따라서 $|k!|_3 \to 0$이고 급수는 수렴한다. 합을 $S$라 하자. $k \ge 9$이면 $27 \mid k!$이므로 같은 항목의 (3)의 (i)과 (4)의 (ii)에 의해
$$
\Bigl|\,S - \sum_{k=1}^{8} k!\,\Bigr|_3 \le \frac{1}{27}
$$
이다. 처음 여덟 항의 합은
$$
\begin{aligned}
&1 + 2 + 6 + 24 + 120 \\
&\quad + 720 + 5040 + 40320 \\
&= 46233
\end{aligned}
$$
이고 $46233 = 9 \cdot 5137$, $5137 = 3 \cdot 1712 + 1$이므로 그 $3$진 절댓값은 $\dfrac{1}{9}$이다. 이것은 $\dfrac{1}{27}$보다 크므로 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (ii)에 의해 $|S|_3 = \dfrac{1}{9}$이다.

**2.** [[exponent-of-p-in-factorials-bound|n! 의 p진 크기]]의 (4)에 의해 $\left|\dfrac{3^k}{k^2}\right|_3 \le \dfrac{k^2}{3^k}$이고 오른쪽은 $0$으로 수렴한다. 따라서 급수는 수렴한다. 처음 세 항은
$$
3, \qquad \frac{9}{4}, \qquad \frac{27}{9} = 3
$$
이다. 첫째와 셋째 항의 크기가 $\dfrac{1}{3}$로 같으므로 가장 큰 항 하나로 합의 크기를 정할 수는 없다. 나머지 항은 모두 크기가 $\dfrac{1}{9}$ 이하이다. 둘째 항은 $\dfrac{1}{9}$, 넷째 항 $\dfrac{81}{16}$은 $\dfrac{1}{81}$이다. $k \ge 5$이면 $\dfrac{(k+1)^2}{3^{k+1}} < \dfrac{k^2}{3^k}$이므로 $\dfrac{k^2}{3^k} \le \dfrac{25}{243} < \dfrac{1}{9}$이다. 따라서 첫째와 셋째 항을 뺀 나머지의 합은 크기가 $\dfrac{1}{9}$ 이하이고, 두 항의 합 $6$은 크기가 $\dfrac{1}{3}$이다. 그러므로 급수의 합의 크기는 $\dfrac{1}{3}$이다.

**3.** $3^k + 1$은 $3$의 배수가 아니므로 모든 항의 크기가 $1$이다. 항이 $0$으로 가지 않으므로 발산한다. $\mathbb{R}$에서는 이 급수가 수렴한다.
:::

:::exercise[n²(n+1)! 의 급수]
$p$를 소수라 하자.

1. 모든 자연수 $N$에서 다음을 보여라.
   $$
   \begin{aligned}
   &\sum_{n=1}^{N} n^2 (n+1)! \\
   &\quad = (N - 1)(N + 2)! + 2
   \end{aligned}
   $$
2. $\displaystyle\sum_{n=1}^{\infty} n^2 (n+1)!$이 $\mathbb{Q}_p$에서 수렴함을 보이고 합을 구하여라. 답은 $p$에 따라 달라지는가?
3. $\displaystyle\sum_{n=1}^{\infty} (n+1)(n+1)!$의 합도 구하여라.
:::

:::solution
**1.** $N$에 대한 귀납법을 쓴다. $N = 1$이면 왼쪽은 $1 \cdot 2! = 2$이고 오른쪽은 $0 + 2 = 2$이다. $N$에서 성립한다고 하면
$$
\begin{aligned}
&(N-1)(N+2)! + 2 \\
&\qquad + (N+1)^2 (N+2)! \\
&\quad = (N^2 + 3N)(N+2)! + 2 \\
&\quad = N(N+3)! + 2
\end{aligned}
$$
이고, 이것이 $N + 1$에서의 오른쪽이다.

**2.** $m$이 자연수이고 $N \ge pm$이면 $p^m \mid N!$이므로 $|(N+2)!|_p$는 $0$으로 수렴한다. $|N - 1|_p \le 1$이므로 1의 오른쪽은 $\mathbb{Q}_p$에서 $2$로 수렴한다. 1의 왼쪽은 급수의 $N$번째 부분합이므로 급수는 수렴하고 합은 $2$이다. 이 답은 모든 소수 $p$에서 같다. $\mathbb{R}$에서는 항이 $0$으로 가지 않으므로 발산한다.

**3.** $(n+1)(n+1)! = (n+2)! - (n+1)!$이므로 $N$번째 부분합은 $(N+2)! - 2$이다. 2에서처럼 $(N+2)!$은 $0$으로 수렴하므로 합은 $-2$이다. 두 급수를 [[p-adic-series|p진 급수]]의 (4)의 (i)로 더하면 $\sum_{n=1}^{\infty} (n^2 + n + 1)(n+1)! = 0$이다.
:::

:::exercise[ℚ₅ 에서 6 을 몇 제곱하면 11 인가]
거듭제곱 $6^s$($s \in \widehat{\mathbb{Z}}_5$)는 [[p-adic-exponential-logarithm-examples|p진 지수함수와 로그의 예]]의 것이다.

1. $\log_5(6)$과 $\log_5(11)$을 법 $5^3$으로 구하여라.
2. $6^s = 11$인 $s \in \widehat{\mathbb{Z}}_5$가 정확히 하나 있음을 보이고, $s$를 법 $5^2$으로 구하여라.
3. 2의 $s$는 정수가 아님을 보여라.
:::

:::solution
**1.** $x$가 $5$나 $10$이면 $|x|_5 = \dfrac{1}{5}$이다. [[exponent-of-p-in-factorials-bound|n! 의 p진 크기]]의 (4)에 의해 $\left|\dfrac{x^k}{k}\right|_5 \le \dfrac{k}{5^k}$이고, $k \ge 4$이면 $k \le 5^{k-3}$이므로 이 값은 $5^{-3}$ 이하이다. $k = 3$인 항은 분모가 $5$의 배수가 아니므로 크기가 $5^{-3}$이다. 따라서 [[p-adic-series|p진 급수]]의 (3)의 (i)에 의해
$$
\begin{aligned}
&\log_5(1 + x) \\
&\quad \equiv x - \frac{x^2}{2} \pmod{5^3}
\end{aligned}
$$
이다.

- $x = 5$이면 $\dfrac{25}{2} \equiv 75 \pmod{125}$이다($2 \cdot 75 = 150 \equiv 25$). 따라서 $\log_5(6) \equiv 5 - 75 = -70 \equiv 55 \pmod{125}$이다.
- $x = 10$이면 $\log_5(11) \equiv 10 - 50 = -40 \equiv 85 \pmod{125}$이다.

**2.** $L = \log_5(6)$, $M = \log_5(11)$로 두자. [[p-adic-exponential-logarithm-isomorphism|p진 지수함수와 로그의 동형]]의 (1)에 의해 $|L|_5 = |5|_5 = \dfrac{1}{5}$이고 $|M|_5 = |10|_5 = \dfrac{1}{5}$이다. $6^s = \exp_5(sL)$이고 $11 = \exp_5(M)$이며(같은 항목의 (2)의 (ii)) $\exp_5$는 단사이므로, $6^s = 11$은 $sL = M$과 같은 말이다. $L \ne 0$이므로 이런 $s \in \mathbb{Q}_5$는 $\dfrac{M}{L}$ 하나이고, $\left|\dfrac{M}{L}\right|_5 = 1$이므로 $s \in \widehat{\mathbb{Z}}_5$이다.

1에 의해 $\dfrac{L}{5} \equiv 11$이고 $\dfrac{M}{5} \equiv 17 \pmod{25}$이다. $11 \cdot 16 = 176 \equiv 1 \pmod{25}$이므로
$$
\begin{aligned}
s = \frac{M/5}{L/5} &\equiv 17 \cdot 16 = 272 \\
&\equiv 22 \pmod{25}
\end{aligned}
$$
이다. 확인해 보면 p진 지수함수와 로그의 예의 (3)의 (iii)에 의해 $|6^s - 6^{22}|_5 = |s - 22|_5\,|5|_5 \le 5^{-3}$이어야 하고, 실제로 $6^{22} \equiv 11 \pmod{125}$이다.

**3.** $s$가 정수 $a$라 하자. 그러면 $6^s$는 보통의 거듭제곱 $6^a$이고(같은 항목의 (3)의 (i)), 유리수의 등식 $6^a = 11$이 성립한다. $a \ge 1$이면 $6^a$은 짝수이고, $a = 0$이면 $6^a = 1$이고, $a < 0$이면 $6^a < 1$이다. 어느 경우에도 $11$이 아니다.
:::

:::exercise[exp_p(x) 와 1 + x 의 차로 로그 어림하기]
1. $p$가 홀수인 소수이고 $x \in p\widehat{\mathbb{Z}}_p$이면 $|\exp_p(x) - 1 - x|_p \le |x|_p^2$임을 보여라.
2. $p = 2$이면 모든 $x \in 4\widehat{\mathbb{Z}}_2$에서 $|\exp_2(x) - 1 - x|_2 = 2\,|x|_2^2$임을 보여라. 곧 1의 부등식은 $p = 2$, $x \ne 0$일 때 언제나 깨진다.
3. $p$가 홀수인 소수이고 $u \in 1 + p\widehat{\mathbb{Z}}_p$이며 $n$이 자연수이면
   $$
   \begin{aligned}
   &\left|\frac{u^{p^n} - 1}{p^n} - \log_p(u)\right|_p \\
   &\quad \le p^{-n}\,|u - 1|_p^2
   \end{aligned}
   $$
   임을 보여라.
4. $8^7 = 2097152$를 써서 $\log_7(8)$을 법 $7^3$으로 구하여라.
:::

:::solution
**1.** $x = 0$이면 양변이 $0$이다. $x \ne 0$이라 하자. $\exp_p(x) - 1 - x = \sum_{n=2}^{\infty} \dfrac{x^n}{n!}$이므로, [[p-adic-series|p진 급수]]의 (3)의 (i)에 의해 $n \ge 2$인 모든 항의 크기가 $|x|_p^2$ 이하임을 보이면 된다. $n = 2$이면 $p \nmid 2$이므로 크기는 $|x|_p^2$이다. $n \ge 3$이면 [[exponent-of-p-in-factorials-bound|n! 의 p진 크기]]의 (3)과 $|x|_p \le \dfrac{1}{p}$, $p - 1 \ge 2$에서
$$
\begin{aligned}
&\left|\frac{x^n}{n!}\right|_p \\
&\le |x|_p^2 \cdot |x|_p^{n-2} \cdot p^{(n-1)/(p-1)} \\
&\le |x|_p^2 \cdot p^{-(n-2) + (n-1)/2} \\
&= |x|_p^2 \cdot p^{(3-n)/2} \\
&\le |x|_p^2
\end{aligned}
$$
이다.

**2.** $x = 0$이면 양변이 $0$이다. $x \ne 0$이면 $n = 2$인 항의 크기는 $2\,|x|_2^2$이다. $n \ge 3$이면 $|x|_2 \le \dfrac{1}{4}$이고
$$
\begin{aligned}
\left|\frac{x^n}{n!}\right|_2 &\le |x|_2^n \cdot 2^{n-1} \\
&= 2\,|x|_2^2 \cdot (2\,|x|_2)^{n-2} \\
&\le 2\,|x|_2^2 \cdot 2^{-(n-2)} < 2\,|x|_2^2
\end{aligned}
$$
이다. $n = 2$인 항이 나머지 모든 항보다 크므로 p진 급수의 (3)의 (ii)에 의해 합의 크기는 $2\,|x|_2^2$이다.

**3.** $L = \log_p(u)$로 두자. [[p-adic-exponential-logarithm-isomorphism|p진 지수함수와 로그의 동형]]의 (1)에 의해 $|L|_p = |u - 1|_p$이고 (2)의 (ii)에 의해 $u = \exp_p(L)$이다. [[p-adic-exponential|p진 지수함수]]의 (5)의 (ii)에 의해 $u^{p^n} = \exp_p(p^n L)$이므로, 1을 $x = p^n L$에 쓰면
$$
\begin{aligned}
|u^{p^n} - 1 - p^n L|_p &\le |p^n L|_p^2 \\
&= p^{-2n}\,|L|_p^2
\end{aligned}
$$
이다. 양변을 $|p^n|_p = p^{-n}$으로 나누면 보일 부등식이 된다.

**4.** 3을 $p = 7$, $u = 8$, $n = 1$에 쓰면 오른쪽은 $7^{-1} \cdot 7^{-2} = 7^{-3}$이다. 따라서
$$
\begin{aligned}
\log_7(8) &\equiv \frac{8^7 - 1}{7} \\
&= 299593 \pmod{7^3}
\end{aligned}
$$
이고, $299593 = 343 \cdot 873 + 154$이므로 $\log_7(8) \equiv 154 \pmod{343}$이다. 급수로 구해도 $7 - \dfrac{49}{2} \equiv 7 - 196 \equiv 154 \pmod{343}$이다.
:::

:::exercise[ℚ₂ 에서 합이 같은 두 급수]
1. $p$가 홀수인 소수이면 $\mathbb{Q}_p$에서 $\displaystyle\sum_{k=1}^{\infty} \frac{p^k}{k}$의 합의 $p$진 절댓값이 $\dfrac{1}{p}$임을 보여라. $p = 2$이면 어떻게 되는가?
2. $\mathbb{Q}_2$에서 다음을 보여라.
   $$
   \sum_{k=1}^{\infty} \frac{4^k}{k} = \sum_{k=1}^{\infty} \frac{(-2)^k}{k}
   $$
3. 2의 합의 $2$진 절댓값을 구하여라.
:::

:::solution
$|x|_p < 1$이면 [[p-adic-logarithm|p진 로그]]의 정의에서 $u = 1 - x$로 두고 $(-1)^{k-1}(-x)^k = -x^k$를 쓰면
$$
\sum_{k=1}^{\infty} \frac{x^k}{k} = -\log_p(1 - x)
$$
이다.

**1.** $x = p$로 두면 합은 $-\log_p(1 - p)$이다. $p$가 홀수이면 $1 - p \in 1 + p\widehat{\mathbb{Z}}_p$에 [[p-adic-exponential-logarithm-isomorphism|p진 지수함수와 로그의 동형]]의 (1)을 쓸 수 있고, 크기는 $|-p|_p = \dfrac{1}{p}$이다. $p = 2$이면 $1 - 2 = -1$은 $1 + 4\widehat{\mathbb{Z}}_2$에 속하지 않아 이 등식을 쓸 수 없고, p진 로그의 (5)에 의해 합은 $-\log_2(-1) = 0$이다.

**2.** 위의 식에서 $x = 4$와 $x = -2$로 두면 두 합은 각각 $-\log_2(-3)$과 $-\log_2(3)$이다. $-1$과 $3$은 $1 + 2\widehat{\mathbb{Z}}_2$의 원소이므로 p진 로그의 (4)의 (i)과 (5)에 의해
$$
\begin{aligned}
\log_2(-3) &= \log_2(-1) + \log_2(3) \\
&= \log_2(3)
\end{aligned}
$$
이다.

**3.** $-3 = 1 - 4 \in 1 + 4\widehat{\mathbb{Z}}_2$이므로 p진 지수함수와 로그의 동형의 (1)에 의해 크기는 $|{-3} - 1|_2 = |-4|_2 = \dfrac{1}{4}$이다. 둘째 급수의 첫 항은 $-2$이고 크기가 $\dfrac{1}{2}$이지만, 둘째 항 $\dfrac{4}{2} = 2$와 상쇄되어 합은 더 작다.
:::

:::exercise[u, u², u³, … 전체의 폐포]
$p$를 소수라 하고, $q_p$는 [[p-adic-exponential|p진 지수함수]]의 것이라 하자. $u \in 1 + q_p\widehat{\mathbb{Z}}_p$이고 $u \ne 1$이며 $|u - 1|_p = p^{-k}$라 하자.

1. $\{u^n : n \in \mathbb{N}\}$의 $\mathbb{Q}_p$ 안의 폐포가 $1 + p^k\widehat{\mathbb{Z}}_p$임을 보여라.
2. $n$이 자연수이고 $b$가 $b \equiv 1 \pmod 5$인 정수이면 $6^a \equiv b \pmod{5^n}$인 자연수 $a$가 있음을 보여라.
3. $p = 2$이고 $u = 3$이면 $|u - 1|_2 = \dfrac{1}{2}$이지만, $\{3^n : n \in \mathbb{N}\}$의 폐포는 $1 + 2\widehat{\mathbb{Z}}_2$가 아님을 보여라.
:::

:::solution
**1.** $H = \{u^n : n \in \mathbb{N}\}$으로 두자. $1 + p^k\widehat{\mathbb{Z}}_p$는 [[p-adic-exponential|p진 지수함수]]의 (1)에 의해 곱셈에 닫혀 있고 $u$를 원소로 가지므로 $H \subseteq 1 + p^k\widehat{\mathbb{Z}}_p$이다. 이 집합은 [[topology-of-p-adic-numbers|p진수체의 위상]]의 (3)의 (ii)에 의해 닫혀 있으므로 $H$의 폐포를 포함한다.

거꾸로 $w \in 1 + p^k\widehat{\mathbb{Z}}_p$라 하자. $|u - 1|_p \le 1/q_p$이므로 $p^k \ge q_p$이다. $L = \log_p(u)$로 두면 [[p-adic-exponential-logarithm-isomorphism|p진 지수함수와 로그의 동형]]의 (1)에 의해 $|L|_p = p^{-k}$이다. 같은 항목의 (3)의 (ii)에 의해 $w = \exp_p(y)$인 $y \in p^k\widehat{\mathbb{Z}}_p$가 있고, $\left|\dfrac{y}{L}\right|_p \le 1$이므로 $s = \dfrac{y}{L}$은 $\widehat{\mathbb{Z}}_p$의 원소이다. 이때 $w = \exp_p(sL) = u^s$이다.

$m$을 자연수라 하자. p진수체의 위상의 (6)에 의해 $|a - s|_p \le p^{-m}$인 자연수 $a$가 있고, [[p-adic-exponential-logarithm-examples|p진 지수함수와 로그의 예]]의 (3)의 (iii)에 의해
$$
\begin{aligned}
|u^a - w|_p &= |a - s|_p\,|u - 1|_p \\
&\le p^{-m}
\end{aligned}
$$
이다. 곧 $w$에 얼마든지 가까운 $H$의 원소가 있으므로 $w$는 $H$의 폐포에 속한다.

**2.** $p = 5$, $u = 6$이면 $q_5 = 5$이고 $k = 1$이다. $b \in 1 + 5\widehat{\mathbb{Z}}_5$이므로 1에 의해 $b$는 $\{6^a : a \in \mathbb{N}\}$의 폐포에 속하고, $|6^a - b|_5 \le 5^{-n}$인 자연수 $a$가 있다. 두 수가 정수이므로 이것은 $6^a \equiv b \pmod{5^n}$이라는 말이다.

**3.** $3^2 = 9 \equiv 1 \pmod 8$이므로 모든 자연수 $n$에서 $3^n$은 법 $8$로 $1$이나 $3$과 합동이다. 따라서 $5 + 8\widehat{\mathbb{Z}}_2$는 $3^n$ 꼴의 수를 하나도 갖지 않고, $5$는 폐포에 속하지 않는다. 그런데 $5 \in 1 + 2\widehat{\mathbb{Z}}_2$이다. $3 \notin 1 + 4\widehat{\mathbb{Z}}_2$이므로 1의 가정이 성립하지 않는 경우이다.
:::
