---
title: 두브의 Lᵖ 부등식
title_en: "Doob's L^p Inequality"
aliases: ["하방 마팅게일의 최댓값의 Lᵖ 부등식", "두브의 L2 부등식", "Doob's L^p maximal inequality", "Doob L2 inequality"]
kind: theorem
field: probability
msc: ["60G42", "60E15", "26D15"]
level: grad
summary: "지금까지의 최댓값의 거듭제곱을 마지막 값과 변환의 합으로 막는 실수의 부등식을 증명하고, 기댓값을 잡아 0 이상인 하방 마팅게일의 최댓값의 Lᵖ 반노름이 마지막 값의 Lᵖ 반노름의 상수배 이하임을 얻는다. 시각에 끝이 없는 마팅게일의 상한에 대한 부등식과, 지수가 1이면 그런 상수가 없음을 보이는 예를 덧붙인다."
requires: [filtration-and-martingale, martingale-transform, probability-space, lp-seminorm-on-a-probability-space, weighted-am-gm-inequality, real-power, extended-nonnegative-reals, linearity-of-the-measure-integral, monotone-convergence-theorem-for-integrals, markov-inequality-and-null-integral, finite-sum-of-reals]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 3.1절 Theorem 3.5 (p.106), Remark 3.6 (p.106–107), Theorem 3.5 의 증명, Corollary 3.7 (p.107)"
    checked: original
    note: "출처는 최댓값의 부등식에 지수를 곱해 적분하고 푸비니 정리로 적분의 순서를 바꾸어 증명한다. 이 항목은 점마다 성립하는 실수의 부등식 (1)에서 기댓값을 잡는 길을 쓰며 푸비니 정리를 쓰지 않는다. Corollary 3.7 은 증명이 연습으로 남아 있고 이 항목의 (4)에 해당한다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/Martingale/OptionalStopping.lean:136–142"
    checked: original
    note: "라이브러리의 이 자리에는 최댓값의 부등식만 있고, 그 주석은 Lᵖ 부등식을 앞으로 증명할 것으로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---
