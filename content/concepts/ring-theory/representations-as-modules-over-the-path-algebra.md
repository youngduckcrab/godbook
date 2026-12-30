---
title: 표현은 경로 대수의 가군이다
title_en: Representations of a Quiver as Modules over the Path Algebra
aliases: [표현과 가군의 대응, 경로 대수의 가군, representations as modules, modules over the path algebra]
kind: theorem
field: ring-theory
msc: ["16G20", "16D90"]
level: undergrad
summary: 퀴버의 표현에서 꼭짓점의 공간을 모두 직합하면 경로 대수의 왼쪽 가군이 되고, 가군에 꼭짓점의 멱등원을 곱하면 표현이 된다. 두 일은 동형을 빼고 서로 역이다. 사상과 준동형, 부분표현과 부분가군, 몫, 핵과 상, 직합이 서로 대응한다. 유한차원 표현의 가군은 유한 길이이고 차원은 꼭짓점의 차원의 합이다.
requires: [field, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, endomorphism-ring-of-a-left-module, composition-series-of-a-left-module, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, direct-sum-of-quiver-representations, path-in-a-quiver, path-algebra]
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Problem 1.33 뒤의 본문, p.14"
    checked: original
    note: "출처는 경로 대수의 표현 V 에서 꼭짓점의 공간을 p_i V 로, 화살표의 사상을 그 화살표가 작용하는 연산자로 정하고, 거꾸로 퀴버의 표현에서 직합 ⊕V_i 위에 p_i 를 사영으로, 경로를 화살표의 사상의 합성으로 작용하게 한다. 두 대응이 서로 역이라는 것은 분명하다고 적고, 동형류 사이의 전단사를 결론으로 적는다. (1)–(3)이 이 내용이다. 이 항목은 동형류의 집합을 말하지 않고 두 동형사상을 적는다. 출처의 기호 p_i 는 이 항목의 ε_i 이다."
  - ref: krause-quivers-reflection-functors
    loc: "1.7 Projective and injective representations, p.4"
    checked: original
    note: "출처는 경로 대수를 쓰지 않고, 꼭짓점 j 의 공간이 i 에서 j 로 가는 경로를 기저로 하는 표현 P(i) 를 바로 정의한다. 예시 '경로 대수 자신이 주는 표현'의 표현이 이것이다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 거짓이던 직관 문장 하나와 너무 넓던 단원 글의 문장들을 좁혔다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]], $Q$는 [[quiver|퀴버]], $FQ$는 [[path-algebra|경로 대수]]이다. $\varepsilon_i$와 $p$-계수 $x_p$는 경로 대수의 것이고, 경로 $p$가 주는 사상 $V_p$는 [[path-in-a-quiver|퀴버의 경로]]의 것이다. 표현, 사상, $\operatorname{Hom}_Q$, $\operatorname{End}_Q$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 부분표현, 몫표현, 핵과 상은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 것, 표현의 직합과 내부 직합은 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 것이다. 왼쪽 가군은 [[left-module|왼쪽 가군]]의 것이고, 왼쪽 $FQ$-가군은 그 (10)의 (i)에 의해 $F$ 위의 벡터공간으로도 본다. $\operatorname{ModHom}_{FQ}$는 [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 것이다.

$Q_0$의 나열 $i_1, \dots, i_n$을 하나 정한다. $i \in Q_0$마다 벡터공간 $V_i$가 있을 때 [[direct-sum-of-left-modules|유한 직합]] $V_{i_1} \oplus \cdots \oplus V_{i_n}$을 $\bigoplus_{i \in Q_0} V_i$로 쓰고, 그 원소 $v$의 $V_i$에 속하는 성분을 $v_i$로, $V_i$의 포함과 $V_i$로의 사영을 $\iota_i$, $\operatorname{pr}_i$로 쓴다.

**표현이 주는 가군.** $V$가 $Q$의 $F$ 위의 표현일 때, 벡터공간 $\bigoplus_{i \in Q_0} V_i$에 $x \in FQ$의 작용을
$$
xv = \sum_{p} x_p\,\iota_{\mathsf{t}(p)}\bigl(V_p(v_{\mathsf{s}(p)})\bigr)
$$
로 정한 것을 $\mathsf{M}(V)$로 쓴다. 합은 $x$의 받침에 속하는 경로 $p$에 대한 것이다. $f : V \to W$가 사상일 때 모든 $i$에서 $\mathsf{M}(f)(v)_i = f_i(v_i)$인 함수를 $\mathsf{M}(f) : \mathsf{M}(V) \to \mathsf{M}(W)$로 쓴다.

**가군이 주는 표현.** $M$이 왼쪽 $FQ$-가군일 때, $i \in Q_0$에서는 $\varepsilon_iM = \{\varepsilon_i m : m \in M\}$이고 $a \in Q_1$에서는 $m$을 $am$으로 보내는 사상 $\varepsilon_{\mathsf{s}(a)}M \to \varepsilon_{\mathsf{t}(a)}M$인 것을 $\mathsf{V}(M)$으로 쓴다.

