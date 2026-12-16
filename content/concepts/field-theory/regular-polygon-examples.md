---
title: 정다각형의 작도 예
title_en: Examples of Constructible Regular Polygons
aliases: [정오각형의 작도, 작도할 수 있는 정다각형의 목록, regular pentagon construction, constructible n-gons up to 20]
kind: proposition
field: field-theory
msc: ["12F10", "51M15"]
level: undergrad
summary: "cos(2π/5) = (−1 + √5)/4 를 써서 정오각형을 제곱근 하나로 작도하고, 가우스–방첼 정리로 3 ≤ n ≤ 20 에서 정 n각형을 작도할 수 있는 n 이 정확히 3, 4, 5, 6, 8, 10, 12, 15, 16, 17, 20 임을 보인다."
requires: [constructible-point, constructible-numbers-form-a-field, constructible-iff-in-a-quadratic-tower, complex-field, square-root-exists, cosine-and-sine, definition-of-pi, cyclotomic-field-examples, constructible-angles, constructible-regular-polygon, construction-problems-examples, gauss-wantzel-theorem, fermat-prime, prime-number, well-ordering-principle, prime-power-divisors, euler-phi-function, euler-phi-is-multiplicative, euler-phi-of-prime-power, quadratic-residue]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.5 Exercises 6 (p.276); 21.3절 Geometric Constructions, Trisecting an Angle (p.274)"
    checked: original
    note: "21.5 Exercises 6(p.276)은 'Show that the regular 9-gon is not constructible with a straightedge and compass, but that the regular 20-gon is constructible' 이다. (2)의 n = 9 와 n = 20 이 같은 대상이다. 예시 '정 $9$각형과 두 길'의 뒤의 길(cos(2π/9) 가 기약 삼차식 8X³ − 6X + 1 의 근이어서 차수가 3)은 21.3절 Trisecting an Angle(p.274)이 cos 20° 가 기약 삼차식 8x³ − 6x − 1 의 근이어서 [Q(α) : Q] = 3 이라고 보이는 것과 같은 발상이다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Digression 5.3.14 다음의 정다각형 문단 (p.82); Proposition 5.3.11 (p.81)"
    checked: original
    note: "출처(p.82)는 정 n각형을 작도할 수 있는 n 을 'n = 2^r p_1 ⋯ p_k for some r, k ≥ 0 and distinct Fermat primes p_1, …, p_k' 로 적는다. (2)의 목록은 이 꼴의 n 가운데 3 이상 20 이하인 것과 같다. 예시 '정 $9$각형과 두 길'의 뒤의 길은 출처 Proposition 5.3.11(p.81)이 deg_Q(cos(π/9)) = 3 으로 각을 삼등분할 수 없다고 보이는 것과 같은 발상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Judson 역사 노트 대조, φ 판정의 n = 1, 2, 4 경계와 3 ≤ n ≤ 20 의 표 다시 셈, 부분군 근거의 번호). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이고, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]], 코사인 $\cos$와 원주율 $\pi$는 [[cosine-and-sine|코사인과 사인]]과 [[definition-of-pi|원주율]]의 것이다. "정 $n$각형을 작도할 수 있다"는 [[constructible-regular-polygon|작도할 수 있는 정다각형]]의 것이고, $\varphi$는 [[euler-phi-function|오일러 피 함수]]이다.

1. (정오각형) $\cos(2\pi / 5) = (-1 + \sqrt{5})/4$이고, $\iota(\cos(2\pi / 5)) \in \operatorname{Con}$이다. 따라서 정 $5$각형을 작도할 수 있다.
2. ($20$ 이하) $3 \le n \le 20$인 정수 $n$에서 $\varphi(n)$의 값은 다음과 같다.

   | $n$ | $\varphi(n)$ | $n$ | $\varphi(n)$ |
   |---|---|---|---|
   | $3$ | $2$ | $12$ | $4$ |
   | $4$ | $2$ | $13$ | $12$ |
   | $5$ | $4$ | $14$ | $6$ |
   | $6$ | $2$ | $15$ | $8$ |
   | $7$ | $6$ | $16$ | $8$ |
   | $8$ | $4$ | $17$ | $16$ |
   | $9$ | $6$ | $18$ | $6$ |
   | $10$ | $4$ | $19$ | $18$ |
   | $11$ | $10$ | $20$ | $8$ |

   따라서 $3 \le n \le 20$에서 정 $n$각형을 작도할 수 있는 것은 정확히 $n$이 $3$, $4$, $5$, $6$, $8$, $10$, $12$, $15$, $16$, $17$, $20$ 가운데 하나일 때이고, 정 $7$, $9$, $11$, $13$, $14$, $18$, $19$각형은 작도할 수 없다.
