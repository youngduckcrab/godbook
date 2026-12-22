---
title: 양수의 복소 거듭제곱의 미분과 적분
title_en: Derivatives and Integrals of Complex Powers
aliases: [복소 거듭제곱의 도함수, 복소 지수 거듭제곱의 적분, derivative of complex powers]
kind: theorem
field: complex-analysis
msc: ["30", "26A42"]
level: undergrad
summary: "양의 실수 x 의 복소 거듭제곱을 지수의 함수로 보면 정함수이고 밑의 함수로 보면 연속미분가능하며, 두 도함수의 식은 실수의 거듭제곱과 같은 꼴이다. 밑에 대한 적분의 식과, 두 밑에서의 값의 차를 지수의 절댓값과 밑의 차로 누르는 어림이 따라 나온다."
requires: [natural-logarithm, real-power, complex-power-of-a-positive-real, complex-number, complex-field, modulus-of-complex-number, complex-derivative, derivative-of-complex-valued-function, integral-of-complex-valued-function, derivative-of-complex-exponential, properties-of-integral-of-complex-valued-function]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "3절 식 (3.1) 뒤의 문단, p.6; 4절 Theorem 4.1 의 증명, pp.7–8; 9절 Theorem 9.3 의 증명, p.16"
    checked: original
    note: "출처는 n^{−s} 이 s 의 함수로 정칙이라는 것(p.6)과 등식 1/n^s − 1/(n+1)^s = s∫_n^{n+1} dx/x^{s+1}(p.7, p.16), Re s > 1 에서 1 부터 ∞ 까지의 1/x^s 의 적분이 1/(s − 1) 이라는 것(p.8)을 증명 없이 계산에 쓴다. 이 항목의 (1), (4)의 증명 속 등식, (3)이 각각 그것의 유한 구간 꼴이고, 증명은 이 사이트의 도함수 규칙과 미적분의 기본정리로 썼다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
양의 실수 전체의 집합 $\mathbb{R}_{>0}$과 자연로그 $\ln$은 [[natural-logarithm]], 실수의 거듭제곱은 [[real-power]], $x \in \mathbb{R}_{>0}$의 복소 거듭제곱 $x^s$는 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 정함수와 도함수는 [[complex-derivative|복소 미분]], 구간 위의 복소수값 함수의 연속미분가능과 도함수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]], 방향 있는 적분 $\int_a^b$는 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. $\mathbb{R}_{>0}$은 구간이다.

1. (지수의 함수) $x \in \mathbb{R}_{>0}$이고 $\alpha$, $\beta$가 복소수라 하자. $s$에서의 값이 $x^{\alpha s + \beta}$인 함수 $\mathbb{C} \to \mathbb{C}$는 정함수이고, 그 도함수의 $s$에서의 값은 $(\ln x)\,\alpha\,x^{\alpha s + \beta}$이다. 특히 $x^s$의 도함수는 $(\ln x)\,x^s$, $x^{-s}$의 도함수는 $-(\ln x)\,x^{-s}$이다.
2. (밑의 함수) $s$가 복소수라 하자. $x$에서의 값이 $x^s$인 함수 $\mathbb{R}_{>0} \to \mathbb{C}$는 연속미분가능하고, 그 도함수의 $x$에서의 값은 $s\,x^{s - 1}$이다. 특히 이 함수는 연속이고, $\mathbb{R}_{>0}$의 어느 두 점 사이에서도 적분가능하다.
3. (적분) $a$, $b \in \mathbb{R}_{>0}$이고 $s$가 복소수이면
   $$
   (s - 1) \int_a^b x^{-s}\,dx = a^{1 - s} - b^{1 - s}
   $$
   이다. $a$와 $b$의 순서와 같음은 아무래도 좋다. 따라서 $s \ne 1$이면 $\int_a^b x^{-s}\,dx = (a^{1 - s} - b^{1 - s})/(s - 1)$이다.
4. (두 밑에서의 값의 차) $0 < a \le b$이고 $-1 \le \operatorname{Re} s$이면
   $$
   |a^{-s} - b^{-s}| \le |s|\,(b - a)\,a^{-\operatorname{Re} s - 1}
   $$
   이다. 오른쪽의 $a^{-\operatorname{Re} s - 1}$은 실수의 거듭제곱이다.
:::

:::english
The set $\mathbb{R}_{>0}$ of positive real numbers and the natural logarithm $\ln$ are those of the entry on the natural logarithm, real powers those of the entry on real powers, and the complex powers $x^s$ of $x \in \mathbb{R}_{>0}$ those of the entry on complex powers of a positive real number. $\operatorname{Re}$ is that of the entry on complex numbers, the function $\iota$ and the convention of writing a real number in place of a complex number are those of the entry on the field of complex numbers, and moduli those of the entry on the modulus. Entire functions and derivatives are those of the entry on the complex derivative; continuous differentiability and derivatives of complex-valued functions on an interval are those of the entry on derivatives of complex-valued functions of a real variable, and oriented integrals $\int_a^b$ those of the entry on integrals of complex-valued functions. $\mathbb{R}_{>0}$ is an interval.

