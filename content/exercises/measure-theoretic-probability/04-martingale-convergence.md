---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[드문 사건 위의 큰 값]
$(E_n)_{n \ge 1}$이 사건열이고 $P(E_n)$이 $0$으로 수렴하며, $(a_n)$이 $0$ 이상인 실수의 열이라 하자. $X_n = a_n\chi_{E_n}$으로 둔다.

1. $(X_n)$이 고르게 적분가능한 것은 정확히 $a_nP(E_n)$이 $0$으로 수렴할 때임을 보여라.
2. $P(E_n) = 1/n^2$이고 $s$가 실수이며 $a_n = n^s$일 때, $(X_n)$이 고르게 적분가능한 $s$를 모두 구하여라.
3. $P(E_n) = 4^{-n}$이고 $a_n = 4^n/n$이면 $(X_n)$은 고르게 적분가능하지만, 어떤 $p > 1$에서도 $(\mathbb{E}(X_n^p))$은 유계가 아님을 보여라.
4. $P(E_n)$이 $0$으로 수렴한다는 가정을 빼면 1의 두 조건 가운데 어느 쪽에서 다른 쪽이 나오지 않게 되는가?
:::

:::solution
**1.** $\varepsilon > 0$이면 $P(|X_n| > \varepsilon) \le P(E_n)$이므로 $(X_n)$은 $0$으로 확률수렴한다. $X_n \ge 0$이고 $0$은 적분가능하므로 [[uniform-integrability|고르게 적분가능한 확률변수와 비탈리의 정리]]의 (4)의 (i)과 (ii)에 의해, $(X_n)$이 고르게 적분가능한 것은 정확히 $\mathbb{E}(X_n) = a_nP(E_n)$이 $0$으로 수렴할 때이다.

**2.** $a_nP(E_n) = n^{s-2}$은 $s < 2$이면 $0$으로 수렴하고, $s \ge 2$이면 $1$ 이상이다. 그러므로 $s < 2$인 모든 $s$이다.

**3.** $a_nP(E_n) = 1/n$은 $0$으로 수렴하므로 1에 의해 고르게 적분가능하다. $p > 1$이면
$$
\mathbb{E}(X_n^p) = \frac{4^{np}}{n^p} \cdot 4^{-n} = \frac{4^{(p-1)n}}{n^p}
$$
이고, 이것은 한없이 커진다.

**4.** $a_nP(E_n) = \mathbb{E}(|X_n|)$이 $0$으로 수렴하면 $(X_n)$은 $0$으로 L¹ 수렴하고, L¹ 수렴하면 확률수렴하므로([[probability-space|확률공간과 확률변수]]의 (4)의 (v)) 같은 정리에 의해 고르게 적분가능하다. 이 방향은 그대로 성립한다. 반대 방향은 깨진다. 모든 $n$에서 $E_n = \Omega$, $a_n = 1$이면 $(X_n)$은 상수함수 $1$ 하나로 된 열이어서 고르게 적분가능하지만 $a_nP(E_n) = 1$이다.
:::

:::exercise[일차보다 빨리 커지는 함수로 막기]
$\varphi : [0, \infty) \to [0, \infty)$가 단조증가이고, $t$가 커질 때 $\varphi(t)/t$가 한없이 커진다고 하자. 곧 모든 실수 $L$에 대하여 $K > 0$이 있어 $t > K$이면 $\varphi(t) \ge Lt$이다.

1. $(X_n)$이 확률변수열이고 실수 $C$가 있어 모든 $n$에서 $\mathbb{E}(\varphi(|X_n|)) \le C$이면, 모든 $X_n$이 적분가능하고 $(X_n)$이 고르게 적분가능함을 보여라.
2. $n$마다 $f_n$이 값이 $0$ 이상이고 $\mathbb{E}(f_n) = 1$인 확률변수이고, 사건 $A$에서 $Q_n(A) = \mathbb{E}(f_n; A)$라 하자. $t \ge 1$이면 $\varphi(t) = t\ln t$, $0 \le t < 1$이면 $\varphi(t) = 0$이라 하고, $(\mathbb{E}(\varphi(f_n)))$이 유계라 하자. 모든 $\varepsilon > 0$에 대하여 $\delta > 0$이 있어, $P(A) < \delta$인 모든 사건 $A$와 모든 $n$에서 $Q_n(A) \le \varepsilon$임을 보여라.
3. $\varphi(t)/t$가 한없이 커진다는 가정을 $\varphi(t) \ge t$로 바꾸면 1이 성립하지 않음을 보여라.
:::

