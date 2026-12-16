---
title: 작도할 수 있는 점과 그 좌표
title_en: Constructible Points and Their Coordinates
aliases: [작도할 수 있는 점의 좌표, 컴퍼스로 길이 옮기기, coordinates of constructible points, transferring lengths with a compass]
kind: theorem
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "복소수 z 가 작도할 수 있는 점인 것은 정확히 실수부와 허수부를 ι 로 옮긴 두 점이 작도할 수 있는 점일 때이다. 작도할 수 있는 두 점 a, b 의 거리 |b − a| 는 실수축 위의 점 ι(|b − a|) 로 옮길 수 있고, 실수 x 에서 ι(x), ι(−x), ι(|x|), ι(x)i 가운데 하나가 작도할 수 있는 점이면 넷 모두 그렇다."
requires: [real-number-arithmetic, absolute-value, square-root-exists, power-of-a-real-number, nth-root, complex-number, complex-field, modulus-of-complex-number, quadratic-tower-examples, lines-and-circles-through-points, constructible-point, constructible-points-lie-in-quadratic-towers, basic-constructions]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, straightedge 에 관한 문단 (p.270), Constructible Numbers 문단의 정의 (p.271), Lemma 21.41 앞의 문장 (p.272)"
    checked: original
    note: "출처(p.271)는 실수 α 가 작도할 수 있는 수인 것을 '단위 길이의 선분에서 길이 |α| 인 선분을 자와 컴퍼스로 유한 번에 작도할 수 있다' 로 정의하고, 출처 p.270 은 'a straightedge is not a ruler. We cannot measure arbitrary lengths with a straightedge' 라고 적는다. 출처는 수를 길이로, 이 사이트는 0 과 1 에서 작도할 수 있는 복소수(점)로 다룬다. 이 항목의 (2)와 (3)은 '길이 |x| 를 작도한다' 를 '실수축 위의 점 ι(|x|) 를 작도한다' 로 옮겨 그것이 점 ι(x) 를 작도하는 것과 같은 조건임을 보인다. 출처 p.272 는 'By Theorem 21.37, we can locate in the plane any point P = (p, q) that has rational coordinates p and q' 라고 적고, 좌표가 작도할 수 있는 수인 점을 작도하는 방법은 따로 보이지 않는다. 이 항목의 (1)이 그 사실을 이 사이트의 정의로 진술하고 증명한다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, 세 문제의 진술 (p.76), Proposition 5.3.9 (p.80), Digression 5.3.14 (p.82)"
    checked: original
    note: "출처 p.76 은 배적과 원적 문제를 'given two points distance L apart, construct two points distance ∛2 L apart' 처럼 두 점의 거리로 적는다. 출처는 평면을 ℝ² 로 두고 Proposition 5.3.9(p.80)에서 작도할 수 있는 점 (x, y) 의 좌표 x, y 를 따로 다룬다. Digression 5.3.14(p.82)는 Stewart 의 방법으로 평면을 ℂ 로 볼 수 있다고 알린다. 이 항목의 (1)은 ℂ 의 점 z 와 두 좌표의 점 ι(Re z), ι(Im z) 의 작도 가능성이 같다는 진술이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Judson 정리 21.43·Lemma 21.39 와 연습문제 겹침 대조, 제곱근 작도의 원과 예의 수치 다시 계산, x = 0 경계). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
작도할 수 있는 점과 $\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이다. $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number|복소수]]의 것이고, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다. 복소수의 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], 실수의 절댓값 $|x|$는 [[absolute-value|절댓값]]의 것이다.

1. (좌표) 복소수 $z$에 대하여 $z \in \operatorname{Con}$인 것은 정확히 $\iota(\operatorname{Re} z) \in \operatorname{Con}$이고 $\iota(\operatorname{Im} z) \in \operatorname{Con}$일 때이다.
2. (길이 옮기기) $a, b \in \operatorname{Con}$이면 $\iota(|b - a|) \in \operatorname{Con}$이다. 특히 $z \in \operatorname{Con}$이면 $\iota(|z|) \in \operatorname{Con}$이다.
3. (실수인 점과 허수축 위의 점) 실수 $x$에 대하여 다음 넷은 서로 같은 조건이다: $\iota(x) \in \operatorname{Con}$이다, $\iota(-x) \in \operatorname{Con}$이다, $\iota(|x|) \in \operatorname{Con}$이다, $\iota(x)\, i \in \operatorname{Con}$이다.
:::

