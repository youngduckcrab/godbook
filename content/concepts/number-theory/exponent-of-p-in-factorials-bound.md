---
title: n! 의 p진 크기
title_en: The p-adic Size of n!
aliases: [계승의 p진 절댓값, 계승에서 p의 지수의 위 어림, p-adic absolute value of n factorial, bound for the exponent of p in n factorial]
kind: lemma
field: number-theory
msc: ["11B65", "11S80"]
level: undergrad
summary: "소수 p 와 자연수 n 에 대하여 n! 에서 p 의 지수에 p − 1 을 곱한 것은 n − 1 이하이고, n 이 p 의 거듭제곱이면 등호가 성립한다. 그래서 1/n! 의 p진 절댓값은 p 의 (n−1)/(p−1) 제곱 이하이고, 1/n 의 p진 절댓값은 n 이하이다."
requires: [legendre-formula-for-factorials, sum-of-two-squares-theorem, exponent-of-a-prime-in-a-rational-number, p-adic-absolute-value, absolute-value-on-a-field, prime-number, prime-power-divisors, factorial, real-power, power-of-a-real-number, order-properties-of-reals, floor-function, finite-sum-of-reals, geometric-series]
proof: full
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 阶乘取模 (factorial.md), 幂次的计算 절의 Legendre 公式와 그 증명, factorial.md:297–343
    checked: original
    note: "출처는 양의 정수 n 에 대하여 ν_p(n!) = (n − S_p(n))/(p − 1) 을 진술한다(factorial.md:301–308). S_p(n) 은 n 을 p 진법으로 쓴 자릿수의 합이다. 자연수 n 에서 S_p(n) ≥ 1 이므로 이 항목의 (1)이 나오고, n = p^m 이면 S_p(n) = 1 이므로 (2)의 등호가 나온다. 이 항목은 자릿수의 합을 쓰지 않고 르장드르 공식 항목의 (2), (3)에서 바로 얻는다. 출처의 증명에 나오는 합 Σ_{i=1}^k p^{k−i} = (p^k − 1)/(p − 1)(factorial.md:334–343)은 이 항목의 (2)의 계산과 같다. 출처는 특히 ν_2(n!) = n − S_2(n) 이라고 적는다. 예시 '2진 크기와 8!'의 지수 7 = 8 − 1 이 그 한 경우이다."
  - ref: mathlib4-prime-estimates
    loc: Mathlib/Data/Nat/Choose/Factorization.lean 의 sub_one_mul_factorization_factorial (Factorization.lean:61–67), factorization_factorial_le_div_pred (Factorization.lean:96–99)
    checked: original
    note: "앞의 정리는 p − 1 과 n! 에서 p 의 지수의 곱이 n 에서 p 진법의 자릿수의 합을 뺀 것이라고 진술하고, 이 항목의 (1), (2)와 겹친다. 뒤의 정리는 지수가 n 을 p − 1 로 나눈 몫 이하라는 것으로, (1)보다 약한 어림이다."
  - ref: caruso-p-adic-computations
    loc: "3.2.2절 Everyday life examples revisited, Polynomial evaluation and interpolation 문단, Proposition 3.26 (Legendre's formula), p.64"
    checked: original
    note: "출처는 val_p(n!) = ⌊n/p⌋ + ⌊n/p²⌋ + ⋯ 를 진술하고 증명을 'Exercise.' 로 남긴다. 이어서 이 공식에서 지수의 아래 어림을 이끌어 행렬식의 p진 크기를 재는 데 쓴다. 이 항목은 같은 공식에서 위 어림을 이끈다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이고 $n$은 자연수이다. $n!$은 [[factorial|계승]]이고, 자연수에서 $p$의 지수는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것이다. $|\cdot|_p$는 [[p-adic-absolute-value|p진 절댓값]]이고, 밑이 $p$이고 지수가 실수인 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이다. $n!$에서 $p$의 지수를 $e$라 하자.

1. (지수의 위 어림) $(p - 1)e \le n - 1$이다.
2. ($p$의 거듭제곱에서는 등호) $m$이 $0$ 이상인 정수이고 $n = p^m$이면 $(p - 1)e = n - 1$, 곧
   $$
   e = \frac{p^m - 1}{p - 1}
   $$
   이다.
3. (계승의 역수의 크기)
   $$
   \left|\frac{1}{n!}\right|_p = p^e \le p^{(n - 1)/(p - 1)}
   $$
   이고, $n$이 (2)의 꼴이면 등호가 성립한다.
4. (자연수의 역수의 크기) $\left|\dfrac{1}{n}\right|_p \le n$이다.
:::