1. (As a function of the exponent) Let $x \in \mathbb{R}_{>0}$ and let $\alpha$, $\beta$ be complex numbers. The function $\mathbb{C} \to \mathbb{C}$ whose value at $s$ is $x^{\alpha s + \beta}$ is entire, and the value of its derivative at $s$ is $(\ln x)\,\alpha\,x^{\alpha s + \beta}$. In particular the derivative of $x^s$ is $(\ln x)\,x^s$, and that of $x^{-s}$ is $-(\ln x)\,x^{-s}$.
2. (As a function of the base) Let $s$ be a complex number. The function $\mathbb{R}_{>0} \to \mathbb{C}$ whose value at $x$ is $x^s$ is continuously differentiable, and the value of its derivative at $x$ is $s\,x^{s - 1}$. In particular this function is continuous, and it is integrable between any two points of $\mathbb{R}_{>0}$.
3. (Integrals) If $a$, $b \in \mathbb{R}_{>0}$ and $s$ is a complex number, then
   $$
   (s - 1) \int_a^b x^{-s}\,dx = a^{1 - s} - b^{1 - s}.
   $$
   The order of $a$ and $b$, and whether they are equal, does not matter. Hence if $s \ne 1$, then $\int_a^b x^{-s}\,dx = (a^{1 - s} - b^{1 - s})/(s - 1)$.
4. (Difference of the values at two bases) If $0 < a \le b$ and $-1 \le \operatorname{Re} s$, then
   $$
   |a^{-s} - b^{-s}| \le |s|\,(b - a)\,a^{-\operatorname{Re} s - 1}.
   $$
   The $a^{-\operatorname{Re} s - 1}$ on the right is a real power.
:::

## 직관

$x^s = \exp(s \ln x)$에는 움직일 수 있는 것이 둘 있습니다. 밑 $x$를 붙들고 지수 $s$를 움직이면 일차식을 지수함수에 넣은 것이라, 미분하면 $\ln x$가 앞으로 나옵니다. 지수를 붙들고 밑을 움직이면 $\ln x$가 움직이므로, 미분하면 $s/x$가 앞으로 나옵니다. 두 식 모두 실수의 거듭제곱에서 보던 것과 같은 꼴입니다.

(3)은 (2)를 거꾸로 읽은 것입니다. 몫의 꼴로 쓰지 않고 $s - 1$을 왼쪽에 곱해 두면 $s = 1$에서도 참입니다. 그때는 양쪽이 모두 $0$이고, 적분 자신은 $\ln b - \ln a$입니다.

(4)는 $n^{-s}$과 $x^{-s}$이 $n$ 가까이에서 얼마나 다른지 알려 줍니다. $a^{-s}$의 크기는 $a^{-\operatorname{Re} s}$인데, $-1 \le \operatorname{Re} s$일 때 밑을 $a$에서 $a + 1$까지의 수로 옮기면 그 차는 거기에 $|s|/a$를 곱한 것 이하입니다. $s$를 붙들고 $a$를 키우면 차는 $a^{-s}$에 견주어 얼마든지 작아집니다. 이 여분의 $1/a$가 제타 함수를 $\operatorname{Re} s > 1$ 너머로 넓히는 데 쓰입니다.

## 증명

"거듭 (n)"은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], "기본 (1)"은 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)입니다.

:::idea
(2)는 $t$에서의 값이 $\exp(st)$인 함수와 $\ln$의 합성으로 본다. (3)과 (4)는 (2)의 도함수를 $a$에서 $b$까지 적분한다.
:::

:::hint
$a^{-s} - b^{-s}$은 $x$에서의 값이 $s\,x^{-s-1}$인 함수의 $a$에서 $b$까지의 적분입니다.
:::

:::proof
**1의 증명.** $L = \iota(\ln x)$로 두면 $x^{\alpha s + \beta} = \exp(L\alpha s + L\beta)$이다. [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)을 $c = L\alpha$, $b = L\beta$로 쓰면 이 함수는 정함수이고 도함수의 값은 $L\alpha \exp(L\alpha s + L\beta) = (\ln x)\,\alpha\,x^{\alpha s + \beta}$이다. $(\alpha, \beta) = (1, 0)$과 $(-1, 0)$으로 두면 마지막 문장이다.

