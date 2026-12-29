---
title: 가군의 텐서곱의 예
title_en: Examples of Tensor Products of Modules
aliases: [텐서곱이 단사를 보존하지 않는 예, 나누어지는 군과 꼬임군의 텐서곱, ℂ ⊗_ℝ ℂ, tensor product examples, tensor product does not preserve injectivity, Q tensor Q/Z]
kind: proposition
field: ring-theory
msc: ["13C05", "15A69"]
level: undergrad
summary: "텐서곱의 성질과 한계를 보여 주는 계산을 모은다. 단사 준동형에 항등함수를 텐서곱하면 단사가 아닐 수 있고, ℚ 와 유한 순환군의 텐서곱은 0 이며, 두 부정원이 생성한 아이디얼 I 에서는 I ⊗ I 에서 I² 으로 가는 곱셈이 단사가 아니다. 스칼라의 환을 바꾸면 텐서곱이 달라진다."
requires: [field, integers-modulo-n, complex-field, ideal, polynomial-ring-in-several-variables, module, module-homomorphism, restriction-of-scalars, quotient-module, independence-and-basis-of-modules, monic-relation-of-an-endomorphism, bilinear-map-of-modules, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-with-a-quotient-ring, tensor-product-of-free-modules]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tensor products 절(Section 00CV), Example 00DI, algebra.tex:2040–2052"
    checked: original
    note: "출처는 ℤ 에서 ℤ 로 가는 2 를 곱하는 사상과 ℤ/2 를 써서 텐서곱한 사상이 0 이 되지만 ℤ ⊗ ℤ/2 는 0 이 아니라고 한다. (1)은 같은 예를 포함 함수 2ℤ → ℤ 로 적은 것이다. 2ℤ 의 원소와 ℤ 의 원소로 본 2 ⊗ [1] 을 견주기 위해서이다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 4절, p.195–196"
    checked: original
    note: "출처는 환 A 위의 두 변수 다항식환에서 두 변수가 생성한 아이디얼을 가군으로 보고, 그 텐서곱의 제시 행렬에서 몇 원소의 소멸 아이디얼을 읽는다. (3)의 원소가 0 이 아니고 I 의 원소를 곱하면 0 이 된다는 것이 그 가운데 하나이다. 이 항목은 A 가 체인 경우를 다루고, 제시 행렬 대신 계수를 읽는 쌍선형사상으로 증명한다. (3)의 (ii)의 곱셈은 p.196 에서 M ⊗ M 의 쌍대 가군을 생성하는 선형 형식으로 나온다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "Example 8.1.4, p. 163"
    checked: original
    note: "출처는 포함 함수 ℤ → ℚ 에 ℤ/2 를 텐서곱하면 단사가 깨진다는 것을 보이면서 ℚ ⊗ ℤ/2 = 0 을 계산한다. 이 계산이 (2)의 (i)의 특별한 경우이고, 한쪽을 나누어 그 수를 다른 쪽으로 옮기는 방법도 같다. (1)은 단사가 깨지는 다른 예이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
텐서곱과 순수 텐서는 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이고, [[module-homomorphism|준동형]]과 동형사상, 항등함수 $i_M$은 가군 준동형의 것이다. $\mathbb{Q}$, $\mathbb{Q}/\mathbb{Z}$, [[integers-modulo-n|법 n의 정수]] $\mathbb{Z}_n$은 $\mathbb{Z}$-가군으로 본다. $\mathbb{Q}/\mathbb{Z}$는 [[quotient-module|몫가군]]이다.

1. (단사가 보존되지 않는다) $j : 2\mathbb{Z} \to \mathbb{Z}$를 포함 함수라 하자. $j$는 단사이지만
   $$
   j \otimes i_{\mathbb{Z}_2} : 2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2 \to \mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2
   $$
   는 영 준동형이고, $2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$와 $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$는 모두 $\mathbb{Z}_2$와 동형이다. 따라서 $j \otimes i_{\mathbb{Z}_2}$는 단사가 아니다. $2 \otimes [1]$은 $2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$에서는 $0$이 아니고 $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$에서는 $0$이다.
