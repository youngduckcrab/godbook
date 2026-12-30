---
title: 경로 대수
title_en: Path Algebra of a Quiver
aliases: [퀴버의 경로 대수, 꼭짓점의 멱등원, path algebra, quiver algebra, vertex idempotent]
kind: definition
field: ring-theory
msc: ["16G20", "16S99"]
level: undergrad
summary: 퀴버의 경로 대수는 경로 전체를 기저로 하고 이어지는 두 경로의 곱을 이어 붙인 경로로, 이어지지 않는 두 경로의 곱을 0으로 정한 대수이다. 길이가 0인 경로들은 합이 1인 직교하는 멱등원이다. 경로 대수가 유한차원인 것은 퀴버가 비순환일 때이다. 경로 대수에서 다른 대수로 가는 준동형은 꼭짓점과 화살표의 상으로 정해지고, 반대 퀴버의 경로 대수는 반대환이다.
requires: [field, basis-over-a-field, dimension-over-a-field, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, tensor-algebra, center-and-opposite-ring, left-module, direct-sum-of-left-modules, quiver, path-in-a-quiver]
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 1.31, Remark 1.32, p.13; Problem 1.33, p.13–14"
    checked: original
    note: "Definition 1.31 은 경로 전체를 기저로 하는 대수로 정의하고, 곱 ab 는 b 를 먼저 지나고 a 를 지나는 경로, 이어지지 않으면 0 이다. 읽는 순서가 이 항목과 같다. Remark 1.32 는 유한 퀴버에서 길이 0 인 경로의 합이 1 이라는 것이다. Problem 1.33 은 꼭짓점과 화살표가 경로 대수를 생성하고 관계식 셋이 정의 관계식임을 보이라는 문제이고 풀이는 없다. (5)는 그 내용을 대수 준동형의 보편 성질로 적은 것이다. 출처의 정의는 기저가 무한집합일 수 있는 공간을 그대로 쓰고, 이 항목은 받침이 유한한 함수로 만든다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 거짓이던 직관 문장 하나와 너무 넓던 단원 글의 문장들을 좁혔다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이다. 고리와 반대 퀴버 $Q^{\mathrm{op}}$는 그 항목의 것이고, 경로, 시작점 $\mathsf{s}(p)$와 끝점 $\mathsf{t}(p)$, 길이가 $0$인 경로 $\varepsilon_i$, 이어 붙인 경로 $qp$, $\operatorname{Path}_Q(i, j)$, 비순환 퀴버, $p^{\mathrm{op}}$는 [[path-in-a-quiver|퀴버의 경로]]의 것이다. $F$-대수, 구조 사상, 대수 준동형, 유한 곱은 [[tensor-algebra|텐서 대수]]의 것이고, 왼쪽 아이디얼, 멱등원, 반대환은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. 집합 $X$에서 $F$로의 함수 전체의 벡터공간 $F^X$는 [[function-space-on-a-finite-set|함수의 공간]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**경로 대수.** $Q$의 경로 전체의 집합을 $\operatorname{Path}_Q$로 쓴다. 함수 $x : \operatorname{Path}_Q \to F$의 $p$에서의 값을 $x_p$로 쓰고 $x$의 **$p$-계수**라 하며, $x_p \ne 0$인 경로 $p$ 전체의 집합을 $x$의 받침이라 한다. 받침이 유한집합인 함수 $\operatorname{Path}_Q \to F$ 전체의 집합을 $FQ$로 쓴다. 경로 $p$에 대하여, $p$-계수가 $1$이고 나머지 계수가 모두 $0$인 $FQ$의 원소를 다시 $p$로 쓴다. $x, y \in FQ$의 곱 $xy$를 모든 경로 $r$에서
$$
\begin{aligned}
(xy)_r &= \sum_{(q, p) \in D(r)} x_q\,y_p, \\
D(r) &= \{(q, p) : \mathsf{s}(q) = \mathsf{t}(p),\ qp = r\}
\end{aligned}
$$
인 함수로 정한다. 아래 증명에서 보듯 $D(r)$은 유한집합이고 $xy \in FQ$이다. 이 곱셈을 가진 $FQ$를 $Q$의 $F$ 위의 **경로 대수**(path algebra)라 한다.

