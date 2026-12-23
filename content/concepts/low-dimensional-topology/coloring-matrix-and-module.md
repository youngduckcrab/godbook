---
title: 색칠 행렬과 색칠 가군
title_en: Coloring Matrix and Coloring Module
aliases: [색칠 행렬, 색칠 가군, 색칠의 보편 성질, coloring matrix, coloring module, universal coloring, group of colorings of a link]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "57K14"]
level: undergrad
summary: 다이어그램의 변마다 생성원을 두고 교차점마다 색칠의 조건을 관계로 주어 아벨군을 만든다. 아벨군으로 칠하는 모든 색칠은 이 군에서 나가는 준동형과 하나씩 짝지어진다. 동치인 다이어그램의 군은 동형이고, 유한생성 아벨군의 구조 정리로 그 꼴을 적을 수 있다.
requires: [number-of-functions, greatest-common-divisor, torsion-subsets-of-abelian-groups, mirror-reverse-crossing-change, fox-coloring, function, function-composition, injective-surjective-bijective, inverse-function, number-of-elements-is-unique, integers-modulo-n, group, group-homomorphism, group-isomorphism, module, module-homomorphism, modules-vector-spaces-and-abelian-groups, quotient-module, generated-submodule, direct-sum-of-modules, torsion-submodule, matrix-over-a-ring, cokernel-of-a-matrix, smith-normal-form, uniqueness-of-smith-normal-form, structure-theorem-invariant-factor-form, torsion-free-finitely-generated-module-is-free, uniqueness-of-invariant-factors-of-modules, link-diagram, link-diagram-examples, equivalence-of-link-diagrams, quandle, quandle-coloring, colorings-are-invariant, tricoloring-examples]
proof: full
sources:
  - ref: przytycki-3-coloring
    loc: "Definition 3.1, Lemma 3.2와 Theorem 3.3, p. 16; Corollary 3.12와 그 뒤 문단, p. 20; 3절 끝, p. 22"
    checked: original
    note: "출처는 다이어그램의 호가 자유롭게 생성하는 아벨군에 교차점마다 관계 하나를 준 군 H_D 를 정하고, 그것이 라이데마이스터 움직임에서 유지된다는 것과 H_D ⊗ ℤ_n 이 n-색칠의 군이라는 것을 Lemma 3.2 로 적는다. 이 항목의 CM(D)가 그 군이다. 출처는 호마다, 이 항목은 변마다 생성원을 두고, 변이 위로 지나는 곳에 관계를 하나 더 준다. 이 항목은 텐서곱 대신 CM(D)에서 나가는 준동형으로 색칠을 적는다. 출처의 Theorem 3.3 은 H_D 를 공간의 매듭에서 만든 다른 공간의 호몰로지와 잇는다. 이 사이트는 그 정리를 다루지 않는다. 그 정리는 H_D 가 어떤 군과 ℤ 의 직합이라고 하는데, ℤ 하나가 늘 나온다는 점이 (5)의 r ≥ 1 과 맞는다. 22쪽은 행이 호이고 열이 교차점이며 성분이 0, 2, −1 인 행렬을 두는데, 그 열은 이 항목의 색칠 행렬의 열 b_c 와 부호만 다른 꼴이다."
  - ref: przytycki-trieste-look
    loc: "Definition 2.1 (ii), p. 21; Lemma 2.3 (a), p. 22"
    checked: original
    note: "출처는 k-색칠 전체가 아벨군 Col_k(D)를 이룬다고 정하고 그것이 ℤ_k 몇 개의 직합의 부분군이라고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$가 [[link-diagram|연환 다이어그램]]이라 하고 $m = |E_D| = 2|C| + k$라 하자. $m \ge 1$이다. 아벨군은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 뜻에서 $\mathbb{Z}$-가군과 같은 것으로 보고, 군 준동형과 $\mathbb{Z}$-준동형을 구별하지 않는다. $\operatorname{Di}(A)$는 [[quandle|퀀들]], $\operatorname{QC}_Q(D)$는 [[quandle-coloring|퀀들 색칠]], $\operatorname{Fox}_n(D)$는 [[fox-coloring|폭스 n-색칠]]의 것이고, 행렬의 여핵과 제시는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것이다.

