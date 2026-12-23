---
title: 회로망 위의 조화함수
title_en: Harmonic Functions on a Network
aliases: [회로망의 조화함수, 이산 조화함수, 회로망의 라플라시안, harmonic function on a network, discrete harmonic function, network Laplacian]
kind: definition
field: probability
msc: ["31C20", "60J45", "05C81"]
level: undergrad
summary: 회로망의 한 점에서의 함숫값과 이웃의 값의 차를 전도도로 무게를 주어 더한 작용소를 정의하고, 그 값이 0 인 것, 곧 함숫값이 다음 걸음에서의 값의 평균과 같은 것을 조화라 부른다. 선형성과 여러 걸음 뒤의 평균, 유한한 회로망에서 전이행렬과 라플라스 행렬로 적는 법을 보인다.
requires: [weighted-network, examples-of-networks, path-space-of-a-network, function, set-operations, mathematical-induction, real-number-arithmetic, sum-over-a-finite-set, matrix, matrix-vector-product, graph, degree-and-handshake-lemma, laplacian-matrix-of-a-graph]
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.1.5 Harmonic functions in one dimension; the Uniqueness Principle (p.6); 1.2.2 Harmonic functions in two dimensions (p.13), Exercise 1.2.1 (p.14); 1.2.4 (p.17–18); 1.2.6 (p.28); 1.3.2 Voltages for general networks (p.34–36)"
    checked: original
    note: "출처 1.1.5(p.6)는 한 줄의 점 위에서 안쪽 점의 값이 양옆의 값의 평균인 함수를 harmonic 이라 하고, 1.2.2(p.13)는 평면 격자의 점의 모임에서 안쪽 점의 값이 네 이웃의 값의 평균인 함수를 같은 이름으로 부른다. 예시 '2차원 격자의 두 조화함수'가 이 뜻의 조화함수이다. 1.2.6(p.28)은 흡수하지 않는 상태 i 마다 f(i) 가 P_ij f(j) 를 j 에 걸쳐 더한 것과 같은 f 를 'harmonic function for P' 라 하고, 열벡터로 적으면 Pf = f 라는 것과 같다고 한다. (4)의 둘째와 셋째 문장이 이것에 해당한다. 출처는 흡수 상태의 행이 저절로 식을 만족하는 연쇄를 다루고, 이 항목은 조화인 점을 따로 밝힌다. 1.3.2(p.35)는 키르히호프의 전류 법칙을 Σ_y (v_x − v_y) C_xy = 0 으로 적고 나누어 v_x = Σ_y P_xy v_y 를 얻는다. 이 항목의 L_c v(x) 는 앞 식의 왼쪽이고 (1)은 그 나눗셈이다. (2)의 끝은 Exercise 1.2.1(p.14)이 묻는 중첩 원리이다. (3)은 출처 p.28 의 P^n f = f 를 점이 무한히 많은 회로망에서도 쓸 수 있게 한 점 둘레의 유한 합으로 적은 것이다. 출처 1.2.4(p.17–18)는 u_xx + u_yy = 0 을 만족하는 함수도 조화함수라 부르며 격자의 문제와 견주는데, 진술이 이름은 같지만 다른 정의라고 밝힌 것이 그 함수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망 $(V, c)$, $\operatorname{nb}(x)$, $c_x$, $D_r(x)$와 바깥 이웃의 집합 $\partial D$는 [[weighted-network|회로망과 전도도]]의 것이고, $p(x, y)$, $p_n(x, y)$와 유한한 회로망의 전이행렬은 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $(V, c)$는 회로망이고 $S \subseteq V$이며 $v : S \to \mathbb{R}$는 함수라 하자.

