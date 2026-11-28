---
title: 연결 성분의 예
title_en: Examples of Connected Components
aliases: [성분의 예, connected components examples]
kind: proposition
field: topology
msc: ["54D05"]
level: undergrad
summary: 이산위상과 밀착위상, 실수의 연결 부분집합에서 한 점을 뺀 집합, 정수, 유리수, 무리수, 아래끝 위상의 실수에서 연결 성분을 구한다. 실수에서 한 점을 빼면 연결 성분이 정확히 둘이고, 유리수와 무리수와 아래끝 위상에서는 연결 성분이 모두 한 점 집합이지만 그 한 점 집합은 열린집합이 아니다.
requires: [set, subset, set-operations, real-number-arithmetic, real-order-axioms, order-properties-of-reals, rational-and-irrational-numbers, rationals-are-dense, interval, basis-for-a-topology, topology-examples, subspace-topology, open-and-closed-sets-of-reals, standard-topology-on-reals, metric-subspace-topology, lower-limit-topology, connected-space, connected-subsets-of-reals, connected-component]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Connectedness 절: 예 (content/connectedness.tex:13–15), 예 (29–35), 예 discrete-connectedness (36–39), Proposition 과 증명 (134–139); Connected components and path-connected components 절: 첫 문단 (205), 예 (235–241); Basis for a topology 절의 예 lower-limit-topology (content/topological-spaces.tex:165–172); Proofs of lifting lemmas 절, Lemma homotopy-lifting-lemma 의 증명 (content/homotopy.tex:479)"
    checked: original
    note: "(5)의 ℚ 는 출처의 예(235–241: ℚ 의 연결 성분은 한 점 집합이고, 두 점 x < y 를 가진 부분집합은 그 사이의 무리수 r 로 갈린다. ℚ 의 위상이 이산위상이 아니므로 성분 {x} 는 열려 있지 않다)와 같은 대상을 같은 방법으로 보인 것이다. 출처는 '성분 {x} 는 어느 x 에서도 열려 있지 않다'의 근거로 ℚ 의 위상이 이산위상이 아니라는 것만 들고, 이 항목은 모든 유리수 x 에서 {x} 가 열려 있지 않음을 유리수의 조밀성으로 보인다. (3)은 출처의 예(13–15: (−2, −1) ∪ (1, 2) 는 분리를 갖는다)와 연결 성분 절 첫 문단(205: 그 집합에는 연결인 (−2, −1) 과 (1, 2) 가 있다)과 같은 발상이고, 출처 Proposition(134–139)의 증명은 ℝ 에서 한 점 f(p) 를 뺀 ℝ − {f(p)} 가 연결이 아니라는 것을 쓴다. (1)의 이산위상은 출처의 예 discrete-connectedness(36–39)와 같은 대상이다. 출처 38줄의 'more than two points' 는 위상수학 입문의 connected-space 메모에 적힌 대로 서로 다른 두 점이 있으면 성립하는 논증이다. 예시 '두 열린구간의 합집합'의 집합은 출처 예(13–15)의 (−2, −1) ∪ (1, 2) 와 같은 꼴이다. 출처의 예(29–35: 무리수 a 를 하나 잡아 ℚ 를 a 보다 작은 쪽과 큰 쪽으로 가르므로 ℚ 는 연결이 아니다)는 (5)의 증명이 두 유리수 사이의 무리수로 가르는 단계와 같은 발상이다. (6)의 ℝ_l 은 출처의 예 lower-limit-topology(topological-spaces.tex:165–172)가 정의하는 위상과 같다. 출처는 올림 보조정리의 증명(homotopy.tex:479)에서 이산공간인 올의 연결 성분이 한 점이라는 것을 증명 없이 쓰고, (1)이 그 사실이다."
  - ref: stacks-project-topology
    loc: "Connected components 절: Definition 04MC 뒤 문단 (topology.tex:791–794)"
    checked: original
    note: "출처는 이산공간의 연결 성분이 모두 한 점 집합이라는 것('A discrete space is totally disconnected')과, ℚ ⊂ ℝ 의 연결 성분이 모두 한 점 집합이지만 ℚ 가 이산공간이 아니라는 것을 증명 없이 적는다. (1)과 (5)의 ℚ 가 같은 대상이다."
  - ref: lebl-basic-analysis
    loc: "7.2.2절 Example 7.2.15 (p.268), Example 7.2.17 (p.269); 7.2.4절 연습문제 7.2.4, 7.2.5 (p.272)"
    checked: original
    note: "연습문제 7.2.5(ℚ 의 서로 다른 두 점 x, y 마다 x ∈ U, y ∈ V 이고 ℚ 를 서로소로 덮는 열린집합 U, V 가 있음을 보이라. 출처는 이것을 totally separated 라 부른다)는 (5)의 ℚ 와 같은 대상이고, (5)의 증명의 무리수로 가르는 단계와 같은 발상이다. 연습문제 7.2.4(이산 거리를 준 공집합이 아닌 거리공간이 연결인 것은 원소가 하나일 때)는 (1)과 같은 대상이다. Example 7.2.15(p.268: S ⊂ ℝ 의 두 점 x < y 사이에 S 에 들지 않는 z 가 있으면 (−∞, z) ∩ S 와 (z, ∞) ∩ S 로 갈려 S 는 연결이 아니다)는 (3)에서 빠진 점 p 의 왼쪽 L 과 오른쪽 R 로 가르는 것과 같은 발상이다. Example 7.2.17(p.269: 이산 거리를 준 두 점 공간 {a, b} 에서 공 B(a, 2) = {a, b} 는 연결이 아니다)은 (1)의 이산위상과 같은 대상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(공집합인 공간과 Stacks 의 약속 차이, ℝ 의 열린집합의 성분의 꼴, 성분을 점마다 고르지 않는 정의). 독립 검토 없음."
