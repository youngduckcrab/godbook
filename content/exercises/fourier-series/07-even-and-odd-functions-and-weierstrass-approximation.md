---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "4.4절 4.4.1소절 Odd and even periodic functions, 연습문제 4.4.1 뒤의 문단 (p.218) — 문제 '짝인 부분과 홀인 부분의 푸리에 계수'와 같은 관찰(출처는 아무 함수의 푸리에 급수가 홀함수(사인 항)와 짝함수(코사인 항)의 합이라고 말한다)"
  - ref: lebl-diffyqs
    loc: "4.4절 4.4.4소절 Exercises, 연습문제 4.4.5 (p.224) — 문제 '$x(\\pi - x)$의 짝인 주기적 연장이 $0$에서 꺾이는 것'과 비슷한 물음(출처는 $(t - 1)^2$의 홀인 연장과 짝인 연장의 푸리에 급수를 구하고, 계수로 어느 연장이 연속인지 알 수 있는지 묻는다)"
  - ref: lebl-basic-analysis-2
    loc: "11.7절 11.7.1소절 Weierstrass approximation, Corollary 11.7.2 의 증명 (p.182) — 문제 '계수가 유리수인 다항함수로 어림하기'와 같은 발상(출처는 [0, 1] 위의 실계수 다항식의 계수를 오차가 ε/(n + 1)보다 작은 유리수로 바꿔 어림하고, 바이어슈트라스 정리와 묶어 C([a, b], ℝ)에 가산 조밀 부분집합이 있음을 보인다)"
added: 2026-12-03
---

:::exercise[반 구간에서 $1$인 함수의 코사인 급수]
$0 \le x \le \pi/2$이면 $\varphi(x) = 1$이고 $\pi/2 < x \le \pi$이면 $\varphi(x) = 0$인 함수 $\varphi : [0, \pi] \to \mathbb{C}$와 그 짝인 주기적 연장 $F_c$를 생각한다.

1. $\varphi$가 적분가능함을 보이고, $a_0(F_c) = 1$이며 양의 정수 $n$에서 $a_n(F_c) = \dfrac{2\sin(n\pi/2)}{\pi n}$임을 보여라. 곧 $n$이 짝수이면 $a_n(F_c) = 0$이고, $n = 2j - 1$이면 $a_n(F_c) = \dfrac{2(-1)^{j-1}}{\pi(2j - 1)}$이다.
2. $0$ 이상인 모든 정수 $N$에서 $s_N(F_c; \pi/2) = 1/2$임을 보여라. $F_c(\pi/2)$는 무엇인가?
3. $F_c$의 푸리에 급수가 $\pi$에서 $0$으로 수렴함을 보여라.
:::

:::solution
아래에서 "기본 함수"는 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]], "주기성"은 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]], "짝홀"은 [[even-and-odd-functions|짝함수와 홀함수]]의 번호이다.

**1.** $0$ 이상인 정수 $n$에서 $x$에서의 값이 $\varphi(x)\cos(nx)$인 함수 $h_n : [0, \pi] \to \mathbb{C}$를 보자. $[0, \pi/2]$에서 $h_n(x) = \cos(nx)$이고, $[\pi/2, \pi]$에서는 $\pi/2$ 한 점만 빼고 $h_n(x) = 0$이다. $n = 0$이면 $[0, \pi/2]$ 위의 값이 $1$인 상수함수의 적분은 $\pi/2$이다. $n \ge 1$이면 [[chain-rule|연쇄법칙]]의 (2)와 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $x$에서의 값이 $\sin(nx)/n$인 함수의 도함수는 $x$에서의 값이 $\cos(nx)$인 연속함수이므로, [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)에 의해
$$
\begin{aligned}
&\int_0^{\pi/2} \cos(nx)\,dx \\
&\quad = \frac{\sin(n\pi/2) - \sin 0}{n} \\
&\quad = \frac{\sin(n\pi/2)}{n}
\end{aligned}
$$
이다. [[fourier-coefficients|푸리에 계수]]의 (7)의 (i)에 의해 $h_n$은 $[\pi/2, \pi]$에서 적분가능하고 적분이 $0$이며, 기본 함수의 (1)의 (iv)에 의해 $h_n$은 $[0, \pi]$에서 적분가능하고 $\int_0^\pi h_n = \int_0^{\pi/2} h_n$이다(실함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)로 옮긴다). $h_0 = \varphi$이므로 $\varphi$는 적분가능하다. [[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]]의 (4)에 의해
$$
\begin{gathered}
a_0(F_c) = \frac{2}{\pi}\cdot\frac{\pi}{2} = 1, \\
a_n(F_c) = \frac{2}{\pi}\cdot\frac{\sin(n\pi/2)}{n}
\end{gathered}
$$
이다. $n = 2j$이면 $n\pi/2 = j\pi$이므로 주기성의 (5)에 의해 $\sin(n\pi/2) = 0$이다. $n = 2j - 1$이면 $n\pi/2 = (j - 1)\pi + \pi/2$이고, 주기성의 (1)의 $\sin(\pi/2) = 1$과 (2)의 $\sin(y + \pi) = -\sin y$로 $j$에 대한 귀납법을 쓰면 $\sin\bigl((j - 1)\pi + \pi/2\bigr) = (-1)^{j-1}$이다.

