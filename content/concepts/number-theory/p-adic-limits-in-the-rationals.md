---
title: 유리수체 안의 p진 극한의 예
title_en: Examples of p-adic Limits in the Rational Numbers
aliases: [p진 극한, p진 등비급수, 두 거리에서 다른 극한, p-adic limits of rational sequences]
kind: proposition
field: number-theory
msc: ["11S99", "40A05"]
level: undergrad
summary: "p진 절댓값을 준 유리수체에서 p 의 거듭제곱의 수열은 0 으로 수렴하고, 1 부터 p 의 거듭제곱을 차례로 더한 합은 1/(1−p) 로 수렴한다. 같은 수열이 보통 절댓값과 p진 절댓값에서 서로 다른 유리수로 수렴할 수 있고, 두 극한은 미리 정한 아무 두 유리수로 잡을 수 있다. p 와 다른 소수의 절댓값에서는 p 의 거듭제곱의 수열이 수렴하지 않는다."
requires: [p-adic-absolute-value, absolute-value-on-a-field, continuity-of-field-operations, exponent-of-a-prime-in-a-rational-number, rational-numbers-field, convergence-in-metric-spaces, cauchy-sequence-in-metric-space, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, geometric-sequence-limit, limit-of-sequence, prime-number, factorial, comparison-with-null-sequence]
proof: full
sources:
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Analytic perspective 절, More fun with geometric series 소절의 Proposition 'Geometric series' 와 증명, tex/calculus/p-adic.tex:430–440; Problems 절의 연습문제, 685–693"
    checked: original
    note: "출처의 Proposition 은 p진 정수 x 가 |x| < 1 이면 등비급수가 1/(1−x) 로 수렴한다는 것이다. (2)는 유리수에서의 이 진술이다. 출처의 증명은 1 부터 xⁿ 까지의 합을 (1 − xⁿ)/(1 − x) 로 적는데, 항이 n + 1 개인 이 합의 분자는 1 − xⁿ⁺¹ 이다. 685줄부터의 연습문제는 보통 거리로 0 에, p진 거리로 2021 에 수렴하는 유리수의 수열을 찾으라는 것이고, (4)의 a = 2021, b = 0 인 경우이다. p = 3 일 때의 합 −1/2 이 Constructing 소절의 예(217–233줄)와 442줄에 있다. 보통 거리로 0 에, 7진으로 3 에 수렴하는 유리수의 수열을 만드는 확인 질문은 685줄부터의 연습문제와 같은 발상이다."
  - ref: stein-algebraic-number-theory
    loc: "14.3 Weak Approximation, Theorem 14.3.1 의 증명과 Example 14.3.3, p.154–155; 20장 Exercises, 연습문제 6, 9, p.209"
    checked: original
    note: "출처의 정리는 서로 동치가 아닌 자명하지 않은 절댓값 여럿에 대하여 원하는 원소들에 한꺼번에 가까운 원소가 있다는 것이고, 증명은 cʳ/(1 + cʳ) 이 한 절댓값에서는 1 로, 다른 절댓값에서는 0 으로 가는 것을 쓴다. (3)과 (4)는 유리수체의 보통 절댓값과 p진 절댓값에서 이것을 식으로 적은 것이다. Example 14.3.3 의 bᵣ 은 (4)에서 p = 2, a = 8, b = −1 로 둔 수열과 같다. 그 예의 b₆ 은 −56/55 로 인쇄되어 있고, 식대로 계산하면 −56/65 이다. 연습문제 6 은 7진, 11진, 보통 절댓값 셋에 대한 같은 종류의 문제이다. 연습문제 9 는 부호를 번갈아 붙인 계승의 급수가 N진수의 공간에서 수렴함을 보이라는 것이고, 예시 '계승의 수열'과 같은 대상을 다룬다."
  - ref: semmes-p-adic-numbers
    loc: "p.4, 식 (23); p.5, 식 (35)–(37); p.6, 식 (38) 앞의 두 문단"
    checked: original
    note: "식 (23)은 유리수의 수열의 p진 수렴의 정의이고, 식 (35), (36)은 p진수에서 등비합의 등식이다. 이 항목의 (2)의 증명도 같은 등식을 쓴다. 식 (37)은 |x|_p < 1 일 때의 등비급수의 합이고 (2)와 같은 진술이다. p.6 은 정수 w 에 대하여 1/(1 − pw) 가 정수의 수열의 p진 극한이라고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이고, $|\cdot|_p$는 [[p-adic-absolute-value|p진 절댓값]], $|\cdot|_{\infty}$는 [[rational-numbers-field|유리수체]] $\mathbb{Q}$의 보통 절댓값([[absolute-value-on-a-field|체 위의 절댓값]]의 (4))이다. $\mathbb{Q}$의 수열이 "$p$진으로 수렴한다"는 것은 $|\cdot|_p$로 수렴한다는 뜻이고, "보통 거리로 수렴한다"는 것은 $|\cdot|_{\infty}$로 수렴한다는 뜻이다. 유리수의 수열이 보통 거리로 유리수 $q$에 수렴하는 것은 정확히 실수열로서 $q$로 수렴할 때이다. 합의 기호 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고 $R_p$, $p^k R_p$는 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (7)의 것이다.

