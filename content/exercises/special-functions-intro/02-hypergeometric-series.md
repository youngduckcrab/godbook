---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[이웃한 항의 비로 매개변수 읽기]
1. $a$, $b$, $w$는 복소수이고 $c \in P$라 하자. 0부터 번호가 붙은 복소수열 $(t_n)_{n \ge 0}$이 $t_0 = 1$이고 $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   &(n + c)(n + 1)\,t_{n+1} \\
   &\quad = (n + a)(n + b)\,w\,t_n
   \end{aligned}
   $$
   이면, 모든 $n$에서
   $$
   t_n = \frac{a^{\overline{n}}\,b^{\overline{n}}}{c^{\overline{n}}\,n!}\,w^n
   $$
   임을 보여라.
2. $|z| < \frac{1}{4}$인 복소수 $z$에서 다음 급수의 합을 ${}_2F_1$로 써라.
   $$
   \sum_{n=0}^{\infty} \frac{1}{n + 1}\binom{2n}{n} z^n
   $$
3. 2의 급수가 $z = \frac{1}{4}$에서도 수렴함을 보이고 합을 구하여라.
:::

:::solution
**1.** $n = 0$이면 양쪽이 모두 $1$이다. $n$에서 성립하면, $c \in P$이므로 $n + c \ne 0$이고
$$
\begin{aligned}
t_{n+1} &= \frac{(n + a)(n + b)}{(n + c)(n + 1)}\,w\,t_n \\
&= \frac{a^{\overline{n+1}}\,b^{\overline{n+1}}}{c^{\overline{n+1}}\,(n + 1)!}\,w^{n+1}
\end{aligned}
$$
이다. 둘째 등호는 [[rising-factorial|올림 계승]]의 (1)이다.

**2.** $t_n = \frac{1}{n + 1}\binom{2n}{n}z^n$으로 두면 $t_0 = 1$이다.
$$
\begin{aligned}
&\binom{2n + 2}{n + 1} \\
&\quad = \frac{(2n + 2)(2n + 1)}{(n + 1)^2}\binom{2n}{n} \\
&\quad = \frac{4(n + \frac{1}{2})}{n + 1}\binom{2n}{n}
\end{aligned}
$$
이므로
$$
\begin{aligned}
(n + 2)\,t_{n+1} &= \frac{4(n + \frac{1}{2})}{n + 1}\binom{2n}{n} z^{n+1} \\
&= 4\Bigl(n + \frac{1}{2}\Bigr) z\,t_n
\end{aligned}
$$
이다. 양쪽에 $n + 1$을 곱하면 $a = \frac{1}{2}$, $b = 1$, $c = 2$, $w = 4z$인 1의 조건이다. 따라서 합은 ${}_2F_1\bigl(\frac{1}{2}, 1; 2; 4z\bigr)$이다. $|4z| < 1$이므로 급수는 수렴한다([[hypergeometric-series|초기하급수]]의 (1)).