:::

:::english
$\operatorname{Con}$ is as in "Constructible Points", the function $\iota$ and the convention of writing real numbers in place of complex numbers are as in "The Field of Complex Numbers", the square root $\sqrt{a}$ as in "Existence of Square Roots", cosine $\cos$ and $\pi$ as in "Cosine and Sine" and "The Number π". "The regular $n$-gon is constructible" is as in "Constructible Regular Polygons", and $\varphi$ is Euler's phi function.

1. (The regular pentagon) $\cos(2\pi / 5) = (-1 + \sqrt{5})/4$, and $\iota(\cos(2\pi / 5)) \in \operatorname{Con}$. Hence the regular $5$-gon is constructible.
2. (Up to $20$) For integers $3 \le n \le 20$, the values of $\varphi(n)$ are as in the table above. Hence, for $3 \le n \le 20$, the regular $n$-gon is constructible if and only if $n$ is one of $3$, $4$, $5$, $6$, $8$, $10$, $12$, $15$, $16$, $17$, $20$, and the regular $7$-, $9$-, $11$-, $13$-, $14$-, $18$- and $19$-gons are not constructible.
:::

## 직관

(1)은 가우스–방첼 정리를 쓰지 않고 정오각형을 직접 작도합니다. $\cos(2\pi / 5)$가 $\sqrt{5}$ 하나로 쓰이므로 제곱근을 한 번 붙이면 됩니다. 이것은 $\varphi(5) = 4$에 맞지 않아 보일 수 있지만, $\omega_5 = \cos(2\pi/5) + i\sin(2\pi/5)$를 얻으려면 $\sin(2\pi/5)$도 필요하고 거기서 제곱근이 한 번 더 들어갑니다([[constructible-angles|작도할 수 있는 각]]의 (1)).

(2)는 [[gauss-wantzel-theorem|가우스–방첼 정리]]의 (2)의 (ii)를 $n$마다 확인한 것입니다. 작도할 수 없는 $n$은 모두 $7$, $9$, $11$, $13$, $19$ 가운데 하나의 배수입니다. $9$는 페르마 소수 $3$의 제곱이 나누는 경우이고, 나머지는 페르마 소수가 아닌 소수가 나누는 경우입니다.

## 증명

:::proof
아래에서 "거듭제곱의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($k$), "곱셈성의 (3)"은 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3), "소수 거듭제곱의 (3)"은 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)이다.

