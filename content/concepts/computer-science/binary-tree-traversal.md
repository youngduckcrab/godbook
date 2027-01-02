---
title: 이진 나무의 순회
title_en: Traversals of a Binary Tree
aliases: [나무 순회, 트리 순회, 전위 순회, 중위 순회, 후위 순회, 전위 표기, 후위 표기, 수식 나무, tree traversal, preorder, inorder, postorder, expression tree, postfix notation]
kind: theorem
field: computer-science
msc: ["68P05", "68W40"]
level: undergrad
summary: 이진 나무의 마디를 한 줄로 늘어놓는 세 가지 방법을 재귀로 정한다. 뿌리를 두 부분나무보다 먼저 읽으면 전위, 둘 사이에 읽으면 중위, 나중에 읽으면 후위 순회이다. 두 마디 가운데 어느 것이 먼저 나오는지를 밝히고, 나무의 변을 따라 한 바퀴 돌면 세 순회가 모두 나온다는 것을 증명한다.
requires: [binary-tree, size-and-height-of-a-binary-tree, sorting-problem, algorithm-and-step-count, strong-induction, mathematical-induction, function-composition]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "10.4절 Binary Trees, Traversals of Binary Trees, src/S104.xml:49–87; Expression Trees, src/S104.xml:131–184; Exercises, src/S104.xml:289–326"
    checked: original
    note: "세 순회를 재귀로 정하는 것은 출처의 정의와 같다. 예시 '수식 나무와 괄호 없는 표기'는 출처의 수식 나무와 전위·후위 표기를 다른 식으로 적은 것이다. 예시 '마디가 일곱인 나무를 세 가지로 읽기'는 출처의 예 Traversal Examples(75–87행)와 같은 발상이다. 중위 순회가 괄호를 없앤다는 것도 출처에 있다(178행)."
  - ref: morin-open-data-structures
    loc: "Traversing Binary Trees, latex/binarytrees.tex:127–177; Discussion and Exercises, latex/binarytrees.tex:468–521, 529–534"
    checked: original
    note: "출처는 어디에서 왔는지를 보고 다음에 갈 곳을 정하여 재귀 없이 나무를 도는 방법을 적는다. (4)는 그 방법을 상태의 열로 적고, 세 순회가 한 바퀴의 기록에서 나온다는 것을 증명한 것이다. 세 순회의 번호로 조상인지와 깊이와 부분나무의 크기를 아는 법은 출처의 연습문제이며, 이 항목의 (3)의 (i)과 (ii)가 그에 해당한다. 출처의 번호는 0 부터이다. 나무의 모양을 2(n − 1)비트로 적는 연습문제(529–534행)는 도는 동안의 일을 기록하라고 귀띔하며, 그 수는 (4)에서 변을 따라 옮겨 가는 걸음의 수와 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이진 나무, 마디, 조상, 자손, $T_0$, $T_1$, $T_u$, 꼬리표는 [[binary-tree|이진 나무]]의 것이고, 빈자리는 [[size-and-height-of-a-binary-tree|이진 나무의 높이와 마디의 수]]의 것이다. 유한한 열 $\langle a_1, \dots, a_m \rangle$과 이어 붙이기 $\frown$는 [[sorting-problem|배열과 정렬]]의 것이다. 이 항목의 열은 마디를 항으로 가지므로, 뿌리 $\varepsilon$과 헷갈리지 않게 길이가 $0$인 열은 $\langle\,\rangle$로 쓴다. $u$가 $0$과 $1$의 열이고 $s = \langle v_1, \dots, v_m \rangle$이 $0$과 $1$의 열을 항으로 갖는 열이면 $us = \langle uv_1, \dots, uv_m \rangle$으로 쓴다.

