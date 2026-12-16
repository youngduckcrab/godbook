---
title: 기본 작도
title_en: Basic Constructions
aliases: [정삼각형의 꼭짓점, 중점의 작도, 수직과 평행의 작도, midpoint construction, perpendicular and parallel constructions]
kind: theorem
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "작도할 수 있는 점 a, b, c 에서 −a, a 와 b 를 두 꼭짓점으로 하는 정삼각형의 나머지 꼭짓점, 중점 (a + b)/2, a ± b, 켤레 ā, ia 와 i, c + (b − a), c + i(b − a), ι(Re a), ι(Im a) 를 모두 작도할 수 있다."
requires: [real-number-arithmetic, square-root-exists, field, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, lines-and-circles-through-points, constructible-point]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Theorem 21.37 의 증명과 그 뒤 문단 (pp.271–272)"
    checked: original
    note: "출처 Theorem 21.37 의 증명(p.271)은 작도할 수 있는 실수 α, β 에 대하여 'It is quite obvious how to construct α + β and α − β' 라고만 적고, 곱은 닮은 삼각형의 그림 Figure 21.38 로 보이며, 몫은 같은 삼각형으로 하는 연습으로 남긴다('We will leave it as an exercise'). 그 뒤(p.272)는 'By Theorem 21.37, we can locate in the plane any point P = (p, q) that has rational coordinates p and q' 라고 적는데, 이 문장의 근거로는 Theorem 21.37 만 든다. 출처는 작도할 수 있는 수를 길이로 정의한다(p.271). 이 항목은 이런 작도를 복소수의 점으로 하나씩 진술하고, 각 점이 어느 두 직선이나 원의 교점인지를 밝혀 증명한다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, 정삼각형에 관한 문단 (p.78), Proposition 5.3.11 의 증명 (p.81), Digression 5.3.14 (p.82)"
    checked: original
    note: "출처(p.78)는 중심이 (0, 0) 이고 (1, 0) 을 지나는 원과 중심이 (1, 0) 이고 (0, 0) 을 지나는 원이 (1/2, ±√3/2) 에서 만난다고 적는다. Proposition 5.3.11 의 증명(p.81)은 'Construct an equilateral triangle with (0, 0) and (1, 0) as two of its vertices (which can be done by ruler and compass; Figure 5.3)' 이라고 적는다. 예시 '$\\{0, 1\\}$에서 시작하는 첫 몇 점' 의 ν₊, ν₋ 는 출처 p.78 의 (1/2, ±√3/2) 와 같은 점이다. 이 항목의 (2)는 이것을 아무 두 점 a ≠ b 로 진술한 것이다. 출처 Digression 5.3.14(p.82)는 Stewart 의 책을 들어 평면을 ℂ 로 보면 0 과 1 에서 작도할 수 있는 점 전체가 ℂ 의 부분체라고 적는다. 이 항목의 (1)과 (3)은 그 가운데 덧셈과 부호 바꾸기에 닫혀 있다는 부분이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 Judson 정리 21.43 의 오식 대조, 바로 작도할 수 있는 점의 셈과 ω₈ 의 차수, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
