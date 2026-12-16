---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "21.5절 Exercises, 연습문제 22 (p.277) — 문제 '√2 + √10 을 붙인 체'와 같은 발상(출처는 Q(√3, √7) = Q(√3 + √7) 을 보이게 한다)"
  - ref: judson-abstract-algebra
    loc: "23.5절 Exercises, 연습문제 5 (p.308) — 문제 '√2 + √10 을 붙인 체'와 같은 종류(분해체의 원시원을 찾기. 출처의 (b)는 x⁴ − 8x² + 15 의 분해체)"
  - ref: leinster-galois-theory
    loc: "4.3절, Exercise 4.3.15 (p.63) — 문제 '√2 + √10 을 붙인 체'와 같은 발상(출처는 Q(√2, √3) = Q(√2 + √3) 을 보이게 하고, 힌트로 (√2 + √3)³ 을 계산하게 한다)"
added: 2026-12-16
---

:::exercise[√2 + √10 을 붙인 체]
$E = \mathbb{Q}(\sqrt{2}, \sqrt{5})$이고 $\gamma = \sqrt{2} + \sqrt{10}$이라 하자.

1. $\gamma^2 = 12 + 4\sqrt{5}$임을 보이고, $\sqrt{5}$와 $\sqrt{2}$를 $\gamma$의 유리식으로 나타내라.
2. $\gamma$가 $E$의 $\mathbb{Q}$ 위의 원시원임을 보여라.
3. $\gamma$의 $\mathbb{Q}$ 위의 최소다항식을 구하라.
:::

:::solution
[[galois-group-examples|갈루아 군의 예]]의 설정대로 $\sqrt{10} = \sqrt{2}\sqrt{5}$이다. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{2}\sqrt{10} = \sqrt{20} = \sqrt{4}\sqrt{5} = 2\sqrt{5}$이다($\sqrt{4} = 2$는 $2 \ge 0$, $2 \cdot 2 = 4$에서 온다).

1. 펼치면
   $$
   \begin{aligned}
   \gamma^2 &= 2 + 2\sqrt{2}\sqrt{10} + 10 \\
   &= 12 + 4\sqrt{5}
   \end{aligned}
   $$
   이다. 따라서 $\sqrt{5} = (\gamma^2 - 12)/4$이다. 또 $\gamma = \sqrt{2} + \sqrt{2}\sqrt{5} = \sqrt{2}\,(1 + \sqrt{5})$이고 $1 + \sqrt{5} > 0$이므로
   $$
   \sqrt{2} = \frac{\gamma}{1 + \sqrt{5}} = \frac{4\gamma}{\gamma^2 - 8}
   $$
   이다. 마지막 꼴은 $1 + \sqrt{5} = (\gamma^2 - 8)/4$를 넣은 것이다.

