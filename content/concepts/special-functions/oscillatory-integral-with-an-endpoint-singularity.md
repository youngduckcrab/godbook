---
title: 끝점에 특이점이 있는 진동 적분
title_en: Oscillatory Integrals with a Singularity at an End Point
aliases: [프레넬 적분의 값, 감마함수의 적분을 허수축으로 돌리기, Fresnel integral, "oscillatory integral with an algebraic singularity", "Mellin transform of exp(it)"]
kind: theorem
field: special-functions
msc: ["41A60", "33B15"]
level: undergrad
summary: "0 < μ < 1 일 때 ∫₀^∞ t^(μ−1)exp(±ixt)dt 가 Γ(μ)exp(±iπμ/2)x^(−μ) 임을 감마함수의 적분에서 실수부가 0 으로 가는 극한으로 얻고, 그 특별한 경우로 프레넬 적분의 값을 구한다. 이것으로 유한한 구간에서 t^(μ−1)g(t)exp(±ixt) 를 적분한 값이 g(0)Γ(μ)exp(±iπμ/2)x^(−μ) 와 1/x 의 상수배만큼만 다르다는 것을 보인다."
requires: [complex-number, complex-field, modulus-of-complex-number, complex-exponential-function, principal-logarithm, right-half-plane, real-power, gamma-function, definition-of-pi, square-root-exists, improper-integral-of-complex-valued-function, integral-of-complex-valued-function, derivative-of-complex-valued-function, identity-theorem, addition-law-of-complex-exponential, derivative-of-complex-exponential, holomorphic-improper-parameter-integral, complex-derivative-rules, limits-of-exponential-logarithm-and-powers, p-integrals, laws-of-exponential-function, continuity-of-complex-operations, gamma-of-one-half, extreme-value-theorem, fundamental-theorem-for-complex-valued-functions, properties-of-integral-of-complex-valued-function, calculus-of-complex-valued-improper-integrals, complex-gamma-function]
proof: full
sources:
  - ref: temme-uniform-asymptotic
    loc: "3.4절 Algebraic singularities at both endpoints, 식 (3.19)–(3.21), p.15, 그 뒤의 문장, p.16; 3.3절 식 (3.12), p.14, 식 (3.18), p.15"
    checked: original
    note: "출처의 (3.19)는 [α, β] 의 양 끝에 (t − α)^{λ−1}(β − t)^{μ−1} 이 있는 적분이고, (3.20), (3.21)은 그 N 항의 전개를 증명 없이 적는다(중화 함수를 쓰는 다른 논문의 증명을 가리킨다). 이 항목의 (5)는 β 쪽의 특이점이 없고 N = 1 이며 α = 0 인 경우의 첫 항 Γ(λ)exp(iπλ/2)f(0)ω^{−λ} 를 출처의 λ 를 μ 로 적어 얻는 것과 같다. 두 번째 끝점의 항은 1/ω 의 크기이므로 이 항목에서는 차에 들어간다. 이 항목의 (5)는 부분적분으로 증명한다. 식 (3.18)은 잘린 프레넬 적분을 √(π/ω)e^{πi/4} 에서 두 꼬리를 뺀 것으로 쓴 것이고, (4)의 (ii)가 그 두 꼬리를 어림한 것이다."
  - ref: ma-microlocal-notes
    loc: "4.1.1소절, 식 (4.4)의 증명에 나오는 적분, p.32"
    checked: original
    note: "출처는 ∫_{−∞}^{+∞} e^{±ix²}dx = √π e^{±iπ/4} 를 코시의 적분 정리로 얻는다고만 적는다. (4)의 (i)에서 x = 1 인 경우이다. 이 항목은 경로를 옮기지 않고, 실수부가 양수인 λ 에서의 감마함수의 적분과 일치 정리, 꼬리의 어림으로 증명한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 예시의 수치와 매개변수 적분의 연속의 근거, 단원 글의 일반 문장을 고쳤다. 지휘자가 진술·증명을 읽고 수치 예를 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수, $\operatorname{Re}$, $i$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 복소수에서의 $\exp$는 [[complex-exponential-function]], 주 로그 $\operatorname{Log}$는 [[principal-logarithm|주 로그]], $\mathbb{H}_0 = \{\lambda \in \mathbb{C} : 0 < \operatorname{Re} \lambda\}$은 [[right-half-plane|오른쪽 반평면]], 양수의 실수 거듭제곱은 [[real-power]], 양의 실수에서의 $\Gamma$는 [[gamma-function|감마함수]], 원주율은 [[definition-of-pi|원주율]], 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다. $(0, \infty)$, $[R, \infty)$, $(0, b]$, $\mathbb{R}$ 위의 복소수값 함수의 이상적분과 그 수렴, 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], 닫힌구간 위의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]], 연속미분가능한 함수 $[0, b] \to \mathbb{C}$와 그 도함수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이다.

