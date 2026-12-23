---
title: 타블로의 행 안정자와 열 안정자, 열 부호 합
title_en: Row and column stabilizers of a tableau and the signed column sum
aliases: [행 안정자, 열 안정자, 행 부분군, 열 부분군, 열 부호 합, row stabilizer, column stabilizer, row group, column group, column antisymmetrizer, signed column sum]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 타블로의 행마다 글자를 그 행 안에서만 옮기는 치환의 군과 열마다 그렇게 하는 치환의 군을 정한다. 대칭군의 표현이 있으면 열 안정자의 원소를 부호를 붙여 모두 더한 선형사상을 얻고, 이 사상은 열 안정자가 부호로 작용하는 벡터 전체의 공간 위로 간다. 같은 열의 두 글자를 바꾸어도 변하지 않는 벡터는 이 사상으로 0 이 된다.
requires: [finite-set, injective-surjective-bijective, function-composition, inverse-function, integer-partition, young-diagram, standard-young-tableau, words-with-prescribed-letter-counts, factorial-from-zero, finite-product, symmetric-group, subgroup, cycle-permutation, sign-of-a-permutation, stabilizer-and-fixed-points, young-permutation-representation, complex-field, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, matrices-and-linear-maps-over-a-field, linear-maps-over-a-field, span-and-independence-over-a-field, sum-over-a-finite-set-in-an-abelian-group, complex-inner-product-space, complex-adjoint-map, invariant-inner-product, permutation-representation]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.3.1. Horizontal and vertical permutations, Definition 5.3.1 (pp.272–273); 5.3.2. Row-equivalence and column-equivalence, Proposition 5.3.5 (p.274); 5.3.4. The symmetric group acts on tableaux and tabloids, Proposition 5.3.12 (p.279); 5.5.1. Row symmetrizers and column antisymmetrizers, Definition 5.5.1 (p.296), Proposition 5.5.5, Corollary 5.5.6, Proposition 5.5.7 (p.299), Proposition 5.5.9 (p.301), Proposition 5.5.10 (p.302), Proposition 5.5.11 (pp.302–303)"
    checked: original
    note: "출처는 행 부분군과 열 부분군을 R(T), C(T) 로 쓰고, 열 안정자의 부호 합을 군환의 원소로 정의하여 'column antisymmetrizer' 라 부른다. 이 항목의 ϰ_t 는 그 원소가 표현공간 V 위에 주는 선형사상이다. (1)의 R_t ∩ C_t = {e} 는 Proposition 5.3.5 (a), 원소의 개수는 Proposition 5.5.7, (2)는 Proposition 5.3.12 (c)와 Proposition 5.5.11, (3)은 Proposition 5.5.5 (b)와 Corollary 5.5.6 (b)에 해당한다. (5)의 호환에 관한 말은 Proposition 5.5.9 (a)이다. Proposition 5.5.10 은 원소마다 역원으로 바꾸는 사상이 이 합을 고정한다는 것으로, (6)의 증명의 계산과 같다. Definition 5.3.1 다음의 예(p.273)는 모양이 (3, 2) 인 타블로의 행 부분군과 열 부분군이 원소를 12 개, 4 개 갖는다고 적는다. 예시 '$\\lambda = (3, 2)$인 타블로 하나'와 모양과 계산이 같고 글자를 놓은 자리가 다르다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.12 Representations of Sn (p.58)"
    checked: original
    note: "출처는 1, …, n 을 행마다 왼쪽부터 차례로 채운 타블로에서 'row subgroup' P_λ 와 'column subgroup' Q_λ 를 정하고 P_λ ∩ Q_λ = {1} 이라고 적는다. 열 부분군의 부호 합은 |Q_λ| 로 나눈 꼴 b_λ 로 쓴다."
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "2.1. Skew tableaux and skew Specht modules (p.3)"
    checked: original
    note: "출처는 기운 영 그림의 타블로 t 에서 행마다, 열마다 글자의 집합을 그대로 두는 치환의 부분군을 R(t), C(t) 로 쓴다. μ = ∅ 이면 이 항목의 R_t, C_t 와 같은 집합이다. 출처의 대칭군은 오른쪽에서 작용한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\lambda$는 $n$의 분할이며 $t$는 $\lambda$-타블로이다. 곧 $t : [\lambda] \to \{1, \dots, n\}$은 전단사이다. 수의 분할은 [[integer-partition|수의 분할과 합성열]], 영 그림 $[\lambda]$와 켤레 분할 $\lambda'$, 칸 $(i, j)$의 행과 열을 맞바꾼 $c^T = (j, i)$는 [[young-diagram|영 그림과 켤레 분할]], 타블로와 $S_n$의 작용 $\sigma \cdot t = \sigma \circ t$는 [[standard-young-tableau|표준 영 타블로와 그 개수]]의 것이다. $S_n$과 그 항등원 $e$는 [[symmetric-group|대칭군]], 부호 $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]], 호환 $(x\ y)$는 [[cycle-permutation|순환치환]]의 것이다. 단어의 집합 $X_\alpha$와 그 위의 작용 $\sigma \cdot f = f \circ \sigma^{-1}$, 영 부분군 $S_\alpha$는 [[young-permutation-representation|영 부분군과 순열 표현]]의 것이다. 표현은 [[representation-of-a-group|군의 표현]], 불변 부분공간과 부분표현은 [[subrepresentation|부분표현]], 얽힘 사상은 [[intertwining-map|얽힘 사상과 표현의 동형]], $L(V, V)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $m!$은 [[factorial-from-zero|0부터의 계승]]의 것이고, 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

