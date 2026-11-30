---
title: 체 위의 불변 부분공간과 제한
title_en: Invariant Subspaces and Restrictions over a Field
aliases: [체 위의 T-불변 부분공간, 체 위의 제한한 사상, invariant subspace over a field, restriction of a linear map over a field]
kind: definition
field: linear-algebra
msc: ["15A04"]
level: undergrad
summary: 체 F 위의 벡터공간 위의 선형사상 T 에 대하여 T-불변 부분공간과 T 를 그 부분공간으로 제한한 사상을 정의하고, T 와 교환하는 사상의 핵과 상이 T-불변이라는 것(특히 T − λ 의 핵과 상), 생성하는 열로 하는 판정, 제한한 사상이 선형이고 T − λ 를 제한한 것이 제한한 사상에서 λ 를 뺀 것이라는 것, 제한한 사상의 고유벡터와 고유공간을 보인다.
requires: [set, subset, set-operations, function, adding-or-removing-an-element, function-composition, inverse-function, group, ring, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, basis-extension-over-a-field, subspace-sum-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, eigenvalue-over-a-field, vector-space, invariant-subspaces-of-self-adjoint-map, complex-number, complex-field]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 1절 Cayley–Hamilton Theorem 의 '표준' 증명, p.255; 9장 3.1절 Invariant subspaces 의 정의, 제한 A|_E, Lemma 3.1, p.259; 9장 4절 Structure of nilpotent operators 의 증명 안의 Ran A, p.268; 6장 1절 Upper triangular (Schur) representation of an operator 의 Theorem 1.1 의 증명 뒤 Remark, p.164"
    checked: original
    note: "출처는 9장 3.1절(p.259)에서 AE ⊂ E 이면 부분공간 E 를 A-불변이라 하고, 그때 A 를 E 위의 사상으로 보아 제한 A|_E : E → E 를 (A|_E)v = Av 로 정의하며, 다항식 p 에 대하여 p(A|_E) = p(A)|_E 라는 Lemma 3.1 을 '증명은 자명하다'고 적는다. 이 항목의 정의와 (3)이 이것이고, 다항식 대신 (3)의 (ii)의 (T − λi_V)|_E = T|_E − λi_E 만 진술·증명한다. 9장 1절(p.255)의 증명은 위삼각 행렬에서 E_k 가 A-불변이므로 (A − λI)E_k ⊂ E_k 라고 적고, 9장 4절(p.268)의 증명은 Ran A 가 A 의 불변 부분공간이라고 적는다. 앞의 것은 이 항목의 (1)의 (v)의 한 방향과 (vi)의, 뒤의 것은 (1)의 (ii), (iii)의 경우이다. 같은 3.1절(p.259)이 A²E = A(AE) ⊂ AE ⊂ E 와 귀납으로 AᵏE ⊂ E 를 적는 것은 (2)를 S = T 에 거듭 쓴 것과 같다. 반례 '불변 부분공간과 함께 전체를 채우지만 불변이 아닌 부분공간' 은 출처 6장 Theorem 1.1 뒤의 Remark(p.164, 증명에 나온 E = u₁^⊥ 가 A-불변이 아니다, 곧 AE ⊂ E 가 꼭 성립하지는 않는다고 적는다)와 같은 종류의 관찰이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.2 Jordan Canonical Form 의 Definition def:invariant 와 Lemma le:tInvIfftMinLambdaInv 와 그 증명, src/jc/jc4.tex:2986–3022"
    checked: original
    note: "출처는 t(M) ⊆ M 이면 부분공간 M 을 t 불변이라 정의하고, Lemma le:tInvIfftMinLambdaInv 에서 부분공간이 t 불변인 것은 정확히 모든 스칼라 λ 에 대하여 t − λ 불변일 때이며, 서로 다른 고윳값 λ_i, λ_j 에 대하여 t − λ_i 의 일반화된 핵과 상이 t − λ_j 불변이라고 진술한다. 이 항목의 (1)의 (v)가 첫 문장이다. 출처의 둘째 문장은 일반화된 핵과 상(거듭제곱의 핵과 상)에 대한 것이고, 이 항목은 거듭제곱을 쓰지 않고 (1)의 (ii), (iii)에서 T 와 교환하는 사상의 핵과 상을 다룬다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(진술 번호의 뒤 단원 경로 대조, 단원 글의 출처 문장 표본). 독립 검토 없음"
added: 2026-11-29
---

:::statement
$F$가 [[field|체]]이고 $V$가 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이며 $T \in L(V, V)$라 하자. 부분공간, 생성 $\operatorname{span}_F$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이고, 부분공간은 그 항목의 (1)의 (ii)의 연산으로 벡터공간으로 본다. $L(V, V)$와 그 연산, $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 고윳값, 고유벡터, 고유공간은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다.

