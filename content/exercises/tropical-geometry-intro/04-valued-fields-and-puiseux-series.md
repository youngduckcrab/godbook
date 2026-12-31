---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-31
---

:::exercise[이차형식의 2진 값매김]
$x$, $y$가 $0$이 아닌 유리수라 하자.

1. $x^2 + xy + y^2 \ne 0$이고 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &\operatorname{val}_2(x^2 + xy + y^2) \\
   &\quad = 2\min\{\operatorname{val}_2(x), \operatorname{val}_2(y)\}
   \end{aligned}
   $$
2. $x^2 + xy + y^2 = 2z^2$인 유리수 $x, y, z$는 $x = y = z = 0$뿐임을 보여라.
3. $\operatorname{val}_2$를 $\operatorname{val}_3$으로 바꾸면 1의 등식이 성립하지 않을 수 있음을 보여라.
:::

:::solution
**1.** $a = \operatorname{val}_2(x)$, $b = \operatorname{val}_2(y)$라 하자. $x^2$, $xy$, $y^2$의 값매김은 $2a$, $a + b$, $2b$이다.

$a \ne b$이면 이 가운데 최솟값은 $2\min\{a, b\}$이고 하나의 항에서만 나온다. [[valuation-on-a-field|체의 값매김]]의 (3)의 (ii)에 의해 합은 $0$이 아니고 값매김은 $2\min\{a, b\}$이다.

$a = b$라 하자. $2^{-a}x$와 $2^{-a}y$의 값매김은 $0$이므로 홀수 $d$와 홀수 $m$, $m'$이 있어 $x = 2^a\frac{m}{d}$, $y = 2^a\frac{m'}{d}$이다. 두 분수를 분모와 분자가 홀수인 꼴로 쓴 뒤 분모를 두 분모의 곱으로 맞추면 된다. 그러면
$$
\begin{aligned}
&x^2 + xy + y^2 \\
&\quad = 2^{2a} \cdot \frac{m^2 + mm' + m'^2}{d^2}
\end{aligned}
$$
이다. 분자는 홀수 셋의 합이므로 홀수이고, 따라서 $0$이 아니며 값매김이 $0$이다. 그러므로 $\operatorname{val}_2(x^2 + xy + y^2) = 2a$이다.

**2.** $x, y, z$가 등식을 만족하고 모두 $0$은 아니라 하자. $x$와 $y$가 모두 $0$이면 $z = 0$이므로, $x$와 $y$ 가운데 $0$이 아닌 것이 있다. 그러면 왼쪽은 $0$이 아니다. 둘 다 $0$이 아니면 1에 의해, 하나만 $0$이면 왼쪽이 $x^2$이거나 $y^2$이므로 그렇다. 따라서 $z \ne 0$이다. 왼쪽의 $\operatorname{val}_2$는 어느 경우에나 짝수인데, 오른쪽의 $\operatorname{val}_2$는 $1 + 2\operatorname{val}_2(z)$로 홀수이다. 이것은 모순이다.

**3.** $x = y = 1$이면 $x^2 + xy + y^2 = 3$이다. $\operatorname{val}_3(3) = 1$이지만 $2\min\{\operatorname{val}_3(1), \operatorname{val}_3(1)\} = 0$이다.
:::

:::exercise[여러 소수로 유리수 근을 가두기]
$f = X^3 - 25X^2 + 138X - 216$이라 하자. $216 = 2^3 \cdot 3^3$이고 $138 = 2 \cdot 3 \cdot 23$이다.

1. $\mathbb{Q}$에 $\operatorname{val}_2$를 준 열대화와 $\operatorname{val}_3$을 준 열대화의 열대 근을 각각 구하라. $p \ge 5$인 소수이면 $\operatorname{val}_p$를 준 열대화의 열대 근은 $0$뿐임을 보여라.
2. $f$의 유리수 근은 모두 $2^a3^b$($a, b \in \{0, 1, 2\}$) 꼴임을 보여라.
3. $f$가 $\mathbb{Q}$에서 일차식의 곱으로 나뉜다면 근이 무엇이어야 하는지, 근의 합만 더 써서 찾아라. 실제로 그렇게 나뉘는지 확인하라.
:::

