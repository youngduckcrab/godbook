---
title: 두 제곱수의 합과 4k + 3 꼴의 소수
title_en: Sums of Two Squares and Primes of the Form 4k + 3
aliases: [두 제곱수의 합, 두 제곱의 합, 4로 나눈 나머지가 3인 소수와 두 제곱수의 합, sum of two squares]
kind: theorem
field: number-theory
msc: ["11E25", "11A15"]
level: undergrad
summary: 4 로 나눈 나머지가 3 인 소수 p 가 x² + y² 을 나누면 p 는 x 와 y 를 모두 나눈다는 것을 −1 의 르장드르 기호로 보이고, 그래서 p 로는 나누어떨어지지만 p² 으로는 나누어떨어지지 않는 정수는 두 정수의 제곱의 합이 아니라는 것을 얻는다.
requires: [legendre-symbol-of-minus-one, legendre-symbol, quadratic-residue, prime-number, divisibility, euclids-lemma, greatest-common-divisor, even-and-odd, well-ordering-principle, congruence-modulo-n, congruence-arithmetic, proof-by-contradiction]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.7절 Sums of Two Squares, Theorem 5.7.1 과 그 뒤의 예 (p.117), Definition 5.7.3, Lemma 5.7.4 와 그 증명 (p.118), Theorem 5.7.1 (⇒) 의 증명 (p.119)
    checked: original
    note: "출처 Theorem 5.7.1(p.117)은 양의 정수 n 이 두 제곱수의 합인 것이 정확히 4 로 나눈 나머지가 3 인 n 의 소인수가 모두 소인수분해에서 짝수 번 나올 때라고 진술하고, (⇐) 방향을 5장의 연분수로 증명한다. 이 항목은 그 (⇒) 방향의 한 경우만 싣는다. 출처 Lemma 5.7.4(p.118)는 n 이 p ≡ 3 (mod 4) 인 소수로 나누어떨어지면 n 에 primitive representation, 곧 x, y 가 서로소인 n = x² + y² 이 없다고 진술한다. (2)는 같은 사실을 서로소인 x, y 쪽에서 'p ∤ x² + y²' 꼴로 진술한 것이다. 출처의 증명은 p ∤ x, p ∤ y 에서 Z/pZ 가 체라는 것으로 y² 으로 나누어 (x/y)² ≡ −1 을 얻고 Proposition 4.2.1 로 (−1/p) = (−1)^((p−1)/2) 와 비교한다. 이 항목의 (1)은 나누는 대신 르장드르 기호의 (5)로 y² 을 떼어 (−1/p) = 1 을 얻고, 결론을 'p 가 x 와 y 를 모두 나눈다'로 진술했다. (3)은 출처의 Theorem 5.7.1 (⇒) 의 증명(p.119)이 p^r | n, p^(r+1) ∤ n (r 홀수)에서 d = gcd(x, y) 로 나눈 n′ 에 Lemma 5.7.4 를 쓰는 것을 r = 1 인 경우로 좁힌 것이다. 출처의 증명은 'Because r is odd, p | n′' 이라고 적어 소인수분해의 지수로 p | n′ 을 얻고, 이 항목은 지수를 쓰지 않으려고 (1)로 p | x, p | y 를 먼저 얻어 p² | n 을 보였다. 출처의 (⇐) 방향(4 로 나눈 나머지가 1 인 소수는 두 제곱수의 합이다)은 연분수의 Lemma 5.7.5 로 증명하며 이 항목은 싣지 않는다. 예시 '330'은 출처가 Theorem 5.7.1 뒤(p.117)에서 2001 이 3 으로는 나누어떨어지고 9 로는 나누어떨어지지 않으므로 두 제곱수의 합이 아니라고 하는 것과 같은 발상이다. 확인 질문 '$1001$은 두 정수의 제곱의 합인가?'도 같은 발상이다. 반례 '소수 13과 2'의 13 = 2² + 3² 처럼 4 로 나눈 나머지가 1 인 소수를 두 제곱수의 합으로 쓰는 것은 출처 p.117 의 5 = 1² + 2² 와 같은 발상이고, 2 = 1² + 1² 은 출처 Theorem 5.7.1 (⇐) 의 증명 앞(p.119)에 같은 식이 있다. 반례 '45 = 6² + 3²'는 출처가 Theorem 5.7.1 뒤(p.117)에서 2 · 3⁴ · 5 · 7² · 13 이 두 제곱수의 합이라고 하고 SAGE Example 5.7.2(p.118)가 그 수를 (189, 693) 으로 나타내는 것과 같은 발상(4 로 나눈 나머지가 3 인 소수가 짝수 번 나오면 두 제곱수의 합일 수 있다)이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(4x + 1 꼴 소수가 출처에 없다는 것과 연습문제 4.9 답의 (19/5) 오류를 원문으로 대조, (2/15) 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
