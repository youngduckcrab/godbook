---
title: 등형 성분과 자기준동형환
title_en: Isotypic Components and Endomorphism Rings
aliases: [등형 성분, 반단순가군의 등형 분해, 반단순가군의 자기준동형환, 단순가군의 중복도, 완전 불변 부분가군, isotypic component, homogeneous component, endomorphism ring of a semisimple module, fully invariant submodule]
kind: theorem
field: ring-theory
msc: ["16D60", "16S50"]
level: undergrad
summary: 반단순가군에서 한 단순가군과 동형인 부분가군을 모두 모은 것을 등형 성분이라 한다. 반단순가군은 등형 성분의 내부 직합이고, 단순가군마다의 중복도가 같으면 동형이다. 자기준동형환은 나눗셈환 위의 행렬환의 직곱이며, 자기준동형으로 보존되는 부분가군은 등형 성분 몇 개의 합뿐이다.
requires: [ring, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, endomorphism-ring-of-a-left-module, composition-series-of-a-left-module, simple-left-module, semisimple-module, division-ring, matrix-ring-over-a-ring, center-and-opposite-ring, direct-product-of-rings]
proof: full
sources:
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/Isotypic.lean:176, :319, :471"
    checked: original
    note: "출처는 S 와 동형인 부분가군 전체의 합을 등형 성분으로 정의하고, 준동형이 등형 성분을 등형 성분으로 보낸다는 것과 자기준동형으로 보존되는 부분가군이 등형 성분 몇 개의 합이라는 것을 증명한다. 이 항목은 반단순가군에서만 정의하고, 원소마다 유한 개의 합으로 적는다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/WedderburnArtin.lean:151"
    checked: original
    note: "유한생성 반단순가군의 자기준동형환이 단순 부분가군의 자기준동형환 위의 행렬환의 직곱과 동형이라는 정리이다. (3)과 같은 내용이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Proposition 2.2 와 그 앞의 Remark, p.23; Proposition 2.16 의 증명, p.27"
    checked: original
    note: "출처는 서로 동형이 아닌 기약 표현을 여러 번 더한 표현의 부분표현이 종류마다 나뉜다는 것을 증명한다. (1)의 (iii)에 해당한다. Remark 는 반단순 표현을 기약 표현의 종류 X 마다의 Hom_A(X, V) ⊗ X 의 직합으로 적으며, 그 한 항이 등형 성분이다. Proposition 2.16 의 증명은 정칙 표현의 자기준동형 대수를 종류마다의 행렬대수의 직합으로 적고, (3)에서 자기준동형환이 체인 경우이다."
  - ref: stacks-project-brauer
    loc: "Tag 074E (6), brauer.tex:280–318"
    checked: original
    note: "체 위의 유한차원 단순 대수의 유한차원 가군에서 자기준동형환이 단순가군의 자기준동형환 위의 행렬대수라는 것이다. (3)에서 단순가군이 한 종류인 경우이다. 출처의 가군은 오른쪽 가군이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|환]]이라 하자. [[left-module|왼쪽 가군]], [[homomorphism-of-left-modules|왼쪽 가군의 준동형]], [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]과 내부 직합, [[endomorphism-ring-of-a-left-module|자기준동형환]] $\operatorname{End}_R$을 쓴다. 단순가군과 중복도 $[M : S]$는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이고, [[semisimple-module|반단순가군]]은 단순 부분가군 유한 개의 합인 가군이다. $M$, $M'$은 반단순 왼쪽 $R$-가군이다.

**등형 성분.** $S$가 단순 왼쪽 $R$-가군이라 하자. $0$ 이상인 정수 $m$과 $S$와 동형인 $M$의 부분가군 $U_1, \dots, U_m$이 있어 $x \in U_1 + \cdots + U_m$인 $x \in M$ 전체의 집합을 $M_S$로 쓰고, $M$의 **$S$-등형 성분**($S$-isotypic component)이라 한다. $S \cong S'$이면 $M_S = M_{S'}$이다.

다음이 성립한다.

