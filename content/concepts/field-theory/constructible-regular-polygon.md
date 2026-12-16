---
title: 작도할 수 있는 정다각형
title_en: Constructible Regular Polygons
aliases: [정 n각형의 작도, 정다각형을 작도할 수 있다, constructible regular polygon, regular n-gon]
kind: definition
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "3 이상인 자연수 n 에 대해 ω_n = exp(2πi/n) 이 작도할 수 있는 점일 때 정 n각형을 작도할 수 있다고 한다. 이것은 각 2π/n 이나 cos(2π/n) 을 작도할 수 있는 것, 1 의 n제곱근이 모두 작도할 수 있는 점인 것, 작도할 수 있는 두 점 a ≠ b 에서 a 를 중심으로 b 를 한 꼭짓점으로 하는 정 n각형의 꼭짓점을 모두 작도할 수 있는 것과 같다."
requires: [constructible-point, constructible-numbers-form-a-field, complex-field, complex-exponential-function, cosine-and-sine, definition-of-pi, roots-of-unity, constructible-angles, construction-problems-examples, divisibility]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Digression 5.3.14 다음의 정다각형 문단 (p.82); Proposition 5.3.11 과 그 증명 (p.81)"
    checked: original
    note: "출처(p.82)는 'for which integers n is the regular n-sided polygon constructible, starting from just a pair of points in the plane?' 라고 묻고, 소수 p 의 경우에 'Consider the regular p-sided polygon inscribed in the unit circle in C, with one of its vertices at 1. Then another vertex is at e^{2πi/p}' 라고 적는다. 이 항목의 정의는 그 꼭짓점 e^{2πi/n} = ω_n 이 작도할 수 있는 점인 것을 '정 n각형을 작도할 수 있다'로 삼고, (2)에서 작도할 수 있는 아무 두 점에서 시작해도 같음을 보인다. 출처 Proposition 5.3.11(p.81)의 증명은 (0, 0) 과 (1, 0) 을 두 꼭짓점으로 하는 정삼각형을 자와 컴퍼스로 작도할 수 있다고 하고(Figure 5.3), deg_Q(cos(π/9)) = 3 이라는 것으로 그 각을 삼등분할 수 없다고 보인다. 앞의 것은 (4)의 정삼각형과 같은 대상이고, 뒤의 것은 확인 질문 '정 $18$각형을 작도할 수 있는가?'와 같은 대상이다(cos(2π/18) = cos(π/9) 이고, (1)의 (iii)에 의해 정 18각형의 작도는 이 코사인의 작도와 같다)."
  - ref: judson-abstract-algebra
    loc: "5.2절 Dihedral Groups (p.65); 21.5 Exercises 6 (p.276); 21.3절 Geometric Constructions, Trisecting an Angle (p.274)"
    checked: original
    note: "5.2절(p.65)은 'regular n-sided polygon or n-gon' 을 n = 3, 4, … 에서 쓴다. 이 항목도 n ≥ 3 에서만 정의한다. 반례 '정 $9$각형'과 확인 질문 '정 $18$각형을 작도할 수 있는가?'는 21.5 Exercises 6(p.276)의 앞부분 'Show that the regular 9-gon is not constructible with a straightedge and compass' 와 같은 대상이다. 21.3절 Trisecting an Angle(p.274)은 cos 20° 가 기약 삼차식 8x³ − 6x − 1 의 근이어서 20° 각을 작도할 수 없다고 보인다. 확인 질문 '정 $18$각형을 작도할 수 있는가?'는 (1)의 (ii)에 의해 각 2π/18 (곧 20°)을 작도하는 것과 같으므로 같은 대상을 다룬다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Judson 역사 노트 대조, φ 판정의 n = 1, 2, 4 경계와 3 ≤ n ≤ 20 의 표 다시 셈, 부분군 근거의 번호). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이고, "각 $\theta$를 작도할 수 있다"는 [[constructible-angles|작도할 수 있는 각]]의 것이다. 함수 $\iota$는 [[complex-field|복소수체]], 코사인 $\cos$는 [[cosine-and-sine|코사인과 사인]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이고, $\mu_n$과 $\omega_n = \exp(2\pi i / n)$, 정수 $k$에 대한 거듭제곱 $\omega_n^k$는 [[roots-of-unity|1 의 n제곱근]]의 것이다. 나누어떨어짐 $m \mid n$은 [[divisibility|나누어떨어짐]]의 것이다.

