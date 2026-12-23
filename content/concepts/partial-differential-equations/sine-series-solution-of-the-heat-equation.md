---
title: 사인 급수와 코사인 급수로 만든 열방정식의 해
title_en: Trigonometric Series Solutions of the Heat Equation
aliases: [열방정식의 급수해, 사인 급수로 만든 해, 코사인 급수로 만든 해, Fourier series solution of the heat equation, sine series solution, smoothing effect of the heat equation]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35C10", "42A16"]
level: undergrad
summary: "계수가 유계이기만 하면 exp(−n²t)cos nx, exp(−n²t)sin nx 의 무한 합은 t > 0 에서 몇 번이든 연속미분가능한 열방정식의 해이다. 항별로 편미분해도 되고, 꼬리는 지수함수로 줄어든다. 계수의 절댓값의 급수가 수렴하면 t = 0 까지 연속이다. 구간 [0, π] 위의 연속함수의 사인 계수와 코사인 계수를 실수로 정하고 푸리에 계수와의 관계를 적는다."
requires: [euclidean-metric-on-rn, partial-differential-equation, k-times-continuously-differentiable, sum-of-a-series, absolute-convergence, cosine-and-sine, exponential-function, riemann-integral, fourier-coefficients, periodic-function, complex-field, even-and-odd-functions, partial-derivative, derivatives-of-cosine-and-sine, ratio-test-for-series, termwise-partial-differentiation-of-series, periodicity-of-trigonometric-functions, linearity-of-the-integral, monotonicity-of-the-integral, fourier-cosine-and-sine-series, integral-of-complex-valued-function, trigonometric-polynomial]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Separation of Variables 절, Cartesian Coordinates 소절, heat.tex:1241–1323 (급수해, 수렴의 확인, Remark)"
    checked: original
    note: "계수 4, 텐트 모양 초기 온도의 사인 급수해에서, Σ 4/(π(2m − 1)²) 로 눌러 t = 0 까지 연속임을 보이고, t ≥ ε 에서 (2m − 1)^k e^{−4(2m−1)²ε} 의 급수가 비 판정법으로 수렴한다는 것으로 항별 편미분을 정당화한다. 이어지는 Remark 는 같은 논법으로 몇 번이든 미분가능하다고 적는다. 이 항목의 (1)은 같은 논법을 유계인 계수 전체에, (3)은 절댓값의 급수가 수렴하는 계수에 쓴 것이다. 확인 질문 '편미분을 여러 번 하면 항이 커지는데도 급수가 수렴하는 까닭은 무엇인가?'의 답도 비 판정법을 쓰는 이 논법이다."
  - ref: trench-differential-equations-bvp
    loc: "12.1절 The Heat Equation, book/chapters/12/12.1.tex:125–148 (Definition 12.1.1), 155–189 (Theorem 12.1.2 와 그 앞뒤), 12.1.tex:661–708 (Exercise 12.1.54)"
    checked: original
    note: "급수를 'formal solution' 으로 정하고 실제 해가 되는 조건을 따로 말한다. 한 변수씩 항별로 미분하는 정리를 증명 없이 적고, t > 0 에서 u_x, u_xx, u_t 를 항별로 얻는 것을 연습문제 12.1.54 에서 단계별로 확인하게 한다. 그 연습문제는 같은 논법을 되풀이하면 몇 번이든 항별로 미분할 수 있다고 덧붙인다."
  - ref: lebl-diffyqs
    loc: "4.6절 PDEs, separation of variables, and the heat equation, 4.6.2 소절 Separation of variables (p.238); 4.4절 Sine and cosine series, Theorem 4.4.1 (p.220)"
    checked: original
    note: "초기 온도에 뛰는 곳이나 꺾인 곳이 있어도 t > 0 에서는 계수가 1/n^p 보다 빨리 0 으로 가므로 원하는 만큼 매끄럽다고 설명한다. (1)의 매끄러움이다. Theorem 4.4.1 은 [0, L] 위의 함수를 홀함수와 짝함수로 넓힌 주기함수의 푸리에 계수를 [0, L] 위의 적분으로 적고, 그 급수를 sine series, cosine series 라 부른다. L = π 이면 이 항목의 b_n(φ), a_m(φ) 의 식이고, 넓힌 함수의 계수와의 관계가 (5)의 (ii)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 점을 $(x, t)$로 쓴다. 열방정식 $\partial_2 u = \partial_1\partial_1 u$의 해와 번호 열 $\gamma$에 대한 $\partial_\gamma$는 [[partial-differential-equation|편미분방정식과 고전적 해]], $m$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. 급수의 합의 기호는 [[sum-of-a-series]], 절대수렴은 [[absolute-convergence]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], 지수함수는 [[exponential-function]]의 것이다.

