---
title: 직기약가군과 직기약 표현
title_en: Indecomposable Modules and Indecomposable Representations
aliases: [직기약가군, 직기약 표현, 분해되지 않는 가군, 직합인자, 직기약으로 나누기, indecomposable module, indecomposable representation, direct summand, decomposition into indecomposables]
kind: definition
field: ring-theory
msc: ["16D70", "16G20"]
level: undergrad
summary: 영가군이 아니고 영가군이 아닌 두 부분가군의 내부 직합이 되지 않는 가군을 직기약가군이라 한다. 퀴버의 표현에서도 같은 말로 직기약 표현을 정한다. 직기약인 것은 멱등인 자기준동형이 0 과 항등뿐인 것이다. 유한 길이인 가군과 유한차원 표현은 유한 개의 직기약인 부분으로 나뉜다. 단순하면 직기약이지만 역은 성립하지 않는다.
requires: [set, subset, field, matrices-and-linear-maps-over-a-field, strong-induction, ring, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, composition-series-of-a-left-module, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, direct-sum-of-quiver-representations, dual-quiver-representation, extension-by-zero-from-a-subquiver, path-algebra, representations-as-modules-over-the-path-algebra, simple-representations-of-a-quiver]
sources:
  - ref: krause-quivers-reflection-functors
    loc: "2.1 Direct sums, p.5; Proposition 2.2.2 의 증명, p.6; Theorem 2.4.1 의 증명, p.7"
    checked: original
    note: "퀴버의 표현 X 가 0 이 아니고 X = X₁ ⊕ X₂ 이면 X₁ = 0 이거나 X₂ = 0 일 때 indecomposable 이라 한다. 이 항목은 같은 말을 환 위의 왼쪽 가군에 대해 적고 표현의 경우를 함께 적었다. Proposition 2.2.2 의 증명은 직합 분해에서 상이 X_i 인 멱등원을 얻는다. 이것이 (1)의 (다)에서 (가)로 가는 쪽이고, 멱등원의 핵과 상으로 나누는 반대쪽은 그 증명에 나오지 않는다. (3)의 (ii)는 Theorem 2.4.1 의 증명 첫 문장이 차원에 관한 귀납법으로 얻는 분해이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 1.15 와 그 뒤의 글, p.8; Example 1.19 의 1, 2, p.9–10; Example 5.8, p.81; Example 5.9 의 2, p.82–83"
    checked: original
    note: "대수의 0 이 아닌 표현이 0 이 아닌 두 표현의 직합과 동형이 아닐 때 indecomposable 이라 한다. 이것은 (1)의 (나)의 꼴이다. 이 항목은 부분가군의 내부 직합으로 정의하고 (1)에서 두 말이 같음을 보인다. 그 뒤의 글은 기약표현이 직기약이라는 (4)를 분명하다고 적는다. Example 1.19 의 1 은 예시 '벡터공간'의 내용이고, 2 는 다항식환의 조르당 블록이 직기약이지만 기약이 아닐 수 있다는 것으로 (7)의 (ii)의 표현이 여기에 든다. Example 5.8 의 직기약 표현 셋 가운데 두 꼭짓점의 차원이 모두 1 인 것이 (7)의 (i)의 표현이다. Example 5.9 의 2 에는 두 화살표가 가운데로 모이는 한 줄에서 세 공간이 모두 1차원이고 사상이 동형사상인 직기약 표현이 나온다. 직기약가군의 부분가군과 몫가군을 묻는 확인 질문이 이 표현을 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 작은 행렬의 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$R$은 단위원을 갖는 [[ring|환]]이고 $M$은 왼쪽 $R$-가군이다. 부분가군은 [[left-module|왼쪽 가군]]의 것, $R$-준동형과 $\cong$은 [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 것, 직합과 내부 직합은 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 것이다. 단순가군, 유한 길이, 길이 $\operatorname{len}_R$은 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이다. $F$는 [[field|체]], $Q$는 [[quiver|퀴버]]이고, $V$, $W$는 $Q$의 $F$ 위의 표현이다. 사상, $\operatorname{End}_Q$, $1_V$, 영표현은 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 부분표현은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 것, 표현의 직합, 내부 직합, 직합인자는 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 것이다. $\mathsf{M}(V)$는 [[path-algebra|경로 대수]] $FQ$ 위의 왼쪽 가군으로 [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 것이다.

