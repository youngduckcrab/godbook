---
title: 푸리에 급수의 항별 적분
title_en: Termwise Integration of Fourier Series
aliases: [푸리에 급수의 적분, 항별 적분, termwise integration of Fourier series, integrating Fourier series term by term]
kind: theorem
field: harmonic-analysis
msc: ["42A20", "42A16"]
level: undergrad
summary: "적분가능한 2π-주기함수 f 와 −π ≤ a < b ≤ π 에 대하여, exp(inx) 의 a 부터 b 까지의 적분을 E_n 이라 하면 Σ_{n=−N}^{N} f̂(n)E_n 은 N번째 부분합의 적분이고, 그것과 ∫_a^b f 의 차는 2π‖f(x) − s_N(f; x)‖₂ 이하이므로 N → ∞ 에서 ∫_a^b f 로 간다. 푸리에 급수가 어느 점에서 수렴하는지는 가정하지 않는다. 실수 꼴 계수로 쓴 식도 진술한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, complex-number, complex-field, modulus-of-complex-number, convergence-of-complex-sequences, cosine-and-sine, riemann-integral, additivity-of-the-integral, monotonicity-of-the-integral, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, symmetric-finite-sum, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, integral-inner-product, cauchy-schwarz-for-integrals, mean-square-convergence]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "4.3.3소절 Differentiation and integration of Fourier series, Theorem 4.3.3 과 그 뒤 문단 (p.212); 4.3.5소절 Exercises, Exercise 4.3.104, Exercise 4.3.105 (p.217); 4.2.3소절 The trigonometric series, Example 4.2.3 (pp.201–202)"
    checked: original
    note: "Theorem 4.3.3(p.212)은 주기가 2L 이고 조각마다 매끄러운 f 의 푸리에 급수 a₀/2 + Σ(a_n cos(nπt/L) + b_n sin(nπt/L)) 에 대하여, F′ = f 인 F 가 항별로 원시함수를 잡은 F(t) = a₀t/2 + C + Σ((a_nL/(nπ)) sin(nπt/L) − (b_nL/(nπ)) cos(nπt/L)) 로 주어진다고 진술한다. 출처는 증명을 적지 않는다. 바로 뒤 문단은 a₀t/2 항 때문에 이 급수가 푸리에 급수가 아니라고 적는다. 이 항목은 L = π 인 경우를 적분가능한 f 와 구간 [a, b] ⊆ [−π, π] 에 대하여 다루고, (4)의 식은 출처의 식에 t = b 와 t = a 를 넣어 뺀 것과 같은 꼴이다. 가정은 조각마다 매끄러운 것 대신 적분가능한 것이고, 수렴은 평균제곱 수렴에서 얻는다. Exercise 4.3.104 (p.217)는 f(t) = 1/2 + Σ cos(nt)/n³ 의 원시함수를 구하고 그것이 주기함수인지 묻는다. 예시 '톱니 모양 함수 r 를 0 부터 b 까지 적분하기' 의 r 은 −π < t < π 에서 Exercise 4.3.105 (p.217)의 함수 t/2 를 2배 한 것이다. 그 연습문제는 푸리에 급수를 구해 t = π/2 를 넣게 한다. 같은 r 은 Example 4.2.3(pp.201–202)의 톱니파(sawtooth)와 π 의 홀수배에서만 다르고, 출처는 그 계수 b_n = 2(−1)^{n+1}/n 을 구한다."
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.1소절 Trigonometric polynomials (p.192); 11.8.2소절 Fourier series, Example 11.8.3 뒤 문단 (p.195); 11.8.6소절 Parseval's theorem, Theorem 11.8.13 (p.204); 11.2절 Swapping limits, 11.2.2소절 Integration, Example 11.2.13 (p.149)"
    checked: original
    note: "p.192 는 e^{inx} 의 원시함수가 e^{inx}/(in) 이라고 적고 ∫_{−π}^{π} e^{inx} dx 를 계산한다. 이 항목의 E_n 은 그 원시함수의 b 와 a 에서의 값의 차이다. 이 항목의 증명이 쓰는 평균제곱 수렴은 Theorem 11.8.13 (p.204)의 첫 주장 lim_{N→∞} ‖f − s_N(f)‖₂² = 0 이다. Example 11.2.13(p.149)은 Σ cos(nt)/n² 을 0 부터 x 까지 항별로 적분해 Σ sin(nx)/n³ 을 얻으며 적분과 합을 바꾸는 것을 고른 수렴으로 정당화하고, 훨씬 약한 가정으로도 바꿀 수 있지만 그러려면 르베그 적분 같은 더 강한 적분이 필요하다고 적는다. 이 항목은 고른 수렴 대신 평균제곱 수렴으로 항별 적분을 얻는다. 반례 '부분합은 0 에서 계단함수의 값으로 가지 않지만 적분은 간다' 의 s_N(h; 0) = 0 은 출처가 Example 11.8.3 뒤 문단(p.195)에서 적는 것이고, 출처는 같은 문단에서 계수가 적분으로 계산되므로 한 점의 값이 바뀌어도 알아채지 못한다고 덧붙인다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ‖q‖₂² = π⁴/5 와 Σ1/k⁴ = π⁴/90 을 파스발 등식으로 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