$\alpha_0$이 실수이고 $(\alpha_n)$, $(\beta_n)$이 실수열이며, $0$ 이상인 실수 $B$가 있어 모든 자연수 $n$에서 $|\alpha_n| \le B$, $|\beta_n| \le B$라 하자. 자연수 $n$에 대하여
$$
\begin{aligned}
f_n(x, t) &= \exp(-n^2t)\bigl(\alpha_n\cos(nx) \\
&\qquad + \beta_n\sin(nx)\bigr)
\end{aligned}
$$
로 두고, 이 급수가 수렴하는 점에서
$$
u(x, t) = \frac{\alpha_0}{2} + \sum_{n=1}^{\infty} f_n(x, t)
$$
로 쓴다.

1. ($t > 0$에서의 해) 모든 실수 $x$와 $t > 0$에서 $(f_n(x, t))$의 급수는 절대수렴한다. 이렇게 정한 $u : \mathbb{R} \times (0, \infty) \to \mathbb{R}$는 $0$ 이상인 모든 정수 $m$에서 $m$번 연속미분가능하고 열방정식의 해이며, $u(x + 2\pi, t) = u(x, t)$이다. 길이가 $1$ 이상이고 항이 $1$이나 $2$인 모든 번호 열 $\gamma$에서
   $$
   \partial_\gamma u = \sum_{n=1}^{\infty} \partial_\gamma f_n
   $$
   이다. 특히 $t > 0$에서
   $$
   \begin{aligned}
   \partial_1 u &= \sum_{n=1}^{\infty} n\exp(-n^2t) \\
   &\quad \cdot \bigl(\beta_n\cos(nx) \\
   &\qquad - \alpha_n\sin(nx)\bigr), \\
   \partial_2 u &= \partial_1\partial_1 u \\
   &= -\sum_{n=1}^{\infty} n^2 f_n(x, t)
   \end{aligned}
   $$
   이다.
2. (꼬리의 어림) $N$이 $0$ 이상인 정수이면 모든 실수 $x$와 $t > 0$에서
   $$
   \begin{aligned}
   &\Bigl|u(x, t) - \frac{\alpha_0}{2} - \sum_{n=1}^{N} f_n(x, t)\Bigr| \\
   &\quad \le \frac{2B\exp(-(N + 1)^2t)}{1 - \exp(-t)}
   \end{aligned}
   $$
   이다. $N = 0$이면 왼쪽의 합은 $0$이다. $n \ge 1$인 모든 $\alpha_n$이 $0$이거나 모든 $\beta_n$이 $0$이면 오른쪽의 $2B$를 $B$로 바꿀 수 있다.
3. ($t = 0$까지 연속인 경우) $n$번째 항이 $|\alpha_n| + |\beta_n|$인 급수가 수렴하면, $(f_n(x, t))$의 급수는 $t \ge 0$인 모든 점에서 절대수렴하고, $u : \mathbb{R} \times [0, \infty) \to \mathbb{R}$는 연속이며, 모든 실수 $x$에서
   $$
   \begin{aligned}
   u(x, 0) &= \frac{\alpha_0}{2} + \sum_{n=1}^{\infty} \bigl(\alpha_n\cos(nx) \\
   &\qquad + \beta_n\sin(nx)\bigr)
   \end{aligned}
   $$
   이다.
4. (사인만 있을 때와 코사인만 있을 때) $x$는 실수이고 $t > 0$이다.
   - (i) $\alpha_0 = 0$이고 모든 $\alpha_n$이 $0$이면 $u(-x, t) = -u(x, t)$이고 $u(0, t) = u(\pi, t) = 0$이다.
   - (ii) 모든 $\beta_n$이 $0$이면 $u(-x, t) = u(x, t)$이고 $\partial_1 u(0, t) = \partial_1 u(\pi, t) = 0$이다.

