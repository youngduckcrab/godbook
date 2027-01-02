---
title: 순회에서 나무를 되찾기
title_en: Reconstructing a Binary Tree from Its Traversals
aliases: [이진 나무의 복원, 전위 순회와 중위 순회로 나무 만들기, 트리 복원, reconstruction of a binary tree, preorder and inorder]
kind: theorem
field: computer-science
msc: ["68P05", "05C05"]
level: undergrad
summary: 꼬리표가 모두 다른 이진 나무는 전위 순회와 중위 순회의 꼬리표의 열만으로 하나로 정해지고, 후위 순회와 중위 순회로도 정해진다. 어떤 두 열이 이진 나무의 전위와 중위 순회인지를 판정하고, 전위와 후위 순회만 알 때 가능한 나무의 수를 정확히 센다.
requires: [binary-tree, binary-tree-traversal, sorting-problem, strong-induction, power-of-a-real-number]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "1장 Recursion 의 Exercises, 39번, p.65, 41번, p.66–67"
    checked: original
    note: "출처는 (b) 모든 안쪽 마디의 자식이 둘인 나무를 전위와 후위 순회에서 되찾는 알고리즘과, 일반의 이진 나무에서는 그럴 수 없다는 증명, (c) 전위와 중위 순회에서 되찾는 알고리즘을 묻고 풀이는 적지 않는다. (1)의 증명이 (c)에 해당한다. 예시 '전위와 후위로 나무 찾기'는 전위와 후위 순회를 주고 나무를 그리게 하는 (a)와 같은 발상이다. 41번은 재귀 호출이 뒤섞인 세 순회에서 나무를 되찾는 문제이다. 모든 안쪽 마디의 자식이 둘이면 전위와 후위가 나무를 하나로 정하고 일반으로는 그렇지 않다는 (b)의 내용은 (4)에서 나온다."
  - ref: morin-open-data-structures
    loc: "Binary Trees, Discussion and Exercises, latex/binarytrees.tex:523–527"
    checked: original
    note: "출처의 연습문제는 전위 번호와 중위 번호가 붙은 마디의 목록에서 나무가 많아야 하나임을 증명하고 만드는 법을 보이라고 한다. (1)과 같은 내용이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
꼬리표 붙은 이진 나무는 [[binary-tree|이진 나무]]의 것이고, 전위, 중위, 후위 순회와 그 꼬리표의 열은 [[binary-tree-traversal|이진 나무의 순회]]의 것이다. 이 항목에서 꼬리표 붙은 이진 나무 $(T, \lambda)$는 모두 **꼬리표가 서로 다르다**고, 곧 $\lambda$가 단사라고 가정한다.

1. (전위와 중위) $(T, \lambda)$와 $(S, \mu)$의 전위 순회의 꼬리표의 열이 같고 중위 순회의 꼬리표의 열도 같으면, $T = S$이고 $\lambda = \mu$이다.
2. (후위와 중위) $(T, \lambda)$와 $(S, \mu)$의 후위 순회의 꼬리표의 열이 같고 중위 순회의 꼬리표의 열도 같으면, $T = S$이고 $\lambda = \mu$이다.
3. (어떤 두 열이 나오는가) $p$와 $q$가 같은 $n$개의 대상을 꼭 한 번씩 늘어놓은 두 열이라 하자($n \ge 0$). $p$가 전위 순회의 꼬리표의 열이고 $q$가 중위 순회의 꼬리표의 열인 꼬리표 붙은 이진 나무가 있는 것은 정확히, $p$에서는 $a$, $b$, $c$의 차례로 나오고 $q$에서는 $c$, $a$, $b$의 차례로 나오는 세 항 $a$, $b$, $c$가 없을 때이다.
4. (전위와 후위) $T$에서 자식이 정확히 하나인 마디의 수를 $m$이라 하자. 전위 순회의 꼬리표의 열과 후위 순회의 꼬리표의 열이 모두 $(T, \lambda)$의 것과 같은 꼬리표 붙은 이진 나무는 $(T, \lambda)$ 자신을 넣어 정확히 $2^m$개이다. 따라서 이 두 열이 $(T, \lambda)$를 정하는 것은 정확히 $T$의 모든 안쪽 마디의 자식이 둘일 때이다.
:::