:::solution
**1.** $\varphi$는 단조증가이므로 $\{t : \varphi(t) \le c\}$는 공집합이거나 $0$에서 시작하는 구간이고, $\varphi(|X_n|)$은 확률변수이다. $C$를 키워 $C > 0$이라 해도 된다.

$L = 1$에 대한 $K$를 $K_1$이라 하면 모든 $t \ge 0$에서 $t \le K_1 + \varphi(t)$이므로 $\mathbb{E}(|X_n|) \le K_1 + C$이고 $X_n$은 적분가능하다.

$\varepsilon > 0$이라 하자. $L = C/\varepsilon$에 대한 $K$를 잡으면 $|X_n| > K$인 점에서 $|X_n| \le (\varepsilon/C)\,\varphi(|X_n|)$이다. 따라서 모든 $n$에서
$$
\begin{aligned}
&\mathbb{E}(|X_n|;\,|X_n| > K) \\
&\quad \le \frac{\varepsilon}{C}\,\mathbb{E}(\varphi(|X_n|)) \le \varepsilon
\end{aligned}
$$
이다. $K$는 $n$에 달려 있지 않으므로 $(X_n)$은 고르게 적분가능하다.

**2.** $\varphi$는 단조증가이고 $t > 1$이면 $\varphi(t)/t = \ln t$가 한없이 커진다. 1에 의해 $(f_n)$은 고르게 적분가능하다. [[uniform-integrability|고르게 적분가능한 확률변수와 비탈리의 정리]]의 (1)의 (b)가 구하는 결론이다.

**3.** $\varphi(t) = t$로 둔다. $\Omega = \mathbb{N}$, $P(\{j\}) = 2^{-j}$에서 $X_n = 2^n\chi_{\{n\}}$이라 하면 $\mathbb{E}(\varphi(X_n)) = 1$이다. $K$가 무엇이든 $2^n > K$인 $n$에서 $\mathbb{E}(X_n;\,X_n > K) = 1$이므로 고르게 적분가능하지 않다.
:::

:::exercise[정수만 걸 수 있는 공평한 내기]
$(M_n)$이 여과 $(\mathcal{F}_n)_{n \ge 0}$에 대한 마팅게일이고, 모든 $M_n$의 값이 정수라 하자.

1. 실수 $C$가 있어 모든 $n$에서 $\mathbb{E}(|M_n|) \le C$이면, 거의 확실히 $(M_n(\omega))$는 어떤 번호부터 변하지 않음을 보여라.
2. $c$가 자연수이고 $M_0 = c$이며 모든 $M_n \ge 0$이라 하자. 모든 $n$에서 거의 확실히, $M_n > 0$이면 $M_{n+1} \ne M_n$이라고 하자. 거의 확실히 $M_n = 0$인 $n$이 있음을 보이고, $(M_n)$이 고르게 적분가능하지 않음을 보여라.
3. $a$가 $c$보다 큰 자연수이고, $M_0 = c$이며 모든 $n$에서 $0 \le M_n \le a$라 하자. 모든 $n$에서 거의 확실히, $0 < M_n < a$이면 $M_{n+1} \ne M_n$이라고 하자. 판돈을 어떻게 정했는지와 상관없이 $M_n = a$인 $n$이 있을 확률이 $c/a$임을 보여라.
:::

:::solution
**1.** [[almost-sure-martingale-convergence|마팅게일의 거의 확실한 수렴]]의 (2)에 의해 $(M_n)$은 거의 확실히 실수로 수렴한다. 수렴하는 정수의 열에서는 어떤 번호부터 이웃한 두 항의 차의 절댓값이 $1$보다 작고, 그 차는 정수이므로 $0$이다.

