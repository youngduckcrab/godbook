---
title: 에드워즈–소칼 결합
title_en: The Edwards–Sokal Coupling
aliases: [에드워즈-소칼 결합, 에드워즈–소칼 결합, 포츠 모형, Edwards-Sokal coupling, Potts model, FK representation]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "60K35"]
level: undergrad
summary: 꼭짓점의 색과 변의 열림을 함께 뽑는 하나의 확률이 있어, 색만 보면 이징 모형이나 포츠 모형이고 변만 보면 무작위 덩어리 모형이다. 두 스핀의 상관은 두 점이 열린 변으로 이어질 확률과 같다.
requires: [random-cluster-model, ising-model-on-a-finite-graph, ising-boundary-monotonicity, finite-gibbs-distribution, product-of-finite-sums, conditional-probability, uniform-distribution, exponential-function]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.1.1절의 Potts model, p.4, 1.2.2절, Proposition 1.2, Proposition 1.3, Exercise 5, p.9, Exercise 6, Corollary 1.4, p.10"
    checked: original
    note: "출처는 포츠 모형의 스핀을 단체의 꼭짓점인 단위벡터로 두어 β = −((q−1)/q)·ln(1−p) 이고, 상관을 내적으로 적는다. 여기서는 색이 같은지만 보는 가중치를 써서 p = 1 − exp(−K) 이다. 출처는 Proposition 1.3의 증명을 Exercise 6으로 남긴다. (3)의 등식은 출처의 (1.5), (1.6)을 색이 같을 확률로 적은 것이다. (2)의 (ii)는 Exercise 5가 묻는 것이다. 확인 질문 '외부장이 0 이고 바깥이 자유로운 이징 모형에서 두 스핀의 상관이 0 이상인 까닭을 이 정리로 말하면?'의 답은 Corollary 1.4 다음의 글과 같은 발상이다."
  - ref: duminil-copin-sixty-years-percolation
    loc: "2.1절, p.7"
    checked: original
    note: "출처는 이 결합을 에드워즈–소칼 결합이라 부르고, 덩어리마다 색을 고르게 뽑으면 포츠 모형이 된다는 것을 말로 설명한다. 증명은 싣지 않는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이고 $K : E \to \mathbb{R}$는 모든 변에서 $K_e \ge 0$인 함수이다. $C$는 원소가 $q$개인 유한집합이고 $q \ge 2$이다. $C$의 원소를 **색**이라 한다. $W \subseteq V$이고 $c \in C$이다. $k_W(\omega)$, $W$를 묶은 [[random-cluster-model|무작위 덩어리 모형]] $\varphi^W_{G;p,q}$, $x \leftrightarrow y$는 그 항목의 것이고, 변마다
$$
p_e = 1 - \exp(-K_e)
$$
로 둔다. $0 \le p_e < 1$이다. $x$와 이어진 $W$의 점이 있으면 $x \leftrightarrow W$로 쓴다.

**포츠 모형.** 모든 $x \in W$에서 $s_x = c$인 $s \in C^V$ 전체의 집합을 $C^V_W$라 하자. $W = \emptyset$이면 $C^V_W = C^V$이다. $s \in C^V_W$에 $s_x = s_y$인 변 $\{x, y\}$의 $K_{xy}$를 모두 더한 수의 $\exp$를 가중치로 주어 얻는 $C^V_W$ 위의 확률을 $\pi^W$로 쓰고, $W$의 색을 $c$로 정한 **포츠 모형**(Potts model)이라 한다.

**함께 뽑기.** $s \in C^V_W$와 $\omega \in \{0, 1\}^E$에 대하여, 열린 변의 두 끝의 색이 늘 같으면 $s$와 $\omega$가 **맞는다**고 한다. 맞는 순서쌍 $(s, \omega)$에는
$$
\prod_{\substack{e \in E \\ \omega(e) = 1}}p_e\prod_{\substack{e \in E \\ \omega(e) = 0}}(1 - p_e)
$$
를, 맞지 않는 순서쌍에는 $0$을 가중치로 주어 얻는 $C^V_W \times \{0, 1\}^E$ 위의 확률을 $\mathbf{P}$로 쓰고 **에드워즈–소칼 결합**(Edwards–Sokal coupling)이라 한다. 다음이 성립한다.

