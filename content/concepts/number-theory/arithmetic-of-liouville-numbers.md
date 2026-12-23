---
title: 리우빌 수에 유리수를 더하고 곱하기
title_en: Rational Operations on Liouville Numbers
aliases: [리우빌 수의 계산, 리우빌 수의 평행이동, rational translates of Liouville numbers]
kind: proposition
field: number-theory
msc: ["11J81", "11J82"]
level: undergrad
summary: "리우빌 수에 유리수를 더하거나 0 이 아닌 유리수를 곱해도 리우빌 수이고, 그 역도 성립한다. 리우빌 수 하나를 유리수만큼 옮기면 양 끝이 다른 어떤 열린구간에도 넣을 수 있다. 리우빌 수끼리의 합은 리우빌 수가 아닐 수 있다."
requires: [real-number-arithmetic, order-properties-of-reals, interval, rational-and-irrational-numbers, rationals-are-dense, algebraic-number, arithmetic-of-transcendental-numbers, exponent-of-rational-approximation, liouville-number]
proof: full
sources:
  - ref: mathlib4-transcendental-numbers
    loc: "NumberTheory_Transcendental_Liouville_LiouvilleWith.lean:127–138, mul_rat_iff, rat_mul_iff, :181–186, add_rat_iff, rat_add_iff, :251–252, rat_sub_iff, :335–342, forall_liouvilleWith_iff"
    checked: original
    note: "출처는 유리수를 더하고 곱하는 것이 근사 지수를 지킨다는 것을 증명하고, 모든 지수로 근사되는 것이 리우빌 수라는 것을 증명한다. (1)은 이 둘을 합친 것이다. (1)의 r − x 꼴은 rat_sub_iff 이다."
  - ref: kumar-thangadurai-waldschmidt-liouville
    loc: "1절 Introduction, Corollary 1 과 그 앞 문단, 에르되시의 결과를 적은 문단 (p.3); 7절 Proof of Proposition 5 (p.14)"
    checked: original
    note: "출처의 Corollary 1 은 유리수 계수 유리함수 R 과 리우빌 수 ξ 에 대하여 R(ξ) 가 리우빌 수라고 진술한다. (1)은 R 이 일차 다항식인 경우이다. 인쇄된 진술에는 R 이 상수가 아니라는 조건이 없지만, 바로 앞 문단에는 R 이 상수가 아닐 때라고 적혀 있다. 상수이면 값이 유리수이므로 그 조건이 필요하다. 출처는 이 따름정리를 리우빌 집합에 관한 정리에서 끌어내고, 이 항목은 근사 지수의 계산으로 바로 얻는다. p.14 는 리우빌 집합의 원소 γ 에 대하여 γ + ℚ 가 그 집합에 들어가므로 집합이 조밀하다고 적으며, (2)와 같은 생각이다. p.3 은 리우빌 수가 아닌 무리수 t 도 두 리우빌 수의 합 ξ + η 로 쓸 수 있다는 에르되시의 결과를 증명 없이 적는다. (3)은 합이 유리수인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
리우빌 수는 [[liouville-number|리우빌 수]]의 것이고, 유리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것, 열린구간 $(a, b)$는 [[interval|구간]]의 것이다. $x$를 실수라 하자.

1. (유리수와의 계산) $r$, $s$가 유리수이고 $s \ne 0$이면, $x$가 리우빌 수인 것은 정확히 $sx + r$이 리우빌 수일 때이다. 특히 $x$가 리우빌 수이면 $x + r$, $r - x$, $sx$도 리우빌 수이다.
2. (구간 안으로 옮기기) $x$가 리우빌 수이고 $a < b$인 실수 $a$, $b$가 있으면, $x + r$이 $(a, b)$에 속하는 리우빌 수가 되는 유리수 $r$이 있다.
3. (리우빌 수끼리의 합) $x$가 리우빌 수이면 모든 유리수 $r$에 대하여 $r - x$는 리우빌 수이고, 두 리우빌 수 $x$와 $r - x$의 합은 유리수 $r$이다. 따라서 두 리우빌 수의 합은 리우빌 수가 아닐 수 있다.
:::

:::english
Let $x$ be a real number.

1. (Rational operations) If $r$ and $s$ are rational and $s \ne 0$, then $x$ is a Liouville number if and only if $sx + r$ is. In particular, if $x$ is a Liouville number, then so are $x + r$, $r - x$ and $sx$.
2. (Moving into an interval) If $x$ is a Liouville number and $a < b$ are real numbers, then there is a rational number $r$ such that $x + r$ is a Liouville number in $(a, b)$.
3. (Sums of Liouville numbers) If $x$ is a Liouville number, then for every rational number $r$ the number $r - x$ is a Liouville number, and the sum of the two Liouville numbers $x$ and $r - x$ is the rational number $r$. Hence the sum of two Liouville numbers need not be a Liouville number.
:::

