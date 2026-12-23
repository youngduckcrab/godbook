---
title: 대칭 무게의 페론 정리
title_en: Perron's Theorem for Symmetric Weights
aliases: [페론 정리, 페론–프로베니우스 정리의 대칭인 경우, 가장 큰 고윳값의 양수인 고유벡터, Perron theorem, Perron–Frobenius theorem for symmetric matrices, positive eigenvector]
kind: theorem
field: combinatorics
msc: ["05C50", "15B48"]
level: undergrad
summary: 0 이상인 대칭 무게의 인접 사상에서 가장 큰 고윳값은 다른 고윳값의 절댓값보다 작지 않고, 0 이상인 고유벡터를 갖는다. 무게의 그래프가 연결 그래프이면 그 고유벡터는 모든 값이 양수이고 고유공간은 1차원이다. 모든 값이 양수인 고유벡터는 가장 큰 고윳값에만 속하므로, 그런 벡터를 하나 찾으면 가장 큰 고윳값을 알게 된다.
requires: [set-operations, function, finite-set, real-number-arithmetic, order-properties-of-reals, absolute-value, sum-over-a-finite-set, function-space-on-a-finite-set, kernel-and-range, dimension, eigenvalue-and-eigenvector, inner-product-space, norm-in-inner-product-space, invariant-subspaces-of-self-adjoint-map, graph, components-of-a-graph, weighted-network, symmetric-weight-operators, ordered-eigenvalues]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "10절 Largest eigenvalues 의 Largest adjacency eigenvalue, Theorem 10.3 과 그 증명, p.62, Corollary 10.4, pp.62–63, Corollary 10.5 와 두 증명, Notes, p.63; Subgraphs, Theorem 10.14 와 그 증명, p.68; 8절의 Corollary 8.2, p.48, Theorem 8.5, p.49, Exercise 8.13 (iii), p.51, Example 8.15, pp.51–52"
    checked: original
    note: "Theorem 10.3 이 그래프에서의 (2)의 (ii)와 (iii)이고, Corollary 10.4 가 (3)의 (i)이다. Corollary 8.2 는 정칙 그래프에서 차수가 상수함수를 고유함수로 갖는 단순한 고윳값이라는 것이고, (3)의 (i)의 둘째 문장과 (2)의 (ii)에서 모든 a_x 가 같은 그래프의 경우이다. Theorem 8.5 의 인접 고윳값의 어림은 (3)의 (ii)에서 φ 를 상수함수, c 를 최대 차수로 둔 것과 (1)의 (ii)를 합친 것이다. Corollary 10.5 의 부등식이 (1)의 (ii)에서 가장 작은 고윳값의 경우이고, 등호의 경우가 (5)이다. 출처의 그래프는 연결이고 꼭짓점이 3개 이상이며, 63쪽의 Notes 는 0 이상이고 기약인 대칭행렬로 넓힌 꼴을 (i)과 (ii)로 진술한다. 그 Notes 가 말하는 바탕 그래프가 이 항목의 무게의 그래프이고, 기약이라는 조건은 그 그래프가 연결 그래프라는 것에 해당한다. (1)의 절댓값을 씌우는 부등식과, 값이 0 인 점의 이웃에서도 값이 0 이라는 논법은 Theorem 10.3 의 증명의 것이다. 단순하다는 것은 출처에서 이웃한 두 값의 위상을 견주어 얻고, 이 항목은 |f| − f 도 고유공간의 원소라는 것에서 얻는다. Theorem 10.14 의 앞부분이 (4)의 그래프의 경우이고, 0 으로 늘린 함수를 쓰는 증명도 같다. 예시 '별 모양 그래프'의 고윳값은 Example 8.15 의 완전 이분 그래프의 고윳값에서 한쪽의 꼭짓점이 하나인 경우이고, Exercise 8.13 (iii)도 별 그래프의 스펙트럼을 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대칭 무게 $a$와 $a_x$, 인접 사상 $\mathrm{M}_a$, 함수 $e_V$, 공간 $\mathbb{R}^V$의 내적은 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], 고윳값과 고유벡터는 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이다. 그래프와 $\Gamma_G(x)$는 [[graph|그래프]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다.

