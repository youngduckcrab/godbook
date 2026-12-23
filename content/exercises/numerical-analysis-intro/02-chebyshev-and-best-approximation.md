---
written_by: Claude
status: reviewed
sources:
  - ref: vaes-numerical-analysis
    loc: "Exercises, notes/mainmatter/chebyshev.typ:176–200 — 문제 '구간에서 작은 삼차식의 구간 밖의 값'에서 쓰는 것과 같은 사실(구간에서 1 이하인 다항식 가운데 구간 밖의 점에서 가장 큰 것은 체비쇼프 다항식)"
  - ref: dionne-numerical-analysis
    loc: "Parametric Curves: Bézier Curves, interpolation_B.tex:1244–1250 — 문제 '증가하는 함수의 번스타인 다항식'의 1과 같은 도함수의 식(출처는 곡선의 조종점의 차로 적는다)"
added: 2026-12-23
---

:::exercise[체비쇼프 다항식의 일차결합으로 적은 사차식]
$[-1, 1]$에서 $f(x) = x^4 + x^3$이라 하자.

1. $t^4 + t^3$을 $\operatorname{Cheb}_0, \dots, \operatorname{Cheb}_4$의 일차결합으로 적어라.
2. $\mathcal{P}_3$에서의 $f$의 최량 근사와 $E_3(f)$를 구하라.
3. $\frac{1}{4} \le E_2(f) \le \frac{3}{8}$임을 보여라.
:::

:::solution
**1.** $\operatorname{Cheb}_4 = 8t^4 - 8t^2 + t^0$, $\operatorname{Cheb}_3 = 4t^3 - 3t$, $\operatorname{Cheb}_2 = 2t^2 - t^0$이므로
$$
\begin{aligned}
t^4 &= \tfrac{1}{8}\operatorname{Cheb}_4 + \tfrac{1}{2}\operatorname{Cheb}_2 + \tfrac{3}{8}\operatorname{Cheb}_0, \\
t^3 &= \tfrac{1}{4}\operatorname{Cheb}_3 + \tfrac{3}{4}\operatorname{Cheb}_1
\end{aligned}
$$
이고, $t^4 + t^3$은 두 식의 합이다.

**2.** $p = t^4 + t^3 - \frac{1}{8}\operatorname{Cheb}_4 = t^3 + t^2 - \frac{1}{8}t^0$으로 두면 $p \in \mathcal{P}_3$이고 $f - p = \frac{1}{8}\operatorname{Cheb}_4$이다. [[chebyshev-polynomials|체비쇼프 다항식]]의 (4)에 의해 이 함수의 고른 노름은 $\frac{1}{8}$이고, 다섯 점 $\cos\frac{j\pi}{4}$($0 \le j \le 4$)에서 $\frac{1}{8}$과 $-\frac{1}{8}$이 번갈아 나온다. 다섯은 $3 + 2$이므로 [[alternation-theorem|교대 정리]]의 (1)에 의해 $p$가 최량 근사이고 $E_3(f) = \frac{1}{8}$이다. 같은 항목의 (2)에 의해 최량 근사는 이것뿐이다.

**3.** $q = p - \frac{1}{4}\operatorname{Cheb}_3 = t^2 + \frac{3}{4}t - \frac{1}{8}t^0$은 $\mathcal{P}_2$의 원소이고 $f - q = \frac{1}{8}\operatorname{Cheb}_4 + \frac{1}{4}\operatorname{Cheb}_3$이다. $[-1, 1]$에서 두 항의 절댓값은 $\frac{1}{8}$과 $\frac{1}{4}$ 이하이므로 $E_2(f) \le \frac{3}{8}$이다.

