---
title: 유한차원 대수의 근기
title_en: The Radical of a Finite-Dimensional Algebra
aliases: [유한차원 대수의 제이컵슨 근기, 가장 큰 멱영 아이디얼, 반단순 대수의 판정, 단순가군의 차원의 제곱의 합, radical of a finite-dimensional algebra, largest nilpotent ideal]
kind: theorem
field: ring-theory
msc: ["16P10", "16N20"]
level: undergrad
summary: 체 위의 유한차원 대수에서 제이컵슨 근기는 가장 큰 멱영 아이디얼이다. 대수가 반단순인 것은 0이 아닌 멱영 아이디얼이 없는 것과 같다. 대수적으로 닫힌 체 위에서는 단순가군의 차원의 제곱의 합이 대수의 차원에서 근기의 차원을 뺀 것이다.
requires: [field, center-and-opposite-ring, division-ring, matrix-ring-over-a-ring, direct-product-of-rings, dimension-over-a-field, algebraically-closed-field, jacobson-radical, radical-and-simple-modules, rings-with-the-minimal-condition, left-finite-length-rings, left-module, endomorphism-ring-of-a-left-module, composition-series-of-a-left-module, simple-left-module, semisimple-module, semisimple-ring, artin-wedderburn-theorem, ideals-and-center-of-a-semisimple-ring, quaternion]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "2.5절, Definition 2.9, Proposition 2.10, 2.11, Theorem 2.12, Corollary 2.13, p.26; Example 2.14 의 2, Definition 2.15, Proposition 2.16, p.27"
    checked: original
    note: "출처는 모든 기약 표현에 0 으로 작용하는 원소의 집합으로 근기를 정의하고, 그것이 가장 큰 멱영 아이디얼이라는 것, 근기로 나눈 몫의 구조, 차원의 제곱의 합에 관한 부등식, 반단순이라는 조건의 여러 꼴을 증명한다. (1)–(4)에 해당한다. 출처는 바탕 체를 대수적으로 닫힌 체로 두고, 이 항목은 (4) 말고는 임의의 체에서 진술한다. (1)의 J 의 거듭제곱의 차원이 하나 이상씩 줄어든다는 논증은 나카야마 보조정리로 쓴 것이고, 출처는 정칙 표현의 조성열을 쓴다. 예시 '$2 \\times 2$ 위삼각행렬의 대수'는 Example 2.14 의 2 에서 크기가 2 인 경우이다."
  - ref: bresar-shulman-frobenius-theorem
    loc: "3절 앞부분의 기호, p.3"
    checked: original
    note: "출처는 유한차원 대수의 근기를 하나뿐인 극대 멱영 아이디얼로 설명한다. (1)의 (ii)의 마지막 문장에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $A$가 유한차원 $k$-대수라 하자. $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)의 것이고, $\dim_k$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. $J = \operatorname{Jac}(A)$를 [[jacobson-radical|제이컵슨 근기]]라 하자. $J$는 부분공간이다. 멱영 아이디얼은 [[rings-with-the-minimal-condition|극소 조건과 근기]]의 것, 단순가군과 중복도는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것, 극대 왼쪽 아이디얼은 [[simple-left-module|단순가군]]의 것이다. [[left-module|왼쪽 가군]]의 (10)에 의해 유한생성 왼쪽 $A$-가군은 유한차원인 왼쪽 $A$-가군과 같다.

$A$는 왼쪽 $A$-가군으로 유한 길이이므로 [[left-finite-length-rings|왼쪽 유한 길이인 환과 가군]]의 (1)–(5)와 극소 조건과 근기 항목의 (1)–(5)가 모두 성립한다. 나아가 다음이 성립한다.

1. (근기의 여러 모습) $d = \dim_k A$라 하자.
   - (i) $J^d = \{0\}$이다.
   - (ii) $L$이 $A$의 왼쪽 아이디얼이거나 오른쪽 아이디얼이라 하자. $L \subseteq J$인 것, $L$이 멱영인 것, $L$의 모든 원소가 멱영인 것은 서로 동치이다. 따라서 $J$는 가장 큰 멱영 양쪽 아이디얼이다.
   - (iii) $x \in A$에 대하여 $x \in J$인 것, 모든 극대 왼쪽 아이디얼이 $x$를 원소로 갖는 것, 모든 단순 왼쪽 $A$-가군에 $x$가 $0$으로 작용하는 것은 서로 동치이다.
