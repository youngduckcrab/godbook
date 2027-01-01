---
title: 초기하함수의 로그 특이성
title_en: The Logarithmic Singularity of the Hypergeometric Function
aliases: [c = a + b 일 때의 초기하함수, 완전 타원적분의 로그 특이성, "logarithmic case of the hypergeometric function", "logarithmic singularity of the complete elliptic integral"]
kind: theorem
field: special-functions
msc: ["33C05", "33E05"]
level: undergrad
summary: "c = a + b 이면 x 가 1 로 갈 때 초기하급수의 합은 −ln(1 − x) 의 상수배처럼 커진다. 상수는 계수의 크기에서 읽는다. 제1종 완전 타원적분에서는 K(k) 와 ln(4/√(1 − k²)) 의 차가 0 으로 간다는 것을 적분을 둘로 나누어 오차의 어림과 함께 증명한다."
requires: [continuous-implies-integrable, complex-number, complex-field, modulus-of-complex-number, natural-logarithm, logarithm-power-series, limits-of-exponential-logarithm-and-powers, one-sided-limit, function-diverges-to-infinity, limit-laws-for-complex-sequences, absolute-convergence-of-complex-series, cosine-and-sine, definition-of-pi, derivatives-of-cosine-and-sine, chain-rule, fundamental-theorem-of-calculus-first-form, linearity-of-the-integral, monotonicity-of-the-integral, zeros-of-reciprocal-gamma, gamma-limit-product, extended-gamma-function, hypergeometric-series, hypergeometric-series-on-the-unit-circle, hypergeometric-series-examples, solutions-of-the-hypergeometric-equation, cauchy-condensation-test]
proof: full
sources:
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 2절 Hypergeometric series, 식 (9.33), p.123; Remark 9.4 의 (ii), p.125"
    checked: original
    note: "출처에서 온 것은 계수의 크기를 나타내는 (9.33)이다. (2)는 그것을 c = a + b 에서 쓴다. 로그로 커진다는 (1), (2)와 완전 타원적분에 관한 (3), (4)는 출처에 나오지 않는다. 예시 '$F(1, 1; 2; x)$'의 로그 식은 Remark 9.4 의 (ii)이다."
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절, Problem 4.14 (Legendre polynomials), p.128; Problem 4.18 (Riemann equation)의 끝, p.130"
    checked: original
    note: "예시 '르장드르 방정식에서 정수가 나오는 까닭'과 같은 방정식을 다룬다. Problem 4.14 는 n 이 0 이상인 정수이면 다항식인 해가 있다는 것을 급수로 보이라고 하고, Problem 4.18 은 르장드르 방정식을 초기하 방정식으로 옮기는 변환을 찾으라고 한다. 이 예시는 거꾸로 유계인 해가 있으면 정수여야 한다는 것을 (2)에서 얻는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], $\ln$은 [[natural-logarithm]], 복소 급수의 절대수렴은 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 것이다. 왼쪽에서의 극한은 [[one-sided-limit|한쪽 극한]]의 것이고, 복소수값 함수에서는 실수부와 허수부에서 따로 취한다. 정함수 $\mathsf{G}$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]], $P$와 $\Gamma$는 [[extended-gamma-function|감마함수의 연장과 극]], ${}_2F_1$은 [[hypergeometric-series|초기하급수]], 제1종 완전 타원적분 $K(k)$는 [[hypergeometric-series-examples|초기하급수로 쓰는 함수들]]의 것이다. $0 < x < 1$이면 $-\ln(1 - x) > 0$이다. 다음이 성립한다.

1. (계수와 로그의 크기) $(t_n)$이 복소수열이고 $n$번째 항이 $n\,t_n$인 복소수열이 $\ell$로 수렴한다고 하자. $0 < x < 1$이면 $(t_n x^n)$의 급수는 절대수렴하고
   $$
   \lim_{x \to 1^-} \frac{1}{-\ln(1 - x)}\sum_{n=1}^{\infty} t_n x^n = \ell
   $$
   이다.
2. (**로그 특이성**) $a$, $b$가 복소수이고 $a + b \in P$이면
   $$
   \begin{aligned}
   &\lim_{x \to 1^-} \frac{{}_2F_1(a, b; a + b; x)}{-\ln(1 - x)} \\
   &\quad = \Gamma(a + b)\,\mathsf{G}(a)\,\mathsf{G}(b)
   \end{aligned}
   $$
   이다. 오른쪽이 $0$인 것은 정확히 $a$와 $b$ 가운데 적어도 하나가 $0$ 이하의 정수일 때이다.
