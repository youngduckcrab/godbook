---
title: n의 위수가 큰 작은 소수
title_en: A Small Prime Modulo Which n Has Large Order
aliases: [AKS 판정의 법 r의 존재, AKS modulus, small prime with large multiplicative order]
kind: theorem
field: number-theory
msc: ["11A07", "11N05", "11Y11"]
level: undergrad
summary: 2 이상인 정수 n에 대하여 L을 n의 자연로그를 2의 자연로그로 나눈 수라 하면, n을 나누지 않고 법 r에서 n의 위수가 L의 제곱보다 큰 소수 r이 있다. n이 3 이상이면 그런 가장 작은 소수 r은 L의 일곱제곱 이하이다.
requires: [divisibility, prime-number, greatest-common-divisor, congruence-modulo-n, euclids-lemma, well-ordering-principle, euler-phi-function, group-of-units-modulo-n, order-modulo-n, prime-power-divisors, set-of-primes-is-infinite, squarefree-number, prime-counting, chebyshev-bounds-for-primes, distinct-prime-factors-bound, order-properties-of-reals, archimedean-property, power-of-a-real-number, natural-logarithm, laws-of-logarithm, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-of-integers-and-squares, number-of-elements-is-unique]
proof: full
sources:
  - ref: schoof-four-primality-testing-algorithms
    loc: "2절 A deterministic polynomial time primality test, Algorithm 2.2의 (ii)와 Proof of correctness, p.8; Running time analysis의 r의 어림, pp.8–9"
    checked: original
    note: "출처의 Algorithm 2.2 (ii)는 n 과 n^i − 1 (i ≤ (log n/log 2)²) 을 모두 나누지 않는 가장 작은 소수 r 을 찾는다. (1)이 그 조건과 위수의 조건이 같다는 것이다(출처는 i = 0 도 넣어 적지만 n^0 − 1 = 0 은 모든 소수로 나누어떨어지므로 이 사이트는 i ≥ 1 만 쓴다). 출처는 r 보다 작은 소수가 모두 그 곱을 나눈다는 것에서 r = O((log n)^5) 를 얻고, 이때 소수의 로그의 합이 cr 이상이라는 것을 'weak and easily provable form of the prime number theorem' 으로 인용한다. 이 사이트는 같은 곱을 쓰되, 상수를 밝히려고 소수의 개수의 체비쇼프 아래 어림과 서로 다른 소인수의 개수의 어림을 써서 지수가 7 인 (3)을 얻는다. 지수는 출처의 5 보다 크다. (2)의 r > L² 도 출처가 r 이 n 의 위수보다 크다는 것에서 적는다(p.8)."
  - ref: menon-understanding-the-aks-algorithm
    loc: "3.3절 Proof of Correctness, Lemma 3.3.2, Note 1, Note 2, pp.12–13"
    checked: original
    note: "출처는 n > 2 에서 위수가 log² n 보다 큰 r 이 log⁵ n 이하에 있다고 진술하고, log⁵ n 이하인 소수의 곱의 아래 어림을 소수 정리에서 가져온다. 출처의 r 은 소수라는 조건이 없다. n = 2 일 때 그런 가장 작은 r 이 3 이라는 것도 적혀 있고, 이것은 반례 '$n$이 $2$일 때'와 겹친다. Note 2 의 r > log² n 이 (2)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n \ge 2$인 정수 $n$에 대하여 실수

$$
L = \frac{\ln n}{\ln 2}
$$

을 생각한다. $\ln$은 [[natural-logarithm|자연로그]]이다. $n \ge 2$이므로 $L \ge 1$이고, $n = 2^e$이면 $L = e$이다. $L^2$, $L^7$은 [[power-of-a-real-number|실수의 거듭제곱]]이다. $r$이 $r \nmid n$인 [[prime-number|소수]]이면 $\gcd(n, r) = 1$이고, $\operatorname{ord}_r(n)$은 [[order-modulo-n|법 r에서 n의 위수]]이다. 다음이 성립한다.

