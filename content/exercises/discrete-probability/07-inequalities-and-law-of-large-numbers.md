---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.1절 Discrete Conditional Probability, 연습문제 7번 (p.151) — 문제 '홀짝으로 정한 일곱 사건'과 같은 발상(동전 두 번에서 첫째 앞면, 둘째 앞면, 두 번이 같음의 세 사건이 쌍마다 독립이지만 서로 독립은 아니다). 이 문제는 동전 세 번에서 좌표의 합의 홀짝으로 정한 일곱 사건을 쓰고, 넷이 서로 독립일 수 없다는 것을 결과의 개수로 보인다"
added: 2026-12-03
---

:::exercise[기하분포의 꼬리와 두 부등식]
$X$가 $X(\Omega) \subseteq \mathbb{N}$이고 [[geometric-distribution|기하분포]] $g_{1/2}$를 따르는 확률변수라 하자.

1. $\mathbb{E}(X)$와 $\operatorname{Var}(X)$를 구하여라.
2. $P(X \ge 6)$의 정확한 값을 구하고, 마르코프 부등식과 체비쇼프 부등식이 주는 위 어림과 비교하여라.
:::

:::solution
1. [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (2)와 [[variances-of-standard-distributions|여러 분포의 분산]]의 (2)를 $p = q = \tfrac12$에 쓰면 $\mathbb{E}(X) = 2$이고 $\operatorname{Var}(X) = \tfrac{1/2}{1/4} = 2$이다.

2. $X$의 값은 정수이므로 $\{X \ge 6\} = \{X > 5\}$이고, 기하분포의 (3)의 (i)에 의해 $P(X \ge 6) = (\tfrac12)^5 = \tfrac{1}{32}$이다.

   $X$는 $0$ 이상이므로 [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (1)을 $a = 6$에 쓰면 $P(X \ge 6) \le \tfrac{2}{6} = \tfrac13$이다.

   $X(\omega) \ge 6$이면 $|X(\omega) - 2| \ge 4$이고, 거꾸로 $|X(\omega) - 2| \ge 4$이면 $X(\omega) \ge 6$이거나 $X(\omega) \le -2$인데 $X(\omega) \ge 1$이므로 $X(\omega) \ge 6$이다. 곧 $\{X \ge 6\} = \{|X - 2| \ge 4\}$이다. [[chebyshev-inequality|체비쇼프 부등식]]의 (1)을 $\varepsilon = 4$에 쓰면 $P(X \ge 6) \le \tfrac{2}{16} = \tfrac18$이다.

   세 수를 비교하면 $\tfrac{1}{32} < \tfrac18 < \tfrac13$이다. 분산까지 쓰는 체비쇼프 어림이 기댓값만 쓰는 마르코프 어림보다 작지만, 둘 다 정확한 값보다 크다.
:::

:::exercise[유계인 확률변수가 기댓값의 절반을 넘을 확률]
$M$을 양의 실수라 하자.

1. $X$가 모든 $\omega$에서 $0 \le X(\omega) \le M$인 확률변수이고 $\mu = \mathbb{E}(X)$이면
   $$
   P\bigl(X \ge \tfrac{\mu}{2}\bigr) \ge \frac{\mu}{2M}
   $$
   임을 보여라. 여기서 $\{X \ge \tfrac{\mu}{2}\}$는 [[expectation|기댓값]]의 기호 $\{X \ge c\}$를 $c = \mu/2$에 쓴 것이다.
2. 자연수 $k$마다 $\{1, \dots, k\}$ 위의 균등 확률공간에서 $X_k = k\,\chi_{\{1\}}$로 두자. $\mathbb{E}(X_k) = 1$이지만 $P(X_k \ge \tfrac12) = \tfrac1k$임을 보이고, 1에서 위 한계 $M$의 가정을 뺄 수 없음을 설명하여라.
:::

:::solution
1. 모든 $\omega$에서 $|X(\omega)| \le M$이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (4)에 의해 $X$의 기댓값이 있고, 선형성의 (3)의 (i)에 의해 $\mu \ge 0$이다. $E = \{X \ge \tfrac{\mu}{2}\}$로 두고 $\omega$에서의 값이 $\tfrac{\mu}{2}\chi_{\Omega - E}(\omega) + M\chi_E(\omega)$인 확률변수를 $U$라 하자. $\omega \in E$이면 $X(\omega) \le M = U(\omega)$이고, $\omega \notin E$이면 $X(\omega) < \tfrac{\mu}{2} = U(\omega)$이다. 곧 모든 $\omega$에서 $X(\omega) \le U(\omega)$이다. 선형성의 (2)와 (3)의 (ii), 기댓값의 (4)에 의해
   $$
   \begin{aligned}
   \mu &\le \tfrac{\mu}{2}\,P(\Omega - E) + M\,P(E) \\
   &\le \tfrac{\mu}{2} + M\,P(E)
   \end{aligned}
   $$
   이다. 둘째 부등식에는 $P(\Omega - E) \le 1$과 $\mu \ge 0$을 썼다. 따라서 $M\,P(E) \ge \tfrac{\mu}{2}$이고 $P(E) \ge \tfrac{\mu}{2M}$이다.

2. [[uniform-distribution|균등 분포]]의 (2)에 의해 $P(\{1\}) = \tfrac1k$이므로 기댓값의 (4)와 선형성의 (2)에 의해 $\mathbb{E}(X_k) = k \cdot \tfrac1k = 1$이다. $X_k$의 값은 $\omega = 1$에서 $k$, 나머지에서 $0$이므로 $\{X_k \ge \tfrac12\} = \{1\}$이고 $P(X_k \ge \tfrac12) = \tfrac1k$이다. 1은 $X_k$에 $M = k$로 쓸 수 있고 $\tfrac1k \ge \tfrac{1}{2k}$와 맞는다. 그러나 $M$을 두지 않으면, 기댓값이 모두 $1$인 확률변수들 가운데 $P(X \ge \tfrac12)$가 얼마든지 작은 것이 있으므로 $\mu$만으로 정해지는 양의 아래 한계는 없다.
:::

:::exercise[한쪽으로만 벗어날 확률의 어림]
$X$를 분산이 있는 확률변수, $\mu = \mathbb{E}(X)$, $\sigma^2 = \operatorname{Var}(X)$라 하고, $\varepsilon$을 양의 실수라 하자.

1. $0$ 이상인 실수 $t$마다 $\omega$에서의 값이 $(X(\omega) - \mu + t)^2$인 확률변수를 $Y_t$라 하자. $\mathbb{E}(Y_t) = \sigma^2 + t^2$이고
   $$
   P(X \ge \mu + \varepsilon) \le \frac{\sigma^2 + t^2}{(\varepsilon + t)^2}
   $$
   임을 보여라.
2. $t = \sigma^2/\varepsilon$으로 두어 $P(X \ge \mu + \varepsilon) \le \dfrac{\sigma^2}{\sigma^2 + \varepsilon^2}$임을 보여라.
3. $\Omega = \{-1, 1\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$, $\varepsilon = 1$이면 2의 부등식이 등호가 됨을 보이고, 체비쇼프 부등식이 주는 어림과 비교하여라.
:::

:::solution
1. $X - \mu + t$는 $X + (t - \mu)$이다. [[variance|분산]]의 (1)의 (iii)과 (3)에 의해 그 분산이 있고 $\sigma^2$과 같으며, [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 그 기댓값은 $t$이다. $Y_t$는 이 확률변수의 제곱이므로 분산의 (2)에 의해 $\mathbb{E}(Y_t) = \sigma^2 + t^2$이다.

   $X(\omega) \ge \mu + \varepsilon$이면 $X(\omega) - \mu + t \ge \varepsilon + t > 0$이므로 $Y_t(\omega) \ge (\varepsilon + t)^2$이다. 곧 $\{X \ge \mu + \varepsilon\} \subseteq \{Y_t \ge (\varepsilon + t)^2\}$이다. $Y_t$는 $0$ 이상이고 $(\varepsilon + t)^2 > 0$이므로 [[properties-of-probability|확률의 기본 성질]]의 (1)과 [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (1)에 의해
   $$
   \begin{aligned}
   &P(X \ge \mu + \varepsilon) \\
   &\quad \le P\bigl(Y_t \ge (\varepsilon + t)^2\bigr) \\
   &\quad \le \frac{\sigma^2 + t^2}{(\varepsilon + t)^2}
   \end{aligned}
   $$
   이다.

2. $t = \sigma^2/\varepsilon \ge 0$이면
   $$
   \begin{aligned}
   \sigma^2 + t^2 &= \frac{\sigma^2(\varepsilon^2 + \sigma^2)}{\varepsilon^2}, \\
   (\varepsilon + t)^2 &= \frac{(\varepsilon^2 + \sigma^2)^2}{\varepsilon^2}
   \end{aligned}
   $$
   이므로, 1의 오른쪽은 $\dfrac{\sigma^2}{\sigma^2 + \varepsilon^2}$이다.

3. $\mu = \tfrac{-1 + 1}{2} = 0$, $\mathbb{E}(X^2) = 1$이므로 $\sigma^2 = 1$이다. $P(X \ge 1) = P(\{1\}) = \tfrac12$이고, 2의 오른쪽도 $\tfrac{1}{1 + 1} = \tfrac12$이므로 등호이다. 한편 $\{X \ge 1\} \subseteq \{|X - 0| \ge 1\}$에 [[chebyshev-inequality|체비쇼프 부등식]]의 (1)을 쓰면 $P(X \ge 1) \le \tfrac{1}{1} = 1$밖에 얻지 못한다. 일반적으로도 $\sigma^2 + \varepsilon^2 \ge \varepsilon^2$이므로 2의 어림은 체비쇼프 부등식의 어림 $\sigma^2/\varepsilon^2$보다 크지 않다.
:::

:::exercise[비복원 추출에서 체비쇼프 어림]
$X$가 [[hypergeometric-distribution|초기하분포]] $h_{100, 50, 50}$을 따른다고 하자. 곧 흰 공 $50$개와 검은 공 $50$개 가운데 $50$개를 비복원으로 뽑을 때 흰 공의 개수의 분포이다.

1. $\mathbb{E}(X)$와 $\operatorname{Var}(X)$를 구하여라.
2. 체비쇼프 부등식으로 $P(|X - 25| \ge 10)$의 위 어림을 구하여라.
3. $X$ 대신 [[binomial-distribution|이항분포]] $b_{50, 1/2}$를 따르는 확률변수 $Z$(복원 추출)에 같은 방법을 쓰면 어떤 어림이 나오는가?
:::

:::solution
1. [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (5)의 (i)에 의해 $\mathbb{E}(X) = \tfrac{50 \cdot 50}{100} = 25$이다. [[variances-of-standard-distributions|여러 분포의 분산]]의 (5)에 의해
   $$
   \begin{aligned}
   \operatorname{Var}(X) &= \frac{50 \cdot 50 \cdot 50 \cdot 50}{100^2 \cdot 99} \\
   &= \frac{625}{99}
   \end{aligned}
   $$
   이다.

2. [[chebyshev-inequality|체비쇼프 부등식]]의 (1)을 $\varepsilon = 10$에 쓰면
   $$
   \begin{aligned}
   P(|X - 25| \ge 10) &\le \frac{625/99}{100} \\
   &= \frac{25}{396}
   \end{aligned}
   $$
   이다. 이 값은 $\tfrac{1}{16}$보다 조금 크다.

3. 표준 분포의 기댓값의 (1)의 (i)과 여러 분포의 분산의 (1)의 (i)에 의해 $\mathbb{E}(Z) = 25$, $\operatorname{Var}(Z) = 50 \cdot \tfrac12 \cdot \tfrac12 = \tfrac{25}{2}$이므로, 체비쇼프 부등식의 (1)에 의해 $P(|Z - 25| \ge 10) \le \tfrac{25/2}{100} = \tfrac18$이다. 비복원 추출의 분산이 복원 추출의 분산의 $\tfrac{N - n}{N - 1} = \tfrac{50}{99}$배이므로, 같은 방법의 어림도 그만큼 작아진다.
:::

:::exercise[이웃한 두 성공의 비율과 큰 수의 법칙]
$n \ge 2$인 정수와 $0 \le p \le 1$을 잡고, $(\Omega, m)$을 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간, $S_i$를 $i$번째 시행의 성공이라 하자. $1 \le i \le n - 1$인 $i$마다 $A_i = S_i \cap S_{i+1}$, $Y_i = \chi_{A_i}$로 두고, $W = Y_1 + \cdots + Y_{n-1}$이라 하자. $W$는 연이은 두 시행이 모두 성공한 자리의 개수이다.

1. $1 \le i < j \le n - 1$이면, $j = i + 1$일 때 $\operatorname{Cov}(Y_i, Y_j) = p^3 - p^4$이고 $j \ge i + 2$일 때 $\operatorname{Cov}(Y_i, Y_j) = 0$임을 보여라.
2. $\operatorname{Var}(W) = (n - 1)p^2(1 - p^2) + 2(n - 2)p^3(1 - p)$임을 보여라.
3. 양의 실수 $\varepsilon$마다
   $$
   \begin{aligned}
   P\bigl(|\tfrac{1}{n - 1}W - p^2| \ge \varepsilon\bigr) \\
   \le \frac{3}{4(n - 1)\varepsilon^2}
   \end{aligned}
   $$
   임을 보여라. 또 $0 < p < 1$이고 $n \ge 3$이면 $Y_1, \dots, Y_{n-1}$은 쌍마다 상관없지 않음을 보여라.
:::

:::solution
$\Omega$가 유한집합이므로 [[variance|분산]]의 (1)의 (ii)에 의해 아래의 모든 확률변수의 분산이 있다. [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (5)의 (iii)에 의해 $P(S_k) = p$이고 $S_1, \dots, S_n$은 서로 독립이다. 따라서 [[mutually-independent-events|여러 사건의 독립]]의 서로 독립의 정의에 의해, $\{1, \dots, n\}$ 안의 증가하는 번호의 열 $k_1 < \cdots < k_r$마다 $P(S_{k_1} \cap \cdots \cap S_{k_r}) = p^r$이다. 특히 $P(A_i) = p^2$이다.

1. 모든 $\omega$에서 $Y_i(\omega)Y_j(\omega) = \chi_{A_i \cap A_j}(\omega)$이므로 [[expectation|기댓값]]의 (4)에 의해 $\mathbb{E}(Y_iY_j) = P(A_i \cap A_j)$이고, 같은 이유로 $\mathbb{E}(Y_i) = \mathbb{E}(Y_j) = p^2$이다. $j = i + 1$이면 $A_i \cap A_j = S_i \cap S_{i+1} \cap S_{i+2}$이고 그 확률은 $p^3$이다. $j \ge i + 2$이면 $i < i + 1 < j < j + 1$이 서로 다른 네 번호이므로 $P(A_i \cap A_j) = p^4$이다. [[covariance-and-correlation|공분산과 상관계수]]의 (2)에 의해 $\operatorname{Cov}(Y_i, Y_j) = P(A_i \cap A_j) - p^4$이므로 주장이 성립한다.

2. [[binomial-distribution|베르누이 분포와 이항분포]]의 (3)에 의해 $Y_i$는 성공 확률이 $p^2$인 베르누이 분포를 따르므로, [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)에 의해 $\operatorname{Var}(Y_i) = p^2(1 - p^2)$이다. [[variance-of-a-sum|합의 분산]]의 (2)를 $n - 1$개의 확률변수 $Y_1, \dots, Y_{n-1}$에 쓰면
   $$
   \begin{aligned}
   \operatorname{Var}(W) &= \sum_{i=1}^{n-1} \operatorname{Var}(Y_i) \\
   &\quad + 2\sum_{j=2}^{n-1} C_j, \\
   C_j &= \sum_{i=1}^{j-1} \operatorname{Cov}(Y_i, Y_j)
   \end{aligned}
   $$
   이다($2 \le j \le n - 1$). 1에 의해 $C_j$의 항 가운데 $0$이 아닐 수 있는 것은 $i = j - 1$인 항 $p^3 - p^4$ 하나뿐이므로 $C_j = p^3 - p^4$이고, 바깥 합은 이것을 $n - 2$번 더한 $(n - 2)(p^3 - p^4)$이다($n = 2$이면 빈 합 $0$이다). 첫째 합은 $(n - 1)p^2(1 - p^2)$이므로, $p^3 - p^4 = p^3(1 - p)$에서 주장이 성립한다.

3. $\overline{W} = \tfrac{1}{n - 1}W$로 두자. [[linearity-of-expectation|기댓값의 선형성]]의 (5)의 (ii)와 (2)에 의해 $\mathbb{E}(\overline{W}) = \tfrac{1}{n - 1}(n - 1)p^2 = p^2$이고, 분산의 (3)에 의해 $\operatorname{Var}(\overline{W}) = \operatorname{Var}(W)/(n - 1)^2$이다. 이제
   $$
   \begin{aligned}
   p^2(1 - p^2) &= \tfrac14 - (p^2 - \tfrac12)^2 \\
   &\le \tfrac14, \\
   p^3(1 - p) &\le p(1 - p) \\
   &= \tfrac14 - (p - \tfrac12)^2 \le \tfrac14
   \end{aligned}
   $$
   이다. 둘째 줄의 첫 부등식은 $0 \le p \le 1$에서 $p^3 \le p$이고 $1 - p \ge 0$이기 때문이다. 2에 의해 $\operatorname{Var}(W) \le \tfrac{n - 1}{4} + \tfrac{2(n - 2)}{4} \le \tfrac{3(n - 1)}{4}$이고, [[chebyshev-inequality|체비쇼프 부등식]]의 (1)에 의해
   $$
   \begin{aligned}
   P\bigl(|\overline{W} - p^2| \ge \varepsilon\bigr) &\le \frac{\operatorname{Var}(W)}{(n - 1)^2\varepsilon^2} \\
   &\le \frac{3}{4(n - 1)\varepsilon^2}
   \end{aligned}
   $$
   이다.

   $0 < p < 1$이고 $n \ge 3$이면 $Y_1$과 $Y_2$가 있고, 1에 의해 $\operatorname{Cov}(Y_1, Y_2) = p^3(1 - p) > 0$이므로 $Y_1, \dots, Y_{n-1}$은 쌍마다 상관없지 않다. 따라서 [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (1)을 그대로 쓸 수는 없지만, 이웃한 것끼리만 상관되어 있어 공분산의 합이 $n$에 비례하는 만큼만 커지므로 같은 꼴의 어림이 나온다. 예를 들어 $\varepsilon = \tfrac{1}{10}$일 때 오른쪽이 $\tfrac{1}{100}$ 이하이려면 $n - 1 \ge 7500$이면 충분하다.
:::

:::exercise[홀짝으로 정한 일곱 사건]
$\Omega = \{0, 1\}^{\{1, 2, 3\}}$ 위의 균등 확률공간을 생각한다. 공집합이 아닌 $T \subseteq \{1, 2, 3\}$마다
$$
\begin{gathered}
c_T(\omega) = |\{i \in T : \omega(i) = 1\}|, \\
A_T = \{\omega \in \Omega : c_T(\omega)\text{가 홀수}\}
\end{gathered}
$$
로 두자. 이런 $T$는 $7$개이다.

1. 모든 $T$에서 $P(A_T) = \tfrac12$이고, $T \ne T'$이면 $A_T$와 $A_{T'}$이 독립임을 보여라.
2. 서로 다른 $T_1, T_2, T_3, T_4$를 어떻게 골라도 사건의 열 $A_{T_1}, A_{T_2}, A_{T_3}, A_{T_4}$는 서로 독립이 아님을 보여라.
3. $\omega$에서의 값이 $|\{T : \omega \in A_T\}|$인 확률변수를 $Y$라 하자. 1과 합의 분산으로 $\operatorname{Var}(Y) = \tfrac74$임을 보이고, $Y$의 값을 직접 구해 확인하여라.
:::

:::solution
[[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $|\Omega| = 2^3 = 8$이다. $i \in \{1, 2, 3\}$마다 $\omega$의 $i$번째 값만 $0$과 $1$을 바꾼 함수를 $\varphi_i(\omega)$라 하자. $\varphi_i(\varphi_i(\omega)) = \omega$이므로 $\varphi_i : \Omega \to \Omega$는 전단사이다. $i \in T$이면 $c_T(\varphi_i(\omega)) = c_T(\omega) \pm 1$이고, [[even-and-odd|짝수와 홀수]]에 의해 정수와 그것에 $1$을 더하거나 뺀 정수는 하나가 짝수, 하나가 홀수이다. 곧 $i \in T$이면 $\omega \in A_T$인 것은 정확히 $\varphi_i(\omega) \notin A_T$일 때이다. $i \notin T$이면 $c_T(\varphi_i(\omega)) = c_T(\omega)$이므로 $\omega \in A_T$인 것은 정확히 $\varphi_i(\omega) \in A_T$일 때이다.

1. $T$의 원소 $i$를 하나 잡으면 $\varphi_i$는 $A_T$를 $\Omega - A_T$ 위로 일대일로 보낸다. 따라서 $|A_T| = |\Omega - A_T|$이고, 둘을 더하면 $8$이므로 $|A_T| = 4$이다. [[uniform-distribution|균등 분포]]의 (2)에 의해 $P(A_T) = \tfrac48 = \tfrac12$이다.

   $T \ne T'$이면 둘 가운데 하나에만 속하는 $i$가 있다. 이름을 바꾸어 $i \in T$, $i \notin T'$이라 하자. 그러면 $\varphi_i$는 $A_T \cap A_{T'}$을 $(\Omega - A_T) \cap A_{T'}$ 위로 일대일로 보낸다. 이 두 집합은 서로 만나지 않고 합집합이 $A_{T'}$이므로 $2|A_T \cap A_{T'}| = |A_{T'}| = 4$, 곧 $|A_T \cap A_{T'}| = 2$이다. 따라서 $P(A_T \cap A_{T'}) = \tfrac28 = \tfrac14 = P(A_T)\,P(A_{T'})$이고, $A_T$와 $A_{T'}$은 [[independent-events|두 사건의 독립]]의 뜻으로 독립이다.

2. 사건의 열 $A_{T_1}, \dots, A_{T_4}$가 서로 독립이라고 하자. 1에 의해 네 사건의 확률은 모두 $\tfrac12$로 $0$과 $1$ 사이이므로, [[no-infinite-independent-family-on-discrete-space|이산 확률공간 위의 독립인 사건의 열]]의 (2)의 (ii)에 의해 $|\Omega| \ge 2^4 = 16$이어야 한다. 그러나 $|\Omega| = 8$이므로 모순이다. 1과 함께 보면, 이 일곱 사건은 어느 둘이나 독립이지만 넷을 함께 보면 서로 독립이 아니다.

3. 공집합이 아닌 $\{1, 2, 3\}$의 부분집합 $7$개를 $T^{(1)}, \dots, T^{(7)}$로 늘어놓고 $X_k = \chi_{A_{T^{(k)}}}$로 두면, [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 $Y = X_1 + \cdots + X_7$이고 $\mathbb{E}(Y) = 7 \cdot \tfrac12 = \tfrac72$이다. 1과 [[independent-random-variables|독립인 확률변수]]의 (7)에 의해 $X_k$들은 쌍마다 독립이고, [[covariance-and-correlation|공분산과 상관계수]]의 (4)에 의해 쌍마다 상관없다. [[binomial-distribution|베르누이 분포와 이항분포]]의 (3)과 [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)에 의해 $\operatorname{Var}(X_k) = \tfrac14$이므로, [[variance-of-a-sum|합의 분산]]의 (3)에 의해 $\operatorname{Var}(Y) = \tfrac74$이다.

   직접 구해 보자. $c_T$를 공집합 $T = \emptyset$에도 같은 식으로 정하면 $c_\emptyset(\omega) = 0$이다. 모든 값이 $0$인 결과 $\omega_0$에서는 모든 $c_T$가 $0$이므로 $Y(\omega_0) = 0$이다. $\omega \ne \omega_0$이면 $\omega(i) = 1$인 $i$가 있다. $\{1, 2, 3\}$의 부분집합 $T$에 $T$와 $\{i\}$ 가운데 하나에만 속하는 원소의 집합 $T'$을 대응시키는 것은 $8$개의 부분집합 위의 전단사이고, $c_{T'}(\omega) = c_T(\omega) \pm 1$이므로 홀짝을 바꾼다. 따라서 $c_T(\omega)$가 홀수인 부분집합은 $8$개 가운데 $4$개이고, 공집합에서는 $c_\emptyset(\omega) = 0$이 짝수이므로 이 $4$개는 모두 공집합이 아니다. 곧 $\omega \ne \omega_0$에서 $Y(\omega) = 4$이다. 따라서 $\mathbb{E}(Y) = \tfrac{7 \cdot 4}{8} = \tfrac72$, $\mathbb{E}(Y^2) = \tfrac{7 \cdot 16}{8} = 14$이고 $\operatorname{Var}(Y) = 14 - \tfrac{49}{4} = \tfrac74$로 같다. $Y$는 확률 $\tfrac78$로 $4$, 확률 $\tfrac18$로 $0$이어서 서로 독립인 일곱 사건의 개수(이항분포 $b_{7, 1/2}$)와는 분포가 전혀 다르지만, 분산은 같다.
:::
