---
title: 체 위의 행렬과 전치의 계수
title_en: Rank of the Transpose over a Field
aliases: [체 위의 행 계수와 열 계수, 전치행렬의 계수, rank of the transpose over a field, row rank equals column rank over a field]
kind: theorem
field: linear-algebra
msc: ["15A03"]
level: undergrad
summary: 체 위의 행렬과 그 전치행렬의 계수가 같다는 것을 보이고, 행의 생성의 차원이 계수라는 것, 열이나 행이 일차독립일 조건을 계수와 한쪽 역행렬과 행이나 열 몇 개로 만든 가역행렬로 판정하는 것, 왼쪽이나 오른쪽에서 곱해도 계수가 커지지 않는다는 것을 증명한다. 실수의 경우도 다룬다.
requires: [set, function, finite-set, recursion-theorem, injective-surjective-bijective, ring, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, invertible-matrix-over-a-field, integers-modulo-n, ring-examples, finite-integral-domain-is-a-field, matrix, matrix-vector-product, transpose, rank-of-a-matrix, row-rank-equals-column-rank]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "2장 7절 Fundamental subspaces of a matrix. Rank, 7.3절 The Rank Theorem. Dimensions of fundamental subspaces 의 Theorem 7.1 과 Theorem 7.2 의 2, p.64; 2장 7절의 Remark, p.67; 2장 7절 연습문제 7.1, 7.4, 7.5, 7.7, pp.67–68; 1장 1절 Vector spaces 의 본문과 옆주, p.2; 1장 6절 Invertible transformations and matrices 의 예 3, 4, p.26; 2장 3절 연습문제 3.8 과 그 Note, pp.51–52"
    checked: original
    note: "출처의 Theorem 7.1(p.64)은 행렬 A 에 대하여 rank A = rank Aᵀ 라고 진술하고, 증명은 Ran A 와 Ran Aᵀ 의 차원이 둘 다 A 의 사다리꼴의 피벗의 개수라는 한 문장이다. Theorem 7.2 의 2(p.64)는 dim Ker Aᵀ + rank A = m 이고 이 항목의 (2)의 (ii)와 같은 등식이다. 출처 1장 1절(p.2)의 본문은 책의 많은 구성(특히 1–3장의 모든 것)이 일반 체에서도 되지만 이 책은 실수와 복소수 벡터공간만 다룬다고 적고, 같은 자리의 옆주도 이 책은 실수와 복소수의 경우만 다룬다고 적으며, 2장 7절의 Remark(p.67)는 기저로 늘리는 방법이 임의의 체 위의 벡터공간에서 된다고 적는다. 이 항목은 피벗을 쓰지 않고 A 를 열공간의 기저와 좌표로 A = BC 로 나누어 (1)을 증명한다. (3)의 (다)에서 (라)로 가는 방향은 출처 연습문제 7.7(p.68, Ax = 0 의 해가 하나뿐이면 Aᵀx = b 가 모든 b 에서 풀린다)과 같은 내용이고, (5)의 계수의 부등식은 연습문제 7.4, 7.5(pp.67–68, rank(AB) ≤ rank A, rank(AB) ≤ rank B)와 같은 내용이며, (2)의 (i)은 연습문제 7.1 f)(p.67, 계수는 일차독립인 행의 최대 개수)가 묻는 사실과 같은 결론이고, (5)의 (ii)는 7.1 c)(p.67, 기본 행 연산은 계수를 지킨다)가 묻는 것을 가역행렬을 왼쪽에 곱하는 꼴로 넓힌 것이다. (3)의 (다)에서 (마)로 가는 방향은 2장 3절 연습문제 3.8(p.51, Ax = 0 의 해가 하나뿐이면 A 는 왼쪽 가역)과 같은 내용이고, 그 연습문제의 Note(p.51–52)는 거꾸로 (마)에서 (다)로 가는 방향을 본문에서 보였다고 적는다. 예시 '법 3의 정수 위의 $3 \\times 2$ 행렬의 왼쪽 역' 은 1장 6절(p.26)의 예 3 '열 (1, 1)ᵀ 는 왼쪽 가역이지만 오른쪽 가역이 아니다' 와 같은 현상을 정사각이 아닌 행렬에서 보인 것이고, 확인 질문 '$m < n$인 $m \\times n$ 행렬이 왼쪽 가역일 수 있는가?' 의 경우는 같은 쪽의 예 4 '행 (1, 1) 은 오른쪽 가역이지만 왼쪽 가역이 아니다' 를 포함한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$F$가 [[field|체]]이고 $m$, $n$이 자연수라 하자. $F^n$, $M_{m \times n}(F)$, 성분, $k$번째 열 $\mathbf{a}_k$, $j$번째 행, $e_k$, 단위행렬 $I_n$은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬의 곱과 전치행렬 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이며, $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 생성 $\operatorname{span}_F$, 생성한다, 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이고, 기저와 부분열, 순증가는 [[basis-over-a-field|체 위의 기저와 좌표]]의 것이며, $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. $\operatorname{Ker}$, $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이고, 계수 $\operatorname{rank} A$와 $\operatorname{nullity}$는 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 것이며, 왼쪽 가역, 오른쪽 가역, 가역, 역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이다.

