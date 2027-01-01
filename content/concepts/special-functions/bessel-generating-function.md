---
title: 베셀 함수의 생성함수와 베셀 적분
title_en: Generating Function and Bessel's Integral
aliases: [베셀 적분, 베셀 함수의 생성함수, 야코비–앙거 전개, "Bessel's integral", "generating function of Bessel functions", "Jacobi–Anger expansion"]
kind: theorem
field: special-functions
msc: ["33C10", "42A16"]
level: undergrad
summary: "정수 차수의 베셀 함수는 exp((z/2)(t − 1/t)) 를 t 의 거듭제곱으로 펼친 계수이다. t 를 단위원 위에 두면 베셀 함수는 exp(iz sin θ) 의 푸리에 계수가 되고, 여기서 베셀 적분, 값이 1 을 넘지 않는다는 것, 제곱의 합이 1 이라는 것, 덧셈 공식이 나온다."
requires: [bessel-function, bessel-recurrence-relations, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-exponential-function, addition-law-of-complex-exponential, derivative-of-complex-exponential, complex-series, absolute-convergence-of-complex-series, uniform-convergence-and-complex-valued-integrals, locally-uniform-convergence, weierstrass-convergence-theorem, zero-derivative-on-a-region, symmetric-finite-sum, fourier-coefficients, absolutely-convergent-trigonometric-series, integral-inner-product, parseval-theorem, integral-of-complex-valued-function, integral-of-translated-and-reflected-function, cosine-and-sine, definition-of-pi, exponential-power-series]
proof: full
sources:
  - ref: mathlib4-special-functions
    loc: "Complex.besselJ 의 정의, Mathlib/Analysis/SpecialFunctions/Bessel.lean:52; 파일 머리말의 TODO 목록, Bessel.lean:36–41"
    checked: original
    note: "정의는 이 항목이 쓰는 급수와 같다. 출처는 생성함수와 베셀 적분을 앞으로 할 일의 목록에 적는다. 이 항목의 증명은 생성함수의 미분방정식을 정수 차수의 점화식에서 얻고, 나머지를 절대수렴하는 삼각급수의 푸리에 계수로 읽는다."
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절, 식 (4.66) (p.123); Problem 4.11 의 (iii) (p.127)"
    checked: original
    note: "증명에서 쓰는 급수와 도함수의 점화식이 있는 자리이다."
  - ref: zakrzewski-zoladek-hypergeometric
    loc: "2.1절, 식 (2.5)와 (2.6) (p.5)"
    checked: original
    note: "J_0(t) 를 b 의 함수 exp((t/2)(b − 1/b)) 를 b 로 나눈 것의 0 에서의 유수로 쓴다. (1)의 왼쪽에서 상수항을 읽은 것이고, 단위원 위의 적분으로 쓰면 (3)의 첫 식에서 n = 0 인 경우이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
정수 $n$에 대한 정함수 $\operatorname{J}_n : \mathbb{C} \to \mathbb{C}$는 [[bessel-function|베셀 함수]]의 것이다. 복소수와 $i$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 정수 지수의 거듭제곱은 [[power-of-a-complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]]의 것이다. 복소 급수와 절대수렴은 [[complex-series|복소 급수]]와 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]], 양쪽 유한 합은 [[symmetric-finite-sum|양쪽 유한 합]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]], 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다.

다음이 성립한다. 아래에서 $z$와 $w$는 복소수, $x$와 $\theta$는 실수이다.

1. (**생성함수**) $t$가 $0$이 아닌 복소수이면 다음 급수는 절대수렴하고 등식이 성립한다.
   $$
   \begin{aligned}
   &\exp\Bigl(\frac{z}{2}\Bigl(t - \frac{1}{t}\Bigr)\Bigr) = \operatorname{J}_0(z) \\
   &\quad + \sum_{n=1}^{\infty} \operatorname{J}_n(z)\bigl(t^n + (-1)^nt^{-n}\bigr)
   \end{aligned}
   $$
   또 $\operatorname{J}_n(z)t^n$의 $n = -N$부터 $N$까지의 양쪽 유한 합은 $N$이 커질 때 왼쪽으로 수렴한다.
