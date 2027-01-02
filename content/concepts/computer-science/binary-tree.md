---
title: 이진 나무
title_en: Binary Trees
aliases: [이진 트리, 이진나무, 빈 나무, 왼쪽 자식, 오른쪽 자식, 왼쪽 부분나무, 오른쪽 부분나무, 꼬리표 붙은 이진 나무, 나무에 대한 귀납, 구조적 귀납법, binary tree, left subtree, right subtree, labeled binary tree, root, leaf, ancestor, descendant]
kind: definition
field: computer-science
msc: ["68P05", "05C05"]
level: undergrad
summary: 뿌리에서 왼쪽이면 0, 오른쪽이면 1 을 적어 가며 내려간 길로 마디의 이름을 삼아, 0 과 1 의 열의 집합으로 이진 나무를 정의한다. 뿌리에서 왼쪽 부분나무와 오른쪽 부분나무로 나뉜다는 것과, 이 나누기를 따라 증명하고 정의하는 법을 적는다.
requires: [set, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, sum-over-a-finite-set, strong-induction, mathematical-induction, sorting-problem, comparison-procedure, algorithm-and-step-count, graph, components-of-a-graph, tree, characterizations-of-trees]
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "10.4절 Binary Trees, Definition of a Binary Tree, src/S104.xml:5–48 (정의는 21–28); Exercises 4, src/S104.xml:327–328"
    checked: original
    note: "출처는 빈 나무를 이진 나무로 치고, 마디 하나에 이진 나무 둘을 왼쪽과 오른쪽 부분나무로 붙인 것이 이진 나무라고 재귀로 정의한다. 이 항목은 마디를 0 과 1 의 열로 적어 집합으로 정의하며, 출처의 재귀적 정의에 해당하는 것이 (2)이다. 반례 '왼쪽 자식 하나와 오른쪽 자식 하나'는 출처의 그림 Two different binary trees(32–38)와 같은 발상이다. 확인 질문 '마디가 셋인 이진 나무를 모두 적으시오.'는 마디가 셋 이하인 이진 나무를 모두 그리는 연습문제 4 에 들어 있다."
  - ref: morin-open-data-structures
    loc: "Binary Trees, latex/binarytrees.tex:1–89; Discussion and Exercises, latex/binarytrees.tex:425–427"
    checked: original
    note: "출처는 꼭짓점의 차수가 3 이하인 나무(그래프)에 뿌리와 왼쪽·오른쪽의 구별을 더한 것으로 정의하고, 부모, 자식, 조상, 자손, 깊이, 잎을 정한다. 변이 마디보다 하나 적다는 것은 연습문제이고 여기서는 (4)이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
**$0$과 $1$의 열.** 유한한 열, 길이가 $0$인 열 $\varepsilon$, 이어 붙이기는 [[sorting-problem|배열과 정렬]]의 것이고, $0$과 $1$의 열과 그 길이 $\operatorname{len}(u)$, 항을 붙여 $011$처럼 적는 법은 [[comparison-procedure|비교 절차]]의 것이다. $0$과 $1$의 열 $u$, $v$를 이어 붙인 열을 $uv$로 쓴다. $0$과 $1$의 열의 집합 $P$에 대하여 $uP = \{uv : v \in P\}$로 쓴다.

$v = uw$인 $0$과 $1$의 열 $w$가 있으면, 그리고 그럴 때만 $u$를 $v$의 **앞부분**(prefix)이라 한다. $v$의 앞부분은 길이 $0, 1, \dots, \operatorname{len}(v)$마다 하나씩 있고($\varepsilon$과 $v$도 앞부분이다), 그 가운데 길이가 짧은 것은 긴 것의 앞부분이다.

**이진 나무.** $0$과 $1$의 열의 유한집합 $T$가 **이진 나무**(binary tree)인 것은 정확히 모든 $0$과 $1$의 열 $u$에서, $u0$과 $u1$ 가운데 하나라도 $T$에 속하면 $u$도 $T$에 속할 때이다. 공집합도 이진 나무이고 **빈 나무**라 한다. $T$가 이진 나무일 때 다음과 같이 부른다.