**구간 위의 함수의 사인 계수와 코사인 계수.** $\varphi : [0, \pi] \to \mathbb{R}$가 연속함수일 때, 자연수 $n$과 $0$ 이상인 정수 $m$에 대하여 실수
$$
\begin{aligned}
b_n(\varphi) &= \frac{2}{\pi}\int_0^\pi \varphi(x)\sin(nx)\,dx, \\
a_m(\varphi) &= \frac{2}{\pi}\int_0^\pi \varphi(x)\cos(mx)\,dx
\end{aligned}
$$
를 $\varphi$의 **사인 계수**, **코사인 계수**라 한다. [[riemann-integral|리만 적분]]이고, 연속함수이므로 적분이 있다. [[fourier-coefficients|푸리에 계수]]의 $a_m(f)$, $b_n(f)$는 $\mathbb{R}$ 위의 복소수값 함수 $f$에 대한 복소수이고, 여기서는 $[0, \pi]$ 위의 실함수에 대한 실수이다. 둘의 관계가 (5)의 (ii)이다.

5. (두 계수의 성질) $\varphi, \chi : [0, \pi] \to \mathbb{R}$가 연속이고 $c$가 실수이며, $n$은 자연수, $m$은 $0$ 이상인 정수이다.
   - (i) $b_n(\varphi + c\chi) = b_n(\varphi) + c\,b_n(\chi)$이고 $a_m(\varphi + c\chi) = a_m(\varphi) + c\,a_m(\chi)$이다. 실수 $K$가 $[0, \pi]$의 모든 $x$에서 $|\varphi(x)| \le K$를 만족하면 $|b_n(\varphi)| \le 2K$, $|a_m(\varphi)| \le 2K$이다.
   - (ii) $f : \mathbb{R} \to \mathbb{R}$가 연속인 $2\pi$-[[periodic-function|주기함수]]이고 $[0, \pi]$에서 $f = \varphi$라 하자. $f$가 홀함수이면 $a_m(\iota \circ f) = 0$이고 $b_n(\iota \circ f) = \iota(b_n(\varphi))$이다. $f$가 짝함수이면 $a_m(\iota \circ f) = \iota(a_m(\varphi))$이고 $b_n(\iota \circ f) = 0$이다. $\iota$는 [[complex-field]]의 것이고 짝함수와 홀함수는 [[even-and-odd-functions|짝함수와 홀함수]]의 것이다.
   - (iii) $N$이 자연수이고 $c_1, \dots, c_N$이 실수라 하자. $[0, \pi]$에서 $\varphi(x) = \sum_{k=1}^{N} c_k\sin(kx)$이면, $n \le N$에서 $b_n(\varphi) = c_n$이고 $n > N$에서 $b_n(\varphi) = 0$이다. $c_0$도 실수이고 $[0, \pi]$에서 $\varphi(x) = c_0/2 + \sum_{k=1}^{N} c_k\cos(kx)$이면, $m \le N$에서 $a_m(\varphi) = c_m$이고 $m > N$에서 $a_m(\varphi) = 0$이다.
:::

:::english
Write points of $\mathbb{R}^2$ as $(x, t)$. Let $\alpha_0$ be a real number, let $(\alpha_n)$, $(\beta_n)$ be real sequences, and let $B \ge 0$ satisfy $|\alpha_n| \le B$ and $|\beta_n| \le B$ for all natural numbers $n$. Put $f_n(x, t) = \exp(-n^2t)\bigl(\alpha_n\cos(nx) + \beta_n\sin(nx)\bigr)$ and, where the series converges, $u(x, t) = \frac{\alpha_0}{2} + \sum_{n=1}^{\infty} f_n(x, t)$.