2. (**단위원에서의 꼴**) $n$이 $1$ 이상인 정수일 때의 $|\operatorname{J}_n(z)|$의 급수는 수렴하고
   $$
   \begin{aligned}
   &\exp(iz\sin\theta) = \operatorname{J}_0(z) \\
   &\quad + \sum_{n=1}^{\infty} \operatorname{J}_n(z)\bigl(\exp(in\theta) \\
   &\qquad + (-1)^n\exp(-in\theta)\bigr), \\
   &\exp(iz\cos\theta) = \operatorname{J}_0(z) \\
   &\quad + 2\sum_{n=1}^{\infty} i^n\operatorname{J}_n(z)\cos(n\theta)
   \end{aligned}
   $$
   이다.
3. (**베셀 적분**) 모든 정수 $n$에서
   $$
   \begin{aligned}
   \operatorname{J}_n(z) &= \frac{1}{2\pi}\int_{-\pi}^{\pi} \exp\bigl(i(z\sin\theta \\
   &\qquad - n\theta)\bigr)\,d\theta
   \end{aligned}
   $$
   이고, 실수 $x$에서
   $$
   \begin{aligned}
   &\operatorname{J}_n(x) \\
   &\ = \frac{1}{\pi}\int_0^{\pi} \cos(n\theta - x\sin\theta)\,d\theta
   \end{aligned}
   $$
   이다. 따라서 모든 정수 $n$과 모든 실수 $x$에서 $|\operatorname{J}_n(x)| \le 1$이고 $|\operatorname{J}_n'(x)| \le 1$이다.
4. (**합의 등식**)
   $$
   \begin{aligned}
   \operatorname{J}_0(z) + 2\sum_{m=1}^{\infty} \operatorname{J}_{2m}(z) &= 1, \\
   \operatorname{J}_0(x)^2 + 2\sum_{n=1}^{\infty} \operatorname{J}_n(x)^2 &= 1
   \end{aligned}
   $$
   이다. 첫 식은 모든 복소수 $z$에서, 둘째 식은 모든 실수 $x$에서 성립한다. 따라서 $0$이 아닌 모든 정수 $n$과 모든 실수 $x$에서 $|\operatorname{J}_n(x)| \le \frac{1}{\sqrt{2}}$이다.
5. (**덧셈 공식**) 모든 정수 $n$에서
   $$
   \begin{aligned}
   &\operatorname{J}_n(z + w) \\
   &\ = \lim_{N \to \infty} \sum_{k=-N}^{N} \operatorname{J}_k(z)\operatorname{J}_{n-k}(w)
   \end{aligned}
   $$
   이다.
:::

:::english
The entire functions $\operatorname{J}_n : \mathbb{C} \to \mathbb{C}$ for integers $n$ are those of the entry on Bessel functions. Complex numbers and $i$, the convention for writing real numbers in the place of complex numbers, absolute values, powers with integer exponents and the complex exponential function $\exp$ are those of their entries. Complex series and absolute convergence are those of the entries on complex series and on their absolute convergence, and symmetric finite sums are those of the entry on them. Cosine and sine, $\pi$ and integrals of complex-valued functions are those of their entries.

The following hold. Here $z$ and $w$ are complex, and $x$ and $\theta$ are real.

1. (Generating function) If $t$ is a nonzero complex number, the following series converges absolutely and the equality holds.
   $$
   \begin{aligned}
   &\exp\Bigl(\frac{z}{2}\Bigl(t - \frac{1}{t}\Bigr)\Bigr) = \operatorname{J}_0(z) \\
   &\quad + \sum_{n=1}^{\infty} \operatorname{J}_n(z)\bigl(t^n + (-1)^nt^{-n}\bigr)
   \end{aligned}
   $$
   Moreover, the symmetric finite sum of $\operatorname{J}_n(z)t^n$ from $n = -N$ to $N$ converges to the left side as $N$ grows.
2. (Form on the unit circle) The series of $|\operatorname{J}_n(z)|$ over integers $n$ at least $1$ converges and
   $$
   \begin{aligned}
   &\exp(iz\sin\theta) = \operatorname{J}_0(z) \\
   &\quad + \sum_{n=1}^{\infty} \operatorname{J}_n(z)\bigl(\exp(in\theta) \\
   &\qquad + (-1)^n\exp(-in\theta)\bigr), \\
   &\exp(iz\cos\theta) = \operatorname{J}_0(z) \\
   &\quad + 2\sum_{n=1}^{\infty} i^n\operatorname{J}_n(z)\cos(n\theta) .
   \end{aligned}
   $$