**세 순회.** 이진 나무 $T$의 **전위 순회**(preorder) $\operatorname{Pre}(T)$, **중위 순회**(inorder) $\operatorname{In}(T)$, **후위 순회**(postorder) $\operatorname{Post}(T)$를 나무에 대한 재귀로 정한다. 빈 나무에서는 셋 다 $\langle\,\rangle$이고, $T \ne \emptyset$이면
$$
\begin{aligned}
&\operatorname{Pre}(T) = \langle \varepsilon \rangle \\
&\quad \frown 0\operatorname{Pre}(T_0) \frown 1\operatorname{Pre}(T_1), \\
&\operatorname{In}(T) = 0\operatorname{In}(T_0) \\
&\quad \frown \langle \varepsilon \rangle \frown 1\operatorname{In}(T_1), \\
&\operatorname{Post}(T) = 0\operatorname{Post}(T_0) \\
&\quad \frown 1\operatorname{Post}(T_1) \frown \langle \varepsilon \rangle
\end{aligned}
$$
이다. $(T, \lambda)$가 꼬리표 붙은 이진 나무이면, 항마다 $\lambda$를 적용한 열 $\lambda \circ \operatorname{Pre}(T)$, $\lambda \circ \operatorname{In}(T)$, $\lambda \circ \operatorname{Post}(T)$를 전위, 중위, 후위 순회의 **꼬리표의 열**이라 한다.

다음이 성립한다. $T$는 이진 나무이다.

1. (빠짐없이 한 번씩) 세 순회는 저마다 $T$의 모든 마디를 꼭 한 번씩 늘어놓은 길이 $|T|$인 열이다.
2. (어느 것이 먼저인가) $u$, $v$가 $T$의 서로 다른 마디라 하자.
   - (i) $u$가 $v$의 조상이면 전위 순회에서는 $u$가, 후위 순회에서는 $v$가 먼저 나온다. 중위 순회에서는 $v$가 $u0$의 자손이면 $v$가, $u1$의 자손이면 $u$가 먼저 나온다.
   - (ii) $u$가 $w0$의 자손이고 $v$가 $w1$의 자손인 마디 $w$가 있으면 세 순회에서 모두 $u$가 먼저 나온다.
3. (자리로 알 수 있는 것) 마디 $u$가 전위 순회에서 $p(u)$번째, 후위 순회에서 $q(u)$번째로 나온다고 하자.
   - (i) $u$가 $v$의 조상인 것은 정확히 $p(u) \le p(v)$이고 $q(v) \le q(u)$일 때이다.
   - (ii) $p(u) - q(u) = \operatorname{len}(u) - |T_u| + 1$이다.
   - (iii) (부분나무 갈아 끼우기) $u$가 $T$의 마디이거나 빈자리이고 $P$가 이진 나무라 하자. $u$를 앞부분으로 갖는 $T$의 마디를 모두 빼고 $uP$의 원소를 더한 집합을 $T'$이라 하면, $T'$은 이진 나무이고 $T'_u = P$이다. 또 $T$와 $u$로 정해지는 두 열 $s$, $t$가 있어 모든 $P$에서 $\operatorname{In}(T') = s \frown u\operatorname{In}(P) \frown t$이다. 특히 $\operatorname{In}(T) = s \frown u\operatorname{In}(T_u) \frown t$이다. 전위 순회와 후위 순회에서도 저마다의 $s$, $t$로 같은 말이 성립한다.
4. (한 바퀴 돌기) $T \ne \emptyset$이라 하자. 상태를 $u \in T$와 $j \in \{1, 2, 3\}$의 쌍 $(u, j)$로 하고, $(\varepsilon, 3)$을 끝난 상태로 한다. 다음 상태는 아래와 같다.
   - $(u, 1)$의 다음은 $u0 \in T$이면 $(u0, 1)$, 아니면 $(u, 2)$이다.
   - $(u, 2)$의 다음은 $u1 \in T$이면 $(u1, 1)$, 아니면 $(u, 3)$이다.
   - $(v0, 3)$의 다음은 $(v, 2)$, $(v1, 3)$의 다음은 $(v, 3)$이다.

   $(\varepsilon, 1)$에서 시작하면 모든 상태를 꼭 한 번씩 지나 $3|T| - 1$걸음 만에 멈추고, 그 가운데 변을 따라 옮겨 가는 걸음은 $2(|T| - 1)$번이다. 지나간 상태 가운데 둘째 성분이 $1$인 것, $2$인 것, $3$인 것의 첫째 성분을 차례로 적으면 각각 $\operatorname{Pre}(T)$, $\operatorname{In}(T)$, $\operatorname{Post}(T)$이다.
:::