1. (A solution for $t > 0$) For all real $x$ and $t > 0$ the series of $(f_n(x, t))$ converges absolutely. The function $u : \mathbb{R} \times (0, \infty) \to \mathbb{R}$ is $m$ times continuously differentiable for every integer $m \ge 0$, solves the heat equation $\partial_2 u = \partial_1\partial_1 u$, and satisfies $u(x + 2\pi, t) = u(x, t)$. For every index sequence $\gamma$ of length at least $1$ with entries $1$ or $2$ we have $\partial_\gamma u = \sum_{n=1}^{\infty} \partial_\gamma f_n$; in particular $\partial_1 u = \sum_{n=1}^{\infty} n\exp(-n^2t)\bigl(\beta_n\cos(nx) - \alpha_n\sin(nx)\bigr)$ and $\partial_2 u = \partial_1\partial_1 u = -\sum_{n=1}^{\infty} n^2 f_n(x, t)$.
2. (Estimate of the tail) For every integer $N \ge 0$, all real $x$ and $t > 0$, the difference of $u(x, t)$ and $\frac{\alpha_0}{2} + \sum_{n=1}^{N} f_n(x, t)$ has absolute value at most $2B\exp(-(N + 1)^2t)/(1 - \exp(-t))$. If all $\alpha_n$ with $n \ge 1$ are $0$, or all $\beta_n$ are $0$, then $2B$ may be replaced by $B$.
3. (Continuity up to $t = 0$) If the series with $n$th term $|\alpha_n| + |\beta_n|$ converges, then the series of $(f_n(x, t))$ converges absolutely wherever $t \ge 0$, the function $u : \mathbb{R} \times [0, \infty) \to \mathbb{R}$ is continuous, and $u(x, 0) = \frac{\alpha_0}{2} + \sum_{n=1}^{\infty} \bigl(\alpha_n\cos(nx) + \beta_n\sin(nx)\bigr)$ for all real $x$.
4. (Sines only, cosines only) Let $t > 0$. (i) If $\alpha_0 = 0$ and all $\alpha_n = 0$, then $u(-x, t) = -u(x, t)$ and $u(0, t) = u(\pi, t) = 0$. (ii) If all $\beta_n = 0$, then $u(-x, t) = u(x, t)$ and $\partial_1 u(0, t) = \partial_1 u(\pi, t) = 0$.

For a continuous $\varphi : [0, \pi] \to \mathbb{R}$, a natural number $n$ and an integer $m \ge 0$, the real numbers $b_n(\varphi) = \frac{2}{\pi}\int_0^\pi \varphi(x)\sin(nx)\,dx$ and $a_m(\varphi) = \frac{2}{\pi}\int_0^\pi \varphi(x)\cos(mx)\,dx$ are called the **sine coefficients** and **cosine coefficients** of $\varphi$.

5. (Properties of the two coefficients) Let $\varphi, \chi : [0, \pi] \to \mathbb{R}$ be continuous and $c$ real. (i) $b_n(\varphi + c\chi) = b_n(\varphi) + c\,b_n(\chi)$ and $a_m(\varphi + c\chi) = a_m(\varphi) + c\,a_m(\chi)$; if $|\varphi| \le K$ on $[0, \pi]$, then $|b_n(\varphi)| \le 2K$ and $|a_m(\varphi)| \le 2K$. (ii) Let $f : \mathbb{R} \to \mathbb{R}$ be continuous and $2\pi$-periodic with $f = \varphi$ on $[0, \pi]$. If $f$ is odd, then $a_m(\iota \circ f) = 0$ and $b_n(\iota \circ f) = \iota(b_n(\varphi))$; if $f$ is even, then $a_m(\iota \circ f) = \iota(a_m(\varphi))$ and $b_n(\iota \circ f) = 0$. (iii) If $\varphi(x) = \sum_{k=1}^{N} c_k\sin(kx)$ on $[0, \pi]$ with real $c_k$, then $b_n(\varphi) = c_n$ for $n \le N$ and $b_n(\varphi) = 0$ for $n > N$. If $\varphi(x) = c_0/2 + \sum_{k=1}^{N} c_k\cos(kx)$ on $[0, \pi]$, then $a_m(\varphi) = c_m$ for $m \le N$ and $a_m(\varphi) = 0$ for $m > N$.
:::

## 직관

변수분리해 $\exp(-n^2t)\cos(nx)$와 $\exp(-n^2t)\sin(nx)$에 수를 곱해 더하면 다시 해가 됩니다. 유한 개를 더할 때는 따질 것이 없습니다. 무한히 많이 더할 때는 합이 수렴하는지, 항마다 편미분해서 더해도 되는지를 물어야 합니다.

여기서 $\exp(-n^2t)$가 일을 합니다. $t > 0$이면 이 수는 $n$이 커질 때 $n$의 어떤 거듭제곱보다도 빨리 $0$으로 갑니다. $x$로 한 번 편미분하면 $n$이, $t$로 한 번 편미분하면 $n^2$이 곱해지지만, 몇 번을 편미분해도 $n$의 거듭제곱이 붙을 뿐이라 급수는 그대로 수렴합니다. 그래서 계수는 유계이기만 하면 되고, 결과는 몇 번이든 미분할 수 있습니다. 처음 온도 분포가 꺾여 있어도 $t > 0$이면 매끄러워진다는 말의 근거가 이것입니다.

