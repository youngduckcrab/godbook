---
title: 라플라스 방법
title_en: Laplace's Method
aliases: [라플라스의 방법, 라플라스 근사, Laplace's method, Laplace approximation]
kind: theorem
field: special-functions
msc: ["41A60"]
level: undergrad
summary: "x 가 클 때 적분 ∫ a(t)exp(xφ(t))dt 의 크기는 φ 가 최댓값을 갖는 점 c 가 정한다. c 가 구간 안쪽이면 적분을 exp(xφ(c)) 로 나누고 √x 를 곱한 것이 a(c)√(2π/|φ″(c)|) 로 수렴하고, c 가 끝점이면 그 절반이거나, 도함수가 0 이 아닐 때에는 x 를 곱한 것이 a(c)/|φ′(c)| 로 수렴한다. 실수 x 에서의 스털링 공식이 따라 나온다."
requires: [interval, unbounded-interval-notation, complex-number, complex-field, modulus-of-complex-number, higher-derivative, continuous-function, continuous-map, exponential-function, square-root-exists, definition-of-pi, gamma-function, real-power, integral-of-complex-valued-function, improper-integral-of-complex-valued-function, limit-at-infinity, extreme-value-theorem, taylor-theorem, gaussian-integral, calculus-of-complex-valued-improper-integrals, p-integrals, fundamental-theorem-for-complex-valued-functions, interior-extremum, derivative-and-monotonicity, mean-value-theorem, limit-laws-at-infinity, limits-of-exponential-logarithm-and-powers]
proof: full
sources:
  - ref: temme-uniform-asymptotic
    loc: "2.2절 The method of Laplace, 식 (2.9)–(2.11), p.7, 그 뒤의 문단, p.8"
    checked: original
    note: "출처는 exp(−z p(t))q(t) 의 적분 (2.9)를 변수를 바꾸어 (2.10)의 꼴로 옮길 수 있다고 가정하고, 해석적인 f 의 멱급수를 넣어 √(π/z) 로 시작하는 전개 (2.11)을 적는다. 자세한 분석은 다른 책을 가리킨다. 이 항목의 φ 는 출처의 −p 이고 a 는 q 이다. 해석성 대신 φ 의 이계도함수의 연속과 a 의 연속만 가정하고 첫째 항의 극한만 다룬다. 출처는 (2.10)의 적분을 양의 t 와 음의 t 로 나누어 각각 왓슨 보조정리로 전개할 수 있다고 적는데, 그 반쪽은 최대점이 끝점이고 도함수가 0 인 (4)의 경우이다. 이 항목의 증명은 변수를 바꾸지 않고 φ 를 이차식 둘 사이에 끼운다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 예시의 수치와 매개변수 적분의 연속의 근거, 단원 글의 일반 문장을 고쳤다. 지휘자가 진술·증명을 읽고 수치 예를 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
구간은 [[interval]]과 [[unbounded-interval-notation|유계가 아닌 구간의 기호]], 복소수는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 이계도함수 $\varphi''$은 [[higher-derivative|고계 도함수]], 연속은 [[continuous-function]]와 [[continuous-map|위상공간 사이의 연속함수]], 지수함수 $\exp$는 [[exponential-function]], 제곱근은 [[square-root-exists|제곱근의 존재]], 원주율은 [[definition-of-pi|원주율]], 감마함수는 [[gamma-function|감마함수]], 양수의 실수 거듭제곱은 [[real-power]]의 것이다. 닫힌구간 위의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]], 이상적분의 구간과 그 위의 이상적분, 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. $x$의 복소수값 함수 $G(x)$가 $x \to \infty$일 때 복소수 $L$로 수렴한다는 것은 실함수 $|G(x) - L|$이 [[limit-at-infinity|무한대에서의 극한]]의 뜻으로 $\infty$에서 $0$으로 수렴한다는 것이다.

**설정.** $J$는 $\alpha < \beta$인 닫힌구간 $[\alpha, \beta]$이거나 이상적분의 구간이다. $J = [\alpha, \beta]$이면 $\int_J$는 $[\alpha, \beta]$ 위의 적분이고, 연속함수의 이 적분은 늘 절대수렴하는 것으로 본다. $\varphi : J \to \mathbb{R}$는 $2$번 미분가능하고 $\varphi''$이 연속인 함수, $a : J \to \mathbb{C}$는 연속함수, $c$는 $J$의 원소이다. 다음 두 조건을 생각한다.

