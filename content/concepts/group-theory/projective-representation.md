---
title: 사영 표현
title_en: "Projective Representations of Finite Groups"
aliases: [군의 사영 표현, projective representation, 사영 동치, projectively equivalent representations, 사영 표현의 코사이클]
kind: theorem
field: group-theory
msc: ["20C25", "20J06"]
level: undergrad
summary: 곱을 0 이 아닌 복소수배까지만 지키는 함수를 사영 표현이라 한다. 곱에 끼어드는 수는 2-코사이클이고, 스칼라를 고쳐 보통의 표현으로 만들 수 있는 것은 정확히 그 류가 1 일 때이다. 류의 위수는 차원을 나누며, 모든 코사이클이 사영 표현에서 나온다.
requires: [group, representation-of-a-group, general-linear-group-of-a-vector-space, matrices-and-linear-maps-over-a-field, schur-multiplier, linear-maps-over-a-field, finitely-generated-projective-module, order-of-an-element, function-space-on-a-finite-set, low-degree-cocycles, determinant-over-a-field, determinant-function-over-a-commutative-ring]
proof: full
sources:
  - ref: hatui-singla-projective-representations
    loc: "1절, Definition 1.0.1, Example 1.0.3, Definition 1.0.4, Definition 1.0.5 p.3, Lemma 1.0.8, Lemma 1.0.9 p.4, Remark 1.0.10 pp.4–5; 2절, 꼬인 군대수의 정의와 Lemma 2.0.1 p.8; 2.1절, Definition 2.1.2 p.9"
    checked: original
    note: "출처는 임의의 체 위의 유한차원 벡터공간에서 정의하고 정의에서 ρ(1) = Id_V 를 요구한다. 이 항목은 ℂ 위에서 정의하고 그 조건을 빼며, 코사이클이 정규화된 것과 그 조건이 같다는 것을 (1)로 적는다. 사영 동치의 정의에서도 출처는 스칼라 함수가 1 에서 1 일 것을 요구한다. (5)의 사영 표현은 출처의 Definition 2.1.2 의 α-regular representation 이고, 꼬인 군대수의 곱 u_x u_y = α(x, y)u_{xy} 에서 왼쪽에 u_x 를 곱하는 것이다. 순환군에 대한 확인 질문은 Remark 1.0.10 과 그 증명이다. '원소가 넷인 군의 2차원 사영 표현'은 Example 1.0.3 과 같은 군과 차원의 예이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 유한 [[group|군]]이고 $e$가 그 항등원이라 하자. $\mathbb{C}$ 위의 유한차원 벡터공간, $\dim_{\mathbb{C}}$, 군의 표현은 [[representation-of-a-group|군의 표현]]의 것이고, $GL(V)$는 [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]], 선형사상의 스칼라배 $\alpha T$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. $H^2(G, \mathbb{C}^{\times})$와 그 곱 표기, $(d^1h)(x, y) = h(x)h(y)h(xy)^{-1}$은 [[schur-multiplier|슈어 곱셈자]]의 것이다.

**사영 표현.** $V$가 $\mathbb{C}$ 위의 유한차원 벡터공간이고 $V \ne \{0_V\}$라 하자. 함수 $\rho : G \to GL(V)$가 있어 모든 $x, y \in G$에서
$$
\rho(x) \circ \rho(y) = f(x, y)\,\rho(xy)
$$
인 $f(x, y) \in \mathbb{C}^{\times}$가 있으면, 쌍 $(V, \rho)$를 $G$의 **사영 표현**(projective representation)이라 하고 $\dim_{\mathbb{C}} V$를 그 **차원**이라 한다. $\rho(e) = i_V$는 요구하지 않는다. 수 $f(x, y)$는 $\rho$로 정해지며(아래 (1)), 함수 $f : G \times G \to \mathbb{C}^{\times}$를 $f_\rho$로 쓰고 이 사영 표현의 **코사이클**이라 한다. $V \ne \{0_V\}$인 표현은 $f_\rho$의 값이 모두 $1$인 사영 표현과 같은 것이다.

**사영 동치.** $(V, \rho)$와 $(V', \rho')$이 $G$의 사영 표현이라 하자. [[linear-maps-over-a-field|동형사상]] $P : V \to V'$과 함수 $h : G \to \mathbb{C}^{\times}$가 있어 모든 $x \in G$에서
$$
\rho'(x) = h(x)\,P \circ \rho(x) \circ P^{-1}
$$
이면 두 사영 표현이 **사영 동치**(projectively equivalent)라 한다.

