---
title: 네 제곱수를 세는 예
title_en: Examples of Counting Four Squares
aliases: [작은 수의 r₄(n), 세 제곱수의 합이 아닌 수, "examples of the four-square theorem"]
kind: theorem
field: number-theory
msc: ["11E25"]
level: undergrad
summary: "네 제곱수의 합으로 쓰는 방법의 수를 작은 n 에서 손으로 세어 공식과 맞춰 본다. 2 의 거듭제곱은 방법이 24가지뿐이고, 8 로 나눈 나머지가 7 인 수는 세 제곱수로는 쓸 수 없으며, 4 로 나눈 나머지가 3 인 수는 두 제곱수로 쓸 수 없다."
requires: [theta-function-on-upper-half-plane, jacobi-four-square-theorem, divisor-power-sums, divisor-functions, divisor-pairs, even-and-odd, congruence-modulo-n, congruence-arithmetic]
proof: full
sources:
  - ref: eastwood-moore-four-squares
    loc: "1절, p.2; 8절 Corollary 2 의 증명, p.15"
    checked: original
    note: "출처는 (θ(q))⁴ = 1 + 8(q + 3q² + 4q³ + 3q⁴ + 6q⁵ + 12q⁶ + 8q⁷ + 3q⁸ + 13q⁹ + ⋯) 을 적는다. (1)의 표의 n = 1 부터 9 까지의 값과 같다. 출처의 항등식 2(a² + b² + c² + d²) = (a + b)² + (a − b)² + (c + d)² + (c − d)² 은 예시 '홀수의 두 배' 에서 쓴다. 출처는 이 항등식 때문에 라그랑주의 정리를 홀수에서만 보이면 충분하다고 말한다. p.15 에는 θ⁴ 의 전개 1 + 8q + 24q² + 32q³ + ⋯ 이 다시 나온다."
  - ref: cohen-introduction-modular-forms
    loc: "6.3절, Exercise 6.6 의 2, pp.45–46"
    checked: original
    note: "공식 r₄(n) = 8(σ₁(n) − 4σ₁(n/4)) 의 근거이다."
  - ref: mathlib4-modular-forms
    loc: "Nat.sum_four_squares_of_two_mul_sum_four_squares, Mathlib/NumberTheory/SumFourSquares.lean:86–109"
    checked: original
    note: "2m 이 네 제곱수의 합이면 m 도 그렇다는 보조정리이다. 홀짝이 같은 것끼리 둘씩 짝지어 (a − b)/2, (a + b)/2 를 만든다. 예시 '홀수의 두 배'의 항등식을 거꾸로 쓴 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$s$가 자연수, $n$이 $0$ 이상인 정수일 때 $r_s(n)$은 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 것, 곧 $x_1^2 + \cdots + x_s^2 = n$인 정수의 열 $(x_1, \dots, x_s)$의 개수이다. 약수의 합 $\sigma_1(n)$은 [[divisor-power-sums|약수의 거듭제곱의 합]]과 [[divisor-functions|약수의 개수와 합]], 합동은 [[congruence-modulo-n|합동]]의 것이다. 정수 $n$이 정수 $s$개의 제곱의 합이라는 것은 $n = x_1^2 + \cdots + x_s^2$인 정수 $x_1, \dots, x_s$가 있다는 뜻이다.

다음이 성립한다.

1. (작은 수) $r_4(n)$의 값은 다음과 같다.

   | $n$ | $1$ | $2$ | $3$ | $4$ |
   |---|---|---|---|---|
   | $r_4(n)$ | $8$ | $24$ | $32$ | $24$ |

   | $n$ | $5$ | $6$ | $7$ | $8$ |
   |---|---|---|---|---|
   | $r_4(n)$ | $48$ | $96$ | $64$ | $24$ |

   | $n$ | $9$ | $10$ | $11$ | $12$ |
   |---|---|---|---|---|
   | $r_4(n)$ | $104$ | $144$ | $96$ | $96$ |
