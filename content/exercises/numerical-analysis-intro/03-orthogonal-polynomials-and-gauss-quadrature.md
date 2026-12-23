---
written_by: Claude
status: reviewed
sources:
  - ref: vaes-numerical-analysis
    loc: "Approximation, notes/mainmatter/interpolation_approximation.typ:1017–1168 — 문제 '구적으로 셈한 가중 최소제곱의 계수'에서 쓰는 것과 같은 사실(가우스 구적의 마디와 무게로 정한 합에서도 처음 몇 직교다항식이 직교한다)"
  - ref: dionne-numerical-analysis
    loc: "Exercises, diff_int.tex:4311–4317 — 문제 '코사인의 지수함수의 적분'과 같은 종류의 문제(지수함수를 체비쇼프 가중치로 적분한 값을 가우스–체비쇼프 구적으로 어림하기)"
added: 2026-12-23
---

:::exercise[양 끝에서 작아지는 가중치의 두 점 공식]
$(-1, 1)$에서 $w(x) = 1 - x^2$이라 하자.

1. $W$를 구하고, $w$의 최고차계수가 $1$인 직교다항식 $p_1$, $p_2$를 구하라.
2. $w$의 두 점 가우스 구적 $G_2$를 구하라.
3. $f(x) = x^4$일 때 $\int_{-1}^1 fw$와 $G_2(f)$를 구하고, 둘의 차가 $\lVert p_2 \rVert_w^2$과 같은 까닭을 말하라.
:::

:::solution
**1.** $W = 2 - \frac{2}{3} = \frac{4}{3}$이다. $w(-x) = w(x)$이므로 [[orthogonal-polynomials|직교다항식]]의 (7)에 의해 $p_1 = t$이고 $p_2 = t^2 + c\,t^0$ 꼴이다. $p_2$가 $t^0$과 직교해야 하므로
$$
\begin{aligned}
0 &= \int_{-1}^1 (x^2 + c)(1 - x^2)\,dx \\
&= \Bigl(\frac{2}{3} - \frac{2}{5}\Bigr) + \frac{4}{3}c
\end{aligned}
$$
이고 $c = -\frac{1}{5}$, 곧 $p_2 = t^2 - \frac{1}{5}t^0$이다.

**2.** 마디는 $p_2$의 근 $\pm\frac{1}{\sqrt{5}}$이다. [[gauss-quadrature|가우스 구적]]의 (6)과 (2)의 (ii)에 의해 두 무게는 같고 합이 $\frac{4}{3}$이므로
$$
G_2(f) = \frac{2}{3}\Bigl(f\Bigl(-\frac{1}{\sqrt{5}}\Bigr) + f\Bigl(\frac{1}{\sqrt{5}}\Bigr)\Bigr)
$$
이다.

**3.** 적분은 $\frac{2}{5} - \frac{2}{7} = \frac{4}{35}$이고 $G_2(f) = \frac{4}{3} \cdot \frac{1}{25} = \frac{4}{75}$이다. 차는 $\frac{4}{35} - \frac{4}{75} = \frac{32}{525}$이다.

$t^4 - p_2^2$은 $\mathcal{P}_3$의 원소이므로 가우스 구적의 (1)에 의해 이 부분에서는 적분과 구적이 같다. 그래서 $t^4$에서의 차는 $p_2^2$에서의 차와 같다. $p_2^2$은 두 마디에서 $0$이므로 $G_2(p_2^2) = 0$이고, 차는 $\int_{-1}^1 p_2^2w = \lVert p_2 \rVert_w^2$이다.
:::

:::exercise[무게가 모두 같은 세 점 공식]
$c$가 실수이고 $y_1 < y_2 < y_3$이 실수이며, 모든 $f \in \mathcal{P}_3$에서
$$
\begin{aligned}
&\int_{-1}^1 f(x)\,dx \\
&\quad = c\,\bigl(f(y_1) + f(y_2) + f(y_3)\bigr)
\end{aligned}
$$
라고 하자.

