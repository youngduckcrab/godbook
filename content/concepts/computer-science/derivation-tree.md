---
title: 유도 나무
title_en: Derivation Tree
aliases: [구문 나무, 파스 트리, 뿌리 변수, 유도 나무의 수확, 유도 나무의 크기, 유도 나무의 높이, 부분나무 바꿔 넣기, parse tree, syntax tree, yield of a derivation tree]
kind: definition
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 문맥자유문법의 유도 나무는 어느 변수에 어느 생성규칙을 썼는지를 순서와 관계없이 적은 것이다. 생성규칙과 글자를 기호로 쓰는 기호열로 정의하고, 한 가지로만 읽힌다는 것, 나무 위에서 재귀로 함수를 정할 수 있다는 것, 뿌리 변수가 같은 부분나무를 바꿔 넣어도 유도 나무라는 것을 보인다.
requires: [context-free-grammar, formal-language, string-of-symbols, closure-under-operations, set, set-operations, cartesian-product, function, finite-set, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: afp-formal-languages
    loc: "Parse_Tree.thy:9–31 (datatype ptree, size_pt, root, fringe, parse_tree), 218–333 (subsection Positions and Subtrees, Subtree replacement: sub_pt, subst_pt, parse_tree_sub_pt, root_subst_pt', parse_tree_subst_pt), 385 (fringe_subst_pt)"
    checked: original
    note: "출처는 유도 나무를 자식의 목록을 갖는 귀납적 자료형으로 정의하고, 바꾸지 않은 변수도 잎으로 허락한다. 이 항목은 유도 나무를 기호열로 정의하고 잎이 모두 글자이거나 오른쪽이 빈 규칙인 것만 다룬다. 크기는 출처의 size_pt 와 같이 규칙을 쓴 횟수이다. (7)의 바꿔 넣기는 parse_tree_subst_pt, root_subst_pt', fringe_subst_pt 와 같은 내용이고, 출처는 부분나무의 자리를 자식의 번호를 늘어놓은 목록으로, 여기서는 기호열 안의 자리로 적는다. (3)과 (4)는 나무를 기호열로 적었기 때문에 필요한 진술이다."
  - ref: moore-automata-languages-grammars
    loc: "9절, p.18 (그림 7과 유도 나무를 말로 소개한 곳)"
    checked: original
    note: "출처는 영어 문장의 그림 하나로 유도 나무를 소개한다. 정의는 따르지 않았다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 유도와 유도 나무의 증명을 다시 따지고 작은 문법에서 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법 $G = (V, \Sigma, P, S)$와 생성규칙은 [[context-free-grammar|문맥자유문법]]의 것이고, 단어와 차례로 이어 붙이기는 [[formal-language|언어와 언어의 연산]]의 것이다. 기호열, 앞부분, 진앞부분, 무게는 [[string-of-symbols|기호열]]의 것이고, 규칙의 집합에 대한 닫힘은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이다.

**나무의 기호.** 글자 $a \in \Sigma$마다 $\bar{a} = (0, a)$, 생성규칙 $r \in P$마다 $\bar{r} = (1, r)$로 두고, 유한집합
$$
Y = \{\bar{a} : a \in \Sigma\} \cup \{\bar{r} : r \in P\}
$$
의 원소를 $G$의 **나무 기호**라 한다. $\bar{a}$를 글자 기호, $\bar{r}$를 규칙 기호라 부른다.

**유도 나무.** 생성규칙 $r = (A, X_1 \cdots X_k)$($k \ge 0$, $X_i \in V \cup \Sigma$)와 기호열 $t_1, \dots, t_k \in Y^*$로서 $X_i \in \Sigma$인 모든 $i$에서 $t_i = \bar{X_i}$인 것마다, 다음 규칙을 하나씩 둔다: $X_i \in V$인 $i$를 작은 것부터 늘어놓아 얻는 $(X_i, t_i)$의 열을 전제로 하고
$$
(A,\ \bar{r} t_1 t_2 \cdots t_k)
$$
를 결론으로 하는 $V \times Y^*$ 위의 규칙. 이 규칙 전체에 대한 $\emptyset$의 닫힘을 $\mathcal{D}_G \subseteq V \times Y^*$로 쓴다. $(A, t) \in \mathcal{D}_G$일 때 $t$를 **뿌리 변수**가 $A$인 $G$의 **유도 나무**(derivation tree)라 한다. 아래 (1)에 의해 뿌리 변수는 $t$로 정해진다.

**수확, 크기, 높이.** 유도 나무 $t = \bar{r} t_1 \cdots t_k$에 대하여
- **수확**(yield) $\operatorname{yd}(t) \in \Sigma^*$는 $t$에서 규칙 기호를 지우고 글자 기호 $\bar{a}$를 $a$로 바꾼 단어이다. 모든 기호열 $s \in Y^*$에 대해서도 같은 방법으로 $\operatorname{yd}(s)$를 정한다. 그러면 $\operatorname{yd}(ss') = \operatorname{yd}(s)\operatorname{yd}(s')$이다.
- **크기** $\operatorname{sz}(t)$는 $t$에서 규칙 기호가 나오는 자리의 개수이다. 모든 $s \in Y^*$에 대해서도 같은 방법으로 정한다.
- **높이** $\operatorname{ht}(t)$는 $1 + \max\{\operatorname{ht}(t_i) : X_i \in V\}$이다. $X_i \in V$인 $i$가 없으면 $1$이다. 아래 (5)에 의해 잘 정해진다.

다음이 성립한다.

1. (모양) $A \in V$이고 $t \in Y^*$라 하자. $t$가 뿌리 변수가 $A$인 유도 나무인 것은 정확히 다음을 만족하는 생성규칙 $r = (A, X_1 \cdots X_k)$와 $t_1, \dots, t_k \in Y^*$가 있을 때이다: $t = \bar{r} t_1 \cdots t_k$이고, $X_i \in \Sigma$이면 $t_i = \bar{X_i}$, $X_i \in V$이면 $t_i$는 뿌리 변수가 $X_i$인 유도 나무이다. 특히 유도 나무의 첫 기호는 규칙 기호이고, 뿌리 변수는 그 규칙의 왼쪽이다.
2. (나무에 대한 귀납법) 모든 생성규칙 $r = (A, X_1 \cdots X_k)$와 (1)과 같은 $t_1, \dots, t_k$에서, $X_i \in V$인 모든 $t_i$가 어떤 성질을 가지면 $\bar{r} t_1 \cdots t_k$도 그 성질을 가진다고 하자. 그러면 모든 유도 나무가 그 성질을 가진다.
3. (무게) 글자 기호에서 $-1$, 오른쪽의 길이가 $k$인 규칙 $r$의 $\bar{r}$에서 $k - 1$인 함수에 대한 무게를 $W$라 하자. $t$가 유도 나무이면 $W(t) = -1$이고, $w$가 $t$의 진앞부분이면 $W(w) \ge 0$이다. 따라서 유도 나무의 진앞부분은 유도 나무가 아니고, 유도 나무 $t$, $t'$과 $u, u' \in Y^*$에 대하여 $tu = t'u'$이면 $t = t'$이고 $u = u'$이다.
4. (유일한 읽기) 유도 나무 $t$에 대하여 (1)의 $r$과 $t_1, \dots, t_k$는 하나로 정해진다. $X_i \in V$인 $t_i$를 $t$의 **자식 나무**라 한다.
5. (나무에 대한 재귀) $Z$가 집합이고, 생성규칙 $r$마다, $r$의 오른쪽에 변수가 나오는 자리가 $m_r$개일 때 함수 $g_r : Z^{\{1, \dots, m_r\}} \to Z$가 주어져 있다고 하자. 유도 나무 전체의 집합에서 $Z$로의 함수 $f$로서, 첫 기호가 $\bar{r}$이고 자식 나무가 왼쪽부터 차례로 $s_1, \dots, s_{m_r}$인 모든 유도 나무 $t$에서 $f(t) = g_r(\langle f(s_1), \dots, f(s_{m_r}) \rangle)$인 것이 정확히 하나 있다.
6. (수확과 크기의 계산) (1)의 $t = \bar{r}t_1 \cdots t_k$에서
   $$
   \begin{aligned}
   \operatorname{yd}(t) &= \operatorname{yd}(t_1) \cdots \operatorname{yd}(t_k), \\
   \operatorname{sz}(t) &= 1 + \operatorname{sz}(t_1) + \dots + \operatorname{sz}(t_k)
   \end{aligned}
   $$
   이다. $X_i \in \Sigma$이면 $\operatorname{yd}(t_i) = X_i$이고 $\operatorname{sz}(t_i) = 0$이다. 유도 나무의 크기와 높이는 $1$ 이상이고 높이는 크기 이하이다.
7. (바꿔 넣기) $t$가 유도 나무이고 $\alpha, \beta \in Y^*$이며 $t = \alpha s \beta$인 $s$가 뿌리 변수가 $B$인 유도 나무라 하자. $s'$도 뿌리 변수가 $B$인 유도 나무이면 $\alpha s' \beta$는 $t$와 뿌리 변수가 같은 유도 나무이고, 그 수확은 $\operatorname{yd}(\alpha)\operatorname{yd}(s')\operatorname{yd}(\beta)$, 크기는 $\operatorname{sz}(t) - \operatorname{sz}(s) + \operatorname{sz}(s')$이다. 또 $t$의 자리 $i$에 규칙 기호가 있으면, $\alpha$의 길이가 $i - 1$이고 $t = \alpha s \beta$인 유도 나무 $s$가 정확히 하나 있다. 이런 $s$를 $t$의 **부분나무**라 한다.
8. (가장 긴 길) $t$가 높이 $h$인 유도 나무이면, $s_1 = t$이고 $1 \le j < h$에서 $s_{j+1}$이 $s_j$의 자식 나무이며 $\operatorname{ht}(s_j) = h + 1 - j$인 유도 나무의 열 $s_1, \dots, s_h$가 있다. 이때 $1 \le j < h$에서 $s_j = \alpha_j s_{j+1} \beta_j$이고 $\alpha_j \ne \varepsilon$인 $\alpha_j, \beta_j \in Y^*$가 있다.
:::

:::english
Context-free grammars $G = (V, \Sigma, P, S)$ and production rules are as in "context-free grammar"; words and the concatenation of several words are as in "languages and operations on languages". Strings, prefixes, proper prefixes and weights are as in "string of symbols", and the closure under a set of rules is as in "the smallest subset closed under rules".

**Tree symbols.** For each letter $a \in \Sigma$ put $\bar{a} = (0, a)$ and for each production rule $r \in P$ put $\bar{r} = (1, r)$. The elements of the finite set
$$
Y = \{\bar{a} : a \in \Sigma\} \cup \{\bar{r} : r \in P\}
$$
are called the **tree symbols** of $G$; $\bar{a}$ is a letter symbol and $\bar{r}$ is a rule symbol.

**Derivation trees.** For each production rule $r = (A, X_1 \cdots X_k)$ ($k \ge 0$, $X_i \in V \cup \Sigma$) and each choice of strings $t_1, \dots, t_k \in Y^*$ with $t_i = \bar{X_i}$ for all $i$ with $X_i \in \Sigma$, take the following rule on $V \times Y^*$: its premises are the pairs $(X_i, t_i)$ with $X_i \in V$, in increasing order of $i$, and its conclusion is
$$
(A,\ \bar{r} t_1 t_2 \cdots t_k).
$$
The closure of $\emptyset$ under all these rules is written $\mathcal{D}_G \subseteq V \times Y^*$. If $(A, t) \in \mathcal{D}_G$, then $t$ is called a **derivation tree** of $G$ with **root variable** $A$. By (1) below, the root variable is determined by $t$.

**Yield, size, height.** For a derivation tree $t = \bar{r} t_1 \cdots t_k$: the **yield** $\operatorname{yd}(t) \in \Sigma^*$ is the word obtained from $t$ by deleting the rule symbols and replacing each letter symbol $\bar{a}$ by $a$; $\operatorname{yd}(s)$ is defined in the same way for every string $s \in Y^*$, so $\operatorname{yd}(ss') = \operatorname{yd}(s)\operatorname{yd}(s')$. The **size** $\operatorname{sz}(t)$ is the number of positions of $t$ holding a rule symbol, and is defined in the same way for every $s \in Y^*$. The **height** $\operatorname{ht}(t)$ is $1 + \max\{\operatorname{ht}(t_i) : X_i \in V\}$, or $1$ if there is no $i$ with $X_i \in V$; it is well defined by (5) below.

The following hold.

1. (Shape) Let $A \in V$ and $t \in Y^*$. Then $t$ is a derivation tree with root variable $A$ exactly when there are a production rule $r = (A, X_1 \cdots X_k)$ and $t_1, \dots, t_k \in Y^*$ such that $t = \bar{r} t_1 \cdots t_k$, $t_i = \bar{X_i}$ if $X_i \in \Sigma$, and $t_i$ is a derivation tree with root variable $X_i$ if $X_i \in V$. In particular the first symbol of a derivation tree is a rule symbol, and the root variable is the left-hand side of that rule.
2. (Induction on trees) Suppose that for every production rule $r = (A, X_1 \cdots X_k)$ and $t_1, \dots, t_k$ as in (1), if all $t_i$ with $X_i \in V$ have a certain property then so does $\bar{r} t_1 \cdots t_k$. Then every derivation tree has the property.
3. (Weight) Let $W$ be the weight for the function with value $-1$ at letter symbols and value $k - 1$ at $\bar{r}$ when the right-hand side of $r$ has length $k$. If $t$ is a derivation tree then $W(t) = -1$, and $W(w) \ge 0$ for every proper prefix $w$ of $t$. Hence no proper prefix of a derivation tree is a derivation tree, and if $tu = t'u'$ for derivation trees $t$, $t'$ and $u, u' \in Y^*$, then $t = t'$ and $u = u'$.
4. (Unique readability) For a derivation tree $t$, the rule $r$ and the strings $t_1, \dots, t_k$ in (1) are uniquely determined. The $t_i$ with $X_i \in V$ are called the **child trees** of $t$.
5. (Recursion on trees) Let $Z$ be a set and, for each production rule $r$ whose right-hand side has $m_r$ positions holding a variable, let a function $g_r : Z^{\{1, \dots, m_r\}} \to Z$ be given. There is exactly one function $f$ from the set of all derivation trees to $Z$ such that $f(t) = g_r(\langle f(s_1), \dots, f(s_{m_r}) \rangle)$ for every derivation tree $t$ whose first symbol is $\bar{r}$ and whose child trees are $s_1, \dots, s_{m_r}$ from left to right.
6. (Computing yield and size) For $t = \bar{r}t_1 \cdots t_k$ as in (1),
   $$
   \begin{aligned}
   \operatorname{yd}(t) &= \operatorname{yd}(t_1) \cdots \operatorname{yd}(t_k), \\
   \operatorname{sz}(t) &= 1 + \operatorname{sz}(t_1) + \dots + \operatorname{sz}(t_k).
   \end{aligned}
   $$
   If $X_i \in \Sigma$ then $\operatorname{yd}(t_i) = X_i$ and $\operatorname{sz}(t_i) = 0$. The size and the height of a derivation tree are at least $1$, and the height is at most the size.
7. (Replacement) Let $t$ be a derivation tree and $t = \alpha s \beta$ with $\alpha, \beta \in Y^*$ and $s$ a derivation tree with root variable $B$. If $s'$ is also a derivation tree with root variable $B$, then $\alpha s' \beta$ is a derivation tree with the same root variable as $t$; its yield is $\operatorname{yd}(\alpha)\operatorname{yd}(s')\operatorname{yd}(\beta)$ and its size is $\operatorname{sz}(t) - \operatorname{sz}(s) + \operatorname{sz}(s')$. Moreover, if the position $i$ of $t$ holds a rule symbol, there is exactly one derivation tree $s$ with $t = \alpha s \beta$ where $\alpha$ has length $i - 1$. Such an $s$ is called a **subtree** of $t$.
8. (A longest path) If $t$ is a derivation tree of height $h$, there is a sequence $s_1, \dots, s_h$ of derivation trees such that $s_1 = t$, $s_{j+1}$ is a child tree of $s_j$ for $1 \le j < h$, and $\operatorname{ht}(s_j) = h + 1 - j$. Then for $1 \le j < h$ there are $\alpha_j, \beta_j \in Y^*$ with $s_j = \alpha_j s_{j+1} \beta_j$ and $\alpha_j \ne \varepsilon$.
:::

## 직관

규칙이 $S \to AB$, $A \to a$, $B \to b$이면 $ab$로 가는 유도는 둘입니다. $A$를 먼저 바꾸면 $S \Rightarrow AB \Rightarrow aB \Rightarrow ab$이고, $B$를 먼저 바꾸면 $S \Rightarrow AB \Rightarrow Ab \Rightarrow ab$입니다. 두 유도는 순서만 다를 뿐 하는 일은 같습니다. $S$를 $AB$로 바꾸고, 그 $A$를 $a$로, 그 $B$를 $b$로 바꿉니다. 순서를 잊고 무엇을 무엇으로 바꾸었는지만 남긴 것이 유도 나무입니다.

보통은 종이에 $S$를 맨 위에 적고 그 아래 $A$와 $B$를, 그 아래 $a$와 $b$를 적어 선으로 잇습니다. 이 그림을 위에서 아래로, 왼쪽 가지부터 훑으며 만나는 것을 한 줄로 적으면 기호열이 됩니다. 규칙에 이름을 붙여 $r_1 = (S, AB)$, $r_2 = (A, a)$, $r_3 = (B, b)$라 하면 이 나무는
$$
\bar{r_1}\, \bar{r_2}\, \bar{a}\, \bar{r_3}\, \bar{b}
$$
입니다. 괄호가 없어도 읽을 수 있습니다. $\bar{r_1}$을 보면 조각이 둘 이어진다는 것을 알고, $\bar{r_2}$를 보면 조각이 하나 이어진다는 것을 압니다. (3)의 무게는 "아직 읽어야 할 조각의 수에서 $1$을 뺀 것"입니다. 처음에는 읽을 나무가 하나이고, 규칙 기호를 읽으면 그 조각 하나가 $k$개의 조각으로 바뀌므로 $k - 1$이 늘고, 글자 기호를 읽으면 하나가 줄어듭니다. 남은 조각이 처음으로 $0$이 되는 곳이 나무의 끝입니다. 그래서 나무는 한 가지로만 읽히고, 어디서 시작하든 그 자리의 부분나무가 어디서 끝나는지 정해집니다.

글자를 적은 순서는 그림의 잎을 왼쪽부터 읽은 순서와 같고, 그것이 수확입니다. (7)은 나무의 가지 하나를 잘라 내고 뿌리 변수가 같은 다른 가지를 붙여도 나무가 된다는 것입니다. 규칙이 변수의 이웃을 보지 않기 때문입니다.

그래프 이론의 나무는 꼭짓점과 변으로 된 그래프이고, 여기의 유도 나무는 기호열입니다. 그림으로 그리면 닮았지만 다른 대상입니다.

## 성질의 증명

:::proof
[[string-of-symbols|기호열]]의 번호는 "기호열의"를, [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 번호는 "닫힘의"를 붙여 인용한다. 정수의 순서와 최소 원소는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7), (L3)으로 다루고, 귀납법은 [[mathematical-induction|수학적 귀납법]]이다. 아래에서 "$r$과 $t_1, \dots, t_k$가 (1)과 같다"는 것은 $r = (A, X_1 \cdots X_k) \in P$이고 $t_i$가 (1)의 조건을 만족한다는 뜻이다.

**(1)** 닫힘의 (5)를 $B = \emptyset$으로 쓰면, $(A, t) \in \mathcal{D}_G$인 것은 정확히 $(A, t)$가 전제가 모두 $\mathcal{D}_G$에 드는 규칙의 결론일 때이다. 이것을 풀어 쓴 것이 (1)이다. $t = \bar{r}t_1 \cdots t_k$의 첫 기호가 $\bar{r} = (1, r)$이고 $r$의 첫 성분이 $A$이므로 $A$는 $t$로 정해진다.

**(2)** 뿌리 변수가 $A$인 유도 나무 $t$로서 그 성질을 갖는 것의 쌍 $(A, t)$ 전체를 $T$라 하면, 가정에 의해 닫힘의 (4)의 조건이 성립한다. 따라서 $\mathcal{D}_G \subseteq T$이다.

**(3)** (2)의 귀납법으로 $W(t) = -1$이고 진앞부분의 무게가 $0$ 이상이라는 것을 함께 보인다. $r$과 $t_1, \dots, t_k$가 (1)과 같고, $X_i \in V$인 $t_i$에서 성립한다고 하자. $X_i \in \Sigma$이면 $W(t_i) = W(\bar{X_i}) = -1$이고 $t_i$의 진앞부분은 무게가 $0$인 $\varepsilon$뿐이므로, 모든 $t_i$에서 성립한다. 기호열의 (8)에 의해 $W(\bar{r} t_1 \cdots t_k) = (k - 1) + k(-1) = -1$이다.

$w$가 $\bar{r} t_1 \cdots t_k$의 진앞부분이라 하자. $w = \varepsilon$이면 $W(w) = 0$이다. 아니면 $w = \bar{r}w_1$이고 $w_1$은 $t_1 \cdots t_k$의 진앞부분이다. $t_1 \cdots t_{i-1}$이 $w_1$의 앞부분인 가장 큰 $i \in \{1, \dots, k\}$를 잡으면($i = 1$은 늘 된다. $k = 0$이면 진앞부분 $w_1$이 없다) $w_1 = t_1 \cdots t_{i-1} w_2$이고, $w_2$와 $t_i$는 모두 $t_i \cdots t_k$의 앞부분이다. 기호열의 (5)(iii)에 의해 한쪽이 다른 쪽의 앞부분이다. $t_i$가 $w_2$의 앞부분이면, $i < k$일 때 $i$가 가장 크다는 것에, $i = k$일 때 $w_1$이 진앞부분이라는 것에 어긋난다. 따라서 $w_2$는 $t_i$의 진앞부분이고
$$
\begin{aligned}
W(w) &= (k - 1) - (i - 1) + W(w_2) \\
&\ge k - i \ge 0
\end{aligned}
$$
이다.

무게가 $-1$인 유도 나무는 무게가 $0$ 이상인 진앞부분과 같을 수 없으므로, 유도 나무의 진앞부분은 유도 나무가 아니다. $tu = t'u'$이면 기호열의 (5)(iii)에 의해 $t$, $t'$ 가운데 하나가 다른 것의 앞부분이고, 진앞부분일 수 없으므로 $t = t'$이다. 소거에 의해 $u = u'$이다.

**(4)** $\bar{r} t_1 \cdots t_k = \bar{r'} t'_1 \cdots t'_{k'}$이 둘 다 (1)과 같다고 하자. 첫 기호가 같으므로 $r = r'$이고, 따라서 $k = k'$이고 $X_i$도 같다. $t_1 \cdots t_k = t'_1 \cdots t'_k$에서 $i = 1, \dots, k$의 차례로 $t_i = t'_i$임을 본다. 앞의 조각들이 같으면 소거하여 $t_i \cdots t_k = t'_i \cdots t'_k$이다. $X_i \in \Sigma$이면 $t_i = \bar{X_i} = t'_i$이고, $X_i \in V$이면 (3)에 의해 $t_i = t'_i$이다.

**(5)** 유도 나무 $t = \bar{r}t_1 \cdots t_k$의 자식 나무는 $t$보다 길이가 작다. 길이가 $n$ 이하인 유도 나무 전체의 집합을 $D_n$이라 하고, 모든 $t \in D_n$에서 진술의 등식을 만족하는 함수 $f_n : D_n \to Z$가 정확히 하나 있다는 것을 $n$에 대한 귀납법으로 보인다. 유도 나무의 길이는 $1$ 이상이므로 $D_0 = \emptyset$이고 $f_0$은 빈 함수이다. $n$에서 성립한다고 하자. $t \in D_{n+1}$의 자식 나무 $s_1, \dots, s_{m_r}$는 $D_n$의 원소이고 (4)에 의해 $t$로 정해지므로, $f_{n+1}(t) = g_r(\langle f_n(s_1), \dots, f_n(s_{m_r}) \rangle)$으로 함수를 정할 수 있다. $t \in D_n$이면 이 값은 $f_n(t)$이므로 $f_{n+1}$은 $D_n$에서 $f_n$과 같고, 모든 $t \in D_{n+1}$에서 등식을 만족한다. 등식을 만족하는 다른 함수 $f' : D_{n+1} \to Z$가 있으면, $D_n$으로 제한한 것이 $f_n$이고 등식에 의해 $f' = f_{n+1}$이다.

$t$의 길이가 $n$일 때 $f(t) = f_n(t)$로 두면 $n \le n'$에서 $f_{n'}$이 $D_n$에서 $f_n$과 같으므로 $f$는 등식을 만족한다. 등식을 만족하는 함수를 $D_n$으로 제한하면 $f_n$이므로 $f$는 하나뿐이다.