**2.** 코사인 급수와 사인 급수의 (4)에 의해 $s_N(F_c; \pi/2) = \frac{1}{2} + \sum_{n=1}^{N} a_n(F_c)\cos(n\pi/2)$이다. $n$이 짝수이면 $a_n(F_c) = 0$이고, $n = 2j - 1$이면 $n\pi/2 - \pi/2 = (j - 1)\pi \in \pi\mathbb{Z}$이므로 주기성의 (5)에 의해 $\cos(n\pi/2) = 0$이다. 따라서 합의 모든 항이 $0$이고 $s_N(F_c; \pi/2) = 1/2$이다.

짝홀의 (5)의 (i)에 의해 $F_c(\pi/2) = \varphi(\pi/2) = 1$이다. 곧 부분합은 모두 $1/2$이고 $\pi/2$에서의 값 $1$로 가지 않는다. 이것은 $0 < y < \pi/2$에서 $F_c(y) = 1$이고 $\pi/2 < y < \pi$에서 $F_c(y) = 0$이므로 [[dirichlet-convergence-at-a-jump|점프에서의 디리클레 수렴]]의 (2)를 $\delta = \pi/2$, $c_+ = 0$, $c_- = 1$로 써서 얻는 극한 $(0 + 1)/2$와 맞는다.

**3.** 열린구간 $J = (\pi/2, 3\pi/2)$의 모든 $y$에서 $F_c(y) = 0$임을 보인다. $\pi/2 < y \le \pi$이면 $F_c(y) = \varphi(y) = 0$이다. $\pi < y < 3\pi/2$이면 $F_c$가 $2\pi$-주기이므로 $F_c(y) = F_c(y - 2\pi)$이고, $y - 2\pi \in (-\pi, -\pi/2)$이므로 짝홀의 (5)의 (i)에 의해 $F_c(y - 2\pi) = \varphi(2\pi - y)$이며 $2\pi - y \in (\pi/2, \pi)$에서 이 값은 $0$이다. $\pi \in J$이므로 [[localization-principle|국소화 원리]]의 (3)에 의해 $F_c$의 푸리에 급수는 $\pi$에서 $0$으로 수렴한다.
:::

:::exercise[짝인 부분과 홀인 부분의 푸리에 계수]
$f$를 적분가능한 $2\pi$-주기함수라 하고, 실수 $x$에서
$$
\begin{gathered}
f_e(x) = \tfrac{1}{2}\bigl(f(x) + f(-x)\bigr), \\
f_o(x) = \tfrac{1}{2}\bigl(f(x) - f(-x)\bigr)
\end{gathered}
$$
로 두자.

