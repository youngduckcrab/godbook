---
title: 표준정규 밀도함수
title_en: Standard Normal Density Function
aliases: [표준정규 밀도, 종 모양 곡선, "φ(x) = exp(−x²/2)/√(2π)", standard normal density, standard normal density function]
kind: definition
field: probability
msc: ["60E05", "26A06"]
level: undergrad
summary: "x 에서의 값이 φ(x) = exp(−x²/2)/√(2π) 인 함수를 표준정규 밀도함수라 한다. φ(x) 는 양수이고 짝함수이며 실수 전체 위의 적분이 1 이다. φ′(x) = −xφ(x) 이고 |φ′(x)| ≤ 1/√(2π) 이므로 |φ(x) − φ(y)| ≤ |x − y|/√(2π) 이다. φ(x) 는 |x| 가 커질수록 작아지고 최댓값은 φ(0) = 1/√(2π) 이며, 모든 m 에서 xᵐφ(x) 는 ±∞ 에서 0 으로 수렴한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, exponential-function, laws-of-exponential-function, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, power-function-is-continuous, derivative, derivative-rules, derivative-of-power, chain-rule, continuously-differentiable, mean-value-theorem, limit-at-infinity, improper-integral, improper-integral-on-open-interval, properties-of-improper-integrals, exponential-and-power-squeeze, gaussian-integral]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절 첫머리, 표준정규 밀도의 정의 p.325 (prob.txt 16436–16446줄); 5.2 Important Densities, Normal Density p.212–213 (10728–10754줄); 6.3 Continuous Random Variables, Example 6.27 p.273–274 (13827–13865줄)"
    checked: original
    note: "출처는 9.1절에서 μ = 0, σ = 1 인 정규 밀도를 'the standard normal density' 라 부르고 φ(x) = e^{−x²/2}/√(2π) 로 쓴 뒤 'It can be shown that the area under any normal density equals 1' 이라 적는다(p.325). 이 항목의 정의와 이름, 기호는 이것을 따르고, (2)는 그 넓이를 이 사이트의 가우스 적분 항목의 (5)로 센 것이다. 5.2절은 정규 밀도가 밀도 함수라는 것, 곧 실수 전체 위의 적분이 1 이라는 것이 'not at all obvious' 라고 적는다(p.212–213). Example 6.27 은 이 밀도로 분산을 부분적분으로 계산하면서 경계항에 대하여 'as x → ±∞, e^{−x²/2} gets small more quickly than x gets large' 라고 적는다(p.274). 이 항목의 (6)은 그 경계항이 0 으로 간다는 것을 모든 거듭제곱 xᵐ 에 대하여 상수를 밝힌 부등식으로 보인 것이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 반정수 감마값, 적률, 꼬리 어림을 수치로 재계산"
---

:::statement
지수함수 $\exp$는 [[exponential-function]]의 것이고, 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이며, 절댓값은 [[absolute-value]]의 것이다. 미분가능과 도함수는 [[derivative]]의 것이고, 연속미분가능은 [[continuously-differentiable]]의 것이다. $\infty$와 $-\infty$에서의 수렴은 [[limit-at-infinity|무한대에서의 극한]]의 것이고, 한 끝이 이상인 이상적분은 [[improper-integral|이상적분]]의 것이며, 양 끝이 이상인 적분 $\int_{-\infty}^{\infty}$는 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다. $x^m$($m$은 $0$ 이상인 정수)은 [[power-of-a-real-number]]의 거듭제곱이다.

**표준정규 밀도함수.** 실수 $x$마다
$$
\varphi(x) = \frac{1}{\sqrt{2\pi}}\exp\Bigl(-\frac{x^2}{2}\Bigr)
$$
로 정한다. $x$에서의 값이 $\varphi(x)$인 함수 $\mathbb{R} \to \mathbb{R}$를 **표준정규 밀도함수**(standard normal density function)라 한다. 기호 $\varphi$는 늘 실수 인자와 함께 $\varphi(x)$, $\varphi(0)$처럼 쓴다. 정수론의 오일러 함수 $\varphi(n)$과는 같은 글자이지만 다른 함수이다.

