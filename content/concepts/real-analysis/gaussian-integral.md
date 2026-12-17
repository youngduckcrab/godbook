---
title: 가우스 적분
title_en: Gaussian Integral
aliases: [확률 적분, probability integral, "∫ exp(−x²) dx = √π", Gaussian integral, "∫ exp(−x²/2) dx = √(2π)"]
kind: theorem
field: real-analysis
msc: ["26A42", "33B20"]
level: undergrad
summary: "∫₀^∞ exp(−x²) dx 는 수렴하고, 모든 자연수 n 에서 √n W_(2n+1) 과 √n W_(2n−2) 사이에 있다. 두 끝은 (1 − x²/n)ⁿ 과 (1 + x²/n)^(−n) 의 적분이다. n ≥ 2 에서 그 제곱이 (π/4)·n/(n + 1) 과 (π/4)·n/(n − 1) 사이에 있으므로 값은 √π/2 이다. 양의 실수 λ 에 대하여 ∫_(−∞)^∞ exp(−λx²) dx = √(π/λ) 이고, 특히 ∫_(−∞)^∞ exp(−x²/2) dx = √(2π) 이다."
requires: [real-number-arithmetic, order-properties-of-reals, archimedean-property, power-of-a-real-number, power-function-is-continuous, square-root-exists, exponential-function, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, continuously-differentiable, riemann-integral, oriented-integral, continuous-implies-integrable, linearity-of-the-integral, monotonicity-of-the-integral, change-of-variables, improper-integral, improper-integral-on-open-interval, improper-integral-of-nonnegative-function, comparison-test-for-improper-integrals, change-of-variables-in-improper-integrals, wallis-integrals, limit-of-wallis-integrals, exponential-and-power-squeeze, integral-of-inverse-powers-of-one-plus-square]
proof: full
sources:
  - ref: schatz-wallis-probability-integral
    loc: "1. Introduction 의 식 (2) p.1 (2209.12670.txt 16–23줄); 2. Connecting Two Famous Formulas, Theorem 2.1 (a) p.2–3 (58–150줄), Theorem 2.2 p.3–4 (153–216줄); 3. Wallis Integrals, Theorem 3.4 (b) p.7 (369–415줄), Spivak 언급과 Theorem 3.5 p.8 (439–483줄), Theorem 3.6 p.9 (487–506줄)"
    checked: original
    note: "출처 Theorem 3.5 는 n ≥ 1 에서 ∫_0^1 (1 − x²)ⁿ dx ≤ (1/√n)∫_0^{√n} e^{−x²} dx ≤ ∫_0^∞ (1 + x²)^{−n} dx 를 진술하고, 1 − x ≤ e^{−x} 와 1 + x ≤ eˣ 로 ∫_0^1 e^{−nx²} dx 를 끼운 뒤 u = x√n 으로 치환한다. Theorem 3.6 은 이것을 √n I_{2n+1} ≤ ∫_0^{√n} e^{−x²} dx ≤ √n I_{2n−2} 로 쓰고, 양쪽에 √(2n/(2n + 1)), √(2n/(2n − 2)) 를 곱한 꼴에 Theorem 3.1 (f) 의 극한 √n I_n → √(π/2) 를 써서 ∫_0^∞ e^{−x²} dx = √π/2 를 얻는다(출처의 I_m 은 코사인 꼴로 정한 수이고 이 사이트의 W_m 과 같다). 이 항목의 (1)–(4)는 같은 끼우기이다. 다른 점은 셋이다. 첫째, 출처의 위 끝은 ∫_0^{√n} 의 어림이고, 마지막 문장 'The theorem now follows from property (f) in Theorem 3.1' 은 ∫_0^{√n} 에서 ∫_0^∞ 로 넘어가는 단계를 따로 적지 않는다(∫_0^∞ e^{−x²} dx 의 수렴은 Theorem 2.1 (a)가 x ≥ 1 에서 e^{−x²} ≤ xe^{−x²} 인 비교로 보인다, p.2). 이 항목은 (1 + x²/n)^{−n} 과 비교 판정법으로 ∫_0^∞ 를 직접 위에서 누르고 수렴도 함께 얻는다. 둘째, 출처 Theorem 3.6 의 증명은 'For n ≥ 1' 로 시작하지만 둘째 줄의 √(2n/(2n − 2)) 는 n = 1 에서 분모가 0 이므로 n ≥ 2 에서만 뜻이 있다. 이 항목의 (3)은 n ≥ 2 로 진술한다. 셋째, 이 항목은 수열의 극한 대신 (3)의 끼우기와 아르키메데스 성질로 값을 정한다. (2)의 첫째 등식은 출처 Theorem 3.4 (b)(∫_0^1 (1 − x²)ⁿ dx = I_{2n+1}, 사인 치환)와 u = x/√n 치환을 한 번의 치환 x = √n sin θ 로 한 것이고, 둘째 등식은 출처 Theorem 3.4 (a)를 일차 치환한 것이다. 출처의 서론은 이 적분이 'the theory of the normal distribution' 에서 하는 역할 때문에 probability integral 이라 불린다고 적는다. 출처 Theorem 2.2(p.3–4)는 월리스 공식의 증명과 이 적분의 값의 증명이 서로를 낳는다는 것을 보이고, p.8(439–441줄)은 Theorem 3.5, 3.6 의 길이 Spivak 의 Calculus 에 연습문제의 열로 있는 증명을 바꾼 것이라 적는다."
  - ref: teo-mathematical-analysis-2
    loc: "6.7 Some Important Integrals and Their Applications, Proposition 6.78 과 그 증명 p.509–510 (2312.17402.txt 19878–19940줄), 그 뒤 문단 p.510–511 (19949–19968줄)"
    checked: original
    note: "출처 Proposition 6.78 은 양수 a 에서 ∫_{−∞}^{∞} e^{−ax²} dx = √(π/a) 를 진술한다. 이 항목의 (5)와 같은 진술이다. 출처의 증명은 원판 B(0, R) 위의 이중적분을 극좌표로 계산하고 정사각형과 원판의 포함 관계와 푸비니 정리로 옮긴다. 이 항목은 극좌표와 이중적분을 쓰지 않고 월리스 적분의 끼우기로 a = 1 인 값을 얻은 뒤 일차 치환으로 옮긴다. 그 뒤 문단(p.510–511)은 평균 µ, 표준편차 σ 인 정규 밀도의 정규화 인수 1/(√(2π)σ) 가 전체 적분을 1 로 만든다고 적는다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절 첫머리, 표준정규 밀도의 정의 아래 p.325 (prob.txt 16436–16446줄); 5.2 Important Densities, Normal Density p.212–213 (10728–10754줄)"
    checked: original
    note: "출처는 표준정규 밀도 φ(x) = e^{−x²/2}/√(2π) 를 두고 'It can be shown that the area under any normal density equals 1' 이라 적는다(p.325). 5.2절은 정규 밀도의 실수 전체 위의 적분이 1 이라는 것이 'not at all obvious' 라고 적는다(p.212–213). 이 항목의 (5)의 ∫_{−∞}^{∞} exp(−x²/2) dx = √(2π) 가 그 넓이가 1 이라는 셈의 핵심이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 월리스 끼우기와 적분 값을 수치로 다시 계산"
