---
title: 베르트랑 공준
title_en: Bertrand's Postulate
aliases: [베르트랑–체비쇼프 정리, n 과 2n 사이의 소수, Bertrand's postulate, Bertrand–Chebyshev theorem, Chebyshev's theorem on primes between n and 2n]
kind: theorem
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: 모든 자연수 n 에 대하여 n < p ≤ 2n 인 소수 p 가 있다. n ≥ 2 이면 n < p < 2n 인 소수가 있고, 실수 x ≥ 1 에 대해서도 x < p ≤ 2x 인 소수가 있다. n ≥ 512 는 중심 이항계수의 위아래 어림이 어긋난다는 귀류법으로, n ≤ 511 은 소수 2, 3, 5, 7, 13, 23, 43, 83, 163, 317, 521 의 목록으로 증명한다.
requires: [set, set-operations, finite-set, number-of-elements-is-unique, prime-number, divisibility, divisibility-is-transitive, division-theorem, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, sum-over-a-finite-set, natural-logarithm, floor-function, prime-counting, binomial-coefficient, central-binomial-coefficient-bounds, bertrand-main-inequality, central-binomial-without-bertrand-prime]
proof: full
sources:
  - ref: paker-erdos-bertrand
    loc: 2.1절 Proof of Bertrand's Postulate 의 Theorem 2.1 과 그 앞뒤 문단 (p.5); 2.4절 Erdős' proof part four (p.9); 2.5절 Erdős' proof part five 의 소수의 목록 (p.10)
    checked: original
    note: "출처의 Theorem 2.1 은 'n ≥ 2 인 정수 n 에 대하여 n < p < 2n 인 소수 p 가 있다'이고(p.5), 이 항목의 (2)와 같다. 출처는 n ≥ 4000 은 n 과 2n 사이에 소수가 없다고 가정하고 2^{2n} < 2n·C(2n, n) ≤ 2n·(2n)^{√(2n)}·4^{2n/3} 에서 Lemma 2.7 과 어긋나게 하여 증명하고(p.9), n < 4000 은 각 항이 앞 항의 두 배보다 작은 소수의 목록 2, 3, 5, 7, 13, 23, 43, 83, 163, 317, 631, 1259, 2503, 4001 로 증명한다(p.10). 출처는 이 수들이 소수임을 보이지 않는다. 이 항목은 문턱을 512 로, 아래 어림을 4ⁿ < n·C(2n, n) 으로 하고, 목록은 317 다음을 521 로 끝낸다(mathlib 의 증명도 n < 521 에서 출발해 목록 317, 163, …, 2 를 쓰므로 같은 수들을 쓴다). 목록의 수가 소수임은 증명 안에서 √ 이하의 소수로 나누어 보인다. (3)의 실수 꼴은 출처에 진술로 없고 이 항목이 (1)에서 끌어낸다. 예시 'n = 100 에서 목록의 소수'의 163 과 확인 질문 '$n = 25$이면 증명은 어느 소수를 쓰는가?'의 43 은 출처의 목록에 있는 수이다(p.10)."
  - ref: mathlib4-prime-estimates
    loc: Mathlib/NumberTheory/Bertrand.lean 의 파일 머리 주석 (Bertrand.lean:15–41), Nat.exists_prime_lt_and_le_two_mul_eventually (Bertrand.lean:196–209), Nat.exists_prime_lt_and_le_two_mul (Bertrand.lean:220–240)
    checked: original
    note: "출처의 exists_prime_lt_and_le_two_mul 은 n ≠ 0 인 자연수 n 에 대하여 n < p ≤ 2n 인 소수 p 가 있다고 진술하고(Bertrand.lean:224–225), 이 항목의 (1)과 같다. 증명은 511 < n 이면 4ⁿ < n·C(2n, n)(Central.lean 의 four_pow_lt_mul_centralBinom) 과 소수가 없을 때의 위 어림과 주 부등식이 어긋난다는 exists_prime_lt_and_le_two_mul_eventually 로 하고(196–209, 227–230), n < 521 이면 목록 [317, 163, 83, 43, 23, 13, 7, 5, 3, 2] 의 소수를 차례로 써서 한다(231–240). 이 항목의 증명이 이 길을 따른다. 목록의 수가 소수라는 것을 출처는 norm_num 의 계산으로 확인하고(239), 이 항목은 √ 이하의 소수로 나누어 본다. 파일 머리 주석은 이 증명이 Proofs from THE BOOK 에 실린 에르되시의 증명의 줄거리를 따르고, Tochiori 의 개선과 4ⁿ < n·C(2n, n) 을 쓴다고 적는다(18–30)."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(주 부등식의 문턱을 다시 계산, F(32) 와 소수 목록 확인). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
