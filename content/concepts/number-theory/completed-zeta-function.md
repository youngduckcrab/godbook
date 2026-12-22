---
title: 완비 제타 함수
title_en: Completed Zeta Function
aliases: [완비된 제타 함수, 함수 Υ, "completed Riemann zeta function"]
kind: definition
field: number-theory
msc: ["11M06"]
level: undergrad
summary: "0 과 1 을 뺀 복소평면에서 Υ(s) = 𝖶(s) − 1/s − 1/(1 − s) 로 정한 정칙함수를 완비 제타 함수라 한다. s 를 1 − s 로 바꾸어도 값이 같고, Re s > 1 이면 π^(−s/2) Γ(s/2) ζ(s) 와 같다. 뒤의 등식은 세타 함수의 멜린 적분을 1 에서 나누고 변환식을 써서 증명한다."
requires: [theta-tail-integral, riemann-zeta-function, complex-gamma-function, complex-power-of-a-positive-real, definition-of-pi, complex-number, complex-field, complex-conjugate, complex-derivative, mellin-transform-of-theta-function, theta-transformation-formula, isolated-singularity, complex-derivative-rules, theta-function, calculus-of-complex-powers, improper-integral-of-complex-valued-function, calculus-of-complex-valued-improper-integrals, limits-of-exponential-logarithm-and-powers, zeta-at-even-integers]
proof: full
sources:
  - ref: gelbart-miller-riemann-zeta
    loc: "1절 Introduction, p.3; 2.1절 Mellin Transforms of Theta Functions, (2.8)–(2.10), Theorem 2.1, pp.6–8"
    checked: original
    note: "출처는 π^(−s/2)Γ(s/2)ζ(s) 를 ξ(s) 로 쓰고 (2.10)에서 이 항목의 정의식과 같은 식을 얻는다. 적분을 1 에서 나누고 θ(it) = t^(−1/2) θ(i/t) 를 쓰는 것도 같다. 출처는 θ(it) 에서 1/2 을 떼어 낸 것과 떼지 않은 것을 나누어 적분하고, 이 항목은 1 을 뺀 꼴의 변환식을 써서 절대수렴하는 적분만 다룬다. Theorem 2.1 은 이 함수가 0 과 1 에서만 단순극을 갖고 ξ(s) = ξ(1 − s) 이며 세로 띠에서 유계(극의 부분을 뺀 뒤)라는 것이다. 출처의 1절(p.3)은 이 함수를 'completed ζ-function' 이라 부른다."
  - ref: perez-marco-riemann-hypothesis
    loc: "2.4절 Second proof of the functional equation, p.13; 2.3절 First proof of the functional equation 의 끝, p.12"
    checked: original
    note: "ψ = (θ − 1)/2 의 적분을 [0, 1] 과 [1, ∞) 로 나누고 변환식과 x 를 1/x 로 바꾸는 치환을 써서, −1/(s(1 − s)) 에 1 부터의 적분을 더한 식을 얻는다. (1)의 둘째 꼴이다. 출처의 ξ 는 이 함수에 s(s − 1)/2 를 곱한 것이다(2.3절, p.12)."
  - ref: loeffler-stoll-formalizing-zeta
    loc: "5절 Pitfalls: totalizing functions, p.53"
    checked: original
    note: "Λ₀ 에서 1/s 과 1/(1 − s) 을 빼어 Λ 를 정하는 둘째 단계가 이 항목의 정의이다."
  - ref: mathlib4-zeta
    loc: "completedRiemannZeta (RiemannZeta.lean:65–67), completedRiemannZeta_eq (84–86), differentiableAt_completedZeta (92–95), completedRiemannZeta_one_sub (103–107), completedZeta_eq_tsum_of_one_lt_re (192–202)"
    checked: original
    note: "차례로 정의, 정의식, 0 과 1 이 아닌 점에서의 미분가능, 1 − s 에서의 값, Re s > 1 에서 급수와의 관계이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
