---
written_by: Claude
status: reviewed
added: 2027-01-02
---

:::exercise[덩어리의 무게로 만든 외측도]
$X$가 집합이고 $q : X \to \mathbb{N}$이 함수이며 자연수 $n$마다 실수 $w_n \ge 0$이 주어졌다고 하자. 한 $n$에서 값이 $n$인 점 전체 $q^{-1}(\{n\})$을 $n$번 덩어리라 부르자. $E \subseteq X$에 대하여
$$
\mu^*(E) = \sum_{n \in q(E)} w_n
$$
으로 둔다. 곧 $E$가 건드린 덩어리의 무게를 모두 더한 것이며, 값은 $[0, \infty]$에 든다.

1. $\mu^*$가 $X$ 위의 외측도임을 보여라.
2. $E$가 $\mu^*$에 대한 카라테오도리 가측집합인 것은 정확히, $w_n > 0$인 모든 $n$에서 $n$번 덩어리가 $E$에 포함되거나 $E$와 서로소일 때임을 보여라.
3. $X = \{1, 2, 3, 4, 5, 6\}$이고 $q(1) = q(2) = 1$, $q(3) = q(4) = 2$, $q(5) = q(6) = 3$이며 $w_1 = \frac{1}{3}$, $w_2 = \frac{2}{3}$, $w_3 = 0$이고 $n \ge 4$이면 $w_n = 0$이라 하자. 가측집합은 몇 개인가? $E = \{1, 3\}$과 $T = X$에서 가측의 등식이 어떻게 깨지는지 보여라.
:::

:::solution
$n \in q(E)$이면 $1$, 아니면 $0$인 수를 $e_n(E)$라 하면 $\mu^*(E) = \sum_{n=1}^{\infty} e_n(E)\,w_n$이다.

**1.** $q(\emptyset) = \emptyset$이므로 $\mu^*(\emptyset) = 0$이다. $E \subseteq F$이면 $q(E) \subseteq q(F)$이므로 $\mu^*(E) \le \mu^*(F)$이다. $(E_k)$가 집합열이면 $q\bigl(\bigcup_k E_k\bigr) = \bigcup_k q(E_k)$이므로 모든 $n$에서
$$
e_n\Bigl(\bigcup_{k=1}^{\infty} E_k\Bigr) \le \sum_{k=1}^{\infty} e_n(E_k)
$$
이다. $w_n$을 곱해 $n$에 대하여 더하고, $0$ 이상인 항의 합의 순서를 바꾸면
$$
\begin{aligned}
\mu^*\Bigl(\bigcup_{k=1}^{\infty} E_k\Bigr) &\le \sum_{n=1}^{\infty} \sum_{k=1}^{\infty} e_n(E_k)\,w_n \\
&= \sum_{k=1}^{\infty} \mu^*(E_k)
\end{aligned}
$$
이다. 따라서 [[caratheodory-measurable-sets|외측도와 카라테오도리 가측집합]]의 (OM1)–(OM3)이 성립한다.

**2.** 먼저 $w_n > 0$인 어떤 $n$에서 $n$번 덩어리 $T$가 $E$와도 만나고 $X - E$와도 만난다고 하자. $q(T) = q(T \cap E) = q(T - E) = \{n\}$이므로
$$
\begin{aligned}
&\mu^*(T \cap E) + \mu^*(T - E) = 2w_n \\
&\quad > w_n = \mu^*(T)
\end{aligned}
$$
이고 $E$는 가측이 아니다. 여기서 $w_n$이 실수라는 것을 썼다.

거꾸로 $w_n > 0$인 덩어리가 모두 $E$에 포함되거나 $E$와 서로소라 하고 $T \subseteq X$라 하자. $n$이 $q(T \cap E)$와 $q(T - E)$에 모두 들면 $n$번 덩어리는 $E$와도 $X - E$와도 만나므로 $w_n = 0$이다. 따라서 모든 $n$에서
$$
\begin{aligned}
&e_n(T \cap E)\,w_n + e_n(T - E)\,w_n \\
&\quad = e_n(T)\,w_n
\end{aligned}
$$
이다. $n$에 대하여 더하면 $\mu^*(T \cap E) + \mu^*(T - E) = \mu^*(T)$이다.