다음이 성립한다. $V$, $W$는 $Q$의 표현이고 $M$은 왼쪽 $FQ$-가군이다.

1. (표현에서 가군으로) $\mathsf{M}(V)$는 왼쪽 $FQ$-가군이고, 이것을 $F$ 위의 벡터공간으로 보면 처음의 직합이다. 모든 경로 $p$와 $v \in \mathsf{M}(V)$에서 $pv = \iota_{\mathsf{t}(p)}\bigl(V_p(v_{\mathsf{s}(p)})\bigr)$이고, 특히 $\varepsilon_i v = \iota_i(v_i)$이다.
2. (가군에서 표현으로) $\mathsf{V}(M)$은 $Q$의 표현이고, 모든 경로 $p$와 $m \in \varepsilon_{\mathsf{s}(p)}M$에서 $\mathsf{V}(M)_p(m) = pm$이다. $\varepsilon_iM = \{m \in M : \varepsilon_i m = m\}$이고, 벡터공간 $M$은 $\varepsilon_{i_1}M, \dots, \varepsilon_{i_n}M$의 내부 직합이며 $m$의 $\varepsilon_iM$-성분은 $\varepsilon_i m$이다.
3. (서로 역이다)
   - (i) $i$-성분이 $\iota_i : V_i \to \varepsilon_i\mathsf{M}(V)$인 묶음은 표현의 동형사상 $V \to \mathsf{V}(\mathsf{M}(V))$이다.
   - (ii) $v$를 $\sum_{i \in Q_0} v_i$로 보내는 함수는 왼쪽 $FQ$-가군의 동형사상 $\mathsf{M}(\mathsf{V}(M)) \to M$이다. 따라서 모든 왼쪽 $FQ$-가군은 어떤 표현 $V$에 대한 $\mathsf{M}(V)$와 동형이다.
4. (사상)
   - (i) $f$를 $\mathsf{M}(f)$로 보내는 함수는 벡터공간의 동형사상 $\operatorname{Hom}_Q(V, W) \to \operatorname{ModHom}_{FQ}(\mathsf{M}(V), \mathsf{M}(W))$이다. $\mathsf{M}(1_V)$는 항등함수이고, $g : W \to X$도 사상이면 $\mathsf{M}(g \circ f) = \mathsf{M}(g) \circ \mathsf{M}(f)$이다.
   - (ii) $f$가 단사인 것, 전사인 것, 동형사상인 것은 각각 $\mathsf{M}(f)$가 단사인 것, 전사인 것, 동형사상인 것과 같다. $V \cong W$인 것은 정확히 $\mathsf{M}(V) \cong \mathsf{M}(W)$일 때이다.
   - (iii) $V$가 영표현인 것은 정확히 $\mathsf{M}(V)$가 영가군일 때이다. $V$가 영표현이 아니면 (i)의 함수는 $F$-대수의 동형사상 $\operatorname{End}_Q(V) \to \operatorname{End}_{FQ}(\mathsf{M}(V))$이다.
5. (부분, 몫, 직합)
   - (i) $U$가 $V$의 부분표현이면 $\{v \in \mathsf{M}(V) : \text{모든 } i\text{에서 } v_i \in U_i\}$는 $\mathsf{M}(V)$의 부분가군이고, 이것은 $\mathsf{M}(U)$와 같다. $U$를 $\mathsf{M}(U)$로 보내는 함수는 $V$의 부분표현 전체에서 $\mathsf{M}(V)$의 부분가군 전체로의 전단사이고, 포함 관계와 두 부분의 합, 교집합을 보존한다.
   - (ii) $\mathsf{M}(V/U) \cong \mathsf{M}(V)/\mathsf{M}(U)$이다. $f : V \to W$가 사상이면 $\mathsf{M}(\operatorname{Ker} f) = \operatorname{Ker} \mathsf{M}(f)$이고 $\mathsf{M}(\operatorname{Ran} f) = \operatorname{Ran} \mathsf{M}(f)$이다. 따라서 표현의 열 $V' \to V \to V''$이 $V$에서 완전한 것은 정확히 $\operatorname{Ran} \mathsf{M}(f) = \operatorname{Ker} \mathsf{M}(g)$일 때이다. 여기서 $f$, $g$는 열의 두 사상이다.
   - (iii) $V$가 부분표현 $U^{(1)}, \dots, U^{(m)}$의 내부 직합인 것은 정확히 $\mathsf{M}(V)$가 $\mathsf{M}(U^{(1)}), \dots, \mathsf{M}(U^{(m)})$의 내부 직합일 때이다. $V^{(1)}, \dots, V^{(m)}$이 표현의 열이면 $\mathsf{M}\bigl(\bigoplus_{k=1}^{m} V^{(k)}\bigr) \cong \bigoplus_{k=1}^{m} \mathsf{M}(V^{(k)})$이다.