$x \in S$이고 $\operatorname{nb}(x) \subseteq S$일 때
$$
\begin{aligned}
&\mathrm{L}_c v(x) \\
&\quad = \sum_{y \in \operatorname{nb}(x)} c(x, y) \bigl(v(x) - v(y)\bigr)
\end{aligned}
$$
로 쓴다. 이런 $x$에서 $v$가 $x$**에서 조화**라는 것은 정확히 $\mathrm{L}_c v(x) = 0$일 때이다. $D \subseteq V$이고 $D \cup \partial D \subseteq S$이면 모든 $x \in D$에서 $\operatorname{nb}(x) \subseteq D \cup \partial D \subseteq S$이다. 이때 $v$가 모든 $x \in D$에서 조화이면 $v$가 $D$**에서 조화**(harmonic on $D$)라 한다. $D = \emptyset$이면 모든 $v$가 $D$에서 조화이다.

열린집합 위의 두 번 연속미분가능한 함수에 대한 조화함수와 이름은 같지만 다른 정의이다. 여기서는 늘 "회로망의 $D$에서 조화"의 뜻이다.

다음이 성립한다.

1. (평균과 같다) $x \in S$이고 $\operatorname{nb}(x) \subseteq S$이면
   $$
   \begin{aligned}
   &\mathrm{L}_c v(x) \\
   &\ = c_x \Bigl( v(x) \\
   &\qquad - \sum_{y \in \operatorname{nb}(x)} p(x, y)\, v(y) \Bigr)
   \end{aligned}
   $$
   이다. 따라서 $v$가 $x$에서 조화인 것은 정확히 $v(x) = \sum_{y \in \operatorname{nb}(x)} p(x, y)\, v(y)$일 때이다. $x$에 고리가 있을 때 $y = x$인 항은 $\mathrm{L}_c v(x)$에서 $0$이다.
2. (선형) $u : S \to \mathbb{R}$도 함수이고 $\alpha$, $\beta$가 실수이며 $x$가 (1)과 같으면
   $$
   \begin{aligned}
   &\mathrm{L}_c(\alpha u + \beta v)(x) \\
   &\quad = \alpha\, \mathrm{L}_c u(x) + \beta\, \mathrm{L}_c v(x)
   \end{aligned}
   $$
   이다. 상수함수는 (1)의 모든 $x$에서 조화이다. 따라서 $v$에 상수를 더해도 $\mathrm{L}_c v(x)$는 그대로이고, $u$와 $v$가 $D$에서 조화이면 $\alpha u + \beta v$도 $D$에서 조화이다.
3. (여러 걸음 뒤의 평균) $n$이 $0$ 이상인 정수이고 $D_n(x) \subseteq S$라 하자. $n = 0$이거나, $n \ge 1$이고 $v$가 $D_{n-1}(x)$에서 조화이면
   $$
   v(x) = \sum_{y \in D_n(x)} p_n(x, y)\, v(y)
   $$
   이다.
4. (유한한 회로망) $r$이 자연수이고 $S = V = \{1, \dots, r\}$이면 $v \in \mathbb{R}^r$이다. $P$가 $(V, c)$의 전이행렬이면 $v$가 $x$에서 조화인 것은 정확히 [[matrix-vector-product|행렬과 벡터의 곱]] $Pv$의 $x$번째 값이 $v(x)$일 때이다. 특히 $v$가 $V$에서 조화인 것은 정확히 $Pv = v$일 때이다. $G$가 꼭짓점 집합이 $V$이고 모든 꼭짓점의 차수가 $1$ 이상인 그래프이고 $c = c^G$가 [[examples-of-networks|회로망의 예]]의 (1)의 것이면, $\mathrm{L}_c v(x)$는 $L_G v$의 $x$번째 값이다. 여기서 $L_G$는 [[laplacian-matrix-of-a-graph|그래프의 라플라스 행렬]]의 것이다.
:::

:::english
A network $(V, c)$, $\operatorname{nb}(x)$, $c_x$, $D_r(x)$ and the set $\partial D$ of outer neighbours are as in the entry on networks and conductances, and $p(x, y)$, $p_n(x, y)$ and the transition matrix of a finite network are as in the entry on random walk on a network and its path spaces. Sums over a finite set are as in the entry on such sums. Let $(V, c)$ be a network, $S \subseteq V$, and $v : S \to \mathbb{R}$ a function.

