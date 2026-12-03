---
title: 적분의 코시–슈바르츠 부등식과 삼각부등식
title_en: Cauchy–Schwarz and Triangle Inequalities for Integrals
aliases: [적분 내적의 코시–슈바르츠 부등식, L² 반노름의 삼각부등식, 적분의 코시–슈바르츠 부등식, Cauchy–Schwarz inequality for integrals, triangle inequality for the L2 seminorm]
kind: theorem
field: harmonic-analysis
msc: ["26D15"]
level: undergrad
summary: "적분가능한 2π-주기함수 f, g 에 대하여 |⟨f, g⟩₂| ≤ ‖f‖₂‖g‖₂ 이다. 적분 내적은 양의 정부호가 아니므로 ‖g‖₂ = 0 인 경우를 따로 보이고, 판별식을 쓰지 않는다. 그 따름으로 L² 반노름의 삼각부등식, 역삼각부등식, (1/2π)∫|f| ≤ ‖f‖₂ 가 나온다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, monotonicity-of-the-integral, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, fourier-coefficients, fourier-coefficients-of-basic-functions, trigonometric-polynomial, integral-inner-product]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.6소절 Parseval's theorem, Theorem 11.8.13 의 증명 (pp.204–205); 11.8.7소절 Exercises, Exercise 11.8.5, Exercise 11.8.6 (p.206)"
    checked: original
    note: "출처는 파스발 정리(Theorem 11.8.13)의 증명에서 L² 반노름의 삼각부등식을 'Exercise 11.8.6' 으로 쓰고(p.204), 적분의 코시–슈바르츠 부등식은 'left as Exercise 11.8.5' 이며 유한차원의 것과 크게 다르지 않다고 적으며, 같은 곳에서 이 부등식을 Schwarz, Cauchy–Schwarz, Cauchy–Bunyakovsky–Schwarz 부등식이라 부른다(p.205). Exercise 11.8.5(p.206)는 리만 적분가능한 함수에 대하여 |∫_a^b f(x)\\overline{g(x)} dx|² ≤ ∫_a^b |f(x)|² dx ∫_a^b |g(x)|² dx 를 증명하라는 것이고, Exercise 11.8.6(p.206)은 [−π, π] 위의 리만 적분가능한 함수에 대하여 ‖f + g‖₂ ≤ ‖f‖₂ + ‖g‖₂ 를 증명하라는 것이다. (1)은 Exercise 11.8.5 의 부등식을 [a, b] = [−π, π] 에서 양변에 1/(4π²) 를 곱한 것의 제곱근이고, (2)의 첫 식이 Exercise 11.8.6 이다. 증명은 이 항목이 썼다."
  - ref: lebl-basic-analysis-2
    loc: "8.2절 Analysis with vector spaces, Theorem 8.2.2 (pp.20–21)"
    checked: original
    note: "출처는 ℝⁿ 의 코시–슈바르츠 부등식(Theorem 8.2.2, p.20)을, x 와 y 가 0 이 아니고 서로의 스칼라배가 아닐 때 ‖x + ty‖² 이 t 의 이차식으로 늘 양수라는 것과 그 판별식으로 증명하고, 바로 뒤에서 ℝⁿ 의 삼각부등식을 ‖x + y‖² 의 전개로 보인다(p.21). 이 항목의 (1)의 증명도 ‖f − λcg‖₂² 을 실수 λ 의 식으로 펼치지만, 판별식 대신 λ 에 값을 하나 넣고, ‖g‖₂ = 0 인 경우를 따로 보인다. (2)의 증명은 출처의 삼각부등식의 증명과 같은 길이다."
  - ref: lebl-basic-analysis
    loc: "7.1절 Metric spaces, Lemma 7.1.4 (pp.257–258)"
    checked: original
    note: "출처는 ℝⁿ 의 코시–슈바르츠 부등식(Lemma 7.1.4)을 증명하고, 각주에서 Cauchy–Bunyakovsky–Schwarz 부등식이라고도 부르며 부냐콥스키와 슈바르츠는 무한차원판을 증명했다고 적는다(p.257)."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 주장과 수치를 표본 확인했다."
