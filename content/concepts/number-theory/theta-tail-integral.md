---
title: 1 부터의 세타 적분
title_en: The Theta Integral from 1
aliases: [세타 함수의 꼬리 적분, 함수 W, "theta integral from one to infinity", "entire part of the completed zeta function"]
kind: theorem
field: number-theory
msc: ["11M06", "30D20"]
level: undergrad
summary: "𝖳(t) − 1 의 절반에 t^(s/2 − 1) + t^((1−s)/2 − 1) 을 곱해 1 부터 무한대까지 적분한 값을 𝖶(s) 라 하면, 𝖶 는 정함수이고 s 를 1 − s 로 바꾸어도 그대로이다. 𝖳(t) − 1 이 4exp(−πt) 보다 작아서 모든 복소수 s 에서 적분이 수렴한다."
requires: [theta-function, complex-power-of-a-positive-real, exponential-function, definition-of-pi, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-derivative, improper-integral-of-complex-valued-function, holomorphic-improper-parameter-integral, gamma-function, theta-function-estimates, max-metric-and-product-topology, maps-into-a-product, natural-logarithm, continuity-of-complex-operations, composition-of-continuous-maps, continuity-of-complex-exponential, calculus-of-complex-powers, complex-derivative-rules, real-power, trigonometric-values-and-pi-estimates, limits-of-exponential-logarithm-and-powers, calculus-of-complex-valued-improper-integrals, laws-of-exponential-function, mellin-transform-of-theta-function]
proof: full
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "2.3절 First proof of the functional equation 의 끝, p.12; 2.4절 Second proof of the functional equation, p.13"
    checked: original
    note: "1 부터 무한대까지 ψ(x)(x^(s/2) + x^((1−s)/2)) 을 dx/x 로 적분한 것이 𝖶(s) 이다. ψ 는 이 사이트의 (𝖳 − 1)/2 이다. 출처는 이 꼴이 s 를 1 − s 로 바꾸어도 변하지 않는다고 말한다. 2.3절 끝은 이 함수에서 얻는 ξ 의 대칭을 Ξ(t) = ξ(1/2 + it) 의 켤레에 관한 등식으로 적고, p.13 은 Ξ(t) 를 코사인이 든 적분으로 쓴다. 확인 질문 '실수부가 1/2 인 점에서의 값' 과 같은 생각이다."
  - ref: gelbart-miller-riemann-zeta
    loc: "2.1절 Mellin Transforms of Theta Functions, (2.10), (2.11), Theorem 2.1 의 증명, pp.7–8"
    checked: original
    note: "(2.10)의 적분이 𝖶(s) 이고 출처의 θ(it) − 1/2 이 (𝖳(t) − 1)/2 이다. 출처는 t ≥ 1 에서 θ(it) − 1/2 가 exp(−πt) 의 상수배 이하라는 (2.11)로 적분이 모든 s 에서 수렴한다는 것과 세로 띠에서 유계인 정함수라는 것을 얻고, 1 − s 로 바꾸는 대칭을 (2.10)의 꼴에서 읽는다(p.8)."
  - ref: mathlib4-zeta
    loc: "completedRiemannZeta₀ (RiemannZeta.lean:62–63), differentiable_completedZeta₀ (RiemannZeta.lean:88–90), completedRiemannZeta₀_one_sub (RiemannZeta.lean:97–101)"
    checked: original
    note: "completedRiemannZeta₀ 에 대해 정함수라는 것과 1 − s 에서의 값이 같다는 것을 증명한다. (2)와 (3)에 대응한다."
  - ref: loeffler-stoll-formalizing-zeta
    loc: "5절 Pitfalls: totalizing functions, p.53"
    checked: original
    note: "제타 함수를 정의하는 세 단계 가운데 첫 단계의 함수로, ℂ 전체에서 정칙이라고 적는다. 그 자리의 식에는 t 의 거듭제곱이 t^(s/2) + t^((1−s)/2) 이고 dt 로 적분하는 것으로 인쇄되어 있다. 이 항목과 Gelbart–Miller 의 (2.10)에서는 지수가 각각 1 만큼 작다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
세타 함수 $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$는 [[theta-function]], 양의 실수의 복소 거듭제곱은 [[complex-power-of-a-positive-real]], 실수의 지수함수 $\exp$는 [[exponential-function]], 원주율 $\pi$는 [[definition-of-pi]]의 것이다. 복소수와 $\operatorname{Re}$는 [[complex-number]], 실수인 복소수와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 정함수는 [[complex-derivative]]의 것이고, $[1, \infty)$ 위의 이상적분 $\int_1^\infty$와 그 절대수렴은 [[improper-integral-of-complex-valued-function]]의 것이다.