정수의 제곱 $x^2 = x \cdot x$는 [[congruence-arithmetic|합동의 계산]]의 진술에서 정한 거듭제곱이다. $p$가 $p \equiv 3 \pmod 4$인 [[prime-number|소수]]이고 $x$, $y$가 정수라 하자.

1. ($p$가 두 수를 나눈다) $p \mid x^2 + y^2$이면 $p \mid x$이고 $p \mid y$이다. 따라서 이때 $p^2 \mid x^2 + y^2$이다.
2. (서로소인 두 수) $x$와 $y$가 서로소, 곧 $\gcd(x, y) = 1$이면 $p \nmid x^2 + y^2$이다.
3. (두 제곱수의 합이 아닌 수) $n$이 정수이고 $p \mid n$, $p^2 \nmid n$이면, $n = x^2 + y^2$인 정수 $x$, $y$는 없다.
:::

:::english
For an integer $x$, the square $x^2 = x \cdot x$ is the power defined in the statement of the entry on congruence arithmetic. Let $p$ be a prime with $p \equiv 3 \pmod 4$, and let $x$, $y$ be integers.

1. ($p$ divides both numbers) If $p \mid x^2 + y^2$, then $p \mid x$ and $p \mid y$. Hence in this case $p^2 \mid x^2 + y^2$.
2. (Coprime numbers) If $x$ and $y$ are coprime, that is, $\gcd(x, y) = 1$, then $p \nmid x^2 + y^2$.
3. (Numbers that are not sums of two squares) If $n$ is an integer with $p \mid n$ and $p^2 \nmid n$, then there are no integers $x$, $y$ with $n = x^2 + y^2$.
:::

## 직관

$p \mid x^2 + y^2$이고 $p$가 $y$를 나누지 않는다면, 법 $p$에서 $x$를 $y$로 "나누어" $(x/y)^2 \equiv -1$을 얻을 수 있습니다. 곧 $-1$이 법 $p$의 제곱이 됩니다. 그런데 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]에 의해 $4$로 나눈 나머지가 $3$인 소수에서는 $-1$이 제곱이 아닙니다. 그래서 이런 $p$는 $x^2 + y^2$을 나누려면 $x$와 $y$를 둘 다 나누어야 합니다.

두 수를 모두 나누면 $x^2 + y^2$은 $p^2$의 배수가 됩니다. 그러므로 $p$로 한 번만 나누어떨어지는 수, 곧 $p$의 배수이지만 $p^2$의 배수는 아닌 수는 두 제곱수의 합으로 쓸 수 없습니다. 출처의 정리는 $p$가 소인수분해에 홀수 번 나오는 경우 전체를 다루지만, 이 항목은 지수를 쓰지 않고 그 가운데 한 번 나오는 경우만 진술합니다.

$4$로 나눈 나머지가 $3$이라는 가정은 증명에서 두 군데 쓰입니다. 하나는 $p$가 홀수여서 르장드르 기호를 쓸 수 있다는 것이고, 다른 하나는 $\left(\frac{-1}{p}\right) = -1$이라는 것입니다. 아래 반례가 보여 주듯 $p = 2$나 $4$로 나눈 나머지가 $1$인 소수에서는 (1)이 성립하지 않을 수 있습니다.

## 증명

:::idea
$p \nmid y$라 하면 $x^2 \equiv -y^2 \pmod p$이고 $p \nmid x$이다. 르장드르 기호의 (2)와 (5)로 양변의 기호를 구하면 $1 = \left(\frac{-1}{p}\right)$가 되어 $p \equiv 1 \pmod 4$라는 모순이 나온다. 따라서 $p \mid y$이고, $p \mid x^2$에서 유클리드 보조정리로 $p \mid x$이다. (2), (3)은 (1)에서 바로 나온다.
:::