**직합인자.** $M$의 부분가군 $N$에 대하여 $M$이 $N$, $N'$의 내부 직합인 부분가군 $N'$이 있을 때 $N$을 $M$의 **직합인자**(direct summand)라 한다.

**직기약가군.** $M$이 **직기약가군**(indecomposable module)인 것은 정확히 $M \ne \{0\}$이고, $M$이 부분가군 $N$, $N'$의 내부 직합이면 언제나 $N = \{0\}$이거나 $N' = \{0\}$일 때이다.

**직기약 표현.** $V$가 **직기약 표현**(indecomposable representation)인 것은 정확히 $V$가 영표현이 아니고, $V$가 부분표현 $U$, $U'$의 내부 직합이면 언제나 $U = 0$이거나 $U' = 0$일 때이다.

다음이 성립한다.

1. (같은 말) $M \ne \{0\}$이면 다음 셋은 동치이다.
   - (가) $M$은 직기약가군이다.
   - (나) $N$, $K$가 왼쪽 $R$-가군이고 $M \cong N \oplus K$이면 $N$이나 $K$가 영가군이다.
   - (다) $\pi \circ \pi = \pi$인 $R$-준동형 $\pi : M \to M$은 영 준동형과 항등함수 $i_M$뿐이다.
2. (표현의 경우)
   - (i) $V$가 직기약 표현인 것은 정확히 $\mathsf{M}(V)$가 직기약가군일 때이다.
   - (ii) $V$가 영표현이 아니면, $V$가 직기약 표현인 것, $V \cong W \oplus W'$인 표현 $W$, $W'$마다 $W$나 $W'$이 영표현인 것, $e \circ e = e$인 $e \in \operatorname{End}_Q(V)$가 $0$과 $1_V$뿐인 것은 서로 같다.
3. (직기약인 것으로 나누기)
   - (i) $M$이 유한 길이이면, $0 \le m \le \operatorname{len}_R M$인 정수 $m$과 직기약가군인 부분가군 $N_1, \dots, N_m$이 있어 $M$은 $N_1, \dots, N_m$의 내부 직합이다.
   - (ii) $V$가 유한차원 표현이면, $0 \le m \le \sum_{i \in Q_0} \dim_F V_i$인 정수 $m$과 직기약 표현인 부분표현 $U^{(1)}, \dots, U^{(m)}$이 있어 $V$는 $U^{(1)}, \dots, U^{(m)}$의 내부 직합이다.
4. (단순한 것) 단순가군은 직기약가군이고, [[simple-representations-of-a-quiver|단순표현]]은 직기약 표현이다.
5. (옮기기)
   - (i) 직기약가군과 동형인 가군은 직기약가군이고, 직기약 표현과 동형인 표현은 직기약 표현이다.
   - (ii) $V$가 유한차원 표현이면, $V$가 직기약 표현인 것은 정확히 [[dual-quiver-representation|쌍대표현]] $V^\vee$가 $Q^{\mathrm{op}}$의 직기약 표현일 때이다.
   - (iii) $Q'$이 $Q$의 부분 퀴버이고 $V'$이 $Q'$의 표현이면, $V'$이 직기약 표현인 것은 정확히 [[extension-by-zero-from-a-subquiver|영으로 늘린 표현]] $V'|^{Q}$가 $Q$의 직기약 표현일 때이다.
   - (iv) $V$가 직기약 표현이고 $S = \operatorname{supp} V$이면 $S \ne \emptyset$이고 $Q[S]$는 연결 퀴버이며, $V|_{Q[S]}$는 $Q[S]$의 직기약 표현이고 $V \cong (V|_{Q[S]})|^{Q}$이다.
