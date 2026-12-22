---
title: 원시 피타고라스 세 수
title_en: Primitive Pythagorean Triples
aliases: [피타고라스 세 수, 피타고라스 수, Pythagorean triple, primitive Pythagorean triple]
kind: theorem
field: number-theory
msc: ["11D09", "11A05"]
level: undergrad
summary: a² + b² = c² 인 자연수의 순서쌍 (a, b, c) 가운데 a 와 b 가 서로소인 것은 a 와 b 중 정확히 하나가 짝수이고, a 가 짝수이면 a = 2rs, b = r² − s², c = r² + s² 꼴이다. 여기서 r 과 s 는 r > s 이고 서로소이며 하나만 짝수인 자연수로, 하나로 정해진다. 거꾸로 그런 r 과 s 는 모두 이런 세 수를 준다.
requires: [even-and-odd, even-square-implies-even, odd-square-is-odd, greatest-common-divisor, common-divisor-divides-gcd, euclids-lemma, squarefree-number, order-properties-of-reals, irrationality-of-square-root-of-nonsquare, exponent-of-a-prime-is-additive, exponent-of-a-prime-in-a-rational-number]
proof: full
sources:
  - ref: dalawat-congruent-numbers
    loc: "§1 Congruent numbers, Proposition 2 와 그 앞의 두 문단, p.3, 그 뒤의 문단, pp.3–4"
    checked: original
    note: "출처는 a² + b² = c² 의 양의 유리수 해 가운데 a, b, c 가 정수이고 공통인 소인수가 없는 것을 primitive 라 하고, mod 4 로 a, b 중 정확히 하나가 짝수임을 보인 뒤 (3)의 존재를 증명한다. 이 항목의 증명도 c + b = 2u, c − b = 2v 로 두는 같은 길이다. 출처는 t² = uv 와 gcd(u, v) = 1 에서 u 와 v 가 제곱수라는 것을 근거를 적지 않고 쓰며, 이 항목은 그것을 (1)로 두고 소수의 지수로 증명한다. 출처의 원시 조건은 세 수에 공통인 소인수가 없다는 것이고, 이 항목은 gcd(a, b) = 1 로 정의한다. a² + b² = c² 이면 a 와 b 를 함께 나누는 소수는 c 도 나누므로 두 조건은 같다. (4)의 넓이의 식 mn(m² − n²) 과, 예시 '작은 r, s 가 주는 세 수'의 첫 줄인 쌍 (2, 1) 과 넓이 6 은 Proposition 2 뒤의 문단에 있다."
  - ref: stein-elementary-number-theory
    loc: "6.6절 Exercises, 연습문제 6.8, p.147"
    checked: original
    note: "출처는 서로소인 정수 a, b, c 가 a² + b² = c² 을 만족하면 c = x² + y² 이고 a, b 가 x² − y² 과 2xy 라는 것을 연습문제로 낸다."
  - ref: mathlib4-elliptic-curves
    loc: "정리 PythagoreanTriple.even_odd_of_coprime, PythagoreanTriples.lean:116; 정리 PythagoreanTriple.gcd_dvd, PythagoreanTriples.lean:147; 정리 PythagoreanTriple.normalize, PythagoreanTriples.lean:162; 정리 PythagoreanTriple.coprime_of_coprime, PythagoreanTriples.lean:220; 정리 PythagoreanTriple.coprime_classification, PythagoreanTriples.lean:526; 정리 PythagoreanTriple.classification, PythagoreanTriples.lean:606"
    checked: original
    note: "even_odd_of_coprime 과 coprime_of_coprime 은 (2)의 짝홀과 gcd(b, c) = 1 에, gcd_dvd 와 normalize 는 (5)에 해당한다. 출처의 coprime_classification 은 음수와 0 을 허락한 정수의 세 수에 대하여 (3)과 (4)를 함께 진술하고, classification 은 서로소가 아닌 경우까지 다룬다. 출처의 증명은 원의 유리 매개화(점 (−1, 0)을 지나는 직선의 기울기)를 쓰며 이 항목의 증명과 다르다."
  - ref: metamath-set-mm
    loc: "set.mm:201020, coprimeprodsq; set.mm:201591, pythagtrip; set.mm:421102, flt4lem4"
    checked: original
    note: "coprimeprodsq 는 C² = AB 이고 세 수의 최대공약수가 1 이면 A = gcd(A, C)² 이라는 정리로, (1)에 해당하는 사실을 최대공약수로 준다. flt4lem4 는 서로소인 두 자연수의 곱이 제곱수이면 두 수가 각각 최대공약수의 제곱이라는 정리로, (1)과 가정이 같다. pythagtrip 은 서로소가 아닌 경우까지 포함하는 매개화이다."
  - ref: judson-abstract-algebra
    loc: "2.4 Exercises, 연습문제 19, 20, p.25"
    checked: original
    note: "(1)은 출처의 연습문제 19(서로소인 자연수 x, y 의 곱 xy 가 제곱수이면 x 와 y 가 모두 제곱수이다)와 같은 진술이다. 연습문제 20 은 제곱수가 4k 나 4k + 1 꼴이라는 것이고, (2)의 증명에서 두 홀수의 제곱의 합이 제곱수가 아님을 보이는 데 쓰는 사실과 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
