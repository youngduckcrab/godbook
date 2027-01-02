---
title: 이진 탐색 나무
title_en: Binary Search Trees
aliases: [이진 검색 트리, 이진 탐색 트리, 이분 탐색 나무, 탐색 나무에 넣기, 탐색 나무에서 지우기, 이진 정렬 나무, binary search tree, BST, insertion, deletion]
kind: theorem
field: computer-science
msc: ["68P05", "68P10"]
level: undergrad
summary: 마디마다 왼쪽 가지의 값은 더 작고 오른쪽 가지의 값은 더 크게 값을 적은 이진 나무를 다룬다. 이 조건은 중위 순회에서 값이 커진다는 것과 같다. 값을 찾거나 넣을 때 살펴보는 마디의 수가 나무의 높이로 눌린다는 것과, 마디를 지우는 방법이 맞다는 것을 증명한다.
requires: [binary-tree, size-and-height-of-a-binary-tree, binary-tree-traversal, binary-tree-from-traversals, sorting-problem, algorithm-and-step-count, integer-logarithm, partial-order]
proof: full
sources:
  - ref: morin-open-data-structures
    loc: "BinarySearchTree: An Unbalanced Binary Search Tree, latex/binarytrees.tex:207–372; Discussion and Exercises, latex/binarytrees.tex:560–569"
    checked: original
    note: "정의와 찾기, 넣기, 지우기의 방법은 출처의 것이다. 출처는 모양을 모르면 길이 n 보다 짧다는 것밖에 말하기 어렵다고 하고 세 일이 O(n) 시간에 된다는 정리를 적는다. 이 항목은 살펴본 마디의 수를 높이로 세고, 넣을 자리가 하나뿐이라는 것과 지운 뒤에도 탐색 나무라는 것을 중위 순회로 증명한다. 반례 '지웠다가 다시 넣기'는 넣었다가 지우면 처음 나무로 돌아오는지 묻는 연습문제(560–564행)와 일의 차례를 바꾼 같은 발상이다. 지우기가 마디의 높이를 키울 수 있는지 묻는 연습문제(566–569행)는 (4)의 높이에 관한 말과 관련이 있다."
  - ref: erickson-algorithms
    loc: "Preface, p.ii; 1장 Recursion 의 Exercises, 39번의 (d), p.65와 42번, p.67–68"
    checked: original
    note: "출처는 이진 탐색 나무를 독자가 아는 것으로 두고, 42번에서 정의를 두 부분나무에 대한 재귀로 다시 적는다. (1)의 (iii)은 39번의 (d)가 묻는 것이고, 확인 질문 '이진 탐색 나무의 전위 순회가 $6, 3, 1, 4, 9, 7$일 때 후위 순회를 구하시오.'도 같은 발상이다. 균형을 맞추는 나무의 이름은 42번의 각주(p.68)에 있다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "10.4절 Binary Trees, Binary Sort Tree Creation, src/S104.xml:89–129"
    checked: original
    note: "출처는 수를 차례로 넣어 나무를 만들고 중위 순회가 정렬된 목록이 된다고 적는다. 증명은 적지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이진 나무와 꼬리표, $T_u$, $\lambda_u$, 자손은 [[binary-tree|이진 나무]]의 것, 높이 $\operatorname{ht}$와 빈자리는 [[size-and-height-of-a-binary-tree|이진 나무의 높이와 마디의 수]]의 것, 순회와 갈아 끼우기는 [[binary-tree-traversal|이진 나무의 순회]]의 것, $L$은 [[integer-logarithm|정수 로그]]이다. $(A, \le)$는 [[partial-order|전순서집합]]이고 $<$는 그 엄격한 부분이다.

**이진 탐색 나무.** $A$의 원소로 꼬리표 붙은 이진 나무 $(T, \lambda)$가 **이진 탐색 나무**(binary search tree)인 것은 정확히 모든 마디 $u$에서, $u0$의 자손인 모든 마디 $v$는 $\lambda(v) < \lambda(u)$이고 $u1$의 자손인 모든 마디 $v$는 $\lambda(u) < \lambda(v)$일 때이다. 빈 나무도 이진 탐색 나무이다.

