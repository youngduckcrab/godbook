---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-17
---

:::exercise[법 $9$의 디리클레 지표 여섯]
1. $1 \le n \le 9$인 정수 $n$ 가운데 $\gcd(n, 9) = 1$인 것은 $1, 2, 4, 5, 7, 8$임을 보이고, $k = 1, \dots, 6$에서 $2^k$를 $9$로 나눈 나머지를 구하라.
2. $\chi \in \mathfrak{X}_9$이고 $\zeta = \chi(2)$라 하자. $\zeta^6 = 1$임을 보이고, $\chi(1), \dots, \chi(9)$를 $\zeta$로 나타내라.
3. $\zeta^6 = 1$인 모든 복소수 $\zeta$마다 $\chi(2) = \zeta$인 $\chi \in \mathfrak{X}_9$가 정확히 하나 있음을 보여라.
4. $\mathfrak{X}_9$의 원소 가운데 실수값 디리클레 지표는 몇 개인가? $\chi(2) = -1$인 것은 [[dirichlet-characters-examples|디리클레 지표의 예]]의 (1)의 법 $3$의 지표와 같은 함수 $\mathbb{Z} \to \mathbb{C}$임을 보여라.
:::

:::solution
**1.** $9 = 3 \cdot 3$이고 $3$은 [[prime-number|소수]]이므로 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (1)에 의해 $\gcd(n, 9) = 1$인 것은 정확히 $3 \nmid n$일 때이다. $1 \le n \le 9$에서 $3$의 배수는 $3, 6, 9$이므로 나머지 $1, 2, 4, 5, 7, 8$이 답이다. 그 (3)에 의해 $\varphi(9) = 9 - 3 = 6$이다.

$2^1, \dots, 2^6$은 $2, 4, 8, 16, 32, 64$이고 $16 = 9 + 7$, $32 = 27 + 5$, $64 = 63 + 1$이므로 $9$로 나눈 나머지는 차례로
$$
2, \quad 4, \quad 8, \quad 7, \quad 5, \quad 1
$$
이다.

**2.** [[dirichlet-character|법 q 의 디리클레 지표]]의 (3)에 의해 $\gcd(2, 9) = 1$이므로 $\zeta^{\varphi(9)} = \zeta^6 = 1$이다. 그 (2)의 (iv)를 거듭 쓰면 자연수 $k$에서 $\chi(2^k) = \zeta^k$이고(정수의 거듭제곱 $2^{k+1} = 2^k \cdot 2$, [[congruence-arithmetic|합동의 계산]]), (2)의 (ii)에 의해 $\chi$의 값은 $9$로 나눈 나머지만으로 정해진다. 1의 표에서
$$
\begin{gathered}
\chi(1) = \zeta^6 = 1, \quad \chi(2) = \zeta, \\
\chi(4) = \zeta^2, \quad \chi(8) = \zeta^3, \\
\chi(7) = \zeta^4, \quad \chi(5) = \zeta^5
\end{gathered}
$$
이고, (2)의 (iii)에 의해 $\chi(3) = \chi(6) = \chi(9) = 0$이다.