**행 번호와 열 번호.** $x \in \{1, \dots, n\}$에 대하여 $t^{-1}(x) = (i, j)$일 때 $\operatorname{row}_t(x) = i$, $\operatorname{col}_t(x) = j$로 쓴다. $\operatorname{row}_t(x)$는 글자 $x$가 있는 행의 번호, $\operatorname{col}_t(x)$는 열의 번호이다.

**행 안정자와 열 안정자.**
$$
\begin{aligned}
R_t &= \{\sigma \in S_n : \operatorname{row}_t \circ \sigma = \operatorname{row}_t\}, \\
C_t &= \{\sigma \in S_n : \operatorname{col}_t \circ \sigma = \operatorname{col}_t\}
\end{aligned}
$$
를 $t$의 **행 안정자**(row stabilizer), **열 안정자**(column stabilizer)라 한다. 곧 $\sigma \in R_t$인 것은 정확히 모든 글자 $x$에서 $\sigma(x)$가 $t$에서 $x$와 같은 행에 있을 때이고, $C_t$는 열에 대하여 그렇다.

**열 부호 합.** $(V, \rho)$가 $S_n$의 표현이면
$$
\varkappa_t = \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\,\rho(\pi) \in L(V, V)
$$
를 $t$의 **열 부호 합**(signed column sum)이라 한다. $\varkappa_t$는 표현 $(V, \rho)$에 따라 달라지는 선형사상이다. 어느 표현에서 쓰는지 밝혀야 할 때는 "$V$ 위의 $\varkappa_t$"라 한다.

다음이 성립한다. $(V, \rho)$는 $S_n$의 표현이다.