---

:::statement
지수함수 $\exp$는 [[exponential-function]]의 것이고, 월리스 적분 $W_n$은 [[wallis-integrals|월리스 적분]]의 것이며, 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이다. 양수 $b$의 음의 정수 지수 $b^{-n}$은 [[real-power]]의 것이다. 리만 적분 $\int_0^{\sqrt{n}}$은 [[riemann-integral]]의 것이고, 한 끝이 이상인 이상적분 $\int_0^\infty$, $\int_{-\infty}^0$과 그 수렴, 더 큰 정의역의 약속은 [[improper-integral|이상적분]]의 것이며, 양 끝이 이상인 적분 $\int_{-\infty}^{\infty}$는 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다.

양의 실수 $\lambda$에 대하여 $x$에서의 값이 $\exp(-\lambda x^2)$인 함수 $\mathbb{R} \to \mathbb{R}$는 연속함수이고 그 값은 모두 양수이다. $\lambda = 1$이면 $\exp(-x^2)$으로, $\lambda = 1/2$이면 $\exp(-x^2/2)$로 쓴다. 다음이 성립한다.

1. (수렴과 끼우기) $\int_0^\infty \exp(-x^2)\,dx$는 수렴하고, 모든 자연수 $n$에서
   $$
   \begin{aligned}
   \sqrt{n}\,W_{2n+1} &\le \int_0^{\sqrt{n}} \exp(-x^2)\,dx \\
   &\le \int_0^\infty \exp(-x^2)\,dx \\
   &\le \sqrt{n}\,W_{2n-2}
   \end{aligned}
   $$
   이다.
