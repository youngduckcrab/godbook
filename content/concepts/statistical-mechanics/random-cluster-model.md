---
title: 무작위 덩어리 모형
title_en: The Random-Cluster Model
aliases: [무작위 덩어리 모형, 랜덤 클러스터 모형, FK 모형, 포르투인–카스텔레인 모형, random-cluster model, FK percolation, wired boundary condition]
kind: definition
field: statistical-mechanics
msc: ["82B20", "60K35"]
level: undergrad
summary: 유한 그래프의 변을 열고 닫되, 이어진 조각이 하나 늘 때마다 가중치에 q 를 곱한다. q 가 1이면 변마다 독립인 스며들기이고, q 가 2이면 이징 모형과 이어진다. 정한 꼭짓점들을 하나로 묶은 모형과, 변 하나가 열려 있을 조건부 확률을 다룬다.
requires: [bernoulli-percolation, finite-gibbs-distribution, components-of-a-graph, graph, subgraph, product-over-a-finite-set-in-a-commutative-ring, sum-over-a-finite-set, conditional-probability, expectation, real-power, holley-inequality, ising-model-on-a-finite-graph]
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.2.1절, Definition 1.1, 식 (1.2), (1.3), pp.7–8"
    checked: original
    note: "출처는 격자의 유한 부분그래프에서 모든 변의 p 를 같게 두고, 경계 조건을 가장자리 꼭짓점의 분할로 준다. 여기서는 임의의 유한 그래프에서 변마다 p 를 다르게 둘 수 있게 하고, 꼭짓점의 집합 하나를 한 덩어리로 묶는 경계 조건만 쓴다. (1)은 출처가 Definition 1.1 다음에 적는 것이고, (2)는 출처의 (1.3)이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이고 $q$는 양의 실수이며, $p : E \to \mathbb{R}$는 모든 변에서 $0 \le p_e < 1$인 함수이다. 배열 $\omega \in \{0, 1\}^E$, 열린 변과 닫힌 변, 이어짐 $x \leftrightarrow y$, 덩어리는 [[bernoulli-percolation|베르누이 스며들기]]의 것이다. $V$가 유한집합이므로 덩어리는 열린 변만 남긴 그래프의 [[components-of-a-graph|연결 성분]]의 꼭짓점 집합이다. $\omega^{e+}$, $\omega^{e-}$는 $\omega$에서 변 $e$의 값을 $1$, $0$으로 바꾼 배열이고, $\omega \le \omega'$은 변마다의 부등식이다([[holley-inequality|홀리 부등식]]).

**묶은 덩어리의 개수.** $W \subseteq V$라 하자. $W \ne \emptyset$이면 $W$와 만나지 않는 $\omega$의 덩어리의 개수에 $1$을 더한 수를 $k_W(\omega)$로 쓰고, $W = \emptyset$이면 덩어리 전체의 개수를 $k_\emptyset(\omega)$로 쓴다. $k_\emptyset$은 $k$로도 쓴다. $x \leftrightarrow y$이거나, $x$와 $y$가 각각 $W$의 어떤 점과 이어질 때 $x$와 $y$가 **$W$를 묶어 이어진다**고 한다. 이것은 $V$ 위의 동치관계이고 동치류의 개수가 $k_W(\omega)$이다.

**무작위 덩어리 모형.** $\omega \in \{0, 1\}^E$마다
$$
\begin{aligned}
&w(\omega) \\
&= \prod_{\substack{e \in E \\ \omega(e) = 1}}p_e\prod_{\substack{e \in E \\ \omega(e) = 0}}(1 - p_e)\cdot q^{k_W(\omega)}
\end{aligned}
$$
로 둔다. 모든 변이 닫힌 배열의 값이 양수이므로 합 $Z^W_{G;p,q} = \sum_\omega w(\omega)$는 양수이다. 질량이 $w(\omega)/Z^W_{G;p,q}$인 $\{0, 1\}^E$ 위의 확률을 $\varphi^W_{G;p,q}$로 쓰고, $W$를 묶은 $G$ 위의 **무작위 덩어리 모형**(random-cluster model)이라 한다. $W = \emptyset$이면 **자유 경계 조건**의 모형이라 하고 $\varphi_{G;p,q}$로 쓴다. 분명한 첨자는 줄인다. 모든 $p_e$가 한 수이면 그 수를 $p$로 쓴다.

