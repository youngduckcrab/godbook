---
title: 알렉산더 행렬과 알렉산더 가군
title_en: Alexander Matrix and Alexander Module
aliases: [알렉산더 행렬, 알렉산더 가군, 알렉산더 색칠의 보편 성질, Alexander matrix, Alexander module, Alexander quandle coloring]
kind: theorem
field: low-dimensional-topology
msc: ["57K14", "57K10"]
level: undergrad
summary: 다이어그램의 변마다 생성원을 두고 교차점마다 알렉산더 퀀들 색칠의 조건을 관계로 주어 로랑 다항식 성분의 행렬과 그 여핵을 만든다. 알렉산더 퀀들로 칠하는 모든 색칠은 이 가군에서 나가는 준동형과 하나씩 짝지어진다. 부정원에 -1을 대입하면 색칠 행렬이 되고, 거울상과 뒤집기는 부정원을 그 역수로 바꾼 행렬을 준다.
requires: [link-diagram, link-diagram-examples, mirror-reverse-crossing-change, quandle, quandle-coloring, coloring-matrix-and-module, laurent-polynomial-ring, minor-ideals-over-a-domain, cokernel-of-a-matrix, module, module-homomorphism, matrix-over-a-ring, ring-homomorphism, field, injective-surjective-bijective, finite-sums-in-a-ring]
proof: full
sources:
  - ref: carter-quandle-ideas
    loc: "Example 2.1, p. 4"
    checked: original
    note: "출처는 정수 계수 로랑 다항식환 위의 가군이 a ◁ b = ta + (1 − t)b 로 퀀들이 되고 이것을 알렉산더 퀀들이라 부른다고 적는다. 이 항목의 관계는 그 연산으로 정한 색칠의 조건이다. 출처의 그 자리는 다이어그램의 행렬을 다루지 않는다."
  - ref: boden-virtual-knot-groups
    loc: "4절, pp. 12–13 (식 (6)의 앞)"
    checked: original
    note: "출처는 매듭군의 교환자 부분군을 그 교환자 부분군으로 나눈 몫을 알렉산더 가군이라 하고, 군의 표시를 폭스 미분해서 얻은 n × n 행렬로 적는다. 이 항목은 군을 거치지 않고 색칠의 조건에서 행렬을 만든다. 이 항목의 가군은 출처의 가군과 다르다. 교차점 없는 원 하나에서 이 항목의 것은 로랑 다항식환 자신이고, 매듭군이 무한 순환군이므로 출처의 것은 영가군이다."
  - ref: kauffman-knot-diagrammatics
    loc: "7.5절, p. 78"
    checked: original
    note: "출처는 다이어그램의 변마다 생성원을 두고 교차점마다 일차 관계를 주어 만든 가군을 알렉산더 비퀀들이라 부른다. 부정원이 s, t 둘이다. 변마다 생성원을 두고 교차점마다 관계를 주는 방식이 이 항목과 같다. 출처의 관계에서 s = 1 로 두면 a^b = ta + (1 − t)b, a_b = a 가 되어 (위 가닥)과 (아래 가닥)의 꼴이 나온다."
  - ref: przytycki-3-coloring
    loc: "Corollary 3.15 (i)과 각주 12, p. 21; Corollary 3.15 (ii), (iii), pp. 21–22"
    checked: original
    note: "출처는 다이어그램의 호마다 생성원 y_i 를 두고 교차점마다 관계 (1 − t^ε)y_i + t^εy_k − y_j = 0 을 준 정수 계수 로랑 다항식환 위의 가군을 적고, 이것이 무한 순환 덮개의 1차 호몰로지에 이 환 하나를 직합한 것이라고 진술한다. y_i 가 위 가닥, y_j 가 들어오는 아래 가닥, y_k 가 나가는 아래 가닥이다. t 를 t^{-1} 로 바꾸고 호의 생성원을 변마다 두는 것으로 고치면 이 항목의 (위 가닥)과 (아래 가닥)의 관계가 된다. 출처는 뒤이어 1 + t + … + t^{k−1} = 0 인 환에서 같은 관계를 색칠로 읽는다. k = 2 이면 t = −1 이고, (4)의 (i)이 이 대입이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$가 [[link-diagram|연환 다이어그램]]이라 하고 $m = |E_D| = 2|C| + k$라 하자. 정수 계수 [[laurent-polynomial-ring|로랑 다항식환]] $\mathbb{Z}[t^{\pm 1}]$에서 $t$는 가역원이다. 가군과 준동형은 이 환 위의 [[module|가군]]과 [[module-homomorphism|가군 준동형]]이고, $\operatorname{Alex}_t(M)$은 [[quandle|퀀들]]의 5, $\operatorname{QC}_Q(D)$는 [[quandle-coloring|퀀들 색칠]], 행렬의 여핵과 제시는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것이다. 색칠 행렬 $A_D$는 [[coloring-matrix-and-module|색칠 행렬과 색칠 가군]]의 것이다.