**함수 $\mathsf{W}$.** 복소수 $s$에 대하여
$$
\begin{aligned}
\mathsf{W}(s) &= \frac{1}{2}\int_1^\infty \bigl(\mathsf{T}(t) - 1\bigr) \\
&\qquad \cdot \bigl(t^{s/2 - 1} + t^{(1 - s)/2 - 1}\bigr)\,dt
\end{aligned}
$$
로 정한 함수를 $\mathsf{W} : \mathbb{C} \to \mathbb{C}$라 한다. 아래 (1)에 의해 이 이상적분은 모든 $s$에서 수렴한다.

다음이 성립한다. 아래에서 $s$는 복소수이다.

1. (수렴) $\mathsf{W}(s)$를 정하는 이상적분은 절대수렴한다. $[1, \infty)$ 위의 $(\mathsf{T}(t) - 1)\,t^{s/2-1}$의 이상적분도 절대수렴한다.
2. (**정함수**) $\mathsf{W}$는 정함수이다.
3. (**대칭**) $\mathsf{W}(1 - s) = \mathsf{W}(s)$이다.
4. (켤레와 실수) $\overline{\mathsf{W}(s)} = \mathsf{W}(\overline{s})$이다. $x$가 실수이면 $\mathsf{W}(x)$는 실수인 복소수이고, 실수로 읽으면 $0 < \mathsf{W}(x)$이다.
5. (어림)
   - (i) $|\mathsf{W}(s)| \le \mathsf{W}(\operatorname{Re} s)$이다.
   - (ii) $0 \le \operatorname{Re} s \le 1$이면
     $$
     |\mathsf{W}(s)| \le \frac{4\exp(-\pi)}{\pi} < 1
     $$
     이다.
:::

:::english
The theta function $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$ is that of the entry on the theta function, complex powers of positive real numbers those of the entry on complex powers of a positive real, the real exponential function $\exp$ that of its own entry, and $\pi$ that of the entry on pi. Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, complex numbers that are real and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, conjugates those of the entry on the complex conjugate, and the absolute value that of the entry on the modulus. Entire functions are those of the entry on the complex derivative, and the improper integral $\int_1^\infty$ over $[1, \infty)$ and its absolute convergence are those of the entry on improper integrals of complex-valued functions.

**The function $\mathsf{W}$.** The function defined for complex numbers $s$ by
$$
\begin{aligned}
\mathsf{W}(s) &= \frac{1}{2}\int_1^\infty \bigl(\mathsf{T}(t) - 1\bigr) \\
&\qquad \cdot \bigl(t^{s/2 - 1} + t^{(1 - s)/2 - 1}\bigr)\,dt
\end{aligned}
$$
is denoted $\mathsf{W} : \mathbb{C} \to \mathbb{C}$. By (1) below this improper integral converges for every $s$.

The following hold. Below, $s$ is a complex number.

1. (Convergence) The improper integral defining $\mathsf{W}(s)$ converges absolutely. The improper integral of $(\mathsf{T}(t) - 1)\,t^{s/2-1}$ over $[1, \infty)$ also converges absolutely.
2. (**Entire**) $\mathsf{W}$ is an entire function.
3. (**Symmetry**) $\mathsf{W}(1 - s) = \mathsf{W}(s)$.
4. (Conjugates and real numbers) $\overline{\mathsf{W}(s)} = \mathsf{W}(\overline{s})$. If $x$ is a real number, $\mathsf{W}(x)$ is a complex number that is real, and read as a real number it satisfies $0 < \mathsf{W}(x)$.
5. (Estimates)
   - (i) $|\mathsf{W}(s)| \le \mathsf{W}(\operatorname{Re} s)$.
   - (ii) If $0 \le \operatorname{Re} s \le 1$, then
     $$
     |\mathsf{W}(s)| \le \frac{4\exp(-\pi)}{\pi} < 1 .
     $$
:::

## 직관

세타 함수의 멜린 적분은 $0$ 쪽에서 $\operatorname{Re} s > 1$을 요구했습니다. $1$부터 시작하면 그 문제가 없습니다. $t \ge 1$에서 $\mathsf{T}(t) - 1$은 $4\exp(-\pi t)$보다 작고, 지수함수의 감소는 $t$의 어떤 거듭제곱도 이깁니다. 그래서 $s$가 어떤 복소수이든 적분이 수렴하고, 결과는 복소평면 전체에서 정칙입니다.

