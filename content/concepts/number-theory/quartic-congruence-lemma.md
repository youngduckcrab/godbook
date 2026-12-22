---
title: 네제곱이 든 합동식의 보조정리
title_en: A Lemma on Congruences with Fourth Powers
aliases: [as⁴ + c = dz² 의 법 p 해, "au² + cw² = dz², uw = v² 의 법 p 해", "solutions of as⁴ + c = dz² modulo p"]
kind: lemma
field: number-theory
msc: ["11D79", "11D25", "11T06"]
level: undergrad
summary: "p 가 홀수인 소수이고 a, c, d 가 법 p 에서 0 이 아니면, au² + cw² = dz² 과 uw = v² 을 함께 만족하고 u, w 가 둘 다 0 은 아닌 해가 법 p 에 있다. 따라서 as⁴ + c = dz² 과 a + cs⁴ = dz² 가운데 적어도 하나는 법 p 에서 풀린다. 이차 곡선의 점을 이차식 셋으로 적고, 그 가운데 둘의 곱이 제곱인 값이 있음을 다항식의 근의 개수와 형식적 도함수로 보인다."
requires: [prime-number, integers-modulo-n, integral-domain, field, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, formal-derivative, squares-in-a-finite-field, ternary-form-with-unit-coefficients]
proof: full
sources:
  - ref: aitken-lemmermeyer-hasse
    loc: "3. Parametrizing Conics, 첫머리와 식 (6), p.5–6, Lemma 1 과 식 (7), p.6, Lemma 2 와 Lemma 3, p.7; 4. Solutions modulo odd primes, Lemma 4, p.8 과 Theorem 1, p.9"
    checked: original
    note: "(1)은 출처의 Theorem 1 이다. d = 1 로 옮기는 것, 이차식 q₁, q₂, q₃ 과 등식 (7), q₁(t)q₂(t) 가 제곱인 t 를 찾는다는 흐름은 출처의 것이다. 두 곳이 다르다. 출처는 q₁ 과 q₂ 가 서로의 상수배가 아니라는 것을 Lemma 1 에서 일차항을 보고 증명하고, 모든 t 에서 르장드르 기호가 서로 반대이면 두 식이 서로의 상수배라는 것을 Lemma 4 에서 ℤ_p[T] 의 유일 인수분해(Lemma 2)로 증명한다. 이 항목은 두 단계를 도함수 하나로 바꾸었다: q₁ᵐ = −q₂ᵐ 이면 q₁′q₂ − q₁q₂′ = 0 이어야 하는데 이 다항식은 −2q₃ 이다. 그래서 x₀ 이나 y₀ 이 0 인 경우를 따로 나누지 않는다. Lemma 1 의 b 는 이 항목의 c 이다. 직관 절의 기울기로 하는 매개화와 피타고라스 세 수는 출처 3절의 첫머리에 있다."
  - ref: aitken-lemmermeyer-hasse
    loc: "7. Further Issues, Lemma 11, p.14; Appendix B, Lemma 13, p.17"
    checked: original
    note: "Lemma 11 은 정역에서, d 가 0 이 아닐 때 연립방정식의 해 (u, v, w, z) 로부터 네제곱 방정식의 해 (u, v, uz) 와 (v, w, wz) 를 만든다. (2)는 체에서 u 나 w 로 나누어 한 좌표를 1 로 맞춘 것이다. Lemma 13 은 첫 식에 bv² 항이 더 있는 경우의 같은 결과이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 홀수인 [[prime-number|소수]]이고 $\mathbb{Z}_p$는 [[integers-modulo-n|법 p의 정수]]의 체이다. $a, c, d \in \mathbb{Z}_p$는 모두 $[0]$이 아니라고 하자.

1. (연립방정식) 다음 두 식을 만족하는 $u, v, w, z \in \mathbb{Z}_p$로서 $u$, $w$가 둘 다 $[0]$은 아닌 것이 있다.
   $$
   au^2 + cw^2 = dz^2, \qquad uw = v^2
   $$
2. (네제곱이 든 식) $as^4 + c = dz^2$이거나 $a + cs^4 = dz^2$인 $s, z \in \mathbb{Z}_p$가 있다.
:::

:::english
Let $p$ be an odd prime number and let $\mathbb{Z}_p$ be the field of integers modulo $p$. Let $a, c, d \in \mathbb{Z}_p$ all be different from $[0]$.

1. (A system of equations) There are $u, v, w, z \in \mathbb{Z}_p$ satisfying the following two equations such that $u$ and $w$ are not both $[0]$.
   $$
   au^2 + cw^2 = dz^2, \qquad uw = v^2
   $$
