---
title: 작도할 수 있는 점의 예
title_en: Examples of Constructible Points
aliases: [ω₆ 의 작도, ω₈ 의 작도, √2 의 작도, 정육각형과 정팔각형의 꼭짓점]
kind: proposition
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "ω₆ = 1/2 + (√3/2)i, ω₃, ι(√3), ι(√2), ω₈ = (√2/2)(1 + i) 는 작도할 수 있는 점이다. ω₆, ω₃, ι(√2), ω₈ 의 ι(ℚ) 위의 차수 2, 2, 2, 4 는 모두 2 의 거듭제곱이고, '작도할 수 있는 점은 이차 탑 안에 있다' 의 결론과 맞는다."
requires: [real-number-arithmetic, square-root-exists, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, cosine-and-sine, trigonometric-values-and-pi-estimates, roots-of-unity, simple-algebraic-extension, splitting-fields-in-complex-numbers, degree-two-extension, quadratic-tower-examples, lines-and-circles-through-points, constructible-point, constructible-points-lie-in-quadratic-towers, basic-constructions]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, 작도의 예를 든 문단 (p.78), Proposition 5.3.11 의 증명 (p.81), 정다각형에 관한 문단 (p.82); 5.1절, Examples 5.1.6 (ii) (p.69)"
    checked: original
    note: "(1)의 두 교점은 출처 p.78 이 (0, 0) 을 중심으로 (1, 0) 을 지나는 원과 그 반대의 원('and vice versa')의 교점으로 적는 (1/2, ±√3/2) 와 같은 점이다. 출처 Proposition 5.3.11 의 증명(p.81)은 (0, 0), (1, 0) 을 두 꼭짓점으로 하는 정삼각형을 작도한다고 적는다. 출처 p.82 는 정 n각형의 작도 가능성을 페르마 소수로 판정하는 결과를 증명 없이 소개하고, 단위원에 내접하고 한 꼭짓점이 1 인 정 p각형의 다른 꼭짓점 e^{2πi/p} 의 차수가 2 의 거듭제곱이어야 한다는 논법을 적는다. 이 항목의 ω₆, ω₈ 은 그 정 6각형, 정 8각형의 꼭짓점이다. (5)의 ω₃ 의 차수 2 는 출처 Examples 5.1.6 (ii)(p.69)의 [Q(e^{2πi/p}) : Q] = p − 1 을 p = 3 에 쓴 것과 같다. 확인 질문 '$\\omega_{12}$는 작도할 수 있는 점인가?' 의 점은 출처 Judson p.270 의 30° 각과 같은 각을 이룬다(아래 Judson 줄)."
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, 30° 각에 관한 문장 (p.270); 21장 연습문제 1 (d) (p.275), 3 (b), 6 (p.276); 4.2절 Multiplicative Group of Complex Numbers, Example 4.26 (p.53); 4.5절 Exercises, 연습문제 20 (p.57)"
    checked: original
    note: "출처 p.270 은 'We can construct a 30° angle; hence, it is possible to trisect a 90° angle' 이라고 적는다. 확인 질문 '$\\omega_{12}$는 작도할 수 있는 점인가?' 의 ω₁₂ = exp(iπ/6) 은 1 과 30° 의 각을 이루는 점이다. 21장 연습문제 6(p.276)은 정 9각형은 작도할 수 없고 정 20각형은 작도할 수 있음을 보이라고 한다. 이 항목은 정 6각형과 정 8각형의 꼭짓점 하나씩을 다룬다. 21장 연습문제 1 (d)(p.275)는 θ = 2π/n 일 때 cos θ + i sin θ 의 ℚ 위의 최소다항식을 구하라고 하고, 연습문제 3 (b)(p.276)는 x⁴ + 1 의 ℚ 위의 분해체를 구하라고 한다. (5)의 ω₆, ω₈ 의 차수는 앞의 것을 n = 6, 8 에 쓴 것과 같은 대상이고, ω₈ 의 최소다항식 X⁴ + 1 은 뒤의 것과 같은 다항식이다. (4)의 ω₈ = (√2/2)(1 + i) 는 출처 Example 4.26(p.53)이 원시 8제곱근의 첫째로 적는 ω = √2/2 + √2/2 i 이다. 확인 질문 '정육각형의 여섯 꼭짓점 $\\omega_6^k$ ($0 \\le k \\le 5$)는 모두 작도할 수 있는가?' 의 여섯 점은 출처 4.5절 연습문제 20(p.57)이 나열하고 그리게 하는 6제곱근 전체이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 Judson 정리 21.43 의 오식 대조, 바로 작도할 수 있는 점의 셈과 ω₈ 의 차수, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
