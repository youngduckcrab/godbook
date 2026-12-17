---
title: 원시원의 예
title_en: Examples of Primitive Elements
aliases: [세제곱근과 제곱근을 합친 원시원, "ℚ(∛2, √3) 의 원시원", examples of primitive elements, "primitive element of Q(cube root of 2, sqrt 3)"]
kind: proposition
field: field-theory
msc: ["12F05"]
level: undergrad
summary: "세제곱하여 2 가 되는 실수 r 과 √3 을 ℚ 에 붙인 체 ℚ(r, √3) 은 ℚ 위의 차수가 6 이고 r + √3 을 원시원으로 가지며, r + √3 의 최소다항식은 X⁶ − 9X⁴ − 4X³ + 27X² − 36X − 23 이다. r 과 √3 은 이 체의 원시원이 아니고, ℚ(r + c·√3) = ℚ(r, √3) 인 자연수 c 가운데 가장 작은 것은 1 이다."
requires: [set, function, real-number-arithmetic, order-properties-of-reals, square-root-exists, rational-numbers-field, prime-number, ring, field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, subfield, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, tower-law, finite-extension-is-algebraic, field-extension-examples, primitive-element]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.1절 Extension Fields, Example 21.20 (p.266); 23.1절 Field Automorphisms, Theorem 23.13 앞 문단의 원시원의 예 (p.297); 21.5절 Exercises, 연습문제 22 (p.277); 23.5절 Exercises, 연습문제 5 (p.308); 21.1절 Extension Fields, Example 21.21 (p.266); 21.5절 Exercises, 연습문제 1(b) (p.275), 2(e) (p.276)"
    checked: original
    note: "출처 Example 21.20(p.266)은 √3 + √5 의 최소다항식 x⁴ − 16x² + 4 를 구하고 차수 [ℚ(√3 + √5) : ℚ] = 4 를 기저로 따진다. (1)의 최소다항식과 차수의 계산은 같은 종류의 계산을 세제곱근과 제곱근의 합에 한 것이다. 출처 p.297 은 원시원의 예로 Q(√3, √5) = Q(√3 + √5) 와, 세제곱근과 제곱근을 붙인 체의 Q(∛5, √5 i) = Q(⁶√5 i) 를 든다. 출처 21.5절 연습문제 22(p.277)는 ℚ(√3, √7) = ℚ(√3 + √7) 과 ℚ(√a, √b) = ℚ(√a + √b) 를 보이게 하고, 23.5절 연습문제 5(p.308)는 x⁴ − 1, x⁴ − 8x² + 15, x⁴ − 2x² − 15, x³ − 2 의 분해체의 원시원을 찾게 한다. (1)은 두 생성원의 합이 원시원이라는 같은 꼴의 결론이다. 출처 Example 21.21(p.266)은 세제곱근과 제곱근을 붙인 Q(∛5, √5 i) 의 기저를 구해 차수 6 을 얻고, 21.5절 연습문제 2(e)(p.276)는 Q(√2, ∛2) 의 기저와 차수를 묻는다. (1)의 [E : ℚ] = 6 은 같은 꼴의 체의 차수이다. 21.5절 연습문제 1(b)(p.275)는 √3 + ∛5 의 최소다항식을 구하게 한다. (1)의 γ = r + √3 의 최소다항식과 같은 꼴의 계산이다."
  - ref: macdonald-modern-algebra
    loc: "Field Extensions 장, Field Extension Basics 절의 Simple and Generated Extensions 소절: Example(exe-qsqrt2sqrt3), source/main.ptx:19282–19304"
    checked: original
    note: "출처의 예는 γ = √2 + √3 의 세제곱 γ³ = 11√2 + 9√3 을 계산해 √2 = ½(γ³ − 9γ), √3 = −½(γ³ − 11γ) 를 얻고, Q(√2 + √3) = Q(√2, √3) 이므로 √2 + √3 이 원시원이라고 적는다. (1)의 증명은 같은 발상(γ 의 거듭제곱으로 생성원을 꺼낸다)을 γ = r + √3 에 쓴 것이다."
  - ref: leinster-galois-theory
    loc: "4.3절, Examples 4.3.14 (i) 과 Exercise 4.3.15 (p.63)"
    checked: original
    note: "출처 Examples 4.3.14 (i)은 'Q(√2, √3) : Q is a simple extension (despite appearances), because in fact Q(√2, √3) = Q(√2 + √3)' 이라 하고, Exercise 4.3.15 가 그 등식을 보이게 한다. (1)은 같은 꼴의 등식을 ℚ(r, √3) 에서 보인 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(비둘기집 논법과 개수 상한, 원시원 예의 c_k 와 최소다항식 재계산)"
