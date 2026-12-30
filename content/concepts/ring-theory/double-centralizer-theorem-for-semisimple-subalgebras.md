---
title: 반단순 부분대수의 이중 중심화 정리
title_en: Double Centralizer Theorem for Semisimple Subalgebras
aliases: [이중 중심화 정리, 이중 가환자 정리, 반단순 대수의 쌍대성, double centralizer theorem, double commutant theorem, bicommutant theorem]
kind: theorem
field: ring-theory
msc: ["16D60", "16S50", "15A30"]
level: undergrad
summary: 유한차원 벡터공간에 작용하는 반단순 대수 A 와 교환하는 선형사상 전체 B 도 반단순 대수이고, B 와 교환하는 선형사상은 다시 A 뿐이다. 두 대수의 등형 성분은 같고, 한쪽의 행렬의 크기가 다른 쪽의 중복도가 된다. 닫힌 체 위에서는 공간이 두 대수의 단순가군의 텐서곱의 직합으로 나누어진다.
requires: [semisimple-ring, artin-wedderburn-theorem, uniqueness-in-artin-wedderburn, ideals-and-center-of-a-semisimple-ring, matrix-rings-over-division-rings, density-theorem, isotypic-components, semisimple-module, simple-left-module, composition-series-of-a-left-module, endomorphism-ring-of-a-left-module, left-module, center-and-opposite-ring, matrices-and-linear-maps-over-a-field, dimension-over-a-field, algebraically-closed-field, tensor-product-of-modules, tensor-product-of-free-modules, modules-vector-spaces-and-abelian-groups, field]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Theorem 4.54, p.64"
    checked: original
    note: "출처는 대수적으로 닫힌 체 위의 유한차원 벡터공간에서 반단순 부분대수 A 와 그 중심화 B 에 대하여 B 의 중심화가 A 라는 것, B 가 반단순이라는 것, 공간이 두 대수의 기약 표현의 텐서곱의 직합이라는 것을 증명한다. 이 항목은 (1), (2), (3)을 아무 체 위에서 말하고, (2)는 밀도 정리로 증명한다. (4)가 출처의 셋째 것이고 텐서곱의 순서를 바꾸어 적었다."
  - ref: stacks-project-brauer
    loc: "Tag 074E (6), brauer.tex:280–318; Tag 074T, theorem-centralizer, brauer.tex:528–564"
    checked: original
    note: "A 가 유한차원 단순 대수이고 N 이 유한차원 가군이면 A-자기준동형환이 단순가군의 자기준동형환 위의 행렬대수이고, 그 위의 자기준동형환이 다시 A 라는 것이다. (1)과 (2)에서 인자가 하나인 경우이다. Tag 074T 는 유한차원 중심 단순 대수의 단순 부분대수에서 중심화가 단순하고 중심화의 중심화가 처음 부분대수이며 두 차원의 곱이 전체의 차원이라는 것이다. 전체가 L(V, V) 일 때 (1), (2), (3)에서 인자가 하나인 경우와 겹친다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Basic definitions 의 L_a, R_a 에 관한 항목의 다음 항목, p.4"
    checked: original
    note: "출처는 왼쪽 곱하기와 오른쪽 곱하기로 넣은 A 와 A^op 가 End_F(A) 에서 서로의 중심화라고 적는다. 예시 '단순 대수가 자신에 작용할 때'에서 A 가 행렬대수인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $V$가 $k$ 위의 [[dimension-over-a-field|유한차원]] 벡터공간이며 $V \ne \{0\}$이라 하자. $L(V, V)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, 부분대수, 중심화, 반대환은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. $A$가 $L(V, V)$의 부분대수이고 [[semisimple-ring|반단순환]]이라 하자. $V$를 $av = a(v)$로 왼쪽 $A$-가군으로 보고
$$
B = C_{L(V, V)}(A) = \operatorname{End}_A(V)
$$
라 하자. $B$도 $L(V, V)$의 부분대수이고, $V$는 $bv = b(v)$로 왼쪽 $B$-가군이다. $S_1, \dots, S_r$이 어느 둘도 동형이 아닌 단순 왼쪽 $A$-가군이고 모든 단순 왼쪽 $A$-가군이 이 가운데 하나와 동형이라 하자. 단순가군과 중복도는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이다. $D_i = \operatorname{End}_A(S_i)^{\mathrm{op}}$, $n_i = [A : S_i]$, $m_i = [V : S_i]$라 하자. [[artin-wedderburn-theorem|아르틴–웨더번 정리]]에 의해 $A \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i)$이다. 등형 성분은 [[isotypic-components|등형 성분과 자기준동형환]]의 것이다.

