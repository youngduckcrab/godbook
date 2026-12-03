---
title: 푸리에 계수의 예
title_en: Examples of Fourier Coefficients
aliases: [지수함수의 푸리에 계수, 사각파의 푸리에 계수, 0 부터 2π 까지의 x, 계수가 모두 0 인 함수, examples of Fourier coefficients, square wave, Fourier coefficients of the exponential function]
kind: proposition
field: harmonic-analysis
msc: ["42A16"]
level: undergrad
summary: "[−π, π] 의 exp(x) 를 늘인 함수의 계수 (−1)ⁿ(exp π − exp(−π))/(2π(1 − in)), [−π, 0) 에서 0 이고 [0, π) 에서 1 인 사각파의 계수와 s_N(φ; 0) = 1/2, [0, 2π) 의 x 를 늘인 함수의 계수 i/n 을 구하고, 2π 의 정수배에서만 1 인 함수는 영함수가 아닌데 계수가 모두 0 이라는 것을 보인다."
requires: [finite-set, interval, real-number-arithmetic, antiderivative-and-integral-of-power, complex-number, complex-field, complex-conjugate, power-of-a-complex-number, cosine-and-sine, periodicity-of-trigonometric-functions, addition-law-of-complex-exponential, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, derivative-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, power-function-is-continuous, continuity-of-complex-operations, convergence-of-complex-sequences, symmetric-finite-sum, trigonometric-polynomial, periodic-function, integral-of-periodic-function, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series, Example 11.8.3 뒤의 문단 (p.195); 11.8.7소절 Exercises, Exercise 11.8.8 (p.206), Exercise 11.8.12 (p.207)"
    checked: original
    note: "p.195 는 h 의 부분합이 모든 N 에서 s_N(h; 0) = 0 이라 h(0) 과 다른 수로 수렴한다고 하고, 계수는 적분으로 계산되며 'integration does not notice if the value of a function changes at a single point' 라고 적는다. (4)는 이것을 한 점에서만 영함수와 다른 함수로 보인 것이다. Exercise 11.8.8 은 0 < x < 2π 에서 f(x) = x 인 2π-주기함수에 파스발 정리를 써서 Σ 1/n² 을 구하게 한다. (3)의 w 가 이 함수이고(x = 0 의 값은 0 으로 정했다), 이 항목은 계수만 구한다. Exercise 11.8.12 (a)는 (−π, 0) 에서 0, (0, π) 에서 1 이고 0 과 π 의 값은 아무래도 좋은 2π-주기함수 φ 에서 lim s_N(φ; 0) = 1/2 를 보이게 한다. (2)의 φ 가 이 함수 가운데 φ(0) = 1, φ(π) = 0 인 것이고, (2)는 모든 N 에서 s_N(φ; 0) = 1/2 를 보인다. 같은 연습문제의 (a)는 π 의 정수배가 아닌 곳에서 φ = (1 + h)/2 라는 것을 적는다(h 는 Example 11.8.3 의 계단함수)."
  - ref: lebl-diffyqs
    loc: "4.2.3소절 The trigonometric series, Example 4.2.4 (pp.203–205); 4.3.5소절 Exercises, Exercise 4.3.9 (p.215)"
    checked: original
    note: "Example 4.2.4(p.203)는 (−π, 0] 에서 0, (0, π] 에서 π 인 함수를 늘인 사각파(square wave)의 계수 a₀ = π, a_n = 0 과 b_n 을 구한다(pp.203–204). (2)의 φ 를 π 배한 것과 π 의 정수배에서만 다르다. p.205 는 이 사각파의 급수가 π 의 정수배에서 π/2 가 된다고 적고(sin((2k − 1)t) = 0), 그 점들의 값을 π/2 로 바꾼 함수를 늘이면 급수가 모든 곳에서 그 함수와 같다고 적는다. (2)의 s_N(φ; 0) = 1/2 가 같은 계산이고, (4)는 값을 바꾸어도 계수가 그대로라는 것을 영함수와 z 로 보인 것이다. Exercise 4.3.9(p.215)는 (−1, 1] 위의 e^t 를 주기 2 로 늘인 함수의 푸리에 급수를 구하고 t = 1 에서 급수가 무엇으로 수렴하는지 묻는다. (1)은 같은 함수를 [−π, π] 에서 정해 주기 2π 로 늘인 것의 계수이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 계수 계산과 출처 메모를 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수와 $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 정수 지수의 거듭제곱 $(-1)^n$은 [[power-of-a-complex-number]]의 것이다. 복소 지수함수 $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 것이고, 실수 $x$에서 $\exp(x)$는 실수의 지수함수의 값을 $\iota$로 옮긴 복소수이다([[cosine-and-sine|코사인과 사인]]의 (5)에서 $y = 0$). 코사인과 사인, $inx$, $2\pi$-주기적 연장, $2\pi\mathbb{Z}$는 각각 [[cosine-and-sine]], [[trigonometric-polynomial]], [[periodic-function|주기함수]]의 (4), [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 것이다. 적분가능한 $2\pi$-주기함수, 실숫값, 푸리에 계수 $\hat{f}(n)$, 실수 꼴 계수 $a_n(f)$, $b_n(f)$는 [[fourier-coefficients|푸리에 계수]], 부분합 $s_N(f; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이고, $h$는 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수이다. 아래 (1)–(4)에서 정하는 함수의 이름 $E$, $\varphi$, $w$, $z$와 수 $K$는 이 항목과, 이 항목의 번호를 인용하는 자리에서만 쓴다.

다음이 성립한다. 아래에서 $n$은 정수이고 $N$은 $0$ 이상인 정수이다.

1. (지수함수) $E$를, 값이 $\exp(x)$인 함수 $[-\pi, \pi] \to \mathbb{C}$의 $2\pi$-주기적 연장이라 하자. $E$는 실숫값인 적분가능한 $2\pi$-주기함수이고, $[-\pi, \pi)$에서 $E(x) = \exp(x)$, $E(\pi) = \exp(-\pi)$이다. 또 $1 - in \ne 0$이고, $K = (\exp(\pi) - \exp(-\pi))/(2\pi)$로 두면
   $$
   \begin{aligned}
   \hat{E}(n) &= \frac{(-1)^n K}{1 - in} \\
   &= \frac{(-1)^n K(1 + in)}{1 + n^2}
   \end{aligned}
   $$
   이며, $0$ 이상인 $n$에서 $a_n(E) = 2(-1)^n K/(1 + n^2)$이고 양의 정수 $n$에서 $b_n(E) = 2(-1)^{n+1} nK/(1 + n^2)$이다.
2. (사각파) $\varphi$를, $-\pi \le x < 0$이면 값이 $0$이고 $0 \le x < \pi$이면 값이 $1$인 함수 $[-\pi, \pi) \to \mathbb{C}$의 $2\pi$-주기적 연장이라 하자. 모든 실수 $x$에서 $\varphi(x) = \frac12(1 + h(x))$이고, $\varphi$는 실숫값인 적분가능한 $2\pi$-주기함수이다. 또
   $$
   \begin{gathered}
   \hat{\varphi}(0) = \frac12, \\
   \hat{\varphi}(n) = \frac{i\bigl((-1)^n - 1\bigr)}{2\pi n} \quad (n \ne 0)
   \end{gathered}
   $$
   이고, $a_0(\varphi) = 1$, 양의 정수 $n$에서 $a_n(\varphi) = 0$, $b_n(\varphi) = (1 - (-1)^n)/(\pi n)$이다. 모든 실수 $x$에서 $s_N(\varphi; x) = \frac12 + \frac12 s_N(h; x)$이고, 특히 모든 $N$에서 $s_N(\varphi; 0) = \frac12$이다. 따라서 $\varphi$의 푸리에 급수는 $x = 0$에서 $\frac12$로 수렴하지만 $\varphi(0) = 1$이다.
3. ($0$부터 $2\pi$까지의 $x$) $w$를, 값이 $x$인 함수 $[0, 2\pi) \to \mathbb{C}$의 $2\pi$-주기적 연장이라 하자. $w$는 실숫값인 적분가능한 $2\pi$-주기함수이고
   $$
   \hat{w}(0) = \pi, \quad \hat{w}(n) = \frac{i}{n} \ (n \ne 0)
   $$
   이며, $a_0(w) = 2\pi$, 양의 정수 $n$에서 $a_n(w) = 0$, $b_n(w) = -2/n$이다.
4. (계수가 모두 $0$인 함수) $z : \mathbb{R} \to \mathbb{C}$를 $x \in 2\pi\mathbb{Z}$이면 $z(x) = 1$, 그렇지 않으면 $z(x) = 0$으로 정하자. $z$는 실숫값인 적분가능한 $2\pi$-주기함수이고, 모든 정수 $n$에서 $\hat{z}(n) = 0$이며, 모든 $N$과 모든 실수 $x$에서 $s_N(z; x) = 0$이다. 그러나 $z(0) = 1$이므로 $z$는 영함수가 아니다. 곧 영함수와 $z$는 서로 다른 함수인데 푸리에 계수가 모두 같다.
:::

:::english
Complex numbers and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$ and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field; integer powers $(-1)^n$ are those of the entry on powers of a complex number. The complex exponential $\exp$ is that of the entry on the addition law of the complex exponential, and for a real number $x$, $\exp(x)$ is the value of the real exponential function moved by $\iota$ to a complex number (item (5) of the entry on cosine and sine with $y = 0$). Cosine and sine, $inx$, $2\pi$-periodic extensions, and $2\pi\mathbb{Z}$ are those of the entry on cosine and sine, the entry on trigonometric polynomials, item (4) of the entry on periodic functions, and the entry on periodicity of trigonometric functions, respectively. Integrable $2\pi$-periodic functions, real-valuedness, Fourier coefficients $\hat{f}(n)$, and real Fourier coefficients $a_n(f)$, $b_n(f)$ are those of the entry on Fourier coefficients; partial sums $s_N(f; x)$ are those of the entry on partial sums of a Fourier series; and $h$ is the step function of item (2) of the entry on Fourier coefficients of basic functions. The names $E$, $\varphi$, $w$, $z$ of the functions and the number $K$ defined in (1)–(4) below are used only in this entry and where its items are cited.

The following hold. Below, $n$ is an integer and $N$ is an integer with $N \ge 0$.

1. (The exponential function) Let $E$ be the $2\pi$-periodic extension of the function $[-\pi, \pi] \to \mathbb{C}$ with value $\exp(x)$. Then $E$ is a real-valued integrable $2\pi$-periodic function, $E(x) = \exp(x)$ on $[-\pi, \pi)$, and $E(\pi) = \exp(-\pi)$. Moreover $1 - in \ne 0$, and with $K = (\exp(\pi) - \exp(-\pi))/(2\pi)$,
   $$
   \begin{aligned}
   \hat{E}(n) &= \frac{(-1)^n K}{1 - in} \\
   &= \frac{(-1)^n K(1 + in)}{1 + n^2}
   \end{aligned};
   $$
   for $n \ge 0$, $a_n(E) = 2(-1)^n K/(1 + n^2)$, and for a positive integer $n$, $b_n(E) = 2(-1)^{n+1} nK/(1 + n^2)$.
2. (A square wave) Let $\varphi$ be the $2\pi$-periodic extension of the function $[-\pi, \pi) \to \mathbb{C}$ with value $0$ for $-\pi \le x < 0$ and value $1$ for $0 \le x < \pi$. Then $\varphi(x) = \frac12(1 + h(x))$ for every real number $x$, and $\varphi$ is a real-valued integrable $2\pi$-periodic function. Moreover
   $$
   \begin{gathered}
   \hat{\varphi}(0) = \frac12, \\
   \hat{\varphi}(n) = \frac{i\bigl((-1)^n - 1\bigr)}{2\pi n} \quad (n \ne 0),
   \end{gathered}
   $$
   $a_0(\varphi) = 1$, and for a positive integer $n$, $a_n(\varphi) = 0$ and $b_n(\varphi) = (1 - (-1)^n)/(\pi n)$. For every real number $x$, $s_N(\varphi; x) = \frac12 + \frac12 s_N(h; x)$; in particular $s_N(\varphi; 0) = \frac12$ for every $N$. Hence the Fourier series of $\varphi$ converges to $\frac12$ at $x = 0$, but $\varphi(0) = 1$.
3. ($x$ from $0$ to $2\pi$) Let $w$ be the $2\pi$-periodic extension of the function $[0, 2\pi) \to \mathbb{C}$ with value $x$. Then $w$ is a real-valued integrable $2\pi$-periodic function,
   $$
   \hat{w}(0) = \pi, \quad \hat{w}(n) = \frac{i}{n} \ (n \ne 0),
   $$
   $a_0(w) = 2\pi$, and for a positive integer $n$, $a_n(w) = 0$ and $b_n(w) = -2/n$.
4. (A function whose coefficients are all $0$) Define $z : \mathbb{R} \to \mathbb{C}$ by $z(x) = 1$ if $x \in 2\pi\mathbb{Z}$ and $z(x) = 0$ otherwise. Then $z$ is a real-valued integrable $2\pi$-periodic function, $\hat{z}(n) = 0$ for every integer $n$, and $s_N(z; x) = 0$ for every $N$ and every real number $x$. But $z(0) = 1$, so $z$ is not the zero function. That is, the zero function and $z$ are different functions with the same Fourier coefficients.
:::

## 직관

[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 네 함수가 뒤 단원에서 계속 쓰일 본보기라면, 여기의 넷은 계산 방법과 정의의 경계를 보여 주는 예입니다.

(1)의 지수함수는 $\exp(x)\exp(-inx) = \exp((1 - in)x)$이므로 부분적분 없이 한 번에 적분됩니다. $|\hat{E}(n)|$은 $(\exp(\pi) - \exp(-\pi))/(2\pi\sqrt{1 + n^2})$이므로 $|n|$이 커지면 $1/|n|$의 상수배처럼 줄어듭니다. 연속인 $g$, $q$의 계수가 $1/n^2$의 상수배로 어림되는 것보다 느립니다. $E$는 $\pi$의 홀수배에서 값이 뛰는 함수입니다(왼쪽에서는 $\exp(\pi)$에 가깝고, 그 점의 값은 $\exp(-\pi)$).

(2)의 사각파는 $h$를 반으로 줄이고 $\frac12$만큼 올린 것이라, 계수를 다시 계산하지 않고 계수의 선형성으로 얻습니다. $x = 0$에서 부분합은 늘 $\frac12$이고, 이것은 왼쪽 값 $0$과 오른쪽 값 $1$의 평균입니다.

(3)의 $w$는 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 $r$과 닮았습니다. $0 < x < 2\pi$에서 $w(x) - \pi = r(x - \pi)$이므로 $w$는 $r$을 오른쪽으로 $\pi$ 옮기고 $\pi$만큼 올린 함수와 한 주기 안에서 한 점($2\pi$의 정수배)에서만 다릅니다. 실제로 $n \ne 0$에서 $\hat{w}(n) = i/n = (-1)^n\hat{r}(n)$이고, $(-1)^n = \exp(-in\pi)$가 곱해진 꼴입니다.

(4)는 적분가능한 $2\pi$-주기함수의 계수가 함수를 하나로 정하지 못한다는 것을 보여 줍니다. $z$와 영함수는 $[-\pi, \pi]$ 안에서 $0$ 한 점에서만 다르고, 유한 개의 점에서 값을 바꾸어도 적분은 그대로이기 때문입니다([[fourier-coefficients|푸리에 계수]]의 (7)).

## 증명

:::idea
(1)은 피적분함수를 $\exp((1 - in)x)$ 하나로 묶어 복소수값 함수의 미적분학의 기본정리로 적분한다. (2)는 계수와 부분합의 선형성, (3)은 주기 구간을 $[0, 2\pi]$로 잡아 $x\exp(-inx)$의 적분 공식, (4)는 유한 개의 점에서만 다른 함수의 계수가 같다는 것이다.
:::

:::hint
(1)에서 $\exp((1 - in)\pi) = \exp(\pi)\exp(-in\pi)$이고 $\exp(-in\pi) = (-1)^n$입니다.
:::

:::proof
"계수 (n)"은 [[fourier-coefficients]], "부분합 (n)"은 [[fourier-partial-sums]], "기본 (n)"은 [[fourier-coefficients-of-basic-functions]], "주기 (n)"은 [[periodic-function]], "복소 적분 (n)"은 [[integral-of-complex-valued-function]], "덧셈 법칙 (n)"은 [[addition-law-of-complex-exponential]]의 번호이다.

**1의 증명.** [[cosine-and-sine]]의 (5)를 $y = 0$에 쓰면($\cos 0 = 1$, $\sin 0 = 0$) 실수 $x$에서 $\exp(\iota(x)) = \iota(\exp x)$이므로, 값이 $\exp(x)$인 함수 $g_0 : [-\pi, \pi] \to \mathbb{C}$는 실수 값만 갖는다. [[derivative-of-complex-valued-function]]의 (8)과 (1)에 의해 $t$에서의 값이 $\exp(c_0 t)$인 함수 $\mathbb{R} \to \mathbb{C}$는 연속이고 $g_0$은 $c_0 = 1$인 것의 제한이므로, 복소 적분 (3)에 의해 $g_0$은 적분가능하다. 계수 (7)의 (iii)에 의해 $E$는 적분가능한 $2\pi$-주기함수이고, 주기 (4)의 (iii)에 의해 $[-\pi, \pi)$에서 $E = g_0$, $E(\pi) = g_0(-\pi) = \exp(-\pi)$이다. $E$의 값은 $g_0$의 값이므로 $E$는 실숫값이다.

$\operatorname{Re}(1 - in) = 1$이므로 $1 - in \ne 0$이다. 덧셈 법칙 (1)과 [[complex-field]]의 (1), (2)에 의해 $\exp(\iota(x))\exp(-inx) = \exp(\iota(x) - i\,\iota(n)\,\iota(x)) = \exp((1 - in)\iota(x))$이다. 계수 (7)의 (iii)과 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분학의 기본정리]]의 (4)의 (i)을 $c_0 = 1 - in$으로 쓰면
$$
2\pi\hat{E}(n) = \frac{\exp(c_0\pi) - \exp(-c_0\pi)}{c_0}
$$
이다. 덧셈 법칙 (1)과 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (1)의 (iii)에 의해 $\exp(c_0\pi) = \exp(\pi)\exp(-in\pi) = (-1)^n\exp(\pi)$이고 $\exp(-c_0\pi) = \exp(-\pi)\exp(in\pi) = (-1)^n\exp(-\pi)$이다. 따라서 $2\pi\hat{E}(n) = (-1)^n(\exp(\pi) - \exp(-\pi))/(1 - in)$이고, $2\pi$로 나누면 첫 식이 나온다. $(1 - in)(1 + in) = 1 + n^2$이므로 $\frac{1}{1 - in} = \frac{1 + in}{1 + n^2}$이고 둘째 식이 나온다. 기본 (1)의 (iii)에 의해 $(-1)^{-n} = (-1)^n$이므로 $\hat{E}(-n) = (-1)^n K(1 - in)/(1 + n^2)$이다. 계수 (4)의 (i)에 의해 $a_0(E) = 2\hat{E}(0) = 2K$이다. $n \ge 1$에서 $(1 + in) + (1 - in) = 2$이고 $i\bigl((1 + in) - (1 - in)\bigr) = i \cdot 2in = -2n$이므로, 계수 (4)의 (i)에 의해 $a_n(E) = \hat{E}(n) + \hat{E}(-n) = 2(-1)^n K/(1 + n^2)$이고 $b_n(E) = i(\hat{E}(n) - \hat{E}(-n)) = -2n(-1)^n K/(1 + n^2)$이다. $-(-1)^n = (-1)^{n+1}$이므로 진술의 식이다. $n = 0$에서도 $a_0(E) = 2K$는 진술의 식 $2(-1)^0 K/(1 + 0^2)$와 같다.