1. (위수의 조건) $m$이 자연수이고 $r$이 소수라 하자. "$r \nmid n$이고 $\operatorname{ord}_r(n) > m$"인 것은 정확히 $r$이 $n$을 나누지 않고 $1 \le i \le m$인 모든 정수 $i$에서 $n^i - 1$도 나누지 않을 때이다. 또 $m$이 $m \le L^2$인 가장 큰 자연수이면, $\operatorname{ord}_r(n) > L^2$인 것은 정확히 $\operatorname{ord}_r(n) > m$일 때이다.
2. (존재) $r \nmid n$이고 $\operatorname{ord}_r(n) > L^2$인 소수 $r$이 있다. 따라서 그런 소수 가운데 가장 작은 것이 있다. 그런 소수 $r$은 모두 $r > L^2$과 $r \ge 3$을 만족한다.
3. (크기) $n \ge 3$이면 (2)의 가장 작은 소수 $r$은
   $$
   r \le L^7
   $$
   을 만족한다.
:::

:::english
For an integer $n \ge 2$ consider the real number

$$
L = \frac{\ln n}{\ln 2},
$$

where $\ln$ is the natural logarithm. Since $n \ge 2$, we have $L \ge 1$, and $L = e$ when $n = 2^e$. Here $L^2$ and $L^7$ are powers of a real number. If $r$ is a prime with $r \nmid n$, then $\gcd(n, r) = 1$, and $\operatorname{ord}_r(n)$ denotes the order of $n$ modulo $r$.

1. (The order condition) Let $m$ be a natural number and $r$ a prime. Then "$r \nmid n$ and $\operatorname{ord}_r(n) > m$" holds if and only if $r$ divides neither $n$ nor $n^i - 1$ for any integer $i$ with $1 \le i \le m$. Moreover, if $m$ is the largest natural number with $m \le L^2$, then $\operatorname{ord}_r(n) > L^2$ if and only if $\operatorname{ord}_r(n) > m$.
2. (Existence) There is a prime $r$ with $r \nmid n$ and $\operatorname{ord}_r(n) > L^2$. Hence there is a smallest such prime. Every such prime $r$ satisfies $r > L^2$ and $r \ge 3$.
3. (Size) If $n \ge 3$, then the smallest prime $r$ in (2) satisfies
   $$
   r \le L^7.
   $$
:::

## 직관

뒤에서 $n$이 소수인지 알아볼 때, $X^r = 1$인 세계에서 계산하려고 소수 $r$을 하나 잡습니다. 이때 $n$의 거듭제곱 $n, n^2, n^3, \dots$이 법 $r$에서 한참 동안 $1$로 돌아오지 않아야 합니다. 얼마나 한참이어야 하는지를 재는 수가 $L^2$입니다. $L$은 $2$를 몇 제곱하면 $n$이 되는지를 나타내므로, $n$을 이진법으로 쓴 자릿수와 거의 같은 크기입니다.

그런 $r$이 있다는 것은 쉽습니다. 나쁜 소수는 $n$이나 $n - 1$, $n^2 - 1$, …, $n^m - 1$ 가운데 하나를 나누는 소수인데, 이 수들의 곱은 정해진 자연수 하나이므로 소인수가 유한 개뿐입니다. 소수는 무한히 많으니 나쁘지 않은 소수가 남습니다.

크기를 재는 것도 같은 생각입니다. 자연수 $N$의 서로 다른 소인수는 $\ln N / \ln 2$개 이하입니다. $n$이 $16$ 이상일 때 위의 곱에 이것을 쓰면 나쁜 소수는 $L^5$개보다 적습니다. 한편 $x$ 이하인 소수는 $x/\ln x$에 어떤 상수를 곱한 만큼은 있습니다. 그래서 $x = L^7$까지 가면 소수의 개수가 나쁜 소수의 개수를 넘어서고, 그 안에 좋은 소수가 있습니다.

