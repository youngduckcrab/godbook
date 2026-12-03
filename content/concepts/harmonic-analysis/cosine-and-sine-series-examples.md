---
title: 코사인 급수와 사인 급수의 예
title_en: Examples of Cosine and Sine Series
aliases: [사인 급수의 예, 코사인 급수의 예, x(π − x) 의 사인 급수, x 의 코사인 급수와 사인 급수, examples of sine series, examples of cosine series, sine series of x(pi - x)]
kind: proposition
field: harmonic-analysis
msc: ["42A16", "42A20"]
level: undergrad
summary: "[0, π] 위의 x(π − x) 의 사인 급수는 계수가 m 이 홀수일 때 8/(πm³), 짝수일 때 0 이고, 계수의 감소에서 연장이 연속미분가능하며 그 도함수가 π − 2|x| 임을 얻어 사인 급수가 고르게 수렴함을 보인다. x = π/2 에 넣어 Σ(−1)^{k−1}/(2k − 1)³ = π³/32 를 얻는다. [0, π] 위의 x 의 코사인 급수는 절댓값 함수의 푸리에 급수로 고르게 수렴하고, 사인 급수는 톱니 모양 함수의 푸리에 급수라 0 < x < π 에서는 x 로, x = π 에서는 π 가 아닌 0 으로 수렴한다."
requires: [mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, series-and-partial-sums, interval, derivative, derivative-rules, derivative-of-power, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, addition-law-of-complex-exponential, cosine-and-sine, periodicity-of-trigonometric-functions, continuity-of-complex-operations, derivative-of-complex-valued-function, symmetric-finite-sum, periodic-function, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, absolutely-convergent-trigonometric-series, uniqueness-of-fourier-coefficients, pointwise-convergence-for-piecewise-c1, even-and-odd-functions, fourier-cosine-and-sine-series, decay-of-fourier-coefficients]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "4.3절 More on the Fourier series, 4.3.4소절 Rates of convergence and smoothness, Example 4.3.6 (pp.212–213); 4.4절 Sine and cosine series, 4.4.1소절 Odd and even periodic functions, Example 4.4.1 (pp.218–219); 4.4.2소절 Sine and cosine series, Example 4.4.2 와 Exercise 4.4.3 (p.221); 4.4.3소절 Application, Example 4.4.3 (p.222); 4.4.4소절 Exercises, Exercise 4.4.6 (p.224), Exercise 4.4.11 (p.225); 4.8절 D’Alembert solution of the wave equation, 4.8.5소절 Exercises, Exercise 4.8.4 (p.257); 4.6절 PDEs, separation of variables, and the heat equation, 4.6.2소절 Separation of variables, Example 4.6.1 (pp.235–236); 4.2절 The trigonometric series, 4.2.3소절 The trigonometric series, Example 4.2.3 (pp.201–203), Example 4.2.4 (pp.203–205); 4.3절 More on the Fourier series, 4.3.1소절 2L-periodic functions, Example 4.3.1 (pp.209–210), 4.3.5소절 Exercises, Exercise 4.3.10 (p.216), Exercise 4.3.11 (p.216), Exercise 4.3.105 (p.217)"
    checked: original
    note: "Example 4.3.6(pp.212–213)은 −1 < t ≤ 0 에서 (t + 1)t, 0 < t ≤ 1 에서 (1 − t)t 인 함수를 2-주기로 넓힌 것, 곧 [0, 1] 위의 t(1 − t) 의 홀인 주기적 연장의 계수를 b_n = 8/(π³n³)(n 홀수), 0(n 짝수)으로 적고 적분 계산은 독자에게 맡긴다. (1)은 같은 함수를 구간 [0, π] 에서 다룬 것이고, 계수를 적분 대신 계수의 감소와 매끄러움의 (5)와 푸리에 계수의 유일성으로 얻는다. 예시 '$x(\\pi - x)$의 사인 급수의 처음 두 항' 은 출처가 이 예에서 세 번째 조화항까지 그려 f 와 거의 구별되지 않는다고 적은 것과 같은 발상이다. Example 4.4.1(pp.218–219)은 같은 함수 t(1 − t) 의 홀인 2-주기적 연장과 짝인 2-주기적 연장을 그린다. Example 4.6.1 (pp.235–236)은 0 < x < 1 에서 50x(1 − x) 의 사인 급수의 계수를 n 이 홀수이면 400/(π³n³), 짝수이면 0 으로 구한다. (1)의 (i)과 같은 꼴의 함수의 같은 계산이다. 같은 Example 4.3.6 은 f′ 이 [−1, 0] 에서 2t + 1, [0, 1] 에서 1 − 2t 이고 0 에서 꺾인다고 적는다. 확인 질문 '(1)의 $F_s$의 도함수의 푸리에 급수는 어떤 함수의 코사인 급수인가?' 의 F_s′ = π − 2g 와 같은 꼴이다. Exercise 4.3.10 (p.216)은 (−1, 1] 에서 t² 인 주기함수의 급수에 t = 0 을 넣어 Σ (−1)^n/n² 을 구하게 하고, Exercise 4.3.105 (p.217)는 (−π, π) 에서 t/2 인 주기함수의 급수에 t = π/2 를 넣어 π/4 의 급수를 얻게 한다. (1)의 (iv)가 x = π/2 를 넣어 급수의 값을 얻는 것과 같은 발상이다. Exercise 4.8.4(p.257)는 처음 위치가 y(x, 0) = x(π − x) 인 파동방정식을 풀게 하고, 힌트로 y(x, 0) 의 사인 급수를 써도 된다고 적는다. Example 4.4.2(p.221)는 [0, π] 위의 t² 의 짝인 주기적 연장의 계수를 구하고, 계수가 1/n² 처럼 주는 것에서 연장이 연속임을, 도함수가 1/n 처럼 주는 사인 급수라 뛰는 점이 있음을 읽는다. Exercise 4.4.3 b)(p.221)는 짝인 주기적 연장의 도함수가 도함수의 홀인 주기적 연장인 까닭을 묻는다. 확인 질문 '(1)의 $F_s$의 도함수의 푸리에 급수는 어떤 함수의 코사인 급수인가?' 는 홀과 짝을 바꾼 같은 발상이다. Exercise 4.4.6(p.224)은 [0, π] 위의 t 의 홀인 주기적 연장과 짝인 주기적 연장의 푸리에 급수를 구하게 하고, (2)가 그 두 급수이다. Example 4.2.3 (pp.201–203)은 (−π, π] 에서 t 인 sawtooth 의 계수를 b_n = 2(−1)^{n+1}/n 으로 구한다. (2)의 (i)의 b_m(F_s) 와 같은 계수이고, 그 함수는 ±π 에서의 값만 r 과 다르다. Example 4.3.1 (pp.209–210)은 (−1, 1] 에서 |t| 인 2-주기함수의 계수를 구하고 불연속점이 없다고 적는다. (2)의 (i), (ii)의 F_c = g 를 구간 [−1, 1] 에서 다룬 것이다. Example 4.4.3(p.222)은 [0, 1] 위의 t 의 사인 급수의 계수를 2(−1)^{n+1}/(nπ) 로 적는다. 출처는 홀인 주기적 연장을 [0, L] 에서 f, (−L, 0) 에서 −f(−t) 로 정하고 보통 f(0) = f(L) = 0 을 가정한다고 적는다(4.4.1소절, p.218). 이 사이트의 사인 급수는 끝값을 0 으로 바꾼 함수의 홀인 연장이다. 반례 '$[0, \\pi]$ 위의 $x$의 사인 급수와 $x = \\pi$' 는 이 차이가 드러나는 경우이다. Example 4.2.4 (pp.203–205)는 square wave 의 급수가 사인 항뿐이라 π 의 정수배에서 모든 사인 항이 0 이 되어 급수가 π/2 가 된다고 적는다. 그 반례의 부분합이 π 에서 언제나 0 인 것과 같은 발상이다. Exercise 4.3.11 (p.216)도 (−3, 3] 에서 0, t 인 주기함수의 푸리에 급수의 값을 뛰는 점 t = 3 을 포함한 여러 점에서 계산 없이 구하게 한다. Exercise 4.4.11(p.225)은 [0, 2] 위의 t²(2 − t) 의 홀인 주기적 연장의 값을 여러 점에서 구하게 하고, 확인 질문 '$x(\\pi - x)$의 사인 급수는 $x = -\\pi/2$에서 무엇으로 수렴하는가?' 는 홀인 연장의 값을 읽는다는 점에서 같은 발상이다."
  - ref: lebl-basic-analysis-2
    loc: "11.7절 The Stone–Weierstrass theorem, 11.7.2소절 Stone–Weierstrass approximation, Example 11.7.14 (p.188); 11.8절 Fourier series, 11.8.2소절 Fourier series, Example 11.8.3 과 그 뒤의 두 번째 예와 문단 (pp.194–195); 11.8.7소절 Exercises, Exercise 11.8.12 (p.207)"
    checked: original
    note: "Example 11.8.3(p.194)은 [0, π] 에서 1, (−π, 0) 에서 −1 인 계단함수 h 의 계수를 구하고, 이어지는 두 번째 예(p.195)는 [−π, π] 위의 |x| 를 2π-주기로 넓힌 g 의 계수와 부분합 π/2 + Σ 2((−1)^n − 1)/(πn²) cos(nx) 를 적는다. (2)의 코사인 급수의 F_c 는 이 g 이다. 그 뒤의 문단(p.195)은 뛰는 점 x = 0 에서 모든 N 에 대해 s_N(h; 0) = 0 이라 h(0) 과 다른 수로 수렴한다고 적고, 계수가 h 는 대략 1/n, g 는 대략 1/n² 처럼 0 으로 간다고 적는다. 반례 '$[0, \\pi]$ 위의 $x$의 사인 급수와 $x = \\pi$' 는 뛰는 점에서 부분합이 모두 0 이라는 같은 발상이다. 같은 쪽의 문단(p.195)은 (−π, π] 에서 x 인 함수를 주기적으로 넓힌 것이 ±π 에서 불연속이라고 적는데, 그 함수는 그 반례의 F_s = r 과 ±π 에서의 값만 다르다. Exercise 11.8.12 (p.207)는 뛰는 점에서 푸리에 급수가 두 한쪽 극한의 평균으로 수렴함을 보이게 한다. 그 반례의 극한 0 은 r 의 π 에서의 두 한쪽 극한 π 와 −π 의 평균이다. Example 11.7.14(p.188)는 [0, π] 위의 연속함수가 모두 고르게 수렴하는 푸리에 코사인 급수를 갖는다고 결론 내리면 안 된다고 적는다. (2)의 (ii)는 [0, π] 위의 x 의 코사인 급수가 고르게 수렴하는 경우이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 계수 8/(πm³), π³/32, 208/(27π) 와 diffyqs 의 출처 대목(Example 4.4.1, 'generally assume')을 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 정수 지수의 거듭제곱 $(-1)^n$은 [[power-of-a-complex-number]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], 원주율 $\pi$는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 것이다. 적분가능한 $2\pi$-주기함수, 푸리에 계수 $\hat{f}(n)$, 실수 꼴 계수 $a_n(f)$, $b_m(f)$는 [[fourier-coefficients|푸리에 계수]]의 것이고, 푸리에 급수, 부분합 $s_N(f; x)$, 고른 수렴은 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다. 짝함수, 홀함수, 짝인 주기적 연장과 홀인 주기적 연장은 [[even-and-odd-functions|짝함수와 홀함수]]의 것이다. 이 항목의 **코사인 급수**와 **사인 급수**는 $[0, \pi]$ 위의 함수에 대해 [[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]]에서 정한 것이고, $F_c$, $F_s$, $\varphi^{\circ}$도 그 항목의 것이다. 함수의 이름 $g$와 $r$은 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (3)의 절댓값 함수와 (4)의 톱니 모양 함수이다. 연속미분가능과 도함수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이다.

