---
title: 작도 문제의 예
title_en: Examples of Construction Problems
aliases: [정9각형은 작도할 수 없다, 부피가 세 배인 입방체, 1도의 각, examples of impossible constructions]
kind: proposition
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "앞 항목들의 정리를 몇 가지 작도 문제에 쓴다. cos(2π/9) 는 기약 삼차식 8X³ − 6X + 1 의 근이므로 1 의 9제곱근 ω₉ 는 작도할 수 없다. 부피가 세 배인 입방체의 모서리는 작도할 수 없다. 각 π/180(1°)은 작도할 수 없지만 cos(π/180) 를 옮긴 수는 대수적이다. 각 π/4 는 삼등분할 수 있다."
requires: [prime-power-divisors, definition-of-pi, cosine-and-sine, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, complex-field, complex-conjugate, power-of-a-complex-number, addition-law-of-complex-exponential, roots-of-unity, algebraic-element-and-minimal-polynomial, finite-extension-is-algebraic, splitting-fields-in-complex-numbers, constructible-point, irreducible-cubic-roots-are-not-constructible, doubling-the-cube, constructible-angles, angle-trisection]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.5절 Exercises, 연습문제 6, 7, 8 (p.276); 21장 Example 21.30 (p.268); Hints and Answers 의 21.5.8 (p.333); 21.3절 Geometric Constructions (p.270–271)"
    checked: original
    note: "(1)은 21.5절 연습문제 6(p.276)의 앞부분 'Show that the regular 9-gon is not constructible with a straightedge and compass' 와 같은 물음이다. (2)는 연습문제 8(p.276) 'Can a cube be constructed with three times the volume of a given cube?' 와 같은 물음이고, 출처의 Hints and Answers(p.333)는 21.5.8 에 'False.' 라고 적는다. x³ − 3 은 Example 21.30(p.268)이 분해체가 아닌 체의 예로 쓰는 다항식과 같다. (3)은 연습문제 7(p.276) 'Prove that the cosine of one degree (cos 1°) is algebraic over Q but not constructible.' 과 같은 물음을 라디안의 각 π/180 으로 적은 것이다. 21.3절 p.270–271 의 'We can construct a 30◦ angle; hence, it is possible to trisect a 90◦ angle' 은 (4)와 같은 발상이고, (4)는 이것을 45° 에 쓴 것이다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Proposition 5.3.11, 5.3.12 (p.81)"
    checked: original
    note: "(1)과 (3)은 출처 Proposition 5.3.11(p.81)의 cos(π/9) 의 논법을 cos(2π/9) 와 각 π/180 에 옮긴 것이고, (2)는 Proposition 5.3.12(p.81)의 ∛2 를 ∛3 으로 바꾼 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 부정 주장 재검색, 삼등분 진술 (4)의 k 경계와 정 18각형의 차수, cos 20° 의 삼차식). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이고, 함수 $\iota$와 $\iota(\mathbb{Q})$는 [[complex-field|복소수체]]와 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다. "각 $\theta$를 작도할 수 있다"는 [[constructible-angles|작도할 수 있는 각]]의 것이고, $\mu_n$과 $\omega_n$은 [[roots-of-unity|1의 거듭제곱근]], 코사인 $\cos$는 [[cosine-and-sine|코사인과 사인]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. 복소수의 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], 대수적과 원소의 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이다.

1. (정 9각형) $c = \cos(2\pi / 9)$는 $8c^3 - 6c + 1 = 0$을 만족하고, $8X^3 - 6X + 1$은 $\mathbb{Q}$ 위에서 기약이다. 따라서 $\iota(c) \notin \operatorname{Con}$이고 $\omega_9 \notin \operatorname{Con}$이며, $\mu_9 \subseteq \operatorname{Con}$이 아니다.
2. (부피가 세 배인 입방체) $X^3 - 3$은 $\mathbb{Q}$ 위에서 기약이고, $w^3 = 3$인 복소수 $w$는 어느 것도 $\operatorname{Con}$의 원소가 아니며, 그 $\iota(\mathbb{Q})$ 위의 차수는 $3$이다. $a, b \in \operatorname{Con}$이고 $a \ne b$이면 $|d - c|^3 = 3\,|b - a|^3$인 $c, d \in \operatorname{Con}$은 없다.
3. (각 $\pi / 180$) 각 $\pi / 180$은 작도할 수 없고, $\iota(\cos(\pi / 180)) \notin \operatorname{Con}$이다. 그러나 $\iota(\cos(\pi / 180))$은 $\iota(\mathbb{Q})$ 위에서 대수적이다.
4. (각 $\pi / 4$의 삼등분) 각 $\pi / 4$와 각 $(\pi / 4)/3 = \pi / 12$는 모두 작도할 수 있다.
:::

