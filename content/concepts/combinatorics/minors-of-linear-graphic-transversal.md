---
title: 선형, 그래프, 횡단 매트로이드의 마이너
title_en: Minors of Vector, Graphic, and Transversal Matroids
aliases: [선형 매트로이드의 마이너, 그래프 매트로이드의 마이너, 횡단 매트로이드의 마이너, 선형 매트로이드의 축약, minors of vector matroids, minors of graphic matroids, minors of transversal matroids]
kind: proposition
field: combinatorics
msc: ["05B35"]
level: undergrad
summary: 선형 매트로이드에서 축약은 고른 벡터들이 생성하는 부분공간을 0 으로 보내는 선형사상을 거친 것이다. 그래서 표현 가능한 매트로이드의 마이너는 같은 체 위에서 표현 가능하다. 그래프 매트로이드에서 삭제는 변을 지우는 것이고 축약의 랭크는 연결 성분의 개수로 적힌다. 횡단 매트로이드의 제한은 횡단 매트로이드이지만 축약은 아닐 수 있다.
requires: [set, subset, set-operations, function, function-composition, injective-surjective-bijective, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, graph, subgraph, components-of-a-graph, matroid, bases-of-a-matroid, rank-function-of-a-matroid, closure-in-a-matroid, loops-and-parallel-elements, vector-matroid, graphic-matroid, graphic-matroid-is-linear, transversal-matroid, minors-of-a-matroid]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.5 A few structural results, Minors, p.117; Obstructions to representability, p.118"
    checked: original
    note: "(1)과 (2)에 해당하는 말이 증명 없이 있다. 그래프의 축약은 변의 두 끝을 합친 그래프로 적혀 있고, 그 그래프에는 겹친 변이 생길 수 있다. 횡단 매트로이드에 관해서는 'Transversal matroids are closed under contraction, but not deletion.' 이라고 적혀 있다. 이 항목의 (3)은 횡단 매트로이드가 제한과 삭제에 닫혀 있고 축약에는 닫혀 있지 않다는 것을 증명한다. p.118 의, 원소가 둘인 체 위에서 표현 가능한 것이 U_{2,4} 와 동형인 마이너가 없는 것과 같다는 말은 확인 질문 '$U_{2,4}$를 마이너로 갖는 매트로이드는 $\\mathbb{Z}_2$ 위에서 표현 가능한가?'의 결론을 포함한다."
  - ref: ardila-geometry-of-geometries
    loc: "2. Matroids, p.3 (선형 매트로이드의 제한과 축약)"
    checked: original
    note: "축약이 부분공간으로 나눈 몫공간에서 얻는 선형 매트로이드라고 적는다. 여기서는 몫공간 대신 핵이 그 부분공간인 선형사상을 쓴다."
  - ref: nelson-matroid-lean
    loc: "Matroid/Representation/Minor.lean:34 (축약), 37 (삭제), 43 (마이너); Matroid/Graphic.lean:176 (변의 삭제), 180 (변의 축약)"
    checked: original
    note: "표현 가능한 매트로이드의 축약, 삭제, 마이너가 표현 가능하다는 형식 증명이다. (1)에 해당한다. Graphic.lean 의 두 줄은 그래프의 삭제와 축약이 매트로이드의 삭제와 축약에 맞는다는 것이다. 그 라이브러리의 그래프는 겹친 변과 고리를 허락한다. (2)의 (iii)은 겹친 변을 허락하지 않는 그래프에 관한 말이다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "5.1 Deletion and Contraction, p.15–16; 6.1, p.22"
    checked: original
    note: "벡터의 삭제는 나머지 벡터로, 축약은 축약하는 벡터가 생성하는 부분공간으로 나눈 몫공간의 상으로 표현된다고 적고, 표현 가능한 매트로이드의 마이너가 표현 가능하다는 것을 거기서 얻는다((1)). 그래프 매트로이드의 삭제는 변의 삭제라고 적는다((2)의 (i)). p.22 에는 U_{2,4} 와 원소가 둘인 체에 관한 마이너의 조건도 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드와 독립은 [[matroid]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 고리와 평행은 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]], 제한 $M|_F$, 삭제 $M - A$, 축약 $M/A$, 마이너는 [[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 것이다. 선형 매트로이드 $M(v)$, $\operatorname{span}_K v(A)$, 표현 가능은 [[vector-matroid|선형 매트로이드]], 그래프 매트로이드 $M(G)$는 [[graphic-matroid|그래프 매트로이드]], 횡단 매트로이드 $M[\mathcal{A}]$와 배정은 [[transversal-matroid|횡단 매트로이드]]의 것이다. $K$-선형사상과 핵 $\operatorname{Ker}$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 연결 성분 전체의 집합 $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 함수 $v$의 정의역을 부분집합 $F$로 좁힌 함수를 $v|_F$로 쓴다. 다음이 성립한다.