:::english
Labeled binary trees are as in the entry on binary trees; the preorder, inorder and postorder and their label sequences are as in the entry on traversals. In this entry every labeled binary tree $(T, \lambda)$ is assumed to have **distinct labels**, that is, $\lambda$ is injective.

1. If $(T, \lambda)$ and $(S, \mu)$ have the same label sequence of the preorder and the same label sequence of the inorder, then $T = S$ and $\lambda = \mu$.
2. If $(T, \lambda)$ and $(S, \mu)$ have the same label sequence of the postorder and the same label sequence of the inorder, then $T = S$ and $\lambda = \mu$.
3. Let $p$ and $q$ be two sequences each listing the same $n$ objects exactly once ($n \ge 0$). There is a labeled binary tree whose preorder has label sequence $p$ and whose inorder has label sequence $q$ if and only if there are no three terms $a$, $b$, $c$ occurring in the order $a$, $b$, $c$ in $p$ and in the order $c$, $a$, $b$ in $q$.
4. Let $m$ be the number of nodes of $T$ with exactly one child. There are exactly $2^m$ labeled binary trees, including $(T, \lambda)$ itself, whose preorder and postorder have the same label sequences as those of $(T, \lambda)$. Hence these two sequences determine $(T, \lambda)$ if and only if every internal node of $T$ has two children.
:::

## 직관

전위 순회의 첫 글자는 뿌리입니다. 중위 순회에서 뿌리는 왼쪽 부분나무와 오른쪽 부분나무를 가르는 칸막이입니다. 그래서 전위 순회가 T R A V E L이고 중위 순회가 A R V T L E라면, 뿌리는 T이고 왼쪽 부분나무에는 A, R, V가, 오른쪽에는 L, E가 들어 있습니다. 왼쪽이 세 글자라는 것을 알았으니 전위 순회의 나머지 R A V E L도 R A V와 E L로 잘라집니다. 이제 두 부분나무마다 같은 일을 되풀이하면 됩니다.

전위 순회만 알면 뿌리는 알지만 어디까지가 왼쪽인지 모릅니다. 중위 순회만 알면 어느 글자가 칸막이인지 모릅니다. 둘이 서로 모자란 것을 채웁니다. 후위 순회는 마지막 글자가 뿌리이므로 전위 순회와 같은 구실을 합니다.

전위와 후위를 함께 알면 어떨까요? 뿌리는 두 번 알려 주지만 칸막이가 없습니다. 그래도 전위의 둘째 글자가 어느 자식인지를 이용하면 꽤 많이 알아낼 수 있습니다. 끝내 알 수 없는 것은 하나뿐입니다. 자식이 하나인 마디에서 그 자식이 왼쪽인지 오른쪽인지입니다. 그런 마디가 $m$개이면 $2^m$가지가 남는다는 것이 (4)입니다.

(3)은 아무 두 열이나 적어 놓는다고 나무가 되지는 않는다는 말입니다. 세 글자에서 이미 막힙니다. 전위가 $1\,2\,3$인데 중위가 $3\,1\,2$인 나무는 없습니다. 뿌리 $1$의 왼쪽에 $3$, 오른쪽에 $2$가 있어야 하는데, 그러면 전위 순회는 왼쪽의 $3$을 $2$보다 먼저 읽습니다.

## 증명

:::idea
두 열에서 뿌리의 꼬리표와 왼쪽 부분나무의 크기를 읽어 내면, 남은 것은 더 작은 두 나무에 대한 같은 물음이다.
:::

:::hint
(4)에서 마디가 $n \ge 2$개이면 전위의 둘째 꼬리표 $c$는 뿌리의 자식의 것이다. 후위 순회에서 $c$는 그 자식의 부분나무의 마지막에 나온다. 그 자리의 번호는 무엇을 뜻하는가?
:::