적분가능한 $2\pi$-주기함수, 푸리에 계수 $\hat{f}(n)$, 실수 꼴 계수 $a_n(f)$, $b_n(f)$는 [[fourier-coefficients|푸리에 계수]]의 것이고, 부분합 $s_N(f; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다. L² 반노름 $\|f\|_2$와 그 안에 값의 식을 쓰는 약속은 [[integral-inner-product|적분 내적]]의 것이다. 양쪽 유한 합은 [[symmetric-finite-sum|양쪽 유한 합]], 절댓값은 [[modulus-of-complex-number]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. 복소수값 함수의 적분가능과 적분 $\int_a^b$는 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이고, 0부터 번호가 붙은 복소수열과 그 수렴은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (6)의 것이다.

$f$를 적분가능한 $2\pi$-주기함수라 하고, $a$, $b$를 $-\pi \le a < b \le \pi$인 실수라 하자. 정수 $n$마다 복소수 $E_n$을
$$
\begin{aligned}
E_0 &= b - a, \\
E_n &= \frac{i}{n}\bigl(\exp(ina) \\
&\qquad - \exp(inb)\bigr)
\end{aligned}
$$
로 둔다(둘째 식은 $n \ne 0$일 때이다). 이 이름은 이 항목 안에서만 쓴다. 다음이 성립한다.

1. (부분합의 적분) 모든 정수 $n$에서 $x$에서의 값이 $\exp(inx)$인 함수는 $[a, b]$에서 적분가능하고 $\int_a^b \exp(inx)\,dx = E_n$이다. $0$ 이상인 모든 정수 $N$에서 $x$에서의 값이 $s_N(f; x)$인 함수는 $[a, b]$에서 적분가능하고
   $$
   \int_a^b s_N(f; x)\,dx = \sum_{n=-N}^{N} \hat{f}(n)\,E_n
   $$
   이다.
2. (어림) $f$는 $[a, b]$에서 적분가능하고, $0$ 이상인 모든 정수 $N$에서
   $$
   \begin{aligned}
   &\Bigl|\int_a^b f - \sum_{n=-N}^{N} \hat{f}(n)\,E_n\Bigr| \\
   &\quad \le 2\pi\,\|f(x) - s_N(f; x)\|_2
   \end{aligned}
   $$
   이다.
3. (항별 적분) 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어, $N \ge N_0$인 모든 정수 $N$에서
   $$
   \Bigl|\int_a^b f - \sum_{n=-N}^{N} \hat{f}(n)\,E_n\Bigr| < \varepsilon
   $$
   이다. 곧 $N$에서의 값이 $\sum_{n=-N}^{N} \hat{f}(n)\,E_n$인 0부터 번호가 붙은 복소수열은 $\int_a^b f$로 수렴한다. 여기서 $f$의 푸리에 급수가 어느 점에서 수렴한다는 것은 가정하지 않는다.
4. (실수 꼴) $0$ 이상인 모든 정수 $N$에서
   $$
   \begin{aligned}
   &\sum_{n=-N}^{N} \hat{f}(n)\,E_n \\
   &\quad = \frac{a_0(f)}{2}(b - a) \\
   &\quad + \sum_{k=1}^{N} \frac{1}{k}\Bigl( \\
   &\quad a_k(f)\bigl(\sin(kb) - \sin(ka)\bigr) \\
   &\quad - b_k(f)\bigl(\cos(kb) - \cos(ka)\bigr)\Bigr)
   \end{aligned}
   $$
   이다. 따라서 (3)의 수열은 $N$에서의 값이 이 식의 오른쪽인 수열과 같다.
:::

:::english
Integrable $2\pi$-periodic functions, Fourier coefficients $\hat{f}(n)$ and real-form coefficients $a_n(f)$, $b_n(f)$ are those of the entry on Fourier coefficients, and partial sums $s_N(f; x)$ are those of the entry on partial sums of Fourier series. The L² seminorm $\|f\|_2$ and the convention of writing an expression for values inside it are those of the entry on the integral inner product. Symmetric finite sums, moduli, cosine and sine are those of the corresponding entries. Integrability and integrals $\int_a^b$ of complex-valued functions are those of the entry on integrals of complex-valued functions, and complex sequences indexed from zero and their convergence are those of (6) of the entry on convergence of complex sequences.

Let $f$ be an integrable $2\pi$-periodic function and let $a$, $b$ be real numbers with $-\pi \le a < b \le \pi$. For each integer $n$ define the complex number $E_n$ by
$$
\begin{aligned}
E_0 &= b - a, \\
E_n &= \frac{i}{n}\bigl(\exp(ina) \\
&\qquad - \exp(inb)\bigr).
\end{aligned}
$$
The second formula is for $n \ne 0$. This name is used only in this entry. The following hold.

1. (Integral of the partial sum) For every integer $n$ the function whose value at $x$ is $\exp(inx)$ is integrable on $[a, b]$ and $\int_a^b \exp(inx)\,dx = E_n$. For every nonnegative integer $N$ the function whose value at $x$ is $s_N(f; x)$ is integrable on $[a, b]$ and
   $$
   \int_a^b s_N(f; x)\,dx = \sum_{n=-N}^{N} \hat{f}(n)\,E_n.
   $$
2. (Estimate) $f$ is integrable on $[a, b]$, and for every nonnegative integer $N$,
   $$
   \begin{aligned}
   &\Bigl|\int_a^b f - \sum_{n=-N}^{N} \hat{f}(n)\,E_n\Bigr| \\
   &\quad \le 2\pi\,\|f(x) - s_N(f; x)\|_2.
   \end{aligned}
   $$
3. (Termwise integration) For every positive real number $\varepsilon$ there is a nonnegative integer $N_0$ such that for every integer $N \ge N_0$,
   $$
   \Bigl|\int_a^b f - \sum_{n=-N}^{N} \hat{f}(n)\,E_n\Bigr| < \varepsilon.
   $$
   That is, the complex sequence indexed from zero whose value at $N$ is $\sum_{n=-N}^{N} \hat{f}(n)\,E_n$ converges to $\int_a^b f$. Nothing is assumed about the convergence of the Fourier series of $f$ at any point.
4. (Real form) For every nonnegative integer $N$,
   $$
   \begin{aligned}
   &\sum_{n=-N}^{N} \hat{f}(n)\,E_n \\
   &\quad = \frac{a_0(f)}{2}(b - a) \\
   &\quad + \sum_{k=1}^{N} \frac{1}{k}\Bigl( \\
   &\quad a_k(f)\bigl(\sin(kb) - \sin(ka)\bigr) \\
   &\quad - b_k(f)\bigl(\cos(kb) - \cos(ka)\bigr)\Bigr)
   \end{aligned}
   $$
   Hence the sequence in (3) is the sequence whose value at $N$ is the right-hand side.
:::

## 직관

$\exp(inx)$의 적분은 직접 계산할 수 있으므로, 부분합 $s_N(f; x)$의 적분은 계수 $\hat{f}(n)$에 그 적분을 곱해 더한 것입니다. 남은 것은 부분합의 적분이 $f$의 적분으로 가는지입니다. 두 적분의 차는 $|f(x) - s_N(f; x)|$의 적분 이하이고, 이것은 $[-\pi, \pi]$ 전체에서의 적분 이하이며, 그 평균은 코시–슈바르츠 부등식으로 $\|f(x) - s_N(f; x)\|_2$ 이하입니다. [[mean-square-convergence|평균제곱 수렴]]이 이 반노름이 $0$으로 간다고 말하므로 적분도 따라갑니다.

그래서 푸리에 급수 자체는 어떤 점에서 $f$의 값으로 가지 않을 수 있는데, $[-\pi, \pi]$ 안의 구간에서 적분한 급수는 언제나 적분으로 갑니다. 적분은 점마다의 차이를 평균내므로, 평균으로 잰 거리만 작으면 충분합니다. 구간을 $[-\pi, \pi]$ 안에 둔 것은 $\int_a^b$를 $\int_{-\pi}^{\pi}$로 누르기 위해서입니다.

## 증명

:::idea
$\exp(inx)$의 적분은 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 적분 공식에서 $n$을 $-n$으로 바꾼 것이다. 차 $F = f - s_N(f; \cdot)$에 대하여 $|\int_a^b F| \le \int_a^b |F| \le \int_{-\pi}^{\pi} |F| \le 2\pi\|F\|_2$이고, 마지막은 평균제곱 수렴으로 작아진다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals]], "복소 적분 (n)"은 [[integral-of-complex-valued-function]], "적분 성질 (n)"은 [[properties-of-integral-of-complex-valued-function]], "양쪽 합 (n)"은 [[symmetric-finite-sum]], "계수 (n)"은 [[fourier-coefficients]]의 번호이다.