2. ($\mathbb{Q}$와 $\mathbb{Q}/\mathbb{Z}$)
   - (i) $A$와 $T$가 $\mathbb{Z}$-가군이고, 모든 자연수 $n$에서 $nA = A$이며, $T$의 원소마다 $ny = 0$인 자연수 $n$이 있다고 하자. 그러면 $A \otimes_{\mathbb{Z}} T$는 영가군이다. 특히 자연수 $n$에 대하여 $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}_n$, $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Q}/\mathbb{Z}$, $\mathbb{Q}/\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Q}/\mathbb{Z}$는 모두 영가군이다.
   - (ii) $p \otimes q$를 $pq$로 보내는 $\mathbb{Z}$-준동형 $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Q} \to \mathbb{Q}$가 정확히 하나 있고, 그것은 동형사상이다.
3. (두 부정원이 생성한 아이디얼) $F$가 [[field|체]]이고 $R = F[X, Y]$가 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며, $I = \{f \in R : \operatorname{coef}_{\mathbf{0}}(f) = 0\}$이라 하자. $I$는 $R$의 [[ideal|아이디얼]]이고 $I = \{Xp + Yq : p, q \in R\}$이다. $I \otimes_R I$의 원소
   $$
   t = X \otimes Y - Y \otimes X
   $$
   에 대하여 다음이 성립한다.
   - (i) $t \ne 0$이고, 모든 $f \in I$에서 $ft = 0$이다.
   - (ii) $f \otimes g$를 $fg$로 보내는 $R$-준동형 $I \otimes_R I \to I^2$은 $t$를 $0$으로 보낸다. 따라서 단사가 아니다. 여기서 $I^2$은 [[monic-relation-of-an-endomorphism|아이디얼과 가군의 곱]] $II$이다.
   - (iii) $k : I \to R$가 포함 함수이면 $k \otimes i_I : I \otimes_R I \to R \otimes_R I$는 $t$를 $0$으로 보내므로 단사가 아니다.
4. (스칼라의 환을 바꾸면 달라진다) $\mathbb{C} \otimes_{\mathbb{C}} \mathbb{C}$는 $\mathbb{C}$-가군 $\mathbb{C}$와 동형이고, 여기서 $i \otimes i = -(1 \otimes 1)$이다. $\mathbb{C}$를 실수를 복소수로 옮기는 함수 $\iota$([[complex-field]]의 (2))를 따라 본 [[restriction-of-scalars|스칼라의 제한]]의 $\mathbb{R}$-가군으로 보면, $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$는 $1 \otimes 1$, $1 \otimes i$, $i \otimes 1$, $i \otimes i$를 기저로 갖고 $i \otimes i \ne -(1 \otimes 1)$이다.
5. (순수 텐서가 아닌 원소) $R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $u \in R^2 \otimes_R R^2$이면, $r_{11}, r_{12}, r_{21}, r_{22} \in R$로
   $$
   u = \sum_{i=1}^{2} \sum_{j=1}^{2} r_{ij}\,(e_i \otimes e_j)
   $$
   로 정확히 한 가지로 쓰인다. $u$가 순수 텐서이면 $r_{11}r_{22} = r_{12}r_{21}$이다. 따라서 $e_1 \otimes e_1 + e_2 \otimes e_2$는 순수 텐서가 아니다. $R$가 체이면 거꾸로 $r_{11}r_{22} = r_{12}r_{21}$인 $u$는 순수 텐서이다.
:::

:::english
Tensor products and pure tensors are those of the tensor product of modules, the tensor product of homomorphisms is that of the tensor product of module homomorphisms, and homomorphisms, isomorphisms and the identity function $i_M$ are those of module homomorphisms. $\mathbb{Q}$, $\mathbb{Q}/\mathbb{Z}$ and the integers modulo $n$, $\mathbb{Z}_n$, are regarded as $\mathbb{Z}$-modules. $\mathbb{Q}/\mathbb{Z}$ is a quotient module.

