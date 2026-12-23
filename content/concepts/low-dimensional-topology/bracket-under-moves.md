---
title: 카우프만 괄호와 움직임
title_en: The Kauffman Bracket and the Reidemeister Moves
aliases: [괄호와 움직임, 괄호의 불변성, bracket and Reidemeister moves, regular isotopy invariance]
kind: theorem
field: low-dimensional-topology
msc: ["57K14"]
level: undergrad
summary: 카우프만 괄호는 두 번째와 세 번째 움직임에서 변하지 않는다. 첫 번째 움직임에서는 지우는 교차점의 부호로 정해지는 단항식이 곱해진다. 상태를 짝지어 더하는 계산으로 증명한다.
requires: [set, set-operations, function, injective-surjective-bijective, mathematical-induction, cycle-permutation, sum-over-a-finite-set-in-an-abelian-group, laurent-polynomial-ring, link-diagram, link-diagram-examples, deleting-passes, reidemeister-moves, equivalence-of-link-diagrams, reducing-the-third-move, unoriented-diagram-and-smoothing, kauffman-bracket]
proof: full
sources:
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, Proposition V.3.2 (ii)와 그 증명, pp. 41–43; 식 V.3.4, p. 43"
    checked: original
    note: "출처는 두 번째 움직임을 네 항으로 풀고, 세 번째 움직임은 교차점 하나를 풀어 두 번째 움직임에서의 불변을 두 번 쓴다. 첫 번째 움직임의 인자 −A³ 과 −A⁻³ 은 식 V.3.4 이다. (1)과 (2)의 계산은 출처의 것을 상태의 합으로 적은 것이고, (3)은 출처와 달리 여덟 상태를 표로 견준다."
  - ref: kauffman-knot-diagrammatics
    loc: "7.3절, p. 73"
    checked: original
    note: "출처는 상태의 합이 첫 번째 움직임을 뺀 움직임에서 변하지 않는다고 평면이 아닌 다이어그램까지 포함해 적는다."
  - ref: afp-knot-theory
    loc: "Kauffman_Invariance.thy:10 (kauffman_invariance)"
    checked: original
    note: "출처는 엉킴 낱말의 행렬로 정한 괄호가 틀을 준 움직임(출처의 framed link invariance)에서 변하지 않는다는 것의 형식 증명이다."
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.4, p. 5"
    checked: original
    note: "출처는 괄호 다항식을 포함한 여러 불변량이 가상 매듭으로 그대로 넓혀진다는 것을 카우프만의 결과로 소개한다. 이 항목의 (1)–(4)는 평면이라는 가정 없이 모든 다이어그램에서 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
카우프만 괄호 $\langle D \rangle_{\mathrm K} \in \mathbb{Z}[A^{\pm 1}]$은 [[kauffman-bracket|카우프만 괄호]]의 것이다. 다이어그램과 교차점의 부호 $\varepsilon_c$는 [[link-diagram|연환 다이어그램]], R1, R2, R3과 R3의 꼴은 [[reidemeister-moves|라이데마이스터 움직임]]의 것이다.

$D = (C, \varepsilon, \nu, k)$가 다이어그램이라 하자.

1. (첫 번째 움직임) $D$에서 교차점 $c$에 R1을 하여 $D'$을 얻으면
   $$
   \langle D \rangle_{\mathrm K} = -A^{3\varepsilon_c}\, \langle D' \rangle_{\mathrm K}
   $$
   이다.
2. (두 번째 움직임) $D$에서 R2로 $D'$을 얻으면 $\langle D \rangle_{\mathrm K} = \langle D' \rangle_{\mathrm K}$이다.
3. (세 번째 움직임) $D$에서 R3으로 $D'$을 얻으면, 꼴이 $16$가지 가운데 무엇이든 $\langle D \rangle_{\mathrm K} = \langle D' \rangle_{\mathrm K}$이다.
4. (R1을 쓰지 않는 동치) 다이어그램의 열 $D_0, \dots, D_n$에서 이웃한 두 다이어그램이 언제나 동형이거나 한쪽에서 R2나 R3 하나로 다른 쪽을 얻으면 $\langle D_0 \rangle_{\mathrm K} = \langle D_n \rangle_{\mathrm K}$이다.
:::

:::english
The bracket $\langle D \rangle_{\mathrm K} \in \mathbb{Z}[A^{\pm 1}]$ is the Kauffman bracket, and the moves R1, R2, R3 and the types of R3 are those of the entry on Reidemeister moves. Let $D = (C, \varepsilon, \nu, k)$ be a diagram.

