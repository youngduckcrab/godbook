---
title: 둘째 종류의 최선 유리 근사
title_en: Best Rational Approximation of the Second Kind
aliases: [제2종 최선 근사, 둘째 종류의 최선 근사, 최선 유리 근사, 유리수에 의한 최선 근사, best approximation of the second kind, best rational approximation]
kind: definition
field: number-theory
msc: ["11J04", "11A55"]
level: undergrad
summary: 실수 x 와 기약분수 p/q 에 대하여, 분모가 q 이하인 다른 모든 분수 p′/q′ 보다 |qx − p| < |q′x − p′| 일 때 p/q 를 x 의 둘째 종류의 최선 유리 근사라 한다. 거리 |x − p/q| 대신 분모를 곱한 |qx − p| 로 잰다. √3 에서 분모 3 이하의 것을 가리고, x = 7/2 에서 분모 1 인 두 분수가 모두 최선이 아님을 본다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, rational-and-irrational-numbers, rational-numbers-field, greatest-common-divisor, square-root-exists]
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 用渐近分数逼近实数 소절의 주의, continued-fraction.md:697–698; 第二类最佳逼近 소절, 845–864"
    checked: original
    note: "849–856행은 실수 x 와 유리수 p/q 에 대하여 p′/q′ ≠ p/q 이고 0 < q′ ≤ q 인 모든 분수에서 |qx − p| < |q′x − p′| 이면 p/q 를 x 의 '第二类最佳逼近'(best approximation of the second kind)이라 정의하며, 이 항목의 정의와 같은 부등식이다. 출처는 p/q 를 유리수라고만 적고, 이 항목은 p/q 를 기약분수 꼴로 쓴다고 정한다. 858–864행은 조건을 |x − p/q| < (q′/q)|x − p′/q′| 로 바꿔 적고 첫째 종류(|x − p/q| 로 재는 것)보다 엄격하다고 적는다. 697–698행의 주의는 x = n + 1/2 의 앞의 두 수렴분수 n, n + 1 이 분모가 1 이고 x 까지의 거리가 같아 최선 근사가 아니라고 적으며, 반례 '$x = \\tfrac{7}{2}$에서 분모가 $1$인 분수' 는 같은 발상이다."
  - ref: stein-elementary-number-theory
    loc: 5.2절 Finite Continued Fractions, SAGE Example 5.2.6 뒤의 문단 (p.97)
    checked: original
    note: "p.97 은 연분수의 수렴분수가 그 값의 'best rational approximations' 이고, 위의 π 의 예에서 나열한 수렴분수가 '주어진 크기의 분모로 하는 최선의 유리 근사' 라고 적는다. 책 전체를 'best', 'approximation', 'closer/closest' 로 찾은 범위에서 최선 근사를 부등식으로 정의하는 곳은 없다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것, 유리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것, $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것, 기약분수 꼴은 [[rational-numbers-field|유리수체]]의 (2)의 것이다.

