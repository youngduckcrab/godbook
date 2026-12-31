---
title: 무작위 덩어리 모형의 쌍대성
title_en: Duality for the Random-Cluster Model
aliases: [무작위 덩어리 모형의 쌍대성, 자기쌍대점, duality of the random-cluster model, self-dual point]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "60K35"]
level: undergrad
summary: 평면 상자에서 열린 변과 마주 보는 쌍대 변을 닫고 닫힌 변과 마주 보는 쌍대 변을 열면, 무작위 덩어리 모형은 바깥을 묶은 쌍대 그래프 위의 무작위 덩어리 모형이 된다. q 는 그대로이고 p 만 바뀌며, 바뀌지 않는 p 는 √q/(1+√q) 이다.
requires: [random-cluster-model, even-edge-sets-in-a-box, kramers-wannier-duality, components-of-a-graph, degree-and-handshake-lemma, walk-and-path-in-a-graph, cycle-in-a-graph, maximum-matching-and-augmenting-path, examples-of-networks]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "2.4절, Proposition 2.17, pp.35–36"
    checked: original
    note: "출처는 평면 그래프의 오일러 공식을 덩어리와 면의 개수에 써서 (1)에 해당하는 등식을 얻는다. (2)와 (3)의 자기쌍대인 값도 이 명제에 있다. 여기서는 상자의 짝수 변 집합을 두 방법으로 세어 같은 등식을 얻으므로 평면 그래프의 오일러 공식을 쓰지 않는다. 출처는 더 일반적인 평면 경계 조건도 다룬다."
  - ref: duminil-copin-sixty-years-percolation
    loc: "4.1절의 FK percolation, p.13"
    checked: original
    note: "(2)의 p 와 p* 의 관계와 자기쌍대인 값을 적고, 증명에 오일러의 관계식이 쓰이며 그래프의 가장자리에서 경계 조건을 살펴야 한다고 덧붙인다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$a$, $b$는 자연수이고 상자 격자 그래프 $G = G_{a,b} = (V, E)$, 면의 집합 $F$, 바깥 면 $\infty$, 양쪽 면은 [[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]의 것이다. 묶은 덩어리의 개수 $k_W$, $k$와 $\varphi^W_{G;p,q}$는 [[random-cluster-model|무작위 덩어리 모형]]의 것이다.

**쌍대 그래프.** $\mathbb{Z}^2$에서 $F$의 어떤 점의 이웃이고 $F$에 들지 않는 점 전체의 집합을 $W$라 한다. $F \cup W$를 꼭짓점 집합으로 하고 적어도 한 끝이 $F$에 드는 $\mathbb{Z}^2$의 변 전체를 변 집합으로 하는 그래프를 $G^* = (F \cup W, E^*)$로 쓴다. $e \in E$의 양쪽 면이 $f$, $g \in F$이면 $e^* = \{f, g\}$로 둔다. 양쪽 면이 $f \in F$와 $\infty$이면, $e$를 사이에 두고 $f$와 마주 보는 $W$의 점을 $g$라 하고 $e^* = \{f, g\}$로 둔다. 곧 $\mathrm{h}_{i,j}^* = \{(i, j), (i, j + 1)\}$이고 $\mathrm{v}_{i,j}^* = \{(i, j), (i + 1, j)\}$이다. $e$를 $e^*$로 보내는 함수는 $E$에서 $E^*$로의 전단사이다. $\omega \in \{0, 1\}^E$에 대하여
$$
\omega^*(e^*) = 1 - \omega(e) \qquad (e \in E)
$$
로 $\omega^* \in \{0, 1\}^{E^*}$를 정하고, $\omega^*$의 열린 변의 개수를 $|\omega^*|$로 쓴다. 다음이 성립한다.

1. (덩어리의 개수) 모든 $\omega \in \{0, 1\}^E$에서
   $$
   k(\omega) = |\omega^*| - |F| + k_W(\omega^*)
   $$
   이다.
2. (쌍대성) $q > 0$이고 $E$의 모든 변에서 $0 < p < 1$인 수 $p$를 쓴다고 하자.
   $$
   p^* = \frac{q(1 - p)}{p + q(1 - p)}
   $$
   로 두면 $0 < p^* < 1$이고
   $$
   \frac{p\,p^*}{(1 - p)(1 - p^*)} = q
   $$
   이다. 모든 $\omega \in \{0, 1\}^E$에서
   $$
   \varphi_{G;p,q}(\omega) = \varphi^W_{G^*;p^*,q}(\omega^*)
   $$
   이다.