:::english
Constructible points and $\operatorname{Con}$ are as in "Constructible Points". $\operatorname{Re}$, $\operatorname{Im}$ and $i$ are as in "Complex Numbers", and the map $\iota$ and the convention of writing real numbers in place of complex numbers are as in "The Complex Field". The modulus $|z|$ of a complex number is as in "Modulus of a Complex Number", and the absolute value $|x|$ of a real number is as in "Absolute Value".

1. (Coordinates) A complex number $z$ satisfies $z \in \operatorname{Con}$ exactly when $\iota(\operatorname{Re} z) \in \operatorname{Con}$ and $\iota(\operatorname{Im} z) \in \operatorname{Con}$.
2. (Transferring lengths) If $a, b \in \operatorname{Con}$, then $\iota(|b - a|) \in \operatorname{Con}$. In particular, if $z \in \operatorname{Con}$, then $\iota(|z|) \in \operatorname{Con}$.
3. (Real points and points on the imaginary axis) For a real number $x$, the following four conditions are equivalent: $\iota(x) \in \operatorname{Con}$, $\iota(-x) \in \operatorname{Con}$, $\iota(|x|) \in \operatorname{Con}$, and $\iota(x)\, i \in \operatorname{Con}$.
:::

## 직관

종이 위에 좌표축을 그려 두면, 한 점에서 두 축에 수선을 내려 그 발을 얻을 수 있고 거꾸로 두 축 위의 발에서 수선을 세워 그 점을 되찾을 수 있습니다. (1)은 이것을 작도의 말로 한 것입니다. 점 $z$를 작도할 수 있는 것과, 실수축 위의 점 $\iota(\operatorname{Re} z)$와 $\iota(\operatorname{Im} z)$를 작도할 수 있는 것은 같은 일입니다. 허수부를 허수축이 아니라 실수축 위의 점으로 적는 것은 뒤에서 실수의 계산으로 돌리기 위해서입니다.

(2)는 컴퍼스로 길이를 옮기는 일입니다. 자에는 눈금이 없지만, 중심이 $0$이고 $b - a$를 지나는 원을 그리면 그 원이 실수축과 만나는 점이 $\iota(|b - a|)$입니다. 그래서 작도할 수 있는 두 점 사이의 거리는 실수축 위의 점으로 늘 옮길 수 있습니다.

(3)은 실수인 점의 부호와 자리를 바꾸는 것이 작도 가능성을 바꾸지 않는다는 것입니다. 수를 선분의 길이로 다루는 책은 길이 $|x|$를 작도할 수 있을 때 $x$를 작도할 수 있는 수라 하는데, (3)에 의해 그것은 이 사이트에서 $\iota(x) \in \operatorname{Con}$인 것과 같은 조건입니다.

## 증명

:::idea
(1)과 (3)은 [[basic-constructions|기본 작도]]의 부호 바꾸기, 합, $i$ 곱하기, 실수부와 허수부를 이어 붙인 것이다. (2)는 $0$, $1$을 지나는 직선과 중심이 $0$이고 $b - a$를 지나는 원이 $\iota(|b - a|)$에서 만난다는 것을 확인한다.
:::

:::hint
(1)의 거꾸로 방향은 $z = \operatorname{Re} z + (\operatorname{Im} z)\, i$로 쓰면 합 하나와 $i$ 곱하기 하나이다.
:::

:::hint
(2)에서 $a = b$이면 원을 그을 수 없다. 이 경우를 따로 다룬다.
:::

:::proof
직선과 원은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 것이고, 그 (4)에 의해 직선과 원은 서로 다르다. 아래에서 "기본 작도의 (n)"은 [[basic-constructions|기본 작도]]의 (n)이다.

**1.** $z \in \operatorname{Con}$이면 기본 작도의 (7)에 의해 $\iota(\operatorname{Re} z) \in \operatorname{Con}$이고 $\iota(\operatorname{Im} z) \in \operatorname{Con}$이다. 거꾸로 두 점이 $\operatorname{Con}$의 원소라 하자. 기본 작도의 (5)에 의해 $i\,\iota(\operatorname{Im} z) \in \operatorname{Con}$이고, [[complex-field|복소수체]]의 (1)에 의해 $\mathbb{C}$는 체이므로 이것은 $\iota(\operatorname{Im} z)\, i$와 같다. 기본 작도의 (3)에 의해 $\iota(\operatorname{Re} z) + \iota(\operatorname{Im} z)\, i \in \operatorname{Con}$이고, 복소수체의 (4)에 의해 이것은 $z$이다.

