---
title: 비대칭꼴 함수 방정식
title_en: The Asymmetric Form of the Functional Equation
aliases: [함수 방정식의 비대칭꼴, "asymmetric form of the functional equation", "zeta(1-s) = 2 (2 pi)^(-s) cos(pi s/2) Gamma(s) zeta(s)"]
kind: theorem
field: number-theory
msc: ["11M06"]
level: undergrad
summary: "함수 방정식의 두 감마함수를 반사 공식과 배가 공식으로 하나로 모으면 ζ(1 − s) = (2π)^(−s) (exp(πis/2) + exp(−πis/2)) Γ(s) ζ(s) 이다. 실수 x 에서는 ζ(1 − x) = 2 (2π)^(−x) cos(πx/2) Γ(x) ζ(x) 이고, 지수함수로 쓴 인수가 0 이 되는 것은 s 가 홀수인 정수일 때뿐이다."
requires: [zeta-on-the-punctured-plane, extended-gamma-function, complex-power-of-a-positive-real, complex-exponential-function, definition-of-pi, cosine-and-sine, complex-number, complex-field, even-and-odd, gamma-limit-product, functional-equation-of-zeta, euler-sine-product-and-reflection-formula, gamma-duplication-formula, addition-law-of-complex-exponential]
proof: full
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "2.2절 Value at negative integers, p.10; 2.3절 First proof of the functional equation, pp.11–12, 식 (2.1)"
    checked: original
    note: "식 (2.1)은 ζ(s) 를 ζ(1 − s) 로 나타낸 꼴이고 인수가 2^s π^(s−1) sin(πs/2) Γ(1 − s) 이다. (3)에서 두 지수함수의 차를 i 로 나눈 것이 2 sin(πs/2) 에 해당한다. 출처는 이 꼴을 먼저 경로 적분으로 얻고 p.12 에서 감마함수의 두 공식으로 대칭꼴을 끌어낸다. 이 항목은 거꾸로 대칭꼴에서 이 꼴로 간다. 출처는 복소수에서의 사인을 쓴다. 확인 질문 '실수에서의 (3)'의 식은 (2.1)을 실수에서 쓴 것이다. p.11 은 (2.1)에 s = 1 − 2n 을 넣어 ζ(2n) 을 구하고, 예시 'x = 2 와 x = 4'는 같은 두 값의 관계를 ζ(2), ζ(4) 에서 ζ(−1), ζ(−3) 쪽으로 쓴다. 그 두 값 −1/12, 1/120 은 p.10 에 있다."
  - ref: mathlib4-zeta
    loc: "riemannZeta_one_sub (RiemannZeta.lean:175–179)"
    checked: original
    note: "(1)과 같은 가정(s 가 0 이하의 정수도 1 도 아니다) 아래 복소 코사인으로 쓴 꼴이다. 이 항목은 복소 코사인을 정의하지 않아 지수함수의 합으로 쓴다."
  - ref: gelbart-miller-riemann-zeta
    loc: "2절, pp.5–6, 식 (2.4), (2.5), (2.7)"
    checked: original
    note: "ζ(s) 가 인수 G(s) 와 ζ(1 − s) 의 곱이라는 꼴의 등식을 푸아송 합 공식에서 형식적으로 끌어내고, G(s) 를 감마함수 둘의 비로 적는다. 그 인수를 감마함수 하나로 모은 것이 (3)이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
