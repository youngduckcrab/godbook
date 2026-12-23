---
title: 닫힌 땋임의 군과 버라우 행렬
title_en: The Group of a Closed Braid and the Burau Matrices
aliases: [닫힌 땋임의 군, 땋임의 닫힘의 군, 버라우 행렬, 버라우 표현, 닫힌 땋임의 색칠, group of a closed braid, Burau matrix, Burau representation, colorings of a closed braid]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "20F36", "57K12"]
level: undergrad
summary: 닫힌 땋임의 퀀들 색칠은 맨 위의 색들만으로 정해지고, 맨 위의 색이 될 수 있는 것은 땋임을 따라 내려갔을 때 처음으로 돌아오는 열이다. 여기서 닫힌 땋임의 군이 생성원이 가닥의 수만큼이고 관계가 그보다 하나 적은 표시를 갖는다는 것을 얻고, 알렉산더 퀀들의 색칠을 버라우 행렬의 일차방정식으로 적는다.
requires: [set, function, function-composition, inverse-function, injective-surjective-bijective, mathematical-induction, group, symmetric-group, group-isomorphism, ring, laurent-polynomial-ring, module, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain, group-presentation, first-return-permutation, braid-group, artin-action-on-free-group, link-diagram, equivalence-of-link-diagrams, quandle, quandle-coloring, group-of-a-link-diagram, group-is-invariant, closure-of-a-braid-word, markov-moves-give-equivalence]
proof: full
sources:
  - ref: abad-braid-group-representations
    loc: "3.1절 The Burau representation, Proposition 3.1, pp. 7–8, Remark 3.2 와 그다음 문단, p. 8, Remark 3.5, p. 9"
    checked: original
    note: "출처의 행렬 U_i 는 (4)의 B_i 와 같다. Proposition 3.1 은 로랑 다항식환 위에서 땋임 관계를 n = 3 인 경우의 행렬 곱셈으로 확인한다. 이 항목은 퀀들의 자기 분배에서 관계를 얻는다. Remark 3.2 는 t = 1 이면 치환행렬이 된다고 적고, 그다음 문단은 1차원 불변 부분공간이 있다고 적는다. (4)의 (iii)의 첫 등식은 그런 부분공간을 1 이 생성하는 것으로 보여 준다. Remark 3.5 는 버라우 표현이 n ≤ 3 에서 단사이고 n ≥ 5 에서 단사가 아니라고 적는다. 이 항목은 단사인지에 관하여 진술하지 않는다."
  - ref: birman-brendle-braids-survey
    loc: "4.2절 The Burau representation and polynomial invariants of knots, p. 46"
    checked: original
    note: "출처도 σ_i 를 같은 2 × 2 토막을 갖는 행렬로 보낸다. t = 1 로 두면 대칭군을 거치는 표현이 되고, 버라우 표현이 1차원 표현과 n − 1 차원 표현으로 나뉜다고 적는다."
  - ref: boden-virtual-knot-groups
    loc: "3절 The reduced virtual knot group, 식 (3)–(5), pp. 11–12"
    checked: original
    note: "출처는 가상 땋임군이 자유군에 작용하게 하고, 가상 땋임의 닫힘의 가상 매듭군 VG_K 가 생성원 x̄_1, …, x̄_k, v, s 와 관계 x̄_i = x̄_i^β, [v, s] = 1 로 된 표시를 갖는다고 적는다. s = 1 이나 v = 1 로 두어 다른 두 군의 표시도 얻는다. (3)은 가상 교차점이 없는 땋임에서 같은 꼴의 표시이다."
  - ref: przytycki-trieste-look
    loc: "1.5절 Fox 3-colorings of link diagrams, Remark 1.11 과 Fig. 1.14, pp. 14–15; 2절의 ABF-coloring 에 관한 문단과 Fig. 2.13, p. 33"
    checked: original
    note: "출처는 최대점들의 색을 정하면 다이어그램을 내려가며 호의 색이 하나로 정해진다는 것을 땋임에 빗대어 적는다. (2)의 증명도 같은 생각이고, 폭스 3-색칠 대신 아무 퀀들에서 한다. p.33 은 교차점의 관계가 c = (1 − t)a + tb 인 색칠을 'Alexander-Burau-Fox colorings'라 한다. (4)는 이 관계를 갖는 퀀들의 색칠을 버라우 행렬로 적는다."
  - ref: przytycki-3-coloring
    loc: "Corollary 3.15 (i)과 각주 12, p. 21"
    checked: original
    note: "출처는 교차점마다 관계 (1 − t^ε)y_i + t^ε y_k − y_j = 0 을 두는 가군을 적고, 각주 12에서 이것을 버라우 표현의 비르팅거 꼴 서술로 볼 수 있다고 적는다. (4)의 (ii)는 닫힌 땋임에서 이 관계들과 버라우 행렬을 잇는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