**2.** $a = b$이면 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $|b - a| = |0| = 0$이고, $\iota(0) = 0$(복소수체의 (2)의 (i))은 [[constructible-point|작도할 수 있는 점]]의 (4)의 (i)에 의해 $\operatorname{Con}$의 원소이다.

$a \ne b$라 하고 $z = b - a$로 두자. 기본 작도의 (3)에 의해 $z \in \operatorname{Con}$이고 $z \ne 0$이다. $c = \iota(|z|)$로 두고, $0$, $1$을 지나는 직선을 $\ell$, 중심이 $0$이고 $z$를 지나는 원을 $\mathcal{O}$라 하자. $c = 0 + \iota(|z|)(1 - 0)$이므로 $c$는 $\ell$ 위에 있다. 복소수의 절댓값의 (5)에 의해 $|c - 0| = |\iota(|z|)|$는 실수 $|z|$의 [[absolute-value|절댓값]]이고, 복소수의 절댓값의 (1)에 의해 $0 \le |z|$이므로 실수의 절댓값의 (1)에 의해 그 값은 $|z|$이다. 곧 $|c - 0| = |z - 0|$이고, $c$는 $\mathcal{O}$ 위에 있다. $\ell$과 $\mathcal{O}$는 각각 $\{0, 1, z\}$로 그은 직선과 원이고 서로 다르므로, $c$는 $\{0, 1, z\}$에서 바로 작도할 수 있는 점이다. $0, 1, z \in \operatorname{Con}$이므로 작도할 수 있는 점의 (4)의 (iii)에 의해 $c \in \operatorname{Con}$이다. 곧 $\iota(|b - a|) \in \operatorname{Con}$이다.

$z \in \operatorname{Con}$이면 $0 \in \operatorname{Con}$이고 $z - 0 = z$이므로, 방금 보인 것을 $a = 0$, $b = z$에 쓰면 $\iota(|z|) \in \operatorname{Con}$이다.

**3.** 네 조건을 차례로 (가) $\iota(x) \in \operatorname{Con}$, (나) $\iota(-x) \in \operatorname{Con}$, (다) $\iota(|x|) \in \operatorname{Con}$, (라) $\iota(x)\, i \in \operatorname{Con}$이라 하자. 복소수체의 (2)의 (i)에 의해 모든 실수 $y$에서 $\iota(-y) = -\iota(y)$이다.

(가)와 (나): $\iota(-x) = -\iota(x)$이고 $\iota(x) = -\iota(-x)$이므로, 기본 작도의 (1)에 의해 한쪽이 $\operatorname{Con}$의 원소이면 다른 쪽도 그렇다.

(가)에서 (다): $0 \in \operatorname{Con}$이므로 (2)를 $a = 0$, $b = \iota(x)$에 쓰면 $\iota(|\iota(x)|) \in \operatorname{Con}$이고, 복소수의 절댓값의 (5)에 의해 $|\iota(x)| = |x|$이다.

(다)에서 (가): 실수의 절댓값의 정의에 의해 $|x| = x$이거나 $|x| = -x$이다. 앞의 경우 $\iota(x) = \iota(|x|) \in \operatorname{Con}$이다. 뒤의 경우 $x = -|x|$이므로 $\iota(x) = -\iota(|x|)$이고, 기본 작도의 (1)에 의해 $\operatorname{Con}$의 원소이다.

(가)에서 (라): 기본 작도의 (5)에 의해 $i\,\iota(x) = \iota(x)\, i \in \operatorname{Con}$이다.

(라)에서 (가): 기본 작도의 (5)를 $\iota(x)\, i$에 쓰면 $i\,(\iota(x)\, i) = \iota(x)\, i^2 \in \operatorname{Con}$이고, 복소수체의 (5)에 의해 $i^2 = -1$이므로 이것은 $-\iota(x)$이다. 기본 작도의 (1)에 의해 $\iota(x) = -(-\iota(x)) \in \operatorname{Con}$이다.

따라서 (가), (나), (다)는 서로 같은 조건이고 (가)와 (라)도 같은 조건이므로, 네 조건은 서로 같다.
:::

## 예시와 반례

