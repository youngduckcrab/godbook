---
title: 유리수의 높이
title_en: Height of a Rational Number
aliases: [높이, height, 유리수의 곱셈적 높이, multiplicative height]
kind: definition
field: number-theory
msc: ["11G50", "11A05"]
level: undergrad
summary: 유리수 x 를 기약분수 k/l 로 쓸 때 |k| 와 l 가운데 큰 것을 x 의 높이 H(x) 라 한다. 기약이 아닌 분수 m/n 에서는 |m| 과 |n| 가운데 큰 것이 높이의 gcd(m, n) 배이다. 높이가 정해진 자연수 이하인 유리수는 유한 개뿐이다.
requires: [finite-set, subset-of-finite-set, image-of-finite-set, number-of-functions, greatest-common-divisor, euclids-lemma, common-divisor-divides-gcd, squarefree-number, rational-and-irrational-numbers, rational-numbers-field, real-number-arithmetic, order-properties-of-reals, absolute-value]
sources:
  - ref: li-mordell-weil
    loc: "2.2절 The Descent Procedure and Height Function on Q, Definiton 2.2.1, 2.2.2, Lemma 2.2.1, p.17, 증명 안의 분자와 분모의 약분에 관한 문장, p.17, (c)의 증명, p.19"
    checked: original
    note: "출처 Definiton 2.2.1(원문의 철자)은 기약분수 t = p/q 의 높이를 H(t) = max{|p|, |q|} 로 정의하며, 이 항목의 정의와 같다. 출처는 타원곡선의 점의 높이로는 x 좌표의 높이의 로그 h_x 를 쓴다(Definiton 2.2.2). (3)의 (i)은 출처가 Lemma 2.2.1 의 증명에서 'cancellation between numerator and denominator can only decrease the height' 라고 하는 사실이다. 같은 보조정리의 (c)는 {P : h_x(P) ≥ C₃} 가 유한집합이라고 적혀 있는데, 유한한 것은 부등호가 ≤ 인 집합이고 그 증명(p.19)은 ≤ 로 쓴다. 그 증명은 {t ∈ Q : H(t) ≤ C} 가 'obviously finite' 라고 적으며, 이 항목의 (4)가 이 사실이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
유리수와 $\mathbb{Q}$는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, 유리수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다. 최대공약수 $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이고, 절댓값과 두 수의 최대 $\max\{a, b\}$는 [[absolute-value|절댓값]]의 것이다.

**정의.** $x$를 유리수라 하고 $x = k/l$을 [[rational-numbers-field|유리수체]]의 (2)의 기약분수 꼴이라 하자. 곧 $k$, $l$은 $l \ge 1$이고 $\gcd(k, l) = 1$인 정수이며, 하나로 정해진다. $x$의 **높이**(height)를
$$
H(x) = \max\{|k|, l\}
$$
로 정한다. 기호 $H$는 언제나 $H(x)$처럼 값을 구하는 유리수와 함께 쓴다.

다음이 성립한다.

1. (가장 작은 높이) 모든 유리수 $x$에 대하여 $H(x)$는 자연수이다. $H(x) = 1$인 것은 정확히 $x$가 $0$, $1$, $-1$ 가운데 하나일 때이다.
2. (정수, 부호, 역수, 제곱) $x$가 유리수라 하자.
   - (i) $m$이 정수이면 $H(m) = \max\{|m|, 1\}$이다. 특히 $m \ne 0$이면 $H(m) = |m|$이다.
   - (ii) $H(-x) = H(x)$이고, $x \ne 0$이면 $H(1/x) = H(x)$이다.
   - (iii) $H(x^2) = H(x)^2$이다.
3. (기약이 아닌 분수) $m$, $n$이 정수이고 $n \ne 0$이라 하자.
   - (i) $\max\{|m|, |n|\} = \gcd(m, n) \cdot H(m/n)$이다. 따라서 $H(m/n) \le \max\{|m|, |n|\}$이다.
   - (ii) $x$, $y$가 유리수이면 $H(xy) \le H(x)H(y)$이고 $H(x + y) \le 2H(x)H(y)$이다.
4. (유한성) $B$가 자연수이면 $H(x) \le B$인 유리수 $x$ 전체의 집합은 유한집합이고, 원소의 개수는 $B(2B + 1)$ 이하이다.
:::

:::english
Rational numbers and $\mathbb{Q}$ are as in the entry on rational and irrational numbers, and computation with rational numbers is that of the arithmetic laws of real numbers. The greatest common divisor $\gcd$ is as in the entry on the greatest common divisor, and absolute values and the maximum $\max\{a, b\}$ of two numbers are as in the entry on absolute values.

**Definition.** Let $x$ be a rational number and let $x = k/l$ be its form in lowest terms of (2) of the entry on the field of rational numbers. That is, $k$, $l$ are integers with $l \ge 1$ and $\gcd(k, l) = 1$, and they are uniquely determined. The **height** of $x$ is defined by
$$
H(x) = \max\{|k|, l\}.
$$
The symbol $H$ is always written together with the rational number at which it is evaluated, as in $H(x)$.

The following hold.

