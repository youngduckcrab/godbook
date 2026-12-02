---
written_by: Claude
status: reviewed
sources:
  - ref: stein-elementary-number-theory
    loc: "2.6절, 연습문제 2.28 (p.47) — 문제 '법 p²의 원시근 판정'과 같은 주제(법 p² 의 원시근을 다루고, 출처의 (c)는 법 125 의 원시근을 실제로 찾게 한다. 출처의 힌트는 위수가 서로소인 두 원소의 곱이다)"
  - ref: stein-elementary-number-theory
    loc: "2.6절, 연습문제 2.23 과 2.26 (p.47) — 문제 '제곱이 1과 합동인 다른 수'의 2와 같은 발상(법이 서로소인 두 수의 곱이면 x² ≡ 1 의 해가 ±1 밖에도 있다. 출처 2.23 은 법 35 에서 네 해를 모두 찾게 하고, 2.26 은 해가 b 개 이상인 법이 있음을 보이게 한다)"
added: 2026-12-01
---

:::exercise[2와 11만으로 나누어지는 법의 원시근]
1. $11$이 소수임을 보여라.
2. $a$, $b$가 $0$ 이상인 정수이고 $n = 2^a \cdot 11^b$이라 하자. 법 $n$의 원시근이 있는 것은 정확히 $a \le 1$이거나, $a = 2$이고 $b = 0$일 때임을 보여라.
3. $1$ 이상 $242$ 이하의 정수 가운데 법 $242$의 원시근은 몇 개인가?
:::

:::solution
**1.** *$11$과 $5$는 소수이다.* $d$가 $11$의 양의 약수이고 $2 \le d \le 10$이라 하자. $11 = dc$인 정수 $c$가 있고, [[prime-number|소수]]의 (Z2)에 의해 $c > 0$이며, $c = 1$이면 $d = 11$이므로 $c \ge 2$이다. $d \ge 4$이고 $c \ge 4$이면 (Z3)에 의해 $dc \ge 16 > 11$이므로, $11$의 양의 약수인 $d$, $c$ 가운데 하나는 $2$나 $3$이다. 그런데 $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2 \nmid 11$, $3 \nmid 11$이다. 따라서 그런 $d$는 없고 $11$은 소수이다. 같은 방법으로 $5 = 2 \cdot 2 + 1 = 3 \cdot 1 + 2 = 4 \cdot 1 + 1$이므로 $5$의 양의 약수는 $1$과 $5$뿐이고 $5$는 소수이다. $11 \ne 2$이므로 $11$은 홀수인 소수이고, $2$도 소수이다(양의 약수가 $1$, $2$뿐이다).

