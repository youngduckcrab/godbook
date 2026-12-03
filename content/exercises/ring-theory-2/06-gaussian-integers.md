---
written_by: Claude
status: reviewed
sources:
  - ref: stein-elementary-number-theory
    loc: "5.7절 Sums of Two Squares, Theorem 5.7.1 다음 문단 (p.117) — 문제 '두 제곱수의 합인지 가리고 표현 만들기'와 같은 종류(출처는 2001 이 두 제곱수의 합이 아니고 2 · 3⁴ · 5 · 7² · 13 이 두 제곱수의 합이라는 것을 정리로 가린다)"
  - ref: stein-elementary-number-theory
    loc: "5.8절 Exercises, 연습문제 5.9 (p.122)와 Answers and Hints 의 그 답 (p.153) — 문제 '곱이 두 제곱수의 합인 두 자연수'의 1은 답이 쓰는 'd²n 이 두 제곱수의 합이면 n 도 그렇다'를 d² 대신 두 제곱수의 합인 아무 자연수로 넓힌 것이다"
added: 2026-12-03
---

:::exercise[두 가우스 정수의 최대공약원]
$\mathbb{Z}[i]$에서 $\alpha = 11 + 16i$, $\beta = 4 + 7i$라 하자.

1. [[gaussian-integers-are-euclidean|가우스 정수는 유클리드 정역이다]]의 (1)의 나눗셈을 되풀이해 $\alpha\mathbb{Z}[i] + \beta\mathbb{Z}[i] = \delta\mathbb{Z}[i]$인 $\delta$를 구하고, $\delta = \alpha x + \beta y$인 $x, y \in \mathbb{Z}[i]$를 하나 구하라. $\alpha$와 $\beta$의 최대공약원을 모두 구하라.
2. 1의 $\delta$에 대하여 $N(\delta)$와 정수의 최대공약수 $\gcd(N(\alpha), N(\beta))$를 비교하라.
3. $4 + i$와 $4 - i$의 최대공약원은 정확히 가역원 $1$, $-1$, $i$, $-i$임을 보이고, 이때 최대공약원의 노름과 $\gcd(N(4 + i), N(4 - i))$가 다름을 확인하라.
:::

:::solution
$P = \mathbb{Z}[i]$로 쓰고, 곱은 [[gaussian-integers|가우스 정수]]의 (1)로 계산한다. 정수 $n$을 가우스 정수로 쓸 때는 $\iota(n)$이다.

1. $N(\beta) = 16 + 49 = 65$이다([[norm-of-gaussian-integer|가우스 정수의 노름]]의 정의). $\beta\,\iota(2) = 8 + 14i$이므로
   $$
   \begin{aligned}
   \alpha &= \beta\,\iota(2) + (3 + 2i), \\
   N(3 + 2i) &= 13
   \end{aligned}
   $$
   이고 $2 \cdot 13 = 26 \le 65$이다. 다음으로 $(3 + 2i)(2 + i) = (6 - 2) + (3 + 4)i = 4 + 7i$이므로 $\beta = (3 + 2i)(2 + i) + 0$이다. [[euclidean-domain-examples|유클리드 정역의 예]]의 (1)을 두 등식에 차례로 쓰면
   $$
   \begin{aligned}
   \alpha P + \beta P &= \beta P + (3 + 2i)P \\
   &= (3 + 2i)P + 0P
   \end{aligned}
   $$
   이다. [[ring-basic-properties|환의 기본 성질]]의 (1)에 의해 $0P = \{0\}$이고, [[ideal|아이디얼]]의 (8)의 (ii)의 합의 정의에 의해 아이디얼 $K$에 대하여 $K + \{0\} = K$이므로 $\alpha P + \beta P = (3 + 2i)P$이다. 곧 $\delta = 3 + 2i$로 둘 수 있고, 첫 등식에서 $3 + 2i = \alpha \cdot 1 + \beta\,\iota(-2)$이므로 $x = 1$, $y = \iota(-2)$이다.

   [[greatest-common-divisor-in-a-pid|주 아이디얼 정역의 최대공약원]]의 (3)의 (i)에 의해 $3 + 2i$는 $\alpha$와 $\beta$의 최대공약원이고, 같은 항목의 (1)에 의해 최대공약원은 정확히 $3 + 2i$와 연관원인 원소이다. 가우스 정수의 노름의 (5)에 의해 그것은
   $$
   \begin{gathered}
   3 + 2i,\ \ (-3) + (-2)i, \\
   (-2) + 3i,\ \ 2 + (-3)i
   \end{gathered}
   $$
   의 넷이다.

