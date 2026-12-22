---
title: 2진수의 제곱수
title_en: Squares in the 2-adic Numbers
aliases: [2진수체의 제곱, 2진수의 제곱 판정, 2진수의 네제곱, squares in Q_2, square 2-adic numbers, fourth powers in Q_2]
kind: theorem
field: number-theory
msc: ["11S05", "11A07"]
level: undergrad
summary: "0 이 아닌 2진수가 제곱인 것은 2 의 지수가 짝수이고 나머지 가역원이 법 8 로 1 과 합동인 것이다. 홀수인 정수에서는 8 로 나눈 나머지가 1 인지만 보면 된다. 법 4 로 1 과 합동인 제곱근이 1 에서 얼마나 떨어져 있는지를 구해 네제곱도 판정한다. 0 이 아닌 2진수는 제곱을 곱하는 것을 빼면 여덟 종류이다."
requires: [p-adic-numbers, p-adic-integers, open-set-in-metric-space, non-archimedean-absolute-value, absolute-value-on-a-field, hensel-lemma-examples, squares-in-p-adic-numbers]
proof: full
sources:
  - ref: caruso-p-adic-computations
    loc: "1.2.3절 Square roots in Q_p (p.12); 2.1.3절 Newton iteration (p.22)"
    checked: original
    note: "출처 p.12 는 법 8 의 제곱표를 적고, 가역원 c 가 법 8 로 1 과 합동이면 제곱근이 있고 그렇지 않으면 없다고 적는다. (1)의 (i)이 그 내용이다. p.22 는 c ≡ 1 (mod 8) 이면 법 4 로 1 과 합동인 제곱근이 하나뿐이라는 것을 적고 한 예를 계산한다. (3)의 (i)의 앞부분과 같다."
  - ref: semmes-p-adic-numbers
    loc: "p.11, 둘째 문단"
    checked: original
    note: "출처는 절댓값이 1 인 2진 정수 x 에서 x² − 1 이 8 의 배수라는 것과, 거꾸로 y − 1 이 8 의 배수이면 y 가 그런 x 의 제곱이라는 것을 적는다. (1)의 (i)에서 k = 0 인 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$2$진수체 $\mathbb{Q}_2$와 $|\cdot|_2$, $2$진수에서 $2$의 지수, 유리수를 $\mathbb{Q}_2$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, $\widehat{\mathbb{Z}}_2$, $\widehat{\mathbb{Z}}_2^{\times}$와 합동은 [[p-adic-integers|p진 정수환]]의 것이다. $x \in \mathbb{Q}_2$가 **$\mathbb{Q}_2$의 제곱**인 것은 정확히 $x = y^2$인 $y \in \mathbb{Q}_2$가 있을 때이고, **$\mathbb{Q}_2$의 네제곱**인 것은 정확히 $x = y^4$인 $y \in \mathbb{Q}_2$가 있을 때이다. $0$은 제곱이고 네제곱이다. 다음이 성립한다.

1. (판정) $x \in \mathbb{Q}_2$이고 $x \ne 0$이며, $x = 2^k u$($k$는 정수, $u \in \widehat{\mathbb{Z}}_2^{\times}$)라 하자.
   - (i) $x$가 $\mathbb{Q}_2$의 제곱인 것은 정확히 $k$가 짝수이고 $u \equiv 1 \pmod{8}$일 때이다. 그때 $u = z^2$인 $z \in \widehat{\mathbb{Z}}_2^{\times}$가 있다.
   - (ii) $y \in \mathbb{Q}_2$이고 $y^2 = x$이면 $y \ne -y$이고, 제곱이 $x$인 $2$진수는 $y$와 $-y$뿐이다.
