---
title: 법 p 의 페르마 방정식
title_en: The Fermat Equation Modulo Primes
aliases: [소수를 법으로 하는 페르마 방정식, 페르마 합동식, Fermat equation modulo p, Fermat congruence]
kind: theorem
field: number-theory
msc: ["11D41", "11A07", "05D10"]
level: undergrad
summary: 지수 n 을 정하면 충분히 큰 모든 소수 p 에서, x 와 y 의 n 제곱의 합이 z 의 n 제곱과 법 p 로 합동이고 어느 것도 p 로 나누어떨어지지 않는 정수 x, y, z 가 있음을 합에 관한 슈어 정리와 원시근으로 증명한다. 지수가 1, 2, 3 이면 그런 해가 없는 소수를 모두 찾는다.
requires: [function, prime-number, well-ordering-principle, even-and-odd, divisibility, division-theorem, greatest-common-divisor, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, congruence-cancellation, residues-modulo-n, prime-power-divisors, fermats-little-theorem, euler-phi-function, factorial, primitive-root-modulo-n, primitive-root-modulo-prime, multicolor-ramsey-theorem, schur-theorem, small-schur-numbers, small-ramsey-numbers]
proof: full
sources:
  - ref: gasarch-schur-and-primes
    loc: "2. Preliminaries, Lemma 2.1, p. 3; 3. General Theorem, Theorem 3.1 의 증명, p. 4–5"
    checked: original
    note: "슈어 정리의 진술이 Lemma 2.1 이다. Theorem 3.1 의 증명은 정수를 소인수의 지수를 n 으로 나눈 나머지로 칠하고 슈어 정리로 x + y = z 를 얻은 뒤, 세 수에 같은 수를 곱해 저마다 가역원과 n제곱의 곱으로 만든다. 이 항목은 곱하는 대신 공통 인수 g^i 를 지운다. 이 항목의 증명은 소인수의 지수 대신 원시근의 지수를 쓰는 같은 발상이고, 다루는 정리는 다르다. 출처는 그 길로 소수가 무한히 많다는 것을 얻는다."
  - ref: dinasso-luperi-baglini-rado-theorem
    loc: "1절 Theorem 1.3 앞 문단, p. 2; References [12], p. 11"
    checked: original
    note: "슈어의 1916년 논문의 제목에 이 합동식이 나온다는 것을 이 참고문헌 목록에서 확인했다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합동은 [[congruence-modulo-n|합동]], 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 슈어 수 $\operatorname{Sch}(n)$은 [[schur-theorem|합에 관한 슈어 정리]]의 (2)의 것이고, $\operatorname{R}_n(3)$은 [[multicolor-ramsey-theorem|여러 색의 램지 정리]]의 (1)의 (iv)의 것이다.

$n$이 자연수이고 $p$가 [[prime-number|소수]]라 하자. 이 항목에서 지수 $n$의 **법 $p$의 페르마 방정식의 해**(solution of the Fermat equation modulo $p$)는
$$
\begin{gathered}
x^n + y^n \equiv z^n \pmod p, \\
p \nmid x, \quad p \nmid y, \quad p \nmid z
\end{gathered}
$$
인 정수 $x$, $y$, $z$를 뜻한다. 다음이 성립한다.

1. (충분히 큰 소수) $p \ge \operatorname{Sch}(n) + 2$이면 지수 $n$의 법 $p$의 페르마 방정식의 해가 있다. 특히 $p \ge \operatorname{R}_n(3)$이면 해가 있고, $p \ge 3 \cdot n!$이면 해가 있다.
2. (해가 없는 지수) $p - 1 \mid n$이면 지수 $n$의 법 $p$의 페르마 방정식의 해는 없다. 특히 $p = 2$이면 모든 자연수 $n$에서 해가 없다.
3. (작은 지수) 지수 $n$의 법 $p$의 페르마 방정식의 해가 없는 소수 $p$는 $n = 1$이면 정확히 $2$이고, $n = 2$이면 정확히 $2$, $3$, $5$이고, $n = 3$이면 정확히 $2$, $7$, $13$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)–(Z4)와 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Congruence is as in the entry on congruence, and powers are as in the entry on powers of a prime and their divisors. The Schur number $\operatorname{Sch}(n)$ is that of part (2) of the entry on Schur's theorem on sums, and $\operatorname{R}_n(3)$ is that of part (1)(iv) of the entry on Ramsey's theorem for several colors.