**3.** 2에 의해 $\{1, 2\}$와 $\{3, 4\}$는 각각 통째로 넣거나 빼야 하고, 무게가 $0$인 $5$와 $6$은 따로따로 넣거나 뺄 수 있다. 가측집합은 $2 \cdot 2 \cdot 2 \cdot 2 = 16$개이다. $E = \{1, 3\}$이면 $\mu^*(E) = 1$이고 $X - E = \{2, 4, 5, 6\}$의 값도 $\frac{1}{3} + \frac{2}{3} + 0 = 1$이다. 두 값의 합은 $2$이지만 $\mu^*(X) = 1$이다.
:::

:::exercise[꼬리 확률로 쓴 공분산]
$X$, $Y$가 같은 확률공간 위의 확률변수이고 모든 값이 $0$ 이상인 정수라 하자.

1. $[0, \infty]$에서
   $$
   \begin{aligned}
   &\mathbb{E}(XY) \\
   &\quad = \sum_{k=1}^{\infty} \sum_{l=1}^{\infty} P(X \ge k,\ Y \ge l)
   \end{aligned}
   $$
   임을 보여라.
2. $X$와 $Y$의 분산이 있다고 하고
   $$
   \begin{aligned}
   d_{k,l} = {}&P(X \ge k,\ Y \ge l) \\
   &- P(X \ge k)\,P(Y \ge l)
   \end{aligned}
   $$
   로 두자. $\operatorname{Cov}(X, Y) = \displaystyle\sum_{k=1}^{\infty} \sum_{l=1}^{\infty} d_{k,l}$임을 보여라.
3. 2에서 모든 $d_{k,l} \ge 0$이고 $\operatorname{Cov}(X, Y) = 0$이면 $X$와 $Y$는 독립임을 보여라.
4. $d_{k,l}$의 부호에 대한 가정을 빼면 3이 성립하지 않음을, $X$가 $0, 1, 2$를 확률 $\frac{1}{3}$씩으로 갖고 $X = 1$일 때만 $Y = 1$, 아니면 $Y = 0$인 예로 보여라.
:::

:::solution
**1.** $\mathbb{N} \times \Omega$ 위에서 셈측도 $\mu^{\sharp}$와 $P$의 곱측도를 생각한다. 둘 다 σ-유한이다. $f(k, \omega)$를 $X(\omega) \ge k$일 때 $Y(\omega)$, 아닐 때 $0$으로 두자. $f$는 $\{k\} \times \{X \ge k\}$ 위에서 $Y$이고 나머지에서 $0$이며 $k$는 가산 개이므로 가측이다. $\omega$를 고정하면 $f(k, \omega) \ne 0$일 수 있는 $k$는 $X(\omega)$개이므로 $\sum_{k} f(k, \omega) = X(\omega)Y(\omega)$이다. [[tonelli-fubini-theorem|토넬리 정리와 푸비니 정리]]의 (1)에 의해
$$
\mathbb{E}(XY) = \sum_{k=1}^{\infty} \mathbb{E}\bigl(Y; X \ge k\bigr)
$$
이다. $k$를 고정하고, $Y(\omega) \ge l$이고 $X(\omega) \ge k$일 때 $1$, 아닐 때 $0$인 함수에 같은 정리를 쓰면 $\mathbb{E}(Y; X \ge k) = \sum_{l=1}^{\infty} P(X \ge k, Y \ge l)$이다.

**2.** 1에서 $Y$를 상수 $1$로 두면 $\mathbb{E}(X) = \sum_{k=1}^{\infty} P(X \ge k)$이고, $Y$도 마찬가지이다. 분산이 있으므로 $\mathbb{E}(X)$, $\mathbb{E}(Y)$는 유한하고, $XY \le X^2 + Y^2$이므로 $\mathbb{E}(XY)$도 유한하다. 따라서
$$
\begin{aligned}
&\mathbb{E}(X)\,\mathbb{E}(Y) \\
&\quad = \sum_{k=1}^{\infty} \sum_{l=1}^{\infty} P(X \ge k)\,P(Y \ge l)
\end{aligned}
$$
도 유한하다. 유한한 두 이중급수는 항마다 뺄 수 있으므로 $\operatorname{Cov}(X, Y) = \mathbb{E}(XY) - \mathbb{E}(X)\,\mathbb{E}(Y)$는 $d_{k,l}$의 합이다.

