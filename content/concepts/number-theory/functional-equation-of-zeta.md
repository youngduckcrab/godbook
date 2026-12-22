---
title: 제타 함수의 함수 방정식
title_en: Functional Equation of the Zeta Function
aliases: [리만의 함수 방정식, "functional equation of the Riemann zeta function"]
kind: theorem
field: number-theory
msc: ["11M06"]
level: undergrad
summary: "π^(−s/2) Γ(s/2) ζ(s) 는 s 를 1 − s 로 바꾸어도 변하지 않는다. 감마함수의 역수로 쓰면 0 과 1 이 아닌 모든 복소수에서 성립하는 꼴이 되고, 감마함수로 쓰면 s 가 0 이하의 짝수도 1 이상의 홀수도 아닐 때의 꼴이 된다. 오른쪽에서의 값으로 왼쪽에서의 값을 구하는 식도 얻는다."
requires: [zeta-on-the-punctured-plane, completed-zeta-function, gamma-limit-product, extended-gamma-function, complex-power-of-a-positive-real, definition-of-pi, complex-number, complex-field, zeta-at-even-integers]
proof: full
sources:
  - ref: gelbart-miller-riemann-zeta
    loc: "1절 Introduction, p.3; 2절 Riemann's Integral Representation (1859), (2.1)–(2.7), pp.5–6; 2.1절 Mellin Transforms of Theta Functions, (2.8), Theorem 2.1, pp.6–8"
    checked: original
    note: "출처는 ξ(s) = π^(−s/2)Γ(s/2)ζ(s) = ξ(1 − s) 로 적고, (2.10)의 적분 표시가 s 와 1 − s 를 바꾸어도 그대로라는 것으로 증명한다. 이 항목의 증명과 같은 길이다. 출처는 pp.5–6 에서 이 등식을 얻는 형식적인 논법을 먼저 보인다."
  - ref: perez-marco-riemann-hypothesis
    loc: "2.2절 Value at negative integers, p.10; 2.3절 First proof of the functional equation, pp.11–12; 2.4절 Second proof of the functional equation, pp.12–13"
    checked: original
    note: "출처는 증명을 둘 싣는다. 첫째는 경로 적분으로 사인과 Γ(1 − s) 가 든 꼴 (2.1)을 얻고 감마함수의 공식으로 (2)의 꼴로 고친다(p.12). 둘째가 세타 함수를 쓰는 증명이고 이 항목과 같은 길이다. 출처는 이 등식이 적어도 정수에서의 값에 대해서는 오일러의 글에 이미 있다고 적는다(p.11). 2.2절은 ζ(−1) = −1/12 과 ζ(−2) = 0 을 베르누이 수로 구하고, 예시 's = 2 를 넣기' 와 's = 3 을 넣기' 는 같은 값을 함수 방정식으로 구한다. p.11 은 거꾸로 음의 정수에서의 값과 (2.1)에서 양의 짝수에서의 값을 얻는다. p.12 는 Re s > 1 에 영점이 없다는 것과 대칭으로 ξ 의 영점의 자리를 좁히는데, 확인 질문 '음의 짝수 밖에서 0 이 될 수 있나요?' 와 같은 생각이다."
  - ref: mathlib4-zeta
    loc: "completedRiemannZeta_one_sub (RiemannZeta.lean:103–107), riemannZeta_one_sub (RiemannZeta.lean:175–179), riemannZeta_neg_two_mul_nat_add_one (171–173)"
    checked: original
    note: "앞의 것이 완비된 함수의 등식이다. 뒤의 것은 ζ(1 − s) 를 코사인과 Γ(s), ζ(s) 로 적는 꼴로, s 가 0 이하의 정수가 아니고 1 이 아니라는 가정을 둔다. 마지막 것은 음의 짝수에서 값이 0 이라는 정리이고, 예시 's = 3 을 넣기' 의 ζ(−2) = 0 이 그 한 경우이다."
  - ref: loeffler-stoll-formalizing-zeta
    loc: "3.3절 Generalizations, p.51"
    checked: original
    note: "변환식을 만족하는 두 함수의 쌍에서 멜린 변환의 함수 방정식을 얻는 일반적인 꼴을 적고, 세타 함수를 그 보기로 든다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