제타 함수 $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$는 [[zeta-on-the-punctured-plane]], $\Gamma(s)$는 [[extended-gamma-function]], 양의 실수의 복소 거듭제곱은 [[complex-power-of-a-positive-real]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi]], 코사인은 [[cosine-and-sine]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 홀수인 정수는 [[even-and-odd]]의 것이다. 다음이 성립한다. 아래에서 $s$는 복소수이다.

1. (**$1 - s$에서의 값**) $s$가 $1$도 아니고 $0$ 이하의 정수도 아니면
   $$
   \begin{aligned}
   \zeta(1 - s) &= (2\pi)^{-s} \\
   &\ \cdot \Bigl(\exp\Bigl(\frac{\pi i s}{2}\Bigr) \\
   &\qquad + \exp\Bigl(-\frac{\pi i s}{2}\Bigr)\Bigr) \\
   &\ \cdot \Gamma(s)\,\zeta(s)
   \end{aligned}
   $$
   이다.
2. (**실수에서의 꼴**) $x$가 실수이고 $1$도 아니고 $0$ 이하의 정수도 아니면
   $$
   \begin{aligned}
   \zeta(1 - x) &= 2\,(2\pi)^{-x}\cos\Bigl(\frac{\pi x}{2}\Bigr) \\
   &\qquad \cdot \Gamma(x)\,\zeta(x)
   \end{aligned}
   $$
   이다.
3. (**$s$에서의 값**) $s$가 $0$도 아니고 자연수도 아니면
   $$
   \begin{aligned}
   \zeta(s) &= (2\pi)^{s-1} \\
   &\quad \cdot \frac{\exp(\frac{\pi i s}{2}) - \exp(-\frac{\pi i s}{2})}{i} \\
   &\quad \cdot \Gamma(1 - s)\,\zeta(1 - s)
   \end{aligned}
   $$
   이다.
4. (인수의 영점) $\exp(\frac{\pi i s}{2}) + \exp(-\frac{\pi i s}{2}) = 0$인 것은 정확히 $s$가 홀수인 정수일 때이다. 따라서 (1)의 조건을 만족하는 $s$에서 이 인수가 $0$이 되는 것은 $s = 3, 5, 7, \dots$일 때뿐이고, 이때 (1)의 두 쪽은 모두 $0$이다.

이 사이트는 코사인과 사인을 실수에서만 정의하므로, 복소수 $s$에서는 지수함수로 쓴 식을 쓴다.
:::

:::english
The zeta function $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$ is that of the entry on the zeta function on the punctured plane, $\Gamma(s)$ that of the entry on the extension of the gamma function, complex powers of positive real numbers those of the entry on complex powers, the complex exponential function $\exp$ that of its own entry, $\pi$ that of the entry on pi, and the cosine that of the entry on cosine and sine. Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, and odd integers those of the entry on even and odd integers. The following hold. Below, $s$ is a complex number.

1. (**The value at $1 - s$**) If $s$ is neither $1$ nor an integer at most $0$, then
   $$
   \begin{aligned}
   \zeta(1 - s) &= (2\pi)^{-s} \\
   &\ \cdot \Bigl(\exp\Bigl(\frac{\pi i s}{2}\Bigr) \\
   &\qquad + \exp\Bigl(-\frac{\pi i s}{2}\Bigr)\Bigr) \\
   &\ \cdot \Gamma(s)\,\zeta(s) .
   \end{aligned}
   $$
2. (**The form at real numbers**) If $x$ is a real number that is neither $1$ nor an integer at most $0$, then
   $$
   \begin{aligned}
   \zeta(1 - x) &= 2\,(2\pi)^{-x}\cos\Bigl(\frac{\pi x}{2}\Bigr) \\
   &\qquad \cdot \Gamma(x)\,\zeta(x) .
   \end{aligned}
   $$
3. (**The value at $s$**) If $s$ is neither $0$ nor a natural number, then
   $$
   \begin{aligned}
   \zeta(s) &= (2\pi)^{s-1} \\
   &\quad \cdot \frac{\exp(\frac{\pi i s}{2}) - \exp(-\frac{\pi i s}{2})}{i} \\
   &\quad \cdot \Gamma(1 - s)\,\zeta(1 - s) .
   \end{aligned}
   $$
4. (Zeros of the factor) $\exp(\frac{\pi i s}{2}) + \exp(-\frac{\pi i s}{2}) = 0$ exactly when $s$ is an odd integer. Hence, among the $s$ satisfying the condition of (1), this factor is $0$ only for $s = 3, 5, 7, \dots$, and then both sides of (1) are $0$.

This site defines cosine and sine only at real numbers, so for complex $s$ we use the expression written with the exponential function.
:::

## 직관

[[functional-equation-of-zeta|제타 함수의 함수 방정식]]의 대칭꼴에는 $\frac{s}{2}$와 $\frac{1 - s}{2}$에서의 감마함수가 하나씩 들어 있습니다. 두 쪽이 똑같이 생겨 기억하기 좋지만, 값을 구할 때는 $s$에서의 감마함수 하나만 있는 식이 편합니다. 반사 공식은 $\frac{1 - s}{2}$에서의 값을 $\frac{1 + s}{2}$에서의 값으로 옮기고, 배가 공식은 $\frac{s}{2}$와 $\frac{s + 1}{2}$에서의 값의 곱을 $\Gamma(s)$ 하나로 모읍니다. 반사 공식을 쓸 때 삼각함수의 인수가, 배가 공식을 쓸 때 $2$의 거듭제곱이 생깁니다.

$s$가 $3, 5, 7, \dots$이면 인수 $\cos(\frac{\pi s}{2})$가 $0$이고 $1 - s$는 $-2, -4, -6, \dots$입니다. 자명한 영점이 코사인의 영점으로 보이는 셈입니다. $s = 1$에서도 코사인은 $0$이지만 이때는 $\zeta(1)$이 없어 식을 쓸 수 없습니다. $s$가 음의 홀수이면 코사인이 $0$이고 $\Gamma(s)$가 없습니다. $s$가 음의 짝수이면 $\zeta(s)$가 $0$이고 $\Gamma(s)$가 없습니다. 이 자리들에서는 $0$이 되는 인수와 값이 없는 인수가 만납니다. $s = 0$에서는 $\Gamma(0)$이 없고 왼쪽의 $\zeta(1)$도 없습니다.

## 증명

:::idea
대칭꼴 함수 방정식의 $\Gamma(\frac{s}{2})\,\mathsf{G}(\frac{1 - s}{2})$를 반사 공식의 $\frac{1}{2}$을 가운데 둔 꼴과 배가 공식으로 $\Gamma(s)$ 하나로 고친다.
:::

:::hint
$\frac{1 - s}{2} = \frac{1}{2} - \frac{s}{2}$이고 $\frac{s + 1}{2} = \frac{1}{2} + \frac{s}{2}$이다.
:::

:::hint
(3)은 (1)에 $1 - s$를 넣은 것이다. $\exp(\frac{\pi i}{2}) = i$를 쓰면 두 지수함수의 합이 차로 바뀐다.
:::

:::proof
이 증명에서 복소수 $s$에 대하여 $c(s) = \exp(\frac{\pi i s}{2}) + \exp(-\frac{\pi i s}{2})$로 쓴다. $\mathsf{G}$는 [[gamma-limit-product]]의 정함수이다.

**1단계: (1).** $s$가 $1$도 아니고 $0$ 이하의 정수도 아니라 하자. $s$는 $0$도 음의 짝수도 아니므로 [[functional-equation-of-zeta]]의 (3)에 의해
$$
\begin{aligned}
\zeta(1 - s) &= \pi^{1/2 - s}\,\Gamma\Bigl(\frac{s}{2}\Bigr) \\
&\qquad \cdot \mathsf{G}\Bigl(\frac{1 - s}{2}\Bigr)\,\zeta(s)
\end{aligned}
$$
이다. [[euler-sine-product-and-reflection-formula]]의 (4)의 첫째 등식을 $\frac{s}{2}$에 쓰면
$$
\mathsf{G}\Bigl(\frac{s + 1}{2}\Bigr)\,\mathsf{G}\Bigl(\frac{1 - s}{2}\Bigr) = \frac{c(s)}{2\pi}
$$
이다. $\frac{s + 1}{2}$이 $0$ 이하의 정수이면 $s$는 $-1$ 이하의 정수가 되므로 그럴 수 없다. 따라서 $\Gamma(\frac{s + 1}{2})$이 있고, [[extended-gamma-function]]의 (1)의 (ii)에 의해 $\mathsf{G}(\frac{1 - s}{2}) = \Gamma(\frac{s + 1}{2})\,\frac{c(s)}{2\pi}$이다. [[gamma-duplication-formula]]의 (3)에 의해
$$
\begin{aligned}
&\Gamma\Bigl(\frac{s}{2}\Bigr)\,\mathsf{G}\Bigl(\frac{1 - s}{2}\Bigr) \\
&\quad = \Gamma\Bigl(\frac{s}{2}\Bigr)\,\Gamma\Bigl(\frac{s + 1}{2}\Bigr)\,\frac{c(s)}{2\pi} \\
&\quad = \frac{2^{1-s}\,\sqrt{\pi}}{2\pi}\,\Gamma(s)\,c(s)
\end{aligned}
$$
이다. 거듭제곱을 모으면 [[complex-power-of-a-positive-real]]의 (1)과 (3)의 (i), (ii)에 의해
$$
\pi^{1/2 - s} \cdot \frac{2^{1-s}\,\sqrt{\pi}}{2\pi} = \pi^{-s}\,2^{-s} = (2\pi)^{-s}
$$
이다. 이것을 첫 식에 넣으면 (1)이다.

**2단계: (2).** $x$가 실수이면 [[cosine-and-sine]]의 (1)과 (3)에 의해
$$
\begin{aligned}
c(x) &= \exp\Bigl(i\,\frac{\pi x}{2}\Bigr) + \exp\Bigl(-i\,\frac{\pi x}{2}\Bigr) \\
&= 2\cos\Bigl(\frac{\pi x}{2}\Bigr)
\end{aligned}
$$
이다. (1)에 넣으면 (2)이다.

**3단계: (3).** $s$가 $0$도 아니고 자연수도 아니라 하자. $w = 1 - s$로 두면 $w \ne 1$이고, $w$가 $0$ 이하의 정수이면 $s = 1 - w$가 자연수가 되므로 $w$는 $0$ 이하의 정수가 아니다. (1)을 $w$에 쓰면
$$
\begin{aligned}
\zeta(s) &= (2\pi)^{s-1}\,c(1 - s) \\
&\qquad \cdot \Gamma(1 - s)\,\zeta(1 - s)
\end{aligned}
$$
이다. [[definition-of-pi]]의 (3)의 (ii)에 의해 $\exp(\frac{\pi i}{2}) = i$이고, [[addition-law-of-complex-exponential]]의 (2)에 의해 $\exp(-\frac{\pi i}{2}) = \frac{1}{i} = -i$이다. 같은 항목의 (1)에 의해
$$
\begin{aligned}
c(1 - s) &= i\exp\Bigl(-\frac{\pi i s}{2}\Bigr) \\
&\qquad - i\exp\Bigl(\frac{\pi i s}{2}\Bigr) \\
&= \frac{\exp(\frac{\pi i s}{2}) - \exp(-\frac{\pi i s}{2})}{i}
\end{aligned}
$$
이고, 이것을 넣으면 (3)이다.

**4단계: (4).** $w = \frac{1 - s}{2}$로 두자. 3단계에서 $c(1 - s)$를 고쳐 쓴 계산은 모든 복소수 $s$에서 성립한다. 그 식의 $s$ 자리에 $1 - s$를 넣으면
$$
c(s) = \frac{\exp(\pi i w) - \exp(-\pi i w)}{i}
$$
이다. [[euler-sine-product-and-reflection-formula]]의 (3)에 의해 이것이 $0$인 것은 정확히 $w$가 정수일 때이고, $s = 1 - 2w$이므로 정확히 $s$가 홀수인 정수일 때이다. (1)의 조건을 만족하는 홀수인 정수는 $3, 5, 7, \dots$이다. 이때 $c(s) = 0$이므로 (1)의 오른쪽은 $0$이고, 왼쪽도 $0$이다.
:::

## 예시와 반례

:::example[x = 2 와 x = 4]
$x = 2$이면 $\cos \pi = -1$이고 $\Gamma(2) = 1$이므로 (2)는
$$
\begin{aligned}
\zeta(-1) &= 2 \cdot \frac{1}{4\pi^2} \cdot (-1) \cdot 1 \cdot \frac{\pi^2}{6} \\
&= -\frac{1}{12}
\end{aligned}
$$
입니다. $x = 4$이면 $\cos 2\pi = 1$이고 $\Gamma(4) = 6$이며 $\zeta(4) = \frac{\pi^4}{90}$이므로 $\zeta(-3) = \frac{2 \cdot 6}{16\pi^4} \cdot \frac{\pi^4}{90} = \frac{1}{120}$입니다. 음의 홀수에서의 값의 부호는 $\cos(\pi k) = (-1)^k$에서 온다는 것이 보입니다.
:::

:::example[x = 1/2 에서의 확인]
$x = \frac{1}{2}$이면 $1 - x = x$이므로 (2)의 인수는 $1$이어야 합니다. $\cos(\frac{\pi}{4}) = \frac{\sqrt{2}}{2}$이고 $\Gamma(\frac{1}{2}) = \sqrt{\pi}$이므로 $2 \cdot \frac{1}{\sqrt{2\pi}} \cdot \frac{\sqrt{2}}{2} \cdot \sqrt{\pi} = 1$입니다. $\zeta(\frac{1}{2}) \ne 0$이므로, 거꾸로 (2)와 $\cos(\frac{\pi}{4})$의 값에서 $\Gamma(\frac{1}{2}) = \sqrt{\pi}$를 읽을 수도 있습니다.
:::

:::counterexample[s = −1 을 (1)에 넣기]
$s = -1$은 $0$ 이하의 정수라 (1)에 넣을 수 없습니다. 왼쪽의 $\zeta(2)$는 값이 있지만 오른쪽에서 $\Gamma(-1)$이 없습니다. 이때 두 지수함수의 합은 $0$입니다. $\zeta(2)$를 $\zeta(-1)$로 나타내고 싶으면 (1)이 아니라 (1)에 $s = 2$를 넣은 식을 풀어야 합니다.
:::

:::counterexample[ζ(3) 을 나누어 구하기]
$s = 3$이면 (1)은 $\zeta(-2) = 0 \cdot \Gamma(3)\,\zeta(3)$입니다. 두 쪽을 인수로 나누어 $\zeta(3)$을 구하는 것은 $0$으로 나누는 일입니다. (3)에 $s = 3$을 넣는 것도 막혀 있습니다. $3$은 자연수이고 $\Gamma(-2)$가 없기 때문입니다.
:::

## 확인 질문

:::check[(3)에서 자연수를 뺀 까닭]
(3)의 식은 $s = 2$에서 왜 쓸 수 없나요?

**답.** $\Gamma(1 - s) = \Gamma(-1)$이 없습니다. 이때 $\exp(\pi i) - \exp(-\pi i) = 0$이고 $\zeta(-1) = -\frac{1}{12}$입니다. 값이 없는 인수 하나 때문에 식 전체에 뜻이 없습니다.
:::

:::check[실수에서의 (3)]
$x$가 $0$도 자연수도 아닌 실수이면 (3)은 사인으로 어떻게 쓰나요?

**답.** $\exp(\frac{\pi i x}{2}) - \exp(-\frac{\pi i x}{2}) = 2i\sin(\frac{\pi x}{2})$이므로 $\zeta(x) = 2\,(2\pi)^{x-1}\sin(\frac{\pi x}{2})\,\Gamma(1 - x)\,\zeta(1 - x)$입니다. $x = -2$를 넣으면 $\sin(-\pi) = 0$이라 $\zeta(-2) = 0$이 나옵니다.
:::

:::check[두 번 쓰기]
$x$가 정수가 아닌 실수일 때 (2)를 $x$와 $1 - x$에 쓰고 두 식을 곱하면 무엇이 나오나요? $\zeta(x)\,\zeta(1 - x) \ne 0$인 $x$라고 합시다.

**답.** 거듭제곱의 곱은 $(2\pi)^{-x}(2\pi)^{x-1} = \frac{1}{2\pi}$이고 $\cos(\frac{\pi(1 - x)}{2}) = \sin(\frac{\pi x}{2})$입니다. 그래서 $1 = \frac{4}{2\pi}\cos(\frac{\pi x}{2})\sin(\frac{\pi x}{2})\,\Gamma(x)\,\Gamma(1 - x) = \frac{\sin(\pi x)}{\pi}\,\Gamma(x)\,\Gamma(1 - x)$가 되어 반사 공식과 맞습니다.
:::