**무게의 그래프.** $V$가 공집합이 아닌 유한집합이고 $a$가 $V$ 위의 대칭 무게이며 모든 $x, y \in V$에서 $a(x, y) \ge 0$이라 하자. 이런 $a$를 **$0$ 이상인 대칭 무게**라 한다. $x \ne y$이고 $a(x, y) > 0$인 $x, y \in V$의 집합 $\{x, y\}$ 전체의 집합을 $E_a$라 하면 $G_a = (V, E_a)$는 그래프이다. $G_a$를 **$a$의 그래프**라 하고, $G_a$가 연결 그래프일 때 $a$가 **연결되어 있다**고 한다. $a(x, x)$의 값은 $G_a$에 영향을 주지 않는다. $G$가 그래프이면 $G_{a^G} = G$이다. $V$가 유한집합인 [[weighted-network|회로망]] $(V, c)$에서 $G_c$는 회로망과 전도도의 (5)의 $G_c$와 같고, $c$가 연결되어 있는 것은 정확히 $(V, c)$가 연결 회로망일 때이다.

$f \in \mathbb{R}^V$에 대하여 $x$에서의 값이 $|f(x)|$인 함수를 $|f|$로 쓴다.

다음이 성립한다. 아래에서 $a$는 $V$ 위의 $0$ 이상인 대칭 무게이고 $n = |V|$, $\mathrm{M} = \mathrm{M}_a$, $\lambda = \lambda^\downarrow_1(\mathrm{M})$이다.

1. (절댓값 씌우기) $a$가 연결되어 있지 않아도 된다.
   - (i) 모든 $f \in \mathbb{R}^V$에서 $\langle \mathrm{M}|f|, |f| \rangle \ge |\langle \mathrm{M}f, f \rangle|$이다.
   - (ii) $1 \le k \le n$인 모든 $k$에서 $|\lambda^\downarrow_k(\mathrm{M})| \le \lambda$이다. 특히 $\lambda \ge 0$이다.
   - (iii) $\mathrm{M}f = \lambda f$이거나 $\mathrm{M}f = -\lambda f$이면 $\mathrm{M}|f| = \lambda |f|$이다. 따라서 모든 값이 $0$ 이상이고 노름이 $1$인 $\lambda$에 속하는 고유벡터가 있다.
2. (연결되어 있을 때) $a$가 연결되어 있다고 하자.
   - (i) $f$가 $\mathrm{M}$의 고유벡터이고 모든 값이 $0$ 이상이면, $f$의 모든 값은 양수이다.
   - (ii) $\lambda$에 속하는 고유벡터로서 모든 값이 양수인 것이 있고, $\dim \operatorname{Ker}(\mathrm{M} - \lambda i) = 1$이다. 따라서 $n \ge 2$이면 $\lambda^\downarrow_2(\mathrm{M}) < \lambda$이다.
   - (iii) $\lambda$에 속하는 모든 고유벡터는 모든 값이 양수이거나 모든 값이 음수이다.
3. (모든 값이 양수인 함수로 $\lambda$를 알아내기) $\varphi \in \mathbb{R}^V$의 모든 값이 양수이고 $c$가 실수라 하자. $a$가 연결되어 있지 않아도 된다.
   - (i) $\mathrm{M}\varphi = c \varphi$이면 $c = \lambda$이다. 특히 모든 $x$에서 $a_x = c$이면 $\lambda = c$이다. $a$가 연결되어 있으면, $\mathrm{M}f = c f$이고 모든 값이 $0$ 이상인 $f \ne 0$이 있다는 것만으로도 $c = \lambda$이다.
   - (ii) 모든 $x$에서 $\mathrm{M}\varphi(x) \le c \varphi(x)$이면 $\lambda \le c$이고, 모든 $x$에서 $\mathrm{M}\varphi(x) \ge c \varphi(x)$이면 $\lambda \ge c$이다. $a$가 연결되어 있고 이 두 가정 가운데 하나가 성립하며 $\lambda = c$이면 $\mathrm{M}\varphi = c \varphi$이다.
