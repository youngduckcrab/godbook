---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[평면 위의 정수점 가운데 가장 짧은 것]
$W = \{x \in \mathbb{R}^3 : x_1 + 6x_2 + 5x_3 = 0\}$이고 $M = \mathbb{Z}^3 \cap W$이다.

1. $g_1 = (-6, 1, 0)$, $g_2 = (-5, 0, 1)$이 $M$의 $\mathbb{Z}$-기저임을 보여라.
2. $M$의 [[gauss-reduced-basis-in-the-plane|가우스 축소 기저]]를 하나 구하라.
3. $M$의 가장 짧은 벡터를 모두 구하고, 가장 짧은 벡터의 실수배가 아닌 $M$의 원소 가운데 가장 짧은 것을 모두 구하라.
:::

:::solution
**1.** $g_1$과 $g_2$는 $M$의 원소이고 일차독립이다. $x \in M$이면 $x_1 = -6x_2 - 5x_3$이므로 $x = x_2g_1 + x_3g_2$이고, $x_2$와 $x_3$은 정수이다. 따라서 $g_1, g_2$는 $M$의 $\mathbb{Z}$-기저이다.

**2.** 두 원소에서 한쪽의 정수배를 다른 쪽에서 빼도 $\mathbb{Z}$-기저이다. $\lVert g_1 \rVert^2 = 37$, $\lVert g_2 \rVert^2 = 26$, $\langle g_1, g_2 \rangle = 30$이므로 $g_1$에서 $g_2$를 뺀다.
$$
b_1 = g_1 - g_2 = (-1, 1, -1)
$$
이고 $\lVert b_1 \rVert^2 = 3$, $\langle g_2, b_1 \rangle = 5 - 1 = 4$이다. $\frac{4}{3}$에 가장 가까운 정수는 $1$이므로 $g_2$에서 $b_1$을 뺀다.
$$
b_2 = g_2 - b_1 = (-4, -1, 2)
$$
이고 $\lVert b_2 \rVert^2 = 21$, $\langle b_1, b_2 \rangle = 4 - 1 - 2 = 1$이다. $\lVert b_1 \rVert \le \lVert b_2 \rVert$이고 $2 \cdot 1 \le 3$이므로 $b_1, b_2$는 가우스 축소 기저이다.

**3.** 정수 $k$, $l$에서
$$
\begin{aligned}
&\lVert kb_1 + lb_2 \rVert^2 = 3k^2 + 2kl + 21l^2 \\
&\quad = 3\Bigl(k + \frac{l}{3}\Bigr)^2 + \frac{62}{3}l^2
\end{aligned}
$$
이다. 가우스 축소 기저의 (2)에 의해 $b_1$은 가장 짧은 벡터이고, $l \ne 0$이면 이 값은 $\lVert b_2 \rVert^2 = 21$ 이상이다. $l = 0$이면 값은 $3k^2$이므로 가장 짧은 벡터는 $\pm b_1 = \pm(-1, 1, -1)$의 두 개이다.

$l \ne 0$이고 값이 $21$이라 하자. $l^2 \ge 4$이면 값은 $\frac{248}{3}$ 이상이므로 $l = \pm 1$이다. 그러면 $3k^2 \pm 2k = 0$, 곧 $k(3k \pm 2) = 0$이고 $k$는 정수이므로 $k = 0$이다. 가장 짧은 것은 $\pm b_2 = \pm(-4, -1, 2)$의 두 개이다.
:::

:::exercise[D = 39인 이항이차형식의 류]
1. $D(f) = 39$인 [[reduced-binary-quadratic-forms|축소형식]]을 모두 구하라.
2. $[5, 11, 8]$과 고유동치인 축소형식과, 둘을 잇는 $P \in SL_2(\mathbb{Z})$를 구하라.
3. 정수점에서 갖는 값 전체의 집합이 같지만 고유동치가 아닌 두 형식을 1에서 찾아라.
:::