:::example[$2 + i$에서 얻는 $\sqrt{5}$]
$1 \in \operatorname{Con}$이므로 [[basic-constructions|기본 작도]]의 (3)에 의해 $2 = 1 + 1 \in \operatorname{Con}$이고, 기본 작도의 (5)에 의해 $i \in \operatorname{Con}$이며, 다시 (3)에 의해 $2 + i \in \operatorname{Con}$입니다. [[modulus-of-complex-number|복소수의 절댓값]]의 정의에 의해 $|2 + i| = \sqrt{2^2 + 1^2} = \sqrt{5}$이므로, (2)에 의해 $\iota(\sqrt{5}) \in \operatorname{Con}$입니다. 이 점은 $0$, $1$을 지나는 직선과 중심이 $0$이고 $2 + i$를 지나는 원의 교점입니다. (3)에 의해 $-\iota(\sqrt{5})$와 $\iota(\sqrt{5})\, i$도 $\operatorname{Con}$의 원소이고, (1)에 의해 $\sqrt{5} + \sqrt{5}\, i$도 $\operatorname{Con}$의 원소입니다.
:::

:::counterexample[절댓값이 $2$인 작도할 수 없는 점]
$c = \sqrt[3]{2}$를 [[nth-root|n제곱근]]의 실수라 합시다. $0 \le c$이고, $2 < 8 = 2^3$이므로 n제곱근의 (5)의 (ii)에 의해 $c < 2$입니다. [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (ii)에 의해 $c^2 < 2^2 = 4$이므로 $0 < 4 - c^2$입니다. $t = \sqrt{4 - c^2}$로 두고 $z = c + t\, i$라 하면, [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $t^2 = 4 - c^2$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 정의에 의해 $|z| = \sqrt{c^2 + (4 - c^2)} = \sqrt{4} = 2$입니다($2 \cdot 2 = 4$이고 $0 \le 2$이므로 제곱근의 존재의 (1)의 유일성에 의해 $\sqrt{4} = 2$). [[basic-constructions|기본 작도]]의 (3)에 의해 $\iota(|z|) = 1 + 1 \in \operatorname{Con}$입니다.

그러나 $z \notin \operatorname{Con}$입니다. $w = \iota(c)$는 [[complex-field|복소수체]]의 (2)에 의해 $w^3 = \iota(c^3) = \iota(2)$를 만족하므로, [[quadratic-tower-examples|이차 탑의 예]]의 (4)에 의해 $\iota(\mathbb{Q})$ 위의 어떤 이차 탑 안에도 없고, [[constructible-points-lie-in-quadratic-towers|작도할 수 있는 점은 이차 탑 안에 있다]]의 (3)에 의해 $\iota(c) \notin \operatorname{Con}$입니다. $\operatorname{Re} z = c$이므로 (1)에 의해 $z \notin \operatorname{Con}$입니다. 곧 (2)의 "특히"는 거꾸로 읽을 수 없습니다. $\iota(|z|) \in \operatorname{Con}$이어도 $z \in \operatorname{Con}$이 아닐 수 있습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 $\ell$과 $\mathcal{O}$가 만나는 점은 $c$ 말고 무엇이 있는가?]
$-c = \iota(-|z|)$입니다. $-c = 0 + \iota(-|z|)(1 - 0)$이므로 $\ell$ 위에 있고, [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $|-c| = |c| = |z|$이므로 $\mathcal{O}$ 위에 있습니다. $\ell$ 위의 점은 실수인 복소수 $\iota(t)$이고, 그것이 $\mathcal{O}$ 위에 있으면 복소수의 절댓값의 (5)에 의해 $|t| = |z|$이므로 $t = |z|$이거나 $t = -|z|$입니다. 따라서 교점은 $c$와 $-c$ 둘이고, $z \ne 0$이므로 서로 다릅니다. $-c$도 (3)에 의해 $\operatorname{Con}$의 원소입니다.
:::

:::check[$z \in \operatorname{Con}$이면 $\iota(\operatorname{Re} z + \operatorname{Im} z)$는 $\operatorname{Con}$의 원소인가?]
그렇습니다. (1)에 의해 $\iota(\operatorname{Re} z)$와 $\iota(\operatorname{Im} z)$가 $\operatorname{Con}$의 원소이고, [[basic-constructions|기본 작도]]의 (3)에 의해 그 합 $\iota(\operatorname{Re} z) + \iota(\operatorname{Im} z)$도 $\operatorname{Con}$의 원소입니다. [[complex-field|복소수체]]의 (2)에 의해 이 합은 $\iota(\operatorname{Re} z + \operatorname{Im} z)$입니다.
:::
