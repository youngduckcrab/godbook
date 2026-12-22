---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[계수 5, 8, 4, 1인 부등식]
1. 모든 실수 $x$에서
   $$
   \begin{aligned}
   &5 + 8 \cos x \\
   &\quad + 4 \cos(2x) + \cos(3x) \\
   &= (1 + \cos x)(1 + 2 \cos x)^2 \\
   &\ge 0
   \end{aligned}
   $$
   임을 보여라.
2. $1 < u$이고 $t$가 실수일 때, $s_j = u + ijt$($0 \le j \le 3$)로 두면
   $$
   \begin{aligned}
   \operatorname{Re}\Bigl( &-5\,\frac{\zeta'(s_0)}{\zeta(s_0)} - 8\,\frac{\zeta'(s_1)}{\zeta(s_1)} \\
   &- 4\,\frac{\zeta'(s_2)}{\zeta(s_2)} - \frac{\zeta'(s_3)}{\zeta(s_3)} \Bigr) \ge 0
   \end{aligned}
   $$
   임을 보여라.
3. $t \ne 0$일 때 2에서 $5 - 8\,m_{1+it} - 4\,m_{1+2it} - m_{1+3it} \ge 0$을 끌어내고, $\zeta(1 + it) \ne 0$임을 다시 보여라. 여기서 $m_a$는 [[regularized-zeta-near-the-line|Z 의 영점과 로그 도함수의 극한]]의 것이다. (이 문제에서는 [[zeta-nonvanishing-on-the-line|직선 Re s = 1 위에서 제타 함수는 0이 아니다]]를 쓰지 않는다.)
:::

:::solution
**1.** $c = \cos x$로 두자. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3), (4)에 의해 $\cos(2x) = 2c^2 - 1$, $\cos(3x) = 4c^3 - 3c$이므로 왼쪽은
$$
\begin{aligned}
&5 + 8c + 4(2c^2 - 1) + 4c^3 - 3c \\
&\quad = 4c^3 + 8c^2 + 5c + 1
\end{aligned}
$$
이고, $(1 + c)(1 + 2c)^2 = (1 + c)(1 + 4c + 4c^2) = 1 + 5c + 8c^2 + 4c^3$과 같다. $-1 \le c$([[cosine-and-sine|코사인과 사인]]의 (4))이므로 두 인수는 모두 $0$ 이상이다.