:::solution
**1.** 축소형식 $[a, b, c]$에서 축소 이항이차형식의 (3)에 의해 $a^2 \le \frac{39}{3} = 13$이므로 $a \le 3$이다. $4ac = 39 + b^2$에서 $b$는 홀수이고 $|b| \le a \le 3$이다.

- $b = \pm 1$이면 $ac = 10$이다. $a \le 3$인 것은 $(a, c) = (1, 10)$, $(2, 5)$이다. $a = 1$이면 $|b| = a$이므로 $b = 1$이다. $a = 2$이면 $|b| < a < c$이므로 두 부호가 모두 된다.
- $b = \pm 3$이면 $a = 3$이고 $ac = 12$이므로 $c = 4$이다. $|b| = a$이므로 $b = 3$이다.

따라서 $[1, 1, 10]$, $[2, 1, 5]$, $[2, -1, 5]$, $[3, 3, 4]$의 넷이고, 류는 네 개이다.

**2.** $f = [5, 11, 8]$에서 $D(f) = 160 - 121 = 39$이다. $f(1, -1) = 5 - 11 + 8 = 2$이므로 첫 열이 $(1, -1)$인 행렬을 찾는다. $P = \begin{pmatrix} 1 & 1 \\ -1 & 0 \end{pmatrix}$은 행렬식이 $1$이고
$$
\begin{aligned}
&f(x + y,\ -x) \\
&\quad = 5(x + y)^2 - 11(x + y)x + 8x^2 \\
&\quad = 2x^2 - xy + 5y^2
\end{aligned}
$$
이다. 따라서 $[5, 11, 8]$은 축소형식 $[2, -1, 5]$와 고유동치이다. 축소 이항이차형식의 (2)에 의해 그런 축소형식은 이것뿐이다.

**3.** $f = [2, 1, 5]$와 $f' = [2, -1, 5]$에서 $f'(x, y) = f(x, -y)$이다. $(x, y)$가 정수의 순서쌍 전체를 돌면 $(x, -y)$도 그러하므로 두 형식이 정수점에서 갖는 값의 집합은 같다. 둘은 서로 다른 축소형식이므로 축소 이항이차형식의 (2)에 의해 고유동치가 아니다. 같은 항목의 (1)에서 고유동치이면 값의 집합이 같다고 한 것의 역은 거짓이다.
:::

:::exercise[두 이차식의 약수]
1. $m$이 정수이고 자연수 $N$이 $m^2 + m + 1$의 약수이면, $N = x^2 + xy + y^2$이고 최대공약수가 $1$인 정수 $x$, $y$가 있음을 보여라.
2. $m$이 정수이고 자연수 $N$이 $m^2 + 5$의 약수이면, $N$은 정수 $x$, $y$로 $x^2 + 5y^2$이나 $2x^2 + 2xy + 3y^2$의 꼴로 쓰임을 보여라.
3. 2에서 $N$이 언제나 $x^2 + 5y^2$의 꼴인 것은 아님을 보여라.
:::

:::solution
**1.** $m^2 + m + 1 = Nl$인 자연수 $l$이 있다. $f = [N, 2m + 1, l]$로 두면
$$
\begin{aligned}
D(f) &= 4Nl - (2m + 1)^2 \\
&= 4(m^2 + m + 1) \\
&\quad - (4m^2 + 4m + 1) \\
&= 3
\end{aligned}
$$
이고 $N > 0$이므로 $f$는 양의 정부호이다. [[reduction-examples|축소의 예]]의 (2)의 표에서 $D = 3$인 축소형식은 $g = [1, 1, 1]$뿐이므로 [[reduced-binary-quadratic-forms|축소 이항이차형식]]의 (2)에 의해 $f$는 $g$와 고유동치이다. 그러므로 $P = \begin{pmatrix} p & q \\ r & s \end{pmatrix} \in SL_2(\mathbb{Z})$가 있어 모든 $x$, $y$에서 $f(x, y) = g(px + qy, rx + sy)$이다. $x = 1$, $y = 0$을 넣으면
$$
N = f(1, 0) = p^2 + pr + r^2
$$
이다. $ps - qr = 1$이므로 $p$와 $r$을 모두 나누는 자연수는 $1$을 나누고, $\gcd(p, r) = 1$이다.