4. (무게를 줄이기) $S$가 $V$의 공집합이 아닌 부분집합이고 $b$가 $S$ 위의 대칭 무게이며 모든 $x, y \in S$에서 $0 \le b(x, y) \le a(x, y)$라 하자. 그러면 $\lambda^\downarrow_1(\mathrm{M}_b) \le \lambda$이다. $a$가 연결되어 있고, $S \ne V$이거나 $b \ne a$이면 $\lambda^\downarrow_1(\mathrm{M}_b) < \lambda$이다.
5. ($-\lambda$가 고윳값일 때) $a$가 연결되어 있다고 하자. $-\lambda$가 $\mathrm{M}$의 고윳값인 것은 정확히 다음 조건을 만족하는 $A, B \subseteq V$가 있을 때이다: $A \cup B = V$이고 $A \cap B = \emptyset$이며, $x, y \in A$이거나 $x, y \in B$이면 $a(x, y) = 0$이다. 특히 이때 모든 $x$에서 $a(x, x) = 0$이다. $A$나 $B$는 공집합이어도 된다.
:::

:::english
The symmetric weight $a$, the numbers $a_x$, the adjacency operator $\mathrm{M}_a$, the function $e_V$ and the inner product on $\mathbb{R}^V$ are those of the entry on the two operators defined by a symmetric weight. $\lambda^\downarrow_k$ is that of the entry on ordered eigenvalues. Eigenvalues, eigenvectors, graphs, $\Gamma_G(x)$, and connected graphs are as in the entries on those notions.

**The graph of a weight.** Let $V$ be a nonempty finite set and let $a$ be a symmetric weight on $V$ with $a(x, y) \ge 0$ for all $x, y \in V$. We call such an $a$ a **nonnegative symmetric weight**. Let $E_a$ be the set of all $\{x, y\}$ with $x, y \in V$, $x \ne y$ and $a(x, y) > 0$. Then $G_a = (V, E_a)$ is a graph. We call $G_a$ the **graph of $a$**, and we say that $a$ is **connected** if $G_a$ is a connected graph. The values $a(x, x)$ do not affect $G_a$. If $G$ is a graph, then $G_{a^G} = G$. For a network $(V, c)$ with $V$ finite, $G_c$ is the same as the $G_c$ of (5) of the entry on networks and conductances, and $c$ is connected exactly when $(V, c)$ is a connected network.

For $f \in \mathbb{R}^V$ we write $|f|$ for the function whose value at $x$ is $|f(x)|$.

The following hold. Below, $a$ is a nonnegative symmetric weight on $V$, $n = |V|$, $\mathrm{M} = \mathrm{M}_a$ and $\lambda = \lambda^\downarrow_1(\mathrm{M})$.

1. (Taking absolute values) Here $a$ need not be connected.
   - (i) $\langle \mathrm{M}|f|, |f| \rangle \ge |\langle \mathrm{M}f, f \rangle|$ for all $f \in \mathbb{R}^V$.
   - (ii) $|\lambda^\downarrow_k(\mathrm{M})| \le \lambda$ for all $k$ with $1 \le k \le n$. In particular $\lambda \ge 0$.
   - (iii) If $\mathrm{M}f = \lambda f$ or $\mathrm{M}f = -\lambda f$, then $\mathrm{M}|f| = \lambda |f|$. Hence there is an eigenvector for $\lambda$ of norm $1$ all of whose values are nonnegative.
2. (The connected case) Let $a$ be connected.
   - (i) If $f$ is an eigenvector of $\mathrm{M}$ all of whose values are nonnegative, then all values of $f$ are positive.
   - (ii) There is an eigenvector for $\lambda$ all of whose values are positive, and $\dim \operatorname{Ker}(\mathrm{M} - \lambda i) = 1$. Hence $\lambda^\downarrow_2(\mathrm{M}) < \lambda$ if $n \ge 2$.
   - (iii) For every eigenvector for $\lambda$, either all values are positive or all values are negative.