6. (차원과 유한 길이)
   - (i) $\mathsf{M}(V)$가 $F$ 위에서 유한차원인 것은 정확히 $V$가 유한차원 표현일 때이다. 이때 $\dim_F \mathsf{M}(V) = \sum_{i \in Q_0} \dim_F V_i$이고, $\mathsf{M}(V)$는 유한생성이고 [[composition-series-of-a-left-module|유한 길이]]이며 그 길이는 $\sum_{i \in Q_0} \dim_F V_i$ 이하이다.
   - (ii) $Q$가 비순환 퀴버이면 $\mathsf{M}(V)$가 유한생성인 것은 정확히 $V$가 유한차원 표현일 때이다. $Q$가 비순환 퀴버가 아니면 유한생성인 왼쪽 $FQ$-가군 $FQ$는 $F$ 위에서 유한차원이 아니다.
:::

:::english
$F$ is a field, $Q$ is a quiver, and $FQ$ is its path algebra. The elements $\varepsilon_i$ and the $p$-coefficients $x_p$ are as in the item on path algebras, and the map $V_p$ given by a path $p$ is as in the item on paths. Representations, morphisms, $\operatorname{Hom}_Q$ and $\operatorname{End}_Q$; subrepresentations, quotients, kernels and images; and direct sums and internal direct sums of representations are as in the items on them. Left modules are as in the item on left modules, and by its (10)(i) a left $FQ$-module is also regarded as a vector space over $F$. $\operatorname{ModHom}_{FQ}$ is as in the item on homomorphisms of left modules.

Fix an enumeration $i_1, \dots, i_n$ of $Q_0$. When a vector space $V_i$ is given for each $i \in Q_0$, write $\bigoplus_{i \in Q_0} V_i$ for the finite direct sum $V_{i_1} \oplus \cdots \oplus V_{i_n}$, $v_i$ for the component in $V_i$ of an element $v$, and $\iota_i$, $\operatorname{pr}_i$ for the inclusion of $V_i$ and the projection onto $V_i$.

**The module of a representation.** For a representation $V$ of $Q$ over $F$, write $\mathsf{M}(V)$ for the vector space $\bigoplus_{i \in Q_0} V_i$ with the action of $x \in FQ$ defined by $xv = \sum_{p} x_p\,\iota_{\mathsf{t}(p)}(V_p(v_{\mathsf{s}(p)}))$. The sum is over the paths $p$ in the support of $x$. For a morphism $f : V \to W$, write $\mathsf{M}(f) : \mathsf{M}(V) \to \mathsf{M}(W)$ for the function with $\mathsf{M}(f)(v)_i = f_i(v_i)$ for all $i$.

**The representation of a module.** For a left $FQ$-module $M$, write $\mathsf{V}(M)$ for the data consisting of $\varepsilon_iM = \{\varepsilon_i m : m \in M\}$ at $i \in Q_0$ and the map $\varepsilon_{\mathsf{s}(a)}M \to \varepsilon_{\mathsf{t}(a)}M$ sending $m$ to $am$ at $a \in Q_1$.

The following hold. Here $V$, $W$ are representations of $Q$ and $M$ is a left $FQ$-module.

1. (From representations to modules) $\mathsf{M}(V)$ is a left $FQ$-module, and as a vector space over $F$ it is the original direct sum. For every path $p$ and $v \in \mathsf{M}(V)$ we have $pv = \iota_{\mathsf{t}(p)}(V_p(v_{\mathsf{s}(p)}))$; in particular $\varepsilon_i v = \iota_i(v_i)$.
2. (From modules to representations) $\mathsf{V}(M)$ is a representation of $Q$, and $\mathsf{V}(M)_p(m) = pm$ for every path $p$ and $m \in \varepsilon_{\mathsf{s}(p)}M$. We have $\varepsilon_iM = \{m \in M : \varepsilon_i m = m\}$, and the vector space $M$ is the internal direct sum of $\varepsilon_{i_1}M, \dots, \varepsilon_{i_n}M$, the $\varepsilon_iM$-component of $m$ being $\varepsilon_i m$.
3. (They are inverse to each other)
   - (i) The family with $i$-component $\iota_i : V_i \to \varepsilon_i\mathsf{M}(V)$ is an isomorphism of representations $V \to \mathsf{V}(\mathsf{M}(V))$.
   - (ii) The function sending $v$ to $\sum_{i \in Q_0} v_i$ is an isomorphism of left $FQ$-modules $\mathsf{M}(\mathsf{V}(M)) \to M$. Hence every left $FQ$-module is isomorphic to $\mathsf{M}(V)$ for some representation $V$.
