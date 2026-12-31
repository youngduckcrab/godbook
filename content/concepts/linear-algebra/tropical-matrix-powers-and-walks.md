---
title: 열대 거듭제곱과 걸음의 무게
title_en: Tropical Matrix Powers and Weights of Walks
aliases: [걸음의 무게, 유향그래프의 순환, weight of a walk, elementary circuit, min-plus matrix powers]
kind: theorem
field: linear-algebra
msc: ["15A80", "05C20", "05C50"]
level: undergrad
summary: 열대 행렬의 k 제곱의 성분은 화살표를 k 개 지나는 걸음의 무게 가운데 가장 작은 것이다. 같은 점을 두 번 지나는 걸음에서는 순환을 하나 떼어 낼 수 있고, 닫힌 걸음은 순환들로 나뉜다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-set, finite-sum-of-reals, pigeonhole-principle, mathematical-induction, strong-induction, well-ordering-principle, codes-of-graphs-and-reachability, tropical-semiring, tropical-matrix]
proof: full
sources:
  - ref: akian-bapat-gaubert-min-plus
    loc: "2.1절 Min-plus spectral theorem, Theorem 2.1 과 식 (3) 사이의 문단, p.5"
    checked: original
    note: "출처는 경로의 무게와 길이를 이 항목과 같이 정하고, 모든 회로는 길이가 많아야 n 인 기본 회로들로 나뉜다고 증명 없이 적는다. (3)과 (4)가 그것을 증명과 함께 적은 것이다. 출처의 path, circuit, elementary circuit 이 이 항목의 걸음, 길이가 1 이상인 닫힌 걸음, 순환이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $A$는 $n \times n$ [[tropical-matrix|열대 행렬]]이다. $\mathsf{D}(A)$와 거듭제곱 $A^{\odot k}$도 그 항목의 것이고, 걸음은 [[codes-of-graphs-and-reachability|유향그래프의 걸음]]이다. 걸음의 길이는 지나는 화살표의 개수이다.

**걸음의 무게.** $w : \{0, \dots, k\} \to \{1, \dots, n\}$이 $\mathsf{D}(A)$의 길이 $k$인 걸음일 때 실수
$$
|w|_A = \sum_{h=1}^{k} a_{w(h-1)\,w(h)}
$$
를 $w$의 **무게**(weight)라 한다. 길이 $0$인 걸음의 무게는 $0$이다. $w(0) = w(k)$인 걸음을 **닫힌 걸음**이라 한다.

**순환.** 길이 $k \ge 1$인 닫힌 걸음 $c$로서 $c(0), \dots, c(k-1)$이 서로 다른 것을 **순환**(cycle)이라 한다. 고리는 길이 $1$인 순환이다. 순환의 길이는 $n$ 이하이고, 순환은 유한 개이다.

$i, j \in \{1, \dots, n\}$이고 $k \ge 0$은 정수이다.

1. (거듭제곱과 걸음) $i$에서 $j$로 가는 길이 $k$인 걸음이 있으면 $(A^{\odot k})_{ij}$는 그런 걸음의 무게 가운데 가장 작은 것이고, 없으면 $(A^{\odot k})_{ij} = \infty$이다.
2. (잇기) $i$에서 $j$로 가는 걸음 $w$와 $j$에서 $l$로 가는 걸음 $w'$을 이은 걸음의 무게는 $|w|_A + |w'|_A$이다.
3. (순환 떼어 내기) $w$가 $i$에서 $j$로 가는 길이 $k$인 걸음이고 단사가 아니라 하자. $k \ge n$이면 늘 그렇다. 그러면 $w(s), w(s+1), \dots, w(t)$가 순환이 되는 $0 \le s < t \le k$가 있다. 이 순환을 $c$라 하면, $w$에서 이 부분을 뺀 $w(0), \dots, w(s), w(t+1), \dots, w(k)$는 $i$에서 $j$로 가는 길이 $k - (t - s)$인 걸음 $w'$이고 $|w|_A = |w'|_A + |c|_A$이다.
4. (닫힌 걸음의 분해) $w$가 길이 $k \ge 1$인 닫힌 걸음이면, 길이의 합이 $k$이고 무게의 합이 $|w|_A$인 순환 $c_1, \dots, c_r$ ($r \ge 1$)이 있다.
5. (짧은 걸음으로 바꾸기) 모든 순환의 무게가 $0$ 이상이라 하자. $w$가 $i$에서 $j$로 가는 걸음이면 $i$에서 $j$로 가는 길이 $n - 1$ 이하인 걸음 $w'$으로서 $|w'|_A \le |w|_A$인 것이 있다.
:::

