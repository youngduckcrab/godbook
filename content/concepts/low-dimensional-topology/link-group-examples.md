---
title: 군이 가르는 것과 가르지 못하는 것
title_en: What the Group Distinguishes and What It Does Not
aliases: [매듭군의 예, 8자 매듭의 군, 가상 세잎매듭의 군, 연결합의 군, 군이 같은 두 다이어그램, figure-eight knot group, group of the virtual trefoil, inequivalent diagrams with isomorphic groups]
kind: theorem
field: low-dimensional-topology
msc: ["57K12", "57K10"]
level: undergrad
summary: 작은 다이어그램의 군을 구해 견준다. 세잎매듭, 8자 매듭, 풀린 매듭의 군은 서로 동형이 아니다. 가상 세잎매듭의 군은 풀린 매듭의 군과 같고, 호프 연환과 가상 호프 연환은 동치가 아닌데 군이 같다. 같은 두 매듭 다이어그램의 연결합도 자르는 자리에 따라 군이 달라진다.
requires: [set, function, function-composition, injective-surjective-bijective, group, number-groups, external-direct-product, group-homomorphism, group-isomorphism, rank-of-a-free-group, group-presentation, dihedral-group, link-diagram, link-diagram-examples, equivalence-of-link-diagrams, mirror-reverse-crossing-change, connected-sum-of-diagrams, quandle, quandle-coloring, fox-coloring, tricoloring-examples, group-of-a-link-diagram, group-is-invariant, abelianization-of-link-group, two-generator-one-relator-torus-groups, trefoil-group, dihedral-homomorphisms-and-colorings]
proof: full
sources:
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "Figure 7과 그 다음 문단, p. 6"
    checked: original
    note: "출처는 위 가닥과 아래 가닥의 구실을 맞바꾸면 달라지는 두 가지 군을 들고, 하나는 세잎매듭의 군과 동형이고 다른 하나는 ℤ 인 교차점 넷의 가상 매듭을 그림으로 보인다. (5)의 (iii)이 같은 현상이다. 출처의 그림은 네 화살의 부호가 모두 같고, (5)의 W_1 은 부호가 둘씩 다르다."
  - ref: kauffman-knot-diagrammatics
    loc: "pp. 70–71"
    checked: original
    note: "출처는 군이 ℤ 인 자명하지 않은 가상 매듭이 있다는 것과, 자명한 두 가상 다이어그램의 연결합이 자명하지 않을 수 있다는 것을 말한다. (3)은 가상 세잎매듭의 군이 ℤ 라는 것까지만 말하고 자명한지는 말하지 않는다. (5)는 군이 ℤ 인 두 다이어그램의 연결합의 군이 ℤ 가 아닐 수 있다는 것이다."
  - ref: mustapha-torus-knot-group
    loc: "Example 3.3.4, p. 30; Example 3.3.5, p. 31"
    checked: original
    note: "출처는 세잎매듭의 군이 생성원 둘과 관계 a_2a_1a_2 = a_1a_2a_1 로 정한 군임을 비르팅거 표시에서 셈한다. (5)의 (i)에서 이 군이 다시 나온다. Example 3.3.5 는 교차점이 다섯인 다른 매듭의 군을 생성원 둘과 관계 하나로 줄인다. (1)이 8자 매듭에서 하는 일과 같은 종류이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "4.1절 Fundamental groups of knot and link complements 의 첫 문단, p. 14"
    checked: original
    note: "출처는 공간에서 엮이지 않은 두 원의 여공간의 기본군이 ℤ ∗ ℤ 이고 엮인 두 원의 것이 ℤ × ℤ 이므로 두 여공간이 위상동형이 아니라고 적는다. (4)에서 교차점 없는 두 원과 호프 연환의 군을 견주는 것과 같은 예이다. 이 항목은 여공간을 쓰지 않는다."
  - ref: boden-virtual-knot-groups
    loc: "Example 5.3, p. 17"
    checked: original
    note: "출처는 두 군이 동형이 아니라는 것을 S₃ 으로 가는 표현이 하나는 18개, 다른 하나는 24개라는 것으로 보인다. (2)에서 유한군으로 가는 준동형의 개수로 군을 가르는 것과 같은 방법이다. 같은 예의 가상 매듭 4.41 은 군이 생성원 하나로 된 ⟨a⟩ 이다. (3)과 같은 현상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