여기의 "사영"은 스칼라배를 무시한다는 뜻이며, 정사영이나 [[finitely-generated-projective-module|사영 가군]]의 "사영"과는 다른 말이다. 다음이 성립한다. (1)–(4)에서 $(V, \rho)$는 $G$의 사영 표현이다.

1. (코사이클) 각 $f_\rho(x, y)$는 하나뿐이고 $f_\rho \in Z^2(G, \mathbb{C}^{\times})$이다. $\rho(e) = f_\rho(e, e)\,i_V$이다. 따라서 $f_\rho$가 정규화된 것은 정확히 $\rho(e) = i_V$일 때이다.
2. (스칼라를 바꾸기) $(V', \rho')$이 위의 $P$와 $h$로 $(V, \rho)$와 사영 동치이면 $f_{\rho'} = f_\rho \cdot d^1h$이다. 곧 사영 동치인 두 사영 표현의 코사이클은 같은 류를 갖고, 두 차원은 같다. 거꾸로 $f \in Z^2(G, \mathbb{C}^{\times})$이고 $[f] = [f_\rho]$이면, $x$에서의 값이 $h(x)\rho(x)$인 함수와 $V$의 쌍이 코사이클이 $f$인 사영 표현이 되는 함수 $h : G \to \mathbb{C}^{\times}$가 있다.
3. (표현이 되는 조건) 모든 $x$에서의 값이 $h(x)\rho(x)$인 함수가 $G$의 표현이 되는 $h : G \to \mathbb{C}^{\times}$가 있는 것은 정확히 $[f_\rho] = 1$일 때이다.
4. (차원) $d = \dim_{\mathbb{C}} V$이면 $[f_\rho]^d = 1$이다. 따라서 $H^2(G, \mathbb{C}^{\times})$에서 $[f_\rho]$의 [[order-of-an-element|위수]]는 $d$를 나눈다. 특히 $d = 1$이면 $[f_\rho] = 1$이다.
5. (모든 코사이클이 나온다) $f \in Z^2(G, \mathbb{C}^{\times})$라 하자. $\mathbb{C}^G$와 한 점의 함수 $e_y$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 것이다. 각 $x \in G$에 대하여 모든 $y \in G$에서
   $$
   \rho_f(x)\,e_y = f(x, y)\,e_{xy}
   $$
   인 선형사상 $\rho_f(x) : \mathbb{C}^G \to \mathbb{C}^G$가 정확히 하나 있고, $(\mathbb{C}^G, \rho_f)$는 차원이 $|G|$이고 코사이클이 $f$인 $G$의 사영 표현이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Finite-dimensional vector spaces over $\mathbb{C}$, $\dim_{\mathbb{C}}$, representations, $GL(V)$ and scalar multiples $\alpha T$ of linear maps are those of the corresponding entries. The group $H^2(G, \mathbb{C}^{\times})$, its multiplicative notation and $(d^1h)(x, y) = h(x)h(y)h(xy)^{-1}$ are those of the entry on the Schur multiplier.

**Projective representations.** Let $V$ be a finite-dimensional vector space over $\mathbb{C}$ with $V \ne \{0_V\}$. If $\rho : G \to GL(V)$ is a function such that for all $x, y \in G$ there is $f(x, y) \in \mathbb{C}^{\times}$ with
$$
\rho(x) \circ \rho(y) = f(x, y)\,\rho(xy),
$$
then the pair $(V, \rho)$ is called a **projective representation** of $G$, and $\dim_{\mathbb{C}} V$ is called its **dimension**. We do not require $\rho(e) = i_V$. The number $f(x, y)$ is determined by $\rho$ (see (1) below); the function $f : G \times G \to \mathbb{C}^{\times}$ is written $f_\rho$ and called the **cocycle** of this projective representation. A representation with $V \ne \{0_V\}$ is the same thing as a projective representation for which all values of $f_\rho$ are $1$.

**Projective equivalence.** Let $(V, \rho)$ and $(V', \rho')$ be projective representations of $G$. If there are an isomorphism $P : V \to V'$ and a function $h : G \to \mathbb{C}^{\times}$ with
$$
\rho'(x) = h(x)\,P \circ \rho(x) \circ P^{-1}
$$
for all $x \in G$, the two projective representations are called **projectively equivalent**.

Here "projective" means that scalar multiples are ignored; it is a different word from the "projection" of an orthogonal projection and the "projective" of a projective module. The following hold. In (1)–(4), $(V, \rho)$ is a projective representation of $G$.

1. (The cocycle) Each $f_\rho(x, y)$ is unique and $f_\rho \in Z^2(G, \mathbb{C}^{\times})$. We have $\rho(e) = f_\rho(e, e)\,i_V$. Hence $f_\rho$ is normalized exactly when $\rho(e) = i_V$.
2. (Changing scalars) If $(V', \rho')$ is projectively equivalent to $(V, \rho)$ by the above $P$ and $h$, then $f_{\rho'} = f_\rho \cdot d^1h$. Thus the cocycles of projectively equivalent projective representations have the same class, and the dimensions are equal. Conversely, if $f \in Z^2(G, \mathbb{C}^{\times})$ and $[f] = [f_\rho]$, then there is a function $h : G \to \mathbb{C}^{\times}$ such that $V$ with the function whose value at $x$ is $h(x)\rho(x)$ is a projective representation with cocycle $f$.
3. (When it becomes a representation) There is $h : G \to \mathbb{C}^{\times}$ such that the function whose value at each $x$ is $h(x)\rho(x)$ is a representation of $G$ exactly when $[f_\rho] = 1$.
4. (Dimension) If $d = \dim_{\mathbb{C}} V$, then $[f_\rho]^d = 1$. Hence the order of $[f_\rho]$ in $H^2(G, \mathbb{C}^{\times})$ divides $d$. In particular, $[f_\rho] = 1$ if $d = 1$.
5. (Every cocycle occurs) Let $f \in Z^2(G, \mathbb{C}^{\times})$. The space $\mathbb{C}^G$ and the functions $e_y$ of one point are those of the entry on function spaces on a finite set. For each $x \in G$ there is exactly one linear map $\rho_f(x) : \mathbb{C}^G \to \mathbb{C}^G$ with
   $$
   \rho_f(x)\,e_y = f(x, y)\,e_{xy}
   $$
   for all $y \in G$, and $(\mathbb{C}^G, \rho_f)$ is a projective representation of $G$ of dimension $|G|$ with cocycle $f$.
:::

## 직관

표현은 $\rho(x)\rho(y) = \rho(xy)$인 함수입니다. 여기서 등식을 "$0$이 아닌 수배까지 같다"로 늦춘 것이 사영 표현입니다. 벡터 자체가 아니라 벡터가 정하는 직선만 보는 상황에서는 $T$와 $\alpha T$가 같은 일을 하므로 이런 함수가 자연스럽게 나옵니다. 스칼라배를 모두 같은 것으로 보면 $\rho$는 준동형입니다. 표현과의 차이는 그 준동형을 $GL(V)$의 원소로 적으려고 대표를 골랐다는 데서 생깁니다.

이 모양은 군의 확대에서 단면을 고르던 것과 같습니다. 단면의 어긋남이 인자계였듯이 대표의 어긋남이 $f_\rho$이고, 세 원소의 곱을 두 가지로 묶어 계산하면 2-코사이클 조건이 나옵니다. 대표를 $h(x)$배로 바꾸면 $f_\rho$는 $d^1h$만큼 바뀝니다. 그래서 대표를 잘 골라 어긋남을 없앨 수 있는지는 류 $[f_\rho]$가 $1$인지로 정해집니다.

(4)는 행렬식을 취한 것입니다. 행렬식은 수이므로 $\det \rho(x)$는 스칼라를 고치는 함수로 쓸 수 있고, $\alpha T$의 행렬식에는 $\alpha$가 차원만큼 거듭제곱되어 나옵니다.

## 증명

:::idea
(1)은 $\rho(x)\rho(y)\rho(z)$를 두 가지로 묶는다. (4)는 정의의 등식에 행렬식을 취한다. (5)는 $\rho_f(x)\rho_f(y)$와 $\rho_f(xy)$를 $e_z$에서 견주는데, 두 계수가 맞는 것이 바로 2-코사이클 조건이다.
:::

:::hint
$V \ne \{0_V\}$이므로 $\rho(xy)$는 영사상이 아니다. $\alpha\,\rho(xy) = \beta\,\rho(xy)$이면 $\alpha = \beta$이다.
:::

:::proof
$T \in GL(V)$이고 $V \ne \{0_V\}$이면 $T$는 영사상이 아니므로, $\alpha, \beta \in \mathbb{C}$에서 $\alpha T = \beta T$이면 $\alpha = \beta$이다. 합성에서 스칼라를 앞으로 뺄 수 있다는 것은 체 위의 행렬과 선형사상의 (2)의 (ii)이다.

**(1)** 앞 문단에 의해 $f = f_\rho$의 값은 하나뿐이다. $x, y, z \in G$이면
$$
\begin{aligned}
&(\rho(x)\rho(y))\rho(z) \\
&\quad = f(x, y)f(xy, z)\,\rho(xyz), \\
&\rho(x)(\rho(y)\rho(z)) \\
&\quad = f(y, z)f(x, yz)\,\rho(xyz)
\end{aligned}
$$
이다. 두 왼쪽이 같으므로 $f(x, y)f(xy, z) = f(y, z)f(x, yz)$이고 $f \in Z^2(G, \mathbb{C}^{\times})$이다. $\rho(e)\rho(e) = f(e, e)\rho(e)$의 양변에 $\rho(e)^{-1}$을 합성하면 $\rho(e) = f(e, e)\,i_V$이다. [[low-degree-cocycles|낮은 차수의 코사이클]]의 (3)의 (i)에 의해 $f$가 정규화된 것은 정확히 $f(e, e) = 1$일 때, 곧 $\rho(e) = i_V$일 때이다.

**(2)** $f = f_\rho$라 하면
$$
\begin{aligned}
&\rho'(x)\rho'(y) \\
&\quad = h(x)h(y)\,P\rho(x)\rho(y)P^{-1} \\
&\quad = h(x)h(y)f(x, y)\,P\rho(xy)P^{-1} \\
&\quad = f(x, y)h(x)h(y)h(xy)^{-1}\rho'(xy)
\end{aligned}
$$
이므로 $f_{\rho'} = f \cdot d^1h$이다. $P$가 동형사상이므로 차원은 같다. 거꾸로 $[f] = [f_\rho]$이면 $f = f_\rho \cdot d^1h$인 $h$가 있고, $P = i_V$와 이 $h$로 정한 $\rho'(x) = h(x)\rho(x)$에 앞의 계산을 쓰면 $\rho'$은 코사이클이 $f$인 사영 표현이다.

**(3)** $\rho'(x) = h(x)\rho(x)$가 표현이면 $f_{\rho'}$의 값은 모두 $1$이고 (2)에 의해 $[f_\rho] = [f_{\rho'}] = 1$이다. 거꾸로 $[f_\rho] = 1$이면 (2)를 값이 $1$뿐인 $f$에 쓴다. 그때의 $\rho'$은 $\rho'(x)\rho'(y) = \rho'(xy)$를 만족하므로 준동형이다.

**(4)** $D(x) = \det \rho(x)$라 하자. [[determinant-over-a-field|체 위의 행렬식]]의 (6)의 (ii)에 의해 $D(x) \ne 0$이다. $\alpha \in \mathbb{C}$이고 $T \in L(V, V)$이면 $\alpha T = (\alpha\,i_V) \circ T$이고, $V$의 기저에 관한 $\alpha\,i_V$의 행렬은 $\alpha I_d$이다. 따라서 같은 항목의 (6)의 (i)과 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)에 의해 $\det(\alpha T) = \alpha^d \det T$이다. 정의의 등식에 행렬식을 취하면 $D(x)D(y) = f_\rho(x, y)^d D(xy)$, 곧 $f_\rho^d = d^1D$이다. 따라서 $[f_\rho]^d = 1$이고, 위수에 관한 문장은 원소의 위수의 (2)이다.

**(5)** 유한집합 위의 함수 공간의 (6)에 의해 $\rho_f(x)$가 정확히 하나 있고, (4)에 의해 $\dim_{\mathbb{C}} \mathbb{C}^G = |G| \ge 1$이다. $x, y, z \in G$이면
$$
\begin{aligned}
&\rho_f(x)\rho_f(y)\,e_z \\
&\quad = f(y, z)f(x, yz)\,e_{xyz} \\
&\quad = f(x, y)f(xy, z)\,e_{xyz} \\
&\quad = f(x, y)\,\rho_f(xy)\,e_z
\end{aligned}
$$
이다. 가운데 등호가 2-코사이클 조건이다. $e_z$에서의 값이 모두 같은 두 선형사상은 같으므로 $\rho_f(x)\rho_f(y) = f(x, y)\rho_f(xy)$이다. 낮은 차수의 코사이클의 (2)에 의해 $\rho_f(e)e_z = f(e, z)e_z = f(e, e)e_z$이므로 $\rho_f(e) = f(e, e)\,i_{\mathbb{C}^G}$이고, $\rho_f(x)\rho_f(x^{-1})$은 $i_{\mathbb{C}^G}$의 $0$이 아닌 스칼라배이다. 벡터공간의 일반선형군의 (2)의 (iii)에 의해 $\rho_f(x) \in GL(\mathbb{C}^G)$이다.
:::

## 예시와 반례

:::example[원소가 넷인 군의 2차원 사영 표현]
$G = \mathbb{Z}_2 \times \mathbb{Z}_2$이고 $V = \mathbb{C}^2$라 합시다. 행렬
$$
X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad
Y = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
$$
은 $X^2 = Y^2 = I_2$이고 $XY = -YX$입니다. $i, k \in \{0, 1\}$에서 $([i], [k])$를 $X^iY^k$가 정하는 선형사상으로 보내면 사영 표현이 됩니다. 곱할 때마다 많아야 부호가 생기기 때문입니다. 이것은 스칼라를 어떻게 고쳐도 표현이 되지 않습니다. $G$가 아벨군이므로 표현의 값은 서로 교환되어야 하는데, $\alpha, \beta \ne 0$이면 $(\alpha X)(\beta Y) = -(\beta Y)(\alpha X)$이고 이것은 $(\beta Y)(\alpha X)$와 다릅니다. (3)에 의해 $[f_\rho] \ne 1$이고, (4)에 의해 $[f_\rho]^2 = 1$입니다.
:::

:::example[표현의 스칼라만 바꾼 것]
$G = \{e\}$이고 $\rho(e) = 3\,i_V$이면 $\rho(e)\rho(e) = 3\,\rho(e)$이므로 $(V, \rho)$는 $f_\rho(e, e) = 3$인 사영 표현입니다. $V \ne \{0_V\}$이므로 표현은 아닙니다. $h(e) = 1/3$로 고치면 표현이 됩니다.
:::

:::counterexample[스칼라배가 아닌 어긋남]
$G = \{e, \sigma\}$, $V = \mathbb{C}^2$에서 $\rho(e) = i_V$이고 $\rho(\sigma)$를 $\operatorname{diag}(1, 2)$가 정하는 선형사상으로 두면 사영 표현이 아닙니다. $\rho(\sigma)\rho(\sigma)$의 행렬 $\operatorname{diag}(1, 4)$가 $I_2$의 스칼라배가 아닙니다. 가역인 선형사상을 원소마다 하나씩 정한다고 사영 표현이 되는 것은 아닙니다.
:::

:::counterexample[영공간을 허용했을 때]
$V = \{0_V\}$를 허용하면 $GL(V)$의 원소는 하나이고 모든 스칼라배가 그 원소이므로, $f(x, y)$를 아무 수로 잡아도 정의의 등식이 성립합니다. $f_\rho$가 정해지지 않습니다. 그래서 정의에서 $V \ne \{0_V\}$를 요구합니다.
:::

## 확인 질문

:::check[원소가 $8$개인 군의 $3$차원 사영 표현은 스칼라를 고쳐 표현으로 만들 수 있는가?]
언제나 만들 수 있습니다. (4)에 의해 $[f_\rho]$의 위수는 $3$을 나누고, 슈어 곱셈자의 (1)에 의해 $8$도 나눕니다. 따라서 위수는 $1$이고 $[f_\rho] = 1$이므로 (3)을 쓰면 됩니다.
:::

:::check[유한 순환군의 사영 표현은?]
모두 스칼라를 고쳐 표현으로 만들 수 있습니다. 슈어 곱셈자의 (4)에 의해 류가 $1$뿐이기 때문입니다. 직접 보아도 됩니다. $\sigma$가 원소가 $n$개인 순환군의 생성원이면 $\rho(\sigma)^n$은 $\rho(e)$의, 따라서 $i_V$의 스칼라배이므로, 그 수의 $n$제곱근으로 $\rho(\sigma)$를 나누면 $n$제곱이 $i_V$인 사상을 얻습니다.
:::