1. (First move) If R1 at the crossing $c$ of $D$ gives $D'$, then $\langle D \rangle_{\mathrm K} = -A^{3\varepsilon_c} \langle D' \rangle_{\mathrm K}$.
2. (Second move) If R2 applied to $D$ gives $D'$, then $\langle D \rangle_{\mathrm K} = \langle D' \rangle_{\mathrm K}$.
3. (Third move) If R3 of any of the $16$ types applied to $D$ gives $D'$, then $\langle D \rangle_{\mathrm K} = \langle D' \rangle_{\mathrm K}$.
4. (Equivalence without R1) Let $D_0, \dots, D_n$ be diagrams such that any two consecutive ones are isomorphic or one is obtained from the other by a single R2 or R3. Then $\langle D_0 \rangle_{\mathrm K} = \langle D_n \rangle_{\mathrm K}$.
:::

## 직관

가계부를 두 사람이 다른 순서로 적었다고 합시다. 한 줄씩 견주면 맞는 줄이 거의 없어도, 서로 지워지는 수입과 지출을 먼저 지우고 나면 남은 줄이 같을 수 있습니다. 괄호의 불변성도 이렇게 확인합니다. 움직임이 일어나는 곳의 교차점 두세 개만 풀어 보면 항이 넷이나 여덟 나오고, 그 가운데 같은 이음을 주는 항끼리 모으면 지워집니다.

두 번째 움직임의 네 항 가운데 하나는 두 가닥이 그냥 지나가는 것과 같은 이음을 주고, 나머지 셋은 모두 다른 한 이음을 줍니다. 셋의 계수의 합은 $A^2 + A^{-2} + \delta$입니다. 이 합이 $0$이 되려면 $\delta = -A^2 - A^{-2}$여야 합니다. 앞 항목에서 까닭 없이 정한 것처럼 보였던 값이 여기서 정해집니다.

첫 번째 움직임에서는 지워 줄 짝이 없습니다. 작은 고리를 푸는 두 방법 가운데 하나는 원을 하나 떼어 내고 다른 하나는 고리를 펴기만 하므로, $A\delta + A^{-1} = -A^3$이라는 인자가 남습니다. 이 인자는 교차점의 부호만 알면 정해지므로 다음 항목에서 꼬임수로 갚을 수 있습니다.

## 증명

:::idea
움직임이 일어나는 교차점에서의 값만 바꾸고 나머지 교차점에서의 값을 고정한 상태들을 한 묶음으로 본다. 변의 이음으로 원의 개수를 세는 방법(풀기 항목의 4)을 쓰면, 움직임 안쪽에만 있는 변을 하나씩 지워 각 상태를 바깥 변들의 이음으로 바꿀 수 있다. 묶음마다 합이 같으면 괄호가 같다.
:::

:::hint
(3)은 꼴이 $(1, 1, 1; 1, 1, 1)$인 경우만 계산하면 됩니다. 나머지는 [[reducing-the-third-move|세 번째 움직임은 하나로 충분하다]]와 (2)에서 나옵니다.
:::

:::hint
(3)의 표에서 $P_2$를 주는 네 상태의 계수를 더해 보세요. $2A + A^{-1}\delta + A^{-3}$입니다.
:::

:::proof
[[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]]를 이 증명에서 "풀기 항목"이라 부른다. $\operatorname{nc}$, 넓은 상태, $\operatorname{e}(q) = \nu^{-1}(q)$는 그 항목의 것이다. $T \subseteq C$이고 $r$이 $C - T$에서 $\{1, -1\}$로의 함수일 때, $T$에서의 값을 정해 $r$을 $C$로 넓힌 상태들의 항을 모은다. 상태의 집합은 $r$에 따라 이런 묶음으로 나뉘므로, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 8에 의해 괄호는 묶음의 합을 $r$에 대하여 더한 것이다. 또 풀기 항목의 5의 (iii)에 의해, $D' = D - T$이면 $|rD'|$은 $T$에서 값이 $0$인 $D$의 넓은 상태의 원의 개수이다.

