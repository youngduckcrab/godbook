---
title: 유리수의 수렴분수 판정
title_en: Legendre's Criterion for Rational Numbers
aliases: [유리수의 르장드르 판정, 유리수에 가까운 분수와 수렴분수, 가까운 분수를 연분수로 찾기, Legendre's theorem for rational numbers]
kind: theorem
field: number-theory
msc: ["11A55", "11J70", "81P68"]
level: undergrad
summary: 유리수 x 와 정수 p, 자연수 q 가 |x − p/q| < 1/(2q²) 을 만족하면 p/q 는 x 의 유한 연분수의 어떤 수렴분수와 같다. 분모가 M 보다 작고 x 와의 거리가 1/(2M²) 이하인 분수가 나타내는 수는 많아야 하나이고, 그런 수가 있으면 분모가 M 보다 작은 수렴분수 가운데에서 찾을 수 있다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, rational-and-irrational-numbers, rational-numbers-field, divisibility, greatest-common-divisor, coprime-divides-product, integer-cancellation, floor-function, finite-continued-fraction, continued-fraction-convergents, rationals-as-finite-continued-fractions, convergent-determinant-identity]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 渐近分数的判定 소절의 정리(Legendre)와 증명, continued-fraction.md:919–971"
    checked: original
    note: "출처의 정리는 실수 x 에 대한 것이다. 이 항목의 (1)은 x 가 유리수인 경우이고, 증명은 출처와 같은 길이다. 곧 p/q 의 두 유한 연분수 표현 가운데 끝 번호의 홀짝이 맞는 것을 고르고, 끝에 붙일 수(출처의 ω, 이 항목의 t)가 1 보다 크다는 것을 보인 뒤 그 전개를 이어 붙인다. 출처는 부등식의 θ 를 (0, 1/2) 에서 잡으므로 x = p/q 인 경우를 따로 말하지 않는다. 이 항목은 그 경우를 먼저 처리하고, 이어 붙인 것이 x 의 끝항이 1 이 아닌 표현과 같다는 것을 표현의 유일성으로 밝힌다."
  - ref: watrous-quantum-information
    loc: "Lesson 7, 7.3절 Shor's algorithm, 상자 'Finding fractions with the continued fraction algorithm', p.225"
    checked: original
    note: "출처는 N ≥ 2 와 0 과 1 사이의 실수 α 에 대하여, u, v 가 0 이상 N − 1 이하이고 v ≠ 0, gcd(u, v) = 1, |α − u/v| < 1/(2N²) 인 쌍이 많아야 하나이고 연분수 알고리즘이 그것을 찾는다는 것을 알려진 사실로 적으며 증명하지 않는다. 이 항목의 (2)는 그 N 을 M 으로 쓰고, x 를 유리수로 두며, 등호를 허락하고, 분자의 범위를 두지 않으며, 분수가 기약이 아니어도 되게 적은 것이다."
  - ref: de-wolf-quantum-computing
    loc: "5.3절 Shor's period-finding algorithm, p.41 과 각주 4; 5.4절 Continued fractions, pp.41–42"
    checked: original
    note: "각주 4 는 분모가 N 이하인 서로 다른 두 분수의 차가 1/N² 이상이라는 것을 보이고, 본문은 이것으로 가까운 분수가 하나뿐이라고 결론한다. (2)의 (i)의 증명이 같은 생각을 쓴다. p.42 는 가까운 분수가 수렴분수 가운데 있다는 것을 다른 책을 가리켜 적는다. (2)의 (ii)에 해당한다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/shor/ContFrac.v:1400, Legendre_rational"
    checked: original
    note: "출처의 형식 증명은 자연수 a < b 와 q ≥ 1, 서로소인 p, q 가 |a/b − p/q| < 1/(2q²) 을 만족하면 a/b 의 연분수를 계산하는 어떤 단계의 분모가 q 라는 것이다. 증명의 길은 이 항목과 다르다. 출처는 분모가 q 이하인 단계의 수렴분수와 p/q 의 거리를 어림해 둘이 같다는 것을 보인다."
  - ref: lomonaco-rosetta-stone
    loc: "13.8절, Theorem 2, Corollary 2, pp.72–73"
    checked: original
    note: "Theorem 2 는 (1)의 부등식에 등호를 허락한 꼴로 적혀 있고 다른 책을 가리킨다. 반례 '$\\tfrac{3}{2}$와 $\\tfrac{2}{1}$에서 등호'가 등호일 때 수렴분수가 아닐 수 있음을 보인다. Corollary 2 는 분모가 N 이하이고 거리가 1/(2N²) 이하인 분수에 이 정리를 쓴다. (2)는 분모를 M 보다 작게 두어 등호를 허락해도 (1)을 쓸 수 있게 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것, 유리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것, $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다. 유한 단순 연분수 표현과 끝항이 $1$이 아닌 표현은 [[rationals-as-finite-continued-fractions|유리수와 유한 단순 연분수]]의 것이다.