**3.** [[power-in-a-group|군의 거듭제곱]]의 (8)에 의해 $U(9)$에서 $[2]^k = [2^k]$이므로 1에 의해 $[2]^1, \dots, [2]^6$은 $[2], [4], [8], [7], [5], [1]$이다. 1과 [[group-of-units-modulo-n|법 n 의 단원군]]의 (1)에 의해 이 여섯은 $U(9)$의 원소 전체이므로 $U(9) = \langle [2] \rangle$이고 $|U(9)| = 6$이다. $\zeta^6 = 1$이면 $\zeta \in \mu_6$이므로([[roots-of-unity|1 의 거듭제곱근]]) [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (i)을 $G = U(9)$, $a = [2]$, $n = 6$에 쓰면 $\lambda([2]) = \zeta$인 $U(9)$의 1차원 지표 $\lambda$가 정확히 하나 있다. 그러면 $\chi_\lambda(2) = \lambda([2]) = \zeta$이다.

거꾸로 $\chi, \chi' \in \mathfrak{X}_9$에서 $\chi(2) = \chi'(2)$이면 2에 의해 $1, \dots, 9$에서 두 함수의 값이 같고, 디리클레 지표의 (2)의 (ii)에 의해 모든 정수에서 같다. 따라서 $\chi(2) = \zeta$인 지표는 하나뿐이다.

**4.** [[real-dirichlet-characters|실수값 디리클레 지표]]의 (1)에 의해 $\chi$가 실수값인 것은 정확히 모든 값이 $-1$, $0$, $1$ 가운데 하나일 때이다. $\zeta = \pm 1$이면 2의 값이 모두 $\pm 1$이나 $0$이므로 $\chi$는 실수값이고, 거꾸로 실수값이면 $\zeta = \chi(2)$가 $\pm 1$이다($\gcd(2, 9) = 1$이라 $\chi(2) \ne 0$). 1 의 거듭제곱근의 (5)의 $\mu_2 = \{1, -1\}$의 두 원소는 $\mu_6$에 들므로 실수값 디리클레 지표는 $2$개이고, 3에 의해 나머지 $4$개는 실수값이 아니다.

$\zeta = -1$이면 2에 의해 $n = 1, 2, 4, 5, 7, 8$에서의 값은 $1, -1, 1, -1, 1, -1$이고 $3, 6, 9$에서 $0$이다. 법 $3$의 지표 $\psi$는 $n$이 법 $3$으로 $1$이면 $1$, $2$이면 $-1$, $0$이면 $0$이다. $1, 4, 7$은 법 $3$으로 $1$, $2, 5, 8$은 $2$, $3, 6, 9$는 $0$이므로 $1 \le n \le 9$에서 $\chi(n) = \psi(n)$이다. $\psi$는 법 $3$으로 합동인 정수에서 값이 같고 $9$로 합동이면 $3$으로도 합동이므로, 두 함수는 모두 법 $9$로 합동인 정수에서 값이 같다. 따라서 모든 정수에서 $\chi = \psi$이다.
:::

:::exercise[법이 다른 두 지표의 곱]
$q$, $r$이 자연수이고 $\chi \in \mathfrak{X}_q$, $\psi \in \mathfrak{X}_r$이라 하자. 정수 $n$에서의 값이 $\chi(n)\psi(n)$인 함수 $\chi\psi : \mathbb{Z} \to \mathbb{C}$가 법 $qr$의 디리클레 지표임을 보여라.
:::

:::solution
[[dirichlet-character|법 q 의 디리클레 지표]]의 (5)의 네 조건을 법 $qr$로 확인한다. $f = \chi\psi$로 쓴다.

- (i) 디리클레 지표의 (2)의 (i)에 의해 $f(1) = 1 \cdot 1 = 1$이다.
- (ii) $m \equiv n \pmod{qr}$이면 $m - n = qrc$인 정수 $c$가 있으므로 $m - n = q(rc) = r(qc)$이고 $m \equiv n \pmod q$, $m \equiv n \pmod r$이다. 디리클레 지표의 (2)의 (ii)에 의해 $\chi(m) = \chi(n)$, $\psi(m) = \psi(n)$이므로 $f(m) = f(n)$이다.
- (iii) 디리클레 지표의 (2)의 (iv)와 $\mathbb{C}$의 곱셈의 교환·결합법칙에 의해 $f(mn) = \chi(m)\chi(n)\psi(m)\psi(n) = f(m)f(n)$이다.
- (iv) $\gcd(n, qr) \ne 1$이라 하자. [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (1)에 의해 $\gcd(n, q) \ne 1$이거나 $\gcd(n, r) \ne 1$이다. 디리클레 지표의 (2)의 (iii)에 의해 앞의 경우 $\chi(n) = 0$, 뒤의 경우 $\psi(n) = 0$이므로 $f(n) = 0$이다.

따라서 $f \in \mathfrak{X}_{qr}$이다.
:::

:::exercise[법 $12$의 네 지표]
[[dirichlet-characters-examples|디리클레 지표의 예]]의 (2)의 법 $4$의 두 지표와 (1)의 법 $3$의 두 지표를 앞 문제처럼 곱해서 $\mathfrak{X}_{12}$의 원소를 모두 구하라. 각 지표의 $1, 5, 7, 11$에서의 값을 표로 쓰고, 넷 모두 실수값 디리클레 지표임을 보여라.
:::

:::solution
법 $4$의 주 지표를 $\alpha_0$, 주 지표가 아닌 것을 $\alpha$, 법 $3$의 주 지표를 $\beta_0$, 주 지표가 아닌 것을 $\beta$라 하자. 앞 문제에 의해 네 곱 $\alpha_0\beta_0$, $\alpha\beta_0$, $\alpha_0\beta$, $\alpha\beta$는 $\mathfrak{X}_{12}$의 원소이다.

*값.* $1, 5, 7, 11$은 홀수이고 $3$의 배수가 아니므로 [[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 $\alpha_0$, $\beta_0$의 값은 모두 $1$이다. $5 = 4 + 1$, $7 = 4 + 3$, $11 = 8 + 3$이므로 $\alpha$의 값은 $1, 1, -1, -1$이고, $5 = 3 + 2$, $7 = 6 + 1$, $11 = 9 + 2$이므로 $\beta$의 값은 $1, -1, 1, -1$이다. 따라서

| | $1$ | $5$ | $7$ | $11$ |
|---|---|---|---|---|
| $\alpha_0\beta_0$ | $1$ | $1$ | $1$ | $1$ |
| $\alpha\beta_0$ | $1$ | $1$ | $-1$ | $-1$ |
| $\alpha_0\beta$ | $1$ | $-1$ | $1$ | $-1$ |
| $\alpha\beta$ | $1$ | $-1$ | $-1$ | $1$ |

이다. 네 행은 $5$나 $7$에서의 값으로 서로 구별되므로 네 지표는 서로 다르다.

*전부임.* $\gcd(4, 3) = 1$이므로 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)에 의해 $\varphi(12) = \varphi(4)\varphi(3)$이다. [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(4) = 4 - 2 = 2$이고 [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(3) = 2$이므로 $\varphi(12) = 4$이다. 디리클레 지표의 (1)에 의해 $\mathfrak{X}_{12}$의 원소는 $4$개이므로 위의 넷이 전부이다. 첫째 행은 디리클레 지표의 (4)가 말하는 주 지표의 값과 같다.

*실수값.* 정수 $n$을 $12$로 나눈 나머지를 $s$라 하자. $\gcd(n, 12) \ne 1$이면 모든 지표의 값이 $0$이다. $\gcd(n, 12) = 1$이면 $n \equiv s \pmod{12}$이므로 [[coprime-to-modulus|법과 서로소인 수]]의 (1)에 의해 $\gcd(s, 12) = 1$이고, 오일러 피 함수의 곱셈성의 (1)에 의해 $\gcd(s, 4) = \gcd(s, 3) = 1$이며, 소수의 거듭제곱의 오일러 피 함수의 (1)에 의해 $2 \nmid s$, $3 \nmid s$이다. $0 \le s \le 11$이므로 $s$는 $1, 5, 7, 11$ 가운데 하나이고 지표의 값은 표의 $1$이나 $-1$이다. [[real-dirichlet-characters|실수값 디리클레 지표]]의 (1)의 (iv)에 의해 네 지표는 모두 실수값 디리클레 지표이다.
:::

:::exercise[짝 지표에 $n$을 곱한 합]
$q \ge 2$이고 $\chi \in \mathfrak{X}_q$가 $\chi(-1) = 1$을 만족한다고 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\sum_{n=1}^{q-1} n\,\chi(n) \\
   &\quad = \begin{cases} \tfrac12\, q\,\varphi(q) & (\chi = \chi_0), \\ 0 & (\chi \ne \chi_0) \end{cases}
   \end{aligned}
   $$
2. 법 $4$의 주 지표가 아닌 지표에서 왼쪽의 합을 계산해, 1에서 $\chi(-1) = 1$이라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
**1.** $S = \sum_{n=1}^{q-1} n\,\chi(n)$으로 쓴다. $I = \{1, \dots, q - 1\}$로 두면 $n \in I$에서의 값이 $q - n$인 함수는 $I$에서 $I$로의 전단사이고 자기 자신이 역함수이므로, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (i)과 (3)에 의해
$$
S = \sum_{n=1}^{q-1} (q - n)\,\chi(q - n)
$$
이다. $q - n \equiv -n \pmod q$이므로 [[dirichlet-character|법 q 의 디리클레 지표]]의 (2)의 (ii), (iv)에 의해 $\chi(q - n) = \chi(-1)\chi(n) = \chi(n)$이다. 두 식을 더하면 [[complex-finite-sum|복소수의 유한 합]]의 (4)에 의해
$$
2S = \sum_{n=1}^{q-1} q\,\chi(n) = q \sum_{n=1}^{q-1} \chi(n)
$$
이다. $q \ge 2$이므로 디리클레 지표의 (4)와 (2)의 (ii)에 의해 $\chi(q) = \chi(0) = 0$이고, [[orthogonality-of-dirichlet-characters|디리클레 지표의 직교 관계]]의 (1)을 $M = 0$에 쓰면
$$
\begin{aligned}
\sum_{n=1}^{q-1} \chi(n) &= \sum_{n=1}^{q} \chi(n) \\
&= \begin{cases} \varphi(q) & (\chi = \chi_0), \\ 0 & (\chi \ne \chi_0) \end{cases}
\end{aligned}
$$
이다. 따라서 $S$는 $\chi = \chi_0$이면 $\frac12 q\varphi(q)$, 아니면 $0$이다. 주 지표에서는 $\gcd(-1, q) = 1$이므로 $\chi_0(-1) = 1$이 늘 성립한다.

*$q = 2$의 확인.* $\mathfrak{X}_2 = \{\chi_0\}$이고 왼쪽은 $1 \cdot \chi_0(1) = 1$, 오른쪽은 $\frac12 \cdot 2 \cdot 1 = 1$이다.

**2.** 법 $4$의 주 지표가 아닌 지표 $\chi$는 $\chi(1) = 1$, $\chi(2) = 0$, $\chi(3) = -1$이다([[dirichlet-characters-examples|디리클레 지표의 예]]의 (2)). $-1 \equiv 3 \pmod 4$이므로 $\chi(-1) = -1$이고, 1의 가정을 만족하지 않는다. 이때
$$
\sum_{n=1}^{3} n\,\chi(n) = 1 + 0 - 3 = -2 \ne 0
$$
이므로, $\chi \ne \chi_0$인데도 합이 $0$이 아니다.
:::

:::exercise[주 지표가 아닌 지표의 부분합의 절반 어림]
$q$가 자연수이고 $\chi \in \mathfrak{X}_q$, $\chi \ne \chi_0$이라 하자.

1. 모든 자연수 $N$에서 $\bigl|\sum_{n=1}^{N} \chi(n)\bigr| \le \frac12 \varphi(q)$임을 보여라.
2. 법 $8$의 지표 가운데 $3$에서 $1$, $5$에서 $-1$인 것([[dirichlet-characters-examples|디리클레 지표의 예]]의 (4))에서 $N = 1, \dots, 8$의 부분합을 구하고, 1의 한계에 닿는 $N$이 있음을 보여라.
:::

:::solution
**1.** [[division-theorem|나눗셈 정리]]에 의해 $N = mq + s$, $0 \le s < q$인 정수 $m$, $s$가 있다. $mq = N - s > 1 - q > -q$이므로 $m > -1$, 곧 $m \ge 0$이다.

*완전한 묶음.* [[orthogonality-of-dirichlet-characters|디리클레 지표의 직교 관계]]의 (1)에 의해 $0$ 이상인 모든 정수 $M$에서 $\sum_{n=M+1}^{M+q} \chi(n) = 0$이다. $k$에 대한 귀납으로 $0$ 이상인 모든 정수 $k$에서 $\sum_{n=1}^{kq} \chi(n) = 0$이다. $k = 0$이면 빈 합이고, $k$에서 성립하면 [[complex-finite-sum|복소수의 유한 합]]의 (3)에 의해 $\sum_{n=1}^{(k+1)q} \chi(n) = \sum_{n=1}^{kq} \chi(n) + \sum_{n=kq+1}^{kq+q} \chi(n) = 0 + 0$이다. 따라서 같은 (3)에 의해
$$
\sum_{n=1}^{N} \chi(n) = \sum_{n=mq+1}^{mq+s} \chi(n) =: A
$$
이다.

*나머지 조각.* $B = \sum_{n=mq+s+1}^{mq+q} \chi(n)$으로 두면 복소수의 유한 합의 (3)과 직교 관계의 (1)에 의해 $A + B = \sum_{n=mq+1}^{mq+q} \chi(n) = 0$이다.

정수 $n$에서 $e(n)$을 $\gcd(n, q) = 1$이면 $1$, 아니면 $0$인 실수라 하자. [[dirichlet-character|법 q 의 디리클레 지표]]의 (3)과 (2)의 (iii)에 의해 모든 정수 $n$에서 $|\chi(n)| = e(n)$이고, (4)에 의해 $\chi_0(n) = \iota(e(n))$이다. 실수
$$
\begin{gathered}
c_A = \sum_{n=mq+1}^{mq+s} e(n), \\
c_B = \sum_{n=mq+s+1}^{mq+q} e(n)
\end{gathered}
$$
을 두면, 직교 관계의 (1)을 $\chi_0$에 쓰고 복소수의 유한 합의 (3), (6)과 $\iota$의 단사성([[complex-field|복소수체]]의 (2))을 쓰면 $c_A + c_B = \varphi(q)$이다. 복소수의 유한 합의 (7)에 의해
$$
\begin{gathered}
|A| \le \sum_{n=mq+1}^{mq+s} |\chi(n)| = c_A, \\
|B| \le c_B
\end{gathered}
$$
이고, $A = -B$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $|A| = |B|$이다. 두 부등식을 더하면 $2|A| \le c_A + c_B = \varphi(q)$이고 $|A| \le \frac12\varphi(q)$이다.

**2.** 이 지표 $\chi$의 값은 $n$이 법 $8$로 $1, 3, 5, 7$이면 $1, 1, -1, -1$이고 짝수이면 $0$이다. $n = 1, \dots, 8$의 값 $1, 0, 1, 0, -1, 0, -1, 0$을 차례로 더하면 부분합은
$$
1, \quad 1, \quad 2, \quad 2, \quad 1, \quad 1, \quad 0, \quad 0
$$
이다. $\varphi(8) = 8 - 4 = 4$이므로([[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)) 1의 한계는 $2$이고, $N = 3$과 $N = 4$에서 부분합의 절댓값이 $2$로 한계와 같다. 따라서 1의 상수 $\frac12$는 이 지표에서 더 줄일 수 없다.
:::

:::exercise[모든 지표에서 값이 같은 두 정수]
$q$가 자연수이고 $a$, $b$가 정수이며 $\gcd(a, q) = 1$이라 하자.

1. 모든 $\chi \in \mathfrak{X}_q$에서 $\chi(a) = \chi(b)$이면 $a \equiv b \pmod q$임을 보여라.
2. 법 $8$에서 $a = 3$, $b = 5$일 때 $\chi(3) = \chi(5)$인 $\chi \in \mathfrak{X}_8$을 모두 구하라. 지표 몇 개에서만 값이 같으면 1의 결론이 나오지 않음을 보여라.
:::

:::solution
**1.** [[orthogonality-of-dirichlet-characters|디리클레 지표의 직교 관계]]의 (3)을 $n = b$로 쓰자. 가정에 의해 각 항은 $\overline{\chi(a)}\,\chi(b) = \overline{\chi(a)}\,\chi(a)$이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 이것은 $|\chi(a)|^2$이다. [[dirichlet-character|법 q 의 디리클레 지표]]의 (3)에 의해 $\gcd(a, q) = 1$이므로 $|\chi(a)| = 1$이다. 따라서
$$
\sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)}\,\chi(b) = \sum_{\chi \in \mathfrak{X}_q} 1 = \iota(\varphi(q))
$$
이고([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iii)과 디리클레 지표의 (1)), [[euler-phi-function|오일러 피 함수]]의 (2)에 의해 $\varphi(q) \ge 1$이라 이 값은 $0$이 아니다. 직교 관계의 (3)에 의해 $b \equiv a \pmod q$이다.

**2.** [[dirichlet-characters-examples|디리클레 지표의 예]]의 (4)에 의해 $\mathfrak{X}_8$의 지표는 $3$, $5$에서의 값 $\varepsilon$, $\varepsilon' \in \{1, -1\}$로 하나씩 정해진다. $\chi(3) = \chi(5)$인 것은 정확히 $\varepsilon = \varepsilon'$일 때이므로, 주 지표($\varepsilon = \varepsilon' = 1$)와 $\varepsilon = \varepsilon' = -1$인 지표 두 개이다. $\gcd(3, 8) = 1$이고 이 두 지표에서 $3$과 $5$의 값이 같지만 $8 \nmid 5 - 3$이므로 $3 \not\equiv 5 \pmod 8$이다. 1에서는 네 지표 모두에서 값이 같아야 한다.
:::

:::exercise[법 $5$에서 판정의 세 조건]
[[dirichlet-character|법 q 의 디리클레 지표]]의 (5)는 네 조건 (i)–(iv)로 디리클레 지표를 판정한다. $q = 5$에서 다음 세 함수 $\mathbb{Z} \to \mathbb{C}$가 각각 (i)–(iv) 가운데 어느 것을 만족하고 어느 것을 만족하지 않는지 밝혀라.

1. 모든 값이 $0$인 함수 $f_1$.
2. $5 \nmid n$이면 $f_2(n) = \alpha(n)$, $5 \mid n$이면 $f_2(n) = 0$인 함수 $f_2$. 여기서 $\alpha$는 법 $4$의 주 지표가 아닌 지표이다.
3. $n$이 법 $5$로 $1, 2, 3, 4, 0$이면 $f_3(n)$이 차례로 $1, -1, i, -i, 0$인 함수 $f_3$. 이 함수는 $5$와 서로소인 $n$에서 $|f_3(n)| = 1$이고 $\sum_{n=1}^{5} f_3(n) = 0$이다.
:::

:::solution
**1.** $f_1(1) = 0 \ne 1$이므로 (i)이 성립하지 않는다. 값이 모두 $0$이므로 (ii), (iii), (iv)는 성립한다($0 = 0 \cdot 0$).

**2.** [[dirichlet-characters-examples|디리클레 지표의 예]]의 (2)에 의해 $\alpha(1) = 1$이므로 $f_2(1) = 1$이고 (i)이 성립한다. $5$는 [[prime-number|소수]]이다($5 = 2 \cdot 2 + 1 = 3 \cdot 1 + 2 = 4 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2$, $3$, $4$는 $5$를 나누지 않는다). $5 \mid mn$인 것은 정확히 $5 \mid m$이거나 $5 \mid n$일 때이므로([[euclids-lemma|유클리드 보조정리]]의 1) $f_2(mn)$과 $f_2(m)f_2(n)$은 둘 다 $0$이거나, 둘 다 $\alpha(mn) = \alpha(m)\alpha(n)$이다(법 q 의 디리클레 지표의 (2)의 (iv)). 따라서 (iii)이 성립한다. $\gcd(n, 5) \ne 1$이면 $5 \mid n$이므로(소수 $5$의 양의 약수는 $1$과 $5$뿐이다) $f_2(n) = 0$이고 (iv)가 성립한다. 그러나 $1 \equiv 6 \pmod 5$인데 $f_2(1) = 1$이고 $6$은 짝수라 $f_2(6) = \alpha(6) = 0$이므로 (ii)가 성립하지 않는다.

**3.** $f_3(1) = 1$이고, 값을 법 $5$의 나머지로 정했으므로 (ii)가 성립하며, $\gcd(n, 5) \ne 1$이면 $5 \mid n$이라 $f_3(n) = 0$이므로 (iv)가 성립한다. 그러나 $f_3(2)f_3(2) = (-1)(-1) = 1$인데 $2 \cdot 2 = 4$에서 $f_3(4) = -i \ne 1$이므로 (iii)이 성립하지 않는다.

따라서 셋 모두 법 $5$의 디리클레 지표가 아니다. 특히 $f_3$은 주 지표가 아닌 지표처럼 서로소인 곳에서 절댓값이 $1$이고 한 주기의 합이 $0$이지만, 곱셈성이 없어 지표가 아니다. 실제로 지표라면 디리클레 지표의 (2)의 (iv)에 의해 $\chi(4) = \chi(2)^2$이어야 한다.
:::
