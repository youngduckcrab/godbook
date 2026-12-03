---
title: 갈 수 있는 상태
title_en: Accessible States
aliases: [갈 수 있다, 집합에 갈 수 있다, 도달 가능, accessible state, accessibility, it is possible to go from i to j]
kind: definition
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 전이행렬 P 에서 어떤 n ≥ 0 에 대해 Pⁿ 의 (i, j) 성분이 양수일 때 i 에서 j 로 갈 수 있다고 정의하고, 이 관계가 반사적이고 추이적이라는 것, 성분이 모두 양수인 n단계 경로로 판정된다는 것, i ≠ j 이면 1 이상 r − 1 이하의 단계로 갈 수 있다는 것, 모든 상태에서 한 단계에 갈 수 있는 상태가 있다는 것을 증명하고, 상태의 집합에 갈 수 있다는 것을 정의한다.
requires: [function, injective-surjective-bijective, finite-set, pigeonhole-principle, well-ordering-principle, mathematical-induction, real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, sum-over-a-finite-set, matrix, power-of-linear-map, stochastic-matrix, matrix-power-as-path-sum]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.2절 Absorbing Markov Chains, Definition 11.1 (p.416); 11.3절 Ergodic Markov Chains, Definition 11.4 와 Definition 11.5 뒤 문단, Example 11.16 (p.433), 소절 Regular Markov Chains 첫 문단 (p.434); 11.3절 연습문제 1 (p.442), 연습문제 25 (p.445); 11.1절 연습문제 7 (p.414)
    checked: original
    note: "출처는 '갈 수 있다' 를 따로 정의하지 않고 Definition 11.1(p.416)에서 'from every state it is possible to go to an absorbing state (not necessarily in one step)', Definition 11.4(p.433)에서 'it is possible to go from every state to every state (not necessarily in one move)' 처럼 쓴다. Definition 11.5 뒤 문단(p.433)은 'it is possible to go from any state to any state in exactly n steps' 를 P^n 의 성분이 모두 양수라는 것과 같은 말로 쓴다. 이 항목은 이 쓰임에 맞춰 'i 에서 j 로 갈 수 있다' 를 어떤 n ≥ 0 에서 (P^n)_{i,j} > 0 이라는 것으로 정의하고, n = 0 을 허용해 모든 상태에서 자기 자신으로 갈 수 있게 했다. (3)의 (ii)는 출처 11.3절 연습문제 25(p.445)의 'in an r-state ergodic chain, it is possible to go from any state to any other state in at most r − 1 steps' 를 에르고딕이라는 가정 없이 두 상태마다 진술한 것이다. (5)의 '집합에 갈 수 있다' 는 Definition 11.1 의 'go to an absorbing state' 처럼 상태의 집합의 어떤 원소로 갈 수 있다는 쓰임을 이름으로 둔 것이다. 확인 질문 '갈 수 있다는 관계는 대칭인가?' 의 첫째 행렬은 출처 11.3절 소절 Regular Markov Chains 첫 문단(p.434)의 흡수 연쇄의 P 와 같고, 출처는 그 모든 거듭제곱의 오른쪽 위 성분이 0 이라고 적는다. 둘째 행렬은 출처 Example 11.16(p.433)의 P 와 같고, 11.1절 연습문제 7(p.414)의 둘째 행렬, 11.3절 연습문제 1(d)(p.442)의 행렬과도 같다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 두 상태 연쇄의 Pⁿ 닫힌 꼴과 수렴 조건 0 < a + b < 2 를 다시 유도해 표본 확인했다."
added: 2026-12-03
---

:::statement
전이행렬, 상태, 성분별 순서는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. $n$단계 경로, $\Omega_n(i, j)$와 경로를 따른 곱은 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 $r \times r$ 전이행렬이며 $i, j, k \in \{1, \dots, r\}$이다.

**갈 수 있다.** $0$ 이상인 어떤 정수 $n$에서 $(P^n)_{i,j} > 0$일 때 **$i$에서 $j$로 갈 수 있다**(it is possible to go from $i$ to $j$; $j$ is accessible from $i$)고 한다. 이것은 $P$에 대한 말이므로, 행렬을 밝힐 때는 "$P$에서 $i$에서 $j$로 갈 수 있다"고 쓴다.

**집합에 갈 수 있다.** $S$가 $\{1, \dots, r\}$의 부분집합일 때, $i$에서 $S$의 어떤 원소로 갈 수 있으면 **$i$에서 $S$에 갈 수 있다**고 한다. $S = \emptyset$이면 어느 상태에서도 $S$에 갈 수 없다.

다음이 성립한다.

