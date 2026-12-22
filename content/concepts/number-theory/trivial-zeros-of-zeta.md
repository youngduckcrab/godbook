---
title: 자명한 영점
title_en: Trivial Zeros of the Zeta Function
aliases: [제타 함수의 자명한 영점, "trivial zeros of the Riemann zeta function"]
kind: theorem
field: number-theory
msc: ["11M06"]
level: undergrad
summary: "ζ(0) = −1/2 이고, 제타 함수는 음의 짝수에서 중복도 1 로 0 이 된다. 실수부가 0 이하인 영점은 이것뿐이고, 이들을 자명한 영점이라 한다. 완비 제타 함수는 실수부가 0 이하이거나 1 이상인 곳에서 0 이 되지 않는다."
requires: [zeta-on-the-punctured-plane, completed-zeta-function, gamma-limit-product, complex-number, complex-field, complex-derivative, zeros-of-holomorphic-functions, factorial-from-zero, definition-of-pi, theta-tail-integral, complex-power-of-a-positive-real, extended-gamma-function, zeta-nonvanishing-on-the-line, zeros-of-reciprocal-gamma, calculus-of-complex-powers, complex-derivative-rules]
proof: full
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "2.2절 Value at negative integers, p.10; 2.3절 First proof of the functional equation, p.12; 2.5절 The Riemann Hypothesis, p.14"
    checked: original
    note: "출처는 1 − n 에서의 값을 베르누이 수로 적고, 거기에서 ζ(0) = −1/2 과 ζ(−2k) = 0 을 읽어 'trivial zeros' 라는 이름을 붙인다. 이 항목은 완비 제타 함수와 감마함수의 역수의 영점으로 증명한다. p.12 는 ξ 의 영점이 자명한 것을 뺀 ζ 의 영점이고 실수부가 1 보다 크거나 0 보다 작으면 ξ 가 0 이 아니라고 적는다. (2)는 실수부가 1 이거나 0 인 직선까지 넣은 것이다. 확인 질문 'ζ(−1) 은 왜 0 이 아닌가요?'의 수는 p.10 이 값 −1/12 로 적은 것이다. 반례 '(4)를 0 < Re s < 1 로 넓혀 읽기'의 14.1347… 은 p.14 에 실린 γ_1 = 14.134725… 와 같은 수이다."
  - ref: mathlib4-zeta
    loc: "riemannZeta_zero (RiemannZeta.lean:149–151), riemannZeta_neg_two_mul_nat_add_one (RiemannZeta.lean:171–173)"
    checked: original
    note: "0 에서의 값과 −2(n + 1) 에서 0 이라는 것이다. 중복도에 대한 말은 이 두 선언에 들어 있지 않다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
제타 함수 $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$는 [[zeta-on-the-punctured-plane]], 완비 제타 함수 $\Upsilon : \mathbb{C} - \{0, 1\} \to \mathbb{C}$는 [[completed-zeta-function]], 정함수 $\mathsf{G}$는 [[gamma-limit-product]]의 것이다. 복소수와 $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 도함수는 [[complex-derivative]], 영점과 영점의 중복도는 [[zeros-of-holomorphic-functions]], 계승은 [[factorial-from-zero]], 원주율 $\pi$는 [[definition-of-pi]]의 것이다. 다음이 성립한다.

1. ($0$에서의 값) $\zeta(0) = -\frac{1}{2}$이다.
2. (**완비 제타 함수가 $0$이 아닌 곳**) $s$가 $0$도 $1$도 아닌 복소수이고 $\operatorname{Re} s \le 0$이거나 $1 \le \operatorname{Re} s$이면 $\Upsilon(s) \ne 0$이다.
3. (**음의 짝수**) 모든 자연수 $k$에서 $\zeta(-2k) = 0$이고
   $$
   \begin{aligned}
   \zeta'(-2k) &= \frac{(-1)^k\,k!}{2\,\pi^k}\,\Upsilon(2k + 1) \\
   &\ne 0
   \end{aligned}
   $$
   이다. 따라서 $-2k$는 $\zeta$의 중복도 $1$인 영점이다.
4. (**실수부가 $0$ 이하인 영점**) $\operatorname{Re} s \le 0$인 복소수 $s$에 대하여, $\zeta(s) = 0$인 것은 정확히 $s = -2k$인 자연수 $k$가 있을 때이다.

**자명한 영점.** $\zeta$의 영점 $-2, -4, -6, \dots$을 제타 함수의 **자명한 영점**(trivial zero)이라 한다.
:::

