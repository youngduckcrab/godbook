---
title: 대수적 수의 예
title_en: Examples of Algebraic Numbers
aliases: [√2 + √3 의 최소다항식, √2 + ∛2, 유리수 배의 π 에서의 코사인과 사인, examples of algebraic numbers]
kind: proposition
field: number-theory
msc: ["11R04", "12F05"]
level: undergrad
summary: "√2 + √3 의 차수가 4 이고 최소다항식이 X⁴ − 10X² + 1 이라는 것, √2 + ∛2 가 차수 6 인 정수 계수 다항식의 근이라는 것, 유리수 r 에 대하여 cos rπ 와 sin rπ 가 대수적 수라는 것, 1/2 + √2/3 에 정수 l 을 곱해 대수적 정수가 되는 것이 정확히 l 이 6 의 배수일 때라는 것을 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, nth-root, rational-and-irrational-numbers, irrationality-of-square-root-of-nonsquare, divisibility, complex-field, cosine-and-sine, definition-of-pi, trigonometric-values-and-pi-estimates, roots-of-unity, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, irreducible-polynomial, rational-numbers-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, tower-law, finite-extension-is-algebraic, splitting-fields-in-complex-numbers, algebraic-integer, algebraic-integers-form-a-ring, rational-algebraic-integers, algebraic-number, field-of-algebraic-numbers]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.1절 Extension Fields, Example 21.1 (p.260), Example 21.20 (p.266); 21.5절 Exercises, 연습문제 1 (b), (d) (p.275), 2 (e), 7 (p.276), 22 (p.277)"
    checked: original
    note: "(1)의 √2 + √3 은 출처 Example 21.1 이 Q(√2 + √3) 안에 √2 와 √3 이 있음을 역수로 보이는 수이고, 두 제곱근의 합의 최소다항식을 구하는 것은 출처 Example 21.20 의 √3 + √5 와 같은 종류의 계산이다. (2)의 두 근호 √2, ∛2 를 붙인 체의 기저를 출처 연습문제 2 (e)가 묻는다. (3)은 출처 연습문제 7 의 cos 1° 가 대수적이라는 것(r = 1/180 의 경우)을 품는다. 연습문제 1 은 최소다항식을 구하라는 문제로, (b)의 ∛3 + √5 는 (2)와, (d)의 cos θ + i sin θ (θ = 2π/n)는 (3)의 증명에 쓰는 수와 같은 종류이다. 연습문제 22 는 Q(√3, √7) = Q(√3 + √7) 을 보이고 서로 다른 두 제곱근으로 넓히는 문제이다."
  - ref: chen-napkin
    loc: "Algebraic integers 장, Algebraic numbers and algebraic integers 절, alg-NT/numfield.tex:117–131"
    checked: original
    note: "출처는 √2 + √3 이 (x² − 5)² − 24 의 근이므로 대수적 정수라고 적는다. 전개하면 (1)의 다항식이다. 출처는 그 자리에서 이 다항식이 최소다항식인지는 따질 필요가 없다고 적고, 이 항목은 그것을 증명한다."
  - ref: macdonald-modern-algebra
    loc: "Field Extensions 장, Field Extension Basics 절의 Simple and Generated Extensions 소절, Example(exe-qsqrt2sqrt3), source/main.ptx:19282–19304"
    checked: original
    note: "출처는 γ = √2 + √3 의 γ³ = 11√2 + 9√3 으로 √2 와 √3 을 γ 의 식으로 나타내 Q(γ) = Q(√2, √3) 을 보인다. (1)의 증명이 같은 계산을 쓴다."
  - ref: leinster-galois-theory
    loc: "4.2절 Algebraic and transcendental elements, Examples 4.2.3 (i) (p.54); 4.3절, Examples 4.3.14 (i), Exercise 4.3.15 (p.63)"
    checked: original
    note: "1 의 n제곱근 e^{2πi/n} 이 대수적이라는 출처의 예가 (3)의 출발점이다. 출처 Examples 4.3.14 와 Exercise 4.3.15 는 Q(√2, √3) = Q(√2 + √3) 을 다룬다."
  - ref: panraksa-et-al-niven-theorem
    loc: "1절 Introduction, 코사인 값의 목록과 그 뒤 문장 (p.1), Theorem 4 (p.2)"
    checked: original
    note: "출처는 드무아브르의 공식으로 모든 유리수 r 에서 cos(rπ) 가 대수적 수임을 알 수 있다고 적는다((3)). 예시 'cos(π/4) 와 cos(π/3) 의 다항식' 의 두 값은 p.1 의 목록에 있다. Theorem 4 는 n > 2 이고 m, n 이 서로소일 때 cos(2πm/n) 의 차수가 φ(n)/2 라는 레머의 정리이다."
  - ref: mathlib4-transcendental-numbers
    loc: "isIntegral_two_mul_cos_rat_mul_pi (NumberTheory_Niven.lean:83), isAlgebraic_sin_rat_mul_pi (88), isAlgebraic_cos_rat_mul_pi (92), isAlgebraic_tan_rat_mul_pi (96)"
    checked: original
    note: "뒤의 세 정리가 (3)이다. 출처는 탄젠트를 조건 없이 진술한다. isIntegral_two_mul_cos_rat_mul_pi 는 유리수 r 에서 2 cos(rπ) 가 대수적 정수라는 정리로, 확인 질문 '2cos(rπ) 는 유리수 r 에서 대수적 정수인가?' 의 답이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 그 차수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, 대수적 정수는 [[algebraic-integer|대수적 정수]], 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이다. $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]], $\sqrt[3]{a}$는 [[nth-root|n제곱근]], 원주율 $\pi$는 [[definition-of-pi|원주율]], $\cos$과 $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다.

