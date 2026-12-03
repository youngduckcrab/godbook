---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "6.2절 Variance of Discrete Random Variables, 연습문제 21번 (p.267) — 문제 '기댓값에서 잰 제곱 거리의 최솟값'의 2와 같다(f(x) = Σ (X(ω) − x)² p(ω) 가 x = µ 에서 가장 작다는 것). 이 문제는 1의 등식을 먼저 보이고 그것에서 최솟값과 그 자리가 하나뿐임을 얻는다"
  - ref: grinstead-snell-introduction-to-probability
    loc: "8.1절 Law of Large Numbers for Discrete Random Variables, 연습문제 7번 (p.312) — 문제 '값이 0 과 1 사이인 확률변수의 분산'의 2의 첫 단계와 같은 발상(0 < p < 1 에서 p(1 − p) 의 최댓값을 구한다. 출처는 베르누이 시행의 체비쇼프 어림에 쓰고, 이 문제는 값이 [0, 1] 에 있는 확률변수의 분산의 상한에 쓴다)"
added: 2026-12-03
---

:::exercise[네 결과 위의 공분산과 합의 분산]
$\Omega = \{1, 2, 3, 4\}$ 위에 $m(1) = \tfrac25$, $m(2) = \tfrac{3}{10}$, $m(3) = \tfrac15$, $m(4) = \tfrac{1}{10}$로 두면 $(\Omega, m)$은 이산 확률공간이다. $X(\omega) = \omega$로 두고, $E = \{X \ge 3\}$의 지시확률변수를 $Y = \chi_E$라 하자.

1. $\operatorname{Var}(X)$, $\operatorname{Var}(Y)$, $\operatorname{Cov}(X, Y)$를 구하여라.
2. $\operatorname{Var}(X + Y)$를 공분산으로 구하고, $X + Y$의 값으로 직접 구한 것과 비교하여라.
3. $\operatorname{Cov}(X, Y)^2 \le \operatorname{Var}(X)\operatorname{Var}(Y)$를 확인하고, 등호가 성립하지 않음을 설명하여라.
:::

:::solution
$\Omega$가 유한집합이므로 [[expectation|기댓값]]의 (3)의 (iii)과 [[variance|분산]]의 (1)의 (ii)에 의해 아래의 모든 확률변수의 기댓값과 분산이 있고, 기댓값은 $\Omega$ 위의 유한 합이다.

1. $\mathbb{E}(X) = \tfrac{2}{5} + \tfrac{6}{10} + \tfrac{3}{5} + \tfrac{4}{10} = 2$, $\mathbb{E}(X^2) = \tfrac25 + \tfrac{12}{10} + \tfrac95 + \tfrac{16}{10} = 5$이므로 분산의 (2)에 의해 $\operatorname{Var}(X) = 5 - 4 = 1$이다. $E = \{3, 4\}$이고 $P(E) = \tfrac{3}{10}$이다. [[binomial-distribution|베르누이 분포와 이항분포]]의 (3)에 의해 $Y$는 성공 확률이 $\tfrac{3}{10}$인 베르누이 분포를 따르므로, [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)에 의해 $\operatorname{Var}(Y) = \tfrac{3}{10} \cdot \tfrac{7}{10} = \tfrac{21}{100}$이다. $XY$는 $\omega = 3, 4$에서 $3, 4$이고 나머지에서 $0$이므로 $\mathbb{E}(XY) = \tfrac35 + \tfrac{4}{10} = 1$이고, $\mathbb{E}(Y) = P(E) = \tfrac{3}{10}$(기댓값의 (4))이므로 [[covariance-and-correlation|공분산과 상관계수]]의 (2)에 의해
   $$
   \operatorname{Cov}(X, Y) = 1 - 2 \cdot \tfrac{3}{10} = \tfrac25
   $$
   이다.

