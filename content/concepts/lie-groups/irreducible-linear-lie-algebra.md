---
title: 기약으로 작용하는 리 대수의 근기
title_en: Radical of an Irreducible Linear Lie Algebra
aliases: [기약 선형 리 대수, sl_n(ℂ) 의 반단순성, 대각합이 0 인 기약 리 대수, irreducible linear Lie algebra, semisimplicity criterion for linear Lie algebras]
kind: theorem
field: lie-groups
msc: ["17B20", "17B10"]
level: undergrad
summary: 유한차원 복소 리 대수의 기약 표현에서 근기의 원소는 스칼라배로 작용한다. 따라서 복소 벡터공간에 기약으로 작용하는 선형사상의 리 대수는, 모든 원소의 대각합이 0 이면 반단순이다. 예로 대각합이 0 인 복소 정사각행렬 전체의 리 대수가 반단순임을 보인다.
requires: [complex-field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, invariant-subspace-over-a-field, trace-over-a-field, trace-of-linear-map-over-a-field, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, homomorphism-theorems-for-lie-algebras, simple-lie-algebra, solvable-lie-algebra, invariance-lemma-for-lie-ideals, lie-theorem, radical-of-a-lie-algebra]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "16절 Semisimple and reductive Lie algebras, the Cartan criteria, 16.1 의 Example 16.5, p.82, Proposition 16.9 와 그 증명, p.83; 16.2 의 Example 16.15, Proposition 16.16 뒤의 글, p.84"
    checked: original
    note: "출처 Proposition 16.9 의 증명이 기약 표현에서 근기의 원소가 스칼라배로 작용한다는 것을 리 정리와 불변성 보조정리로 보인다. 이 항목의 (1)이 그 단계이고, 증명은 같은 길이다. 예시 '3차원 회전에서 온 리 대수' 는 Example 16.5 가 단순이라고 적는 so_3 이다. Example 16.15 는 sl_n 이 반단순이라는 것((5))을 대각합 형식이 비퇴화라는 것과 중심이 0 이라는 것으로 보이고, Proposition 16.16 뒤의 글은 n 이 2 가 아닐 때의 so_n 도 반단순이라고 적는다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.5 Lie's Theorem, Lemma 1.5.1 과 그 증명, p.29–30, Proposition 1.5.2, Example 1.5.3, p.30; 1.6 The classical Lie algebras, Exercise 1.6.2 의 (a), p.37, Proposition 1.6.3, p.37–38"
    checked: original
    note: "출처 Proposition 1.5.2 는 대각합이 0 이고 기약으로 작용하는 리 대수가 반단순이라는 것((3)의 앞부분)을 가환 아이디얼에 관한 Lemma 1.5.1 로 보인다. 이 항목은 리 정리를 쓰는 다른 길이다. Example 1.5.3 은 sl(V) 가 반단순이라는 것((5))과, 표수가 p 인 체 위의 sl_p 는 반단순이 아니라는 것을 적는다. 반례 '표수가 차원을 나눌 때 깨지는 예' 는 p = 2 인 경우이다. 예시 '3차원 회전에서 온 리 대수' 는 n 이 3 이상일 때 비퇴화인 대칭 형식이나 교대 형식의 리 대수가 기약으로 작용하고(Exercise 1.6.2) 그래서 반단순이라는 Proposition 1.6.3 에서, 행렬이 단위행렬이고 n = 3 인 경우이다."
  - ref: hall-groups-and-representations
    loc: "Chapter 6 The Representations of SU(3), and Beyond, 7. Complex Semisimple Lie Algebras 의 셋째 문단, p.115"
    checked: original
    note: "출처는 복소 반단순 리 대수의 예로 sl(n; ℂ), n 이 3 이상인 so(n; ℂ), sp(n; ℂ) 를 증명 없이 든다. (5)의 sl_n 과 예시 '3차원 회전에서 온 리 대수' 가 여기에 든다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$V$가 $\mathbb{C}$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이고 $V \ne \{0_V\}$라 하자. [[lie-algebra|리 대수]] $L(V, V)$, 부분 리 대수, $\mathfrak{gl}_n(\mathbb{C})$, $\mathfrak{sl}_n(\mathbb{C})$는 그 항목의 것이고, 표현, 표준 표현, 기약 표현은 [[representation-of-a-lie-algebra|리 대수의 표현]], 중심 $Z(M)$은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], 근기 $\operatorname{Rad} L$과 반단순은 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]], 대각합은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. $i_V$는 항등함수이다.