2. [[field-extension-examples|체의 확대의 예]]의 (2)에 의해 $E$는 $\mathbb{Q}$의 유한 확대이고 $[E : \mathbb{Q}] = 4$이므로, [[primitive-element|원시원]]의 (3)에 의해 $\gamma \in E$는 $\mathbb{Q}$ 위에서 대수적이고 $\mathbb{Q}(\gamma)$가 정해진다. $\gamma \in E$이므로 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $\mathbb{Q}(\gamma) \subseteq E$이다. 거꾸로 $\mathbb{Q}(\gamma)$는 $\mathbb{R}$의 부분체이고 $\gamma$를 포함하므로, 1에 의해 $\sqrt{5}$와 $\sqrt{2}$를 포함한다. [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 (ii)에 의해 $E = \mathbb{Q}(\sqrt{2}, \sqrt{5})$는 $\mathbb{Q}$, $\sqrt{2}$, $\sqrt{5}$를 포함하는 가장 작은 부분체이므로 $E \subseteq \mathbb{Q}(\gamma)$이다. 따라서 $E = \mathbb{Q}(\gamma)$이고 $\gamma$는 원시원이다.

3. 1에서 $(\gamma^2 - 12)^2 = 16 \cdot 5 = 80$이므로
   $$
   \gamma^4 - 24\gamma^2 + 64 = 0
   $$
   이다. 곧 $\gamma$는 모닉 다항식 $g = X^4 - 24X^2 + 64 \in \mathbb{Q}[X]$의 근이다. 원시원의 (2)에 의해 $\gamma$의 $\mathbb{Q}$ 위의 차수는 $[E : \mathbb{Q}] = 4 = \deg g$이므로, [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (3)의 (iii)에 의해 $g$가 $\gamma$의 최소다항식이다.
:::

:::exercise[원시원의 일차식과 역수]
$E$가 체이고 $F$가 $E$의 부분체이며 $\gamma$가 $E$의 $F$ 위의 원시원이라 하자. $a, b \in F$이고 $a \ne 0$이면 $a\gamma + b$도 $E$의 $F$ 위의 원시원이고, $\gamma \ne 0$이면 $\gamma^{-1}$도 $E$의 $F$ 위의 원시원임을 보여라.
:::

:::solution
[[primitive-element|원시원]]의 (2)에 의해 $E$는 $F$의 유한 확대이므로, 같은 항목의 (3)에 의해 $E$의 모든 원소는 $F$ 위에서 대수적이다. 특히 $\delta = a\gamma + b$와 ($\gamma \ne 0$일 때) $\gamma^{-1}$에 대하여 $F(\delta)$, $F(\gamma^{-1})$이 정해진다.

$E = F(\gamma)$는 체이고 $F$와 $\gamma$를 포함하므로 $\delta = a\gamma + b \in E$이다. [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $F(\delta) \subseteq E$이다. 거꾸로 $F(\delta)$는 $F$와 $\delta$를 포함하는 체이고 $a \ne 0$이므로
$$
\gamma = a^{-1}(\delta - b) \in F(\delta)
$$
이다. 같은 (1)에 의해 $E = F(\gamma) \subseteq F(\delta)$이다. 따라서 $E = F(\delta)$이고 $\delta$는 원시원이다.

$\gamma \ne 0$이면 같은 방법으로 $\gamma^{-1} \in E$이므로 $F(\gamma^{-1}) \subseteq E$이고, $\gamma = (\gamma^{-1})^{-1} \in F(\gamma^{-1})$이므로 $E \subseteq F(\gamma^{-1})$이다. 따라서 $\gamma^{-1}$도 원시원이다.
:::

:::exercise[갈루아 군으로 원시원 가려내기]
1. $E$, $F$, $f$가 [[fundamental-theorem-of-galois-theory|갈루아 이론의 기본정리]]의 설정을 만족하고 $G = \operatorname{Aut}(E/F)$라 하자. $\gamma \in E$가 $E$의 $F$ 위의 원시원인 것은 정확히 $\sigma(\gamma) = \gamma$인 $\sigma \in G$가 $i_E$뿐일 때임을 보여라.
2. $E = \mathbb{Q}(\sqrt{2}, \sqrt{5})$라 하자. 유리수 $x$, $y$, $z$, $w$에 대하여 $x + y\sqrt{2} + z\sqrt{5} + w\sqrt{10}$이 $E$의 $\mathbb{Q}$ 위의 원시원인 것은 정확히 $y$, $z$, $w$ 가운데 $0$이 아닌 것이 둘 이상일 때임을 보여라.
:::

:::solution
1. 기본정리의 (3)에 의해 $G$는 유한군이고 $|G| = [E : F]$이므로 $E$는 $F$의 유한 확대이다. [[primitive-element|원시원]]의 (3)에 의해 $\gamma$는 $F$ 위에서 대수적이고, $K = F(\gamma)$는 중간체이다.

   먼저 $\sigma \in G$에 대하여 $\sigma \in \operatorname{Aut}(E/K)$인 것은 정확히 $\sigma(\gamma) = \gamma$일 때임을 보인다. $\gamma \in K$이므로 앞쪽에서 뒤쪽이 나온다. 거꾸로 $\sigma(\gamma) = \gamma$이면 [[fixed-field|고정체]]의 (1)에 의해 $E^{\{\sigma\}}$는 $E$의 부분체이고, $\sigma \in G$이므로 $F \subseteq E^{\{\sigma\}}$이며 $\gamma \in E^{\{\sigma\}}$이다. [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $K \subseteq E^{\{\sigma\}}$이므로 $\sigma \in \operatorname{Aut}(E/K)$이다.

   따라서 $\{\sigma \in G : \sigma(\gamma) = \gamma\} = \operatorname{Aut}(E/K)$이다. 한편 $E$의 모든 원소를 고정하는 자기동형은 항등함수뿐이므로 $\operatorname{Aut}(E/E) = \{i_E\}$이다. 기본정리의 (1)에 의해 중간체에 $\operatorname{Aut}(E/\,\cdot\,)$를 대응시키는 함수는 전단사이므로, $\operatorname{Aut}(E/K) = \{i_E\}$인 것은 정확히 $K = E$일 때이다. 곧 $\gamma$가 원시원인 것은 정확히 $\gamma$를 고정하는 $G$의 원소가 $i_E$뿐일 때이다.

2. $f = (X^2 - 2)(X^2 - 5)$로 두자. [[galois-group-examples|갈루아 군의 예]]의 (1)에 의해 $E$는 $\mathbb{Q}$ 위에서 $f$의 분해체이다. [[characteristic-of-a-ring|환의 표수]]의 (4)에 의해 $\operatorname{char} \mathbb{R} = 0$이고, $\mathbb{Q}$는 $1$을 포함하는 $\mathbb{R}$의 부분환이므로 같은 항목의 (5)의 (iii)에 의해 $\operatorname{char} \mathbb{Q} = 0$이다. [[subfield|부분체]]의 (5)의 (i)에 의해 $\mathbb{Q}$는 $E$의 부분체이므로, [[finitely-many-intermediate-fields|중간체는 유한 개]]의 (4)의 (i)에 의해 $E$, $\mathbb{Q}$, $f$는 기본정리의 설정을 만족한다.

   $u = x + y\sqrt{2} + z\sqrt{5} + w\sqrt{10}$이라 하자. 갈루아 군의 예의 (1)에 의해 $G = \{i_E, \sigma, \tau, \sigma\tau\}$이고, 그 식을 두 번 쓰면
   $$
   \begin{aligned}
   \sigma(u) &= x - y\sqrt{2} + z\sqrt{5} \\
   &\quad - w\sqrt{10}, \\
   \tau(u) &= x + y\sqrt{2} - z\sqrt{5} \\
   &\quad - w\sqrt{10}, \\
   \sigma\tau(u) &= x - y\sqrt{2} - z\sqrt{5} \\
   &\quad + w\sqrt{10}
   \end{aligned}
   $$
   이다. [[field-extension-examples|체의 확대의 예]]의 (2)에 의해 $1, \sqrt{2}, \sqrt{5}, \sqrt{10}$은 $E$의 $\mathbb{Q}$ 위의 기저이므로 계수를 비교할 수 있다. 따라서 $\sigma(u) = u$인 것은 정확히 $y = w = 0$일 때이고, $\tau(u) = u$인 것은 정확히 $z = w = 0$일 때이며, $\sigma\tau(u) = u$인 것은 정확히 $y = z = 0$일 때이다.

   1에 의해 $u$가 원시원이 아닌 것은 정확히 이 세 조건 가운데 하나가 성립할 때이고, 그것은 정확히 $y$, $z$, $w$ 가운데 $0$이 아닌 것이 많아야 하나일 때이다. 따라서 $u$가 원시원인 것은 정확히 $y$, $z$, $w$ 가운데 $0$이 아닌 것이 둘 이상일 때이다.
:::

:::exercise[√2 와 √5 − √2 에서 가장 작은 c]
$E = \mathbb{R}$, $F = \mathbb{Q}$, $\alpha = \sqrt{2}$, $\beta = \sqrt{5} - \sqrt{2}$로 두고 [[primitive-element-for-two-elements|두 원소의 원시원]]의 설정과 (4)의 $C$, $c_0$을 쓴다.

1. $\mathbb{Q}(\alpha, \beta) = \mathbb{Q}(\sqrt{2}, \sqrt{5})$임을 보여라.
2. $c_0 = 2$임을 보이고, 원시원 $\delta = \alpha + 2\beta$를 구하라.
3. $\delta$의 $\mathbb{Q}$ 위의 최소다항식을 구하라.
4. 같은 항목의 (3)이 주는 $c_0$의 상한은 얼마인가?
:::

:::solution
$\sqrt{2}$와 $\sqrt{5}$는 [[field-extension-examples|체의 확대의 예]]의 (1)에 의해 $\mathbb{Q}$ 위에서 대수적이고, $\beta \in \mathbb{Q}(\sqrt{2}, \sqrt{5})$는 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)에 의해 $\mathbb{Q}$ 위에서 대수적이다. 문제 3의 2에서처럼 $\operatorname{char} \mathbb{Q} = 0$이므로 두 원소의 원시원의 설정이 성립한다.

1. $\alpha, \beta \in \mathbb{Q}(\sqrt{2}, \sqrt{5})$이므로 유한 확대와 대수적 확대의 (1)의 (ii)에 의해 $\mathbb{Q}(\alpha, \beta) \subseteq \mathbb{Q}(\sqrt{2}, \sqrt{5})$이다. 거꾸로 $\sqrt{2} = \alpha$와 $\sqrt{5} = \alpha + \beta$는 $\mathbb{Q}(\alpha, \beta)$에 들므로 같은 이유로 $\mathbb{Q}(\sqrt{2}, \sqrt{5}) \subseteq \mathbb{Q}(\alpha, \beta)$이다.

2. $E' = \mathbb{Q}(\sqrt{2}, \sqrt{5})$로 쓴다. $c = 1$이면 $\alpha + \beta = \sqrt{5}$이고, 체의 확대의 예의 (1)과 (2)에 의해 $[\mathbb{Q}(\sqrt{5}) : \mathbb{Q}] = 2 \ne 4 = [E' : \mathbb{Q}]$이므로 $\mathbb{Q}(\alpha + \beta) \ne E'$, 곧 $1 \notin C$이다. $c = 2$이면
   $$
   \delta = \alpha + 2\beta = -\sqrt{2} + 2\sqrt{5}
   $$
   이다. 이것은 문제 3의 2에서 $x = 0$, $y = -1$, $z = 2$, $w = 0$인 경우이고 $y$, $z$가 $0$이 아니므로 $\delta$는 $E'$의 $\mathbb{Q}$ 위의 원시원이다. 곧 $\mathbb{Q}(\delta) = E' = \mathbb{Q}(\alpha, \beta)$이고 $2 \in C$이다. 따라서 $C$의 최소 원소는 $c_0 = 2$이다.

3. [[galois-group-examples|갈루아 군의 예]]의 (1)의 식으로 $\delta$의 상을 구하면
   $$
   \begin{aligned}
   \sigma(\delta) &= \sqrt{2} + 2\sqrt{5}, \\
   \tau(\delta) &= -\sqrt{2} - 2\sqrt{5}, \\
   \sigma\tau(\delta) &= \sqrt{2} - 2\sqrt{5}
   \end{aligned}
   $$
   이다. 문제 3의 2에서처럼 $E'$, $\mathbb{Q}$, $(X^2 - 2)(X^2 - 5)$는 기본정리의 설정을 만족하므로, [[galois-group-and-conjugates|갈루아 군과 켤레]]의 (3)에 의해 $\delta$의 최소다항식은 이 네 수와 $\delta$에 대한 $X - (\cdot)$의 곱이다. $\delta$와 $\tau(\delta) = -\delta$, $\sigma(\delta)$와 $\sigma\tau(\delta) = -\sigma(\delta)$를 묶으면
   $$
   (X^2 - \delta^2)\bigl(X^2 - \sigma(\delta)^2\bigr)
   $$
   이다. $\delta^2 = 2 - 4\sqrt{10} + 20 = 22 - 4\sqrt{10}$, $\sigma(\delta)^2 = 22 + 4\sqrt{10}$이므로 합은 $44$, 곱은 $22^2 - 16 \cdot 10 = 324$이고, 최소다항식은
   $$
   X^4 - 44X^2 + 324
   $$
   이다.

4. 두 원소의 원시원의 $\mathcal{S}$는 $\mathbb{R}$의 부분체 $K$ 가운데 $\mathbb{Q} \subseteq K \subseteq E'$인 것 전체, 곧 $E'$의 부분체로서 $\mathbb{Q}$를 포함하는 것 전체이다. 갈루아 군의 예의 (4)에 의해 그런 것은 정확히 다섯 개이므로 $N = 5$이고, (3)과 (4)가 주는 상한은 $c_0 \le N + 1 = 6$이다. 실제 값 $c_0 = 2$는 이 상한보다 훨씬 작다.
:::

:::exercise[다섯 번째 원분체의 원시원 ω + ω²]
$\omega = \omega_5$, $E = \iota(\mathbb{Q})(\omega)$, $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$이고 $\gamma = \omega + \omega^2$이라 하자.

1. $\gamma$가 $E$의 $\iota(\mathbb{Q})$ 위의 원시원임을 보여라.
2. $\gamma$의 $\iota(\mathbb{Q})$ 위의 최소다항식이 $X^4 + 2X^3 + 4X^2 + 3X + 1$임을 보여라.
:::

:::solution
[[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 (2)의 (iii)에 의해 $G = \{\sigma_1, \sigma_2, \sigma_3, \sigma_4\}$이고 이 넷은 서로 다르며, (2)의 (i)에 의해 $\sigma_a(\gamma) = \omega^a + \omega^{2a}$이다. [[roots-of-unity|1 의 n제곱근]]의 (2)와 [[order-of-an-element|원소의 위수]]의 (3)에 의해 $\omega$의 지수는 $5$로 나눈 나머지로 바꿔 쓸 수 있고, 1 의 n제곱근의 (6)에 의해 $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$이다.

1. [[cyclotomic-field|원분체]]의 (2)에 의해 $E$는 $\iota(\mathbb{Q})$의 유한 확대이므로 [[primitive-element|원시원]]의 (3)에 의해 $\gamma$는 $\iota(\mathbb{Q})$ 위에서 대수적이고 $K = \iota(\mathbb{Q})(\gamma)$는 중간체이다. [[subfields-of-cyclotomic-field-of-prime-order|소수 p 의 원분체의 중간체]]의 (3)과 (5)에 의해 $K$는 $K_1 = \iota(\mathbb{Q})$, $K_2$, $K_4 = E$ 가운데 하나이고, 같은 항목의 (4)에 의해 $K_1 \subseteq K_2$이다.

   $K \ne E$라 하면 $\gamma \in K \subseteq K_2$이다. 같은 항목의 (2)의 (ii)를 $e = d = 2$에 쓰면 $4^2 = 16 \equiv 1 \pmod 5$이므로 $\sigma_4(\gamma) = \gamma$이어야 한다. 그런데 $\sigma_4(\gamma) = \omega^4 + \omega^8 = \omega^4 + \omega^3$이고, $\omega^4 = -1 - \omega - \omega^2 - \omega^3$을 넣으면
   $$
   \begin{aligned}
   \gamma - \sigma_4(\gamma) &= \omega + \omega^2 - \omega^3 - \omega^4 \\
   &= 1 + 2\omega + 2\omega^2
   \end{aligned}
   $$
   이다. 원분체의 (2)에 의해 $1, \omega, \omega^2, \omega^3$은 $E$의 $\iota(\mathbb{Q})$ 위의 기저이고 이 일차결합의 $1$의 계수는 $1 \ne 0$이므로 $\gamma - \sigma_4(\gamma) \ne 0$이다. 이 모순에서 $K = E$이고 $\gamma$는 원시원이다.

2. 원분체의 갈루아 군의 (4)에 의해 $E$, $\iota(\mathbb{Q})$, $\Phi_5$는 기본정리의 설정을 만족하므로, 1과 [[galois-group-and-conjugates|갈루아 군과 켤레]]의 (3)에 의해 $\gamma$의 최소다항식은
   $$
   m = \prod_{\sigma \in G} \bigl(X - \sigma(\gamma)\bigr)
   $$
   이다. 네 값은
   $$
   \begin{aligned}
   \sigma_1(\gamma) &= \omega + \omega^2, \\
   \sigma_4(\gamma) &= \omega^4 + \omega^3, \\
   \sigma_2(\gamma) &= \omega^2 + \omega^4, \\
   \sigma_3(\gamma) &= \omega^3 + \omega
   \end{aligned}
   $$
   이다. [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (6)의 (ii)로 $\{\sigma_1, \sigma_4\}$와 $\{\sigma_2, \sigma_3\}$으로 나누어 곱한다. $\eta = \omega + \omega^4$, $\eta' = \omega^2 + \omega^3$으로 두면 $\eta + \eta' = -1$이고
   $$
   \begin{aligned}
   \eta\eta' &= \omega^3 + \omega^4 + \omega^6 + \omega^7 \\
   &= \omega + \omega^2 + \omega^3 + \omega^4 = -1
   \end{aligned}
   $$
   이다. 첫 묶음의 두 값의 합은 $-1$, 곱은 $(\omega + \omega^2)(\omega^3 + \omega^4) = \omega^4 + 2\omega^5 + \omega^6 = 2 + \eta$이고, 둘째 묶음의 합은 $-1$, 곱은 $(\omega^2 + \omega^4)(\omega^3 + \omega) = 2\omega^5 + \omega^3 + \omega^7 = 2 + \eta'$이다. 따라서 $Y = X^2 + X + 2$로 두면
   $$
   \begin{aligned}
   m &= (Y + \eta)(Y + \eta') \\
   &= Y^2 + (\eta + \eta')Y + \eta\eta' \\
   &= Y^2 - Y - 1
   \end{aligned}
   $$
   이다. $Y^2 = X^4 + 2X^3 + 5X^2 + 4X + 4$이므로
   $$
   m = X^4 + 2X^3 + 4X^2 + 3X + 1
   $$
   이다.
:::

:::exercise[원시원의 합과 곱]
$E = \mathbb{Q}(\sqrt{2}, \sqrt{5})$이고 $\gamma = \sqrt{2} + \sqrt{5}$, $\delta = \sqrt{2} - \sqrt{5}$라 하자.

1. $\gamma$와 $\delta$는 둘 다 $E$의 $\mathbb{Q}$ 위의 원시원임을 보여라.
2. $\gamma + \delta$, $\gamma\delta$, $\gamma^2$은 어느 것도 원시원이 아님을 보여라. 문제 2에서 원시원을 원시원으로 보낸 연산과 비교하라.
:::

:::solution
문제 3의 2의 판정을 쓴다. $x + y\sqrt{2} + z\sqrt{5} + w\sqrt{10}$($x$, $y$, $z$, $w$는 유리수)은 $y$, $z$, $w$ 가운데 $0$이 아닌 것이 둘 이상일 때, 그리고 그때에만 원시원이다.

1. $\gamma$는 $y = z = 1$, $\delta$는 $y = 1$, $z = -1$인 경우이므로($x = w = 0$) 둘 다 원시원이다.

2. 계산하면
   $$
   \begin{aligned}
   \gamma + \delta &= 2\sqrt{2}, \\
   \gamma\delta &= 2 - 5 = -3, \\
   \gamma^2 &= 7 + 2\sqrt{10}
   \end{aligned}
   $$
   이다. 차례로 $(y, z, w) = (2, 0, 0)$, $(0, 0, 0)$, $(0, 0, 2)$이므로 $0$이 아닌 것이 많아야 하나이고, 셋 다 원시원이 아니다. 특히 $\gamma\delta = -3 \in \mathbb{Q}$이므로 $\mathbb{Q}(\gamma\delta) = \mathbb{Q} \ne E$이다.

   문제 2에서는 원시원 $\gamma$에 대하여 $a\gamma + b$($a \ne 0$)와 $\gamma^{-1}$이 다시 원시원이었다. 이 둘은 $\gamma$를 거꾸로 되돌릴 수 있는 연산이다. 이 문제는 원시원 두 개의 합과 곱, 원시원의 제곱은 원시원이 아닐 수 있음을 보여 준다. 실제로 $\gamma^2 = 7 + 2\sqrt{10}$은 체 $\mathbb{Q}(\sqrt{10})$에 드므로 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $\mathbb{Q}(\gamma^2) \subseteq \mathbb{Q}(\sqrt{10})$이고, [[field-extension-examples|체의 확대의 예]]의 (1)과 (2)에 의해 $[\mathbb{Q}(\sqrt{10}) : \mathbb{Q}] = 2 < 4 = [E : \mathbb{Q}]$이다.
:::