1. (단어와 안정자) $\operatorname{row}_t \in X_\lambda$이고 $\operatorname{col}_t \in X_{\lambda'}$이다. $R_t$는 $S_n$이 $X_\lambda$에 작용할 때의 $\operatorname{row}_t$의 안정자이고 $S_n$에서 영 부분군 $S_\lambda$와 켤레이다. $C_t$는 $X_{\lambda'}$에 작용할 때의 $\operatorname{col}_t$의 안정자이고 $S_{\lambda'}$과 켤레이다. $k = \ell(\lambda)$, $m = \lambda_1$이라 하면
   $$
   \begin{aligned}
   |R_t| &= \lambda_1!\, \lambda_2! \cdots \lambda_k!, \\
   |C_t| &= \lambda'_1!\, \lambda'_2! \cdots \lambda'_m!
   \end{aligned}
   $$
   이다. 또 $R_t \cap C_t = \{e\}$이다.
2. (타블로를 옮기기) $\sigma \in S_n$이면
   $$
   \begin{gathered}
   \sigma \cdot \operatorname{row}_t = \operatorname{row}_{\sigma \circ t}, \\
   \sigma \cdot \operatorname{col}_t = \operatorname{col}_{\sigma \circ t}, \\
   R_{\sigma \circ t} = \sigma R_t \sigma^{-1}, \\
   C_{\sigma \circ t} = \sigma C_t \sigma^{-1}
   \end{gathered}
   $$
   이고, $V$ 위에서 $\rho(\sigma) \circ \varkappa_t \circ \rho(\sigma)^{-1} = \varkappa_{\sigma \circ t}$이다.
3. (열 안정자의 원소를 곱하기) $\pi \in C_t$이면
   $$
   \begin{aligned}
   \rho(\pi) \circ \varkappa_t &= \varkappa_t \circ \rho(\pi) \\
   &= \operatorname{sgn}(\pi)\,\varkappa_t
   \end{aligned}
   $$
   이다. $\varkappa_t \circ \varkappa_t = |C_t|\,\varkappa_t$이다.
4. (얽힘 사상과 부분표현) $\varphi : V \to W$가 $(V, \rho)$에서 $S_n$의 표현 $(W, \rho')$으로의 얽힘 사상이면, 모든 $v \in V$에서 $\varphi(\varkappa_t v) = \varkappa_t \varphi(v)$이다. 왼쪽은 $V$ 위의, 오른쪽은 $W$ 위의 $\varkappa_t$이다. $U$가 $V$의 $S_n$-불변 부분공간이면 $u \in U$에서 $\varkappa_t u \in U$이고, $U$ 위의 $\varkappa_t$는 $V$ 위의 $\varkappa_t$를 $U$로 제한한 것이다.
5. ($0$이 되는 벡터) $x$, $y$가 $t$의 같은 열에 있는 서로 다른 두 글자이면 $(x\ y) \in C_t$이다. $\tau$가 $C_t$의 원소인 호환이고 $\rho(\tau)v = v$이면 $\varkappa_t v = 0_V$이다.
6. (수반사상) $\langle \cdot, \cdot \rangle$이 $V$ 위의 $S_n$-불변 복소 내적([[invariant-inner-product|불변 내적]])이면 모든 $v, w \in V$에서 $\langle \varkappa_t v, w \rangle = \langle v, \varkappa_t w \rangle$이다. 곧 이 내적에 관한 [[complex-adjoint-map|수반사상]]은 $\varkappa_t^* = \varkappa_t$이다.
7. (상)
   $$
   \begin{aligned}
   &\{\varkappa_t v : v \in V\} \\
   &\quad = \{v \in V : \text{모든 } \pi \in C_t \text{에서} \\
   &\qquad \rho(\pi)v = \operatorname{sgn}(\pi)v\}
   \end{aligned}
   $$
   이다.
8. (전치) $c \in [\lambda]$에서 $t'(c^T) = t(c)$인 함수 $t' : [\lambda'] \to \{1, \dots, n\}$은 $\lambda'$-타블로이다. $t'$을 $t$의 **전치**(transpose)라 한다. $\operatorname{row}_{t'} = \operatorname{col}_t$, $\operatorname{col}_{t'} = \operatorname{row}_t$이고 $R_{t'} = C_t$, $C_{t'} = R_t$이며 $(t')' = t$이다. 따라서 $V$ 위의 $\varkappa_{t'}$은 $\sum_{\pi \in R_t} \operatorname{sgn}(\pi)\rho(\pi)$이다.
:::

:::english
Let $n$ be a natural number, $\lambda$ a partition of $n$ and $t$ a $\lambda$-tableau; that is, $t : [\lambda] \to \{1, \dots, n\}$ is a bijection. Integer partitions, the Young diagram $[\lambda]$, the conjugate partition $\lambda'$ and the cell $c^T = (j, i)$ obtained from $c = (i, j)$ by exchanging row and column are as in their entries; tableaux and the action $\sigma \cdot t = \sigma \circ t$ of $S_n$ are as in the entry on standard Young tableaux. $S_n$ with identity $e$, the sign $\operatorname{sgn}$ and transpositions $(x\ y)$ are as in their entries. The set of words $X_\alpha$ with the action $\sigma \cdot f = f \circ \sigma^{-1}$ and the Young subgroup $S_\alpha$ are as in the entry on Young subgroups. Representations, invariant subspaces and subrepresentations, intertwining maps, $L(V, V)$ and sums over finite sets are as in their entries. $m!$ is the factorial starting from $0$, and real numbers written in place of complex numbers are read by the convention (3) of the entry on the field of complex numbers.

**Row and column numbers.** For $x \in \{1, \dots, n\}$ with $t^{-1}(x) = (i, j)$ we write $\operatorname{row}_t(x) = i$ and $\operatorname{col}_t(x) = j$. So $\operatorname{row}_t(x)$ is the number of the row containing the entry $x$, and $\operatorname{col}_t(x)$ is the number of its column.

**Row and column stabilizers.** We call
$$
\begin{aligned}
R_t &= \{\sigma \in S_n : \operatorname{row}_t \circ \sigma = \operatorname{row}_t\}, \\
C_t &= \{\sigma \in S_n : \operatorname{col}_t \circ \sigma = \operatorname{col}_t\}
\end{aligned}
$$
the **row stabilizer** and the **column stabilizer** of $t$. That is, $\sigma \in R_t$ exactly when, for every entry $x$, $\sigma(x)$ lies in the same row of $t$ as $x$; and $C_t$ is the same for columns.

**Signed column sum.** If $(V, \rho)$ is a representation of $S_n$, we call
$$
\varkappa_t = \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\,\rho(\pi) \in L(V, V)
$$
the **signed column sum** of $t$. $\varkappa_t$ is a linear map that depends on the representation $(V, \rho)$. When it must be made clear which representation is used, we say "$\varkappa_t$ on $V$".

The following hold. Let $(V, \rho)$ be a representation of $S_n$.

1. (Words and stabilizers) $\operatorname{row}_t \in X_\lambda$ and $\operatorname{col}_t \in X_{\lambda'}$. $R_t$ is the stabilizer of $\operatorname{row}_t$ for the action of $S_n$ on $X_\lambda$, and it is conjugate in $S_n$ to the Young subgroup $S_\lambda$. $C_t$ is the stabilizer of $\operatorname{col}_t$ for the action on $X_{\lambda'}$, and it is conjugate to $S_{\lambda'}$. With $k = \ell(\lambda)$ and $m = \lambda_1$ we have
   $$
   \begin{aligned}
   |R_t| &= \lambda_1!\, \lambda_2! \cdots \lambda_k!, \\
   |C_t| &= \lambda'_1!\, \lambda'_2! \cdots \lambda'_m!.
   \end{aligned}
   $$
   Moreover $R_t \cap C_t = \{e\}$.
2. (Moving the tableau) If $\sigma \in S_n$, then
   $$
   \begin{gathered}
   \sigma \cdot \operatorname{row}_t = \operatorname{row}_{\sigma \circ t}, \\
   \sigma \cdot \operatorname{col}_t = \operatorname{col}_{\sigma \circ t}, \\
   R_{\sigma \circ t} = \sigma R_t \sigma^{-1}, \\
   C_{\sigma \circ t} = \sigma C_t \sigma^{-1},
   \end{gathered}
   $$
   and $\rho(\sigma) \circ \varkappa_t \circ \rho(\sigma)^{-1} = \varkappa_{\sigma \circ t}$ on $V$.
3. (Multiplying by elements of the column stabilizer) If $\pi \in C_t$, then
   $$
   \begin{aligned}
   \rho(\pi) \circ \varkappa_t &= \varkappa_t \circ \rho(\pi) \\
   &= \operatorname{sgn}(\pi)\,\varkappa_t.
   \end{aligned}
   $$
   We have $\varkappa_t \circ \varkappa_t = |C_t|\,\varkappa_t$.
4. (Intertwining maps and subrepresentations) If $\varphi : V \to W$ is an intertwining map from $(V, \rho)$ to a representation $(W, \rho')$ of $S_n$, then $\varphi(\varkappa_t v) = \varkappa_t \varphi(v)$ for every $v \in V$. The left side uses $\varkappa_t$ on $V$ and the right side uses $\varkappa_t$ on $W$. If $U$ is an $S_n$-invariant subspace of $V$, then $\varkappa_t u \in U$ for $u \in U$, and $\varkappa_t$ on $U$ is the restriction to $U$ of $\varkappa_t$ on $V$.
5. (Vectors sent to $0$) If $x$ and $y$ are two distinct entries in the same column of $t$, then $(x\ y) \in C_t$. If $\tau$ is a transposition in $C_t$ and $\rho(\tau)v = v$, then $\varkappa_t v = 0_V$.
6. (Adjoint) If $\langle \cdot, \cdot \rangle$ is an $S_n$-invariant complex inner product on $V$, then $\langle \varkappa_t v, w \rangle = \langle v, \varkappa_t w \rangle$ for all $v, w \in V$. That is, the adjoint for this inner product is $\varkappa_t^* = \varkappa_t$.
7. (Image)
   $$
   \begin{aligned}
   &\{\varkappa_t v : v \in V\} \\
   &\quad = \{v \in V : \rho(\pi)v = \operatorname{sgn}(\pi)v \\
   &\qquad\quad \text{for all } \pi \in C_t\}.
   \end{aligned}
   $$
8. (Transpose) The function $t' : [\lambda'] \to \{1, \dots, n\}$ with $t'(c^T) = t(c)$ for $c \in [\lambda]$ is a $\lambda'$-tableau. We call $t'$ the **transpose** of $t$. We have $\operatorname{row}_{t'} = \operatorname{col}_t$, $\operatorname{col}_{t'} = \operatorname{row}_t$, $R_{t'} = C_t$, $C_{t'} = R_t$ and $(t')' = t$. Hence $\varkappa_{t'}$ on $V$ is $\sum_{\pi \in R_t} \operatorname{sgn}(\pi)\rho(\pi)$.
:::

