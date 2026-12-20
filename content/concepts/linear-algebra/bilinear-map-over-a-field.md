---
title: 쌍선형사상
title_en: Bilinear Map
aliases: [쌍선형사상, 쌍선형 사상, 쌍선형 범함수, bilinear map, bilinear functional, bilinear map over a field]
kind: definition
field: linear-algebra
msc: ["15A63", "15A69"]
level: undergrad
summary: "체 F 위의 벡터공간 V, W, U 에 대하여 함수 β : V × W → U 가 한 변수를 고정할 때마다 다른 변수에 대해 선형이면 쌍선형사상이라 하고, U = F 이면 쌍선형 범함수라 한다. 쌍선형사상 전체는 값마다의 연산으로 벡터공간이고, 쌍선형사상은 기저 쌍 (b_i, c_j) 에서의 값으로 정해지며 그 값은 아무렇게나 정할 수 있다. 그래서 쌍선형 범함수 전체는 {1, …, n} × {1, …, m} 위의 함수 공간과 동형이고 차원이 nm 이다. ℝⁿ 위에서는 선형대수 3 의 쌍선형 형식과 같은 말이다."
requires: [set, function, cartesian-product, finite-set, number-of-elements-is-unique, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, sum-over-a-finite-set-in-an-abelian-group, function-space-on-a-finite-set, dual-space, quadratic-form]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "8장 Dual spaces and tensors, 5절 Multilinear functions. Tensors, 5.1 Multilinear functions, Definition 5.1(p.239), Example 의 (5.1)(p.240), 5.1.1 Multilinear functions form vector space(p.240), 5.1.2 Dimension of L(V₁, V₂, …, V_p; V) 와 Proposition 5.2, 그 증명의 (5.2)–(5.4)(p.240–241); 7장 Bilinear and quadratic forms, 1.1 Bilinear forms on Rn(p.197–198), Exercises 1.2(p.199)"
    checked: original
    note: "출처 Definition 5.1 은 각 변수에 대해 선형인 p 변수 함수를 다중선형(p-선형) 사상이라 하고 그 집합을 L(V₁, …, V_p; V) 로 쓰며, 값이 F 이면 multilinear functional(tensor), p = 2 이면 'bilinear form' 이라 부른다. 이 항목은 p = 2 만 다루고, 쌍선형사상의 집합에 기호를 두지 않는다(L(V, W) 는 이 사이트에서 선형사상의 공간이다). 값이 F 인 것은 '쌍선형 범함수'라 부른다. (1)은 출처 5.1.1 이고, 출처는 공리의 확인을 독자에게 맡긴다('We leave the details as an exercise'). 이 항목은 확인을 모두 적었다. (5)는 출처 (5.1)의 범함수의 곱 f₁ ⊗ f₂ 의 p = 2 인 경우이다. 이 사이트는 V^∨ 의 원소끼리의 곱에 ⊗ 를 쓰지 않고 (v, w) 에서의 값이 f(v)g(w) 인 함수로만 쓴다(⊗ 는 텐서곱 항목의 v ⊗ w 에 쓴다). (4)는 출처 5.1.2 의 '선형사상이 기저에서의 작용으로 정해지므로 다중선형 함수는 기저 튜플에서의 값으로 정해진다'를 p = 2 에서 증명한 것이다. 5.1.2 는 값이 V 인 경우의 차원 (dim V₁)⋯(dim V_p)(dim V) 를 정해야 할 성분의 개수로 셈하는데, 이 항목은 차원을 값이 F 인 경우((6))에만 진술한다. (6)은 출처 Proposition 5.2 의 p = 2 인 경우이고, 출처의 증명도 기저 쌍에서 값이 1 이거나 0 인 것((5.3), (5.4))으로 계수가 β(b_i, c_j) 로 정해짐을 보인다. 출처는 그렇게 정한 합이 기저 쌍에서 β 와 같으므로 β 와 같다고 하는데, 이 마지막 단계가 (4)의 (i)이다. 출처는 첨수 (j₁, …, j_p) 로 기저를 늘어놓는 차례를 정하지 않는다. 이 항목은 첨수의 집합 {1, …, n} × {1, …, m} 위의 함수 공간으로 옮겨 차례 없이 기저와 차원을 얻는다. 7장 1.1(p.197–198)은 ℝⁿ 위의 쌍선형 형식을 두 변수 각각에 대해 선형인 함수로 정의하고 L(x, y) = Σ a_{j,k}x_k y_j = (Ax, y) 로 행렬에 대응시키는데, 이 항목의 (7)이 가리키는 쌍선형 형식이고 예시 '행렬로 정한 쌍선형 범함수'와 같은 대상이다(첨수를 붙이는 자리는 다르다). 7장 Exercises 1.2(p.199)는 ℝ² 위의 L(x, y) = det[x, y] 의 행렬을 구하라는 문제이고, 그 L 은 같은 예시의 β(x, y) = x₁y₂ − x₂y₁ 과 같은 함수이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.10절 Tensor products, 텐서의 형을 말하는 문단(p.17), Problem 1.49 (a)(p.18)"
    checked: original
    note: "출처 Problem 1.49 (a)는 V × W 에서 U 로의 쌍선형사상(bilinear maps)과 V ⊗ W 에서 U 로의 선형사상 사이의 자연스러운 전단사를 만들라는 문제이고, 출처는 쌍선형사상을 정의 없이 쓴다. 같은 절(p.17)은 (2, 0) 형 텐서를 'bilinear forms' 라 부른다. 이 항목의 정의는 그 뜻(두 변수 각각에 대해 선형)과 같다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "7장 Constructing New Representations, 7.6 Tensor Product of two Representations, 첫 문단(p.33)"
    checked: original
    note: "출처는 텐서곱의 보편 성질을 말하면서 '쌍선형사상 φ : M × M′ → T', 'bilinear map β : M × M′ → P' 를 정의 없이 쓴다. 이 항목의 정의는 그 뜻과 같다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음. 대각합 진술 (6)(7)과 차원 진술을 보완"