아래에서 $A \in M_{m \times n}(F)$이다. $A$의 $j$번째 행은 $F^n$의 원소이고, $j$번째 항이 $A$의 $j$번째 행인 $F^n$의 원소의 길이 $m$인 열을 $\mathbf{r}_1, \dots, \mathbf{r}_m$으로 쓴다($\mathbf{r}_j$는 이 항목의 진술과 증명에서 쓰는 이름이다). $\operatorname{span}_F(\mathbf{r}_1, \dots, \mathbf{r}_m)$을 **$A$의 행의 생성**이라 한다.

1. (전치의 계수) $\operatorname{rank} A^T = \operatorname{rank} A$이다.
2. (행의 생성)
   - (i) $A$의 행의 생성은 $\operatorname{Ran} T_{A^T}$와 같은 $F^n$의 부분공간이고, 그 차원은 $\operatorname{rank} A$이다.
   - (ii) $\operatorname{nullity} T_{A^T} + \operatorname{rank} A = m$이다. 여기서 $T_{A^T} : F^m \to F^n$이고 $\operatorname{Ker} T_{A^T} = \{y \in F^m : A^T y = 0\}$이다.
   - (iii) $\operatorname{rank} A \le m$이고 $\operatorname{rank} A \le n$이다.
3. (열이 일차독립일 조건) 다음 여섯 조건은 서로 같다.
   - (가) 열 $\mathbf{a}_1, \dots, \mathbf{a}_n$은 일차독립이다.
   - (나) $\operatorname{rank} A = n$이다.
   - (다) $T_A$는 단사이다. 곧 $Ax = 0$인 $x \in F^n$은 $x = 0$뿐이다.
   - (라) 행 $\mathbf{r}_1, \dots, \mathbf{r}_m$은 $F^n$을 생성한다. 곧 $T_{A^T} : F^m \to F^n$은 전사이다.
   - (마) $A$는 왼쪽 가역이다. 곧 $BA = I_n$인 $B \in M_{n \times m}(F)$가 있다.
   - (바) 순증가인 함수 $s : \{1, \dots, n\} \to \{1, \dots, m\}$이 있어, $i$번째 행이 $\mathbf{r}_{s(i)}$인 $n \times n$ 행렬이 가역이다.

   이때 $n \le m$이다. 또 순증가인 $s : \{1, \dots, n\} \to \{1, \dots, m\}$에 대하여, $i$번째 행이 $\mathbf{r}_{s(i)}$인 $n \times n$ 행렬이 가역인 것은 정확히 부분열 $\mathbf{r}_{s(1)}, \dots, \mathbf{r}_{s(n)}$이 $F^n$의 기저일 때이다.
4. (행이 일차독립일 조건) 다음 다섯 조건은 서로 같다.
   - (가) 행 $\mathbf{r}_1, \dots, \mathbf{r}_m$은 일차독립이다.
   - (나) $\operatorname{rank} A = m$이다.
   - (다) $T_A : F^n \to F^m$은 전사이다. 곧 열 $\mathbf{a}_1, \dots, \mathbf{a}_n$은 $F^m$을 생성한다.
   - (라) $A$는 오른쪽 가역이다. 곧 $AC = I_m$인 $C \in M_{n \times m}(F)$가 있다.
   - (마) 순증가인 함수 $s : \{1, \dots, m\} \to \{1, \dots, n\}$이 있어, $k$번째 열이 $\mathbf{a}_{s(k)}$인 $m \times m$ 행렬이 가역이다.

   이때 $m \le n$이다.
5. (곱하면 계수가 커지지 않는다) $p$가 자연수라 하자.
   - (i) $B \in M_{p \times m}(F)$이면 $BA$의 각 행은 $A$의 행의 생성에 속하고, $BA$의 행의 생성은 $A$의 행의 생성에 포함되며, $\operatorname{rank}(BA) \le \operatorname{rank} A$이다.
   - (ii) $B \in M_{m \times m}(F)$가 가역이면 $BA$의 행의 생성은 $A$의 행의 생성과 같고 $\operatorname{rank}(BA) = \operatorname{rank} A$이다.
   - (iii) $C \in M_{n \times p}(F)$이면 $\operatorname{Ran} T_{AC} \subseteq \operatorname{Ran} T_A$이고 $\operatorname{rank}(AC) \le \operatorname{rank} A$이다. $p = n$이고 $C$가 가역이면 $\operatorname{Ran} T_{AC} = \operatorname{Ran} T_A$이고 $\operatorname{rank}(AC) = \operatorname{rank} A$이다.