added: 2026-11-28
---

:::statement
연결공간과 연결 부분집합은 [[connected-space|연결공간]]의 것이고, 연결 성분과 연결 성분 전체의 집합은 [[connected-component|연결 성분]]의 것이다. 이산위상과 밀착위상은 [[topology-examples]]의 것이다. $\mathbb{R}$에는 보통 위상([[standard-topology-on-reals]]의 (5))을, $\mathbb{R}$의 부분집합에는 그 부분공간 위상([[metric-subspace-topology]]의 (2))을 준다. $\mathbb{R}_l$은 [[lower-limit-topology]]의 아래끝 위상을 준 $\mathbb{R}$이다. 유리수, 무리수, $\mathbb{Q}$는 [[rational-and-irrational-numbers]]의 것이다. 아래에서 $(X, \mathcal{T})$는 위상공간이다.

1. (이산위상) $\mathcal{T}$가 이산위상 $\mathscr{P}(X)$이면, 모든 $x \in X$에서 $x$를 포함하는 연결 성분은 $\{x\}$이다. 따라서 $X$의 연결 성분 전체의 집합은 $\{\{x\} : x \in X\}$이다.
2. (밀착위상) $X \ne \emptyset$이고 $\mathcal{T}$가 밀착위상 $\{\emptyset, X\}$이면, 모든 $x \in X$에서 $x$를 포함하는 연결 성분은 $X$이다.
3. (실수의 연결 부분집합에서 한 점을 빼기) $S$가 $\mathbb{R}$의 연결 부분집합이고 $p \in S$라 하자.
   $$
   \begin{gathered} L = \{x \in S : x < p\}, \\ R = \{x \in S : p < x\} \end{gathered}
   $$
   로 두면 $S - \{p\} = L \cup R$이고 $L \cap R = \emptyset$이며, $L$과 $R$은 $\mathbb{R}$의 연결 부분집합이고 $S - \{p\}$에서 열린집합이다.
   - (i) $L \ne \emptyset$이고 $R \ne \emptyset$이면 $S - \{p\}$는 연결이 아니고, $S - \{p\}$의 연결 성분 전체의 집합은 $\{L, R\}$이며 $L \ne R$이다. 곧 $S - \{p\}$의 연결 성분은 정확히 $L$과 $R$ 둘이다.
   - (ii) $L = \emptyset$이거나 $R = \emptyset$이면 $S - \{p\}$는 연결이다.
   - (iii) 특히 모든 실수 $p$에 대하여 $\mathbb{R} - \{p\}$의 연결 성분은 정확히 $\{x \in \mathbb{R} : x < p\}$와 $\{x \in \mathbb{R} : p < x\}$ 둘이다.
