---
title: 복소 선형사상의 조르당–슈발레 분해
title_en: The Jordan–Chevalley Decomposition over the Complex Numbers
aliases: [복소 선형사상의 조르당 분해, 가법적 조르당 분해, Jordan–Chevalley decomposition, Jordan decomposition, semisimple and nilpotent parts]
kind: theorem
field: lie-groups
msc: ["15A21", "17B05"]
level: undergrad
summary: 유한차원 복소 벡터공간 위의 선형사상은 서로 교환하는 대각화 가능 사상과 멱영사상의 합으로 한 가지로만 쓰인다. 두 부분은 처음 사상의 상수항 없는 다항식이고, 불변 부분공간과 딸림 표현으로 옮겨도 분해가 유지된다.
requires: [vector-space-over-a-field, matrices-and-linear-maps-over-a-field, polynomial-of-linear-map-over-a-field, coprime-polynomials-and-bezout, comaximal-ideals, chinese-remainder-theorem-for-rings, eigenvalue-over-a-field, complex-matrices-have-eigenvalues, invariant-factors-and-minimal-polynomial, invariant-subspace-over-a-field, internal-direct-sum-of-submodules, trace-on-subspace-and-quotient, dual-space, quotient-module, jordan-chevalley-decomposition, lie-algebra, common-kernel-of-nilpotent-maps, commuting-diagonalizable-maps-over-c]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "16절 Semisimple and reductive Lie algebras, the Cartan criteria, 16.4 Jordan decomposition, Proposition 16.21 과 그 증명, p.85–86, Remark 16.22 의 1번, p.86; 17절 Proofs of the Cartan criteria, properties of semisimple Lie algebras, 17.1 Proof of the Cartan solvability criterion, Lemma 17.1 의 증명, p.86–87"
    checked: original
    note: "출처 Proposition 16.21 이 (1)과, (2)의 첫 문장에서 상수항에 관한 말을 뺀 것이다. 출처도 중국인의 나머지 정리로 다항식을 만든다. 상수항이 0 이라는 것과 (5)의 (ii)는 출처 Lemma 17.1 의 증명 안에서 딸림 표현의 값에 대해 쓰인다. 출처는 표수가 0 인 체 위의 정사각행렬로 말하고 이 항목은 ℂ 위에서만 말한다. Remark 16.22 의 1번은 대각화 가능 부분이 대각선이 되고 멱영 부분이 나머지가 되는 위삼각 기저가 있다고 적는다. 반례 '위삼각행렬의 대각성분만 남긴 것은 대각화 가능 부분이 아닐 수 있다' 는 기저를 아무렇게나 잡으면 그렇지 않음을 보이는 예이다."
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 2.3 Case 3: X arbitrary, p.30, 10. Exercises, 연습문제 2, p.50–51, 연습문제 20, p.52"
    checked: original
    note: "출처는 행렬이 교환하는 대각화 가능 행렬과 멱영행렬의 합이라는 (1)의 존재를 조르당 표준형으로 보이게 하고(연습문제 2) 지수함수의 계산에 쓴다(2.3). 연습문제 20 이 (5)의 (i)의 첫 문장이고, 대각행렬인 경우를 먼저 보라는 힌트를 준다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$V$가 $\mathbb{C}$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이고 $T \in L(V, V)$라 하자. $V = \{0_V\}$도 허락한다. $L(V, V)$, 영사상 $o$, $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], $f(T)$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], $T$-불변과 $T|_W$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]], $V/W$에 유도하는 사상은 [[trace-on-subspace-and-quotient|부분공간과 몫공간의 대각합]]의 것이다. 대각화 가능($V = \{0_V\}$인 경우를 포함한다)과 교환한다는 말은 [[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]], 멱영사상은 [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]], 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], $L(V, V)$를 리 대수로 본 딸림 표현 $\operatorname{ad}$는 [[lie-algebra|리 대수]]의 것이다.

1. (존재와 유일성) $T = S + N$, $S \circ N = N \circ S$이고 $S$는 대각화 가능, $N$은 멱영사상인 $S, N \in L(V, V)$가 정확히 한 쌍 있다.