아래에서 $\mu$는 양의 실수이고, $\sigma$는 $1$이거나 $-1$이며, $x$는 양의 실수이다.

1. (실수부가 양수인 지수) $\lambda \in \mathbb{H}_0$이면 다음 이상적분은 절대수렴하고
   $$
   \begin{aligned}
   &\int_0^\infty t^{\mu - 1}\exp(-\lambda t)\,dt \\
   &\quad = \Gamma(\mu)\exp(-\mu \operatorname{Log} \lambda)
   \end{aligned}
   $$
   이다.
2. (꼬리의 어림) $0 < \mu < 1$이고 $\lambda$가 $0$이 아닌 복소수이며 $\operatorname{Re} \lambda \ge 0$이라 하자. 실수 $R > 0$에 대하여 $[R, \infty)$ 위의 $t^{\mu - 1}\exp(-\lambda t)$의 이상적분은 수렴하고
   $$
   \Bigl| \int_R^\infty t^{\mu - 1}\exp(-\lambda t)\,dt \Bigr| \le \frac{2R^{\mu - 1}}{|\lambda|}
   $$
   이다.
3. (**순허수인 지수**) $0 < \mu < 1$이면 다음 이상적분은 수렴하고
   $$
   \begin{aligned}
   &\int_0^\infty t^{\mu - 1}\exp(i\sigma xt)\,dt \\
   &\quad = \Gamma(\mu)\exp\Bigl(\frac{i\sigma\pi\mu}{2}\Bigr)x^{-\mu}
   \end{aligned}
   $$
   이다. 이 이상적분은 절대수렴하지 않는다.
4. (**프레넬 적분**) $u$에서의 값이 $\exp(i\sigma xu^2)$인 함수 $\mathbb{R} \to \mathbb{C}$에 대하여 다음이 성립한다.
   - (i) (값) $[0, \infty)$ 위의 이상적분과 $\mathbb{R}$ 위의 이상적분은 수렴하고
     $$
     \begin{aligned}
     &\int_{-\infty}^{\infty} \exp(i\sigma xu^2)\,du \\
     &\quad = 2\int_0^\infty \exp(i\sigma xu^2)\,du \\
     &\quad = \sqrt{\frac{\pi}{x}}\,\exp\Bigl(\frac{i\sigma\pi}{4}\Bigr)
     \end{aligned}
     $$
     이다.
   - (ii) (잘린 적분) $A$와 $B$가 양의 실수이면 $\bigl|\int_A^\infty \exp(i\sigma xu^2)\,du\bigr| \le \dfrac{1}{Ax}$이고
     $$
     \begin{aligned}
     &\Bigl| \int_{-A}^{B} \exp(i\sigma xu^2)\,du \\
     &\quad - \sqrt{\frac{\pi}{x}}\,\exp\Bigl(\frac{i\sigma\pi}{4}\Bigr) \Bigr| \\
     &\quad \le \frac{1}{x}\Bigl(\frac{1}{A} + \frac{1}{B}\Bigr)
     \end{aligned}
     $$
     이다.
