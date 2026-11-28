---
title: 조르당 사슬의 일차독립
title_en: Linear Independence of Jordan Chains
aliases: [사슬의 일차독립, 첫 벡터가 일차독립인 사슬들, linear independence of Jordan chains, independence of cycles of generalized eigenvectors]
kind: theorem
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 선형사상 N 의 조르당 사슬 여럿의 첫 벡터들이 일차독립이면, 사슬들을 이어 붙인 열이 일차독립이고 그 생성의 차원은 사슬의 길이의 합이다. 각 사슬을 앞에서부터 몇 개씩만 남겨 잘라도 그 생성들은 일차독립인 부분공간들이다. 거꾸로 이어 붙인 열이 일차독립이면 첫 벡터들도 일차독립이다.
requires: [real-function-space, prime-number, well-ordering-principle, mathematical-induction, vector-space, vector-space-basic-properties, finite-sum-of-vectors, linear-combination-and-span, linear-independence, basis, sequences-in-a-subspace, dimension, independent-and-spanning-bounds, linear-map, independent-subspaces, concatenating-bases, power-of-linear-map, finite-preimages-lemma, jordan-chain]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 4절 Structure of nilpotent operators, 4.1 Cycles of generalized eigenvectors, Theorem 4.1 과 그 증명, p.267–268; 4.2 Jordan canonical form of a nilpotent operator, Theorem 4.2 의 증명, p.268"
    checked: original
    note: "출처 Theorem 4.1(p.267)은 멱영 연산자 A 의 사슬 C₁, …, C_r 의 첫 벡터들이 일차독립이면 두 사슬에 함께 드는 벡터가 없고 모든 사슬의 벡터를 모은 것이 일차독립이라고 진술한다. 이 항목의 (2)가 그것이고, 이 항목은 N 이 멱영이라는 가정 없이, 벡터를 모은 집합 대신 이어 붙인 열로 진술한다. 출처의 증명(p.267–268)은 사슬에 든 벡터의 총수 n 에 대한 귀납으로, 사슬들의 생성으로 제한한 사상의 상 Ran A 가 각 사슬의 끝 벡터를 뺀 사슬들로 생성된다는 것과 계수–퇴화차수 정리로 차원을 센다. 이 항목은 그 대신 가장 긴 길이 P 에 대한 귀납으로, 일차결합에 N^{P−1} 을 적용해 길이가 P 인 사슬의 끝 계수부터 없앤다. 그래서 끝 벡터를 뺀 사슬들의 첫 벡터를 다시 번호 붙일 필요가 없다. 출처의 증명은 귀납 가정으로 각 사슬에서 끝 벡터를 하나씩 뺀 벡터들이 일차독립이라는 것을 얻는다(p.267). (1)은 이 사실을 각 사슬을 임의의 길이로 자른 꼴로 진술한 것이다. (3)은 출처 Theorem 4.2 의 증명(p.268)이 Ran A 의 사슬들로 된 기저에서 첫 벡터들이 일차독립이라고 쓰는 사실이다. 출처의 증명은 n = 1 을 기초로 두고 'trivial' 이라 적는다. 출처는 증명 첫머리(p.267)에서 각주 2 로 같은 벡터가 두 사슬에 들 수 있는 경우를 세는 방법을 밝힌다. 확인 질문 '(1)에서 모든 k 에 q_k = p_k − 1 로 두면 합의 차원은 무엇인가?'의 n − r 은 출처 증명의 'rank A = dim Ran A = n − r'(pp.267–268)과 같은 셈이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, III Nilpotence, III.2 Strings 의 th:NilMapHasStrBas 의 증명, src/jc/jc3.tex:1103–1111; III.2 연습문제 exer:NilMapWillHaveStrBas, src/jc/jc3.tex:1944–1945"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 출처 th:NilMapHasStrBas 의 증명(jc3.tex:1103–1111)은 string 들을 하나씩 늘린 것이 일차독립으로 남는다는 확인을 연습문제 exer:NilMapWillHaveStrBas(jc3.tex:1944–1945, 'Finish the proof')로 남긴다. 이 항목의 (2)는 그 확인에 쓰이는 사실이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(사슬의 일차독립의 R(P) 귀납 통독, 멱영 판정의 두 방향과 V = {0} 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[vector-space|벡터공간]]이고 $N \in L(V, V)$라 하자. 조르당 사슬, $N$의 사슬의 모임, 그 이어 붙인 열과 첫 벡터의 열, 첨수의 집합 $\Lambda$와 자리 $s_k$는 [[jordan-chain|조르당 사슬]]의 것이다. 생성은 [[linear-combination-and-span|일차결합과 생성]]의 것이고, 부분공간의 열의 합과 일차독립은 [[independent-subspaces|일차독립인 부분공간들]]의 것이다.