$T = S + N$을 $T$의 **조르당–슈발레 분해**(Jordan–Chevalley decomposition)라 하고, $S$를 $T$의 **대각화 가능 부분**, $N$을 $T$의 **멱영 부분**이라 한다. 실수 위의 [[jordan-chevalley-decomposition|조르당 분해]]와 같은 꼴이지만, 체가 $\mathbb{C}$이고 고윳값에 대한 가정이 없다.

다음이 성립한다. $S$와 $N$은 $T$의 대각화 가능 부분과 멱영 부분이다. $m = \dim_{\mathbb{C}} V$이고, $\lambda \in \mathbb{C}$에 대하여
$$
G_\lambda(T) = \operatorname{Ker}(T - \lambda i_V)^m
$$
을 $T$의 **일반화된 고유공간**이라 한다.

2. (다항식) 상수항이 $0$인 $P, Q \in \mathbb{C}[X]$가 있어 $S = P(T)$이고 $N = Q(T)$이다. 따라서
   - (i) $R \in L(V, V)$가 $T$와 교환하면 $R$는 $S$, $N$과도 교환한다.
   - (ii) $A \subseteq B$가 $V$의 부분공간이고 모든 $v \in B$에서 $Tv \in A$이면, 모든 $v \in B$에서 $Sv \in A$이고 $Nv \in A$이다.
3. (일반화된 고유공간)
   - (i) $T$의 고윳값을 겹치지 않게 늘어놓은 열이 $\lambda_1, \dots, \lambda_r$이면 $V$는 $G_{\lambda_1}(T), \dots, G_{\lambda_r}(T)$의 내부 직합이다.
   - (ii) $\lambda \in \mathbb{C}$, $v \in V$이고 $(T - \lambda i_V)^k v = 0_V$인 정수 $k \ge 0$이 있으면 $Sv = \lambda v$이다. 거꾸로 $Sv = \lambda v$이면 $v \in G_\lambda(T)$이다. 곧 $\operatorname{Ker}(S - \lambda i_V) = G_\lambda(T)$이고, $S$와 $T$의 고윳값은 같다.
   - (iii) $T$가 멱영사상인 것은 정확히 $S = o$일 때이고, 정확히 $0$이 아닌 고윳값이 없을 때이다. $T$가 대각화 가능인 것은 정확히 $N = o$일 때이다.
4. (사상으로 옮기기) $V'$이 $\mathbb{C}$ 위의 유한차원 벡터공간이고 $T' \in L(V', V')$의 대각화 가능 부분과 멱영 부분이 $S'$, $N'$이며, 선형사상 $\varphi : V \to V'$이 $\varphi \circ T = T' \circ \varphi$를 만족한다고 하자. 그러면 $\varphi \circ S = S' \circ \varphi$이고 $\varphi \circ N = N' \circ \varphi$이다. 특히 $W$가 $V$의 $T$-불변 부분공간이면 $W$는 $S$-불변이고 $N$-불변이며, $S|_W$와 $N|_W$는 $T|_W$의 대각화 가능 부분과 멱영 부분이고, $V/W$에 유도하는 사상에 대해서도 같다.
5. (딸림 표현) 리 대수 $L(V, V)$에서
   - (i) $S$가 대각화 가능이면 $\operatorname{ad}(S)$도 대각화 가능이다. 더 자세히, $b_1, \dots, b_m$이 $V$의 기저이고 $Sb_k = \alpha_k b_k$이며, $E_{k,l} \in L(V, V)$가 $b_l$을 $b_k$로, 나머지 $b_j$를 $0_V$로 보내는 사상이면 $\operatorname{ad}(S)E_{k,l} = (\alpha_k - \alpha_l)E_{k,l}$이다. $E_{k,l}$ 전체는 $L(V, V)$를 생성한다.
   - (ii) $\operatorname{ad}(S)$와 $\operatorname{ad}(N)$은 $\operatorname{ad}(T)$의 대각화 가능 부분과 멱영 부분이다.
:::

:::english
Let $V$ be a finite-dimensional vector space over $\mathbb{C}$ and $T \in L(V, V)$; $V = \{0_V\}$ is allowed.

1. (Existence and uniqueness) There is exactly one pair $S, N \in L(V, V)$ such that $T = S + N$, $S \circ N = N \circ S$, $S$ is diagonalizable and $N$ is nilpotent.

