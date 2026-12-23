---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "20.5절 Exercises, 연습문제 3 (pp.256–257) — 문제 '지수함수의 값의 대수적 독립 판정'에서 쓰는 사실과 관련이 있다(1, √2, √3, √6 이 이루는 ℚ 위의 벡터공간의 차원과 기저를 묻는다)"
added: 2026-12-23
---

:::exercise[대수적 수와 초월수 가르기]
다음 수가 대수적 수인지 초월수인지 정하고 까닭을 써라.

1. $\ln(3 + 2\sqrt{2})$
2. $\dfrac{\ln(3 + 2\sqrt{2})}{\ln(1 + \sqrt{2})}$
3. $\cosh(\ln 3)$
4. $\arccos\dfrac{\sqrt{2}}{3}$
5. $(\cos\sqrt{2})^2 - (\sin\sqrt{2})^2$
6. $e^{\sqrt{3} + \ln 2}$
:::

:::solution
대수적 수의 사칙연산이 대수적 수라는 것은 [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)이고, 유리수의 제곱근은 같은 항목의 (2)의 (ii)에 의해 대수적 수이다.

**1.** 초월수이다. $3 + 2\sqrt{2}$는 $1$이 아닌 양의 실수이고 대수적 수이므로 [[transcendence-of-logarithms|로그의 초월성]]의 (2)를 쓴다.