1. $c$와 $y_1$, $y_2$, $y_3$을 모두 구하라.
2. 이 공식이 $\mathcal{P}_5$의 모든 원소에서 정확한지 셈하지 않고 말하라. $\mathcal{P}_4$에서는 어떤가?
:::

:::solution
**1.** $f = t^0$을 넣으면 $3c = 2$이므로 $c = \frac{2}{3}$이다. $f = t$, $t^2$, $t^3$을 넣으면
$$
\begin{gathered}
y_1 + y_2 + y_3 = 0, \\
y_1^2 + y_2^2 + y_3^2 = 1, \\
y_1^3 + y_2^3 + y_3^3 = 0
\end{gathered}
$$
이다. $y_3 = -y_1 - y_2$를 셋째 식에 넣으면 $-3y_1y_2(y_1 + y_2) = 3y_1y_2y_3 = 0$이므로 셋 가운데 하나는 $0$이다. 나머지 둘은 합이 $0$이고 제곱의 합이 $1$이므로 $\pm\frac{1}{\sqrt{2}}$이다. 따라서 $y_1 = -\frac{1}{\sqrt{2}}$, $y_2 = 0$, $y_3 = \frac{1}{\sqrt{2}}$이다. 거꾸로 이 값들은 네 식을 모두 만족하고, 양쪽이 $f$에 대하여 선형이므로 $\mathcal{P}_3$의 모든 원소에서 공식이 정확하다.

**2.** $\mathcal{P}_5$에서 정확한 세 점 공식은 [[gauss-quadrature|가우스 구적]]의 (4)에 의해 세 점 가우스–르장드르 구적뿐이고, 그 무게는 $\frac{5}{9}$, $\frac{8}{9}$, $\frac{5}{9}$이다([[gauss-quadrature-examples|가우스–르장드르 구적과 가우스–체비쇼프 구적]]의 (2)). 무게가 다르므로 정확하지 않다.

$\mathcal{P}_4$에서도 정확하지 않다. 마디가 $0$에 대하여 대칭이고 무게가 같아서 $t^5$에서는 양쪽이 모두 $0$이다. $\mathcal{P}_4$에서 정확하다면 $\mathcal{P}_5$에서도 정확하게 되어 앞의 결론과 어긋난다. 실제로 $t^4$에서 오른쪽은 $\frac{2}{3} \cdot \frac{1}{2} = \frac{1}{3}$이고 왼쪽은 $\frac{2}{5}$이다.
:::

:::exercise[르장드르 다항식의 도함수와 원래 다항식의 곱]
1. $0 \le m < n$인 정수 $m$, $n$에 대하여 다음을 보여라.
   $$
   \begin{aligned}
   &\int_{-1}^1 \operatorname{Leg}_n'(x)\operatorname{Leg}_m(x)\,dx \\
   &\quad = 1 - (-1)^{m+n}
   \end{aligned}
   $$
2. $n \ge 1$이면 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &\operatorname{Leg}_{n+1}' - \operatorname{Leg}_{n-1}' \\
   &\quad = (2n + 1)\operatorname{Leg}_n
   \end{aligned}
   $$
3. $0$ 이상인 모든 정수 $n$에서 $\operatorname{Leg}_n'(1) = \dfrac{n(n + 1)}{2}$임을 보여라.
:::

:::solution
**1.** [[integration-by-parts|부분적분]]에 의해 왼쪽은
$$
\begin{aligned}
&\operatorname{Leg}_n(1)\operatorname{Leg}_m(1) \\
&\quad - \operatorname{Leg}_n(-1)\operatorname{Leg}_m(-1) \\
&\quad - \int_{-1}^1 \operatorname{Leg}_n(x)\operatorname{Leg}_m'(x)\,dx
\end{aligned}
$$
이다. $\operatorname{Leg}_m'$은 영함수이거나 차수가 $n$보다 작으므로 [[legendre-polynomials|르장드르 다항식]]의 (2)에 의해 마지막 적분은 $0$이고, (1)의 (iii)에 의해 앞의 두 항은 $1 - (-1)^{m+n}$이다.