$x$를 유리수라 하고, $a_0, a_1, \dots, a_m$을 $x$의 끝항이 $1$이 아닌 유한 단순 연분수 표현이라 하자. 유리수와 유한 단순 연분수의 (2)와 (3)에 의해 이 표현은 정확히 하나 있다. $0 \le k \le m$에서 $p_k$, $q_k$는 [[continued-fraction-convergents|수렴분수와 점화식]]이 이 연분수에 정하는 정수이고, $\dfrac{p_k}{q_k}$는 그 $k$번째 수렴분수이다. $q_k \ge 1$이다.

1. (수렴분수 판정) $p$가 정수, $q$가 자연수이고
   $$
   \Bigl|x - \frac{p}{q}\Bigr| < \frac{1}{2q^2}
   $$
   이라 하자. 그러면 $p = g\,p_n$, $q = g\,q_n$인 정수 $0 \le n \le m$과 자연수 $g$가 있다. 따라서 $\dfrac{p}{q} = \dfrac{p_n}{q_n}$이고, $\gcd(p, q) = 1$이면 $p = p_n$, $q = q_n$이다.
2. (분모의 한계가 주어질 때) $M$이 자연수라 하자. 정수 $c$와 자연수 $d$가
   $$
   d < M, \qquad \Bigl|x - \frac{c}{d}\Bigr| \le \frac{1}{2M^2}
   $$
   을 만족할 때, 그리고 그때에만, $\dfrac{c}{d}$를 $x$의 **$M$에 대한 가까운 분수**라 하자.
   - (i) $M$에 대한 가까운 분수가 나타내는 수는 많아야 하나이다. 곧 $\dfrac{c}{d}$와 $\dfrac{c'}{d'}$이 $M$에 대한 가까운 분수이면 $\dfrac{c}{d} = \dfrac{c'}{d'}$이다.
   - (ii) $\dfrac{c}{d}$가 $M$에 대한 가까운 분수이면 $c = g\,p_k$, $d = g\,q_k$인 정수 $0 \le k \le m$과 자연수 $g$가 있다. 이때 $q_k \le d$이고 $\dfrac{p_k}{q_k}$도 $M$에 대한 가까운 분수이다.
   - (iii) 따라서 $M$에 대한 가까운 분수가 있는 것은 정확히 $\dfrac{p_k}{q_k}$가 $M$에 대한 가까운 분수인 $0 \le k \le m$이 있을 때이다. 그런 $k$를 아무것이나 하나 잡으면, $M$에 대한 모든 가까운 분수는 $\dfrac{p_k}{q_k}$와 같은 수를 나타낸다.
:::

:::english
Let $x$ be a rational number and let $a_0, a_1, \dots, a_m$ be its unique finite simple continued fraction with $m = 0$ or $a_m \ge 2$. For $0 \le k \le m$ let $p_k/q_k$ be its $k$th convergent, where $p_k$, $q_k$ are the integers given by the usual recurrences, so that $q_k \ge 1$.

1. (Criterion for convergents) Let $p$ be an integer and $q$ a positive integer with
   $$
   \Bigl|x - \frac{p}{q}\Bigr| < \frac{1}{2q^2}.
   $$
   Then there are an integer $0 \le n \le m$ and a positive integer $g$ with $p = g\,p_n$ and $q = g\,q_n$. Hence $p/q = p_n/q_n$, and if $\gcd(p, q) = 1$ then $p = p_n$ and $q = q_n$.