풀기 항목의 4로 $E_D$에서 류를 셀 때, $C - T$의 교차점에서 온 쌍은 묶음 안에서 늘 같다. 이 쌍의 집합을 $L_r$로 쓴다. 변 $q$는 통과 $q$에서 나와 $\nu(q)$로 들어가므로, $q$와 $\nu(q)$가 둘 다 $T$의 교차점의 통과이면 변 $q$는 $L_r$의 쌍에 나오지 않는다. 이런 변을 **안쪽 변**이라 하자. 안쪽 변은 풀기 항목의 1의 (iv)로 지울 수 있다. 곧 다른 변 $z$와 쌍을 이루는 안쪽 변은 $z$로 바꾸며 지우고, 자기 자신과만 쌍을 이루거나 쌍에 나오지 않는 안쪽 변은 류를 하나 줄이며 지운다. 뒤의 경우에 "원이 하나 떨어진다"고 말하자.

**(1)** $T = \{c\}$, $\varepsilon = \varepsilon_c$, $D' = D - \{c\}$이다. $\nu(c_o) = c_u$이면 $\ell = c_o$, $x = \operatorname{e}(c_o)$, $y = c_u$로 둔다. $\operatorname{e}(c_u) = \ell$이다. $\ell$은 안쪽 변이고, $\nu(\ell) = c_u \ne c_o$이므로 $x \ne \ell$이다. $c$에서 온 쌍은 다음과 같다.

- 값이 $0$: $(x, \ell)$, $(\ell, y)$. $\ell$을 지우면 $(x, y)$.
- 값이 $\varepsilon$: $(x, y)$, $(\ell, \ell)$. $\ell$을 지우면 $(x, y)$이고 원이 하나 떨어진다.
- 값이 $-\varepsilon$: $(x, \ell)$, $(\ell, y)$. $\ell$을 지우면 $(x, y)$.

$\nu(c_u) = c_o$이면 $\ell = c_u$, $x = \operatorname{e}(c_u)$, $y = c_o$로 두면 $\operatorname{e}(c_o) = \ell$이고, 세 값에서 온 쌍은 두 원소의 차례를 빼고 위와 같다. 따라서 $n = |rD'|$이면 값이 $\varepsilon$, $-\varepsilon$인 상태의 원의 개수는 $n + 1$, $n$이고 묶음의 합은
$$
\begin{aligned}
&A^{e(r)} \bigl( A^{\varepsilon}\delta^{n} + A^{-\varepsilon}\delta^{n - 1} \bigr) \\
&\quad = A^{e(r)} \delta^{n - 1} \bigl( A^{\varepsilon}\delta + A^{-\varepsilon} \bigr) \\
&\quad = -A^{3\varepsilon} \cdot A^{e(r)} \delta^{n - 1}
\end{aligned}
$$
이다. 마지막 등호는 $A^{\varepsilon}(-A^{2} - A^{-2}) = -A^{3\varepsilon} - A^{-\varepsilon}$에서 나온다($\varepsilon$이 $1$이든 $-1$이든 성립한다). $r$에 대하여 더한다.

**(2)** $T = \{a, b\}$, $D' = D - \{a, b\}$이고 $\varepsilon_a = \varepsilon$, $\varepsilon_b = -\varepsilon$이라 하자. $\nu(a_o) = b_o$이므로 $m = a_o$는 안쪽 변이고 $\operatorname{e}(b_o) = m$이다. $x = \operatorname{e}(a_o)$, $y = b_o$로 둔다. $\nu(a_u) = b_u$이면 $l = a_u$, $z = \operatorname{e}(a_u)$, $w = b_u$이고 $\operatorname{e}(b_u) = l$이다. $\nu(b_u) = a_u$이면 $l = b_u$, $z = \operatorname{e}(b_u)$, $w = a_u$이고 $\operatorname{e}(a_u) = l$이다. 두 경우 모두 $l$은 안쪽 변이다. $m$과 $l$이 들어가는 통과는 $x$와 $z$가 들어가는 통과와 다르고, $m$과 $l$이 나오는 통과는 $y$와 $w$가 나오는 통과와 다르므로 $x$, $y$, $z$, $w$는 $m$, $l$과 다르다($x$, $y$, $z$, $w$끼리는 같을 수 있다). 안쪽 변을 지우고 남는 쌍을 적으면 다음과 같다. 첫 열은 $a$에서의 값과 $b$에서의 값이고, "맞음"은 그 교차점의 부호와 같은 값, "반대"는 부호와 반대인 값이다.

