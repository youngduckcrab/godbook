---
title: 알렉산더 다항식의 성질
title_en: Properties of the Alexander Polynomial
aliases: [알렉산더 다항식과 행렬식, 알렉산더 다항식의 곱셈성, 연결합의 알렉산더 다항식, 평면 다이어그램의 연결합, Alexander polynomial of a connected sum, determinant from the Alexander polynomial]
kind: theorem
field: low-dimensional-topology
msc: ["57K14", "57K10"]
level: undergrad
summary: 알렉산더 다항식에 1을 대입하면 매듭인지 알 수 있고 -1을 대입한 값의 절댓값은 다이어그램의 행렬식이다. 평면 다이어그램의 연결합은 평면이고, 연결합의 알렉산더 다항식은 두 알렉산더 다항식의 곱이다. 평면이 아닌 다이어그램에서는 알렉산더 아이디얼의 이런 곱셈성이 깨진다.
requires: [link-diagram, link-diagram-examples, equivalence-of-link-diagrams, mirror-reverse-crossing-change, components-and-moves, disjoint-union-of-diagrams, connected-sum-of-diagrams, faces-of-a-diagram, planar-diagram, face-numbering, unoriented-diagram-and-smoothing, transposition-changes-orbit-count, cycle-permutation, quandle-coloring, coloring-matrix-and-module, determinant-of-a-link-diagram, alexander-matrix, alexander-ideal-is-invariant, alexander-polynomial, laurent-polynomial-ring, ideal, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, minors-of-a-matrix, minor-ideals-over-a-domain, finite-sums-in-a-ring, mathematical-induction, components-of-a-graph, even-and-odd, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: boden-virtual-knot-groups
    loc: "7절, Lemma 7.5 와 Definition 7.6, p. 27; Lemma 7.12, Definition 7.13, p. 30"
    checked: original
    note: "출처는 사이페르트 행렬로 정의한 다항식에서 매듭이면 Δ(1) = 1, 성분이 둘 이상이면 Δ(1) = 0 임을 다른 책을 인용해 적는다. 이 항목은 최고차계수가 양수인 대표를 골랐으므로 (1)에서 1 과 −1 을 함께 적었고, 알렉산더 행렬에 t = 1 을 대입해 증명한다. 출처는 매듭에서 Δ(−1)이 홀수라는 것을 스켕 관계로 보이고 연환의 행렬식을 |Δ(−1)| 로 정의한다. 이 항목은 행렬식을 색칠 가군으로 먼저 정의해 두었으므로 (2)가 정리가 된다."
  - ref: boden-virtual-knot-groups
    loc: "7절, Theorem 7.10 과 그 앞의 문단, pp. 28–29"
    checked: original
    note: "출처는 번호가 있는 다이어그램 둘의 연결합에 번호가 있고 알렉산더 다항식이 곱이 된다는 것을 사이페르트 행렬이 블록 대각이 된다는 것으로 증명한다. 증명 끝에서 블록 대각행렬의 행렬식을 두 블록의 행렬식의 곱으로 바꾸는 단계는 (7)의 증명에도 있다. 이 항목은 사이페르트 곡면 대신 알렉산더 행렬의 열을 고쳐 블록 대각행렬을 만들고, 평면 다이어그램에서 증명한다. 출처는 정의한 다항식끼리의 등식으로, 이 항목은 고른 대표끼리의 등식으로 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다이어그램 $D = (C, \varepsilon, \nu, k)$와 매듭 다이어그램, 성분의 수는 [[link-diagram|연환 다이어그램]], 평면은 [[planar-diagram|평면 다이어그램]], $D^-$와 $D^{\mathsf r}$은 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]], $D \sqcup D'$은 [[disjoint-union-of-diagrams|다이어그램의 서로소인 합]], $D \#_{p,q} D'$은 [[connected-sum-of-diagrams|다이어그램의 연결합]], $\operatorname{dt}(D)$는 [[determinant-of-a-link-diagram|다이어그램의 행렬식]]의 것이다. 알렉산더 행렬 $\mathsf{M}_D$는 [[alexander-matrix|알렉산더 행렬과 알렉산더 가군]], 모든 다이어그램에 정한 알렉산더 아이디얼 $\mathfrak{f}_1(D) \subseteq \mathbb{Z}[t^{\pm 1}]$은 [[alexander-ideal-is-invariant|알렉산더 아이디얼은 불변량이다]], 평면 다이어그램에만 정한 알렉산더 다항식 $\mathsf{Al}_D$는 [[alexander-polynomial|평면 다이어그램의 알렉산더 다항식]]의 것이다. $\mathsf{Al}_D$는 $0$이거나, 최저차수가 $0$이고 최고차계수가 양수이다. 아래의 등식은 모두 이렇게 고른 대표끼리의 등식이다. 대입한 값과 폭 $\operatorname{width}$는 [[laurent-polynomial-ring|로랑 다항식환]]의 것이다.

다음이 성립한다.

1. (1의 대입) 모든 다이어그램 $D$에서, $D$가 매듭 다이어그램이면 $\{f(1) : f \in \mathfrak{f}_1(D)\} = \mathbb{Z}$이고, 성분의 수가 $2$ 이상이면 $\{f(1) : f \in \mathfrak{f}_1(D)\} = \{0\}$이다. 따라서 $D$가 평면일 때, $D$가 매듭 다이어그램이면 $\mathsf{Al}_D(1)$은 $1$이거나 $-1$이고, 성분의 수가 $2$ 이상이면 $\mathsf{Al}_D(1) = 0$이다.
2. ($-1$의 대입) 모든 다이어그램 $D$에서 $\{f(-1) : f \in \mathfrak{f}_1(D)\} = \operatorname{dt}(D)\mathbb{Z}$이다. 따라서 $D$가 평면이면 $|\mathsf{Al}_D(-1)| = \operatorname{dt}(D)$이다.
3. (매듭) $D$가 평면인 매듭 다이어그램이면 $\mathsf{Al}_D \ne 0$이고 $\mathsf{Al}_D(-1)$은 홀수이다.
4. (거울상과 뒤집기) $D$가 평면이면 $D^-$와 $D^{\mathsf r}$도 평면이고 $\mathsf{Al}_{D^-} = \mathsf{Al}_{D^{\mathsf r}}$이다. $\mathsf{Al}_D = 0$이면 이 값은 $0$이다. $\mathsf{Al}_D \ne 0$이면 $w = \operatorname{width} \mathsf{Al}_D$라 할 때 이 값은 $t^w\,\mathsf{Al}_D(t^{-1})$이거나 $-t^w\,\mathsf{Al}_D(t^{-1})$이고, 부호는 $\mathsf{Al}_D$의 상수항이 양수이면 앞의 것, 음수이면 뒤의 것이다.
5. (서로소인 합) 모든 다이어그램 $D$, $D'$에서 $\mathfrak{f}_1(D \sqcup D') = \{0\}$이다. $D$와 $D'$이 평면이면 $D \sqcup D'$도 평면이고 $\mathsf{Al}_{D \sqcup D'} = 0$이다.
6. (평면 다이어그램의 연결합) $D$와 $D'$이 평면이고 교차점의 집합이 서로소이면, 모든 $p \in E_D$, $q \in E_{D'}$에서 $D \#_{p,q} D'$은 평면이다.
7. (곱셈성) (6)의 가정에서
   $$
   \mathsf{Al}_{D \#_{p,q} D'} = \mathsf{Al}_D \cdot \mathsf{Al}_{D'}
   $$
   이다. 특히 오른쪽은 $p$, $q$에 상관없다.
8. (평면이 아닐 때) 평면이 아닌 매듭 다이어그램에서는 알렉산더 아이디얼의 이런 관계가 깨질 수 있다. $D$를 O1+ O2+ U1+ U2+, $D'$을 O3+ O4+ U3+ U4+라 하면 $\mathfrak{f}_1(D) = \mathfrak{f}_1(D') = \mathbb{Z}[t^{\pm 1}]$이지만
   $$
   \begin{aligned}
   &\mathfrak{f}_1(D \#_{1_o, 3_o} D') \\
   &\quad = (t^2 - t + 1)\,\mathbb{Z}[t^{\pm 1}]
   \end{aligned}
   $$
   이다. 두 다이어그램의 행렬식은 $1$이고 이 연결합의 행렬식은 $3$이다.

증명에서 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차와 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Diagrams $D = (C, \varepsilon, \nu, k)$, knot diagrams, the number of components, planar diagrams, the mirror image $D^-$ and the reverse $D^{\mathsf r}$, the disjoint union $D \sqcup D'$, the connected sum $D \#_{p,q} D'$ and the determinant $\operatorname{dt}(D)$ are as in their entries. The Alexander matrix $\mathsf{M}_D$, the Alexander ideal $\mathfrak{f}_1(D) \subseteq \mathbb{Z}[t^{\pm 1}]$, defined for all diagrams, and the Alexander polynomial $\mathsf{Al}_D$, defined for planar diagrams only, are as in their entries. $\mathsf{Al}_D$ is $0$, or it has lowest degree $0$ and positive leading coefficient. All equalities below are equalities between the representatives chosen in this way. Values under substitution and the width $\operatorname{width}$ are as in the entry on the Laurent polynomial ring.

The following hold.

1. (Substituting 1) For every diagram $D$: if $D$ is a knot diagram, then $\{f(1) : f \in \mathfrak{f}_1(D)\} = \mathbb{Z}$, and if $D$ has at least $2$ components, then $\{f(1) : f \in \mathfrak{f}_1(D)\} = \{0\}$. Hence, for planar $D$, $\mathsf{Al}_D(1)$ is $1$ or $-1$ if $D$ is a knot diagram, and $\mathsf{Al}_D(1) = 0$ if $D$ has at least $2$ components.
2. (Substituting $-1$) For every diagram $D$, $\{f(-1) : f \in \mathfrak{f}_1(D)\} = \operatorname{dt}(D)\mathbb{Z}$. Hence $|\mathsf{Al}_D(-1)| = \operatorname{dt}(D)$ if $D$ is planar.
3. (Knots) If $D$ is a planar knot diagram, then $\mathsf{Al}_D \ne 0$ and $\mathsf{Al}_D(-1)$ is odd.
4. (Mirror image and reverse) If $D$ is planar, then so are $D^-$ and $D^{\mathsf r}$, and $\mathsf{Al}_{D^-} = \mathsf{Al}_{D^{\mathsf r}}$. If $\mathsf{Al}_D = 0$, this value is $0$. If $\mathsf{Al}_D \ne 0$ and $w = \operatorname{width} \mathsf{Al}_D$, it is $t^w\,\mathsf{Al}_D(t^{-1})$ or $-t^w\,\mathsf{Al}_D(t^{-1})$, the former if the constant term of $\mathsf{Al}_D$ is positive and the latter if it is negative.
5. (Disjoint unions) For all diagrams $D$, $D'$, $\mathfrak{f}_1(D \sqcup D') = \{0\}$. If $D$ and $D'$ are planar, then $D \sqcup D'$ is planar and $\mathsf{Al}_{D \sqcup D'} = 0$.
6. (Connected sums of planar diagrams) If $D$ and $D'$ are planar with disjoint sets of crossings, then $D \#_{p,q} D'$ is planar for all $p \in E_D$, $q \in E_{D'}$.
7. (Multiplicativity) Under the assumptions of item 6,
   $$
   \mathsf{Al}_{D \#_{p,q} D'} = \mathsf{Al}_D \cdot \mathsf{Al}_{D'}.
   $$
   In particular the right-hand side does not depend on $p$, $q$.
8. (Without planarity) For nonplanar knot diagrams this relation can fail for Alexander ideals. Let $D$ be O1+ O2+ U1+ U2+ and $D'$ be O3+ O4+ U3+ U4+. Then $\mathfrak{f}_1(D) = \mathfrak{f}_1(D') = \mathbb{Z}[t^{\pm 1}]$, but
   $$
   \begin{aligned}
   &\mathfrak{f}_1(D \#_{1_o, 3_o} D') \\
   &\quad = (t^2 - t + 1)\,\mathbb{Z}[t^{\pm 1}].
   \end{aligned}
   $$
   Both diagrams have determinant $1$, and this connected sum has determinant $3$.

The proof uses, for calculations with integers and their order, (Z1) of the entry on prime numbers and the laws accepted in the statement of the well-ordering principle together with (Z5)–(Z7), and the accepted fact from the entry on even and odd numbers that sums, differences and products of integers are integers.
:::

## 직관

알렉산더 다항식은 앞에서 만든 두 불변량을 품고 있습니다. $t$에 $1$을 넣으면 색칠의 규칙이 "색이 바뀌지 않는다"가 되어 성분이 하나인지 여럿인지만 남습니다. $t$에 $-1$을 넣으면 규칙이 $2b - a$가 되어 색칠 행렬이 나타나고, 그 값의 절댓값은 다이어그램의 행렬식입니다. 다항식은 이 두 값을 잇는 하나의 식이고, 두 값만으로는 볼 수 없는 정보를 더 가지고 있습니다.

곱셈성은 이렇게 이해할 수 있습니다. 두 다이어그램에서 변을 하나씩 잘라 이으면, 건너가는 곳이 둘 생깁니다. 이 두 변의 색이 같기만 하면 연결합의 색칠은 한 점에서 색을 맞춘 두 색칠의 짝과 같습니다. 두 변의 색이 같다는 것은 관계로 적어 넣은 것이 아닙니다. 그런데 평면 다이어그램에서는 한쪽의 조건들을 면 번호로 정한 가역원 배로 더하면 바로 이 등식이 나옵니다. 그다음에는 두 행렬이 서로 섞이지 않고 대각선에 놓입니다.

평면이 아니면 이 등식이 나오지 않을 수 있고, (8)이 그런 경우입니다. 하나씩은 상수 색칠밖에 없던 두 다이어그램을 이었더니 상수 색칠이 아닌 색칠이 생겼습니다.

## 증명

:::idea
(1)과 (2)는 전사 환 준동형이 소행렬식 아이디얼을 옮긴다는 것을 $t = 1$, $t = -1$의 대입에 쓴다. (6)은 연결합의 면 치환이 서로소인 합의 면 치환의 양쪽에 호환을 하나씩 곱한 것임을 보고 면을 센다. (7)은 연결합의 행렬의 열을 고쳐 $\mathbf{e}_q - \mathbf{e}_p$를 만들어 낸다.
:::

:::hint
(6)에서 두 번 호환을 곱하면 면의 개수는 처음의 것과 많아야 $2$만큼 다릅니다. 위에서 막아 주는 부등식은 이미 있습니다.
:::

:::hint
(7)에서 연결합의 열 가운데 $D$의 열과 다른 것은 통과 $\nu(p)$로 들어오는 변이 나오는 열뿐입니다. 거기서 $\mathbf{e}_p$가 무엇으로 바뀌었나요?
:::

:::hint
평면 다이어그램의 알렉산더 다항식의 (1)을 $D$의 교차점에만 써 보세요. $D$에서는 $0$이 되던 합이 연결합에서는 무엇이 남나요?
:::

:::proof
$m = |E_D|$이고 $u$가 $1$이나 $-1$일 때 $\mathsf{M}_D(u)$는 알렉산더 행렬과 알렉산더 가군의 (4)의 것이다. "행렬식 함수의 ($n$)"은 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]], "정역의 ($n$)"은 [[minor-ideals-over-a-domain|정역 위의 소행렬식 아이디얼]]의 번호이다.

**대입.** $u$가 $1$이나 $-1$이면 $f$를 $f(u)$로 보내는 $\mathbb{Z}[t^{\pm 1}] \to \mathbb{Z}$는 $1$을 $1$로 보내는 환 준동형이고, 정수 $n$을 $n$으로 보내므로 전사이다. 알렉산더 아이디얼은 불변량이다의 1의 (ii)에 의해
$$
\begin{aligned}
&\{f(u) : f \in \mathfrak{f}_1(D)\} \\
&\quad = \mathfrak{d}_{m-1}(\mathsf{M}_D(u))
\end{aligned}
\qquad (*)
$$
이다. $D$가 평면이면 $\mathfrak{f}_1(D)$는 $\mathsf{Al}_D$가 생성하므로 왼쪽은 $\mathsf{Al}_D(u)\mathbb{Z}$이다.

**(1)** *매듭 다이어그램.* $m = 1$이면 $D = \bigcirc$이고 $\mathfrak{f}_1(D)$는 환 전체이므로 $\mathbb{Z}$를 얻는다. $m \ge 2$라 하자. 성분이 하나이므로 $k = 0$이고 $\nu$의 궤도가 하나이다. 알렉산더 아이디얼은 번호에 상관없으므로, 통과 $p_1$을 하나 잡고 $1 \le j < m$에서 $p_{j+1} = \nu(p_j)$로 두어 변 $p_j$의 번호를 $j$로 한다. 알렉산더 행렬과 알렉산더 가군의 4의 (ii)에 의해 $\mathsf{M}_D(1)$의 열은 통과 $r$마다 $\mathbf{e}_{\nu^{-1}(r)} - \mathbf{e}_r$이거나 그 $-1$배이다. 정역의 (4)의 (iv)에 의해 열의 순서와 부호를 바꾸어도 아이디얼이 같으므로, $1 \le j \le m - 1$에서 $j$번째 열을 $r = p_{j+1}$의 $e_j - e_{j+1}$로 놓는다. 첫째 행을 지우고 처음 $m - 1$개의 열을 남긴 부분행렬은, $j$번째 열의 성분이 남은 행 가운데 $j$번째에서 $-1$, $j \ge 2$일 때 $j - 1$번째에서 $1$, 나머지에서 $0$이므로 위삼각행렬이다. 그 행렬식은 $(-1)^{m-1}$이고($m = 2$일 때에는 성분 $-1$이다) 아이디얼 $\mathfrak{d}_{m-1}(\mathsf{M}_D(1))$은 $\mathbb{Z}$이다.

*성분이 둘 이상.* 성분을 하나 골라 그 변의 집합을 $E'$이라 하자. $E'$과 $E_D - E'$은 공집합이 아니다. $C \ne \emptyset$이면 $\mathsf{M}_D(1)$의 열마다 나오는 두 변이 같은 성분에 있으므로, 열마다 $E'$의 행의 성분의 합이 $0$이고 나머지 행의 성분의 합도 $0$이다. $C = \emptyset$이면 영행렬이므로 역시 그렇다. $m - 1$차 소행렬식은 행을 하나만 뺀 것이므로 두 묶음 가운데 하나의 행이 모두 남아 있다. 행렬식 함수의 (2)의 (ii)에 의해 그 묶음의 한 행에 나머지를 더해도 행렬식이 같고, 그 행은 영행이 되므로 행렬식은 $0$이다($m - 1$차 소행렬식이 없으면 아이디얼은 $\{0\}$이다). 따라서 $\mathfrak{d}_{m-1}(\mathsf{M}_D(1)) = \{0\}$이다.

$D$가 평면이면 $\mathsf{Al}_D(1)\mathbb{Z}$가 $\mathbb{Z}$이거나 $\{0\}$이라는 말이다.

**(2)** $m \ge 2$이면 알렉산더 행렬과 알렉산더 가군의 4에 의해 $\mathfrak{d}_{m-1}(\mathsf{M}_D(-1)) = \mathfrak{d}_{m-1}(A_D)$이고, $A_D$는 색칠 가군의 제시이고 행이 $m$개이므로 다이어그램의 행렬식의 (2)의 (ii)에 의해 이것은 $\operatorname{dt}(D)\mathbb{Z}$이다. $(*)$에 넣는다. $m = 1$이면 $D = \bigcirc$이고 두 쪽이 모두 $\mathbb{Z}$이다. $D$가 평면이면 $\mathsf{Al}_D(-1)\mathbb{Z} = \operatorname{dt}(D)\mathbb{Z}$이고 $\operatorname{dt}(D) \ge 0$이므로 $|\mathsf{Al}_D(-1)| = \operatorname{dt}(D)$이다.

**(3)** (1)에 의해 $\mathsf{Al}_D(1) \ne 0$이므로 $\mathsf{Al}_D \ne 0$이다. (2)와 다이어그램의 행렬식의 (5)에 의해 $\mathsf{Al}_D(-1)$은 홀수이다.

**(4)** 평면이라는 것은 평면 다이어그램의 (2)이다. $g = \mathsf{Al}_D$라 하자. 알렉산더 아이디얼은 불변량이다의 6에 의해 $\mathfrak{f}_1(D^-) = \mathfrak{f}_1(D^{\mathsf r}) = g(t^{-1})\,\mathbb{Z}[t^{\pm 1}]$이다. $g = 0$이면 두 다항식은 $0$이다. $g \ne 0$이면 $\operatorname{mindeg} g = 0$이고 $\operatorname{maxdeg} g = w$이므로, 로랑 다항식환의 (7)의 (ii), (iii)에 의해 $t^w g(t^{-1})$의 최저차수는 $0$이고 최고차수는 $w$이며 최고차계수는 $g$의 상수항이다. 상수항은 $0$이 아니므로 부호를 맞추면 진술의 대표이다.

**(5)** $F = D \sqcup D'$이라 하자. $D$와 $D'$의 변은 $F$의 변을 공집합이 아닌 두 묶음으로 나눈다. $\mathsf{M}_F$의 열은, 있다면, $D$의 교차점이나 $D'$의 교차점 하나의 조건이고 한 묶음의 변만 나온다. 알렉산더 행렬과 알렉산더 가군의 3에 의해 그 묶음의 행의 성분의 합은 $0$이고, 다른 묶음의 행의 성분은 모두 $0$이다. 교차점이 없으면 $\mathsf{M}_F$는 영행렬이다. 따라서 (1)의 둘째 부분에서와 같이 $|E_F| - 1$차 소행렬식은 모두 $0$이고 $\mathfrak{f}_1(F) = \{0\}$이다.

$F$의 면 치환은 $K_C$에서 $D$의 것, $K_{C'}$에서 $D'$의 것이고, 두 교차점이 이웃하는 것은 같은 다이어그램에서 이웃할 때뿐이므로, 면의 개수와 조각의 개수는 각각 두 다이어그램의 것의 합이다. 평면의 정의의 두 등식을 더하면 $F$도 평면이다.

**(6)** $E = D \#_{p,q} D'$이라 하자. $p$나 $q$가 교차점 없는 원이면 $E$는 $D \sqcup D'$과 교차점 없는 원의 개수만 다르므로 (5)와 평면 다이어그램의 (1)에 의해 평면이다.

$p$와 $q$가 모두 통과라 하자. $C \ne \emptyset$이고 $C' \ne \emptyset$이다. $D \sqcup D'$의 면 치환을 $\varphi$, 끝을 맞바꾸는 함수를 $\alpha$, 다음 끝으로 가는 함수를 $\rho$라 하고 $E$의 것을 $\varphi^{\#}$, $\alpha^{\#}$라 하자. $\rho$는 두 다이어그램에서 같다. $x = \operatorname{in}(\nu(p)) \in K_C$, $y = \operatorname{in}(\nu'(q)) \in K_{C'}$라 하자. $\alpha$는 $\operatorname{out}(p)$와 $x$를, $\operatorname{out}(q)$와 $y$를 맞바꾼다. $\nu^{\#}(p) = \nu'(q)$, $\nu^{\#}(q) = \nu(p)$이므로 $\alpha^{\#}$는 $\operatorname{out}(p)$와 $y$를, $\operatorname{out}(q)$와 $x$를 맞바꾸고 다른 끝에서는 $\alpha$와 같다. 그러므로 호환 $\tau = (x\ y)$에 대하여 $\alpha^{\#} = \tau\alpha\tau$이다. $\tau' = \rho^{-1}\tau\rho = (\rho^{-1}(x)\ \ \rho^{-1}(y))$로 두면
$$
\begin{aligned}
\varphi^{\#} &= \alpha^{\#}\rho = \tau\alpha\tau\rho \\
&= \tau\alpha\rho\tau' = \tau\varphi\tau'
\end{aligned}
$$
이다. $D$와 $D'$의 면의 개수를 $F_1$, $F_2$라 하면 $\varphi$의 궤도는 $F_1 + F_2$개이다. $\rho^{-1}(x) \in K_C$와 $\rho^{-1}(y) \in K_{C'}$은 $\varphi$의 서로 다른 궤도에 있으므로 [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 (4)에 의해 $\varphi\tau'$의 궤도는 $F_1 + F_2 - 1$개이고, (3)에 의해 $\tau\varphi\tau'$의 궤도는 $F_1 + F_2 - 2$개이거나 $F_1 + F_2$개이다. 곧
$$
|\operatorname{Orb}(\varphi^{\#})| \ge F_1 + F_2 - 2
$$
이다.

이제 $\operatorname{pc}(E) \le \operatorname{pc}(D) + \operatorname{pc}(D') - 1$임을 보이자. 연결합의 1의 $\kappa$, $\kappa'$을 쓴다. $D$에서 이웃한 두 교차점에는 $\nu$의 한 궤도에 드는 통과가 하나씩 있고, 그 두 통과는 $\kappa$에 의해 $\nu^{\#}$의 한 궤도에 든다. 따라서 [[faces-of-a-diagram|다이어그램의 면]]의 (4)의 (iii)에 의해 두 교차점은 $E$의 한 조각에 있다. 그러므로 $D$의 한 조각의 교차점은 모두 $E$의 한 조각에 있다. $D'$에서도 같다. $E$의 조각마다 교차점이 있으므로, $D$와 $D'$의 조각에 그것을 품는 $E$의 조각을 대응시키면 $E$의 모든 조각을 얻는다. $p$가 있는 성분을 $X$, $q$가 있는 성분을 $Y$라 하면 연결합의 1의 (i)에 의해 $\kappa(X) = \kappa'(Y)$이므로 $p$와 $q$는 $\nu^{\#}$의 한 궤도에 든다. 그래서 $p$의 교차점이 든 $D$의 조각과 $q$의 교차점이 든 $D'$의 조각은 $E$의 같은 조각에 대응한다. 부등식을 얻는다.

$D$와 $D'$이 평면이므로 $F_1 + F_2 = |C| + |C'| + 2\operatorname{pc}(D) + 2\operatorname{pc}(D')$이고, [[face-numbering|평면 다이어그램의 면 번호]]의 (3)에 의해
$$
\begin{aligned}
|\operatorname{Orb}(\varphi^{\#})| &\le |C| + |C'| + 2\operatorname{pc}(E) \\
&\le F_1 + F_2 - 2
\end{aligned}
$$
이다. 앞의 부등식과 함께 모두 등호이다. 첫째 등호가 $E$가 평면이라는 말이다.

**(7)** $E = D \#_{p,q} D'$이라 하자. (6)에 의해 평면이다.

*(가) $p$, $q$가 모두 통과이고 $k = k' = 0$일 때.* $n = 2|C|$, $n' = 2|C'|$이라 하자. 둘 다 $2$ 이상이다. $E$의 변은 $D$의 변과 $D'$의 변을 모은 것이다. $E$의 변과 교차점에 $D$의 것부터 차례로 번호를 붙이고, 행이 $n + n'$개인 열들을 생각한다. $D$의 열 $\mathbf{a}_c$, $\mathbf{d}_c$와 $D'$의 열을 $0$을 덧붙여 이런 열로 읽고, $E$의 열을 $\mathbf{a}^{\#}_c$, $\mathbf{d}^{\#}_c$로 쓰자. $\mathbf{w} = \mathbf{e}_q - \mathbf{e}_p$로 둔다.

열의 정의에서 들어오는 변 $\nu^{-1}(c_o)$나 $\nu^{-1}(c_u)$로 나오는 $\mathbf{e}$만 연결합에서 바뀐다. $D$의 교차점에서는 통과 $\nu(p)$로 들어오는 변이 $p$에서 $q$로, $D'$의 교차점에서는 통과 $\nu'(q)$로 들어오는 변이 $q$에서 $p$로 바뀐다. 그러므로 $D$의 열 $\mathbf{x}$마다 $\mathbf{x}^{\#} = \mathbf{x} + s\mathbf{w}$인 $s \in \mathbb{Z}[t^{\pm 1}]$가 있고($s$는 $\nu(p)$로 들어오는 변의 자리의 계수이거나 $0$이다), $D'$의 열 $\mathbf{y}$마다 $\mathbf{y}^{\#} = \mathbf{y} + s'\mathbf{w}$인 $s'$이 있다.

$D$는 평면이므로 면 번호가 있다. $\alpha_c$, $\beta_c$, $\lambda$를 평면 다이어그램의 알렉산더 다항식의 (1)에서 $D$에 대해 정한 것이라 하자. 그 식 $\alpha_c \mathbf{a}_c + \beta_c \mathbf{d}_c$에서 통과 $r$로 들어오는 변의 자리의 계수는 $t^{\lambda(\nu^{-1}(r))}$이다. $r = c_o$이면 그 자리는 $\mathbf{a}_c$에만 계수 $1$로 있고 $\alpha_c = t^{\lambda(\nu^{-1}(c_o))}$이다. $r = c_u$이면 $\mathbf{d}_c$에만 있는데, $\varepsilon_c = -1$이면 계수가 $-1$이고 $\beta_c = -t^{\lambda(\nu^{-1}(c_u))}$이며, $\varepsilon_c = 1$이면 계수가 $t$이고 $\beta_c = t^{\lambda(c_u)}$인데 면 번호의 (5)의 (i)에 의해 $\lambda(c_u) + 1 = \lambda(\nu^{-1}(c_u))$이다. $D$의 모든 교차점에서 더하면 $D$의 열의 합은 $0$이므로
$$
\sum_{c \in C} \bigl(\alpha_c \mathbf{a}^{\#}_c + \beta_c \mathbf{d}^{\#}_c\bigr) = t^{\lambda(p)}\mathbf{w}
$$
이다. $t^{\lambda(p)}$는 가역원이므로 $\mathbf{w}$는 $\mathsf{M}_E$의 열의 결합이다. 따라서 $\mathbf{x} = \mathbf{x}^{\#} - s\mathbf{w}$와 $\mathbf{y} = \mathbf{y}^{\#} - s'\mathbf{w}$도 $\mathsf{M}_E$의 열의 결합이다. $D$의 열, $D'$의 열, $\mathbf{w}$를 차례로 놓은 행렬을 $B$라 하면, 거꾸로 $\mathsf{M}_E$의 열은 $B$의 열의 결합이다. 정역의 (3)에 의해
$$
\begin{aligned}
\mathfrak{f}_1(E) &= \mathfrak{d}_{n+n'-1}(\mathsf{M}_E) \\
&= \mathfrak{d}_{n+n'-1}(B)
\end{aligned}
$$
이다.

$\mathbf{w}$의 열에서 $p$의 행의 성분은 $-1$, $q$의 행의 성분은 $1$이고 나머지는 $0$이다. 정역의 (5)를 $p$의 행과 $\mathbf{w}$의 열에 쓰면, 그 행과 열을 지우고 $q$의 행에 $p$의 행을 더한 행렬 $B'$에서 $\mathfrak{d}_{n+n'-1}(B) = \mathfrak{d}_{n+n'-2}(B')$이다. $D$의 열에서는 $D$의 행의 성분의 합이, $D'$의 열에서는 $D'$의 행의 성분의 합이 $0$이므로, $B'$의 $q$의 행은 $B'$의 나머지 행들의 합의 $-1$배이다. 정역의 (4)의 (ii)에 의해 이 행을 지워도 아이디얼이 같다. 남은 행렬은 $D$의 열에서는 $D$의 $p$가 아닌 행에만, $D'$의 열에서는 $D'$의 $q$가 아닌 행에만 $0$이 아닌 성분이 있을 수 있다.

(1)의 관계에 의해 $D$의 마지막 열은 $D$의 나머지 열의 결합이고, $D'$도 평면이므로 $D'$의 마지막 열은 $D'$의 나머지 열의 결합이다. 정역의 (4)의 (iv)에 의해 두 열을 지운다. $p$가 $D$의 $i$번째 변, $q$가 $D'$의 $i'$번째 변이라 하고 $G = \mathsf{M}_D^{(i,n)}$, $H = \mathsf{M}_{D'}^{(i',n')}$이라 하면 남은 것은
$$
N = \begin{pmatrix} G & 0 \\ 0 & H \end{pmatrix}
$$
이고 크기는 $n + n' - 2$이다. [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 (5)에 의해 $\mathfrak{f}_1(E) = (\det N)\,\mathbb{Z}[t^{\pm 1}]$이다.

$\det N = \det G \det H$임을 $G$의 크기 $g \ge 1$에 대한 귀납으로 보이자. $g = 1$이면 $N$의 첫째 열이 $g_{1,1}e_1$이므로 행렬식 함수의 (5)의 (i)이다. $g \ge 2$이면 첫째 열에 대한 전개에서 $j > g$인 $j$의 항은 $0$이고, $1 \le j \le g$인 $j$에서 $N^{(j,1)}$은 $G^{(j,1)}$과 $H$를 대각선에 놓은 행렬이다. 귀납 가정에 의해
$$
\begin{aligned}
\det N &= \sum_{j=1}^{g} (-1)^{j+1} g_{j,1} \\
&\qquad\quad \cdot \det G^{(j,1)} \det H \\
&= \det G \det H
\end{aligned}
$$
이다.

평면 다이어그램의 알렉산더 다항식의 (2)에 의해 $\det G$와 $\det H$는 각각 $\mathfrak{f}_1(D)$와 $\mathfrak{f}_1(D')$을 생성하므로 $\mathsf{Al}_D$와 $\mathsf{Al}_{D'}$의 가역원 배이다. 따라서 $\mathfrak{f}_1(E)$는 $h = \mathsf{Al}_D \mathsf{Al}_{D'}$이 생성한다. $h = 0$이거나, 로랑 다항식환의 (7)의 (iv)와 (8)의 (i)에 의해 $h$의 최저차수는 $0$이고 최고차계수는 두 양수의 곱이다. 그러므로 $h = \mathsf{Al}_E$이다.

*(나) $p$, $q$가 모두 통과이고 $k + k' \ge 1$일 때.* $k \ge 1$이라 하자. $C \ne \emptyset$이므로 평면 다이어그램의 알렉산더 다항식의 (5)에 의해 $\mathsf{Al}_D = 0$이다. $E$에도 교차점과 교차점 없는 원이 있으므로 $\mathsf{Al}_E = 0$이다. $k' \ge 1$일 때도 같다.

*(다) $p$나 $q$가 교차점 없는 원일 때.* 연결합의 2의 (ii)에 의해 두 다이어그램의 구실을 바꾸어도 되므로 $q$가 원이라 하자. $D' = \bigcirc$이면 연결합의 2의 (i)에 의해 $E = D$이고 $\mathsf{Al}_{\bigcirc} = 1$이다. $D = \bigcirc$이면 $E = D' \#_{q,p} \bigcirc = D'$이고 역시 성립한다. 둘 다 $\bigcirc$가 아니라 하자. $D'$에는 원이 있고 $D' \ne \bigcirc$이므로 평면 다이어그램의 알렉산더 다항식의 (5)에 의해 $\mathsf{Al}_{D'} = 0$이다. $\mathsf{Al}_E = 0$임을 보이자. $E$의 교차점 없는 원은 $k + k' - 1$개이다.

- $k + k' - 1 \ge 1$이고 $C \cup C' \ne \emptyset$이면 같은 (5)에 의해 $0$이다.
- $C \cup C' = \emptyset$이면 $k \ge 2$이고 $k' \ge 2$이므로 $k + k' - 1 \ge 2$이고 같은 (5)에 의해 $0$이다.
- $k + k' - 1 = 0$이면 $k = 0$, $k' = 1$이다. $D$에는 변이 있으므로 $C \ne \emptyset$이고, $D' \ne \bigcirc$이므로 $C' \ne \emptyset$이다. $D'' = (C', \varepsilon', \nu', 0)$은 다이어그램이고 $E = D \sqcup D''$이다. $D''$은 평면 다이어그램의 (1)에 의해 평면이므로 (5)에 의해 $0$이다.

**(8)** 색칠의 조건은 [[quandle-coloring|퀀들 색칠]]의 7의 것이고, 모든 교차점의 부호가 $1$이다. $M$이 $\mathbb{Z}[t^{\pm 1}]$-가군이라 하자.

$D$에서 (위 가닥)의 조건에 의해 변 $2_u$, $1_o$, $2_o$의 색은 같다. 이것을 $x$, 변 $1_u$의 색을 $y$라 하자. 교차점 $1$의 조건은 $y = tx + (1 - t)x = x$이고, 그러면 교차점 $2$의 조건 $x = ty + (1 - t)x$도 성립한다. 따라서 색칠은 정확히 상수 색칠이고, 알렉산더 행렬과 알렉산더 가군의 2에서 $q = 1$, $\mu = 0$인 경우이다($1 \cdot d = 0$인 $d$는 $0$뿐이다). 알렉산더 아이디얼은 불변량이다의 5에 의해 $\mathfrak{f}_1(D) = \mathbb{Z}[t^{\pm 1}]$이다. $D'$은 $D$와 동형이므로 같다.

$E = D \#_{1_o, 3_o} D'$에서 $\nu^{\#}(1_o) = 4_o$, $\nu^{\#}(3_o) = 2_o$이므로 코드는 O1+ O4+ U3+ U4+ O3+ O2+ U1+ U2+이다. 변 $2_u$, $1_o$, $4_o$의 색을 $x$, 변 $3_u$의 색을 $y$, 변 $4_u$, $3_o$, $2_o$의 색을 $z$, 변 $1_u$의 색을 $w$라 하면 교차점 $3$, $4$, $1$, $2$의 조건은 차례로
$$
\begin{aligned}
y &= tx + (1 - t)z, \\
z &= ty + (1 - t)x, \\
w &= tz + (1 - t)x, \\
x &= tw + (1 - t)z
\end{aligned}
$$
이다. $d = z - x$로 두면 첫째는 $y = x + (1 - t)d$, 셋째는 $w = x + td$이다. 이것을 넣으면 둘째는 $d = t(1 - t)d$, 넷째는 $0 = t^2d + (1 - t)d$가 되고, 둘 다 $(t^2 - t + 1)d = 0$이다. 따라서 알렉산더 행렬과 알렉산더 가군의 2에서 $q = t^2 - t + 1$이고 $\mu$의 값이 네 토막에서 차례로 $0$, $1 - t$, $1$, $t$인 경우이다. 알렉산더 아이디얼은 불변량이다의 5에 의해 $\mathfrak{f}_1(E) = (t^2 - t + 1)\,\mathbb{Z}[t^{\pm 1}]$이다.

행렬식은 (2)에서 나온다. $1$과 $(-1)^2 + 1 + 1 = 3$이다. $D$와 $D'$이 평면이 아니라는 것은 평면 다이어그램의 (4)이다.
:::

## 예시와 반례

:::example[세잎매듭의 두 값]
평면인 오른손 세잎매듭의 알렉산더 다항식이 $t^2 - t + 1$이라는 것을 색칠로 확인할 수 있습니다. 토막 셋의 색을 $x_1, x_2, x_3$이라 하면 조건은 $x_3 = tx_1 + (1 - t)x_2$와 번호를 차례로 돌린 두 식이고, $d = x_2 - x_1$로 두면 $x_3 = x_1 + (1 - t)d$, $(t^2 - t + 1)d = 0$이 됩니다. $1$을 대입하면 $1$이므로 매듭이라는 것과 맞고, $-1$을 대입하면 $3$이므로 행렬식 $3$과 맞습니다.
:::

:::example[호프 연환과 세잎매듭의 연결합]
$D$를 호프 연환 (O1+ U2+)(O2+ U1+), $D'$을 이름을 바꾼 세잎매듭 O3+ U4+ O5+ U3+ O4+ U5+라 하면, 어느 변에서 이어도 연결합의 알렉산더 다항식은 $(t - 1)(t^2 - t + 1) = t^3 - 2t^2 + 2t - 1$입니다. $1$을 대입하면 $0$이고 성분이 둘이라는 것과 맞습니다. $-1$을 대입하면 $-6$이고 그 절댓값은 두 행렬식 $2$와 $3$의 곱입니다.
:::

:::counterexample[이음매의 두 변의 색이 다른 연결합]
(8)의 연결합에서 건너가는 두 변은 $1_o$와 $3_o$이고 그 색은 $x$와 $z = x + d$입니다. $(t^2 - t + 1)d = 0$이기만 하면 되므로 $d \ne 0$일 수 있습니다. 예컨대 $M = \mathbb{Z}[t^{\pm 1}]/(t^2 - t + 1)\mathbb{Z}[t^{\pm 1}]$에서 $d$를 $1$의 류로 잡으면 됩니다. 평면 다이어그램의 연결합에서는 두 색이 늘 같다는 것과 견주어 보세요. (7)의 증명에서 $\mathbf{w}$가 열의 결합이 된다는 단계가 여기서 막힙니다.
:::

:::counterexample[알렉산더 다항식이 같은 거울상과 뒤집은 다이어그램]
(4)는 뒤집은 다이어그램과 거울상의 알렉산더 다항식이 서로 같다고 말합니다. 따라서 알렉산더 다항식으로는 $D^-$와 $D^{\mathsf r}$을 가를 수 없습니다. 이 항목은 $\mathsf{Al}_D$와 $\mathsf{Al}_{D^-}$가 언제나 같은지에 대해서는 말하지 않습니다. 세잎매듭에서는 $t^2(t^{-2} - t^{-1} + 1) = t^2 - t + 1$이므로 두 값이 같습니다.
:::

## 확인 질문

:::check[알렉산더 다항식이 될 수 있는 식]
평면인 매듭 다이어그램의 알렉산더 다항식이 $t^2 + 1$일 수 있나요? $t^2 - 2t + 1$은 어떤가요?

**답.** 둘 다 아닙니다. $t^2 + 1$은 $1$을 대입하면 $2$이고, $t^2 - 2t + 1$은 $1$을 대입하면 $0$입니다. (1)에 의해 매듭이면 $1$이나 $-1$이어야 합니다. $t^2 - 2t + 1$은 성분이 둘 이상인 다이어그램에서는 (1)과 어긋나지 않습니다.
:::

:::check[연결합의 인수]
두 평면 매듭 다이어그램의 연결합 $E$가 $\bigcirc$와 동치라면 두 다이어그램의 알렉산더 다항식은 무엇인가요?

**답.** 둘 다 $1$입니다. (6)에 의해 $E$는 평면이고 $\mathsf{Al}_E = \mathsf{Al}_{\bigcirc} = 1$입니다. (7)에 의해 두 알렉산더 다항식의 곱이 $1$이므로 둘 다 가역원, 곧 $t^n$이나 $-t^n$이고, 최저차수가 $0$이고 최고차계수가 양수인 것은 $1$뿐입니다. 그래서 세잎매듭에 어떤 평면 매듭 다이어그램을 이어 붙여도 $\bigcirc$와 동치가 되지 않습니다.
:::
