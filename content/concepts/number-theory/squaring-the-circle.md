---
title: 원적 문제의 불가능성
title_en: Impossibility of Squaring the Circle
aliases: [원적 문제, 원과 넓이가 같은 정사각형의 작도, 원의 정사각형화, squaring the circle, quadrature of the circle]
kind: theorem
field: number-theory
msc: ["12F05", "51M15", "11J81"]
level: undergrad
summary: 0 과 1 에서 자와 컴퍼스로 작도할 수 있는 점은 모두 대수적 수이므로 π 와 그 제곱근은 작도할 수 없다. 작도할 수 있는 두 점의 거리를 반지름으로 하는 원에 대하여, 그 원판과 넓이가 같은 정사각형의 한 변이나 그 원의 둘레와 길이가 같은 선분을 작도할 수 있는 두 점으로 얻을 수 없다.
requires: [definition-of-pi, complex-field, modulus-of-complex-number, square-root-exists, algebraic-number, field-of-algebraic-numbers, constructible-point, constructible-numbers-form-a-field, square-roots-of-constructible-points, constructible-coordinates, degree-of-a-constructible-point, area-of-a-disc, transcendence-of-pi]
proof: full
sources:
  - ref: milla-transcendence-of-pi
    loc: "5장 The Squaring of the Circle, Theorem 5.1 (p.14); 4장 Constructible Points are Algebraic, Definition 4.1, Theorem 4.2 (p.12), Lemma 4.3–4.7 (p.13–14); Introduction and Historical Overview (p.2)"
    checked: original
    note: "출처의 Theorem 5.1 은 좌표가 대수적 수인 점들에서 시작해 자와 컴퍼스를 유한 번 써서 길이 √π 인 선분을 작도할 수 없다는 것이고, 단위원만 다룬다. 이 항목은 0 과 1 에서 시작하고, 작도할 수 있는 두 점이 정하는 모든 반지름에 대하여 적는다. 출처는 작도한 점의 좌표가 대수적 수라는 것(Theorem 4.2)을 교점의 방정식으로 직접 보인다(Lemma 4.3–4.7). 역사에 적은 아낙사고라스와 린데만, 방첼의 일은 p.2 에 있다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, 세 문제의 목록 (p.76)과 Proposition 5.3.13 (p.82)"
    checked: original
    note: "p.76 은 'Square the circle' 을 거리가 L 인 두 점에서 거리가 √π·L 인 두 점을 작도하는 문제로 적는다. (2)의 등식은 이 꼴의 양쪽을 제곱한 것이다. Proposition 5.3.13 은 점 (√π, 0) 을 작도할 수 있으면 π 가 ℚ 위에서 대수적이 된다는 것으로 보이고, π 의 초월성은 증명 없이 쓴다."
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, 세 문제의 소개 (p.270)와 Doubling the Cube and Squaring the Circle 의 Squaring the circle (p.274)"
    checked: original
    note: "출처는 반지름이 1 인 원의 넓이가 π 이므로 한 변이 √π 인 정사각형을 작도해야 하는데 π 와 √π 가 초월수여서 불가능하다고 적는다. π 의 초월성은 증명 없이 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{Con}$은 $0$과 $1$에서 자와 컴퍼스로 작도할 수 있는 점, 곧 [[constructible-point|작도할 수 있는 점]] 전체의 집합이다. 원주율 $\pi$는 [[definition-of-pi|원주율]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 복소수의 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

1. ($\pi$와 그 제곱근) $\iota(\pi) \notin \operatorname{Con}$이다. $w^2 = \iota(\pi)$인 복소수 $w$는 어느 것도 $\operatorname{Con}$의 원소가 아니다. 특히 $\iota(\sqrt{\pi}) \notin \operatorname{Con}$이다.
2. (원적 문제) $a, b \in \operatorname{Con}$이고 $a \ne b$라 하자. 그러면
   $$
   |d - c|^2 = \pi\,|b - a|^2
   $$
   인 $c, d \in \operatorname{Con}$은 없다. 오른쪽은 반지름이 $|b - a|$인 원판의 넓이이고([[area-of-a-disc|원판의 넓이]]의 (1)), 왼쪽은 한 변의 길이가 $|d - c|$인 정사각형의 넓이이다.
3. (원의 둘레) $a, b \in \operatorname{Con}$이고 $a \ne b$라 하자. 그러면 $|d - c| = 2\pi\,|b - a|$인 $c, d \in \operatorname{Con}$은 없다.