6. (실수의 경우) $F = \mathbb{R}$이면 이 항목의 $\operatorname{rank} A$는 [[rank-of-a-matrix|행렬의 계수]]의 $\operatorname{rank} A$와 같고, $A^T$는 [[transpose|전치행렬]]의 것과 같으며, (1)은 [[row-rank-equals-column-rank|행 계수와 열 계수]]의 (2)와 같은 등식이다. 또 $A$의 행의 생성은 그 항목의 행공간 $\operatorname{Row} A$와 같은 집합이다.
:::

:::english
Let $F$ be a field and $m$, $n$ natural numbers. $F^n$, $M_{m \times n}(F)$, entries, the $k$-th column $\mathbf{a}_k$, the $j$-th row, $e_k$ and the identity matrix $I_n$ are those of the entry on matrices over a ring; matrix products and the transpose $A^T$ are those of the entry on products and transposes over a ring; $T_A$ is that of the entry on matrices and linear maps over a field. Span, spanning and linear independence, bases, subsequences, strictly increasing maps, $\dim_F$, $\operatorname{Ker}$, $\operatorname{Ran}$, $\operatorname{rank}$, $\operatorname{nullity}$, left and right invertibility, invertibility and inverses are those of the corresponding entries over a field.

Below $A \in M_{m \times n}(F)$. The $j$-th row of $A$ lies in $F^n$; write $\mathbf{r}_1, \dots, \mathbf{r}_m$ for the sequence of length $m$ whose $j$-th term is the $j$-th row of $A$ (a name used in this entry only). $\operatorname{span}_F(\mathbf{r}_1, \dots, \mathbf{r}_m)$ is called the **span of the rows** of $A$.

1. (Rank of the transpose) $\operatorname{rank} A^T = \operatorname{rank} A$.
2. (Span of the rows)
   - (i) The span of the rows of $A$ is the subspace $\operatorname{Ran} T_{A^T}$ of $F^n$, and its dimension is $\operatorname{rank} A$.
   - (ii) $\operatorname{nullity} T_{A^T} + \operatorname{rank} A = m$, where $T_{A^T} : F^m \to F^n$ and $\operatorname{Ker} T_{A^T} = \{y \in F^m : A^T y = 0\}$.
   - (iii) $\operatorname{rank} A \le m$ and $\operatorname{rank} A \le n$.
3. (When the columns are independent) The following six conditions are equivalent: (a) the columns $\mathbf{a}_1, \dots, \mathbf{a}_n$ are linearly independent; (b) $\operatorname{rank} A = n$; (c) $T_A$ is injective, i.e. $Ax = 0$ only for $x = 0$; (d) the rows $\mathbf{r}_1, \dots, \mathbf{r}_m$ span $F^n$, i.e. $T_{A^T} : F^m \to F^n$ is surjective; (e) $A$ is left invertible, i.e. $BA = I_n$ for some $B \in M_{n \times m}(F)$; (f) there is a strictly increasing map $s : \{1, \dots, n\} \to \{1, \dots, m\}$ such that the $n \times n$ matrix whose $i$-th row is $\mathbf{r}_{s(i)}$ is invertible. In this case $n \le m$. Moreover, for a strictly increasing $s : \{1, \dots, n\} \to \{1, \dots, m\}$, the $n \times n$ matrix whose $i$-th row is $\mathbf{r}_{s(i)}$ is invertible exactly when the subsequence $\mathbf{r}_{s(1)}, \dots, \mathbf{r}_{s(n)}$ is a basis of $F^n$.
4. (When the rows are independent) The following five conditions are equivalent: (a) the rows $\mathbf{r}_1, \dots, \mathbf{r}_m$ are linearly independent; (b) $\operatorname{rank} A = m$; (c) $T_A : F^n \to F^m$ is surjective, i.e. the columns span $F^m$; (d) $A$ is right invertible, i.e. $AC = I_m$ for some $C \in M_{n \times m}(F)$; (e) there is a strictly increasing map $s : \{1, \dots, m\} \to \{1, \dots, n\}$ such that the $m \times m$ matrix whose $k$-th column is $\mathbf{a}_{s(k)}$ is invertible. In this case $m \le n$.
5. (Multiplying does not increase the rank) Let $p$ be a natural number.
   - (i) If $B \in M_{p \times m}(F)$, then each row of $BA$ lies in the span of the rows of $A$, the span of the rows of $BA$ is contained in that of $A$, and $\operatorname{rank}(BA) \le \operatorname{rank} A$.
   - (ii) If $B \in M_{m \times m}(F)$ is invertible, then $BA$ and $A$ have the same span of rows and $\operatorname{rank}(BA) = \operatorname{rank} A$.
   - (iii) If $C \in M_{n \times p}(F)$, then $\operatorname{Ran} T_{AC} \subseteq \operatorname{Ran} T_A$ and $\operatorname{rank}(AC) \le \operatorname{rank} A$. If $p = n$ and $C$ is invertible, then $\operatorname{Ran} T_{AC} = \operatorname{Ran} T_A$ and $\operatorname{rank}(AC) = \operatorname{rank} A$.