**2.** $q = \operatorname{Leg}_{n+1}' - \operatorname{Leg}_{n-1}'$은 $\mathcal{P}_n$의 원소이다. $\operatorname{Leg}_k$는 최고차계수가 $1$인 직교다항식의 $0$이 아닌 상수배이므로(르장드르 다항식의 (3)), [[orthogonal-polynomials|직교다항식]]의 (3)에 의해
$$
\begin{gathered}
q = \sum_{k=0}^{n} c_k\operatorname{Leg}_k, \\
c_k = \frac{2k + 1}{2}\int_{-1}^1 q(x)\operatorname{Leg}_k(x)\,dx
\end{gathered}
$$
이다. 적분을 1로 셈한다.

- $0 \le k \le n - 2$이면 두 항이 모두 1의 꼴이고, $(-1)^{k+n+1} = (-1)^{k+n-1}$이므로 차는 $0$이다.
- $k = n - 1$이면 첫 항은 $1 - (-1)^{2n} = 0$이다. 둘째 항에서 $\operatorname{Leg}_{n-1}'$은 영함수이거나 차수가 $n - 1$보다 작으므로 적분은 $0$이다.
- $k = n$이면 첫 항은 $1 - (-1)^{2n+1} = 2$이고, 둘째 항은 앞과 같은 까닭으로 $0$이다.

따라서 $c_n = 2n + 1$이고 나머지 $c_k$는 $0$이다.

**3.** $n = 0$이면 $0$, $n = 1$이면 $1$이므로 맞다. $n \ge 1$이고 $n - 1$에서 맞으면, 2의 양쪽에 $1$을 넣어
$$
\begin{aligned}
\operatorname{Leg}_{n+1}'(1) &= \frac{(n - 1)n}{2} + 2n + 1 \\
&= \frac{(n + 1)(n + 2)}{2}
\end{aligned}
$$
이다. 두 칸씩 나아가는 귀납으로 모든 $n$에서 성립한다.
:::

:::exercise[가중 최소제곱 근사와 함수가 만나는 점]
$w$가 $(a, b)$ 위의 가중치 함수이고 $f \in C([a, b], \mathbb{R})$, $n \ge 0$이 정수라 하자. $S_nf$는 $f$의 가중 최소제곱 근사이다.

1. $f(x) = S_nf(x)$인 $x \in (a, b)$가 적어도 $n + 1$개 있음을 보여라.
2. $f$가 $n + 1$번 미분가능하고 $[a, b]$의 모든 점에서 $|f^{(n+1)}| \le K$이면, $[a, b]$의 모든 $x$에서 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &|f(x) - S_nf(x)| \\
   &\quad \le \frac{K(b - a)^{n+1}}{(n + 1)!}
   \end{aligned}
   $$
:::

:::solution
**1.** $e = f - S_nf$로 두자. $e$의 값이 $0$인 $(a, b)$의 점이 $n$개 이하라고 하고 어긋남을 끌어낸다. 그 점들을 크기순으로 $z_1 < \cdots < z_m$이라 하면 $0 \le m \le n$이다. 이 점들로 $(a, b)$를 $m + 1$개의 열린구간으로 나누면, [[intermediate-value-theorem|사잇값 정리]]에 의해 $e$는 구간마다 한 부호만 갖는다. $z_i$ 가운데 그 왼쪽과 오른쪽 구간에서 $e$의 부호가 다른 것만 골라 $t - z_i$를 모두 곱한 다항함수를 $q$라 하자(그런 것이 없으면 $q = t^0$). $q$의 차수는 $n$ 이하이고, $q$도 바로 그 점들에서만 부호가 바뀐다. 따라서 $eq$는 $(a, b)$에서 $0$ 이상이거나 $(a, b)$에서 $0$ 이하이고, $z_i$가 아닌 점에서는 $0$이 아니다. 연속이므로 $a$와 $b$에서도 같은 부등호가 성립한다. [[weight-function|가중치 함수와 가중 내적]]의 (2)의 (iii)을 $eq$나 $-eq$에 쓰면 $\langle e, q \rangle_w \ne 0$이다. 그런데 [[orthogonal-polynomials|직교다항식]]의 (5)의 (ii)에 의해 $\langle e, q \rangle_w = 0$이므로 어긋난다.