다음이 성립한다. 아래에서 $n$은 정수, $m$은 양의 정수, $N$은 $0$ 이상인 정수이다.

1. ($x(\pi - x)$의 사인 급수) $\varphi(x) = x(\pi - x)$로 정한 $\varphi : [0, \pi] \to \mathbb{C}$의 사인 급수를 생각한다.
   - (i) $\varphi(0) = \varphi(\pi) = 0$이므로 $F_s$는 $\varphi$의 홀인 주기적 연장이다. $\hat{F_s}(0) = 0$이고 $n \ne 0$이면
     $$
     \hat{F_s}(n) = \frac{2i\bigl((-1)^n - 1\bigr)}{\pi n^3}
     $$
     이며, $a_n(F_s) = 0$이고
     $$
     b_m(F_s) = \frac{4\bigl(1 - (-1)^m\bigr)}{\pi m^3}
     $$
     이다. 곧 $m$이 홀수이면 $b_m(F_s) = 8/(\pi m^3)$이고, 짝수이면 $0$이다.
   - (ii) $F_s$는 연속미분가능하고 $F_s' = \pi - 2g$이다. 곧 $[-\pi, \pi]$의 모든 $x$에서 $F_s'(x) = \pi - 2|x|$이다.
   - (iii) 사인 급수는 $\mathbb{R}$ 위에서 $F_s$로 고르게 수렴한다. 곧 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어, $N \ge N_0$인 모든 정수 $N$과 모든 실수 $x$에서
     $$
     \bigl|F_s(x) - s_N(F_s; x)\bigr| < \varepsilon
     $$
     이다. 여기서 사인 급수의 $N$번째 부분합 $s_N(F_s; x)$는 $\sum_{n=1}^{N} b_n(F_s)\sin(nx)$이다. 특히 $[0, \pi]$의 모든 $x$에서 사인 급수는 $x(\pi - x)$로 수렴한다.
   - (iv) 자연수 $k$에서의 값이 $(-1)^{k-1}/(2k - 1)^3$인 실수열의 급수는 수렴하고
     $$
     \sum_{k=1}^{\infty} \frac{(-1)^{k-1}}{(2k - 1)^3} = \frac{\pi^3}{32}
     $$
     이다.
