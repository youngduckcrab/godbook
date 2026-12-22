---
title: 유리수체의 비아르키메데스 절댓값
title_en: Non-Archimedean Absolute Values on the Rationals
aliases: [오스트로프스키 정리의 비아르키메데스 경우, p진 절댓값의 거듭제곱, non-archimedean case of Ostrowski's theorem]
kind: theorem
field: number-theory
msc: ["11S99", "12J25", "11A05"]
level: undergrad
summary: "유리수체의 자명하지 않은 비아르키메데스 절댓값은 모두 어떤 소수 p 의 p진 절댓값의 양의 실수 제곱이고, 소수와 지수는 각각 하나로 정해진다. 그 소수는 값이 1 보다 작은 가장 작은 자연수이다. 서로 다른 두 소수의 p진 절댓값은 동치가 아니다."
requires: [absolute-value-on-a-field, non-archimedean-absolute-value, non-archimedean-criterion, p-adic-absolute-value, powers-of-an-absolute-value, equivalent-absolute-values, exponent-of-a-prime-in-a-rational-number, rational-numbers-field, well-ordering-principle, prime-number, divisibility, greatest-common-divisor, bezout-identity, real-power, natural-logarithm]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "13.3 Examples of Valuations, Theorem 13.3.2 (Ostrowski), p.141, 증명의 비아르키메데스 경우, p.141–142"
    checked: original
    note: "출처는 유리수체의 자명하지 않은 절댓값 전체를 한 정리로 분류하고 증명을 두 경우로 나눈다. 이 항목은 그 가운데 비아르키메데스 경우이다. 출처는 값이 1 보다 작은 정수 전체가 정수의 환의 소 아이디얼이라는 것으로 소수 p 를 얻고, 이 항목은 값이 1 보다 작은 가장 작은 자연수를 p 로 잡는다. p 로 나누어떨어지지 않는 정수의 값이 1 이라는 것에서 지수를 정하는 뒷부분은 같다."
  - ref: semmes-p-adic-numbers
    loc: "p.3–4, 식 (17)–(21)과 그 뒤의 문장"
    checked: original
    note: "출처는 이 항목처럼 값이 1 보다 작은 가장 작은 양의 정수 p 를 잡고, p 가 소수라는 것과 식 (20), (21)의 결론을 적는다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Ostrowski.lean:136 (exists_minimal_nat_zero_lt_and_lt_one), :156 (is_prime_of_minimal_nat_zero_lt_and_lt_one), :176 (eq_one_of_not_dvd), :215 (exists_pos_eq_pow_neg), :225 (equiv_padic_of_bounded)"
    checked: original
    note: "증명의 단계와 차례로 맞는다. :225 는 자명하지 않고 자연수에서의 값이 1 이하인 절댓값과 동치인 p진 절댓값의 소수 p 가 정확히 하나라는 정리이고, (3)의 첫 문장에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{Q}$는 [[rational-numbers-field|유리수체]]이고, [[non-archimedean-absolute-value|비아르키메데스 절댓값]]과 자명한 [[absolute-value-on-a-field|절댓값]]은 $\mathbb{Q}$ 위의 것이다. 소수 $p$와 양의 실수 $c$에 대한 $|\cdot|_p^{\,c}$은 [[p-adic-absolute-value|p진 절댓값]] $|\cdot|_p$의 [[powers-of-an-absolute-value|거듭제곱]]이다.

1. (분류) 모든 소수 $p$와 양의 실수 $c$에 대하여 $|\cdot|_p^{\,c}$은 $\mathbb{Q}$ 위의 자명하지 않은 비아르키메데스 절댓값이다. 거꾸로 $|\cdot|$이 $\mathbb{Q}$ 위의 자명하지 않은 비아르키메데스 절댓값이면 $|\cdot| = |\cdot|_p^{\,c}$인 소수 $p$와 양의 실수 $c$의 쌍 $(p, c)$가 정확히 하나 있다.
2. (소수와 지수 찾기) (1)의 $|\cdot|$, $p$, $c$에 대하여 다음이 성립한다.
   - (i) $p$는 $|n| < 1$인 자연수 $n$ 가운데 가장 작은 것이다.
   - (ii) 모든 정수 $n$에서 $|n| \le 1$이고, $|n| < 1$인 것은 정확히 $p \mid n$일 때이다.
   - (iii) $|p| = p^{-c}$이고 $c = -\ln |p|/\ln p$이다.
3. (동치류) $\mathbb{Q}$ 위의 자명하지 않은 비아르키메데스 절댓값은 정확히 한 소수 $p$의 $p$진 절댓값과 [[equivalent-absolute-values|동치]]이다. 특히 $p$와 $\ell$이 서로 다른 소수이면 $|\cdot|_p$와 $|\cdot|_{\ell}$은 동치가 아니다.
:::

:::english
Let $\mathbb{Q}$ be the field of rational numbers; absolute values below are on $\mathbb{Q}$. For a prime $p$ and a positive real number $c$, $|\cdot|_p^{\,c}$ is the $c$th power of the $p$-adic absolute value $|\cdot|_p$.

1. (Classification) For every prime $p$ and every positive real number $c$, $|\cdot|_p^{\,c}$ is a nontrivial non-archimedean absolute value on $\mathbb{Q}$. Conversely, if $|\cdot|$ is a nontrivial non-archimedean absolute value on $\mathbb{Q}$, there is exactly one pair $(p, c)$ of a prime $p$ and a positive real number $c$ with $|\cdot| = |\cdot|_p^{\,c}$.
2. (Finding the prime and the exponent) For $|\cdot|$, $p$, $c$ as in (1), the following hold.
   - (i) $p$ is the least natural number $n$ with $|n| < 1$.
   - (ii) $|n| \le 1$ for every integer $n$, and $|n| < 1$ if and only if $p \mid n$.
   - (iii) $|p| = p^{-c}$ and $c = -\ln |p|/\ln p$.
3. (Equivalence classes) A nontrivial non-archimedean absolute value on $\mathbb{Q}$ is equivalent to the $p$-adic absolute value for exactly one prime $p$. In particular, if $p$ and $\ell$ are distinct primes, $|\cdot|_p$ and $|\cdot|_{\ell}$ are not equivalent.
:::

## 직관

$p$진 절댓값을 만들 때 우리는 소수 $p$를 먼저 골랐습니다. 이 정리는 순서를 뒤집습니다. 강한 삼각부등식을 만족하는 자명하지 않은 절댓값이 하나 주어지면, 그 안에 소수가 이미 숨어 있습니다.

숨은 소수는 값이 $1$보다 작은 정수들을 모아 보면 나타납니다. 비아르키메데스 절댓값에서 정수의 값은 모두 $1$ 이하입니다. 값이 정확히 $1$인 정수끼리 곱하면 값이 다시 $1$이므로, 값이 $1$보다 작은 가장 작은 자연수는 더 작은 두 수의 곱으로 쪼개질 수 없습니다. 그래서 소수입니다. 다른 소수가 함께 $1$보다 작은 값을 가질 수는 없습니다. 서로소인 두 정수로는 $1$을 만들 수 있는데, 두 수의 값이 모두 $1$보다 작으면 강한 삼각부등식 때문에 $1$의 값도 $1$보다 작아지기 때문입니다.

소수가 정해지면 남는 자유는 $p$의 값을 $0$과 $1$ 사이의 어떤 수로 할지뿐이고, 그것이 지수 $c$입니다.

## 증명

:::idea
값이 $1$보다 작은 가장 작은 자연수 $p$를 잡아 소수임을 보이고, $p$로 나누어떨어지지 않는 정수의 값이 $1$임을 베주 항등식으로 보입니다. 그러면 유리수의 값은 $p$의 지수만으로 정해집니다.
:::

:::hint
$p \nmid n$이면 $px + ny = 1$인 정수 $x$, $y$가 있습니다. $|n| < 1$이라면 $|1|$은 어떻게 될까요?
:::

:::proof
[[rational-numbers-field|유리수체]]의 (5)에 의해 정수 $n$은 $\mathbb{Q}$에서 단위원의 정수배 $n \cdot 1$이다.

**거꾸로 방향의 존재.** $|\cdot|$이 $\mathbb{Q}$ 위의 자명하지 않은 비아르키메데스 절댓값이라 하자. [[non-archimedean-criterion|정수의 절댓값으로 하는 비아르키메데스 판정]]의 (1)에 의해 모든 자연수 $n$에서 $|n| \le 1$이고, $|-n| = |n|$이고 $|0| = 0$이므로 모든 정수 $n$에서 $|n| \le 1$이다.

*값이 $1$보다 작은 자연수가 있다.* 없다면 모든 자연수의 값이 $1$이다. $0$이 아닌 유리수는 $\pm a b^{-1}$($a$, $b$는 자연수) 꼴이므로 [[absolute-value-on-a-field|체 위의 절댓값]]의 (1)에 의해 그 값도 $1$이고, $|\cdot|$은 자명하다. 가정과 어긋난다.

*$p$는 소수이다.* [[well-ordering-principle|정렬 원리]]에 의해 $|n| < 1$인 자연수 $n$ 가운데 가장 작은 것이 있다. 그것을 $p$라 하자. $|1| = 1$이므로 $p \ge 2$이다. $p$가 소수가 아니라면 $p = dm$이고 $1 < d < p$인 자연수 $d$, $m$이 있다. $d > 1$이므로 $m < p$이다. $p$를 고른 방법에 의해 $|d| = |m| = 1$이므로 $|p| = |d|\,|m| = 1$이 되어 모순이다.

*$p \nmid n$인 정수 $n$의 값은 $1$이다.* $\gcd(p, n)$은 소수 $p$의 양의 약수이므로 $1$이거나 $p$이고, $p \nmid n$이므로 $1$이다. [[bezout-identity|베주 항등식]]에 의해 $px + ny = 1$인 정수 $x$, $y$가 있다. $|n| < 1$이라면 $|x| \le 1$, $|y| \le 1$이므로 $|px| < 1$이고 $|ny| < 1$이며
$$
\begin{aligned}
1 &= |px + ny| \\
&\le \max\{|px|,\ |ny|\} < 1
\end{aligned}
$$
이 되어 모순이다. 따라서 $|n| = 1$이다. 한편 $n = pn'$인 정수 $n'$이 있으면 $|n| = |p|\,|n'| \le |p| < 1$이다. 이로써 (2)의 (ii)의 내용이 이 $p$에서 성립한다.

*지수.* $0 < |p| < 1$이므로 $\ln |p| < 0 < \ln p$이고, $c = -\ln |p|/\ln p$는 양수이다. $\ln(p^{-c}) = -c \ln p = \ln |p|$이므로 $p^{-c} = |p|$이다. $x$가 $0$이 아닌 유리수이고 $x$에서 $p$의 지수가 $k$라 하자. [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (2)의 (i)과 (ii)에 의해 $x$는 $p^k u v^{-1}$이고 $p \nmid u$, $p \nmid v$인 정수 $u$, $v$가 있다. $|u| = |v| = 1$이므로
$$
\begin{aligned}
|x| &= |p|^k = (p^{-c})^k \\
&= (p^{-k})^c = |x|_p^{\,c}
\end{aligned}
$$
이다. $x = 0$이면 양변이 $0$이다. 따라서 $|\cdot| = |\cdot|_p^{\,c}$이다.

**유일성과 (2).** $\ell$이 소수이고 $b$가 양의 실수이며 $|\cdot| = |\cdot|_{\ell}^{\,b}$이라 하자. [[powers-of-an-absolute-value|절댓값의 거듭제곱]]의 (1)의 (ii)에 의해 정수 $n$에 대하여 $|n| < 1$인 것은 $|n|_{\ell} < 1$인 것과 같고, [[p-adic-absolute-value|p진 절댓값]]의 (3)의 (i)과 (iii)에 의해 이것은 $\ell \mid n$인 것과 같다. 따라서 $\ell$은 $|n| < 1$인 가장 작은 자연수이고 $\ell = p$이다. 또 $|p| = (1/p)^b = p^{-b}$이므로 $b = -\ln |p|/\ln p = c$이다. 곧 쌍은 하나뿐이고 (2)의 (i)과 (iii)이 성립한다. (2)의 (ii)는 위에서 보였다.

**(1)의 첫 문장.** $|\cdot|_p$는 [[p-adic-absolute-value|p진 절댓값]]의 (1)에 의해 자명하지 않은 비아르키메데스 절댓값이다. [[powers-of-an-absolute-value|절댓값의 거듭제곱]]의 (2)에 의해 $|\cdot|_p^{\,c}$은 비아르키메데스 절댓값이고, 같은 항목의 (5)의 (iii)에 의해 자명하지 않다.

**(3).** 먼저 둘째 문장을 보인다. $p \ne \ell$이면 $|p|_p = 1/p < 1$이지만 [[p-adic-absolute-value|p진 절댓값]]의 (2)의 (i)에 의해 $|p|_{\ell} = 1$이다. [[equivalent-absolute-values|동치인 절댓값]]의 (1)의 조건 (b)가 성립하지 않으므로 둘은 동치가 아니다. 첫 문장에서 그런 소수가 있다는 것은 (1)과 같은 항목의 조건 (c)에서 나온다. 두 소수 $p$, $\ell$에서 모두 동치이면 같은 항목의 (2)에 의해 $|\cdot|_p$와 $|\cdot|_{\ell}$이 동치이므로 $p = \ell$이다.
:::

## 예시와 반례

:::example[값 하나에서 전체를 읽기]
$|\cdot|$이 $\mathbb{Q}$ 위의 비아르키메데스 절댓값이고 $|5| = 1/2$이라 합시다. $|5|$가 $0$도 $1$도 아니므로 자명하지 않고, (2)의 (ii)에 의해 $p \mid 5$이므로 $p = 5$입니다. $c$를 구하지 않아도 모든 값을 알 수 있습니다. $5$로 나누어떨어지지 않는 정수의 값은 $1$이므로 $50 = 2 \cdot 5^2$의 값은 $1/4$이고 $|1/50| = 4$입니다.
:::

:::counterexample[두 소수를 함께 쓰는 함수]
$\mathbb{Q}$에서 $g(x) = |x|_2\,|x|_3$으로 정합시다. $g$는 $0$에서만 $0$이고 곱을 곱으로 보냅니다. 그러나 $g(3) = 1/3$이고 $g(-2) = 1/2$인데 $g(3 + (-2)) = g(1) = 1$입니다. $1/3 + 1/2 < 1$이므로 삼각부등식부터 성립하지 않고, $g$는 절댓값이 아닙니다. $2$와 $3$이 함께 $1$보다 작은 값을 가질 수 없다는 증명의 논법이 여기서 그대로 보입니다.
:::

## 확인 질문

:::check[$\mathbb{Q}$ 위의 비아르키메데스 절댓값이 $|6| = 1/4$, $|2| = 1$을 만족합니다. $|9/2|$는 얼마일까요?]
$1/16$입니다. $|3| = |6|\,|2|^{-1} = 1/4$이므로 $p = 3$이고, $|9/2| = |3|^2\,|2|^{-1} = 1/16$입니다.
:::

:::check[$\mathbb{Q}$ 위의 비아르키메데스 절댓값에서 $|10| < 1$이고 $|15| < 1$입니다. $|7|$은 얼마일까요?]
$1$입니다. $|10|$이 $1$보다 작은 값이고 $10 \ne 0$이므로 이 절댓값은 자명하지 않습니다. (2)의 (ii)에 의해 소수 $p$는 $10$과 $15$를 모두 나누므로 그 차 $5$도 나누고, $p = 5$입니다. $5 \nmid 7$이므로 $|7| = 1$입니다.
:::