다음이 성립한다. 아래에서 $x$, $y$는 실수이다.

1. (양수이고 짝함수) $0 < \varphi(x)$이고 $\varphi(-x) = \varphi(x)$이다.
2. (넓이가 $1$) 표준정규 밀도함수의 $\mathbb{R}$ 위의 이상적분은 양 끝이 이상인 적분의 뜻으로 수렴하고
   $$
   \int_{-\infty}^{\infty} \varphi(x)\,dx = 1
   $$
   이다. 모든 실수 $a$에서 $\int_{-\infty}^{a}\varphi(x)\,dx$와 $\int_a^\infty \varphi(x)\,dx$는 수렴하고 그 합은 $1$이며, 특히
   $$
   \int_{-\infty}^{0}\varphi(x)\,dx = \int_0^\infty \varphi(x)\,dx = \frac{1}{2}
   $$
   이다.
3. (도함수) 표준정규 밀도함수는 미분가능하고 연속미분가능하며, 모든 실수 $x$에서
   $$
   \varphi'(x) = -x\,\varphi(x)
   $$
   이다.
4. (도함수의 어림과 립시츠 부등식) 모든 실수 $x$에서 $|x|\exp(-x^2/2) \le 1$이고
   $$
   |\varphi'(x)| \le \frac{1}{\sqrt{2\pi}}
   $$
   이다. 따라서 모든 실수 $x$, $y$에서
   $$
   |\varphi(x) - \varphi(y)| \le \frac{|x - y|}{\sqrt{2\pi}}
   $$
   이다.
5. (최댓값과 단조) $|x| \le |y|$이면 $\varphi(y) \le \varphi(x)$이고, $|x| < |y|$이면 $\varphi(y) < \varphi(x)$이다. 특히
   $$
   0 < \varphi(x) \le \varphi(0) = \frac{1}{\sqrt{2\pi}}
   $$
   이고, 등호는 정확히 $x = 0$일 때 성립한다.
6. (끝에서 $0$으로) $m$을 $0$ 이상인 정수라 하자.
   - (i) $|x| \ge 1$인 모든 실수 $x$에서
     $$
     0 < |x|^m\varphi(x) \le \frac{(2m + 2)^{m+1}}{\sqrt{2\pi}\;x^2}
     $$
     이다.
   - (ii) $x$에서의 값이 $x^m\varphi(x)$인 함수 $\mathbb{R} \to \mathbb{R}$는 $\infty$에서 $0$으로 수렴하고 $-\infty$에서 $0$으로 수렴한다. 특히 $\varphi(x)$와 $x\varphi(x)$는 $\pm\infty$에서 $0$으로 수렴한다.
   - (iii) $x$에서의 값이 $\varphi(x)/x$인 함수 $(0, \infty) \to \mathbb{R}$는 $\infty$에서 $0$으로 수렴하고, $1 \le x$이면 $0 < \varphi(x)/x \le \varphi(x)$이다.
:::

:::english
The exponential function $\exp$ is that of the entry on the exponential function, the square root $\sqrt{a}$ is that of the entry on the existence of square roots, and the absolute value is that of the entry on absolute values. Differentiability and derivatives are those of the entry on derivatives, and continuous differentiability is that of the entry on continuously differentiable functions. Convergence at $\infty$ and $-\infty$ is that of the entry on limits at infinity, the improper integral with one improper end is that of the entry on improper integrals, and the integral $\int_{-\infty}^{\infty}$ with both ends improper is that of the entry on integrals improper at both ends. $x^m$ ($m$ an integer $\ge 0$) is the power of a real number.

