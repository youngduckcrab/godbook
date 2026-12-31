---
written_by: Claude
status: reviewed
sources:
  - ref: mathlib4-four-functions
    loc: "FourFunctions.lean:388–403"
added: 2026-12-31
---

:::exercise[두 자리의 FKG 조건]
$S = \{1, 2\}$, $D = \{0, 1\}$이고 $D^S$의 배열을 두 값을 이어 적은 $00$, $10$, $01$, $11$로 쓴다. $c > 0$이고
$$
\begin{aligned}
w(00) &= 2, & w(10) &= 1, \\
w(01) &= 3, & w(11) &= c
\end{aligned}
$$
라 하자. 이 가중치를 그 합으로 나눈 확률을 $P$로 쓰고 $\mathcal{A}_i = \{\omega : \omega(i) = 1\}$로 둔다.

1. $w$가 FKG 조건을 만족하는 $c$의 범위를 구하라.
2. $c = 1$일 때 $P(\mathcal{A}_1)$, $P(\mathcal{A}_2)$, $P(\mathcal{A}_1 \cap \mathcal{A}_2)$를 구하고 FKG 부등식의 결론과 견주어라.
3. $w$의 값이 모두 양수인 일반적인 경우에, $P(\mathcal{A}_1)P(\mathcal{A}_2) \le P(\mathcal{A}_1 \cap \mathcal{A}_2)$인 것은 정확히 $w$가 FKG 조건을 만족할 때임을 보여라.
:::

:::solution
**1.** [[fkg-inequality|FKG 부등식]]의 (3)에 의해, 값이 모두 양수인 $w$가 FKG 조건을 만족하는 것은 정확히 서로 다른 두 자리의 부등식 $w(10)\,w(01) \le w(11)\,w(00)$이 성립할 때이다. 이것은 $3 \le 2c$, 곧 $c \ge \frac{3}{2}$이다.

**2.** 가중치의 합은 $7$이다. 따라서
$$
\begin{aligned}
P(\mathcal{A}_1) &= \frac{2}{7}, \qquad P(\mathcal{A}_2) = \frac{4}{7}, \\
P(\mathcal{A}_1 \cap \mathcal{A}_2) &= \frac{1}{7}
\end{aligned}
$$
이다. $\frac{2}{7}\cdot\frac{4}{7} = \frac{8}{49}$이고 $\frac{1}{7} = \frac{7}{49}$이므로, 두 증가사건의 교집합의 확률이 확률의 곱보다 작다. $c = 1 < \frac{3}{2}$이어서 FKG 조건이 깨져 있으므로 FKG 부등식의 (2)와 어긋나지 않는다.

**3.** 네 배열의 확률을 $p_{00}$, $p_{10}$, $p_{01}$, $p_{11}$로 쓴다. 합이 $1$이므로
$$
\begin{aligned}
&P(\mathcal{A}_1 \cap \mathcal{A}_2) - P(\mathcal{A}_1)P(\mathcal{A}_2) \\
&= p_{11} - (p_{11} + p_{10})(p_{11} + p_{01}) \\
&= p_{11}(1 - p_{11} - p_{10} - p_{01}) - p_{10}p_{01} \\
&= p_{11}p_{00} - p_{10}p_{01}
\end{aligned}
$$
이다. 이 수가 $0$ 이상인 것은 정확히 $w(10)\,w(01) \le w(11)\,w(00)$일 때이고, 1에서 본 대로 이것은 $w$가 FKG 조건을 만족한다는 말이다.
:::

:::exercise[가운데 점 여럿을 거치는 두 점]
$n \ge 1$이고 $G_n$은 꼭짓점이 $a$, $b$, $1, \dots, n$이고 변이 $\{a, i\}$, $\{b, i\}$($1 \le i \le n$)인 그래프이다. 모든 변의 상호작용이 실수 $J$이고 외부장이 $0$인 이징 모형을 생각한다.

1. 다음을 보여라.
   $$
   \langle \sigma_a\sigma_b \rangle_{G_n} = \frac{(\cosh 2J)^n - 1}{(\cosh 2J)^n + 1}
   $$