1. (선형 매트로이드) $K$는 [[field|체]], $V$는 $K$ 위의 유한차원 벡터공간, $E$는 [[finite-set|유한집합]], $v : E \to V$는 함수이고 $A \subseteq E$라 하자.
   - (i) $F \subseteq E$이면 $M(v)|_F = M(v|_F)$이다.
   - (ii) $\operatorname{Ker} T = \operatorname{span}_K v(A)$인, $V$에서 $K$ 위의 어떤 유한차원 벡터공간으로의 $K$-선형사상 $T$가 있다. 이런 $T$마다 $M(v)/A = M\bigl((T \circ v)|_{E-A}\bigr)$이다.
   - (iii) $K$ 위에서 표현 가능한 매트로이드의 마이너는 $K$ 위에서 표현 가능하다.
2. (그래프 매트로이드) $G = (V, E)$는 [[graph|그래프]]이고 $F \subseteq E$라 하자.
   - (i) $M(G) - F = M((V, E - F))$이다.
   - (ii) $X \subseteq E - F$이면 $M(G)/F$에서 $X$의 랭크는
     $$
     |\mathcal{C}_{(V, F)}| - |\mathcal{C}_{(V, F \cup X)}|
     $$
     이다. $M(G)/F$는 모든 체 위에서 표현 가능하다.
   - (iii) $M(G)/F$가 어떤 그래프의 그래프 매트로이드와도 동형이 아닐 수 있다. $G$의 꼭짓점이 $1$, $2$, $3$이고 변이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$이며 $F = \{\{1, 2\}\}$일 때 그렇다.
3. (횡단 매트로이드) $E$는 유한집합이고 $\mathcal{A} = (A_1, \dots, A_m)$은 $E$의 부분집합의 열이라 하자.
   - (i) $F \subseteq E$이면 $M[\mathcal{A}]|_F = M[(A_1 \cap F, \dots, A_m \cap F)]$이다. 따라서 횡단 매트로이드의 제한과 삭제는 횡단 매트로이드이다.
   - (ii) 횡단 매트로이드의 축약은 횡단 매트로이드가 아닐 수 있다. $E = \{0, 1, 2, 3, 4, 5, 6\}$, $A_1 = \{0, 1, 2\}$, $A_2 = \{0, 3, 4\}$, $A_3 = \{0, 5, 6\}$일 때 $M[\mathcal{A}]/\{0\}$은 어떤 $\mathcal{D}$의 $M[\mathcal{D}]$와도 같지 않다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Matroids and independent sets, the rank $r_M$, loops and parallel elements, the restriction $M|_F$, the deletion $M - A$, the contraction $M/A$ and minors are as in their entries. The vector matroid $M(v)$, $\operatorname{span}_K v(A)$ and representability, the graphic matroid $M(G)$, and the transversal matroid $M[\mathcal{A}]$ and assignments are as in their entries. $K$-linear maps and the kernel $\operatorname{Ker}$ are as in the entry on linear maps over a field, and the set $\mathcal{C}_G$ of all connected components is as in the entry on components of a graph. The function obtained from $v$ by narrowing its domain to a subset $F$ is written $v|_F$. The following hold.

1. (Vector matroids) Let $K$ be a field, $V$ a finite-dimensional vector space over $K$, $E$ a finite set, $v : E \to V$ a function, and $A \subseteq E$.
   - (i) If $F \subseteq E$, then $M(v)|_F = M(v|_F)$.
   - (ii) There is a $K$-linear map $T$ from $V$ to some finite-dimensional vector space over $K$ with $\operatorname{Ker} T = \operatorname{span}_K v(A)$. For every such $T$ we have $M(v)/A = M\bigl((T \circ v)|_{E-A}\bigr)$.
   - (iii) Every minor of a matroid representable over $K$ is representable over $K$.