**2.** 거듭제곱 $2^a$, $11^b$($2^0 = 11^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고, 분류는 [[moduli-with-primitive-roots|원시근이 있는 법]]의 (2), (3)이다.

*원시근이 있는 경우.* $b = 0$이면 $n = 2^a$이고, $a = 0, 1, 2$에서 $n = 1, 2, 4$이므로 (2)의 (i)이다. $b \ge 1$이면 $a = 0$에서 $n = 11^b$로 (ii)이고, $a = 1$에서 $n = 2 \cdot 11^b$로 (iii)이다. 어느 경우에도 (3)에 의해 법 $n$의 원시근이 있다.

*원시근이 없는 경우.* 남는 경우는 $a \ge 3$이고 $b = 0$이거나, $a \ge 2$이고 $b \ge 1$인 경우이다. 앞의 경우 $n = 2^a$($a \ge 3$)이므로 [[no-primitive-root-modulo-power-of-two|2의 거듭제곱 법의 원시근]]의 (2)에 의해 원시근이 없다. 뒤의 경우 소수의 거듭제곱과 그 약수의 (2)에 의해 $2^a \ge 2^2 = 4 \ge 3$이고 $11^b \ge 11 \ge 3$이다. $2 \mid 11^b$라면 $b \ge 1$이고 $11^b$는 모든 자리가 $11$인 열의 곱이므로 [[euclids-lemma|유클리드 보조정리]]의 2에 의해 $2 \mid 11$이 되어 1과 어긋난다. 그래서 $2 \nmid 11^b$이고, 같은 항목의 (4)에 의해 $\gcd(2^a, 11^b) = 1$이다. 원시근이 있는 법의 (1)을 $2^a$, $11^b$에 쓰면 법 $n$의 원시근은 없다.

두 경우를 합치면, 원시근이 있는 것은 정확히 $a \le 1$이거나 $(a, b) = (2, 0)$일 때이다.

**3.** $242 = 2 \cdot 11^2$이므로 2에 의해 원시근이 있고, [[number-of-primitive-roots|원시근의 개수]]의 (4)에 의해 개수는 $\varphi(\varphi(242))$이다([[euler-phi-function|오일러 피 함수]]).

$121 = 2 \cdot 60 + 1$은 홀수이므로 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (4)와 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해
$$
\begin{aligned}
\varphi(242) &= \varphi(121) \\
&= 11 \cdot (11 - 1) = 110
\end{aligned}
$$
이다. $110 = 2 \cdot 55$이고 $55 = 2 \cdot 27 + 1$은 홀수이므로 곱셈성의 (4)에 의해 $\varphi(110) = \varphi(55)$이다. $55 = 5 \cdot 11$이고, $5$와 $11$의 양의 공약수는 $11 - 2 \cdot 5 = 1$을 나누므로 $1$뿐이어서 $\gcd(5, 11) = 1$이다. 곱셈성의 (3)과 오일러 피 함수의 (4)에 의해
$$\varphi(55) = \varphi(5)\varphi(11) = 4 \cdot 10 = 40$$
이다. 따라서 $1$ 이상 $242$ 이하의 원시근은 $40$개이다.
:::

:::exercise[짝수의 두 배의 오일러 피 함수]
1. $n$이 짝수인 자연수이면 $\varphi(2n) = 2\varphi(n)$임을 보여라.
2. 자연수 $n$에 대하여 $\varphi(2n) = \varphi(n)$인 것은 정확히 $n$이 홀수일 때임을 보여라.
:::

:::solution
**1.** $2$의 양의 약수는 [[prime-number|소수]]의 진술과 (Z1)에 의해 $1$, $2$뿐이므로 $2$는 소수이다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)를 $p = 2$에 쓰면 $n = 2^r \cdot m$이고 $2 \nmid m$인 $0$ 이상의 정수 $r$과 자연수 $m$이 있고, $2^1 \mid n$이므로 같은 (5)에 의해 $r \ge 1$이다. 같은 항목의 (1)의 (i)에 의해 $2n = 2^r \cdot 2 \cdot m = 2^{r+1} \cdot m$이고, (4)에 의해 $\gcd(2^r, m) = 1$, $\gcd(2^{r+1}, m) = 1$이다.

[[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)과 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)을 $p = 2$에 쓰면
$$
\begin{aligned}
\varphi(n) &= \varphi(2^r)\varphi(m) = 2^{r-1}\varphi(m), \\
\varphi(2n) &= \varphi(2^{r+1})\varphi(m) = 2^r \varphi(m)
\end{aligned}
$$
이다($2 - 1 = 1$). $r - 1 \ge 0$이므로 $2^r = 2^{r-1} \cdot 2$이고, $\varphi(2n) = 2 \cdot 2^{r-1}\varphi(m) = 2\varphi(n)$이다.