1. (Injectivity is not preserved) Let $j : 2\mathbb{Z} \to \mathbb{Z}$ be the inclusion. $j$ is injective, but
   $$
   j \otimes i_{\mathbb{Z}_2} : 2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2 \to \mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2
   $$
   is the zero homomorphism, while $2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$ and $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$ are both isomorphic to $\mathbb{Z}_2$. Hence $j \otimes i_{\mathbb{Z}_2}$ is not injective. The element $2 \otimes [1]$ is not $0$ in $2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$ and is $0$ in $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$.
2. ($\mathbb{Q}$ and $\mathbb{Q}/\mathbb{Z}$)
   - (i) Let $A$ and $T$ be $\mathbb{Z}$-modules such that $nA = A$ for every natural number $n$ and for each element $y$ of $T$ there is a natural number $n$ with $ny = 0$. Then $A \otimes_{\mathbb{Z}} T$ is a zero module. In particular, for a natural number $n$, $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}_n$, $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Q}/\mathbb{Z}$ and $\mathbb{Q}/\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Q}/\mathbb{Z}$ are all zero modules.
   - (ii) There is exactly one $\mathbb{Z}$-homomorphism $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Q} \to \mathbb{Q}$ sending $p \otimes q$ to $pq$, and it is an isomorphism.
3. (The ideal generated by two indeterminates) Let $F$ be a field, $R = F[X, Y]$ the polynomial ring in several variables, and $I = \{f \in R : \operatorname{coef}_{\mathbf{0}}(f) = 0\}$. $I$ is an ideal of $R$ and $I = \{Xp + Yq : p, q \in R\}$. For the element
   $$
   t = X \otimes Y - Y \otimes X
   $$
   of $I \otimes_R I$ the following hold.
   - (i) $t \ne 0$, and $ft = 0$ for all $f \in I$.
   - (ii) The $R$-homomorphism $I \otimes_R I \to I^2$ sending $f \otimes g$ to $fg$ sends $t$ to $0$. Hence it is not injective. Here $I^2$ is the product $II$ of an ideal and a module.
   - (iii) If $k : I \to R$ is the inclusion, then $k \otimes i_I : I \otimes_R I \to R \otimes_R I$ sends $t$ to $0$, so it is not injective.
4. (Changing the ring of scalars changes the tensor product) $\mathbb{C} \otimes_{\mathbb{C}} \mathbb{C}$ is isomorphic to the $\mathbb{C}$-module $\mathbb{C}$, and in it $i \otimes i = -(1 \otimes 1)$. If $\mathbb{C}$ is regarded as an $\mathbb{R}$-module by restriction of scalars along the function $\iota$ taking real numbers to complex numbers ((2) of the entry on the field of complex numbers), then $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$ has the basis $1 \otimes 1$, $1 \otimes i$, $i \otimes 1$, $i \otimes i$, and $i \otimes i \ne -(1 \otimes 1)$.
5. (An element that is not a pure tensor) Let $R$ be a commutative ring with identity in the sense of modules and $u \in R^2 \otimes_R R^2$. Then $u$ can be written in exactly one way as
   $$
   u = \sum_{i=1}^{2} \sum_{j=1}^{2} r_{ij}\,(e_i \otimes e_j)
   $$
   with $r_{11}, r_{12}, r_{21}, r_{22} \in R$. If $u$ is a pure tensor, then $r_{11}r_{22} = r_{12}r_{21}$. Hence $e_1 \otimes e_1 + e_2 \otimes e_2$ is not a pure tensor. If $R$ is a field, then conversely every $u$ with $r_{11}r_{22} = r_{12}r_{21}$ is a pure tensor.
:::

## 직관

