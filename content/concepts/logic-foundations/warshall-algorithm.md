---
title: 와셜의 알고리즘
title_en: Warshall's Algorithm
aliases: [워셜 알고리즘, 와샬 알고리즘, Warshall's algorithm, Roy–Warshall algorithm]
kind: theorem
field: logic-foundations
msc: ["68R10", "03E20"]
level: undergrad
summary: 가운데에 지나도 되는 원소를 1부터 n까지 하나씩 늘려 가며 표를 고치면 추이 폐포를 얻는다. 표는 하나만 두고 덮어써도 되고, 원소가 n개이면 칸을 고치는 일을 n의 세제곱 번 한다.
requires: [set, subset, set-operations, relation, finite-set, number-of-elements-is-unique, double-counting, mathematical-induction, recursion-theorem, well-ordering-principle, prime-power-divisors, powers-of-a-relation, matrix-of-a-relation, transitive-closure]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "6.5절 Closure Operations on Relations, 소절 Algorithms for computing transitive closure, 알고리즘 Warshall's Algorithm, S65.xml:150–172"
    checked: original
    note: "출처는 표 T 하나를 덮어쓰는 꼴로 알고리즘을 적고, 결과가 추이 폐포의 행렬이 된다는 증명은 적지 않는다. 이 항목은 단계마다의 관계 W₀, …, W_n 으로 먼저 정하고 (1)로 그 뜻을 밝힌 다음, 덮어써도 된다는 것을 (3)에서 따로 증명했다. 출처는 계산 시간을 행렬 곱 한 번의 시간과 견주고, 이 항목의 (4)는 칸을 고치는 횟수를 센다."
  - ref: erickson-algorithms
    loc: "9.8절 (Kleene-Roy-)Floyd-Warshall(-Ingerman), p.318–320"
    checked: original
    note: "출처는 꼭짓점에 번호를 매기고, u 에서 v 로 가면서 번호가 r 이하인 꼭짓점만 지나는 가장 짧은 길을 r 을 지나는지에 따라 나누어 재귀식을 세운다. 이 항목의 (1)과 증명의 발상이 같고, 출처는 쌍이 있는지 대신 길이를 구하므로 ∨ 와 ∧ 자리에 작은 쪽 고르기와 더하기가 온다. 직관에서 말하는 가장 짧은 거리의 계산이 출처의 FloydWarshall(p.319)이다. 출처도 단계마다의 표를 둔 알고리즘에서 시작해 표 하나를 덮어쓰는 꼴로 줄인다((3)). p.320 은 모든 세 쌍을 한 번만 훑어도 되는 까닭으로 세 겹 반복의 순서를 든다. 반례 '가운데 원소를 맨 안쪽에서 돌린 경우'가 다루는 점이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $A = \{1, \dots, n\}$이고 $R$은 $A$ 위의 [[relation|관계]]이다. $R$의 길은 [[powers-of-a-relation|관계의 거듭제곱과 길]]의 것, $\operatorname{tc}(R)$은 [[transitive-closure|추이 폐포]]의 것, $0$과 $1$의 계산 $\lor$, $\land$는 [[matrix-of-a-relation|관계를 나타내는 행렬]]의 것이다.

**와셜의 알고리즘.** $A$ 위의 관계 $W_0, W_1, \dots, W_n$을 차례로 다음과 같이 정한다. $W_0 = R$이고, $1 \le k \le n$일 때
$$
\begin{aligned}
W_k = W_{k-1} \cup \{&(i, j) \in A \times A : \\
&(i, k) \in W_{k-1} \text{이고} \\
&(k, j) \in W_{k-1}\}
\end{aligned}
$$
이다. 결과는 $W_n$이다.

길이 $m \ge 1$인 길 $a_0, a_1, \dots, a_m$의 **속 원소**는 처음과 끝을 뺀 $a_1, \dots, a_{m-1}$이다. $m = 1$이면 속 원소가 없다. 처음이나 끝과 같은 원소가 속에 또 나올 수도 있다.

다음이 성립한다.

1. ($W_k$의 뜻) $0 \le k \le n$이고 $i, j \in A$일 때, $(i, j) \in W_k$인 것은 정확히 $i$에서 $j$로 가는 길이 $1$ 이상인 $R$의 길로서 속 원소가 모두 $k$ 이하인 것이 있을 때이다.
2. (올바름) $W_n = \operatorname{tc}(R)$이다.
3. (덮어쓰기) $0$과 $1$로 채운 $n \times n$ 표 $T$ 하나를 $R$의 행렬로 시작한다. $k = 1, \dots, n$의 차례로, $k$마다 모든 칸 $(i, j)$를 한 번씩 아무 차례로나 들러
   $$
   \begin{aligned}
   &T(i, j) \leftarrow \\
   &\quad T(i, j) \lor \bigl(T(i, k) \land T(k, j)\bigr)
   \end{aligned}
   $$
   로 고친다. 그러면 $k$의 일이 끝날 때마다 $T$는 $W_k$의 행렬이고, 모두 끝나면 $\operatorname{tc}(R)$의 행렬이다.
4. (계산의 양) (3)에서 칸을 고치는 일은 모두 $n^3$번이고, 한 번에 $\lor$ 하나와 $\land$ 하나를 계산한다.
:::

:::english
Let $n$ be a natural number, $A = \{1, \dots, n\}$, and let $R$ be a relation on $A$. Paths of $R$, $\operatorname{tc}(R)$, and the operations $\lor$, $\land$ on $0$ and $1$ are as defined earlier.

**Warshall's algorithm.** Define relations $W_0, W_1, \dots, W_n$ on $A$ one after another as follows. Put $W_0 = R$, and for $1 \le k \le n$
$$
\begin{aligned}
W_k = W_{k-1} \cup \{&(i, j) \in A \times A : \\
&(i, k) \in W_{k-1} \text{ and} \\
&(k, j) \in W_{k-1}\} .
\end{aligned}
$$
The result is $W_n$.

The **inner elements** of a path $a_0, a_1, \dots, a_m$ of length $m \ge 1$ are $a_1, \dots, a_{m-1}$, that is, all but the first and the last. If $m = 1$ there are none. An element equal to the first or the last one may occur again among the inner elements.

The following hold.

1. (Meaning of $W_k$) Let $0 \le k \le n$ and $i, j \in A$. Then $(i, j) \in W_k$ exactly when there is a path of $R$ of length at least $1$ from $i$ to $j$ all of whose inner elements are at most $k$.
2. (Correctness) $W_n = \operatorname{tc}(R)$.
3. (Overwriting) Start with a single $n \times n$ table $T$ of zeros and ones, equal to the matrix of $R$. For $k = 1, \dots, n$ in this order, visit every cell $(i, j)$ once, in any order, and change it by
   $$
   \begin{aligned}
   &T(i, j) \leftarrow \\
   &\quad T(i, j) \lor \bigl(T(i, k) \land T(k, j)\bigr).
   \end{aligned}
   $$
   Then each time the work for $k$ is finished, $T$ is the matrix of $W_k$, and at the end it is the matrix of $\operatorname{tc}(R)$.
4. (Amount of computation) In (3) a cell is changed $n^3$ times in all, and each time one $\lor$ and one $\land$ are computed.
:::

## 직관

섬 사이의 배편 표가 있고, 갈아탈 수 있는 섬이 처음에는 하나도 없다고 합시다. 이때 갈 수 있는 곳은 바로 가는 편이 있는 곳뿐입니다. 이제 섬 $1$에서 갈아타는 것을 허락합니다. 그러면 "섬 $1$까지 갈 수 있고 섬 $1$에서 갈 수 있는" 쌍이 표에 더해집니다. 다음에는 섬 $2$에서도 갈아탈 수 있게 합니다. 이렇게 갈아탈 수 있는 섬을 하나씩 늘려 $n$까지 모두 허락하면, 갈 수 있는 곳이 모두 적힌 표가 됩니다.

(1)이 이 이야기를 정확히 적은 것입니다. [[transitive-closure-on-a-finite-set|거듭제곱을 모으는 방법]]은 **걸음 수**를 늘려 가고, 와셜의 알고리즘은 **지나도 되는 곳**을 늘려 갑니다. 새로 섬 $k$를 허락할 때 볼 것은 그 섬을 한 번 지나는 여정뿐입니다. 섬 $k$를 여러 번 지나는 여정은 처음 들른 때와 마지막으로 들른 때 사이를 빼면 되기 때문입니다.

(3)은 표를 새로 베낄 필요가 없다는 말입니다. 칸 $(i, j)$를 고치려고 들여다보는 다른 칸은 $k$열과 $k$행의 칸인데, 이 칸들은 $k$의 일을 하는 동안 바뀌지 않습니다. 길마다 $0$ 이상의 길이가 적혀 있을 때 $\lor$와 $\land$ 대신 작은 쪽 고르기와 더하기를 쓰면, 같은 틀이 두 곳 사이의 가장 짧은 거리를 구하는 계산이 됩니다. 거리를 그런 셈으로 다루는 것은 [[kleene-star-of-a-tropical-matrix|열대 행렬의 클레이니 별]]에서 볼 수 있습니다.

:::figure{name="warshall-algorithm" alt="왼쪽은 관계를 나타낸 화살표 그림이고 오른쪽은 그 행렬이다. k가 2일 때로, 원소 1과 2에 초록 이중 테두리가 있고 새로 생긴 쌍 (1, 3), (3, 3), (4, 3)이 주황 굵은 화살표와 주황 네모 칸으로 표시되어 있다. 표의 2행과 2열에 초록 테두리가 있다."}
아래 예시의 $R = \{(1, 2), (2, 3), (3, 1), (4, 2)\}$에서 $W_k$를 화살표와 표로 함께 그렸습니다. 단계 $k$를 하나 올리면 초록 이중 테두리의 원소, 곧 가운데에 지나도 되는 원소가 하나 늘고, 그때 새로 생긴 쌍이 주황 굵은 화살표와 주황 네모로 나타납니다. 주황 칸은 모두 초록 테두리를 두른 $k$열에서 같은 행의 칸이 $1$이고 $k$행에서 같은 열의 칸이 $1$인 자리입니다.
:::

## 증명

:::idea
$k$에 관한 귀납법을 쓴다. 속 원소가 $k$ 이하인 길은 $k$를 지나지 않거나, $k$를 처음 만나는 곳과 마지막으로 만나는 곳에서 잘라 속 원소가 $k - 1$ 이하인 두 길로 나눌 수 있다.
:::

:::hint
속 원소가 모두 $0$ 이하인 길은 어떤 길입니까? 이것이 귀납법의 첫 단계입니다.
:::

:::hint
(3)에서는 $(i, k) \in W_k$이면 이미 $(i, k) \in W_{k-1}$임을 먼저 보이세요. $W_k$의 정의에 $j = k$를 넣으면 됩니다.
:::

:::proof
**(1)** $k$에 관한 [[mathematical-induction|귀납법]]을 $k = 0$에서 시작한다. $A$의 원소는 모두 $1$ 이상이므로 속 원소가 모두 $0$ 이하인 길은 속 원소가 없는 길, 곧 길이 $1$인 길이다. $i$에서 $j$로 가는 그런 길이 있는 것은 $i R j$와 같고, $W_0 = R$이다.

$1 \le k \le n$이고 $k - 1$에서 성립한다고 하자.

$(i, j) \in W_k$라 하자. $(i, j) \in W_{k-1}$이면 귀납 가정에 의해 속 원소가 모두 $k - 1$ 이하인 길이 있고, 그 속 원소는 $k$ 이하이다. 아니면 $(i, k), (k, j) \in W_{k-1}$이다. 귀납 가정에 의해 속 원소가 모두 $k - 1$ 이하인 길 $a_0 = i, \dots, a_p = k$와 $b_0 = k, \dots, b_q = j$가 있다($p, q \ge 1$). 둘을 이은 $a_0, \dots, a_p, b_1, \dots, b_q$는 $i$에서 $j$로 가는 길이 $p + q$인 길이고, 속 원소는 두 길의 속 원소와 $a_p = k$이므로 모두 $k$ 이하이다.

거꾸로 $i$에서 $j$로 가는 길 $a_0, \dots, a_m$($m \ge 1$)의 속 원소가 모두 $k$ 이하라 하자. 속 원소 가운데 $k$가 없으면 속 원소는 모두 $k - 1$ 이하이므로 귀납 가정에 의해 $(i, j) \in W_{k-1} \subseteq W_k$이다. $k$가 있으면, $1 \le s \le m - 1$이고 $a_s = k$인 정수 $s$ 가운데 가장 작은 것을 $p$, 가장 큰 것을 $q$라 하자([[well-ordering-principle|정렬 원리]]의 3번과 4번). $a_0, \dots, a_p$는 $i$에서 $k$로 가는 길이 $p \ge 1$인 길이고, 그 속 원소 $a_1, \dots, a_{p-1}$은 $k$ 이하이면서 $p$를 잡은 방법에 의해 $k$가 아니므로 $k - 1$ 이하이다. $a_q, \dots, a_m$은 $k$에서 $j$로 가는 길이 $m - q \ge 1$인 길이고, 그 속 원소 $a_{q+1}, \dots, a_{m-1}$도 $q$를 잡은 방법에 의해 $k$가 아니므로 $k - 1$ 이하이다. 귀납 가정에 의해 $(i, k), (k, j) \in W_{k-1}$이고, 따라서 $(i, j) \in W_k$이다.

**(2)** $A$의 원소는 모두 $n$ 이하이므로 (1)에 의해 $(i, j) \in W_n$인 것은 $i$에서 $j$로 가는 길이 $1$ 이상인 길이 있는 것과 같다. [[transitive-closure|추이 폐포]]의 (2)에 의해 이것은 $(i, j) \in \operatorname{tc}(R)$과 같다.

**(3)** 먼저 $1 \le k \le n$이고 $i, j \in A$일 때
- $(i, k) \in W_k$인 것은 정확히 $(i, k) \in W_{k-1}$일 때이고,
- $(k, j) \in W_k$인 것은 정확히 $(k, j) \in W_{k-1}$일 때이다.

$W_{k-1} \subseteq W_k$이므로 한쪽은 분명하다. $(i, k) \in W_k$라 하자. 정의에 의해 $(i, k) \in W_{k-1}$이거나, $(i, k) \in W_{k-1}$이고 $(k, k) \in W_{k-1}$이다. 어느 경우에나 $(i, k) \in W_{k-1}$이다. $(k, j) \in W_k$이면 $(k, j) \in W_{k-1}$이거나, $(k, k) \in W_{k-1}$이고 $(k, j) \in W_{k-1}$이므로 역시 $(k, j) \in W_{k-1}$이다.

표 $T$에서 $1$인 칸 전체의 집합을 $T$라고도 쓰자. $T = W_{k-1}$에서 시작해 $k$의 일을 하는 동안 늘 $W_{k-1} \subseteq T \subseteq W_k$임을, 지금까지 들른 칸의 개수에 관한 귀납법으로 보인다. 처음에는 $T = W_{k-1}$이다. 이 포함 관계가 성립할 때 칸 $(i, j)$에 들른다고 하자. $T$는 작아지지 않으므로 $W_{k-1} \subseteq T$는 그대로이다. 이 칸이 $0$에서 $1$로 바뀌면 $(i, k), (k, j) \in T \subseteq W_k$이고, 위에서 보인 것에 의해 $(i, k), (k, j) \in W_{k-1}$이므로 $(i, j) \in W_k$이다. 곧 바뀐 뒤에도 $T \subseteq W_k$이다.

모든 칸을 들른 뒤에는 $T = W_k$이다. $(i, j) \in W_k$라 하자. $(i, j) \in W_{k-1}$이면 $(i, j) \in T$이다. 아니면 $(i, k), (k, j) \in W_{k-1}$이고, 칸 $(i, j)$에 들를 때 $W_{k-1} \subseteq T$였으므로 $T(i, k) = T(k, j) = 1$이어서 그 칸이 $1$이 되고, 그 뒤로 $0$으로 돌아가지 않는다. 그러므로 $k = 1, \dots, n$의 차례로 일이 끝날 때마다 $T = W_k$이고, 마지막은 (2)에 의해 $\operatorname{tc}(R)$이다.

**(4)** 칸은 [[double-counting|두 가지로 세기]]의 (4)에 의해 $n \cdot n$개이고, $k$마다 모든 칸을 한 번씩 고치므로 모두 $n \cdot (n \cdot n) = n^3$번이다. 한 번 고칠 때의 식에는 $\lor$와 $\land$가 하나씩 있다.
:::

## 예시와 반례

:::example[네 원소에서 따라 하기]
$n = 4$, $R = \{(1, 2), (2, 3), (3, 1), (4, 2)\}$라 합시다. $k$마다 "$k$로 들어오는 것"과 "$k$에서 나가는 것"을 찾아 잇습니다.

- $W_0 = R$.
- $k = 1$: 들어오는 것은 $3$, 나가는 것은 $2$입니다. $(3, 2)$를 더합니다.
- $k = 2$: 들어오는 것은 $1, 3, 4$이고 나가는 것은 $3$입니다. $(1, 3)$, $(3, 3)$, $(4, 3)$을 더합니다. $3$이 들어오는 것은 바로 앞에서 $(3, 2)$가 생겼기 때문입니다.
- $k = 3$: 들어오는 것은 $1, 2, 3, 4$이고 나가는 것은 $1, 2, 3$입니다. $12$쌍 가운데 아직 없던 $(1, 1)$, $(2, 1)$, $(2, 2)$, $(4, 1)$을 더합니다.
- $k = 4$: 들어오는 것이 없어 더할 것이 없습니다.

표로는 다음과 같이 바뀝니다.
$$
\begin{aligned}
W_0:\ &\begin{pmatrix} 0&1&0&0 \\ 0&0&1&0 \\ 1&0&0&0 \\ 0&1&0&0 \end{pmatrix} \\
W_2:\ &\begin{pmatrix} 0&1&1&0 \\ 0&0&1&0 \\ 1&1&1&0 \\ 0&1&1&0 \end{pmatrix} \\
W_4:\ &\begin{pmatrix} 1&1&1&0 \\ 1&1&1&0 \\ 1&1&1&0 \\ 1&1&1&0 \end{pmatrix}
\end{aligned}
$$
결과는 네 원소 모두에서 $1, 2, 3$으로 가는 $12$쌍입니다. $4$로 들어가는 쌍이 $R$에 없으므로 마지막 열은 끝까지 $0$입니다.
:::

:::counterexample[가운데 원소를 맨 안쪽에서 돌린 경우]
$k$를 가장 바깥에서 늘려야 합니다. 칸 $(i, j)$를 $(1, 1), (1, 2), \dots$의 차례로 한 번씩만 들르면서 그 자리에서 $k = 1, \dots, n$을 모두 시험하면 틀릴 수 있습니다. $n = 4$, $R = \{(1, 3), (3, 4), (4, 2)\}$라 합시다. $1 \to 3 \to 4 \to 2$이므로 $(1, 2) \in \operatorname{tc}(R)$입니다.

그런데 칸 $(1, 2)$에 들를 때 표에는 아직 $R$의 세 쌍뿐입니다. $1$에서 나가는 것은 $3$뿐이고 $(3, 2)$가 없으므로 이 칸은 $0$으로 남습니다. 뒤에 칸 $(1, 4)$와 $(3, 2)$가 $1$이 되지만, 칸 $(1, 2)$에는 다시 들르지 않습니다. 끝난 표에는 $(1, 2)$가 빠져 있습니다.
:::

## 확인 질문

:::check[$n = 4$, $R = \{(1, 2), (2, 3), (3, 4)\}$일 때 $(1, 3)$과 $(1, 4)$는 각각 어느 $W_k$부터 들어가는가?]
$1$에서 $3$으로 가는 길은 $1, 2, 3$뿐이고 속 원소는 $2$입니다. (1)에 의해 $(1, 3)$은 $W_2$부터 들어갑니다. $1$에서 $4$로 가는 길은 $1, 2, 3, 4$뿐이고 속 원소는 $2$와 $3$이므로 $(1, 4)$는 $W_3$부터 들어갑니다.
:::

:::check[원소의 번호를 바꾸면 $W_1, W_2, \dots$와 마지막 결과는 어떻게 되는가?]
허락하는 차례가 바뀌므로 중간의 $W_k$는 달라질 수 있습니다. 마지막 결과는 (2)에 의해 추이 폐포이고, 추이 폐포는 번호와 관계없이 정해지므로 이름만 바꾸어 읽으면 같은 관계입니다.
:::
