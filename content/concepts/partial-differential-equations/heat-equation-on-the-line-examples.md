---
title: 실수 전체 위의 열방정식의 예
title_en: Examples of the Heat Equation on the Line
aliases: [열다항식, 열방정식의 다항식 해, 두 봉우리가 합쳐지는 시각, 오래 지난 뒤의 온도, heat polynomials, caloric polynomials, merging of two Gaussian peaks, large time behaviour of the heat equation]
kind: proposition
field: partial-differential-equations
msc: ["35K05", "35C05", "35B40"]
level: undergrad
summary: "처음 온도가 xⁿ 이면 열핵 적분은 다항식이고, 거기서 가우스 핵의 적률이 나온다. 처음 온도가 exp(cx)cos(ωx)이면 물결이 옮겨 가며 커지거나 작아진다. 같은 모양의 두 봉우리는 정해진 시각에 하나로 합쳐진다. 한정된 구간에만 열이 있으면 오래 지난 뒤의 온도는 열의 전체 양과 열핵의 곱에 가까워진다."
requires: [partial-differential-equation, initial-value-problem-for-the-heat-equation, heat-kernel, factorial-from-zero, hyperbolic-cosine-and-sine, derivative-and-monotonicity, laws-of-exponential-function, tychonoff-uniqueness-theorem, intermediate-value-theorem]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, One Dimensional Heat (Diffusion) Equation 소절 (heat.tex:46–243); Higher Dimensional Heat Equation 소절의 첫 Theorem (heat.tex:404–419)"
    checked: original
    note: "출처는 처음 온도가 f 인 해를 f 와 열핵의 합성곱으로 적는다. 이 항목은 그 식의 f 에 네 가지 처음 온도를 넣어 계산한다. 출처의 식은 계수 c² 이 있고, c = 1 이면 이 항목의 것이다. 64–65행은 해의 편도함수도 해라고 적는다. (1)의 (i)과 확인 질문 '(1)의 (ii)를 x 로 한 번 미분하면 무엇을 얻는가?'가 이것을 다항식인 해에서 보여 준다."
  - ref: lebl-diffyqs
    loc: "5.3절 Steady periodic solutions, 5.3.2 소절 Underground temperature oscillations (p.289–291)"
    checked: original
    note: "땅속의 온도를 깊이 x > 0 의 함수로 보고 u_t = ku_xx, u(0, t) = A₀cos(ωt) 의 유계인 해 A₀e^{−√(ω/(2k))x}cos(ωt − √(ω/(2k))x) 를 구한다. k = 1, ω = 2, A₀ = 1 로 두고 x 를 −x 로 바꾸면 예시 '커지지도 작아지지도 않고 옮겨 가는 물결'의 u(x, t) = exp(x)cos(x + 2t) 이다. 출처는 깊이마다 위상이 늦어진다고 설명하고, 이 예시는 온도가 0 인 점이 옮겨 가는 속도로 말한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
점은 $(x, t) \in \mathbb{R}^2$로 쓴다. 열방정식 $\partial_2 u = \partial_1\partial_1 u$의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]], 열핵 적분은 [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]], $\mathsf{K}_{4\pi t}$는 [[heat-kernel|열핵]]의 것이다. 아래의 처음 온도 $f$는 모두 연속이고, 모든 $a > 0$에 대하여 $|f(y)| \le A\exp(ay^2)$인 $A \ge 0$이 있다. 그래서 $f$의 열핵 적분 $u$는 $\mathbb{R} \times [0, \infty)$에서 정해진다.