1. ($\sqrt{2} + \sqrt{3}$) 실수 $\sqrt{2} + \sqrt{3}$은 차수가 $4$인 대수적 수이다. $\mathbb{Q}$ 위의 최소다항식은 $X^4 - 10X^2 + 1$이고, $\iota(\sqrt{2} + \sqrt{3})$의 $\iota(\mathbb{Q})$ 위의 최소다항식은 이것을 $\iota$로 옮긴 것이다.
2. ($\sqrt{2} + \sqrt[3]{2}$) 실수 $\sqrt{2} + \sqrt[3]{2}$는 대수적 수이고, 다음 다항식의 근이다.
   $$
   \begin{aligned}
   &X^6 - 6X^4 - 4X^3 \\
   &\quad + 12X^2 - 24X - 4
   \end{aligned}
   $$
3. ($\pi$의 유리수 배에서의 코사인과 사인) $r$이 유리수이면 $\cos(r\pi)$와 $\sin(r\pi)$는 대수적 수이다. $\cos(r\pi) \ne 0$이면 $\sin(r\pi)/\cos(r\pi)$도 그렇다.
4. ($\frac{1}{2} + \frac{\sqrt{2}}{3}$) 정수 $l$에 대하여 $\iota\bigl(l(\frac{1}{2} + \frac{\sqrt{2}}{3})\bigr)$가 대수적 정수인 것은 정확히 $6 \mid l$일 때이다.
:::

:::english
1. ($\sqrt{2} + \sqrt{3}$) The real number $\sqrt{2} + \sqrt{3}$ is an algebraic number of degree $4$. Its minimal polynomial over $\mathbb{Q}$ is $X^4 - 10X^2 + 1$, and the minimal polynomial of $\iota(\sqrt{2} + \sqrt{3})$ over $\iota(\mathbb{Q})$ is the image of this polynomial under $\iota$.
2. ($\sqrt{2} + \sqrt[3]{2}$) The real number $\sqrt{2} + \sqrt[3]{2}$ is algebraic, and it is a root of
   $$
   \begin{aligned}
   &X^6 - 6X^4 - 4X^3 \\
   &\quad + 12X^2 - 24X - 4.
   \end{aligned}
   $$
