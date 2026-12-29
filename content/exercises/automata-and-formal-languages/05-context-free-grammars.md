---
written_by: Claude
status: reviewed
sources:
  - ref: moore-automata-languages-grammars
    loc: "Section 11, Exercise 52 (p.24) — 문제 '다른 글자가 섞인 괄호열'의 3과 같은 발상(모호하지 않은 문법의 규칙을 단어의 개수의 등식으로 옮긴다)"
added: 2026-12-29
---

:::exercise[두 양을 맞추는 두 문법]
$\Sigma = \{a, b, c\}$이고 세 글자는 서로 다르다. 다음 두 문법의 시작 변수는 $S$이다.
$$
\begin{aligned}
G_1 &: \ S \to aSc \mid T, \\
&\quad\ T \to bTc \mid \varepsilon, \\
G_2 &: \ S \to TU, \\
&\quad\ T \to aTb \mid \varepsilon, \quad U \to bUc \mid \varepsilon
\end{aligned}
$$

1. $G_1$에서 $abbccc$로 가는 유도와, $G_2$에서 $abbbcc$로 가는 맨 왼쪽 유도를 하나씩 적어라.
2. $L(G_1) = \{a^i b^j c^{i+j} : i, j \ge 0\}$임을 보여라.
3. $L(G_2) = \{a^i b^{i+k} c^k : i, k \ge 0\}$임을 보여라.
:::

:::solution
**1.** $G_1$에서는
$$
\begin{aligned}
S &\Rightarrow aSc \Rightarrow aTc \Rightarrow abTcc \\
&\Rightarrow abbTccc \Rightarrow abbccc
\end{aligned}
$$
이다. $G_2$에서는 가장 왼쪽 변수를 바꾸어
$$
\begin{aligned}
S &\Rightarrow TU \Rightarrow aTbU \Rightarrow abU \\
&\Rightarrow abbUc \Rightarrow abbbUcc \\
&\Rightarrow abbbcc
\end{aligned}
$$
이다.

**2.** $K_T = \{b^j c^j : j \ge 0\}$, $K_S = \{a^i b^j c^{i+j} : i, j \ge 0\}$으로 두자. 네 규칙에서
$$
\begin{gathered}
\{a\}K_S\{c\} \subseteq K_S, \quad K_T \subseteq K_S, \\
\{b\}K_T\{c\} \subseteq K_T, \quad \{\varepsilon\} \subseteq K_T
\end{gathered}
$$
이다. 첫째는 $a \cdot a^i b^j c^{i+j} \cdot c = a^{i+1} b^j c^{(i+1)+j}$이고, 둘째는 $i = 0$인 경우이다. [[splitting-a-derivation|유도를 나누기]]의 (4)에 의해 $L(G_1) \subseteq K_S$이다.

거꾸로 $i, j \ge 0$이면 $S \to aSc$를 $i$번, $S \to T$를 한 번, $T \to bTc$를 $j$번, $T \to \varepsilon$을 한 번 써서
$$
\begin{aligned}
S &\Rightarrow^{i} a^i S c^i \Rightarrow a^i T c^i \\
&\Rightarrow^{j} a^i b^j T c^j c^i \Rightarrow a^i b^j c^{i+j}
\end{aligned}
$$
이다.

**3.** 변수 $T$에서는 $K_T = \{a^i b^i : i \ge 0\}$, $U$에서는 $K_U = \{b^k c^k : k \ge 0\}$, $S$에서는 $K_S = \{a^i b^{i+k} c^k : i, k \ge 0\}$으로 두면
$$
\begin{gathered}
K_T K_U \subseteq K_S, \\
\{a\}K_T\{b\} \subseteq K_T, \quad \{\varepsilon\} \subseteq K_T, \\
\{b\}K_U\{c\} \subseteq K_U, \quad \{\varepsilon\} \subseteq K_U
\end{gathered}
$$
이므로 유도를 나누기의 (4)에 의해 $L(G_2) \subseteq K_S$이다. 거꾸로 $T \Rightarrow^{*} a^i b^i$이고 $U \Rightarrow^{*} b^k c^k$이므로, 유도를 나누기의 (3)에 의해 $a^i b^i b^k c^k = a^i b^{i+k} c^k$은 $L_{TU}(G_2)$의 원소이고 $S \to TU$에 의해 $L(G_2)$의 원소이다.
:::