1. (등형 분해)
   - (i) $M$이 단순 부분가군 $S_1, \dots, S_n$의 내부 직합이면, $M_S$는 $S_i \cong S$인 $S_i$들의 합이고 그 내부 직합이다. 그런 $i$의 개수는 $[M : S]$이다. 따라서 $M_S$는 $M$의 부분가군이고 $M_S \cong S^{[M : S]}$이며, $M_S \ne \{0\}$인 것은 정확히 $S$와 동형인 $M$의 부분가군이 있을 때이다.
   - (ii) $0$ 이상인 정수 $r$과 어느 둘도 동형이 아닌 단순가군 $T_1, \dots, T_r$이 있어, 모든 $j$에서 $[M : T_j] \ge 1$이고 $M$은 $M_{T_1}, \dots, M_{T_r}$의 내부 직합이며 $M$의 모든 단순 부분가군은 $T_1, \dots, T_r$ 가운데 정확히 하나와 동형이다. 이 $T_1, \dots, T_r$은 순서와 동형을 빼면 하나로 정해진다. 이것을 $M$에 **나오는 단순가군**이라 하자.
   - (iii) $N$이 $M$의 부분가군이면 $N_S = N \cap M_S$이다.
2. (준동형) $\varphi : M \to M'$이 $R$-준동형이면 $\varphi(M_S) \subseteq M'_S$이다. $M \cong M'$인 것은 정확히 모든 단순가군 $S$에서 $[M : S] = [M' : S]$일 때이다.
3. (자기준동형환) $M \ne \{0\}$이라 하고, $T_1, \dots, T_r$이 (1)의 (ii)의 것이며 $m_j = [M : T_j]$, $D_j = \operatorname{End}_R(T_j)$라 하자. $D_j$는 [[division-ring|나눗셈환]]이고
   $$
   \operatorname{End}_R(M) \cong \prod_{j=1}^{r} M_{m_j \times m_j}(D_j)
   $$
   이다. 행렬환은 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 것, 직곱은 [[direct-product-of-rings|환의 직곱]]의 (8)의 것이다. $k$가 체이고 $R$이 $k$-대수이면([[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)) 이것은 $k$-대수의 동형이다.
4. (자기준동형으로 보존되는 부분가군) (3)의 가정 아래, $M$의 부분가군 $N$이 모든 $\varphi \in \operatorname{End}_R(M)$에서 $\varphi(N) \subseteq N$을 만족하는 것은 정확히 $N = \sum_{j \in J} M_{T_j}$인 $J \subseteq \{1, \dots, r\}$가 있을 때이다. 이런 $J$는 $N$마다 하나뿐이므로 이런 부분가군은 $2^r$개이다.
:::

:::english
Let $R$ be a ring with identity. We use left modules, homomorphisms of left modules, finite direct sums and internal direct sums of left modules, and endomorphism rings $\operatorname{End}_R$. Simple modules and the multiplicity $[M : S]$ are those of the entry on composition series of a left module, and a semisimple module is a module that is a sum of finitely many simple submodules. $M$ and $M'$ are semisimple left $R$-modules.

**Isotypic components.** Let $S$ be a simple left $R$-module. The set of all $x \in M$ for which there are an integer $m \ge 0$ and submodules $U_1, \dots, U_m$ of $M$ isomorphic to $S$ with $x \in U_1 + \cdots + U_m$ is written $M_S$ and called the **$S$-isotypic component** of $M$. If $S \cong S'$, then $M_S = M_{S'}$.

The following hold.

1. (The isotypic decomposition)
   - (i) If $M$ is the internal direct sum of simple submodules $S_1, \dots, S_n$, then $M_S$ is the sum of the $S_i$ with $S_i \cong S$, and is their internal direct sum. The number of such $i$ is $[M : S]$. Hence $M_S$ is a submodule of $M$, $M_S \cong S^{[M : S]}$, and $M_S \ne \{0\}$ exactly when $M$ has a submodule isomorphic to $S$.
   - (ii) There are an integer $r \ge 0$ and simple modules $T_1, \dots, T_r$, no two of them isomorphic, such that $[M : T_j] \ge 1$ for all $j$, $M$ is the internal direct sum of $M_{T_1}, \dots, M_{T_r}$, and every simple submodule of $M$ is isomorphic to exactly one of $T_1, \dots, T_r$. The list $T_1, \dots, T_r$ is unique up to order and isomorphism. We call these the **simple modules occurring in** $M$.
   - (iii) If $N$ is a submodule of $M$, then $N_S = N \cap M_S$.
