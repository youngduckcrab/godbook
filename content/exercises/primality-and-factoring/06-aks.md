---
written_by: Claude
status: reviewed
added: 2026-12-24
---

:::exercise[법 10의 다항식의 등식과 그 몫환의 등식]
1. $\mathbb{Z}_{10}[X]$에서 $(X + 1)^{10}$과 $(X + 5)^{10}$을 전개하라.
2. $\mathbb{Z}_{10}[X]$에서 $(X + a)^{10} = X^{10} + a$인 $0 \le a \le 9$를 모두 구하라.
3. 환 $A_{10,3}$에서는 $(\zeta + 5)^{10} = \zeta^{10} + 5$이지만 $(\zeta + 1)^{10} \ne \zeta^{10} + 1$임을 보여라.
:::

:::solution
**(1)** $C(10, k)$를 $k = 0, \dots, 10$에서 차례로 적으면 $1$, $10$, $45$, $120$, $210$, $252$, $210$, $120$, $45$, $10$, $1$이다. 법 $10$에서 $0$이 아닌 것은 $k = 0, 2, 5, 8, 10$에서 $1, 5, 2, 5, 1$이다. 따라서
$$
\begin{aligned}
&(X + 1)^{10} \\
&\quad = X^{10} + 5X^8 + 2X^5 + 5X^2 + 1
\end{aligned}
$$
이다. $k \ge 1$이면 $5^k \equiv 5 \pmod{10}$이므로 $k = 2, 5, 8, 10$에서 $C(10, k)\,5^k$은 법 $10$으로 $5$, $0$, $5$, $5$이고
$$
\begin{aligned}
&(X + 5)^{10} \\
&\quad = X^{10} + 5X^8 + 5X^2 + 5
\end{aligned}
$$
이다.

**(2)** $10$은 소수가 아니므로 [[binomial-congruence-primality|일차식의 n제곱으로 소수 판정하기]]의 (2)에 의해 등식은 정확히 $10 \mid a$일 때 성립한다. 따라서 $a = 0$뿐이다.

**(3)** [[aks-cyclotomic-quotient-ring|법 n의 정수에 1의 r제곱근을 붙인 환]]의 (2)에 의해 $\zeta^3 = 1$이므로 $\zeta^{10} = \zeta$, $\zeta^8 = \zeta^5 = \zeta^2$이다. (1)에 $\zeta$를 넣으면
$$
\begin{aligned}
(\zeta + 5)^{10} &= \zeta + 5\zeta^2 + 5\zeta^2 + 5 \\
&= \zeta + 5 = \zeta^{10} + 5, \\
(\zeta + 1)^{10} &= \zeta + 5\zeta^2 + 2\zeta^2 + 5\zeta^2 + 1 \\
&= \zeta + 1 + 2\zeta^2
\end{aligned}
$$
이다. $\zeta^2 = -1 - \zeta$이므로 $2\zeta^2 = -2 - 2\zeta$이고, 같은 항목의 (1)에 의해 이것은 $0$이 아니다. 그러므로 둘째 등식은 성립하지 않는다.
:::

:::exercise[합성수도 통과하는 r = 3, j = 1]
$n \ge 2$가 $3 \nmid n$인 정수라 하자. 환 $A_{n,3}$에서 $(\zeta + 1)^n = \zeta^n + 1$인 것은 정확히 $n$이 홀수이거나 $n = 2$일 때임을 보여라. 이 등식 하나로 소수를 가려낼 수 있는가?
:::

:::solution
[[aks-cyclotomic-quotient-ring|법 n의 정수에 1의 r제곱근을 붙인 환]]의 (2)에 의해 $1 + \zeta + \zeta^2 = 0$이고 $\zeta^3 = 1$이다. 따라서 $\zeta + 1 = -\zeta^2$이고
$$
(\zeta + 1)^n = (-1)^n \zeta^{2n}
$$
이다. $3 \nmid n$이므로 $n \equiv 1$이거나 $n \equiv 2 \pmod 3$이다. 첫째 경우 $\zeta^n = \zeta$, $\zeta^{2n} = \zeta^2$이고, 둘째 경우 $\zeta^n = \zeta^2$, $\zeta^{2n} = \zeta^4 = \zeta$이다. 어느 경우에나 $1 + \zeta^n + \zeta^{2n} = 0$이므로
$$
\zeta^n + 1 = -\zeta^{2n}
$$
이다.

