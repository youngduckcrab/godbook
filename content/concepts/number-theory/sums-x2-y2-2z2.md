---
title: x² + y² + 2z² 꼴의 정수
title_en: Integers of the Form x² + y² + 2z²
aliases: [두 제곱수와 제곱수의 두 배의 합, integers represented by x^2 + y^2 + 2z^2]
kind: theorem
field: number-theory
msc: ["11E25", "11E20", "11D09"]
level: undergrad
summary: 0 이상인 정수 n 이 x² + y² + 2z² 꼴인 것은 정확히 2n 이 세 제곱수의 합일 때이고, 이것은 n 이 4 의 거듭제곱과 16m + 14 의 곱이 아니라는 말이다. 그래서 홀수인 자연수는 모두 이 꼴이고, 모든 자연수는 세 제곱수의 합이거나 이 꼴이다.
proof: full
requires: [even-and-odd, prime-power-divisors, rational-numbers-field, davenport-cassels-lemma, three-square-theorem]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "6.3절 Representations, Remark 6.17, p.80"
    checked: original
    note: "출처는 세 제곱수의 합 정리와 비슷한 결과를 x² + 2y² 과 x² + y² + 2z² 꼴에서도 얻을 수 있다고만 적고, 조건도 증명도 적지 않는다. 이 항목은 (2)의 조건을 적고 세 제곱수의 합 정리에서 끌어낸다."
  - ref: clark-euclidean-adc-forms
    loc: "2.2절 Example 2.2, p.9; 2.3절, Theorem 8 뒤의 Example 2.8, p.10–11"
    checked: original
    note: "출처는 다벤포트–캐슬스의 논법의 가정이 경계에서 깨지는 이차형식을 다루며, 그 논법을 고친 Weil 의 증명이 x₁² + x₂² + 2x₃² 에도 통한다고 적는다. (1)의 (가)와 (나)가 같다는 내용이다. 반례 '다벤포트–캐슬스 보조정리를 바로 쓰기' 가 가정이 깨지는 점을 보인다. Example 2.2 의 식에 계수 1, 1, 2 를 넣으면 그 반례의 값 1 이 나온다."
  - ref: mathlib4-quadratic-forms
    loc: "Int.sq_add_sq_of_two_mul_sq_add_sq, Mathlib/NumberTheory/SumFourSquares.lean:44–53"
    checked: original
    note: "2m = x² + y² 이면 m 이 (x − y)/2 와 (x + y)/2 의 제곱의 합이라는 보조정리이다. (1)에서 2n 의 표현을 n 의 표현으로 되돌리는 걸음과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 $0$ 이상인 정수이다. "세 제곱수의 합"은 [[three-square-theorem|세 제곱수의 합 정리]]의 것이고, $4^k$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 거듭제곱이다. 다음이 성립한다.

1. ($2n$으로 옮기기) 다음 세 조건은 서로 같다.
   - (가) $n = x^2 + y^2 + 2z^2$인 정수 $x$, $y$, $z$가 있다.
   - (나) $n = x^2 + y^2 + 2z^2$인 [[rational-numbers-field|유리수]] $x$, $y$, $z$가 있다.
   - (다) $2n$은 세 제곱수의 합이다.
2. (판정) $n = x^2 + y^2 + 2z^2$인 정수 $x$, $y$, $z$가 있는 것은 정확히 $n = 2 \cdot 4^k(8m + 7)$인 $0$ 이상의 정수 $k$, $m$이 없을 때이다.
3. (홀수) $n$이 홀수이면 $n = x^2 + y^2 + 2z^2$인 정수 $x$, $y$, $z$가 있다.
4. (둘 가운데 하나) $n$은 세 제곱수의 합이거나, $n = x^2 + y^2 + 2z^2$인 정수 $x$, $y$, $z$가 있다. 둘 다 성립할 수도 있다.
:::

:::english
Let $n$ be a nonnegative integer. "Sum of three squares" is that of the entry on the three-square theorem, and $4^k$ is the power of the entry on prime powers and their divisors. The following hold.