:::solution
**1.** $\operatorname{val}_2$의 값은 $216$에서 $3$, $138$에서 $1$, $25$와 $1$에서 $0$이다. $\operatorname{val}_3$의 값도 $216$에서 $3$, $138$에서 $1$, $25$와 $1$에서 $0$이다. 두 열대화는 모두
$$
\min\{3,\ 1 + x,\ 2x,\ 3x\}
$$
이다. 계수 $(3, 1, 0, 0)$은 $2 \cdot 1 < 3 + 0$, $2 \cdot 0 < 1 + 0$을 만족하므로 [[tropical-polynomial-examples|열대 다항식의 예]]의 (2)에 의해 열대 근은 $2, 1, 0$이고 중복도는 모두 $1$이다.

$p \ge 5$이면 $\operatorname{val}_p(216) = \operatorname{val}_p(1) = 0$이고 다른 두 계수의 값매김은 $0$ 이상이다. $x = 0$에서 최솟값은 $0$이고 지수 $0$과 $3$이 이 값을 주므로, $0$은 중복도 $3$인 열대 근이다. [[fundamental-theorem-of-tropical-algebra|열대 대수학의 기본정리]]의 (3)에 의해 중복도의 합이 $3$이므로 다른 열대 근은 없다.

**2.** $z$를 유리수 근이라 하자. $z \le 0$이면 $z^3$, $-25z^2$, $138z$가 모두 $0$ 이하이므로 $f(z) \le -216 < 0$이다. 따라서 $z > 0$이다. [[tropicalization-of-a-polynomial|다항식의 열대화]]의 (2)에 의해 $\operatorname{val}_p(z)$는 $\operatorname{val}_p$를 준 열대화의 열대 근이다. 1에 의해 $a = \operatorname{val}_2(z)$와 $b = \operatorname{val}_3(z)$는 $0, 1, 2$ 가운데 하나이고 $p \ge 5$이면 $\operatorname{val}_p(z) = 0$이다. 그러므로 양의 유리수 $2^{-a}3^{-b}z$는 기약분수의 분자와 분모를 나누는 소수가 없어 $1$이고, $z = 2^a3^b$이다.

**3.** $f$가 일차식의 곱이면 [[valuations-of-roots|근의 값매김과 열대 근]]의 (2)에 의해 세 근의 $\operatorname{val}_2$는 $0, 1, 2$가 한 번씩이고 $\operatorname{val}_3$도 $0, 1, 2$가 한 번씩이다. $\operatorname{val}_3$이 $0, 1, 2$인 근의 $\operatorname{val}_2$를 차례로 적어 근의 합을 구하면 다음과 같다.

- $0, 1, 2$이면 $1 + 6 + 36 = 43$이다.
- $0, 2, 1$이면 $1 + 12 + 18 = 31$이다.
- $1, 0, 2$이면 $2 + 3 + 36 = 41$이다.
- $1, 2, 0$이면 $2 + 12 + 9 = 23$이다.
- $2, 0, 1$이면 $4 + 3 + 18 = 25$이다.
- $2, 1, 0$이면 $4 + 6 + 9 = 19$이다.

$X^2$의 계수가 $-25$이므로 근의 합은 $25$이고, 근은 $4, 3, 18$이어야 한다. $4 \cdot 3 + 3 \cdot 18 + 18 \cdot 4 = 138$이고 $4 \cdot 3 \cdot 18 = 216$이므로 실제로 $f = (X - 3)(X - 4)(X - 18)$이다.
:::

:::exercise[열대 근의 분모와 인수의 차수]
$\operatorname{val}$이 체 $K$의 값매김이고 값군이 $\mathbb{Z}$에 포함된다고 하자. $f \in K[X]$는 영다항식이 아니고, 유리수 $r = \frac{u}{v}$($v \ge 1$, $\gcd(u, v) = 1$)는 $\operatorname{trop} f$의 열대 근이다.

1. $r$의 중복도는 $v$의 배수임을 보여라.
2. $f = gh$이고 $g, h \in K[X]$이면 $\operatorname{trop} g$에서 $r$의 중복도도 $v$의 배수임을 보여라.
3. $\mathbb{Q}$에서 $f = X^5 + 2X^2 + 4$를 생각하자. $\operatorname{val}_2$를 써서, $f$가 기약이 아니라면 차수가 $2$와 $3$인 두 기약 다항식의 곱임을 보여라.
4. $f$가 $X^2 - 2X + 2$로 나누어떨어짐을 보이고 $f$를 기약 다항식의 곱으로 나타내라.
:::