높이는 $Z = \mathbb{Z}$이고 $g_r$가 $m_r \ge 1$일 때 $1$에 값들의 최댓값을 더한 것, $m_r = 0$일 때 $1$인 경우이다.

**(6)** 수확의 식은 $\operatorname{yd}(ss') = \operatorname{yd}(s)\operatorname{yd}(s')$과 $\operatorname{yd}(\bar{r}) = \varepsilon$에서 나온다. 규칙 기호가 나오는 자리의 개수는 규칙 기호에서 $1$, 글자 기호에서 $0$인 함수에 대한 무게이므로(기호열의 (8)) 크기의 식이 나온다. 크기는 $0$ 이상의 값들에 $1$을 더한 것이므로 $1$ 이상이고, 높이도 (2)의 귀납법으로 $1$ 이상이다. 자식 나무가 없으면 높이 $1$은 크기 이하이다. 자식 나무가 있으면 높이가 가장 큰 자식 나무 $t_i$에 대하여 귀납 가정을 쓰면 $\operatorname{ht}(t) = 1 + \operatorname{ht}(t_i) \le 1 + \operatorname{sz}(t_i) \le \operatorname{sz}(t)$이다.

**(7)** 먼저 다음을 보인다.

> $t = \bar{r}t_1 \cdots t_k$이고 $r$과 $t_1, \dots, t_k$가 (1)과 같으며, $t = \alpha s \beta$이고 $s$가 유도 나무이며 $\alpha \ne \varepsilon$이라 하자. 그러면 $X_i \in V$인 $i$와 $\alpha_2, \beta_2 \in Y^*$가 있어 $t_i = \alpha_2 s \beta_2$, $\alpha = \bar{r}t_1 \cdots t_{i-1}\alpha_2$, $\beta = \beta_2 t_{i+1} \cdots t_k$이다.

