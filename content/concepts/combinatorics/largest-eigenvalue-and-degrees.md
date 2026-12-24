---
title: 가장 큰 고윳값과 차수
title_en: The Largest Eigenvalue and Degrees
aliases: [가장 큰 인접 고윳값의 어림, 평균 차수와 최대 차수, 부분그래프의 가장 큰 고윳값, spectral radius of a graph, average degree, maximum degree bound]
kind: theorem
field: combinatorics
msc: ["05C50", "05C07"]
level: undergrad
summary: 그래프의 인접 사상의 가장 큰 고윳값은 차수의 평균보다 작지 않고 최대 차수보다 크지 않다. 차수의 평균과 같은 것은 정확히 차수가 모두 같을 때이다. 최대 차수의 제곱근으로 아래에서, 변의 개수로 위에서 어림하고, 부분그래프로 가면 가장 큰 고윳값이 커지지 않는다는 것을 증명한다.
requires: [set-operations, finite-set, real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, square-root-exists, sum-over-a-finite-set, cauchy-schwarz-inequality, standard-inner-product, eigenvalue-and-eigenvector, inner-product-space, graph, degree-and-handshake-lemma, subgraph, components-of-a-graph, bounds-for-chromatic-number, weighted-network, symmetric-weight-operators, ordered-eigenvalues, spectrum-closed-walks-and-diameter, perron-theorem-for-symmetric-weights]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "8절 Eigenvalues of graphs 의 First properties, Theorem 8.5, p.49; 10절 Largest eigenvalues 의 The average degree, Theorem 10.6 과 그 증명과 뒤 문단, p.64; Subgraphs, Theorem 10.14 와 그 증명, Exercise 10.15, p.68; 8절의 Example 8.7, p.50, Example 8.15, pp.51–52; 12절 Spectral bounds, Theorem 12.1 뒤의 문단, p.81"
    checked: original
    note: "Theorem 10.6 이 (1)의 두 부등식과 (2)이다. 출처의 그래프는 연결이고 꼭짓점이 3개 이상이라 두 등호 조건을 나란히 진술하며, 이 항목은 왼쪽의 등호 조건에는 연결이라는 가정이 필요 없음을 나누어 적었다. 증명은 왼쪽은 상수함수의 레일리 몫, 오른쪽은 모든 값이 양수인 고유함수의 등식을 모두 더하는 것으로, 이 항목의 증명과 같은 발상이다. Theorem 10.6 뒤의 문단은 고윳값의 제곱의 합이 n 과 가장 큰 고윳값의 곱과 같은지로 차수가 모두 같은지를 알 수 있다고 적으며, 확인 질문 '고윳값의 열만 보고 모든 차수가 같은지 알 수 있는가?'가 그것이다. Theorem 10.14 의 앞부분이 (4)이다. (3)의 부등식은 Exercise 10.15 (i)에 있다. 그 연습문제는 등호가 성립하는 그래프도 묻는다. 예시 '완전그래프와 별 모양 그래프'의 두 고윳값은 Example 8.7 과 Example 8.15 에 있다. Theorem 12.1 뒤의 문단은 차수의 평균이 최대 차수나 가장 큰 고윳값과 달리 부분그래프로 갈 때 커질 수 있다고 적는다. 반례 '부분그래프에서 커지는 차수의 평균'이 그런 그래프이다."
  - ref: huang-sensitivity-conjecture
    loc: "2절, Lemma 2.3 과 그 증명, p.4; Remark, p.5"
    checked: original
    note: "Lemma 2.3 은 성분이 −1, 0, 1 이고 인접하지 않은 자리의 성분이 0 인 대칭행렬의 가장 큰 고윳값이 최대 차수 이하라는 것이다. (1)의 오른쪽 부등식은 성분이 모두 0 이거나 1 인 경우이다. 출처의 증명은 고유벡터에서 절댓값이 가장 큰 좌표를 본다. Remark 는 꼭짓점 하나를 n개와 이은 별과 고립된 꼭짓점들로 된 그래프의 가장 큰 고윳값이 √n 이라고 적는다. (3)이 등호인 예이고, 예시 '완전그래프와 별 모양 그래프'의 별과 같은 값이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프와 부분그래프는 [[graph|그래프]]와 [[subgraph|부분그래프]], 차수 $\deg_G(x)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 최대 차수 $\Delta(G)$는 [[bounds-for-chromatic-number|채색수의 어림]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. $a^G$, $\mathrm{M}_a$, $a_x$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], $\lambda^\downarrow_k(G) = \lambda^\downarrow_k(\mathrm{M}_{a^G})$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]], $0$ 이상인 대칭 무게가 연결되어 있다는 것은 [[perron-theorem-for-symmetric-weights|대칭 무게의 페론 정리]]의 것이다.