3. (Cosine and sine at rational multiples of $\pi$) If $r$ is rational, then $\cos(r\pi)$ and $\sin(r\pi)$ are algebraic. If $\cos(r\pi) \ne 0$, then so is $\sin(r\pi)/\cos(r\pi)$.
4. ($\frac{1}{2} + \frac{\sqrt{2}}{3}$) For an integer $l$, the number $\iota\bigl(l(\frac{1}{2} + \frac{\sqrt{2}}{3})\bigr)$ is an algebraic integer if and only if $6 \mid l$.
:::

## 직관

대수적 수 전체가 체라는 정리는 (1)과 (2)의 수가 대수적 수라는 것을 한 줄로 알려 주지만, 어떤 다항식의 근인지는 알려 주지 않습니다. 눈으로 보고 싶으면 근호를 하나씩 없애야 합니다. 옷장에서 물건을 하나씩 꺼내듯 근호 하나를 한쪽에 남기고 거듭제곱합니다.

근이 되는 다항식을 찾는 것과 그것이 최소다항식임을 아는 것은 다른 일입니다. (1)에서는 $\sqrt{2} + \sqrt{3}$ 하나로 $\sqrt{2}$와 $\sqrt{3}$을 둘 다 되찾을 수 있다는 것이 열쇠입니다. 그러면 이 수가 만드는 체의 차수가 $4$이므로 차수가 $4$보다 작은 다항식으로는 이 수를 붙잡을 수 없습니다. (2)에서는 근이 된다는 것만 말하고 최소다항식인지는 따지지 않습니다.

(3)은 원의 $360$분의 $1$만큼 돈 각의 코사인처럼 손으로 적기 번거로운 수도 대수적 수라고 말합니다. 원을 똑같이 나눈 점은 1 의 거듭제곱근이고, 좌표는 그 실수부와 허수부이기 때문입니다. $\pi$ 자신이 어떤 수인지는 쓰지 않습니다.

(4)는 최고차계수를 곱하는 방법이 가장 알뜰하지는 않다는 예입니다. 이 수는 $36X^2 - 36X + 1$의 근이므로 $36$을 곱하면 틀림없이 대수적 정수가 되지만, $6$만 곱해도 됩니다.

## 증명

:::idea
(1)은 $\mathbb{Q}(\sqrt{2}, \sqrt{3})$의 차수를 세고 두 제곱근을 $\gamma$의 식으로 되찾습니다. (3)은 $\exp(ir\pi)$가 1 의 거듭제곱근이라는 것을 씁니다. (4)는 켤레와의 합과 곱이 유리수인 대수적 정수, 곧 정수라는 것을 씁니다.
:::

:::hint
$\sqrt{3} = x + y\sqrt{2}$인 유리수 $x$, $y$가 있다고 하고 제곱해 보세요. $\sqrt{2}$, $\sqrt{3}$, $\sqrt{6}$이 모두 무리수라는 것과 어긋나는 곳을 찾습니다.
:::

:::hint
$\gamma = \sqrt{2} + \sqrt{3}$의 세제곱을 $\sqrt{2}$와 $\sqrt{3}$으로 나타내고 $\gamma$와 연립해 보세요.
:::

:::hint
(4)에서 $x' = \frac{1}{2} - \frac{\sqrt{2}}{3}$도 $x$와 같은 유리수 계수 방정식을 만족합니다. $lx$와 $lx'$의 곱은 얼마인가요?
:::

:::proof
$2$, $3$, $6$은 제곱수가 아닌 자연수이다. $(-m)^2 = m^2$이고, $0$ 이상인 정수 $m$의 제곱은 $m \le 2$이면 $0$, $1$, $4$ 가운데 하나이고 $m \ge 3$이면 $9$ 이상이기 때문이다. [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근]]의 (1)에 의해 $\sqrt{2}$, $\sqrt{3}$, $\sqrt{6}$은 무리수이다.