작도할 수 있는 점과 $\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]], $\omega_n = \exp(2\pi i / n)$은 [[roots-of-unity|1의 거듭제곱근]], $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다. 차수 $[\iota(\mathbb{Q})(z) : \iota(\mathbb{Q})]$는 [[simple-algebraic-extension|단순 대수적 확대]]의 것이다.

1. ($\omega_6$과 $\omega_3$) $\omega_6 = \tfrac{1}{2} + \tfrac{\sqrt{3}}{2}\, i$이고 $\omega_3 = \omega_6^2 = -\tfrac{1}{2} + \tfrac{\sqrt{3}}{2}\, i = \omega_6 - 1$이다. $\omega_6$과 $\overline{\omega_6}$은 중심이 $0$이고 $1$을 지나는 원과 중심이 $1$이고 $0$을 지나는 원의 교점이고, $|\omega_6| = |\omega_6 - 1| = 1$이다. $\omega_6$, $\overline{\omega_6}$, $\omega_3$은 $\operatorname{Con}$의 원소이다.
2. ($\sqrt{3}$) $\iota(\sqrt{3}) \in \operatorname{Con}$이다.
3. ($\sqrt{2}$) $1 + i \in \operatorname{Con}$이고, $\iota(\sqrt{2})$는 중심이 $0$이고 $1 + i$를 지나는 원과 $0$, $1$을 지나는 직선의 교점이다. $\iota(\sqrt{2}) \in \operatorname{Con}$이다.
4. ($\omega_8$) $\omega_8 = \tfrac{\sqrt{2}}{2}(1 + i)$는 $0$, $1 + i$를 지나는 직선과 중심이 $0$이고 $1$을 지나는 원의 교점이다. $\omega_8 \in \operatorname{Con}$이다.
5. (차수) $\iota(\mathbb{Q})$ 위의 차수는 $\omega_6$, $\omega_3$, $\iota(\sqrt{2})$가 모두 $2$이고 $\omega_8$이 $4$이다.
:::

:::english
Constructible points and $\operatorname{Con}$ are as in "Constructible Points", $\omega_n = \exp(2\pi i / n)$ as in "Roots of Unity", and $\cos$, $\sin$ as in "Cosine and Sine". The degree $[\iota(\mathbb{Q})(z) : \iota(\mathbb{Q})]$ is as in "Simple Algebraic Extensions".

1. ($\omega_6$ and $\omega_3$) $\omega_6 = \tfrac{1}{2} + \tfrac{\sqrt{3}}{2}\, i$ and $\omega_3 = \omega_6^2 = -\tfrac{1}{2} + \tfrac{\sqrt{3}}{2}\, i = \omega_6 - 1$. The points $\omega_6$ and $\overline{\omega_6}$ are the intersection points of the circle with centre $0$ through $1$ and the circle with centre $1$ through $0$, and $|\omega_6| = |\omega_6 - 1| = 1$. The points $\omega_6$, $\overline{\omega_6}$, $\omega_3$ belong to $\operatorname{Con}$.
2. ($\sqrt{3}$) $\iota(\sqrt{3}) \in \operatorname{Con}$.
3. ($\sqrt{2}$) $1 + i \in \operatorname{Con}$, and $\iota(\sqrt{2})$ is an intersection point of the circle with centre $0$ through $1 + i$ and the line through $0$ and $1$. Hence $\iota(\sqrt{2}) \in \operatorname{Con}$.
4. ($\omega_8$) $\omega_8 = \tfrac{\sqrt{2}}{2}(1 + i)$ is an intersection point of the line through $0$ and $1 + i$ and the circle with centre $0$ through $1$. Hence $\omega_8 \in \operatorname{Con}$.
5. (Degrees) Over $\iota(\mathbb{Q})$, the degrees of $\omega_6$, $\omega_3$, $\iota(\sqrt{2})$ are all $2$, and the degree of $\omega_8$ is $4$.
:::

## 직관