2. (끝의 두 수) 모든 자연수 $n$에서
   $$
   \begin{aligned}
   &\int_0^{\sqrt{n}} \Bigl(1 - \frac{x^2}{n}\Bigr)^n dx \\
   &\quad = \sqrt{n}\,W_{2n+1}
   \end{aligned}
   $$
   이고, $[0, \infty)$ 위의 $(1 + x^2/n)^{-n}$의 이상적분은 수렴하며
   $$
   \begin{aligned}
   &\int_0^\infty \Bigl(1 + \frac{x^2}{n}\Bigr)^{-n} dx \\
   &\quad = \sqrt{n}\,W_{2n-2}
   \end{aligned}
   $$
   이다.
3. (제곱의 어림) $n \ge 2$인 모든 자연수 $n$에서
   $$
   \begin{aligned}
   &\frac{\pi}{4}\cdot\frac{n}{n + 1} \\
   &\quad \le \Bigl(\int_0^\infty \exp(-x^2)\,dx\Bigr)^2 \\
   &\quad \le \frac{\pi}{4}\cdot\frac{n}{n - 1}
   \end{aligned}
   $$
   이다.
4. (값)
   $$
   \int_0^\infty \exp(-x^2)\,dx = \frac{\sqrt{\pi}}{2}
   $$
   이다.
5. ($\lambda$와 양 끝) 양의 실수 $\lambda$에 대하여 $\int_0^\infty \exp(-\lambda x^2)\,dx$와 $\int_{-\infty}^0 \exp(-\lambda x^2)\,dx$는 수렴하고
   $$
   \begin{aligned}
   &\int_0^\infty \exp(-\lambda x^2)\,dx \\
   &\quad = \int_{-\infty}^0 \exp(-\lambda x^2)\,dx \\
   &\quad = \frac{1}{2}\sqrt{\frac{\pi}{\lambda}}
   \end{aligned}
   $$
   이다. $\mathbb{R}$ 위의 $\exp(-\lambda x^2)$의 이상적분은 양 끝이 이상인 적분의 뜻으로 수렴하고
   $$
   \int_{-\infty}^{\infty} \exp(-\lambda x^2)\,dx = \sqrt{\frac{\pi}{\lambda}}
   $$
   이다. 특히
   $$
   \begin{gathered}
   \int_{-\infty}^{\infty} \exp(-x^2)\,dx = \sqrt{\pi}, \\
   \int_{-\infty}^{\infty} \exp(-x^2/2)\,dx = \sqrt{2\pi}
   \end{gathered}
   $$
   이고, $\int_0^\infty \exp(-x^2/2)\,dx = \int_{-\infty}^0 \exp(-x^2/2)\,dx = \sqrt{2\pi}/2$이다.
:::

:::english
The exponential function $\exp$ is that of the entry on the exponential function, the Wallis integral $W_n$ is that of the entry on Wallis integrals, and the square root $\sqrt{a}$ is that of the entry on the existence of square roots. The negative integer power $b^{-n}$ of a positive number $b$ is that of the entry on real powers. The Riemann integral $\int_0^{\sqrt{n}}$ is that of the entry on the Riemann integral; improper integrals with one improper end, $\int_0^\infty$ and $\int_{-\infty}^0$, their convergence, and the convention for larger domains are those of the entry on improper integrals; and the integral $\int_{-\infty}^{\infty}$ with both ends improper is that of the entry on integrals improper at both ends.

For a positive real $\lambda$, the function $\mathbb{R} \to \mathbb{R}$ whose value at $x$ is $\exp(-\lambda x^2)$ is continuous and all its values are positive. For $\lambda = 1$ we write $\exp(-x^2)$, and for $\lambda = 1/2$ we write $\exp(-x^2/2)$. The following hold.

1. (Convergence and squeezing) $\int_0^\infty \exp(-x^2)\,dx$ converges, and for every natural number $n$,
   $$
   \begin{aligned}
   \sqrt{n}\,W_{2n+1} &\le \int_0^{\sqrt{n}} \exp(-x^2)\,dx \\
   &\le \int_0^\infty \exp(-x^2)\,dx \\
   &\le \sqrt{n}\,W_{2n-2} .
   \end{aligned}
   $$
2. (The two ends) For every natural number $n$,
   $$
   \begin{aligned}
   &\int_0^{\sqrt{n}} \Bigl(1 - \frac{x^2}{n}\Bigr)^n dx \\
   &\quad = \sqrt{n}\,W_{2n+1} ,
   \end{aligned}
   $$
   and the improper integral of $(1 + x^2/n)^{-n}$ over $[0, \infty)$ converges, with
   $$
   \begin{aligned}
   &\int_0^\infty \Bigl(1 + \frac{x^2}{n}\Bigr)^{-n} dx \\
   &\quad = \sqrt{n}\,W_{2n-2} .
   \end{aligned}
   $$