땋임 낱말 $\mathbf{b}$, $\beta(\mathbf{b})$, 자리, 닫힘 $\operatorname{clos}(\mathbf{b})$는 [[closure-of-a-braid-word|땋임 낱말의 닫힘]]의 것이고, 땋임군 $\mathfrak{B}_n$과 $\operatorname{rev}$는 [[braid-group|땋임군]]의 것이다. 변의 집합 $E_D$는 [[link-diagram|연환 다이어그램]], 퀀들 $(Q, \triangleleft)$와 역연산 $\triangleleft^{-}$, $\operatorname{Conj}(G)$, $\operatorname{Alex}_t(M)$은 [[quandle|퀀들]], $\operatorname{QC}_Q(D)$는 [[quandle-coloring|퀀들 색칠]], $\operatorname{KG}(D)$와 $\xi_D$는 [[group-of-a-link-diagram|다이어그램의 군]]의 것이다. $g \cdot \beta$와 표시 $P_\beta$는 [[artin-action-on-free-group|자유군 위의 땋임군의 작용]]의 것이다. $\mathbf{b} = \sigma_{i_1}^{\varepsilon_1} \cdots \sigma_{i_r}^{\varepsilon_r}$은 $n$가닥 땋임 낱말, $\beta = \beta(\mathbf{b})$, $D = \operatorname{clos}(\mathbf{b})$이다.

**색의 열 내려보내기.** $Q$가 퀀들일 때 $Q$의 원소의 길이 $n$인 열 전체의 집합을 $Q^n$이라 하고, $1 \le i \le n - 1$마다 $A_i : Q^n \to Q^n$을
$$
\begin{gathered}
A_i(q)_i = q_{i+1} \triangleleft q_i, \\
A_i(q)_{i+1} = q_i, \\
A_i(q)_j = q_j \quad (j \ne i,\ j \ne i + 1)
\end{gathered}
$$
로 정한다. (1)에 의해 $A_i$는 전단사이고, 왼쪽 글자부터 차례로 적용한 함수를
$$
A_{\mathbf{b}} = A_{i_r}^{\varepsilon_r} \circ \cdots \circ A_{i_1}^{\varepsilon_1}
$$
로 쓴다. 빈 낱말이면 항등함수이다.

**맨 위의 변.** 자리 $j$마다 변 $\mathsf{top}(j) \in E_D$를 정한다. $j$를 쓰는 교차점이 있으면 그 가운데 번호가 가장 작은 것으로 자리 $j$에서 들어오는 변이다. 쓰이지 않는 자리를 작은 것부터 $j_1, \dots, j_k$라 하면 $\mathsf{top}(j_a)$는 $a$번째 교차점 없는 원 $(a, w)$이다.

다음이 성립한다.

1. (색의 열) $Q$가 퀀들이라 하자.
   - (i) $A_i$는 전단사이고 그 역함수는 $q$의 $i$번째 항을 $q_{i+1}$로, $i + 1$번째 항을 $q_i \triangleleft^{-} q_{i+1}$로 바꾼다. $1 \le i \le n - 2$이면 $A_i A_{i+1} A_i = A_{i+1} A_i A_{i+1}$이고 $|i - j| \ge 2$이면 $A_i A_j = A_j A_i$이다. 여기서 곱은 합성이다.
   - (ii) $A_{\mathbf{b}}$는 땋임 $\beta$로 정해진다. 곧 $\beta(\mathbf{a}) = \beta(\mathbf{b})$이면 $A_{\mathbf{a}} = A_{\mathbf{b}}$이다. $Q = \operatorname{Conj}(G)$이면 $A_{\mathbf{b}}(g) = g \cdot \beta$이다.
2. (색칠은 맨 위의 색으로 정해진다) $\lambda$에 열 $(\lambda(\mathsf{top}(1)), \dots, \lambda(\mathsf{top}(n)))$을 대응시키는 함수는 $\operatorname{QC}_Q(D)$에서 $\{q \in Q^n : A_{\mathbf{b}}(q) = q\}$로의 전단사이다.
3. (군) 모든 $j$에서 $\overline{x_j}$를 $\xi_D(\mathsf{top}(j))$로 보내는 동형사상
   $$
   P_\beta \to \operatorname{KG}(D)
   $$
   가 꼭 하나 있다. 따라서 $\operatorname{KG}(D)$는 생성원 $n$개와 관계 $n - 1$개를 갖는 표시의 군과 동형이다.