$r \ge 1$이고 $(p, b)$가 $N$의 사슬 $r$개의 모임이라 하자. $k$번째 사슬을 $\mathcal{B}_k = b_{k,1}, \dots, b_{k,p_k}$, 이어 붙인 열을 $c$(길이 $n = p_1 + \cdots + p_r$), 첫 벡터의 열을 $u_1, \dots, u_r$($u_k = b_{k,1}$)이라 하자.

1. (잘라 낸 사슬들의 생성) $u_1, \dots, u_r$이 [[linear-independence|일차독립]]이라 하자. $q_1, \dots, q_r$이 모든 $k$에서 $0 \le q_k \le p_k$인 정수의 열이고, $U_k = \operatorname{span}(b_{k,1}, \dots, b_{k,q_k})$($\mathcal{B}_k$의 처음 $q_k$개의 생성. $q_k = 0$이면 $\{0_V\}$)라 하자. 그러면 다음이 성립한다.
   - (i) 부분공간들 $U_1, \dots, U_r$은 일차독립이다.
   - (ii) 모든 $k$에서 $\mathcal{B}_k$의 처음 $q_k$개는 $U_k$의 [[basis|기저]]이고 $\dim U_k = q_k$이다.
   - (iii) $U_1 + \cdots + U_r$은 [[dimension|유한차원]]이고 $\dim(U_1 + \cdots + U_r) = q_1 + \cdots + q_r$이다.
2. (이어 붙인 열) $u_1, \dots, u_r$이 일차독립이면 $c$는 일차독립이다. 따라서 $c$의 서로 다른 두 자리의 항은 서로 다르고, $c$는 부분공간 $\operatorname{span}(c) = \operatorname{span}(\mathcal{B}_1) + \cdots + \operatorname{span}(\mathcal{B}_r)$의 기저이며 $\dim \operatorname{span}(c) = n$이다. 또 $V$가 유한차원이고 $\dim V = n$이면 $c$는 $V$의 기저이다. 곧 $(p, b)$는 $N$의 조르당 기저이다.
3. (거꾸로) $c$가 일차독립이면 $u_1, \dots, u_r$은 일차독립이다. 따라서 $c$가 일차독립인 것은 정확히 $u_1, \dots, u_r$이 일차독립일 때이다.

빈 모임($r = 0$)의 이어 붙인 열과 첫 벡터의 열은 모두 빈 열이고, 빈 열은 일차독립이다.
:::

:::english
Let $V$ be a vector space and $N \in L(V, V)$. Jordan chains, collections of chains of $N$, their concatenated sequences and sequences of initial vectors, the index set $\Lambda$ and the positions $s_k$ are those of the entry on Jordan chains. Spans are those of the entry on linear combinations and spans, and sums and independence of sequences of subspaces are those of the entry on independent subspaces.

Let $r \ge 1$ and let $(p, b)$ be a collection of $r$ chains of $N$. Write its $k$th chain as $\mathcal{B}_k = b_{k,1}, \dots, b_{k,p_k}$, its concatenated sequence as $c$ (of length $n = p_1 + \cdots + p_r$), and its sequence of initial vectors as $u_1, \dots, u_r$ ($u_k = b_{k,1}$).

1. (Spans of truncated chains) Suppose $u_1, \dots, u_r$ is linearly independent. Let $q_1, \dots, q_r$ be a sequence of integers with $0 \le q_k \le p_k$ for every $k$, and let $U_k = \operatorname{span}(b_{k,1}, \dots, b_{k,q_k})$ (the span of the first $q_k$ terms of $\mathcal{B}_k$; $\{0_V\}$ if $q_k = 0$). Then:
   - (i) The subspaces $U_1, \dots, U_r$ are linearly independent.
   - (ii) For every $k$, the first $q_k$ terms of $\mathcal{B}_k$ form a basis of $U_k$, and $\dim U_k = q_k$.
   - (iii) $U_1 + \cdots + U_r$ is finite-dimensional and $\dim(U_1 + \cdots + U_r) = q_1 + \cdots + q_r$.
