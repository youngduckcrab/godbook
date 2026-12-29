---
written_by: Claude
status: reviewed
sources:
  - ref: chewi-lectures-on-optimization
    loc: "4.1 Reductions between the convex and strongly convex settings, Lemma 4.1 과 증명 pp.24–25"
added: 2026-12-29
---

:::exercise[제곱에 1을 더한 수의 제곱근]
$\mathbb{R}$에서 $f(x) = \sqrt{1 + x^2}$이라 하자. 최소점은 $0$ 하나이고 최솟값은 $1$이다.

1. $f$가 볼록이고 그래디언트가 $1$-립시츠임을 보여라.
2. $x_0 = \frac{3}{4}$에서 시작하는 걸음 $1$의 경사하강법에서 $x_1$과 $f(x_1) - 1$을 구하고, 볼록함수의 경사하강법이 $N = 1$일 때 주는 상계와 견주어라.
3. $f$는 어떤 양수 $\mu$에 대해서도 상수 $\mu$의 폴랴크–워야시에비치 부등식을 만족하지 않음을 보여라. $f$가 강볼록이 아니라는 것도 끌어내라.
4. 그런데도 2의 점들은 $0$ 이상인 모든 정수 $k$에서 $|x_k| \le \frac{3}{4} \cdot 5^{-k}$임을 보여라.
:::

:::solution
$f'(x) = \dfrac{x}{\sqrt{1 + x^2}}$이고 $f''(x) = \dfrac{1}{(1 + x^2)\sqrt{1 + x^2}}$이다.