4. (정수) $\mathbb{Z}$에서 정수 $n$을 포함하는 연결 성분은 $\{n\}$이고, $\{n\}$은 $\mathbb{Z}$에서 열린집합이다.
5. (유리수와 무리수) $Q$가 $\mathbb{Q}$이거나 무리수 전체의 집합 $\mathbb{R} - \mathbb{Q}$라 하자. $x \in Q$이면 $Q$에서 $x$를 포함하는 연결 성분은 $\{x\}$이고, $\{x\}$는 $Q$에서 열린집합이 아니다. 곧 연결 성분은 열린집합이 아닐 수 있다.
6. (아래끝 위상) $S \subseteq \mathbb{R}$이 $\mathbb{R}_l$의 연결 부분집합인 것은 정확히 $S$에 서로 다른 두 점이 없을 때이다. 따라서 모든 $x \in \mathbb{R}$에서 $\mathbb{R}_l$의 $x$를 포함하는 연결 성분은 $\{x\}$이고, $\{x\}$는 $\mathbb{R}_l$에서 열린집합이 아니다.
:::

:::english
Connected spaces and connected subsets are as in the entry on connected spaces, and connected components and the set of all connected components are as in the entry on connected components. The discrete and indiscrete topologies are as in the entry on examples of topologies. $\mathbb{R}$ has the standard topology, and subsets of $\mathbb{R}$ have its subspace topology. $\mathbb{R}_l$ is $\mathbb{R}$ with the lower limit topology. Rational numbers, irrational numbers and $\mathbb{Q}$ are as in the entry on rational and irrational numbers. Below, $(X, \mathcal{T})$ is a topological space.

1. (Discrete topology) If $\mathcal{T}$ is the discrete topology $\mathscr{P}(X)$, then for every $x \in X$ the connected component containing $x$ is $\{x\}$. Hence the set of all connected components of $X$ is $\{\{x\} : x \in X\}$.
2. (Indiscrete topology) If $X \ne \emptyset$ and $\mathcal{T}$ is the indiscrete topology $\{\emptyset, X\}$, then for every $x \in X$ the connected component containing $x$ is $X$.
3. (Removing a point from a connected subset of the reals) Let $S$ be a connected subset of $\mathbb{R}$ and $p \in S$. Put
   $$
   \begin{gathered} L = \{x \in S : x < p\}, \\ R = \{x \in S : p < x\}. \end{gathered}
   $$
   Then $S - \{p\} = L \cup R$ and $L \cap R = \emptyset$, and $L$ and $R$ are connected subsets of $\mathbb{R}$ that are open in $S - \{p\}$.
   - (i) If $L \ne \emptyset$ and $R \ne \emptyset$, then $S - \{p\}$ is not connected, the set of all connected components of $S - \{p\}$ is $\{L, R\}$, and $L \ne R$. That is, the connected components of $S - \{p\}$ are exactly the two sets $L$ and $R$.
   - (ii) If $L = \emptyset$ or $R = \emptyset$, then $S - \{p\}$ is connected.
   - (iii) In particular, for every real number $p$ the connected components of $\mathbb{R} - \{p\}$ are exactly the two sets $\{x \in \mathbb{R} : x < p\}$ and $\{x \in \mathbb{R} : p < x\}$.
4. (Integers) In $\mathbb{Z}$, the connected component containing an integer $n$ is $\{n\}$, and $\{n\}$ is open in $\mathbb{Z}$.
5. (Rationals and irrationals) Let $Q$ be $\mathbb{Q}$ or the set $\mathbb{R} - \mathbb{Q}$ of all irrational numbers. If $x \in Q$, then the connected component of $Q$ containing $x$ is $\{x\}$, and $\{x\}$ is not open in $Q$. That is, connected components need not be open.
6. (Lower limit topology) A subset $S \subseteq \mathbb{R}$ is a connected subset of $\mathbb{R}_l$ exactly when $S$ has no two distinct points. Hence for every $x \in \mathbb{R}$ the connected component of $\mathbb{R}_l$ containing $x$ is $\{x\}$, and $\{x\}$ is not open in $\mathbb{R}_l$.
:::

## 직관