3. (Finding $\lambda$ from a function with positive values) Let $\varphi \in \mathbb{R}^V$ have only positive values and let $c$ be a real number. Here $a$ need not be connected.
   - (i) If $\mathrm{M}\varphi = c \varphi$, then $c = \lambda$. In particular, if $a_x = c$ for all $x$, then $\lambda = c$. If $a$ is connected, then it already follows that $c = \lambda$ if there is $f \ne 0$ with $\mathrm{M}f = c f$ all of whose values are nonnegative.
   - (ii) If $\mathrm{M}\varphi(x) \le c \varphi(x)$ for all $x$, then $\lambda \le c$, and if $\mathrm{M}\varphi(x) \ge c \varphi(x)$ for all $x$, then $\lambda \ge c$. If $a$ is connected, one of these two assumptions holds, and $\lambda = c$, then $\mathrm{M}\varphi = c \varphi$.
4. (Decreasing the weight) Let $S$ be a nonempty subset of $V$ and let $b$ be a symmetric weight on $S$ with $0 \le b(x, y) \le a(x, y)$ for all $x, y \in S$. Then $\lambda^\downarrow_1(\mathrm{M}_b) \le \lambda$. If $a$ is connected, and $S \ne V$ or $b \ne a$, then $\lambda^\downarrow_1(\mathrm{M}_b) < \lambda$.
5. (When $-\lambda$ is an eigenvalue) Let $a$ be connected. Then $-\lambda$ is an eigenvalue of $\mathrm{M}$ exactly when there are $A, B \subseteq V$ with the following properties: $A \cup B = V$, $A \cap B = \emptyset$, and $a(x, y) = 0$ whenever $x, y \in A$ or $x, y \in B$. In particular, in that case $a(x, x) = 0$ for all $x$. One of $A$ and $B$ may be empty.
:::

## 직관

$\langle \mathrm{M}f, f \rangle$은 $a(x, y) f(x) f(y)$를 모두 더한 수입니다. 무게가 $0$ 이상이면 $f$의 부호가 섞여 있을 때 음의 항이 생겨 손해를 봅니다. 부호를 떼고 $|f|$로 바꾸면 합은 줄지 않고 노름은 그대로입니다. 그래서 이 이차식을 가장 크게 하는 함수는 처음부터 $0$ 이상인 것으로 고를 수 있습니다. 이것이 (1)입니다.

연결되어 있다는 가정은 $0$이라는 값이 번지게 하는 데 쓰입니다. $0$ 이상인 고유벡터가 $x$에서 $0$이면, $x$의 이웃의 값을 무게를 주어 더한 것이 $0$이므로 이웃에서도 모두 $0$입니다. 그래프가 연결되어 있으면 이것이 전체로 번져 함수가 $0$이 됩니다. 그러므로 $0$ 이상인 고유벡터는 어디에서도 $0$이 아닙니다.

(3)은 셈에 바로 쓰는 꼴입니다. 고윳값을 모두 구하지 않아도, 모든 값이 양수인 고유벡터를 하나 찾기만 하면 그것이 가장 큰 고윳값의 것입니다. 서로 다른 고윳값의 고유벡터는 직교하는데, $0$ 이상인 함수와 모든 값이 양수인 함수는 직교할 수 없기 때문입니다.

## 증명

:::idea
(1)은 삼각부등식과 크기순 고윳값의 (3)의 등호 조건이다. (2)는 값이 $0$인 점의 집합이 이웃으로 닫혀 있다는 것을 쓴다. (3)은 (1)의 $0$ 이상인 고유벡터와 $\varphi$의 내적을 두 가지로 셈한다. (4)는 $0$으로 늘린 함수를 $\mathrm{M}_a$의 이차식에 넣고, (5)는 $f$와 $|f|$의 고유벡터 등식을 더하거나 뺀다.
:::