:::hint
$p \nmid y$이면 $-y^2$은 $p$로 나누어떨어지지 않습니다. $x^2 \equiv -y^2 \pmod p$의 양변에 [[legendre-symbol|르장드르 기호]]의 (5)를 쓰면 무엇이 나오나요?
:::

:::proof
아래에서 "기호의 ($k$)"는 [[legendre-symbol|르장드르 기호]]의 ($k$), "−1의 기호의 ($k$)"는 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 ($k$), "이차잉여의 ($k$)"는 [[quadratic-residue|이차잉여]]의 ($k$)이다. 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이고, 정수의 계산 법칙은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것을 쓴다. (Z1)은 [[prime-number|소수]]의 진술의 것이고 (L1)은 정렬 원리의 진술에서 증명한 것이다.

**$p$는 홀수이다.** $p \equiv 3 \pmod 4$이므로 $p - 3 = 4c$인 정수 $c$가 있고, $p = 4c + 3 = 2(2c + 1) + 1$은 홀수이다. 따라서 $p$는 홀수인 소수이고, 르장드르 기호 $\left(\frac{a}{p}\right)$가 정해진다. −1의 기호의 (3)에 의해 $p \equiv 1 \pmod 4$와 $p \equiv 3 \pmod 4$는 함께 성립하지 않으므로, $p \not\equiv 1 \pmod 4$이고 같은 (3)에 의해 $\left(\frac{-1}{p}\right) = -1$이다.

**(1)** *$p \mid y$.* [[proof-by-contradiction|귀류법]]으로 보인다. $p \nmid y$라 하자. $p \mid x^2 + y^2$이므로 $x^2 + y^2 = pe$인 정수 $e$가 있고, $x^2 - (-y^2) = pe$이므로 [[congruence-modulo-n|합동]]의 정의에 의해 $x^2 \equiv -y^2 \pmod p$이다. 이차잉여의 (2)에 의해 $p \nmid y^2$이고, $p \mid -y^2$이면 $-y^2 = pf$인 정수 $f$가 있어 $y^2 = p(-f)$가 되므로 $p \nmid -y^2$이다. 이차잉여의 (1)에 의해 $x^2 \equiv -y^2$에서 $p \nmid x^2$이고, $p \mid x$이면 $x = pg$인 정수 $g$가 있어 $x^2 = p(gx)$가 되므로 $p \nmid x$이다.

기호의 (2)에 의해 $\left(\frac{x^2}{p}\right) = \left(\frac{-y^2}{p}\right)$이다. $p \nmid x$이므로 기호의 (5)에 의해 왼쪽은 $1$이다. $-y^2 = y^2 \cdot (-1)$이고 $p \nmid y$이므로 기호의 (5)의 마지막 등식($a = y$, $b = -1$)에 의해 오른쪽은 $\left(\frac{-1}{p}\right)$이다. 따라서 $\left(\frac{-1}{p}\right) = 1$인데, 위에서 $\left(\frac{-1}{p}\right) = -1$이고 $1 \ne -1$이므로 어긋난다. 따라서 $p \mid y$이다.

*$p \mid x$.* $y = ph$인 정수 $h$가 있으므로 $y^2 = p(hy)$이고, $x^2 = (x^2 + y^2) - y^2 = pe - p(hy) = p(e - hy)$이므로 $p \mid x^2 = x \cdot x$이다. [[euclids-lemma|유클리드 보조정리]]의 (1)을 $a = b = x$에 쓰면 $p \mid x$이다.

*$p^2$.* $x = pa$, $y = pb$인 정수 $a$, $b$가 있으므로 $x^2 + y^2 = (pa)(pa) + (pb)(pb) = (p \cdot p)(a^2 + b^2) = p^2(a^2 + b^2)$이고, $p^2 \mid x^2 + y^2$이다.

**(2)** $p \mid x^2 + y^2$이라 하자. (1)에 의해 $p \mid x$이고 $p \mid y$이므로 $p$는 $x$와 $y$의 공약수이고, [[greatest-common-divisor|최대공약수]]의 정의의 2에 의해 $p \le \gcd(x, y) = 1$이다. 한편 $p$는 $1$이 아닌 자연수이므로 (Z1)에 의해 $p \ge 2$이고, (L1)에 의해 $p \le 1$과 함께 성립할 수 없다. 따라서 $p \nmid x^2 + y^2$이다.