이것은 $0$과 $1$에서 시작해 자와 컴퍼스로 작도할 수 있는 점에 관한 정리이다. 다른 도구를 쓰거나 다른 점에서 시작하는 작도에 관해서는 말하지 않는다.
:::

:::english
$\operatorname{Con}$ is the set of all points constructible from $0$ and $1$ with straightedge and compass, that is, of all constructible points. The number $\pi$ is that of the definition of $\pi$, the function $\iota$ and the convention of writing a real number in place of a complex number are those of the field of complex numbers, and $|z|$ is the modulus of a complex number.

1. ($\pi$ and its square roots) $\iota(\pi) \notin \operatorname{Con}$. No complex number $w$ with $w^2 = \iota(\pi)$ belongs to $\operatorname{Con}$. In particular $\iota(\sqrt{\pi}) \notin \operatorname{Con}$.
2. (Squaring the circle) Let $a, b \in \operatorname{Con}$ with $a \ne b$. Then there are no $c, d \in \operatorname{Con}$ with
   $$
   |d - c|^2 = \pi\,|b - a|^2 .
   $$
   The right-hand side is the area of a disc of radius $|b - a|$ (by (1) of the area of a disc), and the left-hand side is the area of a square of side $|d - c|$.
3. (The circumference) Let $a, b \in \operatorname{Con}$ with $a \ne b$. Then there are no $c, d \in \operatorname{Con}$ with $|d - c| = 2\pi\,|b - a|$.

This is a theorem about the points constructible with straightedge and compass starting from $0$ and $1$. It says nothing about constructions that use other tools or start from other points.
:::

## 직관

원을 하나 그리고, 그 원판과 넓이가 같은 정사각형을 자와 컴퍼스로 그리려는 것이 원적 문제입니다. 반지름을 $1$로 두면 정사각형의 한 변은 $\sqrt{\pi}$이어야 합니다.

자와 컴퍼스로 새 점을 얻을 때마다 하는 계산은 일차방정식이나 이차방정식을 푸는 일입니다. 그래서 $0$과 $1$에서 시작해 얻는 점은 모두 대수적 수입니다. $\pi$는 초월수이고, 대수적 수로 사칙연산과 절댓값, 제곱근을 거듭해도 초월수는 나오지 않습니다.

원을 그리는 데 쓴 두 점 $a$, $b$도 작도할 수 있는 점이어야 합니다. 아무 길이나 주어져 있다면 그 길이에 $\pi$를 미리 숨겨 둘 수 있기 때문입니다. 아래의 반례가 그런 경우입니다.

## 증명

:::idea
작도할 수 있는 점은 대수적 수이고, 대수적 수의 차의 절댓값도 대수적 수입니다. (2)나 (3)의 등식이 성립하면 $\pi$가 대수적 수 둘의 몫이 됩니다.
:::

:::hint
$a \ne b$이면 $|b - a|$는 $0$이 아닌 대수적 수이다.
:::