:::english
$\operatorname{Con}$ is as in "Constructible Points", and the map $\iota$ and $\iota(\mathbb{Q})$ are as in "The Complex Field" and "Splitting Fields Inside ℂ". "The angle $\theta$ is constructible" is as in "Constructible Angles", $\mu_n$ and $\omega_n$ are as in "Roots of Unity", cosine $\cos$ is as in "Cosine and Sine", and $\pi$ is as in "Definition of π". The modulus $|z|$ of a complex number is as in "Modulus of a Complex Number", and algebraic and the degree of an element are as in "Algebraic Elements and Minimal Polynomials".

1. (The regular 9-gon) $c = \cos(2\pi / 9)$ satisfies $8c^3 - 6c + 1 = 0$, and $8X^3 - 6X + 1$ is irreducible over $\mathbb{Q}$. Hence $\iota(c) \notin \operatorname{Con}$ and $\omega_9 \notin \operatorname{Con}$, and $\mu_9 \subseteq \operatorname{Con}$ fails.
2. (A cube of three times the volume) $X^3 - 3$ is irreducible over $\mathbb{Q}$, no complex number $w$ with $w^3 = 3$ belongs to $\operatorname{Con}$, and the degree of such $w$ over $\iota(\mathbb{Q})$ is $3$. If $a, b \in \operatorname{Con}$ with $a \ne b$, then there are no $c, d \in \operatorname{Con}$ with $|d - c|^3 = 3\,|b - a|^3$.
3. (The angle $\pi / 180$) The angle $\pi / 180$ is not constructible, and $\iota(\cos(\pi / 180)) \notin \operatorname{Con}$. However, $\iota(\cos(\pi / 180))$ is algebraic over $\iota(\mathbb{Q})$.
4. (Trisecting the angle $\pi / 4$) The angles $\pi / 4$ and $(\pi / 4)/3 = \pi / 12$ are both constructible.
:::

## 직관

이 항목은 앞 항목들의 정리를 그대로 써서 판정하는 예를 모읍니다. 판정의 길은 늘 같습니다. 작도하려는 것을 복소수 하나나 각 하나로 적고, 그것이 만족하는 다항식을 찾아 기약인지 확인하고, 차수가 $2$의 거듭제곱인지 봅니다.

(1)은 정 9각형의 꼭짓점 $\omega_9$를 작도할 수 없다는 것입니다. 각 $2\pi / 9$에서 3배각 공식을 쓰면 $\cos(2\pi / 9)$가 만족하는 삼차식이 나오고, 이것도 기약입니다. (2)와 (3)은 입방체와 각에 관한 두 문제를 수 $3$과 각 $\pi / 180$(1°)에 옮긴 것입니다. (3)의 $\cos(\pi / 180)$을 옮긴 수는 대수적인 수이지만 작도할 수 없습니다. 초월적이어서 작도할 수 없는 것이 아닙니다. (4)는 삼등분할 수 있는 각의 예를 하나 더 봅니다.

## 증명

:::idea
(1)은 각의 삼등분 문제의 (1)과 같은 계산을 $x = 2\pi / 9$에서 한다. (2)는 입방체 배적 문제의 (3)을 $k = 3$에 쓴다. (3)은 각 $\pi / 180$을 $20$번 더하면 각 $\pi / 9$가 된다는 것으로 각의 삼등분 문제에 돌리고, 대수적이라는 것은 $\exp(i\pi / 180)$이 1 의 $360$제곱근이라는 것에서 얻는다. (4)는 $\pi / 12 = \pi / 3 - \pi / 4$이다.
:::

:::hint
(3)에서 $z = \exp(i\pi / 180)$이면 $\overline{z} = z^{-1}$이고 $\iota(\cos(\pi / 180)) = (z + \overline{z}) / \iota(2)$이다. 대수적인 원소 전체가 체를 이룬다는 것을 쓴다.
:::

:::proof
"각의 (n)"은 [[constructible-angles|작도할 수 있는 각]]의 (n), "기약 삼차식의 (n)"은 [[irreducible-cubic-roots-are-not-constructible|기약 삼차식의 근은 작도할 수 없다]]의 (n)이다. $F = \iota(\mathbb{Q})$로 쓴다.

