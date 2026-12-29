---
title: 슈라이어 세분 정리
title_en: Schreier Refinement Theorem
aliases: [슈라이어의 세분 정리, 슈라이어–자센하우스 정리, Schreier's theorem, Schreier refinement theorem, Schreier–Zassenhaus theorem]
kind: theorem
field: group-theory
msc: ["20E15"]
level: undergrad
summary: "한 군의 두 부분정규열은 언제나 서로 동치인 세분을 갖는다. 한 열의 층마다 다른 열의 항을 비추어 끼워 넣은 세분을 식으로 정하고, 인자의 짝은 자센하우스 보조정리로 맞춘다. 군이 유한할 필요는 없다."
requires: [group, subgroup, normal-subgroup, quotient-group, product-of-subsets-of-a-group, solvable-group, equivalent-subnormal-series, zassenhaus-lemma, division-theorem, injective-surjective-bijective, group-isomorphism, number-groups, subgroup-examples, subgroups-of-finite-cyclic-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.4 Exercises, 연습문제 23 (p.167)"
    checked: original
    note: "출처 연습문제 23 은 연습문제 22(자센하우스 보조정리)를 써서 한 군의 두 부분정규열(또는 정규열)이 동형인 세분을 갖는다는 것을 보이게 한다. 이 항목 (2)와 같은 진술이고, 출처의 '동형인 열'이 이 항목의 동치인 열이다. 증명은 출처에 적혀 있지 않다."
  - ref: kit-abstract-algebra
    loc: "Composition Series, Theorem [Schreier Refinement Theorem], book/part1/composition-series.tex:287–289 (진술), 293–357 (증명)"
    checked: original
    note: "출처는 유한군에만 진술한다('for any finite group'). 끼워 넣는 항 H_q(H_{q+1} ∩ K_r) 와 첨자의 짝은 이 항목의 (1)과 같다. 둘째 열의 항은 출처에 'H_q(H_{q+1} ∩ K_r)' 로 적혀 있으나, 이어지는 계산은 K 와 H 의 자리를 바꾼 항을 쓴다. 이 항목의 (1)은 뒤의 것이다. 길이가 0 인 열은 출처가 따로 말하지 않고, 이 항목은 증명에서 나누어 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 부분정규열과 그 길이는 [[solvable-group|가해군]]의 것이고, 세분과 동치는 [[equivalent-subnormal-series|부분정규열의 세분과 동치]]의 것이다. 부분집합의 곱 $XY$는 [[product-of-subsets-of-a-group|부분집합의 곱]]의 것이다. $H_0, \dots, H_m$과 $K_0, \dots, K_n$이 $G$의 부분정규열이라 하자.

1. (끼워 넣은 열) $m \ge 1$이고 $n \ge 1$이면, $\{0, 1, \dots, mn\}$을 정의역으로 하는 두 열 $P$, $Q$로서 다음을 만족하는 것이 각각 정확히 하나 있다. $0 \le q \le m - 1$이고 $0 \le r \le n$인 모든 정수 $q$, $r$에서
   $$P_{nq + r} = H_q(H_{q+1} \cap K_r)$$
   이고, $0 \le r \le n - 1$이고 $0 \le q \le m$인 모든 정수 $q$, $r$에서
   $$Q_{mr + q} = K_r(K_{r+1} \cap H_q)$$
   이다. $P$와 $Q$는 $G$의 길이 $mn$인 부분정규열이고, $P$는 $H$의 세분, $Q$는 $K$의 세분이며, $0 \le q \le m - 1$이고 $0 \le r \le n - 1$이면
   $$
   \begin{aligned}
   &P_{nq + r + 1}/P_{nq + r} \\
   &\quad \cong Q_{mr + q + 1}/Q_{mr + q}
   \end{aligned}
   $$
   이다.
2. (슈라이어 세분 정리) $H$의 세분 $P$와 $K$의 세분 $Q$로서 서로 동치인 것이 있다. $m$이나 $n$이 $0$이어도 된다.
:::

:::english
Let $G$ be a group with identity $e$. Subnormal series and their length are as in the entry on solvable groups; refinement and equivalence are as in the entry on refinement and equivalence of subnormal series. The product $XY$ of subsets is as in the corresponding entry. Let $H_0, \dots, H_m$ and $K_0, \dots, K_n$ be subnormal series of $G$.

1. (Inserted series) If $m \ge 1$ and $n \ge 1$, there are unique sequences $P$ and $Q$ with domain $\{0, 1, \dots, mn\}$ such that $P_{nq + r} = H_q(H_{q+1} \cap K_r)$ for all integers $q$, $r$ with $0 \le q \le m - 1$ and $0 \le r \le n$, and $Q_{mr + q} = K_r(K_{r+1} \cap H_q)$ for all integers $q$, $r$ with $0 \le r \le n - 1$ and $0 \le q \le m$. $P$ and $Q$ are subnormal series of $G$ of length $mn$, $P$ is a refinement of $H$, $Q$ is a refinement of $K$, and if $0 \le q \le m - 1$ and $0 \le r \le n - 1$ then $P_{nq + r + 1}/P_{nq + r} \cong Q_{mr + q + 1}/Q_{mr + q}$.
2. (Schreier refinement theorem) There are a refinement $P$ of $H$ and a refinement $Q$ of $K$ that are equivalent to each other. Here $m$ or $n$ may be $0$.
:::

## 직관

$H$의 층 $H_{q+1}/H_q$ 하나를 잡고, 다른 열 $K$의 항 $K_0, K_1, \dots, K_n$을 그 층에 차례로 비춥니다. $K_r$가 커질수록 $H_q(H_{q+1} \cap K_r)$는 $H_q$에서 $H_{q+1}$까지 자랍니다. 이렇게 하면 $H$의 층 하나가 $K$의 층의 개수만큼으로 잘게 나뉩니다. $K$의 층도 $H$로 똑같이 자릅니다.

가로가 $m$칸, 세로가 $n$칸인 표를 떠올리면 짝이 보입니다. $P$는 표의 칸을 한 방향으로, $Q$는 다른 방향으로 읽습니다. $H$의 $q$번째 층을 $K$의 $r$번째 층으로 자른 조각과, $K$의 $r$번째 층을 $H$의 $q$번째 층으로 자른 조각이 같은 칸에 놓이고, [[zassenhaus-lemma|자센하우스 보조정리]]가 바로 이 두 조각이 동형이라고 말합니다.

두 세분은 동치일 뿐 같은 열이 아닙니다. 두 열에 공통인 세분이 있다는 말도 아닙니다. 또 끼워 넣은 열에는 이웃한 항이 같은 자리가 생길 수 있습니다. 세분의 정의에서 되풀이를 허락해 둔 덕분에 그런 자리를 따로 다루지 않아도 됩니다.

## 증명

:::idea
(1)에서는 이음매, 곧 $r = n$인 자리와 다음 $q$의 $r = 0$인 자리에서 두 식이 같은 부분군을 주는지 확인한 뒤, 자센하우스 보조정리를 $A' = H_q$, $A = H_{q+1}$, $B' = K_r$, $B = K_{r+1}$에 쓴다. (2)는 칸의 두 번호를 맞바꾸는 전단사이다.
:::

:::hint
$H_q(H_{q+1} \cap K_n)$과 $H_{q+1}(H_{q+2} \cap K_0)$은 각각 어떤 부분군입니까? $K_n = G$, $K_0 = \{e\}$를 쓰십시오.
:::

:::hint
$1 \le t \le mn$인 정수 $t$는 $0 \le q \le m - 1$, $0 \le r \le n - 1$인 정수로 $t = nq + r + 1$이라 쓰는 방법이 하나뿐입니다. $t$를 $mr + q + 1$로 보내십시오.
:::

:::proof
**(1)** $0 \le t \le mn$인 정수 $t$를 잡는다. [[division-theorem|나눗셈 정리]]에 의해 $t = nq + r$, $0 \le r \le n - 1$인 정수 $q$, $r$이 하나뿐이고, $0 \le t \le mn$이므로 $0 \le q \le m$이며, $q = m$이면 $r = 0$이다. $t$를 $0 \le q \le m - 1$, $0 \le r \le n$인 정수로 $nq + r$ 꼴로 쓰는 방법은, $t$가 $n$의 배수가 아니면 하나뿐이고, $t = ns$이면 $(q, r) = (s, 0)$($s \le m - 1$일 때)과 $(q, r) = (s - 1, n)$($s \ge 1$일 때)뿐이다. $r = 0$일 때와 $r = n$일 때의 값은
$$
\begin{aligned}
H_q(H_{q+1} \cap K_0) &= H_q\{e\} = H_q, \\
H_q(H_{q+1} \cap K_n) &= H_q H_{q+1} \\
&= H_{q+1}
\end{aligned}
$$
이다. 뒤의 등식은 $H_q H_{q+1} \subseteq H_{q+1}H_{q+1} = H_{q+1}$과 $e \in H_q$에서 나온다. 따라서 $t = ns$를 쓰는 두 방법은 모두 $H_s$를 준다. 그러므로 $P$는 정확히 하나로 정해지고, $0 \le s \le m$인 모든 $s$에서 $P_{ns} = H_s$이다. 특히 $P_0 = \{e\}$, $P_{mn} = G$이다.

$1 \le t \le mn$이라 하자. 나눗셈 정리를 $t - 1$에 쓰면 $t = nq + r + 1$, $0 \le r \le n - 1$인 정수 $q$, $r$이 정확히 하나 있고, $0 \le t - 1 \le mn - 1$이므로 $0 \le q \le m - 1$이다. $H_q$는 군 $H_{q+1}$의 정규부분군이고 $K_r$는 군 $K_{r+1}$의 정규부분군이므로, 자센하우스 보조정리의 (2)를 $A = H_{q+1}$, $A' = H_q$, $B = K_{r+1}$, $B' = K_r$에 쓸 수 있다. 그 (ii)에 의해
$$
\begin{aligned}
P_{t} &= H_q(H_{q+1} \cap K_{r+1}), \\
P_{t-1} &= H_q(H_{q+1} \cap K_r)
\end{aligned}
$$
는 $G$의 부분군이고 $P_{t-1}$은 군 $P_t$의 정규부분군이다. 따라서 $P$는 $G$의 부분정규열이고, 모든 $H_s$가 $P_{ns}$로 나오므로 $H$의 세분이다.

$H$와 $K$, $m$과 $n$의 역할을 바꾸면 $Q$에 대한 주장이 나온다. 자센하우스 보조정리의 (iii)과 (iv)에서 $B'(A \cap B) = K_r(K_{r+1} \cap H_{q+1}) = Q_{mr+q+1}$이고 $B'(A' \cap B) = K_r(K_{r+1} \cap H_q) = Q_{mr+q}$이므로, 같은 $q$, $r$에 대하여 (iv)가 진술의 동형을 준다.

**(2)** $m \ge 1$, $n \ge 1$인 경우. (1)의 $P$, $Q$를 잡는다. $\{1, \dots, mn\}$의 원소는 $nq + r + 1$($0 \le q \le m - 1$, $0 \le r \le n - 1$) 꼴로 정확히 한 가지로 쓰이고, 마찬가지로 $mr + q + 1$ 꼴로도 정확히 한 가지로 쓰인다. 따라서 $\beta(nq + r + 1) = mr + q + 1$로 정한 함수 $\beta : \{1, \dots, mn\} \to \{1, \dots, mn\}$은 전단사이다. (1)의 동형에 의해 $\beta$는 $P$와 $Q$의 동치를 준다.

$m = 0$이거나 $n = 0$인 경우. 가해군의 (2)에 의해 $G = \{e\}$이고, $H$와 $K$의 모든 항이 $\{e\}$이다. 따라서 $H$는 $K$의 세분이고 $H$의 세분이기도 하다. $P = Q = H$로 두면 $P$는 $H$의 세분, $Q$는 $K$의 세분이고 둘은 동치이다.
:::

## 예시와 반례

:::example[정수의 덧셈군의 두 열]
$(\mathbb{Z}, +)$에서 $H : \{0\}, 4\mathbb{Z}, \mathbb{Z}$와 $K : \{0\}, 6\mathbb{Z}, \mathbb{Z}$를 봅니다. $m = n = 2$입니다. (1)의 식을 계산하면
$$
\begin{aligned}
P &: \{0\},\ 12\mathbb{Z},\ 4\mathbb{Z},\ 2\mathbb{Z},\ \mathbb{Z}, \\
Q &: \{0\},\ 12\mathbb{Z},\ 6\mathbb{Z},\ 2\mathbb{Z},\ \mathbb{Z}
\end{aligned}
$$
입니다. $P_1 = \{0\} + (4\mathbb{Z} \cap 6\mathbb{Z}) = 12\mathbb{Z}$이고 $P_3 = 4\mathbb{Z} + (\mathbb{Z} \cap 6\mathbb{Z}) = 2\mathbb{Z}$입니다. $P$의 인자는 차례로 무한 순환군, 원소가 $3$개, $2$개, $2$개인 군이고, $Q$의 인자는 무한 순환군, 원소가 $2$개, $3$개, $2$개인 군입니다. (2)의 $\beta$는 $1, 2, 3, 4$를 $1, 3, 2, 4$로 보내 원소가 $3$개인 인자끼리 짝짓습니다. 이 군은 무한군이지만 정리는 그대로 성립합니다.
:::

:::example[되풀이가 생기는 세분]
$(\mathbb{Z}_{12}, +)$에서 원소가 $d$개인 하나뿐인 부분군을 $E_d$로 쓰겠습니다([[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (2)). $H : E_1, E_3, E_{12}$와 $K : E_1, E_2, E_{12}$에 (1)을 쓰면 $E_3 \cap E_2 = E_1$, $E_3 + E_2 = E_6$이므로
$$
\begin{aligned}
P &: E_1,\ E_1,\ E_3,\ E_6,\ E_{12}, \\
Q &: E_1,\ E_1,\ E_2,\ E_6,\ E_{12}
\end{aligned}
$$
입니다. 두 열 모두 첫 인자의 원소가 하나뿐입니다. 되풀이를 빼면 길이가 $3$인 두 열이 남고, [[equivalent-subnormal-series|부분정규열의 세분과 동치]]의 (6)에 의해 이 둘도 동치입니다.
:::

:::counterexample[공통인 세분이 없는 두 열]
위 예시의 $H : E_1, E_3, E_{12}$와 $K : E_1, E_2, E_{12}$에 공통인 세분, 곧 $H$의 세분이면서 $K$의 세분인 부분정규열은 없습니다. 그런 열이 있으면 $E_2$와 $E_3$이 한 열의 항이므로 하나가 다른 하나를 포함해야 합니다. 그런데 $2$와 $3$은 서로를 나누지 않으므로 유한 순환군의 부분군의 (3)에 의해 어느 쪽도 다른 쪽을 포함하지 않습니다. 정리가 주는 것은 하나의 세분이 아니라 동치인 두 세분입니다.
:::

## 확인 질문

:::check[$K$가 $K_0 = \{e\}$, $K_1 = G$인 길이 $1$인 열이면 (1)의 $P$와 $Q$는 무엇인가?]
$n = 1$이므로 $P_q = H_q$, 곧 $P = H$입니다. $Q_q = K_0(K_1 \cap H_q) = H_q$이므로 $Q = H$이기도 합니다. $H$는 언제나 이 $K$의 세분이므로 자연스러운 결과입니다.
:::

:::check[$H = K$이고 되풀이가 없으면 (1)의 $P$에서 되풀이를 뺀 열은 무엇인가?]
$H$ 자신입니다. $r \le q$이면 $H_{q+1} \cap H_r = H_r \subseteq H_q$이므로 $H_q(H_{q+1} \cap H_r) = H_q$이고, $r \ge q + 1$이면 $H_{q+1} \cap H_r = H_{q+1}$이므로 $H_{q+1}$입니다. 따라서 $P$의 항의 집합은 $H$의 항의 집합과 같습니다.
:::