1. (두 주변 분포) $\mathbf{P}$에서 $s$의 분포는 $\pi^W$이고 $\omega$의 분포는 $\varphi^W_{G;p,q}$이다.
2. (조건부 분포)
   - (i) $\varphi^W(\omega) > 0$이면, $\omega$가 주어졌을 때 $s$의 조건부 분포는 $\omega$와 맞는 $C^V_W$의 원소 전체 위의 균등 분포이다. 곧 $W$와 만나는 덩어리의 색은 $c$이고, 다른 덩어리마다 한 색을 균등하게, 서로 독립으로 고른 것이다.
   - (ii) $s$가 주어졌을 때 $\omega$의 조건부 분포에서는 변들이 독립이고, 변 $\{x, y\}$는 $s_x = s_y$이면 확률 $p_{xy}$로 열리고 $s_x \ne s_y$이면 닫힌다.
3. (색이 같을 확률) $x$, $y \in V$라 하자. $W = \emptyset$이면
   $$
   \begin{aligned}
   &\pi^\emptyset(s_x = s_y) \\
   &\quad = \frac{1}{q} + \Bigl(1 - \frac{1}{q}\Bigr)\varphi_{G;p,q}(x \leftrightarrow y)
   \end{aligned}
   $$
   이고, $W \ne \emptyset$이면
   $$
   \begin{aligned}
   &\pi^W(s_x = c) \\
   &= \frac{1}{q} + \Bigl(1 - \frac{1}{q}\Bigr)\varphi^W_{G;p,q}(x \leftrightarrow W)
   \end{aligned}
   $$
   이다.
4. (이징 모형) $J : E \to \mathbb{R}$가 모든 변에서 $J_e \ge 0$이고 $p_e = 1 - \exp(-2J_e)$라 하자. $\langle\,\cdot\,\rangle_{G;J,0}$은 외부장이 $0$인 [[ising-model-on-a-finite-graph|이징 모형]]의 기댓값이다. 모든 $x$, $y \in V$에서
   $$
   \langle\sigma_x\sigma_y\rangle_{G;J,0} = \varphi_{G;p,2}(x \leftrightarrow y)
   $$
   이다. $U$가 $V$와 다른, 공집합이 아닌 $V$의 부분집합이고 $W = V - U$이면, 외부장이 $0$이고 [[ising-boundary-monotonicity|플러스 경계 조건]]을 준 $U$ 위의 이징 모형에서 모든 $x \in U$에 대하여
   $$
   \langle\sigma_x\rangle^+_U = \varphi^W_{G;p,2}(x \leftrightarrow W)
   $$
   이다.
:::

:::english
Let $G = (V, E)$ be a graph and $K : E \to \mathbb{R}$ a function with $K_e \ge 0$ for every edge. Let $C$ be a finite set with $q$ elements, $q \ge 2$; its elements are called **colours**. Let $W \subseteq V$ and $c \in C$. The number $k_W(\omega)$, the random-cluster model $\varphi^W_{G;p,q}$ with $W$ wired and $x \leftrightarrow y$ are as defined earlier, and for each edge put
$$
p_e = 1 - \exp(-K_e).
$$
Then $0 \le p_e < 1$. If some point of $W$ is connected to $x$, write $x \leftrightarrow W$.

**The Potts model.** Let $C^V_W$ be the set of all $s \in C^V$ with $s_x = c$ for every $x \in W$. If $W = \emptyset$, then $C^V_W = C^V$. The probability on $C^V_W$ obtained by giving $s$ the weight $\exp$ of the sum of $K_{xy}$ over all edges $\{x, y\}$ with $s_x = s_y$ is written $\pi^W$ and called the **Potts model** with the colour of $W$ fixed to be $c$.

