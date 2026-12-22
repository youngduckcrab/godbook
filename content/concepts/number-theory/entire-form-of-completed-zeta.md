---
title: 극을 없앤 완비 제타 함수
title_en: The Entire Form of the Completed Zeta Function
aliases: [완비 제타 함수의 정함수 꼴, 함수 E, "twice the Riemann xi function"]
kind: theorem
field: number-theory
msc: ["11M06", "30D20"]
level: undergrad
summary: "s(s − 1)Υ(s) 는 정함수 s(s − 1)𝖶(s) + 1 로 넓혀지고, 0 과 1 에서의 값은 1 이다. 이 정함수도 s 를 1 − s 로 바꾸어 변하지 않고, 실수에서는 양수이다. 리만의 ξ 는 이 함수의 절반이다."
requires: [theta-tail-integral, completed-zeta-function, zeta-on-the-punctured-plane, extended-gamma-function, complex-power-of-a-positive-real, definition-of-pi, complex-number, complex-field, complex-conjugate, complex-derivative, complex-derivative-rules, zeta-at-even-integers]
proof: full
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "2.3절 First proof of the functional equation, p.12; 2.4절 Second proof of the functional equation, p.13"
    checked: original
    note: "출처는 1 에서의 극을 없애면서 대칭을 지키려고 s(s − 1) 을 곱한다고 말하고, 앞에 1/2 을 붙인 ξ(s) = s(s − 1)π^(−s/2)Γ(s/2)ζ(s)/2 를 쓴다. 1/2 은 'only there for historical reasons' 라고 적는다. 이 항목의 E 는 출처의 ξ 의 2 배이다. p.13 의 ξ 의 적분 표시가 이 항목의 정의식의 절반이다. ξ(s) = ξ(1 − s) 와 ξ 가 정함수라는 것도 p.12 에 있고, (3)의 켤레 등식은 Ξ(t) = ξ(1/2 + it) 에 관한 꼴로 적혀 있다. 출처는 ξ 의 위수가 1 이라는 것까지 적는데 이 항목은 다루지 않는다."
  - ref: gelbart-miller-riemann-zeta
    loc: "2.3절 Hamburger's Converse Theorem (1921), Proposition 2.3, p.11 과 절의 마지막 문단, p.12"
    checked: original
    note: "s(s − 1)π^(−s/2)Γ(s/2)ζ(s) 가 정함수이고 위수가 1 이라는 명제이다. 정함수라는 것은 Theorem 2.1 에서 온다. 출처의 함수에는 1/2 이 없어서 이 항목의 E 와 같다. p.12 는 (s − 1)ζ(s) 가 정함수라는 것을 적고, 반례 's − 1 만 곱한 함수' 가 이 함수를 다룬다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
정함수 $\mathsf{W}$는 [[theta-tail-integral]], 완비 제타 함수 $\Upsilon : \mathbb{C} - \{0, 1\} \to \mathbb{C}$는 [[completed-zeta-function]], 제타 함수 $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$는 [[zeta-on-the-punctured-plane]], $\Gamma(s)$는 [[extended-gamma-function]], 양의 실수의 복소 거듭제곱은 [[complex-power-of-a-positive-real]], 원주율 $\pi$는 [[definition-of-pi]]의 것이다. 복소수는 [[complex-number]], 실수인 복소수와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 정함수는 [[complex-derivative]]의 것이다.

복소수 $s$에 대하여
$$
E(s) = s(s - 1)\,\mathsf{W}(s) + 1
$$
로 정한 함수를 $E : \mathbb{C} \to \mathbb{C}$라 하자. $E$는 이 항목에서 정한 이름이다. 다음이 성립한다. 아래에서 $s$는 복소수이다.

1. (**정함수**) $E$는 정함수이고 $E(0) = E(1) = 1$이다.
2. (**완비 제타 함수와의 관계**)
   - (i) $s$가 $0$도 $1$도 아니면 $E(s) = s(s - 1)\,\Upsilon(s)$이다. 따라서 이때 $E(s) = 0$인 것은 정확히 $\Upsilon(s) = 0$일 때이다.
   - (ii) $s$가 $1$이 아니고 $0, -2, -4, \dots$ 가운데 어느 것도 아니면
     $$
     \begin{aligned}
     E(s) &= s(s - 1)\,\pi^{-s/2} \\
     &\qquad \cdot \Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s)
     \end{aligned}
     $$
     이다.
3. (대칭과 켤레) $E(1 - s) = E(s)$이고 $\overline{E(s)} = E(\overline{s})$이다.
4. (실수에서 양수) $x$가 실수이면 $E(x)$는 실수인 복소수이고, 실수로 읽으면 $0 < E(x)$이다. $x \le 0$이거나 $1 \le x$이면 $1 \le E(x)$이다.
:::

