---
title: 오스트로프스키 정리
title_en: Ostrowski's Theorem
aliases: [오스트로프스키의 정리, 유리수체의 절댓값의 분류, 유리수체의 절댓값의 완전한 목록, Ostrowski theorem, classification of absolute values on the rationals]
kind: theorem
field: number-theory
msc: ["11S99", "12J10", "12J25"]
level: undergrad
summary: "유리수체 위의 절댓값은 자명한 절댓값, 보통 절댓값의 0 보다 크고 1 이하인 실수 제곱, 소수 p 의 p진 절댓값의 양의 실수 제곱뿐이다. 동치인 것을 하나로 보면 자명한 것, 보통 절댓값, 소수마다 하나씩의 p진 절댓값이 남고, 이들은 서로 동치가 아니다. 어느 것인지는 자연수에서의 값으로 알아볼 수 있다."
requires: [absolute-value-on-a-field, non-archimedean-absolute-value, p-adic-absolute-value, powers-of-an-absolute-value, equivalent-absolute-values, non-archimedean-absolute-values-on-the-rationals, archimedean-absolute-values-on-the-rationals, rational-numbers-field, prime-number]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "13.3 Examples of Valuations, Theorem 13.3.2 (Ostrowski), p.141, 증명 p.141–143"
    checked: original
    note: "출처의 정리는 유리수체의 자명하지 않은 절댓값이 p진 절댓값이나 보통 절댓값과 동치라는 것이고, (2)에서 자명한 것을 뺀 것에 해당한다. 증명의 두 경우는 이 항목이 인용하는 두 항목에 나누어 실려 있고, 이 항목은 둘을 합친다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Ostrowski.lean:445 (equiv_real_or_padic), :452 (not_real_isEquiv_padic)"
    checked: original
    note: ":445 는 자명하지 않은 절댓값이 보통 절댓값과 동치이거나 정확히 한 소수의 p진 절댓값과 동치라는 정리이고, :452 는 보통 절댓값이 p진 절댓값과 동치가 아니라는 것이다. 둘을 합친 것이 (2)에서 자명한 것을 뺀 것이다."
  - ref: semmes-p-adic-numbers
    loc: "p.2–4, 식 (11)–(21)과 그 뒤의 문장"
    checked: original
    note: "출처는 값이 1 보다 큰 정수가 있는지로 아르키메데스인 경우와 아닌 경우를 나누고, 뒤의 경우에 0 이 아닌 정수의 값이 모두 1 인지를 다시 나눈다. (3)의 구분과 같은 순서이다. 출처는 이 결과에 이름을 붙이지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{Q}$는 [[rational-numbers-field|유리수체]]이고 $|\cdot|_{\infty}$는 그 보통 절댓값([[absolute-value-on-a-field|체 위의 절댓값]]의 (4)), $|\cdot|_p$는 [[prime-number|소수]] $p$의 [[p-adic-absolute-value|p진 절댓값]]이다. 절댓값은 모두 $\mathbb{Q}$ 위의 것이고, $|\cdot|^c$은 [[powers-of-an-absolute-value|절댓값의 거듭제곱]]의 것이며, 동치는 [[equivalent-absolute-values|동치인 절댓값]]의 뜻이다.

1. (완전한 목록) 다음은 모두 $\mathbb{Q}$ 위의 절댓값이고, $\mathbb{Q}$ 위의 모든 절댓값은 다음 가운데 정확히 한 종류에 든다.
   - (i) 자명한 절댓값
   - (ii) $0 < c \le 1$인 실수 $c$에 대한 $|\cdot|_{\infty}^{\,c}$
   - (iii) 소수 $p$와 양의 실수 $c$에 대한 $|\cdot|_p^{\,c}$

   (ii)의 절댓값은 $c$를, (iii)의 절댓값은 쌍 $(p, c)$를 하나로 정한다.