이제 $r$를 $\mathcal{P}_2$에서의 $f$의 최량 근사라 하자. $-1 \le x \le 1$이면
$$
\frac{f(x) - f(-x)}{2} = x^3
$$
이고, $x$에서의 값이 $\frac{1}{2}(r(x) - r(-x))$인 함수 $u$도 $\mathcal{P}_2$의 원소이다. $x$와 $-x$에서의 오차가 모두 $E_2(f)$ 이하이므로 삼각부등식에 의해 $|x^3 - u(x)| \le E_2(f)$이다. 따라서 $E_2(f)$는 $\mathcal{P}_2$로 $t^3$을 어림하는 최량 근사 오차 이상이고, 그 값은 교대 정리의 (4)에 의해 $2\bigl(\frac{1}{2}\bigr)^3 = \frac{1}{4}$이다.
:::

:::exercise[두 체비쇼프 다항식의 곱]
1. $m \ge n \ge 0$이 정수이면 $2\operatorname{Cheb}_m\operatorname{Cheb}_n = \operatorname{Cheb}_{m+n} + \operatorname{Cheb}_{m-n}$임을 보여라.
2. $n \ge 1$이면 모든 실수 $x$에서 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &\operatorname{Cheb}_n(x)^2 \\
   &\quad - \operatorname{Cheb}_{n-1}(x)\operatorname{Cheb}_{n+1}(x) \\
   &\qquad = 1 - x^2
   \end{aligned}
   $$
3. $\operatorname{Cheb}_4(2) = 97$, $\operatorname{Cheb}_5(2) = 362$를 써서 $\operatorname{Cheb}_6(2)$와 $\operatorname{Cheb}_{10}(2)$를 구하라.
:::