1. (**다항식인 해**) $0$ 이상인 정수 $n$에 대하여
   $$
   \begin{aligned}
   &p_n(x, t) \\
   &\quad = \sum_{k} \frac{n!}{k!\,(n - 2k)!}\,x^{n-2k}\,t^k
   \end{aligned}
   $$
   로 정한다. 합은 $0 \le 2k \le n$인 정수 $k$ 전체에 걸친 유한 합이고, 계승은 [[factorial-from-zero|0부터의 계승]]의 것이다. 처음의 몇은
   $$
   \begin{aligned}
   p_0 &= 1, \quad p_1 = x, \\
   p_2 &= x^2 + 2t, \\
   p_3 &= x^3 + 6xt, \\
   p_4 &= x^4 + 12x^2t + 12t^2
   \end{aligned}
   $$
   이다.
   - (i) $n \ge 1$이면 $\mathbb{R}^2$에서 $\partial_1 p_n = n\,p_{n-1}$이다. $\partial_2 p_0 = \partial_2 p_1 = 0$이고 $n \ge 2$이면 $\partial_2 p_n = n(n - 1)\,p_{n-2}$이다. 따라서 $p_n$은 $\mathbb{R}^2$에서 열방정식의 해이다.
   - (ii) $f(x) = x^n$의 열핵 적분은 $t \ge 0$에서 $p_n$이다.
   - (iii) (열핵의 적률) $t > 0$이고 $k$가 $0$ 이상인 정수이면
     $$
     \begin{aligned}
     &\int_{-\infty}^{\infty} y^{2k}\,\mathsf{K}_{4\pi t}(y)\,dy \\
     &\quad = \frac{(2k)!}{k!}\,t^k
     \end{aligned}
     $$
     이고 왼쪽은 절대수렴한다.
2. (**지수함수와 코사인의 곱**) $c$, $\omega$가 실수이고 $f(x) = \exp(cx)\cos(\omega x)$이면 $t \ge 0$에서
   $$
   \begin{aligned}
   u(x, t) &= \exp\bigl(cx + (c^2 - \omega^2)t\bigr) \\
   &\quad \cdot \cos(\omega x + 2c\omega t)
   \end{aligned}
   $$
   이다.
3. (**두 봉우리**) $a > 0$, $d > 0$이고 $f(x) = \exp(-a(x - d)^2) + \exp(-a(x + d)^2)$이라 하자. $t \ge 0$에서 $r = \frac{1}{a} + 4t$로 두면 다음이 성립한다. $\cosh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이고, 증가와 감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다.
   - (i)
     $$
     \begin{aligned}
     &u(x, t) \\
     &\quad = \frac{2}{\sqrt{ar}}\exp\Bigl(-\frac{x^2 + d^2}{r}\Bigr) \\
     &\qquad \cdot \cosh\Bigl(\frac{2dx}{r}\Bigr)
     \end{aligned}
     $$
     이고 $u(-x, t) = u(x, t)$이다.
   - (ii) $r \ge 2d^2$이면, $x$에서의 값이 $u(x, t)$인 함수는 $[0, \infty)$에서 순감소이다. 봉우리는 $x = 0$에 하나이다.
   - (iii) $r < 2d^2$이면 $\xi > 0$인 실수 $\xi$가 있어 그 함수는 $[0, \xi]$에서 순증가, $[\xi, \infty)$에서 순감소이다. 봉우리는 $x = \xi$와 $x = -\xi$에 둘이다.

   따라서 $2ad^2 \le 1$이면 봉우리는 모든 시각에 하나이고, $2ad^2 > 1$이면
   $$
   t_* = \frac{2ad^2 - 1}{4a}
   $$
   일 때 $0 \le t < t_*$에서 둘, $t \ge t_*$에서 하나이다.
4. (**오래 지난 뒤의 온도**) $R > 0$이고 $f$가 연속이며 $|y| > R$이면 $f(y) = 0$이라 하자. 모든 실수 $x$와 $t > 0$에서
   $$
   \begin{aligned}
   &\Bigl|\sqrt{4\pi t}\,u(x, t) - \int_{-R}^{R} f(y)\,dy\Bigr| \\
   &\quad \le \frac{(|x| + R)^2}{4t}\int_{-R}^{R} |f(y)|\,dy
   \end{aligned}
   $$
   이다.
:::

