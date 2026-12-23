---
title: 2의 거듭제곱의 첫째 자리 숫자
title_en: Leading Digits of the Powers of 2
aliases: [2의 거듭제곱의 앞자리, 첫째 자리 숫자의 분포, leading digits of powers of 2, first digits of powers of two]
kind: theorem
field: number-theory
msc: ["11K06", "11A63"]
level: undergrad
summary: 2 의 거듭제곱 2, 4, 8, 16, … 가운데 십진 표현이 자연수 M 으로 시작하는 것의 비율은 ln(1 + 1/M)/ln 10 으로 간다. 특히 첫째 자리 숫자가 1 인 비율은 약 0.301, 9 인 비율은 약 0.046 이고, 어떤 자연수 M 을 주어도 M 으로 시작하는 2 의 거듭제곱이 무한히 많다. 로그를 잡아 n·ln 2/ln 10 의 등분포로 옮겨 증명한다.
requires: [prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, rational-and-irrational-numbers, floor-function, natural-logarithm, laws-of-logarithm, sequence, limit-of-sequence, basic-limits, finite-set, number-of-elements-is-unique, equidistributed-sequence, equidistribution-of-irrational-rotations, divisibility, euclids-lemma]
proof: full
sources:
  - ref: planetmath-dynamical-systems
    loc: "uniformly distributed, 11K06-UniformlyDistributed.tex:38–51; Weyl's criterion, 11K06-WeylsCriterion.tex:50–57"
    checked: original
    note: "출처에서 쓰는 것은 법 1 등분포의 정의와, x 가 무리수이면 {nx} 가 법 1로 등분포라는 예이다. 그것을 2 의 거듭제곱의 앞자리로 옮기는 (1)–(4)의 증명은 이 사이트가 썼다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.1절 Important Distributions, 소절 Benford Distribution (p.195–196), 연습문제 45 (p.204)"
    checked: original
    note: "출처는 자료의 첫째 자리 숫자가 k 일 비율로 log₁₀(k + 1) − log₁₀ k 를 주는 분포를 'Benford distribution' 이라 부른다. (4)의 극한값과 같은 수이다. 연습문제 45 의 (a)는 2 의 거듭제곱 처음 100개의 첫째 자리 숫자를 구해 이 분포와 견주라고 한다. 예시 '처음 10000개의 거듭제곱'이 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
자연로그 $\ln$은 [[natural-logarithm]], 거듭제곱은 [[power-of-a-real-number]], 바닥은 [[floor-function|바닥 함수]]의 것이다. $n$과 $M$을 자연수라 하자.

**앞자리.** $2^n$이 (십진법으로) **$M$으로 시작한다**는 것은 정확히
$$
M \cdot 10^k \le 2^n < (M + 1) \cdot 10^k
$$
인 $0$ 이상인 정수 $k$가 있을 때이다. 곧 $2^n$의 끝에서 $k$자리를 떼면 $M$이 남는다는 것이다.

$\alpha = \dfrac{\ln 2}{\ln 10}$, $s = \left\lfloor \dfrac{\ln M}{\ln 10} \right\rfloor$으로 두고
$$
a = \frac{\ln M}{\ln 10} - s, \quad b = \frac{\ln(M + 1)}{\ln 10} - s
$$
로 둔다. 다음이 성립한다.

1. (로그로 옮기기) $s \ge 0$이고 $0 \le a < b \le 1$이다. $2^n \ge 10^s$이면, $2^n$이 $M$으로 시작하는 것은 정확히 $a \le n\alpha - \lfloor n\alpha \rfloor < b$일 때이다. $M \le 9$이면 $s = 0$이므로 이것은 모든 자연수 $n$에서 성립한다.
2. (비율) $\alpha$는 무리수이고, $n \le N$이고 $2^n$이 $M$으로 시작하는 자연수 $n$의 개수를 $N$으로 나눈 수는 $N \to \infty$일 때
   $$
   \frac{\ln(1 + 1/M)}{\ln 10}
   $$
   으로 간다.
3. (어떤 수로도 시작한다) 모든 자연수 $M$에 대하여 $2^n$이 $M$으로 시작하는 자연수 $n$이 무한히 많다.
4. (첫째 자리 숫자) 모든 자연수 $n$에 대하여 $2^n$이 $d$로 시작하는 $d \in \{1, \dots, 9\}$가 정확히 하나 있다. 이 $d$를 $2^n$의 **첫째 자리 숫자**라 한다. $n \le N$ 가운데 $2^n$의 첫째 자리 숫자가 $d$인 것의 비율은 $\dfrac{\ln(1 + 1/d)}{\ln 10}$로 간다.
:::