:::english
Binary trees, nodes, ancestors, descendants, $T_0$, $T_1$, $T_u$ and labels are as in the entry on binary trees, and external nodes are as in the entry on height and number of nodes. Finite sequences $\langle a_1, \dots, a_m \rangle$ and concatenation $\frown$ are as in the entry on arrays and sorting. The sequences in this entry have nodes as terms, so to avoid confusion with the root $\varepsilon$ the sequence of length $0$ is written $\langle\,\rangle$. If $u$ is a sequence of $0$s and $1$s and $s = \langle v_1, \dots, v_m \rangle$ is a sequence whose terms are sequences of $0$s and $1$s, then $us = \langle uv_1, \dots, uv_m \rangle$.

The **preorder** $\operatorname{Pre}(T)$, **inorder** $\operatorname{In}(T)$ and **postorder** $\operatorname{Post}(T)$ of a binary tree $T$ are defined by recursion on trees. All three are $\langle\,\rangle$ for the empty tree, and for $T \ne \emptyset$
$$
\begin{aligned}
&\operatorname{Pre}(T) = \langle \varepsilon \rangle \\
&\quad \frown 0\operatorname{Pre}(T_0) \frown 1\operatorname{Pre}(T_1), \\
&\operatorname{In}(T) = 0\operatorname{In}(T_0) \\
&\quad \frown \langle \varepsilon \rangle \frown 1\operatorname{In}(T_1), \\
&\operatorname{Post}(T) = 0\operatorname{Post}(T_0) \\
&\quad \frown 1\operatorname{Post}(T_1) \frown \langle \varepsilon \rangle.
\end{aligned}
$$
For a labeled binary tree $(T, \lambda)$, the sequences $\lambda \circ \operatorname{Pre}(T)$, $\lambda \circ \operatorname{In}(T)$, $\lambda \circ \operatorname{Post}(T)$ obtained by applying $\lambda$ to each term are the **label sequences** of the preorder, inorder and postorder.

The following hold for a binary tree $T$.