2. (The concatenated sequence) If $u_1, \dots, u_r$ is linearly independent, then $c$ is linearly independent. Hence terms of $c$ at two different positions are different, $c$ is a basis of the subspace $\operatorname{span}(c) = \operatorname{span}(\mathcal{B}_1) + \cdots + \operatorname{span}(\mathcal{B}_r)$, and $\dim \operatorname{span}(c) = n$. Moreover, if $V$ is finite-dimensional with $\dim V = n$, then $c$ is a basis of $V$; that is, $(p, b)$ is a Jordan basis of $N$.
3. (Converse) If $c$ is linearly independent, then $u_1, \dots, u_r$ is linearly independent. Hence $c$ is linearly independent exactly when $u_1, \dots, u_r$ is.

For the empty collection ($r = 0$) the concatenated sequence and the sequence of initial vectors are both the empty sequence, which is linearly independent.
:::

## 직관

사슬 하나는 [[jordan-chain|조르당 사슬]]의 (3)의 (i)에 의해 일차독립입니다. 사슬이 여럿이면 문제는 서로 다른 사슬이 얽히지 않느냐는 것이고, 이 정리는 각 사슬의 맨 앞 벡터들만 일차독립이면 얽히지 않는다고 말합니다. 맨 앞 벡터들은 모두 $N$의 핵에 드는 벡터이고, 정리는 사슬 전체의 벡터 대신 이 $r$개만 확인하면 된다고 말합니다.

증명은 가장 긴 사슬의 길이 $P$를 기준으로 합니다. 사슬들의 벡터로 만든 일차결합이 $0_V$라고 하고 $N^{P-1}$을 적용하면, 길이가 $P$인 사슬의 끝 벡터만 그 사슬의 첫 벡터로 살아남고 나머지 벡터는 모두 $0_V$가 됩니다. 그래서 첫 벡터의 일차독립으로 끝 벡터의 계수가 $0$이고, 남은 것은 가장 긴 길이가 $P - 1$ 이하인 사슬들의 일차결합이 되어 귀납 가정을 쓸 수 있습니다. 사슬을 자르면 첫 벡터는 그대로이므로, (1)처럼 각 사슬을 앞에서부터 몇 개씩만 남긴 경우도 같은 증명이 다룹니다.

첫 벡터들이 일차독립이 아니면 이어 붙인 열이 일차독립이 아닙니다((3)). 그러므로 첫 벡터의 일차독립은 이 결론을 얻기 위한 조건으로 빼놓을 수 없습니다.

## 증명

:::idea
가장 긴 길이 $P$에 대한 귀납법을 쓴다. 각 사슬의 생성의 원소 $w_k$들의 합이 $0_V$이면 $N^{P-1}$을 적용해 길이 $P$인 자리의 계수를 없앤다. 부분공간들의 일차독립을 얻으면 [[concatenating-bases|이어 붙인 기저]]의 (3)이 이어 붙인 열의 일차독립을 준다.
:::

:::hint
$N^{P-1}$을 $\operatorname{span}(b_{k,1}, \dots, b_{k,q_k})$의 원소에 적용하면 무엇이 남는지 조르당 사슬의 (1)의 (i)로 계산하십시오. $q_k < P$이면 $0_V$이고, $q_k = P$이면 첫 벡터의 배수입니다.
:::

:::hint
(3)은 $\{1, \dots, n\}$에서 $s_{k-1} + 1$ 자리에만 계수를 두고 나머지를 $0$으로 둔 실수의 열에 조르당 사슬의 (4)의 (ii)를 쓰십시오.
:::

:::proof
정수의 순서는 [[prime-number|소수]] 항목의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z7), (L1)로 인용한다. [[jordan-chain|조르당 사슬]]을 줄여 "사슬 항목"이라 부른다.

**(1).** 모임 $(p, b)$와 $u_1, \dots, u_r$이 일차독립이라는 것을 고정한다. $0$ 이상인 정수 $P$에 대하여 다음 명제를 $R(P)$라 하자.

> $R(P)$: 모든 $k$에서 $0 \le q_k \le p_k$이고 $q_k \le P$인 모든 정수의 열 $q_1, \dots, q_r$과, 모든 $k$에서 $w_k \in \operatorname{span}(b_{k,1}, \dots, b_{k,q_k})$인 모든 $V$의 열 $w_1, \dots, w_r$에 대하여, $w_1 + \cdots + w_r = 0_V$이면 모든 $k$에서 $w_k = 0_V$이다.

