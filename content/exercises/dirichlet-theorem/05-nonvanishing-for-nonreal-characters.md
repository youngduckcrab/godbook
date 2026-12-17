---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-17
---

:::exercise[법 3, x = 12 에서 두 잉여류]
$q = 3$, $x = 12$로 두고, $\gcd(a, 3) = 1$인 정수 $a$에 대하여 [[von-mangoldt-sum-over-a-residue-class|한 잉여류 위의 폰 망골트 합]]의 한 잉여류 위의 합을 이 문제에서
$$
V_a = \sum_{\substack{1 \le n \le 12 \\ n \equiv a \pmod 3}} \frac{\Lambda(n)}{n}
$$
로 쓰자. $\chi$는 법 $3$의 주 지표가 아닌 지표이다.

1. $V_1$과 $V_2$를 $\ln 2$, $\ln 5$, $\ln 7$, $\ln 11$로 나타내라.
2. $S_{\chi_0}(12)$와 $S_\chi(12)$를 구하고, $a = 1$과 $a = 2$에서 위 항목의 (1)의 두 쪽이 같음을 확인하라.
3. $V_1 + V_2$와 $\operatorname{Re} S_{\chi_0}(12)$를 비교하고, $\sum_{n=1}^{12} \Lambda(n)/n$과의 차가 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 (2)의 범위에 드는지 확인하라.
:::

:::solution
**1.** [[von-mangoldt-function|폰 망골트 함수]]의 정의와 (1)의 (i), (iii)에 의해 $12$ 이하에서 $\Lambda(n) \ne 0$인 $n$은 소수의 거듭제곱 $2, 3, 4, 5, 7, 8, 9, 11$이고
$$
\begin{gathered}
\Lambda(2) = \Lambda(4) = \Lambda(8) = \ln 2, \\
\Lambda(3) = \Lambda(9) = \ln 3, \quad \Lambda(5) = \ln 5, \\
\Lambda(7) = \ln 7, \quad \Lambda(11) = \ln 11
\end{gathered}
$$
이며, $n = 1, 6, 10, 12$에서 $\Lambda(n) = 0$이다. $1 \le n \le 12$이고 $n \equiv 1 \pmod 3$인 $n$은 $1, 4, 7, 10$이고, $n \equiv 2 \pmod 3$인 $n$은 $2, 5, 8, 11$이다([[congruence-modulo-n|합동]]의 정의로 $n - a$가 $3$의 배수인지 본다). 따라서
$$
\begin{aligned}
V_1 &= \frac{\ln 2}{4} + \frac{\ln 7}{7}, \\
V_2 &= \frac{\ln 2}{2} + \frac{\ln 5}{5} + \frac{\ln 2}{8} + \frac{\ln 11}{11} \\
&= \frac58 \ln 2 + \frac{\ln 5}{5} + \frac{\ln 11}{11}
\end{aligned}
$$
이다.