If $x \in S$ and $\operatorname{nb}(x) \subseteq S$, we write
$$
\begin{aligned}
&\mathrm{L}_c v(x) \\
&\quad = \sum_{y \in \operatorname{nb}(x)} c(x, y) \bigl(v(x) - v(y)\bigr).
\end{aligned}
$$
For such $x$ we say that $v$ is **harmonic at** $x$ exactly when $\mathrm{L}_c v(x) = 0$. If $D \subseteq V$ and $D \cup \partial D \subseteq S$, then $\operatorname{nb}(x) \subseteq D \cup \partial D \subseteq S$ for every $x \in D$. In this case, if $v$ is harmonic at every $x \in D$, we say that $v$ is **harmonic on** $D$. If $D = \emptyset$, every $v$ is harmonic on $D$.

The name is the same as for harmonic functions among twice continuously differentiable functions on open sets, but the definition is a different one. Here it always means "harmonic on $D$ in the network".

The following hold.

1. (Equal to the average) If $x \in S$ and $\operatorname{nb}(x) \subseteq S$, then
   $$
   \begin{aligned}
   &\mathrm{L}_c v(x) \\
   &\ = c_x \Bigl( v(x) \\
   &\qquad - \sum_{y \in \operatorname{nb}(x)} p(x, y)\, v(y) \Bigr).
   \end{aligned}
   $$
   Hence $v$ is harmonic at $x$ exactly when $v(x) = \sum_{y \in \operatorname{nb}(x)} p(x, y)\, v(y)$. If there is a loop at $x$, the term with $y = x$ in $\mathrm{L}_c v(x)$ is $0$.
2. (Linearity) If $u : S \to \mathbb{R}$ is also a function, $\alpha$, $\beta$ are real numbers and $x$ is as in (1), then
   $$
   \begin{aligned}
   &\mathrm{L}_c(\alpha u + \beta v)(x) \\
   &\quad = \alpha\, \mathrm{L}_c u(x) + \beta\, \mathrm{L}_c v(x).
   \end{aligned}
   $$
   A constant function is harmonic at every $x$ as in (1). Hence adding a constant to $v$ does not change $\mathrm{L}_c v(x)$, and if $u$ and $v$ are harmonic on $D$, then so is $\alpha u + \beta v$.
3. (Average after several steps) Let $n$ be a nonnegative integer with $D_n(x) \subseteq S$. If $n = 0$, or if $n \ge 1$ and $v$ is harmonic on $D_{n-1}(x)$, then
   $$
   v(x) = \sum_{y \in D_n(x)} p_n(x, y)\, v(y).
   $$
4. (Finite networks) If $r$ is a natural number and $S = V = \{1, \dots, r\}$, then $v \in \mathbb{R}^r$. If $P$ is the transition matrix of $(V, c)$, then $v$ is harmonic at $x$ exactly when the $x$th value of the matrix–vector product $Pv$ is $v(x)$. In particular $v$ is harmonic on $V$ exactly when $Pv = v$. If $G$ is a graph with vertex set $V$ in which every vertex has degree at least $1$ and $c = c^G$ is as in (1) of the entry on examples of networks, then $\mathrm{L}_c v(x)$ is the $x$th value of $L_G v$. Here $L_G$ is as in the entry on the Laplacian matrix of a graph.
:::

## 직관

$v(x)$를 점 $x$의 높이라고 생각해 봅시다. $x$에서 조화라는 것은 $x$의 높이가 이웃들의 높이의 평균이라는 뜻이고, 평균은 한 걸음 옮겨 갈 확률로 냅니다. 그래서 조화인 점에서는 한 걸음을 옮겨도 높이의 기댓값이 달라지지 않습니다. (3)은 걷는 동안 늘 조화인 점에 있었다면 여러 걸음 뒤에도 그렇다는 것입니다.