**3.** $0$ 이상인 수의 합이 $0$이므로 모든 자연수 $k$, $l$에서 $d_{k,l} = 0$이다. $k = 0$이거나 $l = 0$이면 $\{X \ge 0\} = \{Y \ge 0\} = \Omega$이므로 같은 등식이 저절로 성립한다. 따라서 $0$ 이상인 모든 정수 $i$, $j$에서
$$
\begin{aligned}
&P(X = i,\ Y = j) \\
&\quad = P(X \ge i,\ Y \ge j) \\
&\qquad - P(X \ge i + 1,\ Y \ge j) \\
&\qquad - P(X \ge i,\ Y \ge j + 1) \\
&\qquad + P(X \ge i + 1,\ Y \ge j + 1) \\
&\quad = P(X = i)\,P(Y = j)
\end{aligned}
$$
이다. 보렐 집합 $B$, $C$에서 $i \in B$, $j \in C$인 것을 모두 더하면 $P(X \in B, Y \in C) = P(X \in B)\,P(Y \in C)$이므로 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (3)에 의해 $X$와 $Y$는 독립이다.

**4.** $XY$는 $X = 1$일 때만 $1$이므로 $\mathbb{E}(XY) = \frac{1}{3}$이고, $\mathbb{E}(X)\,\mathbb{E}(Y) = 1 \cdot \frac{1}{3}$이다. 공분산은 $0$이다. 그러나 $P(X = 1, Y = 1) = \frac{1}{3} \ne \frac{1}{3} \cdot \frac{1}{3}$이므로 독립이 아니다. 실제로
$$
\begin{aligned}
d_{1,1} &= \frac{1}{3} - \frac{2}{3} \cdot \frac{1}{3} = \frac{1}{9}, \\
d_{2,1} &= 0 - \frac{1}{3} \cdot \frac{1}{3} = -\frac{1}{9}
\end{aligned}
$$
이고 나머지는 $0$이어서 합이 $0$이 된다.
:::

:::exercise[고른 두 수의 비]
$U$와 $V$가 독립이고 둘 다 $[0, 1)$에서 고른 확률변수라 하자. $U > 0$이면 $R = V/U$, $U = 0$이면 $R = 0$으로 둔다.

1. $R$의 분포함수를 구하라.
2. $b \ge 1$일 때 $\mathbb{E}(\min\{R, b\})$를 구하고, $\mathbb{E}(R) = \infty$임을 보여라.
3. $\mathbb{E}(V)$와 $\mathbb{E}(U)$는 같다. 그런데도 $R$의 기댓값이 무한인 까닭을 $1/U$의 기댓값으로 설명하라.
:::

:::solution
**1.** $R \ge 0$이므로 $c < 0$이면 $F_R(c) = 0$이다. $c > 0$이라 하자. $P(U = 0) = 0$이고 $U > 0$일 때 $R \le c$인 것은 $V \le cU$인 것과 같으므로 $F_R(c) = P(V \le cU)$이다. $0 \le x$이면 $P(V \le x) = \min\{x, 1\}$이다. [[independence-and-product-measures|독립과 곱측도]]의 (2)의 (iii)을 $h(u, v) = \chi_{\{v \le cu\}}$에 쓰면
$$
\begin{aligned}
F_R(c) &= \mathbb{E}\bigl(\min\{cU, 1\}\bigr) \\
&= c\,\mathbb{E}\bigl(\min\{U, \tfrac{1}{c}\}\bigr)
\end{aligned}
$$
이다. $b' = \min\{1, \frac{1}{c}\}$이라 하면 $U < 1$이므로 $\min\{U, \frac{1}{c}\} = \min\{U, b'\}$이고, [[tonelli-fubini-theorem|토넬리 정리와 푸비니 정리]]의 (4)에 의해
$$
\begin{aligned}
\mathbb{E}\bigl(\min\{U, b'\}\bigr) &= \int_0^{b'} (1 - t)\,dt \\
&= b' - \frac{b'^2}{2}
\end{aligned}
$$
이다. 따라서 $0 < c \le 1$이면 $F_R(c) = \dfrac{c}{2}$, $c \ge 1$이면 $F_R(c) = 1 - \dfrac{1}{2c}$이다. 분포함수는 오른쪽에서 연속이므로 $F_R(0) = 0$이다. $c = 1$에서 두 식은 모두 $\frac{1}{2}$이다.