2. ($2$를 곱하기) $n$이 홀수인 자연수이면 $r_4(2n) = 3\,r_4(n)$이다. $n$이 짝수인 자연수이면 $r_4(2n) = r_4(n)$이다.
3. (방법이 가장 적은 수) 자연수 $n$에 대하여 $r_4(n) = 8$인 것은 정확히 $n = 1$일 때이고, $r_4(n) = 24$인 것은 정확히 $n = 2^s$인 자연수 $s$가 있을 때이다. 그 밖의 자연수에서는 $r_4(n) \ge 32$이다.
4. ($8$의 배수) $n$이 $8$의 배수인 자연수이고 정수 $x_1$, $x_2$, $x_3$, $x_4$가 $x_1^2 + x_2^2 + x_3^2 + x_4^2 = n$이면 네 수는 모두 짝수이다.
5. (세 제곱수로는 모자란 수) $n \equiv 7 \pmod 8$인 자연수 $n$은 정수 세 개의 제곱의 합이 아니다. 그러므로 $x_1^2 + x_2^2 + x_3^2 + x_4^2 = n$인 정수 $x_1$, $x_2$, $x_3$, $x_4$는 모두 $0$이 아니다.
6. (두 제곱수로는 모자란 수) $n \equiv 3 \pmod 4$인 자연수 $n$은 정수 두 개의 제곱의 합이 아니다. 그래도 $r_4(n) = 8\,\sigma_1(n) \ge 8(n + 1)$이다.
:::

:::english
For a natural number $s$ and an integer $n \ge 0$, $r_s(n)$ is as in its entry, that is, the number of sequences $(x_1, \dots, x_s)$ of integers with $x_1^2 + \cdots + x_s^2 = n$. The sum of divisors $\sigma_1(n)$ and congruence are as in their entries. To say that an integer $n$ is a sum of $s$ squares of integers means that there are integers $x_1, \dots, x_s$ with $n = x_1^2 + \cdots + x_s^2$.

The following hold.

(1) (Small numbers) For $n = 1, 2, \dots, 12$ the values of $r_4(n)$ are, in order, $8$, $24$, $32$, $24$, $48$, $96$, $64$, $24$, $104$, $144$, $96$, $96$.

(2) (Multiplying by $2$) If $n$ is an odd natural number, then $r_4(2n) = 3\,r_4(n)$. If $n$ is an even natural number, then $r_4(2n) = r_4(n)$.

(3) (Numbers with the fewest ways) For a natural number $n$, $r_4(n) = 8$ exactly when $n = 1$, and $r_4(n) = 24$ exactly when $n = 2^s$ for some natural number $s$. For every other natural number, $r_4(n) \ge 32$.

(4) (Multiples of $8$) If $n$ is a natural number divisible by $8$ and $x_1$, $x_2$, $x_3$, $x_4$ are integers with $x_1^2 + x_2^2 + x_3^2 + x_4^2 = n$, then all four are even.

(5) (Numbers for which three squares are not enough) A natural number $n$ with $n \equiv 7 \pmod 8$ is not a sum of three squares of integers. Hence, if $x_1$, $x_2$, $x_3$, $x_4$ are integers with $x_1^2 + x_2^2 + x_3^2 + x_4^2 = n$, none of them is $0$.

(6) (Numbers for which two squares are not enough) A natural number $n$ with $n \equiv 3 \pmod 4$ is not a sum of two squares of integers. Still, $r_4(n) = 8\,\sigma_1(n) \ge 8(n + 1)$.
:::

## 직관

야코비의 공식은 모든 자연수에 대해 방법의 개수를 알려 주지만, 방법을 하나 찾아 주지는 않습니다. 작은 수에서 직접 찾아 세어 보면 공식이 무엇을 세는지 분명해집니다. 순서와 부호를 모두 구별하므로, 크기만 보면 하나인 방법도 여러 가지로 세어집니다. 예를 들어 $7 = 4 + 1 + 1 + 1$은 크기로는 하나뿐이지만 $2$가 놓일 자리 $4$가지와 부호 $16$가지를 곱해 $64$가지입니다.

개수는 $n$이 커진다고 꾸준히 늘지 않습니다. $1$보다 큰 홀수 $n$에서는 $8(n + 1)$ 이상으로 커지지만, 홀수에 $2$를 거듭 곱하면 처음 한 번만 $3$배가 되고 그다음에는 그대로입니다. 그래서 $2$의 거듭제곱은 아무리 커도 방법이 $24$가지뿐입니다. (4)가 그 까닭을 보여 줍니다. 큰 $2$의 거듭제곱을 이루는 네 수는 모두 짝수라, 절반으로 줄이면 더 작은 수의 방법이 됩니다.

