---
title: 옮기기·크기 바꾸기와 푸리에 변환
title_en: Translation, Modulation, Scaling and the Fourier Transform
aliases: [푸리에 변환의 대칭성, 평행이동과 푸리에 변환, 변조와 푸리에 변환, translation and modulation, scaling property of the Fourier transform, conjugation and the Fourier transform]
kind: theorem
field: harmonic-analysis
msc: ["42A38"]
level: undergrad
summary: "함수를 a 만큼 옮기면 푸리에 변환에는 exp(−2πiaξ) 가 곱해지고, 함수에 exp(2πiax) 를 곱하면 푸리에 변환이 a 만큼 옮겨진다. 변수에 0 이 아닌 m 을 곱하면 변환은 1/|m| 배가 되고 변수가 m 으로 나뉜다. 켤레, 뒤집기, 짝함수·홀함수, 실숫값 함수에 대한 규칙도 함께 증명한다."
requires: [complex-number, complex-conjugate, complex-field, complex-exponential-function, function-of-moderate-decrease, fourier-transform, even-and-odd-functions, calculus-of-complex-valued-improper-integrals, addition-law-of-complex-exponential, improper-integral-of-complex-valued-function]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "14장 Fourier transforms: basic properties, Theorem 14.2, Corollary 14.3 (p.80)"
    checked: original
    note: "(1), (2), (3), (5)의 첫 식은 출처 Theorem 14.2 의 translation, modulation, matrix dilation, conjugation 줄에서 d = 1 로 두고 ξ 의 눈금을 바꾼 것이다. 출처의 dilation 줄은 |det A| 를 함수 쪽에 곱해 둔다. 출처는 이 줄들의 증명을 Exercise 로 남긴다. (6)의 (i)에서 짝함수에 대한 부분은 방사함수의 변환이 방사함수라는 Corollary 14.3 의 d = 1 인 경우이다."
  - ref: limani-uncertainty-principle
    loc: "4.1절 The Fourier transform on the real line (p.75)"
    checked: original
    note: "출처는 평행이동과 변조의 식을 성질 목록에 적는다. ξ 의 눈금이 다르다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/Fourier/FourierTransform.lean, 정리 fourierIntegral_comp_add_right (361)"
    checked: original
    note: "출처의 정리는 f(v + v₀) 의 푸리에 적분이 크기 1 인 수를 곱한 것이라는 (1)의 꼴이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number]], 켤레는 [[complex-conjugate]], 실수인 복소수는 [[complex-field]], 복소 지수함수 $\exp$는 [[complex-exponential-function]]의 것이다. 알맞게 감소한다는 것은 [[function-of-moderate-decrease|알맞게 감소하는 함수]], 푸리에 변환 $\mathsf{F}f$와 괄호 안에 식을 적는 기호는 [[fourier-transform|푸리에 변환]], 짝함수와 홀함수는 [[even-and-odd-functions|짝함수와 홀함수]]의 것이다.

$f : \mathbb{R} \to \mathbb{C}$가 알맞게 감소하는 함수이고 $a$, $m$이 실수이며 $m \ne 0$이라 하자. 아래에서 괄호 안에 식으로 적은 함수는 모두 알맞게 감소하고, 등식은 모든 실수 $\xi$에서 성립한다.

1. (옮기기)
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(f(x - a)\bigr)(\xi) \\
   &\quad = \exp(-2\pi i a\xi)\,\mathsf{F}f(\xi)
   \end{aligned}
   $$
2. (진동을 곱하기)
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(\exp(2\pi i a x) f(x)\bigr)(\xi) \\
   &\quad = \mathsf{F}f(\xi - a)
   \end{aligned}
   $$
3. (크기 바꾸기)
   $$
   \mathsf{F}\bigl(f(mx)\bigr)(\xi) = \frac{1}{|m|}\,\mathsf{F}f\Bigl(\frac{\xi}{m}\Bigr)
   $$
4. (뒤집기) $\mathsf{F}\bigl(f(-x)\bigr)(\xi) = \mathsf{F}f(-\xi)$이다.
5. (켤레) $\mathsf{F}\bigl(\overline{f(x)}\bigr)(\xi) = \overline{\mathsf{F}f(-\xi)}$이다.
6. (짝홀과 실숫값)
   - (i) $f$가 짝함수이면 $\mathsf{F}f$도 짝함수이고, $f$가 홀함수이면 $\mathsf{F}f$도 홀함수이다.
   - (ii) $f$의 모든 값이 실수인 복소수이면 $\mathsf{F}f(-\xi) = \overline{\mathsf{F}f(\xi)}$이다. 이에 더해 $f$가 짝함수이면 $\mathsf{F}f(\xi)$는 실수인 복소수이고, $f$가 홀함수이면 $\mathsf{F}f(\xi)$의 실수부는 $0$이다.
:::

