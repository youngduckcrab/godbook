---
title: 체 위의 행렬과 선형사상
title_en: Matrices and Linear Maps over a Field
aliases: [체 위의 선형사상의 공간, 체 위의 선형사상의 행렬, "L(V, W) over a field", matrix of a linear map over a field]
kind: theorem
field: linear-algebra
msc: ["15A04"]
level: undergrad
summary: 체 F 위의 선형사상 전체 L(V, W) 가 값마다의 연산으로 F 위의 벡터공간이고 합성이 양쪽에서 분배된다는 것, 행렬이 정하는 선형사상, Fⁿ 에서 Fᵐ 으로의 모든 선형사상이 꼭 하나의 행렬로 주어진다는 것과 그 행렬 [T], 합성이 행렬의 곱에 대응한다는 것을 증명한다. 실수의 경우 선형대수 강의의 것과 같다.
requires: [set, function, function-composition, composition-is-associative, prime-number, inverse-function, injective-surjective-bijective, recursion-theorem, group, ring, ring-basic-properties, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, composition-of-linear-maps, vector-space, linear-map, linear-map-examples, linear-maps-form-a-vector-space, matrix-vector-product, matrix-of-a-linear-map, integers-modulo-n, finite-integral-domain-is-a-field, complex-number, complex-field, complex-conjugate]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "1장 3절 Linear Transformations. Matrix–vector multiplication 의 정의, p.12; 3.2절, pp.13–14; 3.4절 Conclusions, pp.15–16; 4절 Linear transformations as a vector space, pp.17–18; 5.2절 Motivation, composition of linear transformations, p.20; 5.3절 Properties of matrix multiplication, p.22; 6.1절, p.24; 1장 8.1절 2-dimensional manipulation 의 밀기 변환, p.33; 1장 3.1절 Examples 의 T : ℝ → ℝ 의 예, p.13; 1장 3절 연습문제 3.6, 3.7, p.17; 1장 6절 연습문제 6.10, p.29; 5장 8.1절 끝의 Remark, p.155"
    checked: original
    note: "출처는 선형사상을 '같은 체 F 위의' 벡터공간 사이의 사상으로 정의한다(p.12). 3.2절(pp.13–14)은 T : Fⁿ → Fᵐ 이 표준기저 위의 값 a_k = T(e_k) 로 정해지고 T(x) = Σ x_k a_k 임을 계산하며, 3.4절(pp.15–16)은 T 의 행렬의 k 번째 열이 Te_k 이고 그 행렬을 흔히 [T] 로 쓴다고 정리한다. 이 항목의 (4)가 그 계산이고, 행렬이 하나뿐이라는 것은 이 항목이 (3)으로 덧붙인다. 출처는 αT 와 T_1 + T_2 를 값마다 정하고 αT 가 선형임을 계산한 뒤 T_1 + T_2 는 같은 논증이라 하고, L(V, W) 가 벡터공간의 공리를 만족한다는 것은 쉽게 보일 수 있다며 분배법칙 하나만 계산한다(pp.17–18). 이 항목의 (1)은 모든 조건을 확인한다. 같은 절의 Remark(p.18)는 L(Fⁿ, Fᵐ) 의 연산이 행렬의 연산에 대응한다고 적는다. 이 항목의 (4)의 [S + T] = [S] + [T], [αT] = α[T] 이다. 출처는 합성의 행렬이 곱이라는 것을 표준기저 위에서 계산한다(p.20). 이 항목의 (5)이다. 출처는 행렬 곱의 성질이 선형사상의 대응하는 성질에서 따라 나온다고 적는다(5.3절, p.22). 이 항목의 (2)가 선형사상의 분배법칙이다. 출처의 연습문제 3.6 c(p.17)는 ℂ 위에서 실선형이지만 복소선형이 아닌 사상을 다룬다. 반례 '켤레를 취하는 사상' 은 같은 발상(ℂ 를 복소 벡터공간으로 볼 때 선형이 아닌 사상)이다. 예시 '$\\mathbb{Z}_3$ 위의 밀기 사상' 의 행렬은 출처 1장 8.1절(p.33)의 밀기 변환(shear transformation)의 행렬 (1 tan φ; 0 1) 과 같은 꼴이고, 한 좌표에 다른 좌표의 배를 더하는 사상이라는 점에서 연습문제 6.10(p.29)의 T_2 와 같은 종류이다. 연습문제 3.7(p.17)은 복소 벡터공간 ℂ 의 모든 선형사상이 어떤 α ∈ ℂ 를 곱하는 것이라고 묻는다. 확인 질문 '$\\mathbb{C}^1$에서 $\\mathbb{C}^1$로의 선형사상은 어떤 꼴인가?' 가 같은 내용을 ℂ¹ 에서 묻는다. 같은 확인 질문은 출처 3.1절의 예(p.13, ℝ 에서 ℝ 로의 선형사상은 a = T(1) 을 곱하는 것뿐이다)와 같은 발상이고, 출처 3.6 a)(p.17, 복소 벡터공간 ℂ 에서 α 를 곱하는 사상이 선형이다)와 5장 8.1절 끝의 Remark(p.155, 복소수 z 를 곱하는 것이 C¹ 의 선형사상의 일반형이고, 실선형사상이 늘 복소선형인 것은 아니다)와도 같은 대상을 다룬다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, I Complex Vector Spaces, I.2 Complex Representations, src/jc/jc1.tex:335–339, 366"
    checked: original
    note: "출처는 실벡터공간에서 쓴 연산이 복소수를 스칼라로 하는 벡터공간에 그대로 옮겨지고, 앞 장에서 옮길 수 있는 것은 모두 그대로 옮긴다고 적는다. 이 항목은 체 F 위에서 증명을 다시 쓴다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자 확인(출처 주장 표본 대조, n·m 경계, C-선형이 아닌 켤레 예). 독립 검토 없음"
