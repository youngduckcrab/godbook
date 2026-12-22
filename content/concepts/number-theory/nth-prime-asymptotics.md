---
title: n번째 소수의 크기
title_en: The Size of the nth Prime
aliases: [n번째 소수의 점근, p_n 과 n ln n 의 비, 이웃한 두 소수의 비, asymptotics of the nth prime]
kind: theorem
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: "n번째 소수 p_n 을 n ln n 으로 나눈 비는 1 로 수렴한다. 소수 정리의 비에 x = p_n 을 넣고, ln n 과 ln p_n 의 비가 1 로 수렴함을 보여 얻는다. 따라서 이웃한 두 소수의 비 p_{n+1}/p_n 도 1 로 수렴한다."
requires: [divisibility, prime-number, factorial, real-number-arithmetic, real-order-axioms, order-properties-of-reals, real-valued-function, sequence, limit-of-sequence, basic-limits, tail-of-a-sequence, comparison-with-null-sequence, limit-of-sum-and-product, sequences-and-continuity, sum-of-a-series, natural-logarithm, laws-of-logarithm, limit-at-infinity, limit-laws-at-infinity, limits-of-exponential-logarithm-and-powers, prime-counting, prime-number-theorem, sequence-of-primes]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "2절 Prime Number Theorem, Remark 2.4 (p. 5); 같은 절 첫 부분의 합성수의 열 (p. 3)"
    checked: original
    note: "진술 (3)은 출처의 Remark 2.4 이다. 출처는 n log n 을 p_n 으로 나눈 비의 극한을 계산한다. π(p_n) = n 을 넣어 log n/log p_n 의 극한으로 바꾸고, 그것을 q 가 ∞ 로 갈 때 log π(q)/log q 의 극한으로 바꾸어 구한다. 이 항목은 q 로 옮기지 않고 수열 n ln p_n/p_n 의 로그를 바로 쓴다. 반례 '(5)를 간격이 유계라는 말로 읽으면: 합성수가 이어지는 곳' 이 쓰는 이어진 합성수는 출처가 p. 3 에서 소수 사이의 간격이 얼마든지 클 수 있다고 하며 드는 n! + 2, n! + 3, …, n! + n 과 같은 꼴이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$번째 소수 $p_n$은 [[sequence-of-primes|n번째 소수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 수열은 [[sequence|수열]], 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이고, $n \ge 2$에서 정해진 항을 1부터 다시 번호 붙인 수열은 [[sum-of-a-series|급수의 합의 기호]]의 것이다. 모든 자연수 $n$에서 $1 < p_n$이므로 $0 < \ln p_n$이고, $n \ge 2$이면 $0 < \ln n$이다. 다음이 성립한다. (1), (2), (5)의 수열은 자연수 $n$마다 정해진 항의 수열이다.

1. ($p_n$에서의 비) $n$번째 항이 $\dfrac{n \ln p_n}{p_n}$인 수열은 $1$로 수렴한다.
2. (로그의 비) $n$번째 항이 $\dfrac{\ln n}{\ln p_n}$인 수열은 $1$로 수렴한다.
3. ($n$번째 소수의 크기) $n \ge 2$에서 정해진 항 $\dfrac{p_n}{n \ln n}$을 1부터 다시 번호 붙인 수열은 $1$로 수렴한다.
4. (부등식으로) $\alpha$, $\beta$가 $\alpha < 1 < \beta$인 실수이면 $2$ 이상인 자연수 $N$이 있어, $N$ 이상인 모든 자연수 $n$에서
   $$
   \alpha\,n \ln n < p_n < \beta\,n \ln n
   $$
   이다.
5. (이웃한 두 소수) $n$번째 항이 $\dfrac{p_{n+1}}{p_n}$인 수열은 $1$로 수렴한다. 따라서 $n$번째 항이 $\dfrac{p_{n+1} - p_n}{p_n}$인 수열은 $0$으로 수렴한다.
:::

:::english
The $n$th prime $p_n$ is that of the entry on the $n$th prime, and $\ln$ is the natural logarithm. Sequences are as in the entry on sequences, their convergence is as in the entry on limits of sequences, and the sequence obtained by renumbering from 1 the terms defined for $n \ge 2$ is as in the entry on sums of series. Since $1 < p_n$ for every natural number $n$, we have $0 < \ln p_n$; and if $n \ge 2$, then $0 < \ln n$. The following hold. The sequences in (1), (2) and (5) have a term for every natural number $n$.