:::english
Complex numbers, $i$, conjugates, the notion of a complex number that is real, and the complex exponential function $\exp$ are those of their entries. Moderate decrease is that of the entry on functions of moderate decrease; the Fourier transform $\mathsf{F}f$ and the notation with a formula in parentheses are those of the entry on the Fourier transform; even and odd functions are those of their entry.

Let $f : \mathbb{R} \to \mathbb{C}$ be a function of moderate decrease, and let $a$, $m$ be real numbers with $m \ne 0$. All the functions written below as formulas in parentheses are of moderate decrease, and the equalities hold for every real $\xi$.

1. (Translation)
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(f(x - a)\bigr)(\xi) \\
   &\quad = \exp(-2\pi i a\xi)\,\mathsf{F}f(\xi)
   \end{aligned}
   $$
2. (Multiplication by an oscillation)
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(\exp(2\pi i a x) f(x)\bigr)(\xi) \\
   &\quad = \mathsf{F}f(\xi - a)
   \end{aligned}
   $$
3. (Scaling)
   $$
   \mathsf{F}\bigl(f(mx)\bigr)(\xi) = \frac{1}{|m|}\,\mathsf{F}f\Bigl(\frac{\xi}{m}\Bigr)
   $$
4. (Reflection) $\mathsf{F}\bigl(f(-x)\bigr)(\xi) = \mathsf{F}f(-\xi)$.
5. (Conjugation) $\mathsf{F}\bigl(\overline{f(x)}\bigr)(\xi) = \overline{\mathsf{F}f(-\xi)}$.
6. (Parity and real values)
   - (i) If $f$ is even then $\mathsf{F}f$ is even, and if $f$ is odd then $\mathsf{F}f$ is odd.
   - (ii) If every value of $f$ is real, then $\mathsf{F}f(-\xi) = \overline{\mathsf{F}f(\xi)}$. If moreover $f$ is even, then $\mathsf{F}f(\xi)$ is real, and if $f$ is odd, then the real part of $\mathsf{F}f(\xi)$ is $0$.
:::

## 직관

푸리에 변환은 함수를 진동들로 나누어 각 진동의 양을 적은 것입니다. 함수를 $a$만큼 오른쪽으로 옮기면 들어 있는 진동의 양은 그대로이고 출발하는 위상만 달라집니다. 그래서 (1)에서는 크기가 $1$인 수 $\exp(-2\pi i a\xi)$만 곱해집니다. 거꾸로 함수에 진동 $\exp(2\pi i a x)$를 곱하면 모든 진동수가 $a$만큼 올라가므로 변환이 옆으로 옮겨집니다. 옮기기와 진동을 곱하기는 변환의 앞뒤에서 서로 자리를 바꿉니다.

(3)은 폭에 대한 규칙입니다. $m > 1$이면 $f(mx)$의 그래프는 $f$보다 좁습니다. 좁은 함수를 만들려면 빠른 진동이 필요하므로 변환은 $m$배 넓어지고, 높이는 $1/m$로 낮아집니다. 크기 바꾸기로 함수를 좁히면 변환은 넓어지고, 함수를 넓히면 변환은 좁아집니다.

(6)의 (ii)는 실숫값 함수의 변환을 $\xi \ge 0$에서만 알면 나머지도 안다는 뜻입니다. 음의 진동수에서의 값은 켤레로 정해지기 때문입니다.

## 증명

:::idea
모두 적분 변수의 일차 치환이다. (6)은 (3)–(5)에서 바로 나온다.
:::