연결 성분을 구하는 방법은 거의 늘 같습니다. 먼저 점을 품는 연결 부분집합을 하나 찾아 성분이 그것을 포함한다는 것을 보이고, 다음에 공간을 가르는 두 열린집합을 찾아 성분이 그 한쪽에 갇힌다는 것을 보입니다. 아래쪽 경계와 위쪽 경계가 만나면 성분이 정해집니다. $\mathbb{R} - \{p\}$에서는 두 반직선이 연결이고 서로를 가르므로 성분은 그 둘입니다.

성분이 한 점으로 줄어드는 것은 서로 다른 두 점을 품는 연결 부분집합이 없을 때입니다. $\mathbb{Q}$에서는 두 유리수 사이에 늘 무리수가 있어 그 무리수에서 집합이 끊어지고, $\mathbb{R}_l$에서는 반열린 반직선 $\{t : v \le t\}$가 열려 있으면서 닫혀 있어서 두 점을 떼어 놓습니다. 그런데 이 공간들에서 한 점 집합은 열린집합이 아닙니다. 그래서 공간이 한 점짜리 성분들로 나뉘어도 이산위상과는 다를 수 있습니다. 이산위상에서는 성분이 한 점이고 한 점 집합이 열려 있습니다.

(3)은 연결인 실수 집합에서 한 점을 뺐을 때 몇 조각이 남는지를 셉니다. 뺀 점의 양쪽에 모두 점이 남으면 두 조각이고, 한쪽이 비면 한 조각이거나 아무것도 남지 않습니다. 예를 들어 $[0, 1]$에서 $1/2$를 빼면 두 조각, $0$을 빼면 한 조각이 남고, $\{p\}$에서 $p$를 빼면 공집합이 남습니다.

## 증명

:::idea
성분이 어떤 연결 부분집합을 포함한다는 것은 [[connected-component]]의 (1)에서, 성분이 어떤 집합 안에 갇힌다는 것은 공간을 가르는 두 열린집합과 [[connected-space]]의 (4)에서 얻는다. 한 점 집합이 열려 있지 않다는 것은 그 점 둘레의 열린구간이나 반열린구간에 다른 점이 있다는 것으로 보인다.
:::

:::hint
(3)에서 $L$이 사이의 점을 모두 갖는다는 것을 확인하고, $L$이 열린 반직선 $\{x : x < p\}$와 $S - \{p\}$의 교집합이라는 것을 보세요.
:::

:::hint
(5)에서 $Q$의 연결 부분집합이 서로 다른 두 점 $u < v$를 가지면, 그 사이에 $Q$에 속하지 않는 실수가 있습니다. [[connected-subsets-of-reals]]의 (1)은 무엇을 말합니까?
:::

:::proof
아래에서 "연결 (2)"처럼 쓴 것은 [[connected-space]]의 번호이고, "성분 (1)"처럼 쓴 것은 [[connected-component]]의 번호이며, "실수 연결 (1)"은 [[connected-subsets-of-reals]]의 번호이다.

**(1).** $x \in X$이고 $C$가 $x$를 포함하는 연결 성분이라 하자. 성분 (1)에 의해 $x \in C$이고 $C$는 연결 부분집합이다. 연결 (5)의 (iii)에 의해 $C$에는 서로 다른 두 점이 없으므로 $y \in C$이면 $y = x$이다. 따라서 $C = \{x\}$이다. 연결 성분 전체의 집합은 정의에 의해 $x \in X$마다 $x$를 포함하는 성분을 모은 집합족이므로 $\{\{x\} : x \in X\}$이다.

**(2).** 연결 (5)의 (ii)에 의해 $X$는 연결공간이고 $X \ne \emptyset$이므로, 성분 (7)에 의해 연결 성분 전체의 집합은 $\{X\}$이다. $x \in X$이면 성분 (4)에 의해 $x$를 원소로 갖는 성분은 $x$를 포함하는 성분 하나뿐이고, $X$가 $x$를 원소로 갖는 성분이므로 $x$를 포함하는 성분은 $X$이다.

**(3).** 실수 연결 (1)에 의해 $S$는 사이의 점을 모두 갖는다.

$S - \{p\} = L \cup R$. $x \in S - \{p\}$이면 $x \ne p$이므로 [[real-order-axioms]]의 (W1)에 의해 $x < p$이거나 $p < x$이고, $x \in L$이거나 $x \in R$이다. 거꾸로 $L$과 $R$의 원소는 $S$에 속하고, (W1)에 의해 $x < p$이거나 $p < x$인 $x$는 $p$와 다르므로 $S - \{p\}$에 속한다.

