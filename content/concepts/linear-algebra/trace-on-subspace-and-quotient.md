---
title: 부분공간과 몫공간의 대각합
title_en: Trace on a Subspace and a Quotient
aliases: [대각합의 가법성, 몫공간의 대각합, additivity of trace, trace on a quotient space]
kind: lemma
proof: full
field: linear-algebra
msc: ["15A15", "15A04"]
level: undergrad
summary: 유한차원 벡터공간의 선형사상의 대각합은 불변 부분공간으로 제한한 것의 대각합과 몫공간에 유도한 것의 대각합의 합이다. 전사 선형사상을 거쳐 옮겨지는 두 선형사상에 대한 같은 등식도 보인다. 불변인 여공간이 없어도 성립한다.
requires: [field, vector-space-over-a-field, dimension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, matrix-in-bases-over-a-field, trace-over-a-field, trace-of-linear-map-over-a-field, invariant-subspace-over-a-field, finite-sums-in-a-ring, quotient-module, modules-vector-spaces-and-abelian-groups]
sources:
  - ref: abdullahi-kumam-staecker-digital-lefschetz
    loc: "2.4 Traces in Homology, Lemma 20, p.6"
    checked: original
    note: "(2)와 같은 꼴의 등식이다. 출처는 유한생성 아벨군 G 의 자기준동형 ψ 와 ψ(H) ⊆ H 인 부분군 H 에 대하여 tr(ψ) 가 몫에 유도한 것의 대각합과 tr(ψ|H) 의 합이라고 적고, 다른 문헌을 인용할 뿐 증명하지 않는다. 이 항목은 체 위의 유한차원 벡터공간에서 진술하고 기저로 증명한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "2.6절 Characters of representations, 첫 Exercise (p.27)"
    checked: original
    note: "출처는 유한차원 표현 V 와 부분표현 W 에 대하여 χ_V = χ_W + χ_{V/W} 를 연습문제로 낸다. 원소 하나의 작용으로 읽으면 (2)의 등식이고, 풀이는 적지 않는다."
status: reviewed
added: 2026-12-22
updated: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
---

:::statement
$F$는 [[field|체]]이고 $V$, $U$는 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이며 $V$는 [[dimension-over-a-field|유한차원]]이다. $L(V, V)$와 핵은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 대각합 $\operatorname{tr} T$는 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], $T$-불변 부분공간 $W$와 $T|_W$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]], $V/W$는 [[quotient-module|몫가군]]의 것이다($F$-가군과 $F$ 위의 벡터공간은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 같은 것이다). $T \in L(V, V)$라 하자.

1. (전사로 옮겨지는 사상) $S : V \to U$가 전사 선형사상이고 $T' \in L(U, U)$이며 $S \circ T = T' \circ S$이면, $\operatorname{Ker} S$는 $T$-불변이고 $U$는 유한차원이며
   $$
   \operatorname{tr} T = \operatorname{tr}(T|_{\operatorname{Ker} S}) + \operatorname{tr} T'
   $$
   이다.
2. (몫공간) $W$가 $V$의 $T$-불변 부분공간이면, 모든 $v \in V$에서 $\bar{T}(v + W) = Tv + W$인 함수 $\bar{T} : V/W \to V/W$가 정확히 하나 있고, $\bar{T}$는 선형사상이다. $V/W$는 유한차원이고
   $$
   \operatorname{tr} T = \operatorname{tr}(T|_W) + \operatorname{tr} \bar{T}
   $$
   이다.

$\bar{T}$를 $T$가 $V/W$에 **유도하는 사상**이라 한다.
:::

:::english
Let $F$ be a field, $V$ a finite-dimensional vector space over $F$, $U$ a vector space over $F$, and $T \in L(V, V)$. (1) If $S : V \to U$ is a surjective linear map and $T' \in L(U, U)$ satisfies $S \circ T = T' \circ S$, then $\operatorname{Ker} S$ is $T$-invariant, $U$ is finite-dimensional, and $\operatorname{tr} T = \operatorname{tr}(T|_{\operatorname{Ker} S}) + \operatorname{tr} T'$. (2) If $W$ is a $T$-invariant subspace of $V$, there is exactly one map $\bar{T} : V/W \to V/W$ with $\bar{T}(v + W) = Tv + W$ for all $v \in V$; it is linear, $V/W$ is finite-dimensional, and $\operatorname{tr} T = \operatorname{tr}(T|_W) + \operatorname{tr} \bar{T}$.
:::