| $a$, $b$ | 지수 | $\nu(a_u) = b_u$ | $\nu(b_u) = a_u$ |
|---|---|---|---|
| 맞음, 맞음 | $0$ | $(x, y), (z, w)$ | $(x, w), (z, y)$, 원 하나 |
| 맞음, 반대 | $2\varepsilon$ | $(x, z), (y, w)$ | $(x, w), (z, y)$ |
| 반대, 맞음 | $-2\varepsilon$ | $(x, z), (y, w)$ | $(x, w), (z, y)$ |
| 반대, 반대 | $0$ | $(x, z), (y, w)$, 원 하나 | $(x, y), (z, w)$ |

표를 확인하자. $\nu(a_u) = b_u$일 때 $a$에서 온 쌍은 맞음이면 $(x, l), (z, m)$, 반대이면 $(x, z), (m, l)$이고, $b$에서 온 쌍은 맞음이면 $(m, w), (l, y)$, 반대이면 $(m, l), (y, w)$이다. $\nu(b_u) = a_u$일 때 $a$에서 온 쌍은 맞음이면 $(x, w), (l, m)$, 반대이면 $(x, l), (m, w)$이고, $b$에서 온 쌍은 맞음이면 $(m, l), (z, y)$, 반대이면 $(m, z), (y, l)$이다. 한 줄마다 네 쌍을 모아 $m$, $l$을 지우면 표가 나온다. 네 쌍에서 $m$과 $l$이 서로와만 쌍을 이루는 줄에서 원이 하나 떨어진다.