4. (Morphisms)
   - (i) Sending $f$ to $\mathsf{M}(f)$ is an isomorphism of vector spaces $\operatorname{Hom}_Q(V, W) \to \operatorname{ModHom}_{FQ}(\mathsf{M}(V), \mathsf{M}(W))$. $\mathsf{M}(1_V)$ is the identity function, and if $g : W \to X$ is also a morphism, then $\mathsf{M}(g \circ f) = \mathsf{M}(g) \circ \mathsf{M}(f)$.
   - (ii) $f$ is injective, surjective, or an isomorphism exactly when $\mathsf{M}(f)$ is injective, surjective, or an isomorphism, respectively. $V \cong W$ if and only if $\mathsf{M}(V) \cong \mathsf{M}(W)$.
   - (iii) $V$ is the zero representation if and only if $\mathsf{M}(V)$ is the zero module. If $V$ is not the zero representation, the function in (i) is an isomorphism of $F$-algebras $\operatorname{End}_Q(V) \to \operatorname{End}_{FQ}(\mathsf{M}(V))$.
5. (Subobjects, quotients, direct sums)
   - (i) If $U$ is a subrepresentation of $V$, then $\{v \in \mathsf{M}(V) : v_i \in U_i \text{ for all } i\}$ is a submodule of $\mathsf{M}(V)$ and equals $\mathsf{M}(U)$. Sending $U$ to $\mathsf{M}(U)$ is a bijection from the subrepresentations of $V$ to the submodules of $\mathsf{M}(V)$, and it preserves inclusion and the sum and intersection of two of them.
   - (ii) $\mathsf{M}(V/U) \cong \mathsf{M}(V)/\mathsf{M}(U)$. If $f : V \to W$ is a morphism, then $\mathsf{M}(\operatorname{Ker} f) = \operatorname{Ker} \mathsf{M}(f)$ and $\mathsf{M}(\operatorname{Ran} f) = \operatorname{Ran} \mathsf{M}(f)$. Hence a sequence of representations $V' \to V \to V''$ is exact at $V$ if and only if $\operatorname{Ran} \mathsf{M}(f) = \operatorname{Ker} \mathsf{M}(g)$. Here $f$, $g$ are the two morphisms of the sequence.
   - (iii) $V$ is the internal direct sum of subrepresentations $U^{(1)}, \dots, U^{(m)}$ if and only if $\mathsf{M}(V)$ is the internal direct sum of $\mathsf{M}(U^{(1)}), \dots, \mathsf{M}(U^{(m)})$. If $V^{(1)}, \dots, V^{(m)}$ is a list of representations, then $\mathsf{M}(\bigoplus_{k=1}^{m} V^{(k)}) \cong \bigoplus_{k=1}^{m} \mathsf{M}(V^{(k)})$.
6. (Dimension and finite length)
   - (i) $\mathsf{M}(V)$ is finite-dimensional over $F$ if and only if $V$ is a finite-dimensional representation. In that case $\dim_F \mathsf{M}(V) = \sum_{i \in Q_0} \dim_F V_i$, and $\mathsf{M}(V)$ is finitely generated and of finite length, its length being at most $\sum_{i \in Q_0} \dim_F V_i$.
   - (ii) If $Q$ is acyclic, $\mathsf{M}(V)$ is finitely generated if and only if $V$ is a finite-dimensional representation. If $Q$ is not acyclic, the finitely generated left $FQ$-module $FQ$ is not finite-dimensional over $F$.
:::

## 직관

표현은 여러 공간과 여러 사상의 묶음이고 가군은 공간 하나와 그 위의 작용입니다. 여러 공간을 하나로 모으는 방법은 직합입니다. 모은 뒤에 원래의 공간을 되찾을 수 있을까요? $\varepsilon_i$가 "$i$번 공간의 성분만 남겨라"로 작용하기 때문에 되찾을 수 있습니다. 화살표 $a$는 $\mathsf{s}(a)$의 성분을 꺼내 $V_a$로 옮긴 뒤 $\mathsf{t}(a)$의 자리에 넣고 나머지 성분은 $0$으로 만듭니다.

거꾸로 $FQ$가 작용하는 공간 $M$이 하나 있으면, 합이 $1$이고 서로 곱하면 $0$인 $\varepsilon_i$들이 $M$을 조각 $\varepsilon_iM$으로 나눕니다. $a = \varepsilon_{\mathsf{t}(a)}\,a\,\varepsilon_{\mathsf{s}(a)}$이므로 $a$는 한 조각에서 다른 조각으로 가는 사상만 줍니다.

이 사전이 있으면 가군에 대해 이미 아는 정리를 표현에 그대로 쓸 수 있습니다. 부분, 몫, 직합, 핵, 상이 모두 맞물리므로 어느 쪽 말로 계산해도 됩니다. 유한차원 표현은 유한 길이인 가군이 되므로 조르당–횔더 정리도 쓸 수 있습니다. 반대로 가군의 준동형을 구하는 일은 꼭짓점마다의 행렬을 구하는 일이 됩니다.