3. (**완전 타원적분**) $\frac{1}{2} \le k < 1$인 모든 실수 $k$에서
   $$
   \Bigl|K(k) - \ln\frac{4}{\sqrt{1 - k^2}}\Bigr| \le 6\sqrt{1 - k^2}
   $$
   이다. 따라서
   $$
   \lim_{k \to 1^-}\Bigl(K(k) - \ln\frac{4}{\sqrt{1 - k^2}}\Bigr) = 0
   $$
   이다.
4. ($a = b = \frac{1}{2}$인 경우의 상수) $\frac{1}{4} \le x < 1$인 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\Bigl|{}_2F_1\Bigl(\frac{1}{2}, \frac{1}{2}; 1; x\Bigr) \\
   &\qquad - \frac{1}{\pi}\bigl(4\ln 2 - \ln(1 - x)\bigr)\Bigr| \\
   &\quad \le \frac{12}{\pi}\sqrt{1 - x}
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the convention for writing real numbers in the place of complex numbers that of the entry on the field of complex numbers, absolute values those of the entry on the modulus, $\ln$ that of the entry on the natural logarithm, and absolute convergence of complex series that of the entry on absolutely convergent complex series. Limits from the left are those of the entry on one-sided limits, taken separately in the real and imaginary parts for complex-valued functions. The entire function $\mathsf{G}$ is that of the entry on the limit giving the reciprocal of the gamma function, $P$ and $\Gamma$ are those of the entry on the extension of the gamma function and its poles, ${}_2F_1$ is that of the entry on the hypergeometric series, and the complete elliptic integral of the first kind $K(k)$ that of the entry on functions expressed by hypergeometric series. If $0 < x < 1$, then $-\ln(1 - x) > 0$. The following hold.

1. (The size of coefficients and the logarithm) Let $(t_n)$ be a sequence of complex numbers such that the sequence with $n$-th term $n\,t_n$ converges to $\ell$. If $0 < x < 1$, the series of $(t_n x^n)$ converges absolutely, and
   $$
   \lim_{x \to 1^-} \frac{1}{-\ln(1 - x)}\sum_{n=1}^{\infty} t_n x^n = \ell .
   $$
2. (**Logarithmic singularity**) If $a$, $b$ are complex numbers with $a + b \in P$, then
   $$
   \begin{aligned}
   &\lim_{x \to 1^-} \frac{{}_2F_1(a, b; a + b; x)}{-\ln(1 - x)} \\
   &\quad = \Gamma(a + b)\,\mathsf{G}(a)\,\mathsf{G}(b) .
   \end{aligned}
   $$
   The right-hand side is $0$ exactly when at least one of $a$ and $b$ is an integer at most $0$.
3. (**Complete elliptic integral**) For every real number $k$ with $\frac{1}{2} \le k < 1$
   $$
   \Bigl|K(k) - \ln\frac{4}{\sqrt{1 - k^2}}\Bigr| \le 6\sqrt{1 - k^2} .
   $$
   Hence
   $$
   \lim_{k \to 1^-}\Bigl(K(k) - \ln\frac{4}{\sqrt{1 - k^2}}\Bigr) = 0 .
   $$
4. (The constant for $a = b = \frac{1}{2}$) For every real number $x$ with $\frac{1}{4} \le x < 1$
   $$
   \begin{aligned}
   &\Bigl|{}_2F_1\Bigl(\frac{1}{2}, \frac{1}{2}; 1; x\Bigr) \\
   &\qquad - \frac{1}{\pi}\bigl(4\ln 2 - \ln(1 - x)\bigr)\Bigr| \\
   &\quad \le \frac{12}{\pi}\sqrt{1 - x} .
   \end{aligned}
   $$
:::

## 직관

$\delta = c - a - b$의 실수부가 양수이면 초기하급수는 $1$까지 수렴하고, 음수이면 많아야 $(1 - x)^{\operatorname{Re}\delta}$의 크기로 커집니다. $\delta = 0$은 그 사이에 있습니다. 계수가 $\frac{1}{n}$의 상수배에 가까워지므로, 비율로 보면 합도 $\sum \frac{x^n}{n} = -\ln(1 - x)$의 상수배에 가까워집니다. 로그는 $1 - x$의 어떤 음의 거듭제곱보다도 느리게 커집니다.

(1)의 까닭은 간단합니다. 앞쪽의 유한 개의 항은 $x$가 $1$로 가도 유계이므로, 한없이 커지는 로그로 나누면 사라집니다. 나머지 항에서는 $t_n$을 $\frac{\ell}{n}$으로 바꾸어도 비율의 오차가 작습니다.