제곱수의 개수를 네 개보다 줄이면 사정이 달라집니다. 정수 두 개의 제곱의 합인 자연수는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]가 소인수분해로 판정합니다. $4k + 3$ 꼴의 소인수가 모두 짝수 번씩 나와야 한다는 것입니다. 소수에서는 [[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]가 $2$와 $4k + 1$ 꼴의 소수만 가능하다고 말합니다. $21 = 3 \cdot 7$은 $4$로 나눈 나머지가 $1$이지만 $3$이 한 번만 나오므로 두 제곱수의 합이 아닙니다([[sum-of-two-squares-obstruction|두 제곱수의 합과 4k + 3 꼴의 소수]]의 (3)). 네 개를 허락하면 이런 조건이 모두 사라지고, $21$을 쓰는 방법은 $8 \cdot 32 = 256$가지입니다.

## 증명

:::idea
(1)–(3)은 야코비의 공식에 약수의 합을 넣는다. (4)–(6)은 정수의 제곱을 $8$이나 $4$로 나눈 나머지가 몇 가지뿐이라는 것에서 나온다.
:::

:::hint
$2$ 이상인 자연수 $m$에서 $1$과 $m$은 서로 다른 약수이므로 $\sigma_1(m) \ge m + 1$입니다.
:::

:::hint
홀수의 제곱은 $8$로 나누면 $1$이 남고, 짝수의 제곱은 $0$이나 $4$가 남습니다.
:::

:::proof
자연수 $n$은 홀수이거나, $s$가 자연수이고 $m$이 홀수인 자연수일 때의 $2^s m$이다. [[jacobi-four-square-theorem|야코비의 네 제곱수 정리]]의 (3)에 의해 앞의 경우 $r_4(n) = 8\sigma_1(n)$, 뒤의 경우 $r_4(n) = 24\sigma_1(m)$이다. $m \ge 2$이면 $1$과 $m$이 서로 다른 양의 약수이므로([[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 (1)의 (i))
$$
\sigma_1(m) \ge m + 1
$$
이다. 아래에서 이 부등식을 "약수의 합의 부등식"이라 부른다.

**1의 증명.** $\sigma_1(1) = 1$, $\sigma_1(3) = 4$, $\sigma_1(5) = 6$, $\sigma_1(7) = 8$, $\sigma_1(9) = 13$, $\sigma_1(11) = 12$이다. 홀수 $n$에서 $8\sigma_1(n)$은 차례로 $8$, $32$, $48$, $64$, $104$, $96$이다. 짝수에서는 $n = 2$, $4$, $8$이면 $m = 1$이라 $24$, $n = 6$, $12$이면 $m = 3$이라 $96$, $n = 10$이면 $m = 5$라 $144$이다.

**2의 증명.** $n$이 홀수이면 $r_4(2n) = 24\sigma_1(n) = 3 \cdot 8\sigma_1(n) = 3\,r_4(n)$이다. $n$이 짝수이고 $n = 2^s m$이면 $2n = 2^{s+1} m$이므로 $r_4(2n)$과 $r_4(n)$은 둘 다 $24\sigma_1(m)$이다.

**3의 증명.** $n$이 홀수라 하자. $n = 1$이면 $r_4(n) = 8$이다. $n \ne 1$이면 $n \ge 3$이므로 약수의 합의 부등식에 의해 $r_4(n) \ge 8 \cdot 4 = 32$이다. $n = 2^s m$이라 하자. $m = 1$이면 $r_4(n) = 24$이다. $m \ne 1$이면 $m \ge 3$이므로 $r_4(n) \ge 24 \cdot 4 = 96$이다. $n = 1$과 $n = 2^s$이 아닌 모든 경우에 $r_4(n) \ge 32$이므로 세 문장이 모두 나온다.

**4의 증명.** 정수의 제곱을 $8$을 법으로 셈한다. $x = 2a + 1$이면 $x^2 = 4a(a + 1) + 1$이고, $a$와 $a + 1$ 가운데 하나가 [[even-and-odd|짝수]]이므로 $x^2 \equiv 1 \pmod 8$이다. $x = 2a$이면 $x^2 = 4a^2$이므로, $a$가 짝수이면 $x^2 \equiv 0 \pmod 8$이고 $a$가 홀수이면 $x^2 \equiv 4 \pmod 8$이다. 이제 $n$이 $8$의 배수이고 네 수 가운데 홀수가 $j$개라 하자. 합동은 덧셈과 양립하므로([[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]]의 (1)) $n \equiv j + 4b \pmod 8$인 $0$ 이상인 정수 $b$가 있고, $b$는 $8$로 나눈 나머지가 $4$인 제곱의 개수이므로 $b \le 4 - j$이다. $8 \mid n$이므로 $4 \mid j$이고 $j$는 $0$이거나 $4$이다. $j = 4$이면 $b = 0$이라 $n \equiv 4 \pmod 8$이 되어 가정과 어긋난다. 따라서 $j = 0$이다.

**5의 증명.** $n = x_1^2 + x_2^2 + x_3^2 \equiv 7 \pmod 8$이라 하고, 세 수 가운데 홀수가 $j$개라 하자. (4)의 증명에서처럼 $n \equiv j + 4b \pmod 8$이고 $0 \le b \le 3 - j$이다. $j + 4b \equiv 7 \pmod 8$이면 $j \equiv 3 \pmod 4$이므로 $j = 3$이고 $b = 0$이다. 그러면 $n \equiv 3 \pmod 8$이 되어 어긋난다. 네 제곱의 합에서 하나가 $0$이면 나머지 셋의 제곱의 합이 $n$이므로 뒤의 문장도 나온다.

**6의 증명.** 짝수의 제곱은 $4$의 배수이고 홀수의 제곱은 $4$를 법으로 $1$과 합동이다. 따라서 두 제곱의 합은 $4$를 법으로 $0$, $1$, $2$ 가운데 하나와 합동이고 $3$과 합동이 아니다. $n \equiv 3 \pmod 4$이면 $n$은 홀수이고 $n \ge 3$이므로 $r_4(n) = 8\sigma_1(n)$이고 약수의 합의 부등식에 의해 $8(n + 1)$ 이상이다.
:::

## 예시와 반례

:::example[$n = 9$의 104가지]
$9$를 네 제곱수의 합으로 쓰면 크기로는 $9 + 0 + 0 + 0$과 $4 + 4 + 1 + 0$ 두 가지입니다. 앞의 것은 $3$의 자리 $4$가지, 부호 $2$가지로 $8$가지입니다. 뒤의 것은 $1$과 $0$의 자리를 정하는 방법이 $4 \cdot 3 = 12$가지, $0$이 아닌 세 수의 부호가 $8$가지라 $96$가지입니다. 합은 $104 = 8(1 + 3 + 9)$입니다.
:::

:::example[8 의 24가지]
$8$을 쓰는 네 수는 (4)에 의해 모두 짝수입니다. $x_k = 2y_k$로 두면 $y_1^2 + y_2^2 + y_3^2 + y_4^2 = 2$이므로, 방법은 $2$를 쓰는 $24$가지를 두 배 한 것입니다. 곧 두 자리가 $\pm 2$이고 나머지가 $0$입니다. $16$, $32$로 가도 네 수를 절반으로 줄이는 일을 되풀이할 수 있습니다.
:::

:::example[홀수의 두 배]
$n$이 홀수일 때 $n$을 쓰는 방법에서 $2n$을 쓰는 방법을 만들 수 있습니다. $n = a^2 + b^2 + c^2 + d^2$이면
$$
\begin{aligned}
2n = {}&(a + b)^2 + (a - b)^2 \\
&+ (c + d)^2 + (c - d)^2
\end{aligned}
$$
입니다. 새 네 수 가운데 앞의 둘은 홀짝이 같고 뒤의 둘도 홀짝이 같습니다. $2n \equiv 2 \pmod 4$이므로 $2n$을 쓰는 네 수에는 홀수가 꼭 둘 있습니다. 홀짝이 같은 짝이 첫째와 둘째, 첫째와 셋째, 첫째와 넷째 가운데 어느 것이냐에 따라 방법이 똑같은 크기의 세 묶음으로 나뉘고, 한 묶음이 $n$을 쓰는 방법과 하나씩 맞습니다. (2)의 $3$배가 이렇게 보입니다.
:::

:::counterexample[3 개로 쓸 수 있는지를 7 만 보고 정하기]
(5)는 $8$로 나눈 나머지가 $7$인 수만 말합니다. 그 밖의 수는 언제나 세 제곱수의 합이라고 읽으면 안 됩니다. $28 = 4 \cdot 7$은 $8$로 나눈 나머지가 $4$입니다. $28 = x_1^2 + x_2^2 + x_3^2$이라 하면 $28 \equiv 0 \pmod 4$이므로 홀수의 개수가 $4$의 배수, 곧 $0$이고 세 수가 모두 짝수입니다. 절반으로 줄이면 $7$이 세 제곱수의 합이 되어 (5)와 어긋납니다.
:::

## 확인 질문

:::check[$r_4(n)$이 홀수일 수 있습니까?]
$n = 0$일 때만 그렇습니다. $r_4(0) = 1$이고, 자연수 $n$에서는 공식에 의해 $r_4(n)$이 $8$의 배수입니다.
:::

:::check[$15$를 쓰는 방법은 몇 가지이고, 크기로는 어떤 것이 있습니까?]
$r_4(15) = 8\,\sigma_1(15) = 8(1 + 3 + 5 + 15) = 192$입니다. $15 \equiv 7 \pmod 8$이므로 네 수가 모두 $0$이 아닙니다. 크기로는 $9 + 4 + 1 + 1$ 하나입니다. 자리를 정하는 방법이 $12$가지, 부호가 $16$가지라 $192$입니다.
:::