## 증명

:::idea
경로 $p$가 작용하는 선형사상을 $\iota_{\mathsf{t}(p)} \circ V_p \circ \operatorname{pr}_{\mathsf{s}(p)}$로 두면 $\operatorname{pr}_j \circ \iota_i$가 $i \ne j$에서 영사상이라는 것이 이어지지 않는 경로의 곱이 $0$이라는 것과 맞는다. 거꾸로는 $\varepsilon_i$가 만드는 분해를 쓴다. 나머지는 부분가군과 준동형이 이 분해를 지킨다는 데서 나온다.
:::

:::hint
$N$이 $\mathsf{M}(V)$의 부분가군이고 $v \in N$이면 $\varepsilon_i v = \iota_i(v_i)$도 $N$에 속한다. 그래서 $N$은 성분마다의 조건으로 적힌다.
:::

:::hint
$\varphi : \mathsf{M}(V) \to \mathsf{M}(W)$가 준동형이면 $\varphi(\varepsilon_i v) = \varepsilon_i\varphi(v)$이다. 이것으로 $\varphi$가 $V_i$를 $W_i$로 보낸다는 것을 읽는다.
:::

:::proof
**(1).** $M = \bigoplus_{i \in Q_0} V_i$라 하자. 경로 $p$마다 $R_p = \iota_{\mathsf{t}(p)} \circ V_p \circ \operatorname{pr}_{\mathsf{s}(p)} \in L(M, M)$으로 두고, 모든 경로 $p$에서 $\rho(p) = R_p$인 선형사상 $\rho : FQ \to L(M, M)$을 잡는다([[path-algebra|경로 대수]]의 (1)의 (i)). 정의의 작용은 $xv = \rho(x)(v)$이다. 경로 $p$, $q$에 대하여
$$
\begin{aligned}
R_q \circ R_p &= \iota_{\mathsf{t}(q)} \circ V_q \circ \operatorname{pr}_{\mathsf{s}(q)} \\
&\quad \circ \iota_{\mathsf{t}(p)} \circ V_p \circ \operatorname{pr}_{\mathsf{s}(p)}
\end{aligned}
$$
이다. $\mathsf{s}(q) = \mathsf{t}(p)$이면 가운데 $\operatorname{pr}_{\mathsf{s}(q)} \circ \iota_{\mathsf{t}(p)}$가 항등함수이고 [[path-in-a-quiver|퀴버의 경로]]의 (2)의 (i)에 의해 $V_q \circ V_p = V_{qp}$이므로 $R_q \circ R_p = R_{qp}$이다. $\mathsf{s}(q) \ne \mathsf{t}(p)$이면 가운데가 영사상이므로 $R_q \circ R_p$는 영사상이고, 이때 $FQ$에서 $q$와 $p$의 곱도 $0$이다. 양쪽이 $x$, $y$에 대하여 각각 선형이므로 모든 $x, y \in FQ$에서 $\rho(xy) = \rho(x) \circ \rho(y)$이다. 또
$$
\rho(1) = \sum_{i \in Q_0} \iota_i \circ \operatorname{pr}_i
$$
는 $M$의 항등함수이다. [[left-module|왼쪽 가군]]의 (10)의 (ii)에 의해 $\mathsf{M}(V)$는 왼쪽 $FQ$-가군이고 그 벡터공간 구조는 처음의 것이다. $pv$의 식은 $R_p$의 정의이고, $V_{\varepsilon_i}$가 항등함수이므로 $\varepsilon_i v = \iota_i(v_i)$이다.

**(2).** $\varepsilon_i\varepsilon_i = \varepsilon_i$이므로 $\varepsilon_iM$은 $\varepsilon_i m = m$인 $m$ 전체이고, 이것은 부분공간이다. $m \in \varepsilon_{\mathsf{s}(a)}M$이면 $am = \varepsilon_{\mathsf{t}(a)}am \in \varepsilon_{\mathsf{t}(a)}M$이고, $m$을 $am$으로 보내는 함수는 왼쪽 가군의 (10)의 (i)에 의해 선형이다. 따라서 $\mathsf{V}(M)$은 표현이다. $p = \varepsilon_i$이면 $m \in \varepsilon_iM$에서 $pm = m$이고, $p = a_k \cdots a_1$이면 경로 $p$가 화살표의 곱이므로([[path-algebra|경로 대수]]의 (1)의 (iv)) $pm = a_k(\cdots(a_1m))$이다. 어느 경우나 $\mathsf{V}(M)_p(m)$과 같다. $m \in M$이면 $m = 1m = \sum_{i \in Q_0} \varepsilon_i m$이다. $m = \sum_{i \in Q_0} m_i$이고 모든 $i$에서 $m_i \in \varepsilon_iM$이면 $\varepsilon_j m = \sum_{i \in Q_0} \varepsilon_j\varepsilon_i m_i = m_j$이므로 이런 표현은 하나뿐이다.