2. (정수) $k$가 $0$ 이상인 정수이고 $b$가 홀수인 정수라 하자. 정수 $2^k b$가 $\mathbb{Q}_2$의 제곱인 것은 정확히 $k$가 짝수이고 $b \equiv 1 \pmod{8}$일 때이다. 특히 홀수인 정수 $a$가 $\mathbb{Q}_2$의 제곱인 것은 정확히 $a \equiv 1 \pmod{8}$일 때이다.
3. (제곱근의 자리) $u \in \widehat{\mathbb{Z}}_2$이고 $u \equiv 1 \pmod{8}$이라 하자.
   - (i) $z^2 = u$이고 $z \equiv 1 \pmod{4}$인 $z \in \widehat{\mathbb{Z}}_2$가 정확히 하나 있고, $|z - 1|_2 = 2\,|u - 1|_2$이다. 제곱이 $u$인 $2$진수는 $z$와 $-z$뿐이고 $-z \equiv 3 \pmod{4}$이다.
   - (ii) $3$ 이상인 정수 $n$에 대하여, $u \equiv 1 \pmod{2^n}$인 것은 정확히 (i)의 $z$가 $z \equiv 1 \pmod{2^{n-1}}$을 만족할 때이다.
4. (네제곱) $x = 2^k u$가 (1)과 같을 때, $x$가 $\mathbb{Q}_2$의 네제곱인 것은 정확히 $4 \mid k$이고 $u \equiv 1 \pmod{16}$일 때이다. 특히 홀수인 정수 $a$가 $\mathbb{Q}_2$의 네제곱인 것은 정확히 $a \equiv 1 \pmod{16}$일 때이다.
5. (여덟 종류) $0$이 아닌 모든 $x \in \mathbb{Q}_2$에 대하여, $x = cy^2$인 $y \in \mathbb{Q}_2$가 있는 $c$가 여덟 수 $1$, $-1$, $5$, $-5$, $2$, $-2$, $10$, $-10$ 가운데 정확히 하나 있다.
6. (제곱 가까이의 수) $x, x' \in \mathbb{Q}_2$이고 $x \ne 0$이며 $|x' - x|_2 \le \dfrac{1}{8}|x|_2$이면, $x'$이 $\mathbb{Q}_2$의 제곱인 것은 정확히 $x$가 $\mathbb{Q}_2$의 제곱일 때이다. 따라서 $0$이 아닌 제곱 전체의 집합과, 제곱이 아닌 $2$진수 전체의 집합은 둘 다 $\mathbb{Q}_2$의 [[open-set-in-metric-space|열린집합]]이다.
:::

:::english
The field $\mathbb{Q}_2$, the absolute value $|\cdot|_2$, the exponent of $2$ in a $2$-adic number, and the convention for reading rational numbers as elements of $\mathbb{Q}_2$ are those of the entry on $p$-adic numbers, and $\widehat{\mathbb{Z}}_2$, $\widehat{\mathbb{Z}}_2^{\times}$ and congruences are those of the entry on $p$-adic integers. An element $x \in \mathbb{Q}_2$ is a **square in $\mathbb{Q}_2$** if and only if there is $y \in \mathbb{Q}_2$ with $x = y^2$, and a **fourth power in $\mathbb{Q}_2$** if and only if there is $y \in \mathbb{Q}_2$ with $x = y^4$. The element $0$ is a square and a fourth power. The following hold.

1. (Criterion) Let $x \in \mathbb{Q}_2$ with $x \ne 0$, and write $x = 2^k u$ with $k$ an integer and $u \in \widehat{\mathbb{Z}}_2^{\times}$.
   - (i) $x$ is a square in $\mathbb{Q}_2$ if and only if $k$ is even and $u \equiv 1 \pmod{8}$. In that case there is $z \in \widehat{\mathbb{Z}}_2^{\times}$ with $u = z^2$.
   - (ii) If $y \in \mathbb{Q}_2$ and $y^2 = x$, then $y \ne -y$, and the only $2$-adic numbers whose square is $x$ are $y$ and $-y$.
