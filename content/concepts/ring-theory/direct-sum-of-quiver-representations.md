---
title: 퀴버의 표현의 직합
title_en: Direct Sums of Quiver Representations
aliases: [표현의 내부 직합, 표현의 직합인자, 표현의 직합 분해, 갈라지는 짧은 완전열, 멱등인 자기준동형, direct sum of representations, internal direct sum, direct summand, split short exact sequence, idempotent endomorphism]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 퀴버의 표현의 직합은 꼭짓점마다 직합을 하고 화살표마다 성분별로 보내는 것이다. 표현이 부분표현들의 내부 직합인 것은 꼭짓점마다 부분공간들의 내부 직합인 것이다. 직합 사이의 사상은 사상의 행렬로 적히고, 직합 분해는 멱등인 자기준동형과 같은 정보이다. 어떤 표현이 다른 표현의 직합인자와 동형인지는 두 사상의 합성이 항등사상인지로 안다.
requires: [set, function, inverse-function, field, vector-space-over-a-field, dimension-over-a-field, linear-maps-over-a-field, modules-vector-spaces-and-abelian-groups, direct-sum-of-left-modules, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "2.1 Direct sums 와 Lemma 2.1.1, p.5; Proposition 2.2.2 의 증명, p.6; 2.4, Theorem 2.4.1 뒤의 글, p.7; Appendix A. Exact sequences, p.41"
    checked: original
    note: "출처는 표현 X 와 사상 ι_i : X_i → X, π_i : X → X_i 로서 ι_i π_i 의 합이 항등사상이고 모든 i 에서 π_i ι_i 가 항등사상인 것을 직합이라 하고, 부분표현의 족으로 적은 조건 (2.1.1)이 꼭짓점마다 확인된다고 적는다. 이 항목은 꼭짓점마다의 직합을 정의로 삼는다. 출처의 두 관계식에는 i ≠ j 일 때 π_j ι_i = 0 이라는 것이 없다. 이 조건은 두 관계식에서 따라 나오지 않을 수 있고, 반례 '셋째 관계식을 빼면 직합이 아닐 수 있다'가 그것이다. 그래서 (2)의 (iv)에는 이 조건을 넣었다. Lemma 2.1.1 은 Hom 이 직합으로 나뉜다는 것이고 (4)가 이것을 두 쪽 모두에 쓴 것이다. Proposition 2.2.2 의 증명은 직합 분해에서 상이 X_i 인 멱등원 ε_i 를 얻는다. Theorem 2.4.1 뒤의 글은 직기약 표현들의 직합 사이의 사상을 행렬 (φ_ij) 로 적는다. (4)는 조각이 직기약이라는 가정 없이 같은 일을 하고 합성의 식을 더한다. Appendix A 는 단사 쪽에 왼쪽 역이 있는 것과 전사 쪽에 오른쪽 역이 있는 것을 같은 조건으로 적고 이때 완전열이 split exact 라 한다. 이것이 (6)의 (iii)의 처음 두 조건이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 1.36, p.14; Example 5.8, p.81"
    checked: original
    note: "두 표현의 직합을 (V_i ⊕ W_i, x_h ⊕ y_h) 로 정의한다. 이 항목은 유한 개의 직합으로 적었다. 예시 '화살표 하나의 표현을 나누기'는 Example 5.8 과 같은 분해이다. 출처는 핵의 여공간과 상의 여공간을 잡아 나누고, 이 항목은 기저로 적는다."
  - ref: carlsson-de-silva-zigzag-persistence
    loc: "2.1 Zigzag modules, 2.2 Decompositions of zigzag modules, Example 2.1, p.5; Remark, p.6"
    checked: original
    note: "출처는 한 줄 퀴버의 표현에 해당하는 지그재그 가군에서, 꼭짓점마다 직합인 두 부분가군으로 직합을 정의하고 이어 바깥 직합도 적는다. Example 2.1 은 항등함수 F → F 에서 (0, F) 꼴의 부분가군이 직합인자가 아니라는 것이고, 반례 '부분표현이 직합인자는 아닐 수 있다'와 같은 예이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직합의 셋째 관계식과 유한차원 조건, 쌍대의 직합 사상을 보완했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이다. 표현, 사상, $\operatorname{Hom}_Q$, $\operatorname{End}_Q$, $1_V$, 차원벡터는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이고, 부분표현, 합과 교집합, 몫표현, 핵과 상, 짧은 완전열은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 것이다. $F$ 위의 벡터공간의 유한 직합과 내부 직합은 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]을 환 $F$에 쓴 것이다. 표현의 번호는 위첨자로 $V^{(k)}$처럼 쓴다. $n$은 $0$ 이상인 정수이다.

**직합.** $V^{(1)}, \dots, V^{(n)}$이 $Q$의 표현의 열일 때, $i \in Q_0$에서는 $\bigoplus_{k=1}^{n} V^{(k)}_i$이고 $a \in Q_1$에서는 $x$를 $k$번째 성분이 $V^{(k)}_a(x_k)$인 원소로 보내는 선형사상인 표현을 $V^{(1)}, \dots, V^{(n)}$의 **직합**이라 하고 $\bigoplus_{k=1}^{n} V^{(k)}$, $V^{(1)} \oplus \cdots \oplus V^{(n)}$으로 쓴다. $i$-성분이 벡터공간의 포함 $V^{(k)}_i \to \bigoplus_{l=1}^{n} V^{(l)}_i$인 묶음을 $\iota_k$로, 사영 $\bigoplus_{l=1}^{n} V^{(l)}_i \to V^{(k)}_i$인 묶음을 $\operatorname{pr}_k$로 쓴다. 모든 $k$에서 $V^{(k)} = V$이면 직합을 $V^n$으로 쓴다.

**내부 직합.** $U^{(1)}, \dots, U^{(n)}$이 표현 $V$의 부분표현의 열일 때, $V$가 $U^{(1)}, \dots, U^{(n)}$의 **내부 직합**인 것은 정확히 모든 $i \in Q_0$에서 $V_i$가 $U^{(1)}_i, \dots, U^{(n)}_i$의 내부 직합일 때이다. $V$의 부분표현 $U$에 대하여 $V$가 $U$, $U'$의 내부 직합인 부분표현 $U'$이 있을 때 $U$를 $V$의 **직합인자**(direct summand)라 한다.

다음이 성립한다. $V$, $W$는 $Q$의 표현이다.

1. (직합) $V^{(1)}, \dots, V^{(n)}$이 표현의 열이고 $X = \bigoplus_{k=1}^{n} V^{(k)}$라 하자.
   - (i) $X$는 $Q$의 표현이고 $n = 0$이면 영표현이다. $\iota_k$와 $\operatorname{pr}_k$는 사상이다. $\operatorname{pr}_k \circ \iota_k = 1_{V^{(k)}}$이고, $l \ne k$이면 $\operatorname{pr}_l \circ \iota_k = 0$이며, $\sum_{k=1}^{n} \iota_k \circ \operatorname{pr}_k = 1_X$이다.
   - (ii) 사상 $f_k : V^{(k)} \to W$의 열마다 모든 $k$에서 $f \circ \iota_k = f_k$인 사상 $f : X \to W$가 정확히 하나 있고 $f = \sum_{k=1}^{n} f_k \circ \operatorname{pr}_k$이다. 사상 $g_k : W \to V^{(k)}$의 열마다 모든 $k$에서 $\operatorname{pr}_k \circ g = g_k$인 사상 $g : W \to X$가 정확히 하나 있고 $g = \sum_{k=1}^{n} \iota_k \circ g_k$이다.
   - (iii) 모든 $k$에서 $V^{(k)} \cong W^{(k)}$이면 $X \cong \bigoplus_{k=1}^{n} W^{(k)}$이다. $\sigma$가 $\{1, \dots, n\}$에서 자기 자신으로의 전단사이면 $X \cong \bigoplus_{k=1}^{n} V^{(\sigma(k))}$이다. $m \ge 0$이고 $V^{(n+1)}, \dots, V^{(n+m)}$도 표현이면 $\bigoplus_{k=1}^{n+m} V^{(k)} \cong X \oplus \bigoplus_{l=1}^{m} V^{(n+l)}$이다.
2. (내부 직합) $U^{(1)}, \dots, U^{(n)}$이 $V$의 부분표현의 열이라 하자.
   - (i) $V$가 $U^{(1)}, \dots, U^{(n)}$의 내부 직합인 것은 정확히, 포함 사상 $U^{(k)} \to V$들이 (1)의 (ii)로 주는 사상 $\bigoplus_{k=1}^{n} U^{(k)} \to V$가 동형사상일 때이다.
   - (ii) $V$가 두 부분표현 $U$, $U'$의 내부 직합인 것은 정확히 $U + U' = V$이고 $U \cap U' = 0$일 때이고, 그때 $U' \cong V/U$이다.
   - (iii) $f : V \to W$가 동형사상이고 $V$가 $U^{(1)}, \dots, U^{(n)}$의 내부 직합이면 $W$는 $f(U^{(1)}), \dots, f(U^{(n)})$의 내부 직합이다. (1)의 $X$는 $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_n$의 내부 직합이다.
   - (iv) (사상으로 하는 판정) 사상 $j_k : V^{(k)} \to V$, $p_k : V \to V^{(k)}$($1 \le k \le n$)가 $p_k \circ j_k = 1_{V^{(k)}}$, $l \ne k$이면 $p_l \circ j_k = 0$, $\sum_{k=1}^{n} j_k \circ p_k = 1_V$를 만족하면, $V$는 $\operatorname{Ran} j_1, \dots, \operatorname{Ran} j_n$의 내부 직합이고 $V \cong \bigoplus_{k=1}^{n} V^{(k)}$이다.
3. (차원벡터) $V^{(1)}, \dots, V^{(n)}$이 유한차원 표현이면 $\bigoplus_{k=1}^{n} V^{(k)}$도 유한차원 표현이고 그 차원벡터는 $\sum_{k=1}^{n} \underline{\dim}\,V^{(k)}$이다.
4. (사상의 행렬) $V = \bigoplus_{k=1}^{n} V^{(k)}$, $W = \bigoplus_{l=1}^{m} W^{(l)}$이라 하자($m \ge 0$). $f \in \operatorname{Hom}_Q(V, W)$에 $f_{l,k} = \operatorname{pr}_l \circ f \circ \iota_k \in \operatorname{Hom}_Q(V^{(k)}, W^{(l)})$의 모임을 대응시키는 함수는 선형인 전단사이고 $f = \sum_{l=1}^{m} \sum_{k=1}^{n} \iota_l \circ f_{l,k} \circ \operatorname{pr}_k$이다. 따라서 이 표현들이 모두 유한차원이면
   $$
   \begin{aligned}
   &\dim_F \operatorname{Hom}_Q(V, W) \\
   &= \sum_{l=1}^{m} \sum_{k=1}^{n} \dim_F H_{l,k}
   \end{aligned}
   $$
   이다. 여기서 $H_{l,k} = \operatorname{Hom}_Q(V^{(k)}, W^{(l)})$이다. $Y = \bigoplus_{r=1}^{h} Y^{(r)}$($h \ge 0$)이고 $g \in \operatorname{Hom}_Q(W, Y)$이면 $(g \circ f)_{r,k} = \sum_{l=1}^{m} g_{r,l} \circ f_{l,k}$이다.
5. (멱등인 자기준동형)
   - (i) $e \in \operatorname{End}_Q(V)$가 $e \circ e = e$를 만족하면 $V$는 $\operatorname{Ran} e$, $\operatorname{Ker} e$의 내부 직합이고, $\operatorname{Ran} e = \operatorname{Ker}(1_V - e)$이다. 거꾸로 $V$가 부분표현 $U$, $U'$의 내부 직합이면 $e \circ e = e$, $\operatorname{Ran} e = U$, $\operatorname{Ker} e = U'$인 $e \in \operatorname{End}_Q(V)$가 정확히 하나 있다.
   - (ii) $V$가 $U^{(1)}, \dots, U^{(n)}$의 내부 직합이면, $e_k \circ e_k = e_k$, $l \ne k$이면 $e_l \circ e_k = 0$, $\sum_{k=1}^{n} e_k = 1_V$, $\operatorname{Ran} e_k = U^{(k)}$인 $e_1, \dots, e_n \in \operatorname{End}_Q(V)$가 정확히 하나씩 있다. 거꾸로 $e_1, \dots, e_n \in \operatorname{End}_Q(V)$가 처음 세 조건을 만족하면 $V$는 $\operatorname{Ran} e_1, \dots, \operatorname{Ran} e_n$의 내부 직합이다.
6. (직합인자)
   - (i) $\alpha : W \to V$, $\beta : V \to W$가 $\beta \circ \alpha = 1_W$인 사상이면, $\alpha$는 단사이고 $V$는 $\operatorname{Ran} \alpha$, $\operatorname{Ker} \beta$의 내부 직합이다.
   - (ii) $V \cong W \oplus X$인 표현 $X$가 있는 것은 정확히 $\beta \circ \alpha = 1_W$인 사상 $\alpha : W \to V$, $\beta : V \to W$가 있을 때이고, 정확히 $W$가 $V$의 어떤 직합인자와 동형일 때이다.
   - (iii) (갈라지는 완전열) $0 \to V' \xrightarrow{f} V \xrightarrow{g} V'' \to 0$이 표현의 짧은 완전열이라 하자. $g \circ s = 1_{V''}$인 사상 $s : V'' \to V$가 있는 것, $r \circ f = 1_{V'}$인 사상 $r : V \to V'$이 있는 것, $\operatorname{Ran} f$가 $V$의 직합인자인 것은 서로 같다. 이 조건이 성립할 때 이 완전열이 **갈라진다**(split)고 하고, 그때 $V \cong V' \oplus V''$이다.