2. ($[0, \pi]$ 위의 $x$의 두 급수) $\psi(x) = x$로 정한 $\psi : [0, \pi] \to \mathbb{C}$를 생각한다.
   - (i) $\psi$의 코사인 급수의 $F_c$는 $g$이고, 사인 급수의 $F_s$는 $r$이다. 따라서 $a_0(F_c) = \pi$, $a_m(F_c) = 2\bigl((-1)^m - 1\bigr)/(\pi m^2)$, $b_m(F_s) = 2(-1)^{m+1}/m$이다.
   - (ii) 코사인 급수는 $\mathbb{R}$ 위에서 $g$로 고르게 수렴한다. 특히 $[0, \pi]$의 모든 $x$에서 코사인 급수는 $x$로 수렴한다.
   - (iii) $0 < x < \pi$이면 사인 급수는 $x$에서 $x$로 수렴한다. $x = 0$과 $x = \pi$에서는 사인 급수의 모든 부분합이 $0$이라 사인 급수는 $0$으로 수렴하고, 따라서 $x = \pi$에서 $\psi(\pi) = \pi$로 수렴하지 않는다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are as in the complex number entry; the field operations of $\mathbb{C}$, the map $\iota$, and the convention for using real numbers as complex numbers are as in the complex field entry; the modulus is as in its entry, and integer powers $(-1)^n$ are as in the entry on powers of a complex number. Cosine and sine are as in their entry, and $\pi$ is as in the entry on periodicity of the trigonometric functions. Integrable $2\pi$-periodic functions, Fourier coefficients $\hat{f}(n)$, and real-form coefficients $a_n(f)$, $b_m(f)$ are as in the Fourier coefficient entry; Fourier series, partial sums $s_N(f; x)$, and uniform convergence are as in the entry on partial sums of Fourier series. Even and odd functions and even and odd periodic extensions are as in the entry on even and odd functions. In this entry the **cosine series** and **sine series** are those defined for functions on $[0, \pi]$ in the entry on cosine and sine series, and $F_c$, $F_s$, $\varphi^{\circ}$ are as in that entry. The names $g$ and $r$ denote the absolute value function of (3) and the sawtooth function of (4) of the entry on Fourier coefficients of basic functions. Continuous differentiability and derivatives are as in the entry on differentiation of complex-valued functions of a real variable.