1. (중심화도 반단순환) 모든 $m_i \ge 1$이고, $k$-대수로서 $B \cong \prod_{i=1}^{r} M_{m_i \times m_i}(D_i^{\mathrm{op}})$이다. 따라서 $B$는 반단순환이다.
2. (이중 중심화) $C_{L(V, V)}(B) = A$이다.
3. (등형 성분과 차원) 왼쪽 $A$-가군 $V$의 등형 성분 $V_{S_1}, \dots, V_{S_r}$은 왼쪽 $B$-가군 $V$의 등형 성분이기도 하다. 곧 단순 왼쪽 $B$-가군의 종류는 $r$개이고, 이것을 하나씩 담은 $W_1, \dots, W_r$을 모든 $i$에서 $V_{S_i} = V_{W_i}$가 되도록 늘어놓을 수 있다. 이때
   $$
   \begin{aligned}
   \dim_k S_i &= n_i \dim_k D_i, \\
   \dim_k W_i &= m_i \dim_k D_i, \\
   [V : W_i] &= n_i, \\
   \dim_k V &= \sum_{i=1}^{r} n_i m_i \dim_k D_i
   \end{aligned}
   $$
   이다.
4. (대수적으로 닫힌 체) $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. $W_i = \operatorname{ModHom}_A(S_i, V)$는 $bw = b \circ w$로 왼쪽 $B$-가군이고, 이 $W_1, \dots, W_r$은 (3)의 것으로 잡을 수 있으며 $\dim_k W_i = m_i$이다. $i$번째 성분 $w \otimes s$를 $w(s)$로 보내는 $k$-선형사상
   $$
   \bigoplus_{i=1}^{r} (W_i \otimes_k S_i) \to V
   $$
   이 정확히 하나 있고, 그것은 전단사이다. $\otimes_k$는 [[tensor-product-of-modules|가군의 텐서곱]]이다. 모든 $a \in A$, $b \in B$에서 이 사상은 $i$번째 성분 $(b \circ w) \otimes (as)$를 $ab(w(s))$로 보낸다.
:::

:::english
Let $k$ be a field and $V$ a finite-dimensional vector space over $k$ with $V \ne \{0\}$. $L(V, V)$ is that of the entry on matrices and linear maps over a field, and subalgebras, centralizers and opposite rings are those of the entry on the center and the opposite ring. Let $A$ be a subalgebra of $L(V, V)$ that is a semisimple ring. Regard $V$ as a left $A$-module by $av = a(v)$ and put
$$
B = C_{L(V, V)}(A) = \operatorname{End}_A(V).
$$
$B$ is also a subalgebra of $L(V, V)$, and $V$ is a left $B$-module by $bv = b(v)$. Let $S_1, \dots, S_r$ be simple left $A$-modules, no two of them isomorphic, such that every simple left $A$-module is isomorphic to one of them. Simple modules and multiplicities are those of the entry on composition series of a left module. Put $D_i = \operatorname{End}_A(S_i)^{\mathrm{op}}$, $n_i = [A : S_i]$ and $m_i = [V : S_i]$. By the Artin–Wedderburn theorem $A \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i)$. Isotypic components are those of the entry on isotypic components.

1. (The centralizer is also semisimple) All $m_i \ge 1$, and $B \cong \prod_{i=1}^{r} M_{m_i \times m_i}(D_i^{\mathrm{op}})$ as $k$-algebras. Hence $B$ is a semisimple ring.
2. (Double centralizer) $C_{L(V, V)}(B) = A$.
3. (Isotypic components and dimensions) The isotypic components $V_{S_1}, \dots, V_{S_r}$ of the left $A$-module $V$ are also the isotypic components of the left $B$-module $V$. That is, there are $r$ types of simple left $B$-modules, and modules $W_1, \dots, W_r$ containing each of them once can be listed so that $V_{S_i} = V_{W_i}$ for all $i$. In that case
   $$
   \begin{aligned}
   \dim_k S_i &= n_i \dim_k D_i, \\
   \dim_k W_i &= m_i \dim_k D_i, \\
   [V : W_i] &= n_i, \\
   \dim_k V &= \sum_{i=1}^{r} n_i m_i \dim_k D_i.
   \end{aligned}
   $$
