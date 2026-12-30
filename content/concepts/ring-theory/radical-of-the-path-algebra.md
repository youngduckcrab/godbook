---
title: 경로 대수의 근기
title_en: The Radical of a Path Algebra
aliases: [화살표 아이디얼, 경로 대수의 제이컵슨 근기, arrow ideal, radical of a path algebra]
kind: theorem
field: ring-theory
msc: ["16G20", "16N20"]
level: undergrad
summary: 길이가 1 이상인 경로가 생성하는 부분공간이 화살표 아이디얼이고, 그것으로 나눈 몫은 꼭짓점의 개수만큼 체를 곱한 직곱이다. 화살표 아이디얼의 k제곱은 길이가 k 이상인 경로가 생성한다. 비순환 퀴버에서는 화살표 아이디얼이 경로 대수의 제이컵슨 근기이고, 순환이 있으면 더 클 수 있다. 경로 대수가 반단순인 것은 화살표가 없을 때이다.
requires: [field, polynomial-ring, direct-product-of-rings, first-isomorphism-theorem-for-rings, center-and-opposite-ring, left-module, homomorphism-of-left-modules, composition-series-of-a-left-module, jacobson-radical, semisimple-ring, radical-of-a-finite-dimensional-algebra, quiver, representation-of-a-quiver, path-in-a-quiver, path-algebra, representations-as-modules-over-the-path-algebra, path-algebra-examples]
sources:
  - ref: krause-quivers-reflection-functors
    loc: "11.1 The radical, Lemma 11.1.1, p.35–36"
    checked: original
    note: "출처는 대수가 아니라 표현의 근기를 다룬다. Rad X 는 i 에서 끝나는 화살표의 상의 합이고 rad X 는 극대 부분표현 전체의 교집합이며, Lemma 11.1.1 은 rad X ⊆ Rad X 이고 어떤 n ≥ 1 에서 Radⁿ X = 0 이면 같다는 것이다. 그 뒤의 글은 방향 있는 순환이 있으면 Rad X = X 이고 rad X = 0 인 단순표현 X 가 있다고 적는다. 이 항목의 (2)는 이것에 해당하는 경로 대수의 진술이고, 증명은 꼭짓점의 계수를 읽는 준동형과 멱영인 아이디얼로 한다. 같은 곳에서 비순환 퀴버의 가장 긴 경로의 길이가 n 이면 Radⁿ⁺¹ X = 0 이라고 적는다. (2)의 (ii)는 꼭짓점의 개수를 지수로 쓴다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 2.9, p.26; Example 2.14 의 2, p.27"
    checked: original
    note: "위삼각행렬의 대수의 기약표현이 대각성분을 읽는 1차원 표현들이고 근기가 대각성분이 모두 0 인 위삼각행렬 전체라고 적는다. 예시 '한 방향인 한 줄'은 이것을 경로 대수의 화살표 아이디얼로 적은 것이다. 출처의 근기는 모든 기약표현에서 0 으로 작용하는 원소의 집합이다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 거짓이던 직관 문장 하나와 너무 넓던 단원 글의 문장들을 좁혔다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]], $Q$는 [[quiver|퀴버]], $FQ$는 [[path-algebra|경로 대수]]이고 $n = |Q_0|$이다. $\varepsilon_i$, $p$-계수 $x_p$, 무한할 수 있는 기저는 경로 대수의 것이고, 비순환 퀴버는 [[path-in-a-quiver|퀴버의 경로]]의 것이다. 양쪽 아이디얼은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것, 아이디얼의 거듭제곱은 [[left-module|왼쪽 가군]]의 (9)의 것, $\operatorname{Jac}$는 [[jacobson-radical|제이컵슨 근기]], 반단순환은 [[semisimple-ring|반단순환]]의 것이다. $\mathsf{M}(V)$는 [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 것이고 $\mathsf{S}_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이다.