4. (버라우 행렬) $R$가 단위원을 갖는 가환환이고 $t \in R$가 가역원이라 하자. $1 \le i \le n - 1$일 때 $B_i \in M_{n \times n}(R)$를, $i$번째 행은 $i$번째 성분이 $1 - t$이고 $i + 1$번째 성분이 $t$, $i + 1$번째 행은 $i$번째 성분이 $1$이며 나머지 성분은 단위행렬 $I_n$과 같은 행렬이라 하자($i$번째 행과 $i + 1$번째 행의 적지 않은 성분은 $0$이다). $i$, $i + 1$번째 행과 열만 적으면
   $$
   \begin{pmatrix} 1 - t & t \\ 1 & 0 \end{pmatrix}
   $$
   이다.
   - (i) 모든 $i$에서 $\psi_t(\sigma_i) = B_i$인 준동형 $\psi_t : \mathfrak{B}_n \to GL_n(R)$가 꼭 하나 있다. $R$가 [[laurent-polynomial-ring|로랑 다항식환]] $\mathbb{Z}[t^{\pm 1}]$이고 $t$가 그 부정원일 때 $\psi_t(\beta)$를 $\beta$의 **버라우 행렬**(Burau matrix)이라 한다.
   - (ii) $Q = \operatorname{Alex}_t(R)$이면 $A_{\mathbf{b}}(m) = \psi_t(\operatorname{rev}(\beta))\, m$이다. 따라서 (2)의 함수는 $\operatorname{QC}_Q(D)$에서
     $$
     \begin{aligned}
     \{m \in R^n :{} &\psi_t(\operatorname{rev}(\beta))\, m \\
     &= m\}
     \end{aligned}
     $$
     으로의 전단사이다.
   - (iii) $\mathbf{1} = (1, \dots, 1)$, $\tau = (t, t^2, \dots, t^n)$이라 하면 모든 $\beta \in \mathfrak{B}_n$에서 $\psi_t(\beta)\mathbf{1} = \mathbf{1}$이고 $\psi_t(\beta)^T \tau = \tau$이다.
:::

:::english
Braid words $\mathbf{b}$, $\beta(\mathbf{b})$, positions and the closure $\operatorname{clos}(\mathbf{b})$ are those of the closure of a braid word, and the braid group $\mathfrak{B}_n$ and $\operatorname{rev}$ are those of the braid group. The set of edges $E_D$, quandles $(Q, \triangleleft)$ with inverse operation $\triangleleft^{-}$, $\operatorname{Conj}(G)$, $\operatorname{Alex}_t(M)$, the set of colorings $\operatorname{QC}_Q(D)$, and $\operatorname{KG}(D)$ with $\xi_D$ are as in the earlier items. $g \cdot \beta$ and the presentation $P_\beta$ are those of the action of the braid group on a free group. Here $\mathbf{b} = \sigma_{i_1}^{\varepsilon_1} \cdots \sigma_{i_r}^{\varepsilon_r}$ is a braid word on $n$ strands, $\beta = \beta(\mathbf{b})$ and $D = \operatorname{clos}(\mathbf{b})$.

**Pushing down a row of colors.** For a quandle $Q$ let $Q^n$ be the set of all sequences of length $n$ of elements of $Q$, and for $1 \le i \le n - 1$ define $A_i : Q^n \to Q^n$ by
$$
\begin{gathered}
A_i(q)_i = q_{i+1} \triangleleft q_i, \\
A_i(q)_{i+1} = q_i, \\
A_i(q)_j = q_j \quad (j \ne i,\ j \ne i + 1).
\end{gathered}
$$
By (1) each $A_i$ is a bijection, and we write
$$
A_{\mathbf{b}} = A_{i_r}^{\varepsilon_r} \circ \cdots \circ A_{i_1}^{\varepsilon_1}
$$
for the function that applies the letters in order from the left. For the empty word it is the identity.

**The top edges.** For each position $j$ we define an edge $\mathsf{top}(j) \in E_D$. If some crossing uses $j$, it is the edge entering, at position $j$, the crossing with the smallest number among those using $j$. If $j_1, \dots, j_k$ are the unused positions in increasing order, then $\mathsf{top}(j_a)$ is the $a$-th crossingless circle $(a, w)$.

The following hold.

