---
title: 베르트랑의 소수가 없을 때의 위 어림
title_en: Upper Bound for the Central Binomial Coefficient Without a Bertrand Prime
aliases: [중심 이항계수의 위 어림 (베르트랑), "C(2n, n) 의 소인수를 네 조각으로 나누기", upper bound for the central binomial coefficient, central binomial coefficient without a prime between n and 2n]
kind: lemma
field: number-theory
msc: ["11N05", "05A10"]
level: undergrad
summary: 정수 n ≥ 3 에서 ln C(2n, n) 은 √(2n) 이하인 소수의 개수와 ln(2n) 의 곱, ϑ(2n/3), ϑ(2n) − ϑ(n) 의 합 이하이다. 그래서 n < p ≤ 2n 인 소수가 없으면 ln C(2n, n) 은 (⌊√(2n)⌋ − 1)·ln(2n) + ⌊2n/3⌋·ln 4 이하이다.
requires: [set, set-operations, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, sum-over-a-finite-set, natural-logarithm, floor-function, prime-counting, binomial-coefficient, exponent-of-a-prime-is-additive, central-binomial-coefficient-bounds, primes-in-central-binomial, chebyshev-theta]
proof: full
sources:
  - ref: mathlib4-prime-estimates
    loc: Mathlib/NumberTheory/Bertrand.lean 의 centralBinom_factorization_small (Bertrand.lean:141–155), centralBinom_le_of_no_bertrand_prime (Bertrand.lean:157–192)
    checked: original
    note: "출처의 centralBinom_le_of_no_bertrand_prime 은 2 < n 이고 n < p 인 모든 소수 p 가 2n < p 이면 C(2n, n) ≤ (2n)^{⌊√(2n)⌋}·4^{⌊2n/3⌋} 이라고 진술한다(Bertrand.lean:165–167). 독스트링은 C(2n, n) 의 소인수를 √(2n) 이하, √(2n) 과 2n/3 사이, 2n/3 과 n 사이, n 과 2n 사이, 2n 보다 큰 것의 다섯 조각으로 나누어 각 조각의 몫을 어림한다고 적는다(158–164). 증명은 먼저 C(2n, n) 이 ⌊2n/3⌋ 이하인 수에 걸친 곱과 같다는 centralBinom_factorization_small(144–155)을 쓰고, 그 곱을 √(2n) 이하인 소수와 나머지로 나눠 앞의 것은 소수마다 2n 이하, 뒤의 것은 소수 계승 ≤ 4^{⌊2n/3⌋} 으로 어림한다(176–192). 이 항목은 곱 대신 ln C(2n, n) 을 소수에 걸친 (지수)·ln p 의 합으로 쓰고 같은 조각으로 나눈다. (1)은 n < p ≤ 2n 인 소수의 몫을 ϑ(2n) − ϑ(n) 으로 남긴 꼴이고, (2)가 출처의 진술에 로그를 취한 것이다. 첫 조각의 소수는 2 이상이어서 ⌊√(2n)⌋ − 1 개 이하이고, (2)는 출처의 ⌊√(2n)⌋ 를 ⌊√(2n)⌋ − 1 로 바꾼 조금 더 강한 꼴이다."
  - ref: paker-erdos-bertrand
    loc: 2.3절 Erdős' proof part three, Lemma 2.5 뒤의 Comment 와 식 (2) (pp.8–9); 2.4절 Erdős' proof part four 의 첫 문단 (p.9)
    checked: original
    note: "출처의 Comment 는 C(2n, n) 을 p ≤ √(2n), √(2n) < p ≤ 2n/3, 2n/3 < p ≤ n, n < p ≤ 2n 인 소수의 거듭제곱 p^b 의 네 곱으로 쓰고, Lemma 2.3 으로 첫 곱이 (2n)^{√(2n)} 이하이고 Lemma 2.5 로 셋째 곱이 1 이라는 데서 식 (2) 를 얻는다(pp.8–9). 2.4절은 Lemma 2.2 와 Lemma 2.4 로 둘째 곱이 4^{2n/3} 이하이고, n 과 2n 사이에 소수가 없다고 가정하면 넷째 곱이 없어져 C(2n, n) ≤ (2n)^{√(2n)}·4^{2n/3} 이 된다고 적는다(p.9). 출처의 Lemma 2.5 의 증명은 n > 9/2 이면 2n/3 > √(2n) 이라고 적고 n = 2, 3, 4 는 '쉽게 확인된다'고만 적지만(p.8), Comment 에서 네 곱으로 나눌 때는 √(2n) ≤ 2n/3 인지 따지지 않는다. n = 3, 4 에서는 √(2n) > 2n/3 이어서 출처의 둘째 조각의 범위가 비고 첫 조각과 셋째 조각이 겹친다. 이 항목은 2n/3 이하인 소수를 √(2n) 이하인 것과 아닌 것으로 나누어 모든 n ≥ 3 에서 같은 증명이 되게 한다. 확인 질문 '$n = 4$에서 $3$은 어느 조각에 드는가?'의 소수 3 은 2n/3 < p ≤ n 이어서 지수가 0 인 경우로, 출처의 Lemma 2.5 가 '쉽게 확인된다'고 적는 n = 2, 3, 4 의 경우의 하나이다(p.8)."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(주 부등식의 문턱을 다시 계산, F(32) 와 소수 목록 확인). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고, **$n$에서 $p$의 지수**는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것이다. $\operatorname{Pr}(x)$, $|\operatorname{Pr}(x)|$과 소수 위의 합은 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\vartheta$는 [[chebyshev-theta|체비쇼프 함수 ϑ]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]의 것이고, 제곱근 $\sqrt{x}$는 [[square-root-exists|제곱근의 존재]]의 것이며, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