$L \cap R = \emptyset$. $x \in L \cap R$이면 $x < p$이고 $p < x$인데, (W1)에 의해 이 둘은 함께 성립하지 않는다.

$L$은 연결이다. $x$, $z \in L$이고 $y$가 실수이며 $x < y < z$라 하자. $x$, $z \in S$이므로 $y \in S$이고, $y < z$와 $z < p$에서 (W2)에 의해 $y < p$이다. 따라서 $y \in L$이다. 곧 $L$은 사이의 점을 모두 갖고, 실수 연결 (1)에 의해 $\mathbb{R}$의 연결 부분집합이다. $R$도 같다. $x$, $z \in R$이고 $x < y < z$이면 $y \in S$이고, $p < x$와 $x < y$에서 (W2)에 의해 $p < y$이므로 $y \in R$이다.

$L$과 $R$은 $S - \{p\}$에서 열려 있다. $O_1 = \{x \in \mathbb{R} : x < p\}$, $O_2 = \{x \in \mathbb{R} : p < x\}$는 [[open-and-closed-sets-of-reals]]의 (1)에 의해 $\mathbb{R}$의 열린집합이다. $L = O_1 \cap (S - \{p\})$이고 $R = O_2 \cap (S - \{p\})$이다($S - \{p\}$의 원소 $x$가 $L$에 속하는 것은 정확히 $x < p$일 때이다). 부분공간 위상의 정의([[subspace-topology]])에 의해 $L$과 $R$은 $S - \{p\}$에서 열린집합이다.

(i). $L \ne \emptyset$, $R \ne \emptyset$이라 하자. 위에서 보인 것에 의해 $(L, R)$는 $S - \{p\}$의 분리이므로 $S - \{p\}$는 연결이 아니다. $x \in L$이고 $K$가 $S - \{p\}$에서 $x$를 포함하는 성분이라 하자. 연결 (3)에 의해 $L$은 $S - \{p\}$의 연결 부분집합이고 $x \in L$이므로 성분 (1)에 의해 $L \subseteq K$이다. 또 $K$는 $S - \{p\}$의 연결 부분집합이므로, 공간 $S - \{p\}$에서 연결 (4)의 (ii)에 의해 $K \subseteq L$이거나 $K \subseteq R$이다. $K \subseteq R$이면 $x \in K$이므로 $x \in L \cap R = \emptyset$이 되어 모순이다. 따라서 $K \subseteq L$이고 $K = L$이다. 같은 방법으로 $x \in R$이면 $x$를 포함하는 성분은 $R$이다. $S - \{p\} = L \cup R$이므로 모든 성분은 $L$이거나 $R$이고, $L$과 $R$은 각각 그 점을 포함하는 성분이므로 연결 성분 전체의 집합은 $\{L, R\}$이다. $L = R$이면 $L = L \cap R = \emptyset$이 되어 $L \ne \emptyset$에 어긋나므로 $L \ne R$이다.

(ii). $L = \emptyset$이면 $S - \{p\} = R$이고, $R = \emptyset$이면 $S - \{p\} = L$이다. 어느 경우에도 $S - \{p\}$는 $\mathbb{R}$의 연결 부분집합이므로 연결 (3)에 의해 연결공간이다.

(iii). 실수 연결 (3)에 의해 $\mathbb{R}$은 $\mathbb{R}$의 연결 부분집합이다. $S = \mathbb{R}$로 두면 $L = \{x \in \mathbb{R} : x < p\}$, $R = \{x \in \mathbb{R} : p < x\}$이다. [[order-properties-of-reals]]의 (5)의 (ii)에 의해 $0 < 1$이므로, 같은 항목 (3)의 (i)에 의해 $p - 1 < p$이고 $p < p + 1$이다($p - (p - 1) = 1$, $(p + 1) - p = 1$은 [[real-number-arithmetic]]의 계산). 따라서 $L \ne \emptyset$, $R \ne \emptyset$이고 (i)이 성립한다.

**(4).** [[metric-subspace-topology]]의 (4)의 (i)에 의해 $\mathbb{Z}$의 위상은 이산위상이다. (1)에 의해 $n$을 포함하는 성분은 $\{n\}$이고, 이산위상에서 $\{n\}$은 열린집합이다.