$G = (V, E)$가 그래프이고 $n = |V|$라 하자. $\frac{2|E|}{n}$는 차수의 합 $2|E|$를 꼭짓점의 개수로 나눈 것이므로 차수의 평균이다. 다음이 성립한다.

1. (평균과 최대 사이) 다음이 성립한다.
   $$
   \frac{2|E|}{n} \le \lambda^\downarrow_1(G) \le \Delta(G)
   $$
   따라서 $\lambda^\downarrow_1(G) = 0$인 것은 정확히 $E = \emptyset$일 때이다.
2. (등호)
   - (i) $\lambda^\downarrow_1(G) = \frac{2|E|}{n}$인 것은 정확히 $G$의 모든 꼭짓점의 차수가 같을 때이다. 이때 $\lambda^\downarrow_1(G)$는 그 차수이다.
   - (ii) $G$가 연결 그래프이면, $\lambda^\downarrow_1(G) = \Delta(G)$인 것도 정확히 $G$의 모든 꼭짓점의 차수가 같을 때이다.
3. (최대 차수에 의한 아래 어림) $\sqrt{\Delta(G)} \le \lambda^\downarrow_1(G)$이다.
4. (부분그래프) $H$가 $G$의 부분그래프이면 $\lambda^\downarrow_1(H) \le \lambda^\downarrow_1(G)$이다. $G$가 연결 그래프이고 $H \ne G$이면 $\lambda^\downarrow_1(H) < \lambda^\downarrow_1(G)$이다.
5. (변의 개수에 의한 위 어림) 다음이 성립한다.
   $$
   \lambda^\downarrow_1(G)^2 \le 2|E| \Bigl(1 - \frac{1}{n}\Bigr)
   $$
6. (무게가 있을 때) $a$가 $V$ 위의 $0$ 이상인 대칭 무게이면
   $$
   \begin{aligned}
   \frac{1}{n} \sum_{x \in V} a_x &\le \lambda^\downarrow_1(\mathrm{M}_a) \\
   &\le \max \{a_x : x \in V\}
   \end{aligned}
   $$
   이다. 왼쪽에서 등호인 것은 정확히 모든 $a_x$가 같을 때이다. $a$가 연결되어 있으면 오른쪽에서 등호인 것도 정확히 모든 $a_x$가 같을 때이다. 특히 $V$가 유한집합인 [[weighted-network|회로망]] $(V, c)$에서 $a = c$로 둘 수 있다.
:::

:::english
Graphs, subgraphs, the degree $\deg_G(x)$, the maximum degree $\Delta(G)$, and connected graphs are as in the entries on those notions. The weight $a^G$, the operator $\mathrm{M}_a$ and the numbers $a_x$ are those of the entry on the two operators defined by a symmetric weight, $\lambda^\downarrow_k$ is that of the entry on ordered eigenvalues, and $\lambda^\downarrow_k(G) = \lambda^\downarrow_k(\mathrm{M}_{a^G})$ is as in the entry on closed walks, diameter, and the spectrum. Connected nonnegative symmetric weights are as in the entry on Perron's theorem for symmetric weights.

Let $G = (V, E)$ be a graph and $n = |V|$. The number $\frac{2|E|}{n}$ is the sum $2|E|$ of the degrees divided by the number of vertices, that is, the average degree. The following hold.

1. (Between the average and the maximum) We have
   $$
   \frac{2|E|}{n} \le \lambda^\downarrow_1(G) \le \Delta(G).
   $$
   Hence $\lambda^\downarrow_1(G) = 0$ exactly when $E = \emptyset$.
2. (Equality)
   - (i) $\lambda^\downarrow_1(G) = \frac{2|E|}{n}$ exactly when all vertices of $G$ have the same degree. In that case $\lambda^\downarrow_1(G)$ is that degree.
   - (ii) If $G$ is a connected graph, then also $\lambda^\downarrow_1(G) = \Delta(G)$ exactly when all vertices of $G$ have the same degree.