$a$, $b$에서 값이 둘 다 $0$이면 쌍은 $(x, m), (m, y), (z, l), (l, w)$이고 $m$, $l$을 지우면 $(x, y), (z, w)$이다. 따라서 어느 경우에나 지수가 $0$인 두 줄 가운데 한 줄은 원의 개수가 $|rD'|$이고, 나머지 세 줄은 같은 이음을 준다. 그 이음의 원의 개수를 떨어진 원을 빼고 $n$이라 하면 묶음의 합은
$$
\begin{aligned}
&A^{e(r)} \delta^{|rD'| - 1} \\
&\ + A^{e(r)} \delta^{n - 1} \bigl( A^{2\varepsilon} + A^{-2\varepsilon} + \delta \bigr)
\end{aligned}
$$
이고 뒤의 괄호는 $0$이다. $n \ge 1$이다. 둘째 줄이 그 이음을 주는 상태의 원의 개수이기 때문이다. $r$에 대하여 더한다.

**(3)** 먼저 꼴이 $(1, 1, 1; 1, 1, 1)$이라 하자. 곧 세 부호가 모두 $1$이고 $\nu(1_o) = 2_o$, $\nu(1_u) = 3_o$, $\nu(2_u) = 3_u$이며, $f = (1_o\ 2_o)(1_u\ 3_o)(2_u\ 3_u)$에 대하여 $D' = (C, \varepsilon, f\nu f, k)$이다. $T = \{c_1, c_2, c_3\}$로 둔다. $D$의 안쪽 변은 $p = 1_o$, $q = 1_u$, $t = 2_u$이다. 들어오는 바깥 변을 $x_1 = \operatorname{e}(1_o)$, $x_2 = \operatorname{e}(1_u)$, $x_3 = \operatorname{e}(2_u)$, 나가는 바깥 변을 $y_1 = 2_o$, $y_2 = 3_o$, $y_3 = 3_u$로 쓴다. $\nu(p)$, $\nu(q)$, $\nu(t)$는 $1_o$, $1_u$, $2_u$가 아니므로 바깥 변은 $p$, $q$, $t$와 다르다.

$D'$의 변의 집합은 $D$의 것과 같은 $E_D$이다. $D'$에서 통과 $u$로 들어오는 변은 $f\nu^{-1}f(u)$이고 나가는 변은 $u$이다. 전단사 $f$로 변의 이름을 바꾸어 세어도 류의 개수는 같으므로(풀기 항목의 1의 (ii). $f$는 교차점 없는 원은 그대로 둔다), $D'$에서는 $u$로 들어오는 변을 $\operatorname{e}(f(u))$로, 나가는 변을 $f(u)$로 적어도 된다. $C - T$의 통과에서는 $f(u) = u$이므로 $L_r$은 $D$와 $D'$에서 같다. 세 교차점의 네 변은 다음과 같다.

| 통과 | $D$: 들어옴, 나감 | $D'$: 들어옴, 나감 |
|---|---|---|
| $1_o$ | $x_1$, $p$ | $p$, $y_1$ |
| $1_u$ | $x_2$, $q$ | $q$, $y_2$ |
| $2_o$ | $p$, $y_1$ | $x_1$, $p$ |
| $2_u$ | $x_3$, $t$ | $t$, $y_3$ |
| $3_o$ | $q$, $y_2$ | $x_2$, $q$ |
| $3_u$ | $t$, $y_3$ | $x_3$, $t$ |

값이 $1$이면 방향대로 풀어 한 통과로 들어오는 변과 다른 통과에서 나가는 변을 잇고, $-1$이면 들어오는 변끼리, 나가는 변끼리 잇는다. 안쪽 변 $p$, $q$, $t$를 지우면 바깥 변의 다음 다섯 이음 가운데 하나가 남는다.
$$
\begin{aligned}
P_1 &: (x_1, y_3), (x_2, y_2), (x_3, y_1) \\
P_2 &: (x_1, x_2), (x_3, y_1), (y_2, y_3) \\
P_3 &: (x_1, y_3), (x_2, x_3), (y_1, y_2) \\
P_4 &: (x_1, y_1), (x_2, x_3), (y_2, y_3) \\
P_5 &: (x_1, x_2), (x_3, y_3), (y_1, y_2)
\end{aligned}
$$
여덟 상태에서 남는 이음은 다음과 같다. "+원"은 원이 하나 떨어진다는 뜻이다.

| $c_1, c_2, c_3$의 값 | 지수 | $D$ | $D'$ |
|---|---|---|---|
| $1, 1, 1$ | $3$ | $P_1$ | $P_1$ |
| $1, 1, -1$ | $1$ | $P_2$ | $P_3$ |
| $1, -1, 1$ | $1$ | $P_3$ | $P_2$ |
| $-1, 1, 1$ | $1$ | $P_2$ | $P_3$ |
| $1, -1, -1$ | $-1$ | $P_4$ | $P_4$ |
| $-1, 1, -1$ | $-1$ | $P_2$ +원 | $P_3$ +원 |
| $-1, -1, 1$ | $-1$ | $P_5$ | $P_5$ |
| $-1, -1, -1$ | $-3$ | $P_2$ | $P_3$ |

두 줄만 자세히 적는다. $D$의 $1, 1, -1$에서 쌍은 $c_1$에서 $(x_1, q), (x_2, p)$, $c_2$에서 $(p, t), (x_3, y_1)$, $c_3$에서 $(q, t), (y_2, y_3)$이다. $p$를 $x_2$로, $q$를 $x_1$로 바꾸면 $(x_2, t), (x_1, t)$가 되고 $t$를 $x_2$로 바꾸면 $(x_1, x_2)$가 남아 $P_2$이다. $D$의 $-1, 1, -1$에서 쌍은 $(x_1, x_2), (p, q)$, $(p, t), (x_3, y_1)$, $(q, t), (y_2, y_3)$이다. $p$, $q$, $t$는 서로와만 쌍을 이루므로 원이 하나 떨어지고 $P_2$가 남는다. 나머지 줄도 표에서 네 변을 읽어 같은 방법으로 확인한다.

$L_r$에 $P_i$의 쌍을 더해 $E_D - \{p, q, t\}$에서 센 류의 개수를 $n_i$라 하자. $D$에서 $P_2$를 주는 네 상태의 항의 합은 $A^{e(r)}\delta^{n_2 - 1}$에
$$
\begin{aligned}
&2A + A^{-1}\delta + A^{-3} \\
&\quad = 2A - A - A^{-3} + A^{-3} = A
\end{aligned}
$$
를 곱한 것이다. 따라서 $D$의 묶음의 합은 $A^{e(r)}$에
$$
\begin{aligned}
&A^{3}\delta^{n_1 - 1} + A\delta^{n_2 - 1} + A\delta^{n_3 - 1} \\
&\ + A^{-1}\delta^{n_4 - 1} + A^{-1}\delta^{n_5 - 1}
\end{aligned}
$$
을 곱한 것이다. $D'$에서는 $P_2$와 $P_3$의 구실만 바뀌므로 묶음의 합이 같은 식이다. $r$에 대하여 더하면 $\langle D \rangle_{\mathrm K} = \langle D' \rangle_{\mathrm K}$이다.

꼴이 $(-1, -1, -1; 1, 1, 1)$인 R3으로 $D'$을 얻으면 [[reidemeister-moves|라이데마이스터 움직임]]의 2에 의해 $D'$에서 꼴이 $(1, 1, 1; 1, 1, 1)$인 R3으로 $D$를 얻으므로 괄호가 같다. 아무 꼴의 R3으로 $D'$을 얻으면, 세 번째 움직임은 하나로 충분하다의 1에 의해 $D$에서 $D'$까지 이웃한 둘이 동형이거나 한쪽에서 R2나 R3⁺로 다른 쪽을 얻는 열이 있다. 동형에서는 [[kauffman-bracket|카우프만 괄호]]의 6에 의해, R2에서는 (2)에 의해, R3⁺에서는 방금 보인 것에 의해 괄호가 같으므로 [[mathematical-induction|귀납법]]에 의해 처음과 끝의 괄호가 같다.

**(4)** 카우프만 괄호의 6과 (2), (3)을 이웃한 둘마다 쓰고 $n$에 대한 귀납법을 쓴다.
:::

## 예시와 반례

:::example[고리 하나의 인자]
O1+ U1+과 O1− U1−에서 R1을 하면 둘 다 $\bigcirc$가 됩니다. (1)에 의해 괄호는 $-A^3$과 $-A^{-3}$입니다. [[link-diagram-examples|오른손 세잎매듭]]의 괄호 $-A^5 - A^{-3} + A^{-7}$에 고리 O4− U4−를 하나 붙이면 괄호는 $-A^{-3}$배인 $A^2 + A^{-6} - A^{-10}$이 됩니다.
:::

:::example[부호가 다른 고리 둘]
매듭 다이어그램에 부호가 $1$인 고리와 $-1$인 고리를 하나씩 붙이면 인자는 $(-A^3)(-A^{-3}) = 1$이므로 괄호가 변하지 않습니다. 괄호가 R1에서 잃는 정보는 고리의 부호의 합뿐입니다.
:::

:::counterexample[괄호의 값만으로 하는 판정]
$\bigcirc$와 O1+ U1+은 [[equivalence-of-link-diagrams|동치]]인데 괄호는 $1$과 $-A^3$입니다. 그러므로 "괄호가 다르면 동치가 아니다"는 거짓입니다. (4)는 R1을 쓰지 않는 열에서만 괄호가 같다고 말합니다. 이 예에서 (4)를 거꾸로 쓰면, $\bigcirc$와 O1+ U1+을 잇는 열에는 언제나 R1이 들어 있다는 것을 알 수 있습니다.
:::

:::counterexample[부호가 같은 두 교차점]
R2에는 $\varepsilon_a = -\varepsilon_b$라는 조건이 있습니다. 성분이 둘인 다이어그램 (O1+ O2+)(U1+ U2+)는 $\nu(1_o) = 2_o$, $\nu(1_u) = 2_u$를 만족하지만 두 부호가 같습니다. 두 교차점을 지운 $\bigcirc\bigcirc$의 괄호는 $\delta = -A^2 - A^{-2}$입니다. 원래 다이어그램의 네 상태의 원의 개수는 지수 $2, 0, 0, -2$에서 $2, 1, 1, 2$이므로 괄호는 $-A^4 - A^{-4}$입니다. 두 괄호는 다릅니다.
:::

## 확인 질문

:::check[다른 상수를 넣으면]
$\delta$ 대신 $d = -A^2 - A^{-2} + 1$을 넣어 괄호를 정하면 (2)의 증명에서 어디가 깨지나요?

**답.** 같은 이음을 주는 세 항의 계수의 합이 $A^{2\varepsilon} + A^{-2\varepsilon} + d = 1$이 되어 지워지지 않습니다. 예컨대 (O1+ O2−)(U1+ U2−)에서 R2를 하면 $\bigcirc\bigcirc$이고 값은 $d$이지만, 네 상태로 계산한 값은 $d$에 세 항의 합 $1$을 더한 $d + 1$입니다.
:::

:::check[괄호가 같으면 R1 없이 이어지나]
두 다이어그램의 괄호가 다르면 R1을 쓰지 않는 열로 이을 수 없습니다. 매듭 다이어그램 $D$에 부호가 $1$인 고리를 하나 붙인 것과 $D$는 R1 없이 이을 수 있나요?

**답.** 없습니다. 고리를 붙인 것의 괄호는 $-A^3 \langle D \rangle_{\mathrm K}$입니다. 괄호는 $0$이 아니고(카우프만 괄호의 5) 최고차수가 $3$만큼 다르므로 두 괄호는 다릅니다.
:::
