---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[삼차식의 분해와 근사]
$\mathbb{S}^2$ 위의 함수 $f(x) = x_1^2x_2$를 생각한다.

1. $f = Y_3 + Y_1$인 $Y_3 \in \mathscr{Y}_3$과 $Y_1 \in \mathscr{Y}_1$을 구하여라.
2. $\mathsf{m}(f^2) = \frac{1}{35}$임을 보여라.
3. $g$가 $\operatorname{Pol}_2(\mathbb{S}^2)$의 원소를 모두 지날 때 $\mathsf{m}((f - g)^2)$의 최솟값과, 최소가 되는 $g$를 구하여라.
:::

:::solution
**1.** $p(x) = x_1^2x_2$는 $\operatorname{Hmg}_3$의 원소이고 $\operatorname{lap} p(x) = 2x_2$이다. 또 $q(x) = \lVert x \rVert^2x_2$로 두면
$$
q(x) = x_1^2x_2 + x_2^3 + x_2x_3^2
$$
이므로 $\operatorname{lap} q(x) = 2x_2 + 6x_2 + 2x_2 = 10x_2$이다. 따라서 $h = p - \frac{1}{5}q$는 조화이고 $\operatorname{Har}_3$에 든다. $\mathbb{S}^2$에서는 $\lVert x \rVert = 1$이므로
$$
\begin{aligned}
Y_3(x) &= x_1^2x_2 - \frac{1}{5}x_2, \\
Y_1(x) &= \frac{1}{5}x_2
\end{aligned}
$$
이다.

