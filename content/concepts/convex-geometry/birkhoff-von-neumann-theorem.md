---
title: 버코프–폰 노이만 정리
title_en: Birkhoff–von Neumann Theorem
aliases: [버코프 정리, 버코프 폰 노이만 정리, 이중확률행렬의 분해, 배정 문제, Birkhoff's theorem, Birkhoff-von Neumann theorem, doubly stochastic matrix, assignment problem]
kind: theorem
field: convex-geometry
msc: ["52B12", "15B51"]
level: undergrad
summary: 성분이 0 이상이고 모든 행과 모든 열의 합이 1 인 행렬, 곧 이중확률행렬 전체는 치환행렬 전체의 볼록 껍질이고 그 극점은 정확히 치환행렬이다. 홀의 정리로 0 이 아닌 자리만 지나는 치환을 찾아 그 치환행렬의 배수를 빼는 일을 되풀이하는 귀납으로 증명한다. 따라서 이중확률행렬 위의 선형함수는 어떤 치환행렬에서 가장 큰 값을 갖는다.
requires: [finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, injective-surjective-bijective, inverse-function, strong-induction, maximum-of-finite-set, vector-space, linear-map, matrix, stochastic-matrix, fixed-vector-of-a-regular-chain, orthogonal-maps-examples, symmetric-group, order-of-symmetric-group, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, graph, bipartite-graph, matching-and-hall-theorem, convex-set, convex-hull-of-a-set, extreme-point]
proof: full
sources:
  - ref: mathlib4-convexity
    loc: "Convex/Birkhoff.lean:46–72 (exists_perm_eq_zero_implies_eq_zero), 80–137 (doublyStochastic_sum_perm_aux), 140–156 (exists_eq_sum_perm_of_mem_doublyStochastic)"
    checked: original
    note: "(1)의 앞부분과 그 증명의 근거이다. 출처도 이중확률행렬의 0 이상인 배수로 진술해 치환행렬을 뺄 때마다 나누는 일을 피하고(주석 80–87줄), 0 이 아닌 성분의 개수에 대한 강한 귀납과 홀의 정리로 증명한다. 출처의 permMatrix 는 (i, σ(i)) 성분이 1 인 행렬이고 이 항목의 치환행렬 P_σ 는 (σ(k), k) 성분이 1 인 행렬이므로, 출처의 σ 는 이 항목의 증명에서 ρ 에 해당한다. 출처는 첨자의 집합이 공집합인 경우도 다루고, 순서체 위에서 진술한다."
  - ref: mathlib4-convexity
    loc: "Convex/Birkhoff.lean:158–172 (doublyStochastic_eq_convexHull_permMatrix), 174–196 (extremePoints_doublyStochastic); Convex/KreinMilman.lean:46–47"
    checked: original
    note: "(2)와 (3)의 근거이다. (2)는 출처와 같은 길이다. (3)에서 치환행렬이 극점임을 출처는 성분마다 0 과 1 이 열린구간 (0, 1) 에 들지 않는다는 것으로 보이고, 이 항목은 그 치환행렬에서만 가장 큰 값을 갖는 선형함수로 보인다. KreinMilman.lean 의 주석은 버코프의 정리를 이중확률행렬 전체와 그 극점인 치환행렬에 민코프스키–카라테오도리 정리를 쓴 것이라고 적는다. 이 항목은 그 길을 따르지 않는다."
  - ref: mathlib4-convexity
    loc: "Convex/DoublyStochasticMatrix.lean:101–105 (convex_doublyStochastic), 107–110 (permMatrix_mem_doublyStochastic), 141–167 (exists_mem_doublyStochastic_eq_smul_iff); Hall/Basic.lean:121 (Finset.all_card_le_biUnion_card_iff_exists_injective)"
    checked: original
    note: "출처의 이중확률행렬 전체는 볼록이고 치환행렬은 이중확률행렬이라는 것, 행렬이 이중확률행렬의 s 배(s ≥ 0)인 것이 성분이 0 이상이고 행의 합과 열의 합이 모두 s 인 것과 같다는 것이 여기 있다. 이 항목의 (1)은 뒤의 조건을 바로 가정으로 둔다. 출처가 쓰는 홀의 정리는 유한집합의 족에서 서로 다른 대표를 고르는 꼴이고, 이 항목은 이분 그래프의 꼴을 쓴다."
  - ref: treil-linear-algebra-done-wrong
    loc: "3장 4절 Formal definition. Existence and uniqueness of the determinant. 의 연습문제 4.2, p.89"
    checked: original
    note: "행과 열마다 1 이 정확히 하나이고 나머지가 0 인 행렬을 permutation matrix 라 부르고, 그것이 나타내는 선형사상과 역행렬을 묻는다. 이 항목의 치환행렬과 같은 행렬들이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$이 자연수라 하자. $M_{n \times n}$은 성분마다의 덧셈과 스칼라배로 [[vector-space|벡터공간]]이고([[matrix|행렬]]), $M \ge O$는 $M$의 모든 성분이 $0$ 이상이라는 뜻이다([[stochastic-matrix|확률벡터와 전이행렬]]). $S_n$은 $\{1, \dots, n\}$에서 $\{1, \dots, n\}$으로의 전단사 전체의 집합([[symmetric-group|대칭군]])이고, $\sigma \in S_n$의 **치환행렬** $P_\sigma$는 [[orthogonal-maps-examples|직교사상의 예]]의 (3)의 것이다. 곧 $P_\sigma$의 $(j, k)$ 성분은 $j = \sigma(k)$일 때 $1$이고 $j \ne \sigma(k)$일 때 $0$이다. $\sum_{\sigma \in S_n}$은 [[sum-over-a-finite-set|유한집합 위의 합]]과 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다($S_n$은 [[order-of-symmetric-group|유한집합]]이다).

$M \in M_{n \times n}$의 성분이 $m_{j,k}$일 때 $\sum_{k=1}^{n} m_{j,k}$를 $j$번째 **행의 합**, $\sum_{j=1}^{n} m_{j,k}$를 $k$번째 **열의 합**이라 한다. 따라서 $M$이 [[fixed-vector-of-a-regular-chain|이중확률행렬]]인 것은 정확히 $M \ge O$이고 모든 행의 합과 모든 열의 합이 $1$일 때이다. 이 항목에서 $K$는 $n \times n$ 이중확률행렬 전체의 집합이다. [[convex-hull-of-a-set|볼록 껍질]] $\operatorname{conv}$과 [[extreme-point|극점]] 전체의 집합 $\operatorname{ext}$는 벡터공간 $M_{n \times n}$에서의 것이다.

1. (행의 합과 열의 합이 모두 같은 행렬) $s$가 실수이고 $M \in M_{n \times n}$이 $M \ge O$이며 모든 행의 합과 모든 열의 합이 $s$라 하자. 그러면 $s \ge 0$이고, 모든 $\sigma \in S_n$에서 $t(\sigma) \ge 0$이며
   $$
   \begin{gathered}
   \sum_{\sigma \in S_n} t(\sigma) = s, \\
   M = \sum_{\sigma \in S_n} t(\sigma)\,P_\sigma
   \end{gathered}
   $$
   인 함수 $t : S_n \to \mathbb{R}$가 있다. 거꾸로 $t : S_n \to \mathbb{R}$의 값이 모두 $0$ 이상이면 $M = \sum_{\sigma \in S_n} t(\sigma)\,P_\sigma$는 $M \ge O$이고, 그 모든 행의 합과 모든 열의 합은 $\sum_{\sigma \in S_n} t(\sigma)$이다.
2. (버코프–폰 노이만 정리) $K = \operatorname{conv}\{P_\sigma : \sigma \in S_n\}$이다. 특히 $K$는 $M_{n \times n}$의 [[convex-set|볼록집합]]이다.
3. (극점) $\operatorname{ext} K = \{P_\sigma : \sigma \in S_n\}$이다. $\sigma \ne \tau$이면 $P_\sigma \ne P_\tau$이므로 $K$의 극점은 $n!$개이다.
4. (배정 문제) $w_{j,k}$ ($j, k \in \{1, \dots, n\}$)가 실수이면
   $$
   \Bigl\{ \sum_{j=1}^{n} \sum_{k=1}^{n} w_{j,k}\,m_{j,k} : M \in K \Bigr\}
   $$
   은 최댓값을 갖고, 그 최댓값은
   $$
   \max\Bigl\{ \sum_{k=1}^{n} w_{\sigma(k),k} : \sigma \in S_n \Bigr\}
   $$
   이다. 이 값은 어떤 치환행렬 $P_\sigma$에서 얻어진다.
:::

:::english
Let $n$ be a natural number. The set $M_{n \times n}$ is a vector space under entrywise addition and scalar multiplication, and $M \ge O$ means that every entry of $M$ is at least $0$. $S_n$ is the set of all bijections from $\{1, \dots, n\}$ to $\{1, \dots, n\}$, and the **permutation matrix** $P_\sigma$ of $\sigma \in S_n$ is the one in (3) of the entry on examples of orthogonal maps; that is, the $(j, k)$ entry of $P_\sigma$ is $1$ if $j = \sigma(k)$ and $0$ if $j \ne \sigma(k)$. The sum $\sum_{\sigma \in S_n}$ is the sum over a finite set, for real values and for values in an abelian group ($S_n$ is a finite set).

If $M \in M_{n \times n}$ has entries $m_{j,k}$, we call $\sum_{k=1}^{n} m_{j,k}$ the $j$-th **row sum** and $\sum_{j=1}^{n} m_{j,k}$ the $k$-th **column sum**. Thus $M$ is a doubly stochastic matrix exactly when $M \ge O$ and all row sums and all column sums are $1$. In this entry $K$ is the set of all $n \times n$ doubly stochastic matrices. The convex hull $\operatorname{conv}$ and the set $\operatorname{ext}$ of extreme points are taken in the vector space $M_{n \times n}$.

1. (Matrices with equal row and column sums) Let $s$ be a real number and let $M \in M_{n \times n}$ satisfy $M \ge O$, with all row sums and all column sums equal to $s$. Then $s \ge 0$, and there is a function $t : S_n \to \mathbb{R}$ with $t(\sigma) \ge 0$ for every $\sigma \in S_n$ and
   $$
   \begin{gathered}
   \sum_{\sigma \in S_n} t(\sigma) = s, \\
   M = \sum_{\sigma \in S_n} t(\sigma)\,P_\sigma.
   \end{gathered}
   $$
   Conversely, if all values of $t : S_n \to \mathbb{R}$ are at least $0$, then $M = \sum_{\sigma \in S_n} t(\sigma)\,P_\sigma$ satisfies $M \ge O$, and all its row sums and all its column sums are $\sum_{\sigma \in S_n} t(\sigma)$.
2. (Birkhoff–von Neumann theorem) $K = \operatorname{conv}\{P_\sigma : \sigma \in S_n\}$. In particular $K$ is a convex subset of $M_{n \times n}$.
3. (Extreme points) $\operatorname{ext} K = \{P_\sigma : \sigma \in S_n\}$. Since $P_\sigma \ne P_\tau$ whenever $\sigma \ne \tau$, the set $K$ has $n!$ extreme points.
4. (Assignment problem) If $w_{j,k}$ ($j, k \in \{1, \dots, n\}$) are real numbers, then
   $$
   \Bigl\{ \sum_{j=1}^{n} \sum_{k=1}^{n} w_{j,k}\,m_{j,k} : M \in K \Bigr\}
   $$
   has a maximum, and this maximum is
   $$
   \max\Bigl\{ \sum_{k=1}^{n} w_{\sigma(k),k} : \sigma \in S_n \Bigr\}.
   $$
   It is attained at some permutation matrix $P_\sigma$.
:::

## 직관

사람 $n$명에게 일 $n$개를 하루 동안 맡긴다고 합시다. $m_{j,k}$는 $j$번째 사람이 하루 가운데 $k$번째 일에 쓰는 시간의 비율입니다. 행의 합이 $1$이라는 것은 모두가 하루를 꽉 채워 일한다는 뜻이고, 열의 합이 $1$이라는 것은 일마다 딱 하루치의 손이 간다는 뜻입니다. 치환행렬은 한 사람이 한 가지 일만 하루 종일 하는 배정입니다.

(2)는 이런 시간표가 모두 하루를 몇 토막으로 나누어 토막마다 "한 사람에 한 가지 일"인 배정을 쓰는 것으로 짜인다고 말합니다. $t(\sigma)$가 배정 $\sigma$를 쓰는 토막의 길이입니다. 같은 때에 두 사람이 한 일에 매달리지 않게 시간표를 짤 수 있다는 것입니다.

첫 토막을 찾는 데 [[matching-and-hall-theorem|홀의 정리]]를 씁니다. 사람 몇 명을 모으면 그들의 하루치 시간은, 그들이 조금이라도 손대는 일들이 받을 수 있는 시간 안에 들어가야 합니다. 그래서 사람 $a$명이 손대는 일은 $a$개 이상이고, 이것이 홀 조건입니다. 찾은 배정에서 가장 짧은 시간만큼을 한 토막으로 떼면 적어도 한 자리의 시간이 $0$이 됩니다. $0$이 아닌 자리가 줄어드므로 이 일은 언젠가 끝납니다.

한 토막을 떼고 나면 행의 합과 열의 합은 더는 $1$이 아닙니다. 다시 $1$로 맞추려고 나누는 대신, (1)은 처음부터 합이 아무 수 $s$여도 되게 적었습니다. $s = 0$이면 남은 시간이 없고 $M = O$입니다.

(3)과 (4)는 [[extreme-point|볼록집합의 극점]]에서 본 그림대로입니다. 볼록 껍질 위에서 선형함수의 가장 큰 값은 꼭짓점 노릇을 하는 점들만 견주어도 찾을 수 있으므로, 시간을 쪼개 맡기는 것까지 허락해도 한 사람에 한 가지 일을 맡기는 가장 좋은 배정보다 나아지지 않습니다.

## 증명

:::idea
$0$이 아닌 성분의 개수에 대한 강한 귀납으로 (1)을 보인다. $s > 0$이면 홀의 정리로 모든 $j$에서 $m_{j,\rho(j)} > 0$인 전단사 $\rho$를 얻고, 그 성분들의 최솟값 $\lambda$에 대하여 $M - \lambda P_{\rho^{-1}}$은 $0$이 아닌 성분이 더 적다. (2)–(4)는 (1)에서 나온다.
:::

:::hint
$m_{j,k} > 0$일 때 행 $j$와 열 $k$를 잇는 이분 그래프를 생각해 보자. 행 번호의 집합 $S$와 이어진 열 번호의 집합을 $T$라 할 때, $S$의 행에 있는 성분을 모두 더한 값과 $T$의 열에 있는 성분을 모두 더한 값을 견주어 보자.
:::

:::hint
$P_\sigma$의 $(j, k)$ 성분은 $j = \sigma(k)$일 때 $1$이다. 행 $j$에서 열 $\rho(j)$를 골랐다면 $\sigma$는 $\rho$인가, $\rho^{-1}$인가?
:::

:::proof
유한집합 위의 합 항목의 진술 (n)을 "합의 (n)"이라 부른다. 합 $\sum_{k=1}^{n}$은 합의 (2)의 (i)에 의해 $\{1, \dots, n\}$ 위의 합이다.

**치환행렬의 행의 합과 열의 합.** $\sigma \in S_n$이라 하자. $P_\sigma$의 $k$번째 열에서 $1$인 성분은 $j = \sigma(k)$인 자리 하나이고, $\sigma$가 전단사이므로 $j$번째 행에서 $1$인 성분은 $k = \sigma^{-1}(j)$인 자리 하나이다. 나머지 성분은 $0$이므로 $P_\sigma \ge O$이고 모든 행의 합과 모든 열의 합은 $1$이다.

**(1)의 뒷부분.** $M$에 그 $(j, k)$ 성분을 대응시키는 함수 $M_{n \times n} \to \mathbb{R}$는 덧셈을 지키므로, 아벨군 값의 유한집합 위의 합의 (5)의 (i)에 의해 $M = \sum_{\sigma \in S_n} t(\sigma) P_\sigma$의 $(j, k)$ 성분은 $\sum_{\sigma \in S_n} t(\sigma)(P_\sigma)_{j,k}$이다. 이것은 $0$ 이상인 수의 합이므로 $0$ 이상이다. 합의 (7)과 (4)의 (i)에 의해 $j$번째 행의 합은
$$
\begin{aligned}
&\sum_{k=1}^{n} \sum_{\sigma \in S_n} t(\sigma)(P_\sigma)_{j,k} \\
&\quad = \sum_{\sigma \in S_n} t(\sigma) \sum_{k=1}^{n} (P_\sigma)_{j,k} \\
&\quad = \sum_{\sigma \in S_n} t(\sigma)
\end{aligned}
$$
이다. 열의 합도 $j$에 대하여 먼저 더하면 같은 계산으로 $\sum_{\sigma \in S_n} t(\sigma)$이다.

**(1)의 앞부분.** $n$을 고정한다. $s$는 $0$ 이상인 성분의 합이므로 $s \ge 0$이다. $M$의 $0$이 아닌 성분의 자리 전체의 집합을 $Z(M) = \{(j, k) : m_{j,k} \ne 0\}$이라 하고, $|Z(M)|$에 대한 [[strong-induction|강한 귀납법]]으로 $t$가 있음을 보인다. 귀납 가정은 $|Z(M')| < |Z(M)|$이고 가정을 만족하는 모든 행렬 $M'$과 그 합 $s'$에 대하여 결론이 성립한다는 것이다.

*$s = 0$인 경우.* 모든 $j$, $k$에서 $m_{j,k}$는 $j$번째 행의 합 $0$ 이하이고(합의 (5)의 (iii)) $0$ 이상이므로 $m_{j,k} = 0$이다. 곧 $M = O$이고, 값이 모두 $0$인 $t$가 조건을 만족한다. $|Z(M)| = 0$이면 $M = O$이고 $s = 0$이므로 이 경우에 들어 있다.

*$s > 0$인 경우, 이분 그래프.* $A = \{1, \dots, n\}$, $B = \{n + 1, \dots, 2n\}$이라 하고
$$
E = \{\{j, n + k\} : m_{j,k} > 0\}
$$
로 두자. 여기서 $j, k \in \{1, \dots, n\}$이다. $H = (A \cup B, E)$는 [[graph|그래프]]이고, 변마다 $A$의 꼭짓점 하나와 $B$의 꼭짓점 하나를 품으므로 $(A, B)$는 $H$의 [[bipartite-graph|이분할]]이다. $\{j, n + k\} \in E$인 것은 정확히 $m_{j,k} > 0$일 때이다.

*홀 조건.* $S \subseteq A$라 하고 $T = \{k \in \{1, \dots, n\} : n + k \in \Gamma_H(S)\}$로 두자. 매칭과 홀의 정리의 (1)의 (ii)에 의해 $\Gamma_H(S) \subseteq B$이므로 $|T| = |\Gamma_H(S)|$이다. $j \in S$이고 $k \notin T$이면 $\{j, n + k\} \notin E$이므로 $m_{j,k} = 0$이다. 따라서 합의 (4)의 (iv), (5)의 (iii), (7)에 의해
$$
\begin{aligned}
|S|\,s &= \sum_{j \in S} \sum_{k=1}^{n} m_{j,k} \\
&= \sum_{j \in S} \sum_{k \in T} m_{j,k} \\
&= \sum_{k \in T} \sum_{j \in S} m_{j,k} \\
&\le \sum_{k \in T} \sum_{j=1}^{n} m_{j,k} \\
&= |T|\,s
\end{aligned}
$$
이다. $s > 0$이므로 $|S| \le |T| = |\Gamma_H(S)|$이다. 곧 $H$와 $(A, B)$는 홀 조건을 만족한다.

*$0$이 아닌 자리만 지나는 치환.* [[matching-and-hall-theorem|매칭과 홀의 정리]]의 (3)에 의해 $A$를 덮는 매칭이 있다. 그런 매칭 하나에 대하여 (1)의 (iv)의 단사 $\mu : A \to B$를 잡고 $\rho(j) = \mu(j) - n$으로 두면, $\rho$는 $\{1, \dots, n\}$에서 $\{1, \dots, n\}$으로의 단사이고 $\{j, n + \rho(j)\} \in E$이므로 모든 $j$에서 $m_{j,\rho(j)} > 0$이다. [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $\rho$의 치역은 원소를 $n$개 가지므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\{1, \dots, n\}$과 같다. 따라서 $\rho$는 [[injective-surjective-bijective|전단사]]이다.

$\sigma_0 = \rho^{-1}$([[inverse-function|역함수]])로 두자. $\sigma_0 \in S_n$이고, $j = \sigma_0(k)$인 것은 정확히 $k = \rho(j)$일 때이다. 곧 $P_{\sigma_0}$의 $(j, k)$ 성분은 $k = \rho(j)$일 때 $1$이고 아니면 $0$이다.

*빼기.* $\lambda = \min\{m_{j,\rho(j)} : 1 \le j \le n\}$으로 두면 [[maximum-of-finite-set|유한집합의 최솟값]]의 (1)과 (5)에 의해 $\lambda > 0$이고, $\lambda = m_{i,\rho(i)}$인 $i$가 있다. $M' = M - \lambda P_{\sigma_0}$의 $(j, k)$ 성분은
$$
m'_{j,k} = \begin{cases} m_{j,\rho(j)} - \lambda & (k = \rho(j)) \\ m_{j,k} & (k \ne \rho(j)) \end{cases}
$$
이므로 $M' \ge O$이다. $P_{\sigma_0}$의 모든 행의 합과 열의 합이 $1$이므로 합의 (4)의 (i)에 의해 $M'$의 모든 행의 합과 모든 열의 합은 $s' = s - \lambda$이다.

$m_{j,k} = 0$이면 $m_{j,\rho(j)} > 0$이므로 $k \ne \rho(j)$이고 $m'_{j,k} = 0$이다. 곧 $Z(M') \subseteq Z(M)$이다. 또 $(i, \rho(i))$는 $Z(M)$에 속하지만 $m'_{i,\rho(i)} = 0$이므로 $Z(M')$에 속하지 않는다. 따라서 유한집합의 부분집합의 (2)에 의해 $|Z(M')| < |Z(M)|$이다.

귀납 가정에 의해 값이 모두 $0$ 이상이고 $\sum_{\sigma \in S_n} t'(\sigma) = s - \lambda$, $M' = \sum_{\sigma \in S_n} t'(\sigma)P_\sigma$인 $t' : S_n \to \mathbb{R}$가 있다. $t(\sigma_0) = t'(\sigma_0) + \lambda$, $\sigma \ne \sigma_0$이면 $t(\sigma) = t'(\sigma)$로 정하면 $t$의 값은 모두 $0$ 이상이다. $t - t'$은 $\sigma_0$에서 $\lambda$이고 나머지에서 $0$이므로, 아벨군 값의 유한집합 위의 합의 (4)의 (i)과 (iv)에 의해
$$
\begin{aligned}
\sum_{\sigma \in S_n} t(\sigma) &= (s - \lambda) + \lambda = s, \\
\sum_{\sigma \in S_n} t(\sigma)P_\sigma &= M' + \lambda P_{\sigma_0} = M
\end{aligned}
$$
이다. 이것으로 귀납이 끝난다. 귀납의 각 단계가 쓰는 것은 매칭과 $t'$이 있다는 것뿐이므로 무한히 많은 것을 고르는 일은 없다.

**(2)의 증명.** $\sigma$를 $P_\sigma$로 보내는 함수 $p : S_n \to M_{n \times n}$에 볼록 껍질 항목의 (3)을 쓴다. $M \in K$이면 (1)을 $s = 1$에 써서 얻은 $t$는 $S_n$ 위의 볼록 계수이므로, 그 (i)에 의해 $M \in \operatorname{conv}\{P_\sigma : \sigma \in S_n\}$이다. 거꾸로 $M \in \operatorname{conv}\{P_\sigma : \sigma \in S_n\}$이면 그 (ii)에 의해 $M = \sum_{\sigma \in S_n} t(\sigma)P_\sigma$인 $S_n$ 위의 볼록 계수 $t$가 있고, (1)의 뒷부분에 의해 $M \ge O$이고 모든 행의 합과 열의 합은 $\sum_{\sigma \in S_n} t(\sigma) = 1$이다. 곧 $M \in K$이다. 볼록 껍질은 같은 항목의 (2)의 (i)에 의해 볼록이다.

**(3)의 증명.** $\sigma \ne \tau$이면 $\sigma(k) \ne \tau(k)$인 $k$가 있고, $P_\sigma$와 $P_\tau$는 $(\sigma(k), k)$ 성분이 다르다. 따라서 $P_\sigma$는 $\sigma$마다 다르고, [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)에 의해 모두 $n!$개이다.

(2)와 극점 항목의 (5)의 (i)에 의해 $\operatorname{ext} K \subseteq \{P_\sigma : \sigma \in S_n\}$이다. 거꾸로 $\sigma \in S_n$이라 하고 $f(M) = \sum_{k=1}^{n} m_{\sigma(k),k}$로 두자. $f : M_{n \times n} \to \mathbb{R}$는 합의 (4)의 (i)에 의해 [[linear-map|선형사상]]이다. $\tau \in S_n$이면 $P_\tau$의 $(\sigma(k), k)$ 성분은 $\sigma(k) = \tau(k)$일 때 $1$, 아니면 $0$이므로 $f(P_\tau)$는 $\tau(k) = \sigma(k)$인 $k$의 개수이다. 따라서 $f(P_\sigma) = n$이고, $\tau \ne \sigma$이면 유한집합의 부분집합의 (2)에 의해 $f(P_\tau) < n$이다. 극점 항목의 (5)의 (ii)에 의해 $P_\sigma \in \operatorname{ext} K$이다.

**(4)의 증명.** $g(M) = \sum_{j=1}^{n} \sum_{k=1}^{n} w_{j,k}\,m_{j,k}$로 두면 $g$도 합의 (4)의 (i)에 의해 선형사상이다. $k$마다 $(P_\sigma)_{j,k} \ne 0$인 $j$는 $\sigma(k)$뿐이므로, 합의 (7)에 의해 $j$에 대하여 먼저 더하면 $g(P_\sigma) = \sum_{k=1}^{n} w_{\sigma(k),k}$이다. $S_n$은 공집합이 아닌 유한집합이므로 $\beta = \max\{g(P_\sigma) : \sigma \in S_n\}$이 있다(유한집합의 최댓값의 (1)). $M \in K$이면 (1)의 $t$에 대하여, $g$가 덧셈과 스칼라배를 지키므로 아벨군 값의 유한집합 위의 합의 (5)의 (i)과 합의 (4)에 의해
$$
\begin{aligned}
g(M) &= \sum_{\sigma \in S_n} t(\sigma)\,g(P_\sigma) \\
&\le \beta \sum_{\sigma \in S_n} t(\sigma) = \beta
\end{aligned}
$$
이다. $\beta = g(P_\sigma)$인 $\sigma$가 있고 $P_\sigma \in K$이므로 $\beta$는 $g$가 $K$에서 갖는 값들의 최댓값이다.
:::

## 예시와 반례

:::example[세 번 빼서 분해하기]
$$
M = \frac14 \begin{pmatrix} 2 & 2 & 0 \\ 2 & 1 & 1 \\ 0 & 1 & 3 \end{pmatrix}
$$
은 이중확률행렬이고 $0$이 아닌 성분은 $7$개입니다. 증명의 단계를 따라가 봅시다.

첫째로 행 $1, 2, 3$에서 열 $2, 1, 3$을 고르면 성분은 $\frac12, \frac12, \frac34$이고 최솟값은 $\frac12$입니다. 그 치환행렬의 $\frac12$배를 빼면 행의 합과 열의 합이 모두 $\frac12$인
$$
\frac14 \begin{pmatrix} 2 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 1 & 1 \end{pmatrix}
$$
이 남습니다. 둘째로 열 $1, 2, 3$을 고르면 최솟값은 $\frac14$이고, 빼고 남은 행렬은 열 $1, 3, 2$를 고른 치환행렬의 $\frac14$배입니다. 따라서
$$
\begin{aligned}
M &= \frac12 \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix} \\
&\quad + \frac14 \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} \\
&\quad + \frac14 \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}
\end{aligned}
$$
입니다. $0$이 아닌 성분은 $7$개, $5$개, $3$개, $0$개로 줄었습니다.
:::