**1.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)과 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)에 의해
$$
\begin{aligned}
\cos(2\pi / 3) &= 2(\cos(\pi / 3))^2 - 1 \\
&= 2 \cdot \tfrac{1}{4} - 1 = -\tfrac{1}{2}
\end{aligned}
$$
이다. 덧셈정리의 (4)를 $x = 2\pi / 9$에 쓰면 $\cos(2\pi / 3) = 4c^3 - 3c$이므로 $4c^3 - 3c = -\tfrac{1}{2}$, 곧 $8c^3 - 6c + 1 = 0$이다.

$h = 8X^3 - 6X + 1 \in \mathbb{Z}[X]$는 차수가 $3$이고 최고차계수는 $8$, 상수항은 $1$이다. 정수 $r$이 $1$을 나누면 $rt = 1$인 정수 $t$가 있고, $r \ne 0$, $t \ne 0$이므로 $|r| = 1$이다. $s \ge 1$인 정수 $s$가 $8 = 2^3$을 나누면 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $s \in \{1, 2, 4, 8\}$이다. 따라서 기약 삼차식의 (4)의 후보는 $\pm 1$, $\pm\tfrac{1}{2}$, $\pm\tfrac{1}{4}$, $\pm\tfrac{1}{8}$이고, 그 값은 다음과 같다.

| $x$ | $h(x)$ |
|---|---|
| $1$ | $3$ |
| $-1$ | $-1$ |
| $\tfrac{1}{2}$ | $-1$ |
| $-\tfrac{1}{2}$ | $3$ |
| $\tfrac{1}{4}$ | $-\tfrac{3}{8}$ |
| $-\tfrac{1}{4}$ | $\tfrac{19}{8}$ |
| $\tfrac{1}{8}$ | $\tfrac{17}{64}$ |
| $-\tfrac{1}{8}$ | $\tfrac{111}{64}$ |

예컨대 $h(\tfrac{1}{4}) = \tfrac{1}{8} - \tfrac{3}{2} + 1 = -\tfrac{3}{8}$이고 $h(\tfrac{1}{8}) = \tfrac{1}{64} - \tfrac{3}{4} + 1 = \tfrac{17}{64}$이다. 어느 값도 $0$이 아니므로 $h$는 $\mathbb{Q}$ 위에서 기약이다. $c$는 $h$의 실근이므로 기약 삼차식의 (3)에 의해 $\iota(c) \notin \operatorname{Con}$이다. 각의 (5)의 (i)에 의해 $\omega_9 \notin \operatorname{Con}$이고, 각의 (5)의 (ii)에 의해 $\mu_9 \subseteq \operatorname{Con}$이 아니다.

**2.** 정수 $m$에서 $m \le 0$이면 $m^3 \le 0$이고, $m = 1$이면 $m^3 = 1$이며, $m \ge 2$이면 $m^3 \ge 8$이다. 따라서 $3 = m^3$인 정수 $m$은 없고, [[doubling-the-cube|입방체 배적 문제]]의 (3)의 (ii)를 $k = 3$에 쓰면 $X^3 - 3$은 $\mathbb{Q}$ 위에서 기약이고, $w^3 = 3$인 $w$는 $\operatorname{Con}$에 없으며, $|d - c|^3 = 3\,|b - a|^3$인 $c, d \in \operatorname{Con}$은 없다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (i), (ii)에 의해 $X^3 - \iota(3)$은 $F$ 위의 차수 $3$인 기약 다항식이고 $w$는 그 근이므로, 기약 삼차식의 (2)에 의해 $w$의 $F$ 위의 차수는 $3$이다.

**3.** 각 $\pi / 180$을 작도할 수 있다고 하자. 각의 (3)에 의해 각 $20 \cdot (\pi / 180) = \pi / 9$를 작도할 수 있어야 하는데, 이것은 [[angle-trisection|각의 삼등분 문제]]의 (1)과 어긋난다. 따라서 각 $\pi / 180$은 작도할 수 없고, 각의 (1)에 의해 $\iota(\cos(\pi / 180)) \notin \operatorname{Con}$이다.