6. (자기준동형이 상수배뿐일 때) $V$가 영표현이 아니고 $\operatorname{End}_Q(V)$의 원소가 $c\,1_V$($c \in F$)뿐이면 $V$는 직기약 표현이다.
7. (역이 성립하지 않는 예)
   - (i) $Q$의 꼭짓점이 $1$, $2$이고 화살표가 $a : 1 \to 2$ 하나라 하자. $V_1 = V_2 = F$이고 $V_a$가 항등함수인 표현 $V$는 직기약 표현이지만 단순표현이 아니다.
   - (ii) $Q$가 화살표가 $a$인 고리 퀴버라 하자. $V_1 = F^2$이고 $V_a$가 행렬 $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이 정하는 선형사상인 표현 $V$는 직기약 표현이지만, $\operatorname{End}_Q(V)$에는 $c\,1_V$ 꼴이 아닌 원소가 있다.
:::

:::english
$R$ is a ring with identity and $M$ is a left $R$-module. Submodules are those of the item on left modules, $R$-homomorphisms and $\cong$ those of the item on homomorphisms of left modules, and direct sums and internal direct sums those of the item on finite direct sums of left modules. Simple modules, finite length and the length $\operatorname{len}_R$ are those of the item on composition series and the Jordan–Hölder theorem for left modules. $F$ is a field, $Q$ is a quiver, and $V$, $W$ are representations of $Q$ over $F$. Morphisms, $\operatorname{End}_Q$, $1_V$ and zero representations are those of the item on representations of a quiver, subrepresentations those of the item on subrepresentations and quotient representations, and direct sums, internal direct sums and direct summands of representations those of the item on direct sums of quiver representations. $\mathsf{M}(V)$ is the left module over the path algebra $FQ$ from the item stating that representations are modules over the path algebra.

**Direct summand.** A submodule $N$ of $M$ is a **direct summand** of $M$ when there is a submodule $N'$ such that $M$ is the internal direct sum of $N$, $N'$.

**Indecomposable module.** $M$ is an **indecomposable module** exactly when $M \ne \{0\}$ and, whenever $M$ is the internal direct sum of submodules $N$, $N'$, we have $N = \{0\}$ or $N' = \{0\}$.

**Indecomposable representation.** $V$ is an **indecomposable representation** exactly when $V$ is not a zero representation and, whenever $V$ is the internal direct sum of subrepresentations $U$, $U'$, we have $U = 0$ or $U' = 0$.

The following hold.

1. (Equivalent forms) If $M \ne \{0\}$, the following three are equivalent.
   - (a) $M$ is an indecomposable module.
   - (b) If $N$, $K$ are left $R$-modules and $M \cong N \oplus K$, then $N$ or $K$ is a zero module.
   - (c) The only $R$-homomorphisms $\pi : M \to M$ with $\pi \circ \pi = \pi$ are the zero homomorphism and the identity function $i_M$.
2. (The case of representations)
   - (i) $V$ is an indecomposable representation exactly when $\mathsf{M}(V)$ is an indecomposable module.
   - (ii) If $V$ is not a zero representation, the following are equivalent: $V$ is an indecomposable representation; for all representations $W$, $W'$ with $V \cong W \oplus W'$, $W$ or $W'$ is a zero representation; the only $e \in \operatorname{End}_Q(V)$ with $e \circ e = e$ are $0$ and $1_V$.
3. (Decomposition into indecomposables)
   - (i) If $M$ has finite length, there are an integer $m$ with $0 \le m \le \operatorname{len}_R M$ and submodules $N_1, \dots, N_m$ that are indecomposable modules such that $M$ is the internal direct sum of $N_1, \dots, N_m$.
   - (ii) If $V$ is a finite-dimensional representation, there are an integer $m$ with $0 \le m \le \sum_{i \in Q_0} \dim_F V_i$ and subrepresentations $U^{(1)}, \dots, U^{(m)}$ that are indecomposable representations such that $V$ is the internal direct sum of $U^{(1)}, \dots, U^{(m)}$.
4. (Simple ones) A simple module is an indecomposable module, and a simple representation is an indecomposable representation.
5. (Transfer)
   - (i) A module isomorphic to an indecomposable module is an indecomposable module, and a representation isomorphic to an indecomposable representation is an indecomposable representation.
   - (ii) If $V$ is a finite-dimensional representation, then $V$ is an indecomposable representation exactly when the dual representation $V^\vee$ is an indecomposable representation of $Q^{\mathrm{op}}$.
   - (iii) If $Q'$ is a subquiver of $Q$ and $V'$ is a representation of $Q'$, then $V'$ is an indecomposable representation exactly when the extension by zero $V'|^{Q}$ is an indecomposable representation of $Q$.
   - (iv) If $V$ is an indecomposable representation and $S = \operatorname{supp} V$, then $S \ne \emptyset$, $Q[S]$ is a connected quiver, $V|_{Q[S]}$ is an indecomposable representation of $Q[S]$, and $V \cong (V|_{Q[S]})|^{Q}$.