:::exercise[괄호 없이 적은 두 갈래 나무]
$\Sigma = \{a, b\}$이고 문법 $G$는 변수가 $S$ 하나, 규칙이 $p = (S, aSS)$와 $q = (S, b)$이다. $D$는 [[balanced-words-and-equal-counts|올바른 괄호열]] 전체의 언어이다.

1. 규칙열이 $\langle p, p, q, q, q \rangle$인 유도 나무를 나무 기호의 열로 적고, 수확과 높이를 구하라.
2. $L(G) = D\{b\}$임을 보여라.
3. $G$가 모든 변수에서 모호하지 않음을 보여라.
4. 길이가 $9$인 $L(G)$의 단어는 몇 개인가?
:::

:::solution
**1.** 첫 $p$의 두 $S$ 가운데 앞의 것에 $p$, $q$, $q$를, 뒤의 것에 $q$를 쓰는 것이므로 나무는
$$
\bar{p}\,\bar{a}\,(\bar{p}\,\bar{a}\,\bar{q}\,\bar{b}\,\bar{q}\,\bar{b})\,(\bar{q}\,\bar{b})
$$
이다. 괄호는 두 자식 나무를 보이려고 적은 것이다. [[derivation-tree|유도 나무]]의 정의에 의해 수확은 $aabbb$이다. $\bar{q}\,\bar{b}$의 높이는 $1$, 앞의 자식 나무의 높이는 $2$이므로 전체의 높이는 $3$이다.

**2.** 균형 잡힌 단어에 관한 사실은 [[balanced-words-and-equal-counts|올바른 괄호열과 두 글자의 개수가 같은 단어]]의 (1)(i)이다. 이것을 (쪼개기)라 부른다.

*$\subseteq$.* $K_S = D\{b\}$로 두자. $\varepsilon \in D$이므로 $b \in K_S$이다. $u, v \in D$이면 $a \cdot ub \cdot vb = (aubv)b$이고 (쪼개기)에 의해 $aubv \in D$이므로 $\{a\}K_S K_S \subseteq K_S$이다. [[splitting-a-derivation|유도를 나누기]]의 (4)에 의해 $L(G) \subseteq D\{b\}$이다.

*$\supseteq$.* $x \in D$이면 $xb \in L(G)$임을 $|x|$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $x = \varepsilon$이면 규칙 $q$가 $b$를 준다. $x \ne \varepsilon$이면 (쪼개기)에 의해 $x = aubv$인 $u, v \in D$가 있다. $u$와 $v$는 $x$보다 짧으므로 $ub, vb \in L(G)$이고, 유도를 나누기의 (3)과 규칙 $p$에 의해 $xb = a \cdot ub \cdot vb \in L(G)$이다.

**3.** [[ambiguous-grammar|모호한 문법]]의 (2)의 두 조건을 확인한다.

(a) $L_{aSS}(G)$의 단어는 $a$로 시작하고 $L_b(G) = \{b\}$이므로 둘은 만나지 않는다.

(b) 규칙 $q$에서는 볼 것이 없다. 규칙 $p$에서 $aw_1w_2 = aw'_1w'_2$이고 네 단어가 모두 $L(G)$의 원소라 하자. 2에 의해 $w_1 = ub$, $w_2 = vb$, $w'_1 = u'b$, $w'_2 = v'b$인 $u, v, u', v' \in D$가 있다. 끝의 $b$를 지우면 $aubv = au'bv'$이고, 이 단어는 $\varepsilon$이 아닌 $D$의 단어이다. (쪼개기)에 의해 쪼개는 방법은 하나뿐이므로 $u = u'$, $v = v'$이고, $w_1 = w'_1$, $w_2 = w'_2$이다.