:::proof
꼬리표의 열의 길이는 마디의 수이다([[binary-tree-traversal|이진 나무의 순회]]의 (1)). $T \ne \emptyset$이면 세 순회의 정의에 의해, $b = 0, 1$에서 $(T_b, \lambda_b)$의 꼬리표의 열은 $(T, \lambda)$의 꼬리표의 열에서 $bT_b$의 마디가 나오는 토막이다. $\lambda_b$도 단사이다.

**(1).** $n = |T|$에 대한 [[strong-induction|강한 귀납법]]이다. 꼬리표의 열의 길이가 같으므로 $|S| = n$이고, $n = 0$이면 둘 다 빈 나무이다. $n \ge 1$이라 하고 같은 두 열을 $p$(전위), $q$(중위)라 하자. 두 나무의 뿌리의 꼬리표는 모두 $p$의 첫 항 $a$이다. 꼬리표가 서로 다르므로 $a$는 $q$에 한 번만 나온다. $q$에서 $a$ 앞에 있는 항의 수를 $k$라 하면 $|T_0| = |S_0| = k$이다. 따라서 $T_0$과 $S_0$의 중위 순회의 꼬리표의 열은 모두 $q$의 처음 $k$개의 항이고 전위 순회의 것은 모두 $p$의 둘째부터 $k + 1$번째까지의 항이다. $T_1$과 $S_1$의 것은 모두 $q$에서 $a$ 뒤의 항들과 $p$의 나머지이다. 귀납 가정에 의해 $(T_0, \lambda_0) = (S_0, \mu_0)$, $(T_1, \lambda_1) = (S_1, \mu_1)$이고, [[binary-tree|이진 나무]]의 (2)의 (iii)에 의해 $(T, \lambda) = (S, \mu)$이다.

**(2).** 뿌리의 꼬리표가 후위 순회의 꼬리표의 열의 마지막 항이라는 것만 다르다. $k$를 같은 방법으로 정하면 $T_0$과 $S_0$의 후위 순회의 꼬리표의 열은 그 열의 처음 $k$개의 항, $T_1$과 $S_1$의 것은 그다음 $n - 1 - k$개의 항이다. 나머지는 (1)과 같다.

**(3).** 나무 $(T, \lambda)$가 있는데 그런 세 항 $a$, $b$, $c$도 있다고 하자. 꼬리표가 $a$, $b$, $c$인 마디를 $u$, $v$, $w$라 한다. 전위에서는 $u$가 $w$보다, 중위에서는 $w$가 $u$보다 먼저 나온다. 이진 나무의 (5)의 세 경우에서, $w$가 $u$의 조상이면 전위에서 $w$가 먼저이고, (iii)의 경우이면 두 순회에서 같은 쪽이 먼저이다(이진 나무의 순회의 (2)). 따라서 $u$가 $w$의 조상이고, 중위에서 $w$가 먼저이므로 $w$는 $u0$의 자손이다. $v$는 전위와 중위에서 모두 $u$보다 나중이므로, 같은 까닭으로 $u1$의 자손이거나, $u$가 $z0$의 자손이고 $v$가 $z1$의 자손인 마디 $z$가 있다. 앞의 경우에는 $w$가 $u0$의, $v$가 $u1$의 자손이고, 뒤의 경우에는 $w$도 $z0$의 자손이다. 두 경우 모두 전위에서 $w$가 $v$보다 먼저 나온다. 이것은 $p$에서 $b$가 $c$보다 먼저라는 것에 어긋난다.

