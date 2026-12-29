---
title: 그래프의 부호와 도달 문제
title_en: Codes of Graphs and the Reachability Problem
aliases: [유향그래프, 그래프의 부호, 도달 문제, 도달할 수 있다, directed graph, digraph, adjacency matrix, reachability, PATH, STCON]
kind: theorem
field: computer-science
msc: ["68Q15", "05C20", "05C85"]
level: undergrad
summary: 유향그래프와 그래프를 꼭짓점의 개수와 0, 1 의 표로 이루어진 단어로 적는다. 어떤 단어가 그래프의 부호인지, 두 꼭짓점이 인접하는지, 한 꼭짓점에서 다른 꼭짓점에 도달할 수 있는지, 그래프가 이분 그래프인지는 모두 다항 시간에 알 수 있다.
requires: [graph, walk-and-path-in-a-graph, bipartite-graph, bipartite-iff-no-odd-cycle, polynomial-time-function, closure-of-polynomial-time-functions, bounded-recursion-on-notation, basic-polynomial-time-functions, polynomial-time-list-operations, time-and-space-of-a-turing-machine, turing-machine, formal-language, cartesian-product, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, mathematical-induction, even-and-odd]
proof: full
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Problems/STCON.lean:68–77 (STCONInstance), 96 (matrix), 148 (encode), 153 (length_encode), 236 (encode_injective), 264 (STCON)"
    checked: original
    note: "출처도 유향그래프를 꼭짓점의 개수와 행마다 늘어놓은 0, 1 의 표로 적고 고리를 허용하며, 길이 0 인 길을 도달하는 길로 센다. 출처는 개수와 두 꼭짓점을 앞에 한꺼번에 적고 0 으로 끊지만, 이 항목은 표까지 적은 부호 뒤에 두 꼭짓점을 붙이고 # 로 끊는다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:24550–24602 (Reachability in a directed graph), 16840 (Encoding a finite graph as a string)"
    checked: original
    note: "표시를 넓혀 가는 방법으로 도달 문제가 P 에 속한다는 것을 보인다. (3)의 증명은 같은 생각을 다항 시간 함수의 되풀이로 적은 것이다. 16840 행은 그래프를 꼭짓점의 목록과 변의 목록으로 적는 부호이고, 이 항목은 표로 적는다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:271–300 (Grapherreichbarkeitsproblem (GAP)와 그 뒤의 Bem)"
    checked: original
    note: "도달 문제의 정의와, 너비 우선 탐색으로 P 에 속한다는 언급이 있다."
  - ref: barak-introduction-tcs
    loc: "lec_00_1_math_background.md:424–432 (Directed graphs), 386 (가장 짧은 길); lec_02_representation.md:937–942 (Representing graphs); lec_10_efficient_alg.md:528 (#reduceP)"
    checked: original
    note: "유향그래프를 꼭짓점의 집합과 순서쌍의 집합으로 정의한다. 출처의 길은 길이가 1 이상이지만 이 항목의 걸음은 길이 0 을 허용한다. lec_02 는 유향그래프를 행렬의 성분을 늘어놓은 길이 n² 의 0, 1 의 단어로 적고, 그래프는 변마다 두 방향의 화살표를 두어 유향그래프로 바꾼다. 이 항목의 부호와 D_G 도 이와 같다. lec_10 의 연습문제는 이분 그래프인지를 다항 시간에 판정할 수 있다는 (4)를 사실로 적어 두고 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[graph|그래프]], 꼭짓점, 변, 인접한다는 것, [[walk-and-path-in-a-graph|그래프의 걸음]], [[bipartite-graph|이분 그래프]]는 조합론 강의의 것이다. 유한집합과 원소의 개수 $|V|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]], 순서쌍과 $V \times V$는 [[cartesian-product|곱집합]]의 것이다. $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 목록 $[x_1, \dots, x_m]_c$은 [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]], 입력 알파벳과 수는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 글자 $\#$은 [[turing-machine|튜링 기계]], 단어는 [[formal-language|언어와 언어의 연산]]의 것이다.

