---
written_by: Claude
status: reviewed
added: 2027-01-02
---

:::exercise[두 푸아송 모형을 끝내 가려낼 수 있는가]
$(\lambda_n)$과 $(\mu_n)$이 양의 실수의 열이라 하자. $P$와 $Q$가 가측공간 $(\Omega, \mathcal{F})$ 위의 확률이고, 값이 $0$ 이상인 정수인 가측함수의 열 $(Y_n)$이 $P$에 대해서도 $Q$에 대해서도 독립이며, $0$ 이상인 모든 정수 $k$에서
$$
\begin{aligned}
P(Y_n = k) &= \exp(-\lambda_n)\frac{\lambda_n^k}{k!}, \\
Q(Y_n = k) &= \exp(-\mu_n)\frac{\mu_n^k}{k!}
\end{aligned}
$$
라고 주어졌다 하자. $\mathcal{G} = \sigma(Y_i : i \in \mathbb{N})$이라 둔다.

1. $\sum_{n=1}^{\infty} (\sqrt{\lambda_n} - \sqrt{\mu_n})^2 < \infty$이면 $\mathcal{G}$ 위에서 $Q$가 $P$에 대하여 절대연속이고, 이 합이 $\infty$이면 $P$와 $Q$가 $\mathcal{G}$ 위에서 서로 특이함을 보여라.
2. 모든 $n$에서 $\mu_n = \lambda_n + 1$이라 하자. $\lambda_n = n$일 때와 $\lambda_n = n^2$일 때 각각 어느 쪽인가?
:::

:::solution
**1.** $0$ 이상인 정수 $k$에서
$$
f_n(k) = \exp(\lambda_n - \mu_n)\Bigl(\frac{\mu_n}{\lambda_n}\Bigr)^k
$$
이고 나머지 실수에서 $f_n = 0$이라 하자. $f_n$은 $0$ 이상이고 보렐 가측이며 $P(Y_n = k)\,f_n(k) = Q(Y_n = k)$이므로, $k \in B$인 것을 더하면 모든 보렐 집합 $B$에서 $Q(Y_n \in B) = \mathbb{E}(f_n(Y_n); Y_n \in B)$이다. [[kakutani-product-martingale-theorem|가쿠타니의 곱 마팅게일 정리]]의 (3)을 쓸 수 있고
$$
\begin{aligned}
a_n &= \mathbb{E}\bigl(\sqrt{f_n(Y_n)}\bigr) \\
&= \sum_{k=0}^{\infty} \exp\Bigl(-\frac{\lambda_n + \mu_n}{2}\Bigr)\frac{(\sqrt{\lambda_n\mu_n})^k}{k!} \\
&= \exp\Bigl(-\frac{\lambda_n + \mu_n}{2} + \sqrt{\lambda_n\mu_n}\Bigr) \\
&= \exp\Bigl(-\frac{(\sqrt{\lambda_n} - \sqrt{\mu_n})^2}{2}\Bigr)
\end{aligned}
$$
이다. 따라서
$$
\pi_n = \exp\Bigl(-\frac{1}{2}\sum_{i=1}^{n} (\sqrt{\lambda_i} - \sqrt{\mu_i})^2\Bigr)
$$
이고, 이것의 극한 $\pi$가 양수인 것은 정확히 합이 유한할 때이다. 같은 정리의 (3)이 두 결론을 준다.

**2.** $\mu_n = \lambda_n + 1$이면 $\sqrt{\mu_n} - \sqrt{\lambda_n} = \dfrac{1}{\sqrt{\lambda_n + 1} + \sqrt{\lambda_n}}$이다.

$\lambda_n = n$이면 제곱은 $\dfrac{1}{4(n+1)}$ 이상이므로 합이 $\infty$이고 $P$와 $Q$는 서로 특이하다.

$\lambda_n = n^2$이면 제곱은 $\dfrac{1}{4n^2}$ 이하이므로 합이 유한하고 $Q$는 $P$에 대하여 절대연속이다.

평균의 차는 두 경우 모두 $1$이다. 그러나 평균이 $\lambda_n$인 푸아송 분포의 표준편차는 $\sqrt{\lambda_n}$이어서, $\lambda_n = n^2$이면 차이 $1$이 흔들림의 크기 $n$에 견주어 너무 빨리 작아진다.
:::