2. $N(\delta) = 13$이다. $N(\alpha) = 121 + 256 = 377$, $N(\beta) = 65$이고, 정수에서 $377 = 5 \cdot 65 + 52$, $65 = 1 \cdot 52 + 13$, $52 = 4 \cdot 13$이므로 [[euclidean-domain-examples|유클리드 정역의 예]]의 (1)을 $\mathbb{Z}$에서 세 번 쓰면 $377\mathbb{Z} + 65\mathbb{Z} = 13\mathbb{Z}$이고, [[ideal|아이디얼]]의 (8)의 (iii)에 의해 $\gcd(377, 65)\mathbb{Z} = 13\mathbb{Z}$이다. 같은 항목의 (7)의 (iii)의 $n$은 하나뿐이므로 $\gcd(377, 65) = 13$이다. 이 경우에는 $N(\delta) = \gcd(N(\alpha), N(\beta))$이다.

3. $N(4 + i) = N(4 - i) = 17$이다. $17 = 2 \cdot 8 + 1 = 3 \cdot 5 + 2 = 4 \cdot 4 + 1$이고 $5^2 = 25 > 17$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $17$은 소수이고, $17 = 4 \cdot 4 + 1$이므로 $17 \equiv 1 \pmod 4$이다. $4 - i = \overline{4 + i}$이므로([[gaussian-integers|가우스 정수]]의 (4)) [[gaussian-primes|가우스 정수의 기약원]]의 (3)의 (ii)에 의해 $4 + i$와 $4 - i$는 기약원이고 서로 연관원이 아니다.

   $c$가 두 수의 공약원이라 하자. $4 + i$는 기약원이므로 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (5)에 의해 $c$는 가역원이거나 $4 + i$와 연관원이다. 연관원이라면 같은 항목의 (4)에 의해 $c \mid 4 - i$에서 $4 + i \mid 4 - i$이고, $4 - i$가 기약원이며 $4 + i$는 가역원이 아니므로 다시 (5)에 의해 $4 + i$와 $4 - i$가 연관원이 되어 어긋난다. 따라서 모든 공약원은 가역원이다. 같은 항목의 (3)에 의해 가역원은 모든 원소를 나누므로 $1$은 두 수의 공약원이고, 공약원 $c$는 가역원이라 $c \mid 1$이다. 따라서 $1$은 최대공약원이고, 주 아이디얼 정역의 최대공약원의 (1)과 정역의 나누어떨어짐과 기약원의 (3)에 의해 최대공약원은 정확히 $1$과 연관원인 원소, 곧 가역원 $1$, $-1$, $i$, $-i$이다([[norm-of-gaussian-integer|가우스 정수의 노름]]의 (4)).

   최대공약원의 노름은 같은 항목의 (4)에 의해 $1$인데 $\gcd(17, 17) = 17$이다. 최대공약원의 노름이 늘 노름의 최대공약수와 같지는 않다.
:::

:::exercise[두 제곱수의 합인지 가리고 표현 만들기]
$245$, $252$, $306$, $637$ 가운데 두 제곱수의 합인 것을 모두 가려라. 두 제곱수의 합인 것은 [[product-of-sums-of-two-squares|두 제곱수의 합의 곱]]의 (1)이나 (2)로 표현 $a^2 + b^2$을 하나 만들어라.
:::

:::solution
1. $245 = 7^2 \cdot 5$이고 $5 = 1^2 + 2^2$이다. [[product-of-sums-of-two-squares|두 제곱수의 합의 곱]]의 (2)를 $k = 7$에 쓰면 $245 = 7^2 + 14^2$이다. 실제로 $49 + 196 = 245$이다.

2. $252 = 7 \cdot 36$이다. $7 = 2 \cdot 3 + 1 = 3 \cdot 2 + 1$이고 $3^2 = 9 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $7$은 소수이고, $7 = 4 \cdot 1 + 3$이므로 $7 \equiv 3 \pmod 4$이다. $7 \mid 252$이고 $252 = 5 \cdot 49 + 7$이며 $0 < 7 < 49$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $49 \nmid 252$이다. [[sum-of-two-squares-obstruction|두 제곱수의 합과 4k + 3 꼴의 소수]]의 (3)에 의해 $252$는 두 제곱수의 합이 아니다.

