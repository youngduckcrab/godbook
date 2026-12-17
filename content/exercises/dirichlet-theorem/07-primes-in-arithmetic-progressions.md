---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-17
---

:::exercise[C(8) 의 위 어림과 한 구간의 소수]
$q = 8$이다. $C(8)$은 [[mertens-first-theorem-in-arithmetic-progressions|등차수열의 메르텐스 제1 정리]]의 상수이다.

1. [[dirichlet-l-values-examples|L(1, χ) 의 예]]의 (5)와 $\pi > 3$, $\ln 2 < 1$을 써서
   $$
   C(8) < \frac{42887}{276}
   $$
   임을 보여라.
2. $\ln M \ge 16 \cdot \dfrac{42887}{276}$인 정수 $M \ge 2$가 있음을 보이고, 그런 $M$과 $a \in \{1, 3, 5, 7\}$마다 $M < p \le M \cdot M$이고 $p \equiv a \pmod 8$인 소수 $p$가 있음을 보여라.
:::

:::solution
**1.** $8$의 양의 약수는 $1, 2, 4, 8$이고 $1 \le a \le 8$인 $a$ 가운데 $8$과 서로소인 것은 홀수 $1, 3, 5, 7$이므로 $\varphi(8) = 4$이다([[euler-phi-function|오일러 피 함수]]). 따라서 $C(8)$의 마지막 합의 항은 $\dfrac{2 + 2 \cdot 4}{|L(1, \chi)|} + 4 = \dfrac{10}{|L(1, \chi)|} + 4$이다. [[dirichlet-characters-examples|디리클레 지표의 예]]의 (4)에 의해 $\mathfrak{X}_8 - \{\chi_0\} = \{\chi_{1,-1}, \chi_{-1,1}, \chi_{-1,-1}\}$이다(이름은 L(1, χ) 의 예의 (5)의 것). 같은 (5)와 [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해

- $|L(1, \chi_{1,-1})| \ge \frac13$이므로 $\dfrac{10}{|L(1, \chi_{1,-1})|} + 4 \le 34$이다.
- $|L(1, \chi_{-1,1})| = \pi/4$이고 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $\pi/4 > 3/4$이므로 그 항은 $\dfrac{40}{3} + 4 = \dfrac{52}{3}$보다 작다.
- $|L(1, \chi_{-1,-1})| \ge \frac{23}{210}$이므로 그 항은 $\dfrac{2100}{23} + 4 = \dfrac{2192}{23}$ 이하이다.

양수의 역수는 크기를 뒤집는다는 것을 썼다. 또 [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln 2 < 1$이고 [[laws-of-logarithm|로그의 법칙]]의 (3)에 의해 $\ln 4 = 2\ln 2 < 2$, $\ln 8 = 3\ln 2 < 3$이므로
$$
\begin{aligned}
&4 + \ln 8 + \frac{2 + \ln 4 + \ln 8}{4} \\
&\quad < 7 + \frac74 = \frac{35}{4}
\end{aligned}
$$
이다. 세 항의 합([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii))과 더하면
$$
\begin{aligned}
&C(8) \\
&\quad < \frac{35}{4} + 34 + \frac{52}{3} + \frac{2192}{23} \\
&\quad = \frac{2415 + 9384 + 4784 + 26304}{276} \\
&\quad = \frac{42887}{276}
\end{aligned}
$$
이다.

**2.** $D = 16 \cdot 42887/276$로 두자. 로그의 법칙의 (5)에 의해 양의 실수 $K$가 있어 $K < x$이면 $D < \ln x$이고, [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $\max(K, 2) < M$인 자연수 $M$이 있다. 그 $M$에서 $M \ge 2$이고 $\ln M > D$이다.

이제 $\ln M \ge D$인 정수 $M \ge 2$와 $a \in \{1, 3, 5, 7\}$을 잡자. $\gcd(a, 8) = 1$이다(홀수는 $2$, $4$, $8$로 나누어떨어지지 않는다). 1에 의해
$$
\ln M \ge D > 16\, C(8) = 4\varphi(8)\, C(8)
$$
이므로 [[dirichlet-theorem-on-primes-in-arithmetic-progressions|디리클레 정리]]의 (3)에 의해 $s_{M \cdot M} - s_M \ge \frac{1}{16}$이다. $E = \{p \le M : p \equiv a\}$와 $E' = \{p \le M \cdot M : p \equiv a\}$(법 $8$, 첨자 $p$는 소수)에서 $M \le M \cdot M$이므로 $E \subseteq E'$이고, 유한집합 위의 합의 (5)의 (ii)에 의해
$$
s_{M \cdot M} - s_M = \sum_{p \in E' - E} \frac1p
$$
이다. $E' - E$가 공집합이면 이 합은 $0$이어서($\frac{1}{16} > 0$과) 어긋난다. 따라서 $E' - E$의 원소, 곧 $M < p \le M \cdot M$이고 $p \equiv a \pmod 8$인 소수 $p$가 있다.

$D \approx 2486.2$이므로 2의 $M$은 $\exp(2486)$보다 커야 한다. 프로그램으로 $L(1, \chi)$의 근삿값을 넣어 계산하면 $C(8) \approx 57.2$로 1의 위 어림 $42887/276 \approx 155.4$보다 꽤 작지만, 디리클레 정리의 (3)이 주는 구간은 어느 쪽이든 매우 멀리 있다.
:::

:::exercise[두 조건을 함께 만족하는 소수]
1. $p \equiv 1 \pmod 4$이고 $p \equiv 2 \pmod 3$인 소수 $p$ 전체의 집합이 무한집합임을 보여라.
2. 모든 자연수 $m$에서, $p \equiv -1 \pmod{10^m}$인 소수 $p$ 전체의 집합이 무한집합임을 보여라.
:::

:::solution
**1.** 먼저 $\gcd(5, 12) = 1$이다. [[gcd-subtract-multiple|최대공약수와 배수 빼기]]에 의해
$$
\begin{aligned}
\gcd(5, 12) &= \gcd(5, 12 - 2 \cdot 5) \\
&= \gcd(5, 2) \\
&= \gcd(5 - 2 \cdot 2, 2) \\
&= \gcd(1, 2) = 1
\end{aligned}
$$
이다. [[dirichlet-theorem-on-primes-in-arithmetic-progressions|디리클레 정리]]의 (2)에 의해 $p \equiv 5 \pmod{12}$인 소수 $p$ 전체의 집합 $A$는 무한집합이다.

$p \in A$이면 $p - 5 = 12k$인 정수 $k$가 있으므로
$$
\begin{gathered}
p - 1 = 4(3k + 1), \\
p - 2 = 3(4k + 1)
\end{gathered}
$$
이고, $p \equiv 1 \pmod 4$, $p \equiv 2 \pmod 3$이다([[congruence-modulo-n|합동]]). 따라서 $A$는 문제의 집합 $A'$의 부분집합이다. $A'$이 유한집합이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $A$도 유한집합이 되어 어긋나므로, $A'$은 무한집합이다.

**2.** $10^m$은 자연수이고 $\gcd(10^m, -1) = 1$이다($-1$의 양의 약수는 $1$뿐이다). [[dirichlet-theorem-for-progressions-in-integers|정수 계수 등차수열의 디리클레 정리]]의 (3)을 $a = 10^m$, $b = -1$에 쓰면 $p = 10^m x - 1$인 정수 $x$가 있는 소수 $p$ 전체의 집합은 무한집합이고, 같은 항목의 (2)에 의해 그것은 $p \equiv -1 \pmod{10^m}$인 소수 전체의 집합이다.

$p \equiv -1 \pmod{10^m}$이고 $p > 0$이면 $p$를 $10^m$으로 나눈 나머지는 $10^m - 1$이다. 예를 들어 $m = 3$이면 $1999$, $2999$, $4999$가 그런 소수이다(프로그램으로 확인).
:::

:::exercise[N 과 N·N 사이의 역수합]
$q$는 자연수, $a$는 $\gcd(a, q) = 1$인 정수이고, $s_N$은 [[dirichlet-theorem-on-primes-in-arithmetic-progressions|디리클레 정리]]의 것이다. $E = 2C(q) + \dfrac{1}{2\varphi(q)}$로 두자.

1. 정수 $N \ge 2$에서
   $$
   \Bigl| s_{N \cdot N} - s_N - \frac{\ln 2}{\varphi(q)} \Bigr| < \frac{3E}{2\ln N}
   $$
   임을 보여라.
2. 모든 $\varepsilon > 0$에 대하여 정수 $N_0 \ge 2$가 있어, $N \ge N_0$인 모든 정수 $N$에서 $\bigl| s_{N \cdot N} - s_N - \ln 2/\varphi(q) \bigr| < \varepsilon$임을 보여라.
3. 2의 극한값을 디리클레 정리의 (3)의 아래 한계 $\dfrac{1}{4\varphi(q)}$와 비교하라.
:::

:::solution
**1.** $N \ge 2$이면 $N \cdot N \ge 2$이고, [[mertens-second-theorem-in-arithmetic-progressions|등차수열의 메르텐스 제2 정리]]의 (4)를 $N$과 $N \cdot N$에 쓰면
$$
\begin{aligned}
e_1 &= s_{N \cdot N} - \frac{\ln \ln (N \cdot N)}{\varphi(q)} - \beta_{q,a}, \\
e_2 &= s_N - \frac{\ln \ln N}{\varphi(q)} - \beta_{q,a}
\end{aligned}
$$
은 $|e_1| < E/\ln(N \cdot N)$, $|e_2| < E/\ln N$을 만족한다. [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln N > \ln 1 = 0$이고, [[laws-of-logarithm|로그의 법칙]]의 (1)에 의해 $\ln(N \cdot N) = 2\ln N$이며, 다시 (1)에 의해
$$
\begin{aligned}
\ln \ln (N \cdot N) &= \ln(2 \ln N) \\
&= \ln 2 + \ln \ln N
\end{aligned}
$$
이다. 따라서 $s_{N \cdot N} - s_N - \ln 2/\varphi(q) = e_1 - e_2$이고
$$
|e_1 - e_2| < \frac{E}{2\ln N} + \frac{E}{\ln N} = \frac{3E}{2\ln N}
$$
이다.

**2.** $\varepsilon > 0$이 주어지면 로그의 법칙의 (5)에 의해 양의 실수 $K$가 있어 $K < x$이면 $3E/(2\varepsilon) < \ln x$이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $\max(K, 2) < N_0$인 자연수 $N_0$이 있다. $N \ge N_0$이면 $N > K$이므로 $\ln N > 3E/(2\varepsilon) > 0$이고, $3E/(2\ln N) < \varepsilon$이다. 1에 의해 결론이 성립한다.

**3.** 자연로그의 (6)에 의해 $\ln 2 > \frac12$이므로
$$
\frac{\ln 2}{\varphi(q)} > \frac{1}{2\varphi(q)} > \frac{1}{4\varphi(q)}
$$
이다. 2는 $N$이 크면 $N$과 $N \cdot N$ 사이의 역수합이 $\ln 2/\varphi(q)$에 가깝다는 것이므로, 디리클레 정리의 (3)의 아래 한계는 그 극한값의 절반보다도 작은 몫을 말한 것이다. (3)은 그 대신 문턱 $\ln M \ge 4\varphi(q) C(q)$를 밝혀 말한다.
:::

:::exercise[두 잉여류의 역수합의 비]
$q$는 자연수이고 $a$, $b$는 $\gcd(a, q) = \gcd(b, q) = 1$인 정수이다. 정수 $N \ge 2$에서 $s_a(N)$, $s_b(N)$을 각각 [[dirichlet-theorem-on-primes-in-arithmetic-progressions|디리클레 정리]]의 $s_N$을 $a$, $b$에 대하여 만든 것이라 하자.

1. $D = |\beta_{q,a} - \beta_{q,b}| + 4\bigl(2C(q) + 1/(2\varphi(q))\bigr)$로 두면 모든 정수 $N \ge 2$에서 $|s_a(N) - s_b(N)| < D$임을 보여라.
2. 모든 $\varepsilon > 0$에 대하여 정수 $N_1 \ge 2$가 있어, $N \ge N_1$인 모든 정수 $N$에서 $s_b(N) > 0$이고
   $$
   \Bigl| \frac{s_a(N)}{s_b(N)} - 1 \Bigr| < \varepsilon
   $$
   임을 보여라.
:::

:::solution
**1.** $E = 2C(q) + 1/(2\varphi(q))$로 두면 [[mertens-second-theorem-in-arithmetic-progressions|등차수열의 메르텐스 제2 정리]]의 (4)에 의해
$$
\begin{aligned}
e_a &= s_a(N) - \frac{\ln \ln N}{\varphi(q)} - \beta_{q,a}, \\
e_b &= s_b(N) - \frac{\ln \ln N}{\varphi(q)} - \beta_{q,b}
\end{aligned}
$$
은 $|e_a|, |e_b| < E/\ln N$을 만족한다. $C(q)$와 $E$는 $q$에만 기대므로 두 어림에 같은 $E$가 들어간다. $s_a(N) - s_b(N) = (\beta_{q,a} - \beta_{q,b}) + e_a - e_b$이고, [[natural-logarithm|자연로그]]의 (3), (6)에 의해 $\ln N \ge \ln 2 > \frac12$이므로 $1/\ln N < 2$이다. 따라서
$$
\begin{aligned}
&|s_a(N) - s_b(N)| \\
&\quad < |\beta_{q,a} - \beta_{q,b}| + \frac{2E}{\ln N} \\
&\quad < |\beta_{q,a} - \beta_{q,b}| + 4E = D
\end{aligned}
$$
이다.

**2.** $C(q) > 0$이므로 $E > 0$이고 $D > 0$이다. $\varepsilon > 0$이 주어지면 디리클레 정리의 (4)의 (ii)를 $b$와 실수 $D/\varepsilon$에 쓰면, 자연수 $N'$이 있어 $N' \le M$인 모든 자연수 $M$에서 $D/\varepsilon < s_b(M)$이다. $N_1 = \max(N', 2)$로 두자. $N \ge N_1$이면 $s_b(N) > D/\varepsilon > 0$이고, 1에 의해
$$
\begin{aligned}
\Bigl| \frac{s_a(N)}{s_b(N)} - 1 \Bigr| &= \frac{|s_a(N) - s_b(N)|}{s_b(N)} \\
&< \frac{D}{D/\varepsilon} = \varepsilon
\end{aligned}
$$
이다.

두 잉여류의 역수합은 둘 다 한없이 커지지만 그 차는 유계이다. 그래서 비는 $1$에 가까워진다. 차 자체가 $0$으로 가지는 않는다는 것은 상수 $\beta_{q,a}$가 잉여류마다 다를 수 있다는 것과 같은 말이다.
:::

:::exercise[M 을 법과 무관하게 정할 수 없다]
[[dirichlet-theorem-on-primes-in-arithmetic-progressions|디리클레 정리]]의 (3)은 $\ln M \ge 4\varphi(q)\, C(q)$를 가정한다.

1. $q = 100$, $a = 1$, $M = 10$에서 $s_{M \cdot M} - s_M = 0$임을 보이고, (3)의 가정이 성립하지 않음을 확인하라.
2. 모든 정수 $M \ge 2$에서, $q = M \cdot M$, $a = 1$로 두면 $s_{M \cdot M} - s_M = 0 < \dfrac{1}{4\varphi(q)}$임을 보여라. 곧 모든 법에서 (3)의 결론을 주는 $M$ 하나는 없다.
:::

:::solution
**2를 먼저 보인다.** $q = M \cdot M$, $a = 1$이고 $\gcd(1, q) = 1$이다. 소수 $p$가 $p \le M \cdot M$이고 $p \equiv 1 \pmod q$라 하자. $p - 1 = qk$인 정수 $k$가 있다. $k \le 0$이면 $p \le 1$이 되어 $p$가 소수라는 것($p \ge 2$)과 어긋나므로 $k \ge 1$이고 $p \ge q + 1 = M \cdot M + 1$이다. 이것은 $p \le M \cdot M$과 어긋난다. 따라서 $M \cdot M$ 이하에서 $p \equiv 1 \pmod q$인 소수는 없고, $M \le M \cdot M$이므로 $M$ 이하에서도 없다. $s_{M \cdot M}$과 $s_M$은 공집합 위의 합이므로 둘 다 $0$이고([[sum-over-a-finite-set|유한집합 위의 합]]의 (1)의 (ii)) 차는 $0$이다. [[euler-phi-function|오일러 피 함수]]의 (2)에 의해 $\varphi(q) \ge 1$이므로 $\dfrac{1}{4\varphi(q)} > 0$이다.

**1.** $M = 10$이면 $M \cdot M = 100$이므로 2에 의해 $s_{100} - s_{10} = 0$이다. [[mertens-first-theorem-in-arithmetic-progressions|등차수열의 메르텐스 제1 정리]]의 상수에 대하여 $C(100) > 4 + \ln 8 > 4$이고 $\varphi(100) \ge 1$이므로 $4\varphi(100)\,C(100) > 16$이다. 한편 [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln 10 \le 10 - 1 = 9 < 16$이다. 따라서 (3)의 가정 $\ln 10 \ge 4\varphi(100)\,C(100)$은 성립하지 않는다.

2에서는 (3)의 결론이 성립하지 않으므로, (3)에 의해 그 가정도 성립하지 않는다. 곧 모든 정수 $M \ge 2$에서 $\ln M < 4\varphi(M \cdot M)\, C(M \cdot M)$이다. (3)의 문턱이 $q$에 기대는 것은 피할 수 없다.
:::