3. (자기쌍대인 값) $(p^*)^* = p$이다. $p^* = p$인 $p$는
   $$
   p_{\mathrm{sd}}(q) = \frac{\sqrt{q}}{1 + \sqrt{q}}
   $$
   하나이다. $\beta > 0$이고 $q = 2$, $p = 1 - \exp(-2\beta)$이면 $p^* = 1 - \exp(-2\beta^*)$이다. $\beta^*$는 [[kramers-wannier-duality|크라머르스–바니어 쌍대성]]의 쌍대 역온도이다.
:::

:::english
Let $a$, $b$ be natural numbers; the box grid graph $G = G_{a,b} = (V, E)$, the set $F$ of faces, the outer face $\infty$ and the two faces of an edge are as defined earlier. The numbers $k_W$, $k$ of clusters and $\varphi^W_{G;p,q}$ are those of the random-cluster model.

**The dual graph.** Let $W$ be the set of all points of $\mathbb{Z}^2$ that are neighbours of some point of $F$ and do not belong to $F$. Write $G^* = (F \cup W, E^*)$ for the graph with vertex set $F \cup W$ whose edges are all edges of $\mathbb{Z}^2$ with at least one end in $F$. If the two faces of $e \in E$ are $f$, $g \in F$, put $e^* = \{f, g\}$. If the two faces are $f \in F$ and $\infty$, let $g$ be the point of $W$ that faces $f$ across $e$ and put $e^* = \{f, g\}$. That is, $\mathrm{h}_{i,j}^* = \{(i, j), (i, j + 1)\}$ and $\mathrm{v}_{i,j}^* = \{(i, j), (i + 1, j)\}$. The function sending $e$ to $e^*$ is a bijection from $E$ to $E^*$. For $\omega \in \{0, 1\}^E$ define $\omega^* \in \{0, 1\}^{E^*}$ by
$$
\omega^*(e^*) = 1 - \omega(e) \qquad (e \in E),
$$
and write $|\omega^*|$ for the number of open edges of $\omega^*$. The following hold.

1. (The number of clusters) For every $\omega \in \{0, 1\}^E$
   $$
   k(\omega) = |\omega^*| - |F| + k_W(\omega^*).
   $$
2. (Duality) Let $q > 0$ and let the same number $p$ with $0 < p < 1$ be used for all edges of $E$. Put
   $$
   p^* = \frac{q(1 - p)}{p + q(1 - p)}.
   $$
   Then $0 < p^* < 1$ and
   $$
   \frac{p\,p^*}{(1 - p)(1 - p^*)} = q.
   $$
   For every $\omega \in \{0, 1\}^E$
   $$
   \varphi_{G;p,q}(\omega) = \varphi^W_{G^*;p^*,q}(\omega^*).
   $$
3. (The self-dual value) $(p^*)^* = p$. The only $p$ with $p^* = p$ is
   $$
   p_{\mathrm{sd}}(q) = \frac{\sqrt{q}}{1 + \sqrt{q}}.
   $$
   If $\beta > 0$, $q = 2$ and $p = 1 - \exp(-2\beta)$, then $p^* = 1 - \exp(-2\beta^*)$, where $\beta^*$ is the dual inverse temperature of the Kramers–Wannier duality.
:::

## 직관

땅 위의 길을 여닫는 그림을 떠올립니다. 열린 변은 다리이고, 닫힌 변의 자리에는 그 변을 가로지르는 물길이 지나갑니다. 물길의 그림이 쌍대 배열 $\omega^*$입니다. 다리가 많으면 물길이 적고, 다리가 적으면 물길이 많습니다.

물길로 이어진 물의 덩어리가 많다는 것은 다리들이 고리를 많이 이룬다는 뜻입니다. 고리가 하나 생길 때마다 그 안의 물이 바깥과 끊기기 때문입니다. 한편 다리 하나는 땅의 덩어리를 하나 줄이거나, 아니면 고리를 하나 만듭니다. 이 두 사실을 합하면 땅의 덩어리의 수와 물의 덩어리의 수가 (1)의 식으로 이어집니다.

가중치 $q^{k(\omega)}$를 이 식으로 바꾸어 쓰면 물길 하나마다 인수가 생기고, 그것이 물길 쪽의 $p^*$를 정합니다.

이 정리는 상자에서의 등식입니다. 무한한 격자에서 끝없는 덩어리가 생기기 시작하는 값이 $p_{\mathrm{sd}}(q)$라는 것은 이 강의에서 증명하지 않습니다.

## 증명