1. (반사) 모든 상태 $i$에서 $i$에서 $i$로 갈 수 있다($n = 0$).
2. (추이) $i$에서 $j$로 갈 수 있고 $j$에서 $k$로 갈 수 있으면 $i$에서 $k$로 갈 수 있다. 더 자세히, $(P^m)_{i,j} > 0$이고 $(P^n)_{j,k} > 0$이면 $(P^{m+n})_{i,k} > 0$이다.
3. (경로와 단계의 수)
   - (i) $i$에서 $j$로 갈 수 있는 것은 정확히 $0$ 이상인 어떤 정수 $n$과 $\omega \in \Omega_n(i, j)$가 있어 $1 \le t \le n$인 모든 정수 $t$에서 $p_{\omega(t-1), \omega(t)} > 0$일 때이다.
   - (ii) $i \ne j$이고 $i$에서 $j$로 갈 수 있으면 $1 \le n \le r - 1$이고 $(P^n)_{i,j} > 0$인 정수 $n$이 있다. 따라서 $i$에서 $j$로 갈 수 있으면 언제나 $0 \le n \le r - 1$이고 $(P^n)_{i,j} > 0$인 정수 $n$이 있다.
4. (한 단계) 모든 상태 $i$에서 $p_{i,j} > 0$인 상태 $j$가 있다.
5. (집합에 갈 수 있다) $S \subseteq \{1, \dots, r\}$라 하자.
   - (i) $i \in S$이면 $i$에서 $S$에 갈 수 있다.
   - (ii) $i$에서 $S$에 갈 수 있는 것은 정확히 $0$ 이상인 어떤 정수 $n$과 $j \in S$에서 $(P^n)_{i,j} > 0$일 때이다.
   - (iii) $i \notin S$이고 $i$에서 $S$에 갈 수 있으면 $1 \le n \le r - 1$인 정수 $n$과 $j \in S$가 있어 $(P^n)_{i,j} > 0$이다.
   - (iv) $i$에서 $j$로 갈 수 있고 $j$에서 $S$에 갈 수 있으면 $i$에서 $S$에 갈 수 있다.
:::

:::english
Transition matrices, states and the entrywise order are as in the entry on probability vectors and transition matrices, and the power $P^n$ ($n$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices. $n$-step paths, $\Omega_n(i, j)$ and products along paths are as in the entry on matrix powers as sums over paths. Below, $r$ is a natural number, $P$ is an $r \times r$ transition matrix, and $i, j, k \in \{1, \dots, r\}$.

**Accessible.** If $(P^n)_{i,j} > 0$ for some integer $n \ge 0$, we say that **it is possible to go from $i$ to $j$** ($j$ is accessible from $i$). This refers to $P$; when the matrix must be named we say "in $P$ it is possible to go from $i$ to $j$".

**Going to a set.** If $S$ is a subset of $\{1, \dots, r\}$ and it is possible to go from $i$ to some element of $S$, we say that **it is possible to go from $i$ to $S$**. If $S = \emptyset$, it is possible to go to $S$ from no state.

The following hold.

1. (Reflexivity) For every state $i$ it is possible to go from $i$ to $i$ ($n = 0$).
2. (Transitivity) If it is possible to go from $i$ to $j$ and from $j$ to $k$, then it is possible to go from $i$ to $k$. More precisely, if $(P^m)_{i,j} > 0$ and $(P^n)_{j,k} > 0$, then $(P^{m+n})_{i,k} > 0$.
3. (Paths and the number of steps)
   - (i) It is possible to go from $i$ to $j$ exactly when there are an integer $n \ge 0$ and $\omega \in \Omega_n(i, j)$ with $p_{\omega(t-1), \omega(t)} > 0$ for every integer $t$ with $1 \le t \le n$.
   - (ii) If $i \ne j$ and it is possible to go from $i$ to $j$, then there is an integer $n$ with $1 \le n \le r - 1$ and $(P^n)_{i,j} > 0$. Hence whenever it is possible to go from $i$ to $j$, there is an integer $n$ with $0 \le n \le r - 1$ and $(P^n)_{i,j} > 0$.
4. (One step) For every state $i$ there is a state $j$ with $p_{i,j} > 0$.
5. (Going to a set) Let $S \subseteq \{1, \dots, r\}$.
   - (i) If $i \in S$, it is possible to go from $i$ to $S$.
   - (ii) It is possible to go from $i$ to $S$ exactly when $(P^n)_{i,j} > 0$ for some integer $n \ge 0$ and some $j \in S$.
   - (iii) If $i \notin S$ and it is possible to go from $i$ to $S$, then there are an integer $n$ with $1 \le n \le r - 1$ and $j \in S$ with $(P^n)_{i,j} > 0$.
   - (iv) If it is possible to go from $i$ to $j$ and from $j$ to $S$, then it is possible to go from $i$ to $S$.
:::

## 직관

전이행렬의 성분 $p_{i,j}$가 양수인 곳에 "$i$에서 $j$로 가는 화살표"를 그린다고 합시다. $i$에서 $j$로 갈 수 있다는 것은 화살표를 몇 번(0번도 된다) 따라가서 $i$에서 $j$에 닿을 수 있다는 것입니다((3)의 (i)). 화살표를 이어 붙이면 되므로 이 관계는 추이적이고((2)), 0번 따라가는 것을 허락했으므로 반사적입니다((1)). 그러나 대칭은 아닙니다. 한번 들어가면 나오지 못하는 상태가 있으면 그 상태로는 갈 수 있어도 그 상태에서 돌아올 수는 없습니다(확인 질문).

갈 수 있으면 짧게 갈 수도 있습니다. $i$에서 $j$로 가는 가장 짧은 화살표의 길을 잡으면 그 길은 같은 상태를 두 번 지나지 않습니다. 두 번 지나면 그 사이의 고리를 잘라 내어 더 짧은 길을 만들 수 있기 때문입니다. 서로 다른 상태는 $r$개뿐이므로 그 길의 단계는 $r - 1$개 이하입니다((3)의 (ii)). 그래서 "갈 수 있는가"는 $P^0, P^1, \dots, P^{r-1}$만 보면 판정됩니다. 끝없이 많은 $n$을 볼 필요가 없습니다.

각 행의 합이 $1$이므로 어느 상태에서나 한 단계에 갈 수 있는 상태가 적어도 하나 있습니다((4)). 그 상태가 자기 자신일 수도 있습니다.

## 증명

:::idea
(1), (2), (4)는 정의와 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)에서 바로 나온다. (3)의 (ii)는 성분이 모두 양수인 경로 가운데 단계의 수가 가장 작은 것을 정렬 원리로 잡고, 그 경로가 단사임을 보인 뒤 비둘기집 원리를 쓴다.
:::

