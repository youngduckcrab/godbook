---
title: 무게가 있는 행렬-나무 정리
title_en: The Weighted Matrix-Tree Theorem
aliases: [회로망의 라플라스 행렬, 전도도가 있는 행렬-나무 정리, weighted matrix-tree theorem, network Laplacian, Kirchhoff's matrix-tree theorem for networks]
kind: corollary
field: combinatorics
msc: ["05C50", "05C05", "05C22"]
level: undergrad
summary: 유한한 연결 회로망의 라플라스 행렬에서 한 점의 행과 열을 지운 행렬식이 생성나무의 무게의 합과 같음을 윌슨 알고리즘에서 이끌어 낸다. 두 점의 행과 열을 지우면 두 조각 숲의 무게의 합이 되고, 전도도가 모두 1이면 생성나무의 개수를 세는 행렬-나무 정리가 된다.
requires: [weighted-network, path-space-of-a-network, voltage-and-expected-visits, effective-conductance, unit-current-potential, loop-erased-walk-distribution, weighted-spanning-trees, kirchhoff-theorem-on-currents, wilson-algorithm, matrix, determinant, minor-matrix, laplacian-matrix-of-a-graph, matrix-tree-theorem, components-of-a-graph, spanning-tree, injective-surjective-bijective, mathematical-induction, sum-over-a-finite-set, product-over-a-finite-set-in-a-commutative-ring, real-number-arithmetic]
proof: full
sources:
  - ref: kozdron-richards-stroock-wilson-algorithm
    loc: "5. Wilson's Algorithm and Kirchhoff's Formula, 식 (12), (15), (16) (p.9–11)"
    checked: original
    note: "출처는 고리가 없고 변의 무게가 모두 같은 연결 그래프에서, 윌슨 알고리즘이 나무를 하나 만들 확률이 라플라스 행렬에서 한 행과 한 열을 지운 행렬식의 역수라는 것(식 (15))에서 생성나무의 개수를 얻는다(식 (16)). (2)의 증명은 같은 길을 무게가 있는 회로망에서 간 것이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.19.1–5.19.2, Definition 5.19.1 (d), Theorem 5.19.2, Example 5.19.3 (p.279–280); 5.19.4 (p.282–283); 5.19.5, Exercise 5.30 의 풀이와 식 (45) (p.284–286); 5.14.3, Proposition 5.14.6 (p.230)"
    checked: original
    note: "출처는 방향 다중그래프의 화살에 가환환의 원소를 무게로 주고, 라플라스 행렬에서 r 번째 행과 열을 지운 행렬식이 r 로 가는 나무의 무게의 합이라고 진술한다(Theorem 5.19.2). (2)는 화살이 두 방향으로 같은 양수 무게를 갖는 경우에 해당한다. 출처의 증명은 5.19.4 (p.282–283)에서 무게가 음이 아닌 정수인 경우를 겹친 화살로 바꾸고 다항식의 항등식으로 넓힌다. 예시 '점마다 붙은 수를 곱한 전도도'는 Exercise 5.30 의 풀이가 완전그래프의 변 ij 에 무게 x_i x_j 를 주고 식 (45)로 얻는 x₁x₂⋯xₙ(x₁ + x₂ + ⋯ + xₙ)ⁿ⁻² 의 n = 3 인 경우이다. 반례 '한 점도 지우지 않은 행렬식'의 0 은 Proposition 5.14.6 에 있고, 열을 모두 더하는 까닭도 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 연결 회로망, $c_x$, $G_c$는 [[weighted-network|회로망과 전도도]]의 것이고, $\mathsf{d}(D)$는 [[loop-erased-walk-distribution|고리를 지운 걷기의 분포]], $\mathrm{W}_c$, $\mathrm{W}_c(a, b)$와 유한집합 위의 곱 $\prod$는 [[weighted-spanning-trees|생성나무와 두 조각 숲의 무게]], $\operatorname{Reff}$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이다. 행렬과 행렬식은 [[matrix|행렬]]과 [[determinant|행렬식]]의 것이고, $A^{(r,r)}$은 [[minor-matrix|소행렬]], 그래프의 라플라스 행렬 $L_G$는 [[laplacian-matrix-of-a-graph|그래프의 라플라스 행렬]]의 것이다. $(V, c)$는 연결 회로망이고 $V$는 유한집합이라 하자.

**회로망의 라플라스 행렬.** $x, y \in V$에 대하여 실수
$$
\begin{gathered}
\ell_c(x, x) = c_x - c(x, x), \\
\ell_c(x, y) = -c(x, y) \quad (x \ne y)
\end{gathered}
$$
로 쓴다. $r$이 자연수이고 $V = \{1, \dots, r\}$일 때, $(x, y)$ 성분이 $\ell_c(x, y)$인 $r \times r$ 행렬을 $(V, c)$의 **라플라스 행렬**(Laplacian matrix of the network)이라 하고 $\mathsf{K}_c$로 쓴다. $\ell_c(x, x)$는 $x$와 다른 점들과의 전도도의 합이므로 고리의 전도도는 $\mathsf{K}_c$에 나타나지 않는다.

**점을 지운 행렬식.** $D \subseteq V$이고 $D \ne V$일 때
$$
\mathsf{k}_c(D) = \mathsf{d}(D) \prod_{x \in D} c_x
$$
로 쓴다. $\mathsf{k}_c(\emptyset) = 1$이다.

다음이 성립한다.

1. (행렬식) $D \subseteq V$, $D \ne \emptyset$, $D \ne V$이고 $t = |D|$이며 $\tau : \{1, \dots, t\} \to D$가 전단사이면, $(k, l)$ 성분이 $\ell_c(\tau(k), \tau(l))$인 $t \times t$ 행렬의 행렬식은 $\mathsf{k}_c(D)$이다. 이 수는 양수이고 $\tau$와 고리의 전도도에 따라 달라지지 않는다.
2. (무게가 있는 행렬-나무 정리) 모든 $\rho_0 \in V$에서
   $$
   \mathrm{W}_c = \mathsf{k}_c(V - \{\rho_0\})
   $$
   이다. $r \ge 2$이고 $V = \{1, \dots, r\}$이면 모든 $\rho_0 \in V$에서
   $$
   \mathrm{W}_c = \det (\mathsf{K}_c)^{(\rho_0, \rho_0)}
   $$
   이다.
3. (전도도가 모두 1일 때) $r \ge 2$이고 $V = \{1, \dots, r\}$이며 $G_c$의 모든 변의 전도도가 $1$이면 $\mathsf{K}_c = L_{G_c}$이고, (2)는 $G_c$의 생성나무의 개수가 $\det (L_{G_c})^{(\rho_0, \rho_0)}$이라는 말이다. 이것은 연결 그래프 $G_c$에 대한 [[matrix-tree-theorem|행렬-나무 정리]]의 (1)과 같은 등식이다. $V = \{1, \dots, r\}$인 연결 그래프는 모두 이런 $G_c$이다.
4. (두 점을 지울 때) $a, b \in V$가 서로 다르면
   $$
   \mathrm{W}_c(a, b) = \mathsf{k}_c(V - \{a, b\})
   $$
   이고
   $$
   \operatorname{Reff}(a, b) = \frac{\mathsf{k}_c(V - \{a, b\})}{\mathsf{k}_c(V - \{b\})}
   $$
   이다.
:::

:::english
Networks, $c_x$, $G_c$, $\mathsf{d}(D)$, $\mathrm{W}_c$, $\mathrm{W}_c(a, b)$, products over finite sets, $\operatorname{Reff}$, matrices, determinants, the matrices $A^{(r,r)}$ and the Laplacian matrix $L_G$ of a graph are as in the earlier items. Let $(V, c)$ be a connected network with $V$ finite.

**The Laplacian matrix of a network.** For $x, y \in V$ put $\ell_c(x, x) = c_x - c(x, x)$ and $\ell_c(x, y) = -c(x, y)$ for $x \ne y$. If $r$ is a positive integer and $V = \{1, \dots, r\}$, the $r \times r$ matrix with $(x, y)$ entry $\ell_c(x, y)$ is called the **Laplacian matrix** of $(V, c)$ and is written $\mathsf{K}_c$. Since $\ell_c(x, x)$ is the sum of the conductances between $x$ and the other points, the conductances of loops do not appear in $\mathsf{K}_c$.

**Determinants with points removed.** For $D \subseteq V$ with $D \ne V$ write $\mathsf{k}_c(D) = \mathsf{d}(D) \prod_{x \in D} c_x$. Thus $\mathsf{k}_c(\emptyset) = 1$.

The following hold.

1. (Determinants) If $D \subseteq V$, $D \ne \emptyset$, $D \ne V$, $t = |D|$ and $\tau : \{1, \dots, t\} \to D$ is a bijection, then the $t \times t$ matrix with $(k, l)$ entry $\ell_c(\tau(k), \tau(l))$ has determinant $\mathsf{k}_c(D)$. This number is positive and does not depend on $\tau$ or on the conductances of loops.
2. (The weighted matrix-tree theorem) For every $\rho_0 \in V$ we have $\mathrm{W}_c = \mathsf{k}_c(V - \{\rho_0\})$. If $r \ge 2$ and $V = \{1, \dots, r\}$, then $\mathrm{W}_c = \det (\mathsf{K}_c)^{(\rho_0, \rho_0)}$ for every $\rho_0 \in V$.
3. (All conductances equal to 1) If $r \ge 2$, $V = \{1, \dots, r\}$ and every edge of $G_c$ has conductance $1$, then $\mathsf{K}_c = L_{G_c}$, and (2) says that the number of spanning trees of $G_c$ is $\det (L_{G_c})^{(\rho_0, \rho_0)}$. This is the same equality as (1) of the matrix-tree theorem for the connected graph $G_c$. Every connected graph with $V = \{1, \dots, r\}$ is such a $G_c$.
4. (Removing two points) If $a, b \in V$ are distinct, then $\mathrm{W}_c(a, b) = \mathsf{k}_c(V - \{a, b\})$ and $\operatorname{Reff}(a, b) = \mathsf{k}_c(V - \{a, b\}) / \mathsf{k}_c(V - \{b\})$.
:::

## 직관

윌슨 알고리즘은 나무마다의 확률을 나무의 무게를 하나의 수로 나눈 꼴로 적어 줍니다. 그 수는 나무와 상관없이 정해지고, 확률을 모두 더하면 $1$이므로 무게의 합이 됩니다. 이 항목이 더하는 것은 그 수가 회로망의 전도도로 바로 적은 행렬의 행렬식이라는 것입니다. 걷기의 전이확률 $c(x, y) / c_x$로 만든 행렬 $I - Q$에서 $x$의 행에 $c_x$를 곱하면 분모가 사라지고, 대각에는 다른 점으로 나가는 전도도의 합이, 나머지에는 전도도에 음의 부호를 붙인 것이 남습니다.

점 하나의 행과 열을 지우는 것은 그 점에 닿으면 걷기를 멈춘다는 뜻입니다. 어느 점을 뿌리로 삼아도 만들어지는 나무의 분포가 같으므로 어느 행과 열을 지워도 행렬식이 같습니다. 두 점을 지우면 뿌리가 둘인 셈이고, 나무 대신 두 뿌리를 가르는 두 조각 숲의 무게의 합이 나옵니다. 둘의 비가 유효저항입니다.

[[matrix-tree-theorem|행렬-나무 정리]]의 증명은 행렬식을 부모를 고르는 함수마다의 합으로 펼쳤습니다. 여기서는 걷기의 확률을 더하면 $1$이라는 것에서 같은 등식이 나옵니다.

## 증명

:::idea
$\ell_c$로 만든 행렬의 행마다 $c_x$를 묶어 내면 $I - Q$가 남는다. 나머지는 윌슨의 정리와, 방문 횟수의 기댓값을 유효저항과 행렬식의 비로 각각 적은 두 식이다.
:::

:::hint
$\ell_c(x, x) = c_x(1 - p(x, x))$이고 $x \ne y$이면 $\ell_c(x, y) = -c_x\, p(x, y)$입니다.
:::

:::hint
(4)에서는 $D = V - \{b\}$일 때 $G_D(a, a)$를 두 가지로 적습니다.
:::

:::proof
"걷기의 (n)"은 고리를 지운 걷기의 분포의 (n)을 뜻하고, $p(x, y) = c(x, y) / c_x$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다.

**(1)의 증명.** $(k, l)$ 성분이 $p(\tau(k), \tau(l))$인 $t \times t$ 행렬을 $Q_\tau$라 하면 $\det(I_t - Q_\tau) = \mathsf{d}(D)$이다(걷기의 (4)). $x \in D$에서 $\ell_c(x, x) = c_x(1 - p(x, x))$이고 $x \ne y$이면 $\ell_c(x, y) = c_x(0 - p(x, y))$이므로, 진술의 행렬의 $k$번째 행은 $I_t - Q_\tau$의 $k$번째 행의 $c_{\tau(k)}$배이다. $I_t - Q_\tau$에서 시작해 $k = 1, \dots, t$번째 행에 차례로 $c_{\tau(k)}$를 곱하면 행렬식의 (7)의 (b)에 의해 진술의 행렬의 행렬식은
$$
\begin{aligned}
&c_{\tau(1)} \cdots c_{\tau(t)} \det(I_t - Q_\tau) \\
&\quad = \mathsf{d}(D) \prod_{x \in D} c_x
\end{aligned}
$$
이다. $\mathsf{d}(D) > 0$이고(걷기의 (4)의 (i)) $c_x > 0$이므로 양수이다. $\mathsf{k}_c(D)$의 정의에는 $\tau$가 나오지 않고, $\ell_c$의 값은 고리의 전도도에 따라 달라지지 않는다.

**(2)의 증명.** 첫 식은 [[wilson-algorithm|윌슨 알고리즘]]의 (5)이다. $r \ge 2$이고 $V = \{1, \dots, r\}$이라 하자. 소행렬의 정의와 (1)에 의해 $s_{\rho_0}$은 $\{1, \dots, r - 1\}$에서 $V - \{\rho_0\}$으로의 전단사이고, $(\mathsf{K}_c)^{(\rho_0, \rho_0)}$의 $(k, l)$ 성분은 $\ell_c(s_{\rho_0}(k), s_{\rho_0}(l))$이다. (1)을 $D = V - \{\rho_0\}$, $\tau = s_{\rho_0}$에 쓴다.

**(3)의 증명.** $\ell_c(x, x)$는 $x$와 다른 $y$에 걸친 $c(x, y)$의 합이고, 이 값은 $\{x, y\}$가 $G_c$의 변이면 $1$, 아니면 $0$이므로 그 합은 $G_c$에서 $x$의 차수이다. $x \ne y$이면 $\ell_c(x, y)$는 $\{x, y\}$가 변이면 $-1$, 아니면 $0$이다. 따라서 $\mathsf{K}_c = L_{G_c}$이다. 생성나무와 두 조각 숲의 무게의 (2)에 의해 $\mathrm{W}_c$는 $G_c$의 생성나무의 개수이다. 거꾸로 $G$가 $V = \{1, \dots, r\}$인 연결 그래프이면 $r \ge 2$이므로 모든 꼭짓점이 이웃을 갖고, 변의 두 끝 사이의 전도도를 $1$, 나머지를 $0$으로 둔 것은 회로망이며 그 그래프는 $G$이다.

**(4)의 증명.** $D = V - \{b\}$라 하자. $a \in D$이고 $D - \{a\} = V - \{a, b\}$이다. [[voltage-and-expected-visits|방문 횟수와 전압, 건넌 횟수와 전류]]의 (3)과 걷기의 (4)의 (ii)에 의해
$$
\begin{aligned}
c_a \operatorname{Reff}(a, b) &= G_D(a, a) \\
&= \frac{\mathsf{d}(V - \{a, b\})}{\mathsf{d}(V - \{b\})}
\end{aligned}
$$
이다. $\prod_{x \in V - \{b\}} c_x$는 $\prod_{x \in V - \{a, b\}} c_x$의 $c_a$배이므로, 양변을 $c_a$로 나누면 둘째 식이다. [[kirchhoff-theorem-on-currents|전류에 관한 키르히호프 정리]]의 (3)과 (2)에 의해
$$
\begin{aligned}
\mathrm{W}_c(a, b) &= \mathrm{W}_c \operatorname{Reff}(a, b) \\
&= \mathsf{k}_c(V - \{b\}) \operatorname{Reff}(a, b)
\end{aligned}
$$
이고, 여기에 둘째 식을 넣으면 첫 식이다.
:::

## 예시와 반례

:::example[전도도가 1, 2, 3 인 삼각형의 라플라스 행렬]
$c(1, 2) = 1$, $c(2, 3) = 2$, $c(1, 3) = 3$이면
$$
\mathsf{K}_c = \begin{pmatrix} 4 & -1 & -3 \\ -1 & 3 & -2 \\ -3 & -2 & 5 \end{pmatrix}
$$
입니다. 첫째 점을 지우면 $3 \cdot 5 - 4 = 11$, 둘째 점을 지우면 $4 \cdot 5 - 9 = 11$, 셋째 점을 지우면 $4 \cdot 3 - 1 = 11$로 모두 생성나무의 무게의 합 $2 + 3 + 6 = 11$입니다. $1$과 $2$를 모두 지우면 $5$가 남고, 이것은 $\mathrm{W}_c(1, 2) = 2 + 3$입니다. $\operatorname{Reff}(1, 2) = \frac{5}{11}$입니다.
:::

:::example[점마다 붙은 수를 곱한 전도도]
$V = \{1, 2, 3\}$이고 $x_1, x_2, x_3$이 양의 실수이며 $i \ne j$일 때 $c(i, j) = x_i x_j$라 합시다. 셋째 점을 지운 행렬식은
$$
\begin{aligned}
&(x_1x_2 + x_1x_3)(x_1x_2 + x_2x_3) \\
&\quad - x_1^2 x_2^2 \\
&= x_1 x_2 x_3 (x_1 + x_2 + x_3)
\end{aligned}
$$
입니다. 나무로 세면 가운데 점이 $i$인 나무의 무게가 $x_1 x_2 x_3 \cdot x_i$이므로 같은 값입니다. 점 $i$가 이웃을 많이 가질수록 $x_i$가 여러 번 곱해집니다.
:::

:::counterexample[한 점도 지우지 않은 행렬식]
위의 $3 \times 3$ 행렬 $\mathsf{K}_c$에서는 세 열을 더하면 영벡터이므로 $\det \mathsf{K}_c = 0$입니다. 무게의 합 $11$은 한 점의 행과 열을 지워야 나옵니다. (1)에서 $D \ne V$라는 조건을 뺄 수 없습니다.
:::

:::counterexample[지운 행렬식에 고리를 넣은 셈]
대각성분을 $c_x - c(x, x)$ 대신 $c_x$로 잡으면 고리가 있을 때 값이 틀립니다. 위의 삼각형에 $c(1, 1) = 1$인 고리를 더하면 $c_1 = 5$이고, $5 \cdot 3 - 1 = 14$는 무게의 합 $11$이 아닙니다. 고리는 생성나무에 들지 않습니다.
:::

## 확인 질문

:::check[점이 하나이거나 둘이면 (2)는 무엇을 말하는가?]
점이 하나이면 $\mathsf{k}_c(\emptyset) = 1$이고 $\mathrm{W}_c = 1$입니다. 소행렬로 적은 식은 $r \ge 2$일 때만 뜻이 있습니다. 점이 둘이면 남는 $1 \times 1$ 행렬의 성분이 $c(1, 2)$이고, 하나뿐인 생성나무의 무게와 같습니다.
:::

:::check[(2)로 모든 전도도를 $\kappa$ 배 했을 때 $\mathrm{W}_c$ 가 어떻게 바뀌는지 읽을 수 있는가?]
점이 둘 이상이면 $(|V| - 1) \times (|V| - 1)$ 행렬의 모든 성분이 $\kappa$배가 되므로 행렬식은 $\kappa^{|V| - 1}$배입니다. 생성나무의 변이 $|V| - 1$개라는 것으로 센 결과와 같습니다. 점이 하나이면 $\mathrm{W}_c = 1$이고 바뀌지 않습니다.
:::
