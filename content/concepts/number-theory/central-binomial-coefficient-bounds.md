---
title: 중심 이항계수의 어림
title_en: Bounds for the Central Binomial Coefficient
aliases: [중심 이항계수, central binomial coefficient, "C(2n, n) 의 어림", "4^n 과 C(2n, n)"]
kind: theorem
field: number-theory
msc: ["05A10", "11B65"]
level: undergrad
summary: 중심 이항계수 C(2n, n) 은 C(2n, k) 가운데 가장 크고 4ⁿ 이하이며, n ≥ 1 이면 4ⁿ ≤ 2n·C(2n, n), n ≥ 4 이면 4ⁿ < n·C(2n, n) 이다. C(2n + 1, n) 도 4ⁿ 이하이다. 로그로 쓰면 n ln 4 − ln(2n) ≤ ln C(2n, n) ≤ n ln 4 이다.
requires: [set, set-operations, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, even-and-odd, mathematical-induction, prime-power-divisors, binomial-coefficient, number-of-subsets-of-given-size, real-number-arithmetic, real-order-axioms, order-properties-of-reals, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, squarefree-number]
proof: full
sources:
  - ref: mathlib4-prime-estimates
    loc: Mathlib/Data/Nat/Choose/Central.lean 의 choose_le_centralBinom (Central.lean:56–61), centralBinom_le_four_pow (Central.lean:72), centralBinom_lt_four_pow (Central.lean:75), succ_mul_centralBinom_succ (Central.lean:82), four_pow_lt_mul_centralBinom (Central.lean:97), four_pow_le_two_mul_self_mul_centralBinom (Central.lean:114), four_pow_le_add_one_mul_choose (Central.lean:140)
    checked: original
    note: "출처는 C(2n, n) 을 centralBinom n 으로 정의하고(Central.lean:40), C(2n, r) ≤ C(2n, n), C(2n, n) ≤ 4ⁿ, (n + 1)·C(2n + 2, n + 1) = 2(2n + 1)·C(2n, n), n ≥ 4 에서 4ⁿ < n·C(2n, n), n ≥ 1 에서 4ⁿ ≤ 2n·C(2n, n), 그리고 4ⁿ ≤ (n + 1)·C(2n + 1, n) 을 진술한다. 이 항목의 (2)의 (i), (3)의 첫 부등식, (2)의 (ii), (5), (4)가 차례로 앞의 다섯과 같은 내용이다. choose_le_centralBinom 의 설명 주석은 'The central binomial coefficient is the largest binomial coefficient' 이다(Central.lean:56). 출처의 centralBinom_lt_four_pow 는 n ≠ 0 이면 C(2n, n) < 4ⁿ 이라고 진술하며(Central.lean:75), 확인 질문 '$C(2n, n) = 4^n$인 $n$은?' 과 같은 내용이다. 출처는 (5)를 n 에 대한 귀납으로, (4)를 n ≤ 3 의 직접 계산과 (5)로 증명한다. 이 항목은 (5)를 출처와 같은 귀납으로 증명하고, (4)는 행의 합을 가운데 항으로 어림해 따로 증명한다. 출처가 진술하는 4ⁿ ≤ (2n + 1)·C(2n, n)(Central.lean:127)은 이 항목의 (4)와 2n ≤ 2n + 1 에서 나온다. 출처는 두 정리 앞의 설명 주석에서 (5)가 Tochiori 가 다듬은 에르되시의 베르트랑 증명에 쓰이고 (4)가 에르되시의 베르트랑 증명에 나온다고 적는다(Central.lean:93–96, 110–113)."
  - ref: paker-erdos-bertrand
    loc: 2.2절의 Lemma 2.2 (Chebychev bound) 의 증명 (p.6); 2.3절의 Lemma 2.6 (Lower bound lemma) 와 그 증명 (p.9)
    checked: original
    note: "Lemma 2.2 의 증명은 (1 + 1)^{2m+1} 의 전개에서 같은 두 항 C(2m+1, m), C(2m+1, m+1) 이 각각 전체의 절반을 넘지 못하므로 C(2m+1, m) ≤ 2^{2m} 이라 한다(p.6). 이것은 이 항목의 (3)의 둘째 부등식이다. Lemma 2.6 은 'n ≥ 2 이면 2n·C(2n, n) > 2^{2n}' 이고, 증명은 (1 + 1)^{2n} 의 전개를 양 끝 두 항을 합친 2n 개의 항으로 보고 가운데 항 C(2n, n) 이 가장 크다는 것을 쓴다(p.9). 이 항목의 (4)는 n ≥ 1 에서 등호를 허락한 같은 부등식이고(n = 1 이면 4 = 4), 증명의 길이 같다. 출처는 가운데 항이 가장 크다는 것을 증명하지 않는다. 이 항목은 그것을 (1)과 (2)의 (i)로 증명한다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