## 직관

타블로 $t$는 $1$부터 $n$까지를 칸에 한 번씩 적은 것입니다. $R_t$의 치환은 글자를 자기 행 안에서만 섞고, $C_t$의 치환은 자기 열 안에서만 섞습니다. 행도 바꾸지 않고 열도 바꾸지 않으면 칸이 그대로이므로 두 군에 함께 드는 치환은 $e$뿐입니다.

$\varkappa_t$는 "열 안에서 부호를 붙여 고르게 섞는" 연산입니다. 벡터 $v$에 $C_t$의 원소를 모두 작용시키고 짝치환이면 더하고 홀치환이면 뺍니다. 결과는 같은 열의 두 글자를 바꾸면 부호가 바뀌는 벡터가 됩니다. (7)은 그런 벡터가 정확히 $\varkappa_t$의 상이라는 말입니다. 처음부터 두 글자를 바꾸어도 그대로인 벡터는 바뀐 것과 바뀌지 않은 것이 서로 지워져 $0$이 됩니다. (5)입니다. 행렬식에서 같은 행이 둘이면 값이 $0$인 것과 같은 까닭입니다.

이 연산을 치환들의 형식적인 합으로 적는 책도 있습니다. 여기서는 언제나 어떤 표현공간 위의 선형사상으로 씁니다. 그래서 같은 $t$에서도 표현이 다르면 다른 사상이고, 얽힘 사상이 이들을 이어 줍니다. (4)입니다.