**화살표 아이디얼.** 모든 $i \in Q_0$에서 $\varepsilon_i$-계수가 $0$인 $x \in FQ$ 전체의 집합을 $\mathfrak{r}_Q$로 쓰고 $FQ$의 **화살표 아이디얼**(arrow ideal)이라 한다. 곧 $\mathfrak{r}_Q$는 길이가 $1$ 이상인 경로 전체를 기저로 갖는 부분공간이다. 아래에서 $\mathfrak{r} = \mathfrak{r}_Q$로 쓴다.

다음이 성립한다. $i, j \in Q_0$이다.

1. (화살표 아이디얼)
   - (i) $\mathfrak{r}$은 $FQ$의 양쪽 아이디얼이고, 모든 화살표를 원소로 갖는 양쪽 아이디얼은 모두 $\mathfrak{r}$을 포함한다. $i_1, \dots, i_n$이 $Q_0$의 나열이면, $x + \mathfrak{r}$을 $l$번째 성분이 $x$의 $\varepsilon_{i_l}$-계수인 원소로 보내는 함수는 $FQ/\mathfrak{r}$에서 $F$를 $n$개 곱한 [[direct-product-of-rings|직곱]]으로의 $F$-대수의 동형사상이다.
   - (ii) $k \ge 1$이면 $\mathfrak{r}^k$는 길이가 $k$ 이상인 경로 전체를 기저로 갖는 부분공간이다.
   - (iii) 벡터공간 $\mathfrak{r}/\mathfrak{r}^2$의 부분공간 $\{\varepsilon_j x \varepsilon_i + \mathfrak{r}^2 : x \in \mathfrak{r}\}$은 $i$에서 $j$로 가는 화살표 $a$의 $a + \mathfrak{r}^2$들을 기저로 갖는다. 따라서 그 차원은 $i$에서 $j$로 가는 화살표의 개수이다.
   - (iv) $V$가 $Q$의 표현이고 $k \ge 1$이면, $\mathfrak{r}^k$의 모든 원소가 $\mathsf{M}(V)$에 $0$으로 작용하는 것은 정확히 길이가 $k$ 이상인 모든 경로 $p$에서 $V_p$가 영사상일 때이다. 특히 $\mathfrak{r}$의 모든 원소는 $\mathsf{M}(\mathsf{S}_i)$에 $0$으로 작용한다.
   - (v) $\mathfrak{r}\varepsilon_i = \{x\varepsilon_i : x \in \mathfrak{r}\}$는 왼쪽 $FQ$-가군 $FQ\varepsilon_i$의 부분가군이고, $i$에서 시작하는 길이가 $1$ 이상인 경로 전체를 기저로 가지며, $FQ\varepsilon_i/\mathfrak{r}\varepsilon_i \cong \mathsf{M}(\mathsf{S}_i)$이다.
2. (제이컵슨 근기)
   - (i) 모든 퀴버 $Q$에서 $\operatorname{Jac}(FQ) \subseteq \mathfrak{r}$이다.
   - (ii) $Q$가 비순환 퀴버이면 $\mathfrak{r}^n = \{0\}$이고 $\operatorname{Jac}(FQ) = \mathfrak{r}$이다.
3. (유한 길이와 반단순)
   - (i) 왼쪽 $FQ$-가군 $FQ$가 [[composition-series-of-a-left-module|유한 길이]]인 것은 정확히 $Q$가 비순환 퀴버일 때이다.
   - (ii) $FQ$가 반단순환인 것은 정확히 $Q_1 = \emptyset$일 때이다.
4. (순환이 있으면 다를 수 있다) $Q$가 고리 퀴버이면 $\operatorname{Jac}(FQ) = \{0\}$이지만 $\mathfrak{r} \ne \{0\}$이다.
:::

