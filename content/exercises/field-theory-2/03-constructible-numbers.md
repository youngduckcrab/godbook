---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-16
---

:::exercise[겹제곱근을 좌표로 갖는 점]
$x = \sqrt{2 + \sqrt{3}}$, $y = \sqrt{2 - \sqrt{3}}$이고 $z = x + yi$라 하자.

1. $x$, $y$가 뜻을 갖는 실수임을 확인하고, $z \in \operatorname{Con}$임을 보여라.
2. $xy = 1$임을 보이고, $z^2$과 $|z|$를 구하라.
:::

:::solution
1. $3 < 4 = 2^2$이고 $0 \le 2$이므로 [[nth-root|n제곱근]]의 (5)의 (ii)와 (3)의 (ii)에 의해 $\sqrt{3} < 2$이다. 따라서 $0 \le 2 + \sqrt{3}$이고 $0 \le 2 - \sqrt{3}$이며, $x$와 $y$는 뜻을 갖는다.

   [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (2)에 의해 $\iota(2), \iota(3) \in \operatorname{Con}$이다. [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (1)에 의해 $\iota(\sqrt{3}) \in \operatorname{Con}$이고, 작도할 수 있는 점은 체를 이룬다의 (1)에 의해 $\iota(2 + \sqrt{3})$과 $\iota(2 - \sqrt{3})$이 $\operatorname{Con}$의 원소이다. 작도할 수 있는 점의 제곱근의 (1)을 한 번 더 쓰면 $\iota(x), \iota(y) \in \operatorname{Con}$이다. $\operatorname{Re} z = x$, $\operatorname{Im} z = y$이므로 [[constructible-coordinates|작도할 수 있는 점과 그 좌표]]의 (1)에 의해 $z \in \operatorname{Con}$이다.

2. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $xy = \sqrt{(2 + \sqrt{3})(2 - \sqrt{3})} = \sqrt{4 - 3} = \sqrt{1} = 1$이다. 따라서
   $$
   \begin{aligned}
   z^2 &= x^2 - y^2 + 2xy\, i \\
   &= (2 + \sqrt{3}) - (2 - \sqrt{3}) + 2i \\
   &= 2\sqrt{3} + 2i
   \end{aligned}
   $$
   이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $|z|^2 = x^2 + y^2 = 4$이고 $0 \le |z|$이므로, 제곱근의 존재의 (1)의 유일성에 의해 $|z| = 2$이다.
:::

:::exercise[네 실수의 작도 가능성]
다음 실수 $x$마다 $\iota(x) \in \operatorname{Con}$인지 판정하라.

1. $x = \sqrt{5 + 2\sqrt{6}}$
2. $x = \sqrt[8]{7}$
3. $x = \sqrt[6]{9}$
4. $x = \sqrt[3]{7 + 5\sqrt{2}}$
:::

:::solution
아래에서 $F = \iota(\mathbb{Q})$이고, 제곱근과 $n$제곱근의 값은 [[square-root-exists|제곱근의 존재]]의 (1)과 [[nth-root|n제곱근]]의 (1)의 유일성("$0$ 이상이고 $n$제곱이 같으면 같다")으로 확인한다.

1. 제곱근의 존재의 (2)에 의해 $\sqrt{2}\sqrt{3} = \sqrt{6}$이므로 $(\sqrt{2} + \sqrt{3})^2 = 5 + 2\sqrt{6}$이고, $0 \le \sqrt{2} + \sqrt{3}$이므로 $x = \sqrt{2} + \sqrt{3}$이다. [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (1)에 의해 $\iota(\sqrt{2}), \iota(\sqrt{3}) \in \operatorname{Con}$이고, [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (1)에 의해 $\iota(x) = \iota(\sqrt{2}) + \iota(\sqrt{3}) \in \operatorname{Con}$이다. 답: 작도할 수 있다.

2. $a = \sqrt{\sqrt{\sqrt{7}}}$로 두면 $0 \le a$이고 $a^8 = \bigl((a^2)^2\bigr)^2 = 7$이므로 $a = \sqrt[8]{7}$이다. 작도할 수 있는 점의 제곱근의 (1)을 $\iota(7)$, $\iota(\sqrt{7})$, $\iota(\sqrt{\sqrt{7}})$에 차례로 쓰면 $\iota(x) \in \operatorname{Con}$이다. 답: 작도할 수 있다.

3. $b = \sqrt[3]{3}$이면 $0 \le b$이고 $b^6 = (b^3)^2 = 9$이므로 $x = \sqrt[6]{9} = b$이다. [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)을 $n = 3$, $p = 3$에 쓰고 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (ii)로 옮기면 $X^3 - \iota(3)$은 $F$ 위의 모닉 기약 다항식이고, [[power-of-a-complex-number|복소수의 거듭제곱]]의 (5)에 의해 $\iota(b)$는 그 근이다. [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (5)에 의해 이것이 $\iota(b)$의 최소다항식이므로 $\iota(x)$의 $F$ 위의 차수는 $3$이다. $3$은 어떤 $j$에 대해서도 $2^j$가 아니므로 [[degree-of-a-constructible-point|작도할 수 있는 점의 차수]]의 (4)에 의해 $\iota(x) \notin \operatorname{Con}$이다. 답: 작도할 수 없다. 근호 안이 $9$로 짝수 번 제곱근처럼 보여도, 값은 $\sqrt[3]{3}$이다.

4. $(1 + \sqrt{2})^3 = 1 + 3\sqrt{2} + 3 \cdot 2 + 2\sqrt{2} = 7 + 5\sqrt{2}$이고 $0 \le 1 + \sqrt{2}$이므로 $x = 1 + \sqrt{2}$이다. 1과 같은 까닭으로 $\iota(x) \in \operatorname{Con}$이다. 답: 작도할 수 있다. 세제곱근이 있어도 값이 이차 탑 안에 있을 수 있다.
:::

:::exercise[작도할 수 있는 두 점을 붙인 체의 차수]
$F = \iota(\mathbb{Q})$라 하자. $z, w \in \operatorname{Con}$이면 $F(z, w)$는 $F$의 유한 확대이고 $[F(z, w) : F] = 2^j$인 $0$ 이상인 정수 $j$가 있음을 보여라.
:::

:::solution
[[constructible-iff-in-a-quadratic-tower|작도 가능성과 이차 탑]]의 (1)에 의해 $z$와 $w$는 각각 $F$ 위의 이차 탑 안에 있다. [[joining-quadratic-towers|이차 탑 잇기]]의 (2)에 의해 꼭대기 $H$가 $z$와 $w$를 모두 원소로 갖는 $F$의 이차 탑이 있다. [[degree-in-a-quadratic-tower|이차 탑의 차수]]의 (1)에 의해 $H$는 $F$의 유한 확대이고 $[H : F] = 2^k$인 $0$ 이상인 정수 $k$가 있다. [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)에 의해 $z$, $w$는 $F$ 위에서 대수적이고, 같은 항목의 (1)의 (ii)에 의해 $F(z, w) \subseteq H$이다. [[tower-law|차수의 곱셈 공식]]의 (3)의 (i)에 의해 $F(z, w)$는 $F$의 유한 확대이고 $[F(z, w) : F]$는 $2^k$의 양의 약수이다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $[F(z, w) : F] = 2^j$이고 $0 \le j \le k$인 정수 $j$가 있다.
:::

:::exercise[z⁶ = −27 의 근]
1. $z^6 + 27 = 0$인 복소수 $z$가 모두 $\operatorname{Con}$의 원소임을 보여라.
2. 그런 $z$를 모두 $x + yi$($x$, $y$는 실수)의 꼴로 구하라.
:::

:::solution
1. $\mathbb{C}[X]$에서 $(X^2 + 3)(X^4 - 3X^2 + 9) = X^6 + 27$이므로, $z^6 + 27 = 0$이면 $(z^2 + 3)(z^4 - 3z^2 + 9) = 0$이고, $\mathbb{C}$는 체이므로 $z^2 + 3 = 0$이거나 $z^4 - 3z^2 + 9 = 0$이다. [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (2)에 의해 $1$, $\iota(-3)$, $\iota(3)$, $\iota(9)$는 $\operatorname{Con}$의 원소이다. 앞의 경우 [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (3)을 $a = 1$, $b = 0$, $c = 3$에 쓰면 $z \in \operatorname{Con}$이고, 뒤의 경우 [[constructible-number-examples|작도할 수 있는 수의 예]]의 (3)을 $a = 1$, $b = -3$, $c = 9$에 쓰면 $z \in \operatorname{Con}$이다.

2. $z^2 + 3 = 0$이면 $(z / \iota(\sqrt{3}))^2 = -1$이므로 [[complex-field|복소수체]]의 (5)에 의해 $z = \pm\sqrt{3}\, i$이다.

   $z^4 - 3z^2 + 9 = 0$이면 $u = z^2$은 $u^2 - 3u + 9 = 0$을 만족한다. [[degree-two-extension|차수가 2인 확대]]의 (4)의 $\delta = 2u - 3$에서 $\delta^2 = 9 - 36 = -27$이므로, 위와 같이 $\delta = \pm 3\sqrt{3}\, i$이고 $u = \tfrac{3}{2} \pm \tfrac{3\sqrt{3}}{2} i$이다. $u_+ = \tfrac{3}{2} + \tfrac{3\sqrt{3}}{2} i$이면 $|u_+| = \sqrt{\tfrac{9}{4} + \tfrac{27}{4}} = 3$이고, [[square-root-of-a-complex-number-formula|복소수의 제곱근 공식]]의 (1)에서
   $$
   \begin{aligned}
   w &= \sqrt{\tfrac{3 + 3/2}{2}} + \sqrt{\tfrac{3 - 3/2}{2}}\, i \\
   &= \tfrac{3}{2} + \tfrac{\sqrt{3}}{2} i
   \end{aligned}
   $$
   이다($\sqrt{9/4} = 3/2$, $\sqrt{3/4} = \sqrt{3}/2$). 따라서 $z^2 = u_+$인 $z$는 $\pm\bigl(\tfrac{3}{2} + \tfrac{\sqrt{3}}{2} i\bigr)$이다. 같은 계산에서 $\operatorname{Im} u_- < 0$이므로 $s = -1$이고, $z^2 = u_-$인 $z$는 $\pm\bigl(\tfrac{3}{2} - \tfrac{\sqrt{3}}{2} i\bigr)$이다.

   따라서 $z$는
   $$
   \begin{gathered}
   \sqrt{3}\, i, \quad -\sqrt{3}\, i, \\
   \tfrac{3}{2} + \tfrac{\sqrt{3}}{2} i, \quad -\tfrac{3}{2} - \tfrac{\sqrt{3}}{2} i, \\
   \tfrac{3}{2} - \tfrac{\sqrt{3}}{2} i, \quad -\tfrac{3}{2} + \tfrac{\sqrt{3}}{2} i
   \end{gathered}
   $$
   의 여섯 수이다. 검산: $\bigl(\tfrac{3}{2} + \tfrac{\sqrt{3}}{2} i\bigr)^2 = \tfrac{9}{4} - \tfrac{3}{4} + \tfrac{3\sqrt{3}}{2} i = u_+$이다.
:::

:::exercise[거듭제곱이 작도할 수 있는 점]
$z$를 복소수라 하자.

1. $k$가 $0$ 이상인 정수이고 $z^{2^k} \in \operatorname{Con}$이면 $z \in \operatorname{Con}$임을 보여라.
2. $z^3 \in \operatorname{Con}$이고 $z^5 \in \operatorname{Con}$이면 $z \in \operatorname{Con}$임을 보여라.
3. $z^3 \in \operatorname{Con}$이지만 $z \notin \operatorname{Con}$인 $z$가 있음을 보여라.
:::

:::solution
1. $k$에 대한 귀납법으로 보인다. $k = 0$이면 $z^1 = z$이다. $k$에서 성립한다고 하고 $z^{2^{k+1}} \in \operatorname{Con}$이라 하자. [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (i)에 의해 $z^{2^{k+1}} = (z^2)^{2^k}$이므로 귀납 가정을 $z^2$에 쓰면 $z^2 \in \operatorname{Con}$이고, [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (2)에 의해 $z \in \operatorname{Con}$이다.

2. $z = 0$이면 $z \in \operatorname{Con}$이다. $z \ne 0$이면 $z^5 \ne 0$이고, 복소수의 거듭제곱의 (3)의 (i)에 의해 $(z^3)^2 = z^6 = z^5 z$이므로 $z = (z^3)^2 (z^5)^{-1}$이다. [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (1)에 의해 $z \in \operatorname{Con}$이다.

3. $z = \iota(\sqrt[3]{2})$이면 복소수의 거듭제곱의 (5)에 의해 $z^3 = \iota(2) \in \operatorname{Con}$이다(작도할 수 있는 점은 체를 이룬다의 (2)). 한편 [[quadratic-tower-examples|이차 탑의 예]]의 (4)에 의해 $z$의 $\iota(\mathbb{Q})$ 위의 차수는 $3$이므로, [[degree-of-a-constructible-point|작도할 수 있는 점의 차수]]의 (4)에 의해 $z \notin \operatorname{Con}$이다. 1과 달리 세제곱에서는 거꾸로 가지 못한다.
:::

:::exercise[정사각형과 넓이가 같은 정삼각형의 변]
$a, b \in \operatorname{Con}$이고 $a \ne b$라 하자. 한 변의 길이가 $|b - a|$인 정사각형의 넓이 $|b - a|^2$과 한 변의 길이가 $s$인 정삼각형의 넓이 $\tfrac{\sqrt{3}}{4}s^2$이 같아지는 양수 $s$를 생각한다.

1. $\tfrac{\sqrt{3}}{4}s^2 = |b - a|^2$인 양수 $s$를 $|b - a|$와 $\sqrt[4]{3}$으로 나타내라.
2. $\iota(s) \in \operatorname{Con}$임을 보이고, $0$, $\iota(s)$와 함께 정삼각형을 이루는 꼭짓점 $\iota(s)\nu_{+}$가 $\operatorname{Con}$의 원소임을 보여라($\nu_{+}$는 [[basic-constructions|기본 작도]]의 것이다).
:::

:::solution
1. $c = \sqrt[4]{3}$으로 두면 $0 < c$이고 $(c^2)^2 = 3$, $0 \le c^2$이므로 [[square-root-exists|제곱근의 존재]]의 (1)의 유일성에 의해 $c^2 = \sqrt{3}$이다. $s = 2|b - a|/c$로 두면 $0 < s$이고
   $$
   \tfrac{\sqrt{3}}{4}s^2 = \tfrac{c^2}{4} \cdot \tfrac{4|b - a|^2}{c^2} = |b - a|^2
   $$
   이다. 거꾸로 양수 $s'$이 이 등식을 만족하면 $s'^2 = 4|b - a|^2/c^2 = s^2$이고, 두 양수의 제곱이 같으므로 제곱근의 존재의 (1)의 유일성에 의해 $s' = s$이다.

2. [[constructible-coordinates|작도할 수 있는 점과 그 좌표]]의 (2)에 의해 $\iota(|b - a|) \in \operatorname{Con}$이다. [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (1)을 $\iota(3)$과 $\iota(\sqrt{3})$에 차례로 쓰면 $\iota(\sqrt{\sqrt{3}}) = \iota(c) \in \operatorname{Con}$이고, $c \ne 0$이므로 [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (1), (2)에 의해 $\iota(s) = \iota(2)\iota(|b - a|)\iota(c)^{-1} \in \operatorname{Con}$이다. $0 \ne \iota(s)$이고 둘 다 $\operatorname{Con}$의 원소이므로 기본 작도의 (2)를 $a = 0$, $b = \iota(s)$에 쓰면 $0 + \nu_{+}(\iota(s) - 0) = \iota(s)\nu_{+} \in \operatorname{Con}$이다. $|\nu_{+}| = 1$이고 $|\nu_{+} - 1| = |-\tfrac{1}{2} + \tfrac{\sqrt{3}}{2} i| = 1$이므로 세 점 사이의 거리는 모두 $s$이다.
:::