(2)는 비의 극한만 말하고, 로그를 뺀 나머지가 어떤 상수로 가는지는 말하지 않습니다. $K(k)$에서는 그 상수까지 적분으로 구할 수 있습니다. $k$가 $1$에 가까우면 피적분함수는 $\theta = \frac{\pi}{2}$ 근처에서만 큽니다. 분자의 $1$을 $\sin\theta$와 $1 - \sin\theta$로 나누면, 앞의 것은 큰 부분을 모두 가져가면서 정확히 적분되고, 뒤의 것은 $\theta = \frac{\pi}{2}$에서 $0$이 되어 $k = 1$을 그대로 넣어도 되는 얌전한 적분이 됩니다. 앞의 것이 $\ln\frac{2}{\sqrt{1 - k^2}}$을, 뒤의 것이 $\ln 2$를 내어 더하면 $\ln\frac{4}{\sqrt{1 - k^2}}$입니다.

## 증명

:::idea
(1)은 앞의 유한 개와 나머지로 나누는 어림이고, (2)는 계수의 크기를 (1)에 넣은 것이다. (3)은 $1 = \sin\theta + (1 - \sin\theta)$로 적분을 나누어 앞은 원시함수로 계산하고 뒤는 $k = 1$일 때의 적분과 비교한다.
:::

:::hint
$1 - k^2(\sin\theta)^2 = (1 - k^2) + k^2(\cos\theta)^2$이다. $\theta$에서의 값이 $\ln\bigl(k\cos\theta + \sqrt{1 - k^2 + k^2(\cos\theta)^2}\bigr)$인 함수를 미분한다.
:::

:::hint
$0 \le \theta < \frac{\pi}{2}$이면 $\frac{1 - \sin\theta}{\cos\theta} = \frac{\cos\theta}{1 + \sin\theta}$이다.
:::

