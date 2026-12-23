---
title: 주기함수의 사다리꼴 공식
title_en: The Trapezoidal Rule for Periodic Functions
aliases: [주기함수의 사다리꼴 공식, 등분점에서의 평균, 접힘 공식, trapezoidal rule for periodic functions, aliasing formula, equally spaced averages]
kind: theorem
field: numerical-analysis
msc: ["65D30", "42A10", "65T40"]
level: undergrad
summary: "주기가 2π 인 함수의 한 주기의 평균을 N 등분점에서의 값의 평균으로 어림한다. 매끄러운 실함수에서는 끝점의 항이 지워져 오차가 N 의 높은 거듭제곱의 역수로 눌리고, 차수가 N 보다 작은 삼각다항식에서는 오차가 없다. 삼각급수로 나타나는 함수에서는 이 평균이 번호가 N 의 배수인 계수만의 합임을 보이고, 오차가 등비수열로 줄어드는 함수를 정확히 셈한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, divisibility, riemann-integral, linearity-of-the-integral, higher-derivative, rules-for-higher-derivatives-of-real-functions, continuous-function, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, complex-finite-sum, convergence-of-complex-sequences, limit-laws-for-complex-sequences, complex-series, absolute-convergence-of-complex-series, addition-law-of-complex-exponential, cosine-and-sine, periodicity-of-trigonometric-functions, definition-of-pi, periodic-function, integral-of-periodic-function, symmetric-finite-sum, trigonometric-polynomial, fourier-coefficients, fourier-partial-sums, absolutely-convergent-trigonometric-series, trapezoidal-and-simpson-rules, euler-maclaurin-formula]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Exercises 절, diff_int.tex:3452–3514; Trigonometric Polynomial Approximation (Complex Case) 절, approx_funct_C.tex:440–481, 551–596, 741–776"
    checked: original
    note: "[0, 2π] 의 적분을 0 과 π 에서의 값으로 적는 공식 πf(0) + πf(π) 를 구하고, 홀수 배의 코사인과 모든 정수 배의 사인에서 정확하며 0 이 아닌 짝수 배의 코사인에서는 정확하지 않다는 것을 보인다. (2)의 (i)에서 N = 2 인 경우이다. approx_funct_C.tex:448–481 의 명제와 증명은 등분점에서 복소 지수함수의 값을 더하는 (2)의 (i)이고, 571–593행의 명제는 이산 푸리에 계수가 번호가 N 의 배수만큼 다른 푸리에 계수의 합이라는 것으로, 그 0 번째 계수가 (3)과 같은 식이다. 출처는 이것을 'aliasing' 이라 부르고, 741–776행에서 사다리꼴 공식과 잇는다."
  - ref: lebl-diffyqs
    loc: "4.10.3소절 Poisson kernel (pp.269–271)"
    checked: original
    note: "(4)의 g 는 출처의 핵 P(r, θ, 0) 이다. 출처도 1 + 2Σ rⁿ cos nθ 를 복소 지수함수의 등비급수로 합해 (1 − r²)/(1 − 2r cos θ + r²) 를 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$2\pi$-주기는 [[periodic-function|주기함수]]의 것이고, 삼각다항식은 [[trigonometric-polynomial|그 항목]], 정수로 번호가 붙은 복소수열과 그 삼각급수의 수렴은 [[fourier-partial-sums|푸리에 급수의 부분합]], 양쪽 유한 합 $\sum_{n=-K}^{K}$은 [[symmetric-finite-sum|양쪽 유한 합]]의 것이다. $N$은 자연수이고 $0 \le j \le N - 1$에서
$$
\theta_j = \frac{2\pi j}{N}
$$
로 둔다. $2\pi$-주기함수 $f : \mathbb{R} \to \mathbb{C}$에 대하여
$$
A_N(f) = \frac{1}{N}\sum_{j=0}^{N-1} f(\theta_j)
$$
로 정한다. $2\pi$-주기인 실함수에도 같은 기호를 쓴다. $2\pi A_N(f)$는 $[0, 2\pi]$를 $N$칸으로 나눈 사다리꼴 공식의 값이다. $f(0) = f(2\pi)$이기 때문이다. 다음이 성립한다.

1. (매끄러운 주기함수) $m$이 자연수이고 $2\pi$-주기인 실함수 $u : \mathbb{R} \to \mathbb{R}$가 $2m$번 연속미분가능하며 모든 실수 $x$에서 $|u^{(2m)}(x)| \le K$이면
   $$
   \Bigl|A_N(u) - \frac{1}{2\pi}\int_0^{2\pi} u\Bigr| \le \frac{4K}{N^{2m}}
   $$
   이다.