$n$이 홀수이면 두 식의 오른쪽이 같다. $n$이 짝수이면 등식은 $\zeta^{2n} = -\zeta^{2n}$, 곧 $2\zeta^{2n} = 0$과 같은 말이다. $\zeta$가 가역원이므로 이것은 $A_{n,3}$에서 $2 = 0$이라는 뜻이고, 같은 항목의 (1)에 의해 $n \mid 2$, 곧 $n = 2$일 때만 성립한다.

가려낼 수 없다. $25$나 $35$처럼 $3$의 배수가 아닌 홀수인 합성수도 모두 이 등식을 만족한다. [[aks-theorem|AKS 정리]]는 $r$의 크기 조건과 여러 $j$의 등식을 함께 가정한다.
:::

:::exercise[법 r에서 100의 위수가 3보다 큰 소수]
$r \nmid 100$이고 $\operatorname{ord}_r(100) > 3$이라는 조건을 만족하지 않는 소수 $r$을 모두 구하고, 만족하는 가장 작은 소수를 구하라. 그 소수에서 $100$의 위수는 얼마인가?
:::

:::solution
[[aks-modulus-exists|n의 위수가 큰 작은 소수]]의 (1)을 $m = 3$에 쓰면, 조건을 만족하지 않는 소수는 정확히 $100$, $100 - 1$, $100^2 - 1$, $100^3 - 1$ 가운데 적어도 하나를 나누는 소수이다.
$$
\begin{aligned}
100 &= 2^2 \cdot 5^2, \\
99 &= 3^2 \cdot 11, \\
9999 &= 3^2 \cdot 11 \cdot 101, \\
999999 &= 3^3 \cdot 7 \cdot 11 \cdot 13 \cdot 37
\end{aligned}
$$
따라서 그런 소수는 $2$, $3$, $5$, $7$, $11$, $13$, $37$, $101$이다. 여기에 들지 않는 가장 작은 소수는 $17$이다.

법 $17$에서 $100 \equiv -2$이고 $(-2)^4 = 16 \equiv -1$, $(-2)^8 \equiv 1$이다. [[order-modulo-n|법 n에서의 위수]]의 (2)에 의해 위수는 $8$의 약수이면서 $4$의 약수가 아니므로 $\operatorname{ord}_{17}(100) = 8$이다.
:::

:::exercise[n이 소수여도 체가 아닌 A₂,₇]
환 $A_{2,7}$에서 $a = 1 + \zeta + \zeta^3$, $b = 1 + \zeta^2 + \zeta^3$이라 하자.

1. $a \ne 0$, $b \ne 0$이고 $ab = 0$임을 보여라.
2. $a^2 = \theta_2(a)$를 계산하고, $a$를 제곱해 가는 수열 $a, a^2, a^4, a^8, \dots$가 서로 다른 원소를 정확히 $3$개 가짐을 보여라.
:::

:::solution
**(1)** $a$와 $b$는 차수가 $3 \le 7 - 2$인 다항식의 값이므로 [[aks-cyclotomic-quotient-ring|법 n의 정수에 1의 r제곱근을 붙인 환]]의 (1)에 의해 $0$이 아니다. 곱은
$$
\begin{aligned}
ab &= (1 + \zeta^2 + \zeta^3) \\
&\quad + (\zeta + \zeta^3 + \zeta^4) \\
&\quad + (\zeta^3 + \zeta^5 + \zeta^6) \\
&= 1 + \zeta + \zeta^2 + \cdots + \zeta^6 \\
&\quad + 2\zeta^3
\end{aligned}
$$
이다. 앞의 합은 같은 항목의 (2)에 의해 $0$이고, 법이 $2$이므로 $2\zeta^3 = 0$이다. 따라서 $ab = 0$이다. 특히 $A_{2,7}$은 정역이 아니고 체도 아니다.