**찾기.** $(T, \lambda)$가 이진 탐색 나무이고 $a \in A$라 하자. 상태는 $T$의 마디이거나 빈자리이고 $\varepsilon$에서 시작한다. 상태가 빈자리이면 끝난 상태이고 답은 "없음"이다. 상태가 마디 $u$이면 $a$와 $\lambda(u)$를 견주어, 같으면 거기서 끝내고 답을 "$u$에서 찾음"이라 하며, $a < \lambda(u)$이면 $u0$으로, $\lambda(u) < a$이면 $u1$로 간다. 작은지 같은지 큰지를 한꺼번에 아는 것을 비교 한 번으로 세고, 이것을 마디 하나를 **살펴본다**고 한다.

다음이 성립한다. $(T, \lambda)$는 $A$의 원소로 꼬리표 붙은 이진 나무이다.

1. (중위 순회) $(T, \lambda)$가 이진 탐색 나무인 것은 정확히 중위 순회의 꼬리표의 열이 커지는 열, 곧 앞의 항이 뒤의 항보다 늘 작은 열일 때이다. 따라서 다음이 성립한다.
   - (i) 이진 탐색 나무의 꼬리표는 서로 다르고, $u \in T$이면 $(T_u, \lambda_u)$도 이진 탐색 나무이다.
   - (ii) $T$가 마디 $n$개인 이진 나무이고 $B \subseteq A$가 원소를 $n$개 가지면, $(T, \lambda)$가 이진 탐색 나무이고 $\lambda(T) = B$인 $\lambda$는 정확히 하나 있다.
   - (iii) 전위 순회의 꼬리표의 열이 같은 두 이진 탐색 나무는 같다.
2. (찾기) $(T, \lambda)$가 이진 탐색 나무이고 $a \in A$이면 찾기는 멈춘다.
   - (i) $a$가 꼬리표이면 답은 "$u$에서 찾음"이고 $\lambda(u) = a$이며, 살펴본 마디는 $\operatorname{len}(u) + 1$개이다.
   - (ii) $a$가 꼬리표가 아니면 답은 "없음"이고, 멈춘 빈자리를 $v$라 하면 살펴본 마디는 $\operatorname{len}(v)$개이다.
   - (iii) 살펴본 마디는 언제나 $\operatorname{ht}(T) + 1$개 이하이다. $n = |T| \ge 1$이면 가장 많이 살펴보아야 하는 꼬리표에서 정확히 $\operatorname{ht}(T) + 1$개이고, 이 수는 $L(n) + 1$ 이상 $n$ 이하이다.
3. (넣기) $(T, \lambda)$가 이진 탐색 나무이고 $a \in A$가 꼬리표가 아니라 하자. $T$의 빈자리 $v$ 가운데, $v$를 꼬리표 $a$인 마디로 더한 $T \cup \{v\}$가 이진 탐색 나무인 것은 정확히 하나이고, 그것은 $a$를 찾다가 멈춘 빈자리이다. 이 나무를 $a$를 **넣은** 나무라 한다.
4. (지우기) $(T, \lambda)$가 이진 탐색 나무이고 $u \in T$라 하자.
   - (i) $u$의 자식이 둘이 아니라 하자. $u1 \notin T$이면 $b = 0$, $u1 \in T$이면 $b = 1$로 두고, $T$에서 $u$의 자리에 부분나무 $T_{ub}$를 꼬리표와 함께 갈아 끼운다. 곧 $ubv$의 꼬리표가 $uv$의 꼬리표가 되고, $u$의 자손이 아닌 마디의 꼬리표는 그대로 둔다.
   - (ii) $u$의 자식이 둘이면, $u1$에서 시작해 왼쪽 자식이 있는 동안 왼쪽 자식으로 내려가 이르는 마디를 $m$이라 한다. $u$의 꼬리표를 $\lambda(m)$으로 바꾼 뒤, 왼쪽 자식이 없는 마디 $m$에 (i)을 한다.

   어느 경우에나 결과는 꼬리표 전체가 $\lambda(T) - \{\lambda(u)\}$인 이진 탐색 나무이고, 높이는 $\operatorname{ht}(T)$ 이하이다.
:::

:::english
Binary trees and labels, $T_u$, $\lambda_u$ and descendants are as in the entry on binary trees; the height $\operatorname{ht}$ and external nodes are as in the entry on height and number of nodes; traversals and replacement of subtrees are as in the entry on traversals; $L$ is the integer logarithm. Let $(A, \le)$ be a totally ordered set with strict part $<$.

