---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[부등식으로 주어진 지수 집합의 극소 원소]
$U = \{(a, b) \in \mathbb{Z}_{\ge 0}^2 : a^2 + b \ge 5\}$라 하고, $F$가 체, $P = F[X, Y]$라 하자.

1. $U$가 위로 닫혀 있음을 보이고 $\operatorname{Min}(U)$를 구하라.
2. $M_U$를 유한 개의 단항식으로 생성한 아이디얼로 써라.
3. $f = X^4 - X^2Y + Y^6$과 $g = f + XY^3$은 $M_U$에 속하는가?
:::

:::solution
**1.** $(a, b) \le (a', b')$이면 $0 \le a \le a'$, $b \le b'$이므로 $a'^2 + b' \ge a^2 + b$이다. 그래서 $U$는 위로 닫혀 있다.

$B = \{(0, 5), (1, 4), (2, 1), (3, 0)\}$으로 두면 $B \subseteq U$이다. $(a, b) \in U$라 하자. $a = 0$이면 $b \ge 5$, $a = 1$이면 $b \ge 4$, $a = 2$이면 $b \ge 1$이고, $a \ge 3$이면 $(3, 0) \le (a, b)$이다. 어느 경우에나 $B$의 어떤 원소가 $(a, b)$ 이하이므로 [[dickson-lemma|딕슨 보조정리]]의 (3)에 의해 $\operatorname{Min}(U) \subseteq B$이다.

$B$의 네 원소는 첫째 성분이 커질수록 둘째 성분이 작아지므로 서로 다른 둘은 비교 가능하지 않다. $b \in B$이면 딕슨 보조정리의 (1)에 의해 $\mu \le b$인 $\mu \in \operatorname{Min}(U) \subseteq B$가 있고, 따라서 $\mu = b$이다. 곧 $\operatorname{Min}(U) = B$이다.

**2.** [[upward-closed-sets-of-exponents|위로 닫힌 지수 집합과 단항식 아이디얼]]의 (5)에 의해
$$
\begin{aligned}
M_U = {}&X^3P + X^2YP \\
&+ XY^4P + Y^5P
\end{aligned}
$$
이다.

**3.** $f$의 받침은 $(4, 0)$, $(2, 1)$, $(0, 6)$이고 $a^2 + b$의 값은 차례로 $16$, $5$, $6$이므로 $f \in M_U$이다. $g$의 받침에는 $(1, 3)$이 있고 $1 + 3 = 4 < 5$이므로 $g \notin M_U$이다.
:::

:::exercise[단항식 아이디얼의 합과 교집합]
$n \ge 0$이 정수이고 $R$이 단위원을 갖는 가환환, $P = R[X_1, \dots, X_n]$이며 $U, V \subseteq \mathbb{Z}_{\ge 0}^n$이 위로 닫혀 있다고 하자.

1. $U \cup V$와 $U \cap V$가 위로 닫혀 있고 $M_U + M_V = M_{U \cup V}$, $M_U \cap M_V = M_{U \cap V}$임을 보여라.
2. $A$, $B$가 $U = A^{\uparrow}$, $V = B^{\uparrow}$인 집합이면 $U \cap V = \{\alpha \vee \beta : \alpha \in A,\ \beta \in B\}^{\uparrow}$임을 보여라.
3. $P = R[X, Y]$에서 $I = X^3P + XYP$, $J = Y^2P + X^2YP$라 하자. $I + J$와 $I \cap J$를 각각 될 수 있는 대로 적은 개수의 단항식으로 생성한 아이디얼로 써라.
:::

:::solution
**1.** $\gamma \in U \cup V$이고 $\gamma \le \delta$이면 $\gamma$가 속한 쪽이 위로 닫혀 있으므로 $\delta \in U \cup V$이다. $U \cap V$에서도 두 집합에 각각 쓰면 된다.

$\operatorname{supp} f$가 $U$와 $V$에 모두 포함되는 것은 $U \cap V$에 포함되는 것과 같으므로 $M_U \cap M_V = M_{U \cap V}$이다. 또 $M_U$와 $M_V$는 $M_{U \cup V}$에 포함되므로 $M_U + M_V \subseteq M_{U \cup V}$이다. 거꾸로 $f \in M_{U \cup V}$이면 $f$의 항 가운데 지수가 $U$에 속하는 것의 합을 $f_1$이라 하고 $f_2 = f - f_1$이라 하자. $f_2$의 받침은 $U \cup V$에 속하면서 $U$에 속하지 않는 지수로 이루어지므로 $V$에 포함된다. 따라서 $f = f_1 + f_2 \in M_U + M_V$이다.