:::english
The zeta function $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$ is that of the entry on the zeta function on the punctured plane, the completed zeta function $\Upsilon : \mathbb{C} - \{0, 1\} \to \mathbb{C}$ that of its own entry, and the entire function $\mathsf{G}$ that of the entry on the limit giving the reciprocal of the gamma function. Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the convention for writing real numbers in the place of complex numbers that of the entry on the field of complex numbers, derivatives those of the entry on complex derivatives, zeros and their multiplicities those of the entry on zeros of holomorphic functions, factorials those of the entry on factorials from zero, and $\pi$ that of the entry on pi. The following hold.

1. (The value at $0$) $\zeta(0) = -\frac{1}{2}$.
2. (**Where the completed zeta function is not $0$**) If $s$ is a complex number other than $0$ and $1$ and $\operatorname{Re} s \le 0$ or $1 \le \operatorname{Re} s$, then $\Upsilon(s) \ne 0$.
3. (**Negative even integers**) For every natural number $k$, $\zeta(-2k) = 0$ and
   $$
   \begin{aligned}
   \zeta'(-2k) &= \frac{(-1)^k\,k!}{2\,\pi^k}\,\Upsilon(2k + 1) \\
   &\ne 0 .
   \end{aligned}
   $$
   Hence $-2k$ is a zero of $\zeta$ of multiplicity $1$.
4. (**Zeros with real part at most $0$**) For a complex number $s$ with $\operatorname{Re} s \le 0$, $\zeta(s) = 0$ exactly when there is a natural number $k$ with $s = -2k$.

**Trivial zeros.** The zeros $-2, -4, -6, \dots$ of $\zeta$ are called the **trivial zeros** of the zeta function.
:::

## 직관

$s$가 $0$도 $1$도 아니면 제타 함수는 세 인수의 곱 $\pi^{s/2}\,\mathsf{G}(s/2)\,\Upsilon(s)$입니다. 첫째 인수는 $0$이 되지 않으므로 영점은 나머지 둘 가운데 하나에서 옵니다. $\mathsf{G}(s/2)$는 $s/2$가 $0, -1, -2, \dots$일 때, 곧 $s$가 $0$ 이하의 짝수일 때 $0$입니다. 이 자리는 감마함수만 보고 알 수 있고 소수와는 관계가 없습니다. 이름에 붙은 "자명한"은 이런 뜻으로 읽으면 됩니다.

남은 일은 왼쪽 반평면에서 $\Upsilon$이 $0$이 되지 않는다는 것입니다. 오른쪽의 $1 \le \operatorname{Re} s$에서는 소수 정리 강의에서 $\zeta(s) \ne 0$을 증명해 두었고, $\Upsilon$의 대칭이 그것을 왼쪽의 $\operatorname{Re} s \le 0$으로 옮겨 줍니다. 직선 $\operatorname{Re} s = 0$까지 닿는 것은 직선 $\operatorname{Re} s = 1$ 위에서도 영점이 없다는 정리 덕분입니다.

$s = 0$은 따로 봅니다. $\mathsf{G}(0) = 0$이지만 $\Upsilon$이 $0$에서 정해지지 않아, 곱이 $0$이라고 말할 수 없습니다.

## 증명

:::idea
$1 \le \operatorname{Re} s$에서 $\Upsilon(s) \ne 0$임을 보이고 대칭으로 $\operatorname{Re} s \le 0$에 옮긴다. 그러면 $\operatorname{Re} s \le 0$에서 $\zeta$의 영점은 $\mathsf{G}(s/2)$의 영점뿐이다.
:::

:::hint
$\operatorname{Re} s \le 0$이면 $1 \le \operatorname{Re}(1 - s)$이다. $s \ne 0$이라는 조건은 $1 - s$에 대해 무엇을 말하는가?
:::

:::hint
$\zeta'(-2k)$는 곱의 미분으로 구한다. $\mathsf{G}(-k) = 0$이라 세 항 가운데 하나만 남는다.
:::

:::proof
**1단계: (1).** [[zeta-on-the-punctured-plane]]에서 $\zeta$를 정한 식에 $s = 0$을 넣으면 $\pi^0 = 1$이므로
$$
\begin{aligned}
\zeta(0) &= (\mathsf{W}(0) - 1)\,\mathsf{G}(0) \\
&\quad - \frac{1}{2}\,\mathsf{G}(1)
\end{aligned}
$$
이다. $\mathsf{W}$는 [[theta-tail-integral]]의 정함수이다. [[gamma-limit-product]]의 (6)에 의해 $\mathsf{G}(0) = 0$이고 $\mathsf{G}(1) = 1$이므로 $\zeta(0) = -\frac{1}{2}$이다.