## 직관

$W$의 기저를 앞에 놓고 $V$의 기저로 늘리면, $T$의 행렬은 왼쪽 아래가 $0$입니다. $W$의 벡터가 $W$ 밖으로 나가지 않기 때문입니다. 왼쪽 위의 조각은 $T|_W$의 행렬이고, 오른쪽 아래의 조각은 $W$를 $0$으로 보았을 때 남는 사상, 곧 $\bar{T}$의 행렬입니다. 대각합은 대각성분만 더하므로 오른쪽 위에 무엇이 있든 두 조각의 대각합을 더한 것과 같습니다.

[[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]에는 $V$가 두 불변 부분공간으로 나뉠 때의 등식이 있습니다. 여기서는 $W$와 함께 $V$를 이루는 불변 부분공간이 없어도 되고, 그 자리를 몫공간이 대신합니다.

## 증명

:::idea
(1)을 핵의 기저를 앞에 놓은 기저로 보인다. 남은 기저 벡터의 $S$에 의한 상이 $U$의 기저이고, 그 기저에 관한 $T'$의 행렬이 $T$의 행렬의 오른쪽 아래 조각이다. (2)는 $S$를 표준 준동형 $\pi_W$로 둔 (1)이다.
:::

:::hint
$Tb_j = \sum_i a_{i,j}b_i$의 양변에 $S$를 적용한다. 핵에 속하는 기저 벡터의 항은 사라진다.
:::

:::proof
**(1)** $v \in \operatorname{Ker} S$이면 $S(Tv) = T'(Sv) = T'0_U = 0_U$이므로 $Tv \in \operatorname{Ker} S$이다. 곧 $\operatorname{Ker} S$는 $T$-불변이다. $S$가 전사이므로 $U = \operatorname{Ran} S$이고, [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (1)에 의해 $U$는 유한차원이다. $n = \dim_F V$, $q = \dim_F \operatorname{Ker} S$라 하자.

$n = 0$이면 $\operatorname{Ker} S$와 $U$도 차원이 $0$이고 세 대각합이 모두 $0$이다. $n \ge 1$이라 하자. 체 위의 차원 정리의 (2)의 (ii)에 의해 $V$의 기저 $b_1, \dots, b_n$으로서 $b_1, \dots, b_q$가 $\operatorname{Ker} S$의 기저이고 $Sb_{q+1}, \dots, Sb_n$이 $U$의 기저인 것이 있다. $A$를 $b_1, \dots, b_n$에 관한 $T$의 행렬이라 하면 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (2)에 의해 모든 $j$에서 $Tb_j = \sum_{i=1}^{n} a_{i,j}b_i$이다.

$1 \le j \le q$이면 $Tb_j \in \operatorname{Ker} S$이므로 $Tb_j$는 $b_1, \dots, b_q$의 일차결합이고, 기저 $b_1, \dots, b_n$에 관한 좌표는 하나로 정해지므로 $i > q$에서 $a_{i,j} = 0$이다. 곧 $(T|_{\operatorname{Ker} S})b_j = \sum_{i=1}^{q} a_{i,j}b_i$이고, $q \ge 1$이면 $T|_{\operatorname{Ker} S}$의 대각합은 $\sum_{j=1}^{q} a_{j,j}$이다. $q = 0$이면 대각합과 빈 합이 모두 $0$이므로 같은 식이 성립한다.

$q + 1 \le j \le n$이면 $i \le q$에서 $Sb_i = 0_U$이므로
$$
\begin{aligned}
T'(Sb_j) &= S(Tb_j) \\
&= \sum_{i=q+1}^{n} a_{i,j}\,Sb_i
\end{aligned}
$$
이다. 따라서 $q < n$이면 기저 $Sb_{q+1}, \dots, Sb_n$에 관한 $T'$의 행렬의 $k$번째 대각성분은 $a_{q+k,q+k}$이고, [[finite-sums-in-a-ring|환의 유한 합]]의 (5)에 의해 $\operatorname{tr} T' = \sum_{j=q+1}^{n} a_{j,j}$이다. $q = n$이면 $\dim_F U = 0$이고 양변이 모두 $0$이다.

[[trace-over-a-field|체 위의 대각합]]의 정의와 환의 유한 합의 (4)에 의해
$$
\begin{aligned}
\operatorname{tr} T &= \sum_{j=1}^{n} a_{j,j} \\
&= \sum_{j=1}^{q} a_{j,j} + \sum_{j=q+1}^{n} a_{j,j} \\
&= \operatorname{tr}(T|_{\operatorname{Ker} S}) + \operatorname{tr} T'
\end{aligned}
$$
이다.

**(2)** $v + W = v' + W$이면 $v - v' \in W$이고([[quotient-module|몫가군]]의 (2)), $W$가 $T$-불변이므로 $Tv - Tv' = T(v - v') \in W$, 곧 $Tv + W = Tv' + W$이다. $V/W$의 원소는 모두 $v + W$ 꼴이므로 $\bar{T}$는 정확히 하나 있다. $c \in F$이면
$$
\begin{aligned}
&\bar{T}\bigl(c(v + W) + (v' + W)\bigr) \\
&\quad = T(cv + v') + W \\
&\quad = c\,\bar{T}(v + W) + \bar{T}(v' + W)
\end{aligned}
$$
이므로 $\bar{T}$는 선형사상이다. $\pi_W : V \to V/W$는 전사 선형사상이고 핵이 $W$이며(몫가군의 (3)), 모든 $v$에서 $\pi_W(Tv) = Tv + W = \bar{T}(\pi_W(v))$이다. $S = \pi_W$, $T' = \bar{T}$로 두고 (1)을 쓴다.
:::

## 예시와 반례

:::example[불변인 여공간이 없는 경우]
$V = F^2$이고 $Te_1 = e_1$, $Te_2 = e_1 + e_2$, $W = \operatorname{span}_F(e_1)$이라 하자. $T|_W$는 항등함수이고 대각합은 $1$이다. $\bar{T}(e_2 + W) = e_1 + e_2 + W = e_2 + W$이므로 $\bar{T}$도 차원 $1$인 공간의 항등함수이고 대각합은 $1$이다. $T$의 행렬의 대각성분은 $1$, $1$이므로 $\operatorname{tr} T = 1 + 1$로 (2)와 맞는다.

$W' \cap W = \{0\}$이고 $W' + W = V$인 $T$-불변 부분공간 $W'$은 없다. 있다면 $W'$은 차원이 $1$이고 $b \ne 0$인 $ae_1 + be_2$로 생성되며, $T(ae_1 + be_2) = (a + b)e_1 + be_2$가 $ae_1 + be_2$의 스칼라배여야 한다. $e_2$의 계수에서 그 스칼라는 $1$이고, $e_1$의 계수에서 $a + b = a$, 곧 $b = 0$이 되어 어긋난다.
:::

:::counterexample[불변이 아닌 부분공간]
$V = F^2$이고 $Te_1 = e_2$, $Te_2 = 0$이며 $W = \operatorname{span}_F(e_1)$이면 $W$는 $T$-불변이 아니다. $e_1 + W = 0 + W$이지만 $Te_1 + W = e_2 + W$는 $T0 + W = W$와 다르다. 그래서 $v + W$를 $Tv + W$로 보내는 함수가 정해지지 않고, $T$의 $W$로의 제한도 $W$에서 $W$로의 함수가 아니다.
:::

## 확인 질문

:::check[$\operatorname{Ran} T \subseteq W$이면 $\operatorname{tr} T$는 무엇인가?]
$\operatorname{tr}(T|_W)$이다. $v \in W$이면 $Tv \in \operatorname{Ran} T \subseteq W$이므로 $W$는 $T$-불변이다. 모든 $v \in V$에서 $\bar{T}(v + W) = Tv + W = W$이므로 $\bar{T}$는 영사상이고 그 대각합은 $0$이다. 이제 (2)를 쓴다.
:::

:::check[(1)에서 $T'$은 $T$와 $S$로 정해지는가?]
그렇다. $S$가 전사이므로 $U$의 모든 원소는 $Sv$ 꼴이고, 조건에 의해 $T'(Sv) = S(Tv)$이다. 다만 $T$와 $S$를 먼저 주면 그런 $T'$이 없을 수도 있다. $\operatorname{Ker} S$가 $T$-불변이 아니면 (1)의 첫 결론에 의해 $S \circ T = T' \circ S$인 $T'$은 없다.
:::