- $T$의 원소를 **마디**(node)라 한다. $T \ne \emptyset$일 때 마디 $\varepsilon$을 **뿌리**(root)라 한다.
- $u$가 마디이고 $u0 \in T$이면 $u0$을 $u$의 **왼쪽 자식**, $u1 \in T$이면 $u1$을 $u$의 **오른쪽 자식**이라 하고, $u$를 이들의 **부모**라 한다.
- 자식이 없는 마디를 **잎**(leaf), 자식이 있는 마디를 **안쪽 마디**라 한다.
- 마디 $u$의 길이 $\operatorname{len}(u)$를 $u$의 **깊이**(depth)라 한다.
- 마디 $u$가 마디 $v$의 앞부분이면, 그리고 그럴 때만 $u$를 $v$의 **조상**(ancestor), $v$를 $u$의 **자손**(descendant)이라 한다. 마디는 자기 자신의 조상이고 자손이다.

**부분나무.** $T$가 이진 나무이고 $u$가 $0$과 $1$의 열이면 $T_u = \{v : uv \in T\}$로 쓴다. $T_0$을 $T$의 **왼쪽 부분나무**, $T_1$을 **오른쪽 부분나무**라 한다.

**꼬리표.** $T$가 이진 나무이고 $\lambda : T \to A$가 [[function|함수]]이면 $(T, \lambda)$를 $A$의 원소로 **꼬리표 붙은 이진 나무**(labeled binary tree)라 하고 $\lambda(u)$를 마디 $u$의 **꼬리표**라 한다. $v \in T_u$에서의 값이 $\lambda(uv)$인 함수를 $\lambda_u : T_u \to A$로 쓴다.

다음이 성립한다. $T$는 이진 나무이다.

1. (조상은 모두 마디이다) $u \in T$이면 $u$의 앞부분은 모두 $T$에 속한다. 따라서 $T \ne \emptyset$인 것은 정확히 $\varepsilon \in T$일 때이다. 모든 $0$과 $1$의 열 $u$에서 $T_u$는 이진 나무이고, $u \in T$이면 $u$의 자손 전체의 집합은 $uT_u$이며, $u \notin T$이면 $T_u = \emptyset$이다.
2. (뿌리에서 나누기)
   - (i) $T \ne \emptyset$이면 $T = \{\varepsilon\} \cup 0T_0 \cup 1T_1$이고, 세 집합은 둘씩 서로소이며 $|T| = 1 + |T_0| + |T_1|$이다.
   - (ii) 거꾸로 $P$, $Q$가 이진 나무이면 $\{\varepsilon\} \cup 0P \cup 1Q$는 이진 나무이고, 그 왼쪽 부분나무는 $P$, 오른쪽 부분나무는 $Q$이다. 곧 $T$에 $(T_0, T_1)$을 대응시키는 것은 공집합이 아닌 이진 나무 전체에서 이진 나무의 순서쌍 전체로의 전단사이다.
   - (iii) $T \ne \emptyset$이고 $\lambda : T \to A$이면 $(T, \lambda)$는 $\lambda(\varepsilon)$과 $(T_0, \lambda_0)$, $(T_1, \lambda_1)$로 정해진다. 곧 이 셋이 각각 같은 꼬리표 붙은 이진 나무는 같다.
3. (나무에 대한 귀납과 재귀)
   - (i) 이진 나무에 대한 어떤 성질이 빈 나무에서 성립하고, $T \ne \emptyset$인 모든 이진 나무 $T$에서 "$T_0$과 $T_1$에서 성립하면 $T$에서 성립한다"가 참이면, 그 성질은 모든 이진 나무에서 성립한다.
   - (ii) $Y$가 집합, $y_0 \in Y$이고, 빈 나무가 아닌 이진 나무 $T$와 $a, b \in Y$마다 $r(T, a, b) \in Y$를 정하는 함수 $r$이 있으면, $\Phi(\emptyset) = y_0$이고 $T \ne \emptyset$일 때 $\Phi(T) = r(T, \Phi(T_0), \Phi(T_1))$인 함수 $\Phi$가 이진 나무 전체의 집합 위에 정확히 하나 있다.

   꼬리표 붙은 이진 나무에서도 $(T_0, \lambda_0)$, $(T_1, \lambda_1)$을 써서 같은 말이 성립한다.