$M$이 $L(V, V)$의 부분 리 대수일 때, $M$이 **$V$에 기약으로 작용한다**는 것은 정확히 $V$의 부분공간 $U$로서 모든 $T \in M$에 대하여 [[invariant-subspace-over-a-field|불변]]인 것이 $\{0_V\}$와 $V$뿐일 때이다. $T$를 $T$로 보내는 함수 $M \to L(V, V)$가 $M$의 기약 표현이라는 말과 같다.

1. (기약 표현과 근기) $L$이 $\mathbb{C}$ 위의 유한차원 리 대수이고 $(V, \sigma)$가 $L$의 기약 표현이면, 선형사상 $\lambda : \operatorname{Rad} L \to \mathbb{C}$가 있어 모든 $r \in \operatorname{Rad} L$에서 $\sigma(r) = \lambda(r)\, i_V$이다. $r \in \operatorname{Rad} L$이고 $\operatorname{tr} \sigma(r) = 0$이면 $\sigma(r) = o$이다. 특히 $r \in \operatorname{Rad} L \cap [L, L]$이면 $\sigma(r) = o$이다.

(2)와 (3)에서 $M$은 $V$에 기약으로 작용하는 $L(V, V)$의 부분 리 대수이다.

2. (근기는 스칼라 사상) $\operatorname{Rad} M = Z(M) = M \cap \operatorname{span}_{\mathbb{C}}(i_V)$이다.
3. (반단순) $M$이 반단순인 것은 정확히 $i_V \notin M$일 때이다. 특히 모든 $T \in M$에서 $\operatorname{tr} T = 0$이면 $M$은 반단순이다.
4. (단사인 기약 표현) $L$이 $\mathbb{C}$ 위의 유한차원 리 대수이고 $(V, \sigma)$가 $L$의 기약 표현이며, $\sigma$가 단사이고 모든 $x \in L$에서 $\operatorname{tr} \sigma(x) = 0$이면, $L$은 반단순이다.
5. ($\mathfrak{sl}_n(\mathbb{C})$) $n$이 자연수라 하자. $\mathfrak{sl}_n(\mathbb{C})$와 $\mathfrak{gl}_n(\mathbb{C})$의 $\mathbb{C}^n$ 위의 표준 표현은 기약 표현이다. $\mathfrak{sl}_n(\mathbb{C})$는 반단순이고 $\operatorname{Rad} \mathfrak{gl}_n(\mathbb{C}) = \operatorname{span}_{\mathbb{C}}(I_n)$이다.
:::

:::english
Let $V$ be a finite-dimensional vector space over $\mathbb{C}$ with $V \ne \{0_V\}$. The Lie algebra $L(V, V)$, Lie subalgebras, $\mathfrak{gl}_n(\mathbb{C})$ and $\mathfrak{sl}_n(\mathbb{C})$ are those of the entry on Lie algebras; representations, the standard representation and irreducible representations are those of the entry on representations of a Lie algebra, the center $Z(M)$ that of the entry on operations on ideals, centralizers and normalizers, the radical $\operatorname{Rad} L$ and semisimple those of the entry on the radical of a Lie algebra, and the trace that of the entry on traces of linear maps over a field. $i_V$ is the identity function.

For a Lie subalgebra $M$ of $L(V, V)$, we say that $M$ **acts irreducibly on $V$** exactly when the only subspaces $U$ of $V$ invariant under every $T \in M$ are $\{0_V\}$ and $V$. This is the same as saying that the function $M \to L(V, V)$ sending $T$ to $T$ is an irreducible representation of $M$.

1. (Irreducible representations and the radical) If $L$ is a finite-dimensional Lie algebra over $\mathbb{C}$ and $(V, \sigma)$ is an irreducible representation of $L$, there is a linear map $\lambda : \operatorname{Rad} L \to \mathbb{C}$ with $\sigma(r) = \lambda(r)\, i_V$ for every $r \in \operatorname{Rad} L$. If $r \in \operatorname{Rad} L$ and $\operatorname{tr} \sigma(r) = 0$, then $\sigma(r) = o$. In particular, if $r \in \operatorname{Rad} L \cap [L, L]$, then $\sigma(r) = o$.

In (2) and (3), $M$ is a Lie subalgebra of $L(V, V)$ acting irreducibly on $V$.