updated: 2026-12-20
---

:::statement
$F$는 [[field|체]]이고 $V$, $W$, $U$, $V'$, $W'$, $U'$은 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이다. 영벡터, 벡터의 열과 스칼라의 열, 합의 기호 $\sum$, $F$ 자신을 $F$ 위의 벡터공간으로 보는 것은 [[vector-space-over-a-field|체 위의 벡터공간]]의 것이고, 기저와 좌표는 [[basis-over-a-field|체 위의 기저와 좌표]], 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 선형사상과 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], $L(V, W)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 쌍대공간 $V^\vee$와 쌍대기저 $b_i^\vee$는 [[dual-space|쌍대공간과 쌍대기저]]의 것이다. 함수의 공간 $F^X$, 한 점의 함수 $e_x$, 유한집합 위의 합 $\sum_{x \in X}$, 원소의 개수 $|X|$, 나열은 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]], [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다. [[cartesian-product|곱집합]] $V \times W$ 위의 함수 $\beta$의 $(v, w)$에서의 값을 $\beta(v, w)$로 쓴다.

**쌍선형사상.** 함수 $\beta : V \times W \to U$가 **쌍선형사상**(bilinear map)인 것은 정확히 모든 $v, v' \in V$, $w, w' \in W$, $\alpha \in F$에서
$$
\begin{aligned}
\beta(v + v', w) &= \beta(v, w) + \beta(v', w), \\
\beta(\alpha v, w) &= \alpha\, \beta(v, w), \\
\beta(v, w + w') &= \beta(v, w) + \beta(v, w'), \\
\beta(v, \alpha w) &= \alpha\, \beta(v, w)
\end{aligned}
$$
일 때이다. 곧 $w$를 고정할 때마다 $v$에서의 값이 $\beta(v, w)$인 함수가 $V$에서 $U$로의 선형사상이고, $v$를 고정할 때마다 $w$에서의 값이 $\beta(v, w)$인 함수가 $W$에서 $U$로의 선형사상일 때이다. $U = F$인 쌍선형사상을 $V \times W$ 위의 **쌍선형 범함수**(bilinear functional)라 한다.

**연산.** 쌍선형사상 $\beta, \gamma : V \times W \to U$와 $\alpha \in F$에 대하여 $\beta + \gamma$와 $\alpha\beta$는 모든 $(v, w)$에서
$$
\begin{aligned}
(\beta + \gamma)(v, w) &= \beta(v, w) + \gamma(v, w), \\
(\alpha\beta)(v, w) &= \alpha\, \beta(v, w)
\end{aligned}
$$
인 함수 $V \times W \to U$이다. $V \times W$에서 $U$로의 쌍선형사상 전체의 집합에는 기호를 두지 않고 "$V \times W$에서 $U$로의 쌍선형사상 전체"라고 쓴다.

다음이 성립한다.