4. (그래프로 보기) $T \ne \emptyset$이라 하자. $T$를 꼭짓점 집합으로 하고 마디와 그 부모를 잇는 변을 모두 모은 [[graph|그래프]]는 [[tree|나무]]이고, 변은 $|T| - 1$개이다.
5. (두 마디의 위치) $u$, $v$가 $T$의 서로 다른 마디이면 다음 셋 가운데 정확히 하나가 성립한다.
   - (i) $u$가 $v$의 조상이다.
   - (ii) $v$가 $u$의 조상이다.
   - (iii) $u$와 $v$ 가운데 하나는 $w0$의 자손이고 다른 하나는 $w1$의 자손인 마디 $w$가 있다. 이 $w$는 하나뿐이고, $u$와 $v$의 공통 조상 가운데 가장 깊은 마디이다.
:::

:::english
**Sequences of $0$s and $1$s.** Finite sequences, the sequence $\varepsilon$ of length $0$ and concatenation are as in the entry on arrays and sorting; sequences of $0$s and $1$s, their length $\operatorname{len}(u)$ and the notation $011$ are as in the entry on comparison procedures. The concatenation of sequences $u$, $v$ of $0$s and $1$s is written $uv$. For a set $P$ of sequences of $0$s and $1$s put $uP = \{uv : v \in P\}$. We call $u$ a **prefix** of $v$ if and only if $v = uw$ for some sequence $w$ of $0$s and $1$s. The sequence $v$ has exactly one prefix of each length $0, 1, \dots, \operatorname{len}(v)$ (including $\varepsilon$ and $v$), and of two prefixes of $v$ the shorter is a prefix of the longer.

**Binary trees.** A finite set $T$ of sequences of $0$s and $1$s is a **binary tree** if and only if, for every sequence $u$ of $0$s and $1$s, $u \in T$ whenever at least one of $u0$, $u1$ is in $T$. The empty set is a binary tree, the **empty tree**. Let $T$ be a binary tree.

- The elements of $T$ are its **nodes**. If $T \ne \emptyset$, the node $\varepsilon$ is the **root**.
- If $u$ is a node and $u0 \in T$, then $u0$ is the **left child** of $u$; if $u1 \in T$, then $u1$ is the **right child** of $u$; and $u$ is their **parent**.
- A node without children is a **leaf**, and a node with a child is an **internal node**.
- The **depth** of a node $u$ is its length $\operatorname{len}(u)$.
- A node $u$ is an **ancestor** of a node $v$, and $v$ a **descendant** of $u$, if and only if $u$ is a prefix of $v$. Every node is an ancestor and a descendant of itself.

**Subtrees.** For a sequence $u$ of $0$s and $1$s put $T_u = \{v : uv \in T\}$. $T_0$ is the **left subtree** and $T_1$ the **right subtree** of $T$.

**Labels.** If $\lambda : T \to A$ is a function, $(T, \lambda)$ is a **labeled binary tree** with labels in $A$, and $\lambda(u)$ is the **label** of $u$. The function $T_u \to A$ with value $\lambda(uv)$ at $v$ is written $\lambda_u$.

The following hold for a binary tree $T$.

