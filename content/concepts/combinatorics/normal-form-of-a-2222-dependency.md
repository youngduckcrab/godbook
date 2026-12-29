---
title: 묶음마다 직선이 둘인 짝수 직선 집합의 표준 꼴
title_en: The Normal Form of an Even Set with Two Lines in Each Class
aliases: [2222 꼴의 의존관계, "(6, 4)-그물의 스물네 점의 표", relation of type 2222, normal form of a 2222 dependency]
kind: lemma
field: combinatorics
msc: ["05B15", "05B25"]
level: undergrad
summary: (6, 4)-그물에 묶음마다 직선을 꼭 두 개씩 갖는 짝수 직선 집합이 있으면, 직선에 번호를 알맞게 붙여 서른여섯 점 가운데 스물네 점을 정해진 표 하나로 적을 수 있다. 이름을 바꾸는 자유가 가능한 모든 모양을 하나로 모은다.
requires: [set, subset, finite-set, number-of-elements-is-unique, injective-surjective-bijective, net-and-its-binary-code, line-dependencies-of-a-six-four-net]
proof: full
sources:
  - ref: ward-thirty-six-officers
    loc: "Step Two p.4 의 둘째 문단부터 Step Three p.5 의 둘째 표까지"
    checked: original
    note: "묶음마다 두 직선인 관계에서 나머지 직선이 그 여덟 직선을 만나는 모양을 정하고, 이름을 바꾸어 한 가지로 만든 뒤 스물네 점을 적는다. p.5 의 첫 표는 그 점들을 부호로, 둘째 표는 두 기호의 짝으로 적은 것이고, 둘째 표가 이 항목의 표에 해당한다. 출처는 나머지 직선을 부호의 열로 나타내고, 이 항목은 나머지 직선마다 두 값의 함수를 하나 두어 뒤집힘을 센다. 번호의 배치는 출처의 표와 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
그물, 점, 직선, 묶음, 짝수 직선 집합은 [[net-and-its-binary-code|그물과 그 이진 부호]]의 것이다. $P$와 $\Pi_1, \Pi_2, \Pi_3, \Pi_4$가 $(6, 4)$-그물이고, $\Lambda$가 $1 \le i \le 4$마다 $|\Lambda \cap \Pi_i| = 2$인 짝수 직선 집합이라 하자.

그러면 $1 \le i \le 4$마다 $\Pi_i$의 여섯 직선에 번호 $1, 2, 3, 4, 5, 6$을 하나씩 붙여 다음 두 가지가 성립하게 할 수 있다.

1. $\Lambda \cap \Pi_i$의 두 직선의 번호는 $1$과 $2$이다.
2. $\Pi_1$의 $a$번 직선과 $\Pi_2$의 $b$번 직선이 만나는 점을 지나는 $\Pi_3$의 직선이 $c$번, $\Pi_4$의 직선이 $d$번일 때 행 $a$, 열 $b$의 칸에 $cd$를 적으면, 다음 표의 스물네 칸이 적힌 대로이다.
   $$
   \begin{array}{c|cccccc}
    & 1 & 2 & 3 & 4 & 5 & 6 \\ \hline
   1 & 33 & 44 & 16 & 25 & 52 & 61 \\
   2 & 55 & 66 & 31 & 42 & 13 & 24 \\
   3 & 14 & 51 & 22 & \cdot & \cdot & \cdot \\
   4 & 26 & 32 & \cdot & 11 & \cdot & \cdot \\
   5 & 62 & 15 & \cdot & \cdot & 21 & \cdot \\
   6 & 41 & 23 & \cdot & \cdot & \cdot & 12
   \end{array}
   $$
   $\cdot$으로 둔 열두 칸에서는 $c$와 $d$가 모두 $3$ 이상이다.
:::

:::english
Nets, points, lines, parallel classes and even sets of lines are as in the entry on nets and their binary codes. Let $P$ with $\Pi_1, \Pi_2, \Pi_3, \Pi_4$ be a $(6, 4)$-net, and let $\Lambda$ be an even set of lines with $|\Lambda \cap \Pi_i| = 2$ for each $1 \le i \le 4$.

Then, for each $1 \le i \le 4$, the six lines of $\Pi_i$ can be numbered $1, 2, 3, 4, 5, 6$ so that the following two statements hold.