$t = 0$에서는 이 도움이 사라집니다. $\exp(0) = 1$이므로 급수는 계수만으로 수렴해야 합니다. (3)은 계수의 절댓값의 급수가 수렴한다는 더 센 가정을 두어 $t = 0$까지 연속임을 보입니다. 연속함수의 푸리에 계수가 언제나 이 가정을 만족하지는 않으므로, 아무 연속인 초깃값을 다루려면 다른 논법이 필요합니다.

(2)는 오래 지난 뒤의 모습을 알려 줍니다. $t$가 크면 $N$이 작아도 꼬리가 아주 작아서 처음 몇 항이 해를 거의 정합니다.

## 증명

:::idea
$t > \delta$인 곳에서는 몇 번 편미분한 $n$번째 항도 $2Bn^j\exp(-n\delta)$ 이하입니다. 이 수들의 급수는 비 판정법으로 수렴하므로 항별 편미분의 정리를 쓸 수 있습니다.
:::

:::hint
$f_n$을 $x$로 $p$번, $t$로 $q$번 편미분하면 어떤 꼴이 되는지 보고, 계수의 크기를 $n^{p+2q}B$로 어림하세요.
:::

:::hint
(2)에서는 $n \ge N + 1$일 때 $n^2 \ge (N + 1)^2 + (n - N - 1)$임을 쓰고 등비급수로 만드세요.
:::

:::proof
$a$, $b$가 실수이면 $|\cos|$와 $|\sin|$이 $1$ 이하이므로 $|a\cos(nx) + b\sin(nx)| \le |a| + |b|$이다. 이것을 거듭 쓴다.

**1의 증명.** *편도함수의 꼴.* 자연수 $n$을 정하자. 실수 $a$, $b$에 대하여
$$
\begin{aligned}
h(x, t) &= \exp(-n^2t)\bigl(a\cos(nx) \\
&\qquad + b\sin(nx)\bigr)
\end{aligned}
$$
이면
$$
\begin{aligned}
\partial_1 h &= \exp(-n^2t)\bigl(nb\cos(nx) \\
&\qquad - na\sin(nx)\bigr), \\
\partial_2 h &= \exp(-n^2t)\bigl(-n^2a\cos(nx) \\
&\qquad - n^2b\sin(nx)\bigr)
\end{aligned}
$$
이다([[partial-derivative|편도함수]]의 정의에 따라 한 변수를 고정하고 미분한다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 지수함수의 (3)). 둘 다 같은 꼴이다. $\gamma$가 번호 열이고 그 항에 $1$이 $p$번, $2$가 $q$번 나오면, 길이에 대한 귀납으로 $\partial_\gamma f_n$은 $\mathbb{R}^2$의 모든 점에서 있고
$$
\begin{aligned}
&\partial_\gamma f_n(x, t) \\
&\quad = \exp(-n^2t)\bigl(a\cos(nx) \\
&\qquad + b\sin(nx)\bigr), \\
&|a| \le n^{p+2q}B, \quad |b| \le n^{p+2q}B
\end{aligned}
$$
인 실수 $a$, $b$가 있다. 이런 함수는 연속이므로 $f_n$은 모든 $m$에서 $m$번 연속미분가능하다(편미분방정식과 고전적 해의 (1)의 (iii)).

*국소적으로 지배된다.* $G = \mathbb{R} \times (0, \infty)$라 하고 번호 열 $\gamma$를 정하자. $j = p + 2q$로 둔다. $\delta > 0$에 대하여 $G_\delta = \mathbb{R} \times (\delta, \infty)$는 열린집합이고, 이런 집합들의 합집합은 $G$이다. $G_\delta$의 점에서 $n^2t \ge n\delta$이므로
$$
\begin{gathered}
|\partial_\gamma f_n(x, t)| \le M_n, \\
M_n = 2Bn^j\exp(-n\delta)
\end{gathered}
$$
이다. $n^j\exp(-n\delta) > 0$이고 이웃한 두 항의 비
$$
\Bigl(\frac{n + 1}{n}\Bigr)^{j}\exp(-\delta)
$$
는 $\exp(-\delta) < 1$로 수렴하므로, [[ratio-test-for-series|급수의 비 판정법]]의 (2)에 의해 $(M_n)$의 급수는 수렴한다. [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]의 (1)에 의해 $(\partial_\gamma f_n)$은 $G$에서 국소적으로 지배된다.

