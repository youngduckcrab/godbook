---
title: 각의 삼등분 문제
title_en: Trisecting an Angle
aliases: [각의 삼등분, 각의 3등분, 60° 는 삼등분할 수 없다, angle trisection, trisection of an angle]
kind: theorem
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "cos(π/9) 는 기약 삼차식 8X³ − 6X − 1 의 근이므로 각 π/9 는 작도할 수 없다. 그래서 작도할 수 있는 각 π/3 은 작도로 삼등분할 수 없다. 반면 각 π/2 처럼 삼등분할 수 있는 각도 있고, kπ/9 꼴의 각은 정수 k 가 3 의 배수일 때만 작도할 수 있다."
requires: [absolute-value, division-theorem, prime-power-divisors, definition-of-pi, cosine-and-sine, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, periodicity-of-trigonometric-functions, complex-field, algebraic-element-and-minimal-polynomial, splitting-fields-in-complex-numbers, constructible-point, constructible-angles, irreducible-cubic-roots-are-not-constructible]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, 세 문제 뒤의 문단 (p.270–271)과 Trisecting an Angle (p.274); 21.5절 Exercises, 연습문제 6 (p.276)"
    checked: original
    note: "출처 p.270–271 은 각의 임의의 삼등분이 불가능하다는 말을 'there is at least one angle that is impossible to trisect with a straightedge-and-compass construction' 이라는 뜻으로 풀고, 30° 의 각을 작도할 수 있으므로 90° 는 삼등분할 수 있지만 20° 의 각은 작도할 수 없으므로 60° 는 삼등분할 수 없다고 적는다. 이 항목의 (2), (3)이 이 두 문장이다. p.274 는 3배각 공식에서 8x³ − 6x − 1 을 얻고 'This polynomial has no factors in Z[x], and hence is irreducible over Q[x]' 라고만 한다. 이 항목의 (1)은 기약성을 유리수 근의 후보 여덟 개에 값을 넣어 보이고, 출처가 증명 없이 쓰는 'The angle θ can be constructed if and only if α = cos θ is constructible' 은 '작도할 수 있는 각' 의 (1)로 대신한다. (4)의 k = 2 경우, 곧 각 2π/9 를 작도할 수 없다는 것은 21.5절 연습문제 6(p.276)이 정 9각형을 작도할 수 없음을 보이라고 하는 것과 같은 물음이다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, 세 문제의 목록 (p.76), Figure 5.3 과 Proposition 5.3.11 (p.81)"
    checked: original
    note: "출처 Proposition 5.3.11(p.81)의 진술은 'The angle cannot be trisected by ruler and compass.' 이고, 증명은 정삼각형으로 각 π/3 을 작도한 뒤 그 삼등분선이 단위원과 만나는 점의 x 좌표가 cos(π/9) 라 하고, cos(π/9) 의 차수가 3 이라는 것을 'you showed in Assignment 2' 로 미루어 Theorem 5.3.10 과 어긋남을 보인다. Figure 5.3(p.81)의 제목은 'The impossibility of trisecting 60°' 이다. 이 항목은 cos(π/9) 의 차수 3 을 3배각 공식과 유리수 근의 대입으로 직접 얻는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 부정 주장 재검색, 삼등분 진술 (4)의 k 경계와 정 18각형의 차수, cos 20° 의 삼차식). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이고, 함수 $\iota$와 $\iota(\mathbb{Q})$는 [[complex-field|복소수체]]와 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다. "각 $\theta$를 작도할 수 있다"는 [[constructible-angles|작도할 수 있는 각]]의 것이고, 코사인 $\cos$는 [[cosine-and-sine|코사인과 사인]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. 원소의 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이다.

