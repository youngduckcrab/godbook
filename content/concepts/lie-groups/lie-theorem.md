---
title: 리 정리
title_en: Lie's Theorem
aliases: [리의 정리, 가해 리 대수의 동시 삼각화, 가해 리 대수의 공통 고유벡터, Lie's theorem, simultaneous triangularization of a solvable Lie algebra]
kind: theorem
field: lie-groups
msc: ["17B30", "17B10"]
level: undergrad
summary: 복소수 위의 가해 리 대수의 유한차원 표현에는 공통 고유벡터가 있고, 모든 원소의 행렬이 위삼각인 기저가 있다. 그 결과로 기약 표현은 1차원이고, [L, L] 의 원소는 멱영사상으로 작용하며, 유한차원 복소 리 대수가 가해인 것은 정확히 [L, L] 이 멱영일 때이다.
requires: [field, complex-field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, invariant-subspace-over-a-field, complex-matrices-have-eigenvalues, quotient-module, trace-of-linear-map-over-a-field, trace-on-subspace-and-quotient, mathematical-induction, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, quotient-lie-algebra, simple-lie-algebra, solvable-lie-algebra, nilpotent-lie-algebra, triangular-matrix-lie-algebras, common-kernel-of-nilpotent-maps, engel-theorem, invariance-lemma-for-lie-ideals]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "15절 Solvable and nilpotent Lie algebras, theorems of Lie and Engel, 15.4 Lie's theorem, Theorem 15.19 와 그 증명, p.79–80, Remark 15.20, Corollary 15.21, Corollary 15.22, Example 15.23, p.80"
    checked: original
    note: "출처 Theorem 15.19 의 진술은 (3)이고 그 증명이 (1)을 보인다. Corollary 15.21 과 15.22 가 (2)와, (5)의 (가)와 (나)의 동치, (6)의 한 방향을 적는다. (1)의 증명은 출처와 같은 길(차원이 하나 작은 아이디얼에 귀납 가정을 쓰고 남은 원소의 고유벡터를 찾는 것)이다. 출처는 표수가 0 인 대수적으로 닫힌 체에서 말하고 이 항목은 ℂ 에서만 말한다. 반례 '표수 2에서 깨지는 예' 는 Remark 15.20 이 표수 p 에서 드는 예의 p = 2 인 경우이다. Example 15.23 은 그 표현으로 만든 반직접곱에서 (5)의 (가)와 (나)의 동치와 (6)이 표수 p 에서 성립하지 않는다고 적는다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.5 Lie's Theorem, Theorem 1.5.4, p.30–31; 1.4 Representations of Lie algebras, Exercise 1.4.12, p.25, Proposition 1.4.16, p.26–27, Example 1.4.17, p.27, Exercise 1.5.8, p.32"
    checked: original
    note: "출처 Theorem 1.5.4 는 대각성분을 선형사상 λ_i 로 적고 [L, L] 이 그 핵에 든다고 진술한다. (2)의 꼴이 그것과 같다. 출처의 증명은 이 항목과 달리 기약인 경우를 먼저 보인다. Exercise 1.4.12 는 표수 2 에서 2차원 가해 리 대수의 2차원 기약 표현을 확인하게 한다. 반례 '표수 2에서 깨지는 예' 와 같은 예이다. 예시 '교환하는 사상들' 은 Example 1.4.17 과 같은 내용이고, 반례 '실수 위에서는 공통 고유벡터가 없을 수 있다' 는 실수와 복소수를 견주는 Exercise 1.5.8 과 같은 발상이다. Proposition 1.4.16 은 (2)의 삼각화를 가환 리 대수에서 먼저 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[lie-algebra|리 대수]]이고 $(V, \sigma)$가 $L$의 [[representation-of-a-lie-algebra|표현]]이라 하자($V$는 $\mathbb{C}$ 위의 유한차원 벡터공간이다). 부분 리 대수, 아이디얼, 딸림 표현 $\operatorname{ad}$는 리 대수의 것이고 기약 표현은 표현 항목의 것이다. 가해는 [[solvable-lie-algebra|가해 리 대수]], 멱영 리 대수는 [[nilpotent-lie-algebra|멱영 리 대수]], 멱영사상은 [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]], 순위삼각행렬은 [[triangular-matrix-lie-algebras|삼각행렬의 리 대수]], $[L, L]$은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], 대각합은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다.

**$L$이 가해라 하자.** $L$의 차원에는 가정을 두지 않는다.

1. (공통 고유벡터) $V \ne \{0_V\}$이면 $v \ne 0_V$인 $v \in V$와 함수 $\lambda : L \to \mathbb{C}$가 있어 모든 $x \in L$에서
   $$
   \sigma(x)v = \lambda(x)v
   $$
   이다.
2. (동시 삼각화) $n = \dim_{\mathbb{C}} V \ge 1$이면, $V$의 기저 $b_1, \dots, b_n$이 있어 모든 $x \in L$과 $k \in \{1, \dots, n\}$에서 $\sigma(x)b_k \in \operatorname{span}_{\mathbb{C}}(b_1, \dots, b_k)$이다. 곧 이 기저에 관한 $\sigma(x)$의 행렬은 모두 위삼각이다. 그 $(k, k)$ 성분을 $\lambda_k(x)$라 하면 $\lambda_k : L \to \mathbb{C}$는 선형사상이고, 모든 $z \in [L, L]$에서 $\lambda_k(z) = 0$이다. 곧 $z \in [L, L]$이면 $\sigma(z)$의 행렬은 순위삼각이다.
3. (기약 표현) $(V, \sigma)$가 기약 표현이면 $\dim_{\mathbb{C}} V = 1$이다.
4. ($[L, L]$의 작용) $z \in [L, L]$이고 $x \in L$이면 $\sigma(z)$, $\sigma(z) \circ \sigma(x)$, $\sigma(x) \circ \sigma(z)$는 멱영사상이고 셋의 대각합은 $0$이다.

다음에서는 $L$이 가해라고 가정하지 않고, 대신 $L$이 유한차원이라 하자.

5. ($[L, L]$로 쓴 판정) 다음 셋은 서로 동치이다.
   - (가) $L$은 가해이다.
   - (나) $[L, L]$은 멱영 리 대수이다.
   - (다) 모든 $z \in [L, L]$에서 $\operatorname{ad}(z) \in L(L, L)$은 멱영사상이다.
6. (차원이 하나씩 느는 아이디얼의 열) $n = \dim_{\mathbb{C}} L$이라 하자. $L$이 가해인 것은 정확히 $L$의 아이디얼 $I_0, I_1, \dots, I_n$이 있어 $I_0 \subseteq I_1 \subseteq \cdots \subseteq I_n$이고 모든 $k$에서 $\dim_{\mathbb{C}} I_k = k$일 때이다.
:::

:::english
Let $L$ be a Lie algebra over $\mathbb{C}$ and $(V, \sigma)$ a representation of $L$ ($V$ is a finite-dimensional vector space over $\mathbb{C}$). Lie subalgebras, ideals and the adjoint representation $\operatorname{ad}$ are those of the entry on Lie algebras, and irreducible representations those of the entry on representations. Solvable is that of the entry on solvable Lie algebras, nilpotent Lie algebras those of the entry on nilpotent Lie algebras, nilpotent maps those of the entry on the common kernel of nilpotent maps, strictly upper triangular matrices those of the entry on Lie algebras of triangular matrices, $[L, L]$ that of the entry on operations on ideals, centralizers and normalizers, and the trace that of the entry on traces of linear maps over a field.

**Suppose $L$ is solvable.** No assumption is made on the dimension of $L$.

1. (A common eigenvector) If $V \ne \{0_V\}$, there are $v \in V$ with $v \ne 0_V$ and a function $\lambda : L \to \mathbb{C}$ such that for every $x \in L$
   $$
   \sigma(x)v = \lambda(x)v.
   $$
2. (Simultaneous triangularization) If $n = \dim_{\mathbb{C}} V \ge 1$, there is a basis $b_1, \dots, b_n$ of $V$ such that $\sigma(x)b_k \in \operatorname{span}_{\mathbb{C}}(b_1, \dots, b_k)$ for every $x \in L$ and $k \in \{1, \dots, n\}$. That is, the matrices of all $\sigma(x)$ with respect to this basis are upper triangular. If $\lambda_k(x)$ denotes the $(k, k)$ entry, then $\lambda_k : L \to \mathbb{C}$ is a linear map, and $\lambda_k(z) = 0$ for every $z \in [L, L]$. That is, if $z \in [L, L]$, the matrix of $\sigma(z)$ is strictly upper triangular.
3. (Irreducible representations) If $(V, \sigma)$ is an irreducible representation, then $\dim_{\mathbb{C}} V = 1$.
4. (The action of $[L, L]$) If $z \in [L, L]$ and $x \in L$, then $\sigma(z)$, $\sigma(z) \circ \sigma(x)$ and $\sigma(x) \circ \sigma(z)$ are nilpotent maps, and the traces of all three are $0$.

In what follows we do not assume that $L$ is solvable; instead let $L$ be finite-dimensional.

5. (Criterion in terms of $[L, L]$) The following three are equivalent.
   - (a) $L$ is solvable.
   - (b) $[L, L]$ is a nilpotent Lie algebra.
   - (c) $\operatorname{ad}(z) \in L(L, L)$ is a nilpotent map for every $z \in [L, L]$.
6. (Ideals growing by one dimension at a time) Let $n = \dim_{\mathbb{C}} L$. $L$ is solvable exactly when there are ideals $I_0, I_1, \dots, I_n$ of $L$ with $I_0 \subseteq I_1 \subseteq \cdots \subseteq I_n$ and $\dim_{\mathbb{C}} I_k = k$ for every $k$.
:::

## 직관

위삼각행렬 전체는 가해 리 대수의 대표적인 예입니다. 리 정리는 거꾸로 말합니다. 복소수 위에서 선형사상으로 나타난 가해 리 대수는, 기저만 잘 고르면 **모두** 위삼각행렬로 되어 있습니다. 예인 줄 알았던 것이 사실은 전부였던 셈입니다.

엥겔 정리와 나란히 놓고 보면 좋습니다. 엥겔 정리는 $0$으로 보내지는 공통 벡터를 찾아 순위삼각으로 만들고, 리 정리는 스칼라배로만 바뀌는 공통 벡터를 찾아 위삼각으로 만듭니다. 기저를 한 층씩 쌓는 뒷부분은 두 정리가 똑같습니다.

공통 고유벡터를 찾는 방법은 이렇습니다. $L$이 가해이면 $[L, L]$이 $L$보다 작으므로, 차원이 하나 작은 아이디얼 $I$를 고를 수 있습니다. $I$의 공통 고유벡터를 먼저 찾습니다. 그런 벡터들의 공간은 앞 항목의 보조정리에 의해 남은 원소 $y$에 대해서도 불변입니다. 그 공간 안에서 $y$의 고유벡터를 하나 잡으면 끝입니다. 복소수를 쓰는 곳은 두 군데입니다. 고유벡터가 있다는 데에 한 번, 불변성 보조정리에 또 한 번입니다.

(4)는 $[L, L]$의 원소가 하나만 끼어들어도 대각성분이 모두 지워진다는 말입니다.

## 증명

:::idea
(1)은 $\operatorname{Ran} \sigma$의 차원에 관한 귀납법이다. 여차원이 $1$인 아이디얼 $I$의 공통 고유벡터의 공간 $V_\lambda$가 [[invariance-lemma-for-lie-ideals|불변성 보조정리]]에 의해 불변이므로, 남은 원소의 고유벡터를 $V_\lambda$ 안에서 찾는다. (2)는 $V$를 $\operatorname{span}_{\mathbb{C}}(b_1)$로 나누는 귀납법이고, 나머지는 (2)와 [[engel-theorem|엥겔 정리]]에서 나온다.
:::

:::hint
$M = \operatorname{Ran} \sigma$는 유한차원인 가해 리 대수이다. $M \ne \{o\}$이면 $[M, M] \ne M$이므로 $[M, M]$을 포함하고 차원이 하나 작은 아이디얼이 있다.
:::

:::hint
(5)에서는 딸림 표현에 (4)를 쓰고, $[L, L]$에 엥겔 정리의 (4)의 (ii)를 쓴다.
:::

:::proof
**쓰는 사실.** "가해의 (n)"은 [[solvable-lie-algebra|가해 리 대수]], "멱영의 (n)"은 [[nilpotent-lie-algebra|멱영 리 대수]], "삼각의 (n)"은 [[triangular-matrix-lie-algebras|삼각행렬의 리 대수]], "핵의 (n)"은 [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]], "불변의 (n)"은 [[invariance-lemma-for-lie-ideals|아이디얼의 공통 고유벡터에 관한 불변성 보조정리]]의 (n)이다.