정함수 $\mathsf{W} : \mathbb{C} \to \mathbb{C}$는 [[theta-tail-integral]], 리만 제타 함수 $\zeta$의 $1 < \operatorname{Re} s$에서의 값은 [[riemann-zeta-function]], $0 < \operatorname{Re} s$에서의 $\Gamma(s)$는 [[complex-gamma-function]], 양의 실수의 복소 거듭제곱은 [[complex-power-of-a-positive-real]], 원주율 $\pi$는 [[definition-of-pi]]의 것이다. 복소수와 $\operatorname{Re}$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수인 복소수, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 정칙함수는 [[complex-derivative]]의 것이다.

**완비 제타 함수.** $0$도 $1$도 아닌 복소수 $s$에 대하여
$$
\Upsilon(s) = \mathsf{W}(s) - \frac{1}{s} - \frac{1}{1 - s}
$$
로 정한 함수 $\Upsilon : \mathbb{C} - \{0, 1\} \to \mathbb{C}$를 **완비 제타 함수**(completed zeta function)라 한다. $0$과 $1$에서는 정의하지 않는다.

다음이 성립한다. 아래에서 $s$는 $0$도 $1$도 아닌 복소수이다.

1. (정칙) $\mathbb{C} - \{0, 1\}$은 열린집합이고 $\Upsilon$은 정칙함수이다. 또
   $$
   \Upsilon(s) = \mathsf{W}(s) - \frac{1}{s(1 - s)}
   $$
   이다.
2. (**대칭**) $1 - s$도 $0$도 $1$도 아닌 복소수이고 $\Upsilon(1 - s) = \Upsilon(s)$이다.
3. (**제타 함수와의 관계**) $1 < \operatorname{Re} s$이면
   $$
   \Upsilon(s) = \pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s)
   $$
   이다.
4. (켤레와 실수) $\overline{\Upsilon(s)} = \Upsilon(\overline{s})$이다. 특히 $s$가 실수인 복소수이면 $\Upsilon(s)$도 실수인 복소수이다.
:::

:::english
The entire function $\mathsf{W} : \mathbb{C} \to \mathbb{C}$ is that of the entry on the theta integral from $1$, the values of the Riemann zeta function $\zeta$ for $1 < \operatorname{Re} s$ those of the entry on the Riemann zeta function, $\Gamma(s)$ for $0 < \operatorname{Re} s$ that of the entry on the complex gamma function, complex powers of positive real numbers those of the entry on complex powers of a positive real, and $\pi$ that of the entry on pi. Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$, complex numbers that are real and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, conjugates those of the entry on the complex conjugate, and holomorphic functions those of the entry on the complex derivative.

**Completed zeta function.** The function $\Upsilon : \mathbb{C} - \{0, 1\} \to \mathbb{C}$ defined for complex numbers $s$ other than $0$ and $1$ by
$$
\Upsilon(s) = \mathsf{W}(s) - \frac{1}{s} - \frac{1}{1 - s}
$$
is called the **completed zeta function**. It is not defined at $0$ or $1$.

The following hold. Below, $s$ is a complex number other than $0$ and $1$.

1. (Holomorphy) $\mathbb{C} - \{0, 1\}$ is an open set and $\Upsilon$ is holomorphic. Moreover
   $$
   \Upsilon(s) = \mathsf{W}(s) - \frac{1}{s(1 - s)} .
   $$
2. (**Symmetry**) $1 - s$ is also a complex number other than $0$ and $1$, and $\Upsilon(1 - s) = \Upsilon(s)$.
3. (**Relation to the zeta function**) If $1 < \operatorname{Re} s$, then
   $$
   \Upsilon(s) = \pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s) .
   $$
4. (Conjugates and real numbers) $\overline{\Upsilon(s)} = \Upsilon(\overline{s})$. In particular, if $s$ is a complex number that is real, so is $\Upsilon(s)$.
:::

## 직관

$\pi^{-s/2}\,\Gamma(s/2)\,\zeta(s)$는 $\operatorname{Re} s > 1$에서 세타 함수의 적분입니다. 그런데 이 적분은 $0$ 쪽 때문에 $\operatorname{Re} s \le 1$로 넘어가지 못합니다. 변환식 $\mathsf{T}(1/t) = \sqrt{t}\,\mathsf{T}(t)$는 $0$ 쪽의 일을 무한대 쪽으로 옮겨 줍니다. $(0, 1]$ 위의 적분을 $t$를 $1/t$로 바꾸어 $[1, \infty)$ 위로 옮기면, 잘 줄어드는 $\mathsf{T}(t) - 1$의 적분과 거듭제곱만의 적분이 남습니다. 앞의 것은 $\mathsf{W}$의 반쪽이고 뒤의 것은 손으로 계산되는 $-\frac{1}{s} - \frac{1}{1 - s}$입니다.