added: 2026-11-29
---

:::statement
$F$가 [[field|체]]이고 $U$, $V$, $W$가 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이라 하자. 영벡터 $0_V$, 스칼라배, 합의 기호 $\sum$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 것이고, 생성 $\operatorname{span}_F$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이며, $F$-선형사상, 핵 $\operatorname{Ker}$, 상 $\operatorname{Ran}$, 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. $F^n$, $M_{m \times n}(F)$, 열 $\mathbf{a}_k$, $e_k$, $I_n$은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고(그 (1)의 (v)에 의해 $F^n$은 체 위의 벡터공간의 (3)의 $F^n$이다), 곱 $Ax$, $AB$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다. 아래에서 $m$, $n$, $r$은 자연수이다.

**선형사상의 공간.** $V$에서 $W$로의 $F$-선형사상 전체의 집합을 $L(V, W)$로 쓴다. $S, T \in L(V, W)$와 $\alpha \in F$에 대하여 $S + T$와 $\alpha T$는 모든 $v \in V$에서
$$
\begin{aligned}
(S + T)v &= Sv + Tv, \\
(\alpha T)v &= \alpha(Tv)
\end{aligned}
$$
인 $V$에서 $W$로의 함수이다. 모든 $v$에서 값이 $0_W$인 함수를 **영사상**이라 하고 $o$로 쓴다.

**행렬이 정하는 사상.** $A \in M_{m \times n}(F)$이면 모든 $x \in F^n$에서 값이 $Ax$인 함수 $F^n \to F^m$을 $T_A$로 쓴다.

다음이 성립한다.

1. (선형사상의 공간) $S, T \in L(V, W)$이고 $\alpha \in F$이면 $S + T \in L(V, W)$이고 $\alpha T \in L(V, W)$이다. 이 두 연산으로 $L(V, W)$는 $F$ 위의 벡터공간이고, 영벡터는 $o$, $T$의 덧셈 역원은 값이 $-Tv$인 사상 $(-1)T$이다.
2. (합성) $T, T_1, T_2 \in L(U, V)$, $S, S_1, S_2 \in L(V, W)$이고 $\alpha \in F$라 하자. [[function-composition|합성]] $S \circ T$는 $L(U, W)$의 원소이고
   - (i) $(S_1 + S_2) \circ T = S_1 \circ T + S_2 \circ T$이고 $S \circ (T_1 + T_2) = S \circ T_1 + S \circ T_2$이다.
   - (ii) $(\alpha S) \circ T = \alpha(S \circ T) = S \circ (\alpha T)$이다.
   - (iii) 항등함수 $i_U$, $i_V$는 선형사상이고 $T \circ i_U = T$, $i_V \circ T = T$이다. $X$가 $F$ 위의 벡터공간이고 $P \in L(W, X)$이면 $(P \circ S) \circ T = P \circ (S \circ T)$이다.