이항계수 $C(n, k)$와 파스칼 규칙은 [[binomial-coefficient|이항계수]]의 것이고, $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $2^k$, $4^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. 정수 구간 $\{r, \dots, s\}$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이고, 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]의 것이다. (K7)에 의해 정수는 실수이고, [[squarefree-number|제곱 인수가 없는 수]]의 (4)에 의해 정수의 거듭제곱은 실수의 거듭제곱과 같은 수이다. $C(2n, n)$을 **중심 이항계수**(central binomial coefficient)라 한다.

다음이 성립한다. 아래에서 $n$은 $0$ 이상인 정수이다.

1. (이웃한 두 항) $m$이 자연수이면 모든 정수 $k$에서
   $$
   \begin{aligned}
   &(k + 1) \cdot C(m, k + 1) \\
   &\quad = (m - k) \cdot C(m, k)
   \end{aligned}
   $$
   이다.
2. (가운데 항)
   - (i) 모든 정수 $k$에서 $C(2n, k) \le C(2n, n)$이다.
   - (ii) $(n + 1) \cdot C(2n + 2, n + 1) = 2(2n + 1) \cdot C(2n, n)$이다.
   - (iii) $C(2n + 1, n) = C(2n + 1, n + 1)$이다.
3. (위 어림) $C(2n, n) \le 4^n$이고 $C(2n + 1, n) \le 4^n$이다.
4. (아래 어림) $n \ge 1$이면 $4^n \le 2n \cdot C(2n, n)$이다.
5. (더 나은 아래 어림) $n \ge 4$이면 $4^n < n \cdot C(2n, n)$이다.
6. (로그) $n \ge 1$이면
   $$
   \begin{aligned}
   n \ln 4 - \ln(2n) &\le \ln C(2n, n) \\
   &\le n \ln 4
   \end{aligned}
   $$
   이고 $\ln C(2n + 1, n) \le n \ln 4$이다. $n \ge 4$이면 $n \ln 4 - \ln n < \ln C(2n, n)$이다.
:::

:::english
The binomial coefficient $C(n, k)$ and Pascal's rule are as in the entry on binomial coefficients, and the integer powers $2^k$, $4^k$ for an integer $k \ge 0$ are as in the entry on prime power divisors. The integer interval $\{r, \dots, s\}$ is as in the entry on the number of subsets of a given size, and the sum $\sum_{x \in A}$ over a finite set is as in the entry on sums over a finite set. $\ln$ is as in the entry on the natural logarithm. By (K7) integers are real numbers, and by (4) of the entry on squarefree numbers an integer power is the same number as the real power. $C(2n, n)$ is called the **central binomial coefficient**.

The following hold. Below, $n$ is an integer with $n \ge 0$.

1. (Neighbouring terms) If $m$ is a natural number, then for every integer $k$,
   $$
   \begin{aligned}
   &(k + 1) \cdot C(m, k + 1) \\
   &\quad = (m - k) \cdot C(m, k).
   \end{aligned}
   $$
2. (The middle term)
   - (i) $C(2n, k) \le C(2n, n)$ for every integer $k$.
   - (ii) $(n + 1) \cdot C(2n + 2, n + 1) = 2(2n + 1) \cdot C(2n, n)$.
   - (iii) $C(2n + 1, n) = C(2n + 1, n + 1)$.
3. (Upper bounds) $C(2n, n) \le 4^n$ and $C(2n + 1, n) \le 4^n$.
4. (Lower bound) If $n \ge 1$, then $4^n \le 2n \cdot C(2n, n)$.
5. (A better lower bound) If $n \ge 4$, then $4^n < n \cdot C(2n, n)$.
6. (Logarithms) If $n \ge 1$, then
   $$
   \begin{aligned}
   n \ln 4 - \ln(2n) &\le \ln C(2n, n) \\
   &\le n \ln 4,
   \end{aligned}
   $$
   and $\ln C(2n + 1, n) \le n \ln 4$. If $n \ge 4$, then $n \ln 4 - \ln n < \ln C(2n, n)$.