2. $n = 1$일 때의 값을 [[ising-chain-correlations|1차원 이징 모형의 상관]]의 (2)로 확인하라.
3. $J \ne 0$이면 이 값이 $n$에 대하여 순증가하고 $1$로 수렴함을 보여라. $J > 0$일 때 $n$에 대하여 줄지 않는다는 것만을 계산 없이 설명하라.
:::

:::solution
**1.** $\sigma_a$와 $\sigma_b$를 고정하고 $1, \dots, n$의 스핀에 대하여 더한다. $i$가 받는 몫은 $\exp(J\sigma_i(\sigma_a + \sigma_b))$이므로 [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (2)에 의해 그 합은 $\bigl(2\cosh(J(\sigma_a + \sigma_b))\bigr)^n$이다. $\sigma_a = \sigma_b$이면 이것은 $(2\cosh 2J)^n$이고, $\sigma_a \ne \sigma_b$이면 $2^n$이다. 두 경우가 각각 두 번씩 나오므로
$$
\begin{aligned}
Z &= 2^{n+1}\bigl((\cosh 2J)^n + 1\bigr), \\
Z\,\langle \sigma_a\sigma_b \rangle &= 2^{n+1}\bigl((\cosh 2J)^n - 1\bigr)
\end{aligned}
$$
이다. 나누면 구하는 식이다.

**2.** $G_1$은 $a$, $1$, $b$를 차례로 잇는 경로 그래프이므로 1차원 이징 모형의 상관의 (2)에 의해 값은 $(\tanh J)^2$이다. 1의 식은 $\frac{\cosh 2J - 1}{\cosh 2J + 1}$이고, [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (6)에 의해 이것은 $(\tanh J)^2$과 같다.

**3.** $u_n = (\cosh 2J)^n$으로 두면 값은 $1 - \frac{2}{u_n + 1}$이다. $J \ne 0$이면 $\cosh 2J > 1$이므로 $u_n$은 순증가하고 위로 유계가 아니다([[geometric-sequence-limit|등비수열의 극한]]의 (3)). 따라서 $\frac{2}{u_n + 1}$는 순감소하며 $0$으로 수렴하고, 값은 순증가하며 $1$로 수렴한다.

$J > 0$이면 $G_n$은 $G_{n+1}$의 부분그래프이고 상호작용이 모두 $0$ 이상이므로 [[griffiths-second-inequality|그리피스의 둘째 부등식]]의 (4)의 (ii)에 의해 $\langle \sigma_a\sigma_b \rangle_{G_n} \le \langle \sigma_a\sigma_b \rangle_{G_{n+1}}$이다.

$|J|$가 작으면 길 하나로 얻는 상관 $(\tanh J)^2$은 작다. 그래도 길이 많으면 두 스핀은 거의 언제나 같다.
:::

:::exercise[스핀 상관으로 만든 거리]
$G = (V, E)$가 [[components-of-a-graph|이어져 있는]] 그래프이고, 모든 $e \in E$에서 $J_e > 0$, 모든 $x \in V$에서 $h_x \ge 0$이라 하자. $\langle \cdot \rangle = \langle \cdot \rangle_{G;J,h}$로 쓴다.

1. 모든 $x$, $y$, $z \in V$에서 $\langle \sigma_x\sigma_y \rangle\langle \sigma_y\sigma_z \rangle \le \langle \sigma_x\sigma_z \rangle$임을 보여라.
2. $x = x_0, x_1, \dots, x_k = y$가 $k \ge 1$인 경로이고 $e_i = \{x_{i-1}, x_i\}$이면
   $$
   \prod_{i=1}^{k}\tanh J_{e_i} \le \langle \sigma_x\sigma_y \rangle
   $$
   임을 보여라.
3. $\rho(x, y) = -\ln\langle \sigma_x\sigma_y \rangle$로 두면 $\rho$는 $V$ 위에서 거리의 조건을 만족함을 보여라. 곧 $\rho(x, y) = \rho(y, x) \ge 0$이고, $\rho(x, y) = 0$인 것은 정확히 $x = y$일 때이며, $\rho(x, z) \le \rho(x, y) + \rho(y, z)$이다.
:::

:::solution
**1.** 세 점이 서로 다르면 $A = \{x, y\}$, $B = \{y, z\}$로 둔다. $\sigma_A\sigma_B = \sigma_x\sigma_z$이므로([[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (7)) [[griffiths-second-inequality|그리피스의 둘째 부등식]]의 (1)이 구하는 부등식이다.

$x = y$이거나 $y = z$이면 $\langle (\sigma_y)^2 \rangle = 1$이므로 양쪽이 같다. $x = z \ne y$이면 오른쪽은 $1$이고 왼쪽은 $\langle \sigma_x\sigma_y \rangle^2 \le 1$이다.

**2.** 경로의 꼭짓점과 변으로 된 부분그래프를 $H$라 하자. $H$ 위의 외부장을 $0$으로 바꾸고 그리피스의 둘째 부등식의 (4)의 (i)과 (ii)를 차례로 쓰면
$$
\begin{aligned}
\langle \sigma_x\sigma_y \rangle_{H;J,0} &\le \langle \sigma_x\sigma_y \rangle_{H;J,h} \\
&\le \langle \sigma_x\sigma_y \rangle_{G;J,h}
\end{aligned}
$$
이다. $H$는 꼭짓점 $k + 1$개인 경로 그래프의 번호를 바꾼 것이므로 맨 왼쪽은 [[ising-chain-correlations|1차원 이징 모형의 상관]]의 (2)에 의해 $\prod_{i=1}^{k}\tanh J_{e_i}$이다.

**3.** $G$가 이어져 있으므로 $x \ne y$이면 두 점을 잇는 경로가 있고, $J_e > 0$이면 $\tanh J_e > 0$이므로 2에 의해 $\langle \sigma_x\sigma_y \rangle > 0$이다. $x = y$이면 이 값은 $1$이다. 따라서 $\rho$는 실수값으로 잘 정해진다. $\langle \sigma_x\sigma_y \rangle$는 $x$와 $y$를 바꾸어도 같고 $1$ 이하이므로 $\rho(x, y) = \rho(y, x) \ge 0$이다.

$x = y$이면 $\rho(x, y) = -\ln 1 = 0$이다. $x \ne y$이면 $\sigma_x\sigma_y = -1$인 배열이 있고 그 확률은 양수이므로 $\langle \sigma_x\sigma_y \rangle < 1$이고 $\rho(x, y) > 0$이다. 마지막 부등식은 1의 양쪽에 $-\ln$을 취한 것이다.
:::

:::exercise[두 집합족의 차집합의 개수]
$S$가 유한집합이고 $\mathcal{A}$, $\mathcal{B} \subseteq \mathscr{P}(S)$라 하자.
$$
\begin{aligned}
&\mathcal{A} \ominus \mathcal{B} \\
&\quad = \{A - B : A \in \mathcal{A},\ B \in \mathcal{B}\}
\end{aligned}
$$
로 쓴다.

1. 네 함수 정리를 써서 $|\mathcal{A}|\,|\mathcal{B}| \le |\mathcal{A} \ominus \mathcal{B}|\,|\mathcal{B} \ominus \mathcal{A}|$임을 보여라.
2. 서로 다른 집합 $n$개에서 만들 수 있는 차집합 $A_i - A_j$($i = j$도 허용한다)는 적어도 $n$가지임을 보여라. 집합들은 모두 $S$의 부분집합이다.
3. 2에서 정확히 $n$가지인 예와 $n$가지보다 많은 예를 하나씩 들어라.
:::

:::solution
**1.** $C \subseteq S$의 여집합 $S - C$를 $C^c$로 쓴다. $\mathscr{P}(S)$ 위의 네 함수를 다음 조건이 참이면 $1$, 아니면 $0$으로 정한다.
$$
\begin{aligned}
f_1(C) = 1 &: \ C \in \mathcal{A}, \\
f_2(C) = 1 &: \ C^c \in \mathcal{B}, \\
f_3(C) = 1 &: \ C \in \mathcal{A} \ominus \mathcal{B}, \\
f_4(C) = 1 &: \ C^c \in \mathcal{B} \ominus \mathcal{A}
\end{aligned}
$$

[[four-functions-theorem|네 함수 정리]]의 (2)의 가정을 확인하자. $f_1(A)f_2(C) = 0$이면 확인할 것이 없다. $f_1(A)f_2(C) = 1$이면 $A \in \mathcal{A}$이고 $B = C^c \in \mathcal{B}$이다. 이때 $C = B^c$이므로
$$
\begin{aligned}
A \cap C &= A - B, \\
(A \cup C)^c &= A^c \cap B = B - A
\end{aligned}
$$
이고 $f_3(A \cap C) = f_4(A \cup C) = 1$이다.

따라서 네 함수 정리의 (2)의 결론이 성립한다. $C$를 $C^c$로 보내는 함수는 $\mathscr{P}(S)$에서 자신으로의 전단사이므로 네 함수의 값의 합은 차례로 $|\mathcal{A}|$, $|\mathcal{B}|$, $|\mathcal{A} \ominus \mathcal{B}|$, $|\mathcal{B} \ominus \mathcal{A}|$이고, 결론이 구하는 부등식이다.

**2.** 집합들의 족을 $\mathcal{A}$라 하고 1에서 $\mathcal{B} = \mathcal{A}$로 두면 $n^2 \le |\mathcal{A} \ominus \mathcal{A}|^2$이다. 두 수가 $0$ 이상이므로 $n \le |\mathcal{A} \ominus \mathcal{A}|$이다.

**3.** $\mathcal{A} = \mathscr{P}(S)$이면 차집합은 모두 $\mathscr{P}(S)$의 원소이므로 많아야 $|\mathscr{P}(S)|$가지이고, 2에 의해 정확히 그만큼이다. $\mathcal{A} = \{\{1\}, \{2\}\}$이면 차집합은 $\emptyset$, $\{1\}$, $\{2\}$의 세 가지로 $2$보다 많다.
:::

:::exercise[독립인 스핀 사이에 끼우기]
$G = (V, E)$는 $V \ne \emptyset$인 그래프이고 모든 꼭짓점의 차수가 $\Delta$ 이하라 하자. $K \ge 0$이고 모든 $e \in E$에서 $|J_e| \le K$이며, $J_e$의 부호에는 조건이 없다. 외부장은 모든 꼭짓점에서 실수 $h$이다. 실수 $b$에 대하여 $\nu_b$를 상호작용이 모두 $0$이고 외부장이 모두 $b$인 $G$ 위의 이징 모형의 확률 질량 함수라 하고 그 기댓값을 $\mathbb{E}_{\nu_b}$로 쓴다.

1. 모든 증가함수 $f : \{-1, 1\}^V \to \mathbb{R}$에서
   $$
   \begin{aligned}
   \mathbb{E}_{\nu_{h - \Delta K}}(f) &\le \langle f \rangle_{G;J,h} \\
   &\le \mathbb{E}_{\nu_{h + \Delta K}}(f)
   \end{aligned}
   $$
   임을 보여라.
2. 모든 스핀이 $1$일 확률이 $\bigl(\frac{1}{2}(1 + \tanh(h - \Delta K))\bigr)^{|V|}$ 이상임을 보여라.
3. $J_e$가 음수일 수 있는데도 1이 성립하는 까닭을, 홀리 부등식의 (2)의 조건에서 찾아 설명하라.
:::

:::solution
$\mu = \mu_{G;J,h}$로 쓴다.

**1.** [[holley-inequality|홀리 부등식]]의 (2)를 $D = \{-1, 1\}$로 쓴다. $x \in V$이고 $\sigma \in \{-1, 1\}^V$이면 [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (2)에 의해, $\mu$에서 $x$ 밖의 스핀이 $\sigma$와 같을 때 $x$의 스핀이 $1$일 조건부 확률은 $\frac{1}{2}(1 + \tanh b)$이고
$$
b = h + \sum_{y \in \Gamma_G(x)} J_{xy}\,\sigma_y
$$
이다. 합의 항은 $\Delta$개 이하이고 저마다 절댓값이 $K$ 이하이므로 $h - \Delta K \le b \le h + \Delta K$이다. $\nu_{b'}$에서는 상호작용이 $0$이므로 같은 조건부 확률이 언제나 $\frac{1}{2}(1 + \tanh b')$이다.

$\tanh$는 순증가하므로, $\sigma$와 $\sigma'$이 무엇이든 $x$에서의 조건부 확률은 $\nu_{h - \Delta K}$의 $\sigma$에서의 값, $\mu$의 $\sigma'$에서의 값, $\nu_{h + \Delta K}$의 $\sigma$에서의 값의 차례로 줄지 않는다. 따라서 홀리 부등식의 (2)의 조건이 $\nu_{h - \Delta K}$, $\mu$의 짝과 $\mu$, $\nu_{h + \Delta K}$의 짝에서 성립하고, 홀리 부등식의 (1)이 두 부등식을 준다.

**2.** 모든 스핀이 $1$이라는 사건은 증가사건이므로 1에 의해 그 $\mu$-확률은 $\nu_b$-확률 이상이다. 여기서 $b = h - \Delta K$이다. $\nu_b$의 가중치는 $\prod_{x \in V}\exp(b\sigma_x)$이고 그 합은 [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (2)에 의해 $(2\cosh b)^{|V|}$이므로, 모든 스핀이 $1$일 $\nu_b$-확률은
$$
\begin{aligned}
&\Bigl(\frac{\exp(b)}{2\cosh b}\Bigr)^{|V|} \\
&\quad = \Bigl(\tfrac{1}{2}(1 + \tanh b)\Bigr)^{|V|}
\end{aligned}
$$
이다.

**3.** 홀리 부등식의 (2)의 조건은 $\sigma \le \sigma'$인 두 배열에서 두 확률의 조건부 확률을 견준다. 비교하는 두 확률 가운데 하나가 $\nu_b$이면 그쪽의 조건부 확률은 배열에 따라 달라지지 않는다. 그래서 $\mu$의 조건부 확률이 배열에 대하여 증가하는지는 필요하지 않고, 그 값이 정해진 두 수 사이에 있다는 것만으로 충분하다. $\mu$ 자신이 FKG 조건을 만족한다는 [[ising-boundary-monotonicity|이징 모형의 단조성과 경계 조건]]의 (1)은 $J_e \ge 0$을 가정하지만 여기에서는 쓰지 않았다.
:::

:::exercise[외부장의 부호와 두 부등식]
이웃한 두 점 $1$, $2$ 위의 이징 모형에서 상호작용을 $J$, 외부장을 $h_1$, $h_2$라 하자. 모두 실수이다. $t = \tanh J$, $a = \tanh h_1$, $b = \tanh h_2$로 쓴다.

1. $q = 1 + abt$로 둘 때 $q > 0$이고
   $$
   \begin{aligned}
   \langle \sigma_1 \rangle &= \frac{a + bt}{q}, \\
   \langle \sigma_2 \rangle &= \frac{b + at}{q}, \\
   \langle \sigma_1\sigma_2 \rangle &= \frac{t + ab}{q}
   \end{aligned}
   $$
   임을 보여라.
2. $\langle \sigma_1 \rangle - \langle \sigma_1\sigma_2 \rangle\langle \sigma_2 \rangle$와 $\langle \sigma_1\sigma_2 \rangle - \langle \sigma_1 \rangle\langle \sigma_2 \rangle$를 $a$, $b$, $t$로 나타내고 인수분해하라.
3. $J > 0$이라 하자. $A = \{1, 2\}$, $B = \{2\}$일 때의 그리피스의 둘째 부등식은 외부장이 어떨 때 깨지는가? $\langle \sigma_1 \rangle\langle \sigma_2 \rangle \le \langle \sigma_1\sigma_2 \rangle$는 어떤가?
:::

:::solution
**1.** [[griffiths-first-inequality|그리피스의 첫째 부등식]]의 (2)를 $\mathcal{C} = \{\{1, 2\}, \{1\}, \{2\}\}$에 쓴다. 홀수 번 덮인 점의 집합은 다음과 같다.

- $\emptyset$이 되는 것은 $\mathcal{D} = \emptyset$과 $\mathcal{D} = \mathcal{C}$이고, $\tanh$의 곱의 합은 $1 + abt$이다.
- $\{1\}$이 되는 것은 $\{\{1\}\}$과 $\{\{2\}, \{1, 2\}\}$이고, 합은 $a + bt$이다.
- $\{2\}$가 되는 것은 $\{\{2\}\}$와 $\{\{1\}, \{1, 2\}\}$이고, 합은 $b + at$이다.
- $\{1, 2\}$가 되는 것은 $\{\{1, 2\}\}$와 $\{\{1\}, \{2\}\}$이고, 합은 $t + ab$이다.

앞의 인수 $2^{|V|}\prod_C\cosh K_C$는 분자와 분모에서 같으므로 나누면 구하는 식이다. $|a|$, $|b|$, $|t| < 1$이므로 $q > 0$이다.

**2.** 첫째 수에 $q^2$을 곱하면
$$
\begin{aligned}
&(a + bt)(1 + abt) - (t + ab)(b + at) \\
&= a + bt + a^2bt + ab^2t^2 \\
&\quad - bt - at^2 - ab^2 - a^2bt \\
&= a(1 - b^2)(1 - t^2)
\end{aligned}
$$
이다. 둘째 수에 $q^2$을 곱하면
$$
\begin{aligned}
&(t + ab)(1 + abt) - (a + bt)(b + at) \\
&= t + ab + abt^2 + a^2b^2t \\
&\quad - ab - a^2t - b^2t - abt^2 \\
&= t(1 - a^2)(1 - b^2)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\langle \sigma_1 \rangle - \langle \sigma_1\sigma_2 \rangle\langle \sigma_2 \rangle \\
&\quad = \frac{a(1 - b^2)(1 - t^2)}{q^2}, \\
&\langle \sigma_1\sigma_2 \rangle - \langle \sigma_1 \rangle\langle \sigma_2 \rangle \\
&\quad = \frac{t(1 - a^2)(1 - b^2)}{q^2}
\end{aligned}
$$
이다.

**3.** $\sigma_A\sigma_B = \sigma_1$이므로 첫째 수가 $0$ 이상이라는 것이 $A = \{1, 2\}$, $B = \{2\}$일 때의 그리피스의 둘째 부등식이다. $1 - b^2$, $1 - t^2$, $q^2$이 양수이므로 이 부등식이 깨지는 것은 정확히 $a < 0$, 곧 $h_1 < 0$일 때이다. $h_2$의 부호는 상관이 없다. [[griffiths-second-inequality|그리피스의 둘째 부등식]]의 (1)에서 모든 $K_C$가 $0$ 이상이라는 가정을 뺄 수 없다는 뜻이다.

둘째 수는 $t > 0$이면 외부장의 부호와 상관없이 양수이다. $\sigma_1$과 $\sigma_2$는 증가함수이므로 이것은 [[ising-boundary-monotonicity|이징 모형의 단조성과 경계 조건]]의 (1)에 맞는다. 그 부등식은 $J \ge 0$만 가정하고 외부장의 부호를 따지지 않는다. 한편 $\sigma_1\sigma_2$는 증가함수가 아니므로 첫째 수에는 이 정리를 쓸 수 없다.
:::

:::exercise[상호작용의 부호를 섞은 모형]
$V$가 유한집합, $\mathcal{C} \subseteq \mathscr{P}(V)$이고 $C \in \mathcal{C}$마다 실수 $K_C$, $L_C$가 있어 $|K_C| \le L_C$라 하자. $A \subseteq V$이다.

1. $\sigma$, $\sigma' \in \{-1, 1\}^V$에 대한 두 겹 합으로 $Z_KZ_L\bigl(\langle \sigma_A \rangle_L \pm \langle \sigma_A \rangle_K\bigr)$를 적고, $\sigma'_x = \sigma_x\rho_x$로 바꾸어
   $$
   |\langle \sigma_A \rangle_K| \le \langle \sigma_A \rangle_L
   $$
   임을 보여라.
2. $G = (V, E)$가 모든 $J_e$가 $0$ 이상이고 외부장이 $0$인 이징 모형의 그래프이고, $W$가 $V$의 공집합이 아닌 부분집합, $A \subseteq W$라 하자. $W$의 모든 경계 조건 $\eta$에서 $|\langle \sigma_A \rangle^{\eta}_W| \le \langle \sigma_A \rangle^{+}_W$임을 보여라.
3. $|A| \ge 2$이면 2가 경계 조건의 비교에서 바로 나오지 않는 까닭은 무엇인가?
:::

:::solution
**1.** 부호 $\pm$를 하나 골라 고정한다. 정의에 의해 $Z_KZ_L\bigl(\langle \sigma_A \rangle_L \pm \langle \sigma_A \rangle_K\bigr)$는
$$
\begin{aligned}
&\sum_{\sigma, \sigma'}(\sigma_A \pm \sigma'_A) \\
&\quad \cdot \exp\Bigl(\sum_{C \in \mathcal{C}}(L_C\sigma_C + K_C\sigma'_C)\Bigr)
\end{aligned}
$$
이다. $\sigma$를 고정하면 $\rho$를 $\rho_x\sigma_x$를 값으로 갖는 $\sigma'$으로 보내는 함수는 $\{-1, 1\}^V$에서 자신으로의 전단사이고, 모든 $C$에서 $\sigma'_C = \sigma_C\rho_C$이다. 따라서 위의 합은
$$
\begin{aligned}
&\sum_{\rho}(1 \pm \rho_A)\sum_{\sigma}\sigma_A \\
&\quad \cdot \exp\Bigl(\sum_{C \in \mathcal{C}}(L_C + K_C\rho_C)\sigma_C\Bigr)
\end{aligned}
$$
이다.

$\rho_A$는 $1$이나 $-1$이므로 $1 \pm \rho_A \ge 0$이다. $\rho$를 고정하면 $L_C + K_C\rho_C \ge L_C - |K_C| \ge 0$이므로 [[griffiths-first-inequality|그리피스의 첫째 부등식]]의 (3)에 의해 안쪽 합도 $0$ 이상이다. 그러므로 전체가 $0$ 이상이고, $Z_KZ_L > 0$이므로 두 부호에서 $\langle \sigma_A \rangle_L \pm \langle \sigma_A \rangle_K \ge 0$이다.

**2.** $x \in W$에서 $h^{\eta}_x = \sum_{y \in \Gamma_G(x) - W}J_{xy}\eta_y$이고 $J_{xy} \ge 0$, $|\eta_y| \le 1$이므로 $|h^{\eta}_x| \le h^{+}_x$이다. $G[W]$의 변과 한 점 집합 전체를 $\mathcal{C}$로 두고, $K$는 $J|_W$와 $h^{\eta}$로, $L$은 $J|_W$와 $h^{+}$로 정한다. 그리피스의 첫째 부등식의 (4)에 의해 두 기댓값은 $\langle \sigma_A \rangle^{\eta}_W$와 $\langle \sigma_A \rangle^{+}_W$이므로 1이 구하는 부등식이다.

**3.** [[ising-boundary-monotonicity|이징 모형의 단조성과 경계 조건]]의 (3)은 증가함수의 기댓값만 비교한다. $|A| = 1$이면 $\sigma_A$는 증가함수이지만, $|A| \ge 2$이면 그렇지 않다. $A$의 스핀이 모두 $-1$인 배열과 거기서 하나만 $1$로 바꾼 배열과 둘을 $1$로 바꾼 배열에서 $\sigma_A$의 값은 부호가 두 번 바뀌기 때문이다. 1은 순서 대신 상호작용의 크기를 비교하므로 이 어려움이 없다.
:::