**2.** [[dirichlet-characters-examples|디리클레 지표의 예]]의 (1)에 의해 $\chi(n)$은 $n$이 법 $3$으로 $1$이면 $1$, $2$이면 $-1$, $0$이면 $0$이고, [[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 $\chi_0(n)$은 $3 \nmid n$이면 $1$, $3 \mid n$이면 $0$이다. $\Lambda(n) \ne 0$인 $n$만 남기면 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 $S_\chi$의 정의에 의해
$$
\begin{aligned}
S_{\chi_0}(12) &= \frac{\ln 2}{2} + \frac{\ln 2}{4} + \frac{\ln 5}{5} \\
&\quad + \frac{\ln 7}{7} + \frac{\ln 2}{8} + \frac{\ln 11}{11} \\
&= \frac78 \ln 2 + \frac{\ln 5}{5} \\
&\quad + \frac{\ln 7}{7} + \frac{\ln 11}{11}, \\
S_\chi(12) &= -\frac{\ln 2}{2} + \frac{\ln 2}{4} - \frac{\ln 5}{5} \\
&\quad + \frac{\ln 7}{7} - \frac{\ln 2}{8} - \frac{\ln 11}{11} \\
&= -\frac38 \ln 2 - \frac{\ln 5}{5} \\
&\quad + \frac{\ln 7}{7} - \frac{\ln 11}{11}
\end{aligned}
$$
이다(둘 다 실수를 $\iota$로 옮긴 것이다). $\varphi(3) = 2$이고 $\mathfrak{X}_3 = \{\chi_0, \chi\}$이다. $\overline{\chi_0(1)} = \overline{\chi(1)} = 1$이고 $\overline{\chi_0(2)} = 1$, $\overline{\chi(2)} = -1$이다.

*$a = 1$.* (1)의 오른쪽은
$$
\begin{aligned}
&S_{\chi_0}(12) + S_\chi(12) \\
&\quad = \frac48 \ln 2 + \frac{2\ln 7}{7} \\
&\quad = 2\Bigl(\frac{\ln 2}{4} + \frac{\ln 7}{7}\Bigr) = 2V_1
\end{aligned}
$$
이다.

*$a = 2$.* (1)의 오른쪽은
$$
\begin{aligned}
&S_{\chi_0}(12) - S_\chi(12) \\
&\quad = \frac{10}{8} \ln 2 + \frac{2\ln 5}{5} + \frac{2\ln 11}{11} \\
&\quad = 2V_2
\end{aligned}
$$
이다. 두 경우 모두 (1)의 왼쪽 $\varphi(3) V_a = 2V_a$와 같다.

**3.** 1의 두 식을 더하면
$$
\begin{aligned}
V_1 + V_2 &= \frac78 \ln 2 + \frac{\ln 5}{5} \\
&\quad + \frac{\ln 7}{7} + \frac{\ln 11}{11} \\
&= \operatorname{Re} S_{\chi_0}(12)
\end{aligned}
$$
이다. 한편 $\sum_{n=1}^{12} \Lambda(n)/n$에는 여기에 $n = 3, 9$의 항 $\ln 3/3 + \ln 3/9 = \tfrac49 \ln 3$이 더해진다. 이 차는 $12$ 이하에서 $\gcd(n, 3) \ne 1$인 $n$ 위의 합이고, $0 \le \tfrac49 \ln 3 \le \ln 3$이므로([[natural-logarithm|자연로그]]의 (3)에 의해 $\ln 3 > 0$) 주 지표의 폰 망골트 합의 (2)의 범위 $[0, \ln q] = [0, \ln 3]$에 든다.
:::

:::exercise[켤레 지표로 짝짓기]
$q$는 자연수, $a$는 $\gcd(a, q) = 1$인 정수, $x$는 실수이다.

1. 모든 $\chi \in \mathfrak{X}_q$에서 $S_{\overline{\chi}}(x) = \overline{S_\chi(x)}$임을 보여라.
2. [[von-mangoldt-sum-over-a-residue-class|한 잉여류 위의 폰 망골트 합]]의 (1)의 왼쪽을 쓰지 않고, 그 오른쪽
   $$
   \sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)}\, S_\chi(x)
   $$
   가 실수인 복소수임을 보여라. ($x \ge 1$이 아니어도 된다.)
:::