added: 2026-12-03
---

:::statement
적분가능한 $2\pi$-주기함수는 [[fourier-coefficients|푸리에 계수]]의 것이고, 적분 내적 $\langle f, g \rangle_2$, L² 반노름 $\|f\|_2$와 그 안에 값의 식을 쓰는 약속은 [[integral-inner-product|적분 내적]]의 것이다. 복소수의 절댓값은 [[modulus-of-complex-number]]의 것이고, 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다.

$f$, $g$, $h$가 적분가능한 $2\pi$-주기함수이면 다음이 성립한다.

1. (**코시–슈바르츠 부등식**) $|\langle f, g \rangle_2| \le \|f\|_2\,\|g\|_2$이다. 특히 $\|g\|_2 = 0$이면 $\langle f, g \rangle_2 = \langle g, f \rangle_2 = 0$이다.
2. (**삼각부등식**)
   $$
   \begin{aligned}
   \|f + g\|_2 &\le \|f\|_2 + \|g\|_2, \\
   \|f - g\|_2 &\le \|f\|_2 + \|g\|_2, \\
   \|f - h\|_2 &\le \|f - g\|_2 \\
   &\quad + \|g - h\|_2
   \end{aligned}
   $$
   이고, $\bigl|\,\|f\|_2 - \|g\|_2\,\bigr| \le \|f - g\|_2$이다.
3. (평균과의 비교) 실함수 $|f|$는 $[-\pi, \pi]$에서 적분가능하고
   $$
   \frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x)|\,dx \le \|f\|_2
   $$
   이다.
4. (내적의 차) $\bigl|\langle f, g \rangle_2 - \langle h, g \rangle_2\bigr| \le \|f - h\|_2\,\|g\|_2$이다.
:::

:::english
Integrable $2\pi$-periodic functions are those of the entry on Fourier coefficients, and the integral inner product $\langle f, g \rangle_2$, the L² seminorm $\|f\|_2$, and the convention of writing value expressions inside them are those of the entry on the integral inner product. The modulus of a complex number is that of the corresponding entry, and integrals are those of the entry on the integral of a complex-valued function.

If $f$, $g$, $h$ are integrable $2\pi$-periodic functions, then the following hold.

1. (**Cauchy–Schwarz inequality**) $|\langle f, g \rangle_2| \le \|f\|_2\,\|g\|_2$. In particular, if $\|g\|_2 = 0$, then $\langle f, g \rangle_2 = \langle g, f \rangle_2 = 0$.
2. (**Triangle inequality**)
   $$
   \begin{aligned}
   \|f + g\|_2 &\le \|f\|_2 + \|g\|_2, \\
   \|f - g\|_2 &\le \|f\|_2 + \|g\|_2, \\
   \|f - h\|_2 &\le \|f - g\|_2 \\
   &\quad + \|g - h\|_2,
   \end{aligned}
   $$
   and $\bigl|\,\|f\|_2 - \|g\|_2\,\bigr| \le \|f - g\|_2$.
3. (Comparison with the mean) The real-valued function $|f|$ is integrable on $[-\pi, \pi]$ and
   $$
   \frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x)|\,dx \le \|f\|_2.
   $$
4. (Difference of inner products) $\bigl|\langle f, g \rangle_2 - \langle h, g \rangle_2\bigr| \le \|f - h\|_2\,\|g\|_2$.
:::

## 직관

$\mathbb{C}^n$이나 내적공간의 코시–슈바르츠 부등식은 흔히 판별식으로 증명합니다. $\|x + ty\|^2$을 실수 $t$의 이차식으로 보고, 이 식이 늘 $0$ 이상이므로 판별식이 $0$ 이하라는 것입니다. 이 논법은 $y$의 길이가 $0$이 아니어야 이차식이 됩니다. 내적공간에서는 $\|y\| = 0$이면 $y = 0$이라 따로 볼 것이 없지만, 적분 내적에서는 $\|g\|_2 = 0$이어도 $g$가 영함수가 아닐 수 있습니다([[integral-inner-product|적분 내적]]의 (4)의 (ii)).

