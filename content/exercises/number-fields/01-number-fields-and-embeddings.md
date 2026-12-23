---
written_by: Claude
status: reviewed
sources:
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises, 연습문제 19 (e) (p.203) — 문제 'X³ + 2X − 2 의 근을 붙인 체에서의 노름'과 닮은 계산(차수가 3인 수체의 원소를 곱하는 사상)"
added: 2026-12-23
---

:::exercise[X³ + 2X − 2 의 근을 붙인 체에서의 노름]
$g = X^3 + 2X - 2$이고 복소수 $\gamma$가 $g^{\iota}$의 근이며 $K = \iota(\mathbb{Q})(\gamma)$라 하자. 이 문제에서 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $K$는 차수가 $3$인 수체이고 $\gamma \in \mathcal{O}_K$임을 보여라.
2. 모든 유리수 $q$에서 $\operatorname{Nm}_K(\iota(q) - \gamma) = g(q)$임을 보여라.
3. $m - \gamma$가 $\mathcal{O}_K$의 가역원인 정수 $m$을 모두 구하고, 그때의 역원을 $1, \gamma, \gamma^2$의 정수 계수 일차결합으로 써라.
4. $\operatorname{Nm}_K(1 + \gamma^2)$과 $\operatorname{Tr}_K(1 + \gamma^2)$을 구하여라.
:::

:::solution
**1.** $g$의 최고차계수가 아닌 계수는 $0$, $2$, $-2$이고 모두 $2$의 배수이며 $2^2 \nmid 2$이다. [[eisenstein-criterion|아이젠슈타인 판정법]]의 (1)에 의해 $g$는 $\mathbb{Q}$ 위에서 기약이다. 따라서 $g^{\iota}$는 $\gamma$의 최소다항식이고 $\gamma$의 차수는 $3$이다. [[number-field|수체]]의 (2)에 의해 $K$는 수체이고 $\gamma$는 그 원시원이므로, (4)의 (i)에 의해 차수는 $3$이다. $g$가 모닉이고 계수가 정수이므로 $\gamma$는 [[algebraic-integer|대수적 정수]]이고 $\gamma \in \mathcal{O}_K$이다.

**2.** [[embeddings-of-a-number-field|수체의 매장]]의 (2)에 의해 $\gamma$의 매장의 값은 $g^{\iota}$의 세 근 $\gamma_1, \gamma_2, \gamma_3$이고, $g^{\iota} = (X - \gamma_1)(X - \gamma_2)(X - \gamma_3)$이다. 매장은 $\iota(q)$를 고정하므로 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (1)에 의해
$$
\begin{aligned}
&\iota\bigl(\operatorname{Nm}_K(\iota(q) - \gamma)\bigr) \\
&\quad = \prod_{k=1}^{3} (\iota(q) - \gamma_k) \\
&\quad = g^{\iota}(\iota(q)) = \iota(g(q))
\end{aligned}
$$
이다.

**3.** [[units-of-a-number-field|수체의 정수환의 가역원]]의 (1)에 의해 $m - \gamma$가 가역원인 것은 정확히 $g(m) = 1$이거나 $g(m) = -1$일 때이다. 곧 $m(m^2 + 2)$가 $3$이거나 $1$이다. 어느 쪽이든 $m > 0$이다. $m = 1$이면 값은 $3$이고, $m \ge 2$이면 값은 $12$ 이상이다. 따라서 $m = 1$뿐이다.

$g$를 $X - 1$로 나누면 $g = (X - 1)(X^2 + X + 3) + 1$이다. $X$에 $\gamma$를 넣으면 $0 = (\gamma - 1)(\gamma^2 + \gamma + 3) + 1$이므로
$$
(1 - \gamma)^{-1} = \gamma^2 + \gamma + 3
$$
이다.

