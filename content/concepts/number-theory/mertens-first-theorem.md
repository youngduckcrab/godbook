---
title: 메르텐스의 제1 정리
title_en: Mertens' First Theorem
aliases: [메르텐스의 첫째 정리, 소수에 걸친 ln p / p 의 합, Mertens' first theorem, sum of log p over p]
kind: theorem
field: number-theory
msc: ["11N05"]
level: undergrad
summary: 2 이상인 정수 N 에서, N 이하인 소수 p 에 걸친 ln p / p 의 합 A(N) 과 ln N 의 차가 −2 − ln 2 보다 크고 ln 4 보다 작다는 것을 증명한다. 특히 그 차의 절댓값은 3 보다 작다. 계승의 로그를 르장드르 공식으로 소수 위의 합으로 쓰고 지수를 위아래로 어림하며, 소수의 거듭제곱에서 오는 몫 c_N 을 ln 2 + 1 보다 작게 누른다.
requires: [set, function, finite-set, number-of-elements-is-unique, prime-number, mathematical-induction, factorial, absolute-value, real-number-arithmetic, real-order-axioms, order-properties-of-reals, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, integrals-with-logarithm-and-exponential, prime-counting, sum-of-two-squares-theorem, legendre-formula-for-factorials, bounds-for-log-factorial, chebyshev-theta]
proof: full
sources:
  - ref: villarino-mertens-proof
    loc: 2.3절 'The First Grossehilfsatz' 의 Grossehilfsatz 1 과 (2.3.3) (p. 6), 3.5절 'Proof the the Grossehilfsatz 1' 의 Theorem 11 과 그 뒤의 증명 (pp. 14–18)
    checked: original
    note: "출처의 Grossehilfsatz 1 은 Σ_{p⩽x} ln p/p = ln x + R(x), |R(x)| < 2 를 진술한다(p. 6). 3.5절의 증명은 르장드르 공식으로 ln n! 을 Σ_{p⩽n} [n/p] ln p + Σ_{p²⩽n} [n/p²] ln p + ⋯ 로 펼치고 [n/p] 를 n/p − r_p 로 쓴 뒤 스털링 공식 (3.2.4)(3.2절 Theorem 8, p. 9 — 출처는 증명을 참고문헌 [10] 에 미룬다)를 넣어, n ⩾ 5 에서 ln n − Σ_{p⩽n} ln p/p 가 아래로는 −(1/n)Σ_{p⩽n} ln p/p 와(그 앞의 식 (3.5.7)의 해당 항은 −(1/n)Σ_{p⩽n} r_p ln p 이다), 위로는 1 + Σ_{p²⩽n} ln p/p² + Σ_{p³⩽n} ln p/p³ + ⋯ 사이에 있다고 적는다(p. 16). 아래쪽에는 Theorem 11 의 θ(x) < 2x (p. 14)를 Σ_{p⩽n} ln p < 2n 으로 쓰고, 위쪽의 거듭제곱 몫은 무한급수 Σ ln n/n² 의 값과 Σ 1/n² = π²/6 으로 9/π² 보다 작다고 계산한다(p. 17). 1 ⩽ n ⩽ 4 는 따로 다룬다. 이 항목은 같은 두 방향의 길을 정수 N 에서 가되, 스털링 공식 대신 계승의 로그의 거친 두 쪽 어림을, Theorem 11 대신 ϑ(x) < x ln 4 를, 무한급수 대신 유한 합 c_N ⩽ Σ_{k=2}^{N} ln k/(k(k − 1)) < ln 2 + 1 을 쓴다. 그래서 얻는 상수는 출처의 2 보다 거칠다(아래로 −2 − ln 2, 위로 ln 4). 출처는 3.5절 끝(p. 18)에 Dusart 의 결과로 Σ_{p⩽x} ln p/p − ln x 의 극한이 −1.3325822757… 이라고 적는다. 출처는 이 정리를 실수 x 에 대해 진술하고, 이 항목은 정수 N 에서만 진술한다. 반례 '지수를 N/p 로 바꾸어 위로 누르면'과 확인 질문 '$N = 3$ 에서 $\\ln N! \\ge N A(N)$ 이 성립하는가?'는 출처가 [n/p] 를 n/p − r_p 로 쓰고 r_p 의 항을 아래쪽 어림으로 남기는 것과 같은 발상이다."
  - ref: mestrovic-infinitude-of-primes-survey
    loc: 2.4절의 Remarks 문단 (p. 21)
    checked: original
    note: "출처는 메르텐스의 첫째 정리가 |Σ_{p≤n} log p/p − log n| 이 유계이고 실제로 4 보다 작다는 것을 말한다고 적고, 이것에서 Σ_p log p/p 의 발산과 소수의 무한성이 따른다고 적는다. 증명은 적지 않고 야글롬 형제의 문제집을 가리킨다. 같은 문단은 그 앞에서 드 폴리냐크 공식(르장드르 공식) ν_p(n!) = Σ_k ⌊n/p^k⌋ 로 Σ_p log p/p 의 발산을 보이는 에르되시와 코헨의 짧은 증명을 소개한다(p. 21). 이 항목의 (1)도 같은 공식으로 ln N! 을 소수 위의 합으로 끼운다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. N = 2…10⁵ 에서 세 정리의 어림 재계산, 조건부 정리의 출처 주장 원문 검색."
added: 2026-12-15
---

:::statement
소수, $\operatorname{Pr}(x)$와 소수 위의 합 $\sum_{p \le x}$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이며, 계승 $N!$은 [[factorial|계승]]의 것이다. 체비쇼프 함수 $\vartheta$는 [[chebyshev-theta|체비쇼프 함수 ϑ]]의 것이고, 실수의 유한 합 $\sum_{k=2}^{N}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

$N$을 $N \ge 2$인 정수라 하고
$$
\begin{aligned}
A(N) &= \sum_{p \le N} \frac{\ln p}{p}, \\
c_N &= \sum_{p \le N} \frac{\ln p}{p(p - 1)}
\end{aligned}
$$
로 둔다. 소수 $p$는 $2$ 이상이므로 두 합의 항은 실수이다. 이름 $A(N)$, $c_N$은 이 진술 안에서 쓰는 이름이다. 다음이 성립한다.

1. (계승의 로그를 소수 위의 합으로 끼우기)
   $$
   \begin{aligned}
   &N A(N) - \vartheta(N) \\
   &\quad \le \ln N! \\
   &\quad \le N A(N) + N c_N
   \end{aligned}
   $$
   이다.
2. (소수의 거듭제곱에서 오는 몫) $0 < c_N$이고
   $$
   \begin{aligned}
   c_N &\le \sum_{k=2}^{N} \frac{\ln k}{k(k - 1)} \\
   &\le \ln 2 + 1 - \frac{1}{N - 1} - \frac{\ln N}{N}
   \end{aligned}
   $$
   이다. 따라서 $c_N < \ln 2 + 1$이다.
3. (**메르텐스의 제1 정리**, Mertens' first theorem)
   $$
   \begin{aligned}
   -2 - \ln 2 &< -1 + \frac{1}{N} - c_N \\
   &\le A(N) - \ln N \\
   &< \ln 4
   \end{aligned}
   $$
   이다.
4. (절댓값으로) $|A(N) - \ln N| < 3$이다.
:::

:::english
Primes, $\operatorname{Pr}(x)$ and sums over primes $\sum_{p \le x}$ are as in the entry on the set and number of primes up to $x$; $\ln$ is the natural logarithm and $N!$ is the factorial. The Chebyshev function $\vartheta$ is as in its entry, and finite sums $\sum_{k=2}^{N}$ are finite sums of real numbers.

Let $N \ge 2$ be an integer and put
$$
\begin{aligned}
A(N) &= \sum_{p \le N} \frac{\ln p}{p}, \\
c_N &= \sum_{p \le N} \frac{\ln p}{p(p - 1)}.
\end{aligned}
$$
Every prime $p$ is at least $2$, so the terms of both sums are real numbers. The names $A(N)$ and $c_N$ are used only within this statement. Then the following hold.

1. (Bracketing the logarithm of the factorial by sums over primes)
   $$
   \begin{aligned}
   &N A(N) - \vartheta(N) \\
   &\quad \le \ln N! \\
   &\quad \le N A(N) + N c_N.
   \end{aligned}
   $$
2. (The contribution of prime powers) $0 < c_N$ and
   $$
   \begin{aligned}
   c_N &\le \sum_{k=2}^{N} \frac{\ln k}{k(k - 1)} \\
   &\le \ln 2 + 1 - \frac{1}{N - 1} - \frac{\ln N}{N}.
   \end{aligned}
   $$
   Hence $c_N < \ln 2 + 1$.
3. (**Mertens' first theorem**)
   $$
   \begin{aligned}
   -2 - \ln 2 &< -1 + \frac{1}{N} - c_N \\
   &\le A(N) - \ln N \\
   &< \ln 4.
   \end{aligned}
   $$
4. (In absolute value) $|A(N) - \ln N| < 3$.
:::

## 직관

소수 $p$가 $N!$을 몇 번 나누는지는 대략 $N/p$번입니다. 그래서 $\ln N! = \sum_{p \le N} (\text{지수}) \ln p$에서 지수를 $N/p$로 바꾸면 $N A(N)$이 되고, $\ln N!$은 $N \ln N$에 가까우므로 $A(N)$은 $\ln N$에 가깝습니다. 비유하자면 가게의 매출 $\ln N!$을 손님 수 $N$으로 나눈 객단가가 $\ln N$쯤인데, 그 매출을 소수라는 상품별로 나눠 적은 것이 $A(N)$입니다.

어긋남은 두 곳에서 생깁니다. 지수는 $\lfloor N/p \rfloor$부터 시작하므로 $N/p$보다 많아야 $1$ 작고, 그 부족분에 $\ln p$를 곱해 모으면 $\vartheta(N)$ 이하입니다. 또 $p^2, p^3, \dots$도 $N!$에 몫을 보태므로 지수는 $N/p$보다 클 수 있는데, 그 초과분은 $N/(p(p-1))$보다 작고, 모으면 $N c_N$입니다. $\vartheta(N) < N \ln 4$와 $c_N < \ln 2 + 1$이 두 어긋남을 $N$의 상수배로 누르므로, $N$으로 나눈 $A(N) - \ln N$은 $N$에 상관없는 두 상수 사이에 놓입니다.

## 증명

:::idea
$\ln N!$을 두 번 쓴다. 한 번은 르장드르 공식으로 소수 위의 합으로, 한 번은 $N \ln N$ 근처의 수로 쓰고, 둘을 맞대어 $A(N)$을 끼운다.
:::

:::hint
$N!$에서 $p$의 지수 $e$는 $N/p - 1 < e < N/(p - 1)$을 만족합니다. $\ln p$를 곱해 $p \le N$에 걸쳐 더해 보세요.
:::

:::hint
$\sum_{k=2}^{N} \ln k/(k(k-1))$의 어림은 $N$에 대한 귀납으로 합니다. 한 칸 늘릴 때 필요한 것은 $\ln(N + 1) - \ln N \le 1/(N - 1)$입니다.
:::

:::proof
아래에서 $p$는 소수이고 $2 \le p$이므로 $1 < p$이며 [[natural-logarithm|자연로그]]의 (3)에 의해 $0 < \ln p$이다. 또 $2 \le N$이므로 $0 < \ln N$이다.

**(1)** 소수 $p$마다 $e_p$를 $N!$에서 $p$의 지수라 하자. [[legendre-formula-for-factorials|르장드르 공식]]의 (4)에 의해
$$
\ln N! = \sum_{p \le N} e_p \ln p
$$
이고, 르장드르 공식의 (3)에 의해 $p \le N$인 소수마다
$$
\frac{N}{p} - 1 < e_p < \frac{N}{p - 1}
$$
이다. [[real-number-arithmetic|실수의 계산 법칙]]에 의해
$$
\frac{N}{p - 1} = \frac{N}{p} + \frac{N}{p(p - 1)}
$$
이다($p - 1$과 $p$가 $0$이 아니므로 $\frac{1}{p - 1} - \frac{1}{p} = \frac{p - (p - 1)}{p(p - 1)}$). 양수 $\ln p$를 곱하면([[order-properties-of-reals|실수의 순서의 성질]]) 두 부등식
$$
\begin{aligned}
e_p \ln p &\ge \Bigl(\frac{N}{p} - 1\Bigr) \ln p, \\
e_p \ln p &\le \frac{N \ln p}{p} + \frac{N \ln p}{p(p - 1)}
\end{aligned}
$$
이다. [[prime-counting|x 이하인 소수의 집합과 개수]]의 정의에 의해 $\sum_{p \le N}$은 유한집합 $\operatorname{Pr}(N)$ 위의 합이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii)로 $p \le N$에 걸쳐 더하고 (4)의 (i)로 나누어 쓰면
$$
\begin{aligned}
&N \sum_{p \le N} \frac{\ln p}{p} - \sum_{p \le N} \ln p \\
&\quad \le \ln N! \\
&\quad \le N \sum_{p \le N} \frac{\ln p}{p} + N \sum_{p \le N} \frac{\ln p}{p(p - 1)}
\end{aligned}
$$
이다. 왼쪽의 둘째 합은 [[chebyshev-theta|체비쇼프 함수 ϑ]]의 정의에 의해 $\vartheta(N)$이므로 (1)이 성립한다.

**(2)** 먼저 $0 < c_N$이다. $2 \le N$이므로 $2 \in \operatorname{Pr}(N)$이고, 모든 소수 $p$에서 $0 < \ln p / (p(p - 1))$이므로 유한집합 위의 합의 (5)의 (iii)을 $E = \{2\}$에 쓰고 (1)의 (iii)을 쓰면 $c_N \ge \ln 2/2 > 0$이다.

다음으로 $2 \le k$인 정수 $k$마다 $f(k) = \ln k/(k(k - 1))$로 두면 $0 \le f(k)$이므로, x 이하인 소수의 집합과 개수의 (6)에 의해 $c_N \le \sum_{k=2}^{N} f(k)$이다. 이 합을 $D_N$이라 쓰고
$$
\begin{aligned}
D_N &\le \ln 2 + 1 - \frac{1}{N - 1} \\
&\qquad - \frac{\ln N}{N} \qquad (\ast)
\end{aligned}
$$
를 $N \ge 2$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $N = 2$이면 [[finite-sum-of-reals|실수의 유한 합]]의 (2)에 의해 $D_2 = f(2) = \ln 2/2$이고, 오른쪽은 $\ln 2 + 1 - 1 - \ln 2/2 = \ln 2/2$이므로 $(\ast)$가 등호로 성립한다. $N \ge 2$에서 $(\ast)$가 성립한다고 하자. 실수의 유한 합의 (3)에 의해 $D_{N+1} = D_N + \ln(N + 1)/((N + 1)N)$이므로
$$
\begin{aligned}
D_{N+1} &\le \ln 2 + 1 - \frac{1}{N - 1} - \frac{\ln N}{N} \\
&\qquad + \frac{\ln(N + 1)}{N(N + 1)}
\end{aligned}
$$
이다. 이 오른쪽이 $\ln 2 + 1 - \frac{1}{N} - \frac{\ln(N + 1)}{N + 1}$ 이하임을 보이면 된다. 실수의 계산 법칙에 의해
$$
\begin{aligned}
&\frac{\ln(N + 1)}{N(N + 1)} + \frac{\ln(N + 1)}{N + 1} \\
&\quad = \frac{\ln(N + 1)}{N}, \\
&\frac{1}{N} - \frac{1}{N - 1} = -\frac{1}{N(N - 1)}
\end{aligned}
$$
이므로, 보일 것은 $\ln(N + 1)/N - 1/(N(N - 1)) \le \ln N / N$, 곧 양수 $N$을 곱한
$$
\ln(N + 1) - \ln N \le \frac{1}{N - 1}
$$
이다. [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (5)에 의해 $\ln(N + 1) - \ln N < 1/N$이고 $1/N < 1/(N - 1)$이므로 이것이 성립한다. 따라서 $(\ast)$는 $N + 1$에서도 성립한다.

$(\ast)$의 오른쪽에서 $1/(N - 1) > 0$이고 $\ln N/N > 0$이므로 $D_N < \ln 2 + 1$이고, 따라서 $c_N < \ln 2 + 1$이다.

**(3)의 위쪽** [[bounds-for-log-factorial|계승의 로그의 어림]]의 (3)에 의해 $\ln N! \le N \ln N$이고, (1)과 함께 $N A(N) - \vartheta(N) \le N \ln N$이다. 체비쇼프 함수 ϑ의 (5)의 (ii)에 의해 $\vartheta(N) < N \ln 4$이므로 $N A(N) < N \ln N + N \ln 4$이고, 양수 $N$으로 나누면 $A(N) - \ln N < \ln 4$이다.

**(3)의 아래쪽** 계승의 로그의 어림의 (2)에 의해 $\ln N! \ge N \ln N - N + 1$이고, (1)과 함께 $N \ln N - N + 1 \le N A(N) + N c_N$이다. 양수 $N$으로 나누면
$$
-1 + \frac{1}{N} - c_N \le A(N) - \ln N
$$
이다. (2)에 의해 $-c_N > -\ln 2 - 1$이고 $1/N > 0$이므로 왼쪽은 $-2 - \ln 2$보다 크다.

**(4)** [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\ln 4 = \ln(2^2) = 2 \ln 2$이고, 자연로그의 (6)에 의해 $\ln 2 < 1$이므로 $\ln 4 < 2 < 3$이고 $-2 - \ln 2 > -3$이다. 따라서 (3)에 의해 $-3 < A(N) - \ln N < 3$이고, [[absolute-value|절댓값]]의 정의에 의해 $|A(N) - \ln N| < 3$이다.
:::

## 예시와 반례

:::example[N = 5 에서 세 수]
$\operatorname{Pr}(5) = \{2, 3, 5\}$이므로 $A(5) = \tfrac{\ln 2}{2} + \tfrac{\ln 3}{3} + \tfrac{\ln 5}{5} \approx 1.0347$, $\ln 5 \approx 1.6094$이고 $A(5) - \ln 5 \approx -0.5748$입니다. $c_5 = \tfrac{\ln 2}{2} + \tfrac{\ln 3}{6} + \tfrac{\ln 5}{20} \approx 0.6101$이므로 (3)의 가운데 아래 어림은 $-1 + \tfrac15 - c_5 \approx -1.4101$입니다. 실제 차 $-0.5748$은 $-1.4101$과 $\ln 4 \approx 1.3863$ 사이에 있습니다. (1)은 $\vartheta(5) = \ln 30 \approx 3.4012$, $\ln 5! = \ln 120 \approx 4.7875$로 $1.7721 \le 4.7875 \le 8.2241$입니다.
:::

:::counterexample[지수를 N/p 로 바꾸어 위로 누르면]
(1)의 오른쪽에서 $N c_N$을 빼면 틀릴 수 있습니다. $N = 4$이면 $4!$에서 $2$의 지수는 $3$이고 $3$의 지수는 $1$인데, $N/p$는 각각 $2$와 $4/3$입니다. $2$의 지수가 $N/2$를 넘는 것은 $4 = 2^2$이 한 번 더 나누기 때문입니다. 실제로
$$
\begin{aligned}
3 \ln 24 &= \ln 13824, \\
3 \cdot 4 A(4) &= 6 \ln 2 + 4 \ln 3 = \ln 5184
\end{aligned}
$$
이고 $13824 > 5184$이므로 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln 4! > 4 A(4)$입니다. 곧 $\ln N! \le N A(N)$은 $N = 4$에서 거짓이고, 소수의 거듭제곱의 몫 $N c_N$이 필요합니다.
:::

## 역사와 맥락

Villarino 는 메르텐스가 1874년 논문에서 두 개의 "Grossehilfsatz"(Villarino 는 란다우의 독일어 표현이라고 적습니다)를 증명했고, 그 첫째가 이 정리이며 $|R(x)| < 2$라는 명시적인 상수를 주었다고 적습니다. Villarino 는 스털링 공식을 쓰는 메르텐스의 증명을 풀어 씁니다. Meštrović 는 이 정리에서 $\sum_p \log p / p$의 발산과 소수의 무한성이 따른다고 적습니다.

## 확인 질문

:::check[$N = 3$ 에서 $\ln N! \ge N A(N)$ 이 성립하는가?]
성립하지 않습니다. $2 \ln 3! = \ln 36$이고 $2 \cdot 3 A(3) = 2\bigl(\tfrac32 \ln 2 + \ln 3\bigr) = \ln 8 + \ln 9 = \ln 72$이며 $36 < 72$입니다. 지수가 $N/p$보다 작을 수 있기 때문이고, (1)의 왼쪽은 그만큼 $\vartheta(N)$을 뺍니다.
:::

:::check[$c_N$ 은 $N$ 에 대해 단조증가하는가?]
그렇습니다. 항 $\ln p/(p(p - 1))$이 모두 $0$보다 크므로 $N \le M$이면 x 이하인 소수의 집합과 개수의 (5)의 (iii)에 의해 $c_N \le c_M$입니다. $c_N$이 바뀌는 것은 $N$이 소수일 때뿐입니다.
:::