5. (**끝점의 특이점**) $0 < \mu < 1$, $b > 0$이고 $g : [0, b] \to \mathbb{C}$가 연속미분가능하다고 하자. $(0, b]$ 위의 $t^{\mu - 1}g(t)\exp(i\sigma xt)$의 이상적분은 절대수렴하고, 실수 $C$가 있어 모든 $x > 0$에서
   $$
   \begin{aligned}
   &\Bigl| \int_0^b t^{\mu - 1}g(t)\exp(i\sigma xt)\,dt \\
   &\quad - g(0)\Gamma(\mu)\exp\Bigl(\frac{i\sigma\pi\mu}{2}\Bigr)x^{-\mu} \Bigr| \\
   &\quad \le \frac{C}{x}
   \end{aligned}
   $$
   이다. $C$는 $\mu$, $b$, $g$로 정해지고 $x$와 $\sigma$에 상관없다. 실수 $D$가 $[0, b]$의 모든 $t$에서 $|g'(t)| \le D$를 만족하면
   $$
   C = 2|g(0)|\,b^{\mu - 1} + Db^{\mu}\Bigl(1 + \frac{2}{\mu}\Bigr)
   $$
   로 잡을 수 있다.
:::

:::english
Complex numbers, $\operatorname{Re}$ and $i$ are those of the entry on complex numbers, the convention of writing a real number in place of a complex number is that of the entry on the field of complex numbers, and moduli are those of the entry on the modulus. $\exp$ at complex numbers is that of the entry on the complex exponential function, the principal logarithm $\operatorname{Log}$ is that of its own entry, $\mathbb{H}_0 = \{\lambda \in \mathbb{C} : 0 < \operatorname{Re} \lambda\}$ is that of the entry on right half-planes, real powers of positive numbers are those of the entry on real powers, $\Gamma$ at positive real numbers is that of the entry on the gamma function, $\pi$ is that of its own entry, and square roots are those of the entry on existence of square roots. Improper integrals of complex-valued functions over $(0, \infty)$, $[R, \infty)$, $(0, b]$ and $\mathbb{R}$, their convergence and absolute convergence are those of the entry on improper integrals of complex-valued functions; integrals over closed intervals are those of the entry on integrals of complex-valued functions; continuously differentiable functions $[0, b] \to \mathbb{C}$ and their derivatives are those of the entry on derivatives of complex-valued functions of a real variable.

Below, $\mu$ is a positive real number, $\sigma$ is $1$ or $-1$, and $x$ is a positive real number.

1. (Exponents with positive real part) If $\lambda \in \mathbb{H}_0$, the following improper integral converges absolutely and
   $$
   \begin{aligned}
   &\int_0^\infty t^{\mu - 1}\exp(-\lambda t)\,dt \\
   &\quad = \Gamma(\mu)\exp(-\mu \operatorname{Log} \lambda).
   \end{aligned}
   $$
2. (Estimate of the tail) Let $0 < \mu < 1$ and let $\lambda$ be a nonzero complex number with $\operatorname{Re} \lambda \ge 0$. For a real number $R > 0$ the improper integral of $t^{\mu - 1}\exp(-\lambda t)$ over $[R, \infty)$ converges and
   $$
   \Bigl| \int_R^\infty t^{\mu - 1}\exp(-\lambda t)\,dt \Bigr| \le \frac{2R^{\mu - 1}}{|\lambda|}.
   $$
3. (**Purely imaginary exponents**) If $0 < \mu < 1$, the following improper integral converges and
   $$
   \begin{aligned}
   &\int_0^\infty t^{\mu - 1}\exp(i\sigma xt)\,dt \\
   &\quad = \Gamma(\mu)\exp\Bigl(\frac{i\sigma\pi\mu}{2}\Bigr)x^{-\mu}.
   \end{aligned}
   $$
   This improper integral does not converge absolutely.
4. (**Fresnel integrals**) For the function $\mathbb{R} \to \mathbb{C}$ whose value at $u$ is $\exp(i\sigma xu^2)$ the following hold.
   - (i) (Value) The improper integrals over $[0, \infty)$ and over $\mathbb{R}$ converge and
     $$
     \begin{aligned}
     &\int_{-\infty}^{\infty} \exp(i\sigma xu^2)\,du \\
     &\quad = 2\int_0^\infty \exp(i\sigma xu^2)\,du \\
     &\quad = \sqrt{\frac{\pi}{x}}\,\exp\Bigl(\frac{i\sigma\pi}{4}\Bigr).
     \end{aligned}
     $$
   - (ii) (Truncated integrals) If $A$ and $B$ are positive real numbers, then $\bigl|\int_A^\infty \exp(i\sigma xu^2)\,du\bigr| \le \dfrac{1}{Ax}$ and
     $$
     \begin{aligned}
     &\Bigl| \int_{-A}^{B} \exp(i\sigma xu^2)\,du \\
     &\quad - \sqrt{\frac{\pi}{x}}\,\exp\Bigl(\frac{i\sigma\pi}{4}\Bigr) \Bigr| \\
     &\quad \le \frac{1}{x}\Bigl(\frac{1}{A} + \frac{1}{B}\Bigr).
     \end{aligned}
     $$