**Standard normal density function.** For every real number $x$ let
$$
\varphi(x) = \frac{1}{\sqrt{2\pi}}\exp\Bigl(-\frac{x^2}{2}\Bigr).
$$
The function $\mathbb{R} \to \mathbb{R}$ whose value at $x$ is $\varphi(x)$ is called the **standard normal density function**. The symbol $\varphi$ is always written with a real argument, as in $\varphi(x)$ or $\varphi(0)$. It is the same letter as Euler's function $\varphi(n)$ of number theory, but a different function.

The following hold, where $x$ and $y$ are real numbers.

1. (Positive and even) $0 < \varphi(x)$ and $\varphi(-x) = \varphi(x)$.
2. (Area $1$) The improper integral of the standard normal density function over $\mathbb{R}$ converges in the sense of integrals improper at both ends, and
   $$
   \int_{-\infty}^{\infty} \varphi(x)\,dx = 1.
   $$
   For every real number $a$, $\int_{-\infty}^{a}\varphi(x)\,dx$ and $\int_a^\infty \varphi(x)\,dx$ converge and their sum is $1$; in particular
   $$
   \int_{-\infty}^{0}\varphi(x)\,dx = \int_0^\infty \varphi(x)\,dx = \frac{1}{2}.
   $$
3. (Derivative) The standard normal density function is differentiable and continuously differentiable, and for every real number $x$
   $$
   \varphi'(x) = -x\,\varphi(x).
   $$
4. (Bound on the derivative and Lipschitz inequality) For every real number $x$, $|x|\exp(-x^2/2) \le 1$ and
   $$
   |\varphi'(x)| \le \frac{1}{\sqrt{2\pi}}.
   $$
   Hence for all real numbers $x$, $y$,
   $$
   |\varphi(x) - \varphi(y)| \le \frac{|x - y|}{\sqrt{2\pi}}.
   $$
5. (Maximum and monotonicity) If $|x| \le |y|$ then $\varphi(y) \le \varphi(x)$, and if $|x| < |y|$ then $\varphi(y) < \varphi(x)$. In particular
   $$
   0 < \varphi(x) \le \varphi(0) = \frac{1}{\sqrt{2\pi}},
   $$
   with equality exactly when $x = 0$.
6. (Tending to $0$ at the ends) Let $m$ be an integer $\ge 0$.
   - (i) For every real number $x$ with $|x| \ge 1$,
     $$
     0 < |x|^m\varphi(x) \le \frac{(2m + 2)^{m+1}}{\sqrt{2\pi}\;x^2}.
     $$
   - (ii) The function $\mathbb{R} \to \mathbb{R}$ whose value at $x$ is $x^m\varphi(x)$ converges to $0$ at $\infty$ and converges to $0$ at $-\infty$. In particular $\varphi(x)$ and $x\varphi(x)$ converge to $0$ at $\pm\infty$.
   - (iii) The function $(0, \infty) \to \mathbb{R}$ whose value at $x$ is $\varphi(x)/x$ converges to $0$ at $\infty$, and $0 < \varphi(x)/x \le \varphi(x)$ when $1 \le x$.
:::

## 직관

표준정규 밀도함수의 그래프는 $0$을 가운데 두고 좌우가 같은 종 모양입니다. 가장 높은 곳은 $x = 0$에서 높이 $1/\sqrt{2\pi} \approx 0.399$이고, $|x|$가 커질수록 낮아집니다((1), (5)). 앞의 상수 $1/\sqrt{2\pi}$는 그래프 아래의 넓이를 정확히 $1$로 맞추려고 붙인 것입니다. [[gaussian-integral|가우스 적분]]에 의해 $\exp(-x^2/2)$ 아래의 넓이는 $\sqrt{2\pi}$이기 때문입니다((2)).