최대공약수 $\gcd$와 서로소는 [[greatest-common-divisor|최대공약수]]의 것이고, 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이며, 제곱수는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 것이다. $x^2 = xx$이다.

**정의.** 자연수 $a$, $b$, $c$가 $a^2 + b^2 = c^2$을 만족할 때 순서대로 적은 $(a, b, c)$를 **피타고라스 세 수**(Pythagorean triple)라 한다. 피타고라스 세 수 $(a, b, c)$가 **원시**(primitive)인 것은 정확히 $\gcd(a, b) = 1$일 때이다.

1. (서로소인 두 수의 곱이 제곱수일 때) $u$, $v$가 자연수이고 $\gcd(u, v) = 1$이며 $uv$가 제곱수이면, $u$와 $v$는 모두 제곱수이다.
2. (서로소와 짝홀) $(a, b, c)$가 원시 피타고라스 세 수이면 $\gcd(a, c) = \gcd(b, c) = 1$이고, $a$와 $b$ 가운데 정확히 하나가 짝수이며, $c$는 홀수이다.
3. (매개화) $(a, b, c)$가 원시 피타고라스 세 수이고 $a$가 짝수이면
   $$
   \begin{gathered}
   a = 2rs, \\
   b = r^2 - s^2, \qquad c = r^2 + s^2
   \end{gathered}
   $$
   이고 $r > s$, $\gcd(r, s) = 1$이며 $r$과 $s$ 가운데 정확히 하나가 짝수인 자연수 $r$, $s$가 있다. 이 식을 만족하는 자연수의 쌍 $(r, s)$는 하나뿐이다.
4. (거꾸로) $r$, $s$가 자연수이고 $r > s$, $\gcd(r, s) = 1$이며 $r$과 $s$ 가운데 정확히 하나가 짝수이면, (3)의 식으로 정한 $(a, b, c)$는 $a$가 짝수인 원시 피타고라스 세 수이다. 이때
   $$
   \frac{ab}{2} = rs(r - s)(r + s)
   $$
   이다.
5. (일반적인 세 수) $(a, b, c)$가 피타고라스 세 수이고 $d = \gcd(a, b)$이면 $d \mid c$이고 $(a/d, b/d, c/d)$는 원시 피타고라스 세 수이다.
:::

:::english
The greatest common divisor $\gcd$ and coprimality are as in the entry on the greatest common divisor, even and odd are as in the entry on even and odd numbers, and perfect squares are as in the entry on the irrationality of the square root of a nonsquare. We have $x^2 = xx$.

**Definition.** When natural numbers $a$, $b$, $c$ satisfy $a^2 + b^2 = c^2$, the ordered list $(a, b, c)$ is called a **Pythagorean triple**. A Pythagorean triple $(a, b, c)$ is **primitive** exactly when $\gcd(a, b) = 1$.