1. (Passing to $2n$) The following three conditions are equivalent.
   - (a) There are integers $x$, $y$, $z$ with $n = x^2 + y^2 + 2z^2$.
   - (b) There are rational numbers $x$, $y$, $z$ with $n = x^2 + y^2 + 2z^2$.
   - (c) $2n$ is a sum of three squares.
2. (Criterion) There are integers $x$, $y$, $z$ with $n = x^2 + y^2 + 2z^2$ if and only if there are no nonnegative integers $k$, $m$ with $n = 2 \cdot 4^k(8m + 7)$.
3. (Odd numbers) If $n$ is odd, then there are integers $x$, $y$, $z$ with $n = x^2 + y^2 + 2z^2$.
4. (One of the two) Either $n$ is a sum of three squares, or there are integers $x$, $y$, $z$ with $n = x^2 + y^2 + 2z^2$. Both may hold.
:::

## 직관

$2(x^2 + y^2) = (x + y)^2 + (x - y)^2$이라는 등식이 전부입니다. 여기에 $2 \cdot 2z^2 = (2z)^2$을 더하면 $x^2 + y^2 + 2z^2$의 두 배가 세 제곱수의 합이 됩니다.

거꾸로 갈 때는 홀짝을 봅니다. 짝수를 세 제곱수의 합으로 쓰면 홀수가 섞이더라도 두 개입니다. 홀짝이 같은 두 수 $u$, $v$는 $x + y$와 $x - y$로 쓸 수 있고, 남은 짝수는 $2z$입니다. 그래서 새로 증명할 것이 거의 없습니다. $2n$에 세 제곱수의 합 정리를 쓰고, 막히는 꼴을 $2$로 나누면 됩니다.

## 증명

:::idea
$2(x^2 + y^2 + 2z^2) = (x+y)^2 + (x-y)^2 + (2z)^2$이고, 짝수를 세 제곱수의 합으로 쓰면 이 모양으로 되돌릴 수 있다.
:::

:::hint
$2n = u^2 + v^2 + w^2$일 때 $u$, $v$, $w$ 가운데 홀수는 몇 개일 수 있습니까?
:::

:::proof
유리수 $x$, $y$, $z$에 대하여
$$
\begin{aligned}
&2(x^2 + y^2 + 2z^2) \\
&\quad = (x + y)^2 + (x - y)^2 + (2z)^2
\end{aligned}
$$
이다. 이것을 (라)라 하자.

**(1)의 증명.** 정수는 유리수이므로 (가)이면 (나)이다. (나)이면 (라)에 의해 $2n$은 세 유리수의 제곱의 합이고, [[davenport-cassels-lemma|다벤포트–캐슬스 보조정리]]의 (4)에 의해 (다)가 성립한다.

(다)를 가정하고 $2n = u^2 + v^2 + w^2$인 정수 $u$, $v$, $w$를 잡자. [[even-and-odd|짝수]]의 제곱은 짝수, 홀수의 제곱은 홀수이고 $2n$은 짝수이므로, 셋 가운데 홀수의 개수는 $0$이거나 $2$이다. 순서를 바꾸어 $w$는 짝수이고 $u$와 $v$는 둘 다 짝수이거나 둘 다 홀수라 해도 된다. 그러면 $u + v$와 $u - v$는 짝수이므로
$$
\begin{gathered}
x = \frac{u + v}{2}, \quad y = \frac{u - v}{2}, \\
z = \frac{w}{2}
\end{gathered}
$$
는 정수이다. $x + y = u$, $x - y = v$, $2z = w$이므로 (라)에 의해 $2(x^2 + y^2 + 2z^2) = 2n$이고, (가)가 성립한다.

**(2)의 증명.** (1)과 [[three-square-theorem|세 제곱수의 합 정리]]의 (1)에 의해, (가)가 성립하지 않는 것은 정확히 $2n = 4^j(8m + 7)$인 $0$ 이상의 정수 $j$, $m$이 있을 때이다. $8m + 7$은 홀수이고 $2n$은 짝수이므로 이때 $j \ge 1$이다. $j = k + 1$로 쓰면 $2n = 4 \cdot 4^k(8m + 7)$, 곧 $n = 2 \cdot 4^k(8m + 7)$이다. 거꾸로 $n = 2 \cdot 4^k(8m + 7)$이면 $2n = 4^{k+1}(8m + 7)$이다.

