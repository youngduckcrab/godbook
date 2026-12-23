---
written_by: Claude
status: reviewed
added: 2026-12-23
---

:::exercise[16 번째와 25 번째 원분체의 판별식과 노름]
$n$번째 원분체를 $E_n$으로 쓴다. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $E_{16}$과 $E_{25}$의 판별식을 부호까지 구하여라.
2. $\omega = \omega_{16}$이라 하고 $K = E_{16}$이라 하자. $1 - \omega^6$, $1 - \omega^8$, $1 - \omega^{12}$, $\omega^3 - \omega^9$의 $\operatorname{Nm}_K$ 값을 구하여라.
3. $\omega = \omega_{25}$라 하고 $K = E_{25}$라 하자. $1 \le j \le 24$일 때 아이디얼 $(1 - \omega^j)\mathcal{O}_K$ 가운데 서로 다른 것은 몇 개이고, 그 노름은 각각 얼마인가?
:::

:::solution
**1.** [[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]]의 (3)의 (iii)을 쓴다. $16 = 2^4$에서 $\varphi(16) = 8 = 2 \cdot 4$이고 지수는 $2^3(4 \cdot 2 - 4 - 1) = 24$이므로
$$
\Delta_{E_{16}} = (-1)^4\,2^{24} = 2^{24}
$$
이다. $25 = 5^2$에서 $\varphi(25) = 20 = 2 \cdot 10$이고 지수는 $5(2 \cdot 5 - 2 - 1) = 35$이므로 $\Delta_{E_{25}} = 5^{35}$이다.

**2.** 같은 항목의 (5)의 (ii)를 쓴다. $6 = 2 \cdot 3$, $8 = 2^3$, $12 = 2^2 \cdot 3$이므로 앞의 세 노름은 차례로
$$
\begin{gathered}
2^{2} = 4, \quad 2^{2^3} = 256, \\
2^{2^2} = 16
\end{gathered}
$$
이다. $1 - \omega^8 = 2$이므로 둘째 값은 $\operatorname{Nm}_K(2) = 2^8$과 맞는다. 끝으로 $\omega^3 - \omega^9 = \omega^3(1 - \omega^6)$이다. $\omega$는 가역원이므로 [[units-of-a-number-field|수체의 정수환의 가역원]]의 (1)에 의해 $\operatorname{Nm}_K(\omega)$는 $1$이거나 $-1$이고, $K$의 유형이 $(0, 4)$이므로 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]]의 (4)에 의해 양수이다. 곧 $\operatorname{Nm}_K(\omega) = 1$이고 $\operatorname{Nm}_K(\omega^3 - \omega^9) = 4$이다.

**3.** $\lambda = 1 - \omega$라 하자. 위의 (5)의 (ii)에 의해 $5 \nmid j$이면 $(1 - \omega^j)\mathcal{O}_K = \lambda\mathcal{O}_K$이고 노름은 $5$이다. $j$가 $5, 10, 15, 20$ 가운데 하나이면 $j = 5b$, $5 \nmid b$이므로 아이디얼은 $(\lambda\mathcal{O}_K)^5$이고 노름은 $5^5 = 3125$이다. 노름이 다르므로 서로 다른 아이디얼은 정확히 $2$개이다.
:::

:::exercise[9 번째 원분체에서 노름이 100 이하인 소 아이디얼]
$K = \iota(\mathbb{Q})(\omega_9)$라 하자.

1. $3$이 아닌 소수 $q$를 $9$로 나눈 나머지마다, $q$ 위의 $\mathcal{O}_K$의 소 아이디얼의 개수와 노름을 $q$로 나타내어라.
2. $\mathcal{O}_K$의 $\{0\}$이 아닌 소 아이디얼 가운데 노름이 $100$ 이하인 것은 모두 몇 개인가?
:::