2. (Integers) Let $k$ be a nonnegative integer and $b$ an odd integer. The integer $2^k b$ is a square in $\mathbb{Q}_2$ if and only if $k$ is even and $b \equiv 1 \pmod{8}$. In particular, an odd integer $a$ is a square in $\mathbb{Q}_2$ if and only if $a \equiv 1 \pmod{8}$.
3. (Location of the square roots) Let $u \in \widehat{\mathbb{Z}}_2$ with $u \equiv 1 \pmod{8}$.
   - (i) There is exactly one $z \in \widehat{\mathbb{Z}}_2$ with $z^2 = u$ and $z \equiv 1 \pmod{4}$, and $|z - 1|_2 = 2\,|u - 1|_2$. The only $2$-adic numbers whose square is $u$ are $z$ and $-z$, and $-z \equiv 3 \pmod{4}$.
   - (ii) For an integer $n \ge 3$, we have $u \equiv 1 \pmod{2^n}$ if and only if the $z$ of (i) satisfies $z \equiv 1 \pmod{2^{n-1}}$.
4. (Fourth powers) For $x = 2^k u$ as in (1), $x$ is a fourth power in $\mathbb{Q}_2$ if and only if $4 \mid k$ and $u \equiv 1 \pmod{16}$. In particular, an odd integer $a$ is a fourth power in $\mathbb{Q}_2$ if and only if $a \equiv 1 \pmod{16}$.
5. (Eight kinds) For every nonzero $x \in \mathbb{Q}_2$ there is exactly one $c$ among the eight numbers $1$, $-1$, $5$, $-5$, $2$, $-2$, $10$, $-10$ for which there is $y \in \mathbb{Q}_2$ with $x = cy^2$.
6. (Numbers near a square) If $x, x' \in \mathbb{Q}_2$, $x \ne 0$ and $|x' - x|_2 \le \dfrac{1}{8}|x|_2$, then $x'$ is a square in $\mathbb{Q}_2$ if and only if $x$ is a square in $\mathbb{Q}_2$. Hence the set of all nonzero squares and the set of all $2$-adic numbers that are not squares are both open sets in $\mathbb{Q}_2$.
:::

## 직관

$p$가 홀수일 때는 첫 자릿수만 보면 제곱인지 알 수 있었습니다. $p = 2$이면 가역원의 첫 자릿수는 언제나 $1$이므로 첫 자릿수는 아무것도 알려 주지 않습니다. 대신 자릿수 세 개, 곧 법 $8$의 나머지를 봅니다. 홀수의 제곱은 언제나 $8$로 나눈 나머지가 $1$이고, 거꾸로 이 조건만 맞으면 나머지 자릿수는 헨젤 보조정리가 채워 줍니다.

세 자리가 필요한 까닭은 도함수 $2X$에 있습니다. 가역원에서 그 값의 크기가 $\dfrac{1}{2}$이므로 헨젤 보조정리는 오차가 $\dfrac{1}{4}$보다 작기를, 곧 $\dfrac{1}{8}$ 이하이기를 요구합니다.

(3)은 제곱근을 구할 때 $1$에서 떨어진 거리가 두 배로 늘어난다는 말입니다. 자릿수로 말하면 $1$과 맞는 자리가 하나 줄어듭니다. 그래서 제곱근을 한 번 더 구할 수 있으려면 처음의 수가 법 $16$으로 $1$이어야 하고, 이것이 네제곱의 판정입니다.

여덟 종류는 지수의 짝홀(두 가지)과 가역원의 법 $8$의 나머지 $1$, $3$, $5$, $7$(네 가지)의 짝입니다.

## 증명

:::idea
가역원의 제곱이 법 $8$로 $1$인 것은 나머지 네 개를 직접 제곱해 확인하고, 그 역은 앞 항목의 "$n$제곱에 가까운 수"를 $n = 2$, $w = 1$로 써서 얻습니다. 제곱근의 자리는 $u - 1 = (z - 1)(z + 1)$에서 $z + 1$의 크기가 정해진다는 데서 나옵니다.
:::

:::hint
$z \equiv 1 \pmod{4}$이면 $z + 1 \equiv 2 \pmod{4}$이므로 $|z + 1|_2 = \dfrac{1}{2}$입니다.
:::