2. (삼각다항식)
   - (i) 정수 $n$에 대하여 $x$에서의 값이 $\exp(inx)$인 함수를 $e_n$이라 하면, $N \mid n$일 때 $A_N(e_n) = 1$이고 $N \nmid n$일 때 $A_N(e_n) = 0$이다.
   - (ii) $p$가 차수가 $N - 1$ 이하인 삼각다항식이면
     $$
     A_N(p) = \frac{1}{2\pi}\int_0^{2\pi} p
     $$
     이다. $x$에서의 값이 $\cos(Nx)$인 함수에서는 왼쪽이 $1$, 오른쪽이 $0$이다.
3. (번호가 $N$의 배수인 계수) $f : \mathbb{R} \to \mathbb{C}$가 $2\pi$-주기이고, 정수로 번호가 붙은 복소수열 $(c_n)$의 삼각급수가 $\theta_0, \dots, \theta_{N-1}$에서 각각 $f(\theta_0), \dots, f(\theta_{N-1})$로 수렴하면
   $$
   A_N(f) = \lim_{K \to \infty} \sum_{k=-K}^{K} c_{kN}
   $$
   이다.
4. (등비수열로 줄어드는 오차) $0 < r < 1$이고 $g : \mathbb{R} \to \mathbb{R}$를
   $$
   g(\theta) = \frac{1 - r^2}{1 - 2r\cos\theta + r^2}
   $$
   으로 정하면 $\frac{1}{2\pi}\int_0^{2\pi} g = 1$이고
   $$
   A_N(g) - 1 = \frac{2r^N}{1 - r^N}
   $$
   이다.
:::

:::english
Let $N \ge 1$, $\theta_j = 2\pi j/N$, and for a $2\pi$-periodic function $f$ put $A_N(f) = \frac1N\sum_{j=0}^{N-1} f(\theta_j)$. Then $2\pi A_N(f)$ is the value of the trapezoidal rule with $N$ panels on $[0, 2\pi]$.

1. If $u : \mathbb{R} \to \mathbb{R}$ is $2\pi$-periodic, $2m$ times continuously differentiable and $|u^{(2m)}| \le K$, then $|A_N(u) - \frac{1}{2\pi}\int_0^{2\pi} u| \le 4K/N^{2m}$.
2. (i) For $e_n(x) = \exp(inx)$, $A_N(e_n) = 1$ if $N \mid n$ and $A_N(e_n) = 0$ otherwise. (ii) If $p$ is a trigonometric polynomial of degree at most $N - 1$, then $A_N(p) = \frac{1}{2\pi}\int_0^{2\pi} p$. For $\cos(Nx)$ the left side is $1$ and the right side is $0$.
3. If $f$ is $2\pi$-periodic and the trigonometric series of $(c_n)_{n \in \mathbb{Z}}$ converges to $f(\theta_j)$ at each $\theta_j$, then $A_N(f) = \lim_{K \to \infty}\sum_{k=-K}^{K} c_{kN}$.
4. For $0 < r < 1$ and $g(\theta) = \frac{1 - r^2}{1 - 2r\cos\theta + r^2}$, $\frac{1}{2\pi}\int_0^{2\pi} g = 1$ and $A_N(g) - 1 = \frac{2r^N}{1 - r^N}$.
:::

## 직관

오일러–매클로린 공식에서 칸의 길이의 거듭제곱에 곱하는 수는 두 끝점에서의 도함수의 차로 정해집니다. 한 주기를 적분하면 두 끝점에서 함수도 도함수도 값이 같으므로 이 항들이 모두 사라집니다. 그래서 (1)의 $m$은 함수가 몇 번 미분가능한지만으로 정해지고, 어떤 공식을 쓰는지가 막지 않습니다.

(2)와 (3)은 같은 일을 진동수로 봅니다. 등분점 $N$개만 보면 $\exp(inx)$와 $\exp(i(n + N)x)$를 구별할 수 없습니다. 그래서 번호가 $N$의 배수인 진동은 모두 상수처럼 보이고, 평균에 그 계수가 그대로 더해집니다. $c_0$ 말고 더해진 계수들이 오차입니다.

(4)의 함수는 계수가 $r^{|n|}$이라서 오차가 $r^N$, $r^{2N}$, …을 두 번씩 더한 것입니다. 오차가 $r^N$에 비례하는 항으로 시작하므로, $N$이 크면 $N$을 하나 늘릴 때 오차가 $r$배에 가깝게 줄어듭니다.

## 증명

:::idea
(1)은 [[euler-maclaurin-formula|오일러–매클로린 공식]]에서 끝점의 항이 사라지는 경우입니다. (2)는 1의 거듭제곱근의 등비합이고, (3)은 (2)를 부분합에 쓰고 극한을 취한 것입니다. (4)는 $g$를 등비급수로 전개해 (3)을 씁니다.
:::

