---
title: 정지 위상 방법
title_en: The Method of Stationary Phase
aliases: [정상 위상 방법, 정류 위상법, method of stationary phase, stationary phase approximation, non-stationary phase]
kind: theorem
field: special-functions
msc: ["41A60", "42A38"]
level: undergrad
summary: "진동하는 적분 ∫ a(t)exp(ixφ(t))dt 의 크기를 x 가 클 때 어림한다. 위상 함수 φ 의 도함수가 0 이 되는 점이 없으면 적분은 1/x 의 상수배 이하이다. 구간 안쪽의 한 점 c 에서만 φ′ 이 0 이고 φ″(c) 가 0 이 아니면, 적분은 a(c)exp(ixφ(c))√(2π/(x|φ″(c)|)) 에 exp(±iπ/4) 를 곱한 것과 1/x 의 상수배만큼만 다르다."
requires: [interval, complex-number, complex-field, modulus-of-complex-number, complex-exponential-function, square-root-exists, definition-of-pi, cosine-and-sine, higher-derivative, derivative-of-complex-valued-function, integral-of-complex-valued-function, addition-law-of-complex-exponential, continuously-differentiable, real-power, continuity-of-parameter-integral, continuous-function-on-a-rectangle, leibniz-integral-rule, intermediate-value-theorem, mean-value-theorem, oscillatory-integral-with-an-endpoint-singularity, complex-valued-products-and-integration-by-parts, fundamental-theorem-for-complex-valued-functions, properties-of-integral-of-complex-valued-function]
proof: full
sources:
  - ref: temme-uniform-asymptotic
    loc: "3.1절 Integrating by parts: no stationary points, 식 (3.3), (3.4), p.12; 3.2절 식 (3.7), p.12, 식 (3.8)–(3.10), p.13; 3.3절 식 (3.11)–(3.17), p.14, 식 (3.18), p.15"
    checked: original
    note: "(1)의 증명은 출처 (3.3)의 부분적분이다. 정류점이 하나인 경우 출처는 위상 함수를 t² 으로 바꿀 수 있다고 말하고 (3.7)에서 시작하여, 중화 함수를 쓰는 길(3.2절)과 f(t) = f(0) + (f(t) − f(0)) 으로 나누어 부분적분하는 길(3.3절)을 설명한다. 이 항목은 뒤의 길을 따르되, 변수를 바꾼 뒤 나누지 않고 t 를 그대로 둔 채 a 를 u′ 의 상수배와 φ′ 의 배수로 나눈다. 진술에 φ 와 a 에 대한 미분가능성의 가정을 적었다."
  - ref: ma-microlocal-notes
    loc: "4장 도입, 식 (4.1), p.31; 4.1.2소절, Lemma 4.1 과 식 (4.6), p.32, 증명 pp.32–33; 4.2절, Theorem 4.2, pp.33–34"
    checked: original
    note: "출처의 Lemma 4.1 은 위상 함수가 x²/2 이고 a 가 콤팩트 받침을 가진 매끄러운 함수일 때의 N 항 전개이다. 그 첫 항 (2π/λ)^{1/2}e^{iπ/4}a(0) 은 (2)에서 φ(t) = t²/2, c = 0 인 경우의 어림값과 같다. 출처는 푸리에 변환과 플랑슈렐 정리로 증명하고, 이 항목은 구간의 끝점에서 a 가 0 이 아니어도 되는 대신 차를 1/x 의 상수배까지만 말한다. 4장 도입은 위상 함수가 일차식이어서 정류점이 없을 때 부분적분으로 적분이 λ 의 어떤 거듭제곱보다도 빨리 작아진다고 적는데, a 가 구간의 끝점에서 0 이 아니어도 되는 (1)에서는 1/x 의 상수배이다. Theorem 4.2 는 Lemma 4.1 을 여러 변수의 이차형식으로 넓힌 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 예시의 수치와 매개변수 적분의 연속의 근거, 단원 글의 일반 문장을 고쳤다. 지휘자가 진술·증명을 읽고 수치 예를 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