$\gamma$가 아무 번호 열이었으므로 급수의 항별 편미분의 (2)와 (5)를 쓸 수 있다. $G$의 모든 점에서 급수는 절대수렴하고, 그 합은 모든 $m$에서 $m$번 연속미분가능하며 항별로 편미분된다. $u$는 이 합에 상수 $\alpha_0/2$를 더한 함수이고 상수함수의 편도함수는 $0$이므로, 길이가 $1$ 이상인 $\gamma$에서 $\partial_\gamma u = \sum_{n=1}^{\infty}\partial_\gamma f_n$이다. $\partial_1$, $\partial_2$, $\partial_1\partial_1$에 앞의 꼴을 넣으면 마지막 식들이고, $\partial_2 f_n = \partial_1\partial_1 f_n = -n^2f_n$이므로 $u$는 열방정식의 해이다. 항마다 $x$에 대하여 $2\pi$-주기이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)) $u$도 그렇다.

**2의 증명.** $n \ge N + 1$이고 $j = n - (N + 1)$이면 $j$는 $0$ 이상인 정수이고
$$
\begin{aligned}
n^2 &= (N + 1)^2 + 2(N + 1)j + j^2 \\
&\ge (N + 1)^2 + j
\end{aligned}
$$
이므로 $|f_n(x, t)| \le 2B\exp(-(N + 1)^2t)\exp(-t)^{j}$이다. 왼쪽 차의 절댓값은 $\sum_{n=N+1}^{\infty}|f_n(x, t)|$ 이하이고([[sum-of-a-series|급수의 합의 기호]]의 (2)와 (5)), $0 < \exp(-t) < 1$이므로 이 합은 등비급수로 눌러 $2B\exp(-(N + 1)^2t)/(1 - \exp(-t))$ 이하이다(같은 항목의 (4)의 (iii), (6), (7)). $n \ge 1$인 $\alpha_n$이 모두 $0$이거나 $\beta_n$이 모두 $0$이면 $|f_n(x, t)| \le B\exp(-n^2t)$이므로 $2B$ 대신 $B$를 쓴다.

**3의 증명.** $t \ge 0$이면 $\exp(-n^2t) \le 1$이므로 $|f_n(x, t)| \le |\alpha_n| + |\beta_n|$이다. 급수의 항별 편미분의 (1)을 $X = \mathbb{R} \times [0, \infty)$와 $\mathcal{U} = \{X\}$에 쓰면 $(f_n)$은 $X$에서 국소적으로 지배되고, $f_n$은 연속이므로 (2)에 의해 급수는 절대수렴하고 합은 연속이다. $t = 0$을 넣으면 마지막 식이다.

**4의 증명.** (i) 모든 $n$에서 $\sin(-nx) = -\sin(nx)$이고 $\sin 0 = \sin(n\pi) = 0$이다([[cosine-and-sine|코사인과 사인]]의 (3), 삼각함수의 주기성의 (5)). 항마다 넣고 더한다. (ii) $\cos(-nx) = \cos(nx)$이므로 $u(-x, t) = u(x, t)$이다. (1)의 $\partial_1 u$의 식에서 $\beta_n = 0$이고 $x = 0$이나 $x = \pi$이면 항이 모두 $0$이다.

**5의 증명.** (i) 첫 문장은 [[linearity-of-the-integral|적분의 선형성]]의 (4)이다. $|\varphi(x)\sin(nx)| \le K$이므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)과 (5)에 의해 $|b_n(\varphi)| \le \frac{2}{\pi} \cdot \pi K = 2K$이고, $a_m$도 같다.

(ii) $\iota \circ f$는 연속인 $2\pi$-주기함수이므로 적분가능한 $2\pi$-주기함수이고, $f$가 홀(짝)이면 $\iota \circ f$도 그렇다(짝함수와 홀함수의 (1)의 (ii)). $f$가 홀이면 [[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]]의 (3)에 의해 $a_m(\iota \circ f) = 0$이고
$$
\begin{aligned}
&b_n(\iota \circ f) \\
&\quad = \frac{2}{\pi}\int_0^\pi \iota(\varphi(x))\sin(nx)\,dx
\end{aligned}
$$
이다. 오른쪽은 실함수를 $\iota$로 옮긴 함수의 적분이므로 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)에 의해 $\iota(b_n(\varphi))$이다. $f$가 짝이면 같은 항목의 (2)로 같은 계산을 한다.