1. $f_e$와 $f_o$가 적분가능한 $2\pi$-주기함수이고, 모든 정수 $n$에서 $\widehat{f_e}(n) = \frac{1}{2}\bigl(\hat{f}(n) + \hat{f}(-n)\bigr)$, $\widehat{f_o}(n) = \frac{1}{2}\bigl(\hat{f}(n) - \hat{f}(-n)\bigr)$임을 보여라.
2. $0$ 이상인 정수 $n$과 양의 정수 $m$에서 $a_n(f_e) = a_n(f)$, $b_m(f_e) = 0$, $a_n(f_o) = 0$, $b_m(f_o) = b_m(f)$임을 보여라.
3. $0$ 이상인 정수 $N$과 실수 $x$에서
   $$
   \begin{aligned}
   &s_N(f_e; x) = \frac{a_0(f)}{2} \\
   &\quad + \sum_{n=1}^{N} a_n(f)\cos(nx), \\
   &s_N(f_o; x) = \sum_{n=1}^{N} b_n(f)\sin(nx)
   \end{aligned}
   $$
   이고, 그 합이 $s_N(f; x)$임을 보여라.
:::

:::solution
아래에서 "계수"는 [[fourier-coefficients|푸리에 계수]], "급수"는 [[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]], "짝홀"은 [[even-and-odd-functions|짝함수와 홀함수]]의 번호이다.

**1.** 짝홀의 정의대로 $f^{\vee}(x) = f(-x)$이면 $f_e = \frac{1}{2}(f + f^{\vee})$, $f_o = \frac{1}{2}(f - f^{\vee})$이다. 급수의 (1)에 의해 $f^{\vee}$는 적분가능한 $2\pi$-주기함수이고 $\widehat{f^{\vee}}(n) = \hat{f}(-n)$이므로, 계수의 (2)에 의해 $f_e$와 $f_o$는 적분가능한 $2\pi$-주기함수이고 두 식이 성립한다.

**2.** 짝홀의 (2)의 (iii)에 의해 $f_e$는 짝, $f_o$는 홀이다. 급수의 (2)와 (3)에 의해 $b_m(f_e) = 0$이고 $a_n(f_o) = 0$이다. 계수의 (2)는 $a_n$, $b_m$에서도 성립하므로 급수의 (1)의 $a_n(f^{\vee}) = a_n(f)$, $b_m(f^{\vee}) = -b_m(f)$와 함께
$$
\begin{aligned}
a_n(f_e) &= \tfrac{1}{2}\bigl(a_n(f) + a_n(f)\bigr) \\
&= a_n(f), \\
b_m(f_o) &= \tfrac{1}{2}\bigl(b_m(f) + b_m(f)\bigr) \\
&= b_m(f)
\end{aligned}
$$
이다.

**3.** $f_e$는 짝이므로 급수의 (2)에 의해 $s_N(f_e; x) = \frac{a_0(f_e)}{2} + \sum_{n=1}^{N} a_n(f_e)\cos(nx)$이고, 2에 의해 첫째 식이다. $f_o$는 홀이므로 급수의 (3)에 의해 $s_N(f_o; x) = \sum_{n=1}^{N} b_n(f_o)\sin(nx)$이고, 2에 의해 둘째 식이다. 짝홀의 (2)의 (iii)에 의해 $f = f_e + f_o$이므로 [[fourier-partial-sums|푸리에 급수의 부분합]]의 (2)에 의해 $s_N(f; x) = s_N(f_e; x) + s_N(f_o; x)$이다. 곧 $f$의 부분합을 실수 꼴(부분합의 (3))로 썼을 때 코사인 항은 $f_e$의, 사인 항은 $f_o$의 부분합이다.
:::

:::exercise[계수가 유리수인 다항함수로 어림하기]
$a < b$인 실수 $a$, $b$와 연속함수 $f : [a, b] \to \mathbb{R}$, 양의 실수 $\varepsilon$이 주어졌다고 하자. $0$ 이상인 정수 $d$와 유리수 $r_0, \dots, r_d$가 있어 $[a, b]$의 모든 $x$에서
$$
\Bigl|f(x) - \sum_{k=0}^{d} r_k x^k\Bigr| < \varepsilon
$$
임을 보여라.
:::

:::solution
[[weierstrass-approximation-theorem|바이어슈트라스 근사 정리]]의 (1)에 의해 $[a, b]$의 모든 $x$에서 $|f(x) - p(x)| < \varepsilon/2$인 다항함수 $p$가 있다. [[polynomial-function|다항함수]]의 정의에 의해 $0$ 이상인 정수 $d$와 실수 $a_0, \dots, a_d$가 있어 $p = a_0 t^0 + \cdots + a_d t^d$이고, 같은 항목의 (3)에 의해 $p(x) = \sum_{k=0}^{d} a_k x^k$이다.