제타 함수 $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$는 [[zeta-on-the-punctured-plane]], 완비 제타 함수 $\Upsilon$은 [[completed-zeta-function]], 정함수 $\mathsf{G}$는 [[gamma-limit-product]], $\Gamma(s)$는 [[extended-gamma-function]], 양의 실수의 복소 거듭제곱은 [[complex-power-of-a-positive-real]], 원주율 $\pi$는 [[definition-of-pi]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다.

$s$를 $0$도 $1$도 아닌 복소수라 하자. $1 - s$도 $0$도 $1$도 아니다. 다음이 성립한다.

1. (**감마함수의 역수로 쓴 꼴**)
   $$
   \begin{aligned}
   &\pi^{-s/2}\,\mathsf{G}\Bigl(\frac{1 - s}{2}\Bigr)\,\zeta(s) \\
   &\quad = \pi^{-(1 - s)/2}\,\mathsf{G}\Bigl(\frac{s}{2}\Bigr)\,\zeta(1 - s)
   \end{aligned}
   $$
   이다.
2. (**감마함수로 쓴 꼴**) $s$가 $-2, -4, -6, \dots$ 가운데 어느 것도 아니고 $3, 5, 7, \dots$ 가운데 어느 것도 아니면, $\Gamma(\frac{s}{2})$와 $\Gamma(\frac{1 - s}{2})$가 정해지고
   $$
   \begin{aligned}
   &\pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s) \\
   &\quad = \pi^{-(1 - s)/2}\,\Gamma\Bigl(\frac{1 - s}{2}\Bigr) \\
   &\qquad \cdot \zeta(1 - s)
   \end{aligned}
   $$
   이다. 두 쪽의 값은 $\Upsilon(s)$이다.
3. ($1 - s$에서의 값) $s$가 $-2, -4, -6, \dots$ 가운데 어느 것도 아니면
   $$
   \begin{aligned}
   \zeta(1 - s) &= \pi^{1/2 - s}\,\Gamma\Bigl(\frac{s}{2}\Bigr) \\
   &\qquad \cdot \mathsf{G}\Bigl(\frac{1 - s}{2}\Bigr)\,\zeta(s)
   \end{aligned}
   $$
   이다.
:::

:::english
The zeta function $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$ is that of the entry on the zeta function on the punctured plane, the completed zeta function $\Upsilon$ that of its own entry, the entire function $\mathsf{G}$ that of the entry on the limit giving the reciprocal of the gamma function, $\Gamma(s)$ that of the entry on the extended gamma function, complex powers of positive real numbers those of the entry on complex powers of a positive real, and $\pi$ that of the entry on pi. Complex numbers are those of the entry on complex numbers, and the operations of the field $\mathbb{C}$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers.

Let $s$ be a complex number other than $0$ and $1$. Then $1 - s$ is also neither $0$ nor $1$. The following hold.

1. (**With the reciprocal of the gamma function**)
   $$
   \begin{aligned}
   &\pi^{-s/2}\,\mathsf{G}\Bigl(\frac{1 - s}{2}\Bigr)\,\zeta(s) \\
   &\quad = \pi^{-(1 - s)/2}\,\mathsf{G}\Bigl(\frac{s}{2}\Bigr)\,\zeta(1 - s) .
   \end{aligned}
   $$
2. (**With the gamma function**) If $s$ is none of $-2, -4, -6, \dots$ and none of $3, 5, 7, \dots$, then $\Gamma(\frac{s}{2})$ and $\Gamma(\frac{1 - s}{2})$ are defined and
   $$
   \begin{aligned}
   &\pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s) \\
   &\quad = \pi^{-(1 - s)/2}\,\Gamma\Bigl(\frac{1 - s}{2}\Bigr) \\
   &\qquad \cdot \zeta(1 - s) .
   \end{aligned}
   $$
   Both sides have the value $\Upsilon(s)$.
3. (The value at $1 - s$) If $s$ is none of $-2, -4, -6, \dots$, then
   $$
   \begin{aligned}
   \zeta(1 - s) &= \pi^{1/2 - s}\,\Gamma\Bigl(\frac{s}{2}\Bigr) \\
   &\qquad \cdot \mathsf{G}\Bigl(\frac{1 - s}{2}\Bigr)\,\zeta(s) .
   \end{aligned}
   $$
:::

## 직관

$s$와 $1 - s$는 점 $\frac{1}{2}$에 대해 서로 반대쪽에 있습니다. 함수 방정식은 이 두 점에서의 제타 함수의 값을 이어 줍니다. 급수로 바로 구할 수 있는 것은 $\operatorname{Re} s > 1$에서의 값인데, 이 식을 쓰면 $\operatorname{Re} s < 0$에서의 값도 급수로 구한 값에서 얻습니다.