2. (The radical consists of scalar maps) $\operatorname{Rad} M = Z(M) = M \cap \operatorname{span}_{\mathbb{C}}(i_V)$.
3. (Semisimple) $M$ is semisimple exactly when $i_V \notin M$. In particular, if $\operatorname{tr} T = 0$ for every $T \in M$, then $M$ is semisimple.
4. (Injective irreducible representations) If $L$ is a finite-dimensional Lie algebra over $\mathbb{C}$, $(V, \sigma)$ is an irreducible representation of $L$, $\sigma$ is injective and $\operatorname{tr} \sigma(x) = 0$ for every $x \in L$, then $L$ is semisimple.
5. ($\mathfrak{sl}_n(\mathbb{C})$) Let $n$ be a natural number. The standard representations of $\mathfrak{sl}_n(\mathbb{C})$ and $\mathfrak{gl}_n(\mathbb{C})$ on $\mathbb{C}^n$ are irreducible. $\mathfrak{sl}_n(\mathbb{C})$ is semisimple and $\operatorname{Rad} \mathfrak{gl}_n(\mathbb{C}) = \operatorname{span}_{\mathbb{C}}(I_n)$.
:::

## 직관

어떤 리 대수가 반단순인지 정의대로 확인하려면 가해 아이디얼을 모두 뒤져야 합니다. 이 정리는 훨씬 쉬운 길을 줍니다. 리 대수가 행렬로 주어져 있다면, 벡터공간을 쪼개지 못한다는 것과 대각합이 $0$이라는 것 두 가지만 보면 됩니다.

까닭은 이렇습니다. 근기 $R$는 가해이므로 리 정리에 의해 공통 고유벡터를 갖습니다. 그런 벡터들의 공간은 불변성 보조정리에 의해 리 대수 전체에 대하여 불변입니다. 쪼갤 수 없으니 그 공간은 $V$ 전체여야 하고, 따라서 $R$의 원소는 모든 벡터를 같은 배로 늘이는 스칼라 사상입니다. 대각합이 $0$인 스칼라 사상은 영사상뿐이므로 $R = \{o\}$입니다.

$\mathfrak{gl}_n(\mathbb{C})$와 $\mathfrak{sl}_n(\mathbb{C})$를 견주어 보면 두 조건의 몫이 갈립니다. 둘 다 $\mathbb{C}^n$을 쪼개지 못합니다. 하지만 $\mathfrak{gl}_n(\mathbb{C})$에는 단위행렬이 들어 있고, 그 스칼라배가 그대로 근기입니다. 대각합이 $0$이라는 조건은 이 스칼라행렬을 걷어 내는 일만 합니다.

## 증명

:::idea
근기는 가해이므로 [[lie-theorem|리 정리]]에 의해 공통 고유벡터가 있고, 근기는 아이디얼이므로 [[invariance-lemma-for-lie-ideals|불변성 보조정리]]의 (4)를 쓸 수 있다. 나머지는 스칼라 사상의 대각합이 차원의 배수라는 것이다.
:::

:::hint
$(V, \sigma)$를 $\operatorname{Rad} L$로 제한하면 가해 리 대수의 표현이다.
:::

:::hint
(5)에서는 $\{0\}$이 아닌 불변 부분공간에 $v \ne 0$이 있을 때, $v_k \ne 0$인 $k$를 골라 $(j, k)$ 성분만 $1$인 행렬($j \ne k$)을 $v$에 곱해 본다.
:::

:::proof
**쓰는 사실.** "대각합의 (n)"은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], "괄호의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], "근기의 (n)"은 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]]의 (n)이다. $c \in \mathbb{C}$이면 대각합의 (3)의 (iii)에 의해 $\operatorname{tr}(c\, i_V)$는 자연수 $\dim_{\mathbb{C}} V$를 복소수로 본 것과 $c$의 곱이다. $\dim_{\mathbb{C}} V \ge 1$이므로 $\operatorname{tr}(c\, i_V) = 0$이면 $c = 0$이다([[complex-field|복소수체]]의 (2)의 (i)).

