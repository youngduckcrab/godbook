---
title: 정수해에서는 국소–대역 원리가 성립하지 않는다
title_en: The Local–Global Principle Fails for Integral Solutions
aliases: [정수해의 국소–대역 원리의 반례, 2x² + 17y² = 1, failure of the integral local–global principle, integral Hasse principle]
kind: proposition
field: number-theory
msc: ["11D09", "11E12", "11E25"]
level: undergrad
summary: 방정식 2x² + 17y² = 1 은 유리수에서 풀리고, 실수와 모든 p 진 정수환에서도 풀리지만 정수해가 없다. 하세–민코프스키 정리에서 유리수를 정수로 바꾼 말은 거짓이다. 세 제곱의 합에서는 이런 일이 생기지 않는다.
proof: full
requires: [prime-number, congruence-modulo-n, rational-numbers-field, p-adic-numbers, p-adic-integers, squares-in-2-adic-numbers, diagonalization-of-quadratic-forms, hasse-minkowski-theorem, sums-of-three-squares-in-2-adic-numbers, three-square-theorem]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "6.2절 Lattices over ℤ, Remark 6.7 의 b), p.76"
    checked: original
    note: "출처는 정수 위에서는 국소–대역 원리가 참이 아니라고 하고, 모든 p 진 정수환 위에서 동치이면서 정수 위에서는 동치가 아닌 두 이차형식의 그람 행렬을 예로 든다. 이 항목은 이차형식 둘의 동치가 아니라 방정식 하나의 정수해로 같은 현상을 보이고, 다른 이차형식을 쓴다."
  - ref: clark-euclidean-adc-forms
    loc: "Introduction, p.2–3; 2.3절, Example 2.8, p.10–11"
    checked: original
    note: "p.3 은 유리수에서 나타내는 정수를 언제나 정수에서도 나타내는 이차형식을 ADC form 이라 부른다. p.11 은 두 좌표가 1/2 인 점에서 값이 1 이지만 정수에서는 1 을 나타내지 않는 이차형식 2x² + 2y² 을 든다. 계수가 모두 짝수라 2진 정수에서도 1 을 나타내지 않으므로, 반례 'p진 정수에서 이미 막히는 식과 견주기' 의 식과 같은 종류이다. (3)의 배경인 세 제곱수의 합 정리는 p.2 의 Corollary 2 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$p$는 [[prime-number|소수]]를 나타낸다. [[p-adic-integers|p진 정수환]] $\widehat{\mathbb{Z}}_p$는 모든 정수를 원소로 갖고, 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이다. 방정식
$$
2x^2 + 17y^2 = 1
$$
을 생각하자. 다음이 성립한다.

1. (유리수와 국소의 해)
   - (i) $(x, y) = \left(\dfrac{2}{5}, \dfrac{1}{5}\right)$과 $(x, y) = \left(\dfrac{4}{7}, \dfrac{1}{7}\right)$은 이 방정식의 [[rational-numbers-field|유리수]]해이다.
   - (ii) 이 방정식은 실수해를 갖고, 모든 $p$에 대하여 $x, y \in \widehat{\mathbb{Z}}_p$인 해를 갖는다.
2. (정수해) 이 방정식을 만족하는 정수 $x$, $y$는 없다. 따라서 [[hasse-minkowski-theorem|하세–민코프스키 정리]]의 (2)에서 유리수를 정수로, 모든 $\mathbb{Q}_p$를 모든 $\widehat{\mathbb{Z}}_p$로 바꾼 말은 거짓이다.
3. (세 제곱의 합에서는) $n$이 정수라 하자. $x^2 + y^2 + z^2 = n$이 실수해를 갖고 $x, y, z \in \widehat{\mathbb{Z}}_2$인 해를 가지면, 정수해를 갖는다.
:::

:::english
Let $p$ denote a prime. The ring $\widehat{\mathbb{Z}}_p$ of $p$-adic integers contains all integers, and the convention for reading rational numbers as elements of $\mathbb{Q}_p$ is that of the entry on $p$-adic numbers. Consider the equation
$$
2x^2 + 17y^2 = 1.
$$
The following hold.

1. (Rational and local solutions)
   - (i) $(x, y) = \left(\dfrac{2}{5}, \dfrac{1}{5}\right)$ and $(x, y) = \left(\dfrac{4}{7}, \dfrac{1}{7}\right)$ are rational solutions of this equation.
   - (ii) This equation has a real solution, and for every $p$ it has a solution with $x, y \in \widehat{\mathbb{Z}}_p$.
