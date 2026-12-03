---
title: 리만–르베그 보조정리
title_en: Riemann–Lebesgue Lemma
aliases: [푸리에 계수가 0 으로 간다, Riemann–Lebesgue lemma, Riemann-Lebesgue lemma for Fourier coefficients]
kind: theorem
field: harmonic-analysis
msc: ["42A16"]
level: undergrad
summary: "적분가능한 2π-주기함수 f 에 대하여 0 이상인 정수 N 이 커지면 [−π, π] 위의 f(t)exp(−iNt), f(t)exp(iNt), f(t)cos(Nt), f(t)sin(Nt) 의 적분이 0 으로 간다. 주기적이지 않은 함수라도 [−π, π] 에서 적분가능하면 같고, [−π, π] 안의 닫힌구간 [a, b] 에서만 적분가능한 함수의 [a, b] 위의 적분에서도 같다."
requires: [order-properties-of-reals, complex-number, complex-field, modulus-of-complex-number, convergence-of-complex-sequences, addition-law-of-complex-exponential, cosine-and-sine, integral-of-complex-valued-function, complex-valued-products-and-integration-by-parts, periodic-function, trigonometric-polynomial, orthogonality-of-complex-exponentials, fourier-coefficients, fourier-coefficients-of-basic-functions, bessel-inequality]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.3소절 Orthonormal systems, Theorem 11.8.9 (p.199); 11.8.5소절 Localization, Theorem 11.8.10 의 증명 (p.203); 10.4절 The set of Riemann integrable functions, Theorem 10.4.3 의 각주 (p.118); 11.8.2소절 Fourier series, Example 11.8.3 (p.194)"
    checked: original
    note: "출처의 Theorem 11.8.9(p.199)는 정규직교계에 대한 계수의 급수가 수렴하고 따라서 lim_{k→∞} c_k = 0 이라고 적는다. Theorem 11.8.10 의 증명(p.203)은 t 의 함수 (f(x − t) − f(x))/sin(t/2)·cos(t/2) 와 f(x − t) − f(x) 가 유계이고 리만 적분가능하므로 그 푸리에 계수가 Theorem 11.8.9 에 의해 0 으로 간다고 하고, 그래서 그 함수들에 sin(Nt), cos(Nt) 를 곱한 (1/2π)∫_{−π}^{π} 의 적분이 N 이 커지면 0 으로 간다고 적으며, 그 까닭으로 sin(Nt) 와 cos(Nt) 도 같은 내적에 대하여 정규직교계라고 적는다. 이 내적 (1/2π)∫_{−π}^{π} 에서는 양의 정수 N 에 대하여 x 에서의 값이 cos(Nx) 인 함수의 L² 반노름의 제곱이 1/2 이므로 그 함수들은 정규직교계가 아니지만(√2 를 곱하면 정규직교계가 된다), 결론은 이 항목의 (2)와 같다. 이 항목의 증명은 정규직교계를 거치지 않고 cos(Nt), sin(Nt) 의 적분을 실수 꼴 계수 a_N, b_N 으로 적어 베셀 부등식(푸리에 계수)의 (3)을 쓴다. 11.8절은 이 사실에 이름을 붙이지 않는다. Theorem 10.4.3(리만–르베그 정리, 리만 적분가능성의 판정)의 각주(p.118)는 'Riemann–Lebesgue' 라는 이름이 흔히 1권의 Exercise 5.2.18 과 같은 결과를 가리킨다고 적는다. 예시 '계단함수와 sin(Nt) 의 적분'의 계단함수는 Example 11.8.3(p.194)의 h 와 π 의 홀수배에서만 다르다."
  - ref: lebl-basic-analysis
    loc: "5.2절 Properties of the integral, 5.2.5소절 Exercises, Exercise 5.2.18 (p.199)"
    checked: original
    note: "출처의 Exercise 5.2.18(p.199)은 '리만–르베그 보조정리의 한 판(그렇게 불리는 여럿 가운데 하나)'이라며, 연속인 f : [a, b] → ℝ 에 대하여 x_n = ∫_a^b f(t)sin(nt)dt 로 정한 수열이 0 으로 수렴함을 증명하게 한다. (3)은 [a, b] 가 [−π, π] 안에 있을 때 이것을 적분가능한 복소수값 함수와 네 가지 피적분함수로 넓힌 것이다. 출처의 연습문제는 [a, b] 를 [−π, π] 안으로 제한하지 않는다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 베셀 부등식의 예 셋(π²/8, π⁴/96, π²/6)을 다시 계산하고 11.8절 연습문제에서 부정 주장을 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수와 $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 복소 지수함수 $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고, 정수 $N$과 실수 $t$에 대한 $iNt$는 [[trigonometric-polynomial]]의 것이다. 복소수값 함수의 적분가능, 적분, 정의역이 더 큰 함수가 "$[a, b]$에서 적분가능"하다는 것과 적분 변수의 약속은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. 적분가능한 $2\pi$-주기함수는 [[fourier-coefficients|푸리에 계수]]의 것이다. 0부터 번호가 붙은 복소수열과 그 수렴은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (6)의 것이다.