작도할 수 있는 점과 $\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이다. 켤레 $\overline{a}$는 [[complex-conjugate|켤레복소수]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 (3)의 것이고, $(a + b)/2$는 $(a + b)\,\iota(2)^{-1}$이다. 아래에서 $a, b, c \in \operatorname{Con}$이고
$$
\nu_{+} = \tfrac{1}{2} + \tfrac{\sqrt{3}}{2}\, i, \qquad \nu_{-} = \tfrac{1}{2} - \tfrac{\sqrt{3}}{2}\, i
$$
로 둔다.

1. (부호 바꾸기) $-a \in \operatorname{Con}$이다.
2. (정삼각형과 중점) $a \ne b$이면 $a + \nu_{+}(b - a)$와 $a + \nu_{-}(b - a)$는 $\operatorname{Con}$의 원소이다. $a = b$이든 아니든 $(a + b)/2 \in \operatorname{Con}$이다.
3. (합과 차) $a + b \in \operatorname{Con}$이고 $a - b \in \operatorname{Con}$이다.
4. (켤레) $\overline{a} \in \operatorname{Con}$이다.
5. ($i$를 곱하기) $ia \in \operatorname{Con}$이다. 특히 $i \in \operatorname{Con}$이다.
6. (평행과 수직) $c + (b - a) \in \operatorname{Con}$이고 $c + i(b - a) \in \operatorname{Con}$이다.
7. (실수부와 허수부) $\iota(\operatorname{Re} a) \in \operatorname{Con}$이고 $\iota(\operatorname{Im} a) \in \operatorname{Con}$이다.
:::

:::english
Constructible points and $\operatorname{Con}$ are as in "Constructible Points". The conjugate $\overline{a}$ is as in "Complex Conjugate", the convention of writing real numbers in place of complex numbers is (3) of "The Complex Field", and $(a + b)/2$ means $(a + b)\,\iota(2)^{-1}$. Below, $a, b, c \in \operatorname{Con}$ and $\nu_{\pm} = \tfrac{1}{2} \pm \tfrac{\sqrt{3}}{2}\, i$.

1. (Negation) $-a \in \operatorname{Con}$.
2. (Equilateral triangles and midpoints) If $a \ne b$, then $a + \nu_{+}(b - a)$ and $a + \nu_{-}(b - a)$ belong to $\operatorname{Con}$. Whether or not $a = b$, $(a + b)/2 \in \operatorname{Con}$.
3. (Sums and differences) $a + b \in \operatorname{Con}$ and $a - b \in \operatorname{Con}$.
4. (Conjugates) $\overline{a} \in \operatorname{Con}$.
5. (Multiplying by $i$) $ia \in \operatorname{Con}$. In particular $i \in \operatorname{Con}$.
6. (Parallels and perpendiculars) $c + (b - a) \in \operatorname{Con}$ and $c + i(b - a) \in \operatorname{Con}$.
7. (Real and imaginary parts) $\iota(\operatorname{Re} a) \in \operatorname{Con}$ and $\iota(\operatorname{Im} a) \in \operatorname{Con}$.
:::

## 직관

자와 컴퍼스로 하는 익숙한 작도를 복소수의 말로 옮긴 것입니다. (2)의 두 점은 $a$, $b$를 두 꼭짓점으로 하는 정삼각형의 나머지 꼭짓점이고, 중심이 $a$이고 $b$를 지나는 원과 중심이 $b$이고 $a$를 지나는 원의 두 교점입니다. 그 두 꼭짓점을 잇는 직선은 선분의 수직이등분선이고, 이것이 $a$, $b$를 지나는 직선과 만나는 곳이 중점입니다.

나머지는 이것들을 이어 붙입니다. $m = (a + b)/2 \ne 0$이면 $0$과 $m$을 지나는 직선이 중심이 $m$이고 $0$을 지나는 원과 다시 만나는 점이 $2m = a + b$이고, $c + (b - a)$는 평행사변형의 넷째 꼭짓점입니다. $ia$는 $a$를 원점 둘레로 직각만큼 돌린 점이고, $c + i(b - a)$는 $c$에서 $b - a$에 수직인 방향으로 같은 길이만큼 간 점입니다. 켤레 $\overline{a}$는 실수축에 대한 거울상인데, 실수축 위의 두 점 $0$, $1$을 중심으로 하고 $a$를 지나는 두 원이 $a$와 $\overline{a}$에서 만난다는 것으로 얻습니다.

각 단계에서 쓰는 두 직선이나 원이 서로 다르다는 것과, 두 점이 같아 직선이나 원을 그을 수 없는 경우를 따로 다루는 것이 증명의 대부분입니다.

## 증명

:::idea
점마다 그 점을 원소로 갖는 서로 다른 두 직선이나 원을 찾는다. 그 직선과 원을 긋는 점이 이미 $\operatorname{Con}$에 있으면 [[constructible-point|작도할 수 있는 점]]의 (4)의 (iii)에 의해 그 점도 $\operatorname{Con}$에 있다. 직선 위에 있는 것은 $z = p + \iota(t)(q - p)$인 실수 $t$를 보이고, 원 위에 있는 것은 절댓값을 계산한다.
:::

:::proof
아래에서 "$z$는 $\{p, q, s, u\}$에서 바로 작도할 수 있다"를 보이면, $p, q, s, u \in \operatorname{Con}$일 때 [[constructible-point|작도할 수 있는 점]]의 (4)의 (iii)에 의해 $z \in \operatorname{Con}$이다(네 점 가운데 같은 것이 있어도 된다). 직선과 원은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 것이고, 그 (4)에 의해 직선과 원은 서로 다르며, 그 (5)에 의해 중심이 다른 두 원은 서로 다르다.

$|\nu_{+}| = |\nu_{-}| = 1$이고 $|\nu_{+} - 1| = |\nu_{-} - 1| = 1$이다. 실제로 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $|\nu_{\pm}|^2 = 1/4 + 3/4 = 1$이고, $\nu_{\pm} - 1 = -1/2 \pm (\sqrt{3}/2) i$이므로 $|\nu_{\pm} - 1|^2 = 1/4 + 3/4 = 1$이다. 절댓값은 $0$ 이상이므로 [[square-root-exists|제곱근의 존재]]의 (1)의 유일성에 의해 그 값은 $1$이다.

**1.** $a = 0$이면 $-a = 0 \in \operatorname{Con}$이다. $a \ne 0$이면 $0$, $a$를 지나는 직선과 중심이 $0$이고 $a$를 지나는 원을 생각한다. $-a = 0 + \iota(-1)(a - 0)$이므로 $-a$는 직선 위에 있고, 절댓값의 (2)에 의해 $|-a - 0| = |a| = |a - 0|$이므로 원 위에 있다. 따라서 $-a$는 $\{0, a\}$에서 바로 작도할 수 있고, $0 \in \operatorname{Con}$(작도할 수 있는 점의 (4)의 (i))이므로 $-a \in \operatorname{Con}$이다.

**2.** $a \ne b$라 하고 $p_{\pm} = a + \nu_{\pm}(b - a)$로 둔다. 절댓값의 (3)에 의해
$$
\begin{aligned}
|p_{\pm} - a| &= |\nu_{\pm}|\,|b - a| = |b - a|, \\
|p_{\pm} - b| &= |\nu_{\pm} - 1|\,|b - a| = |a - b|
\end{aligned}
$$
이므로(둘째 식에서 $p_{\pm} - b = (\nu_{\pm} - 1)(b - a)$이고, 절댓값의 (2)에 의해 $|b - a| = |a - b|$이다) $p_{\pm}$는 중심이 $a$이고 $b$를 지나는 원과 중심이 $b$이고 $a$를 지나는 원 위에 있다. 두 원은 중심이 달라 서로 다르므로, $p_{+}$와 $p_{-}$는 $\{a, b\}$에서 바로 작도할 수 있고 $\operatorname{Con}$의 원소이다.

중점을 보인다. $a = b$이면 $(a + b)/2 = \iota(2) a\, \iota(2)^{-1} = a \in \operatorname{Con}$이다. $a \ne b$라 하고 $m = (a + b)/2$로 두면 $m = a + \iota(1/2)(b - a)$이므로 $m$은 $a$, $b$를 지나는 직선 위에 있다. 또 $p_{-} - p_{+} = (\nu_{-} - \nu_{+})(b - a) = -\sqrt{3}\, i\, (b - a)$이고 $\sqrt{3} \ne 0$, $b - a \ne 0$이므로 $p_{+} \ne p_{-}$이며,
$$
\begin{aligned}
m - p_{+} &= \bigl(\tfrac{1}{2} - \nu_{+}\bigr)(b - a) \\
&= -\tfrac{\sqrt{3}}{2}\, i\, (b - a) \\
&= \iota\bigl(\tfrac{1}{2}\bigr)(p_{-} - p_{+})
\end{aligned}
$$
이므로 $m$은 $p_{+}$, $p_{-}$를 지나는 직선 위에 있다. 두 직선이 서로 다름을 보이려고 $p_{+}$가 $a$, $b$를 지나는 직선 위에 있다고 하자. 그러면 $p_{+} = a + \iota(t)(b - a)$인 실수 $t$가 있고, $b - a \ne 0$이므로 $\nu_{+} = \iota(t)$이다. 그러나 $\operatorname{Im} \nu_{+} = \sqrt{3}/2 \ne 0$이고 $\operatorname{Im} \iota(t) = 0$이므로([[complex-field|복소수체]]의 (2)의 (ii)) 이것은 모순이다. 따라서 $p_{+}$는 둘째 직선 위에 있고 첫째 직선 위에 없으므로 두 직선은 서로 다르다. $m$은 $\{a, b, p_{+}, p_{-}\}$에서 바로 작도할 수 있고, $m \in \operatorname{Con}$이다.

**3.** (2)에 의해 $m = (a + b)/2 \in \operatorname{Con}$이다. $m = 0$이면 $a + b = \iota(2) m = 0 \in \operatorname{Con}$이다. $m \ne 0$이면 $0$, $m$을 지나는 직선과 중심이 $m$이고 $0$을 지나는 원을 생각한다. $a + b = \iota(2) m = 0 + \iota(2)(m - 0)$이므로 $a + b$는 직선 위에 있고, $|(a + b) - m| = |m| = |0 - m|$이므로 원 위에 있다. 따라서 $a + b$는 $\{0, m\}$에서 바로 작도할 수 있고 $a + b \in \operatorname{Con}$이다. (1)에 의해 $-b \in \operatorname{Con}$이므로, 방금 보인 것을 $a$와 $-b$에 쓰면 $a - b = a + (-b) \in \operatorname{Con}$이다.

**4.** $a$가 실수인 복소수이면 켤레복소수의 (4)에 의해 $\overline{a} = a \in \operatorname{Con}$이다. 그렇지 않으면 $a \ne 0$이고 $a \ne 1$이다($0$과 $1$은 실수인 복소수이다). 중심이 $0$이고 $a$를 지나는 원과 중심이 $1$이고 $a$를 지나는 원은 중심이 달라 서로 다르다. 켤레복소수의 (2)와 절댓값의 (2)에 의해 $|\overline{a} - 0| = |a - 0|$이고 $|\overline{a} - 1| = |\overline{a - 1}| = |a - 1|$이므로 $\overline{a}$는 두 원 위에 있다. 따라서 $\overline{a}$는 $\{0, 1, a\}$에서 바로 작도할 수 있고, $0, 1 \in \operatorname{Con}$이므로 $\overline{a} \in \operatorname{Con}$이다.

**5.** $a = 0$이면 $ia = 0 \in \operatorname{Con}$이다. $a \ne 0$이라 하자. (1)에 의해 $-a \in \operatorname{Con}$이고 $-a \ne a$이므로, (2)를 두 점 $-a$, $a$에 쓰면
$$
\begin{aligned}
q &= -a + \nu_{+}\bigl(a - (-a)\bigr) \\
&= (-1 + 2\nu_{+})\, a = \sqrt{3}\, i\, a
\end{aligned}
$$
는 $\operatorname{Con}$의 원소이다. $q \ne 0$이다. $0$, $q$를 지나는 직선과 중심이 $0$이고 $a$를 지나는 원을 생각한다. $ia = 0 + \iota(1/\sqrt{3})(q - 0)$이므로 $ia$는 직선 위에 있고, $|ia - 0| = |i|\,|a| = |a - 0|$이므로 원 위에 있다. 따라서 $ia$는 $\{0, q, a\}$에서 바로 작도할 수 있고 $ia \in \operatorname{Con}$이다. $a = 1$로 두면 $i \in \operatorname{Con}$이다.

**6.** (3)에 의해 $b - a \in \operatorname{Con}$이고, 다시 (3)에 의해 $c + (b - a) \in \operatorname{Con}$이다. (5)에 의해 $i(b - a) \in \operatorname{Con}$이고, (3)에 의해 $c + i(b - a) \in \operatorname{Con}$이다.

**7.** (4)에 의해 $\overline{a} \in \operatorname{Con}$이고, 켤레복소수의 (3)에 의해 $\iota(\operatorname{Re} a) = (a + \overline{a})/2$이므로 (2)에 의해 $\iota(\operatorname{Re} a) \in \operatorname{Con}$이다. (1)에 의해 $-\overline{a} \in \operatorname{Con}$이고, 켤레복소수의 (3)에 의해 $(\operatorname{Im} a) i = (a - \overline{a})/2 = (a + (-\overline{a}))/2$이므로 (2)에 의해 $w = \iota(\operatorname{Im} a)\, i \in \operatorname{Con}$이다. (5)에 의해 $iw = \iota(\operatorname{Im} a)\, i^2 = -\iota(\operatorname{Im} a) \in \operatorname{Con}$이고, (1)에 의해 $\iota(\operatorname{Im} a) \in \operatorname{Con}$이다.
:::

## 예시

:::example[$\{0, 1\}$에서 시작하는 첫 몇 점]
$a = 0$, $b = 1$에 (2)를 쓰면 $\nu_{+}$, $\nu_{-}$와 중점 $1/2$이 $\operatorname{Con}$의 원소입니다. $\nu_{\pm}$는 중심이 $0$이고 $1$을 지나는 원과 중심이 $1$이고 $0$을 지나는 원의 두 교점이고, $0$, $1$, $\nu_{+}$는 세 변의 길이가 모두 $1$인 정삼각형의 꼭짓점입니다. (3)을 거듭 쓰면 $2 = 1 + 1$, $3 = 2 + 1$, $-1 = 0 - 1$이 $\operatorname{Con}$의 원소이고, (5)에 의해 $i$, (3)에 의해 $1 + i$가 $\operatorname{Con}$의 원소입니다.
:::

## 확인 질문

:::check[(2)의 두 정삼각형 꼭짓점 $p_{+}$, $p_{-}$는 $a$, $b$를 지나는 직선에 대해 어떤 관계인가?]
$p_{-} - a = \nu_{-}(b - a)$이고 $\nu_{-} = \overline{\nu_{+}}$입니다. $a = 0$, $b = 1$이면 $p_{-} = \overline{p_{+}}$로 실수축에 대한 거울상입니다. 일반적으로도 $p_{+}$, $p_{-}$를 지나는 직선이 $a$, $b$를 지나는 직선과 중점 $m$에서 만나고, 증명에서 본 것처럼 $m - p_{+} = \iota(1/2)(p_{-} - p_{+})$이므로 $m$은 $p_{+}$와 $p_{-}$의 중점이기도 합니다.
:::

:::check[(1)에서 $a = 0$인 경우를 따로 다룬 까닭은 무엇인가?]
$a = 0$이면 $0$, $a$가 같은 점이라 $0$, $a$를 지나는 직선과 중심이 $0$이고 $a$를 지나는 원을 그을 수 없습니다. 직선과 원은 서로 다른 두 점으로만 정해지기 때문입니다. 이 경우에는 $-a = 0$이 이미 $\operatorname{Con}$에 있습니다.
:::

:::check[$a = 2$이면 (4)의 증명에 나오는 두 원은 어디서 만나는가?]
$2$ 한 점에서만 만납니다. 공통점 $z$는 $z\overline{z} = 4$와 $(z - 1)(\overline{z} - 1) = 1$을 만족하므로([[modulus-of-complex-number|복소수의 절댓값]]의 (2)) 둘째 식을 전개해 첫째 식을 넣으면 $4 - z - \overline{z} + 1 = 1$, 곧 $z + \overline{z} = 4$이고, [[complex-conjugate|켤레복소수]]의 (3)에 의해 $\operatorname{Re} z = 2$입니다. 절댓값의 (1)에 의해 $4 = |z|^2 = 4 + (\operatorname{Im} z)^2$이므로 $\operatorname{Im} z = 0$이고 $z = 2$입니다. 이 경우 $\overline{a} = a$이므로 두 원의 교점에서 새 점이 생기지 않고, 증명은 실수인 $a$를 따로 다룹니다.
:::