:::english
Each initial temperature $f$ below is continuous, and for every $a > 0$ there is $A \ge 0$ with $|f(y)| \le A\exp(ay^2)$ for all $y$. Hence its heat kernel integral $u$ is defined on $\mathbb{R} \times [0, \infty)$.

1. (Polynomial solutions) For an integer $n \ge 0$ let $p_n(x, t)$ be the sum of $\frac{n!}{k!\,(n - 2k)!}\,x^{n-2k}t^k$ over the integers $k$ with $0 \le 2k \le n$.
   - (i) $\partial_1 p_n = n\,p_{n-1}$ for $n \ge 1$, $\partial_2 p_0 = \partial_2 p_1 = 0$, and $\partial_2 p_n = n(n - 1)\,p_{n-2}$ for $n \ge 2$. So $p_n$ solves the heat equation on $\mathbb{R}^2$.
   - (ii) The heat kernel integral of $x^n$ is $p_n$ for $t \ge 0$.
   - (iii) (Moments of the heat kernel) $\int_{-\infty}^{\infty} y^{2k}\,\mathsf{K}_{4\pi t}(y)\,dy = \frac{(2k)!}{k!}\,t^k$ for $t > 0$ and integers $k \ge 0$, with absolute convergence.
2. (Exponential times cosine) If $c, \omega$ are real and $f(x) = \exp(cx)\cos(\omega x)$, then $u(x, t) = \exp(cx + (c^2 - \omega^2)t)\cos(\omega x + 2c\omega t)$ for $t \ge 0$.
3. (Two peaks) Let $a, d > 0$, $f(x) = \exp(-a(x - d)^2) + \exp(-a(x + d)^2)$ and $r = \frac{1}{a} + 4t$.
   - (i) $u(x, t) = \frac{2}{\sqrt{ar}}\exp\bigl(-\frac{x^2 + d^2}{r}\bigr)\cosh\bigl(\frac{2dx}{r}\bigr)$, and $u(-x, t) = u(x, t)$.
   - (ii) If $r \ge 2d^2$, then $u(x, t)$ is strictly decreasing in $x$ on $[0, \infty)$.
   - (iii) If $r < 2d^2$, there is a real $\xi > 0$ such that $u(x, t)$ is strictly increasing in $x$ on $[0, \xi]$ and strictly decreasing on $[\xi, \infty)$.

   So there is one peak at all times if $2ad^2 \le 1$. If $2ad^2 > 1$, there are two peaks for $0 \le t < t_*$ and one for $t \ge t_*$, where $t_* = \frac{2ad^2 - 1}{4a}$.
4. (Temperature after a long time) Let $R > 0$ and let $f$ be continuous with $f(y) = 0$ for $|y| > R$. For all $x$ and $t > 0$, $\bigl|\sqrt{4\pi t}\,u(x, t) - \int_{-R}^{R} f\bigr| \le \frac{(|x| + R)^2}{4t}\int_{-R}^{R} |f|$.
:::

## 직관

앞의 정리들 덕분에 해를 구하는 일이 쉬워졌습니다. 적분을 계산하지 않아도, 처음 온도가 맞고 너무 빨리 자라지 않는 해를 어떻게든 하나 찾으면 그것이 답입니다. (1)과 (2)는 그렇게 얻습니다.

(1)에서 $x^2$은 어디서나 아래로 볼록하고 볼록한 정도가 같으므로 온도가 어디서나 같은 빠르기 $2$로 오릅니다. 그래서 $x^2 + 2t$입니다. 차수가 높아져도 해는 다항식입니다. 해를 알고 나면 거꾸로 적분값을 얻습니다. $x = 0$에서 읽은 것이 열핵의 적률입니다.

(2)에서 $\omega$만 있으면 물결이 제자리에서 줄어들고, $c$만 있으면 지수함수가 모양 그대로 커집니다. 둘이 함께 있으면 물결이 왼쪽이나 오른쪽으로 움직입니다. 물결의 한쪽 옆이 다른 쪽보다 크게 출렁이므로 큰 쪽의 열이 작은 쪽으로 밀려 들어오기 때문입니다.