1. (Smallest height) For every rational number $x$, $H(x)$ is a natural number. $H(x) = 1$ exactly when $x$ is one of $0$, $1$, $-1$.
2. (Integers, sign, reciprocal, square) Let $x$ be a rational number.
   - (i) If $m$ is an integer, $H(m) = \max\{|m|, 1\}$. In particular, if $m \ne 0$ then $H(m) = |m|$.
   - (ii) $H(-x) = H(x)$, and if $x \ne 0$ then $H(1/x) = H(x)$.
   - (iii) $H(x^2) = H(x)^2$.
3. (Fractions not in lowest terms) Let $m$, $n$ be integers with $n \ne 0$.
   - (i) $\max\{|m|, |n|\} = \gcd(m, n) \cdot H(m/n)$. Hence $H(m/n) \le \max\{|m|, |n|\}$.
   - (ii) If $x$, $y$ are rational numbers, then $H(xy) \le H(x)H(y)$ and $H(x + y) \le 2H(x)H(y)$.
4. (Finiteness) If $B$ is a natural number, the set of all rational numbers $x$ with $H(x) \le B$ is a finite set, and its number of elements is at most $B(2B + 1)$.
:::

## 직관

$1/2$과 $5001/10000$은 크기로는 거의 같지만, 적는 데 드는 품은 전혀 다릅니다. 높이는 유리수의 크기가 아니라 이 복잡한 정도를 잽니다. 분자와 분모 가운데 큰 쪽이 얼마나 큰지를 보는 것입니다. 책의 두께를 재듯 "이 수를 쓰려면 얼마나 큰 정수가 필요한가"를 묻는 셈입니다.

높이가 쓸모 있는 까닭은 (4)에 있습니다. $0$과 $1$ 사이에만도 유리수는 끝없이 많지만, 높이를 $B$ 이하로 묶으면 분자와 분모로 쓸 수 있는 정수가 유한 개뿐이어서 유리수도 유한 개만 남습니다. 또 높이는 자연수이므로 끝없이 작아질 수 없습니다. 그래서 자연수의 크기로 하던 하강 논법을 유리수에서는 높이로 할 수 있고, 높이가 정해진 수 이하로 내려오면 남는 후보는 유한 개뿐입니다.

약분은 분자와 분모의 절댓값을 키우지 않으므로, 기약이 아닌 분수로 계산해도 높이를 위에서 어림할 수 있습니다. 이것이 (3)입니다.

## 증명

:::idea
(3)의 (i)은 분자와 분모를 최대공약수로 나누면 기약분수 꼴이 된다는 것이다. (4)는 높이가 $B$ 이하인 유리수가 모두 $-B$ 이상 $B$ 이하인 정수와 $1$ 이상 $B$ 이하인 정수의 몫이라는 것이다.
:::

:::hint
$x = k/l$, $y = i/j$가 기약분수 꼴이면 $xy = (ki)/(lj)$입니다. 이것이 기약분수 꼴이 아닐 수도 있지만 (3)의 (i)이 그 경우를 처리합니다.
:::

:::proof
$x = k/l$을 기약분수 꼴이라 하자.

**(1)** $|k|$는 $0$ 이상인 정수이고 $l \ge 1$이므로 $H(x)$는 $1$ 이상인 정수이다. $H(x) = 1$이면 $l \le 1$이고 $|k| \le 1$이므로 $l = 1$이고 $k$는 $0$, $1$, $-1$ 가운데 하나이며 $x = k$이다. 거꾸로 $0/1$, $1/1$, $(-1)/1$은 기약분수 꼴이고 높이는 모두 $1$이다.

**(2)** (i) $\gcd(m, 1) = 1$이므로 $m/1$은 $m$의 기약분수 꼴이다. $m \ne 0$이면 $|m| \ge 1$이다.

(ii) $\gcd(-k, l) = \gcd(k, l) = 1$이므로 $(-k)/l$은 $-x$의 기약분수 꼴이고 $|-k| = |k|$이다. $x \ne 0$이면 $k \ne 0$이다. $k > 0$이면 $l/k$가, $k < 0$이면 $(-l)/(-k)$가 $1/x$의 기약분수 꼴이고, 어느 경우에나 높이는 $\max\{l, |k|\} = H(x)$이다.

(iii) 소수 $p$가 $k^2$과 $l^2$을 함께 나누면 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p$는 $k$와 $l$을 함께 나누고, 이것은 $\gcd(k, l) = 1$과 어긋난다. $\gcd(k^2, l^2) \ge 2$이면 [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 그것을 나누는 소수가 있고, [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]의 2에 의해 그 소수가 $k^2$과 $l^2$을 함께 나누므로, $\gcd(k^2, l^2) = 1$이다. 따라서 $k^2/l^2$은 $x^2$의 기약분수 꼴이고 $H(x^2) = \max\{|k|^2, l^2\}$이다. $|k|$와 $l$은 $0$ 이상이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)에 의해 둘 가운데 큰 것의 제곱이 두 제곱 가운데 큰 것이고, 이 값은 $H(x)^2$이다.