2. (Homomorphisms) If $\varphi : M \to M'$ is an $R$-homomorphism, then $\varphi(M_S) \subseteq M'_S$. $M \cong M'$ exactly when $[M : S] = [M' : S]$ for all simple modules $S$.
3. (Endomorphism rings) Let $M \ne \{0\}$, let $T_1, \dots, T_r$ be as in (1)(ii), and put $m_j = [M : T_j]$, $D_j = \operatorname{End}_R(T_j)$. Then $D_j$ is a division ring and
   $$
   \operatorname{End}_R(M) \cong \prod_{j=1}^{r} M_{m_j \times m_j}(D_j).
   $$
   The matrix rings are those of the entry on matrix rings over a ring. If $k$ is a field and $R$ is a $k$-algebra, this is an isomorphism of $k$-algebras.
4. (Submodules preserved by endomorphisms) Under the assumptions of (3), a submodule $N$ of $M$ satisfies $\varphi(N) \subseteq N$ for all $\varphi \in \operatorname{End}_R(M)$ exactly when there is $J \subseteq \{1, \dots, r\}$ with $N = \sum_{j \in J} M_{T_j}$. Each such $N$ has only one such $J$, so there are $2^r$ such submodules.
:::

## 직관

반단순가군을 단순 부분가군의 내부 직합으로 나누는 방법은 하나가 아닙니다. 평면 $k^2$을 두 직선으로 나누는 방법이 여러 가지인 것과 같습니다. 그러나 같은 종류의 단순가군을 모두 한데 모으면 나누는 방법에 상관없는 조각이 됩니다. 이것이 등형 성분입니다. $k^2$은 등형 성분이 하나뿐이고, 그 안을 더 나눌 때에만 선택의 여지가 생깁니다.

서로 다른 등형 성분 사이에는 슈어 보조정리에 의해 $0$이 아닌 준동형이 없습니다. 그래서 자기준동형환은 성분마다 나뉩니다. 한 성분 $T^m$ 안에서는 단순가군 $T$가 $m$개 놓여 있고, 자기준동형은 "$j$번째 $T$에서 $i$번째 $T$로 가는 준동형"을 $(i, j)$ 자리에 적은 행렬입니다. 그 성분은 나눗셈환 $\operatorname{End}_R(T)$의 원소입니다.

(3)은 아무 반단순가군에서나 나눗셈환 위의 행렬환이 저절로 나온다는 것을 말합니다. 환 자신이 반단순가군인 경우에 쓰면 환의 구조가 나옵니다.

## 증명

:::idea
$U \cong S$인 부분가군 $U$에서 $S_i$-성분을 읽는 준동형은 슈어 보조정리에 의해 $S_i \cong S$일 때만 $0$이 아닐 수 있다. 그래서 $U$는 $S$와 동형인 $S_i$들의 합에 들어 있다. (3)은 직합의 자기준동형환을 행렬환과 직곱으로 적는 앞의 결과에 이 분해를 넣은 것이다.
:::

:::hint
(2)의 뒤 문장에서 두 가군을 모두 $T_1^{m_1} \oplus \cdots \oplus T_r^{m_r}$의 꼴로 적는다.
:::

:::hint
(4)에서 $N$이 $T_j$와 동형인 부분가군 $U$를 하나 포함하면, $T_j$와 동형인 다른 모든 부분가군 $U'$으로 $U$를 보내는 자기준동형을 만든다. $U$의 여가군에서 $0$이라 두면 된다.
:::

:::proof
**1의 증명.** (i) $W$를 $S_i \cong S$인 $S_i$들의 합이라 하자. 정의에 의해 $W \subseteq M_S$이다. $U$가 $S$와 동형인 부분가군이고 $p_i : M \to S_i$가 $S_i$-성분을 읽는 준동형이면, $p_i$를 $U$로 제한한 것은 $S_i$가 $S$와 동형이 아닐 때 [[simple-left-module|단순가군]]의 (3)의 (ii)에 의해 영 준동형이다. $x = \sum_i p_i(x)$이므로 $U \subseteq W$이고, 따라서 $M_S \subseteq W$이다. 내부 직합의 조각 몇 개의 합은 그 조각들의 내부 직합이다. 개수는 [[semisimple-module|반단순가군]]의 (2)의 마지막 문장이다. $M_S \ne \{0\}$이면 어떤 $S_i \cong S$가 있고, 거꾸로 $S$와 동형인 부분가군은 $M_S$에 들어 있다.

