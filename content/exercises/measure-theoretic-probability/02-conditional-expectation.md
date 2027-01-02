---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[홀짝만 듣고 자연수 어림하기]
$\Omega = \mathbb{N}$, $P(\{n\}) = 2^{-n}$인 이산 확률공간에서 $X(n) = n$이라 하자. $n$이 홀수이면 $J(n) = 1$, 짝수이면 $J(n) = 2$로 두고 $K(n) = (n - J(n))/2$라 하자. $X = 2K + J$이다. $\mathcal{G} = \sigma(J)$로 둔다.

1. $0$ 이상인 모든 정수 $k$에서 $P(K = k) = 3 \cdot 4^{-(k+1)}$임을 보이고, $K$와 $J$가 독립임을 보여라.
2. $\mathbb{E}(K)$와 $\mathbb{E}(K^2)$을 구하고, $X$의 $\mathcal{G}$-판 $Y$를 하나 구하여라.
3. $\mathbb{E}((X - Y)^2)$과 $\operatorname{Var}(Y)$를 구하여라. $J$의 함수로 $X$를 어림할 때 제곱 오차의 기댓값은 얼마까지 줄일 수 있는가? 상수로 어림하면 어떠한가?
:::

:::solution
**1.** $k \ge 0$이고 $j \in \{1, 2\}$이면 $K(n) = k$, $J(n) = j$인 점은 $n = 2k + j$ 하나이므로 $P(K = k, J = j) = 2^{-2k-j}$이다. 따라서
$$
\begin{aligned}
P(K = k) &= 2^{-2k-1} + 2^{-2k-2} \\
&= 3 \cdot 4^{-(k+1)}, \\
P(J = j) &= \sum_{k=0}^{\infty} 2^{-j}4^{-k} = \frac{4}{3} \cdot 2^{-j}
\end{aligned}
$$
이고 $P(J = 1) = 2/3$, $P(J = 2) = 1/3$이다. 곱 $P(K = k)\,P(J = j) = 4 \cdot 4^{-(k+1)}2^{-j} = 2^{-2k-j}$이 $P(K = k, J = j)$와 같으므로 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (7)에 의해 독립이다.