A binary tree $(T, \lambda)$ labeled by elements of $A$ is a **binary search tree** if and only if, for every node $u$, $\lambda(v) < \lambda(u)$ for every node $v$ that is a descendant of $u0$, and $\lambda(u) < \lambda(v)$ for every node $v$ that is a descendant of $u1$. The empty tree is a binary search tree.

**Searching.** Let $(T, \lambda)$ be a binary search tree and $a \in A$. The states are the nodes and external nodes of $T$, starting from $\varepsilon$. An external node is a final state with answer "absent". At a node $u$, compare $a$ with $\lambda(u)$: if they are equal, stop with answer "found at $u$"; if $a < \lambda(u)$, go to $u0$; if $\lambda(u) < a$, go to $u1$. Learning which of less, equal, greater holds counts as one comparison, and we say that one node is **examined**.

Let $(T, \lambda)$ be a binary tree labeled by elements of $A$.

1. $(T, \lambda)$ is a binary search tree if and only if the label sequence of the inorder is strictly increasing, that is, every term is less than every later term. Hence: (i) the labels of a binary search tree are distinct, and $(T_u, \lambda_u)$ is a binary search tree for every $u \in T$; (ii) if $T$ is a binary tree with $n$ nodes and $B \subseteq A$ has $n$ elements, there is exactly one $\lambda$ with $\lambda(T) = B$ such that $(T, \lambda)$ is a binary search tree; (iii) two binary search trees with the same label sequence of the preorder are equal.
2. If $(T, \lambda)$ is a binary search tree and $a \in A$, the search stops. (i) If $a$ is a label, the answer is "found at $u$" with $\lambda(u) = a$, and $\operatorname{len}(u) + 1$ nodes are examined. (ii) If $a$ is not a label, the answer is "absent", and $\operatorname{len}(v)$ nodes are examined, where $v$ is the external node at which the search stops. (iii) At most $\operatorname{ht}(T) + 1$ nodes are ever examined. If $n = |T| \ge 1$, exactly $\operatorname{ht}(T) + 1$ nodes are examined for the label that takes the most, and this number is at least $L(n) + 1$ and at most $n$.
3. Let $(T, \lambda)$ be a binary search tree and let $a \in A$ not be a label. Exactly one external node $v$ of $T$ has the property that $T \cup \{v\}$, with $v$ added as a node labeled $a$, is a binary search tree; it is the external node at which the search for $a$ stops. This tree is the result of **inserting** $a$.
4. Let $(T, \lambda)$ be a binary search tree and $u \in T$. (i) Suppose $u$ does not have two children. Put $b = 0$ if $u1 \notin T$ and $b = 1$ if $u1 \in T$, and replace the subtree at $u$ by $T_{ub}$ together with its labels: the label of $ubv$ becomes the label of $uv$, and the labels of nodes that are not descendants of $u$ are kept. (ii) Suppose $u$ has two children. Starting from $u1$, move to the left child as long as there is one, and let $m$ be the node reached. Change the label of $u$ to $\lambda(m)$, and then apply (i) to the node $m$, which has no left child. In either case the result is a binary search tree whose set of labels is $\lambda(T) - \{\lambda(u)\}$ and whose height is at most $\operatorname{ht}(T)$.
:::

## 직관

"1부터 100까지의 수를 맞혀 보세요"라는 놀이에서 50을 부르고, 작다고 하면 25를 부르는 것처럼, 답에 따라 다음에 부를 수가 정해져 있다고 합시다. 처음 부를 수를 뿌리에 적고, "그보다 작다"는 답이면 왼쪽, "크다"는 답이면 오른쪽에 다음에 부를 수를 적으면 나무가 됩니다. 이 나무에서는 왼쪽 가지의 수가 모두 작고 오른쪽 가지의 수가 모두 큽니다. 이것이 이진 탐색 나무입니다.

[[binary-search|이진 탐색]]은 정렬된 배열에서 같은 일을 합니다. 그런데 배열에는 새 값을 끼워 넣기가 어렵습니다. 뒤의 값을 모두 한 칸씩 밀어야 하기 때문입니다. 나무에서는 찾다가 막다른 곳에 이르면 그 자리에 새 마디를 달기만 하면 됩니다. (3)은 달 수 있는 곳이 그 자리 하나뿐이라는 말입니다.