(ii) $M$을 단순 부분가군 $S_1, \dots, S_n$의 내부 직합으로 나누고, $j < i$인 어느 $S_j$와도 동형이 아닌 $S_i$를 차례로 $T_1, \dots, T_r$이라 하자. 모든 $S_i$는 $T_1, \dots, T_r$ 가운데 정확히 하나와 동형이므로, $x = \sum_i x_i$($x_i \in S_i$)의 항을 종류마다 묶으면 (i)에 의해 $M$은 $M_{T_1}, \dots, M_{T_r}$의 내부 직합이다. $U$가 $M$의 단순 부분가군이면 (i)에 의해 $M_U \ne \{0\}$이므로 $U$는 어떤 $S_i$, 따라서 정확히 하나의 $T_j$와 동형이다. 그러므로 $T_1, \dots, T_r$은 $M$의 단순 부분가군의 종류를 하나씩 적은 것이고, 순서와 동형을 빼면 하나로 정해진다.

(iii) $N$은 반단순가군의 (3)의 (i)에 의해 반단순가군이다. $N_S \subseteq N \cap M_S$는 정의이다. $N \cap M_S$는 반단순가군이므로 단순 부분가군 유한 개의 합이고, 그 단순 부분가군은 $M_S \cong S^{[M : S]}$의 단순 부분가군이므로 (ii)를 $M_S$에 쓰면 $S$와 동형이다. 따라서 $N \cap M_S \subseteq N_S$이다.

**2의 증명.** $U$가 $S$와 동형인 $M$의 부분가군이면 단순가군의 (3)의 (i)에 의해 $\varphi(U)$는 $\{0\}$이거나 $S$와 동형이다. 따라서 $\varphi(M_S) \subseteq M'_S$이다.