:::

:::english
$F$ is a field and $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver. Representations, morphisms, $\operatorname{Hom}_Q$, $\operatorname{End}_Q$, $1_V$ and dimension vectors are those of the item on representations of a quiver, and subrepresentations, sums and intersections, quotient representations, kernels and images, and short exact sequences are those of the item on subrepresentations and quotient representations of a quiver. Finite direct sums and internal direct sums of vector spaces over $F$ are those of the item on finite direct sums of left modules applied to the ring $F$. Indices of representations are written as superscripts, as in $V^{(k)}$. $n$ is an integer with $n \ge 0$.

**Direct sum.** For a sequence $V^{(1)}, \dots, V^{(n)}$ of representations of $Q$, the representation that is $\bigoplus_{k=1}^{n} V^{(k)}_i$ at $i \in Q_0$ and, at $a \in Q_1$, the linear map sending $x$ to the element with $k$-th component $V^{(k)}_a(x_k)$ is the **direct sum** of $V^{(1)}, \dots, V^{(n)}$, written $\bigoplus_{k=1}^{n} V^{(k)}$ or $V^{(1)} \oplus \cdots \oplus V^{(n)}$. The family whose $i$-component is the inclusion $V^{(k)}_i \to \bigoplus_{l=1}^{n} V^{(l)}_i$ of vector spaces is written $\iota_k$, and the family whose $i$-component is the projection $\bigoplus_{l=1}^{n} V^{(l)}_i \to V^{(k)}_i$ is written $\operatorname{pr}_k$. If $V^{(k)} = V$ for all $k$, the direct sum is written $V^n$.