:::proof
먼저 다음을 보인다.

(가) $w \in \widehat{\mathbb{Z}}_2^{\times}$이면 $w^2 \equiv 1 \pmod{8}$이다. $w \equiv b \pmod{8}$인 정수 $b$를 $0 \le b \le 7$로 잡을 수 있다([[p-adic-integers|p진 정수환]]의 (5)의 (i)). $w$가 가역원이므로 $w \equiv b \pmod{2}$에서 $b$는 홀수이고, $1^2 = 1$, $3^2 = 9$, $5^2 = 25$, $7^2 = 49$는 모두 법 $8$로 $1$과 합동이다. $w^2 \equiv b^2 \pmod{8}$이다.

(나) $u \in \widehat{\mathbb{Z}}_2$이고 $u \equiv 1 \pmod{8}$이면 $u = z^2$인 $z \in \widehat{\mathbb{Z}}_2^{\times}$가 있다. $|u - 1|_2 \le \dfrac{1}{8} < \dfrac{1}{4} = |2|_2^2$이므로 [[hensel-lemma-examples|헨젤 보조정리의 예]]의 (4)의 (i)에 의해 $z^2 = u$인 $z \in \widehat{\mathbb{Z}}_2$가 있다. $u \equiv 1 \pmod{2}$이므로 $|u|_2 = 1$이고, $|z|_2^2 = 1$에서 $|z|_2 = 1$이다.

**(1)의 증명.** (i) $x = y^2$이면 $y \ne 0$이고 $y = 2^m w$, $w \in \widehat{\mathbb{Z}}_2^{\times}$로 쓸 수 있다. $x = 2^{2m}w^2$이고, 이런 표현은 하나뿐이므로([[p-adic-integers|p진 정수환]]의 (2)의 (ii)) $k = 2m$이고 $u = w^2$이다. (가)에 의해 $u \equiv 1 \pmod{8}$이다. 거꾸로 $k = 2m$이고 $u \equiv 1 \pmod{8}$이면 (나)의 $z$에 대하여 $x = (2^m z)^2$이다. (ii) $y \ne 0$이고 $\mathbb{Q}_2$의 표수는 $0$이므로 $2y \ne 0$이고 $y \ne -y$이다. $y_1^2 = x$이면 $(y_1 - y)(y_1 + y) = 0$이므로 $y_1$은 $y$이거나 $-y$이다. $(-y)^2 = x$이다.

**(2)의 증명.** 홀수인 정수 $b$는 $\widehat{\mathbb{Z}}_2^{\times}$의 원소이고([[p-adic-integers|p진 정수환]]의 (2)의 (iv)), 정수끼리의 합동은 $\widehat{\mathbb{Z}}_2$에서의 합동과 같은 말이다(그 항목의 (4)의 (i)). (1)의 (i)을 $x = 2^k b$에 쓴다. 특히 뒤의 문장은 $k = 0$인 경우이다.

**(3)의 증명.** (i) (나)의 $z$를 하나 잡자. $z$는 가역원이므로 법 $4$로 $1$이나 $3$과 합동이고, $z \equiv 3 \pmod{4}$이면 $-z \equiv -3 \equiv 1 \pmod{4}$이다. $(-z)^2 = u$이므로 필요하면 $z$를 $-z$로 바꾸어 $z \equiv 1 \pmod{4}$라 할 수 있다. (1)의 (ii)에 의해 제곱이 $u$인 $2$진수는 $z$와 $-z$뿐이고, $-z \equiv 3 \pmod{4}$이다. $1 \not\equiv 3 \pmod{4}$이므로 법 $4$로 $1$과 합동인 것은 $z$ 하나이다.