:::solution
**1.** $f$의 $X^i$의 계수를 $a_i$라 하고, $\operatorname{trop} f$에서 $i = i_-(r)$, $j = i_+(r)$이라 하자. $i < j$이고 두 지수가 모두 최솟값을 주므로 $a_i, a_j \ne 0$이고 $\operatorname{val}(a_i) + ir = \operatorname{val}(a_j) + jr$이다. 따라서
$$
(j - i)\,\frac{u}{v} = \operatorname{val}(a_i) - \operatorname{val}(a_j) \in \mathbb{Z}
$$
이다. $v$가 $(j - i)u$를 나누고 $\gcd(u, v) = 1$이므로 $v$는 중복도 $j - i$를 나눈다.

**2.** $f \ne 0$이므로 $g \ne 0$이다. $r$이 $\operatorname{trop} g$의 열대 근이면 1을 $g$에 쓴다. 아니면 중복도는 $0$이고 $v$의 배수이다.

**3.** 열대화는 $\min\{2,\ 1 + 2x,\ 5x\}$이다. $x = \frac{1}{2}$에서 세 항은 $2, 2, \frac{5}{2}$이고, $x = \frac{1}{3}$에서는 $2, \frac{5}{3}, \frac{5}{3}$이다. 따라서 열대 근은 $\frac{1}{2}$(중복도 $2$)과 $\frac{1}{3}$(중복도 $3$)이고, 중복도의 합이 $5$이므로 이것이 전부이다.

$f = gh$이고 $g$와 $h$의 차수가 $1$ 이상이라 하자. $f(0) \ne 0$이므로 $g(0) \ne 0$이고 $\operatorname{trop} g$의 열대 근의 중복도의 합은 $\deg g$이다. [[tropicalization-of-a-polynomial|다항식의 열대화]]의 (1)에 의해 $f$에서의 중복도는 $g$와 $h$에서의 중복도의 합이므로, $\operatorname{trop} g$의 열대 근은 $\frac{1}{2}$과 $\frac{1}{3}$ 가운데 있고 중복도는 각각 $2$와 $3$을 넘지 않는다. 2에 의해 $\frac{1}{2}$의 중복도는 $0$이거나 $2$이고 $\frac{1}{3}$의 중복도는 $0$이거나 $3$이다. $1 \le \deg g \le 4$이므로 $\deg g$는 $2$이거나 $3$이고 $\deg h$는 나머지이다. $g$나 $h$가 다시 차수가 $1$ 이상인 두 다항식의 곱이면 $f$가 차수 $1$인 인수를 갖게 되는데, 방금 본 것에 의해 그럴 수 없다. 따라서 $g$와 $h$는 기약이다.

**4.** 곱을 펼치면
$$
\begin{aligned}
&(X^2 - 2X + 2) \\
&\qquad \cdot (X^3 + 2X^2 + 2X + 2) \\
&\quad = X^5 + 2X^2 + 4
\end{aligned}
$$
이다. $X^4$의 계수는 $2 - 2 = 0$, $X^3$의 계수는 $2 - 4 + 2 = 0$, $X^2$의 계수는 $2 - 4 + 4 = 2$, $X$의 계수는 $-4 + 4 = 0$이다. 3에 의해 두 인수는 기약이다. 열대화는 어떤 인수가 있을 수 있는지를 차수까지 알려 주었다.
:::

:::exercise[첫 항이 음의 지수인 근]
$\mathbb{C}\{\{t\}\}$ 위에서 $f = tY^3 - Y^2 + 4$를 생각하자.

1. $f$의 세 근의 값매김을 구하라.
2. $Y$에 $Z^{-1}$을 넣어 얻는 방정식을 써서, 세 근이 모두 $\mathbb{C}((t))$에 있음을 보여라.
3. 각 근의 처음 두 항을 구하라. 곧 각 근 $y$에 대하여, $y$에서 두 항을 뺀 것이 $0$이거나 값매김이 둘째 항의 지수보다 크게 되는 두 항을 구하라.
:::