$\alpha = \bar{r}\alpha_1$로 쓰면 $\alpha_1 s \beta = t_1 \cdots t_k$이고, $s \ne \varepsilon$이므로 $\alpha_1$은 $t_1 \cdots t_k$의 진앞부분이다. (3)의 증명에서처럼 $\alpha_1 = t_1 \cdots t_{i-1}\alpha_2$이고 $\alpha_2$가 $t_i$의 진앞부분인 $i$가 있다. 소거하면 $\alpha_2 s \beta = t_i t_{i+1} \cdots t_k$이다. $X_i \in \Sigma$이면 $t_i$의 길이가 $1$이므로 $\alpha_2 = \varepsilon$이고 $s$의 첫 기호가 글자 기호 $\bar{X_i}$인데, (1)에 어긋난다. 따라서 $X_i \in V$이고 $t_i$는 유도 나무이다. $\alpha_2 s$와 $t_i$는 같은 기호열의 앞부분이므로 한쪽이 다른 쪽의 앞부분이다. $t_i$가 $\alpha_2 s$의 진앞부분이라고 하면, $\alpha_2$가 $t_i$의 앞부분이므로 $t_i = \alpha_2 s_0$이고 $s_0$은 $s$의 진앞부분이다. (3)에 의해 $W(t_i) = W(\alpha_2) + W(s_0) \ge 0$인데 $W(t_i) = -1$이므로 모순이다. 따라서 $t_i = \alpha_2 s \beta_2$인 $\beta_2$가 있고, 소거하면 $\beta = \beta_2 t_{i+1} \cdots t_k$이다.

