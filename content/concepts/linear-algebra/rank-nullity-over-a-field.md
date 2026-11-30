---
title: 체 위의 차원 정리
title_en: Rank–Nullity Theorem over a Field
aliases: [체 위의 계수-퇴화차수 정리, 체 위의 계수와 퇴화차수, rank-nullity theorem over a field, dimension theorem over a field]
kind: theorem
field: linear-algebra
msc: ["15A03"]
level: undergrad
summary: 체 F 위의 유한차원 벡터공간에서 나가는 선형사상의 핵과 상이 유한차원이라는 것을 보이고 계수와 퇴화차수를 정의한 뒤, 퇴화차수와 계수의 합이 정의역의 차원이라는 것과, 핵의 기저를 늘린 기저의 나머지 항의 상이 상의 기저라는 것을 증명한다. 행렬이 정하는 사상과 실수의 경우도 다룬다.
requires: [set, function, finite-set, recursion-theorem, even-and-odd, injective-surjective-bijective, group, ring, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, vector-space, linear-map, rank-and-nullity, rank-nullity-theorem, complex-number, complex-field]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "2장 7절 Fundamental subspaces of a matrix. Rank, 7.3절 The Rank Theorem. Dimensions of fundamental subspaces 의 Theorem 7.2 와 그 증명, pp.64–65; 2장 7절 연습문제 7.13, p.68"
    checked: original
    note: "출처의 Theorem 7.2 (1)은 m × n 행렬 A(Fⁿ 에서 Fᵐ 으로의 선형사상)에 대하여 dim Ker A + dim Ran A = dim Ker A + rank A = n 이라고 진술하고, 증명은 자유변수의 개수(dim Ker A)와 피벗의 개수(rank A)를 더하면 열의 개수라는 것이다(pp.64–65). 이 항목은 피벗을 쓰지 않고, 핵의 기저를 정의역의 기저로 늘려 나머지 항의 상이 상의 기저가 된다는 것을 (2)의 (ii)로 증명하며, 정의역을 Fⁿ 이 아닌 유한차원 F 위의 벡터공간 V 로 둔다. 행렬판은 (3)이다. 반례 '핵과 상이 같은 사상' 은 출처 연습문제 7.13(p.68, 행렬 (1 i; i −1) 의 Ran A 와 Ker A 의 관계를 묻는다 — 그 행렬에서 둘은 같다)과 같은 결론이고, 확인 질문 '$\\mathbb{C}^3$에서 $\\mathbb{C}^3$로의 선형사상의 핵과 상이 같을 수 있는가?' 도 같은 관계를 묻는다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(진술 번호의 뒤 단원 경로 대조, 단원 글의 출처 문장 표본). 독립 검토 없음"
added: 2026-11-29
---

:::statement
$F$가 [[field|체]]이고 $V$, $W$가 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이라 하자. 부분공간과 생성 $\operatorname{span}_F$, 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이고, 기저는 [[basis-over-a-field|체 위의 기저와 좌표]], 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. 부분공간은 그 항목의 (1)의 (ii)의 연산으로 벡터공간으로 보고, 그 유한차원과 차원은 이 벡터공간에 대해 말한다. 선형사상, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이고, $F^n$, $M_{m \times n}(F)$, 열 $\mathbf{a}_k$, $T_A$는 [[matrix-over-a-ring|환 위의 행렬]]과 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 아래에서 $V$는 유한차원이고 $T : V \to W$는 선형사상이다. $W$는 유한차원이 아니어도 된다.

1. (핵과 상의 차원) $\operatorname{Ker} T$와 $\operatorname{Ran} T$는 유한차원이다. 그래서 $T$의 **계수**(rank)를 $\operatorname{rank} T = \dim_F \operatorname{Ran} T$로, **퇴화차수**(nullity)를 $\operatorname{nullity} T = \dim_F \operatorname{Ker} T$로 정한다. 둘 다 $0$ 이상의 정수이다.
2. (차원 정리)
   - (i) $\operatorname{nullity} T + \operatorname{rank} T = \dim_F V$이다.
   - (ii) $n = \dim_F V$, $q = \operatorname{nullity} T$라 하고, $b_1, \dots, b_n$이 $V$의 기저이며 처음 $q$개 $b_1, \dots, b_q$가 $\operatorname{Ker} T$의 기저라 하자. 그러면 $j$번째 항이 $Tb_{q+j}$인 길이 $n - q$인 열 $Tb_{q+1}, \dots, Tb_n$은 $\operatorname{Ran} T$의 기저이다. 이런 $V$의 기저 $b_1, \dots, b_n$은 언제나 있다.