**(1)** $\mathbb{Q}$는 체 $\mathbb{R}$의 부분체이다([[rational-numbers-field|유리수체]]의 (1)). $X^2 - 2$는 $\mathbb{Q}$ 위의 모닉 기약 다항식이므로(제곱수가 아닌 수의 제곱근의 (2)) 대수적 원소와 최소다항식의 (5)에 의해 $\sqrt{2}$의 $\mathbb{Q}$ 위의 최소다항식이다. $K = \mathbb{Q}(\sqrt{2})$라 하면 [[simple-algebraic-extension|단순 대수적 확대]]의 (3)에 의해 $[K : \mathbb{Q}] = 2$이고 $K$의 원소는 유리수 $x$, $y$에 대하여 $x + y\sqrt{2}$의 꼴이다.

$\sqrt{3} \notin K$임을 보인다. $\sqrt{3} = x + y\sqrt{2}$인 유리수 $x$, $y$가 있다고 하자. 제곱하면
$$
3 = x^2 + 2y^2 + 2xy\sqrt{2}
$$
이다. $xy \ne 0$이면 $\sqrt{2} = (3 - x^2 - 2y^2)/(2xy)$가 유리수가 되어 어긋난다. $y = 0$이면 $\sqrt{3} = x$가 유리수가 되어 어긋난다. $x = 0$이면 $3 = 2y^2$이고 $(2y)^2 = 4y^2 = 6$이므로, $2y$와 $-2y$ 가운데 $0$ 이상인 것이 $\sqrt{6}$이고(제곱근의 존재의 (1)) $\sqrt{6}$이 유리수가 되어 어긋난다.

$X^2 - 3 \in K[X]$의 실수인 근은 $\sqrt{3}$과 $-\sqrt{3}$뿐이고 둘 다 $K$에 없으므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $K$ 위에서 기약이다. $L = K(\sqrt{3})$이라 하면 $[L : K] = 2$이고, [[tower-law|차수의 곱셈 공식]]의 (2)에 의해 $[L : \mathbb{Q}] = 4$이다. [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)에 의해 $L = \mathbb{Q}(\sqrt{2}, \sqrt{3})$이다.

$\gamma = \sqrt{2} + \sqrt{3}$이라 하자. $\sqrt{2}\sqrt{3} = \sqrt{6}$이므로(제곱근의 존재의 (2)) $\gamma^2 = 5 + 2\sqrt{6}$이고, $(\gamma^2 - 5)^2 = 24$이다. 정리하면
$$
\gamma^4 - 10\gamma^2 + 1 = 0
$$
이다. 또 $\sqrt{6}\sqrt{2} = 2\sqrt{3}$, $\sqrt{6}\sqrt{3} = 3\sqrt{2}$이므로 $\gamma^3 = (5 + 2\sqrt{6})(\sqrt{2} + \sqrt{3}) = 11\sqrt{2} + 9\sqrt{3}$이고
$$
\begin{aligned}
\sqrt{2} &= \tfrac{1}{2}(\gamma^3 - 9\gamma), \\
\sqrt{3} &= \tfrac{1}{2}(11\gamma - \gamma^3)
\end{aligned}
$$
이다. $\gamma \in L$이고 $L$은 $\mathbb{Q}$의 유한 확대이므로 유한 확대와 대수적 확대의 (3)에 의해 $\gamma$는 $\mathbb{Q}$ 위에서 대수적이다. $\sqrt{2}, \sqrt{3} \in \mathbb{Q}(\gamma)$이므로 $L \subseteq \mathbb{Q}(\gamma)$이고, $\gamma \in L$이므로 $\mathbb{Q}(\gamma) \subseteq L$이다. 따라서 $\gamma$의 $\mathbb{Q}$ 위의 차수는 $[\mathbb{Q}(\gamma) : \mathbb{Q}] = 4$이다. $X^4 - 10X^2 + 1$은 $\gamma$를 근으로 갖는 차수 $4$인 모닉 다항식이므로 대수적 원소와 최소다항식의 (3)의 (iii)에 의해 최소다항식이다.