**(5).** $x \in Q$이고 $K$가 $Q$에서 $x$를 포함하는 성분이라 하자. 성분 (1)에 의해 $x \in K$이고 $K$는 $Q$의 연결 부분집합이며, 연결 (3)에 의해 $K$는 $\mathbb{R}$의 연결 부분집합이다. $K$에 $x$와 다른 점 $y$가 있다고 하자. (W1)에 의해 $x < y$이거나 $y < x$이므로, $u < v$인 $K$의 두 점 $u$, $v$가 있다. $Q = \mathbb{Q}$이면 [[open-and-closed-sets-of-reals]]의 (6)의 (i)에 의해 $u < z < v$인 무리수 $z$가 있고, $Q = \mathbb{R} - \mathbb{Q}$이면 [[rationals-are-dense]]의 (2)에 의해 $u < z < v$인 유리수 $z$가 있다. 어느 경우에도 $z \notin Q$이다. 실수 연결 (1)에 의해 $K$는 사이의 점을 모두 가지므로 $z \in K \subseteq Q$이고, 이것은 모순이다. 따라서 $K = \{x\}$이다.

$\{x\}$가 $Q$에서 열린집합이라 하자. [[metric-subspace-topology]]의 (3)에 의해 $x \in I$이고 $I \cap Q \subseteq \{x\}$인 열린구간 $I$가 있다. [[interval]]의 기호에 의해 $I = (a, b)$인 실수 $a < b$가 있고 $a < x < b$이다. $Q = \mathbb{Q}$이면 [[rationals-are-dense]]의 (2)에 의해 $x < w < b$인 유리수 $w$가 있고, $Q = \mathbb{R} - \mathbb{Q}$이면 [[open-and-closed-sets-of-reals]]의 (6)의 (i)에 의해 $x < w < b$인 무리수 $w$가 있다. 어느 경우에도 $w \in Q$이고, $a < x < w < b$이므로 (W2)에 의해 $w \in I$이며, $x < w$이므로 (W1)에 의해 $w \ne x$이다. 곧 $w \in I \cap Q$이지만 $w \notin \{x\}$이어서 모순이다. 따라서 $\{x\}$는 $Q$에서 열린집합이 아니다.

**(6).** $S$에 서로 다른 두 점이 없으면 연결 (5)의 (i)에 의해 $S$는 $\mathbb{R}_l$의 연결 부분집합이다. 거꾸로 $S$에 서로 다른 두 점이 있다고 하자. (W1)에 의해 $u < v$인 $S$의 두 점 $u$, $v$가 있다. $U = \{t \in \mathbb{R} : t < v\}$, $V = \{t \in \mathbb{R} : v \le t\}$는 [[lower-limit-topology]]의 (3)에 의해 $\mathbb{R}_l$의 열린집합이다. [[order-properties-of-reals]]의 (1)의 (iii)에 의해 모든 실수 $t$는 $t < v$이거나 $v \le t$이므로 $S \subseteq U \cup V$이고, 같은 (1)의 (i)에 의해 $t < v$와 $v \le t$는 함께 성립하지 않으므로 $U \cap V \cap S = \emptyset$이다. $u \in U \cap S$이고 $v \in V \cap S$이다($v \le v$). 연결 (2)에 의해 $S$는 $\mathbb{R}_l$의 연결 부분집합이 아니다.

$x \in \mathbb{R}$이고 $K$가 $\mathbb{R}_l$의 $x$를 포함하는 성분이라 하자. 성분 (1)에 의해 $x \in K$이고 $K$는 연결 부분집합이므로, 위에서 보인 것에 의해 $K$에는 서로 다른 두 점이 없고 $K = \{x\}$이다.