$P$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 모든 $P \ge 0$에서 $R(P)$를 보인다.

기초 단계 $R(0)$: 모든 $q_k = 0$이므로 [[linear-combination-and-span|일차결합과 생성]]의 정의에 의해 $\operatorname{span}$은 빈 열의 생성 $\{0_V\}$이고 $w_k = 0_V$이다.

귀납 단계: $P \ge 1$이고 $R(P - 1)$이 참이라 하자. $q$와 $w$가 $R(P)$의 가정을 만족하고 $w_1 + \cdots + w_r = 0_V$라 하자.

(가) 각 $k$에서, 길이 $q_k$인 실수의 열 $a_1, \dots, a_{q_k}$가 $w_k = a_1 b_{k,1} + \cdots + a_{q_k} b_{k,q_k}$를 만족하면, $q_k < P$일 때 $N^{P-1} w_k = 0_V$이고 $q_k = P$일 때 $N^{P-1} w_k = a_P u_k$이다. 실제로 [[linear-map|선형사상]]의 (T5)에 의해 $N^{P-1} w_k$는 $j$번째 항이 $a_j N^{P-1} b_{k,j}$인 열의 합이다($N^{P-1} \in L(V, V)$는 [[power-of-linear-map|거듭제곱]]의 정의). $j \le q_k$이고 $j < P$이면 (Z1)에 의해 $j \le P - 1$이므로 사슬 항목의 (1)의 (i)에 의해 $N^{P-1} b_{k,j} = 0_V$이고 그 항은 $a_j 0_V = 0_V$([[vector-space-basic-properties|(B4)]])이다. $q_k < P$이면 모든 항이 이렇게 $0_V$이므로 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H5)에 의해 합은 $0_V$이다. $q_k = P$이면 $j = P$인 항은 $P - 1 < P$이므로 같은 (1)의 (i)에 의해 $a_P b_{k,1} = a_P u_k$이고, 나머지 항은 $0_V$이므로 (H7)에 의해 합은 $a_P u_k$이다.

(나) [[linear-combination-and-span|생성]]의 정의에 의해 각 $w_k$에는 (가)의 꼴의 실수의 열이 있으므로, 모든 $k$에서 $N^{P-1} w_k = \beta u_k$인 실수 $\beta$가 있다($q_k < P$이면 $\beta = 0$, (B3)). [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)을 $A = \mathbb{R}$와 열린 문장 "$N^{P-1} w_k = \beta u_k$"에 쓰면, 모든 $k$에서 $N^{P-1} w_k = \beta_k u_k$인 실수의 열 $\beta_1, \dots, \beta_r$이 있다. (T1)과 (T4)에 의해
$$
\begin{aligned}
0_V &= N^{P-1}(w_1 + \cdots + w_r) \\
&= N^{P-1} w_1 + \cdots + N^{P-1} w_r \\
&= \beta_1 u_1 + \cdots + \beta_r u_r
\end{aligned}
$$
이고, $u_1, \dots, u_r$이 일차독립이므로 모든 $\beta_k = 0$이다. 곧 (B3)에 의해 모든 $k$에서 $N^{P-1} w_k = 0_V$이다.