:::solution
**1.** $\varphi(9) = 6$이다. 법 $9$에서 $2$의 거듭제곱은 차례로 $2, 4, 8, 7, 5, 1$이므로 $2$의 위수는 $6$이고, [[order-modulo-n|법 n에서의 위수]]의 (5)와 (6)에 의해 $q$의 위수는 다음과 같다.

- $q \equiv 1$이면 $1$
- $q \equiv 8$이면 $2$
- $q \equiv 4$이거나 $q \equiv 7$이면 $3$
- $q \equiv 2$이거나 $q \equiv 5$이면 $6$

$q \nmid 9$이므로 [[splitting-of-primes-in-cyclotomic-fields|원분체에서 소수의 분해]]의 (3)에 의해, 위수가 $f$이면 소 아이디얼은 $6/f$개이고 노름은 모두 $q^f$이다. 곧 위의 차례로 노름이 $q$인 것이 $6$개, $q^2$인 것이 $3$개, $q^3$인 것이 $2$개, $q^6$인 것이 $1$개이다.

**2.** 소 아이디얼을 그 아래의 소수 $q$로 나눠 센다.

- $q = 3$: [[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]]의 (1)에 의해 하나뿐이고 노름은 $3$이다.
- 노름이 $q$인 경우: $100$ 이하의 소수 가운데 $q \equiv 1 \pmod 9$인 것은 $19$, $37$, $73$이다. 소수마다 $6$개이므로 $18$개이다.
- 노름이 $q^2$인 경우: $q^2 \le 100$이면 $q \le 7$이고, 이 가운데 $q \equiv 8 \pmod 9$인 소수는 없다.
- 노름이 $q^3$인 경우: $q^3 \le 100$이면 $q \le 3$이고, 이 가운데 $q \equiv 4$이거나 $q \equiv 7 \pmod 9$인 소수는 없다.
- 노름이 $q^6$인 경우: $q^6 \le 100$이면 $q = 2$이고, $2$ 위의 소 아이디얼은 노름이 $64$인 것 하나이다.

모두 $1 + 18 + 1 = 20$개이다.
:::

:::exercise[20 번째 원분체에서 2와 5]
$K = \iota(\mathbb{Q})(\omega_{20})$이라 하자. [[cyclotomic-field|원분체]]의 (4)의 (i)에 의해 $i = \omega_4$와 $\omega_5$는 $K$에 속한다. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $2\mathcal{O}_K = Q^2$이고 $Q$가 노름이 $16$인 소 아이디얼임을 보이고, $Q = (1 + i)\mathcal{O}_K$임을 보여라.
2. $5\mathcal{O}_K = (Q_1 Q_2)^4$인 서로 다른 소 아이디얼 $Q_1$, $Q_2$가 있고 그 노름은 $5$이며, $(1 - \omega_5)\mathcal{O}_K = Q_1 Q_2$임을 보여라.
3. $Q_1$, $Q_2$의 차례를 알맞게 정하면 $(2 + i)\mathcal{O}_K = Q_1^4$이고 $(2 - i)\mathcal{O}_K = Q_2^4$임을 보여라.
:::