**Internal direct sum.** For a sequence $U^{(1)}, \dots, U^{(n)}$ of subrepresentations of a representation $V$, $V$ is the **internal direct sum** of $U^{(1)}, \dots, U^{(n)}$ exactly when, for all $i \in Q_0$, $V_i$ is the internal direct sum of $U^{(1)}_i, \dots, U^{(n)}_i$. A subrepresentation $U$ of $V$ is a **direct summand** of $V$ when there is a subrepresentation $U'$ such that $V$ is the internal direct sum of $U$, $U'$.

The following hold. $V$, $W$ are representations of $Q$.

1. (Direct sums) Let $V^{(1)}, \dots, V^{(n)}$ be a sequence of representations and $X = \bigoplus_{k=1}^{n} V^{(k)}$.
   - (i) $X$ is a representation of $Q$, and it is a zero representation if $n = 0$. $\iota_k$ and $\operatorname{pr}_k$ are morphisms. $\operatorname{pr}_k \circ \iota_k = 1_{V^{(k)}}$, $\operatorname{pr}_l \circ \iota_k = 0$ if $l \ne k$, and $\sum_{k=1}^{n} \iota_k \circ \operatorname{pr}_k = 1_X$.
   - (ii) For each sequence of morphisms $f_k : V^{(k)} \to W$ there is exactly one morphism $f : X \to W$ with $f \circ \iota_k = f_k$ for all $k$, and $f = \sum_{k=1}^{n} f_k \circ \operatorname{pr}_k$. For each sequence of morphisms $g_k : W \to V^{(k)}$ there is exactly one morphism $g : W \to X$ with $\operatorname{pr}_k \circ g = g_k$ for all $k$, and $g = \sum_{k=1}^{n} \iota_k \circ g_k$.
   - (iii) If $V^{(k)} \cong W^{(k)}$ for all $k$, then $X \cong \bigoplus_{k=1}^{n} W^{(k)}$. If $\sigma$ is a bijection from $\{1, \dots, n\}$ to itself, then $X \cong \bigoplus_{k=1}^{n} V^{(\sigma(k))}$. If $m \ge 0$ and $V^{(n+1)}, \dots, V^{(n+m)}$ are also representations, then $\bigoplus_{k=1}^{n+m} V^{(k)} \cong X \oplus \bigoplus_{l=1}^{m} V^{(n+l)}$.