**색칠 행렬.** 변에 $1, \dots, m$의 번호를, 교차점에 $1, \dots, |C|$의 번호를 하나씩 붙인다. 변 $p$의 번호가 $j$일 때 $\mathbb{Z}^m$의 원소 $e_j$를 $\mathbf{e}_p$로 쓴다. 교차점 $c$마다 $\mathbb{Z}^m$의 원소 둘을 정한다.
$$
\begin{aligned}
\mathbf{a}_c &= \mathbf{e}_{\nu^{-1}(c_o)} - \mathbf{e}_{c_o} \\
\mathbf{b}_c &= \mathbf{e}_{\nu^{-1}(c_u)} + \mathbf{e}_{c_u} - 2\mathbf{e}_{c_o}
\end{aligned}
$$
$C \ne \emptyset$이면, 번호가 $j$인 교차점 $c$에 대하여 $j$번째 열이 $\mathbf{a}_c$이고 $|C| + j$번째 열이 $\mathbf{b}_c$인 행렬 $A_D \in M_{m \times 2|C|}(\mathbb{Z})$를 $D$의 **색칠 행렬**이라 한다. $C = \emptyset$이면 $A_D$는 $m \times 1$ 영행렬로 정한다. 행은 변이고 열은 색칠의 조건이다.

**색칠 가군.** 아벨군 $\operatorname{CM}(D) = \operatorname{Coker} A_D = \mathbb{Z}^m / K$를 $D$의 **색칠 가군**(coloring module)이라 한다. 여기서 $K$는 $A_D$의 열들이 생성하는 부분군이다. 변 $p$에 $\mathbf{e}_p + K$를 정하는 함수를 $u_D : E_D \to \operatorname{CM}(D)$로 쓴다.

다음이 성립한다. $A$는 덧셈 표기로 쓰는 [[group|아벨군]]이다.

1. (보편 성질) $u_D$는 $D$의 $\operatorname{Di}(\operatorname{CM}(D))$-색칠이다. 준동형 $g : \operatorname{CM}(D) \to A$에 $g \circ u_D$를 대응시키는 함수는 $\operatorname{CM}(D)$에서 $A$로의 준동형 전체의 집합에서 $\operatorname{QC}_{\operatorname{Di}(A)}(D)$로의 [[injective-surjective-bijective|전단사]]이다. 특히 $D$의 $n$-색칠은 $\operatorname{CM}(D)$에서 $\mathbb{Z}_n$으로의 준동형과 하나씩 대응한다.
2. (판정) $N$이 덧셈 표기로 쓰는 아벨군이고 $v \in \operatorname{QC}_{\operatorname{Di}(N)}(D)$라 하자. 모든 아벨군 $A$와 모든 $\lambda \in \operatorname{QC}_{\operatorname{Di}(A)}(D)$에 대하여 $g \circ v = \lambda$인 준동형 $g : N \to A$가 꼭 하나씩 있으면, $\psi \circ u_D = v$인 준동형 $\psi : \operatorname{CM}(D) \to N$은 하나뿐이고 [[group-isomorphism|동형사상]]이다. 따라서 $\operatorname{CM}(D)$는 번호를 붙이는 방법을 바꾸어도 동형이다.
   특히 자연수 $q$와 함수 $\mu : E_D \to \mathbb{Z}$에 대하여 다음이 모든 아벨군 $A$에서 성립하면 $\operatorname{CM}(D) \cong \mathbb{Z}/q\mathbb{Z} \oplus \mathbb{Z}$이다. $qd = 0$인 쌍 $(x, d) \in A \times A$에, 변 $p$의 색이 $x + \mu(p)d$인 함수를 대응시키는 것이 그런 쌍 전체의 집합에서 $\operatorname{QC}_{\operatorname{Di}(A)}(D)$로의 전단사이다.
3. (불변) $D \sim E$이면 $\operatorname{CM}(D) \cong \operatorname{CM}(E)$이다.
4. (모든 변을 1로) 모든 변 $p$에서 $s_D(u_D(p)) = 1$인 준동형 $s_D : \operatorname{CM}(D) \to \mathbb{Z}$가 꼭 하나 있고, $s_D$는 전사이다.
5. (꼴) $0$ 이상인 정수 $s$, 정수 $r$와 $2$ 이상인 정수 $d_1, \dots, d_s$로서 $1 \le i < s$이면 $d_i \mid d_{i+1}$이고
   $$
   \operatorname{CM}(D) \cong \mathcal{Z}(d_1, \dots, d_s; r)
   $$
   인 것이 꼭 하나 있다. 오른쪽은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리]]의 것, 곧 $\mathbb{Z}/d_1\mathbb{Z}, \dots, \mathbb{Z}/d_s\mathbb{Z}$와 $r$개의 $\mathbb{Z}$의 직합이다. $r \ge 1$이고 $s + r \le m$이다. $D \sim E$이면 두 다이어그램에서 $s$, $r$, $d_1, \dots, d_s$가 모두 같다.