2. (Graphic matroids) Let $G = (V, E)$ be a graph and $F \subseteq E$.
   - (i) $M(G) - F = M((V, E - F))$.
   - (ii) If $X \subseteq E - F$, then the rank of $X$ in $M(G)/F$ is
     $$
     |\mathcal{C}_{(V, F)}| - |\mathcal{C}_{(V, F \cup X)}|.
     $$
     $M(G)/F$ is representable over every field.
   - (iii) It can happen that $M(G)/F$ is not isomorphic to the graphic matroid of any graph. This is so when the vertices of $G$ are $1$, $2$, $3$, its edges are $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, and $F = \{\{1, 2\}\}$.
3. (Transversal matroids) Let $E$ be a finite set and let $\mathcal{A} = (A_1, \dots, A_m)$ be a sequence of subsets of $E$.
   - (i) If $F \subseteq E$, then $M[\mathcal{A}]|_F = M[(A_1 \cap F, \dots, A_m \cap F)]$. Hence restrictions and deletions of transversal matroids are transversal matroids.
   - (ii) A contraction of a transversal matroid need not be a transversal matroid. When $E = \{0, 1, 2, 3, 4, 5, 6\}$, $A_1 = \{0, 1, 2\}$, $A_2 = \{0, 3, 4\}$ and $A_3 = \{0, 5, 6\}$, the matroid $M[\mathcal{A}]/\{0\}$ is not equal to $M[\mathcal{D}]$ for any $\mathcal{D}$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7) and (L1)–(L3).
:::

## 직관

매트로이드를 만드는 세 가지 방법이 삭제와 축약을 견디는지 묻습니다. 삭제는 어디서나 쉽습니다. 벡터를 지우거나, 변을 지우거나, 고를 수 있는 사람의 목록에서 지우면 됩니다.

축약은 저마다 다릅니다. 벡터에서는 $A$의 방향을 $0$으로 누르는 사영을 하면 됩니다. 평면에서 $x$축 방향의 벡터를 축약한다는 것은 나머지 벡터의 $y$좌표만 보는 것입니다. 그래프에서는 변의 두 끝을 한 점으로 합치는 것인데, 그러면 겹친 변이 생길 수 있습니다. 이 사이트의 그래프는 두 꼭짓점 사이에 변을 하나만 허락하므로 결과를 다시 그래프로 적지 못할 때가 있습니다. 그래도 벡터로는 언제나 적을 수 있습니다.

배정에서는 축약이 정말로 바깥으로 나갑니다. 세 가지 일을 모두 할 수 있는 사람 $0$을 이미 뽑았다고 하면, 남은 사람들로 두 가지 일만 더 채우면 됩니다. 그런데 그 두 가지가 무엇인지는 정해져 있지 않습니다. 세 일마다 그 일만 할 수 있는 사람이 둘씩 있으면, 세 일 가운데 아무거나 둘이라는 이 조건을 고정된 일의 목록으로는 적을 수 없습니다.

## 증명

:::idea
선형 매트로이드의 축약은 $A$ 안의 극대 독립집합 $B_A$를 잡아, $I \cup B_A$의 일차독립과 $T$를 거친 $I$의 일차독립을 견준다. 그래프의 축약은 랭크의 식을 그대로 뺀다. 두 반례는 축약에서 생긴 평행한 원소를 본다.
:::

:::hint
$\sum_{e \in I} c(e)\,T v_e = 0$은 $\sum_{e \in I} c(e)\,v_e$가 어디에 있다는 말입니까?
:::

:::hint
횡단 매트로이드에서 고리가 아닌 두 원소가 평행하면, 두 원소가 속하는 $D_j$는 모두 몇 개입니까?
:::

:::proof
**(1)의 증명.** (i): $I \subseteq F$가 $v$에 관하여 일차독립이라는 말과 $v|_F$에 관하여 일차독립이라는 말은 같다.

(ii): $U = \operatorname{span}_K v(A)$라 하자. $U$의 기저를 앞에 두고 늘린 $V$의 기저 $w_1, \dots, w_d$가 있다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2), (5)). 처음 $s$개가 $U$의 기저라 하자. $T$를, $\sum_{k=1}^{d} x_k w_k$를 $x_k$ ($s < k \le d$)를 차례로 늘어놓은 $K^{d-s}$의 원소로 보내는 함수로 정한다($d = s$이면 영벡터뿐인 공간으로 보낸다). 좌표는 하나로 정해지고 합과 스칼라배의 좌표는 좌표의 합과 스칼라배이므로 $T$는 선형이다. $T$의 값이 영인 것은 $w_1, \dots, w_s$의 일차결합인 것이므로 $\operatorname{Ker} T = U$이다.