다음이 성립한다. 아래에서 $n$은 $n \ge 3$인 정수이다.

1. (네 조각의 어림)
   $$
   \begin{aligned}
   \ln C(2n, n) &\le \bigl|\operatorname{Pr}\bigl(\sqrt{2n}\bigr)\bigr| \ln(2n) \\
   &\quad + \vartheta\Bigl(\frac{2n}{3}\Bigr) \\
   &\quad + \bigl(\vartheta(2n) - \vartheta(n)\bigr)
   \end{aligned}
   $$
   이다.
2. (베르트랑의 소수가 없을 때) $n < p \le 2n$인 소수 $p$가 없으면 $\vartheta(2n) = \vartheta(n)$이고
   $$
   \begin{aligned}
   &\ln C(2n, n) \\
   &\quad \le \bigl(\lfloor \sqrt{2n} \rfloor - 1\bigr) \ln(2n) \\
   &\quad\quad + \left\lfloor \frac{2n}{3} \right\rfloor \ln 4
   \end{aligned}
   $$
   이다.
:::

:::english
The binomial coefficient $C(n, k)$ is as in the entry on binomial coefficients, and the **exponent of $p$ in $n$** is as in the first paragraph of the entry on the sum of two squares theorem. $\operatorname{Pr}(x)$, $|\operatorname{Pr}(x)|$ and sums over primes are as in the entry on the set and number of primes up to $x$, and $\vartheta$ is as in the entry on the Chebyshev function $\vartheta$. $\ln$ is as in the entry on the natural logarithm, the square root $\sqrt{x}$ is as in the entry on the existence of square roots, and the floor $\lfloor x \rfloor$ is as in the entry on the floor function.

The following hold. Below, $n$ is an integer with $n \ge 3$.

1. (Bound by four pieces)
   $$
   \begin{aligned}
   \ln C(2n, n) &\le \bigl|\operatorname{Pr}\bigl(\sqrt{2n}\bigr)\bigr| \ln(2n) \\
   &\quad + \vartheta\Bigl(\frac{2n}{3}\Bigr) \\
   &\quad + \bigl(\vartheta(2n) - \vartheta(n)\bigr).
   \end{aligned}
   $$
2. (Without a Bertrand prime) If there is no prime $p$ with $n < p \le 2n$, then $\vartheta(2n) = \vartheta(n)$ and
   $$
   \begin{aligned}
   &\ln C(2n, n) \\
   &\quad \le \bigl(\lfloor \sqrt{2n} \rfloor - 1\bigr) \ln(2n) \\
   &\quad\quad + \left\lfloor \frac{2n}{3} \right\rfloor \ln 4.
   \end{aligned}
   $$
