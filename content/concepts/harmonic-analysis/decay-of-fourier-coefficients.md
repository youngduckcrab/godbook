---
title: 계수의 감소와 매끄러움
title_en: Decay of Fourier Coefficients and Smoothness
aliases: [푸리에 계수의 감소, 매끄러울수록 계수가 빨리 준다, k번 연속미분가능한 주기함수의 계수, 고계 도함수의 푸리에 계수, decay of Fourier coefficients, smoothness and decay of Fourier coefficients, Fourier coefficients of higher derivatives]
kind: theorem
field: harmonic-analysis
msc: ["42A16", "42A20"]
level: undergrad
summary: "k번 연속미분가능한 복소수값 함수와 그 고계 도함수를 실수부와 허수부로 정의한다. f 가 k번 연속미분가능한 2π-주기함수이면 f 의 k계 도함수의 n번째 푸리에 계수는 (in)^k f̂(n) 이어서, |n|^k f̂(n) 은 0 으로 가고 n^{2k}|f̂(n)|² 의 급수가 수렴하며 k − 1 계까지의 도함수의 푸리에 급수는 그 도함수로 고르게 수렴한다. 거꾸로 n^k(|c_n| + |c_{−n}|) 의 급수가 수렴하면 계수가 c_n 인 삼각급수의 극한은 k번 연속미분가능하고, 특히 |c_n| ≤ C/|n|^α (α > k + 1) 이면 그렇다."
requires: [mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, sequence, series-and-partial-sums, comparison-test, linearity-of-series, real-power, p-series, interval, real-valued-function, limit-of-a-function, continuous-function, derivative, continuously-differentiable, higher-derivative, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, addition-law-of-complex-exponential, derivative-of-complex-valued-function, periodic-function, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, integral-inner-product, bessel-inequality, fourier-coefficients-of-derivative, absolutely-convergent-trigonometric-series, absolutely-summable-coefficients-of-c1-function, termwise-differentiation-of-trigonometric-series, uniqueness-of-fourier-coefficients]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series, Example 11.8.3 뒤의 문단과 Proposition 11.8.4–11.8.5 뒤의 문단 (pp.195–196); 11.8.7소절 Exercises, Exercise 11.8.7 (p.206), Exercise 11.8.10, Exercise 11.8.11, Exercise 11.8.13 (p.207)"
    checked: original
    note: "Proposition 11.8.5 와 그 증명 뒤의 문단(p.196)은 'We can iterate this reasoning' 이라고 적은 뒤, 상수 C 와 α > k + 1 (k ∈ ℕ)이 있어 0 이 아닌 모든 정수 n 에서 |c_n| ≤ C/|n|^α 이면 푸리에 급수가 k번 연속미분가능한 함수로 수렴한다고 적고, 계수가 빨리 0 으로 갈수록 함수가 더 매끄럽다고 적는다. (6)이 이 진술이고, 이 항목은 가정을 n^k(|c_n| + |c_{−n}|) 의 급수의 수렴으로 넓힌 (5)를 k 에 대한 귀납과 삼각급수의 항별 미분 항목의 (2)로 증명한다. Example 11.8.3 뒤의 문단(p.195)은 불연속인 계단함수 h 의 계수는 대략 1/n 처럼, 연속인 g 의 계수는 대략 1/n² 처럼 0 으로 간다고 적고, p.196 의 문단은 함수의 매끄러움과 계수의 감소 사이의 관계가 이 예보다 더 복잡하다고 적는다. 같은 p.195 의 문단은 (−π, π] 에서 x 인 함수를 주기적으로 넓힌 것이 ±π 에서 불연속이라고 적는다. 예시 '$q$는 $2$번 연속미분가능하지 않다' 의 끝 문장의 톱니 모양 함수 r 은 ±π 에서의 값만 다른 같은 꼴의 함수이다. Exercise 11.8.7 (p.206)은 |a_n| ≤ C/n^α (α > 1)인 Σ a_n sin(nx) 가 연속이고, 미분방정식 y″ + 2y = g 의 형식적 해가 두 번 연속미분가능함을 보이게 한다. (5)와 (6)처럼 계수의 감소에서 미분가능한 횟수를 얻는 문제이다. Exercise 11.8.13 (p.207)은 연속인 2π-주기함수만으로는 계수가 0 으로 가는 빠르기에 아래 한계가 없음을 보이게 하고, Exercise 11.8.11 과 견주라고 적는다. Exercise 11.8.11(p.207)은 f(x) = f(0) + ∫_0^x g 인 2π-주기함수의 계수에 |c_n| ≤ C/|n| 인 C 가 있음을 보이게 한다. (2)의 마지막 부등식을 k = 1 로 둔 것은 g = f′ 이 연속인 경우의 이 어림이다. Exercise 11.8.10(p.207)은 Σ e^{−n} sin(nx) 가 무한 번 미분가능한 함수로 수렴함을 보이게 한다. 확인 질문 '계수가 $1/n^4$인 삼각급수의 극한은 몇 번 연속미분가능하다고 할 수 있는가?' 는 계수의 감소에서 미분가능한 횟수를 읽는다는 점에서 이 연습문제와 같은 발상이다. 출처의 Definition 8.6.1(p.60)은 ℝⁿ 의 열린집합 U 위의 실숫값 함수 f 가 k번 연속미분가능하다는 것을 k 계까지의 모든 편도함수가 있고 연속인 것으로 정의한다. 이 항목은 ℝ 위의 복소수값 함수에 대해 실수부와 허수부의 고계 도함수로 정의한다."
  - ref: lebl-diffyqs
    loc: "4.3절 More on the Fourier series, 4.3.4소절 Rates of convergence and smoothness, Example 4.3.6 과 그 뒤의 문단 (pp.212–214), 4.3.5소절 Exercises, Exercise 4.3.6, Exercise 4.3.7 (p.215); 4.2절 The trigonometric series, 4.2.4소절 Exercises, Exercise 4.2.8 (p.206); 4.4절 Sine and cosine series, 4.4.2소절 Sine and cosine series, Example 4.4.2 (p.221)"
    checked: original
    note: "4.3.4소절(pp.212–214)은 한 번 미분가능하고 두 번은 아닌 2-주기 함수 Example 4.3.6 의 사인 계수 b_n 이 n 이 홀수이면 8/(π³n³), 짝수이면 0 이라고 적어 1/n³ 처럼 0 으로 간다고 한 뒤, 조각마다 다항식으로 만든 함수에 대해 한 번 미분가능하고 두 번은 아니면 계수가 대략 1/n³ 처럼, 연속이지만 미분가능하지 않으면 1/n² 처럼, 불연속점이 있으면 대략 1/n 처럼 0 으로 간다고 적고, 미분가능한 횟수가 많을수록 계수가 빨리 0 으로 간다고 적는다. 거꾸로 계수가 1/n² 처럼(또는 더 빨리) 0 으로 가면 연속함수를, 1/n³ 처럼 가면 어디서나 미분가능한 함수를 얻는다고 적는다. 그 근거로 Σ sin(nt)/n³ 을 항별로 미분하면 계수가 1/n² 처럼 주는 Σ cos(nt)/n² 이 되어 연속함수이고, 그것은 꺾인 점이 있다고 적는다. (3)과 (5), (6)이 이 두 방향을 k번 연속미분가능으로 진술한 것이다. 확인 질문 '계수가 $1/n^4$인 삼각급수의 극한은 몇 번 연속미분가능하다고 할 수 있는가?' 는 계수가 1/n^4 인 급수에 같은 항별 미분을 되풀이하는 것이다. 반례 '(6)에서 $\\alpha = k + 1$인 $q$' 의 q 는 출처가 말하는 '연속이지만 미분가능하지 않으면 계수가 1/n² 처럼 0 으로 간다'의 한 예이다. Exercise 4.2.8 (p.206)은 [−π, π] 에서 t² 인 함수를 주기적으로 넓혀 푸리에 급수를 구하게 하고, Example 4.4.2 (p.221)는 [0, π] 위의 t² 의 짝인 주기적 연장(곧 q 와 같은 함수)의 계수 a_n = 4(−1)^n/n² 을 구한 뒤, 계수가 1/n² 처럼 주므로 뛰는 점이 없고 도함수가 1/n 처럼 주는 사인 급수라 꺾인 점이 있다고 적는다. 그 반례가 q 의 π 에서의 미분불가능을 보이는 것과 같은 대상, 같은 결론이다. Exercise 4.3.6 (p.215)은 Σ cos(nt)/n³ 이 연속이고 어디서나 미분가능한지 묻는다. 확인 질문 '계수가 $1/n^4$인 삼각급수의 극한은 몇 번 연속미분가능하다고 할 수 있는가?' 와 같은 발상이다. Exercise 4.3.7 (p.215)은 Σ (−1)^n sin(nt)/n 이 어디서나 미분가능한지 묻는데, 이 급수는 톱니 모양 함수의 급수의 −1/2 배이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 |x| 를 어림하는 점화식의 오차 등식 d_{n+1} = d_n(1 − |x| + d_n/2) 와 어림 2/n 을 다시 유도해 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$, $a + bi$ 꼴과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 정수 지수의 거듭제곱 $(in)^k$는 [[power-of-a-complex-number]]의 것이다. 복소 지수함수 $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 것이다. 실함수의 연속함수는 [[continuous-function]], 실함수의 $k$번 미분가능과 $k$계 도함수 $u^{(k)}$는 [[higher-derivative|고계 도함수]]에서 구간을 $\mathbb{R}$로 둔 것이다. 함수 $\mathbb{R} \to \mathbb{C}$의 미분가능, 도함수 $f'$, 연속미분가능과 연속은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]에서 구간을 $\mathbb{R}$로 둔 것이다. $2\pi$-주기는 [[periodic-function|주기함수]]의 것이고, 적분가능한 $2\pi$-주기함수와 푸리에 계수 $\hat{f}(n)$은 [[fourier-coefficients|푸리에 계수]], L² 반노름 $\|f\|_2$는 [[integral-inner-product|적분 내적]]의 것이다. 정수로 번호가 붙은 복소수열, 삼각급수, 그 수렴과 고른 수렴, $\lim_{N \to \infty} \sum_{n=-N}^{N}$, 푸리에 급수와 부분합 $s_N(f; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이고, 실수열의 급수와 그 수렴, 합 $\sum_{m=1}^{\infty}$는 [[series-and-partial-sums]]의 것이다. 양수 밑의 실수 거듭제곱 $m^\alpha$는 [[real-power]]의 것이다. 함수를 식으로 적을 때처럼 $f^{(k)}$의 $n$번째 푸리에 계수를 $\widehat{f^{(k)}}(n)$으로 쓴다.