**2.** $m^2 + 5 = Nl$이고 $f = [N, 2m, l]$이면 $D(f) = 4(m^2 + 5) - 4m^2 = 20$이고 $N > 0$이므로 $f$는 양의 정부호이다. 같은 표에서 $D = 20$인 축소형식은 $[1, 0, 5]$와 $[2, 2, 3]$이므로 $f$는 둘 가운데 하나와 고유동치이다. 축소 이항이차형식의 (1)에 의해 $N = f(1, 0)$은 그 형식이 정수점에서 갖는 값이다.

**3.** $m = 1$이면 $m^2 + 5 = 6$이고 $N = 3$은 그 약수이다. $x^2 + 5y^2 = 3$이면 $5y^2 \le 3$이므로 $y = 0$이고 $x^2 = 3$인데, 그런 정수는 없다. $3$은 $2x^2 + 2xy + 3y^2$의 $(0, 1)$에서의 값이다. 1에서 $N$의 꼴이 하나로 정해진 것은 $D = 3$인 류가 하나뿐이기 때문이다.
:::

:::exercise[가장 먼 점이 되는 외심]
$v_1, v_2$는 $\mathbb{R}^2$의 격자 $M$의 가우스 축소 기저이고 $\langle v_1, v_2 \rangle \ge 0$이다. $o$와 $\rho$는 [[triangle-covering-lemma|삼각형의 외접원과 덮기]]의 (1)의 것이다.

1. 모든 $x \in M$에서 $\lVert o - x \rVert \ge \rho$임을 보여라. 따라서 평면의 점에서 가장 가까운 $M$의 점까지의 거리는 $\rho$를 넘지 않고, $o$에서는 그 거리가 $\rho$이다.
2. $v_1 = (2, 0)$, $v_2 = (1, 2)$일 때 $o$와 $\rho$를 구하라.
3. $\langle v_1, v_2 \rangle \ge 0$이라는 가정을 빼면 1이 거짓임을, 2와 같은 격자로 보여라.
:::

:::solution
$a = \lVert v_1 \rVert^2$, $b = \lVert v_2 \rVert^2$, $u = \langle v_1, v_2 \rangle$로 두자. [[gauss-reduced-basis-in-the-plane|가우스 축소 기저]]의 정의와 가정에서 $a \le b$이고 $0 \le 2u \le a$이다.

**1.** $\lVert o \rVert = \lVert o - v_1 \rVert = \lVert o - v_2 \rVert = \rho$의 양변을 제곱하여 풀면 $2\langle o, v_1 \rangle = a$, $2\langle o, v_2 \rangle = b$이다. $x = kv_1 + lv_2$($k, l \in \mathbb{Z}$)이면
$$
\begin{aligned}
&\lVert o - x \rVert^2 - \rho^2 = \lVert x \rVert^2 - 2\langle o, x \rangle \\
&\quad = k^2a + 2klu + l^2b - ka - lb \\
&\quad = k(k - 1)a + l(l - 1)b + 2klu
\end{aligned}
$$
이다. 이 값을 $S$라 하고 $S \ge 0$을 보인다. 정수 $t$에서 언제나 $t(t - 1) \ge 0$이다.

$kl \ge 0$이면 세 항이 모두 $0$ 이상이다. $kl < 0$이라 하자. $b \ge a$이고 $2u \le a$이므로
$$
S \ge a\bigl(k(k - 1) + l(l - 1) - |kl|\bigr)
$$
이다. 괄호 안은 $k$와 $l$을 맞바꾸어도 그대로이므로, 양수인 쪽을 $i$, 음수인 쪽을 $-j$로 쓰면($i, j$는 자연수)
$$
\begin{aligned}
&i(i - 1) + j(j + 1) - ij \\
&\quad = (i - j)^2 + i(j - 1) + j > 0
\end{aligned}
$$
이다. 따라서 $S > 0$이다.