(iii) $f(x) = \sum_{k=1}^{N} c_k\sin(kx)$는 $\mathbb{R}$ 위의 연속인 홀 $2\pi$-주기함수이다. [[trigonometric-polynomial|삼각다항식]]의 (4)의 (iii)에 의해 $\iota \circ f$는 삼각다항식이고, 그 계수는 $1 \le n \le N$에서 $n$번째가 $-\frac{i}{2}\iota(c_n)$, $-n$번째가 $\frac{i}{2}\iota(c_n)$이고 나머지는 $0$이다. 푸리에 계수의 (6)과 (4)의 (i)에 의해 $b_n(\iota \circ f)$는 $n \le N$이면 $\iota(c_n)$이고 $n > N$이면 $0$이다. $\iota$는 단사이므로 (ii)에서 결론을 얻는다. 코사인의 경우도 짝함수 $c_0/2 + \sum_{k=1}^{N} c_k\cos(kx)$로 같다. $m = 0$일 때는 $a_0(\iota \circ f)$가 $0$번째 계수 $\iota(c_0)/2$의 $2$배임을 쓴다.
:::

## 예시와 반례

:::example[계수가 1/n² 인 코사인 급수]
$\alpha_0 = 0$, $\alpha_n = 1/n^2$, $\beta_n = 0$이라 합시다. 계수의 절댓값의 급수가 수렴하므로 (3)에 의해
$$
u(x, t) = \sum_{n=1}^{\infty} \frac{\exp(-n^2t)\cos(nx)}{n^2}
$$
는 $t \ge 0$에서 연속이고 $t > 0$에서 해입니다. $t \ge 0$에서 $|u(x, t)| \le u(0, 0)$입니다. (2)를 $N = 1$, $B = 1$로 쓰면 $t \ge 1$에서 $u$와 $\exp(-t)\cos x$의 차는 $2\exp(-4t)$ 이하입니다. $1 - \exp(-1) > 1/2$이기 때문입니다.
:::

:::counterexample[계수가 모두 1 일 때의 t = 0]
$\alpha_n = 0$, $\beta_n = 1$이라 합시다. (1)에 의해 $u$는 $t > 0$에서 몇 번이든 연속미분가능한 해입니다. 그러나 $t = 0$, $x = \pi/2$에서는 항 $\sin(n\pi/2)$가 $1, 0, -1, 0, \dots$을 되풀이하여 $0$으로 가지 않으므로 급수가 발산합니다. 계수가 유계라는 가정만으로는 (3)의 결론을 얻을 수 없습니다.
:::

:::counterexample[t 가 음수일 때]
$\alpha_n = 0$, $\beta_n = 1/n^2$이면 (3)에 의해 급수는 $t \ge 0$에서 수렴합니다. $t = -1$, $x = \pi/2$이면 홀수 $n$에서 항의 절댓값이 $\exp(n^2)/n^2$이고, $\exp(n^2) \ge 1 + n^2$이므로 이것은 $1$보다 큽니다. 그래서 급수가 발산합니다. 같은 식으로 시간을 거슬러 갈 수는 없습니다.
:::

## 확인 질문

:::check[편미분을 여러 번 하면 항이 커지는데도 급수가 수렴하는 까닭은 무엇인가?]
$n$번째 항에 붙는 수는 $n$의 거듭제곱 $n^j$이고, $t > \delta$에서 $\exp(-n^2t)$는 $\exp(-n\delta)$보다 작습니다. $n^j\exp(-n\delta)$의 이웃한 항의 비가 $\exp(-\delta)$로 수렴하므로 $j$가 얼마이든 급수가 수렴합니다.
:::

:::check[(5)의 (iii)을 쓰면 sin x cos x 의 사인 계수는 무엇인가?]
$\sin x\cos x = \frac{1}{2}\sin(2x)$이므로 $b_2 = \frac{1}{2}$이고 나머지 $b_n$은 $0$입니다. 적분을 하나도 계산하지 않아도 됩니다.
:::
