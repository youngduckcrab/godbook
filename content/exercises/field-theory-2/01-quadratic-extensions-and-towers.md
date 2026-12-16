---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "21.5절 Exercises, 연습문제 1 (c) (p.275) — 문제 '실수의 제곱근과 i 를 더한 수'와 같은 종류(제곱근과 허수 단위의 배수를 더한 수의 ℚ 위의 최소다항식을 구하기. 출처는 √3 + √2 i)"
  - ref: judson-abstract-algebra
    loc: "21.5절 Exercises, 연습문제 22 (p.277) — 문제 '실수의 제곱근과 i 를 더한 수'의 2와 같은 발상(두 수를 붙인 체가 그 합 하나를 붙인 체와 같음을 보이기. 출처는 ℚ(√3, √7) = ℚ(√3 + √7))"
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Exercise 5.3.7 (p.79) — 문제 '두 이차 탑을 합친 탑의 차수'와 같은 발상(차수 2인 확대를 다른 체와 합칠 때 늘어나는 차수가 2일 때와 1일 때의 예를 찾기)"
  - ref: leinster-galois-theory
    loc: "2.3절, Examples 2.3.23 (i) (p.31) — 문제 '표수가 2인 체에서의 차수 2인 확대'와 같은 발상(표수가 2인 체에서는 제곱근이 하나뿐이다)"
added: 2026-12-16
---

:::exercise[두 복소수의 제곱근]
1. $u^2 = 5 - 12i$인 복소수 $u$를 모두 구하라.
2. $u^2 = -8i$인 복소수 $u$를 모두 구하라.
3. $z = -8i$에 대하여 $\sqrt{\tfrac{|z| + \operatorname{Re} z}{2}} + \sqrt{\tfrac{|z| - \operatorname{Re} z}{2}}\, i$를 제곱하면 $z$가 되지 않음을 확인하라.
:::

:::solution
[[square-root-of-a-complex-number-formula|복소수의 제곱근 공식]]의 (1)을 쓴다. 그 공식의 $w$에 대하여 $u^2 = z$인 복소수 $u$는 정확히 $w$와 $-w$이다.

1. $z = 5 - 12i$이면 $a = \operatorname{Re} z = 5$, $b = \operatorname{Im} z = -12$이고, [[modulus-of-complex-number|복소수의 절댓값]]의 정의에 의해 $|z| = \sqrt{25 + 144} = \sqrt{169}$이다. $0 \le 13$이고 $13^2 = 169$이므로 [[square-root-exists|제곱근의 존재]]의 (1)의 유일성에 의해 $|z| = 13$이다. 같은 까닭으로 $\sqrt{(13 + 5)/2} = \sqrt{9} = 3$, $\sqrt{(13 - 5)/2} = \sqrt{4} = 2$이다. $b < 0$이므로 $s = -1$이고 $w = 3 - 2i$이다. 따라서 구하는 $u$는 $3 - 2i$와 $-3 + 2i$이다. 검산: $(3 - 2i)^2 = 9 - 12i + 4i^2 = 5 - 12i$이다.

2. $z = -8i$이면 $a = 0$, $b = -8$이고 $|z| = \sqrt{0 + 64} = 8$이다. $\sqrt{(8 + 0)/2} = \sqrt{4} = 2$이고 $b < 0$이므로 $s = -1$, $w = 2 - 2i$이다. 따라서 구하는 $u$는 $2 - 2i$와 $-2 + 2i$이다. 검산: $(2 - 2i)^2 = 4 - 8i + 4i^2 = -8i$이다.

3. 주어진 수는 2의 계산에서 $2 + 2i$이고, $(2 + 2i)^2 = 4 + 8i + 4i^2 = 8i$이다. $8i \ne -8i$이므로([[complex-field|복소수체]]의 (4)) 이 수의 제곱은 $z$가 아니다. 공식에서 허수부의 부호 $s$를 $\operatorname{Im} z$의 부호에 맞춰 고르는 것이 필요하다.
:::

:::exercise[유리수 계수의 이차방정식의 근]
$K = \iota(\mathbb{Q})$라 하고, 복소수 $z$가 $2z^2 - 2z + 5 = 0$을 만족한다고 하자.