**(2)** 같은 항목의 (5)와 (3)에 의해 $a^2 = \theta_2(a) = 1 + \zeta^2 + \zeta^6$이다. 되풀이하면 $\zeta^7 = 1$이므로
$$
\begin{aligned}
a^4 &= 1 + \zeta^4 + \zeta^{12} = 1 + \zeta^4 + \zeta^5, \\
a^8 &= 1 + \zeta^8 + \zeta^{10} = 1 + \zeta + \zeta^3 \\
&= a
\end{aligned}
$$
이다. 따라서 수열은 $a, a^2, a^4$를 되풀이한다. 남은 것은 세 원소가 서로 다르다는 것이다. 같은 항목의 (2)에 의해 $\zeta^6 = 1 + \zeta + \cdots + \zeta^5$이므로
$$
a^2 = \zeta + \zeta^3 + \zeta^4 + \zeta^5
$$
이다. 차수가 $5$ 이하인 꼴은 하나뿐이므로 $1 + \zeta + \zeta^3$, $\zeta + \zeta^3 + \zeta^4 + \zeta^5$, $1 + \zeta^4 + \zeta^5$는 서로 다르다.
:::

:::exercise[n제곱이 θₙ과 같은 원소의 개수]
$p$가 $p \equiv 2 \pmod 3$인 소수이고 $m$이 $3 \nmid m$인 자연수라 하자. $n = pm$이라 하고 환 $A_{p,3}$을 생각한다.

1. $A_{p,3}$이 원소가 $p^2$개인 체임을 보여라.
2. $z^n = \theta_n(z)$이고 $z \ne 0$인 $z \in A_{p,3}$의 개수가, $n \equiv 1 \pmod 3$이면 $\gcd(n - 1, p^2 - 1)$이고 $n \equiv 2 \pmod 3$이면 $\gcd(m - 1, p^2 - 1)$임을 보여라.
3. $n = 85$, $p = 5$일 때와 $n = 143$, $p = 11$일 때의 개수를 구하라.
:::