:::english
The entire function $\mathsf{W}$ is that of the entry on the theta integral from $1$, the completed zeta function $\Upsilon : \mathbb{C} - \{0, 1\} \to \mathbb{C}$ that of its own entry, the zeta function $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$ that of the entry on the zeta function on the punctured plane, $\Gamma(s)$ that of the entry on the extended gamma function, complex powers of positive real numbers those of the entry on complex powers of a positive real, and $\pi$ that of the entry on pi. Complex numbers are those of the entry on complex numbers, complex numbers that are real and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, conjugates those of the entry on the complex conjugate, and entire functions those of the entry on the complex derivative.

Let $E : \mathbb{C} \to \mathbb{C}$ be the function defined for complex numbers $s$ by
$$
E(s) = s(s - 1)\,\mathsf{W}(s) + 1 .
$$
The name $E$ is fixed in this entry. The following hold. Below, $s$ is a complex number.

1. (**Entire**) $E$ is an entire function and $E(0) = E(1) = 1$.
2. (**Relation to the completed zeta function**)
   - (i) If $s$ is neither $0$ nor $1$, then $E(s) = s(s - 1)\,\Upsilon(s)$. Hence in this case $E(s) = 0$ if and only if $\Upsilon(s) = 0$.
   - (ii) If $s$ is not $1$ and is none of $0, -2, -4, \dots$, then
     $$
     \begin{aligned}
     E(s) &= s(s - 1)\,\pi^{-s/2} \\
     &\qquad \cdot \Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s) .
     \end{aligned}
     $$
3. (Symmetry and conjugates) $E(1 - s) = E(s)$ and $\overline{E(s)} = E(\overline{s})$.
4. (Positive at real numbers) If $x$ is a real number, $E(x)$ is a complex number that is real, and read as a real number it satisfies $0 < E(x)$. If $x \le 0$ or $1 \le x$, then $1 \le E(x)$.
:::

## 직관

$\Upsilon$은 $0$과 $1$에서 정해지지 않습니다. 정의식의 $-\frac{1}{s(1 - s)}$ 때문입니다. 여기에 $s(s - 1)$을 곱하면 이 분수는 정확히 상수 $1$이 되고, 남는 것은 정함수 $s(s - 1)\,\mathsf{W}(s)$입니다. $s(s - 1)$은 $s$를 $1 - s$로 바꾸어도 그대로이므로 대칭도 잃지 않습니다. $\Upsilon(s)$에 $s - 1$만 곱하면 $1$에서의 극은 없어지지만 $0$에서의 극이 남고 대칭도 깨집니다.

책에서 흔히 만나는 리만의 $\xi$는 이 함수에 $\frac{1}{2}$을 곱한 것입니다. 상수배는 영점과 대칭에 영향을 주지 않으므로 여기서는 $\frac{1}{2}$을 붙이지 않습니다.

(4)는 $\mathsf{W}$가 작다는 데서 나옵니다. $0$과 $1$ 사이에서 $s(s - 1)$은 음수이지만 그 크기는 $\frac{1}{4}$을 넘지 않고, $\mathsf{W}$는 $1$보다 작습니다. 그래서 $1$에서 빼는 양이 $\frac{1}{4}$보다 작습니다.

## 증명

:::idea
$s(s - 1) \cdot \frac{1}{s(1 - s)} = -1$이다. 나머지는 $\mathsf{W}$의 성질을 옮긴 것이고, (4)에서는 $0 < x < 1$일 때 [[theta-tail-integral]]의 (5)의 어림을 쓴다.
:::

:::hint
$0 < x < 1$이면 $x(1 - x) \le \frac{1}{4}$이다.
:::

:::proof
**1단계: (1).** $\mathsf{W}$는 [[theta-tail-integral]]의 (2)에 의해 정함수이고 $s(s - 1)$은 복소 다항함수이므로, [[complex-derivative-rules]]의 (1), (2), (4)의 (iii)에 의해 $E$는 정함수이다. $s = 0$과 $s = 1$에서 $s(s - 1) = 0$이므로 $E$의 값은 $1$이다.

**2단계: (2).** $s$가 $0$도 $1$도 아니면 [[completed-zeta-function]]의 (1)에 의해
$$
\begin{aligned}
s(s - 1)\,\Upsilon(s) &= s(s - 1)\,\mathsf{W}(s) \\
&\quad - \frac{s(s - 1)}{s(1 - s)} \\
&= s(s - 1)\,\mathsf{W}(s) + 1
\end{aligned}
$$
이다. $s(s - 1) \ne 0$이므로 둘째 문장도 성립한다. (ii)는 (i)에 [[zeta-on-the-punctured-plane]]의 (2)의 (ii)를 넣은 것이다.

**3단계: (3).** $(1 - s)\bigl((1 - s) - 1\bigr) = s(s - 1)$이고 [[theta-tail-integral]]의 (3)에 의해 $\mathsf{W}(1 - s) = \mathsf{W}(s)$이므로 첫 등식이 성립한다. 둘째 등식은 같은 항목의 (4)와 [[complex-conjugate]]의 (2)에서 나온다.