- (가) 모든 양의 실수 $\delta$에 대하여 양의 실수 $\eta$가 있어, $|t - c| \ge \delta$인 $J$의 모든 $t$에서 $\varphi(t) \le \varphi(c) - \eta$이다.
- (나) 실수 $x_0$이 있어 $\int_J |a(t)|\exp(x_0\varphi(t))\,dt$가 수렴한다.

(가)가 성립하면 $c$와 다른 $J$의 모든 $t$에서 $\varphi(t) < \varphi(c)$이다. 다음이 성립한다.

1. (닫힌구간) $J = [\alpha, \beta]$이고 $c$와 다른 $J$의 모든 $t$에서 $\varphi(t) < \varphi(c)$이면 (가)와 (나)가 성립한다.
2. (수렴) (가)와 (나)가 성립하면 $x \ge x_0$인 모든 실수 $x$에서
   $$
   I(x) = \int_J a(t)\exp(x\varphi(t))\,dt
   $$
   는 절대수렴한다.
3. (**최대점이 안쪽에 있을 때**) (가)와 (나)가 성립하고, $c$가 $J$의 최솟값도 최댓값도 아니며, $\varphi''(c) < 0$이라 하자. 그러면 $\varphi'(c) = 0$이고, $x \to \infty$일 때
   $$
   \begin{aligned}
   &\sqrt{x}\,\exp(-x\varphi(c))\,I(x) \\
   &\ \text{는 } a(c)\sqrt{\frac{2\pi}{|\varphi''(c)|}} \text{로 수렴한다.}
   \end{aligned}
   $$
4. (최대점이 끝점이고 도함수가 $0$일 때) (가)와 (나)가 성립하고, $c$가 $J$의 최솟값이거나 최댓값이며, $\varphi'(c) = 0$이고 $\varphi''(c) < 0$이라 하자. 그러면 (3)의 식은 $\frac12 a(c)\sqrt{2\pi/|\varphi''(c)|}$로 수렴한다.
5. (최대점이 끝점이고 도함수가 $0$이 아닐 때) (가)와 (나)가 성립하고, $c$가 $J$의 최솟값이거나 최댓값이며, $\varphi'(c) \ne 0$이라 하자. 그러면 $x \to \infty$일 때 $x\exp(-x\varphi(c))\,I(x)$는 $\dfrac{a(c)}{|\varphi'(c)|}$로 수렴한다.
6. (**실수에서의 스털링 공식**)
   $$
   \lim_{x \to \infty} \frac{\Gamma(x + 1)}{\sqrt{2\pi x}\;x^x\exp(-x)} = 1
   $$
   이다. 여기서 $x$는 양의 실수이다.
:::

:::english
Intervals are those of the entries on intervals and on notation for unbounded intervals; complex numbers are those of the entry on complex numbers, the convention of writing a real number in place of a complex number is that of the entry on the field of complex numbers, and moduli are those of the entry on the modulus. The second derivative $\varphi''$ is that of the entry on higher derivatives, continuity is that of the entries on continuous functions and on continuous maps between topological spaces, the exponential function $\exp$ is that of its own entry, square roots are those of the entry on existence of square roots, $\pi$ is that of its own entry, the gamma function is that of its own entry, and real powers of positive numbers are those of the entry on real powers. Integrals over closed intervals are those of the entry on integrals of complex-valued functions; intervals of improper integration, improper integrals over them and absolute convergence are those of the entry on improper integrals of complex-valued functions. That a complex-valued function $G(x)$ of $x$ converges to a complex number $L$ as $x \to \infty$ means that the real function $|G(x) - L|$ converges to $0$ at $\infty$ in the sense of the entry on limits at infinity.

**Setting.** $J$ is a closed interval $[\alpha, \beta]$ with $\alpha < \beta$ or an interval of improper integration. If $J = [\alpha, \beta]$, then $\int_J$ is the integral over $[\alpha, \beta]$, and this integral of a continuous function is always regarded as absolutely convergent. $\varphi : J \to \mathbb{R}$ is a twice differentiable function with $\varphi''$ continuous, $a : J \to \mathbb{C}$ is a continuous function, and $c$ is an element of $J$. Consider the following two conditions.