$V$의 부분공간 $E$가 **$T$-불변**(invariant under $T$)인 것은 정확히 모든 $v \in E$에서 $Tv \in E$일 때이다. 이때 $E$를 **$T$-불변 부분공간**이라 한다. $E$가 $T$-불변이면 $T$를 $E$로 [[adding-or-removing-an-element|제한]]한 함수는 모든 값이 $E$에 속하므로 $E$에서 $E$로의 함수로 선언할 수 있다. 이 함수를 $T|_E : E \to E$로 쓰고 $T$를 $E$로 **제한한 사상**(restriction)이라 한다. 곧 모든 $v \in E$에서 $T|_E v = Tv$이다.

다음이 성립한다. $\lambda$는 $F$의 원소이고 $E$는 $V$의 부분공간이다.

1. (불변 부분공간의 예와 판정)
   - (i) $\{0_V\}$와 $V$는 $T$-불변이다.
   - (ii) $S \in L(V, V)$가 $S \circ T = T \circ S$를 만족하면 $\operatorname{Ker} S$와 $\operatorname{Ran} S$는 $T$-불변이다.
   - (iii) $T - \lambda i_V$는 $T$와 교환한다. 곧 $(T - \lambda i_V) \circ T = T \circ (T - \lambda i_V)$이다. 따라서 $\operatorname{Ker}(T - \lambda i_V)$(고유공간)와 $\operatorname{Ran}(T - \lambda i_V)$는 $T$-불변이다. 특히 $\operatorname{Ker} T$와 $\operatorname{Ran} T$는 $T$-불변이다.
   - (iv) $v \ne 0_V$이면, $\operatorname{span}_F(v)$가 $T$-불변인 것은 정확히 $v$가 $T$의 고유벡터일 때이다.
   - (v) $E$가 $T$-불변인 것은 정확히 $E$가 $(T - \lambda i_V)$-불변일 때이다.
   - (vi) $v_1, \dots, v_n$이 $E$를 생성하는 열이면, $E$가 $T$-불변인 것은 정확히 모든 $k$에서 $Tv_k \in E$일 때이다.
2. (여러 사상) $E$가 $S \in L(V, V)$와 $T$에 대하여 둘 다 불변이면, $E$는 $S + T$, $\alpha T$($\alpha \in F$), $S \circ T$에 대하여 불변이다.
3. (제한한 사상) $E$가 $T$-불변이라 하자.
   - (i) $T|_E$는 $L(E, E)$의 원소이다.
   - (ii) $E$는 $(T - \lambda i_V)$-불변이고 $(T - \lambda i_V)|_E = T|_E - \lambda i_E$이다.
   - (iii) $v \in E$가 $\lambda$에 속하는 $T|_E$의 고유벡터인 것은 정확히 $v$가 $\lambda$에 속하는 $T$의 고유벡터일 때이다. 따라서 $T|_E$의 고윳값은 모두 $T$의 고윳값이다.
   - (iv) $\operatorname{Ker}(T|_E - \lambda i_E) = E \cap \operatorname{Ker}(T - \lambda i_V)$이다.
   - (v) $E'$이 $E$의 부분집합이면, $E'$이 벡터공간 $E$의 $T|_E$-불변 부분공간인 것은 정확히 $E'$이 $V$의 $T$-불변 부분공간일 때이고, 이때 $(T|_E)|_{E'} = T|_{E'}$이다.
4. (실수의 경우) $F = \mathbb{R}$이고 $V$가 [[vector-space|벡터공간]]이면, $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 불변 부분공간]]의 것과 같다.
:::

:::english
Let $F$ be a field, $V$ a vector space over $F$ and $T \in L(V, V)$. Subspaces and the span $\operatorname{span}_F$ are those of the entry on span and independence over a field, and a subspace is regarded as a vector space with the operations of (1)(ii) of that entry. $L(V, V)$ with its operations and $i_V$ are those of the entry on matrices and linear maps over a field; $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the entry on linear maps over a field; eigenvalues, eigenvectors and eigenspaces are those of the entry on eigenvalues and diagonalization over a field.

A subspace $E$ of $V$ is **invariant under $T$** ($T$-invariant) exactly when $Tv \in E$ for every $v \in E$; then $E$ is called a **$T$-invariant subspace**. If $E$ is $T$-invariant, the restriction of the function $T$ to $E$ has all its values in $E$, so it can be declared as a function from $E$ to $E$. This function is written $T|_E : E \to E$ and called the **restriction** of $T$ to $E$; thus $T|_E v = Tv$ for every $v \in E$.