지우기는 조금 까다롭습니다. 자식이 많아야 하나인 마디는 빼고 그 아래를 한 칸 끌어올리면 됩니다. 자식이 둘이면 끌어올릴 것이 둘이라 막힙니다. 그래서 그 마디를 지우는 대신, 값의 차례에서 바로 다음에 오는 값으로 바꿔 적고 그 값이 있던 마디를 지웁니다. 바로 다음 값은 오른쪽 가지의 맨 왼쪽에 있고, 그 마디에는 왼쪽 자식이 없어서 쉬운 경우입니다.

중위 순회가 이 모든 것을 한 줄로 펴서 보여 줍니다. 탐색 나무란 중위 순회를 읽으면 값이 커지는 나무이고((1)), 넣기는 그 줄의 알맞은 틈에 값 하나를 끼우는 것, 지우기는 값 하나를 빼는 것입니다. 마디가 $n$개이면 그 줄의 틈은 양 끝을 넣어 $n + 1$개인데, 이것은 빈자리의 수와 같습니다.

찾는 데 드는 일은 높이로 정해집니다. 가장 좋으면 $L(n) + 1$개, 가장 나쁘면 $n$개를 살펴봅니다. 넣고 지우면서 높이가 $L(n)$의 상수배를 넘지 않게 모양을 고쳐 가는 나무(AVL 나무, 레드–블랙 나무 등)가 있지만 여기서는 다루지 않습니다. 아무 손질도 하지 않을 때 평균이 어떤지는 [[random-insertion-and-path-length|차례로 넣은 탐색 나무와 퀵 정렬]]에서 봅니다.

## 증명

:::idea
두 마디의 꼬리표의 대소는 둘의 위치로, 중위 순회의 앞뒤도 둘의 위치로 정해진다. 탐색 나무는 이 둘이 맞아떨어지는 나무이다.
:::

:::hint
(3): 빈자리 $v$에 $a$를 더한 것이 탐색 나무가 되려면 $v$의 조상들의 꼬리표와 $a$가 어떤 관계여야 하는가? 찾기는 그 관계를 따라 내려가는가?
:::

:::hint
(4)의 (ii): 중위 순회에서 $u$ 바로 다음에 나오는 마디는 무엇인가?
:::

:::proof
**(1).** 중위 순회의 꼬리표의 열이 커진다고 하자. $v$가 $u0$의 자손이면 중위 순회에서 $v$가 $u$보다 먼저이므로([[binary-tree-traversal|이진 나무의 순회]]의 (2)) $\lambda(v) < \lambda(u)$이고, $u1$의 자손이면 나중이므로 $\lambda(u) < \lambda(v)$이다.

거꾸로 $(T, \lambda)$가 이진 탐색 나무이고 중위 순회에서 $u$가 $v$보다 먼저라 하자. [[binary-tree|이진 나무]]의 (5)로 나눈다. $u$가 $v$의 조상이면 $v$는 $u1$의 자손이므로 $\lambda(u) < \lambda(v)$이다. $v$가 $u$의 조상이면 $u$는 $v0$의 자손이므로 $\lambda(u) < \lambda(v)$이다. 아니면 마디 $w$가 있어 $u$는 $w0$의, $v$는 $w1$의 자손이고 $\lambda(u) < \lambda(w) < \lambda(v)$이다.

(i) 커지는 열의 항은 서로 다르다. $T_u$의 중위 순회의 꼬리표의 열은 $T$의 것의 한 토막이므로(이진 나무의 순회의 (3)의 (iii)) 커진다. (ii) $B$의 원소를 커지는 차례로 늘어놓은 열은 하나이고([[sorting-problem|배열과 정렬]]의 (1)의 (iii)과 (iv)), 중위 순회의 $i$번째 마디에 그 $i$번째 항을 주는 것이 하나뿐인 $\lambda$이다. (iii) 두 나무의 꼬리표 전체가 같으므로 중위 순회의 꼬리표의 열은 그 원소를 커지는 차례로 늘어놓은 것으로 같다. [[binary-tree-from-traversals|순회에서 나무를 되찾기]]의 (1)을 쓴다.

**(2), (3).** $v$가 마디이거나 빈자리이고 $a \in A$일 때, 다음을 "$v$는 $a$의 쪽에 있다"고 하자: $v$가 아닌 $v$의 모든 앞부분 $w$에서, $w0$이 $v$의 앞부분이면 $a < \lambda(w)$이고 $w1$이 $v$의 앞부분이면 $\lambda(w) < a$이다. $v$가 아닌 앞부분은 모두 마디이다.