증명은 이미 끝난 것이나 다름없습니다. $\zeta(s)$에 $\pi^{-s/2}\,\Gamma(s/2)$를 곱하면 $\Upsilon(s)$이고, $\Upsilon$은 $s$를 $1 - s$로 바꾸어도 그대로입니다. 대칭의 근원을 더 거슬러 올라가면 세타 함수의 변환식이 있고, 그 뒤에는 푸아송 합 공식과 가우스 함수의 푸리에 변환이 있습니다.

꼴을 둘 적은 까닭은 감마함수의 극입니다. $s = 3$이면 $\frac{1 - s}{2} = -1$이라 $\Gamma(\frac{1 - s}{2})$가 정해지지 않습니다. (1)은 감마함수 대신 어디에서나 정해지는 $\mathsf{G}$를 반대쪽에 곱한 꼴이라 이런 예외가 없습니다. 그 점들에서 (1)의 두 쪽은 모두 $0$이 되고, 그것이 음의 짝수에서 제타 함수가 $0$이라는 말이 됩니다.

## 증명

:::idea
[[zeta-on-the-punctured-plane]]의 (2)를 $s$와 $1 - s$에 쓰고 $\Upsilon(1 - s) = \Upsilon(s)$를 넣는다.
:::

:::hint
(1)의 왼쪽에 $\zeta(s) = \pi^{s/2}\,\mathsf{G}(s/2)\,\Upsilon(s)$를 넣어 보라. $\pi$의 거듭제곱이 사라지고 $s$와 $1 - s$에 대해 대칭인 식이 남는다.
:::

:::proof
$s \ne 1$이므로 $1 - s \ne 0$이고 $s \ne 0$이므로 $1 - s \ne 1$이다.

**1단계: (1).** [[zeta-on-the-punctured-plane]]의 (2)의 (i)을 $s$와 $1 - s$에 쓰면
$$
\begin{aligned}
\pi^{-s/2}\,\zeta(s) &= \mathsf{G}\Bigl(\frac{s}{2}\Bigr)\,\Upsilon(s), \\
\pi^{-(1 - s)/2}\,\zeta(1 - s) &= \mathsf{G}\Bigl(\frac{1 - s}{2}\Bigr) \\
&\qquad \cdot \Upsilon(1 - s)
\end{aligned}
$$
이다. [[completed-zeta-function]]의 (2)에 의해 $\Upsilon(1 - s) = \Upsilon(s)$이다. 첫째 식에 $\mathsf{G}(\frac{1 - s}{2})$를, 둘째 식에 $\mathsf{G}(\frac{s}{2})$를 곱하면 오른쪽은 모두
$$
\mathsf{G}\Bigl(\frac{s}{2}\Bigr)\,\mathsf{G}\Bigl(\frac{1 - s}{2}\Bigr)\,\Upsilon(s)
$$
이다. 따라서 왼쪽끼리도 같고, 이것이 (1)이다.

**2단계: (2).** $s$에 대한 가정과 $s \ne 0$에 의해 $s$는 $0, -2, -4, \dots$ 가운데 어느 것도 아니다. $1 - s = -2k$인 $0$ 이상의 정수 $k$가 있으면 $s = 2k + 1$이 되는데, $s$는 $1$도 $3, 5, 7, \dots$도 아니므로 그런 $k$는 없다. 그러므로 [[zeta-on-the-punctured-plane]]의 (2)의 (ii)를 $s$와 $1 - s$에 모두 쓸 수 있고, (2)의 왼쪽은 $\Upsilon(s)$, 오른쪽은 $\Upsilon(1 - s)$이다. [[completed-zeta-function]]의 (2)에 의해 둘은 같다.

**3단계: (3).** $s$가 $0, -2, -4, \dots$ 가운데 어느 것도 아니므로 $\Gamma(\frac{s}{2})$가 정해지고 $\Gamma(\frac{s}{2})\,\mathsf{G}(\frac{s}{2}) = 1$이다([[extended-gamma-function]]의 (1)의 (ii)). (1)의 양변에 $\pi^{(1 - s)/2}\,\Gamma(\frac{s}{2})$를 곱하면 오른쪽은 $\zeta(1 - s)$가 된다. [[complex-power-of-a-positive-real]]의 (3)의 (i)에 의해 $\pi^{(1 - s)/2}\,\pi^{-s/2} = \pi^{1/2 - s}$이므로 왼쪽은 (3)의 오른쪽이다.
:::

## 예시와 반례