3. (행렬판) $m$, $n$이 자연수이고 $A \in M_{m \times n}(F)$이면 $\operatorname{nullity} T_A + \operatorname{rank} T_A = n$이고, $\operatorname{rank} T_A = \dim_F \operatorname{span}_F(\mathbf{a}_1, \dots, \mathbf{a}_n)$이다. 이 수를 $A$의 **계수**라 하고 $\operatorname{rank} A$로 쓴다.
4. (따름)
   - (i) $\operatorname{nullity} T \le \dim_F V$이고 $\operatorname{rank} T \le \dim_F V$이다.
   - (ii) $T$가 단사인 것은 정확히 $\operatorname{nullity} T = 0$일 때이고, 정확히 $\operatorname{rank} T = \dim_F V$일 때이다.
   - (iii) $W$가 유한차원이면 $\operatorname{rank} T \le \dim_F W$이고, $T : V \to W$가 전사인 것은 정확히 $\operatorname{rank} T = \dim_F W$일 때이다.
   - (iv) $W = V$이면, $T$가 단사가 아닌 것은 정확히 $\dim_F \operatorname{Ran} T < \dim_F V$일 때이다.
5. (실수의 경우) $V$, $W$가 [[vector-space|벡터공간]]이고 [[vector-space-over-a-field|체 위의 벡터공간]]의 (2)에 의해 $\mathbb{R}$ 위의 벡터공간으로 본다고 하자. 이 항목의 $\operatorname{rank} T$와 $\operatorname{nullity} T$는 [[rank-and-nullity|계수와 퇴화차수]]의 것과 같고, (2)의 (i)은 [[rank-nullity-theorem|차원 정리]]와 같은 등식이다.
:::

:::english
Let $F$ be a field and $V$, $W$ vector spaces over $F$. Subspaces, the span $\operatorname{span}_F$ and linear independence are those of the entry on span and independence over a field; bases are those of the entry on bases over a field; finite-dimensionality and $\dim_F$ are those of the entry on dimension over a field. A subspace is regarded as a vector space with the operations of (1)(ii) of that entry, and its finite-dimensionality and dimension refer to this vector space. Linear maps, $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the entry on linear maps over a field, and $F^n$, $M_{m \times n}(F)$, columns $\mathbf{a}_k$ and $T_A$ are those of the entries on matrices over a ring and on matrices and linear maps over a field. Below, $V$ is finite-dimensional and $T : V \to W$ is a linear map; $W$ need not be finite-dimensional.

1. (Dimensions of kernel and range) $\operatorname{Ker} T$ and $\operatorname{Ran} T$ are finite-dimensional. Hence we define the **rank** of $T$ as $\operatorname{rank} T = \dim_F \operatorname{Ran} T$ and the **nullity** as $\operatorname{nullity} T = \dim_F \operatorname{Ker} T$. Both are integers $\ge 0$.
2. (Rank–nullity theorem)
   - (i) $\operatorname{nullity} T + \operatorname{rank} T = \dim_F V$.
   - (ii) Let $n = \dim_F V$, $q = \operatorname{nullity} T$, and let $b_1, \dots, b_n$ be a basis of $V$ whose first $q$ terms $b_1, \dots, b_q$ form a basis of $\operatorname{Ker} T$. Then the sequence $Tb_{q+1}, \dots, Tb_n$ of length $n - q$ whose $j$-th term is $Tb_{q+j}$ is a basis of $\operatorname{Ran} T$. Such a basis $b_1, \dots, b_n$ of $V$ always exists.