**(3)** $n = x^2 + y^2$인 정수 $x$, $y$가 있다고 하자. $p \mid n$이므로 (1)에 의해 $p^2 \mid x^2 + y^2 = n$이 되어 $p^2 \nmid n$에 어긋난다. 따라서 그런 $x$, $y$는 없다. $\blacksquare$
:::

## 예시와 반례

:::example[637 = 14² + 21²]
$14^2 + 21^2 = 196 + 441 = 637$입니다. $7 = 4 \cdot 1 + 3$은 $4$로 나눈 나머지가 $3$인 소수이고($7 = 2 \cdot 3 + 1$, $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)) $637 = 7 \cdot 91$입니다. (1)대로 $7$은 $14 = 7 \cdot 2$와 $21 = 7 \cdot 3$을 모두 나누고, $637 = 49 \cdot 13 = 7^2 \cdot 13$입니다. 두 수 $14$, $21$은 공약수 $7$을 가지므로 서로소가 아니어서, (2)와도 어긋나지 않습니다.
:::

:::example[330]
$330 = 3 \cdot 110$이므로 $3 \mid 330$입니다. $3 = 4 \cdot 0 + 3$은 $4$로 나눈 나머지가 $3$인 소수입니다. $330 = 9 \cdot 36 + 6$이고 $0 < 6 < 9$이므로 [[quadratic-residue|이차잉여]]의 (8)의 (i)($n = 330$, $k = 18$)에 의해 $9 \nmid 330$, 곧 $3^2 \nmid 330$입니다. (3)에 의해 $330$은 두 정수의 제곱의 합이 아닙니다.
:::

:::counterexample[소수 13과 2]
$13 = 4 \cdot 3 + 1$은 소수이고 $13 = 2^2 + 3^2$이므로 $13 \mid 2^2 + 3^2$이지만, $13 \nmid 2$입니다($2 = 0 \cdot 13 + 2$이고 $0 < 2 < 13$이므로 [[quadratic-residue|이차잉여]]의 (8)의 (i)). ($13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$이고 $4^2 > 13$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $13$은 소수입니다.) 또 소수 $2$는 $1^2 + 1^2 = 2$를 나누지만, [[prime-number|소수]]의 진술에 의해 $1$의 양의 약수는 $1$ 이하이므로 $2 \nmid 1$입니다. $4$로 나눈 나머지가 $3$이라는 가정을 빼면 (1)이 성립하지 않는 예입니다.
:::

:::counterexample[45 = 6² + 3²]
$3 \mid 45$이고 $45 = 6^2 + 3^2$입니다. (3)의 가정 $p^2 \nmid n$이 빠지면 결론이 성립하지 않을 수 있는 예입니다. 여기서는 $45 = 9 \cdot 5$이므로 $3^2 \mid 45$이고, (1)대로 $3$은 $6$과 $3$을 모두 나눕니다.
:::

## 확인 질문

:::check[$1001$은 두 정수의 제곱의 합인가?]
아닙니다. $1001 = 7 \cdot 143$이므로 $7 \mid 1001$이고, $7 = 4 \cdot 1 + 3$은 $4$로 나눈 나머지가 $3$인 소수입니다($7 = 2 \cdot 3 + 1$, $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)). $1001 = 49 \cdot 20 + 21$이고 $0 < 21 < 49$이므로 이차잉여의 (8)의 (i)($n = 1001$, $k = 31$)에 의해 $7^2 = 49 \nmid 1001$입니다. (3)에 의해 $1001$은 두 정수의 제곱의 합이 아닙니다.
:::

:::check[$0 \le x \le 10$, $0 \le y \le 10$인 정수 가운데 $11 \mid x^2 + y^2$인 쌍 $(x, y)$를 모두 구하라.]
$(0, 0)$뿐입니다. $11 = 4 \cdot 2 + 3$은 $4$로 나눈 나머지가 $3$인 소수입니다($11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$, $4^2 > 11$이므로 [[quadratic-residue|이차잉여]]의 (8)). $11 \mid x^2 + y^2$이면 (1)에 의해 $11 \mid x$이고, $x = 11c$에서 $0 \le x \le 10$이면 $c = 0$이어야 하므로($c \ge 1$이면 $x \ge 11$, $c \le -1$이면 $x \le -11$) $x = 0$입니다. $y$도 같습니다. 거꾸로 $11 \mid 0^2 + 0^2 = 0$입니다.
:::