5. (**Singularity at an end point**) Let $0 < \mu < 1$ and $b > 0$, and let $g : [0, b] \to \mathbb{C}$ be continuously differentiable. The improper integral of $t^{\mu - 1}g(t)\exp(i\sigma xt)$ over $(0, b]$ converges absolutely, and there is a real number $C$ such that for every $x > 0$
   $$
   \begin{aligned}
   &\Bigl| \int_0^b t^{\mu - 1}g(t)\exp(i\sigma xt)\,dt \\
   &\quad - g(0)\Gamma(\mu)\exp\Bigl(\frac{i\sigma\pi\mu}{2}\Bigr)x^{-\mu} \Bigr| \\
   &\quad \le \frac{C}{x}.
   \end{aligned}
   $$
   $C$ is determined by $\mu$, $b$ and $g$, and does not depend on $x$ or $\sigma$. If a real number $D$ satisfies $|g'(t)| \le D$ for all $t$ in $[0, b]$, one can take
   $$
   C = 2|g(0)|\,b^{\mu - 1} + Db^{\mu}\Bigl(1 + \frac{2}{\mu}\Bigr).
   $$
:::

## 직관

$\exp(ixt)$는 크기가 늘 $1$이고 원을 따라 돕니다. $x$가 크면 아주 빨리 돌기 때문에, 천천히 변하는 함수에 곱해 적분하면 이웃한 구간의 값이 거의 지워집니다. 남는 것은 지워질 짝이 모자란 곳, 곧 끝점과 특이점 부근입니다.

매끄러운 끝점은 $1/x$쯤의 값을 남깁니다. $t = 0$에서 $t^{\mu - 1}$처럼 커지면 더 많이 남아 $x^{-\mu}$쯤이 됩니다. $0 < \mu < 1$이므로 이쪽이 훨씬 큽니다. 그래서 (5)에서 반대쪽 끝점 $b$의 몫은 차 $C/x$ 안에 들어갑니다.

값 $\Gamma(\mu)\exp(i\pi\mu/2)$는 감마함수의 적분에서 옵니다. $\int_0^\infty t^{\mu - 1}\exp(-\lambda t)\,dt$는 양수 $\lambda$에서 $\Gamma(\mu)\lambda^{-\mu}$이고, $\lambda$를 오른쪽 반평면 안에서 $-i$로 옮겨 가면 $\lambda^{-\mu}$이 $\exp(i\pi\mu/2)$가 됩니다. $-i$의 편각이 $-\pi/2$이기 때문입니다.

## 증명

"이상적분 (n)"은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], "치환 (n)"은 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]], "감마 (n)"은 [[complex-gamma-function|복소 감마함수]], "로그 (n)"은 [[principal-logarithm|주 로그]]의 번호입니다.

:::idea
(1)은 양수 $\lambda$에서 아는 등식을 [[identity-theorem|일치 정리]]로 반평면 전체에 넓힌 것입니다. (3)은 $\lambda = \varepsilon - i\sigma$로 두고 $\varepsilon$을 $0$으로 보내 얻습니다. 꼬리의 어림 (2)가 $\varepsilon$과 상관없이 성립하므로 극한을 적분과 바꿀 수 있습니다. (5)는 $g(t)$를 $g(0)$과 $g(t) - g(0)$으로 나눕니다.
:::

:::hint
(2)는 $t^{\mu - 1}$을 미분하고 $\exp(-\lambda t)$를 적분하는 부분적분입니다. $t^{\mu - 1}$은 순감소이므로 도함수의 절댓값의 적분이 끝값의 차로 나옵니다.
:::