1. (When a product of two coprime numbers is a square) If $u$, $v$ are natural numbers with $\gcd(u, v) = 1$ and $uv$ is a perfect square, then $u$ and $v$ are both perfect squares.
2. (Coprimality and parity) If $(a, b, c)$ is a primitive Pythagorean triple, then $\gcd(a, c) = \gcd(b, c) = 1$, exactly one of $a$ and $b$ is even, and $c$ is odd.
3. (Parametrization) If $(a, b, c)$ is a primitive Pythagorean triple and $a$ is even, there are natural numbers $r$, $s$ with
   $$
   \begin{gathered}
   a = 2rs, \\
   b = r^2 - s^2, \qquad c = r^2 + s^2
   \end{gathered}
   $$
   such that $r > s$, $\gcd(r, s) = 1$ and exactly one of $r$ and $s$ is even. There is only one pair $(r, s)$ of natural numbers satisfying these equations.
4. (Conversely) If $r$, $s$ are natural numbers with $r > s$, $\gcd(r, s) = 1$ and exactly one of $r$ and $s$ is even, then $(a, b, c)$ defined by the equations in (3) is a primitive Pythagorean triple with $a$ even. In this case
   $$
   \frac{ab}{2} = rs(r - s)(r + s).
   $$
5. (General triples) If $(a, b, c)$ is a Pythagorean triple and $d = \gcd(a, b)$, then $d \mid c$ and $(a/d, b/d, c/d)$ is a primitive Pythagorean triple.
:::

## 직관