그래서 이 항목은 $\|f - \lambda c g\|_2^2 \ge 0$($c = \langle f, g \rangle_2$, $\lambda$는 실수)에서 두 경우를 나눕니다. $\|g\|_2 > 0$이면 $\lambda = 1/\|g\|_2^2$을 넣는 것으로 끝납니다. $\|g\|_2 = 0$이면 식이 $\|f\|_2^2 - 2\lambda|c|^2$이 되어 $\lambda$의 이차항이 없어지는데, 이것이 모든 $\lambda$에서 $0$ 이상이려면 $\lambda$의 계수 $-2|c|^2$이 $0$이어야 합니다. 곧 $c = 0$입니다. 반노름이 $0$인 함수는 어떤 함수와도 내적이 $0$이라는 것이 (1)의 둘째 문장입니다.

(3)은 (1)을 $|f|$와 상수함수 $1$에 쓴 것입니다. 평균 $\frac{1}{2\pi}\int|f|$는 크기의 "산술 평균"이고 $\|f\|_2$는 "제곱 평균의 제곱근"이어서, 제곱 평균의 제곱근이 산술 평균보다 작지 않다는 익숙한 부등식의 적분판입니다. 두 쪽이 같아지는 것은 예를 들어 $|f|$가 상수일 때입니다.

## 증명

:::idea
$c = \langle f, g \rangle_2$와 실수 $\lambda$에 대해 $0 \le \|f - \lambda c g\|_2^2 = \|f\|_2^2 - 2\lambda|c|^2 + \lambda^2|c|^2\|g\|_2^2$을 얻는다. $\|g\|_2 > 0$이면 $\lambda = 1/\|g\|_2^2$을, $\|g\|_2 = 0$이고 $c \ne 0$이면 큰 $\lambda$를 넣어 모순을 얻는다. 삼각부등식은 [[integral-inner-product|적분 내적]]의 (5)의 전개에 (1)을 넣는다.
:::

:::hint
$\langle f, \lambda c g \rangle_2$를 둘째 자리의 켤레 선형성으로 $\lambda\overline{c}\,c = \lambda|c|^2$으로 바꿉니다. 실수 $\lambda$의 켤레는 자기 자신입니다.
:::

:::proof
"내적 (n)"은 [[integral-inner-product]], "순서 (n)"은 [[order-properties-of-reals]], "절댓값 (n)"은 [[modulus-of-complex-number]]의 번호이다.

**1의 증명.** $c = \langle f, g \rangle_2$로 두고 $\lambda$를 실수라 하자. [[fourier-coefficients]]의 (2)에 의해 $\lambda c g$와 $f - \lambda c g$는 적분가능한 $2\pi$-주기함수이다. 내적 (2)와 [[complex-conjugate]]의 (2), (4)에 의해 $\langle f, \lambda c g \rangle_2 = \overline{\lambda c}\,c = \lambda\,\overline{c}\,c$이고, 절댓값 (2)에 의해 이것은 실수 $\lambda|c|^2$이다. 내적 (3)과 절댓값 (3), (5)에 의해 $\|\lambda c g\|_2^2 = |\lambda|^2|c|^2\|g\|_2^2 = \lambda^2|c|^2\|g\|_2^2$이다([[absolute-value]]의 (5)). 내적 (5)의 둘째 식에 넣으면
$$
\begin{aligned}
0 &\le \|f - \lambda c g\|_2^2 \\
&= \|f\|_2^2 - 2\lambda|c|^2 \\
&\quad + \lambda^2|c|^2\|g\|_2^2
\end{aligned}
$$
이다. 왼쪽의 부등식은 내적 (1)에 의해 L² 반노름이 $0$ 이상인 실수이므로 그 제곱이 $0$ 이상이라는 것이다(순서 (5)의 (iii)). 이 부등식은 모든 실수 $\lambda$에서 성립한다.

