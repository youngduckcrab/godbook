---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[X³ + 2X − 2 의 근을 붙인 체에서 2와 5]
복소수 $\gamma$가 $g = X^3 + 2X - 2$를 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자. $K$는 차수가 $3$인 수체이고, 모든 정수 $m$에서 $\operatorname{Nm}_K(\iota(m) - \gamma) = g(m)$이다. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $P = \gamma\mathcal{O}_K$는 노름이 $2$인 소 아이디얼이고 $2\mathcal{O}_K = P^3$임을 보여라.
2. $(1 + \gamma)^2(2 - \gamma) = 5\gamma$임을 확인하여라.
3. 노름이 $5$이고 서로 다른 소 아이디얼 $Q$, $Q'$이 있어 $5\mathcal{O}_K = Q^2Q'$임을 보여라.
4. 노름이 $50$인 $\mathcal{O}_K$의 아이디얼은 정확히 세 개임을 보여라.
:::

:::solution
**1.** $\operatorname{Nm}_K(-\gamma) = g(0) = -2$이므로 $|\operatorname{Nm}_K(\gamma)| = 2$이다. [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (2)의 (ii)와 (6)의 (ii)에 의해 $P$는 노름이 $2$인 소 아이디얼이다. $\gamma^3 = 2(1 - \gamma)$이고 $\operatorname{Nm}_K(1 - \gamma) = g(1) = 1$이므로 $1 - \gamma$는 가역원이다([[units-of-a-number-field|수체의 정수환의 가역원]]의 (1)). 따라서 $P^3 = \gamma^3\mathcal{O}_K = 2\mathcal{O}_K$이다.

**2.** $\gamma^3 = 2 - 2\gamma$를 쓰면
$$
\begin{aligned}
&(1 + 2\gamma + \gamma^2)(2 - \gamma) \\
&\quad = 2 + 3\gamma - \gamma^3 \\
&\quad = 5\gamma
\end{aligned}
$$
이다.

**3.** $Q = (1 + \gamma)\mathcal{O}_K$라 하자. $\operatorname{Nm}_K(-1 - \gamma) = g(-1) = -5$이므로 $Q$는 노름이 $5$인 소 아이디얼이다. 또 $\operatorname{Nm}_K(2 - \gamma) = g(2) = 10$이다. $(2 - \gamma)\mathcal{O}_K$의 소 아이디얼 분해에서 노름을 비교하면([[norm-of-a-product-of-ideals|수체의 아이디얼의 노름의 곱셈성]]의 (2)) 이것은 노름이 $2$인 소 아이디얼 하나와 노름이 $5$인 소 아이디얼 $Q'$의 곱이다. 노름이 $2$인 소 아이디얼은 $2$를 품으므로 $\gamma^3 = 2(1 - \gamma)$를 품고, 소 아이디얼이므로 $\gamma$를 품는다. 곧 $P$를 포함하고 노름이 같으므로 $P$이다. 따라서 $(2 - \gamma)\mathcal{O}_K = PQ'$이다.

2의 양쪽이 생성하는 주 아이디얼을 비교하면 $Q^2 P Q' = 5\mathcal{O}_K \cdot P$이고, [[cancellation-of-ideals|수체의 정수환에서 아이디얼의 소거와 나눔]]의 (5)에 의해 $5\mathcal{O}_K = Q^2Q'$이다.

$Q = Q'$이라면 $1 + \gamma$와 $2 - \gamma$가 모두 $Q$에 속하므로 $3 \in Q$이다. $5 \in Q$이므로 $1 = 2 \cdot 3 - 5 \in Q$가 되어 모순이다.

**4.** $I$의 노름이 $50$이라 하자. $50 \in I$이므로 $I$를 포함하는 소 아이디얼 $R$은 $50$을, 따라서 $2$나 $5$를 품는다. $2 \in R$이면 $P^3 \subseteq R$이므로 $P \subseteq R$이고, $5 \in R$이면 $Q^2Q' \subseteq R$이므로 $Q \subseteq R$이거나 $Q' \subseteq R$이다. $\{0\}$이 아닌 소 아이디얼은 극대 아이디얼이므로 $R$은 $P$, $Q$, $Q'$ 가운데 하나이다. [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (3)의 (iv)에 의해 $I = P^aQ^bQ'^c$이고 노름은 $2^a5^{b+c}$이다. 따라서 $a = 1$, $b + c = 2$이고, $I$는 $PQ^2$, $PQQ'$, $PQ'^2$ 가운데 하나이다. 분해의 유일성에 의해 이 셋은 서로 다르다.
:::

:::exercise[X³ + X + 1 의 근을 붙인 체에서 노름이 9인 아이디얼]
복소수 $\gamma$가 $g = X^3 + X + 1$을 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자. $K$는 차수가 $3$인 수체이다. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $P = (\gamma - 1)\mathcal{O}_K$는 노름이 $3$인 소 아이디얼이고, 노름이 $3$인 아이디얼은 $P$뿐임을 보여라.
2. $(\gamma^2 - \gamma)^2 = \gamma + 2$임을 확인하고, $(\gamma + 2)\mathcal{O}_K = P^2$임을 보여라.
3. $Q = (\gamma^2 + \gamma + 2)\mathcal{O}_K$는 소 아이디얼이고 $3\mathcal{O}_K = PQ$임을 보여라.
4. 노름이 $9$인 아이디얼을 모두 구하여라.
:::

:::solution
**1.** 매장의 값에 걸쳐 곱하면 정수 $m$에서 $\operatorname{Nm}_K(m - \gamma) = g(m)$이다. $g(1) = 3$이므로 $P$의 노름은 $3$이고, [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (6)의 (ii)에 의해 $P$는 소 아이디얼이다.

$R$이 노름이 $3$인 아이디얼이라 하자. $\mathcal{O}_K/R$은 원소가 $3$개인 체이므로 그 원소는 $0$, $1$, $2$의 류이고, $\gamma - r \in R$인 $r \in \{0, 1, 2\}$가 있다. $g(\gamma) = 0$이므로 $g(r) \in R$이다. $3 \in R$이고 $1 \notin R$이므로 $g(r)$은 $3$의 배수이다. $g(0) = 1$, $g(1) = 3$, $g(2) = 11$이므로 $r = 1$이다. 따라서 $P \subseteq R$이고 노름이 같으므로 (3)의 (i)에 의해 $R = P$이다.

**2.** $\gamma^3 = -\gamma - 1$, $\gamma^4 = -\gamma^2 - \gamma$이므로
$$
\begin{aligned}
&(\gamma^2 - \gamma)^2 \\
&\quad = \gamma^4 - 2\gamma^3 + \gamma^2 \\
&\quad = -\gamma^2 - \gamma + 2\gamma + 2 + \gamma^2 \\
&\quad = \gamma + 2
\end{aligned}
$$
이다. $\operatorname{Nm}_K(-\gamma) = g(0) = 1$이므로 $\gamma$는 가역원이고 $(\gamma^2 - \gamma)\mathcal{O}_K = \gamma(\gamma - 1)\mathcal{O}_K = P$이다. 따라서 $(\gamma + 2)\mathcal{O}_K = P^2$이다.

**3.** $g = (X - 1)(X^2 + X + 2) + 3$이므로 $3 = (1 - \gamma)(\gamma^2 + \gamma + 2)$이고 $3\mathcal{O}_K = PQ$이다. $3\mathcal{O}_K$의 노름은 $27$이므로 $Q$의 노름은 $9$이다. $Q$가 소 아이디얼이 아니라면 [[norm-of-a-product-of-ideals|수체의 아이디얼의 노름의 곱셈성]]의 (2)에 의해 $Q$는 노름이 $3$인 두 소 아이디얼의 곱이고, 1에 의해 $Q = P^2$이다. 그러면 $\gamma^2 + \gamma + 2 \in P$인데, $\gamma - 1 \in P$이므로 $1 + 1 + 2 = 4 \in P$이다. $3 \in P$이므로 $1 \in P$가 되어 모순이다.

**4.** $I$의 노름이 $9$라 하자. $I$는 노름이 $9$인 소 아이디얼이거나, 노름이 $3$인 두 소 아이디얼의 곱이다. 뒤의 경우 $I = P^2$이다. 앞의 경우 $9 \in I$이므로 $3 \in I$이고, $PQ = 3\mathcal{O}_K \subseteq I$이므로 $I$는 $P$나 $Q$를 포함한다. $P$와 $Q$는 극대 아이디얼이고 $I \ne \mathcal{O}_K$이므로 $I$는 $P$나 $Q$인데, 노름이 $9$이므로 $I = Q$이다. 3에서 $Q \ne P^2$이므로 노름이 $9$인 아이디얼은 $P^2$과 $Q$ 둘이다.
:::

:::exercise[합과 교집합의 노름]
$K$가 수체이고 $I$, $J$가 $\{0\}$이 아닌 $\mathcal{O}_K$의 아이디얼이라 하자.

1. $IJ = (I + J)(I \cap J)$임을 보여라.
2. $[\mathcal{O}_K : I + J]\,[\mathcal{O}_K : I \cap J] = [\mathcal{O}_K : I]\,[\mathcal{O}_K : J]$임을 보여라.
3. 노름이 서로소이면 $I$와 $J$는 서로소이다. 역이 거짓임을 첫 문제의 $Q$와 $Q'$으로 보이고, 이때 2의 네 노름을 구하여라.
4. 첫 문제의 $P$, $Q$, $Q'$에서 $I = PQ^2$, $J = QQ'$일 때 $I + J$와 $I \cap J$를 $P$, $Q$, $Q'$의 곱으로 쓰고 2를 확인하여라.
:::

:::solution
**1.** $R$이 $\{0\}$이 아닌 소 아이디얼이고 $I$와 $J$의 분해에 나오는 횟수가 각각 $a$, $b$라 하자. [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (4)에 의해 $R$이 $I + J$와 $I \cap J$의 분해에 나오는 횟수는 $\min\{a, b\}$와 $\max\{a, b\}$이다. $\min\{a, b\} + \max\{a, b\} = a + b$이므로 (3)의 (i)에 의해 $R$이 양쪽의 분해에 나오는 횟수가 같다. $R$은 아무 소 아이디얼이므로 (3)의 (ii)에 의해 두 아이디얼은 같다.

**2.** 1의 양쪽에 [[norm-of-a-product-of-ideals|수체의 아이디얼의 노름의 곱셈성]]의 (2)를 쓰면 된다.

**3.** $Q$와 $Q'$은 서로 다른 소 아이디얼이므로 아이디얼의 유일 인수분해의 (5)에 의해 서로소이다. 그러나 노름은 둘 다 $5$이다. $Q + Q' = \mathcal{O}_K$의 노름은 $1$이고, 2에 의해 $Q \cap Q'$의 노름은 $25$이다. 네 노름은 차례로 $1$, $25$, $5$, $5$이다.

**4.** 나오는 횟수를 $(P, Q, Q')$의 차례로 적으면 $I$는 $(1, 2, 0)$, $J$는 $(0, 1, 1)$이다. 자리마다 작은 쪽과 큰 쪽을 잡으면 $I + J = Q$, $I \cap J = PQ^2Q'$이다. 노름은 $I$가 $50$, $J$가 $25$, $I + J$가 $5$, $I \cap J$가 $250$이고, $5 \cdot 250 = 1250 = 50 \cdot 25$이다.
:::

:::exercise[더 큰 수체에서 주 아이디얼이 되는 아이디얼]
$K$와 $L$이 수체이고 $K \subseteq L$이라 하자. $\mathcal{O}_K$의 아이디얼 $I$에 대하여, $x_k \in I$와 $z_k \in \mathcal{O}_L$로 $\sum_{k=1}^{l} x_k z_k$($l \ge 0$) 꼴로 쓰이는 원소 전체의 집합을 $I\mathcal{O}_L$이라 하자. 이것은 $I$를 포함하는 $\mathcal{O}_L$의 아이디얼이다.

1. $\mathcal{O}_K$의 아이디얼 $I$, $J$와 $\alpha \in \mathcal{O}_K$에 대하여 $(IJ)\mathcal{O}_L = (I\mathcal{O}_L)(J\mathcal{O}_L)$이고 $(\alpha\mathcal{O}_K)\mathcal{O}_L = \alpha\mathcal{O}_L$임을 보여라.
2. $I \ne \{0\}$이고 $h$가 자연수이며 $I^h = \alpha\mathcal{O}_K$라 하자. $\beta^h = \alpha$인 $\beta \in L$이 있으면 $I\mathcal{O}_L = \beta\mathcal{O}_L$임을 보여라.
3. $K$의 $\{0\}$이 아닌 아이디얼 $I$마다, $K$를 포함하는 수체 $L$이 있어 $I\mathcal{O}_L$이 주 아이디얼임을 보여라.
4. $K = \iota(\mathbb{Q})(\sqrt{-5})$이고 $I = \iota(2)\mathcal{O}_K + (1 + \sqrt{-5})\mathcal{O}_K$일 때 그런 $L$과 $I\mathcal{O}_L$의 생성원을 하나 구하여라.
:::

:::solution
**1.** $x \in I$, $y \in J$이면 $xy \in (I\mathcal{O}_L)(J\mathcal{O}_L)$이다. $IJ$의 원소는 이런 곱의 유한 합이므로 $(IJ)\mathcal{O}_L \subseteq (I\mathcal{O}_L)(J\mathcal{O}_L)$이다. 거꾸로 $x \in I$, $y \in J$, $z, z' \in \mathcal{O}_L$이면 $(xz)(yz') = (xy)(zz') \in (IJ)\mathcal{O}_L$이고, 오른쪽의 원소는 이런 곱의 유한 합이다. 둘째 등식에서 $\alpha\mathcal{O}_L \subseteq (\alpha\mathcal{O}_K)\mathcal{O}_L$은 $\alpha \in \alpha\mathcal{O}_K$에서 나오고, 반대쪽은 $(\alpha x)z = \alpha(xz)$에서 나온다.

**2.** $I \ne \{0\}$이므로 $\alpha \ne 0$이고 $\beta \ne 0$이다. $\beta$는 모닉 다항식 $X^h - \alpha \in \mathcal{O}_L[X]$의 근이므로 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 (7)의 (ii)에 의해 $\beta \in \mathcal{O}_L$이다. 1을 되풀이해 쓰면
$$
\begin{aligned}
(I\mathcal{O}_L)^h &= (I^h)\mathcal{O}_L = \alpha\mathcal{O}_L \\
&= (\beta\mathcal{O}_L)^h
\end{aligned}
$$
이다. $R$이 $\{0\}$이 아닌 $\mathcal{O}_L$의 소 아이디얼이고 $I\mathcal{O}_L$과 $\beta\mathcal{O}_L$의 분해에 나오는 횟수가 $a$, $b$이면 [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (3)의 (i)에 의해 $ha = hb$이고 $a = b$이다. (3)의 (ii)에 의해 두 아이디얼은 같다.

**3.** [[class-group-of-a-number-field|수체의 아이디얼 류군]]의 (6)에 의해 $h = |\operatorname{Cl}_K|$에서 $I^h = \alpha\mathcal{O}_K$인 $\alpha \in \mathcal{O}_K$가 있다. $\beta$를 $\beta^h = \alpha$인 복소수, $\gamma$를 $K$의 원시원이라 하자. $\alpha$는 $\iota(\mathbb{Q})$ 위에서 대수적이므로 $\beta$도 그렇다. [[number-field|수체]]의 (2)에 의해 $L = \iota(\mathbb{Q})(\gamma, \beta)$는 수체이고 $K \subseteq L$이다. 2에 의해 $I\mathcal{O}_L = \beta\mathcal{O}_L$이다.

**4.** $\theta = 1 + \sqrt{-5}$로 두고 정수를 $\iota$로 옮긴 수로 읽자. $I^2$은 $4$, $2\theta$, $\theta^2 = -4 + 2\sqrt{-5}$가 생성하는 아이디얼이다. 셋 모두 $2\mathcal{O}_K$에 속하고, $2\theta - \theta^2 = 6$이므로 $6 - 4 = 2 \in I^2$이다. 따라서 $I^2 = 2\mathcal{O}_K$이다. $L = \iota(\mathbb{Q})(\sqrt{-5}, \sqrt{2})$로 두면 $\sqrt{2}^{\,2} = 2$이므로 2에 의해 $I\mathcal{O}_L = \sqrt{2}\,\mathcal{O}_L$이다.
:::

:::exercise[방정식 y² + 5 = x³]
$K = \iota(\mathbb{Q})(\sqrt{-5})$라 하자. 정수 $x$, $y$가 $y^2 + 5 = x^3$을 만족한다고 가정하고 모순을 이끌어 내려 한다. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $x$는 $2$의 배수도 $5$의 배수도 아님을 보여라.
2. 두 아이디얼 $(y + \sqrt{-5})\mathcal{O}_K$와 $(y - \sqrt{-5})\mathcal{O}_K$는 서로소임을 보여라.
3. $y + \sqrt{-5} = (a + b\sqrt{-5})^3$인 정수 $a$, $b$가 있음을 보여라.
4. 이런 정수 $x$, $y$는 없음을 결론지어라. 3에서 류수에 관하여 쓴 것은 무엇인가?
:::

:::solution
**1.** $x$가 짝수이면 $y$는 홀수이고, $y^2 \equiv 1 \pmod 8$이므로 $y^2 + 5 \equiv 6 \pmod 8$이다. 그런데 $x^3 \equiv 0 \pmod 8$이므로 모순이다. $5 \mid x$이면 $5 \mid y^2$이고 $5 \mid y$이다. 그러면 $5 = x^3 - y^2$이 $25$의 배수가 되어 모순이다.

**2.** 서로소가 아니라면 [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (5)에 의해 둘을 모두 포함하는 $\{0\}$이 아닌 소 아이디얼 $P$가 있다. $y + \sqrt{-5}$와 $y - \sqrt{-5}$가 $P$에 속하므로 그 곱 $y^2 + 5 = x^3$이 $P$에 속하고, $P$는 소 아이디얼이므로 $x \in P$이다. 또 두 수의 차 $2\sqrt{-5}$가 $P$에 속하므로 그 제곱 $-20$도 $P$에 속한다. 1에 의해 $x$와 $20$은 서로소이므로 $ux + 20v = 1$인 정수 $u$, $v$가 있고, $1 \in P$가 되어 모순이다.

**3.** $\alpha = y + \sqrt{-5}$, $\beta = y - \sqrt{-5}$로 두면 둘 다 $0$이 아니고
$$
(\alpha\mathcal{O}_K)(\beta\mathcal{O}_K) = x^3\mathcal{O}_K = (x\mathcal{O}_K)^3
$$
이다. 2와 아이디얼의 유일 인수분해의 (6)에 의해 $\alpha\mathcal{O}_K = A^3$인 아이디얼 $A$가 있다. [[class-group-of-a-number-field|수체의 아이디얼 류군]]의 (7)과 [[class-group-of-q-sqrt-minus-5|√−5 를 붙인 정수환의 류군]]의 (3)에 의해 $|\operatorname{Cl}_K| = 2$이고, $3$은 $2$와 서로소이다. $A^3$이 주 아이디얼이므로 류군의 (6)에 의해 $A$도 주 아이디얼이다. $A = \delta\mathcal{O}_K$라 하면 $\alpha\mathcal{O}_K = \delta^3\mathcal{O}_K$이므로 $\alpha = \varepsilon\delta^3$인 가역원 $\varepsilon$이 있다.

$-5 \equiv 3 \pmod 4$이므로 $\mathcal{O}_K$의 원소는 정수 $a$, $b$로 $a + b\sqrt{-5}$로 쓰이는 수 전체이다([[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (2)). 그 노름은 $a^2 + 5b^2$이고 이것이 $1$이면 $b = 0$, $a^2 = 1$이므로 가역원은 $1$과 $-1$뿐이다. $-\delta^3 = (-\delta)^3$이므로 $\delta$의 부호를 알맞게 잡으면 $\alpha = \delta^3$이다.

**4.** 전개하면
$$
\begin{aligned}
(a + b\sqrt{-5})^3 &= (a^3 - 15ab^2) \\
&\quad + (3a^2b - 5b^3)\sqrt{-5}
\end{aligned}
$$
이므로 $\sqrt{-5}$의 계수를 비교해 $b(3a^2 - 5b^2) = 1$을 얻는다. $b$는 $1$이거나 $-1$이고, $b^2 = 1$이므로 $3a^2 - 5$는 $1$이거나 $-1$이다. 곧 $3a^2$은 $6$이거나 $4$이다. $3a^2 = 6$이면 $a^2 = 2$인데 그런 정수는 없고, $4$는 $3$의 배수가 아니므로 $3a^2 = 4$일 수도 없다. 따라서 $y^2 + 5 = x^3$인 정수 $x$, $y$는 없다.

류수에 관하여 쓴 것은 류수 $2$가 지수 $3$과 서로소라는 것이다. $\mathcal{O}_K$는 주 아이디얼 정역이 아니지만, 세제곱이 주 아이디얼인 아이디얼은 주 아이디얼이다.
:::

:::exercise[정수환보다 작은 부분환에서 소거가 깨지는 예]
$K$가 차수가 $n \ge 2$인 수체이고 $m \ge 2$가 정수라 하자. $R = \{\iota(a) + \iota(m)x : a \in \mathbb{Z},\ x \in \mathcal{O}_K\}$, $I = \iota(m)\mathcal{O}_K$로 둔다.

1. $R$은 $1$을 품는 $\mathcal{O}_K$의 부분환이고 $R \ne \mathcal{O}_K$이며, $I$는 $R$의 아이디얼임을 보여라.
2. 환 $R$의 아이디얼로서 $II = (\iota(m)R)I$이지만 $I \ne \iota(m)R$임을 보여라.
3. $zI \subseteq I$이고 $z \notin R$인 $z \in K$가 있음을 보여라. $\mathcal{O}_K$의 $\{0\}$이 아닌 아이디얼 $J$에서는 $zJ \subseteq J$인 $z \in K$가 모두 $\mathcal{O}_K$에 속하는 까닭은 무엇인가?
:::

:::solution
**1.** $a, b \in \mathbb{Z}$, $x, y \in \mathcal{O}_K$이면 두 원소의 차는 $\iota(a - b) + \iota(m)(x - y)$이고 곱은
$$
\begin{aligned}
&(\iota(a) + \iota(m)x)(\iota(b) + \iota(m)y) \\
&\quad = \iota(ab) + \iota(m)\bigl(\iota(a)y + \iota(b)x \\
&\qquad + \iota(m)xy\bigr)
\end{aligned}
$$
이므로 $R$은 부분환이고 $1 \in R$이다. $I$는 $\mathcal{O}_K$의 아이디얼이고 $I \subseteq R \subseteq \mathcal{O}_K$이므로 $R$의 아이디얼이다.

$R = \mathcal{O}_K$라 하자. $\mathcal{O}_K$의 원소는 모두 어떤 $\iota(a)$와 $I$를 법으로 합동이고, $a$는 $0, 1, \dots, m - 1$ 가운데서 잡을 수 있으므로 $|\mathcal{O}_K/I| \le m$이다. 그런데 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (2)의 (iii)에 의해 $|\mathcal{O}_K/I| = m^n$이고 $n \ge 2$, $m \ge 2$이므로 $m^n > m$이다. 모순이다.

**2.** $x, y \in \mathcal{O}_K$이면 $(\iota(m)x)(\iota(m)y) = \iota(m^2)xy$이다. 따라서 $II \subseteq \iota(m^2)\mathcal{O}_K$이고, $\iota(m^2)x = \iota(m) \cdot \iota(m)x$에서 $\iota(m) \in I$이므로 $II = \iota(m^2)\mathcal{O}_K$이다. 한편 $(\iota(m)R)I = \iota(m)I = \iota(m^2)\mathcal{O}_K$이다. 따라서 두 곱은 같다.

$I = \iota(m)R$이라면 $\iota(m)\mathcal{O}_K = \iota(m)R$이고, $\iota(m) \ne 0$으로 나누면 $\mathcal{O}_K = R$이 되어 1과 어긋난다.

**3.** 1에 의해 $\mathcal{O}_K$의 원소 $z$로서 $R$에 속하지 않는 것이 있다. $I$는 $\mathcal{O}_K$의 아이디얼이므로 $zI \subseteq I$이다.

$J$가 $\{0\}$이 아닌 $\mathcal{O}_K$의 아이디얼이면 [[integral-basis|정수 기저의 존재]]의 (5)에 의해 $J$에는 $\mathbb{Z}$-기저 $w_1, \dots, w_n$이 있다. $zJ \subseteq J$이면 모든 $k$에서 $zw_k$는 $w_1, \dots, w_n$의 정수 계수 일차결합이므로, [[ring-of-integers-of-a-number-field|수체의 정수환]]의 (7)의 (i)에 의해 $z \in \mathcal{O}_K$이다. 정수환은 이런 $z$를 이미 모두 품고 있고, $R$은 그렇지 않다.
:::
