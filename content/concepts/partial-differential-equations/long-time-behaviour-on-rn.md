---
title: 긴 시간의 점근
title_en: Long-Time Behaviour of the Heat Equation on ℝⁿ
aliases: [열방정식의 긴 시간의 행동, 열방정식의 점근 모양, 열핵으로의 수렴, 평균으로의 수렴, 안정화, large-time asymptotics, long-time behaviour, stabilization of solutions of the heat equation]
kind: theorem
field: partial-differential-equations
msc: ["35B40", "35K05", "35K15"]
level: grad
summary: "전체 양이 유한한 열은 오래 지나면 처음 모양을 잊고 같은 양의 열핵처럼 퍼진다. 그 차이를 처음 온도의 일차 적률로 어림한다. 전체 양이 유한하지 않아도 공마다의 평균이 한 값에 고르게 가까워지면 온도가 그 값으로 간다. 평균이 안정되지 않으면 극한이 없을 수도 있다."
requires: [euclidean-metric-on-rn, continuous-map, cauchy-schwarz-inequality, heat-equation-in-n-variables, heat-kernel-on-rn, initial-value-problem-on-rn, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, polar-coordinates-in-rn, spherical-mean-in-rn, volume-of-the-n-ball, limits-of-exponential-logarithm-and-powers, fundamental-theorem-of-calculus-second-form, integration-by-parts, open-ball, derivative, exponential-function]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Higher Dimensional Heat Equation 소절의 Theorem (heat.tex:404–419)"
    checked: original
    note: "진술의 틀(열핵과의 합성곱으로 적은 해)은 출처의 것이고, 긴 시간의 어림 (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 절대적분가능과 $\int_U f$는 [[integral-on-an-open-set|열린집합 위의 적분]], 열린 공 $B(p, r)$는 [[open-ball|열린 공과 닫힌 공]], $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]]의 것이다. $\mathsf{K}^n_{4\pi t}$는 [[heat-kernel-on-rn|ℝⁿ 의 열핵]], 열핵 적분은 [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 것이다. $f : \mathbb{R}^n \to \mathbb{R}$는 연속이고 $u$는 $f$의 열핵 적분이다. $u$는 아래의 경우에 모두 $\mathbb{R}^n \times (0, \infty)$에서 [[heat-equation-in-n-variables|열방정식]]의 해이다. $e = \exp(1)$이다.

(1), (2)에서 $f$는 절대적분가능하고 $M = \int_{\mathbb{R}^n} f$이다.

1. (**열핵으로의 수렴과 그 빠르기**) $D = \int_{\mathbb{R}^n} \lVert y \rVert\,|f(y)|\,dy < \infty$이면 모든 $x \in \mathbb{R}^n$, $t > 0$에서
   $$
   \begin{aligned}
   &|u(x, t) - M\,\mathsf{K}^n_{4\pi t}(x)| \\
   &\quad \le \frac{D}{(4\pi t)^{n/2}\sqrt{2et}}, \\
   &\int_{\mathbb{R}^n} |u(x, t) - M\,\mathsf{K}^n_{4\pi t}(x)|\,dx \\
   &\quad \le \frac{D}{\sqrt{\pi t}}
   \end{aligned}
   $$
   이다.
2. (**적률을 가정하지 않는 수렴**) $f$가 절대적분가능하기만 해도 $t \to \infty$에서
   $$
   \begin{aligned}
   &t^{n/2}\sup_{x \in \mathbb{R}^n} |u(x, t) - M\,\mathsf{K}^n_{4\pi t}(x)| \\
   &\quad \to 0, \\
   &\int_{\mathbb{R}^n} |u(x, t) - M\,\mathsf{K}^n_{4\pi t}(x)|\,dx \\
   &\quad \to 0
   \end{aligned}
   $$
   이다.
3. (**공 평균이 안정되면 온도도 안정된다**) $f$가 유계이고, 실수 $m$이 다음을 만족한다고 하자. 모든 $\varepsilon > 0$에 대하여 $\varrho_0 > 0$이 있어, $\varrho \ge \varrho_0$인 모든 $\varrho$와 모든 $x \in \mathbb{R}^n$에서
   $$
   \Bigl|\frac{1}{\kappa_n\varrho^n}\int_{B(x, \varrho)} f - m\Bigr| \le \varepsilon
   $$
   이다. 그러면 $t \to \infty$에서 $u(x, t)$는 $x \in \mathbb{R}^n$에 대해 고르게 $m$으로 간다. $f$가 절대적분가능하다고는 가정하지 않는다.