1. (Rows of colors) Let $Q$ be a quandle.
   - (i) $A_i$ is a bijection, and its inverse changes the $i$-th term of $q$ to $q_{i+1}$ and the $(i+1)$-th term to $q_i \triangleleft^{-} q_{i+1}$. If $1 \le i \le n - 2$, then $A_i A_{i+1} A_i = A_{i+1} A_i A_{i+1}$, and if $|i - j| \ge 2$, then $A_i A_j = A_j A_i$. Products here are compositions.
   - (ii) $A_{\mathbf{b}}$ is determined by the braid $\beta$: if $\beta(\mathbf{a}) = \beta(\mathbf{b})$, then $A_{\mathbf{a}} = A_{\mathbf{b}}$. If $Q = \operatorname{Conj}(G)$, then $A_{\mathbf{b}}(g) = g \cdot \beta$.
2. (A coloring is determined by the colors at the top) The function assigning to $\lambda$ the sequence $(\lambda(\mathsf{top}(1)), \dots, \lambda(\mathsf{top}(n)))$ is a bijection from $\operatorname{QC}_Q(D)$ to $\{q \in Q^n : A_{\mathbf{b}}(q) = q\}$.
3. (The group) There is exactly one isomorphism
   $$
   P_\beta \to \operatorname{KG}(D)
   $$
   sending $\overline{x_j}$ to $\xi_D(\mathsf{top}(j))$ for every $j$. Hence $\operatorname{KG}(D)$ is isomorphic to a group with a presentation with $n$ generators and $n - 1$ relations.
4. (Burau matrices) Let $R$ be a commutative ring with identity and $t \in R$ a unit. For $1 \le i \le n - 1$ let $B_i \in M_{n \times n}(R)$ be the matrix whose $i$-th row has $i$-th entry $1 - t$ and $(i+1)$-th entry $t$, whose $(i+1)$-th row has $i$-th entry $1$, and whose other entries are those of the identity matrix $I_n$ (the entries of the $i$-th and $(i+1)$-th rows not mentioned are $0$). Writing only the rows and columns $i$, $i + 1$, it is
   $$
   \begin{pmatrix} 1 - t & t \\ 1 & 0 \end{pmatrix}.
   $$
   - (i) There is exactly one homomorphism $\psi_t : \mathfrak{B}_n \to GL_n(R)$ with $\psi_t(\sigma_i) = B_i$ for every $i$. When $R$ is the Laurent polynomial ring $\mathbb{Z}[t^{\pm 1}]$ and $t$ is its indeterminate, $\psi_t(\beta)$ is called the **Burau matrix** of $\beta$.
   - (ii) If $Q = \operatorname{Alex}_t(R)$, then $A_{\mathbf{b}}(m) = \psi_t(\operatorname{rev}(\beta))\, m$. Hence the function in (2) is a bijection from $\operatorname{QC}_Q(D)$ to
     $$
     \begin{aligned}
     \{m \in R^n :{} &\psi_t(\operatorname{rev}(\beta))\, m \\
     &= m\}.
     \end{aligned}
     $$
   - (iii) With $\mathbf{1} = (1, \dots, 1)$ and $\tau = (t, t^2, \dots, t^n)$ we have $\psi_t(\beta)\mathbf{1} = \mathbf{1}$ and $\psi_t(\beta)^T \tau = \tau$ for every $\beta \in \mathfrak{B}_n$.
:::

## 직관

땋임의 맨 위에서 가닥마다 색을 하나씩 칠하고 아래로 내려가 봅시다. 교차점을 하나 지날 때마다 위 가닥의 색은 그대로 옮겨 가고, 아래 가닥의 새 색은 색칠의 규칙이 정해 줍니다. 고를 것은 맨 위의 색뿐이고 나머지는 저절로 정해집니다. 바닥에 이르면 거기의 색이 꼭대기의 색과 자리마다 같아야 합니다. 닫힌 땋임에서는 바닥의 끝이 꼭대기의 끝과 이어져 있기 때문입니다. 그래서 색칠을 찾는 일은 땋임을 한 번 지나도 바뀌지 않는 열을 찾는 일이 됩니다.

색이 군의 원소이고 규칙이 켤레이면, 바뀌지 않는 열은 바로 앞 항목의 $g \cdot \beta = g$입니다. 다이어그램의 군은 이런 색칠을 모두 만들어 내는 군이므로 표시 $P_\beta$의 군과 같습니다. 교차점이 아무리 많아도 생성원은 가닥의 수만큼이면 됩니다.

색이 환의 원소이고 규칙이 $tm + (1 - t)m'$ 꼴이면, 교차점 하나를 지나는 일이 행렬 하나를 곱하는 일이 됩니다. 이때 차례를 조심합시다. 열은 왼쪽 글자부터 바꾸는데, 행렬을 거듭 곱하면 나중에 곱하는 것이 왼쪽에 놓입니다. 그래서 (4)의 (ii)에는 낱말을 거꾸로 읽는 $\operatorname{rev}$가 들어갑니다.