**2.** 같은 정리의 (4)에 의해
$$
\begin{aligned}
&\mathbb{E}(\min\{R, b\}) \\
&\quad = \int_0^1 \Bigl(1 - \frac{t}{2}\Bigr)dt + \int_1^b \frac{dt}{2t} \\
&\quad = \frac{3}{4} + \frac{\ln b}{2}
\end{aligned}
$$
이다. $b$를 키우면 오른쪽이 위로 유계가 아니므로 $\mathbb{E}(R) = \infty$이다.

**3.** $U = 0$일 때 $W = 0$, $U > 0$일 때 $W = 1/U$라 하면 $R = VW$이고 $V$와 $W$는 독립이다. [[expectation-of-independent-products|독립인 확률변수의 곱의 기댓값]]의 (1)에 의해 $[0, \infty]$에서 $\mathbb{E}(R) = \mathbb{E}(V)\,\mathbb{E}(W) = \frac{1}{2}\mathbb{E}(W)$이다. $t \ge 1$에서 $P(W > t) = P(0 < U < \frac{1}{t}) = \frac{1}{t}$이므로 $\mathbb{E}(\min\{W, b\}) = 1 + \ln b$이고 $\mathbb{E}(W) = \infty$이다. 비의 기댓값은 기댓값의 비가 아니라 $\mathbb{E}(V)$와 $1/U$의 기댓값의 곱이고, $U$가 $0$에 가까울 확률이 뒤의 것을 무한으로 만든다.
:::

:::exercise[최댓값을 알 때 한쪽의 분포]
$U$와 $V$가 독립이고 둘 다 $[0, 1)$에서 고른 확률변수이며 $M = \max\{U, V\}$라 하자. $m \ge 0$과 실수 $x$에 대하여
$$
F(m, x) =
\begin{cases}
0 & (x < 0) \\
\dfrac{x}{2m} & (0 \le x < m) \\
1 & (x \ge 0,\ x \ge m)
\end{cases}
$$
로 둔다.

1. $(\omega, x)$에서의 값이 $F(M(\omega), x)$인 함수가 $\sigma(M)$이 주어졌을 때 $U$의 조건부 분포함수임을 보여라.
2. $\frac{3}{4}M$이 $U$의 $\sigma(M)$-판임을 보여라.
3. $0 < m < 1$일 때 $F(m, \cdot)$이 $x = m$에서 뛰는 크기를 구하고, 그 뜻을 말하라.
:::

:::solution
**1.** $m \ge 0$을 고정하면 $F(m, \cdot)$은 단조증가이고 오른쪽에서 연속이며 $x < 0$에서 $0$, 큰 $x$에서 $1$이므로 분포함수이다. $x$를 고정하면 $F(\cdot, x)$는 $[0, \infty)$에서 보렐 가측이므로 $F(M, x)$는 $\sigma(M)$-가측이고, 값이 $0$ 이상 $1$ 이하이므로 적분가능하다.

$\{M \le c\}$ 꼴의 집합 전체는 π-계이고 $\sigma(M)$을 생성한다. 그러므로 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 (2)에 의해, 모든 실수 $c$에서
$$
\begin{aligned}
&\mathbb{E}\bigl(F(M, x); M \le c\bigr) \\
&\quad = P(U \le x,\ M \le c)
\end{aligned}
$$
임을 보이면 된다($A = \Omega$는 $c = 1$인 경우이다). $x < 0$이거나 $c < 0$이면 양변이 $0$이다. $0 \le M < 1$이므로 $c > 1$은 $c = 1$과 같고, $0 \le c \le 1$이라 하자.

*$x \ge c$일 때.* $M \le c$이면 $F(M, x) = 1$이고 $U \le x$이므로 양변은 $P(M \le c)$이다.