:::solution
**(1)** $P = X^2 + X + 1$이 $\mathbb{Z}_p$ 안에 근 $c$를 가진다고 하자. $c^3 - 1 = (c - 1)(c^2 + c + 1) = 0$이므로 $c^3 = 1$이다. $c = 1$이면 $3 = 0$이 되어 $p = 3$인데 $p \equiv 2 \pmod 3$이므로 그럴 수 없다. 따라서 $c$의 위수는 $3$이고 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $3 \mid p - 1$이다. 이것도 $p \equiv 2 \pmod 3$과 어긋난다. 근이 없는 이차식이므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $P$는 기약이고, [[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (3)에 의해 $A_{p,3}$은 체이다. 원소의 개수는 [[aks-cyclotomic-quotient-ring|법 n의 정수에 1의 r제곱근을 붙인 환]]의 (1)에 의해 $p^2$이다.

**(2)** $N = p^2 - 1$이라 하자. [[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군은 순환군이다]]의 (4)에 의해 $A_{p,3}^{\times}$는 원소가 $N$개인 순환군이다. 먼저 $0$ 이상인 정수 $k$에 대하여 $z^k = 1$인 $z$가 정확히 $\gcd(k, N)$개임을 보인다. $d = \gcd(k, N)$이라 하자. $z^N = 1$이므로 [[order-of-an-element|원소의 위수]]의 (2)와 [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]에 의해 $z^k = 1$인 것은 $\operatorname{ord}(z) \mid d$인 것과 같고, 곧 $z^d = 1$인 것과 같다. [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (4)와 (2)에 의해 그런 $z$는 $d$개이다.

$n \equiv 1 \pmod 3$이면 법 n의 정수에 1의 r제곱근을 붙인 환의 (3)의 (i)에 의해 $\theta_n$은 항등함수이다. $z \ne 0$에서 $z^n = z$는 $z^{n-1} = 1$과 같으므로 개수는 $\gcd(n - 1, N)$이다.

$n \equiv 2 \pmod 3$이면 $n \equiv p \pmod 3$이므로 같은 (i)과 (5)에 의해 $\theta_n(z) = \theta_p(z) = z^p$이다. $z^{pm} = z^p$은 $(z^m)^p = z^p$이고, (5)의 단사성에 의해 $z^m = z$, 곧 $z^{m-1} = 1$과 같다. $m \ge 1$이므로 개수는 $\gcd(m - 1, N)$이다. $m = 1$이면 $\gcd(0, N) = N$이어서 $0$이 아닌 모든 원소가 된다.

**(3)** $85 = 5 \cdot 17 \equiv 1 \pmod 3$이므로 $\gcd(84, 24) = 12$개이다. $0$이 아닌 원소 $24$개의 절반이다. $143 = 11 \cdot 13 \equiv 2 \pmod 3$이므로 $\gcd(12, 120) = 12$개이다. $0$이 아닌 원소는 $120$개이다.
:::

:::exercise[1009에 쓴 AKS 판정]
[[aks-algorithm|AKS 판정]]을 $n = 1009$에 쓴다. $1009$가 소수라는 것은 써도 된다.

1. 1단계의 $b$를 구하고, 2단계에서 끝나지 않음을 확인하라.
2. 3단계에서 정해지는 $r$을 구하라.
3. 4단계에서 등식을 몇 번 확인하는가? $A_{1009,r}$의 곱셈의 횟수를 위로 어림하라.
:::

:::solution
**(1)** $2^9 = 512 \le 1009 < 1024 = 2^{10}$이므로 $b = 10$이다. $1009$는 소수이므로 $k \ge 2$인 $w^k$ 꼴이 아니고, 2단계에서 끝나지 않는다.

**(2)** $r$은 $1009$를 나누지 않고 $\operatorname{ord}_r(1009) > b^2 = 100$인 가장 작은 소수이다. [[order-modulo-n|법 n에서의 위수]]의 (4)에 의해 $\operatorname{ord}_r(1009) \le r - 1$이므로 $r \ge 102$이고, 후보는 $103$, $107$, …이다.

$r = 103$이면 $1009 = 9 \cdot 103 + 82$이다. 법 $103$에서
$$
\begin{aligned}
82^2 &\equiv (-21)^2 = 441 \equiv 29, \\
82^4 &\equiv 29^2 = 841 \equiv 17, \\
82^8 &\equiv 17^2 = 289 \equiv -20, \\
82^{16} &\equiv 400 \equiv -12, \\
82^{17} &\equiv (-12)(-21) \\
&= 252 \equiv 46
\end{aligned}
$$
이고, $82^{34} \equiv 46^2 = 2116 \equiv 56$, $82^{51} \equiv 56 \cdot 46 = 2576 \equiv 1$이다. 따라서 위수는 $51$ 이하이고 $103$은 조건을 만족하지 않는다.

$r = 107$이면 $1009 = 9 \cdot 107 + 46$이다. 위수는 $106 = 2 \cdot 53$의 약수이다. $46^2 = 2116 \equiv 83 \not\equiv 1$이므로 위수는 $1$도 $2$도 아니다. $107 = 2 \cdot 53 + 1$이므로 [[legendre-symbol|르장드르 기호]]의 (3)에 의해 $46^{53}$은 법 $107$로 $\left(\frac{46}{107}\right)$과 합동이다. [[jacobi-reciprocity|야코비 기호의 상호법칙]]의 (4), (5)와 [[jacobi-symbol|야코비 기호]]의 (5)로 계산하면, $46 = 2 \cdot 23$이고 $107 \equiv 3 \pmod 8$이므로 $\left(\frac{2}{107}\right) = -1$이고
$$
\begin{aligned}
\left(\frac{23}{107}\right) &= -\left(\frac{107}{23}\right) = -\left(\frac{15}{23}\right) \\
&= \left(\frac{23}{15}\right) = \left(\frac{8}{15}\right) \\
&= \left(\frac{2}{15}\right)^3 = 1
\end{aligned}
$$
이므로 $\left(\frac{46}{107}\right) = -1$이다. 따라서 $46^{53} \equiv -1 \not\equiv 1$이고 위수는 $53$도 아니다. 그러므로 위수는 $106 > 100$이고 $r = 107$이다.

**(3)** $j = 1, \dots, 105$에서 확인하므로 $1009$가 소수인 이상 등식을 $105$번 확인한다. AKS 판정의 (라)에 의해 $A_{1009,107}$의 곱셈은
$$
2(b - 1)(r - 2) = 2 \cdot 9 \cdot 105 = 1890
$$
번을 넘지 않는다.
:::