The expression $T = S + N$ is the **Jordan–Chevalley decomposition** of $T$; $S$ is the **diagonalizable part** and $N$ the **nilpotent part** of $T$. It has the same shape as the Jordan decomposition over the reals, but the field is $\mathbb{C}$ and nothing is assumed about eigenvalues.

The following hold, where $S$ and $N$ are the diagonalizable and nilpotent parts of $T$, $m = \dim_{\mathbb{C}} V$, and for $\lambda \in \mathbb{C}$ the space $G_\lambda(T) = \operatorname{Ker}(T - \lambda i_V)^m$ is the **generalized eigenspace** of $T$.

2. (Polynomials) There are $P, Q \in \mathbb{C}[X]$ with constant term $0$ such that $S = P(T)$ and $N = Q(T)$. Hence
   - (i) if $R \in L(V, V)$ commutes with $T$, then $R$ commutes with $S$ and $N$;
   - (ii) if $A \subseteq B$ are subspaces of $V$ and $Tv \in A$ for all $v \in B$, then $Sv \in A$ and $Nv \in A$ for all $v \in B$.
3. (Generalized eigenspaces)
   - (i) If $\lambda_1, \dots, \lambda_r$ lists the eigenvalues of $T$ without repetition, then $V$ is the internal direct sum of $G_{\lambda_1}(T), \dots, G_{\lambda_r}(T)$.
   - (ii) If $\lambda \in \mathbb{C}$, $v \in V$ and $(T - \lambda i_V)^k v = 0_V$ for some integer $k \ge 0$, then $Sv = \lambda v$. Conversely, if $Sv = \lambda v$ then $v \in G_\lambda(T)$. That is, $\operatorname{Ker}(S - \lambda i_V) = G_\lambda(T)$, and $S$ and $T$ have the same eigenvalues.
   - (iii) $T$ is nilpotent if and only if $S = o$, and if and only if $T$ has no nonzero eigenvalue. $T$ is diagonalizable if and only if $N = o$.
4. (Transport along maps) Let $V'$ be a finite-dimensional vector space over $\mathbb{C}$, let $T' \in L(V', V')$ have diagonalizable and nilpotent parts $S'$, $N'$, and let $\varphi : V \to V'$ be a linear map with $\varphi \circ T = T' \circ \varphi$. Then $\varphi \circ S = S' \circ \varphi$ and $\varphi \circ N = N' \circ \varphi$. In particular, if $W$ is a $T$-invariant subspace of $V$, then $W$ is invariant under $S$ and $N$, and $S|_W$, $N|_W$ are the diagonalizable and nilpotent parts of $T|_W$; the same holds for the induced maps on $V/W$.
5. (Adjoint representation) In the Lie algebra $L(V, V)$:
   - (i) If $S$ is diagonalizable, so is $\operatorname{ad}(S)$. More precisely, if $b_1, \dots, b_m$ is a basis of $V$ with $Sb_k = \alpha_k b_k$, and $E_{k,l} \in L(V, V)$ sends $b_l$ to $b_k$ and the other $b_j$ to $0_V$, then $\operatorname{ad}(S)E_{k,l} = (\alpha_k - \alpha_l)E_{k,l}$. The maps $E_{k,l}$ span $L(V, V)$.
   - (ii) $\operatorname{ad}(S)$ and $\operatorname{ad}(N)$ are the diagonalizable and nilpotent parts of $\operatorname{ad}(T)$.
:::

## 직관

$2 \times 2$ 위삼각행렬의 대각성분이 모두 $\lambda$이면, 스칼라행렬 $\lambda I_2$와 대각선 위의 성분만 남긴 멱영행렬의 합으로 나뉩니다. 이 정리는 어떤 복소 선형사상도 이렇게 "늘이고 줄이는 부분"과 "몇 번 되풀이하면 사라지는 부분"으로 나뉘고, 두 부분이 서로 교환한다는 조건 아래에서 나누는 방법이 하나뿐이라고 말합니다. 만드는 방법은 간단합니다. 일반화된 고유공간 $G_\lambda(T)$마다 그 위에서 $\lambda$를 곱하는 사상이 $S$이고, 남은 것이 $N$입니다.