:::hint
(3)에서 차수 $KN$까지의 대칭 부분합에 $A_N$을 적용하면 어떤 항이 남나요?
:::

:::hint
(4)에서 $w = r\exp(i\theta)$로 두면 $g(\theta)$는 $\frac{1 + w}{1 - w}$의 실수부입니다.
:::

:::proof
$f(0) = f(2\pi)$이므로 $[0, 2\pi]$에서 $h = 2\pi/N$으로 $\sum_{j=1}^{N} \frac{h}{2}\bigl(f(\theta_{j-1}) + f(\theta_{j-1} + h)\bigr) = h\sum_{j=0}^{N-1} f(\theta_j) = 2\pi A_N(f)$이다. 두 끝값의 반을 합치면 $f(0)$이 되기 때문이다.

**1의 증명.** $u$를 $[0, 2\pi]$로 제한한 것을 $f$라 하면 $f$는 $2m$번 연속미분가능하다([[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (v)). 모든 실수 $x$에서 $u(x + 2\pi) = u(x)$이므로 양쪽을 되풀이해 미분하면 $0 \le n \le 2m$에서 $u^{(n)}(x + 2\pi) = u^{(n)}(x)$이다. 따라서 $f^{(n)}(2\pi) = f^{(n)}(0)$이고 오일러–매클로린 공식의 (1)의 가운데 합은 $0$이다. $h = 2\pi/N$이고 구간의 길이가 $2\pi$이므로 그 (2)에 의해
$$
\begin{aligned}
&\Bigl|2\pi A_N(u) - \int_0^{2\pi} u\Bigr| \\
&\quad \le 4 \cdot 2\pi \cdot K \cdot \Bigl(\frac{1}{N}\Bigr)^{2m}
\end{aligned}
$$
이다. $2\pi$로 나눈다.

**2의 증명.** (i) $\zeta = \exp\bigl(i\,\frac{2\pi n}{N}\bigr)$이라 하면 $e_n(\theta_j) = \zeta^j$이다. $N \mid n$이면 $\frac{2\pi n}{N}$은 $2\pi$의 정수배이므로 $\zeta = 1$이고 평균은 $1$이다. $N \nmid n$이면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $\zeta \ne 1$이다. $\zeta^N = \exp(2\pi in) = 1$이므로 [[complex-finite-sum|복소수의 유한 합]]의 (9)에 의해 $(1 - \zeta)\sum_{j=0}^{N-1} \zeta^j = 1 - \zeta^N = 0$이고 합은 $0$이다.

(ii) $A_N(\alpha f + \beta g) = \alpha A_N(f) + \beta A_N(g)$이다. $p(x) = \sum_{n=-M}^{M} c_n\exp(inx)$이고 $M = N - 1$이면 $|n| \le M$이고 $N \mid n$인 $n$은 $0$뿐이므로 $A_N(p) = c_0$이다. [[fourier-coefficients|푸리에 계수]]의 (6)과 (1)에 의해 $c_0 = \hat{p}(0) = \frac{1}{2\pi}\int_0^{2\pi} p$이다. $\cos(Nx)$는 $\frac{1}{2}\bigl(e_N(x) + e_{-N}(x)\bigr)$이므로 $A_N$의 값은 $1$이고, 한 주기의 적분은 $0$이다.

**3의 증명.** $K$가 자연수일 때 $x$에서의 값이 $\sum_{n=-KN}^{KN} c_n\exp(inx)$인 삼각다항식을 $s_K$라 하자. (2)의 (i)에 의해 $A_N(s_K)$에는 $-KN \le n \le KN$이고 $N \mid n$인 $n$, 곧 $n = kN$($-K \le k \le K$)의 계수만 남으므로
$$
A_N(s_K) = \sum_{k=-K}^{K} c_{kN}
$$
이다. 가정에 의해 각 $j$에서 $K$번째 항이 $s_K(\theta_j)$인 복소수열은 $f(\theta_j)$로 수렴한다(수렴하는 열에서 번호가 $KN$인 항만 남긴 것이다). 유한 개의 수렴하는 복소수열의 합과 상수배의 극한([[limit-laws-for-complex-sequences|복소수열의 극한 법칙]])에 의해 $A_N(s_K)$는 $A_N(f)$로 수렴한다.

**4의 증명.** 모든 실수 $\theta$에서 $1 - 2r\cos\theta + r^2 \ge (1 - r)^2 > 0$이므로 $g$가 정해진다. $w = r\exp(i\theta)$로 두면 $|w| = r < 1$이고, [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)에 의해
$$
\begin{aligned}
\frac{1 + w}{1 - w} &= -1 + \frac{2}{1 - w} \\
&= 1 + 2\sum_{n=1}^{\infty} w^n
\end{aligned}
$$
이다. 왼쪽의 실수부는
$$
\begin{aligned}
\operatorname{Re}\frac{(1 + w)(1 - \overline{w})}{|1 - w|^2} &= \frac{1 - |w|^2}{|1 - w|^2} \\
&= g(\theta)
\end{aligned}
$$
이다. $|1 - w|^2 = 1 - 2r\cos\theta + r^2$이기 때문이다. $2\operatorname{Re} w^n = r^n\exp(in\theta) + r^n\exp(-in\theta)$이므로, 모든 정수 $n$에서 $c_n = r^{|n|}$으로 정한 $(c_n)$의 삼각급수는 모든 실수 $\theta$에서 $g(\theta)$로 수렴한다. $|c_k| + |c_{-k}| = 2r^k$의 급수가 수렴하므로 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (4)에 의해 $\hat{g}(0) = c_0 = 1$이고, 이것이 $\frac{1}{2\pi}\int_0^{2\pi} g$이다. 또 (3)에 의해
$$
\begin{aligned}
A_N(g) &= 1 + 2\sum_{k=1}^{\infty} r^{kN} \\
&= 1 + \frac{2r^N}{1 - r^N}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[점 네 개로 셈한 코사인의 제곱]
$p(x) = (\cos x)^2 = \frac{1}{2} + \frac{1}{2}\cos(2x)$는 차수가 $2$ 이하인 삼각다항식이므로 $N \ge 3$이면 (2)의 (ii)에 의해 $A_N(p) = \frac{1}{2}$입니다. $N = 4$이면 네 값이 $1$, $0$, $1$, $0$이어서 평균이 $\frac{1}{2}$입니다. $N = 2$이면 두 값이 모두 $1$이어서 평균이 $1$이고 한 주기의 평균 $\frac{1}{2}$과 다릅니다.
:::

:::example[오차가 등비수열로 줄어드는 함수]
(4)에서 $r = \frac{1}{2}$이면 $g(\theta) = \frac{3}{5 - 4\cos\theta}$이고 $A_N(g) - 1 = \frac{2}{2^N - 1}$입니다. $N = 1$이면 $A_1(g) = g(0) = 3$이고 오른쪽도 $2$입니다. $N = 10$이면 오차는 $\frac{2}{1023} < 0.002$, $N = 20$이면 $\frac{2}{1048575} < 0.000002$입니다. 점의 수를 두 배로 늘리자 오차가 약 $1/1000$이 되었습니다.
:::

:::counterexample[주기로 이었을 때 끊어지는 함수]
$0 \le x < 2\pi$에서 $f(x) = x$인 $2\pi$-주기함수를 $f$라 합니다. $A_N(f) = \frac{1}{N} \cdot \frac{2\pi}{N} \cdot \frac{(N - 1)N}{2} = \pi - \frac{\pi}{N}$이고 한 주기의 평균은 $\pi$이므로 오차는 정확히 $-\frac{\pi}{N}$입니다. $[0, 2\pi)$ 안에서는 일차함수이지만 $2\pi$에서 값이 뛰므로 (1)의 가정이 깨졌고, 오차는 어떤 상수로도 $1/N^2$의 배수로 눌리지 않습니다.
:::

:::counterexample[한 주기가 아닌 구간]
$[0, \pi]$에서 $u(x) = \sin x$를 $N$칸의 사다리꼴 공식으로 셈하면 오차의 큰 항이 사라지지 않습니다. $u'(\pi) - u'(0) = -2$이므로 오일러–매클로린 공식의 (3)의 둘째 식에서 오차는 $-\frac{h^2}{6}$에 $\frac{\pi h^4}{720}$ 이하의 항을 더한 것입니다($h = \pi/N$). $u$는 $2\pi$-주기이고 무한 번 미분가능하지만 $[0, \pi]$는 한 주기가 아닙니다.
:::

## 확인 질문

:::check[등분점을 모두 같은 만큼 옮기면 (2)는 어떻게 되는가?]
$\theta_j + \alpha$에서의 평균을 쓰면 $e_n$에서의 값은 $\exp(in\alpha)A_N(e_n)$입니다. $N \nmid n$이면 여전히 $0$이고 $n = 0$이면 $1$이므로 (ii)의 등식은 그대로 성립합니다. $N$의 배수인 $n \ne 0$에서는 값이 $\exp(in\alpha)$로 바뀝니다.
:::

:::check[u 가 상수가 아닌데 모든 N 에서 오차가 0 일 수 있는가?]
있습니다. $u(x) = \sin x$이면 $A_1(u) = \sin 0 = 0$이고 $N \ge 2$에서는 차수가 $1$이므로 (2)의 (ii)에 의해 $A_N(u) = 0$입니다. 한 주기의 적분도 $0$입니다. $\cos x$는 $N = 1$에서 오차가 $1$입니다.
:::