:::english
Let $p$ be a prime and $n$ a natural number. Here $n!$ is the factorial, and the exponent of $p$ in a natural number is that of the first paragraph of the sum of two squares theorem. $|\cdot|_p$ is the $p$-adic absolute value, and powers with base $p$ and real exponent are the real powers of positive numbers. Let $e$ be the exponent of $p$ in $n!$.

1. (Upper bound for the exponent) $(p - 1)e \le n - 1$.
2. (Equality at powers of $p$) If $m$ is an integer with $m \ge 0$ and $n = p^m$, then $(p - 1)e = n - 1$, that is,
   $$
   e = \frac{p^m - 1}{p - 1}.
   $$
3. (Size of the reciprocal of a factorial)
   $$
   \left|\frac{1}{n!}\right|_p = p^e \le p^{(n - 1)/(p - 1)},
   $$
   with equality if $n$ is of the form in (2).
4. (Size of the reciprocal of a natural number) $\left|\dfrac{1}{n}\right|_p \le n$.
:::

## 직관

보통 절댓값으로는 $1/n!$이 아주 빨리 작아집니다. $p$진 절댓값으로는 반대입니다. $n$이 크면 $n!$에는 $p$의 배수가 많이 곱해져 있으므로 $n!$은 $p$진으로 작고, 그 역수는 큽니다. 이 항목은 얼마나 커질 수 있는지를 잽니다.

$1$부터 $n$까지의 수 가운데 $p$의 배수가 약 $n/p$개, $p^2$의 배수가 약 $n/p^2$개이고, 이것을 모두 더하면 $n/(p - 1)$쯤 됩니다. (1)은 이 값에 조금 못 미친다는 것이고, (2)는 $n$이 $p$의 거듭제곱일 때 바닥에서 버려지는 것이 하나도 없어 어림이 정확해진다는 것입니다.

(3)과 (4)를 견주어 보면 $1/n!$과 $1/n$이 다르다는 것이 보입니다. $1/n$의 $p$진 크기는 아무리 커도 $n$입니다. $1/n!$의 $p$진 크기는 $n$이 $p$의 거듭제곱일 때 $p$의 $(n - 1)/(p - 1)$제곱이나 됩니다. 그래서 $1/n!$을 계수로 갖는 급수를 $p$진으로 더하려면 변수의 크기가 그만큼 작아야 합니다.

## 증명

:::idea
[[legendre-formula-for-factorials|르장드르 공식]]이 주는 $e < n/(p - 1)$에서 양변이 정수가 되게 $p - 1$을 곱하면 "작다"가 "$1$ 이상 작다"로 바뀐다. $n = p^m$이면 르장드르 공식의 바닥이 모두 정수에서 계산되어 등비합이 된다.
:::

:::hint
두 정수 $a$, $b$가 $a < b$이면 $a \le b - 1$이다.
:::

:::hint
$1 \le i \le m$이면 $p^m/p^i$는 정수이다.
:::

:::proof
$p \ge 2$이므로 $p - 1$은 자연수이다([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)).

**(1).** [[legendre-formula-for-factorials|르장드르 공식]]의 (3)에 의해 $e < n/(p - 1)$이다. $p - 1 > 0$이므로 $(p - 1)e < n$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (i)). 양변은 정수이므로 [[prime-number|소수]]의 (Z1)에 의해 $(p - 1)e + 1 \le n$이다.

**(2).** $m = 0$이면 $n = 1$이고 $n! = 1$이므로 $e = 0$이다. 이때 $(p - 1)e = 0 = n - 1$이다.

$m \ge 1$이라 하자. $n = p^m < p^{m+1}$이므로([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)) [[legendre-formula-for-factorials|르장드르 공식]]의 (2)를 $L = m$으로 쓸 수 있다. $1 \le i \le m$이면 $n/p^i = p^{m-i}$는 정수이므로 [[floor-function|바닥 함수]]의 (3)에 의해 그 바닥은 자기 자신이다. 따라서
$$
e = \sum_{i=1}^{m} p^{m-i}
$$
이다. $u = 1/p$로 두면 $u \ne 1$이고 $p^{m-i} = p^{m-1}u^{i-1}$이므로, 이 합은 첫째 항이 $p^{m-1}$이고 공비가 $u$인 등비급수의 $m$번째 부분합이다([[finite-sum-of-reals|실수의 유한 합]]의 (1)). [[geometric-series|등비급수]]의 (1)에 의해
$$
\begin{aligned}
e &= \frac{p^{m-1}(1 - u^m)}{1 - u} \\
&= \frac{p^m(1 - u^m)}{p(1 - u)} \\
&= \frac{p^m - 1}{p - 1}
\end{aligned}
$$
이다. 마지막 등호는 $pu = 1$과 $p^m u^m = (pu)^m = 1$에서 나온다([[power-of-a-real-number|실수의 거듭제곱]]). 양변에 $p - 1$을 곱하면 $(p - 1)e = n - 1$이다.