**(3)의 (i).** (1)에 의해 $\varepsilon_i\mathsf{M}(V) = \iota_i(V_i)$이고 $\iota_i$는 단사이므로 $\iota_i : V_i \to \varepsilon_i\mathsf{M}(V)$는 동형사상이다. $a \in Q_1$이고 $u \in V_{\mathsf{s}(a)}$이면 (1)에 의해 $a\,\iota_{\mathsf{s}(a)}(u) = \iota_{\mathsf{t}(a)}(V_a u)$이다. 이것은 묶음 $(\iota_i)$가 사상이라는 조건이다.

**(3)의 (ii).** $\sigma(v) = \sum_{i \in Q_0} v_i$라 하자. $\sigma$는 선형이고 (2)의 내부 직합에 의해 전단사이다. $p$가 경로이면 (1)과 (2)에 의해 $pv = \iota_{\mathsf{t}(p)}(p\,v_{\mathsf{s}(p)})$이므로 $\sigma(pv) = p\,v_{\mathsf{s}(p)}$이다. 한편 $i \ne \mathsf{s}(p)$이면 $p\,v_i = p\,\varepsilon_{\mathsf{s}(p)}\varepsilon_i v_i = 0$이므로 $p\,\sigma(v) = p\,v_{\mathsf{s}(p)}$이다. 두 식이 같고 양쪽이 $FQ$의 원소에 대하여 선형이므로 모든 $x \in FQ$에서 $\sigma(xv) = x\sigma(v)$이다. 뒤의 문장은 $V = \mathsf{V}(M)$으로 둔 것이다.

**(4)의 (i).** $f$가 사상이면 $\mathsf{M}(f)$는 선형이다. $p$가 경로이면 퀴버의 경로의 (2)의 (ii)에 의해
$$
\begin{aligned}
\mathsf{M}(f)(pv) &= \iota_{\mathsf{t}(p)}\bigl(f_{\mathsf{t}(p)}(V_p(v_{\mathsf{s}(p)}))\bigr) \\
&= \iota_{\mathsf{t}(p)}\bigl(W_p(f_{\mathsf{s}(p)}(v_{\mathsf{s}(p)}))\bigr) \\
&= p\,\mathsf{M}(f)(v)
\end{aligned}
$$
이고, 선형성에 의해 $\mathsf{M}(f)$는 $FQ$-준동형이다. $f$를 $\mathsf{M}(f)$로 보내는 함수는 선형이고, $\mathsf{M}(f)$가 영사상이면 모든 $f_i$가 영사상이므로 단사이다. $\varphi : \mathsf{M}(V) \to \mathsf{M}(W)$가 $FQ$-준동형이라 하자. $u \in V_i$이면 $\varphi(\iota_i(u)) = \varphi(\varepsilon_i\iota_i(u)) = \varepsilon_i\varphi(\iota_i(u)) \in \iota_i(W_i)$이므로 $\varphi(\iota_i(u)) = \iota_i(f_i(u))$인 $f_i(u) \in W_i$가 정확히 하나 있고, $f_i = \operatorname{pr}_i \circ \varphi \circ \iota_i$는 선형이다. $a \in Q_1$이고 $u \in V_{\mathsf{s}(a)}$이면
$$
\begin{aligned}
\iota_{\mathsf{t}(a)}(f_{\mathsf{t}(a)}(V_au)) &= \varphi(a\,\iota_{\mathsf{s}(a)}(u)) \\
&= a\,\varphi(\iota_{\mathsf{s}(a)}(u)) \\
&= \iota_{\mathsf{t}(a)}(W_a(f_{\mathsf{s}(a)}(u)))
\end{aligned}
$$
이므로 $f = (f_i)$는 사상이다. $\varphi$와 $\mathsf{M}(f)$는 모든 $\iota_i(u)$에서 같고 이들의 합이 $\mathsf{M}(V)$의 모든 원소이므로 $\varphi = \mathsf{M}(f)$이다. 항등사상과 합성에 관한 식은 성분마다 분명하다.

**(4)의 (ii).** $\mathsf{M}(f)$는 성분마다 $f_i$를 쓰는 함수이므로, 단사인 것은 모든 $f_i$가 단사인 것과, 전사인 것은 모든 $f_i$가 전사인 것과 같다. 따라서 전단사인 것도 그렇다. $\mathsf{M}(V) \cong \mathsf{M}(W)$이면 그 동형사상은 (i)에 의해 $\mathsf{M}(f)$이고 $f$는 동형사상이다. 거꾸로도 그렇다.

