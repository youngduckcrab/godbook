---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "6.1절 Expected Value of Discrete Random Variables, 연습문제 8번 (p.248) — 문제 '횟수에 상한을 둔 기하분포'와 같은 발상(성공할 때까지 하되 정해진 횟수에서 멈추는 시행의 기대 횟수. 출처는 아들이 나오거나 아이가 셋이 될 때까지 낳는 가족의 아들과 딸의 기대 수를 묻고, 이 문제는 꼬리 합으로 일반의 p 와 N 에서 구한다)"
added: 2026-12-03
---

:::exercise[다섯 결과 위의 양의 부분과 음의 부분]
$\Omega = \{1, 2, 3, 4, 5\}$ 위에 $m(1) = \tfrac12$, $m(2) = \tfrac14$, $m(3) = \tfrac18$, $m(4) = m(5) = \tfrac{1}{16}$로 두면 값이 $0$ 이상이고 합이 $1$이므로 $(\Omega, m)$은 이산 확률공간이다. 확률변수 $X$를 $X(\omega) = (-1)^\omega\,\omega$로 정하자. 곧 $X$의 값은 차례로 $-1, 2, -3, 4, -5$이다.

1. $\mathbb{E}(X)$, $\mathbb{E}(X^+)$, $\mathbb{E}(X^-)$, $\mathbb{E}(|X|)$를 구하고, $\mathbb{E}(|X|) = \mathbb{E}(X^+) + \mathbb{E}(X^-)$와 $\mathbb{E}(X) = \mathbb{E}(X^+) - \mathbb{E}(X^-)$를 확인하여라.
2. $F = \{X > 0\}$일 때 $\mathbb{E}(X \mid F)$를 구하여라.
:::

:::solution
1. $\Omega$가 유한집합이므로 [[expectation|기댓값]]의 (3)의 (iii)에 의해 모든 확률변수의 기댓값이 있고 기댓값은 $\Omega$ 위의 유한 합이다. 따라서
   $$
   \begin{aligned}
   \mathbb{E}(X) &= -\tfrac12 + \tfrac24 - \tfrac38 + \tfrac{4}{16} - \tfrac{5}{16} \\
   &= \tfrac{-8 + 8 - 6 + 4 - 5}{16} = -\tfrac{7}{16}
   \end{aligned}
   $$
   이다. $X^+$의 값은 차례로 $0, 2, 0, 4, 0$이고 $X^-$의 값은 $1, 0, 3, 0, 5$이며 $|X|$의 값은 $1, 2, 3, 4, 5$이므로
   $$
   \begin{aligned}
   \mathbb{E}(X^+) &= \tfrac24 + \tfrac{4}{16} = \tfrac{12}{16} = \tfrac34, \\
   \mathbb{E}(X^-) &= \tfrac12 + \tfrac38 + \tfrac{5}{16} = \tfrac{19}{16}, \\
   \mathbb{E}(|X|) &= \tfrac12 + \tfrac24 + \tfrac38 + \tfrac{4}{16} + \tfrac{5}{16} \\
   &= \tfrac{8 + 8 + 6 + 4 + 5}{16} = \tfrac{31}{16}
   \end{aligned}
   $$
   이다. $\tfrac{12}{16} + \tfrac{19}{16} = \tfrac{31}{16}$이고 $\tfrac{12}{16} - \tfrac{19}{16} = -\tfrac{7}{16}$이므로 두 등식이 성립한다. 이것은 기댓값의 (2)가 말하는 것과 같다.