4. (Algebraically closed fields) Let $k$ be algebraically closed. $W_i = \operatorname{ModHom}_A(S_i, V)$ is a left $B$-module by $bw = b \circ w$; these $W_1, \dots, W_r$ can be taken as those in (3), and $\dim_k W_i = m_i$. There is exactly one $k$-linear map
   $$
   \bigoplus_{i=1}^{r} (W_i \otimes_k S_i) \to V
   $$
   sending $w \otimes s$ in the $i$th component to $w(s)$, and it is bijective. Here $\otimes_k$ is the tensor product of modules. For all $a \in A$, $b \in B$ this map sends $(b \circ w) \otimes (as)$ in the $i$th component to $ab(w(s))$.
:::

## 직관

벡터공간 $V$에 두 무리의 선형사상이 있습니다. $A$의 원소와 교환하는 것을 모두 모은 것이 $B$입니다. $B$와 교환하는 것을 다시 모으면 적어도 $A$는 들어 있습니다. $A$가 반단순환이면 그 밖의 것은 없습니다. 두 대수는 서로를 완전히 결정합니다.

그림으로는 $V$의 등형 성분 하나를 직사각형으로 보면 됩니다. 단순가군 $S_i$가 $m_i$개 늘어서 있습니다. $A$는 각각의 $S_i$ 안에서 움직이고, $B$는 $m_i$개의 $S_i$를 서로 섞습니다. 그러면 같은 직사각형을 다른 방향으로 잘라 $B$의 단순가군 $W_i$가 $n_i$개 있는 것으로 볼 수 있습니다. 가로와 세로의 구실이 바뀌므로 $A$에서의 중복도 $m_i$는 $B$의 행렬의 크기가 되고, $A$의 행렬의 크기 $n_i$는 $B$에서의 중복도가 됩니다. 닫힌 체 위에서는 이 직사각형이 텐서곱 $W_i \otimes_k S_i$입니다.

## 증명

:::idea
(1)은 $B$가 반단순가군 $V$의 자기준동형환이라는 것이고 (2)는 밀도 정리의 (3)이다. (3)은 $A$의 중심 멱등원 $c_i$가 $B$의 중심에도 속한다는 것을 쓴다.
:::

:::hint
$m_i = 0$이면 $c_iV = \{0\}$이다. $c_i$는 $V$ 위의 선형사상이다.
:::

:::hint
$c_1, \dots, c_r$은 $B$의 중심에 속하고 합이 $1$이며 서로 곱하면 $0$이다. $B$의 인자도 $r$개이다.
:::

:::proof
$k \subseteq A$이므로 $A$와 교환하는 덧셈 보존 함수는 $k$-선형이고, $B = \operatorname{End}_A(V)$이다. $A$와 $V$는 $k$ 위에서 유한차원이므로 [[left-module|왼쪽 가군]]의 (10)의 (iii)에 의해 유한생성 $A$-가군이고, 반단순환 $A$ 위에서 [[semisimple-module|반단순가군]]이다. $A \cong \prod_i M_{n_i \times n_i}(D_i)$의 인자마다의 단위원에 대응하는 $A$의 원소를 $c_1, \dots, c_r$이라 하자. 번호는 $S_i$가 $i$번째 인자의 단순가군이 되게 붙인다. [[ideals-and-center-of-a-semisimple-ring|반단순환의 아이디얼과 중심]]의 (2)에 의해 $c_i \in Z(A)$이고 $c_iV = V_{S_i}$이다.

**1의 증명.** $c_i \ne 0$은 $V$ 위의 선형사상이므로 $V_{S_i} = c_iV \ne \{0\}$이고 $m_i \ge 1$이다. 따라서 $V$에 나오는 단순가군은 $S_1, \dots, S_r$ 전부이고, 등형 성분과 자기준동형환의 (3)에 의해 $B \cong \prod_i M_{m_i \times m_i}(\operatorname{End}_A(S_i))$이며 $\operatorname{End}_A(S_i) = D_i^{\mathrm{op}}$이다. 이것은 나눗셈환이므로 아르틴–웨더번 정리에 의해 $B$는 반단순환이다.