1. If $u \in T$, all prefixes of $u$ are in $T$. Hence $T \ne \emptyset$ if and only if $\varepsilon \in T$. For every sequence $u$ of $0$s and $1$s, $T_u$ is a binary tree; if $u \in T$, the set of descendants of $u$ is $uT_u$; if $u \notin T$, then $T_u = \emptyset$.
2. (i) If $T \ne \emptyset$, then $T = \{\varepsilon\} \cup 0T_0 \cup 1T_1$, the three sets are pairwise disjoint, and $|T| = 1 + |T_0| + |T_1|$. (ii) Conversely, if $P$, $Q$ are binary trees, then $\{\varepsilon\} \cup 0P \cup 1Q$ is a binary tree with left subtree $P$ and right subtree $Q$. Thus $T \to (T_0, T_1)$ is a bijection from the nonempty binary trees to the ordered pairs of binary trees. (iii) If $T \ne \emptyset$ and $\lambda : T \to A$, then $(T, \lambda)$ is determined by $\lambda(\varepsilon)$, $(T_0, \lambda_0)$ and $(T_1, \lambda_1)$; that is, labeled binary trees for which these three agree are equal.
3. (i) If a property of binary trees holds for the empty tree, and if for every binary tree $T \ne \emptyset$ it holds for $T$ whenever it holds for $T_0$ and $T_1$, then it holds for all binary trees. (ii) Let $Y$ be a set, $y_0 \in Y$, and let $r$ be a function giving an element $r(T, a, b) \in Y$ for every nonempty binary tree $T$ and $a, b \in Y$. Then there is exactly one function $\Phi$ on the set of all binary trees with $\Phi(\emptyset) = y_0$ and $\Phi(T) = r(T, \Phi(T_0), \Phi(T_1))$ for $T \ne \emptyset$. The same holds for labeled binary trees, with $(T_0, \lambda_0)$ and $(T_1, \lambda_1)$.
4. If $T \ne \emptyset$, the graph with vertex set $T$ whose edges join each node other than the root to its parent is a tree with $|T| - 1$ edges.
5. If $u$, $v$ are different nodes of $T$, exactly one of the following holds: (i) $u$ is an ancestor of $v$; (ii) $v$ is an ancestor of $u$; (iii) there is a node $w$ such that one of $u$, $v$ is a descendant of $w0$ and the other a descendant of $w1$. In (iii) the node $w$ is unique and is the deepest common ancestor of $u$ and $v$.
:::

## 직관

갈림길이 둘씩 나오는 길을 떠올려 봅시다. 입구에 서서 왼쪽으로 가면 $0$, 오른쪽으로 가면 $1$을 적습니다. 왼쪽으로 한 번, 오른쪽으로 한 번 간 곳의 이름은 $01$이고, 아직 아무 데도 가지 않은 입구의 이름은 빈 열 $\varepsilon$입니다. 이름이 곧 그곳까지 가는 길입니다. 이진 나무는 이런 이름을 유한 개 모은 것입니다.

아무 이름이나 모아서는 안 됩니다. $01$에 가려면 $0$을 지나야 하므로, $01$이 있으면 $0$도 있어야 합니다. 정의의 조건은 이것 하나입니다. 이름을 이렇게 정하면 부모와 자식, 조상과 자손, 깊이가 모두 열에 대한 말이 됩니다. 조상은 앞부분이고 깊이는 길이입니다.

입구를 지나 왼쪽으로 한 걸음 들어간 사람에게는 눈앞에 또 하나의 이진 나무가 보입니다. 그것이 왼쪽 부분나무 $T_0$입니다. 이름의 첫 글자 $0$을 지우면 그 사람이 붙일 이름이 됩니다. (2)는 나무가 입구 하나와 두 부분나무로 빈틈없이 나뉜다는 말이고, (3)은 그래서 작은 나무의 것을 알면 큰 나무의 것을 정할 수 있다는 말입니다. 이 단원의 증명은 거의 모두 (3)을 씁니다. 모양을 따라가는 이런 귀납을 구조적 귀납법이라고도 부르는데, 여기서는 마디의 수에 대한 귀납이면 충분합니다.

[[tree|그래프의 나무]]와는 두 가지가 다릅니다. 그래프의 나무에는 뿌리도 왼쪽과 오른쪽도 없습니다. 또 그래프에서는 차수가 $1$인 꼭짓점을 잎이라 하는데, 여기서는 자식이 없는 마디가 잎입니다. 마디가 하나뿐인 이진 나무에서는 뿌리가 잎입니다.

[[comparison-procedure|비교 절차]]의 마디들의 집합 $U$는 이진 나무이고, 안쪽 마디마다 자식이 둘입니다. 그곳의 끝이 여기서의 잎입니다.

## 왜 성립하는가

(2)는 $0$과 $1$의 열이 비었거나 $0$으로 시작하거나 $1$로 시작한다는 것이고, (3)은 두 부분나무의 마디의 수가 $T$의 것보다 작다는 것에서 나옵니다.

:::proof
**앞부분.** $v$의 앞부분 가운데 길이가 $k$인 것은 $v$의 처음 $k$개의 항으로 된 열 하나뿐이다($0 \le k \le \operatorname{len}(v)$). $j \le k$이면 처음 $j$개의 항은 처음 $k$개의 항으로 된 열의 처음 $j$개의 항이므로, 짧은 것은 긴 것의 앞부분이다.