**2.** $\mathbb{E}(|M_n|) = \mathbb{E}(M_n) = c$이므로 1을 쓸 수 있다. 가정이 깨지는 사건을 모든 $n$에 대하여 모아도 확률은 $0$이다. 그 밖의 거의 모든 점에서 열은 어떤 번호부터 한 값 $z$이고, $z > 0$이면 그 뒤로도 값이 바뀌어야 하므로 $z = 0$이다. 그러므로 거의 확실히 $M_n = 0$인 $n$이 있고 $M_\infty = 0$이다.

고르게 적분가능하면 [[uniformly-integrable-martingales|고르게 적분가능한 마팅게일]]의 (1)에 의해 $(M_n)$이 $M_\infty$로 L¹ 수렴하여 $\mathbb{E}(M_\infty) = c$여야 한다. 그러나 $\mathbb{E}(M_\infty) = 0 < c$이다.

**3.** 2와 같이 거의 확실히 어떤 번호부터 한 값 $z$이고, $0 < z < a$일 수 없으므로 $z$는 $0$이거나 $a$이다. 곧 거의 확실히 $M_\infty \in \{0, a\}$이다. $(M_n)$은 유계이므로 [[uniform-integrability|고르게 적분가능한 확률변수와 비탈리의 정리]]의 (2)의 (i)에 의해 고르게 적분가능하고, $(M_n)$이 $M_\infty$로 L¹ 수렴하므로 $\mathbb{E}(M_\infty) = c$이다. 따라서 $P(M_\infty = a) = c/a$이다.

$M_\infty = a$인 거의 모든 점에서는 $M_n = a$인 $n$이 있다. 거꾸로 $n$을 고정하고 $B = \{M_n = a\}$라 하면 $B \in \mathcal{F}_n$이고, $M_n$은 $M_\infty$의 $\mathcal{F}_n$-판이므로 $\mathbb{E}(a - M_\infty;\,B) = \mathbb{E}(a - M_n;\,B) = 0$이다. 거의 확실히 $a - M_\infty \ge 0$이므로 $B$의 거의 모든 점에서 $M_\infty = a$이다. $n$에 대하여 모으면, $M_n = a$인 $n$이 있다는 사건과 $\{M_\infty = a\}$는 확률이 $0$인 차이만 있다.
:::

:::exercise[사라지거나 한없이 커지거나]
$(X_n)_{n \ge 0}$이 여과 $(\mathcal{F}_n)_{n \ge 0}$에 적응된 열이고 모든 $X_n \ge 0$이라 하자. $D$를 $X_n(\omega) = 0$인 $n$이 있는 $\omega$ 전체라 하고, 모든 $n$에서 $Y_n$이 $\chi_D$의 $\mathcal{F}_n$-판인 확률변수열 $(Y_n)$이 주어졌다고 하자.

1. 자연수 $x$마다 양의 실수 $\delta_x$가 주어져 있고, 모든 $n$과 $x$에서 거의 확실히, $X_n \le x$이면 $Y_n \ge \delta_x$라고 하자. 거의 확실히, $\omega \in D$이거나 $X_n(\omega)$가 한없이 커짐을 보여라.
2. 모든 $n$과 $x$, 그리고 $A \subseteq \{X_n \le x\}$인 모든 $A \in \mathcal{F}_n$에서 $P(A \cap \{X_{n+1} = 0\}) \ge \delta_xP(A)$이면 1의 가정이 성립함을 보여라.
3. 1의 가정에서 $\delta_x$가 양수라는 것을 $0$ 이상이라는 것으로 바꾸면 결론이 성립하지 않을 수 있음을 보여라.
:::

:::solution
**1.** $D = \bigcup_{n=0}^{\infty} \{X_n = 0\} \in \mathcal{F}_\infty$이다. [[levy-upward-theorem|레비의 상향 정리]]의 (2)에 의해 거의 확실히 $Y_n$은 $D$ 밖의 점에서 $0$으로 수렴한다. 가산 개의 쌍 $(n, x)$에 대한 가정이 깨지는 사건을 모아도 확률은 $0$이다. 이 두 예외를 뺀 점 $\omega \notin D$를 보자.

$X_n(\omega)$가 한없이 커지지 않는다면 자연수 $x$가 있어 끝없이 많은 $n$에서 $X_n(\omega) \le x$이다. 그런 $n$에서 $Y_n(\omega) \ge \delta_x > 0$이므로 $Y_n(\omega)$가 $0$으로 수렴할 수 없다. 모순이다.