**2.** 1의 점 가운데 $n + 1$개를 골라 마디의 열 $X$로 삼으면 $S_nf \in \mathcal{P}_n$이 그 마디에서 $f$와 값이 같으므로 $S_nf = P_X f$이다. [[interpolation-error-formula|보간 오차의 식과 꺾은선 보간]]의 (4)에 의해
$$
|f(x) - S_nf(x)| \le \frac{K}{(n + 1)!}\,|\mathsf{w}_X(x)|
$$
이고 $\mathsf{w}_X(x)$의 인수 $n + 1$개는 모두 절댓값이 $b - a$ 이하이다.
:::

:::exercise[양 끝점을 마디로 넣은 네 점 공식]
$(-1, 1)$에서 $w(x) = 1 - x^2$이라 하고, $w$의 최고차계수가 $1$인 직교다항식의 열을 $(p_k)$라 하자.

1. $n \ge 1$이면 $\operatorname{Leg}_n'$이 $p_{n-1}$의 상수배임을 보여라.
2. $w$의 두 점 가우스 구적이 마디 $\pm\frac{1}{\sqrt{5}}$과 무게 $\frac{2}{3}$, $\frac{2}{3}$으로 되어 있다는 것을 써서, 모든 $f \in \mathcal{P}_5$에서 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &\int_{-1}^1 f(x)\,dx \\
   &\quad = \frac{1}{6}\bigl(f(-1) + f(1)\bigr) \\
   &\qquad + \frac{5}{6}f\Bigl(-\frac{1}{\sqrt{5}}\Bigr) \\
   &\qquad + \frac{5}{6}f\Bigl(\frac{1}{\sqrt{5}}\Bigr)
   \end{aligned}
   $$
3. 이 공식은 $\mathcal{P}_7$의 모든 원소에서도 정확한가?
:::

:::solution
**1.** $q$가 영함수이거나 차수가 $n - 1$보다 작은 다항함수라 하자. $x$에서의 값이 $(1 - x^2)q(x)$인 함수는 $\pm 1$에서 $0$이므로 [[integration-by-parts|부분적분]]에 의해
$$
\begin{aligned}
&\langle \operatorname{Leg}_n', q \rangle_w \\
&\quad = -\int_{-1}^1 \operatorname{Leg}_n(x) \\
&\qquad\quad \cdot \bigl((1 - x^2)q(x)\bigr)'\,dx
\end{aligned}
$$
이다. 도함수의 차수는 $n - 1$ 이하이므로 [[legendre-polynomials|르장드르 다항식]]의 (2)에 의해 오른쪽은 $0$이다. $\operatorname{Leg}_n'$의 차수는 $n - 1$이므로 [[orthogonal-polynomials|직교다항식]]의 (2)의 (ii)에 의해 $\operatorname{Leg}_n'$은 $p_{n-1}$의 상수배이다.

$n = 3$이면 $\operatorname{Leg}_3'(x) = \frac{3}{2}(5x^2 - 1)$이고 그 근이 $\pm\frac{1}{\sqrt{5}}$이다.