2. (Equations with a fourth power) There are $s, z \in \mathbb{Z}_p$ with $as^4 + c = dz^2$ or $a + cs^4 = dz^2$.
:::

## 직관

제곱만 든 식 $au^2 + cw^2 = dz^2$은 법 $p$에서 해가 넉넉합니다. 네제곱이 든 식 $as^4 + c = dz^2$은 사정이 다릅니다. $p \equiv 1 \pmod 4$이면 네제곱인 원소가 제곱인 원소보다 적어서, 작은 소수에서는 정말로 해가 없기도 합니다.

그래서 제곱만 든 식의 해를 먼저 모두 모아 놓고, 그 가운데 $u$와 $w$의 비가 제곱인 것을 찾습니다. $uw = v^2$이고 $w \ne [0]$이면 $u/w = (v/w)^2$이므로, $w$로 나누면 $u$의 자리에 제곱이, $u^2$의 자리에 네제곱이 들어섭니다. $w = [0]$이면 $u$로 나누면 됩니다. (2)가 "이거나"인 것은 이 두 경우 때문입니다.

해를 모으는 방법은 피타고라스 세 수를 만드는 방법과 같습니다. 곡선 $ax^2 + cy^2 = 1$ 위의 한 점 $(x_0, y_0)$을 지나는 직선의 기울기를 $t$로 두면, 직선이 곡선과 다시 만나는 점이 $t$의 이차식들의 비로 나옵니다. $u = q_1(t)$, $w = q_2(t)$가 그 분자입니다.

이제 $q_1(t)q_2(t)$가 제곱인 $t$가 있어야 합니다. 그런 $t$가 하나도 없다면 $q_1(t)$와 $q_2(t)$는 모든 $t$에서 하나는 제곱이고 하나는 제곱이 아닙니다. $p$개의 값에서 이렇게 엇갈리는 것은 차수가 낮은 다항식으로는 할 수 없는 일입니다. 증명은 이 생각을 $q_1^m = -q_2^m$이라는 다항식의 등식으로 바꾸고, 도함수를 취해 모순을 얻습니다.

## 증명

:::idea
$d = 1$로 옮기고, $ax_0^2 + cy_0^2 = [1]$인 점에서 이차식 $q_1$, $q_2$, $q_3$을 만들면 $aq_1^2 + cq_2^2 = q_3^2$이다. $q_1(t)q_2(t)$가 어느 $t$에서도 제곱이 아니면 $q_1^m = -q_2^m$이고, 도함수에서 $q_3 = 0$이 나와 모순이다.
:::

:::hint
$p = 2m + 1$이면 $\mathbb{Z}_p$의 $[0]$이 아닌 원소 $e$에 대하여 $e^m$은 $e$가 제곱이면 $[1]$, 아니면 $[-1]$입니다.
:::

:::hint
차수가 $2m$ 이하인 다항식이 $\mathbb{Z}_p$의 모든 원소에서 $[0]$이 되면 어떤 다항식입니까?
:::

:::hint
$q_1^m = -q_2^m$의 양변의 형식적 도함수에 $q_1q_2$를 곱해 봅니다.
:::