$R = 1 + |a| + |b|$로 두면 $R \ge 1$이고, $[a, b]$의 $x$에서 $|x| \le \max\{|a|, |b|\} \le R$이므로 $0 \le k \le d$에서 $|x|^k \le R^k \le R^d$이다. $\eta = \varepsilon/\bigl(2(d + 1)R^d\bigr)$로 두면 $\eta > 0$이다. [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $k = 0, \dots, d$마다 $a_k - \eta < r_k < a_k + \eta$인 유리수 $r_k$가 있다. 곧 $|a_k - r_k| < \eta$이다.

$[a, b]$의 $x$에서 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (1), (5), (3), (2)에 의해
$$
\begin{aligned}
&\Bigl|p(x) - \sum_{k=0}^{d} r_k x^k\Bigr| \\
&= \Bigl|\sum_{k=0}^{d} (a_k - r_k)x^k\Bigr| \\
&\le \sum_{k=0}^{d} |a_k - r_k|\,|x|^k \\
&\le \sum_{k=0}^{d} \eta R^d \\
&= (d + 1)\eta R^d = \frac{\varepsilon}{2}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\Bigl|f(x) - \sum_{k=0}^{d} r_k x^k\Bigr| \\
&\le |f(x) - p(x)| \\
&\quad + \Bigl|p(x) - \sum_{k=0}^{d} r_k x^k\Bigr| \\
&< \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon
\end{aligned}
$$
이다.
:::

:::exercise[끝값이 $0$인 연속함수를 사인의 합으로 어림하기]
$\varphi : [0, \pi] \to \mathbb{C}$를 함수라 하자.

1. $\varphi$가 연속이고 $\varphi(0) = \varphi(\pi) = 0$이면, 모든 양의 실수 $\varepsilon$에 대하여 자연수 $N$이 있어 $[0, \pi]$의 모든 $x$에서
   $$
   \begin{aligned}
   \Bigl|\varphi(x) &- \sum_{m=1}^{N-1} \Bigl(1 - \frac{m}{N}\Bigr) \\
   &\cdot b_m(F_s)\sin(mx)\Bigr| < \varepsilon
   \end{aligned}
   $$
   임을 보여라. 여기서 $F_s$는 $\varphi$의 홀인 주기적 연장이고, $N = 1$이면 합은 $0$이다.
2. 거꾸로, 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $M$과 복소수 $\beta_1, \dots, \beta_M$이 있어 $[0, \pi]$의 모든 $x$에서 $\bigl|\varphi(x) - \sum_{m=1}^{M} \beta_m\sin(mx)\bigr| < \varepsilon$이면 $\varphi(0) = \varphi(\pi) = 0$임을 보여라.
:::

:::solution
**1.** [[even-and-odd-functions|짝함수와 홀함수]]의 (6)의 (i), (ii)에 의해 $\varphi$의 홀인 주기적 연장 $F = F_s$가 있고, 연속인 $2\pi$-주기함수이며 $[0, \pi]$에서 $\varphi$와 같다. [[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]의 (1)에 의해 모든 실수 $x$에서 $|F(x) - \sigma_N(F; x)| < \varepsilon$인 자연수 $N$이 있다.

$F$는 홀이므로 [[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]]의 (3)에 의해 $\hat{F}(0) = 0$이고 양의 정수 $m$에서 $\hat{F}(-m) = -\hat{F}(m)$, $\hat{F}(m) = -\frac{i}{2}b_m(F)$이다. [[cosine-and-sine|코사인과 사인]]의 (1)과 (3)에 의해 실수 $y$에서 $\exp(iy) - \exp(-iy) = 2i\sin y$이므로
$$
\begin{aligned}
&\hat{F}(m)\exp(imx) \\
&\quad + \hat{F}(-m)\exp(-imx) \\
&= \hat{F}(m)\bigl(\exp(imx) - \exp(-imx)\bigr) \\
&= -\tfrac{i}{2}b_m(F) \cdot 2i\sin(mx) \\
&= b_m(F)\sin(mx)
\end{aligned}
$$
이다. [[fejer-mean|페예르 평균]]의 (2)의 합을 [[symmetric-finite-sum|양쪽 유한 합]]의 정의대로 $n = 0$의 항과 $n = \pm m$($1 \le m \le N - 1$)의 항의 쌍으로 쓰면, $n = 0$의 항은 $\hat{F}(0) = 0$이고 $\pm m$의 두 항은 같은 수 $1 - m/N$이 곱해져 있으므로
$$
\begin{aligned}
\sigma_N(F; x) &= \sum_{m=1}^{N-1} \Bigl(1 - \frac{m}{N}\Bigr) \\
&\qquad \cdot b_m(F)\sin(mx)
\end{aligned}
$$
이다. $[0, \pi]$의 $x$에서 $F(x) = \varphi(x)$이므로 원하는 부등식이 나온다. ($\varphi(0) = \varphi(\pi) = 0$이므로 코사인 급수와 사인 급수의 (5)에 의해 $b_m(F_s) = \frac{2}{\pi}\int_0^\pi \varphi(x)\sin(mx)\,dx$이다.)

**2.** $\sin 0 = 0$이고([[cosine-and-sine|코사인과 사인]]의 (2)), 양의 정수 $m$에서 $m\pi \in \pi\mathbb{Z}$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $\sin(m\pi) = 0$이다. 따라서 가정의 합은 $x = 0$과 $x = \pi$에서 $0$이고, 모든 양의 실수 $\varepsilon$에서 $|\varphi(0)| < \varepsilon$, $|\varphi(\pi)| < \varepsilon$이다. $|\varphi(0)| > 0$이면 $\varepsilon = |\varphi(0)|$에서 모순이므로 $|\varphi(0)| = 0$이고 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $\varphi(0) = 0$이다. $\varphi(\pi) = 0$도 같다. 이 방향에는 $\varphi$의 연속을 쓰지 않는다.
:::

:::exercise[세 번 연속미분가능한 함수의 부분합 오차]
$f : \mathbb{R} \to \mathbb{C}$가 $3$번 연속미분가능한 $2\pi$-주기함수이고, 실수 $B$가 모든 실수 $x$에서 $|f^{(3)}(x)| \le B$를 만족한다고 하자.

1. 자연수 $N$과 실수 $x$에서
   $$
   |f(x) - s_N(f; x)| \le \frac{B}{N(N + 1)}
   $$
   임을 보여라.
2. $f(x) = \exp(2ix)$이면 가장 작은 $B$는 $8$이고, $N = 1$에서 1의 두 쪽은 각각 $1$과 $4$임을 보여라.
:::

:::solution
아래에서 "감소"는 [[decay-of-fourier-coefficients|푸리에 계수의 감소]]의 번호이다.

**1.** 감소의 (1)의 (iii)에 의해 $f$는 $1$번 연속미분가능하고, (1)의 (i)에 의해 연속미분가능하다. [[uniform-convergence-for-c1-periodic-functions|연속미분가능한 주기함수의 고른 수렴]]의 (2)에 의해
$$
\begin{aligned}
&|f(x) - s_N(f; x)| \\
&\quad \le \sum_{k=N+1}^{\infty} \bigl(|\hat{f}(k)| + |\hat{f}(-k)|\bigr)
\end{aligned}
$$
이다. 감소의 (2)를 $k = 3$으로 쓰면 $0$이 아닌 정수 $n$에서 $|\hat{f}(n)|\,|n|^3 \le B$이므로, 자연수 $k$에서 $|\hat{f}(k)| + |\hat{f}(-k)| \le 2B/k^3$이다.

이제 $\sum_{k=N+1}^{\infty} 1/k^3 \le 1/\bigl(2N(N + 1)\bigr)$을 보인다. 자연수 $i$에서 $y_i = 1/\bigl(i(i + 1)\bigr)$로 두자. $k \ge 2$이면 $0 < (k - 1)k(k + 1) = k^3 - k \le k^3$이고
$$
\begin{aligned}
y_{k-1} - y_k &= \frac{(k + 1) - (k - 1)}{(k - 1)k(k + 1)} \\
&= \frac{2}{(k - 1)k(k + 1)} \ge \frac{2}{k^3}
\end{aligned}
$$
이다. $K \ge N + 1$이면 $N \ge 1$이므로 합의 모든 $k$가 $k \ge 2$이고, [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (3)과 [[telescoping-sum|망원 합]]의 (2)에 의해
$$
\begin{aligned}
\sum_{k=N+1}^{K} \frac{1}{k^3} &\le \frac{1}{2}\sum_{k=N+1}^{K} (y_{k-1} - y_k) \\
&= \frac{y_N - y_K}{2} \le \frac{y_N}{2}
\end{aligned}
$$
이다. 항이 $0$ 이상이므로 [[sum-of-a-series|급수의 합]]의 (4)의 (ii)에 의해 $1/k^3$의 급수($k \ge N + 1$)는 수렴하고 그 합은 부분합들의 상한이므로 $y_N/2 = 1/\bigl(2N(N + 1)\bigr)$ 이하이다. 급수의 합의 (3)과 (4)의 (iii)에 의해
$$
\begin{aligned}
&\sum_{k=N+1}^{\infty} \bigl(|\hat{f}(k)| + |\hat{f}(-k)|\bigr) \\
&\quad \le 2B\sum_{k=N+1}^{\infty} \frac{1}{k^3} \le \frac{B}{N(N + 1)}
\end{aligned}
$$
이다.

**2.** [[trigonometric-polynomial|삼각다항식]]의 (5)를 거듭 쓰면 $f$, $f'$, $f''$은 삼각다항식이고 연속미분가능하며 $f'(x) = 2i\exp(2ix)$, $f''(x) = (2i)^2\exp(2ix)$, $f'''(x) = (2i)^3\exp(2ix) = -8i\exp(2ix)$이다. 감소의 (1)의 (ii)를 거듭 쓰면 $f$는 $3$번 연속미분가능하고 $f^{(3)} = f'''$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (3)과 $|\exp(2ix)| = 1$([[cosine-and-sine|코사인과 사인]]의 (1)과 (4))에 의해 모든 $x$에서 $|f^{(3)}(x)| = 8$이므로, 1의 가정을 만족하는 가장 작은 $B$는 $8$이고 오른쪽은 $8/(1 \cdot 2) = 4$이다. 한편 [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 $|n| \le 1$에서 $\hat{f}(n) = 0$이므로 $s_1(f; x) = 0$이고, 왼쪽은 $|\exp(2ix)| = 1$이다.
:::

:::exercise[$x(\pi - x)$의 짝인 주기적 연장이 $0$에서 꺾이는 것]
$\varphi(x) = x(\pi - x)$로 정한 $\varphi : [0, \pi] \to \mathbb{C}$의 짝인 주기적 연장을 $F_c$라 하자.

1. $F_c$가 연속이고 $a_0(F_c) = \pi^2/3$이며, 양의 정수 $n$에서 $a_n(F_c) = -2\bigl(1 + (-1)^n\bigr)/n^2$임을 보여라. 곧 $n$이 홀수이면 $0$이고, $n = 2j$이면 $-1/j^2$이다.
2. $F_c$가 $0$에서 미분가능하지 않음을 보여라.
3. 자연수 $m$에서의 값이 $m\bigl(|\hat{F_c}(m)| + |\hat{F_c}(-m)|\bigr)$인 실수열의 급수가 발산함을 보여라. 곧 [[decay-of-fourier-coefficients|푸리에 계수의 감소]]의 (5)를 $k = 1$로 $F_c$의 계수에 쓸 수 없다.
:::

:::solution
아래에서 "기본 함수"는 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 번호이고, $g$와 $q$는 그 (3)과 (5)의 함수이다.

**1.** $\varphi$는 연속이므로 [[even-and-odd-functions|짝함수와 홀함수]]의 (5)의 (ii)에 의해 $F_c$는 연속이고, (5)의 (i)에 의해 $[-\pi, \pi]$의 $x$에서
$$
\begin{aligned}
F_c(x) &= \varphi(|x|) = |x|(\pi - |x|) \\
&= \pi|x| - x^2
\end{aligned}
$$
이다. 기본 함수의 (3), (5)에 의해 $[-\pi, \pi]$에서 $g(x) = |x|$, $q(x) = x^2$이므로 $F_c$는 $[-\pi, \pi]$에서 $\pi g - q$와 같다. [[fourier-coefficients|푸리에 계수]]의 (2)에 의해 $\pi g - q$는 적분가능한 $2\pi$-주기함수이고, 같은 항목의 (7)의 (ii)를 $S = \varnothing$으로 쓰면 $a_n(F_c) = a_n(\pi g - q) = \pi a_n(g) - a_n(q)$이다. 기본 함수의 (3), (5)에 의해
$$
\begin{aligned}
a_0(F_c) &= \pi \cdot \pi - \frac{2\pi^2}{3} = \frac{\pi^2}{3}, \\
a_n(F_c) &= \frac{2\bigl((-1)^n - 1\bigr)}{n^2} - \frac{4(-1)^n}{n^2} \\
&= -\frac{2\bigl(1 + (-1)^n\bigr)}{n^2}
\end{aligned}
$$
이다. $n$이 홀수이면 $1 + (-1)^n = 0$이고, $n = 2j$이면 $-4/(4j^2) = -1/j^2$이다.

**2.** $F_c$는 실숫값이므로 $F_c = \iota \circ u$인 실함수 $u$가 있고, [[derivative-of-complex-valued-function|복소수값 함수의 미분]]의 (3)에 의해 $F_c$가 $0$에서 미분가능한 것은 정확히 $u$가 $0$에서 미분가능할 때이다. 1에 의해 $0 < |t| \le \pi$에서 $u$의 $0$에서의 차분몫은
$$
\frac{u(t) - u(0)}{t} = \frac{\pi|t| - t^2}{t} = \frac{\pi|t|}{t} - t
$$
이고, $t > 0$이면 $\pi - t$, $t < 0$이면 $-\pi - t$이다. $u$가 $0$에서 미분가능하고 미분계수가 $L$이라 하자. [[derivative|미분계수]]와 [[limit-of-a-function|함수의 극한]]의 정의에 의해 양의 실수 $\delta$가 있어 $0 < |t| < \delta$인 모든 $t$에서 차분몫과 $L$의 차가 $\pi/2$보다 작다. $t = \min\{\delta, 1\}/2$로 두면 $0 < t < \delta$이고 $t \le 1/2$이며, $t$와 $-t$에서
$$
\begin{gathered}
|\pi - t - L| < \frac{\pi}{2}, \\
|-\pi + t - L| < \frac{\pi}{2}
\end{gathered}
$$
이다. 두 수의 차는 $2\pi - 2t$이므로 삼각부등식에 의해 $2\pi - 2t < \pi$, 곧 $t > \pi/2 > 1$이 되어 $t \le 1/2$에 어긋난다. 따라서 $F_c$는 $0$에서 미분가능하지 않다.

**3.** $F_c$는 짝이므로 [[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]]의 (2)에 의해 양의 정수 $m$에서 $\hat{F_c}(-m) = \hat{F_c}(m) = \frac{1}{2}a_m(F_c)$이다. 1에 의해 $m$이 홀수이면 $m\bigl(|\hat{F_c}(m)| + |\hat{F_c}(-m)|\bigr) = 0$이고, $m = 2j$이면 $2j \cdot 2 \cdot \frac{1}{2j^2} = \frac{2}{j}$이다. 따라서 이 실수열의 $2J$번째 부분합은 $2\sum_{j=1}^{J} 1/j$이고, [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 위로 유계가 아니다. 항이 $0$ 이상이므로 [[sum-of-a-series|급수의 합]]의 (4)의 (ii)에 의해 이 급수는 발산한다.

같은 $\varphi$의 홀인 주기적 연장 $F_s$는 [[cosine-and-sine-series-examples|코사인 급수와 사인 급수의 예]]의 (1)의 (ii)에 의해 연속미분가능하다. 곧 $\varphi$ 자신은 $[0, \pi]$에서 매끄럽지만, 짝인 연장은 $0$에서 $F_c$의 두 쪽 기울기 $\pi$와 $-\pi$가 맞지 않아 꺾이고, 그것이 계수가 $1/n^2$ 정도로만 줄어드는 것과 함께 나타난다.
:::
