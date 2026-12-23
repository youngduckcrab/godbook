---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "4.9절 Steady state temperature and the Laplacian, 4.9.1소절 Exercises, 연습문제 4.9.5 (p.262) — 문제 '꼭짓점에서 0 이 아닌 직사각형 문제'와 같은 발상(두 변수의 다항식으로 주어지는 해와 사인 하나의 해를 더하기)"
  - ref: lebl-guide-complex-analysis
    loc: "7.3.2소절의 연습문제 7.3.6 (p.187)과 7.2.1소절의 연습문제 7.2.5, 7.2.7 (p.176) — 문제 '사분면에서 유계인 조화함수'와 문제 '두 평행한 직선 사이의 디리클레 문제'에서 쓰는 것과 같은 종류의 사실(유계가 아닌 영역에서 경계값이 0 인 조화함수는 영함수가 아닐 수 있고, 유계라는 조건을 주면 하나로 정해진다)"
added: 2026-12-23
---

:::exercise[꼭짓점에서 0 이 아닌 직사각형 문제]
$K = \{(x, y) : 0 \le x \le 2,\ 0 \le y \le 1\}$이라 하자. 경계값이 밑변의 점 $(x, 0)$에서 $x + \sin(\pi x)$, 오른쪽 변의 점 $(2, y)$에서 $2(1 - y)$, 왼쪽 변과 윗변에서 $0$인 디리클레 문제의 해 $u$를 구하고, $u(\frac{1}{2}, \frac{1}{2})$과 $u(\frac{3}{2}, \frac{1}{2})$을 구하라.
:::

:::solution
네 꼭짓점 $(0, 0)$, $(2, 0)$, $(0, 1)$, $(2, 1)$에서 경계값은 $0$, $2$, $0$, $0$이고 서로 맞는다. [[dirichlet-problem-on-a-rectangle|직사각형의 디리클레 문제]]의 (4)의 $\ell$은 이 네 값을 갖는
$$
\ell(x, y) = x - xy = x(1 - y)
$$
이다. $\ell$을 빼면 밑변에서 $\sin(\pi x)$이고, 오른쪽 변에서 $2(1 - y) - 2(1 - y) = 0$이며, 나머지 두 변에서도 $0$이다. $a = 2$, $c = 1$이므로 $\sin(\pi x) = \sin\frac{2\pi x}{2}$이고, (4)의 계수 가운데 $0$이 아닌 것은 $p_2 = 1$뿐이다. 따라서
$$
\begin{aligned}
u(x, y) &= x(1 - y) \\
&\quad + \frac{\sinh(\pi(1 - y))}{\sinh\pi}\sin(\pi x)
\end{aligned}
$$
이다. 이 식은 경계의 점에서도 맞다.

$\sinh\pi = 2\sinh\frac{\pi}{2}\cosh\frac{\pi}{2}$이므로([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (5))
$$
\begin{aligned}
u\bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr) &= \frac{1}{4} + \frac{1}{2\cosh(\pi/2)}, \\
u\bigl(\tfrac{3}{2}, \tfrac{1}{2}\bigr) &= \frac{3}{4} - \frac{1}{2\cosh(\pi/2)}
\end{aligned}
$$
이다. 약 $0.449$와 $0.551$이다.
:::

:::exercise[반평면의 푸아송 적분을 적분하지 않고 구하기]
다음 함수 $f$의 반평면의 푸아송 적분 $u$를 구하라.

1. $f(s) = \dfrac{s}{1 + s^2}$
2. $f(s) = (\cos s)^2$
3. $f(s) = \dfrac{1}{(1 + s^2)^2}$
:::

:::solution
$E = \{(x, y) : y \ge 0\}$이라 하자. [[bounded-harmonic-functions-on-the-half-plane|반평면의 유계인 조화함수]]의 (2)에 의해, $E$에서 연속이고 유계이며 $y > 0$에서 조화이고 $u(x, 0) = f(x)$인 함수를 하나 찾으면 그것이 $f$의 푸아송 적분이다. $Y = 1 + y$로 쓴다.