3. $306 = 3^2 \cdot 34$이고 $34 = 2 \cdot 17$, $2 = 1^2 + 1^2$, $17 = 1^2 + 4^2$이다. 두 제곱수의 합의 곱의 (1)에 의해 $(1^2 + 1^2)(1^2 + 4^2) = (1 \cdot 1 - 1 \cdot 4)^2 + (1 \cdot 4 + 1 \cdot 1)^2 = 3^2 + 5^2$이므로 $34 = 3^2 + 5^2$이고, (2)를 $k = 3$에 쓰면 $306 = 9^2 + 15^2$이다. 실제로 $81 + 225 = 306$이다.

4. $637 = 7^2 \cdot 13$이고 $13 = 2^2 + 3^2$이다. 두 제곱수의 합의 곱의 (2)를 $k = 7$에 쓰면 $637 = 14^2 + 21^2$이다. 실제로 $196 + 441 = 637$이다.

따라서 두 제곱수의 합인 것은 $245$, $306$, $637$이고, $252$는 아니다.
:::

:::exercise[1 + i로 나누어떨어지는 가우스 정수]
$a$, $b$가 정수이고 $\alpha = a + bi$라 하자.

1. $\mathbb{Z}[i]$에서 $1 + i \mid \alpha$인 것은 정확히 $b - a$가 짝수일 때임을 보여라.
2. $N(\alpha)$가 짝수인 것은 정확히 $b - a$가 짝수일 때임을 보여라.
3. $0$이 아닌 모든 가우스 정수 $\alpha$에 대하여 $\alpha = (1 + i)^k \beta$이고 $N(\beta)$가 홀수인 $0$ 이상의 정수 $k$와 가우스 정수 $\beta$가 있음을 보여라.
4. $\alpha = 2 + 14i$에 대하여 3의 $k$와 $\beta$를 하나 구하라.
:::

:::solution
가우스 정수의 곱은 [[gaussian-integers|가우스 정수]]의 (1)로 계산한다. 정수 $c$, $d$에 대하여
$$
(1 + i)(c + di) = (c - d) + (c + d)i
$$
이다.

1. $1 + i \mid \alpha$라 하면 $\alpha = (1 + i)(c + di)$인 정수 $c$, $d$가 있고, 위 식과 가우스 정수의 (3)에 의해 $a = c - d$, $b = c + d$이다. 그러면 $b - a = 2d$는 짝수이다. 거꾸로 $b - a = 2d$인 정수 $d$가 있다고 하고 $c = a + d$로 두면 $c - d = a$, $c + d = a + 2d = b$이므로 위 식에 의해 $\alpha = (1 + i)(c + di)$이고 $1 + i \mid \alpha$이다.

2. 모든 정수 $x$에 대하여 $x^2 - x = x(x - 1)$은 짝수이다. [[even-and-odd|짝수와 홀수]]에서 받아들인 사실로 $x$는 짝수이거나 홀수이고, $x = 2s$이면 $x(x - 1) = 2(s(x - 1))$, $x = 2s + 1$이면 $x - 1 = 2s$이어서 $x(x - 1) = 2(xs)$이기 때문이다. 그러면
   $$
   \begin{aligned}
   &N(\alpha) - (b - a) \\
   &\quad = (a^2 - a) + (b^2 - b) + 2a
   \end{aligned}
   $$
   는 짝수이다. 곧 $N(\alpha) = (b - a) + 2t$인 정수 $t$가 있다. $b - a = 2u$이면 $N(\alpha) = 2(u + t)$는 짝수이고, $N(\alpha) = 2v$이면 $b - a = 2(v - t)$는 짝수이다.