**1.** $f''$은 연속이고 모든 $x$에서 $0 < f''(x) \le 1$이다. [[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)에 의해 $f$는 볼록이다. 모든 $x$, $v$에서 $|f''(x)v^2| \le v^2$이므로 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 (2)에 의해 그래디언트는 $1$-립시츠이다.

**2.** $\sqrt{1 + \frac{9}{16}} = \frac{5}{4}$이므로 $f'(\frac{3}{4}) = \frac{3}{5}$이고 $x_1 = \frac{3}{4} - \frac{3}{5} = \frac{3}{20}$이다. 따라서
$$
f(x_1) - 1 = \frac{\sqrt{409}}{20} - 1
$$
이고, $\sqrt{409} < 20.23$이므로 이 수는 $0.012$보다 작다. [[gradient-descent-for-convex-functions|볼록함수의 경사하강법]]의 (2)의 (ii)에 $L = h = N = 1$, $x_* = 0$을 넣은 상계는 $\frac{1}{2} \cdot \frac{9}{16} = \frac{9}{32}$이고 $0.28$보다 크다.

**3.** 양수 $\mu$에 대하여 [[polyak-lojasiewicz-inequality|폴랴크–워야시에비치 부등식]]이 성립한다고 하자. 값의 집합의 하한은 $1$이므로 모든 $x$에서 $2\mu(f(x) - 1) \le f'(x)^2 < 1$이고, $f(x) < 1 + \frac{1}{2\mu}$이다. 그런데 $f(x) \ge |x|$이므로 $x = 1 + \frac{1}{2\mu}$에서 이것은 거짓이다. $f$가 $\mu$-강볼록이면 폴랴크–워야시에비치 부등식의 (1)에 의해 같은 $\mu$로 그 부등식이 성립해야 하므로, $f$는 강볼록이 아니다.

**4.** $s(x) = 1 - \dfrac{1}{\sqrt{1 + x^2}}$로 쓰면 $x_{k+1} = x_k - f'(x_k) = s(x_k)x_k$이다. $s(x) \ge 0$이고, $|x| \le \frac{3}{4}$이면 $s(x) \le s(\frac{3}{4}) = 1 - \frac{4}{5} = \frac{1}{5}$이다. $k = 0$이면 주장은 등호로 성립한다. $k$에서 성립하면 $|x_k| \le \frac{3}{4}$이므로 $|x_{k+1}| \le \frac{1}{5}|x_k| \le \frac{3}{4} \cdot 5^{-(k+1)}$이다.
:::

:::exercise[L 에 닿지 않는 되돌아가기]
$\mathbb{R}^2$에서 $f(x) = \frac{1}{2}(x_1^2 + 9x_2^2)$이라 하자. 그래디언트는 $9$-립시츠이고 $9$보다 작은 상수로는 립시츠가 아니다. 양수 $M$이 한 점에서 충분하다는 말과 되돌아가며 걸음을 정하는 규칙은 [[gradient-descent|경사하강법]]의 (4)의 것이다.

1. $x \ne 0_{\mathbb{R}^2}$일 때, $M$이 $x$에서 충분한 것은 정확히
   $$
   M \ge \frac{x_1^2 + 729x_2^2}{x_1^2 + 81x_2^2}
   $$
   일 때임을 보여라.
2. $x_0' = (9, 1)$, $L_0 = 1$에서 시작하여 $L_1$, $x_1'$, $L_2$, $x_2'$을 구하라.
3. 2에서 모든 자연수 $k$에 대하여 $L_k = 8$임을 보여라.
4. $L_0 = 1$이고 시작점이 $(a, 0)$이면 어떻게 되는가? 시작점이 $(0, b)$이면 어떤가? $a$, $b$는 $0$이 아니다.
:::

:::solution
**1.** $\operatorname{grad} f(x) = (x_1, 9x_2)$이므로 $G_{1/M}(x) = \bigl((1 - \tfrac{1}{M})x_1,\ (1 - \tfrac{9}{M})x_2\bigr)$이고
$$
\begin{aligned}
&f(G_{1/M}(x)) \\
&\quad = f(x) - \frac{x_1^2 + 81x_2^2}{M} \\
&\qquad + \frac{x_1^2 + 729x_2^2}{2M^2}
\end{aligned}
$$
이다. $\lVert \operatorname{grad} f(x) \rVert^2 = x_1^2 + 81x_2^2$이므로 $M$이 충분하다는 부등식은
$$
\frac{x_1^2 + 729x_2^2}{2M^2} \le \frac{x_1^2 + 81x_2^2}{2M}
$$
과 같은 말이다. $x \ne 0_{\mathbb{R}^2}$이므로 $x_1^2 + 81x_2^2 > 0$이고, 양변에 양수를 곱하고 나누면 구하는 조건이다.

**2.** $(9, 1)$에서 1의 오른쪽은 $\frac{81 + 729}{81 + 81} = 5$이다. $1$, $2$, $4$는 모자라고 $8$은 충분하므로 $L_1 = 8$이고
$$
x_1' = \Bigl(\frac{7}{8} \cdot 9,\ -\frac{1}{8}\Bigr) = \Bigl(\frac{63}{8},\ -\frac{1}{8}\Bigr)
$$
이다. 여기에서 1의 오른쪽은 $\frac{3969 + 729}{3969 + 81} = \frac{29}{25}$이고 $8$ 이하이므로 $L_2 = 8$이다. $x_2' = \bigl(\frac{441}{64}, \frac{1}{64}\bigr)$이다.

**3.** $k \ge 1$에서 $L_k = 8$이고 $x_k' = \bigl(9(\tfrac{7}{8})^k,\ (-\tfrac{1}{8})^k\bigr)$임을 귀납법으로 보인다. $k = 1$은 2이다. $k$에서 성립한다고 하자. 1에 의해 $8$이 $x_k'$에서 충분한 것은 $729x_2^2 + x_1^2 \le 8x_1^2 + 648x_2^2$, 곧 $81x_2^2 \le 7x_1^2$일 때이다. $x = x_k'$에서는 $81 \cdot 64^{-k} \le 7 \cdot 81 \cdot (\tfrac{49}{64})^k$이고, 이것은 $1 \le 7 \cdot 49^k$이므로 참이다. 따라서 $L_{k+1} = 8$이고, 두 성분은 각각 $1 - \frac{1}{8}$배와 $1 - \frac{9}{8}$배가 되어 $k + 1$에서도 성립한다. 이 점들에서 쓴 수는 끝까지 $9$보다 작다.

**4.** $(a, 0)$에서는 1의 오른쪽이 $1$이므로 $L_1 = 1$이고 $x_1' = 0_{\mathbb{R}^2}$이다. 한 걸음에 최소점에 닿는다. $(0, b)$에서는 $9$이므로 $1, 2, 4, 8$이 모두 모자라고 $L_1 = 16$이다. $x_1' = (0, \tfrac{7}{16}b)$이다. 그 뒤에도 첫 성분은 $0$이고 둘째 성분은 $0$이 아니며 $16 \ge 9$이므로, 모든 $k \ge 1$에서 $L_k = 16$이고 $x_k' = \bigl(0, (\tfrac{7}{16})^kb\bigr)$이다.
:::

:::exercise[마지막 점의 그래디언트]
$n$은 자연수, $L$은 양수이고 $f : \mathbb{R}^n \to \mathbb{R}$는 모든 점에서 미분가능한 볼록함수이며 그래디언트가 $L$-립시츠이다. $x_0, x_1, \dots$은 걸음 $h$의 경사하강법이다. 경사하강법의 (2)는 지나온 점 가운데 그래디언트가 작은 것이 **있다**고만 말한다.

1. $0 < h \le \frac{2}{L}$이면 $0$ 이상인 모든 정수 $k$에서 $\lVert \operatorname{grad} f(x_{k+1}) \rVert \le \lVert \operatorname{grad} f(x_k) \rVert$임을 보여라.
2. $f$가 최소점 $x_*$를 갖고 $h = \frac{1}{L}$이면 모든 자연수 $N$에서
   $$
   \lVert \operatorname{grad} f(x_{2N}) \rVert \le \frac{L\lVert x_0 - x_* \rVert}{N}
   $$
   임을 보여라.
3. 1에서 $\frac{2}{L}$을 더 큰 수로 바꿀 수 없음을 보여라.
:::

:::solution
**1.** $g = \operatorname{grad} f(x_k)$, $g^+ = \operatorname{grad} f(x_{k+1})$, $u = g^+ - g$라 하자. $x_{k+1} - x_k = -hg$이므로 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 (3)의 (a)와 (d)에 의해 $-h\langle u, g \rangle \ge \frac{1}{L}\lVert u \rVert^2$이다. $\frac{1}{hL} \ge \frac{1}{2}$이므로 $\langle u, g \rangle \le -\frac{1}{2}\lVert u \rVert^2$이고
$$
\begin{aligned}
\lVert g^+ \rVert^2 &= \lVert g \rVert^2 + 2\langle u, g \rangle + \lVert u \rVert^2 \\
&\le \lVert g \rVert^2
\end{aligned}
$$
이다.

**2.** $D = \lVert x_0 - x_* \rVert$라 하자. [[gradient-descent-for-convex-functions|볼록함수의 경사하강법]]의 (2)의 (ii)에 의해 $f(x_N) - f(x_*) \le \frac{L}{2N}D^2$이다. $x_N, x_{N+1}, \dots$은 $x_N$에서 시작하는 걸음 $\frac{1}{L}$의 경사하강법이고 모든 값은 $f(x_*)$ 이상이다. $h = \frac{1}{L}$이면 $c_h = \frac{1}{2L}$이므로 [[gradient-descent|경사하강법]]의 (2)의 (i)에 의해
$$
\begin{aligned}
&\sum_{i=1}^{N} \lVert \operatorname{grad} f(x_{N+i-1}) \rVert^2 \\
&\quad \le 2L\bigl(f(x_N) - f(x_*)\bigr) \le \frac{L^2D^2}{N}
\end{aligned}
$$
이다. 1에 의해 왼쪽의 $N$개의 항은 모두 $\lVert \operatorname{grad} f(x_{2N}) \rVert^2$ 이상이다. 따라서 $N\lVert \operatorname{grad} f(x_{2N}) \rVert^2 \le \frac{L^2D^2}{N}$이고, $N$으로 나누고 제곱근을 잡으면 된다.

**3.** $f(x) = \frac{L}{2}\lVert x \rVert^2$이면 경사하강법의 (3)에 의해 그래디언트가 $L$-립시츠이고 $x_1 = (1 - Lh)x_0$이다. $\operatorname{grad} f(x) = Lx$이므로 $h > \frac{2}{L}$이고 $x_0 \ne 0_{\mathbb{R}^n}$이면 $\lVert \operatorname{grad} f(x_1) \rVert = (Lh - 1)\lVert \operatorname{grad} f(x_0) \rVert$이고, $Lh - 1 > 1$이므로 그래디언트가 커진다.
:::

:::exercise[좌표의 눈금을 바꾸고 걷기]
$n$은 자연수이고 $f : \mathbb{R}^n \to \mathbb{R}$는 모든 점에서 미분가능하며 $T$는 가역인 $n \times n$ 행렬이다. $g(y) = f(Ty)$로 정하고, $y_0, y_1, \dots$이 $y_{k+1} = y_k - h\operatorname{grad} g(y_k)$를 만족한다고 하자. $h$는 양수이다.

1. $x_k = Ty_k$이면 $x_{k+1} = x_k - hTT^T\operatorname{grad} f(x_k)$임을 보여라.
2. $\mathbb{R}^2$에서 $A = \begin{pmatrix} 100 & 1 \\ 1 & 1 \end{pmatrix}$, $f(x) = \frac{1}{2}\langle Ax, x \rangle$라 하자. $f$가 $\mu$-강볼록이고 그래디언트가 $L$-립시츠이면 $\frac{L - \mu}{L + \mu} > \frac{98}{100}$임을 보여라.
3. 2의 $f$에 $T = \begin{pmatrix} \frac{1}{10} & 0 \\ 0 & 1 \end{pmatrix}$과 $h = 1$을 쓰면 1의 $x_k$가 $0$ 이상인 모든 정수 $k$에서 $\lVert x_k \rVert \le 10^{1-k}\lVert x_0 \rVert$를 만족함을 보여라.
:::

:::solution
**1.** [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 (1)의 (iii)에 의해 $\operatorname{grad} g(y) = T^T\operatorname{grad} f(Ty)$이다. 따라서
$$
\begin{aligned}
x_{k+1} &= Ty_k - hTT^T\operatorname{grad} f(Ty_k) \\
&= x_k - hTT^T\operatorname{grad} f(x_k)
\end{aligned}
$$
이다.

**2.** [[strongly-convex-function|강볼록 함수]]의 (6)의 (i)과 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 (6)의 (i)에 의해, 모든 $v \in \mathbb{R}^2$에서 $\mu\lVert v \rVert^2 \le \langle Av, v \rangle \le L\lVert v \rVert^2$이다. $v = (1, 0)$에서 $L \ge 100$이다. $v = (0, 1)$에서 $\mu \le 1$이다. $\frac{L - \mu}{L + \mu} = 1 - \frac{2\mu}{L + \mu}$이고
$$
\frac{2\mu}{L + \mu} = \frac{2}{L/\mu + 1} \le \frac{2}{101} < \frac{2}{100}
$$
이므로 구하는 부등식이 성립한다.

**3.** $g(y) = \frac{1}{2}\langle T^TATy, y \rangle$이고
$$
B = T^TAT = \begin{pmatrix} 1 & \frac{1}{10} \\ \frac{1}{10} & 1 \end{pmatrix}
$$
이다. $\langle Bv, v \rangle = \lVert v \rVert^2 + \frac{1}{5}v_1v_2$이고 $2|v_1v_2| \le \lVert v \rVert^2$이므로 모든 $v$에서 $\frac{9}{10}\lVert v \rVert^2 \le \langle Bv, v \rangle \le \frac{11}{10}\lVert v \rVert^2$이다. 2에서 쓴 두 번호에 의해 $g$는 $\frac{9}{10}$-강볼록이고 그래디언트가 $\frac{11}{10}$-립시츠이다. 최소점은 $0_{\mathbb{R}^2}$이다. $h = 1 = \dfrac{2}{\frac{9}{10} + \frac{11}{10}}$이므로 [[gradient-descent-for-strongly-convex-functions|강볼록함수의 경사하강법]]의 (2)에 의해 비율은 $\dfrac{\frac{11}{10} - \frac{9}{10}}{2} = \dfrac{1}{10}$이고 $\lVert y_k \rVert \le 10^{-k}\lVert y_0 \rVert$이다.

$\lVert Ty \rVert \le \lVert y \rVert$이고 $y_0 = T^{-1}x_0$에서 $\lVert y_0 \rVert \le 10\lVert x_0 \rVert$이므로 $\lVert x_k \rVert \le \lVert y_k \rVert \le 10^{1-k}\lVert x_0 \rVert$이다.

$TT^T$는 대각성분이 $\frac{1}{100}$, $1$인 대각행렬이므로, 3의 방법은 가파른 첫 좌표에는 걸음 $\frac{1}{100}$, 완만한 둘째 좌표에는 걸음 $1$을 쓰는 것과 같다.
:::

:::exercise[폴랴크–워야시에비치 부등식을 만족하는 두 함수의 합]
$\mathbb{R}$에서
$$
\begin{aligned}
f(x) &= \tfrac{1}{4}x^2\bigl((x - 2)^2 + 1\bigr), \\
g(x) &= \tfrac{1}{8}(x - 3)^2
\end{aligned}
$$
이라 하자.

1. $f$가 상수 $\frac{1}{12}$의 폴랴크–워야시에비치 부등식을 만족함을 보여라. $u = x - \frac{3}{2}$으로 두면 계산이 짧아진다.
2. $g$가 상수 $\frac{1}{4}$의 폴랴크–워야시에비치 부등식을 만족함을 보여라.
3. $f + g$는 어떤 양수 $\mu$에 대해서도 상수 $\mu$의 폴랴크–워야시에비치 부등식을 만족하지 않음을 보여라.
4. 1, 2, 3에서 $f$가 볼록이 아님을 끌어내라.
:::

:::solution
**1.** $f(x) = \frac{1}{4}(x^4 - 4x^3 + 5x^2)$이므로
$$
\begin{aligned}
f'(x) &= x\bigl(x^2 - 3x + \tfrac{5}{2}\bigr) \\
&= x\bigl(u^2 + \tfrac{1}{4}\bigr)
\end{aligned}
$$
이다. $f \ge 0$이고 $f(0) = 0$이므로 값의 집합의 하한은 $0$이다. $x - 2 = u - \frac{1}{2}$이고
$$
\begin{aligned}
&6\bigl(u^2 + \tfrac{1}{4}\bigr) - \bigl((u - \tfrac{1}{2})^2 + 1\bigr) \\
&\quad = 5u^2 + u + \tfrac{1}{4} \\
&\quad = 4u^2 + \bigl(u + \tfrac{1}{2}\bigr)^2 \ge 0
\end{aligned}
$$
이므로 $(x - 2)^2 + 1 \le 6(u^2 + \frac{1}{4})$이다. $\frac{1}{4} \le u^2 + \frac{1}{4}$도 쓰면
$$
\begin{aligned}
\tfrac{1}{6}f(x) &\le \tfrac{1}{24}x^2 \cdot 6\bigl(u^2 + \tfrac{1}{4}\bigr) \\
&= \tfrac{1}{4}x^2\bigl(u^2 + \tfrac{1}{4}\bigr) \\
&\le x^2\bigl(u^2 + \tfrac{1}{4}\bigr)^2 = f'(x)^2
\end{aligned}
$$
이다. $2 \cdot \frac{1}{12} = \frac{1}{6}$이므로 이것이 구하는 부등식이다.

**2.** 최솟값은 $0$이고 $g'(x)^2 = \frac{1}{16}(x - 3)^2 = 2 \cdot \frac{1}{4}g(x)$이므로 등호로 성립한다.

**3.** $h = f + g$라 하자.
$$
\begin{aligned}
h'(x) &= x^3 - 3x^2 + \tfrac{5}{2}x + \tfrac{1}{4}(x - 3) \\
&= \tfrac{1}{4}(2x - 1)(x - 1)(2x - 3)
\end{aligned}
$$
이므로 $h'(1) = 0$이다. $h(1) = \frac{1}{2} + \frac{1}{2} = 1$이고
$$
h\bigl(\tfrac{3}{2}\bigr) = \tfrac{1}{4} \cdot \tfrac{9}{4} \cdot \tfrac{5}{4} + \tfrac{1}{8} \cdot \tfrac{9}{4} = \tfrac{63}{64}
$$
이므로 $1$은 $h$의 최소점이 아니다. [[polyak-lojasiewicz-inequality|폴랴크–워야시에비치 부등식]]의 (2)에 의해, 부등식이 어떤 양수 $\mu$로 성립한다면 도함수가 $0$인 점은 모두 최소점이어야 한다. 따라서 어떤 $\mu$로도 성립하지 않는다.

**4.** $g'' = \frac{1}{4}$이므로 [[strongly-convex-function|강볼록 함수]]의 (3)에 의해 $g$는 $\frac{1}{4}$-강볼록이다. $f$가 볼록이라면 같은 항목의 (5)에 의해 $f + g$가 $\frac{1}{4}$-강볼록이고, 폴랴크–워야시에비치 부등식의 (1)에 의해 상수 $\frac{1}{4}$로 부등식을 만족한다. 이것은 3에 어긋난다.
:::

:::exercise[고윳값의 개수만큼의 걸음]
$n$은 자연수, $A$는 영행렬이 아닌 양의 준정부호 $n \times n$ 대칭행렬, $b \in \mathbb{R}^n$이고 $f(x) = \frac{1}{2}\langle Ax, x \rangle - \langle b, x \rangle$가 최소점을 갖는다고 하자. $\lambda_1, \dots, \lambda_m$은 $A$의 서로 다른 양수인 고윳값 전부를 한 번씩 적은 것이다.

1. 아무 $y_0 \in \mathbb{R}^n$에서 시작하여 $0 \le k \le m - 1$에서
   $$
   y_{k+1} = y_k - \frac{1}{\lambda_{k+1}}\operatorname{grad} f(y_k)
   $$
   로 두면 $y_m$이 $f$의 최소점임을 보여라.
2. $n \ge 2$이고 $f(x) = \frac{1}{2}\lVert x \rVert^2 + \frac{1}{2}(x_1 + \cdots + x_n)^2 - x_1$이라 하자. $0_{\mathbb{R}^n}$에서 시작하여 두 걸음으로 최소점을 구하라.
3. $N$이 $0$ 이상인 정수이고 $n \ge 2N + 1$이라 하자. [[lower-bound-for-smooth-convex-minimization|일차 방법의 하한]]의 (2)에서 정한 함수의 헤세 행렬은 서로 다른 양수인 고윳값을 적어도 $N + 1$개 가짐을 보여라.
:::

:::solution
**1.** $p$를 최소점이라 하자. [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 (1)의 (iv)와 (4)에 의해 $\operatorname{grad} f(x) = Ax - b$이고 $Ap = b$이다. $d_k = y_k - p$로 쓰면 $\operatorname{grad} f(y_k) = Ad_k$이고 $d_{k+1} = d_k - \frac{1}{\lambda_{k+1}}Ad_k$이다.

[[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 $A$의 고유벡터로 된 $\mathbb{R}^n$의 정규직교 기저 $w_1, \dots, w_n$이 있다. $Aw_j = \kappa_jw_j$라 하고 $d_0 = c_1w_1 + \cdots + c_nw_n$으로 적으면, $d_m$의 $w_j$의 계수는
$$
c_j\Bigl(1 - \frac{\kappa_j}{\lambda_1}\Bigr) \cdots \Bigl(1 - \frac{\kappa_j}{\lambda_m}\Bigr)
$$
이다. $\kappa_j > 0$이면 $\kappa_j$는 $\lambda_1, \dots, \lambda_m$ 가운데 하나이므로 이 수는 $0$이다. $\kappa_j = 0$이면 $Aw_j = 0_{\mathbb{R}^n}$이다. [[positive-definite-matrix|양의 정부호 행렬]]의 (3)의 (ii)에 의해 음수인 $\kappa_j$는 없다. 따라서 $Ad_m = 0_{\mathbb{R}^n}$, 곧 $\operatorname{grad} f(y_m) = 0_{\mathbb{R}^n}$이다. [[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (4)에 의해 $f$는 볼록이므로 일계 최적성 조건과 법선 뿔의 (4)에 의해 $y_m$은 최소점이다.

**2.** 모든 성분이 $1$인 벡터를 $\mathbf{1}$이라 하자. $Ax = x + (x_1 + \cdots + x_n)\mathbf{1}$이고 $b = e_1$이다. $A\mathbf{1} = (n + 1)\mathbf{1}$이고, 성분의 합이 $0$인 $x$에서는 $Ax = x$이다. 모든 벡터는 $\mathbf{1}$의 배수와 성분의 합이 $0$인 벡터의 합이고 $n \ge 2$이므로 $A$의 고윳값은 $n + 1$과 $1$이다. 둘 다 양수이므로 $f$는 강볼록이고 최소점을 갖는다([[strongly-convex-function|강볼록 함수]]의 (6)의 (i)과 (4)의 (ii)).

$\lambda_1 = n + 1$, $\lambda_2 = 1$로 두면 $\operatorname{grad} f(0_{\mathbb{R}^n}) = -e_1$이므로 $y_1 = \frac{1}{n + 1}e_1$이고
$$
\begin{aligned}
\operatorname{grad} f(y_1) &= \tfrac{1}{n + 1}e_1 + \tfrac{1}{n + 1}\mathbf{1} - e_1, \\
y_2 &= y_1 - \operatorname{grad} f(y_1) \\
&= e_1 - \tfrac{1}{n + 1}\mathbf{1}
\end{aligned}
$$
이다. $y_2$의 성분의 합은 $1 - \frac{n}{n + 1} = \frac{1}{n + 1}$이므로 $Ay_2 = e_1$이고, 이것이 최소점이다.

**3.** 그 함수 $f$는 볼록인 이차함수이므로 $\frac{1}{2}\langle Ax, x \rangle - \langle b, x \rangle + c$의 꼴이고 $A$는 양의 준정부호인 헤세 행렬이다. 상수 $c$는 그래디언트와 최소점을 바꾸지 않는다. 최소점은 $x_* = x_0 + w$이고 $w(1) = 1 - \frac{1}{2N + 2} > 0$이므로 $x_* \ne x_0$이다.

$A$의 서로 다른 양수인 고윳값이 $m$개이고 $m \le N$이라 하자. $m \ge 1$이면 $y_0 = x_0$에서 1의 $m$걸음을 걷고, 그 뒤 $N$번째 점까지는 걸음을 $0$으로 둔다. $m = 0$이면 $A$는 영행렬이고, 최소점이 있으므로 $b = 0_{\mathbb{R}^n}$이며 $f$는 상수함수이다. 이때는 모든 걸음을 $0$으로 둔다. 어느 경우에나 $y_N$은 최소점이다. 일차 방법의 하한의 (1)에 의해 $y_0, \dots, y_N$은 그래디언트 생성 조건을 만족하므로 (2)에 의해
$$
f(y_N) - f(x_*) \ge \frac{3L\lVert x_0 - x_* \rVert^2}{32(N + 1)^2} > 0
$$
이다. 이것은 $y_N$이 최소점이라는 것에 어긋난다. 따라서 $m \ge N + 1$이다.
:::

:::exercise[가속을 처음부터 다시 시작하기]
$n$은 자연수, $L$과 $\mu$는 양수이고, $f : \mathbb{R}^n \to \mathbb{R}$는 모든 점에서 미분가능한 볼록함수이며 그래디언트가 $L$-립시츠이고 최솟값 $m$을 갖는다. 모든 $x \in \mathbb{R}^n$마다 $f(x) - m \ge \frac{\mu}{2}\lVert x - p \rVert^2$인 $f$의 최소점 $p$가 있다고 하자. $f$가 강볼록이라고 가정하지 않는다. 자연수 $N$을 정하고, $x$에서 시작하는 [[nesterov-accelerated-gradient-method|가속 경사하강법]]의 $N$번째 점을 $R(x)$로 쓴다.

1. $(N + 1)^2 \ge \frac{8L}{\mu}$이면 모든 $x$에서 $f(R(x)) - m \le \frac{1}{2}(f(x) - m)$임을 보여라.
2. $z_0 \in \mathbb{R}^n$이고 $z_{j+1} = R(z_j)$이면 $f(z_j) - m \le 2^{-j}(f(z_0) - m)$임을 보여라. $z_j$까지 그래디언트를 몇 번 재는가?
3. $l$이 자연수이고 $A$가 영행렬이 아닌 $l \times n$ 행렬, $b \in \mathbb{R}^l$이면 $f(x) = \frac{1}{2}\lVert Ax - b \rVert^2$이 가정을 만족하도록 $L$과 $\mu$를 잡을 수 있음을 보여라. $A$의 열이 일차독립이 아니어도 되는가?
4. 3의 함수에서 $\frac{L}{\mu} = 800$이라 하자. 값의 차를 반으로 줄이는 데 1에서는 $N = 79$걸음이면 충분하다. 폴랴크–워야시에비치 부등식의 (3)에 $h = \frac{1}{L}$을 넣은 상계로 같은 것을 보장하려면 적어도 $400$걸음이 필요함을 보여라.
:::

:::solution
**1.** $x$에 대하여 가정의 최소점 $p$를 잡으면 $\lVert x - p \rVert^2 \le \frac{2}{\mu}(f(x) - m)$이다. [[nesterov-accelerated-gradient-method|네스테로프의 가속]]의 (2)의 (ii)에 의해
$$
\begin{aligned}
&f(R(x)) - m \\
&\quad \le \frac{2L\lVert x - p \rVert^2}{(N + 1)^2} \\
&\quad \le \frac{4L}{\mu(N + 1)^2}\bigl(f(x) - m\bigr) \\
&\quad \le \tfrac{1}{2}\bigl(f(x) - m\bigr)
\end{aligned}
$$
이다.

**2.** $j$에 대한 귀납법으로 1에서 나온다. 가속 경사하강법은 한 걸음에 그래디언트를 한 번 재므로 $z_j$까지 $jN$번이다.

**3.** [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 (6)의 (i)을 $A^TA$에 쓰면, 모든 $v$에서 $\lVert Av \rVert^2 \le L\lVert v \rVert^2$인 양수 $L$로 그래디언트가 $L$-립시츠이다. $L$로는 $A$의 성분의 제곱의 합을 잡을 수 있다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]을 $Av$의 성분마다 쓰면 된다. $A \ne O$이므로 [[polyak-lojasiewicz-inequality|폴랴크–워야시에비치 부등식]]의 (6)의 (ii)에 의해 $A^TA$의 가장 작은 양수인 고윳값 $\mu$가 있고 $f$는 상수 $\mu$의 부등식을 만족한다. 그래디언트가 립시츠이므로 같은 항목의 (4)에 의해 $f$는 최소점을 갖고, (5)가 문제의 가정이다. $f$는 볼록함수 $\frac{1}{2}\lVert \cdot \rVert^2$에 아핀 사상을 합성한 것이므로 볼록이다. 열이 일차독립이라는 것은 쓰지 않았으므로 필요 없다. 일차독립이 아니면 그 항목의 (6)의 (i)에 의해 $f$는 강볼록이 아니다.

**4.** $80^2 = 6400 = 8 \cdot 800$이므로 $N = 79$이면 1의 조건이 성립한다. 폴랴크–워야시에비치 부등식의 (3)은 $k$걸음 뒤의 비가 $\bigl(1 - \frac{1}{800}\bigr)^k$ 이하라고 말한다. [[bernoulli-inequality|베르누이 부등식]]에 의해 $\bigl(1 - \frac{1}{800}\bigr)^k \ge 1 - \frac{k}{800}$이므로, 이 상계가 $\frac{1}{2}$ 이하이려면 $k \ge 400$이어야 한다.
:::