1. (벡터공간) $\beta$, $\gamma$가 쌍선형사상이고 $\alpha \in F$이면 $\beta + \gamma$와 $\alpha\beta$도 쌍선형사상이다. 이 두 연산으로 $V \times W$에서 $U$로의 쌍선형사상 전체는 $F$ 위의 벡터공간이고, 그 영벡터는 모든 값이 $0_U$인 함수, $\beta$의 덧셈 역원은 모든 $(v, w)$에서 값이 $-\beta(v, w)$인 함수이다. 두 쌍선형사상이 같은 것은 정확히 모든 $(v, w)$에서 값이 같을 때이다.
2. (일차결합에서의 값) $\beta : V \times W \to U$가 쌍선형사상이면 모든 $v \in V$, $w \in W$에서 $\beta(0_V, w) = 0_U = \beta(v, 0_W)$이다. $v_1, \dots, v_n$이 $V$의 열, $w_1, \dots, w_m$이 $W$의 열이고 $\alpha_1, \dots, \alpha_n$, $\gamma_1, \dots, \gamma_m$이 스칼라의 열이면
   $$
   \begin{aligned}
   &\beta\Bigl(\sum_{i=1}^{n} \alpha_i v_i,\ \sum_{j=1}^{m} \gamma_j w_j\Bigr) \\
   &\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} \alpha_i \gamma_j\, \beta(v_i, w_j)
   \end{aligned}
   $$
   이다. 오른쪽은 $i$마다 안쪽 합 $\sum_{j=1}^{m} \alpha_i\gamma_j\, \beta(v_i, w_j)$를 만든 뒤 그것들을 $i$에 대해 더한 것이다.
3. (선형사상과의 합성) $\beta : V \times W \to U$가 쌍선형사상이고 $A \in L(V', V)$, $B \in L(W', W)$, $C \in L(U, U')$이면, $(v', w')$에서의 값이 $C\bigl(\beta(Av', Bw')\bigr)$인 함수 $V' \times W' \to U'$은 쌍선형사상이다.
4. (기저 쌍 위의 값) $n, m \ge 0$이고 $b_1, \dots, b_n$이 $V$의 기저, $c_1, \dots, c_m$이 $W$의 기저라 하자.
   - (i) 쌍선형사상 $\beta, \gamma : V \times W \to U$가 모든 $i \in \{1, \dots, n\}$, $j \in \{1, \dots, m\}$에서 $\beta(b_i, c_j) = \gamma(b_i, c_j)$이면 $\beta = \gamma$이다.
   - (ii) $\{1, \dots, n\} \times \{1, \dots, m\}$에서 $U$로의 함수 $u$가 있고 그 $(i, j)$에서의 값을 $u_{i,j}$로 쓰면, 모든 $i$, $j$에서 $\beta(b_i, c_j) = u_{i,j}$인 쌍선형사상 $\beta : V \times W \to U$가 정확히 하나 있다. 그것은
     $$
     \begin{aligned}
     &\beta(v, w) \\
     &= \sum_{i=1}^{n} \sum_{j=1}^{m} b_i^\vee(v)\, c_j^\vee(w)\, u_{i,j}
     \end{aligned}
     $$
     인 사상이다.
5. (범함수의 곱) $f \in V^\vee$, $g \in W^\vee$이면 $(v, w)$에서의 값이 $f(v)g(w)$인 함수 $V \times W \to F$는 쌍선형 범함수이다.
6. (쌍선형 범함수의 기저와 차원) (4)와 같이 기저를 잡고 $X = \{1, \dots, n\} \times \{1, \dots, m\}$으로 두자. $(i, j) \in X$마다 $(v, w)$에서의 값이 $b_i^\vee(v)\, c_j^\vee(w)$인 쌍선형 범함수((5))를 $\varepsilon_{i,j}$로 쓴다(이 이름은 이 항목 안에서만 쓴다).
   - (i) 쌍선형 범함수 $\beta$에서의 값이 "$(i, j) \in X$에서의 값이 $\beta(b_i, c_j)$인 함수"인 사상 $\Theta$는 $V \times W$ 위의 쌍선형 범함수 전체에서 $F^X$로의 동형사상이고, 모든 $(i, j) \in X$에서 $\Theta(\varepsilon_{i,j}) = e_{(i,j)}$이다.
   - (ii) 모든 쌍선형 범함수 $\beta$에서
     $$
     \beta = \sum_{i=1}^{n} \sum_{j=1}^{m} \beta(b_i, c_j)\, \varepsilon_{i,j}
     $$
     이고, 오른쪽은 $\sum_{(i,j) \in X} \beta(b_i, c_j)\, \varepsilon_{i,j}$와 같다.
   - (iii) $V \times W$ 위의 쌍선형 범함수 전체는 유한차원이고 그 차원은 $nm$이다. $h : \{1, \dots, nm\} \to X$가 나열이면 길이 $nm$인 열 $\varepsilon_{h(1)}, \dots, \varepsilon_{h(nm)}$은 그 기저이다. 특히 $n = 0$이거나 $m = 0$이면 쌍선형 범함수는 영함수 하나뿐이다.
7. (실수의 경우) $n$이 자연수이고 $F = \mathbb{R}$, $V = W = \mathbb{R}^n$이면(ℝⁿ과 그 두 연산은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (iii)에 의해 체 $\mathbb{R}$ 위의 벡터공간 $F^n$과 같다), 함수 $L : \mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}$가 이 항목의 뜻에서 쌍선형 범함수인 것은 정확히 [[quadratic-form|쌍선형 형식과 이차형식]]의 뜻에서 쌍선형 형식일 때이다.
:::