:::solution
**1.** 열대화는 $\min\{0,\ 2x,\ 1 + 3x\}$이다. $x = 0$에서 세 항은 $0, 0, 1$이고 $x = -1$에서는 $0, -2, -2$이다. 따라서 $0$은 중복도 $2$, $-1$은 중복도 $1$인 열대 근이고, 중복도의 합이 $3$이므로 이것이 전부이다. [[newton-puiseux-theorem|뉴턴–퓌죄 정리]]의 (1)에 의해 $f$는 $\mathbb{C}\{\{t\}\}$에서 일차식의 곱으로 나뉘고, [[valuations-of-roots|근의 값매김과 열대 근]]의 (2)에 의해 두 근의 값매김은 $0$, 한 근의 값매김은 $-1$이다. $f(0) = 4 \ne 0$이므로 $0$은 근이 아니다.

**2.** $y \ne 0$이 $f$의 근인 것은 $z = y^{-1}$이 $t - z + 4z^3 = 0$을 만족하는 것과 같다. $4$로 나누어
$$
g = Z^3 - \tfrac{1}{4}Z + \tfrac{1}{4}t
$$
로 두자. [[puiseux-series-field|퓌죄 급수체]]의 (2)에서 $N = 1$로 두어 $\mathbb{C}[[X]]$를 받침이 $0$ 이상인 정수로 된 퓌죄 급수 전체와 같은 것으로 보면, $g$는 $\mathbb{C}[[X]]$ 위의 모닉 다항식이고 상수항만 남긴 것은 $Z(Z - \frac{1}{2})(Z + \frac{1}{2})$이다. 세 근이 서로 다르므로 [[lifting-coprime-factorizations|서로소인 분해 들어 올리기]]의 (2)에 의해 상수항이 $0$, $\frac{1}{2}$, $-\frac{1}{2}$인 $g$의 근 $z_0, z_+, z_-$가 하나씩 있다. $g(0) = \frac{1}{4}t \ne 0$이므로 셋 다 $0$이 아니다. $\mathbb{C}((t))$는 체이므로(퓌죄 급수체의 (5)) 역원도 $\mathbb{C}((t))$에 있고, 서로 다른 이 세 역원이 $f$의 근 전부이다.

**3.** 먼저 $y = z_0^{-1}$을 본다. $z_0$의 상수항이 $0$이므로 $\operatorname{val}(z_0) > 0$이고, 1에 의해 $\operatorname{val}(z_0) = 1$이다. $z_0 = t + 4z_0^3$이므로 $z_0 = t(1 + e)$, $e = 4t^{-1}z_0^3$이고 $e$의 값매김은 $2$이다. $z_0$의 첫 항이 $t$이므로 $z_0^3$의 첫 항은 $t^3$, $e$의 첫 항은 $4t^2$이다. $(1 + e)^{-1} = 1 - e + e^2(1 + e)^{-1}$이고 마지막 항의 값매김은 $4$이므로, $y = t^{-1}(1 + e)^{-1}$의 처음 두 항은
$$
t^{-1} - 4t
$$
이다.

이제 $\varepsilon \in \{1, -1\}$이고 $y$를 상수항이 $2\varepsilon$인 근이라 하자($z_+$와 $z_-$의 역원이다). $y \in \mathbb{C}((t))$이고 값매김이 $0$이므로 복소수 $\alpha$가 있어 $y - 2\varepsilon - \alpha t$는 $0$이거나 값매김이 $2$ 이상이다. $y^2 = 4 + ty^3$에서 $1$에서의 값을 견주면 왼쪽은 $4\varepsilon\alpha$이고 오른쪽은 $y^3$의 $0$에서의 값 $8\varepsilon^3 = 8\varepsilon$이다. 따라서 $\alpha = 2$이고 처음 두 항은 $2 + 2t$와 $-2 + 2t$이다.
:::

:::exercise[1의 거듭제곱근과 1의 차이]
$K$는 표수가 $0$인 체이고 $\operatorname{val}$은 $K$의 값매김이다. $p$는 소수이고, $\zeta \in K$는 $\zeta^p = 1$, $\zeta \ne 1$을 만족한다.

1. $0$이 아닌 정수 $m$을 $K$의 원소로 보면 $\operatorname{val}(m) \ge 0$임을 보여라.
2. $\zeta - 1$이 다음 다항식의 근임을 보여라. $C(p, i)$는 [[binomial-coefficient|이항계수]]이다.
   $$
   g = \sum_{i=0}^{p-1} C(p, i + 1)X^i
   $$