:::solution
**1.** 실수 $\theta$에서 덧셈정리와 빼기의 꼴을 더하면([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1), (2))
$$
\begin{aligned}
&2\cos(m\theta)\cos(n\theta) \\
&\quad = \cos((m + n)\theta) \\
&\qquad + \cos((m - n)\theta)
\end{aligned}
$$
이다. [[chebyshev-polynomials|체비쇼프 다항식]]의 (1)에 의해 이것은 $x = \cos\theta$에서 두 다항함수의 값이 같다는 말이고, $[-1, 1]$의 모든 $x$가 $\cos\theta$ 꼴이다. 무한히 많은 점에서 값이 같은 두 다항함수는 같으므로([[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (7)) 등식이 성립한다.

**2.** 1을 $m = n$으로 쓰면 $\operatorname{Cheb}_n^2 = \frac{1}{2}(\operatorname{Cheb}_{2n} + t^0)$이고, 번호 $n + 1$과 $n - 1$에 쓰면 $\operatorname{Cheb}_{n+1}\operatorname{Cheb}_{n-1} = \frac{1}{2}(\operatorname{Cheb}_{2n} + \operatorname{Cheb}_2)$이다. 빼면 $\frac{1}{2}(1 - \operatorname{Cheb}_2(x)) = \frac{1}{2}(2 - 2x^2) = 1 - x^2$이다.

**3.** 2에서 $n = 5$, $x = 2$로 두면 $362^2 - 97\operatorname{Cheb}_6(2) = -3$이다. $362^2 = 131044$이므로 $\operatorname{Cheb}_6(2) = \frac{131047}{97} = 1351$이다. 1에서 $m = n = 5$로 두면 $\operatorname{Cheb}_{10}(2) = 2 \cdot 131044 - 1 = 262087$이다.
:::

:::exercise[구간에서 작은 삼차식의 구간 밖의 값]
1. $p \in \mathcal{P}_3$이고 $0 \le x \le 1$인 모든 $x$에서 $|p(x)| \le \frac{1}{100}$이면 $|p(2)| \le \frac{99}{100}$임을 보이고, 등호를 이루는 $p$를 하나 구하라.
2. $f : [0, 1] \to \mathbb{R}$이고 $p$, $q \in \mathcal{P}_3$이 $[0, 1]$의 모든 점에서 $f$와 각각 $\frac{1}{200}$ 이하로 차이 난다고 하자. $p(2)$와 $q(2)$는 얼마나 다를 수 있는가?
3. 1에서 $p \in \mathcal{P}_3$을 "$p$가 다항함수"로 바꾸면 $|p(2)|$를 누르는 상수가 없음을 보여라.
:::

:::solution
$[0, 1]$을 $[-1, 1]$로 옮기는 일차함수는 $\psi(x) = 2x - 1$이고 $\psi(2) = 3$이다.

**1.** [[minimality-of-chebyshev-polynomials|체비쇼프 다항식의 극값 성질]]의 (4)의 (ii)에 의해 $|p(2)| \le \frac{1}{100}\operatorname{Cheb}_3(3)$이고, $\operatorname{Cheb}_3(3) = 4 \cdot 27 - 9 = 99$이다. $x$에서의 값이 $\frac{1}{100}\operatorname{Cheb}_3(2x - 1)$인 함수는 가정을 만족하고 $2$에서의 값이 $\frac{99}{100}$이다.

**2.** $[0, 1]$에서 $|p - q| \le \frac{1}{100}$이고 $p - q \in \mathcal{P}_3$이므로 1에 의해 $|p(2) - q(2)| \le \frac{99}{100}$이다. $p$를 $x$에서의 값이 $\frac{1}{200}\operatorname{Cheb}_3(2x - 1)$인 함수, $q = -p$, $f$를 값이 $0$인 상수함수로 잡으면 차가 꼭 $\frac{99}{100}$이다. $f$를 $0.005$ 안에서 맞춘 두 삼차식이 구간 밖의 점에서는 $0.99$까지 다를 수 있다.

**3.** 자연수 $n$에 대하여 $x$에서의 값이 $\frac{1}{100}\operatorname{Cheb}_n(2x - 1)$인 다항함수는 $[0, 1]$에서 절댓값이 $\frac{1}{100}$ 이하이다. $2$에서의 값은 [[chebyshev-polynomials|체비쇼프 다항식]]의 (5)의 (iv)에 의해
$$
\begin{aligned}
\frac{\operatorname{Cheb}_n(3)}{100} &\ge \frac{(3 + \sqrt{8})^n}{200} \\
&\ge \frac{5^n}{200}
\end{aligned}
$$
이고, $n$을 크게 하면 어떤 실수보다도 커진다.
:::

:::exercise[제곱근 함수와 절댓값 함수의 최량 근사 오차]
$[0, 1]$에서 $f(x) = \sqrt{x}$, $[-1, 1]$에서 $g(x) = |x|$라 하자.

1. $0$ 이상인 모든 정수 $n$에서 $E_n(f) = E_{2n}(g) = E_{2n+1}(g)$임을 보여라.
2. $\mathcal{P}_1$에서의 $f$의 최량 근사와 $E_1(f)$를 구하라.
3. $[0, 4]$에서 $\sqrt{x}$의 $\mathcal{P}_1$에서의 최량 근사와 그 오차를 구하라.
:::

:::solution
**1.** $q \in \mathcal{P}_n$이라 하자. $x$에서의 값이 $q(x^2)$인 함수 $\tilde q$는 $\mathcal{P}_{2n}$의 원소이고, $-1 \le x \le 1$이면 $|x| = \sqrt{x^2}$이므로
$$
g(x) - \tilde q(x) = f(x^2) - q(x^2)
$$
이다. $x$가 $[-1, 1]$을 움직이면 $x^2$은 $[0, 1]$의 모든 값을 가지므로 $\lVert g - \tilde q \rVert_\infty = \lVert f - q \rVert_\infty$이다. $q$를 $f$의 최량 근사로 잡으면 $E_{2n}(g) \le E_n(f)$이다.

$g(-x) = g(x)$이므로 [[best-uniform-approximation|고른 노름의 최량 근사]]의 (4)에 의해 $\mathcal{P}_{2n+1}$에서의 $g$의 최량 근사 $p$ 가운데 모든 $x$에서 $p(-x) = p(x)$인 것이 있다. $p(-x)$에서는 홀수 차수의 항의 부호가 바뀌므로 $p$의 홀수 차수의 계수는 모두 $0$이고, $p$는 어떤 $q \in \mathcal{P}_n$에 대하여 $\tilde q$ 꼴이다. 그러면 $E_n(f) \le \lVert f - q \rVert_\infty = \lVert g - p \rVert_\infty = E_{2n+1}(g)$이다. $E_{2n+1}(g) \le E_{2n}(g)$이므로(같은 항목의 (2)의 (i)) 세 수가 같다.

**2.** $n = 1$이면 1과 [[uniform-approximation-examples|최량 근사와 르베그 상수의 예]]의 (1)에 의해 $E_1(f) = E_2(g) = \frac{1}{8}$이다. $\mathcal{P}_2$에서의 $g$의 최량 근사는 $t^2 + \frac{1}{8}t^0$이고 이것은 $q = t + \frac{1}{8}t^0$에 대한 $\tilde q$이다. 1의 등식에 의해 $\lVert f - q \rVert_\infty = \frac{1}{8}$이므로 $q$가 최량 근사이고, 최량 근사는 하나뿐이다([[alternation-theorem|교대 정리]]의 (2)). 실제로 $\sqrt{x} - x - \frac{1}{8}$은 $0$, $\frac{1}{4}$, $1$에서 $-\frac{1}{8}$, $\frac{1}{8}$, $-\frac{1}{8}$이다.

**3.** $[0, 1]$의 $y$에서 $\sqrt{4y} = 2\sqrt{y}$이다. 고른 노름의 최량 근사의 (5)와 (2)의 (iii)에 의해 오차는 $2 \cdot \frac{1}{8} = \frac{1}{4}$이다. $2\sqrt{y}$의 최량 근사는 $2y + \frac{1}{4}$이고 $y = \frac{x}{4}$를 넣으면 답은 $\frac{1}{2}t + \frac{1}{4}t^0$이다.
:::

:::exercise[나눈 차로 재는 최량 근사 오차의 아래쪽 어림]
$a < b$이고 $f : [a, b] \to \mathbb{R}$가 연속함수이며 $n \ge 0$이 정수라 하자. $X = (x_0, \dots, x_{n+1})$은 $[a, b]$의 원소로 된 마디의 열이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &|f[x_0, \dots, x_{n+1}]| \\
   &\quad \le E_n(f)\sum_{j=0}^{n+1} \frac{1}{|\mathsf{w}_X'(x_j)|}
   \end{aligned}
   $$
2. $[0, 3]$에서 $f(x) = \dfrac{1}{1 + x}$이라 하자. 마디 $0$, $1$, $3$으로 $E_1(f)$를 아래에서 누르고, 그 값이 $E_1(f)$와 같음을 보여라.
3. 1의 부등식은 $f$의 값 $n + 2$개만으로 $E_n(f)$를 아래에서 누른다. 유한 개의 값만으로 $E_n(f)$를 위에서 누를 수는 없음을 보여라.
:::

:::solution
**1.** $p$를 $\mathcal{P}_n$에서의 $f$의 최량 근사라 하자([[best-uniform-approximation|고른 노름의 최량 근사]]의 (1)). [[divided-differences|나눈 차와 뉴턴 꼴]]의 (6)에 의해 $p[x_0, \dots, x_{n+1}] = 0$이고, 나눈 차는 함수에 대하여 선형이므로 $f$의 나눈 차는 $f - p$의 나눈 차와 같다. 그 항목의 (1)에 의해
$$
f[x_0, \dots, x_{n+1}] = \sum_{j=0}^{n+1} \frac{f(x_j) - p(x_j)}{\mathsf{w}_X'(x_j)}
$$
이고, 분자의 절댓값은 모두 $E_n(f)$ 이하이다.

**2.** $\mathsf{w}_X(x) = x(x - 1)(x - 3)$이므로 $\mathsf{w}_X'(0) = 3$, $\mathsf{w}_X'(1) = -2$, $\mathsf{w}_X'(3) = 6$이다. 값은 $1$, $\frac{1}{2}$, $\frac{1}{4}$이므로
$$
\begin{gathered}
f[0, 1, 3] = \frac{1}{3} - \frac{1}{4} + \frac{1}{24} = \frac{1}{8}, \\
\frac{1}{3} + \frac{1}{2} + \frac{1}{6} = 1
\end{gathered}
$$
이다. 1에 의해 $E_1(f) \ge \frac{1}{8}$이다.

$f''(x) = 2(1 + x)^{-3} > 0$이므로 [[uniform-approximation-examples|최량 근사와 르베그 상수의 예]]의 (2)를 쓴다. $\alpha = \frac{1/4 - 1}{3} = -\frac{1}{4}$이고 $-(1 + c)^{-2} = -\frac{1}{4}$에서 $c = 1$이다. 따라서
$$
\begin{aligned}
E_1(f) &= \frac{1}{2}\Bigl(-\frac{1}{4}\Bigr) + \frac{1}{2}\Bigl(1 - \frac{1}{2}\Bigr) \\
&= \frac{1}{8}
\end{aligned}
$$
이다. 교대점이 꼭 $0$, $1$, $3$이어서 아래쪽 어림이 참값과 같았다.

**3.** $[a, b]$의 점 $y_1, \dots, y_m$이 주어졌다고 하자. $\mathsf{v} = (t - y_1)^2 \cdots (t - y_m)^2$으로 두고 자연수 $M$에 대하여 $f_M$을 $M\mathsf{v}\,t^{n+1}$의 $[a, b]$로의 제한이라 하자. $f_M$은 $y_1, \dots, y_m$에서 모두 $0$이다. $f_1$은 차수가 $n + 1$보다 큰 다항함수의 제한이므로 $\mathcal{P}_n$의 원소의 제한이 아니고, 고른 노름의 최량 근사의 (2)의 (ii)에 의해 $E_n(f_1) > 0$이다. (2)의 (iii)에 의해 $E_n(f_M) = M E_n(f_1)$은 얼마든지 커진다. 값이 모두 같아도 오차가 이렇게 다르므로 그 값들로 위쪽 어림을 얻을 수 없다.
:::

:::exercise[증가하는 함수의 번스타인 다항식]
$f : [0, 1] \to \mathbb{R}$이고 $n$이 자연수라 하자. $0 \le k \le n - 1$에 대하여 $b_k(x) = C(n - 1, k)\,x^k(1 - x)^{n-1-k}$로 두자.

1. 모든 실수 $x$에서 다음을 보여라.
   $$
   \begin{aligned}
   &(\operatorname{Bern}_n f)'(x) \\
   &\quad = n\sum_{k=0}^{n-1} b_k(x) \\
   &\qquad \cdot \Bigl(f\bigl(\tfrac{k+1}{n}\bigr) - f\bigl(\tfrac{k}{n}\bigr)\Bigr)
   \end{aligned}
   $$
2. $f$가 단조증가이면 $\operatorname{Bern}_n f$도 $[0, 1]$에서 단조증가임을 보여라.
3. $L$이 $f$의 립시츠 상수이면 $L$은 $[0, 1]$로 제한한 $\operatorname{Bern}_n f$의 립시츠 상수이기도 함을 보여라.
4. 어떤 $n$에서 $\operatorname{Bern}_n f$가 $[0, 1]$에서 단조증가이면 $f$도 단조증가인가?
:::

:::solution
**1.** $\operatorname{Bern}_n f(x)$의 $k$번째 항을 미분하면 $f(\frac{k}{n})$에
$$
\begin{aligned}
&k\,C(n, k)\,x^{k-1}(1 - x)^{n-k} \\
&\quad - (n - k)\,C(n, k)\,x^k(1 - x)^{n-k-1}
\end{aligned}
$$
을 곱한 것이다. $k = 0$이면 첫째 항이, $k = n$이면 둘째 항이 없다. $k \ge 1$이면 $k\,C(n, k) = n\,C(n - 1, k - 1)$이고, $k \le n - 1$이면 $(n - k)\,C(n, k) = n\,C(n - 1, k)$이다. 따라서
$$
\begin{aligned}
&(\operatorname{Bern}_n f)'(x) \\
&\quad = n\sum_{k=1}^{n} f\bigl(\tfrac{k}{n}\bigr)b_{k-1}(x) \\
&\qquad - n\sum_{k=0}^{n-1} f\bigl(\tfrac{k}{n}\bigr)b_k(x)
\end{aligned}
$$
이고, 첫째 합의 번호를 하나 당기면 주어진 식이다. $n = 1$이면 $b_0 = 1$이고 식은 $f(1) - f(0)$이다.

**2.** $0 \le x \le 1$이면 $b_k(x) \ge 0$이고, $f$가 단조증가이면 1의 괄호 안의 차가 모두 $0$ 이상이다. 그러므로 $[0, 1]$에서 도함수가 $0$ 이상이고 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 단조증가이다.

**3.** 이항정리에 의해 $\sum_{k=0}^{n-1} b_k(x) = (x + (1 - x))^{n-1} = 1$이다. 1의 괄호 안의 차의 절댓값은 $\frac{L}{n}$ 이하이므로 $0 \le x \le 1$이면
$$
\begin{aligned}
|(\operatorname{Bern}_n f)'(x)| &\le n \cdot \frac{L}{n}\sum_{k=0}^{n-1} b_k(x) \\
&= L
\end{aligned}
$$
이다. [[mean-value-theorem|평균값 정리]]에 의해 $L$은 $[0, 1]$에서 $\operatorname{Bern}_n f$의 립시츠 상수이다.

**4.** 아니다. $\operatorname{Bern}_n f$는 $n + 1$개의 점 $\frac{k}{n}$에서의 값만 쓴다. $f(x) = x + 4x(1 - x)$이면 $f(0) = 0$, $f(1) = 1$이므로 $\operatorname{Bern}_1 f = t$는 단조증가이지만 $f\bigl(\frac{1}{2}\bigr) = \frac{3}{2} > 1 = f(1)$이다.
:::

:::exercise[가운데 점과 대칭인 두 점의 르베그 상수]
$0 < c \le 1$이고 $X = (-c, 0, c)$라 하자. $[-1, 1]$에서의 $X$의 르베그 상수를 생각한다.

1. $\operatorname{Leb}(X)$가 두 수 $\frac{5}{4}$와 $\frac{2}{c^2} - 1$ 가운데 작지 않은 쪽임을 보여라.
2. $\operatorname{Leb}(X)$가 가장 작은 $c$를 모두 구하라.
3. $c = \frac{9}{10}$으로 이차 보간을 하면, $[-1, 1]$ 위의 모든 연속함수 $f$에서 $\lVert f - P_X f \rVert_\infty \le \kappa E_2(f)$라고 말할 수 있는 상수 $\kappa$를 하나 구하라. $c = \frac{1}{2}$일 때와 견주어라.
:::

:::solution
**1.** 라그랑주 다항함수의 값은
$$
\begin{gathered}
\ell_0(x) = \frac{x(x - c)}{2c^2}, \quad \ell_1(x) = 1 - \frac{x^2}{c^2}, \\
\ell_2(x) = \frac{x(x + c)}{2c^2}
\end{gathered}
$$
이다. $|x| \le c$이면 $|x - c| + |x + c| = 2c$이고 $\ell_1(x) \ge 0$이므로 절댓값의 합은 $u = |x|/c$로 적어 $1 + u - u^2$이다. $0 \le u \le 1$에서 이 값은 $\frac{5}{4} - (u - \frac{1}{2})^2$이므로 최댓값은 $u = \frac{1}{2}$에서의 $\frac{5}{4}$이다.

$c \le |x| \le 1$이면 $|x - c| + |x + c| = 2|x|$이고 $\ell_1(x) \le 0$이므로 절댓값의 합은 $\frac{x^2}{c^2} + \frac{x^2}{c^2} - 1$이고, 최댓값은 $|x| = 1$에서의 $\frac{2}{c^2} - 1$이다. 두 최댓값 가운데 작지 않은 쪽이 $\operatorname{Leb}(X)$이다.

**2.** 1에 의해 언제나 $\operatorname{Leb}(X) \ge \frac{5}{4}$이고, 등호는 정확히 $\frac{2}{c^2} - 1 \le \frac{5}{4}$, 곧 $c^2 \ge \frac{8}{9}$일 때 성립한다. 가장 작은 값은 $\frac{5}{4}$이고 그런 $c$는 $\frac{2\sqrt{2}}{3} \le c \le 1$인 모든 $c$이다.

**3.** [[lebesgue-constant|르베그 상수]]의 (2)의 (i)에 의해 $\kappa = 1 + \operatorname{Leb}(X)$로 둘 수 있다. $\frac{81}{100} < \frac{8}{9}$이므로 $c = \frac{9}{10}$이면
$$
\kappa = \frac{2}{c^2} = \frac{200}{81}
$$
이고 약 $2.47$이다. $c = \frac{1}{2}$이면 같은 식으로 $\kappa = 8$이다. 가운데로 몰린 세 점을 쓰면 $[-1, 1]$의 끝 쪽에서 보장이 나빠진다.
:::

:::exercise[체비쇼프 마디의 보간과 최량 근사의 비]
$n \ge 0$이 정수이고 $f : [a, b] \to \mathbb{R}$가 $n + 1$번 미분가능하며, $0 < \mu \le K$인 실수 $\mu$, $K$가 $[a, b]$의 모든 $x$에서 $\mu \le |f^{(n+1)}(x)| \le K$를 만족한다고 하자. $X$는 $[a, b]$의 $n + 1$개의 체비쇼프 마디의 열이다.

1. $\lVert f - P_X f \rVert_\infty \le \dfrac{K}{\mu}\,E_n(f)$임을 보여라.
2. $[0, 1]$에서 $f = \exp$라 하자. $\mathcal{P}_4$의 어떤 원소로도 고른 노름의 오차를 $10^{-6}$ 이하로 할 수 없고, 체비쇼프 마디 일곱 개에서의 보간다항식의 오차는 $10^{-7}$보다 작음을 보여라.
:::

:::solution
**1.** [[interpolation-error-formula|보간 오차의 식과 꺾은선 보간]]의 (4)와 [[minimality-of-chebyshev-polynomials|체비쇼프 다항식의 극값 성질]]의 (3)의 (i)에 의해
$$
\begin{aligned}
&\lVert f - P_X f \rVert_\infty \\
&\quad \le \frac{K}{(n + 1)!} \cdot 2\Bigl(\frac{b - a}{4}\Bigr)^{n+1}
\end{aligned}
$$
이다. [[uniform-approximation-examples|최량 근사와 르베그 상수의 예]]의 (3)의 아래쪽 어림에 의해
$$
\frac{2}{(n + 1)!}\Bigl(\frac{b - a}{4}\Bigr)^{n+1} \le \frac{E_n(f)}{\mu}
$$
이므로 두 식을 이으면 된다.

**2.** $[0, 1]$에서 $1 \le \exp(x) \le e < 3$이고 모든 고계 도함수가 $\exp$이므로 $\mu = 1$, $K = 3$으로 둘 수 있다. $n = 4$이면 같은 항목의 (3)에 의해
$$
E_4(f) \ge \frac{2}{5! \cdot 4^5} = \frac{1}{61440} > 10^{-6}
$$
이다. $n = 6$이면 1의 증명의 첫 부등식에 의해
$$
\begin{aligned}
\lVert f - P_X f \rVert_\infty &\le \frac{6}{7! \cdot 4^7} \\
&= \frac{1}{13762560} < 10^{-7}
\end{aligned}
$$
이다.
:::