$\exp(-x^2/2)$는 $|x|$가 커지면 $x$의 어떤 거듭제곱보다도 빨리 작아집니다. 그래서 $x^m$을 곱해도 끝에서는 $0$으로 갑니다((6)). 이 사실은 부분적분에서 경계항이 사라지는 데 쓰입니다. 또 기울기 $\varphi'(x) = -x\varphi(x)$는 $x$가 클 때 $x$가 커지는 것보다 $\varphi(x)$가 작아지는 것이 이겨서, 기울기의 크기가 어디서나 $1/\sqrt{2\pi}$를 넘지 않습니다((4)). 그래서 가까운 두 점에서 $\varphi$의 값은 거리의 $1/\sqrt{2\pi}$배 넘게 다르지 않습니다.

## 증명

:::idea
(1)과 (5)는 지수함수가 양수이고 순증가라는 것에서, (2)는 가우스 적분의 $\lambda = 1/2$인 경우에 상수를 곱해서, (3)은 연쇄법칙으로 얻는다. (4)는 $|x| \le 1 + x^2/2 \le \exp(x^2/2)$와 평균값 정리로, (6)은 $1 + y/n \le \exp(y/n)$을 $n = m + 1$제곱한 부등식으로 얻는다.
:::

:::hint
(4)의 앞의 부등식은 $(|x| - 1)^2 \ge 0$을 펼쳐 보면 나옵니다.
:::

:::proof
"지수함수 (2)"처럼 쓴 것은 [[exponential-function|지수함수]]의 번호이고, "덧셈 법칙 (4)"는 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 번호, "거듭제곱 (6)"은 [[power-of-a-real-number]]의 번호, "절댓값 (5)"는 [[absolute-value]]의 번호, "끼우기 (1)"은 [[exponential-and-power-squeeze|지수함수를 거듭제곱으로 끼우기]]의 번호이다. $\kappa = 1/\sqrt{2\pi}$로 둔다(이 증명 안에서만 쓰는 이름이다). 제곱근의 존재의 (1)에 의해 $0 < \sqrt{2\pi}$이므로 $0 < \kappa$이다. 따라서 $\varphi(x) = \kappa\exp(-x^2/2)$이다.

**1의 증명.** 지수함수 (1)에 의해 $0 < \exp(-x^2/2)$이고 $0 < \kappa$이므로 $0 < \varphi(x)$이다. $(-x)^2 = x^2$이므로 $\varphi(-x) = \varphi(x)$이다.