:::english
Let $F$ be a field and let $V$, $W$, $U$, $V'$, $W'$, $U'$ be vector spaces over $F$. The value of a function $\beta$ on the Cartesian product $V \times W$ at $(v, w)$ is written $\beta(v, w)$.

**Bilinear maps.** A function $\beta : V \times W \to U$ is a **bilinear map** if and only if for all $v, v' \in V$, $w, w' \in W$ and $\alpha \in F$,
$$
\begin{aligned}
\beta(v + v', w) &= \beta(v, w) + \beta(v', w), \\
\beta(\alpha v, w) &= \alpha\, \beta(v, w), \\
\beta(v, w + w') &= \beta(v, w) + \beta(v, w'), \\
\beta(v, \alpha w) &= \alpha\, \beta(v, w);
\end{aligned}
$$
that is, for each fixed $w$ the map sending $v$ to $\beta(v, w)$ is linear from $V$ to $U$, and for each fixed $v$ the map sending $w$ to $\beta(v, w)$ is linear from $W$ to $U$. A bilinear map with $U = F$ is called a **bilinear functional** on $V \times W$.

**Operations.** For bilinear maps $\beta, \gamma : V \times W \to U$ and $\alpha \in F$, $\beta + \gamma$ and $\alpha\beta$ are the functions $V \times W \to U$ with
$$
\begin{aligned}
(\beta + \gamma)(v, w) &= \beta(v, w) + \gamma(v, w), \\
(\alpha\beta)(v, w) &= \alpha\, \beta(v, w)
\end{aligned}
$$
for all $(v, w)$. No symbol is introduced for the set of all bilinear maps from $V \times W$ to $U$.

The following hold.

1. (Vector space) If $\beta$, $\gamma$ are bilinear maps and $\alpha \in F$, then $\beta + \gamma$ and $\alpha\beta$ are bilinear maps. With these two operations, the set of all bilinear maps from $V \times W$ to $U$ is a vector space over $F$; its zero vector is the function all of whose values are $0_U$, and the additive inverse of $\beta$ is the function whose value at every $(v, w)$ is $-\beta(v, w)$. Two bilinear maps are equal exactly when their values agree at every $(v, w)$.
2. (Values at linear combinations) If $\beta : V \times W \to U$ is bilinear, then $\beta(0_V, w) = 0_U = \beta(v, 0_W)$ for all $v \in V$, $w \in W$. If $v_1, \dots, v_n$ is a sequence in $V$, $w_1, \dots, w_m$ a sequence in $W$, and $\alpha_1, \dots, \alpha_n$, $\gamma_1, \dots, \gamma_m$ are sequences of scalars, then
   $$
   \begin{aligned}
   &\beta\Bigl(\sum_{i=1}^{n} \alpha_i v_i,\ \sum_{j=1}^{m} \gamma_j w_j\Bigr) \\
   &\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} \alpha_i \gamma_j\, \beta(v_i, w_j),
   \end{aligned}
   $$
   where the right side is obtained by forming for each $i$ the inner sum $\sum_{j=1}^{m} \alpha_i\gamma_j\, \beta(v_i, w_j)$ and summing these over $i$.