2. (With a bound on the denominator) Let $M$ be a positive integer. For an integer $c$ and a positive integer $d$, call $c/d$ a **close fraction for $M$** (to $x$) if and only if
   $$
   d < M, \qquad \Bigl|x - \frac{c}{d}\Bigr| \le \frac{1}{2M^2}.
   $$
   - (i) The close fractions for $M$ represent at most one number: if $c/d$ and $c'/d'$ are close fractions for $M$, then $c/d = c'/d'$.
   - (ii) If $c/d$ is a close fraction for $M$, there are an integer $0 \le k \le m$ and a positive integer $g$ with $c = g\,p_k$ and $d = g\,q_k$. Then $q_k \le d$, and $p_k/q_k$ is a close fraction for $M$ as well.
   - (iii) Hence a close fraction for $M$ exists if and only if $p_k/q_k$ is a close fraction for $M$ for some $0 \le k \le m$. For any such $k$, every close fraction for $M$ represents the same number as $p_k/q_k$.
:::

## 직관

어떤 분수 $\tfrac{c}{d}$를 알고 싶은데, 손에 있는 것은 그것과 아주 가까운 유리수 $x$뿐이라고 합시다. 분모 $d$가 $M$보다 작다는 것도 압니다. 서로 다른 두 분수 $\tfrac{c}{d}$, $\tfrac{c'}{d'}$의 차는 분자가 $0$이 아닌 정수인 분수 $\tfrac{cd' - c'd}{dd'}$이므로 $\tfrac{1}{dd'}$ 이상이고, 분모가 모두 $M$보다 작으면 $\tfrac{1}{M^2}$보다 큽니다. 그래서 $x$에서 $\tfrac{1}{2M^2}$ 이내인 자리에 그런 수가 둘 있을 수 없습니다. 이것이 (2)의 (i)이고, 여기까지는 연분수가 필요 없습니다.

연분수는 그 하나뿐인 수를 **찾는** 데 쓰입니다. 분모가 $M$보다 작은 분수를 모두 시험하지 않고, $x$의 연분수를 계산해 나오는 $m + 1$개의 수렴분수만 보면 됩니다. 이것을 보장하는 것이 (1)입니다.

(1)이 성립하는 까닭은 이렇습니다. $\tfrac{p}{q}$를 연분수로 펼치고 그 끝에 양수 $t$를 하나 더 붙이면 값이 $\tfrac{p}{q}$에서 움직이고, $t$가 클수록 적게 움직입니다. $\tfrac{p}{q}$의 연분수 표현은 둘이고 두 표현에서 움직이는 방향이 반대이므로, $x$ 쪽으로 움직이는 것을 고를 수 있습니다. $x$가 $\tfrac{p}{q}$에 아주 가까우면 $x$를 만드는 $t$가 $1$보다 크고, 그러면 $t$의 연분수를 그대로 이어 붙인 것이 $x$의 연분수가 됩니다. 곧 고른 표현이 $x$의 연분수의 앞부분입니다.

## 증명

:::idea
$\dfrac{p}{q}$를 기약분수 꼴 $\dfrac{u}{v}$로 줄인다. $\dfrac{u}{v}$의 두 연분수 표현 가운데 끝 번호의 홀짝이 $x - \dfrac{u}{v}$의 부호와 맞는 것 $c_0, \dots, c_n$을 고르면 $x = [c_0; \dots, c_n, t]$인 $t > 0$이 있다. 상수 $\dfrac{1}{2}$에서 $t > 1$이 나오고, $t$의 연분수를 이어 붙이면 $x$의 하나뿐인 표현이 된다.
:::

:::hint
$[c_0; \dots, c_n, t]$와 $\dfrac{u}{v}$의 차는 [[convergent-determinant-identity|행렬식 항등식]]의 (3)의 (iii)이 알려 줍니다. 그 차의 절댓값이 $\Bigl|x - \dfrac{u}{v}\Bigr|$가 되는 $t$를 풀어 보십시오.
:::