1. ($\cos(\pi / 9)$) $\alpha = \cos(\pi / 9)$는 $8\alpha^3 - 6\alpha - 1 = 0$을 만족하고, $8X^3 - 6X - 1$은 $\mathbb{Q}$ 위에서 기약이다. 따라서 $\iota(\alpha)$의 $\iota(\mathbb{Q})$ 위의 차수는 $3$이고, $\iota(\alpha) \notin \operatorname{Con}$이며, 각 $\pi / 9$를 작도할 수 없다.
2. (각 $\pi / 3$은 삼등분할 수 없다) 각 $\pi / 3$은 작도할 수 있지만 각 $(\pi / 3)/3 = \pi / 9$는 작도할 수 없다. 따라서 "각 $\theta$를 작도할 수 있으면 각 $\theta / 3$을 작도할 수 있다"는 $\theta = \pi / 3$에서 성립하지 않는다.
3. (삼등분할 수 있는 각) 각 $\pi / 2$와 각 $(\pi / 2)/3 = \pi / 6$은 모두 작도할 수 있다. 또 실수 $\theta$에 대하여 각 $\theta / 3$을 작도할 수 있으면 각 $\theta$를 작도할 수 있다.
4. ($\pi / 9$의 정수배) 정수 $k$에 대하여 각 $k\pi / 9$를 작도할 수 있는 것은 정확히 $k$가 $3$의 배수일 때이다.
:::

:::english
$\operatorname{Con}$ is as in "Constructible Points", and the map $\iota$ and $\iota(\mathbb{Q})$ are as in "The Complex Field" and "Splitting Fields Inside ℂ". "The angle $\theta$ is constructible" is as in "Constructible Angles", cosine $\cos$ is as in "Cosine and Sine", and $\pi$ is as in "Definition of π". The degree of an element is as in "Algebraic Elements and Minimal Polynomials".

1. ($\cos(\pi / 9)$) $\alpha = \cos(\pi / 9)$ satisfies $8\alpha^3 - 6\alpha - 1 = 0$, and $8X^3 - 6X - 1$ is irreducible over $\mathbb{Q}$. Hence the degree of $\iota(\alpha)$ over $\iota(\mathbb{Q})$ is $3$, $\iota(\alpha) \notin \operatorname{Con}$, and the angle $\pi / 9$ is not constructible.
2. (The angle $\pi / 3$ cannot be trisected) The angle $\pi / 3$ is constructible, but the angle $(\pi / 3)/3 = \pi / 9$ is not. Hence "if the angle $\theta$ is constructible, then so is the angle $\theta / 3$" fails for $\theta = \pi / 3$.
3. (Angles that can be trisected) The angles $\pi / 2$ and $(\pi / 2)/3 = \pi / 6$ are both constructible. Also, for a real number $\theta$, if the angle $\theta / 3$ is constructible, then so is the angle $\theta$.
4. (Integer multiples of $\pi / 9$) For an integer $k$, the angle $k\pi / 9$ is constructible if and only if $k$ is a multiple of $3$.
:::

## 직관

각의 삼등분 문제는 주어진 각을 자와 컴퍼스로 세 등분하라는 옛 문제입니다. 작도할 수 있는 각을 반으로 나누는 것은 늘 되므로([[constructible-angles|작도할 수 있는 각]]의 (2)) 셋으로 나누는 것도 될 것 같지만, 그렇지 않은 각이 있습니다. 이등분은 제곱근 하나로 되지만, 삼등분은 3배각 공식 $\cos(3x) = 4(\cos x)^3 - 3\cos x$를 거꾸로 푸는 일이라 삼차방정식이 나오기 때문입니다.

각 $\pi / 3$(60°)에서 그 삼차방정식은 $8X^3 - 6X - 1 = 0$이고, 이 다항식은 기약이므로 그 근 $\cos(\pi / 9)$는 작도할 수 없습니다. 그래서 (2)는 "어떤 각도 삼등분할 수 없다"가 아니라 "삼등분할 수 없는 작도할 수 있는 각이 적어도 하나 있다"는 뜻입니다. (3)처럼 삼등분할 수 있는 각도 있습니다. 각 $\pi / 2$의 삼분의 일은 각 $\pi / 6$이고, 이것은 이미 작도할 수 있습니다.

(4)는 $\pi / 9$를 단위로 쟀을 때 어떤 각이 작도되는지를 정확히 가릅니다. $3$의 배수가 아닌 $k$에서 각 $k\pi / 9$를 작도할 수 있다면, 각 $\pi / 3$을 몇 번 더하고 빼서 각 $\pi / 9$에 닿게 되기 때문입니다.

## 증명