**1의 증명.** $M = \operatorname{Ran} \sigma$는 $L(V, V)$의 부분 리 대수이고 가해의 (3)의 (ii)에 의해 가해이며, $L(V, V)$가 유한차원이므로 $M$도 유한차원이다. 모든 $T \in M$에서 $Tv \in \operatorname{span}_{\mathbb{C}}(v)$인 $v \ne 0_V$를 찾으면 된다. $\sigma(x)v = \lambda(x)v$인 $\lambda(x)$는 $v \ne 0_V$이므로 $x$마다 정확히 하나이기 때문이다. 그런 $v$가 있음을 $d = \dim_{\mathbb{C}} M$에 관한 [[mathematical-induction|귀납법]]으로, $L(V, V)$의 $d$차원인 모든 가해 부분 리 대수 $M$에 대하여 보인다($V$는 고정한다).

$d = 0$이면 $M = \{o\}$이고 아무 $v \ne 0_V$나 된다. $d \ge 1$이고 $d - 1$에서 성립한다고 하자. 가해의 (6)의 (i)에 의해 $[M, M] \ne M$이므로 [[quotient-lie-algebra|몫 리 대수]]의 (4)의 (iii)에 의해 $\dim_{\mathbb{C}} I = d - 1$인 $M$의 아이디얼 $I$가 있다. $I$는 가해이므로(가해의 (3)의 (i)) 귀납 가정에 의해 공통 고유벡터를 갖는다. 곧 어떤 함수 $\lambda : I \to \mathbb{C}$에 대하여, 모든 $T \in I$에서 $Tv = \lambda(T)v$인 $v \in V$ 전체의 집합 $V_\lambda$가 $\{0_V\}$가 아니다. $T$를 $T$로 보내는 함수 $M \to L(V, V)$는 리 대수 $M$의 표현이므로 불변의 (3)에 의해 $V_\lambda$는 $M$의 모든 원소에 대하여 불변이다. $y \in M$, $y \notin I$를 하나 잡으면 차원에 의해 $M = I + \operatorname{span}_{\mathbb{C}}(y)$이다. $y|_{V_\lambda}$는 $\{0_V\}$가 아닌 유한차원 복소 벡터공간 위의 선형사상이므로 고유벡터 $v \in V_\lambda$를 갖는다([[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (4)). $yv = \mu v$라 하면 $T \in I$, $\alpha \in \mathbb{C}$에서 $(T + \alpha y)v = (\lambda(T) + \alpha\mu)v$이다.

**2의 증명.** 기저의 존재를 $n$에 관한 귀납법으로, $L$의 $n$차원인 모든 표현에 대하여 보인다. (1)의 $v$를 $b_1$이라 하자. $n = 1$이면 끝난다. $n \ge 2$라 하고 $W = \operatorname{span}_{\mathbb{C}}(b_1)$이라 하자. $W$는 모든 $\sigma(x)$에 대하여 불변이므로 $\sigma(x)$가 $V/W$에 유도하는 사상 $\bar{\sigma}(x)$가 있고([[trace-on-subspace-and-quotient|부분공간과 몫공간의 대각합]]의 (2)), $\bar{\sigma}(x)(u + W) = \sigma(x)u + W$이므로 $\bar{\sigma}$는 선형이고 괄호를 보존한다. 곧 $(V/W, \bar{\sigma})$는 $L$의 $n - 1$차원 표현이다. 귀납 가정에 의해 $V/W$의 기저 $c_2, \dots, c_n$이 있어 $\bar{\sigma}(x)c_k \in \operatorname{span}_{\mathbb{C}}(c_2, \dots, c_k)$이다. $b_k + W = c_k$인 $b_k \in V$를 잡으면 핵의 (3)에 의해 $b_1, \dots, b_n$은 $V$의 기저이고 $\sigma(x)b_k \in \operatorname{span}_{\mathbb{C}}(b_1, \dots, b_k)$이다. 행렬이 위삼각이라는 것은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (9)이다.

이 기저에 관한 $\sigma(x)$의 행렬을 $A(x)$라 하자. $x$를 $A(x)$로 보내는 함수는 선형이고 $A([x, y]) = [A(x), A(y)]$이다. 따라서 $\lambda_k$는 선형이다. $[A(x), A(y)]$는 삼각의 (3)의 (i)에 의해 순위삼각이고, $[L, L]$의 원소는 $[x, y]$의 유한 합이므로 $z \in [L, L]$이면 $A(z)$는 순위삼각이다.

**3의 증명.** 기약 표현이면 $V \ne \{0_V\}$이다. (1)의 $v$에 대하여 $\operatorname{span}_{\mathbb{C}}(v)$는 $\{0_V\}$가 아닌 $\sigma$-불변 부분공간이므로 $V$와 같다.

**4의 증명.** $V = \{0_V\}$이면 $L(V, V) = \{o\}$이므로 자명하다. $n \ge 1$이면 (2)의 기저에서 $\sigma(z)$의 행렬은 순위삼각이고 $\sigma(x)$의 행렬은 위삼각이다. 삼각의 (2)에 의해 세 사상의 행렬은 모두 순위삼각이고, $n$제곱이 $O$이며 대각합이 $0$이다.

**5의 증명.** (가)이면 (다)이다: $L$이 유한차원이므로 $\operatorname{ad}$는 $L$의 $L$ 위의 표현이다([[representation-of-a-lie-algebra|리 대수의 표현]]의 (2)의 (iv)). 여기에 (4)를 쓴다. (다)이면 (나)이다: $[L, L]$은 $L$의 부분 리 대수이므로 [[engel-theorem|엥겔 정리]]의 (4)의 (ii)이다. (나)이면 (가)이다: 멱영의 (1)의 (iv)에 의해 $[L, L]$은 가해이고, 가해의 (4)의 (ii)에 의해 $L$은 가해이다.

**6의 증명.** $L$이 가해라 하자. $n = 0$이면 $I_0 = L$이다. $n \ge 1$이면 (2)를 딸림 표현에 써서 얻은 $L$의 기저 $b_1, \dots, b_n$으로 $I_k = \operatorname{span}_{\mathbb{C}}(b_1, \dots, b_k)$라 하자. 모든 $x \in L$에서 $[x, b_j] \in I_j \subseteq I_k$($j \le k$)이므로 $I_k$는 아이디얼이고 차원은 $k$이다. 거꾸로 이런 열이 있으면 $I_n = L$, $I_0 = \{0_L\}$이고, $I_{k+1}/I_k$는 $1$차원이므로 가환이다([[simple-lie-algebra|단순 리 대수]]의 (4)의 (i)). 가해의 (7)에 의해 $L$은 가해이다.
:::

## 예시와 반례

:::example[두 행렬을 한꺼번에 위삼각으로]
$$
\begin{aligned}
A &= \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \\
B &= \begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix}
\end{aligned}
$$
이라 하면 $AB = B$이고 $BA = -B$이므로 $[A, B] = 2B$입니다. $L = \operatorname{span}_{\mathbb{C}}(A, B)$는 $2$차원이라 가해입니다. $b_1 = (1, 1)$은 $Ab_1 = b_1$, $Bb_1 = 0$인 공통 고유벡터이고, $b_2 = (1, 0)$으로 두면 $Ab_2 = (0, 1) = b_1 - b_2$, $Bb_2 = b_1$입니다. 기저 $b_1, b_2$에서 두 행렬은
$$
\begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix}, \qquad \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}
$$
입니다. $\lambda_1(A) = 1$, $\lambda_2(A) = -1$이고, $[L, L] = \operatorname{span}_{\mathbb{C}}(B)$의 원소는 순위삼각입니다.
:::