1. Each of the three traversals is a sequence of length $|T|$ listing every node of $T$ exactly once.
2. Let $u$, $v$ be different nodes of $T$. (i) If $u$ is an ancestor of $v$, then $u$ comes first in the preorder and $v$ comes first in the postorder. In the inorder, $v$ comes first if $v$ is a descendant of $u0$, and $u$ comes first if $v$ is a descendant of $u1$. (ii) If there is a node $w$ such that $u$ is a descendant of $w0$ and $v$ is a descendant of $w1$, then $u$ comes first in all three traversals.
3. Let $u$ be the $p(u)$-th term of the preorder and the $q(u)$-th term of the postorder. (i) $u$ is an ancestor of $v$ if and only if $p(u) \le p(v)$ and $q(v) \le q(u)$. (ii) $p(u) - q(u) = \operatorname{len}(u) - |T_u| + 1$. (iii) If $u$ is a node or an external node of $T$ and $P$ is a binary tree, then the set $T'$ consisting of the $v \in T$ of which $u$ is not a prefix, together with $uP$, is a binary tree with $T'_u = P$. Moreover there are two sequences $s$, $t$ determined by $T$ and $u$ such that $\operatorname{In}(T') = s \frown u\operatorname{In}(P) \frown t$ for all $P$. In particular $\operatorname{In}(T) = s \frown u\operatorname{In}(T_u) \frown t$. The same holds for the preorder and the postorder, each with its own $s$, $t$.
4. Let $T \ne \emptyset$. Take as states the pairs $(u, j)$ with $u \in T$ and $j \in \{1, 2, 3\}$, and let $(\varepsilon, 3)$ be the final state. The next state is as follows. After $(u, 1)$ comes $(u0, 1)$ if $u0 \in T$, and $(u, 2)$ otherwise. After $(u, 2)$ comes $(u1, 1)$ if $u1 \in T$, and $(u, 3)$ otherwise. After $(v0, 3)$ comes $(v, 2)$, and after $(v1, 3)$ comes $(v, 3)$. Starting from $(\varepsilon, 1)$, every state is visited exactly once, the run stops after $3|T| - 1$ steps, and $2(|T| - 1)$ of these steps move along an edge. Writing down in order the first components of the visited states whose second component is $1$, $2$ and $3$ gives $\operatorname{Pre}(T)$, $\operatorname{In}(T)$ and $\operatorname{Post}(T)$, respectively.
:::

## 직관

나무를 말로 불러 주려면 마디를 한 줄로 늘어놓아야 합니다. 뿌리, 왼쪽 부분나무, 오른쪽 부분나무 세 덩이를 놓는 차례를 정하면 되는데, 왼쪽을 오른쪽보다 먼저 두기로 하면 남는 것은 뿌리를 어디에 두느냐뿐입니다. 앞에 두면 전위, 가운데 두면 중위, 뒤에 두면 후위입니다. 그리고 부분나무도 같은 방법으로 늘어놓습니다.

손으로 할 때는 이렇게 하면 편합니다. 나무를 그리고 뿌리의 왼쪽에서 시작해, 나무의 바깥 테두리를 왼손으로 짚으며 한 바퀴 돕니다. 마디마다 세 번 지나갑니다. 내려오면서 왼쪽 옆을, 왼쪽 가지를 다 보고 나서 아래를, 오른쪽 가지까지 다 보고 나서 오른쪽 옆을 지납니다. 첫째로 지날 때 이름을 적으면 전위, 둘째에 적으면 중위, 셋째에 적으면 후위 순회입니다. (4)가 바로 이것입니다. 자식이 없는 쪽은 그 자리에서 곧바로 다음 차례가 됩니다.

책의 차례를 읽는 순서가 전위 순회입니다. 1장의 제목을 읽고 1장의 절들을 읽고, 다 읽으면 2장으로 갑니다. 후위 순회는 아래 일이 끝나야 위의 일을 할 수 있을 때의 차례입니다. 폴더의 크기를 재려면 안에 든 폴더의 크기부터 알아야 합니다. 중위 순회는 그림을 위에서 눌러 납작하게 만들었을 때 왼쪽에서 오른쪽으로 읽는 차례입니다. 이 차례는 [[binary-search-tree|이진 탐색 나무]]에서 값이 커지는 차례가 됩니다.

(2)에 따르면 전위 순회의 차례는 마디의 이름을 사전의 낱말처럼 늘어놓은 것과 같습니다. 앞부분이 먼저이고, 처음으로 달라지는 글자가 $0$인 쪽이 먼저입니다.

:::figure{name="binary-tree-traversal" alt="마디 일곱 개의 나무를 바깥 테두리를 따라 도는 길. 뿌리의 왼쪽에서 시작해 마디를 둘째로 지날 때마다 점을 찍었고, 나, 무, 를, 읽의 네 마디까지 적었다. 남은 길은 점선이다."}
아래 첫 예시의 나무를 (4)처럼 한 바퀴 도는 길입니다. 마디 $u$마다 길은 상태 $(u, 1)$, $(u, 2)$, $(u, 3)$으로 세 번 지나가고, 점은 고른 차례로 지나는 자리입니다. 첫째로 지날 때 적으면 전위, 둘째이면 중위, 셋째이면 후위 순회입니다. 길은 그대로인데 적는 때만 달라지는 것을 보십시오.
:::

## 증명

:::idea
뿌리와 두 부분나무로 나누면 (1)–(3)은 모두 나무에 대한 귀납이다. (4)는 "$(u, 1)$에서 시작하면 $u$의 자손을 모두 돌고 $(u, 3)$에 이른다"를 부분나무의 크기에 대한 귀납으로 보인다.
:::

:::hint
(3)의 (ii): 전위 순회에서 $u$보다 먼저 나오는 마디는 어떤 것들인가? 후위 순회에서는? 두 무리에 함께 들어가는 마디를 빼 보라.
:::

:::proof
**(1).** 나무에 대한 귀납([[binary-tree|이진 나무]]의 (3))이다. 빈 나무에서는 분명하다. $T \ne \emptyset$이면 귀납 가정에 의해 $b = 0, 1$에서 $b\operatorname{Pre}(T_b)$는 $bT_b$의 원소를 꼭 한 번씩 늘어놓는다. $T$는 서로소인 $\{\varepsilon\}$, $0T_0$, $1T_1$의 합집합이므로(같은 항목의 (2)) $\operatorname{Pre}(T)$는 $T$의 원소를 꼭 한 번씩 늘어놓는다. 중위와 후위는 세 덩이의 차례만 다르다.

**(2).** 나무에 대한 귀납이다. 서로 다른 두 마디가 있으므로 $T \ne \emptyset$이다.

(i) $u = \varepsilon$이면 $v \in 0T_0$이거나 $v \in 1T_1$이다. 곧 $v$는 $u0$의 자손이거나 $u1$의 자손이고, 정의의 세 식에서 차례를 읽으면 된다. $u \ne \varepsilon$이면 $u = bu'$, $v = bv'$이고 $u'$은 $T_b$에서 $v'$의 조상이다. $v$가 $uc$의 자손인 것은 $v'$이 $u'c$의 자손인 것이다($c = 0, 1$). $b\operatorname{Pre}(T_b)$ 등은 $T$의 순회 안에 그 차례대로 들어 있으므로 귀납 가정에서 나온다.

(ii) $w = \varepsilon$이면 $u \in 0T_0$, $v \in 1T_1$이고 세 식에서 모두 앞의 것이 먼저이다. $w = bw'$이면 $u$와 $v$가 모두 $bT_b$에 속하므로 귀납 가정에서 나온다.

**(3).** (i) $u = v$이면 분명하다. $u \ne v$라 하자. $u$가 $v$의 조상이면 (2)의 (i)에 의해 $p(u) < p(v)$, $q(v) < q(u)$이다. 아니면 이진 나무의 (5)에 의해, $v$가 $u$의 조상이어서 $p(v) < p(u)$이거나, (2)의 (ii)에 의해 전위와 후위에서 같은 쪽이 먼저이다. 어느 경우에도 $p(u) \le p(v)$와 $q(v) \le q(u)$가 함께 성립하지 않는다.

(ii) $u$와 다른 마디를 이진 나무의 (5)에 따라 나눈다. $u$의 조상은 $\operatorname{len}(u)$개, $u$의 자손은 $|T_u| - 1$개이다($u$를 뺀 수). 나머지 가운데 (2)의 (ii)에 의해 $u$보다 먼저 나오는 것의 수를 $\ell$이라 하면, 이것은 전위와 후위에서 같다. 전위 순회에서 $u$보다 먼저인 것은 조상과 이 $\ell$개이고, 후위 순회에서는 자손과 이 $\ell$개이다. 그러므로 $p(u) = \operatorname{len}(u) + \ell + 1$, $q(u) = |T_u| - 1 + \ell + 1$이고, 빼면 된다.

(iii) $\operatorname{len}(u)$에 대한 [[mathematical-induction|귀납법]]이다. $u = \varepsilon$이면 $T' = P$이고 $s = t = \langle\,\rangle$이다. $u = bu'$이라 하자. $T$가 빈 나무이면 마디가 없고 빈자리는 $\varepsilon$뿐이므로 $T \ne \emptyset$이다. $u'$은 $T_b$의 마디이거나 빈자리이다([[size-and-height-of-a-binary-tree|이진 나무의 높이와 마디의 수]]의 (3)의 (ii)). $T'$은 $\varepsilon$을 갖고, $T'$에서 $b$로 시작하는 마디들의 첫 글자를 지운 집합은 $T_b$에서 $u'$의 자리를 $P$로 갈아 끼운 것이며, 다른 쪽은 $T$와 같다. 귀납 가정과 이진 나무의 (2)의 (ii)에 의해 $T'$은 이진 나무이고 $T'_u = (T'_b)_{u'} = P$이다. $T_b$와 $u'$에 대한 두 열을 $s'$, $t'$이라 하고 $c$를 $b$가 아닌 쪽이라 하자. 정의의 식에 $b\operatorname{In}(T'_b) = bs' \frown u\operatorname{In}(P) \frown bt'$을 넣으면 된다. $b = 0$이면 $s = 0s'$, $t = 0t' \frown \langle \varepsilon \rangle \frown 1\operatorname{In}(T_1)$이고, $b = 1$이면 $s = 0\operatorname{In}(T_0) \frown \langle \varepsilon \rangle \frown 1s'$, $t = 1t'$이다. 전위와 후위에서도 $T_c$의 순회와 $\langle \varepsilon \rangle$은 $P$와 상관없으므로 같은 방법으로 $s$, $t$를 얻는다. $P = T_u$이면 $T' = T$이다.

