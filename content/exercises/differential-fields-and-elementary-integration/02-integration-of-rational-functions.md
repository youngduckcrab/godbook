---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[이차식의 제곱이 분모인 유리함수]
$q = z^2 + z + 1 \in \mathbb{Q}[z]$라 하고, $\mathbb{Q}(z)$에 $\mathbb{Q}$의 원소가 상수이고 $z' = 1$인 미분을 준다.

1. $\dfrac{1}{q^2}$의 에르미트 환원을 구하라.
2. $\lambda, \mu \in \mathbb{Q}$라 하자. $\dfrac{\lambda z + \mu}{q^2}$이 $\mathbb{Q}(z)$의 원소의 미분인 것은 정확히 $\lambda = 2\mu$일 때임을 보여라.
:::

:::solution
**1.** $q' = 2z + 1$이고 $(2z + 1)^2 = 4q - 3$이다. 따라서
$$
\begin{aligned}
\Bigl(\frac{2z + 1}{3q}\Bigr)' &= \frac{2q - (2z + 1)^2}{3q^2} \\
&= \frac{-2q + 3}{3q^2} \\
&= -\frac{2}{3} \cdot \frac{1}{q} + \frac{1}{q^2}
\end{aligned}
$$
이고
$$
\frac{1}{q^2} = \Bigl(\frac{2z + 1}{3q}\Bigr)' + \frac{2/3}{q}
$$
이다. 유리수 $r$에서 $r^2 + r + 1 = \bigl(r + \tfrac{1}{2}\bigr)^2 + \tfrac{3}{4} > 0$이므로 $q$는 $\mathbb{Q}$ 안에 근이 없고, [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 기약이다. 그래서 $D = q$는 모닉이고 제곱 인수가 없으며, $A = \dfrac{2}{3}$는 $D$와 서로소이고 $\deg A < \deg D$이다. 이것은 [[hermite-reduction|에르미트 환원]]의 (1)의 꼴이다.

**2.** $\lambda z + \mu = \dfrac{\lambda}{2}(2z + 1) + \Bigl(\mu - \dfrac{\lambda}{2}\Bigr)$이고 $\dfrac{2z + 1}{q^2} = \Bigl(-\dfrac{1}{q}\Bigr)'$이다. $\varepsilon = \mu - \dfrac{\lambda}{2}$로 두면 1에 의해
$$
\begin{aligned}
&\frac{\lambda z + \mu}{q^2} \\
&= \Bigl(-\frac{\lambda}{2q} + \frac{\varepsilon(2z + 1)}{3q}\Bigr)' + \frac{2\varepsilon/3}{q}
\end{aligned}
$$
이다. $\varepsilon = 0$이면 왼쪽은 미분이다. $\varepsilon \ne 0$이면 $\dfrac{2\varepsilon}{3}$는 $q$와 서로소이므로 이것이 에르미트 환원이고 $A \ne 0$이다. 에르미트 환원의 (3)에 의해 왼쪽은 미분이 아니다. $\varepsilon = 0$은 $\lambda = 2\mu$와 같다.
:::

:::exercise[유수를 모두 더하면]
$K$가 체이고 $m \ge 1$이며 $\alpha_1, \dots, \alpha_m$이 $K$의 서로 다른 원소라 하자. $g = (X - \alpha_1) \cdots (X - \alpha_m)$이고, $A \in K[X]$는 $0$이거나 차수가 $m$보다 작다고 하자.

1. $\displaystyle\sum_{i=1}^{m} \frac{A(\alpha_i)}{g'(\alpha_i)}$가 $A$의 $X^{m-1}$의 계수와 같음을 보여라.
2. $g = X(X - 1)(X + 2) \in \mathbb{Q}[X]$의 세 근 $\alpha$에 걸친 $\dfrac{3\alpha^2 + 1}{g'(\alpha)}$의 합과 $\dfrac{\alpha}{g'(\alpha)}$의 합을 구하라.
:::

:::solution
**1.** $\gamma_i = \dfrac{A(\alpha_i)}{g'(\alpha_i)}$로 둔다. [[partial-fractions-over-a-field|체 위의 부분분수 분해]]의 (3)에 의해 $g'(\alpha_i) \ne 0$이고, 그 등식의 양변에 $g(t)$를 곱하면
$$
A = \sum_{i=1}^{m} \gamma_i \prod_{j \ne i} (X - \alpha_j)
$$
이다. $i$마다 $\prod_{j \ne i} (X - \alpha_j)$는 차수가 $m - 1$인 모닉 다항식이므로($m = 1$이면 빈 곱 $1$이다), 양변의 $X^{m-1}$의 계수를 비교하면 $A$의 $X^{m-1}$의 계수는 $\sum_{i=1}^{m} \gamma_i$이다.

**2.** $m = 3$이다. $3X^2 + 1$의 $X^2$의 계수는 $3$이므로 첫째 합은 $3$이고, $X$의 $X^2$의 계수는 $0$이므로 둘째 합은 $0$이다. 직접 계산해도 그렇다. $g = X^3 + X^2 - 2X$, $g' = 3X^2 + 2X - 2$이므로 $g'(0) = -2$, $g'(1) = 3$, $g'(-2) = 6$이고
$$
\begin{aligned}
\frac{1}{-2} + \frac{4}{3} + \frac{13}{6} &= 3, \\
0 + \frac{1}{3} + \frac{-2}{6} &= 0
\end{aligned}
$$
이다.
:::

:::exercise[유수가 모두 0 인 유리함수]
표수가 $0$인 체 $E$에 대하여 $E(z)$에 $E$의 원소가 상수이고 $z' = 1$인 미분을 준다.

1. $f \in E(z)$의 분모가 $E[z]$에서 일차식의 곱이라 하자. $f = v'$인 $v \in E(z)$가 있는 것은 정확히 모든 $\alpha \in E$에서 $\operatorname{res}_\alpha(f) = 0$일 때임을 보여라.
2. $a, b \in E$일 때 $f = \dfrac{z^2 + az + b}{z^2(z - 1)^2}$이 $E(z)$의 원소의 미분이 되는 $a$, $b$를 모두 구하고, 그때 $f = v'$인 $v$를 하나 구하라.
3. 1에서 분모에 대한 가정을 뺄 수 없음을 $\mathbb{Q}(z)$에서 보여라.
:::

:::solution
**1.** $f = v'$이면 [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (1)의 (ii)에 의해 유수는 모두 $0$이다.

거꾸로 유수가 모두 $0$이라 하자. 분모는 서로 다른 $\alpha$에 대한 $(z - \alpha)^{e_\alpha}$의 곱이므로 [[partial-fractions-over-a-field|체 위의 부분분수 분해]]의 (2)에 의해
$$
f = P + \sum_{\alpha} \sum_{j=1}^{e_\alpha} \frac{c_{\alpha,j}}{(z - \alpha)^j}
$$
이고 $P \in E[z]$, $c_{\alpha,j} \in E$이다. $\alpha$를 하나 정하면 $\alpha$에 대한 항 말고는 모두 $\alpha$에서 극이 없으므로 유수의 정의에 의해 $c_{\alpha,1} = \operatorname{res}_\alpha(f) = 0$이다. $j \ge 2$이면
$$
\begin{aligned}
&\frac{c_{\alpha,j}}{(z - \alpha)^j} \\
&= \Bigl(-\frac{c_{\alpha,j}}{(j - 1)(z - \alpha)^{j-1}}\Bigr)'
\end{aligned}
$$
이고, [[hermite-reduction|에르미트 환원]]의 (3)에 의해 $P$도 $E[z]$의 원소의 미분이다. 미분의 합은 합의 미분이므로 $f = v'$인 $v \in E(z)$가 있다.

**2.** 분모를 곱해 확인하면
$$
\begin{aligned}
f &= \frac{b}{z^2} + \frac{a + 2b}{z} \\
&\quad + \frac{1 + a + b}{(z - 1)^2} - \frac{a + 2b}{z - 1}
\end{aligned}
$$
이다. 실제로 오른쪽에 $z^2(z - 1)^2$을 곱하면
$$
\begin{aligned}
&b(z - 1)^2 + (1 + a + b)z^2 \\
&\quad + (a + 2b)z(z - 1)\bigl((z - 1) - z\bigr)
\end{aligned}
$$
이고, $z^2$의 계수는 $b + (1 + a + b) - (a + 2b) = 1$, $z$의 계수는 $-2b + (a + 2b) = a$, 상수항은 $b$이다. 유수는 $0$에서 $a + 2b$, $1$에서 $-(a + 2b)$이고 다른 곳에서는 $0$이다. 1에 의해($f$의 분모는 $z^2(z - 1)^2$을 나누므로 일차식의 곱이다) $f$가 미분인 것은 정확히 $a = -2b$일 때이다. 이때 $1 + a + b = 1 - b$이므로
$$
v = -\frac{b}{z} - \frac{1 - b}{z - 1}
$$
이면 $v' = f$이다.

**3.** $f = \dfrac{1}{z^2 - 2} \in \mathbb{Q}(z)$라 하자. $\alpha \in \mathbb{Q}$이면 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 $\alpha^2 - 2 \ne 0$이므로 $f$는 $\alpha$에서 극이 없고 $\operatorname{res}_\alpha(f) = 0$이다. 그러나 같은 항목의 (2)에 의해 $z^2 - 2$는 기약이어서 제곱 인수가 없으므로, $f = 0' + \dfrac{1}{z^2 - 2}$은 $A = 1$인 에르미트 환원이다. 에르미트 환원의 (3)에 의해 $f$는 $\mathbb{Q}(z)$의 원소의 미분이 아니다.
:::

:::exercise[로그 미분인 유리함수]
$\mathbb{C}(z)$에 $\mathbb{C}$의 원소가 상수이고 $z' = 1$인 미분을 준다.

1. $f \in \mathbb{C}(z)$라 하자. $f = \dfrac{u'}{u}$이고 $u \ne 0$인 $u \in \mathbb{C}(z)$가 있는 것은 정확히, 정수 $r \ge 0$과 서로 다른 복소수 $\alpha_1, \dots, \alpha_r$과 정수 $n_1, \dots, n_r$이 있어
   $$
   f = \sum_{i=1}^{r} \frac{n_i}{z - \alpha_i}
   $$
   일 때임을 보여라.
2. $\dfrac{3z - 1}{z^2 - 1}$과 $\dfrac{z}{z^2 - 1}$은 각각 $\dfrac{u'}{u}$의 꼴인가? 정수 $m$에 대하여 $\dfrac{mz}{z^2 - 1}$은 언제 그런가?
:::

:::solution
**1.** 등식이 성립하면 $u = \prod_{i=1}^{r} (z - \alpha_i)^{n_i}$로 둔다. [[derivation-of-a-ring|환의 미분]]의 (3)에 의해 $\dfrac{u'}{u} = f$이다. $r = 0$이면 $u = 1$, $f = 0$이다.

거꾸로 $f = \dfrac{u'}{u}$이라 하자. $\mathbb{C}$는 [[algebraically-closed-field|대수적으로 닫힌 체]]의 (3)의 (i)에 의해 대수적으로 닫혀 있고, 같은 항목의 (1)에 의해 모닉 기약 다항식은 $z - \alpha$의 꼴뿐이다. [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (2)에 의해 $u = c\prod_{i=1}^{r} (z - \alpha_i)^{n_i}$($c \in \mathbb{C}$, $c \ne 0$, $\alpha_i$는 서로 다르고 $n_i$는 정수)이다. $c$는 상수이므로 로그 미분은 $0$이고, 환의 미분의 (3)에 의해 $f = \sum_{i=1}^{r} \dfrac{n_i}{z - \alpha_i}$이다.

**2.** $(z + 1) + 2(z - 1) = 3z - 1$이므로
$$
\frac{3z - 1}{z^2 - 1} = \frac{1}{z - 1} + \frac{2}{z + 1}
$$
이고, $u = (z - 1)(z + 1)^2$의 로그 미분이다.

$(z + 1) + (z - 1) = 2z$이므로 $\dfrac{mz}{z^2 - 1} = \dfrac{m/2}{z - 1} + \dfrac{m/2}{z + 1}$이고 $1$에서의 유수는 $\dfrac{m}{2}$이다. $\dfrac{u'}{u}$의 유수는 [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (1)의 (iii)에 의해 정수이므로 $m$이 홀수이면 $\dfrac{u'}{u}$의 꼴이 아니다. 특히 $\dfrac{z}{z^2 - 1}$은 그런 꼴이 아니다. $m$이 짝수이면 $u = (z^2 - 1)^{m/2}$의 로그 미분이다($m = 0$이면 $u = 1$이다). 따라서 정확히 $m$이 짝수일 때이다.
:::

:::exercise[분모가 세제곱에 1 을 더한 것인 실함수]
$I$가 $-1 \notin I$인 구간이라 하자. $\dfrac{1}{x^3 + 1}$로 정한 함수 $I \to \mathbb{R}$의 원시함수를 모두 구하라.
:::

:::solution
$x^3 + 1 = (x + 1)(x^2 - x + 1)$이고 $x^2 - x + 1 = \bigl(x - \tfrac{1}{2}\bigr)^2 + \tfrac{3}{4} > 0$이다. 또
$$
\begin{aligned}
&(x^2 - x + 1) + (2 - x)(x + 1) \\
&= 3
\end{aligned}
$$
이므로
$$
\frac{1}{x^3 + 1} = \frac{1}{3(x + 1)} + \frac{2 - x}{3(x^2 - x + 1)}
$$
이다. $a = \dfrac{1}{2}$, $b = \dfrac{\sqrt{3}}{2}$로 두면 $x^2 - x + 1 = (x - a)^2 + b^2$이고 $\dfrac{2 - x}{3} = -\dfrac{1}{3}(x - a) + \dfrac{1}{2}$이다. 따라서
$$
\begin{aligned}
\frac{1}{x^3 + 1} &= \frac{1}{3} \cdot \frac{1}{x + 1} \\
&\quad - \frac{1}{3} \cdot \frac{x - a}{(x - a)^2 + b^2} \\
&\quad + \frac{1}{2} \cdot \frac{1}{(x - a)^2 + b^2}
\end{aligned}
$$
이다. [[integrals-of-real-rational-functions|아크탄젠트와 실계수 유리함수의 원시함수]]의 (2)의 (i), (ii), (iii)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해, $\dfrac{1}{2b} = \dfrac{1}{\sqrt{3}}$을 쓰면
$$
\begin{aligned}
F(x) &= \frac{1}{3}\ln|x + 1| \\
&\quad - \frac{1}{6}\ln(x^2 - x + 1) \\
&\quad + \frac{1}{\sqrt{3}}\arctan\Bigl(\frac{2x - 1}{\sqrt{3}}\Bigr)
\end{aligned}
$$
로 정한 $F$가 원시함수이다. [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (1)에 의해 원시함수는 정확히 $F$에 실수 하나를 더한 함수들이다.
:::

:::exercise[분모가 이차식일 때 필요한 상수]
$k$가 표수가 $0$인 체이고 $p, q, \lambda, \mu \in k$라 하자. $D = z^2 + pz + q$, $A = \lambda z + \mu$가 $k[z]$에서 서로소이고
$$
\Delta = p^2 - 4q \ne 0, \qquad m = \mu - \frac{\lambda p}{2}
$$
라 하자. $k$를 부분체로 갖는 체 $F$에 대하여, 정수 $r \ge 0$과 $c_1, \dots, c_r \in F$와 $v, u_1, \dots, u_r \in F(z)$(모든 $u_i \ne 0$)가 있어 $\dfrac{A}{D} = v' + \sum_{i=1}^{r} c_i\dfrac{u_i'}{u_i}$일 때 "$F$로 충분하다"고 하자. $F$의 원소는 상수이고 $z' = 1$이다.

1. $\dfrac{A}{D}$의 로트슈타인–트레거 종결식이 $R(Y) = m^2 - \Delta\Bigl(Y - \dfrac{\lambda}{2}\Bigr)^2$임을 보여라.
2. $F$로 충분한 것은 정확히 $m = 0$이거나 $\Delta$가 $F$의 원소의 제곱일 때임을 보여라.
3. $\dfrac{1}{z^2 - z - 1}$과 $\dfrac{2z - 1}{z^2 - z - 1}$에 $F = \mathbb{Q}$로 충분한가?
:::

:::solution
**1.** $D = d(z)$, $d = X^2 + pX + q$라 하고, [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (2)의 마지막 문장으로 $d$가 분해되는 $k$의 확대체 $E$를 잡아 $d = (X - \alpha_1)(X - \alpha_2)$라 하자. $\alpha_1 + \alpha_2 = -p$, $\alpha_1\alpha_2 = q$이므로 $\varepsilon = \alpha_1 - \alpha_2$는 $\varepsilon^2 = p^2 - 4q = \Delta \ne 0$을 만족한다. 그래서 $\alpha_1 \ne \alpha_2$이고, $D$는 제곱 인수가 없으며 종결식이 정해진다($A$와 $D$가 서로소이고 $\deg D = 2$이므로 $A \ne 0$이고 $\deg A < 2$이다). 또 $d'(\alpha_1) = \varepsilon$, $d'(\alpha_2) = -\varepsilon$이고
$$
\alpha_1 = \frac{-p + \varepsilon}{2}, \qquad \alpha_2 = \frac{-p - \varepsilon}{2}
$$
이므로 $\lambda\alpha_1 + \mu = m + \dfrac{\lambda\varepsilon}{2}$, $\lambda\alpha_2 + \mu = m - \dfrac{\lambda\varepsilon}{2}$이다. [[rothstein-trager-theorem|로트슈타인–트레거 정리]]의 (1)에 의해
$$
\begin{aligned}
R(Y) &= \Bigl(m + \frac{\lambda\varepsilon}{2} - \varepsilon Y\Bigr) \\
&\quad \cdot \Bigl(m - \frac{\lambda\varepsilon}{2} + \varepsilon Y\Bigr) \\
&= m^2 - \varepsilon^2\Bigl(Y - \frac{\lambda}{2}\Bigr)^2
\end{aligned}
$$
이고 $\varepsilon^2 = \Delta$이다.

**2.** $\dfrac{A}{D}$는 그 자신이 $g = 0$인 에르미트 환원이고 $A \ne 0$이므로, 로트슈타인–트레거 정리의 (4)에 의해 $F$로 충분한 것은 정확히 $R$이 $F$에서 분해될 때이다.

$m = 0$이면 $R = -\Delta\bigl(Y - \tfrac{\lambda}{2}\bigr)^2$은 $k$에서 이미 분해된다. $m \ne 0$이라 하자. $R$이 $F$에서 분해되면 $F$ 안에 근 $c$가 있고 $\Delta\bigl(c - \tfrac{\lambda}{2}\bigr)^2 = m^2 \ne 0$이므로 $c \ne \tfrac{\lambda}{2}$이고
$$
\Delta = \Bigl(\frac{m}{c - \lambda/2}\Bigr)^2
$$
은 $F$의 원소의 제곱이다. 거꾸로 $\Delta = \eta^2$, $\eta \in F$이면 $\eta \ne 0$이고
$$
\begin{aligned}
R(Y) &= \Bigl(m - \eta\Bigl(Y - \frac{\lambda}{2}\Bigr)\Bigr) \\
&\quad \cdot \Bigl(m + \eta\Bigl(Y - \frac{\lambda}{2}\Bigr)\Bigr)
\end{aligned}
$$
로 분해된다.

**3.** 둘 다 $p = q = -1$이고 $\Delta = 5$이다. $\Delta \ne 0$이고 $z^2 - z - 1$은 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $\mathbb{Q}$ 위에서 기약이다(근 $\alpha$가 유리수이면 $(2\alpha - 1)^2 = 5$가 되어 $\sqrt{5}$가 유리수가 된다. 이것은 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 어긋난다). 그래서 두 분자는 분모와 서로소이다.

첫째는 $\lambda = 0$, $\mu = 1$, $m = 1$이고 $5$는 유리수의 제곱이 아니므로 $\mathbb{Q}$로 충분하지 않다. $R = 1 - 5Y^2$의 근은 $\pm\dfrac{1}{\sqrt{5}}$이다. 둘째는 $\lambda = 2$, $\mu = -1$, $m = -1 + 1 = 0$이므로 $\mathbb{Q}$로 충분하다. 실제로 $\dfrac{D'}{D}$이다.
:::

:::exercise[분모의 근보다 작은 상수체로 충분한 경우]
$f = \dfrac{z}{z^4 + 1} \in \mathbb{Q}(z)$라 하자. $\mathbb{C}$의 부분체 $F$의 원소는 상수이고 $z' = 1$이다.

1. $c = \dfrac{i}{4}$와 $c = -\dfrac{i}{4}$에서 $\gcd(z^4 + 1,\ z - 4cz^3)$을 $\mathbb{Q}(i)[z]$에서 구하고, $f$를 로그 미분의 일차결합으로 써라.
2. $f = v' + \sum_{j=1}^{r} c_j\dfrac{u_j'}{u_j}$인 $r \ge 0$과 $c_j \in F$와 $v, u_j \in F(z)$(모든 $u_j \ne 0$)가 있는 것은 정확히 $i \in F$일 때임을 보여라. $z^4 + 1$이 $\mathbb{Q}(i)$ 안에 근을 갖는가?
3. $\dfrac{x}{x^4 + 1}$로 정한 함수 $\mathbb{R} \to \mathbb{R}$의 원시함수를 하나 구하라.
:::

:::solution
**1.** $D = z^4 + 1$이면 $D' = 4z^3$이고 $D = (z^2 + i)(z^2 - i)$이다. $c = \dfrac{i}{4}$이면
$$
z - 4cz^3 = z - iz^3 = -iz(z^2 + i)
$$
이다. $z$와 $z^2 - i$는 서로소이고($z^2 - i$의 $0$에서의 값이 $-i \ne 0$이다), $z^2 + i$와 $z^2 - i$의 차는 상수 $2i \ne 0$이므로 이 둘도 서로소이다. 따라서 $z^2 - i$는 $z(z^2 + i)$와 서로소이고 최대공약원은 $z^2 + i$이다. $c = -\dfrac{i}{4}$이면 $z - 4cz^3 = z + iz^3 = iz(z^2 - i)$이고 같은 계산으로 최대공약원은 $z^2 - i$이다. 또
$$
\begin{aligned}
&\frac{i}{4} \cdot \frac{2z}{z^2 + i} - \frac{i}{4} \cdot \frac{2z}{z^2 - i} \\
&= \frac{iz}{2} \cdot \frac{(z^2 - i) - (z^2 + i)}{z^4 + 1} \\
&= \frac{iz}{2} \cdot \frac{-2i}{z^4 + 1} = f
\end{aligned}
$$
이므로
$$
\begin{aligned}
f &= \frac{i}{4} \cdot \frac{(z^2 + i)'}{z^2 + i} \\
&\quad - \frac{i}{4} \cdot \frac{(z^2 - i)'}{z^2 - i}
\end{aligned}
$$
이다.

**2.** $i \in F$이면 1의 등식이 그런 표현이다. 거꾸로 그런 표현이 있다고 하자. $\alpha = \dfrac{1 + i}{\sqrt{2}}$로 두면 $\alpha^2 = \dfrac{2i}{2} = i$이므로 $\alpha^4 = -1$이고 $4\alpha^3 \ne 0$이므로 [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (1)의 (iv)에 의해
$$
\begin{aligned}
\operatorname{res}_\alpha(f) &= \frac{\alpha}{4\alpha^3} \\
&= \frac{1}{4\alpha^2} = -\frac{i}{4}
\end{aligned}
$$
이다. 같은 항목의 (4)를 $E = \mathbb{C}$, $k = F$에 쓰면 $-\dfrac{i}{4} \in F$이고, 따라서 $i \in F$이다.

$z^4 + 1$은 $\mathbb{Q}(i)$ 안에 근이 없다. $\alpha = a + bi$($a, b \in \mathbb{Q}$)가 근이면 $(\alpha^2 - i)(\alpha^2 + i) = 0$이므로 $\alpha^2 = \pm i$이고, 실수부와 허수부를 비교하면 $a^2 = b^2$, $2ab = \pm 1$이다. 그러면 $2a^2 = 1$이고 $(2a)^2 = 2$가 되어, [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 어긋난다. 분모의 근은 $\mathbb{Q}(i)$에 없지만 유수는 $\mathbb{Q}(i)$에 있다.

**3.** $\dfrac{1}{2}\arctan(x^2)$이다. [[integrals-of-real-rational-functions|아크탄젠트와 실계수 유리함수의 원시함수]]의 (1)의 (iii)과 [[chain-rule|연쇄 법칙]]의 (2)에 의해 도함수는 $\dfrac{1}{2} \cdot \dfrac{2x}{1 + x^4} = \dfrac{x}{x^4 + 1}$이다.
:::