:::english
Let $A$ be an $n \times n$ tropical matrix. The **weight** of a walk $w$ of length $k$ in $\mathsf{D}(A)$ is $|w|_A = \sum_{h=1}^k a_{w(h-1)w(h)}$, which is $0$ when $k = 0$. A walk is closed if $w(0) = w(k)$, and a **cycle** is a closed walk $c$ of length $k \ge 1$ with $c(0), \dots, c(k-1)$ distinct; loops are cycles of length $1$. Cycles have length at most $n$, and there are finitely many of them. Let $i, j \in \{1, \dots, n\}$ and let $k \ge 0$ be an integer. (1) If there is a walk of length $k$ from $i$ to $j$, then $(A^{\odot k})_{ij}$ is the least weight of such a walk; otherwise $(A^{\odot k})_{ij} = \infty$. (2) The weight of a concatenation is the sum of the weights. (3) Let $w$ be a walk of length $k$ from $i$ to $j$ that is not injective, which is always so if $k \ge n$. Then there are $0 \le s < t \le k$ such that $w(s), \dots, w(t)$ is a cycle $c$, and removing this part leaves a walk $w'$ from $i$ to $j$ of length $k - (t - s)$ with $|w|_A = |w'|_A + |c|_A$. (4) For every closed walk $w$ of length $k \ge 1$ there are cycles $c_1, \dots, c_r$ ($r \ge 1$) whose lengths add up to $k$ and whose weights add up to $|w|_A$. (5) If all cycles have weight $\ge 0$, then for every walk $w$ from $i$ to $j$ there is a walk $w'$ from $i$ to $j$ of length at most $n - 1$ with $|w'|_A \le |w|_A$.
:::

## 직관

$A \odot A$의 성분이 두 걸음의 비용 가운데 가장 싼 것이었듯이, $k$번 곱하면 $k$걸음의 비용 가운데 가장 싼 것이 나옵니다. (1)이 그 말입니다. 열대 행렬의 거듭제곱에 관한 물음은 이제 유향그래프 위를 걷는 문제가 됩니다.

걸음은 얼마든지 길 수 있지만 꼭짓점은 $n$개뿐입니다. $n$걸음을 걸으면 꼭짓점을 $n + 1$번 밟으므로 어느 하나를 두 번 밟고, 그 사이가 한 바퀴입니다. (3)은 처음 되풀이된 곳을 찾아 그 한 바퀴를 잘라 냅니다. 등산길에서 제자리로 돌아온 구간을 빼고 다시 이어 붙이는 것과 같습니다. 출발점과 도착점은 그대로이고, 비용은 빠진 구간의 비용만큼 줄거나 늡니다.

한 바퀴의 비용이 음수가 아니면 잘라 내어 손해 볼 일이 없습니다. 그래서 (5)에서 짧은 걸음만 보면 되고, 음수인 순환이 있으면 이 논법은 통하지 않습니다.

## 증명

:::idea
(1)은 마지막 화살표를 떼어 귀납한다. (3)은 걸음의 앞부분이 처음으로 단사가 아니게 되는 자리 $t$를 잡는다. (4)와 (5)는 (3)을 되풀이한 것이다.
:::

:::hint
$w(0), \dots, w(t)$가 단사가 아니게 되는 가장 작은 $t$를 잡으면 $w(s) = w(t)$인 $s < t$는 하나뿐입니다.
:::

:::proof
순환 $c$에서 $c(0), \dots, c(k-1)$은 $\{1, \dots, n\}$의 서로 다른 원소이므로 [[pigeonhole-principle|비둘기집 원리]]의 (1)에 의해 $k \le n$이다. 길이가 $n$ 이하인 걸음은 유한집합에서 유한집합으로의 함수이므로 유한 개이고, 따라서 순환도 유한 개이다.

**(1)** $k$에 대한 귀납법을 쓴다. $k = 0$이면 $(E_n)_{ij}$는 $i = j$일 때 $0$, 아닐 때 $\infty$이다. 길이 $0$인 걸음은 꼭짓점 하나이고 그 무게는 $0$이므로 성립한다. $k$에서 성립한다고 하자.
$$
(A^{\odot (k+1)})_{ij} = \min_{1 \le m \le n} \bigl((A^{\odot k})_{im} + a_{mj}\bigr)
$$
이다. $i$에서 $j$로 가는 길이 $k + 1$인 걸음 $w$는, $m = w(k)$라 할 때 $i$에서 $m$으로 가는 길이 $k$인 걸음과 화살표 $(m, j)$로 이루어지고, 거꾸로 그런 둘을 이으면 길이 $k + 1$인 걸음이다. 무게는 둘의 무게의 합이다([[finite-sum-of-reals|실수의 유한 합]]의 (3)). 귀납 가정에 의해 $(A^{\odot k})_{im} + a_{mj}$는 $w(k) = m$인 걸음이 있으면 그 무게 가운데 가장 작은 것이고, 없으면 $\infty$이다. $m$에 대한 최솟값을 잡으면 $k + 1$에서 성립한다.

**(2)** 이은 걸음의 처음 화살표들의 합과 나머지 화살표들의 합으로 나눈 것이다.