:::idea
3배각 공식에 $x = \pi / 9$를 넣으면 $\cos(\pi / 9)$가 $8X^3 - 6X - 1$의 근이 된다. 이 다항식의 유리수 근의 후보 여덟 개에 값을 넣어 근이 없음을 보이면 기약이고, 기약 삼차식의 근은 작도할 수 없다. 각을 작도할 수 있는 것은 코사인을 작도할 수 있는 것과 같으므로 각 $\pi / 9$를 작도할 수 없다. (4)는 각의 합과 차로 (1)에 돌린다.
:::

:::hint
(4)에서 $k = 3q + 2$이면 $\pi / 9 = \pi / 3 - 2\pi / 9$이고 $2\pi / 9 = k\pi / 9 - q(\pi / 3)$이다.
:::

:::proof
"각의 (n)"은 [[constructible-angles|작도할 수 있는 각]]의 (n), "기약 삼차식의 (n)"은 [[irreducible-cubic-roots-are-not-constructible|기약 삼차식의 근은 작도할 수 없다]]의 (n)이다. $F = \iota(\mathbb{Q})$로 쓴다.

**1.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (4)를 $x = \pi / 9$에 쓰면 $\cos(\pi / 3) = 4\alpha^3 - 3\alpha$이고, [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)에 의해 $\cos(\pi / 3) = 1/2$이다. 양쪽에 $2$를 곱하고 옮기면 $8\alpha^3 - 6\alpha - 1 = 0$이다.

$g = 8X^3 - 6X - 1 \in \mathbb{Z}[X]$는 차수가 $3$이고 최고차계수는 $8$, 상수항은 $-1$이다. 정수 $r$이 $-1$을 나누면 $rt = -1$인 정수 $t$가 있고, $r \ne 0$, $t \ne 0$이므로 $1 \le |r|$, $1 \le |t|$, $|r|\,|t| = 1$에서 $|r| = 1$, 곧 $r = 1$이거나 $r = -1$이다. $s \ge 1$인 정수 $s$가 $8 = 2^3$을 나누면 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $s \in \{1, 2, 4, 8\}$이다. 따라서 기약 삼차식의 (4)의 후보는 $\pm 1$, $\pm\tfrac{1}{2}$, $\pm\tfrac{1}{4}$, $\pm\tfrac{1}{8}$의 여덟 개이고, 그 값은 다음과 같다.

| $x$ | $g(x)$ |
|---|---|
| $1$ | $1$ |
| $-1$ | $-3$ |
| $\tfrac{1}{2}$ | $-3$ |
| $-\tfrac{1}{2}$ | $1$ |
| $\tfrac{1}{4}$ | $-\tfrac{19}{8}$ |
| $-\tfrac{1}{4}$ | $\tfrac{3}{8}$ |
| $\tfrac{1}{8}$ | $-\tfrac{111}{64}$ |
| $-\tfrac{1}{8}$ | $-\tfrac{17}{64}$ |

예컨대 $g(\tfrac{1}{4}) = \tfrac{8}{64} - \tfrac{6}{4} - 1 = \tfrac{1}{8} - \tfrac{3}{2} - 1 = -\tfrac{19}{8}$이고, $g(-\tfrac{1}{8}) = -\tfrac{8}{512} + \tfrac{6}{8} - 1 = -\tfrac{1}{64} + \tfrac{48}{64} - \tfrac{64}{64} = -\tfrac{17}{64}$이다. 어느 값도 $0$이 아니므로 기약 삼차식의 (4)에 의해 $g$는 $\mathbb{Q}$ 위에서 기약이다.

$\alpha$는 $g$의 실근이므로 기약 삼차식의 (3)에 의해 $\iota(\alpha) \notin \operatorname{Con}$이다. 또 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (ii), (iii)에 의해 $g^{\iota}$는 $F$ 위의 차수 $3$인 기약 다항식이고 $\iota(\alpha)$는 그 근이므로, 기약 삼차식의 (2)에 의해 $\iota(\alpha)$의 $F$ 위의 차수는 $3$이다. 끝으로 $\iota(\cos(\pi / 9)) \notin \operatorname{Con}$이므로 각의 (1)에 의해 각 $\pi / 9$를 작도할 수 없다.

**2.** 각의 (6)에 의해 각 $\pi / 3$을 작도할 수 있고, (1)에 의해 각 $\pi / 9$를 작도할 수 없다.

