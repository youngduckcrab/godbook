---
title: 머클 나무
title_en: Merkle Trees
aliases: [머클 트리, 해시 나무, 머클 나무의 열기, Merkle tree, hash tree, authentication path]
kind: theorem
field: computer-science
msc: ["94A60", "68P25"]
level: undergrad
summary: 잎에 놓은 2 의 d 제곱개의 값을 두 개씩 해시해 올라가 뿌리의 값 하나로 줄인다. 잎 하나를 보일 때 형제 d 개만 함께 내면 뿌리만 가진 사람이 확인할 수 있다. 같은 뿌리와 같은 자리에 서로 다른 두 값이 받아들여지면 해시족의 충돌이 계산으로 나온다는 것을 게이트까지 세어 증명한다. 뿌리의 값이 나무의 깊이를 정하지는 않는다.
requires: [collision-resistant-hash-function, one-way-function, adversary-with-queries]
proof: full
sources:
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_08_hash_functions_part2.md:80–107 (#merkletreefig)"
    checked: original
    note: "블록의 개수가 2 의 거듭제곱인 나무와, 틀린 증명서에서 충돌이 나온다는 정리를 짧은 증명과 함께 적는다. 원문의 정리는 원래의 자료와 틀린 증명서를 견준다. 이 항목의 (2)는 두 증명서끼리 견주므로 뿌리를 공격자가 정해도 되고, 원문의 정리는 (3)이다. 뿌리까지의 길과 형제를 합해 2 log t 개의 블록을 보낸다고 세며, '보내는 양'이 같은 셈을 형제만 보낼 때로 한 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
열쇠, $h_k$, 충돌, $(s, \varepsilon)$-충돌 저항은 [[collision-resistant-hash-function|충돌 저항 해시족]], 질문 없는 공격자는 [[one-way-function|일방향 함수]], 크기는 [[adversary-with-queries|공격자와 응답자]]의 것이다. $\kappa, n, d \ge 1$과 $s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이고
$$
h : \{0, 1\}^\kappa \times \{0, 1\}^{2n} \to \{0, 1\}^n
$$
은 함수이다. 빈 단어를 $\epsilon$으로 쓰고, 글자 $c$에 대하여 $\bar{c} = 1 - c$로 둔다.

**나무.** 길이가 $d$ 이하인 $\{0, 1\}$ 위의 단어를 **마디**라 하고, 길이가 $d$인 마디를 **잎**, $\epsilon$을 **뿌리**라 한다. 함수 $v : \{0, 1\}^d \to \{0, 1\}^n$과 열쇠 $k$에 대하여 마디 $p$의 값 $w(p) \in \{0, 1\}^n$을
$$
w(p) =
\begin{cases}
v(p) & (|p| = d) \\
h_k(w(p0)\,w(p1)) & (|p| < d)
\end{cases}
$$
로 정한다. 이것을 $v$의 **머클 나무**(Merkle tree), $w(\epsilon)$을 **뿌리의 값**이라 하고 $\operatorname{root}_k(v)$로 쓴다.

**열기와 확인.** $p = p_1 \cdots p_d$가 잎이고 $x, a_1, \dots, a_d \in \{0, 1\}^n$이라 하자. $c_d = x$로 두고 $j = d, d - 1, \dots, 1$에서 차례로
$$
\begin{aligned}
g_j &=
\begin{cases}
c_j a_j & (p_j = 0) \\
a_j c_j & (p_j = 1),
\end{cases} \\
c_{j-1} &= h_k(g_j)
\end{aligned}
$$
로 정한다. $c_0 = R$이면 $R \in \{0, 1\}^n$에 대하여 $(x, a_1, \dots, a_d)$가 잎 $p$에서 **받아들여진다**고 한다. 잎 $p$의 **열기**(opening)는 $a_j = w(p_1 \cdots p_{j-1}\bar{p}_j)$로 정한 $(v(p), a_1, \dots, a_d)$이다.

다음이 성립한다.

1. (바른 열기) 모든 잎 $p$의 열기는 $R = \operatorname{root}_k(v)$에 대하여 $p$에서 받아들여진다. 뿌리의 값은 $h_k$를 $2^d - 1$번, 받아들여지는지는 $d$번 계산해 정해진다.
2. (두 열기에서 충돌) $k$, $R$와 잎 $p$가 같을 때 $(x, a_1, \dots, a_d)$와 $(x', a_1', \dots, a_d')$이 모두 받아들여지고 서로 다르다고 하자.
   - (i) 앞의 정의에서 정해지는 $g_j$와 $g_j'$이 서로 다른 $j$가 있고, 그 가운데 가장 작은 $j$에서 $(g_j, g_j')$이 $h_k$의 충돌이다.
   - (ii) $h$를 계산하는 크기 $r$인 회로가 있고 $T = d(2r + 34n + 3)$이라 하자. $K$를 받아 $R$, $p$와 두 묶음 $(x, a_1, \dots, a_d)$, $(x', a_1', \dots, a_d')$을 내는 크기 $s$ 이하의 질문 없는 공격자마다, 두 묶음이 받아들여지고 서로 다를 때 언제나 $h_K$의 충돌을 내는 크기 $s + T$ 이하의 질문 없는 공격자가 있다. 그러므로 $h$가 $(s + T, \varepsilon)$-충돌 저항이면 두 묶음이 모두 받아들여지고 $x \ne x'$일 확률은 $\varepsilon$ 이하이다.
3. (바른 뿌리) $R = \operatorname{root}_k(v)$이고 $(x, a_1, \dots, a_d)$가 잎 $p$에서 받아들여지며 $x \ne v(p)$이면, 이것과 $p$의 열기에 (2)의 (i)을 쓸 수 있고 $h_k$의 충돌을 얻는다.
4. (뿌리는 깊이를 정하지 않는다) $d \ge 2$이고 $v$의 나무의 값을 $w$라 하자. $v'(p) = w(p)$로 정한 $v' : \{0, 1\}^{d-1} \to \{0, 1\}^n$은 $\operatorname{root}_k(v') = \operatorname{root}_k(v)$를 만족한다.
:::

:::english
Keys, $h_k$, collisions and $(s, \varepsilon)$-collision resistance are as in "collision-resistant hash families", adversaries without queries as in "one-way functions", size as in "adversaries and responders". Here $\kappa, n, d \ge 1$ and $s \ge 0$ are integers, $\varepsilon \ge 0$ is a real number, and
$$
h : \{0, 1\}^\kappa \times \{0, 1\}^{2n} \to \{0, 1\}^n
$$
is a function. The empty word is written $\epsilon$, and $\bar{c} = 1 - c$ for a letter $c$.

**The tree.** Words over $\{0, 1\}$ of length at most $d$ are called **nodes**; nodes of length $d$ are **leaves** and $\epsilon$ is the **root**. For a function $v : \{0, 1\}^d \to \{0, 1\}^n$ and a key $k$ define the value $w(p) \in \{0, 1\}^n$ of a node $p$ by
$$
w(p) =
\begin{cases}
v(p) & (|p| = d) \\
h_k(w(p0)\,w(p1)) & (|p| < d).
\end{cases}
$$
This is the **Merkle tree** of $v$, and $w(\epsilon)$ is called the **value of the root**, written $\operatorname{root}_k(v)$.

**Opening and checking.** Let $p = p_1 \cdots p_d$ be a leaf and $x, a_1, \dots, a_d \in \{0, 1\}^n$. Put $c_d = x$ and, for $j = d, d - 1, \dots, 1$ in this order,
$$
\begin{aligned}
g_j &=
\begin{cases}
c_j a_j & (p_j = 0) \\
a_j c_j & (p_j = 1),
\end{cases} \\
c_{j-1} &= h_k(g_j).
\end{aligned}
$$
If $c_0 = R$, then $(x, a_1, \dots, a_d)$ is said to be **accepted** at the leaf $p$ for $R \in \{0, 1\}^n$. The **opening** of the leaf $p$ is $(v(p), a_1, \dots, a_d)$ with $a_j = w(p_1 \cdots p_{j-1}\bar{p}_j)$.

The following hold.

1. (Correct openings) The opening of every leaf $p$ is accepted at $p$ for $R = \operatorname{root}_k(v)$. The value of the root is determined by $2^d - 1$ evaluations of $h_k$, and acceptance by $d$ evaluations.
2. (A collision from two openings) Suppose that, for the same $k$, $R$ and leaf $p$, both $(x, a_1, \dots, a_d)$ and $(x', a_1', \dots, a_d')$ are accepted and that they are different.
   - (i) There is $j$ for which the words $g_j$ and $g_j'$ of the definition above are different, and for the smallest such $j$ the pair $(g_j, g_j')$ is a collision of $h_k$.
   - (ii) Suppose there is a circuit of size $r$ computing $h$, and put $T = d(2r + 34n + 3)$. For every adversary without queries of size at most $s$ that receives $K$ and outputs $R$, $p$ and two tuples $(x, a_1, \dots, a_d)$, $(x', a_1', \dots, a_d')$, there is an adversary without queries of size at most $s + T$ that outputs a collision of $h_K$ whenever the two tuples are accepted and different. Hence if $h$ is $(s + T, \varepsilon)$-collision-resistant, the probability that both tuples are accepted and $x \ne x'$ is at most $\varepsilon$.
3. (A correct root) If $R = \operatorname{root}_k(v)$, the tuple $(x, a_1, \dots, a_d)$ is accepted at the leaf $p$ and $x \ne v(p)$, then (2)(i) applies to this tuple and the opening of $p$ and yields a collision of $h_k$.
4. (The root does not determine the depth) Let $d \ge 2$ and let $w$ be the values of the tree of $v$. Then $v' : \{0, 1\}^{d-1} \to \{0, 1\}^n$ defined by $v'(p) = w(p)$ satisfies $\operatorname{root}_k(v') = \operatorname{root}_k(v)$.
:::

## 직관

파일 $1024$개를 남의 컴퓨터에 맡겼다고 합시다. 나중에 파일 하나를 돌려받을 때 바뀌지 않았는지 확인하고 싶습니다. 파일마다 해시값을 적어 두면 되지만 값이 $1024$개입니다. 전체를 이어 하나의 해시값만 적어 두면 가볍지만, 파일 하나를 확인하려고 전체를 돌려받아야 합니다.

머클 나무는 둘 사이의 길입니다. 토너먼트의 대진표처럼 이웃한 둘을 짝지어 해시하며 올라가고, 꼭대기의 값 하나만 적어 둡니다. 파일 하나를 확인할 때는 그 파일이 올라가는 길에서 만나는 상대 $10$개만 받으면 됩니다. 길을 따라 직접 계산해 꼭대기의 값이 적어 둔 값과 같은지 봅니다.

속이기 어려운 까닭은 [[merkle-damgard-construction|머클–담고르 구성]]과 같습니다. 같은 자리에 서로 다른 두 값이 모두 통과한다면, 두 길은 꼭대기에서 같고 아래에서 다릅니다. 꼭대기에서 내려오며 처음으로 달라지는 곳이 해시족의 충돌입니다.

두 가지를 조심해야 합니다. 첫째, 확인하는 사람은 나무의 깊이 $d$를 미리 알아야 합니다. (4)가 말하듯 뿌리의 값만으로는 그 아래가 몇 층인지 알 수 없습니다. 둘째, 뿌리의 값은 잎의 값을 숨겨 준다는 보장이 없습니다. 충돌 저항은 숨기는 것에 관한 말이 아닙니다.

## 증명

:::idea
두 계산은 $c_0 = c_0' = R$에서 만난다. $g_1$, $g_2$, …를 차례로 견주어, 같으면 그 안에 든 $c_j$도 같으므로 한 층 내려가고, 다르면 멈춘다. 끝까지 같으면 두 묶음이 같다.
:::

:::proof
공격자와 응답자의 번호는 "AD"를 붙여 인용한다.

**(1)** $p$의 열기에서 $c_j = w(p_1 \cdots p_j)$임을 $j = d$에서 $0$으로 내려가며 보인다. $c_d = v(p) = w(p)$이다. $c_j = w(p_1 \cdots p_j)$이면 $a_j$는 그 형제의 값이고 $g_j$는 둘을 $0$쪽, $1$쪽의 차례로 이은 것이므로 $c_{j-1} = h_k(g_j) = w(p_1 \cdots p_{j-1})$이다. $j = 0$에서 $c_0 = w(\epsilon)$이다. 길이가 $d$보다 작은 마디는 $1 + 2 + \cdots + 2^{d-1} = 2^d - 1$개이고 마디마다 $h_k$를 한 번 계산한다. 확인할 때는 $j$마다 한 번이다.

**(2)의 (i)** 모든 $j$에서 $g_j = g_j'$이면 $p_j$가 같으므로 모든 $j$에서 $c_j = c_j'$, $a_j = a_j'$이고, $j = d$에서 $x = c_d = c_d' = x'$이다. 두 묶음이 같아지므로 모순이다. $g_j \ne g_j'$인 가장 작은 $j$를 잡자. $j = 1$이면 $h_k(g_1) = c_0 = R = c_0' = h_k(g_1')$이다. $j \ge 2$이면 $g_{j-1} = g_{j-1}'$이고 $p_{j-1}$이 같으므로 $c_{j-1} = c_{j-1}'$이다. 곧 $h_k(g_j) = h_k(g_j')$이다.

**(2)의 (ii)** 새 공격자는 $j = d, \dots, 1$에서 차례로 두 묶음의 $g_j$, $g_j'$과 $c_{j-1}$, $c_{j-1}'$을 구하고, $g_j \ne g_j'$이면 들고 있던 답을 $(g_j, g_j')$으로 바꾼다. 처음의 답은 아무 정해진 단어이다. $j$를 줄여 가므로 끝에 남는 것은 $g_j \ne g_j'$인 가장 작은 $j$의 것이다. AD (4)로 $j$ 하나의 게이트를 센다. $p_j$를 보고 $c_ja_j$와 $a_jc_j$ 가운데 고르기가 두 묶음에서 $2(3 \cdot 2n + 1) = 12n + 2$개, $h$가 $2r$개, 길이 $2n$인 두 단어를 견주기가 $10n$개, 길이 $4n$인 두 답 가운데 고르기가 $12n + 1$개이다. 모두 $2r + 34n + 3$개이다. $x \ne x'$이면 두 묶음은 서로 다르므로 마지막 문장이 나온다.

**(3)** (1)에 의해 $p$의 열기는 $R$에 대하여 받아들여지고, 첫 성분이 $v(p) \ne x$이므로 두 묶음은 서로 다르다.

**(4)** $v'$의 나무의 값을 $w'$이라 하자. $|p| = d - 1$이면 $w'(p) = v'(p) = w(p)$이다. $|p| < d - 1$이면 두 나무에서 같은 식으로 값이 정해지므로, 길이가 긴 마디부터 차례로 $w'(p) = w(p)$이다. $p = \epsilon$에서 결론을 얻는다.
:::

## 예시와 반례

:::example[깊이 2인 나무에서 잎 하나 열기]
$d = 2$이면 잎은 $00$, $01$, $10$, $11$입니다. 잎 $10$의 열기는 $v(10)$과 $a_1 = w(0)$, $a_2 = v(11)$입니다. 확인하는 사람은 $c_1 = h_k(v(10)\,v(11))$과 $c_0 = h_k(w(0)\,c_1)$을 구해 뿌리의 값과 견줍니다. $p_1 = 1$이므로 $w(0)$을 앞에 놓았습니다. $h_k$는 두 번 씁니다.
:::

:::example[보내는 양]
$n = 256$이고 잎이 $2^{20}$개이면 잎의 값 전체는 $2^{28}$글자입니다. 열기 하나는 잎의 값과 형제 $20$개로 $21 \cdot 256 = 5376$글자입니다. 뿌리의 값은 $256$글자입니다. 잎이 두 배로 늘면 열기는 $256$글자만 길어집니다.
:::

:::counterexample[깊이를 확인하지 않으면]
깊이가 $2$인 나무의 뿌리의 값 $R$만 적어 두고, 받은 묶음의 길이가 몇인지 보지 않는 사람을 생각합시다. 누군가 "깊이가 $1$인 나무의 잎 $0$의 값은 $w(0)$이고 형제는 $w(1)$이다"라고 내면 $h_k(w(0)w(1)) = R$이므로 통과합니다. 그러나 $w(0)$은 처음에 놓은 잎의 값이 아니라 해시값입니다. 이때 $h_k$의 충돌은 어디에도 없습니다. 깊이를 정해 두거나 잎과 안쪽 마디를 구별해 해시해야 합니다.
:::

:::counterexample[뿌리의 값은 잎을 숨기지 않을 수 있다]
$g : \{0, 1\}^\kappa \times \{0, 1\}^{2n} \to \{0, 1\}^{n-1}$이 $(s, \varepsilon)$-충돌 저항이고 $n \ge 2$라 합시다. $u \in \{0, 1\}^{2n}$에서 $h_k(u)$를 $u$의 첫 글자와 $g_k(u)$를 이은 단어로 정하면, $h_k$의 충돌은 $g_k$의 충돌이므로 $h$도 $(s, \varepsilon)$-충돌 저항입니다. 그런데 $w(\epsilon)$의 첫 글자는 $w(0)$의 첫 글자이고, 이것을 되풀이하면 잎 $0^d$의 값 $v(0^d)$의 첫 글자입니다. 뿌리의 값만 본 사람이 잎의 글자 하나를 압니다. 값을 숨기려면 숨긴다는 성질을 따로 요구해야 합니다.
:::

## 확인 질문

:::check[$d = 0$이면 나무는 무엇인가요?]
마디가 $\epsilon$ 하나이고 잎이자 뿌리입니다. 뿌리의 값은 $v(\epsilon)$ 자체이고 열기에는 형제가 없습니다. 받아들여지는 것은 $x = R$일 때뿐이므로 서로 다른 두 값이 함께 받아들여질 수 없습니다. 정의에서는 $d \ge 1$만 다룹니다.
:::

:::check[두 열기의 값 $x$, $x'$은 같고 형제만 하나 다른데 모두 받아들여졌다면 어떻게 되나요?]
두 묶음이 서로 다르므로 (2)의 (i)에 의해 역시 $h_k$의 충돌이 나옵니다. 그래서 충돌을 찾기 어려우면, 값뿐 아니라 형제까지 바른 열기와 같은 것밖에 내기 어렵습니다.
:::