(3)은 두 곳에서 데운 막대입니다. 봉우리는 저마다 낮아지며 넓어지고, 폭의 제곱을 나타내는 $r$이 $4t$만큼 늘어납니다. 봉우리의 폭이 둘 사이의 거리에 견주어 충분히 커지면 골이 메워져 하나가 됩니다. 그 순간이 $r = 2d^2$입니다. (4)는 더 오래 기다리면 봉우리가 몇 개였는지조차 중요하지 않다고 말합니다. 정해진 자리에서 볼 때 남는 것은 열의 전체 양뿐입니다.

## 증명

:::idea
(1)과 (2)는 적어 놓은 식이 해라는 것을 미분으로 확인하고 티호노프의 유일성 정리를 씁니다. (3)은 가우스 함수가 열핵의 상수배라는 것과 열핵의 반군 성질로 식을 얻은 뒤 도함수의 부호를 봅니다. (4)는 $0 \le 1 - \exp(-s) \le s$입니다.
:::

:::hint
$1 + |x| \le \exp(|x|)$이고 $n|x| \le ax^2 + \frac{n^2}{4a}$입니다. 그래서 다항식은 아무 양수 $a$로도 $\exp(ax^2)$의 상수배 이하입니다.
:::

:::hint
(3)에서 $y = \frac{2dx}{r}$로 두면 도함수의 부호는 $2d^2\sinh y - ry\cosh y$의 부호와 같습니다. $\cosh y$로 나눈 함수를 미분해 보세요.
:::

:::proof
처음 온도에 대한 첫 문장은 아래에서 하나씩 확인한다. $T > 0$이면 $4aT < 1$인 $a > 0$을 잡아 초깃값 문제의 정리를 $0 \le t \le T$에서 쓸 수 있으므로, $f$의 열핵 적분은 모든 $t \ge 0$에서 정해진다.

**1의 증명.** (i) $p_n$의 $k$번째 항을 $x$로 미분하면, $n - 2k \ge 1$일 때
$$
\begin{aligned}
&\frac{n!\,(n - 2k)}{k!\,(n - 2k)!}\,x^{n-2k-1}t^k \\
&\quad = n \cdot \frac{(n - 1)!}{k!\,(n - 1 - 2k)!} \\
&\qquad \cdot x^{n-1-2k}t^k
\end{aligned}
$$
이고 $n = 2k$일 때 $0$이다. $0 \le 2k \le n - 1$인 $k$에 걸쳐 더하면 $n\,p_{n-1}$이다. $n \ge 2$일 때 $t$로 미분하면 $k = 0$인 항은 $0$이고, $k \ge 1$이면 $j = k - 1$로 두어
$$
\begin{aligned}
&\frac{n!\,k}{k!\,(n - 2k)!}\,x^{n-2k}t^{k-1} \\
&\quad = n(n - 1) \\
&\qquad \cdot \frac{(n - 2)!}{j!\,(n - 2 - 2j)!} \\
&\qquad \cdot x^{n-2-2j}t^j
\end{aligned}
$$
를 얻는다. $0 \le 2j \le n - 2$에 걸쳐 더하면 $n(n - 1)\,p_{n-2}$이다. $p_0 = 1$, $p_1 = x$는 $t$에 무관하다. $\partial_1$에 대한 식을 두 번 쓰면 $n \ge 2$에서 $\partial_1\partial_1 p_n = n(n - 1)\,p_{n-2} = \partial_2 p_n$이고, $n \le 1$이면 양쪽이 $0$이다. 다항함수이므로 편도함수들은 연속이다.