(다) 각 $k$에서 $q'_k$를 $q_k \le P - 1$이면 $q_k$, $q_k = P$이면 $P - 1$로 둔다((Z5)와 (Z1)에 의해 $q_k \le P$이면 둘 가운데 하나이다). [[real-function-space|(G)]]에 의해 이 정수의 열 $q'$이 있고, 모든 $k$에서 $0 \le q'_k \le p_k$, $q'_k \le P - 1$이다. $w_k \in \operatorname{span}(b_{k,1}, \dots, b_{k,q'_k})$임을 보인다. $q_k \le P - 1$이면 $q'_k = q_k$이므로 가정 그대로이다. $q_k = P$이면 $w_k = a_1 b_{k,1} + \cdots + a_P b_{k,P}$인 실수의 열 $a$가 있고, (가)와 (나)에 의해 $a_P u_k = N^{P-1} w_k = 0_V$이다. 사슬의 첫 벡터 $u_k$는 $0_V$가 아니므로 (B6)에 의해 $a_P = 0$이다. 벡터의 유한 합의 합의 정의와 (B3)에 의해
$$
\begin{aligned}
w_k &= (a_1 b_{k,1} + \cdots + a_{P-1} b_{k,P-1}) \\
&\quad + 0\, b_{k,P} \\
&= a_1 b_{k,1} + \cdots + a_{P-1} b_{k,P-1}
\end{aligned}
$$
이므로 $w_k \in \operatorname{span}(b_{k,1}, \dots, b_{k,P-1})$이다.

(라) $q'$과 $w$에 $R(P - 1)$을 쓰면 모든 $k$에서 $w_k = 0_V$이다. 따라서 $R(P)$가 참이다.

이제 (1)을 증명한다. $s_r = p_1 + \cdots + p_r$이라 하면 [[concatenating-bases|이어 붙인 기저]]의 (2)의 (i)에 의해 $s_k = s_{k-1} + p_k$이고 $s_{k-1} \ge 0$이므로 (Z7)에 의해 $p_k \le s_k \le s_r$이다. 따라서 $q_k \le p_k \le s_r$이고 $R(s_r)$을 쓸 수 있다. [[independent-subspaces|일차독립인 부분공간들]]의 정의에서처럼 (G)에 의해 $k$번째 값이 $U_k$인 부분공간의 열이 있고(생성은 부분공간이다, (N1)), $R(s_r)$이 곧 그 부분공간들의 일차독립의 정의이다. 이것이 (i)이다.

(ii) $q_k \ge 1$이면 사슬 항목의 (2)의 (i)에 의해 $\mathcal{B}_k$의 처음 $q_k$개는 사슬이고, 그 (3)의 (i)에 의해 $U_k$의 기저이며 $\dim U_k = q_k$이다. $q_k = 0$이면 처음 $0$개는 빈 열이고 $U_k = \{0_V\}$이므로 [[basis|기저]]의 (Q1)에 의해 빈 열이 $U_k$의 기저이며 [[dimension|유한차원과 차원]]의 (3)에 의해 $\dim U_k = 0$이다.

(iii) (ii)에 의해 모든 $U_k$는 유한차원이고 (i)에 의해 일차독립이므로, 이어 붙인 기저의 (4)에 의해 $U_1 + \cdots + U_r$은 유한차원이고 그 차원은 $\dim U_1 + \cdots + \dim U_r = q_1 + \cdots + q_r$이다.

**(2).** (1)을 모든 $k$에서 $q_k = p_k$로 쓰면 $W_k = \operatorname{span}(\mathcal{B}_k)$들은 일차독립이고 각 $\mathcal{B}_k$는 $W_k$의 기저이다. 곧 $b$는 $W_1, \dots, W_r$의 기저의 모임이므로, 이어 붙인 기저의 (3)에 의해 $\mathcal{B}_1, \dots, \mathcal{B}_r$을 차례로 이어 붙인 열 $c$는 $W_1 + \cdots + W_r$의 기저이고 그 차원은 $p_1 + \cdots + p_r = n$이다. 사슬 항목의 (4)의 (iii)에 의해 $W_1 + \cdots + W_r = \operatorname{span}(c)$이다. 부분공간의 기저는 일차독립이므로([[sequences-in-a-subspace|부분공간 안의 열]]의 (J4)) $c$는 일차독립이고, [[linear-independence|일차독립]]의 (I2)에 의해 서로 다른 두 자리의 항은 서로 다르다. $V$가 유한차원이고 $\dim V = n$이면 [[independent-and-spanning-bounds|일차독립·생성하는 열의 길이]]의 (3)에 의해 길이 $n$인 일차독립인 열 $c$는 $V$의 기저이다.

**(3).** $c$가 일차독립이고 $\gamma_1 u_1 + \cdots + \gamma_r u_r = 0_V$라 하자. $(k, j) \in \Lambda$에서 $j = 1$이면 $\gamma_k$, $j \ge 2$이면 $0$인 값을 주는 함수를 (G)로 잡고, 이어 붙인 기저의 (2)의 (iii)을 벡터공간 $\mathbb{R}$에 쓰면 모든 $(k, j) \in \Lambda$에서 $\alpha_{s_{k-1}+1} = \gamma_k$이고 $j \ge 2$이면 $\alpha_{s_{k-1}+j} = 0$인 길이 $n$인 실수의 열 $\alpha$가 있다. 사슬 항목의 (4)의 (ii)에 의해 $\alpha_1 c_1 + \cdots + \alpha_n c_n = w_1 + \cdots + w_r$이고, $w_k$는 첫째 항이 $\gamma_k b_{k,1}$이고 나머지 항이 $0\, b_{k,j} = 0_V$((B3))인 열의 합이므로 (H7)에 의해 $\gamma_k u_k$이다($p_k = 1$이면 (H0)). 따라서 $\alpha_1 c_1 + \cdots + \alpha_n c_n = \gamma_1 u_1 + \cdots + \gamma_r u_r = 0_V$이고, $c$가 일차독립이므로 모든 $\alpha_i = 0$이다. 특히 $\gamma_k = \alpha_{s_{k-1}+1} = 0$이다. 거꾸로는 (2)이다.

빈 모임에 관한 문장은 일차독립의 정의의 "빈 열은 일차독립"이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℝ⁴ 에서 길이 3 인 사슬과 길이 1 인 사슬]
$N : \mathbb{R}^4 \to \mathbb{R}^4$를 $N(x_1, x_2, x_3, x_4) = (x_2, x_3 - x_4, 0, 0)$이라 합시다(첫째 행이 $(0, 1, 0, 0)$, 둘째 행이 $(0, 0, 1, -1)$이고 나머지 행이 $0$인 행렬의 $T_A$). $Ne_1 = 0$, $Ne_2 = (1, 0, 0, 0) = e_1$, $Ne_3 = (0, 1, 0, 0) = e_2$이므로 $e_1, e_2, e_3$은 길이 $3$인 사슬입니다. $v = (0, 0, 1, 1)$은 $Nv = (0, 1 - 1, 0, 0) = 0$이고 $v \ne 0$이므로 길이 $1$인 사슬입니다. 첫 벡터의 열 $e_1, v$는 $ae_1 + bv = (a, 0, b, b) = 0$이면 $a = b = 0$이므로 일차독립이고, (2)에 의해 이어 붙인 열 $e_1, e_2, e_3, v$는 일차독립입니다. 길이의 합이 $4 = \dim \mathbb{R}^4$이므로 이 모임은 $N$의 조르당 기저입니다. (1)을 $q_1 = 2$, $q_2 = 0$으로 쓰면 $\operatorname{span}(e_1, e_2)$와 $\{0\}$의 합의 차원이 $2$라는 것도 나옵니다.
:::

:::counterexample[같은 첫 벡터를 가진 두 사슬의 예]
위의 $N$에서 길이 $1$인 사슬 $e_1$과 길이 $2$인 사슬 $e_1, e_2$의 모임을 생각합시다. 첫 벡터의 열은 $e_1, e_1$이고 [[linear-independence|일차독립]]의 (I2)에 의해 일차종속입니다. 이어 붙인 열 $e_1, e_1, e_2$도 같은 벡터가 두 자리에 나오므로 일차종속이고, (2)의 결론이 성립하지 않습니다. (3)에 의해 이어 붙인 열이 일차독립이 되려면 첫 벡터의 열이 일차독립이어야 합니다.
:::

:::counterexample[첫 벡터는 서로 다르지만 일차종속인 세 사슬의 예]
위의 $N$에서 길이 $1$인 사슬 $e_1$, $v$, $e_1 + v$(셋 다 $0$이 아니고 $N$이 $0$으로 보낸다)의 모임은 첫 벡터가 모두 서로 다르지만 $e_1 + v - (e_1 + v) = 0$이므로 첫 벡터의 열이 일차종속입니다. 이어 붙인 열은 첫 벡터의 열과 같으므로 일차종속입니다. 첫 벡터가 "서로 다르다"는 것으로는 (2)의 가정을 대신할 수 없습니다.
:::

## 확인 질문

:::check[길이가 각각 2, 2 인 N 의 두 사슬의 첫 벡터가 일차독립이고 dim V = 4 이면 무엇을 알 수 있는가?]
(2)에 의해 두 사슬을 이어 붙인 길이 $4$인 열이 $V$의 기저, 곧 $N$의 조르당 기저입니다. [[jordan-chain|조르당 사슬]]의 (6)의 (i)에 의해 그 기저에서 $N$의 행렬은 블록이 $J_2(0)$, $J_2(0)$인 조르당 행렬입니다.
:::

:::check[(1)에서 모든 k 에 q_k = p_k − 1 로 두면 합의 차원은 무엇인가?]
$(p_1 - 1) + \cdots + (p_r - 1) = n - r$입니다. 각 사슬에서 끝 벡터를 하나씩 뺀 것들의 생성이고, [[jordan-chain|조르당 사슬]]의 (3)의 (ii)를 $i = 1$에 쓰면 이것은 각 사슬의 생성에 $N$을 적용한 것들의 합입니다.
:::