updated: 2026-12-16
---

:::statement
유리수체 $\mathbb{Q}$는 [[rational-numbers-field|유리수체]]의 (1)에 의해 체 $\mathbb{R}$의 부분체이고, 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것, 제곱근 $\sqrt{3}$은 [[square-root-exists|제곱근의 존재]]의 것이다. 부분체, 확대체, 차수 $[E : F]$는 [[subfield|부분체]]와 [[extension-field|확대체]]의 것이고, 대수적, 최소다항식, 원소의 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이며, $F(\alpha)$와 $F(\alpha_1, \alpha_2)$는 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)과 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 것이다. 원시원은 [[primitive-element|원시원]]의 것이고, 정수배 $c \cdot a$는 [[ring|환]]의 것이다. 아래의 체는 모두 $\mathbb{R}$의 부분체이다.

**설정.** $r$가 $r^3 = 2$이고 $1 < r < 2$인 실수라 하자([[field-extension-examples|체의 확대의 예]]의 (4)의 $c$를 이 항목에서 $r$로 쓴다). $E = \mathbb{Q}(r, \sqrt{3})$, $\gamma = r + \sqrt{3}$으로 둔다.

1. (차수와 원시원) $[E : \mathbb{Q}] = 6$이다. $\gamma$는 $\mathbb{Q}$ 위에서 대수적이고
   $$
   \sqrt{3} = \frac{\gamma^3 + 9\gamma - 2}{3\gamma^2 + 3}
   $$
   이며, $\mathbb{Q}(\gamma) = E$이다. 곧 $\gamma$는 $E$의 $\mathbb{Q}$ 위의 원시원이다. $\gamma$의 $\mathbb{Q}$ 위의 최소다항식은
   $$
   \begin{aligned}
   &X^6 - 9X^4 - 4X^3 \\
   &\quad + 27X^2 - 36X - 23
   \end{aligned}
   $$
   이다.
2. (원시원이 아닌 원소) $r$와 $\sqrt{3}$은 둘 다 $E$의 $\mathbb{Q}$ 위의 원시원이 아니다. $r$의 $\mathbb{Q}$ 위의 차수는 $3$이고 $\sqrt{3}$의 $\mathbb{Q}$ 위의 차수는 $2$이다.
3. (가장 작은 $c$) $\mathbb{Q}(r + c \cdot \sqrt{3}) = E$인 자연수 $c$ 가운데 가장 작은 것은 $1$이다. 한편 $\mathbb{Q}(r + 0 \cdot \sqrt{3}) = \mathbb{Q}(r) \ne E$이다.
:::

:::english
The field $\mathbb{Q}$ is a subfield of $\mathbb{R}$, and all fields below are subfields of $\mathbb{R}$. Let $r$ be the real number with $r^3 = 2$ and $1 < r < 2$, let $E = \mathbb{Q}(r, \sqrt{3})$ and $\gamma = r + \sqrt{3}$.

1. (Degree and primitive element) $[E : \mathbb{Q}] = 6$. The element $\gamma$ is algebraic over $\mathbb{Q}$, $\sqrt{3} = (\gamma^3 + 9\gamma - 2)/(3\gamma^2 + 3)$, and $\mathbb{Q}(\gamma) = E$; that is, $\gamma$ is a primitive element of $E$ over $\mathbb{Q}$. The minimal polynomial of $\gamma$ over $\mathbb{Q}$ is $X^6 - 9X^4 - 4X^3 + 27X^2 - 36X - 23$.
2. (Elements that are not primitive) Neither $r$ nor $\sqrt{3}$ is a primitive element of $E$ over $\mathbb{Q}$; their degrees over $\mathbb{Q}$ are $3$ and $2$.
3. (The least $c$) The least natural number $c$ with $\mathbb{Q}(r + c \cdot \sqrt{3}) = E$ is $1$. On the other hand $\mathbb{Q}(r + 0 \cdot \sqrt{3}) = \mathbb{Q}(r) \ne E$.
:::