2. $F = \{2, 4\}$이고 $P(F) = \tfrac14 + \tfrac{1}{16} = \tfrac{5}{16} > 0$이다. $\omega$에서의 값이 $X(\omega)\,\chi_F(\omega)$인 확률변수 $X\chi_F$는 모든 $\omega$에서 $X^+(\omega)$와 같다($X(\omega) > 0$이면 둘 다 $X(\omega)$이고, 아니면 둘 다 $0$이다). $X$의 기댓값이 있으므로 [[conditional-expectation|조건부 기댓값]]의 (1)의 (ii)에 의해
   $$
   \begin{aligned}
   \mathbb{E}(X \mid F) &= \frac{\mathbb{E}(X\chi_F)}{P(F)} \\
   &= \frac{3/4}{5/16} = \frac{12}{5}
   \end{aligned}
   $$
   이다. $F$ 위에서 $X$의 값은 $2$와 $4$이고 조건부 확률은 $P(\{2\} \mid F) = \tfrac{4}{5}$, $P(\{4\} \mid F) = \tfrac15$이므로 $2 \cdot \tfrac45 + 4 \cdot \tfrac15 = \tfrac{12}{5}$로도 확인된다.
:::

:::exercise[짝수와 홀수로 나눈 제곱의 조건부 기댓값]
$\Omega = \{1, \dots, 10\}$ 위의 균등 확률공간에서 $X(\omega) = \omega^2$이라 하고, $F = \{2, 4, 6, 8, 10\}$이라 하자.

1. $\mathbb{E}(X \mid F)$와 $\mathbb{E}(X \mid \Omega - F)$를 구하여라.
2. 1의 두 값으로 $\mathbb{E}(X)$를 구하고, 정의로 직접 구한 값과 같은지 확인하여라.
:::

:::solution
1. [[uniform-distribution|균등 분포]]의 (2)에 의해 $P(F) = P(\Omega - F) = \tfrac{5}{10} = \tfrac12 > 0$이다. $\Omega$가 유한집합이므로 [[expectation|기댓값]]의 (3)의 (iii)에 의해 $X$와 $X\chi_F$, $X\chi_{\Omega - F}$의 기댓값이 있고 $\Omega$ 위의 유한 합으로 구해진다. $X\chi_F$는 짝수에서 $X$와 같고 홀수에서 $0$이다. 짝수의 제곱의 합은 $4 + 16 + 36 + 64 + 100 = 220$이고 홀수의 제곱의 합은 $1 + 9 + 25 + 49 + 81 = 165$이므로
   $$
   \begin{aligned}
   \mathbb{E}(X\chi_F) &= \tfrac{220}{10} = 22, \\
   \mathbb{E}(X\chi_{\Omega - F}) &= \tfrac{165}{10} = \tfrac{33}{2}
   \end{aligned}
   $$
   이다. [[conditional-expectation|조건부 기댓값]]의 (1)의 (ii)에 의해
   $$
   \begin{aligned}
   \mathbb{E}(X \mid F) &= 22 \div \tfrac12 = 44, \\
   \mathbb{E}(X \mid \Omega - F) &= \tfrac{33}{2} \div \tfrac12 = 33
   \end{aligned}
   $$
   이다.

2. $A_1 = F$, $A_2 = \Omega - F$는 서로 만나지 않고 합집합이 $\Omega$이며 둘 다 확률이 양수이다. $X$의 기댓값이 있으므로 조건부 기댓값의 (4)의 (ii)를 $N = 2$에 쓰면
   $$
   \mathbb{E}(X) = \tfrac12 \cdot 44 + \tfrac12 \cdot 33 = \tfrac{77}{2}
   $$
   이다. 정의로 직접 구하면 $\mathbb{E}(X) = \tfrac{1}{10}(1 + 4 + 9 + \cdots + 100) = \tfrac{385}{10} = \tfrac{77}{2}$이므로 같다.
:::

:::exercise[0 이 아닐 확률과 기댓값]
$X$를 이산 확률공간 $(\Omega, m)$ 위의 확률변수로서 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$인 것이라 하자.

1. $[0, \infty]$에서 $P(X \ge 1) \le \mathbb{E}(X)$임을 보이고, 등호가 성립하는 것은 정확히 $P(X \ge 2) = 0$일 때임을 보여라.
2. $\mathbb{E}(X) < 1$이면 $P(X = 0) > 0$임을 보여라.
:::

