---
title: 플랑셰렐 공식
title_en: The Plancherel Formula
aliases: [플랑셰렐 정리, 플랑슈렐 공식, 푸리에 변환의 파스발 등식, Plancherel formula, Plancherel theorem, Parseval identity for the Fourier transform]
kind: theorem
field: harmonic-analysis
msc: ["42A38"]
level: undergrad
summary: "알맞게 감소하는 함수의 절댓값의 제곱의 적분은 푸리에 변환의 절댓값의 제곱의 적분과 같다. 변환의 제곱이 적분가능하다는 것도 결론에 들어 있다. 두 함수의 곱의 적분에 대해서도 같은 식이 성립한다."
requires: [complex-number, complex-field, complex-conjugate, modulus-of-complex-number, laws-of-exponential-function, continuity-of-complex-operations, convergence-of-complex-sequences, limit-of-sum-and-product, limits-preserve-inequalities, uniform-convergence, p-integrals, improper-integral-of-complex-valued-function, limits-of-improper-integrals, function-of-moderate-decrease, rapidly-decreasing-function, fourier-transform, fourier-transform-examples, multiplication-formula-for-fourier-transform, convolution-on-the-line, gaussian-kernel, fourier-inversion-formula]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "17장 Fourier transforms in L²(ℝ^d), Theorem 17.1 (p.97)과 그 증명 (p.98)"
    checked: original
    note: "출처는 (1)의 등식을 Plancherel, (2)의 등식을 Parseval 이라 부르고, L² 함수 전체에서 진술한다. 정규화가 달라 출처의 식에는 (2π)^{−d} 가 붙는다. 증명의 첫 단계는 L¹ 과 L² 에 함께 드는 함수에 대해 가우스 핵의 평균과 f 의 곱을 적분하고 푸비니 정리와 단조 수렴 정리를 쓰는 것이다. (1)의 증명은 같은 길이고, 단조 수렴 정리 대신 닫힌구간 위의 적분이 유계라는 것으로 수렴을 얻는다. (2)에 대해 출처는 편극이나 같은 논법의 되풀이로 얻는다고 적는다. 이 항목은 뒤의 것을 쓴다. L² 함수로 넓히는 부분은 싣지 않는다."
  - ref: limani-uncertainty-principle
    loc: "4.1절 The Fourier transform on the real line (p.76)"
    checked: original
    note: "출처는 급감소함수에 대한 (2)를 'the polarized Plancherel identity' 라 부르며 (1)과 함께 증명 없이 적는다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/Distribution/SchwartzSpace/Fourier.lean, 정리 integral_sesq_fourier_fourier (280), integral_inner_fourier_fourier (347), integral_norm_sq_fourier (351); Mathlib/Analysis/Fourier/LpSpace.lean, 정리 norm_fourier_eq (88), inner_fourier_eq (93)"
    checked: original
    note: "앞의 두 정리는 급감소함수에 대한 (2)이다. 켤레를 넣은 곱셈 공식과 반전 공식으로 증명한다. integral_norm_sq_fourier 는 급감소함수에 대한 (1)이다. norm_fourier_eq 와 inner_fourier_eq 는 L² 함수에 대한 (1)과 (2)이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 이상적분 $\int_{-\infty}^{\infty}$와 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], 알맞게 감소한다는 것은 [[function-of-moderate-decrease|알맞게 감소하는 함수]], 푸리에 변환 $\mathsf{F}f$는 [[fourier-transform|푸리에 변환]]의 것이다. $f, g : \mathbb{R} \to \mathbb{C}$가 알맞게 감소하는 함수라 하자. $\mathsf{F}f$와 $\mathsf{F}g$가 알맞게 감소한다고는 가정하지 않는다.

1. (**플랑셰렐 공식**) $|\mathsf{F}f|^2$의 이상적분은 수렴하고
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} |f(x)|^2\,dx \\
   &\quad = \int_{-\infty}^{\infty} |\mathsf{F}f(\xi)|^2\,d\xi
   \end{aligned}
   $$
   이다.
2. (두 함수의 꼴) $\mathsf{F}f\,\overline{\mathsf{F}g}$의 이상적분은 절대수렴하고
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} f(x)\,\overline{g(x)}\,dx \\
   &\quad = \int_{-\infty}^{\infty} \mathsf{F}f(\xi)\,\overline{\mathsf{F}g(\xi)}\,d\xi
   \end{aligned}
   $$
   이다.