:::proof
$F = \mathbb{Z}_p$로 쓰고, $F$의 원소 $[0]$, $[1]$, $[2]$를 $0$, $1$, $2$로 쓴다. $F$는 체이고([[integral-domain|정역]]이기도 하다) $p$가 홀수이므로 $2 \ne 0$이다. $p = 2m + 1$인 자연수 $m$을 잡는다([[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (1)). $0 < m < p$이므로 $F$에서 $[m] \ne 0$이다.

**(1)의 증명.** *$d = 1$로 옮기기.* $a' = ad$, $c' = cd$라 하자. 둘 다 $0$이 아니다. $a'u^2 + c'w^2 = Z^2$이고 $uw = v^2$이며 $u$, $w$가 둘 다 $0$은 아닌 $u, v, w, Z \in F$가 있으면, $z = d^{-1}Z$로 두었을 때
$$
\begin{aligned}
dz^2 &= d^{-1}Z^2 \\
&= d^{-1}(adu^2 + cdw^2) \\
&= au^2 + cw^2
\end{aligned}
$$
이므로 (1)이 성립한다. 따라서 $d = 1$일 때 증명하면 된다.

*이차식 셋.* [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (1)에 의해 $ax_0^2 + cy_0^2 = 1$인 $x_0, y_0 \in F$가 있다. [[polynomial-ring|다항식환]] $F[X]$에서
$$
\begin{aligned}
q_1 &= cx_0X^2 - 2cy_0X - ax_0, \\
q_2 &= -cy_0X^2 - 2ax_0X + ay_0, \\
q_3 &= cX^2 + a
\end{aligned}
$$
라 하자. 전개하면
$$
\begin{aligned}
&aq_1^2 + cq_2^2 \\
&\quad = (ax_0^2 + cy_0^2)(cX^2 + a)^2 = q_3^2
\end{aligned}
$$
이다. 또 [[formal-derivative|형식적 도함수]]는 $q_1' = 2cx_0X - 2cy_0$, $q_2' = -2cy_0X - 2ax_0$이고, 전개하면
$$
\begin{aligned}
&q_1'q_2 - q_1q_2' \\
&\quad = -2(ax_0^2 + cy_0^2)(cX^2 + a) \\
&\quad = -2q_3
\end{aligned}
$$
이다. $q_3$의 $X^2$의 계수 $c$가 $0$이 아니고 $2 \ne 0$이므로 $q_1'q_2 - q_1q_2' \ne 0$이다. 특히 $q_1 \ne 0$이다. $q_1 = 0$이면 $q_1' = 0$이어서 왼쪽이 $0$이 되기 때문이다.

*$q_1(t)$와 $q_2(t)$가 함께 $0$인 $t$는 없다.* $t \in F$에서 $q_1(t) = q_2(t) = 0$이라 하자. 첫 등식에서 $q_3(t)^2 = 0$이므로 $q_3(t) = 0$, 곧 $ct^2 = -a$이다. 그러면
$$
\begin{aligned}
q_2(t) &= -y_0(ct^2) - 2ax_0t + ay_0 \\
&= 2a(y_0 - x_0t)
\end{aligned}
$$
이고 $2a \ne 0$이므로 $y_0 = x_0t$이다. 따라서 $ax_0^2 + cy_0^2 = x_0^2(a + ct^2) = 0$이 되어 $1$이라는 데 어긋난다.

*곱이 제곱인 $t$가 있다.* 모든 $t \in F$에서 $q_1(t)q_2(t)$가 제곱인 원소가 아니라고 가정하자. [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 제곱 판정값 $s_F$를 쓰면 (3)에 의해 $s_F(q_1(t))\,s_F(q_2(t)) = -1$이므로, 두 판정값은 하나가 $1$이고 하나가 $-1$이다. 그 항목의 (2)에 의해 모든 $t \in F$에서
$$
q_1(t)^m = -q_2(t)^m
$$
이다. $q_1$, $q_2$는 $0$이거나 차수가 $2$ 이하이므로 $q_1^m + q_2^m$은 $0$이거나 차수가 $2m$ 이하이다([[degree-of-a-polynomial|다항식의 차수]]의 (3), (4)). 이 다항식은 $F$의 원소 $2m + 1$개 모두에서 값이 $0$이므로([[evaluation-homomorphism|대입 준동형]]의 (2)), [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (5)에 의해 영다항식이다. 곧 $F[X]$에서 $q_1^m = -q_2^m$이다.

양변의 형식적 도함수를 구하면([[formal-derivative|형식적 도함수]]의 (2), (4))
$$
[m]\,q_1^{m-1}q_1' = -[m]\,q_2^{m-1}q_2'
$$
이다. 양변에 $q_1q_2$를 곱하고 $q_2^m = -q_1^m$을 쓰면
$$
\begin{aligned}
[m]\,q_1^m\,q_1'q_2 &= -[m]\,q_2^m\,q_1q_2' \\
&= [m]\,q_1^m\,q_1q_2'
\end{aligned}
$$
이다. $F[X]$는 정역이고([[degree-of-a-polynomial|다항식의 차수]]의 (6)) $[m] \ne 0$, $q_1^m \ne 0$이므로 $q_1'q_2 - q_1q_2' = 0$이다. 이것은 위에서 얻은 $q_1'q_2 - q_1q_2' \ne 0$에 어긋난다.

따라서 $q_1(t)q_2(t) = v^2$인 $t, v \in F$가 있다. $u = q_1(t)$, $w = q_2(t)$, $z = q_3(t)$로 두면 $au^2 + cw^2 = z^2$이고 $uw = v^2$이며 $u$, $w$는 둘 다 $0$은 아니다.

**(2)의 증명.** (1)의 $u$, $v$, $w$, $z$를 잡는다. $w \ne 0$이면 $s = v/w$로 둔다. $s^2 = v^2/w^2 = u/w$이므로 첫 식을 $w^2$으로 나누면 $as^4 + c = d(z/w)^2$이다. $w = 0$이면 $u \ne 0$이고 $v^2 = uw = 0$이므로 $v = 0$이다. 첫 식을 $u^2$으로 나누면 $a = d(z/u)^2$이고, 이것은 $s = 0$일 때의 $a + cs^4 = d(z/u)^2$이다.
:::

(2)의 증명에서 둘째 식은 $s = [0]$일 때만 쓰였습니다. 그래도 $u \ne [0]$이면 $s = v/u$로 $a + cs^4 = d(z/u)^2$을 얻으므로, $u$와 $w$가 모두 $[0]$이 아니면 두 식이 다 풀립니다.

## 예시와 반례

:::example[법 7 에서 이차식 셋을 따라가기]
$p = 7$, $a = 1$, $c = 4$, $d = 1$이라 합시다. $1 \cdot 1^2 + 4 \cdot 0^2 = 1$이므로 $x_0 = 1$, $y_0 = 0$입니다. 이때 $q_1 = 4X^2 - 1$, $q_2 = -2X$, $q_3 = 4X^2 + 1$입니다. $t = 1$에서 $q_1 = 3$, $q_2 = -2 = 5$이고 곱은 $15 = 1 = 1^2$입니다. $u = 3$, $w = 5$, $v = 1$, $z = 5$이고 $u^2 + 4w^2 = 9 + 100 = 109 = 4$, $z^2 = 25 = 4$로 맞습니다. 수는 모두 법 $7$의 정수입니다. $s = v/w = 1/5 = 3$으로 두면 $s^4 + 4 = 85 = 1$이고 $(z/w)^2 = 1$입니다.
:::

:::example[법 3 의 여덟 가지 경우]
$p = 3$이면 $m = 1$이고 $a$, $c$, $d$는 저마다 $1$이나 $2$입니다. $s \ne 0$이면 $s^4 = 1$이므로 $as^4 + c$의 값은 $c$와 $a + c$입니다. $c = d$이면 $s = 0$, $z = 1$로 첫 식이 풀립니다. $a = d$이면 같은 방법으로 둘째 식이 풀립니다. 남은 것은 $a = c \ne d$인 경우이고, 이때 $a + c = 2a = d$이므로 $s = z = 1$이 됩니다. 가장 작은 홀수인 소수에서도 예외가 없습니다.
:::

:::counterexample[법 5 에서 한 식만 고집하기]
(2)의 두 식 가운데 하나만 골라 두면 풀리지 않을 수 있습니다. $p = 5$, $a = 1$, $c = 3$, $d = 2$에서 둘째 식 $1 + 3s^4 = 2z^2$을 봅시다. 법 $5$에서 $s^4$은 $0$이나 $1$이므로 왼쪽은 $1$이나 $4$이고, 오른쪽은 $0$, $2$, $3$ 가운데 하나입니다. 풀리지 않습니다. 첫 식 $s^4 + 3 = 2z^2$은 $s = 0$, $z = 2$에서 $3 = 8$로 풀립니다.
:::

:::counterexample[d 가 0 일 때]
$p = 3$에서 $u^2 + w^2 = 0$이고 $uw = v^2$이라 합시다. 법 $3$에서 $u^2$과 $w^2$은 $0$이나 $1$이므로 합이 $0$이려면 $u = w = 0$입니다. $d \ne [0]$이라는 가정이 없으면 (1)의 결론이 거짓일 수 있습니다.
:::

## 확인 질문

:::check[증명에서 $q_1^m = -q_2^m$을 얻으려면 왜 $F$의 원소가 적어도 $2m + 1$개 있어야 합니까?]
$q_1^m + q_2^m$의 차수가 $2m$까지 될 수 있기 때문입니다. $0$이 아닌 다항식의 근은 차수보다 많을 수 없으므로, 차수가 $2m$ 이하인 다항식이 영다항식이라고 말하려면 서로 다른 근이 $2m + 1$개 필요합니다. $\mathbb{Z}_p$의 원소가 바로 $p = 2m + 1$개입니다.
:::

:::check[$x_0 = [0]$이면 $q_1$과 $q_2$는 어떤 꼴입니까? 이때도 증명이 그대로 됩니까?]
$q_1 = -2cy_0X$이고 $q_2 = -cy_0X^2 + ay_0$이며 $cy_0^2 = [1]$입니다. $q_1$의 차수가 $1$로 내려가지만 증명은 "차수가 $2$ 이하"만 썼습니다. $q_1'q_2 - q_1q_2' = -2q_3$이라는 등식도 $x_0$, $y_0$이 무엇이든 성립하므로 따로 볼 것이 없습니다.
:::