**4.** $x$를 $xb$로 보내는 함수는 $D$에서 $L(G)$로의 전단사이고 길이를 $1$ 늘린다. 따라서 답은 길이가 $8$인 올바른 괄호열의 개수이고, [[counting-balanced-words|올바른 괄호열의 개수와 생성함수]]의 (3)에 의해 $\tfrac{1}{5}C(8, 4) = \tfrac{70}{5} = 14$이다.
:::

:::exercise[b가 a의 한 배에서 두 배까지]
$\Sigma = \{a, b\}$이고 $L = \{a^i b^j : 0 \le i \le j \le 2i\}$라 하자. 변수가 $S$ 하나인 문법
$$
G : \ S \to aSb \mid aSbb \mid \varepsilon
$$
과 시작 변수가 $S$인 문법
$$
\begin{aligned}
H : \ S &\to aSb \mid T, \\
T &\to aTbb \mid \varepsilon
\end{aligned}
$$
를 생각한다.

1. $L(G) = L$임을 보이고, $a^i b^j \in L$의 $G$의 유도 나무가 정확히 $C(i, j - i)$개임을 보여라.
2. $G$는 모호하고, $a^2b^3$은 유도 나무가 둘 이상인 $L$의 단어 가운데 가장 짧은 것임을 보여라.
3. $L(H) = L$이고 $H$가 모호하지 않음을 보여라.
:::

:::solution
**1.** 규칙 $S \to aSb$를 $r$, $S \to aSbb$를 $s$, $S \to \varepsilon$을 $e$로 쓰자. 유도의 도중에 있는 기호열에는 $S$가 많아야 하나이므로 유도는 모두 맨 왼쪽 유도이다. $S$에서 단어로 가는 유도는 $r$과 $s$를 몇 번 쓰고 $e$를 한 번 쓴 것이다. $r$을 $m$번, $s$를 $n$번 쓰면 순서와 관계없이 $a^{m+n}b^{m+2n}$을 얻는다. $i = m + n$, $j = m + 2n$으로 두면 $i \le j \le 2i$이다. 거꾸로 $i \le j \le 2i$이면 $n = j - i$, $m = 2i - j$가 이 두 등식을 만족하는 하나뿐인 쌍이고 둘 다 $0$ 이상이다. 따라서 $L(G) = L$이다.

$a^ib^j \in L$로 가는 맨 왼쪽 유도의 규칙열은 길이가 $i$이고 $r$이 $2i - j$번, $s$가 $j - i$번 나오는 열의 뒤에 $e$를 붙인 것 전체이다. 이런 열은 $s$의 자리 $j - i$개를 $i$개의 자리에서 고르는 것으로 정해지므로 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]에 의해 $C(i, j - i)$개이다. [[derivations-and-derivation-trees|유도와 유도 나무]]의 (2)(iii)에 의해 유도 나무의 개수도 이것과 같다.

**2.** $a^2b^3$의 유도 나무는 $C(2, 1) = 2$개이다. 규칙열은 $\langle r, s, e \rangle$와 $\langle s, r, e \rangle$이다. 따라서 $G$는 모호하다. $C(i, j - i) \ge 2$이려면 $0 < j - i < i$이어야 한다. 그러면 $i \ge 2$, $j \ge i + 1 \ge 3$이므로 길이는 $5$ 이상이고, 길이가 $5$인 것은 $i = 2$, $j = 3$뿐이다.

**3.** $S$에서 단어로 가는 $H$의 유도에서도 변수는 늘 많아야 하나이다. $S \to aSb$를 $m$번, $S \to T$를 한 번, $T \to aTbb$를 $n$번, $T \to \varepsilon$을 한 번 이 차례로 쓰는 것이 전부이고, 그때 단어는
$$
a^m a^n b^{2n} b^m = a^{m+n}b^{m+2n}
$$
이다. 1에서 본 것처럼 이런 단어 전체는 $L$이고, $L$의 단어마다 $m$과 $n$이 하나로 정해진다. 규칙열이 $m$과 $n$으로 정해지므로 $L$의 단어마다 맨 왼쪽 유도의 규칙열이 하나뿐이다. [[ambiguous-grammar|모호한 문법]]의 (1)에 의해 $H$는 모호하지 않다.
:::