:::

## 직관

$C(2n, n)$을 소인수분해하고 소수를 크기에 따라 넷으로 나눕니다. $\sqrt{2n}$ 이하인 작은 소수는 지수가 클 수 있지만 $p^{(\text{지수})}$가 $2n$을 넘지 못하고 그런 소수가 몇 개 없습니다. $\sqrt{2n}$보다 크고 $2n/3$ 이하인 소수는 지수가 $1$ 이하라서 그 몫이 소수 계승 정도이고, $2n/3$보다 크고 $n$ 이하인 소수는 아예 나오지 않습니다. 남는 것은 $n$보다 크고 $2n$ 이하인 소수뿐이고, 이들은 지수가 정확히 $1$입니다.

짐을 무게에 따라 상자에 나눠 담는 것에 비유할 수 있습니다. 무거운 짐(지수가 큰 작은 소수)은 상자 하나에 $\ln(2n)$까지만 들어가고 상자가 몇 개 없으며, 가벼운 짐(지수가 $1$ 이하인 소수)은 모두 합쳐도 $\vartheta(2n/3)$을 넘지 못합니다. 비유가 맞지 않는 곳은 마지막 상자입니다. $n$과 $2n$ 사이의 소수의 몫 $\vartheta(2n) - \vartheta(n)$은 어림하지 않고 그대로 남기며, 이 상자가 비어 있다고 가정할 때만 (2)의 작은 어림이 나옵니다.

## 증명

:::idea
[[primes-in-central-binomial|중심 이항계수의 소인수]]의 (3)으로 $\ln C(2n, n) = \sum_{p \le 2n} e_p \ln p$라 쓰고, 소수의 범위를 $p \le n$과 $n < p \le 2n$, 앞의 것을 다시 $p \le 2n/3$과 $2n/3 < p \le n$으로 나눈다. $p \le 2n/3$인 소수는 $\sqrt{2n}$ 이하인 것과 아닌 것으로 나눠 그 항목의 (2)의 (i), (ii)를 쓴다.
:::

:::hint
$n = 3$, $4$에서는 $\sqrt{2n} > 2n/3$입니다. 범위를 $\sqrt{2n}$, $2n/3$, $n$, $2n$의 순서로 자르지 말고, $2n/3$ 이하인 소수의 집합을 $\operatorname{Pr}(\sqrt{2n})$에 드는 것과 들지 않는 것으로 나누면 이 순서를 따질 필요가 없습니다.
:::

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용하고, 정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)로 다룬다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의"로 인용한다. 소수마다 $e_p$를 $C(2n, n)$에서 $p$의 지수라 하자. $e_p$는 $0$ 이상인 정수이다. 소수 $p$는 $2$ 이상이므로 [[natural-logarithm|자연로그]]의 (1), (3)에 의해 $0 < \ln p$이고, $2 \le 2n$이므로 $0 < \ln(2n)$이다.

**(1)** [[primes-in-central-binomial|중심 이항계수의 소인수]]의 (3)에 의해 $\ln C(2n, n) = \sum_{p \le 2n} e_p \ln p$이다. $n \le 2n$이고 $\frac{2n}{3} \le n$이므로(순서의 (4)의 (iii)) [[prime-counting|x 이하인 소수의 집합과 개수]]의 (5)의 (ii)를 두 번 쓰면
$$
\begin{aligned}
\ln C(2n, n) &= \sum_{p \le 2n/3} e_p \ln p \\
&\quad + \sum_{2n/3 < p \le n} e_p \ln p \\
&\quad + \sum_{n < p \le 2n} e_p \ln p
\end{aligned}
$$
이다. 세 합을 차례로 어림한다.

*셋째 합.* $n < p \le 2n$인 소수에서는 중심 이항계수의 소인수의 (2)의 (v)에 의해 $e_p = 1$이므로 각 항은 $\ln p$이다. 따라서 셋째 합은 $\sum_{n < p \le 2n} \ln p$이고, [[chebyshev-theta|체비쇼프 함수 ϑ]]의 (2)에 의해 이것은 $\vartheta(2n) - \vartheta(n)$이다.