*$0 \le x < c$일 때.* 오른쪽은 $P(U \le x)\,P(V \le c) = xc$이다. 왼쪽은 $M \le x$인 부분이 $P(M \le x) = x^2$이고, $x < M \le c$인 부분은 $\mathbb{E}\bigl(\frac{x}{2M}; x < M \le c\bigr)$이다. [[independence-and-product-measures|독립과 곱측도]]의 (2)의 (iii)에 의해 $P(U = V) = \mathbb{E}(0) = 0$이고, $V < U$인 부분에서는 $M = U$이므로 $V$를 먼저 적분하면
$$
\begin{aligned}
&\mathbb{E}\Bigl(\frac{x}{2U};\ x < U \le c,\ V < U\Bigr) \\
&\quad = \mathbb{E}\Bigl(\frac{x}{2U} \cdot U;\ x < U \le c\Bigr) \\
&\quad = \frac{x(c - x)}{2}
\end{aligned}
$$
이다($x = 0$이면 $0$이다). $U < V$인 부분도 같은 값이므로 왼쪽은 $x^2 + x(c - x) = xc$이다.

**2.** $\frac{3}{4}M$은 $\sigma(M)$-가측이고 적분가능하다. 1과 같은 까닭으로 $0 \le c \le 1$인 $c$에서 $\mathbb{E}(U; M \le c) = \frac{3}{4}\mathbb{E}(M; M \le c)$를 보이면 된다. $0 \le t < c$이면 $P(U\chi_{\{U \le c\}} > t) = c - t$이므로 [[tonelli-fubini-theorem|토넬리 정리와 푸비니 정리]]의 (4)에 의해
$$
\begin{aligned}
&\mathbb{E}(U; U \le c) = \int_0^c (c - t)\,dt = \frac{c^2}{2}, \\
&\mathbb{E}(U^2; U \le c) \\
&\quad = \int_0^c 2t(c - t)\,dt = \frac{c^3}{3}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\mathbb{E}(U; M \le c) \\
&\quad = \mathbb{E}(U; U \le c)\,P(V \le c) \\
&\quad = \frac{c^3}{2}
\end{aligned}
$$
이다. 또 $V < U$인 부분과 $U < V$인 부분으로 나누고 작은 쪽을 먼저 적분하면
$$
\begin{aligned}
&\mathbb{E}(M; M \le c) \\
&\quad = 2\,\mathbb{E}(U \cdot U; U \le c) = \frac{2c^3}{3}
\end{aligned}
$$
이다. $\frac{3}{4} \cdot \frac{2c^3}{3} = \frac{c^3}{2}$이므로 등식이 성립한다.

**3.** $x$가 아래에서 $m$으로 갈 때 $F(m, x)$는 $\frac{1}{2}$로 가고 $F(m, m) = 1$이므로 뛰는 크기는 $\frac{1}{2}$이다. 최댓값이 $m$임을 알면 반의 확률로 $U$가 바로 그 최댓값이고, 나머지 반의 확률로 $U$는 $0$과 $m$ 사이에 고르게 놓인다. 이 섞임의 평균 $\frac{1}{2}m + \frac{1}{2} \cdot \frac{m}{2} = \frac{3m}{4}$이 2의 식이다.
:::

:::exercise[시간을 뒤집은 정상열]
확률변수열 $(X_n)$이 모든 $n$에서 $(X_1, \dots, X_n)$과 $(X_2, \dots, X_{n+1})$의 분포가 같을 때 정상열이라 하자. 확률변수열 $(X_n)$에 대하여 $\nu_n$을 $(X_n, X_{n-1}, \dots, X_1)$의 분포라 하자.

1. $(\nu_n)$이 일관된 분포의 열인 것은 정확히 $(X_n)$이 정상열일 때임을 보여라.
2. (L)이 성립하고 $(X_n)$이 정상열이면, 어떤 확률공간 위에 확률변수열 $(Z_n)$이 있어 모든 $n$에서 $(Z_n, \dots, Z_1)$과 $(X_1, \dots, X_n)$의 분포가 같음을 보여라. 이런 $(Z_n)$은 정상열임도 보여라.
3. $\{1, 2, 3\}$의 세 점에 확률을 $\frac{1}{3}$씩 주고, $X_1(\omega) = \omega$이고 $X_{n+1}$은 $X_n$의 값 $1, 2, 3$을 각각 $2, 3, 1$로 옮긴 값이라 하자. $(X_n)$이 정상열임을 보이고, (L)을 쓰지 않고 2의 $(Z_n)$을 만들어라. $(Z_1, Z_2)$와 $(X_1, X_2)$의 분포는 같은가?
:::

:::solution
좌표의 순서를 뒤집는 사상 $\mathbb{R}^n \to \mathbb{R}^n$은 연속이고 자신의 역이다. 그러므로 두 벡터의 분포가 같은 것은 좌표의 순서를 뒤집은 두 벡터의 분포가 같은 것과 같은 말이다.