:::exercise[변수가 왼쪽에 있는 규칙]
$\Sigma$가 알파벳이고 $G = (V, \Sigma, P, S)$가 문맥자유문법이라 하자.

1. $G$의 모든 규칙이 $A \to Ba$($a \in \Sigma$, $B \in V$)와 $A \to \varepsilon$ 가운데 한 꼴이면 $L(G)$가 정규언어임을 보여라.
2. 규칙이 $A \to aB$, $A \to Ba$, $A \to \varepsilon$의 세 꼴이기만 하면 $L(G)$가 늘 정규언어인가? 변수가 둘인 문법을 살펴보라.
:::

:::solution
**1.** 기호열 $\alpha = X_1 \cdots X_k \in (V \cup \Sigma)^*$에 대하여 $\operatorname{rev}(\alpha) = X_k \cdots X_1$로 쓰고, 규칙의 오른쪽을 모두 뒤집은 문법을
$$
\begin{aligned}
G^{r} &= (V, \Sigma, P^{r}, S), \\
P^{r} &= \{(A, \operatorname{rev}(\gamma)) : (A, \gamma) \in P\}
\end{aligned}
$$
라 하자. $x = \alpha A\beta$, $y = \alpha\gamma\beta$이면 $\operatorname{rev}(x) = \operatorname{rev}(\beta)A\operatorname{rev}(\alpha)$, $\operatorname{rev}(y) = \operatorname{rev}(\beta)\operatorname{rev}(\gamma)\operatorname{rev}(\alpha)$이다. 따라서 $x \Rightarrow_G y$이면 $\operatorname{rev}(x) \Rightarrow_{G^r} \operatorname{rev}(y)$이다. $(G^r)^r = G$이므로 거꾸로도 성립한다. 유도의 모든 기호열을 뒤집으면 $S \Rightarrow_G^{*} w$인 것은 정확히 $S \Rightarrow_{G^r}^{*} \operatorname{rev}(w)$일 때이다. 곧 $L(G^r) = \operatorname{rev}(L(G))$이다.

$G^r$의 규칙은 $A \to aB$와 $A \to \varepsilon$ 꼴이므로 $G^r$는 오른쪽 선형 문법이고, [[right-linear-grammars|오른쪽 선형 문법과 정규언어]]의 (3)에 의해 $\operatorname{rev}(L(G))$는 정규언어이다. [[reversal-and-homomorphisms-of-regular-languages|정규언어의 뒤집기와 준동형]]의 (2)에 의해 $L(G)$도 정규언어이다.

**2.** 아니다. $\Sigma = \{a, b\}$이고 규칙이
$$
S \to aT \mid \varepsilon, \qquad T \to Sb
$$
인 문법을 보자. 시작 변수는 $S$이다. $T$를 없애는 규칙은 $T \to Sb$뿐이므로 $S$에서 시작한 유도는 $S \Rightarrow aT \Rightarrow aSb$를 되풀이하다가 $S \to \varepsilon$으로 끝난다. 따라서 $2n$걸음을 갔는데 변수가 남아 있으면 기호열은 $a^nSb^n$이고, 거기서 $S \to \varepsilon$으로 끝내면 $a^nb^n$이다. 변수가 $T$일 때는 끝낼 수 없다. 그러므로 $L(G) = \{a^nb^n : n \ge 0\}$이고, [[languages-that-are-not-regular|정규언어가 아닌 언어]]의 (2)(i)에 의해 정규언어가 아니다. 글자를 왼쪽에만 두거나 오른쪽에만 두어야 하고, 둘을 섞으면 변수가 가운데에 놓인다.
:::

