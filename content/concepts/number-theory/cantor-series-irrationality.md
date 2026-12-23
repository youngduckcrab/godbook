---
title: 칸토어 급수의 무리성 판정
title_en: Cantor's Irrationality Criterion for Cantor Series
aliases: [칸토어 급수, 칸토어의 무리성 정리, Cantor series, Cantor's theorem on irrationality, 자리마다 진법이 다른 전개]
kind: theorem
field: number-theory
msc: ["11J72"]
level: undergrad
summary: 2 이상인 정수 b₁, b₂, … 를 차례로 곱한 분모와 0 이상 bₙ − 1 이하인 분자 aₙ 으로 만든 급수는 수렴한다. 모든 소수가 무한히 많은 bₙ 을 나눌 때, 그 합이 무리수인 것은 정확히 aₙ 이 0 이 아닌 번호와 aₙ 이 bₙ − 1 이 아닌 번호가 모두 무한히 많을 때이다. e 의 무리성이 특별한 경우로 나온다.
requires: [rational-and-irrational-numbers, rational-numbers-field, real-number-arithmetic, order-properties-of-reals, prime-number, divisibility, even-and-odd, power-of-a-real-number, prime-factorization-exists, finite-product, factorial-from-zero, recursion-theorem, mathematical-induction, finite-sum-of-reals, telescoping-sum, linearity-and-order-of-finite-sums, sum-of-a-series, series-indexed-from-zero, archimedean-property, irrationality-of-e, exponential-power-series, set-of-primes-is-infinite]
proof: full
sources:
  - ref: sondow-e-is-irrational
    loc: "7절 CANTOR'S THEOREM, Theorem 2 와 그 뒤 두 문단 (p.5)"
    checked: original
    note: "(4)가 출처의 Theorem 2 이다. 출처는 2절의 구간 구성을 넓히면 증명된다고 말하고 증명을 적지 않으며, 충분조건 쪽의 해설로 니븐의 책을 가리킨다. 이 항목은 나머지 r_N 의 점화식으로 증명을 썼다. 출처의 예 가운데 e 의 급수와, 합이 1 인 급수 Σ (n − 1)/n! 이 이 항목의 두 예와 같은 급수이다. 출처는 e 의 급수에서 일부 항만 뽑은 급수의 합도 무리수라고 적고 cosh 1 과 sinh 1 을 든다. 소수의 계승의 역수의 합은 그런 급수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
급수의 합은 [[sum-of-a-series|급수의 합의 기호]]의 것이고, 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다. $a_0$을 정수라 하고, 자연수 $n$마다 정수 $a_n$, $b_n$이 정해져 있으며
$$
b_n \ge 2, \qquad 0 \le a_n \le b_n - 1
$$
이라 하자. [[recursion-theorem|재귀 정리]]에 의해 $B_0 = 1$, $B_n = B_{n-1} b_n$($n \ge 1$)으로 $B_n$을 정한다. 곧 $n \ge 1$이면 $B_n = b_1 b_2 \cdots b_n$이다. $0$ 이상인 정수 $N$에 대하여 "$n > N$인 모든 자연수 $n$에서"를 "$N$번보다 뒤에서"로 줄여 쓴다. 아래 (1)에 의해 뜻이 있는 실수 $x$를
$$
x = a_0 + \sum_{n=1}^{\infty} \frac{a_n}{B_n}
$$
으로 정한다.

1. (수렴) $\sum_{n=1}^{\infty} \dfrac{a_n}{B_n}$은 수렴한다. $0$ 이상인 정수 $N$에 대하여
   $$
   r_N = B_N \sum_{n=N+1}^{\infty} \frac{a_n}{B_n}
   $$
   으로 두면 $0 \le r_N \le 1$이다.
2. (나머지) $0$ 이상인 모든 정수 $N$에서 $B_N x - r_N$은 정수이다. $r_N = 0$인 것은 정확히 $N$번보다 뒤에서 $a_n = 0$일 때이고, $r_N = 1$인 것은 정확히 $N$번보다 뒤에서 $a_n = b_n - 1$일 때이다.
3. (유리수인 경우) 어떤 $N$이 있어 $N$번보다 뒤에서 $a_n = 0$이거나, 어떤 $N$이 있어 $N$번보다 뒤에서 $a_n = b_n - 1$이면 $x$는 유리수이다.
4. (칸토어의 정리) 모든 소수 $p$와 모든 자연수 $M$에 대하여 $n > M$이고 $p \mid b_n$인 $n$이 있다고 하자. 그러면 $x$가 무리수인 것은 정확히, 모든 자연수 $M$에 대하여 $a_n > 0$인 $n > M$이 있고 $a_n < b_n - 1$인 $n > M$도 있을 때이다.
:::

:::english
**Theorem.** Let $a_0 \in \mathbb{Z}$ and, for $n \geq 1$, let $a_n, b_n$ be integers with $b_n \geq 2$ and $0 \leq a_n \leq b_n - 1$. Put $B_0 = 1$ and $B_n = b_1 \cdots b_n$.

1. The series $\sum_{n \ge 1} a_n / B_n$ converges, and $r_N = B_N \sum_{n > N} a_n / B_n$ satisfies $0 \leq r_N \leq 1$. Put $x = a_0 + \sum_{n\ge1} a_n / B_n$.
2. $B_N x - r_N$ is an integer; $r_N = 0$ if and only if $a_n = 0$ for all $n > N$, and $r_N = 1$ if and only if $a_n = b_n - 1$ for all $n > N$.
3. If $a_n = 0$ for all large $n$, or $a_n = b_n - 1$ for all large $n$, then $x$ is rational.
4. (Cantor) Suppose every prime divides infinitely many of the $b_n$. Then $x$ is irrational if and only if both $a_n > 0$ and $a_n < b_n - 1$ hold for infinitely many $n$.
:::

## 직관

십진법에서는 자리를 하나 내려갈 때마다 분모에 $10$이 곱해집니다. 여기서는 자리마다 다른 수 $b_n$이 곱해집니다. 첫 자리의 단위는 $1/b_1$, 둘째 자리의 단위는 $1/(b_1 b_2)$이고, $n$번째 자리의 숫자 $a_n$은 $0$부터 $b_n - 1$까지 쓸 수 있습니다. $r_N$은 $N$번째 자리까지 읽고 남은 부분을 그 자리의 단위로 잰 것이라서 $0$ 이상 $1$ 이하입니다.

십진법에서 $0.4999\cdots = 0.5$이듯이, 남은 부분이 꼭 $1$이 되는 것은 뒤의 숫자가 모두 가장 클 때뿐입니다. 남은 부분이 $0$인 것은 뒤의 숫자가 모두 $0$일 때뿐입니다.

$x$가 분모 $q$인 유리수라고 합시다. 모든 소수가 $b_n$들에 끝없이 되풀이해 나오면, 언젠가는 $B_N$이 $q$의 배수가 됩니다. 그러면 $B_N x$가 정수이므로 남은 부분 $r_N$도 정수이고, $0$이거나 $1$입니다. 십진법에서는 이 논법이 통하지 않습니다. 분모가 $3$이면 $10^N$이 $3$의 배수가 되는 일이 없기 때문입니다.

## 증명

:::idea
$a_n \le b_n - 1$이면 $\dfrac{a_n}{B_n} \le \dfrac{1}{B_{n-1}} - \dfrac{1}{B_n}$이므로 망원 합으로 눌러 (1)을 얻는다. (2)는 $b_{N+1} r_N = a_{N+1} + r_{N+1}$이라는 등식에서 나온다. (4)에서는 $x$의 분모를 나누는 소수를 하나씩 $B_N$ 안에 모은다.
:::

:::hint[r_N 이 1 인 경우]
$b_{N+1} = a_{N+1} + r_{N+1}$이고 $a_{N+1} \le b_{N+1} - 1$, $r_{N+1} \le 1$이면 두 부등식은 등식이어야 한다.
:::

:::hint[소수 모으기]
$q = p_1 p_2 \cdots p_\ell$에서 같은 소수가 여러 번 나올 수 있다. 소수마다 앞에서 쓴 번호보다 뒤의 $b_n$을 쓴다.
:::

:::proof
$b_n \ge 2$이므로 귀납법에 의해 모든 $B_n$은 자연수이고 $B_n \ge 2^n$이다.

**(1)의 증명.** 자연수 $n$에 대하여 $B_n = B_{n-1} b_n$이므로
$$
0 \le \frac{a_n}{B_n} \le \frac{b_n - 1}{B_n} = \frac{1}{B_{n-1}} - \frac{1}{B_n}
$$
이다. $0 \le N \le k$인 정수 $N$, $k$에 대하여 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (3)과 [[telescoping-sum|망원 합]]의 (2)에 의해
$$
0 \le \sum_{n=N+1}^{k} \frac{a_n}{B_n} \le \frac{1}{B_N} - \frac{1}{B_k} < \frac{1}{B_N}
$$
이다. 급수의 합의 기호의 (4)의 (ii)에 의해 $n \ge N + 1$에서 정해진 항 $a_n/B_n$의 급수는 수렴하고, 그 합은 부분합들의 상한이므로 $0$ 이상 $1/B_N$ 이하이다. $B_N$을 곱하면 $0 \le r_N \le 1$이다. $N = 0$이면 첫 문장이다.

**(2)의 증명.** $A_N = B_N x - r_N$으로 둔다. 급수의 합의 기호의 (2)에 의해
$$
A_N = B_N \Bigl( a_0 + \sum_{n=1}^{N} \frac{a_n}{B_n} \Bigr)
$$
이다. $A_0 = a_0$은 정수이다. $B_{N+1} = B_N b_{N+1}$이므로 $A_{N+1} = b_{N+1} A_N + a_{N+1}$이고, 귀납법에 의해 모든 $A_N$은 정수이다. 또 급수에서 첫 항을 떼면
$$
r_N = B_N \cdot \frac{a_{N+1}}{B_{N+1}} + B_N \cdot \frac{r_{N+1}}{B_{N+1}}
$$
이므로
$$
b_{N+1} r_N = a_{N+1} + r_{N+1} \qquad (\ast)
$$
이다.

*$r_N = 0$일 때.* 항이 모두 $0$ 이상이므로, 급수의 합의 기호의 (4)의 (ii)에 의해 $r_N = 0$이면 $n \ge N + 1$에서의 부분합이 모두 $0$이고 따라서 항 $a_n/B_n$이 모두 $0$이다. 거꾸로 그 항이 모두 $0$이면 $r_N = 0$이다.

*$r_N = 1$일 때.* $r_N = 1$이면 $(\ast)$에 의해 $b_{N+1} = a_{N+1} + r_{N+1}$이다. $a_{N+1} \le b_{N+1} - 1$이고 $r_{N+1} \le 1$이므로 $a_{N+1} = b_{N+1} - 1$이고 $r_{N+1} = 1$이다. 귀납법에 의해 $N$번보다 뒤에서 $a_n = b_n - 1$이다. 거꾸로 $N$번보다 뒤에서 $a_n = b_n - 1$이면 (1)의 증명의 부등식이 등식이 되어 $k \ge N$에서
$$
\sum_{n=N+1}^{k} \frac{a_n}{B_n} = \frac{1}{B_N} - \frac{1}{B_k}
$$
이다. 그 합 $r_N/B_N$은 부분합 이상이므로 $r_N \ge 1 - \dfrac{B_N}{B_k} \ge 1 - \dfrac{B_N}{2^k} \ge 1 - \dfrac{B_N}{k}$이 $k \ge N$인 모든 자연수 $k$에서 성립한다($2^k \ge k$). [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $B_N/k$은 얼마든지 작아지므로 $r_N \ge 1$이고, (1)과 합하면 $r_N = 1$이다.

**(3)의 증명.** 그런 $N$에 대하여 (2)에 의해 $r_N$은 $0$이거나 $1$이다. $B_N x = A_N + r_N$은 정수이고 $B_N$은 자연수이므로 $x$는 유리수이다.

**(4)의 증명.** 먼저 다음을 보인다. *모든 자연수 $q$에 대하여 $q \mid B_N$인 $0$ 이상인 정수 $N$이 있다.* $q = 1$이면 $N = 0$이다. $q \ge 2$이면 [[prime-factorization-exists|소인수분해의 존재]]에 의해 $q = p_1 p_2 \cdots p_\ell$인 소수 $p_1, \dots, p_\ell$이 있다. $1 \le i \le \ell$에 대한 귀납법으로 $p_1 \cdots p_i \mid B_{N_i}$인 자연수 $N_i$가 있음을 보인다. $i = 1$이면 가정에 의해 $p_1 \mid b_n$인 자연수 $n$이 있고, $b_n \mid B_n$이므로 $N_1 = n$이면 된다. $N_i$가 있고 $i < \ell$이면 가정에 의해 $n > N_i$이고 $p_{i+1} \mid b_n$인 $n$이 있다. $n - 1 \ge N_i$이므로 $B_{N_i} \mid B_{n-1}$이고, 따라서 $p_1 \cdots p_i \cdot p_{i+1} \mid B_{n-1} b_n = B_n$이다. $N_{i+1} = n$으로 둔다.

이제 $x$가 유리수라 하자. $x = p/q$인 정수 $p$와 자연수 $q$가 있고, 위에 의해 $q \mid B_N$인 $N$이 있다. $B_N x$는 정수이므로 (2)에 의해 $r_N$도 정수이고, $0 \le r_N \le 1$이므로 $r_N = 0$이거나 $r_N = 1$이다. (2)에 의해 $N$번보다 뒤에서 언제나 $a_n = 0$이거나, $N$번보다 뒤에서 언제나 $a_n = b_n - 1$이다. 그러면 $M$을 $N$과 $1$ 가운데 큰 수로 둘 때 $a_n > 0$인 $n > M$이 없거나 $a_n < b_n - 1$인 $n > M$이 없다. 곧 (4)의 조건이 성립하지 않는다.

거꾸로 (4)의 조건이 성립하지 않으면, 어떤 자연수 $M$이 있어 $M$번보다 뒤에서 언제나 $a_n = 0$이거나, 어떤 자연수 $M$이 있어 $M$번보다 뒤에서 언제나 $a_n = b_n - 1$이다. (3)에 의해 $x$는 유리수이다.
:::

## 예시와 반례

:::example[e 의 급수]
$b_n = n + 1$로 두면 $B_n = (n + 1)!$입니다. 소수 $p$는 $n = p - 1,\ 2p - 1,\ 3p - 1, \dots$에서 $b_n$을 나누므로 (4)의 가정이 성립합니다. $a_0 = 2$이고 $n \ge 1$에서 $a_n = 1$이면
$$
x = 2 + \frac{1}{2!} + \frac{1}{3!} + \cdots = e
$$
입니다. $a_n = 1 > 0$이고 $n \ge 2$이면 $a_n = 1 < n = b_n - 1$이므로 $e$는 무리수입니다. [[irrationality-of-e|e 는 무리수이다]]의 (2)를 다시 얻었습니다.
:::

:::example[소수의 계승의 역수를 더한 수]
같은 $b_n = n + 1$에서 $a_0 = 0$으로 두고, $n + 1$이 소수이면 $a_n = 1$, 아니면 $a_n = 0$으로 둡니다. 그러면
$$
x = \frac{1}{2!} + \frac{1}{3!} + \frac{1}{5!} + \frac{1}{7!} + \cdots
$$
입니다. 얼마든지 큰 소수가 있으므로([[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (2)) $a_n > 0$인 $n$이 무한히 많고, $n \ge 2$이면 언제나 $a_n < b_n - 1$입니다. 따라서 $x$는 무리수입니다. 소수가 어떻게 흩어져 있는지는 몰라도 됩니다.
:::

:::example[숫자가 모두 가장 큰 급수]
$b_n = n + 1$, $a_0 = 0$, $a_n = n$이면 (2)에 의해 $r_0 = 1$입니다. 곧
$$
\frac{1}{2!} + \frac{2}{3!} + \frac{3}{4!} + \cdots = 1
$$
이고 이 합은 유리수입니다. (4)의 조건에서 $a_n < b_n - 1$인 $n$이 무한히 많다는 쪽을 뺄 수 없습니다.
:::

:::counterexample[십진법에서 1/9]
$b_n = 10$, $a_0 = 0$, $a_n = 1$이면 $x = 0.111\cdots = 1/9$로 유리수입니다. $a_n > 0$이고 $a_n < 9$인 번호가 모두 무한히 많지만, 소수 $3$이 어느 $b_n$도 나누지 않으므로 (4)를 쓸 수 없습니다. 이때 모든 $N$에서 $r_N = 1/9$이라 $0$도 $1$도 아닙니다.
:::

## 확인 질문

:::check[$b_n = n + 1$, $a_0 = 0$이고 $n$이 홀수이면 $a_n = n$, 짝수이면 $a_n = 0$이라 하자. $x$는 무리수인가?]
무리수입니다. $a_n > 0$인 홀수 $n$과 $a_n = 0 < n = b_n - 1$인 짝수 $n$이 모두 무한히 많기 때문입니다. 이 수는 $n$이 홀수일 때 $\dfrac{n}{(n+1)!} = \dfrac{1}{n!} - \dfrac{1}{(n+1)!}$이므로 $1 - \dfrac{1}{2!} + \dfrac{1}{3!} - \dfrac{1}{4!} + \cdots$, 곧 $1 - e^{-1}$입니다. $e$가 무리수이면 $e^{-1}$과 $1 - e^{-1}$도 무리수라는 것과 맞습니다.
:::

:::check[모든 $b_n$이 $2$이고 (3)의 두 경우가 아니면 $x$에 대하여 무엇을 말할 수 있는가?]
$x$가 분모가 $2$의 거듭제곱인 분수는 아니라는 것입니다. $x = p/2^N$이라면 $B_N = 2^N$이므로 $r_N$이 정수가 되어 (3)의 경우에 들기 때문입니다. 그래도 $x$는 유리수일 수 있습니다. $a_0 = 0$이고 $a_n$이 $1, 0, 1, 0, \dots$이면 $x = 2/3$입니다.
:::
