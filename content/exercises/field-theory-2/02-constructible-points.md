---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-16
---

:::exercise[−1 과 i 를 지나는 직선과 원점 중심의 원]
$\mathcal{A}$를 $-1$, $i$를 지나는 직선, $\mathcal{B}$를 중심이 $0$이고 $1 + i$를 지나는 원이라 하고, $K = \iota(\mathbb{Q})(i)$라 하자.

1. [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 (1)의 $p$, $r$와 (2)의 $e$를 구하고, $\mathcal{A}$와 $\mathcal{B}$의 방정식을 적어라.
2. $z \in \mathcal{A} \cap \mathcal{B}$이면 $z^2 + (1 - i)z - 2i = 0$임을 보여라.
3. $\mathcal{A} \cap \mathcal{B}$의 원소를 모두 구하고, 그것들이 $K(\iota(\sqrt{3}))$의 원소임을 보여라.
:::

:::solution
1. 두 점으로 정하는 직선과 원의 (1)을 $a = -1$, $b = i$에 쓰면 [[complex-conjugate|켤레복소수]]의 (1)에 의해 $\overline{a} = -1$, $\overline{b} = -i$이므로 $p = -i + 1 = 1 - i$, $\overline{p} = 1 + i$이고
   $$
   \begin{aligned}
   r &= pa - \overline{p}\,\overline{a} \\
   &= (-1 + i) - (-1 - i) = 2i
   \end{aligned}
   $$
   이다. 따라서 $\mathcal{A}$는 $(1 - i)z - (1 + i)\overline{z} = 2i$인 복소수 $z$ 전체이다. (2)를 중심 $0$, $b = 1 + i$에 쓰면 $e = 0 - (1 + i)(1 - i) = -2$이므로, $\mathcal{B}$는 $z\overline{z} - 2 = 0$인 복소수 $z$ 전체이다.

2. $z \in \mathcal{A}$이면 1의 방정식을 $1 + i \ne 0$으로 나누어
   $$
   \begin{aligned}
   \overline{z} &= \frac{1 - i}{1 + i} z - \frac{2i}{1 + i} \\
   &= -iz - (1 + i)
   \end{aligned}
   $$
   를 얻는다($(1 - i)/(1 + i) = (1 - i)^2/2 = -i$, $2i/(1 + i) = i(1 - i) = 1 + i$). $z \in \mathcal{B}$이므로 $z\overline{z} = 2$에 넣으면 $-iz^2 - (1 + i)z - 2 = 0$이고, 양변에 $i$를 곱하면 $z^2 + (1 - i)z - 2i = 0$이다.

3. $\mathcal{A}$의 점은 실수 $t$로 $-1 + \iota(t)(i + 1)$, 곧 $x = t - 1$로 두면 $x + (x + 1)i$의 꼴이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $z\overline{z} = \iota(|z|^2)$이므로, 이 점이 $\mathcal{B}$에 있는 것은 정확히 $x^2 + (x + 1)^2 = 2$, 곧 $2x^2 + 2x - 1 = 0$일 때이다. $x_{\pm} = \tfrac{-1 \pm \sqrt{3}}{2}$로 두면 $x_+ + x_- = -1$, $x_+ x_- = \tfrac{1 - 3}{4} = -\tfrac{1}{2}$이므로 $2x^2 + 2x - 1 = 2(x - x_+)(x - x_-)$이고, 이것이 $0$인 것은 정확히 $x = x_+$이거나 $x = x_-$일 때이다. 따라서
   $$
   \begin{aligned}
   \mathcal{A} \cap \mathcal{B} = \Bigl\{&\tfrac{\sqrt{3} - 1}{2} + \tfrac{\sqrt{3} + 1}{2} i, \\
   &\tfrac{-\sqrt{3} - 1}{2} + \tfrac{1 - \sqrt{3}}{2} i\Bigr\}
   \end{aligned}
   $$
   이다. 두 원소는 $\iota(1/2)$, $\iota(\sqrt{3})$, $i$에서 덧셈과 곱셈으로 얻어지므로, 이 셋을 원소로 갖는 체 $K(\iota(\sqrt{3}))$의 원소이다. 2의 이차방정식으로 보면 [[degree-two-extension|차수가 2인 확대]]의 (4)의 $\delta = 2z + (1 - i)$에서 $\delta^2 = (1 - i)^2 + 8i = 6i \in K$이고, 위의 두 점에서 $\delta$는 각각 $\iota(\sqrt{3})(1 + i)$와 $-\iota(\sqrt{3})(1 + i)$이다. $K$는 [[conjugation-closed-subfield|켤레에 닫힌 부분체]]의 (2), (3)의 (i)에 의해 켤레에 닫혀 있으므로($\overline{i} = -i \in K$), 이것은 [[intersections-lie-in-a-quadratic-extension|교점은 이차 확대 안에 있다]]의 (2)의 $\delta$의 한 예이다.
:::

:::exercise[세 점에서 한 번에 작도할 수 있는 점과 없는 점]
$\Sigma = \{0, 1, i\}$라 하자.

1. $1 + i$가 $\Sigma$에서 바로 작도할 수 있는 점임을 보여라.
2. $m = (1 + i)/2$는 $\Sigma$로 그은 원 위에 없고, $\Sigma$로 그은 직선 가운데 $m$을 원소로 갖는 것은 하나뿐임을 보여라. 따라서 $m$은 $\Sigma$에서 바로 작도할 수 있는 점이 아니다.
3. $m$이 $\Sigma$에서 작도할 수 있는 점임을 작도 열을 적어 보여라.
:::

:::solution
[[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]과 [[constructible-point|작도할 수 있는 점]]의 정의를 쓴다.

1. $|(1 + i) - 1| = |i| = 1 = |0 - 1|$이고 $|(1 + i) - i| = 1 = |0 - i|$이므로 $1 + i$는 중심이 $1$이고 $0$을 지나는 원과 중심이 $i$이고 $0$을 지나는 원 위에 있다. 두 원은 $\Sigma$로 그은 원이고, 중심이 다르므로 두 점으로 정하는 직선과 원의 (5)에 의해 서로 다르다. 따라서 $1 + i$는 $\Sigma$에서 바로 작도할 수 있다.

2. $\Sigma$로 그은 원은 중심이 $\Sigma$의 한 점이고 $\Sigma$의 다른 한 점을 지나는 원이다. 중심 $0$이면 반지름은 $1$이고, 중심 $1$이면 $|0 - 1| = 1$이거나 $|i - 1| = \sqrt{2}$, 중심 $i$이면 $1$이거나 $\sqrt{2}$이다. 그런데
   $$
   |m| = |m - 1| = |m - i| = \tfrac{\sqrt{2}}{2}
   $$
   이고($m - 1 = \tfrac{-1 + i}{2}$, $m - i = \tfrac{1 - i}{2}$), $\tfrac{\sqrt{2}}{2}$는 $1$도 $\sqrt{2}$도 아니므로 $m$은 $\Sigma$로 그은 원 위에 없다.

   $\Sigma$로 그은 직선은 $\Sigma$의 서로 다른 두 점 $a$, $b$로 정한 여섯 개이다. $0$, $1$을 지나는 직선과 $1$, $0$을 지나는 직선의 점은 $\iota(t)$나 $1 - \iota(t)$의 꼴로 실수인 복소수이고, $0$, $i$와 $i$, $0$을 지나는 직선의 점은 $\iota(t)i$나 $i - \iota(t)i$의 꼴로 실수부가 $0$이다. $m$은 실수부와 허수부가 모두 $\tfrac{1}{2}$이므로 이 넷 위에 없다. $1$, $i$를 지나는 직선의 점은 $1 + \iota(t)(i - 1) = (1 - t) + ti$이고, $i$, $1$을 지나는 직선의 점은 $i + \iota(t)(1 - i) = t + (1 - t)i$이다. 실수 $t$를 $1 - t$로 바꾸면 한쪽의 꼴이 다른 쪽의 꼴이 되므로 두 직선은 같은 집합이고, $t = \tfrac{1}{2}$에서 $m$을 원소로 갖는다. 따라서 $m$을 원소로 갖는 $\Sigma$로 그은 직선과 원은 이 직선 하나뿐이고, 서로 다른 둘이 없으므로 $m$은 $\Sigma$에서 바로 작도할 수 있는 점이 아니다.

3. $z_1 = 1 + i$, $z_2 = m$으로 둔다. 1에 의해 $z_1$은 $\Sigma$에서 바로 작도할 수 있다. $m = \iota(1/2)(1 + i)$이므로 $m$은 $0$, $1 + i$를 지나는 직선 위에 있고, 2에 의해 $1$, $i$를 지나는 직선 위에 있다. $0$은 첫째 직선 위에 있지만, $(1 - t) + ti = 0$이려면 $t = 1$이고 $t = 0$이어야 하므로 둘째 직선 위에 있지 않다. 따라서 두 직선은 $\Sigma \cup \{z_1\}$로 그은 서로 다른 직선이고, $z_2$는 $\Sigma \cup \{z_1\}$에서 바로 작도할 수 있다. $z_1, z_2$는 $\Sigma$에서 $m$에 이르는 작도 열이다.
:::

:::exercise[직선 위의 두 점으로 다시 그은 직선]
$a$, $b$가 서로 다른 복소수이고 $\mathcal{L}$이 $a$, $b$를 지나는 직선이라 하자.

1. $c$, $d$가 $\mathcal{L}$의 서로 다른 두 원소이면 $c$, $d$를 지나는 직선은 $\mathcal{L}$임을 보여라.
2. 서로 다른 두 직선이 공통으로 갖는 복소수는 많아야 하나임을 보여라.
:::

:::solution
1. $c = a + \iota(s)(b - a)$, $d = a + \iota(u)(b - a)$인 실수 $s$, $u$가 있다. $s = u$이면 $c = d$이므로 $s \ne u$이다. 실수 $t$에 대하여 [[complex-field|복소수체]]의 (2)에 의해
   $$
   \begin{aligned}
   &c + \iota(t)(d - c) \\
   &\quad = a + \iota\bigl(s + t(u - s)\bigr)(b - a)
   \end{aligned}
   $$
   이므로 $c$, $d$를 지나는 직선의 점은 모두 $\mathcal{L}$의 원소이다. 거꾸로 $\mathcal{L}$의 점 $a + \iota(v)(b - a)$에서 $t = (v - s)/(u - s)$로 두면 $s + t(u - s) = v$이므로 그 점은 $c + \iota(t)(d - c)$이다. 따라서 두 집합은 같다.

2. 두 직선 $\mathcal{L}_1$, $\mathcal{L}_2$가 서로 다른 두 복소수 $c$, $d$를 모두 원소로 가지면, 1에 의해 $\mathcal{L}_1$과 $\mathcal{L}_2$는 둘 다 $c$, $d$를 지나는 직선과 같으므로 $\mathcal{L}_1 = \mathcal{L}_2$이다. 따라서 서로 다른 두 직선의 공통 원소는 많아야 하나이다.
:::

:::exercise[실수의 제곱근을 붙인 체의 켤레]
$K$가 켤레에 닫힌 $\mathbb{C}$의 부분체이고, $d \in K$는 실수인 복소수이며, 복소수 $\beta$가 $\beta^2 = d$를 만족한다고 하자.

1. $\overline{\beta} = \beta$이거나 $\overline{\beta} = -\beta$임을 보이고, $K(\beta)$가 켤레에 닫혀 있음을 보여라.
2. $\iota(\mathbb{Q})(i)(\iota(\sqrt{3}))$이 켤레에 닫혀 있음을 보여라.
:::

:::solution
1. [[degree-two-extension|차수가 2인 확대]]의 (2)에 의해 $\beta$는 $K$ 위에서 대수적이다. [[complex-conjugate|켤레복소수]]의 (2), (4)에 의해 $\overline{\beta}^2 = \overline{\beta^2} = \overline{d} = d$이므로
   $$
   (\overline{\beta} - \beta)(\overline{\beta} + \beta) = \overline{\beta}^2 - \beta^2 = 0
   $$
   이고, $\mathbb{C}$는 체이므로 $\overline{\beta} = \beta$이거나 $\overline{\beta} = -\beta$이다. 어느 경우에도 $\overline{\beta} \in K(\beta)$이므로, [[conjugation-closed-subfield|켤레에 닫힌 부분체]]의 (3)의 (i)을 $n = 1$, $\alpha_1 = \beta$에 쓰면 $K(\beta)$는 켤레에 닫혀 있다.

2. 켤레에 닫힌 부분체의 (2)에 의해 $\iota(\mathbb{Q})$는 켤레에 닫혀 있고, $i^2 = -1 \in \iota(\mathbb{Q})$는 실수인 복소수이므로 1에 의해 $\iota(\mathbb{Q})(i)$는 켤레에 닫혀 있다. $\iota(\sqrt{3})^2 = \iota(3)$은 $\iota(\mathbb{Q})(i)$의 실수인 원소이므로, 1을 한 번 더 쓰면 $\iota(\mathbb{Q})(i)(\iota(\sqrt{3}))$은 켤레에 닫혀 있다.
:::

:::exercise[√3 을 더한 세 점에서의 작도]
$\Sigma = \{0, 1, \iota(\sqrt{3})\}$이고 $F = \iota(\mathbb{Q})(\iota(\sqrt{3}))$이라 하자.

1. $F$가 켤레에 닫혀 있고 $\Sigma \subseteq F$임을 보여라.
2. $\Sigma$에서 작도할 수 있는 점 $z$마다 $z$는 $F$ 위에서 대수적이고 $[F(z) : F] = 2^j$인 $0$ 이상인 정수 $j$가 있음을 보여라.
3. $c = \iota(\sqrt[3]{2})$에 대하여 $[F(c) : F] = 3$임을 보이고, $c$가 $\Sigma$에서 작도할 수 있는 점이 아님을 보여라.
:::

:::solution
1. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $\iota(\mathbb{R})$는 $\iota(\mathbb{Q})$를 포함하는 $\mathbb{C}$의 부분체이고 $\iota(\sqrt{3})$을 원소로 가지므로, [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $F \subseteq \iota(\mathbb{R})$이다. 따라서 $F$의 원소는 모두 실수인 복소수이고, [[conjugation-closed-subfield|켤레에 닫힌 부분체]]의 (2)에 의해 $F$는 켤레에 닫혀 있다. $0, 1 \in \iota(\mathbb{Q}) \subseteq F$이고 $\iota(\sqrt{3}) \in F$이므로 $\Sigma \subseteq F$이다.

2. 1과 [[constructible-points-lie-in-quadratic-towers|작도할 수 있는 점은 이차 탑 안에 있다]]의 (2)에 의해 $z$는 $F$ 위의 이차 탑 안에 있고, [[degree-in-a-quadratic-tower|이차 탑의 차수]]의 (4)에 의해 결론이 따른다.

3. [[quadratic-tower-examples|이차 탑의 예]]의 (4)에 의해 $c$의 $\iota(\mathbb{Q})$ 위의 최소다항식은 $X^3 - \iota(2)$이고 $[\iota(\mathbb{Q})(c) : \iota(\mathbb{Q})] = 3$이다. 단순 대수적 확대의 (6)에 의해 $c$는 $F$ 위에서 대수적이고 $[F(c) : F] \le 3$이다. [[tower-law|차수의 곱셈 공식]]의 (2)를 $\iota(\mathbb{Q}) \subseteq F \subseteq F(c)$에 쓰면
   $$
   [F(c) : \iota(\mathbb{Q})] = [F(c) : F] \cdot 2
   $$
   이다. 여기서 $[F : \iota(\mathbb{Q})] = 2$는 [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)을 $n = 2$, $p = 3$에 쓰고 ℂ 안의 분해체의 (2)의 (ii)로 옮겨 $X^2 - \iota(3)$이 $\iota(\mathbb{Q})$ 위의 모닉 기약 다항식임을 얻은 뒤, [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (5)와 단순 대수적 확대의 (3)의 (iii)을 쓴 것이다. $\iota(\mathbb{Q})(c) \subseteq F(c)$이므로 차수의 곱셈 공식의 (3)의 (i)에 의해 $3$은 $[F(c) : F] \cdot 2$를 나눈다. $[F(c) : F]$는 $1$, $2$, $3$ 가운데 하나인데 $1 \cdot 2 = 2$와 $2 \cdot 2 = 4$는 $3$의 배수가 아니므로 $[F(c) : F] = 3$이다. $3$은 $0$ 이상인 어떤 정수 $j$에 대해서도 $2^j$가 아니므로, 2에 의해 $c$는 $\Sigma$에서 작도할 수 있는 점이 아니다.
:::

:::exercise[1 과 i 위의 정삼각형의 꼭짓점]
$\mathcal{C}_1$을 중심이 $1$이고 $i$를 지나는 원, $\mathcal{C}_2$를 중심이 $i$이고 $1$을 지나는 원이라 하자.

1. $\mathcal{C}_1 \cap \mathcal{C}_2 = \{c(1 + i) : c = \tfrac{1 - \sqrt{3}}{2} \text{ 또는 } c = \tfrac{1 + \sqrt{3}}{2}\}$임을 보이고, 이 두 점이 $\operatorname{Con}$의 원소임을 보여라.
2. $\alpha = \tfrac{1 - \sqrt{3}}{2}(1 + i)$에 대하여 $\alpha^4$을 구하고, $[\iota(\mathbb{Q})(\alpha) : \iota(\mathbb{Q})] = 4$임을 보여라.
:::

:::solution
1. $z = x + yi$($x$, $y$는 실수)라 하자. [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 정의에 의해 $z \in \mathcal{C}_1 \cap \mathcal{C}_2$인 것은 정확히 $|z - 1|^2 = |z - i|^2 = |i - 1|^2 = 2$일 때이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 첫째 등식은 $(x - 1)^2 + y^2 = x^2 + (y - 1)^2$, 곧 $x = y$이고, 그러면 둘째 등식은 $x^2 + (x - 1)^2 = 2$, 곧 $2x^2 - 2x - 1 = 0$이다. $c_{\pm} = \tfrac{1 \pm \sqrt{3}}{2}$로 두면 $c_+ + c_- = 1$, $c_+ c_- = -\tfrac{1}{2}$이므로 $2x^2 - 2x - 1 = 2(x - c_+)(x - c_-)$이고, 이것이 $0$인 것은 정확히 $x = c_+$이거나 $x = c_-$일 때이다. 따라서 교점은 말한 두 점이다.

   [[basic-constructions|기본 작도]]의 (5)에 의해 $i \in \operatorname{Con}$이고 [[constructible-point|작도할 수 있는 점]]의 (4)의 (i)에 의해 $1 \in \operatorname{Con}$이다. 기본 작도의 (2)를 $a = 1$, $b = i$에 쓰면 $1 + \nu_{\pm}(i - 1) \in \operatorname{Con}$이고,
   $$
   \begin{aligned}
   1 + \nu_{+}(i - 1) &= \tfrac{1 - \sqrt{3}}{2}(1 + i), \\
   1 + \nu_{-}(i - 1) &= \tfrac{1 + \sqrt{3}}{2}(1 + i)
   \end{aligned}
   $$
   이다(직접 전개한다). 따라서 두 교점은 $\operatorname{Con}$의 원소이다.

2. $c = \tfrac{1 - \sqrt{3}}{2}$이면 $c^2 = \tfrac{4 - 2\sqrt{3}}{4} = \tfrac{2 - \sqrt{3}}{2}$이고 $(1 + i)^2 = 2i$이므로 $\alpha^2 = (2 - \sqrt{3})i$, $\alpha^4 = -(2 - \sqrt{3})^2 = -7 + 4\sqrt{3}$이다. $F = \iota(\mathbb{Q})$, $L = F(\alpha)$로 둔다. 1에 의해 $\alpha \in \operatorname{Con}$이므로 [[constructible-points-lie-in-quadratic-towers|작도할 수 있는 점은 이차 탑 안에 있다]]의 (4)에 의해 $\alpha$는 $F$ 위에서 대수적이다. $\alpha$는 근호가 $i$, $\iota(\sqrt{3})$인 $F$의 이차 탑의 꼭대기 $F(i, \iota(\sqrt{3}))$에 들므로, [[degree-in-a-quadratic-tower|이차 탑의 차수]]의 (1), (3)에 의해 $[L : F]$는 $4$를 나눈다.

   한편 $\iota(\sqrt{3}) = \iota(1/4)(\alpha^4 + 7) \in L$이므로 $K = F(\iota(\sqrt{3})) \subseteq L$이다([[simple-algebraic-extension|단순 대수적 확대]]의 (1)). 문제 '√3 을 더한 세 점에서의 작도'의 1과 3에서 본 것처럼 $K \subseteq \iota(\mathbb{R})$이고 $[K : F] = 2$이다. $\alpha$는 허수부가 $c \ne 0$이므로 실수인 복소수가 아니고 $\alpha \notin K$, 따라서 $K \ne L$이다. [[tower-law|차수의 곱셈 공식]]의 (3)의 (i), (ii)에 의해 $[L : K] \ge 2$이고 $[L : F] = [L : K] \cdot 2 \ge 4$이다. $[L : F]$는 $4$를 나누므로 $[L : F] = 4$이다.
:::

:::exercise[같은 직선을 두 번 쓰지 못하게 하는 까닭]
"바로 작도할 수 있는 점"의 정의에서 "서로 다른 두 개"를 빼고, $\Sigma$로 그은 직선이나 원 하나 위에 있기만 하면 바로 작도할 수 있다고 정했다고 하자. 이렇게 바꾼 정의로는 $\iota(\sqrt[3]{2})$가 $\{0, 1\}$에서 바로 작도할 수 있는 점이 됨을 보이고, 실제로는 $\iota(\sqrt[3]{2}) \notin \operatorname{Con}$임을 보여라.
:::

:::solution
$0$, $1$을 지나는 직선은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 정의에 의해 $0 + \iota(t)(1 - 0) = \iota(t)$($t$는 실수) 전체, 곧 $\iota(\mathbb{R})$이다. 이것은 $\{0, 1\}$로 그은 직선이고 $\iota(\sqrt[3]{2})$를 원소로 가지므로, 바꾼 정의로는 $\iota(\sqrt[3]{2})$가 $\{0, 1\}$에서 바로 작도할 수 있는 점이 된다. 같은 까닭으로 모든 실수 $x$의 $\iota(x)$가 그렇게 된다.

실제 정의에서는 [[quadratic-tower-examples|이차 탑의 예]]의 (4)에 의해 $\iota(\sqrt[3]{2})$의 $\iota(\mathbb{Q})$ 위의 차수가 $3$이고, $3$은 $0$ 이상인 어떤 정수 $j$에 대해서도 $2^j$가 아니므로, [[constructible-points-lie-in-quadratic-towers|작도할 수 있는 점은 이차 탑 안에 있다]]의 (4)에 의해 $\iota(\sqrt[3]{2}) \notin \operatorname{Con}$이다. 직선이나 원 하나는 무한히 많은 점을 갖지만, 서로 다른 두 직선과 원의 교점은 [[intersections-lie-in-a-quadratic-extension|교점은 이차 확대 안에 있다]]의 (2)처럼 이차방정식 하나로 묶인다. 정의의 "서로 다른 두 개"가 이것을 보장한다.
:::