**2.** $\delta \in U \cap V$인 것은 정확히 $\alpha \le \delta$인 $\alpha \in A$와 $\beta \le \delta$인 $\beta \in B$가 있을 때이다. [[exponent-vectors|지수 벡터]]의 (5)의 (i)에 의해 이것은 $\alpha \vee \beta \le \delta$인 $\alpha \in A$, $\beta \in B$가 있다는 것과 같다. $A$나 $B$가 공집합이면 양쪽이 모두 공집합이다.

**3.** [[upward-closed-sets-of-exponents|위로 닫힌 지수 집합과 단항식 아이디얼]]의 (5)에 의해 $A = \{(3, 0), (1, 1)\}$, $B = \{(0, 2), (2, 1)\}$일 때 $I = M_{A^{\uparrow}}$, $J = M_{B^{\uparrow}}$이다.

$A^{\uparrow} \cup B^{\uparrow} = (A \cup B)^{\uparrow}$이고, $(1, 1) \le (2, 1)$이므로 극소 원소는 $(3, 0)$, $(1, 1)$, $(0, 2)$이다. 그래서
$$
I + J = X^3P + XYP + Y^2P
$$
이다. 교집합에서는 2의 네 최댓값이
$$
\begin{aligned}
(3, 0) \vee (0, 2) &= (3, 2), \\
(3, 0) \vee (2, 1) &= (3, 1), \\
(1, 1) \vee (0, 2) &= (1, 2), \\
(1, 1) \vee (2, 1) &= (2, 1)
\end{aligned}
$$
이고 극소 원소는 $(1, 2)$와 $(2, 1)$이다. 그래서 $I \cap J = XY^2P + X^2YP$이다.

단항식의 개수는 더 줄일 수 없다. 어떤 단항식들로 생성한 아이디얼이 $M_W$와 같으면 위로 닫힌 지수 집합과 단항식 아이디얼의 (4)와 (5)에 의해 그 지수의 집합 $C$는 $C^{\uparrow} = W$를 만족하고, [[dickson-lemma|딕슨 보조정리]]의 (3)에 의해 $\operatorname{Min}(W) \subseteq C$이기 때문이다.
:::

:::exercise[주어진 비교를 지키는 순서]
$n = 2$이고 부정원은 $X$, $Y$이다. $\mathbb{Z}_{\ge 0}^2$ 위의 단항식 순서 $\preceq$에 대한 두 조건
$$
\begin{aligned}
&(1, 0) \prec (0, 2), \\
&(0, 3) \prec (2, 0)
\end{aligned}
$$
를 생각한다. 곧 $X$는 $Y^2$보다 앞에, $Y^3$은 $X^2$보다 앞에 있다.

1. 사전식 순서와 차수 사전식 순서는 각각 두 조건 가운데 어느 것을 만족하는가?
2. 두 조건을 모두 만족하는 단항식 순서를 하나 찾아라.
3. 둘째 조건을 $(0, 4) \prec (2, 0)$으로 바꾸면 두 조건을 모두 만족하는 단항식 순서가 없음을 보여라.
:::

:::solution
**1.** 사전식 순서에서는 첫째 성분이 큰 쪽이 뒤에 있으므로 $(0, 2) \prec_{\mathrm{lex}} (1, 0)$이고 $(0, 3) \prec_{\mathrm{lex}} (2, 0)$이다. 둘째 조건만 만족한다. 차수 사전식 순서에서는 $1 < 2$이므로 $(1, 0) \prec_{\mathrm{dlex}} (0, 2)$이고, $2 < 3$이므로 $(2, 0) \prec_{\mathrm{dlex}} (0, 3)$이다. 첫째 조건만 만족한다.

**2.** 무게 $w = (w_1, w_2)$를 먼저 보는 순서를 쓴다. $w_1 < 2w_2$이고 $3w_2 < 2w_1$이면 된다. $w = (5, 3)$은 $5 < 6$, $9 < 10$이어서 두 부등식을 만족한다. [[standard-monomial-orders|사전식 순서와 차수 순서]]의 (3)에 의해 $\preceq_{\mathrm{lex}}$보다 이 무게를 먼저 보는 순서는 단항식 순서이고 두 조건을 모두 만족한다.

