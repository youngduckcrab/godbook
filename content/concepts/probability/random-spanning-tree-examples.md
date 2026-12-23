---
title: 무작위 생성나무의 예
title_en: Examples of Random Spanning Trees
aliases: [완전그래프의 무작위 생성나무, 사이클의 무작위 생성나무, 무작위 나무의 두 점 사이의 거리, uniform spanning tree of the complete graph, path length in a random tree]
kind: proposition
field: probability
msc: ["60C05", "05C05", "05C30"]
level: undergrad
summary: 모두가 이웃인 회로망, 한 바퀴 둘러선 회로망, 정육면체에서 변이 무작위 생성나무에 들 확률을 구한다. 모두가 이웃인 회로망에서는 두 점을 잇는 나무의 경로가 정해진 경로일 확률과 그 길이의 분포도 구한다.
requires: [weighted-network, spanning-tree, unique-paths-in-a-tree, spanning-tree-count-examples, effective-resistance-examples, weighted-spanning-trees, edge-probability-in-a-random-spanning-tree, wilson-algorithm, weighted-matrix-tree-theorem, loop-erased-walk-distribution, determinant, determinant-of-triangular-matrix, elementary-matrix, number-of-injections, number-of-elements-is-unique, injective-surjective-bijective, discrete-probability-space, sum-over-a-finite-set, product-over-a-finite-set-in-a-commutative-ring, power-of-a-real-number, real-number-arithmetic]
proof: full
sources:
  - ref: kozdron-richards-stroock-wilson-algorithm
    loc: "6. Cayley's theorem, 식 (17) (p.13–14)"
    checked: original
    note: "출처는 꼭짓점이 N + 1 개인 완전그래프에서 한 점에서 멈추는 걷기의 방문 횟수의 기댓값을 식 (17)로 구해 곱하고 케일리의 정리를 얻는다. (4)의 (i)은 같은 회로망에서 점을 여럿 지운 행렬식이고, 여기서는 행 연산으로 구한다. 출처도 라플라스 행렬의 행렬식을 열 연산으로 구해 케일리의 정리를 얻을 수 있다고 적는다(p.13). (ii)와 (iii)은 고리를 지운 경로의 확률에서 얻는다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.14.5절의 완전그래프의 행렬식 계산과 Theorem 5.14.8 (p.232–234); 5.4절의 Example 5.4.4 (p.167–168)"
    checked: original
    note: "출처의 Theorem 5.14.8 은 꼭짓점이 정해진 n 개인 나무가 nⁿ⁻² 개라는 케일리 공식이다. 모두가 이웃인 회로망의 무작위 생성나무는 이 나무들 가운데 하나를 균등하게 고른 것이다. p.233 은 한 점을 지운 라플라스 행렬식을 행 연산으로 구하고, 이것이 (4)의 (i)에서 t = n − 1 인 경우이다. Example 5.4.4 는 꼭짓점 n개인 사이클 그래프의 생성나무가 n개라는 것이고, (2)에서 전도도가 모두 같은 경우의 (n − 1)/n 은 그 가운데 정해진 변을 갖는 것이 n − 1 개라는 말이다."
  - ref: markowsky-palacios-adding-or-removing-an-edge
    loc: "3절, Corollary 2 의 증명 (p.6), Theorem 4 뒤의 예 (p.7)"
    checked: original
    note: "출처는 저항이 모두 1 일 때 이웃한 두 점의 유효저항이 완전그래프에서 2/n, 사이클 그래프에서 (n − 1)/n 이라고 적는다. (1)과, (2)에서 전도도가 모두 같은 경우의 확률과 같은 수이다. p.7 의 예에는 정육면체도 있다."
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.4 Effective resistance and the escape probability (p.44–46)"
    checked: original
    note: "정육면체의 이웃한 두 점 사이의 유효저항 7/12 를 대칭과 직렬, 병렬로 구한다. (3)의 확률과 같은 수이다. 출처는 생성나무로 적지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망과 연결 회로망, 단순 경로, $E_c$는 [[weighted-network|회로망과 전도도]]의 것이고, 무게에 비례하는 무작위 생성나무 $T$와 확률 $\mathrm{P}_c$는 [[weighted-spanning-trees|생성나무와 두 조각 숲의 무게]], $\mathrm{P}_c(e \in T)$는 [[edge-probability-in-a-random-spanning-tree|변이 무작위 생성나무에 들 확률]], $\mathsf{k}_c(D)$는 [[weighted-matrix-tree-theorem|무게가 있는 행렬-나무 정리]]의 것이다. 꼭짓점 $n$개인 사이클 그래프는 [[spanning-tree-count-examples|생성나무 개수의 예]]의 것이고, $P(n, k)$는 [[number-of-injections|단사의 개수와 순열의 수]]의 순열의 수이다. 말하지 않은 쌍의 전도도는 $0$이다. 다음이 성립한다.