**알렉산더 행렬.** 변에 $1, \dots, m$의 번호를, 교차점에 $1, \dots, |C|$의 번호를 하나씩 붙인다. 변 $p$의 번호가 $j$일 때 $\mathbb{Z}[t^{\pm 1}]^m$의 원소 $e_j$를 $\mathbf{e}_p$로 쓴다. 교차점 $c$마다 두 원소를 정한다. 첫째는
$$
\mathbf{a}_c = \mathbf{e}_{\nu^{-1}(c_o)} - \mathbf{e}_{c_o}
$$
이고, 둘째 $\mathbf{d}_c$는 $\varepsilon_c = 1$이면
$$
\begin{aligned}
\mathbf{d}_c ={} &t\,\mathbf{e}_{\nu^{-1}(c_u)} + (1 - t)\,\mathbf{e}_{c_o} \\
&- \mathbf{e}_{c_u},
\end{aligned}
$$
$\varepsilon_c = -1$이면
$$
\begin{aligned}
\mathbf{d}_c ={} &t\,\mathbf{e}_{c_u} + (1 - t)\,\mathbf{e}_{c_o} \\
&- \mathbf{e}_{\nu^{-1}(c_u)}
\end{aligned}
$$
이다. $C \ne \emptyset$이면, 번호가 $j$인 교차점 $c$에 대하여 $j$번째 열이 $\mathbf{a}_c$이고 $|C| + j$번째 열이 $\mathbf{d}_c$인 행렬 $\mathsf{M}_D \in M_{m \times 2|C|}(\mathbb{Z}[t^{\pm 1}])$를 $D$의 **알렉산더 행렬**(Alexander matrix)이라 한다. $C = \emptyset$이면 $\mathsf{M}_D$는 $m \times 1$ 영행렬로 정한다. 행은 변이고 열은 색칠의 조건이다.

**알렉산더 가군.** 가군 $\operatorname{AM}(D) = \operatorname{Coker} \mathsf{M}_D$를 $D$의 **알렉산더 가군**(Alexander module)이라 한다. $\mathsf{M}_D$의 열들이 생성하는 부분가군을 $K$라 할 때, 변 $p$에 $\mathbf{e}_p + K$를 정하는 함수를 $v_D : E_D \to \operatorname{AM}(D)$로 쓴다.

다음이 성립한다.

1. (보편 성질) $v_D$는 $D$의 $\operatorname{Alex}_t(\operatorname{AM}(D))$-색칠이다. $M$이 $\mathbb{Z}[t^{\pm 1}]$-가군이면, 준동형 $g : \operatorname{AM}(D) \to M$에 $g \circ v_D$를 대응시키는 함수는 그런 준동형 전체의 집합에서 $\operatorname{QC}_{\operatorname{Alex}_t(M)}(D)$로의 [[injective-surjective-bijective|전단사]]이다.
2. (판정) $N$이 $\mathbb{Z}[t^{\pm 1}]$-가군이고 $v \in \operatorname{QC}_{\operatorname{Alex}_t(N)}(D)$라 하자. 모든 $\mathbb{Z}[t^{\pm 1}]$-가군 $M$과 모든 $\lambda \in \operatorname{QC}_{\operatorname{Alex}_t(M)}(D)$에 대하여 $g \circ v = \lambda$인 준동형 $g : N \to M$이 꼭 하나씩 있으면, $\psi \circ v_D = v$인 준동형 $\psi : \operatorname{AM}(D) \to N$은 하나뿐이고 동형사상이다. 따라서 $\operatorname{AM}(D)$는 번호를 붙이는 방법을 바꾸어도 동형이다.
   특히 $q \in \mathbb{Z}[t^{\pm 1}]$와 함수 $\mu : E_D \to \mathbb{Z}[t^{\pm 1}]$에 대하여 다음이 모든 $\mathbb{Z}[t^{\pm 1}]$-가군 $M$에서 성립하면 $2 \times 1$ 행렬 $\begin{pmatrix} q \\ 0 \end{pmatrix}$은 $\operatorname{AM}(D)$의 제시이다. $qd = 0$인 쌍 $(x, d) \in M \times M$에, 변 $p$의 색이 $x + \mu(p)d$인 함수를 대응시키는 것이 그런 쌍 전체의 집합에서 $\operatorname{QC}_{\operatorname{Alex}_t(M)}(D)$로의 전단사이다.
