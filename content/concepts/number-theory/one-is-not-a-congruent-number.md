---
title: 1 은 합동수가 아니다
title_en: One Is Not a Congruent Number
aliases: [페르마의 직각삼각형 정리, Fermat's right triangle theorem, 무한 강하법, infinite descent]
kind: theorem
field: number-theory
msc: ["11D25", "11D09"]
level: undergrad
summary: 세 변이 자연수인 직각삼각형의 넓이는 제곱수가 아니다. 따라서 1 을 비롯한 제곱수는 합동수가 아니고, 공차가 0 이 아닌 유리수의 제곱인 등차수열을 이루는 유리수의 제곱 세 개는 없으며, x⁴ − y⁴ = z² 과 x⁴ + y⁴ = z⁴ 은 세 수가 모두 0 이 아닌 정수해를 갖지 않는다. 빗변이 가장 짧은 반례에서 더 짧은 반례를 만드는 하강 논법으로 증명한다.
requires: [even-and-odd, even-square-implies-even, well-ordering-principle, greatest-common-divisor, euclids-lemma, order-properties-of-reals, absolute-value, squarefree-number, common-divisor-divides-gcd, irrationality-of-square-root-of-nonsquare, exponent-of-a-prime-in-a-rational-number, congruent-number, primitive-pythagorean-triples]
proof: full
sources:
  - ref: dalawat-congruent-numbers
    loc: "§1 Congruent numbers, Theorem 3 과 증명, p.4–5, Corollary 4, p.5, Corollary 5, p.6; 역사는 목록 (2) 뒤의 문단, p.4"
    checked: original
    note: "출처 Theorem 3 은 1 이 합동수가 아니라는 진술이고, 증명의 첫 문장이 넓이가 제곱인 유리수 직각삼각형이 없다는 것으로 바꾸어 말한다. 넓이 mn(m + n)(m − n) 의 네 인수가 모두 제곱수라는 것을 써서 더 작은 삼각형을 만드는 길은 출처와 같다. 출처는 m + n = u², m − n = v², n = y² 에서 2y² = (u + v)(u − v) 의 두 인수를 2r² 과 4s² 꼴로 나누어 삼각형 (2s², r², x) 를 얻는다. 이 항목은 (u + v)/2 와 (u − v)/2 를 바로 두 변으로 쓰며, 이것은 출처의 r² 과 2s² 이다. 출처는 원시인 삼각형만 비교하고 '작아진다'를 말로 쓰며, 이 항목은 빗변에 정렬 원리를 쓴다. (4)는 Corollary 4, (5)는 Corollary 5 이다."
  - ref: stein-elementary-number-theory
    loc: "6.6절 Exercises, 연습문제 6.9, 6.11, p.147"
    checked: original
    note: "출처의 연습문제 6.9 는 x² + y⁴ = z⁴ 에 xyz ≠ 0 인 정수해가 없다는 것((4)와 같은 진술)을 z 자리의 수가 가장 작은 해에서 더 작은 해를 만들어 보이게 하고, 그것에서 지수 4 의 페르마 정리((5))를 얻게 한다. 연습문제 6.11 은 1 이 합동수가 아니라는 것을 타원곡선 y² = x³ − x 의 유리수점으로 보이게 한다. 이 항목의 증명은 타원곡선을 쓰지 않는다."
  - ref: metamath-set-mm
    loc: "set.mm:421399, nna4b4nsq; set.mm:421452, 주석으로 막아 둔 fermrtt; set.mm:421462, flt4"
    checked: original
    note: "nna4b4nsq 는 자연수 A, B, C 에 대하여 A⁴ + B⁴ ≠ C² 이고, flt4 는 A⁴ + B⁴ ≠ C⁴ 이다. 뒤의 것이 (5)에 해당하며, 출처는 이것을 앞의 것에서 얻는다. 이 항목은 (5)를 (4)에서 얻는다. (4)에 해당하는 A⁴ − B⁴ ≠ C² 은 'Fermat's right triangle theorem' 이라는 이름으로 주석 안에 증명 없이 적혀 있다."
  - ref: mathlib4-elliptic-curves
    loc: "정리 not_fermat_42, Four.lean:256; 정리 fermatLastTheoremFour, Four.lean:266"
    checked: original
    note: "not_fermat_42 는 a ≠ 0, b ≠ 0 인 정수에 대하여 a⁴ + b⁴ ≠ c² 이라는 정리이고, 가장 작은 해에 피타고라스 세 수의 매개화를 써서 더 작은 해를 만든다. fermatLastTheoremFour 는 그것에서 얻은 지수 4 의 페르마 정리로 (5)에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
합동수는 [[congruent-number|합동수]]의 것이고, 제곱수는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 것이다. $x^2 = xx$, $x^4 = x^2x^2$이다.

1. (정수 변의 직각삼각형) 다음을 만족하는 자연수 $a$, $b$, $c$, $k$는 없다.
   $$
   a^2 + b^2 = c^2, \qquad ab = 2k^2
   $$
   곧 세 변의 길이가 자연수인 직각삼각형의 넓이 $ab/2$는 제곱수가 아니다.
2. (제곱수는 합동수가 아니다) 제곱수인 자연수는 합동수가 아니다. 특히 $1$은 합동수가 아니다.
3. (등차수열을 이루는 세 제곱) $q$가 $0$이 아닌 유리수일 때, $v^2 - u^2 = q^2$이고 $w^2 - v^2 = q^2$인 유리수 $u$, $v$, $w$는 없다.
4. (두 네제곱의 차) $x^4 - y^4 = z^2$이고 $x$, $y$, $z$가 모두 $0$이 아닌 정수 $x$, $y$, $z$는 없다.
5. (지수가 $4$인 페르마 정리) $x^4 + y^4 = z^4$이고 $x$, $y$, $z$가 모두 $0$이 아닌 정수 $x$, $y$, $z$는 없다.
:::

:::english
Congruent numbers are as in the entry on congruent numbers, and perfect squares are as in the entry on the irrationality of the square root of a nonsquare. We have $x^2 = xx$ and $x^4 = x^2x^2$.

1. (Right triangles with integer sides) There are no natural numbers $a$, $b$, $c$, $k$ with
   $$
   a^2 + b^2 = c^2, \qquad ab = 2k^2.
   $$
   That is, the area $ab/2$ of a right triangle whose side lengths are natural numbers is not a perfect square.
2. (Squares are not congruent numbers) A natural number that is a perfect square is not a congruent number. In particular $1$ is not a congruent number.
3. (Three squares in arithmetic progression) If $q$ is a nonzero rational number, there are no rational numbers $u$, $v$, $w$ with $v^2 - u^2 = q^2$ and $w^2 - v^2 = q^2$.
4. (Difference of two fourth powers) There are no integers $x$, $y$, $z$, all nonzero, with $x^4 - y^4 = z^2$.
5. (Fermat's theorem for exponent $4$) There are no integers $x$, $y$, $z$, all nonzero, with $x^4 + y^4 = z^4$.
:::

## 직관

합동수라는 것은 삼각형 하나를 보여 주면 증명됩니다. 합동수가 아니라는 것은 그럴 수 없습니다. 유리수 변의 직각삼각형은 끝없이 많으므로, 하나씩 살펴보아서는 "없다"에 이르지 못합니다.

페르마의 생각은 이렇습니다. 넓이가 제곱수인 정수 직각삼각형이 하나 있다면, 그것을 재료로 넓이가 제곱수이면서 **더 작은** 정수 직각삼각형을 만들 수 있습니다. 그것으로 또 더 작은 것을 만들고, 이렇게 계속됩니다. 그런데 자연수인 빗변의 길이는 끝없이 줄어들 수 없습니다. 바닥이 있는 계단을 끝없이 내려갈 수는 없는 것과 같습니다. 그러니 처음 삼각형도 없었던 것입니다. 증명에서는 이 "끝없이 내려가기" 대신, 빗변이 가장 짧은 것을 잡고 그보다 짧은 것을 만들어 모순을 얻습니다.

더 작은 삼각형은 원시 피타고라스 세 수의 매개화에서 나옵니다. 넓이가 $rs(r - s)(r + s)$로 인수분해되고 네 인수가 서로 소인수를 나누어 갖지 않으므로, 곱이 제곱수이면 네 인수가 모두 제곱수입니다. 이 네 제곱수가 새 삼각형의 세 변과 넓이를 줍니다.

## 증명

:::idea
(1)의 반례 가운데 빗변 $c$가 가장 작은 것을 잡는다. 그것은 원시이므로 $a = 2rs$, $b = r^2 - s^2$, $c = r^2 + s^2$이고, $r = x^2$, $s = y^2$, $r + s = u^2$, $r - s = v^2$이다. 그러면 $\frac{u+v}{2}$, $\frac{u-v}{2}$, $x$가 빗변이 더 짧은 반례이다. (2)–(5)는 모두 (1)로 돌아간다.
:::

:::hint
$r$, $s$, $r - s$, $r + s$ 가운데 두 수를 함께 나누는 소수가 있으면 그 소수가 $r$과 $s$를 함께 나눈다는 것을 보이세요. $r - s$와 $r + s$를 함께 나누는 소수는 $2r$과 $2s$를 나누는데, $r - s$는 홀수입니다.
:::

:::hint
$p = (u + v)/2$, $q = (u - v)/2$로 두고 $p^2 + q^2$과 $pq$를 $u^2$과 $v^2$으로 나타내 보세요.
:::

:::proof
**(1)** 그런 자연수의 네 수가 있다고 하자. 그런 네 수의 $c$로 나타나는 자연수 전체의 집합은 공집합이 아니므로 [[well-ordering-principle|정렬 원리]]에 의해 최소 원소를 갖는다. 그 최소 원소를 $c$라 하고, $a^2 + b^2 = c^2$, $ab = 2k^2$인 자연수 $a$, $b$, $k$를 잡자.

**1단계: $(a, b, c)$는 원시이다.** $d = \gcd(a, b)$라 하자([[greatest-common-divisor|최대공약수]]). [[primitive-pythagorean-triples|원시 피타고라스 세 수]]의 (5)에 의해 $a = da'$, $b = db'$, $c = dc'$이고 $(a', b', c')$은 원시 피타고라스 세 수이다. $ab = 2k^2$이므로 $a'b' = 2(k/d)^2$이고, $(2k/d)^2 = 2a'b'$은 정수이다. [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (5)의 (ii)에 의해 $m = 2k/d$는 정수이고, $m^2 = 2a'b'$은 짝수이므로 [[even-square-implies-even|제곱이 짝수이면 짝수이다]]에 의해 $m$은 짝수이다. 따라서 $k' = k/d = m/2$는 자연수이고 $a'b' = 2k'^2$이다. $(a', b', c')$과 $k'$도 두 등식을 만족하므로 $c$의 최소성에 의해 $c \le c'$이고, $c = dc'$이므로 $d = 1$이다.

**2단계: 네 제곱수.** 원시 피타고라스 세 수의 (2)에 의해 $a$와 $b$ 가운데 정확히 하나가 짝수이다. $a$와 $b$의 자리를 바꾸어도 두 등식과 $c$는 그대로이므로 $a$가 짝수라 하자. 그 (3)에 의해 $r > s$, $\gcd(r, s) = 1$이고 $r$과 $s$ 가운데 정확히 하나가 짝수인 자연수 $r$, $s$로
$$
\begin{gathered}
a = 2rs, \\
b = r^2 - s^2, \qquad c = r^2 + s^2
\end{gathered}
$$
이고
$$
rs(r - s)(r + s) = \frac{ab}{2} = k^2
$$
이다. 네 자연수 $r$, $s$, $r - s$, $r + s$ 가운데 두 개를 함께 나누는 소수 $p$는 없다. 이를 보이자.

- $p$가 $r$과 $s$를 함께 나누면 $\gcd(r, s) = 1$과 어긋난다.
- $p$가 $r$과 $r \pm s$를 함께 나누면 $p \mid s$이고, $p$가 $s$와 $r \pm s$를 함께 나누면 $p \mid r$이므로, 앞의 경우가 된다.
- $p$가 $r - s$와 $r + s$를 함께 나누면 $p \mid 2r$이고 $p \mid 2s$이다. $r$과 $s$ 가운데 정확히 하나가 짝수이므로 $r - s$는 홀수이고, 따라서 $p \ne 2$이다([[even-and-odd|짝수와 홀수]]). $2$의 양의 약수는 $1$과 $2$뿐이므로 $p \nmid 2$이고, [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid r$이고 $p \mid s$가 되어 첫째 경우가 된다.

네 수 가운데 하나를 $h$라 하고 나머지 세 수의 곱을 $l$이라 하자. $h$와 $l$을 함께 나누는 소수가 있으면 유클리드 보조정리의 (2)에 의해 그 소수는 $h$와 나머지 세 수 가운데 하나를 함께 나누게 되므로, 그런 소수는 없다. $\gcd(h, l) \ge 2$이면 [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 $\gcd(h, l)$을 나누는 소수가 있고, [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]의 2에 의해 그 소수는 $h$와 $l$을 함께 나누게 되므로, $\gcd(h, l) = 1$이다. $hl = k^2$이므로 원시 피타고라스 세 수의 (1)에 의해 $h$는 제곱수이다. 따라서
$$
\begin{aligned}
r &= x^2, & s &= y^2, \\
r + s &= u^2, & r - s &= v^2
\end{aligned}
$$
인 자연수 $x$, $y$, $u$, $v$가 있다.

**3단계: 새 삼각형.** $r + s$와 $r - s$는 홀수이고 짝수의 제곱은 짝수이므로 $u$와 $v$는 홀수이다. $s > 0$이므로 $u^2 > v^2$이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (7)에 의해 $u > v$이다. 따라서
$$
p = \frac{u + v}{2}, \qquad q = \frac{u - v}{2}
$$
는 자연수이고
$$
\begin{aligned}
p^2 + q^2 &= \frac{u^2 + v^2}{2} = r = x^2, \\
pq &= \frac{u^2 - v^2}{4} = \frac{s}{2} = \frac{y^2}{2}
\end{aligned}
$$
이다. $y^2 = 2pq$는 짝수이므로 $y$는 짝수이고, $y = 2w$인 자연수 $w$가 있다. 그러면 $pq = 2w^2$이다. 곧 자연수 $p$, $q$, $x$, $w$는
$$
p^2 + q^2 = x^2, \qquad pq = 2w^2
$$
을 만족한다.

**4단계: 더 작다.** $x \ge 1$, $r \ge 1$, $s \ge 1$이므로
$$
x \le x^2 = r \le r^2 < r^2 + s^2 = c
$$
이다. 이것은 $c$가 최소 원소라는 것과 어긋난다. 따라서 (1)의 첫째 문장이 성립한다. 둘째 문장을 보자. $ab/2$가 제곱수이면 $ab/2 = k^2$인 정수 $k$가 있고, $ab/2 > 0$이므로 $k \ne 0$이다. [[absolute-value|절댓값]] $|k|$는 자연수이고 $|k|^2 = k^2$이므로 $ab = 2|k|^2$이 되어 첫째 문장과 어긋난다.

**(2)** $n = m^2$이 제곱수인 자연수이고 합동수라 하자. $m \ne 0$이고, 합동수의 (2)에 의해 $a^2 + b^2 = c^2$, $ab = 2nl^2$인 자연수 $a$, $b$, $c$, $l$이 있다. $k = |m|\,l$은 자연수이고 $ab = 2k^2$이므로 (1)과 어긋난다. $1 = 1^2$은 제곱수이다.

**(3)** 그런 $u$, $v$, $w$가 있으면 $u/q$, $v/q$, $w/q$는 유리수이고
$$
\begin{gathered}
\left(\frac{v}{q}\right)^2 - \left(\frac{u}{q}\right)^2 = 1, \\
\left(\frac{w}{q}\right)^2 - \left(\frac{v}{q}\right)^2 = 1
\end{gathered}
$$
이다. 합동수의 (4)에 의해 $1$이 합동수가 되어 (2)와 어긋난다.

**(4)** 그런 $x$, $y$, $z$가 있다고 하자. $a = 2x^2y^2$, $b = x^4 - y^4 = z^2$, $c = x^4 + y^4$은 자연수이고
$$
\begin{aligned}
a^2 + b^2 &= 4x^4y^4 + (x^4 - y^4)^2 \\
&= (x^4 + y^4)^2 = c^2
\end{aligned}
$$
이다. 또 $ab = 2x^2y^2z^2 = 2|xyz|^2$이고 $|xyz|$는 자연수이므로 (1)과 어긋난다.

**(5)** 그런 $x$, $y$, $z$가 있으면 $z^4 - y^4 = (x^2)^2$이고 $z$, $y$, $x^2$은 모두 $0$이 아니므로 (4)와 어긋난다.
:::

## 예시와 반례

:::example[작은 직각삼각형의 넓이]
$(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$, $(7, 24, 25)$, $(20, 21, 29)$, $(9, 40, 41)$의 넓이는 차례로 $6$, $30$, $60$, $84$, $210$, $180$입니다. $180 = 5 \cdot 6^2$을 비롯해 어느 것도 제곱수가 아닙니다. (1)은 더 큰 삼각형까지 살펴도 제곱수가 나오지 않는다고 말합니다.
:::

:::example[4 와 9 는 합동수가 아니다]
$4 = 2^2$이고 $9 = 3^2$이므로 (2)에 의해 합동수가 아닙니다. 넓이가 $4$이고 세 변이 유리수인 직각삼각형이 있다면 $2$로 줄여 넓이가 $1$인 것을 얻게 됩니다.
:::

:::counterexample[세 수가 모두 0 이 아니라는 조건]
(4)와 (5)에서 "모두 $0$이 아닌"을 뺄 수 없습니다. $1^4 - 1^4 = 0^2$, $1^4 - 0^4 = 1^2$, $0^4 + 1^4 = 1^4$은 정수해입니다. (3)에서 $q \ne 0$이라는 조건도 필요합니다. $q = 0$이면 $u = v = w$로 두면 됩니다.
:::

:::counterexample[빗변이 유리수가 아닌 넓이 1 의 삼각형]
직각을 낀 두 변이 $1$과 $2$인 직각삼각형의 넓이는 $1$입니다. 이것은 (2)의 반례가 아닙니다. 빗변이 $\sqrt{5}$이고, $2^2 < 5 < 3^2$이어서 $5$는 제곱수가 아니므로 $\sqrt{5}$는 무리수입니다.
:::

## 역사와 맥락

달라왓의 해설(출처 항목 `dalawat-congruent-numbers`, p.4)에 따르면, 피사의 레오나르도(피보나치라고도 불린다)는 넓이가 $5$인 유리수 직각삼각형을 찾으라는 문제를 받아 풀었고, $1$은 합동수가 아닐 것이라고 추측했습니다. 이것을 해결한 사람은 피에르 드 페르마이며, 같은 글은 그 시기를 1640년 무렵으로 적습니다.

## 확인 질문

:::check[증명의 3단계에서 $u$와 $v$가 홀수라는 것은 어디에 쓰였나요?]
$p = (u + v)/2$와 $q = (u - v)/2$가 정수라는 데 쓰였습니다. $u$와 $v$가 홀수이면 합과 차가 짝수입니다. 새 삼각형의 변이 자연수여야 $c$의 최소성과 견줄 수 있습니다.
:::

:::check[넓이가 제곱수의 $2$배인 정수 직각삼각형도 없을까요? (1)의 증명을 그대로 옮길 수 있는지 살펴보세요.]
그대로는 옮길 수 없습니다. 넓이가 $2k^2$이면 네 수 $r$, $s$, $r - s$, $r + s$의 곱이 $2k^2$이 되어 네 수가 모두 제곱수라고 할 수 없습니다. $r - s$와 $r + s$는 홀수이므로 $r$이나 $s$ 가운데 하나가 제곱수의 $2$배가 되고, 그 뒤의 식이 달라집니다. (1)은 이 질문에 답하지 않습니다.
:::