**1.** $B \in \mathscr{B}(\mathbb{R}^n)$이라 하자. $\nu_{n+1}$은 $(X_{n+1}, X_n, \dots, X_1)$의 분포이므로
$$
\begin{aligned}
&\nu_{n+1}(\{a : (a_1, \dots, a_n) \in B\}) \\
&\quad = P\bigl((X_{n+1}, \dots, X_2) \in B\bigr)
\end{aligned}
$$
이다. 일관된다는 것은 모든 $n$과 $B$에서 이것이 $P((X_n, \dots, X_1) \in B)$와 같다는 것, 곧 $(X_{n+1}, \dots, X_2)$와 $(X_n, \dots, X_1)$의 분포가 같다는 것이다. 순서를 뒤집으면 이것은 정상열의 정의이다.

**2.** 1과 [[kolmogorov-extension-theorem|콜모고로프의 확장 정리]]의 (3)의 (i)에 의해, 모든 $n$에서 $(Z_1, \dots, Z_n)$의 분포가 $\nu_n$인 확률변수열 $(Z_n)$이 있다. $(Z_1, \dots, Z_n)$과 $(X_n, \dots, X_1)$의 분포가 같으므로 순서를 뒤집으면 $(Z_n, \dots, Z_1)$과 $(X_1, \dots, X_n)$의 분포가 같다.

이제 $(Z_1, \dots, Z_{n+1})$의 분포는 $(X_{n+1}, \dots, X_1)$의 분포이다. 첫 좌표를 버리면 $(Z_2, \dots, Z_{n+1})$의 분포는 $(X_n, \dots, X_1)$의 분포이고, 이것은 $(Z_1, \dots, Z_n)$의 분포이다. 따라서 $(Z_n)$은 정상열이다.

**3.** $1, 2, 3$을 $2, 3, 1$로 옮기는 사상을 $\tau$라 하자. $\tau$는 세 점의 전단사이므로 확률을 바꾸지 않고, $(X_2, \dots, X_{n+1})(\omega) = (X_1, \dots, X_n)(\tau(\omega))$이므로 두 벡터의 분포는 같다. 같은 확률공간에서 $Z_1(\omega) = \omega$, $Z_{n+1}(\omega) = \tau^{-1}(Z_n(\omega))$로 두자. $\eta = Z_n(\omega)$라 하면
$$
\begin{aligned}
&(Z_n, \dots, Z_1)(\omega) \\
&\quad = (\eta, \tau(\eta), \dots, \tau^{n-1}(\eta)) \\
&\quad = (X_1, \dots, X_n)(\eta)
\end{aligned}
$$
이다. $\omega$에 $\eta$를 짝짓는 사상도 전단사이므로 두 분포는 같다.

$(X_1, X_2)$는 $(1, 2), (2, 3), (3, 1)$을 확률 $\frac{1}{3}$씩으로 갖고 $(Z_1, Z_2)$는 $(1, 3), (2, 1), (3, 2)$를 그렇게 갖는다. 두 분포는 다르다. 정상열이라도 시간을 뒤집으면 다른 열이 될 수 있다.
:::

:::exercise[이진 자리를 홀수 번째와 짝수 번째로 나누기]
$(d_n)$이 어떤 확률공간 위의 공정한 동전의 열이라 하고
$$
A = \sum_{n=1}^{\infty} \frac{d_{2n-1}}{4^n}, \quad B = \sum_{n=1}^{\infty} \frac{d_{2n}}{4^n}
$$
로 둔다.

1. $A$와 $B$가 독립이고 같은 분포를 가짐을 보여라. 또 $0 \le x \le 1$인 모든 실수 $x$에서 $P(2A + B < x) = x$임을 보여라.
2. $F_A$가 연속임을 보여라.
3. (L)이 성립함을 설명하고, $P(A \in N) = 1$이고 $\lambda_{\mathbb{R}}(N) = 0$인 보렐 집합 $N$을 찾아라.
:::

:::solution
$0 \le d_n \le 1$이므로 두 급수는 모든 점에서 수렴하고 $0 \le A, B \le \frac{1}{3}$이다.