**2.** 대수적 수이다. $(1 + \sqrt{2})^2 = 3 + 2\sqrt{2}$이므로 [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 분자는 $2\ln(1 + \sqrt{2})$이다. $1 + \sqrt{2} \ne 1$이므로 분모는 $0$이 아니고 값은 $2$이다.

**3.** 대수적 수이다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 정의에 의해 값은 $\dfrac{1}{2}\Bigl(3 + \dfrac{1}{3}\Bigr) = \dfrac{5}{3}$이다. $\ln 3$은 초월수이므로 [[transcendence-of-trigonometric-values|삼각함수와 쌍곡함수의 값의 초월성]]의 (2)와 어긋나지 않는다.

**4.** 초월수이다. $\dfrac{\sqrt{2}}{3}$은 $-1$ 이상이고 $1$보다 작은 대수적 수이므로 같은 항목의 (4)를 쓴다.

**5.** 초월수이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 값은 $\cos(2\sqrt{2})$이고, $2\sqrt{2}$는 $0$이 아닌 대수적 수이므로 삼각함수와 쌍곡함수의 값의 초월성의 (1)을 쓴다.

**6.** 초월수이다. 값은 $2e^{\sqrt{3}}$이다. [[hermite-lindemann-theorem|에르미트–린데만 정리]]의 (3)에 의해 $e^{\sqrt{3}}$은 초월수이고, 초월수의 $2$배는 초월수이다([[arithmetic-of-transcendental-numbers|초월수의 계산]]의 (1)의 (ii)).
:::

:::exercise[쌍곡사인의 값이 주어진 수]
실수 $x$에 대하여 $\sinh y = x$인 실수 $y$는 정확히 하나이다.

1. $x$가 $0$이 아닌 대수적 수이면 $y$는 초월수임을 보여라.
2. $x$가 초월수일 때, $y$가 대수적 수인 예와 $y$가 초월수인 예를 하나씩 들어라.
:::

:::solution
$y$가 정확히 하나라는 것은 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (6)이다.

**1.** $\sinh 0 = 0$이므로 $x \ne 0$이면 $y \ne 0$이다. $y$가 대수적 수라면 [[transcendence-of-trigonometric-values|삼각함수와 쌍곡함수의 값의 초월성]]의 (2)에 의해 $x = \sinh y$가 초월수가 되어 어긋난다.

로그로 볼 수도 있다. 같은 (6)에 의해 $y = \ln\bigl(x + \sqrt{x^2 + 1}\bigr)$이다. 로그 안의 수는 양의 대수적 수이고, $y \ne 0$이므로 $1$이 아니다. 따라서 [[transcendence-of-logarithms|로그의 초월성]]의 (2)에 의해 $y$는 초월수이다.

**2.** $y = 1$이면 $y$는 대수적 수이고 $x = \sinh 1$은 삼각함수와 쌍곡함수의 값의 초월성의 (2)에 의해 초월수이다.

$y = 1 + \ln 2$이면 로그의 초월성의 (4)에 의해 $y$는 초월수이다. 이때 $\exp(y) = 2e$이므로
$$
x = \frac{1}{2}\Bigl(2e - \frac{1}{2e}\Bigr) = \frac{4e^2 - 1}{4e}
$$
이다. $x$가 대수적 수라면 $e$는 상수 다항식이 아닌 $4X^2 - 4xX - 1 \in \mathbb{A}[X]$의 근이므로 [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (2)의 (i)에 의해 대수적 수가 된다. 이것은 $e$가 초월수라는 것([[hermite-lindemann-theorem|에르미트–린데만 정리]]의 (3))과 어긋나므로 $x$는 초월수이다.
:::

:::exercise[방정식 x + ln x = c]
1. 모든 실수 $c$에 대하여 $x + \ln x = c$인 양의 실수 $x$가 정확히 하나 있음을 보여라.
2. $c$가 대수적 수일 때, 1의 $x$가 대수적 수인 것은 정확히 $c = 1$일 때임을 보여라.
:::

:::solution
$f(x) = x + \ln x$로 정한 함수 $f : \mathbb{R}_{>0} \to \mathbb{R}$를 생각한다.

**1.** $x < x'$이면 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln x < \ln x'$이므로 $f(x) < f(x')$이다. 따라서 해는 많아야 하나이다.

$|c| + 1 < n$인 자연수 $n$을 잡는다([[archimedean-property|아르키메데스 성질]]의 (1)). $\ln(e^{-n}) = -n$이고 $0 < e^{-n} < 1$이므로
$$
\begin{aligned}
f(e^{-n}) &= e^{-n} - n < 1 - n \\
&< -|c| \le c
\end{aligned}
$$
이고, $f(e^n) = e^n + n > n > c$이다. $\ln$은 연속함수이므로(자연로그의 (2)) $f$는 $[e^{-n}, e^n]$에서 연속이다. [[intermediate-value-theorem|사잇값 정리]]의 (1)과 (3)에 의해 $f(x) = c$인 $x$가 있다.

**2.** $c = 1$이면 $f(1) = 1 + \ln 1 = 1$이므로 $x = 1$이고 이것은 대수적 수이다. 거꾸로 $x$가 대수적 수라 하자. $x \ne 1$이면 [[transcendence-of-logarithms|로그의 초월성]]의 (4)를 $\alpha = x$에 써서 $c = x + \ln x$가 초월수가 되어 가정과 어긋난다. 따라서 $x = 1$이고 $c = f(1) = 1$이다.
:::

:::exercise[지수함수의 값의 대수적 독립 판정]
다음 열이 대수적으로 독립인지 정하라. 종속이면 $0$이 아닌 다항식의 관계를 하나 적어라.

1. $e^{\sqrt{2}}$, $e^{\sqrt{8}}$
2. $e^{\sqrt{2}}$, $e^{\sqrt{3}}$, $e^{\sqrt{6}}$
3. $e^{\sqrt{2} + \sqrt{3}}$, $e^{\sqrt{2} - \sqrt{3}}$, $e^{\sqrt{2}}$
:::

:::solution
[[algebraic-independence-of-exponentials|지수함수의 값의 대수적 독립]]의 (2)에 의해, 지수들이 $\mathbb{Q}$ 위에서 일차독립인지를 보면 된다. 지수는 모두 대수적 수이다.

**1.** 종속이다. $\sqrt{8} = 2\sqrt{2}$이므로 $e^{\sqrt{8}} = \bigl(e^{\sqrt{2}}\bigr)^2$이고 $X_1^2 - X_2$가 관계이다.

**2.** 독립이다. 유리수 $a$, $b$, $c$에서 $a\sqrt{2} + b\sqrt{3} + c\sqrt{6} = 0$이라 하자. $a\sqrt{2} + b\sqrt{3} = -c\sqrt{6}$의 양변을 제곱하면
$$
2a^2 + 3b^2 + 2ab\sqrt{6} = 6c^2
$$
이다. $\sqrt{6}$은 무리수이므로([[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)) $ab = 0$이다. $a = 0$이면 처음 식을 $\sqrt{3}$으로 나누어 $b + c\sqrt{2} = 0$이고, $\sqrt{2}$가 무리수이므로 $c = 0$, $b = 0$이다. $b = 0$이면 $\sqrt{2}$로 나누어 $a + c\sqrt{3} = 0$이고, $\sqrt{3}$이 무리수이므로 $c = 0$, $a = 0$이다. 따라서 세 지수는 $\mathbb{Q}$ 위에서 일차독립이다.

**3.** 종속이다. $(\sqrt{2} + \sqrt{3}) + (\sqrt{2} - \sqrt{3}) = 2\sqrt{2}$이므로 $X_1X_2 - X_3^2$이 관계이다.
:::

:::exercise[방정식 eˣ = cos x]
1. $e^x = \cos x$이고 $x \ne 0$인 실수 $x$는 모두 초월수임을 보여라.
2. 모든 자연수 $n$에 대하여 $-(2n + 1)\pi < x < -2n\pi$이고 $e^x = \cos x$인 실수 $x$가 있음을 보여라.
:::

:::solution
**1.** $x$가 $0$이 아닌 대수적 수라 하자. [[cosine-and-sine|코사인과 사인]]의 (1)과 (3)에 의해 $2\cos x = \exp(ix) + \exp(-ix)$이므로 $e^x = \cos x$는
$$
2\exp(x) - \exp(ix) - \exp(-ix) = 0
$$
이다. $x \ne 0$이므로 $x$, $ix$, $-ix$는 서로 다른 대수적 수이다($x$는 실수이고 뒤의 둘은 실수부가 $0$이며 허수부가 $x$와 $-x$이다). 계수 $2, -1, -1$은 $0$이 아니므로 [[lindemann-weierstrass-theorem|린데만–바이어슈트라스 정리]]의 (1)과 어긋난다. 따라서 $x$는 초월수이다.

**2.** $g(x) = e^x - \cos x$는 연속함수이다([[exponential-function|지수함수]]의 (2), [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]). [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1), (2)에 의해 $\cos(-(2n + 1)\pi) = -1$이고 $\cos(-2n\pi) = 1$이다. 따라서
$$
\begin{aligned}
g(-(2n + 1)\pi) &= e^{-(2n+1)\pi} + 1 > 0, \\
g(-2n\pi) &= e^{-2n\pi} - 1 < 0
\end{aligned}
$$
이다. 뒤의 부등식은 $-2n\pi < 0$에서 나온다. [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 두 점 사이에 $g(x) = 0$인 $x$가 있다.

서로 다른 $n$의 구간은 겹치지 않으므로 해는 무한히 많고, $0$이 아닌 해는 1에 의해 모두 초월수이다. $x = 0$도 해이고 $0$은 대수적 수이므로 1의 $x \ne 0$은 뺄 수 없다.
:::

:::exercise[z + 1/z 의 대수적 독립]
$n$이 $0$ 이상인 정수이고 $z_1, \dots, z_n$이 대수적으로 독립인 복소수의 열이라 하자.

1. 모든 $z_j$가 $0$이 아님을 보이고, $w_j = z_j + \dfrac{1}{z_j}$로 두면 $w_1, \dots, w_n$도 대수적으로 독립임을 보여라.
2. $\cosh\sqrt{2}$, $\cosh\sqrt{3}$이 대수적으로 독립임을 보여라.
:::

:::solution
**1.** [[algebraically-independent-numbers|대수적으로 독립인 수]]의 (3)에 의해 모든 $z_j$는 초월수이므로 $0$이 아니다.

$f \in \iota(\mathbb{Q})[X_1, \dots, X_n]$이 $0$이 아니고 $f(w_1, \dots, w_n) = 0$이라 하자. $f$의 계수가 $0$이 아닌 지수 벡터 전체의 유한집합을 $\Lambda$, $\kappa \in \Lambda$에서의 계수를 $c_\kappa$라 하고, $\Lambda$의 원소의 성분의 합 $\kappa_1 + \cdots + \kappa_n$ 가운데 가장 큰 것을 $d$라 하자. 성분은 $0$ 이상이므로 $\Lambda$의 원소의 성분은 모두 $d$ 이하이고, 다항식
$$
g = \sum_{\kappa \in \Lambda} c_\kappa \prod_{j=1}^{n} (X_j^2 + 1)^{\kappa_j} X_j^{d - \kappa_j}
$$
를 정할 수 있다. $w_j z_j = z_j^2 + 1$이므로
$$
\begin{aligned}
&g(z_1, \dots, z_n) \\
&\quad = \sum_{\kappa \in \Lambda} c_\kappa \prod_{j=1}^{n} w_j^{\kappa_j} z_j^{d} \\
&\quad = (z_1 \cdots z_n)^d f(w_1, \dots, w_n) \\
&\quad = 0
\end{aligned}
$$
이다. $z_1, \dots, z_n$이 대수적으로 독립이므로 $g = 0$이다.

이제 성분의 합이 $d$인 $\lambda \in \Lambda$를 하나 잡고, $g$에서 $X_1^{d + \lambda_1} \cdots X_n^{d + \lambda_n}$의 계수를 구한다. $\kappa$의 항에서 $X_j$에 관한 인수 $(X_j^2 + 1)^{\kappa_j} X_j^{d - \kappa_j}$는 차수가 $d + \kappa_j$인 모닉 다항식이다. 따라서 $\kappa$의 항에 이 단항식이 나타나려면 모든 $j$에서 $\lambda_j \le \kappa_j$여야 한다. 그런데 $\kappa$의 성분의 합은 $d$ 이하이고 $\lambda$의 성분의 합은 $d$이므로 $\kappa = \lambda$이다. $\lambda$의 항에서 이 단항식의 계수는 $c_\lambda$이다. 그러므로 $g$의 이 계수는 $c_\lambda \ne 0$이고, 이것은 $g = 0$과 어긋난다.

$n = 0$이면 빈 열은 대수적으로 독립이고 보일 것이 없다.

**2.** $\sqrt{2}$, $\sqrt{3}$은 $\mathbb{Q}$ 위에서 일차독립이다. 유리수 $a$, $b$에서 $a\sqrt{2} + b\sqrt{3} = 0$이면 $\sqrt{2}$를 곱해 $2a + b\sqrt{6} = 0$이고, $\sqrt{6}$이 무리수이므로 $b = 0$, $a = 0$이다. [[algebraic-independence-of-exponentials|지수함수의 값의 대수적 독립]]의 (2)에 의해 $z_1 = e^{\sqrt{2}}$, $z_2 = e^{\sqrt{3}}$은 대수적으로 독립이고, 1에 의해 $w_1 = 2\cosh\sqrt{2}$, $w_2 = 2\cosh\sqrt{3}$도 그렇다.

$f \in \iota(\mathbb{Q})[X_1, X_2]$이고 $f(\cosh\sqrt{2}, \cosh\sqrt{3}) = 0$이라 하자. $h = f\bigl(\tfrac{1}{2}X_1, \tfrac{1}{2}X_2\bigr)$이면 $h(w_1, w_2) = 0$이므로 $h = 0$이다. $h$의 계수는 $f$의 계수에 $\tfrac{1}{2}$의 거듭제곱을 곱한 것이므로 $f = 0$이다.
:::

:::exercise[둘씩만 대수적으로 독립인 세 수]
$z_1, z_2$가 대수적으로 독립인 복소수의 열이고 $z_3 = z_1 + z_2$라 하자.

1. $z_1, z_3$이 대수적으로 독립임을 보여라. $z_2, z_3$도 그러함을 보여라.
2. $z_1, z_2, z_3$은 대수적으로 종속임을 보여라.
3. $e$, $e^{\sqrt{2}}$, $e + e^{\sqrt{2}}$에 1과 2를 써서 무엇을 알 수 있는가?
:::

:::solution
**1.** $f \in \iota(\mathbb{Q})[X_1, X_2]$이고 $f(z_1, z_3) = 0$이라 하자. $g = f(X_1, X_1 + X_2)$로 두고, 계수를 복소수로 보아 $\mathbb{C}[X_1, X_2]$에서 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (ii)에 의해 $g(z_1, z_2) = f(z_1, z_1 + z_2) = 0$이다. $z_1, z_2$가 대수적으로 독립이므로 $g = 0$이다. 그런데 같은 (8)의 (iii)에 의해
$$
\begin{aligned}
&g(X_1, X_2 - X_1) \\
&\quad = f(X_1, X_1 + (X_2 - X_1)) \\
&\quad = f
\end{aligned}
$$
이므로 $f = 0$이다. 따라서 $z_1, z_3$은 대수적으로 독립이다.

[[algebraically-independent-numbers|대수적으로 독립인 수]]의 (3)에 의해 $z_2, z_1$도 대수적으로 독립이고 $z_3 = z_2 + z_1$이므로, 같은 논증으로 $z_2, z_3$도 대수적으로 독립이다.

**2.** $X_1 + X_2 - X_3$은 $0$이 아닌 다항식이고 $(z_1, z_2, z_3)$에서 값이 $0$이다.

**3.** [[transcendence-examples|초월수의 예와 대수적 독립의 예]]의 (3)에 의해 $e$, $e^{\sqrt{2}}$은 대수적으로 독립이다. 따라서 세 수 $e$, $e^{\sqrt{2}}$, $e + e^{\sqrt{2}}$은 어느 둘을 골라도 대수적으로 독립이지만 셋을 함께 늘어놓으면 종속이다. 열의 독립은 둘씩 살피는 것으로 확인할 수 없다.
:::