## 직관

$r$는 차수 $3$, $\sqrt{3}$은 차수 $2$이고 $\sqrt{3}$이 $\mathbb{Q}(r)$에 들어 있지 않으므로, 둘을 함께 붙인 체의 차수는 $3 \cdot 2 = 6$입니다. 두 생성원 가운데 어느 하나도 혼자서는 $E$를 만들지 못합니다. 그런데 합 $\gamma = r + \sqrt{3}$은 혼자서 $E$를 만듭니다. $\gamma - \sqrt{3} = r$를 세제곱하면 $2$가 되는데, 이 식을 전개하면 $\sqrt{3}$이 한 번만 곱해진 항과 곱해지지 않은 항으로 나뉘고, 그래서 $\sqrt{3}$을 $\gamma$의 식으로 풀어낼 수 있습니다. $\sqrt{3}$이 $\mathbb{Q}(\gamma)$에 들어오면 $r = \gamma - \sqrt{3}$도 들어옵니다.

분모 $3\gamma^2 + 3$이 $0$이 아니라는 것은 $\gamma$가 실수라는 데서 나옵니다. $\mathbb{R}$의 부분체에서 계산하므로 제곱이 $0$ 이상이라는 순서를 쓸 수 있습니다.

## 증명

:::idea
차수 $6$은 탑 법칙으로 $[\mathbb{Q}(r) : \mathbb{Q}] = 3$에 $\sqrt{3}$의 $\mathbb{Q}(r)$ 위의 차수 $2$를 곱해서 얻습니다. 원시원은 $(\gamma - \sqrt{3})^3 = 2$를 전개해 $\sqrt{3}$을 꺼내는 계산이고, 최소다항식은 그 식의 양변을 제곱해 $\sqrt{3}$을 없앤 차수 $6$인 모닉 다항식이 차수 $6$인 원소를 근으로 갖는다는 것에서 나옵니다.
:::

