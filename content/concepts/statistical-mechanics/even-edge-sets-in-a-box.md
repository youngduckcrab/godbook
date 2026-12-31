---
title: 상자의 짝수 변 집합과 면
title_en: Even Edge Sets and Faces of a Box
aliases: [짝수 변 집합, 닫힌 윤곽, 상자 격자 그래프, 둘러싸는 면, even edge set, closed contour, even subgraph, planar duality in a box]
kind: lemma
field: statistical-mechanics
msc: ["82B20", "05C38", "05C10"]
level: undergrad
summary: 격자의 상자에서, 모든 꼭짓점의 차수가 짝수인 변 집합은 면의 집합의 둘레와 하나씩 대응한다. 모든 면과 짝수 번 만나는 변 집합은 꼭짓점의 집합을 둘로 가르는 변들이다. 짝수 변 집합은 서로소인 사이클들의 합집합이다.
requires: [graph, components-of-a-graph, degree-and-handshake-lemma, walk-and-path-in-a-graph, cycle-in-a-graph, subgraph, maximum-matching-and-augmenting-path, sum-over-a-finite-set, examples-of-networks, even-and-odd, mathematical-induction, number-of-elements-is-unique]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "4.2절, Exercise 33 의 1, p.40; Exercise 36 의 5, p.43"
    checked: original
    note: "출처의 Exercise 33 은 평면 그래프 G 의 짝수 부분그래프와, 바깥 면에 + 를 준 G* 위의 스핀 배열 사이의 대응을 보이라고 한다. (2)는 G 가 상자일 때의 그 대응을 면의 집합으로 적은 것이다. Exercise 36 의 5 는 짝수 부분그래프를 + 와 − 의 경계로 읽는다. 출처는 증명을 싣지 않는다."
  - ref: bonati-peierls-argument
    loc: "2절, 윤곽을 그리는 순서 (i)–(iii)과 그 아래의 세 사실, p.4"
    checked: original
    note: "출처는 − 스핀마다 단위 정사각형을 그리고 두 번 나오는 변을 지운 다음 네 변이 만나는 모서리를 잘라 닫힌 곡선들을 얻고, 그것이 스핀 배열과 일대일로 대응한다는 것을 그림에서 분명한 사실로 적는다. 여기서는 모서리를 자르지 않고 변의 집합 그대로 두며, (2)의 대응과 (4)의 분해를 변의 개수의 홀짝으로 증명한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