**무한할 수 있는 기저.** $FQ$는 유한차원이 아닐 수 있다. 벡터공간 $V$의 부분집합 $B$에 대하여, 모든 $v \in V$마다 $B$의 유한 부분집합 $B'$과 모든 값이 $0$이 아닌 함수 $c : B' \to F$로서 $v = \sum_{b \in B'} c(b)\,b$인 것이 정확히 한 쌍 있을 때 $B$를 $V$의 **기저**라 한다. $B$가 유한집합이면 이것은 $B$의 원소를 한 번씩 늘어놓은 열이 [[basis-over-a-field|체 위의 기저]]라는 것과 같다.

다음이 성립한다. $p$, $q$는 경로이고 $i, j \in Q_0$이다.

1. (대수)
   - (i) $FQ$는 $F^{\operatorname{Path}_Q}$의 부분공간이고 $\operatorname{Path}_Q$는 $FQ$의 기저이다. $S$가 $x \in FQ$의 받침을 포함하는 유한집합이면 $x = \sum_{p \in S} x_p\,p$이다. $W$가 $F$ 위의 벡터공간이고 $w : \operatorname{Path}_Q \to W$가 함수이면, 모든 경로 $p$에서 $T(p) = w(p)$인 선형사상 $T : FQ \to W$가 정확히 하나 있다.
   - (ii) $FQ$에서 $p$와 $q$의 곱은, $\mathsf{s}(q) = \mathsf{t}(p)$이면 이어 붙인 경로 $qp$이고 $\mathsf{s}(q) \ne \mathsf{t}(p)$이면 $0$이다. 곱셈은 두 변수에 대하여 각각 선형이다.
   - (iii) $FQ$는 단위원이 $\sum_{i \in Q_0} \varepsilon_i$이고 $c$를 $c1$로 보내는 함수를 구조 사상으로 하는 $F$-대수이다.
   - (iv) $k \ge 1$이고 $a_k \cdots a_1$이 경로이면, 그것은 $FQ$의 원소 $a_k, \dots, a_1$의 이 순서의 유한 곱과 같다. 모든 화살표 $a$에서 $\varepsilon_{\mathsf{t}(a)}\,a = a = a\,\varepsilon_{\mathsf{s}(a)}$이다.
2. (꼭짓점의 멱등원)
   - (i) $\varepsilon_i\varepsilon_i = \varepsilon_i \ne 0$이고, $i \ne j$이면 $\varepsilon_i\varepsilon_j = 0$이다. $x \in FQ$이면 $x\varepsilon_i$는 $x$에서 $i$에서 시작하는 경로의 계수만, $\varepsilon_j x$는 $j$에서 끝나는 경로의 계수만 남기고 나머지 계수를 $0$으로 바꾼 것이다.
   - (ii) $FQ\varepsilon_i$는 $FQ$의 왼쪽 아이디얼이고 $i$에서 시작하는 경로 전체를 기저로 갖는다. $\varepsilon_j FQ\varepsilon_i = \{\varepsilon_j x \varepsilon_i : x \in FQ\}$는 $\operatorname{Path}_Q(i, j)$를 기저로 갖는다. $i_1, \dots, i_n$이 $Q_0$의 나열이면 왼쪽 $FQ$-가군 $FQ$는 $FQ\varepsilon_{i_1}, \dots, FQ\varepsilon_{i_n}$의 [[direct-sum-of-left-modules|내부 직합]]이다.
   - (iii) $Q$가 비순환 퀴버이면 $\varepsilon_i FQ\varepsilon_i = \{c\,\varepsilon_i : c \in F\}$이다.
3. (차원) $FQ$가 [[dimension-over-a-field|유한차원]]인 것은 정확히 $Q$가 비순환 퀴버일 때이다. 이때 $\dim_F FQ = |\operatorname{Path}_Q|$이고 $\dim_F \varepsilon_j FQ\varepsilon_i = |\operatorname{Path}_Q(i, j)|$이다.
4. (가환환) $FQ$가 가환환인 것은 정확히, $Q$의 모든 화살표가 고리이고 서로 다른 두 화살표의 시작점이 다를 때이다.
5. (보편 성질) $A$가 $F$-대수이고, $i \in Q_0$마다 $e_i \in A$가, $a \in Q_1$마다 $x_a \in A$가 정해져 있으며 다음 세 조건이 성립한다고 하자.
   - (가) $\sum_{i \in Q_0} e_i = 1$이다.
   - (나) 모든 $i$에서 $e_ie_i = e_i$이고, $i \ne j$이면 $e_ie_j = 0$이다.
   - (다) 모든 $a \in Q_1$에서 $e_{\mathsf{t}(a)}x_a = x_a = x_a e_{\mathsf{s}(a)}$이다.

   그러면 모든 $i$에서 $\Theta(\varepsilon_i) = e_i$이고 모든 $a$에서 $\Theta(a) = x_a$인 $F$-대수 준동형 $\Theta : FQ \to A$가 정확히 하나 있다. 길이가 $1$ 이상인 경로에서 $\Theta(a_k \cdots a_1) = x_{a_k} \cdots x_{a_1}$이다.
6. (반대 퀴버) 모든 경로 $p$를 $p^{\mathrm{op}}$로 보내는 선형사상 $FQ \to F(Q^{\mathrm{op}})$는 $F$-대수의 동형사상 $(FQ)^{\mathrm{op}} \to F(Q^{\mathrm{op}})$이다.
:::

:::english
$F$ is a field and $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver. Loops and the opposite quiver $Q^{\mathrm{op}}$ are as in the item on quivers, and paths, the source $\mathsf{s}(p)$ and target $\mathsf{t}(p)$, the paths $\varepsilon_i$ of length $0$, the concatenation $qp$, $\operatorname{Path}_Q(i, j)$, acyclic quivers and $p^{\mathrm{op}}$ are as in the item on paths. $F$-algebras, structure maps, algebra homomorphisms and finite products are those of the item on tensor algebras; left ideals, idempotents and the opposite ring are those of the item on the centre and the opposite ring. The vector space $F^X$ of all functions from a set $X$ to $F$ and sums over finite sets are as in the items on them.

**Path algebra.** Write $\operatorname{Path}_Q$ for the set of all paths of $Q$. For a function $x : \operatorname{Path}_Q \to F$ write $x_p$ for its value at $p$, the **$p$-coefficient** of $x$, and call the set of paths $p$ with $x_p \ne 0$ the support of $x$. Let $FQ$ be the set of all functions $\operatorname{Path}_Q \to F$ with finite support. For a path $p$, write $p$ again for the element of $FQ$ whose $p$-coefficient is $1$ and whose other coefficients are all $0$. Define the product $xy$ of $x, y \in FQ$ by $(xy)_r = \sum_{(q, p) \in D(r)} x_q\,y_p$ for every path $r$, where $D(r) = \{(q, p) : \mathsf{s}(q) = \mathsf{t}(p),\ qp = r\}$. As shown in the proof, $D(r)$ is finite and $xy \in FQ$. With this multiplication $FQ$ is called the **path algebra** of $Q$ over $F$.

**Possibly infinite bases.** $FQ$ need not be finite-dimensional. A subset $B$ of a vector space $V$ is called a **basis** of $V$ when for every $v \in V$ there is exactly one pair of a finite subset $B'$ of $B$ and a function $c : B' \to F$ with no zero values such that $v = \sum_{b \in B'} c(b)\,b$. If $B$ is finite, this is the same as saying that a list of the elements of $B$, each once, is a basis in the usual sense.

The following hold. Here $p$, $q$ are paths and $i, j \in Q_0$.

1. (Algebra)
   - (i) $FQ$ is a subspace of $F^{\operatorname{Path}_Q}$ and $\operatorname{Path}_Q$ is a basis of $FQ$. If $S$ is a finite set containing the support of $x \in FQ$, then $x = \sum_{p \in S} x_p\,p$. If $W$ is a vector space over $F$ and $w : \operatorname{Path}_Q \to W$ is a function, there is exactly one linear map $T : FQ \to W$ with $T(p) = w(p)$ for every path $p$.
   - (ii) In $FQ$ the product of $q$ and $p$, in this order, is the concatenated path $qp$ if $\mathsf{s}(q) = \mathsf{t}(p)$, and $0$ if $\mathsf{s}(q) \ne \mathsf{t}(p)$. Multiplication is linear in each variable.
   - (iii) $FQ$ is an $F$-algebra with identity $\sum_{i \in Q_0} \varepsilon_i$ and structure map sending $c$ to $c1$.
   - (iv) If $k \ge 1$ and $a_k \cdots a_1$ is a path, it equals the finite product, in this order, of the elements $a_k, \dots, a_1$ of $FQ$. For every arrow $a$ we have $\varepsilon_{\mathsf{t}(a)}\,a = a = a\,\varepsilon_{\mathsf{s}(a)}$.
2. (Vertex idempotents)
   - (i) $\varepsilon_i\varepsilon_i = \varepsilon_i \ne 0$, and $\varepsilon_i\varepsilon_j = 0$ if $i \ne j$. For $x \in FQ$, $x\varepsilon_i$ is obtained from $x$ by keeping only the coefficients of the paths starting at $i$, and $\varepsilon_j x$ by keeping only those of the paths ending at $j$, all other coefficients being replaced by $0$.
   - (ii) $FQ\varepsilon_i$ is a left ideal of $FQ$ with basis the set of all paths starting at $i$. $\varepsilon_j FQ\varepsilon_i = \{\varepsilon_j x \varepsilon_i : x \in FQ\}$ has basis $\operatorname{Path}_Q(i, j)$. If $i_1, \dots, i_n$ is an enumeration of $Q_0$, the left $FQ$-module $FQ$ is the internal direct sum of $FQ\varepsilon_{i_1}, \dots, FQ\varepsilon_{i_n}$.
   - (iii) If $Q$ is acyclic, then $\varepsilon_i FQ\varepsilon_i = \{c\,\varepsilon_i : c \in F\}$.
3. (Dimension) $FQ$ is finite-dimensional if and only if $Q$ is acyclic. In that case $\dim_F FQ = |\operatorname{Path}_Q|$ and $\dim_F \varepsilon_j FQ\varepsilon_i = |\operatorname{Path}_Q(i, j)|$.
4. (Commutativity) $FQ$ is commutative if and only if every arrow of $Q$ is a loop and any two different arrows have different sources.
5. (Universal property) Let $A$ be an $F$-algebra, and let $e_i \in A$ for each $i \in Q_0$ and $x_a \in A$ for each $a \in Q_1$ be given such that the following three conditions hold.
   - (a) $\sum_{i \in Q_0} e_i = 1$.
   - (b) $e_ie_i = e_i$ for all $i$, and $e_ie_j = 0$ if $i \ne j$.
   - (c) $e_{\mathsf{t}(a)}x_a = x_a = x_a e_{\mathsf{s}(a)}$ for all $a \in Q_1$.

   Then there is exactly one $F$-algebra homomorphism $\Theta : FQ \to A$ with $\Theta(\varepsilon_i) = e_i$ for all $i$ and $\Theta(a) = x_a$ for all $a$. On paths of length at least $1$ we have $\Theta(a_k \cdots a_1) = x_{a_k} \cdots x_{a_1}$.
6. (Opposite quiver) The linear map $FQ \to F(Q^{\mathrm{op}})$ sending each path $p$ to $p^{\mathrm{op}}$ is an isomorphism of $F$-algebras $(FQ)^{\mathrm{op}} \to F(Q^{\mathrm{op}})$.
:::

## 직관

퀴버의 경로를 낱말로 보면 이어 붙이기는 낱말을 잇는 일입니다. 다만 아무 두 낱말이나 이어지지는 않습니다. 앞 경로가 끝난 자리에서 뒤 경로가 시작해야 합니다. 경로 대수는 이어지지 않는 두 경로의 곱을 $0$으로 정해서 이 제한을 없앱니다. 그러면 아무 두 원소나 곱할 수 있고 분배법칙도 성립합니다.

이렇게 만드는 까닭은 표현에 있습니다. 표현에서는 화살표마다 선형사상이 있고, 경로를 따라가면 그 합성이 나옵니다. 화살표의 사상을 더하고 상수를 곱하고 이어 가는 계산이 모두 $FQ$의 원소 하나가 작용하는 일로 적힙니다. 곱의 순서를 오른쪽부터 읽는 것도 함수의 합성과 맞추려는 것입니다.

길이가 $0$인 경로 $\varepsilon_i$는 아무 데도 가지 않지만 쓸모가 있습니다. 오른쪽에서 곱하면 "$i$에서 시작하는 경로만 남겨라", 왼쪽에서 곱하면 "$i$에서 끝나는 경로만 남겨라"라는 거름망이 됩니다. $\varepsilon_i$들을 모두 더하면 아무것도 거르지 않으므로 $1$입니다. 꼭짓점이 둘 이상이면 $\varepsilon_i$ 하나하나는 $1$이 아닙니다.

(5)는 경로 대수가 필요한 관계식만 가진 대수라는 뜻입니다. 꼭짓점과 화살표가 갈 곳을 정하고 세 조건만 확인하면 나머지 경로가 갈 곳은 저절로 정해지고, 더 확인할 것이 없습니다.

## 증명

:::idea
경로에 대해서만 확인하고 선형으로 늘린다. 결합법칙은 세 경로가 모두 이어지는 경우와 어디선가 끊어지는 경우로 나눈다. 차원은 경로의 개수이고, 보편 성질은 경로가 화살표의 곱이라는 데서 나온다.
:::

:::hint
경로 $r$을 두 경로의 이어 붙이기로 나누는 방법은 몇 가지인가? 앞쪽 경로의 길이를 정하면 하나로 정해진다.
:::

:::hint
$\mathsf{s}(q) \ne \mathsf{t}(p)$이면 $\varepsilon_{\mathsf{s}(q)}\varepsilon_{\mathsf{t}(p)} = 0$이다. 보편 성질의 증명에서 이어지지 않는 두 경로의 상의 곱이 $0$인 까닭도 이것이다.
:::

:::proof
**(1)의 (i).** [[function-space-on-a-finite-set|함수의 공간]]의 (1)에 의해 $F^{\operatorname{Path}_Q}$는 벡터공간이다. 영함수의 받침은 공집합이고, $x + y$와 $cx$의 받침은 $x$와 $y$의 받침의 합집합에 포함되므로 $FQ$는 부분공간이다. $S$가 $x$의 받침을 포함하는 유한집합이면, 경로 $r$에서 $\sum_{p \in S} x_p\,p$의 값은 $r \in S$이면 $x_r$이고 $r \notin S$이면 $0 = x_r$이다. 따라서 $x = \sum_{p \in S} x_p\,p$이다. 특히 $S$를 받침으로 두면 $x$는 $0$이 아닌 계수를 가진 유한 합이다. 거꾸로 $B'$이 경로의 유한집합이고 $c : B' \to F$의 모든 값이 $0$이 아니며 $x = \sum_{p \in B'} c(p)\,p$이면, 양쪽의 계수를 견주어 $B'$은 $x$의 받침이고 $c(p) = x_p$이다. 그러므로 $\operatorname{Path}_Q$는 $FQ$의 기저이다.

$w$가 주어졌을 때 그런 선형사상 $T$가 있으면 $x$의 받침 $S$에 대하여 $T(x) = \sum_{p \in S} x_p\,w(p)$이어야 하므로 많아야 하나이다. 이 식으로 $T$를 정하자. $S$를 받침을 포함하는 더 큰 유한집합으로 바꾸어도 더해지는 항이 $0$이므로 값이 같다([[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 (7)의 (iii)). $x, y \in FQ$이면 두 받침을 모두 포함하는 유한집합 $S$ 하나로 $T(x)$, $T(y)$, $T(x + y)$, $T(cx)$를 모두 계산할 수 있고, 따라서 $T(x + y) = T(x) + T(y)$, $T(cx) = cT(x)$이다. $T(p) = w(p)$인 것은 $S = \{p\}$로 본다.

**(1)의 (ii).** 경로 $r$의 길이가 $k$이면 [[path-in-a-quiver|퀴버의 경로]]의 (1)의 (ii)에 의해 $D(r)$의 원소는 $p$의 길이 $m \in \{0, \dots, k\}$마다 하나씩이므로 $k + 1$개이다. 따라서 $(xy)_r$은 정해진다. $(xy)_r \ne 0$이면 $qp = r$이고 $x_q \ne 0$, $y_p \ne 0$인 $(q, p)$가 있다. 이런 $r$은 $x$의 받침과 $y$의 받침의 원소로 만드는 유한 개의 쌍에서 나오므로 유한 개이다. 곧 $xy \in FQ$이다. 정의의 식이 $x$와 $y$에 대하여 각각 선형이므로 곱셈도 그렇다. $x = q$, $y = p$를 넣으면 $(xy)_r$은 $(q, p) \in D(r)$이면 $1$이고 아니면 $0$이다. $\mathsf{s}(q) = \mathsf{t}(p)$이면 $(q, p) \in D(r)$인 $r$은 $qp$ 하나이고, $\mathsf{s}(q) \ne \mathsf{t}(p)$이면 그런 $r$이 없다.

**(1)의 (iii).** 곱셈이 각 변수에 대하여 선형이므로 분배법칙이 성립하고, 결합법칙은 경로 $p$, $q$, $r$에서 $(rq)p = r(qp)$만 보이면 된다. $\mathsf{s}(q) = \mathsf{t}(p)$이고 $\mathsf{s}(r) = \mathsf{t}(q)$이면 이것은 퀴버의 경로의 (1)의 (i)이다. $\mathsf{s}(q) \ne \mathsf{t}(p)$이면 $qp = 0$이므로 $r(qp) = 0$이고, $rq$는 $0$이거나 $\mathsf{s}(rq) = \mathsf{s}(q) \ne \mathsf{t}(p)$인 경로이므로 $(rq)p = 0$이다. $\mathsf{s}(q) = \mathsf{t}(p)$이고 $\mathsf{s}(r) \ne \mathsf{t}(q)$이면 $rq = 0$이므로 $(rq)p = 0$이고, $qp$는 $\mathsf{t}(qp) = \mathsf{t}(q) \ne \mathsf{s}(r)$인 경로이므로 $r(qp) = 0$이다.

$u = \sum_{i \in Q_0} \varepsilon_i$라 하자. 경로 $p$에 대하여 $\varepsilon_i p$는 $i = \mathsf{t}(p)$이면 $p$이고 아니면 $0$이므로 $up = p$이다. $p\,\varepsilon_i$는 $i = \mathsf{s}(p)$이면 $p$이고 아니면 $0$이므로 $pu = p$이다. 선형성에 의해 모든 $x \in FQ$에서 $ux = x = xu$이다. $Q_0 \ne \emptyset$이므로 $u \ne 0$이고, $FQ$는 단위원 $u$를 갖는 환이다. $c \in F$이면 $(cx)y = c(xy) = x(cy)$이므로 [[tensor-algebra|텐서 대수]]의 (1)의 (ii)에 의해 $FQ$는 말한 구조 사상을 가진 $F$-대수이다.

**(1)의 (iv).** $k$에 대한 귀납법이다. $k = 1$이면 분명하다. $k \ge 2$이면 경로 $a_k \cdots a_1$은 $a_k \cdots a_2$와 $a_1$을 이어 붙인 것이고, 유한 곱의 재귀에 의해 원소 $a_k, \dots, a_1$의 곱은 $a_k, \dots, a_2$의 곱에 $a_1$을 오른쪽에서 곱한 것이다. 귀납 가정과 (ii)로 둘이 같다. 나머지는 (iii)의 증명에서 $p = a$로 둔 것이다.

**(2)의 (i).** 앞의 세 식은 (1)의 (ii)이다. $x = \sum_{p \in S} x_p\,p$이면 $x\varepsilon_i = \sum_{p \in S} x_p\,(p\,\varepsilon_i)$이고 $p\,\varepsilon_i$는 $\mathsf{s}(p) = i$이면 $p$, 아니면 $0$이다. $\varepsilon_j x = \sum_{p \in S} x_p\,(\varepsilon_j p)$이고 $\varepsilon_j p$는 $\mathsf{t}(p) = j$이면 $p$, 아니면 $0$이다.

**(2)의 (ii).** $FQ\varepsilon_i$가 왼쪽 아이디얼인 것은 [[left-module|왼쪽 가군]]의 (4)와 (6)이다. (i)에 의해 $FQ\varepsilon_i$는 받침의 모든 경로가 $i$에서 시작하는 원소 전체이고, $\varepsilon_j FQ\varepsilon_i$는 받침이 $\operatorname{Path}_Q(i, j)$에 포함되는 원소 전체이다. (1)의 (i)의 표현이 하나뿐이므로 말한 경로들이 기저이다. 내부 직합인 것은 $1 = \sum_{l=1}^{n} \varepsilon_{i_l}$과 (i)을 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (4)의 (ii)에 쓴 것이다.

**(2)의 (iii).** $Q$가 비순환이면 퀴버의 경로의 (4)에 의해 $\operatorname{Path}_Q(i, i) = \{\varepsilon_i\}$이므로 (ii)에서 나온다.

**(3).** $Q$가 비순환이면 퀴버의 경로의 (3)에 의해 $\operatorname{Path}_Q$는 유한집합이고, 그 원소를 한 번씩 늘어놓은 열이 $FQ$의 기저이므로 $FQ$는 유한차원이고 차원은 경로의 개수이다([[dimension-over-a-field|체 위의 차원]]의 (4)). (2)의 (ii)에 의해 $\varepsilon_j FQ\varepsilon_i$의 차원은 $|\operatorname{Path}_Q(i, j)|$이다. $Q$가 비순환이 아니면 같은 (3)에 의해 $\operatorname{Path}_Q$는 유한집합이 아니다. $FQ$가 유한 개의 원소 $y_1, \dots, y_m$으로 생성된다면, 이들의 받침의 합집합 $S$는 유한집합이고 $FQ$의 모든 원소의 받침이 $S$에 포함된다. $S$에 속하지 않는 경로 $p$가 있으므로 이것은 모순이다. 따라서 $FQ$는 유한차원이 아니다.

**(4).** $FQ$가 가환환이라 하자. $a : i \to j$가 화살표이고 $i \ne j$이면 $a\varepsilon_i = a \ne 0$이지만 $\varepsilon_i a = 0$이므로 모순이다. 따라서 모든 화살표는 고리이다. $a$, $b$가 같은 꼭짓점의 서로 다른 고리이면 $ab$와 $ba$는 길이 $2$인 서로 다른 경로이므로 모순이다. 거꾸로 조건이 성립한다고 하자. $i$에서 시작하는 경로는 모두 $i$에서 끝난다. $i$에 고리가 없으면 그런 경로는 $\varepsilon_i$뿐이고, $i$에 고리 $a$가 있으면 $\varepsilon_i$와 $a$를 $k \ge 1$번 되풀이한 경로뿐이다. 그래서 $i$에서 시작하는 두 경로 $p$, $q$의 곱 $pq$와 $qp$는 길이가 같은 $i$의 경로이고 서로 같다. 시작점이 다른 두 경로의 곱은 어느 순서로도 $0$이다. 곱셈이 각 변수에 대하여 선형이므로 $FQ$는 가환환이다.

**(5).** 함수 $w : \operatorname{Path}_Q \to A$를 $w(\varepsilon_i) = e_i$, $w(a_k \cdots a_1) = x_{a_k} \cdots x_{a_1}$($k \ge 1$)로 정하자. 먼저 모든 경로 $p$에서
$$
e_{\mathsf{t}(p)}\,w(p) = w(p) = w(p)\,e_{\mathsf{s}(p)}
$$
이다. 길이가 $0$이면 (나)이고, 길이가 $1$ 이상이면 맨 왼쪽 인자와 맨 오른쪽 인자에 (다)를 쓴 것이다. 이제 $\mathsf{s}(q) = \mathsf{t}(p)$이면 $w(q)w(p) = w(qp)$이고, $\mathsf{s}(q) \ne \mathsf{t}(p)$이면 $w(q)w(p) = 0$임을 보인다. 앞의 경우, $p$나 $q$의 길이가 $0$이면 위의 식이고, 둘 다 길이가 $1$ 이상이면 텐서 대수의 (1)의 (iv)이다. 뒤의 경우
$$
w(q)w(p) = w(q)\,e_{\mathsf{s}(q)}\,e_{\mathsf{t}(p)}\,w(p)
$$
이고 (나)에 의해 가운데 곱이 $0$이다.

$\Theta : FQ \to A$를 (1)의 (i)이 주는, 모든 $p$에서 $\Theta(p) = w(p)$인 선형사상이라 하자. $\Theta(yz)$와 $\Theta(y)\Theta(z)$는 $y$와 $z$에 대하여 각각 선형이고, 방금 보인 것에 의해 경로에서 같으므로 언제나 같다. (가)에 의해 $\Theta(1) = 1$이다. 따라서 텐서 대수의 (1)의 (iii)에 의해 $\Theta$는 $F$-대수 준동형이다. $\Theta'$도 조건을 만족하는 $F$-대수 준동형이면, $\Theta'(\varepsilon_i) = e_i$이고 (1)의 (iv)에 의해 $\Theta'(a_k \cdots a_1) = x_{a_k} \cdots x_{a_1}$이므로 모든 경로에서 $\Theta$와 같다. 둘 다 선형이므로 $\Theta' = \Theta$이다.

**(6).** 퀴버의 경로의 (5)에 의해 $p$를 $p^{\mathrm{op}}$로 보내는 함수는 $\operatorname{Path}_Q$에서 $\operatorname{Path}_{Q^{\mathrm{op}}}$로의 전단사이다. 따라서 (1)의 (i)이 주는 선형사상 $T : FQ \to F(Q^{\mathrm{op}})$는 전단사이고, $T(1) = \sum_{i \in Q_0} \varepsilon_i = 1$이다. $\mathsf{s}(q) = \mathsf{t}(p)$이면 $T(qp) = (qp)^{\mathrm{op}} = p^{\mathrm{op}}q^{\mathrm{op}} = T(p)T(q)$이다. $\mathsf{s}(q) \ne \mathsf{t}(p)$이면 $T(qp) = 0$이고, $Q^{\mathrm{op}}$에서 $p^{\mathrm{op}}$의 시작점은 $\mathsf{t}(p)$, $q^{\mathrm{op}}$의 끝점은 $\mathsf{s}(q)$이므로 $T(p)T(q) = 0$이다. 선형성에 의해 모든 $x, y \in FQ$에서 $T(xy) = T(y)T(x)$이고, 환의 중심과 중심화, 반대환의 (3)의 (iv)에 의해 $T$는 환 준동형 $(FQ)^{\mathrm{op}} \to F(Q^{\mathrm{op}})$이다. $T$는 선형이고 $1$을 $1$로 보내므로 $F$-대수의 동형사상이다.
:::

## 예시와 반례

:::example[화살표 하나]
$Q$가 $a : 1 \to 2$이면 경로는 $\varepsilon_1$, $\varepsilon_2$, $a$ 셋이고 $FQ$는 $3$차원입니다. $a\varepsilon_1 = a = \varepsilon_2 a$이고, $\varepsilon_1 a = a\varepsilon_2 = aa = 0$입니다. 두 원소의 곱을 적으면
$$
\begin{aligned}
&(\alpha\varepsilon_1 + \beta\varepsilon_2 + \gamma a) \\
&\quad \cdot (\alpha'\varepsilon_1 + \beta'\varepsilon_2 + \gamma' a) \\
&= \alpha\alpha'\varepsilon_1 + \beta\beta'\varepsilon_2 \\
&\quad + (\gamma\alpha' + \beta\gamma')a
\end{aligned}
$$
입니다. $a$의 계수에서 두 항의 순서가 뒤섞이지 않는 것이 이 대수가 가환환이 아닌 까닭입니다.
:::

:::example[화살표가 없는 퀴버]
$Q_1 = \emptyset$이면 경로는 $\varepsilon_i$뿐이고 곱은 계수마다 합니다. 꼭짓점이 하나이면 $FQ$는 $F$와 같은 대수입니다. 꼭짓점이 $n$개이면 $\dim_F FQ = n$입니다.
:::

:::counterexample[가운데의 멱등원을 빠뜨린 상]
(5)의 조건 (다)가 없으면 준동형이 없을 수 있습니다. $a : 1 \to 2$에서 $A = F$, $e_1 = 1$, $e_2 = 0$, $x_a = 1$로 정하면 (가)와 (나)는 성립하지만 $e_2x_a = 0 \ne x_a$입니다. $\Theta(\varepsilon_2) = 0$이고 $\Theta(a) = 1$인 준동형이 있다면 $1 = \Theta(\varepsilon_2 a) = 0$이 되어 모순입니다.
:::

:::counterexample[경로의 곱이 0이 아니어도 원소의 곱은 0일 수 있다]
꼭짓점 하나에 고리가 $a$ 하나이면 $FQ$에서 $0$이 아닌 두 원소의 곱은 $0$이 아닙니다. 가장 긴 경로의 계수끼리 곱해지기 때문입니다. 꼭짓점이 둘 이상이면 $\varepsilon_1\varepsilon_2 = 0$이므로 $0$이 아닌 두 원소의 곱이 $0$이 될 수 있습니다.
:::

## 확인 질문

:::check[꼭짓점이 하나이고 고리가 하나이면 FQ 는 몇 차원일까요?]
유한차원이 아닙니다. 경로는 $\varepsilon_1, a, aa, aaa, \dots$로 끝없이 있고 모두 기저의 원소입니다. 고리는 길이가 $1$인 방향 있는 순환이므로 이 퀴버는 비순환이 아닙니다.
:::

:::check[크로네커 퀴버의 경로 대수에서 ab 는 무엇일까요?]
$a : 1 \to 2$, $b : 1 \to 2$이면 $b$는 $2$에서 끝나고 $a$는 $1$에서 시작하므로 이어지지 않습니다. 따라서 $ab = 0$이고 $ba = 0$입니다. 경로는 $\varepsilon_1$, $\varepsilon_2$, $a$, $b$ 넷입니다. 두 화살표의 곱이 어느 순서로도 $0$이지만, $a\varepsilon_1 = a \ne 0 = \varepsilon_1 a$이므로 이 대수는 가환환이 아닙니다.
:::