3. (Lower bound by the maximum degree) $\sqrt{\Delta(G)} \le \lambda^\downarrow_1(G)$.
4. (Subgraphs) If $H$ is a subgraph of $G$, then $\lambda^\downarrow_1(H) \le \lambda^\downarrow_1(G)$. If $G$ is a connected graph and $H \ne G$, then $\lambda^\downarrow_1(H) < \lambda^\downarrow_1(G)$.
5. (Upper bound by the number of edges) We have
   $$
   \lambda^\downarrow_1(G)^2 \le 2|E| \Bigl(1 - \frac{1}{n}\Bigr).
   $$
6. (Weights) If $a$ is a nonnegative symmetric weight on $V$, then
   $$
   \begin{aligned}
   \frac{1}{n} \sum_{x \in V} a_x &\le \lambda^\downarrow_1(\mathrm{M}_a) \\
   &\le \max \{a_x : x \in V\}.
   \end{aligned}
   $$
   Equality holds on the left exactly when all $a_x$ are equal. If $a$ is connected, equality also holds on the right exactly when all $a_x$ are equal. In particular, one may take $a = c$ for a network $(V, c)$ with $V$ finite.
:::

## 직관

모든 꼭짓점의 차수가 $d$이면 상수함수가 고유벡터이고 가장 큰 고윳값은 $d$입니다. 차수가 고르지 않아도 가장 큰 고윳값은 평균과 최대 사이에 놓이므로, 차수의 한 가지 평균처럼 볼 수 있습니다. 상수함수를 이차식에 넣으면 보통의 평균이 나오고, 고윳값은 그보다 유리한 함수를 고를 수 있어서 작지 않습니다.

(3)은 차수가 큰 꼭짓점 하나만 있어도 고윳값이 어느 정도 커진다는 것입니다. 그 꼭짓점과 이웃들이 이루는 별 모양만 보아도 $\sqrt{\Delta(G)}$가 나옵니다. (4)는 변이나 꼭짓점을 지우면 $0$ 이상인 함수에서 이차식이 커지지 않는다는 데서 나옵니다. 차수의 평균에는 이런 성질이 없습니다. 차수가 작은 꼭짓점을 지우면 평균이 커질 수 있기 때문입니다.

(5)는 고윳값의 합이 $0$이라는 데서 나옵니다. 가장 큰 고윳값이 크면 나머지가 그만큼을 음의 쪽으로 채워야 하고, 그 때문에 제곱의 합 $2|E|$도 커집니다.

## 증명

:::idea
(6)을 먼저 보인다. 왼쪽은 상수함수를 이차식에 넣은 것이고 오른쪽은 대칭 무게의 페론 정리의 (3)에서 $\varphi = e_V$로 둔 것이다. (3)은 별 모양의 함수를 넣고, (4)는 페론 정리의 (4)이며, (5)는 고윳값의 합과 제곱의 합에 코시–슈바르츠 부등식을 쓴다.
:::

:::hint
(3)에서는 차수가 $\Delta(G)$인 꼭짓점에 $\sqrt{\Delta(G)}$를, 그 이웃에 $1$을 적은 함수를 써 보십시오.
:::

:::hint
(5)에서는 $\lambda^\downarrow_1(G)$를 나머지 $n - 1$개의 고윳값의 합으로 나타내 보십시오.
:::

:::proof
**(6).** $\mathrm{M} = \mathrm{M}_a$, $\lambda = \lambda^\downarrow_1(\mathrm{M})$이라 하자. 대칭 무게가 정하는 두 사상의 (1)과 (2)에 의해 $\mathrm{M}e_V(x) = a_x$이고 $\lVert e_V \rVert^2 = n$이므로 $\langle \mathrm{M}e_V, e_V \rangle = \sum_{x \in V} a_x$이다. 크기순 고윳값의 (3)에 의해 이것은 $\lambda n$ 이하이고, 등호인 것은 정확히 $\mathrm{M}e_V = \lambda e_V$일 때, 곧 모든 $x$에서 $a_x = \lambda$일 때이다. 모든 $a_x$가 같은 수 $d$이면 $\sum_{x \in V} a_x = nd$이고, 대칭 무게의 페론 정리의 (3)의 (i)에 의해 $\lambda = d$이므로 등호가 성립한다. 이로써 왼쪽을 보였다.