**4단계: (4).** [[theta-tail-integral]]의 (4)에 의해 $\mathsf{W}(x)$는 실수인 복소수이고 $\mathsf{W}(x) > 0$이다. 따라서 $E(x)$도 실수인 복소수이다. $x \le 0$이거나 $1 \le x$이면 $x(x - 1) \ge 0$이므로 $E(x) \ge 1$이다. $0 < x < 1$이면
$$
\begin{aligned}
x(1 - x) &= \frac{1}{4} - \Bigl(x - \frac{1}{2}\Bigr)^2 \\
&\le \frac{1}{4}
\end{aligned}
$$
이고 [[theta-tail-integral]]의 (5)의 (ii)에 의해 $\mathsf{W}(x) < 1$이므로
$$
E(x) = 1 - x(1 - x)\,\mathsf{W}(x) > \frac{3}{4}
$$
이다.
:::

## 예시와 반례

:::example[s = 2 와 s = −1]
$\Upsilon(2) = \pi^{-1}\,\Gamma(1)\,\zeta(2)$이고 $\zeta(2) = \pi^2/6$이므로([[zeta-at-even-integers]]의 (4)) (2)의 (ii)에 의해
$$
E(2) = 2 \cdot 1 \cdot \frac{\pi}{6} = \frac{\pi}{3}
$$
입니다. (3)에 의해 $E(-1) = \frac{\pi}{3}$이고, 직접 계산하면 $(-1)(-2) = 2$라서 앞의 인수도 같습니다.
:::

:::example[s = 1/2 에서의 값]
$s = \frac{1}{2}$이면 $s(s - 1) = -\frac{1}{4}$이므로 $E(\frac{1}{2}) = 1 - \frac{1}{4}\,\mathsf{W}(\frac{1}{2})$이고, 수치는 약 $0.9942$입니다. 값이 $1$에 가까운 것은 $\mathsf{W}(\frac{1}{2})$이 약 $0.023$으로 작기 때문입니다.
:::

:::counterexample[s − 1 만 곱한 함수]
$s \ne 1$에서 $(s - 1)\,\zeta(s)$인 함수도 [[zeta-on-the-punctured-plane]]의 (4)에 의해 정함수로 넓혀집니다. 그러나 $1 - s$와의 대칭은 없습니다. $1$에서의 값은 $1$인데 $0$에서의 값은 $-\zeta(0) = \frac{1}{2}$입니다. $\zeta(0) = -\frac{1}{2}$은 그 항목의 $h$의 식에 $s = 0$을 넣으면 나옵니다.
:::

:::counterexample[실수가 아닌 점에서의 양수]
(4)를 실수가 아닌 점으로 그대로 옮길 수는 없습니다. 거기서는 $E$의 값이 실수인 복소수가 아닐 수도 있습니다. $s = i$이면 $s(s - 1) = -1 - i$이므로 $E(i) = 1 - (1 + i)\,\mathsf{W}(i)$입니다. $\mathsf{W}(i)$는 약 $0.0228 - 0.0002i$이고, $E(i)$는 약 $0.9769 - 0.0226i$로 실수인 복소수가 아닙니다.
:::

## 확인 질문

:::check[실수인 영점]
(4)로부터 $\Upsilon$이 $0$과 $1$ 밖의 실수에서 $0$이 되지 않는다는 것을 설명해 보세요.

**답.** $x$가 $0$도 $1$도 아닌 실수이고 $\Upsilon(x) = 0$이면 (2)의 (i)에 의해 $E(x) = 0$입니다. (4)에 의해 $E(x) > 0$이므로 그런 $x$는 없습니다.
:::

:::check[Υ 의 부호]
$0 < x < 1$인 실수 $x$에서 $\Upsilon(x)$의 부호는 무엇인가요? $x > 1$이면 어떤가요?

**답.** $E(x) = x(x - 1)\,\Upsilon(x)$이고 $E(x) > 0$이므로 $\Upsilon(x)$의 부호는 $x(x - 1)$의 부호와 같습니다. $0 < x < 1$이면 음수이고 $x > 1$이면 양수입니다. $x < 0$이면 $x(x - 1) > 0$이므로 양수입니다.
:::

:::check[0 에서의 값을 극한으로 구하기]
$s$가 $0$으로 갈 때 $s\,\Upsilon(s)$는 어디로 가나요?

**답.** $s \ne 0, 1$에서 $s\,\Upsilon(s) = \frac{E(s)}{s - 1}$입니다. $E$는 $0$에서 연속이고 $E(0) = 1$이므로 극한은 $\frac{1}{0 - 1} = -1$입니다. 정의식의 $-\frac{1}{s}$과 맞습니다.
:::