## 증명

:::idea
행 번호와 열 번호는 글자의 개수가 정해진 단어이고, $R_t$와 $C_t$는 그 안정자이다. $\varkappa_t$에 관한 등식은 모두 유한군 위의 합에서 합의 첨자를 전단사로 바꾸고 부호가 준동형이라는 것을 쓰면 나온다.
:::

:::hint
$\sigma \circ t$에서 글자 $x$는 어느 칸에 있는가? $t$에서 그 칸에 있던 글자는 무엇인가?
:::

:::hint
$\pi \in C_t$이면 $\pi_1$에 $\pi\pi_1$을 대응시키는 것은 $C_t$에서 $C_t$로의 전단사이다. $\operatorname{sgn}(\pi_1)$을 $\operatorname{sgn}(\pi\pi_1)$로 나타내어 본다.
:::

:::hint
$\rho(\tau)v = v$이면 $\varkappa_t v$를 $\varkappa_t \rho(\tau) v$로 써도 된다. (3)을 쓰면 무엇이 되는가?
:::

:::proof
**(1)의 증명.** $n \ge 1$이므로 $k \ge 1$, $m \ge 1$이다. $\operatorname{row}_t$의 값은 $1$ 이상 $k$ 이하이고, 값이 $i$인 글자는 $[\lambda]$의 $i$행의 칸에 있는 것이므로 $\lambda_i$개이다(영 그림과 켤레 분할의 (1)). 따라서 $\operatorname{row}_t \in X_\lambda$이다. $\operatorname{col}_t$의 값은 $1$ 이상 $\lambda_1 = \ell(\lambda')$ 이하이고, $j$열의 칸은 영 그림과 켤레 분할의 (3)에 의해 $\lambda'_j$개이므로 $\operatorname{col}_t \in X_{\lambda'}$이다. 영 부분군과 순열 표현의 (2)에 의해 $R_t$와 $C_t$는 두 단어의 안정자이고 부분군이다. 같은 항목의 (1), (2)에 의해 이들은 $S_\lambda$, $S_{\lambda'}$과 켤레이고 원소의 개수는 진술의 것이다. $\sigma \in R_t \cap C_t$이면 모든 $x$에서 $\sigma(x)$와 $x$는 행과 열이 모두 같으므로 $t^{-1}(\sigma(x)) = t^{-1}(x)$이고, $\sigma(x) = x$이다.

**(2)의 증명.** $(\sigma \circ t)^{-1}(x) = t^{-1}(\sigma^{-1}(x))$이므로 $\operatorname{row}_{\sigma \circ t} = \operatorname{row}_t \circ \sigma^{-1} = \sigma \cdot \operatorname{row}_t$이고 열도 같다. [[stabilizer-and-fixed-points|안정자와 고정점]]의 (3)에 의해 $R_{\sigma \circ t} = \sigma R_t \sigma^{-1}$, $C_{\sigma \circ t} = \sigma C_t \sigma^{-1}$이다. $\pi$를 $\sigma\pi\sigma^{-1}$로 보내는 것은 $C_t$에서 $C_{\sigma \circ t}$로의 전단사이고 $\operatorname{sgn}(\sigma\pi\sigma^{-1}) = \operatorname{sgn}(\pi)$이므로, 아벨군 값의 유한집합 위의 합의 (3)과 (6)의 (iii)에 의해
$$
\begin{aligned}
&\rho(\sigma) \circ \varkappa_t \circ \rho(\sigma)^{-1} \\
&\quad = \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\,\rho(\sigma\pi\sigma^{-1}) \\
&\quad = \sum_{\pi_1 \in C_{\sigma \circ t}} \operatorname{sgn}(\pi_1)\,\rho(\pi_1) = \varkappa_{\sigma \circ t}
\end{aligned}
$$
이다.

**(3)의 증명.** $\pi \in C_t$라 하자. $\operatorname{sgn}(\pi)\operatorname{sgn}(\pi) = 1$이므로 $\pi_1 \in C_t$에서 $\operatorname{sgn}(\pi_1) = \operatorname{sgn}(\pi)\operatorname{sgn}(\pi\pi_1)$이다. $\pi_1$을 $\pi\pi_1$로 보내는 것은 $C_t$에서 $C_t$로의 전단사이므로
$$
\begin{aligned}
&\rho(\pi) \circ \varkappa_t \\
&\quad = \sum_{\pi_1 \in C_t} \operatorname{sgn}(\pi_1)\,\rho(\pi\pi_1) \\
&\quad = \operatorname{sgn}(\pi) \sum_{\pi_1 \in C_t} \operatorname{sgn}(\pi\pi_1)\,\rho(\pi\pi_1) \\
&\quad = \operatorname{sgn}(\pi)\,\varkappa_t
\end{aligned}
$$
이다. $\pi_1$을 $\pi_1\pi$로 보내는 전단사를 쓰면 $\varkappa_t \circ \rho(\pi) = \operatorname{sgn}(\pi)\varkappa_t$를 얻는다. 따라서
$$
\begin{aligned}
\varkappa_t \circ \varkappa_t &= \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\,\rho(\pi) \circ \varkappa_t \\
&= \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\operatorname{sgn}(\pi)\,\varkappa_t \\
&= |C_t|\,\varkappa_t
\end{aligned}
$$
이다.

**(4)의 증명.** $\varphi$는 선형이고 모든 $\pi$에서 $\varphi(\rho(\pi)v) = \rho'(\pi)\varphi(v)$이므로, $\varkappa_t v = \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\rho(\pi)v$에 $\varphi$를 적용하면 $\varkappa_t\varphi(v)$이다. $U$가 $S_n$-불변이면 $u \in U$를 $u$로 보내는 함수 $U \to V$는 얽힘 사상이므로([[intertwining-map|얽힘 사상과 표현의 동형]]의 (2)의 (iii)) 앞의 말을 여기에 쓴다.

**(5)의 증명.** $(x\ y)$는 $x$와 $y$를 바꾸고 나머지를 고정하며 $\operatorname{col}_t(x) = \operatorname{col}_t(y)$이므로 $C_t$의 원소이다. $\tau \in C_t$가 호환이고 $\rho(\tau)v = v$이면 $\operatorname{sgn}(\tau) = -1$이고 (3)에 의해
$$
\varkappa_t v = \varkappa_t \rho(\tau) v = -\varkappa_t v
$$
이다. $2\varkappa_t v = 0_V$이고 $\mathbb{C}$에서 $2 \ne 0$이므로 $\varkappa_t v = 0_V$이다.

**(6)의 증명.** 내적이 불변이므로 $\langle \rho(\pi)v, w \rangle = \langle v, \rho(\pi^{-1})w \rangle$이고, $\operatorname{sgn}(\pi)$는 실수이며 $\operatorname{sgn}(\pi) = \operatorname{sgn}(\pi^{-1})$이다. 내적은 각 자리에서 합을 합으로 보내므로
$$
\begin{aligned}
&\langle \varkappa_t v, w \rangle \\
&\quad = \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\langle \rho(\pi)v, w \rangle \\
&\quad = \sum_{\pi \in C_t} \operatorname{sgn}(\pi^{-1})\langle v, \rho(\pi^{-1})w \rangle \\
&\quad = \langle v, \varkappa_t w \rangle
\end{aligned}
$$
이다. 마지막 등식은 $\pi$를 $\pi^{-1}$로 보내는 $C_t$에서 $C_t$로의 전단사로 첨자를 바꾼 것이다. 수반사상은 이 등식을 만족하는 하나뿐인 사상이므로 $\varkappa_t^* = \varkappa_t$이다.

**(7)의 증명.** $w = \varkappa_t v$이면 (3)에 의해 모든 $\pi \in C_t$에서 $\rho(\pi)w = \operatorname{sgn}(\pi)w$이다. 거꾸로 $v$가 오른쪽 집합의 원소이면
$$
\varkappa_t v = \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\operatorname{sgn}(\pi)v = |C_t|\,v
$$
이고 $|C_t| \ne 0$이므로 $v = \varkappa_t\bigl(|C_t|^{-1}v\bigr)$이다.

**(8)의 증명.** 영 그림과 켤레 분할의 (3)의 (i)에 의해 $c$를 $c^T$로 보내는 것은 $[\lambda]$에서 $[\lambda']$으로의 전단사이므로 $t'$은 전단사이고 $\lambda'$-타블로이다. $t(i, j) = x$이면 $t'(j, i) = x$이므로 $\operatorname{row}_{t'}(x) = j = \operatorname{col}_t(x)$이고 $\operatorname{col}_{t'}(x) = i = \operatorname{row}_t(x)$이다. 나머지는 정의에서 나온다.
:::

## 예시와 반례

:::example[$\lambda = (3, 2)$인 타블로 하나]
$$
t = \begin{array}{ccc} 1 & 3 & 5 \\ 2 & 4 & \end{array}
$$
라 합시다. $\operatorname{row}_t$를 단어로 적으면 $12121$이고 $\operatorname{col}_t$는 $11223$입니다. $R_t$는 $\{1, 3, 5\}$와 $\{2, 4\}$를 각각 자신으로 보내는 치환 전체이므로 원소가 $3! \cdot 2! = 12$개이고, $C_t = \{e, (1\ 2), (3\ 4), (1\ 2)(3\ 4)\}$입니다. 따라서 어느 표현에서든
$$
\begin{aligned}
\varkappa_t = {}&\rho(e) - \rho((1\ 2)) - \rho((3\ 4)) \\
&+ \rho((1\ 2)(3\ 4))
\end{aligned}
$$
입니다. 이것은 $\rho(e) - \rho((1\ 2))$와 $\rho(e) - \rho((3\ 4))$의 합성과 같습니다.
:::

:::example[$1$차원 표현에서의 $\varkappa_t$]
부호 표현에서는 모든 $\pi$에서 $\rho(\pi)$가 $\operatorname{sgn}(\pi)$를 곱하는 사상이므로 $\varkappa_t$는 $|C_t|$를 곱하는 사상입니다. 자명한 표현에서는 $\varkappa_t$가 $C_t$의 원소의 부호의 합을 곱하는 사상입니다. $\lambda = (n)$이면 $C_t = \{e\}$이므로 이 합은 $1$입니다. $\lambda \ne (n)$이면 칸이 둘 이상인 열이 있어 (5)에 의해 $0$입니다. 같은 $t$라도 표현이 바뀌면 $\varkappa_t$가 달라집니다.
:::

:::counterexample[$\varkappa_t$가 얽힘 사상이 아닌 경우]
$n = 3$이고 $t$의 첫째 행이 $1, 2$, 둘째 행이 $3$이라 합시다. $\mathbb{C}^3$에서 $S_3$이 $\rho(\sigma)e_k = e_{\sigma(k)}$로 작용하면 $C_t = \{e, (1\ 3)\}$이므로 $\varkappa_t e_1 = e_1 - e_3$이고 $\varkappa_t e_2 = 0$입니다. 그런데 $\rho((1\ 2))$를 먼저 적용하면 $\varkappa_t \rho((1\ 2)) e_1 = \varkappa_t e_2 = 0$이고, 나중에 적용하면 $\rho((1\ 2)) \varkappa_t e_1 = e_2 - e_3$입니다. 두 결과가 다르므로 $\varkappa_t$는 이 표현의 얽힘 사상이 아닙니다. 일반적으로 성립하는 것은 타블로도 함께 옮기는 (2)의 등식입니다.
:::

## 확인 질문

:::check[$R_t$의 원소 $\sigma$와 $C_t$의 원소 $\pi$는 교환되는가?]
늘 그렇지는 않습니다. $n = 3$이고 $t$의 첫째 행이 $1, 2$, 둘째 행이 $3$이면 $(1\ 2) \in R_t$이고 $(1\ 3) \in C_t$인데, $(1\ 2)(1\ 3)$은 $1$을 $3$으로, $(1\ 3)(1\ 2)$는 $1$을 $2$로 보냅니다. $R_t \cap C_t = \{e\}$라는 것과 교환된다는 것은 다른 말입니다.
:::

:::check[$\lambda = (1^n)$이면 $V$ 위의 $\varkappa_t$의 상은 무엇인가?]
열이 하나이므로 $C_t = S_n$입니다. (7)에 의해 상은 모든 $\sigma \in S_n$에서 $\rho(\sigma)v = \operatorname{sgn}(\sigma)v$인 $v$ 전체입니다. $V$가 $1$차원이 아닌 기약 표현이면 이런 $v$는 $0$뿐입니다. $0$이 아닌 $v$가 있으면 $\operatorname{span}_{\mathbb{C}}(v)$가 불변 부분공간이 되기 때문입니다.
:::