(가) 찾기가 지나는 상태는 모두 $a$의 쪽에 있다. $\varepsilon$에는 그런 앞부분이 없고, 한 걸음은 규칙에 맞는 쪽으로 글자 하나를 더한다.

(나) $v$가 $a$의 쪽에 있으면 찾기는 $v$의 앞부분을 모두 짧은 것부터 지나 $v$에 이른다. $v$가 아닌 앞부분 $w$에 이르렀다면 $\lambda(w) \ne a$이고 다음 상태는 $v$의 앞부분인 $w0$이나 $w1$이기 때문이다.

찾기는 걸음마다 상태의 길이가 $1$씩 늘고 마디의 길이는 $\operatorname{ht}(T)$ 이하이므로 멈추며, 살펴본 마디는 길이가 $0, 1, 2, \dots$인 마디 하나씩이므로 $\operatorname{ht}(T) + 1$개 이하이다.

$a = \lambda(u)$인 마디 $u$가 있으면, $u$는 $u$가 아닌 앞부분 $w$의 한쪽 자식의 자손이므로 탐색 나무의 조건에 의해 $a$의 쪽에 있다. (나)에 의해 찾기는 $u$에 이르고 거기서 멈춘다. 살펴본 마디는 $u$의 앞부분 $\operatorname{len}(u) + 1$개이다. $a$가 꼬리표가 아니면 마디에서 멈출 수 없으므로 빈자리 $v$에서 멈추고, 살펴본 마디는 $v$가 아닌 앞부분 $\operatorname{len}(v)$개이다. 이로써 (2)의 (i)과 (ii)가 나온다. (iii)에서 가장 깊은 마디의 꼬리표를 찾으면 $\operatorname{ht}(T) + 1$개를 살펴보고, 나머지는 [[size-and-height-of-a-binary-tree|이진 나무의 높이와 마디의 수]]의 (2)이다.

(3) $a$가 꼬리표가 아니고 $v$가 빈자리라 하자. $T \cup \{v\}$에서 $v$는 잎이고 $v$의 조상은 $v$의 앞부분이다. $T$의 마디들 사이의 조건은 이미 성립하므로, 더한 나무가 이진 탐색 나무인 것은 정확히 $v$가 $a$의 쪽에 있을 때이다. (가)에 의해 찾기가 멈춘 빈자리는 $a$의 쪽에 있다. 또 $a$의 쪽에 있는 빈자리가 $v'$이면 (나)에 의해 찾기가 $v'$에 이르러 멈추므로 $v'$은 그 빈자리이다.

**(4).** (i) 이진 나무의 순회의 (3)의 (iii)에 의해 $\operatorname{In}(T) = s \frown u\operatorname{In}(T_u) \frown t$이고, 갈아 끼운 나무의 중위 순회는 $s \frown u\operatorname{In}(T_{ub}) \frown t$이다. $b = 0$이면 $u\operatorname{In}(T_u) = u0\operatorname{In}(T_{u0}) \frown \langle u \rangle$이고, $b = 1$이면 $u0 \notin T$이므로 $u\operatorname{In}(T_u) = \langle u \rangle \frown u1\operatorname{In}(T_{u1})$이다. 새 나무에서 $uv$의 꼬리표는 $\lambda(ubv)$이므로, 새 중위 순회의 꼬리표의 열은 원래 열에서 $u$의 자리에 있던 항 하나를 뺀 것이다. 커지는 열에서 항을 빼도 커지므로 (1)에 의해 이진 탐색 나무이고, 꼬리표 전체는 $\lambda(u)$만 빠진 것이다. 새 마디 $uv$는 $ubv \in T$보다 짧으므로 높이는 커지지 않는다.

(ii) 비지 않은 이진 나무 $S$의 중위 순회의 첫 항은 $\varepsilon$에서 왼쪽 자식이 있는 동안 내려가 이르는 마디이다. $S_0 = \emptyset$이면 첫 항이 $\varepsilon$이고, 아니면 $0\operatorname{In}(S_0)$의 첫 항이므로 나무에 대한 귀납으로 나온다. $S = T_{u1}$에 쓰면 $m$은 $u1\operatorname{In}(T_{u1})$의 첫 항이다. 따라서 $\operatorname{In}(T)$에서 $m$은 $u$의 바로 다음에 나오고, 꼬리표의 열은 $\dots, \lambda(u), \lambda(m), \dots$ 꼴이다. $u$의 꼬리표를 $\lambda(m)$으로 바꾸고 $m$을 (i)의 방법으로 없애면, (i)에서 본 대로 중위 순회의 꼬리표의 열에서 $m$의 자리의 항이 빠진다. 결과는 원래 열에서 $\lambda(u)$를 뺀 것과 같다. 이 열은 커지므로 (1)에 의해 이진 탐색 나무이다. 높이는 (i)과 같은 까닭으로 커지지 않는다.
:::