:::english
The natural logarithm $\ln$, powers and the floor are as in the corresponding entries. Let $n$ and $M$ be natural numbers.

**Leading digits.** We say that $2^n$ **starts with $M$** (in decimal notation) exactly when there is an integer $k \ge 0$ with
$$
M \cdot 10^k \le 2^n < (M + 1) \cdot 10^k.
$$
That is, removing the last $k$ digits of $2^n$ leaves $M$.

Put $\alpha = \dfrac{\ln 2}{\ln 10}$, $s = \left\lfloor \dfrac{\ln M}{\ln 10} \right\rfloor$ and
$$
a = \frac{\ln M}{\ln 10} - s, \quad b = \frac{\ln(M + 1)}{\ln 10} - s.
$$
The following hold.

1. (Passing to logarithms) $s \ge 0$ and $0 \le a < b \le 1$. If $2^n \ge 10^s$, then $2^n$ starts with $M$ exactly when $a \le n\alpha - \lfloor n\alpha \rfloor < b$. If $M \le 9$, then $s = 0$, so this holds for every natural number $n$.
2. (Proportion) $\alpha$ is irrational, and the number of natural numbers $n \le N$ for which $2^n$ starts with $M$, divided by $N$, tends as $N \to \infty$ to
   $$
   \frac{\ln(1 + 1/M)}{\ln 10}.
   $$
3. (Every number occurs) For every natural number $M$ there are infinitely many natural numbers $n$ such that $2^n$ starts with $M$.
4. (First digit) For every natural number $n$ there is exactly one $d \in \{1, \dots, 9\}$ such that $2^n$ starts with $d$. This $d$ is called the **first digit** of $2^n$. The proportion of $n \le N$ for which the first digit of $2^n$ is $d$ tends to $\dfrac{\ln(1 + 1/d)}{\ln 10}$.
:::

## 직관

$2, 4, 8, 16, 32, 64, 128, 256, 512, 1024$의 첫째 자리는 $2, 4, 8, 1, 3, 6, 1, 2, 5, 1$입니다. 끝자리는 $2, 4, 8, 6$을 되풀이하지만 첫째 자리는 그렇지 않습니다. 첫째 자리가 어디부터인가 되풀이된다면 $1$이 나오는 비율이 유리수로 가야 하는데, (4)의 극한 $\ln 2/\ln 10$은 무리수입니다. 그래도 길게 보면 숫자마다 나오는 비율이 정해져 있고, 그 비율은 $\frac{1}{9}$씩 고르지 않습니다. $1$이 가장 자주, $9$가 가장 드물게 나옵니다.

수를 로그 눈금의 자에 올려 놓으면 까닭이 보입니다. $2$를 곱하는 것은 자 위에서 $\alpha = \ln 2/\ln 10$만큼 옮기는 것이고, $10$을 곱하는 것은 꼭 $1$만큼 옮기는 것입니다. 첫째 자리는 $10$을 몇 번 곱했는지와 상관없으므로, 정수 부분을 버리고 $0$과 $1$ 사이의 자리만 보면 됩니다. 그러면 $2^n$은 둘레가 $1$인 원 위를 $\alpha$씩 도는 점이 됩니다. $\alpha$가 무리수라서 점은 원을 고르게 덮고, 첫째 자리가 $d$인 비율은 눈금 $d$와 $d + 1$ 사이의 길이가 됩니다. 로그 눈금에서 $1$과 $2$ 사이는 넓고 $9$와 $10$ 사이는 좁습니다.

## 증명

:::idea
부등식 $M \cdot 10^k \le 2^n < (M + 1) \cdot 10^k$에 로그를 잡으면 $n\alpha$에서 정수를 뺀 수가 길이 $\ln(1 + 1/M)/\ln 10$인 구간에 든다는 조건이 된다. $\alpha$가 무리수이므로 $n\alpha$의 등분포를 쓴다.
:::

:::hint
$a$와 $b$가 모두 $0$ 이상 $1$ 이하라는 것을 보이면, 뺀 정수 $k + s$는 $\lfloor n\alpha \rfloor$일 수밖에 없다.
:::