:::example[행에서 열로 읽기와 열에서 행으로 읽기]
$\sigma(1) = 2$, $\sigma(2) = 3$, $\sigma(3) = 1$이면
$$
P_\sigma = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}
$$
입니다. $k$번째 열의 $1$이 $\sigma(k)$번째 행에 있습니다. 행에서 열로 읽으면 행 $1, 2, 3$의 $1$은 열 $3, 1, 2$에 있고, 이것이 증명의 $\rho = \sigma^{-1}$입니다. 앞의 예시의 세 치환은 모두 자기 자신의 역함수라서 이 차이가 드러나지 않습니다.
:::

:::example[세 사람과 세 가지 일]
$j$번째 사람이 $k$번째 일을 하루 종일 맡을 때의 성과 $w_{j,k}$가
$$
\begin{pmatrix} 4 & 1 & 3 \\ 2 & 0 & 5 \\ 3 & 2 & 2 \end{pmatrix}
$$
의 성분이라 합시다. 일 $1, 2, 3$을 맡을 사람 $\sigma(1), \sigma(2), \sigma(3)$에 따른 성과의 합은 다음과 같습니다.

| $\sigma(1), \sigma(2), \sigma(3)$ | 합 |
|---|---|
| $1, 2, 3$ | $4 + 0 + 2 = 6$ |
| $1, 3, 2$ | $4 + 2 + 5 = 11$ |
| $2, 1, 3$ | $2 + 1 + 2 = 5$ |
| $2, 3, 1$ | $2 + 2 + 3 = 7$ |
| $3, 1, 2$ | $3 + 1 + 5 = 9$ |
| $3, 2, 1$ | $3 + 0 + 3 = 6$ |