정육각형과 정팔각형의 꼭짓점을 자와 컴퍼스로 그리는 익숙한 작도를 복소수로 따라갑니다. 중심이 $0$, $1$이고 서로를 지나는 두 원의 교점 $\omega_6$은 $0$, $1$과 함께 정삼각형을 이루고, $1$에서 $60°$ 돈 점입니다. 정사각형의 꼭짓점 $1 + i$를 지나는 원으로 $\sqrt{2}$를 실수축에 옮기고, $0$과 $1 + i$를 잇는 대각선이 단위원과 만나는 곳이 $45°$ 돈 점 $\omega_8$입니다.

(5)는 [[constructible-points-lie-in-quadratic-towers|작도할 수 있는 점은 이차 탑 안에 있다]]의 (4)가 말하는 대로 차수가 $2$의 거듭제곱인지를 이 점들에서 확인합니다. $\omega_8$은 제곱근을 두 번 거쳐 얻으므로 차수가 $4$입니다.

## 증명

:::proof
**1.** [[roots-of-unity|1의 거듭제곱근]]의 정의에 의해 $\omega_6 = \exp(i\,\iota(2\pi/6)) = \exp(i\,\iota(\pi/3))$이고, [[cosine-and-sine|코사인과 사인]]의 (1)과 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)에 의해
$$
\begin{aligned}
\omega_6 &= \cos(\pi/3) + \sin(\pi/3)\, i \\
&= \tfrac{1}{2} + \tfrac{\sqrt{3}}{2}\, i
\end{aligned}
$$
이다. 1의 거듭제곱근의 (2)에 의해 $\omega_6^2 = \exp(2\pi i \cdot 2/6) = \exp(2\pi i/3) = \omega_3$이고, $(\sqrt{3})^2 = 3$이므로
$$
\begin{aligned}
\omega_6^2 &= \tfrac{1}{4} - \tfrac{3}{4} + 2 \cdot \tfrac{1}{2} \cdot \tfrac{\sqrt{3}}{2}\, i \\
&= -\tfrac{1}{2} + \tfrac{\sqrt{3}}{2}\, i = \omega_6 - 1
\end{aligned}
$$
이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $|\omega_6|^2 = 1/4 + 3/4 = 1$이고 $|\omega_6 - 1|^2 = 1/4 + 3/4 = 1$이며, 절댓값은 $0$ 이상이므로 [[square-root-exists|제곱근의 존재]]의 (1)의 유일성에 의해 $|\omega_6| = |\omega_6 - 1| = 1$이다. [[complex-conjugate|켤레복소수]]의 (2)와 절댓값의 (2)에 의해 $|\overline{\omega_6}| = 1$이고 $|\overline{\omega_6} - 1| = |\overline{\omega_6 - 1}| = 1$이다. 따라서 $\omega_6$과 $\overline{\omega_6}$은 중심이 $0$이고 $1$을 지나는 원($|z| = 1$)과 중심이 $1$이고 $0$을 지나는 원($|z - 1| = 1$) 위에 있다. 두 원은 중심이 달라 서로 다르므로([[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 (5)) $\omega_6$과 $\overline{\omega_6}$은 $\{0, 1\}$에서 바로 작도할 수 있고, [[constructible-point|작도할 수 있는 점]]의 (4)의 (iii)에 의해 $\operatorname{Con}$의 원소이다. [[basic-constructions|기본 작도]]의 (3)에 의해 $\omega_3 = \omega_6 - 1 \in \operatorname{Con}$이다.

**2.** 기본 작도의 (7)에 의해 $\iota(\operatorname{Im} \omega_6) = \iota(\sqrt{3}/2) \in \operatorname{Con}$이고, 기본 작도의 (3)에 의해 $\iota(\sqrt{3}/2) + \iota(\sqrt{3}/2) = \iota(\sqrt{3}) \in \operatorname{Con}$이다.

**3.** 기본 작도의 (5)에 의해 $i \in \operatorname{Con}$이고, (3)에 의해 $1 + i \in \operatorname{Con}$이다. 절댓값의 (1)에 의해 $|1 + i|^2 = 1 + 1 = 2$이므로 제곱근의 존재의 (1)에 의해 $|1 + i| = \sqrt{2}$이고, 절댓값의 (5)에 의해 $|\iota(\sqrt{2}) - 0| = \sqrt{2} = |(1 + i) - 0|$이다. 또 $\iota(\sqrt{2}) = 0 + \iota(\sqrt{2})(1 - 0)$이다. 따라서 $\iota(\sqrt{2})$는 중심이 $0$이고 $1 + i$를 지나는 원과 $0$, $1$을 지나는 직선 위에 있고, 직선과 원은 서로 다르므로(두 점으로 정하는 직선과 원의 (4)) $\iota(\sqrt{2})$는 $\{0, 1, 1 + i\}$에서 바로 작도할 수 있으며 $\operatorname{Con}$의 원소이다.

**4.** [[quadratic-tower-examples|이차 탑의 예]]의 (2)에 의해 $\omega_8 = \tfrac{\sqrt{2}}{2}(1 + i) = 0 + \iota(\sqrt{2}/2)\bigl((1 + i) - 0\bigr)$이므로 $\omega_8$은 $0$, $1 + i$를 지나는 직선 위에 있다. 절댓값의 (3), (5)와 (3)에서 본 $|1 + i| = \sqrt{2}$에 의해 $|\omega_8| = (\sqrt{2}/2)\sqrt{2} = 2/2 = 1 = |1 - 0|$이므로 $\omega_8$은 중심이 $0$이고 $1$을 지나는 원 위에 있다. 따라서 $\omega_8$은 $\{0, 1, 1 + i\}$에서 바로 작도할 수 있고 $\operatorname{Con}$의 원소이다.

**5.** $K = \iota(\mathbb{Q})$로 둔다. $\omega_6$은 $\omega_6^2 - \omega_6 + 1 = 0$((1)의 $\omega_6^2 = \omega_6 - 1$)을 만족하므로, [[degree-two-extension|차수가 2인 확대]]의 (4)를 $a = 1$, $b = -1$, $c = 1$에 쓰면 $\omega_6$은 $K$ 위에서 대수적이고 $[K(\omega_6) : K]$는 $1$이거나 $2$이다. $\operatorname{Im} \omega_6 = \sqrt{3}/2 \ne 0$이므로 $\omega_6$은 실수인 복소수가 아니고, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $K$의 원소는 모두 실수인 복소수이므로 $\omega_6 \notin K$이다. [[simple-algebraic-extension|단순 대수적 확대]]의 (4)에 의해 차수는 $1$이 아니므로 $2$이다. $\omega_3 = \omega_6 - 1$이고 $\omega_6 = \omega_3 + 1$이므로 단순 대수적 확대의 (1)에 의해 $K(\omega_3) = K(\omega_6)$이고 $\omega_3$의 차수도 $2$이다.

$\iota(\sqrt{2})$의 차수가 $2$이고 $\omega_8$의 차수가 $4$인 것은 이차 탑의 예의 (1)과 (2)이다.
:::

## 확인 질문

:::check[$\omega_{12}$는 작도할 수 있는 점인가?]
그렇습니다. 1의 거듭제곱근의 정의와 코사인과 사인의 (1), 삼각함수의 값과 π 의 어림의 (2)에 의해 $\omega_{12} = \exp(i\,\iota(\pi/6)) = \cos(\pi/6) + \sin(\pi/6)\, i = \tfrac{\sqrt{3}}{2} + \tfrac{1}{2}\, i$입니다. 한편 (1)의 $\overline{\omega_6} = \tfrac{1}{2} - \tfrac{\sqrt{3}}{2}\, i$에 $i$를 곱하면 $i\,\overline{\omega_6} = \tfrac{\sqrt{3}}{2} + \tfrac{1}{2}\, i = \omega_{12}$이므로, 기본 작도의 (5)에 의해 $\omega_{12} \in \operatorname{Con}$입니다.
:::

:::check[정육각형의 여섯 꼭짓점 $\omega_6^k$ ($0 \le k \le 5$)는 모두 작도할 수 있는가?]
그렇습니다. (1)의 $\omega_6^2 = \omega_6 - 1$을 거듭 쓰면 $\omega_6^3 = \omega_6^2 - \omega_6 = -1$이고, $\omega_6^4 = -\omega_6$, $\omega_6^5 = -\omega_6^2 = \tfrac{1}{2} - \tfrac{\sqrt{3}}{2}\, i = \overline{\omega_6}$입니다. $\omega_6^0 = 1$, $\omega_6$, $\omega_6^2 = \omega_3$, $\overline{\omega_6}$은 (1)에 의해 $\operatorname{Con}$에 있고, $-1$과 $-\omega_6$은 기본 작도의 (1)에 의해 $\operatorname{Con}$에 있습니다.
:::