**2의 증명.** $C_{L(V, V)}(B) = \operatorname{End}_B(V)$이다. [[density-theorem|밀도 정리]]의 (3)에 의해 $A \to \operatorname{End}_B(V)$는 전사이다. $A$의 원소는 이미 $V$ 위의 선형사상이므로 $\operatorname{End}_B(V) = A$이다.

**3의 증명.** $c_i$는 $Z(A)$의 원소이므로 $A$와 교환하여 $B$에 속하고, $A$의 원소이므로 $B$와 교환한다. 곧 $c_i \in Z(B)$이다. (1)과 [[uniqueness-in-artin-wedderburn|아르틴–웨더번 분해의 유일성]]의 (1)에 의해 단순 왼쪽 $B$-가군의 종류는 $r$개이고, $B$의 인자마다의 단위원에 대응하는 원소를 $c'_1, \dots, c'_r$이라 하면 $Z(B)$는 체 $r$개의 직곱과 동형이다. 체의 직곱의 멱등원은 성분이 $0$이나 $1$인 원소이므로, $c_i$는 어떤 집합 $J_i \subseteq \{1, \dots, r\}$에 대한 $\sum_{j \in J_i} c'_j$이다. $c_i \ne 0$이므로 $J_i \ne \emptyset$이고, $i \ne l$이면 $c_ic_l = 0$이므로 $J_i \cap J_l = \emptyset$이다. $r$개의 공집합이 아닌 집합이 원소 $r$개인 집합 안에서 서로 만나지 않으므로 모든 $J_i$는 원소가 하나이다. 번호를 바꾸어 $c'_i = c_i$라 하고, 그 인자의 단순 왼쪽 $B$-가군을 $W_i$라 하자. 반단순환의 아이디얼과 중심의 (2)를 $B$에 쓰면 $V_{W_i} = c_iV = V_{S_i}$이다.