3. (열의 합) $\mathsf{M}_D$의 모든 열에서 성분의 합은 $0$이다.
4. (대입) $\mathsf{M}_D$의 모든 성분에 $t = u$를 대입한 정수 행렬을 $\mathsf{M}_D(u)$로 쓰자. $u$는 $1$이나 $-1$이고, 번호는 그대로 둔다. $C \ne \emptyset$이고 $c$의 번호가 $j$일 때 다음이 성립한다.
   - (i) $\mathsf{M}_D(-1)$의 $j$번째 열은 색칠 행렬 $A_D$의 $j$번째 열과 같고, $\mathsf{M}_D(-1)$의 $|C| + j$번째 열은 $A_D$의 $|C| + j$번째 열의 $-1$배이다. 이것은 $\varepsilon_c$가 $1$이어도 $-1$이어도 그렇다.
   - (ii) $\mathsf{M}_D(1)$의 $j$번째 열은 $\mathbf{e}_{\nu^{-1}(c_o)} - \mathbf{e}_{c_o}$이고, $|C| + j$번째 열은 $\varepsilon_c\bigl(\mathbf{e}_{\nu^{-1}(c_u)} - \mathbf{e}_{c_u}\bigr)$이다. 여기서 $\mathbf{e}_p$는 $\mathbb{Z}^m$의 원소이다.

   $C = \emptyset$이면 $\mathsf{M}_D(-1)$, $\mathsf{M}_D(1)$, $A_D$는 모두 $m \times 1$ 영행렬이다. 따라서 모든 정수 $l$에서 $\mathfrak{d}_l(\mathsf{M}_D(-1)) = \mathfrak{d}_l(A_D)$이다. $\mathfrak{d}_l$은 [[minor-ideals-over-a-domain|정역 위의 소행렬식 아이디얼]]의 것이다.
5. (거울상과 뒤집기) 로랑 다항식 $f$를 $f(t^{-1})$로 보내는 환 동형사상을 $\sigma$라 하고, $\mathsf{M}_D$의 성분을 $\sigma$로 옮긴 행렬을 $\sigma(\mathsf{M}_D)$라 하자. $D'$이 [[mirror-reverse-crossing-change|거울상]] $D^-$이거나 뒤집은 다이어그램 $D^{\mathsf r}$이면, $D'$의 변과 교차점에 알맞게 번호를 붙일 때 $\mathsf{M}_{D'}$의 모든 열은 $\sigma(\mathsf{M}_D)$의 열의 결합이고 $\sigma(\mathsf{M}_D)$의 모든 열은 $\mathsf{M}_{D'}$의 열의 결합이다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram and $m = |E_D| = 2|C| + k$. In the Laurent polynomial ring $\mathbb{Z}[t^{\pm 1}]$ with integer coefficients, $t$ is a unit. Modules and homomorphisms are over this ring; $\operatorname{Alex}_t(M)$ is as in item 5 of the entry on quandles, $\operatorname{QC}_Q(D)$ as in the entry on quandle colorings, and cokernels and presentations of matrices as in their entry. The coloring matrix $A_D$ is that of the entry on the coloring matrix and module.