1. (모두가 이웃일 때의 변) $n \ge 2$이고 $V$의 원소가 $n$개이며 서로 다른 모든 $x, y \in V$에서 $c(x, y) = 1$이면, 모든 $e \in E_c$에서
   $$
   \mathrm{P}_c(e \in T) = \frac{2}{n}
   $$
   이다.
2. (한 바퀴 둘러선 점들) $n \ge 3$이고 $G_c$가 꼭짓점 $n$개인 사이클 그래프이면, 모든 $e \in E_c$에서
   $$
   \mathrm{P}_c(e \in T) = 1 - \frac{c(e)^{-1}}{\displaystyle\sum_{f \in E_c} c(f)^{-1}}
   $$
   이다. 특히 변의 전도도가 모두 같으면 $\dfrac{n - 1}{n}$이다.
3. (정육면체) $(V, c)$가 [[effective-resistance-examples|유효저항의 계산 예]]의 (4)의 회로망이면 모든 $e \in E_c$에서 $\mathrm{P}_c(e \in T) = \dfrac{7}{12}$이다.
4. (모두가 이웃일 때 두 점을 잇는 경로) $(V, c)$가 (1)의 회로망이라 하자.
   - (i) $D \subseteq V$가 원소를 $t$개 갖고 $1 \le t \le n - 1$이면 $\mathsf{k}_c(D) = n^{t-1}(n - t)$이다.
   - (ii) $a, b \in V$가 서로 다르고 $\gamma$가 $a$에서 $b$로 가는 $m$걸음 단순 경로이면, $a$에서 $b$로 가는 $T$의 경로가 $\gamma$일 확률은
     $$
     \frac{m + 1}{n^m}
     $$
     이다. $1 \le m \le n - 1$이다.
   - (iii) $a, b \in V$가 서로 다르고 $1 \le m \le n - 1$이면, $a$에서 $b$로 가는 $T$의 경로의 길이가 $m$일 확률은
     $$
     \frac{(m + 1)\, P(n - 2, m - 1)}{n^m}
     $$
     이다. $P(n - 2, m - 1)$은 $m - 1$개의 수 $n - 2, n - 3, \dots, n - m$의 곱이고, $m = 1$이면 $1$이다.
:::

:::english
Networks, simple paths and $E_c$ are as in the item on networks; the random spanning tree $T$ weighted by $c$, its probability $\mathrm{P}_c$, the notation $\mathrm{P}_c(e \in T)$, the numbers $\mathsf{k}_c(D)$, the cycle graph on $n$ vertices and the number $P(n, k)$ of $k$-permutations are as in the earlier items. Conductances that are not mentioned are $0$. The following hold.

1. (An edge when all points are neighbors) If $n \ge 2$, $V$ has $n$ elements and $c(x, y) = 1$ for all distinct $x, y \in V$, then $\mathrm{P}_c(e \in T) = 2/n$ for every $e \in E_c$.
2. (Points around a circle) If $n \ge 3$ and $G_c$ is the cycle graph on $n$ vertices, then for every $e \in E_c$
   $$
   \mathrm{P}_c(e \in T) = 1 - \frac{c(e)^{-1}}{\displaystyle\sum_{f \in E_c} c(f)^{-1}}.
   $$
   In particular, if all edges have the same conductance, this is $(n - 1)/n$.