$S_i$는 열의 가군 $D_i^{n_i}$과 동형이므로 [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (5)에 의해 $\dim_k S_i = n_i\dim_k D_i$이다. $V_{S_i} \cong S_i^{m_i}$이므로 $\dim_k V_{S_i} = n_im_i\dim_k D_i$이고, $i$에 관해 더하면 $\dim_k V$의 식을 얻는다. $c_i$에 대응하는 $B$의 인자는 $c_iB$이고, $b \in c_iB$를 $V_{S_i} = c_iV$로 제한하는 함수는 환 동형사상 $c_iB \to \operatorname{End}_A(V_{S_i})$이다. 역함수는 $V_{S_i}$의 자기준동형을 나머지 등형 성분에서 $0$으로 정해 늘리는 것이다. [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (4)의 (ii)와 (6)에 의해 $k$-대수로서 $\operatorname{End}_A(V_{S_i}) \cong M_{m_i \times m_i}(D_i^{\mathrm{op}})$이므로 $W_i$는 그 열의 가군과 동형이고 $\dim_k W_i = m_i\dim_k D_i$이다. $V_{W_i} \cong W_i^{[V : W_i]}$의 차원이 $n_im_i\dim_k D_i$이므로 $[V : W_i] = n_i$이다.

**4의 증명.** $b \circ w$는 $A$-준동형이므로 $W_i$는 왼쪽 $B$-가군이다. $V_{S_i}$가 $S_i$와 동형인 부분가군 $U_1, \dots, U_{m_i}$의 내부 직합이라 하고 동형사상 $u_l : S_i \to U_l$을 하나씩 잡자. $w \in W_i$이면 등형 성분과 자기준동형환의 (2)에 의해 $w(S_i) \subseteq V_{S_i}$이고, $w$를 $U_l$-성분으로 나눈 $S_i \to U_l$은 [[simple-left-module|단순가군]]의 (4)의 (iii)에 의해 $u_l$의 스칼라배이다. 따라서 $u_1, \dots, u_{m_i}$는 $W_i$의 $k$ 위의 기저이고 $\dim_k W_i = m_i \ge 1$이다.

$W_i$가 단순 왼쪽 $B$-가군임을 보이자. $w, w' \in W_i$이고 $w \ne 0$이라 하자. $w$는 단사이고 $U = w(S_i)$는 단순 부분가군이다. $V$가 반단순가군이므로 $V$가 $U$, $K$의 내부 직합인 부분가군 $K$가 있다. $u \in U$, $y \in K$에서 $b(u + y) = w'(w^{-1}(u))$로 정하면 $b \in B$이고 $b \circ w = w'$이다. 따라서 $Bw = W_i$이고 단순가군의 (1)에 의해 $W_i$는 단순가군이다. $w(S_i) \subseteq c_iV$이므로 $c_i \circ w = w$이고, $l \ne i$이면 $c_l \circ w = 0$이다. 따라서 $W_i$는 $c_i$에 대응하는 인자의 단순가군이고 (3)의 것으로 잡을 수 있다.

$k$-가군은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 $k$ 위의 벡터공간이다. $(w, s)$를 $w(s)$로 보내는 함수 $W_i \times S_i \to V$는 쌍선형이므로 가군의 텐서곱의 (4)에 의해 진술의 사상이 정확히 하나 있다. [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (1)에 의해 $W_i \otimes_k S_i$의 원소는 $s_1, \dots, s_{m_i} \in S_i$로 $\sum_l u_l \otimes s_l$로 정확히 한 가지로 쓰이고, 그 상은 $\sum_l u_l(s_l)$이다. $V_{S_i}$는 $U_1, \dots, U_{m_i}$의 내부 직합이므로 이것은 $W_i \otimes_k S_i$에서 $V_{S_i}$로 가는 전단사이다. $V$는 $V_{S_1}, \dots, V_{S_r}$의 내부 직합이므로 전체도 전단사이다. 마지막 문장은 $b(w(as)) = b(a(w(s))) = ab(w(s))$이다.
:::

## 예시와 반례

:::example[대각행렬의 대수]
$V = k^3$이고 $A = \{\operatorname{diag}(x, x, y) : x, y \in k\}$라 하겠습니다. $A \cong k \times k$이므로 $n_1 = n_2 = 1$이고, $S_1$은 두 번, $S_2$는 한 번 나오므로 $m_1 = 2$, $m_2 = 1$입니다. $B$는 앞의 두 좌표를 섞는 $2 \times 2$ 행렬과 마지막 좌표의 스칼라로 된 블록 대각행렬 전체이고 $M_{2 \times 2}(k) \times k$와 동형입니다. $B$와 교환하는 행렬은 $\operatorname{diag}(x, x, y)$뿐이므로 $A$로 돌아옵니다. 차원은 $1 \cdot 2 + 1 \cdot 1 = 3$입니다.
:::

:::example[단순 대수가 자신에 작용할 때]
$V = M_{n \times n}(k)$이고 $A$를 왼쪽에 행렬을 곱하는 함수 전체라 하겠습니다. $A \cong M_{n \times n}(k)$이고 $n_1 = m_1 = n$입니다. $B$는 오른쪽에 행렬을 곱하는 함수 전체입니다. $V$를 열로 자르면 $A$의 단순가군 $n$개이고, 행으로 자르면 $B$의 단순가군 $n$개입니다.
:::

:::counterexample[반단순환이 아니면 다시 돌아오지 않을 수 있다]
$V = k^2$이고 $A$가 위삼각행렬 전체라 하겠습니다. $A$와 교환하는 행렬은 스칼라행렬뿐입니다. $E_{1,1}$과 교환하면 대각행렬이고, $E_{1,2}$와도 교환하면 두 대각성분이 같기 때문입니다. 그러면 $C_{L(V, V)}(B)$는 모든 행렬이므로 $A$보다 큽니다. $A$는 반단순환이 아닙니다.
:::

## 확인 질문

:::check[$A = k$이면 $B$와 (3)의 수는 무엇인가?]
$A$는 스칼라배 전체이고 $B = L(V, V)$입니다. $r = 1$, $n_1 = 1$, $D_1 = k$, $m_1 = \dim_k V$이고, $B$의 단순가군은 $V$ 하나이며 $[V : W_1] = 1$입니다.
:::

:::check[$A$가 가환환이면 $B$도 가환환인가?]
아닐 수 있습니다. 위의 대각행렬의 예에서 $A$는 가환환이고 $B$는 아닙니다. $B$가 가환환인 것은 모든 $m_i = 1$이고 모든 $D_i$가 체일 때입니다.
:::