거꾸로 그런 세 항이 없다고 하고 $n$에 대한 강한 귀납법으로 나무를 만든다. $n = 0$이면 빈 나무이다. $n \ge 1$이면 $p$의 첫 항을 $a$라 하고 $q = q' \frown \langle a \rangle \frown q''$으로 쓴다. $b$가 $q''$에, $c$가 $q'$에 나오면 $q$에서는 $c$, $a$, $b$의 차례이므로, $p$에서 $b$가 $c$보다 먼저일 수 없다. 그러므로 $p$에서 $a$ 다음에는 $q'$의 항이 모두 나온 뒤에 $q''$의 항이 나온다. 곧 $p = \langle a \rangle \frown p' \frown p''$이고, $p'$과 $q'$, $p''$과 $q''$은 같은 대상을 늘어놓는다. $p'$, $q'$이나 $p''$, $q''$에 금지된 세 항이 있으면 $p$, $q$에도 있으므로, 귀납 가정에 의해 $(p', q')$과 $(p'', q'')$을 꼬리표의 열로 갖는 나무가 있다. 이 둘을 왼쪽과 오른쪽 부분나무로 하고 뿌리의 꼬리표를 $a$로 하면 된다. $a$는 $q'$, $q''$에 나오지 않고 $q'$과 $q''$에 함께 나오는 항이 없으므로 꼬리표는 서로 다르다.

**(4).** $n = |T|$에 대한 강한 귀납법이다. 전위와 후위의 꼬리표의 열을 $p$, $q$라 하고, 이 두 열을 갖는 나무를 이 증명에서 "맞는 나무"라 하자. $n = 0$이면 빈 나무 하나뿐이고, $n = 1$이면 꼬리표가 $p$의 항인 마디 하나로 된 나무뿐이다. 둘 다 $m = 0$이다.

$n \ge 2$라 하고 $(S, \mu)$를 맞는 나무라 하자. $S$의 뿌리의 꼬리표는 $p$의 첫 항이다. $S_0 \ne \emptyset$이면 $e = 0$, 아니면 $e = 1$로 둔다. $p$의 둘째 항 $c$는 마디 $e$의 꼬리표이다. 후위 순회는 $S_e$의 마디들로 시작하고 그 마지막이 마디 $e$이므로, $c$가 $q$의 $j$번째 항이면 $|S_e| = j$이다. $c$와 $j$는 $p$와 $q$만으로 정해진다는 것에 주의한다.

$j < n - 1$인 경우. 맞는 나무 $S$는 모두 두 부분나무가 비지 않았고 $|S_0| = j$이다. $(S_0, \mu_0)$의 전위와 후위의 꼬리표의 열은 $p$의 둘째부터 $j + 1$번째까지와 $q$의 처음 $j$개이고, $(S_1, \mu_1)$의 것은 $p$의 나머지와 $q$의 $j + 1$번째부터 $n - 1$번째까지이다. 거꾸로 이 열들을 갖는 두 나무를 왼쪽과 오른쪽에 놓고 뿌리에 $p$의 첫 항을 적으면 맞는 나무이다. $T$도 맞는 나무이므로 이 열들은 $T_0$과 $T_1$의 것이고, $T_0$과 $T_1$에서 자식이 하나인 마디의 수를 $m_0$, $m_1$이라 하면 $m = m_0 + m_1$이다. 귀납 가정에 의해 맞는 나무는 $2^{m_0} \cdot 2^{m_1} = 2^m$개이다.

$j = n - 1$인 경우. 맞는 나무는 모두 뿌리의 자식이 하나이고, 비지 않은 부분나무의 전위와 후위의 꼬리표의 열은 $p$에서 첫 항을 뺀 것과 $q$에서 마지막 항을 뺀 것이다. 거꾸로 이 두 열을 갖는 나무를 왼쪽에 놓든 오른쪽에 놓든 맞는 나무이다. $T$의 비지 않은 부분나무에서 자식이 하나인 마디는 $m - 1$개이므로, 맞는 나무는 $2 \cdot 2^{m-1} = 2^m$개이다.

맞는 나무가 하나뿐인 것은 정확히 $m = 0$일 때이다.
:::

## 예시와 반례

:::example[전위 TRAVEL 과 중위 ARVTLE 에서 되찾기]
뿌리를 정하고 중위를 가르고 전위를 자르는 일을 표로 적습니다.

| 마디 | 전위 | 중위 | 뿌리 |
|---|---|---|---|
| $\varepsilon$ | T R A V E L | A R V T L E | T |
| $0$ | R A V | A R V | R |
| $1$ | E L | L E | E |
| $00$ | A | A | A |
| $01$ | V | V | V |
| $10$ | L | L | L |