2. [[variance-of-a-sum|합의 분산]]의 (1)에 의해
   $$
   \begin{aligned}
   \operatorname{Var}(X + Y) &= 1 + \tfrac{21}{100} + 2 \cdot \tfrac25 \\
   &= \tfrac{201}{100}
   \end{aligned}
   $$
   이다. 직접 구해 보면 $X + Y$의 값은 $\omega = 1, 2, 3, 4$에서 차례로 $1, 2, 4, 5$이므로
   $$
   \begin{aligned}
   &\mathbb{E}(X + Y) \\
   &\quad = \tfrac25 + \tfrac{6}{10} + \tfrac45 + \tfrac{5}{10} = \tfrac{23}{10}, \\
   &\mathbb{E}\bigl((X + Y)^2\bigr) \\
   &\quad = \tfrac25 + \tfrac{12}{10} + \tfrac{16}{5} + \tfrac{25}{10} = \tfrac{73}{10}
   \end{aligned}
   $$
   이고, 분산의 (2)에 의해 $\operatorname{Var}(X + Y) = \tfrac{730}{100} - \tfrac{529}{100} = \tfrac{201}{100}$이다. 두 값이 같다.

3. $\operatorname{Cov}(X, Y)^2 = \tfrac{4}{25} = \tfrac{16}{100}$이고 $\operatorname{Var}(X)\operatorname{Var}(Y) = \tfrac{21}{100}$이므로 부등식이 성립한다. [[cauchy-schwarz-inequality-for-expectations|기댓값의 코시–슈바르츠 부등식]]의 (3)에 의해 등호는 $\operatorname{Var}(X) = 0$이거나 실수 $t$, $b$가 있어 $P(Y = tX + b) = 1$일 때에만 성립한다. 여기서 $\operatorname{Var}(X) = 1$이다. 모든 $m(\omega)$가 양수이므로 [[properties-of-probability|확률의 기본 성질]]의 (9)에 의해 $P(Y = tX + b) = 1$이려면 네 점 $(1, 0)$, $(2, 0)$, $(3, 1)$, $(4, 1)$이 한 직선 $y = tx + b$ 위에 있어야 한다. 앞의 두 점에서 $t = 0$, $b = 0$이 되는데 그러면 $(3, 1)$이 그 직선 위에 있지 않으므로 등호는 성립하지 않는다. 실제로 $\tfrac{16}{100} < \tfrac{21}{100}$이다.
:::

:::exercise[기댓값에서 잰 제곱 거리의 최솟값]
$X$를 분산이 있는 확률변수, $\mu = \mathbb{E}(X)$라 하자. 실수 $c$마다 $\omega$에서의 값이 $(X(\omega) - c)^2$인 확률변수를 $(X - c)^2$으로 쓴다.

1. 모든 실수 $c$에서 $\mathbb{E}\bigl((X - c)^2\bigr) = \operatorname{Var}(X) + (\mu - c)^2$임을 보여라.
2. $c$에서의 값이 $\mathbb{E}\bigl((X - c)^2\bigr)$인 함수는 $c = \mu$에서 가장 작은 값 $\operatorname{Var}(X)$를 갖고, 그 값을 갖는 $c$는 $\mu$뿐임을 보여라.
:::

:::solution
1. $c$를 실수라 하자. $X - c$는 $X + (-c)$이다. [[variance|분산]]의 (1)의 (iii)에 의해 $X - c$의 분산이 있고, 분산의 (3)을 $a = 1$, $b = -c$에 쓰면 $\operatorname{Var}(X - c) = \operatorname{Var}(X)$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 $\mathbb{E}(X - c) = \mu - c$이다. $(X - c)^2$은 확률변수 $X - c$의 제곱이므로, 분산의 (2)를 $X - c$에 쓰면
   $$
   \begin{aligned}
   \operatorname{Var}(X - c) &= \mathbb{E}\bigl((X - c)^2\bigr) \\
   &\quad - (\mu - c)^2
   \end{aligned}
   $$
   이다. 따라서 $\mathbb{E}\bigl((X - c)^2\bigr) = \operatorname{Var}(X) + (\mu - c)^2$이다.

2. 1에 의해 모든 $c$에서 $\mathbb{E}\bigl((X - c)^2\bigr) - \operatorname{Var}(X) = (\mu - c)^2 \ge 0$이고, 이것이 $0$인 것은 정확히 $c = \mu$일 때이다. 따라서 가장 작은 값은 $c = \mu$에서의 $\operatorname{Var}(X)$이고, 그 값을 갖는 $c$는 $\mu$뿐이다.
:::