- (a) For every positive real number $\delta$ there is a positive real number $\eta$ such that $\varphi(t) \le \varphi(c) - \eta$ for all $t$ in $J$ with $|t - c| \ge \delta$.
- (b) There is a real number $x_0$ for which $\int_J |a(t)|\exp(x_0\varphi(t))\,dt$ converges.

If (a) holds, then $\varphi(t) < \varphi(c)$ for every $t$ in $J$ different from $c$. The following hold.

1. (Closed intervals) If $J = [\alpha, \beta]$ and $\varphi(t) < \varphi(c)$ for every $t$ in $J$ different from $c$, then (a) and (b) hold.
2. (Convergence) If (a) and (b) hold, then for every real $x$ with $x \ge x_0$
   $$
   I(x) = \int_J a(t)\exp(x\varphi(t))\,dt
   $$
   converges absolutely.
3. (**Interior maximum**) Suppose that (a) and (b) hold, that $c$ is neither the minimum nor the maximum of $J$, and that $\varphi''(c) < 0$. Then $\varphi'(c) = 0$, and as $x \to \infty$
   $$
   \begin{aligned}
   &\sqrt{x}\,\exp(-x\varphi(c))\,I(x) \\
   &\quad \text{converges to } a(c)\sqrt{\frac{2\pi}{|\varphi''(c)|}}.
   \end{aligned}
   $$