Let $n$ be a natural number and let $p$ be a prime. In this entry a **solution of the Fermat equation modulo $p$** with exponent $n$ means integers $x$, $y$, $z$ with
$$
\begin{gathered}
x^n + y^n \equiv z^n \pmod p, \\
p \nmid x, \quad p \nmid y, \quad p \nmid z.
\end{gathered}
$$
The following hold.

1. (Sufficiently large primes) If $p \ge \operatorname{Sch}(n) + 2$, then the Fermat equation modulo $p$ with exponent $n$ has a solution. In particular it has a solution if $p \ge \operatorname{R}_n(3)$, and it has a solution if $p \ge 3 \cdot n!$.
2. (Exponents without solutions) If $p - 1 \mid n$, then the Fermat equation modulo $p$ with exponent $n$ has no solution. In particular, if $p = 2$ then it has no solution for any natural number $n$.
3. (Small exponents) The primes $p$ for which the Fermat equation modulo $p$ with exponent $n$ has no solution are exactly $2$ if $n = 1$, exactly $2$, $3$, $5$ if $n = 2$, and exactly $2$, $7$, $13$ if $n = 3$.

For computation and order in the integers, the proof uses (Z1)–(Z4) of the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

법 $p$에서 $n$제곱수는 드물 수 있습니다. 예를 들어 법 $13$에서 $0$이 아닌 세제곱수의 나머지는 $1$, $5$, $8$, $12$ 넷뿐이고, 이 가운데 둘을 더해 다시 이 넷 가운데 하나를 얻을 수 없습니다. 소수가 아주 크면 $n$제곱수의 나머지도 많으므로 그런 셋이 나올 것 같지만, 어떻게 확실하게 말할 수 있을까요?

여기서 $n$제곱수만 보지 않고 $1$부터 $p - 1$까지의 모든 수를 봅니다. 법 $p$의 원시근 $g$를 쓰면 모든 수가 $g$의 거듭제곱이 되고, 지수를 $n$으로 나눈 나머지가 같은 수끼리 모으면 $n$개 이하의 모임이 생깁니다. 나머지가 $0$인 모임의 수는 모두 $n$제곱수와 합동이고, 다른 모임의 수는 $n$제곱수에 $g$, $g^2$ 등을 곱한 것과 합동입니다. 이 모임을 색이라 보면 슈어 정리가 어느 한 모임 안에서 $a + b = e$인 세 수를 찾아 줍니다. 그 모임이 나머지가 $0$인 모임이 아니어도 괜찮습니다. 세 수에 공통으로 곱해진 $g^i$를 지우면 $n$제곱수 셋이 남기 때문입니다.

소수가 커야 한다는 조건은 $1$부터 $p - 1$까지의 구간이 슈어 정리를 쓸 만큼 길어야 한다는 뜻입니다. $p$가 소수라는 것은 원시근이 있다는 것과 $g^i$를 지울 수 있다는 것에 쓰입니다.

## 증명

:::idea
원시근 $g$로 $a \equiv g^t$라 쓰고 $a$를 $t$를 $n$으로 나눈 나머지로 칠한다. 색이 같은 합 $a + b = e$에서 공통 인수 $g^i$를 지우면 $n$제곱수의 합동식이 남는다.
:::

:::hint
$t = nq + i$이면 $g^t = (g^q)^n g^i$입니다.
:::

:::hint
(2)에서는 [[fermats-little-theorem|페르마의 소정리]]로 $x^n$, $y^n$, $z^n$의 나머지를 구하세요.
:::

:::hint
(3)에서는 작은 슈어 수의 값과 상한으로 살펴볼 소수를 유한 개로 줄이세요.
:::