**1.** [[cyclotomic-field-examples|원분체의 예]]의 (1)의 (ii)에 의해 $\cos(2\pi / 5) = (-1 + \sqrt{5})/4$이다. $\iota(5) \in \iota(\mathbb{Q}) \subseteq \operatorname{Con}$이고 $w = \iota(\sqrt{5})$는 $w^2 = \iota(5)$를 만족하므로, [[constructible-iff-in-a-quadratic-tower|작도 가능성과 이차 탑]]의 (3)의 "$\operatorname{Con}$도 이 성질을 갖는다"에 의해 $w \in \operatorname{Con}$이다. 여기서 $\iota(\mathbb{Q}) \subseteq \operatorname{Con}$은 같은 항목의 (2)(길이 $0$인 탑)이다. $\iota$는 환 준동형이므로 $\iota(\cos(2\pi / 5)) = (\iota(-1) + w) \cdot \iota(4)^{-1}$이고, [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (1)에 의해 이것은 $\operatorname{Con}$의 원소이다. [[constructible-regular-polygon|작도할 수 있는 정다각형]]의 (1)의 (iii)에서 (i)로 정 $5$각형을 작도할 수 있다.

**2.** 먼저 쓰는 소수를 확인한다. $3$, $5$, $17$은 [[fermat-prime|페르마 소수]]의 (3)에 의해 소수이다. $2$, $7$, $11$, $13$, $19$는 [[quadratic-residue|이차잉여]]의 (8)로 소수이다. $2$: $k = 1$. $7$: $3^2 > 7$, $7 = 3 \cdot 2 + 1$. $11$: $4^2 > 11$, $11 = 5 \cdot 2 + 1 = 3 \cdot 3 + 2$. $13$: $4^2 > 13$, $13 = 6 \cdot 2 + 1 = 4 \cdot 3 + 1$. $19$: $5^2 > 19$, $19 = 9 \cdot 2 + 1 = 6 \cdot 3 + 1 = 4 \cdot 4 + 3$.

$\varphi$의 값. 소수 $p$에서 $\varphi(p) = p - 1$이고(소수 거듭제곱의 (3)), $\varphi(4) = 2$, $\varphi(8) = 4$, $\varphi(16) = 8$, $\varphi(9) = 3 \cdot 2 = 6$이다(소수 거듭제곱의 (3)). 서로 다른 소수 $p$, $q$와 $0$ 이상인 정수 $r$에서, $q$의 양의 약수는 $1$과 $q$뿐이고 $p \ne 1$, $p \ne q$이므로 $p \nmid q$이며, 거듭제곱의 (4)에 의해 $\gcd(p^r, q) = 1$이다($\varphi(18)$에는 $p = 3$, $r = 2$, $q = 2$로 쓴다). 따라서 곱셈성의 (3)에 의해
- $\varphi(6) = \varphi(2)\varphi(3) = 2$, $\varphi(10) = \varphi(2)\varphi(5) = 4$, $\varphi(12) = \varphi(4)\varphi(3) = 4$, $\varphi(14) = \varphi(2)\varphi(7) = 6$,
- $\varphi(15) = \varphi(3)\varphi(5) = 8$, $\varphi(18) = \varphi(2)\varphi(9) = 6$, $\varphi(20) = \varphi(4)\varphi(5) = 8$

이고, 나머지 값은 소수 $3, 5, 7, 11, 13, 17, 19$에서의 $p - 1$이다. 이것이 표이다.

판정. 표의 값 가운데 $2 = 2^1$, $4 = 2^2$, $8 = 2^3$, $16 = 2^4$은 $2$의 거듭제곱이다. $6$, $10$, $12$, $18$은 $2$의 거듭제곱이 아니다. 거듭제곱의 (2)에 의해 $j < l$이면 $2^j < 2^l$이므로, $2^2 < 6 < 2^3$, $2^3 < 10 < 2^4$, $2^3 < 12 < 2^4$, $2^4 < 18 < 2^5$에서 $j \le 2$, $j \ge 3$ 등으로 나누어 보면 어느 $2^j$와도 같지 않다. [[gauss-wantzel-theorem|가우스–방첼 정리]]의 (2)의 (i)과 (ii)의 동치에 의해, $\varphi(n)$이 $2$의 거듭제곱인 $n = 3, 4, 5, 6, 8, 10, 12, 15, 16, 17, 20$에서 정 $n$각형을 작도할 수 있고, 나머지 $n = 7, 9, 11, 13, 14, 18, 19$에서는 작도할 수 없다.
:::

## 예시와 반례

:::example[정 $9$각형과 두 길]
정 $9$각형을 작도할 수 없다는 것은 두 길로 보입니다. (2)는 $\varphi(9) = 6$이 $2$의 거듭제곱이 아니라는 데서 나오고, [[construction-problems-examples|작도 문제의 예]]의 (1)은 $\cos(2\pi / 9)$가 기약 삼차식 $8X^3 - 6X + 1$의 근이라는 데서 나옵니다. 앞의 길은 차수 $6 = [\iota(\mathbb{Q})(\omega_9) : \iota(\mathbb{Q})]$를, 뒤의 길은 그 절반인 실수 부분의 차수 $3$을 봅니다.
:::

## 확인 질문

:::check[$21$부터 $32$까지에서 정 $n$각형을 작도할 수 있는 $n$은?]
$24 = 2^3 \cdot 3$, $30 = 2 \cdot 3 \cdot 5$, $32 = 2^5$입니다. [[gauss-wantzel-theorem|가우스–방첼 정리]]의 (2)의 (iii)으로 보면, $21$, $28$은 $7$, $22$는 $11$, $26$은 $13$, $23$, $29$, $31$은 페르마 소수가 아닌 소수 자신(셋이 소수임은 [[quadratic-residue|이차잉여]]의 (8)로 확인되고, $p - 1 = 22, 28, 30$은 $2$의 거듭제곱이 아닙니다), $25$와 $27$은 $5^2$과 $3^2$이 나누어 작도할 수 없습니다. $24$, $30$, $32$는 홀수인 소인수가 $3$과 $5$뿐이고 그 제곱이 나누지 않으므로 작도할 수 있습니다. 실제로 $\varphi(24) = 8$, $\varphi(30) = 8$, $\varphi(32) = 16$입니다.
:::