**(4)의 (iii).** 직합이 $\{0\}$인 것은 모든 $V_i$가 $\{0\}$인 것과 같다. $V$가 영표현이 아니면 두 집합은 각각 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 (3)의 (iii)과 [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (6)에 의해 합성을 곱으로 하는 $F$-대수이고, (i)의 함수는 선형인 전단사로서 합성과 항등함수를 보존한다.

**(5)의 (i).** $U$가 부분표현이면 퀴버의 경로의 (2)의 (ii)에 의해 $V_p(U_{\mathsf{s}(p)}) \subseteq U_{\mathsf{t}(p)}$이므로, 모든 $i$에서 $v_i \in U_i$인 $v$ 전체는 부분가군이고 그 작용은 $\mathsf{M}(U)$의 것이다. $U_i = \{u \in V_i : \iota_i(u) \in \mathsf{M}(U)\}$이므로 $U$를 $\mathsf{M}(U)$로 보내는 함수는 단사이다. $N$이 $\mathsf{M}(V)$의 부분가군이라 하고 $U_i = \{u \in V_i : \iota_i(u) \in N\}$으로 두자. $U_i$는 부분공간이고, $u \in U_{\mathsf{s}(a)}$이면 $\iota_{\mathsf{t}(a)}(V_au) = a\,\iota_{\mathsf{s}(a)}(u) \in N$이므로 $V_au \in U_{\mathsf{t}(a)}$이다. 곧 $U$는 부분표현이다. $v \in N$이면 모든 $i$에서 $\iota_i(v_i) = \varepsilon_i v \in N$이므로 $v_i \in U_i$이고, 거꾸로 모든 $i$에서 $v_i \in U_i$이면 $v = \sum_{i \in Q_0} \iota_i(v_i) \in N$이다. 따라서 $N = \mathsf{M}(U)$이다. $U$와 $U'$이 부분표현일 때 $U \subseteq U'$인 것과 $\mathsf{M}(U) \subseteq \mathsf{M}(U')$인 것은 같고, 합과 교집합은 직합의 성분마다 정해지므로 보존된다.

**(5)의 (ii).** $\mathsf{M}(f)(v) = 0$인 것은 모든 $i$에서 $f_i(v_i) = 0$인 것이고, $w \in \operatorname{Ran} \mathsf{M}(f)$인 것은 모든 $i$에서 $w_i \in \operatorname{Ran} f_i$인 것이다. 이것이 핵과 상에 관한 두 식이다. $\pi_U : V \to V/U$에 쓰면 $\mathsf{M}(\pi_U)$는 전사이고 핵이 $\mathsf{M}(U)$이므로 [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (3)의 (ii)에 의해 $\mathsf{M}(V)/\mathsf{M}(U) \cong \mathsf{M}(V/U)$이다. 완전열에 관한 문장은 (i)의 단사성에 의해 $\operatorname{Ran} f = \operatorname{Ker} g$와 $\mathsf{M}(\operatorname{Ran} f) = \mathsf{M}(\operatorname{Ker} g)$가 같다는 것이다.

**(5)의 (iii).** $\mathsf{M}(V)$가 $\mathsf{M}(U^{(k)})$들의 내부 직합이라는 것은 모든 $v$에 대하여 $v = \sum_{k=1}^{m} v^{(k)}$, $v^{(k)} \in \mathsf{M}(U^{(k)})$인 열이 하나씩만 있다는 것이다. 이 조건은 성분마다 갈라진다. 곧 모든 $i$에서 $v_i = \sum_{k=1}^{m} v^{(k)}_i$, $v^{(k)}_i \in U^{(k)}_i$라는 것이다. $V$가 $U^{(k)}$들의 내부 직합이면 모든 $i$에서 그런 $v^{(k)}_i$가 하나씩만 있으므로 $v^{(k)}$도 하나씩만 있다. 거꾸로 $\mathsf{M}(V)$가 내부 직합이고 $u \in V_i$라 하자. $\iota_i(u)$를 나타내는 열의 $i$-성분이 $u = \sum_{k=1}^{m} u^{(k)}$, $u^{(k)} \in U^{(k)}_i$를 준다. 이런 $u^{(k)}$의 열이 둘 있으면 $\iota_i(u^{(k)})$의 열도 $\iota_i(u)$를 나타내는 두 열이므로 둘은 같다. 따라서 $V$는 내부 직합이다.

$X = \bigoplus_{k=1}^{m} V^{(k)}$라 하자. [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (2)의 (iii)에 의해 $X$는 $V^{(k)}$와 동형인 부분표현 $\operatorname{Ran} \iota_k$들의 내부 직합이다. 여기서 $\iota_k$는 표현의 포함 $V^{(k)} \to X$이다. 따라서 $\mathsf{M}(X)$는 $\mathsf{M}(V^{(k)})$와 동형인 부분가군들의 내부 직합이고, [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (2)의 (i)과 (1)의 (iii)에 의해 $\bigoplus_{k=1}^{m} \mathsf{M}(V^{(k)})$와 동형이다.

**(6).** $V$가 유한차원 표현이면 왼쪽 가군의 유한 직합의 (6)을 $F$ 위의 벡터공간에 써서 $\mathsf{M}(V)$는 유한차원이고 차원은 $\sum_{i \in Q_0} \dim_F V_i$이다. 거꾸로 $\mathsf{M}(V)$가 유한차원이면 그 부분공간과 동형인 $V_i$도 유한차원이다. 유한차원이면 $\mathsf{M}(V)$의 기저가 $\mathsf{M}(V)$를 $FQ$ 위에서도 생성하고, [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (5)에 의해 유한 길이이며 길이는 차원 이하이다. $Q$가 비순환이면 $FQ$는 유한차원이므로([[path-algebra|경로 대수]]의 (3)) 왼쪽 가군의 (10)의 (iii)에 의해 유한생성인 것과 유한차원인 것이 같다. $Q$가 비순환이 아니면 $FQ$는 $1$로 생성되지만 같은 (3)에 의해 유한차원이 아니다.
:::

## 예시와 반례

:::example[화살표 하나의 표현이 주는 가군]
$a : 1 \to 2$의 표현 $V$가 $V_1 = V_2 = F$, $V_a = i_F$이면 $\mathsf{M}(V) = F \oplus F$이고
$$
\begin{aligned}
&(\alpha\varepsilon_1 + \beta\varepsilon_2 + \gamma a)(s, t) \\
&\quad = (\alpha s,\ \gamma s + \beta t)
\end{aligned}
$$
입니다. $(1, 0)$이 이 가군을 생성합니다. $a(1, 0) = (0, 1)$이기 때문입니다. $(0, 1)$이 생성하는 부분가군은 $\{0\} \oplus F$이고, 이것은 부분표현 $(\{0\}, F)$에 해당합니다. $F \oplus \{0\}$은 $a$를 곱하면 밖으로 나가므로 부분가군이 아닙니다.
:::

:::example[경로 대수 자신이 주는 표현]
왼쪽 가군 $FQ\varepsilon_i$에 해당하는 표현 $\mathsf{V}(FQ\varepsilon_i)$는 $j$에서 $\operatorname{Path}_Q(i, j)$를 기저로 하는 공간이고, 화살표 $a : j \to k$는 경로 $p$를 $ap$로 보냅니다. $a : 1 \to 2$에서 $i = 1$이면 $\varepsilon_1$이 $1$의 공간의 기저, $a$가 $2$의 공간의 기저이고 $a$는 $\varepsilon_1$을 $a$로 보내므로, 앞의 예의 표현과 동형입니다.
:::

:::counterexample[벡터공간의 부분공간이 모두 부분가군은 아니다]
화살표가 없고 꼭짓점이 둘인 퀴버에서 $V_1 = V_2 = F$라 합시다. 선형사상이 하나도 없으므로 표현의 조건은 비어 있지만, 대각선 $\{(s, s) : s \in F\}$는 $\mathsf{M}(V)$의 부분가군이 아닙니다. $\varepsilon_1(1, 1) = (1, 0)$이 대각선 밖에 있기 때문입니다. $\varepsilon_i$의 작용이 꼭짓점의 구별을 기억합니다.
:::

:::counterexample[유한생성이지만 유한차원이 아닌 가군]
고리 퀴버에서 왼쪽 가군 $FQ$는 $\varepsilon_1 = 1$ 하나로 생성됩니다. 그러나 $F$ 위에서는 $\varepsilon_1, a, aa, \dots$가 필요하여 유한차원이 아닙니다. 해당하는 표현은 무한차원 공간 하나와 그 위에서 $a$를 곱하는 사상입니다.
:::

## 확인 질문

:::check[표현 V 와 W 에서 가군 𝖬(V) 와 𝖬(W) 가 벡터공간으로만 동형이면 V 와 W 도 동형일까요?]
아닙니다. $a : 1 \to 2$에서 $\mathsf{S}_1$과 $\mathsf{S}_2$의 가군은 둘 다 $1$차원이므로 벡터공간으로는 동형입니다. $\varepsilon_1$이 앞의 것에는 항등함수로, 뒤의 것에는 $0$으로 작용하므로 $FQ$-가군으로는 동형이 아닙니다.
:::

:::check[𝖬(V) 의 원소 v 에서 v₁ 만 알고 싶으면 무엇을 곱해야 할까요?]
$\varepsilon_1$을 곱합니다. $\varepsilon_1v = \iota_1(v_1)$은 $1$-성분이 $v_1$이고 나머지 성분이 $0$인 원소입니다. 이것이 $\mathsf{M}(V)$에서 $V$를 되찾는 방법입니다.
:::