6. (Only scalar endomorphisms) If $V$ is not a zero representation and the only elements of $\operatorname{End}_Q(V)$ are $c\,1_V$ ($c \in F$), then $V$ is an indecomposable representation.
7. (Examples where the converses fail)
   - (i) Let $Q$ have vertices $1$, $2$ and the single arrow $a : 1 \to 2$. The representation $V$ with $V_1 = V_2 = F$ and $V_a$ the identity function is an indecomposable representation but not a simple representation.
   - (ii) Let $Q$ be the loop quiver with arrow $a$. The representation $V$ with $V_1 = F^2$ and $V_a$ the linear map given by the matrix $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ is an indecomposable representation, but $\operatorname{End}_Q(V)$ has an element that is not of the form $c\,1_V$.
:::

## 직관

가군을 이해하려면 작은 조각으로 나누어 보고 싶습니다. 나누는 방법은 둘입니다. 하나는 조성열입니다. 부분가군을 차례로 쌓아 단순가군까지 쪼개지만, 조각들이 어떻게 붙어 있었는지는 잃어버립니다. 다른 하나는 직합입니다. 직합으로 나누면 조각들만 알아도 처음의 가군을 동형까지 되살릴 수 있습니다. 대신 더 나눌 수 없는 조각이 단순가군보다 클 수 있습니다. 그 조각이 직기약가군입니다.

(7)의 (i)이 가장 작은 예입니다. $F \to F$ 꼴의 표현에는 $\mathsf{S}_2$와 동형인 부분표현이 들어 있고 몫은 $\mathsf{S}_1$과 동형입니다. 그런데 $\mathsf{S}_1$ 쪽의 원소를 화살표로 보내면 $\mathsf{S}_2$ 쪽으로 넘어가므로 둘은 떼어지지 않습니다. 화살표가 두 단순한 조각을 붙들고 있는 셈입니다.

(1)의 (다)는 나눌 수 있는지를 자기준동형 하나로 묻게 해 줍니다. 부분가군을 모두 뒤지는 대신 $\pi \circ \pi = \pi$라는 식을 풉니다. (3)에 의해 유한차원 표현을 모두 아는 일은 직기약 표현을 모두 아는 일로 줄어듭니다. 다만 (3)은 나눌 수 있다고만 말하고, 나온 조각들이 하나로 정해지는지는 말하지 않습니다.