4. (**극한이 없는 유계인 해**) 자연수 $k$마다 $R_k = k!$이라 하자. $0 \le f \le 1$인 연속함수 $f$로서, $2R_k \le \lVert x \rVert \le R_{k+1}$에서 $k$가 홀수이면 $1$이고 짝수이면 $0$인 것이 있다. 그런 모든 $f$에서 $t_k = R_kR_{k+1}$로 두면 $u(0, t_k)$는 $k$가 홀수를 따라 커질 때 $1$로, 짝수를 따라 커질 때 $0$으로 간다. 따라서 $t \to \infty$에서 $u(0, t)$는 수렴하지 않는다.
:::

:::english
Let $f : \mathbb{R}^n \to \mathbb{R}$ be continuous and let $u$ be its heat kernel integral. In all cases below $u$ solves the heat equation on $\mathbb{R}^n \times (0, \infty)$. Put $e = \exp(1)$. In (1) and (2), $f$ is absolutely integrable and $M = \int_{\mathbb{R}^n} f$.

1. (**Convergence to the heat kernel, with a rate**) If $D = \int \lVert y \rVert\,|f(y)|\,dy < \infty$, then for all $x$ and $t > 0$ we have $|u(x, t) - M\mathsf{K}^n_{4\pi t}(x)| \le D(4\pi t)^{-n/2}(2et)^{-1/2}$ and $\int |u(x, t) - M\mathsf{K}^n_{4\pi t}(x)|\,dx \le D(\pi t)^{-1/2}$.
2. (**Convergence without a moment**) If $f$ is only absolutely integrable, then $t^{n/2}\sup_x |u(x, t) - M\mathsf{K}^n_{4\pi t}(x)| \to 0$ and $\int |u(x, t) - M\mathsf{K}^n_{4\pi t}(x)|\,dx \to 0$ as $t \to \infty$.
3. (**If ball averages stabilize, so does the temperature**) Let $f$ be bounded and let $m$ be a real number such that for every $\varepsilon > 0$ there is $\varrho_0 > 0$ with $|\frac{1}{\kappa_n\varrho^n}\int_{B(x, \varrho)} f - m| \le \varepsilon$ for all $\varrho \ge \varrho_0$ and all $x$. Then $u(x, t) \to m$ as $t \to \infty$, uniformly in $x$. Absolute integrability of $f$ is not assumed.
4. (**A bounded solution without a limit**) Let $R_k = k!$ for each positive integer $k$. There is a continuous $f$ with $0 \le f \le 1$ which on $2R_k \le \lVert x \rVert \le R_{k+1}$ equals $1$ for odd $k$ and $0$ for even $k$. For every such $f$, with $t_k = R_kR_{k+1}$, the values $u(0, t_k)$ tend to $1$ along odd $k$ and to $0$ along even $k$. Hence $u(0, t)$ has no limit as $t \to \infty$.
:::

## 직관

잉크 한 방울을 떨어뜨리든 작은 글씨를 쓰든, 오래 지나면 둘 다 같은 모양의 얼룩이 됩니다. 시각 $t$에 잉크가 퍼진 너비는 $\sqrt{t}$인데, 그에 견주면 처음 모양의 크기는 점이나 다름없기 때문입니다. 남는 정보는 전체의 양 $M$뿐이고, 모양은 열핵이 정합니다. (1)은 이 말을 식으로 적은 것입니다. $f(y)$의 몫은 $y$에서 떠난 열핵이고, 이것을 원점에서 떠난 열핵으로 바꿀 때의 오차는 $\lVert y \rVert$에 열핵의 기울기를 곱한 것입니다. 기울기는 열핵보다 $\frac{1}{\sqrt{t}}$만큼 작으므로 차이는 봉우리의 높이에 견주어 $\frac{1}{\sqrt{t}}$의 크기입니다.

전체 양이 유한하지 않으면 열핵과 견줄 수 없습니다. 이때 $u(x, t)$는 $x$를 중심으로 너비 $\sqrt{t}$인 평균이므로, 넓은 범위의 평균이 일정한 값에 가까워지면 온도도 그 값으로 갑니다. (3)입니다. 거꾸로 처음 온도를 $0$과 $1$이 아주 넓은 껍질마다 번갈아 나오게 만들면, 원점의 온도도 끝없이 오갑니다. (4)입니다. 유계인 온도가 오래 지나면 안정된다고 말하고 싶어지지만, 그러려면 처음 온도의 평균에 대한 조건이 있어야 합니다.

## 증명