*$\|g\|_2 = 0$인 경우.* 부등식은 $0 \le \|f\|_2^2 - 2\lambda|c|^2$이다. $|c| > 0$이라 하자. $\lambda = \|f\|_2^2/|c|^2 + 1$을 넣으면 오른쪽은
$$
\begin{aligned}
&\|f\|_2^2 - 2\|f\|_2^2 - 2|c|^2 \\
&\quad = -\|f\|_2^2 - 2|c|^2
\end{aligned}
$$
이고, $\|f\|_2^2 \ge 0$이고 $|c|^2 > 0$(순서 (5)의 (i))이므로 이것은 음수이다. 모순이므로 $|c| = 0$이고, 절댓값 (1)에 의해 $c = 0$이다. 따라서 $|\langle f, g \rangle_2| = 0 = \|f\|_2 \cdot 0$이다.

*$\|g\|_2 > 0$인 경우.* $\lambda = 1/\|g\|_2^2$을 넣으면
$$
\begin{aligned}
0 &\le \|f\|_2^2 - \frac{2|c|^2}{\|g\|_2^2} \\
&\quad + \frac{|c|^2}{\|g\|_2^2} \\
&= \|f\|_2^2 - \frac{|c|^2}{\|g\|_2^2}
\end{aligned}
$$
이다. 양변에 양수 $\|g\|_2^2$을 곱하면 $|c|^2 \le \|f\|_2^2\|g\|_2^2 = (\|f\|_2\|g\|_2)^2$이고, $|c|$와 $\|f\|_2\|g\|_2$는 $0$ 이상이므로 순서 (7)의 (iii)에 의해 $|c| \le \|f\|_2\|g\|_2$이다.

$\|g\|_2 = 0$이면 첫째 경우에 의해 $\langle f, g \rangle_2 = 0$이고, 내적 (2)에 의해 $\langle g, f \rangle_2 = \overline{0} = 0$이다.

**2의 증명.** 모든 복소수 $w$에서 절댓값 (6)과 [[absolute-value]]의 (6)에 의해 $\operatorname{Re} w \le |\operatorname{Re} w| \le |w|$이다. 내적 (5)의 첫째 식과 (1)에 의해
$$
\begin{aligned}
\|f + g\|_2^2 &\le \|f\|_2^2 + \|g\|_2^2 \\
&\quad + 2\|f\|_2\|g\|_2 \\
&= (\|f\|_2 + \|g\|_2)^2
\end{aligned}
$$
이고, 양쪽의 밑이 $0$ 이상이므로 순서 (7)의 (iii)에 의해 첫째 부등식이 나온다. 둘째 부등식은 첫째를 $f$와 $(-1)g$에 쓴 것이다. 모든 $x$에서 $f(x) + (-1)g(x) = f(x) - g(x)$이고, 내적 (3)에 의해 $\|(-1)g\|_2 = |-1|\,\|g\|_2 = \|g\|_2$이다. 셋째 부등식은 첫째를 $f - g$와 $g - h$에 쓴 것이다. 모든 $x$에서 $(f(x) - g(x)) + (g(x) - h(x)) = f(x) - h(x)$이다.

마지막 부등식: 첫째 부등식을 $f - g$와 $g$에 쓰면 $\|f\|_2 \le \|f - g\|_2 + \|g\|_2$이다. $g - f = (-1)(f - g)$이므로 내적 (3)에 의해 $\|g - f\|_2 = \|f - g\|_2$이고, 같은 방법으로 $\|g\|_2 \le \|f - g\|_2 + \|f\|_2$이다. 두 부등식은 $-\|f - g\|_2 \le \|f\|_2 - \|g\|_2 \le \|f - g\|_2$이고, [[absolute-value]]의 (7)에 의해 진술의 부등식이다.