:::remark[(1)과 (2)의 증명]
**(1) (가)⇒(나).** $\theta : N \oplus K \to M$이 동형사상이라 하자. [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (2)의 (iv)에 의해 $N \oplus K$는 $\operatorname{Ran} \iota_1$, $\operatorname{Ran} \iota_2$의 내부 직합이고, $M$은 $\theta(\operatorname{Ran} \iota_1)$, $\theta(\operatorname{Ran} \iota_2)$의 내부 직합이다. (가)에 의해 둘 가운데 하나가 $\{0\}$이다. $\theta \circ \iota_1$과 $\theta \circ \iota_2$는 단사이므로 $N$이나 $K$가 영가군이다.

**(나)⇒(가).** $M$이 부분가군 $N$, $N'$의 내부 직합이면 같은 (2)의 (i)에 의해 $N \oplus N' \cong M$이다. (나)에 의해 $N$이나 $N'$이 $\{0\}$이다.

**(가)⇒(다).** $\pi \circ \pi = \pi$이면 같은 항목의 (3)에 의해 $M$은 $\operatorname{Ran} \pi$, $\operatorname{Ker} \pi$의 내부 직합이고 $\operatorname{Ran} \pi = \{x \in M : \pi(x) = x\}$이다. $\operatorname{Ran} \pi = \{0\}$이면 $\pi$는 영 준동형이다. $\operatorname{Ker} \pi = \{0\}$이면 $\operatorname{Ran} \pi + \operatorname{Ker} \pi = M$에서 $\operatorname{Ran} \pi = M$이므로 $\pi = i_M$이다.

**(다)⇒(가).** $M$이 부분가군 $N$, $N'$의 내부 직합이면 같은 (3)에 의해 $\pi \circ \pi = \pi$, $\operatorname{Ran} \pi = N$, $\operatorname{Ker} \pi = N'$인 $R$-준동형 $\pi$가 있다. $\pi$가 영 준동형이면 $N = \{0\}$이고, $\pi = i_M$이면 $N' = \{0\}$이다.

**(2)의 (i).** [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 (4)의 (iii)에 의해 $V$가 영표현인 것은 $\mathsf{M}(V)$가 영가군인 것과 같다. 그 (5)의 (i)에 의해 $U$를 $\mathsf{M}(U)$로 보내는 함수는 $V$의 부분표현 전체에서 $\mathsf{M}(V)$의 부분가군 전체로의 전단사이다. (5)의 (iii)에 의해 $V$가 $U$, $U'$의 내부 직합인 것은 $\mathsf{M}(V)$가 $\mathsf{M}(U)$, $\mathsf{M}(U')$의 내부 직합인 것과 같고, $U = 0$인 것은 $\mathsf{M}(U) = \{0\}$인 것과 같다. 따라서 두 정의의 조건이 서로 옮겨진다.

**(2)의 (ii).** $\mathsf{M}(V) \ne \{0\}$이므로 $\mathsf{M}(V)$에 (1)을 쓸 수 있다. (i)에 의해 첫째 조건은 $\mathsf{M}(V)$에 대한 (가)이다.

둘째 조건은 $\mathsf{M}(V)$에 대한 (나)와 같다. 먼저 (나)를 가정하고 $V \cong W \oplus W'$이라 하자. 같은 항목의 (4)의 (ii)와 (5)의 (iii)에 의해 $\mathsf{M}(V) \cong \mathsf{M}(W) \oplus \mathsf{M}(W')$이므로 $\mathsf{M}(W)$나 $\mathsf{M}(W')$이 영가군이고, $W$나 $W'$이 영표현이다. 거꾸로 둘째 조건을 가정하고 $\mathsf{M}(V) \cong N \oplus K$라 하자. 그 (3)의 (ii)에 의해 $N \cong \mathsf{M}(W)$, $K \cong \mathsf{M}(W')$인 표현 $W$, $W'$이 있다. 그러면 $\mathsf{M}(V) \cong \mathsf{M}(W) \oplus \mathsf{M}(W') \cong \mathsf{M}(W \oplus W')$이므로 $V \cong W \oplus W'$이고, $W$나 $W'$이 영표현이어서 $N$이나 $K$가 영가군이다.

셋째 조건은 $\mathsf{M}(V)$에 대한 (다)와 같다. 그 (4)의 (i)에 의해 $e$를 $\mathsf{M}(e)$로 보내는 함수는 $\operatorname{End}_Q(V)$에서 $\mathsf{M}(V)$의 자기준동형 전체로의 전단사이고, 합성과 $0$을 보존하며 $1_V$를 항등함수로 보내기 때문이다.
:::

:::remark[(3)과 (4)의 증명]
**(3)의 (i).** $\operatorname{len}_R M$에 관한 [[strong-induction|강한 귀납법]]을 쓴다. $n = \operatorname{len}_R M$이라 하고, 길이가 $n$보다 작은 모든 왼쪽 $R$-가군에서 결론이 성립한다고 하자.

$n = 0$이면 $M = \{0\}$이고 $m = 0$으로 두면 된다. $M$이 직기약가군이면 $n \ge 1$이고 $m = 1$, $N_1 = M$으로 두면 된다.

$M \ne \{0\}$이고 $M$이 직기약가군이 아니라 하자. $M$은 $\{0\}$이 아닌 두 부분가군 $N$, $N'$의 내부 직합이다. [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (3)의 (i)과 (iii)에 의해 $N$과 $N'$은 유한 길이이고 $\operatorname{len}_R N + \operatorname{len}_R N' = n$이다. 그 (2)의 (i)에 의해 두 길이는 $1$ 이상이므로 둘 다 $n$보다 작다. 귀납 가정에 의해 $N$은 직기약가군인 부분가군 $N_1, \dots, N_p$의, $N'$은 $N'_1, \dots, N'_q$의 내부 직합이고 $p \le \operatorname{len}_R N$, $q \le \operatorname{len}_R N'$이다. 따라서 $p + q \le n$이다.

$M$이 $N_1, \dots, N_p, N'_1, \dots, N'_q$의 내부 직합임을 보이자. $x \in M$은 $x = y + y'$($y \in N$, $y' \in N'$)으로 쓰이고, $y$는 $N_k$의 원소들의 합, $y'$은 $N'_l$의 원소들의 합으로 쓰인다. $x = \sum_{k=1}^{p} y_k + \sum_{l=1}^{q} y'_l$($y_k \in N_k$, $y'_l \in N'_l$)이라는 표시가 있으면 두 합은 각각 $N$과 $N'$에 속하므로 $x$의 $N$-성분과 $N'$-성분이고, 따라서 $x$로 정해진다. $N$과 $N'$이 내부 직합이므로 $y_k$와 $y'_l$도 하나로 정해진다.

**(3)의 (ii).** 표현은 경로 대수의 가군이다의 (6)의 (i)에 의해 $\mathsf{M}(V)$는 길이가 $\sum_{i \in Q_0} \dim_F V_i$ 이하인 유한 길이 가군이다. (i)을 $\mathsf{M}(V)$에 쓰면 나오는 부분가군은 그 (5)의 (i)에 의해 $\mathsf{M}(U^{(1)}), \dots, \mathsf{M}(U^{(m)})$의 꼴이다. (2)의 (i)에 의해 $U^{(k)}$는 직기약 표현이고, 그 (5)의 (iii)에 의해 $V$는 $U^{(1)}, \dots, U^{(m)}$의 내부 직합이다.

**(4).** $M$이 단순가군이고 부분가군 $N$, $N'$의 내부 직합이라 하자. $N \ne \{0\}$이면 $N = M$이고, $N' = N \cap N' = \{0\}$이다(왼쪽 가군의 유한 직합의 (2)의 (ii)). $M \ne \{0\}$이므로 $M$은 직기약가군이다. $V$가 단순표현이면 [[simple-representations-of-a-quiver|퀴버의 단순표현]]의 (1)의 (i)에 의해 $\mathsf{M}(V)$가 단순가군이므로 (2)의 (i)에 의해 $V$는 직기약 표현이다.
:::

:::remark[(5)의 증명]
**(i).** $M$이 직기약가군이고 $M \cong M'$이면 $M' \ne \{0\}$이고, $M' \cong N \oplus K$이면 $M \cong N \oplus K$이므로 (1)의 (나)에 의해 $N$이나 $K$가 영가군이다. 표현 $V \cong W$에서는 $\mathsf{M}(V) \cong \mathsf{M}(W)$이므로 (2)의 (i)을 쓰면 된다.

**(ii).** 다음을 먼저 보인다. $P$가 퀴버이고 $X$가 $P$의 유한차원 표현이며 영표현이 아니고 직기약 표현도 아니면, $X^\vee$는 $P^{\mathrm{op}}$의 직기약 표현이 아니다. (2)의 (ii)에 의해 $X \cong W \oplus W'$이고 $W$, $W'$이 모두 영표현이 아닌 표현이 있다. $W$와 $W'$은 $X$의 부분표현과 동형이므로 유한차원이다. [[dual-quiver-representation|퀴버의 쌍대표현]]의 (2)와 (5)에 의해 $X^\vee \cong (W \oplus W')^\vee \cong W^\vee \oplus W'^\vee$이고, $W^\vee$와 $W'^\vee$은 영표현이 아니다. (2)의 (ii)에 의해 $X^\vee$는 직기약 표현이 아니다.

그 (5)에 의해 $V$가 영표현인 것은 $V^\vee$가 영표현인 것과 같으므로 둘 다 영표현이 아니라 해도 된다. 위의 사실을 $P = Q$, $X = V$에 쓰면, $V^\vee$가 직기약 표현일 때 $V$도 그렇다. $P = Q^{\mathrm{op}}$, $X = V^\vee$에 쓰면, $V^{\vee\vee}$가 직기약 표현일 때 $V^\vee$도 그렇다. $V \cong V^{\vee\vee}$이므로 (i)에 의해 $V$가 직기약 표현이면 $V^{\vee\vee}$도 그렇고, 따라서 $V^\vee$도 그렇다.

**(iii).** [[extension-by-zero-from-a-subquiver|부분 퀴버의 표현을 영으로 늘리기]]의 (2)의 (i)에 의해 $V'$이 영표현인 것은 $V'|^{Q}$가 영표현인 것과 같다. 그 (2)의 (ii)에 의해 $U'$을 $U'|^{Q}$로 보내는 함수는 부분표현 사이의 전단사이고, $V'$이 두 부분표현의 내부 직합인 것은 $V'|^{Q}$가 그 둘을 늘린 것의 내부 직합인 것과 같다. 부분표현 $U'$이 $0$인 것과 $U'|^{Q}$가 $0$인 것도 같다. 따라서 두 조건이 서로 옮겨진다.

**(iv).** $V$가 영표현이 아니므로 $S \ne \emptyset$이다. $Q[S]$가 연결 퀴버가 아니면 같은 항목의 (4)의 (iii)에 의해 $V$는 영표현이 아닌 두 부분표현의 내부 직합이 되어 가정에 어긋난다. 그 (3)에 의해 $V \cong (V|_{Q[S]})|^{Q}$이고, (i)과 (iii)에 의해 $V|_{Q[S]}$는 직기약 표현이다.
:::

:::remark[(6)과 (7)의 증명]
**(6).** $e = c\,1_V$가 $e \circ e = e$를 만족하면 $(c^2 - c)1_V = 0$이다. $V$가 영표현이 아니므로 $c(c - 1) = 0$이고, $F$가 체이므로 $c = 0$이거나 $c = 1$이다. 곧 $e = 0$이거나 $e = 1_V$이고, (2)의 (ii)에 의해 $V$는 직기약 표현이다.

**(7)의 (i).** $f \in \operatorname{End}_Q(V)$이면 $f_1$과 $f_2$는 $F$의 원소를 곱하는 사상이고 $V_a \circ f_1 = f_2 \circ V_a$에서 $f_1 = f_2$이다. 따라서 $f = c\,1_V$이고 (6)에 의해 $V$는 직기약 표현이다. $1$에서 $\{0\}$, $2$에서 $F$인 묶음은 $0$도 $V$도 아닌 부분표현이므로 $V$는 단순표현이 아니다.

**(7)의 (ii).** $J = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이라 하자. $\operatorname{End}_Q(V)$의 원소는 $BJ = JB$인 $B = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$가 정하는 선형사상이다([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4), (5)).
$$
\begin{aligned}
BJ &= \begin{pmatrix} 0 & p \\ 0 & r \end{pmatrix}, \\
JB &= \begin{pmatrix} r & s \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$
이므로 $BJ = JB$인 것은 정확히 $r = 0$이고 $p = s$일 때, 곧 $B = pI_2 + qJ$일 때이다. $JJ = O$이므로 $BB = p^2I_2 + 2pq\,J$이다. $BB = B$이면 $p^2 = p$이고 $2pq = q$이다. $p = 0$이면 $q = 0$이고, $p = 1$이면 $2q = q$에서 $q = 0$이다. 따라서 멱등인 $B$는 $O$와 $I_2$뿐이고, (2)의 (ii)에 의해 $V$는 직기약 표현이다. $B = J$는 $cI_2$ 꼴이 아니다.
:::

## 예시와 반례

:::example[벡터공간]
$R$이 체 $F$이고 $M$이 유한차원 벡터공간이면, $M$이 직기약가군인 것은 정확히 $\dim_F M = 1$일 때입니다. 차원이 $2$ 이상이면 기저를 두 묶음으로 갈라 나눌 수 있기 때문입니다. 화살표가 없는 퀴버의 유한차원 표현 가운데 직기약인 것은 $\mathsf{S}_i$와 동형인 것뿐입니다.
:::

:::example[정수 위에서]
$\mathbb{Z}$-가군 $\mathbb{Z}/4\mathbb{Z}$의 부분가군은 $\{0\}$, $2\mathbb{Z}/4\mathbb{Z}$, 전체의 셋이고 서로 포함되므로 직기약가군입니다. 단순가군은 아닙니다. $\mathbb{Z}/6\mathbb{Z}$는 $2\mathbb{Z}/6\mathbb{Z}$와 $3\mathbb{Z}/6\mathbb{Z}$의 내부 직합이므로 직기약가군이 아닙니다. $\mathbb{Z}$ 자신은 유한 길이가 아니지만 직기약가군입니다. $\{0\}$이 아닌 두 부분가군이 $a \ne 0$과 $b \ne 0$을 하나씩 가지면 $ab$가 둘 모두에 속하기 때문입니다.
:::

:::example[나누는 방법은 하나가 아니다]
벡터공간 $F^2$은 원점을 지나는 서로 다른 두 직선의 내부 직합입니다. $F$의 원소가 둘일 때도 이런 직선은 셋이므로, (3)의 부분가군 $N_1, \dots, N_m$은 하나로 정해지지 않습니다. 그래도 어느 경우에나 조각은 둘이고 모두 $1$차원입니다.
:::

:::counterexample[유한 길이가 아니면 유한 개로 나뉘지 않을 수 있다]
자연수 전체의 집합 $\mathbb{N}$에서 $F$로의 함수 전체를 값마다의 덧셈과 곱셈으로 환 $R$로 봅시다. 왼쪽 $R$-가군 $R$이 부분가군 $L_1, \dots, L_m$의 내부 직합이면, [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (4)의 (i)에 의해 멱등원 $e_k$로 $L_k = Re_k$이고 $1 = e_1 + \cdots + e_m$입니다. 멱등원은 값이 $0$과 $1$뿐인 함수입니다. 자연수마다 $e_k$ 가운데 적어도 하나의 값이 $1$이어야 하므로, 어떤 $e_k$는 서로 다른 두 자연수 $s$, $t$에서 값이 $1$입니다. $s$에서만 값이 $1$인 함수를 $u$라 하면 $Re_k$는 $\{0\}$이 아닌 $Ru$와 $R(e_k - u)$의 내부 직합입니다. 따라서 $R$은 유한 개의 직기약가군의 내부 직합이 아닙니다.
:::

:::counterexample[받침이 연결이어도 직기약이 아닐 수 있다]
(5)의 (iv)의 역은 성립하지 않습니다. $1 \to 2$에서 $V_1 = V_2 = F$이고 $V_a = 0$이면 받침이 유도하는 부분 퀴버는 연결 퀴버이지만, $V$는 $\mathsf{S}_1$과 $\mathsf{S}_2$의 직합과 동형입니다. 이어 주는 화살표가 있어도 그 화살표의 사상이 $0$이면 붙들지 못합니다.
:::

## 확인 질문

:::check[영가군은 직기약가군일까요?]
아닙니다. 정의에서 $M \ne \{0\}$을 요구합니다. $1$을 소수로 치지 않는 것과 같은 까닭입니다. 영가군을 넣으면 $M = M \oplus \{0\} \oplus \{0\}$처럼 조각의 개수를 마음대로 늘릴 수 있습니다. (3)에서 영가군은 직기약가군 $0$개의 내부 직합입니다.
:::

:::check[직기약가군의 부분가군이나 몫가군은 직기약가군일까요?]
아닐 수 있습니다. 퀴버 $1 \to 2 \leftarrow 3$에서 세 공간이 모두 $F$이고 두 사상이 모두 항등함수인 표현 $V$는 (6)에 의해 직기약입니다. 부분표현 $(\{0\}, F, \{0\})$으로 나눈 몫은 $\mathsf{S}_1 \oplus \mathsf{S}_3$과 동형이어서 직기약이 아닙니다. 화살표를 모두 뒤집은 $1 \leftarrow 2 \to 3$에서는 같은 공간들이 이루는 직기약 표현의 부분표현 $(F, \{0\}, F)$가 직기약이 아닙니다.
:::