오른손 세잎매듭 $T$, 8자 매듭 $F$, 호프 연환 $H$, 가상 세잎매듭 $V$, 가상 호프 연환 $V_H$의 다이어그램은 [[link-diagram-examples|다이어그램의 예]]의 것이고, $\bigcirc$는 [[link-diagram|연환 다이어그램]]의 것이다. $\bigcirc\bigcirc$는 교차점 없는 원이 둘인 다이어그램이다. $\operatorname{KG}(D)$, $\xi_D$는 [[group-of-a-link-diagram|다이어그램의 군]], $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], $D^{\times}$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]], $\#_{p,q}$는 [[connected-sum-of-diagrams|연결합]], $D_n$은 [[dihedral-group|이면체군]]의 것이다.

1. (8자 매듭) $a = \xi_F(1_o)$, $c = \xi_F(2_o)$라 하자. 생성원 $\mathsf{a}$, $\mathsf{c}$에 대하여 $\overline{\mathsf{a}}$를 $a$로, $\overline{\mathsf{c}}$를 $c$로 보내는 다음 동형사상이 꼭 하나 있다.
   $$
   \begin{aligned}
   &\langle \mathsf{a}, \mathsf{c} \mid \mathsf{c}\mathsf{a}\mathsf{c}^{-1}\mathsf{a} = \mathsf{a}\mathsf{c}\mathsf{a}^{-1}\mathsf{c}\mathsf{a}\mathsf{c}^{-1} \rangle \\
   &\quad \to \operatorname{KG}(F)
   \end{aligned}
   $$
2. (서로 다른 세 군) $D_3$과 $D_5$로 가는 준동형의 개수는 다음과 같다. 따라서 $\operatorname{KG}(\bigcirc)$, $\operatorname{KG}(T)$, $\operatorname{KG}(F)$ 가운데 어느 둘도 동형이 아니고, 뒤의 둘은 아벨군이 아니다.

   | 다이어그램 | $D_3$으로 | $D_5$로 |
   |---|---|---|
   | $\bigcirc$ | $6$ | $10$ |
   | $T$ | $12$ | $10$ |
   | $F$ | $6$ | $30$ |
   | $V$ | $6$ | $10$ |