3. (행렬이 정하는 사상) $A, B \in M_{m \times n}(F)$이고 $\alpha \in F$라 하자.
   - (i) $T_A$는 $F^n$에서 $F^m$으로의 선형사상이다. 이것은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (8)에서 그 $m$, $n$을 각각 $n$, $m$으로 두고 그 $a_{k,j}$를 $A$의 $(k, j)$ 성분으로 둔 사상이다.
   - (ii) $k \in \{1, \dots, n\}$이면 $T_A e_k = \mathbf{a}_k$이다. $\operatorname{Ran} T_A = \operatorname{span}_F(\mathbf{a}_1, \dots, \mathbf{a}_n)$이고 $\operatorname{Ker} T_A = \{x \in F^n : Ax = 0\}$이다.
   - (iii) $T_A = T_B$인 것은 정확히 $A = B$일 때이다. $T_{A + B} = T_A + T_B$이고 $T_{\alpha A} = \alpha T_A$이다.
4. (선형사상의 행렬) $T \in L(F^n, F^m)$이면 $T_A = T$인 $A \in M_{m \times n}(F)$가 정확히 하나 있고, 그 $k$번째 열은 $Te_k$이다. 이 행렬을 $T$의 **행렬**이라 하고 $[T]$로 쓴다. 곧 모든 $x \in F^n$에서 $Tx = [T]x$이다. $A \in M_{m \times n}(F)$이면 $[T_A] = A$이다. $S, T \in L(F^n, F^m)$, $\alpha \in F$이면 $[S + T] = [S] + [T]$이고 $[\alpha T] = \alpha[T]$이다. 따라서 $T \in L(F^n, F^m)$에서의 값이 $[T]$인 함수 $L(F^n, F^m) \to M_{m \times n}(F)$는 $F$ 위의 벡터공간 사이의 동형사상이다.
5. (합성과 곱) $A \in M_{m \times n}(F)$, $B \in M_{n \times r}(F)$이면 $T_{AB} = T_A \circ T_B$이고, $T_{I_n}$은 항등함수 $i_{F^n}$이다. $S \in L(F^n, F^m)$, $T \in L(F^r, F^n)$이면 $[S \circ T] = [S][T]$이고, $[i_{F^n}] = I_n$이다.
6. (실수의 경우) $V$, $W$가 [[vector-space|벡터공간]]이고 [[vector-space-over-a-field|체 위의 벡터공간]]의 (2)에 의해 $\mathbb{R}$ 위의 벡터공간으로 본다고 하자. 이 항목의 $L(V, W)$와 그 덧셈, 스칼라배, 영사상은 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 $L(V, W)$와 그 덧셈, 스칼라배, 영사상과 같다. 실행렬 $A$의 $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 $T_A$와 같고, $T \in L(\mathbb{R}^n, \mathbb{R}^m)$의 $[T]$는 [[matrix-of-a-linear-map|선형사상의 행렬]]의 $[T]$와 같다.
:::

:::english
Let $F$ be a field and $U$, $V$, $W$ vector spaces over $F$. The zero vector $0_V$, scalar multiplication and the summation sign $\sum$ are those of the entry on vector spaces over a field; the span $\operatorname{span}_F$ is that of the entry on span and independence over a field; $F$-linear maps, the kernel $\operatorname{Ker}$, the range $\operatorname{Ran}$ and isomorphisms are those of the entry on linear maps over a field. $F^n$, $M_{m \times n}(F)$, the columns $\mathbf{a}_k$, $e_k$ and $I_n$ are those of the entry on matrices over a ring (by (1)(v) there, $F^n$ is the $F^n$ of (3) of the entry on vector spaces over a field), and the products $Ax$, $AB$ are those of the entry on matrix products and transposes over a ring. Below, $m$, $n$, $r$ are natural numbers.