:::idea
(1)과 (2)는 $u - M\mathsf{K}^n_{4\pi t} = \int (\mathsf{K}^n_{4\pi t}(x - y) - \mathsf{K}^n_{4\pi t}(x))f(y)\,dy$로 적고 괄호를 열핵의 기울기로 어림합니다. (3)은 열핵을 여러 크기의 공의 지시함수를 섞은 것으로 보아, $u$를 공 평균의 평균으로 적습니다.
:::

:::hint
(2)에서는 $\lVert y \rVert \le R$인 부분에 (1)의 어림을 쓰고, 나머지에서는 $|\mathsf{K}^n_{4\pi t}(x - y) - \mathsf{K}^n_{4\pi t}(x)|$를 그냥 봉우리의 높이로 누르세요.
:::

:::hint
(4)에서 $\sqrt{t_k}$는 $2R_k$보다 훨씬 크고 $R_{k+1}$보다 훨씬 작습니다. 안쪽 공과 바깥쪽에 있는 열핵의 몫을 따로 어림하세요.
:::

:::proof
**차의 어림.** $K = \mathsf{K}^n_{4\pi t}$로 줄여 쓰고 $y \ne 0$, $\omega = y/\lVert y \rVert$라 하자. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리]]에 의해
$$
\begin{aligned}
&K(x - y) - K(x) \\
&\quad = -\lVert y \rVert\int_0^1 (\partial_\omega K)(x - \theta y)\,d\theta
\end{aligned}
$$
이다. ℝⁿ 의 열핵의 (7)의 둘째 식에서
$$
\begin{aligned}
&|K(x - y) - K(x)| \\
&\quad \le \frac{\lVert y \rVert}{(4\pi t)^{n/2}\sqrt{2et}}
\end{aligned}
$$
이다. 위의 식의 절댓값을 $x$로 적분하고 순서를 바꾸면([[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (3), [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6). $\theta \in (0, 1)$이고 $\partial_\omega K$는 ℝⁿ 의 열핵의 (2)의 (ii)에 의해 가우스 함수로 눌린다) 같은 (7)의 첫째 식에서
$$
\int_{\mathbb{R}^n} |K(x - y) - K(x)|\,dx \le \frac{\lVert y \rVert}{\sqrt{\pi t}}
$$
이다. 한편 $0 < K \le (4\pi t)^{-n/2}$이고 $\int K = 1$이므로 두 왼쪽은 각각 $(4\pi t)^{-n/2}$와 $2$ 이하이기도 하다. $y = 0$이면 왼쪽이 모두 $0$이다.

**1의 증명.** $M = \int f$이므로
$$
\begin{aligned}
&u(x, t) - MK(x) \\
&\quad = \int_{\mathbb{R}^n} \bigl(K(x - y) - K(x)\bigr)f(y)\,dy
\end{aligned}
$$
이다. 첫 어림을 넣으면 (1)의 첫 부등식이다. 둘째 부등식에서는 $|K(x - y) - K(x)|\,|f(y)|$를 $(x, y)$의 연속함수로 본다. $y$가 유계인 동안에는 $x$에 대한 적분할 수 있는 한 함수로, $x$에 대해서는 언제나 $(4\pi t)^{-n/2}|f(y)|$로 눌리므로 두 차례의 반복적분이 같고
$$
\begin{aligned}
&\int |u(x, t) - MK(x)|\,dx \\
&\ \le \int |f(y)| \\
&\qquad \cdot \int |K(x - y) - K(x)|\,dx\,dy \\
&\ \le \frac{D}{\sqrt{\pi t}}
\end{aligned}
$$
이다.

**2의 증명.** $\varepsilon > 0$이라 하고 $\int_{\{\lVert y \rVert > R\}} |f| \le \varepsilon$인 $R > 0$을 잡는다(열린집합 위의 적분의 (3)의 (ii)). $\lVert y \rVert \le R$이면 차의 어림의 $\lVert y \rVert$를 $R$로 바꾸고, $\lVert y \rVert > R$이면 $(4\pi t)^{-n/2}$와 $2$를 쓴다. (1)의 증명과 같은 계산으로
$$
\begin{aligned}
&(4\pi t)^{n/2}|u(x, t) - MK(x)| \\
&\quad \le \frac{R}{\sqrt{2et}}\int |f| + \varepsilon, \\
&\int |u(x, t) - MK(x)|\,dx \\
&\quad \le \frac{R}{\sqrt{\pi t}}\int |f| + 2\varepsilon
\end{aligned}
$$
이다. $R$은 $t$와 $x$에 무관하므로, $t$가 충분히 크면 오른쪽은 각각 $2\varepsilon$, $3\varepsilon$ 이하이다.

**3의 증명.** $|f| \le B$라 하자. $x$를 고정하고 $\varphi(r) = (4\pi t)^{-n/2}e^{-r^2/(4t)}$, $I(r) = \int_{B(x, r)} f$로 두면 $I(0) = 0$이다. $u(x, t) = \int \varphi(\lVert y - x \rVert)f(y)\,dy$의 피적분함수의 구면 평균은 $\varphi(r)M_{f,x}(r)$이므로([[spherical-mean-in-rn|구면 평균]]), [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1), (5)에 의해
$$
\begin{aligned}
&u(x, t) \\
&\ = \int_0^\infty n\kappa_nr^{n-1}\varphi(r)M_{f,x}(r)\,dr \\
&\ = \int_0^\infty \varphi(r)I'(r)\,dr
\end{aligned}
$$
이다. $|I(r)| \le B\kappa_nr^n$이므로 $r \to \infty$에서 $\varphi(r)I(r) \to 0$이고, [[integration-by-parts|부분적분]]에 의해
$$
\begin{aligned}
u(x, t) &= \int_0^\infty q(r)\,a_x(r)\,dr, \\
q(r) &= -\varphi'(r)\kappa_nr^n, \\
a_x(r) &= \frac{I(r)}{\kappa_nr^n}
\end{aligned}
$$
이다. $-\varphi'(r) = \frac{r}{2t}\varphi(r) \ge 0$이므로 $q \ge 0$이고, $f = 1$인 경우를 보면 $\int_0^\infty q = 1$이다.

$\varepsilon > 0$에 맞는 $\varrho_0$을 가정에서 잡는다. $|a_x(r)| \le B$이므로
$$
\begin{aligned}
&|u(x, t) - m| \\
&\ \le \int_0^\infty q(r)|a_x(r) - m|\,dr \\
&\ \le (B + |m|)\int_0^{\varrho_0} q(r)\,dr + \varepsilon
\end{aligned}
$$
이다. $r \le \varrho_0$에서 $q(r) \le -\varphi'(r)\kappa_n\varrho_0^n$이므로 남은 적분은 $\kappa_n\varrho_0^n\varphi(0) = \kappa_n\varrho_0^n(4\pi t)^{-n/2}$ 이하이다. 이것은 $x$에 무관하고 $t \to \infty$에서 $0$으로 간다.

**4의 증명.** $R_1 = 1$이고 $2R_k \le (k + 1)R_k = R_{k+1}$이다. $a_0 = 0$이라 하고, $k \ge 1$이면 $a_k$를 $k$가 홀수일 때 $1$, 짝수일 때 $0$으로 둔다. $\lVert x \rVert \le 1$에서 $0$, $2R_k \le \lVert x \rVert \le R_{k+1}$에서 $a_k$로 두고, $R_k \le \lVert x \rVert \le 2R_k$에서 $\lVert x \rVert$의 일차함수로 $a_{k-1}$에서 $a_k$까지 이으면 그런 $f$이다.

$f$가 그런 함수라 하자. $2R_k \le \lVert y \rVert \le R_{k+1}$이면 $f(y) = a_k$이고 어디서나 $|f - a_k| \le 1$이므로
$$
\begin{aligned}
&|u(0, t_k) - a_k| \\
&\ \le \int_{B(0, 2R_k)} \mathsf{K}^n_{4\pi t_k} + \int_{\{\lVert y \rVert > R_{k+1}\}} \mathsf{K}^n_{4\pi t_k}
\end{aligned}
$$
이다. 첫 적분은 $\kappa_n(2R_k)^n(4\pi t_k)^{-n/2} = \kappa_n\bigl(\frac{R_k}{\pi R_{k+1}}\bigr)^{n/2}$ 이하이고, 둘째 적분은 ℝⁿ 의 열핵의 (3)에 의해
$$
\begin{aligned}
&2^{n/2}\exp\Bigl(-\frac{R_{k+1}^2}{8t_k}\Bigr) \\
&\quad = 2^{n/2}\exp\Bigl(-\frac{R_{k+1}}{8R_k}\Bigr)
\end{aligned}
$$
이하이다. $\frac{R_{k+1}}{R_k} = k + 1 \to \infty$이므로 둘 다 $0$으로 간다. 홀수인 $k$와 짝수인 $k$를 따라 극한이 다르므로 $u(0, t)$는 수렴하지 않는다.
:::

## 예시와 반례

:::example[두 덩어리로 나뉜 열]
$n = 1$이고 $a > 0$이며 $f$가 $\pm a$를 중심으로 하는 좁은 두 덩어리이고, 저마다 양이 $\frac12$이며 $f \ge 0$이라 합시다. $M = 1$이고, 덩어리의 너비를 무시하면 $D$는 거의 $a$입니다. (1)의 둘째 부등식에 의해 열핵과의 차이의 적분은 대략 $\frac{a}{\sqrt{\pi t}}$ 이하입니다. $t = 100a^2$이면 약 $0.06$입니다. 열이 $a$만큼 퍼지는 데 걸리는 시간은 $a^2$의 크기이므로, 그 백 배쯤 지나면 처음에 둘이었다는 것을 알아보기 어렵습니다.
:::

:::example[치우친 열은 (1)의 지수보다 빨리 가까워지지 않는다]
$f(x) = \mathsf{K}^n_{4\pi}(x - pe_1)$이고 $p > 0$이면 $u(x, t) = \mathsf{K}^n_{4\pi(t + 1)}(x - pe_1)$입니다. $x$가 $\sqrt{t}$의 크기일 때 $\mathsf{K}^n_{4\pi t}(x)$와의 차는 $p\,|\partial_1\mathsf{K}^n_{4\pi t}|$의 크기, 곧 $t^{-(n+1)/2}$의 크기입니다. (1)의 첫 부등식의 지수와 같습니다. 곧 (1)의 가정만으로는 이 지수를 더 좋게 할 수 없습니다.
:::

:::example[되풀이되는 처음 온도는 평균으로 간다]
$f(x) = \sin^2 x_1$은 절대적분가능하지 않습니다. 넓은 공에서 $\sin^2 x_1 = \frac12 - \frac12\cos 2x_1$의 둘째 항을 $x_1$만으로 적분하면 어느 구간에서나 크기가 $\frac12$ 이하입니다. 그래서 반지름이 $\varrho$인 공에서 둘째 항의 평균은 중심에 상관없이 $\frac1\varrho$의 상수배 이하이고, (3)이 $m = \frac12$로 적용됩니다. 실제로 $u(x, t) = \frac12 - \frac12e^{-4t}\cos 2x_1$입니다. 이 보기에서는 빠르기가 지수함수이지만 (3)은 빠르기를 말하지 않습니다.
:::

:::counterexample[전체 양이 0 이면 열핵과 견주는 것이 뜻이 없다]
$M = 0$이면 (2)는 $t^{n/2}\sup_x |u| \to 0$이라고만 말합니다. $f = \partial_1\mathsf{K}^n_{4\pi}$이면 $M = 0$이고 $u(x, t) = \partial_1\mathsf{K}^n_{4\pi(t+1)}(x)$입니다. 이것은 열핵과 다른 모양이고, 크기는 $t^{-(n+1)/2}$입니다. 이때 오래 남는 모양은 열핵의 도함수입니다.
:::

:::counterexample[한 점을 중심으로 한 평균만으로는 고르게 가지 않는다]
$n = 1$이고 $f(x) = \frac{2}{\pi}\arctan x$라 합시다. 원점을 중심으로 한 평균은 모두 $0$이고 $u(0, t) = 0$입니다. 그러나 $t$를 고정하고 $x$를 크게 하면 $u(x, t)$는 $1$에 가까워지므로 $u$는 고르게 $0$으로 가지 않습니다. (3)의 가정이 모든 중심에서 고른 것을 요구하는 까닭입니다.
:::

## 확인 질문

:::check[f 가 절대적분가능한 연속함수이면 한 점의 온도 u(x, t) 는 t → ∞ 에서 어떻게 되는가?]
$0$으로 갑니다. 초깃값 문제의 (8)에 의해 $|u(x, t)| \le (4\pi t)^{-n/2}\int |f|$입니다. (2)는 그보다 자세해서, $x$를 고정하면 $(4\pi t)^{n/2}u(x, t) \to M$이라고 말합니다.
:::

:::check[(4)의 f 는 (3)의 가정을 어떻게 어기는가?]
원점을 중심으로 한 공 평균만 보아도 수렴하지 않습니다. 반지름이 $R_{k+1}$인 공에서는 거의 모든 부피가 $2R_k \le \lVert x \rVert \le R_{k+1}$에 있으므로, 평균이 $k$가 홀수이면 $1$에, 짝수이면 $0$에 가깝습니다.
:::