:::hint
(2)의 (i)에서는 서로 다른 두 분수의 차가 $\dfrac{1}{dd'}$ 이상이라는 것을 쓰고, (ii)에서는 $d < M$이므로 $\dfrac{1}{2M^2} < \dfrac{1}{2d^2}$이라는 것을 씁니다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (4)의 (i)"처럼 짚는다. 순서 (10)에 의해 정수 사이의 부등식은 실수의 부등식으로 써도 된다.

**기약분수 꼴로 줄이기.** $c$가 정수이고 $d$가 자연수이면, $\dfrac{c}{d} = \dfrac{u}{v}$, $v \ge 1$, $\gcd(u, v) = 1$인 정수 $u$, $v$와 $c = gu$, $d = gv$인 자연수 $g$가 있고 $v \le d$이다. 이것을 보인다. $u$, $v$는 [[rational-numbers-field|유리수체]]의 (2)의 (ii)가 준다. 같은 항목의 (2)의 (i)에 의해 $cv = du$이므로 $v \mid ud$이고([[divisibility|나누어떨어짐]]), 최대공약수의 (ii)에 의해 $\gcd(v, u) = 1$이므로 [[coprime-divides-product|서로소인 수와 곱의 약수]]에 의해 $v \mid d$이다. $d = vg$인 정수 $g$를 잡으면 $d \ge 1$, $v \ge 1$이므로 (Z2), (Z5), (Z1)에 의해 $g \ge 1$이고, (Z3)에 의해 $v \le d$이다. $cv = vgu$에서 [[integer-cancellation|정수의 소거]]의 2에 의해 $c = gu$이다.

**(1)의 증명.** $\dfrac{p}{q}$를 위와 같이 줄여 $p = gu$, $q = gv$라 하자. $1 \le v \le q$이므로 순서 (11)의 (i)에 의해 $0 < v^2 \le q^2$이고, 순서 (6)의 (ii)에 의해(등호이면 그대로) $\dfrac{1}{2q^2} \le \dfrac{1}{2v^2}$이다. $\delta = \Bigl|x - \dfrac{u}{v}\Bigr|$로 두면
$$
\delta = \Bigl|x - \frac{p}{q}\Bigr| < \frac{1}{2q^2} \le \frac{1}{2v^2}
$$
이다. $u = p_n$, $v = q_n$인 $0 \le n \le m$이 있음을 보이면 된다.

$\delta = 0$이면 절댓값의 (2)에 의해 $x = \dfrac{u}{v}$이고, 유리수와 유한 단순 연분수의 (6)에 의해 $p_m = u$, $q_m = v$이므로 $n = m$이면 된다. 이제 $\delta > 0$이라 하자.

*표현을 고른다.* $x > \dfrac{u}{v}$이면 $h = 0$, $x < \dfrac{u}{v}$이면 $h = 1$로 둔다. 유리수와 유한 단순 연분수의 (5)에 의해 $\dfrac{u}{v}$의 유한 단순 연분수 표현 $c_0, \dots, c_n$으로서 $n - h$가 짝수인 것이 있다. $n$은 $h = 0$이면 짝수, $h = 1$이면 홀수이므로 [[power-of-a-real-number|실수의 거듭제곱]]의 (5)와 절댓값의 (1)에 의해
$$
(-1)^n \delta = x - \frac{u}{v}
$$
이다. $c_0, \dots, c_n$이 정하는 수렴분수와 점화식의 정수를 $\tilde p_k$, $\tilde q_k$($-1 \le k \le n$)로 쓰자. 유리수와 유한 단순 연분수의 (6)에 의해 $\tilde p_n = u$, $\tilde q_n = v$이다.

*$t$를 정한다.*
$$
t = \frac{1}{v^2 \delta} - \frac{\tilde q_{n-1}}{v}
$$
로 둔다. $0 < v^2\delta < \dfrac{1}{2}$이므로 순서 (6)의 (ii)에 의해 $\dfrac{1}{v^2\delta} > 2$이다. 행렬식 항등식의 (5)의 (ii)에 의해 $\tilde q_{n-1} \le \tilde q_n = v$이므로 $\dfrac{\tilde q_{n-1}}{v} \le 1$이다. 따라서 $t > 1$이다. $x$, $\delta$는 유리수이므로 유리수체의 (1)에 의해 $t$도 유리수이다. 또 $tv + \tilde q_{n-1} = \dfrac{1}{v\delta}$이다. $c_0, \dots, c_n$에 [[convergent-determinant-identity|행렬식 항등식]]의 (3)의 (iii)을 쓰면
$$
\begin{aligned}
&[c_0; c_1, \dots, c_n, t] - \frac{u}{v} \\
&\quad = \frac{(-1)^n}{v(tv + \tilde q_{n-1})} \\
&\quad = (-1)^n \delta = x - \frac{u}{v}
\end{aligned}
$$
이다. 곧 $x = [c_0; c_1, \dots, c_n, t]$이다.

*이어 붙인다.* 유리수 $t$의 끝항이 $1$이 아닌 표현을 $b_0, \dots, b_l$이라 하자. 유리수와 유한 단순 연분수의 (3)에 의해 $b_0 = \lfloor t \rfloor$이고, $1 < t$이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $b_0 \ge 1$이다. 또 $b_l \ge 2$이다. $l \ge 1$이면 끝항이 $1$이 아닌 표현의 뜻이고, $l = 0$이면 $b_0 = [b_0;] = t$가 $1$보다 큰 정수이기 때문이다. [[finite-continued-fraction|유한 연분수]]의 (3)의 (iv)에 의해
$$
c_0, c_1, \dots, c_n, b_0, \dots, b_l
$$
은 유한 연분수이고 그 값은 $[c_0; c_1, \dots, c_n, t] = x$이다. $c_0$은 정수이고 그 뒤의 항은 모두 자연수이며 마지막 항은 $b_l \ge 2$이므로, 이것은 $x$의 끝항이 $1$이 아닌 유한 단순 연분수 표현이다. 유리수와 유한 단순 연분수의 (3)에 의해 이것은 $a_0, \dots, a_m$과 같다. 따라서 $n < m$이고 $0 \le k \le n$인 모든 $k$에서 $a_k = c_k$이다. 수렴분수와 점화식의 (1)에 의해 $p_n = \tilde p_n = u$, $q_n = \tilde q_n = v$이다.

어느 경우이든 $p = gp_n$, $q = gq_n$이고 $\dfrac{p}{q} = \dfrac{p_n}{q_n}$이다. $\gcd(p, q) = 1$이면 $g$는 $p$와 $q$의 공약수이므로 $1 \le g \le 1$, 곧 $g = 1$이다.

**(2)의 증명.** (i) $\dfrac{c}{d}$와 $\dfrac{c'}{d'}$이 $M$에 대한 가까운 분수이고 $\dfrac{c}{d} \ne \dfrac{c'}{d'}$이라 가정하자. 유리수체의 (2)의 (i)에 의해 $cd' - c'd$는 $0$이 아닌 정수이고, 그 절댓값은 (Z1)에 의해 $1$ 이상이다. $0 < d < M$, $0 < d' < M$이므로 순서 (11)의 (ii)에 의해 $0 < dd' < M^2$이다. 절댓값의 (4), (9), (1)과 순서 (4)의 (iii), (6)의 (ii)에 의해
$$
\begin{aligned}
\Bigl|\frac{c}{d} - \frac{c'}{d'}\Bigr| &= \frac{|cd' - c'd|}{dd'} \\
&\ge \frac{1}{dd'} > \frac{1}{M^2}
\end{aligned}
$$
이다. 한편 [[triangle-inequality|삼각부등식]]의 (4)와 절댓값의 (3)에 의해
$$
\begin{aligned}
\Bigl|\frac{c}{d} - \frac{c'}{d'}\Bigr| &\le \Bigl|x - \frac{c}{d}\Bigr| + \Bigl|x - \frac{c'}{d'}\Bigr| \\
&\le \frac{1}{2M^2} + \frac{1}{2M^2} = \frac{1}{M^2}
\end{aligned}
$$
이다(순서 (2)의 (iii)). 두 부등식은 순서 (1)의 (i)에 의해 함께 성립하지 않으므로 가정이 틀렸다.

(ii) $0 < d < M$이므로 순서 (11)의 (ii)에 의해 $0 < d^2 < M^2$이고, 순서 (6)의 (ii)에 의해
$$
\Bigl|x - \frac{c}{d}\Bigr| \le \frac{1}{2M^2} < \frac{1}{2d^2}
$$
이다. $p = c$, $q = d$로 (1)을 쓰면 $c = gp_k$, $d = gq_k$인 $0 \le k \le m$과 자연수 $g$가 있다. $g \ge 1$이고 $q_k \ge 1$이므로 (Z3)에 의해 $q_k \le gq_k = d < M$이다. $\dfrac{p_k}{q_k} = \dfrac{c}{d}$이므로 $x$와의 거리도 같다. 따라서 $\dfrac{p_k}{q_k}$는 $M$에 대한 가까운 분수이다.

(iii) $M$에 대한 가까운 분수가 있으면 (ii)가 그런 $k$를 준다. 거꾸로 그런 $k$가 있으면 $\dfrac{p_k}{q_k}$가 $M$에 대한 가까운 분수이다. 마지막 문장은 (i)이다.
:::

## 예시와 반례

:::example[$x = \tfrac{307}{1024}$와 $M = 33$]
호제법의 몫을 차례로 구하면 $307 = 0 \cdot 1024 + 307$, $1024 = 3 \cdot 307 + 103$, $307 = 2 \cdot 103 + 101$, $103 = 1 \cdot 101 + 2$, $101 = 50 \cdot 2 + 1$, $2 = 2 \cdot 1$이므로 $x = [0; 3, 2, 1, 50, 2]$입니다. 수렴분수는 차례로
$$
\frac{0}{1},\ \frac{1}{3},\ \frac{2}{7},\ \frac{3}{10},\ \frac{152}{507},\ \frac{307}{1024}
$$
입니다. $M = 33$이면 $2M^2 = 2178$입니다. 분모가 $33$보다 작은 네 수렴분수와 $x$의 거리는 차례로 $\tfrac{307}{1024}$, $\tfrac{103}{3072}$, $\tfrac{101}{7168}$, $\tfrac{1}{5120}$이고, $\tfrac{1}{2178}$ 이하인 것은 마지막 $\tfrac{1}{5120}$뿐입니다. 따라서 분모가 $33$보다 작고 $x$와의 거리가 $\tfrac{1}{2178}$ 이하인 분수가 나타내는 수는 $\tfrac{3}{10}$ 하나입니다.

이 판정이 알려 주는 것은 수 $\tfrac{3}{10}$이지 분자와 분모의 쌍이 아닙니다. $\tfrac{6}{20}$과 $\tfrac{9}{30}$도 같은 조건을 만족합니다. (2)의 (ii)의 $g$가 이 둘에서 $2$와 $3$입니다.
:::

:::counterexample[$\tfrac{3}{2}$와 $\tfrac{2}{1}$에서 등호]
(1)의 $<$를 $\le$로 바꾸면 결론이 거짓이 됩니다. $x = \tfrac{3}{2}$, $p = 2$, $q = 1$이면 $\Bigl|\tfrac{3}{2} - 2\Bigr| = \tfrac{1}{2} = \tfrac{1}{2 \cdot 1^2}$입니다. $\tfrac{3}{2}$의 끝항이 $1$이 아닌 표현은 $[1; 2]$이고 그 수렴분수는 $1$과 $\tfrac{3}{2}$이므로, $2$는 수렴분수가 아닙니다.
:::

:::counterexample[$\tfrac{307}{1024}$의 수렴분수 $\tfrac{2}{7}$에서 역]
(1)의 역은 거짓입니다. $\tfrac{2}{7}$은 $\tfrac{307}{1024}$의 수렴분수이지만 $x$와의 거리가 $\tfrac{101}{7168}$이고, $98 \cdot 101 = 9898 > 7168$이므로 이 거리는 $\tfrac{1}{2 \cdot 7^2} = \tfrac{1}{98}$보다 큽니다.
:::

## 확인 질문

:::check[$x = \tfrac{23}{40}$의 $8$에 대한 가까운 분수는 어떤 수를 나타냅니까?]
$\tfrac{4}{7}$입니다. $\tfrac{23}{40} = [0; 1, 1, 2, 1, 5]$이고 수렴분수는 $0$, $1$, $\tfrac{1}{2}$, $\tfrac{3}{5}$, $\tfrac{4}{7}$, $\tfrac{23}{40}$입니다. $2 \cdot 8^2 = 128$이고, 분모가 $8$보다 작은 수렴분수와 $x$의 거리는 차례로 $\tfrac{23}{40}$, $\tfrac{17}{40}$, $\tfrac{3}{40}$, $\tfrac{1}{40}$, $\tfrac{1}{280}$입니다. $\tfrac{1}{128}$ 이하인 것은 $\tfrac{1}{280}$뿐입니다.
:::

:::check[$M$에 대한 가까운 분수는 늘 있습니까?]
아닙니다. $x = \tfrac{2}{5}$, $M = 3$이면 $2M^2 = 18$입니다. $\tfrac{2}{5} = [0; 2, 2]$의 수렴분수 $0$, $\tfrac{1}{2}$, $\tfrac{2}{5}$ 가운데 분모가 $3$보다 작은 것은 $0$과 $\tfrac{1}{2}$이고, $x$와의 거리는 $\tfrac{2}{5}$와 $\tfrac{1}{10}$으로 모두 $\tfrac{1}{18}$보다 큽니다. (2)의 (iii)에 의해 $3$에 대한 가까운 분수가 없습니다.
:::