:::english
$F$ is a field, $Q$ is a quiver, $FQ$ is its path algebra, and $n = |Q_0|$. The elements $\varepsilon_i$, the $p$-coefficients $x_p$ and possibly infinite bases are as in the item on path algebras, and acyclic quivers are as in the item on paths. Two-sided ideals are as in the item on the centre and the opposite ring, powers of ideals are as in (9) of the item on left modules, $\operatorname{Jac}$ is the Jacobson radical, and semisimple rings are as in the item on them. $\mathsf{M}(V)$ is as in the item on representations as modules over the path algebra, and $\mathsf{S}_i$ is as in the item on representations.

**The arrow ideal.** The set of all $x \in FQ$ whose $\varepsilon_i$-coefficient is $0$ for every $i \in Q_0$ is written $\mathfrak{r}_Q$ and called the **arrow ideal** of $FQ$. That is, $\mathfrak{r}_Q$ is the subspace with basis the set of all paths of length at least $1$. Below we write $\mathfrak{r} = \mathfrak{r}_Q$.

The following hold. Here $i, j \in Q_0$.

1. (The arrow ideal)
   - (i) $\mathfrak{r}$ is a two-sided ideal of $FQ$, and every two-sided ideal having all arrows as elements contains $\mathfrak{r}$. If $i_1, \dots, i_n$ is an enumeration of $Q_0$, the function sending $x + \mathfrak{r}$ to the element whose $l$-th component is the $\varepsilon_{i_l}$-coefficient of $x$ is an isomorphism of $F$-algebras from $FQ/\mathfrak{r}$ to the direct product of $n$ copies of $F$.
   - (ii) For $k \ge 1$, $\mathfrak{r}^k$ is the subspace with basis the set of all paths of length at least $k$.
   - (iii) The subspace $\{\varepsilon_j x \varepsilon_i + \mathfrak{r}^2 : x \in \mathfrak{r}\}$ of the vector space $\mathfrak{r}/\mathfrak{r}^2$ has as a basis the elements $a + \mathfrak{r}^2$ for the arrows $a$ from $i$ to $j$. Hence its dimension is the number of arrows from $i$ to $j$.
   - (iv) If $V$ is a representation of $Q$ and $k \ge 1$, every element of $\mathfrak{r}^k$ acts as $0$ on $\mathsf{M}(V)$ if and only if $V_p$ is the zero map for every path $p$ of length at least $k$. In particular every element of $\mathfrak{r}$ acts as $0$ on $\mathsf{M}(\mathsf{S}_i)$.
   - (v) $\mathfrak{r}\varepsilon_i = \{x\varepsilon_i : x \in \mathfrak{r}\}$ is a submodule of the left $FQ$-module $FQ\varepsilon_i$, it has as a basis the set of all paths of length at least $1$ starting at $i$, and $FQ\varepsilon_i/\mathfrak{r}\varepsilon_i \cong \mathsf{M}(\mathsf{S}_i)$.
2. (The Jacobson radical)
   - (i) $\operatorname{Jac}(FQ) \subseteq \mathfrak{r}$ for every quiver $Q$.
   - (ii) If $Q$ is acyclic, then $\mathfrak{r}^n = \{0\}$ and $\operatorname{Jac}(FQ) = \mathfrak{r}$.
3. (Finite length and semisimplicity)
   - (i) The left $FQ$-module $FQ$ has finite length if and only if $Q$ is acyclic.
   - (ii) $FQ$ is a semisimple ring if and only if $Q_1 = \emptyset$.
4. (With a cycle the two may differ) If $Q$ is the loop quiver, then $\operatorname{Jac}(FQ) = \{0\}$ but $\mathfrak{r} \ne \{0\}$.
:::

## 직관

경로 대수의 원소를 길이가 $0$인 부분과 길이가 $1$ 이상인 부분으로 나누어 봅시다. 경로를 이으면 길이가 더해지므로, 길이가 $1$ 이상인 부분은 무엇을 곱해도 그 안에 남습니다. 이것이 화살표 아이디얼입니다. 이것을 $0$으로 보면 화살표가 모두 사라지고 꼭짓점만 남아, 꼭짓점마다 체가 하나씩 있는 대수가 됩니다.