:::example[교환하는 사상들]
$\mathbb{C}$ 위의 유한차원 공간 $V \ne \{0_V\}$ 위의 선형사상 $T_1, \dots, T_r$가 서로 교환하면 $\operatorname{span}_{\mathbb{C}}(T_1, \dots, T_r)$는 가환 리 대수이고 가해입니다. (2)에 의해 $T_1, \dots, T_r$의 행렬이 모두 위삼각인 기저가 있습니다. 대각행렬로 만드는 기저까지는 있다고 할 수 없습니다. $(1, 2)$ 성분만 $1$인 $2 \times 2$ 행렬 하나만 보아도 그렇습니다.
:::

:::counterexample[실수 위에서는 공통 고유벡터가 없을 수 있다]
$\mathbb{R}^2$에서 $90°$ 회전을 주는 행렬 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이 생성하는 $1$차원 리 대수는 가환이지만, $J^2 = -I_2$이므로 $J$에는 실수인 고윳값이 없습니다. 증명에서 $y|_{V_\lambda}$의 고유벡터를 잡는 단계가 무너집니다. $\mathbb{C}^2$에서는 $(1, -i)$가 고윳값 $i$의 고유벡터입니다.
:::

:::counterexample[표수 2에서 깨지는 예]
$1 + 1 = 0$인 체 $F$ 위의 행렬
$$
A = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
$$
은 $[A, B] = B$를 만족합니다($-1 = 1$이기 때문입니다). $\operatorname{span}_F(A, B)$는 $2$차원이라 가해이지만 공통 고유벡터가 없습니다. $A$의 고유벡터는 $e_1$이나 $e_2$의 스칼라배뿐인데 $B$는 $e_1$과 $e_2$를 맞바꿉니다. 불변성 보조정리가 표수 $0$을 쓴 탓입니다.
:::