$M \cong M'$이면 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (2)의 (ii)에 의해 중복도가 같다. 거꾸로 중복도가 모두 같다고 하고 $T_1, \dots, T_r$을 $M$에 나오는 단순가군, $m_j = [M : T_j]$라 하자. (i)과 (ii)에 의해 $M \cong T_1^{m_1} \oplus \cdots \oplus T_r^{m_r}$이다. $M'$에 나오는 단순가군은 $[M' : S] \ge 1$인 단순가군이므로 역시 $T_1, \dots, T_r$이고, $M' \cong T_1^{m_1} \oplus \cdots \oplus T_r^{m_r}$이다.

**3의 증명.** $D_j$가 나눗셈환이라는 것은 단순가군의 (3)의 (iii)이다. $M \ne \{0\}$이므로 $r \ge 1$이고 $m_j \ge 1$이다. $i \ne j$이면 $R$-준동형 $T_i^{m_i} \to T_j^{m_j}$는 [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (4)의 (i)에 의해 $\operatorname{ModHom}_R(T_i, T_j)$의 원소를 성분으로 하는 행렬로 정해지고, 이 성분은 모두 $0$이다. 그러므로 같은 항목의 (1)의 (iii), (5), (4)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{End}_R(M) &\cong \operatorname{End}_R\Bigl(\bigoplus_{j=1}^{r} T_j^{m_j}\Bigr) \\
&\cong \prod_{j=1}^{r} \operatorname{End}_R(T_j^{m_j}) \\
&\cong \prod_{j=1}^{r} M_{m_j \times m_j}(D_j)
\end{aligned}
$$
이다. $k$-대수일 때는 같은 항목의 (6)에 의해 모두 $k$-대수의 동형이다.

**4의 증명.** (2)에 의해 $\varphi(M_{T_j}) \subseteq M_{T_j}$이므로 등형 성분의 합은 조건을 만족한다. 거꾸로 $N$이 조건을 만족한다고 하자. $N$은 반단순가군이고 나오는 단순가군은 $T_1, \dots, T_r$ 가운데 있으므로, (1)의 (ii)와 (iii)에 의해 $N = \sum_{j} (N \cap M_{T_j})$이다. $N \cap M_{T_j} \ne \{0\}$이면 $M_{T_j} \subseteq N$임을 보이면 충분하다. (1)의 (iii)에 의해 $N$에 $T_j$와 동형인 부분가군 $U$가 있다. $U'$이 $T_j$와 동형인 $M$의 부분가군이라 하고, $\alpha : U \to U'$을 동형사상, $\pi : M \to U$를 $U$의 여가군에 관해 $U$-성분을 읽는 준동형이라 하자. 여가군은 반단순가군의 (2)에 의해 있다. $x$를 $\alpha(\pi(x))$로 보내는 함수는 $\operatorname{End}_R(M)$의 원소이고 $U$를 $U'$으로 보내므로 $U' \subseteq N$이다. 따라서 $M_{T_j} \subseteq N$이다.

$M$은 $\{0\}$이 아닌 $M_{T_1}, \dots, M_{T_r}$의 내부 직합이므로, $M_{T_j} \subseteq \sum_{i \in J} M_{T_i}$인 것은 $j \in J$라는 것이다. 그러므로 서로 다른 $J$는 서로 다른 부분가군을 준다.
:::

## 예시와 반례

:::example[$\mathbb{Z}$-가군의 등형 성분]
$M = \mathbb{Z}_2 \oplus \mathbb{Z}_2 \oplus \mathbb{Z}_3$이라 하겠습니다. $\mathbb{Z}_2$-등형 성분은 처음 두 자리이고 $\mathbb{Z}_3$-등형 성분은 마지막 자리입니다. $\operatorname{End}_{\mathbb{Z}}(\mathbb{Z}_p)$는 $p$가 소수이면 체 $\mathbb{Z}_p$와 동형이므로
$$
\operatorname{End}_{\mathbb{Z}}(M) \cong M_{2 \times 2}(\mathbb{Z}_2) \times \mathbb{Z}_3
$$
이고 원소는 $16 \cdot 3 = 48$개입니다. $\mathbb{Z}_2$-등형 성분은 원소가 $4$개이고 단순 부분가군이 셋입니다. 그 가운데 어느 둘을 골라도 내부 직합이 됩니다. (4)에 의해 자기준동형으로 보존되는 부분가군은 $\{0\}$, 두 등형 성분, $M$의 네 개입니다.
:::

:::example[대각행렬의 작용]
$k$가 체이고 $R = k \times k$가 $k^3$에 $(a, b)(x_1, x_2, x_3) = (ax_1, ax_2, bx_3)$으로 작용한다고 하겠습니다. 등형 성분은 $(a, b)$가 $a$배로 작용하는 부분 $\{x : x_3 = 0\}$과 $b$배로 작용하는 부분 $\{x : x_1 = x_2 = 0\}$입니다. 한 행렬의 고유공간으로 공간을 나누는 것과 같은 모양이고, $\operatorname{End}_R(k^3)$은 이 두 부분을 보존하는 행렬 전체 $M_{2 \times 2}(k) \times k$입니다.
:::

:::counterexample[단순 부분가군 하나는 자기준동형으로 보존되지 않을 수 있다]
$k$가 체이고 $R = k$, $M = k^2$이면 등형 성분은 $M$ 하나입니다. $ke_1$은 부분가군이지만 $e_1$을 $e_2$로 보내는 선형사상으로 보존되지 않습니다. (4)에 의해 보존되는 부분가군은 $\{0\}$과 $k^2$뿐입니다.
:::

## 확인 질문

:::check[반단순가군 $M \ne \{0\}$의 자기준동형환이 나눗셈환이면 $M$은 단순가군인가?]
그렇습니다. (3)의 직곱에서 $r \ge 2$이면 한 성분만 $1$이고 나머지가 $0$인 원소가 $0$이 아니면서 가역원이 아닙니다. $r = 1$이고 $m_1 \ge 2$이면 $E_{1,1}$이 그렇습니다. 따라서 $r = 1$, $m_1 = 1$입니다.
:::

:::check[자기준동형환이 가환환인 것은 언제인가?]
$m \ge 2$이면 $M_{m \times m}(D)$는 가환환이 아니므로 모든 $m_j = 1$이고 모든 $D_j$가 체일 때입니다. 곧 나오는 단순가군이 한 번씩만 나오고 그 자기준동형환이 가환환일 때입니다.
:::