2. (동치류의 완전한 목록) $\mathbb{Q}$ 위의 모든 절댓값은 다음 가운데 정확히 하나와 동치이다: 자명한 절댓값, $|\cdot|_{\infty}$, 소수 $p$마다 하나씩의 $|\cdot|_p$. 특히 이들은 어느 둘도 서로 동치가 아니다.
3. (자연수에서의 값으로 알아보기) $|\cdot|$이 $\mathbb{Q}$ 위의 절댓값이라 하자.
   - (i) $|\cdot|$이 자명한 것은 정확히 모든 자연수 $n$에서 $|n| = 1$일 때이다.
   - (ii) $|\cdot|$이 $|\cdot|_{\infty}$와 동치인 것은 정확히 $|2| > 1$일 때이다. 이때 $2$ 이상인 모든 자연수 $n$에서 $|n| > 1$이다.
   - (iii) $|\cdot|$이 어떤 소수의 $p$진 절댓값과 동치인 것은 정확히 $|n| < 1$인 자연수 $n$이 있을 때이다. 이때 그 소수는 그런 자연수 가운데 가장 작은 것이다.
4. (동치류의 대표) $|\cdot|_{\infty}$와 동치이고 $|2| = 2$인 절댓값은 $|\cdot|_{\infty}$뿐이다. 소수 $p$에 대하여, $|\cdot|_p$와 동치이고 $|p| = 1/p$인 절댓값은 $|\cdot|_p$뿐이다.
:::

:::english
Let $\mathbb{Q}$ be the field of rational numbers, $|\cdot|_{\infty}$ its usual absolute value, and $|\cdot|_p$ the $p$-adic absolute value for a prime $p$. All absolute values are on $\mathbb{Q}$, $|\cdot|^c$ denotes a power of an absolute value, and "equivalent" is meant in the sense of equivalent absolute values.

1. (Complete list) The following are absolute values on $\mathbb{Q}$, and every absolute value on $\mathbb{Q}$ belongs to exactly one of these kinds:
   - (i) the trivial absolute value;
   - (ii) $|\cdot|_{\infty}^{\,c}$ for a real number $c$ with $0 < c \le 1$;
   - (iii) $|\cdot|_p^{\,c}$ for a prime $p$ and a positive real number $c$.

   An absolute value of kind (ii) determines $c$, and one of kind (iii) determines the pair $(p, c)$.
2. (Complete list of equivalence classes) Every absolute value on $\mathbb{Q}$ is equivalent to exactly one of the following: the trivial absolute value, $|\cdot|_{\infty}$, and one $|\cdot|_p$ for each prime $p$. In particular no two of these are equivalent.
3. (Recognition by values at natural numbers) Let $|\cdot|$ be an absolute value on $\mathbb{Q}$.
   - (i) $|\cdot|$ is trivial if and only if $|n| = 1$ for every natural number $n$.
   - (ii) $|\cdot|$ is equivalent to $|\cdot|_{\infty}$ if and only if $|2| > 1$. In that case $|n| > 1$ for every natural number $n \ge 2$.
   - (iii) $|\cdot|$ is equivalent to the $p$-adic absolute value for some prime if and only if there is a natural number $n$ with $|n| < 1$. In that case the prime is the least such natural number.
4. (Representatives of the classes) The only absolute value equivalent to $|\cdot|_{\infty}$ with $|2| = 2$ is $|\cdot|_{\infty}$. For a prime $p$, the only absolute value equivalent to $|\cdot|_p$ with $|p| = 1/p$ is $|\cdot|_p$.
:::

## 직관

유리수에 크기를 매기는 방법은 생각보다 적습니다. 곱셈을 지키고 삼각부등식을 만족하게 하려면, 보통의 크기로 재거나, 소수 하나를 골라 그것으로 몇 번 나누어지는지를 재거나, 아무것도 구별하지 않아야 합니다. 거듭제곱해서 눈금만 바꾼 것을 같은 것으로 보면 이것이 전부입니다.

곱셈만 생각하면 선택지는 훨씬 많습니다. 소수마다 양수를 하나씩 마음대로 정하고 곱으로 넓히면 곱셈을 지키는 함수가 되기 때문입니다. 삼각부등식이 그 자유를 거의 다 빼앗습니다. 한 소수의 값이 $1$보다 작으면 다른 소수의 값은 모두 $1$이어야 하고, $2$의 값이 $1$보다 크면 다른 모든 자연수의 값까지 한꺼번에 정해집니다.

그래서 어떤 절댓값인지 알아보는 일도 쉽습니다. 먼저 $2$의 값이 $1$보다 큰지 봅니다. 크면 보통 절댓값의 거듭제곱입니다. 그렇지 않으면 값이 $1$보다 작은 자연수를 찾습니다. 있으면 그 가운데 가장 작은 것이 소수 $p$이고, 없으면 자명한 절댓값입니다.