$c = \max \{a_x : x \in V\}$라 하면([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]) 모든 $x$에서 $\mathrm{M}e_V(x) = a_x \le c = c\, e_V(x)$이다. 페론 정리의 (3)의 (ii)에 의해 $\lambda \le c$이고, $a$가 연결되어 있고 $\lambda = c$이면 $\mathrm{M}e_V = c\, e_V$, 곧 모든 $a_x$가 $c$이다. 거꾸로 모든 $a_x$가 같으면 위에서 $\lambda = c$이다. 회로망의 전도도는 $0$ 이상인 대칭 무게이다(대칭 무게가 정하는 두 사상의 (4)의 (iii)).

**(1)과 (2).** $a = a^G$로 두면 $a_x = \deg_G(x)$이고 그 합은 $2|E|$, 최댓값은 $\Delta(G)$이며, $a^G$가 연결되어 있는 것은 정확히 $G$가 연결 그래프일 때이다. 그러므로 (1)의 부등식과 (2)는 (6)이다. $E = \emptyset$이면 $\Delta(G) = 0$이고, $E \ne \emptyset$이면 $\frac{2|E|}{n} > 0$이므로 (1)의 뒷말이 따른다.

**(3).** $D = \Delta(G)$라 하자. $D = 0$이면 (1)에 의해 $\lambda^\downarrow_1(G) = 0$이다. $D \ge 1$이라 하고 $\deg_G(v) = D$인 $v$를 잡아, $f(v) = \sqrt{D}$이고 $x \in \Gamma_G(v)$이면 $f(x) = 1$, 나머지에서 $f = 0$이라 하자. $v$의 이웃은 $D$개이므로 $\lVert f \rVert^2 = D + D = 2D$이다. $\mathrm{M} = \mathrm{M}_{a^G}$의 이차식 $\sum_{x \in V} \sum_{y \in V} a^G(x, y) f(x) f(y)$의 항은 모두 $0$ 이상이고, $x = v$, $y \in \Gamma_G(v)$인 항과 $y = v$, $x \in \Gamma_G(v)$인 항이 각각 $D$개이며 값이 $\sqrt{D}$이다. 따라서
$$
\begin{aligned}
2D\sqrt{D} &\le \langle \mathrm{M}f, f \rangle \\
&\le \lambda^\downarrow_1(G) \lVert f \rVert^2 \\
&= 2D\, \lambda^\downarrow_1(G)
\end{aligned}
$$
이고, $2D > 0$으로 나누면 된다.

**(4).** $H = (V', E')$이라 하자. $V'$은 $V$의 공집합이 아닌 부분집합이고, $x, y \in V'$이면 $E' \subseteq E$이므로 $0 \le a^H(x, y) \le a^G(x, y)$이다. 페론 정리의 (4)에서 $S = V'$, $b = a^H$로 두면 첫 부등식이다. $V' = V$이고 $a^H = a^G$이면 $E' = E$이므로 $H = G$이다. 그러므로 $H \ne G$이면 $V' \ne V$이거나 $a^H \ne a^G$이고, $G$가 연결 그래프이면 같은 (4)에 의해 엄격한 부등호가 성립한다.

**(5).** $\lambda_k = \lambda^\downarrow_k(G)$라 하자. $n = 1$이면 변이 없으므로 양변이 $0$이다. $n \ge 2$라 하자. 닫힌 걸음, 지름과 스펙트럼의 (2)에 의해 $\sum_{k=1}^{n} \lambda_k = 0$이고 $\sum_{k=1}^{n} \lambda_k^2 = 2|E|$이다. $\lambda_1 = -\sum_{k=2}^{n} \lambda_k$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)를 길이가 $n - 1$인 두 열 $\lambda_2, \dots, \lambda_n$과 $1, \dots, 1$에 쓰면
$$
\begin{aligned}
\lambda_1^2 &\le (n - 1) \sum_{k=2}^{n} \lambda_k^2 \\
&= (n - 1) \bigl(2|E| - \lambda_1^2\bigr)
\end{aligned}
$$
이다. 정리하면 $n\lambda_1^2 \le (n - 1) \cdot 2|E|$이고, $n$으로 나누면 된다.
:::

## 예시와 반례