:::solution
**1.** $x < 1$이면 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 정의에 의해 두 쪽이 모두 $0$이고 $\overline{0} = 0$이다. $x \ge 1$이면 $N = \lfloor x \rfloor$로 두고, 실수 $\Lambda(n)/n$을 $\iota$로 옮긴 것을 같은 글자로 쓴다. [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{\Lambda(n)/n} = \Lambda(n)/n$이고, (2)에 의해
$$
\overline{\chi(n)\,\Lambda(n)/n} = \overline{\chi(n)}\;\Lambda(n)/n
$$
이다. [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 점마다 켤레의 정의로 $\overline{\chi}(n) = \overline{\chi(n)}$이므로, [[complex-finite-sum|복소수의 유한 합]]의 (5)에 의해
$$
\begin{aligned}
\overline{S_\chi(x)} &= \sum_{n=1}^{N} \overline{\chi(n)\,\Lambda(n)/n} \\
&= \sum_{n=1}^{N} \overline{\chi}(n)\,\Lambda(n)/n = S_{\overline{\chi}}(x)
\end{aligned}
$$
이다. 디리클레 지표의 곱과 켤레의 (1)에 의해 $\overline{\chi} \in \mathfrak{X}_q$이므로 오른쪽의 $S_{\overline{\chi}}$가 정해진다.

**2.** $\chi \in \mathfrak{X}_q$에서의 값이 $\overline{\chi(a)}\, S_\chi(x)$인 함수를 $F : \mathfrak{X}_q \to \mathbb{C}$로 두고, 그 합을 $W$라 하자. 1과 켤레복소수의 (1), (2)에 의해
$$
\begin{aligned}
F(\overline{\chi}) &= \overline{\overline{\chi}(a)}\; S_{\overline{\chi}}(x) = \chi(a)\,\overline{S_\chi(x)} \\
&= \overline{\overline{\chi(a)}\, S_\chi(x)} = \overline{F(\chi)}
\end{aligned}
$$
이다. 디리클레 지표의 곱과 켤레의 (4)(켤레는 전단사)에 의해 $W = \sum_{\chi \in \mathfrak{X}_q} F(\overline{\chi}) = \sum_{\chi \in \mathfrak{X}_q} \overline{F(\chi)}$이다. 켤레복소수의 (6)에 의해 켤레를 취하는 함수는 환 동형사상이므로 덧셈군 $(\mathbb{C}, +)$의 [[group-homomorphism|군 준동형]]이고, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)에 의해 $\sum_{\chi} \overline{F(\chi)} = \overline{W}$이다. 따라서 $W = \overline{W}$이고, 켤레복소수의 (4)에 의해 $W$는 실수인 복소수이다.

지표 하나의 항 $F(\chi)$는 실수가 아닐 수 있지만, $\chi$와 $\overline{\chi}$의 항이 서로 켤레라서 합이 실수가 된다. $\overline{\chi} = \chi$인 지표(실수값 디리클레 지표)에서는 $F(\chi) = \overline{F(\chi)}$ 자체가 실수이다.
:::

:::exercise[잉여류 합을 모두 더하면]
$q$는 자연수이고 $x$는 $x \ge 1$인 실수이다. $a \in P_q$([[euler-phi-function|오일러 피 함수]]의 $P_q$)마다
$$
V_a(x) = \sum_{\substack{1 \le n \le x \\ n \equiv a \pmod q}} \frac{\Lambda(n)}{n}
$$
로 쓰자.

1. [[von-mangoldt-sum-over-a-residue-class|한 잉여류 위의 폰 망골트 합]]의 (1)을 써서
   $$
   \sum_{a \in P_q} V_a(x) = \operatorname{Re} S_{\chi_0}(x)
   $$
   임을 보여라.
2. $V_a(x) \ge \dfrac{\ln x - 2 - \ln q}{\varphi(q)}$인 $a \in P_q$가 있음을 보여라.
:::

:::solution
**1.** 먼저 $\chi \in \mathfrak{X}_q$이면
$$
\sum_{a \in P_q} \overline{\chi(a)} = \begin{cases} \iota(\varphi(q)) & (\chi = \chi_0), \\ 0 & (\chi \ne \chi_0) \end{cases}
$$
임을 보이자. $1 \le n \le q$인 정수 $n$이 $P_q$에 들지 않으면 $\gcd(n, q) \ne 1$이므로 [[dirichlet-character|법 q 의 디리클레 지표]]의 (2)의 (iii)에 의해 $\chi(n) = 0$이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (iii)과 (2)의 (i)에 의해
$$
\sum_{a \in P_q} \chi(a) = \sum_{n=1}^{q} \chi(n)
$$
이고, [[orthogonality-of-dirichlet-characters|디리클레 지표의 직교 관계]]의 (1)을 $M = 0$에 쓰면 오른쪽은 $\chi = \chi_0$이면 $\iota(\varphi(q))$, 아니면 $0$이다. 켤레를 취하는 함수는 덧셈군의 준동형이므로([[complex-conjugate|켤레복소수]]의 (6)) 같은 항목의 (5)의 (i)에 의해 $\sum_{a} \overline{\chi(a)}$는 이 수의 켤레이고, 켤레복소수의 (4)에 의해 $\iota(\varphi(q))$와 $0$의 켤레는 자기 자신이다.

이제 $a \in P_q$마다 한 잉여류 위의 폰 망골트 합의 (1)에 의해 $\iota\bigl(\varphi(q) V_a(x)\bigr) = \sum_{\chi} \overline{\chi(a)}\, S_\chi(x)$이다. 이 등식을 $a \in P_q$에 대하여 더하고, 왼쪽은 $\iota$가 덧셈군의 준동형이라는 것([[complex-field|복소수체]]의 (2))과 위 항목의 (5)의 (i)로, 오른쪽은 (9)(곱집합 위의 합과 반복 합)로 합의 순서를 바꾸고 (6)의 (i)로 $S_\chi(x)$를 밖으로 꺼내면
$$
\begin{aligned}
&\iota\Bigl(\varphi(q) \sum_{a \in P_q} V_a(x)\Bigr) \\
&\quad = \sum_{\chi \in \mathfrak{X}_q} \Bigl(\sum_{a \in P_q} \overline{\chi(a)}\Bigr) S_\chi(x) \\
&\quad = \iota(\varphi(q))\, S_{\chi_0}(x)
\end{aligned}
$$
이다. 마지막 등호는 위에서 보인 것과 (4)의 (iv)(한 항만 남는 합)이다. [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 (3)에 의해 $S_{\chi_0}(x) = \iota\bigl(\operatorname{Re} S_{\chi_0}(x)\bigr)$이므로 오른쪽은 $\iota\bigl(\varphi(q) \operatorname{Re} S_{\chi_0}(x)\bigr)$이다. $\iota$는 단사이고 $\varphi(q) \ne 0$이므로 $\sum_{a \in P_q} V_a(x) = \operatorname{Re} S_{\chi_0}(x)$이다.

**2.** $c = \operatorname{Re} S_{\chi_0}(x) / \varphi(q)$로 두자. 모든 $a \in P_q$에서 $V_a(x) < c$라고 가정하자. 오일러 피 함수의 (2)에 의해 $1 \in P_q$이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)와 (1)의 (iii), (4)의 (ii), (iv)에 의해
$$
\begin{aligned}
\sum_{a \in P_q} V_a(x) &= V_1(x) + \sum_{a \in P_q - \{1\}} V_a(x) \\
&< c + (\varphi(q) - 1)\, c \\
&= \varphi(q)\, c
\end{aligned}
$$
이다($|P_q - \{1\}| = \varphi(q) - 1$). 이것은 1의 $\sum_a V_a(x) = \varphi(q) c$와 어긋난다. 따라서 $V_a(x) \ge c$인 $a \in P_q$가 있다. 주 지표의 폰 망골트 합의 (3)의 (i)에 의해 $\operatorname{Re} S_{\chi_0}(x) \ge \ln x - 2 - \ln q$이므로, 양수 $\varphi(q)$로 나누면 그 $a$에서
$$
V_a(x) \ge c \ge \frac{\ln x - 2 - \ln q}{\varphi(q)}
$$
이다.

이 $a$는 $x$마다 달라질 수 있으므로, 2만으로는 어느 한 잉여류의 합이 커진다고 말할 수 없다. 그것을 말하려면 주 지표가 아닌 지표의 항을 따로 어림해야 하고, 그 일을 이 강의의 $L(1, \chi) \ne 0$이 한다.
:::

:::exercise[법 11 의 실수값 지표]
$\psi$를 법 $11$의 주 지표가 아닌 실수값 디리클레 지표라 하자.

1. $2^k$($k = 0, 1, \dots, 9$)를 $11$로 나눈 나머지를 구하고, $\psi(2) = -1$임을 보여라. 이것으로 $\psi(1), \psi(2), \dots, \psi(11)$을 모두 구하라.
2. $T_\psi(11) = \dfrac{2167}{2520}$임을 보이고, $L(1, \psi) \ne 0$임을 보여라. $y = 10$에서는 [[dirichlet-l-value-at-one|L(1, χ)]]의 (5)의 조건이 성립하지 않음도 확인하라.
3. 실수값이 아닌 지표의 $L(1, \chi)$를 하나도 계산하지 않고, $Z_{11}$이 공집합임을 보여라.
:::

:::solution
**1.** $2^0 = 1$에서 시작해 차례로 $2$를 곱하고 $11$의 배수를 빼면 나머지는
$$
1, 2, 4, 8, 5, 10, 9, 7, 3, 6
$$
이다($16 - 11 = 5$, $20 - 11 = 9$, $18 - 11 = 7$, $14 - 11 = 3$). 곧 $k = 0, \dots, 9$에서 $2^k$은 이 수와 법 $11$로 합동이고([[congruence-modulo-n|합동]]), 이 열에는 $1$부터 $10$까지가 한 번씩 나온다.

$\gcd(2, 11) = 1$이므로 [[dirichlet-character|법 q 의 디리클레 지표]]의 (2)의 (iii)에 의해 $\psi(2) \ne 0$이고, [[real-dirichlet-characters|실수값 디리클레 지표]]의 (1)의 (iv)에 의해 $\psi(2)$는 $1$이나 $-1$이다. $\psi(2) = 1$이라 하자. (2)의 (iv)를 거듭 쓰면 $\psi(2^k) = \psi(2)^k = 1$이고, (2)의 (ii)에 의해 $1 \le n \le 10$인 모든 $n$에서 $\psi(n) = 1$이다. $\gcd(n, 11) = 1$인 정수 $n$을 $11$로 나눈 나머지 $r$은 $0$이 아니므로($r = 0$이면 $11 \mid n$이라 $\gcd(n, 11) = 11$이다) $1 \le r \le 10$이고 $\psi(n) = \psi(r) = 1 = \chi_0(n)$이다. $\gcd(n, 11) \ne 1$이면 $\psi(n) = 0 = \chi_0(n)$이다(디리클레 지표의 (2)의 (iii), (4)). 그러면 $\psi = \chi_0$이 되어 가정과 어긋난다. 따라서 $\psi(2) = -1$이고 $\psi(2^k) = (-1)^k$이다. 위의 나머지 열과 (2)의 (ii)로
$$
\begin{aligned}
&\psi(1) = \psi(3) = \psi(4) = 1, \\
&\psi(5) = \psi(9) = 1, \\
&\psi(2) = \psi(6) = \psi(7) = -1, \\
&\psi(8) = \psi(10) = -1, \quad \psi(11) = 0
\end{aligned}
$$
이다. 예를 들어 $3 \equiv 2^8$이므로 $\psi(3) = (-1)^8 = 1$이고, $11 \equiv 0$이므로 디리클레 지표의 (4)에 의해 $\psi(11) = 0$이다.

**2.** 1의 표로
$$
\begin{aligned}
T_\psi(11) &= 1 - \frac12 + \frac13 + \frac14 + \frac15 - \frac16 \\
&\quad - \frac17 - \frac18 + \frac19 - \frac{1}{10} + 0
\end{aligned}
$$
이다. 공통분모 $2520$으로 쓰면 분자는
$$
\begin{aligned}
&2520 - 1260 + 840 + 630 + 504 \\
&\quad - 420 - 360 - 315 + 280 - 252 \\
&\quad = 2167
\end{aligned}
$$
이므로 $T_\psi(11) = 2167/2520$이다(실수를 $\iota$로 옮긴 것). $\varphi(11) = 10$([[euler-phi-function|오일러 피 함수]]의 (4))이고 $\lfloor 11 \rfloor + 1 = 12$이므로 [[dirichlet-l-value-at-one|L(1, χ)]]의 (5)의 오른쪽은 $10/12 = 2100/2520$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|T_\psi(11)| = 2167/2520 > 2100/2520$이므로 (5)에 의해 $L(1, \psi) \ne 0$이다.

$y = 10$에서는 $\psi(11)$의 항이 없을 뿐이고 $\psi(11) = 0$이므로 $T_\psi(10) = 2167/2520$이다. 그런데 오른쪽은 $10/11$이고 $2167 \cdot 11 = 23837 < 25200 = 10 \cdot 2520$이므로 $2167/2520 < 10/11$이다. $y = 10$에서는 (5)의 조건이 성립하지 않는다.

**3.** $\psi$는 주 지표가 아닌 아무 실수값 지표였으므로, 2에 의해 주 지표가 아닌 법 $11$의 모든 실수값 디리클레 지표 $\chi$에서 $L(1, \chi) \ne 0$이다. [[nonvanishing-for-nonreal-characters|실수값이 아닌 지표의 L(1, χ) 는 0 이 아니다]]의 (3)에 의해 $Z_{11}$은 공집합이다. 실수값이 아닌 지표는 같은 항목의 (1)이 맡으므로 따로 계산할 필요가 없다.
:::

:::exercise[법 4, x = 3 에서 버릴 수 없는 항]
$q = 4$, $x = 3$이고 $\chi$는 법 $4$의 주 지표가 아닌 지표이다. $a = 1, 3$에서
$$
V_a = \sum_{\substack{1 \le n \le 3 \\ n \equiv a \pmod 4}} \frac{\Lambda(n)}{n}
$$
로 쓰자.

1. $S_{\chi_0}(3)$, $S_\chi(3)$, $V_1$, $V_3$을 구하라.
2. [[von-mangoldt-sum-over-a-residue-class|한 잉여류 위의 폰 망골트 합]]의 (2)에서 주 지표가 아닌 지표의 항을 버린 식 $\varphi(q) V_a = \operatorname{Re} S_{\chi_0}(x)$는 $a = 1$에서도 $a = 3$에서도 성립하지 않음을 보여라. 버린 항의 부호도 밝혀라.
:::

:::solution
**1.** [[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (i)에 의해 $\Lambda(1) = 0$, $\Lambda(2) = \ln 2$, $\Lambda(3) = \ln 3$이다. [[dirichlet-characters-examples|디리클레 지표의 예]]의 (2)에 의해 $\chi(1) = 1$, $\chi(2) = 0$, $\chi(3) = -1$이고, 주 지표는 $\chi_0(1) = \chi_0(3) = 1$, $\chi_0(2) = 0$이다([[dirichlet-character|법 q 의 디리클레 지표]]의 (4)). 따라서
$$
S_{\chi_0}(3) = \frac{\ln 3}{3}, \qquad S_\chi(3) = -\frac{\ln 3}{3}
$$
이다. $3$ 이하에서 $n \equiv 1 \pmod 4$인 것은 $n = 1$뿐이고 $n \equiv 3 \pmod 4$인 것은 $n = 3$뿐이므로 $V_1 = \Lambda(1) = 0$, $V_3 = \ln 3/3$이다.

**2.** $\varphi(4) = 2$이고 $\operatorname{Re} S_{\chi_0}(3) = \ln 3/3$이다. [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln 3 > 0$이다.

*$a = 1$.* $\varphi(4) V_1 = 0 < \ln 3/3$이므로 버린 식은 성립하지 않는다. 버린 항은 $\operatorname{Re}\bigl(\overline{\chi(1)}\, S_\chi(3)\bigr) = -\ln 3/3 < 0$이고, 실제로 $\ln 3/3 + (-\ln 3/3) = 0 = 2V_1$이다.

*$a = 3$.* $\varphi(4) V_3 = 2\ln 3/3 > \ln 3/3$이므로 버린 식은 이번에는 반대 방향으로 성립하지 않는다. 버린 항은 $\overline{\chi(3)} = -1$이므로 $\operatorname{Re}\bigl(-S_\chi(3)\bigr) = \ln 3/3 > 0$이고, $\ln 3/3 + \ln 3/3 = 2V_3$이다.

같은 $S_\chi(3)$이 $\overline{\chi(a)}$를 곱해 어떤 잉여류에서는 빼고 어떤 잉여류에서는 더해진다. 그래서 잉여류마다의 합을 주 지표의 항만으로 어림할 수는 없고, 주 지표가 아닌 지표의 $S_\chi(x)$를 위아래로 어림해야 한다. 이 강의는 그 어림을 $L(1, \chi) \ne 0$에서 얻는다.
:::