## 증명

:::idea
교차점 하나를 지날 때 색이 바뀌는 방법이 정확히 $A_i$와 그 역함수라는 것을 확인한다. 층마다의 색의 열을 모두 적으면 색칠은 그런 열들의 닫힌 사슬이고, 사슬은 첫째 열로 정해진다. 땋임 관계는 퀀들의 자기 분배에서 나온다.
:::

:::hint
$(x, y, z)$에서 시작해 $A_1$, $A_2$, $A_1$을 차례로 적용한 것과 $A_2$, $A_1$, $A_2$를 차례로 적용한 것을 견주어 봅시다. 어느 자리에서 자기 분배가 필요할까요?
:::

:::hint
$1 \le c \le r$마다 $c$번째 글자 바로 앞의 높이에서 자리 $1, \dots, n$에 있는 변의 색을 적은 열을 $\Lambda_c$라 합시다. $\Lambda_{c+1}$은 $\Lambda_c$에서 어떻게 얻을까요?
:::

:::proof
**(1)** (i) 적은 함수를 $A_i'$이라 하자. $h = A_i(q)$이면 $h_{i+1} = q_i$이고 $h_i \triangleleft^{-} h_{i+1} = (q_{i+1} \triangleleft q_i) \triangleleft^{-} q_i = q_{i+1}$이므로 $A_i'(A_i(q)) = q$이다. 거꾸로 $q = A_i'(h)$이면 $q_{i+1} \triangleleft q_i = (h_i \triangleleft^{-} h_{i+1}) \triangleleft h_{i+1} = h_i$이고 $q_i = h_{i+1}$이므로 $A_i(A_i'(h)) = h$이다. 두 등식에 [[quandle|퀀들]]의 (1)의 (i)을 썼다. $|i - j| \ge 2$이면 $A_i$와 $A_j$는 서로 다른 자리만 읽고 바꾸므로 교환된다.

$1 \le i \le n - 2$라 하자. 자리 $i$, $i + 1$, $i + 2$만 적는다. $(x, y, z)$에 $A_i$, $A_{i+1}$, $A_i$를 차례로 적용하면
$$
\begin{gathered}
(y \triangleleft x,\ x,\ z), \\
(y \triangleleft x,\ z \triangleleft x,\ x), \\
((z \triangleleft x) \triangleleft (y \triangleleft x),\ y \triangleleft x,\ x)
\end{gathered}
$$
이다. $A_{i+1}$, $A_i$, $A_{i+1}$을 차례로 적용하면
$$
\begin{gathered}
(x,\ z \triangleleft y,\ y), \\
((z \triangleleft y) \triangleleft x,\ x,\ y), \\
((z \triangleleft y) \triangleleft x,\ y \triangleleft x,\ x)
\end{gathered}
$$
이다. 자기 분배에 의해 $(z \triangleleft y) \triangleleft x = (z \triangleleft x) \triangleleft (y \triangleleft x)$이므로 두 결과가 같다.

(ii) (i)의 관계의 역을 취하면 $A_i^{-1}$들도 땋임군의 두 관계를 만족한다. [[symmetric-group|대칭군]] $S_{Q^n}$과 땋임군의 (1)에 의해 모든 $i$에서 $f(\sigma_i) = A_i^{-1}$인 준동형 $f : \mathfrak{B}_n \to S_{Q^n}$이 있다.
$$
\begin{aligned}
f(\beta)^{-1} &= \bigl(A_{i_1}^{-\varepsilon_1} \circ \cdots \circ A_{i_r}^{-\varepsilon_r}\bigr)^{-1} \\
&= A_{i_r}^{\varepsilon_r} \circ \cdots \circ A_{i_1}^{\varepsilon_1} = A_{\mathbf{b}}
\end{aligned}
$$
이므로 $A_{\mathbf{b}}$는 $\beta$로 정해진다. $\operatorname{Conj}(G)$에서는 $a \triangleleft b = b^{-1}ab$이므로 $A_i$는 자유군 위의 땋임군의 작용의 $A_i$이고, 그 항목의 (2)에 의해 $A_{\mathbf{b}}(g) = g \cdot \beta$이다.

