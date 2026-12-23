---
title: 통근 시간의 예
title_en: Examples of Commute Times
aliases: [도달 시간의 예, 경로 그래프의 도달 시간, 정육면체 위의 걷기, 별 그래프의 도달 시간, examples of commute times, hitting times on the cube]
kind: proposition
field: probability
msc: ["60J10", "05C81", "94C05"]
level: undergrad
summary: 한 줄로 이어진 그래프, 둘러선 그래프, 완전그래프, 정육면체, 별 모양 그래프에서 두 점 사이의 평균 첫 도달 시간을 유효저항으로 구한다. 앞의 네 경우에는 대칭 때문에 한쪽으로 가는 시간이 통근 시간의 절반이고, 별 모양 그래프에서는 가는 시간과 오는 시간이 크게 다르다.
requires: [weighted-network, examples-of-networks, effective-conductance, effective-resistance-examples, series-and-parallel-laws, commute-time-identity, hitting-times-from-effective-resistances, mean-first-passage-and-recurrence-times, examples-of-mean-passage-times, graph, degree-and-handshake-lemma, function, injective-surjective-bijective, real-number-arithmetic]
proof: full
sources:
  - ref: markowsky-palacios-adding-or-removing-an-edge
    loc: "3 Networks which are nearly symmetric, Theorem 4 뒤의 예 (p.7)"
    checked: original
    note: "출처는 정칙이고 변이 대칭으로 옮겨지는 그래프에서 이웃한 두 점 사이의 도달 시간이 |V| − 1 이라는 것을 인용하고, 순환 그래프와 완전그래프에서 n − 1, 정육면체에서 7 을 적는다. (2)에서 k = 1 인 경우, (3), (4)의 첫 값이 이것이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.5 Mean First Passage Time for Ergodic Chains, Exercise 9 (p.467), Exercise 14 (p.468)"
    checked: original
    note: "Exercise 9(c)는 원 위의 걸음에서 n = 5, p = .5 일 때 평균 첫 도달 시간이 d(n − d) 임을 확인하게 한다. (2)가 모든 n ≥ 3 에서 이것이다. Exercise 14 는 가역 연쇄이면 두 방향의 평균 첫 도달 시간이 반드시 같은지를 묻고 오즈의 날씨 행렬로 해 보라고 한다. '유효저항이 같은데 도달 시간이 다른 두 방향' 이 별 모양 그래프에서 같은 물음에 답한다."
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.1.5, Exercise 1.1.7 (p.8); 2.3.2, Exercise 2.3.4 (p.95)"
    checked: original
    note: "한 줄 위의 공정한 걷기가 x 에서 출발해 0 이나 N 에 처음 닿기까지의 평균 걸음 수를 Exercise 1.1.7 은 이차식으로 구하게 하고, Exercise 2.3.4 는 그 값이 x(N − x) 라고 적는다. 둘러선 n 개의 점에서 j 까지 걷는 것은 j 에서 끊어 편 길이 n 인 줄에서 양 끝 가운데 하나에 닿을 때까지 걷는 것과 같으므로, (2)의 k(n − k) 와 같은 값이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, $c_V$, 점의 이름 바꾸기는 [[weighted-network|회로망과 전도도]]의 것이고, 그래프의 단위 전도도 회로망은 [[examples-of-networks|회로망의 예]]의 (1)의 것이다. $\mu_{a,b}$는 그 전이행렬의 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간]]이고, 통근 시간 $\mu_{a,b} + \mu_{b,a}$는 [[commute-time-identity|통근 시간 등식]]의 것이다. 아래에서는 변을 말한 그래프의 단위 전도도 회로망을 생각한다. $n$은 자연수이다.

1. (한 줄) $V = \{1, \dots, n + 1\}$이고 변이 $\{i, i + 1\}$($1 \le i \le n$)이면
   $$
   \mu_{1,n+1} = \mu_{n+1,1} = n^2
   $$
   이고 양 끝 사이의 통근 시간은 $2n^2$이다. $1 \le i \le n$이면 $\mu_{i,i+1} = 2i - 1$이다.