3. (Bounds for the square) For every natural number $n \ge 2$,
   $$
   \begin{aligned}
   &\frac{\pi}{4}\cdot\frac{n}{n + 1} \\
   &\quad \le \Bigl(\int_0^\infty \exp(-x^2)\,dx\Bigr)^2 \\
   &\quad \le \frac{\pi}{4}\cdot\frac{n}{n - 1} .
   \end{aligned}
   $$
4. (The value)
   $$
   \int_0^\infty \exp(-x^2)\,dx = \frac{\sqrt{\pi}}{2} .
   $$
5. ($\lambda$ and both ends) For a positive real $\lambda$, the integrals $\int_0^\infty \exp(-\lambda x^2)\,dx$ and $\int_{-\infty}^0 \exp(-\lambda x^2)\,dx$ converge, and
   $$
   \begin{aligned}
   &\int_0^\infty \exp(-\lambda x^2)\,dx \\
   &\quad = \int_{-\infty}^0 \exp(-\lambda x^2)\,dx \\
   &\quad = \frac{1}{2}\sqrt{\frac{\pi}{\lambda}} .
   \end{aligned}
   $$
   The improper integral of $\exp(-\lambda x^2)$ over $\mathbb{R}$ converges in the sense of integrals improper at both ends, and
   $$
   \int_{-\infty}^{\infty} \exp(-\lambda x^2)\,dx = \sqrt{\frac{\pi}{\lambda}} .
   $$
   In particular,
   $$
   \begin{gathered}
   \int_{-\infty}^{\infty} \exp(-x^2)\,dx = \sqrt{\pi}, \\
   \int_{-\infty}^{\infty} \exp(-x^2/2)\,dx = \sqrt{2\pi} ,
   \end{gathered}
   $$
   and $\int_0^\infty \exp(-x^2/2)\,dx = \int_{-\infty}^0 \exp(-x^2/2)\,dx = \sqrt{2\pi}/2$.
:::

## 직관

$\exp(-x^2)$의 원시함수를 아는 함수의 식으로 적어 미적분의 기본정리를 쓰는 길 대신, 이 항목은 이 적분을 값을 아는 수 둘 사이에 끼웁니다.

[[exponential-and-power-squeeze|지수함수를 거듭제곱으로 끼우기]]에 의해 $\exp(-x^2)$는 아래로는 $(1 - x^2/n)^n$으로, 위로는 $(1 + x^2/n)^{-n}$으로 눌립니다. 이 두 함수는 적분할 수 있습니다. 앞의 것은 $x = \sqrt{n}\sin\theta$로 치환하면 $(\cos\theta)^{2n+1}$의 적분이 되고, 뒤의 것은 [[integral-of-inverse-powers-of-one-plus-square|1 + t²의 음의 거듭제곱의 이상적분]]에 의해 $(\cos\theta)^{2n-2}$의 적분이 됩니다. 그래서 가우스 적분은 두 월리스 적분 $\sqrt{n}\,W_{2n+1}$과 $\sqrt{n}\,W_{2n-2}$ 사이에 끼입니다((1), (2)).

$n$이 커지면 두 끝이 같은 수로 다가갑니다. 월리스 적분은 대략 $\sqrt{\pi/(2m)}$이므로 $\sqrt{n}\,W_{2n+1}$과 $\sqrt{n}\,W_{2n-2}$는 둘 다 대략 $\sqrt{\pi/4} = \sqrt{\pi}/2$입니다. 이것을 극한 없이 쓴 것이 (3)입니다. 가우스 적분의 제곱은 $n$에 기대지 않는 하나의 수인데, 그 수가 $\pi/4$보다 $(\pi/4)/(n-1)$ 넘게 떨어질 수 없다는 것이 모든 $n \ge 2$에서 성립하므로 $\pi/4$와 같을 수밖에 없습니다((4)).

(5)는 일차 치환으로 $\exp(-x^2)$의 그래프를 가로로 늘이거나 줄이고, 좌우 대칭으로 왼쪽 절반을 얻은 것입니다. $\lambda = 1/2$인 $\int_{-\infty}^{\infty}\exp(-x^2/2)\,dx = \sqrt{2\pi}$는 이 강의 뒤에서 표준정규 밀도함수의 넓이가 $1$이라는 것으로 쓰입니다.

## 증명

:::idea
(2)의 두 등식은 치환 $x = \sqrt{n}\sin\theta$와 앞 항목의 (2)를 $a = 1/n$에 쓴 것이다. (1)은 지수함수를 거듭제곱으로 끼우는 부등식을 적분하되, 위 끝은 비교 판정법으로 $[0, \infty)$ 전체에서 바로 누른다. (3)은 (1)을 제곱하고 월리스 적분의 짝을 이룬 첨자의 어림을 쓰며, (4)는 (3)과 아르키메데스 성질로 얻는다.
:::