6. (The real case) If $F = \mathbb{R}$, then $\operatorname{rank} A$ of this entry is $\operatorname{rank} A$ of the entry on the rank of a matrix, $A^T$ is the transpose of the entry on transposes, and (1) is the same equation as (2) of the entry on row rank and column rank. The span of the rows of $A$ is the row space $\operatorname{Row} A$ of that entry.
:::

## 직관

행렬 $A$에는 두 가지 생성이 있습니다. 열들이 $F^m$ 안에서 만드는 생성($\operatorname{Ran} T_A$)과, 행들이 $F^n$ 안에서 만드는 생성입니다. 두 공간은 사는 곳도 다르고 보통 서로 다른 부분공간이지만, (1)과 (2)의 (i)은 두 공간의 차원이 늘 같다고 말합니다.

까닭은 인수분해 하나에 있습니다. 열공간의 기저 $b_1, \dots, b_r$을 열로 하는 $m \times r$ 행렬 $B$를 잡으면, $A$의 각 열은 $b$들의 일차결합이므로 그 계수를 열로 모은 $r \times n$ 행렬 $C$에 대하여 $A = BC$가 됩니다. 전치하면 $A^T = C^T B^T$이고, 이 식은 $A^T$의 열이 모두 $C^T$의 열 $r$개의 일차결합이라는 뜻입니다. 그래서 행의 생성의 차원은 $r$을 넘지 않습니다. 같은 논법을 $A^T$에 쓰면 거꾸로의 부등식도 나옵니다. 이 논법은 체의 계산 법칙과 차원만 쓰므로 실수가 아닌 체에서도 그대로 됩니다.

(3)과 (4)는 이 등식을 "꽉 찬 계수"에 적용한 것입니다. 열이 일차독립이면 계수가 $n$이고, 따라서 행의 생성도 $n$차원, 곧 행들이 $F^n$ 전체를 생성합니다. 그 행들 가운데 $n$개를 골라 $F^n$의 기저를 만들 수 있고, 그 $n$개로 만든 정사각행렬이 가역이며, 그 역행렬이 $A$의 왼쪽 역을 줍니다.

계수는 체에 따라 달라질 수 있습니다. 같은 정수를 성분으로 적은 행렬이라도 어느 체에서 계산하느냐에 따라 계수가 다를 수 있습니다(아래 반례).

## 증명

:::idea
열공간의 기저와 좌표로 $A = BC$로 나누고, 전치해 $A^T = C^T B^T$의 상이 $C^T$의 열 $r$개의 생성 안에 든다는 것에서 $\operatorname{rank} A^T \le \operatorname{rank} A$를 얻는다. $A^T$에 다시 쓰면 같다. 나머지는 이 등식과 차원 정리, 행 몇 개를 골라 내는 행렬의 계산이다.
:::

:::hint
$r = \operatorname{rank} A \ge 1$이면 $\operatorname{Ran} T_A$의 기저 $b_1, \dots, b_r$을 잡고, $A$의 $k$번째 열의 이 기저에 관한 좌표를 $C$의 $k$번째 열로 둔다. 좌표는 하나뿐이므로 고르는 것이 없다.
:::

:::hint
(3)의 (바)에서 (마)로 갈 때는, $i$번째 행이 $e_{s(i)} \in F^m$인 $n \times m$ 행렬 $S$를 쓴다. $SA$의 $i$번째 행은 $A$의 $s(i)$번째 행이다.
:::