이 비교는 $L$이 $4$ 이상, 곧 $n$이 $16$ 이상일 때 합니다. $4 \le n \le 15$에서는 소수 $47$ 하나가, $n = 3$에서는 소수 $5$가 조건을 만족합니다.

## 증명

:::idea
나쁜 소수는 모두 $N = n(n - 1)(n^2 - 1) \cdots (n^m - 1)$의 소인수이다. $n \ge 16$에서는 $N$의 소인수의 개수의 위 어림과 $L^7$ 이하인 소수의 개수의 아래 어림을 견준다. $3 \le n \le 15$에서는 $r = 5$와 $r = 47$을 쓴다.
:::

:::hint
$1 \le i \le m$이면 $\ln(n^i - 1) \le i \ln n$이다.
:::

:::hint
$L \ge 4$이면 $\ln L \le \dfrac{L^2}{16} \ln 4$이다.
:::

:::hint
$46 = 2 \cdot 23$이므로 법 $47$에서의 위수는 $1$, $2$, $23$, $46$ 가운데 하나이다.
:::

:::proof
자연로그의 (3)에 의해 $0 < \ln 2 \le \ln n$이므로 $L \ge 1$이다. $n = 2^e$이면 [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $L = e$이다.

**(1)** $r \nmid n$이면 $1 \le i$인 정수 $i$에 대하여 $r \mid n^i - 1$인 것은 $n^i \equiv 1 \pmod r$인 것과 같다. 법 r에서의 위수의 (1)에 의해 $\operatorname{ord}_r(n)$은 그런 $i$ 가운데 가장 작은 것이므로, $\operatorname{ord}_r(n) > m$인 것은 정확히 $1 \le i \le m$인 어떤 $i$에서도 $r \mid n^i - 1$이 아닐 때이다. 이것이 첫째 문장이다. $m$이 $m \le L^2$인 가장 큰 자연수라 하자. $L^2 \ge 1$이므로 [[archimedean-property|아르키메데스 성질]]과 [[well-ordering-principle|정렬 원리]]의 (나)에 의해 그런 $m$이 있다. $o = \operatorname{ord}_r(n)$은 자연수이므로, $o \le L^2$인 것은 정확히 $o \le m$일 때이다.

**(2)** (1)의 둘째 문장의 $m$에 대하여
$$
N = n\,(n - 1)(n^2 - 1) \cdots (n^m - 1)
$$
이라 하자. $n \ge 2$이므로 인수는 모두 자연수이고 $N$도 자연수이다. [[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (2)에 의해 $N < r$인 소수 $r$이 있다. 이 $r$은 $N$을 나누지 않으므로 $N$의 어느 인수도 나누지 않고, (1)에 의해 $r \nmid n$이며 $\operatorname{ord}_r(n) > L^2$이다. 정렬 원리의 (2)에 의해 그런 소수 가운데 가장 작은 것이 있다.

$r$이 그런 소수라 하자. 위수의 (4)와 [[euler-phi-function|오일러 피 함수]]의 정의에 의해 $\operatorname{ord}_r(n) \le \varphi(r) \le r$이므로 $L^2 < r$이다. $r = 2$이면 위수의 (9)에 의해 $\operatorname{ord}_2(n) = 1 \le L^2$이 되어 어긋난다. 따라서 $r \ge 3$이다.

**(3)** 조건 "$r \nmid n$, $\operatorname{ord}_r(n) > L^2$, $r \le L^7$"을 만족하는 소수 $r$이 하나라도 있으면, (2)의 가장 작은 소수는 그 $r$ 이하이므로 $L^7$ 이하이다. 그런 $r$이 있음을 보인다.

*$n = 3$일 때.* $r = 5$로 둔다. $3^2 \equiv 4 \pmod 5$이므로 법 $5$에서 $3$의 위수는 $1$도 $2$도 아니고, $\varphi(5) = 4$의 약수이므로 $4$이다. $3 < 4$이므로 $L < 2$이고 $L^2 < 4$이다. $2^3 < 3^2$이므로 $3 \ln 2 < 2 \ln 3$, 곧 $L > \frac{3}{2}$이고 $L^7 > \frac{2187}{128} > 17 > 5$이다.

*$4 \le n \le 15$일 때.* $r = 47$로 둔다. $47$은 소수이고 $47 \nmid n$이다. $o = \operatorname{ord}_{47}(n)$은 $\varphi(47) = 46 = 2 \cdot 23$의 약수이다. $n - 1$과 $n + 1$은 $47$보다 작은 자연수이므로 $47$은 $n - 1$도, $(n - 1)(n + 1) = n^2 - 1$도 나누지 않는다. 따라서 $o$는 $1$도 $2$도 아니고, $23$이거나 $46$이다. $4 \le n < 16$이므로 $2 \le L < 4$이고, $L^2 < 16 < 23 \le o$, $L^7 \ge 2^7 = 128 > 47$이다.

*$n \ge 16$일 때.* $L \ge 4$이다. (1)의 둘째 문장의 $m$과 (2)의 $N$을 쓴다. $L^7$ 이하인 소수 가운데 $N$을 나누지 않는 것이 있음을 보이면 된다. 그 소수가 (1)에 의해 원하는 $r$이다.

*$N$의 소인수의 개수.* $1 \le i \le m$이면 $1 \le n^i - 1 < n^i$이므로 $0 \le \ln(n^i - 1) \le i \ln n$이다. 로그의 성질의 (1), 유한 합의 [[linearity-and-order-of-finite-sums|항별 비교]]와 [[sum-of-integers-and-squares|1부터 m까지의 합]]에 의해
$$
\begin{aligned}
\ln N &= \ln n + \sum_{i=1}^{m} \ln(n^i - 1) \\
&\le \Bigl(1 + \frac{m(m + 1)}{2}\Bigr) \ln n
\end{aligned}
$$
이다. $m \le L^2$이므로 양변을 $\ln 2$로 나누면
$$
\begin{aligned}
\frac{\ln N}{\ln 2} &\le \Bigl(1 + \frac{L^2(L^2 + 1)}{2}\Bigr) L \\
&= L + \frac{L^3}{2} + \frac{L^5}{2}
\end{aligned}
$$
이다.

*$L^7$ 이하인 소수의 개수.* 먼저 $\ln L$을 누른다. $v = \frac{L^2}{16}$이라 하면 $v \ge 1$이고 $L^2 = 16v$이다. $\ln 16 = 2 \ln 4$이므로 $2 \ln L = 2 \ln 4 + \ln v$이다. 자연로그의 (6)에 의해 $\ln v \le v - 1$이고 $\ln 4 = 2 \ln 2 > 1$이므로
$$
\begin{aligned}
\ln L &\le \ln 4 + \frac{v - 1}{2} \\
&\le \ln 4 + (v - 1) \ln 4 \\
&= \frac{L^2}{16} \ln 4 = \frac{L^2}{8} \ln 2
\end{aligned}
$$
이다. $L > 1$이므로 $\ln L > 0$이고, 따라서 $\dfrac{L^2 \ln 2}{\ln L} \ge 8$이다. $L^7 \ge 2$이고 $\ln(L^7) = 7 \ln L$이므로, [[chebyshev-bounds-for-primes|체비쇼프의 소수 어림]]의 (5)에 의해 $L^7$ 이하인 소수의 집합 $\operatorname{Pr}(L^7)$에 대하여
$$
\begin{aligned}
|\operatorname{Pr}(L^7)| &\ge \frac{\ln 2}{2} \cdot \frac{L^7}{7 \ln L} - 1 \\
&= \frac{L^5}{14} \cdot \frac{L^2 \ln 2}{\ln L} - 1 \\
&\ge \frac{4}{7} L^5 - 1
\end{aligned}
$$
이다.

*견주기.* $L \ge 4$이므로 $1 \le \frac{L^5}{1024}$, $L \le \frac{L^5}{256}$, $L^3 \le \frac{L^5}{16}$이다. 그러므로
$$
\begin{aligned}
&1 + L + \frac{L^3}{2} + \frac{L^5}{2} \\
&\quad \le \frac{1 + 4 + 32 + 512}{1024} L^5 \\
&\quad = \frac{549}{1024} L^5 < \frac{4}{7} L^5
\end{aligned}
$$
이다. 마지막 부등식은 $549 \cdot 7 = 3843 < 4096 = 4 \cdot 1024$에서 나온다. 따라서
$$
\frac{\ln N}{\ln 2} < |\operatorname{Pr}(L^7)|
$$
이다. $\operatorname{Pr}(L^7)$의 소수가 모두 $N$을 나눈다면 [[distinct-prime-factors-bound|서로 다른 소인수의 개수]]의 (3)에 의해 $|\operatorname{Pr}(L^7)| \le \frac{\ln N}{\ln 2}$이 되어 어긋난다. 그러므로 $N$을 나누지 않는 소수 $r \le L^7$이 있다.
:::

## 예시와 반례

:::example[$n = 16$]
$L = 4$이므로 $L^2 = 16$이고 $m = 16$입니다. $16$을 나누지 않는 소수
$$
\begin{gathered}
3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19, \\
23,\ 29,\ 31,\ 37,\ 41,\ 43
\end{gathered}
$$
을 법으로 하는 $16$의 위수는 차례로
$$
\begin{gathered}
1,\ 1,\ 3,\ 5,\ 3,\ 2,\ 9, \\
11,\ 7,\ 5,\ 9,\ 5,\ 7
\end{gathered}
$$
이고 모두 $16$ 이하입니다. 법 $47$에서는 위수가 $23$입니다. 위수가 처음으로 $16$보다 큰 곳은 $r = 47$입니다. $L^7 = 16384$이므로 (3)의 어림은 이 $n$에서 넉넉합니다.
:::

:::example[$n = 561$]
$L$은 약 $9.13$이고 $L^2$은 약 $83.39$이므로 $m = 83$입니다. (2)에 의해 $r > 83$이고, $83$ 다음 소수는 $89$입니다. $561 = 6 \cdot 89 + 27$이고 법 $89$에서 $27$의 위수는 $88$이므로 $r = 89$입니다. 위수는 $88$의 약수이므로 $27^8 \equiv 39$와 $27^{44} \equiv -1 \pmod{89}$이 $1$과 합동이 아니라는 것으로 확인할 수 있습니다. $88 = 2^3 \cdot 11$이므로 $88$보다 작은 약수는 $8$이나 $44$를 나누기 때문입니다.
:::

:::counterexample[$n$이 $2$일 때]
$L = 1$이므로 $L^2 = L^7 = 1$입니다. 법 $3$에서 $2$의 위수는 $2 > 1$이므로 (2)의 가장 작은 소수는 $r = 3$입니다. $3 > 1 = L^7$이어서 (3)의 결론은 $n = 2$에서 성립하지 않습니다.
:::

## 확인 질문

:::check[$n = 4$일 때 (2)의 가장 작은 소수는 무엇인가?]
$L = 2$이므로 위수가 $4$보다 커야 합니다. 법 $3$, $5$, $7$에서 $4$의 위수는 차례로 $1$, $2$, $3$이고 법 $11$에서는 $5$입니다. 그러므로 $r = 11$이고, $L^7 = 128$보다 작습니다.
:::

:::check[(1)에서 $i = 0$도 넣어 "$n^0 - 1$을 나누지 않는다"를 요구하면 어떻게 되는가?]
$n^0 - 1 = 0$은 모든 소수로 나누어떨어지므로 조건을 만족하는 소수가 하나도 없게 됩니다. 그래서 $i$는 $1$부터 셉니다.
:::
