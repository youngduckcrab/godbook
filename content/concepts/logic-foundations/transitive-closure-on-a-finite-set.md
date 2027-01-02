---
title: 유한집합 위의 추이 폐포
title_en: Transitive Closure on a Finite Set
aliases: [n걸음이면 충분하다, 유한집합에서 추이 폐포 구하기, 되풀이 제곱으로 추이 폐포 구하기, transitive closure on a finite set]
kind: theorem
field: logic-foundations
msc: ["03E20", "68R10"]
level: undergrad
summary: 원소가 n개인 집합 위의 관계에서는 갈 수 있는 곳이면 n걸음 안에 갈 수 있다. 그래서 추이 폐포는 처음 n개의 거듭제곱을 합친 것이고, 제곱을 되풀이하면 더 적은 횟수의 합성으로 구할 수 있다.
requires: [set, subset, set-operations, relation, properties-of-relations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, pigeonhole-principle, well-ordering-principle, mathematical-induction, recursion-theorem, prime-power-divisors, prime-number, composition-of-relations, powers-of-a-relation, reflexive-and-symmetric-closure, transitive-closure]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "6.5절 Closure Operations on Relations, 정리 Transitive Closure on a Finite Set, S65.xml:26, 정리 Matrix of a Transitive Closure, S65.xml:95, 소절 Algorithms for computing transitive closure, S65.xml:101–148; 9.3절, 정리 Maximal Path Theorem, S93.xml:25–28"
    checked: original
    note: "6.5절은 r⁺ 이 처음 n 개의 거듭제곱의 합집합이라는 정리를 증명 없이 적는다. 9.3절의 Maximal Path Theorem 은 꼭짓점이 n 개인 그래프에서 이어진 두 꼭짓점 사이에 길이 n 이하인 길이 있다는 것을 가장 짧은 길과 비둘기집 원리로 증명한다. (1)의 증명은 같은 방법이고, 두 끝이 다를 때의 n − 1 과 같을 때의 n 을 나누어 적었다. 출처의 되풀이 제곱은 S 를 S(I + S)로 바꾸는 것이고, 이 항목의 (4)는 먼저 대각선을 더한 뒤 제곱만 되풀이한다. 예시 '거듭제곱을 모아 구하기'는 출처가 {1, 2, 3, 4, 5} 위의 관계에서 다섯째 거듭제곱까지의 행렬을 모으는 것(S65.xml:34–99)과 같은 발상이다. 출처는 원소가 25개일 때 행렬의 곱이 5번이면 충분하다고 적는데(S65.xml:145–146), 원소가 50개인 경우를 묻는 확인 질문과 같은 발상이다."
  - ref: erickson-algorithms
    loc: "9.7절 Funny Matrix Multiplication, p.317; 9장 Exercises, 10번 (a), p.323"
    checked: original
    note: "9.7절은 가장 짧은 길의 길이를 구하는 행렬의 거듭제곱을 하나씩 곱해 가는 대신 되풀이 제곱으로 계산한다고 설명한다. 더하기와 작은 쪽 고르기로 하는 곱이고, 이 항목의 (4)는 같은 발상을 관계의 합성에 쓴 것이다. 10번 (a)는 불 행렬의 곱을 쓰는 추이 폐포의 알고리즘으로 시간이 O(n^ω log n)인 것을 묻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$A$는 집합이고 $R$은 $A$ 위의 [[relation|관계]]이다. 거듭제곱과 길은 [[powers-of-a-relation|관계의 거듭제곱과 길]]의 것, $\operatorname{rc}(R) = R \cup i_A$는 [[reflexive-and-symmetric-closure|관계의 폐포]]의 것, $\operatorname{tc}(R)$은 [[transitive-closure|추이 폐포]]의 것이다. 정수 $k \ge 0$에서 $2^k$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 정수의 거듭제곱이다($2^0 = 1$).

아무 집합 $A$에서나 모든 정수 $m \ge 0$에 대하여 $\operatorname{rc}(R)^m = R^0 \cup R^1 \cup \dots \cup R^m$이다. 이것을 (0)이라 한다.

이제 $A$가 원소를 $n$개 갖고 $n \ge 1$이라 하자. 다음이 성립한다. $x, y \in A$이다.