**(4).** 상태의 열 $W(T)$를 재귀로 정한다. $W(\emptyset) = \langle\,\rangle$이고 $T \ne \emptyset$이면
$$
\begin{aligned}
W(T) &= \langle (\varepsilon, 1) \rangle \frown 0W(T_0) \\
&\quad \frown \langle (\varepsilon, 2) \rangle \frown 1W(T_1) \\
&\quad \frown \langle (\varepsilon, 3) \rangle
\end{aligned}
$$
이다. 여기서 $bW(T_b)$는 모든 항의 첫째 성분 앞에 $b$를 붙인 열이다. 나무에 대한 귀납으로, $W(T)$는 모든 상태를 꼭 한 번씩 늘어놓고 길이가 $3|T|$이며, 둘째 성분이 $1$, $2$, $3$인 것을 골라 첫째 성분을 적은 것은 $\operatorname{Pre}(T)$, $\operatorname{In}(T)$, $\operatorname{Post}(T)$와 같다. 세 재귀식이 그대로 겹치기 때문이다.

$v \in T$이면 상태 $(v, 1)$에서 시작해 $vW(T_v)$의 상태를 차례로 지나 $(v, 3)$에 이른다는 것을 $|T_v|$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $v0 \in T$이면 $(v, 1)$의 다음은 $(v0, 1)$이고, $|T_{v0}| < |T_v|$이므로 귀납 가정에 의해 $v0W(T_{v0})$을 지나 $(v0, 3)$에 이르며 그 다음은 $(v, 2)$이다. $v0 \notin T$이면 다음이 바로 $(v, 2)$이고 $T_{v0} = \emptyset$이다. $(v, 2)$에서 $(v, 3)$까지도 $v1$로 같다. 지나간 상태를 이으면 $vW(T_v)$이다.