3. (The cube) If $(V, c)$ is the network of (4) in the item on examples of effective resistance, then $\mathrm{P}_c(e \in T) = 7/12$ for every $e \in E_c$.
4. (The path between two points when all points are neighbors) Let $(V, c)$ be the network of (1).
   - (i) If $D \subseteq V$ has $t$ elements and $1 \le t \le n - 1$, then $\mathsf{k}_c(D) = n^{t-1}(n - t)$.
   - (ii) If $a, b \in V$ are distinct and $\gamma$ is a simple path with $m$ steps from $a$ to $b$, the probability that the path of $T$ from $a$ to $b$ is $\gamma$ is $(m + 1)/n^m$. Here $1 \le m \le n - 1$.
   - (iii) If $a, b \in V$ are distinct and $1 \le m \le n - 1$, the probability that the path of $T$ from $a$ to $b$ has length $m$ is $(m + 1)\, P(n - 2, m - 1) / n^m$. The number $P(n - 2, m - 1)$ is the product of the $m - 1$ numbers $n - 2, n - 3, \dots, n - m$, and it is $1$ if $m = 1$.
:::

## 직관

모두가 이웃인 회로망에서는 생성나무가 점들 위의 나무 전체이고, 그 가운데 하나를 균등하게 고릅니다. 변은 $\frac{n(n-1)}{2}$개이고 나무는 변을 $n - 1$개 쓰는데 어느 변도 특별하지 않으므로, 변 하나가 들 확률은 $\frac{2}{n}$입니다.

한 바퀴 둘러선 회로망의 생성나무는 변을 꼭 하나 뺀 것입니다. 전도도를 곱한 무게에서 뺀 변의 전도도만 빠지므로, 어떤 변이 빠질 확률은 그 변의 저항 $c(e)^{-1}$에 비례합니다. 저항이 큰 변이 자주 빠집니다.

(4)는 균등하게 고른 나무에서 두 점이 얼마나 떨어져 있는지를 말합니다. 윌슨 알고리즘에 의해 두 점을 잇는 나무의 경로는 한 점에서 다른 점에 닿을 때까지 헤매며 걸은 길에서 고리를 지운 것과 분포가 같습니다. 경로가 이미 지나간 점이 많을수록 남은 점의 행렬식이 작아지는데, 모두가 이웃일 때는 그 값이 지운 점의 개수로만 정해져서 식이 간단합니다.

## 증명

:::idea
(1)과 (3)은 이미 구한 유효저항에 전도도를 곱한다. (2)는 생성나무를 직접 늘어놓는다. (4)는 대각이 $n - 1$, 나머지가 $-1$인 행렬식을 행 연산으로 구하고 고리를 지운 경로의 확률의 식에 넣는다.
:::

:::hint
(4)의 (i)에서 첫째 행에 나머지 행을 모두 더하면 첫째 행의 성분이 모두 같아집니다.
:::

:::hint
(4)의 (ii)에서 $a$에서 $b$에 닿을 때까지의 걷기는 $V - \{b\}$를 처음 벗어날 때까지의 걷기입니다. $\gamma$가 지나지 않은 점은 몇 개입니까?
:::

:::proof
**(1)의 증명.** $e = \{x, y\}$이면 변이 무작위 생성나무에 들 확률의 (1)과 유효저항의 계산 예의 (3)에 의해 $\mathrm{P}_c(e \in T) = 1 \cdot \frac{2}{n}$이다.

**(2)의 증명.** 생성나무 개수의 예의 (2)에 의해 $f \in E_c$에 $G_c - f$를 대응시키는 함수는 $E_c$에서 생성나무 전체의 집합으로의 전단사이다. $M = \prod_{f \in E_c} c(f)$라 하면 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (6)의 (iii)에 의해 $G_c - f$의 무게는 $M c(f)^{-1}$이다. 변 $e$를 갖지 않는 생성나무는 $G_c - e$ 하나이므로 그 확률은
$$
\frac{M c(e)^{-1}}{\displaystyle\sum_{f \in E_c} M c(f)^{-1}} = \frac{c(e)^{-1}}{\displaystyle\sum_{f \in E_c} c(f)^{-1}}
$$
이고, $1$에서 이것을 뺀다. $|E_c| = n$이므로 전도도가 모두 같으면 이 비는 $\frac{1}{n}$이다.