2. (Internal direct sums) Let $U^{(1)}, \dots, U^{(n)}$ be a sequence of subrepresentations of $V$.
   - (i) $V$ is the internal direct sum of $U^{(1)}, \dots, U^{(n)}$ exactly when the morphism $\bigoplus_{k=1}^{n} U^{(k)} \to V$ given by the inclusions $U^{(k)} \to V$ through (1)(ii) is an isomorphism.
   - (ii) $V$ is the internal direct sum of two subrepresentations $U$, $U'$ exactly when $U + U' = V$ and $U \cap U' = 0$, and then $U' \cong V/U$.
   - (iii) If $f : V \to W$ is an isomorphism and $V$ is the internal direct sum of $U^{(1)}, \dots, U^{(n)}$, then $W$ is the internal direct sum of $f(U^{(1)}), \dots, f(U^{(n)})$. The $X$ of (1) is the internal direct sum of $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_n$.
   - (iv) (Criterion by morphisms) If morphisms $j_k : V^{(k)} \to V$, $p_k : V \to V^{(k)}$ ($1 \le k \le n$) satisfy $p_k \circ j_k = 1_{V^{(k)}}$, $p_l \circ j_k = 0$ if $l \ne k$, and $\sum_{k=1}^{n} j_k \circ p_k = 1_V$, then $V$ is the internal direct sum of $\operatorname{Ran} j_1, \dots, \operatorname{Ran} j_n$ and $V \cong \bigoplus_{k=1}^{n} V^{(k)}$.
3. (Dimension vectors) If $V^{(1)}, \dots, V^{(n)}$ are finite-dimensional representations, then so is $\bigoplus_{k=1}^{n} V^{(k)}$, and its dimension vector is $\sum_{k=1}^{n} \underline{\dim}\,V^{(k)}$.
4. (Matrices of morphisms) Let $V = \bigoplus_{k=1}^{n} V^{(k)}$ and $W = \bigoplus_{l=1}^{m} W^{(l)}$ ($m \ge 0$). The function assigning to $f \in \operatorname{Hom}_Q(V, W)$ the family of $f_{l,k} = \operatorname{pr}_l \circ f \circ \iota_k \in \operatorname{Hom}_Q(V^{(k)}, W^{(l)})$ is a linear bijection, and $f = \sum_{l=1}^{m} \sum_{k=1}^{n} \iota_l \circ f_{l,k} \circ \operatorname{pr}_k$. Hence, if all these representations are finite-dimensional,
   $$
   \begin{aligned}
   &\dim_F \operatorname{Hom}_Q(V, W) \\
   &= \sum_{l=1}^{m} \sum_{k=1}^{n} \dim_F H_{l,k}
   \end{aligned}
   $$
   where $H_{l,k} = \operatorname{Hom}_Q(V^{(k)}, W^{(l)})$. If $Y = \bigoplus_{r=1}^{h} Y^{(r)}$ ($h \ge 0$) and $g \in \operatorname{Hom}_Q(W, Y)$, then $(g \circ f)_{r,k} = \sum_{l=1}^{m} g_{r,l} \circ f_{l,k}$.