1. The two lines of $\Lambda \cap \Pi_i$ have the numbers $1$ and $2$.
2. Write $cd$ in the cell in row $a$ and column $b$ if the point where line $a$ of $\Pi_1$ meets line $b$ of $\Pi_2$ lies on line $c$ of $\Pi_3$ and line $d$ of $\Pi_4$. Then the twenty-four filled cells of the following table are as shown.
   $$
   \begin{array}{c|cccccc}
    & 1 & 2 & 3 & 4 & 5 & 6 \\ \hline
   1 & 33 & 44 & 16 & 25 & 52 & 61 \\
   2 & 55 & 66 & 31 & 42 & 13 & 24 \\
   3 & 14 & 51 & 22 & \cdot & \cdot & \cdot \\
   4 & 26 & 32 & \cdot & 11 & \cdot & \cdot \\
   5 & 62 & 15 & \cdot & \cdot & 21 & \cdot \\
   6 & 41 & 23 & \cdot & \cdot & \cdot & 12
   \end{array}
   $$
   In the twelve cells marked $\cdot$, both $c$ and $d$ are at least $3$.
:::

## 직관

묶음마다 두 개씩, 모두 여덟 개의 특별한 직선이 있습니다. 이 여덟 직선은 스물네 점에서 둘씩 만나고 나머지 열두 점은 지나지 않습니다. 그러면 특별하지 않은 직선은 이 여덟 직선을 어떻게 만날까요?

특별하지 않은 직선 하나는 다른 세 묶음의 특별한 직선 여섯 개를 만나야 하는데, 만나는 점마다 특별한 직선이 꼭 둘씩 있습니다. 여섯을 둘씩 짝지어 세 점으로 만드는 방법은 많지 않습니다. 게다가 특별한 두 직선 가운데 어느 것을 $1$번이라 부를지는 우리가 정합니다. 이름을 잘 정하면 모든 경우가 한 가지 모양으로 모입니다. 표는 그 모양을 적은 것입니다.

## 증명

:::idea
$\Lambda$에 속하지 않는 직선은 $\Lambda$의 직선이 둘씩 지나는 세 점을 지난다. 묶음 $i$에서 이 모양은 두 값의 함수 $w_i$ 하나로 정해지고 가능한 $w_i$는 둘뿐이다. $i$를 뺀 세 묶음의 이름을 모두 맞바꾸면 $w_i$만 바뀐다.
:::

:::hint
$\Pi_i$의 직선 $\mu \notin \Lambda$ 위에서, 묶음 $j$와 묶음 $k$의 $\Lambda$의 직선이 함께 지나는 점의 개수를 $n_{jk}$라 하고 식 세 개를 세워 보라.
:::

:::proof
**이름과 나머지 직선.** $1 \le i \le 4$마다 $\Lambda \cap \Pi_i$의 두 직선에 $1$과 $2$의 이름을 붙이고, 이름이 $u$인 것을 $\lambda_{i,u}$로 쓰자. $u \in \{1, 2\}$에 대하여 $\bar u = 3 - u$로 둔다. $i \ne j$일 때 $\lambda_{i,u}$와 $\lambda_{j,v}$가 만나는 점을 $(iu, jv)$로 쓴다. [[line-dependencies-of-a-six-four-net|(6, 4)-그물의 짝수 직선 집합]]의 (4)에 의해 모든 점에서 그것을 지나는 $\Lambda$의 직선은 $0$개이거나 $2$개이다.

$i$를 고정하고 나머지 번호를 $j < k < l$이라 하자. $\mu \in \Pi_i - \Lambda$라 하자. $\mu$의 점을 지나는 $\Pi_i$의 직선은 $\mu$뿐이므로, $\mu$의 점을 지나는 $\Lambda$의 직선은 묶음 $j$, $k$, $l$에 속하고 $0$개이거나, 서로 다른 두 묶음에서 하나씩 $2$개이다. $\mu$ 위에서 묶음 $j$와 $k$의 $\Lambda$의 직선이 함께 지나는 점의 개수를 $n_{jk}$라 하고 $n_{jl}$, $n_{kl}$도 같게 정하자. $\mu$는 $\lambda_{j,1}$, $\lambda_{j,2}$와 한 점씩에서 만나고 두 점은 다르다. $k$와 $l$에서도 같으므로
$$
\begin{aligned}
n_{jk} + n_{jl} &= 2, \\
n_{jk} + n_{kl} &= 2, \\
n_{jl} + n_{kl} &= 2
\end{aligned}
$$
이고, 따라서 $n_{jk} = n_{jl} = n_{kl} = 1$이다. $\mu$가 지나는 점 $(ju, kv)$가 꼭 하나 있으므로, $\lambda_{j, \bar u}$와 만나는 점은 $l$의 직선과의 점 $(j \bar u, lw)$이고, 남은 $\lambda_{k, \bar v}$와 $\lambda_{l, \bar w}$가 셋째 점에서 만난다. 곧 $\mu$는
$$(ju, kv), \quad (j \bar u, lw), \quad (k \bar v, l \bar w)$$
를 지난다.