모든 점에서 거리가 $\rho$ 이하인 $M$의 점이 있다는 것은 외접원과 덮기의 (2)이다. $o$에서는 방금 보인 것에 의해 가장 가까운 점까지의 거리가 $\rho$이다.

**2.** $a = 4$, $b = 5$, $u = 2$이고 $2u \le a \le b$이므로 가우스 축소 기저이다. $2\langle o, v_1 \rangle = 4$에서 $o$의 첫째 성분은 $1$이고, $2\langle o, v_2 \rangle = 5$에서 $1 + 2o_2 = \frac{5}{2}$이므로 $o = (1, \frac{3}{4})$이다. $\rho = \sqrt{1 + \frac{9}{16}} = \frac{5}{4}$이다. 외접원과 덮기의 (1)의 식으로는 $e = \lVert (1, -2) \rVert^2 = 5$, $\Delta = 20 - 4 = 16$이므로 $\rho^2 = \frac{4 \cdot 5 \cdot 5}{64} = \frac{25}{16}$이고 같은 값이다.

**3.** $v_1 = (2, 0)$, $v_2' = (1, 2) - (2, 0) = (-1, 2)$는 같은 격자 $M$의 $\mathbb{Z}$-기저이고, $4 \le 5$이며 $2|\langle v_1, v_2' \rangle| = 4 \le 4$이므로 가우스 축소 기저이다. 이 기저에서 $e = \lVert (3, -2) \rVert^2 = 13$, $\Delta = 16$이므로 외접원의 반지름의 제곱은 $\frac{4 \cdot 5 \cdot 13}{64} = \frac{65}{16}$이고 $\frac{25}{16}$보다 크다. 그런데 2에 의해 평면의 모든 점에는, 이 기저로 정한 외심에도, 거리가 $\frac{5}{4}$ 이하인 $M$의 점이 있다. 따라서 이 기저에서 1은 거짓이다.
:::

:::exercise[직교합으로 얻는 에르미트 상수의 아래쪽 한계]
$m$, $n$은 자연수이다.

1. $\mathfrak{L}_1$이 $\mathbb{R}^m$의, $\mathfrak{L}_2$가 $\mathbb{R}^n$의 격자이면 $\lambda_1(\mathfrak{L}_1 \frown \mathfrak{L}_2)$는 $\lambda_1(\mathfrak{L}_1)$과 $\lambda_1(\mathfrak{L}_2)$ 가운데 크지 않은 쪽임을 보여라.
2. $\gamma_{m+n}^{\,m+n} \ge \gamma_m^{\,m}\,\gamma_n^{\,n}$임을 보여라.
3. 모든 자연수 $k$에서 $\gamma_{kn} \ge \gamma_n$임을 보여라. 또 2로 $\gamma_5$의 아래쪽 한계를 구하고 $\gamma(\mathfrak{L}(\mathrm{D}_5))$와 견주어라.
:::

:::solution
**1.** $x \in \mathfrak{L}_1$, $y \in \mathfrak{L}_2$이면 $\lVert x \frown y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$이다. $x \frown y \ne 0$이면 $x \ne 0$이거나 $y \ne 0$이므로 노름은 $\lambda_1(\mathfrak{L}_1)$ 이상이거나 $\lambda_1(\mathfrak{L}_2)$ 이상이고, 어느 경우에나 둘 가운데 크지 않은 쪽 이상이다. $\mathfrak{L}_1$의 가장 짧은 벡터 $v$와 $\mathfrak{L}_2$의 가장 짧은 벡터 $w$로 만든 $v \frown 0$과 $0 \frown w$가 두 값을 노름으로 가지므로 그 값이 최솟값이다.

