---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[원소가 셋인 체에서 모닉으로 만들기]
$k = \mathbb{Z}_3$이고 $P = k[X_1, X_2]$이며 $f = X_1^3X_2 - X_1X_2^3$이라 하자.

1. $c \in k$라 하고, $f$의 $X_1$에 $X_1 + cX_2$를, $X_2$에 $X_2$를 대입한 다항식을 $f_c$라 하자. 어느 $c$에서도 $f_c$는 $X_2$에 대하여 모닉인 다항식의 상수배가 아님을 보여라.
2. [[nagata-change-of-variables|거듭제곱을 더해 모닉으로 만들기]]의 (2)를 $N = 4$로 써서, $f$의 $X_1$에 $X_1 + X_2^4$을 대입한 다항식과 그것의 $X_2$에 대한 차수를 구하라.
3. $N = 2$는 그 항목의 (2)의 가정을 만족하지 않는다. 그래도 $X_1$에 $X_1 + X_2^2$을 대입하면 $X_2$에 대하여 모닉인 다항식이 됨을 보여라.
:::

:::solution
$k$에서 $3 = 0$이므로 $P$의 원소 $a$, $b$에 대하여
$$
\begin{aligned}
(a + b)^3 &= a^3 + 3a^2b + 3ab^2 + b^3 \\
&= a^3 + b^3
\end{aligned}
$$
이다.