이제 바꿔 넣기를 $t$의 길이에 대한 귀납법으로 보인다. $\alpha = \varepsilon$이면 $s$는 $t$의 앞부분이고 둘 다 유도 나무이므로 (3)에 의해 $s = t$, $\beta = \varepsilon$이다. 이때 $\alpha s' \beta = s'$이고 뿌리 변수는 $B$, 곧 $t$의 뿌리 변수이다. $\alpha \ne \varepsilon$이면 위에서 보인 것에 의해 $t_i = \alpha_2 s \beta_2$이고, $t_i$는 $t$보다 짧으므로 귀납 가정에 의해 $t'_i = \alpha_2 s' \beta_2$는 뿌리 변수가 $X_i$인 유도 나무이다. $\alpha s' \beta = \bar{r}t_1 \cdots t_{i-1}t'_i t_{i+1} \cdots t_k$이므로 (1)에 의해 뿌리 변수가 $t$와 같은 유도 나무이다. 수확과 크기의 식은 $\operatorname{yd}$와 $\operatorname{sz}$가 이어 붙이기를 이어 붙이기와 합으로 바꾼다는 것에서 나온다.

끝으로 $t$의 자리 $i$에 규칙 기호가 있다고 하고 그 자리에서 시작하는 유도 나무가 있다는 것을 (2)의 귀납법으로 보인다. $i = 1$이면 $s = t$이다. $i > 1$이면 그 자리는 어떤 $t_j$ 안에 있고, 규칙 기호이므로 $X_j \in V$이며, 귀납 가정에 의해 $t_j$ 안의 그 자리에서 시작하는 유도 나무가 있다. $\alpha s \beta = \alpha s_1 \beta_1$이면 소거와 (3)에 의해 $s = s_1$이므로 하나뿐이다.