**$k$번 연속미분가능.** $f : \mathbb{R} \to \mathbb{C}$를 함수라 하고 $u = \operatorname{Re} f$, $v = \operatorname{Im} f : \mathbb{R} \to \mathbb{R}$라 하자. 자연수 $k$에 대하여 $f$가 **$k$번 연속미분가능하다**($k$ times continuously differentiable)는 것은 정확히 $u$와 $v$가 둘 다 $k$번 미분가능하고 $u^{(k)}$와 $v^{(k)}$가 둘 다 연속함수일 때이다. 이때 $0 \le j \le k$인 정수 $j$에 대하여, 실수 $x$에서의 값이
$$
f^{(j)}(x) = u^{(j)}(x) + v^{(j)}(x)\, i
$$
인 함수 $f^{(j)} : \mathbb{R} \to \mathbb{C}$를 $f$의 **$j$계 도함수**라 한다. 곧 $\operatorname{Re} f^{(j)} = u^{(j)}$이고 $\operatorname{Im} f^{(j)} = v^{(j)}$이다. 기호 $f^{(j)}$는 $f$가 $k$번 연속미분가능하고 $j \le k$일 때만 쓰고, 값이 복소수인 함수에서는 이 항목의 뜻이다. 이 말은 함수 $\mathbb{R} \to \mathbb{C}$에 대한 것이고, 다변수 해석학 강의에서 $\mathbb{R}^n$의 열린집합 위의 사상에 대해 정한 같은 이름과는 정의역과 공역이 다르다.

다음이 성립한다. 아래에서 $k$는 자연수, $n$은 정수, $N$은 $0$ 이상인 정수이다.

1. (정의의 꼴) $f : \mathbb{R} \to \mathbb{C}$를 함수라 하자.
   - (i) $f$가 $1$번 연속미분가능한 것은 정확히 $f$가 연속미분가능할 때이고, 이때 $f^{(0)} = f$, $f^{(1)} = f'$이다.
   - (ii) $f$가 $k + 1$번 연속미분가능한 것은 정확히 $f$가 연속미분가능하고 $f'$이 $k$번 연속미분가능할 때이다. 이때 $0 \le j \le k$인 모든 정수 $j$에서 $(f')^{(j)} = f^{(j+1)}$이다.
   - (iii) $f$가 $k$번 연속미분가능하면, $0 \le j \le k - 1$인 모든 정수 $j$에서 $f^{(j)}$는 연속미분가능하고 $(f^{(j)})' = f^{(j+1)}$이다. $0 \le j \le k$인 모든 정수 $j$에서 $f^{(j)}$는 연속이고, $1 \le j \le k$인 모든 정수 $j$에서 $f$는 $j$번 연속미분가능하며 그 $j$계 도함수는 위의 $f^{(j)}$이다. 특히 $f^{(0)} = f$이다.
   - (iv) (실숫값) $w : \mathbb{R} \to \mathbb{R}$가 실함수이면, $\iota \circ w$가 $k$번 연속미분가능한 것은 정확히 $w$가 $k$번 미분가능하고 $w^{(k)}$가 연속함수일 때이고, 이때 $0 \le j \le k$인 모든 정수 $j$에서 $(\iota \circ w)^{(j)} = \iota \circ w^{(j)}$이다.