1. ($p$진 수렴의 판정)
   - (i) 유리수의 수열 $(x_n)$이 $p$진으로 유리수 $x$에 수렴하는 것은 정확히, 모든 자연수 $k$에 대하여 자연수 $M$이 있어 $n \ge M$인 모든 자연수 $n$에서 $x_n - x \in p^k R_p$일 때이다. 모든 $x_n$과 $x$가 정수이면 마지막 조건은 $x_n \equiv x \pmod{p^k}$이다.
   - (ii) $n$번째 항이 $p^n$인 수열은 $p$진으로 $0$에 수렴한다.
2. (등비급수) $c$가 $|c|_p < 1$인 유리수이면 $c \ne 1$이고, $n$번째 항이 $\sum_{k=0}^{n} c^k$인 수열은 $p$진으로 $1/(1 - c)$에 수렴한다. 특히 $n$번째 항이 $\sum_{k=0}^{n} p^k$인 수열은 $p$진으로 $1/(1 - p)$에 수렴한다.
3. (두 거리에서 $0$과 $1$로 갈라지는 수열) $n$번째 항이 $\dfrac{p^n}{1 + p^n}$인 수열은 $p$진으로 $0$에, 보통 거리로 $1$에 수렴한다. $n$번째 항이 $\dfrac{1}{1 + p^n}$인 수열은 $p$진으로 $1$에, 보통 거리로 $0$에 수렴한다.
4. (두 극한을 마음대로) $a$, $b$가 유리수이면 $n$번째 항이
   $$
   \frac{a}{1 + p^n} + \frac{b\,p^n}{1 + p^n}
   $$
   인 수열은 $p$진으로 $a$에, 보통 거리로 $b$에 수렴한다.
5. (다른 소수) $\ell$이 $p$와 다른 소수이면 $n$번째 항이 $p^n$인 수열은 $\ell$진으로 코시 수열이 아니고, 따라서 $\ell$진으로 수렴하지 않는다. 이 수열은 보통 거리로도 수렴하지 않는다.
:::

:::english
Let $p$ be a prime, $|\cdot|_p$ the $p$-adic absolute value, and $|\cdot|_{\infty}$ the usual absolute value of the field $\mathbb{Q}$ of rational numbers. A sequence in $\mathbb{Q}$ "converges $p$-adically" if it converges with respect to $|\cdot|_p$, and "converges in the usual metric" if it converges with respect to $|\cdot|_{\infty}$. A sequence of rational numbers converges to a rational number $q$ in the usual metric if and only if it converges to $q$ as a real sequence. The symbol $\sum$ denotes finite sums in a ring, and $R_p$, $p^k R_p$ are the sets in (7) of the item on the exponent of a prime in a rational number.