**4.** $\gamma^3 = 2 - 2\gamma$이고 $\gamma^4 = 2\gamma - 2\gamma^2$이다. $\alpha = 1 + \gamma^2$을 기저 $1, \gamma, \gamma^2$의 항에 곱하면
$$
\begin{aligned}
\alpha \cdot 1 &= 1 + \gamma^2, \\
\alpha\gamma &= \gamma + \gamma^3 = 2 - \gamma, \\
\alpha\gamma^2 &= \gamma^2 + \gamma^4 = 2\gamma - \gamma^2
\end{aligned}
$$
이므로 $\operatorname{mul}_{\alpha}$의 행렬은
$$
\begin{pmatrix} 1 & 2 & 0 \\ 0 & -1 & 2 \\ 1 & 0 & -1 \end{pmatrix}
$$
이다. 노름과 대각합의 정의에 의해 $\operatorname{Nm}_K(\alpha)$는 그 행렬식 $1 \cdot (1 - 0) - 2 \cdot (0 - 2) = 5$이고, $\operatorname{Tr}_K(\alpha) = 1 - 1 - 1 = -1$이다.
:::

:::exercise[같은 체의 원소의 열의 판별식]
앞 문제의 $K$와 $\gamma$를 그대로 쓴다. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $0 \le k \le 4$인 정수 $k$마다 $\operatorname{Tr}_K(\gamma^k)$을 구하고 $\operatorname{disc}_K(1, \gamma, \gamma^2) = -140$임을 정의대로 셈하여라.
2. 유리수 $t$에 대하여 열 $1$, $\gamma + \iota(t)\gamma^2$, $\iota(t)\gamma + \gamma^2$의 판별식을 $t$로 나타내고, 이 열이 $K$의 기저인 $t$를 모두 구하여라.
3. $\operatorname{Tr}_K(x) = \operatorname{Tr}_K(\gamma x) = 0$이고 $\operatorname{Tr}_K(\gamma^2 x) = 1$인 $x \in K$를 구하여라.
:::