**2.** $\mathfrak{L}_1$과 $\mathfrak{L}_2$를 1과 같이 잡고 $c = \frac{\lambda_1(\mathfrak{L}_1)}{\lambda_1(\mathfrak{L}_2)}$, $\mathfrak{L} = \mathfrak{L}_1 \frown c\mathfrak{L}_2$로 두자. $\lambda_1(c\mathfrak{L}_2) = c\lambda_1(\mathfrak{L}_2) = \lambda_1(\mathfrak{L}_1)$이므로 1에 의해 $\lambda_1(\mathfrak{L}) = \lambda_1(\mathfrak{L}_1)$이다. [[integral-and-unimodular-lattices|정수 격자와 유니모듈러 격자]]의 (4)의 (iii)에 의해 $\operatorname{covol}(\mathfrak{L}) = c^n\operatorname{covol}(\mathfrak{L}_1)\operatorname{covol}(\mathfrak{L}_2)$이다. 따라서
$$
\begin{aligned}
&\gamma(\mathfrak{L})^{m+n} = \frac{\lambda_1(\mathfrak{L}_1)^{2(m+n)}}{\operatorname{covol}(\mathfrak{L})^2} \\
&\quad = \frac{\lambda_1(\mathfrak{L}_1)^{2m}}{\operatorname{covol}(\mathfrak{L}_1)^2} \cdot \frac{\lambda_1(\mathfrak{L}_2)^{2n}}{\operatorname{covol}(\mathfrak{L}_2)^2} \\
&\quad = \gamma(\mathfrak{L}_1)^m\,\gamma(\mathfrak{L}_2)^n
\end{aligned}
$$
이고, [[hermite-constant|에르미트 상수]]의 정의에서 $\gamma(\mathfrak{L}_1)^m\gamma(\mathfrak{L}_2)^n \le \gamma_{m+n}^{\,m+n}$이다.

$\mathfrak{L}_2$를 고정하면 $\mathbb{R}^m$의 모든 격자 $\mathfrak{L}_1$에서 $\gamma(\mathfrak{L}_1) \le \bigl(\gamma_{m+n}^{\,m+n}\gamma(\mathfrak{L}_2)^{-n}\bigr)^{1/m}$이므로 상한 $\gamma_m$도 오른쪽 이하이다. 곧 $\gamma_m^{\,m}\gamma(\mathfrak{L}_2)^n \le \gamma_{m+n}^{\,m+n}$이다. 같은 방법으로 $\mathfrak{L}_2$에 걸친 상한을 취하면 $\gamma_m^{\,m}\gamma_n^{\,n} \le \gamma_{m+n}^{\,m+n}$이다.

**3.** $k$에 대한 귀납법으로 보인다. $k = 1$이면 등식이다. $\gamma_{kn} \ge \gamma_n$이면 2에 의해
$$
\gamma_{(k+1)n}^{\,(k+1)n} \ge \gamma_{kn}^{\,kn}\,\gamma_n^{\,n} \ge \gamma_n^{\,(k+1)n}
$$
이므로 $\gamma_{(k+1)n} \ge \gamma_n$이다.

$\gamma_1 = 1$이고 [[hermite-constant-in-dimension-four-and-small-unimodular-lattices|4차원의 에르미트 상수]]의 (1)에 의해 $\gamma_4 = \sqrt{2}$이므로 $\gamma_5^5 \ge \gamma_4^4\,\gamma_1 = 4$, 곧 $\gamma_5 \ge 2^{2/5} \approx 1.320$이다. $\gamma_2 = \frac{2}{\sqrt{3}}$과 $\gamma_3 = 2^{1/3}$을 쓰면 $\gamma_5^5 \ge \frac{4}{3} \cdot 2 = \frac{8}{3}$이어서 이보다 약하다. [[reduction-examples|축소의 예]]의 (4)에 의해 $\gamma(\mathfrak{L}(\mathrm{D}_5)) = 2^{3/5} \approx 1.516$이므로, 직교합으로 얻는 한계는 $\mathfrak{L}(\mathrm{D}_5)$가 주는 것보다 나쁘다.
:::