이렇게 얻은 오른쪽의 식은 $0$과 $1$만 빼면 모든 $s$에서 뜻이 있습니다. 그래서 그 식을 정의로 삼습니다. $s$와 $1 - s$를 바꾸면 $\mathsf{W}$는 그대로이고 두 분수는 자리를 바꾸므로, 대칭은 식에서 바로 읽힙니다.

책마다 기호가 다릅니다. 흔히 쓰는 글자 $\xi$는 어떤 책에서는 이 함수를, 어떤 책에서는 여기에 $\frac{1}{2}s(s - 1)$을 곱한 함수를 가리킵니다. 혼동을 피하려고 여기서는 $\Upsilon$으로 씁니다.

## 증명

:::idea
(1), (2), (4)는 정의식과 $\mathsf{W}$의 성질에서 바로 나온다. (3)은 [[mellin-transform-of-theta-function]]의 (2)에서 시작해, 적분을 $1$에서 나누고 $(0, 1]$ 쪽에 역수 치환과 [[theta-transformation-formula]]의 (3)을 쓴다.
:::

:::hint
$f(t) = \frac{1}{2}(\mathsf{T}(t) - 1)\,t^{s/2-1}$일 때 $f(1/t)/t^2$을 $\mathsf{T}(t) - 1$로 나타내 보라.
:::

:::hint
남는 $\frac{1}{2}\bigl(t^{(1-s)/2-1} - t^{-s/2-1}\bigr)$의 원시함수를 찾아 보라. $1 < \operatorname{Re} s$이면 그것은 무한대에서 $0$으로 간다.
:::

:::proof
**1단계: (1).** $\mathbb{C} - \{0, 1\}$은 $\mathbb{C}$에서 유한 개의 점을 뺀 집합이므로 열린집합이다([[isolated-singularity]]의 (6)). $\mathsf{W}$는 [[theta-tail-integral]]의 (2)에 의해 정함수이고, $s$와 $1 - s$는 이 집합 위에서 $0$이 되지 않는 정칙함수이다. [[complex-derivative-rules]]의 (1)과 (3)의 (iii)에 의해 $\Upsilon$은 정칙함수이다. $\frac{1}{s} + \frac{1}{1 - s} = \frac{(1 - s) + s}{s(1 - s)} = \frac{1}{s(1 - s)}$이므로 둘째 꼴도 성립한다.

**2단계: (2)와 (4).** $s \ne 1$이므로 $1 - s \ne 0$이고, $s \ne 0$이므로 $1 - s \ne 1$이다. [[theta-tail-integral]]의 (3)에 의해
$$
\begin{aligned}
\Upsilon(1 - s) &= \mathsf{W}(1 - s) - \frac{1}{1 - s} - \frac{1}{s} \\
&= \Upsilon(s)
\end{aligned}
$$
이다. $s$가 $0$도 $1$도 아니면 $\overline{s}$도 그렇다. [[theta-tail-integral]]의 (4)와 [[complex-conjugate]]의 (2)에 의해 $\overline{\Upsilon(s)} = \Upsilon(\overline{s})$이고, $s$가 실수인 복소수이면 $\overline{s} = s$이므로 [[complex-conjugate]]의 (4)에 의해 $\Upsilon(s)$는 실수인 복소수이다.

**3단계: 적분을 나누기.** $1 < \operatorname{Re} s$라 하고 $\sigma = \operatorname{Re} s$로 두자. $f(t) = \frac{1}{2}(\mathsf{T}(t) - 1)\,t^{s/2-1}$로 정한 함수를 $f : (0, \infty) \to \mathbb{C}$라 하자. 여기서 $\mathsf{T}$는 [[theta-function]]의 세타 함수이다. $\mathsf{T}$와 $t^{s/2-1}$은 연속이므로([[theta-function]]의 (4), [[calculus-of-complex-powers]]의 (2)) $f$는 연속이다. [[mellin-transform-of-theta-function]]의 (2)에 의해 $f$의 이상적분은 수렴하고
$$
\int_0^\infty f = \pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s)
$$
이다. [[improper-integral-of-complex-valued-function]]의 (7)에 의해 $(0, 1]$과 $[1, \infty)$ 위의 이상적분도 수렴하고 $\int_0^\infty f = \int_0^1 f + \int_1^\infty f$이다.