**The space of linear maps.** The set of all $F$-linear maps from $V$ to $W$ is written $L(V, W)$. For $S, T \in L(V, W)$ and $\alpha \in F$, $S + T$ and $\alpha T$ are the functions from $V$ to $W$ with
$$
\begin{aligned}
(S + T)v &= Sv + Tv, \\
(\alpha T)v &= \alpha(Tv)
\end{aligned}
$$
for every $v \in V$. The function whose value at every $v$ is $0_W$ is called the **zero map** and written $o$.

**The map defined by a matrix.** For $A \in M_{m \times n}(F)$, the function $F^n \to F^m$ whose value at every $x \in F^n$ is $Ax$ is written $T_A$.

The following hold.

1. (The space of linear maps) If $S, T \in L(V, W)$ and $\alpha \in F$, then $S + T \in L(V, W)$ and $\alpha T \in L(V, W)$. With these two operations $L(V, W)$ is a vector space over $F$; its zero vector is $o$, and the additive inverse of $T$ is the map $(-1)T$ with values $-Tv$.
2. (Composition) Let $T, T_1, T_2 \in L(U, V)$, $S, S_1, S_2 \in L(V, W)$ and $\alpha \in F$. The composition $S \circ T$ is an element of $L(U, W)$, and
   - (i) $(S_1 + S_2) \circ T = S_1 \circ T + S_2 \circ T$ and $S \circ (T_1 + T_2) = S \circ T_1 + S \circ T_2$.
   - (ii) $(\alpha S) \circ T = \alpha(S \circ T) = S \circ (\alpha T)$.
   - (iii) The identity functions $i_U$, $i_V$ are linear maps, and $T \circ i_U = T$, $i_V \circ T = T$. If $X$ is a vector space over $F$ and $P \in L(W, X)$, then $(P \circ S) \circ T = P \circ (S \circ T)$.
3. (The map defined by a matrix) Let $A, B \in M_{m \times n}(F)$ and $\alpha \in F$.
   - (i) $T_A$ is a linear map from $F^n$ to $F^m$. It is the map of (8) of the entry on linear maps over a field with its $m$, $n$ replaced by $n$, $m$ and its $a_{k,j}$ taken to be the $(k, j)$ entry of $A$.
   - (ii) For $k \in \{1, \dots, n\}$, $T_A e_k = \mathbf{a}_k$. Moreover $\operatorname{Ran} T_A = \operatorname{span}_F(\mathbf{a}_1, \dots, \mathbf{a}_n)$ and $\operatorname{Ker} T_A = \{x \in F^n : Ax = 0\}$.
   - (iii) $T_A = T_B$ exactly when $A = B$. Moreover $T_{A + B} = T_A + T_B$ and $T_{\alpha A} = \alpha T_A$.
4. (The matrix of a linear map) If $T \in L(F^n, F^m)$, there is exactly one $A \in M_{m \times n}(F)$ with $T_A = T$, and its $k$-th column is $Te_k$. This matrix is called the **matrix** of $T$ and written $[T]$; thus $Tx = [T]x$ for every $x \in F^n$. For $A \in M_{m \times n}(F)$, $[T_A] = A$. For $S, T \in L(F^n, F^m)$ and $\alpha \in F$, $[S + T] = [S] + [T]$ and $[\alpha T] = \alpha[T]$. Hence the function $L(F^n, F^m) \to M_{m \times n}(F)$ whose value at $T$ is $[T]$ is an isomorphism of vector spaces over $F$.
5. (Composition and products) If $A \in M_{m \times n}(F)$ and $B \in M_{n \times r}(F)$, then $T_{AB} = T_A \circ T_B$, and $T_{I_n}$ is the identity function $i_{F^n}$. If $S \in L(F^n, F^m)$ and $T \in L(F^r, F^n)$, then $[S \circ T] = [S][T]$, and $[i_{F^n}] = I_n$.
6. (The real case) Let $V$, $W$ be vector spaces, regarded as vector spaces over $\mathbb{R}$ by (2) of the entry on vector spaces over a field. Then $L(V, W)$ of this entry, with its addition, scalar multiplication and zero map, is $L(V, W)$ of the entry on the space of linear maps with its addition, scalar multiplication and zero map. For a real matrix $A$, $T_A$ is the $T_A$ of (2) of the entry on the matrix–vector product, and for $T \in L(\mathbb{R}^n, \mathbb{R}^m)$, $[T]$ is the $[T]$ of the entry on the matrix of a linear map.
:::

