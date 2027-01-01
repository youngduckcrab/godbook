---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[시공간이 2차원일 때 두 점 옮기기]
$n = 1$이라 하자. $\Lambda(5, 3) = (5, -3)$인 $\Lambda \in \operatorname{O}(1, 1)$을 모두 구하고, 그 가운데 $\operatorname{SO}^{+}(1, 1)$의 원소의 신속도를 구하여라.
:::

:::solution
[[lorentz-group|로런츠 군]]의 (8)에 의해 $c = \cosh\chi$, $s = \sinh\chi$로 쓰면 $\Lambda$는 $\varepsilon = \pm1$인 다음 둘 가운데 하나의 꼴이다.
$$
\varepsilon\begin{pmatrix} c & s \\ s & c \end{pmatrix}, \quad \varepsilon\begin{pmatrix} c & -s \\ s & -c \end{pmatrix}
$$
$(5, 3)$은 미래 시간꼴이고 그 상 $(5, -3)$도 미래이다. $\varepsilon = -1$이면 왼쪽 위 성분이 음수이므로 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 (2)에 의해 미래 벡터가 과거 벡터로 간다. 따라서 $\varepsilon = 1$이다.

**첫째 꼴.** $5c + 3s = 5$, $3c + 5s = -3$이다. 이 연립방정식의 해는 하나뿐이고
$$
c = \tfrac{17}{8}, \quad s = -\tfrac{15}{8}
$$
이다. $c^2 - s^2 = \frac{289 - 225}{64} = 1$이고 $c > 0$이므로 실제로 이런 $\chi$가 있다. $\exp(\chi) = c + s = \frac14$이므로 $\chi = -\ln 4$이다.

**둘째 꼴.** $5c - 3s = 5$, $5s - 3c = -3$이다. 해는 $c = 1$, $s = 0$ 하나뿐이다.

따라서 구하는 것은
$$
\begin{aligned}
\Lambda_1 &= \tfrac18\begin{pmatrix} 17 & -15 \\ -15 & 17 \end{pmatrix}, \\
\Lambda_2 &= \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
\end{aligned}
$$
둘이다. 행렬식은 차례로 $1$과 $-1$이므로 $\operatorname{SO}^{+}(1, 1)$의 원소는 $\Lambda_1 = L(-\ln 4, (1))$ 하나이고 신속도는 $-\ln 4$이다.
:::

:::exercise[성분이 정수인 로런츠 변환]
$$
\Lambda = \begin{pmatrix} 3 & 2 & -2 \\ 2 & 1 & -2 \\ 2 & 2 & -1 \end{pmatrix}
$$
라 하자.

1. $\Lambda \in \operatorname{O}^{+}(1, 2)$임을 보여라.
2. $\Lambda = L_u\operatorname{diag}(1, R)$인 $u$와 $R$을 구하고, $\Lambda \in \operatorname{SO}^{+}(1, 2)$인지 말하여라.
3. $a^2 + b^2 = c^2$인 정수 $a, b, c$($c > 0$)가 있으면 $\Lambda(c, a, b)$도 정수로 된 같은 꼴의 벡터임을 보여라. $(5, 3, 4)$에서 시작해 $\Lambda$를 두 번 적용하여라.
:::

:::solution
**1.** $\Lambda$의 열 $(3, 2, 2)$, $(2, 1, 2)$, $(-2, -2, -1)$의 $q$의 값은 $-9 + 8 = -1$, $-4 + 5 = 1$, $-4 + 5 = 1$이다. 둘씩의 $\eta$의 값은
$$
\begin{aligned}
-6 + 2 + 4 &= 0, \\
6 - 4 - 2 &= 0, \\
4 - 2 - 2 &= 0
\end{aligned}
$$
이다. 세 열은 유사정규직교 기저이므로 [[lorentz-group|로런츠 군]]의 (1)에 의해 $\Lambda \in \operatorname{O}(1, 2)$이다. 왼쪽 위 성분이 $3 > 0$이므로 $\Lambda \in \operatorname{O}^{+}(1, 2)$이다.