:::

## 직관

파스칼 삼각형에서 $C(2n, 0), C(2n, 1), \dots, C(2n, 2n)$으로 이루어진 행은 가운데로 갈수록 커졌다가 다시 작아지고, 모두 더하면 $2^{2n} = 4^n$입니다. 가운데 항은 이 합의 한 항이므로 $4^n$보다 클 수 없고, 반대로 $2n + 1$개의 항이 모두 가운데 항 이하이므로 가운데 항이 너무 작을 수도 없습니다. $n \ge 1$이면 양 끝의 두 $1$을 합쳐 한 항으로 보아도 항이 $2n$개이고 각각 가운데 항 이하이므로 $4^n \le 2n \cdot C(2n, n)$입니다. 그래서 $n \ge 1$이면 $C(2n, n)$은 $4^n$을 $2n$으로 나눈 것과 $4^n$ 사이에 있습니다. 소수에 관한 이 강의의 어림은 모두 이 두 쪽 어림에서 나옵니다.

## 증명

:::idea
(1)은 흡수 등식을 두 번 쓰고 파스칼 규칙으로 합친 것이다. (1)에 의해 $k < n$이면 $C(2n, k) \le C(2n, k + 1)$이어서 가운데 항이 가장 크다. (3)과 (4)는 행의 합 $4^n$을 가운데 항으로 위아래에서 어림한 것이고, (5)는 (2)의 (ii)로 하는 귀납법이다.
:::

:::hint
(4)에서 양 끝 두 항의 합은 $2$이고, $n \ge 1$이면 $2 \le 2n = C(2n, 1) \le C(2n, n)$입니다. 나머지 $2n - 1$개의 항은 각각 $C(2n, n)$ 이하입니다.
:::

:::proof
정수의 계산과 부등식에 관하여 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수의 부등식은 실수의 부등식으로 읽어도 같고, 실수의 순서는 그 항목의 번호를 "순서의"로 인용한다. [[binomial-coefficient|이항계수]]의 (2)에 의해 $0 \le k \le m$이면 $C(m, k)$는 자연수이고, 그 밖의 정수 $k$에서는 $0$이다. 그래서 모든 $C(m, k)$는 $0$ 이상이다.

**(1)** 이항계수의 (4)(흡수 등식)를 $(m, k + 1)$과 $(m, k)$에 쓰면 $(k + 1) C(m, k + 1) = m \, C(m - 1, k)$이고 $k \, C(m, k) = m \, C(m - 1, k - 1)$이다. 파스칼 규칙에 의해 $C(m, k) = C(m - 1, k - 1) + C(m - 1, k)$이므로 $m \, C(m - 1, k) = m \, C(m, k) - m \, C(m - 1, k - 1)$이고, 둘째 식을 쓰면
$$
\begin{aligned}
&m \, C(m - 1, k) \\
&\quad = m \, C(m, k) - k \, C(m, k) \\
&\quad = (m - k) \, C(m, k)
\end{aligned}
$$
이다. 첫째 식과 합치면 $(k + 1) C(m, k + 1) = (m - k) \, C(m, k)$이다.

**(2)** (i) $n = 0$이면 $C(0, 0) = 1$이고 $k \ne 0$이면 $C(0, k) = 0$이므로 성립한다. $n \ge 1$이라 하자. 먼저 $0 \le k \le n - 1$인 정수 $k$에서 $C(2n, k) \le C(2n, k + 1)$을 보인다. $k \le n - 1$이므로 $k + 1 \le n$이고 $n + k + 1 \le 2n$, 곧 $n \le 2n - k - 1 < 2n - k$이다((Z7), (L3)). 따라서 $k + 1 \le 2n - k$이다. $0 \le k \le 2n$이므로 $C(2n, k)$는 자연수이고, (1)을 $m = 2n$에 쓰면 (Z3)에 의해
$$
\begin{aligned}
&(k + 1) \, C(2n, k + 1) \\
&\quad = (2n - k) \, C(2n, k) \\
&\quad \ge (k + 1) \, C(2n, k)
\end{aligned}
$$
이다. $0 < k + 1$이므로 순서의 (6)의 (iv)에 의해 $C(2n, k) \le C(2n, k + 1)$이다.