1. (짧은 길) $(x, y) \in \operatorname{tc}(R)$이라 하자. $x \ne y$이면 $x$에서 $y$로 가는 길이 $1$ 이상 $n - 1$ 이하인 $R$의 길이 있고, $x = y$이면 길이 $1$ 이상 $n$ 이하인 $R$의 길이 있다.
2. (유한 번의 합집합) 다음 두 등식이 성립한다.
   $$
   \begin{aligned}
   &\operatorname{tc}(R) = R \cup R^2 \cup \dots \cup R^n, \\
   &i_A \cup \operatorname{tc}(R) \\
   &\quad = R^0 \cup R^1 \cup \dots \cup R^{n-1}
   \end{aligned}
   $$
   또 $m \ge n - 1$인 모든 정수 $m \ge 0$에서 $i_A \cup \operatorname{tc}(R) = \operatorname{rc}(R)^m$이다.
3. (더 줄일 수 없는 예) $A = \{1, \dots, n\}$이고 $R$이 $1 \le i \le n - 1$인 $i$마다의 $(i, i + 1)$과 $(n, 1)$로 이루어진 관계라 하자. $(1, 1)$은 $R^n$에 속하지만 $1 \le k \le n - 1$인 어떤 $k$에서도 $R^k$에 속하지 않는다. $n \ge 2$이면 $(1, n)$은 $R^{n-1}$에 속하지만 $0 \le k \le n - 2$인 어떤 $k$에서도 $R^k$에 속하지 않는다.
4. (되풀이 제곱) $T_0 = \operatorname{rc}(R)$이고 $k \ge 0$에서 $T_{k+1} = T_k \circ T_k$라 하자. 그러면 $T_k = \operatorname{rc}(R)^{2^k}$이고, $2^k \ge n - 1$이면 $T_k = i_A \cup \operatorname{tc}(R)$이고 $\operatorname{tc}(R) = R \circ T_k$이다.
:::

:::english
Let $A$ be a set and $R$ a relation on $A$. Powers and paths, $\operatorname{rc}(R) = R \cup i_A$ and $\operatorname{tc}(R)$ are as defined earlier. For an integer $k \ge 0$, $2^k$ is the usual power of integers ($2^0 = 1$).

For an arbitrary set $A$ we have $\operatorname{rc}(R)^m = R^0 \cup R^1 \cup \dots \cup R^m$ for every integer $m \ge 0$. We call this (0).

Now let $A$ have $n$ elements, where $n \ge 1$. The following hold. Here $x, y \in A$.

1. (Short paths) Let $(x, y) \in \operatorname{tc}(R)$. If $x \ne y$, there is a path of $R$ from $x$ to $y$ of length at least $1$ and at most $n - 1$; if $x = y$, there is one of length at least $1$ and at most $n$.
2. (Finite unions) The following two equations hold.
   $$
   \begin{aligned}
   &\operatorname{tc}(R) = R \cup R^2 \cup \dots \cup R^n, \\
   &i_A \cup \operatorname{tc}(R) \\
   &\quad = R^0 \cup R^1 \cup \dots \cup R^{n-1}
   \end{aligned}
   $$
   Moreover $i_A \cup \operatorname{tc}(R) = \operatorname{rc}(R)^m$ for every integer $m \ge 0$ with $m \ge n - 1$.
3. (An example where no fewer suffice) Let $A = \{1, \dots, n\}$ and let $R$ consist of the pairs $(i, i + 1)$ for $1 \le i \le n - 1$ and the pair $(n, 1)$. Then $(1, 1)$ belongs to $R^n$ but to no $R^k$ with $1 \le k \le n - 1$. If $n \ge 2$, then $(1, n)$ belongs to $R^{n-1}$ but to no $R^k$ with $0 \le k \le n - 2$.
4. (Repeated squaring) Let $T_0 = \operatorname{rc}(R)$ and $T_{k+1} = T_k \circ T_k$ for $k \ge 0$. Then $T_k = \operatorname{rc}(R)^{2^k}$, and if $2^k \ge n - 1$, then $T_k = i_A \cup \operatorname{tc}(R)$ and $\operatorname{tc}(R) = R \circ T_k$.
:::

## 직관

섬이 다섯 개뿐이라면 배를 백 번 갈아탈 까닭이 없습니다. 같은 섬을 두 번 지났다면 그 사이의 여정은 통째로 빼도 되기 때문입니다. 남김없이 줄이고 나면 지나는 섬이 모두 다르고, 섬이 $n$개이니 배를 타는 횟수는 많아야 $n - 1$번입니다. 출발한 섬으로 돌아오는 여행만은 처음과 끝이 같은 섬이므로 한 번을 더 허락해 $n$번입니다.