**3.** 그런 단항식 순서 $\preceq$가 있다고 하자. $(1, 0) \prec (0, 2)$를 두 번 더하면 [[monomial-order|단항식 순서]]의 (3)에 의해 $(2, 0) \prec (0, 4)$이다. 이것은 $(0, 4) \prec (2, 0)$과 함께 성립할 수 없다.
:::

:::exercise[아래에 유한 개만 있는 무게 순서]
$n \ge 0$이 정수이고 $w \in \mathbb{Z}_{\ge 0}^n$이며 $\preceq$가 $\mathbb{Z}_{\ge 0}^n$ 위의 단항식 순서라 하자. $\preceq^w$는 $w$의 무게를 $\preceq$보다 먼저 보는 순서이다.

1. $w$의 모든 성분이 $1$ 이상이면 모든 $\alpha$에서 $\{\beta : \beta \preceq^w \alpha\}$가 유한집합임을 보여라.
2. $n = 2$이고 $w = (1, 2)$이면 $\preceq^w$는 차수 순서가 아님을 보여라. 곧 아래에 늘 유한 개만 있다고 해서 차수 순서인 것은 아니다.
3. $w$에 $0$인 성분과 $1$ 이상인 성분이 모두 있으면, $\{\beta : \beta \preceq^w \alpha\}$가 무한집합인 $\alpha$가 있음을 보여라.
:::

:::solution
**1.** $\beta \preceq^w \alpha$이면 [[standard-monomial-orders|사전식 순서와 차수 순서]]의 (3)에 의해 $|\beta|_w \le |\alpha|_w$이다. 모든 $k$에서 $w_k \ge 1$이므로 $\beta_k \le w_k\beta_k$이고, 더하면 $|\beta| \le |\beta|_w \le |\alpha|_w$이다. [[exponent-vectors|지수 벡터]]의 (6)의 (iii)에 의해 전체 차수가 $|\alpha|_w$ 이하인 지수 벡터는 유한 개이다.

**2.** $\alpha = (0, 2)$, $\beta = (3, 0)$이면 $|\alpha| = 2 < 3 = |\beta|$이다. 그런데 $|\alpha|_w = 4$이고 $|\beta|_w = 3$이므로 $\beta \prec^w \alpha$이다. 차수 순서라면 $\alpha \prec^w \beta$여야 한다.

**3.** $w_k = 0$, $w_j \ge 1$이라 하고 $\alpha = \mathbf{u}_j$로 둔다. 정수 $m \ge 0$마다 $k$번째 성분이 $m$이고 다른 성분이 모두 $0$인 지수 벡터의 무게는 $w_km = 0$이고, $|\alpha|_w = w_j \ge 1$이다. 그러므로 이 지수 벡터는 모두 $\alpha$보다 $\prec^w$의 뜻으로 작다. $m$이 다르면 지수 벡터도 다르므로 $\alpha$ 아래에 무한히 많다.
:::

:::exercise[곱이 항이면 인수도 항]
항은 $0$이 아닌 상수와 단항식의 곱 $cX^\gamma$이다. $n \ge 0$은 정수이다.

1. $R$이 정역이고 $f, g \in R[X_1, \dots, X_n]$이며 $fg$가 항이라 하자. 단항식 순서를 하나 정해 $f$와 $g$의 받침에서 가장 큰 지수와 가장 작은 지수를 비교하여, $f$와 $g$도 항임을 보여라.
2. $\mathbb{Z}_6[X, Y]$에서 $([2]X + [3]Y)([3]X + [2]Y)$를 계산하고, 1에서 정역이라는 가정이 필요함을 설명하라.
:::

:::solution
**1.** $fg = cX^\gamma$, $c \ne 0$이라 하면 $f \ne 0$, $g \ne 0$이다. $\preceq$를 사전식 순서로 정한다. $\lambda = \operatorname{lead}(f)$, $\mu = \operatorname{lead}(g)$라 하고, $\preceq$에 관한 $\operatorname{supp} f$의 최소 원소를 $\sigma$, $\operatorname{supp} g$의 최소 원소를 $\tau$라 하자.