:::proof
**(1).** $N = p - 1$이라 하자. $N \ge \operatorname{Sch}(n) + 1$이다. [[primitive-root-modulo-prime|소수 법의 원시근]]의 (1)에 의해 법 $p$의 원시근 $g$가 있다. [[euler-phi-function|오일러 피 함수]]의 4에 의해 $\varphi(p) = p - 1$이고, $a \in \{1, \dots, N\}$이면 $\gcd(a, p) = 1$이다. 따라서 [[primitive-root-modulo-n|법 n의 원시근]]의 (3)의 (ii)에 의해 $a \in \{1, \dots, N\}$마다
$$
a \equiv g^{t} \pmod p, \qquad 0 \le t \le p - 2
$$
인 정수 $t$가 하나씩 정해진다. 이 $t$를 [[division-theorem|나눗셈 정리]]로 $t = n q_a + i_a$, $0 \le i_a \le n - 1$이라 쓴다. $t \ge 0$이고 $i_a \le n - 1$이므로 $n(q_a + 1) > t \ge 0$이고, 따라서 $q_a \ge 0$이다. $c(a) = i_a + 1$로 함수 $c : \{1, \dots, N\} \to \{1, \dots, n\}$을 정한다.

$N > \operatorname{Sch}(n)$이므로 [[schur-theorem|합에 관한 슈어 정리]]의 (2)의 (i)에 의해 $c$에 색이 같은 합이 있다. 곧 $a + b = e$이고 $i_a = i_b = i_e$인 $a, b, e \in \{1, \dots, N\}$이 있다. 이 공통의 값을 $i$라 하고
$$
x = g^{q_a}, \qquad y = g^{q_b}, \qquad z = g^{q_e}
$$
로 둔다. [[prime-power-divisors|거듭제곱]]의 1의 (ii), (iii)에 의해 $g^{n q_a + i} = x^n g^i$이고, $b$와 $e$에서도 같다. $a + b = e$에 넣으면 [[congruence-arithmetic|합동식의 계산]]의 1과 2에 의해
$$
(x^n + y^n) g^i \equiv z^n g^i \pmod p
$$
이다. 원시근의 (3)의 (i)에 의해 $\gcd(g^i, p) = 1$이므로 [[congruence-cancellation|합동식의 소거]]에 의해 $x^n + y^n \equiv z^n \pmod p$이다. 또 같은 (3)의 (i)에 의해 $x$, $y$, $z$는 모두 $p$와 서로소이고, $p \ge 2$이므로 셋 가운데 어느 것도 $p$로 나누어떨어지지 않는다.

[[schur-theorem|합에 관한 슈어 정리]]의 (2)의 (ii)에 의해 $\operatorname{Sch}(n) + 2 \le \operatorname{R}_n(3) \le 3 \cdot n!$이므로 나머지 두 문장이 따라 나온다.

**(2).** $n = (p - 1)k$라 하자. $n$과 $p - 1$이 양수이므로 $k$는 자연수이다. $x$, $y$, $z$가 해라 하자. $p \nmid x$이므로 [[fermats-little-theorem|페르마의 소정리]]의 1에 의해 $x^{p-1} \equiv 1 \pmod p$이고, [[congruence-arithmetic|합동식의 계산]]의 5와 [[prime-power-divisors|거듭제곱]]의 1의 (iii), (iv)에 의해 $x^n = (x^{p-1})^k \equiv 1^k = 1 \pmod p$이다. $y^n$과 $z^n$도 마찬가지로 $1$과 합동이다. 따라서 $1 + 1 \equiv 1 \pmod p$, 곧 $p \mid 1$이 되어 $p \ge 2$와 어긋난다. $p = 2$이면 $p - 1 = 1$이 모든 자연수를 나눈다.

**(3).** [[congruence-arithmetic|합동식의 계산]]의 5에 의해 합동인 두 정수의 $n$제곱은 합동이므로, [[residues-modulo-n|나머지]]의 1에 의해, $p \nmid x$인 $x$의 $n$제곱의 나머지를 알려면 $1 \le x \le p - 1$인 $x$만 보면 된다.

*$n = 1$.* [[small-schur-numbers|작은 슈어 수]]의 (1)에 의해 $\operatorname{Sch}(1) + 2 = 3$이므로 $p \ge 3$이면 (1)에 의해 해가 있다. $p = 2$이면 (2)에 의해 해가 없다.