추이 폐포의 정의는 거듭제곱을 끝없이 모으라고 합니다. 유한집합에서는 $n$번째에서 멈추어도 된다는 것이 (2)입니다. 그러니 추이 폐포는 정해진 횟수의 계산으로 구할 수 있습니다.

(4)는 그 계산을 줄이는 방법입니다. 한 걸음 이하로 가는 표를 자기 자신과 합성하면 두 걸음 이하로 가는 표가 되고, 그것을 또 합성하면 네 걸음 이하, 여덟 걸음 이하가 됩니다. 섬이 $1000$개여도 합성을 $10$번 되풀이하면 $2^{10} = 1024$걸음 이하가 모두 담깁니다. 먼저 대각선을 더해 두는 것이 요령입니다. 그래야 "정확히 몇 걸음"이 아니라 "몇 걸음 이하"를 세게 됩니다.

## 증명

:::idea
길이가 가장 짧은 길을 잡는다. 같은 원소가 두 번 나오면 그 사이를 빼서 더 짧은 길을 만들 수 있으므로, 가장 짧은 길의 원소는 처음과 끝이 같은 경우를 빼면 서로 다르다. 서로 다른 원소는 많아야 $n$개이다.
:::

:::hint
길 $a_0, \dots, a_m$에서 $a_i = a_j$이고 $i < j$이면 $a_0, \dots, a_i, a_{j+1}, \dots, a_m$도 길입니다. 이 길의 길이는 얼마이고, 언제 $0$이 됩니까?
:::

:::hint
$x = y$이면 $a_0 = a_m$인 것은 어쩔 수 없습니다. $a_0$을 빼고 $a_1, \dots, a_m$만 보세요.
:::

:::proof
아래에서 '거듭제곱의 (k)'는 [[powers-of-a-relation|관계의 거듭제곱과 길]]의 (k)이다.

**(0)** $m$에 관한 [[mathematical-induction|귀납법]]을 $m = 0$에서 시작한다. $m = 0$이면 양쪽이 $i_A$이다. $m$에서 성립한다고 하고 $U = R^0 \cup \dots \cup R^m = \operatorname{rc}(R)^m$이라 하자. [[composition-of-relations|관계의 합성]]의 (5)와 (2)에 의해
$$
\begin{aligned}
\operatorname{rc}(R)^{m+1} &= (R \cup i_A) \circ U \\
&= (R \circ U) \cup U
\end{aligned}
$$
이다. $(x, y) \in R \circ U$인 것은 $0 \le k \le m$인 어떤 $k$에서 $x R^k z$이고 $z R y$인 $z$가 있는 것, 곧 $0 \le k \le m$인 어떤 $k$에서 $(x, y) \in R \circ R^k = R^{k+1}$인 것이다. 그러므로 $R \circ U = R^1 \cup \dots \cup R^{m+1}$이고, $U$와 합치면 $R^0 \cup \dots \cup R^{m+1}$이다.

**(1)** $(x, y) \in \operatorname{tc}(R)$이므로 [[transitive-closure|추이 폐포]]의 (2)에 의해 $x$에서 $y$로 가는 길의 길이가 되는 정수 $m \ge 1$이 있다. [[well-ordering-principle|정렬 원리]]의 2번에 의해 그런 $m$ 가운데 가장 작은 것이 있다. 그것을 $m$이라 하고 길이 $m$인 길 $a_0, \dots, a_m$을 하나 잡는다.