:::hint
$f$가 $\lambda$에 속하는 고유벡터이면 $|f| - f$는 무엇을 만족하는지 보십시오. 그 값은 모두 $0$ 이상입니다.
:::

:::hint
(3)에서 $f$가 $\lambda$에 속하는 $0$ 이상인 고유벡터일 때 $\langle \mathrm{M}f, \varphi \rangle = \langle f, \mathrm{M}\varphi \rangle$의 양변을 견주어 보십시오.
:::

:::proof
$G_a$가 그래프라는 것은 $E_a$의 원소가 모두 서로 다른 두 원소로 된 $V$의 부분집합이라는 것이고, $a$가 대칭이므로 $x \ne y$일 때 $\{x, y\} \in E_a$인 것은 정확히 $a(x, y) > 0$일 때이다. $a^G(x, y) > 0$인 것은 정확히 $\{x, y\}$가 $G$의 변일 때이므로 $G_{a^G} = G$이다. 회로망에 대한 말은 회로망과 전도도의 (5)의 (ii)이다. 대칭 무게가 정하는 두 사상의 (2)에 의해 $\mathrm{M}$은 자기수반이다.

**(1).** (i) $\langle \mathrm{M}f, f \rangle = \sum_{x \in V} \sum_{y \in V} a(x, y) f(x) f(y)$이다(대칭 무게가 정하는 두 사상의 (3)의 (i)). $a(x, y) \ge 0$이므로 각 항의 절댓값은 $a(x, y) |f(x)| |f(y)|$이고, 삼각부등식([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iii))에 의해 $|\langle \mathrm{M}f, f \rangle| \le \langle \mathrm{M}|f|, |f| \rangle$이다.

(ii) $|f(x)|^2 = f(x)^2$이므로 $\lVert |f| \rVert = \lVert f \rVert$이다. $u$가 $\lambda^\downarrow_k(\mathrm{M})$에 속하고 노름이 $1$인 고유벡터이면, (i)과 크기순 고윳값의 (3)에 의해
$$
\begin{aligned}
|\lambda^\downarrow_k(\mathrm{M})| &= |\langle \mathrm{M}u, u \rangle| \\
&\le \langle \mathrm{M}|u|, |u| \rangle \le \lambda
\end{aligned}
$$
이다.

(iii) $\mathrm{M}f = \pm \lambda f$이면 $|\langle \mathrm{M}f, f \rangle| = \lambda \lVert f \rVert^2 = \lambda \lVert |f| \rVert^2$이다. (i)과 크기순 고윳값의 (3)에 의해 $\langle \mathrm{M}|f|, |f| \rangle = \lambda \lVert |f| \rVert^2$이고, 그 (3)의 등호 조건에 의해 $\mathrm{M}|f| = \lambda |f|$이다. $f$가 $\lambda$에 속하고 노름이 $1$인 고유벡터이면 $|f|$가 뒤의 말의 고유벡터이다.

**(2).** (i) $\mathrm{M}f = \mu f$이고 $f \ne 0$이며 모든 값이 $0$ 이상이라 하자. $Z = \{x \in V : f(x) = 0\}$으로 둔다. $x \in Z$이면
$$
\sum_{y \in V} a(x, y) f(y) = \mu f(x) = 0
$$
이고 모든 항이 $0$ 이상이므로 모든 항이 $0$이다. 따라서 $a(x, y) > 0$이면 $f(y) = 0$이고, $\Gamma_{G_a}(x) \subseteq Z$이다. $Z$가 공집합이 아니면 연결 그래프와 그래프의 연결 성분의 (4)의 (i)과 (5)에 의해 $Z = V$이고, $f = 0$이 되어 모순이다. 그러므로 $Z = \emptyset$이다.