## 예시와 반례

:::example[찾기와 넣기]
마디가 일곱인 나무 $\{\varepsilon, 0, 1, 00, 01, 10, 010\}$의 중위 순회는 $00, 0, 010, 01, \varepsilon, 10, 1$입니다. 여기에 $10, 20, 25, 30, 40, 50, 60$을 차례로 적으면 이진 탐색 나무가 됩니다((1)의 (ii)).

| 마디 | 꼬리표 | 마디 | 꼬리표 |
|---|---|---|---|
| $\varepsilon$ | $40$ | $01$ | $30$ |
| $0$ | $20$ | $10$ | $50$ |
| $1$ | $60$ | $010$ | $25$ |
| $00$ | $10$ | | |

$25$를 찾으면 $40$, $20$, $30$, $25$의 네 마디를 살펴봅니다. $35$를 찾으면 $40$보다 작으니 왼쪽, $20$보다 크니 오른쪽, $30$보다 크니 오른쪽으로 가서 빈자리 $011$에서 "없음"으로 끝납니다. $35$를 넣으면 마디 $011$이 생깁니다.
:::

:::example[세 가지 지우기]
위의 (35 를 넣기 전의) 나무에서 하나씩 따로 지워 봅니다.

- **잎**: $10$은 마디 $00$에 있고 자식이 없습니다. 빈 나무를 갈아 끼우므로 그 마디가 없어집니다.
- **자식이 하나**: $60$은 마디 $1$에 있고 왼쪽 자식 $50$만 있습니다. $50$이 마디 $1$로 올라옵니다.
- **자식이 둘**: $20$은 마디 $0$에 있습니다. 오른쪽 자식 $01$($30$)에서 왼쪽으로 내려가면 $010$($25$)이고 더 내려갈 수 없으므로 $m = 010$입니다. 마디 $0$에 $25$를 적고 $010$을 없앱니다.

셋째 뒤의 중위 순회는 $10, 25, 30, 40, 50, 60$으로 $20$만 빠졌습니다.
:::

:::counterexample[부모와 자식만 견주기]
$\varepsilon$에 $5$, $0$에 $2$, $01$에 $7$을 적으면, 왼쪽 자식 $2$는 부모 $5$보다 작고 오른쪽 자식 $7$은 부모 $2$보다 큽니다. 그러나 이진 탐색 나무가 아닙니다. $7$이 $5$의 왼쪽 가지에 있습니다. 실제로 $7$을 찾으면 $5$에서 오른쪽으로 가서 "없음"이 됩니다. 조건은 자식만이 아니라 자손 모두에 대한 것이어야 합니다.
:::

:::counterexample[지웠다가 다시 넣기]
위의 예의 나무에서 $20$을 지우고 다시 넣으면 처음 나무가 되지 않습니다. 지운 뒤 마디 $0$의 꼬리표는 $25$이고, $20$을 찾으면 $40$, $25$, $10$을 지나 빈자리 $001$에 이르므로 거기에 들어갑니다. 꼬리표의 집합은 같아도 모양이 다릅니다.
:::

## 확인 질문

:::check[꼬리표가 1, 2, 3 인 이진 탐색 나무는 몇 개인가?]
모양마다 꼬리표를 붙이는 방법이 하나이므로((1)의 (ii)) 마디가 셋인 이진 나무의 수와 같은 $5$개입니다.
:::

:::check[이진 탐색 나무의 전위 순회가 $6, 3, 1, 4, 9, 7$일 때 후위 순회를 구하시오.]
뿌리는 $6$이고 작은 $3, 1, 4$가 왼쪽, 큰 $9, 7$이 오른쪽입니다. 왼쪽은 $3$의 두 자식이 $1$과 $4$, 오른쪽은 $9$의 왼쪽 자식이 $7$입니다. 후위 순회는 $1, 4, 3, 7, 9, 6$입니다.
:::