아래에서 $N$은 $0$ 이상인 정수이고, 적분 안의 $\cos(Nt)$와 $\sin(Nt)$는 [[complex-field]]의 (3)의 약속대로 $\iota$로 옮긴 복소수이다. $a < b$이고 $[a, b] \subseteq D \subseteq \mathbb{R}$인 $D$와 함수 $g : D \to \mathbb{C}$에 대하여 "**$[a, b]$ 위의 네 적분**"은
$$
\begin{gathered}
\int_a^b g(t)\exp(-iNt)\,dt, \\
\int_a^b g(t)\exp(iNt)\,dt, \\
\int_a^b g(t)\cos(Nt)\,dt, \\
\int_a^b g(t)\sin(Nt)\,dt
\end{gathered}
$$
를 말한다. 다음이 성립한다.

1. (적분가능한 $2\pi$-주기함수) $f$가 적분가능한 $2\pi$-주기함수이면, 모든 $N$에서 $f$에 대한 $[-\pi, \pi]$ 위의 네 적분의 피적분함수는 $[-\pi, \pi]$에서 적분가능하고, 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$인 모든 정수 $N$에서 네 적분의 절댓값이 모두 $\varepsilon$보다 작다. 곧 $N$에서의 값이 각각 네 적분인 0부터 번호가 붙은 네 복소수열은 모두 $0$으로 수렴한다.
2. (주기적이지 않은 함수) $[-\pi, \pi] \subseteq D \subseteq \mathbb{R}$이고 $g : D \to \mathbb{C}$가 $[-\pi, \pi]$에서 적분가능하면, $g$에 대한 $[-\pi, \pi]$ 위의 네 적분에 대하여 (1)의 결론이 성립한다.
3. (작은 구간) $-\pi \le a < b \le \pi$이고 $[a, b] \subseteq D \subseteq \mathbb{R}$이며 $g : D \to \mathbb{C}$가 $[a, b]$에서 적분가능하면, $g$에 대한 $[a, b]$ 위의 네 적분에 대하여 (1)의 결론이 성립한다.
:::

:::english
Complex numbers and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the map $\iota$ and the convention of using real numbers in place of complex numbers are those of the entry on the complex field, and the modulus is that of the entry on the modulus of a complex number. The complex exponential $\exp$ is that of the entry on the addition law of the complex exponential, cosine and sine are those of the corresponding entry, and $iNt$ for an integer $N$ and a real number $t$ is that of the entry on trigonometric polynomials. Integrability and integrals of complex-valued functions, what it means for a function with a larger domain to be "integrable on $[a, b]$", and the convention on integration variables are those of the entry on integrals of complex-valued functions. Integrable $2\pi$-periodic functions are those of the entry on Fourier coefficients. Sequences of complex numbers indexed from $0$ and their convergence are those of item (6) of the entry on convergence of sequences of complex numbers.

Below, $N$ is an integer $\ge 0$, and $\cos(Nt)$ and $\sin(Nt)$ inside integrals are complex numbers obtained via $\iota$ as in item (3) of the entry on the complex field. For $a < b$, a set $D$ with $[a, b] \subseteq D \subseteq \mathbb{R}$, and a function $g : D \to \mathbb{C}$, "**the four integrals over $[a, b]$**" means
$$
\begin{gathered}
\int_a^b g(t)\exp(-iNt)\,dt, \\
\int_a^b g(t)\exp(iNt)\,dt, \\
\int_a^b g(t)\cos(Nt)\,dt, \\
\int_a^b g(t)\sin(Nt)\,dt.
\end{gathered}
$$
The following hold.