:::proof
**쓰는 사실.** [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]을 "생성 항목", [[basis-over-a-field|체 위의 기저와 좌표]]를 "기저 항목", [[dimension-over-a-field|체 위의 차원]]을 "차원 항목", [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]를 "늘리기 항목", [[linear-maps-over-a-field|체 위의 선형사상과 핵]]을 "선형사상 항목", [[matrix-over-a-ring|환 위의 행렬]]을 "행렬 항목", [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]를 "곱 항목", [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]을 "사상 항목", [[rank-nullity-over-a-field|체 위의 차원 정리]]를 "차원 정리", [[invertible-matrix-over-a-field|체 위의 가역행렬]]을 "가역 항목"으로 줄여 부르고 그 번호로 인용한다. 행렬 항목의 (1)의 (v)와 차원 항목의 (6)에 의해 $F^n$은 $F$ 위의 $n$차원 벡터공간이다. 열과 행렬은 값으로 정한다([[recursion-theorem|재귀 정리]]의 (1), 행렬 항목의 (3)).

**보조 사실 (가).** $D \in M_{m \times n}(F)$이면 곱 항목의 (5)의 (ii)에 의해 $D^T$의 $j$번째 열은 $D$의 $j$번째 행이므로, 사상 항목의 (3)의 (ii)에 의해 $\operatorname{Ran} T_{D^T}$는 $D$의 행의 생성이고, 차원 정리의 (3)을 $D^T \in M_{n \times m}(F)$에 쓰면 그 차원은 $\operatorname{rank} D^T$이다.

**1의 증명.** 먼저 $\operatorname{rank} A^T \le \operatorname{rank} A$를 보인다. $r = \operatorname{rank} A$라 하자.

*$r = 0$인 경우.* 차원 항목의 (6)에 의해 $\operatorname{Ran} T_A = \{0\}$이고, 사상 항목의 (3)의 (ii)에 의해 모든 $k$에서 $\mathbf{a}_k = T_A e_k = 0$이다. 행렬 항목의 (2)의 (ii)에 의해 $A = O$이고, 전치의 정의에서 $A^T = O$이므로 $\operatorname{Ran} T_{A^T} = \{0\}$, 곧 $\operatorname{rank} A^T = 0$이다.

*$r \ge 1$인 경우.* 차원 항목의 (4)에 의해 $\operatorname{Ran} T_A$에는 길이 $r$인 기저 $b_1, \dots, b_r$이 있다. 사상 항목의 (3)의 (ii)와 생성 항목의 (2)의 (i)에 의해 각 열 $\mathbf{a}_k$는 $\operatorname{Ran} T_A$에 속하므로, 기저 항목의 정의에 의해 $\mathbf{a}_k = \sum_{j=1}^{r} c_{j,k} b_j$인 스칼라 $c_{1,k}, \dots, c_{r,k}$가 하나뿐이다. 행렬 항목의 (3)에 의해 $j$번째 열이 $b_j$인 $B \in M_{m \times r}(F)$와 $(j, k)$ 성분이 $c_{j,k}$인 $C \in M_{r \times n}(F)$가 있다. 곱 항목의 (1)에 의해 $BC$의 $k$번째 열은
$$
B\mathbf{c}_k = \sum_{j=1}^{r} c_{j,k} b_j = \mathbf{a}_k
$$
이므로 행렬 항목의 (2)의 (ii)에 의해 $A = BC$이다. 곱 항목의 (5)의 (iii)에 의해 $A^T = C^T B^T$이고, 사상 항목의 (5)에 의해 $T_{A^T} = T_{C^T} \circ T_{B^T}$이므로 $\operatorname{Ran} T_{A^T} \subseteq \operatorname{Ran} T_{C^T}$이다. 사상 항목의 (3)의 (ii)에 의해 $\operatorname{Ran} T_{C^T}$는 $C^T$의 열 $r$개의 생성이고, 생성 항목의 (5)에 의해 이 열은 벡터공간 $\operatorname{Ran} T_{C^T}$를 생성하므로 차원 항목의 (5)의 (iv)에 의해 $\operatorname{Ran} T_{C^T}$는 유한차원이고 차원이 $r$ 이하이다. 늘리기 항목의 (5)에 의해 $\operatorname{rank} A^T = \dim_F \operatorname{Ran} T_{A^T} \le r$이다.

이제 이 부등식을 $A^T \in M_{n \times m}(F)$에 쓰면 곱 항목의 (5)의 (i)에 의해 $(A^T)^T = A$이므로 $\operatorname{rank} A \le \operatorname{rank} A^T$이다. 두 부등식에서 $\operatorname{rank} A^T = \operatorname{rank} A$이다.

