---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[여덟 점을 반씩 나누어 찾기]
$\Omega = \{1, 2, \dots, 8\}$의 각 점에 확률 $1/8$을 준다. $\mathcal{F}_0 = \{\emptyset, \Omega\}$이고, $\mathcal{F}_1$은 $\{1, 2, 3, 4\}$가, $\mathcal{F}_2$는 $\{1, 2\}$, $\{3, 4\}$, $\{5, 6\}$이 생성한 σ-대수이며, $n \ge 3$이면 $\mathcal{F}_n = \mathscr{P}(\Omega)$라 하자. $X(\omega) = \omega$이고, $M_n$은 $X$의 $\mathcal{F}_n$-판이라 하자.

1. $M_0, M_1, M_2, M_3$을 구하여라.
2. $M_n \ge 5$인 $n \le 3$이 있으면 그 가운데 가장 작은 것을, 없으면 $3$을 $\tau$의 값으로 한다. $\tau$가 멈춤 시각임을 보이고, $M_\tau$와 $\mathbb{E}(M_\tau)$를 구하여라. $\mathcal{F}_\tau$의 원소는 몇 개인가?
3. $\langle M \rangle_3$을 구하고, 이것으로 $\mathbb{E}(X^2)$을 구하여라.
:::

:::solution
**1.** $\mathcal{F}_1$의 원소는 $\{1, 2, 3, 4\}$와 $\{5, 6, 7, 8\}$의, $\mathcal{F}_2$의 원소는 이웃한 두 점으로 된 네 집합의 합집합이다. [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 (3)에 의해 $M_n$은 조각마다 $X$의 평균을 값으로 하는 함수이다. 모든 점의 확률이 양수이므로 판은 하나뿐이다. 따라서 $M_0 = 9/2$이고, $M_1$의 값은 두 조각에서 차례로 $5/2$, $13/2$이며, $M_2$의 값은 네 조각에서 차례로 $3/2$, $7/2$, $11/2$, $15/2$이고, $M_3(\omega) = \omega$이다.

**2.** [[filtration-and-martingale|여과와 마팅게일]]의 (4)의 (iv)에 의해 $(M_n)$은 마팅게일이다. $M_n \ge 5$인 첫 시각은 [[stopping-time-sigma-algebra|멈춤 시각과 그 σ-대수]]의 (1)의 (iii)에 의해 멈춤 시각이고, $\tau$는 그것과 상수 $3$ 가운데 작은 것이므로 (1)의 (ii)에 의해 멈춤 시각이다.

$\omega \ge 5$이면 $M_0 < 5 \le M_1$이므로 $\tau = 1$이고 $M_\tau = 13/2$이다. $\omega \le 4$이면 $M_0, M_1, M_2$가 모두 $5$보다 작으므로 $\tau = 3$이고 $M_\tau = \omega$이다. 그러므로
$$
\begin{aligned}
&\mathbb{E}(M_\tau) \\
&\quad = \frac{1 + 2 + 3 + 4}{8} + \frac{1}{2} \cdot \frac{13}{2} \\
&\quad = \frac{5}{4} + \frac{13}{4} = \frac{9}{2}
\end{aligned}
$$
이다. [[optional-sampling-theorem|임의 표본 정리]]의 (2)의 (i)이 말하는 대로 $\mathbb{E}(M_0)$과 같다.

$A \in \mathcal{F}_\tau$인 것은 정확히 $A \cap \{5, 6, 7, 8\} \in \mathcal{F}_1$이고 $A \cap \{1, 2, 3, 4\} \in \mathcal{F}_3$일 때이다. 앞의 조건은 $5, 6, 7, 8$을 모두 갖거나 하나도 갖지 않는다는 것이고, 뒤의 조건은 늘 성립한다. 그러므로 원소는 $2 \cdot 2^4 = 32$개이다.

**3.** $(M_1 - M_0)^2$, $(M_2 - M_1)^2$, $(M_3 - M_2)^2$은 모든 점에서 차례로 $4$, $1$, $1/4$이다. 상수함수는 자신의 판이므로 $\langle M \rangle_3 = 4 + 1 + 1/4 = 21/4$이다. [[doob-decomposition|두브 분해와 예측가능한 이차변동]]의 (5)의 (i)에 의해
$$
\begin{aligned}
\mathbb{E}(X^2) &= \mathbb{E}(M_3^2) \\
&= \frac{81}{4} + \frac{21}{4} = \frac{51}{2}
\end{aligned}
$$
이다. 바로 계산한 $(1 + 4 + \dots + 64)/8 = 204/8$과 같다.
:::

:::exercise[멈춤 시각에서 다른 마팅게일로 갈아타기]
$(M_n)$과 $(N_n)$이 여과 $(\mathcal{F}_n)_{n \ge 0}$에 대한 마팅게일이고 $\tau$가 멈춤 시각이라 하자. $n < \tau(\omega)$이면 $L_n(\omega) = M_n(\omega)$, $n \ge \tau(\omega)$이면 $L_n(\omega) = N_n(\omega)$로 정한다.

1. 거의 확실히, $\tau(\omega) < \infty$이면 $M_{\tau(\omega)}(\omega) = N_{\tau(\omega)}(\omega)$라고 하자. $(L_n)$이 마팅게일임을 보여라.
2. $a$가 실수이고 거의 확실히, $\tau(\omega) < \infty$이면 $M_{\tau(\omega)}(\omega) = a$라고 하자. $\tau$ 뒤로는 $M_n$을 $a$에 대하여 뒤집은 $2a - M_n$을 따라가는 열이 마팅게일임을 보여라.
3. 1에서 갈아타는 순간의 두 값이 같다는 가정을 뺄 수 없음을 보여라.
:::

:::solution
**1.** $L_n = M_n\chi_{\{\tau > n\}} + N_n\chi_{\{\tau \le n\}}$이다. [[stopping-time-sigma-algebra|멈춤 시각과 그 σ-대수]]의 (1)의 (i)에 의해 두 사건은 $\mathcal{F}_n$의 원소이므로 $L_n$은 $\mathcal{F}_n$-가측이고, $|L_n| \le |M_n| + |N_n|$이므로 적분가능하다.

$A \in \mathcal{F}_n$이라 하자. $\{\tau > n\}$은 $\{\tau > n + 1\}$과 $\{\tau = n + 1\}$로 나뉘고, 가정에 의해 $\{\tau = n + 1\}$ 위에서 거의 확실히 $N_{n+1} = M_{n+1}$이다. 따라서
$$
\begin{aligned}
&\mathbb{E}(L_{n+1}; A) \\
&\quad = \mathbb{E}(M_{n+1};\,A \cap \{\tau > n + 1\}) \\
&\qquad + \mathbb{E}(N_{n+1};\,A \cap \{\tau = n + 1\}) \\
&\qquad + \mathbb{E}(N_{n+1};\,A \cap \{\tau \le n\}) \\
&\quad = \mathbb{E}(M_{n+1};\,A \cap \{\tau > n\}) \\
&\qquad + \mathbb{E}(N_{n+1};\,A \cap \{\tau \le n\})
\end{aligned}
$$
이다. $A \cap \{\tau > n\}$과 $A \cap \{\tau \le n\}$은 $\mathcal{F}_n$의 원소이므로 두 마팅게일의 (M3)에 의해 마지막 식은
$$
\begin{aligned}
&\mathbb{E}(M_n;\,A \cap \{\tau > n\}) \\
&\quad + \mathbb{E}(N_n;\,A \cap \{\tau \le n\}) \\
&= \mathbb{E}(L_n; A)
\end{aligned}
$$
이다.

**2.** 상수함수 $2a$의 열은 마팅게일이므로 [[filtration-and-martingale|여과와 마팅게일]]의 (1)의 (v)에 의해 $N_n = 2a - M_n$도 마팅게일이다. $\tau < \infty$인 점에서 거의 확실히 $N_\tau = 2a - a = M_\tau$이므로 1을 쓸 수 있다.

**3.** 모든 $n$에서 $M_n = 0$, $N_n = 1$이고 $\tau = 1$이라 하자. $L_0 = 0$이고 $L_1 = 1$이므로 $\mathbb{E}(L_1) \ne \mathbb{E}(L_0)$이고 $(L_n)$은 마팅게일이 아니다.
:::

:::exercise[앞면에 걸지 뒷면에 걸지 미리 고르는 사람]
$(\mathcal{F}_n)_{n \ge 0}$이 여과이고, 모든 $k \ge 1$에서 $X_k$가 $\mathcal{F}_k$-가측이고 값이 $1$이나 $-1$이며 그 확률이 $1/2$씩이고 $\sigma(X_k)$와 $\mathcal{F}_{k-1}$이 독립이라 하자. $(H_k)_{k \ge 1}$은 값이 $1$이나 $-1$인 예측가능한 열이고 $Y_k = H_kX_k$라 하자.

1. $A \in \mathcal{F}_{k-1}$이고 $\varepsilon \in \{-1, 1\}$이면 $P(A \cap \{Y_k = \varepsilon\}) = \tfrac12 P(A)$임을 보여라.
2. $(Y_k)_{k \ge 1}$이 독립이고, $T_n = Y_1 + \dots + Y_n$의 분포가 $S_n = X_1 + \dots + X_n$의 분포와 같음을 보여라.
3. $S_0 = 0$으로 두고, $S_{k-1} > 0$이면 $H_k = -1$, $S_{k-1} \le 0$이면 $H_k = 1$이라 하자. $P(T_4 = 4)$를 구하고, $T_4 = 4$일 때 $S_4$의 값과 $S_4 = 4$일 때 $T_4$의 값을 구하여라.
:::

:::solution
**1.** $Y_k = \varepsilon$인 것은 $H_k = 1$이고 $X_k = \varepsilon$이거나, $H_k = -1$이고 $X_k = -\varepsilon$일 때이다. $A \cap \{H_k = 1\}$과 $A \cap \{H_k = -1\}$은 $\mathcal{F}_{k-1}$의 원소이므로 $\sigma(X_k)$와의 독립에 의해
$$
\begin{aligned}
&P(A \cap \{Y_k = \varepsilon\}) \\
&\quad = \tfrac12 P(A \cap \{H_k = 1\}) \\
&\qquad + \tfrac12 P(A \cap \{H_k = -1\}) \\
&\quad = \tfrac12 P(A)
\end{aligned}
$$
이다.

**2.** $\varepsilon_1, \dots, \varepsilon_n \in \{-1, 1\}$이라 하자. $Y_1, \dots, Y_{n-1}$은 $\mathcal{F}_{n-1}$-가측이므로 1에 $A = \{Y_1 = \varepsilon_1, \dots, Y_{n-1} = \varepsilon_{n-1}\}$을 넣을 수 있다. $n$에 관한 귀납법으로
$$
P(Y_1 = \varepsilon_1, \dots, Y_n = \varepsilon_n) = 2^{-n}
$$
을 얻는다($n = 1$이면 $A = \Omega$이다). $n$ 이하의 번호 가운데 $r$개를 골랐을 때, 나머지 번호의 값에 대하여 더하면 고른 번호에서 모두 $Y_k = 1$일 확률은 $2^{-r}$이다. $\sigma(Y_k)$는 사건 $\{Y_k = 1\}$이 생성한 σ-대수이므로, [[independence-of-sigma-algebras|σ-대수의 독립]]의 (4)에 의해 $(Y_k)$는 독립이다.

모든 $H_k$가 $1$인 경우에 같은 말을 쓰면 $(X_1, \dots, X_n)$도 모든 부호의 열을 확률 $2^{-n}$씩으로 갖는다. $T_n$과 $S_n$은 두 열에 같은 덧셈을 한 것이므로 분포가 같다.

**3.** $S_{k-1}$은 $\mathcal{F}_{k-1}$-가측이므로 $(H_k)$는 예측가능하다. 2에 의해 $P(T_4 = 4) = P(S_4 = 4) = 1/16$이다.

$T_4 = 4$이면 $k \le 4$인 모든 $k$에서 $H_kX_k = 1$, 곧 $X_k = H_k$이다. $H_1 = 1$에서 시작하면
$$
\begin{aligned}
&X_1 = 1,\ S_1 = 1,\ H_2 = -1, \\
&X_2 = -1,\ S_2 = 0,\ H_3 = 1, \\
&X_3 = 1,\ S_3 = 1,\ H_4 = -1, \\
&X_4 = -1,\ S_4 = 0
\end{aligned}
$$
으로 정해진다. $S_4 = 4$이면 모든 $X_k = 1$이고 $S_1, S_2, S_3 > 0$이므로 $H_1 = 1$, $H_2 = H_3 = H_4 = -1$이고 $T_4 = 1 - 3 = -2$이다. $T_4$와 $S_4$는 분포가 같지만, 한쪽이 가장 클 때 다른 쪽은 그렇지 않다.
:::

:::exercise[세제곱으로 재는 빠져나가는 데 걸리는 시간]
$(\mathcal{F}_n)_{n \ge 0}$이 여과이고, 모든 $k \ge 1$에서 $X_k$가 $\mathcal{F}_k$-가측이고 값이 $1$이나 $-1$이며 그 확률이 $1/2$씩이고 $\sigma(X_k)$와 $\mathcal{F}_{k-1}$이 독립이라 하자. $S_0 = 0$, $S_n = X_1 + \dots + X_n$이고, $S_n$이 $2$나 $-1$이 되는 첫 시각(없으면 $\infty$)을 $\tau$라 하자.

1. $(S_n^3 - 3nS_n)$이 마팅게일임을 보여라.
2. 모든 $j \ge 0$에서 $P(\tau > 2j) \le (3/4)^j$임을 보이고, $\mathbb{E}(\tau) < \infty$임을 보여라.
3. $P(S_\tau = 2)$와 $\mathbb{E}(\tau)$를 구하여라.
4. $\mathbb{E}(\tau;\,S_\tau = 2)$와 $\mathbb{E}(\tau;\,S_\tau = -1)$을 구하여라. $2$로 빠져나간 경우와 $-1$로 빠져나간 경우의 $\tau$의 평균은 각각 얼마인가?
:::

:::solution
**1.** $C_n = S_n^3 - 3nS_n$은 유계이고 $\mathcal{F}_n$-가측이다. $X = X_{n+1}$로 쓰면 $X^2 = 1$, $X^3 = X$이므로
$$
\begin{aligned}
&C_{n+1} - C_n \\
&\quad = 3S_n^2X + 3S_n + X \\
&\qquad - 3(n+1)(S_n + X) + 3nS_n \\
&\quad = (3S_n^2 - 3n - 2)\,X
\end{aligned}
$$
이다. $A \in \mathcal{F}_n$이면 $(3S_n^2 - 3n - 2)\chi_A$는 유계이고 $\mathcal{F}_n$-가측이므로 $X$와 독립이다. [[expectation-of-independent-products|확률공간에서 독립과 곱의 기댓값]]의 (2)에 의해 $\mathbb{E}(C_{n+1} - C_n;\,A)$는 $\mathbb{E}(X) = 0$을 인수로 갖는 곱이어서 $0$이다.

**2.** $n < \tau$이면 $S_n$은 $0$이나 $1$이다. 그 값에서 $1$이 두 번 잇달아 나오면 그 두 걸음 안에 $2$를 지난다. 그러므로 $i \ge 1$에서 $B_i = \{X_{2i-1} = X_{2i} = 1\}$로 두면
$$
\begin{aligned}
&\{\tau > 2i\} \\
&\quad \subseteq \{\tau > 2i - 2\} \cap (\Omega - B_i)
\end{aligned}
$$
이다. $A = \{\tau > 2i - 2\} \in \mathcal{F}_{2i-2}$이고, 독립에 의해 $P(A \cap B_i) = \tfrac12 P(A \cap \{X_{2i-1} = 1\}) = \tfrac14 P(A)$이다. 따라서 $P(\tau > 2i) \le \tfrac34 P(\tau > 2i - 2)$이고, $j$에 관한 귀납법으로 부등식을 얻는다.

$P(\tau > n)$은 $n$이 커질 때 늘지 않으므로 $\sum_{n=0}^{\infty} P(\tau > n) \le 2\sum_{j=0}^{\infty} (3/4)^j = 8$이다. 특히 $P(\tau = \infty) = 0$이다. $\tau < \infty$이면 $\tau = \sum_{n=0}^{\infty} \chi_{\{\tau > n\}}$이므로 [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (1)에 의해 $\mathbb{E}(\tau) \le 8$이다($\tau = \infty$인 점에서는 $\tau$를 $0$으로 바꾸어 읽는다).

**3.** 두 마팅게일 $(S_n)$과 $(S_n^2 - n)$을 쓴다. 뒤의 것은 [[doob-decomposition|두브 분해와 예측가능한 이차변동]]의 (5)의 (iii)과 (i)에 의해 마팅게일이다. $m = \min\{\tau, n\}$으로 쓰면 $|S_m| \le 2$이고 거의 확실히
$$
\begin{aligned}
&|S_m^2 - m| \le 4 + \tau, \\
&|S_m^3 - 3mS_m| \le 8 + 6\tau
\end{aligned}
$$
이다. 오른쪽이 적분가능하므로 세 마팅게일 모두에 [[optional-sampling-theorem|임의 표본 정리]]의 (6)을 쓸 수 있다. $q = P(S_\tau = 2)$라 하면 첫째에서 $2q - (1 - q) = 0$이므로 $q = 1/3$이다. 둘째에서
$$
\mathbb{E}(\tau) = \mathbb{E}(S_\tau^2) = \frac{4}{3} + \frac{2}{3} = 2
$$
이다.

**4.** $u = \mathbb{E}(\tau;\,S_\tau = 2)$, $v = \mathbb{E}(\tau;\,S_\tau = -1)$이라 하면 $u + v = 2$이다. $(C_n)$에서
$$
\begin{aligned}
&3\,\mathbb{E}(\tau S_\tau) = \mathbb{E}(S_\tau^3) \\
&\quad = \frac{8}{3} - \frac{2}{3} = 2
\end{aligned}
$$
이고 $\mathbb{E}(\tau S_\tau) = 2u - v$이므로 $2u - v = 2/3$이다. 두 식을 풀면 $u = 8/9$, $v = 10/9$이다.

경우마다의 평균은 $u/(1/3) = 8/3$과 $v/(2/3) = 5/3$이다. 먼 쪽으로 빠져나간 경우에 시간이 더 걸린다.
:::

:::exercise[유계인 하방 마팅게일의 미리 짐작한 몫]
$K$가 양의 실수이고 $(X_n)_{n \ge 0}$이 하방 마팅게일이며 모든 점과 모든 $n$에서 $0 \le X_n \le K$라 하자. $(D_k)$, $(A_n)$, $(M_n)$은 $(X_n)$의 두브 분해에서의 것이다.

1. 모든 $k \ge 1$에서 거의 확실히 $0 \le D_k \le K$이고, 모든 $n$에서 $\mathbb{E}(A_n) \le K$임을 보여라.
2. $1 \le k \le n$이면 $\mathbb{E}(D_k(A_n - A_{k-1})) \le K\,\mathbb{E}(D_k)$임을 보여라.
3. 모든 $n$에서 $\mathbb{E}(A_n^2) \le 2K^2$임을 보여라.
4. $0 < p < 1$이라 하고 $\Omega = \mathbb{N}$, $P(\{j\}) = p(1 - p)^{j-1}$이라 하자. $\mathcal{F}_n$은 $\{1\}, \dots, \{n\}$이 생성한 σ-대수이고, $j \le n$이면 $X_n(j) = 1$, $j > n$이면 $X_n(j) = 0$이라 하자. 두브 분해를 구하고, 3의 상수 $2$를 더 작은 수로 바꿀 수 없음을 보여라.
:::

:::solution
**1.** $(X_n)$이 하방 마팅게일이므로 [[doob-decomposition|두브 분해와 예측가능한 이차변동]]의 (3)에 의해 거의 확실히 $D_k = A_k - A_{k-1} \ge 0$이다. $X_k - X_{k-1} \le K$이므로 [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (2)에 의해 거의 확실히 $D_k \le K$이다. 또 $(M_n)$은 마팅게일이고 $M_0 = X_0$이므로
$$
\mathbb{E}(A_n) = \mathbb{E}(X_n) - \mathbb{E}(X_0) \le K
$$
이다.

**2.** $A_n - A_{k-1} = (X_n - X_{k-1}) - (M_n - M_{k-1})$이다. $D_k$는 $\mathcal{F}_{k-1}$-가측이고 거의 확실히 유계이므로 $D_kM_n$은 적분가능하다. $M_{k-1}$은 $M_n$의 $\mathcal{F}_{k-1}$-판이므로 조건부 기댓값의 성질의 (4)에 의해 $\mathbb{E}(D_kM_n) = \mathbb{E}(D_kM_{k-1})$이다. 따라서
$$
\begin{aligned}
&\mathbb{E}(D_k(A_n - A_{k-1})) \\
&\quad = \mathbb{E}(D_k(X_n - X_{k-1})) \\
&\quad \le K\,\mathbb{E}(D_k)
\end{aligned}
$$
이다. 부등호는 $X_n - X_{k-1} \le K$이고 거의 확실히 $D_k \ge 0$이기 때문이다.

**3.** $A_n - A_{k-1} = D_k + \dots + D_n$이므로 제곱을 풀면
$$
\begin{aligned}
&A_n^2 + \sum_{k=1}^{n} D_k^2 \\
&\quad = 2\sum_{k=1}^{n} D_k(A_n - A_{k-1})
\end{aligned}
$$
이다. 2와 1에 의해
$$
\begin{aligned}
\mathbb{E}(A_n^2) &\le 2K\sum_{k=1}^{n} \mathbb{E}(D_k) \\
&= 2K\,\mathbb{E}(A_n) \le 2K^2
\end{aligned}
$$
이다.

**4.** $X_k - X_{k-1} = \chi_{\{k\}}$이다. $\mathcal{F}_{k-1}$의 원소 $A$는 $\{k, k+1, \dots\}$를 포함하거나 그것과 만나지 않는다. 포함하면 $P(A \cap \{k\}) = P(\{k\})$이고, $P(\{j : j \ge k\}) = (1-p)^{k-1}$이므로 $P(\{k\}) = p\,P(\{j : j \ge k\})$이다. 만나지 않으면 두 쪽이 $0$이다. 그러므로 $j \ge k$이면 $D_k(j) = p$, 아니면 $0$인 $D_k$를 쓸 수 있고
$$
A_n(j) = p\min\{j, n\}
$$
이다. 늘어나는 지시함수의 열이므로 $(X_n)$은 $K = 1$인 경우의 가정을 만족한다.

$n$을 크게 하면 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해 $\mathbb{E}(A_n^2)$은 $p^2\sum_{j=1}^{\infty} j^2P(\{j\})$로 수렴한다. $j^2 = \sum_{i=1}^{j} (2i - 1)$이므로 $r = 1 - p$로 쓰면
$$
\begin{aligned}
&\sum_{j=1}^{\infty} j^2P(\{j\}) \\
&\quad = \sum_{i=1}^{\infty} (2i - 1)r^{i-1} \\
&\quad = \frac{2}{p^2} - \frac{1}{p} = \frac{2 - p}{p^2}
\end{aligned}
$$
이다. $\sum_{i=1}^{\infty} ir^{i-1} = 1/(1-r)^2$을 썼다. 따라서 $\mathbb{E}(A_n^2)$의 극한은 $2 - p$이다. $2$보다 작은 상수 $c$가 주어지면 $2 - p > c$인 $p$를 잡아 큰 $n$에서 $\mathbb{E}(A_n^2) > c$가 되게 할 수 있다.
:::

:::exercise[한쪽으로만 잰 최댓값의 부등식]
$(M_n)$이 마팅게일이고 모든 $M_n \in \mathcal{L}^2(P)$이며 $M_0 = 0$이라 하자. $\lambda$가 양의 실수이고 $v = \mathbb{E}(M_n^2)$이라 하자.

1. $c \ge 0$이면
   $$
   \begin{aligned}
   &P\Bigl(\max_{0 \le k \le n} M_k \ge \lambda\Bigr) \\
   &\quad \le \frac{v + c^2}{(\lambda + c)^2}
   \end{aligned}
   $$
   임을 보여라.
2. 다음을 보이고, [[optional-sampling-theorem|임의 표본 정리]]의 (5)의 (ii)에서 바로 얻는 상계와 견주어라.
   $$
   \begin{aligned}
   &P\Bigl(\max_{0 \le k \le n} M_k \ge \lambda\Bigr) \\
   &\quad \le \frac{v}{v + \lambda^2}
   \end{aligned}
   $$
3. 양의 실수 $v$와 $\lambda$마다 $n = 1$에서 2의 등호가 성립하는 마팅게일을 하나 들어라.
:::

:::solution
**1.** $f(x) = (x + c)^2$은 볼록함수이고 $f(M_k)$는 적분가능하다. [[filtration-and-martingale|여과와 마팅게일]]의 (2)에 의해 $((M_k + c)^2)_{k \ge 0}$은 하방 마팅게일이다. $M_k \ge \lambda$이면 $M_k + c \ge \lambda + c > 0$이므로 $(M_k + c)^2 \ge (\lambda + c)^2$이다. 임의 표본 정리의 (5)의 (i)에 의해
$$
\begin{aligned}
&(\lambda + c)^2\,P\Bigl(\max_{0 \le k \le n} M_k \ge \lambda\Bigr) \\
&\quad \le \mathbb{E}((M_n + c)^2) = v + c^2
\end{aligned}
$$
이다. 마지막 등호는 $\mathbb{E}(M_n) = \mathbb{E}(M_0) = 0$이기 때문이다.

**2.** $c = v/\lambda$를 넣으면
$$
\begin{aligned}
&\frac{v + v^2/\lambda^2}{(\lambda + v/\lambda)^2} \\
&\quad = \frac{v(\lambda^2 + v)}{(\lambda^2 + v)^2} = \frac{v}{v + \lambda^2}
\end{aligned}
$$
이다. 임의 표본 정리의 (5)의 (ii)에서 $p = 2$로 두면 절댓값의 최댓값이 $\lambda$ 이상일 확률을 $v/\lambda^2$로 막는다. $v > 0$이면 새 상계가 더 작고 늘 $1$보다 작다. 그 대신 한쪽 방향만 잰다.

**3.** $p = v/(v + \lambda^2)$라 하고, 확률 $p$로 $\lambda$, 확률 $1 - p$로 $-v/\lambda$인 확률변수 $X$를 두 점으로 된 확률공간에 정한다. $1 - p = \lambda^2/(v + \lambda^2)$이므로
$$
\begin{aligned}
&\mathbb{E}(X) = \frac{v\lambda - \lambda v}{v + \lambda^2} = 0, \\
&\mathbb{E}(X^2) = \frac{v\lambda^2 + v^2}{v + \lambda^2} = v
\end{aligned}
$$
이다. $\mathcal{F}_0 = \{\emptyset, \Omega\}$, $n \ge 1$이면 $\mathcal{F}_n = \sigma(X)$로 두고 $M_0 = 0$, $n \ge 1$이면 $M_n = X$라 하면 마팅게일이다. $\max\{M_0, M_1\} \ge \lambda$인 것은 정확히 $X = \lambda$일 때이고 그 확률은 $p$이다.
:::

:::exercise[가장 높을 때 그만두려는 사람]
$(M_n)$이 마팅게일이고 $M_0 = 0$이며 $N$이 자연수라 하자. $0 \le k \le N$인 $k$ 가운데 $M_k$가 가장 큰 첫 번호를 $\sigma$라 하고, $M_\sigma(\omega) = M_{\sigma(\omega)}(\omega)$라 하자.

1. $N = 3$이고 $M_n$이 $1$과 $-1$을 확률 $1/2$씩으로 갖는 독립인 세 확률변수를 $M_0 = 0$에서부터 차례로 더한 것일 때($n \ge 3$이면 $M_n = M_3$) $\mathbb{E}(M_\sigma)$와 $P(\sigma = 0)$을 구하여라. 여과는 세 확률변수를 차례로 본 정보로 정한 것이다.
2. 1의 $\sigma$가 멈춤 시각이 아님을 정의에서 바로 보여라.
3. 일반적인 $(M_n)$과 $N$에서, $\mathbb{E}(M_\sigma) = 0$인 것은 정확히 $k \le N$인 모든 $k$에서 거의 확실히 $M_k = 0$일 때임을 보여라.
4. $\sigma$가 멈춤 시각이면 $k \le N$인 모든 $k$에서 거의 확실히 $M_k = 0$임을 보여라.
:::

:::solution
**1.** 부호의 여덟 가지 열의 확률은 $1/8$씩이다. $+$와 $-$로 적으면 지나온 값의 최댓값은 다음과 같다.
$$
\begin{aligned}
&{+}{+}{+} : 3, \quad {+}{+}{-} : 2, \\
&{+}{-}{+} : 1, \quad {+}{-}{-} : 1, \\
&{-}{+}{+} : 1, \quad {-}{+}{-} : 0, \\
&{-}{-}{+} : 0, \quad {-}{-}{-} : 0
\end{aligned}
$$
합은 $8$이므로 $\mathbb{E}(M_\sigma) = 1$이다. $\sigma = 0$인 것은 최댓값이 $0$인 세 경우이므로 $P(\sigma = 0) = 3/8$이다.

**2.** 아무것도 보지 않은 시각의 σ-대수는 $\mathcal{F}_0 = \{\emptyset, \Omega\}$이고 그 원소의 확률은 $0$이나 $1$이다. $P(\sigma = 0) = 3/8$이므로 $\{\sigma = 0\} \notin \mathcal{F}_0$이다.

**3.** $M_\sigma = \max_{0 \le k \le N} M_k$이고, $|M_\sigma| \le |M_0| + \dots + |M_N|$이므로 적분가능하다. $k \le N$인 모든 $k$에서 거의 확실히 $M_k = 0$이면 거의 확실히 $M_\sigma = 0$이고 기댓값은 $0$이다.

거꾸로 $\mathbb{E}(M_\sigma) = 0$이라 하자. $M_\sigma \ge M_0 = 0$이므로 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)에 의해 거의 확실히 $M_\sigma = 0$이다. 따라서 $k \le N$이면 거의 확실히 $-M_k \ge 0$이다. 그런데 $\mathbb{E}(-M_k) = -\mathbb{E}(M_0) = 0$이므로 같은 진술을 $(-M_k)^{+}$에 쓰면 거의 확실히 $M_k = 0$이다.

**4.** 모든 점에서 $\sigma \le N$이므로 $\sigma$가 멈춤 시각이면 [[optional-sampling-theorem|임의 표본 정리]]의 (2)의 (i)에 의해 $\mathbb{E}(M_\sigma) = \mathbb{E}(M_0) = 0$이다. 3에 의해 결론을 얻는다. 움직이는 마팅게일에서는 가장 높은 때를 그 자리에서 알아보는 규칙이 없다.
:::