(ii) $T > 0$, $a > 0$이라 하자. $0 \le t \le T$에서 $|p_n(x, t)| \le p_n(|x|, T) \le C(1 + |x|)^n$이고, 여기서 $C = p_n(1, T)$는 계수에 $T^k$을 곱한 것의 합이다. $1 + |x| \le \exp(|x|)$이고 $n|x| \le ax^2 + \frac{n^2}{4a}$이므로([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)과 (4))
$$
\begin{aligned}
&|p_n(x, t)| \\
&\quad \le C\exp\Bigl(\frac{n^2}{4a}\Bigr)\exp(ax^2)
\end{aligned}
$$
이다. $p_n(x, 0) = x^n$이므로 $f$에 대한 첫 문장도 확인되었다. $4aT < 1$이게 $a$를 잡고 [[tychonoff-uniqueness-theorem|티호노프의 유일성 정리]]의 (3)의 (i)을 쓰면 $0 \le t \le T$에서 $p_n$은 $f$의 열핵 적분이다. $T$는 아무 양수이다.

(iii) (ii)를 $n = 2k$, $x = 0$으로 쓴다. $p_{2k}(0, t)$에서 남는 것은 $x$의 지수가 $0$인 항 $\frac{(2k)!}{k!}\,t^k$이고, $\mathsf{K}_{4\pi t}$는 짝함수이다. 열핵 적분은 절대수렴한다.

**2의 증명.** 오른쪽의 식을 $U(x, t)$, 지수함수인 인수를 $e$, 코사인의 변수를 $\theta = \omega x + 2c\omega t$라 하자.
$$
\begin{aligned}
\partial_1 U &= e\,(c\cos\theta - \omega\sin\theta), \\
\partial_1\partial_1 U &= e\,\bigl((c^2 - \omega^2)\cos\theta \\
&\qquad - 2c\omega\sin\theta\bigr), \\
\partial_2 U &= e\,\bigl((c^2 - \omega^2)\cos\theta \\
&\qquad - 2c\omega\sin\theta\bigr)
\end{aligned}
$$
이므로 $U$는 $\mathbb{R}^2$에서 열방정식의 해이고 $U(x, 0) = f(x)$이다. $T > 0$, $a > 0$이면 $0 \le t \le T$에서
$$
\begin{aligned}
&|U(x, t)| \\
&\quad \le \exp(|c||x| + c^2T) \\
&\quad \le \exp\Bigl(c^2T + \frac{c^2}{4a}\Bigr) \\
&\qquad \cdot \exp(ax^2)
\end{aligned}
$$
이다. $t = 0$에서 읽으면 $f$에 대한 첫 문장이다. (1)의 (ii)에서처럼 티호노프의 유일성 정리를 쓴다.

**3의 증명.** (i) $s = \frac{1}{4a}$로 두면 $\exp(-ay^2) = \sqrt{4\pi s}\,\mathsf{K}_{4\pi s}(y)$이다. [[heat-kernel|열핵]]의 (4)에 의해 $\exp(-ay^2)$의 열핵 적분은 $t > 0$에서
$$
\begin{aligned}
&\sqrt{4\pi s}\,\mathsf{K}_{4\pi(s + t)}(x) \\
&\quad = \sqrt{\frac{s}{s + t}}\exp\Bigl(-\frac{x^2}{4(s + t)}\Bigr) \\
&\quad = \frac{1}{\sqrt{ar}}\exp\Bigl(-\frac{x^2}{r}\Bigr)
\end{aligned}
$$
이고, $t = 0$에서도 이 식은 맞다. $4(s + t) = r$이고 $\frac{s}{s + t} = \frac{1}{ar}$이기 때문이다. $f$는 유계이다. 초깃값 문제의 (6)의 (i)과 (ii)에 의해
$$
\begin{aligned}
&u(x, t) = \frac{1}{\sqrt{ar}} \\
&\quad \cdot \Bigl(\exp\Bigl(-\frac{(x - d)^2}{r}\Bigr) \\
&\qquad + \exp\Bigl(-\frac{(x + d)^2}{r}\Bigr)\Bigr)
\end{aligned}
$$
이고, $(x \mp d)^2 = x^2 + d^2 \mp 2dx$이므로 (i)의 식이다. $\cosh$는 짝함수이다.