**2의 증명.** [[gaussian-integral|가우스 적분]]의 (5)를 $\lambda = 1/2$에 쓰면, $\exp(-x^2/2)$의 $\mathbb{R}$ 위의 이상적분이 양 끝이 이상인 적분의 뜻으로 수렴하고 값은 $\sqrt{2\pi}$이며, $\int_{-\infty}^0$과 $\int_0^\infty$는 각각 $\sqrt{2\pi}/2$이다. [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i)을 상수 $\kappa$에 쓰면 $\int_{-\infty}^{\infty}\varphi(x)\,dx = \kappa\sqrt{2\pi} = 1$이고, 같은 항목의 (1)과 (5)에 의해 $\int_0^\infty\varphi(x)\,dx = \int_{-\infty}^0\varphi(x)\,dx = \kappa\sqrt{2\pi}/2 = 1/2$이다. 실수 $a$가 주어지면, [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (1)을 나누는 점 $0$과 $a$에 쓴다. 나누는 점 $0$에서 두 조각이 수렴하므로, 나누는 점 $a$에서도 $\int_{-\infty}^a\varphi(x)\,dx$와 $\int_a^\infty\varphi(x)\,dx$가 수렴하고 그 합은 나누는 점 $0$에서의 합 $1/2 + 1/2 = 1$과 같다.

**3의 증명.** $u(x) = -x^2/2$로 정한 $u : \mathbb{R} \to \mathbb{R}$는 [[derivative-of-power|거듭제곱 함수의 미분]]의 (1)과 [[derivative-rules|미분법]]의 (1)에 의해 미분가능하고 $u'(x) = -\frac{1}{2}\cdot 2x = -x$이다. 지수함수 (3)에 의해 $\exp$는 미분가능하고 $\exp' = \exp$이다. [[chain-rule|연쇄법칙]]의 (2)에 의해 $\exp \circ u$는 미분가능하고 그 도함수는 $x$에서 $\exp(u(x))\,u'(x) = -x\exp(-x^2/2)$이며, 미분법의 (1)로 $\kappa$를 곱하면 $\varphi'(x) = -x\,\varphi(x)$이다. $x$와 $\varphi(x)$는 $x$의 연속함수이므로([[continuous-function]]의 (4), [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (1), 지수함수 (2), [[composition-of-continuous-functions|연속함수의 합성]]의 (2), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)) 그 곱의 $-1$배인 도함수도 연속이고, 표준정규 밀도함수는 연속미분가능하다.

**4의 증명.** 절댓값 (5)에 의해 $|x|^2 = |x|\,|x| = x^2$이고, $0 \le (|x| - 1)^2 = x^2 - 2|x| + 1$이므로 $|x| \le (1 + x^2)/2 \le 1 + x^2/2$이다. 덧셈 법칙 (4)를 $x^2/2$에 쓰면 $1 + x^2/2 \le \exp(x^2/2)$이다. 따라서 $|x| \le \exp(x^2/2)$이고, 양변에 양수 $\exp(-x^2/2)$를 곱하면 덧셈 법칙의 (1)에 의해 $\exp(x^2/2)\exp(-x^2/2) = \exp(0) = 1$이므로 $|x|\exp(-x^2/2) \le 1$이다. (3)과 절댓값의 (4)에 의해
$$
\begin{aligned}
|\varphi'(x)| &= |x|\,\varphi(x) \\
&= \kappa\,|x|\exp(-x^2/2) \le \kappa
\end{aligned}
$$
이다.

립시츠 부등식. $x = y$이면 두 변이 모두 $0$이다. $x \ne y$이면 둘 가운데 작은 것을 $a$, 큰 것을 $b$라 하자. 표준정규 밀도함수를 $[a, b]$로 제한한 것은 연속이고 $(a, b)$에서 미분가능하므로([[continuous-function]]의 (5)), [[mean-value-theorem|평균값 정리]]에 의해 $\varphi(b) - \varphi(a) = \varphi'(c)\,(b - a)$인 $c \in (a, b)$가 있다. 절댓값의 (4)와 위의 어림에 의해
$$
\begin{aligned}
|\varphi(x) - \varphi(y)| &= |\varphi'(c)|\,(b - a) \\
&\le \kappa\,|x - y|
\end{aligned}
$$
이다.

**5의 증명.** $|x| \le |y|$이면 거듭제곱 (6)의 (ii)와 절댓값 (5)에 의해 $x^2 = |x|^2 \le |y|^2 = y^2$이므로 $-y^2/2 \le -x^2/2$이고, 지수함수 (2)에 의해 $\exp(-y^2/2) \le \exp(-x^2/2)$이며, $0 < \kappa$를 곱하면 $\varphi(y) \le \varphi(x)$이다. $|x| < |y|$이면 같은 항목들의 순증가 쪽 문장에 의해(거듭제곱 (6)의 (ii)의 둘째 문장, 지수함수 (2)의 첫째 동치) 모든 부등식이 등호 없이 성립한다. $|0| = 0 \le |x|$이므로 $\varphi(x) \le \varphi(0)$이고, $x \ne 0$이면 $|0| < |x|$이므로 $\varphi(x) < \varphi(0)$이다. 지수함수 (1)의 $\exp(0) = 1$에 의해 $\varphi(0) = \kappa$이다.

**6의 증명.** $m$을 $0$ 이상인 정수라 하고 $n = m + 1$, $N = 2m + 2 = 2n$으로 두자.

(i) $|x| \ge 1$이라 하고 $y = x^2/2$로 두자. $0 \le y$이므로 끼우기 (1)의 (ii)에 의해 $(1 + y/n)^n \le \exp(y)$이다. $0 \le y/n \le 1 + y/n$이므로 거듭제곱 (6)의 (ii)에 의해 $(y/n)^n \le (1 + y/n)^n$이다. $y/n = x^2/N$이고 거듭제곱 (2)의 (ii), (iii)과 (3)에 의해 $(x^2/N)^n = x^{2n}(N^n)^{-1}$이므로
$$
x^{2n} \le N^n\exp(x^2/2)
$$
이다. 양변에 양수 $\exp(-x^2/2)$를 곱하고 $\exp(x^2/2)\exp(-x^2/2) = 1$을 쓰면 $x^{2n}\exp(-x^2/2) \le N^n$이다. 절댓값 (5)와 거듭제곱 (2)의 (ii)에 의해 $x^{2n} = (x^2)^n = (|x|^2)^n = |x|^{2n} = |x|^m\,|x|^{n+1}$이고($2n = m + (n + 1)$), $1 \le |x|$이므로 거듭제곱 (6)의 (ii)와 (2)의 (iv)에 의해 $1 = 1^{n-1} \le |x|^{n-1}$이고, 거듭제곱 (2)의 (i)에 의해 $|x|^{n+1} = |x|^2\,|x|^{n-1} \ge |x|^2 = x^2 > 0$이다($n - 1 = m \ge 0$). 따라서
$$
\begin{aligned}
&|x|^m\exp(-x^2/2)\,x^2 \\
&\quad \le |x|^m|x|^{n+1}\exp(-x^2/2) \\
&\quad = x^{2n}\exp(-x^2/2) \le N^n
\end{aligned}
$$
이고, $x^2$으로 나누고 $\kappa$를 곱하면 $|x|^m\varphi(x) \le \kappa N^n/x^2$이다. $0 < |x|^m$과 (1)에 의해 왼쪽은 양수이다.

(ii) 거듭제곱 (4)와 절댓값의 (4)에 의해 $|x^m\varphi(x) - 0| = |x|^m\varphi(x)$이다. 양의 실수 $\varepsilon$이 주어지면 $K$를 $1$보다 크고 $\kappa N^n/\varepsilon$보다도 큰 실수, 예를 들어 $K = 1 + \kappa N^n/\varepsilon$으로 두자. $K < x$이면 $1 \le |x|$이고 $x^2 \ge x > K > \kappa N^n/\varepsilon$이므로, (i)에 의해 $|x|^m\varphi(x) \le \kappa N^n/x^2 < \varepsilon$이다. 따라서 $x^m\varphi(x)$는 $\infty$에서 $0$으로 수렴한다. $x < -K$이면 $|x| = -x > K$이므로 같은 계산으로 $|x|^m\varphi(x) < \varepsilon$이고, $-\infty$에서도 $0$으로 수렴한다. $m = 0$, $m = 1$이 특히의 두 함수이다.

(iii) $1 \le x$이면 $0 < \varphi(x)$이고 $0 < x^{-1} \le 1$이므로 $0 < \varphi(x)/x \le \varphi(x)$이다. 양의 실수 $\varepsilon$이 주어지면 (ii)의 $m = 0$에 의해 실수 $K$가 있어 $K < x$이면 $\varphi(x) < \varepsilon$이다. $K' = \max\{K, 1\}$로 두면 $K' < x$인 $(0, \infty)$의 모든 $x$에서 $|\varphi(x)/x - 0| \le \varphi(x) < \varepsilon$이다.
:::

## 예시와 반례

:::example[몇 점에서의 값]
$\kappa = 1/\sqrt{2\pi}$로 쓰면 $\varphi(0) = \kappa \approx 0.39894$, $\varphi(\pm 1) = \kappa\exp(-1/2) \approx 0.24197$, $\varphi(\pm 2) = \kappa\exp(-2) \approx 0.05399$, $\varphi(\pm 3) = \kappa\exp(-9/2) \approx 0.00443$입니다. $x = 0$에서 $1$만큼 멀어지면 높이가 약 $0.61$배, $2$만큼이면 약 $0.14$배, $3$만큼이면 약 $0.011$배가 됩니다. 도함수의 크기 $|\varphi'(x)| = |x|\varphi(x)$는 $x = 1$에서 약 $0.24197$, $x = 2$에서 약 $0.10798$, $x = 3$에서 약 $0.01330$으로, (4)의 상수 $\kappa \approx 0.39894$보다 모두 작습니다.
:::

:::counterexample[상수 1/√(2π) 를 빼면 넓이가 1 이 아니다]
$\exp(-x^2/2)$ 자체의 $\mathbb{R}$ 위의 적분은 [[gaussian-integral|가우스 적분]]의 (5)에 의해 $\sqrt{2\pi} \approx 2.5066$이고 $1$이 아닙니다. 마찬가지로 $\exp(-x^2)$의 적분은 $\sqrt{\pi} \approx 1.7725$입니다. 넓이를 $1$로 하려면 지수의 $x^2/2$에 맞는 상수 $1/\sqrt{2\pi}$를 곱해야 하고, $\exp(-x^2)$에는 $1/\sqrt{\pi}$를 곱해야 합니다.
:::

## 역사와 맥락

Grinstead 와 Snell 의 확률 교과서는 이 함수를 표준정규 밀도(standard normal density)라 부르고 $\varphi(x)$로 씁니다. 그 책은 넓이가 $1$이라는 것을 증명 없이 적고, 다른 곳에서 그것이 전혀 당연하지 않다고 덧붙입니다. 이 강의는 그 넓이를 월리스 적분으로 얻은 [[gaussian-integral|가우스 적분]]으로 셉니다. 같은 책의 분산 계산은 끝에서 $x\exp(-x^2/2)$가 $0$으로 간다는 것을 말로만 적는데, (6)이 그것을 상수를 밝힌 부등식으로 보입니다.

## 확인 질문

:::check[(4)의 상수 1/√(2π) 는 |φ′(x)| 의 최댓값인가?]
아닙니다. (4)의 증명은 $|x| \le (1 + x^2)/2$와 $(1 + x^2)/2 \le 1 + x^2/2$, $1 + x^2/2 \le \exp(x^2/2)$를 이어 붙였는데, 가운데 부등식은 $(1 + x^2)/2 = 1/2 + x^2/2$이므로 모든 $x$에서 등호 없이 성립합니다. 그래서 모든 $x$에서 $|x| < \exp(x^2/2)$이고 $|\varphi'(x)| = |x|\varphi(x) < 1/\sqrt{2\pi}$이어서, 이 상수는 $|\varphi'(x)|$의 값이 되는 일이 없습니다. 실제로 $|\varphi'(1)| = \varphi(1) \approx 0.24197$은 $1/\sqrt{2\pi} \approx 0.39894$보다 작고, (4)는 쉬운 상수로 위에서 누를 뿐입니다.
:::

:::check[(6)의 (i)을 m = 0, x = 1 에 쓰면 어떤 부등식인가?]
$(2 \cdot 0 + 2)^{1} = 2$이므로 $\varphi(1) \le 2/\sqrt{2\pi} \approx 0.79788$입니다. 실제 값 $\varphi(1) \approx 0.24197$은 이보다 작고, (5)의 $\varphi(1) \le \varphi(0) \approx 0.39894$가 더 좁은 어림입니다. (6)의 (i)은 $x$가 클 때 $1/x^2$처럼 작아진다는 꼴을 주는 데 쓰입니다.
:::