**작도할 수 있는 정다각형.** $n$이 $3$ 이상인 자연수일 때, $\omega_n \in \operatorname{Con}$이면 **정 $n$각형을 작도할 수 있다**(the regular $n$-gon is constructible)고 한다. 정 $n$각형 자체를 평면의 도형으로 따로 정의하지는 않는다. $n = 1$, $2$에는 이 말을 쓰지 않는다.

다음이 성립한다. 아래에서 $n$은 $3$ 이상인 자연수이다.

1. (같은 조건) 다음 네 조건은 서로 같다.
   - (i) 정 $n$각형을 작도할 수 있다.
   - (ii) 각 $2\pi / n$을 작도할 수 있다.
   - (iii) $\iota(\cos(2\pi / n)) \in \operatorname{Con}$이다.
   - (iv) $\mu_n \subseteq \operatorname{Con}$이다.
2. (중심과 한 꼭짓점) $a, b \in \operatorname{Con}$이고 $a \ne b$라 하자. 정 $n$각형을 작도할 수 있는 것은 정확히 $a + \omega_n(b - a) \in \operatorname{Con}$일 때이다. 이때 모든 정수 $k$에서 $a + \omega_n^k(b - a) \in \operatorname{Con}$이다.
3. ($n$과 $2n$, 약수)
   - (i) 정 $n$각형을 작도할 수 있는 것은 정확히 정 $2n$각형을 작도할 수 있을 때이다.
   - (ii) $m$이 $3$ 이상인 자연수이고 $m \mid n$이며 정 $n$각형을 작도할 수 있으면, 정 $m$각형을 작도할 수 있다.
4. (작은 $n$) 정삼각형(정 $3$각형), 정사각형(정 $4$각형), 정 $6$각형, 정 $8$각형을 작도할 수 있다.
:::

:::english
$\operatorname{Con}$ is as in "Constructible Points", and "the angle $\theta$ is constructible" is as in "Constructible Angles". The function $\iota$ is as in "The Field of Complex Numbers", cosine $\cos$ as in "Cosine and Sine", and $\pi$ as in "The Number π"; $\mu_n$, $\omega_n = \exp(2\pi i / n)$ and the power $\omega_n^k$ for an integer $k$ are as in "Roots of Unity". Divisibility $m \mid n$ is as in "Divisibility".

**Constructible regular polygons.** For a natural number $n \ge 3$, we say that **the regular $n$-gon is constructible** if $\omega_n \in \operatorname{Con}$. We do not separately define the regular $n$-gon as a figure in the plane, and we do not use this phrase for $n = 1$, $2$.

The following hold. Below, $n$ is a natural number with $n \ge 3$.

1. (Equivalent conditions) The following four conditions are equivalent.
   - (i) The regular $n$-gon is constructible.
   - (ii) The angle $2\pi / n$ is constructible.
   - (iii) $\iota(\cos(2\pi / n)) \in \operatorname{Con}$.
   - (iv) $\mu_n \subseteq \operatorname{Con}$.
2. (Center and one vertex) Let $a, b \in \operatorname{Con}$ with $a \ne b$. The regular $n$-gon is constructible if and only if $a + \omega_n(b - a) \in \operatorname{Con}$. In that case $a + \omega_n^k(b - a) \in \operatorname{Con}$ for every integer $k$.
3. ($n$ and $2n$, divisors)
   - (i) The regular $n$-gon is constructible if and only if the regular $2n$-gon is constructible.
   - (ii) If $m$ is a natural number with $m \ge 3$, $m \mid n$, and the regular $n$-gon is constructible, then the regular $m$-gon is constructible.