**1의 증명.** $R = \operatorname{Rad} L$은 가해이고, $\sigma$를 $R$로 제한한 것은 $R$의 $V$ 위의 표현이다. [[lie-theorem|리 정리]]의 (1)에 의해 $v \ne 0_V$와 함수 $\lambda : R \to \mathbb{C}$가 있어 모든 $r \in R$에서 $\sigma(r)v = \lambda(r)v$이다. $R$는 $L$의 아이디얼이고 $(V, \sigma)$는 $L$의 기약 표현이므로 [[invariance-lemma-for-lie-ideals|불변성 보조정리]]의 (1)과 (4)에 의해 $\lambda$는 선형이고 $\sigma(r) = \lambda(r)\, i_V$이다. $\operatorname{tr} \sigma(r) = 0$이면 $\lambda(r) = 0$이다. $r \in [L, L]$이면 $\sigma(r)$는 $\sigma(x) \circ \sigma(y) - \sigma(y) \circ \sigma(x)$ 꼴의 유한 합이므로 대각합의 (3)에 의해 $\operatorname{tr} \sigma(r) = 0$이다.

**2의 증명.** $M$은 유한차원이고 $\operatorname{Rad} M$이 있다. 포함 $M \to L(V, V)$에 (1)을 쓰면 $\operatorname{Rad} M \subseteq M \cap \operatorname{span}_{\mathbb{C}}(i_V)$이다. $i_V$의 스칼라배는 모든 선형사상과 교환하므로 $M \cap \operatorname{span}_{\mathbb{C}}(i_V) \subseteq Z(M)$이다. $Z(M)$은 가환 아이디얼이므로(괄호의 (3)의 (ii)) 가해이고([[solvable-lie-algebra|가해 리 대수]]의 (2)), $Z(M) \subseteq \operatorname{Rad} M$이다.

**3의 증명.** (2)에 의해 $M$이 반단순인 것은 정확히 $M \cap \operatorname{span}_{\mathbb{C}}(i_V) = \{o\}$일 때이다. $c \ne 0$이고 $c\, i_V \in M$이면 $i_V \in M$이므로 이것은 $i_V \notin M$과 같다($V \ne \{0_V\}$이므로 $i_V \ne o$이다). $\operatorname{tr} i_V \ne 0$이므로 모든 원소의 대각합이 $0$이면 $i_V \notin M$이다.

**4의 증명.** $M = \operatorname{Ran} \sigma$는 $L(V, V)$의 부분 리 대수이고, $V$의 부분공간이 $\sigma$-불변이라는 것과 모든 $T \in M$에 대하여 불변이라는 것은 같은 말이므로 $M$은 $V$에 기약으로 작용한다. (3)에 의해 $M$은 반단순이다. $\sigma$는 $L$에서 $M$으로의 리 대수의 동형사상이므로 근기의 (5)에 의해 $L$도 반단순이다.

**5의 증명.** $E_{j,k}$를 $(j, k)$ 성분만 $1$이고 나머지가 $0$인 $n \times n$ [[matrix-over-a-ring|행렬]]이라 하면 $x \in \mathbb{C}^n$에서 $E_{j,k}x = x_k e_j$이고, $j \ne k$이면 $E_{j,k} \in \mathfrak{sl}_n(\mathbb{C})$이다. $U$가 $\mathbb{C}^n$의 $\{0\}$ 아닌 부분공간이고 모든 $A \in \mathfrak{sl}_n(\mathbb{C})$에서 $T_A$-불변이라 하자. $n = 1$이면 $U = \mathbb{C}^1$이다. $n \ge 2$라 하고 $v \in U$, $v \ne 0$을 잡으면 $v_k \ne 0$인 $k$가 있다. $j \ne k$이면 $v_k e_j = E_{j,k}v \in U$이므로 $e_j \in U$이다. $n \ge 2$이므로 그런 $j$가 있고, $e_k = E_{k,j}e_j \in U$이다. 따라서 $U$는 표준기저를 모두 포함하고 $U = \mathbb{C}^n$이다. $\mathfrak{gl}_n(\mathbb{C})$에 대하여 불변인 부분공간은 $\mathfrak{sl}_n(\mathbb{C})$에 대해서도 불변이므로 두 표준 표현은 모두 기약이다.

$A$를 $T_A$로 보내는 함수는 $\mathfrak{gl}_n(\mathbb{C})$에서 $L(\mathbb{C}^n, \mathbb{C}^n)$으로의 리 대수의 동형사상이고([[lie-algebra|리 대수]]의 (2)의 (iii)) $\operatorname{tr} T_A = \operatorname{tr} A$이다(대각합의 (2)). (4)를 $\mathfrak{sl}_n(\mathbb{C})$의 표준 표현에 쓰면 $\mathfrak{sl}_n(\mathbb{C})$는 반단순이다. (2)를 $M = L(\mathbb{C}^n, \mathbb{C}^n)$에 쓰면 $\operatorname{Rad} M = \operatorname{span}_{\mathbb{C}}(i_{\mathbb{C}^n})$이고, 근기의 (5)에 의해 $\operatorname{Rad} \mathfrak{gl}_n(\mathbb{C}) = \operatorname{span}_{\mathbb{C}}(I_n)$이다.
:::