(ii), (iii) $t$를 고정하고 $y = \frac{2dx}{r}$로 쓰자. (i)의 식을 $x$로 미분하면([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (4))
$$
\begin{aligned}
\partial_1 u &= \frac{2}{\sqrt{ar}}\exp\Bigl(-\frac{x^2 + d^2}{r}\Bigr) \\
&\quad \cdot \frac{\cosh y}{dr}\,\varphi(y), \\
\varphi(y) &= 2d^2\,\frac{\sinh y}{\cosh y} - ry
\end{aligned}
$$
이다. $\frac{2x}{r} = \frac{ry}{dr}$이고 $\frac{2d}{r} = \frac{2d^2}{dr}$이라는 것을 썼다. $\cosh y \ge 1$이므로 $\partial_1 u$의 부호는 $\varphi(y)$의 부호와 같다. $(\cosh y)^2 - (\sinh y)^2 = 1$이므로
$$
\varphi'(y) = \frac{2d^2}{(\cosh y)^2} - r
$$
이다. $y \ge 0$에서 $\cosh$는 순증가이므로 $\varphi'$은 $[0, \infty)$에서 순감소이다. $\varphi(0) = 0$, $\varphi'(0) = 2d^2 - r$이다.

$r \ge 2d^2$이면 $y > 0$에서 $\varphi'(y) < \varphi'(0) \le 0$이므로 $y > 0$에서 $\varphi(y) < 0$이다. 따라서 $x > 0$에서 $\partial_1 u < 0$이고, $u(\cdot, t)$는 연속이므로 $[0, \infty)$에서 순감소이다.

$r < 2d^2$이면 $\varphi'(0) > 0$이다. $\cosh y \ge \frac{1}{2}\exp(y) \ge \frac{y}{2}$이므로 $y$가 크면 $\varphi'(y) < 0$이고, [[intermediate-value-theorem|사잇값 정리]]와 $\varphi'$의 순감소에 의해 $\varphi'(y_1) = 0$인 $y_1 > 0$이 하나 있어 $\varphi$는 $[0, y_1]$에서 순증가, $[y_1, \infty)$에서 순감소이다. $\varphi(y_1) > 0$이고, $\sinh y < \cosh y$이므로 $y \ge \frac{2d^2}{r}$이면 $\varphi(y) < 0$이다. 다시 사잇값 정리에 의해 $\varphi(y_0) = 0$인 $y_0 > y_1$이 하나 있고, $0 < y < y_0$에서 $\varphi(y) > 0$, $y > y_0$에서 $\varphi(y) < 0$이다. $\xi = \frac{ry_0}{2d}$로 두면 (iii)이다.

$r = \frac{1}{a} + 4t$이므로 $r \ge 2d^2$은 $4at \ge 2ad^2 - 1$과 같은 말이다. 마지막 문장은 여기서 나온다.

**4의 증명.** $f$는 유계이다. $|y| > R$에서 $f(y) = 0$이므로
$$
\begin{aligned}
&\int_{-R}^{R} f(y)\,dy - \sqrt{4\pi t}\,u(x, t) \\
&\quad = \int_{-R}^{R} \Bigl(1 - \exp\Bigl(-\frac{(x - y)^2}{4t}\Bigr)\Bigr) \\
&\qquad\quad \cdot f(y)\,dy
\end{aligned}
$$
이다. $s \ge 0$이면 $0 \le 1 - \exp(-s) \le s$이고(지수함수의 덧셈 법칙의 (4)), $|y| \le R$이면 $|x - y| \le |x| + R$이다. 절댓값을 붙여 적분하면 결론이다.
:::

## 예시와 반례

:::example[열핵의 넷째 적률]
$t = \frac{1}{2}$이면 $\mathsf{K}_{2\pi}(y) = \frac{1}{\sqrt{2\pi}}\exp(-\frac{y^2}{2})$입니다. (1)의 (iii)을 $k = 1$, $2$, $3$으로 쓰면
$$
\begin{aligned}
\int_{-\infty}^{\infty} y^2\,\mathsf{K}_{2\pi}(y)\,dy &= 1, \\
\int_{-\infty}^{\infty} y^4\,\mathsf{K}_{2\pi}(y)\,dy &= 3, \\
\int_{-\infty}^{\infty} y^6\,\mathsf{K}_{2\pi}(y)\,dy &= 15
\end{aligned}
$$
입니다. 부분적분을 되풀이하지 않고 다항식 $p_2$, $p_4$, $p_6$의 계수만 읽었습니다.
:::

:::example[커지지도 작아지지도 않고 옮겨 가는 물결]
(2)에서 $c = \omega = 1$이면 $c^2 - \omega^2 = 0$이므로
$$
u(x, t) = \exp(x)\cos(x + 2t)
$$
입니다. 정해진 자리에서 온도는 $-\exp(x)$와 $\exp(x)$ 사이를 주기 $\pi$로 오르내리고, 출렁이는 폭은 시간이 지나도 그대로입니다. 온도가 $0$인 점들은 속도 $2$로 왼쪽으로, 곧 출렁임이 작은 쪽으로 옮겨 갑니다.
:::

:::example[두 봉우리가 합쳐지는 시각의 계산]
$a = 1$, $d = 2$이면 $2ad^2 = 8$이고 $t_* = \frac{7}{4}$입니다. 처음에는 $u(2, 0) = 1 + \exp(-16)$이고 가운데는 $u(0, 0) = 2\exp(-4) \approx 0.0366$으로 깊은 골입니다. $t = 1$이면 $r = 5$이고 $u(0, 1) \approx 0.4019$, $u(\frac{3}{2}, 1) \approx 0.4640$이어서 골이 얕아졌지만 아직 남아 있습니다. $t = \frac{7}{4}$이면 $r = 8 = 2d^2$이 되어 골이 사라지고, 가운데의 온도는 $\frac{1}{\sqrt{2}}\exp(-\frac{1}{2}) \approx 0.4289$입니다.
:::

:::counterexample[자리를 시각과 함께 옮기며 본 온도]
(4)의 오른쪽에는 $x$가 들어 있습니다. $f$의 적분이 $I \ne 0$일 때 $x = \sqrt{4t}$로 자리를 함께 옮기면, $|y| \le R$에서 $\frac{(x - y)^2}{4t}$는 $t$가 커질 때 $1$로 가므로 $\sqrt{4\pi t}\,u(\sqrt{4t}, t)$는 $I$가 아니라 $\frac{I}{e}$로 갑니다. (4)가 $\int f$에 가깝다고 말하는 것은 $|x|$가 $\sqrt{t}$보다 훨씬 작은 자리에서입니다.
:::

## 확인 질문

:::check[(1)의 (ii)를 x 로 한 번 미분하면 무엇을 얻는가?]
$u = p_n$이면 $\partial_1 u = n\,p_{n-1}$이고, 이것은 $nx^{n-1}$의 열핵 적분입니다. 처음 온도를 미분한 것을 흘린 결과와 흘린 결과를 미분한 것이 같다는 뜻입니다. 열핵 적분은 평행이동과 어울리므로 자연스러운 일입니다.
:::

:::check[(3)에서 두 봉우리의 자리는 언제나 처음의 자리 d 보다 안쪽인가?]
그렇습니다. $x \ge d$이면 $y = \frac{2dx}{r} \ge \frac{2d^2}{r}$이고, 증명에서 본 대로 그때 $\varphi(y) < 0$입니다. 따라서 $x \ge d$에서 온도는 $x$에 대하여 순감소이고 $\xi < d$입니다. $t = 0$에서도 그렇습니다. 다른 봉우리의 꼬리가 더해져 꼭대기가 조금 안쪽으로 밀립니다.
:::