1. (Integrable $2\pi$-periodic functions) If $f$ is an integrable $2\pi$-periodic function, then for every $N$ the integrands of the four integrals over $[-\pi, \pi]$ for $f$ are integrable on $[-\pi, \pi]$, and for every positive real number $\varepsilon$ there is an integer $N_0 \ge 0$ such that for every integer $N \ge N_0$ all four integrals have modulus less than $\varepsilon$. That is, the four sequences of complex numbers indexed from $0$ whose values at $N$ are the four integrals all converge to $0$.
2. (Functions that are not periodic) If $[-\pi, \pi] \subseteq D \subseteq \mathbb{R}$ and $g : D \to \mathbb{C}$ is integrable on $[-\pi, \pi]$, then the conclusion of (1) holds for the four integrals over $[-\pi, \pi]$ for $g$.
3. (Smaller intervals) If $-\pi \le a < b \le \pi$, $[a, b] \subseteq D \subseteq \mathbb{R}$, and $g : D \to \mathbb{C}$ is integrable on $[a, b]$, then the conclusion of (1) holds for the four integrals over $[a, b]$ for $g$.
:::

## 직관

$N$이 크면 $\cos(Nt)$는 짧은 간격으로 $1$과 $-1$ 사이를 오갑니다. $g$가 그 간격 안에서 거의 변하지 않으면, 한 번 오가는 동안 $g(t)\cos(Nt)$의 양의 부분과 음의 부분이 거의 지워집니다. 그래서 적분이 $0$에 가까워집니다. 이 항목은 이 그림을 직접 따지지 않고, 적분을 푸리에 계수로 적은 뒤 [[bessel-inequality|베셀 부등식(푸리에 계수)]]의 (3)을 씁니다. $N \ge 1$이면 $[-\pi, \pi]$ 위의 네 적분은 $2\pi\hat{f}(N)$, $2\pi\hat{f}(-N)$, $\pi a_N(f)$, $\pi b_N(f)$이기 때문입니다.

(2)와 (3)은 $g$가 주기함수가 아니어도 되고, $[-\pi, \pi]$ 안의 작은 구간에서만 적분가능해도 된다는 것입니다. 구간 밖에서 $0$으로 두어 $[-\pi, \pi]$ 위의 함수로 만들고, 그것을 $2\pi$-주기적으로 늘이면 (1)로 돌아옵니다.

(1)이 말하는 것은 $0$으로 간다는 것뿐이고, 얼마나 빨리 가는지는 함수에 따라 다릅니다. 피적분함수의 $g$ 자리에 $N$에 따라 바뀌는 함수를 넣으면 결론이 깨질 수 있습니다(아래 반례).

이름이 비슷한 "리만–르베그 판정"(리만 적분가능한 함수를 불연속점의 집합으로 알아보는 판정)과는 다른 정리입니다. 이 항목은 진동하는 함수와의 곱의 적분이 $0$으로 간다는 것이고, 판정은 어떤 함수가 리만 적분가능한지를 말합니다.

## 증명

:::idea
(1)은 네 적분이 푸리에 계수 $\hat{f}(\pm N)$와 실수 꼴 계수 $a_N(f)$, $b_N(f)$에 상수를 곱한 것이라는 것과 [[bessel-inequality|베셀 부등식(푸리에 계수)]]의 (3)에서 나옵니다. (2)는 $g$를 $[-\pi, \pi]$로 제한한 것의 $2\pi$-주기적 연장에 (1)을 쓰고, (3)은 $[a, b]$ 밖에서 $0$인 $[-\pi, \pi]$ 위의 함수에 (2)를 씁니다.
:::

:::hint
$\hat{f}(-N)$의 정의의 피적분함수는 $f(t)\exp(-i(-N)t) = f(t)\exp(iNt)$입니다. 한 점에서만 $0$과 다른 함수의 적분은 $0$입니다([[fourier-coefficients|푸리에 계수]]의 (7)의 (i)).
:::