:::proof
[[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)에 의해 $P \ge O$이다. 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로 인용한다.

**(1)의 증명.** $P^0 = I_r$이고 그 $(i, i)$ 성분은 $1 > 0$이다(순서의 성질 (5)의 (ii)).

**(2)의 증명.** [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (iii)에 의해 $(P^{m+n})_{i,k} \ge (P^m)_{i,j}(P^n)_{j,k}$이고, 오른쪽은 양수끼리의 곱이므로 양수이다([[real-number-arithmetic|실수의 계산 법칙]]의 (K9)와 순서의 성질 (4)의 (i)에 의해 $0 = 0 \cdot (P^n)_{j,k} < (P^m)_{i,j} (P^n)_{j,k}$). 순서의 성질 (1)의 (v)에 의해 왼쪽도 양수이다.

**(3)의 증명.** (i) 정의와 경로의 합의 (4)의 (ii)를 $A = P$에 쓴 것이다.

(ii) $i \ne j$이고 $i$에서 $j$로 갈 수 있다고 하자. (i)의 조건, 곧 "$1 \le t \le n$인 모든 $t$에서 $p_{\omega(t-1), \omega(t)} > 0$인 $\omega \in \Omega_n(i, j)$가 있다"를 만족하는 $0$ 이상인 정수 $n$ 전체의 집합은 공집합이 아니고 아래로 유계($0$이 하계)이므로 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 최소 원소 $n$을 갖는다. 그 $n$에 대한 $\omega$를 하나 잡는다. $\omega(0) = i \ne j = \omega(n)$이므로 $n \ne 0$, 곧 $n \ge 1$이다.

$\omega$가 단사임을 귀류법으로 보이자. $0 \le a < b \le n$이고 $\omega(a) = \omega(b)$라 하자. $d = b - a \ge 1$로 두고, $0 \le s \le n - d$인 정수 $s$에서 $s \le a$이면 $\omega'(s) = \omega(s)$, $s > a$이면 $\omega'(s) = \omega(s + d)$로 정한다($s > a$이면 $b < s + d \le n$). 그러면 $\omega' \in \Omega_{n-d}$이고 $\omega'(0) = \omega(0) = i$이다. 끝 시각은 $n - d \ge a$이므로, $n - d = a$이면 $\omega'(n - d) = \omega(a) = \omega(b) = \omega(n) = j$($b = n$이기 때문)이고, $n - d > a$이면 $\omega'(n - d) = \omega(n) = j$이다. 따라서 $\omega' \in \Omega_{n-d}(i, j)$이다. $1 \le s \le n - d$인 $s$에서 $\omega'$의 한 단계 $(\omega'(s - 1), \omega'(s))$는 $s \le a$이면 $(\omega(s-1), \omega(s))$이고, $s = a + 1$이면 $(\omega(a), \omega(b + 1)) = (\omega(b), \omega(b+1))$이며, $s > a + 1$이면 $(\omega(s - 1 + d), \omega(s + d))$이다. 어느 경우에나 $\omega$의 한 단계이므로 그 성분은 양수이다. 그러면 $n - d$도 위 집합의 원소인데 $n - d < n$이므로 $n$이 최소라는 것과 어긋난다. 따라서 $\omega$는 단사이다.

$\{0, \dots, n\}$은 원소를 $n + 1$개 갖고(경로의 합의 (1)의 (i)) $\{1, \dots, r\}$은 원소를 $r$개 가지므로([[finite-set|유한집합]]의 (F2)), [[pigeonhole-principle|비둘기집 원리]]의 (2)의 대우 꼴에 의해 $n + 1 \le r$, 곧 $n \le r - 1$이다. 경로의 합의 (4)의 (ii)에 의해 $(P^n)_{i,j} > 0$이다. 둘째 문장은 $i = j$이면 $n = 0$으로, $i \ne j$이면 첫 문장으로 얻는다.

**(4)의 증명.** 모든 $j$에서 $p_{i,j} \le 0$이라 하면 $p_{i,j} \ge 0$이므로 $p_{i,j} = 0$이고, [[finite-sum-of-vectors|벡터의 유한 합]]의 (H5)에 의해 $i$번째 행의 합은 $0$이다. 이것은 행의 합이 $1$이라는 것과 어긋나므로($0 \ne 1$, (K4)) $p_{i,j} > 0$인 $j$가 있다(순서의 성질 (1)의 (iii)).

**(5)의 증명.** (i) (1)에 의해 $i$에서 $S$의 원소 $i$로 갈 수 있다. (ii) 정의를 풀어 쓴 것이다. (iii) $j \in S$로 갈 수 있으면 $i \notin S$이므로 $i \ne j$이고, (3)의 (ii)에 의해 $1 \le n \le r - 1$인 $n$에서 $(P^n)_{i,j} > 0$이다. (iv) $j$에서 $S$의 원소 $k$로 갈 수 있으면 (2)에 의해 $i$에서 $k$로 갈 수 있다.
:::

## 예시와 반례

:::example[한 방향으로 도는 세 상태]
$P = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$은 전이행렬이고, 성분이 양수인 곳은 $p_{1,2}$, $p_{2,3}$, $p_{3,1}$뿐입니다. $P^2 = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$이므로 $(P^1)_{1,3} = 0$이고 $(P^2)_{1,3} = 1 > 0$입니다. 곧 $1$에서 $3$으로 갈 수 있지만 한 단계로는 안 되고 두 단계가 걸립니다. $r = 3$이므로 이것은 (3)의 (ii)의 어림 $n \le r - 1 = 2$가 같아지는 경우입니다. 같은 방법으로 이 행렬에서는 모든 상태에서 모든 상태로 갈 수 있습니다.
:::

:::counterexample[한 단계 성분이 0 이어도 갈 수 있는 상태]
$p_{i,j} = 0$이라고 해서 $i$에서 $j$로 갈 수 없는 것은 아닙니다. 위 예의 $p_{1,3} = 0$이지만 $1$에서 $2$를 거쳐 $3$으로 갈 수 있습니다. 갈 수 있는지는 $P$ 하나가 아니라 $P^0, P^1, \dots, P^{r-1}$을 보거나((3)의 (ii)) 성분이 양수인 경로를 찾아((3)의 (i)) 판정합니다.
:::

## 확인 질문

:::check[갈 수 있다는 관계는 대칭인가?]
아닙니다. $P = \begin{pmatrix} 1 & 0 \\ \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}$이면 $p_{2,1} = \tfrac{1}{2} > 0$이므로 $2$에서 $1$로 갈 수 있습니다. 그러나 $1$에서 출발하는 경로에서 성분이 양수인 한 단계는 $1$에서 $1$로 가는 것뿐이므로, 성분이 모두 양수이고 $1$에서 출발하는 경로는 시각에 대한 귀납법으로 모든 시각에 $1$에 있고 (3)의 (i)에 의해 $1$에서 $2$로 갈 수 없습니다. 대칭인 예도 있습니다. $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$에서는 $p_{1,2} = p_{2,1} = 1$이므로 두 상태가 서로 갈 수 있습니다.
:::

:::check[r = 1 이면 (3)의 (ii)는 무엇을 말하는가?]
상태가 $1$ 하나뿐이므로 $i \ne j$인 경우가 없어 첫 문장은 아무것도 말하지 않습니다. 둘째 문장은 $0 \le n \le 0$, 곧 $n = 0$에서 $(P^0)_{1,1} = 1 > 0$이라는 것입니다.
:::