두 거듭제곱 $t^{s/2-1}$과 $t^{(1-s)/2-1}$을 함께 넣은 까닭은 대칭입니다. $s$를 $1 - s$로 바꾸면 두 항이 자리만 바꿉니다. 계산할 것이 없습니다. 제타 함수의 함수 방정식에 나오는 대칭은 이 단순한 모양에서 옵니다.

$\mathsf{W}$의 값은 작습니다. $\mathsf{T}(1) - 1$이 이미 약 $0.086$이고 그 뒤로 빠르게 줄기 때문입니다. $\mathsf{W}(0) = \mathsf{W}(1)$은 약 $0.0231$, $\mathsf{W}(\frac{1}{2})$은 약 $0.0230$입니다.

## 증명

:::idea
[[holomorphic-improper-parameter-integral]]을 $J = [1, \infty)$, $G = \mathbb{C}$로 쓴다. 점 $p$의 둘레에서 피적분함수를 누르는 함수로 $4\exp(-t)$에 $t$의 고정된 거듭제곱을 곱한 것을 잡는다. 그 이상적분이 수렴한다는 것은 [[gamma-function]]의 (1)에 있다.
:::

:::hint
$|s| < R$이면 $t \ge 1$에서 두 거듭제곱의 절댓값은 모두 $t^{R/2}$ 이하이다. $1 \le R$로 잡는다.
:::

:::hint
$x$가 실수이면 피적분함수가 양수이다. $[1, 2]$ 위의 적분만으로도 양수라는 것을 보이면 된다.
:::

:::proof
$J = [1, \infty)$로 두고
$$
\begin{aligned}
h(t, s) &= \frac{1}{2}\bigl(\mathsf{T}(t) - 1\bigr) \\
&\qquad \cdot \bigl(t^{s/2-1} + t^{(1-s)/2-1}\bigr)
\end{aligned}
$$
로 정한 함수를 $h : J \times \mathbb{C} \to \mathbb{C}$라 하자. [[theta-function-estimates]]의 (2)에 의해 $J$의 모든 $t$에서 $0 < \mathsf{T}(t) - 1 < 4\exp(-\pi t)$이다. 복소수 $w$에 대하여 $|t^w| = t^{\operatorname{Re} w}$이다([[complex-power-of-a-positive-real]]의 (2)).

**1단계: (1)과 (2).** [[holomorphic-improper-parameter-integral]]의 세 가정을 확인한다.