2. (둘러선 점들) $n \ge 3$이고 $V = \{1, \dots, n\}$이며 변이 $\{i, i + 1\}$($1 \le i < n$)과 $\{n, 1\}$이라 하자. $1 \le i < j \le n$이고 $k = j - i$이면 $\mu_{i,j} = \mu_{j,i} = k(n - k)$이다.
3. (완전그래프) $n \ge 2$이고 $V = \{1, \dots, n\}$이며 서로 다른 모든 $i, j$에서 $\{i, j\}$가 변이면, 서로 다른 모든 $i, j$에서 $\mu_{i,j} = n - 1$이다.
4. (정육면체) $\{1, 2, 3\}$에서 $\{0, 1\}$로의 함수 전체의 집합을 $Q$라 하고, $V = \{1, \dots, 8\}$이며 $\eta : V \to Q$가 전단사라 하자. $\eta(i)$와 $\eta(j)$의 값이 다른 자리가 정확히 하나일 때 $\{i, j\}$를 변으로 한다. $\eta(a)$와 $\eta(b)$의 값이 다른 자리가 $1$개, $2$개, $3$개이면 $\mu_{a,b}$는 차례로 $7$, $9$, $10$이다.
5. (별 모양) $V = \{1, \dots, n + 1\}$이고 변이 $\{i, n + 1\}$($1 \le i \le n$)이라 하자. $1 \le i \le n$이면
   $$
   \begin{gathered}
   \mu_{i,n+1} = 1, \\
   \mu_{n+1,i} = 2n - 1
   \end{gathered}
   $$
   이다. $1 \le i, j \le n$이고 $i \ne j$이면 $\mu_{i,j} = 2n$이다.
:::

:::english
Networks, $c_V$ and renaming of points are as in the entry on networks and conductances, and the unit conductance network of a graph is as in (1) of the entry on examples of networks. The numbers $\mu_{a,b}$ are the mean first passage times of its transition matrix, and the commute time $\mu_{a,b} + \mu_{b,a}$ is as in the entry on the commute time identity. Below we consider the unit conductance network of the graph whose edges are listed. Let $n$ be a natural number.

1. (A row of points) If $V = \{1, \dots, n + 1\}$ and the edges are $\{i, i + 1\}$ ($1 \le i \le n$), then
   $$
   \mu_{1,n+1} = \mu_{n+1,1} = n^2
   $$
   and the commute time between the two ends is $2n^2$. For $1 \le i \le n$ we have $\mu_{i,i+1} = 2i - 1$.
2. (Points around a cycle) Let $n \ge 3$, $V = \{1, \dots, n\}$, and let the edges be $\{i, i + 1\}$ ($1 \le i < n$) and $\{n, 1\}$. If $1 \le i < j \le n$ and $k = j - i$, then $\mu_{i,j} = \mu_{j,i} = k(n - k)$.
3. (Complete graphs) If $n \ge 2$, $V = \{1, \dots, n\}$ and $\{i, j\}$ is an edge for all distinct $i, j$, then $\mu_{i,j} = n - 1$ for all distinct $i, j$.
4. (The cube) Let $Q$ be the set of all functions from $\{1, 2, 3\}$ to $\{0, 1\}$, let $V = \{1, \dots, 8\}$ and let $\eta : V \to Q$ be a bijection. Let $\{i, j\}$ be an edge when $\eta(i)$ and $\eta(j)$ differ in exactly one place. If $\eta(a)$ and $\eta(b)$ differ in $1$, $2$ or $3$ places, then $\mu_{a,b}$ is $7$, $9$ or $10$ respectively.
5. (Stars) Let $V = \{1, \dots, n + 1\}$ and let the edges be $\{i, n + 1\}$ ($1 \le i \le n$). For $1 \le i \le n$
   $$
   \begin{gathered}
   \mu_{i,n+1} = 1, \\
   \mu_{n+1,i} = 2n - 1.
   \end{gathered}
   $$
   If $1 \le i, j \le n$ and $i \ne j$, then $\mu_{i,j} = 2n$.
:::

## 직관

한 줄로 이어진 점들에서 끝까지 가는 시간이 줄의 길이의 제곱으로 늘어나는 것은, 유효저항이 길이만큼 늘고 회로망의 전체 전도도도 길이만큼 늘기 때문입니다. 둘을 곱하면 제곱입니다. 완전그래프에서는 전체 전도도가 점의 개수의 제곱쯤으로 크지만 두 점 사이의 유효저항이 $\frac{2}{n}$로 작아서 통근 시간은 $2(n - 1)$에 머뭅니다.