:::proof
"계수 (n)"은 [[fourier-coefficients]], "순서 (n)"은 [[order-properties-of-reals]]의 번호이다. 아래에서 $E_1(t) = \exp(-iNt)$, $E_2(t) = \exp(iNt)$, $E_3(t) = \cos(Nt)$, $E_4(t) = \sin(Nt)$로 정한 함수 $\mathbb{R} \to \mathbb{C}$를 쓴다. [[trigonometric-polynomial|삼각다항식]]의 (2)에 의해 이들은 삼각다항식이고, 같은 항목의 (5)에 의해 연속이다. 네 적분은 $\int_a^b g(t)E_j(t)\,dt$($j = 1, 2, 3, 4$)이다.

**1의 증명.** 계수 (1)에 의해 $x$에서의 값이 $f(x)\exp(-inx)$인 함수는 모든 정수 $n$에서, $f(x)\cos(Nx)$, $f(x)\sin(Nx)$인 함수는 $N \ge 0$에서 $[-\pi, \pi]$에서 적분가능하다. $n = -N$에서 $-i(-N)t = iNt$이므로 앞의 것은 $fE_1$과 $fE_2$의 적분가능성을 준다. 정의에 의해
$$
\begin{aligned}
\int_{-\pi}^{\pi} f(t)E_1(t)\,dt &= 2\pi\,\hat{f}(N), \\
\int_{-\pi}^{\pi} f(t)E_2(t)\,dt &= 2\pi\,\hat{f}(-N)
\end{aligned}
$$
이고, $N \ge 1$이면 $\int_{-\pi}^{\pi} f(t)E_3(t)\,dt = \pi\,a_N(f)$, $\int_{-\pi}^{\pi} f(t)E_4(t)\,dt = \pi\,b_N(f)$이다.

$\varepsilon > 0$이라 하자. $\varepsilon/(2\pi) > 0$에 [[bessel-inequality|베셀 부등식(푸리에 계수)]]의 (3)을 쓰면 자연수 $K$가 있어, $|n| \ge K$인 정수 $n$에서 $|\hat{f}(n)| < \varepsilon/(2\pi)$이고 $K$ 이상인 자연수 $n$에서 $|a_n(f)|$, $|b_n(f)|$가 $\varepsilon/(2\pi)$보다 작다. $N_0 = K$로 두자. $N \ge N_0$이면 $N \ge 1$이고 $|N| = |-N| = N \ge K$이므로, [[modulus-of-complex-number]]의 (3)과 (5)에 의해
$$
\begin{aligned}
\Bigl|\int_{-\pi}^{\pi} f(t)E_1(t)\,dt\Bigr| &= 2\pi\,|\hat{f}(N)| < \varepsilon, \\
\Bigl|\int_{-\pi}^{\pi} f(t)E_3(t)\,dt\Bigr| &= \pi\,|a_N(f)| \\
&< \varepsilon/2 < \varepsilon
\end{aligned}
$$
이다(순서 (4)의 (i)과 (8)). $E_2$와 $E_4$도 같다. 마지막 문장은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (6)의 (ii)이다.