$v = \varepsilon$으로 두면 $(\varepsilon, 1)$에서 $W(T)$를 지나 $(\varepsilon, 3)$에서 멈추고, 걸음은 $3|T| - 1$번이다. 변을 따라 옮겨 가는 걸음은 $(u, 1)$로 들어가거나 $(u, 3)$에서 나오는 걸음이다($u \ne \varepsilon$). 상태마다 한 번씩 지나므로 $u$마다 두 번, 모두 $2(|T| - 1)$번이다.
:::

## 예시와 반례

:::example[마디가 일곱인 나무를 세 가지로 읽기]
$T = \{\varepsilon, 0, 1, 00, 01, 10, 010\}$에 꼬리표를 $\varepsilon$ 는, $0$ 무, $1$ 서, $00$ 나, $01$ 읽, $10$ 순, $010$ 를로 붙입니다. 전위 순회를 재귀로 풀어 보겠습니다.

- 뿌리 "는"을 적고, 왼쪽 부분나무(무, 나, 읽, 를)와 오른쪽 부분나무(서, 순)를 차례로 읽습니다.
- 왼쪽: "무"를 적고, 그 왼쪽 "나", 그 오른쪽은 "읽"과 그 왼쪽 자식 "를"입니다. 무, 나, 읽, 를이 됩니다.
- 오른쪽: "서"를 적고 그 왼쪽 자식 "순"을 적습니다.

| 순회 | 마디 | 꼬리표 |
|---|---|---|
| 전위 | $\varepsilon, 0, 00, 01, 010, 1, 10$ | 는 무 나 읽 를 서 순 |
| 중위 | $00, 0, 010, 01, \varepsilon, 10, 1$ | 나 무 를 읽 는 순 서 |
| 후위 | $00, 010, 01, 0, 10, 1, \varepsilon$ | 나 를 읽 무 순 서 는 |

중위 순회에서 "무"의 왼쪽 가지 "나"가 먼저, 오른쪽 가지의 "를"과 "읽"이 나중에 나옵니다. "읽"의 자식 "를"은 왼쪽 자식이므로 "읽"보다 먼저입니다. 꼬리표는 중위 순회에서 "나무를 읽는 순서"가 되도록 붙인 것입니다.
:::

:::example[한 바퀴 돌기의 기록]
더 작은 나무 $\{\varepsilon, 0, 01, 1\}$에서 (4)의 상태를 모두 적습니다. 마디 $4$개이므로 상태는 $12$개, 걸음은 $11$번입니다.