:::hint
거꾸로 갈 때 $k = \lfloor n\alpha \rfloor - s$가 $0$ 이상이어야 한다. $2^n \ge 10^s$라는 조건이 여기에 쓰이고, 이 조건을 만족하지 않는 $n$은 유한 개이다.
:::

:::proof
$\ln$은 순증가이고 $\ln 1 = 0$, $\ln 10 > 0$이다([[natural-logarithm|자연로그]]의 (1), (3)). $\ln(x^n) = n \ln x$와 $\ln(xy) = \ln x + \ln y$는 [[laws-of-logarithm|로그의 성질]]의 (3), (1)이다.

**(1)** $M \ge 1$이므로 $\ln M \ge 0$이고 $s \ge 0$이다. [[floor-function|바닥 함수]]의 (3)에 의해 $0 \le a < 1$이고, $\ln M < \ln(M + 1)$이므로 $a < b$이다. 바닥 함수의 (1)에 의해 $\ln M < (s + 1)\ln 10 = \ln(10^{s+1})$이므로 $M < 10^{s+1}$이고, 둘 다 정수이므로 $M + 1 \le 10^{s+1}$이다. 다시 로그를 잡으면 $\ln(M + 1) \le (s + 1)\ln 10$, 곧 $b \le 1$이다. $M \le 9$이면 $0 \le \ln M < \ln 10$이므로 $s = 0$이고, $2^n \ge 1 = 10^0$은 언제나 성립한다.

$k$를 $0$ 이상인 정수라 하자. $M \cdot 10^k \le 2^n$에 로그를 잡고 $\ln 10$으로 나누면 이 부등식은
$$
\frac{\ln M}{\ln 10} + k \le n\alpha,
$$
곧 $a \le n\alpha - (k + s)$와 같다. $2^n < (M + 1) \cdot 10^k$은 같은 방법으로 $n\alpha - (k + s) < b$와 같다. 따라서 $2^n$이 $M$으로 시작하는 것은 정확히
$$
a \le n\alpha - (k + s) < b
$$
인 $0$ 이상인 정수 $k$가 있을 때이다.

그런 $k$가 있으면 $0 \le a$이고 $b \le 1$이므로 $k + s \le n\alpha < k + s + 1$이고, 바닥 함수의 (1)에 의해 $k + s = \lfloor n\alpha \rfloor$이다. 그래서 $a \le n\alpha - \lfloor n\alpha \rfloor < b$이다. 거꾸로 $2^n \ge 10^s$이고 $a \le n\alpha - \lfloor n\alpha \rfloor < b$라 하자. 로그를 잡으면 $n\alpha \ge s$이므로 $\lfloor n\alpha \rfloor \ge s$이고, $k = \lfloor n\alpha \rfloor - s$는 위의 조건을 만족하는 $0$ 이상인 정수이다.

**(2)** $\alpha$가 유리수라 하자. $\alpha > 0$이므로 $\alpha = p/q$인 자연수 $p$, $q$가 있고, $q \ln 2 = p \ln 10$, 곧 $\ln(2^q) = \ln(10^p)$이므로 $2^q = 10^p$이다. 소수 $5$는 $10^p$을 나누므로 $2^q$을 나누고, [[euclids-lemma|유클리드 보조정리]]의 2에 의해 $2$를 나누는데 이것은 거짓이다. 따라서 $\alpha$는 무리수이다. [[equidistribution-of-irrational-rotations|nα 의 등분포]]의 (2)에 의해 $n \le N$이고 $a \le n\alpha - \lfloor n\alpha \rfloor < b$인 $n$의 개수를 $N$으로 나눈 수는 $b - a$로 간다. (1)에 의해 이 개수와, $n \le N$이고 $2^n$이 $M$으로 시작하는 $n$의 개수의 차는 $2^n < 10^s$인 자연수 $n$의 개수 $C$ 이하이다. $n\alpha < s$이면 $n < s/\alpha$이므로 $C$는 유한하고 $N$에 기대지 않는다. $C/N$은 $0$으로 가므로 두 비율의 극한은 같다. 로그의 성질의 (1)과 $M(1 + 1/M) = M + 1$에 의해
$$
\begin{aligned}
b - a &= \frac{\ln(M + 1) - \ln M}{\ln 10} \\
&= \frac{\ln(1 + 1/M)}{\ln 10}
\end{aligned}
$$
이다.

