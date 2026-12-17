---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-17
---

:::exercise[야코비 기호 $\left(\frac{a}{15}\right)$로 만든 지표의 $L(1, \chi)$]
$\chi$를 정수 $a$에서의 값이 $\iota\bigl(\left(\frac{a}{15}\right)\bigr)$인 함수라 하자([[legendre-and-jacobi-symbols-as-dirichlet-characters|르장드르 기호와 야코비 기호로 만든 지표]]의 (1)에 의해 $\chi \in \mathfrak{X}_{15}$이다).

1. $\chi \ne \chi_0$임을 보이고, $\chi(1), \chi(2), \chi(3), \chi(4)$를 구하라.
2. [[dirichlet-l-value-at-one|L(1, χ)]]의 (5)의 부등식 $|T_\chi(y)| > \varphi(15)/(\lfloor y \rfloor + 1)$이 성립하는 가장 작은 자연수 $y$를 구하라.
3. 2의 $y$로 $L(1, \chi)$가 속하는 구간을 구하라.
:::

:::solution
**1.** [[jacobi-symbol|야코비 기호]]의 (3)의 (ii)를 $15 = 3 \cdot 5$에 쓰고 그 (2)를 쓰면 $\left(\frac{7}{15}\right) = \left(\frac{7}{3}\right)\left(\frac{7}{5}\right)$이고 오른쪽은 르장드르 기호이다. [[legendre-symbol|르장드르 기호]]의 (3)(오일러 판정법)에서 $3 = 2 \cdot 1 + 1$이므로 $\left(\frac{7}{3}\right) \equiv 7^1 \equiv 1 \pmod 3$, $5 = 2 \cdot 2 + 1$이므로 $\left(\frac{7}{5}\right) \equiv 7^2 = 49 \equiv -1 \pmod 5$이고, $-1, 0, 1$ 가운데 그렇게 합동인 수는 하나뿐이므로 $\left(\frac{7}{3}\right) = 1$, $\left(\frac{7}{5}\right) = -1$이다. 따라서 $\chi(7) = -1$이다. $\gcd(7, 15) = 1$이므로 [[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 $\chi_0(7) = 1$이고 $\chi \ne \chi_0$이다.

야코비 기호의 (5)의 (iv)에 의해 $\left(\frac{1}{15}\right) = 1$이고, (6)에 의해 $\left(\frac{2}{15}\right) = 1$이다. $3$은 $3$과 $15$를 모두 나누는 소수이므로 (5)의 (iii)에 의해 $\left(\frac{3}{15}\right) = 0$이다. $\left(\frac{2}{15}\right) \ne 0$이므로 (5)의 (iv)에 의해 $\left(\frac{4}{15}\right) = \left(\frac{2^2}{15}\right) = 1$이다. 따라서 $\chi(1), \chi(2), \chi(3), \chi(4)$는 $1, 1, 0, 1$이다.

**2.** $\gcd(3, 5) = 1$이므로 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)과 [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(15) = \varphi(3)\varphi(5) = 2 \cdot 4 = 8$이다. 자연수 $y$에서 $\lfloor y \rfloor = y$이고, 1에 의해
$$
\begin{gathered}
T_\chi(1) = 1, \quad T_\chi(2) = T_\chi(3) = \frac32, \\
T_\chi(4) = \frac32 + \frac14 = \frac74
\end{gathered}
$$
이다. 이 값들은 실수인 복소수이고 양수이므로 절댓값은 자기 자신이다([[modulus-of-complex-number|복소수의 절댓값]]의 (5)). 견줄 한계 $8/(y + 1)$은 $y = 1, 2, 3, 4$에서 $4$, $\frac83$, $2$, $\frac85$이다. $1 < 4$, $\frac32 < \frac83$, $\frac32 < 2$이므로 $y = 1, 2, 3$에서는 부등식이 성립하지 않고, $\frac74 > \frac85$($35 > 32$)이므로 $y = 4$에서 성립한다. 답은 $y = 4$이고, L(1, χ)의 (5)에 의해 $L(1, \chi) \ne 0$이다.

**3.** L(1, χ)의 (3)을 $y = 4$에 쓰면 $|L(1, \chi) - \frac74| \le \frac85$이다. $\chi$는 실수값 디리클레 지표이므로 L(1, χ)의 (4)에 의해 $L(1, \chi) = \iota(c)$인 실수 $c$가 있고, 복소수의 절댓값의 (5)에 의해 $|c - \frac74| \le \frac85$이다. 따라서
$$
\frac{3}{20} \le c \le \frac{67}{20}
$$
이다. 프로그램으로 계산한 값은 $c \approx 1.6223$이다.
:::

:::exercise[$1/\sqrt{m}$을 $10000$까지 더한 합의 정수 부분]
$S = \sum_{m=1}^{10000} \frac{1}{\sqrt{m}}$이라 하자. $\lfloor S \rfloor$를 구하라.
:::

:::solution
[[sum-of-reciprocal-square-roots|1/√m 의 합]]의 $s_N$과 $C_0$을 쓴다. $100 \cdot 100 = 10000$이고 $100 > 0$이므로 [[square-root-exists|제곱근의 존재]]의 유일성에 의해 $\sqrt{10000} = 100$이고, $S = s_{10000} + 200$이다.

*아래 어림.* 1/√m 의 합의 (2)에 의해 $0 < s_N - C_0$이고 $-\frac32 \le C_0$이므로 $s_{10000} > -\frac32$이고 $S > 200 - \frac32 = 198.5$이다.

*위 어림.* 같은 (2)에 의해 모든 자연수 $N$에서 $s_{N+1} < s_N$이다. $N$에 대한 귀납으로 $N \ge 2$이면 $s_N < s_1$이다. $N = 2$에서는 그대로이고, $s_N < s_1$이면 $s_{N+1} < s_N < s_1$이기 때문이다. $s_1 = -1$이므로 $s_{10000} < -1$이고 $S < 200 - 1 = 199$이다.

따라서 $198 < 198.5 < S < 199$이고, [[floor-function|바닥 함수]]의 정의에 의해 $\lfloor S \rfloor = 198$이다. 프로그램으로 계산한 값은 $S \approx 198.5446$이다.
:::

:::exercise[무게가 $1/n^2$인 지표의 급수]
$q$가 자연수이고 $\chi \in \mathfrak{X}_q$, $\chi \ne \chi_0$이라 하자.

1. 모든 자연수 $M$에서 $n \ge M$에서 정해진 항 $\chi(n)/n^2$의 급수가 수렴하고 그 합의 절댓값이 $\varphi(q)/M^2$ 이하임을 보여라.
2. $q = 5$이면 $\sum_{n=1}^{\infty} \chi(n)/n^2 \ne 0$임을 보여라.
:::

:::solution
**1.** [[tail-bound-for-complex-dirichlet-series-test|복소 디리클레 판정법의 꼬리 어림]]을 $m = 1$, $a_n = \chi(n)$, $b_n = 1/n^2$으로 쓴다. 가정을 확인한다.

- (가) $0 < n^2 < (n + 1)^2$이므로 $b_{n+1} = 1/(n+1)^2 < 1/n^2 = b_n$이다.
- (나) $n \ge 1$이면 $n^2 \ge n$이므로 $0 < b_n \le 1/n$이다. $\varepsilon > 0$이면 [[basic-limits|기본 극한]]의 (2)에 의해 $N$ 이상인 모든 $n$에서 $1/n < \varepsilon$인 자연수 $N$이 있고, 그 $n$에서 $|b_n - 0| = b_n < \varepsilon$이다. 따라서 [[limit-of-sequence|수열의 극한]]의 정의에 의해 $(b_n)$은 $0$으로 수렴한다.
- (다) [[partial-sums-of-dirichlet-characters|디리클레 지표의 부분합]]의 (4)와 (1)에 의해 $1 \le M \le K$인 모든 정수에서 $\bigl|\sum_{n=M}^{K} \chi(n)\bigr| \le \varphi(q)$이므로 $B = \varphi(q)$로 성립한다.

꼬리 어림의 (3)에 의해 모든 자연수 $M$에서 $n \ge M$에서 정해진 항 $\chi(n)/n^2$의 급수는 수렴하고 그 합의 절댓값은 $\varphi(q)\,b_M = \varphi(q)/M^2$ 이하이다.

**2.** $q = 5$이면 [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(5) = 4$이다. [[complex-series|복소 급수]]의 (4)를 $K = 2$에 쓰면
$$
\begin{gathered}
\sum_{n=1}^{\infty} \frac{\chi(n)}{n^2} = 1 + \frac{\chi(2)}{4} + R, \\
R = \sum_{n=3}^{\infty} \frac{\chi(n)}{n^2}
\end{gathered}
$$
이고($\chi(1) = 1$), 1에 의해 $|R| \le \frac49$이다. $\gcd(2, 5) = 1$이라 [[dirichlet-character|법 q 의 디리클레 지표]]의 (3)에 의해 $|\chi(2)| = 1$이므로, [[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)에 의해
$$
\Bigl|1 + \frac{\chi(2)}{4}\Bigr| \ge 1 - \frac14 = \frac34
$$
이고, 같은 (4)를 한 번 더 쓰면 합의 절댓값은 $\frac34 - \frac49 = \frac{11}{36}$ 이상이다. 따라서 합은 $0$이 아니다.
:::

:::exercise[법 $9$의 실수값이 아닌 지표의 $L(1, \chi)$]
$\chi \in \mathfrak{X}_9$가 실수값이 아닌 디리클레 지표이고 $\zeta = \chi(2)$라 하자.

1. $\chi(4), \chi(8), \chi(7), \chi(5)$는 차례로 $\zeta^2, \zeta^3, \zeta^4, \zeta^5$이고 $\zeta^6 = 1$임을 보여라. 또 $\zeta \ne 1$, $\zeta \ne -1$임을 보여라.
2. $\zeta^3 = -1$이거나 $\zeta^3 = 1$임을 보이고, 각 경우에 $\operatorname{Re}\zeta$와 $\operatorname{Re}\zeta^2$을 구하라.
3. $\zeta^3 = -1$이면 $y = 5$에서, $\zeta^3 = 1$이면 $y = 10$에서 [[dirichlet-l-value-at-one|L(1, χ)]]의 (5)의 판정이 되어 $L(1, \chi) \ne 0$임을 보여라.
:::

:::solution
**1.** $2^2 = 4$, $2^3 = 8$, $2^4 = 16 = 9 + 7$, $2^5 = 32 = 27 + 5$, $2^6 = 64 = 63 + 1$이다. [[dirichlet-character|법 q 의 디리클레 지표]]의 (2)의 (iv)를 거듭 쓰면 $\chi(2^k) = \zeta^k$이고, (2)의 (ii)에 의해 $\chi(4), \chi(8), \chi(7), \chi(5), \chi(1)$은 $\zeta^2, \zeta^3, \zeta^4, \zeta^5, \zeta^6$이다. $\chi(1) = 1$이므로 $\zeta^6 = 1$이다. $3$, $6$, $9$는 $9$와 공약수 $3$을 가지므로 (2)의 (iii)에 의해 $\chi(3) = \chi(6) = \chi(9) = 0$이다.

$\zeta = 1$이나 $\zeta = -1$이면 $\zeta^k$는 모두 $1$이나 $-1$이다. $9$로 나눈 나머지가 $0, \dots, 8$인 정수에서 $\chi$의 값은 위의 $0$이나 $\zeta^k$이므로 모든 값이 $-1, 0, 1$ 가운데 하나가 되어 [[real-dirichlet-characters|실수값 디리클레 지표]]의 (1)에 의해 $\chi$가 실수값이 된다. 가정에 어긋나므로 $\zeta \ne \pm 1$이다.

**2.** $(\zeta^3 - 1)(\zeta^3 + 1) = \zeta^6 - 1 = 0$이고 $\mathbb{C}$는 체이므로([[complex-field|복소수체]]의 (1)) $\zeta^3 = 1$이거나 $\zeta^3 = -1$이다. $\gcd(2, 9) = 1$이라 디리클레 지표의 (3)에 의해 $|\zeta| = 1$이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (4)에 의해 $\zeta^{-1} = \overline{\zeta}$이다.

- $\zeta^3 = -1$이면 $(\zeta + 1)(\zeta^2 - \zeta + 1) = \zeta^3 + 1 = 0$이고 $\zeta \ne -1$이므로 $\zeta^2 = \zeta - 1$이다. 양변에 $\zeta^{-1}$을 곱하면 $\zeta = 1 - \overline{\zeta}$, 곧 $\zeta + \overline{\zeta} = 1$이고 [[complex-conjugate|켤레복소수]]의 (3)에 의해 $\operatorname{Re}\zeta = \frac12$이다. $\operatorname{Re}\zeta^2 = \operatorname{Re}\zeta - 1 = -\frac12$이다.
- $\zeta^3 = 1$이면 $(\zeta - 1)(\zeta^2 + \zeta + 1) = 0$이고 $\zeta \ne 1$이므로 $\zeta^2 = -1 - \zeta$이다. 양변에 $\zeta^{-1}$을 곱하면 $\zeta = -\overline{\zeta} - 1$, 곧 $\zeta + \overline{\zeta} = -1$이고 $\operatorname{Re}\zeta = -\frac12$이다. $\operatorname{Re}\zeta^2 = -1 - \operatorname{Re}\zeta = -\frac12$이다.

**3.** 실수값 디리클레 지표의 (3)에 의해 $\chi \ne \chi_0$이고, [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(9) = 9 - 3 = 6$이다. 복소수의 실수부는 합에 대해 더해지고 실수배를 그대로 옮긴다([[complex-finite-sum|복소수의 유한 합]]의 (1), 복소수체의 (2)의 (ii)).

*$\zeta^3 = -1$인 경우.* 1에 의해 $\chi(5) = \zeta^5 = \zeta^3\zeta^2 = -\zeta^2$이므로
$$
T_\chi(5) = 1 + \frac{\zeta}{2} + \frac{\zeta^2}{4} - \frac{\zeta^2}{5}
$$
이고, 2에 의해
$$
\operatorname{Re} T_\chi(5) = 1 + \frac14 - \frac18 + \frac{1}{10} = \frac{49}{40}
$$
이다. 복소수의 절댓값의 (6)에 의해 $|T_\chi(5)| \ge \frac{49}{40} > 1 = \frac{6}{5 + 1}$이다.

*$\zeta^3 = 1$인 경우.* 1에 의해 $\chi(8) = 1$, $\chi(7) = \zeta^4 = \zeta$, $\chi(5) = \zeta^5 = \zeta^2$이고, $10 \equiv 1 \pmod 9$이므로 $\chi(10) = 1$이다. 따라서
$$
\begin{aligned}
T_\chi(10) &= 1 + \frac18 + \frac{1}{10} + \Bigl(\frac12 + \frac17\Bigr)\zeta \\
&\quad + \Bigl(\frac14 + \frac15\Bigr)\zeta^2
\end{aligned}
$$
이고, 2에 의해
$$
\operatorname{Re} T_\chi(10) = \frac{49}{40} - \frac{9}{28} - \frac{9}{40} = \frac{19}{28}
$$
이다. $19 \cdot 11 = 209 > 168 = 6 \cdot 28$이므로 $|T_\chi(10)| \ge \frac{19}{28} > \frac{6}{11} = \frac{6}{10 + 1}$이다.

두 경우 모두 L(1, χ)의 (5)에 의해 $L(1, \chi) \ne 0$이다. 2에 의해 두 경우 가운데 하나는 늘 일어나므로, 법 $9$의 실수값이 아닌 지표 모두에서 $L(1, \chi) \ne 0$이다.
:::

:::exercise[법 $4$의 지표에 $1/\sqrt{n}$을 곱한 급수의 합]
$\chi$를 법 $4$의 주 지표가 아닌 지표라 하자. $n \ge 1$에서 정해진 항 $\chi(n)/\sqrt{n}$의 급수가 수렴하고 그 합이 $0$이 아님을 보여라.
:::

:::solution
[[companion-series-of-dirichlet-characters|지표의 짝 급수]]의 (4)를 $M = 7$에 쓰면, $n \ge 7$에서 정해진 항 $\chi(n)/\sqrt{n}$의 급수가 수렴하고 그 합 $R$은 $|R| \le \varphi(4)/\sqrt{7} = 2/\sqrt{7}$이다($\varphi(4) = 2$, [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)). [[complex-series|복소 급수]]의 (4)를 $K = 6$에 쓰면 $n \ge 1$의 급수도 수렴하고
$$
\begin{gathered}
\sum_{n=1}^{\infty} \frac{\chi(n)}{\sqrt{n}} = H + R, \\
H = \sum_{n=1}^{6} \frac{\chi(n)}{\sqrt{n}}
\end{gathered}
$$
이다. [[dirichlet-characters-examples|디리클레 지표의 예]]의 (2)에 의해 $\chi(1), \dots, \chi(6)$은 $1, 0, -1, 0, 1, 0$이므로 $H = 1 - \frac{1}{\sqrt3} + \frac{1}{\sqrt5}$이다.

*제곱으로 견주기.* 양수 $a$, $b$에서 $a \ge b$이면 $a^2 \ge ab \ge b^2$이므로([[real-order-axioms|실수의 순서]]), $a^2 < b^2$이면 $a < b$이다. 이것을 쓰면

- $\bigl(\frac{19}{11}\bigr)^2 = \frac{361}{121} < 3$이므로 $\frac{19}{11} < \sqrt3$이고 $\frac{1}{\sqrt3} < \frac{11}{19}$이다.
- $\bigl(\frac94\bigr)^2 = \frac{81}{16} > 5$이므로 $\sqrt5 < \frac94$이고 $\frac{1}{\sqrt5} > \frac49$이다.
- $\bigl(\frac{19}{25}\bigr)^2 = \frac{361}{625} > \frac47$($2527 > 2500$)이고 $\bigl(\frac{2}{\sqrt7}\bigr)^2 = \frac47$이므로 $\frac{2}{\sqrt7} < \frac{19}{25}$이다.

따라서 $H = \iota(h)$인 실수 $h$가 있고([[complex-finite-sum|복소수의 유한 합]]의 (6))
$$
\begin{gathered}
h > 1 - \frac{11}{19} + \frac49 = \frac{148}{171}, \\
|R| < \frac{19}{25}
\end{gathered}
$$
이다. $h > 0$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|H| = h$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)에 의해
$$
\begin{aligned}
|H + R| &\ge |H| - |R| > \frac{148}{171} - \frac{19}{25} \\
&= \frac{451}{4275} > 0
\end{aligned}
$$
이므로 합은 $0$이 아니다. 프로그램으로 계산한 값은 약 $0.6674$이다.
:::

:::exercise[처음부터의 부분합만 알 때 상수 $2$]
[[tail-bound-for-complex-dirichlet-series-test|복소 디리클레 판정법의 꼬리 어림]]의 (4)는 처음부터의 부분합이 $C$ 이하이면 구간합이 $2C$ 이하라는 것이다. $a_1 = 1$, $n \ge 2$에서 $a_n = 2(-1)^{n+1}$, 모든 $n \ge 1$에서 $b_n = 1/n$이라 하자.

1. 모든 자연수 $K$에서 $\sum_{n=1}^{K} a_n = (-1)^{K+1}$임을 보여라. 따라서 (4)의 가정이 $C = 1$로 성립한다.
2. 꼬리 어림의 (다)와 (2)가 $B = C = 1$로는 성립하지 않음을 보여라.
:::

:::solution
**1.** $K$에 대한 귀납이다. $K = 1$이면 합은 $a_1 = 1 = (-1)^2$이다. $K$에서 성립하면 [[complex-finite-sum|복소수의 유한 합]]의 (2)에 의해
$$
\begin{aligned}
\sum_{n=1}^{K+1} a_n &= (-1)^{K+1} + 2(-1)^{K+2} \\
&= (-1)^{K}(-1 + 2) = (-1)^{K}
\end{aligned}
$$
이므로 $K + 1$에서도 성립한다. 따라서 모든 $K$에서 $\bigl|\sum_{n=1}^{K} a_n\bigr| = 1$이고 (4)의 가정이 $C = 1$로 성립한다. $b_n = 1/n$은 줄어들고 [[basic-limits|기본 극한]]의 (2)에 의해 $0$으로 수렴하므로 (가), (나)도 성립하고, (4)에 의해 (1)–(3)이 $B = 2$로 성립한다.

**2.** $M = K = 2$이면 구간합은 $a_2 = -2$이고 $|a_2| = 2 > 1$이므로 (다)가 $B = 1$로 성립하지 않는다. 또
$$
|a_2 b_2| = 2 \cdot \frac12 = 1 > \frac12 = 1 \cdot b_2
$$
이므로 (2)의 부등식도 $B = 1$로는 성립하지 않는다. $B = 2$이면 오른쪽은 $2 \cdot \frac12 = 1$이고 등호로 성립한다. 따라서 이 예에서 (4)의 상수 $2C$는 줄일 수 없다.
:::
