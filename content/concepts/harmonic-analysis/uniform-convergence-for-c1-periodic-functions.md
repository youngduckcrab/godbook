---
title: 연속미분가능한 주기함수의 고른 수렴
title_en: Uniform Convergence for Continuously Differentiable Periodic Functions
aliases: [매끄러운 주기함수의 푸리에 급수의 고른 수렴, C1 주기함수의 푸리에 급수, uniform convergence of Fourier series of C1 functions]
kind: theorem
field: harmonic-analysis
msc: ["42A20"]
level: undergrad
summary: "연속미분가능한 2π-주기함수 f : ℝ → ℂ 의 푸리에 급수는 ℝ 위에서 f 자신으로 고르게 수렴하고, 모든 x 와 N 에서 |f(x) − s_N(f; x)| 는 계수의 꼬리 합 Σ_{k>N}(|f̂(k)| + |f̂(−k)|) 이하이다."
requires: [complex-number, complex-field, modulus-of-complex-number, derivative-of-complex-valued-function, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-derivative, absolutely-convergent-trigonometric-series, absolutely-summable-coefficients-of-c1-function, dirichlet-convergence-theorem, sum-of-a-series, fourier-coefficients-of-basic-functions, pointwise-convergence-for-piecewise-c1]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series, Example 11.8.3 뒤 문단 (p.195), Proposition 11.8.4 (p.196); 11.8.5소절 Localization, Theorem 11.8.10 (p.202); 11.8.7소절 Exercises, Exercise 11.8.11 (p.207)"
    checked: original
    note: "출처는 이 정리를 하나의 명제로 적지 않는다(11.8절(pp.192–207)에서 'uniform', 'continuously diff', 'differentiable' 을 찾아 나온 곳을 모두 읽었다. 'uniform' 이 나오는 곳은 p.194 의 물음, Proposition 11.8.4 와 그 앞의 예, Proposition 11.8.5 의 증명, 삼각다항식에 의한 고른 근사(p.203), 연습문제 11.8.1 이고, 'continuously differentiable' 이 나오는 곳은 Proposition 11.8.5 와 그 뒤 문단, Theorem 11.8.10 뒤 문단, 연습문제 11.8.2, 11.8.7, 11.8.12 이며, 'differentiable' 은 그 밖에 연습문제 11.8.1 의 Remark 와 연습문제 11.8.10 에 나온다). 이 항목은 출처의 세 대목을 잇는다. Proposition 11.8.4(p.196)는 상수 C 와 α > 1 이 있어 0 이 아닌 모든 n 에서 |c_n| ≤ C/|n|^α 이면 급수가 연속함수로 절대·고르게 수렴한다고 진술한다. Exercise 11.8.11(p.207)은 f(x) = f(0) + ∫_0^x g 인 2π-주기함수의 계수가 |c_n| ≤ C/|n| 을 만족함을 보이게 한다(이 어림은 α = 1 이라 Proposition 11.8.4 에 바로 쓸 수 없다. 이 사이트는 계수의 절대합가능을 '연속미분가능한 함수의 계수의 절대합가능' 항목에서 베셀 부등식으로 얻었다). Theorem 11.8.10(p.202)은 x 에서 립시츠 조건을 만족하면 급수가 x 에서 f(x) 로 수렴한다고 진술하고, 그 뒤 문단은 f 가 x 에서 continuously differentiable 이면 x 에서 수렴한다는 것을 연습으로 남긴다. 고른 극한이 f 와 같다는 것은 이 항목이 점마다의 수렴과 극한의 유일성으로 보인다. 반례 '계단함수의 푸리에 급수는 고르게 수렴하지 않는다'가 쓰는 s_N(h; 0) = 0 은 Example 11.8.3 뒤 문단(p.195)이 적는 것과 같고, 그 h 는 Example 11.8.3 의 계단함수와 π 의 홀수배에서만 다르다."
  - ref: lebl-diffyqs
    loc: "4.3절 More on the Fourier series, 4.3.2소절 Convergence, Theorem 4.3.1 (p.211); 4.3.3소절 Differentiation and integration of Fourier series, Theorem 4.3.2 (p.212); 4.3.4소절 Rates of convergence and smoothness (pp.213–214); 4.2절 The trigonometric series, 4.2.3소절 The trigonometric series, 깁스 현상 문단 (p.205); 4.4절 Sine and cosine series, 4.4.2소절 Sine and cosine series, Example 4.4.2 (p.221)"
    checked: original
    note: "출처의 Theorem 4.3.1(p.211)은 piecewise smooth 인 주기함수의 푸리에 급수가 모든 점에서 수렴한다는 점별 수렴의 진술이고, Theorem 4.3.2(p.212)는 연속이고 piecewise smooth 이며 도함수도 piecewise smooth 인 함수의 푸리에 급수를 항별로 미분할 수 있다는 진술이다. 둘 다 고른 수렴을 말하지 않는다(이 책 전체에서 'uniform' 을 찾으면 푸리에 급수와 관계없는 네 곳만 나온다). 4.3.4소절(pp.213–214)은 함수가 매끄러울수록 계수가 빨리 0 으로 간다고 적고, 거꾸로 계수가 1/n² 처럼(또는 더 빨리) 0 으로 가면 연속함수를 얻는다고 적는다. p.205 는 사각파의 불연속점 근처에서 항을 늘려도 오차(overshoot)가 작아지지 않는 깁스 현상을 적는다. 반례 '계단함수의 푸리에 급수는 고르게 수렴하지 않는다'의 h 는 (π/2)(1 + h) 가 π 의 정수배를 뺀 곳에서 이 사각파와 같은 함수이다. Example 4.4.2(p.221)는 [0, π] 의 t² 를 짝 주기함수로 늘인 함수가 점프는 없지만 꺾인 점(corners)을 가진다고 적는다. 예시 '꺾인 점이 있는 제곱 함수'의 q 가 이 함수이고, 그 예시는 q 가 π 에서 미분가능하지 않다는 것을 보인다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 지수함수 예의 0 과 π(점프)에서의 값(Σ(−1)ⁿ/(1+n²) = π/sinh π, Σ1/(1+n²) = π coth π)을 다시 계산하고 π 오른쪽의 함수 exp(−2π)exp(y) 를 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수는 [[complex-number]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 함수 $\mathbb{R} \to \mathbb{C}$의 연속미분가능과 미분가능은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]에서 구간을 $\mathbb{R}$로 둔 것이다. 푸리에 계수 $\hat{f}(n)$은 [[fourier-coefficients|푸리에 계수]]의 것이고, 부분합 $s_N(f; x)$, 푸리에 급수와 그 고른 수렴은 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다. 실수열의 급수의 꼬리의 합 $\sum_{k=N+1}^{\infty}$는 [[sum-of-a-series]]의 것이다.