정육면체에서 이웃까지 평균 $7$걸음인데 가장 먼 점까지도 $10$걸음이면 됩니다. 도달 시간의 비는 유효저항의 비와 같은데, 멀리 갈수록 나란한 길이 많아져서 유효저항이 $\frac{7}{12}$에서 $\frac{10}{12}$로밖에 늘지 않기 때문입니다.

별 모양 그래프에서는 두 방향이 크게 다릅니다. 잎에서는 갈 곳이 중심뿐이지만, 중심에서는 $n$개의 잎 가운데 정해진 하나를 고를 때까지 다른 잎을 다녀오기를 되풀이합니다.

## 증명

:::idea
전도도의 합 $c_V$와 유효저항을 곱하면 통근 시간이다. 두 점을 맞바꾸는 대칭이 있으면 한쪽은 그 절반이다. 별 모양 그래프의 중심과 잎 사이에서는 건너갈 길이 하나뿐일 때의 식을 쓴다.
:::

:::hint
(2)에서는 $i$와 $j$를 맞바꾸고 이웃 관계를 지키는 전단사를, 둘러선 점들을 뒤집는 것으로 만듭니다.
:::

:::proof
[[hitting-times-from-effective-resistances|유효저항으로 적는 첫 도달 시간]]의 (5)를 "대칭"이라 부른다. 곧 이웃 관계를 지키는 전단사 $\sigma : V \to V$가 $a$와 $b$를 맞바꾸면 $\mu_{a,b} = \mu_{b,a} = \frac{1}{2} c_V \operatorname{Reff}(a, b)$이다. 회로망의 예의 (1)에 의해 $c_V$는 변의 개수의 두 배이다. 유효저항의 값은 [[effective-resistance-examples|유효저항의 계산 예]]에서 가져오고, 점의 이름이 다른 것은 [[effective-conductance|유효 전도도와 유효저항]]의 (7)로 옮긴다.

**(1)의 증명.** $c_V = 2n$이고, 유효저항의 계산 예의 (1)에 의해 $\operatorname{Reff}(1, n + 1) = n$이다. $\sigma(x) = n + 2 - x$는 이웃 관계를 지키고 $1$과 $n + 1$을 맞바꾼다. 대칭에 의해 $\mu_{1,n+1} = \mu_{n+1,1} = \frac{1}{2} \cdot 2n \cdot n = n^2$이다. $1 \le i \le n$이면 $V_1 = \{1, \dots, i\}$를 떠나는 변은 $\{i, i + 1\}$뿐이고 두 끝이 모두 $V_1$에 드는 변은 $i - 1$개이므로, 유효저항으로 적는 첫 도달 시간의 (3)에 의해 $\mu_{i,i+1} = 2(i - 1) + 1$이다.

**(2)의 증명.** $c_V = 2n$이고, 유효저항의 계산 예의 (2)에 의해 $\operatorname{Reff}(i, j) = \frac{k(n - k)}{n}$이다. 이웃인 것은 정확히 차를 $n$으로 나눈 나머지가 $1$이거나 $n - 1$일 때이다. $x \in V$에 대하여 $i + j - x$와의 차가 $n$의 배수인 $V$의 원소는 하나뿐이고, 이것을 $\sigma(x)$라 하자. $\sigma(\sigma(x)) = x$이므로 $\sigma$는 전단사이고, $\sigma(x) - \sigma(y)$와 $y - x$의 차는 $n$의 배수이므로 이웃 관계를 지킨다. $\sigma(i) = j$, $\sigma(j) = i$이므로 대칭에 의해 $\mu_{i,j} = \mu_{j,i} = k(n - k)$이다.

**(3)의 증명.** 모든 점의 차수가 $n - 1$이므로 $c_V = n(n - 1)$이고, 유효저항의 계산 예의 (3)에 의해 $\operatorname{Reff}(i, j) = \frac{2}{n}$이다. $i$와 $j$를 맞바꾸고 나머지를 그대로 두는 전단사에 대칭을 쓰면 $\mu_{i,j} = n - 1$이다.