다음이 성립한다. $W \subseteq V$이다.

1. ($q = 1$) $\varphi^W_{G;p,1}$은 변 $e$가 확률 $p_e$로 열리는 일이 변마다 독립인 확률이고 $W$에 따라 달라지지 않는다. 이것을 $P_p$로 쓴다. 모든 $p_e$가 같으면 베르누이 스며들기의 $P_p$와 같다.
2. (변 하나) $e = \{x, y\} \in E$, $\omega \in \{0, 1\}^E$라 하자. $\omega^{e-}$에서 $x$와 $y$가 $W$를 묶어 이어지면 $r = p_e$, 아니면
   $$
   r = \frac{p_e}{p_e + q(1 - p_e)}
   $$
   로 둔다. 그러면
   $$
   \begin{aligned}
   &\varphi^W(\omega^{e+}) \\
   &\quad = r\,\bigl(\varphi^W(\omega^{e+}) + \varphi^W(\omega^{e-})\bigr)
   \end{aligned}
   $$
   이다. 곧 $e$ 밖에서 $\omega$와 같다는 사건의 확률이 양수이면, 그 사건이 주어졌을 때 $e$가 열려 있을 [[conditional-probability|조건부 확률]]은 $r$이다.
3. (비교) $\omega \le \omega'$이면 $k_W(\omega') \le k_W(\omega)$이다. $W \subseteq W'$이면 $k_{W'}(\omega) \le k_W(\omega)$이고, $\omega$에서 $W$를 묶어 이어지는 두 점은 $W'$을 묶어 이어진다.
4. ($p_e = 0$인 변) $E_0 \subseteq E$이고 모든 $e \in E_0$에서 $p_e = 0$이면, $E_0$의 변이 모두 닫혀 있을 확률은 $1$이고 나머지 변의 배열의 분포는 $G - E_0$ 위의 모형의 것이다.
5. (연속) $f : \{0, 1\}^E \to \mathbb{R}$의 $\varphi^W_{G;p,q}$에 대한 [[expectation|기댓값]]은 $(p_e)_{e \in E}$에 대하여 연속이다. 곧 $p^n_e$가 변마다 $p_e$로 수렴하면 기댓값도 수렴한다($0 \le p^n_e < 1$, $0 \le p_e < 1$).
:::

:::english
Let $G = (V, E)$ be a graph, $q$ a positive real number and $p : E \to \mathbb{R}$ a function with $0 \le p_e < 1$ for every edge. Configurations $\omega \in \{0, 1\}^E$, open and closed edges, $x \leftrightarrow y$ and clusters are as in Bernoulli percolation. Since $V$ is finite, a cluster is the vertex set of a connected component of the graph in which only the open edges are kept. The configurations $\omega^{e+}$, $\omega^{e-}$ are obtained from $\omega$ by changing the value at $e$ to $1$, $0$, and $\omega \le \omega'$ is the edgewise inequality.

**The number of wired clusters.** Let $W \subseteq V$. If $W \ne \emptyset$, write $k_W(\omega)$ for one plus the number of clusters of $\omega$ that do not meet $W$; if $W = \emptyset$, write $k_\emptyset(\omega)$ for the number of all clusters. We also write $k$ for $k_\emptyset$. If $x \leftrightarrow y$, or if each of $x$ and $y$ is connected to some point of $W$, we say that $x$ and $y$ are **connected with $W$ wired**. This is an equivalence relation on $V$, and the number of its classes is $k_W(\omega)$.

**The random-cluster model.** For $\omega \in \{0, 1\}^E$ put
$$
\begin{aligned}
&w(\omega) \\
&= \prod_{\substack{e \in E \\ \omega(e) = 1}}p_e\prod_{\substack{e \in E \\ \omega(e) = 0}}(1 - p_e)\cdot q^{k_W(\omega)}.
\end{aligned}
$$
The value at the configuration with all edges closed is positive, so $Z^W_{G;p,q} = \sum_\omega w(\omega)$ is positive. The probability on $\{0, 1\}^E$ with masses $w(\omega)/Z^W_{G;p,q}$ is written $\varphi^W_{G;p,q}$ and called the **random-cluster model** on $G$ with $W$ wired. If $W = \emptyset$, it is called the model with **free boundary condition** and written $\varphi_{G;p,q}$. Subscripts that are clear are omitted. If all $p_e$ are equal, their common value is written $p$.