:::counterexample[가해가 아닌 리 대수]
$\mathfrak{sl}_2(\mathbb{C})$의 표준 표현에는 공통 고유벡터가 없습니다. $H = \operatorname{diag}(1, -1)$의 고유벡터는 $e_1$이나 $e_2$의 스칼라배뿐인데, $(2, 1)$ 성분만 $1$인 행렬은 $e_1$을 $e_2$로, $(1, 2)$ 성분만 $1$인 행렬은 $e_2$를 $e_1$로 보냅니다.
:::

## 확인 질문

:::check[$L$이 가해이고 $\mathfrak{sl}_n(\mathbb{C})$의 부분 리 대수이면, $L$의 표준 표현에서 $\lambda_1 + \cdots + \lambda_n$은 무엇인가?]
$0$입니다. 대각합은 기저에 무관하므로 $\lambda_1(A) + \cdots + \lambda_n(A) = \operatorname{tr} A = 0$입니다.
:::

:::check[(5)에서 "$[L, L]$은 멱영"을 "$L$은 멱영"으로 바꾸어도 되는가?]
안 됩니다. $[x, y] = y$인 기저를 갖는 $2$차원 리 대수는 가해이지만 멱영이 아닙니다. $[L, L] = \operatorname{span}_{\mathbb{C}}(y)$는 $1$차원이라 멱영입니다.
:::