3. $\operatorname{val}(\zeta - 1) = \dfrac{\operatorname{val}(p)}{p - 1}$임을 보여라.
4. $p \ge 3$이면 $\operatorname{val}(\zeta + 1) = 0$임을 보여라.
5. $p \ge 3$이면 $\mathbb{Q}$에는 이런 $\zeta$가 없음을 3에서 끌어내라.
:::

:::solution
**1.** 표수가 $0$이므로 $m \ne 0$이다. $\operatorname{val}(-m) = \operatorname{val}(m)$이므로 $m \ge 1$이라 해도 된다. $m$은 $1$을 $m$번 더한 것이고 $\operatorname{val}(1) = 0$이므로 [[valuation-on-a-field|체의 값매김]]의 (3)의 (i)에 의해 $\operatorname{val}(m) \ge 0$이다.

**2.** [[binomial-theorem|이항정리]]의 (1)에 의해 $(X + 1)^p - 1 = \sum_{k=1}^{p} C(p, k)X^k = Xg$이다. $X$에 $\zeta - 1$을 넣으면 왼쪽은 $\zeta^p - 1 = 0$이고 $\zeta - 1 \ne 0$이므로 $g(\zeta - 1) = 0$이다.

**3.** $\nu = \operatorname{val}(p)$라 하자. 1에 의해 $\nu \ge 0$이다. $g$의 상수항은 $C(p, 1) = p$이고 $X^{p-1}$의 계수는 $1$이다. $0 < i < p - 1$이면 이항계수의 (5)에 의해 $C(p, i + 1)$은 $p$와 자연수의 곱이므로 값매김이 $\nu$ 이상이다. $r = \frac{\nu}{p - 1}$에서 $\operatorname{trop} g$의 항을 보면, 지수 $0$과 $p - 1$의 항은 모두 $\nu$이고 그 사이의 항은 $\nu + ir \ge \nu$이다. 그러므로 $r$은 중복도가 $p - 1$인 열대 근이다. [[fundamental-theorem-of-tropical-algebra|열대 대수학의 기본정리]]의 (3)에 의해 중복도의 합이 $p - 1$이므로 다른 열대 근은 없다. $\zeta - 1$은 $g$의 $0$이 아닌 근이므로 [[tropicalization-of-a-polynomial|다항식의 열대화]]의 (2)에 의해 $\operatorname{val}(\zeta - 1) = r$이다. $p = 2$이면 $\zeta = -1$이고 $\operatorname{val}(-2) = \operatorname{val}(2)$와 맞는다.

**4.** $(\zeta^2)^p = 1$이다. $\zeta^2 = 1$이면 $p$가 홀수이므로 $\zeta = \zeta^p \cdot (\zeta^2)^{-(p-1)/2} = 1$이 되어 가정에 어긋난다. 따라서 $\zeta^2 \ne 1$이고, 3을 $\zeta^2$에도 쓸 수 있다. $\zeta^2 - 1 = (\zeta - 1)(\zeta + 1)$이므로
$$
\begin{aligned}
\operatorname{val}(\zeta + 1) &= \operatorname{val}(\zeta^2 - 1) \\
&\quad - \operatorname{val}(\zeta - 1) = 0
\end{aligned}
$$
이다.

**5.** $K = \mathbb{Q}$, $\operatorname{val} = \operatorname{val}_p$이면 $\operatorname{val}_p(p) = 1$이므로 3에 의해 $\operatorname{val}_p(\zeta - 1) = \frac{1}{p - 1}$이어야 한다. $p \ge 3$이면 이것은 정수가 아닌데 $\operatorname{val}_p$의 값군은 $\mathbb{Z}$이다.
:::

:::exercise[형식적 멱급수의 거듭제곱근]
$k$는 체이고 $m$은 자연수이다. $k[[X]]$는 형식적 멱급수환이고, $m$을 $k$의 원소로 본 것을 $m \cdot 1$로 쓴다.

1. $m \cdot 1 \ne 0$이라 하자. $c \in k$, $c \ne 0$이고 $u \in k[[X]]$의 상수항이 $c^m$이면, $z^m = u$이고 상수항이 $c$인 $z \in k[[X]]$가 정확히 하나 있음을 보여라.
2. $k = \mathbb{Q}$일 때 $z^3 = 1 + X$이고 상수항이 $1$인 $z$를 $X^2$의 항까지 구하라.
3. $m \cdot 1 = 0$이면 $z^m = 1 + X$인 $z \in k[[X]]$가 없음을 보여라.
:::