**유향그래프.** $V$가 공집합이 아닌 유한집합이고 $E \subseteq V \times V$일 때 순서쌍 $D = (V, E)$를 **유향그래프**(directed graph)라 한다. $V$의 원소를 꼭짓점, $E$의 원소 $(u, v)$를 $u$에서 $v$로 가는 **화살표**(arc)라 한다. $(v, v) \in E$여도 되고, 이런 화살표를 유향그래프의 **고리**(loop)라 한다. $k \ge 0$일 때, $1 \le i \le k$인 모든 $i$에서 $(w(i-1), w(i)) \in E$인 함수 $w : \{0, \dots, k\} \to V$를 $D$에서 $w(0)$에서 $w(k)$로 가는 길이 $k$인 **걸음**(walk)이라 한다. $u$에서 $v$로 가는 걸음이 있으면 $D$에서 $u$에서 $v$에 **도달할 수 있다**(reachable)고 한다. 그래프 $G = (V, E)$에 대하여 $D_G = (V, \{(u, v) : \{u, v\} \in E\})$로 둔다.

**부호.** $m \ge 1$이고 $D = (\{1, \dots, m\}, E)$가 유향그래프라 하자. $(i, j) \in E$이면 $a_{ij} = 1$, 아니면 $a_{ij} = 0$이라 하고, $i$가 작은 것부터, $i$가 같으면 $j$가 작은 것부터 늘어놓은 길이 $m^2$인 단어를 $a = a_{11} a_{12} \cdots a_{1m} a_{21} \cdots a_{mm}$이라 한다. $\{0, 1, \#\}$ 위의 단어
$$
\langle D \rangle = [1^m, a]_\# = 1^m \# a \#
$$
을 $D$의 **부호**(code)라 한다. 꼭짓점이 $1, \dots, m$인 그래프 $G$의 부호는 $\langle G \rangle = \langle D_G \rangle$이다. 꼭짓점 $i$는 단어 $1^i$으로 적는다. 언어 $\mathrm{REACH}$는, $m \ge 1$이고 $D$가 꼭짓점이 $1, \dots, m$인 유향그래프이며 $1 \le s, t \le m$이고 $s$에서 $t$에 도달할 수 있을 때의 단어 $\langle D \rangle 1^s \# 1^t \#$ 전체이다.

다음이 성립한다.

1. (걸음) $D = (V, E)$가 유향그래프라 하자.
   - (i) 길이 $0$인 걸음은 꼭짓점 하나이고, 모든 꼭짓점은 자기 자신에서 도달할 수 있다. $u$에서 $v$로 가는 길이 $k$인 걸음과 $v$에서 $x$로 가는 길이 $l$인 걸음을 이으면 $u$에서 $x$로 가는 길이 $k + l$인 걸음이 된다.
   - (ii) $u$에서 $v$에 도달할 수 있으면, $u$에서 $v$로 가는 걸음으로서 길이가 $|V| - 1$ 이하이고 단사인 것이 있다.
   - (iii) $G$에 $D_G$를 대응시키는 함수는, $V$를 꼭짓점 집합으로 하는 그래프 전체에서, $V$를 꼭짓점 집합으로 하고 고리가 없으며 $(u, v) \in E$이면 $(v, u) \in E$인 유향그래프 전체로 가는 전단사이다. $G$의 걸음과 $D_G$의 걸음은 같은 함수들이다.
2. (부호) $y \in \{0, 1, \#\}^*$, $u, v \in \{1\}^*$라 하자.
   - (i) $|\langle D \rangle| = m^2 + m + 2$이고, $D$는 $\langle D \rangle$에서 하나로 정해진다.
   - (ii) 유향그래프의 부호 전체와 그래프의 부호 전체는 $\mathsf{P}$에 속하는 언어이다.
   - (iii) $y$가 꼭짓점이 $m$개인 유향그래프의 부호이면 $1^m$이고 아니면 $\varepsilon$인 함수는 $\mathsf{FP}$의 원소이다. "$y$는 꼭짓점이 $1, \dots, m$인 유향그래프 $(\{1, \dots, m\}, E)$의 부호이고 $1 \le |u|, |v| \le m$이며 $(|u|, |v|) \in E$이다"는 $\mathsf{P}$에 속한다. 따라서 "$y$는 그래프의 부호이고 $|u|$와 $|v|$는 그 그래프에서 인접하는 꼭짓점이다"도 $\mathsf{P}$에 속한다.
   - (iv) (부호 만들기) $r \ge 0$이고 $B_1, \dots, B_r$가 입력 알파벳, $Y = B_1^* \times \cdots \times B_r^*$이며 $\mu : Y \to \{1\}^*$가 $\mathsf{FP}$의 원소, $R \subseteq \{1\}^* \times \{1\}^* \times Y$가 $\mathsf{P}$에 속한다고 하자. $m = |\mu(\vec{y})|$라 할 때, $m \ge 1$이면 유향그래프 $(\{1, \dots, m\}, \{(i, j) : R(1^i, 1^j, \vec{y})\})$의 부호이고 $m = 0$이면 $\varepsilon$인 함수 $Y \to \{0, 1, \#\}^*$는 $\mathsf{FP}$의 원소이다. $m \ge 1$이고 $1 \le i, j \le m$인 모든 $i$, $j$에서 $R(1^i, 1^i, \vec{y})$가 성립하지 않으며 $R(1^i, 1^j, \vec{y})$이면 $R(1^j, 1^i, \vec{y})$이면, 그 값은 그래프 $(\{1, \dots, m\}, \{\{i, j\} : R(1^i, 1^j, \vec{y})\})$의 부호이다.
3. (도달) $z \in \{1\}^*$라 하자. "$y$는 꼭짓점이 $1, \dots, m$인 유향그래프의 부호이고 $1 \le |u|, |v| \le m$이며 $|u|$에서 $|v|$로 가는 길이 $|z|$ 이하의 걸음이 있다"는 $\mathsf{P}$에 속한다. "길이 $|z|$ 이하의 걸음이 있다"를 "도달할 수 있다"로 바꾼 것도 그렇다. $\mathrm{REACH} \in \mathsf{P}$이다.
4. (이분 그래프) 이분 그래프의 부호 전체는 $\mathsf{P}$에 속하는 언어이다.
:::

:::english
Graphs, vertices, edges, adjacency, walks in a graph and bipartite graphs are those of the combinatorics course. Finite sets and the number of elements $|V|$ are as in "finite set" and "number of elements", ordered pairs and $V \times V$ as in "Cartesian product". $\mathsf{FP}$ and $\mathsf{P}$ are as in "polynomial-time function", lists $[x_1, \dots, x_m]_c$ as in "polynomial-time list operations", input alphabets and numbers as in "time and space of a Turing machine", the letter $\#$ as in "Turing machine", and words as in "languages and operations on languages".

**Directed graphs.** If $V$ is a nonempty finite set and $E \subseteq V \times V$, the ordered pair $D = (V, E)$ is called a **directed graph**. The elements of $V$ are called vertices, and an element $(u, v)$ of $E$ is called an **arc** from $u$ to $v$. Having $(v, v) \in E$ is allowed; such an arc is called a **loop** of the directed graph. For $k \ge 0$, a function $w : \{0, \dots, k\} \to V$ with $(w(i-1), w(i)) \in E$ for all $1 \le i \le k$ is called a **walk** of length $k$ in $D$ from $w(0)$ to $w(k)$. If there is a walk from $u$ to $v$, we say that $v$ is **reachable** from $u$ in $D$. For a graph $G = (V, E)$ put $D_G = (V, \{(u, v) : \{u, v\} \in E\})$.

**Codes.** Let $m \ge 1$ and let $D = (\{1, \dots, m\}, E)$ be a directed graph. Put $a_{ij} = 1$ if $(i, j) \in E$ and $a_{ij} = 0$ otherwise, and let $a = a_{11} a_{12} \cdots a_{1m} a_{21} \cdots a_{mm}$ be the word of length $m^2$ listing these with smaller $i$ first and, for equal $i$, smaller $j$ first. The word
$$
\langle D \rangle = [1^m, a]_\# = 1^m \# a \#
$$
over $\{0, 1, \#\}$ is called the **code** of $D$. The code of a graph $G$ with vertices $1, \dots, m$ is $\langle G \rangle = \langle D_G \rangle$. The vertex $i$ is written as the word $1^i$. The language $\mathrm{REACH}$ consists of all words $\langle D \rangle 1^s \# 1^t \#$ where $m \ge 1$, $D$ is a directed graph with vertices $1, \dots, m$, $1 \le s, t \le m$, and $t$ is reachable from $s$.

The following hold.

1. (Walks) Let $D = (V, E)$ be a directed graph.
   - (i) A walk of length $0$ is a single vertex, and every vertex is reachable from itself. Joining a walk of length $k$ from $u$ to $v$ and a walk of length $l$ from $v$ to $x$ gives a walk of length $k + l$ from $u$ to $x$.
   - (ii) If $v$ is reachable from $u$, then there is an injective walk from $u$ to $v$ of length at most $|V| - 1$.
   - (iii) Assigning $D_G$ to $G$ is a bijection from the set of all graphs with vertex set $V$ to the set of all directed graphs with vertex set $V$ that have no loops and satisfy $(v, u) \in E$ whenever $(u, v) \in E$. The walks in $G$ and the walks in $D_G$ are the same functions.
2. (Codes) Let $y \in \{0, 1, \#\}^*$ and $u, v \in \{1\}^*$.
   - (i) $|\langle D \rangle| = m^2 + m + 2$, and $D$ is determined by $\langle D \rangle$.
   - (ii) The set of all codes of directed graphs and the set of all codes of graphs are languages in $\mathsf{P}$.
   - (iii) The function whose value is $1^m$ if $y$ is the code of a directed graph with $m$ vertices, and $\varepsilon$ otherwise, is in $\mathsf{FP}$. The relation "$y$ is the code of a directed graph $(\{1, \dots, m\}, E)$ with vertices $1, \dots, m$, $1 \le |u|, |v| \le m$ and $(|u|, |v|) \in E$" is in $\mathsf{P}$. Hence "$y$ is the code of a graph, and $|u|$ and $|v|$ are adjacent vertices of that graph" is also in $\mathsf{P}$.
   - (iv) (Making codes) Let $r \ge 0$, let $B_1, \dots, B_r$ be input alphabets and $Y = B_1^* \times \cdots \times B_r^*$, let $\mu : Y \to \{1\}^*$ be in $\mathsf{FP}$ and let $R \subseteq \{1\}^* \times \{1\}^* \times Y$ be in $\mathsf{P}$. With $m = |\mu(\vec{y})|$, the function $Y \to \{0, 1, \#\}^*$ whose value is the code of the directed graph $(\{1, \dots, m\}, \{(i, j) : R(1^i, 1^j, \vec{y})\})$ if $m \ge 1$, and $\varepsilon$ if $m = 0$, is in $\mathsf{FP}$. If $m \ge 1$ and for all $1 \le i, j \le m$ the relation $R(1^i, 1^i, \vec{y})$ fails and $R(1^i, 1^j, \vec{y})$ implies $R(1^j, 1^i, \vec{y})$, then this value is the code of the graph $(\{1, \dots, m\}, \{\{i, j\} : R(1^i, 1^j, \vec{y})\})$.
3. (Reachability) Let $z \in \{1\}^*$. The relation "$y$ is the code of a directed graph with vertices $1, \dots, m$, $1 \le |u|, |v| \le m$, and there is a walk of length at most $|z|$ from $|u|$ to $|v|$" is in $\mathsf{P}$. So is the relation with "there is a walk of length at most $|z|$ from $|u|$ to $|v|$" replaced by "$|v|$ is reachable from $|u|$". $\mathrm{REACH} \in \mathsf{P}$.
4. (Bipartite graphs) The set of all codes of bipartite graphs is a language in $\mathsf{P}$.
:::

## 직관

기계에 그래프를 주려면 그래프를 한 줄의 글자로 적어야 합니다. 도시 $m$개와 일방통행 도로가 있다고 합시다. 가로줄과 세로줄이 $m$개씩인 표를 그리고, 도시 $i$에서 $j$로 가는 도로가 있으면 $i$째 줄 $j$째 칸에 $1$, 없으면 $0$을 적습니다. 표를 한 줄씩 이어 적고 앞에 도시의 개수만큼 $1$을 적은 것이 부호입니다. 양방향 도로만 있는 지도에서는 표가 대각선을 사이에 두고 대칭이고 대각선은 모두 $0$입니다. 그래서 그래프는 특별한 유향그래프로 다룹니다.

번호를 $1^i$으로 적는 것은 낭비처럼 보이지만 손해가 없습니다. 부호에 이미 $1^m$이 들어 있어서 꼭짓점 하나를 적은 단어는 부호보다 길지 않습니다. 덕분에 "모든 꼭짓점 $i$에 대하여"를 목록을 훑는 항목의 유계 한정으로 바로 읽을 수 있습니다.

$s$에서 $t$로 갈 수 있는지 알아보는 데 길을 하나하나 적어 볼 필요는 없습니다. 갈 수 있는 도시에 표시를 해 나가면 됩니다. 처음에는 $s$에만 표시합니다. 그다음에는 표시된 도시에서 도로 하나로 갈 수 있는 도시에 모두 표시합니다. $k$번 되풀이하면 $k$번 이하로 옮겨 타서 갈 수 있는 도시가 표시됩니다. 쓸데없이 같은 도시를 두 번 지나지 않으면 $m - 1$번 안에 가므로, $m$번만 되풀이하면 답이 나옵니다. 길의 개수는 아주 많을 수 있지만 표시는 언제나 도시마다 하나입니다.

이분 그래프인지도 같은 방법으로 봅니다. 꼭짓점마다 "짝수 걸음에 있다"는 방과 "홀수 걸음에 있다"는 방을 하나씩 만들어 걸음마다 방을 바꾸게 하면, 제자리로 홀수 걸음 만에 돌아오는지를 도달 문제로 물을 수 있습니다.

## 증명

:::idea
부호의 표에서 $(i, j)$를 적은 자리의 번호는 $(i-1)m + j$이다. 그 자리를 읽는 것과 번호 $m$ 이하의 유계 한정이 다항 시간에 되므로 부호에 대한 물음은 모두 그 둘로 적는다. 도달은 꼭짓점마다 $0$ 또는 $1$을 적은 길이 $m$인 표를 $m$번 고쳐서 안다.
:::

:::hint
가장 짧은 걸음이 같은 꼭짓점을 두 번 지나면 그 사이를 잘라 더 짧게 할 수 있다.
:::

:::hint
길이 $k + 1$ 이하의 걸음으로 $j$에 갈 수 있는 것은, 길이 $k$ 이하의 걸음으로 $j$에 갈 수 있거나, 길이 $k$ 이하의 걸음으로 갈 수 있는 $i$에서 $j$로 가는 화살표가 있을 때이다.
:::

:::hint
그래프의 꼭짓점을 두 벌 만들어, 한 벌에서 다른 벌로만 화살표를 그어 본다.
:::

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 번호는 "BR", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 합성, 경우 나누기, 논리 연산은 CL (1)–(4)에 의하며 다시 적지 않는다.

**(1)** (i) 길이 $0$인 걸음에는 확인할 $i$가 없으므로 함수 $\{0\} \to V$는 모두 걸음이다. 이은 것은 $i \le k$에서 첫 걸음의 값을, $k \le i \le k + l$에서 둘째 걸음의 $i - k$에서의 값을 갖는 함수이다. $i = k$에서 두 값이 모두 $v$이고, 이웃한 두 값의 쌍은 모두 어느 한 걸음의 것이다.

(ii) $u$에서 $v$로 가는 걸음의 길이 전체는 공집합이 아닌 수의 집합이므로 [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 원소 $k$가 있다. $w$를 길이가 $k$인 그런 걸음이라 하자. $0 \le a < b \le k$이고 $w(a) = w(b)$라 하면, $0$부터 $a$까지의 부분과 $b$부터 $k$까지의 부분을 (i)에 의해 이은 것은 $u$에서 $v$로 가는 길이 $k - (b - a) < k$인 걸음이다. 이것은 $k$가 가장 작다는 데 모순이다. 따라서 $w$는 단사이다. $\{0, \dots, k\}$의 원소는 $k + 1$개이므로 [[number-of-elements-is-unique]]의 (3)에 의해 $k + 1 \le |V|$이다.

(iii) $\{u, v\} = \{v, u\}$이고 [[graph|그래프]]의 (2)의 (i)에 의해 $\{u, v\} \in E$이면 $u \ne v$이므로 $D_G$에는 고리가 없고 $(u, v)$가 화살표이면 $(v, u)$도 화살표이다. 거꾸로 이런 유향그래프 $(V, E')$에 대하여 $E = \{\{u, v\} : (u, v) \in E'\}$로 두면, $E'$에 고리가 없으므로 $E$의 원소는 원소를 $2$개 갖고 $(V, E)$는 그래프이다. $\{u, v\} \in E$이면 $(u, v) \in E'$이거나 $(v, u) \in E'$이고, 가정에 의해 어느 쪽이든 $(u, v) \in E'$이다. 그러므로 $D_{(V, E)} = (V, E')$이다. $E$는 $D_G$의 화살표들에서 정해지므로 이 대응은 단사이기도 하다. 걸음의 조건 $\{w(i-1), w(i)\} \in E$와 $(w(i-1), w(i))$가 $D_G$의 화살표라는 조건은 같다.

**(2)** (i) 길이는 $m + 1 + m^2 + 1$이다. $\langle D \rangle$는 $\#$로 끝맺은 목록이므로 LO (1)의 (i)에 의해 항 $1^m$과 $a$가 정해지고, $1 \le i, j \le m$일 때 $a_{ij}$는 $a$의 $(i-1)m + j$번째 글자이므로 $E$가 정해진다.

(ii), (iii) $y$의 첫째 항을 $e$, 둘째 항을 $a$라 하자. LO (1)의 (iii)에 의해 $y$에서 $e$와 $a$를 얻는 함수는 $\mathsf{FP}$의 원소이다. $y$가 유향그래프의 부호인 것은 정확히 다음이 모두 성립할 때이다. $y$가 목록이고 항이 $2$개이다. $e \ne \varepsilon$이고 $e$에 $0$이 나오지 않는다. $|a| = |e|^2$이다. LO (1)의 (i)과 (ii), BF (1)의 (iv), BF (2)의 (ii), BF (4)의 (i)에 의해 이 조건은 모두 $\mathsf{P}$에 속한다. 이로부터 (iii)의 첫 함수는 경우를 나누어 얻는다. 그 값을 $M(y)$로 쓴다.

$1 \le |u|, |v| \le |M(y)|$이면 $1^{(|u| - 1)|M(y)| + |v|}$은 BF (1)의 (ii)와 BF (2)의 (i), (ii)에 의해 $y$, $u$, $v$에서 $\mathsf{FP}$의 원소인 함수로 얻는다. $a$의 그 자리의 글자가 $1$이라는 것은 BF (3)의 (ii)에 의해 $\mathsf{P}$에 속한다. 따라서 (iii)의 둘째 관계는 $\mathsf{P}$에 속한다. 이 관계를 $\operatorname{Arc}(y, u, v)$로 쓴다.

(1)의 (iii)에 의해 $y$가 그래프의 부호인 것은 정확히, $y$가 유향그래프의 부호이고 $i, j < |M(y)|$인 모든 $i$, $j$에 대하여 $\operatorname{Arc}(y, 1^{i+1}, 1^{i+1})$이 성립하지 않으며 $\operatorname{Arc}(y, 1^{i+1}, 1^{j+1})$이면 $\operatorname{Arc}(y, 1^{j+1}, 1^{i+1})$일 때이다. LO (4)의 (i)을 $j$에 대하여, 이어서 $i$에 대하여 쓰면 이 조건은 $\mathsf{P}$에 속한다. 그래프의 부호에서 $|u|$와 $|v|$가 인접한다는 것은 $\operatorname{Arc}(y, u, v)$이다.

(iv) $i, j < |\mu(\vec{y})|$인 쌍을 $i$가 작은 것부터, $i$가 같으면 $j$가 작은 것부터 늘어놓고 $R(1^{i+1}, 1^{j+1}, \vec{y})$이면 $1$, 아니면 $0$을 차례로 이은 단어를 $a(\vec{y})$라 하자. LO (2)의 (ii)를 $w = \mu(\vec{y})$로, $e$를 $\vec{y}$에서 $\mu(\vec{y})$인 함수로 하여 쓰면 $a(\vec{y})$는 $\mathsf{FP}$의 원소인 함수의 값이다. 구하는 값은 $\mu(\vec{y}) \ne \varepsilon$이면 $\mu(\vec{y}) \# a(\vec{y}) \#$이고 아니면 $\varepsilon$이다. 끝의 말은 (1)의 (iii)과 그 증명에서 준 $E$이다.

**(3)** 꼭짓점이 $1, \dots, m$인 유향그래프의 부호 $y$와 $1 \le |u| \le m$인 $u$를 정한다. 수 $k$에 대하여 $T_k$를, $j$번째 글자가 $|u|$에서 $j$로 가는 길이 $k$ 이하의 걸음이 있으면 $1$, 없으면 $0$인 길이 $m$인 단어라 하자. $T_0$의 $j$번째 글자는 $j = |u|$일 때만 $1$이다. 길이 $k + 1$ 이하의 걸음은 길이가 $k$ 이하이거나, 길이 $k$인 걸음 뒤에 화살표 하나를 붙인 것이다. 그러므로 (1)의 (i)에 의해 $T_{k+1}$의 $j$번째 글자가 $1$인 것은 정확히, $T_k$의 $j$번째 글자가 $1$이거나, $T_k$의 $i$번째 글자가 $1$이고 $(i, j)$가 화살표인 $i$가 있을 때이다.

$y \in \{0, 1, \#\}^*$, $T \in \{0, 1\}^*$에 대하여 $s(y, T)$를, 길이가 $|T|$이고 $1 \le j \le |T|$일 때 $j$번째 글자가 다음 조건이 성립하면 $1$, 아니면 $0$인 단어로 정한다.
$$
\begin{aligned}
&\operatorname{at}(T, 1^j) = 1 \text{이거나,} \\
&\operatorname{at}(T, 1^i) = 1,\ \operatorname{Arc}(y, 1^i, 1^j)\text{인} \\
&1 \le i \le |T| \text{가 있다.}
\end{aligned}
$$
조건은 BF (3)의 (ii)와 LO (4)의 (i)에 의해 $\mathsf{P}$에 속하고, 글자를 모으는 것은 LO (2)의 (i)이므로 $s \in \mathsf{FP}$이다. $|s(y, T)| = |T|$이므로 BR (4)의 (iii)과 BR (3)에 의해 $(z, y, T)$에서 값이 $s^{(|z|)}(y, T)$인 함수는 $\mathsf{FP}$의 원소이다. $T_0$은 $M(y)$와 $u$에서 LO (2)의 (i)으로 얻으며, $k$에 대한 [[mathematical-induction|귀납법]]에 의해 $s^{(k)}(y, T_0) = T_k$이다. 그러므로 $|u|$에서 $|v|$로 가는 길이 $|z|$ 이하의 걸음이 있다는 것은 $\operatorname{at}(s^{(|z|)}(y, T_0), v) = 1$이고, 앞의 관계가 $\mathsf{P}$에 속한다.

(1)의 (ii)에 의해 $|u|$에서 $|v|$에 도달할 수 있는 것은 길이 $m$ 이하의 걸음이 있는 것과 같다. $z = M(y)$를 넣으면 뒤의 관계를 얻는다. 단어 $x$가 $\mathrm{REACH}$에 속하는 것은 정확히, $x$가 항이 $4$개인 목록이고 앞의 두 항의 목록 $y$와 셋째 항 $u$, 넷째 항 $v$에 대하여 $u, v \in \{1\}^*$이며 이 관계가 성립할 때이다. LO (1)과 BF (1)의 (iv)에 의해 $\mathrm{REACH} \in \mathsf{P}$이다.

**(4)** $G = (\{1, \dots, m\}, E)$가 그래프라 하자. 꼭짓점이 $1, \dots, 2m$이고, $\{i, j\} \in E$일 때마다 $(i, m + j)$와 $(m + i, j)$를 화살표로 갖는($1 \le i, j \le m$) 유향그래프를 $D'$이라 한다. 다음을 보인다. $1 \le i \le m$일 때, $D'$에서 $i$에서 $m + i$에 도달할 수 있는 것은 정확히 $G$에 $i$에서 $i$로 가는 길이가 홀수인 걸음이 있을 때이다.

$w'$이 $D'$에서 $i$에서 $m + i$로 가는 길이 $k$인 걸음이라 하자. $m$ 이하의 꼭짓점과 $m$보다 큰 꼭짓점을 번갈아 지나므로 $k$는 홀수이다. $w'(l) \le m$이면 $w(l) = w'(l)$, 아니면 $w(l) = w'(l) - m$으로 두면 $w$는 $G$에서 $i$에서 $i$로 가는 길이 $k$인 걸음이다. 거꾸로 $w$가 $G$에서 $i$에서 $i$로 가는 길이 $k$인 걸음이고 $k$가 [[even-and-odd|홀수]]이면, $l$이 짝수일 때 $w'(l) = w(l)$, 홀수일 때 $w'(l) = m + w(l)$로 둔 $w'$은 $D'$에서 $i$에서 $m + i$로 가는 걸음이다.

길이가 홀수인 닫힌 걸음은 어떤 $i$에서 $i$로 가는 길이가 홀수인 걸음이다. 그러므로 [[bipartite-iff-no-odd-cycle|홀수 사이클과 이분 그래프]]의 (2)에 의해, $G$가 이분 그래프인 것은 정확히 모든 $1 \le i \le m$에서 $D'$의 $m + i$가 $i$에서 도달할 수 없을 때이다.

$y$가 그래프의 부호이면 $\mu(y) = 1^{2m}$, 아니면 $\mu(y) = \varepsilon$으로 둔다. $R(u, v, y)$는 "$|u| \le m < |v|$이고 $\operatorname{Arc}(y, u, 1^{|v| - m})$이거나, $|v| \le m < |u|$이고 $\operatorname{Arc}(y, 1^{|u| - m}, v)$이다"로 둔다. (2)의 (ii)와 (iii), BF (2)와 BF (4)의 (i)에 의해 $\mu \in \mathsf{FP}$이고 $R \in \mathsf{P}$이므로, (2)의 (iv)에 의해 그래프의 부호 $y$에서 $\langle D' \rangle$을 얻는 $\mathsf{FP}$의 원소가 있다. 이분 그래프의 부호 전체는, $y$가 그래프의 부호이고 $i < m$인 모든 $i$에서 $D'$의 $m + i + 1$이 $i + 1$에서 도달할 수 없다는 조건으로 정해진다. (3)과 LO (4)의 (i)에 의해 $\mathsf{P}$에 속한다.
:::

## 예시와 반례

:::example[꼭짓점이 셋인 유향그래프]
$V = \{1, 2, 3\}$, $E = \{(1, 2), (2, 3), (3, 3)\}$이라 합시다. $(3, 3)$은 고리입니다. 표의 세 줄은 $010$, $001$, $001$이므로 부호는
$$
\langle D \rangle = 111\#010001001\#
$$
이고 길이는 $3^2 + 3 + 2 = 14$입니다. $1$에서 도달할 수 있는 꼭짓점의 표는 $100$, $110$, $111$로 바뀌고 그 뒤로는 그대로입니다. 그래서 $1$에서 $3$에 도달할 수 있습니다. $3$에서 시작하면 표가 $001$에서 바뀌지 않으므로 $3$에서 $1$에는 도달할 수 없습니다. 유향그래프에서 도달은 방향이 있는 관계입니다.
:::

:::example[삼각형은 이분 그래프가 아니다]
$K_3$의 부호는 $111\#011101110\#$입니다. (4)의 $D'$에서 $1$에서 출발하면 $1, 5, 3, 4$를 차례로 지날 수 있습니다. $1$과 $2$, $2$와 $3$, $3$과 $1$이 인접하기 때문입니다. $4 = 3 + 1$이므로 $1$에서 $1$로 가는 길이 $3$인 걸음이 있고, $K_3$은 이분 그래프가 아닙니다. 변이 $\{1, 2\}$ 하나뿐인 그래프라면 $1$에서 갈 수 있는 곳이 $1$과 $5$뿐이므로 $4$에는 이르지 못합니다.
:::

:::counterexample[유향그래프의 부호이지만 그래프의 부호가 아닌 단어]
$11\#0100\#$은 화살표가 $(1, 2)$ 하나인 유향그래프의 부호입니다. $(2, 1)$이 화살표가 아니므로 그래프의 부호는 아닙니다. $1\#1\#$은 고리가 하나 있는 유향그래프의 부호이고, 역시 그래프의 부호가 아닙니다. $11\#010\#$은 표의 길이가 $4$가 아니므로 어느 쪽의 부호도 아닙니다.
:::

:::counterexample[길을 모두 적어 보는 방법]
꼭짓점이 $12$개이고 서로 다른 꼭짓점 사이에 화살표가 모두 있다고 합시다. $1$에서 $12$로 가면서 나머지 $10$개를 한 번씩 지나는 걸음만 해도 $10! = 3628800$개입니다. 단사인 걸음을 모두 적어 보는 방법은 다항 시간에 끝나지 않습니다. 같은 유향그래프에서 표시를 넓히는 방법은 한 번 만에 모든 꼭짓점에 표시합니다.
:::

## 확인 질문

:::check[꼭짓점이 1, …, m 인 그래프가 연결 그래프인지 다항 시간에 알 수 있을까요?]
알 수 있습니다. 그래프의 걸음은 $D_G$의 걸음이므로(1), 모든 꼭짓점이 $1$에서 도달할 수 있는지 보면 됩니다. 도달할 수 있다는 관계가 (3)에 의해 $\mathsf{P}$에 속하고, "모든 $j < m$에서 $j + 1$에 도달할 수 있다"는 번호 $m$개에 대한 유계 한정입니다.
:::

:::check[도달 문제에서 s 와 t 가 같으면 답은 무엇일까요?]
늘 "도달할 수 있다"입니다. 길이 $0$인 걸음을 걸음으로 세기 때문입니다. $s$에 고리가 있는지, $s$를 지나 돌아오는 걸음이 있는지는 상관없습니다. 길이가 $1$ 이상인 걸음으로 제자리에 돌아오는지를 묻는다면, $(s, j)$가 화살표이고 $j$에서 $s$에 도달할 수 있는 $j$가 있는지를 물어야 합니다.
:::