$v$를 전압으로 읽으면 $c(x, y)(v(x) - v(y))$는 $x$에서 $y$로 흐르는 전류이고, $\mathrm{L}_c v(x)$는 $x$에서 나가는 전류를 모두 더한 것입니다. 조화라는 것은 $x$로 들어온 전류가 모두 나간다는 말이 됩니다. 이 강의는 이 말을 비유로만 쓰고, 정의와 증명은 위의 식으로 합니다.

고리는 $\mathrm{L}_c$에 나타나지 않습니다. 제자리에 머무는 걸음은 높이를 바꾸지 않기 때문입니다. 하지만 $c_x$와 $p(x, y)$에는 나타나므로 (1)의 오른쪽의 두 인수는 고리에 따라 달라질 수 있지만, 그 곱은 달라지지 않습니다.

## 성질의 증명

:::idea
모두 유한 합의 계산이다. (3)은 $p_{n+1}(x, y)$를 마지막 걸음으로 나누고 더하는 순서를 바꾸는 귀납이다.
:::

:::proof
합은 유한집합 위의 합의 번호로, 걷기는 회로망 위의 걷기와 경로 공간의 번호로 인용한다. $x \in D$이고 $y \in \operatorname{nb}(x)$이면 $y \in D$이거나 $y \in V - D$이고, 뒤의 경우 $y \in \partial D$이다. 그래서 정의의 포함 관계가 성립한다.

**(1)의 증명.** 합의 (4)의 (i)과 $c_x$의 정의에 의해
$$
\begin{aligned}
&\mathrm{L}_c v(x) \\
&\quad = c_x\, v(x) - \sum_{y \in \operatorname{nb}(x)} c(x, y)\, v(y)
\end{aligned}
$$
이고 $c(x, y) = c_x\, p(x, y)$이다. $c_x > 0$이므로 둘째 문장이 따른다. $y = x$이면 $v(x) - v(y) = 0$이다.

**(2)의 증명.** 항마다 $(\alpha u + \beta v)(x) - (\alpha u + \beta v)(y) = \alpha (u(x) - u(y)) + \beta (v(x) - v(y))$이므로 합의 (4)의 (i)이다. 상수함수에서는 모든 항이 $0$이다. 나머지는 이 둘에서 나온다.

**(3)의 증명.** $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 $D_0(x) = \{x\}$이고 $p_0(x, x) = 1$이다. $n$에서 성립한다고 하고 $D_{n+1}(x) \subseteq S$이며 $v$가 $D_n(x)$에서 조화라 하자. $n \ge 1$이면 $D_{n-1}(x) \subseteq D_n(x)$이므로 귀납 가정을 쓸 수 있다. $z \in D_n(x)$이면 $\operatorname{nb}(z) \subseteq D_{n+1}(x)$이고(회로망과 전도도의 (2)의 (iii)) $\operatorname{nb}(z)$ 밖의 $y$에서 $p(z, y) = 0$이므로, (1)에 의해 $v(z) = \sum_{y \in D_{n+1}(x)} p(z, y)\, v(y)$이다. 따라서 귀납 가정과 합의 (4)의 (i), (7)에 의해
$$
\begin{aligned}
&v(x) = \sum_{z \in D_n(x)} p_n(x, z)\, v(z) \\
&\ = \sum_{y \in D_{n+1}(x)} \Bigl( \sum_{z \in D_n(x)} p_n(x, z) \\
&\qquad\qquad\qquad \cdot p(z, y) \Bigr) v(y)
\end{aligned}
$$
이다. 걷기의 (5)의 (iii)과 $p_1 = p$에 의해 괄호 안은 $p_{n+1}(x, y)$이다.

