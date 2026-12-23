---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "4.10절 Dirichlet problem in the circle and the Poisson kernel, 4.10.4소절 Exercises, 연습문제 4.10.9 a) (p.272) — 문제 '두 원판에서 경계값이 다항식인 해'와 같은 종류(원 위에서 다항식으로 주어진 경계값의 해를 좌표의 다항식으로 구하기)"
  - ref: trench-differential-equations-bvp
    loc: "Laplace's Equation in Polar Coordinates 절, Exercise 12.4.1, book/chapters/12/12.4.tex:312–319 — 문제 '두 동심원 사이에서 한쪽 값이 일차함수인 문제'와 같은 종류(두 동심원 사이에서 한쪽 원의 값이 0 이고 다른 쪽이 각의 함수인 문제)"
added: 2026-12-23
---

:::exercise[두 원판에서 경계값이 다항식인 해]
다음 디리클레 문제의 해를 좌표의 다항식으로 구하고, 닫힌 원판에서의 최댓값과 최솟값을 구하라.

1. $C((1, 0), 2)$에서 경계값이 $\varphi(y) = y_1^2$인 문제
2. $C((0, 0), 2)$에서 경계값이 $\varphi(y) = y_1^2y_2$인 문제
:::

:::solution
**1.** 원의 점은 $y = (1 + 2\cos t,\ 2\sin t)$이므로 배각 공식([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3))에 의해
$$
\begin{aligned}
\tilde{\varphi}(t) &= (1 + 2\cos t)^2 \\
&= 1 + 4\cos t + 4(\cos t)^2 \\
&= 3 + 4\cos t + 2\cos(2t)
\end{aligned}
$$
이다. [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 (3)을 $p = (1, 0)$, $R = 2$, $a_0 = 6$, $a_1 = 4$, $a_2 = 2$로 쓰면
$$
\begin{aligned}
u(x) &= 3 + \tfrac{4}{2}(x_1 - 1) \\
&\quad + \tfrac{2}{4}\bigl((x_1 - 1)^2 - x_2^2\bigr) \\
&= \tfrac{3}{2} + x_1 + \tfrac{1}{2}(x_1^2 - x_2^2)
\end{aligned}
$$
이다. [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (3)의 (i)에 의해 최댓값과 최솟값은 원 위에서 나온다. 원 위에서 $y_1$은 $-1$부터 $3$까지의 값을 가지므로 $y_1^2$의 최댓값은 $9$, 최솟값은 $0$이다.

**2.** 원의 점은 $y = (2\cos t, 2\sin t)$이고, 3배각 공식(삼각함수의 덧셈정리의 (4))에 의해
$$
\begin{aligned}
\tilde{\varphi}(t) &= 8(\cos t)^2\sin t \\
&= 8\sin t - 8(\sin t)^3 \\
&= 2\sin t + 2\sin(3t)
\end{aligned}
$$
이다. $\operatorname{hs}_3(x) = 3x_1^2x_2 - x_2^3$이므로 푸리에 급수와 원판의 디리클레 문제의 (3)에 의해
$$
\begin{aligned}
u(x) &= \tfrac{2}{2}\operatorname{hs}_1(x) + \tfrac{2}{8}\operatorname{hs}_3(x) \\
&= x_2 + \tfrac{1}{4}(3x_1^2x_2 - x_2^3)
\end{aligned}
$$
이다. 최댓값과 최솟값은 다시 원 위에서 나온다. $s = \sin t$로 쓰면 원 위의 값은 $8(s - s^3)$이고 $-1 \le s \le 1$이다. 도함수 $8(1 - 3s^2)$이 $0$인 $s = \pm\frac{1}{\sqrt{3}}$에서의 값은 $\pm\frac{16}{3\sqrt{3}}$이고 $s = \pm 1$에서의 값은 $0$이다. 따라서 최댓값은 $\frac{16}{3\sqrt{3}}$, 최솟값은 $-\frac{16}{3\sqrt{3}}$이다.
:::

:::exercise[두 동심원 사이에서 한쪽 값이 일차함수인 문제]
$K = \{x \in \mathbb{R}^2 : 1 \le \lVert x \rVert \le 2\}$라 하자.

1. $x$에서의 값이 $x_1\lVert x \rVert^{-2}$인 함수가 $\mathbb{R}^2 - \{(0, 0)\}$ 위의 조화함수임을 보여라.
2. $K$에서 경계값이 $\lVert y \rVert = 1$이면 $0$, $\lVert y \rVert = 2$이면 $y_1$인 디리클레 문제의 해를 모두 구하라.
3. 2에서 안쪽 원의 값 $0$을 $1$로 바꾸면 해는 무엇인가?
:::

:::solution
**1.** $\ln\lVert x \rVert$은 $\mathbb{R}^2 - \{(0, 0)\}$ 위의 조화함수이고 그 그래디언트는 $\lVert x \rVert^{-2}x$이다([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)). 그러므로 $x_1\lVert x \rVert^{-2}$은 $\ln\lVert x \rVert$의 $x_1$에 대한 편도함수이고, [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (4)의 (ii)에 의해 조화함수이다.

**2.** 실수 $\alpha$, $\beta$에 대하여
$$
u(x) = \alpha x_1 + \beta\,\frac{x_1}{\lVert x \rVert^2}
$$
로 두면 1과 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 (4)에 의해 $u$는 $\mathbb{R}^2 - \{(0, 0)\}$에서 조화이다. $\lVert x \rVert = 1$에서의 값은 $(\alpha + \beta)x_1$, $\lVert x \rVert = 2$에서의 값은 $(\alpha + \frac{\beta}{4})x_1$이다. $\alpha + \beta = 0$, $\alpha + \frac{\beta}{4} = 1$을 풀면 $\alpha = \frac{4}{3}$, $\beta = -\frac{4}{3}$이므로
$$
u(x) = \frac{4}{3}\,x_1\Bigl(1 - \frac{1}{\lVert x \rVert^2}\Bigr)
$$
이 해이다. [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)에 의해 다른 해는 없다.

**3.** [[removable-singularity-of-harmonic-functions|조화함수의 제거가능 특이점]]의 (4)를 $r_1 = 1$, $r_2 = 2$, $a = 1$, $b = 0$으로 쓰면, 안쪽 원에서 $1$, 바깥쪽 원에서 $0$인 해는 $1 - \frac{\ln\lVert x \rVert}{\ln 2}$이다. 이것을 2의 해에 더한
$$
\begin{aligned}
&\frac{4}{3}\,x_1\Bigl(1 - \frac{1}{\lVert x \rVert^2}\Bigr) \\
&\quad + 1 - \frac{\ln\lVert x \rVert}{\ln 2}
\end{aligned}
$$
은 경계값이 맞는 조화함수이고, 다시 최대 원리의 (4)에 의해 하나뿐인 해이다.
:::

:::exercise[반원판의 디리클레 문제를 원판으로 옮기기]
$K = \{x \in \mathbb{R}^2 : \lVert x \rVert \le 1,\ x_2 \ge 0\}$이라 하고 $x^* = (x_1, -x_2)$로 쓴다.

1. $\varphi : \partial K \to \mathbb{R}$가 연속이고 $x_2 = 0$인 $\partial K$의 모든 점에서 $\varphi = 0$이면, $K$에서 경계값이 $\varphi$인 디리클레 문제의 해가 정확히 하나 있음을 보여라.
2. $\varphi$가 $x_2 = 0$인 점에서 $0$이고 $\lVert y \rVert = 1$, $y_2 > 0$인 점에서 $4y_1^2y_2$일 때 해를 구하라.
:::

:::solution
$K$의 내부는 $\lVert x \rVert < 1$, $x_2 > 0$인 점 전체이고, $\partial K$는 위쪽 반원과 지름의 합집합이다.

**1.** 많아야 하나라는 것은 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)이다. 하나 있음을 보이자.

단위원의 점 $y$에서 $y_2 \ge 0$이면 $\psi(y) = \varphi(y)$, $y_2 < 0$이면 $\psi(y) = -\varphi(y^*)$로 정한다. $y_2 = 0$인 두 점 $(1, 0)$, $(-1, 0)$에서 $\varphi = 0$이므로 $\psi$는 연속이고, 단위원의 모든 점에서 $\psi(y^*) = -\psi(y)$이다. [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (2)에 의해 $C((0, 0), 1)$에서 경계값이 $\psi$인 해 $u$가 있다.

$w(x) = -u(x^*)$라 하자. $x$를 $x^*$로 보내는 사상은 직교행렬이 주는 사상이므로 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)에 의해 $w$는 안에서 조화이다. $w$는 닫힌 원판에서 연속이고, 단위원에서 $w(y) = -\psi(y^*) = \psi(y)$이다. 해가 하나뿐이므로 $w = u$이다. 곧 $u(x^*) = -u(x)$이고, $x_2 = 0$이면 $x^* = x$이므로 $u(x) = 0$이다. 그러므로 $u$를 $K$로 제한한 함수는 연속이고 내부에서 조화이며 경계값이 $\varphi$이다.

**2.** 1의 $\psi$는 단위원의 모든 점에서 $4y_1^2y_2$이다. $y = (\cos t, \sin t)$이면 3배각 공식([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (4))에 의해
$$
\begin{aligned}
4(\cos t)^2\sin t &= 4\sin t - 4(\sin t)^3 \\
&= \sin t + \sin(3t)
\end{aligned}
$$
이므로, [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 (3)에 의해
$$
\begin{aligned}
u(x) &= \operatorname{hs}_1(x) + \operatorname{hs}_3(x) \\
&= x_2 + 3x_1^2x_2 - x_2^3
\end{aligned}
$$
이다. 이 식은 $x_2 = 0$에서 $0$이다.
:::

:::exercise[정사각형에서 라플라시안이 −1 인 함수의 가운데 값]
$K = \{x \in \mathbb{R}^2 : |x_1| \le 1,\ |x_2| \le 1\}$이고 $u : K \to \mathbb{R}$는 연속이며, $\operatorname{Int} K$에서 두 번 연속미분가능하고 $\operatorname{lap} u = -1$이며 $\partial K$에서 $u = 0$이라 하자.

1. $\frac{1}{4} \le u(0, 0) \le \frac{1}{2}$임을 보여라.
2. 조화다항식 $\operatorname{hc}_4$를 써서 $\frac{23}{80} \le u(0, 0) \le \frac{3}{10}$임을 보여라.
:::

:::solution
$c$가 실수일 때 $K$에서
$$
h_c(x) = u(x) + \frac{\lVert x \rVert^2}{4} + c\operatorname{hc}_4(x)
$$
라 하자. $\operatorname{lap}\lVert x \rVert^2 = 4$이고 $\operatorname{hc}_4$는 조화함수이므로([[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 (2)) $h_c$는 $K$에서 연속이고 $\operatorname{Int} K$에서 조화이다. 또 $h_c(0, 0) = u(0, 0)$이다. [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (3)의 (i)에 의해 $u(0, 0)$은 $\partial K$에서 $h_c$의 최솟값과 최댓값 사이에 있다.

재귀식으로 셈하면 $\operatorname{hc}_4(x) = x_1^4 - 6x_1^2x_2^2 + x_2^4$이다. $\partial K$의 점은 한 좌표가 $1$이나 $-1$이다. 다른 좌표를 $s$라 하고 $\sigma = s^2$으로 두면 $0 \le \sigma \le 1$이고, $\lVert x \rVert^2$과 $\operatorname{hc}_4$는 두 좌표를 맞바꾸거나 부호를 바꾸어도 값이 같으므로 네 변 모두에서
$$
\begin{aligned}
h_c(x) &= \frac{1 + \sigma}{4} \\
&\quad + c(1 - 6\sigma + \sigma^2)
\end{aligned}
$$
이다.

**1.** $c = 0$이면 $\partial K$에서의 값은 $\frac{1 + \sigma}{4}$이고 $\frac{1}{4}$과 $\frac{1}{2}$ 사이에 있다.

**2.** $c = \frac{1}{20}$이면 $\partial K$에서의 값은
$$
\begin{aligned}
&\frac{5 + 5\sigma + 1 - 6\sigma + \sigma^2}{20} \\
&\quad = \frac{6 - \sigma(1 - \sigma)}{20}
\end{aligned}
$$
이다. $0 \le \sigma(1 - \sigma) \le \frac{1}{4}$이므로 이 값은 $\frac{1}{20} \cdot \frac{23}{4} = \frac{23}{80}$과 $\frac{6}{20} = \frac{3}{10}$ 사이에 있다.
:::

:::exercise[0 이상인 조화함수의 기울기]
$p \in \mathbb{R}^2$이고 $R$는 양수이며 $u$는 $B(p, R)$ 위의 $0$ 이상인 조화함수라 하자.

1. $\lVert \operatorname{grad} u(p) \rVert \le \dfrac{2u(p)}{R}$임을 보여라.
2. 1에서 $u(p) = 1$이고 등호가 성립하는 $u$를 하나 찾아라.
3. $p = (0, 0)$, $R = 1$, $u(0, 0) = 1$이라 하자. $\lVert x \rVert = \rho < 1$이면
   $$
   \lVert \operatorname{grad} u(x) \rVert \le \frac{2(1 + \rho)}{(1 - \rho)^2}
   $$
   임을 보여라.
:::

:::solution
**1.** $0 < r < R$라 하자. $u$는 $C(p, r)$에서 연속이고 $B(p, r)$에서 조화이므로, 반지름을 $r$로 둔 [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (6)을 쓸 수 있다. $\tilde{\varphi}(\alpha) = u(p_1 + r\cos\alpha,\ p_2 + r\sin\alpha)$이고 $a = \operatorname{grad} u(p)$라 하면
$$
\begin{aligned}
\lVert a \rVert^2 &= a_1\partial_1u(p) + a_2\partial_2u(p) \\
&= \frac{1}{\pi r}\int_{-\pi}^{\pi}\tilde{\varphi}(\alpha) \\
&\qquad \cdot (a_1\cos\alpha + a_2\sin\alpha)\,d\alpha
\end{aligned}
$$
이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $a_1\cos\alpha + a_2\sin\alpha \le \lVert a \rVert$이고 $\tilde{\varphi} \ge 0$이므로
$$
\begin{aligned}
\lVert a \rVert^2 &\le \frac{\lVert a \rVert}{\pi r}\int_{-\pi}^{\pi}\tilde{\varphi}(\alpha)\,d\alpha \\
&= \frac{2u(p)}{r}\,\lVert a \rVert
\end{aligned}
$$
이다. 마지막 등식은 (6)의 첫 식이다. $a = 0$이면 보일 것이 없고, 아니면 $\lVert a \rVert$로 나누어 $\lVert a \rVert \le 2u(p)/r$를 얻는다. $R$보다 작은 모든 $r$에서 성립하므로 $r$를 $R$로 보내면 된다.

**2.** $y = (p_1 + R, p_2)$로 두고
$$
u(x) = \frac{R^2 - \lVert x - p \rVert^2}{\lVert x - y \rVert^2}
$$
이라 하자. [[poisson-kernel|원판의 푸아송 핵]]의 (6)에 의해 $u$는 $B(p, R)$에서 조화이고 $\partial_1u(p) = 2/R$, $\partial_2u(p) = 0$이다. $B(p, R)$에서 $u > 0$이고 $u(p) = 1$이므로 등호가 성립한다.

**3.** $\lVert x \rVert = \rho$이면 $B(x, 1 - \rho) \subseteq B((0, 0), 1)$이므로 1에 의해 $\lVert \operatorname{grad} u(x) \rVert \le \frac{2u(x)}{1 - \rho}$이다. [[harnack-inequality|하르나크 부등식]]의 (1)에 의해 $u(x) \le \frac{1 + \rho}{1 - \rho}$이므로 둘을 곱하면 된다.
:::

:::exercise[자라는 빠르기로 정해지는 조화함수]
$u$는 $\mathbb{R}^2$ 위의 조화함수이다.

1. $A$가 $0$ 이상인 실수이고 모든 $x$에서 $u(x) \le A\sqrt{1 + \lVert x \rVert}$이면 $u$는 상수함수임을 보여라.
2. 모든 $x$에서 $|u(x)| \le \lVert x \rVert^2$인 $u$를 모두 구하라.
:::

:::solution
**1.** $\sqrt{1 + \lVert x \rVert} \le 1 + \lVert x \rVert$이므로 [[liouville-theorem-for-harmonic-functions|조화함수의 리우빌 정리]]의 (2)를 $m = 1$로 쓰면 $u(x) = \alpha + a_1x_1 + b_1x_2$이다. $N = a_1^2 + b_1^2$이라 하고 $s > 0$일 때 $x = s(a_1, b_1)$을 넣으면
$$
\alpha + sN \le A\sqrt{1 + s\sqrt{N}}
$$
이다. 양변을 $s$로 나누고 $s$를 한없이 크게 하면 왼쪽은 $N$으로, 오른쪽은 $0$으로 가므로 $N \le 0$이다. 따라서 $a_1 = b_1 = 0$이고 $u = \alpha$이다.

**2.** $\lVert x \rVert^2 \le (1 + \lVert x \rVert)^2$이므로 리우빌 정리의 (2)를 $m = 2$로 쓰면
$$
\begin{aligned}
u(x) &= \alpha + a_1x_1 + b_1x_2 \\
&\quad + a_2\operatorname{hc}_2(x) + b_2\operatorname{hs}_2(x)
\end{aligned}
$$
이다. $|u(0, 0)| \le 0$이므로 $\alpha = 0$이다. $N = a_1^2 + b_1^2$이고 $k = a_2\operatorname{hc}_2(a_1, b_1) + b_2\operatorname{hs}_2(a_1, b_1)$이라 하자. $s > 0$이고 $x = s(a_1, b_1)$이면 $u(x) = sN + s^2k$이고 $\lVert x \rVert^2 = s^2N$이므로 $N \le s(N - k)$이다. $s$를 $0$으로 보내면 $N \le 0$이고, $a_1 = b_1 = 0$이다.

이제 $u = a_2\operatorname{hc}_2 + b_2\operatorname{hs}_2$이고, [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 (2)에 의해
$$
\begin{aligned}
&u(r\cos\theta, r\sin\theta) \\
&\quad = r^2\bigl(a_2\cos(2\theta) + b_2\sin(2\theta)\bigr)
\end{aligned}
$$
이다. $a_2^2 + b_2^2 \le 1$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $|u(x)| \le \lVert x \rVert^2$이다. 거꾸로 $c = \sqrt{a_2^2 + b_2^2} > 0$이면 $(\cos(2\theta), \sin(2\theta)) = c^{-1}(a_2, b_2)$인 $\theta$가 있고([[circle-curve|원 곡선]]의 (1)의 (iii)), $r = 1$일 때 이 방향의 값은 $c$이므로 가정에서 $c \le 1$이다. 그러므로 구하는 함수는 정확히
$$
u(x) = a(x_1^2 - x_2^2) + 2bx_1x_2
$$
이고 $a$, $b$는 $a^2 + b^2 \le 1$인 실수이다.
:::

:::exercise[원 위의 평균은 모두 맞지만 원점까지 넓혀지지 않는 함수]
$w : \mathbb{R}^2 \to \mathbb{R}$를 $x \ne (0, 0)$이면 $w(x) = x_1\lVert x \rVert^{-2}$, $w(0, 0) = 0$으로 정한다.

1. $\mathbb{R}^2$의 모든 점 $a = (a_1, a_2)$에 대하여 양수 $\varepsilon_a$가 있어, $0 < r < \varepsilon_a$인 모든 $r$에서 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   w(a) &= \frac{1}{2\pi}\int_{-\pi}^{\pi} w(a_1 + r\cos t, \\
   &\qquad\qquad a_2 + r\sin t)\,dt
   \end{aligned}
   $$
2. $w$는 $\mathbb{R}^2$ 위의 조화함수가 아니다. [[converse-of-mean-value-property|평균값 성질의 역]]의 (2)에 어긋나지 않는 까닭은 무엇인가?
3. $w$를 $\mathbb{R}^2 - \{(0, 0)\}$으로 제한한 함수가 [[removable-singularity-of-harmonic-functions|조화함수의 제거가능 특이점]]의 (1)의 가정을 $p = (0, 0)$에서 만족하지 않음을 직접 보여라.
:::

:::solution
**1.** $\ln\lVert x \rVert$은 $\mathbb{R}^2 - \{(0, 0)\}$에서 조화이고 $w$는 거기에서 그 $x_1$에 대한 편도함수이므로([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)), [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (4)의 (ii)에 의해 $w$는 $\mathbb{R}^2 - \{(0, 0)\}$에서 조화이다. $a \ne (0, 0)$이면 $\varepsilon_a = \lVert a \rVert$로 둔다. $0 < r < \varepsilon_a$이면 $C(a, r)$이 원점을 포함하지 않으므로 평균값 성질의 역의 (2)의 (나)에 의해 등식이 성립한다. $a = (0, 0)$이면 아무 양수나 $\varepsilon_a$로 잡을 수 있다. 반지름이 $r$인 원 위에서 $w(r\cos t, r\sin t) = r^{-1}\cos t$이고 그 한 주기의 적분은 $0 = w(0, 0)$이다.

**2.** 평균값 성질의 역의 (2)는 $w$가 연속이라고 가정한다. $s > 0$이면 $w(s, 0) = s^{-1}$이므로 $w$는 원점에서 연속이 아니다. 조화함수는 연속이므로 $w$는 $\mathbb{R}^2$ 위의 조화함수도 아니다. 모든 점에서 충분히 작은 모든 반지름의 평균이 맞더라도, 연속이라는 가정은 뺄 수 없다.

**3.** 가정이 성립한다면 $\varepsilon = 1$에 대하여 $0 < s < 1$인 $s$가 있어, $0 < \sigma < s$인 모든 $\sigma$에서 점 $(\sigma, 0)$의 값이
$$
\frac{1}{\sigma} \le \ln\frac{1}{\sigma}
$$
을 만족해야 한다. 그런데 $\ln\xi \le \xi - 1$이므로([[natural-logarithm|자연로그]]의 (6)) 오른쪽은 $\frac{1}{\sigma} - 1$ 이하이다. 이것은 모순이다. $w$는 원점 가까이에서 로그보다 빠르게 커진다.
:::
