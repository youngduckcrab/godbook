---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[세 글자 분포의 전형 집합 세기]
$A = \{a, b, c\}$이고 $p(a) = \frac{1}{2}$, $p(b) = p(c) = \frac{1}{4}$이라 하자. $v = \operatorname{Var}(\iota_p)$는 정보량의 분산이다.

1. $\operatorname{H}(p) = \frac{3}{2}\ln 2$이고 $v = \frac{1}{4}(\ln 2)^2$임을 보여라.
2. $n = 4$, $\delta = \frac{1}{4}\ln 2$일 때 $\operatorname{Typ}_{4,\delta}(p)$는 $a$가 한 번 이상 세 번 이하 나오는 열 전체의 집합임을 보이고, 원소의 개수와 확률을 구하라.
3. 2의 개수와 확률을 전형 집합에 관한 일반적인 어림이 주는 값과 견주어라.
:::

:::solution
**1.** 정보량은 $\iota_p(a) = \ln 2$, $\iota_p(b) = \iota_p(c) = 2\ln 2$이다. [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 (5)에 의해 그 기댓값이 엔트로피이므로
$$
\begin{aligned}
\operatorname{H}(p) &= \tfrac{1}{2}\ln 2 + \tfrac{1}{4} \cdot 2\ln 2 \\
&\quad + \tfrac{1}{4} \cdot 2\ln 2 = \tfrac{3}{2}\ln 2
\end{aligned}
$$
이다. 세 글자에서 $\iota_p$와 $\operatorname{H}(p)$의 차는 모두 $\frac{1}{2}\ln 2$ 또는 $-\frac{1}{2}\ln 2$이므로 [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 (3)에 의해 $v = (\frac{1}{2}\ln 2)^2 = \frac{1}{4}(\ln 2)^2$이다.

**2.** $x \in A^4$에 $a$가 $j$번 나오면 정보량의 평균은
$$
\frac{j + 2(4 - j)}{4}\ln 2 = \Bigl(2 - \frac{j}{4}\Bigr)\ln 2
$$
이다. $p^4(x) > 0$은 늘 성립하므로, [[typical-set|전형 집합]]의 (1)에 의해 $x \in \operatorname{Typ}_{4,\delta}(p)$인 것은 정확히
$$
\Bigl|2 - \frac{j}{4} - \frac{3}{2}\Bigr| \le \frac{1}{4}
$$
일 때, 곧 $1 \le j \le 3$일 때이다.

$a$가 $j$번 나오는 열은 $C(4, j)\,2^{4-j}$개이다($a$의 자리를 정하고 나머지 자리마다 $b$, $c$ 가운데 하나를 쓴다). 따라서 원소의 개수는
$$
4 \cdot 8 + 6 \cdot 4 + 4 \cdot 2 = 64
$$
이다. 그런 열 하나의 확률은 $(\frac{1}{2})^j(\frac{1}{4})^{4-j}$이므로 $a$가 $j$번 나올 확률은 $C(4, j)\,2^{4-j}\,2^{-j}\,4^{-(4-j)} = C(4, j)/16$이고, 전형 집합의 확률은
$$
\frac{4 + 6 + 4}{16} = \frac{7}{8}
$$
이다.

**3.** 전형 집합의 (3)이 주는 위의 어림은 $\exp(4 \cdot \frac{7}{4}\ln 2) = 2^7 = 128$이고, (4)의 첫 부등식이 주는 아래의 어림은 $\frac{7}{8}\exp(4 \cdot \frac{5}{4}\ln 2) = \frac{7}{8} \cdot 32 = 28$이다. 실제 개수 $64$는 그 사이에 있다.

확률에 대한 (2)의 어림은
$$
1 - \frac{v}{4\delta^2} = 1 - \frac{1/4}{4 \cdot 1/16} = 0
$$
이다. 실제 확률은 $\frac{7}{8}$이지만 $n = 4$에서 (2)는 아무것도 말해 주지 않는다.
:::

:::exercise[두 글자씩 묶어 적을 때 드는 비트 수]
$A = \{a, b, c\}$이고 $p(a) = \frac{1}{2}$, $p(b) = \frac{1}{3}$, $p(c) = \frac{1}{6}$이라 하자. 길이 $2$인 열을 $\{0, 1\}$의 글자 $k$개로 적는 고정 길이 부호화를 생각한다.

1. $\operatorname{sz}_2(\frac{1}{2})$과 $\operatorname{sz}_2(\frac{9}{10})$을 구하라.
2. $k = 2$일 때와 $k = 3$일 때 되찾기 오류 확률의 가장 작은 값을 구하라.
3. 되찾기 오류 확률이 $\frac{1}{10}$ 이하인 부호화가 있는 가장 작은 $k$를 구하라.
:::

:::solution
길이 $2$인 열 아홉 개의 확률을 큰 것부터 적으면 $aa$가 $\frac{1}{4}$, $ab$와 $ba$가 $\frac{1}{6}$, $bb$가 $\frac{1}{9}$, $ac$와 $ca$가 $\frac{1}{12}$, $bc$와 $cb$가 $\frac{1}{18}$, $cc$가 $\frac{1}{36}$이다. 앞에서부터 차례로 더하면
$$
\begin{gathered}
\tfrac{1}{4}, \quad \tfrac{5}{12}, \quad \tfrac{7}{12}, \quad \tfrac{25}{36}, \quad \tfrac{7}{9}, \\
\tfrac{31}{36}, \quad \tfrac{11}{12}, \quad \tfrac{35}{36}, \quad 1
\end{gathered}
$$
이다. [[smallest-high-probability-sets|확률이 큰 집합의 크기]]의 (5)에 의해, 이 가운데 $s$번째 수가 원소가 $s$개 이하인 집합의 확률 가운데 가장 큰 값이다.

**1.** $\frac{5}{12} < \frac{1}{2} \le \frac{7}{12}$이므로 $\operatorname{sz}_2(\frac{1}{2}) = 3$이다. $\frac{31}{36} < \frac{9}{10} \le \frac{11}{12}$이므로 $\operatorname{sz}_2(\frac{9}{10}) = 7$이다.

**2.** [[fixed-length-source-coding-theorem|고정 길이 원천 부호화 정리]]의 (1)의 (i)에 의해 맞게 되찾는 열은 $2^k$개 이하이고, (1)의 (ii)에 의해 원소가 $2^k$개 이하인 아무 집합이나 맞게 되찾게 할 수 있다. 따라서 가장 작은 되찾기 오류 확률은 $1$에서 위의 $2^k$번째 수를 뺀 것이다. $k = 2$이면 $1 - \frac{25}{36} = \frac{11}{36}$이고, $k = 3$이면 $1 - \frac{35}{36} = \frac{1}{36}$이다.

**3.** [[source-coding-converse|고정 길이 원천 부호화의 역]]의 (4)의 (i)에 의해 그런 부호화가 있는 것은 정확히 $2^k \ge \operatorname{sz}_2(1 - \frac{1}{10}) = 7$일 때이다. $2^2 = 4 < 7 \le 8 = 2^3$이므로 가장 작은 $k$는 $3$이다. 2의 두 값 $\frac{11}{36} > \frac{1}{10}$, $\frac{1}{36} \le \frac{1}{10}$과 맞는다.
:::

:::exercise[두 고정 길이 부호화를 이어 쓰기]
$p \in \operatorname{PM}(A)$이고, $(f_1, g_1)$은 $A^n$의 $E_1$로의, $(f_2, g_2)$는 $A^m$의 $E_2$로의 고정 길이 부호화라 하자. $x \in A^n$ 뒤에 $y \in A^m$을 이어 붙인 길이 $n + m$인 열을 $xy$로 쓰고
$$
\begin{aligned}
f(xy) &= (f_1(x), f_2(y)), \\
g(u, w) &= g_1(u)\,g_2(w)
\end{aligned}
$$
로 정하자. $(f, g)$는 $A^{n+m}$의 $E_1 \times E_2$로의 고정 길이 부호화이다. $F_1$, $F_2$, $F$를 차례로 세 부호화의 되찾기 오류 확률이라 하자.

1. $1 - F = (1 - F_1)(1 - F_2)$임을 보여라.
2. $F_1 > 0$이라 하자. $(f_1, g_1)$을 $j$번 이어 쓴 부호화의 되찾기 오류 확률은 $j$가 커지면 $1$로 수렴함을 보여라.
3. 앞 문제에서 길이 $2$인 열을 두 비트로 적는 가장 좋은 부호화를 열 번 이어 쓰면 길이 $20$인 열을 $20$비트로 적게 된다. 되찾기 오류 확률을 소수 셋째 자리까지 구하라.
:::

:::solution
**1.** $A^{n+m}$의 원소는 모두 $x \in A^n$, $y \in A^m$ 하나씩으로 $xy$의 꼴로 쓰인다. $g(f(xy)) = g_1(f_1(x))\,g_2(f_2(y))$이고, 앞의 $n$자리와 뒤의 $m$자리를 견주면 이것이 $xy$인 것은 정확히 $x \in \operatorname{Ok}(f_1, g_1)$이고 $y \in \operatorname{Ok}(f_2, g_2)$일 때이다. [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 $p^n$의 정의에 의해 $p^{n+m}(xy) = p^n(x)\,p^m(y)$이므로
$$
\begin{aligned}
1 - F &= \sum_{x} \sum_{y} p^n(x)\,p^m(y) \\
&= \Bigl(\sum_{x} p^n(x)\Bigr)\Bigl(\sum_{y} p^m(y)\Bigr) \\
&= (1 - F_1)(1 - F_2)
\end{aligned}
$$
이다. $x$는 $\operatorname{Ok}(f_1, g_1)$에, $y$는 $\operatorname{Ok}(f_2, g_2)$에 걸친다.

**2.** $j$번 이어 쓴 부호화가 맞게 되찾을 확률은 1을 거듭 쓰면 $(1 - F_1)^j$이다($j$에 대한 귀납). $0 \le 1 - F_1 < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]에 의해 $j$가 커지면 $0$으로 수렴한다. 따라서 되찾기 오류 확률 $1 - (1 - F_1)^j$는 $1$로 수렴한다.

**3.** 앞 문제의 2에 의해 $F_1 = \frac{11}{36}$이므로
$$
1 - \Bigl(\frac{25}{36}\Bigr)^{10} \approx 0.974
$$
이다.

짧은 부호화를 이어 쓰기만 하면 한 글자에 드는 비트 수는 그대로이고 오류 확률은 커진다. [[fixed-length-source-coding-theorem|고정 길이 원천 부호화 정리]]의 (3)이 오류 확률을 줄이는 것은 긴 열을 통째로 부호화하기 때문이다.
:::

:::exercise[주사위의 눈을 세 등급으로만 적을 때]
$A = \{1, \dots, 6\}$, $p$는 $A$ 위의 균등 분포이고 $C = \{a, b, c\}$라 하자. $\psi : A \to C$를 $\psi(1) = a$, $\psi(2) = \psi(3) = b$, $\psi(4) = \psi(5) = \psi(6) = c$로 정하고, $q(y)$를 $\psi(x) = y$인 $x$에 걸친 $p(x)$의 합이라 하자.

$\operatorname{PM}(A)$의 원소 $p$를 $\{0, 1\}$의 글자로 적을 때, 되찾기 오류 확률이 $\frac{1}{100}$ 이하인 $A^n$의 고정 길이 부호화가 있는 가장 작은 글자 수를 $k_n(p)$로 쓰자. $q$에 대해서도 $C^n$에서 같은 뜻으로 $k_n(q)$를 쓴다.

1. 두 극한 $\lim_{n \to \infty} k_n(p)/n$과 $\lim_{n \to \infty} k_n(q)/n$을 구하라.
2. 공집합이 아닌 아무 유한집합 $A$, $C$와 아무 $p \in \operatorname{PM}(A)$, $\psi : A \to C$에서 뒤의 극한이 앞의 극한 이하이고, 같은 것은 정확히 $\psi$의 $\operatorname{supp} p$로의 제한이 단사일 때임을 보여라.
:::

:::solution
**1.** [[source-coding-converse|고정 길이 원천 부호화의 역]]의 (4)의 (ii)를 $d = 2$, $\lambda = \frac{1}{100}$에 쓰면 두 극한은 $\operatorname{H}(p)/\ln 2$와 $\operatorname{H}(q)/\ln 2$이다. [[bounds-of-entropy|엔트로피의 범위]]의 (2)에 의해 $\operatorname{H}(p) = \ln 6$이므로 앞의 극한은
$$
\frac{\ln 6}{\ln 2} \approx 2.585
$$
이다. $q(a) = \frac{1}{6}$, $q(b) = \frac{1}{3}$, $q(c) = \frac{1}{2}$이므로
$$
\begin{aligned}
\operatorname{H}(q) &= \tfrac{1}{6}\ln 6 + \tfrac{1}{3}\ln 3 + \tfrac{1}{2}\ln 2 \\
&= \tfrac{2}{3}\ln 2 + \tfrac{1}{2}\ln 3
\end{aligned}
$$
이고 뒤의 극한은
$$
\frac{2}{3} + \frac{\ln 3}{2\ln 2} \approx 1.459
$$
이다.

**2.** [[grouping-property-of-entropy|엔트로피의 묶음 성질]]의 (1)에 의해 $q \in \operatorname{PM}(C)$이고, (3)에 의해 $\operatorname{H}(q) \le \operatorname{H}(p)$이며 등호가 성립하는 것은 정확히 $\psi$의 $\operatorname{supp} p$로의 제한이 단사일 때이다. 1과 같이 두 극한은 $\operatorname{H}(p)$와 $\operatorname{H}(q)$를 $\ln 2 > 0$으로 나눈 것이므로 결론이 따른다. $|A| = 1$이면 두 극한은 모두 $0$이고 $\psi$는 단사이다.
:::

:::exercise[길이 6400인 열을 몇 비트로 적을 수 있는가]
$A$, $p$는 이 단원의 첫 문제와 같다. 곧 $A = \{a, b, c\}$, $p = (\frac{1}{2}, \frac{1}{4}, \frac{1}{4})$이고 $\operatorname{H}(p) = \frac{3}{2}\ln 2$, $v = \frac{1}{4}(\ln 2)^2$이다. $n = 6400$이라 하자.

1. 오류 없이 되찾으려면 몇 비트가 필요한가? $\ln 3/\ln 2$가 $1.58496$과 $1.58497$ 사이에 있다는 것을 써도 좋다.
2. $10000$비트로 적고 되찾기 오류 확률이 $\frac{1}{100}$ 이하인 고정 길이 부호화가 있음을 보여라.
3. $8000$비트 이하로 적으면 어떤 고정 길이 부호화에서도 되찾기 오류 확률이 $\frac{99}{100}$ 이상임을 보여라.
:::

:::solution
**1.** $|\operatorname{supp} p| = 3$이므로 [[fixed-length-source-coding-theorem|고정 길이 원천 부호화 정리]]의 (1)의 (iii)에 의해 필요하고 충분한 조건은 $2^k \ge 3^{6400}$, 곧 $k \ge 6400\ln 3/\ln 2$이다. 오른쪽은 $6400 \cdot 1.58496 = 10143.744$보다 크고 $6400 \cdot 1.58497 = 10143.808$보다 작으므로 가장 작은 $k$는 $10144$이다.

**2.** $R = \frac{25}{16}\ln 2$로 두면 $R - \operatorname{H}(p) = \frac{1}{16}\ln 2 > 0$이다. $\lambda = \frac{1}{100}$일 때 고정 길이 원천 부호화 정리의 (3)의 문턱은
$$
\frac{v}{\lambda(R - \operatorname{H}(p))^2} = \frac{100 \cdot 16^2}{4} = 6400
$$
이므로 $n = 6400$에서 쓸 수 있다. $\exp(nR) = \exp(10000\ln 2) = 2^{10000}$이므로 $10000$비트로 적고 되찾기 오류 확률이 $\frac{1}{100}$ 이하인 부호화가 있다.

**3.** $R = \frac{5}{4}\ln 2$, $\lambda = \frac{1}{100}$으로 두고 [[source-coding-converse|고정 길이 원천 부호화의 역]]의 (3)을 쓴다. $\delta = (\operatorname{H}(p) - R)/2 = \frac{1}{8}\ln 2$이고 두 문턱은
$$
\begin{aligned}
\frac{2v}{\lambda\delta^2} &= \frac{100 \cdot 64}{2} = 3200, \\
\frac{1}{\delta}\ln\frac{2}{\lambda} &= \frac{8\ln 200}{\ln 2} < 64
\end{aligned}
$$
이다($200 < 256 = 2^8$이므로 $\ln 200 < 8\ln 2$이다). $n = 6400$은 둘보다 크다. $k \le 8000$이면 $2^k \le 2^{8000} = \exp(6400 \cdot \frac{5}{4}\ln 2) = \exp(nR)$이므로 되찾기 오류 확률은 $1 - \lambda = \frac{99}{100}$ 이상이다.

$n\operatorname{H}(p)/\ln 2 = 9600$비트를 사이에 두고, 조금 위의 $10000$비트에서는 거의 늘 되찾고 아래의 $8000$비트에서는 거의 늘 틀린다.
:::

:::exercise[분포를 잘못 알고 만든 부호화]
$A = \{0, 1\}$이고 $q(0) = \frac{3}{4}$, $q(1) = \frac{1}{4}$, $p(0) = p(1) = \frac{1}{2}$이라 하자. $\delta = \frac{1}{8}\ln 3$으로 두고, $n$이 자연수일 때 $T = \operatorname{Typ}_{n,\delta}(q)$라 하자. $n \ge 13$이라 하자.

1. $\operatorname{H}(q) = 2\ln 2 - \frac{3}{4}\ln 3$이고, 이산 확률공간 $(A, p)$ 위의 확률변수 $\iota_q$의 기댓값은 $\operatorname{H}(p) + \operatorname{D}(p \,\|\, q) = \operatorname{H}(q) + 2\delta$임을 보여라.
2. $|E| = |T|$이고 $T$의 열을 모두 맞게 되찾는 고정 길이 부호화 $(f, g)$가 있음을 보이고, $\operatorname{Fail}_q(f, g) \le \frac{12}{n}$임을 보여라.
3. 2의 아무 $(f, g)$에서 $\operatorname{Fail}_p(f, g) \ge 1 - \frac{16}{n}$임을 보여라.
:::

:::solution
**1.** $\iota_q(0) = \ln\frac{4}{3} = 2\ln 2 - \ln 3$, $\iota_q(1) = 2\ln 2$이다. 따라서 $\operatorname{H}(q) = 2\ln 2 - \frac{3}{4}\ln 3$이다. $q$의 값이 모두 양수이므로 $p$는 $q$로 지배되고, [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (2)의 등식에 의해
$$
\begin{aligned}
&\operatorname{H}(p) + \operatorname{D}(p \,\|\, q) \\
&\quad = -\sum_{a \in A} p(a)\ln q(a) \\
&\quad = \sum_{a \in A} p(a)\,\iota_q(a) \\
&\quad = 2\ln 2 - \tfrac{1}{2}\ln 3
\end{aligned}
$$
이다. 셋째 줄이 $(A, p)$ 위의 $\iota_q$의 기댓값이다. 이 값에서 $\operatorname{H}(q)$를 빼면 $\frac{1}{4}\ln 3 = 2\delta$이다.

**2.** 분포 $q$의 정보량의 분산은, 두 값의 차가 $\ln 3$이므로 $v = \frac{3}{4} \cdot \frac{1}{4}(\ln 3)^2 = \frac{3}{16}(\ln 3)^2$이다. [[typical-set|전형 집합]]의 (2)에 의해 $q^n$에서 $T$의 확률은
$$
1 - \frac{v}{n\delta^2} = 1 - \frac{(3/16) \cdot 64}{n} = 1 - \frac{12}{n}
$$
이상이다. $n \ge 13$이므로 $T$는 공집합이 아니다. $E = T$로 두고 [[fixed-length-source-coding-theorem|고정 길이 원천 부호화 정리]]의 (1)의 (ii)를 $S = T$에 쓰면 $T \subseteq \operatorname{Ok}(f, g)$이고 $\operatorname{Fail}_q(f, g) \le \frac{12}{n}$인 $(f, g)$가 있다.

**3.** 같은 항목의 (1)의 (i)에 의해 $|\operatorname{Ok}(f, g)| \le |E| = |T|$이고 $T \subseteq \operatorname{Ok}(f, g)$이므로 $\operatorname{Ok}(f, g) = T$이다. 이제 $p^n$에서 $T$의 확률을 어림한다.

$x \in A^n$에서의 값이 $\frac{1}{n}\sum_{i=1}^{n} \iota_q(x_i)$인 확률변수를 $K_n$이라 하자. $(A^n, p^n)$에서 좌표 함수는 서로 독립이고 $(A, p)$를 따르므로([[self-information-and-aep|정보량의 평균과 점근 등분배]]의 (1)의 (iii)), $\iota_q(x_1), \dots, \iota_q(x_n)$은 서로 독립이고 같은 분포를 갖는다. 그 기댓값은 1의 $\mu = \operatorname{H}(q) + 2\delta$이고, 두 값의 차가 $\ln 3$이고 확률이 반반이므로 분산은 $\frac{1}{4}(\ln 3)^2$이다.

$x \in T$이면 전형 집합의 (1)에 의해 $K_n(x) \le \operatorname{H}(q) + \delta = \mu - \delta$이다. 따라서 [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (3)의 어림에 의해
$$
\begin{aligned}
P^n(T) &\le P^n(|K_n - \mu| \ge \delta) \\
&\le \frac{(\ln 3)^2/4}{n\delta^2} = \frac{16}{n}
\end{aligned}
$$
이다. $P^n$은 $(A^n, p^n)$의 확률이다. $\operatorname{Fail}_p(f, g) = 1 - P^n(T)$이므로 결론이 따른다.

분포가 $q$일 때 거의 틀리지 않는 부호화가 분포가 $p$이면 거의 늘 틀린다.
:::

:::exercise[글자들이 독립이 아닌 열에서 필요한 크기]
$A = \{0, 1\}$이라 하자. 공정한 동전을 한 번 던져 앞면이면 $0$만 $n$번 적고, 뒷면이면 공정한 동전을 $n$번 더 던져 나온 대로 $0$과 $1$을 적는다. 곧 $A^n$ 위의 확률 질량 함수 $m$을
$$
m(x) =
\begin{cases}
\frac{1}{2} + 2^{-n-1} & (x = 0 \cdots 0) \\
2^{-n-1} & (x \ne 0 \cdots 0)
\end{cases}
$$
로 정한다. $S \subseteq A^n$에 걸친 $m(x)$의 합을 $m(S)$로 쓰고, $0 < \lambda < 1$일 때 $m(S) \ge \lambda$인 $S$의 가장 작은 원소의 개수를 $s_n(\lambda)$라 하자.

1. 어느 자리에서나 $1$이 나올 확률은 $\frac{1}{4}$이지만, $n \ge 2$이면 좌표 함수들은 서로 독립이 아님을 보여라.
2. $\lambda \le \frac{1}{2}$이면 $s_n(\lambda) = 1$이고, $\lambda > \frac{1}{2}$이면 $s_n(\lambda)$는 $(2\lambda - 1)2^n$ 이상인 정수 가운데 가장 작은 것임을 보여라.
3. $n$이 커질 때 $\frac{1}{n}\ln s_n(\lambda)$의 극한을 구하고, [[smallest-high-probability-sets|확률이 큰 집합의 크기]]의 (4)와 견주어라.
:::

:::solution
**1.** $x_i = 1$인 열은 $2^{n-1}$개이고 어느 것도 $0 \cdots 0$이 아니므로 그 확률은 $2^{n-1} \cdot 2^{-n-1} = \frac{1}{4}$이다. 좌표 함수가 서로 독립이라면 모든 자리가 $1$일 확률은 $4^{-n}$이어야 하는데, 실제로는 $2^{-n-1}$이다. $n \ge 2$이면 $2n > n + 1$이어서 두 수는 다르다. ($n = 1$이면 함수가 하나뿐이므로 서로 독립이다.)

**2.** $\lambda \le \frac{1}{2}$이면 $m(\{0 \cdots 0\}) > \frac{1}{2} \ge \lambda$이고, 공집합의 합은 $0 < \lambda$이므로 $s_n(\lambda) = 1$이다.

$\lambda > \frac{1}{2}$이라 하자. $0 \cdots 0$이 들지 않는 $S$에서는 $m(S) \le (2^n - 1)2^{-n-1} < \frac{1}{2} < \lambda$이다. $0 \cdots 0$이 드는, 원소가 $s$개인 $S$에서는
$$
m(S) = \frac{1}{2} + s \cdot 2^{-n-1}
$$
이고, 이것이 $\lambda$ 이상인 것은 정확히 $s \ge (2\lambda - 1)2^n$일 때이다. $0 < (2\lambda - 1)2^n \le 2^n$이므로 그런 $1 \le s \le 2^n$이 있고, 가장 작은 것이 $s_n(\lambda)$이다.

**3.** $\lambda \le \frac{1}{2}$이면 모든 항이 $0$이므로 극한은 $0$이다. $\lambda > \frac{1}{2}$이면 $(2\lambda - 1)2^n \le s_n(\lambda) \le 2^n$이므로
$$
\begin{aligned}
\ln 2 + \frac{\ln(2\lambda - 1)}{n} &\le \frac{1}{n}\ln s_n(\lambda) \\
&\le \ln 2
\end{aligned}
$$
이고, [[squeeze-lemma|조임 정리]]에 의해 극한은 $\ln 2$이다.

확률이 큰 집합의 크기의 (4)에서는 극한이 $\lambda$에 달리지 않고 한 글자의 분포의 엔트로피와 같다. 여기서는 한 글자의 분포의 엔트로피가 $\operatorname{h}(\frac{1}{4}) \approx 0.562$이지만 극한은 $\lambda$에 따라 $0$이거나 $\ln 2 \approx 0.693$이다. 그 항목이 $A^n$에 $p^n$ 꼴의 확률을 준다는 조건을 빼면 (4)는 성립하지 않는다.
:::