:::hint
(5)에서 $h(t) = t^{\mu - 1}(g(t) - g(0))$은 $0$ 부근에서 $t^\mu$의 상수배로 눌리고 $h'$은 $t^{\mu - 1}$의 상수배로 눌립니다. 그러면 부분적분 한 번으로 $1/x$을 얻습니다.
:::

:::proof
$|\exp(z)| = \exp(\operatorname{Re} z)$([[addition-law-of-complex-exponential]]의 (6))를 되풀이하여 쓴다. 특히 $t \ge 0$이고 $\operatorname{Re}\lambda \ge 0$이면 $|\exp(-\lambda t)| \le 1$이다.

**1의 증명.** $h(t, \lambda) = t^{\mu - 1}\exp(-\lambda t)$로 정한 $h : (0, \infty) \times \mathbb{H}_0 \to \mathbb{C}$는 연속이고, $t$를 고정하면 [[derivative-of-complex-exponential]]의 (3)에 의해 $\lambda$의 정칙함수이다. $p \in \mathbb{H}_0$이면 $r = \frac12\operatorname{Re} p$로 둘 때 [[right-half-plane|오른쪽 반평면]]의 (3)에 의해 $B(p, r) \subseteq \mathbb{H}_0$이고 $B(p, r)$의 모든 $\lambda$에서 $\operatorname{Re}\lambda > r$이므로 $|h(t, \lambda)| \le t^{\mu - 1}\exp(-rt)$이다. 오른쪽의 이상적분은 감마 (6)에 의해 수렴한다. 따라서 [[holomorphic-improper-parameter-integral|매개변수에 대해 정칙인 이상적분]]의 (1)에 의해 왼쪽의 이상적분은 절대수렴하고 그 값은 $\mathbb{H}_0$ 위의 정칙함수 $H$이다.

로그 (1)의 (i)에 의해 $\mathbb{H}_0$은 $\operatorname{Log}$의 정의역에 포함되고, 로그 (2)와 연쇄 법칙([[complex-derivative-rules]])에 의해 $K(\lambda) = \Gamma(\mu)\exp(-\mu\operatorname{Log}\lambda)$도 $\mathbb{H}_0$ 위의 정칙함수이다. $\lambda$가 양의 실수이면 감마 (6)에 의해 $H(\lambda) = \Gamma(\mu)\lambda^{-\mu}$이고, 로그 (6)에 의해 $K(\lambda) = \Gamma(\mu)\exp(-\mu\ln\lambda) = \Gamma(\mu)\lambda^{-\mu}$이다. $\mathbb{H}_0$은 영역이고([[right-half-plane|오른쪽 반평면]]의 (1)) $1$은 $H$와 $K$가 같은 점의 집합의 집적점이므로, [[identity-theorem|일치 정리]]의 (2)에 의해 $\mathbb{H}_0$에서 $H = K$이다.

**2의 증명.** $[R, \infty)$에서 $u(t) = t^{\mu - 1}$, $v(t) = -\lambda^{-1}\exp(-\lambda t)$로 두면 $u$와 $v$는 연속미분가능하고 $v'(t) = \exp(-\lambda t)$, $|v(t)| \le 1/|\lambda|$, $u'(t) = (\mu - 1)t^{\mu - 2}$이다. $\mu - 1 < 0$이므로 $|u(t)v(t)| \le t^{\mu - 1}/|\lambda|$의 오른쪽은 $\infty$에서 $0$으로 수렴하고([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)), $uv$의 오른쪽 끝값은 $0$이다(이상적분 (9)의 (ii)). 또 $|u'(t)v(t)| \le (1 - \mu)t^{\mu - 2}/|\lambda|$이고 [[p-integrals|p-적분]]의 (1)에 의해 $\int_R^\infty (1 - \mu)t^{\mu - 2}\,dt = R^{\mu - 1}$이므로, $u'v$의 이상적분은 절대수렴하고 그 절댓값은 $R^{\mu - 1}/|\lambda|$ 이하이다. 치환 (5)에 의해 $uv'$의 이상적분은 수렴하고
$$
\int_R^\infty uv' = -u(R)v(R) - \int_R^\infty u'v
$$
이며, 오른쪽의 절댓값은 $2R^{\mu - 1}/|\lambda|$ 이하이다.