:::solution
**1.** [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (2)의 (ii)에 의해 $\operatorname{Tr}_K(1) = 3$이다. $\gamma$는 원시원이고 최소다항식의 $X^2$의 계수가 $0$이므로 (5)에 의해 $\operatorname{Tr}_K(\gamma) = 0$이다. 앞 문제의 4에서 $\operatorname{Tr}_K(\gamma^2) = -1 - 3 = -4$이다. $\gamma^3 = 2 - 2\gamma$, $\gamma^4 = 2\gamma - 2\gamma^2$이므로
$$
\begin{aligned}
\operatorname{Tr}_K(\gamma^3) &= 2 \cdot 3 - 2 \cdot 0 = 6, \\
\operatorname{Tr}_K(\gamma^4) &= 2 \cdot 0 - 2 \cdot (-4) = 8
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\operatorname{disc}_K(1, \gamma, \gamma^2) \\
&\quad = \det \begin{pmatrix} 3 & 0 & -4 \\ 0 & -4 & 6 \\ -4 & 6 & 8 \end{pmatrix} \\
&\quad = 3(-32 - 36) - 4(0 - 16) \\
&\quad = -204 + 64 = -140
\end{aligned}
$$
이다.

**2.** 새 열을 $1, \gamma, \gamma^2$으로 쓴 계수의 행렬은
$$
C = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & t \\ 0 & t & 1 \end{pmatrix}
$$
이고 $\det C = 1 - t^2$이다. [[discriminant-of-a-basis|수체의 원소의 열의 판별식]]의 (2)의 (i)에 의해 판별식은 $-140(1 - t^2)^2$이다. 같은 항목의 (3)에 의해 이 열이 기저인 것은 정확히 이 값이 $0$이 아닐 때, 곧 $t \ne 1$이고 $t \ne -1$일 때이다.

**3.** 같은 항목의 (5)의 (ii)에 의해 그런 $x$는 정확히 하나이다. $x = \iota(x_1) + \iota(x_2)\gamma + \iota(x_3)\gamma^2$으로 쓰면 1의 행렬에서
$$
\begin{aligned}
3x_1 - 4x_3 &= 0, \\
-4x_2 + 6x_3 &= 0, \\
-4x_1 + 6x_2 + 8x_3 &= 1
\end{aligned}
$$
이다. 앞의 두 식에서 $x_1 = \frac{4}{3}x_3$, $x_2 = \frac{3}{2}x_3$이고, 셋째 식은 $\bigl(-\frac{16}{3} + 9 + 8\bigr)x_3 = \frac{35}{3}x_3 = 1$이다. 따라서 $x_3 = \frac{3}{35}$, $x_1 = \frac{4}{35}$, $x_2 = \frac{9}{70}$이고
$$
x = \iota\Bigl(\frac{1}{70}\Bigr)(8 + 9\gamma + 6\gamma^2)
$$
이다.
:::

:::exercise[제곱이 1 + √6 인 수를 붙인 체의 매장]
$M = \iota(\mathbb{Q})(\sqrt{6})$이라 하고, 복소수 $\gamma$와 $\delta$를 $\gamma^2 = 1 + \sqrt{6}$, $\delta^2 = 1 - \sqrt{6}$이 되게 잡는다. $K = \iota(\mathbb{Q})(\gamma)$라 하자. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $1 + \sqrt{6}$은 $M$의 원소의 제곱이 아님을 보이고, $K$의 차수가 $4$임을 보여라.
2. $K$의 매장을 모두 구하고, 그 가운데 $M$으로 제한한 것이 $i_M$인 것을 가려내어라.
3. $\sigma(K) = K$인 $\sigma \in \operatorname{Emb}(K)$의 개수를 구하여라.
4. $\operatorname{Nm}_K(\gamma)$, $\operatorname{Nm}_K(\sqrt{6})$, $\operatorname{Nm}_K(2 + \gamma)$를 구하여라.
:::

:::solution
**1.** $1 + \sqrt{6} = \beta^2$인 $\beta \in M$이 있다고 하자. [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (2)의 (i)에 의해 $\operatorname{Nm}_M(1 + \sqrt{6}) = \operatorname{Nm}_M(\beta)^2 \ge 0$이다. 그런데 $M$의 매장은 $\sqrt{6}$을 $\sqrt{6}$과 $-\sqrt{6}$으로 보내므로 왼쪽은 $(1 + \sqrt{6})(1 - \sqrt{6})$이 주는 유리수 $-5$이다. 모순이다.

$\sqrt{6} = \gamma^2 - 1 \in K$이므로 $M \subseteq K$이고 $K = M(\gamma)$이다. $\gamma$는 $X^2 - (1 + \sqrt{6}) \in M[X]$의 근이고 $\gamma \notin M$이므로 $[K : M] = 2$이다. [[number-field|수체]]의 (5)의 (i)에 의해 $K$의 차수는 $2 \cdot 2 = 4$이다.

**2.** $(\gamma^2 - 1)^2 = 6$이므로 $\gamma$는 $g = X^4 - 2X^2 - 5$를 $\iota$로 옮긴 다항식의 근이다. $\gamma$의 차수가 $4$이므로 $g^{\iota}$는 $\gamma$의 최소다항식이다. $g^{\iota}(z) = 0$인 것은 $z^2 - 1$이 $\sqrt{6}$이거나 $-\sqrt{6}$인 것이므로 네 근은 $\gamma, -\gamma, \delta, -\delta$이다. [[embeddings-of-a-number-field|수체의 매장]]의 (2)에 의해 근마다 $\gamma$를 그 근으로 보내는 매장이 정확히 하나 있고, 매장은 이 넷이 전부이다.

$\sigma(\sqrt{6}) = \sigma(\gamma)^2 - 1$이므로 $\sigma(\gamma)$가 $\gamma$나 $-\gamma$이면 $\sigma(\sqrt{6}) = \sqrt{6}$이고, $\delta$나 $-\delta$이면 $\sigma(\sqrt{6}) = -\sqrt{6}$이다. $M = \iota(\mathbb{Q})(\sqrt{6})$이므로 $M$으로 제한한 것이 $i_M$인 매장은 앞의 둘이다.

**3.** $1 + \sqrt{6}$은 양수를 옮긴 수이므로 $\gamma$는 실수를 옮긴 수이고 $K \subseteq \iota(\mathbb{R})$이다. $\sigma(\gamma) = -\gamma$이면 $\sigma(K) \subseteq K$이므로 수체의 매장의 (6)의 (iii)에 의해 $\sigma(K) = K$이다. $\sigma(\gamma)$가 $\delta$나 $-\delta$이면 $\sigma(K)$는 $\delta$를 품는데, $\delta^2 = 1 - \sqrt{6}$은 음수를 옮긴 수이므로 $\delta \notin \iota(\mathbb{R})$이다. 따라서 $\sigma(K) \ne K$이다. 구하는 개수는 $2$이다.

**4.** 최소다항식의 상수항이 $-5$이고 차수가 짝수이므로 수체의 노름과 대각합의 (5)의 (ii)에 의해 $\operatorname{Nm}_K(\gamma) = -5$이다. $\operatorname{Nm}_M(\sqrt{6}) = -6$이고 $[K : M] = 2$이므로 (4)의 (i)에 의해 $\operatorname{Nm}_K(\sqrt{6}) = (-6)^2 = 36$이다. 또
$$
\begin{aligned}
&\prod_{\sigma \in \operatorname{Emb}(K)} (2 + \sigma(\gamma)) \\
&\quad = (-1)^4 \prod_{\sigma \in \operatorname{Emb}(K)} (-2 - \sigma(\gamma)) \\
&\quad = g^{\iota}(-2)
\end{aligned}
$$
이므로 (1)에 의해 $\operatorname{Nm}_K(2 + \gamma) = g(-2) = 16 - 8 - 5 = 3$이다.
:::

:::exercise[합동인 두 원소의 노름과 대각합]
$K$가 수체이고 $m$이 자연수이며, $\alpha, \beta \in \mathcal{O}_K$가 $\alpha - \beta \in \iota(m)\mathcal{O}_K$를 만족한다고 하자.

1. $\operatorname{Tr}_K(\alpha) \equiv \operatorname{Tr}_K(\beta) \pmod m$임을 보여라.
2. $\operatorname{Nm}_K(\alpha) \equiv \operatorname{Nm}_K(\beta) \pmod m$임을 보여라.
3. $m \ge 3$이고 $\alpha \in \mathcal{O}_K^{\times}$이며 $\alpha - 1 \in \iota(m)\mathcal{O}_K$이면 $\operatorname{Nm}_K(\alpha) = 1$임을 보여라. $m = 2$일 때는 어떤가?
:::

:::solution
$\alpha = \beta + \iota(m)x$인 $x \in \mathcal{O}_K$를 잡는다.

**1.** [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (2)의 (ii)에 의해 $\operatorname{Tr}_K(\alpha) = \operatorname{Tr}_K(\beta) + m \operatorname{Tr}_K(x)$이고, (6)의 (i)에 의해 세 대각합은 모두 정수이다.

**2.** $\gamma$가 $K$의 원시원이고 $E$가 $\iota(\mathbb{Q})$에 $\gamma$의 최소다항식의 근을 모두 붙인 체라 하자. [[number-field|수체]]의 (5)의 (iii)에 의해 $E$는 수체이다. $\sigma \in \operatorname{Emb}(K)$이면 $\sigma(\gamma) \in E$이므로 $\sigma(K) \subseteq E$이고, 수체의 노름과 대각합의 (6)의 (i)에 의해 $\sigma(\beta), \sigma(x) \in \mathcal{O}_E$이다. $\sigma$는 $\iota(m)$을 고정하므로
$$
\sigma(\alpha) = \sigma(\beta) + \iota(m)\sigma(x)
$$
이다. 곧 가환환 $\mathcal{O}_E/\iota(m)\mathcal{O}_E$에서 $\sigma(\alpha)$와 $\sigma(\beta)$의 류는 같다. 모든 $\sigma$에 걸쳐 곱하면 (1)에 의해
$$
\iota(\operatorname{Nm}_K(\alpha)) - \iota(\operatorname{Nm}_K(\beta)) = \iota(m)\eta
$$
인 $\eta \in \mathcal{O}_E$가 있다. $\eta$는 유리수 $\frac{1}{m}\bigl(\operatorname{Nm}_K(\alpha) - \operatorname{Nm}_K(\beta)\bigr)$을 옮긴 수이므로 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 (2)에 의해 이 유리수는 정수이다.

**3.** 2에 의해 $\operatorname{Nm}_K(\alpha) \equiv \operatorname{Nm}_K(1) = 1 \pmod m$이다. [[units-of-a-number-field|수체의 정수환의 가역원]]의 (1)에 의해 $\operatorname{Nm}_K(\alpha)$는 $1$이거나 $-1$인데, $-1 \equiv 1 \pmod m$이면 $m \mid 2$이므로 $m \ge 3$에서는 $1$이다.

$m = 2$이면 성립하지 않을 수 있다. $K$의 차수 $n$이 홀수일 때 $\alpha = -1$은 가역원이고 $\alpha - 1 = -\iota(2) \in \iota(2)\mathcal{O}_K$이지만 $\operatorname{Nm}_K(-1) = (-1)^n = -1$이다.
:::

:::exercise[매장의 값이 모두 실수인 원소의 제곱의 대각합]
$K$가 차수가 $n$인 수체이고 $\alpha \in \mathcal{O}_K$, $\alpha \ne 0$이며, $\alpha$의 매장의 값이 모두 실수를 옮긴 수라 하자.

1. $\operatorname{Tr}_K(\alpha^2) \ge n$임을 보여라.
2. 1에서 등호가 성립하는 것은 정확히 $\alpha = 1$이거나 $\alpha = -1$일 때임을 보여라.
3. 매장의 값이 모두 실수라는 가정과 $\alpha$가 $\mathcal{O}_K$에 속한다는 가정을 각각 빼면 1이 거짓이 되는 예를 들어라.
:::

:::solution
$K$의 매장을 겹치지 않게 늘어놓은 열을 $\sigma_1, \dots, \sigma_n$이라 하고, $\sigma_k(\alpha) = \iota(a_k)$인 실수 $a_k$를 잡는다. [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{Tr}_K(\alpha^2) &= a_1^2 + \cdots + a_n^2, \\
\operatorname{Nm}_K(\alpha)^2 &= a_1^2 \cdots a_n^2
\end{aligned}
$$
이다.

**1.** $\operatorname{Nm}_K(\alpha)$는 (3)과 (6)의 (i)에 의해 $0$이 아닌 정수이므로 $\operatorname{Nm}_K(\alpha)^2 \ge 1$이다. $T = \operatorname{Tr}_K(\alpha^2)$이라 하자. $a_1^2, \dots, a_n^2$에 산술–기하 평균 부등식([[weighted-am-gm-inequality|가중 산술–기하 평균 부등식과 횔더 부등식]]의 (2))을 쓰면
$$
1 \le a_1^2 \cdots a_n^2 \le \Bigl(\frac{T}{n}\Bigr)^n
$$
이다. $T \ge 0$이므로 $\frac{T}{n} \ge 1$이다.

**2.** $T = n$이면 위의 두 부등식이 모두 등호이다. 산술–기하 평균 부등식의 등호 조건에 의해 $a_1^2, \dots, a_n^2$은 모두 같고, 합이 $n$이므로 모두 $1$이다. $i_K$도 매장이므로 $\alpha^2 = 1$이고, $\alpha$는 $1$이거나 $-1$이다. 거꾸로 $\alpha^2 = 1$이면 $\operatorname{Tr}_K(\alpha^2) = \operatorname{Tr}_K(1) = n$이다.

**3.** 첫 문제의 $\gamma$($X^3 + 2X - 2$의 근)는 $\mathcal{O}_K$에 속하고 $0$이 아니지만 $\operatorname{Tr}_K(\gamma^2) = -4 < 3$이다. 또 아무 수체에서나 $\alpha = \iota\bigl(\frac{1}{2}\bigr)$은 매장의 값이 모두 실수이지만 $\operatorname{Tr}_K(\alpha^2) = \frac{n}{4} < n$이다. 이 $\alpha$는 $\mathcal{O}_K$에 속하지 않는다.
:::

:::exercise[7의 세제곱근을 붙인 두 체]
$\gamma = \iota(\sqrt[3]{7})$이고 $w$가 $w^2 + w + 1 = 0$인 복소수라 하자. $K_1 = \iota(\mathbb{Q})(\gamma)$, $K_2 = \iota(\mathbb{Q})(w\gamma)$로 둔다.

1. $K_1$과 $K_2$는 차수가 $3$인 서로 다른 수체이고 $K_1 \cap K_2 = \iota(\mathbb{Q})$임을 보여라.
2. $K_1$과 $K_2$를 모두 포함하는 수체 가운데 가장 작은 $L = \iota(\mathbb{Q})(\gamma, w\gamma)$의 차수를 구하여라. "교집합이 $\iota(\mathbb{Q})$이면 둘을 포함하는 가장 작은 수체의 차수는 두 차수의 곱이다"는 참인가?
3. $\operatorname{Emb}(K_1) \times \operatorname{Emb}(K_2)$의 순서쌍 $(\tau_1, \tau_2)$ 가운데, $\sigma|_{K_1} = \tau_1$이고 $\sigma|_{K_2} = \tau_2$인 $\sigma \in \operatorname{Emb}(L)$이 있는 것을 모두 구하여라.
:::

:::solution
**1.** [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 $X^3 - 7$은 $\mathbb{Q}$ 위에서 기약이다. $w^3 - 1 = (w - 1)(w^2 + w + 1) = 0$이므로 $\gamma$와 $w\gamma$는 모두 $X^3 - 7$을 옮긴 다항식의 근이고, 차수가 $3$이다. 따라서 $K_1$과 $K_2$는 차수가 $3$인 수체이다. $K_1 \subseteq \iota(\mathbb{R})$이다. $(2w + 1)^2 = -3$이므로 $w \notin \iota(\mathbb{R})$이고 $w\gamma \notin \iota(\mathbb{R})$이다. 따라서 $K_1 \ne K_2$이다.

$M = K_1 \cap K_2$는 $\mathbb{C}$의 부분체이다. [[number-field|수체]]의 (5)의 (i)에 의해 그 차수는 $3$을 나눈다. 차수가 $3$이면 $[K_1 : M] = [K_2 : M] = 1$이어서 $K_1 = M = K_2$가 되므로 모순이다. 따라서 차수는 $1$이고 (1)에 의해 $M = \iota(\mathbb{Q})$이다.

**2.** $w = (w\gamma)\gamma^{-1} \in L$이므로 $L = K_1(w)$이다. $w$는 $K_1$의 원소가 아니고 $X^2 + X + 1$의 근이므로 $[L : K_1] = 2$이고 $L$의 차수는 $2 \cdot 3 = 6$이다. 두 차수의 곱은 $9$이므로 그 문장은 거짓이다.

**3.** 순서쌍은 $3 \cdot 3 = 9$개이고, [[embeddings-of-a-number-field|수체의 매장]]의 (3)에 의해 $\tau_1(\gamma)$와 $\tau_2(w\gamma)$로 정해진다. 두 값은 $X^3 - 7$의 세 근 가운데 있다. $\sigma \in \operatorname{Emb}(L)$은 단사이고 $\gamma \ne w\gamma$이므로 $\sigma(\gamma) \ne \sigma(w\gamma)$이다. 따라서 $\tau_1(\gamma) = \tau_2(w\gamma)$인 세 순서쌍은 나올 수 없고, 남는 것은 $6$개이다. 한편 $L = \iota(\mathbb{Q})(\gamma, w\gamma)$이므로 $\sigma$는 $\sigma(\gamma)$와 $\sigma(w\gamma)$로 정해지고, (2)에 의해 $\operatorname{Emb}(L)$의 원소는 $6$개이다. 서로 다른 $\sigma$는 서로 다른 순서쌍을 주므로, 구하는 것은 정확히 $\tau_1(\gamma) \ne \tau_2(w\gamma)$인 여섯 순서쌍이다.
:::