*둘째 합.* $n \ge 3$이고 $\frac{2n}{3} < p \le n$인 소수에서는 중심 이항계수의 소인수의 (2)의 (iv)에 의해 $e_p = 0$이므로 각 항이 $0$이고, 합의 (4)의 (iv)에 의해 둘째 합은 $0$이다.

*첫째 합.* $A = \operatorname{Pr}(2n/3)$, $E = A \cap \operatorname{Pr}(\sqrt{2n})$로 두면 $E \subseteq A$이고 둘 다 유한집합이다(x 이하인 소수의 집합과 개수의 (1)). 합의 (5)의 (ii)에 의해
$$
\begin{aligned}
\sum_{p \le 2n/3} e_p \ln p &= \sum_{p \in E} e_p \ln p \\
&\quad + \sum_{p \in A - E} e_p \ln p
\end{aligned}
$$
이다.

- $p \in E$이면 중심 이항계수의 소인수의 (2)의 (i)에 의해 $e_p \ln p \le \ln(2n)$이다. 따라서 합의 (4)의 (ii), (5)의 (iii)(항 $\ln(2n)$이 모두 $0$ 이상이고 $E \subseteq \operatorname{Pr}(\sqrt{2n})$이다)과 (4)의 (iv)에 의해
  $$
  \begin{aligned}
  \sum_{p \in E} e_p \ln p &\le \sum_{p \in E} \ln(2n) \\
  &\le \sum_{p \in \operatorname{Pr}(\sqrt{2n})} \ln(2n) \\
  &= \bigl|\operatorname{Pr}\bigl(\sqrt{2n}\bigr)\bigr| \ln(2n)
  \end{aligned}
  $$
  이다.
- $p \in A - E$이면 $p$는 소수이고 $p \notin \operatorname{Pr}(\sqrt{2n})$이므로 $p \le \sqrt{2n}$이 아니고, 순서의 (1)의 (iii)에 의해 $\sqrt{2n} < p$이다. 중심 이항계수의 소인수의 (2)의 (ii)에 의해 $e_p \le 1$이고, $0 < \ln p$이므로 $e_p \ln p \le \ln p$이다(순서의 (4)의 (iii)). 따라서 합의 (4)의 (ii)와 (5)의 (iii)(항 $\ln p$가 모두 $0$ 이상이다)에 의해
  $$
  \begin{aligned}
  \sum_{p \in A - E} e_p \ln p &\le \sum_{p \in A - E} \ln p \\
  &\le \sum_{p \in A} \ln p \\
  &= \vartheta\Bigl(\frac{2n}{3}\Bigr)
  \end{aligned}
  $$
  이다. 마지막 등호는 체비쇼프 함수 ϑ의 정의이다.

세 합의 어림을 더하면(순서의 (2)의 (iii)) (1)이 나온다.

**(2)** $n < p \le 2n$인 소수가 없으면, x 이하인 소수의 집합과 개수의 (5)의 (i)에 의해 $\operatorname{Pr}(2n) - \operatorname{Pr}(n)$은 공집합이고, 합의 (1)의 (ii)에 의해 $\vartheta(2n) - \vartheta(n) = \sum_{n < p \le 2n} \ln p = 0$이다.