:::idea
$\omega$의 열린 변만 쓰는 짝수 변 집합의 개수를 두 가지로 센다. 변을 하나씩 더하며 세면 $k(\omega)$가 나오고, 둘레의 말로 세면 $k_W(\omega^*)$가 나온다.
:::

:::hint
변 $e$를 더할 때, 두 끝이 이미 이어져 있으면 짝수 변 집합의 개수는 두 배가 되고, 아니면 그대로이다.
:::

:::hint
둘레 $D(A)$에 닫힌 변이 들지 않는다는 것은 $\omega^*$의 열린 변의 두 끝이 함께 $A$에 들거나 함께 들지 않는다는 뜻이다.
:::

:::proof
*전단사.* 적어도 한 끝이 $F$에 드는 $\mathbb{Z}^2$의 변은 $1 \le i \le a$, $0 \le j \le b$인 $\{(i, j), (i, j + 1)\}$과 $0 \le i \le a$, $1 \le j \le b$인 $\{(i, j), (i + 1, j)\}$이다. 앞의 것은 $\mathrm{h}_{i,j}^*$, 뒤의 것은 $\mathrm{v}_{i,j}^*$이므로 $e$를 $e^*$로 보내는 함수는 $E$에서 $E^*$로의 전단사이다.

**(1)** $O = \{e \in E : \omega(e) = 1\}$이라 하고, $O$에 포함되는 짝수 변 집합의 개수를 $N$이라 하자.

*첫째 세기.* $N = 2^{|O| - |V| + k(\omega)}$임을 $|O|$에 대한 귀납법으로 보이자. $O = \emptyset$이면 $N = 1$이고 $k(\omega) = |V|$이다. $e = \{x, y\} \in O$라 하고 $O' = O - \{e\}$에 대하여 등식이 성립한다고 하자.