**(3)** 그런 $n$이 유한 개뿐이면 (2)의 비율은 $0$으로 간다. 그러나 $1 + 1/M > 1$이므로 (2)의 극한은 양수이다.

**(4)** $1 \le d \le 10$인 정수 $d$에 대하여 $\ell_d = \ln d/\ln 10$으로 두면 $0 = \ell_1 < \ell_2 < \cdots < \ell_{10} = 1$이다. $0$ 이상 $1$ 미만인 수 $n\alpha - \lfloor n\alpha \rfloor$은 $\ell_d \le n\alpha - \lfloor n\alpha \rfloor < \ell_{d+1}$인 $d \in \{1, \dots, 9\}$를 정확히 하나 갖는다. $M = d$이면 $s = 0$, $a = \ell_d$, $b = \ell_{d+1}$이므로 (1)에 의해 이것이 $2^n$이 $d$로 시작한다는 것과 같다. 비율은 (2)에서 $M = d$로 둔 것이다.
:::

## 예시와 반례

:::example[처음 10000개의 거듭제곱]
$n = 1, \dots, 10000$에서 $2^n$의 첫째 자리 숫자가 $d$인 것의 개수를 세고, (4)의 극한값에 $10000$을 곱해 반올림한 수와 견주면 다음과 같습니다.

| $d$ | 개수 | 극한값 × 10000 |
|---|---|---|
| $1$ | $3010$ | $3010$ |
| $2$ | $1761$ | $1761$ |
| $3$ | $1249$ | $1249$ |
| $4$ | $970$ | $969$ |
| $5$ | $791$ | $792$ |
| $6$ | $670$ | $669$ |
| $7$ | $579$ | $580$ |
| $8$ | $512$ | $512$ |
| $9$ | $458$ | $458$ |
:::

:::example[M = 12 와 M = 2026]
$M = 12$이면 $\ln 12/\ln 10$은 약 $1.079$이므로 $s = 1$이고, $a$는 약 $0.079$, $b$는 약 $0.114$입니다. $n = 7$에서 $7\alpha$는 약 $2.107$이고 $2.107 - 2 = 0.107$이 $a$와 $b$ 사이에 있습니다. 실제로 $2^7 = 128$은 $12$로 시작합니다.

$2026$으로 시작하는 가장 작은 $2$의 거듭제곱은 $2^{589}$입니다. 비율의 극한은 $\ln(1 + 1/2026)/\ln 10$, 약 $0.000214$이므로 길게 보아 $n$을 약 $4700$개 볼 때 하나꼴로 나타납니다.
:::

:::counterexample[10 의 거듭제곱]
$2$를 $10$으로 바꾸면 결론이 깨집니다. $10^n$은 모두 $1$로 시작하므로 첫째 자리가 $1$인 비율이 언제나 $1$입니다. 이때 $\alpha$의 자리에 오는 수는 $\ln 10/\ln 10 = 1$로 유리수이고, 증명에서 $\alpha$가 무리수라는 것을 쓴 단계가 통하지 않습니다.
:::

## 확인 질문

:::check[$2^n$의 첫째 자리가 $1$인 비율과 $5$ 이상인 비율 가운데 어느 쪽이 클까?]
같습니다. 첫째 자리가 $1$인 비율은 $\ln 2/\ln 10$입니다. $5$ 이상인 비율은 (4)의 $d = 5, \dots, 9$를 더해 $(\ln 10 - \ln 5)/\ln 10 = \ln 2/\ln 10$입니다. 실제로 $2^n$의 첫째 자리가 $5$ 이상인 것과 $2^{n+1}$의 첫째 자리가 $1$인 것은 같은 조건입니다.
:::

:::check[$3^n$에 대해서도 같은 결론이 성립할까?]
성립합니다. 증명에서 $2$에 대해 쓴 것은 $2^n \ge 1$이라는 것, $\ln 2 > 0$이라는 것, $\ln 2/\ln 10$이 무리수라는 것뿐입니다. $\ln 3/\ln 10 = p/q$($p$, $q$는 자연수)라면 $3^q = 10^p$인데, 왼쪽은 홀수이고 오른쪽은 짝수이므로 이런 일은 없고, $\ln 3/\ln 10$도 무리수입니다. 비율의 극한도 같습니다.
:::