**Alexander matrix.** Number the edges $1, \dots, m$ and the crossings $1, \dots, |C|$. If the edge $p$ has number $j$, write $\mathbf{e}_p$ for the element $e_j$ of $\mathbb{Z}[t^{\pm 1}]^m$. For each crossing $c$ define two elements. The first is
$$
\mathbf{a}_c = \mathbf{e}_{\nu^{-1}(c_o)} - \mathbf{e}_{c_o},
$$
and the second, $\mathbf{d}_c$, is
$$
\begin{aligned}
\mathbf{d}_c ={} &t\,\mathbf{e}_{\nu^{-1}(c_u)} + (1 - t)\,\mathbf{e}_{c_o} \\
&- \mathbf{e}_{c_u}
\end{aligned}
$$
if $\varepsilon_c = 1$, and
$$
\begin{aligned}
\mathbf{d}_c ={} &t\,\mathbf{e}_{c_u} + (1 - t)\,\mathbf{e}_{c_o} \\
&- \mathbf{e}_{\nu^{-1}(c_u)}
\end{aligned}
$$
if $\varepsilon_c = -1$. If $C \ne \emptyset$, the matrix $\mathsf{M}_D \in M_{m \times 2|C|}(\mathbb{Z}[t^{\pm 1}])$ whose $j$th column is $\mathbf{a}_c$ and whose $(|C| + j)$th column is $\mathbf{d}_c$, for the crossing $c$ with number $j$, is called the **Alexander matrix** of $D$. If $C = \emptyset$, we let $\mathsf{M}_D$ be the $m \times 1$ zero matrix. The rows are the edges and the columns are the conditions for colorings.

**Alexander module.** The module $\operatorname{AM}(D) = \operatorname{Coker} \mathsf{M}_D$ is called the **Alexander module** of $D$. With $K$ the submodule generated by the columns of $\mathsf{M}_D$, we write $v_D : E_D \to \operatorname{AM}(D)$ for the function assigning $\mathbf{e}_p + K$ to the edge $p$.

The following hold.

1. (Universal property) $v_D$ is an $\operatorname{Alex}_t(\operatorname{AM}(D))$-coloring of $D$. If $M$ is a $\mathbb{Z}[t^{\pm 1}]$-module, then assigning $g \circ v_D$ to a homomorphism $g : \operatorname{AM}(D) \to M$ is a bijection from the set of all such homomorphisms to $\operatorname{QC}_{\operatorname{Alex}_t(M)}(D)$.
2. (Test) Let $N$ be a $\mathbb{Z}[t^{\pm 1}]$-module and $v \in \operatorname{QC}_{\operatorname{Alex}_t(N)}(D)$. If for every $\mathbb{Z}[t^{\pm 1}]$-module $M$ and every $\lambda \in \operatorname{QC}_{\operatorname{Alex}_t(M)}(D)$ there is exactly one homomorphism $g : N \to M$ with $g \circ v = \lambda$, then there is only one homomorphism $\psi : \operatorname{AM}(D) \to N$ with $\psi \circ v_D = v$, and it is an isomorphism. Hence changing the numbering changes $\operatorname{AM}(D)$ only up to isomorphism.
   In particular, let $q \in \mathbb{Z}[t^{\pm 1}]$ and let $\mu : E_D \to \mathbb{Z}[t^{\pm 1}]$ be a function, and suppose that the following holds for every $\mathbb{Z}[t^{\pm 1}]$-module $M$; then the $2 \times 1$ matrix $\begin{pmatrix} q \\ 0 \end{pmatrix}$ is a presentation of $\operatorname{AM}(D)$. Assigning to a pair $(x, d) \in M \times M$ with $qd = 0$ the function in which the edge $p$ has color $x + \mu(p)d$ is a bijection from the set of all such pairs to $\operatorname{QC}_{\operatorname{Alex}_t(M)}(D)$.
3. (Column sums) The entries of every column of $\mathsf{M}_D$ add up to $0$.
4. (Substitution) Write $\mathsf{M}_D(u)$ for the integer matrix obtained by substituting $t = u$ in every entry of $\mathsf{M}_D$, where $u$ is $1$ or $-1$ and the numbering is kept. If $C \ne \emptyset$ and $c$ has number $j$, the following hold.
   - (i) The $j$th column of $\mathsf{M}_D(-1)$ equals the $j$th column of the coloring matrix $A_D$, and the $(|C| + j)$th column of $\mathsf{M}_D(-1)$ is $-1$ times the $(|C| + j)$th column of $A_D$. This is so whether $\varepsilon_c$ is $1$ or $-1$.
   - (ii) The $j$th column of $\mathsf{M}_D(1)$ is $\mathbf{e}_{\nu^{-1}(c_o)} - \mathbf{e}_{c_o}$, and the $(|C| + j)$th column is $\varepsilon_c\bigl(\mathbf{e}_{\nu^{-1}(c_u)} - \mathbf{e}_{c_u}\bigr)$. Here $\mathbf{e}_p$ is an element of $\mathbb{Z}^m$.

   If $C = \emptyset$, then $\mathsf{M}_D(-1)$, $\mathsf{M}_D(1)$ and $A_D$ are all the $m \times 1$ zero matrix. Hence $\mathfrak{d}_l(\mathsf{M}_D(-1)) = \mathfrak{d}_l(A_D)$ for every integer $l$, where $\mathfrak{d}_l$ is as in the entry on ideals of minors over an integral domain.
