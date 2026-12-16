---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "21.5절 Exercises, 연습문제 8 (p.276) — 문제 '부피를 유리수 배로 늘린 입방체'와 같은 발상(주어진 입방체의 부피를 몇 배로 늘린 입방체를 작도할 수 있는지 묻기. 출처는 3배)"
  - ref: judson-abstract-algebra
    loc: "21.5절 Exercises, 연습문제 6 (p.276) — 문제 '정칠각형'과 같은 발상(정다각형의 꼭짓점이 되는 1 의 거듭제곱근을 작도할 수 없음을 보이기. 출처는 정구각형)"
added: 2026-12-16
---

:::exercise[세 삼차식의 근]
다음 $g \in \mathbb{Z}[X]$마다 $g$가 $\mathbb{Q}$ 위에서 기약인지 판정하고, $g^{\iota}$의 $\mathbb{C}$ 안의 근이 $\operatorname{Con}$의 원소인지 답하라.

1. $g = X^3 + 2X - 1$
2. $g = 3X^3 - X + 1$
3. $g = 2X^3 - 5X^2 + X + 2$
:::

:::solution
[[irreducible-cubic-roots-are-not-constructible|기약 삼차식의 근은 작도할 수 없다]]의 (4)에 의해, 정수 계수 삼차식 $g$가 $\mathbb{Q}$ 위에서 기약인 것은 정확히 유리수 근이 없을 때이고, 유리수 근 $r/s$($s \ge 1$, $\gcd(r, s) = 1$)는 $r$이 상수항을, $s$가 최고차계수를 나눈다.

1. 상수항 $-1$과 최고차계수 $1$에서 후보는 $\pm 1$뿐이다. $g(1) = 2$, $g(-1) = -4$이므로 유리수 근이 없고 $g$는 기약이다. 같은 항목의 (3)에 의해 $g^{\iota}$의 $\mathbb{C}$ 안의 근은 어느 것도 $\operatorname{Con}$의 원소가 아니다.

2. 상수항 $1$과 최고차계수 $3$에서 후보는 $\pm 1$, $\pm \tfrac{1}{3}$이다.
   $$
   \begin{gathered}
   g(1) = 3, \quad g(-1) = -1, \\
   g\bigl(\tfrac{1}{3}\bigr) = \tfrac{7}{9}, \quad g\bigl(-\tfrac{1}{3}\bigr) = \tfrac{11}{9}
   \end{gathered}
   $$
   이므로 유리수 근이 없고 $g$는 기약이다. 1과 같이 $g^{\iota}$의 근은 어느 것도 $\operatorname{Con}$의 원소가 아니다.