3. (가상 세잎매듭) $\xi_V$는 네 변에서 값이 모두 같고, 그 값을 $1$로 보내는 동형사상 $\operatorname{KG}(V) \to \mathbb{Z}$가 있다. 따라서 $\operatorname{KG}(V) \cong \operatorname{KG}(\bigcirc)$이고, 군으로는 $V$와 $\bigcirc$를 가를 수 없다.
4. (두 연환) $\operatorname{KG}(H) \cong \operatorname{KG}(V_H) \cong \mathbb{Z} \times \mathbb{Z}$이다. $H$와 $V_H$는 동치가 아니지만 군이 동형이다. $\operatorname{KG}(\bigcirc\bigcirc)$는 [[rank-of-a-free-group|랭크]]가 $2$인 자유군이고 이 둘과 동형이 아니다.
5. (연결합) $V$의 코드는 O1+ O2+ U1+ U2+이다. $V'$을 코드 O3− O4− U3− U4−의 다이어그램이라 하고
   $$
   \begin{aligned}
   W_1 &= V \#_{1_o, 3_o} V', \\
   W_2 &= V \#_{2_u, 4_u} V'
   \end{aligned}
   $$
   이라 하자. 코드로 쓰면 $W_1$은 O2+ U1+ U2+ O1+ O4− U3− U4− O3−이고 $W_2$는 O1+ O2+ U1+ U2+ O3− O4− U3− U4−이다.
   - (i) $\operatorname{KG}(V) \cong \operatorname{KG}(V') \cong \mathbb{Z}$이지만 $\operatorname{KG}(W_1) \cong \operatorname{KG}(T)$이고 이 군은 아벨군이 아니다.
   - (ii) $\operatorname{KG}(W_2) \cong \mathbb{Z}$이다. 따라서 $W_1$과 $W_2$는 동치가 아니다.
   - (iii) $\operatorname{KG}(W_1^{\times}) \cong \mathbb{Z}$이다. 따라서 $W_1$은 $W_1^{\times}$와 동치가 아니다.
   - (iv) $\operatorname{KG}(W_1) \cong \operatorname{KG}(T)$이지만 $W_1$과 $T$는 동치가 아니다.
:::

:::english
The diagrams of the right-handed trefoil $T$, the figure-eight knot $F$, the Hopf link $H$, the virtual trefoil $V$ and the virtual Hopf link $V_H$ are as in the entry on examples of diagrams, and $\bigcirc$ is as in the entry on link diagrams. $\bigcirc\bigcirc$ is the diagram of two circles without crossings. $\operatorname{KG}(D)$ and $\xi_D$ are as in the entry on the group of a link diagram, $\sim$ as in the entry on equivalence of link diagrams, $D^{\times}$ as in the entry on mirror images, reverses and crossing changes, $\#_{p,q}$ as in the entry on connected sums, and $D_n$ as in the entry on dihedral groups.

1. (Figure-eight knot) Let $a = \xi_F(1_o)$ and $c = \xi_F(2_o)$. For generators $\mathsf{a}$, $\mathsf{c}$ there is exactly one isomorphism as follows sending $\overline{\mathsf{a}}$ to $a$ and $\overline{\mathsf{c}}$ to $c$.
   $$
   \begin{aligned}
   &\langle \mathsf{a}, \mathsf{c} \mid \mathsf{c}\mathsf{a}\mathsf{c}^{-1}\mathsf{a} = \mathsf{a}\mathsf{c}\mathsf{a}^{-1}\mathsf{c}\mathsf{a}\mathsf{c}^{-1} \rangle \\
   &\quad \to \operatorname{KG}(F)
   \end{aligned}
   $$
2. (Three different groups) The numbers of homomorphisms to $D_3$ and to $D_5$ are as follows. Hence no two of $\operatorname{KG}(\bigcirc)$, $\operatorname{KG}(T)$, $\operatorname{KG}(F)$ are isomorphic, and the last two are not abelian.

   | diagram | to $D_3$ | to $D_5$ |
   |---|---|---|
   | $\bigcirc$ | $6$ | $10$ |
   | $T$ | $12$ | $10$ |
   | $F$ | $6$ | $30$ |
   | $V$ | $6$ | $10$ |
3. (Virtual trefoil) $\xi_V$ has the same value on all four edges, and there is an isomorphism $\operatorname{KG}(V) \to \mathbb{Z}$ sending that value to $1$. Hence $\operatorname{KG}(V) \cong \operatorname{KG}(\bigcirc)$, and the group cannot distinguish $V$ from $\bigcirc$.
4. (Two links) $\operatorname{KG}(H) \cong \operatorname{KG}(V_H) \cong \mathbb{Z} \times \mathbb{Z}$. The diagrams $H$ and $V_H$ are not equivalent, but their groups are isomorphic. $\operatorname{KG}(\bigcirc\bigcirc)$ is a free group of rank $2$ and is not isomorphic to these two.
5. (Connected sums) The code of $V$ is O1+ O2+ U1+ U2+. Let $V'$ be the diagram with code O3− O4− U3− U4− and put
   $$
   \begin{aligned}
   W_1 &= V \#_{1_o, 3_o} V', \\
   W_2 &= V \#_{2_u, 4_u} V'.
   \end{aligned}
   $$
   In codes, $W_1$ is O2+ U1+ U2+ O1+ O4− U3− U4− O3− and $W_2$ is O1+ O2+ U1+ U2+ O3− O4− U3− U4−.
   - (i) $\operatorname{KG}(V) \cong \operatorname{KG}(V') \cong \mathbb{Z}$, but $\operatorname{KG}(W_1) \cong \operatorname{KG}(T)$, and this group is not abelian.
   - (ii) $\operatorname{KG}(W_2) \cong \mathbb{Z}$. Hence $W_1$ and $W_2$ are not equivalent.
   - (iii) $\operatorname{KG}(W_1^{\times}) \cong \mathbb{Z}$. Hence $W_1$ is not equivalent to $W_1^{\times}$.
   - (iv) $\operatorname{KG}(W_1) \cong \operatorname{KG}(T)$, but $W_1$ and $T$ are not equivalent.
:::

## 직관

군이 불변량이라는 것은 "군이 다르면 다이어그램이 동치가 아니다"는 말입니다. 군이 같을 때는 아무 결론도 나오지 않습니다. 이 항목은 두 경우의 예를 나란히 놓습니다.

(2)는 군이 잘 가르는 경우입니다. 두 군이 동형이 아니라는 것을 표시만 보고 말하기는 어렵습니다. 같은 군도 전혀 다르게 생긴 표시를 가질 수 있기 때문입니다. 그래서 유한군 하나를 정해 그리로 가는 준동형의 수를 셉니다. 동형인 군이라면 이 수가 같아야 합니다.

(3)부터는 군이 가르지 못하는 경우입니다. 가상 세잎매듭에서는 아래 통과 둘을 잇달아 지나지만, 그때 위에 있는 가닥이 모두 자기 자신과 같은 생성원을 갖고 있어 색이 한 번도 바뀌지 않습니다. 호프 연환과 가상 호프 연환에서는 한 성분이 다른 성분의 아래로 한 번이라도 지나면 두 생성원이 교환되어야 합니다. 거꾸로 지나는 일이 있는지 없는지는 군에 남지 않습니다.

(5)는 잘린 자리의 이야기입니다. $V$와 $V'$을 한 번씩 끊어 길게 폅시다. 닫혀 있을 때에는 두 끝의 생성원이 같아야 하므로 모두 한 원소가 됩니다. 펴 놓으면 두 끝의 생성원이 다를 수 있고, 어디를 끊었는지에 따라 두 끝 사이에 남는 관계가 다릅니다. $1_o$를 끊으면 $prp = rpr$이라는 관계만 남고, $2_u$를 끊으면 두 끝이 여전히 같은 원소입니다. 가상 매듭에서는 연결합이 자르는 자리에 따라 달라질 수 있다는 것을 군이 보여 주는 셈입니다.

## 증명

:::idea
다이어그램마다 호의 색을 문자로 놓고 색칠의 조건을 적는다. 어느 군으로 칠하든 색칠이 어떤 관계를 만족하는 원소의 쌍과 하나씩 대응하면, 그 관계로 정한 군이 다이어그램의 군이다.
:::

:::hint
$W_1$에서 아래 통과는 $1_u$, $2_u$, $3_u$, $4_u$이고, 호는 $\{4_u, 3_o, 2_o\}$, $\{1_u\}$, $\{2_u, 1_o, 4_o\}$, $\{3_u\}$입니다. 첫째 호의 색을 $p$, 셋째 호의 색을 $r$로 두세요.
:::

:::hint
(5)의 (iv)에서는 $T$와 $W_1$의 교차점을 모두 바꾼 다이어그램을 견주어 보세요.
:::

:::proof
다이어그램의 군의 3의 (i)과 퀀들 색칠의 6에 의해, $\operatorname{Conj}(G)$-색칠은 호마다 정한 색으로서 교차점마다 (아래 가닥)의 조건 $\lambda(c_u) = \lambda(c_o)^{-\varepsilon_c}\lambda(\nu^{-1}(c_u))\lambda(c_o)^{\varepsilon_c}$를 만족하는 것이다. 아래에서 $G$는 아무 군이고, 색칠은 $\operatorname{Conj}(G)$-색칠이다.

**(1)** $F$의 코드는 O1− U2− O3+ U4+ O2− U1− O4+ U3+이므로 호는 $\{3_u, 1_o\}$, $\{2_u, 3_o\}$, $\{4_u, 2_o\}$, $\{1_u, 4_o\}$이다. 색을 차례로 $a$, $b$, $c$, $d$라 하면 교차점 1, 2, 3, 4의 조건은 차례로
$$
\begin{gathered}
d = aca^{-1}, \quad b = cac^{-1}, \\
a = b^{-1}db, \quad c = d^{-1}bd
\end{gathered}
$$
이다. 앞의 둘은 $b$, $d$를 $a$, $c$로 정한다. 셋째는 $ba = db$, 곧
$$
cac^{-1}a = aca^{-1}cac^{-1}
$$
이다. 이 등식의 양변의 오른쪽에 $ca^{-1}$을 곱하면
$$
cac^{-1}aca^{-1} = aca^{-1}c
$$
이고, 이것은 $bd = dc$, 곧 넷째이다. 따라서 색칠은 셋째 등식을 만족하는 쌍 $(a, c)$와 하나씩 대응하고, 다이어그램의 군의 7을 $u(\mathsf{a}) = 1_o$, $u(\mathsf{c}) = 2_o$로 쓴다.

**(2)** 네 다이어그램은 모두 매듭 다이어그램이다. [[dihedral-homomorphisms-and-colorings|이면체군으로 가는 준동형과 색칠]]의 4의 (i)에 의해 $D_n$으로 가는 준동형은 $|\operatorname{Fox}_n(D)| + n$개이다. [[tricoloring-examples|세잎매듭은 자명하지 않다]]의 2와 4에 의해 $|\operatorname{Fox}_n(D)|$는 $\bigcirc$와 $V$에서 $n$, $T$에서 $n \cdot \gcd(n, 3)$, $F$에서 $n \cdot \gcd(n, 5)$이다. $n = 3, 5$를 넣으면 표를 얻는다. 동형인 두 군에서 같은 군으로 가는 준동형의 개수는 같으므로 셋은 서로 동형이 아니다. $T$와 $F$의 군이 아벨군이면 [[abelianization-of-link-group|다이어그램의 군의 아벨화]]의 6에 의해 $\mathbb{Z} \cong \operatorname{KG}(\bigcirc)$와 동형이어야 하므로, 둘은 아벨군이 아니다.

**(3)** $V$의 호는 $\{2_u, 1_o, 2_o\}$와 $\{1_u\}$이다. 색을 $a$, $b$라 하면 교차점 1의 조건은 $b = a^{-1}aa = a$이고, 교차점 2의 조건은 $a = a^{-1}ba$인데 $b = a$이면 성립한다. 따라서 색칠은 상수 색칠뿐이고 $G$의 원소와 하나씩 대응한다. 다이어그램의 군의 7을 원소가 하나인 $S$와 $R = \emptyset$에 쓰면 $\operatorname{KG}(V)$는 랭크가 $1$인 자유군이고, 아벨군이다. 다이어그램의 군의 아벨화의 6에 의해 $\operatorname{ab}_V$가 동형사상이고, $V$의 성분은 하나이므로 $\operatorname{ab}_V$는 변의 생성원을 $1$로 보낸다.

**(4)** $H$의 호는 $\{2_u, 1_o\}$, $\{1_u, 2_o\}$이고 색을 $x$, $y$라 하면 조건은 $y = x^{-1}yx$와 $x = y^{-1}xy$, 곧 $xy = yx$이다. $V_H$의 호는 $\{1_o\}$, $\{1_u\}$이고 색을 $x$, $y$라 하면 조건은 $y = x^{-1}yx$, 곧 $xy = yx$이다. 다이어그램의 군의 7에 의해 두 군은 모두 $\langle x, y \mid xy = yx \rangle$와 동형이다. 이 군은 서로 교환되는 두 원소가 생성하므로 아벨군이고, 다이어그램의 군의 아벨화의 6과 2에 의해 $\mathbb{Z}^2$, 곧 $\mathbb{Z} \times \mathbb{Z}$와 동형이다. $H$와 $V_H$가 동치가 아니라는 것은 세잎매듭은 자명하지 않다의 5의 (v)이다. $\operatorname{KG}(\bigcirc\bigcirc)$는 다이어그램의 군의 5에 의해 랭크가 $2$인 자유군이다. 변마다 정한 두 색은 아무 조건 없이 고를 수 있으므로, 다이어그램의 군의 1에 의해 두 생성원을 $D_3$의 $r$와 $s$로 보내는 준동형이 있다. 이면체군의 7에 의해 $rs \ne sr$이므로 이 군은 아벨군이 아니고, 앞의 두 군과 동형이 아니다.

**(5)** 연결합의 코드는, $p$로 끝나게 읽은 낱말과 $q$로 끝나게 읽은 낱말을 이은 것이므로 진술과 같다.

(i) $V'$의 호는 $\{4_u, 3_o, 4_o\}$, $\{3_u\}$이고, (3)과 같은 까닭으로 색이 모두 같으므로 $\operatorname{KG}(V') \cong \mathbb{Z}$이다. $W_1$의 호는 $\{4_u, 3_o, 2_o\}$, $\{1_u\}$, $\{2_u, 1_o, 4_o\}$, $\{3_u\}$이다. 색을 차례로 $p$, $q$, $r$, $s$라 하면 교차점 1, 2, 3, 4의 조건은 차례로
$$
\begin{gathered}
q = r^{-1}pr, \quad r = p^{-1}qp, \\
s = prp^{-1}, \quad p = rsr^{-1}
\end{gathered}
$$
이다. 첫째와 셋째는 $q$, $s$를 $p$, $r$로 정한다. 둘째는 $pr = qp = r^{-1}prp$, 곧 $rpr = prp$이고, 넷째는 $pr = rs = rprp^{-1}$, 곧 $prp = rpr$이다. 따라서 색칠은 $prp = rpr$인 쌍 $(p, r)$와 하나씩 대응하고, 다이어그램의 군의 7에 의해 $\operatorname{KG}(W_1) \cong \langle x, y \mid xyx = yxy \rangle$이다. [[trefoil-group|세잎매듭의 군]]의 1과 4에 의해 이것은 $\operatorname{KG}(T)$와 동형이고 아벨군이 아니다.

(ii) $W_2$의 호는 $\{4_u, 1_o, 2_o\}$, $\{1_u\}$, $\{2_u, 3_o, 4_o\}$, $\{3_u\}$이다. 색을 차례로 $p$, $q$, $r$, $s$라 하면 조건은 차례로 $q = p^{-1}pp$, $r = p^{-1}qp$, $s = rrr^{-1}$, $p = rsr^{-1}$이다. 앞의 셋은 $q = p$, $r = p$, $s = r$이라는 말이고 넷째는 저절로 성립한다. 색칠은 상수 색칠뿐이므로 (3)과 같이 $\operatorname{KG}(W_2) \cong \mathbb{Z}$이다. [[group-is-invariant|군은 불변량이다]]의 2를 쓴다.

(iii) $W_1^{\times}$의 코드는 U2− O1− O2− U1− U4+ O3+ O4+ U3+이고, 호는 $\{2_u, 1_o, 2_o\}$, $\{1_u\}$, $\{4_u, 3_o, 4_o\}$, $\{3_u\}$이다. 색을 차례로 $p$, $q$, $r$, $s$라 하면 교차점 1, 2, 3, 4의 조건은 차례로 $q = ppp^{-1}$, $p = psp^{-1}$, $s = r^{-1}rr$, $r = r^{-1}qr$이다. 곧 $q = p$, $s = p$, $s = r$, $q = r$이고 색칠은 상수 색칠뿐이다. 따라서 $\operatorname{KG}(W_1^{\times}) \cong \mathbb{Z}$이다.

(iv) $T^{\times}$의 코드는 U1− O2− U3− O1− U2− O3−이다. 이름 $1$, $2$, $3$을 차례로 $3$, $1$, $2$로 바꾸고 O1−부터 읽으면 O1− U2− O3− U1− O2− U3−, 곧 $T^-$의 코드이다. 동형인 다이어그램은 동치이므로 군은 불변량이다의 1과 3에 의해 $\operatorname{KG}(T^{\times}) \cong \operatorname{KG}(T^-) \cong \operatorname{KG}(T)$이고, 이것은 아벨군이 아니다. (iii)에 의해 $\operatorname{KG}(W_1^{\times})$와 동형이 아니므로, 군은 불변량이다의 4에 의해 $W_1$과 $T$는 동치가 아니다.
:::

## 예시와 반례

:::example[8자 매듭의 군을 정오각형으로 보내기]
$D_5$에서 $a = s$, $c = rs$로 두고 (1)의 관계를 확인해 봅시다. 반사의 역원은 자기 자신이므로 왼쪽은 $c\,a\,c\,a = (ca)^2 = r^2$입니다. 오른쪽은 $a\,c\,a\,c\,a\,c = (ac)^3 = r^{-3}$입니다. $r^5 = e$이므로 두 값이 같습니다. $D_n$에서 같은 셈을 하면 $r^2 = r^{-3}$이 되어야 하므로 $n \mid 5$일 때만 됩니다. 정오각형이 나오는 까닭이 관계의 글자 수에 드러납니다.
:::

:::example[자른 변의 두 색]
$V$를 $1_o$에서 끊으면 $1_o$에서 나가는 토막의 색 $r$와 $2_o$로 들어오는 토막의 색 $p$를 따로 정할 수 있습니다. 교차점 1에서 $q = r^{-1}pr$이고 교차점 2에서 $r = p^{-1}qp$이므로 $prp = rpr$입니다. $p = r$로 이으면 이 조건은 저절로 성립하고 $V$의 색칠로 돌아갑니다. [[trefoil-group|세잎매듭의 군]]은 바로 이 관계로 정한 군이고 아벨군이 아니므로, 그 군에는 $p \ne r$인 해가 있습니다.
:::

:::counterexample[군이 정수의 덧셈군인 매듭 다이어그램이 여럿이다]
$\bigcirc$, $V$, $W_2$, $W_1^{\times}$의 군은 모두 $\mathbb{Z}$와 동형입니다. 이 가운데 $W_1^{\times}$는 $\bigcirc$와 동치가 아닙니다. 동치라면 교차점을 모두 바꾼 $W_1$과 $\bigcirc$도 동치여야 하는데, $\operatorname{KG}(W_1)$은 아벨군이 아닙니다. 그러므로 군이 $\mathbb{Z}$라는 것만 보고 매듭 다이어그램이 $\bigcirc$와 동치라고 말할 수 없습니다.
:::

## 확인 질문

:::check[$V$와 $\bigcirc$는 동치인가]
(3)에서 $\operatorname{KG}(V) \cong \operatorname{KG}(\bigcirc)$입니다. $V \sim \bigcirc$라고 결론지을 수 있나요?

**답.** 없습니다. 군이 동형이라는 것은 동치이기 위한 필요조건일 뿐입니다. 이 항목은 $V$와 $\bigcirc$가 동치인지 정하지 않습니다.
:::

:::check[교차점을 모두 바꾼 가상 세잎매듭]
군은 불변량이다의 (4)를 써서 $V$와 $\bigcirc$를 가를 수 있나요?

**답.** 없습니다. $V^{\times}$의 코드는 U1− U2− O1− O2−이고, 돌려 읽으면 O1− O2− U1− U2−, 곧 $V^-$입니다. 군은 $\operatorname{KG}(V^-) \cong \operatorname{KG}(V) \cong \mathbb{Z}$이고 $\operatorname{KG}(\bigcirc^{\times}) = \operatorname{KG}(\bigcirc)$도 $\mathbb{Z}$와 동형입니다.
:::

:::check[표에서 두 열이 모두 필요한 까닭]
(2)의 표에서 $D_3$으로 가는 준동형의 수만 세었다면 무엇을 알 수 없었을까요?

**답.** $F$와 $\bigcirc$의 수가 모두 $6$이므로 두 군이 다르다는 것을 알 수 없었습니다. $D_5$의 열에서는 거꾸로 $T$와 $\bigcirc$의 수가 같습니다.
:::