3. (Matrix version) If $m$, $n$ are natural numbers and $A \in M_{m \times n}(F)$, then $\operatorname{nullity} T_A + \operatorname{rank} T_A = n$ and $\operatorname{rank} T_A = \dim_F \operatorname{span}_F(\mathbf{a}_1, \dots, \mathbf{a}_n)$. This number is called the **rank** of $A$ and written $\operatorname{rank} A$.
4. (Consequences)
   - (i) $\operatorname{nullity} T \le \dim_F V$ and $\operatorname{rank} T \le \dim_F V$.
   - (ii) $T$ is injective exactly when $\operatorname{nullity} T = 0$, and exactly when $\operatorname{rank} T = \dim_F V$.
   - (iii) If $W$ is finite-dimensional, then $\operatorname{rank} T \le \dim_F W$, and $T : V \to W$ is surjective exactly when $\operatorname{rank} T = \dim_F W$.
   - (iv) If $W = V$, then $T$ is not injective exactly when $\dim_F \operatorname{Ran} T < \dim_F V$.
5. (The real case) Let $V$, $W$ be vector spaces, regarded as vector spaces over $\mathbb{R}$ by (2) of the entry on vector spaces over a field. Then $\operatorname{rank} T$ and $\operatorname{nullity} T$ of this entry are those of the entry on rank and nullity, and (2)(i) is the same equation as the rank–nullity theorem.
:::

## 직관

선형사상 $T$는 정의역의 차원을 두 몫으로 나눕니다. 한 몫은 $T$가 $0$으로 보내 "잃어버리는" 방향들, 곧 핵이고, 다른 한 몫은 살아남아 상을 채우는 방향들입니다. 차원 정리는 두 몫을 더하면 정의역의 차원이 된다는 것입니다.

비유하자면 $V$의 기저는 손전등 $n$개이고, $T$는 그 빛을 벽에 비추는 일입니다. 핵의 기저를 이루는 $q$개는 벽에 아무 자국도 남기지 않습니다. (2)의 (ii)는 나머지 $n - q$개가 남기는 자국이 서로 겹치지 않고(일차독립) 벽에 생기는 그림 전체(상)를 만든다는 것입니다. 이 비유에서 "겹치지 않는다"가 일차독립, "그림 전체"가 생성에 해당합니다.

차원 정리는 차원에 대한 등식일 뿐, 핵과 상이 $V$를 나누어 갖는다는 뜻이 아닙니다. $W = V$이어도 핵과 상이 같은 부분공간일 수 있습니다(아래 반례).

## 증명

:::idea
핵의 기저를 $V$의 기저로 늘리고, 늘린 항들의 상이 상의 기저라는 것을 보인다. 늘린 항의 개수가 계수이다.
:::

:::hint
$\sum_{j} c_j Tb_{q+j} = 0$이면 $\sum_{j} c_j b_{q+j}$는 핵에 들어 $b_1, \dots, b_q$의 일차결합이다. 두 일차결합을 빼서 $V$의 기저의 일차독립을 쓴다.
:::

:::proof
**쓰는 사실.** [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]을 "생성 항목", [[dimension-over-a-field|체 위의 차원]]을 "차원 항목", [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]를 "늘리기 항목", [[linear-maps-over-a-field|체 위의 선형사상과 핵]]을 "선형사상 항목"으로 줄여 부르고 그 번호로 인용한다. 합의 쪼개기와 첨자 옮기기는 [[finite-sums-in-a-ring|환의 유한 합]]의 (4), (5), (3)이다. 열은 값으로 정한다([[recursion-theorem|재귀 정리]]의 (1)).

**1의 증명.** 선형사상 항목의 (2)에 의해 $\operatorname{Ker} T$는 $V$의 부분공간이므로 늘리기 항목의 (5)에 의해 유한차원이다. $V$의 기저 $b_1, \dots, b_n$($n = \dim_F V$, 차원 항목의 (4))에 대하여 선형사상 항목의 (2)에 의해 $\operatorname{Ran} T = \operatorname{span}_F(Tb_1, \dots, Tb_n)$이고, 생성 항목의 (5)에 의해 이 열은 벡터공간 $\operatorname{Ran} T$를 생성하므로 차원 항목의 (5)의 (iv)에 의해 $\operatorname{Ran} T$는 유한차원이다.