**3.** $z = \frac{1}{4}$이면 1에 의해 이 급수는 변수가 $1$인 초기하급수이고, $c - a - b = \frac{1}{2} > 0$이므로 수렴한다([[hypergeometric-series-on-the-unit-circle|수렴원 위의 초기하급수]]의 (2)). [[gauss-summation-theorem|가우스의 합 공식]]의 (1)과 $\Gamma\bigl(\frac{3}{2}\bigr) = \frac{\sqrt{\pi}}{2}$([[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (1), (2))에 의해
$$
\begin{aligned}
&\sum_{n=0}^{\infty} \frac{1}{4^n(n + 1)}\binom{2n}{n} \\
&\quad = \frac{\Gamma(2)\,\Gamma(\frac{1}{2})}{\Gamma(\frac{3}{2})\,\Gamma(1)} = 2
\end{aligned}
$$
이다.
:::

:::exercise[부호가 바뀌는 이항계수의 합]
$n$은 $0$ 이상인 정수이다.

1. $x \in P$이면
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} (-1)^k\binom{n}{k}\frac{x}{x + k} \\
   &\quad = \frac{n!}{(x + 1)^{\overline{n}}}
   \end{aligned}
   $$
   임을 보여라.
2. 다음을 보이고, $n = 3$일 때 왼쪽을 직접 계산해 확인하여라.
   $$
   \sum_{k=0}^{n} \frac{(-1)^k}{2k + 1}\binom{n}{k} = \frac{4^n\,(n!)^2}{(2n + 1)!}
   $$
:::

:::solution
**1.** $x \in P$이면 $x + 1 \in P$이고 $0$ 이상인 모든 정수 $k$에서 $x + k \ne 0$이다. [[rising-factorial|올림 계승]]의 (1)에 의해 $x\,(x + 1)^{\overline{k}} = x^{\overline{k+1}} = x^{\overline{k}}\,(x + k)$이므로
$$
\frac{x^{\overline{k}}}{(x + 1)^{\overline{k}}} = \frac{x}{x + k}
$$
이다. 또 $0 \le k \le n$이면 올림 계승의 (3)에 의해
$$
\begin{aligned}
\frac{(-n)^{\overline{k}}}{k!} &= (-1)^k\,\frac{n!}{k!\,(n - k)!} \\
&= (-1)^k\binom{n}{k}
\end{aligned}
$$
이다. 따라서 왼쪽의 합은 ${}_2F_1(-n, x; x + 1; 1)$이고, [[gauss-summation-theorem|가우스의 합 공식]]의 (2)에 의해 그 값은
$$
\frac{(x + 1 - x)^{\overline{n}}}{(x + 1)^{\overline{n}}} = \frac{n!}{(x + 1)^{\overline{n}}}
$$
이다.

**2.** $x = \frac{1}{2}$이면 $\frac{x}{x + k} = \frac{1}{2k + 1}$이므로 1에 의해 합은 $n!/\bigl(\frac{3}{2}\bigr)^{\overline{n}}$이다. 올림 계승의 (4)에 $a = 2$를 넣으면 $2^{\overline{2n}} = 4^n\,1^{\overline{n}}\bigl(\frac{3}{2}\bigr)^{\overline{n}}$이고, 올림 계승의 (1)에 의해 $2^{\overline{2n}} = 1^{\overline{2n+1}} = (2n + 1)!$이다. 따라서
$$
\Bigl(\frac{3}{2}\Bigr)^{\overline{n}} = \frac{(2n + 1)!}{4^n\,n!}
$$
이고, 이것을 넣으면 구하는 식이다.

$n = 3$이면 왼쪽은
$$
1 - \frac{3}{3} + \frac{3}{5} - \frac{1}{7} = \frac{16}{35}
$$
이고, 오른쪽은 $\frac{64 \cdot 36}{5040} = \frac{16}{35}$이다.
:::

:::exercise[분모의 매개변수를 음의 정수로 보내기]
$b$와 $z$는 복소수이고 $|z| < 1$이다. 복소수 $s$에 대하여 $\exp\bigl(s\operatorname{Log}(1 - z)\bigr)$를 이 문제에서만 $q_s(z)$로 쓴다.

1. $c \in P$이면
   $$
   \begin{aligned}
   &{}_2F_1(c + 1, b; c; z) \\
   &\quad = q_{-b}(z) + \frac{bz}{c}\,q_{-b-1}(z)
   \end{aligned}
   $$
   임을 보여라.
2. $(c_j)$가 모든 항이 $P$의 원소이고 $-2$로 수렴하는 복소수열이라 하자. $j$번째 항이 각각
   $$
   \begin{gathered}
   {}_2F_1(-1, b; c_j; z), \\
   {}_2F_1(c_j + 1, b; c_j; z)
   \end{gathered}
   $$
   인 두 복소수열의 극한을 구하여라.
3. $b = 1$, $z = \frac{1}{2}$일 때 2의 두 극한을 비교하여라. $c_j + 1$이 $-1$로 수렴하는데도 두 극한이 다르면, ${}_2F_1(-1, b; -2; z)$의 값을 극한으로 정하려는 시도에 대하여 무엇을 말할 수 있는가?
4. ${}_2\mathbf{F}_1(-1, b; -2; z)$의 값을 구하여라.
:::

:::solution
**1.** [[rising-factorial|올림 계승]]의 (1)에 의해 $c\,(c + 1)^{\overline{n}} = c^{\overline{n}}\,(c + n)$이고 $c \ne 0$, $c^{\overline{n}} \ne 0$이므로 $(c + 1)^{\overline{n}}/c^{\overline{n}} = 1 + \frac{n}{c}$이다. [[hypergeometric-series|초기하급수]]의 (6)에 의해 $\sum_{n=0}^{\infty} \frac{b^{\overline{n}}}{n!} z^n = q_{-b}(z)$이다. $n \ge 1$이면 $n\,\frac{b^{\overline{n}}}{n!} = b\,\frac{(b + 1)^{\overline{n-1}}}{(n - 1)!}$이므로
$$
\begin{aligned}
&\sum_{n=0}^{\infty} n\,\frac{b^{\overline{n}}}{n!}\,z^n \\
&\quad = bz\sum_{n=1}^{\infty} \frac{(b + 1)^{\overline{n-1}}}{(n - 1)!}\,z^{n-1} \\
&\quad = bz\,q_{-b-1}(z)
\end{aligned}
$$
이고 이 급수도 수렴한다. 첫째 급수에 둘째 급수의 $\frac{1}{c}$배를 더하면 구하는 식이다.

**2.** $(-1)^{\overline{n}}$은 $n \ge 2$에서 $0$이므로(올림 계승의 (3)) 첫째 수열의 항은 $1 - \frac{bz}{c_j}$이고, 극한은 $1 + \frac{bz}{2}$이다. 1에 의해 둘째 수열의 극한은
$$
q_{-b}(z) - \frac{bz}{2}\,q_{-b-1}(z)
$$
이다. 두 곳 모두 [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (1), (2), (5)를 쓴다.

**3.** $b = 1$, $z = \frac{1}{2}$이면 $q_{-1}(z) = \frac{1}{1 - z} = 2$, $q_{-2}(z) = 4$이다. 첫째 극한은 $1 + \frac{1}{4} = \frac{5}{4}$이고, 둘째 극한은 $2 - \frac{1}{4} \cdot 4 = 1$이다. 두 수열 모두 세 매개변수가 차례로 $-1$, $b$, $-2$로 수렴하는데 극한이 다르다. 따라서 매개변수를 보내는 방법에 상관없이 하나로 정해지는 극한값은 없다. $c \notin P$일 때 기호 ${}_2F_1(a, b; c; z)$를 쓰지 않는 까닭 가운데 하나이다.

**4.** 초기하급수의 (5)를 $m = 2$, $a = -1$에 쓰면 오른쪽에 $(-1)^{\overline{3}} = 0$이 곱해져 있으므로 값은 $0$이다.
:::

:::exercise[중앙이항계수의 제곱의 합]
1. $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} \frac{1}{16^k(k + 1)}\binom{2k}{k}^2 \\
   &\quad = \frac{(2n + 1)^2}{16^n(n + 1)}\binom{2n}{n}^2
   \end{aligned}
   $$
   임을 보여라.
2. 1의 왼쪽이 $n \to \infty$일 때 수렴함을 보이고 극한을 구하여라.
3. 2로부터 다음을 이끌어 내어라.
   $$
   \lim_{n \to \infty} \frac{n}{16^n}\binom{2n}{n}^2 = \frac{1}{\pi}
   $$
:::

:::solution
**1.** [[pfaff-saalschutz-identity|파프–잘쉬츠 항등식]]의 (1)에 $a = b = \frac{1}{2}$, $c = 2$를 넣자. $c - a - b = 1$이고 $1^{\overline{n-k}} = (n - k)!$이므로
$$
\sum_{k=0}^{n} \frac{\bigl((1/2)^{\overline{k}}\bigr)^2}{2^{\overline{k}}\,k!} = \frac{\bigl((3/2)^{\overline{n}}\bigr)^2}{2^{\overline{n}}\,n!}
$$
이다. [[rising-factorial|올림 계승]]의 (4)에 $a = 1$을 넣으면 $(2k)! = 4^k\bigl(\frac{1}{2}\bigr)^{\overline{k}}\,k!$이므로 $\bigl(\frac{1}{2}\bigr)^{\overline{k}} = \frac{k!}{4^k}\binom{2k}{k}$이고, 올림 계승의 (1)에 의해 $2^{\overline{k}} = 1^{\overline{k+1}} = (k + 1)!$이다. 따라서 왼쪽의 $k$번째 항은
$$
\begin{aligned}
&\frac{(k!)^2}{16^k\,(k + 1)!\,k!}\binom{2k}{k}^2 \\
&\quad = \frac{1}{16^k(k + 1)}\binom{2k}{k}^2
\end{aligned}
$$
이다. 또 올림 계승의 (1)에 의해 $\frac{1}{2}\bigl(\frac{3}{2}\bigr)^{\overline{n}} = \bigl(\frac{1}{2}\bigr)^{\overline{n}}\bigl(\frac{1}{2} + n\bigr)$, 곧 $\bigl(\frac{3}{2}\bigr)^{\overline{n}} = (2n + 1)\bigl(\frac{1}{2}\bigr)^{\overline{n}}$이다. 그러므로 오른쪽은 $(2n + 1)^2$에 $k = n$인 항을 곱한 것이고, 구하는 식이 된다.

**2.** 1의 계산에 의해 왼쪽은 ${}_2F_1\bigl(\frac{1}{2}, \frac{1}{2}; 2; 1\bigr)$의 부분합이다. $2 - \frac{1}{2} - \frac{1}{2} = 1 > 0$이므로 급수는 수렴하고([[hypergeometric-series-on-the-unit-circle|수렴원 위의 초기하급수]]의 (2)), [[gauss-summation-theorem|가우스의 합 공식]]의 (1)에 의해 극한은
$$
\frac{\Gamma(2)\,\Gamma(1)}{\Gamma(\frac{3}{2})^2} = \frac{4}{\pi}
$$
이다. 여기서 $\Gamma\bigl(\frac{3}{2}\bigr) = \frac{\sqrt{\pi}}{2}$를 썼다([[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (2)).

**3.** 자연수 $n$에서
$$
\begin{aligned}
&\frac{n}{16^n}\binom{2n}{n}^2 \\
&\quad = \frac{n(n + 1)}{(2n + 1)^2} \\
&\qquad \cdot \frac{(2n + 1)^2}{16^n(n + 1)}\binom{2n}{n}^2
\end{aligned}
$$
이다. $n \to \infty$일 때 첫 인수는 $\frac{1}{4}$로, 둘째 인수는 1과 2에 의해 $\frac{4}{\pi}$로 수렴하므로 곱은 $\frac{1}{\pi}$로 수렴한다.
:::

:::exercise[중앙이항계수의 역수의 합]
1. $|\theta| < \frac{\pi}{2}$인 실수 $\theta$에서
   $$
   \begin{aligned}
   \theta &= \sin\theta\cos\theta \\
   &\quad \cdot {}_2F_1\Bigl(1, 1; \frac{3}{2}; (\sin\theta)^2\Bigr)
   \end{aligned}
   $$
   임을 보여라.
2. $0 < \theta < \frac{\pi}{2}$인 실수 $\theta$에서
   $$
   \begin{aligned}
   &{}_2F_1\Bigl(1, 1; \frac{1}{2}; (\sin\theta)^2\Bigr) \\
   &\quad = \frac{\cos\theta + \theta\sin\theta}{(\cos\theta)^3}
   \end{aligned}
   $$
   임을 보여라.
3. 다음 합을 구하여라.
   $$
   \sum_{n=0}^{\infty} \binom{2n}{n}^{-1}
   $$
:::

:::solution
**1.** $y = \sin\theta$로 두면 $|\theta| < \frac{\pi}{2}$이므로 $y^2 = 1 - (\cos\theta)^2 < 1$이다. [[hypergeometric-series-examples|초기하급수로 쓰는 함수들]]의 (3)에 의해 $\theta = y\,{}_2F_1\bigl(\frac{1}{2}, \frac{1}{2}; \frac{3}{2}; y^2\bigr)$이다. [[pfaff-and-euler-transformations|파프 변환과 오일러 변환]]의 (1)에 의해
$$
\begin{aligned}
&{}_2F_1\Bigl(\frac{1}{2}, \frac{1}{2}; \frac{3}{2}; y^2\Bigr) \\
&\quad = (1 - y^2)^{1/2}\;{}_2F_1\Bigl(1, 1; \frac{3}{2}; y^2\Bigr)
\end{aligned}
$$
이고, $\cos\theta > 0$이므로 $(1 - y^2)^{1/2} = \cos\theta$이다.

**2.** $0 < x < 1$에서 $u(x) = x^{1/2}\,{}_2F_1\bigl(1, 1; \frac{3}{2}; x\bigr)$로 두자. 이 초기하급수의 $n$번째 계수를 $A_n = \frac{n!}{(3/2)^{\overline{n}}}$이라 하면, 멱급수는 수렴원 안에서 항별로 미분할 수 있으므로([[derivatives-of-power-series|멱급수의 고계 도함수]]의 (3))
$$
\begin{aligned}
u'(x) &= \frac{1}{2}x^{-1/2}\sum_{n=0}^{\infty} A_n x^n \\
&\quad + x^{1/2}\sum_{n=1}^{\infty} nA_n x^{n-1} \\
&= x^{-1/2}\sum_{n=0}^{\infty} \Bigl(n + \frac{1}{2}\Bigr)A_n x^n
\end{aligned}
$$
이다. [[rising-factorial|올림 계승]]의 (1)에 의해 $\frac{1}{2}\bigl(\frac{3}{2}\bigr)^{\overline{n}} = \bigl(\frac{1}{2}\bigr)^{\overline{n}}\bigl(n + \frac{1}{2}\bigr)$이므로 $\bigl(n + \frac{1}{2}\bigr)A_n = \frac{1}{2}\cdot\frac{n!}{(1/2)^{\overline{n}}}$이다. 따라서
$$
u'(x) = \frac{1}{2}x^{-1/2}\;{}_2F_1\Bigl(1, 1; \frac{1}{2}; x\Bigr)
$$
이다.

$0 < \theta < \frac{\pi}{2}$이면 $\sin\theta > 0$이므로 1에 의해 $u\bigl((\sin\theta)^2\bigr) = \frac{\theta}{\cos\theta}$이다. 양쪽을 $\theta$로 미분하면
$$
\begin{aligned}
&2\sin\theta\cos\theta\;u'\bigl((\sin\theta)^2\bigr) \\
&\quad = \frac{\cos\theta + \theta\sin\theta}{(\cos\theta)^2}
\end{aligned}
$$
이다. 왼쪽은 $\cos\theta\;{}_2F_1\bigl(1, 1; \frac{1}{2}; (\sin\theta)^2\bigr)$이므로 $\cos\theta$로 나누면 구하는 식이다.

**3.** 올림 계승의 (4)에 $a = 1$을 넣으면 $(2n)! = 4^n\bigl(\frac{1}{2}\bigr)^{\overline{n}}\,n!$이므로
$$
\begin{aligned}
\binom{2n}{n}^{-1} &= \frac{(n!)^2}{(2n)!} = \frac{n!}{(1/2)^{\overline{n}}}\cdot\frac{1}{4^n} \\
&= \frac{1^{\overline{n}}\,1^{\overline{n}}}{(1/2)^{\overline{n}}\,n!}\Bigl(\frac{1}{4}\Bigr)^n
\end{aligned}
$$
이다. 따라서 합은 ${}_2F_1\bigl(1, 1; \frac{1}{2}; \frac{1}{4}\bigr)$이다. $\sin\frac{\pi}{6} = \frac{1}{2}$, $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)) 2에 $\theta = \frac{\pi}{6}$을 넣으면
$$
\begin{aligned}
\sum_{n=0}^{\infty} \binom{2n}{n}^{-1} &= \frac{\frac{\sqrt{3}}{2} + \frac{\pi}{12}}{\frac{3\sqrt{3}}{8}} \\
&= \frac{4}{3} + \frac{2\sqrt{3}\,\pi}{27}
\end{aligned}
$$
이다. 이 값은 약 $1.7364$이고, 처음 네 항의 합 $1 + \frac{1}{2} + \frac{1}{6} + \frac{1}{20} = 1.7166\cdots$과 어울린다.
:::

:::exercise[변수를 이차식으로 바꾸기]
$a$, $b$는 복소수이고 $c = a + b + \frac{1}{2} \in P$라 하자. $r = \frac{\sqrt{2} - 1}{2}$로 둔다.

1. $|z| < r$이면 $|4z(1 - z)| < 1$임을 보여라.
2. $|z| < r$이면
   $$
   \begin{aligned}
   &{}_2F_1(2a, 2b; c; z) \\
   &\quad = {}_2F_1\bigl(a, b; c; 4z(1 - z)\bigr)
   \end{aligned}
   $$
   임을 보여라.
3. $a = b = \frac{1}{4}$이라 하자. $0 < x < 1$이고 $x \ne \frac{1}{2}$이면 2의 양쪽은 $z = x$에서 모두 정해지지만, 이런 모든 $x$에서 등식이 성립하지는 않음을 보여라.
:::

:::solution
**1.** $|4z(1 - z)| \le 4|z|(1 + |z|) < 4r(1 + r)$이고 $4r(1 + r) = 2(\sqrt{2} - 1)\cdot\frac{\sqrt{2} + 1}{2} = 1$이다.

**2.** $f(w) = {}_2F_1(a, b; c; w)$로 두고 $w = 4z(1 - z)$, $g(z) = f(4z(1 - z))$라 하자. 1과 [[hypergeometric-series|초기하급수]]의 (1)에 의해 $g$는 $B(0, r)$에서 정칙이다. $w' = 4(1 - 2z)$, $w'' = -8$이고 $(1 - 2z)^2 = 1 - w$이므로
$$
\begin{aligned}
g'(z) &= 4(1 - 2z)f'(w), \\
g''(z) &= 16(1 - w)f''(w) - 8f'(w)
\end{aligned}
$$
이다. $2a + 2b + 1 = 2c$이므로
$$
\begin{aligned}
&z(1 - z)g''(z) \\
&\qquad = 4w(1 - w)f''(w) - 2wf'(w), \\
&\bigl(c - (2a + 2b + 1)z\bigr)g'(z) \\
&\qquad = c(1 - 2z)\cdot 4(1 - 2z)f'(w) \\
&\qquad = 4c(1 - w)f'(w)
\end{aligned}
$$
이다. $c + \frac{1}{2} = a + b + 1$이므로 두 식을 더하고 $4ab\,g(z)$를 빼면
$$
\begin{aligned}
&4\Bigl(w(1 - w)f''(w) \\
&\quad + \bigl(c - (a + b + 1)w\bigr)f'(w) \\
&\quad - ab\,f(w)\Bigr)
\end{aligned}
$$
이다. 이것은 $f$가 매개변수 $a$, $b$, $c$인 초기하 방정식을 만족하므로 $0$이다([[hypergeometric-equation-at-zero|초기하 방정식의 0 에서의 해]]의 (1)). 곧 $g$는 $B(0, r)$에서 매개변수가 $2a$, $2b$, $c$인 초기하 방정식을 만족한다. 같은 항목의 (1)에 의해 $|z| < r$에서 $g(z) = g(0)\,{}_2F_1(2a, 2b; c; z)$이고, $g(0) = f(0) = 1$이다.

**3.** $c = 1$이다. $0 < x < 1$이고 $x \ne \frac{1}{2}$이면 $0 < 4x(1 - x) = 1 - (1 - 2x)^2 < 1$이므로 양쪽이 모두 정해진다. 등식이 모두 성립한다고 하자. $x \to 1^-$이면 $4x(1 - x) \to 0$이고 ${}_2F_1\bigl(\frac{1}{4}, \frac{1}{4}; 1; w\bigr)$는 $w = 0$에서 연속이므로 오른쪽은 $1$로 수렴한다. 그런데 왼쪽은 ${}_2F_1\bigl(\frac{1}{2}, \frac{1}{2}; 1; x\bigr)$이고, [[hypergeometric-series-on-the-unit-circle|수렴원 위의 초기하급수]]의 (3)에 의해 $1$의 왼쪽 가까이에서 어떤 실수보다도 커진다. 모순이다.

실제로 오른쪽은 $x$를 $1 - x$로 바꾸어도 같지만 왼쪽은 그렇지 않다. 2의 등식은 $0$의 둘레에서 얻은 것이고, $x$가 $\frac{1}{2}$을 지나면 $4x(1 - x)$는 다시 작아진다.
:::

:::exercise[변수가 -1 인 초기하급수의 합]
$a$는 양의 실수이고 $b$는 $b < \frac{1}{2}$인 실수라 하자.

1. 매개변수가 $a$, $b$, $1 + a - b$인 초기하급수가 $z = -1$에서 수렴하고
   $$
   \begin{aligned}
   &\operatorname{Beta}(a, 1 - b) \\
   &\quad \cdot {}_2F_1(a, b; 1 + a - b; -1) \\
   &\ = \int_0^1 t^{a-1}(1 - t^2)^{-b}\,dt
   \end{aligned}
   $$
   임을 보여라.
2. 다음을 보여라.
   $$
   \begin{aligned}
   &{}_2F_1(a, b; 1 + a - b; -1) \\
   &\quad = \frac{\Gamma(1 + \frac{a}{2})\,\Gamma(1 + a - b)}{\Gamma(1 + a)\,\Gamma(1 + \frac{a}{2} - b)}
   \end{aligned}
   $$
3. $a = 1$, $b = -1$에서 2의 양쪽을 따로 계산해 비교하여라.
:::

:::solution
$c = 1 + a - b$로 두자. $a > 0$이고 $1 - b > 0$이므로 $c > a > 0$이고, 특히 $c \in P$이다.

**1.** $c - a - b = 1 - 2b > 0$이므로 [[hypergeometric-series-on-the-unit-circle|수렴원 위의 초기하급수]]의 (2)에 의해 급수는 $z = -1$에서 수렴하고, 그 합은 닫힌 원판 $|z| \le 1$에서 $z$의 연속함수이다.

초기하급수는 $a$와 $b$를 바꾸어도 같다([[hypergeometric-series|초기하급수]]의 (3)). [[euler-integral-for-hypergeometric-function|초기하함수의 오일러 적분]]의 (1)을 그 항목의 $a$, $b$, $c$ 자리에 차례로 $b$, $a$, $c$를 넣어 쓰면, $c > a > 0$이므로 $|z| < 1$인 $z$에서
$$
\begin{aligned}
&\operatorname{Beta}(a, 1 - b)\;{}_2F_1(a, b; c; z) \\
&\quad = H(z), \\
&H(z) = \int_0^1 t^{a-1}(1 - t)^{-b} \\
&\qquad \cdot \exp\bigl(-b\operatorname{Log}(1 - zt)\bigr)\,dt
\end{aligned}
$$
이다. $H$는 $-1$을 원소로 갖는 열린집합 $D$에서 정칙이므로(같은 항목의 (2)) $-1$에서 연속이다. $0 < x < 1$인 실수 $x$로 $z = -x$를 잡고 $x \to 1^-$로 보내면 양쪽의 연속에 의해 위 등식은 $z = -1$에서도 성립한다. $0 < t < 1$이면 $\exp\bigl(-b\operatorname{Log}(1 + t)\bigr) = (1 + t)^{-b}$이고 $(1 - t)^{-b}(1 + t)^{-b} = (1 - t^2)^{-b}$이므로 구하는 식이다.

**2.** $u = t^2$은 $(0, 1)$을 $(0, 1)$로 옮기는 순증가 치환이고 $t^{a-1}\,dt$는 $\frac{1}{2}u^{a/2-1}\,du$가 되므로([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (1)) 1의 오른쪽은 $\frac{1}{2}\operatorname{Beta}\bigl(\frac{a}{2}, 1 - b\bigr)$이다. [[complex-beta-function|복소 변수의 베타 함수]]의 (4)에 의해
$$
\begin{aligned}
&{}_2F_1(a, b; c; -1) \\
&\quad = \frac{1}{2}\cdot\frac{\Gamma(\frac{a}{2})\,\Gamma(1 - b)}{\Gamma(1 + \frac{a}{2} - b)} \\
&\qquad \cdot \frac{\Gamma(1 + a - b)}{\Gamma(a)\,\Gamma(1 - b)}
\end{aligned}
$$
이다. $\frac{1}{2}\Gamma\bigl(\frac{a}{2}\bigr) = \frac{1}{a}\Gamma\bigl(1 + \frac{a}{2}\bigr)$이고 $\Gamma(a) = \frac{1}{a}\Gamma(1 + a)$이므로([[gamma-functional-equation|감마함수의 점화식과 계승]]의 (1)) 약분하면 구하는 식이다.

**3.** $c = 3$이다. 왼쪽은 $n \ge 2$인 항이 $0$이므로
$$
1 + \frac{1 \cdot (-1)}{3}\cdot(-1) = \frac{4}{3}
$$
이다. 오른쪽은 $\Gamma\bigl(\frac{5}{2}\bigr) = \frac{3}{2}\Gamma\bigl(\frac{3}{2}\bigr)$이므로
$$
\frac{\Gamma(\frac{3}{2})\,\Gamma(3)}{\Gamma(2)\,\Gamma(\frac{5}{2})} = \frac{2}{3/2} = \frac{4}{3}
$$
이다.
:::