The following hold. Below, $n$ is an integer, $m$ a positive integer, and $N$ an integer with $N \ge 0$.

1. (Sine series of $x(\pi - x)$) Consider the sine series of $\varphi : [0, \pi] \to \mathbb{C}$ given by $\varphi(x) = x(\pi - x)$.
   - (i) Since $\varphi(0) = \varphi(\pi) = 0$, $F_s$ is the odd periodic extension of $\varphi$. We have $\hat{F_s}(0) = 0$ and, for $n \ne 0$,
     $$
     \hat{F_s}(n) = \frac{2i\bigl((-1)^n - 1\bigr)}{\pi n^3};
     $$
     moreover $a_n(F_s) = 0$ and
     $$
     b_m(F_s) = \frac{4\bigl(1 - (-1)^m\bigr)}{\pi m^3}.
     $$
     That is, $b_m(F_s) = 8/(\pi m^3)$ if $m$ is odd and $0$ if $m$ is even.
   - (ii) $F_s$ is continuously differentiable and $F_s' = \pi - 2g$; that is, $F_s'(x) = \pi - 2|x|$ for all $x \in [-\pi, \pi]$.
   - (iii) The sine series converges uniformly to $F_s$ on $\mathbb{R}$: for every positive real $\varepsilon$ there is an integer $N_0 \ge 0$ such that for every integer $N \ge N_0$ and every real $x$
     $$
     \bigl|F_s(x) - s_N(F_s; x)\bigr| < \varepsilon.
     $$
     Here the $N$th partial sum $s_N(F_s; x)$ of the sine series is $\sum_{n=1}^{N} b_n(F_s)\sin(nx)$. In particular the sine series converges to $x(\pi - x)$ at every $x \in [0, \pi]$.
   - (iv) The series of the real sequence whose value at a natural number $k$ is $(-1)^{k-1}/(2k - 1)^3$ converges, and
     $$
     \sum_{k=1}^{\infty} \frac{(-1)^{k-1}}{(2k - 1)^3} = \frac{\pi^3}{32}.
     $$