소수는 [[prime-number|소수]]의 것이고, $\operatorname{Pr}(x)$와 $|\operatorname{Pr}(x)|$은 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이다. (K7)에 의해 정수는 실수이다.

다음이 성립한다.

1. (베르트랑 공준) 모든 자연수 $n$에 대하여 $n < p \le 2n$인 소수 $p$가 있다.
2. ($2n$을 뺀 꼴) $n \ge 2$인 모든 정수 $n$에 대하여 $n < p < 2n$인 소수 $p$가 있다.
3. (실수 꼴) $x \ge 1$인 모든 실수 $x$에 대하여 $x < p \le 2x$인 소수 $p$가 있다. 따라서 $\operatorname{Pr}(2x) - \operatorname{Pr}(x)$는 공집합이 아니고 $|\operatorname{Pr}(x)| < |\operatorname{Pr}(2x)|$이다.
:::

:::english
Primes are as in the entry on prime numbers, and $\operatorname{Pr}(x)$ and $|\operatorname{Pr}(x)|$ are as in the entry on the set and number of primes up to $x$. By (K7) integers are real numbers.

The following hold.

1. (Bertrand's postulate) For every natural number $n$ there is a prime $p$ with $n < p \le 2n$.
2. (Form without $2n$) For every integer $n \ge 2$ there is a prime $p$ with $n < p < 2n$.
3. (Real form) For every real number $x \ge 1$ there is a prime $p$ with $x < p \le 2x$. Hence $\operatorname{Pr}(2x) - \operatorname{Pr}(x)$ is nonempty and $|\operatorname{Pr}(x)| < |\operatorname{Pr}(2x)|$.
:::

## 직관

자연수 $n$에서 $2n$까지 가는 동안 소수를 적어도 하나는 만난다는 정리입니다. [[chebyshev-bounds-for-primes|체비쇼프의 소수 어림]]은 $x$ 이하인 소수의 개수가 $x/\ln x$의 두 상수배 사이에 있다는 것이지만, 두 상수 $\ln 2/2$와 $6$이 멀리 떨어져 있어서 그것만으로는 $n$과 $2n$ 사이의 개수가 $0$보다 크다고 말할 수 없습니다. 베르트랑 공준은 같은 재료인 중심 이항계수 $C(2n, n)$을 더 세밀하게 보아 그 틈을 메웁니다.

증명의 줄거리는 이렇습니다. $C(2n, n)$은 $4^n/n$보다 크지만, $n$과 $2n$ 사이에 소수가 없으면 $C(2n, n)$의 소인수는 작은 것뿐이라 $C(2n, n)$이 $4^{2n/3}$ 정도까지밖에 커지지 못합니다. $n$이 크면 이 둘이 함께 성립할 수 없습니다. 작은 $n$은 각 항이 앞 항의 두 배 이하인 소수의 목록 하나로 한꺼번에 처리합니다. 수직선 위의 징검돌이 "다음 돌은 $0$에서 지금 돌까지의 거리의 두 배 안에 있다"가 되게 놓여 있으면, 두 돌 사이 어디에 서 있어도 다음 돌은 $0$에서 선 자리까지의 거리의 두 배 안에 있습니다. 돌은 목록의 소수, 선 자리는 $n$, 돌이 놓인 조건은 이웃한 두 소수 $q < q'$에 대한 $q' \le 2q$, 결론은 $q' \le 2n$에 해당합니다.

## 증명

:::idea
$n \ge 512$이면, $n < p \le 2n$인 소수가 없다고 할 때 [[central-binomial-without-bertrand-prime|베르트랑의 소수가 없을 때의 위 어림]]과 [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 $n \ln 4 - \ln n < \ln C(2n, n)$을 합치면 [[bertrand-main-inequality|베르트랑 증명의 주 부등식]]과 어긋난다. $n \le 511$이면 소수의 목록 $2, 3, 5, 7, 13, 23, 43, 83, 163, 317, 521$에서 $n$보다 큰 첫 소수를 고른다.
:::

:::hint
$n = 1, \dots, 511$을 목록의 이웃한 두 소수 $q < q'$ 사이의 구간 $q \le n < q'$로 나누어 보세요. 그 구간의 $n$에서는 $p = q'$가 통합니다.
:::

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용하고, 정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7), (L1)로 다루며, 순서의 (10)에 의해 정수의 부등식은 실수의 부등식으로 읽어도 같다. 정수끼리의 구체적인 곱과 합은 (K7)에 의해 계산한 것으로 쓴다.

**(가) 목록의 수는 소수이다.** $Q = \{2, 3, 5, 7, 11, 13, 17, 19\}$로 둔다. 먼저 $2 \le c \le 22$인 정수 $c$는 모두 $c$ 이하인 $Q$의 원소로 나누어떨어진다. $c \in Q$이면 $c$ 자신이 그런 원소이고, 남은 $c$는 $4 = 2 \cdot 2$, $6 = 2 \cdot 3$, $8 = 2 \cdot 4$, $9 = 3 \cdot 3$, $10 = 2 \cdot 5$, $12 = 2 \cdot 6$, $14 = 2 \cdot 7$, $15 = 3 \cdot 5$, $16 = 2 \cdot 8$, $18 = 2 \cdot 9$, $20 = 2 \cdot 10$, $21 = 3 \cdot 7$, $22 = 2 \cdot 11$이어서 $2$나 $3$으로 나누어떨어진다([[divisibility|나누어떨어짐]]).

다음으로, $N \ge 2$와 $k$가 자연수이고 $k \le 22$, $N < (k + 1)(k + 1)$이며 $k$ 이하인 $Q$의 원소가 모두 $N$을 나누지 않으면 $N$은 소수임을 보인다. $N$이 소수가 아니라 하자. $N \ge 2$이므로 $1$도 $N$도 아닌 양의 약수 $a$가 있고, $N = ab$인 정수 $b$가 있다. 양의 약수는 $1$ 이상 $N$ 이하이므로 $1 < a < N$이고, $N$과 $a$가 양수이므로 (Z2)에 의해 $b$도 양수이고, $b = 1$이면 $a = N$, $b = N$이면 $a = 1$이 되므로 $b \ne 1$, $b \ne N$이고, $b$도 $N$의 양의 약수라 $1 < b < N$이다. $a$와 $b$ 가운데 작거나 같은 쪽을 $c$라 하면 $cc \le ab = N < (k + 1)(k + 1)$이고 $0 \le c$이므로 순서의 (7)의 (iii)에 의해 $c < k + 1$, 곧 $c \le k \le 22$이다((Z1)). 그러면 $2 \le c \le 22$이므로 위에서 본 대로 $c$ 이하인 $q \in Q$가 있어 $q \mid c$이고, $c \mid N$이므로 [[divisibility-is-transitive|나누어떨어짐은 추이적이다]]에 의해 $q \mid N$이다. $q \le c \le k$이므로 가정에 어긋난다. 따라서 $N$은 소수이다.

$q \in Q$가 $N$을 나누지 않는다는 것은 $N = q s + r$, $0 < r < q$인 정수 $s$, $r$을 적어 보인다. $q \mid N$이면 $N = q t + 0$인 정수 $t$가 있는데, [[division-theorem|나눗셈 정리]]의 유일성에 의해 $r = 0$이 되어 $0 < r$에 어긋나기 때문이다. 목록의 수마다 $k$와 나눗셈을 적으면 다음과 같다.

- $N = 2$, $3$: $k = 1$이다($2 < 4$, $3 < 4$). $1$ 이하인 $Q$의 원소가 없으므로 조건이 저절로 성립한다.
- $N = 5$, $7$: $k = 2$이다($7 < 9$). $5 = 2 \cdot 2 + 1$, $7 = 2 \cdot 3 + 1$이다.
- $N = 13$: $k = 3$이다($13 < 16$). $13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$이다.
- $N = 23$: $k = 4$이다($23 < 25$). $23 = 2 \cdot 11 + 1 = 3 \cdot 7 + 2$이다.
- $N = 43$: $k = 6$이다($43 < 49$). $43 = 2 \cdot 21 + 1 = 3 \cdot 14 + 1 = 5 \cdot 8 + 3$이다.
- $N = 83$: $k = 9$이다($83 < 100$). $83 = 2 \cdot 41 + 1 = 3 \cdot 27 + 2 = 5 \cdot 16 + 3 = 7 \cdot 11 + 6$이다.
- $N = 163$: $k = 12$이다($163 < 169$). $163 = 2 \cdot 81 + 1 = 3 \cdot 54 + 1 = 5 \cdot 32 + 3 = 7 \cdot 23 + 2 = 11 \cdot 14 + 9$이다.
- $N = 317$: $k = 17$이다($317 < 324$). $317 = 2 \cdot 158 + 1 = 3 \cdot 105 + 2 = 5 \cdot 63 + 2 = 7 \cdot 45 + 2 = 11 \cdot 28 + 9 = 13 \cdot 24 + 5 = 17 \cdot 18 + 11$이다.
- $N = 521$: $k = 22$이다($521 < 529$). $521 = 2 \cdot 260 + 1 = 3 \cdot 173 + 2 = 5 \cdot 104 + 1 = 7 \cdot 74 + 3 = 11 \cdot 47 + 4 = 13 \cdot 40 + 1 = 17 \cdot 30 + 11 = 19 \cdot 27 + 8$이다.

따라서 $2, 3, 5, 7, 13, 23, 43, 83, 163, 317, 521$은 모두 소수이다.

**(1), $n \le 511$인 경우.** 자연수 $n \le 511$은 아래 표의 왼쪽 범위 가운데 하나에 든다(범위들이 $1$부터 $511$까지 빈틈없이 잇닿아 있다). 그 줄의 소수 $p$는 (가)에 의해 소수이고, 범위의 가장 큰 수보다 크므로 $n < p$이며, 범위의 가장 작은 수 $a$에 대하여 $p \le 2a \le 2n$이다.

| $n$의 범위 | $p$ | $2a$ |
|---|---|---|
| $1$ | $2$ | $2$ |
| $2$ | $3$ | $4$ |
| $3$–$4$ | $5$ | $6$ |
| $5$–$6$ | $7$ | $10$ |
| $7$–$12$ | $13$ | $14$ |
| $13$–$22$ | $23$ | $26$ |
| $23$–$42$ | $43$ | $46$ |
| $43$–$82$ | $83$ | $86$ |
| $83$–$162$ | $163$ | $166$ |
| $163$–$316$ | $317$ | $326$ |
| $317$–$511$ | $521$ | $634$ |

**(1), $n \ge 512$인 경우.** $n < p \le 2n$인 소수가 없다고 하자. $n \ge 3$이므로 [[central-binomial-without-bertrand-prime|베르트랑의 소수가 없을 때의 위 어림]]의 (2)에 의해, $s = \lfloor \sqrt{2n} \rfloor$, $u = \lfloor 2n/3 \rfloor$로 두면
$$
\ln C(2n, n) \le (s - 1) \ln(2n) + u \ln 4
$$
이다. $n \ge 4$이므로 [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 (6)에 의해 $n \ln 4 - \ln n < \ln C(2n, n)$이다. $1 < 2n$이므로 [[natural-logarithm|자연로그]]의 (1), (3)에 의해 $0 < \ln(2n)$이고 $(s - 1) \ln(2n) < s \ln(2n)$이다. 이것들을 이으면(순서의 (1)의 (v), (2)의 (ii), (iv))
$$
\begin{aligned}
n \ln 4 &< \ln n + (s - 1) \ln(2n) \\
&\quad + u \ln 4 \\
&< \ln n + s \ln(2n) + u \ln 4
\end{aligned}
$$
이다. 그런데 [[bertrand-main-inequality|베르트랑 증명의 주 부등식]]의 (2)에 의해 오른쪽은 $n \ln 4$보다 작으므로 $n \ln 4 < n \ln 4$가 되어 순서의 (1)의 (i)에 어긋난다. 따라서 $n < p \le 2n$인 소수가 있다.

모든 자연수는 $n \le 511$이거나 $n \ge 512$이므로((Z5), (Z1)) (1)이 증명되었다.

**(2)** $n \ge 2$이면 (1)에 의해 $n < p \le 2n$인 소수 $p$가 있다. $2n = 2 \cdot n$이므로 $2 \mid 2n$이고, $n \ge 2$에서 $2n \ge 4$이므로 $2$는 $1$도 $2n$도 아닌 $2n$의 양의 약수이다. 따라서 $2n$은 소수가 아니고, $p \ne 2n$이므로 $p < 2n$이다.

**(3)** $x \ge 1$이라 하고 $n = \lfloor x \rfloor$로 두자. [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $1 \le n$이므로 $n$은 자연수이고, (1)에 의해 $n < p \le 2n$인 소수 $p$가 있다. 바닥 함수의 (1)에 의해 $n \le x$이므로 $p \le 2n \le 2x$이다. 또 $p \le x$라면 바닥 함수의 (1)의 (i)에 의해 $p \le n$이 되어 $n < p$에 어긋나므로, 순서의 (1)의 (iii)에 의해 $x < p$이다.

이 $p$는 $p \le 2x$인 소수이고 $p \le x$가 아니므로 $p \in \operatorname{Pr}(2x) - \operatorname{Pr}(x)$이다. $x \le 2x$이므로 [[prime-counting|x 이하인 소수의 집합과 개수]]의 (4)의 (i)과 (5)의 (ii)에 의해
$$
|\operatorname{Pr}(2x)| = |\operatorname{Pr}(x)| + \sum_{x < p \le 2x} 1
$$
이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)과 (1)의 (iii)(부분집합 $\{p\}$와 항 $1 \ge 0$)에 의해 오른쪽의 합은 $1$ 이상이다. 따라서 $|\operatorname{Pr}(x)| < |\operatorname{Pr}(2x)|$이다.
:::

## 예시와 반례

:::example[n = 100 에서 목록의 소수]
$n = 100$은 표의 $83$–$162$ 범위에 들어 $p = 163$을 씁니다. $100 < 163 \le 166 \le 200$입니다. 증명은 범위마다 목록의 소수 하나로 충분하므로, $n$보다 큰 가장 작은 소수를 찾지 않습니다.
:::

:::counterexample[x = 1/2 에서 실수 꼴]
(3)의 조건 $x \ge 1$은 뺄 수 없습니다. $x = \frac{1}{2}$이면 $x < p \le 2x$는 $\frac{1}{2} < p \le 1$이 되는데, 소수는 $2$ 이상이므로 그런 소수가 없습니다. 실제로 $\operatorname{Pr}(1) = \operatorname{Pr}(\tfrac{1}{2}) = \emptyset$이어서 두 개수가 모두 $0$입니다.
:::

:::counterexample[n = 1 에서 2n 을 뺀 꼴]
(2)의 조건 $n \ge 2$는 뺄 수 없습니다. $n = 1$이면 $1 < p < 2$인 정수가 없으므로 그런 소수도 없습니다. (1)은 $n = 1$에서 $p = 2 = 2n$으로 성립하므로, (1)의 $p \le 2n$을 $p < 2n$으로 바꾸면 $n = 1$에서 거짓이 됩니다.
:::

## 역사와 맥락

Meredith Paker 의 글은 베르트랑(Joseph Bertrand)이 1845년에 $n > 3$인 정수 $n$에 대하여 $n < p < 2n - 2$인 소수 $p$가 있다고 추측했고, 그것을 $n$이 삼백만까지일 때 확인했다고 적습니다. 같은 글은 체비쇼프(Pafnuty Chebyshev)가 1850년에 이 추측을 처음 증명했고, 에르되시(Paul Erdős)가 열여덟 살 학생일 때 이와 별개로 더 깔끔한 증명을 찾아 1932년 논문에 실었다고 적습니다.

mathlib 의 원본 파일 머리 주석은 이 항목의 증명 줄거리가 *Proofs from THE BOOK* 에 실린 에르되시의 증명을 따르고, Tochiori 의 개선, 특히 $C(2n, n)$의 더 깔끔한 아래 어림 $4^n < n \cdot C(2n, n)$을 쓴다고 적습니다.

## 확인 질문

:::check[$n = 25$이면 증명은 어느 소수를 쓰는가?]
$25$는 표의 $23$–$42$ 범위에 들므로 $p = 43$입니다. $25 < 43 \le 46 \le 50$입니다.
:::

:::check[$x = 7.5$에서 (3)의 소수는?]
$\lfloor 7.5 \rfloor = 7$이고, 증명은 $n = 7$에 표의 $7$–$12$ 범위의 $p = 13$을 씁니다. $7.5 < 13 \le 14 \le 15$입니다.
:::