**2의 증명.** 먼저 (ii)의 기저가 있다는 것: 차원 항목의 (4)에 의해 $\operatorname{Ker} T$에는 길이 $q$인 기저 $u_1, \dots, u_q$가 있고, 이 열은 $V$에서도 일차독립이다(생성 항목의 (5)). 늘리기 항목의 (2)에 의해 처음 $q$개가 $u_1, \dots, u_q$인 길이 $n$인 $V$의 기저가 있다.

이제 $b_1, \dots, b_n$이 (ii)의 기저라 하고 $d_j = Tb_{q+j}$($1 \le j \le n - q$)로 둔다. 늘리기 항목의 (2)에서 $q \le n$이다.

*생성한다.* $w \in \operatorname{Ran} T$이면 $w = Tv$인 $v$가 있고 $v = \sum_{k=1}^{n} \alpha_k b_k$이다. 선형사상 항목의 (1)과 환의 유한 합의 (4)에 의해
$$
\begin{aligned}
w &= \sum_{k=1}^{q} \alpha_k Tb_k + \sum_{k=q+1}^{n} \alpha_k Tb_k \\
&= \sum_{j=1}^{n-q} \alpha_{q+j} d_j
\end{aligned}
$$
이다. 둘째 줄은 $k \le q$에서 $b_k \in \operatorname{Ker} T$라 $\alpha_k Tb_k = \alpha_k 0 = 0$이므로 앞의 합이 $0$이고([[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (i), 환의 유한 합의 (6)의 (iv)), 뒤의 합의 첨자를 $q$만큼 옮긴 것이다(환의 유한 합의 (5)). 거꾸로 $d_j \in \operatorname{Ran} T$이므로 생성 항목의 (2)의 (ii)에 의해 $\operatorname{span}_F(d_1, \dots, d_{n-q}) = \operatorname{Ran} T$이다.

*일차독립이다.* $\sum_{j=1}^{n-q} c_j d_j = 0$이라 하자. $x = \sum_{j=1}^{n-q} c_j b_{q+j}$로 두면 선형사상 항목의 (1)에 의해 $Tx = 0$, 곧 $x \in \operatorname{Ker} T$이다. $b_1, \dots, b_q$가 $\operatorname{Ker} T$를 생성하므로 $x = \sum_{k=1}^{q} a_k b_k$인 스칼라 $a_k$가 있다. 앞의 $q$개 항이 $-a_k$이고 뒤의 $n - q$개 항이 $c_j$인 길이 $n$인 스칼라의 열 $\gamma$를 잡으면, 환의 유한 합의 (4), (5)와 체 위의 벡터공간의 (1)의 (iii), 환의 유한 합의 (6)의 (ii)에 의해 $\sum_{k=1}^{n} \gamma_k b_k = -x + x = 0$이다. $b$가 일차독립이므로 모든 $\gamma_k = 0$이고, 특히 모든 $c_j = 0$이다.

따라서 $d_1, \dots, d_{n-q}$는 $\operatorname{Ran} T$의 기저이고(생성 항목의 (5)), 차원 항목의 (4)에 의해 $\operatorname{rank} T = n - q$, 곧 (i)이 성립한다.

**3의 증명.** [[matrix-over-a-ring|환 위의 행렬]]의 (1)의 (v)와 차원 항목의 (6)에 의해 $F^n$은 $n$차원이고, [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (i)에 의해 $T_A$는 선형사상이다. (2)의 (i)이 첫 등식이다. 같은 항목의 (3)의 (ii)에 의해 $\operatorname{Ran} T_A = \operatorname{span}_F(\mathbf{a}_1, \dots, \mathbf{a}_n)$이다.

**4의 증명.** (i) (2)의 (i)에서 두 수가 $0$ 이상의 정수이므로 각각 $\dim_F V$ 이하이다. (ii) 선형사상 항목의 (2)에 의해 $T$가 단사인 것은 정확히 $\operatorname{Ker} T = \{0\}$일 때이고, 차원 항목의 (6)에 의해 이것은 $\operatorname{nullity} T = 0$과 같으며, (2)의 (i)에 의해 $\operatorname{rank} T = \dim_F V$와 같다. (iii) $\operatorname{Ran} T$는 $W$의 부분공간이므로 늘리기 항목의 (5)에 의해 $\operatorname{rank} T \le \dim_F W$이고, 같은 곳에 의해 등호인 것은 정확히 $\operatorname{Ran} T = W$일 때, 곧 선형사상 항목의 (2)에 의해 $T$가 전사일 때이다. (iv) (ii)의 대우와 (i)이다.

**5의 증명.** 생성 항목의 (6)과 차원 항목의 (7)에 의해 $\mathbb{R}$ 위의 벡터공간으로 본 $V$, $W$의 부분공간과 그 차원은 선형대수 강의의 것과 같고, 선형사상 항목의 (9)에 의해 선형사상도 같다. 핵과 상은 같은 식으로 정한 같은 집합이다. 따라서 [[rank-and-nullity|계수와 퇴화차수]]의 $\operatorname{rank} T$, $\operatorname{nullity} T$와 같고, [[rank-nullity-theorem|차원 정리]]는 그 둘의 합이 $\dim V$라는 같은 등식이다.
:::

## 예시와 반례

:::example[복소 $2 \times 3$ 행렬의 계수와 퇴화차수]
$$
A = \begin{pmatrix} 1 & 0 & i \\ 0 & 1 & 1 \end{pmatrix} \in M_{2 \times 3}(\mathbb{C})
$$
이라 하자. 열 $\mathbf{a}_1 = e_1$, $\mathbf{a}_2 = e_2$가 $\mathbb{C}^2$를 생성하므로 (3)에 의해 $\operatorname{rank} A = 2$이고, (2)의 (i)에 의해 $\operatorname{nullity} T_A = 3 - 2 = 1$이다. 직접 구하면 $Ax = 0$은 $x_1 + i x_3 = 0$, $x_2 + x_3 = 0$이므로 $x = x_3(-i, -1, 1)$이고, 핵은 $\operatorname{span}_{\mathbb{C}}((-i, -1, 1))$로 $1$차원이다. 검산하면 $A(-i, -1, 1) = (-i + i,\ -1 + 1) = (0, 0)$이다.
:::

:::counterexample[핵과 상이 같은 사상]
$T : F^2 \to F^2$를 $T(x_1, x_2) = (x_2, 0)$으로 정하면 $T$는 선형사상이다($T = T_A$, $A$는 $(1, 2)$ 성분만 $1$이고 나머지가 $0$인 행렬). $Tx = 0$인 것은 정확히 $x_2 = 0$일 때이므로 $\operatorname{Ker} T = \operatorname{span}_F(e_1)$이고, 값이 모두 $(x_2, 0)$ 꼴이므로 $\operatorname{Ran} T = \operatorname{span}_F(e_1)$이다. 퇴화차수와 계수는 $1 + 1 = 2$로 (2)의 (i)을 만족하지만, 핵과 상은 같은 부분공간이라 둘을 합쳐도 $F^2$가 되지 않는다.
:::

## 확인 질문

:::check[선형사상 $T : F^4 \to F^2$가 전사이면 $\operatorname{Ker} T$의 차원은 무엇인가?]
$2$이다. (4)의 (iii)에 의해 $\operatorname{rank} T = \dim_F F^2 = 2$이고, (2)의 (i)에 의해 $\operatorname{nullity} T = 4 - 2 = 2$이다.
:::

:::check[$\mathbb{C}^3$에서 $\mathbb{C}^3$로의 선형사상의 핵과 상이 같을 수 있는가?]
없다. 같다면 $\operatorname{nullity} T = \operatorname{rank} T$이고 (2)의 (i)에 의해 $2 \cdot \operatorname{rank} T = 3$이어야 하는데, $3$은 짝수가 아니다([[even-and-odd|짝수와 홀수]]).
:::