**(3)** (i) $g = \gcd(m, n)$이라 하고 $m = gm'$, $n = gn'$이라 하자. $n' \ne 0$이다. $m'$과 $n'$의 공약수 $e \ge 1$에 대하여 $ge$는 $m$과 $n$의 공약수이므로 $ge \le g$이고, $g \ge 1$이므로 $e = 1$이다. 따라서 $\gcd(m', n') = 1$이다. $n' > 0$이면 $m'/n'$이, $n' < 0$이면 $(-m')/(-n')$이 $m/n$의 기약분수 꼴이므로 $H(m/n) = \max\{|m'|, |n'|\}$이다. $|m| = g|m'|$, $|n| = g|n'|$이고 $g > 0$이므로 $\max\{|m|, |n|\} = g \max\{|m'|, |n'|\} = g\,H(m/n)$이다. $g \ge 1$이고 $H(m/n) > 0$이므로 마지막 부등식이 나온다.

(ii) $y = i/j$를 기약분수 꼴이라 하자. $|k|$와 $l$은 $H(x)$ 이하이고 $|i|$와 $j$는 $H(y)$ 이하이다. $xy = (ki)/(lj)$이고 $|ki| = |k|\,|i| \le H(x)H(y)$, $lj \le H(x)H(y)$이므로 (i)에 의해 $H(xy) \le H(x)H(y)$이다. $x + y = (kj + il)/(lj)$이고 $kj + il$은 $-2H(x)H(y)$ 이상 $2H(x)H(y)$ 이하이므로 $|kj + il| \le 2H(x)H(y)$이다. $lj \le H(x)H(y) \le 2H(x)H(y)$이므로 다시 (i)에 의해 $H(x + y) \le 2H(x)H(y)$이다.

**(4)** $-B$ 이상 $B$ 이하인 정수 전체의 집합을 $M$이라 하고 $N = \{1, \dots, B\}$라 하자. $i$를 $i - B - 1$로 보내는 함수 $\{1, \dots, 2B + 1\} \to M$은 전단사이므로 $M$은 원소를 $2B + 1$개 갖는 [[finite-set|유한집합]]이고, $N$은 원소를 $B$개 갖는 유한집합이다. 첫째 항이 $M$의 원소이고 둘째 항이 $N$의 원소인 길이 $2$인 정수의 열 전체의 집합을 $S$라 하면, [[number-of-functions|함수의 개수]]의 (4)에 의해 $S$는 유한집합이고 $|S| = (2B + 1)B$이다. 열 $(m, n) \in S$를 $m/n$으로 보내는 함수를 $f : S \to \mathbb{Q}$라 하자. [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $f(S)$는 유한집합이고 원소는 $B(2B + 1)$개 이하이다. $H(x) \le B$이면 $|k| \le B$이고 $1 \le l \le B$이므로 $x = k/l \in f(S)$이다. 곧 문제의 집합은 $f(S)$의 부분집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 (4)가 성립한다.
:::

## 예시와 반례

:::example[12/8 의 높이]
$12/8$의 기약분수 꼴은 $3/2$이므로 $H(12/8) = 3$입니다. $\max\{12, 8\} = 12$는 $\gcd(12, 8) = 4$와 $3$의 곱이어서 (3)의 (i)과 맞습니다.
:::

:::example[높이가 2 이하인 유리수]
기약분수 $k/l$에서 $|k| \le 2$, $l \le 2$인 것을 모두 적으면 $0$, $\pm 1$, $\pm 2$, $\pm 1/2$의 $7$개입니다. (4)의 상한은 $2 \cdot 5 = 10$이고, 분수로는 다른 $0/2$, $2/2$, $-2/2$가 $0$, $1$, $-1$과 같은 수여서 실제 개수는 $3$개 적습니다.
:::

:::counterexample[크기가 비슷해도 높이는 다르다]
높이는 수의 크기와 순서를 지키지 않습니다. $1 < 101/100 < 2$이지만 $H(1) = 1$, $H(101/100) = 101$, $H(2) = 2$입니다.
:::

:::counterexample[절댓값이 1 이하인 유리수의 집합]
(4)에서 높이 대신 절댓값을 쓸 수는 없습니다. $|x| \le 1$인 유리수는 $1/1, 1/2, 1/3, \dots$을 모두 포함하므로 유한 개가 아닙니다. 이 수들의 높이는 $1, 2, 3, \dots$으로 끝없이 커집니다.
:::

## 확인 질문

:::check[$H(xy) = H(x)H(y)$가 늘 성립할까요?]
아닙니다. $x = 2$, $y = 1/2$이면 $H(xy) = H(1) = 1$이지만 $H(x)H(y) = 2 \cdot 2 = 4$입니다. 약분이 일어나면 왼쪽이 작아질 수 있습니다. 그래서 (3)의 (ii)는 부등식입니다.
:::

:::check[$H(x + y) \le 2H(x)H(y)$에서 등호가 성립하는 예가 있을까요?]
있습니다. $x = y = 1$이면 $H(2) = 2$이고 $2H(1)H(1) = 2$입니다. 따라서 오른쪽의 $2$를 더 작은 상수로 바꿀 수 없습니다.
:::