3. (차의 꼴)
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} |f(x) - g(x)|^2\,dx \\
   &\quad = \int_{-\infty}^{\infty} |\mathsf{F}f(\xi) - \mathsf{F}g(\xi)|^2\,d\xi
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers, the convention of writing a real number where a complex number is expected, conjugates and the modulus are those of their entries. The improper integral $\int_{-\infty}^{\infty}$ and absolute convergence, moderate decrease, and the Fourier transform $\mathsf{F}f$ are those of the corresponding entries. Let $f, g : \mathbb{R} \to \mathbb{C}$ be functions of moderate decrease. It is not assumed that $\mathsf{F}f$ and $\mathsf{F}g$ are of moderate decrease.

1. (**Plancherel formula**) The improper integral of $|\mathsf{F}f|^2$ converges and
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} |f(x)|^2\,dx \\
   &\quad = \int_{-\infty}^{\infty} |\mathsf{F}f(\xi)|^2\,d\xi.
   \end{aligned}
   $$
2. (For two functions) The improper integral of $\mathsf{F}f\,\overline{\mathsf{F}g}$ converges absolutely and
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} f(x)\,\overline{g(x)}\,dx \\
   &\quad = \int_{-\infty}^{\infty} \mathsf{F}f(\xi)\,\overline{\mathsf{F}g(\xi)}\,d\xi.
   \end{aligned}
   $$
3. (For the difference)
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} |f(x) - g(x)|^2\,dx \\
   &\quad = \int_{-\infty}^{\infty} |\mathsf{F}f(\xi) - \mathsf{F}g(\xi)|^2\,d\xi.
   \end{aligned}
   $$
:::

## 직관

벡터의 길이를 정규직교 기저의 좌표로 계산해도 같은 값이 나옵니다. (1)은 그런 식입니다. $\mathsf{F}f(\xi)$를 진동 $\exp(2\pi i x\xi)$ 방향의 좌표처럼 보면, 좌표의 크기의 제곱을 모두 모은 것이 $f$의 크기의 제곱을 모두 모은 것과 같습니다. 다만 $\exp(2\pi i x\xi)$는 알맞게 감소하지 않으므로 이것은 비유이고, 증명은 적분으로 합니다. 푸리에 급수에서 같은 역할을 하는 것이 [[parseval-theorem|파스발 정리(푸리에 급수)]]입니다. 거기서는 오른쪽이 정수에 걸친 합입니다.

(3)은 두 함수가 제곱의 평균으로 재어 가까우면 변환도 꼭 그만큼 가깝다는 말입니다.

변환이 천천히 감소해도 $|\mathsf{F}f|^2$은 적분가능하다는 것이 (1)에 들어 있습니다. 증명에서는 먼저 $\exp(-\pi t\xi^2)$을 곱해 수렴하게 만들고, 그 적분이 $t$에 상관없이 눌린다는 것에서 곱하지 않은 적분의 수렴을 얻습니다.

## 증명

:::idea
$\mathsf{F}f\,\overline{\mathsf{F}g}$에 $\exp(-\pi t\xi^2)$을 곱해 적분하면 곱셈 공식과 반전 공식의 (1)에 의해 $f$와, $g$의 가우스 평균의 켤레를 곱한 것의 적분이 된다. $t$를 $0$으로 보내면 $\int f\overline{g}$이다. 다른 쪽의 극한은 $g = f$일 때 먼저 보고, 그 결과로 일반 경우를 누른다.
:::

:::proof
$f$, $g$의 상수를 $A$, $B$라 하고, 자연수 $n$에 대하여 $\gamma_n(\xi) = \exp(-\pi\xi^2/n)$으로 두자. $g * \mathsf{K}_{1/n}$은 $g$와 [[gaussian-kernel|가우스 핵]] $\mathsf{K}_{1/n}$의 [[convolution-on-the-line|합성곱]]이다.