**(3)의 증명.** $2 \cdot 4^k(8m + 7)$은 짝수이므로 홀수인 $n$은 이 꼴이 아니다. (2)를 쓴다.

**(4)의 증명.** 두 가지가 모두 성립하지 않는다고 하자. 세 제곱수의 합 정리의 (1)과 이 항목의 (2)에 의해 $n = 4^k(8m + 7) = 2 \cdot 4^{k'}(8m' + 7)$인 $0$ 이상의 정수 $k$, $m$, $k'$, $m'$이 있다. $4^k = 2^{2k}$이고 $2 \cdot 4^{k'} = 2^{2k' + 1}$이며 $8m + 7$과 $8m' + 7$은 홀수이다. 소수의 거듭제곱과 그 약수의 (5)에 의해 $2k = 2k' + 1$이다. 왼쪽은 짝수이고 오른쪽은 홀수이므로 모순이다.
:::

## 예시와 반례

:::example[15 와 30 사이를 오가기]
$15 = 3^2 + 2^2 + 2 \cdot 1^2$입니다. (라)에 넣으면 $30 = 5^2 + 1^2 + 2^2$입니다. 거꾸로 $22 = 3^2 + 3^2 + 2^2$에서 $u = v = 3$, $w = 2$로 두면 $x = 3$, $y = 0$, $z = 1$이고 $11 = 3^2 + 0^2 + 2 \cdot 1^2$입니다.
:::

:::example[7 과 14]
$7$은 세 제곱수의 합이 아니지만 $7 = 2^2 + 1^2 + 2 \cdot 1^2$입니다. $14 = 2 \cdot 4^0 \cdot 7$은 (2)에 의해 $x^2 + y^2 + 2z^2$ 꼴이 아니지만 $14 = 3^2 + 2^2 + 1^2$은 세 제곱수의 합입니다. (4)의 두 경우 가운데 하나만 성립하는 수들입니다. $6 = 2^2 + 1^2 + 1^2 = 2^2 + 0^2 + 2 \cdot 1^2$처럼 둘 다 성립하는 수도 있습니다.
:::

:::counterexample[다벤포트–캐슬스 보조정리를 바로 쓰기]
이차형식 $q(x, y, z) = x^2 + y^2 + 2z^2$에는 다벤포트–캐슬스 보조정리의 (3)을 바로 쓸 수 없습니다. 점 $\left(\frac{1}{2}, \frac{1}{2}, \frac{1}{2}\right)$에서 어떤 정수점을 빼도 세 좌표의 절댓값은 $\frac{1}{2}$ 이상이므로, 차에서의 값은 $\frac{1}{4} + \frac{1}{4} + 2 \cdot \frac{1}{4} = 1$ 이상입니다. 그 보조정리의 (나)는 $1$보다 작은 값을 요구합니다. 그래서 (1)의 증명은 $2n$으로 옮겨 세 제곱의 합에서 보조정리를 씁니다.
:::

## 확인 질문

:::check[$56$은 $x^2 + y^2 + 2z^2$ 꼴입니까? $28$은 어떻습니까?]
$56 = 2 \cdot 4 \cdot 7$이므로 $k = 1$, $m = 0$인 경우이고, (2)에 의해 이 꼴이 아닙니다. $28 = 4 \cdot 7 = 2 \cdot 14$에서 $2$의 지수는 $2$로 짝수이므로 $2 \cdot 4^k(8m + 7)$ 꼴이 아닙니다. 실제로 $28 = 5^2 + 1^2 + 2 \cdot 1^2$입니다.
:::

:::check[홀수인 자연수를 네 제곱수의 합으로 쓸 때 두 제곱수를 같게 잡을 수 있습니까?]
언제나 그렇게 쓸 수 있습니다. (3)에 의해 $n = x^2 + y^2 + 2z^2$이고, $2z^2 = z^2 + z^2$이므로 $n = x^2 + y^2 + z^2 + z^2$입니다.
:::