**2.** [[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 (6)에 의해
$$
\begin{aligned}
\mathsf{m}(x_1^4) &= \frac{1}{2}\int_{-1}^1 s^4\,ds = \frac{1}{5}, \\
\mathsf{m}(x_1^6) &= \frac{1}{2}\int_{-1}^1 s^6\,ds = \frac{1}{7}
\end{aligned}
$$
이다. $x_2$와 $x_3$을 바꾸는 행렬은 직교행렬이므로, 구면 위의 평균과 회전의 (5)에 의해 $\mathsf{m}(x_1^4x_2^2) = \mathsf{m}(x_1^4x_3^2)$이다. $\mathbb{S}^2$에서 $x_1^4 = x_1^4(x_1^2 + x_2^2 + x_3^2)$이므로
$$
\frac{1}{5} = \frac{1}{7} + 2\,\mathsf{m}(x_1^4x_2^2)
$$
이고, $\mathsf{m}(f^2) = \mathsf{m}(x_1^4x_2^2) = \frac{1}{35}$이다.

**3.** $\mathscr{Y}_0, \dots, \mathscr{Y}_3$은 서로 직교하므로([[orthogonality-of-spherical-harmonics|구면조화함수와 직교성]]의 (2)), 1에 의해 $\Pi_0f = \Pi_2f = 0$이고 $\Pi_1f = Y_1$이다. 따라서 $S_2f = Y_1$이고, [[completeness-of-spherical-harmonics|구면조화함수의 완비성]]의 (1)에 의해 $g = Y_1$일 때 최소이다. $S_2f$는 $f$의 직교사영이므로 [[orthogonal-projection|직교사영]]의 (2)에 의해 최소가 되는 $g$는 $g(x) = \frac{1}{5}x_2$뿐이다. $\mathsf{m}(Y_1Y_3) = 0$이므로 최솟값은
$$
\begin{aligned}
\mathsf{m}(Y_3^2) &= \mathsf{m}(f^2) - \mathsf{m}(Y_1^2) \\
&= \frac{1}{35} - \frac{1}{25}\cdot\frac{1}{3} \\
&= \frac{8}{525}
\end{aligned}
$$
이다. 여기서 $\mathsf{m}(x_2^2) = \frac{1}{2}\int_{-1}^1 s^2\,ds = \frac{1}{3}$을 썼다.
:::

:::exercise[거리의 역수와 구면조화함수]
$|t| < 1$인 실수 $t$에 대하여 $[-1, 1]$ 위의 함수
$$
\varphi(s) = \frac{1}{\sqrt{1 - 2st + t^2}}
$$
을 생각한다.

1. $0$ 이상인 모든 정수 $n$에서 $\lambda_n(\varphi) = \frac{t^n}{2n + 1}$임을 보여라. 여기서 $\lambda_n(\varphi) = \frac{1}{2}\int_{-1}^1 \varphi(s)\operatorname{Leg}_n(s)\,ds$이다.
2. $x \in \mathbb{S}^2$일 때 $\mathsf{m}_w\Bigl(\dfrac{w_3^2}{\lVert x - tw \rVert}\Bigr)$을 $x_3$과 $t$의 식으로 나타내어라.
:::

:::solution
**1.** [[legendre-equation-and-generating-function|르장드르 방정식과 생성함수]]의 (2)에 의해 $[-1, 1]$의 모든 $s$에서
$$
\begin{aligned}
&\varphi(s)\operatorname{Leg}_n(s) \\
&\quad = \sum_{k=0}^{\infty} \operatorname{Leg}_k(s)\operatorname{Leg}_n(s)\,t^k
\end{aligned}
$$
이다. 르장드르 방정식과 생성함수의 (3)에 의해 $k$번째 항의 절댓값은 $|t|^k$ 이하이고 $|t|^k$의 급수는 수렴한다. 따라서 [[weierstrass-m-test|바이어슈트라스 M 판정법]]의 (5)에 의해 이 급수는 $[-1, 1]$ 위에서 고르게 수렴하고, [[uniform-convergence-and-integral|고른 수렴과 적분]]의 (2)에 의해 항마다 적분할 수 있다. [[legendre-polynomials|르장드르 다항식]]의 (2)에 의해 $k = n$인 항만 남아
$$
\lambda_n(\varphi) = \frac{1}{2}\cdot\frac{2t^n}{2n + 1} = \frac{t^n}{2n + 1}
$$
이다.

**2.** $x, w \in \mathbb{S}^2$이면 $\lVert x - tw \rVert^2 = 1 - 2t\langle x, w \rangle + t^2$이므로 $\lVert x - tw \rVert^{-1} = \varphi(\langle x, w \rangle)$이다. 또
$$
w_3^2 = \frac{1}{3} + \Bigl(w_3^2 - \frac{1}{3}\Bigr)
$$
이고, $3x_3^2 - \lVert x \rVert^2$은 조화인 이차 동차다항식이므로 괄호 안은 $\mathscr{Y}_2$의 원소이다. [[funk-hecke-formula|풍크–헤케 공식]]의 (3)과 1에 의해
$$
\begin{aligned}
&\mathsf{m}_w\Bigl(\frac{w_3^2}{\lVert x - tw \rVert}\Bigr) \\
&\quad = \frac{1}{3} + \frac{t^2}{5}\Bigl(x_3^2 - \frac{1}{3}\Bigr)
\end{aligned}
$$
이다.
:::

:::exercise[도함수의 크기와 가장 큰 근]
$n$은 $1$ 이상인 정수이다.

1. $-1 \le x \le 1$이면 $|\operatorname{Leg}_n'(x)| \le \frac{n(n + 1)}{2}$임을 보여라.
2. $\operatorname{Leg}_n'(1) = \frac{n(n + 1)}{2}$임을 보여라. 따라서 1의 상수는 더 줄일 수 없다.
3. $z$가 $[-1, 1]$에 있는 $\operatorname{Leg}_n$의 근이면
   $$
   z \le 1 - \frac{2}{n(n + 1)}
   $$
   임을 보여라. $n = 1$이면 등호가 성립함을 확인하여라.
:::

:::solution
**1.** $\operatorname{Leg}_0' = 0$이고 $\operatorname{Leg}_1' = 1$이므로 $n = 0$과 $n = 1$에서 부등식이 성립한다. $n \ge 1$이고 $n - 1$에서 부등식이 성립한다고 하자. [[legendre-equation-and-generating-function|르장드르 방정식과 생성함수]]의 (4)와 (3)에 의해 $-1 \le x \le 1$에서
$$
\begin{aligned}
&|\operatorname{Leg}_{n+1}'(x)| \\
&\quad \le |\operatorname{Leg}_{n-1}'(x)| \\
&\qquad + (2n + 1)\,|\operatorname{Leg}_n(x)| \\
&\quad \le \frac{(n - 1)n}{2} + 2n + 1 \\
&\quad = \frac{(n + 1)(n + 2)}{2}
\end{aligned}
$$
이다. 곧 $n + 1$에서도 성립한다. $n = 0$과 $n = 1$에서 시작해 번호를 둘씩 올리면 모든 $n$에서 성립한다.

**2.** 르장드르 방정식과 생성함수의 (1)의 (ii)에 $x = 1$을 넣으면
$$
-2\operatorname{Leg}_n'(1) + n(n + 1)\operatorname{Leg}_n(1) = 0
$$
이다. [[legendre-polynomials|르장드르 다항식]]의 (1)에 의해 $\operatorname{Leg}_n(1) = 1$이므로 원하는 값을 얻는다.

**3.** $\operatorname{Leg}_n(1) = 1$이므로 $z < 1$이다. [[mean-value-theorem|평균값 정리]]에 의해 $z < c < 1$인 $c$가 있어
$$
\begin{aligned}
1 &= \operatorname{Leg}_n(1) - \operatorname{Leg}_n(z) \\
&= \operatorname{Leg}_n'(c)\,(1 - z) \\
&\le \frac{n(n + 1)}{2}(1 - z)
\end{aligned}
$$
이다. 정리하면 원하는 부등식이다. $n = 1$이면 $\operatorname{Leg}_1(x) = x$의 근은 $0$이고 오른쪽도 $1 - 1 = 0$이다.
:::

:::exercise[북반구에만 있는 함수]
$\mathbb{S}^2$ 위의 함수 $f(x) = \max\{x_3, 0\}$을 생각한다. $S_2f = \Pi_0f + \Pi_1f + \Pi_2f$이다.

1. $S_2f(x) = \frac{15}{32}x_3^2 + \frac{1}{2}x_3 + \frac{3}{32}$임을 보여라.
2. $\mathsf{m}((f - S_2f)^2) = \frac{1}{768}$임을 보여라.
3. $f$의 값은 모두 $1$ 이하이다. $S_2f$의 값도 모두 $1$ 이하인가?
:::

:::solution
**1.** $\varphi(s) = \max\{s, 0\}$으로 두고 $e_3 = (0, 0, 1)$이라 하면 $f(w) = \varphi(\langle e_3, w \rangle)$이다. $x$를 고정하면 $w$에서의 값이 $\operatorname{Leg}_n(\langle x, w \rangle)$인 함수는 $\mathscr{Y}_n$의 원소이다([[addition-theorem-for-spherical-harmonics|구면조화함수의 덧셈 정리]]의 (2)). 따라서 덧셈 정리의 (6)과 [[funk-hecke-formula|풍크–헤케 공식]]의 (1)에 의해
$$
\begin{aligned}
&\Pi_nf(x) = (2n + 1) \\
&\qquad \cdot \mathsf{m}_w\bigl(\varphi(\langle e_3, w \rangle)\operatorname{Leg}_n(\langle x, w \rangle)\bigr) \\
&\quad = (2n + 1)\,\lambda_n(\varphi)\operatorname{Leg}_n(x_3)
\end{aligned}
$$
이다. $\lambda_n(\varphi) = \frac{1}{2}\int_0^1 s\operatorname{Leg}_n(s)\,ds$이므로
$$
\begin{aligned}
\lambda_0(\varphi) &= \frac{1}{4}, \qquad \lambda_1(\varphi) = \frac{1}{6}, \\
\lambda_2(\varphi) &= \frac{1}{4}\int_0^1 (3s^3 - s)\,ds \\
&= \frac{1}{4}\Bigl(\frac{3}{4} - \frac{1}{2}\Bigr) = \frac{1}{16}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
S_2f(x) &= \frac{1}{4} + \frac{1}{2}x_3 \\
&\quad + \frac{5}{16}\cdot\frac{3x_3^2 - 1}{2} \\
&= \frac{15}{32}x_3^2 + \frac{1}{2}x_3 + \frac{3}{32}
\end{aligned}
$$
이다.

**2.** [[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 (6)에 의해 $\mathsf{m}(f^2) = \frac{1}{2}\int_0^1 s^2\,ds = \frac{1}{6}$이다. 덧셈 정리의 (2)에 의해 $\operatorname{Leg}_n(x_3)$의 제곱의 평균은 $\frac{1}{2n + 1}$이므로 $\mathsf{m}((\Pi_nf)^2) = (2n + 1)\lambda_n(\varphi)^2$이다. $\Pi_0f$, $\Pi_1f$, $\Pi_2f$는 서로 직교하고 $S_2f$는 $f$의 직교사영이므로([[completeness-of-spherical-harmonics|구면조화함수의 완비성]]의 (1))
$$
\begin{aligned}
&\mathsf{m}((f - S_2f)^2) \\
&\quad = \mathsf{m}(f^2) - \mathsf{m}((S_2f)^2) \\
&\quad = \frac{1}{6} - \Bigl(\frac{1}{16} + \frac{3}{36} + \frac{5}{256}\Bigr) \\
&\quad = \frac{128}{768} - \frac{127}{768} = \frac{1}{768}
\end{aligned}
$$
이다.

**3.** 아니다. $x = e_3$에서
$$
S_2f(e_3) = \frac{15 + 16 + 3}{32} = \frac{17}{16} > 1
$$
이다. 평균제곱으로 가장 가까운 다항식이 원래 함수의 상한을 지키지는 않는다.
:::

:::exercise[위도 원을 따라 평균 내기]
$Y \in \mathscr{Y}_n$이고 $-1 \le s \le 1$이라 하자. $e_3 = (0, 0, 1)$이고
$$
\begin{aligned}
c_s(\alpha) = \bigl(&\sqrt{1 - s^2}\cos\alpha, \\
&\sqrt{1 - s^2}\sin\alpha,\ s\bigr)
\end{aligned}
$$
로 둔다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\frac{1}{2\pi}\int_0^{2\pi} Y(c_s(\alpha))\,d\alpha \\
   &\quad = Y(e_3)\operatorname{Leg}_n(s)
   \end{aligned}
   $$
2. $\operatorname{Leg}_n(s) = 0$이면 $x_3 = s$인 $\mathbb{S}^2$의 점 가운데 $Y(x) = 0$인 점이 있음을 보여라.
3. $n = 2$일 때 2가 말하는 높이 $s$를 모두 구하고, $Y(x) = x_1x_3$에서 그런 점을 하나 찾아라.
:::

:::solution
**1.** [[explicit-spherical-harmonics|구면조화함수의 명시적 기저]]의 (4)에 의해 실수 $a_k$($-n \le k \le n$)가 있어 $Y = \sum_{k=-n}^{n} a_k\mathsf{Y}_{n,k}$이다. $s = \sin\tau$인 $\tau \in [-\pi/2, \pi/2]$를 잡으면 $\cos\tau = \sqrt{1 - s^2}$이므로 $c_s(\alpha) = y((\alpha, \tau))$이다. 명시적 기저의 (1)에 의해 $1 \le m \le n$이면 $\mathsf{Y}_{n,m}(c_s(\alpha))$와 $\mathsf{Y}_{n,-m}(c_s(\alpha))$는 $\alpha$에 관계없는 수에 각각 $\cos(m\alpha)$와 $\sin(m\alpha)$를 곱한 것이고, 두 함수의 $0$부터 $2\pi$까지의 적분은 $0$이다. 남는 것은 $\mathsf{Y}_{n,0}(c_s(\alpha)) = \operatorname{Leg}_n(s)$이므로 왼쪽은 $a_0\operatorname{Leg}_n(s)$이다.

$e_3$의 첫째와 둘째 좌표는 $0$이므로 $m \ge 1$이면 $\mathsf{Y}_{n,m}(e_3) = \mathsf{Y}_{n,-m}(e_3) = 0$이다. 따라서 $Y(e_3) = a_0\operatorname{Leg}_n(1) = a_0$이고, 원하는 등식을 얻는다.

**2.** 1에 의해 연속함수 $\alpha \in [0, 2\pi]$에서의 $Y(c_s(\alpha))$의 적분은 $0$이다. [[mean-value-theorem-for-integrals|적분의 평균값 정리]]의 (1)에 의해 이 함수의 값이 $0$인 $\alpha$가 있다.

**3.** $\operatorname{Leg}_2(s) = \frac{1}{2}(3s^2 - 1)$이므로 $s = \frac{1}{\sqrt{3}}$과 $s = -\frac{1}{\sqrt{3}}$이다. $x_1x_3$은 조화인 이차 동차다항식이므로 $Y \in \mathscr{Y}_2$이다. $x_3 = \pm\frac{1}{\sqrt{3}}$이고 $x_1 = 0$인 점, 곧
$$
\Bigl(0, \sqrt{\tfrac{2}{3}}, \pm\tfrac{1}{\sqrt{3}}\Bigr)
$$
에서 $Y = 0$이다.
:::

:::exercise[세 구면조화함수의 곱의 평균]
$Y \in \mathscr{Y}_n$, $Z \in \mathscr{Y}_m$, $W \in \mathscr{Y}_l$이라 하자.

1. $l > n + m$이면 $\mathsf{m}(YZW) = 0$임을 보여라. $l < |n - m|$일 때도 그러함을 보여라.
2. $n + m + l$이 홀수이면 $\mathsf{m}(YZW) = 0$임을 보여라.
3. $n = m = 1$, $l = 2$일 때 $\mathsf{m}(YZW) \ne 0$인 예와, $Y$, $Z$, $W$가 모두 영함수가 아닌데 $\mathsf{m}(YZW) = 0$인 예를 하나씩 들어라.
:::

:::solution
**1.** [[orthogonality-of-spherical-harmonics|구면조화함수와 직교성]]의 (4)에 의해 $YZ \in \operatorname{Pol}_{n+m}(\mathbb{S}^2)$이고, $YZ = V_0 + \cdots + V_{n+m}$인 $V_k \in \mathscr{Y}_k$가 있다. $l > n + m$이면 구면조화함수와 직교성의 (2)에 의해 모든 $k$에서 $\mathsf{m}(V_kW) = 0$이므로 $\mathsf{m}(YZW) = 0$이다.

$l < |n - m|$이면 $n > m + l$이거나 $m > n + l$이다. 첫째 경우에는 $ZW$와 $Y$에, 둘째 경우에는 $YW$와 $Z$에 방금 보인 것을 쓴다.

**2.** 구면조화함수와 직교성의 (3)에 의해
$$
\begin{aligned}
&Y(-x)Z(-x)W(-x) \\
&\quad = (-1)^{n+m+l}\,Y(x)Z(x)W(x) \\
&\quad = -Y(x)Z(x)W(x)
\end{aligned}
$$
이다. $x$를 $-x$로 보내는 행렬은 직교행렬이므로 [[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 (5)에 의해 왼쪽의 평균은 $\mathsf{m}(YZW)$이다. 따라서 $\mathsf{m}(YZW) = -\mathsf{m}(YZW)$이고 그 값은 $0$이다.

**3.** $3x_1^2 - \lVert x \rVert^2$과 $3x_3^2 - \lVert x \rVert^2$은 조화이므로 $x_1^2 - \frac{1}{3}$과 $x_3^2 - \frac{1}{3}$은 $\mathscr{Y}_2$의 원소이다. $Y = Z = x_1$이고 $W = x_1^2 - \frac{1}{3}$이면 구면 위의 평균과 회전의 (6)에 의해
$$
\begin{aligned}
\mathsf{m}(YZW) &= \mathsf{m}(x_1^4) - \frac{1}{3}\mathsf{m}(x_1^2) \\
&= \frac{1}{5} - \frac{1}{9} = \frac{4}{45}
\end{aligned}
$$
이다.

$Y = x_1$, $Z = x_2$, $W = x_3^2 - \frac{1}{3}$이면 $x_1$의 부호를 바꾸는 직교행렬에 의해 $YZW$의 부호가 바뀌므로 2에서와 같이 $\mathsf{m}(YZW) = 0$이다. 1과 2의 조건에 걸리지 않아도 평균은 $0$일 수 있다.
:::

:::exercise[짝함수라는 가정이 필요하다]
$f \in C(\mathbb{S}^2, \mathbb{R})$에 대하여 $\mathbb{S}^2$ 위의 함수 $Tf$를
$$
Tf(x) = \mathsf{m}_w\bigl(|\langle x, w \rangle|\,f(w)\bigr)
$$
로 정한다. $\varphi(s) = |s|$라 하자.

1. $n$이 홀수이면 $\lambda_n(\varphi) = 0$임을, $n$이 짝수이면
   $$
   \lambda_n(\varphi) = -\frac{\operatorname{Leg}_n(0)}{(n - 1)(n + 2)}
   $$
   이고 이 값이 $0$이 아님을 보여라.
2. $f \in \operatorname{Pol}_N(\mathbb{S}^2)$이고 모든 $x$에서 $f(-x) = f(x)$라 하자. $Tf = 0$이면 $f = 0$임을 보여라.
3. 2에서 $f(-x) = f(x)$라는 가정을 빼면 결론이 성립하지 않음을 예로 보여라.
4. $f(w) = w_3^2$일 때 $Tf(x)$를 구하여라.
:::

:::solution
**1.** [[legendre-polynomials|르장드르 다항식]]의 (1)에 의해 $\operatorname{Leg}_n(-s) = (-1)^n\operatorname{Leg}_n(s)$이다. $n$이 홀수이면 $|s|\operatorname{Leg}_n(s)$가 홀함수이므로 $\lambda_n(\varphi) = 0$이다. $n$이 짝수이면
$$
\lambda_n(\varphi) = \int_0^1 s\operatorname{Leg}_n(s)\,ds
$$
이다. 이 값을 $I$로 쓰자. $x$에서의 값이 $(1 - x^2)\operatorname{Leg}_n'(x)$인 함수를 $v$라 하면 [[legendre-equation-and-generating-function|르장드르 방정식과 생성함수]]의 (1)의 (i)에 의해 $v' = -n(n + 1)\operatorname{Leg}_n$이다. 부분적분을 두 번 하면
$$
\begin{aligned}
n(n + 1)I &= -\int_0^1 s\,v'(s)\,ds \\
&= \int_0^1 (1 - s^2)\operatorname{Leg}_n'(s)\,ds \\
&= -\operatorname{Leg}_n(0) + 2I
\end{aligned}
$$
이다. 여기서 $v(1) = 0$을 썼다. $n(n + 1) - 2 = (n - 1)(n + 2)$이고 짝수 $n$에서 이 값은 $0$이 아니므로 원하는 식을 얻는다.

르장드르 다항식의 (4)에 $t = 0$을 넣으면 $(n + 1)\operatorname{Leg}_{n+1}(0) = -n\operatorname{Leg}_{n-1}(0)$이다. $\operatorname{Leg}_0(0) = 1$에서 시작하면 짝수 $n$에서 $\operatorname{Leg}_n(0) \ne 0$이다.

**2.** $f = Y_0 + \cdots + Y_N$($Y_n \in \mathscr{Y}_n$)으로 쓰자. [[orthogonality-of-spherical-harmonics|구면조화함수와 직교성]]의 (3)에 의해 $f(-x) = \sum_{n=0}^{N} (-1)^nY_n(x)$이고, 이것이 $f(x)$와 같으므로 분해가 하나뿐이라는 것(직교성의 (4)의 (i))에 의해 홀수 $n$에서 $Y_n = 0$이다. [[funk-hecke-formula|풍크–헤케 공식]]의 (3)에 의해
$$
0 = Tf = \sum_{n=0}^{N} \lambda_n(\varphi)\,Y_n
$$
이고, 다시 분해가 하나뿐이므로 모든 $n$에서 $\lambda_n(\varphi)Y_n = 0$이다. 짝수 $n$에서는 $\lambda_n(\varphi) \ne 0$이므로 $Y_n = 0$이다. 따라서 $f = 0$이다.

**3.** $f(w) = w_3$은 $\mathscr{Y}_1$의 영함수가 아닌 원소이고, $\lambda_1(\varphi) = 0$이므로 $Tf = 0$이다.

**4.** $\lambda_0(\varphi) = \frac{1}{2}$이고, $\operatorname{Leg}_2(0) = -\frac{1}{2}$이므로 $\lambda_2(\varphi) = \frac{1}{8}$이다. $w_3^2 = \frac{1}{3} + \bigl(w_3^2 - \frac{1}{3}\bigr)$이고 괄호 안은 $\mathscr{Y}_2$의 원소이므로
$$
\begin{aligned}
Tf(x) &= \frac{1}{6} + \frac{1}{8}\Bigl(x_3^2 - \frac{1}{3}\Bigr) \\
&= \frac{1 + x_3^2}{8}
\end{aligned}
$$
이다.
:::