2. (Integral solutions) There are no integers $x$, $y$ satisfying this equation. Hence the statement obtained from (2) of the Hasse–Minkowski theorem by replacing the rational numbers by the integers, and all $\mathbb{Q}_p$ by all $\widehat{\mathbb{Z}}_p$, is false.
3. (For sums of three squares) Let $n$ be an integer. If $x^2 + y^2 + z^2 = n$ has a real solution and a solution with $x, y, z \in \widehat{\mathbb{Z}}_2$, then it has an integral solution.
:::

## 직관

정수해가 없다는 것을 보이는 흔한 방법은 어떤 수로 나눈 나머지에서 막히는 것을 찾는 것입니다. $2x^2 + 17y^2 = 1$에서는 그 방법이 통하지 않습니다. 어떤 소수의 거듭제곱을 법으로 삼아도 합동식의 해가 있습니다. 그런데 정수해는 없습니다. 까닭은 나머지가 아니라 크기에 있습니다. $x$나 $y$가 $0$이 아닌 정수이면 왼쪽은 이미 $2$ 이상입니다.

국소의 해는 유리수해 두 개로 한꺼번에 얻습니다. 분모가 $5$인 해는 $5$가 아닌 소수에서 $p$진 정수이고, 분모가 $7$인 해는 $5$에서 $p$진 정수입니다. 해마다 문제가 되는 소수가 하나씩 있지만 그 소수가 서로 다릅니다.

실수에서는 해가 있는데 크기 때문에 막힌다는 것이 이상하게 들릴 수 있습니다. 실수해는 $|x| < 1$인 곳에 있고, 그런 정수는 $0$뿐입니다. 실수의 조건과 소수의 조건을 따로따로 만족하는 수들이 있어도, 두 조건을 함께 만족하는 정수가 있다는 보장은 없습니다.

## 증명

:::idea
분모가 $5$인 유리수해와 분모가 $7$인 유리수해를 하나씩 찾는다. 분모를 나누지 않는 소수에서는 유리수해가 $p$진 정수해이다.
:::

:::hint
$2a^2 + 17b^2$이 제곱수인 정수 $a$, $b$를 찾아보세요. 작은 수부터 넣으면 $25$와 $49$가 나옵니다.
:::

:::proof
**(1)의 증명.** (i) $2 \cdot 2^2 + 17 \cdot 1^2 = 25 = 5^2$이고 $2 \cdot 4^2 + 17 \cdot 1^2 = 49 = 7^2$이다. 두 등식을 각각 $5^2$과 $7^2$으로 나눈다.

(ii) 유리수해는 실수해이다. $p \ne 5$이면 $p \nmid 5$이므로 [[p-adic-integers|p진 정수환]]의 (6)의 (i)에 의해 $\dfrac{2}{5}$와 $\dfrac{1}{5}$은 $\widehat{\mathbb{Z}}_p$의 원소이다. $p = 5$이면 $5 \nmid 7$이므로 $\dfrac{4}{7}$와 $\dfrac{1}{7}$은 $\widehat{\mathbb{Z}}_5$의 원소이다. $\mathbb{Q}$에서 성립하는 등식은 $\mathbb{Q}_p$에서 읽어도 성립하므로 어느 $p$에서나 해가 있다.

**(2)의 증명.** $x$, $y$가 정수라 하자. $x = y = 0$이면 $2x^2 + 17y^2 = 0$이다. 그렇지 않으면 $x^2 \ge 1$이거나 $y^2 \ge 1$이므로 $2x^2 + 17y^2 \ge 2$이다. 어느 쪽도 $1$이 아니다.

뒤의 문장을 보자. 하세–민코프스키 정리의 (2)를 $\mathbb{Q}^2$ 위의 [[diagonalization-of-quadratic-forms|대각형]] $\mathsf{q}[2, 17]$과 $1$에 쓰고 유리수를 정수로, 모든 $\mathbb{Q}_p$를 모든 $\widehat{\mathbb{Z}}_p$로 바꾸면, "$2x^2 + 17y^2 = 1$의 정수해가 있는 것은 정확히 실수해와 모든 $\widehat{\mathbb{Z}}_p$에서의 해가 있을 때이다"가 된다. (1)의 (ii)에 의해 뒤의 조건은 참이고 앞의 조건은 거짓이므로 이 말은 거짓이다.