**(1)** $n \ne 0$이라 하자. $-n \ne 0$이고 $a < b$이므로, [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (1)의 (i)을 $-n$과 $\alpha = a$, $\beta = b$에 쓰면, 모든 실수 $x$에서 $\exp(-i(-n)x) = \exp(inx)$이므로
$$
\begin{aligned}
&\int_a^b \exp(inx)\,dx \\
&\quad = \frac{i}{-n}\bigl(\exp(inb) - \exp(ina)\bigr) \\
&\quad = E_n
\end{aligned}
$$
이다. 그 공식의 적분은 $a < b$이므로 복소 적분 (4)의 (i)에 의해 $[a, b]$ 위의 적분이다. $n = 0$이면 모든 $x$에서 $\exp(i \cdot 0 \cdot x) = \exp(0) = 1$이므로, 복소 적분 (5)와 (4)의 (i)에 의해 그 함수는 $[a, b]$에서 적분가능하고 적분은 $1 \cdot (b - a) = E_0$이다.

$N$을 $0$ 이상인 정수라 하자. [[fourier-partial-sums|푸리에 급수의 부분합]]의 정의에 의해 모든 실수 $x$에서 $s_N(f; x) = \sum_{n=-N}^{N} \hat{f}(n)\exp(inx)$이다. $-N \le n \le N$마다 $x$에서의 값이 $\hat{f}(n)\exp(inx)$인 함수를 $g_n : \mathbb{R} \to \mathbb{C}$라 하면, 앞 문단과 적분 성질 (1)에 의해 $g_n$은 $[a, b]$에서 적분가능하고 $\int_a^b g_n = \hat{f}(n)\,E_n$이다. 양쪽 합 (11)의 (ii)를 $S = \mathbb{R}$로 쓰면 $x$에서의 값이 $s_N(f; x)$인 함수는 $[a, b]$에서 적분가능하고 그 적분은 $\sum_{n=-N}^{N} \hat{f}(n)\,E_n$이다.

**(2)** 계수의 머리말에 의해 적분가능한 $2\pi$-주기함수는 모든 닫힌구간에서 적분가능하므로 $f$는 $[a, b]$에서 적분가능하다. $N$을 $0$ 이상인 정수라 하자. 푸리에 급수의 부분합의 (1)에 의해 $x$에서의 값이 $s_N(f; x)$인 함수는 적분가능한 $2\pi$-주기함수이고, 계수 (2)에 의해 $x$에서의 값이 $f(x) - s_N(f; x)$인 함수 $F$도 그렇다. (1)과 적분 성질 (1)에 의해
$$
\int_a^b F = \int_a^b f - \sum_{n=-N}^{N} \hat{f}(n)\,E_n
$$
이고, 적분 성질 (3)에 의해 $\bigl|\int_a^b F\bigr| \le \int_a^b |F|$이다.

$F$는 $[-\pi, \pi]$에서 적분가능하므로 적분 성질 (2)에 의해 실함수 $|F|$도 $[-\pi, \pi]$에서 적분가능하다. $u$를 $|F|$의 $[-\pi, \pi]$로의 제한이라 하면 모든 점에서 $0 \le u$이다. $\int_a^b |F| \le \int_{-\pi}^{\pi} u$임을 보이자. [[additivity-of-the-integral|구간에 대한 가법성]]의 (2)에 의해 $u$는 $[-\pi, \pi]$ 안의 닫힌구간에서 모두 적분가능하다.
- $-\pi < a$이면 가법성 (1)과 (5)에 의해 $\int_{-\pi}^{b} u = \int_{-\pi}^{a} u + \int_a^b u$이고, [[monotonicity-of-the-integral|적분의 단조성]]의 (4)에 의해 $0 \le \int_{-\pi}^{a} u$이므로 순서 (2)의 (i)에 의해 $\int_a^b u \le \int_{-\pi}^{b} u$이다. $a = -\pi$이면 두 적분은 같은 것이다.
- $b < \pi$이면 같은 방법으로 $\int_{-\pi}^{\pi} u = \int_{-\pi}^{b} u + \int_b^{\pi} u$와 $0 \le \int_b^{\pi} u$에서 $\int_{-\pi}^{b} u \le \int_{-\pi}^{\pi} u$이다. $b = \pi$이면 두 적분은 같은 것이다.

순서 (1)의 (v)에 의해 $\int_a^b u \le \int_{-\pi}^{\pi} u$이고, $[a, b]$에서 $u$와 $|F|$의 값이 같으므로 $\int_a^b |F| = \int_a^b u$이다([[riemann-integral]]의 (4)). [[cauchy-schwarz-for-integrals|적분의 코시–슈바르츠 부등식]]의 (3)을 $F$에 쓰면 $\frac{1}{2\pi}\int_{-\pi}^{\pi} |F| \le \|F\|_2$이고, 양변에 $2\pi > 0$을 곱하면 순서 (4)의 (iii)에 의해 $\int_{-\pi}^{\pi} |F| \le 2\pi\,\|F\|_2$이다. 순서 (1)의 (v)로 이으면
$$
\Bigl|\int_a^b F\Bigr| \le 2\pi\,\|f(x) - s_N(f; x)\|_2
$$
이다.

**(3)** $\varepsilon > 0$이라 하자. $2\pi > 0$이므로 [[real-number-arithmetic]]과 순서 (6)의 (i), (4)의 (i)에 의해 $\varepsilon/(2\pi) > 0$이다. [[mean-square-convergence|평균제곱 수렴]]의 (1)을 $\varepsilon/(2\pi)$에 쓰면 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$에서 $\|f(x) - s_N(f; x)\|_2 < \varepsilon/(2\pi)$이다. (2)와 순서 (4)의 (i)에 의해
$$
\begin{aligned}
&\Bigl|\int_a^b f - \sum_{n=-N}^{N} \hat{f}(n)\,E_n\Bigr| \\
&\quad \le 2\pi\,\|f(x) - s_N(f; x)\|_2 < \varepsilon
\end{aligned}
$$
이다(순서 (1)의 (v)). 둘째 문장은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (6)의 (ii)이다.

**(4)** $E_0 = b - a$이고 계수 (4)의 (i)에 의해 $\hat{f}(0) = a_0(f)/2$이므로 $\hat{f}(0)E_0 = \frac{a_0(f)}{2}(b - a)$이다. 양쪽 유한 합의 정의에 의해, $1 \le k \le N$마다
$$
\begin{aligned}
&\hat{f}(k)E_k + \hat{f}(-k)E_{-k} \\
&\quad = \frac{1}{k}\Bigl(a_k(f)\bigl(\sin(kb) - \sin(ka)\bigr) \\
&\qquad\quad - b_k(f)\bigl(\cos(kb) - \cos(ka)\bigr)\Bigr)
\end{aligned}
$$
임을 보이면 된다. $A = a_k(f)$, $B = b_k(f)$로 쓰자. 계수 (4)의 (i)의 둘째 부분에 의해 $\hat{f}(k) = (A - iB)/2$이고 $\hat{f}(-k) = (A + iB)/2$이다. 실수 $t$에 대하여 [[cosine-and-sine|코사인과 사인]]의 (1)과 (3)에 의해 $\exp(ikt) = \cos(kt) + i\sin(kt)$이고 $\exp(-ikt) = \cos(kt) - i\sin(kt)$이다. $c_a = \cos(ka)$, $s_a = \sin(ka)$, $c_b = \cos(kb)$, $s_b = \sin(kb)$로 쓰면
$$
\begin{aligned}
&\exp(ika) - \exp(ikb) \\
&\quad = (c_a - c_b) + i(s_a - s_b), \\
&\exp(-ikb) - \exp(-ika) \\
&\quad = (c_b - c_a) + i(s_a - s_b)
\end{aligned}
$$
이다. $E_{-k} = \frac{i}{-k}(\exp(-ika) - \exp(-ikb)) = \frac{i}{k}(\exp(-ikb) - \exp(-ika))$이므로, 두 식을 넣어 곱을 풀고 정리하면
$$
\begin{aligned}
&\hat{f}(k)E_k + \hat{f}(-k)E_{-k} \\
&\quad = \frac{i}{2k}\Bigl((A - iB)(c_a - c_b) \\
&\qquad + i(A - iB)(s_a - s_b) \\
&\qquad + (A + iB)(c_b - c_a) \\
&\qquad + i(A + iB)(s_a - s_b)\Bigr) \\
&\quad = \frac{i}{2k}\bigl(-2iB(c_a - c_b) \\
&\qquad + 2iA(s_a - s_b)\bigr) \\
&\quad = \frac{1}{k}\bigl(B(c_a - c_b) \\
&\qquad - A(s_a - s_b)\bigr)
\end{aligned}
$$
이고, 이것은 $\frac{1}{k}\bigl(A(s_b - s_a) - B(c_b - c_a)\bigr)$와 같다. 둘째 등호에서 $(A - iB)$와 $(A + iB)$의 항을 더하면 $(c_a - c_b)$의 계수는 $(A - iB) - (A + iB) = -2iB$이고, $i(s_a - s_b)$의 계수는 $2A$이다. 셋째 등호는 $i \cdot i = -1$이다. 이 계산은 체 $\mathbb{C}$의 연산만 쓴다([[complex-field]]).
:::

## 예시와 반례

:::example[톱니 모양 함수 r 를 0 부터 b 까지 적분하기]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (4)의 톱니 모양 함수 $r$은 $-\pi < x < \pi$에서 $r(x) = x$이고, $a_k(r) = 0$, $b_k(r) = 2(-1)^{k+1}/k$입니다. $0 < b < \pi$이면 $[0, b]$에서 $r(x) = x$이므로 $\int_0^b r = b^2/2$입니다([[antiderivative-and-integral-of-power]]의 (3), [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)). (4)에서 $a = 0$으로 두면 $\cos 0 = 1$이므로 $k$번째 항은
$$
\begin{aligned}
&-\frac{b_k(r)}{k}\bigl(\cos(kb) - 1\bigr) \\
&\quad = \frac{2(-1)^{k+1}\bigl(1 - \cos(kb)\bigr)}{k^2}
\end{aligned}
$$
이고, (3)에 의해 이 항들의 $1$부터 $N$까지의 합이 $N \to \infty$에서 $b^2/2$로 갑니다. 예를 들어 $b = 1$이면 합은 $1/2$로 갑니다. 이 항목은 $r$의 푸리에 급수가 $b$에서 수렴하는지를 쓰지 않았습니다.
:::

:::counterexample[부분합은 0 에서 계단함수의 값으로 가지 않지만 적분은 간다]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수 $h$는 $h(0) = 1$인데 모든 $N$에서 $s_N(h; 0) = 0$입니다. 그래도 (3)은 $h$에 그대로 쓰입니다. $a = 0$, $b = \pi$이면, $[0, \pi]$에서 $h$는 $\pi$ 한 점을 빼고 값이 $1$이므로 $\int_0^{\pi} h = \pi$이고([[fourier-coefficients|푸리에 계수]]의 (7)의 (i)), (4)에서 $a_k(h) = 0$, $\cos(k\pi) = (-1)^k$이므로 $k$번째 항은 $b_k(h)(1 - (-1)^k)/k$, 곧 $k$가 홀수이면 $8/(\pi k^2)$이고 짝수이면 $0$입니다. 이 항들의 합이 $\pi$로 갑니다. 한 점에서의 수렴은 실패해도 적분의 수렴은 실패하지 않습니다. 그러니 (3)을 "부분합이 점마다 $f$로 간다"로 읽으면 안 됩니다.
:::

## 확인 질문

:::check[a = −π, b = π 이면 (3)은 무엇을 말하는가?]
$n \ne 0$이면 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (1)의 (iii)에 의해 $\exp(-in\pi) = \exp(in\pi)$이므로 $E_n = 0$이고, $E_0 = 2\pi$입니다. 그래서 모든 $N$에서 $\sum_{n=-N}^{N} \hat{f}(n)E_n = 2\pi\hat{f}(0)$이고, (3)은 $\int_{-\pi}^{\pi} f = 2\pi\hat{f}(0)$이라는 것, 곧 $\hat{f}(0)$의 정의와 같은 식이 됩니다.
:::

:::check[f 가 차수가 M 이하인 삼각다항식이면 (3)의 수열은 어떻게 되는가?]
[[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)의 마지막 문장에 의해 $N \ge M$이면 모든 실수 $x$에서 $s_N(f; x) = f(x)$이므로, (1)에 의해 $\sum_{n=-N}^{N} \hat{f}(n)E_n = \int_a^b s_N(f; x)\,dx = \int_a^b f$입니다. 이때 수열은 $M$번째 항부터 $\int_a^b f$와 같고, (3)의 $N_0$은 $\varepsilon$에 상관없이 $M$으로 잡을 수 있습니다.
:::