*$n = 2$.* 같은 (1)에 의해 $\operatorname{Sch}(2) + 2 = 6$이므로 $p \ge 6$이면 해가 있다. $6$보다 작은 소수는 $2$, $3$, $5$이다. $p = 2$와 $p = 3$에서는 $p - 1 \mid 2$이므로 (2)에 의해 해가 없다. $p = 5$에서 $1$, $4$, $9$, $16$은 차례로 $1$, $-1$, $-1$, $1$과 합동이므로 $x^2 + y^2$은 $2$, $0$, $-2$ 가운데 하나와 합동이고, 이 셋은 어느 것도 법 $5$에서 $1$이나 $-1$과 합동이 아니다. 따라서 해가 없다.

*$n = 3$.* 같은 항목의 (4)에 의해 $\operatorname{Sch}(3) + 2 \le 17$이므로 $p \ge 17$이면 해가 있다. $17$보다 작은 소수는 $2$, $3$, $5$, $7$, $11$, $13$이다. 다음 세 줄에 의해 $p = 3, 5, 11$이면 $x = y = 1$로 둔 해가 있다.
$$
\begin{aligned}
1^3 + 1^3 = 2 &\equiv 8 = 2^3 \pmod 3, \\
1^3 + 1^3 = 2 &\equiv 27 = 3^3 \pmod 5, \\
1^3 + 1^3 = 2 &\equiv 343 = 7^3 \pmod{11}
\end{aligned}
$$
마지막 줄은 $343 - 2 = 341 = 11 \cdot 31$에서 나온다. $p = 2$이면 (2)에 의해 해가 없다.

$p = 7$일 때 $1$부터 $6$까지의 세제곱 $1, 8, 27, 64, 125, 216$은 차례로 $1, 1, -1, 1, -1, -1$과 합동이다. $x^3 + y^3$은 $2$, $0$, $-2$ 가운데 하나와 합동이고, 이 셋은 어느 것도 법 $7$에서 $1$이나 $-1$과 합동이 아니다. 따라서 해가 없다.

$p = 13$일 때 $1$부터 $6$까지의 세제곱 $1, 8, 27, 64, 125, 216$은 차례로 $1, -5, 1, -1, -5, -5$와 합동이다. $(13 - x)^3 \equiv (-x)^3 = -x^3 \pmod{13}$이므로 $13$으로 나누어떨어지지 않는 수의 세제곱은 $1$, $-1$, $5$, $-5$ 가운데 하나와 합동이다. 이 가운데 둘(같아도 된다)의 합은 $0$, $\pm 2$, $\pm 4$, $\pm 6$, $\pm 10$이고 $10 \equiv -3$이므로, $x^3 + y^3$은 $0$, $\pm 2$, $\pm 3$, $\pm 4$, $\pm 6$ 가운데 하나와 합동이다. $-6$부터 $6$까지의 서로 다른 정수는 법 $13$에서 합동이 아니므로 $x^3 + y^3$은 $\pm 1$이나 $\pm 5$와 합동일 수 없다. 따라서 해가 없다.
:::

## 예시와 반례

:::example[증명을 p = 17, n = 3 에서 따라가기]
$3$은 법 $17$의 원시근입니다. $3^0, 3^1, \dots, 3^{15}$의 나머지는 차례로
$$
\begin{gathered}
1, 3, 9, 10, 13, 5, 15, 11, \\
16, 14, 8, 7, 4, 12, 2, 6
\end{gathered}
$$
입니다. 지수를 $3$으로 나눈 나머지가 $0$인 수는 $1, 4, 6, 10, 14, 15$, $1$인 수는 $3, 8, 11, 12, 13$, $2$인 수는 $2, 5, 7, 9, 16$입니다. $3 + 8 = 11$은 색이 같은 합이고, $3 = 3^1$, $8 \equiv 3^{10}$, $11 \equiv 3^7$입니다. 지수가 $3 \cdot 0 + 1$, $3 \cdot 3 + 1$, $3 \cdot 2 + 1$이므로 공통 인수 $3^1$을 지우면 $x = 3^0 = 1$, $y = 3^3 = 27$, $z = 3^2 = 9$이고, $27 \equiv 10$입니다. 확인해 보면 $1^3 + 10^3 = 1001$과 $9^3 = 729$의 차는 $272 = 17 \cdot 16$입니다.
:::