텐서곱을 처음 다룰 때 틀리기 쉬운 곳이 몇 군데 있습니다. 이 예들은 그런 곳을 하나씩 보여 줍니다.

(1)은 부분가군의 텐서곱을 전체 가군의 텐서곱의 일부로 볼 수 없다는 것을 말합니다. $2 \otimes [1]$이라는 같은 기호가 $\mathbb{Z}$ 안에서는 $1 \otimes [2] = 0$으로 계산되지만, $2\mathbb{Z}$ 안에는 $1$이 없어서 이 계산을 할 수 없습니다. 큰 가군에는 관계식이 더 많습니다.

(2)에서는 두 가군의 성질이 부딪칩니다. 한쪽은 원소를 $n$으로 얼마든지 나눌 수 있고, 다른 쪽은 $n$을 곱하면 $0$이 됩니다. 왼쪽을 $n$으로 나누고 그 $n$을 오른쪽으로 옮기면 순수 텐서가 $0$이 됩니다.

(3)의 아이디얼 $I$에서는 $XY = YX$라는 등식을 텐서곱 안에서 쓸 수 없습니다. $X \otimes Y$에서 $X$를 스칼라로 보아 오른쪽으로 옮기려면 왼쪽 자리에 $1$이 남아야 하는데, $1$은 $I$의 원소가 아닙니다. 그래서 곱하면 같아지는 $X \otimes Y$와 $Y \otimes X$가 텐서곱에서는 다릅니다.

(4)에서는 어떤 스칼라를 옮길 수 있는가가 문제입니다. $\mathbb{C}$ 위에서는 $i$를 옮길 수 있고 $\mathbb{R}$ 위에서는 실수만 옮길 수 있습니다. 옮길 수 있는 스칼라가 적으면 관계식이 적고 텐서곱이 커집니다.

## 증명

:::idea
$0$임을 보일 때는 스칼라를 다른 자리로 옮기고, $0$이 아님을 보일 때는 $0$이 아닌 값을 주는 쌍선형사상을 만든다.
:::

:::hint
(1)에서 $2\mathbb{Z}$는 $2$를 기저로 갖는 가군이다. $2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$의 원소를 $2 \otimes y$로 써 보라.
:::

:::hint
(3)에서 $X \otimes Y$와 $Y \otimes X$를 구별하는 쌍선형사상을 찾아야 한다. $f$에서는 $X$의 계수를, $g$에서는 $Y$의 계수를 읽어 곱하면 어떤가? 그 값을 어느 가군에서 읽어야 [[bilinear-map-of-modules|쌍선형사상]]이 되는가?
:::