2. (고계 도함수의 계수) $f : \mathbb{R} \to \mathbb{C}$가 $k$번 연속미분가능하고 $2\pi$-주기라 하자. $0 \le j \le k$인 모든 정수 $j$에서 $f^{(j)}$는 연속이고 $2\pi$-주기이며, 따라서 적분가능한 $2\pi$-주기함수이고
   $$
   \widehat{f^{(j)}}(n) = (in)^j\, \hat{f}(n)
   $$
   이다. $n \ne 0$이면 $(in)^k \ne 0$이고 $\hat{f}(n) = \widehat{f^{(k)}}(n)\bigl((in)^k\bigr)^{-1}$, $|\hat{f}(n)|\,|n|^k = |\widehat{f^{(k)}}(n)|$이다. 또 모든 실수 $x$에서 $|f^{(k)}(x)| \le B$인 실수 $B$가 있고, 그런 $B$에 대하여 $n \ne 0$이면 $|\hat{f}(n)|\,|n|^k \le B$이다.
3. (계수의 감소) $f : \mathbb{R} \to \mathbb{C}$가 $k$번 연속미분가능하고 $2\pi$-주기라 하자.
   - (i) 자연수 $m$에서의 값이 $m^{2k}\bigl(|\hat{f}(m)|^2 + |\hat{f}(-m)|^2\bigr)$인 실수열의 급수는 수렴하고
     $$
     \begin{aligned}
     &\sum_{m=1}^{\infty} m^{2k}\bigl(|\hat{f}(m)|^2 \\
     &\qquad + |\hat{f}(-m)|^2\bigr) \\
     &\quad \le \|f^{(k)}\|_2^2
     \end{aligned}
     $$
     이다.
   - (ii) 모든 양의 실수 $\varepsilon$에 대하여 자연수 $K$가 있어 $|n| \ge K$인 모든 정수 $n$에서 $|n|^k\,|\hat{f}(n)| < \varepsilon$이다.
   - (iii) 자연수 $m$에서의 값이 $m^{k-1}\bigl(|\hat{f}(m)| + |\hat{f}(-m)|\bigr)$인 실수열의 급수는 수렴한다.
4. (도함수의 푸리에 급수) $f : \mathbb{R} \to \mathbb{C}$가 $k$번 연속미분가능하고 $2\pi$-주기이며 $0 \le j \le k - 1$이라 하자. 모든 실수 $x$에서
   $$
   \begin{aligned}
   &s_N(f^{(j)}; x) \\
   &\quad = \sum_{n=-N}^{N} (in)^j\, \hat{f}(n) \exp(inx)
   \end{aligned}
   $$
   이고, $f^{(j)}$의 푸리에 급수는 $\mathbb{R}$ 위에서 $f^{(j)}$로 고르게 수렴한다. 특히 $f$의 푸리에 급수는 $\mathbb{R}$ 위에서 $f$로 고르게 수렴한다.
5. (계수에서 매끄러움으로) $(c_n)_{n \in \mathbb{Z}}$를 정수로 번호가 붙은 복소수열이라 하고, 자연수 $m$에서의 값이 $m^k\bigl(|c_m| + |c_{-m}|\bigr)$인 실수열의 급수가 수렴한다고 하자.
   - (i) 자연수 $m$에서의 값이 $|c_m| + |c_{-m}|$인 실수열의 급수는 수렴한다. 따라서 $(c_n)$은 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (1)–(4)의 가정을 만족한다. 그 항목의 (1)의 극한을 $g$라 하자. 곧 모든 실수 $x$에서 $g(x) = \lim_{N \to \infty} \sum_{n=-N}^{N} c_n \exp(inx)$이다.
   - (ii) $g$는 $k$번 연속미분가능하고 $2\pi$-주기이다. $0 \le j \le k$인 모든 정수 $j$에서, 정수 $n$에서의 값이 $(in)^j c_n$인 정수로 번호가 붙은 복소수열의 삼각급수는 $\mathbb{R}$ 위에서 $g^{(j)}$로 고르게 수렴하고, 모든 정수 $n$에서 $\widehat{g^{(j)}}(n) = (in)^j c_n$이다. 곧 모든 실수 $x$에서
     $$
     \begin{aligned}
     &g^{(j)}(x) = \lim_{N \to \infty} \\
     &\quad \sum_{n=-N}^{N} (in)^j c_n \exp(inx)
     \end{aligned}
     $$
     이다.
6. (거듭제곱으로 누르기) $(c_n)_{n \in \mathbb{Z}}$가 정수로 번호가 붙은 복소수열이고, 실수 $C$와 $\alpha > k + 1$인 실수 $\alpha$가 있어 $0$이 아닌 모든 정수 $n$에서 $|c_n| \le C/|n|^\alpha$이면, 자연수 $m$에서
   $$
   m^k\bigl(|c_m| + |c_{-m}|\bigr) \le 2C/m^{\alpha - k}
   $$
   이고 (5)의 가정이 성립한다. 따라서 (5)의 $g$는 $k$번 연속미분가능하다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are as in the complex number entry; the field operations of $\mathbb{C}$, the map $\iota$, the form $a + bi$, and the convention for using real numbers as complex numbers are as in the complex field entry; the modulus is as in its entry, and integer powers $(in)^k$ are as in the entry on powers of a complex number. The complex exponential $\exp$ is as in the addition law entry. Continuous real functions are as in the continuous function entry, and $k$ times differentiable real functions and their $k$th derivatives $u^{(k)}$ are as in the higher derivative entry with the interval taken to be $\mathbb{R}$. Differentiability, the derivative $f'$, continuous differentiability, and continuity of functions $\mathbb{R} \to \mathbb{C}$ are as in the entry on differentiation of complex-valued functions of a real variable, with the interval taken to be $\mathbb{R}$. $2\pi$-periodicity is as in the periodic function entry; integrable $2\pi$-periodic functions and Fourier coefficients $\hat{f}(n)$ are as in the Fourier coefficient entry, and the $L^2$ seminorm $\|f\|_2$ is as in the integral inner product entry. Integer-indexed complex sequences, trigonometric series, their convergence and uniform convergence, $\lim_{N \to \infty} \sum_{n=-N}^{N}$, Fourier series, and partial sums $s_N(f; x)$ are as in the entry on partial sums of Fourier series; series of real sequences, their convergence, and the sum $\sum_{m=1}^{\infty}$ are as in the series entry. Real powers $m^\alpha$ with positive base are as in the real power entry. As when a function is given by a formula, we write $\widehat{f^{(k)}}(n)$ for the $n$th Fourier coefficient of $f^{(k)}$.