**(2)** $r = 0$이면 $E_D = \{(1, w), \dots, (n, w)\}$이고 $\mathsf{top}(j) = (j, w)$이다. 모든 함수 $E_D \to Q$가 색칠이고 $A_{\mathbf{b}}$는 항등함수이므로 성립한다. $r \ge 1$이라 하고 $X$, $N = N_{\mathbf{b}}$, $A$, $\eta$, $c^+$, $\mathsf{en}$, $\mathsf{ex}$를 땋임 낱말의 닫힘의 것이라 하자.

*자리마다의 변.* $x = (c, j) \in X$에 대하여 $x, N(x), N^2(x), \dots$ 가운데 $A$에 드는 것이 있으면 그 첫째 것을 $\eta(q)$로 적고 $\mathsf{ed}(x) = \nu^{-1}(q)$라 하자. 없으면 $j$는 쓰이지 않는 자리이고 $\mathsf{ed}(x) = \mathsf{top}(j)$라 하자. $\mathsf{ed}(c, j)$는 $c$번째 글자 바로 앞에서 자리 $j$에 있는 변이다. 정의에서 다음 네 가지를 안다.

- (가) $\mathsf{ed}(1, j) = \mathsf{top}(j)$이다. $j$가 쓰이는 자리이면 $(1, j)$에서 출발해 $A$에 처음 드는 곳은 $j$를 쓰는 첫 교차점이기 때문이다.
- (나) $q$가 통과이면 $\mathsf{ed}(\eta(q)) = \nu^{-1}(q)$이다.
- (다) $x \notin A$이면 $\mathsf{ed}(N(x)) = \mathsf{ed}(x)$이다.
- (라) $q$가 통과이면 $\mathsf{ed}(N(\eta(q))) = q$이다. $\eta(q)$ 다음에 처음 $A$에 드는 것이 $\eta(\nu(q))$이기 때문이다.

*색칠과 층마다의 열.* $\lambda : E_D \to Q$에 대하여 $\Lambda = \lambda \circ \mathsf{ed} : X \to Q$라 하자. (다)에 의해 $x \notin A$이면 $\Lambda(N(x)) = \Lambda(x)$이다. 거꾸로 함수 $\Lambda : X \to Q$가 $x \notin A$인 모든 $x$에서 $\Lambda(N(x)) = \Lambda(x)$를 만족하면 $\Lambda = \lambda \circ \mathsf{ed}$인 $\lambda$가 꼭 하나 있다. 모든 변은 $\mathsf{ed}$의 값이고, $\mathsf{ed}$의 값이 같은 두 원소는 $A$ 밖의 원소에 $N$을 거듭 적용하는 걸음으로 같은 $\eta(q)$에 이르거나 같은 쓰이지 않는 자리에 있으므로 $\Lambda$의 값이 같기 때문이다.

이제 $\Lambda = \lambda \circ \mathsf{ed}$이고 $\Lambda_c = (\Lambda(c, 1), \dots, \Lambda(c, n)) \in Q^n$이라 하자. $\lambda$가 교차점 $c$에서 색칠의 두 조건을 만족하는 것과
$$
\Lambda_{c^+} = A_{i_c}^{\varepsilon_c}(\Lambda_c) \qquad (\ast)
$$
가 같은 조건임을 보이자. $c$의 통과 $p$에 대하여 $N(\eta(p)) = (c^+, \mathsf{ex}(p))$이므로 (나)와 (라)에 의해 $\Lambda(c, \mathsf{en}(p)) = \lambda(\nu^{-1}(p))$이고 $\Lambda(c^+, \mathsf{ex}(p)) = \lambda(p)$이다. $i = i_c$로 줄여 쓴다.

- $\varepsilon_c = 1$이면 $c_o$는 $i$에서 $i + 1$로, $c_u$는 $i + 1$에서 $i$로 간다. 색칠의 조건은 $\Lambda(c^+, i + 1) = \Lambda(c, i)$이고 $\Lambda(c^+, i) = \Lambda(c, i + 1) \triangleleft \Lambda(c, i)$이다. 이것은 $(\ast)$의 자리 $i$, $i + 1$이다.
- $\varepsilon_c = -1$이면 $c_o$는 $i + 1$에서 $i$로, $c_u$는 $i$에서 $i + 1$로 간다. 색칠의 조건은 $\Lambda(c^+, i) = \Lambda(c, i + 1)$이고 $\Lambda(c^+, i + 1) = \Lambda(c, i) \triangleleft^{-} \Lambda(c, i + 1)$이다. (1)의 (i)에 의해 이것은 $(\ast)$의 자리 $i$, $i + 1$이다.

다른 자리 $j$에서는 $(c, j) \notin A$이고 $(\ast)$는 $\Lambda(c^+, j) = \Lambda(c, j)$라는 말이므로 언제나 성립한다.