**2.** $j \ge 1$이면 $P(K \ge j) = \sum_{k=j}^{\infty} 3 \cdot 4^{-(k+1)} = 4^{-j}$이다. $K = \sum_{j=1}^{\infty} \chi_{\{K \ge j\}}$이고, 처음 $k$개의 홀수의 합이 $k^2$이므로 $K^2 = \sum_{j=1}^{\infty} (2j - 1)\chi_{\{K \ge j\}}$이다. [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (1)에 의해
$$
\mathbb{E}(K) = \sum_{j=1}^{\infty} 4^{-j} = \frac{1}{3}
$$
이다. 한편 $P(K = j) = \tfrac{3}{4} \cdot 4^{-j}$이므로 $\sum_{j=1}^{\infty} j4^{-j} = \tfrac{4}{3}\mathbb{E}(K) = \tfrac{4}{9}$이고
$$
\begin{aligned}
\mathbb{E}(K^2) &= 2\sum_{j=1}^{\infty} j4^{-j} - \sum_{j=1}^{\infty} 4^{-j} \\
&= \frac{8}{9} - \frac{1}{3} = \frac{5}{9}
\end{aligned}
$$
이다.

$\sigma(K)$와 $\mathcal{G}$가 독립이므로 [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (6)의 (i)에 의해 상수 $1/3$이 $K$의 $\mathcal{G}$-판이다. $J$는 $\mathcal{G}$-가측이므로 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 (1)의 (iv)에 의해 자신의 $\mathcal{G}$-판이다. 조건부 기댓값의 성질의 (1)에 의해
$$
Y = \frac{2}{3} + J
$$
는 $X = 2K + J$의 $\mathcal{G}$-판이다. 홀수이면 $5/3$, 짝수이면 $8/3$으로 어림한다.

**3.** $X - Y = 2(K - \tfrac13)$이므로
$$
\begin{aligned}
&\mathbb{E}((X - Y)^2) = 4\operatorname{Var}(K) \\
&\quad = 4\Bigl(\frac{5}{9} - \frac{1}{9}\Bigr) = \frac{16}{9}
\end{aligned}
$$
이다. $\operatorname{Var}(Y) = \operatorname{Var}(J)$이고, 두 값의 차가 $1$이며 확률이 $2/3$, $1/3$이므로 $\operatorname{Var}(J) = \tfrac23 \cdot \tfrac13 = \tfrac29$이다.

제곱이 적분가능한 $\mathcal{G}$-가측 확률변수로 어림할 때 제곱 오차의 기댓값은 [[conditional-jensen-inequality|조건부 옌센 부등식과 제곱 오차가 가장 작은 어림]]의 (5)의 (ii)에 의해 $16/9$ 이상이고, $Y$에서 $16/9$이다. 상수 $z$도 그런 확률변수이고 같은 등식에서 오차는 $16/9 + \mathbb{E}((Y - z)^2)$이다. $\mathbb{E}((Y - z)^2) = \operatorname{Var}(Y) + (\mathbb{E}(Y) - z)^2$은 $z = \mathbb{E}(Y) = 2$일 때 가장 작으므로, 상수로는 $16/9 + 2/9 = 2$까지만 줄일 수 있다.
:::

:::exercise[부호를 잊은 뒤의 어림]
$X$와 $-X$가 같은 분포를 갖는 확률변수이고, $f : \mathbb{R} \to \mathbb{R}$가 보렐 가측이며 $f(X)$가 적분가능하다고 하자.

1. $f(-X)$가 적분가능하고
   $$
   \frac{f(X) + f(-X)}{2}
   $$
   가 $f(X)$의 $\sigma(|X|)$-판임을 보여라.
2. $X$가 적분가능할 때 $X$의 $\sigma(|X|)$-판을 하나 구하고, $\chi_{\{X > 0\}}$의 $\sigma(|X|)$-판을 하나 구하여라.
3. $X$와 $-X$의 분포가 같다는 가정을 빼면 1의 식이 판이 아닐 수 있음을 보여라.
:::

:::solution
**1.** $-X$의 분포는 $P_X$와 같다. $f(X)$가 적분가능하므로 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (2)의 (ii)에 의해 $f$는 $P_X$-적분가능하고, $P_X = P_{-X}$이므로 다시 같은 진술에 의해 $f(-X)$도 적분가능하다.

$h(x) = (f(x) + f(-x))/2$로 두자. $h$는 보렐 가측이고 $h(x) = h(|x|)$이므로 1의 식은 $h(|X|)$이다. [[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)의 (i)에 의해 $|X|$는 $\sigma(|X|)$-가측이고, [[measurable-function|가측함수]]의 (4)의 (ii)에 의해 $h(|X|)$도 그렇다. 적분가능하므로 (CE1)이 성립한다.

(CE2)는 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 (2)에 따라, $\sigma(|X|)$를 생성하는 π-계인 $\{|X| \le c\}$ 꼴의 사건 전체와 $\Omega$에서만 확인하면 된다. $B$를 $[-c, c]$($c < 0$이면 $\emptyset$)이거나 $\mathbb{R}$이라 하고 $g = f\chi_B$로 두자. $B$는 부호를 바꾸어도 그대로이므로 $g(-X) = f(-X)\chi_{\{X \in B\}}$이다. 변수 바꾸기에 의해
$$
\begin{aligned}
&\mathbb{E}(f(-X);\,X \in B) \\
&\quad = \int g\,dP_{-X} = \int g\,dP_X \\
&\quad = \mathbb{E}(f(X);\,X \in B)
\end{aligned}
$$
이다. 따라서 $\mathbb{E}(h(|X|);\,X \in B) = \mathbb{E}(f(X);\,X \in B)$이다. $\{X \in B\}$는 $\{|X| \le c\}$이거나 $\Omega$이므로 확인이 끝난다.

**2.** $f(x) = x$이면 1의 식은 $(X - X)/2 = 0$이다. 상수 $0$이 $X$의 판이다.

$f$가 $\{x : x > 0\}$의 지시함수이면 $f(X) + f(-X)$는 $X \ne 0$일 때 $1$, $X = 0$일 때 $0$이다. 그러므로 $\tfrac12\chi_{\{X \ne 0\}}$이 $\chi_{\{X > 0\}}$의 판이다. $|X|$를 들으면 $0$이 아닌 한 두 부호의 가능성이 반반이다.

**3.** $\Omega = \{-1, 1\}$에서 $P(\{-1\}) = 1/3$, $P(\{1\}) = 2/3$이고 $X(\omega) = \omega$, $f(x) = x$라 하자. 1의 식은 $0$이다. 그러나 $|X| = 1$은 상수이므로 $\sigma(|X|) = \{\emptyset, \Omega\}$이고, σ-대수에 대한 조건부 기댓값의 (1)의 (iv)에 의해 판은 상수 $\mathbb{E}(X) = 1/3$ 하나뿐이다.
:::

:::exercise[서로가 서로의 어림인 두 확률변수]
$X$와 $Z$의 분산이 있다고 하자.

1. $X$가 $Z$의 $\sigma(X)$-판이고 $Z$가 $X$의 $\sigma(Z)$-판이면 거의 확실히 $X = Z$임을 보여라.
2. $\mathcal{G}$가 부분 σ-대수이고 $Y$가 $X$의 $\mathcal{G}$-판이며 $X$와 $Y$가 같은 분포를 가지면 거의 확실히 $X = Y$임을 보여라.
3. 1의 두 조건 가운데 하나만으로는 모자람을 보여라.
:::

:::solution
**1.** [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 (5)에 의해 $XZ$는 적분가능하다. $X$는 $\sigma(X)$-가측이고 $Z$의 $\sigma(X)$-판이므로 [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (4)에 의해
$$
\mathbb{E}(X \cdot X) = \mathbb{E}(X \cdot Z)
$$
이다. $X$와 $Z$의 구실을 바꾸면 $\mathbb{E}(Z^2) = \mathbb{E}(ZX)$이다. 따라서
$$
\begin{aligned}
&\mathbb{E}((X - Z)^2) \\
&\quad = \mathbb{E}(X^2) - 2\,\mathbb{E}(XZ) + \mathbb{E}(Z^2) \\
&\quad = 0
\end{aligned}
$$
이고, [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)에 의해 거의 확실히 $X = Z$이다.

**2.** [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (2)에 의해 $\mathbb{E}(X^2) = \mathbb{E}(Y^2)$이다. [[conditional-jensen-inequality|조건부 옌센 부등식과 제곱 오차가 가장 작은 어림]]의 (5)의 (ii)에 상수 $Z = 0$을 넣으면
$$
\mathbb{E}(X^2) = \mathbb{E}((X - Y)^2) + \mathbb{E}(Y^2)
$$
이므로 $\mathbb{E}((X - Y)^2) = 0$이고, 1과 같이 거의 확실히 $X = Y$이다.

**3.** $Z$가 확률 $1/2$씩으로 $1$과 $-1$이고 $X = 0$이라 하자. $\sigma(X) = \{\emptyset, \Omega\}$이고 $\mathbb{E}(Z) = 0$이므로 $X$는 $Z$의 $\sigma(X)$-판이다. 그러나 어느 점에서도 $X = Z$가 아니다. $X$는 이미 $\sigma(Z)$-가측이어서 $X$의 $\sigma(Z)$-판은 거의 확실히 $0$이고, $Z$는 그 판이 아니다.
:::

:::exercise[어림이 영인 곳]
$X$가 $0$ 이상이고 적분가능한 확률변수, $\mathcal{G}$가 부분 σ-대수, $Y$가 $X$의 $\mathcal{G}$-판이라 하자.

1. $P(X > 0,\ Y \le 0) = 0$임을 보여라.
2. $B \in \mathcal{G}$이고 $P(\{X > 0\} - B) = 0$이면 $P(\{Y > 0\} - B) = 0$임을 보여라. 곧 $\{Y > 0\}$은 $\mathcal{G}$의 사건 가운데, 확률이 $0$인 부분을 무시하고 $\{X > 0\}$을 덮는 가장 작은 것이다.
3. $\Omega = \{1, \dots, 6\}$의 각 점에 확률 $1/6$을 주고 $\mathcal{G} = \sigma(\{\{1, 2\}, \{3, 4, 5\}\})$, $X = \chi_{\{2, 6\}}$이라 하자. $Y$와 $\{Y > 0\}$을 구하여라.
4. $X \ge 0$이라는 가정을 빼면 1이 성립하지 않을 수 있음을 보여라.
:::

:::solution
**1.** $D = \{Y \le 0\}$은 $\mathcal{G}$의 원소이다. (CE2)에 의해
$$
0 \le \mathbb{E}(X; D) = \mathbb{E}(Y; D) \le 0
$$
이므로 $\mathbb{E}(X; D) = 0$이다. $X \ge 0$이므로 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)의 마지막 문장에 의해 $P(D \cap \{X > 0\}) = 0$이다.

**2.** $D = \Omega - B$로 두면 $D \in \mathcal{G}$이고 $P(D \cap \{X > 0\}) = 0$이므로 $\mathbb{E}(Y; D) = \mathbb{E}(X; D) = 0$이다. [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (2)의 (ii)에 의해 거의 확실히 $Y \ge 0$이므로 $\mathbb{E}(Y^{+}; D) = \mathbb{E}(Y; D) = 0$이다. 1에서 쓴 진술을 $Y^{+}$에 쓰면 $P(D \cap \{Y > 0\}) = 0$이다.

**3.** $\mathcal{G}$는 서로소인 세 집합 $\{1, 2\}$, $\{3, 4, 5\}$, $\{6\}$의 합집합 전체이다. [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 (3)에 의해 각 조각에서 평균을 값으로 하는 함수가 판이다. 평균은 차례로 $1/2$, $0$, $1$이다. 모든 점의 확률이 양수이므로 판은 이것뿐이다. $\{Y > 0\} = \{1, 2, 6\}$은 $\{2, 6\}$을 포함하는 $\mathcal{G}$의 원소 가운데 가장 작은 것이다.

**4.** $X$가 확률 $1/2$씩으로 $1$과 $-1$이고 $\mathcal{G} = \{\emptyset, \Omega\}$이면 $Y = 0$이다. $P(X > 0,\ Y \le 0) = P(X = 1) = 1/2$이다.
:::

:::exercise[두 사람이 번갈아 다시 어림하기]
$\Omega = \{1, 2, 3\}$의 각 점에 확률 $1/3$을 주고
$$
\mathcal{G} = \sigma(\{\{1\}\}), \qquad \mathcal{H} = \sigma(\{\{3\}\})
$$
이라 하자. $Z_0 = \chi_{\{1\}}$에서 시작하여, $i$가 홀수이면 $Z_i$를 $Z_{i-1}$의 $\mathcal{H}$-판, $i$가 짝수이면 $Z_i$를 $Z_{i-1}$의 $\mathcal{G}$-판으로 정한다. 모든 점의 확률이 양수이므로 판은 하나씩뿐이다.

1. $Z_1$과 $Z_2$를 구하여라.
2. $Z_0$을 먼저 $\mathcal{G}$로 어림하고 그 판을 $\mathcal{H}$로 어림한 것은 $Z_2$와 같은가? [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 탑 성질을 여기에 쓸 수 없는 까닭은 무엇인가?
3. $a_m = Z_{2m}(1)$이라 하면 $m \ge 1$에서 $a_{m+1} = (1 + a_m)/4$임을 보이고, $i$가 커질 때 $(Z_i)$가 모든 점에서 어떤 함수로 수렴하는지 구하여라. 그 극한은 $Z_0$의 어떤 σ-대수에 대한 판인가?
:::

:::solution
$\mathcal{G}$-가측인 함수는 $2$와 $3$에서 값이 같은 함수이고, $\mathcal{H}$-가측인 함수는 $1$과 $2$에서 값이 같은 함수이다. [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 (3)에 의해 $\mathcal{G}$-판은 $\{2, 3\}$에서, $\mathcal{H}$-판은 $\{1, 2\}$에서 두 값을 그 평균으로 바꾸고 나머지 한 점의 값을 그대로 둔 함수이다. 함수를 $1$, $2$, $3$에서의 값의 쌍으로 적는다.

**1.** $Z_0 = (1, 0, 0)$이므로 $Z_1 = (\tfrac12, \tfrac12, 0)$, $Z_2 = (\tfrac12, \tfrac14, \tfrac14)$이다.

**2.** $Z_0$은 $\mathcal{G}$-가측이므로 그 $\mathcal{G}$-판은 $Z_0$ 자신이고, 이것의 $\mathcal{H}$-판은 $(\tfrac12, \tfrac12, 0)$이다. $Z_2$와 다르다. 탑 성질은 한 σ-대수가 다른 것에 포함될 때의 진술인데, $\{1\} \in \mathcal{G} - \mathcal{H}$이고 $\{3\} \in \mathcal{H} - \mathcal{G}$이므로 어느 쪽도 다른 쪽에 포함되지 않는다.

**3.** 조건부 기댓값의 성질의 (3)에 의해 모든 $Z_i$의 기댓값은 $1/3$이고, 세 값의 합은 $1$이다. $m \ge 1$이면 $Z_{2m}$은 $\mathcal{G}$-가측이므로 $a = a_m$으로 쓸 때 $Z_{2m} = (a, \tfrac{1-a}{2}, \tfrac{1-a}{2})$이다. 그러므로 $Z_{2m+1}$의 $1$과 $2$에서의 값은
$$
\frac{1}{2}\Bigl(a + \frac{1 - a}{2}\Bigr) = \frac{1 + a}{4}
$$
이다. $\mathcal{G}$-판을 잡을 때 $1$에서의 값은 그대로이므로 $a_{m+1} = (1 + a_m)/4$이다.

따라서 $a_{m+1} - \tfrac13 = \tfrac14\bigl(a_m - \tfrac13\bigr)$이고, $a_1 = \tfrac12$에서
$$
a_m = \frac{1}{3} + \frac{1}{6} \cdot 4^{-(m-1)}
$$
이다. $a_m$은 $\tfrac13$으로 수렴하고, $Z_{2m}$의 다른 두 값 $(1 - a_m)/2$도 $\tfrac13$으로 수렴한다. $Z_{2m+1}$의 값 $(1 + a_m)/4$와 $(1 - a_m)/2$도 마찬가지이다. 그러므로 $(Z_i)$는 모든 점에서 상수 $\tfrac13$으로 수렴한다.

$1$과 $2$에서 값이 같고 $2$와 $3$에서도 값이 같은 함수는 상수뿐이고, $\mathcal{G} \cap \mathcal{H} = \{\emptyset, \Omega\}$이다. 극한은 $Z_0$의 $\mathcal{G} \cap \mathcal{H}$-판 $\mathbb{E}(Z_0) = \tfrac13$이다. 두 사람이 번갈아 다시 어림하면 둘이 함께 아는 것만 남는다.
:::

:::exercise[더하는 개수도 우연일 때]
확률변수열 $N, X_1, X_2, \dots$가 독립이고, $N$의 값은 $0$ 이상인 정수이며 $\mathbb{E}(N) < \infty$라 하자. 실수 $\mu$와 $b$가 있어 모든 $i$에서 $\mathbb{E}(X_i) = \mu$, $\mathbb{E}(|X_i|) \le b$라 하자. $S_0 = 0$, $S_n = X_1 + \dots + X_n$으로 두고 $T(\omega) = S_{N(\omega)}(\omega)$라 하자.

1. $T$가 적분가능한 확률변수이고 $\mu N$이 $T$의 $\sigma(N)$-판임을 보여라.
2. 이에 더해 $N$의 분산이 있고 모든 $i$에서 $\operatorname{Var}(X_i) = v$라 하자. $vN + \mu^2N^2$이 $T^2$의 $\sigma(N)$-판임을 보이고
   $$
   \begin{aligned}
   &\operatorname{Var}(T) \\
   &\quad = v\,\mathbb{E}(N) + \mu^2\operatorname{Var}(N)
   \end{aligned}
   $$
   임을 보여라.
3. $N$이 $0, 1, 2, 3$을 확률 $1/4$씩으로 갖고 $X_i$가 공정한 주사위의 눈일 때 $T$의 기댓값과 분산을 구하여라.
:::

:::solution
**1.** $T(\omega) = \sum_{n=0}^{\infty} S_n(\omega)\chi_{\{N = n\}}(\omega)$이고 점마다 많아야 한 항이 $0$이 아니다. 부분합들이 확률변수이고 모든 점에서 수렴하므로 [[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (2)에 의해 $T$는 확률변수이다.

$n \ge 0$이면 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)의 (iii)에 의해 $\chi_{\{N = n\}}$과 $S_n$은 독립이다. [[expectation-of-independent-products|확률공간에서 독립과 곱의 기댓값]]의 (1)에 의해
$$
\begin{aligned}
&\mathbb{E}(|T|;\,N = n) \\
&\quad = \mathbb{E}(|S_n|)\,P(N = n) \\
&\quad \le nb\,P(N = n)
\end{aligned}
$$
이다. $n$에 대하여 더하면 [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (1)에 의해 $\mathbb{E}(|T|) \le b\,\mathbb{E}(N) < \infty$이다.

같은 항목의 (2)에 의해 $\mathbb{E}(T;\,N = n) = \mathbb{E}(S_n)\,P(N = n) = n\mu\,P(N = n)$이다. $N$의 값은 $k$번째 항이 $k - 1$인 열에 든다. [[conditional-expectation-given-a-random-variable|확률변수에 대한 조건부 기댓값]]의 (4)에 의해, $P(N = n) > 0$인 $n$에서 $g(n) = n\mu$이고 그 밖에서 $0$인 $g$를 쓰면 $g(N)$은 $T$의 $\sigma(N)$-판이다. $g(N) \ne \mu N$인 점은 $P(N = n) = 0$인 사건 $\{N = n\}$들에만 있으므로 거의 확실히 $g(N) = \mu N$이고, [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 (1)의 (ii)에 의해 $\mu N$도 판이다.

**2.** 곱의 기댓값의 (4)의 (ii)에 의해 $\operatorname{Var}(S_n) = nv$이므로 $\mathbb{E}(S_n^2) = nv + n^2\mu^2$이다($n = 0$이면 두 쪽이 $0$이다). 1과 같이
$$
\begin{aligned}
&\mathbb{E}(T^2;\,N = n) \\
&\quad = (nv + n^2\mu^2)\,P(N = n)
\end{aligned}
$$
이고, 더하면 $\mathbb{E}(T^2) = v\,\mathbb{E}(N) + \mu^2\,\mathbb{E}(N^2) < \infty$이다. 1의 마지막 문단의 논증을 $T^2$에 쓰면 $vN + \mu^2N^2$이 $T^2$의 $\sigma(N)$-판이다.

1에서 $\mathbb{E}(T) = \mu\,\mathbb{E}(N)$이므로
$$
\begin{aligned}
&\operatorname{Var}(T) \\
&\quad = v\,\mathbb{E}(N) + \mu^2\,\mathbb{E}(N^2) \\
&\qquad - \mu^2\,\mathbb{E}(N)^2 \\
&\quad = v\,\mathbb{E}(N) + \mu^2\operatorname{Var}(N)
\end{aligned}
$$
이다.

**3.** $\mathbb{E}(N) = 3/2$, $\operatorname{Var}(N) = 14/4 - 9/4 = 5/4$이고 $\mu = 7/2$, $v = 35/12$이다. 따라서 $\mathbb{E}(T) = 21/4$이고
$$
\begin{aligned}
\operatorname{Var}(T) &= \frac{35}{12} \cdot \frac{3}{2} + \frac{49}{4} \cdot \frac{5}{4} \\
&= \frac{70}{16} + \frac{245}{16} = \frac{315}{16}
\end{aligned}
$$
이다.
:::

:::exercise[확률을 바꾼 뒤의 어림]
$f$가 모든 값이 $0$ 이상이고 $\mathbb{E}(f) = 1$인 확률변수라 하고, 사건 $B$에서 $Q(B) = \mathbb{E}(f; B)$로 둔다. $\mathcal{G}$는 부분 σ-대수이고, $g$는 $f$의 $\mathcal{G}$-판으로서 모든 값이 $0$ 이상인 것이라 하자. $\mathbb{E}$는 $P$에 대한 기댓값, $\mathbb{E}_Q$는 $Q$에 대한 기댓값이다.

1. $Q$가 $(\Omega, \mathcal{F})$ 위의 확률이고 $Q(g = 0) = 0$임을 보여라.
2. $X$가 $Q$-적분가능한 확률변수이고 $V$가 $P$에 대한 $fX$의 $\mathcal{G}$-판이라 하자. $g > 0$인 점에서 $W = V/g$, $g = 0$인 점에서 $W = 0$으로 정하면 $W$는 $Q$에 대한 $X$의 $\mathcal{G}$-판임을 보여라.
3. $\Omega = \{1, 2, 3, 4\}$의 각 점의 $P$의 값이 $1/4$이고, $f$의 값이 차례로 $1, 2, 1, 0$, $X$의 값이 차례로 $6, 3, 2, 5$이며 $\mathcal{G} = \sigma(\{\{1, 2\}\})$라 하자. $P$와 $Q$ 각각에 대한 $X$의 $\mathcal{G}$-판을 구하여라.
:::

:::solution
**1.** [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (2)에 의해 $Q$는 측도이고 $Q(\Omega) = \mathbb{E}(f) = 1$이다. $\{g = 0\} \in \mathcal{G}$이므로 (CE2)에 의해 $Q(g = 0) = \mathbb{E}(f;\,g = 0) = \mathbb{E}(g;\,g = 0) = 0$이다.

**2.** $f$는 $P$에 대한 $Q$의 밀도이므로 [[radon-nikodym-theorem|라돈–니코딤 정리와 르베그 분해]]의 (4)에 의해 $fX$는 $P$-적분가능하다. 그래서 $V$를 말할 수 있다. $W$는 $\mathcal{G}$-가측이다.

*$W$는 $Q$-적분가능하다.* 자연수 $k$마다 $W_k = \min\{|W|, k\}$로 두자. $W_k$는 유계이고 $\mathcal{G}$-가측이므로 $W_kf$는 $P$-적분가능하고, [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (4)에 의해 $\mathbb{E}(W_kf) = \mathbb{E}(W_kg)$이다. $k$를 크게 하면 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해
$$
\begin{aligned}
\mathbb{E}(|W|f) &= \mathbb{E}(|W|g) \\
&= \mathbb{E}(|V|;\,g > 0) < \infty
\end{aligned}
$$
이다. 라돈–니코딤 정리와 르베그 분해의 (4)에 의해 왼쪽은 $\mathbb{E}_Q(|W|)$이다.

*적분의 등식.* $A \in \mathcal{G}$라 하자. $Z = W\chi_A$는 $\mathcal{G}$-가측이고 방금 본 것에 의해 $Zf$는 $P$-적분가능하다. 꺼내기에 의해 $\mathbb{E}(Zf) = \mathbb{E}(Zg)$이므로
$$
\begin{aligned}
&\mathbb{E}_Q(W; A) = \mathbb{E}(Wf; A) \\
&\quad = \mathbb{E}(Wg; A) \\
&\quad = \mathbb{E}(V;\,A \cap \{g > 0\}) \\
&\quad = \mathbb{E}(fX;\,A \cap \{g > 0\}) \\
&\quad = \mathbb{E}_Q(X;\,A \cap \{g > 0\}) \\
&\quad = \mathbb{E}_Q(X; A)
\end{aligned}
$$
이다. 넷째 등호는 $V$의 (CE2)이고, 마지막 등호는 $Q(g = 0) = 0$이기 때문이다.

**3.** $\{1, 2\}$와 $\{3, 4\}$에서의 평균을 잡는다. $P$에 대한 $X$의 판은 $\{1, 2\}$에서 $9/2$, $\{3, 4\}$에서 $7/2$이다.

$f$의 판 $g$는 $3/2$과 $1/2$이고, $fX$의 값은 $6, 6, 2, 0$이므로 $V$는 $6$과 $1$이다. 따라서 $Q$에 대한 판 $W$는 $\{1, 2\}$에서 $4$, $\{3, 4\}$에서 $2$이다. 바로 확인해 보면 $Q$의 값은 $\tfrac14, \tfrac12, \tfrac14, 0$이고
$$
\begin{aligned}
&\frac{6 \cdot \tfrac14 + 3 \cdot \tfrac12}{\tfrac34} = 4, \\
&\frac{2 \cdot \tfrac14 + 5 \cdot 0}{\tfrac14} = 2
\end{aligned}
$$
이다.
:::