5. (Idempotent endomorphisms)
   - (i) If $e \in \operatorname{End}_Q(V)$ satisfies $e \circ e = e$, then $V$ is the internal direct sum of $\operatorname{Ran} e$, $\operatorname{Ker} e$, and $\operatorname{Ran} e = \operatorname{Ker}(1_V - e)$. Conversely, if $V$ is the internal direct sum of subrepresentations $U$, $U'$, then there is exactly one $e \in \operatorname{End}_Q(V)$ with $e \circ e = e$, $\operatorname{Ran} e = U$, $\operatorname{Ker} e = U'$.
   - (ii) If $V$ is the internal direct sum of $U^{(1)}, \dots, U^{(n)}$, then there are unique $e_1, \dots, e_n \in \operatorname{End}_Q(V)$ with $e_k \circ e_k = e_k$, $e_l \circ e_k = 0$ if $l \ne k$, $\sum_{k=1}^{n} e_k = 1_V$ and $\operatorname{Ran} e_k = U^{(k)}$. Conversely, if $e_1, \dots, e_n \in \operatorname{End}_Q(V)$ satisfy the first three conditions, then $V$ is the internal direct sum of $\operatorname{Ran} e_1, \dots, \operatorname{Ran} e_n$.
6. (Direct summands)
   - (i) If $\alpha : W \to V$, $\beta : V \to W$ are morphisms with $\beta \circ \alpha = 1_W$, then $\alpha$ is injective and $V$ is the internal direct sum of $\operatorname{Ran} \alpha$, $\operatorname{Ker} \beta$.
   - (ii) There is a representation $X$ with $V \cong W \oplus X$ exactly when there are morphisms $\alpha : W \to V$, $\beta : V \to W$ with $\beta \circ \alpha = 1_W$, and exactly when $W$ is isomorphic to some direct summand of $V$.
   - (iii) (Split exact sequences) Let $0 \to V' \xrightarrow{f} V \xrightarrow{g} V'' \to 0$ be a short exact sequence of representations. The existence of a morphism $s : V'' \to V$ with $g \circ s = 1_{V''}$, the existence of a morphism $r : V \to V'$ with $r \circ f = 1_{V'}$, and $\operatorname{Ran} f$ being a direct summand of $V$ are equivalent. When this condition holds, the exact sequence is said to **split**, and then $V \cong V' \oplus V''$.
:::

## 직관

두 표현을 나란히 놓고 하나로 보는 것이 직합입니다. 화살표는 두 쪽을 섞지 않습니다. 행렬로 적으면 화살표마다의 행렬이 대각선에 블록이 놓인 모양이 됩니다. 거꾸로 주어진 표현을 이렇게 나눌 수 있을까요? 유한차원이면 꼭짓점마다 공간을 나누는 일은 언제나 할 수 있지만, 모든 화살표가 그 나눔을 한꺼번에 지켜야 하는 것이 어려운 점입니다.

나누는 방법을 부분공간의 묶음으로 적는 대신 사상 하나로 적을 수도 있습니다. 둘로 나누었으면 한쪽은 그대로 두고 다른 쪽은 $0$으로 보내는 사영이 있고, 두 번 해도 한 번 한 것과 같습니다. (5)는 이런 멱등인 사상이 곧 분해라고 말합니다. 그래서 표현을 나눌 수 있는지는 자기준동형환 $\operatorname{End}_Q(V)$에 어떤 멱등원이 있는지를 묻는 것과 같습니다.

(6)은 자주 쓰는 판정법입니다. $W$가 $V$ 안의 직합인자로 들어 있는지 알려면, $W$에서 $V$로 갔다가 돌아오는 길로서 제자리로 돌아오는 것이 있는지 보면 됩니다. $W$가 $V$의 부분표현과 동형이기만 해서는 모자랍니다. 돌아오는 길이 없을 수 있기 때문입니다.

## 증명

:::idea
꼭짓점마다의 진술은 왼쪽 가군의 유한 직합의 것이다. 화살표와의 맞물림은 $\iota_k$, $\operatorname{pr}_k$에 대해 한 번 확인하고, 다른 사상은 이들의 합성과 합으로 적어 사상임을 얻는다.
:::

:::hint
(6)의 (i)에서 $e = \alpha \circ \beta$는 멱등이다. $\operatorname{Ran} e = \operatorname{Ran} \alpha$이고 $\operatorname{Ker} e = \operatorname{Ker} \beta$이다.
:::

:::proof
아래에서 "가군의 정리"는 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 진술을 $R = F$로 두고 한 꼭짓점의 벡터공간에 쓴 것이다.

**(1)의 증명.** (i) 가군의 정리 (1)의 (iii)에 의해 $X_a$는 선형사상이고, $n = 0$이면 모든 $X_i$가 영공간이다. $a \in Q_1$, $s = \mathsf{s}(a)$, $t = \mathsf{t}(a)$라 하자. $x \in V^{(k)}_s$이면 $X_a(\iota_{k,s}(x))$는 $k$번째 성분이 $V^{(k)}_a x$이고 다른 성분이 $0$이므로 $\iota_{k,t}(V^{(k)}_a x)$와 같다($\iota_{k,s}$, $\iota_{k,t}$는 $\iota_k$의 $s$-성분과 $t$-성분이다). $x \in X_s$이면 $X_a x$의 $k$번째 성분은 $V^{(k)}_a(x_k)$이다. 그러므로 $\iota_k$와 $\operatorname{pr}_k$는 사상이다. 세 관계식은 성분마다 가군의 정리 (1)의 (i)이다.

(ii) $f = \sum_{k} f_k \circ \operatorname{pr}_k$는 퀴버의 표현과 사상의 (1)과 (3)의 (i)에 의해 사상이고, (i)의 관계식에 의해 $f \circ \iota_k = f_k$이다. $f'$도 그런 사상이면 $f' = f' \circ \sum_k \iota_k \circ \operatorname{pr}_k = \sum_k f_k \circ \operatorname{pr}_k = f$이다. $g = \sum_k \iota_k \circ g_k$는 사상이고 $\operatorname{pr}_k \circ g = g_k$이며, $g'$도 그런 사상이면 $g' = \sum_k \iota_k \circ \operatorname{pr}_k \circ g' = g$이다.

(iii) 동형사상 $h_k : V^{(k)} \to W^{(k)}$를 하나씩 잡으면 $\sum_k \iota_k \circ h_k \circ \operatorname{pr}_k$는 사상이고 성분마다 가군의 정리 (1)의 (iii)에 의해 동형사상이다. 가군의 정리 (1)의 (iv)의 동형사상은 $x$를 $k$번째 성분이 $x_{\sigma(k)}$인 원소로, 또는 $x$를 처음 $n$개와 나머지 $m$개로 나눈 원소로 보내는 것으로 잡을 수 있다. 화살표는 성분마다 작용하므로 이 묶음들은 사상이고, 성분마다 전단사이다.

**(2)의 증명.** (i) 이 사상의 $i$-성분은 $y$를 $\sum_{k} y_k$로 보내는 선형사상이고, 가군의 정리 (2)의 (i)에 의해 이것이 동형사상인 것은 정확히 $V_i$가 $U^{(k)}_i$들의 내부 직합일 때이다.

(ii) 판정은 꼭짓점마다 가군의 정리 (2)의 (ii)이다. 그때 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 (3)의 (ii)에 의해 $U' \cong U'/(U' \cap U) \cong (U' + U)/U = V/U$이다.

(iii) 꼭짓점마다 가군의 정리 (2)의 (iv)이다.

(iv) (1)의 (ii)에 의해 $f = \sum_k j_k \circ \operatorname{pr}_k : \bigoplus_k V^{(k)} \to V$와 $g = \sum_k \iota_k \circ p_k : V \to \bigoplus_k V^{(k)}$는 사상이다. $f \circ g = \sum_k j_k \circ p_k = 1_V$이고, $g \circ f = \sum_l \sum_k \iota_l \circ p_l \circ j_k \circ \operatorname{pr}_k = \sum_k \iota_k \circ \operatorname{pr}_k$는 항등사상이다. 퀴버의 표현과 사상의 (2)에 의해 $f$는 동형사상이고 $f(\operatorname{Ran} \iota_k) = \operatorname{Ran}(f \circ \iota_k) = \operatorname{Ran} j_k$이므로 (iii)에 의해 $V$는 $\operatorname{Ran} j_k$들의 내부 직합이다.

**(3)의 증명.** 꼭짓점마다 가군의 정리 (2)의 (iv)와 (6)이다.

**(4)의 증명.** $f_{l,k}$는 $f$에 관하여 선형이다. $1_W = \sum_l \iota_l \circ \operatorname{pr}_l$, $1_V = \sum_k \iota_k \circ \operatorname{pr}_k$를 $f = 1_W \circ f \circ 1_V$에 넣으면 $f = \sum_l \sum_k \iota_l \circ f_{l,k} \circ \operatorname{pr}_k$이므로 단사이다. 사상의 모임 $(h_{l,k})$가 주어지면 $f = \sum_l \sum_k \iota_l \circ h_{l,k} \circ \operatorname{pr}_k$는 사상이고 (1)의 (i)에 의해 $f_{l,k} = h_{l,k}$이므로 전사이다. 차원의 식은 이 전단사가 $\operatorname{Hom}_Q(V, W)$에서 $\operatorname{Hom}_Q(V^{(k)}, W^{(l)})$들의 직합으로의 동형사상이라는 것과 가군의 정리 (2)의 (iv), (6)에서 나온다. 끝의 식은
$$
\begin{aligned}
&(g \circ f)_{r,k} = \operatorname{pr}_r \circ g \circ 1_W \circ f \circ \iota_k \\
&= \sum_{l=1}^{m} \operatorname{pr}_r \circ g \circ \iota_l \circ \operatorname{pr}_l \circ f \circ \iota_k
\end{aligned}
$$
이다.

**(5)의 증명.** (i) 꼭짓점마다 $e_i \circ e_i = e_i$이다(여기서 $e_i$는 $e$의 $i$-성분이다). 가군의 정리 (3)에 의해 $V_i$는 $\operatorname{Ran} e_i$, $\operatorname{Ker} e_i$의 내부 직합이고 $\operatorname{Ran} e_i = \{x \in V_i : e_i(x) = x\}$이다. $\operatorname{Ran} e$와 $\operatorname{Ker} e$는 부분표현이므로 첫째 문장이 성립한다. 거꾸로 $V$가 $U$, $U'$의 내부 직합이라 하자. 같은 정리에 의해 꼭짓점마다 그런 선형사상 $e_i$가 정확히 하나 있고, $x = u + u'$($u \in U_i$, $u' \in U'_i$)이면 $e_i(x) = u$이다. $a \in Q_1$, $s = \mathsf{s}(a)$, $t = \mathsf{t}(a)$이고 $x = u + u' \in V_s$이면 $V_a x = V_a u + V_a u'$이고 $V_a u \in U_t$, $V_a u' \in U'_t$이므로 $e_t(V_a x) = V_a u = V_a(e_s(x))$이다. 따라서 $e = (e_i)$는 사상이다.

(ii) $V$가 $U^{(1)}, \dots, U^{(n)}$의 내부 직합이라 하자. $j_k : U^{(k)} \to V$를 포함 사상이라 하고, (2)의 (i)의 동형사상을 $h$라 하면 $p_k = \operatorname{pr}_k \circ h^{-1}$은 사상이다. $h \circ \iota_k = j_k$이므로 $p_l \circ j_k = \operatorname{pr}_l \circ \iota_k$이고, $\sum_k j_k \circ p_k = h \circ \bigl(\sum_k \iota_k \circ \operatorname{pr}_k\bigr) \circ h^{-1} = 1_V$이다. $e_k = j_k \circ p_k$로 두면 $e_l \circ e_k = j_l \circ (p_l \circ j_k) \circ p_k$이므로 처음 두 조건과 셋째 조건이 성립하고, $p_k$가 전사이므로 $\operatorname{Ran} e_k = U^{(k)}$이다. 유일성을 보자. $e'_1, \dots, e'_n$도 네 조건을 만족하고 $x \in U^{(k)}_i$라 하자. $\operatorname{Ran} e'_k = U^{(k)}$이고 $e'_k \circ e'_k = e'_k$이므로 $e'_k$의 $i$-성분은 $x$를 $x$로 보내고, $l \ne k$이면 $e'_l \circ e'_k = 0$이므로 $e'_l$의 $i$-성분은 $x$를 $0$으로 보낸다. $V_i$의 원소는 $U^{(k)}_i$들의 원소의 합이므로 $e'_1, \dots, e'_n$은 하나로 정해진다.

거꾸로 $e_1, \dots, e_n$이 처음 세 조건을 만족한다고 하자. $V^{(k)} = \operatorname{Ran} e_k$, $j_k$를 포함 사상, $p_k$를 공역을 $\operatorname{Ran} e_k$로 바꾼 $e_k$로 두면, $\operatorname{Ran} e_k$의 원소를 $e_k$는 그대로 두고 $l \ne k$인 $e_l$은 $0$으로 보내므로 (2)의 (iv)의 조건이 성립한다.

**(6)의 증명.** (i) $\alpha(x) = 0$이면 $x = \beta(\alpha(x)) = 0$이므로 $\alpha$의 성분은 단사이다. $e = \alpha \circ \beta$로 두면 $e \circ e = \alpha \circ (\beta \circ \alpha) \circ \beta = e$이다. $\beta \circ \alpha = 1_W$이므로 $\beta$의 성분은 전사이고 $\operatorname{Ran} e = \operatorname{Ran} \alpha$이며, $\alpha$의 성분이 단사이므로 $\operatorname{Ker} e = \operatorname{Ker} \beta$이다. (5)의 (i)을 쓴다.

(ii) 동형사상 $h : V \to W \oplus X$가 있으면 $\alpha = h^{-1} \circ \iota_1$, $\beta = \operatorname{pr}_1 \circ h$는 $\beta \circ \alpha = 1_W$를 만족한다. 이런 $\alpha$, $\beta$가 있으면 (i)에 의해 $\operatorname{Ran} \alpha$는 직합인자이고 $W \cong \operatorname{Ran} \alpha$이다. $W$가 직합인자 $U$와 동형이고 $V$가 $U$, $U'$의 내부 직합이면 (2)의 (i)과 (1)의 (iii)에 의해 $V \cong U \oplus U' \cong W \oplus U'$이다.

(iii) $g \circ s = 1_{V''}$이면 (i)에 의해 $V$는 $\operatorname{Ran} s$, $\operatorname{Ker} g = \operatorname{Ran} f$의 내부 직합이므로 $\operatorname{Ran} f$는 직합인자이다. $r \circ f = 1_{V'}$이면 (i)에 의해 $\operatorname{Ran} f$는 직합인자이다. 거꾸로 $V$가 $\operatorname{Ran} f$, $U'$의 내부 직합이라 하자. (5)의 (i)에 의해 $\operatorname{Ran} e = \operatorname{Ran} f$, $\operatorname{Ker} e = U'$인 멱등인 $e$가 있다. $f$는 동형사상 $f_0 : V' \to \operatorname{Ran} f$를 주므로 $r = f_0^{-1} \circ e$(공역을 $\operatorname{Ran} f$로 바꾼 $e$를 쓴다)는 사상이고, $e$가 $\operatorname{Ran} f$의 원소를 그대로 두므로 $r \circ f = 1_{V'}$이다. $g$의 $U'$으로의 제한 $g_0 : U' \to V''$은 핵이 $U' \cap \operatorname{Ran} f = 0$이므로 단사이고, $V = \operatorname{Ran} f + U'$이며 $g \circ f = 0$이고 $g$가 전사이므로 전사이다. $g_0^{-1}$과 포함 사상 $U' \to V$의 합성을 $s$로 두면 $g \circ s = 1_{V''}$이다. 이때 $V \cong \operatorname{Ran} f \oplus U' \cong V' \oplus V''$이다.
:::

## 예시와 반례

:::example[화살표 하나의 표현을 나누기]
$1 \to 2$의 유한차원 표현 $V$는 선형사상 $V_a : V_1 \to V_2$입니다. $\operatorname{Ker} V_a$의 기저 $b_1, \dots, b_q$를 $V_1$의 기저 $b_1, \dots, b_n$으로 늘리면 $V_a b_{q+1}, \dots, V_a b_n$은 $\operatorname{Ran} V_a$의 기저입니다. 이것을 다시 $V_2$의 기저로 늘립시다. 그러면 $V$는 $b_1, \dots, b_q$가 하나씩 주는 $\mathsf{S}_1$과 동형인 부분표현 $q$개, 쌍 $b_k, V_a b_k$($k > q$)가 하나씩 주는 $F \to F$ 꼴의 부분표현 $\operatorname{rank} V_a$개, $V_2$의 나머지 기저가 주는 $\mathsf{S}_2$와 동형인 부분표현들의 내부 직합입니다. 화살표가 하나인 퀴버의 유한차원 표현은 모두 이 세 가지로 나뉩니다.
:::

:::example[행렬로 본 멱등원]
$V = \mathsf{S}_i \oplus \mathsf{S}_i$이면 (4)에 의해 $\operatorname{End}_Q(V)$의 원소는 $F$의 원소로 된 $2 \times 2$ 행렬입니다. 멱등인 행렬 $\begin{pmatrix} 1 & c \\ 0 & 0 \end{pmatrix}$마다 분해가 하나씩 나옵니다. 상은 모두 $F(1, 0)$이지만 핵은 $F(-c, 1)$로 $c$마다 다릅니다. 직합인자 하나에 그 짝이 여럿 있을 수 있습니다.
:::

:::counterexample[부분표현이 직합인자는 아닐 수 있다]
$1 \to 2$에서 $V_1 = V_2 = F$, $V_a = i_F$이면 $\mathsf{S}_2$와 동형인 부분표현 $(\{0\}, F)$가 있습니다. $V$의 부분표현은 $0$, $(\{0\}, F)$, $V$뿐이므로 짝이 될 부분표현은 없습니다. $0 \to \mathsf{S}_2 \to V \to \mathsf{S}_1 \to 0$은 갈라지지 않습니다. 가운데 항의 차원벡터는 $\mathsf{S}_2 \oplus \mathsf{S}_1$과 같지만 동형이 아닙니다.
:::

:::counterexample[셋째 관계식을 빼면 직합이 아닐 수 있다]
(2)의 (iv)에서 "$l \ne k$이면 $p_l \circ j_k = 0$"을 빼 봅시다. $F$에서 $1 + 1 = 0$이라 하고, $n = 3$, $V^{(1)} = V^{(2)} = V^{(3)} = V = \mathsf{S}_i$, 모든 $j_k$와 $p_k$를 항등사상으로 둡니다. $p_k \circ j_k = 1_V$이고 $\sum_{k=1}^{3} j_k \circ p_k = 3 \cdot 1_V = 1_V$이므로 나머지 두 조건은 성립합니다. 그러나 차원벡터를 보면 $V$는 세 $V$의 직합과 동형이 아닙니다.
:::

## 확인 질문

:::check[꼭짓점마다 공간을 나누는 것만으로 표현이 나뉠까요?]
화살표가 없는 퀴버에서는 그렇습니다. 화살표가 있으면 나눈 조각들이 부분표현이어야 합니다. $V_1 = V_2 = F$, $V_a = i_F$인 $1 \to 2$의 표현에서 $(F, \{0\})$과 $(\{0\}, F)$는 꼭짓점마다는 공간을 둘로 나누지만 앞의 것이 부분표현이 아닙니다.
:::

:::check[직합 V ⊕ W 가 V 와 동형이면 W 는 영표현일까요?]
$V$와 $W$가 유한차원이면 그렇습니다. (3)에 의해 $\underline{\dim}\,W = 0$이기 때문입니다. 무한차원이면 그렇지 않을 수 있습니다. 꼭짓점이 하나이고 화살표가 없을 때, 유한 개를 뺀 항이 모두 $0$인 $F$의 원소의 열의 공간 $V$는 첫 항을 떼어 내면 $V \oplus F$와 동형입니다.
:::