**2.** $n$이 홀수이면 곱셈성의 (4)에 의해 $\varphi(2n) = \varphi(n)$이다. $n$이 짝수이면 1에 의해 $\varphi(2n) = \varphi(n) + \varphi(n)$이고, [[euler-phi-function|오일러 피 함수]]의 (2)에 의해 $\varphi(n) \ge 1 > 0$이므로 [[well-ordering-principle|정렬 원리]]의 (Z7)에 의해 $\varphi(2n) > \varphi(n)$이어서 $\varphi(2n) \ne \varphi(n)$이다. [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 $n$은 짝수이거나 홀수이고 둘 다는 아니므로, $\varphi(2n) = \varphi(n)$인 것은 정확히 $n$이 홀수일 때이다.
:::

:::exercise[법 p²의 원시근 판정]
$p$가 소수이고 $g$가 법 $p$의 원시근이라 하자.

1. $g$가 법 $p^2$의 원시근인 것은 정확히 $g^{p-1} \not\equiv 1 \pmod{p^2}$일 때임을 보여라.
2. $2$가 법 $11$의 원시근이고 법 $121$의 원시근임을 보이고, 이것으로 법 $242$의 원시근을 하나 구하라.
:::

:::solution
**1.** [[primitive-root-modulo-n|법 n의 원시근]]의 정의에 의해 $\gcd(g, p) = 1$이고 $\operatorname{ord}_p(g) = \varphi(p) = p - 1$이다([[euler-phi-function|오일러 피 함수]]의 (4)). $p \mid g$라면 $p$가 $g$와 $p$의 공약수여서 [[greatest-common-divisor|최대공약수]]의 정의의 조건 2에 의해 $p \le 1$일 텐데 $p \ge 2$이므로, $p \nmid g$이다. [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (1)에 의해 $\gcd(g, p^2) = 1$이고, $e = \operatorname{ord}_{p^2}(g)$가 정해진다([[order-modulo-n|법 n에서의 위수]]).

*$e$는 $p - 1$이거나 $p(p - 1)$이다.* $p \mid p^2$이므로 위수의 (7)에 의해 $p - 1 = \operatorname{ord}_p(g)$는 $e$를 나눈다. 곧 $e = (p - 1)t$인 정수 $t$가 있고, $e > 0$, $p - 1 > 0$이므로 [[prime-number|소수]]의 (Z2)에 의해 $t > 0$이다. 위수의 (4)와 소수의 거듭제곱의 오일러 피 함수의 (3)에 의해 $e \mid \varphi(p^2) = p(p - 1)$이므로 $p(p - 1) = es = (p - 1)ts$인 정수 $s$가 있다. $p - 1 \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $p = ts$이고, $t$는 소수 $p$의 양의 약수이므로 $t = 1$이거나 $t = p$이다.

*판정.* $g^{p-1} \equiv 1 \pmod{p^2}$이면 위수의 (1)에 의해 $e \le p - 1$이다. $p - 1 \ge 1$이므로 $p(p - 1) \ge 2(p - 1) = (p - 1) + (p - 1) > p - 1$이고, $e \ne p(p - 1) = \varphi(p^2)$이어서 $g$는 법 $p^2$의 원시근이 아니다. $g^{p-1} \not\equiv 1 \pmod{p^2}$이면, 위수의 (1)에 의해 $g^e \equiv 1$이므로 $e \ne p - 1$이고 $t \ne 1$이다. 따라서 $t = p$이고 $e = p(p - 1) = \varphi(p^2)$이므로 $g$는 법 $p^2$의 원시근이다.

**2.** 문제 1에서 $11$과 $5$는 소수이다. 오일러 피 함수의 (4)에 의해 $\varphi(11) = 10$이고 $\gcd(2, 11) = 1$이다. 소수 $\ell$이 $10 = 2 \cdot 5$를 나누면 [[euclids-lemma|유클리드 보조정리]]의 1에 의해 $\ell \mid 2$이거나 $\ell \mid 5$이므로 $\ell$은 $2$나 $5$이다. $10 = 2 \cdot 5 = 5 \cdot 2$이다. $2^5 = 32 = 2 \cdot 11 + 10$, $2^2 = 4$이고 $10$, $4$는 $0$ 이상 $10$ 이하이며 $1$이 아니므로 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $2^5 \not\equiv 1$, $2^2 \not\equiv 1 \pmod{11}$이다. [[primitive-root-test|원시근 판정법]]의 (2)에 의해 $2$는 법 $11$의 원시근이다.

$2^{10} = (2^5)^2 = 1024$이고([[laws-of-exponents-for-integers|정수의 지수법칙]]의 (3)) $2^{10} - 1 = 1023 = 121 \cdot 8 + 55$, $0 < 55 < 121$이므로 나눗셈 정리의 유일성에 의해 $121 \nmid 1023$이다. 곧 $2^{11 - 1} \not\equiv 1 \pmod{11^2}$이고, 1에 의해 $2$는 법 $121$의 원시근이다.

$123 - 2 = 121$이므로 $123 \equiv 2 \pmod{121}$이고, 법 n의 원시근의 (4)에 의해 $123$도 법 $121$의 원시근이다. $123 = 2 \cdot 61 + 1$은 홀수이므로 [[primitive-roots-modulo-odd-prime-powers|홀수인 소수의 거듭제곱 법의 원시근]]의 (3)에 의해 $123$은 법 $242$의 원시근이다.
:::

:::exercise[법 2ⁿ에서 3의 위수]
$n \ge 3$인 정수 $n$에 대하여 $\operatorname{ord}_{2^n}(3) = 2^{n-2}$임을 보여라.
:::

:::solution
$2$는 소수이고(양의 약수가 $1$, $2$뿐이다), $3 = 2 \cdot 1 + 1$은 홀수이므로 [[no-primitive-root-modulo-power-of-two|2의 거듭제곱 법의 원시근]]의 (1)에 의해 $\gcd(3, 2^n) = 1$이다. $e = 2^{n-2}$로 둔다. $n - 2 \ge 1$이므로 $e$는 자연수이고, [[binomial-lifting-modulo-prime-powers|법 pⁿ으로 올리는 보조정리]]의 (6)에 의해 $3^e \equiv 1 \pmod{2^n}$이다.

*$e$의 소인수.* 소수 $\ell$이 $e$를 나누면 $\ell$은 $2^{n-2}$의 양의 약수이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $\ell = 2^j$($0 \le j \le n - 2$)이고, 같은 항목의 (6)에 의해 $2^j$가 소수인 것은 $j = 1$일 때뿐이므로 $\ell = 2$이다. 같은 항목의 (1)의 (i)에 의해 $e = 2 \cdot 2^{n-3}$이다. 따라서 [[primitive-root-test|원시근 판정법]]의 (1)에 의해 $3^{2^{n-3}} \not\equiv 1 \pmod{2^n}$임을 보이면 $\operatorname{ord}_{2^n}(3) = e$이다.

*$n = 3$.* $2^{n-3} = 2^0 = 1$이므로 $3^{2^{n-3}} = 3^1 = 3$이다. $3 - 1 = 2 = 8 \cdot 0 + 2$이고 $0 < 2 < 8$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $8 \nmid 2$이고, $3 \not\equiv 1 \pmod 8$이다.

*$n \ge 4$.* $x = 9$, $j = 3$으로 둔다. $9 - 1 = 8 = 2^3$이므로 $9 \equiv 1 \pmod{2^3}$이고, $8 = 16 \cdot 0 + 8$, $0 < 8 < 16$이므로 나눗셈 정리의 유일성에 의해 $16 \nmid 8$, 곧 $9 \not\equiv 1 \pmod{2^4}$이다. $j = 3 \ge 2$이므로 $p = 2$, $x = 9$, $j = 3$은 보조정리의 (가정 A)를 만족한다. 보조정리의 (3)을 $k = n - 4 \ge 0$에 쓰면 $9^{2^{n-4}} \not\equiv 1 \pmod{2^{3 + (n - 4) + 1}}$, 곧 $9^{2^{n-4}} \not\equiv 1 \pmod{2^n}$이다. 소수의 거듭제곱과 그 약수의 (1)의 (i), (iii)에 의해 $3^{2^{n-3}} = 3^{2 \cdot 2^{n-4}} = (3^2)^{2^{n-4}} = 9^{2^{n-4}}$이므로 $3^{2^{n-3}} \not\equiv 1 \pmod{2^n}$이다.

두 경우 모두에서 판정법의 조건이 성립하므로 $\operatorname{ord}_{2^n}(3) = 2^{n-2}$이다.
:::

:::exercise[원시근이 있는 법에서 제곱이 1과 합동인 수]
$n \ge 3$인 정수이고 법 $n$의 원시근 $g$가 있다고 하자. 정수 $x$에 대하여 $x^2 \equiv 1 \pmod n$인 것은 정확히 $x \equiv 1 \pmod n$이거나 $x \equiv -1 \pmod n$일 때임을 보여라.
:::

:::solution
합동은 모두 법 $n$이다.

*거꾸로.* $1^2 = 1$이고 $(-1)^2 = 1$이다. $x \equiv 1$이거나 $x \equiv -1$이면 [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $x^2 \equiv 1$이다.

*지수의 계산.* [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (5)에 의해 $\varphi(n) = 2h$인 자연수 $h$가 있고, [[primitive-root-modulo-n|법 n의 원시근]]의 정의에 의해 $\operatorname{ord}_n(g) = 2h$이다([[order-modulo-n|법 n에서의 위수]]). $0 \le k \le 2h - 1$인 정수 $k$에 대하여 $g^{2k} \equiv 1$인 것이 정확히 $k = 0$이거나 $k = h$일 때임을 보인다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (iii)에 의해 $g^{2k} = (g^k)^2$이고, 위수의 (2)에 의해 $g^{2k} \equiv 1$인 것은 정확히 $2h \mid 2k$일 때이다. $2k = 2h \cdot t$이면 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $k = ht$이고, 거꾸로 $k = ht$이면 $2k = 2h \cdot t$이므로 이것은 $h \mid k$와 같다. $k = ht$이고 $0 \le k \le 2h - 1$이면, $t \le -1$일 때 [[prime-number|소수]]의 (Z3)에 의해 $ht \le -h < 0$이고 $t \ge 2$일 때 (Z3)에 의해 $ht \ge 2h$이므로, $t = 0$이거나 $t = 1$이다. 거꾸로 $k = 0 = h \cdot 0$과 $k = h = h \cdot 1$은 $h \mid k$를 만족하고 $0 \le k \le 2h - 1$이다.

*$g^h \equiv -1$이다.* 곱셈성의 (5)에 의해 $\gcd(-1, n) = 1$이므로, 법 n의 원시근의 (3)의 (ii)에 의해 $-1 \equiv g^j$이고 $0 \le j \le 2h - 1$인 정수 $j$가 있다. $g^{2j} = (g^j)^2 \equiv (-1)^2 = 1$이므로 위에서 $j = 0$이거나 $j = h$이다. $j = 0$이면 $-1 \equiv g^0 = 1$이어서 위수의 (9)에 의해 $\operatorname{ord}_n(-1) = 1$인데, 곱셈성의 (5)에 의해 $\operatorname{ord}_n(-1) = 2$이므로 그럴 수 없다. 따라서 $j = h$이고 $g^h \equiv -1$이다.

*앞 방향.* $x^2 \equiv 1$이라 하자. $x^2 - 1 = nq$이면 $1 = x \cdot x - nq$이므로 $x$와 $n$의 양의 공약수는 $1$을 나누어 $1$ 이하이고, $\gcd(x, n) = 1$이다. 법 n의 원시근의 (3)의 (ii)에 의해 $x \equiv g^k$이고 $0 \le k \le 2h - 1$인 정수 $k$가 있다. 합동의 계산의 (5)에 의해 $g^{2k} = (g^k)^2 \equiv x^2 \equiv 1$이므로 위에서 $k = 0$이거나 $k = h$이다. $k = 0$이면 $x \equiv g^0 = 1$이고, $k = h$이면 $x \equiv g^h \equiv -1$이다.
:::

:::exercise[제곱이 1과 합동인 다른 수]
1. $r \ge 3$인 정수 $r$과 $x = 2^{r-1} + 1$에 대하여 $x^2 \equiv 1 \pmod{2^r}$이지만 $x \not\equiv 1$이고 $x \not\equiv -1 \pmod{2^r}$임을 보여라.
2. $a$, $b$가 $a \ge 3$, $b \ge 3$, $\gcd(a, b) = 1$인 자연수이고 $n = ab$이면, $x^2 \equiv 1 \pmod n$이지만 $x \not\equiv 1$이고 $x \not\equiv -1 \pmod n$인 정수 $x$가 있음을 보여라.
3. 1, 2와 문제 5로, $n \ge 3$인 정수 $n$에 대하여 "$x^2 \equiv 1 \pmod n$인 정수 $x$는 $1$이나 $-1$과 법 $n$으로 합동인 것뿐이다"가 성립하는 것은 정확히 법 $n$의 원시근이 있을 때임을 보여라.
:::

:::solution
**1.** $2$는 소수이다(양의 약수가 $1$, $2$뿐이다). [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (i), (ii)에 의해 $2 \cdot 2^{r-1} = 2^r$이고 $2^{r-1} \cdot 2^{r-1} = 2^{2r-2}$이므로
$$x^2 - 1 = 2^{2r-2} + 2^r$$
이다. $r \ge 2$이므로 $2r - 2 \ge r$이고, 같은 항목의 (2)에 의해 $2^r \mid 2^{2r-2}$이다. 그래서 $2^r \mid x^2 - 1$, 곧 $x^2 \equiv 1 \pmod{2^r}$이다.

$x - 1 = 2^{r-1}$이고 $r - 1 < r$이므로 같은 항목의 (2)에 의해 $2^r \nmid 2^{r-1}$, 곧 $x \not\equiv 1$이다. $x + 1 = 2^{r-1} + 2 = 2(2^{r-2} + 1)$이다. $2^r \mid x + 1$이라면 $2 \cdot 2^{r-1} c = 2(2^{r-2} + 1)$인 정수 $c$가 있어 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $2^{r-1}c = 2^{r-2} + 1$이다. $r - 2 \ge 1$이므로 왼쪽은 $2 \cdot 2^{r-2}c$로 짝수이고, 오른쪽은 $2 \cdot 2^{r-3} + 1$로 홀수여서 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실과 어긋난다. 따라서 $x \not\equiv -1 \pmod{2^r}$이다.

**2.** [[chinese-remainder-theorem|중국인의 나머지 정리]]의 (1)에 의해 $x \equiv 1 \pmod a$이고 $x \equiv -1 \pmod b$인 정수 $x$가 있다. [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $x^2 \equiv 1 \pmod a$이고 $x^2 \equiv (-1)^2 = 1 \pmod b$이므로 $a \mid x^2 - 1$, $b \mid x^2 - 1$이고, [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $n = ab \mid x^2 - 1$이다.

$x \equiv 1 \pmod n$이라면 $b \mid n$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $x \equiv 1 \pmod b$이고, [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 2, 3에 의해 $1 \equiv -1 \pmod b$, 곧 $b \mid 2$이다. [[prime-number|소수]]의 진술에 의해 $b \le 2$이어서 $b \ge 3$과 어긋난다. 같은 방법으로 $x \equiv -1 \pmod n$이라면 $x \equiv -1 \pmod a$이어서 $a \mid 2$가 되어 $a \ge 3$과 어긋난다.

**3.** 법 $n$의 원시근이 있으면 문제 5에 의해 그 문장이 성립한다. 원시근이 없다고 하자. [[moduli-with-primitive-roots|원시근이 있는 법]]의 (3)에 의해 $n$은 그 (2)의 (i), (ii), (iii)을 만족하지 않고, (2)에 의해 $n$은 (iv)나 (v)를 만족한다. (iv)이면 $n = 2^r$($r \ge 3$)이므로 1의 $x$가, (v)이면 2의 $x$가 $x^2 \equiv 1$이지만 $\pm 1$과 합동이 아닌 정수이다. 따라서 그 문장은 성립하지 않는다.
:::