**(3)** $k \ge n$이면 $\{0, \dots, k\}$의 원소는 $k + 1 > n$개이므로 비둘기집 원리의 (2)에 의해 $w$는 단사가 아니다.

$w$가 단사가 아니라 하자. $w(0), \dots, w(t)$ 가운데 같은 것이 있는 가장 작은 $t$를 잡는다([[well-ordering-principle|정렬 원리]]). $t \ge 1$이고, $w(0), \dots, w(t-1)$은 서로 다르므로 $w(s) = w(t)$인 $s < t$가 있고 하나뿐이다. $w(s), \dots, w(t-1)$은 서로 다르고 $w(t) = w(s)$이므로 $w(s), \dots, w(t)$는 길이 $t - s \ge 1$인 순환 $c$이다. $w(s) = w(t)$이므로 $w$의 앞부분 $w(0), \dots, w(s)$와 뒷부분 $w(t), \dots, w(k)$를 이을 수 있고, 이은 것이 $w'$이다. $w$는 앞부분, $c$, 뒷부분을 이은 것이므로 (2)에 의해 $|w|_A = |w'|_A + |c|_A$이다.

**(4)** $k$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $k \ge 1$이고 $w(0) = w(k)$이므로 $w$는 단사가 아니다. (3)의 $c$와 $w'$을 잡으면 $w'$은 $w(0)$에서 $w(k) = w(0)$으로 가는 닫힌 걸음이고 길이 $k'$은 $k$보다 작으며, $k'$에 $c$의 길이를 더하면 $k$이다. $k' = 0$이면 $|w'|_A = 0$이므로 $c$ 하나로 된다. $k' \ge 1$이면 귀납 가정으로 $w'$을 나눈 순환들에 $c$를 더한다.

**(5)** $w$의 길이 $k$에 대한 강한 귀납법을 쓴다. $k \le n - 1$이면 $w' = w$로 둔다. $k \ge n$이면 (3)의 $c$와 $w'$에 대하여 $|c|_A \ge 0$이므로 $|w'|_A \le |w|_A$이고, $w'$의 길이는 $k$보다 작으므로 귀납 가정을 $w'$에 쓴다.
:::

## 예시와 반례

:::example[세 꼭짓점 위의 걸음]
$$
A = \begin{pmatrix} \infty & 4 & 1 \\ 1 & \infty & \infty \\ \infty & 2 & \infty \end{pmatrix}
$$
의 화살표는 $1 \to 2$, $1 \to 3$, $2 \to 1$, $3 \to 2$이고 무게는 차례로 $4, 1, 1, 2$입니다. $1$에서 $2$로 가는 길이 $2$인 걸음은 $1, 3, 2$ 하나이므로 $(A^{\odot 2})_{12} = 1 + 2 = 3$입니다. 순환은 $1, 2, 1$과 $1, 3, 2, 1$ 그리고 시작점을 바꾼 것들이고, 무게는 $5$와 $4$입니다.

걸음 $1, 2, 1, 3, 2$는 길이가 $4$이고 무게가 $4 + 1 + 1 + 2 = 8$입니다. 처음 되풀이되는 자리는 셋째 꼭짓점 $1$이므로 순환 $1, 2, 1$을 떼어 냅니다. 남는 걸음 $1, 3, 2$의 무게는 $3 = 8 - 5$입니다.
:::

:::counterexample[무게가 음수인 순환이 있을 때 (5)의 결론이 깨지는 예]
$n = 1$이고 $A = (-1)$이면 고리의 무게가 $-1$입니다. $1$에서 $1$로 가는 길이 $k$인 걸음의 무게는 $-k$입니다. 길이 $n - 1 = 0$인 걸음의 무게는 $0$이므로 길이 $1$인 걸음의 무게 $-1$ 이하가 되지 못합니다.
:::

## 확인 질문

:::check[$\mathsf{D}(A)$에 순환이 하나도 없으면 $A^{\odot n}$은 어떤 행렬인가?]
모든 성분이 $\infty$입니다. 길이 $n$인 걸음이 있다면 (3)에 의해 순환을 품어야 하므로, 길이 $n$인 걸음은 없습니다. 이제 (1)을 씁니다.
:::

:::check[(4)의 순환들은 $w$에서 하나로 정해지는가?]
(4)는 그렇게 말하지 않고, 실제로 그렇지 않은 예가 있습니다. 화살표가 $1 \to 2$, $2 \to 1$, $1 \to 3$, $3 \to 2$, $2 \to 3$, $3 \to 1$인 유향그래프에서 닫힌 걸음 $1, 2, 3, 1, 3, 2, 1$은 두 순환 $1, 2, 3, 1$과 $1, 3, 2, 1$로 나뉘고, 같은 화살표들을 $1, 2, 1$과 $2, 3, 2$와 $1, 3, 1$로 나눌 수도 있습니다.
:::