$R$이 정역이므로 [[leading-exponent|선두 지수와 선두계수]]의 (3)의 (ii)에 의해 $\operatorname{lead}(fg) = \lambda + \mu$이고, 따라서 $\lambda + \mu = \gamma$이다.

이번에는 $\alpha_1 \in \operatorname{supp} f$, $\beta_1 \in \operatorname{supp} g$이고 $\alpha_1 + \beta_1 = \sigma + \tau$라 하자. $\sigma \preceq \alpha_1$, $\tau \preceq \beta_1$이고, 둘 가운데 하나라도 $\prec$이면 [[monomial-order|단항식 순서]]의 (3)에 의해 $\sigma + \tau \prec \alpha_1 + \beta_1$이 되어 어긋난다. 그래서 $\alpha_1 = \sigma$, $\beta_1 = \tau$이고, [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (6)의 (v)에 의해
$$
\begin{aligned}
&\operatorname{coef}_{\sigma + \tau}(fg) \\
&\quad = \operatorname{coef}_\sigma(f) \operatorname{coef}_\tau(g) \ne 0
\end{aligned}
$$
이다. $fg$의 받침은 $\{\gamma\}$이므로 $\sigma + \tau = \gamma$이다.

$\sigma \preceq \lambda$이고 $\tau \preceq \mu$이다. 하나라도 $\prec$이면 다시 단항식 순서의 (3)에 의해 $\gamma = \sigma + \tau \prec \lambda + \mu = \gamma$가 되어 모순이다. 그러므로 $\sigma = \lambda$, $\tau = \mu$이고, 받침의 최소 원소와 최대 원소가 같으므로 $f$와 $g$의 받침은 원소가 하나씩이다.

**2.** 전개하면
$$
\begin{aligned}
&[6]X^2 + ([4] + [9])XY + [6]Y^2 \\
&\quad = [13]XY = XY
\end{aligned}
$$
이다. 곱은 항이지만 두 인수는 항이 두 개씩이어서 항이 아니다. $\mathbb{Z}_6$에서는 $[2][3] = [0]$이므로 정역이 아니다. 위의 풀이에서 쓴 "선두계수끼리의 곱과 가장 작은 지수의 계수끼리의 곱이 $0$이 아니다"가 이 예에서는 성립하지 않는다.
:::

:::exercise[선두항이 될 수 있는 항]
$P = \mathbb{Q}[X, Y]$이다. 단항식 순서를 바꾸어 가며 선두항을 살핀다.

1. $f = X^2 + XY + Y^2$의 선두 지수가 될 수 있는 지수를 모두 구하고, 될 수 있는 지수마다 그렇게 되는 단항식 순서를 하나씩 들어라.
2. $g = X^3 + XY + Y^3$의 선두 지수는 어떤 단항식 순서에서도 $(1, 1)$이 아님을 보여라.
3. $h = X^3 + X^2Y^2 + Y^3$의 선두 지수가 될 수 있는 지수를 모두 구하라.
:::

:::solution
사전식 순서보다 무게 $(0, 1)$을 먼저 보는 순서를 $\preceq^{Y}$로 쓰자. [[standard-monomial-orders|사전식 순서와 차수 순서]]의 (3)에 의해 단항식 순서이고, 둘째 성분이 큰 쪽이 뒤에 있다.

**1.** 사전식 순서에서는 $(2, 0)$이, $\preceq^Y$에서는 $(0, 2)$가 선두 지수이다. $(1, 1)$은 될 수 없다. 어떤 단항식 순서에서 $(2, 0) \prec (1, 1)$이고 $(0, 2) \prec (1, 1)$이라면 [[monomial-order|단항식 순서]]의 (3)에 의해 두 부등식을 더한 $(2, 2) \prec (2, 2)$가 성립해야 하는데 그럴 수 없다. 답은 $(2, 0)$과 $(0, 2)$이다.

**2.** $(3, 0) \prec (1, 1)$이고 $(0, 3) \prec (1, 1)$이라 하고 더하면 $(3, 3) \prec (2, 2)$이다. 그런데 $(2, 2) \le (3, 3)$이므로 단항식 순서의 (2)에 의해 $(2, 2) \prec (3, 3)$이어서 모순이다.

**3.** 받침의 세 지수가 모두 될 수 있다. 사전식 순서에서는 $(3, 0)$, $\preceq^Y$에서는 $(0, 3)$이다. 차수 사전식 순서에서는 전체 차수가 $3$, $4$, $3$이므로 $(2, 2)$이다.
:::

:::exercise[더하기를 지키지 않는 정렬 순서]
$\alpha \in \mathbb{Z}_{\ge 0}^2$의 두 성분 가운데 작지 않은 쪽을 $m(\alpha)$로 쓴다. $\alpha \prec \beta$를 "$m(\alpha) < m(\beta)$이거나, $m(\alpha) = m(\beta)$이고 $\alpha \prec_{\mathrm{lex}} \beta$"로 정하고, $\preceq$를 "$\prec$이거나 같다"로 정한다.

1. $\preceq$가 $\mathbb{Z}_{\ge 0}^2$ 위의 전순서이고 모든 $\alpha$에서 $\mathbf{0} \preceq \alpha$이며, 공집합이 아닌 모든 부분집합이 최소 원소를 가짐을 보여라.
2. $\preceq$가 단항식 순서가 아님을 보여라.
3. $f = X^2Y^2 + Y^3 \in \mathbb{Q}[X, Y]$의 받침에서 $\preceq$에 관한 최대 원소를 $\lambda$라 하자. $X^2f$의 받침에서 최대 원소는 $(2, 0) + \lambda$인가?
:::

:::solution
**1.** *전순서.* $\alpha \ne \beta$이면 $m(\alpha) < m(\beta)$, $m(\beta) < m(\alpha)$, $m(\alpha) = m(\beta)$ 가운데 하나이고, 마지막 경우에는 $\prec_{\mathrm{lex}}$로 비교되므로, $\alpha \prec \beta$와 $\beta \prec \alpha$ 가운데 꼭 하나가 성립한다. $\alpha \prec \beta$이고 $\beta \prec \gamma$이면 $m(\alpha) \le m(\beta) \le m(\gamma)$이다. 어느 한쪽이 $<$이면 $m(\alpha) < m(\gamma)$이고, 둘 다 등호이면 $\alpha \prec_{\mathrm{lex}} \beta \prec_{\mathrm{lex}} \gamma$이다. 어느 경우에나 $\alpha \prec \gamma$이다.

*$\mathbf{0}$이 최소.* $\alpha \ne \mathbf{0}$이면 $m(\alpha) \ge 1 > 0 = m(\mathbf{0})$이다.

*최소 원소.* $S \ne \emptyset$이고 $\alpha \in S$라 하자. $\beta \preceq \alpha$이면 $m(\beta) \le m(\alpha)$이므로 $\beta \le (m(\alpha), m(\alpha))$이고, [[exponent-vectors|지수 벡터]]의 (6)의 (i)에 의해 이런 $\beta$는 유한 개이다. 그러므로 $\{\beta \in S : \beta \preceq \alpha\}$는 $\alpha$를 원소로 갖는 유한집합이고 전순서 $\preceq$에 관한 최소 원소를 갖는다. $S$의 나머지 원소는 $\alpha$보다 크므로 이것이 $S$의 최소 원소이다.

**2.** $m(2, 2) = 2 < 3 = m(0, 3)$이므로 $(2, 2) \prec (0, 3)$이다. 양쪽에 $(2, 0)$을 더하면 $(4, 2)$와 $(2, 3)$이고 $m(4, 2) = 4 > 3 = m(2, 3)$이므로 $(2, 3) \prec (4, 2)$이다. [[monomial-order|단항식 순서]]의 조건 (나)가 깨진다.

[[monomial-orders-are-well-orderings|단항식 순서는 정렬 순서이다]]의 (2)는 (나)를 만족하는 전순서에서만 단항식 순서인 것과 정렬 순서인 것이 같다고 한다. 이 예는 (나)를 빼면 정렬 순서라도 단항식 순서가 아닐 수 있음을 보인다.

**3.** 아니다. 2에 의해 $\lambda = (0, 3)$이고 $(2, 0) + \lambda = (2, 3)$이다. 그런데 $X^2f = X^4Y^2 + X^2Y^3$의 받침에서 최대 원소는 $(4, 2)$이다. 단항식을 곱하면 선두 지수가 그만큼 옮겨진다는 [[leading-exponent|선두 지수와 선두계수]]의 (4)는 (나)가 있어야 성립한다.
:::