**2.** $f \in \mathcal{P}_5$이고 $r \in \mathcal{P}_1$을 $-1$과 $1$에서의 $f$의 보간다항식이라 하자. $f - r$은 $-1$과 $1$을 근으로 가지므로 $f(x) - r(x) = (1 - x^2)g(x)$인 $g \in \mathcal{P}_3$이 있다. $y = \frac{1}{\sqrt{5}}$로 쓰자. $g \in \mathcal{P}_3$에서 $w$의 두 점 가우스 구적은 정확하므로
$$
\begin{aligned}
&\int_{-1}^1 f(x)\,dx \\
&\quad = \int_{-1}^1 r(x)\,dx \\
&\qquad + \frac{2}{3}\bigl(g(-y) + g(y)\bigr)
\end{aligned}
$$
이다. $r$은 일차 이하이므로 첫 적분은 $r(-1) + r(1) = f(-1) + f(1)$이고, $r(-y) + r(y) = 2r(0) = f(-1) + f(1)$이다. $1 - y^2 = \frac{4}{5}$에서 $g(\pm y) = \frac{5}{4}(f(\pm y) - r(\pm y))$이므로 둘째 항은
$$
\begin{aligned}
&\frac{5}{6}\bigl(f(-y) + f(y)\bigr) \\
&\quad - \frac{5}{6}\bigl(f(-1) + f(1)\bigr)
\end{aligned}
$$
이다. 더하면 주어진 식이다.

**3.** 아니다. $\mathcal{P}_7$에서 정확한 네 점 공식은 [[gauss-quadrature|가우스 구적]]의 (4)에 의해 네 점 가우스–르장드르 구적뿐이고, 그 마디는 모두 $(-1, 1)$에 든다. 이 공식은 $-1$과 $1$을 마디로 쓰므로 다른 공식이다. 실제로 $t^6$에서 오른쪽은 $\frac{1}{3} + \frac{5}{3} \cdot \frac{1}{125} = \frac{26}{75}$이고 왼쪽은 $\frac{2}{7}$이다.
:::

:::exercise[구적으로 셈한 가중 최소제곱의 계수]
$w$가 $(a, b)$ 위의 가중치 함수이고 $(p_k)$가 최고차계수가 $1$인 직교다항식의 열이며 $n \ge 1$이 정수라 하자. $X$를 $n$점 가우스 구적 $G_n$의 마디의 열이라 하자. $f \in C([a, b], \mathbb{R})$의 가중 최소제곱 근사 $S_{n-1}f$의 계수에 나오는 적분을 모두 $G_n$으로 바꾸어
$$
q = \sum_{k=0}^{n-1} \frac{G_n(fp_k)}{\lVert p_k \rVert_w^2}\,p_k
$$
로 둔다.

1. $q = P_X f$임을 보여라.
2. $(-1, 1)$에서 $w$가 값이 $1$인 상수함수이고 $n = 3$, $f(x) = x^4$일 때 $q$와 $S_2f$를 구하라.
:::

:::solution
**1.** $P_X f \in \mathcal{P}_{n-1}$이므로 [[orthogonal-polynomials|직교다항식]]의 (3)에 의해
$$
P_X f = \sum_{k=0}^{n-1} \frac{\langle P_X f, p_k \rangle_w}{\lVert p_k \rVert_w^2}\,p_k
$$
이다. $k \le n - 1$이면 $(P_X f)\,p_k$의 차수는 $2n - 2$ 이하이므로 [[gauss-quadrature|가우스 구적]]의 (1)에 의해 $\langle P_X f, p_k \rangle_w = G_n((P_X f)\,p_k)$이다. $G_n$은 마디에서의 값만 쓰고 마디에서 $P_X f$와 $f$의 값이 같으므로 이것은 $G_n(fp_k)$이다. 따라서 두 합의 계수가 모두 같다.

**2.** 마디는 $0$과 $\pm\sqrt{3/5}$이다([[gauss-quadrature-examples|가우스–르장드르 구적과 가우스–체비쇼프 구적]]의 (2)). 마디에서 $x^2$의 값은 $0$이거나 $\frac{3}{5}$이므로 $x^4 = \frac{3}{5}x^2$이다. 1과 보간다항식의 유일성에 의해 $q(x) = \frac{3}{5}x^2$이다.