5. (Mirror image and reverse) Let $\sigma$ be the ring isomorphism sending a Laurent polynomial $f$ to $f(t^{-1})$, and let $\sigma(\mathsf{M}_D)$ be the matrix obtained by applying $\sigma$ to the entries of $\mathsf{M}_D$. If $D'$ is the mirror image $D^-$ or the reverse $D^{\mathsf r}$, then, with a suitable numbering of the edges and crossings of $D'$, every column of $\mathsf{M}_{D'}$ is a combination of the columns of $\sigma(\mathsf{M}_D)$ and every column of $\sigma(\mathsf{M}_D)$ is a combination of the columns of $\mathsf{M}_{D'}$.
:::

## 직관

색칠 행렬을 만들 때는 아래로 지나는 끈의 새 색을 $2b - a$로 정했습니다. $a$는 들어오는 색, $b$는 위 가닥의 색입니다. 퀀들에는 이보다 넓은 규칙이 있었습니다. 새 색을 $ta + (1 - t)b$로 정하는 것입니다. $t = -1$이면 앞의 규칙이 되고, $t = 1$이면 색이 그대로입니다. $t$에 수를 넣지 않고 부정원으로 남겨 두면 이 모든 규칙을 한꺼번에 다룰 수 있습니다.

그래서 하는 일은 색칠 행렬 때와 같습니다. 변마다 이름만 있는 색을 하나씩 주고, 색칠의 조건을 이름들 사이의 관계로 둡니다. 달라진 것은 관계의 계수가 정수가 아니라 $t$의 로랑 다항식이라는 점뿐입니다. 보편 성질의 증명도 글자까지 거의 같습니다.

부호가 여기서 처음으로 중요해집니다. $t = -1$일 때는 $a + a' = 2b$라는 조건이 들어오는 색과 나가는 색에 대칭이어서 부호를 잊어도 되었습니다. 일반적인 $t$에서는 양의 교차점과 음의 교차점에서 들어오는 색과 나가는 색의 구실이 뒤바뀝니다. 거울상이 $t$를 $t^{-1}$로 바꾸는 것도 이 때문입니다. $a' = ta + (1 - t)b$를 $a$에 대해 풀면 $a = t^{-1}a' + (1 - t^{-1})b$가 되니까요.

## 증명

:::idea
(1)과 (2)는 여핵의 보편 성질이다. (3)과 (4)는 성분을 읽으면 된다. (5)에서는 $\sigma(\mathbf{d}_c)$에 $-t$를 곱해 본다.
:::

:::hint
(2)의 특히 이하에서 $N$은 $\begin{pmatrix} q \\ 0 \end{pmatrix}$의 여핵으로 잡습니다. 그 가군에서 나가는 준동형은 무엇으로 정해지나요?
:::

:::hint
뒤집은 다이어그램에서 변 $p$는 통과 $p$에서 $\nu^{-1}(p)$로 가는 길입니다. 처음 다이어그램에서 이 길은 어느 변이었나요?
:::

:::proof
열의 결합은 정역 위의 소행렬식 아이디얼의 것이다.

**(1)** 여핵에서 $K$의 원소는 영원이 되므로, 모든 $c \in C$에서 $v_D(\nu^{-1}(c_o)) = v_D(c_o)$이고, $\varepsilon_c = 1$이면
$$
\begin{aligned}
v_D(c_u) ={} &t\,v_D(\nu^{-1}(c_u)) \\
&+ (1 - t)\,v_D(c_o),
\end{aligned}
$$
$\varepsilon_c = -1$이면
$$
\begin{aligned}
v_D(\nu^{-1}(c_u)) ={} &t\,v_D(c_u) \\
&+ (1 - t)\,v_D(c_o)
\end{aligned}
$$
이다. 퀀들 색칠의 7에 의해 이것이 $\operatorname{Alex}_t(\operatorname{AM}(D))$-색칠의 조건이다. 준동형 $g$는 퀀들의 7의 (iv)에 의해 알렉산더 퀀들 사이의 퀀들 준동형이므로 퀀들 색칠의 2에 의해 $g \circ v_D$는 색칠이다.