## 예시와 반례

:::example[3차원 회전에서 온 리 대수]
$A^T = -A$인 $3 \times 3$ 복소 행렬 전체 $M$은 $\mathfrak{gl}_3(\mathbb{C})$의 $3$차원 부분 리 대수입니다. $E_{j,k}$를 $(j, k)$ 성분만 $1$인 행렬이라 하면 $M$은 $E_{1,2} - E_{2,1}$, $E_{2,3} - E_{3,2}$, $E_{1,3} - E_{3,1}$로 생성됩니다. 불변 부분공간 $U$에 $v \ne 0$이 있다고 합시다. $(E_{j,k} - E_{k,j})v = v_k e_j - v_j e_k$에 $E_{j,k} - E_{k,j}$를 한 번 더 쓰면 $-(v_j e_j + v_k e_k)$이므로, $U$는 $v_1e_1 + v_2e_2$, $v_2e_2 + v_3e_3$, $v_1e_1 + v_3e_3$을 포함합니다. 앞의 둘을 더하고 셋째를 빼면 $2v_2e_2$이고, 같은 방법으로 $v_1e_1$, $v_3e_3$도 $U$에 속합니다. 그래서 $U$는 어떤 $e_j$를 포함하고, $E_{j,k} - E_{k,j}$를 써서 $e_1, e_2, e_3$을 모두 포함합니다. $M$은 기약으로 작용하고 대각합은 $0$이므로 (3)에 의해 반단순입니다.
:::

:::counterexample[대각합이 0이지만 쪼개지는 경우]
$\mathfrak{sl}_2(\mathbb{C})$의 위삼각행렬 전체는 대각합이 모두 $0$이지만 $2$차원이라 가해이고 반단순이 아닙니다. $\operatorname{span}_{\mathbb{C}}(e_1)$이 불변이므로 $\mathbb{C}^2$에 기약으로 작용하지 않습니다. (3)에서 기약이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[반단순이라고 기약으로 작용하지는 않는다]
$3 \times 3$ 행렬 가운데 왼쪽 위 $2 \times 2$ 부분이 $\mathfrak{sl}_2(\mathbb{C})$에 들고 나머지 성분이 $0$인 것 전체는 $\mathfrak{sl}_2(\mathbb{C})$와 리 대수로서 동형이므로 반단순입니다. 그러나 $\operatorname{span}_{\mathbb{C}}(e_3)$이 불변이므로 $\mathbb{C}^3$에 기약으로 작용하지 않습니다. 정리는 반단순이기 위한 충분조건을 줄 뿐입니다.
:::

:::counterexample[표수가 차원을 나눌 때 깨지는 예]
$1 + 1 = 0$인 체 $F$에서는 $\operatorname{tr} I_2 = 1 + 1 = 0$이므로 $I_2 \in \mathfrak{sl}_2(F)$입니다. $\mathfrak{sl}_2(F)$는 $F^2$을 쪼개지 못하고((5)의 증명은 아무 체에서나 통합니다) 대각합도 모두 $0$이지만, $\operatorname{span}_F(I_2)$라는 $\{O\}$ 아닌 가환 아이디얼을 갖습니다. $0$이 아닌 스칼라 사상의 대각합이 $0$일 수 있어서 증명의 마지막 단계가 무너집니다.
:::

## 확인 질문

:::check[$M$이 $V$에 기약으로 작용하고 $\dim_{\mathbb{C}} V \ge 2$이면 $M$은 가해일 수 있는가?]
없습니다. $M$이 가해이면 리 정리의 (3)에 의해 $\dim_{\mathbb{C}} V = 1$입니다.
:::

:::check[$\dim_{\mathbb{C}} V = 1$이면 (3)은 무엇을 말하는가?]
$L(V, V) = \operatorname{span}_{\mathbb{C}}(i_V)$이므로 $M$은 $\{o\}$이거나 $L(V, V)$입니다. $1$차원 공간에는 어느 쪽이든 기약으로 작용합니다. $\{o\}$는 반단순이고 $i_V$를 포함하지 않습니다. $L(V, V)$는 $1$차원 가환이라 반단순이 아니고 $i_V$를 포함합니다. (3)과 맞습니다.
:::