:::proof
**(1)** $2\mathbb{Z}$는 $2$를 길이 $1$인 기저로 갖고 $\mathbb{Z}$는 $1$을 기저로 갖는다. [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (1)에 의해 $y$를 $2 \otimes y$로 보내는 함수 $\mathbb{Z}_2 \to 2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$와 $y$를 $1 \otimes y$로 보내는 함수 $\mathbb{Z}_2 \to \mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$는 동형사상이다. 따라서 $2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$에서 $2 \otimes [1] \ne 0$이다. $j \otimes i_{\mathbb{Z}_2}$는 $2 \otimes y$를 $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$의 $2 \otimes y = 1 \otimes 2y = 0$으로 보내므로 영 준동형이다.

**(2)** (i) $x \in A$, $y \in T$라 하자. $ny = 0$인 자연수 $n$이 있고, $nA = A$이므로 $x = nx'$인 $x' \in A$가 있다. 그러면 $x \otimes y = (nx') \otimes y = x' \otimes ny = 0$이다. 순수 텐서가 모두 $0$이므로 가군의 텐서곱의 (3)에 의해 $A \otimes_{\mathbb{Z}} T$는 영가군이다. $q \in \mathbb{Q}$이면 $q = n \cdot \frac{q}{n}$이므로 $n\mathbb{Q} = \mathbb{Q}$이고, 이 등식에서 $q + \mathbb{Z} = n\bigl(\frac{q}{n} + \mathbb{Z}\bigr)$이므로 $n(\mathbb{Q}/\mathbb{Z}) = \mathbb{Q}/\mathbb{Z}$이다. $\mathbb{Z}_n$의 모든 원소는 $n$을 곱하면 $0$이다. $q = \frac{a}{b}$($a$는 정수, $b$는 자연수)이면 $b(q + \mathbb{Z}) = a + \mathbb{Z} = 0$이다. 따라서 $\mathbb{Z}_n$과 $\mathbb{Q}/\mathbb{Z}$는 $T$의 조건을, $\mathbb{Q}$와 $\mathbb{Q}/\mathbb{Z}$는 $A$의 조건을 만족한다.

(ii) $(p, q)$에서의 값이 $pq$인 함수 $\mathbb{Q} \times \mathbb{Q} \to \mathbb{Q}$는 분배법칙과 곱의 결합·교환법칙에 의해 $\mathbb{Z}$-쌍선형사상이다. 가군의 텐서곱의 (4)에 의해 진술의 준동형 $\rho$가 정확히 하나 있다. $q$를 $1 \otimes q$로 보내는 함수 $\lambda : \mathbb{Q} \to \mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Q}$는 $\mathbb{Z}$-준동형이고 $\rho(\lambda(q)) = q$이다. $p = \frac{a}{b}$($a$는 정수, $b$는 자연수)이면
$$
\begin{aligned}
p \otimes q &= \tfrac{a}{b} \otimes \bigl(b \cdot \tfrac{q}{b}\bigr) = a \otimes \tfrac{q}{b} \\
&= 1 \otimes \tfrac{aq}{b} = \lambda(\rho(p \otimes q))
\end{aligned}
$$
이다. 따라서 $\lambda \circ \rho$는 항등함수이고, $\rho$는 동형사상이다.

**(3)** 지수 벡터 $\mathbf{u}_1$, $\mathbf{u}_2$는 $X$, $Y$의 지수이다. $\alpha + \beta = \mathbf{0}$인 $(\alpha, \beta)$는 $(\mathbf{0}, \mathbf{0})$뿐이고, $\alpha + \beta = \mathbf{u}_k$인 $(\alpha, \beta)$는 $(\mathbf{0}, \mathbf{u}_k)$와 $(\mathbf{u}_k, \mathbf{0})$뿐이다. 따라서 $h, f \in R$이면 곱의 정의에 의해
$$
\begin{aligned}
\operatorname{coef}_{\mathbf{0}}(hf) &= \operatorname{coef}_{\mathbf{0}}(h)\operatorname{coef}_{\mathbf{0}}(f), \\
\operatorname{coef}_{\mathbf{u}_k}(hf) &= \operatorname{coef}_{\mathbf{0}}(h)\operatorname{coef}_{\mathbf{u}_k}(f) \\
&\quad + \operatorname{coef}_{\mathbf{u}_k}(h)\operatorname{coef}_{\mathbf{0}}(f)
\end{aligned}
$$
이다. 계수를 읽는 함수는 덧셈을 지키므로 첫 식에 의해 $I$는 아이디얼이다. $X, Y \in I$이므로 $Xp + Yq \in I$이다. 거꾸로 $f \in I$라 하자. 여러 변수의 다항식환의 (5)의 (ii)에 의해 $f$는 $\alpha \in \operatorname{supp} f$인 항 $\operatorname{coef}_\alpha(f)X^\alpha$의 합이고, 이때 $\alpha \ne \mathbf{0}$이므로 $\alpha_1 \ge 1$이거나 $\alpha_2 \ge 1$이다. 그 항목의 (4)의 (i)에 의해 $\alpha_1 \ge 1$인 항은 $X$에, 나머지 항은 $Y$에 다항식을 곱한 것이므로 $f = Xp + Yq$의 꼴이다.

(i) $h - \operatorname{coef}_{\mathbf{0}}(h) \in I$이므로 몫가군 $R/I$에서 $c \in F$와 $h \in R$에 대하여
$$
h(c + I) = \operatorname{coef}_{\mathbf{0}}(h)\,c + I
$$
이다. 함수 $\beta : I \times I \to R/I$를
$$
\beta(f, g) = \operatorname{coef}_{\mathbf{u}_1}(f)\operatorname{coef}_{\mathbf{u}_2}(g) + I
$$
로 정하자. 각 변수에 대해 덧셈을 지킨다. $h \in R$이면 $f \in I$에서 $\operatorname{coef}_{\mathbf{0}}(f) = 0$이므로 $\operatorname{coef}_{\mathbf{u}_1}(hf) = \operatorname{coef}_{\mathbf{0}}(h)\operatorname{coef}_{\mathbf{u}_1}(f)$이고, 위의 식에 의해 $\beta(hf, g) = h\,\beta(f, g)$이다. $g$에 대해서도 같다. 곧 $\beta$는 $R$-쌍선형사상이다. 가군의 텐서곱의 (4)의 준동형 $\tilde{\beta} : I \otimes_R I \to R/I$에서
$$
\begin{aligned}
\tilde{\beta}(t) &= \beta(X, Y) - \beta(Y, X) \\
&= (1 + I) - (0 + I) = 1 + I
\end{aligned}
$$
이다. $\operatorname{coef}_{\mathbf{0}}(1) = 1 \ne 0$이므로 $1 \notin I$이고 $\tilde{\beta}(t) \ne 0$이다. 따라서 $t \ne 0$이다.

$I \otimes_R I$에서 스칼라 $X$와 $Y$를 곱하면
$$
\begin{aligned}
X(X \otimes Y) &= X \otimes YX \\
&= Y(X \otimes X) = YX \otimes X \\
&= X(Y \otimes X), \\
Y(X \otimes Y) &= XY \otimes Y \\
&= X(Y \otimes Y) = Y \otimes XY \\
&= Y(Y \otimes X)
\end{aligned}
$$
이다. 따라서 $Xt = 0$, $Yt = 0$이고, $f = Xp + Yq$이면 $ft = p(Xt) + q(Yt) = 0$이다.

(ii) [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (6)에서 $M = I$로 둔 준동형이고, $t$를 $XY - YX = 0$으로 보낸다. (iii) $R \otimes_R I$에서 $X \otimes Y = 1 \otimes XY = Y \otimes X$이므로 $(k \otimes i_I)(t) = 0$이다. (i)에 의해 $t \ne 0$이므로 두 준동형은 단사가 아니다.

**(4)** 앞 문장의 동형은 R/I 와의 텐서곱의 (1)이고, $\mathbb{C} \otimes_{\mathbb{C}} \mathbb{C}$에서 $i \otimes i = i^2(1 \otimes 1) = -(1 \otimes 1)$이다. $\mathbb{R}$-가군 $\mathbb{C}$에서 실수 $a$와 $z \in \mathbb{C}$의 스칼라배는 $\iota(a)z$이다. [[complex-field]]의 (4)에 의해 모든 복소수는 실수 $a$, $b$로 $\iota(a) + \iota(b)i$로 정확히 한 가지로 쓰이므로, [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (2)에 의해 $1$, $i$는 $\mathbb{R}$-가군 $\mathbb{C}$의 기저이다. 자유 가군의 텐서곱의 (2)에 의해 진술의 네 원소는 $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$의 기저이다. 기저이므로 $i \otimes i + 1 \otimes 1 \ne 0$이다.

**(5)** 첫 문장은 자유 가군의 텐서곱의 (2)이다. $u = x \otimes y$이면 같은 (2)에 의해 $r_{ij} = x_iy_j$이므로
$$
\begin{aligned}
r_{11}r_{22} &= x_1y_1x_2y_2 \\
&= x_1y_2x_2y_1 = r_{12}r_{21}
\end{aligned}
$$
이다. $e_1 \otimes e_1 + e_2 \otimes e_2$에서는 $r_{11}r_{22} = 1$이고 $r_{12}r_{21} = 0$이다.

$R$가 체이고 $r_{11}r_{22} = r_{12}r_{21}$이라 하자. 모든 $r_{ij}$가 $0$이면 $u = 0 \otimes 0$이다. 첫째 행 $w = (r_{11}, r_{12})$가 $0$이 아니면, $r_{1j} \ne 0$인 $j$를 잡아 $c = r_{2j}r_{1j}^{-1}$로 두자. $r_{11}r_{22} = r_{12}r_{21}$에 의해 $r_{21} = cr_{11}$이고 $r_{22} = cr_{12}$이므로 $u = e_1 \otimes w + e_2 \otimes cw = (e_1 + ce_2) \otimes w$이다. 첫째 행이 $0$이면 $u = e_2 \otimes (r_{21}, r_{22})$이다.
:::

## 예시와 반례

:::example[(1)의 원소를 유한 증거로 보기]
$\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$에서 $2 \otimes [1] = 0$입니다. 가군의 텐서곱의 (7)에 따르면 $2$를 품는 어떤 유한생성 부분가군 $M_0$에서 이미 $0$입니다. $2$만으로 생성한 $2\mathbb{Z}$로는 안 되고, $1$까지 넣은 $M_0 = \mathbb{Z}$로는 됩니다. 주어진 원소만 모아서는 모자란다는 것을 (1)이 보여 줍니다.
:::

:::counterexample[$p\mathbb{Z}$로 바꾸면 단사가 되기도 한다]
(1)에서 $2\mathbb{Z}$를 $3\mathbb{Z}$로 바꾸어 봅시다. 포함 함수 $3\mathbb{Z} \to \mathbb{Z}$에 $\mathbb{Z}_2$를 텐서곱하면 $3 \otimes y$가 $3 \otimes y = 1 \otimes 3y = 1 \otimes y$로 갑니다. 이것은 동형사상입니다. 단사가 깨지는지는 포함 함수와 텐서곱하는 가군을 함께 보아야 압니다.
:::

:::counterexample[(3)은 주 아이디얼에서는 일어나지 않는다]
$J = XR$라 합시다. $R$에서 $Xf = 0$이면 $f = 0$이므로 $X$는 $J$의 길이 $1$인 기저이고, $J \otimes_R J$의 원소는 $f(X \otimes X)$로 정확히 한 가지로 쓰입니다. 곱셈은 이것을 $fX^2$으로 보내고, $fX^2 = 0$이면 $f = 0$이므로 단사입니다. (3)에서 $t$가 생긴 것은 $I$를 생성하는 데 원소가 둘 필요하고 그 사이에 $Y \cdot X - X \cdot Y = 0$이라는 관계식이 있기 때문입니다.
:::

## 확인 질문

:::check[$\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$에서 $x \otimes y$를 $xy$로 보내는 $\mathbb{R}$-준동형은 단사인가?]
아닙니다. $1 \otimes 1 + i \otimes i$는 (4)에 의해 $0$이 아니지만 $1 + i^2 = 0$으로 갑니다. 같은 식이 $\mathbb{C} \otimes_{\mathbb{C}} \mathbb{C}$에서는 이미 $0$입니다.
:::

:::check[$\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}_n = 0$은 포함 함수 $\mathbb{Z} \to \mathbb{Q}$에 대해 무엇을 말하는가?]
$n \ge 2$이면 $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_n \cong \mathbb{Z}_n$은 영가군이 아닌데 $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}_n$은 영가군입니다. 따라서 단사인 포함 함수 $\mathbb{Z} \to \mathbb{Q}$에 $\mathbb{Z}_n$의 항등함수를 텐서곱하면 단사가 아닙니다. (1)과 같은 현상입니다.
:::