4. (Maximum at an end point with derivative $0$) Suppose that (a) and (b) hold, that $c$ is the minimum or the maximum of $J$, and that $\varphi'(c) = 0$ and $\varphi''(c) < 0$. Then the expression in (3) converges to $\frac12 a(c)\sqrt{2\pi/|\varphi''(c)|}$.
5. (Maximum at an end point with nonzero derivative) Suppose that (a) and (b) hold, that $c$ is the minimum or the maximum of $J$, and that $\varphi'(c) \ne 0$. Then $x\exp(-x\varphi(c))\,I(x)$ converges to $\dfrac{a(c)}{|\varphi'(c)|}$ as $x \to \infty$.
6. (**Stirling's formula at real numbers**)
   $$
   \lim_{x \to \infty} \frac{\Gamma(x + 1)}{\sqrt{2\pi x}\;x^x\exp(-x)} = 1.
   $$
   Here $x$ is a positive real number.
:::

## 직관

$\exp(x\varphi(t))$를 가장 큰 값 $\exp(x\varphi(c))$로 나누면 $\exp\bigl(-x(\varphi(c) - \varphi(t))\bigr)$가 됩니다. $\varphi(t)$가 $\varphi(c)$보다 조금이라도 작은 곳에서는 $x$가 커질 때 이 값이 빠르게 $0$에 가까워집니다. 그래서 적분의 값은 $c$의 바로 곁이 거의 다 만듭니다.

$c$ 곁에서 $\varphi$의 그래프는 꼭짓점이 $c$에 있는 포물선과 비슷합니다. $\varphi$를 $\varphi(c) - \tfrac12|\varphi''(c)|(t - c)^2$으로 바꾸고 $a(t)$를 $a(c)$로 바꾸면 가우스 적분

$$
\begin{aligned}
&\int_{-\infty}^{\infty} \exp\Bigl(-\frac{x|\varphi''(c)|}{2}u^2\Bigr)\,du \\
&\quad = \sqrt{\frac{2\pi}{x|\varphi''(c)|}}
\end{aligned}
$$

이 남습니다. 꼭짓점이 구간의 끝에 있으면 종 모양의 반쪽만 적분하므로 절반이 됩니다. 끝점에서 비스듬히 내려가는 경우에는 종 모양이 아니라 $\exp(-x|\varphi'(c)|u)$의 꼴이 되어 폭이 $1/\sqrt{x}$가 아니라 $1/x$로 줄어듭니다.

(6)은 $n!$에 대한 [[stirling-formula|스털링 공식]]의 극한을 실수로 넓힌 것입니다.

## 증명

"이상적분 (n)"은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], "무한대 법칙 (n)"은 [[limit-laws-at-infinity|무한대에서의 극한의 성질]], "지수 극한 (n)"은 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 번호입니다.

:::idea
먼저 $c$가 구간의 왼쪽 끝인 경우를 봅니다. $c$ 곁에서는 $\varphi$를 이차식(또는 일차식) 둘 사이에 끼우고, 나머지에서는 (가)와 (나)로 적분이 지수적으로 작다는 것을 보입니다. 나머지 경우는 $c$에서 구간을 둘로 나누거나 뒤집어서 얻습니다.
:::

:::hint
$0 < \varepsilon \le \tfrac12$에 대하여 $c$ 곁의 이차항의 계수는 $\tfrac12\varphi''(c)$의 $1 - \varepsilon$배와 $1 + \varepsilon$배 사이에 있습니다. 그 두 수로 가우스 적분을 비교해 보세요.
:::

:::hint
$\varepsilon$을 고정하고 $x$를 키우면 $\varepsilon$의 상수배만 남습니다. 수열을 고르지 않아도 됩니다.
:::

:::proof
**1의 증명.** $[\alpha, \beta]$ 위의 연속함수의 적분은 정해지므로 (나)는 $x_0 = 0$으로 성립한다. $\delta > 0$이라 하자. $[\alpha, c - \delta]$와 $[c + \delta, \beta]$ 가운데 끝점의 차례가 맞는 것($\alpha < c - \delta$이거나 $c + \delta < \beta$인 것)에서는 [[extreme-value-theorem|최대·최소 정리]]의 (3)에 의해 $\varphi$가 최댓값을 갖고, $\alpha = c - \delta$이거나 $c + \delta = \beta$이면 그 점 하나를 본다. 이렇게 얻은 많아야 두 값은 모두 $\varphi(c)$보다 작으므로, $\varphi(c)$와의 차 가운데 작은 것을 $\eta$로 둔다. $|t - c| \ge \delta$인 $t$가 $[\alpha, \beta]$에 없으면 $\eta = 1$로 둔다.

아래에서는 (가)와 (나)를 가정하고, $E_x(t) = \exp\bigl(x(\varphi(t) - \varphi(c))\bigr)$로 쓴다.

**2의 증명.** $x \ge x_0$이면 모든 $t$에서 $\varphi(t) - \varphi(c) \le 0$이므로
$$
\begin{aligned}
&|a(t)|E_x(t) \\
&\quad = |a(t)|E_{x_0}(t)\,E_{x - x_0}(t) \\
&\quad \le |a(t)|E_{x_0}(t)
\end{aligned}
$$
이다. $E_{x_0}$은 $\exp(x_0\varphi)$의 상수배이므로 (나)와 이상적분 (6)의 (i)에 의해 $a E_x$의 적분은 절대수렴하고, $I(x) = \exp(x\varphi(c))\int_J aE_x$이다. $J$가 닫힌구간이면 보일 것이 없다.

**먼 곳.** $M = \int_J |a|E_{x_0}$으로 두자. $J'$이 $J$에 포함되는 이상적분의 구간이거나 닫힌구간이고, $\delta$, $\eta$가 (가)에서와 같으며 $J'$의 모든 $t$에서 $|t - c| \ge \delta$이면, $x \ge x_0$에서
$$
\Bigl|\int_{J'} aE_x\Bigr| \le M\exp(-(x - x_0)\eta)
$$
이다. 이 부등식을 식 1이라 부른다. 이것은 $J'$에서 $E_{x - x_0}(t) \le \exp(-(x - x_0)\eta)$이고, $|a|E_{x_0}$의 $J'$ 위의 적분은 이상적분 (6)의 (ii)에 의해 $M$ 이하이기 때문이다.

**왼쪽 끝의 경우.** $c$가 $J$의 최솟값이라 하자. 두 경우를 함께 다룬다.

- 경우 A: $\varphi'(c) = 0$, $\varphi''(c) < 0$. $\kappa = |\varphi''(c)|$, $\Lambda = \frac12\sqrt{2\pi/\kappa}$, $w(x) = \sqrt{x}$로 둔다.
- 경우 B: $\varphi'(c) \ne 0$. $c$와 다른 $t \in J$에서 $\varphi(t) < \varphi(c)$이고 $t > c$이므로 차분몫이 음수이고, 그 극한 $\varphi'(c)$는 $0$ 이하이며 $0$이 아니므로 $\varphi'(c) < 0$이다. $\kappa = |\varphi'(c)|$, $\Lambda = 1/\kappa$, $w(x) = x$로 둔다.

$0 < \varepsilon \le \frac12$인 실수 $\varepsilon$을 고정한다. $\varphi'$, $\varphi''$, $a$가 연속이므로 $c + \delta \in J$인 양수 $\delta$가 있어, $c \le s \le c + \delta$인 모든 $s$에서 $|a(s) - a(c)| \le \varepsilon$이고, 경우 A에서는 $|\varphi''(s) + \kappa| \le \varepsilon\kappa$, 경우 B에서는 $|\varphi'(s) + \kappa| \le \varepsilon\kappa$이다.

경우 A에서는 [[taylor-theorem|테일러 정리]]의 (3)을 $n = 1$로 쓰고, 경우 B에서는 $n = 0$으로 쓴다. 그러면 $0 \le u \le \delta$에서
$$
\begin{aligned}
-(1 + \varepsilon)\,q(u) &\le \varphi(c + u) - \varphi(c) \\
&\le -(1 - \varepsilon)\,q(u)
\end{aligned}
$$
이다. 여기서 $q(u)$는 경우 A에서 $\frac{\kappa}{2}u^2$, 경우 B에서 $\kappa u$이다. 따라서 $x > 0$일 때 $G(x) = \int_c^{c+\delta} E_x$는
$$
\begin{aligned}
&\int_0^\delta \exp(-(1 + \varepsilon)xq(u))\,du \\
&\quad \le G(x) \\
&\quad \le \int_0^\infty \exp(-(1 - \varepsilon)xq(u))\,du
\end{aligned}
$$
를 만족한다.

경우 A에서 [[gaussian-integral|가우스 적분]]의 (5)에 의해 오른쪽은 $\Lambda/\sqrt{(1 - \varepsilon)x}$이다. 왼쪽은 $\Lambda/\sqrt{(1 + \varepsilon)x}$에서 $\int_\delta^\infty$를 뺀 것이고, $\lambda = \frac12(1 + \varepsilon)\kappa x$로 두면 $u \ge \delta$에서 $1 \le u/\delta$이므로 그 적분은
$$
\begin{aligned}
&\int_\delta^\infty \frac{u}{\delta}\exp(-\lambda u^2)\,du \\
&\quad = \frac{\exp(-\lambda\delta^2)}{2\lambda\delta} \le \frac{1}{\kappa\delta x}
\end{aligned}
$$
이하이다($-\exp(-\lambda u^2)/(2\lambda\delta)$의 도함수가 적분하는 함수이므로 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)를 쓴다). 경우 B에서는 [[p-integrals|p-적분]]의 (4)와 같은 번호 (4)에 의해 오른쪽이 $\Lambda/((1 - \varepsilon)x)$이고, 왼쪽은 $\Lambda(1 - \exp(-(1 + \varepsilon)\kappa\delta x))/((1 + \varepsilon)x)$이다.

$0 < \varepsilon \le \frac12$이면 $(1 - \varepsilon)(1 + \varepsilon)^2 = 1 + \varepsilon(1 - \varepsilon - \varepsilon^2) \ge 1$이므로 $1/\sqrt{1 - \varepsilon} \le 1 + \varepsilon$이고, $(1 - \varepsilon)(1 + 2\varepsilon) = 1 + \varepsilon(1 - 2\varepsilon) \ge 1$이므로 $1/(1 - \varepsilon) \le 1 + 2\varepsilon$이며, $1/\sqrt{1 + \varepsilon} \ge 1/(1 + \varepsilon) \ge 1 - \varepsilon$이다. 그러므로 두 경우 모두
$$
\begin{aligned}
(1 - \varepsilon)\Lambda - h(x) &\le w(x)G(x) \\
&\le (1 + 2\varepsilon)\Lambda
\end{aligned}
$$
이다. 여기서 $h(x)$는 경우 A에서 $\dfrac{1}{\kappa\delta\sqrt{x}}$, 경우 B에서 $\Lambda\exp(-\kappa\delta x)$이고 $\infty$에서 $0$으로 수렴한다. 이 부등식을 식 2라 부른다.

$J_\delta = \{t \in J : t \ge c + \delta\}$로 두자. $c + \delta$가 $J$의 최댓값이면 이것은 점 하나이고, 그때 $\int_{J_\delta} aE_x$는 $0$으로 본다. 그렇지 않으면 이상적분 (7)에 의해(닫힌구간이면 적분의 구간 덧셈에 의해) $\int_J aE_x = \int_c^{c+\delta} aE_x + \int_{J_\delta} aE_x$이다. (가)에서 이 $\delta$에 대한 $\eta$를 잡으면, 식 1, 식 2와 $|a(t) - a(c)| \le \varepsilon$에 의해 $x \ge x_0$, $x > 0$에서
$$
\begin{aligned}
&\Bigl| w(x)\int_J aE_x - a(c)\Lambda \Bigr| \\
&\quad \le \varepsilon\,w(x)G(x) \\
&\qquad + |a(c)|\,|w(x)G(x) - \Lambda| \\
&\qquad + w(x)M\exp(-(x - x_0)\eta) \\
&\quad \le 2\varepsilon\Lambda + |a(c)|\,(2\varepsilon\Lambda + h(x)) \\
&\qquad + w(x)M\exp(-(x - x_0)\eta)
\end{aligned}
$$
이다. $\varepsilon$, $\delta$, $\eta$는 $x$와 상관없으므로 $|a(c)|h(x)$와 마지막 항은 지수 극한 (3), (6)에 의해 $\infty$에서 $0$으로 수렴한다. 따라서 충분히 큰 $x$에서 왼쪽은 $\varepsilon\,(2\Lambda + 2|a(c)|\Lambda + 1)$ 이하이다. $\varepsilon$은 $0$과 $\frac12$ 사이의 아무 수여도 되므로 $w(x)\int_J aE_x$는 $a(c)\Lambda$로 수렴한다. $\exp(-x\varphi(c))I(x) = \int_J aE_x$이므로, $c$가 $J$의 최솟값일 때 (4)와 (5)가 증명되었다.

**4와 5의 나머지.** $c$가 $J$의 최댓값이면 $J^- = \{t : -t \in J\}$, $\varphi^-(t) = \varphi(-t)$, $a^-(t) = a(-t)$로 둔다. $-c$는 $J^-$의 최솟값이고, (가)와 (나)가 $J^-$, $\varphi^-$, $a^-$, $-c$에서 성립하며, $(\varphi^-)'(-c) = -\varphi'(c)$, $(\varphi^-)''(-c) = \varphi''(c)$이다. 이상적분의 뒤집기([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (ii))와, 닫힌구간이면 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (3)에 의해 적분의 값은 같으므로 앞의 경우에서 결론이 나온다.

**3의 증명.** $\varphi$는 $c$에서 최댓값을 갖고 $c$의 양쪽에 $J$의 원소가 있으므로 [[interior-extremum|극값에서 미분계수는 0 이다]]의 (1)과 (3)에 의해 $\varphi'(c) = 0$이다. $J_1 = \{t \in J : t \le c\}$와 $J_2 = \{t \in J : t \ge c\}$는 각각 닫힌구간이거나 이상적분의 구간이고, $\varphi$와 $a$를 제한한 것은 이 구간들에서 (가)와 (나)를 만족한다. $c$는 $J_1$의 최댓값이고 $J_2$의 최솟값이다. $I(x)$는 두 구간 위의 적분의 합이므로(이상적분 (7)) (4)를 각각 쓰고 더하면 극한은 $2 \cdot \frac12 a(c)\sqrt{2\pi/|\varphi''(c)|}$이다.

**6의 증명.** $J = (0, \infty)$, $\varphi(s) = \ln s - s$, $a(s) = 1$, $c = 1$로 두자. $\varphi'(s) = s^{-1} - 1$, $\varphi''(s) = -s^{-2}$이므로 $\varphi''$은 연속이고 $\varphi(1) = -1$, $\varphi''(1) = -1$이다. $(0, 1]$의 $s < 1$에서 $\varphi'(s) > 0$이고 $s > 1$에서 $\varphi'(s) < 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $\varphi$는 $(0, 1]$에서 단조증가, $[1, \infty)$에서 단조감소이고, [[mean-value-theorem|평균값 정리]]에 의해 $s \ne 1$이면 $\varphi(s) < \varphi(1)$이다. $\delta > 0$이면 $\delta' = \min\{\delta, \frac12\}$로 둘 때 $|s - 1| \ge \delta$인 모든 $s > 0$에서 $\varphi(s)$는 $\varphi(1 - \delta')$과 $\varphi(1 + \delta')$ 가운데 큰 것 이하이므로 (가)가 성립한다. $\exp(\varphi(s)) = s\exp(-s)$이고 $\int_0^\infty s\exp(-s)\,ds = \Gamma(2)$는 수렴하므로 (나)는 $x_0 = 1$로 성립한다.

$x \ge 1$이라 하자. $\Gamma(x + 1) = \int_0^\infty t^x\exp(-t)\,dt$이고, 크기 바꾸기 $t = xs$([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (i))와 $(xs)^x\exp(-xs) = x^x\exp(x\varphi(s))$에 의해
$$
\Gamma(x + 1) = x \cdot x^x \int_0^\infty \exp(x\varphi(s))\,ds
$$
이다. 적분을 $I(x)$로 쓰면 $x = \sqrt{x}\sqrt{x}$이므로
$$
\begin{aligned}
&\frac{\Gamma(x + 1)}{\sqrt{2\pi x}\;x^x\exp(-x)} \\
&\quad = \frac{\sqrt{x}\,\exp(x)\,I(x)}{\sqrt{2\pi}}
\end{aligned}
$$
이다. $\exp(x) = \exp(-x\varphi(1))$이므로 (3)에 의해 오른쪽의 분자는 $\sqrt{2\pi}$로 수렴한다.
:::

## 예시와 반례

:::example[$(1 - t^2)^x$의 적분]
$J = (-1, 1)$, $\varphi(t) = \ln(1 - t^2)$, $a(t) = 1$, $c = 0$이라 합시다. $\varphi(0) = 0$이고 $|t| \ge \delta$이면 $\varphi(t) \le \ln(1 - \delta^2)$이므로($\delta < 1$일 때) (가)가 성립하고, (나)는 $x_0 = 1$로 성립합니다. $\varphi''(0) = -2$이므로 (3)에 의해 $\sqrt{x}\int_{-1}^{1} (1 - t^2)^x\,dt$는 $\sqrt{\pi}$로 수렴합니다.

$x = 100$이면 그 값은 $1.76584\ldots$이고 $\sqrt{\pi} = 1.77245\ldots$입니다.
:::

:::example[끝점에서 비스듬히 내려가는 경우]
$J = [0, \infty)$, $\varphi(t) = -t - t^2$, $a(t) = 1$, $c = 0$이면 $\varphi'(0) = -1$이므로 (5)에 의해 $x\int_0^\infty \exp(-x(t + t^2))\,dt$는 $1$로 수렴합니다. 이차항 $t^2$은 극한에 나타나지 않습니다.
:::

:::counterexample[$\varphi''(c) = 0$인 $-t^4$]
$J = [-1, 1]$, $\varphi(t) = -t^4$, $a(t) = 1$, $c = 0$이면 (가)와 (나)가 성립하지만 $\varphi''(0) = 0$입니다. $|t| \le x^{-1/4}$이면 $xt^4 \le 1$이므로, $x \ge 1$에서 $I(x) \ge 2x^{-1/4}\exp(-1)$입니다. 따라서 $\sqrt{x}\,I(x) \ge 2x^{1/4}\exp(-1)$은 위로 유계가 아니고, $\sqrt{x}$를 곱하는 (3)의 결론과 같은 꼴의 극한은 없습니다.
:::

## 확인 질문

:::check[$J = [0, 2\pi]$, $\varphi(t) = \cos t$일 때 $\sqrt{x}\exp(-x)\int_0^{2\pi}\exp(x\cos t)\,dt$의 극한은 무엇인가?]
$\sqrt{2\pi}$입니다. $\cos$는 $0$과 $2\pi$ 두 점에서 최댓값 $1$을 가지므로 $J$ 전체에는 (가)가 성립하는 $c$가 없습니다. $[0, \pi]$와 $[\pi, 2\pi]$로 나누면 각각 $c = 0$과 $c = 2\pi$가 끝점이고, 그 점에서 도함수는 $0$, 이계도함수는 $-1$입니다. (4)에 의해 두 조각의 극한이 각각 $\tfrac12\sqrt{2\pi}$입니다.
:::

:::check[$a(c) = 0$이면 (3)은 무엇을 말하는가?]
$\sqrt{x}\exp(-x\varphi(c))I(x)$가 $0$으로 수렴한다는 것만 말합니다. $I(x)$가 실제로 얼마나 작은지는 알려 주지 않습니다. 예를 들어 $J = [-1, 1]$, $\varphi(t) = -t^2$, $a(t) = t^2$이면 $I(x)$에 $x^{3/2}$을 곱해야 $0$이 아닌 극한 $\tfrac12\sqrt{\pi}$를 얻습니다.
:::