**4단계: 0 쪽의 적분.** [[calculus-of-complex-valued-improper-integrals]]의 (3)의 둘째 줄에 의해 $[1, \infty)$ 위의 $f(1/t)/t^2$의 이상적분은 수렴하고
$$
\int_0^1 f = \int_1^\infty \frac{f(1/t)}{t^2}\,dt
$$
이다. [[complex-power-of-a-positive-real]]의 (3)에 의해 $(1/t)^{s/2-1}\,t^{-2} = t^{1-s/2}\,t^{-2} = t^{-s/2-1}$이고 $\sqrt{t}\,t^{-s/2-1} = t^{(1-s)/2-1}$이다. [[theta-transformation-formula]]의 (3)을 쓰면 $t \ge 1$에서
$$
\begin{aligned}
\frac{f(1/t)}{t^2} &= \frac{1}{2}\Bigl(\mathsf{T}\Bigl(\frac{1}{t}\Bigr) - 1\Bigr)\,t^{-s/2-1} \\
&= \frac{1}{2}\bigl(\mathsf{T}(t) - 1\bigr)\,t^{(1-s)/2-1} \\
&\quad + \frac{1}{2}\bigl(t^{(1-s)/2-1} - t^{-s/2-1}\bigr)
\end{aligned}
$$
이다. 가운데 줄의 $[1, \infty)$ 위의 이상적분은 [[theta-tail-integral]]의 (1)에 의해($s$ 자리에 $1 - s$) 수렴한다.

**5단계: 거듭제곱의 적분.** $[1, \infty)$ 위에서
$$
E(t) = \frac{t^{(1-s)/2}}{1 - s} + \frac{t^{-s/2}}{s}
$$
로 정한 함수를 $E$라 하자. [[calculus-of-complex-powers]]의 (2)에 의해 $E$는 연속미분가능하고
$$
E'(t) = \frac{1}{2}\bigl(t^{(1-s)/2-1} - t^{-s/2-1}\bigr)
$$
이다. $E$의 왼쪽 끝값은 $E(1) = \frac{1}{1 - s} + \frac{1}{s}$이다. 또
$$
|E(t)| \le \frac{t^{(1-\sigma)/2}}{|1 - s|} + \frac{t^{-\sigma/2}}{|s|}
$$
이고 $1 < \sigma$이므로 두 지수는 음수이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)에 의해 오른쪽은 $\infty$에서 $0$으로 수렴하므로, [[improper-integral-of-complex-valued-function]]의 (9)의 (ii)에 의해 $E$의 오른쪽 끝값은 $0$이다. [[calculus-of-complex-valued-improper-integrals]]의 (4)에 의해 $E'$의 이상적분은 수렴하고
$$
\int_1^\infty E' = -\frac{1}{s} - \frac{1}{1 - s}
$$
이다.

**6단계: 더하기.** [[improper-integral-of-complex-valued-function]]의 (5)에 의해
$$
\begin{aligned}
&\int_0^\infty f \\
&= \int_1^\infty f + \int_1^\infty \frac{f(1/t)}{t^2}\,dt \\
&= \frac{1}{2}\int_1^\infty \bigl(\mathsf{T}(t) - 1\bigr) \\
&\qquad\quad \cdot t^{s/2-1}\,dt \\
&\quad + \frac{1}{2}\int_1^\infty \bigl(\mathsf{T}(t) - 1\bigr) \\
&\qquad\quad \cdot t^{(1-s)/2-1}\,dt \\
&\quad + \int_1^\infty E' \\
&= \mathsf{W}(s) - \frac{1}{s} - \frac{1}{1 - s} = \Upsilon(s)
\end{aligned}
$$
이다. 3단계의 등식과 합하면 (3)이다.
:::

## 예시와 반례