1. (The ratio at $p_n$) The sequence with $n$th term $\dfrac{n \ln p_n}{p_n}$ converges to $1$.
2. (The ratio of logarithms) The sequence with $n$th term $\dfrac{\ln n}{\ln p_n}$ converges to $1$.
3. (The size of the $n$th prime) The sequence obtained by renumbering from 1 the terms $\dfrac{p_n}{n \ln n}$, defined for $n \ge 2$, converges to $1$.
4. (As inequalities) If $\alpha$ and $\beta$ are real numbers with $\alpha < 1 < \beta$, then there is a natural number $N \ge 2$ such that for every natural number $n \ge N$
   $$
   \alpha\,n \ln n < p_n < \beta\,n \ln n.
   $$
5. (Neighbouring primes) The sequence with $n$th term $\dfrac{p_{n+1}}{p_n}$ converges to $1$. Hence the sequence with $n$th term $\dfrac{p_{n+1} - p_n}{p_n}$ converges to $0$.
:::

## 직관

소수 정리는 수 $x$를 주면 그때까지의 소수가 대략 $x/\ln x$개라고 말합니다. 거꾸로 개수 $n$을 주고 "$n$번째 소수는 얼마쯤인가"를 물으면 $n = p_n/\ln p_n$쯤이므로 $p_n$은 $n \ln p_n$쯤입니다. 이것이 (1)입니다.

오른쪽에 아직 $p_n$이 남아 있습니다. 그런데 $p_n$은 $n$보다 로그 배쯤 클 뿐이어서, 로그를 한 번 취하면 그 차이는 $\ln \ln p_n$ 정도입니다. $\ln \ln p_n$은 $\ln p_n$에 비해 작으므로 $\ln p_n$을 $\ln n$으로 바꾸어도 비의 극한이 달라지지 않습니다. 그래서 $p_n$은 $n \ln n$쯤입니다.

(5)는 이웃한 소수 사이의 간격이 소수 자신의 크기에 비하면 작다는 말입니다. 간격 자체가 작다는 말은 아닙니다.

## 증명

:::idea
소수 정리의 비에 $x = p_n$을 넣으면 $|\operatorname{Pr}(p_n)| = n$이어서 (1)이 된다. (1)의 비는 $1$로 가므로 그 로그는 $0$으로 가고, 이것을 $\ln p_n$으로 나눈 식을 정리하면 (2)가 나온다. (3)은 (1)과 (2)의 몫이다.
:::

:::hint
$p_n$은 어떤 실수보다도 커집니다. 함수의 무한대에서의 극한에 이런 수열을 넣으면 어떻게 됩니까?
:::

:::hint
$a_n = n \ln p_n/p_n$의 로그는 $\ln n + \ln \ln p_n - \ln p_n$입니다. 양변을 $\ln p_n$으로 나누세요.
:::

:::hint
(5)에서는 $p_{n+1}/p_n$을 (3)의 이웃한 두 비와 $(n+1)/n$, $\ln(n+1)/\ln n$으로 나타내세요.
:::

:::proof
$n$번째 소수의 (1)에 의해 모든 자연수 $n$에서 $n + 1 \le p_n$이므로 $1 < p_n$이고, 자연로그의 (3)에 의해 $0 < \ln p_n$이다. $n \ge 2$이면 같은 까닭으로 $0 < \ln n$이다.
$$
a_n = \frac{n \ln p_n}{p_n}, \qquad y_n = \ln p_n
$$
으로 두면 모든 $n$에서 $0 < a_n$이고 $0 < y_n$이다. $n$번째 소수의 (4)에 의해 다음이 성립한다.

(가) 모든 실수 $K$에 대하여 자연수 $N$이 있어, $N$ 이상인 모든 자연수 $n$에서 $K < p_n$이다.

**1의 증명.** [[prime-number-theorem|소수 정리]]의 (1)에 의해 $x$에서의 값이 $|\operatorname{Pr}(x)| \ln x/x$인 함수 $(1, \infty) \to \mathbb{R}$는 $\infty$에서 $1$로 수렴한다($|\operatorname{Pr}(x)|$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이다). 모든 $n$에서 $p_n \in (1, \infty)$이므로, (가)와 [[limit-at-infinity|무한대에서의 극한]]의 (8)에 의해 $n$번째 항이 $|\operatorname{Pr}(p_n)| \ln p_n/p_n$인 수열은 $1$로 수렴한다. $n$번째 소수의 (3)의 (i)에 의해 $|\operatorname{Pr}(p_n)| = n$이므로 이 항은 $a_n$이다.