**Drawing both.** For $s \in C^V_W$ and $\omega \in \{0, 1\}^E$, say that $s$ and $\omega$ are **compatible** if the two ends of every open edge have the same colour. Give a compatible pair $(s, \omega)$ the weight
$$
\prod_{\substack{e \in E \\ \omega(e) = 1}}p_e\prod_{\substack{e \in E \\ \omega(e) = 0}}(1 - p_e)
$$
and other pairs the weight $0$. The resulting probability on $C^V_W \times \{0, 1\}^E$ is written $\mathbf{P}$ and called the **Edwards–Sokal coupling**. The following hold.

1. (The two marginals) Under $\mathbf{P}$ the distribution of $s$ is $\pi^W$ and the distribution of $\omega$ is $\varphi^W_{G;p,q}$.
2. (Conditional distributions)
   - (i) If $\varphi^W(\omega) > 0$, then the conditional distribution of $s$ given $\omega$ is uniform on the elements of $C^V_W$ compatible with $\omega$. That is, clusters meeting $W$ have colour $c$, and each other cluster receives one colour, uniformly and independently.
   - (ii) In the conditional distribution of $\omega$ given $s$ the edges are independent, and an edge $\{x, y\}$ is open with probability $p_{xy}$ if $s_x = s_y$ and closed if $s_x \ne s_y$.
3. (Probability of equal colours) Let $x$, $y \in V$. If $W = \emptyset$, then
   $$
   \begin{aligned}
   &\pi^\emptyset(s_x = s_y) \\
   &\quad = \frac{1}{q} + \Bigl(1 - \frac{1}{q}\Bigr)\varphi_{G;p,q}(x \leftrightarrow y),
   \end{aligned}
   $$
   and if $W \ne \emptyset$, then
   $$
   \begin{aligned}
   &\pi^W(s_x = c) \\
   &= \frac{1}{q} + \Bigl(1 - \frac{1}{q}\Bigr)\varphi^W_{G;p,q}(x \leftrightarrow W).
   \end{aligned}
   $$
4. (The Ising model) Let $J : E \to \mathbb{R}$ satisfy $J_e \ge 0$ for every edge and let $p_e = 1 - \exp(-2J_e)$. Let $\langle\,\cdot\,\rangle_{G;J,0}$ be the expectation of the Ising model with zero external field. For all $x$, $y \in V$
   $$
   \langle\sigma_x\sigma_y\rangle_{G;J,0} = \varphi_{G;p,2}(x \leftrightarrow y).
   $$
   If $U$ is a nonempty subset of $V$ different from $V$ and $W = V - U$, then in the Ising model on $U$ with zero external field and plus boundary condition, for every $x \in U$
   $$
   \langle\sigma_x\rangle^+_U = \varphi^W_{G;p,2}(x \leftrightarrow W).
   $$
:::

## 직관

스핀이 같은 두 이웃 사이에만 확률 $p$로 다리를 놓습니다. 다리로 이어진 점들은 스핀이 모두 같습니다. 이제 스핀을 지우고 다리만 남겨도, 덩어리마다 색을 새로 뽑으면 처음과 같은 분포의 스핀 배열을 얻습니다.

이 결합은 상관을 그림으로 바꿉니다. 두 점이 이어져 있으면 스핀이 같고, 이어져 있지 않으면 스핀이 서로 독립으로 균등하게 뽑힙니다. $q = 2$에서는 이어지지 않은 쪽의 기여가 평균에서 상쇄되므로, 두 스핀의 곱의 평균은 이어질 확률 그 자체입니다. 바깥을 $+1$로 붙든 상자에서 원점의 자화는 원점이 바깥과 이어질 확률입니다. 자발 자화가 양수인지 묻는 것이 끝없이 이어지는 덩어리가 있는지 묻는 것으로 바뀝니다.

$K_e \ge 0$이 필요한 것은 $p_e$가 확률이어야 하기 때문입니다. 이웃한 스핀이 다르기를 바라는 상호작용에서는 이 결합을 쓸 수 없습니다.

## 증명