**2의 증명.** $x$에서의 값이 $\frac12(1 + h(x))$인 함수는 주기 (3)에 의해 $2\pi$-주기이고, $[-\pi, \pi)$에서 $h(x) = -1$이면 $0$, $h(x) = 1$이면 $1$이므로 $\varphi$를 정한 함수와 같다. 주기 (4)의 (ii)의 유일성에 의해 이 함수는 $\varphi$이다. $1$은 값이 $1$인 상수함수로서 적분가능한 $2\pi$-주기함수이므로(계수 (6)) 계수 (2)에 의해 $\varphi$도 그렇고, 값이 실수이다. 계수 (2)와 (6), 기본 (2)에 의해 $\hat{\varphi}(0) = \frac12(1 + 0) = \frac12$이고 $n \ne 0$에서 $\hat{\varphi}(n) = \frac12\hat{h}(n)$이다. 계수 (4)의 (i)에 의해 $a_0(\varphi) = 1$이고 $n \ge 1$에서 $a_n(\varphi) = \frac12 a_n(h) = 0$, $b_n(\varphi) = \frac12 b_n(h)$이다. 부분합 (1)에 의해 상수함수 $1$은 차수가 $0$ 이하인 삼각다항식이므로 모든 $N$에서 $s_N(1; x) = 1$이고, 부분합 (2)에 의해 $s_N(\varphi; x) = \frac12 s_N(1; x) + \frac12 s_N(h; x) = \frac12 + \frac12 s_N(h; x)$이다. 기본 (2)에 의해 $s_N(h; 0) = 0$이므로 $s_N(\varphi; 0) = \frac12$이다. 모든 항이 $\frac12$인 수열은 $\frac12$로 수렴하므로([[convergence-of-complex-sequences]]의 (2)와 (6)) $\varphi$의 푸리에 급수는 $0$에서 $\frac12$로 수렴한다. $\varphi(0) = 1$은 정의에서 바로 나온다.