**3.** 각의 (6)에 의해 각 $\pi / 2$와 각 $\pi / 6$을 작도할 수 있다. 각 $\theta / 3$을 작도할 수 있으면 각의 (3)을 $k = 3$에 써서 각 $3 \cdot (\theta / 3) = \theta$를 작도할 수 있다.

**4.** $k$가 $3$의 배수이면 $k = 3q$인 정수 $q$가 있고 $k\pi / 9 = q \cdot (\pi / 3)$이므로, 각 $\pi / 3$에 각의 (3)을 쓰면 각 $k\pi / 9$를 작도할 수 있다.

$k$가 $3$의 배수가 아니라 하자. [[division-theorem|나눗셈 정리]]에 의해 $k = 3q + r$, $0 \le r < 3$인 정수 $q$, $r$이 있고, $r \ne 0$이므로 $r = 1$이거나 $r = 2$이다. 각 $k\pi / 9$를 작도할 수 있다고 하자. 각 $\pi / 3$을 작도할 수 있으므로 각의 (3)에 의해 각 $k\pi / 9 - q \cdot (\pi / 3) = r\pi / 9$를 작도할 수 있다. $r = 1$이면 이것은 각 $\pi / 9$이다. $r = 2$이면 각의 (3)에 의해 각 $\pi / 3 - 2\pi / 9 = \pi / 9$를 작도할 수 있다. 어느 경우든 (1)과 어긋나므로 각 $k\pi / 9$를 작도할 수 없다.
:::

## 예시와 반례

:::example[각 $\pi$의 삼등분]
각 $\pi$는 [[constructible-angles|작도할 수 있는 각]]의 (6)에 의해 작도할 수 있고, 그 삼분의 일인 각 $\pi / 3$도 작도할 수 있습니다. 그래서 $0$을 꼭짓점으로 하고 두 변이 $1$과 $-1$을 지나는 각(평각)은 작도로 삼등분됩니다. 삼등분하는 두 반직선은 $0$에서 $\exp(i\pi / 3)$과 $\exp(2\pi i / 3)$으로 가고, [[constructible-angles|작도할 수 있는 각]]의 (3)에 의해 각 $2\pi / 3 = 2 \cdot (\pi / 3)$도 작도할 수 있으므로 두 점 모두 작도할 수 있는 점입니다. (4)로 보아도 $\pi = 9\pi / 9$이고 $9$는 $3$의 배수이며, $\pi / 3 = 3\pi / 9$에서도 $3$은 $3$의 배수입니다.
:::

:::counterexample[각 $\pi / 2$에서 나오는 삼차식은 기약이 아니다]
(1)의 방법을 각 $\pi / 2$에 쓰면 $\beta = \cos(\pi / 6)$이 $\cos(\pi / 2) = 4\beta^3 - 3\beta$를 만족하고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\cos(\pi / 2) = 0$이므로 $\beta$는 $4X^3 - 3X$의 근입니다. 그러나 이 다항식은 $X(4X^2 - 3)$이고 $0$을 근으로 가지므로 기약이 아닙니다. 실제로 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)에 의해 $\beta = \sqrt{3}/2$이고, [[constructible-angles|작도할 수 있는 각]]의 (6)과 (1)에 의해 $\iota(\beta)$는 작도할 수 있는 점입니다. 3배각 공식에서 나오는 삼차식이 늘 기약인 것은 아니므로, (1)에서 기약성을 따로 보인 것입니다.
:::

## 확인 질문

:::check[각 $\pi / 18$은 작도할 수 있는가?]
작도할 수 없습니다. 각 $\pi / 18$을 작도할 수 있다면 [[constructible-angles|작도할 수 있는 각]]의 (3)에 의해 각 $2 \cdot (\pi / 18) = \pi / 9$도 작도할 수 있어야 하는데, (1)에 의해 그렇지 않습니다. 같은 까닭으로 각 $\pi / 9$를 $2^j$로 나눈 각은 모두 작도할 수 없습니다.
:::

:::check[각 $2\pi / 3$은 작도로 삼등분할 수 있는가?]
삼등분할 수 없습니다. 각 $2\pi / 3 = 2 \cdot (\pi / 3)$은 작도할 수 있지만, 그 삼분의 일은 $2\pi / 9$이고 $2$는 $3$의 배수가 아니므로 (4)에 의해 각 $2\pi / 9$를 작도할 수 없습니다.
:::