:::solution
**1.** $f = Y^m - u \in k[[X]][Y]$는 모닉이고 계수를 상수항으로 바꾸면
$$
\begin{aligned}
\bar f &= Y^m - c^m = (Y - c)h_0, \\
h_0 &= \sum_{j=0}^{m-1} c^{\,m-1-j}\,Y^j
\end{aligned}
$$
이다. $h_0(c) = m \cdot c^{m-1}$이고, $m \cdot 1 \ne 0$이고 $c \ne 0$이므로 이것은 $0$이 아니다. [[lifting-coprime-factorizations|서로소인 분해 들어 올리기]]의 (2)에 의해 상수항이 $c$인 $f$의 근이 정확히 하나 있다. $f$의 근은 $z^m = u$인 $z$이다.

**2.** 1에 의해 그런 $z$가 하나 있다. $z$의 $1$차 계수와 $2$차 계수를 $a$, $b$라 하자. $z^3$의 $1$차 계수는 $3a$이고 $2$차 계수는 $3b + 3a^2$이다. $3a = 1$, $3b + 3a^2 = 0$에서 $a = \frac{1}{3}$, $b = -\frac{1}{9}$이다. 답은 $1 + \frac{1}{3}X - \frac{1}{9}X^2 + \cdots$이다.

**3.** $z$의 상수항과 $1$차 계수를 $z_0$, $z_1$이라 하자. 모든 자연수 $j$에서 $z^j$의 상수항은 $z_0^{\,j}$이고 $1$차 계수는 $j \cdot z_0^{\,j-1}z_1$임을 귀납법으로 보인다. $j = 1$이면 분명하다. $j$에서 성립하면 $z^{j+1} = z^j z$의 $1$차 계수는 [[formal-power-series|형식적 멱급수]]의 곱의 정의에 의해
$$
\begin{aligned}
&z_0^{\,j}z_1 + (j \cdot z_0^{\,j-1}z_1)z_0 \\
&\quad = (j + 1) \cdot z_0^{\,j}z_1
\end{aligned}
$$
이다. $m \cdot 1 = 0$이면 $z^m$의 $1$차 계수는 $0$이다. $1 + X$의 $1$차 계수는 $1$이므로 $z^m = 1 + X$일 수 없다. 1의 가정 $m \cdot 1 \ne 0$은 뺄 수 없다.
:::

:::exercise[로랑 급수체 위의 기약 다항식]
$L = \mathbb{C}((t))$이고 $N$은 자연수, $\omega = \omega_N$은 [[roots-of-unity|1의 거듭제곱근]]의 $\exp(2\pi i/N)$이다. $a \in \mathbb{C}((t^{1/N}))$에 대하여, 정수 $k$에서 $\frac{k}{N}$의 값이 $\omega^k a(\frac{k}{N})$이고 다른 유리수에서 $0$인 함수를 $\sigma(a)$라 하자.

1. $\sigma$는 $1$을 $1$로 보내는 $\mathbb{C}((t^{1/N}))$에서 자신으로의 환 준동형이고, $a \ne 0$이면 $\operatorname{val}(\sigma(a)) = \operatorname{val}(a)$임을 보여라. 또 $\sigma(a) = a$인 것은 정확히 $a \in L$일 때임을 보여라.
2. $f \in L[Y]$가 $L$ 위에서 기약이고 $f(0) \ne 0$이면 $\operatorname{trop} f$의 열대 근은 하나뿐임을 보여라.
3. $h = Y^4 + tY + t^3$은 $L$ 안에 값매김이 $2$인 근을 가짐을 보여라.
4. $\mathbb{Q}$와 $\operatorname{val}_2$에서는 2와 같은 결론이 성립하지 않음을 $X^2 + X + 2$로 보여라.
:::

:::solution
**1.** $\sigma(a)$의 받침은 $a$의 받침과 같으므로 $\sigma(a) \in \mathbb{C}((t^{1/N}))$이고 값매김이 같다. $\sigma(a + b) = \sigma(a) + \sigma(b)$는 정의에서 바로 나오고, $\omega^0 = 1$이므로 $\sigma(1) = 1$이다. $ab$의 $\frac{k}{N}$에서의 값은 $a(\frac{i}{N})\,b(\frac{k - i}{N})$ 꼴의 유한 합이고 $\omega^k = \omega^i\omega^{k-i}$이므로 $\sigma(ab) = \sigma(a)\sigma(b)$이다.