2. (근기로 나눈 몫) $S_1, \dots, S_r$이 어느 둘도 동형이 아닌 단순 왼쪽 $A$-가군이고 모든 단순 왼쪽 $A$-가군이 이 가운데 하나와 동형이라 하자. $n_i = [A/J : S_i]$, $D_i = \operatorname{End}_A(S_i)^{\mathrm{op}}$([[endomorphism-ring-of-a-left-module|자기준동형환]]의 반대환)라 하면 $n_i \ge 1$이고 $D_i$는 $k$ 위의 유한차원 [[division-ring|나눗셈대수]]이며, $k$-대수로서
   $$
   A/J \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i)
   $$
   이고
   $$
   \begin{aligned}
   \dim_k A &= \dim_k J \\
   &\quad + \sum_{i=1}^{r} n_i^2 \dim_k D_i
   \end{aligned}
   $$
   이다.
3. (반단순 대수의 판정) 다음은 서로 동치이다.
   - (가) $A$는 [[semisimple-ring|반단순 대수]]이다.
   - (나) $J = \{0\}$이다.
   - (다) $A$의 멱영인 양쪽 아이디얼은 $\{0\}$뿐이다.
   - (라) 모든 유한차원 왼쪽 $A$-가군은 [[semisimple-module|반단순가군]]이다.
4. (대수적으로 닫힌 체) $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $S_1, \dots, S_r$이 (2)의 것이라 하자. 그러면
   $$
   \begin{aligned}
   &\sum_{i=1}^{r} (\dim_k S_i)^2 \\
   &\quad = \dim_k A - \dim_k J \\
   &\quad \le \dim_k A
   \end{aligned}
   $$
   이고, 등호가 성립하는 것은 정확히 $A$가 반단순 대수일 때이다.
5. (가환인 대수) $A$가 가환환이라 하자.
   - (i) $J$는 $A$의 멱영인 원소 전체의 집합이다. 따라서 $A$가 반단순 대수인 것은 정확히 $A$의 멱영인 원소가 $0$뿐일 때이다.
   - (ii) $k$가 대수적으로 닫힌 체이면, $A$가 반단순 대수인 것은 정확히 $A$가 $k$-대수로서 $k$를 $\dim_k A$개 곱한 [[direct-product-of-rings|직곱]] $k \times \cdots \times k$와 동형일 때이다.
:::

:::english
Let $k$ be a field and $A$ a finite-dimensional $k$-algebra. The conventions on $k$-algebras are those of (6) of the entry on the center and the opposite ring, and $\dim_k$ is the dimension over a field. Let $J = \operatorname{Jac}(A)$ be the Jacobson radical. $J$ is a subspace. Nilpotent ideals are those of the entry on the minimal condition and the radical, simple modules and multiplicities are those of the entry on composition series of a left module, and maximal left ideals are those of the entry on simple modules. By (10) of the entry on left modules, the finitely generated left $A$-modules are the same as the finite-dimensional left $A$-modules.

Since $A$ has finite length as a left $A$-module, (1)–(5) of the entry on rings of finite left length and (1)–(5) of the entry on the minimal condition and the radical all hold. Moreover the following hold.

1. (Descriptions of the radical) Let $d = \dim_k A$.
   - (i) $J^d = \{0\}$.
   - (ii) Let $L$ be a left ideal or a right ideal of $A$. The conditions that $L \subseteq J$, that $L$ is nilpotent, and that every element of $L$ is nilpotent are equivalent. Hence $J$ is the largest nilpotent two-sided ideal.
   - (iii) For $x \in A$, the conditions that $x \in J$, that every maximal left ideal contains $x$, and that $x$ acts as $0$ on every simple left $A$-module are equivalent.
2. (The quotient by the radical) Let $S_1, \dots, S_r$ be simple left $A$-modules, no two of them isomorphic, such that every simple left $A$-module is isomorphic to one of them. Put $n_i = [A/J : S_i]$ and $D_i = \operatorname{End}_A(S_i)^{\mathrm{op}}$ (the opposite of the endomorphism ring). Then $n_i \ge 1$, $D_i$ is a finite-dimensional division algebra over $k$, as $k$-algebras
   $$
   A/J \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i),
   $$
   and
   $$
   \begin{aligned}
   \dim_k A &= \dim_k J \\
   &\quad + \sum_{i=1}^{r} n_i^2 \dim_k D_i.
   \end{aligned}
   $$