:::hint
(4)에서는 $D = \bigl(\int_0^\infty \exp(-x^2)\,dx\bigr)^2 - \pi/4$로 두고, (3)에서 모든 $n \ge 2$에 대하여 $|D| \le (\pi/4)/(n - 1)$임을 먼저 보이세요.
:::

:::proof
"끼우기 (2)"처럼 쓴 것은 [[exponential-and-power-squeeze|지수함수를 거듭제곱으로 끼우기]]의 번호이고, "앞 항목 (2)"는 [[integral-of-inverse-powers-of-one-plus-square|1 + t²의 음의 거듭제곱의 이상적분]]의 번호, "월리스 (2)"는 [[wallis-integrals|월리스 적분]]의 번호, "월리스 어림 (5)"는 [[limit-of-wallis-integrals|월리스 적분의 어림과 극한]]의 번호, "치환 (3)"은 [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 번호, "제곱근 (2)"는 [[square-root-exists|제곱근의 존재]]의 번호이다.

**피적분함수.** 양의 실수 $\lambda$에 대하여 $h_\lambda(x) = \exp(-\lambda x^2)$으로 정한 $h_\lambda : \mathbb{R} \to \mathbb{R}$를 생각하자(이 증명 안에서만 쓰는 이름이다). $x$에서의 값이 $-\lambda x^2$인 함수는 [[continuous-function]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속함수이고, [[exponential-function|지수함수]]의 (2)에 의해 $\exp$는 연속이므로 [[composition-of-continuous-functions|연속함수의 합성]]의 (2)에 의해 $h_\lambda$는 연속함수이다. 지수함수의 (1)에 의해 그 값은 양수이다. 연속이므로 $h_\lambda$는 어느 구간에서도 국소 적분가능하고([[improper-integral|이상적분]]의 (1)의 (iii)), 닫힌구간에서 리만 적분가능하다([[continuous-implies-integrable|연속함수의 적분가능성]]의 (2)).

**2의 증명.** $n$을 자연수라 하고 $s = \sqrt{n}$으로 두면 제곱근 (1)에 의해 $0 < s$이고 $ss = n$이다.

첫째 등식. $P(x) = (1 - x^2/n)^n$으로 정한 $P : \mathbb{R} \to \mathbb{R}$는 [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (1)과 연속함수의 합성의 (2)에 의해 연속함수이다. $u(\theta) = s\sin\theta$로 정한 $u : [0, \pi/2] \to \mathbb{R}$는 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[continuously-differentiable]]의 (2), (3)에 의해 연속미분가능하고 $u'(\theta) = s\cos\theta$이다. [[change-of-variables|치환적분]]의 (2)를 구간 $\mathbb{R}$과 $f = P$, $g = u$에 쓰면
$$
\int_0^{\pi/2} P(u(\theta))\,u'(\theta)\,d\theta = \int_{u(0)}^{u(\pi/2)} P
$$
이다. [[cosine-and-sine|코사인과 사인]]의 (2)와 [[definition-of-pi|원주율]]의 (3)의 (ii)에 의해 $u(0) = 0$, $u(\pi/2) = s$이고, $0 < s$이므로 오른쪽은 [[oriented-integral]]의 정의에 의해 $[0, s]$ 위의 리만 적분 $\int_0^{\sqrt{n}} P$이다. 왼쪽의 피적분함수를 계산하면, $s^2 = n$과 코사인과 사인의 (4)의 $1 - (\sin\theta)^2 = (\cos\theta)^2$, [[power-of-a-real-number]]의 (2)에 의해
$$
\begin{aligned}
&P(u(\theta))\,u'(\theta) \\
&\quad = \bigl(1 - s^2(\sin\theta)^2/n\bigr)^n s\cos\theta \\
&\quad = \bigl(1 - (\sin\theta)^2\bigr)^n s\cos\theta \\
&\quad = s\,\bigl((\cos\theta)^2\bigr)^n \cos\theta \\
&\quad = s\,(\cos\theta)^{2n+1}
\end{aligned}
$$
이다. 월리스 (1)에 의해 $(\cos\theta)^{2n+1}$은 $[0, \pi/2]$에서 리만 적분가능하므로, [[linearity-of-the-integral|적분의 선형성]]의 (4)와 월리스 (2)에 의해 왼쪽은 $s\,W_{2n+1} = \sqrt{n}\,W_{2n+1}$이다.

둘째 등식. 앞 항목 (2)를 $a = 1/n$에 쓰면, $(1/n)x^2 = x^2/n$이므로 $[0, \infty)$ 위의 $(1 + x^2/n)^{-n}$의 이상적분은 수렴하고 값은 $W_{2n-2}/\sqrt{1/n}$이다. 제곱근 (2)에 의해 $\sqrt{1/n}\,\sqrt{n} = \sqrt{1} = 1$이므로 $(\sqrt{1/n})^{-1} = \sqrt{n}$이고, 값은 $\sqrt{n}\,W_{2n-2}$이다.

**1의 증명.** $n$을 자연수라 하자.

위 끝과 수렴. 끼우기 (3)에 의해 $[0, \infty)$의 모든 $x$에서 $0 < h_1(x) \le (1 + x^2/n)^{-n}$이다. 두 함수는 $[0, \infty)$에서 연속이므로 국소 적분가능하고, (2)에 의해 뒤의 것의 이상적분은 $\sqrt{n}\,W_{2n-2}$로 수렴한다. [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (1)의 (i)과 (iii)에 의해 $\int_0^\infty h_1$은 수렴하고
$$
0 \le \int_0^\infty \exp(-x^2)\,dx \le \sqrt{n}\,W_{2n-2}
$$
이다.

가운데. $h_1$은 $[0, \infty)$에서 $0$ 이상이고 그 이상적분이 수렴하므로, [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 $[0, \infty)$의 모든 원소 $x$에서 $\int_0^x h_1 \le \int_0^\infty h_1$이다. $x = \sqrt{n}$에 쓰면 가운데 부등식이다.

아래 끝. $[0, \sqrt{n}]$의 원소 $x$는 $|x| = x \le \sqrt{n}$이므로 끼우기 (2)에 의해 $P(x) \le h_1(x)$이다. $P$와 $h_1$은 $[0, \sqrt{n}]$에서 리만 적분가능하므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)과 (2)의 첫째 등식에 의해
$$
\begin{aligned}
\sqrt{n}\,W_{2n+1} &= \int_0^{\sqrt{n}} P \\
&\le \int_0^{\sqrt{n}} \exp(-x^2)\,dx
\end{aligned}
$$
이다. 세 부등식을 이으면 (1)이다.

**3의 증명.** $G = \int_0^\infty \exp(-x^2)\,dx$로 두자(이 증명 안에서만 쓰는 이름이다). $n \ge 2$라 하자. 월리스 (6)에 의해 $W_{2n+1}$은 양수이므로 (1)에서 $0 \le \sqrt{n}\,W_{2n+1} \le G \le \sqrt{n}\,W_{2n-2}$이다. $0$ 이상인 두 수 $p \le q$에서 $p^2 \le q^2$이므로([[power-of-a-real-number]]의 (6)의 (ii)), $(\sqrt{n})^2 = n$을 쓰면
$$
n\,(W_{2n+1})^2 \le G^2 \le n\,(W_{2n-2})^2
$$
이다. 월리스 어림 (5)에 의해 왼쪽 끝은 $\frac{\pi}{4}\cdot\frac{n}{n + 1}$ 이상이고, $n \ge 2$이므로 오른쪽 끝은 $\frac{\pi}{4}\cdot\frac{n}{n - 1}$ 이하이다.

**4의 증명.** $D = G^2 - \pi/4$로 두자. $n \ge 2$이면
$$
\begin{aligned}
\frac{\pi}{4}\cdot\frac{n}{n + 1} - \frac{\pi}{4} &= -\frac{\pi}{4}\cdot\frac{1}{n + 1}, \\
\frac{\pi}{4}\cdot\frac{n}{n - 1} - \frac{\pi}{4} &= \frac{\pi}{4}\cdot\frac{1}{n - 1}
\end{aligned}
$$
이고 $(n + 1)^{-1} < (n - 1)^{-1}$이므로, (3)에서
$$
-\frac{\pi}{4}\cdot\frac{1}{n - 1} \le D \le \frac{\pi}{4}\cdot\frac{1}{n - 1}
$$
이다. 곧 $n \ge 2$인 모든 자연수 $n$에서 $|D| \le \frac{\pi}{4}\cdot\frac{1}{n - 1}$이다.

$D \ne 0$이라 하자. 그러면 $\varepsilon = |D|\,(\pi/4)^{-1}$은 양수이고, [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $1/m < \varepsilon$인 자연수 $m$이 있다. $n = m + 1$로 두면 $n \ge 2$이고 $n - 1 = m$이므로
$$
\frac{\pi}{4}\cdot\frac{1}{n - 1} = \frac{\pi}{4}\cdot\frac{1}{m} < \frac{\pi}{4}\,\varepsilon = |D|
$$
가 되어 앞 문단과 어긋난다. 따라서 $D = 0$, 곧 $G^2 = \pi/4$이다. (1)에서 $0 \le G$이므로 제곱근 (1)의 유일성에 의해 $G = \sqrt{\pi/4}$이다. $2 \cdot 2 = 4$이므로 제곱근 (1)에 의해 $\sqrt{4} = 2$이고, 제곱근 (2)에 의해 $\sqrt{\pi/4}\cdot 2 = \sqrt{\pi/4}\,\sqrt{4} = \sqrt{\pi}$이다. 따라서 $G = \sqrt{\pi}/2$이다.

**5의 증명.** $\lambda$를 양의 실수라 하고 $m = \sqrt{\lambda}$로 두면 $0 < m$이다.

$[0, \infty)$ 위. 치환 (3)을 그 항목의 $m$, $k$, $a$, $b$를 각각 $\sqrt{\lambda}$, $0$, $0$, $\infty$로 하고 $f$를 $h_1$의 $[0, \infty)$로의 제한으로 하여 쓰면, 그 항목의 $c$, $d$는 $0$, $\infty$이다. (4)에 의해 $\int_0^\infty h_1$이 수렴하므로 $t$에서의 값이 $h_1(\sqrt{\lambda}\,t)$인 함수의 $[0, \infty)$ 위의 이상적분도 수렴하고 $\int_0^\infty h_1 = \sqrt{\lambda}\int_0^\infty h_1(\sqrt{\lambda}\,t)\,dt$이다. $(\sqrt{\lambda}\,t)^2 = \lambda t^2$이므로 $h_1(\sqrt{\lambda}\,t) = h_\lambda(t)$이고, 따라서
$$
\int_0^\infty \exp(-\lambda x^2)\,dx = \frac{1}{\sqrt{\lambda}}\cdot\frac{\sqrt{\pi}}{2}
$$
이다. 제곱근 (2)에 의해 $\sqrt{\pi/\lambda}\,\sqrt{\lambda} = \sqrt{\pi}$이므로 $\sqrt{\pi}\,(\sqrt{\lambda})^{-1} = \sqrt{\pi/\lambda}$이고, 값은 $\frac{1}{2}\sqrt{\pi/\lambda}$이다.

$(-\infty, 0]$ 위. 치환 (6)을 그 항목의 $b$, $a$, $m$, $k$를 각각 $0$, $-\infty$, $-1$, $0$으로 하고 $f$를 $h_\lambda$의 $(-\infty, 0]$으로의 제한으로 하여 쓰면, 그 항목의 $c$, $d$는 $0$, $\infty$이다. $h_\lambda(-t) = \exp(-\lambda t^2) = h_\lambda(t)$이므로, $\int_{-\infty}^0 h_\lambda$가 수렴하는 것은 정확히 $\int_0^\infty h_\lambda$가 수렴할 때이고 그때 $\int_{-\infty}^0 h_\lambda = (-(-1))\int_0^\infty h_\lambda = \int_0^\infty h_\lambda$이다. 앞 문단에 의해 둘 다 수렴하고 값은 $\frac{1}{2}\sqrt{\pi/\lambda}$이다.

$\mathbb{R}$ 위. $J = \mathbb{R}$의 원소 $0$에서 $\int_{-\infty}^0 h_\lambda$와 $\int_0^\infty h_\lambda$가 모두 수렴하므로, [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 정의에 의해 $h_\lambda$의 $\mathbb{R}$ 위의 이상적분은 수렴하고
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \exp(-\lambda x^2)\,dx \\
&\quad = \frac{1}{2}\sqrt{\frac{\pi}{\lambda}} + \frac{1}{2}\sqrt{\frac{\pi}{\lambda}} \\
&\quad = \sqrt{\frac{\pi}{\lambda}}
\end{aligned}
$$
이다. $\lambda = 1$이면 $\sqrt{\pi}$이고, $\lambda = 1/2$이면 $\pi/(1/2) = 2\pi$이므로 $\sqrt{2\pi}$이며, 그때 한쪽 적분은 $\sqrt{2\pi}/2$이다. $\blacksquare$
:::

## 예시와 반례

:::example[n = 2 와 n = 10 의 끼우기]
(1)을 $n = 2$에 쓰면 [[wallis-integrals|월리스 적분]]의 점화식 (4)로 $W_5 = \frac{4}{5}\cdot\frac{2}{3}W_1 = \frac{8}{15}$, $W_2 = \frac{\pi}{4}$이므로
$$
\begin{aligned}
0.7542 &\approx \sqrt{2}\cdot\frac{8}{15} \\
&\le \int_0^\infty \exp(-x^2)\,dx \\
&\le \sqrt{2}\cdot\frac{\pi}{4} \approx 1.1107
\end{aligned}
$$
입니다. $n = 10$이면 $W_{21} = \frac{262144}{969969}$이고 $W_{18} = \frac{12155}{131072}\,\pi$이므로, 끝의 두 수는 $\sqrt{10}\,W_{21} \approx 0.85464$와 $\sqrt{10}\,W_{18} \approx 0.92129$이고 그 사이에 (4)의 값 $\sqrt{\pi}/2 \approx 0.88623$이 있습니다. 같은 $n = 10$에서 (3)은 $0.71400 \le (\sqrt{\pi}/2)^2 \le 0.87266$이고 가운데 수는 $\pi/4 \approx 0.78540$입니다.
:::

:::counterexample[λ = 0 이면 적분이 ∞ 로 발산한다]
(5)는 $\lambda$를 양수로 둡니다. $\lambda = 0$이면 $\exp(-0 \cdot x^2) = 1$이므로 피적분함수는 값이 $1$인 상수함수이고, $0 < x$이면 $\int_0^x 1\,dt = x$입니다([[oriented-integral]]의 (4)). 이 값들은 위로 유계가 아니므로 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 $\int_0^\infty$는 $\infty$로 발산합니다. 식 $\sqrt{\pi/\lambda}$도 $\lambda = 0$에서 분모가 $0$입니다. 증명에서는 $0 < \lambda$가 제곱근 $\sqrt{\lambda}$를 기울기가 양수인 일차 치환에 쓰는 데 필요했습니다.
:::

## 역사와 맥락

Schatz 의 해설(arXiv:2209.12670)은 이 적분이 확률론에서 하는 역할 때문에 확률 적분(probability integral)이라 불린다고 적습니다. Grinstead 와 Snell 의 확률 교과서는 정규 밀도의 넓이가 $1$이라는 것이 전혀 당연하지 않다고 적고, 그 넓이에 대해서는 'It can be shown that the area under any normal density equals 1' 이라 적습니다. 이 강의는 그 넓이를 (5)의 $\int_{-\infty}^{\infty}\exp(-x^2/2)\,dx = \sqrt{2\pi}$로 셉니다.

Teo 의 해석학 교재는 이 적분의 제곱을 평면 위의 이중적분으로 보고 극좌표로 바꾸어 계산합니다. 이 사이트는 그 길을 싣지 않고, Schatz 의 해설이 Spivak 의 미적분학 교재의 연습문제를 변형해 소개하는 길을 따릅니다. 그 길은 월리스 적분만 씁니다. 같은 해설은 월리스 곱과 가우스 적분의 값 가운데 하나를 증명하면 다른 하나도 따라 나온다는 것을 보입니다.

## 확인 질문

:::check[(1)의 위 끝을 n = 1 에 쓰면 무엇을 얻는가? (3)은 왜 n = 1 에 쓸 수 없는가?]
$n = 1$이면 위 끝은 $\sqrt{1}\,W_0 = \pi/2$이므로 $\int_0^\infty \exp(-x^2)\,dx \le \pi/2$를 얻습니다. 아래 끝은 $W_3 = 2/3$입니다. (3)의 오른쪽 끝 $\frac{\pi}{4}\cdot\frac{n}{n - 1}$은 $n = 1$에서 분모가 $0$이라 뜻이 없습니다. 증명에서 그 끝은 [[limit-of-wallis-integrals|월리스 적분의 어림과 극한]]의 (5)의 둘째 부등식에서 오는데, 그것은 첨자 $2n - 2$가 $1$ 이상일 때의 어림 $(W_m)^2 \le \pi/(2m)$을 쓰므로 $n \ge 2$가 필요합니다. $n = 1$의 위 끝을 제곱하면 $\pi^2/4 \approx 2.47$로, $\pi/4$와 비교할 만한 어림이 되지 못합니다.
:::

:::check[(5)로 ∫_(−∞)^∞ exp(−2x²) dx 를 구하면 얼마인가?]
$\lambda = 2$이므로 값은 $\sqrt{\pi/2}$입니다. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{\pi/2} = \sqrt{2\pi/4} = \sqrt{2\pi}/2$이므로, 이것은 $\int_{-\infty}^{\infty}\exp(-x^2/2)\,dx = \sqrt{2\pi}$의 절반입니다. $\exp(-2x^2)$는 $\exp(-x^2/2)$의 그래프를 가로로 $1/2$배 줄인 것이기 때문입니다.
:::