비순환 퀴버에서는 길이가 끝없이 커질 수 없습니다. 길이가 $1$ 이상인 경로를 $n$번 곱하면 남는 것이 없으므로 화살표 아이디얼은 멱영이고, 그래서 근기에 들어갑니다. 삼각행렬의 대수에서 대각선 위쪽만 있는 행렬들이 근기인 것과 같은 까닭입니다. 한 방향인 한 줄 퀴버에서는 실제로 같은 말입니다.

순환이 있으면 길이가 $1$ 이상인 경로를 아무리 곱해도 $0$이 되지 않을 수 있습니다. 고리 하나의 경로 대수는 다항식환이고, 화살표 아이디얼은 상수항이 $0$인 다항식 전체입니다. $1 - X$는 역원이 없으므로 $X$는 근기에 들지 않습니다.

(1)의 (iii)은 경로 대수에서 화살표를 세는 방법입니다. 길이가 $2$ 이상인 것을 버리면 화살표만 남고, 양쪽에서 $\varepsilon_j$와 $\varepsilon_i$를 곱하면 $i$에서 $j$로 가는 것만 남습니다.

## 증명

:::idea
$\varepsilon_i$-계수를 읽는 함수 $FQ \to F$는 대수 준동형이다. 이것으로 몫을 구하고, 근기의 원소의 $\varepsilon_i$-계수가 $0$이라는 것도 얻는다. 거꾸로 비순환이면 화살표 아이디얼의 원소가 모두 멱영이다. 순환이 있으면 길이가 아무리 큰 경로도 있어 $\mathfrak{r}^k$가 끝없이 줄어든다.
:::

:::hint
$\varepsilon_i$를 두 경로의 이어 붙이기로 쓰는 방법은 $\varepsilon_i\varepsilon_i$뿐이다. 그래서 $(xy)$의 $\varepsilon_i$-계수는 $x$와 $y$의 $\varepsilon_i$-계수의 곱이다.
:::

:::hint
$x \in \operatorname{Jac}(FQ)$의 $\varepsilon_i$-계수 $c$가 $0$이 아니면 $1 - c^{-1}x$의 $\varepsilon_i$-계수는 $0$이다. 이 원소가 왼쪽 역원을 가질 수 있는가?
:::

:::proof
$i \in Q_0$마다 $x$를 $\varepsilon_i$-계수로 보내는 함수를 $\gamma_i : FQ \to F$로 쓴다. $\gamma_i$는 선형이다. 경로의 길이는 이어 붙이면 더해지므로 $qp = \varepsilon_i$인 쌍은 $(\varepsilon_i, \varepsilon_i)$뿐이고, 따라서 $\gamma_i(xy) = \gamma_i(x)\gamma_i(y)$이다. $1 = \sum_{j \in Q_0} \varepsilon_j$이므로 $\gamma_i(1) = 1$이다. 곧 $\gamma_i$는 $F$-대수 준동형이다.

**(1)의 (i).** $x$를 $l$번째 성분이 $\gamma_{i_l}(x)$인 원소로 보내는 함수 $\gamma : FQ \to \prod_{l=1}^{n} F$는 [[direct-product-of-rings|환의 직곱]]의 (8)의 (iv)에 의해 환 준동형이고, 선형이며 $1$을 $1$로 보낸다. $\gamma\bigl(\sum_{l=1}^{n} \alpha_l\varepsilon_{i_l}\bigr) = (\alpha_1, \dots, \alpha_n)$이므로 전사이고, 핵은 $\mathfrak{r}$이다. 따라서 $\mathfrak{r}$은 양쪽 아이디얼이고 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)에 의해 말한 동형사상이 있다. 이 동형사상은 $\gamma$가 선형이므로 $F$-대수의 동형사상이다. $I$가 모든 화살표를 원소로 갖는 양쪽 아이디얼이면, 길이가 $1$ 이상인 경로는 화살표의 곱이므로([[path-algebra|경로 대수]]의 (1)의 (iv)) $I$에 속하고, $I$는 부분공간이므로 $\mathfrak{r} \subseteq I$이다.