**2의 증명.** (i) 보조 사실 (가)와 (1)이다. (ii) 차원 정리의 (3)을 $A^T$에 쓰면 $\operatorname{nullity} T_{A^T} + \operatorname{rank} A^T = m$이고, (1)에 의해 $\operatorname{rank} A^T = \operatorname{rank} A$이다. 핵의 꼴은 사상 항목의 (3)의 (ii)이다. (iii) 차원 정리의 (4)의 (iii)을 $T_A : F^n \to F^m$에 쓰면 $\operatorname{rank} A \le m$이고, (4)의 (i)에 의해 $\operatorname{rank} A \le n$이다.

**3의 증명.** $U = \operatorname{span}_F(\mathbf{a}_1, \dots, \mathbf{a}_n)$이라 하면 차원 정리의 (3)에 의해 $\operatorname{rank} A = \dim_F U$이고, 생성 항목의 (5)에 의해 열 $\mathbf{a}$는 벡터공간 $U$를 생성하며 $U$ 안에서의 일차독립은 $F^m$ 안에서의 일차독립과 같다.

*(가) ⇔ (나).* 열이 일차독립이면 $U$의 기저이므로 차원 항목의 (4)에 의해 $\dim_F U = n$이다. 거꾸로 $\dim_F U = n$이면, $U$를 생성하는 길이 $n$인 열 $\mathbf{a}$는 늘리기 항목의 (3)에 의해 $U$의 기저이고 따라서 일차독립이다.

*(나) ⇔ (다).* 차원 정리의 (4)의 (ii)를 $T_A$에 쓰면 $T_A$가 단사인 것은 정확히 $\operatorname{rank} T_A = \dim_F F^n = n$일 때이다. 선형사상 항목의 (2)에 의해 단사인 것은 $\operatorname{Ker} T_A = \{0\}$인 것이다.

*(나) ⇔ (라).* (1)에 의해 $\operatorname{rank} A = n$인 것은 정확히 $\operatorname{rank} T_{A^T} = n$일 때이고, 차원 정리의 (4)의 (iii)을 $T_{A^T} : F^m \to F^n$에 쓰면 이것은 $T_{A^T}$가 전사인 것과 같다. 보조 사실 (가)와 선형사상 항목의 (2)에 의해 $T_{A^T}$가 전사인 것은 행의 생성이 $F^n$인 것과 같다.

*(라) ⇒ (바).* 행 $\mathbf{r}_1, \dots, \mathbf{r}_m$이 $n$차원 공간 $F^n$을 생성하므로 늘리기 항목의 (1)에 의해 이 열은 $F^n$의 기저인 길이 $n$인 부분열을 갖는다. 곧 순증가인 $s : \{1, \dots, n\} \to \{1, \dots, m\}$이 있어 $\mathbf{r}_{s(1)}, \dots, \mathbf{r}_{s(n)}$이 $F^n$의 기저이다. 아래 *기저 판정*에 의해 $i$번째 행이 $\mathbf{r}_{s(i)}$인 행렬은 가역이다.

*기저 판정.* 순증가인 $s$와 $i$번째 행이 $\mathbf{r}_{s(i)}$인 $P \in M_{n \times n}(F)$에 대하여, 곱 항목의 (5)의 (ii)에 의해 $P^T$의 $i$번째 열은 $\mathbf{r}_{s(i)}$이다. 가역 항목의 (2)에 의해 $P^T$가 가역인 것은 정확히 $\mathbf{r}_{s(1)}, \dots, \mathbf{r}_{s(n)}$이 $F^n$의 기저일 때이고, 가역 항목의 (5)의 (iv)와 곱 항목의 (5)의 (i)에 의해 $P^T$가 가역인 것은 정확히 $P = (P^T)^T$가 가역일 때이다.

*(바) ⇒ (마).* $s$와 $P$가 (바)의 것이라 하고, 행렬 항목의 (3)에 의해 $i$번째 행이 $e_{s(i)} \in F^m$인 $S \in M_{n \times m}(F)$를 잡는다. 곱 항목의 (5)의 (iv)에 의해 $SA$의 $i$번째 행은 $A^T e_{s(i)}$이고, 곱 항목의 (1)에 의해 이것은 $A^T$의 $s(i)$번째 열, 곧 (5)의 (ii)에 의해 $\mathbf{r}_{s(i)}$이다. 행렬 항목의 (2)의 (ii)에 의해 $SA = P$이다. $B = P^{-1}S \in M_{n \times m}(F)$로 두면 곱 항목의 (3)에 의해 $BA = P^{-1}(SA) = P^{-1}P = I_n$이다.

*(마) ⇒ (다).* $BA = I_n$이고 $Ax = 0$이면, 곱 항목의 (1), (3)과 (2)에 의해 $x = I_n x = (BA)x = B(Ax) = B0 = 0$이다.