:::exercise[다른 글자가 섞인 괄호열]
$a$, $b$, $c$가 서로 다른 글자이고, $h : \{a, b, c\}^* \to \{a, b\}^*$가 $h(a) = a$, $h(b) = b$, $h(c) = \varepsilon$인 준동형이라 하자. $D$는 올바른 괄호열 전체의 언어이고 $M = \{w \in \{a, b, c\}^* : h(w) \in D\}$이다. 변수가 $S$ 하나인 문법
$$
G : \ S \to aSbS \mid cS \mid \varepsilon
$$
를 생각한다.

1. $L(G) = M$임을 보여라.
2. $G$가 모든 변수에서 모호하지 않음을 보여라.
3. 길이가 $n$인 $M$의 단어의 개수를 $m_n$이라 하자. $n \ge 0$일 때
   $$
   m_{n+2} = m_{n+1} + \sum_{k=0}^{n} m_k m_{n-k}
   $$
   임을 보이고 $m_0, m_1, \dots, m_6$을 구하라.
4. $d_j$를 길이가 $j$인 올바른 괄호열의 개수라 할 때 $m_n = \sum_{j=0}^{n} C(n, j)\,d_j$임을 보이고, 이 식으로 $m_6$을 다시 구하라.
:::

:::solution
[[balanced-words-and-equal-counts|올바른 괄호열과 두 글자의 개수가 같은 단어]]의 (1)(i)을 (쪼개기)라 부른다.

**1.** *$\subseteq$.* $K_S = M$으로 두고 [[splitting-a-derivation|유도를 나누기]]의 (4)를 쓴다. $w_1, w_2 \in M$이면 $h(aw_1bw_2) = a\,h(w_1)\,b\,h(w_2)$이고 (쪼개기)에 의해 $D$의 원소이다. $h(cw_1) = h(w_1) \in D$이고 $h(\varepsilon) = \varepsilon \in D$이다. 세 규칙의 조건이 모두 맞으므로 $L(G) \subseteq M$이다.

*$\supseteq$.* $w \in M$이면 $w \in L(G)$임을 $|w|$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $w = \varepsilon$이면 규칙 $S \to \varepsilon$이 있다. $w \ne \varepsilon$이면 첫 글자로 나눈다.
- $w = cw'$이면 $h(w') = h(w) \in D$이므로 $w' \in M$이고, 귀납 가정과 규칙 $S \to cS$에 의해 $w \in L(G)$이다.
- $w$가 $b$로 시작하면 $h(w)$도 $b$로 시작하여 높이가 $-1$인 앞부분이 있다. $h(w) \in D$에 어긋나므로 이런 일은 없다.
- $w = aw''$이면 $h(w) = a\,h(w'')$은 $\varepsilon$이 아니므로 (쪼개기)에 의해 $h(w'') = ubv$인 $u, v \in D$가 있다. $w''$에서 $c$가 아닌 글자 가운데 $|u| + 1$번째 것은 $b$이다. 그 앞을 $w_1$, 뒤를 $w_2$라 하면 $w'' = w_1bw_2$이고 $h(w_1) = u$, $h(w_2) = v$이다. 귀납 가정에 의해 $w_1, w_2 \in L(G)$이고, 규칙 $S \to aSbS$에 의해 $w \in L(G)$이다.