정작 이 강의에서 힘을 쓰는 것은 (2)입니다. $S$와 $N$이 $T$의 다항식이라서, $T$가 보존하는 것은 $S$와 $N$도 보존합니다. 상수항이 $0$이라는 조건은 더 많은 것을 줍니다. $S = P(T)$에 $T$가 적어도 한 번씩 들어 있으므로, $T$가 큰 공간 $B$를 작은 공간 $A$로 떨어뜨리면 $S$와 $N$도 그렇게 합니다.

(5)는 $T$를 괄호로 작용시켜도 분해가 그대로라는 말입니다. $S$의 고윳값이 $\alpha_k$들이면 $\operatorname{ad}(S)$의 고윳값은 차 $\alpha_k - \alpha_l$입니다. 리 대수의 원소를 선형사상으로 바꿔 보는 길이 여럿이어도 분해가 어긋나지 않는 까닭이 여기에 있습니다.

## 증명

:::idea
고윳값 $\lambda_j$마다 $(X - \lambda_j)^m$으로 나눈 나머지가 $\lambda_j$인 다항식 $P$를 중국인의 나머지 정리로 만들고 $S = P(T)$로 둔다. 유일성은 두 분해의 차가 대각화 가능이면서 멱영사상이라는 데서 나온다.
:::

:::hint
$P$의 상수항을 $0$으로 만들려면, $0$이 고윳값이 아닐 때 $P$가 $X$로 나누어떨어진다는 조건을 하나 더한다. $0$이 고윳값이면 저절로 그렇게 된다.
:::

:::hint
(4)에서는 $v \in G_\lambda(T)$이면 $\varphi(v)$가 $T' - \lambda i_{V'}$의 거듭제곱으로 $0$이 된다는 것을 쓴다.
:::

:::proof
**쓰는 사실.** "교환의 (n)"은 [[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]], "대입의 (n)"은 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]], "서로소의 (n)"은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (n)이다. 합성 기호는 자주 생략한다.

$V = \{0_V\}$이면 모든 사상이 $o$이고 $P = Q = 0$, $r = 0$으로 모두 성립한다. 아래에서 $m \ge 1$이라 하자.

**분해를 만들기.** [[complex-matrices-have-eigenvalues|복소 선형사상의 고윳값]]의 (4)와 (3)에 의해 $T$의 고윳값을 겹치지 않게 늘어놓은 열 $\lambda_1, \dots, \lambda_r$($r \ge 1$)이 있고, $T$의 특성다항식은 $(-1)^m (X - \lambda_1)^{m_1} \cdots (X - \lambda_r)^{m_r}$이며 $m_j \le m$이다. $g_j = (X - \lambda_j)^m$, $f = g_1 \cdots g_r$이라 하면 특성다항식은 $f$를 나누므로 케일리–해밀턴 정리([[invariant-factors-and-minimal-polynomial|불변인자와 최소다항식]]의 (7))와 대입의 (5)의 (iii)에 의해 $f(T) = o$이다.

서로소의 (5)와 [[comaximal-ideals|서로소인 아이디얼]]의 (6)에 의해 아이디얼 $g_1\mathbb{C}[X], \dots, g_r\mathbb{C}[X]$는 쌍마다 서로소이다. $0$이 고윳값이 아니면 $X\mathbb{C}[X]$를 더해도 쌍마다 서로소이다. [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)에 의해 다음을 만족하는 $P$와 $\ell_1, \dots, \ell_r \in \mathbb{C}[X]$가 있다.

- 모든 $j$에서 $g_j$가 $P - \lambda_j$를 나눈다. $0$이 고윳값이 아니면 $X$가 $P$를 나눈다.
- $g_j$는 $\ell_j - 1$을 나누고, $k \ne j$이면 $g_k$는 $\ell_j$를 나눈다.

$0 = \lambda_j$인 $j$가 있으면 $X^m$이 $P$를 나누고 $m \ge 1$이므로, 어느 경우에나 $P$의 상수항은 $0$이다. $Q = X - P$의 상수항도 $0$이다. $S = P(T)$, $N = Q(T) = T - S$로 둔다.