:::statement
확률공간과 기댓값은 [[probability-space|확률공간과 확률변수]]의 것이고, 여과, 마팅게일, 하방 마팅게일은 [[filtration-and-martingale|여과와 마팅게일]]의 것이다. $\mathcal{L}^p(P)$, $\lVert \cdot \rVert_p$와 $r > 0$일 때의 약속 $0^r = 0$은 [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 것이며, 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이다. 아래에서 $p$는 $1$보다 큰 실수이고 $q = p/(p - 1)$, 곧 $1/p + 1/q = 1$이다. $k$, $n$은 $0$ 이상인 정수이고, $[0, \infty]$의 상한은 [[extended-nonnegative-reals|0 이상인 확장된 실수]]의, 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. $(\Omega, \mathcal{F}, P)$는 확률공간, $(\mathcal{F}_n)_{n \ge 0}$은 $\mathcal{F}$의 여과이다.

다음이 성립한다.

1. (실수의 부등식) $s_0, \dots, s_n$이 $0$ 이상인 실수이고 $0 \le k \le n$에서 $x_k = \max\{s_0, \dots, s_k\}$라 하자. 그러면
   $$
   \begin{aligned}
   &\frac{p - 1}{p}\,x_n^p + \frac{1}{p}\,s_0^p \\
   &\quad \le x_n^{p-1}s_n \\
   &\qquad - \sum_{k=1}^{n} x_{k-1}^{p-1}(s_k - s_{k-1})
   \end{aligned}
   $$
   이다.
2. (**두브의 Lᵖ 부등식**) $(S_n)$이 하방 마팅게일이고 모든 $S_n \ge 0$이며 모든 $S_n \in \mathcal{L}^p(P)$라 하자. $S_n^* = \max_{0 \le k \le n} S_k$로 두면 $S_n^* \in \mathcal{L}^p(P)$이고
   $$
   \lVert S_n^* \rVert_p \le \frac{p}{p - 1}\,\lVert S_n \rVert_p
   $$
   이다. $p = 2$이면 $\mathbb{E}((S_n^*)^2) \le 4\,\mathbb{E}(S_n^2) - 2\,\mathbb{E}(S_0^2)$이다.
3. (마팅게일) $(M_n)$이 마팅게일이고 모든 $M_n \in \mathcal{L}^p(P)$이면 모든 $n$에서
   $$
   \begin{aligned}
   &\Bigl\lVert \max_{0 \le k \le n} |M_k| \Bigr\rVert_p \\
   &\quad \le \frac{p}{p - 1}\,\lVert M_n \rVert_p
   \end{aligned}
   $$
   이다.
4. (모든 시각의 상한) (3)에서 모든 $n$에 대하여 $\lVert M_n \rVert_p \le C$인 실수 $C$가 있다고 하자. 거의 확실히 $\{|M_n| : n \ge 0\}$은 위로 유계이다. 유계인 점에서 그 상한, 나머지에서 $0$인 확률변수를 $M^*$이라 하면 $M^* \in \mathcal{L}^p(P)$이고
   $$
   \lVert M^* \rVert_p \le \frac{p}{p - 1}\,C
   $$
   이다.
:::

:::english
Let $p > 1$ be real and $q = p/(p - 1)$, so $1/p + 1/q = 1$; $0^r = 0$ for $r > 0$, and $k, n$ are nonnegative integers. Let $(\Omega, \mathcal{F}, P)$ be a probability space with a filtration $(\mathcal{F}_n)_{n \ge 0}$.

1. Let $s_0, \dots, s_n$ be nonnegative reals and $x_k = \max\{s_0, \dots, s_k\}$ for $0 \le k \le n$. Then $\frac{p-1}{p}x_n^p + \frac{1}{p}s_0^p \le x_n^{p-1}s_n - \sum_{k=1}^{n} x_{k-1}^{p-1}(s_k - s_{k-1})$.
2. (**Doob's L^p inequality**) Let $(S_n)$ be a submartingale with every $S_n \ge 0$ and every $S_n \in \mathcal{L}^p(P)$, and put $S_n^* = \max_{0 \le k \le n} S_k$. Then $S_n^* \in \mathcal{L}^p(P)$ and $\lVert S_n^* \rVert_p \le \frac{p}{p-1}\lVert S_n \rVert_p$. For $p = 2$, $\mathbb{E}((S_n^*)^2) \le 4\mathbb{E}(S_n^2) - 2\mathbb{E}(S_0^2)$.
3. If $(M_n)$ is a martingale with every $M_n \in \mathcal{L}^p(P)$, then $\lVert \max_{0 \le k \le n} |M_k| \rVert_p \le \frac{p}{p-1}\lVert M_n \rVert_p$ for all $n$.
4. In (3) suppose there is a real $C$ with $\lVert M_n \rVert_p \le C$ for all $n$. Then almost surely $\{|M_n| : n \ge 0\}$ is bounded above. Let $M^*$ be the random variable equal to the supremum where the set is bounded and $0$ elsewhere. Then $M^* \in \mathcal{L}^p(P)$ and $\lVert M^* \rVert_p \le \frac{p}{p-1}C$.
:::

## 직관

등산을 하면서 지금까지의 최고 높이를 적는다고 합시다. 최고 기록은 내려가지 않으므로 마지막 높이보다 훨씬 클 수 있습니다. 길이 공평하거나 위로 기운 마팅게일의 길이라면, 높은 곳에 한 번 이른 뒤 그 아래로 내려온 경우가 있어도 그만큼 더 올라간 경우가 있어 평균을 맞춥니다. $p > 1$이고 크기를 $L^p$ 반노름으로 재면 최고 기록의 크기가 마지막 높이의 크기의 $p/(p - 1)$배로 막힌다는 것이 (2)입니다.

(1)은 확률이 없는 부등식입니다. 오른쪽의 합은 시각 $k$의 판에 그때까지의 최고 기록의 $p - 1$제곱을 걸어 얻은 이득입니다. 하방 마팅게일에서 이 이득의 평균은 $0$ 이상이므로, 기댓값을 잡으면 그 항을 지워도 부등식이 남습니다. 남는 것은 최고 기록과 마지막 값의 곱의 기댓값이고 횔더 부등식으로 떼어 냅니다.

상수 $p/(p - 1)$은 $p$가 $1$에 가까워지면 한없이 커집니다. 아래의 반례에서 보듯이 $p = 1$에서는 어떤 상수로도 막을 수 없습니다. [[square-bounded-martingales|제곱의 평균이 유계인 마팅게일]]의 (2)에서 본 부등식은 $p = 2$인 경우입니다.

## 증명

:::idea
(1)은 $n$에 관한 귀납법이다. 시각이 하나 늘 때 두 쪽이 늘어나는 양을 견준다. 최댓값이 바뀌지 않으면 둘 다 그대로이고, 바뀌면 새 최댓값이 곧 새 항이므로 영 부등식 하나가 된다. (2)에서는 (1)에 하방 마팅게일을 넣고 기댓값을 잡는다.
:::

:::hint
(1)의 오른쪽을 $R_n$이라 하고 $R_{n+1} - R_n$을 계산해 보라. 항 셋이 하나로 모인다.
:::

:::hint
(2)에서 $(S_{k-1}^*)^{p-1}$을 판돈으로 보라. 이 판돈은 예측가능하고 $\mathcal{L}^q(P)$에 든다.
:::

:::proof
**(1)** 왼쪽을 $L_n$, 오른쪽을 $R_n$이라 하자. $n = 0$이면 $x_0 = s_0$이므로 둘 다 $s_0^p$이다. 시각 $n + 1$까지 주어졌다고 하면
$$
\begin{aligned}
&R_{n+1} - R_n \\
&\quad = x_{n+1}^{p-1}s_{n+1} - x_n^{p-1}s_n \\
&\qquad - x_n^{p-1}(s_{n+1} - s_n) \\
&\quad = (x_{n+1}^{p-1} - x_n^{p-1})\,s_{n+1}, \\
&L_{n+1} - L_n \\
&\quad = \frac{p - 1}{p}\,(x_{n+1}^p - x_n^p)
\end{aligned}
$$
이다. $x_{n+1} = x_n$이면 둘 다 $0$이다. $x_{n+1} \ne x_n$이면 $x_{n+1} = s_{n+1}$이므로 첫째 값은 $x_{n+1}^p - x_n^{p-1}x_{n+1}$이다. [[weighted-am-gm-inequality|가중 산술–기하 평균 부등식과 횔더 부등식]]의 (3)을 $x_{n+1}$과 $x_n^{p-1}$에 쓰면 $(p - 1)q = p$이므로
$$
x_{n+1}x_n^{p-1} \le \frac{1}{p}\,x_{n+1}^p + \frac{p - 1}{p}\,x_n^p
$$
이고, 따라서 $R_{n+1} - R_n \ge L_{n+1} - L_n$이다. 귀납법으로 모든 $n$에서 $L_n \le R_n$이다.

**(2)** $0 \le S_k^* \le S_0 + \dots + S_k$이므로 확률공간 위의 Lᵖ 반노름의 (2)에 의해 $S_k^* \in \mathcal{L}^p(P)$이다. $H_k = (S_{k-1}^*)^{p-1}$($k \ge 1$)은 $0$ 이상이고 $\mathcal{F}_{k-1}$-가측이며, $H_k^q = (S_{k-1}^*)^p$이므로 $\mathcal{L}^q(P)$에 든다. [[martingale-transform|마팅게일 변환]]의 (2)에 의해 $((H \cdot S)_n)$은 하방 마팅게일이고, $0$에서 시작하므로 $\mathbb{E}((H \cdot S)_n) \ge 0$이다. 점마다 $s_k = S_k$로 두고 (1)을 쓰면 오른쪽의 합이 $(H \cdot S)_n$이므로 [[linearity-of-the-measure-integral|적분의 선형성과 단조성]]에 의해
$$
\begin{aligned}
&\frac{p - 1}{p}\,\mathbb{E}\bigl((S_n^*)^p\bigr) + \frac{1}{p}\,\mathbb{E}(S_0^p) \\
&\quad \le \mathbb{E}\bigl((S_n^*)^{p-1}S_n\bigr)
\end{aligned}
$$
이다. $a = \lVert S_n^* \rVert_p$라 하면 확률공간 위의 Lᵖ 반노름의 (1)에 의해 오른쪽은 $a^{p/q}\,\lVert S_n \rVert_p = a^{p-1}\,\lVert S_n \rVert_p$ 이하이다. 따라서 $\frac{p-1}{p}a^p \le a^{p-1}\lVert S_n \rVert_p$이고, $a > 0$이면 $a^{p-1}$로 나누어 부등식을 얻는다. $a = 0$이면 부등식은 분명하다.

$p = 2$이면 $S_n^*S_n \le \frac{1}{4}(S_n^*)^2 + S_n^2$이므로 위의 부등식에서
$$
\begin{aligned}
&\frac{1}{4}\,\mathbb{E}\bigl((S_n^*)^2\bigr) \\
&\quad \le \mathbb{E}(S_n^2) - \frac{1}{2}\,\mathbb{E}(S_0^2)
\end{aligned}
$$
이고, $4$를 곱하면 된다.

**(3)** 여과와 마팅게일의 (2)에 의해 $(|M_n|)$은 $0$ 이상인 하방 마팅게일이고 $\lVert\, |M_n|\, \rVert_p = \lVert M_n \rVert_p$이므로 (2)를 쓴다.

**(4)** $G_n = \max_{0 \le k \le n} |M_k|$라 하고 $G$를 $[0, \infty]$에서의 $|M_n|$들의 상한, $G'$을 $G_n^p$들의 상한이라 하자. $(G_n^p)$은 커지는 열이므로 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)과 (3)에 의해
$$
\mathbb{E}(G') = \lim_{n \to \infty} \mathbb{E}(G_n^p) \le \Bigl(\frac{p\,C}{p - 1}\Bigr)^p
$$
이다. [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (2)에 의해 거의 확실히 $G' < \infty$이다. $G'(\omega)$가 유한한 것은 $G_n(\omega)$들이 유계인 것과 같고, 그때 $G'(\omega) = G(\omega)^p = M^*(\omega)^p$이다. 나머지 점에서는 $M^* = 0$이므로 $\mathbb{E}((M^*)^p) \le \mathbb{E}(G')$이다.
:::

## 예시와 반례

:::example[작은 수로 확인하는 (1)]
$p = 2$이고 $s_0 = 1$, $s_1 = 3$, $s_2 = 2$라 합시다. $x_0 = 1$, $x_1 = x_2 = 3$입니다. 왼쪽은 $9/2 + 1/2 = 5$이고, 오른쪽은 $3 \cdot 2 - (1 \cdot 2 + 3 \cdot (-1)) = 7$입니다. 차이 $2$는 시각 $1$에서 생깁니다. 그때 오른쪽은 $(3 - 1) \cdot 3 = 6$, 왼쪽은 $(9 - 1)/2 = 4$만큼 늘어납니다.
:::

:::example[동전 던지기의 걸음에 쓰기]
확률 $1/2$씩으로 $1$과 $-1$인 독립인 항의 합 $S_n$($S_0 = 0$)에서는 $\mathbb{E}(S_n^2) = n$이므로 $\mathbb{E}(\max_{k \le n} S_k^2) \le 4n$입니다. $n$걸음 동안의 가장 먼 거리도 평균적으로 $\sqrt{n}$의 상수배 안에 있습니다.
:::

:::counterexample[지수가 1이면 상수로 막을 수 없는 마팅게일]
$\Omega = \mathbb{N}$, $P(\{j\}) = 2^{-j}$이고 $M_n$을 $j > n$이면 $2^n$, $j \le n$이면 $0$인 함수라 합시다. 여과와 마팅게일의 예에서 본 마팅게일이고 $\mathbb{E}(|M_n|) = 1$입니다. $j \le n$이면 $\max_{k \le n} M_k(j) = 2^{j-1}$이고 $j > n$이면 $2^n$이므로
$$
\begin{aligned}
&\mathbb{E}\Bigl(\max_{0 \le k \le n} M_k\Bigr) \\
&\quad = \sum_{j=1}^{n} 2^{-j}2^{j-1} + 2^{-n}2^n \\
&\quad = \frac{n}{2} + 1
\end{aligned}
$$
입니다. $n$과 함께 한없이 커지므로 $\mathbb{E}(|M_n|)$의 상수배로 막을 수 없습니다.
:::

## 확인 질문

:::check[(2)에서 $S_n \ge 0$이라는 가정을 빼면 어떻게 되는가?]
$S_n = -1/(n + 1)$인 상수함수의 열은 하방 마팅게일이고 $|S_0| = 1$이 가장 큽니다. $\max_{k \le n} |S_k| = 1$인데 $|S_n| = 1/(n + 1)$이므로 절댓값의 최댓값을 마지막 값으로 막을 수 없습니다. 마팅게일이면 $(|M_n|)$이 하방 마팅게일이어서 이런 일이 없습니다.
:::

:::check[반례의 마팅게일에 (4)를 쓸 수 없는 까닭은?]
$p > 1$이면 $\mathbb{E}(M_n^p) = 2^{np}2^{-n}$이 한없이 커져 $\lVert M_n \rVert_p$를 막는 $C$가 없습니다. 그래도 (3)은 각 $n$에서 성립합니다.
:::