:::exercise[값이 0 과 1 사이인 확률변수의 분산]
$X$를 모든 $\omega \in \Omega$에서 $0 \le X(\omega) \le 1$인 확률변수라 하고 $\mu = \mathbb{E}(X)$라 하자.

1. $X$의 분산이 있고 $\operatorname{Var}(X) \le \mu(1 - \mu)$임을 보여라. 또 등호가 성립하는 것은 정확히 $P(X \in \{0, 1\}) = 1$일 때임을 보여라.
2. $\operatorname{Var}(X) \le \tfrac14$임을 보이고, 등호가 성립하는 것은 정확히 $P(X = 0) = P(X = 1) = \tfrac12$일 때임을 보여라.
:::

:::solution
1. 모든 $\omega$에서 $|X(\omega)| \le 1$이므로 [[variance|분산]]의 (1)의 (ii)에 의해 $X$의 분산이 있고, 분산의 (1)의 (i)과 (2)에 의해 $X$와 $X^2$의 기댓값이 있다. $0 \le X(\omega) \le 1$이면 $X(\omega)^2 = X(\omega)\,X(\omega) \le X(\omega)$이다. 따라서 $\omega$에서의 값이 $X(\omega) - X(\omega)^2$인 확률변수 $D = X - X^2$은 $0$ 이상이고, [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 기댓값이 있으며 $\mathbb{E}(D) = \mu - \mathbb{E}(X^2)$이다. 선형성의 (3)의 (i)에 의해 $\mathbb{E}(D) \ge 0$이므로 분산의 (2)에 의해
   $$
   \begin{aligned}
   \operatorname{Var}(X) &= \mathbb{E}(X^2) - \mu^2 \\
   &= \mu - \mu^2 - \mathbb{E}(D) \\
   &\le \mu(1 - \mu)
   \end{aligned}
   $$
   이다.

   등호가 성립하는 것은 정확히 $\mathbb{E}(D) = 0$일 때이다. $D$는 $0$ 이상이므로 [[expectation|기댓값]]의 (1)의 (i), (ii)에 의해 이것은 정확히 $P(D > 0) = 0$일 때이다. $0 \le X(\omega) \le 1$에서 $D(\omega) = X(\omega)(1 - X(\omega)) > 0$인 것은 정확히 $0 < X(\omega) < 1$일 때이므로 $\{D > 0\} = \Omega - \{X \in \{0, 1\}\}$이다. [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $P(D > 0) = 0$인 것은 정확히 $P(X \in \{0, 1\}) = 1$일 때이다.

2. $\mu(1 - \mu) = \tfrac14 - (\mu - \tfrac12)^2 \le \tfrac14$이므로 1에 의해 $\operatorname{Var}(X) \le \tfrac14$이다. 등호 $\operatorname{Var}(X) = \tfrac14$는 1의 부등식과 이 부등식이 모두 등호일 때, 곧 $P(X \in \{0, 1\}) = 1$이고 $\mu = \tfrac12$일 때 성립하고 그때에만 성립한다.

   $P(X \in \{0, 1\}) = 1$이라 하고 $F = \{X = 1\}$로 두자. $X(\omega) \in \{0, 1\}$이면 $X(\omega) = \chi_F(\omega)$이므로 $\{X \in \{0, 1\}\} \subseteq \{X = \chi_F\}$이고, 확률의 기본 성질의 (1)에 의해 $P(X = \chi_F) = 1$이다. $X$와 $\chi_F$는 $0$ 이상이므로 기댓값의 (5)와 (4)에 의해 $\mu = \mathbb{E}(\chi_F) = P(X = 1)$이다. 또 $\{X \in \{0, 1\}\}$은 서로 만나지 않는 $\{X = 0\}$과 $\{X = 1\}$의 합집합이므로 확률의 기본 성질의 (3)에 의해 $P(X = 0) + P(X = 1) = 1$이다.

   따라서 등호가 성립하면 $P(X = 1) = \mu = \tfrac12$이고 $P(X = 0) = \tfrac12$이다. 거꾸로 $P(X = 0) = P(X = 1) = \tfrac12$이면 확률의 기본 성질의 (3)에 의해 $P(X \in \{0, 1\}) = 1$이고, 위에서 $\mu = P(X = 1) = \tfrac12$이므로 등호가 성립한다.
:::

:::exercise[빈 상자의 개수의 기댓값과 분산]
$n$, $N$이 자연수이고 $N \ge 2$라 하자. $A = \{1, \dots, n\}$, $B$를 원소를 $N$개 갖는 집합이라 하고, $\Omega = B^A$ 위의 균등 확률공간을 생각한다. $\omega \in \Omega$를 공 $i$를 상자 $\omega(i)$에 넣는 방법으로 읽는다. $\omega \in \Omega$에서의 값이
$$
Z(\omega) = |\{b \in B : b \notin \omega(A)\}|
$$
인 확률변수 $Z$(빈 상자의 개수)를 생각하고, $a = \bigl(\tfrac{N - 1}{N}\bigr)^n$, $c = \bigl(\tfrac{N - 2}{N}\bigr)^n$으로 두자.

1. $\mathbb{E}(Z) = Na$임을 보여라.
2. $\operatorname{Var}(Z) = Na + N(N - 1)c - N^2 a^2$임을 보여라.
3. $n = N = 3$이면 $\mathbb{E}(Z)$와 $\operatorname{Var}(Z)$는 얼마인가? $27$개의 결과를 빈 상자의 개수로 나누어 세어 확인하여라.
:::

:::solution
[[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $\Omega$는 원소를 $N^n$개 갖는다. $b \in B$마다 $E_b = \{\omega \in \Omega : b \notin \omega(A)\}$로 두면, $Z(\omega) = |\{b \in B : \omega \in E_b\}|$이다.

1. $E_b$의 원소는 모든 값이 $B - \{b\}$에 있는 함수이므로, $\omega \in E_b$에 같은 값을 갖는 함수 $A \to B - \{b\}$를 대응시키는 것은 $E_b$에서 $(B - \{b\})^A$로의 전단사이다. 함수의 개수의 (3)에 의해 $|E_b| = (N - 1)^n$이고, [[uniform-distribution|균등 분포]]의 (2)에 의해 $P(E_b) = (N - 1)^n / N^n = a$이다. [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해
   $$
   \mathbb{E}(Z) = \sum_{b \in B} P(E_b) = Na
   $$
   이다. 마지막 등호는 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)이다.

2. $\omega \in \Omega$마다 $T_\omega = \{b \in B : \omega \in E_b\}$로 두면 $Z(\omega) = |T_\omega|$이다. 유한집합 위의 합의 (7)에 의해 $|T_\omega \times T_\omega| = |T_\omega|^2$이고, $T_\omega \times T_\omega = \{(b, b') \in B \times B : \omega \in E_b \cap E_{b'}\}$이므로
   $$
   \begin{aligned}
   Z(\omega)^2 &= |T_\omega \times T_\omega| \\
   &= |\{(b, b') \in B \times B : \\
   &\qquad \omega \in E_b \cap E_{b'}\}|
   \end{aligned}
   $$
   이다. 따라서 지시확률변수로 구하는 기댓값의 (1)을 유한집합 $I = B \times B$와 사건 $E_b \cap E_{b'}$에 쓰면
   $$
   \mathbb{E}(Z^2) = \sum_{(b, b') \in B \times B} P(E_b \cap E_{b'})
   $$
   이다. $\Delta = \{(b, b) : b \in B\}$로 두자. $b$에 $(b, b)$를 대응시키는 함수는 $B$에서 $\Delta$로의 전단사이므로 $|\Delta| = N$이고, 유한집합 위의 합의 (7)과 (5)의 (i)에 의해 $|B \times B - \Delta| = N^2 - N$이다. $(b, b) \in \Delta$에서 $E_b \cap E_b = E_b$의 확률은 $a$이다. $b \ne b'$이면 $E_b \cap E_{b'}$의 원소는 모든 값이 원소 $N - 2$개인 집합 $B - \{b, b'\}$에 있는 함수이므로 1과 같은 방법으로 $|E_b \cap E_{b'}| = (N - 2)^n$이고 확률은 $c$이다($N = 2$이면 $n \ge 1$이므로 $0^n = 0$이고 실제로 두 상자가 모두 빌 수 없다). 유한집합 위의 합의 (5)의 (ii)와 (4)의 (iv)로 $\Delta$와 그 나머지에서 나누어 더하면
   $$
   \mathbb{E}(Z^2) = Na + (N^2 - N)c
   $$
   이다. $\Omega$가 유한집합이므로 [[variance|분산]]의 (1)의 (ii)에 의해 $Z$의 분산이 있고, 분산의 (2)와 1에 의해
   $$
   \begin{aligned}
   \operatorname{Var}(Z) &= Na + N(N - 1)c \\
   &\quad - N^2 a^2
   \end{aligned}
   $$
   이다.

3. $a = \tfrac{8}{27}$, $c = \tfrac{1}{27}$이므로 $\mathbb{E}(Z) = \tfrac{24}{27} = \tfrac89$이고
   $$
   \begin{aligned}
   \operatorname{Var}(Z) &= \tfrac{24}{27} + \tfrac{6}{27} - 9 \cdot \tfrac{64}{729} \\
   &= \tfrac{10}{9} - \tfrac{64}{81} = \tfrac{26}{81}
   \end{aligned}
   $$
   이다. 직접 세어 보면, $27$개의 함수 가운데 전단사인 $6$개는 빈 상자가 $0$개, 상수함수인 $3$개는 빈 상자가 $2$개, 나머지 $18$개는 값이 정확히 두 개여서 빈 상자가 $1$개이다. 따라서 $\mathbb{E}(Z) = \tfrac{18 \cdot 1 + 3 \cdot 2}{27} = \tfrac{24}{27}$, $\mathbb{E}(Z^2) = \tfrac{18 \cdot 1 + 3 \cdot 4}{27} = \tfrac{30}{27} = \tfrac{10}{9}$이고 $\operatorname{Var}(Z) = \tfrac{10}{9} - \tfrac{64}{81} = \tfrac{26}{81}$로 같다.
:::

:::exercise[독립인 두 확률변수의 곱의 분산]
$X$와 $Y$가 같은 이산 확률공간 위의 분산이 있는 확률변수이고 독립이라 하자. $\mu = \mathbb{E}(X)$, $\nu = \mathbb{E}(Y)$로 두자.

1. $XY$의 분산이 있고 $\operatorname{Var}(XY) = \mathbb{E}(X^2)\,\mathbb{E}(Y^2) - \mu^2\nu^2$임을 보여라.
2. $\operatorname{Var}(XY) = \operatorname{Var}(X)\operatorname{Var}(Y) + \nu^2 \operatorname{Var}(X) + \mu^2 \operatorname{Var}(Y)$임을 보여라.
:::

:::solution
1. $\varphi(x) = x^2$으로 정한 함수 $\varphi : \mathbb{R} \to \mathbb{R}$에 대하여 $X^2 = \varphi(X)$, $Y^2 = \varphi(Y)$이다. [[independent-random-variables|독립인 확률변수]]의 (2)의 (ii)에 의해 $X^2$과 $Y^2$은 독립이고, 둘 다 $0$ 이상이다. [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (1)에 의해 $[0, \infty]$에서 $\mathbb{E}(X^2 Y^2) = \mathbb{E}(X^2)\,\mathbb{E}(Y^2)$이고, 분산이 있다는 정의에 의해 오른쪽의 두 인수는 실수이므로 이것은 실수이다. 모든 $\omega$에서 $\bigl(X(\omega)Y(\omega)\bigr)^2 = X(\omega)^2\,Y(\omega)^2$이므로 $(XY)^2 = X^2Y^2$이고, $\mathbb{E}\bigl((XY)^2\bigr) < \infty$이다. 곧 $XY$의 분산이 있다.

   [[variance|분산]]의 (1)의 (i)에 의해 $X$와 $Y$의 기댓값이 있으므로, 곱의 기댓값의 (2)에 의해 $\mathbb{E}(XY) = \mu\nu$이다. 분산의 (2)를 $XY$에 쓰면
   $$
   \begin{aligned}
   \operatorname{Var}(XY) &= \mathbb{E}(X^2)\,\mathbb{E}(Y^2) \\
   &\quad - \mu^2\nu^2
   \end{aligned}
   $$
   이다.

2. 분산의 (2)에 의해 $\mathbb{E}(X^2) = \operatorname{Var}(X) + \mu^2$, $\mathbb{E}(Y^2) = \operatorname{Var}(Y) + \nu^2$이다. 이것을 1에 넣고 전개하면
   $$
   \begin{aligned}
   &\operatorname{Var}(XY) \\
   &\quad = \bigl(\operatorname{Var}(X) + \mu^2\bigr) \\
   &\qquad \cdot \bigl(\operatorname{Var}(Y) + \nu^2\bigr) - \mu^2\nu^2 \\
   &\quad = \operatorname{Var}(X)\operatorname{Var}(Y) \\
   &\qquad + \nu^2 \operatorname{Var}(X) + \mu^2 \operatorname{Var}(Y)
   \end{aligned}
   $$
   이다.
:::

:::exercise[곱의 분산이 분산의 곱이 아닌 예]
1. $\Omega = \{0, 1\}^{\{1, 2\}}$를 성공 확률이 $\tfrac12$인 $2$번의 베르누이 시행의 확률공간이라 하고, $X(\omega) = \omega(1)$, $Y(\omega) = \omega(2)$라 하자. $X$와 $Y$는 독립이지만 $\operatorname{Var}(XY) \ne \operatorname{Var}(X)\operatorname{Var}(Y)$임을 보여라.
2. 문제 5의 등식 $\operatorname{Var}(XY) = \mathbb{E}(X^2)\,\mathbb{E}(Y^2) - \mathbb{E}(X)^2\mathbb{E}(Y)^2$이 독립이 아닌 두 확률변수에서는 성립하지 않을 수 있음을 예로 보여라.
:::

:::solution
1. [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 좌표 함수 $X$, $Y$는 서로 독립이고, 따라서 그 (1)의 (iii)에 의해 독립이다. 둘 다 성공 확률이 $\tfrac12$인 베르누이 분포를 따르므로 [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)에 의해 $\operatorname{Var}(X) = \operatorname{Var}(Y) = \tfrac14$이다. $XY$는 $\omega(1) = \omega(2) = 1$인 결과에서만 $1$이고 나머지에서 $0$이므로 $XY = \chi_F$, $F = \{\omega : \omega(1) = \omega(2) = 1\}$이다. [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (5)의 (ii)에 의해 네 결과의 확률은 모두 $\tfrac14$이므로 $P(F) = \tfrac14$이다. [[binomial-distribution|베르누이 분포와 이항분포]]의 (3)과 여러 분포의 분산의 (1)의 (i)에 의해
   $$
   \begin{aligned}
   &\operatorname{Var}(XY) = \tfrac14 \cdot \tfrac34 = \tfrac{3}{16} \\
   &\quad \ne \tfrac{1}{16} = \operatorname{Var}(X)\operatorname{Var}(Y)
   \end{aligned}
   $$
   이다. 문제 5의 2로 계산해도 $\tfrac{1}{16} + \tfrac14 \cdot \tfrac14 + \tfrac14 \cdot \tfrac14 = \tfrac{3}{16}$이다.

2. $\Omega = \{-1, 1\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$, $Y = X$라 하자. $XY$는 모든 $\omega$에서 $\omega^2 = 1$이므로 [[variance|분산]]의 (4)의 (ii)에 의해 $\operatorname{Var}(XY) = 0$이다. 한편 $\mathbb{E}(X^2) = \mathbb{E}(Y^2) = 1$이고 $\mathbb{E}(X) = \mathbb{E}(Y) = \tfrac{-1 + 1}{2} = 0$이므로 문제 5의 등식의 오른쪽은 $1 \cdot 1 - 0 = 1$이다. 따라서 등식이 성립하지 않는다. 이때 $X$와 $Y$는 독립이 아니다. $P(X = 1, Y = 1) = P(\{1\}) = \tfrac12$이지만 $P(X = 1)\,P(Y = 1) = \tfrac14$이기 때문이다.
:::