**1.** $k$의 원소 $0$, $1$, $2$에서 $c^3$은 차례로 $0$, $1$, $8 = 2$이므로 모든 $c \in k$에서 $c^3 = c$이다. 따라서
$$
\begin{aligned}
f_c &= (X_1^3 + c^3X_2^3)X_2 \\
&\quad - (X_1 + cX_2)X_2^3 \\
&= X_1^3X_2 - X_1X_2^3 \\
&\quad + (c^3 - c)X_2^4 = f
\end{aligned}
$$
이다. $f_c = ag$이고 $a \in k$이며 $g$가 $X_2$에 대하여 모닉이라 하자. $f \ne 0$이므로 $a \ne 0$이고, $f$와 $g$의 받침이 같으므로 $\deg_2 g = \deg_2 f = 3$이다. [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 모닉의 뜻에 의해 $g$에서 $X_2^3$의 계수는 $1$이고, $f$에서 $X_2^3$의 계수는 $a \ne 0$이어야 한다. 그러나 $f$에는 $X_2^3$항이 없으므로 모순이다.

**2.** $f$의 받침은 $(3, 1)$과 $(1, 3)$이고 성분은 모두 $4$보다 작다. $N = 4$이면 $w(\alpha) = \alpha_2 + 4\alpha_1$이므로 $w(3, 1) = 13$, $w(1, 3) = 7$이다. 큰 쪽은 $13$이고 $(3, 1)$의 계수는 $1$이다. 거듭제곱을 더해 모닉으로 만들기의 (2)에 의해 대입한 다항식은 $X_2$에 대하여 모닉이고 $X_2$에 대한 차수는 $13$이다. 실제로 계산하면
$$
\begin{aligned}
&(X_1^3 + X_2^{12})X_2 - (X_1 + X_2^4)X_2^3 \\
&\quad = X_2^{13} - X_2^7 \\
&\qquad - X_1X_2^3 + X_1^3X_2
\end{aligned}
$$
이다.

**3.** $f$의 받침의 성분 $3$이 $2$보다 작지 않으므로 $N = 2$는 (2)의 가정을 만족하지 않는다. 대입한 다항식은
$$
\begin{aligned}
&(X_1^3 + X_2^6)X_2 - (X_1 + X_2^2)X_2^3 \\
&\quad = X_2^7 - X_2^5 \\
&\qquad - X_1X_2^3 + X_1^3X_2
\end{aligned}
$$
이다. $X_2^7$의 계수가 $1$이고 다른 항에서 $X_2$의 지수는 $7$보다 작으므로 $X_2$에 대하여 모닉이다. (2)의 가정은 모닉이 되기에 충분한 조건이고, 필요한 조건은 아니다.
:::

:::exercise[곡선 X²Y = 1 의 뇌터 정규화]
$k$가 체이고 $A = k[X, Y]/(X^2Y - 1)$이라 하자. 괄호는 그 다항식이 생성한 아이디얼이고, $x$, $y$는 $X$, $Y$의 잉여류이다. $c, d \in k$에 대하여 $u = cx + dy$라 하자. $u$ 하나로 이루어진 열이 $A$의 뇌터 정규화인 것은 정확히 $c \ne 0$이고 $d \ne 0$일 때임을 보여라.
:::

:::solution
$K$를 $k[T]$의 [[field-of-fractions|분수체]]라 하자. $X$에 $T$를, $Y$에 $T^{-2}$을 대입하면 $X^2Y - 1$은 $0$이 된다. 따라서 [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (1)에 의해, $k$의 원소를 움직이지 않고 $x$를 $T$로, $y$를 $T^{-2}$으로 보내는 환 준동형 $\theta : A \to K$가 있다.

*$c \ne 0$, $d \ne 0$일 때.* 먼저 $f$를 $f(u)$로 보내는 $k[U] \to A$가 단사임을 보인다. $f = \sum_{i=0}^{m} a_iU^i$이고 $a_m \ne 0$이라 하자. $\theta(u) = cT + dT^{-2}$이므로
$$
\begin{aligned}
&T^{2m}\,\theta(f(u)) \\
&\quad = \sum_{i=0}^{m} a_iT^{2m-2i}(cT^3 + d)^i
\end{aligned}
$$
이다. 오른쪽은 $k[T]$의 원소이고, $i$번째 항은 $0$이거나 차수가 $2m + i$이다. 따라서 $T^{3m}$의 계수는 $a_mc^m \ne 0$이고 $f(u) \ne 0$이다.

다음으로 $x^2y = 1$과 $dy = u - cx$에서 $x^2(u - cx) = d$이다. $c \ne 0$이므로
$$
x^3 - c^{-1}u\,x^2 + c^{-1}d = 0
$$
이고 $x$는 $k[u]$ 위에서 정수적이다. [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (ii)에 의해 $k[u][x]$는 $k[u]$의 유한 확대이다. $y = d^{-1}(u - cx)$이므로 $k[u][x]$는 $k$, $x$, $y$를 품고 $A$ 전체이다. 따라서 $u$는 뇌터 정규화이다.

*$c \ne 0$, $d = 0$일 때.* $u = cx$이고 $k[u] = k[x]$이다. $A$가 $k[x]$의 유한 확대라 하자. 환 위에서 정수적인 원소의 (3)의 (i)에 의해 $y$는 $k[x]$ 위에서 정수적이고, $D \ge 1$과 $a_0, \dots, a_{D-1} \in k[X]$가 있어 $y^D + \sum_{e=0}^{D-1} a_e(x)y^e = 0$이다. $\theta$를 적용하고 $T^{2D}$을 곱하면
$$
1 + \sum_{e=0}^{D-1} a_e(T)\,T^{2(D-e)} = 0
$$
이다. 이것은 $k[T]$의 등식이고 $D - e \ge 1$이므로 왼쪽의 상수항은 $1$이다. 모순이다.

*$c = 0$, $d \ne 0$일 때.* $u = dy$이고 $k[u] = k[y]$이다. $A$가 $k[y]$의 유한 확대라면 위와 같이 $D \ge 1$과 $a_0, \dots, a_{D-1} \in k[Y]$가 있어 $x^D + \sum_{e=0}^{D-1} a_e(y)x^e = 0$이고, $\theta$를 적용하면
$$
T^D + \sum_{e=0}^{D-1} a_e(T^{-2})\,T^e = 0
$$
이다. 합의 항은 $T^j$($j \le D - 1$)의 상수배의 합이다. 음의 지수가 없어지도록 $T$의 거듭제곱 $T^M$을 곱하면 $k[T]$에서 $T^{D+M}$의 계수가 $1$인 다항식이 $0$이라는 모순이 된다.

*$c = d = 0$일 때.* $u = 0$이므로 $k[U] \to A$는 $U \ne 0$을 $0$으로 보내고 단사가 아니다.
:::

:::exercise[공통 영점이 없다는 증명서와 표수]
$k$가 체이고 $P = k[X, Y]$이며
$$
\begin{aligned}
f_1 &= XY - 1, \quad f_2 = X + Y, \\
f_3 &= X^2 + Y^2 - 3, \\
I &= f_1P + f_2P + f_3P
\end{aligned}
$$
라 하자.

1. $k$에서 $5 \ne 0$이면 $f_1h_1 + f_2h_2 + f_3h_3 = 1$인 $h_1, h_2, h_3 \in P$를 구하고, $k$ 위의 어느 유한 확대체에도 세 식의 공통 영점이 없음을 보여라.
2. $k = \mathbb{Z}_5$이면 $I = (X + Y)P + (X^2 + 1)P$임을 보이고, $\mathbf{Z}(I)$를 구하라.
3. $k = \mathbb{Z}_5$일 때 $\operatorname{rad} I = I$임을 보여라.
:::

:::solution
**1.** $(X + Y)^2 = X^2 + Y^2 + 2XY$이므로
$$
\begin{aligned}
&f_3 - (X + Y)f_2 + 2f_1 \\
&\quad = (X^2 + Y^2 - 3) \\
&\qquad - (X^2 + Y^2 + 2XY) \\
&\qquad + (2XY - 2) = -5
\end{aligned}
$$
이다. $k$에서 $5 \ne 0$이므로 $h_1 = -\frac{2}{5}$, $h_2 = \frac{1}{5}(X + Y)$, $h_3 = -\frac{1}{5}$로 두면 된다. 유한 확대체 $L$의 점 $a \in L^2$에서 세 식이 모두 $0$이면 이 등식에 $a$를 대입해 $0 = 1$을 얻으므로 공통 영점은 없다. [[weak-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 약한 영점정리]]의 (3)은 거꾸로 공통 영점이 없으면 이런 $h_1$, $h_2$, $h_3$이 반드시 있다고 말한다.

**2.** $J = (X + Y)P + (X^2 + 1)P$라 하자. $X^2 + 1 = X(X + Y) - (XY - 1)$이므로 $X^2 + 1 \in I$이고 $J \subseteq I$이다. 거꾸로 같은 등식에서 $f_1 = X(X + Y) - (X^2 + 1) \in J$이고, $f_2 \in J$이다. $k$에서 $5 = 0$이므로 1의 등식에서 $f_3 = (X + Y)f_2 - 2f_1 \in J$이다. 따라서 $I = J$이다.

$k = \mathbb{Z}_5$에서 $(X - 2)(X - 3) = X^2 - 5X + 6 = X^2 + 1$이다. $(a, b) \in k^2$이 $I$의 영점인 것은 정확히 $a^2 + 1 = 0$이고 $b = -a$일 때이므로, $a = 2$, $b = -2 = 3$이거나 $a = 3$, $b = -3 = 2$이다. 곧 $\mathbf{Z}(I) = \{(2, 3), (3, 2)\}$이다.

**3.** $I \subseteq \operatorname{rad} I$이므로 $f \in \operatorname{rad} I$이면 $f \in I$임을 보이면 된다. [[radical-of-an-ideal|아이디얼의 근기]]의 (5)의 (ii)에 의해 $f(2, 3) = f(3, 2) = 0$이다. 부정원이 하나인 다항식 $g = f(X, -X) \in k[X]$를 두자. 몫환 $P/(X + Y)P$에서 $Y$의 잉여류는 $-X$의 잉여류와 같으므로 $f - g \in (X + Y)P \subseteq I$이다. 또
$$
\begin{aligned}
g(2) &= f(2, -2) = f(2, 3) = 0, \\
g(3) &= f(3, -3) = f(3, 2) = 0
\end{aligned}
$$
이다. [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (2)에 의해 $g = (X - 2)q$이고, $3$을 대입하면 $q(3) = 0$이므로 $q = (X - 3)q'$이다. 따라서 $g = (X^2 + 1)q' \in I$이고 $f \in I$이다.
:::

:::exercise[근기의 원소마다 다른 지수]
$k$가 체이고 $P = k[X, Y]$이며 $I = (X^2 + Y^2)P + XYP$라 하자. $\operatorname{rad} I$의 원소 $f$에 대하여 $f^m \in I$인 가장 작은 자연수 $m$을 여기서만 $f$의 지수라 부르자.

1. $\operatorname{rad} I = XP + YP$임을 보여라. $k$의 표수는 정하지 않는다.
2. $X$의 지수는 $3$이고 $X + Y$의 지수는 $2$임을 보여라.
3. $(\operatorname{rad} I)^n \subseteq I$인 가장 작은 자연수 $n$과 $\dim_k P/I$를 구하라.
:::

:::solution
$\mathfrak{m} = XP + YP$라 하자. $\mathfrak{m}$은 상수항이 $0$인 다항식 전체이다.

**1.** 다음 두 등식이 성립한다.
$$
\begin{aligned}
X^3 &= X(X^2 + Y^2) - Y \cdot XY, \\
Y^3 &= Y(X^2 + Y^2) - X \cdot XY
\end{aligned}
$$
따라서 $X^3, Y^3 \in I$이고 $X, Y \in \operatorname{rad} I$이다. $\operatorname{rad} I$는 아이디얼이므로 $\mathfrak{m} \subseteq \operatorname{rad} I$이다. 거꾸로 $I \subseteq \mathfrak{m}$이고, $\mathfrak{m}$은 [[weak-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 약한 영점정리]]의 (1)에서 $L = k$, $a = (0, 0)$으로 둔 극대 아이디얼 $\mathfrak{m}_a$이므로 소 아이디얼이다. [[radical-of-an-ideal|아이디얼의 근기]]의 (2)와 (4)에 의해 $\operatorname{rad} I \subseteq \operatorname{rad} \mathfrak{m} = \mathfrak{m}$이다.

**2.** $I$의 원소를 $p(X^2 + Y^2) + qXY$($p, q \in P$)로 쓰고 $p$, $q$의 상수항을 $p_0$, $q_0$이라 하자. 이 원소에는 전체 차수가 $1$ 이하인 항이 없고, 전체 차수가 $2$인 부분은
$$
p_0X^2 + q_0XY + p_0Y^2
$$
이다. 따라서 $I$의 원소에서 $X^2$의 계수와 $Y^2$의 계수는 같다. $X^2$에서는 $1$과 $0$이므로 $X^2 \notin I$이다. $X \notin I$이고 $X^3 \in I$이므로 $X$의 지수는 $3$이다.

$X + Y$는 전체 차수가 $1$인 항을 가지므로 $I$에 속하지 않고, $(X + Y)^2 = (X^2 + Y^2) + 2XY \in I$이다. 따라서 $X + Y$의 지수는 $2$이다.

**3.** 1에 의해 $\operatorname{rad} I = \mathfrak{m}$이다. $\mathfrak{m}^3$은 $X^3$, $X^2Y$, $XY^2$, $Y^3$으로 생성되고, 가운데 둘은 $XY$의 배수이므로 $\mathfrak{m}^3 \subseteq I$이다. $X^2 \in \mathfrak{m}^2$이고 $X^2 \notin I$이므로 $\mathfrak{m}^2 \subseteq I$가 아니고, $\mathfrak{m}^2 \subseteq \mathfrak{m}$이므로 $\mathfrak{m} \subseteq I$도 아니다. 가장 작은 $n$은 $3$이다.

$X$, $Y$의 잉여류를 $x$, $y$라 하자. $\mathfrak{m}^3 \subseteq I$이고 $xy = 0$, $y^2 = -x^2$이므로 $P/I$의 모든 원소는 $1$, $x$, $y$, $x^2$의 일차결합이다. $a, b, c, e \in k$이고 $a + bX + cY + eX^2 \in I$이면, 전체 차수가 $1$ 이하인 항이 없으므로 $a = b = c = 0$이고, 2에서 본 대로 $X^2$과 $Y^2$의 계수가 같으므로 $e = 0$이다. 따라서 네 원소는 기저이고 $\dim_k P/I = 4$이다.
:::

:::exercise[원소가 둘인 체 위의 평면의 극대 아이디얼 세기]
$k = \mathbb{Z}_2$이고 $P = k[X, Y]$라 하자. $L = \{0, 1, \omega, \omega + 1\}$은 [[nullstellensatz-over-non-closed-fields-examples|대수적으로 닫히지 않은 체의 영점정리 예]]의 (5)에 나온, $\omega^2 + \omega + 1 = 0$이고 원소가 $4$개인 $k$ 위의 유한 확대체이다.

1. $L$에서 $L$로 가는 전단사인 $k$-대수 준동형은 정확히 두 개임을 보여라.
2. $k$ 위의 유한 확대체 가운데 원소가 $4$개인 것은 모두 $L$과 $k$-대수로 동형임을 보여라.
3. $P$의 극대 아이디얼 $M$ 가운데 $P/M$의 원소가 $2$개인 것은 $4$개, $P/M$의 원소가 $4$개인 것은 $6$개임을 보여라.
4. 점 $(\omega, \omega + 1)$이 주는 극대 아이디얼은 $(X^2 + X + 1)P + (X + Y + 1)P$임을 보여라.
:::

:::solution
$k$를 포함하는 가환환에서는 $2 = 0$이므로 $(s + t)^2 = s^2 + t^2$이다.

**1.** $\rho : L \to L$이 전단사인 $k$-대수 준동형이라 하자. $\rho(\omega)$는 $T^2 + T + 1$의 근이고 $0$과 $1$은 근이 아니므로 $\rho(\omega)$는 $\omega$이거나 $\omega + 1$이다. $L$의 원소는 $a + b\omega$($a, b \in k$) 꼴이므로 $\rho$는 $\rho(\omega)$로 정해진다. 항등함수는 $\rho(\omega) = \omega$인 것이다. $\varphi(t) = t^2$인 함수 $\varphi : L \to L$은 합과 곱과 $1$을 지키고 $k$의 원소를 움직이지 않으며, $\varphi(\omega) = \omega^2 = \omega + 1$이다. $L$은 체이므로 $t^2 = 0$이면 $t = 0$이고, $\varphi$는 단사이다. 원소가 $4$개인 집합에서 자신으로 가는 단사이므로 전단사이다. 따라서 정확히 두 개이다.

**2.** $L'$이 $k$ 위의 유한 확대체이고 원소가 $4$개라 하자. $0$도 $1$도 아닌 $t \in L'$을 고르면 $t + 1$은 $0$, $1$, $t$와 다르므로 $L' = \{0, 1, t, t + 1\}$이다. $t \ne 0$이므로 $t^2 \ne 0$이고, $t^2 = 1$이면 $(t + 1)^2 = 0$이 되어 $t = 1$이므로 $t^2 \ne 1$이며, $t^2 = t$이면 $t = 1$이므로 $t^2 \ne t$이다. 따라서 $t^2 = t + 1$이고 $t^2 + t + 1 = 0$이다.

$T$에 $\omega$를 대입하는 $k$-대수 준동형 $k[T] \to L$과 $t$를 대입하는 $k[T] \to L'$은 모두 전사이다. $T^2 + T + 1$은 $k$ 안에 근이 없는 이차식이므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 기약이고, [[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (2)에 의해 이것이 생성한 아이디얼은 극대이다. 두 핵은 이 아이디얼을 포함하는 진아이디얼이므로 이 아이디얼과 같다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)에 의해 $L$과 $L'$은 모두 $k[T]/(T^2 + T + 1)k[T]$와 동형이고, 이 동형은 $k$의 원소를 움직이지 않는다.

**3.** [[weak-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 약한 영점정리]]의 (1)과 (2)에 의해 $P$의 극대 아이디얼은 정확히 유한 확대체의 점 $a$에 대한 $\mathfrak{m}_a$이고, $P/\mathfrak{m}_a$는 $k[a_1, a_2]$와 동형이다.

*원소가 $2$개일 때.* $P/M$의 원소가 $2$개이면 $P/M$은 $k$이고, $M = \mathfrak{m}_a$인 $a \in k^2$이 있다. 거꾸로 $a \in k^2$이면 $k[a_1, a_2] = k$이다. 대수적으로 닫히지 않은 체의 영점정리 예의 (1)에 의해 $a, b \in k^2$에서 $\mathfrak{m}_a = \mathfrak{m}_b$인 것은 $a = b$일 때뿐이다. $k$-대수 준동형 $k \to k$는 항등함수이기 때문이다. $k^2$의 점은 $4$개이므로 이런 극대 아이디얼은 $4$개이다.

*원소가 $4$개일 때.* $P/M$의 원소가 $4$개이면 2에 의해 $P/M$은 $L$과 동형이다. $P/M$ 안의 점을 이 동형으로 옮기면 $M = \mathfrak{m}_a$인 $a \in L^2$을 얻고, $P/M$이 $k$가 아니므로 $a \notin k^2$이다. 거꾸로 $a \in L^2$이고 $a \notin k^2$이면 $k[a_1, a_2]$는 $k$보다 큰 $L$의 부분환이다. 이것은 $\omega$나 $\omega + 1$을 품으므로 $L$ 전체이고 원소가 $4$개이다. 이런 점은 $16 - 4 = 12$개이다.

두 점 $a$, $b$가 이런 점일 때 $\mathfrak{m}_a = \mathfrak{m}_b$인 것은 정확히 $\rho(a_1) = b_1$, $\rho(a_2) = b_2$인 전단사 $k$-대수 준동형 $\rho : L \to L$이 있을 때이다. 1에 의해 $\rho$는 항등함수이거나 $\varphi$이다. $\varphi$가 움직이지 않는 $L$의 원소는 $0$과 $1$뿐이므로 $a \notin k^2$이면 $(\varphi(a_1), \varphi(a_2)) \ne a$이다. 또 $\varphi(\varphi(t)) = t^4 = t$이다. 따라서 $12$개의 점은 둘씩 짝지어지고, 극대 아이디얼은 $6$개이다.

**4.** $a = (\omega, \omega + 1)$이고 $J = (X^2 + X + 1)P + (X + Y + 1)P$라 하자. $\omega^2 + \omega + 1 = 0$이고 $\omega + (\omega + 1) + 1 = 0$이므로 $J \subseteq \mathfrak{m}_a$이다. 거꾸로 $f \in \mathfrak{m}_a$라 하고 $g = f(X, X + 1) \in k[X]$라 하자. $k$에서 $-1 = 1$이므로 $P/(X + Y + 1)P$에서 $Y$의 잉여류는 $X + 1$의 잉여류이고, $f - g \in J$이다. $g(\omega) = f(\omega, \omega + 1) = 0$이므로 $g$는 2의 준동형 $k[T] \to L$의 핵에 속하는 다항식을 $X$로 쓴 것이고, $X^2 + X + 1$의 배수이다. 따라서 $g \in J$이고 $f \in J$이다.
:::

:::exercise[식 여러 개를 식 하나로 바꾸기]
$k$가 체라 하자. 차수가 $1$ 이상인 모든 $g \in k[T]$가 $k$ 안에 근을 가질 때 $k$가 대수적으로 닫혀 있다고 한다.

1. $k$가 대수적으로 닫혀 있지 않으면, $\mathbf{Z}(G) = \{(0, 0)\}$이고 상수항이 $0$인 $G \in k[X, Y]$가 있음을 보여라.
2. $k$가 대수적으로 닫혀 있지 않다고 하자. $n \ge 0$, $s \ge 1$이고 $f_1, \dots, f_s \in P = k[X_1, \dots, X_n]$이면, $\mathbf{Z}(F) = \mathbf{Z}(f_1, \dots, f_s)$인 $F \in f_1P + \cdots + f_sP$가 있음을 보여라.
3. $k$가 대수적으로 닫혀 있으면, $\mathbf{Z}(F) = \{(0, 0)\}$인 $F \in k[X, Y]$는 없음을 보여라.
:::

:::solution
**1.** 차수가 $m \ge 1$이고 $k$ 안에 근이 없는 $g = \sum_{i=0}^{m} c_iT^i \in k[T]$를 잡고
$$
G = \sum_{i=0}^{m} c_iX^iY^{m-i}
$$
으로 두자. $m \ge 1$이므로 상수항은 $0$이고 $G(0, 0) = 0$이다. $(a, b) \in k^2$이고 $G(a, b) = 0$이라 하자. $b \ne 0$이면 $b^mg(ab^{-1}) = G(a, b) = 0$이 되어 $ab^{-1}$이 $g$의 근이므로 모순이다. 따라서 $b = 0$이고, 이때 $G(a, 0) = c_ma^m = 0$이며 $c_m \ne 0$이므로 $a = 0$이다.

**2.** $s$에 관한 귀납법을 쓴다. $s = 1$이면 $F = f_1$이다. $s \ge 2$라 하고, $\mathbf{Z}(F') = \mathbf{Z}(f_1, \dots, f_{s-1})$인 $F' \in f_1P + \cdots + f_{s-1}P$를 귀납법으로 얻자. $F = G(F', f_s)$로 둔다. $G$의 상수항이 $0$이므로 $F$는 $F'$과 $f_s$로 생성한 아이디얼에 속하고, 따라서 $f_1P + \cdots + f_sP$에 속한다. $a \in k^n$에서 $F(a) = G(F'(a), f_s(a))$이므로, 1에 의해 $F(a) = 0$인 것은 정확히 $F'(a) = 0$이고 $f_s(a) = 0$일 때이다. 곧 $\mathbf{Z}(F) = \mathbf{Z}(f_1, \dots, f_s)$이다.

**3.** $B = k[X, Y]$라 하고 $\mathbf{Z}(F) = \{(0, 0)\}$이라 하자. $X$와 $Y$는 $\mathbf{Z}(F)$의 점에서 $0$이므로 [[strong-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 강한 영점정리]]의 (4)에 의해 $X, Y \in \operatorname{rad} FB$이다. 따라서 $X^m = FA$, $Y^l = FC$인 $m, l \ge 1$과 $A, C \in B$가 있다. $X^m \ne 0$이므로 $F$와 $A$는 $0$이 아니다. [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)에 의해 곱의 $Y$에 대한 차수는 차수의 합이고 $X^m$의 $Y$에 대한 차수는 $0$이므로, $F$의 $Y$에 대한 차수는 $0$이다. $Y^l = FC$에서 같은 까닭으로 $F$의 $X$에 대한 차수도 $0$이다. 따라서 $F$는 $0$이 아닌 상수이고 $\mathbf{Z}(F) = \emptyset$이다. 모순이다.
:::

:::exercise[극대 아이디얼이 유한 개인 유한생성 대수]
$k$가 체라 하자.

1. $A$가 유한생성 가환 $k$-대수이고 정역이며 $A$의 극대 아이디얼이 유한 개이면, $A$는 체임을 보여라.
2. $k[X]$의 소 아이디얼 $Q = Xk[X]$에서의 분수환 $k[X]_Q$는 유한생성 가환 $k$-대수가 아님을 보여라.
3. $k$가 유한한 체여도 $k[X]$의 모닉 기약 다항식은 무한히 많음을 보여라.
:::

:::solution
**1.** [[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 (4)에 의해 $A$는 극대 조건을 갖고, [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (4)에 의해 극대 아이디얼이 적어도 하나 있다. 극대 아이디얼 전체를 $\mathfrak{m}_1, \dots, \mathfrak{m}_r$($r \ge 1$)이라 하자. [[strong-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 강한 영점정리]]의 (2)에 의해 이들의 교집합의 원소 $f$는 어떤 $m \ge 1$에서 $f^m = 0$이고, $A$가 정역이므로 $f = 0$이다. [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (6)의 (ii)에 의해
$$
\mathfrak{m}_1 \cdots \mathfrak{m}_r \subseteq \mathfrak{m}_1 \cap \cdots \cap \mathfrak{m}_r = \{0\}
$$
이다. $\{0\}$은 정역 $A$의 소 아이디얼이므로 그 항목의 (9)에 의해 어떤 $j$에서 $\mathfrak{m}_j \subseteq \{0\}$이다. 따라서 $\{0\}$이 극대 아이디얼이고, [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (5)에 의해 $A$는 체이다.

**2.** $k[X]_Q$는 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (6)에 의해 정역이다. [[local-ring|국소환과 소 아이디얼에서의 분수환]]의 (4)와 (2)에 의해 이 환은 국소환이고 극대 아이디얼은 하나이다. $\frac{X}{1}$는 $0$이 아니고, $X \in Q$이므로 국소환과 소 아이디얼에서의 분수환의 (4)에 의해 가역원이 아니다. 따라서 이 환은 체가 아니다. 유한생성 가환 $k$-대수라면 1에 의해 체여야 하므로 모순이다.

**3.** $k[X]$는 $X$ 하나로 생성되는 가환 $k$-대수이고 정역이며, [[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (1)에 의해 체가 아니다. 1에 의해 $k[X]$의 극대 아이디얼은 무한히 많다. $\{0\}$은 극대 아이디얼이 아니므로, [[principal-ideal-domain|주 아이디얼 정역]]의 (4)의 (i)에 의해 극대 아이디얼은 모두 모닉 다항식 $g$에 대한 $gk[X]$ 꼴이고, 기약 다항식과 극대 아이디얼의 (2)에 의해 이 $g$는 기약이다. 모닉 기약 다항식이 유한 개라면 극대 아이디얼도 유한 개여야 하므로 모순이다.
:::