거꾸로 $u, v \in \{1, 2\}$마다 점 $(ju, kv)$를 지나는 $\Lambda$의 직선은 이미 둘이므로, 이 점을 지나는 $\Pi_i$의 직선은 $\Lambda$에 속하지 않는다. $\Pi_i - \Lambda$의 직선은 네 개이고 저마다 네 점 $(ju, kv)$ 가운데 꼭 하나를 지나므로, 네 직선과 $(u, v)$의 네 값이 일대일로 대응한다. $(u, v)$에 대응하는 직선에서 위의 $w$를 $w_i(u, v)$로 쓴다.

**$w_i$는 둘 가운데 하나이다.** $w_i(u, v) = w_i(u, \bar v) = w$이면 서로 다른 두 직선이 점 $(j \bar u, lw)$를 지나고, $w_i(u, v) = w_i(\bar u, v) = w$이면 서로 다른 두 직선이 점 $(k \bar v, l \bar w)$를 지난다. 둘 다 $\Pi_i$의 직선이므로 모순이다. 따라서 $u$나 $v$ 하나를 바꾸면 $w_i(u, v)$가 바뀌고, $w_i$는 $w_i(1, 1)$로 정해진다.

**이름 바꾸기.** 묶음 $h$의 두 이름을 맞바꾸자. $h \ne i$이면 $h$는 $j$, $k$, $l$ 가운데 하나이다. $h = j$이면 새 $w_i(u, v)$는 앞의 $w_i(\bar u, v)$이고, $h = k$이면 앞의 $w_i(u, \bar v)$이며, $h = l$이면 앞의 값 $w$가 $\bar w$로 바뀐 것이다. 어느 경우에나 $w_i$의 모든 값이 바뀐다. $h = i$이면 $w_i$의 정의에 $\lambda_{i,1}$, $\lambda_{i,2}$가 나오지 않으므로 $w_i$는 그대로이다.

$i$를 하나 정하고 $i$ 아닌 세 묶음의 이름을 모두 맞바꾸면, $w_i$는 세 번 바뀌어 결국 바뀐다. $i' \ne i$이면 $w_{i'}$은 $i$도 $i'$도 아닌 두 묶음에서만 바뀌므로 두 번 바뀌어 그대로이다. 그러므로 $w_i(1, 1) = 2$인 $i$마다 이것을 한 번씩 하면, 모든 $i$에서 $w_i(1, 1) = 1$이 된다. 이제 그렇게 이름을 정했다고 하자. 그러면 모든 $i$에서
$$
\begin{aligned}
w_i(1, 1) &= w_i(2, 2) = 1, \\
w_i(1, 2) &= w_i(2, 1) = 2
\end{aligned}
$$
이다.

**번호.** $\Pi_i$에서 $\lambda_{i,1}$은 $1$번, $\lambda_{i,2}$는 $2$번으로 하고, $(u, v) = (1, 1), (1, 2), (2, 1), (2, 2)$에 대응하는 직선을 차례로 $3, 4, 5, 6$번으로 한다. 이것이 (1)이다. 위의 세 점을 적으면 번호마다 지나는 점은 다음과 같다. 여기서 $j < k < l$은 $i$ 아닌 세 번호이다.
$$
\begin{array}{c|ccc}
3 & (j1, k1) & (j2, l1) & (k2, l2) \\
4 & (j1, k2) & (j2, l2) & (k1, l1) \\
5 & (j2, k1) & (j1, l2) & (k2, l1) \\
6 & (j2, k2) & (j1, l1) & (k1, l2)
\end{array}
$$
세로로 읽으면, $\Lambda$의 두 직선이 만나는 점이 $jk$, $jl$, $kl$ 가운데 어느 두 묶음의 것인지와 두 이름에 따라 $\Pi_i$의 직선의 번호가 다음과 같이 정해진다.
$$
\begin{array}{c|cccc}
 & 1,1 & 1,2 & 2,1 & 2,2 \\ \hline
jk & 3 & 4 & 5 & 6 \\
jl & 6 & 5 & 3 & 4 \\
kl & 4 & 6 & 5 & 3
\end{array}
$$