**2.** [[ambiguous-grammar|모호한 문법]]의 (2)를 쓴다. (a) 세 규칙의 오른쪽이 만드는 단어는 차례로 $a$로 시작하고, $c$로 시작하고, $\varepsilon$이므로 둘씩 만나지 않는다. (b) $cw_1 = cw'_1$이면 $w_1 = w'_1$이다. $aw_1bw_2 = aw'_1bw'_2$이고 네 단어가 $M$의 원소라 하자. $h$를 쓰면 $a\,h(w_1)\,b\,h(w_2) = a\,h(w'_1)\,b\,h(w'_2)$이고 (쪼개기)에 의해 $h(w_1) = h(w'_1)$이다. 두 표시에서 가운데 적은 $b$는 모두, $c$가 아닌 글자 가운데 $|h(w_1)| + 2$번째 것이다. 그러므로 같은 자리에 있고, $w_1 = w'_1$, $w_2 = w'_2$이다.

**3.** 1과 2에 의해 길이가 $n + 2$인 $M$의 단어는 $w' \in M$으로 $cw'$ 꼴이거나 $w_1, w_2 \in M$으로 $aw_1bw_2$ 꼴이고, 두 꼴은 겹치지 않으며 $w'$과 $(w_1, w_2)$는 하나로 정해진다. 앞의 것은 $|w'| = n + 1$이므로 $m_{n+1}$개이다. 뒤의 것은 $|w_1| + |w_2| = n$이므로 $k = |w_1|$로 나누어 세면 $\sum_{k=0}^{n} m_km_{n-k}$개이다. 길이가 $0$인 것은 $\varepsilon$, 길이가 $1$인 것은 $c$뿐이므로 $m_0 = m_1 = 1$이다. 차례로
$$
\begin{aligned}
m_2 &= 1 + 1 = 2, \\
m_3 &= 2 + (1 + 1) = 4, \\
m_4 &= 4 + (2 + 1 + 2) = 9, \\
m_5 &= 9 + (4 + 2 + 2 + 4) = 21, \\
m_6 &= 21 + (9 + 4 + 4 + 4 + 9) = 51
\end{aligned}
$$
이다.

**4.** 길이가 $n$인 단어 $w$는 $c$가 아닌 글자가 놓인 자리의 집합과 단어 $h(w)$로 정해진다. 거꾸로 $\{1, \dots, n\}$의 원소가 $j$개인 부분집합과 길이가 $j$인 $\{a, b\}$ 위의 단어를 아무렇게나 골라도 그런 $w$가 하나 있다. $w \in M$인 것은 $h(w) \in D$인 것이므로, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]에 의해 $c$가 아닌 글자가 $j$개인 $M$의 단어는 $C(n, j)\,d_j$개이다. $j$에 대하여 더하면 된다. [[counting-balanced-words|올바른 괄호열의 개수와 생성함수]]의 (3)에 의해 $d_0, d_2, d_4, d_6$은 $1, 1, 2, 5$이고 홀수 번째는 $0$이므로
$$
\begin{aligned}
m_6 &= 1 \cdot 1 + 15 \cdot 1 + 15 \cdot 2 + 1 \cdot 5 \\
&= 51
\end{aligned}
$$
이다.
:::

:::exercise[글자 하나를 빠뜨린 단어]
$\Sigma$가 알파벳이고 $L$이 $\Sigma$ 위의 언어일 때, $L$의 단어에서 글자 하나를 지운 단어 전체를
$$
\begin{aligned}
&\operatorname{del}(L) \\
&\quad = \{uv : u, v \in \Sigma^*,\ uav \in L \\
&\qquad \text{인 } a \in \Sigma \text{가 있다}\}
\end{aligned}
$$
로 쓰자. $L = L(G)$, $G = (V, \Sigma, P, S)$라 하자. 변수 $A \in V$마다 새 변수 $A'$을 두고, $P$에 다음 규칙을 모두 더한 문법을 $G'$이라 하자. 여기서 $(A, X_1 \cdots X_k) \in P$이고 $1 \le i \le k$이다.
$$
\begin{aligned}
&A' \to X_1 \cdots X_{i-1} X'_i X_{i+1} \cdots X_k \\
&\qquad (X_i \in V), \\
&A' \to X_1 \cdots X_{i-1} X_{i+1} \cdots X_k \\
&\qquad (X_i \in \Sigma)
\end{aligned}
$$

1. $G$의 규칙이 $S \to aSb \mid \varepsilon$일 때 왼쪽이 $S'$인 규칙을 모두 적고, $S'$에서 $aab$로 가는 유도를 하나 적어라.
2. 모든 $A \in V$에서 $L_{A'}(G') = \operatorname{del}(L_A(G))$임을 보여라. 따라서 $L$이 문맥자유언어이면 $\operatorname{del}(L)$도 문맥자유언어이다.
:::

