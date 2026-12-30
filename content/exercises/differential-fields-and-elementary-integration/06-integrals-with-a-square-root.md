---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[켤레와의 곱이 상수인 원소]
$P \in \mathbb{C}[z]$는 제곱 인수가 없고 $\deg P \ge 1$이며, $L$은 $w$로 $P$의 제곱근을 붙인 체, $\sigma$는 켤레라 하자.

1. $x \in L$, $x \ne 0$이라 하자. $x\,\sigma(x) \in \mathbb{C}$인 것은 정확히 $\dfrac{x'}{x} = bw$인 $b \in \mathbb{C}(z)$가 있을 때임을 보여라.
2. $P = z^3 - z$, $x = \dfrac{z + w}{z - w}$라 하자. $x$를 $a + bw$($a, b \in \mathbb{C}(z)$)의 꼴로 쓰고, $\dfrac{x'}{x}$도 그 꼴로 써라.
:::

:::solution
**1.** $N = x\,\sigma(x)$로 두자. [[square-root-field-of-a-polynomial|다항식의 제곱근을 붙인 체]]의 (4)에 의해 $N \in \mathbb{C}(z)$이고, $\sigma$는 동형사상이므로 $\sigma(x) \ne 0$이고 $N \ne 0$이다. $\sigma$는 미분과 교환하므로 $\dfrac{\sigma(x)'}{\sigma(x)} = \sigma\Bigl(\dfrac{x'}{x}\Bigr)$이다. [[derivation-of-a-ring|환의 미분]]의 (3)에 의해
$$
\frac{N'}{N} = \frac{x'}{x} + \sigma\Bigl(\frac{x'}{x}\Bigr)
$$
이다. 다항식의 제곱근을 붙인 체의 (1)로 $\dfrac{x'}{x} = a + bw$, $a, b \in \mathbb{C}(z)$로 쓰면 그 (4)에 의해 오른쪽은 $2a$이다. 한편 $\operatorname{Const}(L) = \mathbb{C}$이므로(그 (5)) $N \in \mathbb{C}$인 것은 정확히 $\dfrac{N'}{N} = 0$일 때이다([[differential-constants|미분 상수]]의 (4)). 따라서 $N \in \mathbb{C}$인 것은 정확히 $a = 0$, 곧 $\dfrac{x'}{x} = bw$일 때이다.

**2.** $P = z(z - 1)(z + 1)$은 서로 다른 일차식의 곱이므로 제곱 인수가 없다. $a + bw$의 꼴은 하나뿐이므로 $z - w \ne 0$이다. 분모와 분자에 $z - w$의 켤레 $z + w$를 곱하면
$$
\begin{aligned}
x &= \frac{(z + w)^2}{z^2 - P} \\
&= \frac{z^2 + P + 2zw}{z^2 - P} \\
&= \frac{z^2 + z - 1}{1 + z - z^2} \\
&\quad + \frac{2}{1 + z - z^2}\,w
\end{aligned}
$$
이다. 마지막에는 분모와 분자를 $z$로 나누었다.

$u = z + w$로 두면 $x = \dfrac{u}{\sigma(u)}$이고 $x\,\sigma(x) = 1$이므로 1에 의해 $\dfrac{x'}{x} = bw$이다. $\dfrac{x'}{x} = \dfrac{u'}{u} - \sigma\Bigl(\dfrac{u'}{u}\Bigr)$이므로 $b$는 $\dfrac{u'}{u}$의 $w$의 계수의 두 배이다. 다항식의 제곱근을 붙인 체의 (3)에 의해 $u' = 1 + \dfrac{P'}{2P}\,w$이고
$$
\begin{aligned}
\frac{u'}{u} &= \frac{\Bigl(1 + \dfrac{P'}{2P}\,w\Bigr)(z - w)}{z^2 - P}
\end{aligned}
$$
이므로 $w$의 계수는 $\dfrac{1}{z^2 - P}\Bigl(\dfrac{zP'}{2P} - 1\Bigr) = \dfrac{zP' - 2P}{2P(z^2 - P)}$이다. $zP' - 2P = 3z^3 - z - 2z^3 + 2z = z(z^2 + 1)$이고 $P(z^2 - P) = z^2(z^2 - 1)(1 + z - z^2)$이므로
$$
\frac{x'}{x} = \frac{z^2 + 1}{z(z^2 - 1)(1 + z - z^2)}\,w
$$
이다.
:::

:::exercise[한 원소의 차수를 모든 점에서 구하기]
$P = z^2 - z$이고 $L$은 $w$로 $P$의 제곱근을 붙인 체라 하자. $u = z + w$로 둔다.

1. 모든 복소수와 무한대에서의 모든 국소 전개 $\varphi$에 대하여 $\operatorname{ord}_\varphi(u)$를 구하라.
2. $\dfrac{u'}{u} = \dfrac{1}{2z} + \dfrac{1}{2w}$임을 보이고, $\dfrac{1}{w} = \dfrac{v'}{v}$인 $v \in L$을 구하라.
3. 1과 2로 무한대에서의 국소 전개 $\varphi$마다 $\operatorname{res}_\varphi\Bigl(\dfrac{1}{w}\Bigr)$을 구하라. [[integrals-with-a-square-root|제곱근이 든 식이 초등적으로 적분될 조건]]의 (2)의 판정을 $Q = 1$에 쓸 수 있는가?
:::

:::solution
**1.** $P = z(z - 1)$은 제곱 인수가 없고 $d = 2$이다. $u\,\sigma(u) = z^2 - P = z$이므로 [[expansions-of-a-square-root-field|제곱근을 붙인 체의 국소 전개]]의 (2)의 (i)에 의해
$$
\operatorname{ord}_\varphi(u) + \operatorname{ord}_\varphi(\sigma(u)) = \operatorname{ord}_\varphi(z)
$$
이다.

*복소수 $\alpha \ne 0$에서.* 그 항목의 (2)의 (ii)와 (iii)에 의해 $z$와 $w$는 $\varphi$에서 극이 없으므로 $u = z + w$와 $\sigma(u) = z - w$의 차수는 $0$ 이상이다. $\operatorname{ord}_\varphi(z) = e \operatorname{ord}_\alpha(z) = 0$이므로 두 차수는 모두 $0$이다.

*$\alpha = 0$에서.* $P(0) = 0$이므로 $\varphi(z) = s^2$, $\varphi(w) = sg$이고 $g(0) \ne 0$이다. $\varphi(u) = s(s + g)$이고 $s + g$의 $0$에서의 값은 $g(0) \ne 0$이므로 $\operatorname{ord}_\varphi(u) = 1$이다.

*무한대에서.* $\varphi(z) = s^{-1}$, $\varphi(w) = s^{-1}g$이다. $\varphi(w)^2 = \varphi(P)$에서 $g(s)^2 = 1 - s$이므로 $g(0)$은 $1$이거나 $-1$이다. $\varphi(u) = s^{-1}(1 + g)$이다.
- $g(0) = 1$이면 $1 + g$의 $0$에서의 값이 $2$이므로 $\operatorname{ord}_\varphi(u) = -1$이다.
- $g(0) = -1$이면 $\varphi(\sigma(u)) = s^{-1}(1 - g)$이고 $1 - g$의 $0$에서의 값이 $2$이므로 $\operatorname{ord}_\varphi(\sigma(u)) = -1$이다. $\operatorname{ord}_\varphi(z) = -1$이므로 $\operatorname{ord}_\varphi(u) = 0$이다.

**2.** [[square-root-field-of-a-polynomial|다항식의 제곱근을 붙인 체]]의 (3)에 의해 $u' = 1 + \dfrac{2z - 1}{2w}$이다. 한편 $\dfrac{1}{2z} + \dfrac{1}{2w} = \dfrac{z + w}{2zw}$이므로
$$
\begin{aligned}
u\Bigl(\frac{1}{2z} + \frac{1}{2w}\Bigr) &= \frac{(z + w)^2}{2zw} \\
&= \frac{2z^2 - z + 2zw}{2zw} \\
&= \frac{2z - 1}{2w} + 1 = u'
\end{aligned}
$$
이다. 따라서 $\dfrac{1}{w} = 2\,\dfrac{u'}{u} - \dfrac{z'}{z}$이고, [[derivation-of-a-ring|환의 미분]]의 (3)에 의해 $v = \dfrac{u^2}{z}$이면 $\dfrac{1}{w} = \dfrac{v'}{v}$이다. 위의 계산에서 $v = 2z - 1 + 2w$이다.

**3.** 국소 전개의 (4)의 (iii)과 (2)의 (i)에 의해
$$
\begin{aligned}
\operatorname{res}_\varphi\Bigl(\frac{1}{w}\Bigr) &= \operatorname{ord}_\varphi(v) \\
&= 2\operatorname{ord}_\varphi(u) - \operatorname{ord}_\varphi(z)
\end{aligned}
$$
이다. 무한대에서 $\operatorname{ord}_\varphi(z) = -1$이므로, $g(0) = 1$이면 $-2 + 1 = -1$이고 $g(0) = -1$이면 $0 + 1 = 1$이다.

두 유수가 $0$이 아니므로 $Q = 1$에 대한 가정 (R)이 성립하지 않고, (2)의 판정을 쓸 수 없다. 실제로 $\deg Q = 0 < d - 1$이라 (3)에 의해 $Q = b'P + \dfrac{1}{2}bP'$인 다항식 $b$는 없지만, 2에 의해 $\dfrac{1}{w}$은 $L$에서 초등적으로 적분된다. 여기서는 로그가 꼭 필요하다.
:::

:::exercise[초등적으로 적분되는 삼차 분자]
$a, p, q$가 실수이고 $I = \{x \in \mathbb{R} : -1 < x\}$라 하자. $x$에서의 값이
$$
\frac{x^3 + ax^2 + px + q}{\sqrt{1 + x^3}}
$$
인 함수 $I \to \mathbb{R}$가 $I$ 위의 초등함수인 원시함수를 갖는 $a, p, q$를 모두 구하고, 그때의 원시함수를 하나 적어라.
:::

:::solution
$P = z^3 + 1$, $Q = z^3 + az^2 + pz + q$로 두자. $P - \dfrac{z}{3}P' = 1$이므로 $P$와 $P'$은 서로소이고, [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수]]의 (5)의 (iii)에 의해 $P$는 제곱 인수가 없다. $x \in I$이면 $1 + x^3 > 0$이다. $d = 3$이 홀수이므로 [[integrals-with-a-square-root|제곱근이 든 식이 초등적으로 적분될 조건]]의 (1)의 (ii)에 의해 (R)이 성립한다. 따라서 그 (5)에 의해, 초등함수인 원시함수가 있는 것은 정확히 $Q = b'P + \dfrac{1}{2}bP'$인 $b \in \mathbb{C}[z]$가 있을 때이다.

그런 $b$의 차수는 (3)에 의해 $3 - 3 + 1 = 1$이다. $b = \beta z + \gamma$로 두면
$$
\begin{aligned}
&b'P + \frac{1}{2}bP' \\
&\quad = \beta(z^3 + 1) + \frac{3}{2}z^2(\beta z + \gamma) \\
&\quad = \frac{5}{2}\beta z^3 + \frac{3}{2}\gamma z^2 + \beta
\end{aligned}
$$
이다. $Q$와 계수를 비교하면
$$
\begin{aligned}
\beta &= \frac{2}{5}, & \gamma &= \frac{2a}{3}, \\
p &= 0, & q &= \beta = \frac{2}{5}
\end{aligned}
$$
이다. 따라서 답은 $p = 0$, $q = \dfrac{2}{5}$이고 $a$는 아무 실수이다. 이때 (5)에 의해 $x$에서의 값이
$$
\Bigl(\frac{2}{5}x + \frac{2a}{3}\Bigr)\sqrt{1 + x^3}
$$
인 함수가 원시함수이다.
:::

:::exercise[분자의 차수 줄이기]
$P \in \mathbb{C}[z]$는 제곱 인수가 없고 $d = \deg P$는 홀수이며, $L$은 $w$로 $P$의 제곱근을 붙인 체라 하자. $b \in \mathbb{C}[z]$에 대하여 $T(b) = b'P + \dfrac{1}{2}bP'$로 쓴다.

1. 모든 $Q \in \mathbb{C}[z]$에 대하여 $Q = T(b) + R$이고 $R$은 $0$이거나 $\deg R \le d - 2$인 $b, R \in \mathbb{C}[z]$가 정확히 한 쌍 있음을 보여라.
2. $\dfrac{Q}{w}$가 $L$에서 초등적으로 적분되는 것은 정확히 1의 $R$이 $0$일 때임을 보여라.
3. $P = z^3 - z$, $Q = z^4$일 때 $b$와 $R$을 구하고, $\dfrac{z^4}{w}$이 $L$에서 초등적으로 적분되는지 판정하라.
:::

:::solution
$T(b_1 + b_2) = T(b_1) + T(b_2)$이고 $c \in \mathbb{C}$이면 $T(cb) = cT(b)$이다. [[square-root-field-of-a-polynomial|다항식의 제곱근을 붙인 체]]의 (3)에 의해 $(bw)' = \dfrac{T(b)}{w}$이다.

**차수.** $b \ne 0$이면 $T(b) \ne 0$이고 $\deg T(b) = \deg b + d - 1$이다. $T(b) = 0$이면 $(bw)' = 0$이므로 $bw \in \mathbb{C}$이고(같은 항목의 (5)), 그 (1)에 의해 $b = 0$이기 때문이다. $T(b) \ne 0$이면 [[integrals-with-a-square-root|제곱근이 든 식이 초등적으로 적분될 조건]]의 (3)을 $Q = T(b)$에 써서 차수의 식을 얻는다.

**1.** *있다.* $Q$의 차수에 관한 귀납법을 쓴다. $Q = 0$이거나 $\deg Q \le d - 2$이면 $b = 0$, $R = Q$이다. $n = \deg Q \ge d - 1$이라 하자. $T(z^{n - d + 1})$의 차수는 $n$이므로, 알맞은 $c \in \mathbb{C}$로 $Q_1 = Q - T(cz^{n-d+1})$이 $0$이거나 $\deg Q_1 < n$이게 할 수 있다. $Q_1 = 0$이면 끝나고, 아니면 귀납 가정으로 $Q_1 = T(b_1) + R$이다. 그러면 $Q = T(cz^{n-d+1} + b_1) + R$이다.

*하나뿐이다.* $T(b) + R = T(b_*) + R_*$이고 $R$, $R_*$가 조건을 만족한다고 하자. $T(b - b_*) = R_* - R$은 $0$이거나 차수가 $d - 2$ 이하이다. $b \ne b_*$이면 왼쪽은 $0$이 아니고 차수가 $d - 1$ 이상이므로 모순이다. 따라서 $b = b_*$, $R = R_*$이다.

**2.** $\dfrac{Q}{w} = (bw)' + \dfrac{R}{w}$이다. [[liouville-theorem-on-elementary-integrals|초등적분에 관한 리우빌 정리]]의 (1)의 (i)에 의해, $\dfrac{Q}{w}$가 $L$에서 초등적으로 적분되는 것은 정확히 $\dfrac{R}{w}$가 그럴 때이다. $R = 0$이면 분명히 그렇다. $R \ne 0$이라 하자. $d$가 홀수이므로 앞에서 쓴 조건의 항목의 (1)의 (ii)에 의해 $R$에 대하여 (R)이 성립한다. $\deg R \le d - 2 < d - 1$이므로 그 (3)에 의해 $R = T(b)$인 $b$가 없고, (2)에 의해 $\dfrac{R}{w}$는 초등적으로 적분되지 않는다. ($d = 1$이면 $\deg R \le -1$인 $R$이 없으므로 언제나 $R = 0$이다.)

**3.** $P = z(z - 1)(z + 1)$은 제곱 인수가 없다. $P' = 3z^2 - 1$이므로
$$
\begin{aligned}
T(z^2) &= 2z(z^3 - z) + \frac{1}{2}z^2(3z^2 - 1) \\
&= \frac{7}{2}z^4 - \frac{5}{2}z^2, \\
T(1) &= \frac{3}{2}z^2 - \frac{1}{2}
\end{aligned}
$$
이다. 첫 식에서 $z^4 = T\Bigl(\dfrac{2}{7}z^2\Bigr) + \dfrac{5}{7}z^2$이고, 둘째 식에서 $z^2 = T\Bigl(\dfrac{2}{3}\Bigr) + \dfrac{1}{3}$이다. 따라서
$$
z^4 = T\Bigl(\frac{2}{7}z^2 + \frac{10}{21}\Bigr) + \frac{5}{21}
$$
이고 $b = \dfrac{2}{7}z^2 + \dfrac{10}{21}$, $R = \dfrac{5}{21}$이다. $R \ne 0$이므로 2에 의해 $\dfrac{z^4}{w}$은 $L$에서 초등적으로 적분되지 않는다. 남는 부분은 제1종 타원적분 $\dfrac{1}{w}$의 상수배이다.
:::

:::exercise[유한한 점에 극이 없는 원소]
$P \in \mathbb{C}[z]$는 제곱 인수가 없고 $d = \deg P \ge 1$이며, $L$은 $w$로 $P$의 제곱근을 붙인 체라 하자.

1. $x \in L$이 모든 복소수에서의 모든 국소 전개에서 극이 없는 것은 정확히 $x = A + Bw$인 $A, B \in \mathbb{C}[z]$가 있을 때임을 보여라.
2. $d$가 홀수이고 $u \in L$, $u \ne 0$이 모든 복소수에서의 모든 국소 전개 $\varphi$에서 $\operatorname{ord}_\varphi(u) = 0$이면 $u \in \mathbb{C}$임을 보여라.
3. $A \in \mathbb{C}[z]$의 차수가 $1$ 이상이고 $c \in \mathbb{C}$가 $0$이 아니며 $P = A^2 + c$라 하자. $u = A + w$는 2의 조건을 만족하지만 상수가 아니고 $\dfrac{u'}{u} = \dfrac{A'}{w}$임을 보여라.
4. $\mathbb{R}$에서 $\dfrac{2x + 1}{\sqrt{(x^2 + x)^2 + 1}}$의 초등함수인 원시함수를 구하라. 이것이 [[elliptic-integrals-are-not-elementary|제1종 타원적분은 초등적이 아니다]]의 (3)과 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
**1.** *($A + Bw$이면 극이 없다.)* [[expansions-of-a-square-root-field|제곱근을 붙인 체의 국소 전개]]의 (2)의 (ii)와 (iii)에 의해 다항식과 $w$는 복소수에서의 국소 전개에서 극이 없고, (i)에 의해 그 합과 곱도 그렇다.

*(극이 없으면 $A + Bw$이다.)* $x = a + bw$, $a, b \in \mathbb{C}(z)$라 하자. $\varphi$가 복소수 $\alpha$에서의 국소 전개이면 $\varphi \circ \sigma$도 그렇고 $\sigma(x)$의 $\varphi$에서의 차수는 $x$의 $\varphi \circ \sigma$에서의 차수이므로(같은 항목의 (1)의 (ii)), $\sigma(x)$도 극이 없다. 따라서 $2a = x + \sigma(x)$와 $bw = x - a$도 극이 없고, $b^2P = (bw)^2$도 그렇다. $\operatorname{ord}_\varphi$는 $\mathbb{C}(z)$에서 $\operatorname{ord}_\alpha$의 $e$배이고 $e \ge 1$이므로, $a$와 $b^2P$는 모든 $\alpha$에서 유리함수로서 극이 없다.

$\mathbb{C}[z]$의 모닉 기약인 원소는 $z - \alpha$의 꼴뿐이므로 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수]]의 (2)의 (i)에 의해 $a \in \mathbb{C}[z]$이다. $b \ne 0$이고 $\operatorname{ord}_\alpha(b) \le -1$인 $\alpha$가 있다면, $P$에 제곱 인수가 없어 $\operatorname{ord}_\alpha(P) \le 1$이므로
$$
\operatorname{ord}_\alpha(b^2P) \le -2 + 1 < 0
$$
이 되어 모순이다. 따라서 $b \in \mathbb{C}[z]$이다.

**2.** 1에 의해 $u = A + Bw$, $A, B \in \mathbb{C}[z]$이다. $N = u\,\sigma(u) = A^2 - B^2P$는 $0$이 아닌 다항식이다. 1에서 본 것처럼 $\sigma(u)$의 차수도 모두 $0$이므로 $\operatorname{ord}_\varphi(N) = 0$이고, 모든 $\alpha$에서 $\operatorname{ord}_\alpha(N) = 0$이다. 기약 다항식에서의 차수의 (2)의 (ii)에 의해 $N \in \mathbb{C}$이다.

$B \ne 0$이라 하자. $B^2P$의 차수 $2\deg B + d$는 홀수이고 $1$ 이상이다. $A^2$은 $0$이거나 차수가 짝수이므로 두 항의 최고차항은 서로 지워지지 않고, $\deg N \ge 1$이 되어 모순이다. 따라서 $B = 0$이고 $A^2 = N \in \mathbb{C}$이므로 $u = A \in \mathbb{C}$이다.

**3.** $w$의 계수가 $1$이므로 $u \notin \mathbb{C}(z)$이고, 특히 $u$는 상수가 아니다. $u\,\sigma(u) = A^2 - P = -c$이고 $c \ne 0$이므로 모든 국소 전개에서 $\operatorname{ord}_\varphi(u) + \operatorname{ord}_\varphi(\sigma(u)) = 0$이다. 복소수에서의 국소 전개에서는 1에 의해 두 차수가 모두 $0$ 이상이므로 둘 다 $0$이다.

$P' = 2AA'$이므로 [[square-root-field-of-a-polynomial|다항식의 제곱근을 붙인 체]]의 (3)에 의해 $w' = \dfrac{AA'}{w}$이고
$$
\begin{aligned}
u' &= A' + \frac{AA'}{w} \\
&= \frac{A'(w + A)}{w} = \frac{A'}{w}\,u
\end{aligned}
$$
이다.

**4.** $A = z^2 + z$, $c = 1$, $P = A^2 + 1$이다. $P' = 2A(2z + 1)$이고, $A(\alpha) = 0$이면 $P(\alpha) = 1$, $\alpha = -\dfrac{1}{2}$이면 $P(\alpha) = \dfrac{1}{16} + 1 = \dfrac{17}{16}$이므로 $P$와 $P'$은 공통 근이 없다. 따라서 $P$에 제곱 인수가 없다. 3의 식을 실함수로 옮기면
$$
\ln\Bigl(x^2 + x + \sqrt{(x^2 + x)^2 + 1}\Bigr)
$$
이다. 모든 실수 $t$에서 $\sqrt{t^2 + 1} > |t|$이므로 로그 안의 값은 양수이고, 이 함수는 [[real-elementary-function|구간 위의 초등함수]]의 (2)에 의해 $\mathbb{R}$ 위의 초등함수이다. $h = x^2 + x$, $S = \sqrt{h^2 + 1}$로 쓰면 [[chain-rule|연쇄법칙]]에 의해 $S' = \dfrac{hh'}{S}$이고, 로그의 도함수는 $\dfrac{h' + S'}{h + S} = \dfrac{h'}{S}$이다. $h' = 2x + 1$이므로 구하는 원시함수이다.

$Q = 2z + 1$은 $\deg Q = 1 \le d - 2 = 2$를 만족하지만 무한대의 유수가 $0$이라는 가정 (R)을 만족하지 않는다. (R)이 성립했다면 제1종 타원적분의 항목의 (1)에 의해 $\dfrac{Q}{w} = \dfrac{u'}{u}$가 $L$에서 초등적으로 적분되지 않아야 한다. 그 항목에서 분자의 차수만 보고 (R)을 확인하지 않으면 틀린 결론을 얻는다.
:::

:::exercise[거듭제곱 함수의 그래프와 제곱근]
$n$이 자연수일 때 $f_n : \mathbb{R} \to \mathbb{R}$를 $f_n(x) = \sqrt{1 + n^2x^{2n-2}}$로 정하자. $f_n$은 그래프 $y = x^n$의 길이를 구할 때 적분하는 함수이다. $f_n$이 $\mathbb{R}$ 위의 초등함수인 원시함수를 갖는 것은 정확히 $n \le 2$일 때임을 보여라.
:::

:::solution
**$n = 1$.** $f_1$은 값이 $\sqrt{2}$인 상수함수이고 $\sqrt{2}\,x$가 원시함수이다.

**$n = 2$.** [[square-root-integral-examples|제곱근이 든 적분의 예]]의 (4)의 (iv)에 의해 $H(x) = \dfrac{1}{2}x\sqrt{1 + x^2} + \dfrac{1}{2}\ln\bigl(x + \sqrt{1 + x^2}\bigr)$은 $\sqrt{1 + x^2}$의 원시함수이고 $\mathbb{R}$ 위의 초등함수이다. $x$에서의 값이 $\dfrac{1}{2}H(2x)$인 함수는 [[real-elementary-function|구간 위의 초등함수]]의 (2)에 의해 초등함수이고, [[chain-rule|연쇄법칙]]에 의해 그 도함수는 $\sqrt{1 + 4x^2} = f_2(x)$이다.

**$n \ge 3$.** $m = n - 1 \ge 2$, $P = n^2z^{2m} + 1$로 두자. $d = 2m \ge 4$이다. $P - \dfrac{z}{2m}P' = 1$이므로 $P$와 $P'$은 서로소이고, [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수]]의 (5)의 (iii)에 의해 $P$는 제곱 인수가 없다. $L$을 $w$로 $P$의 제곱근을 붙인 체라 하자.

*무한대의 유수.* $\varphi$가 무한대에서의 국소 전개이면 $\varphi(z) = s^{-1}$, $\varphi(w) = s^{-m}g$이고 $g(s)^2 = n^2 + s^{2m}$이다. 따라서
$$
\varphi(w)\,\varphi(z)' = -s^{-m-2}g(s)
$$
이고, $\operatorname{res}_\varphi(w)$는 $g$의 멱급수에서 $s^{m+1}$의 계수에 $-1$을 곱한 것이다. $g(s)^2 = n^2 + s^{2m}$을 미분하면 $g' = \dfrac{ms^{2m-1}}{g}$이고 $g(0) \ne 0$이므로, $g'$의 멱급수에는 $2m - 1$차보다 낮은 항이 없다. 그러므로 $g$의 멱급수에서 상수항이 아닌 항의 차수는 모두 $2m$ 이상이다. $m \ge 2$이면 $1 \le m + 1 < 2m$이므로 $s^{m+1}$의 계수는 $0$이고 $\operatorname{res}_\varphi(w) = 0$이다.

*결론.* 제곱근이 든 적분의 예의 (1)에 의해 $w = \dfrac{P}{w}$는 $L$에서 초등적으로 적분되지 않는다. $Q = P$에 대하여 (R)이 성립하므로 [[integrals-with-a-square-root|제곱근이 든 식이 초등적으로 적분될 조건]]의 (2)에 의해 $P = b'P + \dfrac{1}{2}bP'$인 $b \in \mathbb{C}[z]$가 없다. 모든 실수 $x$에서 $P(x) > 0$이므로 그 (5)에 의해 $\dfrac{P(x)}{\sqrt{P(x)}} = f_n(x)$는 $\mathbb{R}$ 위의 초등함수인 원시함수를 갖지 않는다.

$n = 2$이면 $m = 1$이고 $m + 1 = 2m$이라서 위의 유수의 계산이 성립하지 않는다.
:::

:::exercise[사인이 든 타원적분]
실수 $k$가 $0 \le k \le 1$이고 $J = \left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$라 하자. $\theta$에서의 값이
$$
\frac{1}{\sqrt{1 - k^2(\sin \theta)^2}}
$$
인 함수 $J \to \mathbb{R}$가 $J$ 위의 초등함수인 원시함수를 갖는 것은 정확히 $k = 0$이거나 $k = 1$일 때임을 보여라.
:::

:::solution
$\theta \in J$이면 $\cos \theta > 0$이고 $(\sin \theta)^2 < 1$이므로 근호 안은 양수이다.

**$k = 0$.** 함수는 상수 $1$이고 $\theta$가 원시함수이다.

**$k = 1$.** 함수는 $\dfrac{1}{\cos \theta}$이다. $J$에서 $1 + \sin \theta > 0$, $\cos \theta > 0$이므로 $H(\theta) = \ln(1 + \sin \theta) - \ln(\cos \theta)$는 $J$ 위의 초등함수이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]와 [[chain-rule|연쇄법칙]]에 의해
$$
\begin{aligned}
H'(\theta) &= \frac{\cos \theta}{1 + \sin \theta} + \frac{\sin \theta}{\cos \theta} \\
&= \frac{(\cos \theta)^2 + (\sin \theta)^2 + \sin \theta}{(1 + \sin \theta)\cos \theta} \\
&= \frac{1}{\cos \theta}
\end{aligned}
$$
이다.

**$0 < k < 1$.** 초등함수인 원시함수 $H : J \to \mathbb{R}$가 있다고 하자. $-1 < x < 1$이면 $\arcsin x \in J$이다. [[real-elementary-function|구간 위의 초등함수]]의 (3)에 의해 $\arcsin x$는 $\sin \theta = x$이고 $-\pi/2 \le \theta \le \pi/2$인 $\theta$인데, 양 끝에서는 사인의 값이 $-1$과 $1$이기 때문이다. $H_1(x) = H(\arcsin x)$로 정한 $H_1 : (-1, 1) \to \mathbb{R}$는 그 항목의 (4)와 (2)의 (iii)에 의해 $(-1, 1)$ 위의 초등함수이다.

$\arcsin x = \dfrac{\pi}{2} - \arccos x$이므로 [[inverse-cosine|아크코사인]]의 (6)의 (i)에 의해 $\arcsin$의 $x$에서의 미분계수는 $\dfrac{1}{\sqrt{1 - x^2}}$이다. $\sin(\arcsin x) = x$이므로 연쇄법칙에 의해
$$
\begin{aligned}
H_1'(x) &= \frac{1}{\sqrt{1 - k^2x^2}} \cdot \frac{1}{\sqrt{1 - x^2}} \\
&= \frac{1}{\sqrt{(1 - x^2)(1 - k^2x^2)}}
\end{aligned}
$$
이다. 이것은 [[elliptic-integrals-are-not-elementary|제1종 타원적분은 초등적이 아니다]]의 (4)의 (iii)에 모순이다.
:::