**표.** $\Lambda$의 두 직선이 만나는 점은 묶음의 짝 여섯 가지와 이름 네 가지로 스물네 개이다. 이 점들에서 $(a, b, c, d)$를 마지막 표로 구한다. $a$는 $i = 1$, $(j, k, l) = (2, 3, 4)$에서, $b$는 $i = 2$, $(1, 3, 4)$에서, $c$는 $i = 3$, $(1, 2, 4)$에서, $d$는 $i = 4$, $(1, 2, 3)$에서 읽는다. 이름의 순서는 $1,1$; $1,2$; $2,1$; $2,2$이고, $(a, b, c, d)$를 $ab{:}cd$로 적는다.

- $a, b \le 2$인 점: $c$는 $jk$, $d$는 $jk$에서 읽어
  $$
  \begin{gathered}
  11{:}33, \quad 12{:}44, \\
  21{:}55, \quad 22{:}66
  \end{gathered}
  $$
- $a, c \le 2$인 점: $b$는 $jk$, $d$는 $jl$에서 읽어
  $$
  \begin{gathered}
  13{:}16, \quad 14{:}25, \\
  25{:}13, \quad 26{:}24
  \end{gathered}
  $$
- $a, d \le 2$인 점: $b$는 $jl$, $c$는 $jl$에서 읽어
  $$
  \begin{gathered}
  16{:}61, \quad 15{:}52, \\
  23{:}31, \quad 24{:}42
  \end{gathered}
  $$
- $b, c \le 2$인 점: $a$는 $jk$, $d$는 $kl$에서 읽어
  $$
  \begin{gathered}
  31{:}14, \quad 41{:}26, \\
  52{:}15, \quad 62{:}23
  \end{gathered}
  $$
- $b, d \le 2$인 점: $a$는 $jl$, $c$는 $kl$에서 읽어
  $$
  \begin{gathered}
  61{:}41, \quad 51{:}62, \\
  32{:}51, \quad 42{:}32
  \end{gathered}
  $$
- $c, d \le 2$인 점: $a$는 $kl$, $b$는 $kl$에서 읽어
  $$
  \begin{gathered}
  44{:}11, \quad 66{:}12, \\
  55{:}21, \quad 33{:}22
  \end{gathered}
  $$

이것이 (2)의 표의 스물네 칸이다. 나머지 열두 점은 $\Lambda$의 직선이 지나지 않으므로 네 번호가 모두 $3$ 이상이다.
:::

## 예시와 반례

:::example[표에서 직선 하나 따라가기]
$\Pi_3$의 $3$번 직선은 $c = 3$인 칸을 지납니다. 표에서 $c = 3$인 칸은 행 $1$, 열 $1$의 $33$, 행 $2$, 열 $3$의 $31$, 행 $4$, 열 $2$의 $32$입니다. $i = 3$, $(j, k, l) = (1, 2, 4)$에서 $3$번이 지나는 세 점 $(j1, k1)$, $(j2, l1)$, $(k2, l2)$가 차례로 이 세 칸입니다. 이 직선의 나머지 세 점은 $\cdot$으로 둔 칸에 있습니다.
:::

:::counterexample[이름 하나만 맞바꾸기]
묶음 $1$의 이름만 맞바꾸면 $w_2$, $w_3$, $w_4$가 모두 바뀝니다. 그래서 하나만 고치려고 이름 하나를 맞바꾸면 다른 둘이 함께 바뀝니다. 세 묶음의 이름을 한꺼번에 맞바꾸어야 하나만 골라 고칠 수 있습니다.
:::

## 확인 질문

:::check[표의 스물네 칸에 같은 $cd$가 두 번 나오면 왜 안 될까요?]
$\Pi_3$의 $c$번 직선과 $\Pi_4$의 $d$번 직선은 한 점에서만 만나기 때문입니다. 표의 스물네 짝은 $c \le 2$이거나 $d \le 2$인 $20$개와 $33, 44, 55, 66$으로, 모두 다릅니다.
:::

:::check[$\Pi_i - \Lambda$의 직선이 $\Lambda$의 직선과 만나지 않는 점은 몇 개일까요?]
세 개입니다. 그 직선의 여섯 점 가운데 세 점에서 $\Lambda$의 직선이 둘씩 지나고, 나머지 세 점은 $\Lambda$의 직선이 지나지 않습니다. 그런 직선이 묶음마다 네 개이므로 $\Lambda$의 직선이 지나지 않는 점은 $4 \cdot 3 = 12$개이고, 앞 항목의 개수와 맞습니다.
:::