(iii) $f$가 $\lambda$에 속하는 고유벡터라 하자. (1)의 (iii)에 의해 $|f|$도 $\lambda$에 속하는 고유벡터이고, (i)에 의해 $|f|$의 모든 값은 양수이다. $g = |f| - f$는 $\operatorname{Ker}(\mathrm{M} - \lambda i)$의 원소이고 모든 값이 $0$ 이상이다. $g = 0$이면 $f = |f|$의 모든 값이 양수이다. $g \ne 0$이면 (i)에 의해 $g$의 모든 값이 양수이고, 곧 모든 $x$에서 $f(x) < |f(x)|$이므로 $f(x) < 0$이다.

(ii) (1)의 (iii)과 (i)에 의해 $\lambda$에 속하고 모든 값이 양수인 고유벡터 $\varphi$가 있다. $f \in \operatorname{Ker}(\mathrm{M} - \lambda i)$라 하고 $x_0 \in V$를 하나 잡아 $g = f - \frac{f(x_0)}{\varphi(x_0)} \varphi$로 두면, $g \in \operatorname{Ker}(\mathrm{M} - \lambda i)$이고 $g(x_0) = 0$이다. (iii)에 의해 $g$는 고유벡터가 아니므로 $g = 0$이다. 그러므로 $\operatorname{Ker}(\mathrm{M} - \lambda i) = \operatorname{span}(\varphi)$이고 차원은 $1$이다. $n \ge 2$이면 크기순 고윳값의 (2)의 (i)에 의해 $\lambda^\downarrow_k(\mathrm{M}) = \lambda$인 $k$는 $1$뿐이므로 $\lambda^\downarrow_2(\mathrm{M}) < \lambda$이다.

**(3).** (1)의 (iii)에 의해 $\lambda$에 속하고 모든 값이 $0$ 이상인 고유벡터 $f$가 있다. $f \ne 0$이고 $\varphi$의 모든 값이 양수이므로 $\langle f, \varphi \rangle = \sum_{x \in V} f(x) \varphi(x) > 0$이다. $\mathrm{M}$이 자기수반이므로
$$
\begin{aligned}
&(c - \lambda) \langle f, \varphi \rangle \\
&= c \langle f, \varphi \rangle - \langle f, \mathrm{M}\varphi \rangle \\
&= \sum_{x \in V} f(x) \bigl(c \varphi(x) - \mathrm{M}\varphi(x)\bigr)
\end{aligned}
$$
이다.

(ii) 모든 $x$에서 $\mathrm{M}\varphi(x) \le c\varphi(x)$이면 오른쪽이 $0$ 이상이므로 $c \ge \lambda$이고, 모든 $x$에서 $\mathrm{M}\varphi(x) \ge c \varphi(x)$이면 오른쪽이 $0$ 이하이므로 $c \le \lambda$이다. $a$가 연결되어 있으면 (2)의 (i)에 의해 $f$의 모든 값이 양수이다. 이때 $\lambda = c$이면 부호가 같은 항들의 합이 $0$이므로 모든 $x$에서 $c\varphi(x) = \mathrm{M}\varphi(x)$이다.

(i) $\mathrm{M}\varphi = c\varphi$이면 (ii)의 두 가정이 모두 성립하므로 $c = \lambda$이다. 모든 $x$에서 $a_x = c$이면 $\mathrm{M}e_V = c\, e_V$이므로(대칭 무게가 정하는 두 사상의 (2)의 (ii)) $\varphi = e_V$로 둔다. $a$가 연결되어 있고 모든 값이 $0$ 이상인 $f \ne 0$에서 $\mathrm{M}f = cf$이면, (2)의 (i)에 의해 $f$의 모든 값이 양수이므로 $\varphi = f$로 둔다.

**(4).** $\mu = \lambda^\downarrow_1(\mathrm{M}_b)$라 하자. (1)의 (iii)을 $b$에 쓰면 $\mu$에 속하고 노름이 $1$이며 모든 값이 $0$ 이상인 고유벡터 $g \in \mathbb{R}^S$가 있다. $S$ 위에서 $g$와 같고 $V - S$ 위에서 $0$인 함수를 $\hat{g} \in \mathbb{R}^V$라 하면 $\lVert \hat{g} \rVert = 1$이고
$$
\begin{aligned}
\mu &= \sum_{x \in S} \sum_{y \in S} b(x, y) g(x) g(y) \\
&\le \sum_{x \in S} \sum_{y \in S} a(x, y) g(x) g(y) \\
&= \langle \mathrm{M}\hat{g}, \hat{g} \rangle \le \lambda
\end{aligned}
$$
이다.