**2.** $n$과 $x$를 잡고 $A = \{X_n \le x\} \cap \{Y_n < \delta_x\}$라 하면 $A \in \mathcal{F}_n$이다. $\{X_{n+1} = 0\} \subseteq D$이므로
$$
\begin{aligned}
&\mathbb{E}(Y_n; A) = P(A \cap D) \\
&\quad \ge P(A \cap \{X_{n+1} = 0\}) \\
&\quad \ge \delta_xP(A)
\end{aligned}
$$
이고 $\mathbb{E}(\delta_x - Y_n;\,A) \le 0$이다. $A$ 위에서 $\delta_x - Y_n > 0$이므로 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)에 의해 $P(A) = 0$이다.

**3.** 모든 $n$에서 $X_n = 1$이면 $D = \emptyset$이고 $Y_n = 0$을 쓸 수 있다. 모든 $x$에서 $\delta_x = 0$으로 두면 바꾼 가정이 성립하지만, 어느 점도 $D$에 들지 않고 $X_n$은 커지지 않는다.
:::

:::exercise[어림한 확률로 눌러 더하기]
$(\mathcal{F}_n)_{n \ge 0}$이 여과이고, 모든 $k \ge 1$에서 $A_k \in \mathcal{F}_k$이고 $p_k$가 $\chi_{A_k}$의 $\mathcal{F}_{k-1}$-판이며 모든 점에서 $0 \le p_k \le 1$이라 하자. $R_0 = 0$, $R_n = p_1 + \dots + p_n$이고
$$
M_n = \sum_{k=1}^{n} \frac{\chi_{A_k} - p_k}{1 + R_k}
$$
라 하자.

1. $(M_n)$이 마팅게일이고, $p_k(1 - p_k)$가 $(\chi_{A_k} - p_k)^2$의 $\mathcal{F}_{k-1}$-판임을 보여라.
2. 모든 $n$에서 $\mathbb{E}(M_n^2) \le 1$임을 보이고, $(M_n)$이 거의 확실히, 그리고 L² 수렴함을 보여라.
3. $(A_k)$가 독립이고 모든 $P(A_k) = 1/2$이며 $\mathcal{F}_0 = \{\emptyset, \Omega\}$, $\mathcal{F}_n = \sigma(\{A_1, \dots, A_n\})$인 경우가 주어졌다고 하자. 상수함수 $p_k = 1/2$을 쓸 수 있음을 보이고, $\mathbb{E}(M_\infty^2) = \sum_{j=3}^{\infty} 1/j^2 < 1/2$임을 보여라.
:::

:::solution
**1.** $Z_k = \chi_{A_k} - p_k$, $H_k = 1/(1 + R_k)$로 두자. $S_n = Z_1 + \dots + Z_n$($S_0 = 0$)은 유계이고 $\mathcal{F}_n$-가측이며, $B \in \mathcal{F}_{k-1}$이면 $\mathbb{E}(Z_k; B) = 0$이므로 마팅게일이다. $R_k$는 $\mathcal{F}_{k-1}$-가측이므로 $(H_k)$는 예측가능하고 $0 < H_k \le 1$이다. $M_n = (H \cdot S)_n$이므로 [[martingale-transform|마팅게일 변환]]의 (2)의 (i)과 (iii)에 의해 $(M_n)$은 마팅게일이다.