3. (Composition with linear maps) If $\beta : V \times W \to U$ is bilinear and $A \in L(V', V)$, $B \in L(W', W)$, $C \in L(U, U')$, then the function $V' \times W' \to U'$ whose value at $(v', w')$ is $C\bigl(\beta(Av', Bw')\bigr)$ is bilinear.
4. (Values on pairs of basis vectors) Let $n, m \ge 0$, let $b_1, \dots, b_n$ be a basis of $V$ and $c_1, \dots, c_m$ a basis of $W$.
   - (i) If bilinear maps $\beta, \gamma : V \times W \to U$ satisfy $\beta(b_i, c_j) = \gamma(b_i, c_j)$ for all $i \in \{1, \dots, n\}$, $j \in \{1, \dots, m\}$, then $\beta = \gamma$.
   - (ii) If $u$ is a function from $\{1, \dots, n\} \times \{1, \dots, m\}$ to $U$ whose value at $(i, j)$ is written $u_{i,j}$, then there is exactly one bilinear map $\beta : V \times W \to U$ with $\beta(b_i, c_j) = u_{i,j}$ for all $i$, $j$; it is the map
     $$
     \begin{aligned}
     &\beta(v, w) \\
     &= \sum_{i=1}^{n} \sum_{j=1}^{m} b_i^\vee(v)\, c_j^\vee(w)\, u_{i,j}.
     \end{aligned}
     $$
5. (Products of functionals) If $f \in V^\vee$ and $g \in W^\vee$, then the function $V \times W \to F$ whose value at $(v, w)$ is $f(v)g(w)$ is a bilinear functional.
6. (Basis and dimension of the bilinear functionals) Choose bases as in (4) and put $X = \{1, \dots, n\} \times \{1, \dots, m\}$. For each $(i, j) \in X$ let $\varepsilon_{i,j}$ be the bilinear functional whose value at $(v, w)$ is $b_i^\vee(v)\, c_j^\vee(w)$ (by (5); this name is used only in this entry).
   - (i) The map $\Theta$ whose value at a bilinear functional $\beta$ is "the function whose value at $(i, j) \in X$ is $\beta(b_i, c_j)$" is an isomorphism from the space of all bilinear functionals on $V \times W$ onto $F^X$, and $\Theta(\varepsilon_{i,j}) = e_{(i,j)}$ for all $(i, j) \in X$.
   - (ii) For every bilinear functional $\beta$,
     $$
     \beta = \sum_{i=1}^{n} \sum_{j=1}^{m} \beta(b_i, c_j)\, \varepsilon_{i,j},
     $$
     and the right side equals $\sum_{(i,j) \in X} \beta(b_i, c_j)\, \varepsilon_{i,j}$.
   - (iii) The space of all bilinear functionals on $V \times W$ is finite-dimensional of dimension $nm$. If $h : \{1, \dots, nm\} \to X$ is an enumeration, then the sequence $\varepsilon_{h(1)}, \dots, \varepsilon_{h(nm)}$ of length $nm$ is a basis of it. In particular, if $n = 0$ or $m = 0$, the zero function is the only bilinear functional.
7. (The real case) If $n$ is a natural number, $F = \mathbb{R}$ and $V = W = \mathbb{R}^n$ (regarded as a vector space over $\mathbb{R}$), then a function $L : \mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}$ is a bilinear functional in the sense of this entry exactly when it is a bilinear form in the sense of the entry on bilinear and quadratic forms.
:::

## 직관

쌍선형사상은 두 벡터를 받는 "곱셈"입니다. 한쪽을 고정하면 다른 쪽에 대해 선형이므로, 두 일차결합의 곱은 항끼리 모두 곱해 더한 것이 됩니다((2)). 수의 곱 $(x, y)$에서의 값이 $xy$인 함수, 두 측정의 값의 곱 $(v, w)$에서의 값이 $f(v)g(w)$인 함수, 행렬로 정한 $(x, y)$에서의 값이 $x^T A y$인 함수가 모두 그런 곱셈입니다.

이 전개 덕분에 쌍선형사상은 기저 벡터의 쌍 $(b_i, c_j)$에서의 값만 알면 정해지고, 거꾸로 그 $nm$개의 값을 아무렇게나 정해도 그런 쌍선형사상이 하나 있습니다((4)). 값이 수이면 쌍선형 범함수 하나가 $n \times m$개의 수의 표와 같은 정보이므로 그 전체는 $nm$차원입니다((6)). 표의 칸을 한 줄로 늘어놓는 차례는 정할 필요가 없습니다. 칸의 집합 $X$ 위의 함수의 공간 $F^X$가 이미 차원 $|X| = nm$인 벡터공간이기 때문입니다.

쌍선형 조건은 두 변수를 함께 묶은 $V \times W$ 위의 선형사상의 조건과 다릅니다. $\beta(2v, 2w) = 4\beta(v, w)$이므로, $F$에서 $2 \ne 0$이고 $\beta(v, w) \ne 0$이면 $(v, w)$를 $2$배 할 때 값은 $2$배가 아니라 $4$배가 됩니다(아래 반례). 영함수처럼 두 조건을 다 만족하는 함수도 있습니다.

## 증명