$z = \exp(i\pi / 180)$으로 두자. $2\pi / 360 = \pi / 180$이므로 각의 (5)의 (i)에 의해 $z = \omega_{360}$이고, [[roots-of-unity|1의 거듭제곱근]]의 (1)에 의해 $z^{360} = 1$이다. 따라서 $z$는 영이 아닌 다항식 $X^{360} - 1 \in F[X]$의 근이므로 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (1)에 의해 $F$ 위에서 대수적이다. $\mathbb{C}$의 원소 가운데 $F$ 위에서 대수적인 것 전체를 $A$라 하면, [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (6)에 의해 $A$는 $F$를 포함하는 $\mathbb{C}$의 부분체이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $\overline{z} = z^{-1}$이므로 $\overline{z} \in A$이고, [[complex-conjugate|켤레복소수]]의 (3)에 의해
$$
\begin{aligned}
\iota(\cos(\pi / 180)) &= \iota(\operatorname{Re} z) \\
&= (z + \overline{z})\, \iota(2)^{-1}
\end{aligned}
$$
이다(첫 등호는 [[cosine-and-sine|코사인과 사인]]의 정의). $z$, $\overline{z}$, $\iota(2)$가 $A$의 원소이므로 $\iota(\cos(\pi / 180)) \in A$, 곧 $F$ 위에서 대수적이다.

**4.** 각의 (6)에 의해 각 $\pi / 3$과 각 $\pi / 4$를 작도할 수 있으므로, 각의 (3)에 의해 각 $\pi / 3 - \pi / 4 = \pi / 12$를 작도할 수 있다.
:::

## 예시와 반례

:::example[각 $2\pi / 9$의 두 가지 확인]
(1)의 결론 $\omega_9 \notin \operatorname{Con}$은 [[angle-trisection|각의 삼등분 문제]]의 (4)를 $k = 2$에 쓴 것과도 맞습니다. $2$는 $3$의 배수가 아니므로 각 $2\pi / 9$는 작도할 수 없고, [[constructible-angles|작도할 수 있는 각]]의 (5)의 (i)에 의해 $\omega_9 \notin \operatorname{Con}$입니다. 두 다항식 $g = 8X^3 - 6X - 1$과 $h = 8X^3 - 6X + 1$ 사이에는 $h(x) = -g(-x)$가 성립하므로, $h$의 유리수 근 $q$가 있다면 $-q$가 $g$의 유리수 근이 됩니다. 그래서 $h$의 기약성은 $g$의 기약성에서도 나옵니다. 수치로는 $c = \cos(2\pi / 9) \approx 0.76604$이고, 이 값을 넣으면 $8c^3 - 6c + 1$의 값은 약 $-0.00004$입니다.
:::

:::counterexample[각 $\pi / 3$과 그 삼분의 일]
(4)는 작도할 수 있는 각 $\pi / 4$에서 시작합니다. 거꾸로 "어떤 각의 삼분의 일이 작도할 수 없는 각이면 원래 각도 작도할 수 없다"는 성립하지 않습니다. 각 $\pi / 3$은 작도할 수 있지만 그 삼분의 일인 각 $\pi / 9$는 작도할 수 없습니다([[angle-trisection|각의 삼등분 문제]]의 (2)). 성립하는 방향은 "삼분의 일을 작도할 수 있으면 원래 각을 작도할 수 있다"(같은 항목의 (3))뿐입니다.
:::

## 확인 질문

:::check[부피가 $\tfrac{8}{3}$배인 입방체의 모서리는 작도할 수 있는가?]
작도할 수 없습니다. $|d - c|^3 = \tfrac{8}{3}|b - a|^3$인 $c, d \in \operatorname{Con}$이 있다고 합시다. $b' = a + 2(b - a)$로 두면 $b' \in \operatorname{Con}$이고 $|b' - a| = 2|b - a|$이므로 $|b' - a|^3 = 8\,|b - a|^3 = 3\,|d - c|^3$입니다. $|d - c|^3 \ne 0$이므로 $c \ne d$이고, 이것은 (2)를 $a$, $b$ 대신 $c$, $d$에, $c$, $d$ 대신 $a$, $b'$에 쓴 것과 어긋납니다.
:::

:::check[$\omega_{18}$은 작도할 수 있는 점인가?]
아닙니다. [[constructible-angles|작도할 수 있는 각]]의 (5)의 (iii)에 의해 $\omega_{18} \in \operatorname{Con}$인 것은 정확히 $\omega_9 \in \operatorname{Con}$일 때이고, (1)에 의해 $\omega_9 \notin \operatorname{Con}$입니다.
:::