거꾸로 $\lambda \in \operatorname{QC}_{\operatorname{Alex}_t(M)}(D)$라 하고, 번호가 $j$인 변의 색을 $y_j$라 하자. 색칠의 조건은 $\mathsf{M}_D$의 모든 열 $(a_{1,l}, \dots, a_{m,l})$에서 $\sum_{j=1}^{m} a_{j,l}\,y_j = 0$이라는 것과 같다($C = \emptyset$이면 열이 $0$이므로 늘 성립한다). 행렬의 여핵과 제시의 2에 의해 모든 $j$에서 $g(e_j + K) = y_j$인 준동형 $g$가 꼭 하나 있다. 이것은 $g \circ v_D = \lambda$라는 말이다.

**(2)** (1)에 의해 $\psi \circ v_D = v$인 준동형 $\psi$가 꼭 하나 있고, $v$의 가정에서 $M = \operatorname{AM}(D)$, $\lambda = v_D$로 두면 $g \circ v = v_D$인 준동형 $g : N \to \operatorname{AM}(D)$가 있다. $g \circ \psi \circ v_D = v_D$이고 항등함수도 같은 등식을 만족하므로 (1)의 유일성에 의해 $g \circ \psi$는 항등함수이다. $\psi \circ g \circ v = v$이므로 $v$의 가정의 유일성에 의해 $\psi \circ g$도 항등함수이다. 따라서 $\psi$는 동형사상이다. 번호를 다르게 붙여 만든 가군과 그 $v$는 (1)에 의해 이 가정을 만족한다.

*특히 이하.* $B = \begin{pmatrix} q \\ 0 \end{pmatrix}$, $N = \operatorname{Coker} B$, $K_B = \{(rq, 0) : r \in \mathbb{Z}[t^{\pm 1}]\}$이라 하고 $d_0 = e_1 + K_B$, $x_0 = e_2 + K_B$로 두자. $qd_0 = 0$이므로 $v(p) = x_0 + \mu(p)d_0$인 $v$는 $\operatorname{Alex}_t(N)$-색칠이다. $\lambda$가 $\operatorname{Alex}_t(M)$-색칠이면, 모든 $p$에서 $\lambda(p) = x + \mu(p)d$이고 $qd = 0$인 쌍 $(x, d)$가 꼭 하나 있다. $g : N \to M$이 준동형이면 $qg(d_0) = 0$이고 $g(v(p)) = g(x_0) + \mu(p)g(d_0)$이므로, $g \circ v = \lambda$인 것은 정확히 $g(x_0) = x$이고 $g(d_0) = d$일 때이다. 행렬의 여핵과 제시의 2에 의해 그런 $g$가 꼭 하나 있다. 따라서 $\operatorname{AM}(D) \cong \operatorname{Coker} B$이다.

**(3)** $\mathbf{a}_c$의 성분의 합은 $1 - 1 = 0$이고, $\mathbf{d}_c$의 성분의 합은 두 부호 모두에서 $t + (1 - t) - 1 = 0$이다. 식에 나오는 변들 가운데 같은 것이 있어도 합은 그대로이다. $C = \emptyset$이면 열이 $0$이다.

**(4)** $t = u$의 대입은 환 준동형이므로([[laurent-polynomial-ring|로랑 다항식환]]의 5의 (i)) 열마다 식에 대입하면 된다. $u = -1$이면 $\mathbf{a}_c$는 그대로이고, $\mathbf{d}_c$는 $\varepsilon_c = 1$일 때도 $\varepsilon_c = -1$일 때도
$$
\begin{aligned}
&{-\mathbf{e}_{\nu^{-1}(c_u)}} - \mathbf{e}_{c_u} + 2\mathbf{e}_{c_o}
\end{aligned}
$$
가 된다. 이것은 색칠 행렬의 $|C| + j$번째 열의 $-1$배이다. $u = 1$이면 $\mathbf{d}_c$는 $\varepsilon_c = 1$일 때 $\mathbf{e}_{\nu^{-1}(c_u)} - \mathbf{e}_{c_u}$, $\varepsilon_c = -1$일 때 $\mathbf{e}_{c_u} - \mathbf{e}_{\nu^{-1}(c_u)}$가 된다. 마지막 문장은 (i)에 의해 두 행렬의 열이 서로의 열의 결합이므로 정역 위의 소행렬식 아이디얼의 3에서 나온다.

