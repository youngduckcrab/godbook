---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis
    loc: "5.4절, Exercise 5.4.4, p. 212 — 문제 'n + 1 부터 2n 까지의 역수의 합'의 극한 ln 2 와 같은 수(그 연습문제는 교대 조화급수의 합 ln 2 를 ln(1 + x) 의 급수로 구한다. 교대 조화급수의 2n 번째 부분합이 이 문제의 합이다)"
  - ref: oi-wiki-arithmetic-functions
    loc: "例题 P4213 의 解答, c_hyperbola.md:300–322 — 문제 'φ(n)/n 의 평균'과 같은 발상(오일러 피 함수의 앞부분 합을 φ = μ ∗ id 로 μ(d) 와 ⌊n/d⌋ 의 합으로 바꾼다. 그 해답은 φ 의 합을, 이 문제는 φ(n)/n 의 합을 다룬다)"
added: 2026-12-15
---

:::exercise[n + 1 부터 2n 까지의 역수의 합]
1. 모든 자연수 $n$에서
   $$
   \begin{aligned}
   \ln 2 - \frac{1}{n} &< \sum_{k=n+1}^{2n} \frac{1}{k} \\
   &< \ln 2 + \frac{1}{2n}
   \end{aligned}
   $$
   임을 보여라.
2. $n$번째 항이 $\sum_{k=n+1}^{2n} \frac{1}{k}$인 수열이 $\ln 2$로 수렴함을 보여라.
3. $n = 5$에서 합을 분수로 구하라.
:::