**1.** $\ln\lVert(x, Y)\rVert$은 $\mathbb{R}^2 - \{(0, -1)\}$에서 $(x, y)$의 조화함수이고([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)과 (5)), 그 $x$에 대한 편도함수
$$
v(x, y) = \frac{x}{x^2 + Y^2}
$$
도 조화이다([[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (4)의 (ii)). $E$에서 $Y \ge 1$이므로 $v$는 연속이고, $2|x|Y \le x^2 + Y^2$에서 $|v| \le \frac{1}{2Y} \le \frac{1}{2}$이다. $v(x, 0) = f(x)$이므로 $u = v$이다.

**2.** 배각 공식에 의해 $f(s) = \frac{1}{2} + \frac{1}{2}\cos(2s)$이다.
$$
u(x, y) = \frac{1}{2} + \frac{1}{2}\exp(-2y)\cos(2x)
$$
로 두면 $\partial_1\partial_1u = -2\exp(-2y)\cos(2x)$이고 $\partial_2\partial_2u$는 그 부호를 바꾼 것이므로 $u$는 조화이다. $E$에서 $0 \le u \le 1$이고 $u(x, 0) = f(x)$이므로 이것이 푸아송 적분이다.

**3.** $s$에서의 값을 비교하면
$$
\begin{aligned}
&\frac{1}{(1 + s^2)^2} \\
&\quad = \frac{1}{2}\Bigl(\frac{1}{1 + s^2} + \frac{1 - s^2}{(1 + s^2)^2}\Bigr)
\end{aligned}
$$
이다. 둘째 항은 1의 $f$의 도함수이다. 그래서 $\frac{Y}{x^2 + Y^2}$과 $\partial_1v = \frac{Y^2 - x^2}{(x^2 + Y^2)^2}$을 쓴다. 앞의 것은 $\ln\lVert(x, Y)\rVert$의 $y$에 대한 편도함수이고 뒤의 것은 조화함수 $v$의 편도함수이므로 둘 다 조화이다. $E$에서 둘 다 연속이고 절댓값이 $1$ 이하이다. 따라서
$$
\begin{aligned}
u(x, y) &= \frac{1}{2}\Bigl(\frac{1 + y}{x^2 + (1 + y)^2} \\
&\qquad + \frac{(1 + y)^2 - x^2}{(x^2 + (1 + y)^2)^2}\Bigr)
\end{aligned}
$$
이다. 예를 들어 $u(0, 1) = \frac{1}{2}\bigl(\frac{1}{2} + \frac{1}{4}\bigr) = \frac{3}{8}$이다.
:::

:::exercise[사분면에서 유계인 조화함수]
$P = \{(x, y) : x \ge 0,\ y \ge 0\}$이라 하자.

1. $w : P \to \mathbb{R}$가 연속이고 유계이며, $x > 0$, $y > 0$인 점에서 조화이고, $x = 0$이거나 $y = 0$인 $P$의 모든 점에서 $w = 0$이면 $w = 0$임을 보여라.
2. $f : [0, \infty) \to \mathbb{R}$가 연속이고 유계이며 $f(0) = 0$이라 하자. $P$에서 연속이고 유계이며 $P$의 내부에서 조화이고 $u(x, 0) = f(x)$, $u(0, y) = 0$인 $u$는 정확히 하나 있고, $x \ge 0$, $y > 0$이면
   $$
   \begin{aligned}
   &u(x, y) \\
   &\ = \int_0^\infty \bigl(\mathfrak{q}_y(x - s) \\
   &\qquad - \mathfrak{q}_y(x + s)\bigr)f(s)\,ds
   \end{aligned}
   $$
   임을 보여라.
3. 1에서 유계라는 가정을 빼면 결론이 성립하지 않음을 보여라.
:::

:::solution
**1.** $E = \{(x, y) : y \ge 0\}$이라 하고, $E$에서 $W$를 $x \ge 0$이면 $W(x, y) = w(x, y)$, $x < 0$이면 $W(x, y) = -w(-x, y)$로 정한다. $x = 0$에서 $w = 0$이므로 $W$는 $E$에서 연속이고, 유계이며, $W(x, 0) = 0$이다.

$W$는 $y > 0$에서 조화이다. 열린집합 $\{(x, y) : y > 0\}$에서 두 좌표를 맞바꾸면 $W$는 [[converse-of-mean-value-property|평균값 성질의 역]]의 (5)에서 반사로 넓힌 함수가 되고, 좌표를 맞바꾸는 사상은 직교행렬이 주는 사상이어서 조화함수를 조화함수로 옮기기 때문이다([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)).

[[bounded-harmonic-functions-on-the-half-plane|반평면의 유계인 조화함수]]의 (2)에 의해 $W$는 영함수의 푸아송 적분, 곧 $0$이다.

**2.** 두 해의 차에 1을 쓰면 많아야 하나이다. 하나 있음을 보이자. $s \ge 0$이면 $F(s) = f(s)$, $s < 0$이면 $F(s) = -f(-s)$라 하면 $f(0) = 0$이므로 $F$는 연속이고 유계이다. $U$를 $F$의 푸아송 적분이라 하자([[poisson-kernel-of-the-half-plane|반평면의 푸아송 핵]]의 (4)). $U$는 $E$에서 연속이고 $y > 0$에서 조화이며, 그 항목의 (5)에 의해 유계이다. $y > 0$이면 $s$를 $-s$로 바꾸어 음의 쪽의 적분을 옮겨
$$
\begin{aligned}
&U(x, y) \\
&\ = \int_0^\infty \mathfrak{q}_y(x - s)f(s)\,ds \\
&\quad + \int_0^\infty \mathfrak{q}_y(x + s)\bigl(-f(s)\bigr)\,ds
\end{aligned}
$$
이다. 이것이 보일 식의 오른쪽이다. $\mathfrak{q}_y$는 짝함수이므로 $x = 0$이면 $U(0, y) = 0$이다. $U(0, 0) = f(0) = 0$이기도 하므로 $U$를 $P$로 제한한 것이 구하는 해이다.

**3.** $w(x, y) = xy$는 $\mathbb{R}^2$에서 조화이고 $x = 0$이거나 $y = 0$이면 $0$이지만 $w(1, 1) = 1$이다. $w(s, s) = s^2$이므로 유계가 아니다.
:::

:::exercise[두 평행한 직선 사이의 디리클레 문제]
$T = \{(x, y) : 0 \le y \le \pi\}$라 하자.

1. $\exp(x)\sin y$를 써서, 경계값이 $0$인 $T$ 위의 연속함수로서 $0 < y < \pi$에서 조화인 것이 영함수 하나만은 아님을 보여라.
2. $w : T \to \mathbb{R}$가 연속이고 유계이며, $0 < y < \pi$에서 조화이고 $w(x, 0) = w(x, \pi) = 0$이면 $w = 0$임을 보여라. 비교함수로 $h(x, y) = \cosh\frac{x}{2}\cos\frac{2y - \pi}{4}$를 써 보라.
3. $T$에서 연속이고 유계이며 $0 < y < \pi$에서 조화이고 $u(x, 0) = \cos x$, $u(x, \pi) = 0$인 함수를 모두 구하라.
:::

:::solution
**1.** $g(x, y) = \exp(x)\sin y$이면 $\partial_1\partial_1g = g$, $\partial_2\partial_2g = -g$이므로 $g$는 조화이다. $y = 0$과 $y = \pi$에서 $0$이지만 $g(0, \frac{\pi}{2}) = 1$이다.

**2.** $\partial_1\partial_1h = \frac{1}{4}h$, $\partial_2\partial_2h = -\frac{1}{4}h$이므로 $h$는 $\mathbb{R}^2$에서 조화이다. $T$에서 $\bigl|\frac{2y - \pi}{4}\bigr| \le \frac{\pi}{4}$이므로
$$
h(x, y) \ge \frac{1}{\sqrt{2}}\cosh\frac{x}{2} > 0
$$
이다.

$T$에서 $|w| \le B$이고 $\varepsilon$이 양수라 하자. $T$의 점 $(x_0, y_0)$을 잡고, $\varepsilon\cosh\frac{r}{2} \ge \sqrt{2}\,B$이고 $r > |x_0|$인 $r$를 고른다. 콤팩트 집합
$$
K = \{(x, y) \in T : |x| \le r\}
$$
의 경계에서 $w - \varepsilon h \le 0$이다. 가로 변에서는 $w = 0$이고 $h > 0$이며, 세로 변에서는 $w \le B \le \varepsilon h$이기 때문이다. [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (3)의 (i)에 의해 $K$에서 $w \le \varepsilon h$이고, 특히 $w(x_0, y_0) \le \varepsilon h(x_0, y_0)$이다. $\varepsilon$은 아무 양수이므로 $w(x_0, y_0) \le 0$이다. $-w$에 같은 일을 하면 $w(x_0, y_0) \ge 0$이다. 따라서 $w = 0$이다.

**3.** 2에 의해 많아야 하나이다.
$$
u(x, y) = \frac{\sinh(\pi - y)}{\sinh\pi}\cos x
$$
는 연속이고 $\partial_1\partial_1u = -u$, $\partial_2\partial_2u = u$이므로 조화이며, $T$에서 $|u| \le 1$이고 두 직선에서 값이 맞는다. 구하는 함수는 이것 하나이다. 유계라는 조건을 빼면 여기에 $\exp(x)\sin y$의 상수배를 더한 것도 해이다.
:::

:::exercise[오른쪽 변이 조화다항식인 푸아송 방정식]
$n$은 $0$ 이상인 정수이다. $\mathfrak{G}$는 단위원판의 그린 함수이고, $x \in B(0, 1)$에 대하여 $A_\varepsilon$은 [[green-representation-formula|그린 함수로 쓴 표현 공식]]의 집합이다.

1. $C(0, 1)$에서 라플라시안이 $\operatorname{hc}_n$이고 단위원에서 $0$인 해를 구하라.
2. $x \in B(0, 1)$일 때 $\displaystyle\lim_{\varepsilon \to 0^+}\int_{A_\varepsilon}\mathfrak{G}(x, y)\operatorname{hc}_n(y)\,dy$를 구하라.
3. $C(0, 1)$에서 $\operatorname{lap} u = x_1^2$이고 단위원에서 $0$인 해를 구하라.
:::

:::solution
**1.** $v(x) = \lVert x \rVert^2\operatorname{hc}_n(x)$라 하자. $\operatorname{hc}_n$은 조화이고 $\operatorname{lap}\lVert x \rVert^2 = 4$이므로 곱의 미분에 의해
$$
\begin{aligned}
\operatorname{lap} v(x) &= 4\operatorname{hc}_n(x) \\
&\quad + 4\bigl(x_1\partial_1\operatorname{hc}_n(x) \\
&\qquad + x_2\partial_2\operatorname{hc}_n(x)\bigr)
\end{aligned}
$$
이다. $n \ge 1$이면 [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 (2)와 조화다항식의 재귀식에 의해 괄호 안은
$$
\begin{aligned}
&n\bigl(x_1\operatorname{hc}_{n-1}(x) - x_2\operatorname{hs}_{n-1}(x)\bigr) \\
&\quad = n\operatorname{hc}_n(x)
\end{aligned}
$$
이고, $n = 0$이면 $\operatorname{hc}_0 = 1$이므로 $0$이다. 어느 때나 $\operatorname{lap} v = 4(n + 1)\operatorname{hc}_n$이다. 따라서
$$
u(x) = \frac{(\lVert x \rVert^2 - 1)\operatorname{hc}_n(x)}{4(n + 1)}
$$
은 $\operatorname{lap} u = \operatorname{hc}_n$이고 단위원에서 $0$이다. [[poisson-equation-on-a-disc|원판의 푸아송 방정식]]의 (2)에 의해 해는 이것뿐이다.

**2.** 그린 함수로 쓴 표현 공식의 (4)를 $g = \operatorname{hc}_n$, $\varphi = 0$으로 쓰면 그 극한은 1의 $u(x)$이다. 곧
$$
-\frac{1 - \lVert x \rVert^2}{4(n + 1)}\operatorname{hc}_n(x)
$$
이다.

**3.** $x_1^2 = \frac{1}{2}\lVert x \rVert^2 + \frac{1}{2}\operatorname{hc}_2(x)$이다. $\operatorname{lap}\lVert x \rVert^4 = 16\lVert x \rVert^2$이므로 $\frac{1}{16}(\lVert x \rVert^4 - 1)$은 라플라시안이 $\lVert x \rVert^2$이고 단위원에서 $0$이다. 1을 $n = 2$로 쓴 것과 더하면 해는
$$
\begin{aligned}
u(x) &= \frac{\lVert x \rVert^4 - 1}{32} \\
&\quad + \frac{(\lVert x \rVert^2 - 1)(x_1^2 - x_2^2)}{24}
\end{aligned}
$$
이다. 원점의 값은 $-\frac{1}{32}$이다.
:::

:::exercise[로그 퍼텐셜을 멀리서 본 모습]
$f : \mathbb{R}^2 \to \mathbb{R}$가 두 번 연속미분가능하고, $M$은 양수이며 $\lVert y \rVert > M$이면 $f(y) = 0$이고, $|f| \le B$라 하자. $u$는 $f$의 로그 퍼텐셜이고 $I = \int_{C(0, M)} f$이다.

1. $\lVert x \rVert > M$이면
   $$
   \begin{aligned}
   &\Bigl|u(x) - \frac{I}{2\pi}\ln\lVert x \rVert\Bigr| \\
   &\quad \le \frac{BM^3}{2(\lVert x \rVert - M)}
   \end{aligned}
   $$
   임을 보여라.
2. $\mathbb{R}^2$에서 두 번 연속미분가능하고 유계이며 $\operatorname{lap} v = f$인 $v$가 있는 것은 정확히 $I = 0$일 때임을 보여라.
:::

:::solution
**1.** $\lVert x \rVert > M$이라 하자. [[logarithmic-potential|로그 퍼텐셜]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
&u(x) - \frac{I}{2\pi}\ln\lVert x \rVert \\
&\quad = \frac{1}{2\pi}\int_{C(0, M)} f(y) \\
&\qquad\qquad \cdot \ln\frac{\lVert x - y \rVert}{\lVert x \rVert}\,dy
\end{aligned}
$$
이다. $y \in C(0, M)$이고 $t = M/\lVert x \rVert < 1$이면 삼각부등식에 의해 $1 - t \le \frac{\lVert x - y \rVert}{\lVert x \rVert} \le 1 + t$이다. [[natural-logarithm|자연로그]]의 (6)에 의해
$$
\begin{aligned}
\ln(1 + t) &\le t, \\
\ln(1 - t) &\ge 1 - \frac{1}{1 - t} = -\frac{t}{1 - t}
\end{aligned}
$$
이고 $t \le \frac{t}{1 - t} = \frac{M}{\lVert x \rVert - M}$이므로, 적분 안의 로그의 절댓값은 $\frac{M}{\lVert x \rVert - M}$ 이하이다. $C(0, M)$의 넓이가 $\pi M^2$이므로 왼쪽의 절댓값은
$$
\frac{1}{2\pi} \cdot B \cdot \frac{M}{\lVert x \rVert - M} \cdot \pi M^2
$$
이하이다.

**2.** *$I = 0$일 때.* $\lVert x \rVert \ge 2M$이면 1에 의해 $|u(x)| \le \frac{BM^2}{2}$이고, 콤팩트 집합 $C(0, 2M)$에서 연속함수 $u$는 유계이다. 그러므로 $u$는 유계이고, 로그 퍼텐셜의 (2)에 의해 $\operatorname{lap} u = f$이다.

*$I \ne 0$일 때.* 그런 $v$가 있다고 하자. 로그 퍼텐셜의 (4)에 의해 $w = v - u$는 $\mathbb{R}^2$ 위의 조화함수이다. 1에 의해 $\lVert x \rVert \ge 2M$인 곳에서 $u(x)$는 $\frac{I}{2\pi}\ln\lVert x \rVert$과 $\frac{BM^2}{2}$ 넘게 떨어지지 않고, $C(0, 2M)$에서 $u$는 유계이다. $I > 0$이면 $u$는 아래로 유계이므로 $w$는 위로 유계이고, $I < 0$이면 $u$는 위로 유계이므로 $w$는 아래로 유계이다. 어느 때나 [[liouville-theorem-for-harmonic-functions|조화함수의 리우빌 정리]]의 (1)에 의해 $w$는 상수이고, $u = v - w$는 유계이다. 그런데 $\lVert x \rVert$이 커지면 $\frac{|I|}{2\pi}\ln\lVert x \rVert$이 한없이 커지므로 $u$는 유계가 아니다. 모순이다.
:::

:::exercise[원판이 반평면 안에 있을 때의 두 그린 함수]
$q = (0, 1)$이라 하자. $C(q, 1)$은 $\{x : x_2 \ge 0\}$에 포함된다. $x$, $y$가 $B(q, 1)$의 서로 다른 점이면
$$
\mathfrak{G}_+(x, y) \le \mathfrak{G}(x - q, y - q) < 0
$$
임을 보여라. $x = q$, $y = (0, \frac{1}{2})$에서 두 값을 구해 확인하라.
:::

:::solution
$x \in B(q, 1)$을 고정한다. 오른쪽 부등식은 $\lVert x - q \rVert < 1$, $\lVert y - q \rVert < 1$이므로 [[green-function-of-a-disc|원판의 그린 함수]]의 (2)이다.

왼쪽을 보이자. 원판의 그린 함수의 (3)에 의해 $\mathfrak{G}(x - q, y - q)$는 $\frac{1}{2\pi}\ln\lVert x - y \rVert$에, $C(q, 1)$을 포함하는 열린집합에서 $y$의 조화함수인 $k_{x-q}(y - q)$를 더한 것이다. $x_2 > 0$이므로 [[green-function-of-the-half-plane|반평면의 그린 함수]]의 (2)에 의해 $\mathfrak{G}_+(x, y)$는 같은 로그에 $\mathbb{R}^2 - \{x^*\}$에서 $y$의 조화함수인 $-\frac{1}{2\pi}\ln\lVert x^* - y \rVert$을 더한 것이고, $x^*$의 둘째 좌표는 음수여서 $x^* \notin C(q, 1)$이다. 두 식을 빼면 로그가 지워지므로, $C(q, 1)$에서 연속이고 $B(q, 1)$에서 조화인 함수 $h$가 있어 $C(q, 1) - \{x\}$의 모든 점 $y$에서
$$
\begin{aligned}
h(y) &= \mathfrak{G}_+(x, y) \\
&\quad - \mathfrak{G}(x - q, y - q)
\end{aligned}
$$
이다.

$\lVert y - q \rVert = 1$이면 원판의 그린 함수의 (2)에 의해 $\mathfrak{G}(x - q, y - q) = 0$이다. 이때 $y_2 \ge 0$이므로 반평면의 그린 함수의 (1)의 (ii)에 의해 $\mathfrak{G}_+(x, y) \le 0$이다. 따라서 원 위에서 $h \le 0$이고, [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (3)의 (i)에 의해 $C(q, 1)$에서 $h \le 0$이다.

$x = q$, $y = (0, \frac{1}{2})$이면 $x^* = (0, -1)$이므로
$$
\begin{aligned}
\mathfrak{G}_+(x, y) &= \frac{1}{2\pi}\ln\frac{1/2}{3/2} = -\frac{\ln 3}{2\pi}, \\
\mathfrak{G}(0, y - q) &= \frac{1}{2\pi}\ln\frac{1}{2} = -\frac{\ln 2}{2\pi}
\end{aligned}
$$
이고, 앞의 것이 더 작다.
:::
