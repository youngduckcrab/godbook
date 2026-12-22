---
title: 르장드르 정리
title_en: Legendre's Theorem on ax² + by² + cz² = 0
aliases: [ax² + by² + cz² = 0 의 해, 세 변수 대각형에 관한 르장드르 정리, Legendre's theorem on ternary quadratic forms, Legendre's theorem on ax² + by² + cz² = 0]
kind: theorem
field: number-theory
msc: ["11D09", "11E20"]
level: undergrad
summary: "a, b, c 가 저마다 제곱 인수가 없고 둘씩 서로소인 0 이 아닌 정수일 때, ax² + by² + cz² = 0 이 (0, 0, 0) 이 아닌 정수해를 갖는 것은 정확히 세 계수의 부호가 모두 같지는 않고 −bc, −ca, −ab 가 차례로 법 |a|, |b|, |c| 에서 어떤 정수의 제곱과 합동일 때이다. 합동 조건을 홀수인 소인수마다의 조건으로 나누고, 비둘기집 원리로 해를 찾는다."
requires: [reduction-of-ternary-diagonal-forms, squarefree-integer-for-quadratic-fields, squarefree-number, prime-number, divisibility-is-transitive, greatest-common-divisor, bezout-identity, euclids-lemma, coprime-divides-product, coprime-divisors-product-divides, prime-power-divisors, congruence-modulo-n, congruence-arithmetic, chinese-remainder-theorem, integers-modulo-n, quadratic-residue, legendre-symbol-of-minus-one, sum-of-two-squares-for-primes, sum-of-two-squares-theorem, well-ordering-principle, strong-induction, pigeonhole-principle, number-of-elements-of-finite-vector-space, absolute-value, order-properties-of-reals, even-and-odd, rational-numbers-field]
proof: full
sources:
  - ref: liu-mcosker-legendre
    loc: "1절 Introduction, Theorem 1.1, p.2; 필요성의 증명, 3절, p.4–5; 4절 Examples, Example 4.1, 4.2, p.7"
    checked: original
    note: "출처의 Theorem 1.1 은 (1)의 진술이고 해를 유리수에서 찾는다. 합동 조건은 'quadratic residues modulo a, b, c' 라는 말로 적는다. 출처의 필요성 증명은 해를 둘씩 서로소인 정수로 잡고 c 와 x₀ 가 서로소임을 보이는 것으로, 이 항목의 증명과 같은 생각이다. 출처의 충분성 증명은 하세–민코프스키 원리를 인용하고 하세 불변량을 계산하는 것이다. 이 항목의 충분성 증명은 그 원리를 쓰지 않고 비둘기집 원리와 두 제곱수의 합 정리를 쓰며, 이 사이트가 적은 것이다. 역사 절의 1785년이라는 해는 출처 p.2 의 말이다. 4절은 3x² + 5y² − 2z² = 0 과 3x² − 5y² + z² = 0 의 부호와 합동 조건을 하나씩 확인하고, 예시 '2x² + 3y² − 11z² = 0 의 두 조건' 과 확인 질문 '$5x^2 + 3y^2 - 7z^2 = 0$은 $(0, 0, 0)$이 아닌 정수해를 갖습니까?' 는 계수를 바꾸어 같은 일을 한다."
  - ref: aitken-lemmermeyer-hasse
    loc: "2. Background, 첫 문단과 각주 1, p.1; 2절 끝의 Exercise 1–4, p.5"
    checked: original
    note: "출처는 곱 abc 가 0 이 아니고 제곱 인수가 없다고 가정하고 (1)의 두 조건을 'a, b, and c do not all have the same sign' 과 '−ab is a square modulo |c|, −ca is a square modulo |b|, and −bc is a square modulo |a|' 로 적는다. 증명은 싣지 않고 라그랑주의 내림에 바탕을 둔 증명이 있는 책을 가리킨다. Exercise 2 의 뒷부분은 홀수인 소수 p | a 마다의 조건에서 −bc 가 법 |a| 의 제곱이라는 것을 이끌라는 것이고, (2)와 겹친다. 역사 절의 라그랑주, 오일러, 가우스에 관한 말은 이 문단과 각주의 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