3. 자연수 $n$에 대한 명제 $S_n$을 "$N(\alpha) = n$인 모든 가우스 정수 $\alpha$에 대하여 그런 $k$와 $\beta$가 있다"로 두고 [[strong-induction|강한 귀납법]]을 쓴다. [[norm-of-gaussian-integer|가우스 정수의 노름]]의 (3)에 의해 $0$이 아닌 $\alpha$의 노름은 자연수이므로 이것으로 충분하다.
   - 기초 단계: $N(\alpha) = 1$은 홀수이므로 $k = 0$, $\beta = \alpha$로 두면 된다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (6)의 (i)에 의해 $(1 + i)^0 = 1$이다.
   - 귀납 단계: $S_1, \dots, S_m$이 참이고 $N(\alpha) = m + 1$이라 하자. $N(\alpha)$가 홀수이면 기초 단계처럼 $k = 0$, $\beta = \alpha$이다. 짝수이면 2와 1에 의해 $\alpha = (1 + i)\alpha'$인 가우스 정수 $\alpha'$이 있다. 가우스 정수의 노름의 (2), (7)에 의해 $N(\alpha) = 2N(\alpha')$이고, $\alpha \ne 0$이므로 $\alpha' \ne 0$이며 같은 항목의 (3)에 의해 $N(\alpha') \ge 1$이다. 따라서 $N(\alpha') = N(\alpha) - N(\alpha') \le m$이고, $S_{N(\alpha')}$에 의해 $\alpha' = (1 + i)^{k'}\beta$이고 $N(\beta)$가 홀수인 $k'$, $\beta$가 있다. 가환환의 유한 곱의 (6)의 (i)에 의해 $\alpha = (1 + i)^{k' + 1}\beta$이다.

4. 1의 풀이대로 나눈다. $a = 2$, $b = 14$이면 $d = 6$, $c = 8$이므로 $2 + 14i = (1 + i)(8 + 6i)$이다. 다시 $8 + 6i = (1 + i)(7 - i)$이고, $7 - i = (1 + i)(3 - 4i)$이다. $N(3 - 4i) = 9 + 16 = 25$는 홀수이므로 $k = 3$, $\beta = 3 - 4i$로 둘 수 있다. 검산하면 $(1 + i)^2 = 2i$, $(1 + i)^3 = (-2) + 2i$이고 $((-2) + 2i)(3 - 4i) = (-6 + 8) + (8 + 6)i = 2 + 14i$이다.
:::

:::exercise[몫환 ℤ[i]/ι(p)ℤ[i]]
$p$가 [[prime-number|소수]]이고 $I = \iota(p)\mathbb{Z}[i]$라 하자.

1. $I$는 $\mathbb{Z}[i]$의 진아이디얼임을 보여라.
2. 몫환 $\mathbb{Z}[i]/I$가 체인 것은 정확히 $p \equiv 3 \pmod 4$일 때임을 보여라.
3. $p \not\equiv 3 \pmod 4$이면 $\mathbb{Z}[i]/I$는 정역도 아님을 보이고, $p = 2$에서 $(1 + i) + I$가 $0$이 아니지만 제곱하면 $0$이 됨을 확인하라.
4. $p = 3$일 때 $\mathbb{Z}[i]/I$는 원소가 $9$개인 체임을 보이고, $(1 + i) + I$의 역원을 구하라.
:::

:::solution
1. [[ideal|아이디얼]]의 (6)의 (i)에 의해 $I$는 아이디얼이다. [[norm-of-gaussian-integer|가우스 정수의 노름]]의 (2)에 의해 $N(\iota(p)) = p^2 \ne 1$이므로 같은 항목의 (4)에 의해 $\iota(p)$는 가역원이 아니다. $1 \in I$라면 $1 = \iota(p)\gamma$인 $\gamma$가 있어 $\iota(p)$가 가역원이 되므로 $1 \notin I$이고, 아이디얼의 (4)에 의해 $I$는 진아이디얼이다. 또 $\iota(p) \ne 0$이다([[gaussian-integers|가우스 정수]]의 (5)).

