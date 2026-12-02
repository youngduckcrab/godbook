---
written_by: Claude
status: reviewed
sources:
  - ref: stein-elementary-number-theory
    loc: "2.5.2절 Existence of Primitive Roots, Example 2.5.9 (p.43) — 문제 '법 19에서 2의 거듭제곱'과 같은 종류의 계산(2 의 거듭제곱을 차례로 법으로 줄여 원시근임을 확인하고, 정해진 위수를 갖는 원소를 찾는다. 출처는 법 13), 문제 '법 19에서 곱의 위수'의 3과 같은 발상(위수가 서로소인 두 원소의 곱의 위수가 두 위수의 곱이다. 출처는 위수 4 인 5 와 위수 3 인 3 을 곱해 원시근 2 를 얻는다)"
added: 2026-12-01
---

:::exercise[법 19에서 2의 거듭제곱]
1. $19$가 소수임을 보이고, $k = 1, 2, \dots, 18$에 대하여 $2^k$를 $19$로 나눈 나머지를 구하여 $\operatorname{ord}_{19}(2) = 18$임을 보여라.
2. $1$ 이상 $18$ 이하의 정수 $x$ 가운데 $\operatorname{ord}_{19}(x) = 9$인 것과 $\operatorname{ord}_{19}(x) = 6$인 것을 모두 구하라.
:::