**(1).** $u \in T$의 길이 $k$인 앞부분이 $T$에 속한다는 것을 $\operatorname{len}(u) - k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $0$이면 그 앞부분은 $u$이다. 길이 $k + 1$인 앞부분이 $T$에 속하면, 그것은 길이 $k$인 앞부분 $w$로 $w0$이나 $w1$ 꼴이므로 정의에 의해 $w \in T$이다. 특히 $T$에 원소가 있으면 $\varepsilon \in T$이다.

$v0$이나 $v1$이 $T_u$에 속하면 $uv0$이나 $uv1$이 $T$에 속하므로 $uv \in T$, 곧 $v \in T_u$이다. 서로 다른 $v$에서 $uv$는 서로 다르므로 $T_u$의 원소는 $T$의 것보다 많지 않아 유한하다. 그러므로 $T_u$는 이진 나무이다. $u$를 앞부분으로 갖는 $T$의 원소 전체가 $uT_u$이고, $T_u \ne \emptyset$이면 어떤 $uv \in T$의 앞부분 $u$가 $T$에 속한다.

**(2).** $0$과 $1$의 열은 $\varepsilon$이거나 $0v$ 꼴이거나 $1v$ 꼴이고, 이 가운데 하나이며 $v$는 하나로 정해진다. $bv \in T$인 것은 $v \in T_b$인 것이므로 (i)이 나온다. 개수는 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)이다.

(ii) $S = \{\varepsilon\} \cup 0P \cup 1Q$는 유한집합이다. $u0 \in S$나 $u1 \in S$라 하자. $u = \varepsilon$이면 $u \in S$이다. $u = 0u'$이면 $u'0$이나 $u'1$이 $P$에 속하므로 $u' \in P$이고 $u \in S$이다. $u = 1u'$이면 $Q$에서 같은 까닭으로 $u \in S$이다. $0v \in S$인 것은 $v \in P$인 것이고 $1v \in S$인 것은 $v \in Q$인 것이므로 $S_0 = P$, $S_1 = Q$이다. (i)과 합치면 두 대응은 서로 역이다. (iii) $T$는 (i)에 의해 $T_0$과 $T_1$로 정해지고, $\lambda(0v) = \lambda_0(v)$, $\lambda(1v) = \lambda_1(v)$이므로 $\lambda$도 정해진다.

**(3).** $T \ne \emptyset$이면 (2)에 의해 $|T_0|$과 $|T_1|$은 $|T|$보다 작다. (i) $|T|$에 대한 [[strong-induction|강한 귀납법]]이다. $|T| = 0$이면 빈 나무이다. $|T| \ge 1$이면 귀납 가정에 의해 성질이 $T_0$과 $T_1$에서 성립하므로 $T$에서 성립한다. (ii) 이진 나무 전체의 집합에서 $|T|$를 크기로 하고, 빈 나무에는 $y_0$을, 다른 $T$에는 작은 나무들에서의 값 $h$로 $r(T, h(T_0), h(T_1))$을 주는 규칙에 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 (4)를 쓴다. 꼬리표 붙은 나무에서도 $|T|$를 크기로 하면 같다.

