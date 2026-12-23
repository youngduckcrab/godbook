---
title: 무리수의 산술과 로그의 비
title_en: Arithmetic of Irrational Numbers and Ratios of Logarithms
aliases: [무리수와 유리수의 합과 곱, 무리수의 합, 로그의 비의 무리성, sum of a rational and an irrational, irrationality of log ratios]
kind: proposition
field: number-theory
msc: ["11J72"]
level: undergrad
summary: 무리수에 유리수를 더하거나 0 이 아닌 유리수를 곱한 수, 무리수의 역수와 제곱근은 무리수이다. 무리수끼리의 합과 곱은 유리수일 수 있다. 2 이상인 정수 a, b 에 대하여 ln a 와 ln b 의 비가 유리수인 것은 정확히 a 의 어떤 거듭제곱이 b 의 어떤 거듭제곱과 같을 때이다.
requires: [rational-and-irrational-numbers, rational-numbers-field, real-number-arithmetic, order-properties-of-reals, square-root-exists, power-of-a-real-number, natural-logarithm, real-power, prime-number, divisibility, even-and-odd, well-ordering-principle, euclids-lemma]
proof: full
sources:
  - ref: mathlib4-transcendental-numbers
    loc: "add_cases (NumberTheory_Real_Irrational.lean:213), ratCast_add (221), mul_cases (286), ratCast_mul (298), inv (324), of_mul_self (368), irrational_ratCast_add_iff (423), irrational_ratCast_mul_iff (467)"
    checked: original
    note: "(1)의 네 사실이 각각 ratCast_add, ratCast_mul, inv, of_mul_self 이다. of_mul_self 는 'x·x 가 무리수이면 x 도 무리수'라는 꼴이고, 이 항목은 그것을 √x 로 적었다. add_cases 와 mul_cases 는 합이나 곱이 무리수이면 두 수 가운데 하나가 무리수라는 정리이다."
  - ref: lebl-basic-analysis
    loc: "1.2.4 소절 Exercises, Exercise 1.2.8 (p.34)"
    checked: original
    note: "두 실수 사이에 무리수가 있음을 보이라는 문제이고, 힌트가 x/√2 와 y/√2 사이의 0 이 아닌 유리수를 쓰라고 한다. 0 이 아닌 유리수와 √2 의 곱이 무리수라는 (1)의 (ii)를 쓰는 문제이다."
  - ref: hammack-book-of-proof
    loc: "6.3절 Combining Techniques, Proposition 과 그 증명 (p.142–143); 6장 연습문제 9, 24 (p.144); 7.4절 Constructive Versus Non-Constructive Proofs, 둘째 Proposition 과 그 증명 (p.154–155); 9장 연습문제 19 (p.179)"
    checked: original
    note: "6.3절은 0 이 아닌 유리수 r 이 무리수 √2 와 r/√2 의 곱이라는 것을 보이며, r/√2 가 무리수라는 단계가 (1)의 (ii)와 (iii)에 해당한다. 6장 연습문제 9 는 a 가 유리수이고 ab 가 무리수이면 b 가 무리수라는 것이다. 연습문제 24 의 log₂ 3 은 예시 'ln 3 과 ln 2 의 비' 의 수와 같고, 7.4절의 log₂ 9 도 같은 종류의 수이다. 9장 연습문제 19 는 서로 다른 두 유리수 사이에 무리수가 있는지를 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, 제곱근은 [[square-root-exists|제곱근의 존재]]의 것, 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 거듭제곱 $a^n$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다.

1. (유리수와의 계산) $r$이 유리수이고 $x$가 무리수라 하자.
   - (i) $r + x$, $r - x$, $x - r$은 무리수이다.
   - (ii) $r \ne 0$이면 $rx$는 무리수이다.
   - (iii) $x \ne 0$이고 $1/x$은 무리수이다.
   - (iv) $x > 0$이면 $\sqrt{x}$는 무리수이다.
2. (무리수끼리) 무리수 $x$, $y$에 대하여 $x + y$와 $xy$는 유리수일 수도 있고 무리수일 수도 있다.
3. (합과 차) $x$, $y$가 실수이고 둘 가운데 적어도 하나가 무리수이면, $x + y$와 $x - y$ 가운데 적어도 하나는 무리수이다.
4. (로그의 비) $a$, $b$가 $2$ 이상인 정수라 하자.
   - (i) $\dfrac{\ln a}{\ln b}$가 유리수인 것은 정확히 $a^m = b^n$인 자연수 $m$, $n$이 있을 때이다.
   - (ii) $a$와 $b$ 가운데 한쪽만 나누는 소수가 있으면 $\dfrac{\ln a}{\ln b}$는 무리수이다.
:::

:::english
**Proposition.**