2. (The two series of $x$ on $[0, \pi]$) Consider $\psi : [0, \pi] \to \mathbb{C}$ given by $\psi(x) = x$.
   - (i) The $F_c$ of the cosine series of $\psi$ is $g$, and the $F_s$ of its sine series is $r$. Hence $a_0(F_c) = \pi$, $a_m(F_c) = 2\bigl((-1)^m - 1\bigr)/(\pi m^2)$, and $b_m(F_s) = 2(-1)^{m+1}/m$.
   - (ii) The cosine series converges uniformly to $g$ on $\mathbb{R}$. In particular it converges to $x$ at every $x \in [0, \pi]$.
   - (iii) If $0 < x < \pi$, the sine series converges at $x$ to $x$. At $x = 0$ and $x = \pi$ every partial sum of the sine series is $0$, so the sine series converges to $0$ there; in particular at $x = \pi$ it does not converge to $\psi(\pi) = \pi$.
:::

## 직관

$[0, \pi]$에서만 주어진 함수의 사인 급수는 그 함수를 홀함수로 접어 넓힌 뒤의 푸리에 급수입니다. $x(\pi - x)$는 두 끝에서 $0$이라 홀로 넓혀도 끊기지 않고, $0$과 $\pm\pi$에서 기울기도 양쪽이 같아 넓힌 함수가 연속미분가능합니다. 그래서 계수가 $1/m^3$처럼 빨리 줄고 사인 급수가 고르게 수렴합니다. 이 항목은 계수를 적분하지 않고 거꾸로 갑니다. 계수가 $1/m^3$처럼 주는 삼각급수의 극한은 [[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 (5)에 의해 연속미분가능하고, 그 도함수의 계수가 $\pi - 2|x|$의 계수와 같으므로 도함수가 $\pi - 2|x|$이며, $0$에서 $0$인 함수로 되돌리면 $x(\pi - x)$가 나옵니다.

같은 함수라도 코사인 급수와 사인 급수는 다르게 움직입니다. $[0, \pi]$ 위의 $x$를 짝으로 넓히면 연속인 절댓값 함수가 되어 코사인 급수가 고르게 수렴하지만, 사인 급수는 $\pi$의 값을 $0$으로 바꾼 뒤 홀로 넓힌 톱니 모양 함수의 급수라 $\pi$에서 값이 뜁니다. 사인 급수의 부분합은 $\sin(n\pi) = 0$이라 $0$과 $\pi$에서 언제나 $0$입니다.

## 증명

:::idea
(1)은 계수를 먼저 정해 두고 그 삼각급수의 극한 $S$가 $F_s$임을 보입니다. 계수의 감소에서 $S$가 연속미분가능하고 계수가 맞다는 것을, 유일성에서 $S' = \pi - 2g$를 얻고, 도함수가 $0$인 함수는 상수라는 것으로 $[0, \pi]$에서 $S = \varphi$를 얻습니다. (2)는 짝인·홀인 연장이 기본 함수 $g$, $r$과 같음을 확인하고 이미 아는 계수와 수렴 정리를 씁니다.
:::

:::hint
$c_n = 2i((-1)^n - 1)/(\pi n^3)$이면 $in\,c_n = -2((-1)^n - 1)/(\pi n^2)$이고, 이것은 $-2\hat{g}(n)$입니다.
:::

:::proof
"기본 (n)"은 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]], "감소 (n)"은 [[decay-of-fourier-coefficients|계수의 감소와 매끄러움]], "절대 (n)"은 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]], "유일성 (n)"은 [[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]], "짝홀 (n)"은 [[even-and-odd-functions|짝함수와 홀함수]], "코사인 사인 (n)"은 [[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]], "미분 (n)"은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 번호이다. 기본 (1)의 (iii)에 의해 $(-1)^n$은 실수인 복소수이고 $|(-1)^n| = 1$, $(-1)^{-n} = (-1)^n$이며, $\exp(in\pi) = (-1)^n$이 실수이므로 [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $\sin(n\pi) = 0$이다. 또 같은 항목의 (2)에 의해 $\sin 0 = 0$이다.

**1의 증명.** (가) 계수와 극한. $c_0 = 0$으로, $n \ne 0$이면 $c_n = 2i((-1)^n - 1)/(\pi n^3)$으로 두자. $(-1)^{-n} = (-1)^n$이고 $(-n)^3 = -n^3$이므로 $c_{-n} = -c_n$이다. $n \ne 0$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]과 [[modulus-of-complex-number]]의 (3), (5)에 의해 $|(-1)^n - 1| \le 2$이고 $|c_n| \le 4/(\pi|n|^3)$이다. 감소 (6)을 $k = 1$, $C = 4/\pi$, $\alpha = 3 > 2$에 쓰면 감소 (5)의 가정이 성립한다. 감소 (5)의 극한을 $S$라 하면, 감소 (5)의 (ii)와 감소 (1)의 (i)에 의해 $S$는 연속미분가능하고 $2\pi$-주기이며, 모든 $n$에서 $\hat{S}(n) = c_n$, $\widehat{S'}(n) = in\,c_n$이고, $(c_n)$의 삼각급수는 $\mathbb{R}$ 위에서 $S$로 고르게 수렴한다.

(나) $S' = \pi - 2g$. 값이 $\pi$인 상수함수에서 $2g$를 뺀 함수를 $G$라 하자. 기본 (3)에 의해 $g$는 연속이고 실숫값인 적분가능한 $2\pi$-주기함수이므로, [[continuity-of-complex-operations]]의 (3)과 [[periodic-function|주기함수]]의 (3)에 의해 $G$는 연속이고 $2\pi$-주기이다. [[fourier-coefficients|푸리에 계수]]의 (2)와 (6), 기본 (3)에 의해 $\hat{G}(0) = \pi - 2 \cdot \tfrac{\pi}{2} = 0$이고 $n \ne 0$이면
$$
\hat{G}(n) = -2\hat{g}(n) = \frac{-2\bigl((-1)^n - 1\bigr)}{\pi n^2}
$$
이다. 한편 $n \ne 0$이면 $i \cdot i = -1$이므로
$$
\begin{aligned}
in\,c_n &= \frac{2\,i \cdot i\, n\bigl((-1)^n - 1\bigr)}{\pi n^3} \\
&= \frac{-2\bigl((-1)^n - 1\bigr)}{\pi n^2}
\end{aligned}
$$
이고, $n = 0$이면 $in\,c_n = 0$이다. 따라서 모든 $n$에서 $\widehat{S'}(n) = \hat{G}(n)$이다. 감소 (1)의 (i)에 의해 $S^{(1)} = S'$이고, 감소 (2)를 $k = 1$, $j = 1$에 쓰면 $S'$은 연속이고 $2\pi$-주기이므로, 유일성 (1)에 의해 $S' = G$이다.

(다) $S$는 홀이다. 실수 $x$와 $0$ 이상인 정수 $N$에서 [[symmetric-finite-sum|양쪽 유한 합]]의 (5)와 (3)에 의해
$$
\begin{aligned}
&\sum_{n=-N}^{N} c_n \exp(-inx) \\
&\quad = \sum_{n=-N}^{N} c_{-n} \exp(inx) \\
&\quad = -\sum_{n=-N}^{N} c_n \exp(inx)
\end{aligned}
$$
이다. 양의 실수 $\varepsilon$에 대하여 (가)의 고른 수렴으로 $N \ge N_0$이면 모든 실수 $y$에서 $|S(y) - \sum_{n=-N}^{N} c_n \exp(iny)| < \varepsilon$인 $N_0$을 잡고 $y = -x$와 $y = x$에 쓰면, 위의 등식과 [[complex-triangle-inequality|삼각부등식]]에 의해 $|S(-x) + S(x)| < 2\varepsilon$이다. 실수 $|S(-x) + S(x)|$는 $0$ 이상이고 모든 양수보다 작으므로 $0$이며([[order-properties-of-reals]]), [[modulus-of-complex-number]]의 (1)에 의해 $S(-x) = -S(x)$이다. 짝홀 (1)의 (iii)에 의해 $S(0) = 0$이다.

(라) $[0, \pi]$에서 $S = \varphi$. 실함수 $w(t) = \pi t - t^2$은 [[derivative-of-power]]의 (1)과 [[derivative-rules|미분 법칙]]의 (1), (3), (6)에 의해 미분가능하고 $w'(t) = \pi - 2t$이다. 미분 (3)에 의해 $\iota \circ w$는 미분가능하고 $(\iota \circ w)'(t) = \pi - 2t$이다. $S$의 $[0, \pi]$로의 제한을 $S_0$이라 하면 미분 (2)에 의해 $S_0' (t) = S'(t) = G(t) = \pi - 2|t| = \pi - 2t$이다(기본 (3)). 미분 (4)에 의해 $H = S_0 - \iota \circ w|_{[0, \pi]}$는 미분가능하고 모든 $t \in [0, \pi]$에서 $H'(t) = 0$이므로, 미분 (7)에 의해 $H$는 상수함수이고 $H(0) = S(0) - 0 = 0$이다. 따라서 $[0, \pi]$의 모든 $x$에서 $S(x) = \pi x - x^2 = \varphi(x)$이다([[real-number-arithmetic]]).

(마) 결론. $\varphi(0) = 0 = \varphi(\pi)$이므로 코사인 사인의 정의에 의해 $\varphi^{\circ} = \varphi$이고 $F_s$는 $\varphi$의 홀인 주기적 연장이다. $S$는 홀인 $2\pi$-주기함수이고 $[0, \pi]$에서 $\varphi$와 같으므로, 짝홀 (6)의 (i)의 유일성에 의해 $S = F_s$이다. 따라서 $\hat{F_s}(n) = c_n$이고 (i)의 첫 식이 성립한다. 코사인 사인 (3)에 의해 $a_n(F_s) = 0$이고 $\hat{F_s}(m) = -\tfrac{i}{2}b_m(F_s)$이므로
$$
\begin{aligned}
b_m(F_s) &= 2i\,c_m = \frac{4\,i \cdot i\bigl((-1)^m - 1\bigr)}{\pi m^3} \\
&= \frac{4\bigl(1 - (-1)^m\bigr)}{\pi m^3}
\end{aligned}
$$
이다. 기본 (1)의 (iii)에 의해 $m$이 홀수이면 $1 - (-1)^m = 2$, 짝수이면 $0$이다. (ii)는 (나)의 $S' = G$와 기본 (3)이다. (iii)은 절대 (4)에 의해 $F_s = S$의 푸리에 급수가 $\mathbb{R}$ 위에서 $F_s$로 고르게 수렴하고, 코사인 사인 (5)에 의해 $s_N(F_s; x) = \sum_{n=1}^{N} b_n(F_s)\sin(nx)$이기 때문이다. $[0, \pi]$에서는 $F_s = \varphi$이다.

(바) (iv)의 증명. $F_s(\pi/2) = \pi^2/4$이므로 (iii)에 의해 $s_N(F_s; \pi/2)$는 $\pi^2/4$로 수렴한다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]과 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $0$ 이상인 정수 $j$에서 $\exp(i(2j + 1)\pi/2) = \exp(i\pi/2)\exp(ij\pi) = (-1)^j i$이므로 $\sin((2j + 1)\pi/2) = (-1)^j$이다. $T_K = \sum_{k=1}^{K} (-1)^{k-1}/(2k - 1)^3$로 두면, 자연수 $K$에서 $s_{2K-1}(F_s; \pi/2) = (8/\pi)T_K$이다. 실제로 $K = 1$이면 $s_1 = b_1 \sin(\pi/2) = 8/\pi$이고, $K$에서 성립하면 $b_{2K} = 0$이고 $b_{2K+1}\sin((2K + 1)\pi/2) = 8(-1)^K/(\pi(2K + 1)^3)$이므로 $s_{2K+1} = (8/\pi)T_{K+1}$이다([[mathematical-induction]]). 양의 실수 $\varepsilon$에 대하여 $N \ge N_0$이면 $|s_N(F_s; \pi/2) - \pi^2/4| < 8\varepsilon/\pi$인 $N_0$을 잡으면, $K \ge N_0 + 1$인 자연수 $K$에서 $2K - 1 \ge N_0$이므로
$$
\Bigl|T_K - \frac{\pi^3}{32}\Bigr| = \frac{\pi}{8}\Bigl|s_{2K-1} - \frac{\pi^2}{4}\Bigr| < \varepsilon
$$
이다. 여기서 $s_{2K-1} - \pi^2/4$는 실수 $(8/\pi)(T_K - \pi^3/32)$를 옮긴 복소수이므로 [[modulus-of-complex-number]]의 (5)와 [[absolute-value]]의 (4)를 썼다. $T_K$는 진술의 실수열의 $K$번째 부분합이므로 [[series-and-partial-sums]]의 정의에 의해 급수가 수렴하고 합이 $\pi^3/32$이다.

**2의 증명.** (i) 짝홀 (5)의 (i)에 의해 $F_c$는 $[-\pi, \pi]$에서 값이 $\psi(|x|) = |x|$인 함수의 $2\pi$-주기적 연장이고, 이것은 기본 (3)의 $g$의 정의이다. $\psi^{\circ}$는 $[0, \pi)$에서 $x$이고 $\psi^{\circ}(\pi) = 0$이다. 짝홀 (6)의 (i)에 의해 $F_s$는 $[0, \pi]$에서 $\psi^{\circ}$와 같고 $-\pi \le x < 0$에서 $F_s(x) = -\psi^{\circ}(-x)$이므로, $-\pi < x < \pi$에서 $F_s(x) = x$이고 $F_s(-\pi) = -\psi^{\circ}(\pi) = 0$이다. 기본 (4)에 의해 $r$도 $[-\pi, \pi)$에서 같은 값을 가지므로, [[periodic-function|주기함수]]의 (4)의 (ii)의 유일성에 의해 $F_s = r$이다. 계수는 기본 (3)과 (4)이다.

(ii) 기본 (6)에 의해 $n \ne 0$이면 $|\hat{g}(n)| \le 2/(\pi n^2)$이므로, 절대 (6)을 $\alpha = 2$에 쓰면 $(\hat{g}(n))$의 삼각급수는 연속인 $2\pi$-주기함수 $\tilde{g}$로 고르게 수렴하고 $\hat{\tilde{g}}(n) = \hat{g}(n)$이다(절대 (1), (3), (4)). 유일성 (1)에 의해 $\tilde{g} = g$이므로 $g$의 푸리에 급수는 $\mathbb{R}$ 위에서 $g$로 고르게 수렴하고, 코사인 사인 (4)에 의해 그 부분합은 코사인 급수의 부분합이다. $[0, \pi]$에서 $g(x) = x$이다.

(iii) $0 < x < \pi$이면 $\delta = \tfrac{1}{2}\min\{x, \pi - x\}$로 두면 $[x - \delta, x + \delta] \subseteq (-\pi, \pi)$이고, 그 위에서 $r(y) = y$이다. 미분 (9)에 의해 값이 $y$인 함수 $[x - \delta, x] \to \mathbb{C}$와 $[x, x + \delta] \to \mathbb{C}$는 연속미분가능하므로, [[pointwise-convergence-for-piecewise-c1|조각마다 연속미분가능한 함수의 점별 수렴]]의 (3)에 의해 $r$의 푸리에 급수는 $x$에서 $r(x) = x$로 수렴한다. $x = 0$이나 $x = \pi$이면 코사인 사인 (5)와 처음 문단의 $\sin 0 = \sin(n\pi) = 0$에 의해 모든 $N$에서 $s_N(F_s; x) = \sum_{n=1}^{N} b_n(F_s) \cdot 0 = 0$이다. $\pi \ne 0$이므로 사인 급수는 $\pi$에서 $\psi(\pi)$로 수렴하지 않는다. $\blacksquare$
:::

## 예시와 반례

:::example[$x(\pi - x)$의 사인 급수의 처음 두 항]
(1)의 (i)에 의해 사인 급수의 부분합 $s_3(F_s; x)$에서 $0$이 아닌 항은 $\tfrac{8}{\pi}\sin x$와 $\tfrac{8}{27\pi}\sin(3x)$입니다. $x = \pi/2$에서 $\sin(\pi/2) = 1$, $\sin(3\pi/2) = -1$이므로
$$
s_3(F_s; \pi/2) = \frac{8}{\pi}\Bigl(1 - \frac{1}{27}\Bigr) = \frac{208}{27\pi}
$$
이고, 이것은 약 $2.4522$입니다. 참값 $\varphi(\pi/2) = \pi^2/4$는 약 $2.4674$이므로 두 항만으로 차가 $0.016$보다 작습니다.
:::

:::counterexample[$[0, \pi]$ 위의 $x$의 사인 급수와 $x = \pi$]
(2)의 (iii)에 의해 $\psi(x) = x$의 사인 급수는 $x = \pi$에서 $0$으로 수렴하고, $\psi(\pi) = \pi$로 수렴하지 않습니다. 사인 급수는 끝값을 $0$으로 바꾼 $\psi^{\circ}$를 홀로 넓힌 $F_s = r$의 푸리에 급수이고 $r(\pi) = 0$이므로, 급수는 $F_s(\pi)$로는 수렴합니다. $[0, \pi]$ 위의 함수가 $\pi$에서 $0$이 아니면 그 사인 급수는 $\pi$에서 그 함수의 값으로 수렴하지 않습니다. 부분합이 $\pi$에서 언제나 $0$이기 때문입니다.
:::

## 확인 질문

:::check[$x(\pi - x)$의 사인 급수는 $x = -\pi/2$에서 무엇으로 수렴하는가?]
(1)의 (iii)에 의해 사인 급수는 $F_s(-\pi/2)$로 수렴합니다. $F_s$는 홀이므로 $F_s(-\pi/2) = -F_s(\pi/2) = -\varphi(\pi/2) = -\pi^2/4$입니다. 사인 급수가 $-\pi/2$에서 수렴하는 값은 $\varphi$의 식 $x(\pi - x)$에 $-\pi/2$를 넣은 $-3\pi^2/4$가 아닙니다.
:::

:::check[(1)의 $F_s$의 도함수의 푸리에 급수는 어떤 함수의 코사인 급수인가?]
(1)의 (ii)에 의해 $F_s' = \pi - 2g$이고, $g$가 짝함수이므로 이것도 짝함수이며 $[0, \pi]$에서 $\pi - 2x$입니다. [[even-and-odd-functions|짝함수와 홀함수]]의 (5)의 (i)의 유일성에 의해 $F_s'$은 $[0, \pi]$ 위의 $\pi - 2x$의 짝인 주기적 연장이므로, $F_s'$의 푸리에 급수는 그 함수의 코사인 급수입니다. 계수는 [[fourier-coefficients|푸리에 계수]]의 (2), (6)과 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (3)에서 $a_0 = 2\pi - 2a_0(g) = 0$, $a_m = -2a_m(g) = 4\bigl(1 - (-1)^m\bigr)/(\pi m^2)$이고, 이것은 $m\,b_m(F_s)$와 같습니다.
:::