:::solution
1. $E = \{X \ge 1\}$로 두고 $\omega$에서의 값이 $X(\omega) - \chi_E(\omega)$인 확률변수를 $Y$라 하자. $X(\omega)$는 $0$ 이상인 정수이므로 $X(\omega) \ge 1$이거나 $X(\omega) = 0$이다. 앞의 경우 $\chi_E(\omega) = 1$이고 $Y(\omega) = X(\omega) - 1 \ge 0$이며, 뒤의 경우 $\chi_E(\omega) = 0$이고 $Y(\omega) = 0$이다. 따라서 $Y$는 $0$ 이상인 확률변수이고, $Y(\omega) > 0$인 것은 정확히 $X(\omega) \ge 2$일 때이다. 곧 $\{Y > 0\} = \{X \ge 2\}$이다.

   모든 $\omega$에서 $X(\omega) = \chi_E(\omega) + Y(\omega)$이고 $\chi_E$와 $Y$가 $0$ 이상이므로, [[linearity-of-expectation|기댓값의 선형성]]의 (1)과 [[expectation|기댓값]]의 (4)에 의해 $[0, \infty]$에서
   $$
   \begin{aligned}
   \mathbb{E}(X) &= \mathbb{E}(\chi_E) + \mathbb{E}(Y) \\
   &= P(X \ge 1) + \mathbb{E}(Y)
   \end{aligned}
   $$
   이다. $\mathbb{E}(Y) \ge 0$이므로 $P(X \ge 1) \le \mathbb{E}(X)$이다.

   등호가 성립한다고 하자. $P(X \ge 1)$은 실수이므로 $\mathbb{E}(Y) = \infty$이면 오른쪽이 $\infty$가 되어 등호가 깨진다. 따라서 $\mathbb{E}(Y)$는 실수이고 $P(X \ge 1) + \mathbb{E}(Y) = P(X \ge 1)$에서 $\mathbb{E}(Y) = 0$이다. 기댓값의 (1)의 (ii)에 의해 $P(Y > 0) = 0$, 곧 $P(X \ge 2) = 0$이다. 거꾸로 $P(X \ge 2) = 0$이면 $P(Y > 0) = 0$이므로 기댓값의 (1)의 (ii)에 의해 $\mathbb{E}(Y) = 0$이고 위 식에서 $\mathbb{E}(X) = P(X \ge 1)$이다.