:::example[s = 2 와 s = −1]
$\zeta(2) = \pi^2/6$이고([[zeta-at-even-integers]]의 (4)) $\Gamma(1) = 1$이므로 (3)에 의해
$$
\Upsilon(2) = \frac{1}{\pi} \cdot \frac{\pi^2}{6} = \frac{\pi}{6}
$$
입니다. (2)에 의해 $\Upsilon(-1) = \Upsilon(1 - 2) = \frac{\pi}{6}$입니다. $s = -1$은 제타 함수의 급수가 수렴하지 않는 자리인데도 $\Upsilon$의 값은 정확히 구해집니다. 또 $\frac{1}{2(1 - 2)} = -\frac{1}{2}$이므로 $\mathsf{W}(2) = \frac{\pi}{6} - \frac{1}{2}$입니다.
:::

:::example[s = 1/2 에서의 부호]
$s = \frac{1}{2}$이면 $\frac{1}{s(1 - s)} = 4$이므로 $\Upsilon(\frac{1}{2}) = \mathsf{W}(\frac{1}{2}) - 4$입니다. [[theta-tail-integral]]의 (5)의 (ii)에 의해 $\mathsf{W}(\frac{1}{2})$은 $1$보다 작으므로 $\Upsilon(\frac{1}{2}) < -3$입니다. 수치는 약 $-3.977$입니다.
:::

:::counterexample[0 과 1 에서의 값]
$\Upsilon$은 $0$과 $1$까지 정칙함수로 넓혀지지 않습니다. $\mathsf{W}$는 $1$ 가까이에서 유계인데($\mathsf{W}$는 $1$에서 연속입니다) $s = 1 + \frac{1}{n}$에서 $\frac{1}{s(1 - s)}$의 절댓값은 $\frac{n^2}{n + 1}$이라 유계가 아닙니다. $0$에서는 (2)의 대칭으로 같은 일이 일어납니다.
:::

:::counterexample[앞의 두 인수를 뺀 값]
(3)에서 $\pi^{-s/2}$과 $\Gamma(s/2)$를 빼면 등식이 깨집니다. $s = 2$에서 $\Upsilon(2) = \frac{\pi}{6}$은 $1$보다 작지만 $\zeta(2) = \frac{\pi^2}{6}$은 $1$보다 큽니다. $1 - s$에서와 값이 같은 것은 $\zeta$가 아니라 두 인수까지 곱한 $\Upsilon$입니다.
:::

## 확인 질문

:::check[변환식을 쓴 자리]
4단계에서 $\mathsf{T}(1/t) - 1$을 그대로 두면 왜 안 되나요?

**답.** 그대로 두면 $[1, \infty)$ 위에서 적분하는 함수가 $\frac{1}{2}(\mathsf{T}(1/t) - 1)\,t^{-s/2-1}$입니다. $\mathsf{T}(1/t)$은 $\sqrt{t}$만큼 커지므로 이 적분은 $\operatorname{Re} s > 1$에서만 절대수렴합니다. 변환식은 커지는 부분을 거듭제곱으로 정확히 떼어 내고, 남는 부분을 모든 $s$에서 적분할 수 있게 해 줍니다.
:::

:::check[Υ(3) 과 Υ(−2)]
$\Upsilon(3)$을 $\zeta(3)$으로 나타내고 $\Upsilon(-2)$를 구해 보세요.

**답.** (3)에 의해 $\Upsilon(3) = \pi^{-3/2}\,\Gamma(3/2)\,\zeta(3)$이고 $\Gamma(3/2) = \frac{\sqrt{\pi}}{2}$이므로 $\Upsilon(3) = \frac{\zeta(3)}{2\pi}$입니다. (2)에 의해 $\Upsilon(-2) = \Upsilon(3) = \frac{\zeta(3)}{2\pi}$이고, 약 $0.1913$입니다.
:::

:::check[두 분수의 부호]
정의식에서 $-\frac{1}{s} - \frac{1}{1 - s}$ 대신 $-\frac{1}{s} + \frac{1}{1 - s}$로 쓰면 (2)는 어떻게 되나요?

**답.** 성립하지 않습니다. $s$를 $1 - s$로 바꾸면 $-\frac{1}{1 - s} + \frac{1}{s}$이 되어 부호가 바뀝니다. 두 값이 같으려면 $\frac{1}{s} = \frac{1}{1 - s}$, 곧 $s = \frac{1}{2}$이어야 합니다.
:::