:::idea
순서쌍의 가중치를 한쪽에 대하여 더한다. $\omega$에 대하여 더하면 변마다 $1$이나 $\exp(-K_e)$가 나오고, $s$에 대하여 더하면 색을 정할 수 있는 덩어리마다 $q$가 나온다.
:::

:::hint
$s_x = s_y$이면 $1 = p_e + (1 - p_e)$이고, $s_x \ne s_y$이면 닫힌 경우만 남아 $1 - p_e = \exp(-K_e)$이다.
:::

:::proof
순서쌍의 가중치를 $w(s, \omega)$로 쓴다. 모든 변이 닫힌 배열은 모든 $s$와 맞고 그 가중치가 양수이므로 확률 $\mathbf{P}$가 정해진다.

**(1)** $s \in C^V_W$를 고정하고 $\omega$에 대하여 더하자. 가중치는 변마다의 인수의 곱이므로, [[product-of-finite-sums|유한 합의 곱]]의 전개에 의해 합은 변마다의 합의 곱이다. 변 $e = \{x, y\}$의 합은 $s_x = s_y$이면 $p_e + (1 - p_e) = 1$이고, $s_x \ne s_y$이면 $1 - p_e = \exp(-K_e)$이다. 어느 경우에나 이것은 $\exp(-K_e)$에, $s_x = s_y$이면 $\exp(K_e)$를, 아니면 $1$을 곱한 수이다. 따라서
$$
\begin{aligned}
&\sum_\omega w(s, \omega) \\
&= \exp\Bigl(-\sum_{e \in E}K_e\Bigr)\cdot(\pi^W\text{의 가중치})
\end{aligned}
$$
이고, 앞의 인수는 $s$에 따라 달라지지 않는다. 그러므로 $s$의 분포는 $\pi^W$이다.

$\omega$를 고정하고 $s$에 대하여 더하자. $s$가 $\omega$와 맞는 것은 정확히 $s$가 $\omega$의 덩어리마다 상수일 때이다. $s \in C^V_W$이면 $W$와 만나는 덩어리의 색은 $c$이고, 다른 덩어리의 색은 마음대로 정할 수 있다. 따라서 맞는 $s$의 개수는 $W = \emptyset$이면 $q^{k(\omega)}$이고 $W \ne \emptyset$이면 $q^{k_W(\omega) - 1}$이다. $q^{-1}$은 $\omega$에 따라 달라지지 않으므로 $\sum_s w(s, \omega)$는 $\varphi^W_{G;p,q}$의 가중치의 상수배이다.

**(2)** (i) $\omega$를 고정하면 $w(s, \omega)$는 맞는 모든 $s$에서 같은 수이다. 맞는 $s$는 $W$와 만나지 않는 덩어리마다 색을 하나씩 정하는 것과 일대일로 대응하므로, 그 위의 균등 분포는 덩어리마다 독립으로 균등하게 고르는 것이다. (ii) $s$를 고정하면 $w(s, \omega)$는 변마다의 인수의 곱이고, 인수는 $s_x = s_y$이면 열릴 때 $p_e$, 닫힐 때 $1 - p_e$이고, $s_x \ne s_y$이면 열릴 때 $0$, 닫힐 때 $1 - p_e > 0$이다. 합으로 나누면 된다.

**(3)** $W = \emptyset$이라 하자. (2)의 (i)에 의해 $\omega$가 주어졌을 때 $s_x = s_y$일 확률은 $x \leftrightarrow y$이면 $1$이고, 아니면 두 덩어리의 색이 독립이고 균등하므로 $\frac{1}{q}$이다. $\omega$에 대하여 평균하면
$$
\begin{aligned}
&\varphi(x \leftrightarrow y) + \frac{1}{q}\bigl(1 - \varphi(x \leftrightarrow y)\bigr) \\
&\quad = \frac{1}{q} + \Bigl(1 - \frac{1}{q}\Bigr)\varphi(x \leftrightarrow y)
\end{aligned}
$$
이다. $W \ne \emptyset$이면 $s_x = c$일 조건부 확률이 $x \leftrightarrow W$일 때 $1$, 아니면 $\frac{1}{q}$이므로 같은 계산을 한다.