4. (Small $n$) The equilateral triangle (regular $3$-gon), the square (regular $4$-gon), the regular $6$-gon and the regular $8$-gon are constructible.
:::

## 직관

단위원에 내접하고 한 꼭짓점이 $1$인 정 $n$각형의 꼭짓점은 $1, \omega_n, \omega_n^2, \dots, \omega_n^{n-1}$, 곧 $\mu_n$의 원소입니다([[roots-of-unity|1 의 n제곱근]]의 (1), (2)). 이웃한 두 꼭짓점은 원점에서 보아 각 $2\pi / n$만큼 떨어져 있으므로, 꼭짓점 $\omega_n$ 하나를 작도하면 각 $2\pi / n$을 되풀이해 나머지를 모두 얻습니다. 그래서 정의는 $\omega_n$ 하나만 묻습니다.

작도는 처음 주어진 두 점 $0$과 $1$에서 시작하지만, (2)는 출발점이 상관없다는 것을 말합니다. 작도할 수 있는 두 점 $a \ne b$를 잡으면, $a$를 중심으로 $b$를 한 꼭짓점으로 하는 정 $n$각형의 꼭짓점은 $b$를 $a$ 둘레로 각 $2\pi k / n$씩 돌린 점 $a + \omega_n^k(b - a)$이고, 이것들이 모두 작도되는 것은 단위원 위의 정 $n$각형이 작도되는 것과 같습니다.

(3)의 (i)은 각의 이등분과 두 배, (ii)는 각의 정수배에서 옵니다. $n$이 $m$의 배수이면 정 $n$각형의 꼭짓점을 $n/m$개마다 하나씩 고르면 정 $m$각형이 됩니다.

## 증명

:::idea
(1)과 (3)은 [[constructible-angles|작도할 수 있는 각]]의 (5)를 정의에 옮긴 것이고, (2)는 같은 항목의 (4)와 $\operatorname{Con}$이 체라는 것이다. (4)는 같은 항목의 (6)의 각들이다.
:::

:::proof
아래에서 "각의 ($k$)"는 [[constructible-angles|작도할 수 있는 각]]의 ($k$)이다.

**1.** 각의 (5)의 (i)에 의해 $\omega_n \in \operatorname{Con}$인 것은 정확히 각 $2\pi / n$을 작도할 수 있을 때이고, 정확히 $\iota(\cos(2\pi / n)) \in \operatorname{Con}$일 때이다. 이것이 (i), (ii), (iii)의 동치이다. 각의 (5)의 (ii)에 의해 $\omega_n \in \operatorname{Con}$인 것은 정확히 $\mu_n \subseteq \operatorname{Con}$일 때이고, 이것이 (i)과 (iv)의 동치이다.

**2.** 각의 (5)의 (i)에 의해 $\omega_n = \exp(i\,\iota(2\pi / n))$이다. 각의 (4)를 $\theta = 2\pi / n$에 쓰면, 각 $2\pi / n$을 작도할 수 있는 것은 정확히 $a + \omega_n(b - a) \in \operatorname{Con}$일 때이다. (1)의 (i)과 (ii)의 동치와 합치면 앞 문장이 나온다.