1. $\delta = 4z - 2$로 두고 $\delta^2$을 구하여, $z = \tfrac{1}{2} + \tfrac{3}{2}i$이거나 $z = \tfrac{1}{2} - \tfrac{3}{2}i$임을 보여라.
2. $K(z) = K(i)$임을 보여라.
3. $z$의 $K$ 위의 최소다항식을 구하라.
:::

:::solution
1. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)에 의해 $\iota(2)$, $\iota(-2)$, $\iota(5)$는 $K$의 원소이다. [[degree-two-extension|차수가 2인 확대]]의 (4)를 $a = 2$, $b = -2$, $c = 5$에 쓰면 $\delta = 2az + b = 4z - 2$이고
   $$
   \delta^2 = b^2 - 4ac = 4 - 40 = -36
   $$
   이다. 그러면 $(\delta / 6)^2 = -1$이므로 [[complex-field|복소수체]]의 (5)에 의해 $\delta / 6 = i$이거나 $\delta / 6 = -i$, 곧 $\delta = 6i$이거나 $\delta = -6i$이다. 같은 (4)의 $z = (\delta - b)/(2a) = (\delta + 2)/4$에 넣으면 $z = \tfrac{1}{2} + \tfrac{3}{2}i$이거나 $z = \tfrac{1}{2} - \tfrac{3}{2}i$이다.

2. 차수가 2인 확대의 (4)에 의해 $K(z) = K(\delta)$이다. $\delta = \pm 6i$이고 $\iota(6) \in K$, $\iota(6) \ne 0$이므로 $\delta$는 $K(i)$의 원소이고 $i = \pm \delta / 6$은 $K(\delta)$의 원소이다($i$는 $i^2 = -1 \in K$이므로 차수가 2인 확대의 (2)에 의해 $K$ 위에서 대수적이다). [[simple-algebraic-extension|단순 대수적 확대]]의 (1)의 가장 작다는 성질에 의해 $K(\delta) \subseteq K(i)$이고 $K(i) \subseteq K(\delta)$이다. 따라서 $K(z) = K(\delta) = K(i)$이다.