| 차례 | 상태 | 차례 | 상태 |
|---|---|---|---|
| $1$ | $(\varepsilon, 1)$ | $7$ | $(0, 3)$ |
| $2$ | $(0, 1)$ | $8$ | $(\varepsilon, 2)$ |
| $3$ | $(0, 2)$ | $9$ | $(1, 1)$ |
| $4$ | $(01, 1)$ | $10$ | $(1, 2)$ |
| $5$ | $(01, 2)$ | $11$ | $(1, 3)$ |
| $6$ | $(01, 3)$ | $12$ | $(\varepsilon, 3)$ |

둘째 성분이 $1$인 것만 적으면 $\varepsilon, 0, 01, 1$(전위), $2$인 것만 적으면 $0, 01, \varepsilon, 1$(중위), $3$인 것만 적으면 $01, 0, 1, \varepsilon$(후위)입니다. 변을 따라 옮겨 간 걸음은 $1 \to 2$, $3 \to 4$, $6 \to 7$, $7 \to 8$, $8 \to 9$, $11 \to 12$번째 사이의 여섯 번으로 $2 \cdot 3$과 같습니다.
:::

:::example[수식 나무와 괄호 없는 표기]
식 $(3 + 4) \times (9 - 2)$를 이진 나무로 적습니다. 마지막에 하는 계산 $\times$가 뿌리이고, 왼쪽 부분나무는 $3 + 4$, 오른쪽 부분나무는 $9 - 2$입니다. 수는 모두 잎에 놓입니다.

| 순회 | 꼬리표의 열 |
|---|---|
| 전위 | $\times\ +\ 3\ 4\ -\ 9\ 2$ |
| 중위 | $3\ +\ 4\ \times\ 9\ -\ 2$ |
| 후위 | $3\ 4\ +\ 9\ 2\ -\ \times$ |

후위 순회는 괄호 없이도 계산할 수 있습니다. 왼쪽부터 읽으면서 수가 나오면 줄 끝에 적어 두고, 기호가 나오면 줄 끝의 두 수를 지우고 계산한 값을 적습니다.

| 읽은 것 | 적힌 수 |
|---|---|
| $3$, $4$ | $3, 4$ |
| $+$ | $7$ |
| $9$, $2$ | $7, 9, 2$ |
| $-$ | $7, 7$ |
| $\times$ | $49$ |

중위 순회에서는 괄호가 사라졌습니다. $3 + 4 \times 9 - 2$를 평소처럼 읽으면 $37$이 되어 다른 식이 됩니다.
:::

:::example[전위와 후위의 자리로 깊이 알기]
첫 예의 나무에서 마디 $01$은 전위 순회의 $4$번째, 후위 순회의 $3$번째입니다. 깊이는 $2$이고 부분나무 $T_{01} = \{\varepsilon, 0\}$의 마디는 $2$개이므로 $4 - 3 = 2 - 2 + 1$로 (3)의 (ii)와 맞습니다.
:::

:::counterexample[중위 순회에서는 조상이 먼저라고 정해지지 않는다]
첫 예의 나무에서 $0$은 $00$과 $01$의 부모입니다. 중위 순회에서 $00$은 $0$보다 먼저, $01$은 나중에 나옵니다. 어느 쪽 자식의 자손인지를 알아야 차례를 말할 수 있습니다.
:::

## 확인 질문

:::check[세 순회가 모두 같은 이진 나무를 모두 찾으시오.]
빈 나무와 마디가 하나인 나무뿐입니다. 마디가 둘 이상이면 뿌리가 전위 순회에서는 맨 앞, 후위 순회에서는 맨 뒤에 나오므로 두 열이 다릅니다.
:::

:::check[전위 순회와 중위 순회가 같은 이진 나무는 어떤 모양인가?]
왼쪽 자식이 하나도 없는 나무입니다. 왼쪽 자식 $u0$이 있으면 전위에서는 $u$가, 중위에서는 $u0$이 먼저입니다. 왼쪽 자식이 없으면 두 마디 가운데 하나는 늘 다른 하나의 조상이고 자손은 오른쪽에 있으므로, 두 순회에서 모두 조상이 먼저입니다.
:::