$(V, O')$에서 $x$와 $y$가 이어져 있으면 경로의 변의 집합 $\gamma \subseteq O'$이 있다. $\gamma \cup \{e\}$는 짝수 변 집합이고, $M$을 $M \mathbin{\triangle} (\gamma \cup \{e\})$로 보내는 함수는 $O$의 부분집합인 짝수 변 집합 가운데 $e$를 원소로 갖지 않는 것과 갖는 것 사이의 전단사이다. 따라서 개수는 두 배가 된다. $|O|$는 $1$ 늘고 덩어리의 개수는 그대로이므로 등식이 유지된다.

$(V, O')$에서 $x$와 $y$가 이어져 있지 않다고 하자. $e$를 원소로 갖는 짝수 변 집합 $M \subseteq O$가 있다면 그래프 $(V, M - \{e\})$에서 차수가 홀수인 점은 $x$와 $y$뿐이다. $x$의 연결 성분에는 차수가 홀수인 점이 짝수 개 있으므로 $y$도 이 성분에 들고, $M - \{e\} \subseteq O'$이므로 가정에 어긋난다. 따라서 개수는 그대로이다. $|O|$는 $1$ 늘고 덩어리의 개수는 $1$ 줄므로 등식이 유지된다.

*둘째 세기.* 상자의 짝수 변 집합과 면의 (2)에 의해 $N$은 $D(A) \subseteq O$인 $A \subseteq F$의 개수이다. $D(A) \subseteq O$라는 것은 닫힌 변의 양쪽 면이 함께 $A$에 들거나 함께 들지 않는다는 것이다($\infty \notin A$). $W$의 점은 $A$에 들지 않는다고 보면, 이것은 $\omega^*$의 열린 변의 두 끝이 함께 $A$에 들거나 함께 들지 않는다는 것이고, 곧 $A$가 $\omega^*$의 덩어리들의 합집합이고 $W$와 만나지 않는다는 것이다. $W$와 만나지 않는 덩어리는 $k_W(\omega^*) - 1$개이므로
$$
N = 2^{k_W(\omega^*) - 1}
$$
이다.

두 세기에서 $|O| - |V| + k(\omega) = k_W(\omega^*) - 1$이다. $|O| = |E| - |\omega^*|$이고 $|V| - |E| + |F| = 1$이므로
$$
\begin{aligned}
k(\omega) &= k_W(\omega^*) - 1 \\
&\quad + |V| - |E| + |\omega^*| \\
&= |\omega^*| - |F| + k_W(\omega^*)
\end{aligned}
$$
이다.

**(2)** $1 - p^* = \dfrac{p}{p + q(1 - p)}$이므로 $0 < p^* < 1$이고 $\dfrac{p^*}{1 - p^*} = \dfrac{q(1 - p)}{p}$이다. $\varphi_{G;p,q}$에서 $\omega$의 가중치는 (1)에 의해
$$
\begin{aligned}
&p^{|E| - |\omega^*|}(1 - p)^{|\omega^*|}q^{k(\omega)} \\
&= p^{|E|}q^{-|F|}\Bigl(\frac{q(1 - p)}{p}\Bigr)^{|\omega^*|}q^{k_W(\omega^*)} \\
&= p^{|E|}q^{-|F|}(1 - p^*)^{-|E|} \\
&\quad\cdot (p^*)^{|\omega^*|}(1 - p^*)^{|E| - |\omega^*|}q^{k_W(\omega^*)}
\end{aligned}
$$
이다. $|E^*| = |E|$이므로 이것은 $\varphi^W_{G^*;p^*,q}$에서 $\omega^*$의 가중치의, $\omega$에 따라 달라지지 않는 양의 상수배이다. $\omega$를 $\omega^*$로 보내는 함수가 전단사이므로 두 확률은 같다.

**(3)** $\dfrac{p}{1 - p}\cdot\dfrac{p^*}{1 - p^*} = q$는 $p$와 $p^*$에 대하여 대칭이고 이 식이 $p^*$를 하나로 정하므로 $(p^*)^* = p$이다. $p^* = p$인 것은 정확히 $\dfrac{p}{1 - p} = \sqrt{q}$일 때, 곧 $p = \dfrac{\sqrt{q}}{1 + \sqrt{q}}$일 때이다. $q = 2$이고 $p = 1 - \exp(-2\beta)$이면
$$
\begin{aligned}
1 - p^* &= \frac{p}{2 - p} \\
&= \frac{1 - \exp(-2\beta)}{1 + \exp(-2\beta)} = \tanh\beta
\end{aligned}
$$
이고 $\tanh\beta = \exp(-2\beta^*)$이다.
:::

## 예시와 반례

:::example[칸이 하나인 상자]
$a = b = 1$이면 $G$는 길이 $4$인 사이클이고, $G^*$는 면 하나와 바깥의 네 점을 잇는 네 변입니다. 변이 모두 열려 있으면 $k(\omega) = 1$이고 $|\omega^*| = 0$, $k_W(\omega^*) = 2$이므로 $1 = 0 - 1 + 2$입니다. 변이 모두 닫혀 있으면 $k(\omega) = 4$이고 $|\omega^*| = 4$, $k_W(\omega^*) = 1$이므로 $4 = 4 - 1 + 1$입니다.
:::

:::example[자기쌍대인 값]
$q = 1$이면 $p_{\mathrm{sd}} = \frac{1}{2}$이고 $p^* = 1 - p$입니다. 스며들기에서 닫힌 변과 마주 보는 변을 여는 것이 확률 $1 - p$인 스며들기라는 뜻입니다. $q = 2$이면 $p_{\mathrm{sd}} = \frac{\sqrt{2}}{1 + \sqrt{2}} = 2 - \sqrt{2} \approx 0.586$이고, $1 - \exp(-2\beta) = 2 - \sqrt{2}$인 $\beta$는 $\frac{1}{2}\ln(1 + \sqrt{2})$입니다.
:::

:::counterexample[바깥을 묶지 않으면 등식이 깨진다]
$a = b = 1$이고 변이 모두 열려 있으면 $\omega^*$에는 열린 변이 없습니다. 바깥의 네 점을 묶지 않고 세면 덩어리는 $5$개이고 $|\omega^*| - |F| + 5 = 4 \ne 1$입니다. 쌍대 쪽에서는 바깥의 점들을 하나로 보아야 합니다.
:::

## 확인 질문

:::check[변마다 p_e 가 달라도 쌍대성이 성립하는가?]
성립합니다. 변마다 $p^*_{e^*} = \dfrac{q(1 - p_e)}{p_e + q(1 - p_e)}$로 두면 됩니다. (1)은 $p$와 관계없는 등식이고, (2)의 계산에서 거듭제곱을 변마다의 곱으로 바꾸면 그대로입니다.
:::

:::check[p 가 자기쌍대인 값보다 크면 p* 는 어느 쪽에 있는가?]
$p_{\mathrm{sd}}(q)$보다 작습니다. $\frac{p}{1-p}$와 $\frac{p^*}{1-p^*}$의 곱이 $q$이므로 한쪽이 $\sqrt{q}$보다 크면 다른 쪽은 $\sqrt{q}$보다 작습니다.
:::