그래프와 그 꼭짓점, 변은 [[graph|그래프]], 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 사이클과 사이클이 지나는 변은 [[cycle-in-a-graph|그래프의 사이클]]의 것이다. 대칭차 $X \mathbin{\triangle} Y$는 [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 것이다. $a$, $b$는 자연수이다.

**상자.** $V = \{0, \dots, a\} \times \{0, \dots, b\}$라 하고, $|i - i'| + |j - j'| = 1$인 두 점 $(i, j)$, $(i', j') \in V$를 잇는 변 전체의 집합을 $E$라 한다. 그래프 $G_{a,b} = (V, E)$를 **상자 격자 그래프**라 한다. 정수의 순서쌍 $(i, j)$를 $1$에서 값이 $i$이고 $2$에서 값이 $j$인 [[examples-of-networks|격자]] $\mathbb{Z}^2$의 원소와 같은 것으로 본다. $E$의 변은 **가로 변** $\mathrm{h}_{i,j} = \{(i - 1, j), (i, j)\}$($1 \le i \le a$, $0 \le j \le b$)와 **세로 변** $\mathrm{v}_{i,j} = \{(i, j - 1), (i, j)\}$($0 \le i \le a$, $1 \le j \le b$)이다.

**면.** $F = \{1, \dots, a\} \times \{1, \dots, b\}$의 원소를 **면**이라 하고, $F$에 들지 않는 대상 $\infty$ 하나를 **바깥 면**이라 한다. $\mathrm{h}_{i,j}$의 **양쪽 면**은 $(i, j)$와 $(i, j + 1)$이고, $\mathrm{v}_{i,j}$의 양쪽 면은 $(i, j)$와 $(i + 1, j)$이다. 이 순서쌍이 $F$에 들지 않으면 그 대신 $\infty$로 읽는다. 면 $f$를 양쪽 면의 하나로 갖는 변을 **$f$의 변**이라 한다. $(i, j)$의 변은 $\mathrm{h}_{i,j-1}$, $\mathrm{h}_{i,j}$, $\mathrm{v}_{i-1,j}$, $\mathrm{v}_{i,j}$의 네 개이고, $(i - 1, j - 1)$, $(i, j - 1)$, $(i, j)$, $(i - 1, j)$를 차례로 지나는 길이 $4$인 사이클의 변이다.

**둘레와 가르는 변.** $A \subseteq F$에 대하여 양쪽 면 가운데 정확히 하나가 $A$에 드는 변 전체의 집합을 $D(A)$로 쓰고 $A$의 **둘레**라 한다. $S \subseteq V$에 대하여 양 끝 가운데 정확히 하나가 $S$에 드는 변 전체의 집합을 $\delta(S)$로 쓴다.

**짝수 변 집합과 닫힌 윤곽.** $M \subseteq E$가 **짝수 변 집합**인 것은 정확히 모든 $v \in V$에서 $\deg_{(V, M)}(v)$가 짝수일 때이다. $\gamma \subseteq E$가 **닫힌 윤곽**(closed contour)인 것은 정확히 $\gamma$가 $G_{a,b}$의 어떤 사이클이 지나는 변 전체의 집합일 때이고, $|\gamma|$를 그 **길이**라 한다.

다음이 성립한다.

1. (개수와 이웃한 면)
   - (i) $|V| = (a + 1)(b + 1)$, $|E| = 2ab + a + b$, $|F| = ab$이고 $|V| - |E| + |F| = 1$이다.
   - (ii) 양쪽 면이 $f$, $g \in F$인 변은 $f$와 $g$가 $\mathbb{Z}^2$의 격자에서 이웃일 때 정확히 하나 있고, 이웃이 아니면 없다. 양쪽 면이 $f \in F$와 $\infty$인 변의 개수는 $\mathbb{Z}^2$에서 $f$의 이웃 네 개 가운데 $F$에 들지 않는 것의 개수와 같다.
2. (둘레와 짝수 변 집합) $D(A \mathbin{\triangle} B) = D(A) \mathbin{\triangle} D(B)$이다. $A$를 $D(A)$로 보내는 함수는 $\mathscr{P}(F)$에서 짝수 변 집합 전체의 집합으로의 전단사이다. $M = D(A)$이면 다음 셋은 서로 같은 말이다.
   - (가) $(i, j) \in A$이다.
   - (나) $j \le k \le b$이고 $\mathrm{h}_{i,k} \in M$인 $k$의 개수가 홀수이다.
   - (다) $0 \le k \le j - 1$이고 $\mathrm{h}_{i,k} \in M$인 $k$의 개수가 홀수이다.
3. (가르는 변) $K \subseteq E$에 대하여, 모든 면의 변 가운데 $K$에 드는 것이 짝수 개인 것은 정확히 $K = \delta(S)$인 $S \subseteq V$가 있을 때이다. $\delta(S) = \delta(S')$인 것은 정확히 $S' = S$이거나 $S' = V - S$일 때이다.
4. (닫힌 윤곽으로 나누기)
   - (i) 닫힌 윤곽은 공집합이 아닌 짝수 변 집합이고, 그 길이는 $4$ 이상인 짝수이다.
   - (ii) 공집합이 아닌 모든 짝수 변 집합은 닫힌 윤곽을 포함한다. 모든 짝수 변 집합은 서로소인 유한 개의 닫힌 윤곽의 합집합이다.
   - (iii) 공집합이 아닌 짝수 변 집합 $M$이 닫힌 윤곽인 것은 정확히 $M$의 부분집합인 짝수 변 집합이 $\emptyset$과 $M$뿐일 때이다.
5. (둘러싸는 면) 닫힌 윤곽 $\gamma$에 대하여 $D(A) = \gamma$인 하나뿐인 $A \subseteq F$를 $A_\gamma$로 쓰고, $A_\gamma$의 원소를 $\gamma$가 **둘러싸는 면**이라 한다. $A_\gamma \ne \emptyset$이다. $D(A)$가 서로소인 닫힌 윤곽 $\gamma_1, \dots, \gamma_m$의 합집합이면
   $$
   A = A_{\gamma_1} \mathbin{\triangle} \cdots \mathbin{\triangle} A_{\gamma_m}
   $$
   이다. 따라서 $f \in A$이면 $\gamma \subseteq D(A)$이고 $f \in A_\gamma$인 닫힌 윤곽 $\gamma$가 있다.
:::

:::english
Graphs, vertices, edges, degrees $\deg_G(v)$, cycles and the edges passed by a cycle, and the symmetric difference $X \mathbin{\triangle} Y$ are as defined earlier. Let $a$, $b$ be natural numbers.

**The box.** Let $V = \{0, \dots, a\} \times \{0, \dots, b\}$ and let $E$ be the set of all edges joining two points $(i, j)$, $(i', j') \in V$ with $|i - i'| + |j - j'| = 1$. The graph $G_{a,b} = (V, E)$ is called the **box grid graph**. A pair $(i, j)$ of integers is identified with the element of the lattice $\mathbb{Z}^2$ whose value at $1$ is $i$ and at $2$ is $j$. The edges are the **horizontal edges** $\mathrm{h}_{i,j} = \{(i - 1, j), (i, j)\}$ ($1 \le i \le a$, $0 \le j \le b$) and the **vertical edges** $\mathrm{v}_{i,j} = \{(i, j - 1), (i, j)\}$ ($0 \le i \le a$, $1 \le j \le b$).

**Faces.** The elements of $F = \{1, \dots, a\} \times \{1, \dots, b\}$ are called **faces**, and one object $\infty$ not in $F$ is called the **outer face**. The **two sides** of $\mathrm{h}_{i,j}$ are $(i, j)$ and $(i, j + 1)$, and those of $\mathrm{v}_{i,j}$ are $(i, j)$ and $(i + 1, j)$; a pair not in $F$ is read as $\infty$. An edge having the face $f$ as one of its sides is called an **edge of $f$**. The edges of $(i, j)$ are the four edges $\mathrm{h}_{i,j-1}$, $\mathrm{h}_{i,j}$, $\mathrm{v}_{i-1,j}$, $\mathrm{v}_{i,j}$, which are the edges of the cycle of length $4$ through $(i - 1, j - 1)$, $(i, j - 1)$, $(i, j)$, $(i - 1, j)$ in this order.

**Boundaries and cuts.** For $A \subseteq F$ let $D(A)$, the **boundary** of $A$, be the set of all edges exactly one of whose sides is in $A$. For $S \subseteq V$ let $\delta(S)$ be the set of all edges exactly one of whose ends is in $S$.

**Even edge sets and closed contours.** A set $M \subseteq E$ is an **even edge set** if and only if $\deg_{(V, M)}(v)$ is even for every $v \in V$. A set $\gamma \subseteq E$ is a **closed contour** if and only if it is the set of all edges passed by some cycle of $G_{a,b}$, and $|\gamma|$ is called its **length**.

The following hold.

1. (Counts and neighbouring faces)
   - (i) $|V| = (a + 1)(b + 1)$, $|E| = 2ab + a + b$, $|F| = ab$ and $|V| - |E| + |F| = 1$.
   - (ii) There is exactly one edge whose sides are $f$, $g \in F$ if $f$ and $g$ are neighbours in the lattice $\mathbb{Z}^2$, and none otherwise. The number of edges with sides $f \in F$ and $\infty$ equals the number of those among the four neighbours of $f$ in $\mathbb{Z}^2$ that are not in $F$.
2. (Boundaries and even edge sets) $D(A \mathbin{\triangle} B) = D(A) \mathbin{\triangle} D(B)$. The function sending $A$ to $D(A)$ is a bijection from $\mathscr{P}(F)$ onto the set of all even edge sets. If $M = D(A)$, the following three are equivalent.
   - (a) $(i, j) \in A$.
   - (b) The number of $k$ with $j \le k \le b$ and $\mathrm{h}_{i,k} \in M$ is odd.
   - (c) The number of $k$ with $0 \le k \le j - 1$ and $\mathrm{h}_{i,k} \in M$ is odd.
3. (Cuts) For $K \subseteq E$, every face has an even number of its edges in $K$ if and only if there is $S \subseteq V$ with $K = \delta(S)$. Moreover $\delta(S) = \delta(S')$ if and only if $S' = S$ or $S' = V - S$.
4. (Decomposition into closed contours)
   - (i) A closed contour is a nonempty even edge set, and its length is an even number at least $4$.
   - (ii) Every nonempty even edge set contains a closed contour. Every even edge set is the union of finitely many pairwise disjoint closed contours.
   - (iii) A nonempty even edge set $M$ is a closed contour if and only if $\emptyset$ and $M$ are the only even edge sets that are subsets of $M$.
5. (Enclosed faces) For a closed contour $\gamma$ write $A_\gamma$ for the unique $A \subseteq F$ with $D(A) = \gamma$; the elements of $A_\gamma$ are called the faces **enclosed** by $\gamma$. Then $A_\gamma \ne \emptyset$. If $D(A)$ is the union of pairwise disjoint closed contours $\gamma_1, \dots, \gamma_m$, then
   $$
   A = A_{\gamma_1} \mathbin{\triangle} \cdots \mathbin{\triangle} A_{\gamma_m}.
   $$
   Hence if $f \in A$, there is a closed contour $\gamma$ with $\gamma \subseteq D(A)$ and $f \in A_\gamma$.
:::

## 직관

모눈종이의 칸 몇 개를 색칠하고, 색칠한 칸과 색칠하지 않은 칸 사이의 선을 굵게 그어 봅시다. 종이 밖은 색칠하지 않은 것으로 봅니다. 굵은 선은 끊긴 데가 없습니다. 어느 모눈점의 둘레를 한 바퀴 돌아도 색이 바뀌는 횟수는 짝수이므로, 그 점에 닿는 굵은 선도 짝수 개이기 때문입니다. (2)는 거꾸로 모든 점에 짝수 개씩 닿게 그은 굵은 선은 언제나 이렇게 얻을 수 있고, 칠한 칸도 하나로 정해진다고 말합니다.

어느 칸이 칠해졌는지 알아내는 방법도 (2)에 있습니다. 그 칸에서 똑바로 위로 올라가며 굵은 선을 몇 번 건너는지 세면 됩니다. 종이 밖은 칠하지 않은 곳이므로 홀수 번 건너면 칠한 칸이고, 짝수 번이면 칠하지 않은 칸입니다.

(3)은 면과 꼭짓점의 역할을 바꾼 것입니다. 이번에는 모눈점을 두 무리로 나누고 무리가 다른 두 점을 잇는 변을 표시합니다. 칸의 둘레를 한 바퀴 돌면 처음 무리로 돌아오므로 표시한 변을 짝수 번 지납니다.

닫힌 곡선이 평면을 안과 밖으로 나눈다는 사실은 여기에서 쓰지 않습니다. 닫힌 윤곽이 둘러싸는 면은 변의 개수의 홀짝만으로 정의됩니다.

## 증명

:::idea
어떤 변이 $D(A)$에 드는지는 양쪽 면이 $A$에 드는지를 세는 수의 홀짝이다. 그래서 $D$는 대칭차를 지킨다. 전사는, 세로 줄마다 가로 변을 세어 $A$를 만들고 남은 변 집합에 가로 변이 거의 없다는 것에서 얻는다.
:::

:::hint
$D(\{f\})$는 면 $f$의 네 변이다. $D(A)$가 짝수 변 집합이라는 것을 $|A|$에 대한 귀납법으로 보여라.
:::

:::hint
가로 변이 $\mathrm{h}_{1,0}, \dots, \mathrm{h}_{a,0}$ 가운데에만 있는 짝수 변 집합은 공집합이다. 맨 위 줄의 꼭짓점부터 보아라.
:::

:::proof
변의 집합 $X$, $Y$와 꼭짓점 $v$에서, $v$에 붙은 변 가운데 $X \mathbin{\triangle} Y$에 드는 것의 개수는 $\deg_{(V, X)}(v) + \deg_{(V, Y)}(v)$에서 $X \cap Y$에 드는 것의 개수의 두 배를 뺀 것이다. 따라서 짝수 변 집합의 대칭차는 짝수 변 집합이다. 같은 까닭으로 모든 면의 변과 짝수 개씩 만나는 두 변 집합의 대칭차도 그렇다. 이것을 (★)라 한다.

**(1)** 가로 변은 $a(b + 1)$개, 세로 변은 $(a + 1)b$개이고 합은 $2ab + a + b$이다. $(a + 1)(b + 1) - (2ab + a + b) + ab = 1$이다. $(i, j) \in F$의 네 변 $\mathrm{h}_{i,j}$, $\mathrm{h}_{i,j-1}$, $\mathrm{v}_{i,j}$, $\mathrm{v}_{i-1,j}$의 다른 쪽 면은 차례로 순서쌍 $(i, j + 1)$, $(i, j - 1)$, $(i + 1, j)$, $(i - 1, j)$를 읽은 것이다. 이 넷은 서로 다르고 $\mathbb{Z}^2$에서 $(i, j)$의 이웃 전체이므로 (ii)가 성립한다.

**(2)** 변 $e$의 양쪽 면을 $s$, $t$라 하자. $\infty \notin A$이다. $s$, $t$ 가운데 $A$에 드는 것의 개수를 $n_A(e)$라 하면 $e \in D(A)$인 것은 정확히 $n_A(e)$가 홀수일 때이다. $n_{A \triangle B}(e)$와 $n_A(e) + n_B(e)$의 차는 $s$, $t$ 가운데 $A \cap B$에 드는 것의 개수의 두 배이므로 $D(A \mathbin{\triangle} B) = D(A) \mathbin{\triangle} D(B)$이다.

$D(A)$가 짝수 변 집합임을 $|A|$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $D(\emptyset) = \emptyset$이다. $f \in A$이면 $D(A) = D(A - \{f\}) \mathbin{\triangle} D(\{f\})$이고, $D(\{f\})$는 길이 $4$인 사이클의 변이므로 [[cycle-in-a-graph|그래프의 사이클]]의 (2)에 의해 짝수 변 집합이다. (★)에 의해 $D(A)$도 그렇다.

*단사.* $A \ne B$이면 $C = A \mathbin{\triangle} B \ne \emptyset$이다. $C$의 원소 가운데 둘째 성분이 가장 큰 것 하나를 $(i, j)$라 하면 $(i, j + 1)$은 $C$에 들지 않으므로 $\mathrm{h}_{i,j} \in D(C) = D(A) \mathbin{\triangle} D(B)$이고 $D(A) \ne D(B)$이다.

*전사.* $M$이 짝수 변 집합이라 하자. (나)를 만족하는 $(i, j) \in F$ 전체의 집합을 $A$라 하고 $M' = M \mathbin{\triangle} D(A)$라 하자. $1 \le j \le b$이면, $(i, j)$에 대하여 (나)에서 세는 수와 $(i, j + 1)$에 대하여 세는 수($j = b$이면 $0$)의 차는 $\mathrm{h}_{i,j} \in M$일 때 $1$이고 아니면 $0$이다. 따라서 $\mathrm{h}_{i,j} \in D(A)$인 것은 정확히 $\mathrm{h}_{i,j} \in M$일 때이고, $M'$에 드는 가로 변은 $\mathrm{h}_{1,0}, \dots, \mathrm{h}_{a,0}$ 가운데에만 있다. (★)에 의해 $M'$은 짝수 변 집합이다.

$M' = \emptyset$임을 보이자. $0 \le i \le a$라 하자. $1 \le j \le b$이면 꼭짓점 $(i, j)$에 붙은 $M'$의 변은 세로 변뿐이다. $j = b$이면 붙은 세로 변은 $\mathrm{v}_{i,b}$ 하나이므로 $\mathrm{v}_{i,b} \notin M'$이다. $1 \le j < b$이고 $\mathrm{v}_{i,j+1} \notin M'$이면 같은 까닭으로 $\mathrm{v}_{i,j} \notin M'$이다. 따라서 $M'$에는 세로 변이 없다. 꼭짓점 $(0, 0)$에 붙은 가로 변은 $\mathrm{h}_{1,0}$뿐이므로 $\mathrm{h}_{1,0} \notin M'$이고, $1 \le i < a$이며 $\mathrm{h}_{i,0} \notin M'$이면 꼭짓점 $(i, 0)$에서 $\mathrm{h}_{i+1,0} \notin M'$이다. 그러므로 $M' = \emptyset$, 곧 $M = D(A)$이다.

단사이므로 $D(A) = M$인 $A$는 이것뿐이고 (가)와 (나)는 같은 말이다. $i$를 고정하면, $0 \le k \le b$에서 $n_A(\mathrm{h}_{i,k})$를 모두 더한 수는 $(i, 1), \dots, (i, b)$ 가운데 $A$에 드는 것을 두 번씩 센 것이므로 짝수이다. 따라서 $\mathrm{h}_{i,k} \in M$인 $k \in \{0, \dots, b\}$의 개수는 짝수이고, (나)와 (다)는 같은 말이다.

**(3)** $u$, $w$가 $e$의 양 끝일 때 $u$, $w$ 가운데 $S$에 드는 것의 개수를 $m_S(e)$라 하면 $e \in \delta(S)$인 것은 정확히 $m_S(e)$가 홀수일 때이다. 면 $f$의 네 변은 사이클을 이루어 네 꼭짓점이 두 변씩에 붙으므로 네 변의 $m_S(e)$의 합은 짝수이다. 따라서 $f$의 변 가운데 $\delta(S)$에 드는 것은 짝수 개이다. 또 (2)와 같은 계산으로 $\delta(S \mathbin{\triangle} S') = \delta(S) \mathbin{\triangle} \delta(S')$이다.

거꾸로 $K$가 모든 면의 변과 짝수 개씩 만난다고 하자. $(i, j) \in V$에 대하여, $\mathrm{h}_{1,0}, \dots, \mathrm{h}_{i,0}$, $\mathrm{v}_{i,1}, \dots, \mathrm{v}_{i,j}$ 가운데 $K$에 드는 것의 개수가 홀수인 $(i, j)$ 전체의 집합을 $S$라 하자. 정의에 의해 세로 변과 $\mathrm{h}_{i,0}$ 꼴의 변은 $\delta(S)$에 드는 것과 $K$에 드는 것이 같은 말이다. $K' = K \mathbin{\triangle} \delta(S)$에는 이런 변이 없고, (★)에 의해 $K'$도 모든 면의 변과 짝수 개씩 만난다. 면 $(i, j)$의 변 가운데 $K'$에 들 수 있는 것은 $\mathrm{h}_{i,j-1}$과 $\mathrm{h}_{i,j}$뿐이므로 $\mathrm{h}_{i,j-1} \notin K'$이면 $\mathrm{h}_{i,j} \notin K'$이다. $\mathrm{h}_{i,0} \notin K'$에서 시작하면 $K' = \emptyset$이고 $K = \delta(S)$이다.

$T = S \mathbin{\triangle} S'$이라 하면 $\delta(S) = \delta(S')$은 $\delta(T) = \emptyset$과 같은 말이다. $\delta(T) = \emptyset$이면 변의 양 끝은 함께 $T$에 들거나 함께 들지 않는다. 모든 $(i, j)$는 $(0, 0)$에서 $\mathrm{h}_{1,0}, \dots, \mathrm{h}_{i,0}$, $\mathrm{v}_{i,1}, \dots, \mathrm{v}_{i,j}$를 차례로 지나는 걸음으로 갈 수 있으므로 $T = \emptyset$이거나 $T = V$이다. 앞의 것은 $S' = S$, 뒤의 것은 $S' = V - S$이다. $\delta(\emptyset) = \delta(V) = \emptyset$이므로 역도 성립한다.

**(4)** (i) 그래프의 사이클의 (2)에 의해 닫힌 윤곽은 짝수 변 집합이고, 길이는 $3$ 이상이므로 공집합이 아니다. 사이클 $w$의 이웃한 두 꼭짓점 $(i, j)$, $(i', j')$에서 $i + j$와 $i' + j'$의 홀짝은 다르다. $w(0) = w(k)$이므로 $k$는 짝수이고 $k \ge 3$이므로 $k \ge 4$이다. 같은 항목의 (1)에 의해 $k$는 변의 개수이다.

(ii) $M$이 공집합이 아닌 짝수 변 집합이라 하자. $V' = \{v \in V : \deg_{(V, M)}(v) \ge 1\}$은 공집합이 아니고 $M$의 변의 양 끝은 $V'$에 든다. 그래프 $(V', M)$에서 모든 차수는 $0$이 아닌 짝수이므로 $2$ 이상이고, 그래프의 사이클의 (6)에 의해 사이클이 있다. 이 사이클은 $G_{a,b}$의 사이클이므로(그래프의 사이클의 (7)) 그 변의 집합 $\gamma \subseteq M$은 닫힌 윤곽이다.

둘째 문장은 $|M|$에 대한 귀납법으로 보인다. $M = \emptyset$은 닫힌 윤곽 $0$개의 합집합이다. $M \ne \emptyset$이면 위의 $\gamma$에 대하여 $M - \gamma = M \mathbin{\triangle} \gamma$는 (★)에 의해 원소가 더 적은 짝수 변 집합이다. $M - \gamma$를 나눈 것에 $\gamma$를 더하면 된다.

(iii) $M$의 부분집합인 짝수 변 집합이 $\emptyset$과 $M$뿐이면, (ii)의 닫힌 윤곽 $\gamma \subseteq M$은 공집합이 아니므로 $\gamma = M$이다. 거꾸로 $M$이 길이 $k$인 사이클 $w$의 변 집합이고 $N \subseteq M$이 공집합이 아닌 짝수 변 집합이라 하자. $w$가 지나는 꼭짓점에 붙은 $M$의 변은 두 개이고, $N$의 변은 $0$개이거나 $2$개이다. 따라서 $N$의 변이 하나라도 붙은 꼭짓점에서는 $M$의 두 변이 모두 $N$에 든다. $d_i = \{w(i - 1), w(i)\}$라 하면 $d_i$와 $d_{i+1}$은 $w(i)$에 함께 붙고 $d_k$와 $d_1$은 $w(0)$에 함께 붙으므로, $d_i$ 하나가 $N$에 들면 모두 든다. 그러므로 $N = M$이다.

**(5)** $A_\gamma$가 하나뿐이라는 것은 (2)이고, $D(\emptyset) = \emptyset \ne \gamma$이므로 $A_\gamma \ne \emptyset$이다. $\gamma_1, \dots, \gamma_m$이 서로소이면 그 합집합은 $\gamma_1 \mathbin{\triangle} \cdots \mathbin{\triangle} \gamma_m = D(A_{\gamma_1} \mathbin{\triangle} \cdots \mathbin{\triangle} A_{\gamma_m})$이고($m = 0$이면 양쪽이 $\emptyset$이다), $D$가 단사이므로 등식을 얻는다. $f \in A$이면 (4)의 (ii)에 의해 $D(A)$를 이렇게 나눌 수 있고, $f$는 $A_{\gamma_1}, \dots, A_{\gamma_m}$ 가운데 홀수 개에 들므로 적어도 하나에 든다.
:::

## 예시와 반례

:::example[두 칸짜리 상자]
$a = 2$, $b = 1$이면 $|V| = 6$, $|E| = 7$, $|F| = 2$입니다. $F$의 부분집합은 네 개이므로 짝수 변 집합도 네 개입니다. 공집합, 각 면의 네 변, 그리고 $D(F)$입니다. $D(F)$는 가운데 세로 변 $\mathrm{v}_{1,1}$을 뺀 여섯 변이고 길이 $6$인 닫힌 윤곽입니다. 두 면의 변 집합의 대칭차가 $D(F)$라는 것도 바로 보입니다. 두 집합이 함께 갖는 변이 $\mathrm{v}_{1,1}$뿐이기 때문입니다.
:::

:::example[구멍이 있는 집합]
$a = b = 3$이고 $A$가 가운데 면 $(2, 2)$를 뺀 여덟 면의 집합이라 합시다. $D(A)$는 상자의 바깥 둘레 $\gamma_1$(길이 $12$)과 가운데 면의 네 변 $\gamma_2$의 합집합입니다. $A_{\gamma_1} = F$이고 $A_{\gamma_2} = \{(2, 2)\}$이므로 $A = A_{\gamma_1} \mathbin{\triangle} A_{\gamma_2}$입니다. 면 $(2, 2)$는 두 윤곽에 모두 둘러싸이지만 $A$에는 들지 않습니다.
:::

:::counterexample[나누는 방법은 하나가 아닐 수 있다]
$a = b = 2$이고 $A = \{(1, 1), (2, 2)\}$라 합시다. $D(A)$는 두 면의 여덟 변이고, 꼭짓점 $(1, 1)$에서는 네 변이 만납니다. 두 면의 둘레로 나누면 길이 $4$인 닫힌 윤곽 두 개입니다. 이 여덟 변을 한 번씩 지나는 걸음도 있지만 $(1, 1)$을 두 번 지나므로 사이클이 아니고, $D(A)$는 닫힌 윤곽이 아닙니다. $a = b = 3$이고 $A = \{(1, 2), (2, 1), (2, 3), (3, 2)\}$이면 네 면의 둘레로 나눌 수도 있고, 가운데 면 $(2, 2)$의 둘레와 나머지 열두 변의 닫힌 윤곽으로 나눌 수도 있습니다.
:::

## 확인 질문

:::check[짝수 변 집합이면서 δ(S) 꼴이기도 한 공집합이 아닌 변 집합이 있는가?]
있습니다. $a = b = 1$이면 네 변 전체의 집합 $E$는 하나뿐인 면의 둘레이므로 짝수 변 집합입니다. $S = \{(0, 0), (1, 1)\}$이면 네 변의 양 끝 가운데 정확히 하나가 $S$에 들므로 $E = \delta(S)$입니다.
:::

:::check[상자 G의 짝수 변 집합은 모두 몇 개인가?]
$2^{ab}$개입니다. (2)에 의해 $F$의 부분집합과 하나씩 대응하고 $|F| = ab$이기 때문입니다. (3)에 의해 모든 면과 짝수 개씩 만나는 변 집합은 $V$의 부분집합을 둘씩 짝지은 것만큼, 곧 $2^{(a+1)(b+1)-1}$개입니다. 두 수의 곱은 $2^{|E|}$입니다.
:::