따라서 $D$의 $Q$-색칠은, 모든 $c$에서 $(\ast)$를 만족하는 열 $\Lambda_1, \dots, \Lambda_r \in Q^n$과 일대일로 맞는다. 이런 $\Lambda_1, \dots, \Lambda_r$은 $\Lambda_1$로 정해지고, $\Lambda_1 = q$에서 시작해 $c = 1, \dots, r - 1$의 $(\ast)$로 $\Lambda_2, \dots, \Lambda_r$을 정하면 남은 조건은 $\Lambda_1 = A_{i_r}^{\varepsilon_r}(\Lambda_r)$, 곧 $q = A_{\mathbf{b}}(q)$이다. (가)에 의해 $\Lambda_1$은 $\lambda$를 맨 위의 변에서 읽은 열이다.

**(3)** 자유군 위의 땋임군의 작용의 (7)의 (i)과 표시의 보편 성질에 의해, $x_j$에 $g_j$를 대응시키는 함수가 $P_\beta$의 관계를 지키는 것은 정확히 $g \cdot \beta = g$일 때이다. $Q = \operatorname{Conj}(G)$로 둔 (1)의 (ii)와 (2)에 의해, $\lambda$에 $\lambda \circ \mathsf{top}$을 대응시키는 함수는 모든 군 $G$에서 $\operatorname{QC}_{\operatorname{Conj}(G)}(D)$로부터 $P_\beta$의 관계를 지키는 함수 전체의 집합으로의 전단사이다. [[group-of-a-link-diagram|다이어그램의 군]]의 (7)이 원하는 동형사상을 하나로 준다. 자유군 위의 땋임군의 작용의 (7)의 (ii)에 의해 $n$개의 관계 가운데 하나를 빼도 같은 군이다.

**(4)** $R$를 $R$-가군으로 보고 $Q = \operatorname{Alex}_t(R)$라 하자. $a \triangleleft b = ta + (1 - t)b$이다.

(i) $m \in R^n$에 대하여 $A_i(m)_i = tm_{i+1} + (1 - t)m_i$이고 $A_i(m)_{i+1} = m_i$이므로 $A_i(m) = B_i m$이다. (1)의 (i)과 퀀들의 (5)에 의해 $A_i^{-1}(m)$의 $i$번째 항은 $m_{i+1}$, $i + 1$번째 항은 $t^{-1}m_i + (1 - t^{-1})m_{i+1}$이므로 $A_i^{-1}$도 어떤 행렬 $B_i'$을 곱하는 함수이다. 모든 $m \in R^n$에서 두 행렬을 곱한 값이 같으면 두 행렬은 같다([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (2)). 그러므로 $B_iB_i' = B_i'B_i = I_n$, 곧 $B_i \in GL_n(R)$이고, (1)의 (i)의 두 등식은 $B_iB_{i+1}B_i = B_{i+1}B_iB_{i+1}$과 $B_iB_j = B_jB_i$($|i - j| \ge 2$)를 준다. $GL_n(R)$는 군이므로([[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (1)) 땋임군의 (1)에 의해 $\psi_t$가 꼭 하나 있다.

(ii) $A_{\mathbf{b}}(m) = B_{i_r}^{\varepsilon_r} \cdots B_{i_1}^{\varepsilon_1} m$이고, 이 행렬은 $\psi_t(\sigma_{i_r}^{\varepsilon_r} \cdots \sigma_{i_1}^{\varepsilon_1}) = \psi_t(\operatorname{rev}(\beta))$이다. 둘째 문장은 (2)이다.

(iii) $B_i\mathbf{1}$의 $i$번째 성분은 $(1 - t) + t = 1$이고 나머지도 $1$이므로 $B_i\mathbf{1} = \mathbf{1}$이다. $B_i^T\tau$의 $i$번째 성분은 $(1 - t)t^i + t^{i+1} = t^i$, $i + 1$번째 성분은 $t \cdot t^i = t^{i+1}$이고 나머지는 그대로이므로 $B_i^T\tau = \tau$이다. 두 등식에 $B_i^{-1}$과 $(B_i^T)^{-1} = (B_i^{-1})^T$를 곱하면 $B_i^{-1}$에서도 같은 등식이 성립한다. $(BC)\mathbf{1} = B(C\mathbf{1})$이고 $(BC)^T\tau = C^T(B^T\tau)$이므로 낱말의 길이에 대한 귀납법으로 모든 $\psi_t(\beta)$에서 성립한다.
:::

## 예시와 반례

