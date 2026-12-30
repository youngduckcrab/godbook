---
title: 부분공간의 배치와 세 부분공간
title_en: Arrangements of Subspaces and Triples of Subspaces
aliases: [세 부분공간의 분류, 부분공간의 배치, 세 부분공간의 위치 관계, 부분공간의 분배법칙, three subspace problem, triple of subspaces problem, n-subspace problem]
kind: theorem
field: ring-theory
msc: ["16G20", "15A03"]
level: undergrad
summary: 벡터공간 하나와 그 부분공간 몇 개를 함께 분류하는 것은 부분공간 퀴버의 표현을 분류하는 것과 거의 같다. 세 부분공간의 배치는 아홉 가지 조각으로 나뉘고 조각의 개수는 아홉 개의 차원으로 계산된다. 세 부분공간에 두루 맞는 기저가 있는 것은 정확히 분배법칙이 성립할 때이다.
requires:
  - field
  - representation-of-a-quiver
  - subspace-sum-over-a-field
  - indecomposable-module
  - linear-maps-over-a-field
  - quiver
  - direct-sum-of-quiver-representations
  - basis-extension-over-a-field
  - subrepresentation-and-quotient-representation
  - tits-form-of-dynkin-quivers
  - gabriel-theorem-for-dynkin-quivers
  - krull-schmidt-theorem
  - direct-sum-of-left-modules
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "5.3절, Example 5.10, p.83–86; 부분공간의 쌍은 Example 5.9, p.81–83"
    checked: original
    note: "출처는 D_4 의 표현에서 핵을 떼어 세 부분공간의 문제로 바꾸고, 여공간을 차례로 골라 조각을 떼어 내어 직기약 표현 12개를 얻는다. (1)의 (iii)의 분해와 (2)의 목록이 여기에 있다. 이 항목은 목록이 빠짐없다는 것을 가브리엘 정리의 개수로 보인다. 출처의 마지막 조각은 기저를 C 위로 적었다."
  - ref: krause-quivers-reflection-functors
    loc: "2.4절, Example 2.4.2, p.7–8; 1.4절, p.3; 10절 머리말, p.33"
    checked: original
    note: "n-부분공간 퀴버의 표현 X 가 X' 과 S(1), …, S(n) 의 복사본들의 직합으로 하나로 나뉘고 X' 의 사상은 모두 단사라는 것을 예로 적는다. (1)의 (iii)이 이것이다. 1.4절과 10절 머리말은 n-부분공간 퀴버의 표현이 기본적으로 정해진 공간의 n 개 부분공간의 배치라고 적는다."
  - ref: ringel-quivers-of-type-a
    loc: "p.2, 첫째 방향의 경우"
    checked: original
    note: "출처는 두 부분공간의 교집합의 기저를 저마다의 기저로 늘리고 다시 전체로 늘려, 두 부분공간에 함께 맞는 기저를 만든다. (5)는 부분공간이 셋일 때 이런 기저가 있을 조건이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체에서의 전수 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이다. 표현, 사상, 차원벡터, $\mathsf{S}_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 부분공간의 합과 교집합은 [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 것, 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다. 벡터공간과 표현은 모두 유한차원이다.