:::exercise[값으로 1을 갖는 세 변수 이차형식]
$A$는 [[positive-definite-matrix|양의 정부호]]인 $3 \times 3$ 대칭행렬이고 성분이 모두 정수이다.

1. $\det A \le 3$이면 $q_A(x) = 1$인 $x \in \mathbb{Z}^3$이 있음을 보여라.
2. $\det A = 4$이면 1의 결론이 성립하지 않을 수 있음을 보여라.
3. $\mathbb{R}^3$의 짝수 격자의 여부피는 $2$ 이상이고 $2$인 것이 있음을 보여라.
:::

:::solution
**1.** [[hermite-constant|에르미트 상수]]의 (4)와 [[hermite-constant-in-dimension-three|3차원의 에르미트 상수]]의 (2)에 의해, $0$이 아닌 $x \in \mathbb{Z}^3$에 걸친 $q_A(x)$의 최솟값 $\mu(A)$는
$$
\begin{aligned}
\mu(A) &\le \gamma_3(\det A)^{1/3} = (2\det A)^{1/3} \\
&\le 6^{1/3} < 2
\end{aligned}
$$
를 만족한다. $A$의 성분이 정수이므로 $\mu(A)$는 정수이고, $A$가 양의 정부호이므로 $\mu(A) > 0$이다. 따라서 $\mu(A) = 1$이다.

**2.** $\mathfrak{L}(\mathrm{D}_3)$의 $\mathbb{Z}$-기저 $e_1 - e_2$, $e_2 - e_3$, $e_2 + e_3$에 관한 그람 행렬은
$$
A = \begin{pmatrix} 2 & -1 & -1 \\ -1 & 2 & 0 \\ -1 & 0 & 2 \end{pmatrix}
$$
이고, [[root-lattices-a-and-d|근 격자]]의 (2)에 의해 $\det A = 2^2 = 4$이다. 같은 항목의 (3)에 의해 $\mathfrak{L}(\mathrm{D}_3)$은 짝수 격자이므로 $x \in \mathbb{Z}^3$에서 $q_A(x)$는 언제나 짝수이고 $1$이 아니다.

**3.** $\mathfrak{L}$이 $\mathbb{R}^3$의 짝수 격자이고 $A$가 그 그람 행렬이라 하자. [[integral-and-unimodular-lattices|정수 격자와 유니모듈러 격자]]의 (1)에 의해 $A$의 성분은 정수이고 $\operatorname{covol}(\mathfrak{L})^2 = \det A$는 자연수이다. $q_A$는 정수점에서 짝수만 값으로 가지므로 1에 의해 $\det A \ge 4$이고 $\operatorname{covol}(\mathfrak{L}) \ge 2$이다. $\mathfrak{L}(\mathrm{D}_3)$의 여부피는 $2$이다.
:::

:::exercise[여부피의 제곱이 2인 낮은 차원의 정수 격자]
$1 \le n \le 5$이고 $\mathfrak{L}$은 $\operatorname{covol}(\mathfrak{L})^2 = 2$인 $\mathbb{R}^n$의 정수 격자이다.

1. $n \ge 2$이면 $\lVert v \rVert = 1$인 $v \in \mathfrak{L}$이 있음을 보여라.
2. $\mathbb{R}^n$의 정규직교 기저 $u_1, \dots, u_n$이 있어 $u_1, \dots, u_{n-1}, \sqrt{2}\,u_n$이 $\mathfrak{L}$의 $\mathbb{Z}$-기저임을 보여라.
3. $n \ge 2$이면 $\mathfrak{L}$은 짝수 격자가 아님을 보여라. 1의 논법을 $n = 6$에 그대로 쓰면 무엇이 모자라는가?
:::