3. (Bessel's integral) For every integer $n$
   $$
   \begin{aligned}
   \operatorname{J}_n(z) &= \frac{1}{2\pi}\int_{-\pi}^{\pi} \exp\bigl(i(z\sin\theta \\
   &\qquad - n\theta)\bigr)\,d\theta ,
   \end{aligned}
   $$
   and for real $x$
   $$
   \begin{aligned}
   &\operatorname{J}_n(x) \\
   &\ = \frac{1}{\pi}\int_0^{\pi} \cos(n\theta - x\sin\theta)\,d\theta .
   \end{aligned}
   $$
   Hence $|\operatorname{J}_n(x)| \le 1$ and $|\operatorname{J}_n'(x)| \le 1$ for every integer $n$ and every real $x$.
4. (Sums)
   $$
   \begin{aligned}
   \operatorname{J}_0(z) + 2\sum_{m=1}^{\infty} \operatorname{J}_{2m}(z) &= 1, \\
   \operatorname{J}_0(x)^2 + 2\sum_{n=1}^{\infty} \operatorname{J}_n(x)^2 &= 1 .
   \end{aligned}
   $$
   The first holds for every complex number $z$, the second for every real number $x$. Hence $|\operatorname{J}_n(x)| \le \frac{1}{\sqrt{2}}$ for every nonzero integer $n$ and every real $x$.
5. (Addition formula) For every integer $n$
   $$
   \begin{aligned}
   &\operatorname{J}_n(z + w) \\
   &\ = \lim_{N \to \infty} \sum_{k=-N}^{N} \operatorname{J}_k(z)\operatorname{J}_{n-k}(w) .
   \end{aligned}
   $$
:::

## 직관

$\exp\bigl(\frac{zt}{2}\bigr)$과 $\exp\bigl(-\frac{z}{2t}\bigr)$을 각각 급수로 펼쳐 곱하면, $t^n$의 계수는 $\frac{(z/2)^{n+k}}{(n + k)!}$과 $\frac{(-z/2)^k}{k!}$의 곱을 $k$에 대해 더한 것입니다. 이것이 $\operatorname{J}_n(z)$의 급수입니다. 이 한 식에 모든 정수 차수의 베셀 함수가 함께 들어 있습니다.

$t$를 단위원 위의 $\exp(i\theta)$로 두면 $\frac{1}{2}(t - \frac{1}{t}) = i\sin\theta$입니다. 그러면 생성함수는 $\theta$의 주기함수 $\exp(ix\sin\theta)$의 푸리에 급수가 되고, $\operatorname{J}_n(x)$는 그 $n$번째 계수입니다. 위상이 사인처럼 흔들리는 신호가 어떤 진동수들로 이루어졌는지를 베셀 함수가 알려 주는 셈입니다.

푸리에 계수라는 것을 알고 나면 나머지는 푸리에 급수의 일반론입니다. 절댓값이 $1$인 함수의 계수는 $1$을 넘지 못하고, 계수의 제곱의 합은 함수의 제곱의 평균인 $1$입니다. $\exp(ix\sin\theta)$와 $\exp(iy\sin\theta)$를 곱하면 $\exp(i(x + y)\sin\theta)$가 되므로 덧셈 공식이 나옵니다.

## 증명

:::idea
(1)의 오른쪽을 $z$의 함수로 보고 미분한다. 점화식 $2\operatorname{J}_n' = \operatorname{J}_{n-1} - \operatorname{J}_{n+1}$에 의해 이 함수의 도함수는 자기 자신의 $\frac{1}{2}(t - \frac{1}{t})$배이다. (2)–(5)는 $t = \exp(i\theta)$로 두고 푸리에 계수로 읽는다.
:::

:::hint
$\operatorname{J}_n(z)t^n$의 양쪽 유한 합을 $S_N(z)$라 하고, $S_N'$과 $\frac{1}{2}(t - \frac{1}{t})S_N$의 차를 구해 보자. 가운데 항은 모두 지워진다.
:::

:::hint
(5)에서는 $\exp(iz\sin\theta)\exp(iw\sin\theta)$의 푸리에 계수를 두 가지로 구한다.
:::

:::proof
**1단계: (1)의 수렴.** $t \ne 0$을 고정하고 $|t|$와 $|t|^{-1}$ 가운데 작지 않은 것을 $T$라 하자. $T \ge 1$이다. $R > 0$이고 $|z| \le R$이면 [[bessel-function|베셀 함수]]의 (5)와 (3)의 (ii)에 의해, 자연수 $n$에서
$$
\begin{aligned}
&\bigl|\operatorname{J}_n(z)t^n\bigr| + \bigl|\operatorname{J}_{-n}(z)t^{-n}\bigr| \\
&\quad \le M_n = \frac{2}{n!}\Bigl(\frac{RT}{2}\Bigr)^n\exp\Bigl(\frac{R^2}{4}\Bigr)
\end{aligned}
$$
이다. [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 $(M_n)$의 급수는 수렴한다. $S_N(z)$를 $\operatorname{J}_n(z)t^n$의 $n = -N$부터 $N$까지의 양쪽 유한 합이라 하자. $\operatorname{J}_{-n} = (-1)^n\operatorname{J}_n$이므로 $S_N(z)$는 (1)의 오른쪽 급수에서 $n = N$까지의 합이다. [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)에 의해 이 급수는 절대수렴하고, $|z| \le R$인 $z$ 전체에서 고르게 수렴한다. 그 합을 $F(z)$라 하자. 복소수 $a$마다 $R = |a| + 1$로 두면 $B(a, 1)$ 위에서 고르게 수렴하므로 $(S_N)$은 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 뜻으로 $F$로 수렴한다.

**2단계: (1)의 등식.** $c = \frac{1}{2}\bigl(t - \frac{1}{t}\bigr)$로 두자. [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (3)에 의해
$$
\begin{aligned}
&2S_N'(z) - 2c\,S_N(z) \\
&\ = \sum_{n=-N}^{N} \bigl(\operatorname{J}_{n-1}(z)t^n - \operatorname{J}_n(z)t^{n+1}\bigr) \\
&\quad - \sum_{n=-N}^{N} \bigl(\operatorname{J}_{n+1}(z)t^n - \operatorname{J}_n(z)t^{n-1}\bigr)
\end{aligned}
$$
이다. 첫 합의 항은 $z_n = \operatorname{J}_{n-1}(z)t^n$으로 둘 때 $z_n - z_{n+1}$이고, 둘째 합의 항은 $z_n = \operatorname{J}_n(z)t^{n-1}$으로 둘 때 $z_{n+1} - z_n$이다. [[symmetric-finite-sum|양쪽 유한 합]]의 (8)에 의해 오른쪽은
$$
\begin{aligned}
&\operatorname{J}_{-N-1}(z)t^{-N} - \operatorname{J}_N(z)t^{N+1} \\
&\quad - \operatorname{J}_{N+1}(z)t^N + \operatorname{J}_{-N}(z)t^{-N-1}
\end{aligned}
$$
이다. 네 항의 절댓값은 차례로 $T M_{N+1}$, $T M_N$, $T M_{N+1}$, $T M_N$ 이하이고($R = |z| + 1$로 둔다), 수렴하는 급수의 항이므로 $M_N$은 $0$으로 수렴한다. 따라서 $S_N'(z) - c\,S_N(z)$는 $0$으로 수렴한다.

[[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (1)과 (2)에 의해 $F$는 정함수이고 $F'(z)$는 $S_N'(z)$의 극한이므로 $F' = cF$이다. $\mathbb{C}$는 영역이고([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)) 베셀 함수 항목의 (3)의 (iv)에 의해 $F(0) = \operatorname{J}_0(0) = 1$이므로, [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (4)에 의해 $F(z) = \exp(cz)$이다.

**3단계: (2).** 1단계에서 $T = 1$로 두면 $|\operatorname{J}_n(z)|$의 급수가 수렴한다. $t = \exp(i\theta)$이면 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)에 의해 $t^n = \exp(in\theta)$이고, [[cosine-and-sine|코사인과 사인]]의 (1)과 (3)에 의해 $c = i\sin\theta$이다. 이것이 첫 식이다.

$t = i\exp(i\theta)$이면 $\frac{1}{t} = -i\exp(-i\theta)$이므로 $c = \frac{i}{2}(\exp(i\theta) + \exp(-i\theta)) = i\cos\theta$이다. 또 $(-1)^n(-i)^n = i^n$이므로
$$
\begin{aligned}
&t^n + (-1)^nt^{-n} \\
&\quad = i^n\bigl(\exp(in\theta) + \exp(-in\theta)\bigr) \\
&\quad = 2i^n\cos(n\theta)
\end{aligned}
$$
이다. 이것을 (1)에 넣으면 둘째 식이다.

**4단계: (3).** $z$를 고정하고 $g_z(\theta) = \exp(iz\sin\theta)$로 두자. 정수 $n$에서 $c_n = \operatorname{J}_n(z)$로 두면 3단계에 의해 $|c_k| + |c_{-k}| = 2|\operatorname{J}_k(z)|$의 급수가 수렴하고, (2)의 첫 식은 $g_z$가 $(c_n)$의 삼각급수의 합이라는 것이다. [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (3)과 (4)에 의해 $g_z$는 적분가능한 $2\pi$-주기함수이고 $n$번째 [[fourier-coefficients|푸리에 계수]]는 $\operatorname{J}_n(z)$이다. 정의대로 쓰면 (3)의 첫 식이다.

$z = x$가 실수이면 $\operatorname{J}_n(x)$는 실수이므로 첫 식의 실수부만 남고, 피적분함수의 실수부는 $h(\theta) = \cos(x\sin\theta - n\theta)$이다. $h(-\theta) = \cos(-(x\sin\theta - n\theta)) = h(\theta)$이므로 [[integral-of-translated-and-reflected-function|옮긴 함수와 뒤집은 함수의 적분]]의 (2)에 의해 $[-\pi, 0]$ 위의 적분과 $[0, \pi]$ 위의 적분이 같고, 둘째 식을 얻는다. $|g_x| = 1$이므로 [[fourier-coefficients|푸리에 계수]]의 (5)에 의해 $|\operatorname{J}_n(x)| \le 1$이고, $2\operatorname{J}_n' = \operatorname{J}_{n-1} - \operatorname{J}_{n+1}$에 의해 $|\operatorname{J}_n'(x)| \le 1$이다.

**5단계: (4).** (1)에서 $t = 1$로 두면 왼쪽은 $\exp(0) = 1$이고, $1 + (-1)^n$은 $n$이 짝수이면 $2$, 홀수이면 $0$이므로 첫 식이다. 둘째 식은 $g_x$에 [[parseval-theorem|파스발 정리(푸리에 급수)]]의 (1)을 쓴 것이다. $|g_x| = 1$이므로 [[integral-inner-product|적분 내적]]의 $\|g_x\|_2^2$은 $1$이고, $n$번째와 $-n$번째 계수의 절댓값의 제곱은 모두 $\operatorname{J}_n(x)^2$이다. 합의 한 항만 남기면 $2\operatorname{J}_n(x)^2 \le 1$이다.

**6단계: (5).** $g_zg_w = g_{z+w}$이므로 $g_zg_w$의 $n$번째 푸리에 계수는 $\operatorname{J}_n(z + w)$이다. $s_N(\theta)$를 $\operatorname{J}_k(z)\exp(ik\theta)$의 $k = -N$부터 $N$까지의 양쪽 유한 합이라 하자. 모든 $\theta$에서 $|g_w(\theta)| \le \exp(|w|)$이므로([[complex-exponential-function]]의 (1)), 절대수렴하는 삼각급수의 (2)에 의해
$$
\begin{aligned}
&|g_z(\theta)g_w(\theta) - s_N(\theta)g_w(\theta)| \\
&\quad \le \exp(|w|)\sum_{k=N+1}^{\infty} 2|\operatorname{J}_k(z)|
\end{aligned}
$$
이다. 오른쪽은 $\theta$와 상관없고 $N$이 커질 때 $0$으로 수렴한다. 푸리에 계수의 (2)와 (5)에 의해 $s_Ng_w$의 $n$번째 계수는 $\operatorname{J}_n(z + w)$로 수렴한다. 한편 $\exp(ik\theta)g_w(\theta)$의 $n$번째 계수는 정의에 의해 $g_w$의 $n - k$번째 계수 $\operatorname{J}_{n-k}(w)$이므로, $s_Ng_w$의 $n$번째 계수는 (5)의 오른쪽의 합이다.
:::

## 예시와 반례

:::example[$\theta = \frac{\pi}{2}$로 얻는 코사인과 사인의 급수]
(2)의 첫 식에서 $\theta = \frac{\pi}{2}$, $z = x$가 실수라 합시다. $\exp(in\frac{\pi}{2}) = i^n$이고 $(-1)^n\exp(-in\frac{\pi}{2}) = (-1)^n(-i)^n = i^n$이므로
$$
\exp(ix) = \operatorname{J}_0(x) + 2\sum_{n=1}^{\infty} i^n\operatorname{J}_n(x)
$$
입니다. 실수부와 허수부를 나누면
$$
\begin{aligned}
\cos x &= \operatorname{J}_0(x) - 2\operatorname{J}_2(x) \\
&\quad + 2\operatorname{J}_4(x) - \cdots, \\
\sin x &= 2\operatorname{J}_1(x) - 2\operatorname{J}_3(x) \\
&\quad + 2\operatorname{J}_5(x) - \cdots
\end{aligned}
$$
입니다. 둘째 식에 $x = 1$을 넣고 세 항을 더하면 $0.88010 - 0.03913 + 0.00050 = 0.84147$이고, $\sin 1 = 0.84147\ldots$과 맞습니다.
:::

:::example[$\operatorname{J}_0$의 적분 표시]
(3)에서 $n = 0$이면
$$
\operatorname{J}_0(x) = \frac{1}{\pi}\int_0^{\pi} \cos(x\sin\theta)\,d\theta
$$
입니다. 곧 $\operatorname{J}_0(x)$는 $\cos(x\sin\theta)$의 평균입니다. $x = 0$이면 평균 내는 값이 모두 $1$이고, $x$가 커지면 양수와 음수가 섞여 서로 지워집니다.
:::

:::counterexample[정수가 아닌 차수에서의 베셀 적분]
(3)의 둘째 식은 정수 차수에서만 성립합니다. 오른쪽에서 $n$을 $\frac{1}{2}$로 바꾸고 $x$를 $0$으로 보내면
$$
\frac{1}{\pi}\int_0^{\pi} \cos\frac{\theta}{2}\,d\theta = \frac{2}{\pi}
$$
가 되지만, [[bessel-function|베셀 함수]]의 (4)의 (ii)에 의해 $\operatorname{J}_{1/2}(x)$는 $0$으로 수렴합니다. 정수가 아닌 $\nu$에서는 $\exp(-i\nu\theta)$가 $2\pi$-주기가 아니어서 푸리에 계수로 읽을 수 없습니다.
:::

:::counterexample[실수가 아닌 $z$에서의 어림]
(3)의 $|\operatorname{J}_n(x)| \le 1$은 실수에서의 어림입니다. $z = 2i$이면 $-\frac{z^2}{4} = 1$이므로
$$
\begin{aligned}
\operatorname{J}_0(2i) &= \sum_{k=0}^{\infty} \frac{1}{(k!)^2} \\
&= 1 + 1 + \frac{1}{4} + \cdots > 2
\end{aligned}
$$
입니다.
:::

## 확인 질문

:::check[합의 등식으로 얻는 상한]
어떤 실수 $x$에서 $\operatorname{J}_0(x) = 0$이면 $\operatorname{J}_1(x)$의 절댓값은 얼마 이하입니까? 또 $\operatorname{J}_0(x) = \frac{3}{5}$이면 어떻습니까?

**답.** (4)의 둘째 식에서 $2\operatorname{J}_1(x)^2 \le 1 - \operatorname{J}_0(x)^2$입니다. 앞의 경우에는 $|\operatorname{J}_1(x)| \le \frac{1}{\sqrt{2}}$이고, 뒤의 경우에는 $2\operatorname{J}_1(x)^2 \le \frac{16}{25}$이므로 $|\operatorname{J}_1(x)| \le \frac{4}{5\sqrt{2}} = \frac{2\sqrt{2}}{5}$입니다.
:::

:::check[$w = -z$인 덧셈 공식]
(5)에서 $n = 0$, $w = -z$로 두면 어떤 등식이 됩니까?

**답.** 왼쪽은 $\operatorname{J}_0(0) = 1$입니다. $\operatorname{J}_{-k}(-z) = (-1)^k\operatorname{J}_{-k}(z) = \operatorname{J}_k(z)$이므로 오른쪽은 $\operatorname{J}_k(z)^2$의 양쪽 유한 합의 극한이고, $\operatorname{J}_{-k}(z)^2 = \operatorname{J}_k(z)^2$이므로
$$
\operatorname{J}_0(z)^2 + 2\sum_{k=1}^{\infty} \operatorname{J}_k(z)^2 = 1
$$
입니다. (4)의 둘째 식이 모든 복소수에서도 성립한다는 것을 알 수 있습니다.
:::