:::proof
**(1)** $\beta$, $\gamma$가 쌍선형사상이면, 예를 들어 첫째 변수의 덧셈에 대해
$$
\begin{aligned}
&(\beta + \gamma)(v + v', w) \\
&\quad = \beta(v, w) + \beta(v', w) \\
&\qquad + \gamma(v, w) + \gamma(v', w) \\
&\quad = (\beta + \gamma)(v, w) \\
&\qquad + (\beta + \gamma)(v', w)
\end{aligned}
$$
이다(아벨군 $(U, +)$에서 항의 순서를 바꾼다). 첫째 변수의 스칼라배에 대해서는 [[vector-space-over-a-field|체 위의 벡터공간]]의 정의의 스칼라배의 조건 (iii)에 의해 $(\beta + \gamma)(\alpha v, w) = \alpha\beta(v, w) + \alpha\gamma(v, w) = \alpha(\beta + \gamma)(v, w)$이다. 둘째 변수의 두 조건도 $v$와 $w$의 자리를 바꾸어 같은 계산으로 성립한다. $\alpha\beta$에 대해서는 같은 정의의 (iii)과 (i)과 $F$의 곱의 가환성에 의해
$$
\begin{aligned}
(\alpha\beta)(v + v', w) &= \alpha\beta(v, w) \\
&\quad + \alpha\beta(v', w), \\
(\alpha\beta)(\alpha' v, w) &= \alpha(\alpha'\beta(v, w)) \\
&= \alpha'\bigl(\alpha\beta(v, w)\bigr)
\end{aligned}
$$
이고 둘째 변수도 같다. 따라서 두 연산은 쌍선형사상 전체 위의 연산이다. 벡터공간의 조건: 덧셈의 결합법칙과 교환법칙, 스칼라배의 조건 (i)–(iv)는 모두 함수의 값마다의 등식이고, 각 $(v, w)$에서 그 등식은 $U$가 벡터공간이라는 것으로 성립하므로 함수의 같음에 의해 성립한다. 모든 값이 $0_U$인 함수 $\zeta$는 네 조건의 양변이 모두 $0_U$이므로 쌍선형사상이고(스칼라배에는 [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (i)의 $\alpha 0_U = 0_U$), 모든 $\beta$에서 $\beta + \zeta = \beta$이다. $(-1)\beta$는 앞에서 보인 대로 쌍선형사상이고, 같은 항목의 (1)의 (iii)에 의해 그 값은 $-\beta(v, w)$이므로 $\beta + (-1)\beta = \zeta$이다. 따라서 $(\text{쌍선형사상 전체}, +)$는 아벨군이고 스칼라배의 조건이 성립하므로 벡터공간이다. 마지막 문장은 함수의 같음이다.

**(2)** $w$를 고정하면 $v$에서의 값이 $\beta(v, w)$인 함수가 선형사상이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $\beta(0_V, w) = 0_U$이고, 둘째 변수도 같다. 같은 (1)을 첫째 변수에 쓰고, 다시 각 $i$에서 둘째 변수에 쓰면
$$
\begin{aligned}
&\beta\Bigl(\sum_{i=1}^{n} \alpha_i v_i,\ \sum_{j=1}^{m} \gamma_j w_j\Bigr) \\
&\quad = \sum_{i=1}^{n} \alpha_i\, \beta\Bigl(v_i,\ \sum_{j=1}^{m} \gamma_j w_j\Bigr) \\
&\quad = \sum_{i=1}^{n} \alpha_i \sum_{j=1}^{m} \gamma_j\, \beta(v_i, w_j)
\end{aligned}
$$
이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 (4)의 (iv)에 의해 $\alpha_i \sum_{j} \gamma_j \beta(v_i, w_j) = \sum_{j} (\alpha_i\gamma_j) \beta(v_i, w_j)$이므로 주장이 성립한다.

**(3)** 함수를 $\delta$라 하자. $w' \in W'$을 고정하면 $v'$에서의 값이 $\delta(v', w')$인 함수는 세 선형사상 $A$, $v$에서의 값이 $\beta(v, Bw')$인 함수, $C$의 합성이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 선형사상이다. $v'$을 고정하면 $w'$에서의 값이 $\delta(v', w')$인 함수는 $B$, $w$에서의 값이 $\beta(Av', w)$인 함수, $C$의 합성이므로 같은 이유로 선형사상이다.

**(4)의 (i)** $v \in V$, $w \in W$이면 [[dual-space|쌍대공간과 쌍대기저]]의 (2)의 (iii)에 의해 $v = \sum_{i=1}^{n} b_i^\vee(v) b_i$, $w = \sum_{j=1}^{m} c_j^\vee(w) c_j$이다. (2)에 의해
$$
\begin{aligned}
&\beta(v, w) \\
&\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} b_i^\vee(v)\, c_j^\vee(w)\, \beta(b_i, c_j)
\end{aligned}
$$
이고 $\gamma(v, w)$도 같은 식에 $\gamma(b_i, c_j)$를 넣은 것이다. 가정에 의해 두 식이 같으므로 $\beta(v, w) = \gamma(v, w)$이다.

**(4)의 (ii)** 주어진 식으로 $\beta$를 정한다. $w$를 고정하고 $\lambda_i = \sum_{j=1}^{m} c_j^\vee(w)\, u_{i,j} \in U$로 두면 [[vector-space-over-a-field|체 위의 벡터공간]]의 (4)의 (iv)에 의해 $\beta(v, w) = \sum_{i=1}^{n} b_i^\vee(v)\, \lambda_i$이다. 이것은 [[dual-space|쌍대공간과 쌍대기저]]의 (1)에서 $W$ 대신 $U$, $w_i$ 대신 $\lambda_i$로 둔 사상, 곧 $b_i$를 $\lambda_i$로 보내는 선형사상의 $v$에서의 값이다(좌표가 $b_i^\vee(v)$이므로). 따라서 $v$에서의 값이 $\beta(v, w)$인 함수는 선형이다. 둘째 변수: $v$를 고정하고 $\mu_j = \sum_{i=1}^{n} b_i^\vee(v)\, u_{i,j}$로 두면, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)와 (2)의 (i)(반복 합의 순서 바꾸기)와 같은 항목의 (6)의 (ii)에 의해
$$
\beta(v, w) = \sum_{j=1}^{m} c_j^\vee(w)\, \mu_j
$$
이고, 같은 이유로 $w$에서의 값이 $\beta(v, w)$인 함수는 선형이다. 그래서 $\beta$는 쌍선형사상이다. [[dual-space|쌍대공간과 쌍대기저]]의 (2)의 (i)에 의해 $c_j^\vee(c_l)$은 $j = l$일 때만 $1$이고 그 밖에는 $0$이므로, $w = c_l$일 때 [[vector-space-over-a-field|체 위의 벡터공간]]의 (4)의 (v)에 의해 $\lambda_i = \sum_{j=1}^{m} c_j^\vee(c_l)\, u_{i,j} = u_{i,l}$이다. 같은 이유로 $\beta(b_k, c_l) = \sum_{i=1}^{n} b_i^\vee(b_k)\, u_{i,l} = u_{k,l}$이다. 유일성은 (i)이다.

**(5)** $g(w)$를 고정하면 $v$에서의 값이 $f(v)g(w)$인 함수는 선형사상 $f$에 스칼라 $g(w)$를 곱한 것이므로 선형이다($f(v + v')g(w) = f(v)g(w) + f(v')g(w)$, $f(\alpha v)g(w) = \alpha f(v)g(w)$). $v$를 고정한 둘째 변수도 $g$의 선형성과 $F$의 곱의 가환성에 의해 같다.

**(6)의 (i)** $\Theta$가 선형인 것: 모든 $(i, j)$에서 $(\beta + \gamma)(b_i, c_j) = \beta(b_i, c_j) + \gamma(b_i, c_j)$이고 $(\alpha\beta)(b_i, c_j) = \alpha\beta(b_i, c_j)$이므로, [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (1)의 연산과 함수의 같음에 의해 $\Theta(\beta + \gamma) = \Theta\beta + \Theta\gamma$, $\Theta(\alpha\beta) = \alpha\Theta\beta$이다. 단사: $\Theta\beta = \Theta\gamma$이면 (4)의 (i)에 의해 $\beta = \gamma$이다. 전사: $a \in F^X$이면 (4)의 (ii)에서 $U = F$, $u_{i,j} = a(i, j)$로 둔 쌍선형 범함수 $\beta$가 $\Theta\beta = a$를 만족한다. 따라서 $\Theta$는 동형사상이다. $\varepsilon_{i,j}(b_k, c_l) = b_i^\vee(b_k)\, c_j^\vee(c_l)$은 [[dual-space|쌍대공간과 쌍대기저]]의 (2)의 (i)에 의해 $(k, l) = (i, j)$이면 $1$, 아니면 $0$이므로 $\Theta(\varepsilon_{i,j}) = e_{(i,j)}$이다.

**(6)의 (ii)** $X$는 유한집합이다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)). [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (3)에 의해 $\Theta\beta = \sum_{(i,j) \in X} \beta(b_i, c_j)\, e_{(i,j)}$이다. $\Theta^{-1}$은 선형사상이므로([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)) 군 준동형이고, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)와 (i)의 $\Theta^{-1}(e_{(i,j)}) = \varepsilon_{i,j}$에 의해
$$
\beta = \Theta^{-1}(\Theta\beta) = \sum_{(i,j) \in X} \beta(b_i, c_j)\, \varepsilon_{i,j}
$$
이다(스칼라배는 선형사상이 보존한다). 같은 항목의 (9)(곱집합 위의 합 = 반복 합)와 (2)의 (i)(정수 구간 위의 합 = 열의 합)에 의해 이것은 반복 합 $\sum_{i=1}^{n} \sum_{j=1}^{m} \beta(b_i, c_j)\, \varepsilon_{i,j}$와 같다.

**(6)의 (iii)** [[finite-set|유한집합과 원소의 개수]]의 (F2)와 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]에 의해 $|\{1, \dots, n\}| = n$, $|\{1, \dots, m\}| = m$이고, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)에 의해 $|X| = nm$이다. [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4)에 의해 나열 $h$에 대해 $e_{h(1)}, \dots, e_{h(nm)}$은 $F^X$의 기저이다. 동형사상 $\Theta^{-1}$은 기저를 기저로 보내므로([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)) $\varepsilon_{h(1)}, \dots, \varepsilon_{h(nm)}$은 기저이고, 차원은 $nm$이다([[dimension-over-a-field|체 위의 차원]]의 (4)). $n = 0$이거나 $m = 0$이면 차원이 $0$이므로 같은 항목의 (6)에 의해 원소는 영벡터, 곧 영함수 하나뿐이다.

**(7)** [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (iii)에 의해 ℝⁿ의 덧셈과 실수배는 $\mathbb{R}$ 위의 벡터공간 $F^n$의 두 연산과 같다. $L$이 이 항목의 뜻에서 쌍선형이면 첫째 변수에 대해 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)을 쓰면 $L(\alpha x + \beta x', y) = \alpha L(x, y) + \beta L(x', y)$이고, 둘째 변수도 같다. 이것이 [[quadratic-form|쌍선형 형식과 이차형식]]의 조건 (i), (ii)이다. 거꾸로 (i)이 성립하면 $\alpha = \beta = 1$로 두어 $L(x + x', y) = L(x, y) + L(x', y)$를 얻고, $x' = x$, $\beta = 0$으로 두면 $\alpha x + 0x = \alpha x$이고 $0 L(x, y) = 0$이므로 $L(\alpha x, y) = \alpha L(x, y)$를 얻는다. (ii)에서 둘째 변수의 두 조건을 같은 방법으로 얻는다. 따라서 두 뜻은 같다.
:::

## 예시와 반례

:::example[행렬로 정한 쌍선형 범함수]
$F$가 체이고 $A$가 $n \times m$ 행렬이면 $\beta(x, y) = \sum_{i=1}^{n} \sum_{j=1}^{m} x_i\, a_{i,j}\, y_j$인 $\beta : F^n \times F^m \to F$는 쌍선형 범함수이다. 표준기저로 (4)의 (ii)에서 $u_{i,j} = a_{i,j}$로 둔 것이 바로 이 식이기 때문이다([[dual-space|쌍대공간과 쌍대기저]]의 (6)의 $e_i^\vee(x) = x_i$). 거꾸로 $F^n \times F^m$ 위의 모든 쌍선형 범함수는 $a_{i,j} = \beta(e_i, e_j)$로 이렇게 쓰인다((4)의 (i)). 예를 들어 $F = \mathbb{Q}$, $n = m = 2$에서 $\beta(x, y) = x_1 y_2 - x_2 y_1$은 $a_{1,2} = 1$, $a_{2,1} = -1$, $a_{1,1} = a_{2,2} = 0$인 경우이다.
:::

:::example[(6)의 기저에 관한 좌표]
위의 $\beta(x, y) = x_1 y_2 - x_2 y_1$을 (6)의 (ii)로 쓰면 $\beta = \varepsilon_{1,2} - \varepsilon_{2,1}$이다. 실제로 $\varepsilon_{1,2}(x, y) = x_1 y_2$, $\varepsilon_{2,1}(x, y) = x_2 y_1$이다. 네 칸의 표 $\Theta\beta$는 $(1, 2)$에서 $1$, $(2, 1)$에서 $-1$, 나머지에서 $0$이다.
:::

:::counterexample[수의 곱은 곱집합 위의 선형사상이 아니다]
$\beta : \mathbb{Q} \times \mathbb{Q} \to \mathbb{Q}$, $\beta(x, y) = xy$는 쌍선형이다. 그러나 $(x, y)$를 함께 $2$배 하면 $\beta(2x, 2y) = 4xy$이므로, $(1, 1)$에서 $\beta(2, 2) = 4 \ne 2 = 2\beta(1, 1)$이다. 또 $\beta(1, 0) + \beta(0, 1) = 0 \ne 1 = \beta(1, 1)$이다. 두 변수를 함께 더하거나 함께 수배하는 규칙은 쌍선형사상의 조건이 아니다.
:::

## 확인 질문

:::check[$\beta : V \times W \to U$가 쌍선형이면 $\beta(-v, -w)$는 무엇인가?]
첫째 변수와 둘째 변수에서 한 번씩 $-1$을 꺼내면 $\beta(-v, -w) = (-1)(-1)\beta(v, w) = \beta(v, w)$이다([[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (iii)으로 $-v = (-1)v$).
:::

:::check[$\dim_F V = 2$, $\dim_F W = 3$이면 $V \times W$ 위의 쌍선형 범함수 전체의 차원은?]
(6)의 (iii)에 의해 $2 \cdot 3 = 6$이다. 곱집합 $V \times W$를 두 공간의 "합"처럼 보아 $2 + 3 = 5$로 세면 틀린다.
:::

:::check[$f \in V^\vee$이고 $g = o \in W^\vee$이면 (5)의 쌍선형 범함수는 무엇인가?]
모든 $(v, w)$에서 $f(v)g(w) = f(v) \cdot 0 = 0$이므로 영함수이다. 그래서 (5)의 곱은 $f \ne o$이어도 $0$일 수 있다.
:::