:::exercise[우도비의 역수]
$(Z_n)_{n \ge 0}$이 $P$에 대한 $Q$의 우도비 마팅게일이고(여과는 $(\mathcal{F}_n)$) 모든 $n$에서 $P(Z_n > 0) = 1$이라 하자. $Z_n > 0$이면 $W_n = 1/Z_n$, $Z_n = 0$이면 $W_n = 0$으로 둔다.

1. $(W_n)$이 $Q$에 대한 $P$의 우도비 마팅게일임을 보여라.
2. $\mathcal{F}_\infty$ 위에서 $P$가 $Q$에 대하여 절대연속인 것은 정확히 $P(Z_\infty > 0) = 1$일 때임을 보여라.
3. $\Omega = \{0, 1, 2, \dots\}$의 모든 부분집합 위에서 $P(\{0\}) = \frac{1}{2}$, $k \ge 1$이면 $P(\{k\}) = 2^{-k-1}$이라 하고, $Q(\{0\}) = 0$, $k \ge 1$이면 $Q(\{k\}) = 2^{-k}$이라 하자. $\mathcal{F}_n$은 $\{1\}, \dots, \{n\}$이 생성한 σ-대수이고 $\mathcal{F}_0 = \{\emptyset, \Omega\}$이다. 우도비 $Z_n$과 $Z_\infty$를 구하고, $\mathcal{F}_\infty$ 위에서 두 확률이 각각 다른 것에 대하여 절대연속인지 답하라.
:::

:::solution
**1.** $W_n$은 $0$ 이상이고 $\mathcal{F}_n$-가측이다. $A \in \mathcal{F}_n$이라 하자. $Z_n$은 $\mathcal{F}_n$ 위에서 $P$에 대한 $Q$의 밀도이므로 [[radon-nikodym-theorem|라돈–니코딤 정리와 르베그 분해]]의 (4)에 의해
$$
\begin{aligned}
\int_A W_n\,dQ &= \int_A W_nZ_n\,dP \\
&= P(A \cap \{Z_n > 0\}) \\
&= P(A)
\end{aligned}
$$
이다. 곧 $W_n$은 $\mathcal{F}_n$ 위에서 $Q$에 대한 $P$의 밀도이다.

**2.** $\{W_n(\omega) : n \ge 0\}$이 위로 유계가 아닌 $\omega$ 전체를 $N'$이라 하자. [[likelihood-ratio-martingale|우도비 마팅게일]]의 (3)을 $P$와 $Q$의 구실을 바꾸어 $(W_n)$에 쓰면, $P$가 $Q$에 대하여 절대연속인 것은 정확히 $P(N') = 0$일 때이다.