:::solution
**1.** *$19$는 소수이다.* $d$가 $19$의 양의 약수이고 $2 \le d \le 18$이라 하자. $19 = dc$인 정수 $c$가 있고, $d > 0$, $19 > 0$이므로 [[prime-number|소수]]의 (Z2)에 의해 $c > 0$이다. $c = 1$이면 $d = 19$이므로 $c \ge 2$이고, $c$도 $19 = cd$의 양의 약수이다. $d \ge 5$이고 $c \ge 5$이면 (Z3)에 의해 $dc \ge 25 > 19$이므로, $d$와 $c$ 가운데 적어도 하나는 $2$, $3$, $4$ 가운데 하나이다. 그런데
$$19 = 2 \cdot 9 + 1 = 3 \cdot 6 + 1 = 4 \cdot 4 + 3$$
이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2$, $3$, $4$는 $19$를 나누지 않는다($e \mid 19$이면 $19 = e f + 0$인 정수 $f$가 있어 나머지가 $0$이어야 한다). 따라서 그런 $d$는 없고, $19$의 양의 약수는 소수의 진술($1 \le d \le 19$)에 의해 $1$과 $19$뿐이어서 $19$는 소수이다. [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(19) = 18$이고 $1$ 이상 $18$ 이하의 모든 정수는 $19$와 서로소이다.

*나머지의 표.* [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (1)에 의해 $2^1 = 2$이고 $2^{k+1} = 2^k \cdot 2$이다. $2^k \equiv r \pmod{19}$이면 [[congruence-arithmetic|합동의 계산]]의 (2)에 의해 $2^{k+1} \equiv 2r \pmod{19}$이므로, 앞의 나머지에 $2$를 곱해 $19$로 다시 나누면 된다. $32 = 19 + 13$, $26 = 19 + 7$, $28 = 19 + 9$, $36 = 19 + 17$, $34 = 19 + 15$, $30 = 19 + 11$, $22 = 19 + 3$, $24 = 19 + 5$, $20 = 19 + 1$로 계산하면 $k = 1, \dots, 18$에서 $2^k$를 $19$로 나눈 나머지 $r_k$는 차례로
$$
\begin{aligned}
&2,\ 4,\ 8,\ 16,\ 13,\ 7, \\
&14,\ 9,\ 18,\ 17,\ 15,\ 11, \\
&3,\ 6,\ 12,\ 5,\ 10,\ 1
\end{aligned}
$$
이다. 각 수가 $0$ 이상 $18$ 이하이므로 [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 이것이 나머지이다.

*위수.* $2^{18} \equiv 1 \pmod{19}$이다. $1 \le k \le 17$이면 $r_k \ne 1$이므로, [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $r_k \not\equiv 1$이고 $2^k \not\equiv 1 \pmod{19}$이다. 그래서 $2^{m'} \equiv 1 \pmod{19}$인 자연수 $m'$은 [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 $m' \ge 18$을 만족한다. $\gcd(2, 19) = 1$이므로 [[order-modulo-n|법 n에서의 위수]]의 (1)의 거꾸로 문장에 의해 $\operatorname{ord}_{19}(2) = 18$이다. 이것은 $\varphi(19)$와 같으므로 $2$는 법 $19$의 원시근이다.

**2.** $r_0 = 1$로 두면 $2^0 = 1$이다. $1 \le x \le 18$이면 $\gcd(x, 19) = 1$이므로 [[primitive-root-modulo-n|법 n의 원시근]]의 (3)의 (ii)에 의해 $x \equiv 2^k \pmod{19}$이고 $0 \le k \le 17$인 $k$가 정확히 하나 있고, $x$와 $r_k$가 둘 다 $0$ 이상 $18$ 이하이므로 법과 서로소인 수의 성질의 (5)에 의해 $x = r_k$이다.

이 $k$로 거듭제곱을 바꾼다. 자연수 $j$에 대하여 합동의 계산의 (5)와 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (iii)에 의해 $x^j \equiv (2^k)^j = 2^{kj} \pmod{19}$이고, 위수의 (2)를 $\operatorname{ord}_{19}(2) = 18$에 쓰면 $x^j \equiv 1$인 것은 정확히 $18 \mid kj$일 때이다. $j = 9$이면 $9k = 18c$인 것은 [[integer-cancellation|소거 법칙]]의 (2)에 의해 $k = 2c$인 것과 같으므로 $18 \mid 9k$인 것은 정확히 $2 \mid k$일 때이다. 같은 방법으로 $18 \mid 6k$는 $3 \mid k$와, $18 \mid 3k$는 $6 \mid k$와, $18 \mid 2k$는 $9 \mid k$와 같다.

*위수 $9$.* $3$의 양의 약수는 $1 \le d \le 3$이고 $3 = 2 \cdot 1 + 1$이므로 $2 \nmid 3$이어서 $3$은 소수이다. 소수 $\ell$이 $9 = 3 \cdot 3$을 나누면 [[euclids-lemma|유클리드 보조정리]]의 1에 의해 $\ell \mid 3$이고, $\ell \ne 1$이므로 $\ell = 3$이다. $9 = 3 \cdot 3$이므로 [[primitive-root-test|원시근 판정법]]의 (1)에 의해 $\operatorname{ord}_{19}(x) = 9$인 것은 정확히 $x^9 \equiv 1$이고 $x^3 \not\equiv 1$일 때, 곧 $2 \mid k$이고 $6 \nmid k$일 때이다. $0 \le k \le 17$인 짝수는 $0, 2, 4, \dots, 16$이고, 그 가운데 $6$의 배수는 $k = 6c$($0 \le 6c \le 17$이므로 $c = 0, 1, 2$)인 $0, 6, 12$이다. 남는 $k = 2, 4, 8, 10, 14, 16$에서 $r_k$는 $4, 16, 9, 17, 6, 5$이다. 따라서 $\operatorname{ord}_{19}(x) = 9$인 $x$는 정확히 $4, 5, 6, 9, 16, 17$이다.

*위수 $6$.* 소수 $\ell$이 $6 = 2 \cdot 3$을 나누면 유클리드 보조정리의 1에 의해 $\ell \mid 2$이거나 $\ell \mid 3$이므로 $\ell = 2$이거나 $\ell = 3$이고, 둘 다 $6$을 나눈다. $6 = 2 \cdot 3 = 3 \cdot 2$이므로 원시근 판정법의 (1)에 의해 $\operatorname{ord}_{19}(x) = 6$인 것은 정확히 $x^6 \equiv 1$, $x^3 \not\equiv 1$, $x^2 \not\equiv 1$일 때, 곧 $3 \mid k$, $6 \nmid k$, $9 \nmid k$일 때이다. $0 \le k \le 17$에서 $3$의 배수는 $0, 3, 6, 9, 12, 15$이고, 여기서 $6$의 배수 $0, 6, 12$와 $9$의 배수 $0, 9$를 빼면 $k = 3, 15$가 남는다. $r_3 = 8$, $r_{15} = 12$이므로 $\operatorname{ord}_{19}(x) = 6$인 $x$는 정확히 $8$과 $12$이다.
:::

:::exercise[곱이 1과 합동인 두 수의 위수]
$n$이 자연수이고 $x$, $y$가 $xy \equiv 1 \pmod n$인 정수라 하자.

1. $\gcd(x, n) = 1$이고 $\gcd(y, n) = 1$임을 보여라.
2. $\operatorname{ord}_n(x) = \operatorname{ord}_n(y)$임을 보여라.
3. $x$가 법 $n$의 원시근이면 $y$도 법 $n$의 원시근임을 보여라.
:::

:::solution
**1.** [[congruence-modulo-n|합동]]의 정의에 의해 $xy - 1 = nq$인 정수 $q$가 있고, $1 = xy - nq$이다. $c$가 $x$와 $n$의 양의 공약수이면 $x = cx'$, $n = cn'$인 정수 $x'$, $n'$이 있어 $1 = c(x'y - n'q)$이므로 $c \mid 1$이고, [[prime-number|소수]]의 진술(양의 약수는 그 수 이하)에 의해 $c \le 1$이다. [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $\gcd(x, n)$은 양의 공약수이므로 $1 \le \gcd(x, n) \le 1$이고, [[well-ordering-principle|정렬 원리]]의 (L2)에 의해 $\gcd(x, n) = 1$이다. $yx = xy$이므로 같은 방법으로 $\gcd(y, n) = 1$이다. 따라서 $\operatorname{ord}_n(x)$와 $\operatorname{ord}_n(y)$가 정해진다([[order-modulo-n|법 n에서의 위수]]).

**2.** 먼저 $0$ 이상인 모든 정수 $k$에 대하여 $x^k \equiv 1$인 것이 정확히 $y^k \equiv 1$일 때임을 보인다(합동은 모두 법 $n$이다). $k = 0$이면 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 $0$제곱의 정의에 의해 $x^0 = y^0 = 1$이므로 두 조건이 모두 성립한다. $k \ge 1$이면 [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (4)에 의해 $x^k y^k = (xy)^k$이고, [[congruence-arithmetic|합동의 계산]]의 (5)와 지수법칙의 (5)에 의해 $(xy)^k \equiv 1^k = 1$이다. $x^k \equiv 1$이면 합동의 계산의 (2)에 의해 $y^k = 1 \cdot y^k \equiv x^k y^k \equiv 1$이다. $x$와 $y$의 자리를 바꾸어도 가정이 같으므로 거꾸로도 성립한다.

위수의 (1)에 의해 $x^{\operatorname{ord}_n(x)} \equiv 1$이므로 방금 보인 것에 의해 $y^{\operatorname{ord}_n(x)} \equiv 1$이고, 위수의 (2)에 의해 $\operatorname{ord}_n(y) \mid \operatorname{ord}_n(x)$이다. 같은 방법으로 $\operatorname{ord}_n(x) \mid \operatorname{ord}_n(y)$이다. 두 위수는 자연수이므로 소수의 진술에 의해 서로 상대의 이하이고, 정렬 원리의 (L2)에 의해 $\operatorname{ord}_n(x) = \operatorname{ord}_n(y)$이다.

**3.** [[primitive-root-modulo-n|법 n의 원시근]]의 정의에 의해 $\operatorname{ord}_n(x) = \varphi(n)$이다. 1에 의해 $\gcd(y, n) = 1$이고 2에 의해 $\operatorname{ord}_n(y) = \operatorname{ord}_n(x) = \varphi(n)$이므로 $y$는 법 $n$의 원시근이다.
:::

:::exercise[법 aⁿ − 1에서 a의 위수]
$a$가 $a \ge 2$인 정수이고 $n$이 자연수이며 $N = a^n - 1$이라 하자.

1. $N$은 자연수이고 $\gcd(a, N) = 1$임을 보여라.
2. $\operatorname{ord}_N(a) = n$임을 보여라.
3. $n \mid \varphi(N)$임을 보여라.
:::

:::solution
**1.** *거듭제곱의 크기.* $a$는 자연수이므로 [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (5)에 의해 모든 자연수 $j$에서 $a^j$는 자연수이고, [[prime-number|소수]]의 (Z1)에 의해 $a^j \ge 1$이다. 지수법칙의 (1)에 의해 $a^{j+1} = a^j \cdot a$이고, $a \ge 2$와 $a^j > 0$에서 (Z3)에 의해 $a^j \cdot a \ge a^j \cdot 2 = a^j + a^j \ge a^j + 1$이므로 $a^j < a^{j+1}$이다. 따라서 $1 \le k < l$인 정수 $k$, $l$에 대하여 $a^k < a^{k+1} < \cdots < a^l$이고, [[well-ordering-principle|정렬 원리]]의 (Z6)에 의해 $a^k < a^l$이다. 특히 $a^1 = a \ge 2$이므로 모든 자연수 $j$에서 $a^j \ge 2$이다.

그래서 $N = a^n - 1 \ge 1$이고 $N$은 자연수이다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (i)에 의해 $a^n = a^{n-1} \cdot a$이므로($n - 1 \ge 0$이고 $a^0 = 1$) $1 = a \cdot a^{n-1} - N$이다. $c$가 $a$와 $N$의 양의 공약수이면 $c$는 $a \cdot a^{n-1} - N = 1$을 나누므로 소수의 진술에 의해 $c \le 1$이다. [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $\gcd(a, N) \ge 1$이므로 정렬 원리의 (L2)에 의해 $\gcd(a, N) = 1$이다.

**2.** $a^n - 1 = N \cdot 1$이므로 $a^n \equiv 1 \pmod N$이다. $1 \le k < n$인 정수 $k$에 대하여 $a^k \equiv 1 \pmod N$이라 하자. 1에 의해 $a^k \ge 2$이므로 $a^k - 1$은 자연수이고, $N \mid (a^k - 1)$이므로 $N$은 $a^k - 1$의 양의 약수이다. 소수의 진술에 의해 $N \le a^k - 1$인데, 1에서 $a^k < a^n$이므로 $a^k - 1 < a^n - 1 = N$이어서 정렬 원리의 (L1)과 어긋난다. 따라서 $1 \le k < n$이면 $a^k \not\equiv 1 \pmod N$이다. 그러면 $a^m \equiv 1 \pmod N$인 자연수 $m$은 (Z5)에 의해 $m \ge n$을 만족하므로, [[order-modulo-n|법 n에서의 위수]]의 (1)의 거꾸로 문장에 의해 $\operatorname{ord}_N(a) = n$이다.

**3.** 위수의 (4)에 의해 $\operatorname{ord}_N(a) \mid \varphi(N)$이고, 2에 의해 이것은 $n \mid \varphi(N)$이다.
:::

:::exercise[원시근의 m제곱]
$p$가 소수이고 $p = 2m + 1$인 자연수 $m$이 있다고 하자. $g$가 법 $p$의 원시근이면 $g^m \equiv -1 \pmod p$임을 보여라.
:::

:::solution
[[primitive-root-modulo-n|법 n의 원시근]]의 정의에 의해 $\gcd(g, p) = 1$이고 $\operatorname{ord}_p(g) = \varphi(p)$이며, [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(p) = p - 1 = 2m$이다.

[[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (iii)에 의해 $(g^m)^2 = g^{2m}$이고, [[order-modulo-n|법 n에서의 위수]]의 (1)에 의해 $g^{2m} \equiv 1 \pmod p$이다. 그래서 $p \mid g^{2m} - 1 = (g^m - 1)(g^m + 1)$이고, [[euclids-lemma|유클리드 보조정리]]의 1에 의해 $p \mid g^m - 1$이거나 $p \mid g^m + 1$이다.

$p \mid g^m - 1$이면 $g^m \equiv 1 \pmod p$이고 $m$은 자연수이므로 위수의 (1)에 의해 $2m = \operatorname{ord}_p(g) \le m$이다. 그런데 $m \ge 1$이므로 $m < m + m = 2m$이어서 [[well-ordering-principle|정렬 원리]]의 (L1)과 어긋난다. 따라서 $p \mid g^m + 1 = g^m - (-1)$이고, [[congruence-modulo-n|합동]]의 정의에 의해 $g^m \equiv -1 \pmod p$이다.
:::

:::exercise[원시근 g와 −g]
$p$가 소수이고 $p = 2m + 1$인 자연수 $m$이 있으며, $g$가 법 $p$의 원시근이라 하자.

1. $m$이 짝수이면 $-g$도 법 $p$의 원시근임을 보여라.
2. $m$이 홀수이면 $-g$는 법 $p$의 원시근이 아님을 보여라.
3. $p = 19$, $g = 2$에서 2의 결론을 문제 1의 결과와 맞춰 보라.
:::

:::solution
먼저 $-g$가 법 $p$의 원시근인 것이 정확히 $\gcd(m + 1, 2m) = 1$일 때임을 보인다. 문제 4에 의해 $g^m \equiv -1 \pmod p$이다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (i)에 의해 $g^{m+1} = g^m \cdot g$이고, [[congruence-arithmetic|합동의 계산]]의 (2)에 의해 $g^{m+1} \equiv (-1) \cdot g = -g \pmod p$이다. [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(p) = 2m$이므로, [[number-of-primitive-roots|원시근의 개수]]의 (2)에 의해 $g^{m+1}$이 원시근인 것은 정확히 $\gcd(m + 1, 2m) = 1$일 때이다. $g^{m+1} \equiv -g$이므로 [[primitive-root-modulo-n|법 n의 원시근]]의 (4)를 양쪽 방향으로 쓰면($-g \equiv g^{m+1}$도 성립한다) $-g$가 원시근인 것은 정확히 $g^{m+1}$이 원시근일 때이다.

**1.** $m = 2j$인 정수 $j$가 있다. 그러면 $m + 1 = 2j + 1$이고 $2m = 4j$이다. $c$가 두 수의 양의 공약수이면 $c$는 $2(2j + 1) - 4j = 2$를 나누므로 [[prime-number|소수]]의 진술에 의해 $1 \le c \le 2$이다. $c = 2$이면 $2 \mid 2j + 1$이어서 $2j + 1$이 짝수이면서 홀수가 되므로 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실과 어긋난다. 따라서 $c = 1$이고, [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $\gcd(m + 1, 2m)$은 양의 공약수이므로 $\gcd(m + 1, 2m) = 1$이다. 위에서 보인 것에 의해 $-g$는 법 $p$의 원시근이다.

**2.** $m = 2j + 1$인 정수 $j$가 있다. 그러면 $m + 1 = 2(j + 1)$이고 $2m = 2 \cdot m$이므로 $2$는 두 수의 공약수이고, 최대공약수의 정의의 조건 2에 의해 $\gcd(m + 1, 2m) \ge 2$이다. 따라서 $\gcd(m + 1, 2m) \ne 1$이고, 위에서 보인 것에 의해 $-g$는 법 $p$의 원시근이 아니다.

**3.** 문제 1의 1에서 $19$는 소수이고 $2$는 법 $19$의 원시근이다. $19 = 2 \cdot 9 + 1$이고 $9 = 2 \cdot 4 + 1$은 홀수이므로 2에 의해 $-2$는 법 $19$의 원시근이 아니다. $-2 - 17 = -19$이므로 $-2 \equiv 17 \pmod{19}$이고, 법 n의 원시근의 (4)에 의해 $17$도 원시근이 아니다. 실제로 문제 1의 2에서 $\operatorname{ord}_{19}(17) = 9 \ne 18$이었다.
:::

:::exercise[법 19에서 곱의 위수]
문제 1의 결과를 써서 다음을 보여라.

1. $\operatorname{ord}_{19}(2) = \operatorname{ord}_{19}(10) = 18$이지만 $\operatorname{ord}_{19}(2 \cdot 10) = 1$이다.
2. $\operatorname{ord}_{19}(8) = 6$, $\operatorname{ord}_{19}(4) = 9$이고 $\operatorname{ord}_{19}(8 \cdot 4) = 18$이다.
3. $\operatorname{ord}_{19}(18) = 2$이고 $\operatorname{ord}_{19}(18 \cdot 4) = 18$이다. 1, 2와 달리 여기서 곱의 위수가 두 위수의 곱이 되는 까닭을 설명하라.
:::

:::solution
문제 1에서 $19$는 소수이고, $1 \le k \le 18$에서 $2^k$를 $19$로 나눈 나머지 $r_k$의 표를 얻었으며 $\operatorname{ord}_{19}(2) = 18$이다. $1$ 이상 $18$ 이하의 수는 $19$와 서로소이다([[euler-phi-function|오일러 피 함수]]의 (4)).

**1.** $2 \cdot 10 = 20 = 19 + 1$이므로 $2 \cdot 10 \equiv 1 \pmod{19}$이다. 문제 2의 2에 의해 $\operatorname{ord}_{19}(10) = \operatorname{ord}_{19}(2) = 18$이다. 또 [[order-modulo-n|법 n에서의 위수]]의 (9)에 의해 $\operatorname{ord}_{19}(20) = 1$이다. $1 \ne 18 \cdot 18$이다.

**2.** 문제 1의 2에서 $\operatorname{ord}_{19}(8) = 6$, $\operatorname{ord}_{19}(4) = 9$이다. $8 \cdot 4 = 32 = 19 + 13$이고 문제 1의 표에서 $r_5 = 13$이므로 $8 \cdot 4 \equiv 2^5 \pmod{19}$이다. $5$와 $18$의 양의 공약수 $c$는 $18 - 3 \cdot 5 = 3$을 나누어 $1 \le c \le 3$이고, $5 = 2 \cdot 2 + 1 = 3 \cdot 1 + 2$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2 \nmid 5$, $3 \nmid 5$이어서 $c = 1$이다. 그래서 $\gcd(5, 18) = 1$이고, 위수의 (6)에 의해 $\operatorname{ord}_{19}(2^5) = 18$이며, 위수의 (5)에 의해 $\operatorname{ord}_{19}(8 \cdot 4) = 18$이다. $18$은 $6 \cdot 9 = 54$와 같지 않다.

**3.** 문제 1의 표에서 $r_9 = 18$이므로 $18 \equiv 2^9$이다. $\gcd(9, 18) = 9$이고($9 \mid 18$이므로 [[order-of-a-power|거듭제곱의 위수]]의 (1)) $18 = 9 \cdot 2$이므로 위수의 (6)과 (5)에 의해 $\operatorname{ord}_{19}(18) = 2$이다. $18 \cdot 4 = 72 = 3 \cdot 19 + 15$이고 표에서 $r_{11} = 15$이므로 $18 \cdot 4 \equiv 2^{11}$이다. $11$과 $18$의 양의 공약수 $c$는 $2 \cdot 11 - 18 = 4$를 나누므로 $1 \le c \le 4$이다. $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$이므로 나눗셈 정리의 유일성에 의해 $2 \nmid 11$, $3 \nmid 11$이고, $4 \mid 11$이면 $2 \mid 4$와 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $2 \mid 11$이 되므로 $4 \nmid 11$이다. 따라서 $c = 1$이다. 그래서 $\gcd(11, 18) = 1$이고 위수의 (6), (5)에 의해 $\operatorname{ord}_{19}(18 \cdot 4) = 18 = 2 \cdot 9$이다.

까닭은 두 위수 $2$와 $9$가 서로소라는 데 있다. $2$의 양의 약수는 $1$, $2$이고 $9 = 2 \cdot 4 + 1$이므로 $2 \nmid 9$이어서 $\gcd(2, 9) = 1$이다. [[group-of-units-modulo-n|법 n의 단원군]]의 (2)에 의해 $U(19)$는 아벨군이므로 $[18][4] = [4][18]$이고, 위수의 정의에 의해 $\operatorname{ord}([18]) = 2$, $\operatorname{ord}([4]) = 9$이다. [[commuting-elements-of-coprime-order|서로소인 위수와 교환되는 원소]]의 (3)에 의해 $\operatorname{ord}([18][4]) = 18$이고, [[integers-modulo-n|법 n의 정수]]의 (2)에 의해 $[18][4] = [72]$이므로 $\operatorname{ord}_{19}(72) = 18$이다. 1의 $18$과 $18$, 2의 $6$과 $9$는 서로소가 아니어서 이 정리를 쓸 수 없고, 곱의 위수가 두 위수의 곱보다 작다.
:::