:::proof
**1의 증명.** $|n\,t_n|$은 수렴하므로([[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (4)) 유계이다. 곧 모든 $n$에서 $|n\,t_n| \le M$인 실수 $M$이 있다. $|t_n x^n| \le M x^n$이므로 급수는 절대수렴한다. [[logarithm-power-series|로그함수의 멱급수]]의 (1)에 $-x$를 넣으면 $-\ln(1 - x) = \sum_{n=1}^{\infty} \frac{x^n}{n}$이다. $\varepsilon$을 양의 실수라 하고, $n \ge N$이면 $|n\,t_n - \ell| \le \varepsilon$인 자연수 $N$을 잡자. $H = \sum_{n=1}^{N} \bigl|t_n - \frac{\ell}{n}\bigr|$로 두면
$$
\begin{aligned}
&\Bigl|\sum_{n=1}^{\infty} t_n x^n - \ell\bigl(-\ln(1 - x)\bigr)\Bigr| \\
&\quad \le \sum_{n=1}^{\infty} \Bigl|t_n - \frac{\ell}{n}\Bigr| x^n \\
&\quad \le H + \varepsilon\bigl(-\ln(1 - x)\bigr)
\end{aligned}
$$
이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $-\ln(1 - x)$는 $1^-$에서 $\infty$로 발산하므로([[function-diverges-to-infinity]]), $1$의 왼쪽 가까이에서 $H \le \varepsilon\bigl(-\ln(1 - x)\bigr)$이다. 그런 $x$에서 비와 $\ell$의 차의 절댓값은 $2\varepsilon$ 이하이다.

**2의 증명.** ${}_2F_1(a, b; a + b; x)$의 $n$번째 계수를 $A_n$이라 하면 $A_0 = 1$이고, [[hypergeometric-series-on-the-unit-circle|수렴원 위의 초기하급수]]의 (1)에 의해 $n A_n$은 $\ell = \Gamma(a + b)\,\mathsf{G}(a)\,\mathsf{G}(b)$로 수렴한다. $t_n = A_n$으로 (1)을 쓰고, $\frac{A_0}{-\ln(1 - x)} \to 0$을 더하면 된다. $\Gamma(a + b) \ne 0$이므로 마지막 문장은 [[zeros-of-reciprocal-gamma|감마함수의 역수의 영점]]의 (1)의 (i)이다.

**3의 증명.** $k_1 = \sqrt{1 - k^2}$으로 두면 $0 < k_1 < 1$이다. $0 \le \theta \le \frac{\pi}{2}$에서
$$
\begin{aligned}
S(\theta) &= \sqrt{1 - k^2(\sin\theta)^2} \\
&= \sqrt{k_1^2 + k^2(\cos\theta)^2}
\end{aligned}
$$
로 두자. 둘이 같은 것은 [[cosine-and-sine|코사인과 사인]]의 (4)에서 나온다. $S(\theta) \ge k_1 > 0$이므로 아래의 피적분함수는 모두 $\bigl[0, \frac{\pi}{2}\bigr]$에서 연속이고, [[continuous-implies-integrable|연속함수의 적분가능성]]에 의해 적분가능하다. [[linearity-of-the-integral|적분의 선형성]]에 의해 $K(k) = I_1 + I_2$이고, 여기서
$$
\begin{aligned}
I_1 &= \int_0^{\pi/2} \frac{\sin\theta}{S(\theta)}\,d\theta, \\
I_2 &= \int_0^{\pi/2} \frac{1 - \sin\theta}{S(\theta)}\,d\theta
\end{aligned}
$$
이다.

**$I_1$의 계산.** $Q(\theta) = k\cos\theta + S(\theta)$는 양수이고, $S'(\theta) = -\frac{k^2\cos\theta\sin\theta}{S(\theta)}$이므로
$$
\begin{aligned}
Q'(\theta) &= -k\sin\theta\,\Bigl(1 + \frac{k\cos\theta}{S(\theta)}\Bigr) \\
&= -\frac{k\sin\theta}{S(\theta)}\,Q(\theta)
\end{aligned}
$$
이다([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), [[chain-rule|연쇄 법칙]]). 따라서 $-\frac{1}{k}\ln Q$의 도함수는 $\frac{\sin\theta}{S(\theta)}$이고, $Q(0) = k + 1$, $Q(\frac{\pi}{2}) = k_1$이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
I_1 = \frac{1}{k}\ln\frac{1 + k}{k_1}
$$
이다.

**$I_2$와 $\ln 2$의 비교.** $g(\theta) = \frac{\cos\theta}{1 + \sin\theta}$는 $\ln(1 + \sin\theta)$의 도함수이므로 $\int_0^{\pi/2} g = \ln 2$이다. $0 \le \theta \le \frac{\pi}{2}$에서
$$
\begin{aligned}
0 &\le g(\theta) - \frac{1 - \sin\theta}{S(\theta)} \\
&\le k_1
\end{aligned}
$$
임을 보이자. $\theta = \frac{\pi}{2}$이면 가운데는 $0$이다. $\theta < \frac{\pi}{2}$이면 $C = \cos\theta > 0$이고 $(1 - \sin\theta)(1 + \sin\theta) = C^2$이므로 $1 - \sin\theta = C\,g(\theta)$이다. 또
$$
\begin{aligned}
C^2 &\le S(\theta)^2 = C^2 + k_1^2(\sin\theta)^2 \\
&\le (C + k_1)^2
\end{aligned}
$$
이므로 $C \le S(\theta) \le C + k_1$이고
$$
\begin{aligned}
&g(\theta) - \frac{1 - \sin\theta}{S(\theta)} \\
&\quad = g(\theta)\,\frac{S(\theta) - C}{S(\theta)}
\end{aligned}
$$
이다. 이 값은 $0$ 이상이고, $g(\theta) \le C \le S(\theta)$이므로 $S(\theta) - C \le k_1$ 이하이다. [[monotonicity-of-the-integral|적분의 단조성]]의 (3)에 의해
$$
0 \le \ln 2 - I_2 \le \frac{\pi}{2}\,k_1
$$
이다.

**$I_1$과 $\ln\frac{2}{k_1}$의 비교.** 두 수의 차는
$$
\begin{aligned}
&I_1 - \ln\frac{2}{k_1} \\
&\quad = \frac{1 - k}{k}\,\ln\frac{1 + k}{k_1} - \ln\frac{2}{1 + k}
\end{aligned}
$$
이다. $k_1^2 = (1 - k)(1 + k) \ge 1 - k$이고 $k \ge \frac{1}{2}$이므로 $\frac{1 - k}{k} \le 2k_1^2$이다. [[natural-logarithm]]의 (6)에 의해 $0 \le \ln\frac{1 + k}{k_1} \le \frac{1 + k}{k_1} \le \frac{2}{k_1}$이므로 첫 항은 $0$ 이상 $4k_1$ 이하이다. 같은 부등식에서
$$
\begin{aligned}
0 \le \ln\frac{2}{1 + k} &\le \frac{2}{1 + k} - 1 \\
&= \frac{1 - k}{1 + k} \le k_1^2 \le k_1
\end{aligned}
$$
이다. 따라서 차의 절댓값은 $4k_1$ 이하이다.

둘을 합치면 $\ln\frac{2}{k_1} + \ln 2 = \ln\frac{4}{k_1}$이고 $\pi < 4$이므로
$$
\begin{aligned}
&\Bigl|K(k) - \ln\frac{4}{k_1}\Bigr| \\
&\quad \le 4k_1 + \frac{\pi}{2}\,k_1 \le 6k_1
\end{aligned}
$$
이다($\pi < 4$는 [[definition-of-pi|원주율]]의 (4)). $k \to 1^-$이면 $k_1 \to 0$이므로 극한의 식이 나온다.

**4의 증명.** $k = \sqrt{x}$로 두면 $\frac{1}{2} \le k < 1$이고, 초기하급수로 쓰는 함수들의 (4)의 (i)에 의해 ${}_2F_1(\frac{1}{2}, \frac{1}{2}; 1; x) = \frac{2}{\pi}K(k)$이다. 또
$$
\begin{aligned}
&\frac{2}{\pi}\ln\frac{4}{\sqrt{1 - x}} \\
&\quad = \frac{1}{\pi}\bigl(4\ln 2 - \ln(1 - x)\bigr)
\end{aligned}
$$
이므로 (3)에 $\frac{2}{\pi}$를 곱하면 된다.
:::

## 예시와 반례

:::example[$F(1, 1; 2; x)$]
예시와 확인 질문에서는 ${}_2F_1$의 첨자를 빼고 $F$로 씁니다. $a = b = 1$이면 $F(1, 1; 2; x) = -\frac{\ln(1 - x)}{x}$입니다. $-\ln(1 - x)$로 나누면 $\frac{1}{x}$이고 $1$로 갑니다. (2)의 오른쪽도 $\Gamma(2)\,\mathsf{G}(1)^2 = 1$입니다.
:::

:::example[르장드르 방정식에서 정수가 나오는 까닭]
$\nu$가 실수일 때 $(0, 1)$ 위의 방정식 $x(1 - x)y'' + (1 - 2x)y' + \nu(\nu + 1)y = 0$은 $a = -\nu$, $b = \nu + 1$, $c = 1$인 초기하 방정식입니다. [[solutions-of-the-hypergeometric-equation|초기하 방정식의 두 특이점에서의 해]]의 (5)에 의해 $0$ 근처에서 유계인 해는 $F(-\nu, \nu + 1; 1; x)$의 상수배뿐입니다. $c = a + b$이므로 (2)에 의해, $-\nu$와 $\nu + 1$ 가운데 어느 것도 $0$ 이하의 정수가 아니면 이 해는 $1$ 근처에서 유계가 아닙니다. 따라서 $(0, 1)$에서 유계이고 $0$이 아닌 해가 있는 것은 정확히 $\nu$가 정수일 때이고, 그 해는 다항식입니다.
:::

:::counterexample[비의 극한이 차의 극한을 주지는 않는다]
(1)에서 비가 $\ell$로 간다고 해서 $\sum t_n x^n - \ell\bigl(-\ln(1 - x)\bigr)$이 수렴하는 것은 아닙니다. $t_1 = 0$이고 $n \ge 2$에서 $t_n = \frac{1}{n}\bigl(1 + \frac{1}{\ln n}\bigr)$이면 $n t_n$은 $1$로 수렴하지만, 차는 $-x + \sum_{n=2}^{\infty} \frac{x^n}{n\ln n}$입니다. $\sum \frac{1}{n\ln n}$은 [[cauchy-condensation-test|코시 응축 판정법]]에 의해 발산하고 항이 양수이므로 이 차는 $x \to 1^-$에서 한없이 커집니다.
:::

## 확인 질문

:::check[$a$가 $0$ 이하의 정수일 때]
$F(-1, 3; 2; x)$에 (2)를 쓰면 무엇이 나옵니까? 직접 계산한 것과 맞습니까?

**답.** $a + b = 2$이고 $\mathsf{G}(-1) = 0$이므로 비의 극한은 $0$입니다. $F(-1, 3; 2; x) = 1 - \frac{3}{2}x$는 유계이므로 $-\ln(1 - x)$로 나눈 것은 $0$으로 갑니다.
:::

:::check[$K(k)$가 커지는 빠르기]
$K(k)$가 $10$을 넘게 하려면 $\sqrt{1 - k^2}$이 대략 얼마나 작아야 합니까? 오차항은 무시하고 어림하십시오.

**답.** $\ln\frac{4}{\sqrt{1 - k^2}} = 10$에서 $\sqrt{1 - k^2} = 4e^{-10}$이고, 이것은 약 $0.00018$입니다. (3)에 의해 이때의 오차는 $6 \cdot 4e^{-10}$ 이하이고 이것은 $0.0011$보다 작으므로 이 어림은 믿을 만합니다. $K$는 한없이 커지지만 매우 느리게 커집니다.
:::