$\operatorname{Ker} T = U$인 $T$를 아무거나 잡는다. $A$의 부분집합인 $M(v)$의 독립집합 $B_A$를 $|B_A| = r_{M(v)}(A)$가 되게 잡으면, [[closure-in-a-matroid|매트로이드의 폐포와 플랫]]의 (3)의 (i)과 [[vector-matroid|선형 매트로이드]]의 (3)의 (ii)에 의해 $\operatorname{span}_K v(B_A) = U$이다. $I \subseteq E - A$라 하자. [[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 (2)의 (i)에 의해, $I \cup B_A$가 $v$에 관하여 일차독립인 것과 $I$가 $T \circ v$에 관하여 일차독립인 것이 같음을 보이면 된다.

*$I \cup B_A$가 $v$에 관하여 일차독립이라 하자.* $\sum_{e \in I} c(e)\,T v_e = 0$이면 $\sum_{e \in I} c(e)\,v_e \in \operatorname{Ker} T = \operatorname{span}_K v(B_A)$이다. 따라서
$$
\sum_{e \in I} c(e)\,v_e = \sum_{e \in B_A} c'(e)\,v_e
$$
인 $c' : B_A \to K$가 있다. $I \cap B_A = \emptyset$이므로 오른쪽을 옮기면 $I \cup B_A$의 일차관계이고, 계수가 모두 $0$이다. 특히 $c(e)$는 모두 $0$이다.

*$I$가 $T \circ v$에 관하여 일차독립이라 하자.* $\sum_{e \in I} c(e)\,v_e + \sum_{e \in B_A} c'(e)\,v_e = 0_V$이면, $T$를 써서 $\sum_{e \in I} c(e)\,T v_e = 0$이므로 $c(e)$는 모두 $0$이다. 남은 식 $\sum_{e \in B_A} c'(e)\,v_e = 0_V$에서 $B_A$가 일차독립이므로 $c'(e)$도 모두 $0$이다.

(iii): 마이너는 제한의 축약이므로 (i)과 (ii)에서 나온다.

**(2)의 증명.** (i): $X \subseteq E - F$일 때 두 쪽에서 모두 $(V, X)$가 숲인 것이 독립이다.

(ii): [[graphic-matroid|그래프 매트로이드]]의 (1)에 의해
$$
\begin{aligned}
&r_{M(G)}(F \cup X) - r_{M(G)}(F) \\
&\quad = |\mathcal{C}_{(V, F)}| - |\mathcal{C}_{(V, F \cup X)}|
\end{aligned}
$$
이다. $M(G)$는 모든 체 위에서 표현 가능하므로([[graphic-matroid-is-linear|그래프 매트로이드의 벡터 표현]]의 (2)) (1)의 (iii)에 의해 $M(G)/F$도 그렇다.

(iii): $e = \{1, 2\}$, $f = \{1, 3\}$, $g = \{2, 3\}$이라 하자. (ii)에 의해 $\{f\}$, $\{g\}$, $\{f, g\}$의 랭크는 모두 $2 - 1 = 1$이다. 따라서 $f$와 $g$는 $M(G)/\{e\}$의 평행한 두 원소이고 $M(G)/\{e\}$는 단순하지 않다. 그래프 매트로이드는 모두 단순하고([[graphic-matroid|그래프 매트로이드]]의 (2)의 (iii)) 동형은 독립집합과 독립집합을 짝지으므로, $M(G)/\{e\}$는 어떤 그래프 매트로이드와도 동형이 아니다.

**(3)의 증명.** (i): $I \subseteq F$이고 $\varphi : I \to \{1, \dots, m\}$이 단사이면, 모든 $e \in I$에서 $e \in A_{\varphi(e)}$인 것과 모든 $e \in I$에서 $e \in A_{\varphi(e)} \cap F$인 것은 같다.

(ii): $M = M[\mathcal{A}]$, $N = M/\{0\}$이라 하자. $\{0\}$은 독립이므로 $I \subseteq \{1, \dots, 6\}$이 $N$에서 독립인 것은 $I \cup \{0\}$이 $M$에서 독립인 것과 같다([[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 (2)의 (i)). $1, \dots, 6$은 저마다 $A_1$, $A_2$, $A_3$ 가운데 정확히 하나에 속하고 $0$은 셋 모두에 속하므로 다음을 얻는다.

- (ㄱ) 원소 하나짜리 집합 $\{1\}, \dots, \{6\}$은 $N$에서 독립이다.
- (ㄴ) $\{1, 2\}$, $\{3, 4\}$, $\{5, 6\}$은 $N$에서 종속이다. 두 원소가 같은 하나의 $A_j$에만 속하기 때문이다.
- (ㄷ) $\{1, 3\}$, $\{1, 5\}$, $\{3, 5\}$는 $N$에서 독립이다. 나머지 하나의 $A_j$를 $0$에 배정하면 된다.
- (ㄹ) $\{1, 3, 5\}$는 $N$에서 종속이다. $\{0, 1, 3, 5\}$의 크기가 $3$보다 크기 때문이다.

$N = M[\mathcal{D}]$, $\mathcal{D} = (D_1, \dots, D_q)$라고 가정하고 $J(e) = \{j : e \in D_j\}$라 하자. (ㄱ)에 의해 $J(e) \ne \emptyset$이다. $J(1) \cup J(2)$가 서로 다른 두 원소를 가지면, 두 집합이 공집합이 아니므로 서로 다른 $j \in J(1)$, $j' \in J(2)$를 고를 수 있고 $\{1, 2\}$가 독립이 되어 (ㄴ)에 모순이다. 따라서 $J(1)$은 원소가 하나인 집합 $\{i_1\}$이다. 같은 까닭으로 $J(3) = \{i_3\}$, $J(5) = \{i_5\}$이다. (ㄷ)에 의해 $i_1$, $i_3$, $i_5$는 서로 다르다. 그러면 $1$, $3$, $5$에 $i_1$, $i_3$, $i_5$를 배정할 수 있으므로 $\{1, 3, 5\}$가 독립이 되어 (ㄹ)에 모순이다.
:::

## 예시와 반례

:::example[평면의 벡터를 축약하기]
$V = \mathbb{R}^2$이고 $v_1 = (1, 0)$, $v_2 = (0, 1)$, $v_3 = (1, 1)$, $v_4 = (2, 0)$이라 합시다. $A = \{1\}$을 축약하려면 $T(x, y) = y$를 쓰면 됩니다. $T v_2 = 1$, $T v_3 = 1$, $T v_4 = 0$이므로 축약한 매트로이드에서 $2$와 $3$은 평행하고 $4$는 고리입니다. $4$는 $1$과 평행했으므로 고리가 되는 것이 맞습니다.
:::

:::example[완전그래프에서 삼각형을 축약하기]
$G = K_4$이고 $F$가 꼭짓점 $1, 2, 3$ 사이의 세 변이라 합시다. $(V, F)$의 연결 성분은 $2$개이고, 나머지 세 변 가운데 하나라도 더하면 $1$개가 됩니다. 따라서 $M(G)/F$에서는 공집합이 아닌 집합의 랭크가 모두 $1$이고, 세 변은 서로 평행합니다. $1, 2, 3$을 한 점으로 합치면 그 점과 $4$ 사이에 변이 셋 겹치는 것과 맞습니다.
:::

:::counterexample[축약은 배정에서 원소와 집합을 하나씩 지우는 것이 아니다]
(3)의 (ii)의 예에서 $0$에 $A_1$을 배정하고 $0$과 $A_1$을 지운 $(\{3, 4\}, \{5, 6\})$의 횡단 매트로이드를 만들면 $1$과 $2$가 고리가 됩니다. 그러나 $\{0, 1\}$은 $M[\mathcal{A}]$에서 독립이므로 축약에서 $1$은 고리가 아닙니다. $0$에 어느 집합을 배정할지는 나머지 원소가 무엇인지에 따라 달라져야 합니다.
:::

## 확인 질문

:::check[(3)의 (ii)의 $M[\mathcal{A}]/\{0\}$은 실수 위의 벡터로 표현되는가?]
표현됩니다. 평면에서 서로 평행하지 않은 세 방향을 잡아 $1$과 $2$, $3$과 $4$, $5$와 $6$에 하나씩 주면, 같은 방향의 둘은 종속이고 다른 방향의 둘은 독립이며 셋은 언제나 종속입니다. 표현 가능한 것과 횡단 매트로이드인 것은 다른 조건입니다.
:::

:::check[$U_{2,4}$를 마이너로 갖는 매트로이드는 $\mathbb{Z}_2$ 위에서 표현 가능한가?]
아닙니다. 표현 가능하면 (1)의 (iii)에 의해 그 마이너도 표현 가능해야 하는데 $U_{2,4}$는 $\mathbb{Z}_2$ 위에서 표현되지 않습니다. 마이너 하나를 찾는 것만으로 표현할 수 없다는 증명이 됩니다.
:::