$V_j = \operatorname{Ker} g_j(T) = G_{\lambda_j}(T)$라 하자. $\ell_1 + \cdots + \ell_r - 1$과 $g_j \ell_j$는 쌍마다 서로소인 $g_1, \dots, g_r$로 모두 나누어떨어지므로 $f$로 나누어떨어지고(서로소의 (3)과 (4)의 (ii)), $f(T) = o$이므로
$$
\begin{aligned}
&\ell_1(T) + \cdots + \ell_r(T) = i_V, \\
&g_j(T)\,\ell_j(T) = o
\end{aligned}
$$
이다. 따라서 모든 $v$는 $\ell_j(T)v \in V_j$의 합이고 $V_1 + \cdots + V_r = V$이다. $v_j \in V_j$이고 $\sum_{j=1}^{r} v_j = 0_V$이면 양쪽에 $\ell_k(T)$를 적용한다. $j \ne k$이면 $g_j$가 $\ell_k$를 나누므로 $\ell_k(T)v_j = 0_V$이고, $g_k$가 $\ell_k - 1$을 나누므로 $\ell_k(T)v_k = v_k$이다. 따라서 $v_k = 0_V$이다. 곧 $V$는 $V_1, \dots, V_r$의 내부 직합이다. 이것이 (3)의 (i)이다.

$v \in V_j$이면 $g_j$가 $P - \lambda_j$를 나누므로 $Sv = \lambda_j v$이다. 따라서 $V$는 $S$의 고유벡터들로 생성되고 $S$는 대각화 가능이다(교환의 (1)). $V_j$는 $T$와 $S$에 대하여 불변이고 그 위에서 $N = T - \lambda_j i_V$이므로 $N^m$은 $V_j$에서 $0_V$이다. 모든 $j$에서 그러므로 $N^m = o$이다. $S$와 $N$은 $T$의 다항식이므로 교환한다(대입의 (4)의 (ii)).

**1과 2의 증명.** $S_1$, $N_1$도 (1)의 조건을 만족한다고 하자. $S_1$은 $N_1$과 교환하므로 $T = S_1 + N_1$과 교환하고, 따라서 $T$의 다항식 $S$와 교환한다(대입의 (4)의 (iii)). $N_1$과 $N$도 이렇게 교환한다. $S - S_1 = N_1 - N$에서 왼쪽은 교환의 (4)에 의해 대각화 가능이고 오른쪽은 교환의 (5)의 (ii)에 의해 멱영사상이다. 교환의 (5)의 (i)에 의해 둘은 $o$이다. 그래서 $S_1 = S$, $N_1 = N$이고 (1)이 성립하며, 위의 $P$, $Q$가 (2)의 다항식이다.

(2)의 (i)은 대입의 (4)의 (iii)이다. (ii) $A \subseteq B$이므로 $B$는 $T$-불변이고, 따라서 모든 $k \ge 1$과 $v \in B$에서 $T^k v = T(T^{k-1}v) \in A$이다. $P$와 $Q$의 상수항이 $0$이므로 $Sv$와 $Nv$는 이런 벡터의 일차결합이다(대입의 (2)).

**3의 증명.** (i)은 보였다. (ii) $(T - \lambda i_V)^k v = 0_V$라 하고 $v = \sum_{j=1}^{r} v_j$($v_j \in V_j$)로 쓴다. $V_j$는 $T$-불변이므로 $(T - \lambda i_V)^k v_j \in V_j$이고 그 합이 $0_V$이므로 각각 $0_V$이다. $\lambda_j \ne \lambda$이면 $(X - \lambda)^k$와 $g_j$는 서로소이므로(서로소의 (5)) $a(X - \lambda)^k + cg_j = 1$인 $a, c \in \mathbb{C}[X]$가 있고(서로소의 (1)), $T$를 대입해 $v_j$에 적용하면 $v_j = 0_V$이다. 따라서 $\lambda$가 고윳값이 아니면 $v = 0_V$이고, $\lambda = \lambda_j$이면 $v = v_j$이다. 어느 경우에나 $Sv = \lambda v$이다. 거꾸로 $Sv = \lambda v$라 하고 $v = \sum_{j=1}^{r} v_j$로 쓰면 $\sum_{j=1}^{r} (\lambda_j - \lambda)v_j = 0_V$이므로 $\lambda_j \ne \lambda$인 $j$에서 $v_j = 0_V$이다. 따라서 $v = 0_V$이거나 $\lambda = \lambda_j$이고 $v \in V_j = G_\lambda(T)$이다. 고윳값이 같은 것은 다음과 같다. $G_\lambda(T) \ne \{0_V\}$이면 방금 본 것에 의해 $\lambda$는 $T$의 고윳값이고, $\lambda$가 $T$의 고윳값이면 고유벡터가 $G_\lambda(T)$에 있다.