6. (행렬에서 읽기) $B \in M_{p \times q}(\mathbb{Z})$가 $\operatorname{CM}(D)$의 제시이고, 양의 정수 $d'_1, \dots, d'_{\rho}$가 $B$의 [[smith-normal-form|스미스 표준형]]의 영이 아닌 대각성분이라 하자. 그러면 $r = p - \rho$이고, $d_1, \dots, d_s$는 $d'_1, \dots, d'_{\rho}$에서 $1$을 모두 뺀 것이다.
7. (예) 오른손 세잎매듭, 8자 매듭, 호프 연환, 가상 세잎매듭, 가상 호프 연환의 다이어그램에서 $\operatorname{CM}(D)$는 차례로 $\mathcal{Z}(3; 1)$, $\mathcal{Z}(5; 1)$, $\mathcal{Z}(2; 1)$, $\mathbb{Z}$, $\mathcal{Z}(2; 1)$과 동형이다. $C = \emptyset$이면 $\operatorname{CM}(D) \cong \mathbb{Z}^k$이다.
8. (색칠의 수) $n$이 자연수이고 $d_1, \dots, d_s$, $r$가 (5)의 수이면
   $$
   \begin{aligned}
   &|\operatorname{Fox}_n(D)| \\
   &\quad = n^r \gcd(n, d_1) \cdots \gcd(n, d_s)
   \end{aligned}
   $$
   이다. $s = 0$이면 오른쪽은 $n^r$이다.
9. (거울상과 뒤집기) $\operatorname{CM}(D^-) \cong \operatorname{CM}(D)$이고 $\operatorname{CM}(D^{\mathsf r}) \cong \operatorname{CM}(D)$이다. $D^-$와 $D^{\mathsf r}$은 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]]의 것이다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram and $m = |E_D| = 2|C| + k$, so $m \ge 1$. We identify abelian groups with $\mathbb{Z}$-modules as in the entry on modules, vector spaces and abelian groups, and do not distinguish group homomorphisms from $\mathbb{Z}$-homomorphisms. $\operatorname{Di}(A)$ is as in the entry on quandles, $\operatorname{QC}_Q(D)$ as in the entry on quandle colorings, $\operatorname{Fox}_n(D)$ as in the entry on Fox $n$-colorings, and cokernels and presentations of matrices as in their entry.

**Coloring matrix.** Number the edges $1, \dots, m$ and the crossings $1, \dots, |C|$. If the edge $p$ has number $j$, write $\mathbf{e}_p$ for the element $e_j$ of $\mathbb{Z}^m$. For each crossing $c$ define two elements of $\mathbb{Z}^m$.
$$
\begin{aligned}
\mathbf{a}_c &= \mathbf{e}_{\nu^{-1}(c_o)} - \mathbf{e}_{c_o} \\
\mathbf{b}_c &= \mathbf{e}_{\nu^{-1}(c_u)} + \mathbf{e}_{c_u} - 2\mathbf{e}_{c_o}
\end{aligned}
$$
If $C \ne \emptyset$, the matrix $A_D \in M_{m \times 2|C|}(\mathbb{Z})$ whose $j$th column is $\mathbf{a}_c$ and whose $(|C| + j)$th column is $\mathbf{b}_c$, for the crossing $c$ with number $j$, is called the **coloring matrix** of $D$. If $C = \emptyset$, we let $A_D$ be the $m \times 1$ zero matrix. The rows are the edges and the columns are the conditions for colorings.

**Coloring module.** The abelian group $\operatorname{CM}(D) = \operatorname{Coker} A_D = \mathbb{Z}^m / K$ is called the **coloring module** of $D$. Here $K$ is the subgroup generated by the columns of $A_D$. We write $u_D : E_D \to \operatorname{CM}(D)$ for the function assigning $\mathbf{e}_p + K$ to the edge $p$.

The following hold. $A$ is an abelian group written additively.