:::solution
**1.** $20 = 2^2 \cdot 5$에 [[splitting-of-primes-in-cyclotomic-fields|원분체에서 소수의 분해]]의 (7)을 쓰면 $e = \varphi(4) = 2$이다. $2, 4, 8, 16$ 가운데 법 $5$로 $1$과 합동인 것은 $16$뿐이므로 $f = \operatorname{ord}_5(2) = 4$이고, $\varphi(5) = 4 = fg$에서 $g = 1$이다. 따라서 $2\mathcal{O}_K = Q^2$이고 $Q$의 노름은 $2^4 = 16$이다. 한편 $(1 + i)^2 = 2i$이고 $i$는 가역원이므로
$$
\bigl((1 + i)\mathcal{O}_K\bigr)^2 = 2\mathcal{O}_K = Q^2
$$
이다. [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (2)와 (3)에 의해 $(1 + i)\mathcal{O}_K$의 분해에는 $Q$만 나오고, 그 횟수의 $2$배가 $2$이다. 따라서 $(1 + i)\mathcal{O}_K = Q$이다.

**2.** $20 = 5 \cdot 4$에 같은 (7)을 쓰면 $e = \varphi(5) = 4$, $f = \operatorname{ord}_4(5) = 1$, $g = \varphi(4) = 2$이다. 곧 $5\mathcal{O}_K = (Q_1 Q_2)^4$이고 노름은 둘 다 $5$이다. [[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]]의 (2)에 의해, $5$번째 원분체의 정수환에서 $5$와 $(1 - \omega_5)^4$은 연관원이다. 그 정수환의 가역원은 $\mathcal{O}_K$의 가역원이므로
$$
\bigl((1 - \omega_5)\mathcal{O}_K\bigr)^4 = (Q_1 Q_2)^4
$$
이다. 1과 같이 횟수를 견주면 $(1 - \omega_5)\mathcal{O}_K = Q_1 Q_2$이다.

**3.** $A = (2 + i)\mathcal{O}_K$, $B = (2 - i)\mathcal{O}_K$라 하자. $(2 + i)(2 - i) = 5$이므로 $AB = Q_1^4 Q_2^4$이다. $A + B$는 $(2 + i) + (2 - i) = 4$와 $5$를 원소로 가지므로 $1$을 원소로 갖는다. 따라서 $A$와 $B$는 서로소이고, 유일 인수분해 항목의 (5)에 의해 두 아이디얼을 모두 포함하는 소 아이디얼은 없다. 그러므로 $Q_1$과 $Q_2$는 각각 $A$와 $B$ 가운데 한쪽에만 $4$번 나온다.

$\operatorname{Nm}_{\iota(\mathbb{Q})(i)}(2 + i) = 5$이고 $[K : \iota(\mathbb{Q})(i)] = 4$이므로, [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (4)의 (i)과 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (2)의 (ii)에 의해 $A$의 노름은 $5^4$이다. $2 - i$에서도 같으므로 $B$의 노름도 $5^4$이다. $Q_1^4$과 $Q_2^4$의 노름이 각각 $5^4$이므로 $A$와 $B$에는 $Q_1$, $Q_2$ 가운데 하나씩만 나온다. $A$에 나오는 것을 $Q_1$이라 하면 된다.
:::

:::exercise[m² + m − 3 을 나누는 소수]
1. 소수 $q$에 대하여, $q \mid m^2 + m - 3$인 정수 $m$이 있는 것은 정확히 $q = 13$이거나 $q$가 법 $13$으로 $1, 3, 4, 9, 10, 12$ 가운데 하나와 합동일 때임을 보여라.
2. 모든 정수 $m$에서 $m^2 + m - 3$은 $1009$의 배수가 아님을 보여라.
3. $m$이 정수이고 $d$가 $13 \nmid d$인 $m^2 + m - 3$의 양의 약수이면, $d$는 법 $13$으로 $1, 3, 4, 9, 10, 12$ 가운데 하나와 합동임을 보여라.
:::

:::solution
**1.** $13 = 2 \cdot 6 + 1$이므로 [[reciprocity-by-frobenius|프로베니우스로 보는 이차 상호법칙]]의 $p^*$는 $p = 13$에서 $(-1)^6 \cdot 13 = 13$이다. $13 \equiv 1 \pmod 4$이고 $\frac{13 - 1}{4} = 3$이므로 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (1)에 의해 $d = 13$에서 $\operatorname{Nm}_{13}(\eta_r) = r^2 - r - 3$이다. $r = -m$으로 두면
$$
r^2 - r - 3 = m^2 + m - 3
$$
이므로, $q \mid m^2 + m - 3$인 $m$이 있는 것은 정확히 법 $q$ 근이 있을 때이다. 같은 항목의 (5)에 의해 이것은 정확히 $q$가 $\mathcal{O}_{13}$에서 갈라지거나 분기할 때이다.

$q$가 분기하는 것은 (7)에 의해 정확히 $q = 13$일 때이다. $q \ne 13$이면 상호법칙 항목의 (1)에 의해 $q$가 갈라지는 것은 정확히 $\left(\frac{q}{13}\right) = 1$일 때이다. 이 (1)은 $q = 2$도 포함한다. $1, 2, 3, 4, 5, 6$의 제곱은 법 $13$으로 $1, 4, 9, 3, 12, 10$이고 $(13 - a)^2 \equiv a^2$이므로 이차잉여는 이 여섯 류이다.

**2.** 먼저 $1009$가 소수임을 본다. $32^2 = 1024 > 1009$이고 $1009$는 $31$ 이하의 소수 $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31$로 나누어떨어지지 않으므로(나머지는 차례로 $1, 1, 4, 1, 8, 8, 6, 2, 20, 23, 17$), [[quadratic-residue|이차잉여]]의 (8)에 의해 소수이다. $1009 = 13 \cdot 77 + 8$이고 $8$은 1의 여섯 수에 없으므로 1에 의해 $1009 \mid m^2 + m - 3$인 $m$은 없다.

**3.** $d = 1$이면 분명하다. $d > 1$이면 $d$는 소수의 곱이고, 그 소수는 모두 $m^2 + m - 3$을 나누며 $13$이 아니다. 1에 의해 각 소수의 르장드르 기호 $\left(\frac{\cdot}{13}\right)$는 $1$이므로 [[legendre-symbol|르장드르 기호]]의 (4)에 의해 $\left(\frac{d}{13}\right) = 1$이다. 곧 $d$는 여섯 류 가운데 하나에 든다.
:::

:::exercise[31 번째 원분체의 차수 3인 부분체]
$p$가 $p \equiv 1 \pmod 3$인 소수일 때, $p$번째 원분체의 차수가 $3$인 부분체를 [[subfields-of-cyclotomic-field-of-prime-order|소수 p 의 원분체의 중간체]]의 (2)와 같이 $K_3$으로 쓴다.

1. $p = 31$일 때 $2$가 $K_3$에서 완전히 갈라짐을 보여라.
2. $p = 31$일 때 $\mathcal{O}_{K_3} = \{u^{\iota}(\beta) : u \in \mathbb{Z}[X]\}$인 $\beta \in \mathcal{O}_{K_3}$이 없음을 보여라.
3. $p = 43$에서도 1과 2가 성립함을 보여라. $p = 7$과 $p = 13$에서는 $2\mathcal{O}_{K_3}$이 소 아이디얼임을 보여라. 여기서 $2$는 $\iota$로 옮긴 수이다.
:::

:::solution
**1.** $30 = 3 \cdot 10$이므로 위 항목의 (2)의 (i)에 의해
$$
\begin{aligned}
S &= \theta_{31}(\operatorname{Aut}(E/K_3)) \\
&= \{[a] \in U(31) : [a]^{10} = [1]\}
\end{aligned}
$$
이다. $2^5 = 32 \equiv 1 \pmod{31}$이므로 $2^{10} \equiv 1$이고 $[2] \in S$이다. [[splitting-of-primes-in-cyclotomic-fields|원분체에서 소수의 분해]]의 (6)에 의해 $2$는 $K_3$에서 완전히 갈라진다.

**2.** $K_3$의 차수는 $3$이고 $2 < 3$이다. 1과 [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기 (데데킨트)]]의 (6)에서 바로 나온다.

**3.** $p = 43$이면 $42 = 3 \cdot 14$이다. $2^7 = 128 = 3 \cdot 43 - 1$이므로 $2^7 \equiv -1$, $2^{14} \equiv 1 \pmod{43}$이고 $[2] \in S$이다. 1과 2의 논법이 그대로 통한다.

$p = 7$이면 $6 = 3 \cdot 2$이고 $2^2 = 4 \not\equiv 1 \pmod 7$이다. $p = 13$이면 $12 = 3 \cdot 4$이고 $2^4 = 16 \equiv 3 \not\equiv 1 \pmod{13}$이다. 두 경우 모두 $[2] \notin S$이므로 (6)에 의해 $2$는 $K_3$에서 분기하지 않고 완전히 갈라지지 않는다. $K_3$은 차수가 소수 $3$인 갈루아 수체이므로, [[galois-group-permutes-primes|갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다]]의 (5)의 (iv)에 의해 $e$, $f$, $g$ 가운데 하나만 $3$이다. $e = 1$이고 $g \ne 3$이므로 $f = 3$이고, 같은 (5)의 (iii)에 의해 $2\mathcal{O}_{K_3}$은 소 아이디얼이다.
:::

:::exercise[n 이 서로 다른 두 소수로 나누어떨어질 때의 1 − ωₙ]
$n$은 서로 다른 두 소수 $p$, $q$로 나누어떨어지는 자연수이고 $\omega = \omega_n$, $K = \iota(\mathbb{Q})(\omega)$라 하자.

1. $\mathcal{O}_K$에서 $1 - \omega$가 $1 - \omega_p$와 $1 - \omega_q$를 나눔을 보여라.
2. $1 - \omega$가 $\mathcal{O}_K$의 가역원임을 보여라.
3. $n = 15$일 때 $\operatorname{Nm}_K(1 - \omega_3)$과 $\operatorname{Nm}_K(1 - \omega_5)$를 구하여라. 또 $15$는 이때 $E = K$에서 [[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]]의 (1)의 결론 "$(1 - \omega)\mathcal{O}_E$는 소 아이디얼이다"가 성립하지 않는 $n$임을 확인하여라.
:::

:::solution
**1.** $n = pk$라 하면 [[cyclotomic-field|원분체]]의 (4)의 (i)에 의해 $\omega_p = \omega^k$이다. 따라서
$$
\begin{aligned}
&1 - \omega_p = 1 - \omega^k \\
&\quad = (1 - \omega)(1 + \omega + \cdots + \omega^{k-1})
\end{aligned}
$$
이고 둘째 인수는 $\mathcal{O}_K$에 속한다. $q$에서도 같다.

**2.** 위에 든 정수환 항목의 (1)에 의해 $p$번째 원분체에서 $1 - \omega_p$의 노름은 $p$이다. $K$의 그 부분체 위의 차수를 $a$라 하면 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (4)의 (i)에 의해 $\operatorname{Nm}_K(1 - \omega_p) = p^a$이다. 마찬가지로 $\operatorname{Nm}_K(1 - \omega_q) = q^b$인 자연수 $b$가 있다. 1과 [[units-of-a-number-field|수체의 정수환의 가역원]]의 (3)의 (ii)에 의해 $\operatorname{Nm}_K(1 - \omega)$는 $p^a$과 $q^b$을 모두 나눈다. $p \ne q$이므로 이 노름은 $1$이거나 $-1$이고, 같은 항목의 (1)에 의해 $1 - \omega$는 가역원이다.

**3.** $\varphi(15) = 8$, $\varphi(3) = 2$, $\varphi(5) = 4$이므로 $K$의 두 부분체 위의 차수는 각각 $4$와 $2$이다. 따라서
$$
\begin{aligned}
\operatorname{Nm}_K(1 - \omega_3) &= 3^4 = 81, \\
\operatorname{Nm}_K(1 - \omega_5) &= 5^2 = 25
\end{aligned}
$$
이고 두 수는 서로소이다. 2에 의해 $(1 - \omega_{15})\mathcal{O}_K = \mathcal{O}_K$이고, 이것은 진아이디얼이 아니므로 소 아이디얼이 아니다. $n$이 소수의 거듭제곱이라는 가정이 쓰이는 곳이다.
:::