**(3)의 증명.** 실수해가 있으므로 $n \ge 0$이다. $n = 0$이면 $(0, 0, 0)$이 정수해이다. $n \ge 1$이면 $\widehat{\mathbb{Z}}_2 \subseteq \mathbb{Q}_2$이므로 $n$은 $\mathbb{Q}_2$에서 세 제곱의 합이고, [[sums-of-three-squares-in-2-adic-numbers|ℚ₂ 에서의 세 제곱의 합]]의 (3)의 (ii)에 의해 $n = 4^k(8m + 7)$인 $0$ 이상의 정수 $k$, $m$이 없다. [[three-square-theorem|세 제곱수의 합 정리]]의 (1)에 의해 정수해가 있다.
:::

(2)는 하세–민코프스키 정리에 어긋나지 않습니다. 그 정리는 $\mathsf{q}[2, 17]$이 $\mathbb{Q}$에서 $1$을 나타낸다고 말하고, (1)의 (i)이 보이듯 실제로 그렇습니다.

## 예시와 반례

:::example[국소의 해를 합동식의 해로 옮기기]
[[congruence-modulo-n|법 5의 합동]]에서는 분모가 $7$인 해를 씁니다. $7 \cdot 3 = 21 \equiv 1 \pmod 5$이고 $4 \cdot 3 = 12 \equiv 2 \pmod 5$이므로 $\dfrac{4}{7}$와 $\dfrac{1}{7}$은 법 $5$에서 $2$와 $3$이 됩니다. 실제로 $2 \cdot 2^2 + 17 \cdot 3^2 = 161 \equiv 1 \pmod 5$입니다. 법 $7$에서는 분모가 $5$인 해를 씁니다. $5 \cdot 3 = 15 \equiv 1 \pmod 7$이므로 $\dfrac{2}{5}$와 $\dfrac{1}{5}$은 $6$과 $3$이 되고, $2 \cdot 6^2 + 17 \cdot 3^2 = 225 \equiv 1 \pmod 7$입니다.
:::

:::counterexample[p진 정수에서 이미 막히는 식과 견주기]
$4x^2 = 1$도 유리수해 $\pm\dfrac{1}{2}$은 있고 정수해는 없습니다. 이 식은 (2)의 말이 거짓임을 보여 주지 못합니다. $x \in \widehat{\mathbb{Z}}_2$이면 $4x^2 \in 4\widehat{\mathbb{Z}}_2$이고 $1 \notin 4\widehat{\mathbb{Z}}_2$이므로 $\widehat{\mathbb{Z}}_2$에서 해가 없기 때문입니다. 유리수해가 있고 정수해가 없다는 것만으로는 모자라고, 모든 $\widehat{\mathbb{Z}}_p$에서 해가 있다는 것까지 확인해야 합니다.
:::

## 확인 질문

:::check[하세–민코프스키 정리 항목의 반례에 나온 $x^2 + 11y^2 = 3$도 실수와 모든 $\widehat{\mathbb{Z}}_p$에서 풀립니까? 그 반례는 유리수해 $\left(\frac{1}{2}, \frac{1}{2}\right)$만 보였습니다.]
풀립니다. $\left(\dfrac{1}{2}, \dfrac{1}{2}\right)$은 $p \ne 2$일 때 $\widehat{\mathbb{Z}}_p$의 해입니다. $p = 2$에서는 분모가 홀수인 해가 필요한데, $8^2 + 11 \cdot 1^2 = 75 = 3 \cdot 5^2$이므로 $\left(\dfrac{8}{5}, \dfrac{1}{5}\right)$을 쓰면 됩니다. 그 반례가 보인 것은 유리수해가 있어도 정수해가 없을 수 있다는 것이고, 이 해를 하나 더해야 $p$진 정수의 해가 모두 있어도 정수해가 없을 수 있다는 것까지 알게 됩니다.
:::

:::check[(3)에서 실수해가 있다는 가정을 빼면 어떻게 됩니까?]
거짓입니다. $n = -3$이라 합시다. $-7 \equiv 1 \pmod 8$이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (3)의 (i)에 의해 $\beta^2 = -7$인 $\beta \in \widehat{\mathbb{Z}}_2$가 있고 $-3 = \beta^2 + 2^2 + 0^2$이므로 $\widehat{\mathbb{Z}}_2$의 해가 있습니다. 그러나 정수의 제곱의 합은 음수가 아닙니다.
:::