$\iota : \mathbb{R} \to \mathbb{C}$는 단사인 환 준동형이므로([[complex-field|복소수체]]의 (2)) 대수적 원소와 최소다항식의 (10)에 의해 $\iota(\gamma)$의 $\iota(\mathbb{Q})$ 위의 최소다항식은 이 다항식을 $\iota$로 옮긴 것이고, 차수는 $4$이다.

**(2)** $b = \sqrt[3]{2}$라 하자. $b^3 = 2$이므로 [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (2)의 (ii)에 의해 $b$는 대수적 수이다. $\sqrt{2}$도 그러므로 그 (1)에 의해 $x = \sqrt{2} + b$는 대수적 수이다. 다항식은 다음과 같이 얻는다. $(x - \sqrt{2})^3 = b^3 = 2$를 전개하면 $x^3 - 3\sqrt{2}\,x^2 + 6x - 2\sqrt{2} = 2$이므로
$$
x^3 + 6x - 2 = \sqrt{2}\,(3x^2 + 2)
$$
이다. 양변을 제곱하면
$$
\begin{aligned}
&x^6 + 12x^4 - 4x^3 + 36x^2 \\
&\qquad - 24x + 4 \\
&\quad = 18x^4 + 24x^2 + 8
\end{aligned}
$$
이고, 오른쪽을 왼쪽으로 옮기면 진술의 다항식에 $x$를 대입한 값이 $0$이다.

**(3)** $r = a/b$인 정수 $a$와 자연수 $b$가 있다(유리수체의 (2)의 (ii)). $r\pi = 2\pi a/(2b)$이므로 [[roots-of-unity|1 의 거듭제곱근]]의 (1)에 의해 $u = \exp(i\,r\pi)$는 $u^{2b} = 1$을 만족한다. $1$은 대수적 수이므로 대수적 수 전체의 체의 (2)의 (ii)에 의해 $u$는 대수적 수이다. 코사인과 사인의 (1)에 의해 $\operatorname{Re} u = \cos(r\pi)$이고 $\operatorname{Im} u = \sin(r\pi)$이므로, 대수적 수 전체의 체의 (3)의 (i)에 의해 둘 다 대수적 수이다. 몫은 그 (1)에서 나온다.

**(4)** $x = \frac{1}{2} + \frac{\sqrt{2}}{3}$, $x' = \frac{1}{2} - \frac{\sqrt{2}}{3}$이라 하자. $x + x' = 1$이고 $xx' = \frac{1}{4} - \frac{2}{9} = \frac{1}{36}$이다.

$6 \mid l$이라 하고 $l = 6k$로 두자. $lx = k(3 + 2\sqrt{2})$이다. $\iota(\sqrt{2})$는 $X^2 - 2$를 옮긴 다항식의 근이므로 대수적 정수이고, [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (2), (3)에 의해 $\iota(lx)$는 대수적 정수이다.

거꾸로 $\iota(lx)$가 대수적 정수라 하자. $l = 0$이면 $6 \mid l$이다. $l \ne 0$이라 하자. $lx$와 $lx'$은 $h = X^2 - lX + \frac{l^2}{36} \in \mathbb{Q}[X]$의 근이고, $\sqrt{2}$가 무리수이므로 둘 다 무리수이다. $h$는 유리수인 근을 갖지 않는 이차 다항식이므로 $\mathbb{Q}$ 위에서 기약이고(기약 다항식의 (5)), $h^{\iota}$는 $\iota(lx)$의 $\iota(\mathbb{Q})$ 위의 최소다항식이다([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (ii)와 대수적 원소와 최소다항식의 (5)). 따라서 $\iota(lx')$은 $\iota(lx)$의 $\iota(\mathbb{Q})$ 위의 켤레이다. $g^{\iota}(\iota(lx)) = 0$인 모닉 다항식 $g \in \mathbb{Z}[X]$가 있고, 대수적 수 전체의 체의 (4)의 (iii)에 의해 $g^{\iota}(\iota(lx')) = 0$이므로 $\iota(lx')$도 대수적 정수이다. 두 수의 곱 $\iota(l^2/36)$은 유리수를 옮긴 대수적 정수이므로 [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)에 의해 $n = l^2/36$은 정수이다. 유리수 $q = l/6$은 $q^2 = n$을 만족하므로 $\iota(q)$는 모닉 다항식 $X^2 - n \in \mathbb{Z}[X]$를 옮긴 것의 근이고, 따라서 대수적 정수이다. 다시 유리수인 대수적 정수의 (1)에 의해 $q$는 정수이다. 곧 $6 \mid l$이다.
:::

## 예시와 반례

:::example[√2 + √3 의 켤레 네 개]
$X^4 - 10X^2 + 1$의 근은 $\sqrt{2} + \sqrt{3}$, $\sqrt{2} - \sqrt{3}$, $-\sqrt{2} + \sqrt{3}$, $-\sqrt{2} - \sqrt{3}$입니다. 제곱하면 모두 $5 + 2\sqrt{6}$이나 $5 - 2\sqrt{6}$이고, 어느 것이든 $5$를 빼고 제곱하면 $24$가 됩니다. 네 수를 $\iota$로 옮긴 것이 대수적 수 전체의 체의 (4)의 (ii)가 말하는 원소 $4$개입니다.
:::

:::example[cos(π/4) 와 cos(π/3) 의 다항식]
$\cos(\pi/4) = \sqrt{2}/2$는 $2X^2 - 1$의 근이고 $\cos(\pi/3) = 1/2$은 $2X - 1$의 근입니다. 두 값은 [[trigonometric-values-and-pi-estimates|삼각함수의 값]]의 (1), (2)입니다. 같은 식으로 얻은 대수적 수라도 차수는 $2$와 $1$로 다릅니다.
:::

:::counterexample[두 수의 차수를 더해 합의 차수로 삼기]
$\sqrt{2}$와 $\sqrt{3}$은 차수가 $2$이고 합의 차수는 $4$입니다. 그렇다고 차수 $2$인 두 수의 합이 늘 차수 $4$인 것은 아닙니다. $\sqrt{2} + (1 - \sqrt{2}) = 1$은 차수가 $1$이고, $\sqrt{2} + \sqrt{2} = 2\sqrt{2}$는 $X^2 - 8$의 근이며 무리수이므로 차수가 $2$입니다.
:::

:::counterexample[합과 곱 가운데 합만 정수인 경우]
(4)의 증명에서 $x$와 $x'$의 합은 이미 정수 $1$입니다. 그러나 곱이 $1/36$이어서 $x$는 대수적 정수가 아닙니다. (4)에서 $l = 1$인 경우이고 $6 \nmid 1$입니다.
:::

## 확인 질문

:::check[(1)에서 X⁴ − 10X² + 1 이 유리수 근을 갖지 않는다는 것만으로 기약이라고 할 수 있는가?]
할 수 없습니다. 차수가 $4$이면 유리수 근이 없어도 이차식 두 개의 곱일 수 있습니다. 예를 들어 $X^4 + 4X^2 + 4 = (X^2 + 2)^2$은 유리수 근이 없지만 기약이 아닙니다. 근만 보고 판정할 수 있는 것은 기약 다항식의 (5)의 차수 $2$와 $3$입니다.
:::

:::check[2cos(rπ) 는 유리수 r 에서 대수적 정수인가?]
그렇습니다. 증명의 $u$는 $u^{2b} = 1$이므로 대수적 정수의 (5)의 (ii)에 의해 대수적 정수이고, 그 (6)에 의해 $\overline{u}$도 그렇습니다. $u + \overline{u} = 2\operatorname{Re} u = 2\cos(r\pi)$이므로 대수적 정수의 합과 곱의 (1)에 의해 대수적 정수입니다.
:::