:::solution
**1.** 자연수 $m$에 대하여 $a_m = \sum_{k=1}^{m} k^{-1} - \ln m - \gamma_E$로 두면 [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]의 (2)에 의해 $0 < a_m < \frac{1}{m}$이다. [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (1)에 의해 $\sum_{k=1}^{2n} = \sum_{k=1}^{n} + \sum_{k=n+1}^{2n}$이고, [[laws-of-logarithm|로그의 성질]]의 (1)에 의해 $\ln(2n) - \ln n = \ln 2$이므로
$$
\sum_{k=n+1}^{2n} \frac{1}{k} = a_{2n} - a_n + \ln 2
$$
이다. $0 < a_{2n} < \frac{1}{2n}$이고 $0 < a_n < \frac{1}{n}$이므로 $-\frac{1}{n} < a_{2n} - a_n < \frac{1}{2n}$이고, 1의 부등식이 된다.

**2.** 1에 의해 모든 $n$에서 $\bigl| \sum_{k=n+1}^{2n} \frac{1}{k} - \ln 2 \bigr| < \frac{1}{n}$이다([[absolute-value|절댓값]]의 (7)). $\varepsilon > 0$이면 [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $\frac{1}{M} < \varepsilon$인 자연수 $M$이 있고, $M$ 이상인 모든 $n$에서 $\frac{1}{n} < \varepsilon$이다. 따라서 [[limit-of-sequence|수열의 극한]]의 정의에 의해 수열은 $\ln 2$로 수렴한다.

**3.**
$$
\begin{aligned}
&\frac{1}{6} + \frac{1}{7} + \frac{1}{8} + \frac{1}{9} + \frac{1}{10} \\
&\quad = \frac{420 + 360 + 315 + 280 + 252}{2520} \\
&\quad = \frac{1627}{2520}
\end{aligned}
$$
이다. 계산하면 약 $0.6456$이고, 1의 구간 $\bigl(\ln 2 - \frac{1}{5}, \ln 2 + \frac{1}{10}\bigr)$은 약 $(0.4931, 0.7931)$이다.
:::

:::exercise[약수의 개수와 제곱근]
1. 모든 자연수 $n$에서 $d(n) < 2\sqrt{n}$임을 보여라.
2. 자연수 $m$에 대하여 $n = m^2$이면 $d(n) \le 2m - 1$임을 보여라.
:::

:::solution
$m = \lfloor \sqrt{n} \rfloor$로 두자. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{n} \ge \sqrt{1} = 1$이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $m \ge 1$이다.
$$
\begin{aligned}
A &= \{e \in \operatorname{Div}(n) : e \le \sqrt{n}\}, \\
B &= \operatorname{Div}(n) - A
\end{aligned}
$$
로 두면, [[divisor-functions|약수의 개수와 합]]의 (1)과 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $d(n) = |\operatorname{Div}(n)| = |A| + |B|$이다.

*$A$의 크기.* $e \in A$는 자연수이고 $e \le \sqrt{n}$이므로 바닥 함수의 (1)의 (i)에 의해 $e \le m$이다. 곧 $A \subseteq \{1, \dots, m\}$이고 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $|A| \le m$이다.

*$B$에서 $A$로.* $e \in B$이면 $e > \sqrt{n}$이다. [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 (2)의 (i)에 의해 $n/e \in \operatorname{Div}(n)$이고 $e \cdot (n/e) = n$이다. $n/e \ge \sqrt{n}$이라면
$$
n = e \cdot \frac{n}{e} > \sqrt{n} \cdot \frac{n}{e} \ge \sqrt{n}\sqrt{n} = n
$$
이 되어 모순이므로 $n/e < \sqrt{n}$이고, $n/e \in A$이다. 약수의 쌍과 서로소인 약수로 나누기의 (2)의 (iii)에 의해 $e$를 $n/e$로 보내는 함수 $f : \operatorname{Div}(n) \to \operatorname{Div}(n)$은 전단사이므로 $B$ 위에서 단사이다. 그러면 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|f(B)| = |B|$이고, $f(B)$의 원소는 모두 $\sqrt{n}$보다 작은 $A$의 원소이다.

**1.** *$n$이 제곱수가 아닐 때*, 곧 $n \ne m^2$일 때. $f(B) \subseteq A$이므로 $|B| \le |A|$이다. $m \le \sqrt{n}$이고, $m = \sqrt{n}$이면 $n = m^2$이므로 $m < \sqrt{n}$이다. 따라서
$$
\begin{aligned}
d(n) &= |A| + |B| \le 2|A| \\
&\le 2m < 2\sqrt{n}
\end{aligned}
$$
이다. *$n = m^2$일 때*는 2에서 $d(n) \le 2m - 1 < 2m = 2\sqrt{n}$이다.

**2.** $n = m^2$이면 제곱근의 존재의 (2)에 의해 $\sqrt{n} = m$이고, 위의 $m$과 같다. $m$은 $n$을 나누고 $m \le \sqrt{n}$이므로 $m \in A$이다. $f(B)$의 원소는 $\sqrt{n} = m$보다 작으므로 $f(B) \subseteq A - \{m\}$이고, 서로소인 합집합의 원소의 개수의 (2)에 의해 $|B| \le |A| - 1$이다. 따라서
$$
d(n) \le 2|A| - 1 \le 2m - 1
$$
이다. $n = 1$이면 $d(1) = 1 = 2 \cdot 1 - 1$로 등호이다.
:::

:::exercise[평균보다 약수가 많은 수]
1. 모든 자연수 $N$에 대하여 $n \le N$이고 $d(n) > \ln N - 1$인 자연수 $n$이 있음을 보여라.
2. $N \ge 3$이면 1의 조건을 만족하는 $n$은 모두
   $$
   n > \frac{(\ln N - 1)^2}{4}
   $$
   를 만족함을 보여라.
:::

:::solution
**1.** 그런 $n$이 없다고 하자. 그러면 $1 \le n \le N$인 모든 $n$에서 $d(n) \le \ln N - 1$이고, [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (3)과 (2)에 의해
$$
\begin{aligned}
\sum_{n=1}^{N} d(n) &\le N(\ln N - 1) \\
&= N \ln N - N
\end{aligned}
$$
이다. 이것은 [[divisor-summatory-function|약수의 개수의 합]]의 (2)의 $N \ln N - N < \sum_{n=1}^{N} d(n)$과 어긋난다.

**2.** [[real-power|양수의 실수 거듭제곱]]의 (8)과 (5)에 의해 $e < 3$, $\ln e = 1$이므로 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln N \ge \ln 3 > 1$이다. $n$이 1의 조건을 만족하면 문제 2에 의해
$$
2\sqrt{n} > d(n) > \ln N - 1 > 0
$$
이므로 $\sqrt{n} > s$이다. 여기서 $s = \frac{\ln N - 1}{2} > 0$이다. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{s^2} = s$이므로 $\sqrt{s^2} < \sqrt{n}$이고, 같은 (2)에 의해 $s^2 < n$이다. $s^2 = \frac{(\ln N - 1)^2}{4}$이다.
:::

:::exercise[φ(n)/n 의 평균]
자연수 $N$에 대하여 $T(N) = \sum_{n=1}^{N} \frac{\varphi(n)}{n}$으로 두자.

1. 모든 자연수 $n$에서 $\frac{\varphi(n)}{n} = \sum_{d \mid n} \frac{\mu(d)}{d}$이고, 다음 식이 성립함을 보여라.
   $$
   T(N) = \sum_{d=1}^{N} \frac{\mu(d)}{d} \left\lfloor \frac{N}{d} \right\rfloor
   $$
2. $N = 6$에서 $T(6)$을 정의대로 구하고, 1의 식으로도 구해 같은지 확인하라.
3. 다음을 보여라.
   $$
   \Bigl| T(N) - N \sum_{d=1}^{N} \frac{\mu(d)}{d^2} \Bigr| \le \ln N
   $$
4. $n$번째 항이 $\mu(n)/n^2$인 수열의 급수가 수렴함을 보이고, 그 합을 $C$라 할 때 $N$번째 항이 $T(N)/N$인 수열이 $C$로 수렴함을 보여라.
:::

:::solution
**1.** [[sum-of-euler-phi-over-divisors|약수 위의 오일러 피 함수의 합]]의 (3)에 의해 $\varphi(n) = \sum_{d \mid n} \mu(d) \frac{n}{d}$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)로 양변에 $\frac{1}{n}$을 곱하면 첫 식이 된다. $d$에서의 값이 $\mu(d)/d$인 산술함수를 $f$라 하면 $\frac{\varphi(n)}{n} = \sum_{d \mid n} f(d)$이고, [[dirichlet-convolution|디리클레 곱]]의 (7)의 둘째 식을 $x = N$에 쓰면
$$
\begin{aligned}
T(N) &= \sum_{n=1}^{N} \sum_{d \mid n} f(d) \\
&= \sum_{d=1}^{N} f(d) \left\lfloor \frac{N}{d} \right\rfloor
\end{aligned}
$$
이다. $N$은 정수이므로 [[floor-function|바닥 함수]]의 (3)에 의해 $\lfloor N \rfloor = N$이다.

**2.** $1 \le n \le 6$에서 $\varphi(n)$은 차례로 $1, 1, 2, 2, 4, 2$이므로
$$
\begin{aligned}
T(6) &= 1 + \frac{1}{2} + \frac{2}{3} \\
&\quad + \frac{2}{4} + \frac{4}{5} + \frac{2}{6} \\
&= \frac{114}{30} = \frac{19}{5}
\end{aligned}
$$
이다. 분모를 $30$으로 맞추면 분자는 $30 + 15 + 20 + 15 + 24 + 10 = 114$이다. [[mobius-function|뫼비우스 함수]]의 (3)에 의해 $\mu(1) = 1$, $\mu(2) = \mu(3) = \mu(5) = -1$, $\mu(4) = \mu(2^2) = 0$이고, (2)의 곱셈성으로 $\mu(6) = \mu(2)\mu(3) = 1$이다. $\lfloor 6/d \rfloor$는 $d = 1, \dots, 6$에서 차례로 $6, 3, 2, 1, 1, 1$이므로 1의 식은
$$
\begin{aligned}
&6 - \frac{3}{2} - \frac{2}{3} + 0 - \frac{1}{5} + \frac{1}{6} \\
&\quad = \frac{180 - 45 - 20 - 6 + 5}{30} = \frac{19}{5}
\end{aligned}
$$
이고 같다.

**3.** [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1)과 1에 의해
$$
\begin{aligned}
&N \sum_{d=1}^{N} \frac{\mu(d)}{d^2} - T(N) \\
&\quad = \sum_{d=1}^{N} \frac{\mu(d)}{d} \Bigl( \frac{N}{d} - \Bigl\lfloor \frac{N}{d} \Bigr\rfloor \Bigr)
\end{aligned}
$$
이다. $d = 1$의 항은 $N - \lfloor N \rfloor = 0$이다. [[sum-of-mobius-over-n|1/n 을 곱한 뫼비우스 함수의 합]]의 (1)에 의해 $0 \le \frac{N}{d} - \lfloor \frac{N}{d} \rfloor < 1$이고, 뫼비우스 함수의 (4)의 (iii)에 의해 $|\mu(d)| \le 1$이므로 각 항의 절댓값은 $\frac{1}{d}$ 이하이다. 유한 합의 선형성과 부등식의 (5)와 (3), [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (5)에 의해
$$
\begin{aligned}
&\Bigl| N \sum_{d=1}^{N} \frac{\mu(d)}{d^2} - T(N) \Bigr| \\
&\quad \le \sum_{d=2}^{N} \frac{1}{d} \le \ln N
\end{aligned}
$$
이다.

**4.** *급수의 수렴.* $\bigl| \mu(n)/n^2 \bigr| \le 1/n^2$이고, [[comparison-test|비교 판정법]]의 (6)에 의해 $1/n^2$의 급수가 수렴하므로 같은 항목의 (2)에 의해 $|\mu(n)/n^2|$의 급수가 수렴한다. [[absolute-convergence|절대수렴]]의 (1)에 의해 $\mu(n)/n^2$의 급수는 수렴한다. 그 부분합을 $C_N = \sum_{d=1}^{N} \mu(d)/d^2$로 쓰면 $(C_N)$은 $C$로 수렴한다.

*나머지.* $u_N = \frac{T(N)}{N} - C_N$으로 두면 3에 의해 $|u_N| \le \frac{\ln N}{N}$이다. [[laws-of-logarithm|로그의 성질]]의 (4)와 [[natural-logarithm|자연로그]]의 (6)에 의해
$$
\begin{aligned}
\ln N &= 2 \ln \sqrt{N} \\
&\le 2(\sqrt{N} - 1) < 2\sqrt{N}
\end{aligned}
$$
이고, $N = \sqrt{N}\sqrt{N}$이므로 $|u_N| < \frac{2}{\sqrt{N}}$이다. $\varepsilon > 0$이면 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $\frac{4}{\varepsilon^2} < M$인 자연수 $M$이 있다. $N \ge M$이면 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\frac{2}{\varepsilon} = \sqrt{4/\varepsilon^2} < \sqrt{N}$이므로 $|u_N| < \frac{2}{\sqrt{N}} < \varepsilon$이다. 곧 $(u_N)$은 $0$으로 수렴한다.

[[limit-of-sum-and-product|극한의 사칙연산]]의 (1)에 의해 $\frac{T(N)}{N} = C_N + u_N$인 수열은 $C + 0 = C$로 수렴한다. 계산하면 $C_{20000} \approx 0.6079$이다.
:::

:::exercise[로그로 나눈 약수의 개수]
1. $0$ 이상인 모든 정수 $k$에서 $d(6^k) = (k + 1)^2$임을 보여라.
2. 모든 실수 $M$에 대하여 $n \ge 2$이고 $d(n) > M \ln n$인 자연수 $n$이 있음을 보여라. 따라서 [[divisor-summatory-function|약수의 개수의 합]]의 (4)의 (ii)에서 평균을 빼고 "$d(n) \le C \ln n$인 상수 $C$가 있다"고 읽으면 거짓이다.
:::

:::solution
**1.** $2 \nmid 3^k$이다. $2$가 $3^k$를 나눈다면 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $2 = 3^j$인 $0 \le j \le k$가 있어야 하는데, $3^0 = 1 \ne 2$이고 $j \ge 1$이면 같은 항목의 (2)에 의해 $3 \mid 3^j$이므로 $3 \mid 2$가 되어 모순이다. 같은 항목의 (4)에 의해 $\gcd(2^k, 3^k) = 1$이다.

[[squarefree-number|제곱 인수가 없는 수]]의 (4)에 의해 정수의 거듭제곱은 실수의 거듭제곱과 같고, [[real-power|양수의 실수 거듭제곱]]의 (4)의 (iv)에 의해 $6^k = (2 \cdot 3)^k = 2^k 3^k$이다. [[divisor-functions|약수의 개수와 합]]의 (2)에 의해 $d$는 곱셈적이고 (3)에 의해
$$
\begin{aligned}
d(6^k) &= d(2^k)\, d(3^k) \\
&= (k + 1)(k + 1)
\end{aligned}
$$
이다.

**2.** [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln 2 < 1$이고 $\ln 3 \le 3 - 1 = 2$이므로, [[laws-of-logarithm|로그의 성질]]의 (1)에 의해 $\ln 6 = \ln 2 + \ln 3 < 3$이다. 자연수 $k$에 대하여 로그의 성질의 (3)에 의해 $\ln 6^k = k \ln 6$이고, $0 < \ln 6^k < 3k$이다(자연로그의 (3)). 1에 의해 $d(6^k) = (k + 1)^2 > k^2$이므로
$$
d(6^k) > k^2 = \frac{k}{3} \cdot 3k > \frac{k}{3} \ln 6^k
$$
이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $3M < k$인 자연수 $k$가 있고, $n = 6^k \ge 6$으로 두면 $\frac{k}{3} > M$이고 $\ln n > 0$이므로
$$
d(n) > \frac{k}{3} \ln n > M \ln n
$$
이다.

한 소수의 거듭제곱만으로는 이렇게 되지 않는다. $d(2^k) = k + 1$이고 $\ln 2^k = k \ln 2$이므로, 자연로그의 (6)의 $\ln 2 > \frac{1}{2}$에 의해 $k \ge 1$에서 $d(2^k) \le 2k < 4 \ln 2^k$이다. 소인수가 둘이어서 약수의 개수가 지수의 제곱으로 자란다.
:::