**2의 증명.** $E_j$가 연속이므로 [[integral-of-complex-valued-function]]의 (3)과 [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (4)의 (i)에 의해, 모든 $N$과 $j$에서 $gE_j$는 $[-\pi, \pi]$에서 적분가능하다. $g_0 = g|_{[-\pi, \pi]}$는 적분가능하다. $F$를 $g_0$의 $2\pi$-주기적 연장([[periodic-function|주기함수]]의 (4)의 (iii))이라 하자. 계수 (7)의 (iii)에 의해 $F$는 적분가능한 $2\pi$-주기함수이고, 모든 정수 $m$에서 $x$에서의 값이 $g_0(x)\exp(-imx)$인 함수는 $[-\pi, \pi]$에서 적분가능하며 그 적분은 $\int_{-\pi}^{\pi} F(x)\exp(-imx)\,dx$와 같고, $a_m(F)$, $b_m(F)$에서도 $F$를 $g_0$로 바꾼 적분과 같다. $m = N$, $m = -N$으로 두면, $j = 1, 2$와 ($N \ge 1$이면) $j = 3, 4$에서 $\int_{-\pi}^{\pi} g(t)E_j(t)\,dt = \int_{-\pi}^{\pi} F(t)E_j(t)\,dt$이다. (1)을 $F$에 써서 얻은 $N_0$ 대신 $N_0 + 1$을 쓰면, $N \ge N_0 + 1$에서 $N \ge 1$이고 $g$의 네 적분은 $F$의 네 적분과 같으므로 결론이 나온다.

**3의 증명.** $g_1 : [-\pi, \pi] \to \mathbb{C}$를 $t \in [a, b]$이면 $g_1(t) = g(t)$, 그렇지 않으면 $g_1(t) = 0$으로 정하자. $j$를 $1, 2, 3, 4$ 가운데 하나라 하고, 상수함수 $1$도 $E_0$으로 함께 다룬다. $[a, b]$에서 $g_1E_j$는 $gE_j$와 같고, $E_j$는 연속이므로 [[integral-of-complex-valued-function]]의 (3)과 [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (4)의 (i)에 의해 $gE_j$는 $[a, b]$에서 적분가능하다. $-\pi < a$이면 $[-\pi, a]$에서 $g_1E_j$는 $a$ 한 점을 빼면 영함수와 같으므로, 계수 (7)의 (i)에 의해 $[-\pi, a]$에서 적분가능하고 적분이 $0$이다([[integral-of-complex-valued-function]]의 (5)). $b < \pi$이면 $[b, \pi]$에서도 같다. [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (1)의 (iv)로 구간을 붙이면 $g_1E_j$는 $[-\pi, \pi]$에서 적분가능하고
$$
\int_{-\pi}^{\pi} g_1(t)E_j(t)\,dt = \int_a^b g(t)E_j(t)\,dt
$$
이다. $j = 0$에서 $g_1$은 $[-\pi, \pi]$에서 적분가능하므로, (2)를 $D = [-\pi, \pi]$와 $g_1$에 쓰면 $g_1$의 $[-\pi, \pi]$ 위의 네 적분에 (1)의 결론이 성립하고, 위의 등식에 의해 그 적분들은 $g$의 $[a, b]$ 위의 네 적분이다. $\blacksquare$
:::

## 예시와 반례

:::example[계단함수와 sin(Nt) 의 적분]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수 $h$에 대하여, 양의 정수 $N$에서
$$
\begin{aligned}
&\int_{-\pi}^{\pi} h(t)\sin(Nt)\,dt \\
&\quad = \pi\,b_N(h) = \frac{2\bigl(1 - (-1)^N\bigr)}{N}
\end{aligned}
$$
입니다. $N$이 짝수이면 $0$이고 홀수이면 $4/N$이므로, $N \ge 4/\varepsilon$이면 절댓값이 $\varepsilon$ 이하입니다. (1)대로 $0$으로 가지만, 홀수 $N$에서는 $N$에 반비례하는 정도로만 작아집니다.
:::

:::counterexample[cos(Nt) 의 제곱의 적분]
$g$ 자리에 $N$마다 다른 함수 $\cos(Nt)$를 넣으면, 양의 정수 $N$에서 [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (6)의 (i)에 의해
$$
\int_{-\pi}^{\pi} \cos(Nt)\cos(Nt)\,dt = \pi
$$
이어서 $0$으로 가지 않습니다. (1)–(3)에서 $g$는 $N$과 상관없이 하나로 고정된 함수입니다.
:::

## 확인 질문

:::check[$\int_0^{\pi} \exp(-iNt)\,dt$는? 이것이 0 으로 가는 것은 어느 번호에서 나오는가?]
$N \ge 1$이면 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (1)의 (i)과 (iii)에 의해
$$
\begin{aligned}
&\int_0^{\pi} \exp(-iNt)\,dt \\
&\quad = \frac{i}{N}\bigl(\exp(-iN\pi) - 1\bigr) \\
&\quad = \frac{i\bigl((-1)^N - 1\bigr)}{N}
\end{aligned}
$$
이고, 절댓값은 $2/N$ 이하입니다. 이것은 (3)을 $a = 0$, $b = \pi$와 값이 $1$인 상수함수 $g : \mathbb{R} \to \mathbb{C}$에 쓴 경우입니다.
:::