2. [[gaussian-integers-are-euclidean|가우스 정수는 유클리드 정역이다]]의 (3)에 의해 $\mathbb{Z}[i]$는 주 아이디얼 정역이다. [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (2)에 의해 $\mathbb{Z}[i]/I$가 체인 것은 정확히 $I$가 극대 아이디얼일 때이고, [[principal-ideal-domain|주 아이디얼 정역]]의 (5)에 의해 그것은 정확히 $\iota(p)$가 기약원일 때이다. [[gaussian-primes|가우스 정수의 기약원]]의 (3)에 의해 $p$는 세 경우 가운데 정확히 하나에 든다.
   - $p \equiv 3 \pmod 4$이면 (3)의 (iii)에 의해 $\iota(p)$는 기약원이다.
   - $p = 2$이면 (3)의 (i)에 의해 $\iota(2) = (-i(1 + i))(1 + i)$이고, 가우스 정수의 노름의 (2), (4), (7)에 의해 두 인수는 노름이 $2$여서 가역원이 아니다. 따라서 $\iota(2)$는 기약원이 아니다.
   - $p \equiv 1 \pmod 4$이면 (3)의 (ii)에 의해 $\iota(p) = \alpha\overline{\alpha}$이고 두 인수는 기약원이어서 가역원이 아니다. 따라서 $\iota(p)$는 기약원이 아니다.

   그러므로 $\mathbb{Z}[i]/I$가 체인 것은 정확히 $p \equiv 3 \pmod 4$일 때이다.

3. $p \not\equiv 3 \pmod 4$이면 2에서 본 대로 $\iota(p)$는 기약원이 아니고, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (6)에 의해 소원도 아니다. $\iota(p) \ne 0$이므로 같은 항목의 (7)에 의해 $I$는 소 아이디얼이 아니고, 극대 아이디얼과 소 아이디얼의 (3)에 의해 $\mathbb{Z}[i]/I$는 정역이 아니다.

   $p = 2$이면 $(1 + i)^2 = 2i = \iota(2)\,i \in I$이므로 [[quotient-ring|몫환]]의 (2), (3)에 의해 $((1 + i) + I)^2 = 2i + I = 0 + I$이다. 한편 가우스 정수의 (6)에 의해 $\iota(2) \mid 1 + i$는 $2 \mid 1$을 뜻하는데 $1$은 홀수여서 짝수가 아니므로([[even-and-odd|짝수와 홀수]]) $1 + i \notin I$이고, 몫환의 (3)에 의해 $(1 + i) + I \ne 0 + I$이다.

4. $p = 3$이면 $3 = 4 \cdot 0 + 3$이고 $3$은 소수이므로 2에 의해 $\mathbb{Z}[i]/I$는 체이다.

   *원소의 개수.* $\alpha = a + bi$이면 [[division-theorem|나눗셈 정리]]에 의해 $a = 3s + a_0$, $b = 3t + b_0$, $0 \le a_0, b_0 \le 2$인 정수가 있고, 가우스 정수의 (1)에 의해 $\alpha - (a_0 + b_0 i) = 3s + 3ti = \iota(3)(s + ti) \in I$이므로 몫환의 (3)에 의해 $\alpha + I = (a_0 + b_0 i) + I$이다. 거꾸로 $0 \le a_0, a_1, b_0, b_1 \le 2$이고 $(a_0 + b_0 i) + I = (a_1 + b_1 i) + I$이면, 몫환의 (3)과 가우스 정수의 (6)에 의해 $3 \mid a_0 - a_1$이고 $3 \mid b_0 - b_1$이다. $-2 \le a_0 - a_1 \le 2$이고 $3k$는 $k \ge 1$이면 $3$ 이상, $k \le -1$이면 $-3$ 이하이므로 $a_0 = a_1$이고, 같은 방법으로 $b_0 = b_1$이다. 따라서 $\mathbb{Z}[i]/I$의 원소는 정확히 $0 \le a_0, b_0 \le 2$인 $(a_0 + b_0 i) + I$이고 서로 다르며, $3 \cdot 3 = 9$개이다.

   *역원.* $(1 + i)(2 + i) = (2 - 1) + (1 + 2)i = 1 + 3i$이고 $(1 + 3i) - 1 = 3i = \iota(3)\,i \in I$이므로 $((1 + i) + I)((2 + i) + I) = 1 + I$이다. 몫환은 가환환이므로 $(2 + i) + I$가 $(1 + i) + I$의 역원이다.
:::

:::exercise[4로 나눈 나머지가 3인 소수의 거듭제곱을 노름으로 갖는 가우스 정수]
$p$가 $p \equiv 3 \pmod 4$인 [[prime-number|소수]]라 하자.

1. $0$ 이상인 정수 $k$와 가우스 정수 $\alpha$에 대하여, $N(\alpha) = p^k$인 것은 정확히 $k = 2j$인 정수 $j$가 있고 $\alpha$가 $\iota(p^j)$의 연관원일 때임을 보여라.
2. 1로부터, $a^2 + b^2 = p^k$인 정수 $a$, $b$가 있는 것은 정확히 $k$가 짝수일 때이고, $k = 2j$이면 그런 쌍 $(a, b)$는 $(p^j, 0)$, $(-p^j, 0)$, $(0, p^j)$, $(0, -p^j)$의 넷뿐임을 보여라.
3. "$p \equiv 3 \pmod 4$"를 빼면 2의 둘째 주장이 성립하지 않음을 $p = 5$, $k = 2$로 보여라.
:::

:::solution
[[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 거듭제곱과 지수법칙 (1)을 쓰고, $p^0 = 1$이다.

1. *($\Leftarrow$)* $\alpha = u\,\iota(p^j)$이고 $u$가 가역원이면 [[norm-of-gaussian-integer|가우스 정수의 노름]]의 (2), (4)에 의해 $N(\alpha) = N(u)N(\iota(p^j)) = (p^j)^2$이고, 지수법칙 (1)의 (iii)에 의해 $(p^j)^2 = p^{2j} = p^k$이다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 연관원의 정의에 의해 연관원은 이 꼴이다.

   *($\Rightarrow$)* $0$ 이상인 정수 $k$에 대한 명제 $S_k$를 "$N(\alpha) = p^k$인 모든 가우스 정수 $\alpha$에 대하여, $k = 2j$인 정수 $j$가 있고 $\alpha$는 $\iota(p^j)$의 연관원이다"로 두고 [[strong-induction|강한 귀납법]]을 $m = 0$, $r = 1$로 쓴다.
   - $S_0$: $N(\alpha) = 1$이면 노름의 (4)에 의해 $\alpha$는 가역원이고, $\alpha = \alpha \cdot 1 = \alpha\,\iota(p^0)$이므로 $j = 0$에서 성립한다.
   - $S_1$: $N(\alpha) = p$인 $\alpha = a + bi$가 있다면 $p = a^2 + b^2$은 두 제곱수의 합이다. [[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]의 (1)에 의해 $p = 2$이거나 $p \equiv 1 \pmod 4$인데, [[gaussian-primes|가우스 정수의 기약원]]의 (3)에 의해 이것은 $p \equiv 3 \pmod 4$와 함께 성립하지 않는다. 따라서 $N(\alpha) = p$인 $\alpha$는 없고 $S_1$은 참이다.
   - 귀납 단계: $k \ge 1$이고 $S_0, \dots, S_k$가 참이라 하자. $N(\alpha) = p^{k+1}$이고 $\alpha = a + bi$라 하자. 소수의 거듭제곱과 그 약수의 (2)에 의해 $p \mid p^{k+1} = a^2 + b^2$이므로 [[sum-of-two-squares-obstruction|두 제곱수의 합과 4k + 3 꼴의 소수]]의 (1)에 의해 $p \mid a$, $p \mid b$이다. $a = pa'$, $b = pb'$으로 두고 $\alpha' = a' + b'i$라 하면 [[gaussian-integers|가우스 정수]]의 (1)에 의해 $\iota(p)\alpha' = (pa' - 0 \cdot b') + (pb' + 0 \cdot a')i = \alpha$이다. 노름의 (2)에 의해 $p^{k+1} = N(\alpha) = p^2 N(\alpha')$이고, 지수법칙 (1)의 (ii)에 의해 $p^{k+1} = p^2 \cdot p^{k-1}$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $N(\alpha') = p^{k-1}$이다. $0 \le k - 1 \le k$이므로 $S_{k-1}$에 의해 $k - 1 = 2j'$이고 $\alpha' = u\,\iota(p^{j'})$인 정수 $j'$과 가역원 $u$가 있다. 그러면 $k + 1 = 2(j' + 1)$이고, 가우스 정수의 (5)와 지수법칙 (1)의 (i)에 의해
     $$
     \begin{aligned}
     \alpha &= \iota(p)\,u\,\iota(p^{j'}) \\
     &= u\,\iota(p^{j'} \cdot p) = u\,\iota(p^{j'+1})
     \end{aligned}
     $$
     이다. 따라서 $S_{k+1}$이 참이다.

2. 노름의 정의와 가우스 정수의 (3)에 의해 $a^2 + b^2 = p^k$인 정수 $a$, $b$가 있는 것은 정확히 $N(\alpha) = p^k$인 가우스 정수 $\alpha$가 있을 때이고, 그런 쌍 $(a, b)$는 그런 $\alpha = a + bi$와 하나씩 대응한다. $k = 2j$이면 1과 노름의 (5)에 의해 그런 $\alpha$는 정확히 $\iota(p^j) = p^j + 0i$의 연관원
   $$
   \begin{gathered}
   p^j + 0i,\ \ (-p^j) + 0i, \\
   0 + p^j i,\ \ 0 + (-p^j)i
   \end{gathered}
   $$
   이다. $p^j \ne 0$이므로 이 넷은 서로 다르고, 쌍은 $(p^j, 0)$, $(-p^j, 0)$, $(0, p^j)$, $(0, -p^j)$이다. $k$가 홀수이면 1에 의해 그런 $\alpha$가 없으므로 그런 쌍도 없다.

3. $p = 5$, $k = 2$이면 $5^2 = 25 = 3^2 + 4^2$이고 쌍 $(3, 4)$는 2의 네 쌍 $(5, 0)$, $(-5, 0)$, $(0, 5)$, $(0, -5)$ 가운데 어느 것도 아니다. $5 = 4 \cdot 1 + 1$이므로 $5 \equiv 1 \pmod 4$이다.
:::

:::exercise[곱이 두 제곱수의 합인 두 자연수]
1. $m$, $n$이 자연수이고 $n$과 $mn$이 두 제곱수의 합이면 $m$도 두 제곱수의 합임을 보여라.
2. 1에서 "$n$이 두 제곱수의 합"을 빼면 성립하지 않음을 $m = 6$, $n = 3$으로 보여라.
3. 1에서 "$n$이 자연수"를 "$n$이 정수"로 바꾸면 성립하지 않음을 $m = 3$, $n = 0$으로 보여라.
:::

:::solution
"$n$에서 $p$의 지수"는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 것이다.

1. $p$가 $p \equiv 3 \pmod 4$인 소수이고, $r$, $s$가 차례로 $m$, $n$에서 $p$의 지수라 하자. 곧 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)에 의해 $m = p^r m'$, $n = p^s n'$이고 $p \nmid m'$, $p \nmid n'$인 자연수 $m'$, $n'$이 있다. 같은 항목의 (1)의 (ii)에 의해
   $$
   mn = p^{r+s}(m'n')
   $$
   이고, $m'n'$은 자연수이며 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \nmid m'n'$이다. (5)의 쌍이 하나뿐이므로 $mn$에서 $p$의 지수는 $r + s$이다. $n$과 $mn$은 두 제곱수의 합인 자연수이므로 두 제곱수의 합 정리의 (2)에 의해 $s = 2v$, $r + s = 2w$인 정수 $v$, $w$가 있고, $r = 2(w - v)$는 짝수이다. 이것이 $p \equiv 3 \pmod 4$인 모든 소수 $p$에서 성립하므로 다시 (2)에 의해 $m$은 두 제곱수의 합이다.

2. $mn = 18 = 3^2 + 3^2$은 두 제곱수의 합이다. $3$은 소수이고 $3 = 4 \cdot 0 + 3$이므로 $3 \equiv 3 \pmod 4$이다. [[product-of-sums-of-two-squares|두 제곱수의 합의 곱]]의 (3)에 의해 $n = 3$은 두 제곱수의 합이 아니다. $m = 6$에서는 $3 \mid 6$이고 $0 < 6 < 9$이므로 $9 \nmid 6$이며, [[sum-of-two-squares-obstruction|두 제곱수의 합과 4k + 3 꼴의 소수]]의 (3)에 의해 $6$도 두 제곱수의 합이 아니다. 두 제곱수의 합이 아닌 두 자연수의 곱이 두 제곱수의 합일 수 있다.

3. $n = 0 = 0^2 + 0^2$과 $mn = 0 = 0^2 + 0^2$은 두 제곱수의 합이지만, $m = 3$은 2에서 본 대로 두 제곱수의 합이 아니다. 1의 풀이에서 $n$이 자연수라는 것은 $n$에서 $p$의 지수를 쓰는 데 필요하다.
:::