**(8)** $h$에 대한 귀납법이다. $h = 1$이면 $s_1 = t$이다. $h \ge 2$이면 $t$에 자식 나무가 있고, 그 가운데 높이가 $h - 1$인 가장 왼쪽 것을 $s_2$로 둔다. $s_2$에 귀납 가정을 쓰면 나머지를 얻는다. $s_j = \bar{r}t_1 \cdots t_k$이고 $s_{j+1} = t_i$이면 $\alpha_j = \bar{r}t_1 \cdots t_{i-1}$, $\beta_j = t_{i+1} \cdots t_k$이다.
:::

## 예시와 반례

:::example[aabb 의 유도 나무]
규칙이 $r = (S, aSb)$와 $e = (S, \varepsilon)$인 문법을 봅시다. $\bar{e}$는 오른쪽이 빈 규칙의 기호이므로 뒤에 조각이 없고, $\bar{e}$ 하나가 유도 나무입니다. 이것을 $S$의 자리에 거듭 넣으면
$$
\bar{e}, \qquad \bar{r}\,\bar{a}\,\bar{e}\,\bar{b}, \qquad \bar{r}\,\bar{a}\,\bar{r}\,\bar{a}\,\bar{e}\,\bar{b}\,\bar{b}
$$
를 얻습니다. 셋째 나무의 수확은 $aabb$, 크기는 $3$, 높이는 $3$입니다. 무게는 $\bar{r}$에서 $2$, $\bar{e}$, $\bar{a}$, $\bar{b}$에서 $-1$이므로 셋째 나무를 왼쪽부터 읽으며 더하면
$$
2,\ 1,\ 3,\ 2,\ 1,\ 0,\ -1
$$
이고, 마지막에서 처음으로 $-1$이 됩니다.
:::