닫힌구간은 [[interval]], 복소수와 $i$, $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소수에서의 $\exp$는 [[complex-exponential-function]], 제곱근은 [[square-root-exists|제곱근의 존재]], 원주율은 [[definition-of-pi|원주율]], 코사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. 실함수의 $k$번 미분가능과 $k$계 도함수는 [[higher-derivative|고계 도함수]], 복소수값 함수의 연속미분가능과 도함수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]], 닫힌구간 위의 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다.

**$C^k$ 함수.** $k$가 $0$ 이상인 정수일 때, 실함수가 $C^k$라는 것은 정확히 그 함수가 $k$번 미분가능하고 $k$계 도함수가 연속일 때이다. 복소수값 함수가 $C^k$라는 것은 정확히 그 실수부와 허수부가 모두 $C^k$일 때이다.

아래에서 $\alpha < \beta$는 실수, $\varphi : [\alpha, \beta] \to \mathbb{R}$와 $a : [\alpha, \beta] \to \mathbb{C}$는 함수, $x$는 양의 실수이고
$$
I(x) = \int_\alpha^\beta a(t)\exp(ix\varphi(t))\,dt
$$
이다. $\varphi$를 **위상 함수**(phase function)라 하고(위상공간의 위상과는 다른 말이다), $\varphi'(c) = 0$인 점 $c$를 위상 함수의 **정류점**(stationary point)이라 한다.

1. (정류점이 없을 때) $\varphi$가 $C^2$이고 $a$가 $C^1$이며 $[\alpha, \beta]$의 모든 $t$에서 $\varphi'(t) \ne 0$이라 하자. 그러면 실수 $C$가 있어 모든 $x > 0$에서
   $$
   |I(x)| \le \frac{C}{x}
   $$
   이다.
2. (**정류점이 하나일 때**) $\varphi$가 $C^5$이고 $a$가 $C^2$라 하자. $\alpha < c < \beta$이고 $\varphi'(c) = 0$이며, $c$와 다른 $[\alpha, \beta]$의 모든 $t$에서 $\varphi'(t) \ne 0$이고, $\varphi''(c) \ne 0$이라 하자. $\varphi''(c) > 0$이면 $\sigma = 1$, $\varphi''(c) < 0$이면 $\sigma = -1$로 둔다. 그러면 실수 $C$가 있어 모든 $x > 0$에서
   $$
   \begin{aligned}
   &\Bigl| I(x) - a(c)\sqrt{\frac{2\pi}{x|\varphi''(c)|}} \\
   &\quad \cdot \exp\Bigl(ix\varphi(c) + \frac{i\sigma\pi}{4}\Bigr) \Bigr| \\
   &\quad \le \frac{C}{x}
   \end{aligned}
   $$
   이다.
3. (코사인의 꼴) (2)의 가정에 더해 $a$의 값이 모두 실수이면, (2)의 $C$로 모든 $x > 0$에서
   $$
   \begin{aligned}
   &\Bigl| \int_\alpha^\beta a(t)\cos(x\varphi(t))\,dt \\
   &\quad - a(c)\sqrt{\frac{2\pi}{x|\varphi''(c)|}} \\
   &\qquad \cdot \cos\Bigl(x\varphi(c) + \frac{\sigma\pi}{4}\Bigr) \Bigr| \\
   &\quad \le \frac{C}{x}
   \end{aligned}
   $$
   이다.

세 번호의 $C$는 $\alpha$, $\beta$, $\varphi$, $a$로 정해지고 $x$와 상관없다. (2)의 미분가능성의 가정은 아래의 증명에 쓰기 위한 것이고, 가장 약한 가정이라고 주장하지 않는다.
:::