**부분공간의 배치.** $n \ge 1$이라 하자. $F$ 위의 벡터공간 $E$와 그 부분공간 $U_1, \dots, U_n$을 차례로 적은 $(E; U_1, \dots, U_n)$을 $n$개의 **부분공간의 배치**(arrangement of subspaces) 또는 배치라 한다. $U_k$는 서로 같아도 되고 $\{0\}$이나 $E$여도 된다. 두 배치 $(E; U_1, \dots, U_n)$과 $(E'; U'_1, \dots, U'_n)$이 **동형**인 것은 정확히, 모든 $k$에서 $\varphi(U_k) = U'_k$인 [[linear-maps-over-a-field|동형사상]] $\varphi : E \to E'$이 있을 때이다.

$n$-부분공간 [[quiver|퀴버]]의 표현으로서 $1 \le k \le n$인 $k$에서 $U_k$, $n + 1$에서 $E$이고 화살표 $a_k : k \to n + 1$에서 포함 함수 $U_k \to E$인 것을 $\mathsf{A}(E; U_1, \dots, U_n)$으로 쓴다.

**배치를 나누기.** $m \ge 0$이고 $E^{(1)}, \dots, E^{(m)}$이 $E$의 부분공간이라 하자. $E$의 모든 벡터 $e$가 $e = e_1 + \cdots + e_m$($e_r \in E^{(r)}$) 꼴로 꼭 한 가지로 쓰이고, 모든 $k$에서 $U_k = \sum_{r=1}^{m} (U_k \cap E^{(r)})$일 때, 이 열이 배치 $(E; U_1, \dots, U_n)$을 **나눈다**고 한다. 이때 $U_k^{(r)} = U_k \cap E^{(r)}$로 두고, 배치 $(E^{(r)}; U_1^{(r)}, \dots, U_n^{(r)})$을 그 $r$번째 **조각**이라 한다.

다음이 성립한다.

1. (배치와 표현) $n \ge 1$이고 $Q$가 $n$-부분공간 퀴버라 하자.
   - (i) $A = \mathsf{A}(E; U_1, \dots, U_n)$, $A' = \mathsf{A}(E'; U'_1, \dots, U'_n)$이라 하자. $f$를 그 $(n + 1)$-성분으로 보내는 함수는 $\operatorname{Hom}_Q(A, A')$에서, 모든 $k$에서 $\varphi(U_k) \subseteq U'_k$인 선형사상 $\varphi : E \to E'$ 전체의 공간으로의 동형사상이고, 합성과 항등사상을 보존한다. 두 배치가 동형인 것은 정확히 그 표현이 동형일 때이다.
   - (ii) $E^{(1)}, \dots, E^{(m)}$이 배치 $(E; U_1, \dots, U_n)$을 나누면 $\mathsf{A}(E; U_1, \dots, U_n)$은 조각들의 표현의 [[direct-sum-of-quiver-representations|내부 직합]]이다. 거꾸로 $\mathsf{A}(E; U_1, \dots, U_n)$이 부분표현 $W^{(1)}, \dots, W^{(m)}$의 내부 직합이면, $W^{(1)}_{n+1}, \dots, W^{(m)}_{n+1}$은 이 배치를 나누고 $W^{(r)}$은 $r$번째 조각의 표현이다.
   - (iii) $V$가 $Q$의 표현이면
     $$
     \begin{aligned}
     &V \cong \mathsf{A}(V_{n+1}; R_1, \dots, R_n) \\
     &\qquad \oplus \bigoplus_{k=1}^{n} \mathsf{S}_k^{\,d_k}
     \end{aligned}
     $$
     이다. 여기서 $R_k = \operatorname{Ran} V_{a_k}$이고 $d_k = \dim_F \operatorname{Ker} V_{a_k}$이다. $V$가 어떤 배치의 표현과 동형인 것은 정확히 모든 $V_{a_k}$가 단사일 때이다. $V$가 직기약 표현이면, $V$는 $\mathsf{S}_1, \dots, \mathsf{S}_n$ 가운데 하나와 동형이거나 모든 $V_{a_k}$가 단사이고, 둘 다일 수는 없다.
2. (세 부분공간의 조각) $S \subseteq \{1, 2, 3\}$일 때 $\mathsf{B}_S = (F; U_1, U_2, U_3)$은 $k \in S$이면 $U_k = F$, $k \notin S$이면 $U_k = \{0\}$인 배치라 하고, $\mathsf{Y}$를 배치 $(F^2; F(1, 0), F(0, 1), F(1, 1))$이라 하자. $3$-부분공간 퀴버의 모든 직기약 표현은 다음 $12$개 가운데 정확히 하나와 동형이고, 이 $12$개는 직기약 표현이다: $\mathsf{S}_1$, $\mathsf{S}_2$, $\mathsf{S}_3$, $\mathsf{A}(\mathsf{Y})$, 그리고 여덟 개의 $\mathsf{A}(\mathsf{B}_S)$.
3. (분류) 배치 $(E; U_1, U_2, U_3)$마다, 이 배치를 나누고 모든 조각이 $\mathsf{Y}$나 어떤 $\mathsf{B}_S$와 동형인 부분공간의 열이 있다. 조각 가운데 $\mathsf{Y}$와 동형인 것의 개수 $y$와 $\mathsf{B}_S$와 동형인 것의 개수 $b_S$는 그런 열을 어떻게 잡아도 같다. 두 배치가 동형인 것은 정확히 $y$와 여덟 개의 $b_S$가 각각 같을 때이다.
4. ($y$의 계산)
   $$
   \begin{aligned}
   y &= \dim_F U_1 \cap (U_2 + U_3) \\
   &\quad - \dim_F (U_1 \cap U_2 + U_1 \cap U_3)
   \end{aligned}
   $$
   이고, 세 부분공간의 번호를 바꾸어도 이 값은 같다. 또
   $$
   \begin{aligned}
   &\dim_F (U_1 + U_2 + U_3) \\
   &= \sum_{i=1}^{3} \dim_F U_i \\
   &\quad - \dim_F U_1 \cap U_2 \\
   &\quad - \dim_F U_1 \cap U_3 \\
   &\quad - \dim_F U_2 \cap U_3 \\
   &\quad + \dim_F U_1 \cap U_2 \cap U_3 - y
   \end{aligned}
   $$
   이다.
5. (한 기저에 맞추기) 다음은 서로 같다.
   - (가) $U_1 \cap (U_2 + U_3) = U_1 \cap U_2 + U_1 \cap U_3$이다.
   - (나) $E$의 기저 $w_1, \dots, w_m$이 있어 모든 $k \in \{1, 2, 3\}$에서 $U_k$는 $U_k$에 속하는 $w_j$들이 생성하는 부분공간이다.
   - (다) $y = 0$이다.

   특히 두 부분공간 $U_1, U_2$에는 언제나 이런 기저가 있다.
6. (아홉 개의 차원) 두 배치 $(E; U_1, U_2, U_3)$과 $(E'; U'_1, U'_2, U'_3)$이 동형인 것은 정확히 $E$, $U_1$, $U_2$, $U_3$, $U_1 \cap U_2$, $U_1 \cap U_3$, $U_2 \cap U_3$, $U_1 \cap U_2 \cap U_3$, $U_1 + U_2 + U_3$의 차원이 둘째 배치의 것과 각각 같을 때이다.
:::

:::english
Let $F$ be a field. All vector spaces and representations are finite-dimensional.

**Arrangements of subspaces.** Let $n \ge 1$. A vector space $E$ over $F$ together with subspaces $U_1, \dots, U_n$, listed in order as $(E; U_1, \dots, U_n)$, is called an **arrangement of subspaces** ($n$ of them). The $U_k$ may coincide and may be $\{0\}$ or $E$. Two arrangements $(E; U_1, \dots, U_n)$ and $(E'; U'_1, \dots, U'_n)$ are **isomorphic** exactly when there is an isomorphism $\varphi : E \to E'$ with $\varphi(U_k) = U'_k$ for all $k$.

Write $\mathsf{A}(E; U_1, \dots, U_n)$ for the representation of the $n$-subspace quiver that is $U_k$ at $k$ for $1 \le k \le n$, is $E$ at $n + 1$, and has the inclusion $U_k \to E$ on the arrow $a_k : k \to n + 1$.

**Dividing an arrangement.** Let $m \ge 0$ and let $E^{(1)}, \dots, E^{(m)}$ be subspaces of $E$. If every vector $e$ of $E$ is written in exactly one way as $e = e_1 + \cdots + e_m$ with $e_r \in E^{(r)}$, and if $U_k = \sum_{r=1}^{m} (U_k \cap E^{(r)})$ for all $k$, we say that this sequence **divides** the arrangement $(E; U_1, \dots, U_n)$. In that case put $U_k^{(r)} = U_k \cap E^{(r)}$; the arrangement $(E^{(r)}; U_1^{(r)}, \dots, U_n^{(r)})$ is called its $r$-th **piece**.

Then the following hold.

1. (Arrangements and representations) Let $n \ge 1$ and let $Q$ be the $n$-subspace quiver.
   - (i) Let $A = \mathsf{A}(E; U_1, \dots, U_n)$ and $A' = \mathsf{A}(E'; U'_1, \dots, U'_n)$. Sending $f$ to its $(n + 1)$-component is an isomorphism from $\operatorname{Hom}_Q(A, A')$ to the space of all linear maps $\varphi : E \to E'$ with $\varphi(U_k) \subseteq U'_k$ for all $k$, and it preserves composition and identities. Two arrangements are isomorphic exactly when their representations are isomorphic.
   - (ii) If $E^{(1)}, \dots, E^{(m)}$ divides the arrangement $(E; U_1, \dots, U_n)$, then $\mathsf{A}(E; U_1, \dots, U_n)$ is the internal direct sum of the representations of the pieces. Conversely, if $\mathsf{A}(E; U_1, \dots, U_n)$ is the internal direct sum of subrepresentations $W^{(1)}, \dots, W^{(m)}$, then $W^{(1)}_{n+1}, \dots, W^{(m)}_{n+1}$ divides the arrangement and $W^{(r)}$ is the representation of the $r$-th piece.
   - (iii) If $V$ is a representation of $Q$, then
     $$
     \begin{aligned}
     &V \cong \mathsf{A}(V_{n+1}; R_1, \dots, R_n) \\
     &\qquad \oplus \bigoplus_{k=1}^{n} \mathsf{S}_k^{\,d_k},
     \end{aligned}
     $$
     where $R_k = \operatorname{Ran} V_{a_k}$ and $d_k = \dim_F \operatorname{Ker} V_{a_k}$. The representation $V$ is isomorphic to the representation of an arrangement exactly when every $V_{a_k}$ is injective. If $V$ is indecomposable, then either $V$ is isomorphic to one of $\mathsf{S}_1, \dots, \mathsf{S}_n$ or every $V_{a_k}$ is injective, and not both.
2. (The pieces for three subspaces) For $S \subseteq \{1, 2, 3\}$ let $\mathsf{B}_S = (F; U_1, U_2, U_3)$ be the arrangement with $U_k = F$ for $k \in S$ and $U_k = \{0\}$ for $k \notin S$, and let $\mathsf{Y}$ be the arrangement $(F^2; F(1, 0), F(0, 1), F(1, 1))$. Every indecomposable representation of the $3$-subspace quiver is isomorphic to exactly one of the following $12$, and these $12$ are indecomposable: $\mathsf{S}_1$, $\mathsf{S}_2$, $\mathsf{S}_3$, $\mathsf{A}(\mathsf{Y})$, and the eight $\mathsf{A}(\mathsf{B}_S)$.
3. (Classification) For every arrangement $(E; U_1, U_2, U_3)$ there is a sequence of subspaces that divides it and all of whose pieces are isomorphic to $\mathsf{Y}$ or to some $\mathsf{B}_S$. The number $y$ of pieces isomorphic to $\mathsf{Y}$ and the number $b_S$ of pieces isomorphic to $\mathsf{B}_S$ are the same for every such sequence. Two arrangements are isomorphic exactly when $y$ and the eight numbers $b_S$ agree.
4. (Computing $y$)
   $$
   \begin{aligned}
   y &= \dim_F U_1 \cap (U_2 + U_3) \\
   &\quad - \dim_F (U_1 \cap U_2 + U_1 \cap U_3),
   \end{aligned}
   $$
   and this value does not change when the three subspaces are renumbered. Moreover
   $$
   \begin{aligned}
   &\dim_F (U_1 + U_2 + U_3) \\
   &= \sum_{i=1}^{3} \dim_F U_i \\
   &\quad - \dim_F U_1 \cap U_2 \\
   &\quad - \dim_F U_1 \cap U_3 \\
   &\quad - \dim_F U_2 \cap U_3 \\
   &\quad + \dim_F U_1 \cap U_2 \cap U_3 - y.
   \end{aligned}
   $$
5. (Fitting one basis) The following are equivalent.
   - (a) $U_1 \cap (U_2 + U_3) = U_1 \cap U_2 + U_1 \cap U_3$.
   - (b) There is a basis $w_1, \dots, w_m$ of $E$ such that for every $k \in \{1, 2, 3\}$ the subspace $U_k$ is spanned by the $w_j$ belonging to $U_k$.
   - (c) $y = 0$.

   In particular, for two subspaces $U_1, U_2$ there is always such a basis.
6. (Nine dimensions) Two arrangements $(E; U_1, U_2, U_3)$ and $(E'; U'_1, U'_2, U'_3)$ are isomorphic exactly when the dimensions of $E$, $U_1$, $U_2$, $U_3$, $U_1 \cap U_2$, $U_1 \cap U_3$, $U_2 \cap U_3$, $U_1 \cap U_2 \cap U_3$ and $U_1 + U_2 + U_3$ agree with those of the second arrangement.
:::

## 직관

벡터공간 안에 부분공간 하나가 있으면 그 위치는 차원 하나로 정해집니다. 둘이면 각각의 차원과 겹치는 부분의 차원이면 됩니다. 셋이면 어떨까요? 평면에서 원점을 지나는 서로 다른 세 직선을 떠올려 봅시다. 둘씩은 원점에서만 만나는데, 셋째 직선은 앞의 두 직선의 합인 평면 안에 있습니다. 두 직선에 맞추어 좌표축을 잡으면 셋째 직선은 비스듬해집니다. 이 모양이 $\mathsf{Y}$이고, 세 부분공간에서 새로 생기는 현상은 이것 하나뿐입니다.

부분공간의 배치는 $n$-부분공간 퀴버의 표현 가운데 사상이 모두 단사인 것입니다. 사상이 단사가 아닌 표현은 핵만큼 $\mathsf{S}_k$를 떼어 내면 배치가 됩니다. $n = 3$이면 이 퀴버는 $\mathrm{D}_4$형이고 [[gabriel-theorem-for-dynkin-quivers|가브리엘 정리]]가 직기약 표현이 $12$개라고 알려 줍니다. $12$개를 직접 적어 놓고 나면 더 찾을 것이 없습니다.

$\mathsf{B}_S$ 조각은 벤 다이어그램의 한 칸과 같습니다. 배치에 $\mathsf{Y}$가 없으면 세 부분공간의 차원은 유한집합 세 개의 원소의 개수처럼 움직이고, 포함배제의 식도 그대로 맞습니다. $\mathsf{Y}$가 하나 있을 때마다 합의 차원이 그 식보다 하나 작아집니다.

## 증명

:::idea
배치를 나누는 것을 표현의 내부 직합으로 옮기고, 직기약 표현의 목록은 가브리엘 정리의 개수로 끝낸다. 차원의 식은 조각마다 확인해서 더한다.
:::

:::hint
$E^{(1)}, \dots, E^{(m)}$이 배치를 나누면 각 $E^{(r)}$로의 성분을 잡는 사상은 모든 $U_k$를 자신 안으로 보낸다. 이 성질은 교집합과 합에도 이어진다.
:::

:::hint
(6)에서는 $y$를 먼저 구하고, 원소가 많은 $S$부터 $b_S$를 구한다.
:::

:::proof
**(1)의 (i)의 증명.** 묶음 $f$가 사상인 것은 정확히 모든 $k$와 $u \in U_k$에서 $f_k(u) = f_{n+1}(u)$일 때이다. 따라서 $\varphi = f_{n+1}$이면 $\varphi(U_k) \subseteq U'_k$이고 $f_k$는 $\varphi$를 $U_k$에 제한한 것이므로 $f$는 $\varphi$로 정해진다. 거꾸로 $\varphi(U_k) \subseteq U'_k$인 선형사상 $\varphi$에서 이렇게 정한 묶음은 사상이다. 덧셈, 스칼라배, 합성, 항등사상은 성분마다 정해지므로 보존된다. $f$가 동형사상인 것은 정확히 $\varphi$와 모든 $f_k : U_k \to U'_k$가 전단사일 때이고, $\varphi$가 전단사이면 $f_k$는 단사이므로 이것은 $\varphi(U_k) = U'_k$라는 말이다.

**(1)의 (ii)의 증명.** 내부 직합은 꼭짓점마다 벡터가 성분의 합으로 꼭 한 가지로 쓰인다는 뜻이다. $E^{(1)}, \dots, E^{(m)}$이 배치를 나눈다고 하자. $k$에서 $U_k \cap E^{(r)}$, $n + 1$에서 $E^{(r)}$인 묶음은 $\mathsf{A}(E; U_1, \dots, U_n)$의 부분표현이고 $r$번째 조각의 표현과 같다. $n + 1$에서는 가정에 의해 꼭 한 가지로 쓰인다. $k$에서는 $U_k = \sum_{r} (U_k \cap E^{(r)})$이므로 쓸 수 있고, $E$에서 꼭 한 가지이므로 $U_k$에서도 그렇다.

거꾸로 부분표현 $W^{(1)}, \dots, W^{(m)}$의 내부 직합이라 하고 $E^{(r)} = W^{(r)}_{n+1}$로 두자. 화살표의 사상이 포함 함수이므로 $W^{(r)}_k \subseteq U_k \cap E^{(r)}$이다. $u \in U_k \cap E^{(r)}$이라 하고 $U_k$에서 $u = w_1 + \cdots + w_m$($w_s \in W^{(s)}_k$)으로 쓰자. $w_s \in E^{(s)}$이고 $E$에서 $u$를 쓰는 방법은 하나이며 $u \in E^{(r)}$이므로 $u = w_r \in W^{(r)}_k$이다. 따라서 $W^{(r)}_k = U_k \cap E^{(r)}$이고, $U_k = \sum_{r} (U_k \cap E^{(r)})$이다.

**(1)의 (iii)의 증명.** $k \le n$마다 $K_k = \operatorname{Ker} V_{a_k}$로 두고, [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)로 $K_k$의 기저를 $V_k$의 기저 $u_{k,1}, \dots, u_{k,d_k}, w_{k,1}, \dots, w_{k,c_k}$로 늘려 $C_k = \operatorname{span}_F(w_{k,1}, \dots, w_{k,c_k})$라 하자. $k$에서 $C_k$, $n + 1$에서 $V_{n+1}$인 묶음 $W$는 $V$의 부분표현이다. $1 \le l \le d_k$이면 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 (6)의 (i)에 의해 $k$에서 $Fu_{k,l}$이고 나머지에서 $\{0\}$인 묶음은 $\mathsf{S}_k$와 동형인 부분표현이다. 꼭짓점마다 기저를 나눈 것이므로 $V$는 $W$와 이 부분표현들의 내부 직합이다. $V_{a_k}$를 $C_k$에 제한한 것은 단사이고 그 상은 $R_k = \operatorname{Ran} V_{a_k}$이다. 따라서 $k$에서 이 제한, $n + 1$에서 항등함수인 묶음은 $W$에서 $\mathsf{A}(V_{n+1}; R_1, \dots, R_n)$으로의 동형사상이다. 퀴버의 표현의 직합의 (2)의 (i)과 (1)의 (iii)에 의해 첫 식을 얻는다.

모든 $V_{a_k}$가 단사이면 모든 $d_k$가 $0$이므로 $V$는 배치의 표현과 동형이다. 거꾸로 배치의 표현의 사상은 단사이고, $f : V \to A$가 동형사상이면 $V_{a_k} = f_{n+1}^{-1} \circ A_{a_k} \circ f_k$이므로 $V_{a_k}$도 단사이다. $V$가 직기약 표현이고 $V_{a_k}$가 단사가 아닌 $k$가 있으면, 첫 식에 의해 $V \cong \mathsf{S}_k \oplus X$인 표현 $X$가 있으므로 직기약가군과 직기약 표현의 (2)의 (ii)에 의해 $X = 0$이고 $V \cong \mathsf{S}_k$이다. $\mathsf{S}_k$($k \le n$)의 $a_k$에서의 사상은 $F$에서 $\{0\}$으로의 사상이라 단사가 아니므로 두 경우가 함께 일어나지 않는다.

**(2)의 증명.** $3$-부분공간 퀴버 $Q$는 단순 퀴버이고, 바탕 그래프는 꼭짓점 하나가 나머지 셋과 이어진 것이므로 $\mathrm{D}_4$와 동형이다. 따라서 $Q$는 [[tits-form-of-dynkin-quivers|딘킨 퀴버]]이고, [[gabriel-theorem-for-dynkin-quivers|가브리엘 정리 (딘킨 퀴버)]]의 (3)에 의해 $4 \cdot 3 = 12$개의 직기약 표현 $V^{(1)}, \dots, V^{(12)}$이 있어 모든 직기약 표현은 정확히 하나의 $V^{(k)}$와 동형이다.

적은 $12$개가 직기약 표현임을 보이자. $\mathsf{S}_k$는 단순표현이므로 직기약가군과 직기약 표현의 (4)에 의해 그렇다. (1)의 (i)에 의해 $\mathsf{A}(\mathsf{B}_S)$의 자기준동형은 $F$에서 $F$로의 선형사상으로 정해지고, 이것은 상수를 곱하는 사상이다. $\mathsf{A}(\mathsf{Y})$의 자기준동형을 정하는 $\varphi : F^2 \to F^2$은 $\varphi(1, 0) = (s, 0)$, $\varphi(0, 1) = (0, t)$이고 $\varphi(1, 1) = (s, t) \in F(1, 1)$이어야 하므로 $s = t$이고, 상수를 곱하는 사상이다. 두 경우 모두 자기준동형은 $1$의 상수배뿐이고 표현은 영표현이 아니므로, 직기약가군과 직기약 표현의 (6)에 의해 직기약 표현이다.

꼭짓점 $1, 2, 3, 4$에서의 차원을 차례로 적으면 $\mathsf{S}_1$, $\mathsf{S}_2$, $\mathsf{S}_3$은 $(1, 0, 0, 0)$, $(0, 1, 0, 0)$, $(0, 0, 1, 0)$이고, $\mathsf{A}(\mathsf{Y})$는 $(1, 1, 1, 2)$이며, $\mathsf{A}(\mathsf{B}_S)$는 $k \in S$에서 $1$, $k \in \{1, 2, 3\} - S$에서 $0$, 꼭짓점 $4$에서 $1$이다. 차원벡터가 모두 다르므로 퀴버의 표현과 사상의 (4)의 (i)에 의해 어느 둘도 동형이 아니다. $12$개를 저마다 동형인 $V^{(k)}$의 번호 $k$로 보내는 함수는 단사이고 원소가 $12$개인 집합 사이의 함수이므로 전단사이다. 따라서 모든 직기약 표현은 적은 $12$개 가운데 정확히 하나와 동형이다.

**(3)의 증명.** $A = \mathsf{A}(E; U_1, U_2, U_3)$이라 하자. 직기약가군과 직기약 표현의 (3)의 (ii)에 의해 $A$는 직기약 표현인 부분표현 $W^{(1)}, \dots, W^{(m)}$의 내부 직합이다. (1)의 (ii)에 의해 $E^{(r)} = W^{(r)}_4$로 둔 열은 배치를 나누고 $W^{(r)}$은 $r$번째 조각의 표현이다. 배치의 표현의 사상은 단사이므로 (1)의 (iii)에 의해 $W^{(r)}$은 $\mathsf{S}_1, \mathsf{S}_2, \mathsf{S}_3$과 동형이 아니고, (2)에 의해 $\mathsf{A}(\mathsf{Y})$나 어떤 $\mathsf{A}(\mathsf{B}_S)$와 동형이다. (1)의 (i)에 의해 조각은 $\mathsf{Y}$나 $\mathsf{B}_S$와 동형이다.

배치를 나누고 조각이 이 꼴인 열을 아무것이나 잡으면 (1)의 (ii)에 의해 $A$는 조각들의 표현의 내부 직합이고, 이 표현들은 직기약 표현이다. 따라서 $y$와 $b_S$는 $A$에서 $\mathsf{A}(\mathsf{Y})$와 $\mathsf{A}(\mathsf{B}_S)$의 직합 중복도이고, [[krull-schmidt-theorem|크룰–슈미트 정리]]의 (4)의 (ii)에 의해 열을 어떻게 잡아도 같다.

두 배치에서 $y$와 $b_S$가 모두 같으면, 두 표현은 같은 직기약 표현을 같은 개수만큼 직합한 것과 동형이므로 서로 동형이고 (1)의 (i)에 의해 배치도 동형이다. 거꾸로 $\varphi$가 두 배치 사이의 동형사상이고 $E^{(1)}, \dots, E^{(m)}$이 첫 배치를 위와 같이 나누면, $\varphi(E^{(1)}), \dots, \varphi(E^{(m)})$은 둘째 배치를 나누고 $\varphi(U_k \cap E^{(r)}) = U'_k \cap \varphi(E^{(r)})$이므로 조각끼리 동형이다. 따라서 개수가 같다.

**(4)의 증명.** 먼저 다음을 보이자.

(ㄱ) $E^{(1)}, \dots, E^{(m)}$이 배치 $(E; U_1, U_2, U_3)$을 나눈다고 하자. $X$가 $U_1, U_2, U_3$에서 교집합과 합을 유한 번 잡아 얻은 $E$의 부분공간이고 $X^{(r)}$이 같은 식에 $U_k$ 대신 $U_k \cap E^{(r)}$을 넣어 얻은 $E^{(r)}$의 부분공간이면 $\dim_F X = \sum_{r=1}^{m} \dim_F X^{(r)}$이다.

$e \in E$의 $E^{(r)}$ 성분을 $\pi_r(e)$로 쓰면 $\pi_r$은 선형사상이다. $\pi_r(U_k) \subseteq U_k$이다. $u \in U_k$를 $U_k \cap E^{(r)}$의 원소들의 합으로 쓴 것이 $u$를 성분으로 쓰는 꼭 한 가지 방법이기 때문이다. $\pi_r(X) \subseteq X$이고 $\pi_r(X') \subseteq X'$이면 $\pi_r(X \cap X') \subseteq X \cap X'$이고 $\pi_r(X + X') \subseteq X + X'$이다. 따라서 (ㄱ)의 $X$에서 모두 $\pi_r(X) \subseteq X$이다. 이런 $X$에서 $x \in X$는 $\pi_1(x) + \cdots + \pi_m(x)$이고 $\pi_r(x) \in X \cap E^{(r)}$이므로, $X$는 $X \cap E^{(1)}, \dots, X \cap E^{(m)}$의 [[direct-sum-of-left-modules|내부 직합]]이고 $\dim_F X = \sum_{r} \dim_F (X \cap E^{(r)})$이다. ($m = 0$이면 $E = \{0\}$이고 양쪽이 $0$이다. $m \ge 1$이면 왼쪽 가군의 유한 직합의 (6)이다.) 또 $\pi_r(X) = X \cap E^{(r)}$이다.

$X \cap E^{(r)} = X^{(r)}$임을 식을 만드는 차례에 대한 귀납법으로 보이자. $X = U_k$이면 정의이다. $X$, $X'$에서 성립하면 $(X \cap X') \cap E^{(r)} = (X \cap E^{(r)}) \cap (X' \cap E^{(r)})$이고
$$
\begin{aligned}
&(X + X') \cap E^{(r)} \\
&= \pi_r(X + X') \\
&= \pi_r(X) + \pi_r(X') \\
&= X \cap E^{(r)} + X' \cap E^{(r)}
\end{aligned}
$$
이므로 $X \cap X'$과 $X + X'$에서도 성립한다. (ㄱ)이 증명되었다.

(3)의 열로 배치를 나누자. 차원은 동형인 배치에서 같으므로 (ㄱ)에 의해 두 식을 $\mathsf{B}_S$와 $\mathsf{Y}$에서 확인하면 된다. $\mathsf{Y}$에서는 $y$ 자리에 $1$, $\mathsf{B}_S$에서는 $0$을 넣는다. $i, j, k$가 $1, 2, 3$을 늘어놓은 것이라 하자.

$\mathsf{Y}$에서 $U_j + U_k = F^2$이므로 $U_i \cap (U_j + U_k) = U_i$는 $1$차원이고 $U_i \cap U_j + U_i \cap U_k = \{0\}$이다. 차는 $1$이다. $\mathsf{B}_S$에서 $U_i \cap (U_j + U_k)$는 $i \in S$이고 $j$나 $k$가 $S$에 속하면 $F$, 아니면 $\{0\}$이다. $U_i \cap U_j + U_i \cap U_k$도 그렇다. 차는 $0$이다. $i = 1$인 것이 첫 식이고, 값이 어느 $i$에서나 $y$이므로 번호를 바꾸어도 같다.

둘째 식에서 $\mathsf{Y}$이면 왼쪽은 $2$, 오른쪽은 $3 - 0 + 0 - 1 = 2$이다. $\mathsf{B}_S$이면 왼쪽은 $S = \emptyset$일 때 $0$, 아니면 $1$이다. 오른쪽은 $|S| = 0, 1, 2, 3$에서 차례로 $0$, $1$, $2 - 1 = 1$, $3 - 3 + 1 = 1$이다.

**(5)의 증명.** (가) ⇒ (다): (가)의 두 공간의 차원의 차는 (4)의 첫 식에 의해 $y$이므로 $y = 0$이다.

(다) ⇒ (나): (3)의 열로 배치를 나누면 $y = 0$이므로 모든 조각은 $\mathsf{B}_S$와 동형이고 $E^{(r)}$은 $1$차원이다. $E^{(r)}$에서 영벡터가 아닌 $w_r$을 하나씩 잡으면 $w_1, \dots, w_m$은 $E$의 기저이다. $U_k \cap E^{(r)}$은 $\{0\}$이거나 $E^{(r)}$이고 $U_k$는 이들의 합이므로, $U_k$는 $U_k$에 속하는 $w_r$들이 생성한다.

(나) ⇒ (가): $U_1 \cap U_2 + U_1 \cap U_3 \subseteq U_1 \cap (U_2 + U_3)$은 늘 성립한다. $x \in U_1 \cap (U_2 + U_3)$을 $x = \sum_{j} c_jw_j$로 쓰자. $x \in U_1$이고 기저에서 계수는 하나로 정해지므로 $c_j \ne 0$인 $w_j$는 $U_1$에 속한다. $x \in U_2 + U_3$이므로 같은 까닭으로 $c_j \ne 0$인 $w_j$는 $U_2$나 $U_3$에 속한다. 따라서 $c_jw_j$는 모두 $U_1 \cap U_2$나 $U_1 \cap U_3$에 속하고 $x \in U_1 \cap U_2 + U_1 \cap U_3$이다.

두 부분공간 $U_1, U_2$가 있으면 $U_3 = \{0\}$으로 두자. $U_1 \cap (U_2 + U_3) = U_1 \cap U_2 = U_1 \cap U_2 + U_1 \cap U_3$이므로 (가)가 성립하고 (나)의 기저가 있다.

**(6)의 증명.** $\varphi$가 두 배치 사이의 동형사상이면 $\varphi$는 교집합을 교집합으로, 합을 합으로 보내므로 아홉 차원이 같다. 거꾸로 아홉 차원이 같다고 하자. (3)에 의해 두 배치의 $y$와 $b_S$가 아홉 차원으로 정해진다는 것을 보이면 된다. $y$는 (4)의 둘째 식으로 정해진다. (ㄱ)을 $\mathsf{B}_S$와 $\mathsf{Y}$에 쓰면, $i, j, k$가 $1, 2, 3$을 늘어놓은 것일 때
$$
\begin{aligned}
&\dim_F U_1 \cap U_2 \cap U_3 = b_{\{1,2,3\}}, \\
&\dim_F U_i \cap U_j = b_{\{i,j\}} + b_{\{1,2,3\}}, \\
&\dim_F U_i = b_{\{i\}} + b_{\{i,j\}} + b_{\{i,k\}} \\
&\qquad + b_{\{1,2,3\}} + y, \\
&\dim_F E = 2y + \sum_{S} b_S
\end{aligned}
$$
이다. 첫째 식에서 $b_{\{1,2,3\}}$, 둘째 식에서 $b_{\{i,j\}}$, 셋째 식에서 $b_{\{i\}}$, 넷째 식에서 $b_\emptyset$이 차례로 정해진다.
:::

## 예시와 반례

:::example[한 직선을 함께 품는 세 평면과 그렇지 않은 세 평면]
$\mathbb{R}^3$에서 $x = 0$, $y = 0$, $z = 0$인 세 평면은 둘씩 직선에서 만나고 셋의 교집합은 원점입니다. $\mathsf{Y}$의 개수는 $U_1 \cap (U_2 + U_3) = U_1$의 차원 $2$에서 두 직선의 합의 차원 $2$를 뺀 $0$이고, 표준기저가 세 평면에 모두 맞습니다.

$x = 0$, $y = 0$, $x = y$인 세 평면은 $z$축을 함께 품습니다. 두 교집합의 합은 $z$축뿐이므로 $\mathsf{Y}$의 개수는 $2 - 1 = 1$입니다. 이 배치는 $z$축에서 나온 $\mathsf{B}_{\{1,2,3\}}$ 하나와 $\mathsf{Y}$ 하나로 나뉩니다.
:::

:::example[공간의 세 직선]
$F^3$의 서로 다른 세 $1$차원 부분공간은 한 평면에 놓이거나 그렇지 않습니다. 한 평면에 놓이면 합의 차원이 $2$이므로 $\mathsf{Y}$가 $3 - 2 = 1$개이고, 남는 차원에서 $\mathsf{B}_\emptyset$이 하나 나옵니다. 놓이지 않으면 $\mathsf{Y}$는 없고 $\mathsf{B}_{\{1\}}$, $\mathsf{B}_{\{2\}}$, $\mathsf{B}_{\{3\}}$이 하나씩입니다.
:::

:::counterexample[둘씩만 보아서는 가를 수 없는 배치]
앞의 예에서 두 경우 모두 $E$는 $3$차원, 세 부분공간은 $1$차원, 둘씩의 교집합과 셋의 교집합은 $\{0\}$입니다. 여덟 개의 차원이 모두 같지만 두 배치는 동형이 아닙니다. (6)의 아홉째 차원인 $\dim_F (U_1 + U_2 + U_3)$을 빼면 안 됩니다.
:::

:::counterexample[사상이 단사가 아니면 배치의 표현이 아닌 것]
$1$-부분공간 퀴버 $1 \to 2$에서 $V_1 = F^2$, $V_2 = F$이고 사상이 $(s, t)$를 $s$로 보내는 표현은 배치의 표현과 동형이 아닙니다. (1)의 (iii)에 의해 이 표현은 $\mathsf{A}(F; F) \oplus \mathsf{S}_1$과 동형입니다. 표현과 배치의 차이는 이렇게 떨어져 나오는 $\mathsf{S}_k$들뿐입니다.
:::

## 확인 질문

:::check[평면 $F^2$ 과 그 세 부분공간의 배치는 동형을 빼고 몇 가지일까요?]
$37$가지입니다. $\dim_F E = 2y + \sum_S b_S = 2$이므로 $\mathsf{Y}$ 하나이거나, 여덟 가지 $\mathsf{B}_S$ 가운데 둘을 중복을 허락하고 고른 것입니다. 뒤의 것은 서로 다른 둘이 $28$가지, 같은 것 둘이 $8$가지로 $36$가지이고, 합하면 $37$가지입니다. 체가 무엇이든 같습니다.
:::

:::check[유한집합의 포함배제의 식이 세 부분공간의 차원에서도 성립할까요?]
늘 성립하지는 않습니다. (4)의 둘째 식처럼 $y$만큼 어긋납니다. 두 부분공간에서는 $\dim_F (U_1 + U_2) = \dim_F U_1 + \dim_F U_2 - \dim_F U_1 \cap U_2$가 언제나 맞지만, 평면의 서로 다른 세 직선에서는 왼쪽이 $2$이고 $y$를 뺀 나머지 식의 값은 $3$입니다. 세 부분공간에 맞는 기저가 있는 경우, 곧 $y = 0$인 경우에는 차원을 세는 것이 기저의 원소를 세는 것이 되므로 식이 맞습니다.
:::