:::solution
**1.** $v$를 $\mathfrak{L}$의 가장 짧은 벡터라 하자. $\operatorname{covol}(\mathfrak{L})^{2/n} = 2^{1/n}$이므로 [[hermite-constant|에르미트 상수]]의 정의에서 $\lVert v \rVert^2 \le \gamma_n 2^{1/n}$이다. $\gamma_2 = \frac{2}{\sqrt{3}}$([[gauss-reduced-basis-in-the-plane|가우스 축소 기저]]의 (4)), $\gamma_3 = 2^{1/3}$([[hermite-constant-in-dimension-three|3차원의 에르미트 상수]]의 (2)), $\gamma_4 = \sqrt{2}$와 $\gamma_5 \le 2^{2/3}$([[hermite-constant-in-dimension-four-and-small-unimodular-lattices|4차원의 에르미트 상수]]의 (1)과 (2))을 넣는다.

| $n$ | $\gamma_n2^{1/n}$의 한계 | 어림값 |
|---|---|---|
| $2$ | $\sqrt{8/3}$ | $1.633$ |
| $3$ | $2^{2/3}$ | $1.587$ |
| $4$ | $2^{3/4}$ | $1.682$ |
| $5$ | $2^{13/15}$ | $1.823$ |

모두 $2$보다 작다. $\lVert v \rVert^2$은 자연수이므로 $1$이다.

**2.** $n$에 대한 귀납법으로 보인다. $n = 1$이면 $\mathfrak{L} = \{mte_1 : m \in \mathbb{Z}\}$인 $t > 0$이 있고 $t^2 = \operatorname{covol}(\mathfrak{L})^2 = 2$이므로 $u_1 = e_1$로 두면 된다.

$2 \le n \le 5$이고 $n - 1$에서 성립한다고 하자. 1의 $v$를 $u_1$로 둔다. [[integral-and-unimodular-lattices|정수 격자와 유니모듈러 격자]]의 (5)에 의해 $\mathfrak{L}$은 $\{mu_1 : m \in \mathbb{Z}\}$와 $M = \mathfrak{L} \cap u_1^\perp$의 직교합이고, $M$은 $n - 1$차원 부분공간 $u_1^\perp$의 정수 격자이며 여부피가 $\sqrt{2}$이다. [[lattice-in-a-subspace|부분공간의 격자]]의 (3)에 의해 동형사상인 직교사상 $T : u_1^\perp \to \mathbb{R}^{n-1}$이 있고, $T(M)$은 여부피가 $\sqrt{2}$인 $\mathbb{R}^{n-1}$의 격자이다. $T$는 내적을 지키므로 $T(M)$은 정수 격자이다. 귀납 가정에 의해 $\mathbb{R}^{n-1}$의 정규직교 기저 $u_2', \dots, u_n'$이 있어 $u_2', \dots, u_{n-1}', \sqrt{2}\,u_n'$이 $T(M)$의 $\mathbb{Z}$-기저이다. $u_i = T^{-1}(u_i')$으로 두면 $u_2, \dots, u_n$은 $u_1^\perp$의 정규직교 기저이고 $u_2, \dots, u_{n-1}, \sqrt{2}\,u_n$은 $M$의 $\mathbb{Z}$-기저이다. $u_1$과 이어 붙이면 $u_1, \dots, u_n$은 $\mathbb{R}^n$의 정규직교 기저이고, 정수 격자와 유니모듈러 격자의 (4)의 (i)에 의해 $u_1, \dots, u_{n-1}, \sqrt{2}\,u_n$은 $\mathfrak{L}$의 $\mathbb{Z}$-기저이다.

**3.** $n \ge 2$이면 1의 $v$에서 $\lVert v \rVert^2 = 1$이 홀수이므로 $\mathfrak{L}$은 짝수 격자가 아니다. $n = 1$이면 $\mathfrak{L} = \{m\sqrt{2}\,e_1 : m \in \mathbb{Z}\}$는 짝수 격자이다.

$n = 6$이면 $\gamma_6 \le 2^{5/6}$이므로 $\lVert v \rVert^2 \le 2^{5/6} \cdot 2^{1/6} = 2$만 나온다. $\lVert v \rVert^2$이 $2$일 가능성을 이 부등식만으로는 없앨 수 없어 $\lVert v \rVert = 1$이라고 말하지 못한다.
:::