The following hold. Let $W \subseteq V$.

1. ($q = 1$) Under $\varphi^W_{G;p,1}$ the edges are open independently, $e$ with probability $p_e$, and it does not depend on $W$. We write it $P_p$. If all $p_e$ are equal, it is the $P_p$ of Bernoulli percolation.
2. (One edge) Let $e = \{x, y\} \in E$ and $\omega \in \{0, 1\}^E$. Put $r = p_e$ if $x$ and $y$ are connected with $W$ wired in $\omega^{e-}$, and otherwise
   $$
   r = \frac{p_e}{p_e + q(1 - p_e)}.
   $$
   Then
   $$
   \begin{aligned}
   &\varphi^W(\omega^{e+}) \\
   &\quad = r\,\bigl(\varphi^W(\omega^{e+}) + \varphi^W(\omega^{e-})\bigr).
   \end{aligned}
   $$
   That is, if the event of agreeing with $\omega$ off $e$ has positive probability, then the conditional probability given this event that $e$ is open is $r$.
3. (Comparison) If $\omega \le \omega'$, then $k_W(\omega') \le k_W(\omega)$. If $W \subseteq W'$, then $k_{W'}(\omega) \le k_W(\omega)$, and two points that are connected with $W$ wired in $\omega$ are connected with $W'$ wired.
4. (Edges with $p_e = 0$) If $E_0 \subseteq E$ and $p_e = 0$ for every $e \in E_0$, then the probability that all edges of $E_0$ are closed is $1$, and the distribution of the configuration on the other edges is that of the model on $G - E_0$.
5. (Continuity) The expectation of $f : \{0, 1\}^E \to \mathbb{R}$ with respect to $\varphi^W_{G;p,q}$ is continuous in $(p_e)_{e \in E}$. That is, if $p^n_e$ converges to $p_e$ for each edge, the expectations converge ($0 \le p^n_e < 1$, $0 \le p_e < 1$).
:::

## 직관

스며들기에서는 변마다 동전을 따로 던집니다. 무작위 덩어리 모형은 여기에 덩어리의 개수에 따른 값을 더합니다. $q > 1$이면 덩어리가 많은 배열이 더 잘 나오고, $q < 1$이면 덩어리가 적은 배열이 더 잘 나옵니다. $q > 1$일 때 이미 이어진 두 점 사이의 변은 열려도 덩어리가 줄지 않으므로 확률 $p$로 열리고, 떨어진 두 덩어리를 잇는 변은 열리면 덩어리 하나를 잃으므로 그보다 작은 확률로 열립니다. (2)가 이것을 식으로 적은 것입니다.

$W$를 묶는다는 것은 $W$의 점들이 그래프 밖에서 이미 이어져 있다고 보는 것입니다. 이징 모형에서 바깥의 스핀을 모두 $+1$로 두는 것에 해당합니다.

가중치에 들어가는 것이 덩어리의 개수라는 전체의 성질이므로, $q \ne 1$이면 변들은 독립이 아닙니다. 멀리 떨어진 변이 두 점을 이어 주는지가 변 하나의 확률을 바꿉니다.

## 증명

:::idea
변 하나를 더 열면 묶은 덩어리의 개수는 그대로이거나 하나 준다. 두 가중치의 비를 적으면 된다.
:::

:::hint
$\omega^{e-}$에서 $x$와 $y$가 $W$를 묶어 이어지지 않으면, $x$나 $y$의 덩어리 가운데 적어도 하나는 $W$와 만나지 않는다.
:::

:::proof
*동치관계.* $W \ne \emptyset$일 때 $W$를 묶어 이어진다는 관계의 동치류는 $W$와 만나지 않는 덩어리 하나하나와, $W$와 만나는 덩어리 전체의 합집합 하나이다. 뒤의 것은 $W$를 포함하므로 공집합이 아니다. 따라서 동치류의 개수는 $k_W(\omega)$이다. $W = \emptyset$이면 동치류는 덩어리이다.

**(1)** $q = 1$이면 $w(\omega)$는 변마다의 수의 곱이고, 그 합은 $\prod_{e \in E}(p_e + (1 - p_e)) = 1$이다.