$x$를 실수, $p$를 정수, $q$를 자연수라 하고 $\gcd(p, q) = 1$이라 하자. 곧 $\dfrac{p}{q}$는 기약분수 꼴이다. $\dfrac{p}{q}$가 $x$의 **둘째 종류의 최선 유리 근사**(best rational approximation of the second kind)인 것은 정확히, $1 \le q' \le q$이고 $\dfrac{p'}{q'} \ne \dfrac{p}{q}$인 모든 정수 $p'$, $q'$에 대하여
$$
|qx - p| < |q'x - p'|
$$
일 때이다. 줄여서 $\dfrac{p}{q}$가 $x$의 **최선 근사**라고도 한다.

$p'$, $q'$에는 기약이 아닌 분수도 들어간다. 예를 들어 $\dfrac{2p}{2q}$는 $\dfrac{p}{q}$와 같은 수이므로 비교에서 빠진다.
:::

:::english
Let $x$ be a real number, $p$ an integer and $q$ a positive integer with $\gcd(p, q) = 1$, so that $p/q$ is in reduced form. Then $p/q$ is called a **best rational approximation of the second kind** of $x$ (briefly, a **best approximation** of $x$) if for all integers $p'$, $q'$ with $1 \le q' \le q$ and $p'/q' \ne p/q$ we have
$$
|qx - p| < |q'x - p'|.
$$
Here $p'/q'$ need not be in reduced form; for example $2p/2q$ equals $p/q$ and is excluded from the comparison.
:::

## 직관

분모가 작은 분수만 쓸 수 있을 때 $x$에 가장 가까운 분수를 찾는다고 해 봅시다. 거리 $\Bigl|x - \dfrac{p}{q}\Bigr|$로 재면 분모 $q$를 키울수록 고를 분수가 촘촘해지므로, 분모가 큰 분수가 유리한 것은 당연합니다. 둘째 종류의 최선 근사는 거리에 분모를 곱한 $|qx - p| = q\Bigl|x - \dfrac{p}{q}\Bigr|$로 잽니다. 곧 "$q$걸음 걸은 길이 $qx$가 정수에서 얼마나 벗어났는가"를 봅니다. 분모가 작은 분수에 유리한 잣대이므로, 이 잣대로 분모가 $q$ 이하인 모든 경쟁자를 엄격하게 이겨야 최선 근사입니다.

같은 분모 $q$를 가진 두 분수는 서로 경쟁자이므로, 최선 근사는 분모마다 많아야 하나입니다. 또 분모가 더 작은 분수도 이겨야 하므로, 분모를 키웠는데 $|qx - p|$가 줄지 않으면 최선 근사가 아닙니다.

## 예시와 반례

:::example[$\sqrt{3}$의 분모 $3$ 이하인 최선 근사]
$x = \sqrt{3}$([[square-root-exists|제곱근의 존재]])에서 분모가 $3$ 이하인 분수를 가려 봅니다. $1.7^2 = 2.89 < 3 < 3.0625 = 1.75^2$이므로 $1.7 < \sqrt{3} < 1.75$이고, 따라서 $3.4 < 2\sqrt{3} < 3.5$, $5.1 < 3\sqrt{3} < 5.25$입니다. 분모 $q'$마다 $q'\sqrt{3}$에 가장 가까운 두 정수와의 차는

| $q'$ | 아래 정수와의 차 | 위 정수와의 차 |
|---|---|---|
| $1$ | $\sqrt{3} - 1 > 0.7$ | $0.25 < 2 - \sqrt{3} < 0.3$ |
| $2$ | $0.4 < 2\sqrt{3} - 3 < 0.5$ | $0.5 < 4 - 2\sqrt{3} < 0.6$ |
| $3$ | $0.1 < 3\sqrt{3} - 5 < 0.25$ | $6 - 3\sqrt{3} > 0.75$ |

이고, 다른 정수 $p'$는 이 둘보다 $1$ 이상 더 멀리 있습니다.

- $\tfrac{2}{1}$은 최선 근사입니다. 경쟁자는 분모가 $1$인 다른 분수뿐이고, 그중 가장 가까운 $\tfrac{1}{1}$의 $|\sqrt{3} - 1| > 0.7$도 $|\sqrt{3} - 2| < 0.3$보다 큽니다.
- $\tfrac{1}{1}$은 최선 근사가 아닙니다. 경쟁자 $\tfrac{2}{1}$이 $|\sqrt{3} - 2| < |\sqrt{3} - 1|$로 이깁니다.
- 분모가 $2$인 기약분수는 어느 것도 최선 근사가 아닙니다. 가장 나은 $\tfrac{3}{2}$도 $|2\sqrt{3} - 3| > 0.4$여서, 분모가 더 작은 $\tfrac{2}{1}$의 $|\sqrt{3} - 2| < 0.3$에 집니다.
- $\tfrac{5}{3}$은 최선 근사입니다. $|3\sqrt{3} - 5| < 0.25$이고, 표의 다른 모든 값은 $0.25$보다 큽니다. 분모가 $2$인 $\tfrac{4}{2}$도 $|2\sqrt{3} - 4| > 0.5$로 경쟁자에 들어 있습니다.

분모가 $1, 2, 3$으로 커지는 동안 최선 근사는 $\tfrac{2}{1}$, $\tfrac{5}{3}$ 둘입니다.
:::

:::counterexample[$x = \tfrac{7}{2}$에서 분모가 $1$인 분수]
$x = \tfrac{7}{2}$이면 분모가 $1$인 분수 가운데 가장 가까운 것은 $\tfrac{3}{1}$과 $\tfrac{4}{1}$이고, $|1 \cdot \tfrac{7}{2} - 3| = |1 \cdot \tfrac{7}{2} - 4| = \tfrac{1}{2}$입니다. 부등식이 엄격해야 하므로 $\tfrac{3}{1}$은 경쟁자 $\tfrac{4}{1}$을 이기지 못하고, $\tfrac{4}{1}$도 $\tfrac{3}{1}$을 이기지 못합니다. 다른 정수 $m$은 $|\tfrac{7}{2} - m| \ge \tfrac{3}{2}$이므로 역시 최선 근사가 아닙니다. 따라서 이 $x$는 분모가 $1$인 최선 근사를 갖지 않습니다. 분모가 $2$인 $\tfrac{7}{2}$ 자신은 $|2 \cdot \tfrac{7}{2} - 7| = 0$이고, 다른 경쟁자는 모두 $0$이 아닌 값을 가지므로 최선 근사입니다.
:::

## 확인 질문

:::check[$\tfrac{m}{1}$이 $x$의 최선 근사이면 $|x - m|$은 얼마보다 작은가?]
$\tfrac{1}{2}$보다 작습니다. $|x - m| \ge \tfrac{1}{2}$이라 해 봅시다. $x \ge m + \tfrac{1}{2}$이면, $x \le m + 1$일 때 $|x - (m + 1)| = m + 1 - x \le \tfrac{1}{2} \le |x - m|$이고, $x > m + 1$일 때 $|x - (m + 1)| = x - m - 1 < x - m = |x - m|$입니다. 어느 쪽이든 경쟁자 $\tfrac{m + 1}{1}$을 엄격하게 이기지 못합니다. $x \le m - \tfrac{1}{2}$이면 같은 방법으로 $\tfrac{m - 1}{1}$을 이기지 못합니다.
:::

:::check[서로 다른 두 최선 근사의 분모가 같을 수 있는가?]
없습니다. $\tfrac{p}{q} \ne \tfrac{p'}{q}$가 둘 다 최선 근사이면, 서로가 서로의 경쟁자이므로 $|qx - p| < |qx - p'|$이고 $|qx - p'| < |qx - p|$여야 하는데, 두 부등식은 함께 성립하지 않습니다. 또 분모가 $q' < q$인 최선 근사 $\tfrac{p'}{q'}$와 $\tfrac{p}{q}$가 있으면 $|qx - p| < |q'x - p'|$입니다. 분모가 큰 최선 근사일수록 $|qx - p|$가 엄격하게 작습니다.
:::