**3의 증명.** [[properties-of-integral-of-complex-valued-function]]의 (2)에 의해 실함수 $|f|$는 $[-\pi, \pi]$에서 적분가능하다. $x$에서의 값이 $|f(x)|$인 함수 $\mathbb{R} \to \mathbb{C}$를 $F$, 값이 $1$인 상수함수를 $1$로 쓰자. 내적 (3)에 의해 $F$와 $1$은 적분가능한 $2\pi$-주기함수이고 $\|F\|_2 = \|f\|_2$, $\|1\|_2 = 1$이다. 모든 $x$에서 $F(x)\overline{1} = F(x)$이므로 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)에 의해
$$
\langle F, 1 \rangle_2 = \frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x)|\,dx
$$
이고(오른쪽을 복소수로 읽은 것), [[monotonicity-of-the-integral]]의 (4)에 의해 오른쪽은 $0$ 이상인 실수이다. 따라서 절댓값 (5)와 [[absolute-value]]의 (1)에 의해 $|\langle F, 1 \rangle_2|$는 오른쪽 자신이다. (1)을 $F$와 $1$에 쓰면 진술의 부등식이다.

**4의 증명.** 내적 (2)에 의해 $\langle f, g \rangle_2 - \langle h, g \rangle_2 = \langle f - h, g \rangle_2$이다. [[fourier-coefficients]]의 (2)에 의해 $f - h$는 적분가능한 $2\pi$-주기함수이므로, (1)을 $f - h$와 $g$에 쓰면 진술의 부등식이다. $\blacksquare$
:::

## 예시와 반례

:::example[절댓값 함수에서의 평균과 제곱 평균]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (3)의 절댓값 함수 $g$는 $[-\pi, \pi]$에서 $g(x) = |x| \ge 0$이므로 $\frac{1}{2\pi}\int_{-\pi}^{\pi}|g(x)|\,dx = \hat{g}(0) = \pi/2$입니다. 같은 항목의 (5)의 제곱 함수 $q$는 $[-\pi, \pi]$에서 $q(x) = x^2 = |g(x)|^2$이므로 $\|g\|_2^2 = \hat{q}(0) = \pi^2/3$입니다. (3)은 $\pi/2 \le \pi/\sqrt{3}$이라는 것이고, 이것은 $\sqrt{3} \le 2$, 곧 $3 \le 4$와 같습니다. 어림하면 $1.571 \le 1.814$입니다.
:::

:::counterexample[등호인데 복소수배가 아닌 두 함수]
[[integral-inner-product|적분 내적]]의 (4)의 (ii)의 함수 $z$(값이 $2\pi$의 정수배에서 $1$, 그 밖에서 $0$)와 값이 $1$인 상수함수를 보면, $\langle z, 1 \rangle_2 = 0$이고 $\|z\|_2 = 0$이므로 (1)의 양쪽이 모두 $0$이어서 등호입니다. 그러나 $z$는 상수함수가 아니므로 $1$의 복소수배가 아니고, $z(1) = 0$이므로 $1$도 $z$의 복소수배가 아닙니다. 적분 내적에서는 코시–슈바르츠 부등식의 등호에서 한 함수가 다른 함수의 복소수배라는 결론을 끌어낼 수 없습니다.
:::

## 확인 질문

:::check[$x$에서의 값이 $\exp(ix) + \exp(-ix)$인 함수에 대하여 (2)의 첫째 부등식의 양쪽은?]
[[integral-inner-product|적분 내적]]의 (7)의 (iii)에 의해 이 삼각다항식은 $c_1 = c_{-1} = 1$, $c_0 = 0$인 계수가 나타내므로 $\|\exp(ix) + \exp(-ix)\|_2^2 = 1 + 1 = 2$이고 왼쪽은 $\sqrt{2}$입니다. 같은 항목의 (7)의 (i)에 의해 오른쪽은 $1 + 1 = 2$입니다. $\sqrt{2} \le 2$입니다.
:::

:::check[모든 정수 $n$에서 $|\hat{f}(n)| \le \|f\|_2$인가?]
그렇습니다. [[integral-inner-product|적분 내적]]의 (7)의 (i)에 의해 $\hat{f}(n) = \langle f(x), \exp(inx) \rangle_2$이고 $\|\exp(inx)\|_2 = 1$이므로 (1)에서 바로 나옵니다. [[fourier-coefficients|푸리에 계수]]의 (5)의 $|\hat{f}(n)| \le \frac{1}{2\pi}\int_{-\pi}^{\pi}|f(x)|\,dx$와 (3)을 이어도 같은 부등식이 나옵니다.
:::