가장 큰 것은 $11$이고, (4)에 의해 시간을 쪼개어 맡겨도 $11$을 넘지 못합니다.
:::

:::counterexample[행의 합만 1인 행렬]
$M = \begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix}$은 $M \ge O$이고 모든 행의 합이 $1$이지만 열의 합은 $2$와 $0$입니다. (1)의 뒷부분에 의해 치환행렬에 $0$ 이상의 수를 곱해 더한 행렬은 행의 합과 열의 합이 모두 같으므로, $M$은 그런 꼴로 쓸 수 없습니다. 증명에서는 홀 조건이 깨집니다. 두 행이 이어진 열이 첫째 열 하나뿐입니다.
:::

:::counterexample[음수인 성분이 있는 행렬]
$$
M = \begin{pmatrix} -1 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 0 & 0 \end{pmatrix}
$$
은 모든 행의 합과 모든 열의 합이 $1$이지만 $(1, 1)$ 성분이 음수입니다. 치환행렬의 성분은 $0$ 이상이므로 $M$은 치환행렬들의 볼록 껍질에 들지 않습니다. (1)에서 $M \ge O$를 뺄 수 없습니다.
:::

## 확인 질문

:::check[(1)의 함수 $t$는 하나로 정해집니까?]
그렇지 않을 수 있습니다. $n = 3$에서 모든 성분이 $1$인 행렬은 합이 $s = 3$인 경우입니다. 행 $1, 2, 3$에서 열을 $(1, 2, 3)$, $(2, 3, 1)$, $(3, 1, 2)$로 고른 세 치환행렬의 합이면서, $(1, 3, 2)$, $(2, 1, 3)$, $(3, 2, 1)$로 고른 세 치환행렬의 합이기도 합니다.
:::

:::check[$n = 1$이면 (1)–(3)은 무엇을 말합니까?]
$S_1$의 원소는 항등함수 하나이고 그 치환행렬은 $I_1$입니다. (1)은 $M = \begin{pmatrix} s \end{pmatrix}$ ($s \ge 0$)가 $s I_1$이라는 말이고, $K = \{I_1\}$이며 이 한 점이 하나뿐인 극점입니다.
:::

:::check[이중확률행렬의 $0$이 아닌 성분이 $n$개이면 어떤 행렬입니까?]
치환행렬입니다. 행의 합이 $1$이므로 행마다 $0$이 아닌 성분이 하나 이상 있고, 모두 $n$개이므로 행마다 정확히 하나이며 그 값은 $1$입니다. 열의 합도 $1$이므로 두 행의 $1$이 같은 열에 있을 수 없습니다.
:::