**(1)의 (ii).** 길이가 $k$보다 작은 모든 경로에서 계수가 $0$인 $x$ 전체의 부분공간을 $R_k$라 하자. $R_1 = \mathfrak{r}$이다. $k$에 대한 귀납법으로 $\mathfrak{r}^k = R_k$를 보인다. $\mathfrak{r}^k = R_k$라 하면 $\mathfrak{r}^{k+1} = \mathfrak{r}^k\mathfrak{r}$의 원소는 $y \in R_k$, $z \in R_1$인 곱 $yz$의 유한 합이다. $yz$의 $r$-계수가 $0$이 아니면 $r = qp$이고 $q$의 길이가 $k$ 이상, $p$의 길이가 $1$ 이상인 경로가 있으므로 $r$의 길이는 $k + 1$ 이상이다. 따라서 $\mathfrak{r}^{k+1} \subseteq R_{k+1}$이다. 거꾸로 $r$이 길이가 $k + 1$ 이상인 경로이면 [[path-in-a-quiver|퀴버의 경로]]의 (1)의 (ii)에 의해 $r = qa$이고 $a$는 화살표, $q$의 길이는 $k$ 이상이다. $q \in R_k = \mathfrak{r}^k$이고 $a \in \mathfrak{r}$이므로 $r \in \mathfrak{r}^{k+1}$이다. 이런 $r$이 $R_{k+1}$의 기저이고 $\mathfrak{r}^{k+1}$은 부분공간이므로 $R_{k+1} \subseteq \mathfrak{r}^{k+1}$이다.

**(1)의 (iii).** $x \in \mathfrak{r}$이면 경로 대수의 (2)의 (i)에 의해 $\varepsilon_j x \varepsilon_i$는 $x$에서 $i$에서 $j$로 가는 길이가 $1$ 이상인 경로의 계수만 남긴 것이다. (ii)에 의해 길이가 $2$ 이상인 경로는 $\mathfrak{r}^2$에 속하므로, $\varepsilon_j x \varepsilon_i + \mathfrak{r}^2$은 $i$에서 $j$로 가는 화살표 $a$들에 대한 $\sum_a x_a (a + \mathfrak{r}^2)$과 같다. 거꾸로 이런 일차결합은 모두 나온다. $\sum_a c_a a \in \mathfrak{r}^2$이면 (ii)에 의해 길이가 $1$인 경로의 계수 $c_a$가 모두 $0$이므로 이들은 일차독립이다.

