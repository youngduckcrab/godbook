---
title: 유리수체의 아르키메데스 절댓값
title_en: Archimedean Absolute Values on the Rationals
aliases: [오스트로프스키 정리의 아르키메데스 경우, 보통 절댓값의 거듭제곱, archimedean case of Ostrowski's theorem]
kind: theorem
field: number-theory
msc: ["12J15", "11A63", "12J10"]
level: undergrad
summary: "유리수체의 아르키메데스 절댓값은 모두 보통 절댓값의 c제곱이고, c 는 0 보다 크고 1 이하인 하나뿐인 실수이다. 따라서 모두 보통 절댓값과 동치이다. 증명은 자연수를 다른 자연수의 거듭제곱으로 전개해 얻는, 모든 절댓값에서 성립하는 어림에서 나온다."
requires: [absolute-value-on-a-field, non-archimedean-absolute-value, non-archimedean-criterion, powers-of-an-absolute-value, equivalent-absolute-values, rational-numbers-field, division-theorem, absolute-value, power-of-a-real-number, real-power, natural-logarithm, laws-of-logarithm, archimedean-property, nth-root, limits-of-nth-roots, limits-preserve-inequalities, p-adic-absolute-value, square-root-exists]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "13.3 Examples of Valuations, Theorem 13.3.2 (Ostrowski), p.141, 증명의 아르키메데스 경우와 식 (13.3.1), (13.3.2), p.142–143"
    checked: original
    note: "출처의 정리 가운데 아르키메데스 경우이다. 출처는 자연수를 a진법으로 전개하고 거듭제곱의 지수를 키워 (4)와 같은 어림을 얻은 뒤 두 정수의 자리를 바꾸어 견준다. (2)의 (ii)는 식 (13.3.1) 뒤의 괄호 안의 말이다. 이 항목은 자릿수의 합 대신 나눗셈 정리와 귀납으로 어림한다. p.143 에 'Our assumption that |·| is nonarchimedean implies' 로 시작하는 문장이 있는데, 이 부분은 절댓값이 아르키메데스인 경우를 다루고 있다."
  - ref: semmes-p-adic-numbers
    loc: "p.2–3, 식 (11)–(16)"
    checked: original
    note: "출처도 유리수체의 아르키메데스 경우를 자연수의 전개와 로그로 어림해 보통 절댓값의 거듭제곱임을 보인다. 지수는 N(x) 가 |x| 의 a제곱의 상수배 이하가 되는 양수 a 전체의 하한으로 잡는다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Ostrowski.lean:271 (apply_le_sum_digits), :295 (one_lt_of_not_bounded), :382 (le_pow_log), :407 (equiv_real_of_unbounded)"
    checked: original
    note: ":295 는 (2)의 (ii), :382 는 (4)를 두 자연수가 모두 1 보다 크고 절댓값이 아르키메데스일 때 적은 꼴, :407 은 (3)에 해당한다. :271 은 자릿수로 하는 어림이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{Q}$는 [[rational-numbers-field|유리수체]]이고 $|\cdot|_{\infty}$는 그 보통 절댓값이다. 아르키메데스 절댓값은 비아르키메데스가 아닌 절댓값이다([[non-archimedean-absolute-value|비아르키메데스 절댓값]]). $|\cdot|_{\infty}^{\,c}$은 [[powers-of-an-absolute-value|절댓값의 거듭제곱]]의 것이고, 실수 제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

1. (분류) $0 < c \le 1$인 모든 실수 $c$에 대하여 $|\cdot|_{\infty}^{\,c}$은 $\mathbb{Q}$ 위의 아르키메데스 절댓값이다. 거꾸로 $|\cdot|$이 $\mathbb{Q}$ 위의 아르키메데스 절댓값이면 $|\cdot| = |\cdot|_{\infty}^{\,c}$인 양의 실수 $c$가 정확히 하나 있고, $c \le 1$이다.
2. (지수 찾기) (1)의 $|\cdot|$과 $c$에 대하여 다음이 성립한다.
   - (i) $c = \ln |2|/\ln 2$이고, $2$ 이상인 모든 자연수 $n$에서 $c = \ln |n|/\ln n$이다.
   - (ii) $2$ 이상인 모든 자연수 $n$에서 $|n| > 1$이다.
3. (동치류) $\mathbb{Q}$ 위의 아르키메데스 절댓값은 모두 $|\cdot|_{\infty}$와 [[equivalent-absolute-values|동치]]이다.
4. (모든 절댓값에서 성립하는 어림) $|\cdot|$이 $\mathbb{Q}$ 위의 아무 [[absolute-value-on-a-field|절댓값]]이고 $m$, $n$이 자연수이며 $m \ge 2$이면
   $$
   |n| \le \bigl(\max\{1,\ |m|\}\bigr)^{\ln n/\ln m}
   $$
   이다.
:::

:::english
Let $\mathbb{Q}$ be the field of rational numbers and $|\cdot|_{\infty}$ its usual absolute value. An archimedean absolute value is one that is not non-archimedean.

1. (Classification) For every real number $c$ with $0 < c \le 1$, $|\cdot|_{\infty}^{\,c}$ is an archimedean absolute value on $\mathbb{Q}$. Conversely, if $|\cdot|$ is an archimedean absolute value on $\mathbb{Q}$, there is exactly one positive real number $c$ with $|\cdot| = |\cdot|_{\infty}^{\,c}$, and $c \le 1$.
2. (Finding the exponent) For $|\cdot|$ and $c$ as in (1), the following hold.
   - (i) $c = \ln |2|/\ln 2$, and $c = \ln |n|/\ln n$ for every natural number $n \ge 2$.
   - (ii) $|n| > 1$ for every natural number $n \ge 2$.
3. (Equivalence class) Every archimedean absolute value on $\mathbb{Q}$ is equivalent to $|\cdot|_{\infty}$.
4. (An estimate valid for every absolute value) If $|\cdot|$ is any absolute value on $\mathbb{Q}$ and $m, n$ are natural numbers with $m \ge 2$, then $|n| \le (\max\{1, |m|\})^{\ln n/\ln m}$.
:::

## 직관

$2$의 값을 알면 $3$의 값을 알 수 있을까요? 곱셈만으로는 알 수 없습니다. $2$를 아무리 곱해도 $3$이 되지 않기 때문입니다. 그런데 절댓값에는 삼각부등식이 있고, $3$의 큰 거듭제곱은 $2$의 거듭제곱 몇 개를 더해 적을 수 있습니다.

$3^k$를 이진법으로 적으면 자릿수는 $k$에 대략 비례합니다. 그래서 $|3|^k$는 "자릿수 곱하기 $|2|$의 거듭제곱" 정도로 눌립니다. 자릿수라는 군더더기는 $k$에 비례해서만 커지고, $k$제곱근을 취하면 $1$로 사라집니다. 남는 것이 (4)의 깨끗한 어림입니다.

(4)에서 $m$과 $n$의 자리를 바꾸면 반대쪽 부등식도 나옵니다. 두 부등식이 맞물려 $\ln |n|/\ln n$이 $n$에 관계없는 하나의 수가 되고, 이 수가 지수 $c$입니다. 비아르키메데스 절댓값에서는 정수의 값이 모두 $1$ 이하라 (4)가 $|n| \le 1$이라는 말에 그치고, 이런 맞물림이 일어나지 않습니다.

## 증명

:::idea
$n^k$를 $m$으로 되풀이해 나누어 $|n|^k$를 누르고, $k$제곱근의 극한을 취해 (4)를 얻습니다. 그다음 $m$과 $n$의 자리를 바꾸어 (4)를 두 번 씁니다.
:::

:::hint
$n < m^{s+1}$이면 $|n| \le m(s+1)M^s$임을 $s$에 대한 귀납으로 보여 봅시다. 여기서 $M = \max\{1, |m|\}$입니다.
:::

:::proof
[[rational-numbers-field|유리수체]]의 (5)와 [[absolute-value-on-a-field|체 위의 절댓값]]의 (2)의 (iii)에 의해, $0$ 이상인 모든 정수 $n$에서 $|n| \le n$이다.

**(4).** $M = \max\{1, |m|\}$로 두자. $M \ge 1$이다.

*보조 부등식.* $s$가 $0$ 이상인 정수이고 $n$이 $n < m^{s+1}$인 자연수이면
$$
|n| \le m(s + 1)M^s
$$
임을 $s$에 대한 귀납으로 보인다. $s = 0$이면 $|n| \le n < m$이다. $s$에서 성립한다고 하고 $n < m^{s+2}$라 하자. [[division-theorem|나눗셈 정리]]에 의해 $n = qm + r$이고 $0 \le r < m$인 정수 $q$, $r$가 있고, $n > 0$이므로 $q \ge 0$이다. $q = 0$이면 $|n| = |r| \le r < m$이고, 이것은 $m(s + 2)M^{s+1}$ 이하이다. $q \ge 1$이면 $qm \le n < m^{s+2}$에서 $q < m^{s+1}$이므로 귀납 가정에 의해
$$
\begin{aligned}
|n| &\le |q|\,|m| + |r| \\
&\le m(s + 1)M^s \cdot M + m \\
&\le m(s + 2)M^{s+1}
\end{aligned}
$$
이다.

*지수를 키우기.* $n$이 자연수이고 $\lambda = \ln n/\ln m$이라 하자. $n \ge 1$이고 $m \ge 2$이므로 $\lambda \ge 0$이고 $n = m^{\lambda}$이다. $k$를 자연수라 하자. [[archimedean-property|아르키메데스 성질]]의 (4)에 의해 $s \le k\lambda < s + 1$인 $0$ 이상인 정수 $s$가 있다. $n^k = m^{k\lambda} < m^{s+1}$이므로 보조 부등식을 자연수 $n^k$에 쓰면
$$
\begin{aligned}
|n|^k = |n^k| &\le m(s + 1)M^s \\
&\le m(k\lambda + 1)M^{k\lambda} \\
&\le m(\lambda + 1)\,k\,(M^{\lambda})^k
\end{aligned}
$$
이다. 둘째 줄에서 $M \ge 1$을, 셋째 줄에서 $1 \le k$를 썼다. $A = |n|\,(M^{\lambda})^{-1}$로 두면 $A^k \le m(\lambda + 1)k$이고, [[nth-root|n제곱근]]의 (5)의 (ii)에 의해
$$
A \le \sqrt[k]{m(\lambda + 1)\,k}
$$
이다. 이 부등식은 모든 자연수 $k$에서 성립하고, [[limits-of-nth-roots|n제곱근의 극한]]의 (3)에 의해 오른쪽은 $k$가 커질 때 $1$로 수렴한다. [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $A \le 1$, 곧 $|n| \le M^{\lambda}$이다.

**(1)의 거꾸로 방향과 (2).** $|\cdot|$이 아르키메데스 절댓값이라 하자. [[non-archimedean-criterion|정수의 절댓값으로 하는 비아르키메데스 판정]]의 (2)에 의해 $|a| > 1$인 자연수 $a$가 있다. $m \ge 2$인 자연수 $m$에서 $|m| \le 1$이라면 (4)에 의해 $|a| \le 1^{\ln a/\ln m} = 1$이 되어 모순이다. 따라서 $2$ 이상인 모든 자연수 $m$에서 $|m| > 1$이고, 이것이 (2)의 (ii)이다.

$m$, $n$이 $2$ 이상인 자연수이면 $\max\{1, |m|\} = |m|$이므로 (4)는 $|n| \le |m|^{\ln n/\ln m}$이다. 로그를 취해 $\ln n > 0$으로 나누면
$$
\frac{\ln |n|}{\ln n} \le \frac{\ln |m|}{\ln m}
$$
이고, $m$과 $n$을 바꾸면 거꾸로 된 부등식을 얻는다. 따라서 이 값은 $2$ 이상인 모든 자연수에서 같은 수이다. 그 수를 $c$라 하자. $|2| > 1$이므로 $c > 0$이고, $|2| \le 2$이므로 $c \le 1$이다. $2$ 이상인 모든 자연수 $n$에서 $|n| = n^c$이고, $n = 1$에서도 그렇다.

$x$가 $0$이 아닌 유리수이면 $x = \pm a b^{-1}$인 자연수 $a$, $b$가 있고
$$
\begin{aligned}
|x| &= |a|\,|b|^{-1} = a^c (b^c)^{-1} \\
&= (ab^{-1})^c = |x|_{\infty}^{\,c}
\end{aligned}
$$
이다. $x = 0$이면 양변이 $0$이다. 따라서 $|\cdot| = |\cdot|_{\infty}^{\,c}$이다. 양의 실수 $t$에 대하여 $|\cdot| = |\cdot|_{\infty}^{\,t}$이면 $n \ge 2$인 자연수 $n$에서 $|n| = n^t$이므로 $t = \ln |n|/\ln n = c$이다. 곧 $c$는 하나뿐이고 (2)의 (i)이 성립한다.

**(1)의 첫 문장.** $0 < c \le 1$이면 [[powers-of-an-absolute-value|절댓값의 거듭제곱]]의 (4)에 의해 $|\cdot|_{\infty}^{\,c}$은 절댓값이다. $|\cdot|_{\infty}$가 아르키메데스이므로([[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (5)) [[powers-of-an-absolute-value|절댓값의 거듭제곱]]의 (5)의 (iii)에 의해 $|\cdot|_{\infty}^{\,c}$도 아르키메데스이다.

**(3).** (1)과 [[equivalent-absolute-values|동치인 절댓값]]의 (1)의 조건 (c)에서 나온다.
:::

## 예시와 반례

:::example[2의 값에서 나머지를 읽기]
$\mathbb{Q}$ 위의 절댓값이 $|2| = \sqrt{2}$를 만족한다고 합시다. $|2| > 1$이므로 아르키메데스 절댓값이고, $c = \ln \sqrt{2}/\ln 2 = 1/2$입니다. 따라서 $|9| = 9^{1/2} = 3$이고 $|9/4| = 3/2$입니다. $2$에서의 값 하나가 모든 유리수의 값을 정합니다.
:::

:::counterexample[2의 값만 키운 함수]
$0$이 아닌 유리수 $x$에서 $h(x) = |x|_2^{-1}$로 정하고 $h(0) = 0$으로 정합시다. $h$는 곱을 곱으로 보내고 $h(2) = 2$이지만 $h(3) = 1$입니다. (2)의 (ii)에 의해 이런 절댓값은 있을 수 없습니다. 실제로 $h(3 + 1) = h(4) = 4$이고 $h(3) + h(1) = 2$라서 삼각부등식이 성립하지 않습니다. 곱셈만 보면 소수마다 값을 따로 정할 수 있지만, 삼각부등식이 그 값들을 서로 묶습니다.
:::

## 확인 질문

:::check[$\mathbb{Q}$ 위의 절댓값이 $|3| = 2$를 만족합니다. $|9|$와 $|1/27|$은 얼마일까요? 이런 절댓값이 정말 있을까요?]
$|9| = 2^2 = 4$이고 $|1/27| = 2^{-3} = 1/8$입니다. 이 둘은 곱셈만으로 나옵니다. $c = \ln 2/\ln 3$으로 두면 $0 < c \le 1$이고 $3^c = 2$이므로 (1)에 의해 $|\cdot|_{\infty}^{\,c}$이 그런 절댓값입니다.
:::

:::check[$|5| = 6$인 $\mathbb{Q}$ 위의 절댓값이 있을까요?]
없습니다. $|5| = |1 + 1 + 1 + 1 + 1| \le 5$이기 때문입니다. (1)로 보면 지수가 $\ln 6/\ln 5 > 1$이어야 하는데 지수는 $1$ 이하입니다.
:::