**3의 증명.** 먼저 $x = 1$인 경우를 보인다. $\lambda_0 = -i\sigma$로 두면 $\exp(i\sigma t) = \exp(-\lambda_0 t)$이고 $|\lambda_0| = 1$이다. $(0, 1]$에서 $|t^{\mu - 1}\exp(-\lambda_0 t)| = t^{\mu - 1}$이고 이것의 이상적분은 [[p-integrals|p-적분]]의 (2)에 의해 수렴하며, $[1, \infty)$ 위의 이상적분은 (2)에 의해 수렴한다. 이상적분 (7)에 의해 $L = \int_0^\infty t^{\mu - 1}\exp(-\lambda_0 t)\,dt$가 수렴한다.

자연수 $n$마다 $\lambda_n = \frac1n + \lambda_0$으로 두면 $\lambda_n \in \mathbb{H}_0$이고 $|\lambda_n| \ge |\operatorname{Im}\lambda_n| = 1$이다. (1)의 적분을 $H(\lambda_n)$으로 쓰자. $R > 0$이면 $0 < t \le R$에서
$$
\begin{aligned}
&|\exp(-\lambda_n t) - \exp(-\lambda_0 t)| \\
&\quad = 1 - \exp(-t/n) \le \frac{t}{n} \le \frac{R}{n}
\end{aligned}
$$
이다([[laws-of-exponential-function]]의 (4)). $(0, R]$과 $[R, \infty)$로 나누고 뒤쪽에 (2)를 두 번 쓰면
$$
|H(\lambda_n) - L| \le \frac{R}{n}\cdot\frac{R^\mu}{\mu} + 4R^{\mu - 1}
$$
이다. $\varepsilon > 0$이 주어지면 $4R^{\mu - 1} < \varepsilon/2$인 $R$을 먼저 고르고, 그다음 충분히 큰 모든 $n$에서 첫 항이 $\varepsilon/2$보다 작다. 따라서 $H(\lambda_n)$은 $L$로 수렴한다.