음수를 허락하는 "제곱 인수가 없는 정수"는 [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 것이고, 자연수에 대한 "제곱 인수가 없는 수"는 [[squarefree-number|제곱 인수가 없는 수]]의 것이다. 서로소는 [[greatest-common-divisor|최대공약수]]의 것, 합동은 [[congruence-modulo-n|합동]]의 것, 이차잉여는 [[quadratic-residue|이차잉여]]의 것이다. "홀수인 소수"는 $2$가 아닌 [[prime-number|소수]]이다.

$a$, $b$, $c$는 $0$이 아닌 정수이고, 저마다 제곱 인수가 없는 정수이며, 둘씩 서로소라 하자. 방정식
$$
ax^2 + by^2 + cz^2 = 0
$$
을 생각한다.

1. (르장드르 정리) 이 방정식이 $(0, 0, 0)$이 아닌 정수해 $(x, y, z)$를 갖는 것은 정확히 다음 두 조건이 모두 성립할 때이다.
   - (i) $a$, $b$, $c$가 모두 양수도 아니고 모두 음수도 아니다.
   - (ii) 다음을 만족하는 정수 $r$, $s$, $t$가 있다.
     $$
     \begin{gathered}
     r^2 \equiv -bc \pmod{|a|}, \\
     s^2 \equiv -ca \pmod{|b|}, \\
     t^2 \equiv -ab \pmod{|c|}
     \end{gathered}
     $$
2. (소수마다의 조건)
   - (i) $n$이 제곱 인수가 없는 자연수이고 $k$가 정수라 하자. $r^2 \equiv k \pmod n$인 정수 $r$이 있는 것은 정확히, $n$을 나누는 홀수인 소수 $p$마다 $r^2 \equiv k \pmod p$인 정수 $r$이 있을 때이다.
   - (ii) (1)의 (ii)가 성립하는 것은 정확히 모든 홀수인 소수 $p$에 대하여 다음 세 가지가 성립할 때이다. $p \mid a$이면 $-bc$는 법 $p$의 이차잉여이다. $p \mid b$이면 $-ca$는 법 $p$의 이차잉여이다. $p \mid c$이면 $-ab$는 법 $p$의 이차잉여이다.
3. (유리수해) 이 방정식이 $(0, 0, 0)$이 아닌 유리수해를 갖는 것은 정확히 $(0, 0, 0)$이 아닌 정수해를 가질 때이다.
:::

:::english
"Squarefree integer", which allows negative integers, is that of the item on squarefree integers, and "squarefree number" for natural numbers is that of the item on squarefree numbers. Coprimality is that of the item on greatest common divisors, congruence that of the item on congruence, and quadratic residues are those of the item on quadratic residues. An "odd prime" is a prime different from $2$.

Let $a$, $b$, $c$ be nonzero integers, each of them a squarefree integer, that are pairwise coprime. Consider the equation
$$
ax^2 + by^2 + cz^2 = 0.
$$

1. (Legendre's theorem) This equation has an integer solution $(x, y, z)$ other than $(0, 0, 0)$ if and only if both of the following conditions hold.
   - (i) $a$, $b$, $c$ are neither all positive nor all negative.
   - (ii) There are integers $r$, $s$, $t$ such that
     $$
     \begin{gathered}
     r^2 \equiv -bc \pmod{|a|}, \\
     s^2 \equiv -ca \pmod{|b|}, \\
     t^2 \equiv -ab \pmod{|c|}.
     \end{gathered}
     $$
2. (Conditions prime by prime)
   - (i) Let $n$ be a squarefree natural number and $k$ an integer. There is an integer $r$ with $r^2 \equiv k \pmod n$ if and only if for every odd prime $p$ dividing $n$ there is an integer $r$ with $r^2 \equiv k \pmod p$.
   - (ii) Condition (ii) of (1) holds if and only if the following three statements hold for every odd prime $p$. If $p \mid a$, then $-bc$ is a quadratic residue modulo $p$. If $p \mid b$, then $-ca$ is a quadratic residue modulo $p$. If $p \mid c$, then $-ab$ is a quadratic residue modulo $p$.
3. (Rational solutions) This equation has a rational solution other than $(0, 0, 0)$ if and only if it has an integer solution other than $(0, 0, 0)$.
:::

## 직관

방정식에 해가 없다는 것을 보이는 쉬운 방법이 둘 있습니다. 하나는 크기를 보는 것입니다. 세 계수가 모두 양수이면 왼쪽은 $(0, 0, 0)$에서만 $0$입니다. 다른 하나는 나머지를 보는 것입니다. 법 $|a|$로 보면 $ax^2$이 사라져 $by^2 \equiv -cz^2$만 남고, $z$로 나눌 수 있으면 $-bc$가 어떤 정수의 제곱과 합동이어야 합니다. 르장드르 정리는 이 두 가지 방해가 없으면 해가 정말로 있다고 말합니다. 유한 번의 계산으로 확인할 수 있는 조건이 끝없이 많은 후보 가운데 해가 있음을 보장하는 것입니다.

해를 찾는 쪽은 이렇게 갑니다. 조건 (ii)의 $r$, $s$, $t$가 있으면, $by \equiv rz \pmod{|a|}$처럼 일차 합동식 세 개를 만족하는 정수 $x$, $y$, $z$에서 $ax^2 + by^2 + cz^2$은 $abc$로 나누어떨어집니다. 이차식의 문제가 일차 합동식의 문제로 바뀌었습니다. 일차 합동식은 작은 수로 풀 수 있습니다. 작은 $(x, y, z)$를 법의 가짓수보다 많이 늘어놓으면 둘은 겹치고, 그 차가 답입니다. 작은 수를 넣었으므로 $ax^2 + by^2 + cz^2$도 작고, $abc$의 배수이면서 작은 수는 몇 개 되지 않습니다. 남는 후보는 $0$과 $-abc$이고, $-abc$가 나왔을 때는 항등식 하나로 $0$이 되는 다른 해를 만듭니다.

$b = c = -1$일 때만 이 셈이 빠듯해서 통하지 않습니다. 그때는 방정식이 $ax^2 = y^2 + z^2$이므로 두 제곱수의 합 정리가 대신합니다.

이름이 비슷한 것들과 섞지 않도록 합시다. 소수 $p$에서 이차잉여인지를 $1$과 $-1$로 나타내는 르장드르 기호, 계승에서 소수의 지수를 세는 [[legendre-formula-for-factorials|르장드르 공식]], 연분수에 관한 [[legendre-convergent-criterion|르장드르의 수렴분수 판정]]은 모두 이 정리와 다른 것입니다.

## 증명

:::idea
해가 있으면 공약수를 없앤 해를 잡아 $z$가 $a$와 서로소임을 보이고 $z$로 나눈다. 거꾸로는 $a > 0$, $b < 0$, $c < 0$인 경우로 옮긴 뒤 비둘기집 원리로 $ax^2 + by^2 + cz^2$이 $0$이나 $-abc$인 작은 $(x, y, z)$를 찾는다.
:::

:::hint
$p \mid a$이고 $p \mid z$이면 $p \mid by^2$이다. 그러면 $p^2$은 무엇을 나누는가?
:::

:::hint
$by \equiv rz \pmod{|a|}$이면 $b(by^2 + cz^2) \equiv (r^2 + bc)z^2 \pmod{|a|}$이다.
:::

:::hint
$ax^2 + by^2 = -c(z^2 + ab)$이면 $a(xz + by)^2 + b(yz - ax)^2 = (ax^2 + by^2)(z^2 + ab)$를 계산해 본다.
:::

:::proof
다음을 되풀이해 쓴다. 정수 $m \ne 0$이 제곱 인수가 없는 정수인 것은 정확히 $|m|$이 제곱 인수가 없는 수일 때이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 (1)의 (ii), (iii)). $2$ 이상인 자연수는 소수로 나누어떨어진다([[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)). 그래서 서로소가 아닌 두 정수에는 공통인 소인수가 있다.

*(가) 서로소인 두 수의 곱.* $m$과 $n$이 서로소이고 제곱 인수가 없는 자연수이면 $mn$도 제곱 인수가 없는 수이다. 소수 $p$가 $p^2 \mid mn$이라 하자. [[euclids-lemma|유클리드 보조정리]]에 의해 $p$는 $m$, $n$ 가운데 하나를 나누고, 서로소이므로 다른 하나는 나누지 않는다. $p \nmid n$이라 하면 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $p^2 \mid m$이 되어 모순이다. $p \nmid m$일 때도 같다. 또 제곱 인수가 없는 자연수 $m$이 어떤 정수 $x$의 제곱이면 $|x|^2 \mid m$이므로 $|x| = 1$이고 $m = 1$이다.

**(2)의 증명.** (i) $r^2 \equiv k \pmod n$이고 $p \mid n$이면 $r^2 \equiv k \pmod p$이다([[divisibility-is-transitive|나누어떨어짐의 추이성]]). 거꾸로를 $n$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $n = 1$이면 $r = 0$으로 된다. $n \ge 2$라 하고 $n$보다 작은 자연수에서는 성립한다고 하자. $n$을 나누는 소수 $q$를 하나 잡아 $n = qn'$이라 하자. $q^2 \nmid n$이므로 $q \nmid n'$이고 $\gcd(q, n') = 1$이다. $n'$은 $n$의 약수이므로 제곱 인수가 없는 수이고, $n'$의 홀수인 소인수는 $n$의 소인수이므로 귀납 가정에 의해 $r_1^2 \equiv k \pmod{n'}$인 정수 $r_1$이 있다. $q$가 홀수이면 가정에 의해 $r_2^2 \equiv k \pmod q$인 정수 $r_2$가 있다. $q = 2$이면 $r_2 = k$로 둔다. $k$와 $k - 1$ 가운데 하나는 [[even-and-odd|짝수]]여서 $k^2 - k = k(k - 1)$은 짝수이므로 $r_2^2 \equiv k \pmod 2$이다. [[chinese-remainder-theorem|중국인의 나머지 정리]]의 (1)에 의해 $r \equiv r_1 \pmod{n'}$이고 $r \equiv r_2 \pmod q$인 정수 $r$이 있다. $n'$과 $q$는 모두 $r^2 - k$를 나누고 서로소이므로 [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $n = qn'$이 $r^2 - k$를 나눈다.

(ii) $|a|$, $|b|$, $|c|$는 제곱 인수가 없는 자연수이므로 (i)을 $n = |a|$, $k = -bc$ 등에 쓸 수 있다. $p \mid a$이면 $a$가 $b$, $c$와 서로소이므로 $p \nmid b$이고 $p \nmid c$이며, 유클리드 보조정리에 의해 $p \nmid -bc$이다. 따라서 "$r^2 \equiv -bc \pmod p$인 정수 $r$이 있다"는 것은 $-bc$가 법 $p$의 이차잉여라는 것과 같다. $b$, $c$에 대해서도 같다.

**(3)의 증명.** 정수해는 유리수해이다. $(x, y, z)$가 $(0, 0, 0)$이 아닌 유리수해이면 [[rational-numbers-field|유리수체]]의 (3)에 의해 $dx$, $dy$, $dz$가 모두 정수인 자연수 $d$가 있고, 방정식에 $d^2$을 곱하면 $(dx, dy, dz)$가 $(0, 0, 0)$이 아닌 정수해이다.

**(1)의 증명: 해가 있으면 두 조건이 성립한다.** $(x_0, y_0, z_0)$이 $(0, 0, 0)$이 아닌 정수해라 하자. $0$이 아닌 정수의 약수는 그 [[absolute-value|절댓값]] 이하이므로, $x_0$, $y_0$, $z_0$을 모두 나누는 자연수 가운데 가장 큰 $g$가 있다([[well-ordering-principle|정렬 원리]]의 (나)). $x_0 = gx$, $y_0 = gy$, $z_0 = gz$라 하면 $(x, y, z)$도 $(0, 0, 0)$이 아닌 해이고, $x$, $y$, $z$를 모두 나누는 소수는 없다. 그런 소수 $p$가 있으면 $gp$가 $g$보다 큰 공약수가 된다.

(i) $a$, $b$, $c$가 모두 양수이면 $ax^2$, $by^2$, $cz^2$은 $0$ 이상이고 그 가운데 적어도 하나는 양수이므로 합이 $0$일 수 없다. 모두 음수이면 방정식에 $-1$을 곱해 같은 모순을 얻는다.

(ii) 먼저 $\gcd(a, z) = 1$이다. 그렇지 않으면 $p \mid a$이고 $p \mid z$인 소수 $p$가 있다. $by^2 = -ax^2 - cz^2$이므로 $p \mid by^2$이고, $a$와 $b$가 서로소여서 $p \nmid b$이므로 $p \mid y$이다. 그러면 $p^2 \mid by^2 + cz^2$이므로 $p^2 \mid ax^2$이다. $a = pa_1$이라 하면 $p \mid a_1x^2$이고, $p^2 \nmid a$여서 $p \nmid a_1$이므로 $p \mid x$이다. $p$가 $x$, $y$, $z$를 모두 나누게 되어 모순이다.

[[bezout-identity|베주 항등식]]에 의해 $zh \equiv 1 \pmod{|a|}$인 정수 $h$가 있다. $b(ax^2 + by^2 + cz^2) = 0$에서 $(by)^2 \equiv -bcz^2 \pmod{|a|}$이고, 양변에 $h^2$을 곱하면([[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]])
$$
\begin{aligned}
(byh)^2 &\equiv -bc\,(zh)^2 \\
&\equiv -bc \pmod{|a|}
\end{aligned}
$$
이다. $r = byh$로 두면 된다. 방정식과 가정은 $a$, $b$, $c$와 $x$, $y$, $z$의 자리를 함께 바꾸어도 그대로이므로 $s$와 $t$도 같은 방법으로 얻는다.

**(1)의 증명: 두 조건이 성립하면 해가 있다.** (i), (ii)가 성립한다고 하자.

*자리와 부호를 맞추기.* $(a, b, c)$를 $(-a, -b, -c)$로 바꾸어도 $-bc$, $-ca$, $-ab$와 $|a|$, $|b|$, $|c|$는 그대로이고, 방정식의 해도 그대로이다. 세 계수의 자리를 바꾸면 (ii)의 세 합동식의 자리와 해의 좌표의 자리가 바뀔 뿐이다. 가정과 (i)도 두 가지 바꾸기에서 그대로이다. (i)에 의해 세 계수 가운데 양수는 하나이거나 둘이다. 둘이면 $-1$을 곱해 하나로 만들고, 그 하나를 첫째 자리로 옮긴다. 그래서 $a > 0$, $b < 0$, $c < 0$이라 해도 된다. 이때 $bc > 0$이고 $abc > 0$이며
$$
\begin{gathered}
|a| = a,\quad |bc| = bc, \\
|ca| = -ca,\quad |ab| = -ab
\end{gathered}
$$
이다. (가)에 의해 $bc$, $-ca$, $-ab$는 모두 제곱 인수가 없는 자연수이다.

*$b = c = -1$인 경우.* (ii)에 의해 $r^2 \equiv -1 \pmod a$인 정수 $r$이 있다. $a$를 나누는 홀수인 소수 $p$에서 $r^2 \equiv -1 \pmod p$이므로 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $p \equiv 1 \pmod 4$이다. 따라서 $p \equiv 3 \pmod 4$인 소수 $p$는 $a$를 나누지 않고, $a$에서 그런 $p$의 지수는 $0$으로 짝수이다. [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 (2)에 의해 $a = y^2 + z^2$인 정수 $y$, $z$가 있고, $(1, y, z)$가 해이다.

*나머지 경우: 비둘기집.* $b = c = -1$이 아니라 하자. 곧 $bc \ne 1$이다. $X$를 $X^2 \le bc$인 가장 큰 $0$ 이상의 정수라 하자. $0$이 이 부등식을 만족하고, $X \ge 1$이면 $X \le X^2 \le bc$여서 이런 정수는 위로 유계이므로 정렬 원리의 (나)에 의해 $X$가 있다. 같은 방법으로 $Y^2 \le -ca$인 가장 큰 $Y \ge 0$과 $Z^2 \le -ab$인 가장 큰 $Z \ge 0$을 잡는다. 그러면 $(X + 1)^2 > bc$, $(Y + 1)^2 > -ca$, $(Z + 1)^2 > -ab$이고, 곱하면
$$
\begin{aligned}
&\bigl((X + 1)(Y + 1)(Z + 1)\bigr)^2 \\
&\quad > (bc)(-ca)(-ab) = (abc)^2
\end{aligned}
$$
이다. 두 밑이 양수이므로 $(X + 1)(Y + 1)(Z + 1) > abc$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (iii)).

$0 \le x \le X$, $0 \le y \le Y$, $0 \le z \le Z$인 정수의 순서쌍 $(x, y, z)$ 전체의 집합을 $B$라 하자. $1 \le i \le X + 1$인 $i$에 $i - 1$을 대응시키면 $0$ 이상 $X$ 이하인 정수가 $X + 1$개임을 알 수 있으므로, [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (1)에 의해 $B$의 원소는 $(X + 1)(Y + 1)(Z + 1)$개이다. (ii)의 $r$, $s$, $t$를 하나씩 정하고, $(x, y, z) \in B$에
$$
\bigl([by - rz],\ [cz - sx],\ [ax - ty]\bigr)
$$
를 대응시킨다. 동치류는 차례로 $\mathbb{Z}_{|a|}$, $\mathbb{Z}_{|b|}$, $\mathbb{Z}_{|c|}$의 것이다. [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 값이 들어가는 곱집합의 원소는 $|a|\,|b|\,|c| = abc$개이다. [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 값이 같은 서로 다른 두 원소가 $B$에 있다. 그 둘의 차를 이제부터 $(x, y, z)$라 하자. 그러면 $(x, y, z) \ne (0, 0, 0)$이고
$$
\begin{gathered}
by \equiv rz \pmod{|a|}, \\
cz \equiv sx \pmod{|b|}, \\
ax \equiv ty \pmod{|c|}
\end{gathered}
$$
이며, $|x| \le X$, $|y| \le Y$, $|z| \le Z$이므로
$$
\begin{gathered}
x^2 \le bc,\quad y^2 \le -ca, \\
z^2 \le -ab
\end{gathered}
$$
이다.

*$abc$로 나누어떨어진다.* $N = ax^2 + by^2 + cz^2$이라 하자. 법 $|a|$에서
$$
\begin{aligned}
bN &\equiv (by)^2 + bcz^2 \\
&\equiv (r^2 + bc)z^2 \equiv 0
\end{aligned}
$$
이고 $a$와 $b$는 서로소이므로 $a \mid N$이다([[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]). 같은 방법으로 법 $|b|$에서 $cN \equiv (cz)^2 + cax^2 \equiv (s^2 + ca)x^2 \equiv 0$이므로 $b \mid N$이고, 법 $|c|$에서 $aN \equiv (ax)^2 + aby^2 \equiv (t^2 + ab)y^2 \equiv 0$이므로 $c \mid N$이다. $a$, $b$가 서로소이므로 $ab \mid N$이다. $ab$와 $c$의 공통인 소인수는 유클리드 보조정리에 의해 $a$나 $b$와 $c$의 공통인 소인수가 되므로 없다. 곧 $ab$와 $c$도 서로소이고 $abc \mid N$이다.

*크기.* $x^2 \le bc$에서 $ax^2 \le abc$이다. 등호가 성립하면 $bc = x^2$이고 (가)에 의해 $bc = 1$이 되어 지금의 경우에 어긋난다. 따라서 $ax^2 < abc$이다. $b < 0$이고 $c < 0$이므로 $by^2 \le 0$, $cz^2 \le 0$이고, $N < abc$이다. 또 $by^2 \ge b(-ca) = -abc$이고 $cz^2 \ge c(-ab) = -abc$이므로 $N \ge -2abc$이다. 여기서 등호가 성립하면 $y^2 = -ca$이고 $z^2 = -ab$이다. (가)에 의해 $-ca = 1$이고 $-ab = 1$이므로 $a = 1$이고 $b = c = -1$이 되어 어긋난다. 따라서
$$
-2abc < N < abc
$$
이고, $N$은 $abc$의 배수이므로 $N = 0$이거나 $N = -abc$이다.

*마무리.* $N = 0$이면 $(x, y, z)$가 $(0, 0, 0)$이 아닌 해이다.

$N = -abc$라 하자. $q = z^2 + ab$로 두면 $ax^2 + by^2 = -cz^2 - abc = -cq$이다. 전개하면 $2abxyz$ 꼴의 항이 지워져
$$
\begin{aligned}
&a(xz + by)^2 + b(yz - ax)^2 \\
&\quad = (ax^2 + by^2)(z^2 + ab)
\end{aligned}
$$
이다. 오른쪽은 $-cq^2$이므로 $(xz + by,\ yz - ax,\ q)$는 방정식의 정수해이다. $q \ne 0$이면 이것은 $(0, 0, 0)$이 아니다. $q = 0$이면 $z^2 = -ab$이고 (가)에 의해 $-ab = 1$이므로 $a = 1$, $b = -1$이다. 이때는 $1 - 1 + 0 = 0$이므로 $(1, 1, 0)$이 해이다.
:::

증명은 해를 찾는 방법이기도 합니다. $r$, $s$, $t$를 고르는 일은 세 번뿐이고, $0$ 이상인 것 가운데 가장 작은 것으로 정하면 고를 것도 없습니다. 계수가 크면 살펴볼 $(x, y, z)$가 $|abc|$개를 넘어 실제 계산에는 느린 방법입니다.

## 예시와 반례

:::example[2x² + 3y² − 11z² = 0 의 두 조건]
$2$, $3$, $-11$은 제곱 인수가 없고 둘씩 서로소이며 부호가 모두 같지는 않습니다. 조건 (ii)를 봅시다. $-bc = 33 \equiv 1^2 \pmod 2$, $-ca = 22 \equiv 1^2 \pmod 3$, $-ab = -6 \equiv 5 \equiv 4^2 \pmod{11}$입니다. 두 조건이 성립하므로 $(0, 0, 0)$이 아닌 정수해가 있습니다. 실제로 $2 \cdot 2^2 + 3 \cdot 1^2 - 11 \cdot 1^2 = 0$이므로 $(2, 1, 1)$이 해입니다.
:::

:::example[증명을 따라 x² − 2y² − 7z² = 0 의 해 찾기]
$a = 1$, $b = -2$, $c = -7$이면 $abc = 14$입니다. $r = 0$이고, $-ca = 7 \equiv 1 \pmod 2$이므로 $s = 1$, $-ab = 2 \equiv 3^2 \pmod 7$이므로 $t = 3$입니다. $bc = 14$, $-ca = 7$, $-ab = 2$에서 $X = 3$, $Y = 2$, $Z = 1$이고, 후보는 $4 \cdot 3 \cdot 2 = 24$개로 $14$보다 많습니다.

$(1, 0, 0)$과 $(0, 2, 1)$을 봅시다. $cz - sx$의 값은 $-1$과 $-7$로 법 $2$에서 합동이고, $ax - ty$의 값은 $1$과 $-6$으로 법 $7$에서 합동입니다. 법 $1$에서는 볼 것이 없습니다. 두 후보의 차 $(1, -2, -1)$에서 $N = 1 - 8 - 7 = -14 = -abc$입니다. $q = z^2 + ab = -1$이고
$$
\begin{gathered}
xz + by = -1 + 4 = 3, \\
yz - ax = 2 - 1 = 1
\end{gathered}
$$
이므로 해 $(3, 1, -1)$을 얻습니다. $9 - 2 - 7 = 0$입니다.
:::

:::counterexample[실수해는 있지만 정수해가 없는 x² + y² − 3z² = 0]
$1$, $1$, $-3$은 부호가 모두 같지는 않으므로 $(\sqrt{3}, 0, 1)$ 같은 실수해가 있습니다. 그러나 $-ab = -1$이고 법 $3$에서 정수의 제곱은 $0$이나 $1$과 합동이므로 $t^2 \equiv -1 \pmod 3$인 정수 $t$가 없습니다. 조건 (ii)가 깨져 $(0, 0, 0)$이 아닌 정수해가 없습니다. (3)에 의해 유리수해도 없습니다.
:::

:::counterexample[합동 조건만 성립하는 x² + y² + 5z² = 0]
$-ab = -1 \equiv 2^2 \pmod 5$이고 $|a| = |b| = 1$이므로 조건 (ii)는 성립합니다. 하지만 세 계수가 모두 양수여서 (i)이 깨지고, 정수해는 $(0, 0, 0)$뿐입니다. 합동식은 부호를 알아채지 못합니다.
:::

:::counterexample[계수가 서로소가 아닌 3x² + y² − 6z² = 0]
둘씩 서로소라는 가정이 없으면 두 조건이 성립해도 해가 없을 수 있습니다. $a = 3$, $b = 1$, $c = -6$은 저마다 제곱 인수가 없고 부호가 모두 같지는 않습니다. $-bc = 6 \equiv 0^2 \pmod 3$이고 $-ab = -3 \equiv 3^2 \pmod 6$이므로 (ii)의 합동식도 모두 풀립니다. 그런데 공약수가 없는 해 $(x, y, z)$가 있다면 $3 \mid y^2$이므로 $y = 3y_1$이고 $x^2 + 3y_1^2 = 2z^2$입니다. 법 $3$에서 $x^2 \equiv 2z^2$이면 $x$와 $z$가 모두 $3$의 배수여야 하고, 이것은 공약수가 없다는 데 어긋납니다. 이런 방정식은 [[reduction-of-ternary-diagonal-forms|세 변수 대각형의 계수 정리하기]]로 계수를 먼저 정리해야 합니다. 정리한 계수 $(1, 3, -2)$에서는 $-ca = 2$가 법 $3$에서 제곱과 합동이 아니라는 것이 바로 보입니다.
:::

:::counterexample[제곱 인수가 있는 x² + y² − 4z² = 0]
제곱 인수가 없다는 가정이 없으면 해가 있어도 (ii)가 깨질 수 있습니다. $(2, 0, 1)$은 해이지만, $-ab = -1$이고 정수의 제곱은 법 $4$에서 $0$이나 $1$과 합동이므로 $t^2 \equiv -1 \pmod 4$인 정수 $t$는 없습니다.
:::

## 역사와 맥락

Aitken 과 Lemmermeyer 에 따르면 이 방정식에 라그랑주가 1768년에 해가 있는지를 유한 번에 판정하는 내림의 방법을 주었고, 두 조건이 필요하다는 것은 오일러가 알고 있었으며, 충분하다는 것을 르장드르가 증명했습니다. 르장드르의 결과의 해를 두 문헌은 다르게 적습니다. Liu 와 McOsker 는 1785년, Aitken 과 Lemmermeyer 는 1788년이라고 합니다. 르장드르는 이 정리를 이차 상호법칙을 증명하려는 첫 시도에 썼는데, 그 증명에는 빈틈이 있었습니다. 가우스는 1801년의 책에서 이 정리를 세 변수 이차형식의 이론으로 다시 증명했습니다.

## 확인 질문

:::check[$5x^2 + 3y^2 - 7z^2 = 0$은 $(0, 0, 0)$이 아닌 정수해를 갖습니까?]
갖지 않습니다. $5$, $3$, $-7$은 제곱 인수가 없고 둘씩 서로소이며 부호는 문제가 없습니다. $-bc = 21 \equiv 1^2 \pmod 5$이지만, $-ca = 35 \equiv 2 \pmod 3$이고 법 $3$에서 정수의 제곱은 $0$이나 $1$과 합동입니다. 합동식 하나가 풀리지 않으므로 (1)에 의해 해가 없습니다.
:::

:::check[소수 $p$에 대하여 $x^2 + y^2 = pz^2$이 $(0, 0, 0)$이 아닌 정수해를 갖는 것은 언제입니까?]
$a = b = 1$, $c = -p$로 두면 가정과 (i)이 성립합니다. (2)의 (ii)에 의해 남는 조건은 $p$가 홀수일 때 $-1$이 법 $p$의 이차잉여라는 것뿐입니다. [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 답은 $p = 2$이거나 $p \equiv 1 \pmod 4$일 때입니다. $z = 1$인 해가 있는 소수, 곧 두 제곱수의 합인 소수와 같습니다([[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]의 (1)).
:::

:::check[증명에서 $b = c = -1$인 경우를 따로 본 까닭은 무엇입니까?]
크기를 어림할 때 $ax^2 < abc$라는 엄격한 부등식을 썼습니다. 이것은 $bc$가 제곱수가 아니라는 데서 나오는데, $b = c = -1$이면 $bc = 1$이 제곱수입니다. 이때 $abc = a$이고 $(x, y, z) = (1, 0, 0)$에서 $N = a$가 될 수 있어, $N$이 $0$이거나 $-abc$라고 말할 수 없습니다.
:::