:::proof
[[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (3)의 (ii)와 (iii)에 의해 $f(x - a)$, $f(mx)$, $f(-x)$는 알맞게 감소하고, (2)에 의해 $\overline{f}$와 $\exp(2\pi i a x)f(x)$도 그렇다. 아래에서 일차 치환은 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (i)이고, 지수함수의 덧셈 법칙은 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)이다.

**(1).** $h(y) = f(y)\exp(-2\pi i(y + a)\xi)$로 두면 $h$는 알맞게 감소하고 $h(x - a) = f(x - a)\exp(-2\pi i x\xi)$이다. 일차 치환과 덧셈 법칙에 의해
$$
\begin{aligned}
&\mathsf{F}\bigl(f(x - a)\bigr)(\xi) = \int_{-\infty}^{\infty} h(x - a)\,dx \\
&\quad = \int_{-\infty}^{\infty} h(y)\,dy \\
&\quad = \exp(-2\pi i a\xi)\,\mathsf{F}f(\xi)
\end{aligned}
$$
이다.

**(2).** $\exp(2\pi i a x)\exp(-2\pi i x\xi) = \exp(-2\pi i x(\xi - a))$이므로 정의에서 바로 나온다.

**(3).** $h(y) = f(y)\exp(-2\pi i y\xi/m)$으로 두면 $h(mx) = f(mx)\exp(-2\pi i x\xi)$이다. 일차 치환에 의해
$$
\begin{aligned}
\int_{-\infty}^{\infty} h(mx)\,dx &= \frac{1}{|m|}\int_{-\infty}^{\infty} h(y)\,dy \\
&= \frac{1}{|m|}\,\mathsf{F}f\Bigl(\frac{\xi}{m}\Bigr)
\end{aligned}
$$
이다.

**(4).** (3)에서 $m = -1$로 둔다.

**(5).** 덧셈 법칙 항목의 (5)에 의해 $\overline{\exp(2\pi i x\xi)} = \exp(-2\pi i x\xi)$이다. 따라서 $\overline{f(x)}\exp(-2\pi i x\xi)$는 $f(x)\exp(-2\pi i x(-\xi))$의 켤레이고([[complex-conjugate]]의 (2)), 이상적분과 켤레는 순서를 바꿀 수 있다([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (5)).

**(6).** (i) $f$가 짝함수이면 $f(-x)$와 $f(x)$는 같은 함수이므로 (4)에 의해 $\mathsf{F}f(-\xi) = \mathsf{F}f(\xi)$이다. $f$가 홀함수이면 $f(-x) = -f(x)$이므로 (4)와 [[fourier-transform|푸리에 변환]]의 (3)에 의해 $\mathsf{F}f(-\xi) = -\mathsf{F}f(\xi)$이다.

(ii) [[complex-conjugate]]의 (4)에 의해 $\overline{f} = f$이므로 (5)에서 $\mathsf{F}f(\xi) = \overline{\mathsf{F}f(-\xi)}$이고, 양쪽의 켤레를 취하면 첫 등식이다. $f$가 짝함수이면 (i)과 합쳐 $\overline{\mathsf{F}f(\xi)} = \mathsf{F}f(\xi)$이고, 홀함수이면 $\overline{\mathsf{F}f(\xi)} = -\mathsf{F}f(\xi)$이다. 다시 [[complex-conjugate]]의 (4)에 의해 앞의 것은 실수인 복소수이고 뒤의 것은 실수부가 $0$이다.
:::

## 예시와 반례

:::example[두 봉우리를 가진 함수의 변환]
$f$가 알맞게 감소하고 $h(x) = f(x - a) + f(x + a)$라 합시다. (1)을 $a$와 $-a$에 쓰면
$$
\begin{aligned}
\mathsf{F}h(\xi) &= \bigl(\exp(-2\pi i a\xi) \\
&\qquad + \exp(2\pi i a\xi)\bigr)\,\mathsf{F}f(\xi) \\
&= 2\cos(2\pi a\xi)\,\mathsf{F}f(\xi)
\end{aligned}
$$
입니다. $a \ne 0$이면 $\xi = 1/(4a)$에서 $\mathsf{F}h(\xi) = 0$입니다. 두 봉우리에서 온 성분이 이 진동수에서 정확히 지워집니다.
:::

:::example[순서를 바꾸면 달라지는 옮기기와 진동 곱하기]
$f$를 $a$만큼 옮긴 뒤 $\exp(2\pi i b x)$를 곱하면 $\exp(2\pi i b x)f(x - a)$이고, 변환은 (2)와 (1)에 의해 $\exp(-2\pi i a(\xi - b))\,\mathsf{F}f(\xi - b)$입니다. 먼저 곱하고 옮기면 $\exp(2\pi i b(x - a))f(x - a)$이고, 변환은 $\exp(-2\pi i a\xi)\,\mathsf{F}f(\xi - b)$입니다. 두 결과는 상수 $\exp(2\pi i ab)$배만큼 다르고, $ab$가 정수이면 같습니다.
:::

:::counterexample[크기 바꾸기에서 절댓값을 빼면 틀리는 예]
$f(x) = \frac{1}{1 + x^2}$이고 $m = -2$라 합시다. $f(mx) = \frac{1}{1 + 4x^2}$의 적분은 양수이고 (3)에 의해 $\frac{1}{2}\,\mathsf{F}f(0) = \frac{\pi}{2}$입니다. $\frac{1}{|m|}$ 대신 $\frac{1}{m}$을 쓰면 $-\frac{\pi}{2}$가 되어 틀립니다. $m < 0$이면 치환할 때 적분 구간의 방향이 뒤집히기 때문에 절댓값이 필요합니다.
:::

## 확인 질문

:::check[함수를 옮겨도 푸리에 변환의 절댓값은 그대로인가?]
그대로입니다. $|\exp(-2\pi i a\xi)| = 1$이므로 (1)에서 $|\mathsf{F}(f(x - a))(\xi)| = |\mathsf{F}f(\xi)|$입니다. 따라서 푸리에 변환의 절댓값만으로는 함수가 어디에 놓여 있는지를 알 수 없습니다.
:::

:::check[f 의 값이 모두 순허수이고 f 가 홀함수이면 푸리에 변환의 값은 어떤가?]
실수인 복소수입니다. $f = ig$로 쓰면 $g = -if$는 실숫값 홀함수이고, (6)의 (ii)에 의해 $\mathsf{F}g(\xi)$의 실수부는 $0$입니다. $\mathsf{F}f(\xi) = i\,\mathsf{F}g(\xi)$이므로 허수부가 $0$입니다.
:::