1. (Criterion for $p$-adic convergence)
   - (i) A sequence $(x_n)$ of rational numbers converges $p$-adically to a rational number $x$ if and only if for every natural number $k$ there is a natural number $M$ such that $x_n - x \in p^k R_p$ for all natural numbers $n \ge M$. If all $x_n$ and $x$ are integers, the last condition is $x_n \equiv x \pmod{p^k}$.
   - (ii) The sequence with $n$th term $p^n$ converges $p$-adically to $0$.
2. (Geometric series) If $c$ is a rational number with $|c|_p < 1$, then $c \ne 1$ and the sequence with $n$th term $\sum_{k=0}^{n} c^k$ converges $p$-adically to $1/(1 - c)$. In particular the sequence with $n$th term $\sum_{k=0}^{n} p^k$ converges $p$-adically to $1/(1 - p)$.
3. (Sequences splitting into $0$ and $1$ in the two metrics) The sequence with $n$th term $\frac{p^n}{1 + p^n}$ converges $p$-adically to $0$ and in the usual metric to $1$. The sequence with $n$th term $\frac{1}{1 + p^n}$ converges $p$-adically to $1$ and in the usual metric to $0$.
4. (Prescribing both limits) If $a$ and $b$ are rational numbers, the sequence with $n$th term $\frac{a}{1 + p^n} + \frac{b\,p^n}{1 + p^n}$ converges $p$-adically to $a$ and in the usual metric to $b$.
5. (Another prime) If $\ell$ is a prime different from $p$, the sequence with $n$th term $p^n$ is not a Cauchy sequence $\ell$-adically, and therefore does not converge $\ell$-adically. It does not converge in the usual metric either.
:::

## 직관

$p$진 거리로 $0$에 가깝다는 것은 $p$의 큰 거듭제곱으로 나누어떨어진다는 뜻입니다. 그래서 보통 거리로는 한없이 커지는 $p, p^2, p^3, \dots$이 $p$진으로는 $0$으로 갑니다.

이것을 받아들이면 $1 + p + p^2 + \cdots$의 $p$진 극한도 이상하지 않습니다. 부분합에 $1 - p$를 곱하면 $1 - p^{n+1}$이 되고, $p$진으로 $p^{n+1}$은 사라집니다. 실수의 등비급수와 계산은 완전히 같고, 공비가 "작다"는 말의 뜻만 바뀌었습니다.

두 거리는 서로 거의 간섭하지 않습니다. $1/(1 + p^n)$에서 $p^n$이 보통 거리로는 $1$을 압도하고 $p$진으로는 $1$에 묻힙니다. 이 수열을 스위치처럼 쓰면 한 수열이 두 거리에서 각각 원하는 유리수로 가게 만들 수 있습니다. 어떤 수열의 "극한"을 말할 때 어느 절댓값을 쓰는지 밝혀야 하는 까닭입니다.

## 증명

:::idea
$p^n$이 $p$진으로 $0$에 간다는 것 하나에서 출발해, 나머지는 절댓값이 주어진 체의 극한의 사칙연산으로 얻습니다.
:::

:::hint
$(1 - c)\sum_{k=0}^{n} c^k = 1 - c^{n+1}$입니다.
:::

:::hint
(5)에서는 이웃한 두 항의 차 $p^{n+1} - p^n = p^n(p - 1)$의 $\ell$진 절댓값을 계산해 봅니다.
:::

:::proof
진술 첫 문단의 보통 거리에 관한 문장은, 두 뜻의 수렴이 모두 "모든 양의 실수 $\varepsilon$에 대하여 어느 번호부터 $|x_n - q| < \varepsilon$"이라는 조건이라는 것에서 나온다([[convergence-in-metric-spaces|거리공간의 수렴]]의 (1), [[limit-of-sequence|수열의 극한]]).