**2의 증명.** $t$에서의 값이 $\exp(st)$인 함수 $g : \mathbb{R} \to \mathbb{C}$는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)에 의해 연속미분가능하고 $g'(t) = s \exp(st)$이다. $\ln : \mathbb{R}_{>0} \to \mathbb{R}$는 [[natural-logarithm]]의 (2)에 의해 연속미분가능하고 $\ln'(x) = x^{-1}$이다. $x^s = g(\ln x)$이므로 같은 항목의 (6)에 의해 $x$에서의 값이 $x^s$인 함수는 연속미분가능하고, 거듭 (1), (3)의 (i)에 의해 그 도함수의 값은
$$
s \exp(s \ln x)\,x^{-1} = s\,x^s x^{-1} = s\,x^{s - 1}
$$
이다. 같은 항목의 (1)에 의해 연속이고, [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (3)에 의해 $\mathbb{R}_{>0}$의 어느 두 점 사이에서도 적분가능하다.

**3의 증명.** $x$에서의 값이 $x^{1 - s}$인 함수는 (2)에 의해 연속미분가능하고 도함수의 값은 $(1 - s)x^{-s}$이다. 기본 (1)에 의해
$$
\int_a^b (1 - s)\,x^{-s}\,dx = b^{1 - s} - a^{1 - s}
$$
이다. [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (1)에 의해 왼쪽은 $(1 - s)\int_a^b x^{-s}\,dx$이므로, 양쪽에 $-1$을 곱하면 된다. $s \ne 1$이면 $s - 1$로 나눈다.

**4의 증명.** $a = b$이면 양쪽이 모두 $0$이므로 $a < b$라 하자. $x$에서의 값이 $x^{-s}$인 함수는 (2)에 의해 연속미분가능하고 도함수의 값은 $-s\,x^{-s-1}$이다. 기본 (1)에 의해 $b^{-s} - a^{-s} = \int_a^b (-s\,x^{-s-1})\,dx$이다. $a \le x \le b$이면 거듭 (2)에 의해 $|-s\,x^{-s-1}| = |s|\,x^{-\operatorname{Re} s - 1}$이고, $-\operatorname{Re} s - 1 \le 0$이므로 [[real-power]]의 (6)의 (ii)에 의해 $x^{-\operatorname{Re} s - 1} \le a^{-\operatorname{Re} s - 1}$이다. [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (4)를 $B = |s|\,a^{-\operatorname{Re} s - 1}$로 쓰면 $|b^{-s} - a^{-s}| \le |s|\,a^{-\operatorname{Re} s - 1}(b - a)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[값이 $0$인 적분]
$s = 1 + i$, $a = 1$, $b = \exp(2\pi)$로 둡시다. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (6)에 의해 $b^{1 - s} = \exp(2\pi)^{-i} = \exp(-2\pi i) = 1$이므로, (3)에 의해
$$
\int_1^{\exp(2\pi)} x^{-1-i}\,dx = \frac{1 - 1}{i} = 0
$$
입니다. 그런데 $|x^{-1-i}| = x^{-1}$이므로 절댓값의 적분은 $\ln b - \ln 1 = 2\pi$입니다. $x$가 $1$에서 $\exp(2\pi)$까지 가는 동안 $x^{-i}$가 단위원을 한 바퀴 돌면서 서로 지워진 것입니다.
:::

:::example[(4)의 크기]
$a = 1$, $b = 2$, $s = i$이면 (4)의 오른쪽은 $|i| \cdot 1 \cdot 1^{-1} = 1$이고, 왼쪽은 $|1 - 2^{-i}|$로 약 $0.6794$입니다. $a = 100$, $b = 101$, $s = 1/2 + i$이면 $|a^{-s}| = 1/10$인데 오른쪽은 $|s| \cdot 100^{-3/2} = \sqrt{5}/2000$, 곧 약 $0.00112$입니다.
:::

:::counterexample[(4)에서 $-1 \le \operatorname{Re} s$를 뺄 수 없다]
$s = -2$, $a = 1$, $b = 2$이면 $|a^{-s} - b^{-s}| = |1 - 4| = 3$이고, (4)의 오른쪽에 해당하는 수는 $2 \cdot 1 \cdot 1^{1} = 2$입니다. 이때는 $x^{-\operatorname{Re} s - 1} = x$가 $a$에서 가장 작아, $a$에서의 값으로 적분을 누를 수 없습니다.
:::

## 확인 질문

:::check[(3)에 $s = 1$을 넣으면 $\int_a^b x^{-1}\,dx$에 대해 무엇을 알 수 있는가?]
아무것도 알 수 없습니다. 왼쪽은 $0 \cdot \int_a^b x^{-1}\,dx = 0$이고 오른쪽은 $a^0 - b^0 = 0$이라 등식은 참이지만 적분의 값을 정하지 않습니다. 그 값은 [[natural-logarithm]]의 (5)에 의해 $\ln b - \ln a$입니다.
:::

:::check[$s$에서의 값이 $2^{1 - s}$인 함수의 도함수는 무엇인가?]
(1)에 $x = 2$, $\alpha = -1$, $\beta = 1$을 넣으면 $-(\ln 2)\,2^{1 - s}$입니다. $s = 1$에서의 미분계수는 $-\ln 2$입니다.
:::