**(2)** $\omega^{e+}$의 동치관계는 $\omega^{e-}$의 동치관계에서 $x$의 동치류와 $y$의 동치류를 합친 것이다. 따라서 $\omega^{e-}$에서 $x$와 $y$가 $W$를 묶어 이어지면 $k_W(\omega^{e+}) = k_W(\omega^{e-})$이고, 아니면 $k_W(\omega^{e+}) = k_W(\omega^{e-}) - 1$이다. $e$ 밖의 변의 인수는 두 배열에서 같으므로, 공통인 수 $c \ge 0$이 있어 앞의 경우에는
$$
w(\omega^{e+}) = cp_e, \quad w(\omega^{e-}) = c(1 - p_e)
$$
이고 뒤의 경우에는
$$
\begin{aligned}
w(\omega^{e+}) &= cp_e, \\
w(\omega^{e-}) &= cq(1 - p_e)
\end{aligned}
$$
이다. $p_e + q(1 - p_e) > 0$이므로 어느 경우에나 $w(\omega^{e+}) = r(w(\omega^{e+}) + w(\omega^{e-}))$이다. $Z^W$로 나누면 된다.

**(3)** $\omega$에서 이어진 두 점은 $\omega'$에서도 이어진다. $W \subseteq W'$이면 $W$를 묶어 이어진 두 점은 $W'$을 묶어 이어진다. 어느 경우에나 앞의 동치관계의 동치류는 뒤의 동치관계의 동치류에 포함되므로 뒤의 동치류의 개수가 앞의 것 이하이다.

**(4)** $E_0$의 변 하나가 열린 배열의 가중치는 인수 $p_e = 0$을 가지므로 $0$이다. $E_0$의 변이 모두 닫힌 배열의 가중치는 인수 $1 - p_e = 1$을 빼면 $G - E_0$에서의 가중치와 같다.

**(5)** 가중치는 $(p_e)$의 다항식이고 $Z^W$는 양수이므로, 기댓값은 분모가 $0$이 아닌 두 다항식의 비이다.
:::

## 예시와 반례

:::example[변 하나인 그래프]
$V = \{x, y\}$이고 변이 $e$ 하나이면 $w$의 값은 열렸을 때 $pq$, 닫혔을 때 $(1 - p)q^2$입니다. 따라서 $\varphi(\omega(e) = 1) = \dfrac{p}{p + q(1 - p)}$입니다. $W = \{x, y\}$를 묶으면 두 값은 $pq$와 $(1 - p)q$이고 확률은 $p$입니다.
:::

:::example[삼각형]
$K_3$에서 모든 $p_e = \frac{1}{2}$이고 $q = 2$라 합시다. 공통인 $\frac{1}{8}$을 빼면 가중치는 변이 모두 닫히면 $8$, 하나만 열리면 $4$, 둘이나 셋이 열리면 $2$입니다. 합은 $8 + 3\cdot 4 + 3\cdot 2 + 2 = 28$입니다. 변 하나가 열려 있을 확률은 $\frac{4 + 2\cdot 2 + 2}{28} = \frac{5}{14}$입니다. 이 값은 $\frac{p}{p + q(1-p)} = \frac{1}{3}$과 $p = \frac{1}{2}$ 사이에 있습니다.
:::

:::counterexample[q 가 1 이 아니면 변들이 독립이 아니다]
위의 삼각형에서 두 변 $e$, $f$가 모두 열려 있을 확률은 $\frac{2 + 2}{28} = \frac{1}{7} = \frac{28}{196}$이고, 각각 열려 있을 확률의 곱은 $\frac{25}{196}$입니다. 두 수가 다르므로 독립이 아닙니다.
:::

## 확인 질문

:::check[p_e = 1 을 허용하면 정의가 어디에서 달라지는가?]
모든 변이 닫힌 배열의 가중치가 $0$이 됩니다. 그래도 모든 변이 열린 배열처럼 가중치가 양수인 배열이 있을 수 있어 확률은 정할 수 있습니다. 여기서는 이징 모형과 이을 때 $p_e = 1 - \exp(-2J_e) < 1$이므로 이 경우를 다루지 않습니다.
:::

:::check[나무에서 자유 경계 조건의 모형은 변마다 독립인가?]
그렇습니다. 나무에서는 열린 변 하나마다 덩어리가 하나씩 줄어 $k(\omega) = |V| - |\{e : \omega(e) = 1\}|$입니다. 가중치가 변마다의 수의 곱이 되고, 변 $e$는 확률 $\frac{p_e}{p_e + q(1 - p_e)}$로 열립니다.
:::