**(3)의 증명.** 변의 두 끝은 값이 다른 자리가 하나이고 전도도는 $1$이므로, 변이 무작위 생성나무에 들 확률의 (1)과 유효저항의 계산 예의 (4)에서 나온다.

**(4)의 증명.** (i) 모든 $x$에서 $c_x = n - 1$이고 고리가 없다. 무게가 있는 행렬-나무 정리의 (1)에 의해 $\mathsf{k}_c(D)$는 대각성분이 모두 $n - 1$이고 나머지 성분이 모두 $-1$인 $t \times t$ 행렬의 행렬식이다. 첫째 행에 $2, \dots, t$번째 행을 차례로 더해도 [[determinant|행렬식]]의 (5)에 의해 행렬식은 그대로이고, 첫째 행의 성분은 모두 $(n - 1) - (t - 1) = n - t$가 된다. 이 행은 모든 성분이 $1$인 행의 $n - t$배이므로, 행렬식의 (7)의 (b)에 의해 구하는 값은 첫째 행의 성분을 모두 $1$로 바꾼 행렬의 행렬식의 $n - t$배이다. 그 행렬에서 첫째 행을 $2, \dots, t$번째 행에 더하면, $k \ge 2$일 때 $k$번째 행은 $k$번째 성분이 $n$이고 나머지가 $0$인 행이 된다. 결과는 대각성분이 차례로 $1, n, \dots, n$인 위삼각행렬이고 [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (3)에 의해 행렬식은 $n^{t-1}$이다. 따라서 $\mathsf{k}_c(D) = n^{t-1}(n - t)$이다.

(ii) $D = V - \{b\}$라 하자. $\gamma$는 $D$를 처음 벗어나는 점이 $b$인 단순 경로이므로 [[wilson-algorithm|윌슨 알고리즘]]의 (6)에 의해 구하는 확률은 $\lambda_D(\gamma)$이다. $\gamma$가 $b$보다 먼저 지나는 점 $m$개를 $D$에서 뺀 집합을 $D'$이라 하자. $a \ne b$이므로 $m \ge 1$이고, 이 $m$개의 점은 원소가 $n - 1$개인 $D$의 서로 다른 점이므로 $m \le n - 1$이다. [[loop-erased-walk-distribution|고리를 지운 걷기의 분포]]의 (5)에서 전이확률은 모두 $\frac{1}{n - 1}$이고, $D - D'$의 원소는 $m$개이므로
$$
\begin{aligned}
\lambda_D(\gamma) &= \frac{\mathsf{d}(D')}{\mathsf{d}(D)} \cdot \frac{1}{(n-1)^m} \\
&= \frac{\mathsf{k}_c(D')}{\mathsf{k}_c(D)}
\end{aligned}
$$
이다. (i)에 의해 $\mathsf{k}_c(D) = n^{n-2}$이다. $m \le n - 2$이면 $D'$의 원소는 $n - 1 - m \ge 1$개이므로 $\mathsf{k}_c(D') = n^{n-2-m}(m + 1)$이고, 비는 $\frac{m+1}{n^m}$이다. $m = n - 1$이면 $D' = \emptyset$이고 $\mathsf{k}_c(\emptyset) = 1$이므로 비는 $\frac{1}{n^{n-2}} = \frac{n}{n^{n-1}}$이며, 이것도 $\frac{m+1}{n^m}$이다.

(iii) $a$에서 $b$로 가는 $m$걸음 단순 경로는 $1 \le j \le m - 1$에서의 값으로 정해지고, 그 값들은 $V - \{a, b\}$의 $(m - 1)$-순열이면 된다. $V - \{a, b\}$의 원소는 $n - 2$개이므로 이런 경로는 단사의 개수와 순열의 수의 (7)에 의해 $P(n - 2, m - 1)$개이다. 저마다의 확률은 (ii)에 의해 $\frac{m+1}{n^m}$이다. 곱으로 적은 꼴은 그 항목의 (2)이다.
:::

## 예시와 반례

:::example[서로 이웃인 네 점의 두 점 사이의 거리]
$n = 4$이면 경로의 길이가 $1$, $2$, $3$일 확률은
$$
\begin{gathered}
\tfrac{2}{4} = \tfrac{1}{2}, \\
\tfrac{3 \cdot 2}{16} = \tfrac{3}{8}, \quad \tfrac{4 \cdot 2 \cdot 1}{64} = \tfrac{1}{8}
\end{gathered}
$$
이고 합은 $1$입니다. 길이의 기댓값은 $\frac{1}{2} + \frac{3}{4} + \frac{3}{8} = \frac{13}{8}$입니다. 나무 $16$개로 세면 길이가 $1$인 것이 $8$개, $2$인 것이 $6$개, $3$인 것이 $2$개입니다.
:::

:::example[저항이 1, 2, 3 인 세 변으로 둘러선 삼각형]
세 변의 전도도가 $1$, $\frac{1}{2}$, $\frac{1}{3}$이면 저항은 $1$, $2$, $3$이고 합은 $6$입니다. (2)에 의해 세 변이 무작위 생성나무에 들 확률은 차례로 $\frac{5}{6}$, $\frac{4}{6}$, $\frac{3}{6}$입니다. 합은 $2$로, 나무의 변의 개수입니다.
:::

:::example[네 점에서 두 변이 함께 드는 확률]
$n = 4$일 때 변 하나가 들 확률은 $\frac{1}{2}$입니다. 한 점을 함께 갖는 두 변 $\{1, 2\}$, $\{2, 3\}$이 모두 들 확률은 $1$에서 $3$으로 가는 경로가 $1, 2, 3$일 확률이므로 (4)의 (ii)에 의해 $\frac{3}{16}$이고, $\frac{1}{2} \cdot \frac{1}{2}$보다 작습니다. 떨어진 두 변 $\{1, 2\}$, $\{3, 4\}$가 모두 드는 나무는 두 변 사이를 잇는 변 넷 가운데 하나를 더한 것이므로 넷이고, 확률은 $\frac{4}{16} = \frac{1}{4}$로 곱과 같습니다.
:::

:::counterexample[걷기의 첫 도착 시각과 나무의 거리]
서로 이웃인 네 점에서 $1$에서 출발한 걷기가 $4$에 첫걸음에 닿을 확률은 $\frac{1}{3}$이지만, 나무에서 $1$과 $4$가 이웃일 확률은 $\frac{1}{2}$입니다. 걷기가 다른 점을 돌아다니다 $1$로 돌아온 뒤 $4$로 가면 고리를 지운 경로는 $1, 4$이기 때문입니다. 나무의 거리는 걸은 시간이 아니라 고리를 지운 뒤의 길이로 읽어야 합니다.
:::

## 확인 질문

:::check[$n = 2$ 이면 (1)과 (4)는 무엇을 말하는가?]
점이 둘이고 변이 하나이므로 생성나무는 하나입니다. (1)은 $\frac{2}{2} = 1$, (4)의 (ii)와 (iii)은 $m = 1$에서 $\frac{2}{2} = 1$입니다.
:::

:::check[(1)의 답을 유효저항 없이 얻을 수 있는가?]
있습니다. 점의 이름을 바꾸면 어느 변도 다른 변으로 옮겨지므로 모든 변의 확률이 같고, 확률의 합은 $n - 1$, 변의 개수는 $\frac{n(n-1)}{2}$입니다. 나누면 $\frac{2}{n}$입니다. 정육면체의 변은 $12$개, 점은 $8$개이므로 같은 방법으로 $\frac{7}{12}$를 얻습니다.
:::

:::check[두 점을 잇는 경로가 모든 점을 지나는 나무의 개수를 (4)로 셀 수 있는가?]
$a$와 $b$를 정하면 $m = n - 1$인 경로는 $P(n - 2, n - 2)$개이고 저마다 나무 하나를 이룹니다. (iii)의 확률 $\frac{n\, P(n-2, n-2)}{n^{n-1}}$에 나무 전체의 개수 $n^{n-2}$를 곱하면 $P(n - 2, n - 2)$로 맞습니다. $a$와 $b$를 양 끝으로 하고 나머지 $n - 2$개의 점을 한 줄로 늘어놓는 방법의 수입니다.
:::