2. $X(\omega)$는 $0$ 이상인 정수이므로 $X(\omega) \ge 1$이 아니면 $X(\omega) = 0$이다. 곧 $\{X = 0\} = \Omega - \{X \ge 1\}$이다. 1에 의해 $P(X \ge 1) \le \mathbb{E}(X) < 1$이므로 [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $P(X = 0) = 1 - P(X \ge 1) > 0$이다.
:::

:::exercise[두 조각의 조건부 기댓값 사이에 놓이는 기댓값]
$(\Omega, m)$을 이산 확률공간, $F$를 $0 < P(F) < 1$인 사건, $X$를 기댓값이 있는 확률변수라 하자. $a = \mathbb{E}(X \mid F)$, $b = \mathbb{E}(X \mid \Omega - F)$로 두자.

1. $a \le b$이면 $a \le \mathbb{E}(X) \le b$이고, $b \le a$이면 $b \le \mathbb{E}(X) \le a$임을 보여라.
2. $a \ne b$이면 $\mathbb{E}(X)$는 $a$와도 $b$와도 다름을 보여라.
:::

:::solution
$s = P(F)$로 두자. [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $P(\Omega - F) = 1 - s$이고, $0 < s < 1$이므로 두 사건의 확률은 양수이다. $X$의 기댓값이 있으므로 [[conditional-expectation|조건부 기댓값]]의 (1)의 (ii)에 의해 $a$와 $b$가 정해진다. $A_1 = F$, $A_2 = \Omega - F$는 서로 만나지 않고 합집합이 $\Omega$이므로 조건부 기댓값의 (4)의 (ii)를 $N = 2$에 쓰면
$$
\mathbb{E}(X) = s\,a + (1 - s)\,b
$$
이다. 따라서
$$
\begin{aligned}
\mathbb{E}(X) - a &= (1 - s)(b - a), \\
\mathbb{E}(X) - b &= s\,(a - b)
\end{aligned}
$$
이다.

1. $a \le b$이면 $1 - s > 0$, $s > 0$이므로 첫 식은 $0$ 이상이고 둘째 식은 $0$ 이하이다. 곧 $a \le \mathbb{E}(X) \le b$이다. $b \le a$이면 같은 방법으로 첫 식이 $0$ 이하, 둘째 식이 $0$ 이상이므로 $b \le \mathbb{E}(X) \le a$이다.

2. $a \ne b$이면 $1 - s \ne 0$, $s \ne 0$이므로 두 식의 오른쪽은 모두 $0$이 아니다. 따라서 $\mathbb{E}(X) \ne a$이고 $\mathbb{E}(X) \ne b$이다.
:::

:::exercise[베르누이 시행에서 이웃한 두 성공의 개수]
$n$을 자연수, $0 \le p \le 1$이라 하고, $(\Omega, m)$을 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간이라 하자. $\omega \in \Omega$에서의 값이
$$
\begin{aligned}
Y(\omega) = |\{i \in{} &\{1, \dots, n - 1\} : \\
&\omega(i) = \omega(i + 1) = 1\}|
\end{aligned}
$$
인 확률변수 $Y$를 생각한다. 곧 $Y$는 연이은 두 시행이 모두 성공한 자리의 개수이다($n = 1$이면 $Y$는 늘 $0$이다).

1. $\mathbb{E}(Y) = (n - 1)p^2$임을 보여라.
2. $n = 4$, $p = \tfrac12$이면 $\mathbb{E}(Y)$는 얼마인가? 이 값을 $16$개의 결과에서 직접 세어 확인하여라.
:::

:::solution
1. $I = \{1, \dots, n - 1\}$로 두고($n = 1$이면 공집합), $i \in I$마다 $S_i = \{\omega \in \Omega : \omega(i) = 1\}$와 $A_i = S_i \cap S_{i+1}$을 생각하자. $\omega \in A_i$인 것은 정확히 $\omega(i) = \omega(i + 1) = 1$일 때이므로 모든 $\omega$에서 $Y(\omega) = |\{i \in I : \omega \in A_i\}|$이다. [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 $Y$의 기댓값이 있고
   $$
   \mathbb{E}(Y) = \sum_{i \in I} P(A_i)
   $$
   이다. [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (5)의 (iii)에 의해 $P(S_j) = p$이고 $S_1, \dots, S_n$은 서로 독립이다. $i < i + 1$은 증가하는 번호의 열이므로 [[mutually-independent-events|여러 사건의 독립]]의 서로 독립의 정의에 의해 $P(A_i) = P(S_i)\,P(S_{i+1}) = p^2$이다. $|I| = n - 1$이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)에 의해 $\mathbb{E}(Y) = (n - 1)p^2$이다.

2. 1에 의해 $\mathbb{E}(Y) = 3 \cdot \tfrac14 = \tfrac34$이다. 직접 세어 보자. [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (5)의 (ii)에 의해 $16$개의 결과는 모두 확률이 $\tfrac{1}{16}$이다. 세 자리 $i = 1, 2, 3$ 각각에서 $\omega(i) = \omega(i + 1) = 1$인 결과는 나머지 두 시행의 결과를 마음대로 정한 $4$개이다. 따라서 $16$개의 결과에서 $Y$의 값을 모두 더하면 $3 \cdot 4 = 12$이고, $\mathbb{E}(Y) = \tfrac{12}{16} = \tfrac34$이다.
:::

:::exercise[횟수에 상한을 둔 기하분포]
$0 < p \le 1$, $q = 1 - p$이고, $X$가 $X(\Omega) \subseteq \mathbb{N}$이고 [[geometric-distribution|기하분포]] $g_p$를 따르는 확률변수라 하자. 자연수 $N$에 대하여 $\omega$에서의 값이 $\min\{X(\omega), N\}$인 확률변수를 $Y$라 하자. 곧 성공할 때까지 시행하되 $N$번째 시행에서는 결과와 상관없이 멈출 때의 시행 횟수이다.

1. $\mathbb{E}(Y) = \dfrac{1 - q^N}{p}$임을 보여라.
2. $p = \tfrac13$, $N = 4$이면 $\mathbb{E}(Y)$는 얼마인가?
3. $\mathbb{E}(X) - \mathbb{E}(Y) = q^N/p$임을 보여라.
:::

:::solution
1. $X(\omega)$가 자연수이므로 $Y(\Omega) \subseteq \{1, \dots, N\} \subseteq \{0, \dots, N\}$이다. [[tail-sum-formula-for-expectation|꼬리 합으로 구하는 기댓값]]의 (3)을 $M = N$에 쓰면 $Y$의 기댓값이 있고
   $$
   \mathbb{E}(Y) = \sum_{k=1}^{N} P(Y \ge k)
   $$
   이다. $1 \le k \le N$이라 하자. $X(\omega) \ge N$이면 $Y(\omega) = N \ge k$이고 $X(\omega) \ge k$이다. $X(\omega) < N$이면 $Y(\omega) = X(\omega)$이다. 따라서 $\{Y \ge k\} = \{X \ge k\}$이다. 또 $X(\omega)$가 정수이므로 $X(\omega) \ge k$인 것은 정확히 $X(\omega) > k - 1$일 때이다. 기하분포의 (3)의 (i)을 $0$ 이상인 정수 $k - 1$에 쓰면
   $$
   \begin{aligned}
   P(Y \ge k) &= P(X > k - 1) \\
   &= q^{k-1}
   \end{aligned}
   $$
   이다. $p > 0$이므로 $q \ne 1$이고, [[geometric-series|등비급수]]의 (1)을 첫째 항 $1$, 공비 $q$에 쓰면
   $$
   \begin{aligned}
   \mathbb{E}(Y) &= \sum_{k=1}^{N} q^{k-1} \\
   &= \frac{1 - q^N}{1 - q} = \frac{1 - q^N}{p}
   \end{aligned}
   $$
   이다. $p = 1$이면 $q = 0$이고 $Y$는 확률 $1$로 $1$이므로 $\mathbb{E}(Y) = 1$인데, 식도 $(1 - 0^N)/1 = 1$을 준다.

2. $q = \tfrac23$이므로 $\mathbb{E}(Y) = 3\bigl(1 - \tfrac{16}{81}\bigr) = 3 \cdot \tfrac{65}{81} = \tfrac{65}{27}$이다.

3. [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (2)에 의해 $X$의 기댓값이 있고 $\mathbb{E}(X) = 1/p$이다. 따라서 $\mathbb{E}(X) - \mathbb{E}(Y) = \dfrac{1 - (1 - q^N)}{p} = \dfrac{q^N}{p}$이다.
:::

:::exercise[조각마다 기댓값이 0 인데 기댓값이 없는 확률변수]
$\Omega = \mathbb{N}$, $m(k) = 2^{-k}$로 두자. $m$은 [[geometric-distribution|기하분포]] $g_{1/2}$와 같으므로 기하분포의 (1)에 의해 $(\Omega, m)$은 이산 확률공간이다. 자연수 $j$마다
$$
\begin{gathered}
X(2j - 1) = 2^{2j - 1}, \\
X(2j) = -2^{2j}
\end{gathered}
$$
으로 확률변수 $X$를 정하고, $A_j = \{2j - 1, 2j\}$로 두자.

1. 모든 자연수 $j$에서 $P(A_j) > 0$이고 $X$는 $A_j$가 주어졌을 때 조건부 기댓값이 있으며, $d_j = P(A_j)\,\mathbb{E}(X \mid A_j) = 0$임을 보여라. 따라서 $j$번째 항이 $d_j$인 수열의 급수는 절대수렴하고 합이 $0$이다.
2. $X$의 기댓값이 없음을 보여라.
3. [[conditional-expectation|조건부 기댓값]]의 (4)의 (iii)에서 "$X$의 기댓값이 있으면"이라는 가정을 "$\sum_{n=1}^{\infty} d_n$이 절대수렴하면"으로 바꿀 수 없음을 설명하여라.
:::

:::solution
1. 모든 자연수 $k$는 짝수이거나 홀수이므로 어떤 자연수 $j$에 대해 $k = 2j - 1$이거나 $k = 2j$이다. 따라서 $(A_j)$는 서로소인 집합열이고 그 합집합은 $\Omega$이다. $P(A_j) = 2^{-(2j-1)} + 2^{-2j} > 0$이다.

   $\omega$에서의 값이 $X(\omega)\,\chi_{A_j}(\omega)$인 확률변수 $X\chi_{A_j}$는 $2j - 1$에서 $2^{2j-1}$, $2j$에서 $-2^{2j}$이고 나머지에서 $0$이다. 그 값의 집합은 유한집합 $\{0, 2^{2j-1}, -2^{2j}\}$이고, 값 $2^{2j-1}$과 $-2^{2j}$를 갖는 결과는 각각 $2j - 1$과 $2j$뿐이다. 모든 $\omega$에서 $|X(\omega)\chi_{A_j}(\omega)| \le 2^{2j}$이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (4)에 의해 $X\chi_{A_j}$의 기댓값이 있고, [[expectation-from-distribution|분포로 구하는 기댓값]]의 (3)에 의해
   $$
   \begin{aligned}
   \mathbb{E}(X\chi_{A_j}) &= 2^{2j-1} \cdot 2^{-(2j-1)} \\
   &\quad + (-2^{2j}) \cdot 2^{-2j} \\
   &= 1 - 1 = 0
   \end{aligned}
   $$
   이다(값 $0$의 항은 $0$이다). 조건부 기댓값의 (1)의 (ii)에 의해 $X$는 $A_j$가 주어졌을 때 조건부 기댓값이 있고 $\mathbb{E}(X \mid A_j) = 0/P(A_j) = 0$이므로 $d_j = 0$이다. 모든 항이 $0$인 급수는 절대수렴하고 합이 $0$이다.

2. $X^+$는 $2j - 1$에서 $2^{2j-1}$, $2j$에서 $0$이다. 따라서 $k$번째 항이 $X^+(k)\,m(k)$인 수열 $(a_k)$는 홀수 번째 항이 $1$, 짝수 번째 항이 $0$이고, 그 부분합은 $s_{2j} = j$를 만족한다. 부분합 수열이 위로 유계가 아니므로, [[convergent-sequence-is-bounded|수렴하는 수열은 유계]]라는 사실에 의해 부분합 수열은 수렴하지 않고 이 급수는 발산한다. [[expectation|기댓값]]의 (3)의 (i)을 $e(k) = k$에 쓰고 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 (3)의 (ii)를 쓰면 $\mathbb{E}(X^+) = \sum_{k=1}^{\infty} a_k = \infty$이다. 기댓값의 (2)에 의해 $X$의 기댓값은 없다.

3. 1에 의해 $(A_n)$은 조건부 기댓값의 (4)의 (iii)의 가정을 만족하는 조각이고, $d_n$의 급수는 절대수렴하여 합이 $0$이다. 그러나 2에 의해 $X$의 기댓값은 없다. 따라서 조각마다의 $d_n$의 급수가 절대수렴한다는 것만으로는 $X$의 기댓값이 있다고 할 수 없고, (4)의 (iii)의 둘째 문장은 $X$의 기댓값이 있다는 가정 아래에서만 쓸 수 있다. 여기서 조각 하나 안의 양의 값과 음의 값이 서로 지워져 $d_n$이 작아졌다.
:::