:::example[부분나무를 바꿔 넣기]
앞의 문법에서 $t = \bar{r}\,\bar{a}\,\bar{e}\,\bar{b}$의 셋째 자리에는 규칙 기호 $\bar{e}$가 있고, 거기서 시작하는 부분나무는 $s = \bar{e}$입니다. $\alpha = \bar{r}\,\bar{a}$, $\beta = \bar{b}$입니다. $s$의 자리에 뿌리 변수가 같은 $t$ 자신을 넣으면
$$
\bar{r}\,\bar{a}\,(\bar{r}\,\bar{a}\,\bar{e}\,\bar{b})\,\bar{b}
$$
가 되어 $aabb$의 나무를 얻습니다. 괄호는 넣은 곳을 보이려고 적은 것입니다. 수확은 $a \cdot ab \cdot b$이고 크기는 $2 - 1 + 2 = 3$입니다.
:::

:::counterexample[규칙 기호를 늘어놓았다고 모두 나무는 아니다]
규칙이 $r_1 = (S, AB)$, $r_2 = (A, a)$, $r_3 = (B, b)$일 때 $\bar{r_1}\,\bar{r_3}\,\bar{b}\,\bar{r_2}\,\bar{a}$는 무게가 $1 + 0 - 1 + 0 - 1 = -1$이고 진앞부분의 무게도 모두 $0$ 이상입니다. 그러나 첫 조각의 자리에는 뿌리 변수가 $A$인 나무가 와야 하는데 $\bar{r_3}\,\bar{b}$의 뿌리 변수는 $B$이므로 유도 나무가 아닙니다. (3)의 조건은 유도 나무이기 위한 필요조건일 뿐입니다.
:::