$0 \le t \le n$인 정수 $t$에 대하여 $C(2n, n - t) \le C(2n, n)$을 $t$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $t = 0$이면 같다. $t < n$이고 $t$에서 성립하면, 방금 보인 것을 $k = n - t - 1$에 써서 $C(2n, n - t - 1) \le C(2n, n - t) \le C(2n, n)$이다. 따라서 $0 \le k \le n$인 모든 정수 $k$에서 $C(2n, k) \le C(2n, n)$이다.

$n < k \le 2n$이면 $0 \le 2n - k < n$이고 이항계수의 (3)(대칭)에 의해 $C(2n, k) = C(2n, 2n - k) \le C(2n, n)$이다. $k < 0$이거나 $2n < k$이면 $C(2n, k) = 0 \le C(2n, n)$이다.

(ii) 이항계수의 (4)를 $(2n + 2, n + 1)$에, (3)을 $(2n + 1, n)$에, (4)를 $(2n + 1, n + 1)$에 차례로 쓰면
$$
\begin{aligned}
&(n + 1) \, C(2n + 2, n + 1) \\
&\quad = (2n + 2) \, C(2n + 1, n) \\
&\quad = 2 \cdot (n + 1) \, C(2n + 1, n + 1) \\
&\quad = 2(2n + 1) \, C(2n, n)
\end{aligned}
$$
이다.

(iii) 이항계수의 (3)에 의해 $C(2n + 1, n) = C(2n + 1, (2n + 1) - n) = C(2n + 1, n + 1)$이다.

**(3)** $m$이 $0$ 이상인 정수이면 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (3)과 (4)에 의해 $A_m = \{0, \dots, m\}$은 유한집합이고
$$
\sum_{k \in A_m} C(m, k) = 2^m
$$
이다. 위에서 본 대로 모든 항은 $0$ 이상이다.

$m = 2n$이고 $E = \{n\} \subseteq A_{2n}$이면, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)과 (1)의 (iii)에 의해 $C(2n, n) \le 2^{2n}$이다. 소수의 거듭제곱인 약수의 (1)의 (iii)에 의해 $2^{2n} = (2^2)^n = 4^n$이다.

$m = 2n + 1$이고 $E = \{n, n + 1\} \subseteq A_{2n+1}$이면, $n \ne n + 1$이므로 유한집합 위의 합의 (5)의 (i), (1)의 (iii)과 (2)의 (iii)에 의해 $E$ 위의 합은 $C(2n + 1, n) + C(2n + 1, n + 1) = 2\,C(2n + 1, n)$이다. 그 항목의 (5)의 (iii)에 의해 $2\,C(2n + 1, n) \le 2^{2n+1} = 2 \cdot 4^n$이고, 순서의 (6)의 (iv)에 의해 $C(2n + 1, n) \le 4^n$이다.

**(4)** $n \ge 1$이라 하자. $A = \{0, \dots, 2n\}$, $E = \{0, 2n\}$으로 두면 $0 \ne 2n$이고, $A - E = \{1, \dots, 2n - 1\}$은 원소의 개수가 정해진 부분집합의 개수의 (4)에 의해 원소를 $2n - 1$개 갖는다. 이항계수의 (2)에 의해 $C(2n, 0) = C(2n, 2n) = 1$이므로 $E$ 위의 합은 $2$이다. 또 $1 \le n$이므로 $2 \le 2n = C(2n, 1) \le C(2n, n)$이다((2)의 (i)). $A - E$의 원소 $k$에서 $C(2n, k) \le C(2n, n)$이므로 유한집합 위의 합의 (4)의 (ii), (iv)에 의해 $A - E$ 위의 합은 $(2n - 1) \, C(2n, n)$ 이하이다. 그 항목의 (5)의 (ii)와 (3)의 계산에 의해
$$
\begin{aligned}
4^n &= \sum_{k \in E} C(2n, k) + \sum_{k \in A - E} C(2n, k) \\
&\le C(2n, n) + (2n - 1) \, C(2n, n) \\
&= 2n \cdot C(2n, n)
\end{aligned}
$$
이다.