1. (Universal property) $u_D$ is a $\operatorname{Di}(\operatorname{CM}(D))$-coloring of $D$. Assigning $g \circ u_D$ to a homomorphism $g : \operatorname{CM}(D) \to A$ is a bijection from the set of all homomorphisms from $\operatorname{CM}(D)$ to $A$ to $\operatorname{QC}_{\operatorname{Di}(A)}(D)$. In particular the $n$-colorings of $D$ correspond one to one to the homomorphisms from $\operatorname{CM}(D)$ to $\mathbb{Z}_n$.
2. (Test) Let $N$ be an abelian group written additively and $v \in \operatorname{QC}_{\operatorname{Di}(N)}(D)$. If for every abelian group $A$ and every $\lambda \in \operatorname{QC}_{\operatorname{Di}(A)}(D)$ there is exactly one homomorphism $g : N \to A$ with $g \circ v = \lambda$, then there is only one homomorphism $\psi : \operatorname{CM}(D) \to N$ with $\psi \circ u_D = v$, and it is an isomorphism. Hence changing the numbering changes $\operatorname{CM}(D)$ only up to isomorphism.
   In particular, let $q$ be a natural number and $\mu : E_D \to \mathbb{Z}$ a function, and suppose that the following holds for every abelian group $A$; then $\operatorname{CM}(D) \cong \mathbb{Z}/q\mathbb{Z} \oplus \mathbb{Z}$. Assigning to a pair $(x, d) \in A \times A$ with $qd = 0$ the function in which the edge $p$ has color $x + \mu(p)d$ is a bijection from the set of all such pairs to $\operatorname{QC}_{\operatorname{Di}(A)}(D)$.
3. (Invariance) If $D \sim E$, then $\operatorname{CM}(D) \cong \operatorname{CM}(E)$.
4. (Every edge to 1) There is exactly one homomorphism $s_D : \operatorname{CM}(D) \to \mathbb{Z}$ with $s_D(u_D(p)) = 1$ for every edge $p$, and $s_D$ is surjective.
5. (Form) There is exactly one choice of an integer $s \ge 0$, an integer $r$ and integers $d_1, \dots, d_s$ that are at least $2$, with $d_i \mid d_{i+1}$ for $1 \le i < s$, such that
   $$
   \operatorname{CM}(D) \cong \mathcal{Z}(d_1, \dots, d_s; r).
   $$
   The right-hand side is that of the structure theorem for finitely generated modules, that is, the direct sum of $\mathbb{Z}/d_1\mathbb{Z}, \dots, \mathbb{Z}/d_s\mathbb{Z}$ and $r$ copies of $\mathbb{Z}$. We have $r \ge 1$ and $s + r \le m$. If $D \sim E$, then $s$, $r$ and $d_1, \dots, d_s$ are all the same for the two diagrams.
6. (Reading from a matrix) Let $B \in M_{p \times q}(\mathbb{Z})$ be a presentation of $\operatorname{CM}(D)$ and let the positive integers $d'_1, \dots, d'_{\rho}$ be the nonzero diagonal entries of a Smith normal form of $B$. Then $r = p - \rho$, and $d_1, \dots, d_s$ is obtained from $d'_1, \dots, d'_{\rho}$ by removing all entries equal to $1$.
7. (Examples) For the diagrams of the right-handed trefoil, the figure-eight knot, the Hopf link, the virtual trefoil and the virtual Hopf link, $\operatorname{CM}(D)$ is isomorphic to $\mathcal{Z}(3; 1)$, $\mathcal{Z}(5; 1)$, $\mathcal{Z}(2; 1)$, $\mathbb{Z}$ and $\mathcal{Z}(2; 1)$, respectively. If $C = \emptyset$, then $\operatorname{CM}(D) \cong \mathbb{Z}^k$.
8. (Number of colorings) If $n$ is a natural number and $d_1, \dots, d_s$, $r$ are the numbers in (5), then
   $$
   \begin{aligned}
   &|\operatorname{Fox}_n(D)| \\
   &\quad = n^r \gcd(n, d_1) \cdots \gcd(n, d_s).
   \end{aligned}
   $$
   If $s = 0$, the right-hand side is $n^r$.
9. (Mirror image and reverse) $\operatorname{CM}(D^-) \cong \operatorname{CM}(D)$ and $\operatorname{CM}(D^{\mathsf r}) \cong \operatorname{CM}(D)$. Here $D^-$ and $D^{\mathsf r}$ are as in the entry on mirror images, reverses and crossing changes.
:::

## 직관

$3$-색칠, $5$-색칠, $30$-색칠을 $n$마다 따로 세는 것은 같은 연립방정식을 여러 번 푸는 일입니다. 바뀌는 것은 색이 사는 곳뿐이고 방정식은 그대로입니다. 그러니 방정식 자체를 하나의 대상으로 만들어 두면 좋겠습니다.

변마다 이름만 있는 색을 하나씩 줍시다. 이름들 사이에는 색칠의 조건에서 나오는 등식만 있고 그 밖의 등식은 없다고 합시다. 이렇게 만든 아벨군이 $\operatorname{CM}(D)$이고, 변 $p$에 준 이름이 $u_D(p)$입니다. 어떤 아벨군 $A$의 원소로 $D$를 칠한다는 것은 이름마다 $A$의 원소를 등식이 깨지지 않게 정해 주는 것이고, 그것이 바로 $\operatorname{CM}(D)$에서 $A$로의 준동형입니다. 가장 자유로운 색칠 하나가 있고, 다른 색칠은 모두 그것을 옮긴 것이라는 말입니다.