$\{x\}$가 $\mathbb{R}_l$에서 열린집합이라 하자. [[lower-limit-topology]]의 (1)에 의해 $\mathbb{R}_l$의 위상은 $\mathcal{B}_l$이 생성한 위상 $\mathcal{T}_{\mathcal{B}_l}$이고, [[basis-for-a-topology]]의 생성된 위상의 정의에 의해 $x \in B$이고 $B \subseteq \{x\}$인 $B \in \mathcal{B}_l$이 있다. $B = [a, b)$인 실수 $a < b$가 있으므로 $a \le x < b$이다. $m = (x + b)/2$로 두면 [[order-properties-of-reals]]의 (8)에 의해 $x < m < b$이고, $a \le x < m$이므로 (1)의 (v)에 의해 $a \le m$이다. 따라서 $m \in [a, b) = B \subseteq \{x\}$이고 $m = x$인데, $x < m$이므로 (W1)에 어긋난다. 따라서 $\{x\}$는 $\mathbb{R}_l$에서 열린집합이 아니다.
:::

## 예시와 반례

:::example[두 열린구간의 합집합]
$X = (0, 1) \cup (2, 3)$의 연결 성분을 구합니다. $X$는 $\mathbb{R}$의 연결 부분집합이 아니므로 (3)을 바로 쓸 수 없지만 같은 방법이 통합니다. $(0, 1)$과 $(2, 3)$은 구간이므로 [[connected-subsets-of-reals]]의 (2)에 의해 연결이고, 둘은 서로소이며($x < 1$이고 $2 < x$인 실수는 없습니다), 각각 열린 반직선 $\{x : x < 2\}$와 $\{x : 1 < x\}$와 $X$의 교집합이므로 $X$에서 열려 있습니다. $1/2$를 포함하는 성분은 $(0, 1)$을 포함하고, [[connected-space]]의 (4)의 (ii)에 의해 두 열린집합의 한쪽에 갇히므로 $(0, 1)$과 같습니다. 같은 방법으로 성분은 정확히 $(0, 1)$과 $(2, 3)$ 둘입니다.
:::

:::example[닫힌구간에서 한 점을 빼기]
$S = [0, 1]$은 [[connected-subsets-of-reals]]의 (2)에 의해 연결입니다. $p = 1/2$이면 $L = [0, 1/2)$, $R = (1/2, 1]$은 둘 다 공집합이 아니므로 (3)의 (i)에 의해 $S - \{1/2\}$의 성분은 이 둘입니다. $p = 0$이면 $L = \emptyset$이고 $R = (0, 1]$이므로 (3)의 (ii)에 의해 $S - \{0\} = (0, 1]$은 연결입니다. 빼는 점이 끝점인지 아닌지에 따라 남는 조각의 수가 다릅니다.
:::

:::counterexample[성분이 모두 한 점이어도 이산위상이 아닌 예]
(1)의 이산위상과 (5)의 $\mathbb{Q}$는 둘 다 성분이 모두 한 점 집합입니다. 그러나 $\mathbb{Q}$의 위상은 이산위상이 아닙니다. (5)에 의해 $\{0\}$은 $\mathbb{Q}$에서 열려 있지 않기 때문입니다. 성분이 무엇인지는 위상을 정하지 못합니다.
:::

## 확인 질문

:::check[$\{0\} \cup [1, 2]$의 연결 성분은 무엇인가?]
$\{0\}$과 $[1, 2]$입니다. $\{0\} = \{0\} \cup [1, 2]$와 열린 반직선 $\{x : x < 1\}$의 교집합이고, $[1, 2]$는 $\{x : 0 < x\}$와의 교집합이므로 둘 다 $\{0\} \cup [1, 2]$에서 열려 있고, 서로소이며 합집합이 전체입니다. $\{0\}$은 한 점 집합이라 연결이고 $[1, 2]$는 구간이라 연결이므로, (3)의 증명과 같은 방법으로 각 점의 성분은 그 점이 속한 쪽과 같습니다. 한 점짜리 성분 $\{0\}$은 이 공간에서 열린집합입니다.
:::

:::check[$S$가 $\mathbb{R}$의 연결 부분집합이고 $p \in S$일 때, $S - \{p\}$의 연결 성분이 셋 이상일 수 있는가?]
그럴 수 없습니다. (3)에 의해 $S - \{p\} = L \cup R$입니다. $L$과 $R$이 둘 다 공집합이 아니면 (3)의 (i)에 의해 성분은 정확히 둘이고, 한쪽이 공집합이면 (3)의 (ii)에 의해 $S - \{p\}$는 연결이므로 [[connected-component]]의 (7)에 의해 성분은 하나이거나($S - \{p\} \ne \emptyset$일 때) 없습니다($S = \{p\}$일 때).
:::