**$k$ times continuously differentiable.** Let $f : \mathbb{R} \to \mathbb{C}$ be a function and let $u = \operatorname{Re} f$, $v = \operatorname{Im} f : \mathbb{R} \to \mathbb{R}$. For a natural number $k$, $f$ is **$k$ times continuously differentiable** exactly when $u$ and $v$ are both $k$ times differentiable and $u^{(k)}$ and $v^{(k)}$ are both continuous functions. In that case, for an integer $j$ with $0 \le j \le k$, the function $f^{(j)} : \mathbb{R} \to \mathbb{C}$ whose value at a real number $x$ is
$$
f^{(j)}(x) = u^{(j)}(x) + v^{(j)}(x)\, i
$$
is called the **$j$th derivative** of $f$. That is, $\operatorname{Re} f^{(j)} = u^{(j)}$ and $\operatorname{Im} f^{(j)} = v^{(j)}$. The symbol $f^{(j)}$ is used only when $f$ is $k$ times continuously differentiable and $j \le k$, and for complex-valued functions it has the meaning given here. This notion is for functions $\mathbb{R} \to \mathbb{C}$; the notion of the same name for maps on open subsets of $\mathbb{R}^n$ in the multivariable analysis course has a different domain and codomain.

The following hold. Below, $k$ is a natural number, $n$ is an integer, and $N$ is an integer with $N \ge 0$.

1. (Form of the definition) Let $f : \mathbb{R} \to \mathbb{C}$ be a function.
   - (i) $f$ is $1$ time continuously differentiable exactly when $f$ is continuously differentiable, and then $f^{(0)} = f$ and $f^{(1)} = f'$.
   - (ii) $f$ is $k + 1$ times continuously differentiable exactly when $f$ is continuously differentiable and $f'$ is $k$ times continuously differentiable. In that case $(f')^{(j)} = f^{(j+1)}$ for every integer $j$ with $0 \le j \le k$.
   - (iii) If $f$ is $k$ times continuously differentiable, then for every integer $j$ with $0 \le j \le k - 1$ the function $f^{(j)}$ is continuously differentiable and $(f^{(j)})' = f^{(j+1)}$. For every integer $j$ with $0 \le j \le k$ the function $f^{(j)}$ is continuous, and for every integer $j$ with $1 \le j \le k$ the function $f$ is $j$ times continuously differentiable and its $j$th derivative is the $f^{(j)}$ above. In particular $f^{(0)} = f$.
   - (iv) (Real-valued) If $w : \mathbb{R} \to \mathbb{R}$ is a real function, then $\iota \circ w$ is $k$ times continuously differentiable exactly when $w$ is $k$ times differentiable and $w^{(k)}$ is a continuous function, and then $(\iota \circ w)^{(j)} = \iota \circ w^{(j)}$ for every integer $j$ with $0 \le j \le k$.
2. (Coefficients of higher derivatives) Let $f : \mathbb{R} \to \mathbb{C}$ be $k$ times continuously differentiable and $2\pi$-periodic. For every integer $j$ with $0 \le j \le k$, the function $f^{(j)}$ is continuous and $2\pi$-periodic, hence an integrable $2\pi$-periodic function, and
   $$
   \widehat{f^{(j)}}(n) = (in)^j\, \hat{f}(n).
   $$
   If $n \ne 0$, then $(in)^k \ne 0$, $\hat{f}(n) = \widehat{f^{(k)}}(n)\bigl((in)^k\bigr)^{-1}$, and $|\hat{f}(n)|\,|n|^k = |\widehat{f^{(k)}}(n)|$. Moreover there is a real number $B$ with $|f^{(k)}(x)| \le B$ for all real $x$, and for every such $B$ we have $|\hat{f}(n)|\,|n|^k \le B$ whenever $n \ne 0$.
3. (Decay of the coefficients) Let $f : \mathbb{R} \to \mathbb{C}$ be $k$ times continuously differentiable and $2\pi$-periodic.
   - (i) The series of the real sequence whose value at a natural number $m$ is $m^{2k}\bigl(|\hat{f}(m)|^2 + |\hat{f}(-m)|^2\bigr)$ converges, and
     $$
     \begin{aligned}
     &\sum_{m=1}^{\infty} m^{2k}\bigl(|\hat{f}(m)|^2 \\
     &\qquad + |\hat{f}(-m)|^2\bigr) \\
     &\quad \le \|f^{(k)}\|_2^2.
     \end{aligned}
     $$
   - (ii) For every positive real $\varepsilon$ there is a natural number $K$ such that $|n|^k\,|\hat{f}(n)| < \varepsilon$ for every integer $n$ with $|n| \ge K$.
   - (iii) The series of the real sequence whose value at a natural number $m$ is $m^{k-1}\bigl(|\hat{f}(m)| + |\hat{f}(-m)|\bigr)$ converges.
4. (Fourier series of the derivatives) Let $f : \mathbb{R} \to \mathbb{C}$ be $k$ times continuously differentiable and $2\pi$-periodic, and let $0 \le j \le k - 1$. For every real $x$,
   $$
   \begin{aligned}
   &s_N(f^{(j)}; x) \\
   &\quad = \sum_{n=-N}^{N} (in)^j\, \hat{f}(n) \exp(inx),
   \end{aligned}
   $$
   and the Fourier series of $f^{(j)}$ converges uniformly to $f^{(j)}$ on $\mathbb{R}$. In particular the Fourier series of $f$ converges uniformly to $f$ on $\mathbb{R}$.
5. (From coefficients to smoothness) Let $(c_n)_{n \in \mathbb{Z}}$ be an integer-indexed complex sequence, and suppose the series of the real sequence whose value at a natural number $m$ is $m^k\bigl(|c_m| + |c_{-m}|\bigr)$ converges.
   - (i) The series of the real sequence whose value at a natural number $m$ is $|c_m| + |c_{-m}|$ converges. Hence $(c_n)$ satisfies the hypotheses of (1)–(4) of the entry on absolutely convergent trigonometric series. Let $g$ be the limit in (1) of that entry; that is, $g(x) = \lim_{N \to \infty} \sum_{n=-N}^{N} c_n \exp(inx)$ for every real $x$.
   - (ii) $g$ is $k$ times continuously differentiable and $2\pi$-periodic. For every integer $j$ with $0 \le j \le k$, the trigonometric series of the integer-indexed complex sequence whose value at an integer $n$ is $(in)^j c_n$ converges uniformly to $g^{(j)}$ on $\mathbb{R}$, and $\widehat{g^{(j)}}(n) = (in)^j c_n$ for every integer $n$. That is, for every real $x$,
     $$
     \begin{aligned}
     &g^{(j)}(x) = \lim_{N \to \infty} \\
     &\quad \sum_{n=-N}^{N} (in)^j c_n \exp(inx).
     \end{aligned}
     $$
6. (Domination by powers) If $(c_n)_{n \in \mathbb{Z}}$ is an integer-indexed complex sequence and there are a real number $C$ and a real number $\alpha$ with $\alpha > k + 1$ such that $|c_n| \le C/|n|^\alpha$ for every nonzero integer $n$, then for every natural number $m$
   $$
   m^k\bigl(|c_m| + |c_{-m}|\bigr) \le 2C/m^{\alpha - k},
   $$
   and the hypothesis of (5) holds. Hence the $g$ of (5) is $k$ times continuously differentiable.
:::

## 직관