이 군은 유한생성 아벨군이므로 구조 정리에 의해 $\mathbb{Z}$ 몇 개와 $\mathbb{Z}/d_i\mathbb{Z}$ 몇 개의 직합입니다. $\mathbb{Z}$가 적어도 하나 있는 것은 모든 변을 한 색으로 칠할 수 있기 때문입니다. 그래서 $n$마다의 $n$-색칠의 수가 모두 수의 열 $d_1, \dots, d_s$와 $r$로 정해집니다. 그 식이 (8)입니다.

## 증명

:::idea
(1)은 여핵의 보편 성질이다. (2)와 (3)은 보편 성질을 가진 두 대상이 동형이라는 논법이다. 불변성은 색칠의 맞대응이 준동형과 맞는다는 것만 쓴다.
:::

:::hint
(3)에서는 맞대응 $\Phi$로 $u_D$를 $E$로 옮긴 색칠과, $\Phi$의 역으로 $u_E$를 $D$로 옮긴 색칠을 생각하세요. 각각에서 준동형이 하나씩 나옵니다.
:::

:::hint
(5)의 $r \ge 1$은 (4)의 $s_D$에서 나옵니다. 꼬임 가군에서 $\mathbb{Z}$로 가는 준동형은 영 준동형뿐입니다.
:::

:::proof
**(1)** 여핵에서 $K$의 원소는 영원이 되므로, 모든 $c \in C$에서
$$
\begin{aligned}
&u_D(\nu^{-1}(c_o)) - u_D(c_o) = 0, \\
&u_D(\nu^{-1}(c_u)) + u_D(c_u) \\
&\quad - 2u_D(c_o) = 0
\end{aligned}
$$
이다. 퀀들 색칠의 4에 의해 이것이 $\operatorname{Di}(\operatorname{CM}(D))$-색칠의 조건이다. 준동형 $g$는 퀀들의 7의 (iii)에 의해 $\operatorname{Di}(\operatorname{CM}(D))$에서 $\operatorname{Di}(A)$로의 퀀들 준동형이므로 $g \circ u_D$는 색칠이다.