:::example[삼각형에 꼭짓점 하나를 매단 그래프]
$V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, $\{3, 4\}$라 합시다. 차수는 $2, 2, 3, 1$이라 평균은 $2$이고 최대 차수는 $3$입니다. (1)과 (3)은 $2 \le \lambda^\downarrow_1(G) \le 3$과 $\sqrt{3} \le \lambda^\downarrow_1(G)$를 주고, (5)는 $\lambda^\downarrow_1(G)^2 \le 8 \cdot \frac{3}{4} = 6$, 곧 $\lambda^\downarrow_1(G) \le \sqrt{6}$을 줍니다. $\sqrt{6} < 2.45$이므로 여기서는 (5)가 최대 차수보다 나은 위 어림입니다. 연결 그래프이고 차수가 모두 같지는 않으므로 (2)에 의해 $\lambda^\downarrow_1(G)$는 $2$보다 크고 $3$보다 작습니다. 실제 값은 약 $2.170$입니다.
:::

:::example[완전그래프와 별 모양 그래프]
$V$ 위의 완전그래프에서는 차수가 모두 $n - 1$이라 $\lambda^\downarrow_1(G) = n - 1$이고, (1)의 두 등호가 모두 성립합니다. $2|E| = n(n - 1)$이므로 (5)의 오른쪽은 $(n - 1)^2$이 되어 이것도 등호입니다.

꼭짓점 $0$이 $1, \dots, m$과 인접하고 다른 변이 없는 그래프($m \ge 1$)에서는 $\Delta(G) = m$입니다. $0$에 $\sqrt{m}$, 나머지에 $1$을 적은 함수가 $\sqrt{m}$에 속하는 고유벡터이므로 페론 정리의 (3)에 의해 $\lambda^\downarrow_1(G) = \sqrt{m}$이고, (3)이 등호입니다. 차수의 평균 $\frac{2m}{m + 1}$은 $2$보다 작으므로, $m$이 크면 (3)이 (1)보다 훨씬 나은 아래 어림입니다.
:::

:::counterexample[삼각형과 고립된 꼭짓점]
$V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$인 그래프를 $G$라 합시다. (1)에 의해 $\lambda^\downarrow_1(G) \le 2$이고 $(1, 1, 1, 0)$이 $2$에 속하는 고유벡터이므로 $\lambda^\downarrow_1(G) = 2 = \Delta(G)$입니다. 그런데 꼭짓점 $4$의 차수는 $0$입니다. 또 $H = G - 4$는 $G$와 다른 부분그래프이지만 $\lambda^\downarrow_1(H) = 2$입니다. (2)의 (ii)와 (4)의 뒷말에는 $G$가 연결 그래프라는 가정이 필요합니다.
:::

:::counterexample[부분그래프에서 커지는 차수의 평균]
서로 다른 두 꼭짓점이 모두 인접한 꼭짓점 $1, 2, 3, 4$에 꼭짓점 $5$와 변 $\{4, 5\}$를 더한 그래프를 $G$라 합시다. 변이 $7$개이므로 차수의 평균은 $\frac{14}{5} = 2.8$인데, 부분그래프 $G - 5$는 완전그래프라 차수의 평균이 $3$입니다. 차수의 평균은 부분그래프로 갈 때 커질 수 있습니다. 가장 큰 고윳값은 (4)에 의해 그렇지 않아서 $\lambda^\downarrow_1(G) > \lambda^\downarrow_1(G - 5) = 3$입니다.
:::

## 확인 질문

:::check[고윳값의 열만 보고 모든 차수가 같은지 알 수 있는가?]
알 수 있습니다. 고윳값이 $n$개이고 닫힌 걸음, 지름과 스펙트럼의 (2)에 의해 제곱의 합이 $2|E|$이므로, 차수의 평균 $\frac{2|E|}{n}$이 고윳값으로 정해집니다. (2)의 (i)에 의해 이것이 가장 큰 고윳값과 같은지 보면 됩니다. $G$가 연결 그래프가 아니어도 됩니다.
:::

:::check[변이 있는 그래프의 가장 큰 고윳값이 $1$보다 작을 수 있는가?]
없습니다. 변이 있으면 $\Delta(G) \ge 1$이므로 (3)에 의해 $\lambda^\downarrow_1(G) \ge 1$입니다. (4)로도 보입니다. 변 하나와 그 두 끝점으로 된 부분그래프의 가장 큰 고윳값이 $1$입니다.
:::