$a$가 연결되어 있고 $\mu = \lambda$라 하자. 그러면 $\langle \mathrm{M}\hat{g}, \hat{g} \rangle = \lambda \lVert \hat{g} \rVert^2$이므로 크기순 고윳값의 (3)에 의해 $\hat{g}$는 $\lambda$에 속하는 $\mathrm{M}$의 고유벡터이고, (2)의 (i)에 의해 모든 값이 양수이다. $V - S$에서는 값이 $0$이므로 $S = V$이고 $g = \hat{g}$이다. 또 첫 부등호가 등호이므로 $0$ 이상인 항들의 합 $\sum_{x \in V} \sum_{y \in V} \bigl(a(x, y) - b(x, y)\bigr) g(x) g(y)$가 $0$이고, 모든 항이 $0$이다. $g(x) g(y) > 0$이므로 $b = a$이다.

**(5).** $-\lambda$가 고윳값이라 하고 $\mathrm{M}f = -\lambda f$, $f \ne 0$인 $f$를 잡자. (1)의 (iii)에 의해 $\mathrm{M}|f| = \lambda|f|$이고, (2)의 (i)에 의해 $f$는 어디에서도 $0$이 아니다. $A = \{x : f(x) > 0\}$, $B = \{x : f(x) < 0\}$으로 두면 $A \cup B = V$이고 $A \cap B = \emptyset$이다. $x \in A$이면 $|f(x)| = f(x)$이므로 두 등식을 더해
$$
\begin{aligned}
&\sum_{y \in V} a(x, y) \bigl(|f(y)| + f(y)\bigr) \\
&\quad = \lambda |f(x)| - \lambda f(x) = 0
\end{aligned}
$$
이다. 모든 항이 $0$ 이상이므로 $0$이고, $y \in A$이면 $|f(y)| + f(y) > 0$이므로 $a(x, y) = 0$이다. $x \in B$이면 두 등식의 차에서 $\sum_{y \in V} a(x, y) \bigl(|f(y)| - f(y)\bigr) = \lambda|f(x)| + \lambda f(x) = 0$이므로, 같은 까닭으로 모든 $y \in B$에서 $a(x, y) = 0$이다.

거꾸로 그런 $A$, $B$가 있다고 하자. (2)의 (ii)의 $\varphi$에 대하여 $A$ 위에서 $\varphi$, $B$ 위에서 $-\varphi$와 같은 함수를 $f$라 한다. $x \in A$이면 $a(x, y) > 0$인 $y$는 모두 $B$에 속하므로 $\mathrm{M}f(x) = -\mathrm{M}\varphi(x) = -\lambda\varphi(x) = -\lambda f(x)$이고, $x \in B$이면 $\mathrm{M}f(x) = \mathrm{M}\varphi(x) = \lambda\varphi(x) = -\lambda f(x)$이다. $f \ne 0$이므로 $-\lambda$는 고윳값이다. 조건에서 $y = x$로 두면 $a(x, x) = 0$이다.
:::

## 예시와 반례

:::example[별 모양 그래프]
$m \ge 1$이고 꼭짓점 $0$이 $1, \dots, m$과 인접하며 다른 변이 없는 그래프를 $G$라 합시다. $\varphi(0) = \sqrt{m}$이고 나머지에서 $\varphi = 1$이면, $0$에서 이웃의 값의 합은 $m = \sqrt{m} \cdot \sqrt{m}$이고 나머지 꼭짓점에서는 $\sqrt{m} = \sqrt{m} \cdot 1$입니다. 모든 값이 양수이므로 (3)의 (i)에 의해 $\lambda^\downarrow_1(G) = \sqrt{m}$입니다. 다른 고윳값은 구하지 않았습니다. $A = \{0\}$, $B = \{1, \dots, m\}$이 (5)의 조건을 만족하므로 $-\sqrt{m}$도 고윳값입니다.
:::