**2단계: (2).** 먼저 $1 \le \operatorname{Re} s$이고 $s \ne 1$이라 하자. $s$는 $0, -2, -4, \dots$ 가운데 어느 것도 아니므로 [[zeta-on-the-punctured-plane]]의 (2)의 (ii)에 의해
$$
\Upsilon(s) = \pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s)
$$
이다. 세 인수는 모두 $0$이 아니다. $\pi^{-s/2} \ne 0$은 [[complex-power-of-a-positive-real]]의 (2)이고, $\Gamma(\frac{s}{2}) \ne 0$은 [[extended-gamma-function]]의 (1)의 (ii)이다. $\zeta(s) \ne 0$은 [[zeta-nonvanishing-on-the-line]]의 (3)이다. 그 항목의 제타 함수는 $0 < \operatorname{Re} s$에서 정한 것인데, [[zeta-on-the-punctured-plane]]의 (1)의 (ii)에 의해 여기의 $\zeta$와 값이 같다. 따라서 $\Upsilon(s) \ne 0$이다.

이제 $\operatorname{Re} s \le 0$이고 $s \ne 0$이라 하자. $1 \le \operatorname{Re}(1 - s)$이고 $1 - s \ne 1$이므로 앞에서 보인 것에 의해 $\Upsilon(1 - s) \ne 0$이다. [[completed-zeta-function]]의 (2)에 의해 $\Upsilon(s) = \Upsilon(1 - s)$이므로 $\Upsilon(s) \ne 0$이다.

**3단계: (3).** $k$를 자연수라 하자. $V = \mathbb{C} - \{0, 1\}$에서 [[zeta-on-the-punctured-plane]]의 (2)의 (i)에 의해
$$
\zeta(s) = \pi^{s/2}\,\mathsf{G}\Bigl(\frac{s}{2}\Bigr)\,\Upsilon(s)
$$
이다. $-2k \in V$이고, [[zeros-of-reciprocal-gamma]]의 (1)의 (i)에 의해 $\mathsf{G}(-k) = 0$이므로 $\zeta(-2k) = 0$이다. $s$에서의 값이 $\pi^{s/2}$인 함수는 정함수이고([[calculus-of-complex-powers]]의 (1)), $\mathsf{G}(s/2)$의 도함수는 연쇄법칙에 의해 $\frac{1}{2}\mathsf{G}'(s/2)$이며([[complex-derivative-rules]]의 (5)), $\Upsilon$은 정칙이다([[completed-zeta-function]]의 (1)). 곱의 법칙([[complex-derivative-rules]]의 (2))으로 $-2k$에서 미분하면, 다른 두 인수를 미분한 항에는 $\mathsf{G}(-k) = 0$이 곱해져 있으므로
$$
\zeta'(-2k) = \pi^{-k} \cdot \frac{1}{2}\,\mathsf{G}'(-k) \cdot \Upsilon(-2k)
$$
이다. [[zeros-of-reciprocal-gamma]]의 (2)에 의해 $\mathsf{G}'(-k) = (-1)^k\,k!$이고, [[completed-zeta-function]]의 (2)에 의해 $\Upsilon(-2k) = \Upsilon(2k + 1)$이다. 이것을 넣으면 (3)의 식이다. (2)에 의해 $\Upsilon(2k + 1) \ne 0$이므로 $\zeta'(-2k) \ne 0$이고, [[zeros-of-holomorphic-functions]]의 (3)의 (iii)에 의해 $-2k$의 중복도는 $1$이다.

**4단계: (4).** $\operatorname{Re} s \le 0$이고 $\zeta(s) = 0$이라 하자. (1)에 의해 $s \ne 0$이다. [[zeta-on-the-punctured-plane]]의 (2)의 (i)에 의해 $\pi^{s/2}\,\mathsf{G}(\frac{s}{2})\,\Upsilon(s) = 0$인데 $\pi^{s/2} \ne 0$이고, (2)에 의해 $\Upsilon(s) \ne 0$이므로 $\mathsf{G}(\frac{s}{2}) = 0$이다. [[zeros-of-reciprocal-gamma]]의 (1)의 (i)에 의해 $\frac{s}{2} = -k$인 $0$ 이상의 정수 $k$가 있다. $s \ne 0$이므로 $k \ge 1$이다. 거꾸로 $s = -2k$이고 $k$가 자연수이면 (3)에 의해 $\zeta(s) = 0$이다.
:::

## 예시와 반례