한편 $\operatorname{Im}\lambda_0 \ne 0$이므로 로그 (1)의 (i)에 의해 $\lambda_0$은 $\operatorname{Log}$의 정의역에 속하고, $\exp(-i\sigma\pi/2) = -i\sigma = \lambda_0$([[definition-of-pi|원주율]]의 (3)과 [[addition-law-of-complex-exponential]]의 (5))이며 $-\pi < -\sigma\pi/2 < \pi$이므로 로그 (4)에 의해 $\operatorname{Log}\lambda_0 = -i\sigma\pi/2$이다. $\lambda_n$은 $\lambda_0$으로 수렴하고 $\operatorname{Log}$와 $\exp$는 연속이므로, (1)에 의해 $H(\lambda_n) = \Gamma(\mu)\exp(-\mu\operatorname{Log}\lambda_n)$은 $\Gamma(\mu)\exp(i\sigma\pi\mu/2)$로 수렴한다([[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (ii)). 극한은 하나뿐이므로 $L = \Gamma(\mu)\exp(i\sigma\pi\mu/2)$이다.

일반의 $x > 0$에서는 $f(t) = t^{\mu - 1}\exp(i\sigma t)$라 하면 $t^{\mu - 1}\exp(i\sigma xt) = x^{1 - \mu}f(xt)$이므로, 치환 (2)의 (i)에 의해 이상적분은 수렴하고 그 값은 $x^{1 - \mu}\cdot x^{-1}L = x^{-\mu}L$이다.

$|t^{\mu - 1}\exp(i\sigma xt)| = t^{\mu - 1}$이고 $[1, \infty)$ 위의 $t^{\mu - 1}$의 이상적분은 [[p-integrals|p-적분]]의 (1)에 의해 발산하므로, 이상적분 (7)에 의해 절대수렴하지 않는다.

**4의 증명.** $f(t) = \frac12 t^{-1/2}\exp(i\sigma xt)$($t > 0$)와 $\psi(u) = u^2$으로 두자. $u > 0$에서 $\psi'(u) = 2u > 0$이고 $f(\psi(u))\psi'(u) = \exp(i\sigma xu^2)$이다. $\psi$는 $(0, \infty)$를 $(0, \infty)$로, $[A, \infty)$를 $[A^2, \infty)$로 옮기므로 치환 (1)에 의해
$$
\begin{aligned}
\int_0^\infty \exp(i\sigma xu^2)\,du &= \int_0^\infty f, \\
\int_A^\infty \exp(i\sigma xu^2)\,du &= \int_{A^2}^\infty f
\end{aligned}
$$
이다. 첫째 줄의 왼쪽은 $(0, \infty)$ 위의 이상적분이다. (3)을 $\mu = \frac12$로 쓰고 $\Gamma(\frac12) = \sqrt{\pi}$([[gamma-of-one-half|감마함수의 반정수 값]])를 넣으면 첫째 값은 $\frac12\sqrt{\pi/x}\exp(i\sigma\pi/4)$이다. 이것을 $L_1$로 쓰자. (2)를 $\mu = \frac12$, $\lambda = -i\sigma x$, $R = A^2$으로 쓰면 둘째 값의 절댓값은 $\frac12\cdot 2(A^2)^{-1/2}/x = 1/(Ax)$ 이하이다.

$0 < \varepsilon$이고 $0 < s < d$이면 $\bigl|\int_0^d \exp(i\sigma xu^2)\,du - \int_s^d \exp(i\sigma xu^2)\,du\bigr| \le s$이므로, 이상적분 (3)에서 $s$를 $\varepsilon$보다 작게 잡으면 충분히 큰 모든 $d$에서 $\bigl|\int_0^d \exp(i\sigma xu^2)\,du - L_1\bigr| < 2\varepsilon$이다. 따라서 $[0, \infty)$ 위의 이상적분도 $L_1$로 수렴한다. $\exp(i\sigma x(-u)^2) = \exp(i\sigma xu^2)$이므로 치환 (2)의 (ii)에 의해 $(-\infty, 0]$ 위의 이상적분도 $L_1$이고, 이상적분 (7)에 의해 $\mathbb{R}$ 위의 이상적분은 $2L_1$이다. 이것이 (i)이다.

이상적분 (7)에 의해 $\int_{-A}^{B}$는 $2L_1$에서 $\int_{-\infty}^{-A}$와 $\int_B^\infty$를 뺀 것이고, 앞의 것은 뒤집기에 의해 $\int_A^\infty$와 같다. 두 꼬리의 절댓값은 $1/(Ax)$, $1/(Bx)$ 이하이므로 (ii)가 성립한다.

**5의 증명.** $g$는 $[0, b]$에서 연속이므로 $|g|$는 유계이고, $|t^{\mu - 1}g(t)\exp(i\sigma xt)|$는 $t^{\mu - 1}$의 상수배 이하이다. [[p-integrals|p-적분]]의 (2)와 이상적분 (6)의 (i)에 의해 이상적분은 절대수렴한다. $|g'|$도 연속이므로 진술의 $D$가 있다([[extreme-value-theorem|최대·최소 정리]]).

$g(t) = g(0) + (g(t) - g(0))$으로 나눈다. (3)과 이상적분 (7)과 $\lambda = -i\sigma x$, $R = b$로 쓴 (2)에 의해
$$
\begin{aligned}
&\Bigl| \int_0^b t^{\mu - 1}\exp(i\sigma xt)\,dt \\
&\quad - \Gamma(\mu)\exp\Bigl(\frac{i\sigma\pi\mu}{2}\Bigr)x^{-\mu} \Bigr| \\
&\quad \le \frac{2b^{\mu - 1}}{x}
\end{aligned}
$$
이다.

$(0, b]$에서 $h(t) = t^{\mu - 1}(g(t) - g(0))$, $v(t) = (i\sigma x)^{-1}\exp(i\sigma xt)$로 두자. [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)과 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (4)에 의해 $|g(t) - g(0)| \le Dt$이므로 $|h(t)| \le Dt^\mu$이다. 곱의 법칙으로 $h'(t) = (\mu - 1)t^{\mu - 2}(g(t) - g(0)) + t^{\mu - 1}g'(t)$이고
$$
\begin{aligned}
|h'(t)| &\le (1 - \mu)Dt^{\mu - 1} + Dt^{\mu - 1} \\
&\le 2Dt^{\mu - 1}
\end{aligned}
$$
이다. $|v(t)| = 1/x$이므로 $hv$의 왼쪽 끝값은 $0$이고, $h'v$의 이상적분은 절대수렴하며 그 절댓값은 $\dfrac{2D}{x}\cdot\dfrac{b^\mu}{\mu}$ 이하이다. $v'(t) = \exp(i\sigma xt)$이므로 치환 (5)에 의해
$$
\begin{aligned}
&\Bigl| \int_0^b h(t)\exp(i\sigma xt)\,dt \Bigr| \\
&\quad = \Bigl| h(b)v(b) - \int_0^b h'v \Bigr| \\
&\quad \le \frac{Db^\mu}{x} + \frac{2Db^\mu}{\mu x}
\end{aligned}
$$
이다. 앞의 어림에 $|g(0)|$을 곱한 것과 더하면 진술의 $C$를 얻는다.
:::

## 예시와 반례

:::example[$\cos(u^2)$과 $\sin(u^2)$의 적분]
(4)의 (i)에서 $x = 1$, $\sigma = 1$로 두고 실수부와 허수부를 읽으면, $\cos(\pi/4) = \sin(\pi/4) = \tfrac{1}{\sqrt2}$이므로

$$
\begin{aligned}
&\int_0^\infty \cos(u^2)\,du \\
&\quad = \int_0^\infty \sin(u^2)\,du \\
&\quad = \frac12\sqrt{\frac{\pi}{2}} = 0.626657\ldots
\end{aligned}
$$

입니다. $\cos(u^2)$은 $u$가 커져도 $0$으로 가지 않지만, 점점 빨리 진동하여 이상적분이 수렴합니다.
:::

:::example[유한한 구간에서의 어림]
$\mu = \tfrac12$, $b = 1$, $g(t) = 1$이면 $D = 0$으로 잡을 수 있으므로 (5)에서 $C = 2$입니다. 실수부를 읽으면

$$
\Bigl| \int_0^1 \frac{\cos(xt)}{\sqrt{t}}\,dt - \sqrt{\frac{\pi}{2x}} \Bigr| \le \frac{2}{x}
$$

입니다. $x = 100$이면 적분은 $0.120225\ldots$이고 $\sqrt{\pi/200} = 0.125331\ldots$이며, 차는 $0.0051$쯤으로 $0.02$보다 작습니다.
:::

:::counterexample[$\mu = 1$이면 (3)의 이상적분은 수렴하지 않는다]
$\mu = 1$이면 적분하는 함수는 $\exp(i\sigma xt)$입니다. $x = 1$, $\sigma = 1$일 때 $\int_0^d \exp(it)\,dt = \dfrac{\exp(id) - 1}{i}$은 $d = 2\pi n$에서 $0$이고 $d = (2n - 1)\pi$에서 $2i$이므로 $d$가 커질 때 수렴하지 않습니다. (2)의 어림에 해당하는 한계 $2R^{\mu - 1}/|\lambda|$가 $R$이 커져도 $0$으로 가지 않는 경우입니다.
:::

## 확인 질문

:::check[(3)의 증명에서 $\operatorname{Re}\lambda > 0$인 $\lambda$를 거쳐 간 까닭은 무엇인가?]
$\operatorname{Re}\lambda > 0$이면 (1)의 이상적분이 절대수렴하여 매개변수에 대해 정칙인 함수가 되고, 일치 정리를 쓸 수 있습니다. 순허수인 $\lambda$에서는 절대수렴하지 않으므로 이 길을 바로 쓸 수 없습니다. 대신 $\varepsilon$과 상관없는 꼬리의 어림 (2)로 극한을 옮깁니다.
:::

:::check[$g(0) = 0$이면 (5)는 무엇을 말하는가?]
$\int_0^b t^{\mu - 1}g(t)\exp(i\sigma xt)\,dt$의 절댓값이 $C/x$ 이하라는 것입니다. $g(0) = 0$이면 $t^{\mu - 1}g(t)$는 $0$ 부근에서 $t^\mu$의 상수배 이하로 작아서, 특이점이 없는 끝점과 같은 크기의 값만 남깁니다.
:::