:::example[고리가 하나 있는 두 점]
$V = \{1, 2\}$이고 $a(1, 1) = a(1, 2) = a(2, 1) = 1$, $a(2, 2) = 0$이라 합시다. $t = \frac{1 + \sqrt{5}}{2}$이면 $t^2 = t + 1$이므로 $\varphi = (t, 1)$에서 $\mathrm{M}\varphi = (t + 1,\ t) = t\varphi$이고, (3)의 (i)에 의해 $\lambda = t$입니다. 고윳값의 합이 $\operatorname{tr} \mathrm{M} = 1$이므로 다른 고윳값은 $1 - t$이고, $|1 - t| = t - 1 < t$입니다. $a(1, 1) \ne 0$이므로 $-\lambda$가 고윳값이 아니라는 (5)와 맞습니다.
:::

:::example[점 하나]
$V = \{v\}$이고 $a(v, v) = r \ge 0$이면 $G_a$는 꼭짓점이 하나인 그래프라 $a$는 연결되어 있습니다. $\mathrm{M}$은 $r$을 곱하는 사상이고 $\lambda = r$입니다. (5)에서 $-r$이 고윳값인 것은 $r = 0$일 때뿐이고, 이때 $A = \{v\}$, $B = \emptyset$입니다.
:::

:::counterexample[연결되어 있지 않은 두 변]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{3, 4\}\}$인 그래프에서 $\lambda = 1$입니다($\mathrm{M}e_V = e_V$). $(1, 1, 0, 0)$은 $0$ 이상인 고유벡터이지만 $0$인 값이 있고, $(1, 1, -1, -1)$은 $\lambda$에 속하지만 부호가 섞여 있습니다. $\operatorname{Ker}(\mathrm{M} - i)$의 차원은 $2$입니다. (2)의 (i)과 (iii), 그리고 (ii)의 차원에 대한 말이 깨집니다. $S = \{1, 2\}$로 줄여도 가장 큰 고윳값이 $1$로 같으므로 (4)의 엄격한 부등호도 성립하지 않습니다.
:::

:::counterexample[음의 무게]
$V = \{1, 2\}$이고 $a(1, 2) = a(2, 1) = -1$, $a(1, 1) = a(2, 2) = 0$이면 $\mathrm{M}(p, q) = (-q, -p)$이고 고윳값은 $1$과 $-1$입니다. 모든 값이 양수인 $(1, 1)$은 $1$이 아니라 $-1$에 속하고, $1$에 속하는 고유벡터는 $(1, -1)$의 실수배라 부호가 섞여 있습니다. (1)의 (iii)과 (3)에는 무게가 $0$ 이상이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[연결되어 있는 $a$에서 $\lambda$가 아닌 고윳값에 속하는 고유벡터의 값에 양수와 음수가 모두 있는 까닭은 무엇인가?]
값이 모두 $0$ 이상이면 (3)의 (i)에 의해 그 고윳값이 $\lambda$이고, 모두 $0$ 이하이면 $-1$을 곱해 같은 결론을 얻습니다. 그러므로 $\lambda$가 아닌 고윳값의 고유벡터에는 양수인 값과 음수인 값이 모두 있습니다.
:::

:::check[연결되어 있는 $a$에서 모든 $a(x, x)$를 $1$만큼 늘렸다. 늘린 무게의 인접 사상에서 가장 큰 고윳값에 $-1$을 곱한 수도 고윳값일 수 있는가?]
없습니다. 늘린 무게도 $0$ 이상이고 그래프가 그대로라 연결되어 있는데, 대각의 값이 $0$이 아니므로 (5)에 의해 그 수는 고윳값이 아닙니다. 실제로 고윳값이 모두 $1$씩 커지므로 새로 가장 작은 고윳값은 $-\lambda + 1$ 이상이고, $-(\lambda + 1)$보다 큽니다.
:::