3. (Criteria for semisimple algebras) The following are equivalent.
   - (가) $A$ is a semisimple algebra.
   - (나) $J = \{0\}$.
   - (다) The only nilpotent two-sided ideal of $A$ is $\{0\}$.
   - (라) Every finite-dimensional left $A$-module is semisimple.
4. (Algebraically closed fields) Let $k$ be an algebraically closed field and $S_1, \dots, S_r$ as in (2). Then
   $$
   \begin{aligned}
   &\sum_{i=1}^{r} (\dim_k S_i)^2 \\
   &\quad = \dim_k A - \dim_k J \\
   &\quad \le \dim_k A,
   \end{aligned}
   $$
   and equality holds exactly when $A$ is a semisimple algebra.
5. (Commutative algebras) Suppose that $A$ is commutative.
   - (i) $J$ is the set of all nilpotent elements of $A$. Hence $A$ is a semisimple algebra exactly when the only nilpotent element of $A$ is $0$.
   - (ii) If $k$ is algebraically closed, then $A$ is a semisimple algebra exactly when $A$ is isomorphic as a $k$-algebra to the direct product $k \times \cdots \times k$ of $\dim_k A$ copies of $k$.
:::

## 직관

유한차원 대수에서는 길이나 두 조건을 따질 필요가 없습니다. 아이디얼이 부분공간이므로 차원만 보아도 끝없이 작아지거나 커지는 열이 없기 때문입니다. 그래서 앞에서 얻은 결과를 모두 쓸 수 있고, 근기는 멱영 아이디얼 가운데 가장 큰 것이라는 간단한 모습이 됩니다.

반단순인지 알아보는 방법도 둘로 정리됩니다. 하나는 (3)의 (다)처럼 멱영 아이디얼을 찾는 것입니다. $0$이 아닌 멱영 아이디얼을 하나 찾으면 반단순이 아닙니다. 다른 하나는 (4)처럼 단순가군을 모아 차원의 제곱을 더하는 것입니다. 대수적으로 닫힌 체 위에서 합이 $\dim_k A$가 되면 반단순이고, 모자란 만큼이 근기의 차원입니다.

## 증명

:::idea
$J^i \ne \{0\}$이면 나카야마 보조정리에 의해 $J^{i+1} = JJ^i$는 $J^i$보다 작다. 차원은 $d$번보다 많이 줄어들 수 없다. 나머지는 앞의 두 항목을 $A$에 쓰고 차원을 센 것이다.
:::

:::hint
(4)에서 $A$의 단순가군과 $A/J$의 단순가군은 같다. $A/J$는 반단순 대수이고 $\dim_k A/J = \dim_k A - \dim_k J$이다.
:::

:::proof
$A$가 유한 길이라는 것은 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (5)이고, $J$가 부분공간이라는 것은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)의 (iv)이다.

**1의 증명.** (i) $J^0 = A$라 하고 $i \ge 0$, $J^i \ne \{0\}$이라 하자. $J^i$는 유한차원이므로 유한생성 왼쪽 $A$-가군이고, [[radical-and-simple-modules|근기와 단순가군, 나카야마 보조정리]]의 (4)의 (i)에 의해 $J^{i+1} = JJ^i \ne J^i$이다. $J^{i+1} \subseteq J^i$이므로 $\dim_k J^{i+1} \le \dim_k J^i - 1$이다. 만일 $J^d \ne \{0\}$이면 $J^0, \dots, J^{d-1}$도 모두 $\{0\}$이 아니므로 $\dim_k J^d \le d - d = 0$이 되어 모순이다.

(ii) 동치는 [[rings-with-the-minimal-condition|극소 조건과 근기]]의 (1)의 (ii)이다. $J$ 자신이 멱영이고 모든 멱영 양쪽 아이디얼을 포함한다. (iii)은 같은 항목의 (4)의 (iii)이다.

**2의 증명.** $J \ne A$이므로 $A/J$는 유한차원 $k$-대수이다. $S_1, \dots, S_r$은 $A/J$의 단순가군의 종류를 하나씩 모두 담고, 중복도와 자기준동형환은 $A$-가군으로 보나 $A/J$-가군으로 보나 같다([[left-finite-length-rings|왼쪽 유한 길이인 환과 가군]]의 (3)과 그 증명에서 쓴 두 사실이다). $A/J$에 [[artin-wedderburn-theorem|아르틴–웨더번 정리]]의 (3)의 (i)과 (ii)를 쓰면 $k$-대수의 동형과 $\dim_k A/J = \sum_{i=1}^{r} n_i^2 \dim_k D_i$를 얻는다. $\dim_k A = \dim_k J + \dim_k A/J$이다.