:::english
Closed intervals are those of the entry on intervals; complex numbers, $i$ and $\operatorname{Re}$ are those of the entry on complex numbers, the convention of writing a real number in place of a complex number is that of the entry on the field of complex numbers, moduli are those of the entry on the modulus, $\exp$ at complex numbers is that of the entry on the complex exponential function, square roots are those of the entry on existence of square roots, $\pi$ is that of its own entry, and cosine is that of the entry on cosine and sine. $k$-times differentiability and $k$th derivatives of real functions are those of the entry on higher derivatives; continuous differentiability and derivatives of complex-valued functions are those of the entry on derivatives of complex-valued functions of a real variable; integrals of complex-valued functions over closed intervals are those of the entry on integrals of complex-valued functions.

**$C^k$ functions.** For an integer $k \ge 0$, a real function is $C^k$ exactly when it is $k$ times differentiable and its $k$th derivative is continuous. A complex-valued function is $C^k$ exactly when both its real part and its imaginary part are $C^k$.

Below, $\alpha < \beta$ are real numbers, $\varphi : [\alpha, \beta] \to \mathbb{R}$ and $a : [\alpha, \beta] \to \mathbb{C}$ are functions, $x$ is a positive real number, and
$$
I(x) = \int_\alpha^\beta a(t)\exp(ix\varphi(t))\,dt.
$$
We call $\varphi$ the **phase function** (this is unrelated to the topology of a topological space), and a point $c$ with $\varphi'(c) = 0$ a **stationary point** of the phase function.

1. (No stationary point) Let $\varphi$ be $C^2$ and $a$ be $C^1$, and suppose $\varphi'(t) \ne 0$ for all $t$ in $[\alpha, \beta]$. Then there is a real number $C$ such that for every $x > 0$
   $$
   |I(x)| \le \frac{C}{x}.
   $$
2. (**One stationary point**) Let $\varphi$ be $C^5$ and $a$ be $C^2$. Suppose $\alpha < c < \beta$ and $\varphi'(c) = 0$, that $\varphi'(t) \ne 0$ for all $t$ in $[\alpha, \beta]$ different from $c$, and that $\varphi''(c) \ne 0$. Put $\sigma = 1$ if $\varphi''(c) > 0$ and $\sigma = -1$ if $\varphi''(c) < 0$. Then there is a real number $C$ such that for every $x > 0$
   $$
   \begin{aligned}
   &\Bigl| I(x) - a(c)\sqrt{\frac{2\pi}{x|\varphi''(c)|}} \\
   &\quad \cdot \exp\Bigl(ix\varphi(c) + \frac{i\sigma\pi}{4}\Bigr) \Bigr| \\
   &\quad \le \frac{C}{x}.
   \end{aligned}
   $$
3. (Cosine form) If, in addition to the hypotheses of (2), all values of $a$ are real, then with the $C$ of (2), for every $x > 0$
   $$
   \begin{aligned}
   &\Bigl| \int_\alpha^\beta a(t)\cos(x\varphi(t))\,dt \\
   &\quad - a(c)\sqrt{\frac{2\pi}{x|\varphi''(c)|}} \\
   &\qquad \cdot \cos\Bigl(x\varphi(c) + \frac{\sigma\pi}{4}\Bigr) \Bigr| \\
   &\quad \le \frac{C}{x}.
   \end{aligned}
   $$

The $C$ in the three items is determined by $\alpha$, $\beta$, $\varphi$, $a$ and does not depend on $x$. The differentiability hypotheses in (2) are made for use in the proof below; they are not claimed to be the weakest possible.
:::

## 직관

$\exp(ix\varphi(t))$는 $t$가 움직일 때 단위원을 $x\varphi'(t)$의 빠르기로 돕니다. $x$가 크고 $\varphi'(t) \ne 0$이면 빨리 돌아서, 이웃한 부분의 값이 서로 지워집니다. $\varphi'(c) = 0$인 점 부근에서는 도는 것이 잠시 멈추므로 값이 지워지지 않고 쌓입니다.