**(3).** 자연수 $n!$에서 $p$의 지수와 유리수 $n!$에서 $p$의 지수는 같으므로([[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (1)의 (ii)) 정의에 의해 $|n!|_p = p^{-e}$이다. [[absolute-value-on-a-field|체 위의 절댓값]]의 (1)의 (ii)에 의해 $|1/n!|_p = (p^{-e})^{-1} = p^e$이다. (1)을 $p - 1 > 0$으로 나누면 $e \le (n - 1)/(p - 1)$이다. $1 < p$이므로 [[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)에 의해 $p^e \le p^{(n-1)/(p-1)}$이다. $n$이 (2)의 꼴이면 $e = (n - 1)/(p - 1)$이므로 두 수가 같다.

**(4).** [[p-adic-absolute-value|p진 절댓값]]의 (3)의 (iv)에 의해 $0 < 1/n \le |n|_p$이다. 역수를 취하면 $|1/n|_p = |n|_p^{-1} \le n$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii), 두 수가 같으면 분명하다).
:::

## 예시와 반례

:::example[2진 크기와 8!]
$p = 2$, $n = 8 = 2^3$이라 합시다. $8! = 40320 = 2^7 \cdot 315$이므로 $e = 7$이고, (2)가 말하는 $(2^3 - 1)/(2 - 1) = 7$과 같습니다. 따라서 $|1/8!|_2 = 2^7 = 128$입니다. 같은 $n$에서 $|1/8|_2 = 8$이고 이것은 (4)의 등호가 성립하는 경우입니다.
:::

:::example[3진 크기와 10!]
$p = 3$, $n = 10$이라 합시다. $1$부터 $10$까지에서 $3$의 배수는 $3, 6, 9$이고 $9$에는 $3$이 두 번 들어 있으므로 $e = 4$입니다. $(p - 1)e = 8$이고 $n - 1 = 9$이므로 (1)의 부등식은 성립하지만 등호는 아닙니다. (3)은 $|1/10!|_3 = 3^4$이 $3^{9/2}$ 이하라고 말합니다. 오른쪽의 지수가 정수가 아니어서 실수 지수의 거듭제곱이 필요합니다.
:::

:::counterexample[(1)을 n = 0 으로 넓힐 수 없는 까닭]
$0! = 1$로 두면 $0!$에서 $p$의 지수는 $0$입니다. $n = 0$에서 (1)의 부등식은 $0 \le -1$이 되어 거짓입니다. 급수에서 $n = 0$인 항은 (1)로 어림하지 않고 따로 다루어야 합니다.
:::

:::counterexample[계승의 역수에서는 (4)의 어림이 깨지는 예]
(4)의 $n$을 $n!$로 바꾸면 $|1/n!|_p \le n!$이라는 맞는 말이 되지만, $|1/n!|_p \le n$은 일반적으로 거짓입니다. $p = 2$, $n = 4$이면 $4! = 2^3 \cdot 3$이므로 $|1/4!|_2 = 8 > 4$입니다.
:::

## 확인 질문

:::check[$p = 5$, $n = 25$일 때 $25!$에서 $5$의 지수와 $|1/25!|_5$를 구해 봅시다.]
$25 = 5^2$이므로 (2)에 의해 지수는 $(25 - 1)/(5 - 1) = 6$입니다. 실제로 $5, 10, 15, 20$에서 하나씩, $25$에서 둘이 나옵니다. (3)에 의해 $|1/25!|_5 = 5^6 = 15625$입니다.
:::

:::check[$p = 2$이고 $x$가 $|x|_2 = 1/2$인 유리수일 때, $n = 2^m$에서 $|x^n/n!|_2$는 얼마입니까?]
(2)에 의해 $n!$에서 $2$의 지수는 $n - 1$이므로 (3)에 의해 $|1/n!|_2 = 2^{n-1}$입니다. $|x^n|_2 = 2^{-n}$이므로 곱은 $1/2$입니다. $m$이 아무리 커도 이 값은 $1/2$입니다. 그래서 이 $x$에서는 $n$번째 항이 $x^n/n!$인 수열이 $2$진으로 $0$에 수렴하지 않습니다.
:::