## 직관

선형대수 강의에서 본 세 가지 사실, 곧 선형사상끼리 더하고 스칼라를 곱할 수 있다는 것, $\mathbb{R}^n$에서 $\mathbb{R}^m$으로의 선형사상이 행렬과 같은 것이라는 것, 합성이 행렬의 곱이라는 것을 아무 체 위에서 다시 보는 항목입니다. 증명은 실수의 경우와 같은 계산을 체의 계산 법칙으로 합니다.

행렬과 사상의 대응은 "표준기저에서 어디로 가는지만 알면 사상 전체를 안다"는 것입니다. 비유하자면 행렬은 사상의 설계도입니다. 설계도의 $k$번째 열은 $e_k$가 가는 곳이고, 선형성 때문에 다른 벡터가 가는 곳은 이 열들의 일차결합으로 정해집니다((4)). 설계도가 같은 두 사상은 같은 사상이고((3)의 (iii)), 두 사상을 이어서 적용하는 것은 설계도를 곱하는 것입니다((5)).

덧셈을 보존하는 함수가 모두 선형사상인 것은 아닙니다. 복소수의 켤레를 취하는 사상은 덧셈을 보존하지만 스칼라 $i$를 곱하는 것을 보존하지 않으므로, $\mathbb{C}$ 위의 선형사상이 아니고 행렬도 갖지 않습니다(아래 반례).

## 증명

:::idea
(1), (2)는 값마다의 계산이다. (3)–(5)는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 열 규칙과 선형성, 그리고 $x = \sum_{k} x_k e_k$로 선형사상의 값을 표준기저 위의 값으로 쓰는 것이다.
:::

:::hint
(4)에서 $A$를 $k$번째 열이 $Te_k$인 행렬로 정하고, $x = \sum_{k} x_k e_k$에 $T$의 선형성을 쓴다.
:::

:::hint
$[S + T] = [S] + [T]$는 두 행렬이 정하는 사상이 같다는 것과 (3)의 (iii)에서 나온다.
:::

:::proof
**쓰는 사실.** [[vector-space-over-a-field|체 위의 벡터공간]]을 "벡터공간 항목", [[linear-maps-over-a-field|체 위의 선형사상과 핵]]을 "선형사상 항목", [[matrix-over-a-ring|환 위의 행렬]]을 "행렬 항목", [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]를 "곱 항목"으로 줄여 부르고 그 번호로 인용한다. 함수는 값으로 정하고([[recursion-theorem|재귀 정리]]의 (1)), 정의역이 같은 두 함수는 모든 점에서 값이 같을 때 같다([[function|함수]]). 체는 단위원을 갖는 가환환이다([[field|체]]).

**1의 증명.** $S + T$와 $\alpha T$는 각 $v$에 $W$의 원소가 정해지므로 있다. $u, v \in V$, $\beta \in F$에 대하여, 군 $(W, +)$의 결합법칙과 교환법칙에 의해
$$
\begin{aligned}
&(S + T)(u + v) \\
&= (Su + Sv) + (Tu + Tv) \\
&= (Su + Tu) + (Sv + Tv) \\
&= (S + T)u + (S + T)v
\end{aligned}
$$
이고, 스칼라배의 조건 (iii)에 의해 $(S + T)(\beta v) = \beta Sv + \beta Tv = \beta(Sv + Tv) = \beta (S + T)v$이다. 또 스칼라배의 조건 (iii)에 의해 $(\alpha T)(u + v) = \alpha(Tu + Tv) = \alpha Tu + \alpha Tv$이고, 조건 (i)과 $F$의 곱셈의 교환법칙에 의해 $(\alpha T)(\beta v) = \alpha(\beta Tv) = (\alpha\beta)Tv = (\beta\alpha)Tv = \beta(\alpha Tv)$이다. 따라서 $S + T$, $\alpha T$는 선형사상이다.