거꾸로 $\lambda \in \operatorname{QC}_{\operatorname{Di}(A)}(D)$라 하고, 번호가 $j$인 변의 색을 $y_j$라 하자. 색칠의 조건은 $A_D$의 모든 열 $(a_{1,l}, \dots, a_{m,l})$에서 $\sum_{j=1}^{m} a_{j,l} y_j = 0$이라는 것과 같다($C = \emptyset$이면 열이 $0$이므로 늘 성립한다). [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 2에 의해 모든 $j$에서 $g(e_j + K) = y_j$인 준동형 $g$가 꼭 하나 있다. 이것은 $g \circ u_D = \lambda$라는 말이다.

$A = \mathbb{Z}_n$이면 $\operatorname{QC}_{\operatorname{Di}(\mathbb{Z}_n)}(D)$는 $n$-색칠 전체이다.

**(2)** (1)에 의해 $\psi \circ u_D = v$인 준동형 $\psi$가 꼭 하나 있고, $v$의 가정에서 $A = \operatorname{CM}(D)$, $\lambda = u_D$로 두면 $g \circ v = u_D$인 준동형 $g : N \to \operatorname{CM}(D)$가 있다. $g \circ \psi \circ u_D = u_D$이고 항등함수도 같은 등식을 만족하므로, (1)의 유일성에 의해 $g \circ \psi$는 항등함수이다. $\psi \circ g \circ v = v$이므로 $v$의 가정의 유일성에 의해 $\psi \circ g$도 항등함수이다. 따라서 $\psi$는 동형사상이다. 번호를 다르게 붙여 만든 군과 그 $u$는 (1)에 의해 이 가정을 만족한다.

*특히 이하.* $\lambda_{x,d}$를 변 $p$의 색이 $x + \mu(p)d$인 함수라 하자. $N = \mathbb{Z}/q\mathbb{Z} \oplus \mathbb{Z}$, $x_0 = (q\mathbb{Z}, 1)$, $d_0 = (1 + q\mathbb{Z}, 0)$으로 두면 $qd_0 = 0$이므로 $v = \lambda_{x_0, d_0}$은 $\operatorname{Di}(N)$-색칠이다. $\lambda$가 $\operatorname{Di}(A)$-색칠이면 $\lambda = \lambda_{x,d}$이고 $qd = 0$인 쌍 $(x, d)$가 꼭 하나 있다. $g : N \to A$가 준동형이면 $qg(d_0) = 0$이고 $g \circ v = \lambda_{g(x_0), g(d_0)}$이므로, $g \circ v = \lambda$인 것은 정확히 $g(x_0) = x$이고 $g(d_0) = d$일 때이다. $x_0$과 $d_0$은 $N$을 생성하므로 그런 $g$는 많아야 하나이다. $g(a + q\mathbb{Z}, b) = ad + bx$로 정한 $g$는, $qd = 0$이므로 $a$를 고르는 방법에 상관없고, 이 조건을 만족하는 준동형이다. 따라서 $\operatorname{CM}(D) \cong N$이다.

**(3)** [[colorings-are-invariant|색칠의 수는 불변량이다]]의 1에 의해 $D$에서 $E$로의 색칠의 맞대응 $\Phi$가 있다. $M = \operatorname{CM}(D)$, $N = \operatorname{CM}(E)$로 줄여 쓰고, $\Phi_{\operatorname{Di}(M)}$, $\Phi_{\operatorname{Di}(N)}$을 $\Phi_M$, $\Phi_N$으로 쓰자. $E$에 (1)을 쓰면 $\alpha \circ u_E = \Phi_M(u_D)$인 준동형 $\alpha : N \to M$이 있고, $D$에 (1)을 쓰면 $\beta \circ u_D = \Phi_N^{-1}(u_E)$인 준동형 $\beta : M \to N$이 있다. 준동형은 이면체 퀀들의 준동형이므로 맞대응의 등식을 쓸 수 있다.
$$
\begin{aligned}
&\Phi_M(\alpha \circ \beta \circ u_D) \\
&\quad = \alpha \circ \Phi_N(\beta \circ u_D) \\
&\quad = \alpha \circ u_E = \Phi_M(u_D)
\end{aligned}
$$
$\Phi_M$은 단사이므로 $\alpha \circ \beta \circ u_D = u_D$이고, (1)의 유일성에 의해 $\alpha \circ \beta$는 항등함수이다. 또
$$
\begin{aligned}
&\beta \circ \alpha \circ u_E = \beta \circ \Phi_M(u_D) \\
&\quad = \Phi_N(\beta \circ u_D) = u_E
\end{aligned}
$$
이므로 $\beta \circ \alpha$도 항등함수이다. 따라서 $\alpha$는 동형사상이다.

**(4)** 모든 변의 색이 $1$인 함수는 $\operatorname{Di}(\mathbb{Z})$-색칠이므로 (1)에서 $s_D$를 얻는다. 변이 적어도 하나 있으므로 $1$이 상에 들고, $s_D$는 전사이다.

**(5)** $\operatorname{CM}(D)$는 $m$개의 원소로 생성되므로, 구조 정리의 2, 3, 7에 의해 $s + r \le m$인 그런 수들이 있다. [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 3에 의해 $s$, $r$가 정해지고 $d_i$는 연관원을 빼고 정해지며, $2$ 이상인 두 정수가 연관원이면 같으므로 $d_i$도 정해진다. $r = 0$이라 하면 구조 정리의 4의 (iv)에 의해 $\operatorname{CM}(D)$는 꼬임 가군이다. 그러면 모든 $z \in \operatorname{CM}(D)$에서 $az = 0$인 정수 $a \ne 0$이 있어 $a s_D(z) = 0$이고 $s_D(z) = 0$이므로, (4)와 어긋난다. 따라서 $r \ge 1$이다. $D \sim E$이면 (3)에 의해 두 군이 동형이므로 유일성에 의해 수가 모두 같다.

**(6)** [[smith-normal-form|스미스 표준형의 존재]]의 5에 의해 그런 $d'_1, \dots, d'_{\rho}$가 있다. $\mathbb{Z}$에서 양의 가역원은 $1$뿐이고 $d'_i \mid d'_{i+1}$이므로 $1$은 모두 앞쪽에 있다. 구조 정리의 1에 의해, $1$을 뺀 열과 $p - \rho$로 만든 $\mathcal{Z}$가 $\operatorname{CM}(D)$와 동형이고, (5)의 유일성에 의해 이것이 $d_1, \dots, d_s$와 $r$이다.

**(7)** 다섯 다이어그램에서 [[tricoloring-examples|세잎매듭은 자명하지 않다]]의 $\lambda_{x,d}$의 값은 모두 $x$에 $d$의 정수배를 더한 것이다. 그 항목의 1에 의해 (2)의 특히 이하를 그 표의 $q$로 쓸 수 있고, $\operatorname{CM}(D) \cong \mathbb{Z}/q\mathbb{Z} \oplus \mathbb{Z}$이다. $q \ge 2$이면 이것은 $\mathcal{Z}(q; 1)$이고, $q = 1$이면 $\mathbb{Z}/\mathbb{Z}$가 영가군이므로 $\mathbb{Z}$와 동형이다.

$C = \emptyset$이면 $m = k$이고 행렬의 여핵과 제시의 5의 (i)에 의해 $\operatorname{Coker} A_D \cong \mathbb{Z}^k$이다.

**(8)** (1)에 의해 $|\operatorname{Fox}_n(D)|$는 $\operatorname{CM}(D)$에서 $\mathbb{Z}_n$으로의 준동형의 개수이고, (5)에 의해 $N = \mathcal{Z}(d_1, \dots, d_s; r)$에서 $\mathbb{Z}_n$으로의 준동형의 개수와 같다. $1 \le i \le s$에서 $i$번째 성분이 $1 + d_i\mathbb{Z}$이고 다른 성분이 $0$인 원소를 $z_i$, $1 \le j \le r$에서 $s + j$번째 성분이 $1$이고 다른 성분이 $0$인 원소를 $z_{s+j}$라 하자. 이들은 $N$을 생성하므로 준동형 $g$는 값 $w_i = g(z_i)$($1 \le i \le s + r$)로 정해지고, $i \le s$이면 $d_i w_i = g(d_i z_i) = [0]$이다. 거꾸로 $i \le s$에서 $d_i w_i = [0]$인 $w_1, \dots, w_{s+r} \in \mathbb{Z}_n$이 주어지면, $i$번째 성분이 $i \le s$일 때 $a_i + d_i\mathbb{Z}$, $i > s$일 때 $a_i$인 원소를 $a_1 w_1 + \cdots + a_{s+r} w_{s+r}$로 보내는 함수가 잘 정해지는 준동형이고 $z_i$를 $w_i$로 보낸다. $d_i w = [0]$인 $w \in \mathbb{Z}_n$은 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 6에 의해 $\gcd(n, d_i)$개이다. [[number-of-functions|함수의 개수]]의 4에 의해 $(w_1, \dots, w_{s+r})$의 개수는 이 수들과 $r$개의 $n$의 곱이다.

**(9)** 퀀들 색칠의 4에 의해 $\operatorname{Di}(A)$-색칠의 조건에는 부호가 나오지 않으므로 $D^-$와 $D$는 $\operatorname{Di}(A)$-색칠이 같고, 관계 $\mathbf{a}_c$, $\mathbf{b}_c$도 같다. 뒤집은 다이어그램에서는 (2)를 쓴다. $\operatorname{Di}(A)$의 역연산은 자신의 연산이므로, 퀀들 색칠의 8에 의해 $\lambda$에 통과 $p$에서 값이 $\lambda(\nu^{-1}(p))$이고 교차점 없는 원에서 값이 그대로인 함수 $\theta_A(\lambda)$를 대응시키면 $\operatorname{QC}_{\operatorname{Di}(A)}(D)$에서 $\operatorname{QC}_{\operatorname{Di}(A)}(D^{\mathsf r})$로의 전단사이다. 준동형 $g : A \to A'$에서 $\theta_{A'}(g \circ \lambda) = g \circ \theta_A(\lambda)$이므로, $N = \operatorname{CM}(D)$와 $v = \theta_N(u_D)$는 다이어그램 $D^{\mathsf r}$에 대한 (2)의 가정을 만족한다. 따라서 $\operatorname{CM}(D^{\mathsf r}) \cong \operatorname{CM}(D)$이다.
:::

## 예시와 반례

:::example[가상 호프 연환의 색칠 행렬]
코드 (O1+)(U1+)의 변 $1_o$, $1_u$에 번호 $1$, $2$를 붙입시다. $1_o$로 들어오는 변은 $1_o$이므로 $\mathbf{a}_1 = \mathbf{e}_{1_o} - \mathbf{e}_{1_o} = 0$입니다. $1_u$로 들어오는 변은 $1_u$이므로 $\mathbf{b}_1 = 2\mathbf{e}_{1_u} - 2\mathbf{e}_{1_o}$입니다.
$$
A_D = \begin{pmatrix} 0 & -2 \\ 0 & 2 \end{pmatrix}
$$
첫째 행을 둘째 행에 더하고 첫째 행에 $-1$을 곱하고 두 열을 맞바꾸면 $\operatorname{diag}(2, 0)$입니다. $p = 2$이고 영이 아닌 대각성분은 $2$ 하나이므로 (6)에 의해 $r = 1$, $d_1 = 2$이고 $\operatorname{CM}(D) \cong \mathcal{Z}(2; 1)$입니다.
:::

:::example[세잎매듭을 토막으로 줄여 적기]
오른손 세잎매듭의 색칠 행렬은 $6 \times 6$입니다. 위 통과 앞뒤의 두 변은 $\operatorname{CM}(D)$에서 같은 원소가 되므로 생성원을 셋으로 줄일 수 있습니다. 토막의 색을 $x$, $y$, $z$라 할 때의 조건 $y + z = 2x$, $x + y = 2z$, $z + x = 2y$를 열로 적은 행렬은
$$
B = \begin{pmatrix} -2 & 1 & 1 \\ 1 & 1 & -2 \\ 1 & -2 & 1 \end{pmatrix}
$$
입니다. $\operatorname{Coker} B$와 변마다 그 토막의 생성원을 정하는 색칠은 (2)의 가정을 만족합니다. 색칠은 토막의 색 셋으로 정해지고, 그 셋이 만족할 조건이 정확히 $B$의 열이기 때문입니다. 따라서 $B$는 $\operatorname{CM}(D)$의 제시입니다. 그 스미스 표준형은 $\operatorname{diag}(1, 3, 0)$이고, (6)에 의해 $r = 1$, $d_1 = 3$입니다.
:::

:::counterexample[동치인 두 다이어그램의 색칠 행렬]
(3)은 $\operatorname{CM}(D)$의 동형에 관한 말이고 행렬 $A_D$에 관한 말이 아닙니다. O1+ U1+과 $\bigcirc$는 동치이지만 색칠 행렬의 크기는 $2 \times 2$와 $1 \times 1$입니다. 두 여핵은 모두 $\mathbb{Z}$와 동형입니다.
:::

:::counterexample[세잎매듭과 8자 매듭의 색칠 가군은 동형이 아니다]
오른손 세잎매듭과 8자 매듭은 $2$-색칠도 $4$-색칠도 개수가 같습니다. 그러나 $\mathcal{Z}(3; 1)$과 $\mathcal{Z}(5; 1)$은 (5)의 유일성에 의해 동형이 아닙니다. 가군은 모든 $n$의 색칠을 한꺼번에 기억합니다.
:::

## 확인 질문

:::check[정수로 칠하기]
$D$가 매듭 다이어그램이고 $\operatorname{CM}(D) \cong \mathcal{Z}(3; 1)$입니다. $D$의 $\operatorname{Di}(\mathbb{Z})$-색칠은 어떤 것이 있나요?

**답.** 상수 색칠뿐입니다. (1)에 의해 $\operatorname{Di}(\mathbb{Z})$-색칠은 $\operatorname{CM}(D)$에서 $\mathbb{Z}$로의 준동형이고, $\mathbb{Z}/3\mathbb{Z}$의 원소 $z$는 $3z = 0$이므로 $0$으로 갑니다. 그러므로 이런 준동형은 남은 $\mathbb{Z}$의 생성원의 값 하나로 정해집니다. (4)의 $s_D$도 이 가운데 하나이고 전사이므로 그 생성원에서 값이 $1$이나 $-1$입니다. 따라서 모든 준동형이 $s_D$의 정수배이고, $s_D$의 정수배는 모든 변에서 같은 값을 갖습니다.
:::

:::check[원을 하나 더 놓으면]
$D$에 교차점 없는 원을 하나 더한 다이어그램 $D' = (C, \varepsilon, \nu, k + 1)$의 색칠 가군은 어떻게 되나요?

**답.** $\operatorname{CM}(D') \cong \operatorname{CM}(D) \oplus \mathbb{Z}$입니다. 새 변에는 아무 조건도 없으므로 $D'$의 $\operatorname{Di}(A)$-색칠은 $D$의 색칠과 $A$의 원소 하나의 쌍이고, 이것은 $\operatorname{CM}(D) \oplus \mathbb{Z}$에서 $A$로의 준동형과 하나씩 대응합니다. (2)를 쓰면 됩니다.
:::

:::check[행과 열]
색칠 행렬 $A_D$의 모든 열에서 성분의 합은 얼마인가요? 그것이 (4)와 어떤 관계가 있나요?

**답.** $\mathbf{a}_c$에서는 $1 - 1 = 0$, $\mathbf{b}_c$에서는 $1 + 1 - 2 = 0$입니다. 모든 $e_j$를 $1$로 보내는 준동형 $\mathbb{Z}^m \to \mathbb{Z}$가 $K$의 원소를 모두 $0$으로 보낸다는 뜻이고, 그래서 이 준동형이 $\operatorname{CM}(D)$에서 $\mathbb{Z}$로의 준동형 $s_D$를 줍니다.
:::