**2의 증명.** 먼저 $y_n$도 (가)와 같은 성질을 갖는다. 실수 $M$에 대하여 [[laws-of-logarithm|로그의 성질]]의 (5)에 의해 실수 $K$가 있어 $K < x$인 모든 양의 실수 $x$에서 $M < \ln x$이고, (가)의 $N$을 이 $K$에 대하여 잡으면 $N \le n$일 때 $M < y_n$이다.

[[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $(\ln y)/y$는 양의 실수 $y$의 함수로서 $\infty$에서 $0$으로 수렴하고, [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (4)에 의해 $1/y$도 그렇다. 모든 $y_n$이 양수이므로 무한대에서의 극한의 (8)을 두 함수와 수열 $(y_n)$에 쓰면, $n$번째 항이 $(\ln y_n)/y_n$인 수열과 $1/y_n$인 수열은 $0$으로 수렴한다.

자연로그의 (2)에 의해 $\ln$은 $1$에서 연속이므로, (1)과 [[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)에 의해 $n$번째 항이 $\ln a_n$인 수열은 $\ln 1 = 0$으로 수렴한다. 로그의 성질의 (1), (2)에 의해
$$
\ln a_n = \ln n + \ln y_n - y_n
$$
이고, $y_n \ne 0$으로 나누어 정리하면
$$
\frac{\ln n}{\ln p_n} = 1 - \frac{\ln y_n}{y_n} + (\ln a_n) \cdot \frac{1}{y_n}
$$
이다. [[limit-of-sum-and-product|극한의 사칙연산]]의 (1), (2), (3), (5)에 의해 오른쪽의 수열은 $1 - 0 + 0 \cdot 0 = 1$로 수렴한다.

**3의 증명.** $b_n = \ln n/\ln p_n$으로 두자. $n \ge 2$이면 $b_n \ne 0$이고
$$
\begin{aligned}
\frac{1}{a_n b_n} &= \frac{p_n}{n \ln p_n} \cdot \frac{\ln p_n}{\ln n} \\
&= \frac{p_n}{n \ln n}
\end{aligned}
$$
이다. 따라서 1부터 다시 번호 붙인 수열의 $j$번째 항은 $1/(a_{j+1} b_{j+1})$이다. (1), (2)와 [[tail-of-a-sequence|수열의 꼬리]]의 (1)에 의해 $j$번째 항이 $a_{j+1}$, $b_{j+1}$인 두 수열은 $1$로 수렴하고, 모든 $j$에서 $a_{j+1} b_{j+1} \ne 0$이므로 극한의 사칙연산의 (3), (4)에 의해 이 수열은 $1$로 수렴한다.

**4의 증명.** $c_j = \dfrac{p_{j+1}}{(j+1) \ln (j+1)}$로 두면 (3)에 의해 $(c_j)$는 $1$로 수렴한다. $1 - \alpha$와 $\beta - 1$ 가운데 크지 않은 쪽을 $\varepsilon$이라 하면 $0 < \varepsilon$이고, 자연수 $M$이 있어 $M$ 이상인 모든 $j$에서 $|c_j - 1| < \varepsilon$, 따라서 $\alpha < c_j < \beta$이다. $N = M + 1$로 두면 $2 \le N$이고, $N \le n$이면 $M \le n - 1$이므로 $\alpha < c_{n-1} < \beta$이다. 양수 $n \ln n$을 곱하면 된다.

**5의 증명.** $n \ge 2$라 하자. $c_{n-1}$과 $c_n$의 정의에 의해
$$
\frac{p_{n+1}}{p_n} = \frac{c_n}{c_{n-1}} \cdot \frac{n+1}{n} \cdot \frac{\ln(n+1)}{\ln n}
$$
이다. 로그의 성질의 (2)와 자연로그의 (3), (6)에 의해
$$
\begin{aligned}
0 &< \ln(n+1) - \ln n \\
&= \ln\Bigl(1 + \frac{1}{n}\Bigr) \le \frac{1}{n}
\end{aligned}
$$
이고, $0 < \ln 2 \le \ln n$이므로
$$
0 < \frac{\ln(n+1)}{\ln n} - 1 \le \frac{1}{\ln 2} \cdot \frac{1}{n}
$$
이다. $n = j + 1$로 두고 $j$를 자연수라 하자. $j$번째 항이 $\dfrac{1}{j+1}$인 수열은 [[basic-limits|기본적인 극한]]의 (2)와 수열의 꼬리의 (1)에 의해 $0$으로 수렴한다. 따라서 극한의 사칙연산의 (5)와 [[comparison-with-null-sequence|0 으로 가는 수열과의 비교]]의 (3)에 의해 $j$번째 항이 $\dfrac{\ln(j+2)}{\ln(j+1)}$인 수열은 $1$로 수렴하고, $\dfrac{j+2}{j+1} = 1 + \dfrac{1}{j+1}$인 수열도 $1$로 수렴한다. $\dfrac{c_{j+1}}{c_j}$인 수열은 수열의 꼬리의 (1)과 극한의 사칙연산의 (4)에 의해 $1$로 수렴한다. 셋을 곱하면 $j$번째 항이 $\dfrac{p_{j+2}}{p_{j+1}}$인 수열이 $1$로 수렴한다. 이것은 $n$번째 항이 $p_{n+1}/p_n$인 수열의 $1$-꼬리이므로 수열의 꼬리의 (1)에 의해 첫 문장이 성립한다. $\dfrac{p_{n+1} - p_n}{p_n} = \dfrac{p_{n+1}}{p_n} - 1$이므로 극한의 사칙연산의 (5)에 의해 둘째 문장이 성립한다.
:::

## 예시와 반례

:::example[$n$이 $10$의 거듭제곱일 때의 비]
(2)와 (3)의 비를 소수점 아래 셋째 자리까지 어림했습니다. $p_n$은 소수를 세어 구한 값입니다.

| $n$ | $p_n$ | (2)의 비 | (3)의 비 |
|---|---|---|---|
| $10$ | $29$ | $0.684$ | $1.259$ |
| $10^2$ | $541$ | $0.732$ | $1.175$ |
| $10^3$ | $7919$ | $0.769$ | $1.146$ |
| $10^4$ | $104729$ | $0.797$ | $1.137$ |
| $10^5$ | $1299709$ | $0.818$ | $1.129$ |

(1)의 비는 두 비의 곱의 역수입니다. 예를 들어 $n = 10^5$에서 약 $1.083$입니다. (2)의 비가 특히 느리게 $1$에 다가갑니다. 증명에서 이 비와 $1$의 차에 $\ln y_n/y_n$이 나오는데, $n = 10^5$에서 $y_n = \ln p_n$은 약 $14.08$이고 $\ln y_n/y_n$은 아직 약 $0.19$입니다.
:::

:::counterexample[(5)를 간격이 유계라는 말로 읽으면: 합성수가 이어지는 곳]
간격 $p_{n+1} - p_n$은 어떤 자연수 $c$보다도 클 수 있습니다. $x = (c+1)! + 1$이라 합시다($!$은 [[factorial|계승]]입니다). $2 \le k \le c + 1$이면 $k$는 $(c+1)!$을 나누므로 $(c+1)! + k$를 나누고, $1 < k < (c+1)! + k$이므로 이 수는 소수가 아닙니다. 곧 $x < q \le x + c$인 소수 $q$가 없습니다. $x$ 이하인 가장 큰 소수를 $p_n$이라 하면 $p_n \le x$이고 $x + c < p_{n+1}$이므로 간격은 $c$보다 큽니다. 이런 곳에서도 간격을 $p_n$으로 나눈 비는 (5)에 의해 $n$이 커지면서 $0$으로 갑니다.
:::

## 확인 질문

:::check[(3)에서 $n = 1$을 뺀 까닭은? (2)에서는 왜 빼지 않았는가?]
$\ln 1 = 0$이어서 $n \ln n$으로 나눌 수 없기 때문입니다. (2)의 분모는 $\ln p_n$이고, $p_1 = 2$이므로 $n = 1$에서도 $0$이 아닙니다. 그때 항의 값은 $0/\ln 2 = 0$입니다.
:::

:::check[$n$번째 항이 $p_{2n}/p_n$인 수열은 어디로 수렴하는가?]
$2$로 수렴합니다. $n \ge 2$에서 (3)의 비를 $r_n$으로 쓰면
$$
\frac{p_{2n}}{p_n} = \frac{r_{2n}}{r_n} \cdot 2 \cdot \frac{\ln(2n)}{\ln n}
$$
이고, $\ln(2n)/\ln n = 1 + \ln 2/\ln n$은 $1$로 수렴합니다. $n = 1000$이면 $p_{2000} = 17389$이고 비는 약 $2.196$입니다.
:::