:::solution
**1.** 규칙 $S \to aSb$의 세 자리에서 차례로
$$
S' \to Sb \mid aS'b \mid aS
$$
를 얻는다. $S \to \varepsilon$에는 자리가 없으므로 새 규칙이 없다. $aab$는 $aabb$에서 $b$를 하나 지운 단어이고
$$
S' \Rightarrow aS \Rightarrow aaSb \Rightarrow aab
$$
로 만들어진다.

**2.** 왼쪽이 $V$의 원소인 $G'$의 규칙은 $P$의 규칙뿐이므로, [[context-free-grammar|문맥자유문법]]의 (4)에 의해 모든 $\alpha \in (V \cup \Sigma)^*$에서 $L_\alpha(G') = L_\alpha(G)$이다.

*$\subseteq$.* $K_A = L_A(G)$, $K_{A'} = \operatorname{del}(L_A(G))$로 두고 [[splitting-a-derivation|유도를 나누기]]의 (4)의 조건을 확인한다. $P$의 규칙에서는 그 항목의 마지막 문장에 의해 성립한다. $(A, X_1 \cdots X_k) \in P$이고 $j \ne i$에서 $w_j \in L_{X_j}(G)$라 하자.
- $X_i \in V$이고 $w_i \in \operatorname{del}(L_{X_i}(G))$이면, $w_i = uv$이고 $uav \in L_{X_i}(G)$인 글자 $a$가 있다. $w_i$를 $uav$로 바꾼 단어 $w_1 \cdots w_{i-1}\,uav\,w_{i+1} \cdots w_k$는 $L_A(G)$의 원소이고, 거기서 $a$를 지운 것이 $w_1 \cdots w_k$이다.
- $X_i \in \Sigma$이면 $w_1 \cdots w_{i-1}X_iw_{i+1} \cdots w_k \in L_A(G)$이고, 거기서 $X_i$를 지운 것이 $w_1 \cdots w_{i-1}w_{i+1} \cdots w_k$이다.

두 경우 모두 얻은 단어는 $\operatorname{del}(L_A(G)) = K_{A'}$의 원소이다. 따라서 $L_{A'}(G') \subseteq \operatorname{del}(L_A(G))$이다.

*$\supseteq$.* $A \Rightarrow_G^{n} uav$($a \in \Sigma$)이면 $uv \in L_{A'}(G')$임을 $n$에 대한 강한 귀납법으로 보인다. 문맥자유문법의 (3)과 유도를 나누기의 (2)에 의해 $n \ge 1$이고, 규칙 $(A, X_1 \cdots X_k) \in P$와 $uav = w_1 \cdots w_k$, $n - 1 = n_1 + \dots + n_k$, $X_j \Rightarrow_G^{n_j} w_j$인 $w_j$, $n_j$가 있다. 가운데 적은 글자 $a$가 놓인 조각을 $w_i = u'av'$이라 하면
$$
\begin{gathered}
u = w_1 \cdots w_{i-1}u', \\
v = v'w_{i+1} \cdots w_k
\end{gathered}
$$
이다.
- $X_i \in \Sigma$이면 $w_i = X_i = a$이고 $u' = v' = \varepsilon$이다. $uv = w_1 \cdots w_{i-1}w_{i+1} \cdots w_k$는 둘째 종류의 규칙으로 $A'$에서 만들어진다.
- $X_i \in V$이면 $n_i < n$이므로 귀납 가정에 의해 $u'v' \in L_{X'_i}(G')$이다. $j \ne i$에서 $w_j \in L_{X_j}(G')$이므로 첫째 종류의 규칙으로 $uv = w_1 \cdots w_{i-1}(u'v')w_{i+1} \cdots w_k \in L_{A'}(G')$이다.

이로써 등식이 증명되었다. $G'$의 시작 변수를 $S'$으로 두면 $L(G') = \operatorname{del}(L)$이므로 $\operatorname{del}(L)$은 문맥자유언어이다. 새 변수의 이름은 $V \cup \Sigma$의 원소와 겹치지 않게 잡는다. $L$에 $\varepsilon$만 있거나 $L = \emptyset$이면 $\operatorname{del}(L) = \emptyset$이고, 이때에도 증명은 그대로 맞다.
:::