:::example[s = −2 에서의 미분계수]
$k = 1$이면 (3)은 $\zeta'(-2) = -\frac{1}{2\pi}\,\Upsilon(3)$입니다. $\Gamma(\frac{3}{2}) = \frac{1}{2}\Gamma(\frac{1}{2}) = \frac{\sqrt{\pi}}{2}$이므로 $\Upsilon(3) = \pi^{-3/2} \cdot \frac{\sqrt{\pi}}{2} \cdot \zeta(3) = \frac{\zeta(3)}{2\pi}$이고
$$
\zeta'(-2) = -\frac{\zeta(3)}{4\pi^2}
$$
입니다. 값은 약 $-0.0304$입니다. $\zeta(-2)$는 $0$이지만 그 점의 기울기에는 $\zeta(3)$이 들어 있습니다.
:::

:::example[직선 Re s = 0 위의 점]
$y$가 $0$이 아닌 실수이면 $s = iy$는 $\operatorname{Re} s \le 0$을 만족하고 음의 짝수가 아닙니다. (4)에 의해 $\zeta(iy) \ne 0$입니다. 이를테면 $\zeta(i)$는 약 $0.0033 - 0.4182i$입니다. $y = 0$이면 (1)에 의해 값이 $-\frac{1}{2}$이므로, 이 직선 위에는 영점이 하나도 없습니다.
:::

:::counterexample[k = 0 까지 넣은 (3)]
(3)에 $k = 0$을 넣어 "$\mathsf{G}(0) = 0$이므로 $\zeta(0) = 0$"이라고 할 수는 없습니다. $\zeta(0) = -\frac{1}{2}$입니다. $\Upsilon(s)$에는 $-\frac{1}{s}$이라는 항이 있어 $0$에서 값이 없고, $s$가 $0$에 다가갈 때 $\mathsf{G}(\frac{s}{2})$가 작아지는 것을 이 항이 메웁니다.
:::

:::counterexample[(4)를 0 < Re s < 1 로 넓혀 읽기]
(4)를 보고 "$\zeta$의 영점은 음의 짝수뿐"이라고 할 수는 없습니다. (4)는 $\operatorname{Re} s \le 0$에 대한 말입니다. $0 < \operatorname{Re} s < 1$에서는 (2)가 $\Upsilon(s) \ne 0$이라고 말해 주지 않으므로 4단계의 논법이 멈춥니다. 수치로는 $\frac{1}{2} + 14.1347\ldots i$ 가까이에 영점이 있는 것으로 계산되어 있습니다. 이 강의는 그 영점이 있다는 것을 증명하지 않습니다.
:::

## 확인 질문

:::check[ζ(−1) 은 왜 0 이 아닌가요?]
(4)를 쓰지 않고 $\mathsf{G}(\frac{s}{2})$와 $\Upsilon(s)$로 설명해 보세요.

**답.** $\zeta(-1) = \pi^{-1/2}\,\mathsf{G}(-\frac{1}{2})\,\Upsilon(-1)$입니다. $-\frac{1}{2}$은 $0$ 이하의 정수가 아니므로 $\mathsf{G}(-\frac{1}{2}) \ne 0$이고, $\Upsilon(-1) = \Upsilon(2) \ne 0$입니다. 세 인수가 모두 $0$이 아니므로 곱도 $0$이 아닙니다.
:::

:::check[직선 위의 비소멸을 빼면]
$\zeta(s) \ne 0$을 $1 < \operatorname{Re} s$에서만 안다면 (4)에서 무엇을 잃나요?

**답.** $\operatorname{Re} s < 0$인 영점이 음의 짝수뿐이라는 것은 그대로 나옵니다. 그러나 직선 $\operatorname{Re} s = 0$ 위의 점 $iy$는 $1 - iy$로 옮겨지고, 그 점은 직선 $\operatorname{Re} s = 1$ 위에 있습니다. 거기에서 $\zeta$가 $0$이 아니라는 것을 모르면 $\zeta(iy) \ne 0$도 말할 수 없습니다.
:::

:::check[부호가 바뀌나요?]
$x$가 $-2$를 지나며 커질 때 실수 $\zeta(x)$의 부호는 어떻게 되나요?

**답.** $\zeta(-2) = 0$이고 $\zeta'(-2) = -\frac{\zeta(3)}{4\pi^2} < 0$이므로, $-2$의 가까이에서 왼쪽은 양수이고 오른쪽은 음수입니다. $\zeta(-2.5)$는 약 $0.0085$, $\zeta(-1.5)$는 약 $-0.0255$입니다.
:::