:::example[조건보다 작은 소수의 해]
(1)의 조건은 충분조건입니다. $n = 3$이면 $3 \cdot 3! = 18$이지만 $p = 5$에서도 $1^3 + 1^3 \equiv 3^3$이라는 해가 있습니다. 반대로 $p = 7$과 $p = 13$에는 해가 없으므로, 해가 있는 소수보다 큰 소수에 늘 해가 있는 것은 아닙니다. 법 $13$에서 세제곱의 나머지 $1$, $5$, $8$, $12$는 [[small-ramsey-numbers|작은 램지 수]]의 (2)의 표에서 $n = 13$인 그래프를 정한 차의 집합과 같습니다. 두 곳 모두 이 집합의 두 수를 더한 나머지가 다시 이 집합에 들지 않는다는 성질을 씁니다.
:::

:::example[두 제곱수의 합]
$n = 2$이고 $p \ge 7$이면 큰 정리가 없어도 해를 바로 적을 수 있습니다. $3^2 + 4^2 = 5^2$이고 $7$ 이상인 소수는 $3$, $4$, $5$를 나누지 않습니다. $p = 3$이나 $p = 5$이면 이 세 수 가운데 하나가 $p$로 나누어떨어지므로 이 항목의 뜻으로는 해가 아닙니다.
:::

:::counterexample[나누어떨어지는 수를 허락하기]
$p \nmid x$, $p \nmid y$, $p \nmid z$라는 조건을 빼면 어떤 소수에서도 $x = 0$, $y = z = 1$이 합동식을 만족합니다. 정리가 할 말이 없어지므로 세 수 가운데 어느 것도 $p$로 나누어떨어지지 않는다는 조건을 둡니다.
:::

:::counterexample[소수를 먼저 정하고 지수를 키우기]
(1)에서는 $n$을 먼저 정하고 $p$를 크게 잡습니다. 순서를 바꾸어 $p = 7$을 정하면 (2)에 의해 $n = 6, 12, 18, \dots$에서 해가 없습니다. 모든 지수에 함께 통하는 소수는 없습니다.
:::

:::counterexample[법 p 의 해와 정수해]
합동식의 해가 있다고 해서 그 세 수가 등식까지 만족하는 것은 아니고, $x^n + y^n = z^n$인 자연수가 있다는 결론을 내릴 수도 없습니다. $1^3 + 1^3 \equiv 3^3 \pmod 5$이지만 $1^3 + 1^3 = 2$이고 $3^3 = 27$입니다. 이 정리는 소수마다의 합동식에 관한 것입니다.
:::

## 역사와 맥락

디 나소와 루페리 발리니의 논문은 합에 관한 슈어 정리가 1916년에 나왔다고 적고, 그 논문의 참고문헌에 실린 슈어의 논문은 바로 합동식 $x^m + y^m \equiv z^m \pmod p$에 관한 것입니다.

## 확인 질문

:::check[증명에서 찾은 색이 같은 합 $a + b = e$의 세 수가 $n$제곱수가 아니어도 되는 까닭은 무엇입니까?]
세 수의 지수를 $n$으로 나눈 나머지가 모두 $i$이므로 세 수는 저마다 $n$제곱수에 같은 $g^i$를 곱한 것과 합동입니다. $g^i$는 $p$와 서로소이므로 양변에서 지울 수 있고, 남는 것은 $n$제곱수 셋의 합동식입니다. 나머지가 수마다 달랐다면 곱해진 수가 달라 한꺼번에 지울 수 없습니다.
:::

:::check[지수 $4$에서 (1)이 해를 보장하는 소수는 어디서부터입니까? $p = 5$는 어떻습니까?]
$3 \cdot 4! = 72$이므로 $73$ 이상인 모든 소수에서 해가 있습니다. $p = 5$이면 $p - 1 = 4$가 지수를 나누므로 (2)에 의해 해가 없습니다. 실제로 $5$로 나누어떨어지지 않는 수의 네제곱은 모두 $1$과 합동이고, $1 + 1$은 $1$과 합동이 아닙니다.
:::