:::proof
**차수.** [[field-extension-examples|체의 확대의 예]]의 (4)에 의해 $r$의 $\mathbb{Q}$ 위의 최소다항식은 $X^3 - 2$이고 $[\mathbb{Q}(r) : \mathbb{Q}] = 3$이며 $\sqrt{3} \notin \mathbb{Q}(r)$입니다. $3$은 [[prime-number|소수]]이므로 체의 확대의 예의 (1)에 의해 $\sqrt{3}$은 $\mathbb{Q}$ 위에서 대수적이고 $[\mathbb{Q}(\sqrt{3}) : \mathbb{Q}] = 2$입니다. [[simple-algebraic-extension|단순 대수적 확대]]의 (6)을 $F = \mathbb{Q}$, $K = \mathbb{Q}(r)$, $\alpha = \sqrt{3}$에 쓰면 $\sqrt{3}$은 $\mathbb{Q}(r)$ 위에서 대수적이고 $[\mathbb{Q}(r)(\sqrt{3}) : \mathbb{Q}(r)] \le 2$입니다. $\sqrt{3} \notin \mathbb{Q}(r)$이므로 단순 대수적 확대의 (4)에 의해 $\sqrt{3}$의 $\mathbb{Q}(r)$ 위의 차수는 $1$이 아니고, 그 (3)의 (iii)에 의해 $[\mathbb{Q}(r)(\sqrt{3}) : \mathbb{Q}(r)]$는 이 차수와 같으므로 $2$입니다. [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 (i)에 의해 $E = \mathbb{Q}(r)(\sqrt{3})$이므로, [[tower-law|탑 법칙]]의 (2)에 의해 $E$는 $\mathbb{Q}$의 유한 확대이고
$$
\begin{aligned}
[E : \mathbb{Q}] &= [E : \mathbb{Q}(r)]\,[\mathbb{Q}(r) : \mathbb{Q}] \\
&= 2 \cdot 3 = 6
\end{aligned}
$$
입니다.

**$\sqrt{3}$을 꺼내기.** $r$와 $\sqrt{3}$은 $E$의 원소이므로 $\gamma = r + \sqrt{3} \in E$이고, [[primitive-element|원시원]]의 (3)에 의해 $\gamma$는 $\mathbb{Q}$ 위에서 대수적입니다. $s = \sqrt{3}$으로 쓰면 $s^2 = 3$이고, [[real-number-arithmetic|실수의 계산 법칙]]으로 전개하면
$$
\begin{aligned}
2 = r^3 &= (\gamma - s)^3 \\
&= \gamma^3 - 3\gamma^2 s + 3\gamma s^2 - s^3 \\
&= \gamma^3 + 9\gamma - s(3\gamma^2 + 3)
\end{aligned}
$$
입니다($s^3 = 3s$). 따라서 $s(3\gamma^2 + 3) = \gamma^3 + 9\gamma - 2$입니다. [[order-properties-of-reals|실수의 순서]]의 (5)의 (iii)에 의해 $\gamma^2 \ge 0$이므로 $3\gamma^2 + 3 \ge 3 > 0$이고, 특히 $3\gamma^2 + 3 \ne 0$입니다. 양변을 $3\gamma^2 + 3$으로 나누면 진술의 식을 얻습니다.

**$\mathbb{Q}(\gamma) = E$.** 단순 대수적 확대의 (1)에 의해 $\mathbb{Q}(\gamma)$는 $\mathbb{Q}$와 $\gamma$를 포함하는 $\mathbb{R}$의 부분체입니다. [[subfield|부분체]]의 (1)과 (3)의 (i)에 의해 부분체는 $\mathbb{R}$에서와 같은 계산으로 뺄셈, 곱셈, $0$이 아닌 원소의 역원에 대해 닫혀 있고, $a + b = a - (0 - b)$이므로 덧셈에 대해서도 닫혀 있습니다. 유리수 $9$, $2$, $3$과 $\gamma$가 $\mathbb{Q}(\gamma)$에 들므로 $\gamma^3 + 9\gamma - 2$와 $(3\gamma^2 + 3)^{-1}$이 $\mathbb{Q}(\gamma)$에 들고 그 곱 $\sqrt{3}$도 듭니다. 그러면 $r = \gamma - \sqrt{3} \in \mathbb{Q}(\gamma)$입니다. 유한 확대와 대수적 확대의 (1)의 (ii)에 의해 $E = \mathbb{Q}(r, \sqrt{3})$은 $\mathbb{Q}$, $r$, $\sqrt{3}$을 포함하는 부분체 가운데 가장 작은 것이므로 $E \subseteq \mathbb{Q}(\gamma)$입니다. 거꾸로 $\gamma \in E$이므로 단순 대수적 확대의 (1)에 의해 $\mathbb{Q}(\gamma) \subseteq E$입니다. 따라서 $\mathbb{Q}(\gamma) = E$이고, 원시원의 정의에 의해 $\gamma$는 $E$의 $\mathbb{Q}$ 위의 원시원입니다.

**최소다항식.** $P = X^6 - 9X^4 - 4X^3 + 27X^2 - 36X - 23 \in \mathbb{Q}[X]$로 둡니다. 실수의 계산 법칙으로 전개하면 모든 실수 $x$에서
$$
\begin{aligned}
&(x^3 + 9x - 2)^2 - 27(x^2 + 1)^2 \\
&\quad = x^6 - 9x^4 - 4x^3 \\
&\qquad + 27x^2 - 36x - 23
\end{aligned}
$$
입니다. $x = \gamma$를 넣으면, $\gamma^3 + 9\gamma - 2 = \sqrt{3}\,(3\gamma^2 + 3)$이므로 첫 항은 $3(3\gamma^2 + 3)^2 = 27(\gamma^2 + 1)^2$이고, 따라서 [[evaluation-homomorphism|대입 준동형]]으로 계산한 값 $P(\gamma)$는 $0$입니다. $P$는 [[degree-of-a-polynomial|다항식의 차수]]의 뜻으로 차수가 $6$인 모닉 다항식입니다. 원시원의 (2)에 의해 $\gamma$의 $\mathbb{Q}$ 위의 차수는 $[E : \mathbb{Q}] = 6$이므로, [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (3)의 (iii)에 의해 $P$는 $\gamma$의 $\mathbb{Q}$ 위의 최소다항식입니다. 이로써 (1)이 증명되었습니다.

**(2).** $r$의 $\mathbb{Q}$ 위의 차수는 $3$이고 $\sqrt{3}$의 $\mathbb{Q}$ 위의 차수는 $2$이며, 둘 다 $[E : \mathbb{Q}] = 6$과 다릅니다. $E$는 $\mathbb{Q}$의 유한 확대이므로 원시원의 (3)에 의해 $r$와 $\sqrt{3}$은 $E$의 $\mathbb{Q}$ 위의 원시원이 아닙니다.

**(3).** $1 \cdot \sqrt{3} = \sqrt{3}$이므로 (1)에 의해 $\mathbb{Q}(r + 1 \cdot \sqrt{3}) = \mathbb{Q}(\gamma) = E$이고, $1$은 가장 작은 자연수이므로 그런 $c$ 가운데 가장 작은 것은 $1$입니다. 한편 $r + 0 \cdot \sqrt{3} = r$이고 $[\mathbb{Q}(r) : \mathbb{Q}] = 3 \ne 6 = [E : \mathbb{Q}]$이므로 $\mathbb{Q}(r) \ne E$입니다.
:::

## 예시와 반례

:::example[$r - \sqrt{3}$도 원시원이다]
$\delta = r - \sqrt{3}$으로 두고 같은 계산을 하면, $(\delta + \sqrt{3})^3 = 2$를 전개해
$$
\begin{aligned}
2 &= \delta^3 + 3\delta^2\sqrt{3} + 9\delta + 3\sqrt{3} \\
&= \delta^3 + 9\delta + \sqrt{3}\,(3\delta^2 + 3)
\end{aligned}
$$
이므로 $\sqrt{3} = (2 - \delta^3 - 9\delta)/(3\delta^2 + 3)$입니다. 증명과 같이 $\mathbb{Q}(\delta) = E$이고, $\delta$도 $E$의 $\mathbb{Q}$ 위의 원시원입니다. [[primitive-element|원시원]]이 하나로 정해지지 않는다는 것의 한 예입니다.
:::

:::example[밑체를 $\mathbb{Q}(r)$로 키우면]
[[primitive-element|원시원]]의 (5)에 의해 $\gamma$는 $E$의 $\mathbb{Q}(r)$ 위의 원시원이기도 합니다. 그 위에서는 $\sqrt{3}$도 원시원입니다. 증명에서 본 대로 $\sqrt{3}$의 $\mathbb{Q}(r)$ 위의 차수는 $2 = [E : \mathbb{Q}(r)]$이기 때문입니다. 원시원인지는 밑체에 따라 달라집니다.
:::

## 확인 질문

:::check[$\gamma$의 $\mathbb{Q}(\sqrt{3})$ 위의 최소다항식의 차수는 얼마인가?]
[[tower-law|탑 법칙]]의 (3)의 (i)에 의해 $E$는 $\mathbb{Q}(\sqrt{3})$의 유한 확대이고 $6 = [E : \mathbb{Q}(\sqrt{3})] \cdot 2$이므로 $[E : \mathbb{Q}(\sqrt{3})] = 3$입니다. [[primitive-element|원시원]]의 (5)에 의해 $\gamma$는 $E$의 $\mathbb{Q}(\sqrt{3})$ 위의 원시원이고, 그 (2)에 의해 그 차수는 $3$입니다. 실제로 $(X - \sqrt{3})^3 - 2$는 $\mathbb{Q}(\sqrt{3})$ 위의 차수 $3$인 모닉 다항식이고 $\gamma$를 근으로 갖습니다.
:::

:::check[분모 $3\gamma^2 + 3$이 $0$이 아니라는 것은 어디서 왔는가?]
$\gamma$가 실수라서 $\gamma^2 \ge 0$이라는 데서 왔습니다. $\mathbb{R}$의 순서를 쓴 것이고, 다항식을 대입하는 계산만으로 얻은 것이 아닙니다.
:::