(iii) $T$가 멱영사상이면 $o + T$가 (1)의 조건을 만족하는 분해이므로 $S = o$이다. $S = o$이면 $S$의 고윳값은 $0$뿐이므로 $T$도 그렇다. $T$에 $0$이 아닌 고윳값이 없으면 (i)에 의해 $V = G_0(T)$이고 $T^m = o$이다. $T$가 대각화 가능이면 $T + o$가 분해이므로 $N = o$이고, $N = o$이면 $T = S$이다.

**4의 증명.** $v \in G_{\lambda_j}(T)$이면 대입의 (8)의 (i)에 의해
$$
\begin{aligned}
&(T' - \lambda_j i_{V'})^m \varphi(v) \\
&= \varphi\bigl((T - \lambda_j i_V)^m v\bigr) = 0_{V'}
\end{aligned}
$$
이다. $T'$에 대한 (3)의 (ii)에 의해 $S'\varphi(v) = \lambda_j \varphi(v) = \varphi(Sv)$이다. $V$는 $G_{\lambda_j}(T)$들의 합이므로 $S'\varphi = \varphi S$이고, $N' = T' - S'$, $N = T - S$이므로 $N'\varphi = \varphi N$이다.

$W$가 $T$-불변이면 $\varphi$로 포함 $W \to V$를 잡는다. $T|_W$의 두 부분을 $S_W$, $N_W$라 하면 모든 $w \in W$에서 $S_W w = Sw$이고 $N_W w = Nw$이다. 따라서 $Sw, Nw \in W$이고 $S_W = S|_W$, $N_W = N|_W$이다. $V/W$에는 표준 사상 $\pi : V \to V/W$([[quotient-module|몫가군]])를 쓴다. $T$가 유도하는 사상의 두 부분을 $S'$, $N'$이라 하면 $S'(v + W) = Sv + W$, $N'(v + W) = Nv + W$이므로 이 둘은 $S$, $N$이 유도하는 사상이다.

**5의 증명.** (i) $S$가 대각화 가능이면 $Sb_k = \alpha_k b_k$인 기저가 있다. $E_{k,l}$은 [[dual-space|쌍대공간과 쌍대기저]]의 (1)에 의해 정해진다. $SE_{k,l}$과 $E_{k,l}S$는 $j \ne l$인 $b_j$를 $0_V$로 보내고 $b_l$을 각각 $\alpha_k b_k$와 $\alpha_l b_k$로 보내므로
$$
[S, E_{k,l}] = (\alpha_k - \alpha_l)E_{k,l}
$$
이다. $R \in L(V, V)$이고 $Rb_l = \sum_{k=1}^{m} c_{k,l} b_k$이면 $R$와 $\sum_{k=1}^{m} \sum_{l=1}^{m} c_{k,l} E_{k,l}$은 기저에서 같으므로 같다. 곧 $E_{k,l}$ 전체는 $L(V, V)$를 생성한다. 모든 $E_{k,l}$은 $o$가 아니므로 $\operatorname{ad}(S)$의 고유벡터이고, 교환의 (1)에 의해 $\operatorname{ad}(S)$는 대각화 가능이다.

(ii) $\operatorname{ad}$는 선형이므로 $\operatorname{ad}(T) = \operatorname{ad}(S) + \operatorname{ad}(N)$이다. $\operatorname{ad}(S)$는 (i)에 의해 대각화 가능이고, $\operatorname{ad}(N)$은 [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]]의 (2)에 의해 멱영사상이며, $[\operatorname{ad}(S), \operatorname{ad}(N)] = \operatorname{ad}([S, N]) = \operatorname{ad}(o) = o$이므로 둘은 교환한다([[lie-algebra|리 대수]]의 (9)의 (ii)). (1)의 유일성을 쓴다.
:::

## 예시와 반례