이제 여섯 조건이 서로 같다. 이때 (2)의 (iii)에 의해 $n = \operatorname{rank} A \le m$이다.

**4의 증명.** (3)을 $A^T \in M_{n \times m}(F)$에 쓴다. 곱 항목의 (5)의 (ii)에 의해 $A^T$의 $j$번째 열은 $\mathbf{r}_j$이고 $A^T$의 $k$번째 행은 $\mathbf{a}_k$이다.

*(가) ⇔ (나).* (3)의 (가) ⇔ (나)를 $A^T$에 쓰면 행 $\mathbf{r}$이 일차독립인 것은 정확히 $\operatorname{rank} A^T = m$일 때이고, (1)에 의해 이것은 $\operatorname{rank} A = m$과 같다.

*(나) ⇔ (다).* 차원 정리의 (4)의 (iii)을 $T_A : F^n \to F^m$에 쓴 것이고, 열이 $F^m$을 생성하는 것은 사상 항목의 (3)의 (ii)와 선형사상 항목의 (2)에 의해 $T_A$가 전사인 것과 같다.

*(나) ⇔ (라).* (3)의 (나) ⇔ (마)를 $A^T$에 쓰면 $\operatorname{rank} A^T = m$인 것은 정확히 $DA^T = I_m$인 $D \in M_{m \times n}(F)$가 있을 때이다. 곱 항목의 (5)의 (i), (iii)에 의해 $DA^T = I_m$인 것은 정확히 $AD^T = (DA^T)^T = I_m^T = I_m$일 때이므로, $C = D^T$와 $D = C^T$로 오가면 된다.

*(나) ⇔ (마).* (3)의 (나) ⇔ (바)를 $A^T$에 쓰면 $\operatorname{rank} A^T = m$인 것은 정확히 순증가인 $s : \{1, \dots, m\} \to \{1, \dots, n\}$이 있어 $k$번째 행이 $\mathbf{a}_{s(k)}$인 $m \times m$ 행렬 $Q$가 가역일 때이다. $Q^T$는 $k$번째 열이 $\mathbf{a}_{s(k)}$인 행렬이고, 가역 항목의 (5)의 (iv)에 의해 $Q$가 가역인 것은 정확히 $Q^T$가 가역일 때이다.

이때 (2)의 (iii)에 의해 $m = \operatorname{rank} A \le n$이다.

**5의 증명.** (i) $u$가 $B$의 $j$번째 행이면 곱 항목의 (5)의 (iv)에 의해 $BA$의 $j$번째 행은 $A^T u \in \operatorname{Ran} T_{A^T}$이고, 보조 사실 (가)에 의해 이것은 $A$의 행의 생성에 속한다. 생성 항목의 (2)의 (ii)에 의해 $BA$의 행의 생성은 $A$의 행의 생성에 포함되고, 늘리기 항목의 (5)와 (2)의 (i)을 $BA$와 $A$에 써서 $\operatorname{rank}(BA) \le \operatorname{rank} A$이다. (ii) 곱 항목의 (3), (4)에 의해 $A = B^{-1}(BA)$이므로 (i)을 $B^{-1}$와 $BA$에 쓰면 거꾸로의 포함이 나온다. (iii) 사상 항목의 (5)에 의해 $T_{AC} = T_A \circ T_C$이므로 $\operatorname{Ran} T_{AC} \subseteq \operatorname{Ran} T_A$이고, 늘리기 항목의 (5)에 의해 계수의 부등식이 나온다. $C$가 가역이면 $A = (AC)C^{-1}$이므로 같은 논법으로 거꾸로의 포함이 나온다.

**6의 증명.** 행렬 항목의 (1)의 (v)와 (7)에 의해 $F = \mathbb{R}$이면 $F^n$, $M_{m \times n}(F)$, 열과 행은 선형대수 강의의 $\mathbb{R}^n$, $m \times n$ 행렬, 열과 행과 같고, 곱 항목의 (7)에 의해 $A^T$도 같다. 사상 항목의 (6)에 의해 $T_A$가 [[matrix-vector-product|행렬과 벡터의 곱]]의 $T_A$와 같고, 차원 정리의 (5)에 의해 $\operatorname{rank} T_A$도 같으므로, [[rank-of-a-matrix|행렬의 계수]]의 정의 $\operatorname{rank} A = \operatorname{rank} T_A$에 의해 두 계수는 같다. 생성 항목의 (6)에 의해 행의 생성은 $\operatorname{Row} A$와 같은 집합이다. 따라서 (1)은 [[row-rank-equals-column-rank|행 계수와 열 계수]]의 (2)와 같은 등식이다.
:::