**(4).** 마디와 그 부모는 길이가 다르므로 변은 원소가 둘인 집합이다. $\varepsilon$이 아닌 마디 $v$에 $v$와 그 부모를 잇는 변을 대응시키자. 이것은 변 전체로의 전사이고, $v$는 그 변의 두 원소 가운데 긴 쪽이므로 단사이다. 따라서 변은 $|T| - 1$개이다. 또 마디 $v$에서 부모로 가는 일을 $\operatorname{len}(v)$번 되풀이하면 $\varepsilon$에 이르므로 $v$와 $\varepsilon$은 이어져 있다. [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 연결 그래프이고, [[characterizations-of-trees|나무의 여러 특징]]의 (ii)에서 (i)로 가는 방향에 의해 나무이다.

**(5).** $u$와 $v$의 공통 앞부분 가운데 가장 긴 것을 $w$라 하자($\varepsilon$이 공통 앞부분이므로 있다). (1)에 의해 $w \in T$이다. $w = u$이면 (i), $w = v$이면 (ii)이다. 둘 다 아니면 $u = wbu'$, $v = wb'v'$인 $b, b' \in \{0, 1\}$이 있고, $b = b'$이면 더 긴 공통 앞부분 $wb$가 있게 되므로 $b \ne b'$이다. 이것이 (iii)이다.

(i)과 (ii)가 함께 성립하면 길이가 같아 $u = v$이다. (iii)의 $w$가 있으면 $u$와 $v$의 $\operatorname{len}(w) + 1$번째 항이 다르므로 어느 쪽도 다른 쪽의 앞부분이 아니고, $u$와 $v$의 공통 앞부분의 길이는 $\operatorname{len}(w)$ 이하이다. 그러므로 $w$는 가장 긴 공통 앞부분 하나뿐이다.
:::

## 예시와 반례

:::example[마디가 일곱인 이진 나무]
$T = \{\varepsilon, 0, 1, 00, 01, 10, 010\}$은 이진 나무입니다. 마디마다 마지막 글자를 지운 것이 $T$에 있는지만 보면 됩니다. 꼬리표를 한 글자씩 붙여 둡니다.

| 마디 | 꼬리표 | 자식 |
|---|---|---|
| $\varepsilon$ | 는 | $0$, $1$ |
| $0$ | 무 | $00$, $01$ |
| $1$ | 서 | $10$ |
| $00$ | 나 | 없음 |
| $01$ | 읽 | $010$ |
| $10$ | 순 | 없음 |
| $010$ | 를 | 없음 |

잎은 $00$, $010$, $10$이고, $010$의 조상은 $\varepsilon$, $0$, $01$, $010$입니다. 왼쪽 부분나무는 $T_0 = \{\varepsilon, 0, 1, 10\}$, 오른쪽 부분나무는 $T_1 = \{\varepsilon, 0\}$이고 $7 = 1 + 4 + 2$입니다. 변은 여섯 개입니다. 이 나무는 [[binary-tree-traversal|이진 나무의 순회]]에서 다시 씁니다.
:::

:::example[두 마디의 위치]
위의 나무에서 $0$은 $010$의 조상입니다. $00$과 $010$은 어느 쪽도 다른 쪽의 조상이 아니고, 가장 깊은 공통 조상은 $w = 0$입니다. $00$은 $w0$의 자손, $010$은 $w1$의 자손입니다. $010$과 $10$의 가장 깊은 공통 조상은 뿌리입니다.
:::

:::counterexample[왼쪽 자식 하나와 오른쪽 자식 하나]
$\{\varepsilon, 0\}$과 $\{\varepsilon, 1\}$은 서로 다른 이진 나무입니다. 그래프로 보면 둘 다 꼭짓점 둘을 변 하나로 이은 것이어서 [[graph-isomorphism|동형]]이지만, 이진 나무에서는 자식이 하나일 때도 왼쪽인지 오른쪽인지를 구별합니다.
:::

:::counterexample[이진 나무가 아닌 집합]
$\{\varepsilon, 0, 11\}$은 이진 나무가 아닙니다. $11$의 부모가 될 $1$이 빠져 있습니다. $\{0, 1\}$도 $\varepsilon$이 없어서 이진 나무가 아닙니다.
:::

## 확인 질문

:::check[마디가 셋인 이진 나무를 모두 적으시오.]
두 부분나무의 마디의 수의 합이 $2$이므로 $(2, 0)$, $(1, 1)$, $(0, 2)$로 나누어 봅니다. 마디가 둘인 나무는 $\{\varepsilon, 0\}$과 $\{\varepsilon, 1\}$이므로, $\{\varepsilon, 0, 00\}$, $\{\varepsilon, 0, 01\}$, $\{\varepsilon, 0, 1\}$, $\{\varepsilon, 1, 10\}$, $\{\varepsilon, 1, 11\}$의 다섯입니다.
:::

:::check[이진 나무 $T$가 마디 $0110$을 가지면 마디는 적어도 몇 개인가?]
$0110$의 앞부분 $\varepsilon$, $0$, $01$, $011$, $0110$이 모두 마디이므로((1)) 적어도 $5$개입니다. 이 다섯만으로도 이진 나무가 됩니다.
:::