정 $n$각형을 작도할 수 있다고 하자. $k$가 정수이면 [[roots-of-unity|1 의 n제곱근]]의 (2)에 의해 $\omega_n^k = \exp(2\pi i k / n)$이고, 같은 항목의 (1)에 의해 이것은 $\mu_n$의 원소이다. (1)의 (iv)에 의해 $\omega_n^k \in \operatorname{Con}$이다. [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (1)에 의해 $\operatorname{Con}$은 $\mathbb{C}$의 부분체이고 $a, b \in \operatorname{Con}$이므로 $b - a$, $\omega_n^k(b - a)$, $a + \omega_n^k(b - a)$가 차례로 $\operatorname{Con}$의 원소이다.

**3.** (i) $n \ge 3$이면 $2n \ge 6 \ge 3$이므로 정 $2n$각형을 작도할 수 있다는 말이 정해진다. 각의 (5)의 (iii)에 의해 $\omega_n \in \operatorname{Con}$인 것은 정확히 $\omega_{2n} \in \operatorname{Con}$일 때이다.

(ii) 각의 (5)의 (iv)에 의해 $m \mid n$이고 $\omega_n \in \operatorname{Con}$이면 $\omega_m \in \operatorname{Con}$이다. $m \ge 3$이므로 이것은 정 $m$각형을 작도할 수 있다는 뜻이다.

**4.** 각의 (6)에 의해 각 $\pi / 2$, $\pi / 3$, $\pi / 4$를 작도할 수 있고, 각의 (3)에 의해 각 $2 \cdot (\pi / 3) = 2\pi / 3$도 작도할 수 있다. $2\pi / 3$, $2\pi / 4 = \pi / 2$, $2\pi / 6 = \pi / 3$, $2\pi / 8 = \pi / 4$이므로 $n = 3, 4, 6, 8$에서 각 $2\pi / n$을 작도할 수 있고, (1)에 의해 이 네 정다각형을 작도할 수 있다.
:::

## 예시와 반례

:::example[중심이 $0$이고 한 꼭짓점이 $1$인 정사각형]
$n = 4$이면 [[roots-of-unity|1 의 n제곱근]]의 (5)에 의해 $\mu_4 = \{1, i, -1, -i\}$입니다. (4)에 의해 정사각형을 작도할 수 있으므로 (1)의 (iv)에 의해 네 점 $1$, $i$, $-1$, $-i$가 모두 $\operatorname{Con}$의 원소입니다. (2)를 $a = 0$, $b = 1$에 쓰면 꼭짓점 $a + \omega_4^k(b - a) = \omega_4^k$가 바로 이 네 점이고, $a = 1$, $b = 0$에 쓰면 중심이 $1$이고 한 꼭짓점이 $0$인 정사각형의 꼭짓점 $1 - \omega_4^k$, 곧 $0$, $1 - i$, $2$, $1 + i$가 나옵니다.
:::

:::counterexample[정 $9$각형]
[[construction-problems-examples|작도 문제의 예]]의 (1)에 의해 $\omega_9 \notin \operatorname{Con}$이므로 정 $9$각형은 작도할 수 없습니다. 그런데 $3 \mid 9$이고 정삼각형은 작도할 수 있습니다((4)). 그래서 (3)의 (ii)의 거꾸로, 곧 "$m \mid n$이고 정 $m$각형을 작도할 수 있으면 정 $n$각형을 작도할 수 있다"는 $m = 3$, $n = 9$에서 성립하지 않습니다.
:::

## 확인 질문

:::check[정 $12$각형을 작도할 수 있는가?]
있습니다. (4)에 의해 정 $6$각형을 작도할 수 있고, (3)의 (i)을 $n = 6$에 쓰면 정 $12$각형도 작도할 수 있습니다. 같은 길로 정 $24$각형, 정 $48$각형, …도 작도할 수 있습니다.
:::

:::check[정 $18$각형을 작도할 수 있는가?]
없습니다. 정 $18$각형을 작도할 수 있다면 $9 \mid 18$이고 $9 \ge 3$이므로 (3)의 (ii)에 의해 정 $9$각형을 작도할 수 있어야 하는데, [[construction-problems-examples|작도 문제의 예]]의 (1)에 의해 $\omega_9 \notin \operatorname{Con}$이므로 그렇지 않습니다. (3)의 (i)을 $n = 9$에 써도 같은 답이 나옵니다.
:::