**가우스 함수를 곱한 식.** $\gamma_n$은 급감소하고([[rapidly-decreasing-function|급감소함수]]의 (4)), $\mathsf{F}f$와 $\mathsf{F}g$는 연속이고 유계이므로([[fourier-transform|푸리에 변환]]의 (1), (2), [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)) $\overline{\mathsf{F}g}\,\gamma_n$과 $\mathsf{F}f\,\overline{\mathsf{F}g}\,\gamma_n$은 알맞게 감소한다([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (2)의 (ii)). $\overline{\mathsf{F}g}\,\gamma_n$의 변환의 $x$에서의 값은
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \overline{\mathsf{F}g(\xi)}\,\gamma_n(\xi)\exp(-2\pi i x\xi)\,d\xi \\
&\quad = \overline{\int_{-\infty}^{\infty} \mathsf{F}g(\xi)\,\gamma_n(\xi)\exp(2\pi i x\xi)\,d\xi} \\
&\quad = \overline{(g * \mathsf{K}_{1/n})(x)}
\end{aligned}
$$
이다([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (5)와 [[fourier-inversion-formula|푸리에 반전 공식]]의 (1)). $f$와 $\overline{\mathsf{F}g}\,\gamma_n$에 [[multiplication-formula-for-fourier-transform|푸리에 변환의 곱셈 공식]]의 (1)을 쓰면
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \mathsf{F}f(\xi)\,\overline{\mathsf{F}g(\xi)}\,\gamma_n(\xi)\,d\xi \\
&\quad = \int_{-\infty}^{\infty} f(x)\,\overline{(g * \mathsf{K}_{1/n})(x)}\,dx
\end{aligned}
$$
이다. 왼쪽을 $S_n(f, g)$라 하자. $\varepsilon > 0$이면 [[gaussian-kernel|가우스 핵]]의 (3)의 (ii)에 의해, 충분히 큰 모든 $n$과 모든 $x$에서 $|(g * \mathsf{K}_{1/n})(x) - g(x)| < \varepsilon$이고
$$
\begin{aligned}
&\Bigl|S_n(f, g) - \int_{-\infty}^{\infty} f(x)\,\overline{g(x)}\,dx\Bigr| \\
&\quad \le \varepsilon\int_{-\infty}^{\infty} |f(x)|\,dx \le \pi A\varepsilon
\end{aligned}
$$
이다. 따라서 $S_n(f, g)$는 $\int_{-\infty}^{\infty} f\,\overline{g}$로 수렴한다.

**$|\mathsf{F}f|^2$의 이상적분의 수렴.** $N = \int_{-\infty}^{\infty} |f|^2$으로 두자. $z\overline{z} = |z|^2$이므로 $S_n(f, f) = \int_{-\infty}^{\infty} |\mathsf{F}f|^2\gamma_n$이고, 이것은 $N$으로 수렴하는 $0$ 이상인 실수열이다. $c < d$가 실수이고 $M$이 $|c|$와 $|d|$ 가운데 큰 것이라 하자. $[c, d]$에서 $\gamma_n(\xi) \ge \exp(-\pi M^2/n) \ge 1 - \frac{\pi M^2}{n}$이므로([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)) 모든 자연수 $n$에서
$$
\begin{aligned}
&\Bigl(1 - \frac{\pi M^2}{n}\Bigr)\int_c^d |\mathsf{F}f|^2 \\
&\quad \le \int_c^d |\mathsf{F}f|^2\gamma_n \le S_n(f, f)
\end{aligned}
$$
이다. $n$을 보내면 $\int_c^d |\mathsf{F}f|^2 \le N$이다([[limit-of-sum-and-product|극한의 사칙연산]]의 (3), [[limits-preserve-inequalities|극한과 부등식]]의 (1)). $c$, $d$는 임의의 실수이므로 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (ii)에 의해 $|\mathsf{F}f|^2$의 이상적분은 수렴한다. $|\mathsf{F}g|^2$도 같다.

**(2).** $u = \frac{1}{2}\bigl(|\mathsf{F}f|^2 + |\mathsf{F}g|^2\bigr)$으로 두자. 실수 $a$, $b$에서 $ab \le \frac{1}{2}(a^2 + b^2)$이므로 $|\mathsf{F}f\,\overline{\mathsf{F}g}| \le u$이고, 앞의 결과에 의해 $u$의 이상적분은 수렴한다. 따라서 $\mathsf{F}f\,\overline{\mathsf{F}g}$의 이상적분은 절대수렴한다. $0 < \gamma_n \le 1$이므로 $\mathsf{F}f\,\overline{\mathsf{F}g}\,\gamma_n$의 절댓값도 $u$ 이하이다. $|\xi| \le M$이면 $0 \le 1 - \gamma_n(\xi) \le \frac{\pi M^2}{n}$이고 $|\mathsf{F}f\,\overline{\mathsf{F}g}| \le \pi^2 AB$이므로, $\mathsf{F}f\,\overline{\mathsf{F}g}\,\gamma_n$은 모든 닫힌구간 위에서 $\mathsf{F}f\,\overline{\mathsf{F}g}$로 고르게 수렴한다([[uniform-convergence|고른 수렴]]의 (4)). [[limits-of-improper-integrals|이상적분과 극한의 순서]]의 (2)에 의해 $S_n(f, g)$는 $\int_{-\infty}^{\infty} \mathsf{F}f\,\overline{\mathsf{F}g}$로 수렴한다. 앞에서 $S_n(f, g)$의 극한은 $\int_{-\infty}^{\infty} f\,\overline{g}$였으므로 두 값은 같다([[convergence-of-complex-sequences|복소수열의 수렴]]의 (2)).

**(1), (3).** (1)은 (2)에서 $g = f$로 둔 것이다. $f - g$는 알맞게 감소하고 $\mathsf{F}(f - g) = \mathsf{F}f - \mathsf{F}g$이므로([[fourier-transform|푸리에 변환]]의 (3)) (1)을 $f - g$에 쓰면 (3)이다.
:::

## 예시와 반례

:::example[유리함수의 적분을 지수함수로 구하기]
$s, t > 0$이고 $f(x) = \exp(-2\pi s|x|)$, $g(x) = \exp(-2\pi t|x|)$라 합시다. [[p-integrals|p-적분]]의 (4)에 의해
$$
\begin{aligned}
&\int_{-\infty}^{\infty} f(x)\,\overline{g(x)}\,dx \\
&\quad = 2\int_0^\infty \exp(-2\pi(s + t)x)\,dx \\
&\quad = \frac{1}{\pi(s + t)}
\end{aligned}
$$
입니다. [[fourier-transform-examples|푸리에 변환의 예]]의 (1)에 의해 (2)의 오른쪽은 $\frac{st}{\pi^2}\int_{-\infty}^{\infty} \frac{d\xi}{(s^2 + \xi^2)(t^2 + \xi^2)}$이므로
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \frac{d\xi}{(s^2 + \xi^2)(t^2 + \xi^2)} \\
&\quad = \frac{\pi}{st(s + t)}
\end{aligned}
$$
입니다. $s = t = 1$이면 $\int_{-\infty}^{\infty} \frac{d\xi}{(1 + \xi^2)^2} = \frac{\pi}{2}$입니다. 부분분수로 나누지 않고 값을 얻었습니다.
:::

:::example[변환이 천천히 감소해도 성립한다]
[[fourier-transform-examples|푸리에 변환의 예]]의 (4)의 함수 $f$는 알맞게 감소하지만 $\mathsf{F}f$는 그렇지 않습니다. 모든 자연수 $m$에서 $\mathsf{F}f(4^m) \ge 2^{-m}$이기 때문입니다. 그래도 (1)에 의해 $|\mathsf{F}f|^2$의 이상적분은 수렴하고 그 값은 $\int_{-\infty}^{\infty} |f|^2$입니다.
:::

:::counterexample[제곱하지 않은 절댓값의 적분은 보존되지 않는 예]
$f(x) = \exp(-2\pi|x|)$이면 $\int_{-\infty}^{\infty} |f| = \frac{1}{\pi}$입니다. 변환 $\mathsf{F}f(\xi) = \frac{1}{\pi(1 + \xi^2)}$은 양수이고 $\int_{-\infty}^{\infty} |\mathsf{F}f| = 1$입니다. 두 값은 다릅니다. 제곱의 적분은 $\int_{-\infty}^{\infty} \exp(-4\pi|x|)\,dx = \frac{1}{2\pi}$과 $\frac{1}{\pi^2} \cdot \frac{\pi}{2} = \frac{1}{2\pi}$로 같습니다.
:::

:::counterexample[켤레를 빼면 거짓이 되는 예]
$f(x) = g(x) = x\exp(-\pi x^2)$이면 [[fourier-transform-examples|푸리에 변환의 예]]의 (3)에 의해 $\mathsf{F}f(\xi)^2 = -\xi^2\exp(-2\pi\xi^2)$입니다. 그래서 $\int_{-\infty}^{\infty} f(x)g(x)\,dx > 0$이지만 $\int_{-\infty}^{\infty} \mathsf{F}f(\xi)\,\mathsf{F}g(\xi)\,d\xi < 0$입니다. 켤레를 붙이면 두 적분은 같습니다.
:::

## 확인 질문

:::check[f 와 g 의 곱의 적분이 0 이면 변환에서는 무엇이 0 인가?]
$\int_{-\infty}^{\infty} f\,\overline{g} = 0$이면 (2)에 의해 $\int_{-\infty}^{\infty} \mathsf{F}f\,\overline{\mathsf{F}g} = 0$이고, 거꾸로도 그렇습니다. 예컨대 $f$가 짝함수이고 $g$가 홀함수이면 왼쪽이 $0$이므로 오른쪽도 $0$입니다.
:::

:::check[f 를 옮기거나 f 에 진동을 곱하면 (1)의 두 값은 어떻게 되는가?]
둘 다 그대로입니다. $f(x - a)$로 옮기면 왼쪽은 치환으로 같고, 변환에는 절댓값이 $1$인 수가 곱해집니다. $\exp(2\pi i a x)$를 곱하면 $|f|$는 그대로이고 변환은 옆으로 옮겨집니다.
:::