3. $z$는 $K[X]$의 모닉 다항식 $m = X^2 - X + \iota(5/2)$의 근이다($2z^2 - 2z + 5 = 0$의 양변에 $\iota(1/2)$를 곱한다). ℂ 안의 분해체의 (1)의 (ii)에 의해 $K$의 원소는 모두 실수인 복소수인데, $\operatorname{Im} z = \pm \tfrac{3}{2} \ne 0$이므로 $z \notin K$이다. [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (6)에 의해 $z$의 $K$ 위의 차수는 $1$이 아니고, 같은 항목의 (3)의 (ii)에 의해 $2$ 이하이므로 $2$이다. 따라서 같은 항목의 (3)의 (iii)에 의해 $z$의 최소다항식은 $m = X^2 - X + \iota(5/2)$이다.
:::

:::exercise[2의 거듭제곱 제곱이 밑체에 드는 수]
$F$가 $\mathbb{C}$의 부분체이고 $k$가 $0$ 이상인 정수이며, 복소수 $z$가 $z^{2^k} \in F$를 만족한다고 하자.

1. $z$가 $F$ 위의 이차 탑 안에 있고, $z$의 $F$ 위의 차수가 $2^j$이며 $0 \le j \le k$인 정수 $j$가 있음을 보여라.
2. $F = \iota(\mathbb{Q})$, $z = 1 + i$, $k = 2$일 때 1의 조건을 확인하고, $z$의 $F$ 위의 차수를 구하라.
3. $F = \iota(\mathbb{Q})$, $z = \iota(\sqrt[8]{3})$, $k = 3$일 때 1에서 만든 탑의 모든 단계의 차수가 $2$임을 보여라.
:::

:::solution
1. $k = 0$이면 $z \in F$이므로 [[quadratic-tower|이차 탑]]의 (4)에 의해 $z$는 $F$ 위의 이차 탑 안에 있다. $k \ge 1$이라 하자. $1 \le j \le k$마다 $\beta_j = z^{2^{k-j}}$로 둔다. [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (i)에 의해
   $$
   \beta_j^2 = z^{2^{k-j} \cdot 2} = z^{2^{k-j+1}}
   $$
   이므로 $\beta_1^2 = z^{2^k} \in F$이고, $2 \le j \le k$이면 $\beta_j^2 = \beta_{j-1}$이다. $F_0 = F$로 두고 $j = 1, \dots, k$의 차례로 $F_j = F_{j-1}(\beta_j)$로 둔다. 이것이 뜻을 갖는 것은 $\beta_j^2 \in F_{j-1}$이기 때문이다. $j = 1$이면 $\beta_1^2 \in F$이고, $j \ge 2$이면 $\beta_j^2 = \beta_{j-1} \in F_{j-2}(\beta_{j-1}) = F_{j-1}$이다. 그러면 [[degree-two-extension|차수가 2인 확대]]의 (2)에 의해 $\beta_j$는 $F_{j-1}$ 위에서 대수적이다. 따라서 $F_0, \dots, F_k$와 $\beta_1, \dots, \beta_k$는 $F$의 길이 $k$인 이차 탑이고, 그 꼭대기 $F_k$는 $\beta_k = z^{2^0} = z$를 원소로 갖는다. [[degree-in-a-quadratic-tower|이차 탑의 차수]]의 (3)에 의해 $z$는 $F$ 위에서 대수적이고 $[F(z) : F] = 2^j$이며 $0 \le j \le k$인 정수 $j$가 있다. [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (iii)에 의해 $[F(z) : F]$는 $z$의 $F$ 위의 차수이다.

2. $(1 + i)^2 = 1 + 2i + i^2 = 2i$이고 $(1 + i)^4 = (2i)^2 = -4 = \iota(-4) \in F$이다. $z$는 실수인 복소수가 아니므로 $z \notin F$이고([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)), $z^2 - 2z + 2 = 2i - 2 - 2i + 2 = 0$이다. 문제 '유리수 계수의 이차방정식의 근'의 3과 같은 논법으로([[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (6), (3)의 (ii), (iii)) $z$의 최소다항식은 $X^2 - 2X + \iota(2)$이고 차수는 $2$이다. 1의 탑은 근호 $2i$, $1 + i$의 탑인데, $1 + i \in F(2i)$이다($i = 2i \cdot \iota(1/2)$). 그래서 둘째 단계의 차수는 [[quadratic-tower|이차 탑]]의 (2)에 의해 $1$이고, 차수 $2$는 $2^k = 4$보다 작다.

3. [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)을 $n = 8$, $p = 3$에 쓰면 $X^8 - 3$은 $\mathbb{Q}$ 위에서 기약이고, ℂ 안의 분해체의 (2)의 (ii)에 의해 $X^8 - \iota(3)$은 $F$ 위의 모닉 기약 다항식이다. [[nth-root|n제곱근]]의 정의와 복소수의 거듭제곱의 (5)에 의해 $z^8 = \iota\bigl((\sqrt[8]{3})^8\bigr) = \iota(3)$이므로 $z$는 그 근이고, 대수적 원소와 최소다항식의 (5)에 의해 이것이 $z$의 최소다항식이다. 따라서 $[F(z) : F] = 8$이다.

   1의 탑의 근호는 $z^4$, $z^2$, $z$이고 그 꼭대기 $F_3$은 $z$를 원소로 가지므로 단순 대수적 확대의 (1)에 의해 $F(z) \subseteq F_3$이다. 이차 탑의 차수의 (1)에 의해 $[F_3 : F]$는 $2^3 = 8$을 나누고, [[tower-law|차수의 곱셈 공식]]의 (3)의 (i)에 의해 $[F(z) : F] = 8$은 $[F_3 : F]$를 나눈다. 따라서 $[F_3 : F] = 8 = 2^3$이고, 이차 탑의 차수의 (2)에 의해 세 단계의 차수가 모두 $2$이다.
:::

:::exercise[차수가 4이고 사이에 체가 있는 확대]
$F$, $K$, $L$이 $\mathbb{C}$의 부분체이고 $F \subseteq K \subseteq L$이며, $L$은 $F$의 유한 확대이고 $[L : F] = 4$라 하자.

1. $K \ne F$이고 $K \ne L$이면, $L$의 모든 원소가 $F$ 위의 이차 탑 안에 있음을 보여라.
2. $F = \iota(\mathbb{Q})$, $K = F(\iota(\sqrt{2}))$, $L = F(\iota(\sqrt[4]{2}))$일 때 1의 가정을 확인하고, 꼭대기가 $L$인 $F$의 이차 탑을 근호를 밝혀 하나 적어라.
:::

:::solution
1. [[tower-law|차수의 곱셈 공식]]의 (3)의 (i)에 의해 $K$는 $F$의 유한 확대이고 $L$은 $K$의 유한 확대이며 $4 = [L : K][K : F]$이다. 같은 (3)의 (ii)에 의해 $K \ne L$이면 $[K : F] \ne 4$이고, $K \ne F$이면 $[L : K] \ne 4$이다. $[K : F]$는 $4$를 나누는 자연수이므로 $1$, $2$, $4$ 가운데 하나이고, $[K : F] = 1$이면 $[L : K] = 4$가 되어 어긋난다. 따라서 $[K : F] = 2$이고 $[L : K] = 2$이다. [[quadratic-tower|이차 탑]]의 (3)을 사슬 $K_0 = F$, $K_1 = K$, $K_2 = L$에 쓰면 이 사슬은 근호를 갖는 $F$의 길이 $2$인 이차 탑이 되고, $L$의 모든 원소는 $F$ 위의 이차 탑 안에 있다.

2. $a = \sqrt[4]{2}$로 두면 $0 \le a^2$이고 $(a^2)^2 = a^4 = 2$이므로 [[square-root-exists|제곱근의 존재]]의 (1)의 유일성에 의해 $a^2 = \sqrt{2}$이다. 따라서 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (5)에 의해 $\iota(a)^2 = \iota(\sqrt{2})$이고 $\iota(\sqrt{2}) \in L$이며, [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $K \subseteq L$이다.

   [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)을 $p = 2$, $n = 2$와 $n = 4$에 쓰고 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (ii)로 옮기면 $X^2 - \iota(2)$와 $X^4 - \iota(2)$는 $F$ 위의 모닉 기약 다항식이고, $\iota(\sqrt{2})$와 $\iota(a)$는 각각 그 근이다. [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (5)와 단순 대수적 확대의 (3)의 (iii)에 의해 $[K : F] = 2$, $[L : F] = 4$이다. 차수의 곱셈 공식의 (3)의 (ii)에 의해 $K \ne F$이고 $K \ne L$이다.

   탑은 $F_0 = F$, $F_1 = F(\iota(\sqrt{2})) = K$, $F_2 = K(\iota(a))$와 근호 $\iota(\sqrt{2})$, $\iota(a)$로 잡는다. $\iota(\sqrt{2})^2 = \iota(2) \in F$이고 $\iota(a)^2 = \iota(\sqrt{2}) \in K$이므로 이것은 $F$의 길이 $2$인 이차 탑이다. 그 꼭대기 $F_2$는 $F$와 $\iota(a)$를 포함하므로 $L \subseteq F_2$이고, $L$은 $K$와 $\iota(a)$를 포함하므로 $F_2 \subseteq L$이다(둘 다 단순 대수적 확대의 (1)). 따라서 꼭대기는 $L$이다.
:::

:::exercise[실수의 제곱근과 i 를 더한 수]
$F = \iota(\mathbb{Q})$이고 $\alpha = \iota(\sqrt{2}) + i$라 하자. [[quadratic-tower-examples|이차 탑의 예]]의 (1)의 체 $F_2 = F(\iota(\sqrt{2}), i)$를 쓴다.

1. $\alpha^2$과 $\alpha^3$을 $x + yi$($x$, $y$는 실수)의 꼴로 구하라.
2. $i$와 $\iota(\sqrt{2})$가 $F(\alpha)$의 원소임을 보이고, $F(\alpha) = F_2$임을 보여라.
3. $\alpha$의 $F$ 위의 최소다항식을 구하라.
:::

:::solution
1. [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $(\sqrt{2})^2 = 2$이므로
   $$
   \begin{aligned}
   \alpha^2 &= 2 + 2\sqrt{2}\, i + i^2 = 1 + 2\sqrt{2}\, i, \\
   \alpha^3 &= (1 + 2\sqrt{2}\, i)(\sqrt{2} + i) \\
   &= \sqrt{2} + i + 4i + 2\sqrt{2}\, i^2 \\
   &= -\sqrt{2} + 5i
   \end{aligned}
   $$
   이다.

2. 1에 의해 $\alpha^3 + \alpha = 6i$이므로 $i = \iota(1/6)(\alpha^3 + \alpha)$이고 $\iota(\sqrt{2}) = \alpha - i$이다. $\alpha \in F_2$이므로 $\alpha$는 $F$ 위에서 대수적이고([[quadratic-tower|이차 탑]]의 (1)과 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)), $F(\alpha)$는 $F$와 $\alpha$를 포함하는 체이므로 $i$와 $\iota(\sqrt{2})$를 원소로 갖는다. 유한 확대와 대수적 확대의 (1)의 (ii)에 의해 $F_2 = F(\iota(\sqrt{2}), i) \subseteq F(\alpha)$이다. 거꾸로 $F_2$는 $F$와 $\alpha$를 포함하므로 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $F(\alpha) \subseteq F_2$이다. 따라서 $F(\alpha) = F_2$이다.

3. 2와 이차 탑의 예의 (1)에 의해 $[F(\alpha) : F] = 4$이고, 단순 대수적 확대의 (3)의 (iii)에 의해 $\alpha$의 $F$ 위의 차수는 $4$이다. 1에서
   $$
   \alpha^4 = (1 + 2\sqrt{2}\, i)^2 = -7 + 4\sqrt{2}\, i
   $$
   이므로 $\alpha^4 - 2\alpha^2 + 9 = (-7 + 4\sqrt{2}\, i) - (2 + 4\sqrt{2}\, i) + 9 = 0$이다. $X^4 - 2X^2 + \iota(9)$는 $\alpha$를 근으로 갖고 차수가 $4$인 $F$ 위의 모닉 다항식이므로, [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (3)의 (iii)에 의해 $\alpha$의 최소다항식이다.
:::

:::exercise[두 이차 탑을 합친 탑의 차수]
$F = \iota(\mathbb{Q})$라 하고, 첫째 탑을 근호가 $\iota(\sqrt{2})$ 하나인 $F$의 길이 $1$인 이차 탑, 둘째 탑을 [[quadratic-tower-examples|이차 탑의 예]]의 (3)의 탑(근호 $i$, $\omega_8$)이라 하자.

1. 두 탑을 [[joining-quadratic-towers|이차 탑 잇기]]의 (2)로 합친 탑의 근호와 각 단계의 체, 각 단계의 차수를 구하라.
2. 합친 탑의 꼭대기의 $F$ 위의 차수가 두 탑의 꼭대기의 차수의 곱 $2 \cdot 4$보다 작음을 확인하라.
:::

:::solution
1. 첫째 탑의 꼭대기는 $F(\iota(\sqrt{2})) = F_1$(이차 탑의 예의 (1)의 기호)이다. 이차 탑 잇기의 (2)에 의해 합친 탑은 근호가 $\iota(\sqrt{2})$, $i$, $\omega_8$인 $F$의 길이 $3$인 이차 탑이고, 그 체의 열은 $F$, $F_1$, $F_1(i)$, $F_1(i)(\omega_8)$이다. 이차 탑의 예의 (1)에 의해 $F_1(i) = F_2$이고 $[F_1 : F] = [F_2 : F_1] = 2$이다. 같은 항목의 (2)에 의해 $\omega_8 \in F(\omega_8) = F_2$이므로, [[quadratic-tower|이차 탑]]의 (2)에 의해 셋째 단계의 차수는 $1$이고 꼭대기는 $F_2(\omega_8) = F_2$이다. 따라서 단계의 차수는 차례로 $2$, $2$, $1$이다.

2. [[tower-law|차수의 곱셈 공식]]의 (4)에 의해 꼭대기의 차수는 $2 \cdot 2 \cdot 1 = 4$이다. 첫째 탑의 꼭대기의 차수는 $[F_1 : F] = 2$, 둘째 탑의 꼭대기는 이차 탑의 예의 (3)에 의해 $F_2$이고 그 차수는 $4$이므로, 곱은 $8$이고 $4 < 8$이다. 둘째 탑의 꼭대기가 이미 $\iota(\sqrt{2})$를 원소로 갖기 때문이다(이차 탑의 예의 (2)의 $\omega_8 + \omega_8^{-1} = \iota(\sqrt{2})$).
:::

:::exercise[표수가 2인 체에서의 차수 2인 확대]
[[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (2)를 $p = 2$, $n = 2$에 써서 얻은 원소가 $4$개인 체를 $E$라 하고, $K = \mathbb{P}_E$를 그 소체라 하자.

1. $[E : K] = 2$이고 $K = \{0, 1\}$임을 보여라.
2. $\beta \in E$이고 $\beta^2 \in K$이면 $\beta \in K$임을 보여라. 따라서 [[degree-two-extension|차수가 2인 확대]]의 (1)의 결론, 곧 "$E = K(\beta)$이고 $\beta^2 \in K$이며 $\beta \notin K$인 $\beta$가 있다"는 이 $E$, $K$에서 성립하지 않는다.
3. $\alpha \in E$, $\alpha \notin K$이면 $\alpha$의 $K$ 위의 최소다항식이 $X^2 + X + 1$임을 보이고, 차수가 2인 확대의 (1)의 $\beta = \alpha + b/2$가 여기서 뜻을 갖지 않는 까닭을 말하라.
:::

:::solution
1. 유한체의 존재와 유일성의 (2)에 의해 $\operatorname{char} E = 2$이고 $[E : \mathbb{P}_E] = 2$이다. [[order-of-a-finite-field|유한체의 원소 개수]]의 (2)의 (ii)에 의해 $|K| = 2$이고, $K$는 부분체이므로 $0$과 $1$을 원소로 가지며 체에서 $0 \ne 1$이다. 따라서 $K = \{0, 1\}$이다. 또 $\operatorname{char} E = 2$이므로 $1 + 1 = 2 \cdot 1 = 0$이다([[characteristic-of-a-ring|환의 표수]]).

2. $\beta^2 = 0$이면 체는 정역이므로 $\beta = 0 \in K$이다. $\beta^2 = 1$이면 $1 + 1 = 0$, 곧 $2\beta = 0$이므로
   $$
   \begin{aligned}
   (\beta + 1)^2 &= \beta^2 + 2\beta + 1 \\
   &= 1 + 1 = 0
   \end{aligned}
   $$
   이고, 같은 까닭으로 $\beta + 1 = 0$, 곧 $\beta = -1 = 1 \in K$이다. 따라서 $\beta^2 \in K$인 $\beta$는 모두 $K$에 들고, $\beta \notin K$이면서 $\beta^2 \in K$인 $\beta$는 없다. 그런데 $[E : K] = 2$이므로 차수가 2인 확대의 (1)의 결론은 여기서 거짓이다. 그 항목은 $\mathbb{C}$의 부분체만 다룬다.

3. $\alpha \notin K$이므로 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)과 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (6)에 의해 $\alpha$의 $K$ 위의 차수는 $[E : K] = 2$를 나누고 $1$이 아니므로 $2$이다. $K[X]$의 차수가 $2$인 모닉 다항식은 $X^2$, $X^2 + 1$, $X^2 + X$, $X^2 + X + 1$의 넷이다. 앞의 셋은 $X \cdot X$, $(X + 1)(X + 1)$($1 + 1 = 0$을 쓴다), $X(X + 1)$로 인수분해되어 기약이 아니므로, 같은 항목의 (3)의 (i)에 의해 최소다항식은 $X^2 + X + 1$이다. 그러면 $b = 1$이고 $b/2$에는 $2 = 1 + 1$의 역원이 필요한데, $1 + 1 = 0$은 가역원이 아니다. 차수가 2인 확대의 설정이 $K$에서 $2$로 나눌 수 있다는 것을 먼저 밝히는 까닭이 여기에 있다.
:::