$0 \le i < j \le m$이고 $a_i = a_j$이면 $i = 0$이고 $j = m$임을 보인다. 아니라고 하자. $a_0, \dots, a_i$와 $a_j, \dots, a_m$은 각각 길이 $i$와 $m - j$인 길이므로 거듭제곱의 (1)에 의해 $x R^i a_i$이고 $a_j R^{m-j} y$이다. $a_i = a_j$이므로 거듭제곱의 (2)에 의해 $x R^{m'} y$이다. 여기서 $m' = i + (m - j) = m - (j - i)$이다. $j > i$이므로 $m' < m$이다. 한편 $i = 0$이고 $j = m$인 것은 아니므로 $i \ge 1$이거나 $m - j \ge 1$이고($0$보다 큰 정수는 $1$ 이상이다. [[prime-number|소수]] 항목의 (Z1)), 따라서 $m' \ge 1$이다. 거듭제곱의 (1)에 의해 길이 $m'$인 길이 있어 $m$이 가장 작다는 것에 어긋난다.

$x \ne y$이면 $a_0 \ne a_m$이므로 방금 보인 것에 의해 $a_0, \dots, a_m$은 모두 다르다. $i$를 $a_{i-1}$로 보내는 함수 $\{1, \dots, m+1\} \to A$가 단사이므로 [[pigeonhole-principle|비둘기집 원리]]의 2번에 의해 $m + 1 \le n$, 곧 $m \le n - 1$이다.

$x = y$이면 $1 \le i < j \le m$인 $i$, $j$에서 $i \ne 0$이므로 $a_i \ne a_j$이다. 곧 $a_1, \dots, a_m$은 모두 다르고, $i$를 $a_i$로 보내는 함수 $\{1, \dots, m\} \to A$가 단사이므로 같은 원리에 의해 $m \le n$이다.

**(2)** 첫째 등식에서 오른쪽은 $\operatorname{tc}(R)$의 정의에 의해 왼쪽에 포함된다. 왼쪽이 오른쪽에 포함되는 것은 (1)과 거듭제곱의 (1)에서 나온다.

둘째 등식을 본다. 추이 폐포의 (4)에 의해 왼쪽은 모든 $R^k$($k \ge 0$)를 합친 것이므로 오른쪽을 포함한다. 거꾸로 $(x, y)$가 왼쪽에 속한다고 하자. $x = y$이면 $(x, y) \in i_A = R^0$이고, $0 \le n - 1$이므로 $R^0$은 오른쪽에 들어 있다. $x \ne y$이면 $(x, y) \in \operatorname{tc}(R)$이고 (1)에 의해 $1 \le k \le n - 1$인 어떤 $k$에서 $x R^k y$이다.

$m \ge n - 1$이면 (0)에 의해 $\operatorname{rc}(R)^m = R^0 \cup \dots \cup R^m$이다. 이것은 $R^0 \cup \dots \cup R^{n-1} = i_A \cup \operatorname{tc}(R)$을 포함하고, 모든 $R^k$를 합친 $i_A \cup \operatorname{tc}(R)$에 포함된다. 따라서 둘은 같다.

**(3)** 이 $R$에서는 $i \le n - 1$이면 $i R y$인 $y$는 $i + 1$뿐이고, $n R y$인 $y$는 $1$뿐이다. $0 \le k \le n - 1$인 모든 $k$에서 "$1 R^k y$인 것은 정확히 $y = k + 1$일 때"임을 $k$에 관한 귀납법으로 보인다. $k = 0$이면 $y = 1$이다. $k$에서 성립하고 $k + 1 \le n - 1$이라 하자. $R^{k+1} = R \circ R^k$이므로 $1 R^{k+1} y$인 것은 $(k + 1) R y$인 것이고, $k + 1 \le n - 1$이므로 이것은 $y = k + 2$와 같다.

그러므로 $1 \le k \le n - 1$이면 $1 R^k y$인 $y$는 $k + 1 \ge 2$뿐이어서 $(1, 1) \notin R^k$이다. $k = n - 1$에서는 $1 R^{n-1} n$이고 $n R 1$이므로 $(1, 1) \in R \circ R^{n-1} = R^n$이다. $n \ge 2$이고 $0 \le k \le n - 2$이면 $1 R^k y$인 $y$는 $k + 1 \le n - 1$뿐이므로 $(1, n) \notin R^k$이다.

**(4)** [[recursion-theorem|재귀 정리]]에 의해 모든 $k \ge 0$에서 $T_k$가 정해진다. $T_0 = \operatorname{rc}(R)^1$이고 $2^0 = 1$이다. $T_k = \operatorname{rc}(R)^{2^k}$이면 거듭제곱의 (2)와 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (i)에 의해
$$
\begin{aligned}
T_{k+1} &= \operatorname{rc}(R)^{2^k} \circ \operatorname{rc}(R)^{2^k} \\
&= \operatorname{rc}(R)^{2^k + 2^k} = \operatorname{rc}(R)^{2^{k+1}}
\end{aligned}
$$
이다. $2^k \ge n - 1$이면 (2)의 마지막 문장에 의해 $T_k = i_A \cup \operatorname{tc}(R)$이고, 추이 폐포의 (6)에 의해 $\operatorname{tc}(R) = R \circ T_k$이다.
:::

## 예시와 반례

:::example[거듭제곱을 모아 구하기]
$A = \{1, 2, 3, 4\}$, $R = \{(1, 2), (2, 3), (3, 1), (3, 4)\}$라 합시다. $n = 4$이므로 $R^4$까지 모으면 됩니다.

- $R^2 = \{(1, 3), (2, 1), (2, 4), (3, 2)\}$
- $R^3 = \{(1, 1), (1, 4), (2, 2), (3, 3)\}$
- $R^4 = \{(1, 2), (2, 3), (3, 1), (3, 4)\}$

$R^4$는 $R$과 같아 새로 더해지는 쌍이 없습니다. 합치면 $\operatorname{tc}(R)$은 $12$쌍이고, $1, 2, 3$ 각각에서 $1, 2, 3, 4$ 모두로 가는 쌍입니다. $4$에서는 나갈 수 없습니다.
:::

:::example[되풀이 제곱으로 구하기]
같은 $R$에서 $n - 1 = 3$이므로 $2^2 = 4 \ge 3$인 $T_2$까지 구하면 됩니다.

- $T_0 = R \cup i_A$: $1$에서 $\{1, 2\}$, $2$에서 $\{2, 3\}$, $3$에서 $\{1, 3, 4\}$, $4$에서 $\{4\}$로 갑니다.
- $T_1 = T_0 \circ T_0$: $1$은 $1$과 $2$가 가는 곳을 합친 $\{1, 2, 3\}$으로, $2$는 $2$와 $3$이 가는 곳을 합친 $\{1, 2, 3, 4\}$로, $3$은 $1$, $3$, $4$가 가는 곳을 합친 $\{1, 2, 3, 4\}$로, $4$는 $\{4\}$로 갑니다.
- $T_2 = T_1 \circ T_1$: $1, 2, 3$은 모두 $\{1, 2, 3, 4\}$로, $4$는 $\{4\}$로 갑니다.

$\operatorname{tc}(R) = R \circ T_2$를 구합니다. $1, 2, 3$은 $T_2$로 $1, 2, 3, 4$에 모두 가고, 거기서 $R$로 $2$, $3$, $1$과 $4$에 가므로 네 원소 모두에 닿습니다. $4$는 $T_2$로 $4$에만 가고 거기서 나갈 수 없습니다. 앞의 예와 같은 $12$쌍입니다.
:::

:::counterexample[합치지 않고 한 거듭제곱만 본 경우]
$R^n$ 하나만 구해서는 추이 폐포를 얻지 못할 수 있습니다. $\{1, 2, 3\}$ 위의 $R = \{(1, 2), (2, 3)\}$에서 $R^3 = \emptyset$이지만 $\operatorname{tc}(R) = \{(1, 2), (2, 3), (1, 3)\}$입니다. 정확히 세 걸음에 가는 쌍이 없을 뿐입니다. 대각선을 먼저 더한 $\operatorname{rc}(R)$의 거듭제곱에서는 이런 일이 없습니다.
:::

:::counterexample[무한집합에서 거듭제곱이 끝나지 않는 예]
$\mathbb{Z}$ 위에서 $x R y$를 $y = x + 1$로 정하면, 어떤 자연수 $N$에서도 $R \cup R^2 \cup \dots \cup R^N$은 $\operatorname{tc}(R)$이 아닙니다. $0$에서 $N + 1$로 가려면 정확히 $N + 1$걸음이 필요하기 때문입니다. 한 걸음에 $1$씩 커지므로 $0 R^k y$이면 $y = k$입니다.
:::

## 확인 질문

:::check[원소가 $n = 1$개인 집합 위의 관계 $R$에서 (2)는 무엇을 말하는가?]
$\operatorname{tc}(R) = R$입니다. $A = \{a\}$ 위의 관계는 $\emptyset$과 $\{(a, a)\}$ 둘뿐이고 둘 다 추이적이므로 맞습니다. 둘째 등식은 $i_A \cup \operatorname{tc}(R) = R^0 = i_A$입니다.
:::

:::check[원소가 $50$개인 집합 위의 관계 $R$의 추이 폐포를 (4)의 방법으로 구하려면 합성을 몇 번 하면 충분한가?]
$2^5 = 32 < 49 \le 64 = 2^6$이므로 $T_6$을 구하면 됩니다. $T_0$에서 $T_6$까지 합성을 $6$번 하고, 끝으로 $R \circ T_6$을 한 번 더 하므로 $7$번이면 충분합니다.
:::