이제 벡터공간 항목의 정의의 두 조건을 값마다 확인한다. $R, S, T \in L(V, W)$와 $v \in V$에서 $((R + S) + T)v = (Rv + Sv) + Tv = Rv + (Sv + Tv) = (R + (S + T))v$이고 $(S + T)v = (T + S)v$이다. $o$는 $o(u + v) = 0_W = 0_W + 0_W$, $o(\beta v) = 0_W = \beta 0_W$(벡터공간 항목의 (1)의 (i))이므로 선형사상이고, $(T + o)v = Tv$이다. $(-1)T$는 위에서 본 대로 선형사상이고 벡터공간 항목의 (1)의 (iii)에 의해 $((-1)T)v = -Tv$이므로 $(T + (-1)T)v = 0_W = ov$이다. 따라서 $(L(V, W), +)$는 아벨군이고 그 항등원은 $o$, $T$의 역원은 $(-1)T$이다. 스칼라배의 조건 (i)–(iv)는 값마다 $W$의 같은 조건이다. 예컨대 $((\alpha + \beta)T)v = (\alpha + \beta)Tv = \alpha Tv + \beta Tv = (\alpha T + \beta T)v$이다.

**2의 증명.** $S \circ T$가 선형사상이라는 것은 선형사상 항목의 (1)이다. $u \in U$에서 $((S_1 + S_2) \circ T)u = S_1(Tu) + S_2(Tu) = (S_1 \circ T + S_2 \circ T)u$이고, $S$의 선형성(선형사상 항목의 정의)에 의해 $(S \circ (T_1 + T_2))u = S(T_1u + T_2u) = S(T_1u) + S(T_2u)$이다. 또 $((\alpha S) \circ T)u = \alpha S(Tu) = (\alpha(S \circ T))u$이고 $(S \circ (\alpha T))u = S(\alpha Tu) = \alpha S(Tu)$이다. 항등함수가 선형사상이라는 것은 선형사상 항목의 (1)이고, $T \circ i_U = T$, $i_V \circ T = T$는 [[composition-of-linear-maps|선형사상의 합성]]의 (2)(함수에 대한 사실), 결합법칙은 [[composition-is-associative|합성의 결합법칙]]이다.

**3의 증명.** (i) 곱 항목의 (2)에 의해 $A(x + y) = Ax + Ay$, $A(\alpha x) = \alpha(Ax)$이므로 $T_A$는 선형사상이다. 곱 항목의 정의에 의해 $T_A x$의 $k$번째 값은 $\sum_{j=1}^{n} a_{k,j} x_j$이고, 이것은 선형사상 항목의 (8)에서 $m$, $n$을 $n$, $m$으로 바꾼 사상의 $k$번째 값과 같다.

(ii) 곱 항목의 (1)에 의해 $T_A e_k = \mathbf{a}_k$이다. [[basis-over-a-field|체 위의 기저와 좌표]]의 (4)와 행렬 항목의 (1)의 (v)에 의해 $e_1, \dots, e_n$은 $F^n$을 생성하므로, 선형사상 항목의 (2)에 의해 $\operatorname{Ran} T_A = \operatorname{span}_F(T_A e_1, \dots, T_A e_n) = \operatorname{span}_F(\mathbf{a}_1, \dots, \mathbf{a}_n)$이다. 핵의 식은 핵의 정의이다($F^m$의 영벡터는 행렬 항목의 (1)의 (i)의 $0$이다).

(iii) 함수의 같음에 의해 $T_A = T_B$는 모든 $x$에서 $Ax = Bx$라는 것이고, 곱 항목의 (2)의 마지막 문장에 의해 이것은 $A = B$와 같다. 곱 항목의 (2)에 의해 모든 $x$에서 $(A + B)x = Ax + Bx = (T_A + T_B)x$이고 $(\alpha A)x = \alpha(Ax) = (\alpha T_A)x$이다.