- $t^{s/2-1} = \exp\bigl((s/2 - 1)\ln t\bigr)$이다. 최대 거리의 위상은 곱위상이므로([[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)) $(t, s)$에서의 값이 $t$, $s$인 함수는 연속이고([[maps-into-a-product]]의 (1)의 (i)), $\ln$과 $\mathsf{T}$는 연속이다([[natural-logarithm]]의 (2), [[theta-function]]의 (4)). [[continuity-of-complex-operations]]의 (3), [[composition-of-continuous-maps|연속함수의 합성]]의 (1), [[continuity-of-complex-exponential]]의 (3)에 의해 $h$는 연속이다.
- $t \in J$이면 [[calculus-of-complex-powers]]의 (1)과 [[complex-derivative-rules]]의 (1)에 의해 $h_t$는 정칙함수이다.
- $p$를 복소수라 하고 $r = 1$, $R = |p| + 1$로 두자. $B(p, 1)$의 모든 $s$에서 $|\operatorname{Re} s| \le |s| < R$이고 $1 \le R$이므로
  $$
  \begin{gathered}
  \operatorname{Re}\Bigl(\frac{s}{2} - 1\Bigr) \le \frac{R}{2}, \\
  \operatorname{Re}\Bigl(\frac{1 - s}{2} - 1\Bigr) \le \frac{R - 1}{2} \le \frac{R}{2}
  \end{gathered}
  $$
  이다. $t \ge 1$이므로 [[real-power]]의 (6)의 (i)에 의해 두 거듭제곱의 절댓값은 $t^{R/2}$ 이하이다. $\pi > 3$이므로([[trigonometric-values-and-pi-estimates]]의 (3)) $\exp(-\pi t) \le \exp(-t)$이고, 따라서
  $$
  \begin{aligned}
  &|h(t, s)| \\
  &\quad \le \frac{1}{2} \cdot 4\exp(-\pi t) \cdot 2\,t^{R/2} \\
  &\quad \le 4\,t^{R/2}\exp(-t)
  \end{aligned}
  $$
  이다. 오른쪽은 $t$의 연속함수이고 [[gamma-function]]의 (1)을 $x = \frac{R}{2} + 1$에 쓰면 그 $J$ 위의 이상적분은 수렴한다.

그 정리의 (1)이 (2)와 (1)의 첫 문장을 준다. (1)의 둘째 문장은
$$
\begin{aligned}
&\bigl|(\mathsf{T}(t) - 1)\,t^{s/2-1}\bigr| \\
&\quad \le 4\,t^{R/2}\exp(-t)
\end{aligned}
$$
($R = |s| + 1$)와 [[improper-integral-of-complex-valued-function]]의 (6)의 (i)에서 나온다.

**2단계: (3).** $s$ 자리에 $1 - s$를 넣으면 $\frac{1 - (1 - s)}{2} = \frac{s}{2}$이므로 $h(t, 1 - s)$는 두 거듭제곱의 차례만 바뀐 $h(t, s)$이다.

**3단계: (4).** [[complex-power-of-a-positive-real]]의 (5)와 [[complex-conjugate]]의 (2), (4)에 의해 $\overline{h(t, s)} = h(t, \overline{s})$이다. [[improper-integral-of-complex-valued-function]]의 (5)에 의해 켤레를 적분 밖으로 꺼내면 첫 문장이다. $x$가 실수이면 $\overline{\mathsf{W}(x)} = \mathsf{W}(x)$이므로 [[complex-conjugate]]의 (4)에 의해 $\mathsf{W}(x)$는 실수인 복소수이다.

$x$가 실수일 때 $h(t, x)$는 양의 실수이다. $m = \min\{1,\ 2^{x/2-1}\}$로 두면 $m > 0$이고, [[real-power]]의 (6)의 (ii)에 의해 $[1, 2]$에서 $t^{x/2-1} \ge m$이다. [[theta-function-estimates]]의 (1)에 의해 $[1, 2]$에서 $\mathsf{T}(t) - 1 > 2\exp(-2\pi)$이므로 거기서 $h(t, x) \ge m\exp(-2\pi)$이다. [[improper-integral-of-complex-valued-function]]의 (6)의 (ii)에 의해
$$
\begin{aligned}
0 &< m\exp(-2\pi) \le \int_1^2 h(t, x)\,dt \\
&\le \int_J h(t, x)\,dt = \mathsf{W}(x)
\end{aligned}
$$
이다.

**4단계: (5).** $\sigma = \operatorname{Re} s$로 두면 $|t^{s/2-1} + t^{(1-s)/2-1}| \le t^{\sigma/2-1} + t^{(1-\sigma)/2-1}$이므로 $|h(t, s)| \le h(t, \sigma)$이다. [[improper-integral-of-complex-valued-function]]의 (6)의 (i)에 의해 (i)이 성립한다.

$0 \le \sigma \le 1$이면 $\frac{\sigma}{2} - 1$과 $\frac{1 - \sigma}{2} - 1$은 모두 음수이므로 $t \ge 1$에서 두 거듭제곱은 $1$ 이하이고, $h(t, \sigma) \le 4\exp(-\pi t)$이다. $K(t) = -\frac{4}{\pi}\exp(-\pi t)$는 $J$에서 연속미분가능하고 $K'(t) = 4\exp(-\pi t)$이다. $K(1) = -\frac{4\exp(-\pi)}{\pi}$이고, $K$는 $\infty$에서 $0$으로 수렴한다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)). [[calculus-of-complex-valued-improper-integrals]]의 (4)에 의해
$$
\int_1^\infty 4\exp(-\pi t)\,dt = \frac{4\exp(-\pi)}{\pi}
$$
이다. [[improper-integral-of-complex-valued-function]]의 (6)의 (i)에 의해 $|\mathsf{W}(s)|$는 이 값 이하이다. [[laws-of-exponential-function]]의 (2)와 (4), $\pi > 3$에 의해 $\exp(-\pi) \le \frac{1}{1 + \pi} < \frac{1}{4}$이므로 이 값은 $\frac{1}{\pi}$보다 작고, 따라서 $1$보다 작다.
:::

## 예시와 반례

:::example[s = 2 에서의 값]
[[mellin-transform-of-theta-function]]의 (2)를 $s = 2$에 쓴 식과 비교해 보겠습니다. $s = 2$에서
$$
\begin{aligned}
\mathsf{W}(2) &= \frac{1}{2}\int_1^\infty \bigl(\mathsf{T}(t) - 1\bigr) \\
&\qquad \cdot \bigl(1 + t^{-3/2}\bigr)\,dt
\end{aligned}
$$
이고 수치는 약 $0.0236$입니다. 한편 $\frac{1}{2}\int_0^\infty (\mathsf{T}(t) - 1)\,dt = \frac{\pi}{6}$은 약 $0.5236$입니다. 둘의 차는 $\frac{1}{2}$인데, 이 값은 $s = 2$에서 $\frac{1}{s(s - 1)}$의 값과 같습니다.
:::

:::example[대칭인 두 점]
(3)에 의해 $\mathsf{W}(3) = \mathsf{W}(-2)$입니다. 피적분함수로 확인하면 $s = 3$에서 두 거듭제곱은 $t^{1/2}$과 $t^{-2}$이고, $s = -2$에서는 $t^{-2}$과 $t^{1/2}$입니다. $s = \frac{1}{2}$은 스스로와 짝이고, 이때 두 거듭제곱은 모두 $t^{-3/4}$입니다.
:::

:::counterexample[0 부터 적분하기]
$s = 0$에서 적분 구간을 $(0, \infty)$로 바꾸면 이상적분이 절대수렴하지 않습니다. 피적분함수는 양수이고 $(\mathsf{T}(t) - 1)\,t^{-1}$의 절반보다 큰데, 이 함수의 이상적분은 [[mellin-transform-of-theta-function]]의 (4)에 의해 절대수렴하지 않기 때문입니다($\sigma = 0$). $1$부터 시작하는 것이 (1)에 꼭 쓰입니다.
:::

:::counterexample[거듭제곱을 하나만 쓴 함수]
$s$에서의 값이 $\frac{1}{2}\int_1^\infty (\mathsf{T}(t) - 1)\,t^{s/2-1}\,dt$인 함수도 같은 증명으로 정함수입니다. 그러나 (3)과 같은 대칭은 없습니다. $s = 1$에서는 거듭제곱이 $t^{-1/2}$이고 $s = 0$에서는 $t^{-1}$인데, $t > 1$에서 $t^{-1} < t^{-1/2}$이므로 $s = 1$에서의 값이 더 큽니다.
:::

## 확인 질문

:::check[지수함수의 감소가 필요한 자리]
$t \ge 1$에서 $\mathsf{T}(t) - 1$ 대신 $t^{-5}$을 넣어도 모든 복소수 $s$에서 적분이 수렴할까요?

**답.** 아닙니다. $s = 12$이면 $t^{-5} \cdot t^{s/2-1} = t^{-5} \cdot t^{5} = 1$이고, $[1, \infty)$ 위의 상수함수 $1$의 이상적분은 발산합니다. 고정된 거듭제곱으로 줄어드는 함수는 $\operatorname{Re} s$가 커지면 더 버티지 못합니다. $\exp(-\pi t)$는 모든 거듭제곱을 이깁니다.
:::

:::check[실수부가 1/2 인 점에서의 값]
$y$가 실수이고 $s = \frac{1}{2} + iy$일 때 $\mathsf{W}(s)$가 실수인 복소수인 까닭을 (3)과 (4)로 설명해 보세요.

**답.** $\overline{s} = \frac{1}{2} - iy = 1 - s$입니다. 그래서 (4)와 (3)에 의해 $\overline{\mathsf{W}(s)} = \mathsf{W}(\overline{s}) = \mathsf{W}(1 - s) = \mathsf{W}(s)$입니다. 켤레와 같은 복소수는 실수인 복소수입니다.
:::

:::check[W 의 도함수와 대칭]
(2)와 (3)만으로 $\mathsf{W}'(\frac{1}{2})$을 구할 수 있나요?

**답.** 네, $0$입니다. $\mathsf{W}(1 - s) = \mathsf{W}(s)$의 양변을 연쇄법칙으로 미분하면 $-\mathsf{W}'(1 - s) = \mathsf{W}'(s)$입니다. $s = \frac{1}{2}$을 넣으면 $-\mathsf{W}'(\frac{1}{2}) = \mathsf{W}'(\frac{1}{2})$이므로 $\mathsf{W}'(\frac{1}{2}) = 0$입니다.
:::