**(5)** 로랑 다항식환의 6의 (ii)에 의해 $\sigma$는 환 동형사상이고 $\sigma(t) = t^{-1}$이다. $C = \emptyset$이면 세 행렬이 모두 같은 크기의 영행렬이다. $C \ne \emptyset$이라 하고, $x = \nu^{-1}(c_o)$, $y = \nu^{-1}(c_u)$로 줄여 쓰자. $\mathsf{M}_D$의 열을 $\sigma$로 옮긴 것은 $\sigma(\mathbf{a}_c) = \mathbf{a}_c$와 $\sigma(\mathbf{d}_c)$이다. $-t(1 - t^{-1}) = 1 - t$이므로 $\mathbf{d}'_c = -t\,\sigma(\mathbf{d}_c)$로 두면 $\varepsilon_c = 1$일 때
$$
\mathbf{d}'_c = -\mathbf{e}_y + (1 - t)\mathbf{e}_{c_o} + t\,\mathbf{e}_{c_u},
$$
$\varepsilon_c = -1$일 때
$$
\mathbf{d}'_c = -\mathbf{e}_{c_u} + (1 - t)\mathbf{e}_{c_o} + t\,\mathbf{e}_y
$$
이다. $-t$는 가역원이므로 $\sigma(\mathsf{M}_D)$의 열과 $\mathbf{a}_c$, $\mathbf{d}'_c$($c \in C$)는 서로의 결합이다.

*거울상.* $D^-$는 부호만 바꾼 것이므로 같은 번호를 쓰면 $\mathsf{M}_{D^-}$의 열은 $\mathbf{a}_c$와 $\mathbf{d}'_c$이다.

*뒤집기.* $D^{\mathsf r}$의 다음 통과는 $\nu^{-1}$이다. $D^{\mathsf r}$의 변인 통과 $p$에 $D$의 변 $\nu^{-1}(p)$의 번호를 주고, 교차점 없는 원과 교차점의 번호는 그대로 둔다. $D^{\mathsf r}$에서 통과 $q$로 들어오는 변은 $\nu(q)$이고 그 번호는 $D$의 변 $q$의 것이다. $q$에서 나가는 변은 $q$이고 그 번호는 $D$의 변 $\nu^{-1}(q)$의 것이다. 그러므로 $\mathsf{M}_{D^{\mathsf r}}$의 열은 $D$의 정의에서 $\nu^{-1}(c_o)$와 $c_o$를, 그리고 $\nu^{-1}(c_u)$와 $c_u$를 맞바꾼 것이다. 첫째 열은 $\mathbf{e}_{c_o} - \mathbf{e}_x = -\mathbf{a}_c$이고, 둘째 열은 $\varepsilon_c = 1$이면
$$
\begin{aligned}
&t\,\mathbf{e}_{c_u} + (1 - t)\mathbf{e}_x - \mathbf{e}_y \\
&\quad = \mathbf{d}'_c + (1 - t)\mathbf{a}_c,
\end{aligned}
$$
$\varepsilon_c = -1$이면
$$
\begin{aligned}
&t\,\mathbf{e}_y + (1 - t)\mathbf{e}_x - \mathbf{e}_{c_u} \\
&\quad = \mathbf{d}'_c + (1 - t)\mathbf{a}_c
\end{aligned}
$$
이다. 따라서 이 열들과 $\mathbf{a}_c$, $\mathbf{d}'_c$도 서로의 결합이다. 결합의 결합은 결합이므로 두 경우 모두 진술을 얻는다.
:::

## 예시와 반례

:::example[호프 연환의 알렉산더 행렬]
호프 연환 (O1+ U2+)(O2+ U1+)의 변 $1_o$, $1_u$, $2_o$, $2_u$에 이 차례로 번호를 붙입시다. $\nu(1_o) = 2_u$, $\nu(2_u) = 1_o$, $\nu(2_o) = 1_u$, $\nu(1_u) = 2_o$이므로 $\mathbf{a}_1 = \mathbf{e}_{2_u} - \mathbf{e}_{1_o}$, $\mathbf{a}_2 = \mathbf{e}_{1_u} - \mathbf{e}_{2_o}$이고, 두 교차점이 모두 양이므로 $\mathbf{d}_1 = t\,\mathbf{e}_{2_o} + (1 - t)\mathbf{e}_{1_o} - \mathbf{e}_{1_u}$, $\mathbf{d}_2 = t\,\mathbf{e}_{1_o} + (1 - t)\mathbf{e}_{2_o} - \mathbf{e}_{2_u}$입니다.
$$
\mathsf{M}_D = \begin{pmatrix}
-1 & 0 & 1 - t & t \\
0 & 1 & -1 & 0 \\
0 & -1 & t & 1 - t \\
1 & 0 & 0 & -1
\end{pmatrix}
$$
열마다 합이 $0$입니다. 이 행렬에서는 행마다도 합이 $0$인데, 그것은 (3)이 말하는 일이 아닙니다.
:::