:::counterexample[뿌리 변수가 다른 나무를 바꿔 넣으면]
같은 문법의 나무 $\bar{r_1}\,\bar{r_2}\,\bar{a}\,\bar{r_3}\,\bar{b}$에서 부분나무 $\bar{r_2}\,\bar{a}$를 $\bar{r_3}\,\bar{b}$로 바꾸면 $\bar{r_1}\,\bar{r_3}\,\bar{b}\,\bar{r_3}\,\bar{b}$가 됩니다. $AB$의 $A$ 자리에 $B$의 나무가 들어 있으므로 유도 나무가 아닙니다. (7)에서 뿌리 변수가 같다는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[유도 나무의 높이가 1 이면 수확은 어떤 단어일까요?]
자식 나무가 없으므로 첫 규칙의 오른쪽에 변수가 없습니다. 곧 규칙 $A \to w$($w \in \Sigma^*$)를 한 번 쓴 것이고 수확은 $w$입니다. $w = \varepsilon$일 수도 있습니다.
:::

:::check[모든 규칙의 오른쪽 길이가 2 이하이면 크기가 7 인 나무의 수확은 길이가 얼마까지 될 수 있을까요?]
$8$까지입니다. 무게는 글자 기호에서 $-1$, 규칙 기호에서 $1$ 이하이고 합이 $-1$입니다. 규칙 기호가 $7$개이므로 글자 기호의 개수를 $l$이라 하면 $-1 \le 7 - l$이고 $l \le 8$입니다. 규칙이 $S \to SS \mid a$이면 규칙 기호의 무게가 $1$과 $0$이라 이만큼 길지 않지만, $S \to aS \mid aa$이면 $S \to aS$를 $6$번, $S \to aa$를 한 번 써서 길이 $8$을 얻습니다.
:::