**(1)의 (iv).** 경로 $p$가 $\mathsf{M}(V)$에 $0$으로 작용하는 것은 $V_p$가 영사상인 것과 같다. $pv = \iota_{\mathsf{t}(p)}(V_p(v_{\mathsf{s}(p)}))$이고 $v_{\mathsf{s}(p)}$는 $V_{\mathsf{s}(p)}$의 아무 원소나 될 수 있기 때문이다([[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 (1)). $\mathfrak{r}^k$의 원소는 길이가 $k$ 이상인 경로의 일차결합이므로 앞의 문장이 나온다. $\mathsf{S}_i$에서는 모든 화살표가 영사상이므로 길이가 $1$ 이상인 모든 경로가 영사상을 준다.

**(1)의 (v).** $\mathfrak{r}$이 왼쪽 아이디얼이므로 $\mathfrak{r}\varepsilon_i$는 $FQ\varepsilon_i$의 부분가군이다. 경로 대수의 (2)의 (i)에 의해 $\mathfrak{r}\varepsilon_i$는 받침의 모든 경로가 $i$에서 시작하고 길이가 $1$ 이상인 원소 전체이다. $w \in \mathsf{M}(\mathsf{S}_i)$를 $i$-성분이 $1 \in F$인 원소라 하고 $\psi : FQ\varepsilon_i \to \mathsf{M}(\mathsf{S}_i)$를 $\psi(x) = xw$로 정하자. $\psi$는 $FQ$-준동형이다. $x \in FQ\varepsilon_i$이면 $x$는 $\varepsilon_i$와 $i$에서 시작하는 길이가 $1$ 이상인 경로의 일차결합이고, (iv)에 의해 뒤의 경로는 $0$으로 작용하므로 $\psi(x) = \gamma_i(x)w$이다. 따라서 $\psi$는 전사이고 핵은 $\mathfrak{r}\varepsilon_i$이다. [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (3)의 (ii)에 의해 $FQ\varepsilon_i/\mathfrak{r}\varepsilon_i \cong \mathsf{M}(\mathsf{S}_i)$이다.

**(2)의 (i).** $x \in \operatorname{Jac}(FQ)$이고 어떤 $i$에서 $c = \gamma_i(x) \ne 0$이라 하자. 근기의 정의에서 $r = c^{-1}1$로 두면 $u(1 - c^{-1}x) = 1$인 $u \in FQ$가 있다. $\gamma_i$를 쓰면 $\gamma_i(u)(1 - c^{-1}c) = 1$, 곧 $0 = 1$이 되어 모순이다. 따라서 모든 $i$에서 $\gamma_i(x) = 0$이고 $x \in \mathfrak{r}$이다.

**(2)의 (ii).** 퀴버의 경로의 (3)에 의해 모든 경로의 길이는 $n - 1$ 이하이므로 (1)의 (ii)에 의해 $\mathfrak{r}^n = \{0\}$이다. 따라서 $\mathfrak{r}$의 모든 원소 $x$에서 $x^n = 0$이고, [[jacobson-radical|제이컵슨 근기]]의 (4)에 의해 $\mathfrak{r} \subseteq \operatorname{Jac}(FQ)$이다. (i)과 합치면 같다.

**(3)의 (i).** $Q$가 비순환이면 $FQ$는 유한차원이므로 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (5)에 의해 유한 길이이다. $Q$가 비순환이 아니라 하고 $c$를 방향 있는 순환이라 하자. $k \ge 1$이면 $c$를 $k$번 이어 붙인 경로의 길이는 $k$ 이상이므로, 그것을 나누어 길이가 정확히 $k$인 경로를 얻는다. 이 경로는 $\mathfrak{r}^k$에 속하고 $\mathfrak{r}^{k+1}$에는 속하지 않는다. 따라서 모든 자연수 $m$에서
$$
\mathfrak{r}^{m+1} \subseteq \mathfrak{r}^{m} \subseteq \cdots \subseteq \mathfrak{r}^2 \subseteq \mathfrak{r}
$$
은 어느 이웃한 둘도 같지 않은 $FQ$의 부분가군의 열이다. $FQ$가 유한 길이이면 같은 항목의 (3)의 (ii)에 의해 $m$은 $FQ$의 길이 이하이어야 하므로 모순이다.

**(3)의 (ii).** $Q_1 = \emptyset$이면 [[path-algebra-examples|경로 대수의 예]]의 (1)에 의해 $FQ$는 $F$를 $n$개 곱한 직곱과 동형이고, [[semisimple-ring|반단순환]]의 (5)와 (3)에 의해 반단순환이다. 거꾸로 $FQ$가 반단순환이면 반단순환의 (1)에 의해 왼쪽 $FQ$-가군 $FQ$는 유한 길이이고, (i)에 의해 $Q$는 비순환이다. 그러면 $FQ$는 유한차원이고 [[radical-of-a-finite-dimensional-algebra|유한차원 대수의 근기]]의 (3)과 이 항목의 (2)의 (ii)에 의해 $\mathfrak{r} = \operatorname{Jac}(FQ) = \{0\}$이다. 화살표는 $\mathfrak{r}$의 $0$이 아닌 원소이므로 $Q_1 = \emptyset$이다.

**(4).** 경로 대수의 예의 (2)에 의해 $FQ$는 [[polynomial-ring|다항식환]] $F[X]$와 동형인 환이다. 근기의 정의는 환의 연산만 쓰므로 환 동형사상은 근기를 근기로 보내고, 제이컵슨 근기의 (5)의 (iii)에 의해 $\operatorname{Jac}(F[X]) = \{0\}$이므로 $\operatorname{Jac}(FQ) = \{0\}$이다. 고리 $a$는 $\mathfrak{r}$의 $0$이 아닌 원소이다.
:::

## 예시와 반례

:::example[크로네커 퀴버]
$a, b : 1 \to 2$이면 $\mathfrak{r}$은 $a$와 $b$가 생성하는 $2$차원 부분공간이고 $\mathfrak{r}^2 = \{0\}$입니다. $\operatorname{Jac}(FQ) = \mathfrak{r}$이고 $FQ/\mathfrak{r} \cong F \times F$입니다. (1)의 (iii)에서 $i = 1$, $j = 2$이면 차원이 $2$, 나머지 세 쌍에서는 $0$입니다.
:::

:::example[한 방향인 한 줄]
화살표가 $k + 1 \to k$인 한 줄 퀴버에서 $j$에서 $i$로 가는 경로를 $E_{i,j}$로 보내면, $\mathfrak{r}$은 대각성분이 모두 $0$인 위삼각행렬 전체로 갑니다. $\mathfrak{r}^k$는 $j - i \ge k$인 $E_{i,j}$들이 생성합니다. $n \ge 2$이면 $\mathfrak{r}^{n-1}$은 $E_{1,n}$이 생성하고 $\mathfrak{r}^n = \{0\}$이므로, (2)의 (ii)의 지수 $n$을 더 줄일 수 없는 퀴버가 있습니다.
:::

:::counterexample[순환이 있어도 근기가 0 이 아닐 수 있다]
꼭짓점이 $1$, $2$이고 화살표가 고리 $a : 1 \to 1$과 $b : 1 \to 2$인 퀴버를 봅시다. $L$을 $1$에서 $2$로 가는 경로 $b, ba, baa, \dots$가 생성하는 부분공간이라 하면 $L$은 양쪽 아이디얼이고, $2$에서 나가는 화살표가 없으므로 $L$의 두 원소의 곱은 $0$입니다. 따라서 $\{0\} \ne L \subseteq \operatorname{Jac}(FQ)$입니다. 한편 $a$는 $\mathfrak{r}$에 속하지만 $\operatorname{Jac}(FQ)$에는 속하지 않습니다. $1$에서 시작하고 $1$에서 끝나는 경로만 보면 고리 퀴버와 같아서 $1 - a$가 왼쪽 역원을 갖지 않기 때문입니다.
:::

:::counterexample[대수의 동형사상이 화살표 아이디얼을 옮기지 않을 수 있다]
고리 퀴버의 경로 대수를 $F[X]$로 보면, $X$를 $X + 1$로 보내는 동형사상 $F[X] \to F[X]$는 $\mathfrak{r} = XF[X]$를 $(X + 1)F[X]$로 보냅니다. 두 아이디얼은 다릅니다. 근기는 환의 연산만으로 정해지지만 화살표 아이디얼은 퀴버를 알아야 정해집니다. 비순환이면 둘이 같으므로 이런 일이 없습니다.
:::

## 확인 질문

:::check[비순환 퀴버에서 FQ/𝔯 의 차원은 무엇을 셀까요?]
꼭짓점의 개수입니다. $\mathfrak{r}/\mathfrak{r}^2$의 차원은 화살표의 개수입니다. 비순환이면 $\mathfrak{r}$이 근기이므로 두 수는 환 $FQ$와 $F$의 작용만 알아도 구할 수 있습니다.
:::

:::check[𝔯 의 원소 x 에서 1 − x 는 언제나 가역원일까요?]
비순환이면 그렇습니다. $x^n = 0$이므로 $1 + x + \cdots + x^{n-1}$이 역원입니다. 고리 퀴버에서는 $1 - a$가 가역원이 아닙니다.
:::