$1$에서 E의 앞에 L이 있으므로 L은 왼쪽 자식 $10$입니다. 나무는 $\{\varepsilon, 0, 1, 00, 01, 10\}$입니다. 후위 순회를 읽으면 A V R L E T입니다.
:::

:::example[전위와 후위로 나무 찾기]
전위가 $a\,b\,c\,d\,e$이고 후위가 $c\,d\,b\,e\,a$이면 어떨까요? 둘째 글자 $b$가 후위의 셋째이므로 첫 자식의 부분나무는 세 마디 $b, c, d$이고, 나머지 $e$가 오른쪽 자식입니다. $b, c, d$에서는 $c$가 후위의 첫째이므로 $c$가 왼쪽 자식, $d$가 오른쪽 자식입니다. 나무가 하나로 정해졌습니다.

전위가 $a\,b\,c\,d$이고 후위가 $c\,d\,b\,a$이면 $b$가 후위의 셋째, 곧 $n - 1$번째이므로 뿌리의 자식은 $b$ 하나입니다. $b$의 자식은 $c$와 $d$입니다. $b$가 왼쪽인 나무와 오른쪽인 나무, 둘입니다.

전위가 $a\,b\,c$이고 후위가 $c\,b\,a$이면 $a$와 $b$가 모두 자식을 하나씩 가지므로 네 개입니다. 모양은 $\{\varepsilon, 0, 00\}$, $\{\varepsilon, 0, 01\}$, $\{\varepsilon, 1, 10\}$, $\{\varepsilon, 1, 11\}$입니다.
:::

:::counterexample[꼬리표가 겹치는 나무]
마디 둘에 같은 꼬리표 $a$를 붙이면 $\{\varepsilon, 0\}$과 $\{\varepsilon, 1\}$은 전위도 중위도 모두 $a\,a$입니다. 꼬리표가 서로 다르다는 가정은 뿌리가 중위 순회의 어디에 있는지를 찾는 데 쓰였습니다.
:::

:::counterexample[전위와 중위가 될 수 없는 두 열]
전위 $a\,b\,c\,d$와 중위 $d\,a\,c\,b$를 모두 갖는 나무는 없습니다. $a$, $b$, $d$가 전위에서는 이 차례로, 중위에서는 $d$, $a$, $b$의 차례로 나옵니다. 되찾는 방법을 그대로 해 보면 뿌리 $a$의 왼쪽은 $d$ 하나인데 전위의 둘째 글자는 $b$여서 막힙니다.
:::

## 확인 질문

:::check[후위 순회가 $d\,b\,e\,c\,a$이고 중위 순회가 $b\,d\,a\,e\,c$인 나무를 찾으시오.]
뿌리는 후위의 마지막 글자 $a$입니다. 중위에서 왼쪽은 $b, d$, 오른쪽은 $e, c$입니다. 왼쪽의 후위는 $d\,b$이므로 $b$가 위이고, 중위에서 $d$가 $b$보다 뒤이므로 $d$는 오른쪽 자식입니다. 오른쪽의 후위는 $e\,c$이므로 $c$가 위이고, $e$는 중위에서 앞이므로 왼쪽 자식입니다. 마디와 꼬리표는 $\varepsilon$ $a$, $0$ $b$, $01$ $d$, $1$ $c$, $10$ $e$입니다.
:::

:::check[전위 순회가 $1\,2\,3$일 때 중위 순회로 나올 수 있는 열은 모두 몇 개인가?]
세 수의 차례 여섯 가지 가운데 (3)이 막는 것은 $3\,1\,2$ 하나뿐이므로 다섯 개입니다. 마디가 셋인 이진 나무가 다섯 개라는 것과 맞습니다. 나무의 모양마다 전위가 $1\,2\,3$이 되게 꼬리표를 붙이는 방법은 하나이고, (1)에 의해 모양이 다르면 중위가 다르기 때문입니다.
:::