**(1).** (i) [[p-adic-absolute-value|p진 절댓값]]의 (4)의 (i)에 의해 $x_n - x \in p^k R_p$인 것은 $|x_n - x|_p \le p^{-k}$인 것이다. $(x_n)$이 $x$로 수렴하면 $\varepsilon = p^{-k}$로 두어 $M$을 얻는다. 거꾸로 진술의 조건이 성립한다고 하고 $\varepsilon$을 양의 실수라 하자. $p \ge 2$이므로 $0 < 1/p < 1$이고, [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $p^{-k} = (1/p)^k < \varepsilon$인 자연수 $k$가 있다. 이 $k$에 대한 $M$을 잡으면 $n \ge M$일 때 $|x_n - x|_p \le p^{-k} < \varepsilon$이다. 모두 정수이면 [[p-adic-absolute-value|p진 절댓값]]의 (5)에 의해 $|x_n - x|_p \le p^{-k}$인 것은 $x_n \equiv x \pmod{p^k}$인 것이다.

(ii) $|p|_p = 1/p < 1$이므로 [[continuity-of-field-operations|절댓값과 극한]]의 (5)에 의해 $p^n$은 $p$진으로 $0$에 수렴한다.

**(2).** $|1|_p = 1$이므로 $c \ne 1$이고 $1 - c \ne 0$이다. $S_n = \sum_{k=0}^{n} c^k$라 하면 [[finite-products-in-a-commutative-ring|가환환의 거듭제곱]]의 (11)의 (i)을 $q = n + 1$로 써서 $(c - 1)S_n = c^{n+1} - 1$, 곧
$$
S_n = \frac{1}{1 - c} - \frac{c}{1 - c}\,c^n
$$
이다. [[continuity-of-field-operations|절댓값과 극한]]의 (5)에 의해 $c^n$은 $p$진으로 $0$에 수렴하므로, 같은 항목의 (2)에 의해 $S_n$은 $1/(1 - c)$에 수렴한다. $|p|_p < 1$이므로 $c = p$로 둘 수 있다.

**(3).** $1 + p^n > 0$이므로 두 수열은 정해진다. $p$진으로 $1 + p^n$은 $1$에 수렴하고 $0$이 아니므로, [[continuity-of-field-operations|절댓값과 극한]]의 (3)의 (ii)에 의해 $1/(1 + p^n)$은 $1^{-1} = 1$에 수렴한다. 같은 항목의 (2)에 의해 $p^n/(1 + p^n)$은 $0 \cdot 1 = 0$에 수렴한다.

보통 거리로는 $0 < 1/(1 + p^n) < 1/p^n = (1/p)^n$이고 오른쪽이 $0$으로 수렴하므로([[geometric-sequence-limit|등비수열의 극한]]의 (1)) $1/(1 + p^n)$은 $0$으로 수렴한다([[comparison-with-null-sequence|0 으로 가는 수열과의 비교]]의 (3)). 또 $p^n/(1 + p^n) = 1 - 1/(1 + p^n)$은 $1$로 수렴한다.

**(4).** 주어진 항은 $a \cdot \dfrac{1}{1 + p^n} + b \cdot \dfrac{p^n}{1 + p^n}$이다. (3)과 [[continuity-of-field-operations|절댓값과 극한]]의 (2)를 $|\cdot|_p$에 쓰면 $p$진 극한은 $a \cdot 1 + b \cdot 0 = a$이고, $|\cdot|_{\infty}$에 쓰면 보통 거리의 극한은 $a \cdot 0 + b \cdot 1 = b$이다.

**(5).** [[p-adic-absolute-value|p진 절댓값]]의 (2)의 (i)에 의해 모든 자연수 $n$에서 $|p^n|_{\ell} = 1$이므로
$$
\begin{aligned}
|p^{n+1} - p^n|_{\ell} &= |p^n|_{\ell}\,|p - 1|_{\ell} \\
&= |p - 1|_{\ell}
\end{aligned}
$$
이다. $p \ge 2$이므로 $p - 1 \ne 0$이고, $\varepsilon = |p - 1|_{\ell}$은 $n$에 따르지 않는 양수이다. 어떤 $M$을 잡아도 $n = M + 1$, $k = M$에서 두 항의 거리가 $\varepsilon$이므로 이 수열은 $\ell$진 코시 수열이 아니다([[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]의 (1)). 수렴하는 수열은 코시 수열이므로(같은 항목의 (3)) $\ell$진으로 수렴하지 않는다. 보통 거리에서는 $p > 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (3)에 의해 $p^n$이 발산한다.
:::

## 예시와 반례

:::example[2의 거듭제곱의 합과 −1]
$p = 2$이면 (2)의 극한은 $1/(1 - 2) = -1$입니다. 부분합 $1 + 2 + \cdots + 2^n = 2^{n+1} - 1$과 $-1$의 차는 $2^{n+1}$이므로, 부분합과 $-1$의 $2$진 거리는 $2^{-(n+1)}$입니다. 양의 정수만 더했는데 극한이 음수인 것은 모순이 아닙니다. $p$진 절댓값은 순서와 맞물려 있지 않기 때문입니다.
:::

:::example[계승의 수열]
$n$번째 항이 $n!$인 수열은 모든 소수 $p$에서 $p$진으로 $0$에 수렴합니다. $n \ge p^k$이면 $p^k$는 $1$부터 $n$까지의 정수 가운데 하나이므로 $p^k \mid n!$이고([[factorial|계승]]의 (2)), (1)의 (i)을 쓰면 됩니다. 이처럼 모든 소수에서 한꺼번에 $0$으로 가는 정수열도 보통 거리로는 발산할 수 있습니다.
:::

:::counterexample[보통 거리로만 0으로 가는 수열]
$n$번째 항이 $1/n$인 수열은 보통 거리로 $0$에 수렴하지만 어느 소수 $p$에서도 $p$진으로 수렴하지 않습니다. 수렴하는 수열은 유계인데, $n = p^k$에서 $|1/n|_p = p^k$이므로 유계가 아니기 때문입니다.
:::

:::counterexample[공비의 절댓값이 1인 등비급수]
(2)에서 $|c|_p < 1$이라는 가정은 뺄 수 없습니다. $p = 3$, $c = 2$이면 부분합은 $S_n = 2^{n+1} - 1$이고 $|S_{n+1} - S_n|_3 = |2^{n+2} - 2^{n+1}|_3 = |2^{n+1}|_3 = 1$이므로 $3$진 코시 수열이 아닙니다. 같은 부분합이 $2$진으로는 $-1$에 수렴합니다.
:::

## 확인 질문

:::check[$n$번째 항이 $\sum_{k=0}^{n} 5^k$인 수열의 $5$진 극한을 구하고, 그 극한과 $n$번째 항 사이의 $5$진 거리를 계산해 봅시다.]
극한은 $1/(1 - 5) = -1/4$입니다. 부분합은 $(5^{n+1} - 1)/4$이므로 차는 $5^{n+1}/4$이고, $5 \nmid 4$이므로 $5$진 거리는 $5^{-(n+1)}$입니다.
:::

:::check[보통 거리로 $0$에, $7$진으로 $3$에 수렴하는 유리수의 수열을 하나 만들어 봅시다.]
(4)를 $p = 7$, $a = 3$, $b = 0$으로 쓰면 $n$번째 항이 $3/(1 + 7^n)$인 수열이 그런 수열입니다. $3 - 3/(1 + 7^n) = 3 \cdot 7^n/(1 + 7^n)$의 $7$진 절댓값은 $7^{-n}$입니다.
:::