함수를 한 번 미분할 때마다 $n$번째 푸리에 계수에 $in$이 곱해집니다([[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]). 그래서 $k$번 미분한 함수가 여전히 적분가능한 주기함수라면, 그 계수 $(in)^k \hat{f}(n)$도 [[bessel-inequality|베셀 부등식]]에 따라 $0$으로 가야 하고, 그것은 $\hat{f}(n)$ 자신이 $|n|^k$보다 빨리 작아진다는 뜻입니다. 매끄러울수록 계수가 빨리 줄어든다는 것이 (2)와 (3)입니다.

거꾸로 계수가 빨리 줄면 삼각급수를 항별로 미분해도 급수가 여전히 절대수렴합니다. [[termwise-differentiation-of-trigonometric-series|삼각급수의 항별 미분]]은 한 번 미분할 수 있게 해 주고, 계수에 붙은 $n^k$의 여유만큼 그것을 되풀이하는 것이 (5)입니다. 두 방향은 꼭 맞지는 않습니다. (3)은 $|n|^k \hat{f}(n) \to 0$을 주지만 (5)는 $n^k$를 곱한 계수의 급수가 수렴하기를 요구하고, 아래 반례에서 보듯 계수가 $1/n^2$처럼 주는 것만으로는 한 번 연속미분가능하다고 할 수 없습니다.

복소수값 함수의 $k$계 도함수는 실수부와 허수부를 따로 $k$번 미분해 다시 합친 것입니다. 실함수의 고계 도함수가 이미 있으므로 그것을 실수부와 허수부에 쓴 것입니다. (1)은 이 정의가 "연속미분가능한 함수의 도함수가 다시 연속미분가능한 것"을 되풀이한 것과 같다는 것을 말합니다.

## 증명

:::idea
(1)은 [[higher-derivative|고계 도함수]]의 번호들을 실수부와 허수부에 쓴 것입니다. (2)는 [[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]의 (2)를 $j$에 대한 귀납으로 되풀이하고, (3)은 $f^{(k)}$와 $f^{(k-1)}$에 베셀 부등식과 계수의 절대수렴을 씁니다. (5)는 $k$에 대한 귀납으로 삼각급수의 항별 미분을 되풀이합니다.
:::

:::hint
$f^{(k)}$는 연속인 $2\pi$-주기함수이므로 베셀 부등식을 쓸 수 있습니다. 그 계수의 절댓값은 $|n|^k |\hat{f}(n)|$입니다.
:::

:::hint
(5)의 귀납 단계에서는 계수가 $in\,c_n$인 열이 $k$에 대한 가정을 만족한다는 것을 보이고, (1)의 (ii)로 $g$의 도함수에 대한 결론을 $g$로 옮깁니다.
:::

:::proof
[[higher-derivative|고계 도함수]]를 줄여 "고계", [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]을 "미분", [[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]를 "도함수 계수", [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]를 "절대", [[termwise-differentiation-of-trigonometric-series|삼각급수의 항별 미분]]을 "항별"이라 부른다. 고계의 번호는 구간을 $\mathbb{R}$로 두고 쓴다.

**증명 없이 쓰는 성질을 위한 계산.** 정수 $n$과 $0$ 이상인 정수 $j$에 대하여 $|(in)^j| = |n|^j$이다. [[modulus-of-complex-number]]의 (1)에 의해 $|i|^2 = 0^2 + 1^2 = 1$이고 $|i| \ge 0$이므로 [[power-of-a-real-number]]의 (6)의 (iii)을 $|i|$와 $1$에 쓰면 $|i| = 1$이다. 같은 항목의 (3)과 (5)에 의해 $|in| = |i|\,|n| = |n|$이고, [[power-of-a-complex-number]]의 (4)에 의해 $|(in)^j| = |in|^j = |n|^j$이다. 또 같은 항목의 (1)에 의해 $(in)^0 = 1$이고 $(in)^{j+1} = in\,(in)^j$이다.

**1의 증명.** $u = \operatorname{Re} f$, $v = \operatorname{Im} f$로 둔다. 모든 실수 $x$에서 [[complex-field]]의 (4)에 의해 $f(x) = u(x) + v(x)\,i$이고, 고계의 (1)에 의해 $u^{(0)} = u$, $v^{(0)} = v$이므로 $f$가 $k$번 연속미분가능하면 $f^{(0)} = f$이다. 또 같은 (4)에 의해 정의의 $f^{(j)}$는 $\operatorname{Re} f^{(j)} = u^{(j)}$, $\operatorname{Im} f^{(j)} = v^{(j)}$인 함수이다.

(i) 고계의 (1)에 의해 $u$가 $1$번 미분가능한 것은 정확히 $u$가 미분가능한 함수일 때이고 그때 $u^{(1)} = u'$이다. 따라서 $u$가 $1$번 미분가능하고 $u^{(1)}$이 연속함수인 것은 정확히 $u$가 미분가능한 함수이고 $u'$이 연속함수일 때, 곧 [[continuously-differentiable]]의 정의에 의해 $u$가 연속미분가능할 때이다. $v$도 같다. 미분의 정의에 의해 $f$가 연속미분가능한 것은 정확히 $u$와 $v$가 연속미분가능할 때이므로 첫 문장이 성립한다. 이때 미분의 정의에 의해 모든 실수 $x$에서 $f'(x) = u'(x) + v'(x)\,i = u^{(1)}(x) + v^{(1)}(x)\,i = f^{(1)}(x)$이다.

(ii) $f$가 $k + 1$번 연속미분가능하다고 하자. $k + 1 \ge 2$이므로 고계의 (2)에 의해 $u$는 $1$번 미분가능하고, (1)에 의해 미분가능한 함수이며 $u^{(1)} = u'$이다. 고계의 (7)을 $n = k + 1$, $k = 1 \le (k + 1) - 1$에 쓰면 $u^{(1)}$은 연속함수이므로 $u$는 연속미분가능하다. 고계의 (4)를 $n = k$에 쓰면 $u'$은 $k$번 미분가능하고 $0 \le j \le k$에서 $(u')^{(j)} = u^{(j+1)}$이며, 특히 $(u')^{(k)} = u^{(k+1)}$은 연속함수이다. $v$도 같다. 미분의 정의에 의해 $f$는 연속미분가능하고 $\operatorname{Re} f' = u'$, $\operatorname{Im} f' = v'$이므로, $f'$은 $k$번 연속미분가능하고 모든 $x$에서 $(f')^{(j)}(x) = u^{(j+1)}(x) + v^{(j+1)}(x)\,i = f^{(j+1)}(x)$이다.

거꾸로 $f$가 연속미분가능하고 $f'$이 $k$번 연속미분가능하다고 하자. 미분의 정의에 의해 $u$, $v$는 연속미분가능하고, 특히 미분가능한 함수이며 $\operatorname{Re} f' = u'$, $\operatorname{Im} f' = v'$이다. 가정에 의해 $u'$은 $k$번 미분가능하고 $(u')^{(k)}$는 연속함수이다. 고계의 (4)를 $n = k$에 쓰면 $u$는 $k + 1$번 미분가능하고 $u^{(k+1)} = (u')^{(k)}$이므로 $u^{(k+1)}$은 연속함수이다. $v$도 같으므로 $f$는 $k + 1$번 연속미분가능하다.

(iii) $0 \le j \le k - 1$이라 하자. $j + 1 \le k$이므로 고계의 (2)에 의해 $u$는 $j + 1$번 미분가능하고, (1)에 의해 $u^{(j)}$는 미분가능한 함수이며 $(u^{(j)})' = u^{(j+1)}$이다. $u^{(j+1)}$은 $j + 1 \le k - 1$이면 고계의 (7)에 의해, $j + 1 = k$이면 가정에 의해 연속함수이다. 따라서 $u^{(j)}$는 연속미분가능하다. $v$도 같다. $\operatorname{Re} f^{(j)} = u^{(j)}$, $\operatorname{Im} f^{(j)} = v^{(j)}$이므로 미분의 정의에 의해 $f^{(j)}$는 연속미분가능하고, 모든 $x$에서 $(f^{(j)})'(x) = u^{(j+1)}(x) + v^{(j+1)}(x)\,i = f^{(j+1)}(x)$이다. 미분의 (1)에 의해 $0 \le j \le k - 1$에서 $f^{(j)}$는 연속이고, $f^{(k)} = (f^{(k-1)})'$은 연속미분가능한 함수의 도함수이므로 같은 (1)에 의해 연속이다. 끝으로 $1 \le j \le k$이면 고계의 (2)에 의해 $u$, $v$는 $j$번 미분가능하고, 위에서 본 대로 $u^{(j)}$, $v^{(j)}$는 연속함수이다($j \le k - 1$이면 연속미분가능하므로 [[continuously-differentiable]]의 (1)에 의해, $j = k$이면 가정에 의해). 따라서 $f$는 $j$번 연속미분가능하고, 그 $j$계 도함수의 정의는 위의 $f^{(j)}$와 같은 식이다.

(iv) [[complex-field]]의 (2)와 (4)에 의해 $\operatorname{Re}(\iota \circ w) = w$이고 $\operatorname{Im}(\iota \circ w)$는 값이 $0$인 상수함수 $o$이다. 고계의 (8)을 $a = 0$, $m = 0$, $c_0 = 0$에 쓰면 $h(x) = 0$인 함수 $h = o$는 무한 번 미분가능하고, 그 (i)과 (ii)에 의해 $0$ 이상인 모든 정수 $\ell$에서 $o^{(\ell)} = o$이며, $o$는 상수함수이므로 연속함수이다([[continuous-function]]). 따라서 $\iota \circ w$가 $k$번 연속미분가능한 것은 정확히 $w$가 $k$번 미분가능하고 $w^{(k)}$가 연속함수일 때이다. 이때 모든 $x$에서 $(\iota \circ w)^{(j)}(x) = w^{(j)}(x) + 0\,i = \iota(w^{(j)}(x))$이다([[complex-field]]의 (4)).

**2의 증명.** $0 \le j \le k$인 $j$에 대하여 "$f^{(j)}$는 연속이고 $2\pi$-주기이며 적분가능한 $2\pi$-주기함수이고, 모든 정수 $n$에서 $\widehat{f^{(j)}}(n) = (in)^j \hat{f}(n)$이다"를 $j$에 대한 귀납법([[mathematical-induction]]을 $j + 1$에 쓴다)으로 보인다. $j = 0$이면 (1)의 (iii)에 의해 $f^{(0)} = f$는 연속미분가능하고 가정에 의해 $2\pi$-주기이므로 도함수 계수의 (1)에 의해 연속인 적분가능한 $2\pi$-주기함수이고, $(in)^0 = 1$이므로 등식이 성립한다. $j \le k - 1$에서 성립한다고 하자. (1)의 (iii)에 의해 $f^{(j)}$는 연속미분가능하고 $(f^{(j)})' = f^{(j+1)}$이며, 귀납 가정에 의해 $2\pi$-주기이다. 도함수 계수의 (1)과 (2)를 $f^{(j)}$에 쓰면 $f^{(j+1)}$은 연속이고 $2\pi$-주기인 적분가능한 $2\pi$-주기함수이고
$$
\begin{aligned}
\widehat{f^{(j+1)}}(n) &= in\,\widehat{f^{(j)}}(n) \\
&= in\,(in)^j \hat{f}(n) \\
&= (in)^{j+1} \hat{f}(n)
\end{aligned}
$$
이다. 따라서 $0 \le j \le k$ 모두에서 성립한다.

$n \ne 0$이라 하자. [[modulus-of-complex-number]]의 (1)과 맨 앞의 계산에 의해 $|(in)^k| = |n|^k > 0$이므로 $(in)^k \ne 0$이고, 앞의 등식에 그 역수를 곱하면 $\hat{f}(n) = \widehat{f^{(k)}}(n)\bigl((in)^k\bigr)^{-1}$이다. 같은 항목의 (3)에 의해 $|\widehat{f^{(k)}}(n)| = |(in)^k|\,|\hat{f}(n)| = |n|^k |\hat{f}(n)|$이다. $f^{(k)}$는 적분가능한 $2\pi$-주기함수이므로 [[fourier-coefficients|푸리에 계수]]의 정의 문단에 의해 모든 실수 $x$에서 $|f^{(k)}(x)| \le B$인 실수 $B$가 있고, 그런 $B$에 대하여 그 항목의 (5)에 의해 $|\widehat{f^{(k)}}(n)| \le B$이므로 $|\hat{f}(n)|\,|n|^k \le B$이다.

**3의 증명.** $F = f^{(k)}$로 둔다. (2)에 의해 $F$는 적분가능한 $2\pi$-주기함수이고 $\hat{F}(n) = (in)^k \hat{f}(n)$이다.

(i) $k \ge 1$이므로 [[power-of-a-complex-number]]의 (3)의 (i)에 의해 $\hat{F}(0) = 0^k \hat{f}(0) = 0$이다. 자연수 $m$에서 맨 앞의 계산과 [[power-of-a-real-number]]의 (2)의 (ii), (iii)에 의해 $|\hat{F}(\pm m)|^2 = \bigl(m^k |\hat{f}(\pm m)|\bigr)^2 = m^{2k} |\hat{f}(\pm m)|^2$이다($|{\pm m}| = m$). 따라서 자연수 $m$에서의 값이 $|\hat{F}(m)|^2 + |\hat{F}(-m)|^2$인 수열은 진술의 수열과 같고, [[bessel-inequality|베셀 부등식]]의 (2)를 $F$에 쓰면 그 급수는 수렴하고 $|\hat{F}(0)|^2 + \sum_{m=1}^{\infty} (\cdots) \le \|F\|_2^2$이다. $|\hat{F}(0)|^2 = 0$이므로 진술의 부등식이 성립한다.

(ii) 양의 실수 $\varepsilon$에 대하여 [[bessel-inequality|베셀 부등식]]의 (3)을 $F$에 쓰면 자연수 $K$가 있어 $|n| \ge K$인 모든 정수 $n$에서 $|\hat{F}(n)| < \varepsilon$이다. 이런 $n$은 $|n| \ge 1$이라 $0$이 아니므로 (2)에 의해 $|\hat{F}(n)| = |n|^k |\hat{f}(n)|$이다.

(iii) $G = f^{(k-1)}$로 둔다. (1)의 (iii)에 의해 $G$는 연속미분가능하고 (2)에 의해 $2\pi$-주기이며 $\hat{G}(n) = (in)^{k-1}\hat{f}(n)$이다. [[absolutely-summable-coefficients-of-c1-function|연속미분가능한 주기함수의 계수의 절대수렴]]의 (1)을 $G$에 쓰면 자연수 $m$에서의 값이 $|\hat{G}(m)| + |\hat{G}(-m)|$인 수열의 급수가 수렴하고, 맨 앞의 계산에 의해 이 값은 $m^{k-1}\bigl(|\hat{f}(m)| + |\hat{f}(-m)|\bigr)$이다.

**4의 증명.** $G = f^{(j)}$로 둔다. (1)의 (iii)에 의해 $G$는 연속미분가능하고, (2)에 의해 연속이며 $2\pi$-주기이고 $\hat{G}(n) = (in)^j \hat{f}(n)$이다. [[fourier-partial-sums|푸리에 급수의 부분합]]의 정의에 의해 $s_N(G; x) = \sum_{n=-N}^{N} \hat{G}(n)\exp(inx)$이므로 첫 등식이 성립한다. [[absolutely-summable-coefficients-of-c1-function|연속미분가능한 주기함수의 계수의 절대수렴]]의 (1)에 의해 $G$의 푸리에 급수는 $\mathbb{R}$ 위에서 연속인 어떤 $2\pi$-주기함수 $\tilde{G}$로 고르게 수렴하고 모든 정수 $n$에서 $\hat{\tilde{G}}(n) = \hat{G}(n)$이다. $G$와 $\tilde{G}$는 연속인 $2\pi$-주기함수이고 계수가 모두 같으므로 [[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]]의 (1)에 의해 $\tilde{G} = G$이다. 마지막 문장은 $j = 0$인 경우이다((1)의 (iii)의 $f^{(0)} = f$).

**5의 증명.** (i) 자연수 $m$에서 $1 \le m$이므로 [[power-of-a-real-number]]의 (6)의 (ii)와 (2)의 (iv)에 의해 $1 = 1^k \le m^k$이고, $|c_m| + |c_{-m}| \ge 0$이므로 $0 \le |c_m| + |c_{-m}| \le m^k\bigl(|c_m| + |c_{-m}|\bigr)$이다. [[comparison-test|비교 판정법]]의 (2)에 의해 왼쪽의 급수가 수렴한다. 나머지는 절대의 (1)–(4)의 가정의 뜻이다.

(ii) 자연수 $k$에 대한 다음 명제 $S_k$를 [[mathematical-induction|수학적 귀납법]]으로 보인다. $S_k$: "자연수 $m$에서의 값이 $m^k(|c_m| + |c_{-m}|)$인 수열의 급수가 수렴하는 모든 정수로 번호가 붙은 복소수열 $(c_n)$에 대하여, (i)의 $g$는 $k$번 연속미분가능하고 $2\pi$-주기이며, $0 \le j \le k$인 모든 $j$에서 $((in)^j c_n)$의 삼각급수는 $\mathbb{R}$ 위에서 $g^{(j)}$로 고르게 수렴하고 $\widehat{g^{(j)}}(n) = (in)^j c_n$이다."

기초 단계($k = 1$). 가정은 항별의 가정이다. 항별의 (1)의 $h$, 곧 $d_n = in\,c_n$인 $(d_n)$의 삼각급수의 극한에 대하여, 항별의 (1)과 (2)에 의해 $(d_n)$의 삼각급수는 $\mathbb{R}$ 위에서 $h$로 고르게 수렴하고 $g$는 연속미분가능하며 $g' = h$이다. (1)의 (i)에 의해 $g$는 $1$번 연속미분가능하고 $g^{(0)} = g$, $g^{(1)} = g' = h$이다. 절대의 (1)과 (3)에 의해 $(c_n) = ((in)^0 c_n)$의 삼각급수는 $\mathbb{R}$ 위에서 $g$로 고르게 수렴하고 $g$는 $2\pi$-주기이다. 계수는 절대의 (4)와 항별의 (3)에 의해 $\hat{g}(n) = c_n$, $\widehat{g'}(n) = in\,c_n$이다.

귀납 단계. $S_k$가 참이라 하고, $(c_n)$이 $m^{k+1}(|c_m| + |c_{-m}|)$의 급수가 수렴하는 열이라 하자. 자연수 $m$에서 위와 같이 $1 \le m^k$이므로 $0 \le m(|c_m| + |c_{-m}|) \le m^{k+1}(|c_m| + |c_{-m}|)$이고([[power-of-a-real-number]]의 (1)), 비교 판정법의 (2)에 의해 $(c_n)$은 항별의 가정을 만족한다. 항별의 (1)과 (2)에 의해, $d_n = in\,c_n$인 $(d_n)$의 삼각급수의 극한 $h$에 대하여 $g$는 연속미분가능하고 $g' = h$이다. 항별의 (1)에 의해 자연수 $m$에서 $|d_m| + |d_{-m}| = m(|c_m| + |c_{-m}|)$이므로 $m^k(|d_m| + |d_{-m}|) = m^{k+1}(|c_m| + |c_{-m}|)$이고, 그 급수는 수렴한다. 따라서 $S_k$를 $(d_n)$에 쓸 수 있고, 이때 (i)의 극한은 $h$이다. 그러므로 $h$는 $k$번 연속미분가능하고, $0 \le j \le k$에서 $((in)^j d_n) = ((in)^{j+1} c_n)$의 삼각급수는 $\mathbb{R}$ 위에서 $h^{(j)}$로 고르게 수렴하며 $\widehat{h^{(j)}}(n) = (in)^j d_n = (in)^{j+1} c_n$이다. (1)의 (ii)에 의해 $g$는 $k + 1$번 연속미분가능하고 $0 \le j \le k$에서 $g^{(j+1)} = (g')^{(j)} = h^{(j)}$이다. 따라서 $1 \le j' \le k + 1$인 $j'$에서 결론이 성립하고, $j' = 0$이면 기초 단계와 같이 절대의 (1), (3), (4)에 의해 성립한다. 곧 $S_{k+1}$이 참이다.

**6의 증명.** 가정을 $n = 1$에 쓰면 [[real-power]]의 (4)의 (iv)에 의해 $1^\alpha = 1$이므로 $0 \le |c_1| \le C$이다. 자연수 $m$에서 $|m| = |-m| = m$이므로 $|c_m| + |c_{-m}| \le 2C/m^\alpha$이다. [[real-power]]의 (1)과 (4)의 (ii)에 의해 $m^k/m^\alpha = m^{k - \alpha} = 1/m^{\alpha - k}$이므로 진술의 부등식이 성립한다. $\alpha - k > 1$이므로 [[p-series|p-급수]]의 (1)과 [[linearity-of-series|급수의 선형성]]의 (2)에 의해 오른쪽의 급수가 수렴하고, 왼쪽은 $0$ 이상이므로 [[comparison-test|비교 판정법]]의 (2)에 의해 (5)의 가정의 급수가 수렴한다. 마지막 문장은 (5)의 (ii)이다. $\blacksquare$
:::

## 예시와 반례

:::example[$q$는 $2$번 연속미분가능하지 않다]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (5)의 제곱 함수 $q$($[-\pi, \pi]$에서 $x^2$인 연속인 $2\pi$-주기함수)는 $n \ne 0$에서 $\hat{q}(n) = 2(-1)^n/n^2$이라, 그 항목의 (6)에 의해 $|n|^2 |\hat{q}(n)| = 2$입니다. $q$가 $2$번 연속미분가능하다면 (3)의 (ii)를 $k = 2$, $\varepsilon = 2$에 써서 $|n| \ge K$인 모든 $n$에서 $|n|^2|\hat{q}(n)| < 2$인 $K$가 있어야 하는데, $n = K$에서 $2 < 2$가 되어 모순입니다. 따라서 $q$는 $2$번 연속미분가능하지 않습니다. 같은 항목의 (6)의 $|\hat{r}(n)| = 1/|n|$로 같은 논법을 $k = 1$, $\varepsilon = 1$에 쓰면 톱니 모양 함수 $r$은 $1$번 연속미분가능하지 않습니다.

한편 $q$의 계수에서는 (3)의 $k = 1$의 결론이 모두 성립합니다. $|n|\,|\hat{q}(n)| = 2/|n|$은 $0$으로 가고, $m^2 \cdot 4/m^4 + m^2 \cdot 4/m^4 = 8/m^2$과 $m^0(2/m^2 + 2/m^2) = 4/m^2$의 급수는 [[p-series|p-급수]]의 (1)에 의해 수렴합니다. 그래서 (3)만으로는 $q$가 $1$번 연속미분가능한지 정할 수 없습니다. 이것은 아래 반례가 정합니다.
:::

:::counterexample[(6)에서 $\alpha = k + 1$인 $q$]
위의 $q$의 계수 $c_n = \hat{q}(n)$은 $0$이 아닌 모든 $n$에서 $|c_n| = 2/|n|^2$이므로 (6)의 가정을 $\alpha = 2$, $k = 1$에서 등호인 경우 $\alpha = k + 1$로만 만족합니다. 이때 (6)의 결론은 성립하지 않습니다.

[[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (6)을 $\alpha = 2 > 1$에 쓰면 $(c_n)$의 삼각급수는 연속인 $2\pi$-주기함수 $g$로 수렴하고 $\hat{g}(n) = c_n = \hat{q}(n)$이므로(그 항목의 (3), (4)), [[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]]의 (1)에 의해 $g = q$입니다. 그런데 $q$는 연속미분가능하지 않습니다. $w = \operatorname{Re} q$로 두면 $[-\pi, \pi]$에서 $w(x) = x^2$이고 $w$는 $2\pi$-주기이므로, $0 < t \le \pi$이면 $w(\pi + t) = w(t - \pi) = (t - \pi)^2$, $-\pi \le t < 0$이면 $w(\pi + t) = (\pi + t)^2$입니다. 따라서 $w$의 $\pi$에서의 차분몫은
$$
\begin{aligned}
&\frac{w(\pi + t) - w(\pi)}{t} \\
&\quad = \begin{cases}
t - 2\pi & (0 < t \le \pi), \\
t + 2\pi & (-\pi \le t < 0)
\end{cases}
\end{aligned}
$$
입니다. $w$가 $\pi$에서 미분가능하고 미분계수가 $L$이라 하면, [[derivative]]와 [[limit-of-a-function]]의 정의를 $\varepsilon = \pi$에 써서 양의 실수 $\delta$가 있어 $0 < |t| < \delta$이면 차분몫과 $L$의 차가 $\pi$보다 작습니다. $s = \min\{\delta, \pi\}/2$로 두면 $t = s$와 $t = -s$에서 $|s - 2\pi - L| < \pi$, $|-s + 2\pi - L| < \pi$이고, [[triangle-inequality|삼각부등식]]으로 $4\pi - 2s \le |s - 2\pi - L| + |-s + 2\pi - L| < 2\pi$인데 $s \le \pi/2$라 $4\pi - 2s \ge 3\pi$이므로 모순입니다. 그래서 $w$는 $\pi$에서 미분가능하지 않고, [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 정의에 의해 $q$는 $\pi$에서 미분가능하지 않으며, (1)의 (i)에 의해 $1$번 연속미분가능하지 않습니다.
:::

## 확인 질문

:::check[계수가 $1/n^4$인 삼각급수의 극한은 몇 번 연속미분가능하다고 할 수 있는가?]
$c_0 = 0$, $n \ne 0$에서 $c_n = 1/n^4$로 두면 $|c_n| = 1/|n|^4$이므로 (6)은 $C = 1$, $\alpha = 4$에서 $4 > k + 1$인 자연수 $k$, 곧 $k = 1$과 $k = 2$에 쓰입니다. 따라서 극한 $g$는 $2$번 연속미분가능하고, (5)의 (ii)에 의해 모든 실수 $x$에서 $g''(x) = g^{(2)}(x) = \lim_{N \to \infty} \sum_{n=-N}^{N} (in)^2 c_n \exp(inx)$이며 $n \ne 0$에서 $(in)^2 c_n = -1/n^2$입니다. $k = 3$이면 $\alpha = 4 = k + 1$이라 (6)은 쓰이지 않고, (3)의 (ii)도 $|n|^3 |c_n| = 1/|n| \to 0$이라 모순을 주지 않으므로 이 항목만으로는 $3$번 연속미분가능한지 정할 수 없습니다.
:::

:::check[$f(x) = \exp(2ix) + \exp(-5ix)$이면 $\widehat{f^{(2)}}(n)$은 무엇인가?]
[[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)과 (4)에 의해 $f$는 연속미분가능하고 $f'(x) = 2i\exp(2ix) - 5i\exp(-5ix)$이며, 같은 이유로 $f'$도 연속미분가능하고 $(f')'(x) = -4\exp(2ix) - 25\exp(-5ix)$입니다. (1)의 (ii)와 (i)에 의해 $f$는 $2$번 연속미분가능하고 $f^{(2)} = (f')'$입니다. $f$는 차수가 $5$ 이하인 삼각다항식이라 $\hat{f}(2) = \hat{f}(-5) = 1$이고 그 밖의 계수는 $0$입니다([[fourier-coefficients|푸리에 계수]]의 (6)). (2)에 의해 $\widehat{f^{(2)}}(2) = (2i)^2 = -4$, $\widehat{f^{(2)}}(-5) = (-5i)^2 = -25$이고 그 밖의 $n$에서는 $0$이며, 이것은 $(f')'$을 직접 읽은 계수와 같습니다.
:::