$N = \lfloor \sqrt{2n} \rfloor$로 두자. $4 < 6 \le 2n$이고 $\sqrt{4} = 2$이므로([[square-root-exists|제곱근의 존재]]의 (1)에서 $2 \cdot 2 = 4$, $0 \le 2$) 그 항목의 (2)에 의해 $2 < \sqrt{2n}$이고, [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $2 \le N$이다. 곧 $N$은 자연수이다. x 이하인 소수의 집합과 개수의 (1)의 (i), (iii)에 의해 $\operatorname{Pr}(\sqrt{2n}) = \operatorname{Pr}(N)$이고 $|\operatorname{Pr}(\sqrt{2n})| \le N - 1$이다. $0 < \ln(2n)$이므로 $|\operatorname{Pr}(\sqrt{2n})| \ln(2n) \le (N - 1) \ln(2n)$이다(순서의 (4)의 (iii)).

$u = \lfloor 2n/3 \rfloor$로 두면 $2 \le \frac{2n}{3}$이므로 바닥 함수의 (1)의 (i)에 의해 $2 \le u$이다. 체비쇼프 함수 ϑ의 (1)과 (5)의 (i)에 의해 $\vartheta(2n/3) = \vartheta(u) \le u \ln 4$이다.

이 셋을 (1)에 넣으면
$$
\begin{aligned}
\ln C(2n, n) &\le (N - 1) \ln(2n) \\
&\quad + u \ln 4 + 0
\end{aligned}
$$
이고(순서의 (2)의 (iii)), 이것이 (2)이다.
:::

## 예시와 반례

:::example[n = 10 에서 네 조각]
$C(20, 10) = 184756 = 2^2 \cdot 11 \cdot 13 \cdot 17 \cdot 19$입니다. $\sqrt{20} \approx 4.47$이므로 $\operatorname{Pr}(\sqrt{20}) = \{2, 3\}$이고, $e_2 = 2$, $e_3 = 0$입니다. $\frac{20}{3} \approx 6.67$ 이하이면서 $\sqrt{20}$보다 큰 소수는 $5$ 하나이고 $e_5 = 0 \le 1$입니다. $\frac{20}{3} < p \le 10$인 소수 $7$은 $e_7 = 0$이고, $10 < p \le 20$인 소수 $11, 13, 17, 19$는 모두 지수가 $1$입니다.

(1)의 오른쪽은 $2 \ln 20 + \vartheta(20/3) + \ln(11 \cdot 13 \cdot 17 \cdot 19) = 2 \ln 20 + \ln 30 + \ln 46189 \approx 20.133$이고 왼쪽은 $\ln 184756 \approx 12.127$입니다. $n = 10$에서는 $10 < p \le 20$인 소수가 있으므로 (2)의 가정이 성립하지 않습니다.
:::

:::counterexample[n = 10 에서 마지막 조각을 빼면]
(1)에서 마지막 조각 $\vartheta(20) - \vartheta(10) = \ln 46189$를 빼면 $2 \ln 20 + \ln 30 = \ln 12000$이 남는데, $12000 < 184756$이므로 이것은 $\ln C(20, 10)$보다 작습니다. $n$과 $2n$ 사이에 소수가 있으면 그 소수들의 몫을 (1)에서 뺄 수 없습니다.
:::

:::counterexample[n = 1000 에서 (2)의 어림]
(2)의 결론은 가정 없이는 성립하지 않을 수 있습니다. $n = 1000$이면 $\lfloor \sqrt{2000} \rfloor = 44$, $\lfloor 2000/3 \rfloor = 666$이어서 (2)의 오른쪽은 $43 \ln 2000 + 666 \ln 4 \approx 326.839 + 923.272 = 1250.111$입니다. 그런데 [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 (6)에 의해 $\ln C(2000, 1000) > 1000 \ln 4 - \ln 1000 \approx 1379.387$이므로 왼쪽이 더 큽니다. 따라서 (2)에 의해 $1000 < p \le 2000$인 소수가 있어야 합니다.
:::

## 확인 질문

:::check[$n = 3$에서 (1)의 세 조각은?]
$\sqrt{6} \approx 2.45$이므로 $\operatorname{Pr}(\sqrt{6}) = \{2\}$이고 첫 조각은 $\ln 6$입니다. $\vartheta(2) = \ln 2$이고, $3 < p \le 6$인 소수는 $5$뿐이라 $\vartheta(6) - \vartheta(3) = \ln 5$입니다. 합은 $\ln 6 + \ln 2 + \ln 5 = \ln 60$이고, $C(6, 3) = 20 \le 60$입니다. 여기서 $2 \in E$이고 $A - E$는 공집합입니다.
:::

:::check[$n = 4$에서 $3$은 어느 조각에 드는가?]
$\frac{8}{3} \approx 2.67 < 3 \le 4$이므로 $3$은 둘째 합의 범위에 들고, 중심 이항계수의 소인수의 (2)의 (iv)에 의해 지수가 $0$입니다. 실제로 $C(8, 4) = 70 = 2 \cdot 5 \cdot 7$이고 $3$으로 나누어떨어지지 않습니다. $\sqrt{8} \approx 2.83$이므로 $3$은 $\operatorname{Pr}(\sqrt{8})$에도 들지 않습니다.
:::