**(4)** $C = \{-1, 1\}$, $c = 1$, $K_e = 2J_e$로 둔다. $\sigma_x\sigma_y$는 $\sigma_x = \sigma_y$이면 $1$, 아니면 $-1$이므로 $\exp(J_e\sigma_e)$는 $\exp(-J_e)$에, $\sigma_x = \sigma_y$이면 $\exp(2J_e)$를, 아니면 $1$을 곱한 수이다. 따라서 $\pi^\emptyset = \mu_{G;J,0}$이고, (3)에서
$$
\begin{aligned}
\langle\sigma_x\sigma_y\rangle &= 2\pi^\emptyset(\sigma_x = \sigma_y) - 1 \\
&= \varphi_{G;p,2}(x \leftrightarrow y)
\end{aligned}
$$
이다. $W = V - U$이면 $\pi^W$는 $W$의 스핀이 모두 $1$이라는 조건을 준 $\mu_{G;J,0}$이다. 유한 그래프 위의 이징 모형의 (3)에 의해 그 $U$로의 제한은 외부장이 $\sum_{y \in \Gamma_G(x) - U}J_{xy}$인 $G[U]$ 위의 이징 모형, 곧 플러스 경계 조건의 모형이다. 그러므로 $\langle\sigma_x\rangle^+_U = 2\pi^W(\sigma_x = 1) - 1 = \varphi^W_{G;p,2}(x \leftrightarrow W)$이다.
:::

## 예시와 반례

:::example[변 하나]
점이 둘이고 변이 하나이면 $\langle\sigma_x\sigma_y\rangle = \tanh J$입니다. 한편 $p = 1 - \exp(-2J)$이고 $q = 2$이면 $\varphi(x \leftrightarrow y) = \dfrac{p}{p + 2(1 - p)} = \dfrac{1 - \exp(-2J)}{1 + \exp(-2J)} = \tanh J$입니다.
:::

:::example[스핀 배열을 한꺼번에 바꾸기]
(2)를 번갈아 쓰면 새 스핀 배열을 뽑는 방법이 됩니다. 스핀이 같은 이웃 사이에 확률 $p_e$로 다리를 놓고, 스핀을 지운 뒤 덩어리마다 $\pm 1$을 균등하게 새로 뽑습니다. 처음 배열의 분포가 $\mu_{G;J,0}$이면 새 배열의 분포도 $\mu_{G;J,0}$입니다. 한 번에 덩어리 전체가 뒤집힐 수 있습니다.
:::

:::counterexample[상호작용이 음수이면 상관은 이어질 확률이 아니다]
변이 하나이고 $J < 0$이면 $\langle\sigma_x\sigma_y\rangle = \tanh J < 0$입니다. 어떤 사건의 확률도 음수가 아니므로 (4)와 같은 등식은 있을 수 없습니다. 이때 $1 - \exp(-2J)$도 음수입니다.
:::

## 확인 질문

:::check[외부장이 0 이고 바깥이 자유로운 이징 모형에서 두 스핀의 상관이 0 이상인 까닭을 이 정리로 말하면?]
상관이 확률 $\varphi_{G;p,2}(x \leftrightarrow y)$와 같기 때문입니다. 또 $x$와 $y$가 $J_e > 0$인 변들의 경로로 이어져 있으면 그 경로의 변이 모두 열릴 확률이 양수이므로 상관은 양수입니다.
:::

:::check[(4)에서 U = V 이면 플러스 경계 조건의 등식은 왜 성립하지 않는가?]
이때 $W = \emptyset$이므로 바깥의 영향이 없고, $\langle\sigma_x\rangle^+_V = \langle\sigma_x\rangle_{G;J,0} = 0$입니다. 무작위 덩어리 모형 쪽에서 $x \leftrightarrow \emptyset$은 일어날 수 없는 사건이므로 확률은 $0$으로 읽을 수 있지만, (3)의 식에는 색 $c$를 정할 자리가 없습니다. 그래서 진술에서 뺐습니다.
:::