**1.** $A$는 $\sigma(d_{2n-1} : n \in \mathbb{N})$-가측이고 $B$는 $\sigma(d_{2n} : n \in \mathbb{N})$-가측이므로 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)의 (iii)에 의해 독립이다. $(d_{2n-1})$과 $(d_{2n})$은 모두 공정한 동전의 열이므로 모든 $n$에서 앞 $n$개의 분포가 같다. 실수 $c$에 대하여 $n$번째 항이 $x_n4^{-n}$인 급수가 수렴하고 합이 $c$ 이하인 실수열 $x$ 전체는 $\mathcal{B}_\infty$의 원소이다. [[kolmogorov-extension-theorem|콜모고로프의 확장 정리]]의 (1)의 (iii)을 이 집합에 쓰면 $P(A \le c) = P(B \le c)$이다.

또
$$
\begin{aligned}
2A + B &= \sum_{n=1}^{\infty} \Bigl(\frac{d_{2n-1}}{2^{2n-1}} + \frac{d_{2n}}{2^{2n}}\Bigr) \\
&= \sum_{n=1}^{\infty} d_n 2^{-n}
\end{aligned}
$$
이므로 [[coin-tosses-and-uniform-measure|무한 번의 동전 던지기와 고른 확률변수]]의 (1)에 의해 $P(2A + B < x) = x$이다.