**3의 증명.** 주기 (4)의 (ii)를 $a = 0$에 쓰면 $w$는 $2\pi$-주기이고 $[0, 2\pi)$에서 $w(x) = x$이며, 따라서 실숫값이다. $x$에서의 값이 $\iota(x)$인 함수 $[0, 2\pi] \to \mathbb{C}$는 [[power-function-is-continuous]]의 (1)($p_1$)과 [[continuity-of-complex-operations]]의 (1)에 의해 연속이므로 복소 적분 (3)에 의해 $[0, 2\pi]$에서 적분가능하다. $w$는 $[0, 2\pi]$에서 $2\pi$ 한 점을 빼면 이 함수와 같으므로, 계수 (7)의 (i)에 의해 $w$는 $[0, 2\pi]$에서 적분가능하다. [[integral-of-periodic-function|주기함수의 적분]]의 (1)을 $a_0 = 0$으로 쓰면 $w$는 $[-\pi, \pi]$에서 적분가능하므로 적분가능한 $2\pi$-주기함수이다. 계수 (1)에 의해 $\hat{w}(n) = \frac{1}{2\pi}\int_0^{2\pi} w(x)\exp(-inx)\,dx$이고, $x$에서의 값이 $\iota(x)\exp(-inx)$인 함수는 연속인 두 함수의 곱이므로(값이 $\exp(-inx)$인 함수의 연속은 [[derivative-of-complex-valued-function]]의 (8)과 (1), 곱의 연속은 [[continuity-of-complex-operations]]의 (3)) 복소 적분 (3)에 의해 $[0, 2\pi]$에서 적분가능하고, 피적분함수가 $2\pi$ 한 점을 빼면 이것과 같으므로 계수 (7)의 (i)에 의해 이 적분은 $\int_0^{2\pi} x\exp(-inx)\,dx$와 같다. $n = 0$이면 [[antiderivative-and-integral-of-power]]의 (3)과 복소 적분 (2)에 의해 이것은 $(2\pi)^2/2 = 2\pi^2$이므로 $\hat{w}(0) = \pi$이다. $n \ne 0$이면 기본 (1)의 (iii)을 정수 $2n$에 쓰면 $\exp(-in \cdot 2\pi) = \exp(-i(2n)\pi) = (-1)^{2n} = 1$이므로, 기본 (1)의 (ii)를 $\alpha = 0$, $\beta = 2\pi$에 쓰면
$$
\begin{aligned}
&\int_0^{2\pi} x\exp(-inx)\,dx \\
&\quad = \frac{i}{n}(2\pi - 0) + \frac{1 - 1}{n^2} = \frac{2\pi i}{n}
\end{aligned}
$$
이고 $\hat{w}(n) = i/n$이다. $\hat{w}(-n) = -\hat{w}(n)$이므로 계수 (4)의 (i)에 의해 $a_0(w) = 2\pi$, $a_n(w) = 0$, $b_n(w) = 2i \cdot \frac{i}{n} = -\frac{2}{n}$이다.