1. Let $r$ be rational and $x$ irrational. Then $r + x$, $r - x$, $x - r$ are irrational; $rx$ is irrational if $r \neq 0$; $x \ne 0$ and $1/x$ is irrational; and $\sqrt{x}$ is irrational if $x > 0$.
2. For irrational $x, y$, each of $x + y$ and $xy$ may be rational or irrational.
3. If at least one of the real numbers $x, y$ is irrational, then at least one of $x + y$, $x - y$ is irrational.
4. Let $a, b \geq 2$ be integers. Then $\ln a / \ln b$ is rational if and only if $a^m = b^n$ for some natural numbers $m, n$. In particular, it is irrational if some prime divides exactly one of $a$ and $b$.
:::

## 직관

유리수끼리 더하고 빼고 곱하고 나누면 다시 유리수입니다. 그래서 무리수 $x$에 유리수를 더해 유리수가 되었다면, 더한 것을 도로 빼는 것만으로 $x$가 유리수가 되어 버립니다. (1)은 모두 이렇게 되돌리는 계산입니다. 되돌릴 수 없는 계산, 곧 $0$을 곱하는 일만 예외입니다.

무리수끼리는 사정이 다릅니다. $\sqrt{2}$와 $-\sqrt{2}$를 더하면 $0$입니다. 무리수 둘을 더하거나 곱한 결과가 무리수라고 미리 말할 수는 없고, 따로 증명해야 합니다. (3)은 합과 차를 한꺼번에 보면 적어도 하나는 무리수라고만 말합니다.

(4)는 로그의 비를 정수의 거듭제곱에 관한 물음으로 바꿉니다. $\ln 3 / \ln 2 = n/m$이라면 $3^m = 2^n$이어야 하는데, 왼쪽은 홀수이고 오른쪽은 짝수입니다.

## 증명

:::idea
유리수 전체는 체이므로 사칙연산을 되돌리면 (1)과 (3)이 나온다. (4)는 $m \ln a = \ln(a^m)$과 $\ln$의 단사성으로 정수의 등식 $a^m = b^n$에 옮긴 뒤 유클리드 보조정리를 쓴다.
:::

:::hint[로그의 비]
비가 유리수이면 분자와 분모를 모두 자연수로 잡을 수 있다. 왜 분자도 양수인가?
:::