The following hold, where $\lambda \in F$ and $E$ is a subspace of $V$.

1. (Examples and criteria)
   - (i) $\{0_V\}$ and $V$ are $T$-invariant.
   - (ii) If $S \in L(V, V)$ satisfies $S \circ T = T \circ S$, then $\operatorname{Ker} S$ and $\operatorname{Ran} S$ are $T$-invariant.
   - (iii) $T - \lambda i_V$ commutes with $T$: $(T - \lambda i_V) \circ T = T \circ (T - \lambda i_V)$. Hence $\operatorname{Ker}(T - \lambda i_V)$ (the eigenspace) and $\operatorname{Ran}(T - \lambda i_V)$ are $T$-invariant. In particular $\operatorname{Ker} T$ and $\operatorname{Ran} T$ are $T$-invariant.
   - (iv) If $v \ne 0_V$, then $\operatorname{span}_F(v)$ is $T$-invariant exactly when $v$ is an eigenvector of $T$.
   - (v) $E$ is $T$-invariant exactly when $E$ is $(T - \lambda i_V)$-invariant.
   - (vi) If $v_1, \dots, v_n$ is a sequence spanning $E$, then $E$ is $T$-invariant exactly when $Tv_k \in E$ for every $k$.
2. (Several maps) If $E$ is invariant under both $S \in L(V, V)$ and $T$, then $E$ is invariant under $S + T$, $\alpha T$ ($\alpha \in F$) and $S \circ T$.
3. (Restrictions) Let $E$ be $T$-invariant.
   - (i) $T|_E$ is an element of $L(E, E)$.
   - (ii) $E$ is $(T - \lambda i_V)$-invariant and $(T - \lambda i_V)|_E = T|_E - \lambda i_E$.
   - (iii) $v \in E$ is an eigenvector of $T|_E$ belonging to $\lambda$ exactly when $v$ is an eigenvector of $T$ belonging to $\lambda$. Hence every eigenvalue of $T|_E$ is an eigenvalue of $T$.
   - (iv) $\operatorname{Ker}(T|_E - \lambda i_E) = E \cap \operatorname{Ker}(T - \lambda i_V)$.
   - (v) If $E'$ is a subset of $E$, then $E'$ is a $T|_E$-invariant subspace of the vector space $E$ exactly when $E'$ is a $T$-invariant subspace of $V$, and then $(T|_E)|_{E'} = T|_{E'}$.
4. (The real case) If $F = \mathbb{R}$ and $V$ is a vector space, then $T$-invariant subspaces and the restriction $T|_E$ are those of the entry on invariant subspaces of self-adjoint maps.
:::

## 직관

불변 부분공간은 $T$가 그 안의 벡터를 밖으로 내보내지 않는 부분공간입니다. 그런 부분공간에서는 $T$를 그 부분공간만의 사상으로 볼 수 있고, 그것이 제한한 사상 $T|_E$입니다. 그래서 큰 공간의 사상을 작은 불변 부분공간 위의 사상으로 나누어 볼 수 있습니다.

비유하자면 $E$는 문이 안쪽으로만 열리는 방입니다. 방 안의 사람은 $T$에 따라 움직여도 방을 나가지 않으므로, 방 안만 따로 관찰해도 됩니다. 이 비유에서 "나가지 않는다"가 $Tv \in E$이고, "방 안만 관찰한다"가 $T|_E$입니다.

$T$와 교환하는 사상의 핵과 상은 늘 불변입니다((1)의 (ii)). 특히 $T - \lambda i_V$의 핵과 상이 그렇습니다. 한편 불변 부분공간과 함께 전체를 채우는 다른 부분공간이 불변이라는 보장은 없습니다(아래 반례).

## 증명

:::idea
모든 주장은 불변의 정의와 선형성, 그리고 $T|_E$가 $E$ 위에서 $T$와 같은 값을 갖는다는 것에서 나온다.
:::

:::hint
(1)의 (ii)에서 $v \in \operatorname{Ker} S$이면 $S(Tv) = T(Sv) = T0_V = 0_V$이다.
:::

:::proof
**쓰는 사실.** [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]을 "생성 항목", [[linear-maps-over-a-field|체 위의 선형사상과 핵]]을 "선형사상 항목", [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]을 "사상 항목", [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]를 "고윳값 항목"으로 줄여 부르고 그 번호로 인용한다. 부분공간은 덧셈, 스칼라배, 일차결합에 닫혀 있다(생성 항목의 (1)의 (ii)). 함수의 같음은 [[function|함수]]의 것이다.

**1의 증명.** (i) $T0_V = 0_V$(선형사상 항목의 (1))이고, $V$의 값은 $V$에 있다. (ii) $v \in \operatorname{Ker} S$이면 $S(Tv) = (S \circ T)v = (T \circ S)v = T0_V = 0_V$이므로 $Tv \in \operatorname{Ker} S$이다. $w = Sv \in \operatorname{Ran} S$이면 $Tw = (T \circ S)v = S(Tv) \in \operatorname{Ran} S$이다. 핵과 상이 부분공간이라는 것은 선형사상 항목의 (2)이다. (iii) $v \in V$에서 $T$의 선형성과 사상 항목의 (1)의 연산에 의해
$$
\begin{aligned}
&((T - \lambda i_V) \circ T)v \\
&= T(Tv) - \lambda Tv \\
&= T(Tv - \lambda v) \\
&= (T \circ (T - \lambda i_V))v
\end{aligned}
$$
이다(선형사상 항목의 (1)의 $T(u - w) = Tu - Tw$). (ii)에 의해 두 부분공간이 불변이다. $\lambda = 0$이면 $T - 0 i_V = T$이다([[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (i)).

(iv) $\operatorname{span}_F(v)$가 불변이면 $Tv \in \operatorname{span}_F(v)$, 곧 $Tv = \mu v$인 $\mu \in F$가 있고, $v \ne 0_V$이므로 $v$는 $\mu$에 속하는 고유벡터이다. 거꾸로 $Tv = \mu v$이면 $\operatorname{span}_F(v)$의 원소 $\alpha v$에서 $T(\alpha v) = \alpha\mu v = (\alpha\mu)v \in \operatorname{span}_F(v)$이다.

(v) $E$가 $T$-불변이고 $v \in E$이면 $Tv \in E$, $\lambda v \in E$이므로 $(T - \lambda i_V)v = Tv - \lambda v \in E$이다. 거꾸로 $E$가 $(T - \lambda i_V)$-불변이면 $Tv = (T - \lambda i_V)v + \lambda v \in E$이다.

(vi) 불변이면 $v_k \in E$이므로 $Tv_k \in E$이다. 거꾸로 모든 $Tv_k \in E$이면, $v \in E$는 $v = \sum_{k} \alpha_k v_k$이고 선형사상 항목의 (1)에 의해 $Tv = \sum_{k} \alpha_k Tv_k$는 $E$의 원소들의 일차결합이므로 $E$에 속한다.

**2의 증명.** $v \in E$이면 $(S + T)v = Sv + Tv$, $(\alpha T)v = \alpha(Tv)$, $(S \circ T)v = S(Tv)$이고, $Tv \in E$이며 $S$가 $E$의 원소를 $E$로 보내므로 셋 다 $E$에 속한다.

**3의 증명.** (i) $u, v \in E$, $\alpha \in F$이면 $E$의 연산은 $V$의 연산을 제한한 것이므로 $T|_E(u + v) = T(u + v) = Tu + Tv = T|_E u + T|_E v$이고, 스칼라배도 같다. (ii) 첫 문장은 (1)의 (v)이다. $v \in E$에서 $(T - \lambda i_V)|_E v = Tv - \lambda v = T|_E v - \lambda i_E v = (T|_E - \lambda i_E)v$이다(오른쪽은 $L(E, E)$의 연산). 정의역이 같은 두 함수의 값이 모두 같으므로 같다. (iii) $v \in E$에서 $T|_E v = Tv$이고, $E$의 영벡터는 $0_V$(생성 항목의 (1)의 (ii))이므로 "$T|_E v = \lambda v$이고 $v \ne 0_V$"와 "$Tv = \lambda v$이고 $v \ne 0_V$"는 같은 조건이다. (iv) 고윳값 항목의 (1)의 (i)에 의해 왼쪽은 $\{v \in E : T|_E v = \lambda v\} = \{v \in E : Tv = \lambda v\}$이고, 이것은 $E \cap \operatorname{Ker}(T - \lambda i_V)$이다. (v) 생성 항목의 (1)의 (iv)에 의해 $E'$이 $E$의 부분공간인 것은 정확히 $V$의 부분공간일 때이다. $v \in E'$에서 $T|_E v = Tv$이므로 두 불변 조건은 같고, 두 제한한 사상은 $E'$ 위에서 같은 값 $Tv$를 갖는다.

**4의 증명.** 생성 항목의 (6)에 의해 부분공간이 같고, 사상 항목의 (6)에 의해 선형사상 $T$도 같은 것이다. [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 불변 부분공간]]의 $T$-불변의 정의와 $T|_E$의 정의는 이 항목의 것과 같은 조건, 같은 값으로 되어 있다.
:::

## 예시와 반례

:::example[$\mathbb{C}^3$의 불변 부분공간과 제한한 사상]
$$
A = \begin{pmatrix} i & 1 & 0 \\ 0 & i & 0 \\ 0 & 0 & 2 \end{pmatrix} \in M_{3 \times 3}(\mathbb{C})
$$
이고 $T = T_A$라 하자. $Te_1 = ie_1$, $Te_2 = e_1 + ie_2$, $Te_3 = 2e_3$이다. $E = \operatorname{span}_{\mathbb{C}}(e_1, e_2)$는 (1)의 (vi)에 의해 $T$-불변이고, $T|_E$는 $E$의 기저 $e_1, e_2$를 $ie_1$, $e_1 + ie_2$로 보낸다. $A - iI_3$의 열은 $0$, $e_1$, $(2 - i)e_3$이므로 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)와 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (ii)에 의해 $\operatorname{Ran}(T - i\,i_{\mathbb{C}^3}) = \operatorname{span}_{\mathbb{C}}(0, e_1, (2 - i)e_3)$이다. 두 열 $0, e_1, (2 - i)e_3$과 $e_1, e_3$은 서로의 항을 생성에 담으므로($e_3 = (2 - i)^{-1}(2 - i)e_3$) [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (2)의 (iii)에 의해 이 부분공간은 $\operatorname{span}_{\mathbb{C}}(e_1, e_3)$이고, (1)의 (iii)대로 $Te_1 = ie_1$, $Te_3 = 2e_3$이 이 부분공간에 든다. (3)의 (iv)에 의해 $\operatorname{Ker}(T|_E - i\,i_E) = E \cap \operatorname{Ker}(T - i\,i_{\mathbb{C}^3}) = \operatorname{span}_{\mathbb{C}}(e_1)$이다.
:::

:::counterexample[불변 부분공간과 함께 전체를 채우지만 불변이 아닌 부분공간]
$A = \begin{pmatrix} i & 1 \\ 0 & i \end{pmatrix}$이고 $T = T_A : \mathbb{C}^2 \to \mathbb{C}^2$라 하자. $E = \operatorname{span}_{\mathbb{C}}(e_1)$은 $Te_1 = ie_1$이므로 $T$-불변이다. $E' = \operatorname{span}_{\mathbb{C}}(e_2)$는 $E \cap E' = \{0\}$이고 $E + E' = \mathbb{C}^2$([[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 합)이지만, $Te_2 = e_1 + ie_2 \notin E'$이므로 $T$-불변이 아니다. $e_2$는 고유벡터가 아니므로 (1)의 (iv)와도 맞는다.
:::

## 확인 질문

:::check[$E$가 $T$-불변이고 $T$가 동형사상이면 $T|_E$는 단사인가?]
그렇다. $T|_E v = 0_V$이면 $Tv = 0_V$이고 $T$가 단사이므로 $v = 0_V$이다. 그래서 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 $T|_E$는 단사이다. $E$가 유한차원이면 같은 항목의 (6)에 의해 $T|_E$는 $E$의 동형사상이다.
:::

:::check[$V = F^2$이고 $T = T_A$, $A = \operatorname{diag}(1, 2)$일 때 $T$-불변인 부분공간을 모두 들어라. ($F$의 $1$과 $2$는 다르다고 하자.)]
$\{0\}$, $\operatorname{span}_F(e_1)$, $\operatorname{span}_F(e_2)$, $F^2$이다. [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $F^2$의 부분공간의 차원은 $0$, $1$, $2$이고, 차원이 $0$, $2$인 것은 $\{0\}$과 $F^2$뿐이다([[dimension-over-a-field|체 위의 차원]]의 (6), 늘리기의 (5)). $1$차원인 부분공간은 길이 $1$인 기저 $v$($v \ne 0$)의 $\operatorname{span}_F(v)$이고, (1)의 (iv)에 의해 그것이 불변인 것은 $v$가 고유벡터일 때이다. $Av = cv$이면 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (8)에 의해 $v_1 = cv_1$, $2v_2 = cv_2$이다. $v_1, v_2$가 둘 다 $0$이 아니면 $c = 1$이자 $c = 2$가 되어 모순이므로 $v$는 $e_1$이나 $e_2$의 영이 아닌 배이고, $\operatorname{span}_F(v)$는 $\operatorname{span}_F(e_1)$이나 $\operatorname{span}_F(e_2)$이다. 이 둘은 실제로 불변이다.
:::