:::proof
대수적 수 전체의 집합 $\mathbb{A}$는 $\mathbb{C}$의 부분체이다([[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)). $z \in \operatorname{Con}$이면 [[degree-of-a-constructible-point|작도할 수 있는 점의 차수]]의 (1)에 의해 $z$는 $\iota(\mathbb{Q})$ 위에서 대수적이고, 이것은 $z$가 [[algebraic-number|대수적 수]]라는 뜻이다. 따라서 $\operatorname{Con} \subseteq \mathbb{A}$이다. [[transcendence-of-pi|π 의 초월성]]의 (2)에 의해 $\iota(\pi) \notin \mathbb{A}$이다.

**1의 증명.** $\iota(\pi) \notin \mathbb{A}$이고 $\operatorname{Con} \subseteq \mathbb{A}$이므로 $\iota(\pi) \notin \operatorname{Con}$이다. $w \in \operatorname{Con}$이면 $w \in \mathbb{A}$이고 $w^2 \in \mathbb{A}$이므로 $w^2 \ne \iota(\pi)$이다. $\pi > 0$이므로 $\sqrt{\pi}$가 있고([[square-root-exists|제곱근의 존재]]) $\iota(\sqrt{\pi})^2 = \iota(\pi)$이다.

**2와 3의 증명.** $a, b, c, d \in \operatorname{Con}$이고 $a \ne b$라 하자. $b - a$와 $d - c$는 $\mathbb{A}$의 원소이므로 실수 $\rho = |b - a|$와 $\delta = |d - c|$는 대수적 수이다(대수적 수 전체의 체의 (3)의 (ii)). $a \ne b$이므로 $\rho \ne 0$이다([[modulus-of-complex-number|복소수의 절댓값]]의 (1)). 대수적 수인 실수의 곱과, $0$이 아닌 것으로 나눈 몫은 대수적 수이다(대수적 수 전체의 체의 (1)). $\delta^2 = \pi \rho^2$이면 $\pi = \delta^2 / \rho^2$이고, $\delta = 2\pi\rho$이면 $\pi = \delta / (2\rho)$이므로 어느 경우에나 $\pi$가 대수적 수가 되어 모순이다.
:::

## 예시와 반례

:::example[반지름이 $1$인 원판과 반지름이 $\sqrt{2}$인 원판]
$a = 0$, $b = 1$이면 $|b - a| = 1$이고, 넓이가 $\pi$인 정사각형의 한 변 $\sqrt{\pi}$는 작도할 수 있는 두 점의 거리가 아닙니다. $a = 1$, $b = i$이면 [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (2)에 의해 $b \in \operatorname{Con}$이고 $|b - a| = \sqrt{2}$이고, 이때도 넓이가 $2\pi$인 정사각형의 한 변 $\sqrt{2\pi}$는 작도할 수 있는 두 점의 거리가 아닙니다. 반지름을 작도할 수 있는 다른 길이로 바꾸어도 문제가 풀리지 않습니다.
:::

:::example[$\pi$를 유리수로 바꾸면 작도할 수 있다]
$22/7$은 $\pi$에 가까운 유리수입니다. $\iota(22/7) \in \operatorname{Con}$이고([[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (2)), 작도할 수 있는 점의 제곱근의 (1)에 의해 $\iota(\sqrt{22/7}) \in \operatorname{Con}$입니다. $c = 0$, $d = \sqrt{22/7}$로 두면 $|d - c|^2 = 22/7$입니다. 원판의 넓이에 가까운 넓이를 갖는 정사각형은 작도할 수 있고, 정리가 부정하는 것은 넓이가 꼭 같은 정사각형입니다.
:::

:::counterexample[반지름이 작도할 수 있는 점에서 오지 않은 예]
실수 $\rho = 1/\sqrt{\pi}$를 반지름으로 하는 원판의 넓이는 $1$이고, 한 변의 길이가 $1 = |1 - 0|$인 정사각형의 넓이와 같습니다. $a = 0$, $b = \iota(\rho)$로 두면 $c = 0$, $d = 1$이 (2)의 등식을 만족합니다. (2)와 어긋나지 않는 까닭은 $b$가 $\operatorname{Con}$의 원소가 아니기 때문입니다. $b \in \operatorname{Con}$이면 $1/b^2 = \iota(\pi)$도 $\operatorname{Con}$의 원소가 되어 (1)과 어긋납니다.
:::

## 역사와 맥락

플루타르코스는 아낙사고라스가 감옥에서 이 문제에 매달렸다고 전합니다. 기원전 430년 무렵의 일입니다. 방첼은 1837년에 자와 컴퍼스로 작도하는 길이는 이차방정식을 거듭 풀어 얻을 수 있다는 것을 증명했고, 린데만이 1882년에 $\pi$의 초월성을 증명해 이 작도가 불가능하다는 것을 보였습니다.

## 확인 질문

:::check[(1)에서 $\pi$가 무리수라는 것만 알면 $\iota(\pi) \notin \operatorname{Con}$이라고 할 수 있는가?]
없습니다. $\sqrt{2}$처럼 무리수인데 작도할 수 있는 수가 있습니다. 작도할 수 없다고 하려면 $\pi$가 이차방정식을 거듭 풀어 얻는 수가 아니라는 것이 필요하고, 초월수라는 것이 그 까닭이 됩니다.
:::

:::check[원의 둘레와 길이가 같은 선분을 작도할 수 있다면 원적 문제도 풀 수 있는가?]
그렇습니다. 반지름이 $1$일 때 길이가 $2\pi$인 선분을 작도할 수 있다면 [[constructible-coordinates|작도할 수 있는 점과 그 좌표]]의 (2)에 의해 $\iota(2\pi) \in \operatorname{Con}$이고, $\operatorname{Con}$은 체이며 $0$ 이상인 실수의 제곱근에 닫혀 있으므로 $\iota(\sqrt{\pi}) \in \operatorname{Con}$입니다. 거꾸로 $\iota(\sqrt{\pi})$를 작도할 수 있다면 $\iota(2\pi)$도 작도할 수 있습니다. 실제로는 (1)에 의해 둘 다 작도할 수 없습니다.
:::