**2.** 각 항이 $0$이나 $1$인 서로 다른 두 열 $(e_n)$, $(e'_n)$이 처음으로 갈라지는 번호를 $m$이라 하고 $e_m = 1$, $e'_m = 0$이라 하자. 그러면
$$
\begin{aligned}
&\sum_{n=1}^{\infty} \frac{e_n - e'_n}{4^n} \ge \frac{1}{4^m} - \sum_{n=m+1}^{\infty} \frac{1}{4^n} \\
&\quad = \frac{1}{4^m}\Bigl(1 - \frac{1}{3}\Bigr) > 0
\end{aligned}
$$
이다. 곧 $A$의 값이 같으면 홀수 번째 동전이 모두 같다. 따라서 실수 $x$에 대하여 $\{A = x\}$는 공집합이거나, 모든 $n$에서 $d_1, d_3, \dots, d_{2n-1}$의 값을 하나로 정한 사건에 포함된다. 그 사건의 확률은 $2^{-n}$이므로 $P(A = x) = 0$이다. [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (3)의 (iii)에 의해 $F_A$는 연속이다.

**3.** 공정한 동전의 열이 있는 확률공간이 있으므로 무한 번의 동전 던지기와 고른 확률변수의 (3)에 의해 (L)이 성립하고 $\lambda_{\mathbb{R}}$이 있다.

자연수 $n$에 대하여 $e_1, \dots, e_n$이 $0$이나 $1$일 때 $a = \sum_{i=1}^{n} e_i4^{-i}$으로 쓰이는 $a$마다 구간 $[a, a + \frac{1}{3 \cdot 4^n}]$을 잡고, 이런 $2^n$개의 구간의 합집합을 $N_n$이라 하자. 모든 점에서 $0 \le \sum_{i=n+1}^{\infty} d_{2i-1}4^{-i} \le \frac{1}{3 \cdot 4^n}$이므로 $A$의 값은 늘 $N_n$에 든다. $N = \bigcap_{n=1}^{\infty} N_n$은 닫힌집합의 교집합이므로 보렐 집합이고 $P(A \in N) = 1$이다. 닫힌구간 $[a, b]$는 모든 $\varepsilon > 0$에서 $[a, b + \varepsilon)$에 포함되므로 $\lambda_{\mathbb{R}}([a, b]) \le b - a$이고, 모든 $n$에서
$$
\lambda_{\mathbb{R}}(N) \le 2^n \cdot \frac{1}{3 \cdot 4^n} = \frac{1}{3 \cdot 2^n}
$$
이다. 따라서 $\lambda_{\mathbb{R}}(N) = 0$이다.

$F_A$가 연속이어도 $A$는 길이가 $0$인 집합 안에서만 값을 갖는다. $B$도 그렇다. 그런데 독립인 둘을 합친 $2A + B$는 고르게 놓인다.
:::

:::exercise[그래프를 두 방향으로 재기]
(L)이 성립한다고 하자. $[0, 1)$의 보렐 집합 위의 측도 $\lambda$와, 같은 σ-대수 위의 셈측도 $\nu$($\nu(E)$는 $E$의 원소의 개수, 무한집합이면 $\infty$)를 생각한다. $T : [0, 1) \to [0, 1)$가 보렐 가측일 때 $D = \{(x, y) : y = T(x)\}$라 하자.

1. $D$가 곱 σ-대수의 원소임을 보이고 $\int \nu(D_x)\,d\lambda(x)$를 구하라.
2. $C = \{y \in [0, 1) : \lambda(\{T = y\}) > 0\}$이 가산임을 보이고
   $$
   \int \lambda(D^y)\,d\nu(y) = \lambda(\{T \in C\})
   $$
   임을 보여라.
3. 두 반복적분이 같은 것은 정확히, 어떤 가산집합 $K$에서 $\lambda(\{T \in K\}) = 1$일 때임을 보여라. $T(x) = x$이면 두 값은 얼마인가?
4. 3의 $T(x) = x$가 토넬리 정리와 어긋나지 않는 까닭을 말하라.
:::

:::solution
**1.** $(x, y)$에서의 값이 $T(x)$인 함수와 $y$인 함수는 모두 곱 σ-대수에 대하여 가측이므로([[product-measure|곱 σ-대수와 곱측도]]의 (3)을 항등사상에 쓴다) 차 $T(x) - y$도 가측이고, $D$는 이것이 $0$인 점 전체이므로 곱 σ-대수의 원소이다. $x$마다 $D_x = \{T(x)\}$이므로 $\nu(D_x) = 1$이고 적분은 $\lambda([0, 1)) = 1$이다.

**2.** 자연수 $n$에 대하여 $C_n = \{y : \lambda(\{T = y\}) > \frac{1}{n}\}$으로 두자. $y$가 다르면 $\{T = y\}$는 서로소이고 전체의 측도가 $1$이므로 $C_n$의 원소는 $n$개보다 적다. $C = \bigcup_{n=1}^{\infty} C_n$은 실수의 유한집합의 합집합이므로, $C_1, C_2, \dots$의 원소를 작은 것부터 차례로 늘어놓아 번호를 붙일 수 있다. 곧 $C$는 가산이고 보렐 집합이다.

$D^y = \{T = y\}$이고 $\lambda$는 유한 측도이므로 $y$에서의 값이 $\lambda(D^y)$인 함수는 가측이다(같은 항목의 (2)의 (ii)). 이 함수는 $C$ 밖에서 $0$이다. $C_n$은 유한집합이므로
$$
\begin{aligned}
&\int_{C_n} \lambda(D^y)\,d\nu(y) \\
&\quad = \sum_{y \in C_n} \lambda(\{T = y\}) \\
&\quad = \lambda(\{T \in C_n\})
\end{aligned}
$$
이다. $C_n$은 $C$로 증가하므로 $n$을 키우면 왼쪽은 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해 $\int \lambda(D^y)\,d\nu(y)$로, 오른쪽은 측도의 연속성에 의해 $\lambda(\{T \in C\})$로 간다.

**3.** 두 값이 같으면 $\lambda(\{T \in C\}) = 1$이므로 $K = C$로 두면 된다. 거꾸로 그런 $K$가 있다고 하자. $y \in K - C$이면 $\lambda(\{T = y\}) = 0$이고 $K - C$는 가산이므로 $\lambda(\{T \in K - C\}) = 0$이다. 따라서 $1 = \lambda(\{T \in K\}) \le \lambda(\{T \in C\}) \le 1$이고 두 값은 같다.

$T(x) = x$이면 $\{T = y\} = \{y\}$이고 모든 $\varepsilon > 0$에서 $\lambda(\{y\}) \le \varepsilon$이므로 $C = \emptyset$이다. 두 값은 $1$과 $0$이다.

**4.** [[tonelli-fubini-theorem|토넬리 정리와 푸비니 정리]]는 두 측도가 σ-유한일 것을 가정한다. $\nu(K_j) < \infty$이면 $K_j$는 유한집합이므로, 이런 $K_j$의 증가하는 열의 합집합은 2와 같은 방법으로 가산이고 $\lambda$의 값이 $0$이다. $\lambda([0, 1)) = 1$이므로 그 합집합은 $[0, 1)$이 될 수 없다. 곧 $\nu$는 σ-유한이 아니다.
:::