:::example[$2$가닥 낱말 $\sigma_1\sigma_1$, 곧 호프 연환]
$(x, y)$를 두 번 바꾸면 $(x^{-1}yx,\ x)$를 거쳐 둘째 항이 $x^{-1}yx$가 됩니다. 바뀌지 않으려면 $y = x^{-1}yx$, 곧 $xy = yx$여야 합니다. (3)에 의해 관계는 하나면 되므로 군은 $\langle x, y \mid xy = yx \rangle$입니다.
:::

:::example[$2$가닥 낱말 $\sigma_1\sigma_1\sigma_1$, 곧 오른손 세잎매듭]
$(x, y)$에 $\sigma_1$을 한 번 하면 $(x^{-1}yx,\ x)$, 두 번 하면 둘째 항이 $x^{-1}yx$이고 첫째 항이 $(x^{-1}yx)^{-1}x(x^{-1}yx) = x^{-1}y^{-1}xyx$입니다. 세 번 하면 둘째 항은 $x^{-1}y^{-1}xyx$입니다. 이것이 $y$와 같다는 조건은 $xyx = yxy$입니다. 군은 $\langle x, y \mid xyx = yxy \rangle$입니다.

버라우 행렬로도 셈해 봅시다. $\operatorname{rev}(\sigma_1^3) = \sigma_1^3$이고
$$
\begin{aligned}
&\psi_t(\sigma_1^3) - I_2 \\
&= (t^2 - t + 1) \begin{pmatrix} -t & t \\ 1 & -1 \end{pmatrix}
\end{aligned}
$$
입니다. 따라서 $\operatorname{Alex}_t(R)$-색칠의 조건은 $(t^2 - t + 1)(m_1 - m_2) = 0$입니다. $R = \mathbb{Z}_3$, $t = [2]$이면 $t^2 - t + 1 = [3] = [0]$이므로 아무 $m_1$, $m_2$나 됩니다. 이 $9$개의 색칠이 세잎매듭의 폭스 $3$-색칠입니다.
:::

:::counterexample[낱말을 거꾸로 읽지 않으면 틀리는 땋임]
$\beta = \sigma_1\sigma_2 \in \mathfrak{B}_3$이라 합시다. $m = (m_1, m_2, m_3)$에 $\sigma_1$을 먼저, $\sigma_2$를 다음에 적용한 결과의 첫째 항은 $(1 - t)m_1 + tm_2$입니다. $\psi_t(\sigma_1\sigma_2) = B_1B_2$의 첫째 행은 $(1 - t,\ t(1 - t),\ t^2)$이므로 $\psi_t(\beta)m$의 첫째 항에는 $m_3$이 나옵니다. $\psi_t(\operatorname{rev}(\beta)) = B_2B_1$의 첫째 행은 $(1 - t,\ t,\ 0)$이고 이것이 맞는 값입니다.
:::

:::counterexample[맨 위의 색을 아무렇게나 정한 경우]
$3$가닥 낱말 $\sigma_1$의 닫힘에서 $\operatorname{Conj}(G)$의 색 $(x, y, z)$를 맨 위에 칠하면 바닥의 색은 $(x^{-1}yx,\ x,\ z)$입니다. $x \ne y$이면 바닥과 꼭대기가 맞지 않아 색칠이 되지 않습니다. $x = y$이면 $z$가 무엇이든 색칠입니다. 이 닫힘의 군은 $\langle x, y, z \mid y = x \rangle$이고 자유군입니다.
:::

## 확인 질문

:::check[닫힘의 군이 $\mathbb{Z}$와 동형이 아닌 매듭 다이어그램은 적어도 몇 가닥이 필요한가?]
$2$가닥입니다. $1$가닥 낱말은 빈 낱말뿐이고 그 닫힘은 $\bigcirc$이므로 군은 $\mathbb{Z}$입니다. $2$가닥에서는 $\sigma_1\sigma_1\sigma_1$의 닫힘이 세잎매듭이고, 그 군 $\langle x, y \mid xyx = yxy \rangle$는 [[two-generator-one-relator-torus-groups|관계 a^p = b^q 하나로 정한 군]]의 (7)에 의해 아벨군이 아닙니다.
:::

:::check[$t = 1$이면 $A_{\mathbf{b}}(m) = m$은 어떤 조건인가?]
$t = 1$이면 $a \triangleleft b = a$이므로 $A_i$는 두 항을 맞바꾸기만 합니다. 조건은 $\operatorname{perm}(\beta)$의 궤도마다 $m$의 값이 하나라는 것입니다. 성분마다 색을 하나씩 정하는 것과 같습니다.
:::