:::example[s = 2 를 넣기]
(3)에 $s = 2$를 넣으면 $1 - s = -1$입니다. $\Gamma(1) = 1$이고, $\Gamma(-\frac{1}{2}) = -2\sqrt{\pi}$이므로([[extended-gamma-function]]의 (5)) $\mathsf{G}(-\frac{1}{2}) = -\frac{1}{2\sqrt{\pi}}$입니다. $\zeta(2) = \pi^2/6$이므로([[zeta-at-even-integers]]의 (4))
$$
\begin{aligned}
\zeta(-1) &= \pi^{-3/2} \cdot 1 \cdot \Bigl(-\frac{1}{2\sqrt{\pi}}\Bigr) \cdot \frac{\pi^2}{6} \\
&= -\frac{1}{12}
\end{aligned}
$$
입니다.
:::

:::example[s = 3 을 넣기]
$s = 3$은 (2)에서 뺀 점입니다. $\frac{1 - s}{2} = -1$이고 $\mathsf{G}(-1) = 0$이므로([[gamma-limit-product]]의 (6)의 (i)) (1)의 왼쪽은 $0$입니다. 오른쪽은 $\pi\,\mathsf{G}(\frac{3}{2})\,\zeta(-2)$이고 $\mathsf{G}(\frac{3}{2}) = \frac{2}{\sqrt{\pi}}$은 $0$이 아닙니다. 따라서 $\zeta(-2) = 0$입니다.
:::

:::counterexample[인수를 뺀 대칭]
$\zeta(1 - s) = \zeta(s)$는 성립하지 않습니다. $s = 2$이면 $\zeta(2) = \frac{\pi^2}{6}$이고 $\zeta(-1) = -\frac{1}{12}$입니다. 부호부터 다릅니다. 대칭인 것은 $\pi^{-s/2}\,\Gamma(s/2)$를 곱한 함수입니다.
:::

:::counterexample[s = −2 에서의 감마함수 꼴]
$s = -2$이면 (2)의 왼쪽에 $\Gamma(-1)$이 나오는데 이 값은 정해지지 않습니다. $\zeta(-2) = 0$이라고 해서 왼쪽을 $0$으로 읽을 수도 없습니다. 오른쪽은 $\pi^{-3/2}\,\Gamma(\frac{3}{2})\,\zeta(3) = \frac{\zeta(3)}{2\pi}$으로 $0$이 아닌 수입니다. 그래서 (2)는 이 점을 뺍니다.
:::

## 확인 질문

:::check[s = 1/2 을 넣으면?]
함수 방정식에 $s = \frac{1}{2}$을 넣어 $\zeta(\frac{1}{2})$에 대해 무엇을 알 수 있나요?

**답.** 아무것도 알 수 없습니다. $1 - \frac{1}{2} = \frac{1}{2}$이라 두 쪽이 글자까지 같은 식입니다. 그렇다고 $\zeta(\frac{1}{2})$이 $0$이라거나 특별한 값이라는 결론은 나오지 않습니다.
:::

:::check[음의 짝수 밖에서 0 이 될 수 있나요?]
$\operatorname{Re} s > 1$이면 $\zeta(s) \ne 0$이라는 것을 안다고 합시다. (3)으로 $\operatorname{Re} w < 0$이고 $w$가 음의 짝수가 아닐 때 $\zeta(w) \ne 0$이라는 것을 설명해 보세요.

**답.** $w = 1 - s$로 두면 $\operatorname{Re} s > 1$입니다. (3)의 오른쪽에서 $\pi^{1/2 - s}$과 $\Gamma(\frac{s}{2})$는 $0$이 아니고, $\zeta(s)$도 $0$이 아닙니다. $\mathsf{G}(\frac{w}{2})$이 $0$이 되는 것은 $\frac{w}{2}$가 $0$ 이하의 정수일 때뿐인데, $w$가 음의 짝수도 $0$도 아니므로 그런 일은 없습니다. 네 인수가 모두 $0$이 아니니 곱도 $0$이 아닙니다.
:::

:::check[(3)을 두 번 쓰기]
$s$와 $1 - s$가 모두 (3)의 조건을 만족할 때, (3)을 $s$에 쓰고 다시 $1 - s$에 쓰면 무엇이 나오나요?

**답.** $\zeta(s)$가 그대로 돌아옵니다. $\pi$의 거듭제곱은 $\pi^{1/2 - s} \cdot \pi^{1/2 - (1 - s)} = \pi^0 = 1$이고, 나머지는 $\Gamma(\frac{s}{2})\,\mathsf{G}(\frac{s}{2}) = 1$과 $\Gamma(\frac{1 - s}{2})\,\mathsf{G}(\frac{1 - s}{2}) = 1$로 짝을 이루어 사라집니다.
:::