## 직관

$x$에 아주 가까운 분수 $p/q$가 있으면 $x + 1/3$에 아주 가까운 분수도 있습니다. $p/q + 1/3$입니다. 분모는 $3q$로 세 배가 되지만, 분모가 고정된 배수만큼만 커지는 것은 "모든 지수로 근사된다"는 성질을 흔들지 못합니다. 지수가 아무리 높아도 되는 여유가 고정된 상수를 모두 삼켜 버리기 때문입니다.

$s \ne 0$은 당연히 필요합니다. $s = 0$이면 $x$에 대한 정보가 사라지고 유리수 $r$만 남습니다. 더하고 곱하는 수가 유리수라는 것은 $sx + r$에 가까운 수가 다시 분수라고 말하는 데 쓰입니다.

(2)는 리우빌 수가 하나라도 있으면 수직선 위 어디에나 있다는 말입니다. 유리수가 촘촘하므로 그 하나를 원하는 곳으로 옮길 수 있습니다.

## 증명

:::idea
리우빌 수라는 것은 모든 자연수를 지수로 근사된다는 것과 같고, 지수는 유리수와의 계산으로 바뀌지 않는다.
:::

:::hint
"리우빌 수이다"를 "모든 자연수 $n$에 대하여 지수 $n$으로 근사된다"로 바꾸어 쓴 다음, 자연수 $n$마다 지수 μ 로 근사되는 수의 (6)을 쓴다.
:::

:::proof
**(1)의 증명.** 리우빌 수의 (2)에 의해 $x$가 리우빌 수인 것은 정확히 모든 자연수 $n$에 대하여 $x$가 지수 $n$으로 근사될 때이다. 자연수 $n$마다 [[exponent-of-rational-approximation|지수 μ 로 근사되는 수]]의 (6)에 의해, $x$가 지수 $n$으로 근사되는 것은 정확히 $sx + r$이 지수 $n$으로 근사될 때이다. 리우빌 수의 (2)를 $sx + r$에 다시 쓰면 (1)의 앞 문장을 얻는다. 특별한 경우는 차례로 $s = 1$, $s = -1$, $r = 0$으로 둔 것이다.

**(2)의 증명.** $a - x < b - x$이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (2)의 (ii)) [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $a - x < r < b - x$인 유리수 $r$이 있다. 그러면 $a < x + r < b$이고, (1)에 의해 $x + r$은 리우빌 수이다.

**(3)의 증명.** $r - x$가 리우빌 수라는 것은 (1)이고, $x + (r - x) = r$이다. 리우빌 수의 (3)에 의해 유리수는 리우빌 수가 아니다.
:::

## 예시와 반례

:::example[한 리우빌 수에서 만든 수들]
$x$가 리우빌 수이면 $x/7$, $3x - 1/2$, $100 - x$가 모두 리우빌 수이고, 따라서 모두 초월수입니다. 거꾸로 $3x - 1/2$이 리우빌 수라는 것을 알면 $x$도 리우빌 수입니다.
:::

:::counterexample[0 을 곱하기]
(1)에서 $s \ne 0$을 빼면 $0 \cdot x + r = r$이 되는데, 유리수 $r$은 리우빌 수가 아닙니다.
:::

:::counterexample[무리수만큼 옮기기]
(1)에서 $r$이 유리수라는 가정을 빼면 결론이 거짓일 수 있습니다. $x$가 리우빌 수일 때 $\sqrt{2} - x$를 더하면 $\sqrt{2}$가 되고, $\sqrt{2}$는 대수적 수이므로([[algebraic-number|대수적 수와 초월수]]의 (3)의 (iii)) 리우빌 수가 아닙니다. 더한 수 $\sqrt{2} - x$는 유리수가 아닙니다. 유리수라면 (1)에 의해 $\sqrt{2}$가 리우빌 수가 되기 때문입니다.
:::

## 확인 질문

:::check[x 가 리우빌 수이고 y 가 대수적 수인 실수이면 x + y 는 어떤 수라고 말할 수 있는가?]
초월수입니다. $x$가 초월수이므로 [[arithmetic-of-transcendental-numbers|초월수의 계산]]의 (1)의 (i)에서 나옵니다. $y$가 유리수이면 (1)에 의해 리우빌 수이기도 합니다. $y$가 무리수일 때 $x + y$가 리우빌 수인지는 이 항목의 (1)로는 알 수 없습니다.
:::

:::check[두 리우빌 수의 합이 리우빌 수일 수도 있는가?]
있습니다. $x$가 리우빌 수이면 $x + x = 2x$는 (1)에 의해 리우빌 수입니다. (3)과 합치면, 리우빌 수 둘을 더한 결과는 두 수를 보지 않고는 말할 수 없습니다.
:::