$P$의 확률 $1$로 모든 $Z_n(\omega) > 0$이고 $Z_n(\omega)$가 실수 $Z_\infty(\omega) \ge 0$으로 수렴한다(같은 항목의 (1)). 그런 $\omega$에서 $Z_\infty(\omega) > 0$이면 $W_n(\omega) = 1/Z_n(\omega)$은 수렴하므로 유계이고, $Z_\infty(\omega) = 0$이면 $W_n(\omega)$는 $\infty$로 발산하므로 위로 유계가 아니다. 따라서 $P(N') = P(Z_\infty = 0)$이고, 주장이 나온다.

**3.** $\mathcal{F}_n$의 원자는 $\{1\}, \dots, \{n\}$과 나머지 $R_n = \{0, n + 1, n + 2, \dots\}$이다.
$$
Q(R_n) = 2^{-n}, \quad P(R_n) = \frac{1}{2} + 2^{-n-1}
$$
이므로
$$
Z_n(\omega) =
\begin{cases}
2 & (1 \le \omega \le n) \\
\dfrac{2}{2^n + 1} & (\omega \in R_n)
\end{cases}
$$
이다($n = 0$이면 늘 $1$이다). 모든 값이 양수이므로 1, 2의 가정을 만족한다. $n$을 키우면 $\omega \ge 1$에서 $Z_\infty(\omega) = 2$, $Z_\infty(0) = 0$이다.

$\mathcal{F}_\infty$는 모든 부분집합의 σ-대수이다. $\mathbb{E}(Z_\infty) = 2 \cdot \frac{1}{2} = 1$이므로 $Q$는 $P$에 대하여 절대연속이다. 그러나 $P(Z_\infty > 0) = \frac{1}{2}$이므로 $P$는 $Q$에 대하여 절대연속이 아니다. 실제로 $Q(\{0\}) = 0$이지만 $P(\{0\}) = \frac{1}{2}$이다. 유한한 시각마다 두 확률이 서로에 대하여 절대연속이어도 끝에서는 한쪽만 남을 수 있다.
:::

:::exercise[두 항 사이의 관계가 한 번이라도 나타날 확률]
$D \in \mathscr{B}(\mathbb{R}^2)$가 "$(x, y) \in D$이면 $(y, x) \in D$"를 만족한다고 하자. $(X_n)$이 독립이고 모두 같은 분포를 갖는 확률변수열일 때
$$
A = \{\text{어떤 } i < j \text{에서 } (X_i, X_j) \in D\}
$$
라 하자.

1. $P((X_1, X_2) \in D) = 0$이면 $P(A) = 0$이고, $P((X_1, X_2) \in D) > 0$이면 $P(A) = 1$임을 보여라.
2. 어떤 $i < j$에서 $X_i = X_j$일 확률은 $X_1$의 분포함수가 연속이면 $0$, 연속이 아니면 $1$임을 보여라.
3. $(X_n)$이 교환가능하기만 하면 1의 둘째 결론이 성립하지 않을 수 있음을 예로 보여라.
:::

:::solution
**1.** $i < j$이면 $(X_i, X_j)$와 $(X_1, X_2)$는 같은 분포를 갖는다. 따라서 $P((X_1, X_2) \in D) = 0$이면 $A$는 확률이 $0$인 사건의 가산 합집합이고 $P(A) = 0$이다.

$P((X_1, X_2) \in D) > 0$이라 하자.
$$
\begin{aligned}
E = \{x \in \mathbb{R}^{\mathbb{N}} : {}&\text{어떤 } i < j \text{에서} \\
&(x_i, x_j) \in D\}
\end{aligned}
$$
로 두면 $E \in \mathcal{B}_\infty$이고 $A = \{(X_n) \in E\}$이다. $\sigma$가 유한 치환이고 $(x_{\sigma(i)}, x_{\sigma(j)}) \in D$, $i < j$라 하자. $\sigma(i) < \sigma(j)$이면 그대로, $\sigma(i) > \sigma(j)$이면 $D$의 조건에 의해 $(x_{\sigma(j)}, x_{\sigma(i)}) \in D$이므로 $x \in E$이다. 곧 $x \circ \sigma \in E$이면 $x \in E$이고, $\sigma^{-1}$에 같은 말을 쓰면 역도 성립한다. 따라서 $E$는 대칭집합이고 $A \in \mathcal{E}_\infty$이다. [[hewitt-savage-zero-one-law|휴잇–새비지의 0–1 법칙]]의 (3)에 의해 $P(A)$는 $0$이거나 $1$인데, $P(A) \ge P((X_1, X_2) \in D) > 0$이므로 $P(A) = 1$이다.

**2.** $D = \{(x, y) : x = y\}$는 닫힌집합이고 조건을 만족한다. $g(x) = P(X_1 = x)$로 두면 [[independence-and-product-measures|독립과 곱측도]]의 (2)의 (iii)에 의해 $P(X_1 = X_2) = \mathbb{E}(g(X_1))$이다. 분포함수가 연속이면 $g = 0$이므로 이 확률은 $0$이다. 연속이 아니면 $P(X_1 = c) = p > 0$인 $c$가 있고([[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (3)의 (iii)) $P(X_1 = X_2) \ge P(X_1 = c,\ X_2 = c) = p^2 > 0$이다. 이제 1을 쓰면 된다.

**3.** $P(\xi = 0) = P(\xi = 1) = \frac{1}{2}$인 $\xi$ 하나로 모든 $n$에서 $X_n = \xi$라 하자. 항의 순서를 바꾸어도 같은 열이므로 교환가능하다. $D = \{(1, 1)\}$이면 $P((X_1, X_2) \in D) = \frac{1}{2} > 0$이지만 $A = \{\xi = 1\}$이므로 $P(A) = \frac{1}{2}$이다.
:::

:::exercise[공통 잡음이 섞인 관측]
확률변수 $Y, Z_1, Z_2, \dots$가 독립이고 모든 $Z_n$이 같은 분포함수 $H$를 갖는다고 하자. $X_n = Y + Z_n$으로 둔다.

1. $(X_n)$이 교환가능하고, 그 극한 분포함수 $F_\infty$에 대하여 거의 확실히 모든 실수 $x$에서 $F_\infty(\omega, x) = H(x - Y(\omega))$임을 보여라.
2. $Y$와 $Z_1$의 분산이 있다고 하자. $\frac{1}{n}\sum_{i=1}^{n} X_i$의 거의 확실한 극한과 $\operatorname{Cov}(X_1, X_2)$를 구하라.
3. 2에서 $(X_n)$이 독립인 것은 정확히 $Y$가 거의 확실히 상수일 때임을 보여라.
:::

:::solution
**1.** $\mathcal{G} = \sigma(Y)$, $F(\omega, x) = H(x - Y(\omega))$라 하자. $\omega$를 고정하면 $F(\omega, \cdot)$은 분포함수 $H$를 옮긴 것이므로 분포함수이다. $H$는 단조증가이므로 보렐 가측이고, $x$를 고정하면 $F(\cdot, x)$는 $Y$의 보렐 가측함수이므로 $\mathcal{G}$-가측이다. 곧 $F$는 $(\Omega, \mathcal{G})$ 위의 분포함수의 가측인 족이다.

$x_1, \dots, x_k$가 실수라 하자. $(Z_1, \dots, Z_k)$는 $\mathcal{G}$와 독립이므로 [[independence-and-product-measures|독립과 곱측도]]의 (2)의 (i)을 $T = Y$와 $U = (Z_1, \dots, Z_k)$, 그리고 "모든 $i$에서 $y + u_i \le x_i$"의 지시함수에 쓸 수 있다. 안쪽의 적분은 $Z_1, \dots, Z_k$의 독립에 의해 $H(x_1 - y) \cdots H(x_k - y)$이다. 그러므로 모든 $A \in \mathcal{G}$에서
$$
\begin{aligned}
&P\bigl(A,\ X_1 \le x_1, \dots, X_k \le x_k\bigr) \\
&\quad = \mathbb{E}\bigl(F(\cdot, x_1) \cdots F(\cdot, x_k); A\bigr)
\end{aligned}
$$
이다. $A = \Omega$에서 [[de-finetti-theorem|데 피네티의 정리]]의 (4)의 (i)에 의해 $(X_n)$은 교환가능하고, 모든 $A$에서의 등식과 (4)의 (ii)에 의해 거의 확실히 모든 $x$에서 $F(\omega, x) = F_\infty(\omega, x)$이다.

**2.** $\frac{1}{n}\sum_{i=1}^{n} X_i = Y + \frac{1}{n}\sum_{i=1}^{n} Z_i$이고, [[etemadi-strong-law|에테마디의 강법칙]]의 (2)에 의해 거의 확실히 $Y + \mathbb{E}(Z_1)$로 수렴한다. [[exchangeable-strong-law|교환가능한 열의 강법칙]]의 (5)를 $f(x) = x$에 쓰면 $V_f$는 거의 확실히 $Y + \mathbb{E}(Z_1)$과 같으므로
$$
\begin{aligned}
\operatorname{Cov}(X_1, X_2) &= \operatorname{Var}\bigl(Y + \mathbb{E}(Z_1)\bigr) \\
&= \operatorname{Var}(Y)
\end{aligned}
$$
이다.

**3.** $(X_n)$이 독립이면 $\operatorname{Cov}(X_1, X_2) = 0$이므로 $\operatorname{Var}(Y) = 0$이고 $Y$는 거의 확실히 상수이다. 거꾸로 거의 확실히 $Y = c$이면 거의 확실히 모든 $n$에서 $X_n = c + Z_n$이고, $c + Z_1, c + Z_2, \dots$는 독립이다. 확률이 $0$인 사건에서 값을 바꾸어도 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (3)의 (b)의 등식은 그대로이므로 $(X_n)$도 독립이다.

공통 잡음 $Y$는 아무리 많이 관측해 평균을 내어도 없어지지 않는다.
:::

:::exercise[두 항의 대각선만 보고 독립을 알아내기]
$(X_n)$이 교환가능한 확률변수열이라 하자.

1. 모든 실수 $x$에서
   $$
   \begin{aligned}
   &P(X_1 \le x,\ X_2 \le x) \\
   &\quad = P(X_1 \le x)^2
   \end{aligned}
   $$
   이면 $(X_n)$이 독립임을 보여라.
2. $R, \xi_1, \xi_2, \dots$가 독립이고 $R$은 $1$과 $2$를, 각 $\xi_n$은 $1$과 $-1$을 확률 $\frac{1}{2}$씩으로 갖는다고 하자. $X_n = R\,\xi_n$이 교환가능하고 $\operatorname{Cov}(X_1, X_2) = 0$이지만 $(X_n)$이 독립이 아님을 보여라. 1의 등식은 어떤 $x$에서 깨지는가?
:::

:::solution
**1.** $F$를 $X_1$의 분포함수라 하고, 실수 $x$마다 $(-\infty, x]$의 지시함수를 $f_x$로, $V_{f_x}$를 $V_x$로 쓰자. [[exchangeable-strong-law|교환가능한 열의 강법칙]]의 (3)과 (5)에 의해
$$
\begin{aligned}
&\mathbb{E}(V_x) = F(x), \\
&\operatorname{Var}(V_x) = P(X_1 \le x,\ X_2 \le x) \\
&\qquad\qquad\quad - F(x)^2 = 0
\end{aligned}
$$
이다. 따라서 거의 확실히 $V_x = F(x)$이다.

$x_1, \dots, x_k$가 실수라 하자. [[de-finetti-theorem|데 피네티의 정리]]의 (1)에 의해 $V_{x_1} \cdots V_{x_k}$는 $f_{x_1}(X_1) \cdots f_{x_k}(X_k)$의 $\mathcal{E}_\infty$-판이므로 기댓값이 같고
$$
\begin{aligned}
&P(X_1 \le x_1, \dots, X_k \le x_k) \\
&\quad = \mathbb{E}(V_{x_1} \cdots V_{x_k}) \\
&\quad = F(x_1) \cdots F(x_k)
\end{aligned}
$$
이다. 교환가능하므로 모든 $X_i$의 분포함수는 $F$이다. [[independence-of-sigma-algebras|σ-대수의 독립]]의 (3)에 의해 모든 $k$에서 $X_1, \dots, X_k$는 독립이다.

**2.** $\{1, \dots, n\}$의 전단사 $\sigma$에서 $(R, \xi_{\sigma(1)}, \dots, \xi_{\sigma(n)})$과 $(R, \xi_1, \dots, \xi_n)$의 분포가 같으므로 $(X_n)$은 교환가능하다. $\mathbb{E}(X_1) = \mathbb{E}(R)\,\mathbb{E}(\xi_1) = 0$이고
$$
\mathbb{E}(X_1X_2) = \mathbb{E}(R^2)\,\mathbb{E}(\xi_1)\,\mathbb{E}(\xi_2) = 0
$$
이므로 공분산은 $0$이다. 그러나 $P(|X_1| = 2, |X_2| = 2) = P(R = 2) = \frac{1}{2}$이고 $P(|X_1| = 2)\,P(|X_2| = 2) = \frac{1}{4}$이므로 독립이 아니다.

$X_1$의 값은 $-2, -1, 1, 2$이고 확률은 $\frac{1}{4}$씩이다. $x$가 속한 구간마다 두 수를 견주면 다음과 같다.

| $x$ | $P(X_1 \le x, X_2 \le x)$ | $P(X_1 \le x)^2$ |
|---|---|---|
| $-2 \le x < -1$ | $\frac{1}{8}$ | $\frac{1}{16}$ |
| $-1 \le x < 1$ | $\frac{1}{4}$ | $\frac{1}{4}$ |
| $1 \le x < 2$ | $\frac{5}{8}$ | $\frac{9}{16}$ |

$x < -2$이면 둘 다 $0$, $x \ge 2$이면 둘 다 $1$이다. 등식은 $-2 \le x < -1$과 $1 \le x < 2$에서 깨진다. $R$의 크기에 따라 먼 곳의 값이 함께 나타나기 쉬운데, 공분산은 그것을 보지 못한다.
:::

:::exercise[평면 걸음의 반복로그]
확률변수 $X_1, Y_1, X_2, Y_2, \dots$가 독립이고, 모든 $X_n$이 같은 분포를, 모든 $Y_n$이 같은 분포를 가지며($X_1$과 $Y_1$의 분포는 달라도 된다), $X_1$과 $Y_1$의 기댓값은 $0$, 분산은 $1$이라 하자. $S_n = X_1 + \dots + X_n$, $T_n = Y_1 + \dots + Y_n$이고 $a_n$은 [[law-of-the-iterated-logarithm|반복로그의 법칙]]의 수열이다.

1. $\alpha^2 + \beta^2 = 1$인 실수 $\alpha$, $\beta$마다 거의 확실히 $\displaystyle\limsup_{n \to \infty} \frac{\alpha S_n + \beta T_n}{a_n} = 1$임을 보여라.
2. 거의 확실히
   $$
   \limsup_{n \to \infty} \frac{\sqrt{S_n^2 + T_n^2}}{a_n} = 1
   $$
   임을 보여라.
3. 거의 확실히, $S_n \ge \frac{4}{5}a_n$인 $n$은 끝없이 많고 $T_n \ge \frac{4}{5}a_n$인 $n$도 끝없이 많지만, 두 부등식이 함께 성립하는 $n$은 유한 개임을 보여라.
:::

:::solution
**1.** $W_n = \alpha X_n + \beta Y_n$으로 두자. $(W_n)$은 겹치지 않는 번호의 확률변수로 만든 열이므로 독립이고, 모든 $n$에서 $(X_n, Y_n)$의 분포가 같으므로 모두 같은 분포를 갖는다. $\mathbb{E}(W_1) = 0$이고 $X_1$과 $Y_1$이 독립이므로 $\mathbb{E}(W_1^2) = \alpha^2 + \beta^2 = 1$이다. $W_1 + \dots + W_n = \alpha S_n + \beta T_n$이므로 반복로그의 법칙의 (2)가 결론을 준다.

**2.** *아래쪽.* $\sqrt{S_n^2 + T_n^2} \ge S_n$이므로 1에서 $\alpha = 1$, $\beta = 0$으로 두면 상극한은 거의 확실히 $1$ 이상이다. $(S_n/a_n)$과 $(T_n/a_n)$이 거의 확실히 유계이므로 왼쪽의 수열도 그렇다.

*위쪽.* $m \ge 3$인 정수 $m$을 잡고 $1 \le j \le m$에서 $\theta_j = 2\pi j/m$이라 하자. 평면의 벡터 $(s, t) = (r\cos\theta, r\sin\theta)$($r \ge 0$)에 대하여, 각 $\theta$와 어떤 $\theta_j$의 차는 $2\pi$의 정수배를 빼고 나면 $\pi/m$ 이하이므로
$$
\begin{aligned}
s\cos\theta_j + t\sin\theta_j &= r\cos(\theta - \theta_j) \\
&\ge r\cos\frac{\pi}{m}
\end{aligned}
$$
이다. 따라서 모든 $n$에서
$$
\begin{aligned}
&\cos\frac{\pi}{m} \cdot \frac{\sqrt{S_n^2 + T_n^2}}{a_n} \\
&\quad \le \max_{1 \le j \le m} \frac{S_n\cos\theta_j + T_n\sin\theta_j}{a_n}
\end{aligned}
$$
이다. 1을 $m$개의 방향에 쓰면 거의 확실히 다음이 성립한다. 모든 $\varepsilon > 0$에 대하여 어떤 번호부터 $m$개의 몫이 모두 $1 + \varepsilon$보다 작다. 그러므로 왼쪽의 상극한은 거의 확실히 $1$ 이하이고
$$
\limsup_{n \to \infty} \frac{\sqrt{S_n^2 + T_n^2}}{a_n} \le \frac{1}{\cos(\pi/m)}
$$
이다. 이것이 모든 $m \ge 3$에서 함께 성립하는 사건의 확률도 $1$이다. 그 사건에서 $m$을 키우면 오른쪽은 $1$로 간다.

**3.** 1에서 $(\alpha, \beta) = (1, 0)$과 $(0, 1)$로 두면 거의 확실히 $S_n/a_n$과 $T_n/a_n$의 상극한이 모두 $1$이고 $\frac{4}{5} < 1$이므로, 두 부등식은 각각 끝없이 많은 $n$에서 성립한다. 둘이 함께 성립하는 $n$에서는
$$
\frac{\sqrt{S_n^2 + T_n^2}}{a_n} \ge \frac{4\sqrt{2}}{5} > 1.13
$$
이다. 2에 의해 거의 확실히 이런 $n$은 유한 개이다. 두 걸음은 저마다 끝없이 자주 경계 가까이 가지만, 함께 가지는 않는다.
:::