**4의 증명.** $x \in 2\pi\mathbb{Z}$인 것은 정확히 $x + 2\pi \in 2\pi\mathbb{Z}$일 때이므로 모든 실수 $x$에서 $z(x + 2\pi) = z(x)$이고, $z$는 $2\pi$-주기이며 값이 실수이다. $[-\pi, \pi]$에서 $2\pi\mathbb{Z}$의 원소는 $0$뿐이다($x = 2\pi k$이고 $-\pi \le x \le \pi$이면 $-\frac12 \le k \le \frac12$이므로 정수 $k$는 $0$이다). 따라서 $[-\pi, \pi] - \{0\}$에서 $z$는 영함수와 같다. 영함수는 값이 $0$인 상수함수이므로 계수 (6)에 의해 적분가능한 $2\pi$-주기함수이고 모든 계수가 $0$이다. 계수 (7)의 (ii)에 의해 $z$는 적분가능한 $2\pi$-주기함수이고 모든 $n$에서 $\hat{z}(n) = 0$이다. 따라서 모든 $N$과 $x$에서 $s_N(z; x) = \sum_{n=-N}^{N} 0 = 0$이다([[symmetric-finite-sum]]의 (3)). $\blacksquare$
:::

## 예시와 반례

:::example[$E$의 처음 계수]
(1)에서 $n = 0$이면 $\hat{E}(0) = (\exp(\pi) - \exp(-\pi))/(2\pi)$입니다. 이것은 $\frac{1}{2\pi}\int_{-\pi}^{\pi}\exp(x)\,dx$, 곧 $[-\pi, \pi]$ 위의 $\exp$의 평균값입니다. $n = 1$이면 $(-1)^1 = -1$이므로 $\hat{E}(1) = -(\exp(\pi) - \exp(-\pi))(1 + i)/(4\pi)$이고, $\hat{E}(-1)$은 그 켤레 $-(\exp(\pi) - \exp(-\pi))(1 - i)/(4\pi)$입니다. $E$가 실숫값이므로 [[fourier-coefficients|푸리에 계수]]의 (4)의 (ii)대로 켤레 관계가 성립합니다.
:::

:::counterexample[계수가 모두 같은 서로 다른 두 함수]
(4)의 $z$와 영함수는 모든 푸리에 계수가 같지만 $x = 0$에서 값이 다릅니다. 그래서 "푸리에 계수가 모두 같으면 두 함수가 같다"는 문장은 적분가능한 $2\pi$-주기함수 전체에서는 거짓입니다. 이 반례에서 $z$는 $2\pi$의 정수배에서 연속이 아닙니다.
:::

## 확인 질문

:::check[(2)의 $\varphi$에서 $b_1(\varphi)$와 $b_2(\varphi)$는?]
(2)에 의해 $b_1(\varphi) = (1 - (-1))/\pi = 2/\pi$이고 $b_2(\varphi) = (1 - 1)/(2\pi) = 0$입니다.
:::

:::check[(3)의 $w$에서 $s_1(w; x)$는?]
$\hat{w}(0) = \pi$, $\hat{w}(1) = i$, $\hat{w}(-1) = -i$이므로 $s_1(w; x) = \pi + i\exp(ix) - i\exp(-ix)$입니다. 실수 꼴로는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 (3)에 의해 $a_0(w)/2 + b_1(w)\sin x = \pi - 2\sin x$입니다.
:::