멈춰 있는 폭은 $x(\varphi(t) - \varphi(c))$가 $1$쯤 변하는 동안, 곧 $|t - c|$가 $1/\sqrt{x|\varphi''(c)|}$쯤인 동안입니다. 그래서 적분의 크기가 $1/\sqrt{x}$쯤이 됩니다. 정류점이 없을 때의 $1/x$보다 훨씬 큽니다.

[[laplace-method|라플라스 방법]]과 견주면 $\exp(x\varphi)$가 $\exp(ix\varphi)$로 바뀐 모양입니다. 라플라스 방법에서는 $\varphi$가 가장 큰 점이 적분을 정하고, 여기서는 $\varphi$가 멈추는 점이 적분을 정합니다. 가우스 적분의 자리에는 프레넬 적분이 들어가고, 인자 $\exp(\pm i\pi/4)$는 그 값에서 옵니다.

## 증명

"진동 (n)"은 [[oscillatory-integral-with-an-endpoint-singularity|끝점에 특이점이 있는 진동 적분]], "부분적분 (n)"은 [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]], "기본정리 (n)"은 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]], "적분의 성질 (n)"은 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 번호입니다.

:::idea
(2)에서는 $\varphi(t) - \varphi(c) = \sigma u(t)^2$인 함수 $u$를 만듭니다. 그리고 $a$를 $u'$의 상수배와, $c$에서 $0$이 되는 나머지로 나눕니다. 앞의 것은 치환하면 프레넬 적분이 되고, 뒤의 것은 $\varphi'$으로 나누어떨어져서 (1)과 같은 부분적분으로 $1/x$의 상수배가 됩니다.
:::

:::hint
$c$에서 $0$이 되는 $C^{k+1}$ 함수는 $t - c$와 $C^k$ 함수의 곱입니다. 그 몫을 $\int_0^1 F'(c + s(t - c))\,ds$로 쓰면 미분가능성이 바로 보입니다.
:::

:::hint
$\varphi'(t) = (t - c)P(t)$로 쓰면 $P(c) = \varphi''(c)$이고 $P$는 어디에서도 $0$이 아닙니다. 그래서 $P$의 부호는 구간 전체에서 $\sigma$입니다.
:::

:::proof
$|\exp(i\theta)| = 1$($\theta$는 실수)을 되풀이하여 쓴다([[addition-law-of-complex-exponential]]의 (5)). $t$에서의 값이 $\exp(ix\varphi(t))$인 함수를 $e_x$로 쓰면, $\varphi$가 $C^1$일 때 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (6)과 (8)에 의해 $e_x$는 연속미분가능하고 $e_x' = ix\varphi' e_x$이다.

**나누어진 꼴의 부분적분.** $m : [\alpha, \beta] \to \mathbb{C}$가 연속미분가능하고 $\varphi$가 $C^1$이면 부분적분 (5)를 $G = m$, $H = (ix)^{-1}e_x$로 써서
$$
\begin{aligned}
&\int_\alpha^\beta m\varphi' e_x \\
&\quad = \frac{m(\beta)e_x(\beta) - m(\alpha)e_x(\alpha)}{ix} \\
&\qquad - \frac{1}{ix}\int_\alpha^\beta m' e_x
\end{aligned}
$$
를 얻는다. 적분의 성질 (3)에 의해
$$
\Bigl| \int_\alpha^\beta m\varphi' e_x \Bigr| \le \frac{C_m}{x}
$$
이고, 여기서 $C_m = |m(\alpha)| + |m(\beta)| + \int_\alpha^\beta |m'|$은 $x$와 상관없다. 이 부등식을 식 1이라 부른다.

**1의 증명.** $\varphi'$이 연속미분가능하고 $0$이 아니므로 $m = a/\varphi'$은 연속미분가능하고([[continuously-differentiable]]의 (6)과 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (5)) $a = m\varphi'$이다. 식 1에 의해 $C = C_m$으로 충분하다.