:::example[두 가상 다이어그램의 알렉산더 가군]
가상 호프 연환 (O1+)(U1+)에서는 $\nu(1_o) = 1_o$, $\nu(1_u) = 1_u$이므로 $\mathbf{a}_1 = 0$이고
$$
\mathbf{d}_1 = (1 - t)\bigl(\mathbf{e}_{1_o} - \mathbf{e}_{1_u}\bigr)
$$
입니다. 색칠로 말하면 두 색 $x$, $x + d$의 조건이 $(1 - t)d = 0$ 하나이고, (2)의 특히 이하에서 $q = 1 - t$인 경우입니다.

가상 세잎매듭 O1+ O2+ U1+ U2+에서는 $2_u$에서 나가 $1_o$, $2_o$를 지나 $1_u$로 들어갈 때까지의 색을 $x$, 그다음 $2_u$로 들어갈 때까지의 색을 $y$라 하면 두 교차점의 조건은 $y = tx + (1 - t)x$와 $x = ty + (1 - t)x$입니다. 첫째에서 $y = x$이고 둘째는 저절로 성립합니다. 모든 색칠이 상수 색칠이므로 $q = 1$인 경우이고, 알렉산더 가군은 $\bigcirc$의 것과 동형입니다.
:::

:::counterexample[행의 합이 0이 아닌 알렉산더 행렬]
가상 세잎매듭 O1+ O2+ U1+ U2+에서 변 $1_o$는 위 통과 $1_o$에서 나가 위 통과 $2_o$로 들어갑니다. 변 $1_o$의 행에는 $\mathbf{a}_1$에서 $-1$, $\mathbf{a}_2$에서 $1$, $\mathbf{d}_1$에서 $1 - t$, $\mathbf{d}_2$에서 $0$이 들어 있습니다. 합은 $1 - t$입니다. 열의 합은 언제나 $0$이지만 행의 합은 그렇지 않습니다. 열들 사이에 가역원을 계수로 하는 관계가 있는지는 따로 따져야 할 물음입니다.
:::

## 확인 질문

:::check[교차점이 하나인 다이어그램]
O1+ U1+의 알렉산더 행렬을 적고, 알렉산더 가군이 $\bigcirc$의 것과 동형임을 확인해 보세요.

**답.** $\nu(1_o) = 1_u$, $\nu(1_u) = 1_o$이므로 $\mathbf{a}_1 = \mathbf{e}_{1_u} - \mathbf{e}_{1_o}$이고 $\mathbf{d}_1 = t\,\mathbf{e}_{1_o} + (1 - t)\mathbf{e}_{1_o} - \mathbf{e}_{1_u} = \mathbf{e}_{1_o} - \mathbf{e}_{1_u}$입니다. 변의 차례를 $1_o$, $1_u$로 하면
$$
\mathsf{M}_D = \begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix}
$$
입니다. 조건은 두 변의 색이 같다는 것뿐이므로 모든 색칠이 상수 색칠이고, (2)에서 $N = \mathbb{Z}[t^{\pm 1}]$, $v$를 색 $1$의 상수 색칠로 두면 $\operatorname{AM}(D) \cong \mathbb{Z}[t^{\pm 1}]$입니다. $\bigcirc$에서는 $\mathsf{M}_{\bigcirc}$가 $1 \times 1$ 영행렬이므로 역시 $\mathbb{Z}[t^{\pm 1}]$입니다.
:::

:::check[t에 1을 대입한 행렬이 기억하는 것]
$\mathsf{M}_D(1)$의 여핵은 다이어그램의 무엇으로 정해지나요?

**답.** 성분의 수입니다. (4)의 (ii)에 의해 관계는 통과마다 "들어오는 변과 나가는 변의 색이 같다"는 것이므로, 아벨군 $A$에 값을 갖는 색칠은 성분마다 한 색을 고르는 일입니다. 성분의 수가 $\ell$이면 여핵은 $\mathbb{Z}^{\ell}$과 동형입니다. 부호와 위아래에 대한 정보는 모두 사라집니다.
:::