$Z_k^2 = \chi_{A_k} - 2p_k\chi_{A_k} + p_k^2$이다. $B \in \mathcal{F}_{k-1}$이면 $p_k\chi_B$는 유계이고 $\mathcal{F}_{k-1}$-가측이므로 [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (4)에 의해 $\mathbb{E}(p_k\chi_{A_k};\,B) = \mathbb{E}(p_k^2;\,B)$이다. 따라서
$$
\begin{aligned}
&\mathbb{E}(Z_k^2; B) \\
&\quad = \mathbb{E}(p_k - 2p_k^2 + p_k^2;\,B) \\
&\quad = \mathbb{E}(p_k(1 - p_k);\,B)
\end{aligned}
$$
이다.

**2.** [[doob-decomposition|두브 분해와 예측가능한 이차변동]]의 (5)의 (ii)에 의해
$$
\mathbb{E}(M_n^2) = \mathbb{E}\Bigl(\sum_{k=1}^{n} \frac{p_k(1 - p_k)}{(1 + R_k)^2}\Bigr)
$$
이다. $R_{k-1} \le R_k$이고 $p_k = R_k - R_{k-1}$이므로 모든 점에서
$$
\begin{aligned}
&\frac{p_k(1 - p_k)}{(1 + R_k)^2} \\
&\quad \le \frac{R_k - R_{k-1}}{(1 + R_{k-1})(1 + R_k)} \\
&\quad = \frac{1}{1 + R_{k-1}} - \frac{1}{1 + R_k}
\end{aligned}
$$
이다. $k$에 대하여 더하면 $1 - 1/(1 + R_n) \le 1$이므로 $\mathbb{E}(M_n^2) \le 1$이다. [[almost-sure-martingale-convergence|마팅게일의 거의 확실한 수렴]]의 (4)에 의해 거의 확실히, 그리고 L² 수렴한다. $(R_n)$이 유계인지는 묻지 않았다.

**3.** [[independence-of-sigma-algebras|σ-대수의 독립]]의 (5)에 의해 $\sigma(\{A_k\})$와 $\mathcal{F}_{k-1}$은 독립이므로 [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (6)의 (i)에 의해 상수 $P(A_k) = 1/2$이 판이다. 이때 $R_k = k/2$이고
$$
\begin{aligned}
&\mathbb{E}(M_n^2) = \sum_{k=1}^{n} \frac{1/4}{(1 + k/2)^2} \\
&\quad = \sum_{k=1}^{n} \frac{1}{(k + 2)^2}
\end{aligned}
$$
이다. L² 수렴하므로 $\mathbb{E}(M_n^2)$은 $\mathbb{E}(M_\infty^2)$으로 수렴하고, $\mathbb{E}(M_\infty^2) = \sum_{j=3}^{\infty} 1/j^2$이다. $1/j^2 < 1/(j-1) - 1/j$이므로 이 합은 $1/2$보다 작다.
:::

:::exercise[눈금을 밀어 가며 잡은 평균]
$\Omega = [0, 1)$이고 $\mathcal{F}$는 $[0, 1)$의 보렐 집합 전체라 하자. $0 \le a \le b \le 1$이면 $P([a, b)) = b - a$인 확률 $P$가 $\mathcal{F}$ 위에 주어졌다고 하자. 자연수 $n$에 대하여 $x + 2^{-n} < 1$이면 $\theta_n(x) = x + 2^{-n}$, 아니면 $\theta_n(x) = x + 2^{-n} - 1$이라 하고, $\theta_n^i$는 $\theta_n$을 $i$번 합성한 것이라 하자. $X$가 적분가능한 확률변수일 때
$$
Y_n(x) = \frac{1}{2^n}\sum_{i=0}^{2^n - 1} X(\theta_n^i(x))
$$
로 둔다. $\mathcal{G}_n = \{B \in \mathcal{F} : \theta_n^{-1}(B) = B\}$라 하자.

1. $Z$가 적분가능하면 $Z \circ \theta_n$도 적분가능하고 $\mathbb{E}(Z \circ \theta_n) = \mathbb{E}(Z)$임을 보여라.
2. $\mathcal{G}_n$이 부분 σ-대수이고 $\mathcal{G}_{n+1} \subseteq \mathcal{G}_n$이며 $Y_n$이 $X$의 $\mathcal{G}_n$-판임을 보여라.
3. $(Y_n)$이 상수 $\mathbb{E}(X)$로 거의 확실히, 그리고 L¹ 수렴함을 보여라.
4. 3에서 "거의 확실히"를 "모든 점에서"로 바꿀 수 없음을 보여라.
:::

:::solution
**1.** $t = 2^{-n}$이라 하자. $0 \le a \le b \le 1$이면 $\theta_n^{-1}([a, b))$는 서로소인 두 구간
$$
\begin{aligned}
&[\max\{a - t, 0\},\ \max\{b - t, 0\}), \\
&[\min\{a - t + 1, 1\}, \\
&\qquad \min\{b - t + 1, 1\})
\end{aligned}
$$
의 합집합이다. 실수 $z$에서 $\max\{z, 0\} + \min\{z + 1, 1\} = z + 1$이므로 두 길이의 합은 $(b - t + 1) - (a - t + 1) = b - a$이다. $[a, b)$ 꼴의 집합 전체는 $\mathcal{F}$를 생성하는 π-계이다. 따라서 $\theta_n$은 가측이고, $B \in \mathcal{F}$에 $P(\theta_n^{-1}(B))$를 주는 측도([[measure-examples|측도의 예]]의 (7))와 $P$는 [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (3)에 의해 같다.

그러므로 $Z \circ \theta_n$과 $Z$의 분포가 같고, [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (2)의 (ii)에 의해 주장이 성립한다.

**2.** 역상은 여집합과 가산 합집합을 지키므로 $\mathcal{G}_n$은 부분 σ-대수이다. $\theta_n = \theta_{n+1} \circ \theta_{n+1}$이므로 $\theta_{n+1}^{-1}(B) = B$이면 $\theta_n^{-1}(B) = B$이다.

$\theta_n$을 $2^n$번 합성하면 항등함수이므로 $Y_n \circ \theta_n = Y_n$이다. 따라서 모든 실수 $c$에서 $\{Y_n \le c\} \in \mathcal{G}_n$이고 $Y_n$은 $\mathcal{G}_n$-가측이다. $A \in \mathcal{G}_n$이면 $\chi_A \circ \theta_n = \chi_A$이므로 $(X \circ \theta_n^i)\chi_A = (X\chi_A) \circ \theta_n^i$이고, 1을 $i$번 쓰면 이 함수의 기댓값은 $\mathbb{E}(X; A)$이다. $i$에 대하여 평균을 잡으면 $Y_n$은 적분가능하고 $\mathbb{E}(Y_n; A) = \mathbb{E}(X; A)$이다.

**3.** $\mathcal{G}_\infty = \bigcap_{n=1}^{\infty} \mathcal{G}_n$의 모든 원소의 확률이 $0$이거나 $1$임을 보이면 [[backward-martingale-convergence|역방향 마팅게일의 수렴]]의 (3)에 의해 끝난다.

$B \in \mathcal{G}_\infty$라 하자. $n$을 잡고 $0 \le i < 2^n$에서 $I_i = [i/2^n, (i + 1)/2^n)$이라 하면 $\theta_n^{-1}(I_{i+1}) = I_i$($i + 1 < 2^n$)이다. $\theta_n^{-1}(B) = B$이므로 1에 의해
$$
\begin{aligned}
&P(B \cap I_{i+1}) \\
&\quad = P(\theta_n^{-1}(B \cap I_{i+1})) \\
&\quad = P(B \cap I_i)
\end{aligned}
$$
이다. 같은 수 $2^n$개의 합이 $P(B)$이므로 $P(B \cap I_i) = 2^{-n}P(B) = P(B)\,P(I_i)$이다.

이런 구간(모든 $n$과 $i$)과 $\emptyset$, $\Omega$를 모은 것을 $\mathcal{C}$라 하자. 두 구간은 서로소이거나 한쪽이 다른 쪽에 포함되므로 $\mathcal{C}$는 π-계이다. $0 < b \le 1$이고 $x \in [0, b)$이면, $2^{-n} < b - x$인 $n$에서 $x$가 든 구간 $I_i$는 $[0, b)$에 포함된다. 따라서 $[0, b)$는 $\mathcal{C}$의 가산 개의 원소의 합집합이고, $[a, b) = [0, b) - [0, a)$도 $\sigma(\mathcal{C})$의 원소이다. 그러므로 $\sigma(\mathcal{C}) = \mathcal{F}$이다.

$A \in \mathcal{F}$에서 값이 $P(B \cap A)$인 측도와 값이 $P(B)\,P(A)$인 측도는 $\Omega$와 $\mathcal{C}$의 원소에서 같다. π-λ 정리와 유한 측도의 유일성의 (3)에 의해 모든 $A \in \mathcal{F}$에서 같고, $A = B$를 넣으면 $P(B) = P(B)^2$이다.

**4.** $D$를 $i/2^m$ 꼴의 수로서 $[0, 1)$에 드는 것 전체라 하고 $X = \chi_D$라 하자. 한 점 $\{x\}$는 길이가 얼마든지 작은 구간에 들므로 확률이 $0$이고, $D$는 가산집합이므로 $\mathbb{E}(X) = P(D) = 0$이다. 그런데 모든 $\theta_n^i(0)$은 $D$의 원소이므로 모든 $n$에서 $Y_n(0) = 1$이다.
:::

:::exercise[고르게 적분가능하지만 상한은 적분가능하지 않은 마팅게일]
$\Omega = \mathbb{N}$, $P(\{j\}) = 2^{-j}$이고 $\mathcal{F}_n$은 $\{1\}, \dots, \{n\}$이 생성한 σ-대수라 하자($\mathcal{F}_0 = \{\emptyset, \Omega\}$). $X(j) = 2^j/(j(j+1))$이라 하자.

1. $\mathbb{E}(X) = 1$임을 보이고, 모든 $n \ge 0$에서 $X$의 $\mathcal{F}_n$-판 $M_n$을 구하여라.
2. 점 $j$에서 $\sup_{n \ge 0} M_n(j) = 2^{j-1}/j$임을 보여라.
3. $(M_n)$은 고르게 적분가능하지만, 모든 $n$에서 거의 확실히 $|M_n| \le W$인 적분가능한 확률변수 $W$는 없음을 보여라.
4. 모든 멈춤 시각 $\tau$에서 $\mathbb{E}(\widehat{M}_\tau) = 1$임을 보여라. 3과 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
**1.** $1/(j(j+1)) = 1/j - 1/(j+1)$이므로 $n \ge 0$에서
$$
\begin{aligned}
&\mathbb{E}(X;\,\{j : j > n\}) \\
&\quad = \sum_{j=n+1}^{\infty} \frac{1}{j(j+1)} = \frac{1}{n + 1}
\end{aligned}
$$
이다. $n = 0$이면 $\mathbb{E}(X) = 1$이다. $\mathcal{F}_n$은 $\{1\}, \dots, \{n\}$과 $\{j : j > n\}$이라는 서로소인 집합들의 합집합 전체이고 $P(\{j : j > n\}) = 2^{-n}$이다. [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 (3)에 의해
$$
M_n(j) = \begin{cases} \dfrac{2^j}{j(j+1)} & (j \le n) \\[2ex] \dfrac{2^n}{n + 1} & (j > n) \end{cases}
$$
이다.

**2.** 점 $j$에서 $n = 0, 1, \dots, j - 1$일 때의 값은 $2^n/(n+1)$이고, $2^{n+1}/(n+2)$를 이것으로 나눈 몫 $2(n+1)/(n+2)$가 $1$ 이상이므로 이 값들은 줄지 않는다. 그 가운데 가장 큰 것은 $2^{j-1}/j$이다. $n \ge j$일 때의 값은 $2^j/(j(j+1)) = (2^{j-1}/j) \cdot 2/(j+1)$이고 $j \ge 1$이므로 $2^{j-1}/j$ 이하이다.

**3.** 모든 $M_n$이 $X$의 판이므로 [[uniform-integrability|고르게 적분가능한 확률변수와 비탈리의 정리]]의 (3)에 의해 고르게 적분가능하다. 모든 $n$에서 거의 확실히 $|M_n| \le W$라 하자. 모든 점의 확률이 양수이므로 모든 점과 모든 $n$에서 $M_n \le W$이고, $W(j) \ge 2^{j-1}/j$이다. 따라서
$$
\mathbb{E}(W) \ge \sum_{j=1}^{\infty} 2^{-j} \cdot \frac{2^{j-1}}{j} = \sum_{j=1}^{\infty} \frac{1}{2j}
$$
이고, 오른쪽은 [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 $\infty$이다. $W$는 적분가능하지 않다.

**4.** [[uniformly-integrable-martingales|고르게 적분가능한 마팅게일]]의 (3)의 (i)에 의해 $\mathbb{E}(\widehat{M}_\tau) = \mathbb{E}(M_0) = 1$이다. 점 $j$에서 상한은 시각 $j - 1$의 값이다. 그 시각에 멈추려면 다음 시각에 점 $j$가 드러나리라는 것을 미리 알아야 한다. 어느 멈춤 시각도 모든 점에서 상한을 잡지 못하므로 어긋나지 않는다.
:::