**$C^k$ 함수의 계산.** $k \ge 1$일 때 함수 $F$가 $C^k$인 것은 정확히 $F$가 미분가능하고 $F'$이 $C^{k-1}$일 때이다([[higher-derivative|고계 도함수]]의 (4)). 이것과 $k$에 대한 귀납법으로 다음을 얻는다.

- (합과 곱) $C^k$ 함수의 합과 곱은 $C^k$이다. $(FG)' = F'G + FG'$의 오른쪽이 귀납 가정에 의해 $C^{k-1}$이기 때문이다.
- (거듭제곱과 역수) $F$가 값이 모두 양수인 $C^k$ 실함수이고 $r$가 실수이면 $F^r$은 $C^k$이다. $(F^r)' = rF^{r-1}F'$이기 때문이다([[real-power]]의 (7)). $F$의 값이 모두 음수이면 $1/F = -(-F)^{-1}$도 $C^k$이다.
- (매개변수 적분) $w : [0, 1] \to \mathbb{R}$가 연속이고 $F : [\alpha, \beta] \to \mathbb{R}$가 $C^k$이며 $c \in [\alpha, \beta]$이면,
  $$
  \begin{aligned}
  &G(t) \\
  &= \int_0^1 w(s)F(c + s(t - c))\,ds
  \end{aligned}
  $$
  로 정한 $G : [\alpha, \beta] \to \mathbb{R}$는 $C^k$이다. $c + s(t - c)$는 $c$와 $t$ 사이에 있으므로 $[\alpha, \beta]$에 속하고, 적분하는 함수는 $[0, 1] \times [\alpha, \beta]$에서 연속이다([[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)). $k = 0$이면 [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (3)이다. $k \ge 1$이면 [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)에 의해 $G'(t) = \int_0^1 w(s)s\,F'(c + s(t - c))\,ds$이고, $w(s)s$는 연속이고 $F'$은 $C^{k-1}$이므로 귀납 가정에 의해 $G'$은 $C^{k-1}$이다.

합과 곱, 매개변수 적분에 대한 것은 $F$, $G$의 값이 복소수일 때에도 실수부와 허수부로 나누어 성립한다.

**2의 증명: 위상 함수.** $P(t) = \int_0^1 \varphi''(c + s(t - c))\,ds$, $g(t) = \int_0^1 (1 - s)\varphi''(c + s(t - c))\,ds$로 두자. $\varphi''$은 $C^3$이므로 위의 매개변수 적분에 대한 것에 의해 $P$와 $g$는 $C^3$이다. $t \in [\alpha, \beta]$이고 $h = t - c$라 하자. $s$에 대한 기본정리 (1)과 부분적분 (5)에 의해
$$
\begin{aligned}
&\varphi'(t) \\
&\quad = \varphi'(c) + \int_0^1 h\varphi''(c + sh)\,ds \\
&\quad = (t - c)P(t), \\
&(t - c)^2 g(t) \\
&\quad = \int_0^1 (1 - s)h \cdot h\varphi''(c + sh)\,ds \\
&\quad = -h\varphi'(c) + \int_0^1 h\varphi'(c + sh)\,ds \\
&\quad = \varphi(t) - \varphi(c)
\end{aligned}
$$
이다($\varphi'(c) = 0$). $P(c) = \varphi''(c)$이고 $g(c) = \frac12\varphi''(c)$이다.

$t \ne c$이면 $\varphi'(t) \ne 0$이므로 $P(t) \ne 0$이고 $P(c) \ne 0$이다. $P$는 연속이고 $[\alpha, \beta]$에서 $0$이 아니므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $P$의 부호는 일정하며, 곧 모든 $t$에서 $\sigma P(t) > 0$이다. 따라서 $\sigma\varphi'(t)$는 $t > c$에서 양수이고 $t < c$에서 음수이다. [[mean-value-theorem|평균값 정리]]에 의해 $t \ne c$이면 $\sigma(\varphi(t) - \varphi(c)) > 0$이고, 따라서 $\sigma g(t) > 0$이다. $\sigma g(c) = \frac12|\varphi''(c)| > 0$이므로 $\sigma g$의 값은 모두 양수이다. 거듭제곱에 대한 것에 의해 $\sqrt{\sigma g}$는 $C^3$이고, 곱에 대한 것에 의해
$$
u(t) = (t - c)\sqrt{\sigma g(t)}
$$
로 정한 $u : [\alpha, \beta] \to \mathbb{R}$는 $C^3$이다. $\sigma u(t)^2 = (t - c)^2 g(t) = \varphi(t) - \varphi(c)$이고, $u(\alpha) < 0 < u(\beta)$이며, $u'(c) = \sqrt{\sigma g(c)} = \sqrt{|\varphi''(c)|/2} > 0$이다.

**2의 증명: $a$를 나누기.** $q = a(c)/u'(c)$로 두고 $n(t) = a(t) - q\,u'(t)$로 두자. $u'$과 $a$는 $C^2$이므로 $n$은 $C^2$이고 $n(c) = 0$이다. $n_1(t) = \int_0^1 n'(c + s(t - c))\,ds$로 두면 매개변수 적분에 대한 것에 의해 $n_1$은 $C^1$이고, 기본정리 (1)에 의해 $n(t) = (t - c)n_1(t)$이다. 곱과 역수에 대한 것에 의해 $m = n_1/P$는 $C^1$이고
$$
m(t)\varphi'(t) = \frac{n_1(t)}{P(t)}(t - c)P(t) = n(t)
$$
이다. 따라서
$$
I(x) = q\int_\alpha^\beta u' e_x + \int_\alpha^\beta m\varphi' e_x
$$
이고, 둘째 적분의 절댓값은 식 1에 의해 $C_m/x$ 이하이다.

**2의 증명: 첫째 적분.** $e_x(t) = \exp(ix\varphi(c))\exp(i\sigma xu(t)^2)$이므로, 치환적분(기본정리 (3))에 의해
$$
\begin{aligned}
&\int_\alpha^\beta u' e_x \\
&\quad = \exp(ix\varphi(c)) \\
&\qquad \cdot \int_{u(\alpha)}^{u(\beta)} \exp(i\sigma xv^2)\,dv
\end{aligned}
$$
이다. 진동 (4)의 (ii)를 $A = |u(\alpha)|$, $B = u(\beta)$로 쓰면 오른쪽의 적분은 $\sqrt{\pi/x}\exp(i\sigma\pi/4)$와 $\dfrac1x\Bigl(\dfrac{1}{|u(\alpha)|} + \dfrac{1}{u(\beta)}\Bigr)$ 이하만큼 다르다. 그리고
$$
\begin{aligned}
q\sqrt{\frac{\pi}{x}} &= a(c)\sqrt{\frac{2}{|\varphi''(c)|}}\sqrt{\frac{\pi}{x}} \\
&= a(c)\sqrt{\frac{2\pi}{x|\varphi''(c)|}}
\end{aligned}
$$
이다. 그러므로
$$
C = C_m + |q|\Bigl(\frac{1}{|u(\alpha)|} + \frac{1}{u(\beta)}\Bigr)
$$
로 충분하다. $m$, $q$, $u$는 $x$와 상관없다.

**3의 증명.** $a$의 값이 실수이면 $\operatorname{Re}\bigl(a(t)\exp(ix\varphi(t))\bigr) = a(t)\cos(x\varphi(t))$이므로 $\operatorname{Re} I(x)$는 (3)의 적분이다([[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (1)). (2)의 어림값의 실수부는 (3)의 어림값이고, $|\operatorname{Re} z| \le |z|$이다.
:::

## 예시와 반례

:::example[위상 함수가 $\cos\theta$인 적분]
$[-\pi/2, \pi/2]$에서 $\varphi(\theta) = \cos\theta$, $a(\theta) = 1$이라 합시다. $\varphi'(\theta) = -\sin\theta$는 $\theta = 0$에서만 $0$이고 $\varphi(0) = 1$, $\varphi''(0) = -1$이므로 $\sigma = -1$입니다. (2)에 의해 어떤 상수 $C$로 모든 $x > 0$에서

$$
\begin{aligned}
&\Bigl| \int_{-\pi/2}^{\pi/2} \exp(ix\cos\theta)\,d\theta \\
&\quad - \sqrt{\frac{2\pi}{x}}\exp\Bigl(i\Bigl(x - \frac{\pi}{4}\Bigr)\Bigr) \Bigr| \le \frac{C}{x}
\end{aligned}
$$

입니다. $x = 50$이면 적분과 어림값의 차의 절댓값은 $0.0395\ldots$이고, $x = 200$이면 $0.0100\ldots$입니다. $x$를 곱하면 각각 $1.97\ldots$, $2.00\ldots$로 거의 같습니다.
:::

:::example[구간 안쪽에 정류점이 있는 삼차식]
$[0, 2]$에서 $\varphi(t) = \tfrac13 t^3 - t$, $a(t) = 1$이라 합시다. $\varphi'(t) = t^2 - 1$은 $[0, 2]$에서 $t = 1$에서만 $0$이고, $\varphi(1) = -\tfrac23$, $\varphi''(1) = 2$입니다. (3)에 의해 $\int_0^2 \cos\bigl(x(\tfrac13 t^3 - t)\bigr)\,dt$는 $\sqrt{\pi/x}\,\cos\bigl(\tfrac23 x - \tfrac{\pi}{4}\bigr)$와 $1/x$의 상수배 이하만큼 다릅니다.
:::

:::counterexample[$\varphi''(c) = 0$인 $t^3$]
$[-1, 1]$에서 $\varphi(t) = t^3$, $a(t) = 1$이면 정류점은 $0$ 하나이지만 $\varphi''(0) = 0$입니다. $v = t^3$으로 바꾸면 $\int_0^1 \exp(ixt^3)\,dt = \tfrac13\int_0^1 v^{-2/3}\exp(ixv)\,dv$이고, 진동 적분의 (5)를 $\mu = \tfrac13$, $b = 1$, $g(t) = 1$로 쓰고 실수부의 두 배를 읽으면 $I(x)$는

$$
\frac23\Gamma\Bigl(\frac13\Bigr)\cos\Bigl(\frac{\pi}{6}\Bigr)x^{-1/3}
$$

과 $1/x$의 상수배 이하만큼 다릅니다. 그러면 $\sqrt{x}\,|I(x)|$는 위로 유계가 아니므로, 크기가 $1/\sqrt{x}$인 (2)와 같은 꼴의 어림은 성립하지 않습니다. 여기서 진동 적분은 [[oscillatory-integral-with-an-endpoint-singularity|끝점에 특이점이 있는 진동 적분]]입니다.
:::

## 확인 질문

:::check[(2)에서 $a(c) = 0$이면 $I(x)$의 크기에 대해 무엇을 알 수 있는가?]
$|I(x)| \le C/x$임을 알 수 있습니다. 정류점이 없을 때와 같은 크기입니다. 증명에서는 $q = 0$이 되어 $a = m\varphi'$이고, 부분적분 한 번으로 끝납니다.
:::

:::check[(1)의 차수 $1/x$은 일반적으로 더 좋아질 수 있는가?]
그렇지 않습니다. $[0, 1]$에서 $\varphi(t) = t$, $a(t) = 1$이면 $I(x) = \dfrac{\exp(ix) - 1}{ix}$이고, $x = (2k - 1)\pi$($k$는 자연수)에서 $|I(x)| = \dfrac{2}{x}$입니다. 두 끝점에서 남는 값이 지워지지 않기 때문입니다. 끝점에서 $a$가 $0$이 되면 더 작아질 수 있습니다.
:::
