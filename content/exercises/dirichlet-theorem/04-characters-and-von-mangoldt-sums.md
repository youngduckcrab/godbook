---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-17
---

:::exercise[$x = 12$에서 곱이 $x$ 이하인 쌍의 개수]
$H(12)$는 [[rearranging-sums-over-hyperbola-region|곱이 x 이하인 쌍 위의 복소수 합]]의 것이다.

1. 그 항목의 (1)의 (ii)를 모든 값이 $1$인 함수 $t$에 써서, $|H(12)|$를 첫째 성분으로 묶어 한 번, 곱 $m$으로 묶어 한 번 구하라.
2. $K = \lfloor \sqrt{12} \rfloor$를 구하고, (2)의 (iv)의 두 조각에 드는 쌍의 개수를 각각 구하라.
:::

:::solution
**1.** $t$가 $\mathbb{N} \times \mathbb{N}$ 위에서 값이 늘 $1$인 함수이면 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iii)에 의해 $\sum_{(a, b) \in H(12)} t(a, b) = |H(12)| \cdot 1$이다. 곱이 x 이하인 쌍 위의 복소수 합의 (1)의 (ii)의 다른 세 꼴을 계산한다.

*첫째 성분으로.* [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 안쪽 합 $\sum_{b=1}^{\lfloor 12/a \rfloor} 1$은 $\lfloor 12/a \rfloor$이다. [[floor-function|바닥 함수]]의 정의로 $a = 1, \dots, 12$에서 $\lfloor 12/a \rfloor$를 구하면(예컨대 $2 \le 12/5 < 3$이므로 $\lfloor 12/5 \rfloor = 2$)
$$
12,\ 6,\ 4,\ 3,\ 2,\ 2,\ 1,\ 1,\ 1,\ 1,\ 1,\ 1
$$
이고 그 합은 $35$이다.

*곱으로.* $m$이 자연수이면 [[divisor-pairs|약수의 쌍]]의 (2)의 (ii)의 전단사 $\alpha_m$과 아벨군 값의 유한집합 위의 합의 (3)에 의해 $|\operatorname{Div}_2(m)| = |\operatorname{Div}(m)|$이고, 안쪽 합은 이 개수이다. $m = 1, \dots, 12$의 양의 약수를 늘어놓으면(예컨대 $\operatorname{Div}(12) = \{1, 2, 3, 4, 6, 12\}$) 그 개수는
$$
1,\ 2,\ 2,\ 3,\ 2,\ 4,\ 2,\ 4,\ 3,\ 4,\ 2,\ 6
$$
이고 그 합도 $35$이다. 따라서 $|H(12)| = 35$이다.

**2.** $3 \cdot 3 = 9 \le 12 < 16 = 4 \cdot 4$이다. $\sqrt{12} \ge 4$이면 $12 = \sqrt{12}\sqrt{12} \ge 16$이고, $\sqrt{12} < 3$이면 $12 < 9$이므로([[real-order-axioms|실수의 순서]]) $3 \le \sqrt{12} < 4$이고 $K = 3$이다.

(2)의 (iv)의 첫째 조각은 $a \le 3$인 쌍이고, 1의 계산에서 그 개수는 $\lfloor 12/1 \rfloor + \lfloor 12/2 \rfloor + \lfloor 12/3 \rfloor = 12 + 6 + 4 = 22$이다. 둘째 조각은 $b \le 3$이고 $a \ge 4$인 쌍이고, $b$마다 $a$는 $4, \dots, \lfloor 12/b \rfloor$이므로 그 개수는
$$
\begin{aligned}
&(12 - 3) + (6 - 3) + (4 - 3) \\
&\quad = 9 + 3 + 1 = 13
\end{aligned}
$$
이다. $22 + 13 = 35$로 1의 답과 맞는다.
:::

:::exercise[법 $5$의 실수값 지표의 $M_\chi(6)$]
$\chi \in \mathfrak{X}_5$를 $\chi(2) = -1$인 지표라 하자. $M_\chi$는 [[twisted-mobius-sum|지표를 곱한 뫼비우스 합]]의 것이다.

1. $M_\chi(6)$을 구하라.
2. 그 항목의 (1)의 왼쪽을 $x = 6$에서 항마다 계산해 합이 $1$인지 확인하라.
3. 그 항목의 (3)이 $|M_\chi(6)|$에 주는 한계를 [[dirichlet-l-values-examples|L(1, χ) 의 예]]의 (3)으로 구하고, 1의 값과 견주어라.
:::

:::solution
**1.** [[dirichlet-characters-examples|디리클레 지표의 예]]의 (3)을 $\omega = -1$에 쓰면 $\chi(n)$은 $n$이 법 $5$로 $1, 2, 3, 4, 0$일 때 차례로 $1, -1, -1, 1, 0$이다. 따라서 $\chi(1), \dots, \chi(6)$은 $1, -1, -1, 1, 0, 1$이다. [[mobius-function|뫼비우스 함수]]의 (3)에 의해 $\mu(1) = 1$, $\mu(2) = \mu(3) = \mu(5) = -1$, $\mu(4) = \mu(2^2) = 0$이고, $\gcd(2, 3) = 1$이므로 (2)에 의해 $\mu(6) = \mu(2)\mu(3) = 1$이다. 따라서
$$
\begin{aligned}
M_\chi(6) &= 1 + \frac12 + \frac13 + 0 + 0 + \frac16 \\
&= 2
\end{aligned}
$$
이다.

**2.** $T_\chi$는 [[dirichlet-l-value-at-one|L(1, χ)]]의 것이고, 1의 값으로 $T_\chi(1) = 1$, $T_\chi(2) = \frac12$, $T_\chi(3) = \frac12 - \frac13 = \frac16$, $T_\chi(6) = \frac16 + \frac14 + 0 + \frac16 = \frac{7}{12}$이다(마지막 것은 L(1, χ) 의 예의 (3)에도 있다). $d = 4, 5$의 항은 $\mu(4) = 0$, $\chi(5) = 0$이므로 $0$이다. $T_\chi$는 바닥까지의 합이므로 $T_\chi(6/2) = T_\chi(3)$, $T_\chi(6/3) = T_\chi(2)$, $T_\chi(6/6) = T_\chi(1)$이고, 나머지 네 항은
$$
\begin{gathered}
1 \cdot \frac{7}{12} = \frac{7}{12}, \quad \frac12 \cdot \frac16 = \frac{1}{12}, \\
\frac13 \cdot \frac12 = \frac16, \quad \frac16 \cdot 1 = \frac16
\end{gathered}
$$
이다. 합은 $\frac{7 + 1 + 2 + 2}{12} = 1$이다.

**3.** [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(5) = 4$이다. L(1, χ) 의 예의 (3)에 의해 $L(1, \chi) = \iota(c)$인 실수 $c$가 있고 $c \ge \frac{1}{84} > 0$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|L(1, \chi)| = c \ge \frac{1}{84}$이고 특히 $L(1, \chi) \ne 0$이므로, 지표를 곱한 뫼비우스 합의 (3)에 의해
$$
|M_\chi(6)| \le \frac{1 + 4}{c} \le 5 \cdot 84 = 420
$$
이다. 실제 값은 $2$이므로 이 한계는 크게 여유가 있다. 한계가 큰 것은 $L(1, \chi)$의 아래 어림 $\frac{1}{84}$가 작기 때문이고, 프로그램으로 계산한 $L(1, \chi)$는 약 $0.4304$이다.
:::

:::exercise[켤레 지표의 폰 망골트 합]
$q$가 자연수이고 $\chi \in \mathfrak{X}_q$, $x \ge 1$이라 하자. $S_\chi$는 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 것이다.

1. $S_{\overline{\chi}}(x) = \overline{S_\chi(x)}$임을 보여라.
2. $\chi$가 실수값 디리클레 지표이면 $S_\chi(x)$가 실수인 복소수임을 보여라.
3. $\chi \ne \chi_0$이고 $L(1, \chi) \ne 0$이면, [[von-mangoldt-sum-when-l-value-is-nonzero|L(1, χ) ≠ 0 일 때의 폰 망골트 합]]의 (4)를 $\overline{\chi}$에 쓸 수 있고 그 한계가 $\chi$의 한계와 같음을 보여라.
:::

:::solution
**1.** $N = \lfloor x \rfloor$로 두면 $S_\chi(x) = \sum_{n=1}^{N} \chi(n)\,\iota\bigl(\Lambda(n)/n\bigr)$이다. [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 정의에 의해 모든 정수 $n$에서 $\overline{\chi}(n) = \overline{\chi(n)}$이다. [[complex-conjugate|켤레복소수]]의 (2)와 (4)에 의해
$$
\overline{\chi(n)\,\iota\Bigl(\frac{\Lambda(n)}{n}\Bigr)} = \overline{\chi(n)}\;\iota\Bigl(\frac{\Lambda(n)}{n}\Bigr)
$$
이므로, [[complex-finite-sum|복소수의 유한 합]]의 (5)와 (1)에 의해
$$
\overline{S_\chi(x)} = \sum_{n=1}^{N} \overline{\chi}(n)\,\iota\Bigl(\frac{\Lambda(n)}{n}\Bigr) = S_{\overline{\chi}}(x)
$$
이다.

**2.** [[real-dirichlet-characters|실수값 디리클레 지표]]의 (1)의 (i)⇒(ii)에 의해 $\overline{\chi} = \chi$이다. 1에 의해 $\overline{S_\chi(x)} = S_{\overline{\chi}}(x) = S_\chi(x)$이고, 켤레복소수의 (4)에 의해 $S_\chi(x)$는 실수인 복소수이다.

**3.** [[dirichlet-l-value-at-one|L(1, χ)]]의 (4)에 의해 $\overline{\chi} \ne \chi_0$이고 $L(1, \overline{\chi}) = \overline{L(1, \chi)}$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $|L(1, \overline{\chi})| = |L(1, \chi)|$이고, 이것은 $0$이 아니므로 (같은 항목의 (1)) $L(1, \overline{\chi}) \ne 0$이다. 따라서 $\overline{\chi}$도 L(1, χ) ≠ 0 일 때의 폰 망골트 합의 (4)의 가정을 만족하고, 그 한계 $2\varphi(q)\bigl(1 + \varphi(q)\bigr)/|L(1, \overline{\chi})| + 4\varphi(q)$는 $\chi$의 한계와 같은 수이다. 1과 복소수의 절댓값의 (2)에 의해 $|S_{\overline{\chi}}(x)| = |S_\chi(x)|$이기도 하므로, 두 한계가 같은 것은 놀랍지 않다.
:::

:::exercise[소수의 거듭제곱에서 지표를 곱한 폰 망골트 항등식]
$q$가 자연수이고 $\chi \in \mathfrak{X}_q$, $p$가 소수, $k$가 자연수라 하자. [[twisted-von-mangoldt-identity|지표를 곱한 폰 망골트 항등식]]의 (1)의 마지막 합
$$
\sum_{d \in \operatorname{Div}(p^k)} \mu(d)\chi(d)\,\chi(p^k/d)\ln(p^k/d)
$$
를 그 항목을 쓰지 않고 직접 계산해, 그것이 $\chi(p^k)\Lambda(p^k)$와 같음을 보여라.
:::

:::solution
[[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $\operatorname{Div}(p^k)$의 원소는 $0 \le j \le k$인 정수 $j$의 $p^j$이고 그런 $j$는 하나뿐이다. [[divisor-pairs|약수의 쌍]]의 (1)의 (iii)과 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)으로 합을 $j$에 대한 합으로 옮기면, 항은
$$
\mu(p^j)\chi(p^j)\,\chi(p^{k-j})\ln(p^{k-j})
$$
이다(소수의 거듭제곱과 그 약수의 (1)의 (ii)에 의해 $p^k/p^j = p^{k-j}$). [[mobius-function|뫼비우스 함수]]의 (3)에 의해 $j \ge 2$이면 $\mu(p^j) = 0$이므로 이 항은 $0$이고, 아벨군 값의 유한집합 위의 합의 (7)의 (iii)에 의해 $j = 0, 1$의 두 항만 남는다.

- $j = 0$: $\mu(1) = 1$, $\chi(1) = 1$이고 [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\ln(p^k) = k\ln p$이므로 항은 $\chi(p^k)\,k\ln p$이다.
- $j = 1$: $\mu(p) = -1$이고 같은 이유로 항은 $-\chi(p)\chi(p^{k-1})\,(k - 1)\ln p$이다.

[[dirichlet-character|법 q 의 디리클레 지표]]의 (2)의 (iv)에 의해 $\chi(p)\chi(p^{k-1}) = \chi(p^k)$이므로 두 항의 합은
$$
\chi(p^k)\bigl(k - (k - 1)\bigr)\ln p = \chi(p^k)\ln p
$$
이다. ($k = 1$이면 둘째 항은 $\ln 1 = 0$ 때문에 $0$이고, 이 계산은 그대로 맞는다.) [[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (i)에 의해 $\Lambda(p^k) = \ln p$이므로 합은 $\chi(p^k)\Lambda(p^k)$이다.
:::

:::exercise[법 $8$로 $3$인 소수의 거듭제곱]
실수 $y \ge 1$에 대하여
$$
A(y) = \sum_{\substack{1 \le n \le y \\ n \equiv 3 \pmod 8}} \frac{\Lambda(n)}{n}
$$
이라 하자. $\{n \in \mathbb{N} : n \le y,\ n \equiv 3 \pmod 8\}$ 위의 실수의 합이다.

1. $x \ge 1$에서 $\iota\bigl(4A(x)\bigr) = \sum_{\chi \in \mathfrak{X}_8} \chi(3)\,S_\chi(x)$임을 보여라.
2. $x$와 상관없는 실수 $C$가 있어 모든 $x \ge 1$에서 $4A(x) \ge \ln x - C$임을 보여라.
3. 모든 자연수 $N$에 대하여, $N < n$이고 $n \equiv 3 \pmod 8$인 소수의 거듭제곱 $n$이 있음을 보여라.
:::

:::solution
**1.** [[orthogonality-of-dirichlet-characters|디리클레 지표의 직교 관계]]의 (5)를 $q = 8$, $a = 3$, $X = \{1, \dots, \lfloor x \rfloor\}$, $p(n) = n$, $t(n) = \iota\bigl(\Lambda(n)/n\bigr)$에 쓴다. $\gcd(3, 8) = 1$이다. 왼쪽은 $X_3$ 위의 $\iota\bigl(\Lambda(n)/n\bigr)$의 합이고, $\iota$는 덧셈을 지키므로([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i), (2)의 (ii)) 이것은 $\iota(A(x))$이다. 오른쪽의 안쪽 합은 같은 항목의 (2)의 (i), (iii)에 의해 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 $S_\chi(x)$이다.

[[dirichlet-characters-examples|디리클레 지표의 예]]의 (4)에 의해 $\mathfrak{X}_8$의 네 지표는 모두 실수값이고 $\chi(3)$은 $1$이나 $-1$이므로 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{\chi(3)} = \chi(3)$이다. [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(8) = 8 - 4 = 4$이므로, 양변에 $\iota(4)$를 곱하면
$$
\iota\bigl(4A(x)\bigr) = \sum_{\chi \in \mathfrak{X}_8} \chi(3)\,S_\chi(x)
$$
이다.

**2.** 디리클레 지표의 예의 (4)의 $\chi_{\varepsilon, \varepsilon'}$ 가운데 $\chi_{1, 1} = \chi_0$이고 나머지 셋을 $\chi_1, \chi_2, \chi_3$이라 하자. [[dirichlet-l-values-examples|L(1, χ) 의 예]]의 (6)에 의해 이 셋에서 $L(1, \chi_j) \ne 0$이므로, [[von-mangoldt-sum-when-l-value-is-nonzero|L(1, χ) ≠ 0 일 때의 폰 망골트 합]]의 (4)에 의해
$$
\begin{gathered}
|S_{\chi_j}(x)| \le c_j, \\
c_j = \frac{40}{|L(1, \chi_j)|} + 16
\end{gathered}
$$
이다($2 \cdot 4 \cdot 5 = 40$, $4 \cdot 4 = 16$). $c_j$는 $x$와 상관없는 실수이다.

1의 양변의 실수부를 비교한다. [[complex-finite-sum|복소수의 유한 합]]의 (1)과 [[complex-field|복소수체]]의 (2)의 (ii)에 의해
$$
\begin{aligned}
4A(x) &= \operatorname{Re} S_{\chi_0}(x) \\
&\quad + \sum_{j=1}^{3} \chi_j(3)\operatorname{Re} S_{\chi_j}(x)
\end{aligned}
$$
이다(실수인 복소수 $\chi_j(3)$은 실수 $\pm 1$로 읽는다). [[modulus-of-complex-number|복소수의 절댓값]]의 (6)에 의해 $\chi_j(3)\operatorname{Re} S_{\chi_j}(x) \ge -|S_{\chi_j}(x)| \ge -c_j$이고, 주 지표의 폰 망골트 합의 (3)의 (i)에 의해 $\operatorname{Re} S_{\chi_0}(x) \ge \ln x - 2 - \ln 8$이다. 따라서
$$
C = 2 + \ln 8 + c_1 + c_2 + c_3
$$
으로 두면 $4A(x) \ge \ln x - C$이다.

**3.** $N$이 자연수라 하자. $A(N)$은 정해진 실수이다. [[laws-of-logarithm|로그의 성질]]의 (5)에 의해 양의 실수 $K'$이 있어 $K' < x$이면 $4A(N) + C < \ln x$이다. $x$를 $K'$와 $N$보다 큰 실수로 잡으면 2에 의해
$$
4A(x) \ge \ln x - C > 4A(N)
$$
이고 $A(x) > A(N)$이다. $x > N$이므로 $\lfloor x \rfloor \ge N$이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)로 $A(x)$를 $n \le N$인 항과 $N < n \le x$인 항으로 나누면 $A(x) - A(N)$은 $N < n \le x$, $n \equiv 3 \pmod 8$인 $n$의 $\Lambda(n)/n$의 합이다. 이것이 양수이므로 그런 $n$ 가운데 $\Lambda(n) > 0$인 것이 있다(모든 항이 $0$이면 같은 항목의 (4)의 (iv)에 의해 합이 $0$이다). [[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (ii)에 의해 이 $n$은 소수의 거듭제곱이다.

이 풀이는 소수의 거듭제곱까지만 말한다. 지수가 $2$ 이상인 거듭제곱을 떼어 소수에 이르는 것은 7단원의 몫이다.
:::

:::exercise[로그를 제곱하면 $x$에 따라 달라지는 합]
[[twisted-von-mangoldt-identity|지표를 곱한 폰 망골트 항등식]]의 (3)에 의해 $n \ge 2$이면 $\sum_{d \mid n} \mu(d)\ln(x/d)$는 $x$와 상관없이 $\Lambda(n)$이다. 양의 실수 $x$에서
$$
G_n(x) = \sum_{d \mid n} \mu(d)\Bigl(\ln\frac{x}{d}\Bigr)^2
$$
으로 두자.

1. $G_2(x) = 2\ln 2 \ln x - (\ln 2)^2$임을 보여라.
2. $G_2(1) \ne G_2(2)$임을 보여, $\ln$을 그 제곱으로 바꾸면 (3)과 같은 성질이 깨진다는 것을 확인하라.
:::

:::solution
**1.** [[divisor-pairs|약수의 쌍]]의 (1)의 (ii)에 의해 $\operatorname{Div}(2) = \{1, 2\}$이고, [[mobius-function|뫼비우스 함수]]의 (3)에 의해 $\mu(1) = 1$, $\mu(2) = -1$이다. $u = \ln x$, $v = \ln 2$로 두면 [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $\ln(x/1) = u$, $\ln(x/2) = u - v$이므로
$$
G_2(x) = u^2 - (u - v)^2 = 2uv - v^2
$$
이다. 곧 $G_2(x) = 2\ln 2\ln x - (\ln 2)^2$이다.

**2.** [[natural-logarithm|자연로그]]의 (1)에 의해 $\ln 1 = 0$이므로 $G_2(1) = -(\ln 2)^2$이고, $G_2(2) = 2(\ln 2)^2 - (\ln 2)^2 = (\ln 2)^2$이다. 자연로그의 (3)에 의해 $1 < 2$이면 $0 = \ln 1 < \ln 2$이므로 $(\ln 2)^2 > 0$이고 $G_2(1) < 0 < G_2(2)$이다. 따라서 $G_2$는 $x$에 따라 달라진다.

(3)에서 $x$가 사라지는 것은 $\ln(x/d) = \ln x - \ln d$에서 $\ln x$의 몫이 $\sum_{d \mid n} \mu(d) = 0$($n \ge 2$, 뫼비우스 함수의 (1))으로 지워지기 때문이다. 제곱하면 $\ln x$와 $\ln d$를 곱한 항 $-2\ln x \sum_{d \mid n} \mu(d)\ln d$가 생기고, 이것은 $n = 2$에서 $2\ln 2\ln x$로 지워지지 않는다.
:::