$\sigma(a) = a$인 것은 모든 정수 $k$에서 $(\omega^k - 1)\,a(\frac{k}{N}) = 0$인 것과 같다. 1의 거듭제곱근의 (1)과 (2)에 의해 $\omega^k = 1$인 것은 정확히 $N \mid k$일 때이므로, 이것은 $a$의 받침이 정수로만 되어 있다는 것, 곧 $a \in L$과 같다.

**2.** [[newton-puiseux-theorem|뉴턴–퓌죄 정리]]의 (1)에 의해 $f$는 $\mathbb{C}\{\{t\}\}$에서 일차식의 곱으로 나뉜다. $f$의 근 $z$를 하나 잡는다. $f(0) \ne 0$이므로 $z \ne 0$이다. [[puiseux-series-field|퓌죄 급수체]]의 (5)에 의해 $z \in \mathbb{C}((t^{1/N}))$인 자연수 $N$이 있다. 이 $N$에 대한 1의 $\sigma$를 써서
$$
g = \prod_{j=0}^{N-1} \bigl(Y - \sigma^j(z)\bigr)
$$
로 두자. $\omega^N = 1$이므로 $\sigma^N(z) = z$이다. $g$의 계수를 $\sigma$로 옮기면 인수의 순서만 바뀌므로 $g$는 그대로이고, 1에 의해 $g \in L[Y]$이다. 또 $g(z) = 0$이다.

$f$와 $g$는 $L[Y]$에서 서로소가 아니다. 서로소이면 [[coprime-polynomials-and-bezout|다항식의 서로소와 베주 항등식]]의 (1)에 의해 $qf + sg = 1$인 $q, s \in L[Y]$가 있는데, $z$를 넣으면 $0 = 1$이 된다. 따라서 $f$와 $g$를 함께 나누는 모닉 다항식 $d \ne 1$이 있다. $d$의 차수는 $1$ 이상이고 $f$가 기약이므로 $f$는 $d$의 $0$이 아닌 상수배이다. 그러므로 $f$는 $g$를 나눈다. $f$의 모든 근은 $g$의 근, 곧 어떤 $\sigma^j(z)$이고, 1에 의해 값매김이 모두 $\operatorname{val}(z)$이다. [[valuations-of-roots|근의 값매김과 열대 근]]의 (2)에 의해 $\operatorname{trop} f$의 열대 근은 $\operatorname{val}(z)$ 하나이다.

**3.** $\operatorname{trop} h$는 $\min\{3,\ 1 + x,\ 4x\}$이다. $x = 2$에서 세 항은 $3, 3, 8$이고 $x = \frac{1}{3}$에서는 $3, \frac{4}{3}, \frac{4}{3}$이다. 따라서 열대 근은 $2$(중복도 $1$)와 $\frac{1}{3}$(중복도 $3$)이고, 중복도의 합이 $4$이므로 이것이 전부이다.

$h$를 $L$ 위의 기약 다항식의 곱으로 쓰자. $h(0) \ne 0$이므로 각 인수의 $0$에서의 값도 $0$이 아니다. [[tropicalization-of-a-polynomial|다항식의 열대화]]의 (1)에 의해 인수들에서의 $2$의 중복도를 더하면 $1$이므로, $\operatorname{trop} f$에서 $2$의 중복도가 $1$인 인수 $f$가 있다. 2에 의해 $\operatorname{trop} f$의 열대 근은 $2$뿐이고, $f(0) \ne 0$이므로 중복도의 합 $1$이 $f$의 차수이다. $f$는 일차식이므로 $L$ 안에 근을 갖고, 그 근은 $h$의 근이며 값매김은 $2$이다.

**4.** $\operatorname{val}_2$를 준 열대화는 $\min\{1,\ x,\ 2x\}$이고 계수 $(1, 0, 0)$에서 $2 \cdot 0 < 1 + 0$이므로 [[tropical-polynomial-examples|열대 다항식의 예]]의 (1)의 (i)에 의해 열대 근은 $0$과 $1$ 둘이다. 그러나 $x^2 + x + 2 = (x + \frac{1}{2})^2 + \frac{7}{4} > 0$이므로 $X^2 + X + 2$는 유리수 근을 갖지 않고, 차수가 $2$이므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $\mathbb{Q}$ 위에서 기약이다.
:::