**3의 증명.** (가)와 (나)가 같다는 것은 극소 조건과 근기 항목의 (3)이다. (1)의 (ii)에 의해 멱영인 양쪽 아이디얼은 정확히 $J$에 포함되는 양쪽 아이디얼이므로 (나)와 (다)가 같다. (가)와 (라)가 같다는 것은 [[semisimple-ring|반단순환]]의 (1)이다.

**4의 증명.** $S_1, \dots, S_r$은 유한차원 반단순 $k$-대수 $A/J$의 단순가군의 종류를 하나씩 모두 담으므로, [[ideals-and-center-of-a-semisimple-ring|반단순환의 아이디얼과 중심]]의 (4)의 (i)에 의해 $\sum_{i=1}^{r} (\dim_k S_i)^2 = \dim_k A/J = \dim_k A - \dim_k J$이다. 등호는 $\dim_k J = 0$일 때, 곧 $J = \{0\}$일 때 성립하므로 (3)을 쓴다.

**5의 증명.** (i) $J$의 원소는 (1)의 (ii)에 의해 멱영이다. $x \in A$가 멱영이고 $x^n = 0$이면 $A$가 가환환이므로 $(ax)^n = a^nx^n = 0$이다. 곧 아이디얼 $Ax$의 모든 원소가 멱영이므로 $x \in Ax \subseteq J$이다. 둘째 문장은 (3)이다.

(ii) $A$가 반단순 대수이면 아르틴–웨더번 정리의 (3)의 (iii)에 의해 $A \cong \prod_{i=1}^{r} M_{n_i \times n_i}(k)$이다. $A$가 가환환이므로 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (2)의 (iii)에 의해 모든 $n_i = 1$이고 $r = \dim_k A$이다. 거꾸로 체 $k$의 직곱은 반단순환의 (3)의 (ii)와 (5)에 의해 반단순환이다.
:::

## 예시와 반례

:::example[$2 \times 2$ 위삼각행렬의 대수]
$k$가 체이고 $A$가 $2 \times 2$ 위삼각행렬 전체의 대수라 합시다. $\dim_k A = 3$이고 $kE_{1,2}$는 $E_{1,2}E_{1,2} = O$이므로 멱영인 양쪽 아이디얼입니다. $A/kE_{1,2} \cong k \times k$는 반단순이므로 $J = kE_{1,2}$입니다. 단순가군은 두 종류이고 모두 $1$차원이며, $1^2 + 1^2 = 3 - 1$입니다.
:::

:::counterexample[대수적으로 닫힌 체가 아니면 (4)의 등식은 성립하지 않는다]
[[quaternion|사원수]]의 환 $\mathbf{H}$는 $\mathbb{R}$ 위의 $4$차원 나눗셈대수이므로 반단순이고 $J = \{0\}$입니다. 단순가군은 $\mathbf{H}$ 하나이고 $4$차원이므로 $(\dim_{\mathbb{R}} S_1)^2 = 16 \ne 4$입니다. (2)의 식으로는 $n_1 = 1$, $\dim_{\mathbb{R}} D_1 = 4$이고 $4 = 0 + 1 \cdot 4$입니다.
:::

:::counterexample[대수적으로 닫힌 체가 아니면 (5)의 (ii)는 성립하지 않는다]
$\mathbb{C}$는 $\mathbb{R}$ 위의 $2$차원 가환 대수이고 체이므로 반단순입니다. 그러나 $\mathbb{R} \times \mathbb{R}$에서는 $(1, 0)(0, 1) = 0$이므로 $\mathbb{C}$와 동형이 아닙니다.
:::

## 확인 질문

:::check[차원이 $1$인 $k$-대수의 근기는 무엇인가?]
$\{0\}$입니다. (1)의 (i)에서 $d = 1$이므로 $J = J^1 = \{0\}$입니다. 이때 $A = k$입니다.
:::

:::check[$k$가 대수적으로 닫힌 체이고 $\dim_k A = 5$인 반단순 대수 $A$의 단순가군의 차원은 어떻게 되는가?]
차원의 제곱의 합이 $5$이므로 $1, 1, 1, 1, 1$이거나 $1, 2$입니다. 앞의 것은 $k$를 다섯 개 곱한 것이고 뒤의 것은 $k \times M_{2 \times 2}(k)$입니다.
:::