**2.** [[logarithmic-derivative-of-zeta|제타 함수의 로그 도함수]]의 (3)을 $s_0$, $s_1$, $s_2$, $s_3$에 쓰고 급수의 선형성([[sum-of-a-series|급수의 합의 기호]]의 (3))을 쓰면, 왼쪽은 $n$번째 항이
$$
\begin{aligned}
&\Lambda(n)\,n^{-u} \bigl( 5 + 8 \cos(t \ln n) \\
&\quad + 4 \cos(2t \ln n) + \cos(3t \ln n) \bigr)
\end{aligned}
$$
인 실수열의 급수의 합이다. $\Lambda(n) \ge 0$이고([[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (ii)) $n^{-u} > 0$이며, 괄호 안은 1에 $x = t \ln n$을 넣은 값이므로 $0$ 이상이다. 따라서 합도 $0$ 이상이다.

**3.** $u = 1 + v$($v > 0$)로 두고 $a_j = 1 + ijt$로 쓰면 $s_j = a_j + v$이다. [[zeta-continuation|제타 함수의 연장]]의 (7)에 의해
$$
\begin{aligned}
-v\,\frac{\zeta'(a_j + v)}{\zeta(a_j + v)} &= \frac{v}{v + ijt} \\
&\quad - v\,\frac{\mathsf{Z}'(a_j + v)}{\mathsf{Z}(a_j + v)}
\end{aligned}
$$
이다. $v$가 $0$으로 갈 때 첫 항은 $j = 0$이면 늘 $1$이고, $j \ge 1$이면 $|v/(v + ijt)| \le v/(j|t|)$이므로 $0$으로 간다. 둘째 항의 $v\,\mathsf{Z}'(a_j + v)/\mathsf{Z}(a_j + v)$는 Z 의 영점과 로그 도함수의 극한의 (3)에 의해 $m_{a_j}$로 간다. 따라서 2의 부등식에 $v$를 곱한 왼쪽은
$$
\begin{aligned}
&5(1 - m_1) - 8\,m_{1+it} \\
&\quad - 4\,m_{1+2it} - m_{1+3it}
\end{aligned}
$$
로 가고, 모든 $v > 0$에서 $0$ 이상이므로 이 극한도 $0$ 이상이다([[one-sided-limit|한쪽 극한]]의 (5)의 (vi)과 (8)). Z 의 영점과 로그 도함수의 극한의 (1)에 의해 $m_1 = 0$이므로 보이려는 부등식을 얻는다.

같은 (1)에 의해 $m_{1+2it} \ge 0$, $m_{1+3it} \ge 0$이므로 $8\,m_{1+it} \le 5$이다. $m_{1+it}$는 $0$ 이상인 정수이므로 $m_{1+it} = 0$이고, 다시 (1)에 의해 $\mathsf{Z}(1 + it) \ne 0$이다. 제타 함수의 연장의 (4)에 의해 $\zeta(1 + it) \ne 0$이다.
:::

:::exercise[폰 망골트 함수에 코사인을 곱한 급수의 극한]
1. $t$가 $0$이 아닌 실수이면
   $$
   \begin{aligned}
   &\lim_{v \to 0^+} v \sum_{n=1}^{\infty} \Lambda(n)\,n^{-1-v} \\
   &\qquad \cdot \cos(t \ln n) = 0
   \end{aligned}
   $$
   이고, $t = 0$이면 이 극한이 $1$임을 보여라.
2. $t \ne 0$이면
   $$
   \begin{aligned}
   &\lim_{v \to 0^+} v \sum_{n=1}^{\infty} \Lambda(n)\,n^{-1-v} \\
   &\qquad \cdot (\cos(t \ln n))^2 = \frac{1}{2}
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
**1.** $v > 0$이라 하고 $s = 1 + v + it$로 두자. [[logarithmic-derivative-of-zeta|제타 함수의 로그 도함수]]의 (3)과 [[regularized-log-derivative|로그 도함수의 연장]]의 (2)에 의해
$$
\begin{aligned}
&\sum_{n=1}^{\infty} \Lambda(n)\,n^{-1-v} \cos(t \ln n) \\
&\quad = \operatorname{Re} \frac{1}{v + it} - \operatorname{Re} \frac{\mathsf{Z}'(1 + it + v)}{\mathsf{Z}(1 + it + v)}
\end{aligned}
$$
이다. 로그 도함수의 연장의 (1)에 의해 $\mathsf{Z}'/\mathsf{Z}$는 $1 + it$를 원소로 갖는 열린집합 $W$에서 정칙이므로 $1 + it$에서 연속이다. 따라서 $\eta > 0$과 실수 $M$이 있어 $0 < v < \eta$이면 $|\mathsf{Z}'(1 + it + v)/\mathsf{Z}(1 + it + v)| \le M$이고, 둘째 항에 $v$를 곱한 것의 절댓값은 $vM$ 이하여서 $0$으로 간다.

첫 항에 $v$를 곱한 것은 $\operatorname{Re}\bigl(v/(v + it)\bigr)$이다. $t = 0$이면 이 값은 늘 $1$이므로 극한은 $1 - 0 = 1$이다. $t \ne 0$이면 $|v + it| \ge |t|$이므로 절댓값이 $v/|t|$ 이하이고 $0$으로 간다. 이때 극한은 $0$이다.

**2.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $(\cos x)^2 = \frac{1}{2}(1 + \cos(2x))$이다. $x = t \ln n$으로 두고 [[sum-of-a-series|급수의 합의 기호]]의 (3)을 쓰면
$$
\begin{aligned}
&v \sum_{n=1}^{\infty} \Lambda(n)\,n^{-1-v} \\
&\qquad \cdot (\cos(t \ln n))^2 \\
&\quad = \frac{1}{2}\,v \sum_{n=1}^{\infty} \Lambda(n)\,n^{-1-v} \\
&\qquad + \frac{1}{2}\,v \sum_{n=1}^{\infty} \Lambda(n)\,n^{-1-v} \\
&\qquad\qquad \cdot \cos(2t \ln n)
\end{aligned}
$$
이다. $2t \ne 0$이므로 1에 의해 오른쪽은 $\frac{1}{2} \cdot 1 + \frac{1}{2} \cdot 0 = \frac{1}{2}$로 수렴한다([[one-sided-limit|한쪽 극한]]의 (5)의 (ii)와 (8)).
:::

:::exercise[뫼비우스 함수의 급수를 1의 오른쪽에서]
1. $\mathbb{H}_0$의 열린집합 $W = \{s \in \mathbb{H}_0 : \mathsf{Z}(s) \ne 0\}$에서 $R(s) = \dfrac{s - 1}{\mathsf{Z}(s)}$로 정한 함수가 정칙이고, $1 < \operatorname{Re} s$이면 $R(s) = \displaystyle\sum_{n=1}^{\infty} \mu(n)\,n^{-s}$임을 보여라.
2. 다음을 보여라.
   $$
   \begin{aligned}
   \lim_{u \to 1^+} \sum_{n=1}^{\infty} \mu(n)\,n^{-u} &= 0, \\
   \lim_{u \to 1^+} \sum_{n=1}^{\infty} \mu(n)(\ln n)\,n^{-u} &= -1
   \end{aligned}
   $$
3. $t$가 $0$이 아닌 실수일 때 $u \to 1^+$이면 $\displaystyle\sum_{n=1}^{\infty} \mu(n)\,n^{-u-it}$이 $0$이 아닌 복소수로 수렴함을 보여라.
:::

:::solution
**1.** [[regularized-log-derivative|로그 도함수의 연장]]의 (1)에 의해 $W$는 열린집합이고 $1 \le \operatorname{Re} s$인 모든 $s$를 원소로 갖는다. $\mathsf{Z}$는 $W$에서 $0$이 아닌 정칙함수이므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)에 의해 $R$은 정칙이다. $1 < \operatorname{Re} s$이면 [[regularized-zeta-function|함수 Z]]의 (3)에 의해 $\mathsf{Z}(s) = (s - 1)\,\zeta(s)$이므로 $R(s) = 1/\zeta(s)$이고, [[zeta-times-mobius-series|제타 함수의 역수]]의 (2)에 의해 이것은 $\sum_{n=1}^{\infty} \mu(n)\,n^{-s}$이다.

**2.** $R$은 $1$에서 연속이고 $R(1) = 0/\mathsf{Z}(1) = 0$이다. 따라서 $u > 1$이 $1$로 가면 $R(u) = \sum_{n=1}^{\infty} \mu(n)\,n^{-u}$은 $0$으로 간다.

제타 함수의 역수의 (1)에 의해 $1 < c$인 모든 $c$에서 $\sum |\mu(n)|\,n^{-c}$이 수렴하므로, [[dirichlet-series|디리클레 급수]]의 (3)의 (ii)에 의해 $1 < \operatorname{Re} s$에서
$$
R'(s) = -\sum_{n=1}^{\infty} \mu(n)(\ln n)\,n^{-s}
$$
이다. 한편 몫의 미분에서
$$
R'(1) = \frac{\mathsf{Z}(1) - 0 \cdot \mathsf{Z}'(1)}{\mathsf{Z}(1)^2} = 1
$$
이다. 정칙함수의 도함수 $R'$도 정칙이므로([[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)) $1$에서 연속이고, $u \to 1^+$이면 $\sum_{n=1}^{\infty} \mu(n)(\ln n)\,n^{-u} = -R'(u)$는 $-1$로 간다.

**3.** $1 + it \in W$이므로 $R$은 $1 + it$에서 연속이고, $u \to 1^+$이면 $\sum_{n=1}^{\infty} \mu(n)\,n^{-u-it} = R(u + it)$는
$$
R(1 + it) = \frac{it}{\mathsf{Z}(1 + it)} \ne 0
$$
으로 간다.
:::

:::exercise[유계인 띠에서 제타 함수의 아래 한계]
$T$를 양의 실수라 하자. 양의 실수 $c$가 있어, $1 \le \operatorname{Re} s$이고 $|\operatorname{Im} s| \le T$이며 $s \ne 1$인 모든 복소수 $s$에서 $|\zeta(s)| \ge c$임을 다음 순서로 보여라.
1. $2 \le \operatorname{Re} s$이면 $|\zeta(s)| \ge \dfrac{1}{2}$이다.
2. $1 \le \operatorname{Re} s \le 2$, $|\operatorname{Im} s| \le T$, $s \ne 1$인 $s$에서 $\dfrac{1}{|\zeta(s)|}$은 어떤 실수 $M > 0$ 이하이다.
:::

:::solution
**1.** $u = \operatorname{Re} s \ge 2$이면 [[zeta-times-mobius-series|제타 함수의 역수]]의 (3)에 의해
$$
|\zeta(s)| \ge \frac{u - 1}{u} = 1 - \frac{1}{u} \ge \frac{1}{2}
$$
이다.

**2.** $K = \{s \in \mathbb{C} : 1 \le \operatorname{Re} s \le 2,\ |\operatorname{Im} s| \le T\}$로 두자. $K$는 유계이고, $\operatorname{Re}$와 $\operatorname{Im}$이 연속이므로 닫힌집합이다. [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)에 의해 $K$는 $\mathbb{C}$의 콤팩트 부분집합이다. [[zeta-nonvanishing-on-the-line|직선 Re s = 1 위에서 제타 함수는 0이 아니다]]의 (2)에 의해 $K$의 모든 $s$에서 $\mathsf{Z}(s) \ne 0$이므로, $R(s) = (s - 1)/\mathsf{Z}(s)$는 $K$에서 연속이다([[continuity-of-complex-operations|복소수 연산의 연속]]의 (4)의 (i)). 복소평면의 콤팩트 집합의 (4)의 (ii)에 의해 $K$의 모든 $s$에서 $|R(s)| \le M$인 실수 $M$이 있다. $R(2) = 1/\mathsf{Z}(2) \ne 0$이므로 $M > 0$이다. $s \in K$이고 $s \ne 1$이면 $\zeta(s) = \mathsf{Z}(s)/(s - 1) \ne 0$이고
$$
\frac{1}{|\zeta(s)|} = |R(s)| \le M
$$
이다.

**결론.** $c = \min\{1/2,\ 1/M\}$로 두면 $c > 0$이다. 문제의 조건을 만족하는 $s$는 $2 \le \operatorname{Re} s$이거나 $K$의 원소이므로, 1과 2에 의해 $|\zeta(s)| \ge c$이다. ($s = 1$에서 $\zeta$는 정해지지 않지만, 증명에서는 $1$에서도 정해지는 $R$을 써서 $1$을 품은 콤팩트 집합 $K$ 위에서 어림했다.)
:::

:::exercise[허수부가 유계인 곳에서 직선의 왼쪽]
$T$를 양의 실수라 하자. 양의 실수 $\delta < 1$이 있어, $1 - \delta \le \operatorname{Re} s$이고 $|\operatorname{Im} s| \le T$인 모든 복소수 $s$에서 $\mathsf{Z}(s) \ne 0$임을 보여라.
:::

:::solution
$$
\begin{aligned}
K &= \{s \in \mathbb{C} : \\
&\qquad \tfrac{1}{2} \le \operatorname{Re} s \le 1, \\
&\qquad |\operatorname{Im} s| \le T\}, \\
D &= \{s \in K : \mathsf{Z}(s) = 0\}
\end{aligned}
$$
으로 두자. $K$는 닫힌집합이고 유계이므로 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)에 의해 콤팩트이고, $K \subseteq \mathbb{H}_0$이다. [[regularized-zeta-function|함수 Z]]의 (1)에 의해 $\mathsf{Z}$는 정칙함수이므로, [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)에 의해 $W = \{s \in \mathbb{H}_0 : \mathsf{Z}(s) \ne 0\}$은 $\mathbb{C}$의 열린집합이다. $D = K \cap (\mathbb{C} - W)$는 두 닫힌집합의 교집합이므로 닫힌집합이고, 유계이므로 역시 콤팩트이다.

*$D$가 공집합일 때.* $\delta = \frac{1}{2}$로 둔다.

*$D$가 공집합이 아닐 때.* $\operatorname{Re}$는 연속이므로 복소평면의 콤팩트 집합의 (4)의 (i)에 의해, $D$의 모든 $s$에서 $\operatorname{Re} s \le \operatorname{Re} s_0$인 $s_0 \in D$가 있다. $\beta = \operatorname{Re} s_0$으로 두면 $\frac{1}{2} \le \beta \le 1$이고, $\mathsf{Z}(s_0) = 0$이므로 [[zeta-nonvanishing-on-the-line|직선 Re s = 1 위에서 제타 함수는 0이 아니다]]의 (2)에 의해 $\beta < 1$이다. $\delta = \dfrac{1 - \beta}{2}$로 두면 $0 < \delta \le \frac{1}{4}$이고 $1 - \delta = \dfrac{1 + \beta}{2} > \beta$이다.

어느 경우나 이 $\delta$가 조건을 만족한다. $1 - \delta \le \operatorname{Re} s$이고 $|\operatorname{Im} s| \le T$라 하자. $1 < \operatorname{Re} s$이면 같은 정리의 (2)에 의해 $\mathsf{Z}(s) \ne 0$이다. $\operatorname{Re} s \le 1$이면 $\delta \le \frac{1}{2}$이므로 $s \in K$이다. $D$가 공집합이면 곧바로 $\mathsf{Z}(s) \ne 0$이고, 공집합이 아니면 $\operatorname{Re} s \ge 1 - \delta > \beta$이므로 $s \notin D$, 곧 $\mathsf{Z}(s) \ne 0$이다.
:::

:::exercise[직선 위에 영점이 있는 디리클레 급수]
$F(s) = \bigl(1 - 2^{1-s}\bigr)\,\zeta(s)$($s \in \mathbb{H}_0 - \{1\}$)로 두고 $t_0 = \dfrac{2 \pi}{\ln 2}$라 하자.
1. $0$이 아닌 모든 정수 $k$에서 $F(1 + i k t_0) = 0$임을 보여라.
2. $1 < \operatorname{Re} s$에서 $F(s) \ne 0$이고 $-\dfrac{F'(s)}{F(s)} = \displaystyle\sum_{n=1}^{\infty} b(n)\,n^{-s}$임을 보여라. 여기서 산술함수 $b$는 $n = 2^k$($k$는 자연수)이면 $b(n) = (1 - 2^k) \ln 2$, 그 밖의 $n$에서는 $b(n) = \Lambda(n)$이다.
3. $v > 0$이 $0$으로 갈 때
   $$
   \begin{aligned}
   \operatorname{Re}\Bigl( &-3\,\frac{F'(1 + v)}{F(1 + v)} \\
   &- 4\,\frac{F'(1 + v + i t_0)}{F(1 + v + i t_0)} \\
   &- \frac{F'(1 + v + 2 i t_0)}{F(1 + v + 2 i t_0)} \Bigr) \cdot v
   \end{aligned}
   $$
   의 극한을 구하라. 같은 셈을 $\zeta$에 하면 모든 $v$에서 $0$ 이상인데, $F$에서는 [[three-four-one-inequality|3-4-1 부등식]]을 쓴 증명의 어느 곳이 막히는가?
:::

:::solution
**1.** $1 + ikt_0 \in \mathbb{H}_0 - \{1\}$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해
$$
\begin{aligned}
2^{-ikt_0} &= \exp(-ikt_0 \ln 2) \\
&= \exp(-2 \pi i k) = 1
\end{aligned}
$$
이므로 첫 인수가 $0$이다.

**2.** $1 < \operatorname{Re} s$이면 $|2^{1-s}| = 2^{1 - \operatorname{Re} s} < 1$이므로 $1 - 2^{1-s} \ne 0$이고, [[zeta-times-mobius-series|제타 함수의 역수]]의 (2)에 의해 $\zeta(s) \ne 0$이다. 따라서 $F(s) \ne 0$이다. [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (1)에 의해 $1 - 2^{1-s}$의 도함수는 $(\ln 2)\,2^{1-s}$이므로 곱의 법칙에서
$$
-\frac{F'(s)}{F(s)} = -\frac{\zeta'(s)}{\zeta(s)} - \frac{(\ln 2)\,2^{1-s}}{1 - 2^{1-s}}
$$
이다. $w = 2^{1-s}$은 $|w| < 1$이므로 등비급수([[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)의 (i))에 의해
$$
\begin{aligned}
\frac{(\ln 2)\,w}{1 - w} &= \sum_{k=1}^{\infty} (\ln 2)\,w^k \\
&= \sum_{k=1}^{\infty} (\ln 2)\,2^k (2^k)^{-s}
\end{aligned}
$$
이다. 이것은 $n = 2^k$에서 값이 $2^k \ln 2$이고 그 밖의 $n$에서 $0$인 산술함수의 디리클레 급수의 합이다. (그 $N$번째 부분합은 $2^K \le N < 2^{K+1}$인 $K \ge 0$까지의 $k$에 대한 부분합이고, $N$이 커지면 $K$도 한없이 커진다.) [[logarithmic-derivative-of-zeta|제타 함수의 로그 도함수]]의 (2)의 급수에서 이것을 항마다 빼면 $n = 2^k$에서의 계수는 $\Lambda(2^k) - 2^k \ln 2 = (1 - 2^k) \ln 2$이고 다른 $n$에서는 $\Lambda(n)$이다.

**3.** $j = 0, 1, 2$에 대하여 $s_j = 1 + v + ijt_0$로 두자. 1의 계산에서 $2^{-ijt_0} = 1$이므로 $2^{1 - s_j} = 2^{-v}$이고, 2의 식에서
$$
\begin{aligned}
-v\,\frac{F'(s_j)}{F(s_j)} &= -v\,\frac{\zeta'(s_j)}{\zeta(s_j)} \\
&\quad - \frac{v\,(\ln 2)\,2^{-v}}{1 - 2^{-v}}
\end{aligned}
$$
이다.

둘째 항을 보자. $x$에서의 값이 $2^{-x}$인 실함수의 $0$에서의 미분계수는 $-\ln 2$이므로([[real-power|양수의 실수 거듭제곱]]의 (7)의 (i)을 밑 $\frac{1}{2}$에 쓴다) $(1 - 2^{-v})/v$는 $\ln 2$로 가고, $2^{-v}$은 $1$로 간다. 따라서 빼는 항은 $1$로 간다.

첫 항을 보자. [[regularized-log-derivative|로그 도함수의 연장]]의 (2)에 의해
$$
-v\,\frac{\zeta'(s_j)}{\zeta(s_j)} = \frac{v}{v + ijt_0} - v\,\frac{\mathsf{Z}'(s_j)}{\mathsf{Z}(s_j)}
$$
이고, 그 (1)에 의해 $\mathsf{Z}'/\mathsf{Z}$는 $1 + ijt_0$에서 연속이므로 둘째 항은 $0$으로 간다. $v/(v + ijt_0)$는 $j = 0$이면 $1$이고, $j = 1, 2$이면 절댓값이 $v/(j t_0)$ 이하여서 $0$으로 간다.

그러므로 $-v F'(s_j)/F(s_j)$는 $j = 0$이면 $1 - 1 = 0$으로, $j = 1, 2$이면 $0 - 1 = -1$로 가고, 구하는 극한은
$$
3 \cdot 0 + 4 \cdot (-1) + (-1) = -5
$$
이다. 특히 $0$에 가까운 $v > 0$에서 괄호의 실수부는 음수이다.

막히는 곳은 계수의 부호이다. $\zeta$에서는 [[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (ii)에 의해 $\Lambda(n) \ge 0$이므로, 3-4-1 부등식의 (1)의 $0$ 이상인 수에 $\Lambda(n)\,n^{-u}$을 곱해 더한 것이 $0$ 이상이다. $F$에서는 2의 $b(2^k) = (1 - 2^k) \ln 2$가 음수이므로 항마다 $0$ 이상이라는 말을 할 수 없다. 실제로 $F$는 직선 $\operatorname{Re} s = 1$ 위의 점 $1 + ikt_0$($k \ne 0$)에서 $0$이다.
:::