:::proof
[[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Q}$는 체 $\mathbb{R}$의 부분체이다. 곧 유리수의 합, 차, 곱은 유리수이고, $0$이 아닌 유리수의 역수는 유리수이다. 정수는 유리수이다.

**(1)의 증명.** (i) $s = r + x$가 유리수이면 $x = s - r$이 유리수가 되어 모순이다. $s = r - x$이면 $x = r - s$, $s = x - r$이면 $x = s + r$로 같은 모순을 얻는다. (ii) $r \ne 0$이고 $s = rx$가 유리수이면 $x = r^{-1}s$가 유리수가 되어 모순이다. (iii) $0$은 유리수이므로 $x \ne 0$이다. $s = 1/x$이 유리수이면 $s \ne 0$이고 $x = s^{-1}$이 유리수가 되어 모순이다. (iv) $s = \sqrt{x}$가 유리수이면 $x = ss$가 유리수가 되어 모순이다.

**(2)의 증명.** 제곱근의 존재의 (3)에 의해 $\sqrt{2}$는 무리수이고, (1)에 의해 $-\sqrt{2} = (-1)\sqrt{2}$와 $1 + \sqrt{2}$, $2\sqrt{2}$도 무리수이다.

- $\sqrt{2} + (-\sqrt{2}) = 0$은 유리수이고, $\sqrt{2} + \sqrt{2} = 2\sqrt{2}$는 무리수이다.
- $\sqrt{2}\sqrt{2} = 2$는 유리수이고, $\sqrt{2}(1 + \sqrt{2}) = \sqrt{2} + 2$는 (1)의 (i)에 의해 무리수이다.

**(3)의 증명.** $u = x + y$와 $v = x - y$가 모두 유리수라고 가정하면 $x = (u + v)/2$와 $y = (u - v)/2$가 모두 유리수이다. 이것은 둘 가운데 적어도 하나가 무리수라는 가정과 모순이다.

**(4)의 (i)의 증명.** $a, b \ge 2 > 1$이므로 자연로그의 (3)에 의해 $\ln a > 0$이고 $\ln b > 0$이다. [[real-power|양수의 실수 거듭제곱]]의 (1)과 (4)의 (i)에 의해, 자연수 $m$, $n$에 대하여 $\ln(a^m) = m \ln a$이고 $\ln(b^n) = n \ln b$이다.

$a^m = b^n$인 자연수 $m$, $n$이 있으면 $m \ln a = n \ln b$이다. $m \ln b \ne 0$으로 나누면 $\ln a / \ln b = n/m$이고, 이것은 유리수이다.

거꾸로 $\ln a/\ln b$가 유리수라 하자. 유리수체의 (2)의 (ii)에 의해 $\ln a/\ln b = n/m$인 정수 $n$과 자연수 $m$이 있다. $\ln a/\ln b > 0$이고 $m > 0$이므로 $n > 0$이고, $n$은 자연수이다. $m \ln a = n \ln b$이므로 $\ln(a^m) = \ln(b^n)$이고, 자연로그의 (3)에 의해 $\ln$은 단사이므로 $a^m = b^n$이다.

**(4)의 (ii)의 증명.** 먼저 다음을 보인다. *$p$가 소수, $c$가 정수, $k$가 자연수이고 $p \mid c^k$이면 $p \mid c$이다.* 실수의 거듭제곱의 (7)에 의해 $c^k$은 정수이다. $p \nmid c$인데 $p \mid c^k$인 자연수 $k$가 있다고 가정하고, [[well-ordering-principle|정렬 원리]]의 2번으로 그런 $k$ 가운데 가장 작은 것을 잡는다. $c^1 = c$이므로 $k \ge 2$이고 $c^k = c^{k-1}c$이다. [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid c^{k-1}$이거나 $p \mid c$이다. 앞의 것은 $k$가 가장 작다는 것과, 뒤의 것은 가정과 모순이다.

이제 소수 $p$가 $a$와 $b$ 가운데 한쪽만 나눈다고 하자. $\ln a/\ln b$가 유리수라고 가정하면 (i)에 의해 $a^m = b^n$인 자연수 $m$, $n$이 있다. $p \mid a$이면 $a^m = a^{m-1}a$이므로 $p \mid a^m = b^n$이고, 위에서 보인 것에 의해 $p \mid b$이다. $p \mid b$이면 같은 까닭으로 $p \mid b^n = a^m$이고 $p \mid a$이다. 어느 쪽이든 $p$가 한쪽만 나눈다는 것과 모순이다.
:::

## 예시와 반례

:::example[ln 3 과 ln 2 의 비]
소수 $3$은 $3$을 나누고 $2$를 나누지 않습니다. 따라서 (4)의 (ii)에 의해 $\ln 3/\ln 2$는 무리수입니다. 같은 까닭으로 $\ln 10/\ln 2$도 무리수입니다($5$는 $10$만 나눕니다). 한편 $\ln 8/\ln 4$는 $8^2 = 64 = 4^3$이므로 (4)의 (i)에 의해 유리수이고, 그 값은 $3/2$입니다.
:::

:::example[12 와 18 의 로그의 비]
$12$와 $18$을 나누는 소수는 둘 다 $2$와 $3$이라서 (4)의 (ii)를 쓸 수 없습니다. 그래도 $\ln 12/\ln 18$은 무리수입니다. $12^m = 18^n$인 자연수 $m$, $n$이 있다고 합시다. $n \ge m$이면 $18^n \ge 18^m > 12^m$이므로 $m > n$입니다. $12 = 6 \cdot 2$, $18 = 6 \cdot 3$이므로 양변을 $6^n$으로 나누면 $6^{m-n}2^m = 3^n$인데, 왼쪽은 짝수이고 오른쪽은 홀수라서 모순입니다. (4)의 (ii)는 무리수이기 위한 충분조건이고 필요조건은 아닙니다.
:::

:::counterexample[유리수 0 을 곱한 경우]
$r = 0$이면 $rx = 0$은 유리수입니다. 그래서 (1)의 (ii)에는 $r \ne 0$이라는 조건이 필요합니다. 더하는 (i)에는 $r = 0$이어도 문제가 없습니다.
:::

## 확인 질문

:::check[$\sqrt{2} + \sqrt{3}$은 무리수인가? $(\sqrt{2} + \sqrt{3})(\sqrt{3} - \sqrt{2}) = 1$임을 써서 답하라.]
무리수입니다. $s = \sqrt{2} + \sqrt{3}$이 유리수라면 $\sqrt{3} - \sqrt{2} = 1/s$도 유리수입니다. 그러면 $\sqrt{3}$과 $\sqrt{2}$의 합과 차가 모두 유리수인데, $\sqrt{2}$가 무리수이므로 (3)과 모순입니다.
:::

:::check[$x$가 무리수이면 $x^2$도 무리수인가?]
아닙니다. $x = \sqrt{2}$이면 $x^2 = 2$입니다. (1)의 (iv)는 반대 방향입니다. $x^2$이 무리수이면 $x$는 무리수입니다. $x$가 유리수이면 $x^2$도 유리수이기 때문입니다.
:::
