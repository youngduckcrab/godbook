---
written_by: Claude
status: reviewed
sources:
  - ref: mathlib4-zeta
    loc: "inv_riemannZeta_sub_sub_isBigO 와 inv_riemannZeta_sub_sub_isLittleO, ZetaAsymp.lean:681–695 — 문제 '1에서 0으로 가는 역수'와 같은 발상(ζ(s)⁻¹ − (s − 1) 을 1/((s − 1)ζ(s)) 의 1 에서의 미분가능성으로 어림한다)"
added: 2026-12-22
---

:::exercise[허수부가 있는 점에서의 유한 합 어림]
$s$를 $0 < \operatorname{Re} s$이고 $s \ne 1$인 복소수, $u = \operatorname{Re} s$, $N$을 자연수라 하자.
1. 다음을 보여라.
   $$
   \begin{aligned}
   &\Bigl| \zeta(s) - \sum_{n=1}^{N} n^{-s} - \frac{(N + 1)^{1-s}}{s - 1} \Bigr| \\
   &\quad \le \frac{|s|}{u}\,N^{-u}
   \end{aligned}
   $$
2. $s = 1 + 3i$에서 1의 왼쪽이 $\dfrac{1}{100}$ 이하가 되는 $N$을 하나 구하라.
:::

:::solution
**1.** [[regularized-zeta-function|함수 Z]]의 (4)에 의해 $\mathsf{Z}_N(s) = (s - 1) \sum_{n=1}^{N} n^{-s} + (N + 1)^{1-s}$이고, [[zeta-continuation|제타 함수의 연장]]의 정의에 의해 $\zeta(s) = \mathsf{Z}(s)/(s - 1)$이다. 따라서 왼쪽은 $|\mathsf{Z}(s) - \mathsf{Z}_N(s)|/|s - 1|$이고, 함수 Z의 (4)의 부등식에 의해
$$
|s| \sum_{n=N+1}^{\infty} n^{-u-1}
$$
이하이다. 이 급수를 어림하자. $x$에서의 값이 $x^{-u-1}$인 함수는 $\{x \in \mathbb{R} : 1 \le x\}$에서 단조감소이고 양수이다([[real-power|양수의 실수 거듭제곱]]의 (6)의 (ii)). $N < m$인 자연수 $m$에 대하여 [[integral-test-for-series|급수의 적분 판정법]]의 (2)에 의해
$$
\sum_{n=N}^{m} n^{-u-1} \le N^{-u-1} + \int_N^m x^{-u-1}\,dx
$$
이고, [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (3)을 지수 $u + 1$에 쓰면 $u \int_N^m x^{-u-1}\,dx = N^{-u} - m^{-u}$이다. 그러므로
$$
\sum_{n=N+1}^{m} n^{-u-1} \le \frac{N^{-u} - m^{-u}}{u} \le \frac{N^{-u}}{u}
$$
이다. $m$은 아무래도 좋으므로 [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $\sum_{n=N+1}^{\infty} n^{-u-1} \le N^{-u}/u$이고, 보이려는 부등식을 얻는다.

**2.** $|s| = \sqrt{1 + 9} = \sqrt{10} < 4$이고 $u = 1$이므로 1의 오른쪽은 $\sqrt{10}/N < 4/N$이다. $N = 400$이면 이것은 $\frac{1}{100}$ 이하이다.
:::

:::exercise[1에서 0으로 가는 역수]
1. 실수 $r > 0$이 있어, $0 < |s - 1| < r$인 모든 복소수 $s$에서 $0 < \operatorname{Re} s$이고 $\zeta(s) \ne 0$임을 보여라.
2. $\displaystyle\lim_{s \to 1} \frac{1}{\zeta(s)} = 0$이고
   $$
   \begin{aligned}
   &\lim_{s \to 1} \frac{1}{(s - 1)^2} \Bigl( \frac{1}{\zeta(s)} - (s - 1) \Bigr) \\
   &\quad = -\gamma_E
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
$V = \{s \in \mathbb{H}_0 : \mathsf{Z}(s) \ne 0\}$으로 두고 $R : V \to \mathbb{C}$를 $R(s) = 1/\mathsf{Z}(s)$로 정하자. [[regularized-zeta-function|함수 Z]]의 (1)에 의해 $\mathsf{Z}$는 정칙함수이므로, [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)에 의해 $V$는 열린집합이고 $R$은 정칙함수이며 $R'(s) = -\mathsf{Z}'(s)/\mathsf{Z}(s)^2$이다. 함수 Z의 (2)에 의해 $\mathsf{Z}(1) = 1$이므로 $1 \in V$이고 $R(1) = 1$이다. [[zeta-near-one|1 근처의 제타 함수]]의 (1)에 의해 $R'(1) = -\gamma_E$이다.

**1.** $V$는 열린집합이고 $1 \in V$이므로 $B(1, r) \subseteq V$인 $r > 0$이 있다. $0 < |s - 1| < r$이면 $s \in V \subseteq \mathbb{H}_0$이고 $\mathsf{Z}(s) \ne 0$이므로, [[zeta-continuation|제타 함수의 연장]]의 (4)에 의해 $\zeta(s) \ne 0$이다.

**2.** 1의 $s$에서 $\zeta(s) = \mathsf{Z}(s)/(s - 1)$이므로
$$
\frac{1}{\zeta(s)} = (s - 1)\,R(s)
$$
이다. 오른쪽은 $V$ 위의 정칙함수이므로 $1$에서 연속이고 $1$에서의 값이 $0$이다. 따라서 [[complex-derivative|복소 미분]]의 (3)에 의해 $\lim_{s \to 1} 1/\zeta(s) = 0$이다. 또
$$
\begin{aligned}
&\frac{1}{(s - 1)^2} \Bigl( \frac{1}{\zeta(s)} - (s - 1) \Bigr) \\
&\quad = \frac{R(s) - 1}{s - 1} = \frac{R(s) - R(1)}{s - 1}
\end{aligned}
$$
이고, 이것은 미분계수의 정의에 의해 $s \to 1$일 때 $R'(1) = -\gamma_E$로 수렴한다.
:::

:::exercise[제곱의 극과 유수]
$x$를 양의 실수라 하고 $f_x : \mathbb{H}_0 - \{1\} \to \mathbb{C}$를 $f_x(s) = \zeta(s)^2\,x^s$으로 정한다.
1. $1$은 $f_x$의 위수가 $2$인 극임을 보여라.
2. $\operatorname{Res}(f_x, 1) = x \ln x + 2 \gamma_E\,x$임을 보여라. 특히 $\zeta(s)^2$의 $1$에서의 유수는 무엇인가?
:::

:::solution
**1.** $g(s) = \mathsf{Z}(s)^2\,x^s$으로 두자. [[regularized-zeta-function|함수 Z]]의 (1)과 [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (1), [[complex-derivative-rules|복소 미분의 법칙]]의 (2)에 의해 $g : \mathbb{H}_0 \to \mathbb{C}$는 정칙함수이고, $\zeta(s) = \mathsf{Z}(s)/(s - 1)$이므로 $s \ne 1$에서
$$
f_x(s) = \frac{g(s)}{(s - 1)^2}
$$
이다. $\mathsf{Z}(1) = 1$이므로 $g(1) = x \ne 0$이다. [[pole-and-its-order|극과 극의 위수]]의 (1)에 의해 $1$은 $f_x$의 위수가 $2$인 극이다.

**2.** [[computing-residues|유수의 계산]]의 (1)을 $m = 2$에 쓰면 $\operatorname{Res}(f_x, 1) = g'(1)$이다. 곱의 법칙에 의해
$$
\begin{aligned}
g'(s) &= 2\,\mathsf{Z}(s)\,\mathsf{Z}'(s)\,x^s \\
&\quad + \mathsf{Z}(s)^2 (\ln x)\,x^s
\end{aligned}
$$
이고, $\mathsf{Z}(1) = 1$과 $\mathsf{Z}'(1) = \gamma_E$([[zeta-near-one|1 근처의 제타 함수]]의 (1))에서
$$
g'(1) = 2 \gamma_E\,x + x \ln x
$$
이다. $x = 1$이면 $1^s = 1$이고 $\ln 1 = 0$이므로 $\zeta(s)^2$의 $1$에서의 유수는 $2 \gamma_E$이다.
:::

:::exercise[두 항씩 묶은 급수로 보는 연장]
자연수 $k$에 대하여 $e_k(s) = (2k - 1)^{-s} - (2k)^{-s}$으로 둔다.
1. $\mathbb{H}_0$의 모든 $s$에서 $(e_k(s))$의 급수가 절대수렴하고, $E(s) = \sum_{k=1}^{\infty} e_k(s)$로 정한 $E : \mathbb{H}_0 \to \mathbb{C}$가 정칙함수임을 보여라.
2. $\mathbb{H}_0$의 $1$이 아닌 모든 $s$에서 $E(s) = \bigl(1 - 2^{1-s}\bigr)\,\zeta(s)$임을 보여라.
3. $E(1) = \ln 2$임을, 2에서 $s \to 1$인 극한으로 보여라.
4. $0 < u < 1$인 실수 $u$에서 $\zeta(u) < 0$임을 $E(u)$의 부호로 다시 보여라.
5. $0$이 아닌 정수 $k$에 대하여 $s_k = 1 + \dfrac{2 \pi i k}{\ln 2}$에서 $E(s_k) = 0$임을 보여라.
:::

:::solution
**1.** $\mathbb{H}_0$의 점 $a$에 대하여 $r = (\operatorname{Re} a)/2$로 두면 [[right-half-plane|오른쪽 반평면]]의 (3)에 의해 $r > 0$, $B(a, r) \subseteq \mathbb{H}_0$이고 $B(a, r)$의 모든 $s$에서 $r < \operatorname{Re} s$, $|s| < |a| + r$이다. [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (4)를 두 밑 $2k - 1$, $2k$에 쓰고 $k \le 2k - 1$을 쓰면
$$
\begin{aligned}
|e_k(s)| &\le |s|\,(2k - 1)^{-\operatorname{Re} s - 1} \\
&\le (|a| + r)\,k^{-r-1}
\end{aligned}
$$
이다([[real-power|양수의 실수 거듭제곱]]의 (6)). $1 < r + 1$이므로 [[p-series|p-급수]]의 (1)에 의해 오른쪽을 항으로 하는 급수는 수렴한다. $e_k$는 정함수이므로([[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (1)) [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 원판마다 누르는 조건이 성립하고, 그 (1), (2)에 의해 급수는 절대수렴하며 $E$는 정칙함수이다.

**2.** 먼저 $1 < \operatorname{Re} s$라 하자. 자연수 $K$에서
$$
\begin{aligned}
\sum_{k=1}^{K} e_k(s) &= \sum_{n=1}^{2K} n^{-s} - 2 \sum_{k=1}^{K} (2k)^{-s} \\
&= \sum_{n=1}^{2K} n^{-s} - 2^{1-s} \sum_{k=1}^{K} k^{-s}
\end{aligned}
$$
이다. $1$부터 $2K$까지의 항을 홀수째와 짝수째로 나누고 짝수째 항을 두 번 뺀 것이며, 둘째 등식은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)의 (i), (ii)이다. $K$가 커지면 오른쪽은 $\zeta(s) - 2^{1-s} \zeta(s)$로 수렴하므로([[convergence-of-complex-sequences|복소수열의 수렴]]의 (2)와 [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (1), (2)) $E(s) = (1 - 2^{1-s})\,\zeta(s)$이다. 양변에 $s - 1$을 곱하면 $\mathbb{H}_1$의 모든 $s$에서
$$
(s - 1)\,E(s) = \bigl(1 - 2^{1-s}\bigr)\,\mathsf{Z}(s)
$$
이다. 양쪽은 모두 $\mathbb{H}_0$ 위의 정칙함수이고, $\mathbb{H}_0$은 영역이며 $\mathbb{H}_1 \subseteq \mathbb{H}_0$은 공집합이 아닌 열린집합이다(오른쪽 반평면의 (1), (2)). [[identity-theorem|일치 정리]]의 (3)에 의해 이 등식은 $\mathbb{H}_0$의 모든 $s$에서 성립한다. $s \ne 1$이면 $s - 1$로 나누어 $E(s) = (1 - 2^{1-s})\,\zeta(s)$를 얻는다.

**3.** 2의 증명에서 얻은 등식을 $s \ne 1$에서 $s - 1$로 나누면
$$
E(s) = \frac{1 - 2^{1-s}}{s - 1}\,\mathsf{Z}(s)
$$
이다. $p(s) = 1 - 2^{1-s}$은 $p(1) = 0$이고, 양수의 복소 거듭제곱의 미분과 적분의 (1)에 의해 $p'(s) = (\ln 2)\,2^{1-s}$이므로 $p'(1) = \ln 2$이다. 따라서 $s \to 1$일 때 $p(s)/(s - 1) = (p(s) - p(1))/(s - 1)$은 $\ln 2$로 수렴하고, $\mathsf{Z}(s)$는 연속이므로 $\mathsf{Z}(1) = 1$로 수렴한다. $E$도 $1$에서 연속이므로 $E(1) = \ln 2$이다. 곧
$$
\sum_{k=1}^{\infty} \Bigl( \frac{1}{2k - 1} - \frac{1}{2k} \Bigr) = \ln 2
$$
이다. 이것은 [[logarithm-power-series|로그함수의 멱급수]]의 (2)의 값과 같다.

**4.** $u > 0$이면 양수의 실수 거듭제곱의 (6)의 (ii)에 의해 모든 $k$에서 $e_k(u) = (2k - 1)^{-u} - (2k)^{-u} > 0$이므로 $E(u) \ge e_1(u) > 0$이다. $0 < u < 1$이면 $2^{1-u} > 1$이므로 $1 - 2^{1-u} < 0$이다. 2에 의해 $\zeta(u) = E(u)/(1 - 2^{1-u}) < 0$이다.

**5.** $s_k \ne 1$이고 $\operatorname{Re} s_k = 1$이므로 2를 쓸 수 있다. 거듭제곱의 정의와 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $2^{1 - s_k} = \exp(-2 \pi i k) = 1$이고 $E(s_k) = 0 \cdot \zeta(s_k) = 0$이다.
:::

:::exercise[직선 위의 부분합]
$t$를 $0$이 아닌 실수라 하고, 자연수 $N$에 대하여 $T_N = \displaystyle\sum_{n=1}^{N} n^{-1-it}$으로 둔다.
1. 복소수열 $(T_N)$이 유계임을 보여라.
2. $(T_N)$이 수렴하면, 복소수 $L \ne 0$이 있어 $n$번째 항이 $n^{-it}$인 복소수열이 $L$로 수렴함을 보여라.
3. $(T_N)$은 수렴하지 않음을 보여라.
:::

:::solution
$s = 1 + it$로 두면 $s \ne 1$이고 $s - 1 = it$, $1 - s = -it$이다. [[regularized-zeta-function|함수 Z]]의 (4)에 의해
$$
it\,T_N = \mathsf{Z}_N(s) - (N + 1)^{-it}
$$
이고 $(\mathsf{Z}_N(s))$는 $\mathsf{Z}(s)$로 수렴한다.

**1.** [[convergence-of-complex-sequences|복소수열의 수렴]]의 (4)에 의해 모든 $N$에서 $|\mathsf{Z}_N(s)| \le B$인 실수 $B$가 있다. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (2)에 의해 $|(N + 1)^{-it}| = (N + 1)^0 = 1$이므로 $|T_N| \le (B + 1)/|t|$이다.

**2.** $(T_N)$이 수렴하면 $(N + 1)^{-it} = \mathsf{Z}_N(s) - it\,T_N$도 [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (1), (2)에 의해 어떤 복소수 $L$로 수렴한다. 곧 $n$번째 항이 $n^{-it}$인 복소수열은 $1$번째 항을 뺀 나머지가 $L$로 수렴하므로 $L$로 수렴한다. 절댓값은 모두 $1$이므로 같은 항목의 (4)에 의해 $|L| = 1$이고, 특히 $L \ne 0$이다.

**3.** $(T_N)$이 수렴한다고 하고 2의 $L$을 쓰자. $q$를 $2$ 또는 $3$이라 하자. $n$번째 항이 $(qn)^{-it}$인 복소수열은 $(n^{-it})$의 부분수열이므로 복소수열의 수렴의 (2)에 의해 $L$로 수렴한다. 한편 $(qn)^{-it} = q^{-it}\,n^{-it}$이므로 이 수열은 $q^{-it} L$로도 수렴한다. 극한은 하나뿐이고 $L \ne 0$이므로 $q^{-it} = 1$, 곧 $\exp(-it \ln q) = 1$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 정수 $a$, $b$가 있어
$$
t \ln 2 = 2 \pi a, \qquad t \ln 3 = 2 \pi b
$$
이다. $t \ln 2$와 $t \ln 3$은 $0$이 아니므로 $a \ne 0$, $b \ne 0$이다. 첫 등식에 $b$를, 둘째 등식에 $a$를 곱하면 오른쪽이 같으므로 $tb \ln 2 = ta \ln 3$이고, $t$로 나누고 절댓값을 쓰면 $|b| \ln 2 = |a| \ln 3$이다. [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\ln(2^{|b|}) = \ln(3^{|a|})$이고, 자연로그는 순증가이므로 $2^{|b|} = 3^{|a|}$이다. $|b| \ge 1$이므로 왼쪽은 짝수이다. 홀수끼리의 곱 $(2c + 1)(2d + 1) = 2(2cd + c + d) + 1$은 홀수이므로 오른쪽 $3^{|a|}$은 홀수이다. 짝수이면서 홀수인 정수는 없으므로([[even-and-odd|짝수와 홀수]]) 모순이다.
:::

:::exercise[정수에서의 값과 연장의 유일성]
1. $h(s) = \zeta(s) + \exp(2 \pi i s) - 1$로 정한 정칙함수 $h : \mathbb{H}_0 - \{1\} \to \mathbb{C}$가 $2$ 이상인 모든 정수 $n$에서 $h(n) = \zeta(n)$이지만 $\zeta$와 다른 함수임을 보여라.
2. 정칙함수 $h : \mathbb{H}_0 - \{1\} \to \mathbb{C}$가 모든 자연수 $n$에서
   $$
   h\Bigl(2 + \frac{1}{n}\Bigr) = \zeta\Bigl(2 + \frac{1}{n}\Bigr)
   $$
   이면 $h = \zeta$임을 보여라.
3. 1과 2의 점들은 모두 무한히 많다. 결론이 갈리는 까닭은 무엇인가?
:::

:::solution
**1.** $n$이 정수이면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $\exp(2 \pi i n) = 1$이므로 $h(n) = \zeta(n)$이다. $s = \frac{3}{2}$에서는 $\exp(3 \pi i) = \exp(2 \pi i) \exp(\pi i) = -1$이므로
$$
h\Bigl(\frac{3}{2}\Bigr) = \zeta\Bigl(\frac{3}{2}\Bigr) - 2 \ne \zeta\Bigl(\frac{3}{2}\Bigr)
$$
이다.

**2.** $E = \{s \in \mathbb{H}_1 : h(s) = \zeta(s)\}$로 두자. 모든 자연수 $n$에서 $2 + \frac{1}{n} \in E$이고, 이 점들은 $2$와 다르며 $2$에 얼마든지 가깝다. 따라서 [[limit-of-complex-function|복소함수의 극한]]의 (1)의 (i)에 의해 $2$는 $E$의 집적점이고, $2 \in \mathbb{H}_1$이다. $\mathbb{H}_1$은 [[right-half-plane|오른쪽 반평면]]의 (1)에 의해 영역이고 $h$와 $\zeta$는 $\mathbb{H}_1$에서 정칙이므로, [[identity-theorem|일치 정리]]의 (2)에 의해 $\mathbb{H}_1$의 모든 점에서 $h = \zeta$이다. [[zeta-continuation|제타 함수의 연장]]의 (3)의 (ii)에 의해 $\mathbb{H}_0 - \{1\}$ 전체에서 $h = \zeta$이다.

**3.** 일치 정리는 두 함수가 같은 점의 집합이 영역 안에 집적점을 가질 것을 요구한다. 2의 점들은 영역의 점 $2$에 모인다. 1의 정수들은 서로의 거리가 $1$ 이상이므로 어떤 복소수도 그 집합의 집적점이 아니고(어떤 점에서든 반지름 $\frac{1}{2}$인 열린 공에 든 정수는 많아야 하나이고, 그 정수가 중심과 다르면 반지름을 더 줄여 뺄 수 있다), 일치 정리를 쓸 수 없다.
:::