**4의 증명.** 행렬 항목의 (3)에 의해 모든 $k$에서 $k$번째 열이 $Te_k$인 $A \in M_{m \times n}(F)$가 있다. $x \in F^n$이면 행렬 항목의 (1)의 (iv)에 의해 $x = \sum_{k=1}^{n} x_k e_k$이고, 선형사상 항목의 (1)과 곱 항목의 (1)에 의해
$$
Tx = \sum_{k=1}^{n} x_k\,Te_k = \sum_{k=1}^{n} x_k \mathbf{a}_k = Ax
$$
이다. 따라서 $T_A = T$이다. $T_{A'} = T$인 $A'$이 또 있으면 $T_{A'} = T_A$이므로 (3)의 (iii)에 의해 $A' = A$이다. $[T_A]$는 $T_{[T_A]} = T_A$인 행렬이므로 (3)의 (iii)에 의해 $[T_A] = A$이다. (3)의 (iii)에 의해 $T_{[S] + [T]} = T_{[S]} + T_{[T]} = S + T$이므로, 하나뿐이라는 것에서 $[S + T] = [S] + [T]$이다. 같은 방식으로 $T_{\alpha[T]} = \alpha T$에서 $[\alpha T] = \alpha[T]$이다. 따라서 값이 $[T]$인 함수는 선형사상이다. $[S] = [T]$이면 $S = T_{[S]} = T_{[T]} = T$이므로 단사이고, 모든 $A$에서 $[T_A] = A$이므로 전사이다. 따라서 동형사상이다.

**5의 증명.** 곱 항목의 (3)에 의해 모든 $z \in F^r$에서 $(AB)z = A(Bz)$, 곧 $T_{AB}z = T_A(T_B z)$이므로 $T_{AB} = T_A \circ T_B$이다. 곱 항목의 (1)에 의해 $I_n x = x$이므로 $T_{I_n} = i_{F^n}$이다. 이것과 (4)에 의해 $T_{[S][T]} = T_{[S]} \circ T_{[T]} = S \circ T$이고, (4)의 "하나뿐"에서 $[S \circ T] = [S][T]$이다. $T_{I_n} = i_{F^n}$이므로 $[i_{F^n}] = I_n$이다.

**6의 증명.** 선형사상 항목의 (9)에 의해 $V$에서 $W$로의 $\mathbb{R}$-선형사상은 정확히 [[linear-map|선형사상]]의 뜻의 선형사상이므로 두 $L(V, W)$는 같은 집합이다. 벡터공간 항목의 (2)에 의해 $\mathbb{R}$ 위의 벡터공간으로 본 $W$의 덧셈과 스칼라배는 선형대수 강의의 것과 같으므로, [[linear-maps-form-a-vector-space|선형사상의 공간]]에서 값마다 정한 $S + T$, $\alpha T$는 이 항목의 것과 모든 $v$에서 값이 같고, 영사상([[linear-map-examples|선형사상의 예]])도 같다. 곱 항목의 (7)에 의해 실행렬 $A$와 $x \in \mathbb{R}^n$의 곱 $Ax$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 것과 같으므로, 정의역이 같은 $\mathbb{R}^n$(행렬 항목의 (1)의 (v))인 두 $T_A$는 같다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 $[T]$는 $k$번째 열이 $Te_k$인 행렬이고, 행렬 항목의 (7)에 의해 열과 행렬은 두 쪽에서 같으므로 이 항목의 $[T]$와 같다.
:::

## 예시와 반례

:::example[복소 행렬이 정하는 사상의 합성]
$$
A = \begin{pmatrix} i & 1 \\ 0 & i \end{pmatrix} \in M_{2 \times 2}(\mathbb{C})
$$
이면 $T_A(z_1, z_2) = (i z_1 + z_2,\ i z_2)$이다. (5)에 의해 $T_A \circ T_A = T_{AA}$이고, [[complex-field]]의 (5)의 $ii = -1$에 의해
$$
AA = \begin{pmatrix} ii & i + i \\ 0 & ii \end{pmatrix} = \begin{pmatrix} -1 & 2i \\ 0 & -1 \end{pmatrix}
$$
이다. 사상으로 확인하면 $T_A e_2 = (1, i)$이고 $T_A(1, i) = (i + i,\ ii) = (2i, -1)$이며, 이것이 $AA$의 둘째 열이다.
:::

:::example[$\mathbb{Z}_3$ 위의 밀기 사상]
$F = \mathbb{Z}_3$([[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3))이고 $T : \mathbb{Z}_3^2 \to \mathbb{Z}_3^2$를 $T(x_1, x_2) = (x_1 + x_2, x_2)$로 정하자. $T(x + y) = (x_1 + y_1 + x_2 + y_2,\ x_2 + y_2) = Tx + Ty$이고 $T(\alpha x) = (\alpha x_1 + \alpha x_2,\ \alpha x_2) = \alpha Tx$이므로 $T$는 선형사상이다. $Te_1 = e_1$, $Te_2 = ([1], [1])$이므로 (4)에 의해
$$
[T] = \begin{pmatrix} [1] & [1] \\ [0] & [1] \end{pmatrix}
$$
이다. (5)에 의해 $[T \circ T] = [T][T]$이고 성분을 계산하면 $[T][T]$는 $(1, 2)$ 성분이 $[2]$이고 나머지는 $[T]$와 같다. 한 번 더 곱하면 $(1, 2)$ 성분이 $[3] = [0]$이 되어 $([T][T])[T] = I_2$이다. (5)를 두 번 쓰면 $[(T \circ T) \circ T] = ([T][T])[T] = I_2$이므로, (4)와 (5)에 의해 $(T \circ T) \circ T = T_{I_2} = i_{\mathbb{Z}_3^2}$이다. 실수 위에서 같은 식 $(x_1 + x_2, x_2)$로 정한 사상은 같은 계산에서 $(1, 2)$ 성분이 $3 \ne 0$이므로 세 번 거듭해도 항등함수가 아니다. 차이는 $\mathbb{Z}_3$에서 $[3] = [0]$이라는 것뿐이다.
:::

:::counterexample[켤레를 취하는 사상]
$\mathbb{C}^1$의 원소 $z = (z_1)$을 $(\overline{z_1})$로 보내는 함수 $K : \mathbb{C}^1 \to \mathbb{C}^1$은 [[complex-conjugate|켤레복소수]]의 (2)에 의해 덧셈을 보존한다. 그러나 $z = (1)$, $\alpha = i$이면 $K(iz) = (\overline{i}) = (-i)$이고 $iKz = (i \cdot 1) = (i)$이므로 $K(iz) \ne iKz$이다. 따라서 $K$는 $L(\mathbb{C}^1, \mathbb{C}^1)$의 원소가 아니고, (4)의 행렬 $[K]$는 정의되지 않는다. 실제로 $1 \times 1$ 복소 행렬 $C$의 성분이 $c$이면 $T_C$는 $e_1$을 $(c)$로, $(i)$를 $(ci)$로 보내므로, $K$와 같으려면 $c = 1$이고 $ci = -i$여야 하는데, 이 둘은 함께 성립하지 않는다.
:::

## 확인 질문

:::check[$\mathbb{C}^1$에서 $\mathbb{C}^1$로의 선형사상은 어떤 꼴인가?]
어떤 복소수 $c$에 대하여 모든 $z$에서 $Tz = cz$인 사상이다. (4)에 의해 $T = T_{[T]}$이고 $[T]$는 $1 \times 1$ 행렬 $(c)$, $c$는 $Te_1$의 유일한 값이다. 곱의 정의에 의해 $(c)z$의 값은 $c z_1$이므로 $Tz = cz$이다. 거꾸로 이런 사상은 (3)의 (i)에 의해 선형사상이다.
:::

:::check[$S, T \in L(F^n, F^m)$이고 $[S] = A$, $[T] = B$이면 $S - T$의 행렬은 무엇인가?]
$A - B$이다. (1)에 의해 $L(F^n, F^m)$에서 $-T = (-1)T$이고 $S - T = S + (-1)T$이므로 (4)에 의해 $[S - T] = [S] + (-1)[T] = A + (-1)B$이다. $(-1)B$의 성분은 $(-1)b_{j,k} = -b_{j,k}$([[ring-basic-properties|환의 기본 성질]]의 (6))이므로 $(-1)B = -B$이고, $A + (-B)$는 덧셈군 $M_{m \times n}(F)$에서 $A - B$이다.
:::