## 예시와 반례

:::example[법 3의 정수 위의 $3 \times 2$ 행렬의 왼쪽 역]
$\mathbb{Z}_3$은 체이다([[finite-integral-domain-is-a-field|유한 정역은 체이다]], [[integers-modulo-n|법 n의 정수]]). 
$$
A = \begin{pmatrix} [1] & [1] \\ [1] & [2] \\ [2] & [0] \end{pmatrix} \in M_{3 \times 2}(\mathbb{Z}_3)
$$
이라 하자. $x_1(1, 1, 2) + x_2(1, 2, 0) = 0$(대괄호를 생략해 적었다)이면 첫째·둘째 성분에서 $x_1 + x_2 = 0$, $x_1 + 2x_2 = 0$이고 빼면 $x_2 = 0$, 따라서 $x_1 = 0$이다. 곧 열이 일차독립이고 (3)에 의해 $\operatorname{rank} A = 2$이다.

(3)의 (바)의 $s$로 $s(1) = 1$, $s(2) = 2$를 잡으면 첫째·둘째 행으로 만든 행렬과 그 역행렬은
$$
P = \begin{pmatrix} [1] & [1] \\ [1] & [2] \end{pmatrix}, \quad P^{-1} = \begin{pmatrix} [2] & [2] \\ [2] & [1] \end{pmatrix}
$$
이다(곱하면 $(4, 3) = (1, 0)$, $(6, 4) = (0, 1)$이 행이 된다). 증명의 $S$는 첫째·둘째 행이 $e_1$, $e_2$인 $2 \times 3$ 행렬이고
$$
B = P^{-1}S = \begin{pmatrix} [2] & [2] & [0] \\ [2] & [1] & [0] \end{pmatrix}
$$
이다. 직접 곱하면 $BA$의 첫째 행은 $2(1, 1) + 2(1, 2) = (4, 6) = (1, 0)$, 둘째 행은 $2(1, 1) + (1, 2) = (3, 4) = (0, 1)$이므로 $BA = I_2$이다.

셋째 행은 $(2, 0) = (1, 1) + (1, 2)$이므로 세 행은 일차종속이다. (4)에 의해 $A$는 오른쪽 가역이 아니고, 실제로
$$
AB = \begin{pmatrix} [1] & [0] & [0] \\ [0] & [1] & [0] \\ [1] & [1] & [0] \end{pmatrix} \ne I_3
$$
이다.
:::

:::counterexample[같은 정수 배열이 체에 따라 계수가 다른 예]
정수 성분의 배열
$$
\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}
$$
을 실행렬로 읽으면 두 행 $(1, 2)$, $(2, 1)$은 $\mathbb{R}$ 위에서 일차독립이다($a(1, 2) + b(2, 1) = 0$이면 $a + 2b = 0$, $2a + b = 0$에서 $3b = 0$이므로 $a = b = 0$). 따라서 계수는 $2$이다. 같은 배열을 $\mathbb{Z}_3$ 위의 행렬 $\begin{pmatrix} [1] & [2] \\ [2] & [1] \end{pmatrix}$로 읽으면 $[2](1, 2) = (2, 4) = (2, 1)$이므로 둘째 행이 첫째 행의 $[2]$배이고, 행의 생성은 $1$차원, 곧 (2)의 (i)에 의해 계수는 $1$이다. "정수를 성분으로 적은 행렬의 계수는 어느 체에서 읽어도 같다"는 거짓이다. 계수를 말할 때는 어느 체 위의 행렬인지를 밝혀야 한다.
:::

## 확인 질문

:::check[$\mathbb{Z}_2$ 위의 $2 \times 4$ 행렬 $A$의 두 행이 일차독립이면 $\operatorname{Ker} T_A$와 $\operatorname{Ker} T_{A^T}$의 차원은 각각 무엇인가?]
$2$와 $0$이다. (4)에 의해 $\operatorname{rank} A = 2$이고, [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)에 의해 $\operatorname{nullity} T_A = 4 - 2 = 2$, (2)의 (ii)에 의해 $\operatorname{nullity} T_{A^T} = 2 - 2 = 0$이다.
:::

:::check[$m < n$인 $m \times n$ 행렬이 왼쪽 가역일 수 있는가?]
없다. 왼쪽 가역이면 (3)의 (마)가 성립하므로 (3)에 의해 $n \le m$이어야 한다.
:::

:::check[정사각행렬 $A$의 열이 일차독립이면 행도 일차독립인가?]
그렇다. $m = n$이면 (3)에 의해 $\operatorname{rank} A = n = m$이고, (4)에 의해 행이 일차독립이다.
:::