**(4)의 증명.** 행렬과 벡터의 곱의 (1)에 의해 $Pv$의 $x$번째 값은 $\sum_{y \in V} p(x, y)\, v(y)$이고, 이것은 회로망과 전도도의 (1)의 (ii)에 의해 (1)의 합과 같다. $c = c^G$이면 $\operatorname{nb}(x) = \Gamma_G(x)$이고 $c^G_x = \deg_G(x)$이다. $L_G$의 정의에 의해 $L_G v$의 $x$번째 값은
$$
\deg_G(x)\, v(x) - \sum_{y \in \Gamma_G(x)} v(y)
$$
이고, 이것은 (1)의 증명의 첫 식에서 $c(x, y) = 1$로 둔 것이다.
:::

## 예시와 반례

:::example[네 점 회로망에서 두 점의 값을 정했을 때]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$, $c(3, 3) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $v(1) = 1$, $v(3) = 0$이라 합시다. $v$가 $\{2, 4\}$에서 조화이려면 $v(2) = \tfrac{2}{3} \cdot 1 + \tfrac{1}{3} \cdot 0 = \tfrac{2}{3}$, $v(4) = \tfrac{1}{4} \cdot 1 + \tfrac{3}{4} \cdot 0 = \tfrac{1}{4}$이어야 합니다. 이때 $\mathrm{L}_c v(1) = 2 \cdot \tfrac{1}{3} + 1 \cdot \tfrac{3}{4} = \tfrac{17}{12}$이고 $\mathrm{L}_c v(3) = -\tfrac{2}{3} - \tfrac{3}{4} = -\tfrac{17}{12}$입니다. $3$에 있는 고리는 이 계산에 들어오지 않습니다.
:::

:::example[2차원 격자의 두 조화함수]
$2$차원 격자에서 $x = (x(1), x(2))$에 대하여 $v(x) = x(1)\, x(2)$로 두면 네 이웃의 값의 합은 $4\, x(1)\, x(2)$이므로 $\mathbb{Z}^2$에서 조화입니다. $u(x) = x(1)^2 - x(2)^2$에서는 앞의 두 이웃이 합 $2 x(1)^2 + 2 - 2 x(2)^2$를, 뒤의 두 이웃이 합 $2 x(1)^2 - 2 x(2)^2 - 2$를 주므로 역시 조화입니다.
:::

:::counterexample[제곱의 합은 격자에서 조화가 아니다]
$2$차원 격자에서 $f(x) = x(1)^2 + x(2)^2$으로 두면 네 이웃의 값의 합은 $4 f(x) + 4$입니다. 따라서 모든 점에서 $\mathrm{L}_c f(x) = -4$이고 $f$는 어느 점에서도 조화가 아닙니다. 한 걸음마다 $f$의 기댓값은 $1$씩 커집니다.
:::

## 확인 질문

:::check[(3)에서 $v$ 가 $x$ 에서만 조화이면 두 걸음 뒤의 평균도 $v(x)$ 인가?]
그렇다고 할 수 없습니다. 전도도가 모두 $1$인 구간 회로망 $\{0, 1, 2, 3\}$에서 $v(0) = 0$, $v(1) = 1$, $v(2) = 2$, $v(3) = 7$이면 $v$는 $1$에서 조화이지만, $1$에서 두 걸음 뒤에는 확률 $\tfrac{3}{4}$으로 $1$, 확률 $\tfrac{1}{4}$로 $3$에 있으므로 평균은 $\tfrac{3}{4} + \tfrac{7}{4} = \tfrac{5}{2}$입니다. (3)은 $D_1(1) = \{0, 1, 2\}$에서 조화일 것을 요구합니다.
:::

:::check[고리의 전도도를 바꾸면 조화인 함수가 달라지는가?]
달라지지 않습니다. $\mathrm{L}_c v(x)$에서 $y = x$인 항이 $0$이므로, $x$에 자기 자신이 아닌 이웃이 있으면 $c(x, x)$를 $0$ 이상인 다른 값으로 바꾸어도 $\mathrm{L}_c v(x)$가 그대로입니다. 걷기는 달라집니다. 고리가 무거울수록 제자리에 오래 머뭅니다.
:::