$(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$처럼 두 제곱의 합이 다시 제곱이 되는 자연수의 세 수는 어떻게 찾을까요? $(6, 8, 10)$은 $(3, 4, 5)$를 $2$배로 늘인 것이므로 새로운 모양이 아닙니다. 그래서 더 줄일 수 없는 것, 곧 원시인 것만 찾으면 됩니다.

열쇠는 $a^2 = c^2 - b^2 = (c + b)(c - b)$라는 인수분해입니다. 왼쪽은 제곱이고, 오른쪽의 두 인수는 $2$를 빼면 공통인 소인수가 없습니다. 제곱수의 소인수는 모두 짝을 지어 나타나는데, 서로 소인수를 나누어 갖지 않는 두 수의 곱이 제곱수라면 각자 이미 제대로 짝을 지은 수여야 합니다. 두 사람이 한 켤레씩 신발을 내놓는데 서로의 신발이 섞이지 않았다면, 각자 온전한 켤레만 내놓은 것과 같습니다. 이렇게 $(c + b)/2 = r^2$, $(c - b)/2 = s^2$을 얻습니다.

## 증명

:::idea
$a = 2t$로 두면 $t^2 = \frac{c+b}{2} \cdot \frac{c-b}{2}$이고, 두 인수는 합이 $c$, 차가 $b$여서 서로소이다. (1)에 의해 둘 다 제곱수이고, 그 제곱근이 $r$과 $s$이다.
:::

:::hint
(1)에서는 소수 $p$ 하나를 잡고 $u$, $v$, $uv$에서 $p$의 지수를 비교하세요. $u$와 $v$가 서로소이면 $p$는 둘 가운데 많아야 하나를 나눕니다.
:::

:::hint
$a$와 $b$가 모두 홀수이면 $a^2 + b^2$을 $4$로 나눈 나머지는 $2$입니다. 짝수의 제곱은 $4$로 나누어떨어집니다.
:::

:::proof
다음을 여러 번 쓴다.

> (ㄱ) $m$, $n$이 둘 다 $0$은 아닌 정수이고 $m$과 $n$을 함께 나누는 소수가 없으면 $\gcd(m, n) = 1$이다.

$g = \gcd(m, n) \ge 2$이면 [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 $g$를 나누는 소수가 있고, [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]의 2에 의해 이 소수는 $m$과 $n$을 함께 나누기 때문이다. 또 소수 $p$가 $x^2$을 나누면 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid x$이다.

**(1)** $p$를 소수라 하자. $\gcd(u, v) = 1$이므로 $p$는 $u$와 $v$를 함께 나누지 않고, 따라서 $u$와 $v$ 가운데 적어도 하나에서 $p$의 지수는 $0$이다. [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (1)에 의해 $uv$에서 $p$의 지수는 $u$와 $v$에서의 지수의 합이므로, $u$에서 $p$의 지수는 $0$이거나 $uv$에서 $p$의 지수와 같다. $uv$는 제곱수이므로 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (6)의 (i)에 의해 뒤의 것은 짝수이다. 따라서 모든 소수 $p$에서 $u$의 지수는 짝수이고, 다시 (6)의 (i)에 의해 $u$는 제곱수이다. $v$도 마찬가지이다.

**(2)** 소수 $p$가 $a$와 $c$를 함께 나누면 $p$는 $b^2 = c^2 - a^2$을 나누므로 $p \mid b$이고, 이것은 $\gcd(a, b) = 1$과 어긋난다. 따라서 (ㄱ)에 의해 $\gcd(a, c) = 1$이다. $a$와 $b$의 자리를 바꾸면 $\gcd(b, c) = 1$이다.

$a$와 $b$가 모두 짝수이면 $2$가 공약수이므로 $\gcd(a, b) = 1$과 어긋난다. $a = 2i + 1$, $b = 2j + 1$로 모두 홀수라 하자. 그러면
$$
c^2 = a^2 + b^2 = 4(i^2 + i + j^2 + j) + 2
$$
이다. 오른쪽은 짝수이므로 [[even-square-implies-even|제곱이 짝수이면 짝수이다]]에 의해 $c = 2m$이고, $4m^2 = 4(i^2 + i + j^2 + j) + 2$에서 $4 \mid 2$가 되어 모순이다. 따라서 $a$와 $b$ 가운데 정확히 하나가 짝수이다. 그러면 [[odd-square-is-odd|홀수의 제곱은 홀수이다]]에 의해 $a^2$과 $b^2$ 가운데 하나는 홀수이고 하나는 짝수이므로 $c^2$은 홀수이고, 짝수의 제곱은 짝수이므로 $c$는 홀수이다.

**(3)** (2)에 의해 $b$와 $c$는 홀수이다. 따라서 $c + b$와 $c - b$는 짝수이고 $c + b = 2u$, $c - b = 2v$인 정수 $u$, $v$가 있다. $a = 2t$인 자연수 $t$를 잡자. $c^2 = a^2 + b^2 > b^2$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)에 의해 $c > b$이고, $u$와 $v$는 자연수이다. 또
$$
\begin{gathered}
c = u + v, \qquad b = u - v, \\
uv = \frac{c^2 - b^2}{4} = \frac{a^2}{4} = t^2
\end{gathered}
$$
이다. $u$와 $v$를 함께 나누는 소수는 $c$와 $b$를 함께 나누는데 $\gcd(b, c) = 1$이므로 그런 소수는 없다. (ㄱ)에 의해 $\gcd(u, v) = 1$이고, (1)에 의해 $u = r^2$, $v = s^2$인 정수 $r$, $s$가 있다. $u$, $v$는 $0$이 아니므로 $r$, $s$를 자연수로 잡을 수 있다. 그러면 $b = r^2 - s^2$이고 $c = r^2 + s^2$이다. $b > 0$이므로 $r^2 > s^2$이고 $r > s$이다. $a^2 = 4uv = (2rs)^2$이고 $a$와 $2rs$는 양수이므로 $a = 2rs$이다.

$r$과 $s$를 함께 나누는 소수는 $u$와 $v$를 함께 나누므로 없고, (ㄱ)에 의해 $\gcd(r, s) = 1$이다. $r$과 $s$가 모두 짝수이거나 모두 홀수이면 $r^2$과 $s^2$도 그러하므로 $b = r^2 - s^2$이 짝수가 되어 모순이다. 따라서 $r$과 $s$ 가운데 정확히 하나가 짝수이다.

끝으로 자연수 $r$, $s$가 세 식을 만족하면 $2r^2 = c + b$이고 $2s^2 = c - b$이므로 $r^2$과 $s^2$이 $b$와 $c$로 정해지고, 순서의 성질의 (7)에 의해 $r$과 $s$도 하나로 정해진다.

**(4)** $r > s \ge 1$이므로 $a = 2rs$, $b = r^2 - s^2$, $c = r^2 + s^2$은 자연수이고 $a$는 짝수이다. 또
$$
\begin{aligned}
a^2 + b^2 &= 4r^2s^2 + (r^2 - s^2)^2 \\
&= (r^2 + s^2)^2 = c^2
\end{aligned}
$$
이다. $r$과 $s$ 가운데 정확히 하나가 짝수이므로 $b = r^2 - s^2$은 홀수이다. 소수 $p$가 $a$와 $b$를 함께 나눈다고 하자. $b$가 홀수이므로 $p \ne 2$이고, $2$의 양의 약수는 $1$과 $2$뿐이므로 $p \nmid 2$이다. $p \mid 2rs$이므로 유클리드 보조정리에 의해 $p \mid r$이거나 $p \mid s$이다. $p \mid r$이면 $p \mid r^2 - b = s^2$이므로 $p \mid s$이고, $p \mid s$이면 $p \mid b + s^2 = r^2$이므로 $p \mid r$이다. 어느 경우에나 $p$가 $r$과 $s$를 함께 나누어 $\gcd(r, s) = 1$과 어긋난다. 따라서 (ㄱ)에 의해 $\gcd(a, b) = 1$이다. 넓이의 식은 $ab/2 = rs(r^2 - s^2)$에서 나온다.

**(5)** $a = da'$, $b = db'$이면 $a'$, $b'$은 자연수이고 $(c/d)^2 = a'^2 + b'^2$은 정수이다. 유리수에서 소수의 지수의 (5)의 (ii)에 의해 유리수 $c/d$는 정수이고, 양수이므로 자연수이다. 곧 $d \mid c$이다. $c' = c/d$로 두면 $a'^2 + b'^2 = c'^2$이다. $e = \gcd(a', b')$이면 $de$는 $a$와 $b$의 공약수이므로 $de \le d$이고, $e \ge 1$이므로 $e = 1$이다. 따라서 $(a', b', c')$은 원시이다.
:::

## 예시와 반례

:::example[작은 r, s 가 주는 세 수]
(4)의 조건에 맞는 쌍 $(r, s)$를 작은 것부터 넣으면 다음과 같습니다.

| $(r, s)$ | $(a, b, c)$ | $ab/2$ |
|---|---|---|
| $(2, 1)$ | $(4, 3, 5)$ | $6$ |
| $(3, 2)$ | $(12, 5, 13)$ | $30$ |
| $(4, 1)$ | $(8, 15, 17)$ | $60$ |
| $(4, 3)$ | $(24, 7, 25)$ | $84$ |
| $(5, 2)$ | $(20, 21, 29)$ | $210$ |
| $(5, 4)$ | $(40, 9, 41)$ | $180$ |
:::

:::counterexample[r 과 s 가 모두 홀수인 경우]
(4)에서 $r$과 $s$ 가운데 하나가 짝수라는 조건을 뺄 수 없습니다. $r = 3$, $s = 1$은 서로소이고 $r > s$이지만 $(a, b, c) = (6, 8, 10)$이 되어 원시가 아닙니다. $6^2 + 8^2 = 10^2$은 성립하고, $2$로 나누면 $(3, 4, 5)$입니다.
:::

:::counterexample[서로소가 아닌 두 수의 곱]
(1)에서 $\gcd(u, v) = 1$이라는 가정을 뺄 수 없습니다. $2 \cdot 8 = 16 = 4^2$은 제곱수이지만 $2$도 $8$도 제곱수가 아닙니다. $2$와 $8$은 소수 $2$를 나누어 가지고 있고, $2$의 지수는 각각 $1$과 $3$으로 홀수이지만 합은 짝수입니다.
:::

## 확인 질문

:::check[$(20, 21, 29)$에서 $r$과 $s$를 되찾아 보세요.]
$a = 20$이 짝수이므로 $b = 21$, $c = 29$입니다. $r^2 = (29 + 21)/2 = 25$, $s^2 = (29 - 21)/2 = 4$이므로 $r = 5$, $s = 2$이고 $2rs = 20$입니다.
:::

:::check[$(9, 12, 15)$는 (3)의 식으로 쓸 수 있을까요?]
$12$가 짝수이므로 $a = 12$, $b = 9$로 놓아야 합니다. 그러면 $2r^2 = 15 + 9 = 24$에서 $r^2 = 12$인데 $12$는 제곱수가 아니므로 쓸 수 없습니다. (3)은 원시인 세 수에 대한 진술입니다. (5)로 $3 = \gcd(9, 12)$로 나누면 $(3, 4, 5)$가 되고, 짝수를 앞에 놓은 $(4, 3, 5)$는 $r = 2$, $s = 1$에서 나옵니다.
:::