:::example[두 부분과 다항식을 직접 구하기]
$\mathbb{C}^3$ 위에서
$$
T = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}
$$
이 정하는 사상의 대각화 가능 부분은 $\operatorname{diag}(2, 2, 3)$, 멱영 부분은 $(1, 2)$ 성분만 $1$인 행렬이 정하는 사상입니다. 둘은 교환합니다. 다항식 $P$는 $(X - 2)^2$으로 나눈 나머지가 $2$이고, $X - 3$으로 나눈 나머지가 $3$이고, $X$로 나누어떨어지면 됩니다. $P = 2 + (X - 2)^2(c + dX)$로 놓고 $P(3) = 3$, $P(0) = 0$을 풀면 $c + 3d = 1$, $4c = -2$이므로 $c = -1/2$, $d = 1/2$이고
$$
P = 2 + \tfrac{1}{2}(X - 2)^2(X - 1)
$$
입니다.
:::

:::example[스칼라 사상과 멱영사상의 합]
$T = \lambda i_V + N$이고 $N$이 멱영사상이면 $\lambda i_V$는 모든 사상과 교환하므로 이것이 $T$의 조르당–슈발레 분해입니다. $T$의 고윳값은 $V \ne \{0_V\}$일 때 $\lambda$ 하나이고 $G_\lambda(T) = V$입니다. $\operatorname{ad}(\lambda i_V) = o$이므로 (5)에 의해 $\operatorname{ad}(T) = \operatorname{ad}(N)$은 멱영사상입니다. $T$가 멱영사상이 아니어도 $\operatorname{ad}(T)$는 멱영사상일 수 있습니다.
:::

:::counterexample[교환한다는 조건을 빼면 나누는 방법이 하나가 아니다]
$\mathbb{C}^2$에서 $T = \operatorname{diag}(1, 2)$는 대각화 가능이므로 $T = T + o$가 조르당–슈발레 분해입니다. 한편 $E$가 $(1, 2)$ 성분만 $1$인 행렬이면 $T - E$의 고윳값은 $1$, $2$로 서로 다르므로 $T - E$는 대각화 가능이고 $E$는 멱영입니다. $T = (T - E) + E$도 대각화 가능한 것과 멱영인 것의 합이지만 둘이 교환하지 않습니다. $TE = E$이고 $ET = 2E$입니다.
:::

:::counterexample[위삼각행렬의 대각성분만 남긴 것은 대각화 가능 부분이 아닐 수 있다]
$$
T = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}
$$
는 고윳값이 $1$, $2$로 서로 다르므로 대각화 가능이고 멱영 부분은 $O$입니다. 대각성분만 남긴 $\operatorname{diag}(1, 2)$와 나머지의 합은 (1)의 분해가 아닙니다. 두 행렬이 교환하지 않기 때문입니다.
:::

## 확인 질문

:::check[$T$와 $T'$이 교환하면 $T + T'$의 대각화 가능 부분은 두 대각화 가능 부분의 합인가?]
그렇습니다. (2)의 (i)을 두 번 쓰면 $S$, $N$, $S'$, $N'$은 모두 서로 교환합니다. 교환하는 대각화 가능 사상의 합 $S + S'$은 대각화 가능이고 교환하는 멱영사상의 합 $N + N'$은 멱영사상이며 둘은 교환하므로, (1)의 유일성에 의해 이것이 $T + T'$의 분해입니다. 교환하지 않으면 성립하지 않습니다. $2 \times 2$ 행렬 $E_{1,2}$와 $E_{2,1}$은 대각화 가능 부분이 $O$이지만 그 합은 제곱하면 $I_2$가 되는 대각화 가능한 행렬입니다.
:::

:::check[(2)의 (ii)에서 다항식의 상수항이 $0$이라는 것을 어디에 썼는가?]
$P$에 상수항 $c$가 있으면 $P(T)v$에 $cv$가 들어 있는데, $v \in B$라고 해서 $v \in A$는 아닙니다. 예컨대 $T = o$, $A = \{0_V\}$, $B = V \ne \{0_V\}$이면 $T$는 $B$를 $A$로 보내지만 $i_V$는 그렇지 않습니다. $S = P(o) = o$가 되려면 상수항이 없어야 합니다.
:::