**2.** [[boost-rotation-decomposition|부스트와 회전으로 분해하기]]의 (1)에 의해 $u = \Lambda e_0 = (3, 2, 2)$이다. $1 + u_0 = 4$이므로
$$
L_u = \begin{pmatrix} 3 & 2 & 2 \\ 2 & 2 & 1 \\ 2 & 1 & 2 \end{pmatrix}
$$
이다. $L_u$의 열을 $u, g_1, g_2$라 하면 $L_u\operatorname{diag}(1, R)$의 둘째 열은 $R_{1,1}g_1 + R_{2,1}g_2$이고 셋째 열은 $R_{1,2}g_1 + R_{2,2}g_2$이다. $\Lambda$의 둘째 열은 $g_2$, 셋째 열은 $-g_1$이므로
$$
R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
$$
이다. $\det R = 1$이므로 같은 (1)에 의해 $\Lambda \in \operatorname{SO}^{+}(1, 2)$이다.

**3.** $(c, a, b)$는 미래 빛꼴 벡터이다. 로런츠 군의 (4)와 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 (2)에 의해 $\Lambda(c, a, b)$도 미래 빛꼴이고, $\Lambda$의 성분이 정수이므로 이 벡터의 성분도 정수이다. 곧 $(c', a', b')$으로 쓰면 $c' > 0$이고 $a'^2 + b'^2 = c'^2$이다. 계산하면
$$
\begin{aligned}
\Lambda(5, 3, 4) &= (13, 5, 12), \\
\Lambda(13, 5, 12) &= (25, 7, 24)
\end{aligned}
$$
이다. $3^2 + 4^2 = 5^2$에서 $5^2 + 12^2 = 13^2$과 $7^2 + 24^2 = 25^2$이 나온다.
:::

:::exercise[시간꼴 반사 둘의 곱]
$\mathbf{e} \in \mathbb{R}^n$이 단위벡터이고 $\chi$가 실수이며 $u = (\cosh\chi, \sinh\chi\,\mathbf{e})$라 하자.

1. $s_us_{e_0} = L(2\chi, \mathbf{e})$임을 보여라.
2. 부스트는 모두 시간꼴 벡터에 대한 반사 둘의 곱이고, 반사 하나는 아님을 보여라.
3. $n = 2$이고 $w = (9, 4, 8)$일 때 $L_w = s_vs_{e_0}$인 정수 벡터 $v$를 하나 구하여라.
:::

:::solution
$c = \cosh\chi$, $s = \sinh\chi$로 쓴다. $q(u) = -c^2 + s^2 = -1$이므로 모든 $x$에서 $s_ux = x + 2\eta(x, u)u$이다. 또 [[lorentz-transformations-as-products-of-reflections|반사의 곱인 로런츠 변환]]의 (3)에 의해 $s_{e_0} = J$이다.

**1.** 두 행렬이 $e_0$, $(0, \mathbf{e})$와, $\langle \mathbf{e}, \mathbf{y} \rangle = 0$인 $(0, \mathbf{y})$에서 같은 값을 가지면 된다. 이 벡터들이 $\mathbb{R}^{1+n}$을 생성하기 때문이다.

$s_{e_0}e_0 = -e_0$이고 $\eta(-e_0, u) = c$이므로
$$
\begin{aligned}
s_us_{e_0}e_0 &= -e_0 + 2cu \\
&= (2c^2 - 1,\ 2cs\,\mathbf{e})
\end{aligned}
$$
이다. $s_{e_0}$은 $(0, \mathbf{e})$를 고정하고 $\eta((0, \mathbf{e}), u) = s$이므로
$$
\begin{aligned}
s_us_{e_0}(0, \mathbf{e}) &= (0, \mathbf{e}) + 2su \\
&= (2cs,\ (1 + 2s^2)\mathbf{e})
\end{aligned}
$$
이다. $(0, \mathbf{y})$는 $e_0$과 $u$에 모두 직교하므로 두 반사가 다 고정한다.

[[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2)와 (5)에 의해 $\cosh 2\chi = c^2 + s^2 = 2c^2 - 1 = 1 + 2s^2$이고 $\sinh 2\chi = 2cs$이다. 따라서 세 값은 [[lorentz-boost|로런츠 부스트]]의 (1)이 말하는 $L(2\chi, \mathbf{e})$의 값과 같다.

**2.** 로런츠 부스트의 (2)에 의해 모든 부스트는 어떤 $L(\chi', \mathbf{e})$이다. 1에서 $\chi = \chi'/2$로 두면 $L(\chi', \mathbf{e}) = s_us_{e_0}$이고 $u$와 $e_0$은 시간꼴이다. 반사의 행렬식은 $-1$이고(반사의 곱인 로런츠 변환의 (1)) 부스트의 행렬식은 $1$이므로 부스트는 반사 하나가 아니다.

**3.** $q(w) = -81 + 16 + 64 = -1$이다. $w = (\cosh\chi', \sinh\chi'\,\mathbf{e})$로 쓰고 $u = (\cosh\frac{\chi'}{2}, \sinh\frac{\chi'}{2}\,\mathbf{e})$로 두면 1의 첫 계산에서 $w = -e_0 + 2\cosh\frac{\chi'}{2}\,u$이다. 곧 $u$는 $w + e_0$의 양수배이다. 반사는 벡터에 $0$이 아닌 실수를 곱해도 바뀌지 않으므로
$$
v = \tfrac12(w + e_0) = (5, 2, 4)
$$
로 두면 $L_w = s_vs_{e_0}$이다. 실제로 $q(v) = -25 + 20 = -5$이고 $\eta(-e_0, v) = 5$이므로
$$
\begin{aligned}
s_v(-e_0) &= -e_0 + \tfrac{2 \cdot 5}{5}(5, 2, 4) \\
&= (9, 4, 8)
\end{aligned}
$$
이다.
:::

:::exercise[부스트와 평행이동을 합친 것의 고정점]
$\mathbf{e} \in \mathbb{R}^n$이 단위벡터이고 $\chi \ne 0$이며 $a = (a_0, \mathbf{a}) \in \mathbb{R}^{1+n}$이라 하자. 등거리변환 $f(x) = L(\chi, \mathbf{e})x + a$를 생각한다.

1. $f(x) = x$인 $x$가 있는 것은 정확히 $\mathbf{a}$가 $\mathbf{e}$의 실수배일 때임을 보여라.
2. $n = 1$이면 고정점이 꼭 하나임을 보여라. $n \ge 2$이면 고정점 전체는 어떤 집합인가?
3. $n = 1$, $\mathbf{e} = (1)$, $\cosh\chi = \frac53$, $\sinh\chi = \frac43$, $a = (1, 0)$일 때 고정점을 구하여라.
:::

:::solution
$c = \cosh\chi$, $s = \sinh\chi$로 쓴다. 모든 $x$는 $x = (x_0, r\mathbf{e} + \mathbf{y})$, $\langle \mathbf{e}, \mathbf{y} \rangle = 0$으로 꼭 한 가지로 쓰인다. 마찬가지로 $a = (a_0, b\mathbf{e} + \mathbf{z})$, $\langle \mathbf{e}, \mathbf{z} \rangle = 0$으로 쓴다.

**1.** [[lorentz-boost|로런츠 부스트]]의 (1)에 의해
$$
\begin{aligned}
&L(\chi, \mathbf{e})x \\
&= \bigl(cx_0 + sr,\ (sx_0 + cr)\mathbf{e} + \mathbf{y}\bigr)
\end{aligned}
$$
이다. 따라서 $f(x) = x$라는 것은 다음 셋이 모두 성립한다는 것이다.
$$
\begin{aligned}
(1 - c)x_0 - sr &= a_0, \\
-sx_0 + (1 - c)r &= b, \\
\mathbf{0} &= \mathbf{z}
\end{aligned}
$$
앞의 두 식의 계수로 만든 행렬의 행렬식은
$$
(1 - c)^2 - s^2 = 2 - 2c
$$
이고, $\chi \ne 0$이므로 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (3)의 (i)에 의해 $c > 1$이어서 $0$이 아니다. 그러므로 앞의 두 식을 만족하는 $(x_0, r)$은 언제나 꼭 하나 있고, 고정점이 있는 것은 정확히 $\mathbf{z} = \mathbf{0}$일 때, 곧 $\mathbf{a} = b\mathbf{e}$일 때이다.

**2.** $n = 1$이면 $\mathbf{e}$와 직교하는 벡터가 $\mathbf{0}$뿐이므로 $\mathbf{z} = \mathbf{0}$이고 $\mathbf{y} = \mathbf{0}$이다. 따라서 고정점은 꼭 하나이다. $n \ge 2$이고 $\mathbf{a} = b\mathbf{e}$이면 $(x_0, r)$은 하나로 정해지고 $\mathbf{y}$에는 제한이 없다. 곧 고정점 전체는 $p = (x_0, r\mathbf{e})$에 대하여
$$
\{p + (0, \mathbf{y}) : \langle \mathbf{e}, \mathbf{y} \rangle = 0\}
$$
이고, $p$를 지나는 $n - 1$차원 집합이다. $\mathbf{a}$가 $\mathbf{e}$의 실수배가 아니면 고정점은 없다.

**3.** $-\frac23x_0 - \frac43r = 1$, $-\frac43x_0 - \frac23r = 0$이다. 둘째 식에서 $r = -2x_0$이고, 첫째 식에 넣으면 $2x_0 = 1$이다. 고정점은 $(\frac12, -1)$이다. 실제로 부스트가 이 점을 $(\frac56 - \frac43, \frac23 - \frac53) = (-\frac12, -1)$로 보내고, 여기에 $(1, 0)$을 더하면 처음의 점이다.
:::

:::exercise[로런츠 변환의 실고윳값]
$\Lambda \in \operatorname{O}(1, n)$이고 $\lambda$, $\mu$는 $\Lambda$의 실고윳값이며 $x$, $y$는 차례로 $\lambda$, $\mu$에 속하는 고유벡터라 하자.

1. $\lambda \ne 1$이고 $\lambda \ne -1$이면 $x$가 빛꼴임을 보여라.
2. $\lambda\mu \ne 1$이면 $\eta(x, y) = 0$임을 보여라.
3. $\lambda \ne 0$이고 $\lambda^{-1}$도 $\Lambda$의 고윳값임을 보여라.
4. $1$도 $-1$도 아닌 실고윳값은 많아야 둘이고, 둘이면 곱이 $1$임을 보여라.
5. $\Lambda \in \operatorname{O}^{+}(1, n)$이면 그런 고윳값이 양수임을 보여라.
:::

:::solution
**1.** [[lorentz-group|로런츠 군]]의 (1)에 의해 $q(x) = q(\Lambda x) = \lambda^2q(x)$이다. $\lambda^2 \ne 1$이므로 $q(x) = 0$이고, 고유벡터는 $0$이 아니므로 $x$는 빛꼴이다.

**2.** $\eta(x, y) = \eta(\Lambda x, \Lambda y) = \lambda\mu\,\eta(x, y)$이고 $\lambda\mu \ne 1$이므로 $\eta(x, y) = 0$이다.

**3.** $\Lambda$는 가역이므로 $\lambda x = \Lambda x \ne 0$이고 $\lambda \ne 0$이다. $\Lambda - \lambda I_{n+1}$은 가역이 아니므로([[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (4)) 행렬식이 $0$이다. [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)에 의해 $\Lambda^T - \lambda I_{n+1}$의 행렬식도 $0$이고, $\Lambda^Tz = \lambda z$인 $z \ne 0$이 있다([[determinant-and-invertibility|행렬식과 가역성]]의 (3)). 로런츠 군의 (2)에서 $\Lambda^{-1} = J\Lambda^TJ$이고 $J^2 = I_{n+1}$이므로
$$
\begin{aligned}
\Lambda^{-1}(Jz) &= J\Lambda^Tz \\
&= \lambda Jz
\end{aligned}
$$
이다. 양쪽에 $\lambda^{-1}\Lambda$를 곱하면 $\Lambda(Jz) = \lambda^{-1}Jz$이다. $J$가 가역이므로 $Jz \ne 0$이고, $\lambda^{-1}$은 $\Lambda$의 고윳값이다.

**4.** $\lambda$와 $\mu$가 서로 다르고 둘 다 $1$도 $-1$도 아니라 하자. $\lambda\mu \ne 1$이면 1과 2에 의해 $x$와 $y$는 서로 직교하는 빛꼴 벡터이므로 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 (6)에 의해 평행하다. 그러면 $y$는 $x$의 실수배이므로 $\lambda$에도 속하는 고유벡터이고, 고유벡터 하나가 속하는 고윳값은 하나뿐이므로(고윳값과 고유벡터의 (5)) $\lambda = \mu$가 되어 모순이다. 따라서 $\lambda\mu = 1$이다. 곧 그런 고윳값 가운데 $\lambda$와 다른 것은 $\lambda^{-1}$뿐이다.

**5.** $x$는 빛꼴이므로 미래이거나 과거이다. 필요하면 $-x$로 바꾸어 미래라 하자. [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 (2)에 의해 $\Lambda x = \lambda x$도 미래이고, 두 벡터의 시간 성분이 모두 양수이므로 $\lambda > 0$이다.

5에서 $\operatorname{O}^{+}(1, n)$이라는 가정은 뺄 수 없다. $\chi \ne 0$이면 $-L(\chi, \mathbf{e})$의 고윳값 가운데 $-\exp(\chi)$와 $-\exp(-\chi)$가 있다.
:::

:::exercise[세제곱이 영행렬인 생성원]
$n = 2$이고
$$
X = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 1 \\ 1 & -1 & 0 \end{pmatrix}
$$
이라 하자.

1. $X \in \mathfrak{so}(1, 2)$이고 $X^3 = O$임을 보이고, 실수 $t$에 대하여 $\Lambda_t = \exp(tX)$를 구하여라.
2. $\Lambda_s\Lambda_t = \Lambda_{s+t}$임을 보여라.
3. $t \ne 0$이면 $\Lambda_tx = x$인 $x$는 정확히 $e_0 + e_1$의 실수배임을 보여라.
4. $\Lambda_t = L_u\operatorname{diag}(1, R)$로 쓸 때 $L_u$의 신속도 $\chi \ge 0$이 $\sinh\frac{\chi}{2} = \frac{|t|}{2}$를 만족함을 보여라.
:::

:::solution
**1.** $X = B_{\mathbf{a}} + \operatorname{diag}(0, A)$이고
$$
\mathbf{a} = (0, 1), \quad A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}
$$
이다. $A$가 반대칭이므로 [[lie-algebra-of-the-lorentz-group|로런츠 군의 리 대수]]의 (1)에 의해 $X \in \mathfrak{so}(1, 2)$이다. 계산하면
$$
X^2 = \begin{pmatrix} 1 & -1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \quad X^3 = O
$$
이다. 따라서 [[matrix-exponential|행렬 지수]]의 (8)에 의해 $\Lambda_t = I_3 + tX + \frac{t^2}{2}X^2$, 곧
$$
\Lambda_t = \begin{pmatrix} 1 + \frac{t^2}{2} & -\frac{t^2}{2} & t \\[3pt] \frac{t^2}{2} & 1 - \frac{t^2}{2} & t \\[3pt] t & -t & 1 \end{pmatrix}
$$
이다. 로런츠 군의 리 대수의 (5)에 의해 $\Lambda_t \in \operatorname{SO}^{+}(1, 2)$이다.

**2.** $X^3 = O$이므로 곱을 펼쳐 $X^2$까지만 남기면
$$
\begin{aligned}
\Lambda_s\Lambda_t &= I_3 + (s + t)X \\
&\quad + \Bigl(\frac{s^2}{2} + st + \frac{t^2}{2}\Bigr)X^2 \\
&= \Lambda_{s+t}
\end{aligned}
$$
이다.

**3.** $\Lambda_tx = x$는 $tXx + \frac{t^2}{2}X^2x = 0$이라는 것이다. 양쪽에 $X$를 곱하면 $tX^2x = 0$이고 $t \ne 0$이므로 $X^2x = 0$이다. 다시 넣으면 $Xx = 0$이다. 거꾸로 $Xx = 0$이면 $\Lambda_tx = x$이다. $Xx = (x_2, x_2, x_0 - x_1)$이므로 $Xx = 0$인 것은 정확히 $x_2 = 0$, $x_0 = x_1$일 때, 곧 $x$가 $e_0 + e_1$의 실수배일 때이다.

**4.** [[boost-rotation-decomposition|부스트와 회전으로 분해하기]]의 (1)에 의해 $u = \Lambda_te_0$이고, [[lorentz-boost|로런츠 부스트]]의 (2)에 의해 $\cosh\chi = u_0 = 1 + \frac{t^2}{2}$이다. $\cosh\chi = 1 + 2\bigl(\sinh\frac{\chi}{2}\bigr)^2$이므로([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2), (5)) $\bigl(\sinh\frac{\chi}{2}\bigr)^2 = \frac{t^2}{4}$이고, $\chi \ge 0$이므로 $\sinh\frac{\chi}{2} = \frac{|t|}{2}$이다.

$0$이 아닌 신속도의 부스트를 거듭하면 시간 성분이 지수함수처럼 커지지만, $(\Lambda_t)^m = \Lambda_{mt}$의 왼쪽 위 성분은 $1 + \frac{m^2t^2}{2}$으로 $m$의 이차식이다.
:::

:::exercise[거듭하면 항등행렬이 되는 로런츠 변환]
$m$이 자연수이고 $\Lambda \in \operatorname{O}^{+}(1, n)$이며 $\Lambda^m = I_{n+1}$이라 하자.

1. $\Lambda y = y$인 미래 시간꼴 벡터 $y$가 있음을 보여라.
2. $\Lambda = L_u\operatorname{diag}(1, Q)L_u^{-1}$이고 $Q^m = I_n$인 $q(u) = -1$인 미래 벡터 $u$와 $Q \in \operatorname{O}(n)$이 있음을 보여라.
3. $n = 2$이고
   $$
   \Lambda = \begin{pmatrix} 9 & -4 & -8 \\ 8 & -4 & -7 \\ 4 & -1 & -4 \end{pmatrix}
   $$
   일 때 $\Lambda \in \operatorname{O}^{+}(1, 2)$, $\Lambda^4 = I_3$임을 확인하고 2의 $u$를 하나 구하여라.
4. 1에서 $\Lambda \in \operatorname{O}^{+}(1, n)$을 $\Lambda \in \operatorname{O}(1, n)$으로 바꾸면 거짓임을 보여라.
:::

:::solution
**1.** 다음과 같이 둔다.
$$
y = e_0 + \Lambda e_0 + \cdots + \Lambda^{m-1}e_0
$$
[[lorentz-group|로런츠 군]]의 (4)와 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 (2)에 의해 더한 벡터는 모두 미래 시간꼴이다. [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 (4)에 의해 미래 시간꼴 벡터의 합은 미래이고 빛꼴이 아니므로 $y$는 미래 시간꼴이다. $\Lambda^me_0 = e_0$이므로 $\Lambda y$는 같은 벡터들을 순서만 바꾸어 더한 것이다. 곧 $\Lambda y = y$이다.

**2.** $u = y/\sqrt{-q(y)}$로 두면 $q(u) = -1$이고 $\Lambda u = u$이다. [[lorentz-boost|로런츠 부스트]]의 (3)에 의해 $L_ue_0 = u$이므로
$$
L_u^{-1}\Lambda L_ue_0 = L_u^{-1}u = e_0
$$
이다. 로런츠 군의 (6)에 의해 $L_u^{-1}\Lambda L_u = \operatorname{diag}(1, Q)$인 $Q \in \operatorname{O}(n)$이 있다. 양쪽을 $m$제곱하면
$$
\begin{aligned}
\operatorname{diag}(1, Q^m) &= L_u^{-1}\Lambda^mL_u \\
&= I_{n+1}
\end{aligned}
$$
이므로 $Q^m = I_n$이다.

**3.** 세 열의 $q$의 값은 $-81 + 64 + 16 = -1$, $-16 + 16 + 1 = 1$, $-64 + 49 + 16 = 1$이고, 둘씩의 $\eta$의 값은
$$
\begin{aligned}
36 - 32 - 4 &= 0, \\
72 - 56 - 16 &= 0, \\
-32 + 28 + 4 &= 0
\end{aligned}
$$
이다. 왼쪽 위 성분이 양수이므로 로런츠 군의 (1)에 의해 $\Lambda \in \operatorname{O}^{+}(1, 2)$이다. 또
$$
\Lambda^2 = \begin{pmatrix} 17 & -12 & -12 \\ 12 & -9 & -8 \\ 12 & -8 & -9 \end{pmatrix}
$$
이고 이것을 제곱하면 $I_3$이다. $\Lambda e_0 = (9, 8, 4)$, $\Lambda^2e_0 = (17, 12, 12)$, $\Lambda^3e_0 = \Lambda(17, 12, 12) = (9, 4, 8)$이므로
$$
\begin{aligned}
y &= (1 + 9 + 17 + 9,\ 8 + 12 + 4, \\
&\qquad 4 + 12 + 8) \\
&= 12(3, 2, 2)
\end{aligned}
$$
이다. $q\bigl((3, 2, 2)\bigr) = -1$이므로 $u = (3, 2, 2)$이다. 실제로 $\Lambda(3, 2, 2) = (3, 2, 2)$이다.

**4.** $J = \operatorname{diag}(-1, 1, \dots, 1)$은 $\operatorname{O}(1, n)$의 원소이고 $J^2 = I_{n+1}$이다. 그런데 $Jy = y$이면 $y_0 = 0$이므로 $q(y) = \lVert \mathbf{y} \rVert^2 \ge 0$이다. 곧 $J$가 고정하는 시간꼴 벡터는 없다.
:::