3. 전개하면 $(X - 2)(X - 1)(2X + 1) = (X^2 - 3X + 2)(2X + 1) = 2X^3 - 5X^2 + X + 2$이므로 $g$는 기약이 아니고 유리수 근 $2$, $1$, $-\tfrac{1}{2}$을 갖는다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (ii)에 의해 $g^{\iota} = (X - \iota(2))(X - 1)(\iota(2)X + 1)$이고, $\mathbb{C}$는 체이므로 $g^{\iota}$의 근은 정확히 $\iota(2)$, $1$, $\iota(-1/2)$이다. [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (2)에 의해 셋 다 $\operatorname{Con}$의 원소이다.
:::

:::exercise[삼등분할 수 있는 각 전체]
실수 $\theta$에 대하여 각 $\theta / 3$을 작도할 수 있을 때 $\theta \in T$라고 쓰자($T$는 이 문제 안의 이름이다).

1. $\theta, \varphi \in T$이면 $\theta + \varphi$, $\theta - \varphi$, 모든 정수 $k$에서의 $k\theta$, 그리고 $\theta / 2$가 $T$의 원소임을 보여라.
2. 모든 정수 $k$와 $0$ 이상인 모든 정수 $m$에서 $k\pi / 2^m \in T$임을 보여라.
3. 각 $\pi / 3$은 작도할 수 있지만 $\pi / 3 \notin T$임을 보여라.
:::

:::solution
1. [[constructible-angles|작도할 수 있는 각]]의 (3)에 의해 각 $\theta / 3$과 각 $\varphi / 3$을 작도할 수 있으면 각 $\theta / 3 + \varphi / 3 = (\theta + \varphi)/3$, 각 $(\theta - \varphi)/3$, 각 $k(\theta / 3) = (k\theta)/3$을 작도할 수 있다. 같은 항목의 (2)에 의해 각 $(\theta / 3)/2 = (\theta / 2)/3$을 작도할 수 있다. 따라서 네 수는 모두 $T$의 원소이다.

2. [[angle-trisection|각의 삼등분 문제]]의 (3)에 의해 각 $(\pi / 2)/3$을 작도할 수 있으므로 $\pi / 2 \in T$이다. 1에 의해 $\pi = 2 \cdot (\pi / 2) \in T$이다. $m$에 대한 귀납법으로 $\pi / 2^m \in T$이다. $m = 0$이면 방금 보았고, $\pi / 2^m \in T$이면 1에 의해 $(\pi / 2^m)/2 = \pi / 2^{m+1} \in T$이다. 1을 한 번 더 쓰면 모든 정수 $k$에서 $k\pi / 2^m \in T$이다.

3. 작도할 수 있는 각의 (6)에 의해 각 $\pi / 3$을 작도할 수 있다. 각의 삼등분 문제의 (2)에 의해 각 $(\pi / 3)/3 = \pi / 9$는 작도할 수 없으므로 $\pi / 3 \notin T$이다. 1과 2로 $T$가 많은 각을 갖지만, 작도할 수 있는 각이 모두 $T$에 드는 것은 아니다.
:::

:::exercise[기약이 아닌 유리수 계수 삼차식의 근]
$f \in \mathbb{Q}[X]$가 차수 $3$이고 $\mathbb{Q}$ 위에서 기약이 아니라 하자.

1. $f$가 유리수 근 $c$를 갖고, $\deg q = 2$이며 $f = (X - c)q$인 $q \in \mathbb{Q}[X]$가 있음을 보여라.
2. $f^{\iota}$의 $\mathbb{C}$ 안의 근이 모두 $\operatorname{Con}$의 원소임을 보여라.
3. 차수가 $3$인 $f \in \mathbb{Q}[X]$에 대하여, $f^{\iota}$의 $\mathbb{C}$ 안의 근이 모두 $\operatorname{Con}$에 들거나 어느 것도 $\operatorname{Con}$에 들지 않음을 보여라.
:::

:::solution
1. [[irreducible-polynomial|기약 다항식]]의 (2)에 의해 $f = gh$이고 $\deg g \ge 1$, $\deg h \ge 1$, $\deg g + \deg h = 3$인 $g, h \in \mathbb{Q}[X]$가 있다. 둘 가운데 하나의 차수가 $1$이므로, 그것을 $aX + b$($a \ne 0$)라 하면 $c = -b/a$는 그 근이고 [[evaluation-homomorphism|대입 준동형]]에 의해 $f(c) = 0$이다. [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (1)에 의해 $f = (X - c)q + f(c) = (X - c)q$인 $q \in \mathbb{Q}[X]$가 있고, (3)에 의해 $\deg q = 2$이다.

2. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (ii)에 의해 각 다항식에 계수를 $\iota$로 옮긴 다항식을 대응시키는 함수는 환 동형사상이므로 $f^{\iota} = (X - \iota(c))q^{\iota}$이고, $q^{\iota} = AX^2 + BX + C$는 $A, B, C \in \iota(\mathbb{Q})$, $A \ne 0$인 다항식이다. $f^{\iota}(z) = 0$이면 대입이 환 준동형이므로 $(z - \iota(c))(Az^2 + Bz + C) = 0$이고, $z = \iota(c)$이거나 $Az^2 + Bz + C = 0$이다. [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (2)에 의해 $\iota(c), A, B, C \in \operatorname{Con}$이므로, 앞의 경우는 바로, 뒤의 경우는 [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (3)에 의해 $z \in \operatorname{Con}$이다.

3. $f$가 $\mathbb{Q}$ 위에서 기약이면 [[irreducible-cubic-roots-are-not-constructible|기약 삼차식의 근은 작도할 수 없다]]의 (3)에 의해 어느 근도 $\operatorname{Con}$에 들지 않고, 기약이 아니면 2에 의해 모든 근이 $\operatorname{Con}$에 든다. 따라서 근 하나가 $\operatorname{Con}$에 들면 나머지 근도 모두 $\operatorname{Con}$에 든다.
:::

:::exercise[부피를 유리수 배로 늘린 입방체]
$a, b \in \operatorname{Con}$이고 $a \ne b$이며 $q$가 양의 유리수라 하자.

1. $|d - c|^3 = q\,|b - a|^3$인 $c, d \in \operatorname{Con}$이 있는 것은 정확히 $q = m^3$인 유리수 $m$이 있을 때임을 보여라.
2. $q = \tfrac{27}{64}$과 $q = \tfrac{9}{4}$에서 1의 $c$, $d$가 있는지 판정하라.
:::

:::solution
1. $q = m^3$인 유리수 $m$이 있다고 하자. $0 < q$이므로 $0 < m$이다(실수에서 $m \le 0$이면 $m^3 \le 0$). $c = a$, $d = a + \iota(m)(b - a)$로 두면 [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (1), (2)에 의해 $c, d \in \operatorname{Con}$이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (3), (5)에 의해 $|d - c| = m|b - a|$, 곧 $|d - c|^3 = m^3 |b - a|^3 = q|b - a|^3$이다.

   거꾸로 $c, d \in \operatorname{Con}$이 $|d - c|^3 = q|b - a|^3$을 만족한다고 하자. $a \ne b$이므로 $0 < |b - a|$이고, $t = |d - c| / |b - a|$로 두면 $t$는 실수이고 $t^3 = q$이다. [[constructible-coordinates|작도할 수 있는 점과 그 좌표]]의 (2)에 의해 $\iota(|d - c|)$, $\iota(|b - a|)$는 $\operatorname{Con}$의 원소이므로, 작도할 수 있는 점은 체를 이룬다의 (1)에 의해 $\iota(t) \in \operatorname{Con}$이다. $q$가 어떤 유리수의 세제곱도 아니라고 하면, $X^3 - q \in \mathbb{Q}[X]$는 $\mathbb{Q}$ 안에 근이 없으므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 기약이고, 실수 $t$는 그 근이므로 [[irreducible-cubic-roots-are-not-constructible|기약 삼차식의 근은 작도할 수 없다]]의 (3)에 의해 $\iota(t) \notin \operatorname{Con}$이다. 어긋나므로 $q = m^3$인 유리수 $m$이 있다.

2. $\tfrac{27}{64} = \bigl(\tfrac{3}{4}\bigr)^3$이므로 1에 의해 있다. 예컨대 $c = a$, $d = a + \tfrac{3}{4}(b - a)$이다.

   $q = \tfrac{9}{4}$이면, $m^3 = \tfrac{9}{4}$인 유리수 $m$은 $4X^3 - 9 \in \mathbb{Z}[X]$의 유리수 근이다. 기약 삼차식의 근은 작도할 수 없다의 (4)에 의해 그 기약분수 꼴 $r/s$는 $r \mid -9$, $s \mid 4$를 만족한다. 1에서처럼 $0 < m$이고, $1 < \tfrac{9}{4} < 8$이므로 $1 < m < 2$이다(실수에서 $0 < x < y$이면 $x^3 < y^3$). $r \in \{1, 3, 9\}$, $s \in \{1, 2, 4\}$인 $r/s$ 가운데 $1$과 $2$ 사이에 있는 것은 $\tfrac{3}{2}$뿐인데 $\bigl(\tfrac{3}{2}\bigr)^3 = \tfrac{27}{8} \ne \tfrac{18}{8} = \tfrac{9}{4}$이다. 따라서 그런 $m$은 없고, 1에 의해 $c$, $d$는 없다.
:::

:::exercise[정칠각형]
$\omega = \omega_7$이고 $c = \omega + \omega^{-1}$이라 하자.

1. $c = \iota\bigl(2\cos(2\pi / 7)\bigr)$임을 보여라.
2. $c^3 + c^2 - 2c - 1 = 0$임을 보여라.
3. $\omega_7 \notin \operatorname{Con}$이고 $\omega_{14} \notin \operatorname{Con}$임을 보여라.
:::

:::solution
1. [[roots-of-unity|1 의 n제곱근]]의 (2)에 의해 $\omega \in \mu_7 \subseteq \mathbb{T}$이므로 $|\omega| = 1$이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $\omega\overline{\omega} = 1$, 곧 $\omega^{-1} = \overline{\omega}$이다. [[complex-conjugate|켤레복소수]]의 (3)에 의해 $c = \omega + \overline{\omega} = 2\operatorname{Re}\omega$이다. $\omega = \exp(i\,\iota(2\pi / 7))$이므로 [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $\operatorname{Re}\omega = \cos(2\pi / 7)$이고, $c = \iota(2\cos(2\pi / 7))$이다.

2. $\omega^{-1}$을 $\bar\omega$ 대신 거듭제곱으로 쓰면 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)에 의해
   $$
   \begin{aligned}
   c^2 &= \omega^2 + 2 + \omega^{-2}, \\
   c^3 &= \omega^3 + 3\omega + 3\omega^{-1} + \omega^{-3}
   \end{aligned}
   $$
   이므로
   $$
   \begin{aligned}
   &c^3 + c^2 - 2c - 1 \\
   &\quad = \omega^{-3} + \omega^{-2} + \omega^{-1} + 1 \\
   &\qquad + \omega + \omega^2 + \omega^3
   \end{aligned}
   $$
   이다. 양변에 $\omega^3$을 곱하면 오른쪽은 $\sum_{k=0}^{6} \omega^k$이고, 1 의 n제곱근의 (2), (6)에 의해 $\omega^k = \omega_7^k$이며 이 합은 $0$이다. $\omega^3 \ne 0$이므로 $c^3 + c^2 - 2c - 1 = 0$이다.

3. $g = X^3 + X^2 - 2X - 1 \in \mathbb{Z}[X]$의 유리수 근의 후보는 [[irreducible-cubic-roots-are-not-constructible|기약 삼차식의 근은 작도할 수 없다]]의 (4)에 의해 $\pm 1$뿐인데 $g(1) = -1$, $g(-1) = 1$이므로 $g$는 $\mathbb{Q}$ 위에서 기약이다. 2에 의해 $c$는 $g^{\iota}$의 근이므로 같은 항목의 (3)에 의해 $c \notin \operatorname{Con}$이다. $\iota(\cos(2\pi / 7)) = \iota(1/2)\,c$이므로 [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (1), (2)에 의해 $\iota(\cos(2\pi / 7)) \notin \operatorname{Con}$이다(들었다면 $c = \iota(2)\,\iota(\cos(2\pi / 7))$도 들었을 것이다). [[constructible-angles|작도할 수 있는 각]]의 (5)의 (i)에 의해 $\omega_7 \notin \operatorname{Con}$이고, (5)의 (iii)에 의해 $\omega_{14} \notin \operatorname{Con}$이다.
:::

:::exercise[코사인이 유리수인 각의 삼등분]
$c$가 유리수이고 $\theta$가 $\cos\theta = c$인 실수라 하자. $f = 4X^3 - 3X - c \in \mathbb{Q}[X]$로 둔다.

1. 각 $\theta$를 작도할 수 있음을 보여라.
2. 각 $\theta / 3$을 작도할 수 있는 것은 정확히 $f$가 $\mathbb{Q}$ 위에서 기약이 아닐 때임을 보여라.
3. $c = \tfrac{1}{4}$이면 각 $\theta / 3$을 작도할 수 없고, $c = -\tfrac{11}{16}$이면 작도할 수 있음을 보여라.
:::

:::solution
1. [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (2)에 의해 $\iota(c) = \iota(\cos\theta) \in \operatorname{Con}$이므로, [[constructible-angles|작도할 수 있는 각]]의 (1)에 의해 각 $\theta$를 작도할 수 있다.

2. $x = \cos(\theta / 3)$으로 두면 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (4)에 의해 $4x^3 - 3x = \cos\theta = c$이므로 $x$는 $f$의 실근이고, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (iii)에 의해 $\iota(x)$는 $f^{\iota}$의 근이다. 작도할 수 있는 각의 (1)에 의해 각 $\theta / 3$을 작도할 수 있는 것은 정확히 $\iota(x) \in \operatorname{Con}$일 때이다.

   $f$가 기약이면 [[irreducible-cubic-roots-are-not-constructible|기약 삼차식의 근은 작도할 수 없다]]의 (3)에 의해 $\iota(x) \notin \operatorname{Con}$이다. $f$가 기약이 아니면 문제 '기약이 아닌 유리수 계수 삼차식의 근'의 2에 의해 $f^{\iota}$의 근은 모두 $\operatorname{Con}$의 원소이고, 특히 $\iota(x) \in \operatorname{Con}$이다.

3. [[irreducible-polynomial|기약 다항식]]의 (3)의 (iii)에 의해 $f$가 기약인 것은 정확히 $0$이 아닌 유리수배가 기약일 때이므로, 분모를 없앤 정수 계수 다항식으로 판정한다.

   $c = \tfrac{1}{4}$이면 $4f = 16X^3 - 12X - 1$이다. 기약 삼차식의 근은 작도할 수 없다의 (4)에 의해 유리수 근의 후보는 $\pm 1$, $\pm\tfrac{1}{2}$, $\pm\tfrac{1}{4}$, $\pm\tfrac{1}{8}$, $\pm\tfrac{1}{16}$이고, 그 값은 차례로
   $$
   \begin{gathered}
   3, \ -5, \ -5, \ 3, \ -\tfrac{15}{4}, \ \tfrac{7}{4}, \\
   -\tfrac{79}{32}, \ \tfrac{15}{32}, \ -\tfrac{447}{256}, \ -\tfrac{65}{256}
   \end{gathered}
   $$
   로 모두 $0$이 아니다(순서는 $1, -1, \tfrac{1}{2}, -\tfrac{1}{2}, \tfrac{1}{4}, -\tfrac{1}{4}, \tfrac{1}{8}, -\tfrac{1}{8}, \tfrac{1}{16}, -\tfrac{1}{16}$). 따라서 $4f$는 기약이고, 2에 의해 각 $\theta / 3$을 작도할 수 없다.

   $c = -\tfrac{11}{16}$이면 $16f = 64X^3 - 48X + 11$이고, 전개하면
   $$
   \begin{aligned}
   &(4X - 1)(16X^2 + 4X - 11) \\
   &\quad = 64X^3 - 48X + 11
   \end{aligned}
   $$
   이므로 $16f$는 기약이 아니다. 따라서 $f$도 기약이 아니고, 2에 의해 각 $\theta / 3$을 작도할 수 있다.
:::