$z + 1 \equiv 2 \pmod{4}$이므로 $|(z + 1) - 2|_2 \le \dfrac{1}{4} < |2|_2$이고, [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (ii)에 의해 $|z + 1|_2 = |2|_2 = \dfrac{1}{2}$이다. $u - 1 = (z - 1)(z + 1)$이므로 $|u - 1|_2 = \dfrac{1}{2}|z - 1|_2$이다.

(ii) $u \equiv 1 \pmod{2^n}$은 $|u - 1|_2 \le 2^{-n}$이라는 것이고, (i)에 의해 이것은 $|z - 1|_2 \le 2^{-(n-1)}$, 곧 $z \equiv 1 \pmod{2^{n-1}}$과 같은 말이다.

**(4)의 증명.** $x = y^4$이라 하자. $y \ne 0$이므로 $y = 2^m w$, $w \in \widehat{\mathbb{Z}}_2^{\times}$로 쓰면 $x = 2^{4m}w^4$이고, 표현의 유일성에 의해 $k = 4m$, $u = w^4$이다. $z = w^2$이라 하면 (가)에 의해 $z \equiv 1 \pmod{8}$이다. $u = z^2$도 (가)에 의해 법 $8$로 $1$과 합동이고 $z \equiv 1 \pmod{4}$이므로 $z$는 (3)의 (i)의 제곱근이다. (3)의 (ii)를 $n = 4$로 쓰면 $u \equiv 1 \pmod{16}$이다.

거꾸로 $k = 4m$이고 $u \equiv 1 \pmod{16}$이라 하자. (3)의 (i)의 $z$는 (ii)에 의해 $z \equiv 1 \pmod{8}$이고, (나)에 의해 $z = w^2$인 $w \in \widehat{\mathbb{Z}}_2^{\times}$가 있다. $x = 2^{4m}z^2 = (2^m w)^4$이다. 홀수인 정수는 $k = 0$인 경우이다.

**(5)의 증명.** $c \ne 0$이면, $x = cy^2$인 $y \in \mathbb{Q}_2$가 있는 것은 정확히 $cx$가 제곱일 때이다. 실제로 $x = cy^2$이면 $cx = (cy)^2$이고, $cx = w^2$이면 $x = c(wc^{-1})^2$이다. $x = 2^k u$, $u \in \widehat{\mathbb{Z}}_2^{\times}$라 하자. 여덟 수는 $e \in \{0, 1\}$과 $d \in \{1, -1, 5, -5\}$에 대한 $c = 2^e d$이고, $cx = 2^{k+e}du$이며 $du$는 가역원이다. (1)의 (i)에 의해 $cx$가 제곱인 것은 정확히 $k + e$가 짝수이고 $du \equiv 1 \pmod{8}$일 때이다. $k + e$가 짝수인 $e$는 정확히 하나이다. (가)에 의해 $d^2 \equiv 1 \pmod{8}$이므로 $du \equiv 1$의 양쪽에 $d$를 곱하면 $u \equiv d$이고, $u \equiv d$의 양쪽에 $d$를 곱하면 $du \equiv 1$이다. 곧 두 합동은 같은 말이다. $1$, $-1$, $5$, $-5$는 차례로 법 $8$로 $1$, $7$, $5$, $3$과 합동이고 가역원 $u$는 $1$, $3$, $5$, $7$ 가운데 정확히 하나와 합동이므로, $u \equiv d \pmod{8}$인 $d$도 정확히 하나이다.

**(6)의 증명.** $|x' - x|_2 \le \dfrac{1}{8}|x|_2 < |x|_2$이므로 $|x'|_2 = |x|_2$이고 $x' \ne 0$이다. $t = x'x^{-1}$이라 하면 $|t - 1|_2 \le \dfrac{1}{8}$이므로 $t \in \widehat{\mathbb{Z}}_2$이고 $t \equiv 1 \pmod{8}$이다. (나)에 의해 $t = s^2$인 $s \in \widehat{\mathbb{Z}}_2^{\times}$가 있다. $x = y^2$이면 $x' = (sy)^2$이고, $x' = y^2$이면 $x = (s^{-1}y)^2$이다. $x$가 $0$이 아닌 제곱이면 열린 공 $B\bigl(x, \tfrac{1}{8}|x|_2\bigr)$의 점은 모두 $0$이 아닌 제곱이다. $x$가 제곱이 아니면 $x \ne 0$이고, 같은 열린 공의 점은 모두 제곱이 아니다. 따라서 두 집합은 열린집합이다.
:::

## 예시와 반례

:::example[17 과 −7]
$17 = 16 + 1$은 법 $8$로도 법 $16$으로도 $1$과 합동이므로 $\mathbb{Q}_2$의 제곱이고 네제곱입니다. $-7 = -8 + 1$은 법 $8$로 $1$과 합동이므로 제곱이지만, 법 $16$으로는 $9$와 합동이므로 네제곱은 아닙니다. $-1 \equiv 7 \pmod{8}$이므로 $-1$은 $\mathbb{Q}_2$의 제곱이 아닙니다.
:::

:::example[17 의 제곱근의 처음 여덟 자릿수]
$23^2 = 529 = 17 + 2^9$이고 $-23 \equiv 1 \pmod{8}$입니다. $17$의 제곱근 가운데 법 $4$로 $1$과 합동인 것을 $z$라 합시다. $z + 23 \equiv 0 \pmod{4}$이고 $z - 23 \equiv 2 \pmod{4}$이므로 $|z - 23|_2 = \dfrac{1}{2}$입니다. $(z - 23)(z + 23) = 17 - 529 = -2^9$이므로 $|z + 23|_2 = 2^{-8}$이고, $z \equiv -23 \equiv 233 \pmod{2^8}$입니다. $233 = 1 + 8 + 32 + 64 + 128$이므로 처음 여덟 자릿수는 낮은 자리부터 $1, 0, 0, 1, 0, 1, 1, 1$입니다. $z \equiv 1 \pmod{8}$이라는 것은 (3)의 (ii)에서 $n = 4$인 경우와 맞습니다.
:::

:::counterexample[법 4 로 1 이지만 제곱이 아닌 5]
$5 \equiv 1 \pmod{4}$이지만 $5 \not\equiv 1 \pmod{8}$이므로 $5$는 $\mathbb{Q}_2$의 제곱이 아닙니다. (1)의 법 $8$을 법 $4$로 바꿀 수 없습니다. 또 $|5 - 1|_2 = \dfrac{1}{4}$이고 $1$은 제곱이므로 (6)의 $\dfrac{1}{8}$도 $\dfrac{1}{4}$로 바꿀 수 없습니다. $p$가 홀수일 때는 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (4)처럼 $|x' - x|_p < |x|_p$이면 충분했습니다.
:::

:::counterexample[지수가 짝수인 12]
$12 = 2^2 \cdot 3$은 $2$의 지수가 짝수이지만 $3 \not\equiv 1 \pmod{8}$이므로 제곱이 아닙니다. $-28 = 2^2 \cdot (-7)$은 지수가 짝수이고 $-7 \equiv 1 \pmod{8}$이므로 제곱입니다. 지수와 가역원의 조건은 둘 다 필요합니다.
:::

## 확인 질문

:::check[3 과 6 은 여덟 종류 가운데 어디에 속하는가?]
$3 \equiv -5 \pmod{8}$이므로 $3$은 $-5$의 종류입니다. 실제로 $(-5) \cdot 3 = -15 \equiv 1 \pmod{8}$은 제곱입니다. $6 = 2 \cdot 3$은 지수가 홀수이고 가역원 부분이 $3$이므로 $-10$의 종류입니다. $(-10) \cdot 6 = 2^2 \cdot (-15)$로 확인할 수 있습니다.
:::

:::check[u ≡ 1 (mod 8) 의 제곱근은 항상 법 8 로 1 이나 −1 인가?]
아닙니다. $u = 9$의 제곱근은 $3$과 $-3$이고 법 $8$로 $3$과 $5$입니다. (3)의 (ii)에 의해 법 $4$로 $1$과 합동인 제곱근이 법 $8$로도 $1$과 합동인 것은 정확히 $u \equiv 1 \pmod{16}$일 때입니다. $9$는 그렇지 않습니다.
:::