**(4)의 증명.** 모든 점의 차수가 $3$이므로 $c_V = 24$이고, 유효저항의 계산 예의 (4)에 의해 $\operatorname{Reff}(a, b)$는 차례로 $\frac{7}{12}$, $\frac{3}{4}$, $\frac{5}{6}$이다. $\eta(a)$와 $\eta(b)$의 값이 다른 자리마다 $0$과 $1$을 맞바꾸는 것을 $\eta$로 $V$에 옮기면, 이웃 관계를 지키고 $a$와 $b$를 맞바꾸는 전단사이다. 대칭에 의해 $\mu_{a,b} = 12 \operatorname{Reff}(a, b)$이다.

**(5)의 증명.** $c_V = 2n$이다. $V_1 = \{i\}$를 떠나는 변은 $\{i, n + 1\}$뿐이므로 유효저항으로 적는 첫 도달 시간의 (3)에 의해 $\mu_{i,n+1} = 1$이다. $V_1 = V - \{i\}$로 두면 떠나는 변은 같은 변이고 안쪽의 변은 $n - 1$개이므로 $\mu_{n+1,i} = 2(n - 1) + 1$이다. $1 \le i, j \le n$이고 $i \ne j$라 하자. [[series-and-parallel-laws|직렬과 병렬]]의 (3)으로 다른 잎을 떼어 내고 (2)를 쓰면 $\operatorname{Reff}(i, j) = 1 + 1 = 2$이다. $i$와 $j$를 맞바꾸고 나머지를 그대로 두는 전단사에 대칭을 쓰면 $\mu_{i,j} = \frac{1}{2} \cdot 2n \cdot 2 = 2n$이다.
:::

## 예시와 반례

:::example[원 위의 걸음에서 이미 구한 값과 견주기]
마르코프 연쇄 강의의 [[examples-of-mean-passage-times|평균 첫 도달 시간과 귀환 시간의 예]]의 (4)는 양쪽으로 $\frac{1}{2}$씩의 확률로 걷는 원 위의 걸음에서 $\mu_{i,j} = d(r - d)$라는 것을 연립방정식으로 확인했습니다. $r = n$으로 두면 (2)와 같은 값입니다. 여기서는 방정식을 풀지 않고 유효저항 $\frac{k(n - k)}{n}$에 $n$을 곱했습니다.
:::

:::example[한 줄에서 한 칸씩 더하기]
(1)에서 $\mu_{i,i+1} = 2i - 1$을 $i = 1$부터 $n$까지 더하면 $1 + 3 + \cdots + (2n - 1) = n^2$이고, $1$에서 $n + 1$까지의 시간과 같습니다. 끝까지 가려면 가운데의 점을 하나도 건너뛸 수 없기 때문입니다. $n = 4$이면 $1 + 3 + 5 + 7 = 16$입니다.
:::

:::counterexample[유효저항이 같은데 도달 시간이 다른 두 방향]
별 모양 그래프에서 잎과 중심 사이의 유효저항은 어느 쪽에서 재든 $1$이지만, 도달 시간은 잎에서 중심으로 $1$, 중심에서 잎으로 $2n - 1$입니다. $n = 10$이면 $1$과 $19$입니다. 합 $20$만이 $c_V \operatorname{Reff}$로 정해집니다. 두 점을 맞바꾸는 대칭이 없으면 한쪽 시간을 통근 시간의 절반이라고 할 수 없습니다.
:::

## 확인 질문

:::check[정육면체에서 출발점으로 돌아오는 평균 시간은?]
[[hitting-times-from-effective-resistances|유효저항으로 적는 첫 도달 시간]]의 (4)에 의해 $\frac{24}{3} = 8$입니다. 첫걸음은 이웃으로 가고 이웃에서 돌아오는 데 평균 $7$걸음이 걸리므로 $1 + 7$과 맞습니다.
:::

:::check[$n = 1$ 이면 (1)과 (5)는 무엇을 말하는가?]
둘 다 점 둘을 변 하나로 이은 그래프입니다. 걸음마다 자리를 바꾸므로 두 방향의 시간이 모두 $1$입니다. (1)에서 $n^2 = 1$, (5)에서 $2n - 1 = 1$로 맞습니다.
:::