$f : \mathbb{R} \to \mathbb{C}$를 연속미분가능한 $2\pi$-주기함수라 하자. 다음이 성립한다.

1. (고른 수렴) $f$의 푸리에 급수는 $\mathbb{R}$ 위에서 $f$로 고르게 수렴한다. 특히 모든 실수 $x$에서 $f$의 푸리에 급수는 $x$에서 $f(x)$로 수렴한다.
2. (오차의 어림) 자연수 $k$에서의 값이 $|\hat{f}(k)| + |\hat{f}(-k)|$인 실수열의 급수는 수렴하고, $0$ 이상인 모든 정수 $N$과 모든 실수 $x$에서
   $$
   \begin{aligned}
   &|f(x) - s_N(f; x)| \\
   &\quad \le \sum_{k=N+1}^{\infty} \bigl(|\hat{f}(k)| + |\hat{f}(-k)|\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers are those of the entry on complex numbers, and the modulus is that of the entry on the modulus of a complex number. Continuous differentiability and differentiability of functions $\mathbb{R} \to \mathbb{C}$ are those of the entry on derivatives of complex-valued functions of a real variable, with the interval taken to be $\mathbb{R}$. Fourier coefficients $\hat{f}(n)$ are those of the entry on Fourier coefficients; partial sums $s_N(f; x)$, Fourier series and their uniform convergence are those of the entry on partial sums of a Fourier series. The tail sum $\sum_{k=N+1}^{\infty}$ of a series of real numbers is that of the entry on the sum of a series.

Let $f : \mathbb{R} \to \mathbb{C}$ be a continuously differentiable $2\pi$-periodic function. Then:

1. (Uniform convergence) The Fourier series of $f$ converges uniformly on $\mathbb{R}$ to $f$. In particular, for every real $x$, the Fourier series of $f$ converges at $x$ to $f(x)$.
2. (Error bound) The series of real numbers whose value at a natural number $k$ is $|\hat{f}(k)| + |\hat{f}(-k)|$ converges, and for every integer $N \ge 0$ and every real $x$,
   $$
   \begin{aligned}
   &|f(x) - s_N(f; x)| \\
   &\quad \le \sum_{k=N+1}^{\infty} \bigl(|\hat{f}(k)| + |\hat{f}(-k)|\bigr).
   \end{aligned}
   $$
:::

## 직관

[[absolutely-summable-coefficients-of-c1-function|연속미분가능한 함수의 계수의 절대합가능]]은 $f$의 푸리에 급수가 어떤 연속함수 $g$로 고르게 수렴한다는 것까지만 말하고, $g$가 $f$인지는 말하지 않았습니다. 그 사이를 메우는 것이 [[dirichlet-convergence-theorem|디리클레 수렴 정리]]입니다. $f$는 모든 점에서 미분가능하므로 급수는 모든 점 $x$에서 $f(x)$로 수렴하고, 한 점에서의 극한은 하나뿐이므로 $g(x) = f(x)$입니다.

(2)의 오른쪽은 $x$에 기대지 않는 수이고 $N$이 커지면 $0$으로 갑니다. 그래서 (2)는 (1)의 고른 수렴을 수치로 적은 것입니다. $f$가 차수가 $M$ 이하인 삼각다항식이면 $|k| > M$에서 계수가 $0$이라 $N \ge M$일 때 오른쪽이 $0$이고, 실제로 $s_N(f; x) = f(x)$입니다.

## 증명

:::idea
계수의 절대합가능으로 연속인 고른 극한 $g$를 얻고, 디리클레 수렴 정리로 점마다의 극한이 $f(x)$임을 얻은 뒤, 극한의 유일성으로 $g = f$를 보입니다. (2)는 절대수렴하는 삼각급수의 꼬리 어림에 $g = f$를 넣은 것입니다.
:::

:::hint
$g$와 $f$가 같다는 것은 함수로서 같다는 것이므로, 모든 $x$에서 $g(x) = f(x)$를 보이면 됩니다. 점 $x$마다 푸리에 급수의 $x$에서의 극한이 $g(x)$이기도 하고 $f(x)$이기도 합니다.
:::

:::proof
"부분합 (n)"은 [[fourier-partial-sums]], "절대수렴 (n)"은 [[absolutely-convergent-trigonometric-series]]의 번호이다.

[[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]의 (1)에 의해 $f$는 연속인 적분가능한 $2\pi$-주기함수이다. [[absolutely-summable-coefficients-of-c1-function|연속미분가능한 함수의 계수의 절대합가능]]의 (1)에 의해 자연수 $k$에서의 값이 $|\hat{f}(k)| + |\hat{f}(-k)|$인 실수열의 급수는 수렴하고, 정수 $n$에서의 값이 $\hat{f}(n)$인 정수로 번호가 붙은 복소수열 $(c_n)$은 절대수렴 (1)–(4)의 가정을 만족한다. 절대수렴 (1)의 합 사상을 $g : \mathbb{R} \to \mathbb{C}$라 하면, $(c_n)$의 삼각급수, 곧 $f$의 푸리에 급수는 $\mathbb{R}$ 위에서 $g$로 고르게 수렴한다.

**$g = f$.** $x$를 실수라 하자. 부분합 (5)에 의해 $f$의 푸리에 급수는 $x$에서 $g(x)$로 수렴한다. 한편 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (1)에 의해 연속미분가능한 $f$는 미분가능한 함수이므로 $x$에서 미분가능하고, [[dirichlet-convergence-theorem|디리클레 수렴 정리]]의 (4)에 의해 $f$의 푸리에 급수는 $x$에서 $f(x)$로 수렴한다. 부분합 (5)의 마지막 문장에 의해 $g(x) = f(x)$이다. $x$는 아무 실수였으므로 $g = f$이다.

**1의 증명.** $f$의 푸리에 급수는 $\mathbb{R}$ 위에서 $g = f$로 고르게 수렴한다. 둘째 문장은 부분합 (5)의 첫 문장이다.

**2의 증명.** 급수의 수렴은 위에서 보였다. 정의에 의해 $s_N(f; x) = \sum_{n=-N}^{N} c_n\exp(inx)$이므로, 절대수렴 (2)를 $(c_n)$에 쓰고 $g = f$를 넣으면
$$
\begin{aligned}
&|f(x) - s_N(f; x)| \\
&\quad \le \sum_{k=N+1}^{\infty} \bigl(|\hat{f}(k)| + |\hat{f}(-k)|\bigr)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[꺾인 점이 있는 제곱 함수]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (5)의 $q$는 연속이지만 $\pi$에서 미분가능하지 않습니다. $0 < t \le \pi$이면 $q(\pi + t) = q(t - \pi) = (t - \pi)^2$이라 $(q(\pi + t) - q(\pi))/t = t - 2\pi$이고, $-\pi \le t < 0$이면 $(q(\pi + t) - q(\pi))/t = 2\pi + t$이어서, $t$가 $0$에 가까워질 때 차분몫이 한 수에 가까워지지 않습니다. 그래서 이 정리를 $q$에 쓸 수 없습니다. 대신 $q$의 계수 $\hat{q}(n) = 2(-1)^n/n^2$($n \ne 0$)은 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (6)의 가정을 $C = 2$, $\alpha = 2$로 만족하므로, 푸리에 급수가 어떤 연속함수로 고르게 수렴하고 (2)와 같은 꼴의 어림이 성립한다는 것은 그 항목의 (1), (2), (4)에서 나옵니다. 그 고른 극한이 $q$라는 것은 [[pointwise-convergence-for-piecewise-c1|조각마다 연속미분가능한 함수의 점별 수렴]]의 (4)로 점마다 $q(x)$로 수렴함을 보이고 극한의 유일성을 써서 얻습니다. 이 정리는 $f$가 $\mathbb{R}$ 전체에서 연속미분가능할 때 그 두 단계를 한꺼번에 줍니다.
:::

:::counterexample[계단함수의 푸리에 급수는 고르게 수렴하지 않는다]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수 $h$를 생각합니다. 그 항목에 의해 모든 $N$에서 $s_N(h; 0) = 0$이고, $h(0) = 1$이므로 $h$의 푸리에 급수는 $0$에서 $h(0)$으로 수렴하지 않습니다. 따라서 [[fourier-partial-sums|푸리에 급수의 부분합]]의 (5)에 의해 $\mathbb{R}$ 위에서 $h$로 고르게 수렴하지도 않습니다. $h$는 $0$에서 연속이 아니어서 연속미분가능하지 않으므로, 이 정리의 가정이 빠지면 결론이 성립하지 않을 수 있다는 예입니다.
:::

## 확인 질문

:::check[$f$가 상수함수이면 (2)의 오른쪽은?]
$f$가 값이 $w$인 상수함수이면 [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 $\hat{f}(0) = w$이고 $0$이 아닌 $n$에서 $\hat{f}(n) = 0$입니다. 따라서 모든 $N \ge 0$에서 (2)의 오른쪽은 $0$이고, 실제로 $s_N(f; x) = w = f(x)$입니다.
:::

:::check[증명에서 디리클레 수렴 정리를 빼면 무엇을 알 수 없는가?]
계수의 절대합가능만으로는 푸리에 급수가 어떤 연속인 $2\pi$-주기함수 $g$로 고르게 수렴하고 $\hat{g}(n) = \hat{f}(n)$이라는 것까지만 압니다. 계수가 같다는 것에서 $g = f$를 끌어내려면 따로 논법이 필요합니다. 이 증명은 그 대신 디리클레 수렴 정리로 모든 점에서 급수가 $f(x)$로 수렴함을 보이고, 극한의 유일성으로 $g = f$를 얻습니다.
:::