## 증명

:::idea
절댓값을 자명한 것, 자명하지 않은 비아르키메데스인 것, 아르키메데스인 것으로 나눕니다. 뒤의 두 경우는 이미 분류되어 있으므로, 세 경우가 겹치지 않는다는 것과 각 경우를 자연수의 값으로 구별하는 방법만 확인하면 됩니다.
:::

:::hint
비아르키메데스인지 아닌지는 동치인 절댓값끼리 함께 갖는 성질입니다.
:::

:::hint
(3)은 세 경우에 각각 $|2|$와 자연수의 값이 어떻게 되는지를 적어 놓고 비교하면 됩니다.
:::

:::proof
이 증명에서 "비아르키메데스 분류"는 [[non-archimedean-absolute-values-on-the-rationals|유리수체의 비아르키메데스 절댓값]]을, "아르키메데스 분류"는 [[archimedean-absolute-values-on-the-rationals|유리수체의 아르키메데스 절댓값]]을 가리킨다.

**(1).** 자명한 절댓값은 비아르키메데스 절댓값이다([[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (5)). 따라서 $\mathbb{Q}$ 위의 모든 절댓값은 자명한 것, 자명하지 않은 비아르키메데스인 것, 아르키메데스인 것 가운데 정확히 하나이다. 비아르키메데스 분류의 (1)에 의해 둘째 것은 정확히 (iii)의 절댓값이고 쌍 $(p, c)$는 하나로 정해진다. 아르키메데스 분류의 (1)에 의해 셋째 것은 정확히 (ii)의 절댓값이고 $c$는 하나로 정해진다. 두 분류는 (ii)와 (iii)이 모두 절댓값이라는 것도 말한다.

**(2).** (1)에 의해 모든 절댓값은 자명하거나 $|\cdot|_{\infty}^{\,c}$이거나 $|\cdot|_p^{\,c}$이고, 뒤의 두 경우에는 [[equivalent-absolute-values|동치인 절댓값]]의 (1)의 (c)에 의해 각각 $|\cdot|_{\infty}$, $|\cdot|_p$와 동치이다. 그러므로 모든 절댓값은 목록의 것 가운데 적어도 하나와 동치이다.

목록의 두 절댓값이 서로 동치가 아님을 보인다. 자명한 절댓값과 동치인 것은 자기 자신뿐이고(동치인 절댓값의 (3)), $|\cdot|_{\infty}$와 $|\cdot|_p$는 자명하지 않다. $|\cdot|_p$는 비아르키메데스이고 $|\cdot|_{\infty}$는 아르키메데스이므로 둘은 동치가 아니다(동치인 절댓값의 (4)). 서로 다른 두 소수 $p$, $\ell$에 대하여 $|\cdot|_p$와 $|\cdot|_{\ell}$은 동치가 아니다(비아르키메데스 분류의 (3)). 동치는 동치관계이므로(동치인 절댓값의 (2)) 한 절댓값이 목록의 둘과 동치이면 그 둘이 서로 동치가 되어 모순이다. 따라서 정확히 하나와 동치이다.

**(3).** (1)의 세 종류에서 자연수의 값은 다음과 같다.

- 자명한 절댓값에서는 모든 자연수 $n$에서 $|n| = 1$이다.
- (ii)의 절댓값에서는 $2$ 이상인 모든 자연수 $n$에서 $|n| > 1$이다(아르키메데스 분류의 (2)의 (ii)). 특히 $|2| > 1$이다. 또 $|1| = 1$이므로 $|n| < 1$인 자연수는 없다.
- (iii)의 절댓값에서는 모든 자연수 $n$에서 $|n| \le 1$이다. 특히 $|2| \le 1$이다. 또 $p$는 $|n| < 1$인 자연수 $n$ 가운데 가장 작은 것이다(비아르키메데스 분류의 (2)의 (i), (ii)).

그러므로 모든 자연수의 값이 $1$인 것은 자명한 절댓값뿐이고, $|2| > 1$인 것은 (ii)의 절댓값뿐이며, 값이 $1$보다 작은 자연수가 있는 것은 (iii)의 절댓값뿐이다. (2)와 그 증명에 의해 (ii)의 절댓값은 정확히 $|\cdot|_{\infty}$와 동치인 절댓값이고, (iii)의 절댓값은 정확히 어떤 소수의 $p$진 절댓값과 동치인 절댓값이며, 그 소수는 (iii)의 $p$이다.

**(4).** $|\cdot|$이 $|\cdot|_{\infty}$와 동치이고 $|2| = 2$라 하자. (3)의 (ii)에 의해 $|\cdot| = |\cdot|_{\infty}^{\,c}$이고, 아르키메데스 분류의 (2)의 (i)에 의해 $c = \ln |2|/\ln 2 = 1$이다. 따라서 $|\cdot| = |\cdot|_{\infty}$이다([[powers-of-an-absolute-value|절댓값의 거듭제곱]]의 (1)의 (iii)). $|\cdot|$이 $|\cdot|_p$와 동치이고 $|p| = 1/p$이면 (2)에 의해 $|\cdot| = |\cdot|_p^{\,c}$이고, 비아르키메데스 분류의 (2)의 (iii)에 의해 $c = -\ln(1/p)/\ln p = 1$이므로 $|\cdot| = |\cdot|_p$이다. 거꾸로 $|2|_{\infty} = 2$이고 $|p|_p = 1/p$이므로([[p-adic-absolute-value|p진 절댓값]]의 (2)의 (i)) 두 절댓값은 조건을 만족한다.
:::

## 예시와 반례

:::example[값 하나로 절댓값 알아내기]
$\mathbb{Q}$ 위의 절댓값이 $|2| = 1/3$을 만족한다고 합시다. (3)에 의해 이것은 $2$진 절댓값의 거듭제곱 $|\cdot|_2^{\,c}$이고 $2^{-c} = 1/3$입니다. 그러면 다른 값도 모두 정해집니다. 예컨대 $|6| = |2|\,|3| = 1/3$이고 $|5/4| = 1/|2|^2 = 9$입니다.

$|2| = \sqrt{2}$라면 $|\cdot|_{\infty}^{\,1/2}$이고, $|9| = 3$입니다.
:::

:::example[2의 값이 1이면 다른 자연수를 보아야 한다]
$|2| = 1$이라는 것만으로는 절댓값이 정해지지 않습니다. 자명한 절댓값도, $|\cdot|_3$도, $|\cdot|_5^{\,2}$도 $2$에서의 값이 $1$입니다. (3)에 의해 $|\cdot|_{\infty}$와 동치가 아니라는 것만 알 수 있습니다.
:::

:::counterexample[두 p진 절댓값의 곱]
$g(x) = |x|_2\,|x|_3$으로 정한 함수 $g : \mathbb{Q} \to \mathbb{R}$는 $g(xy) = g(x)g(y)$를 만족하고 $x = 0$에서만 $0$이지만 절댓값이 아닙니다. $4 + (-3) = 1$인데 $g(4) = 1/4$, $g(-3) = 1/3$이고 $g(1) = 1 > 1/4 + 1/3$이기 때문입니다. 두 소수의 값이 함께 $1$보다 작은 절댓값은 (1)의 목록에 없습니다.
:::

## 확인 질문

:::check[$\mathbb{Q}$ 위의 절댓값이 $|10| < 1$이고 $|4| = 1$을 만족하면 어느 소수의 $p$진 절댓값과 동치일까요?]
값이 $1$보다 작은 자연수가 있으므로 (3)에 의해 어떤 소수 $p$에 대하여 $|\cdot|_p^{\,c}$입니다. $|2|^2 = |4| = 1$에서 $|2| = 1$이고, $|2|\,|5| = |10| < 1$이므로 $|5| < 1$입니다. $|\cdot|_p^{\,c}$에서 값이 $1$보다 작은 정수는 $p$로 나누어떨어지는 것이므로 $p \mid 5$, 곧 $p = 5$입니다.
:::

:::check[(1)의 (iii)에서는 $c$가 아무 양수여도 되는데 (ii)에서는 왜 $c \le 1$이어야 할까요?]
$c > 1$이면 $|1 + 1|_{\infty}^{\,c} = 2^c > 2 = |1|_{\infty}^{\,c} + |1|_{\infty}^{\,c}$이므로 삼각부등식이 깨집니다. $p$진 절댓값은 더 강한 부등식 $|x + y|_p \le \max\{|x|_p, |y|_p\}$를 만족하고, 이 부등식은 양변을 $c$제곱해도 그대로입니다.
:::