**(5)** $n$에 대한 귀납법을 $n = 4$에서 시작한다. (2)의 (ii)를 $n = 0, 1, 2, 3$에 차례로 쓰면 $C(0, 0) = 1$에서
$$
\begin{aligned}
C(2, 1) &= 2, \\
2\,C(4, 2) &= 2 \cdot 3 \cdot 2, \\
3\,C(6, 3) &= 2 \cdot 5 \cdot 6, \\
4\,C(8, 4) &= 2 \cdot 7 \cdot 20
\end{aligned}
$$
이므로 $C(4, 2) = 6$, $C(6, 3) = 20$이고 $4 \cdot C(8, 4) = 280$이다. $4^4 = 256 < 280$이다. $n \ge 4$에서 $4^n < n \cdot C(2n, n)$이라 하자. $C(2n, n)$은 자연수이고 $4n \le 4n + 2$이므로 (Z3)과 (2)의 (ii)에 의해
$$
\begin{aligned}
4^{n+1} &= 4 \cdot 4^n \\
&< 4n \cdot C(2n, n) \\
&\le 2(2n + 1) \cdot C(2n, n) \\
&= (n + 1) \cdot C(2n + 2, n + 1)
\end{aligned}
$$
이다. 첫 부등식은 귀납 가정의 양변에 $0 < 4$를 곱한 것이다(순서의 (4)의 (i)).

**(6)** 위에서 본 대로 $1 \le C(2n, n)$, $1 \le C(2n + 1, n)$이므로 둘 다 양의 실수이다. 자연로그의 (3)에 의해 양의 실수 사이의 부등식 $a \le b$, $a < b$는 각각 $\ln a \le \ln b$, $\ln a < \ln b$와 같다. [[laws-of-logarithm|로그의 법칙]]의 (3)에 의해 $\ln(4^n) = n \ln 4$이고, 로그의 법칙의 (1)에 의해 $\ln\bigl(2n \cdot C(2n, n)\bigr) = \ln(2n) + \ln C(2n, n)$, $\ln\bigl(n \cdot C(2n, n)\bigr) = \ln n + \ln C(2n, n)$이다. 이것을 (3), (4), (5)에 쓰면 된다.
:::

## 예시와 반례

:::example[n = 1 부터 6 까지]
$n = 1, \dots, 6$에서 $C(2n, n)$은 $2, 6, 20, 70, 252, 924$이고, $4^n$은 $4, 16, 64, 256, 1024, 4096$입니다. $2n \cdot C(2n, n)$은 $4, 24, 120, 560, 2520, 11088$이므로 (4)가 성립하고 $n = 1$에서는 등호입니다. $n \cdot C(2n, n)$은 $2, 12, 60, 280, 1260, 5544$입니다. 이 값들은 (2)의 (ii)로 차례로 얻습니다. 예를 들어 $5 \cdot C(10, 5) = 2 \cdot 9 \cdot 70 = 1260$이므로 $C(10, 5) = 252$입니다.
:::

:::example[C(6, k) 의 행]
$2n = 6$이면 $C(6, k)$는 $k = 0, \dots, 6$에서 $1, 6, 15, 20, 15, 6, 1$입니다. (1)에 맞게 $(k + 1) C(6, k + 1) = (6 - k) C(6, k)$이고, 예를 들어 $k = 1$이면 $2 \cdot 15 = 5 \cdot 6$입니다. 가운데 항 $20$이 가장 크고, 합은 $64 = 4^3$입니다. (3)과 (4)는 $20 \le 64 \le 6 \cdot 20 = 120$입니다.
:::

:::counterexample[작은 n 에서 n·C(2n, n)]
(5)의 조건 $n \ge 4$는 뺄 수 없습니다. 위의 값으로 $n = 1, 2, 3$이면 $n \cdot C(2n, n)$이 $2, 12, 60$이어서 각각 $4^n = 4, 16, 64$보다 작습니다. $n = 4$에서 처음으로 $280 > 256$이 됩니다.
:::

## 확인 질문

:::check[$C(2n, n) = 4^n$인 $n$은?]
$n = 0$뿐입니다. $n = 0$이면 $C(0, 0) = 1 = 4^0$입니다. $n \ge 1$이면 행의 합 $4^n$에 가운데 항 말고도 $C(2n, 0) = 1$이 더해지므로 $C(2n, n) \le 4^n - 1$입니다.
:::

:::check[$C(2n + 1, n) \le 4^n$을 $n = 0$과 $n = 2$에서 확인하면?]
$n = 0$이면 $C(1, 0) = 1 = 4^0$이어서 등호입니다. $n = 2$이면 $C(5, 2) = 10 \le 16$입니다. 증명에서처럼 $C(5, 2) = C(5, 3) = 10$이고 행의 합은 $32$입니다.
:::