$S_2f$는 [[legendre-polynomials|르장드르 다항식]]의 (5)로 구한다. $\operatorname{Leg}_4$의 식을 $x^4$에 대하여 풀면
$$
x^4 = \frac{8}{35}\operatorname{Leg}_4(x) + \frac{6}{7}x^2 - \frac{3}{35}
$$
이고, $\operatorname{Leg}_4$는 $\mathcal{P}_2$의 모든 원소와 직교한다. 그래서 $g(x) = \frac{6}{7}x^2 - \frac{3}{35}$은 모든 $r \in \mathcal{P}_2$에서 $\langle f - g, r \rangle_w = 0$을 만족한다. $S_2f - g \in \mathcal{P}_2$는 $\mathcal{P}_2$의 모든 원소와, 따라서 자신과도 직교하므로 영함수이다. 곧
$$
S_2f(x) = \frac{6}{7}x^2 - \frac{3}{35}
$$
이다. 적분을 구적으로 바꾸면 $\mathcal{P}_2$에서 가장 가까운 함수가 아니라 보간다항식이 나온다. 차가 생기는 곳은 $G_3(fp_2)$이다. $fp_2$의 차수가 $6$이어서 $G_3$이 정확하지 않다.
:::

:::exercise[코사인의 지수함수의 적분]
$$
I = \int_0^\pi \exp(\cos\theta)\,d\theta
$$
라 하고, $(-1, 1)$에서의 $n$점 가우스–체비쇼프 구적을 $\exp$에 쓴 값을 $G_n$이라 하자.

1. $G_2 = \pi\cosh\bigl(\tfrac{1}{\sqrt{2}}\bigr)$이고 다음이 성립함을 보여라.
   $$
   \frac{\pi}{192e} \le I - G_2 \le \frac{\pi e}{192}
   $$
2. $|I - G_n| \le 10^{-6}\pi$인 가장 작은 $n$을 구하라.
:::

:::solution
[[weight-function|가중치 함수와 가중 내적]]의 (6)에 의해 $w(x) = 1/\sqrt{1 - x^2}$이면 $I = \int_{-1}^1 \exp(x)\,w(x)\,dx$이다. $\exp$의 고계 도함수는 모두 $\exp$이므로 [[error-of-gauss-quadrature|가우스 구적의 오차와 수렴]]의 (1)의 (ii)와 (5)에 의해 $n$마다
$$
I - G_n = \frac{\pi\exp(\xi)}{2^{2n-1}(2n)!}
$$
인 $\xi \in [-1, 1]$이 있다. $e^{-1} \le \exp(\xi) \le e$이다.

**1.** [[gauss-quadrature-examples|가우스–르장드르 구적과 가우스–체비쇼프 구적]]의 (3)에 의해 마디는 $\cos\frac{\pi}{4} = \frac{1}{\sqrt{2}}$과 $\cos\frac{3\pi}{4} = -\frac{1}{\sqrt{2}}$이고 무게는 $\frac{\pi}{2}$이다. 따라서 $G_2 = \frac{\pi}{2}\bigl(\exp(\tfrac{1}{\sqrt{2}}) + \exp(-\tfrac{1}{\sqrt{2}})\bigr) = \pi\cosh\bigl(\tfrac{1}{\sqrt{2}}\bigr)$이다([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]). $2^3 \cdot 4! = 192$이므로 부등식이 나온다.

**2.** $e < 3$이다([[real-power|양수의 실수 거듭제곱]]의 (8)). $n = 4$이면 $2^7 \cdot 8! = 5160960$이므로
$$
0 < I - G_4 < \frac{3\pi}{5160960} < 10^{-6}\pi
$$
이다. $n \le 3$이면 $2^{2n-1}(2n)! \le 2^5 \cdot 6! = 23040$이므로
$$
\begin{aligned}
I - G_n &> \frac{\pi}{3 \cdot 23040} = \frac{\pi}{69120} \\
&> 10^{-6}\pi
\end{aligned}
$$
이다. 따라서 가장 작은 $n$은 $4$이다. $\exp$의 값 네 개로 $10^{-6}\pi$ 안의 어림을 얻는다.
:::
