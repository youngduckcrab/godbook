---
title: 단순 확대의 곱셈 사상과 근
title_en: Multiplication Maps on a Simple Extension and Roots
aliases: [multiplication map, 곱셈 사상, 곱셈 사상의 행렬식과 대각합, 확대체의 원소를 곱하는 선형사상]
kind: theorem
field: linear-algebra
msc: ["15A04", "12F05"]
level: undergrad
summary: "유한 확대 L/F 의 원소 α 를 곱하는 사상 L → L 은 F-선형이고, 그 행렬식은 α 에 대하여 곱셈적이며 α 가 0 일 때만 0 이다. L 이 F 에 원소 하나를 붙인 체이고 그 최소다항식이 어떤 체에서 서로 다른 근을 차수만큼 가지면, 이 사상의 행렬식과 대각합은 근으로 정해지는 준동형들의 값의 곱과 합이다."
requires: [field, subfield, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, evaluation-homomorphism, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, determinant-over-a-field, trace-of-linear-map-over-a-field, matrix-over-a-ring, power-in-a-group, ring-homomorphism, isomorphism-extension-to-simple-extension, determinant-function-over-a-commutative-ring, invertibility-of-vandermonde-matrix, matrix-product-over-a-ring, determinant-over-a-commutative-ring, trace-over-a-field, factor-theorem-for-polynomials]
proof: full
sources:
  - ref: chen-napkin
    loc: "The ring of integers 장, Norms and traces 절, Theorem [Morally correct definition of norm and trace] alg-NT/norm-trace.tex:120–129 과 그 증명"
    checked: original
    note: "출처는 수체에서 α 를 곱하는 사상의 행렬식과 대각합이 노름과 대각합과 같다는 정리를 증명한다. 증명은 1, α, α², … 을 기저로 쓴 동반행렬과 비에타의 공식으로 하고, α 가 만드는 체가 K 보다 작으면 같은 행렬을 대각선에 늘어놓은 꼴을 쓴다. 이 항목은 체 F 의 단순 확대에서 진술하고, 증명은 원시원의 거듭제곱의 기저와 방데르몽드 행렬로 한꺼번에 한다."
  - ref: stein-algebraic-number-theory
    loc: "2.4절 Norms and Traces, Definition 2.4.2 와 그 앞뒤 문단 p.33; Proposition 2.4.3 과 증명 p.34"
    checked: original
    note: "출처는 수체 K ⊂ L 에서 a 를 왼쪽에서 곱하는 사상이 K-선형이라고 적고, 행렬식이 곱셈적이고 대각합이 덧셈적이라는 것을 덧붙인다. (1)과 같은 내용이다. Proposition 2.4.3 은 행렬식과 대각합이 K 를 고정하는 매장의 값의 곱과 합이라는 것이고, 출처는 a 의 최소다항식의 거듭제곱이 특성다항식이라는 것으로 증명한다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "5장 Trace, Norm, and Discriminant, Proposition 15 와 증명 pp.22–23; p.24 의 둘째 N.B."
    checked: original
    note: "출처는 원시원 θ 의 동반행렬 M 이 근을 대각성분으로 하는 대각행렬과 닮았다는 것으로, α = q(θ) 의 매장의 값의 합과 곱이 q(M) 의 대각합과 행렬식이라고 증명한다. 이 항목의 (2)는 닮음을 주는 행렬을 직접 적은 것이다. p.24 의 N.B. 는 아무 기저에 관한 곱셈의 행렬로 계산해도 된다고 적고 증명은 다른 책의 연습문제에 맡긴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
체는 [[field|가역원과 체]], 부분체는 [[subfield|부분체]], 유한 확대와 차수 $[L : F]$, 확대체를 벡터공간으로 보는 법은 [[extension-field|확대체]]의 것이다. 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], $F(\gamma)$는 [[simple-algebraic-extension|단순 대수적 확대]], 계수를 옮긴 다항식 $h^{\varphi}$는 [[evaluation-homomorphism|대입 준동형]]의 것이다. $F$-선형사상과 $L(V, V)$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]], 선형사상의 행렬식 $\det T$는 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]], 선형사상의 대각합 $\operatorname{tr} T$는 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. $\operatorname{diag}$와 성분마다 옮긴 행렬 $\varphi(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 정수배 $n \cdot c$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이다.

**곱셈 사상.** $L$이 체이고 $F$가 $L$의 부분체이며 $L$이 $F$의 유한 확대라 하자. $n = [L : F]$로 둔다. $\alpha \in L$에 대하여 $x \in L$에서의 값이 $\alpha x$인 함수 $L \to L$을 $\alpha$의 **곱셈 사상**(multiplication map)이라 하고 $\operatorname{mul}_{\alpha}$로 쓴다.

1. (곱셈 사상의 성질) $\alpha, \beta \in L$이고 $c \in F$라 하자.
   - (i) $\operatorname{mul}_{\alpha}$는 $F$ 위의 벡터공간 $L$에서 $L$로의 $F$-선형사상이다. $\operatorname{mul}_{\alpha + \beta} = \operatorname{mul}_{\alpha} + \operatorname{mul}_{\beta}$, $\operatorname{mul}_{c\alpha} = c \operatorname{mul}_{\alpha}$, $\operatorname{mul}_{\alpha\beta} = \operatorname{mul}_{\alpha} \circ \operatorname{mul}_{\beta}$이고 $\operatorname{mul}_1$은 항등함수이다.
   - (ii) $\det \operatorname{mul}_{\alpha\beta} = \det \operatorname{mul}_{\alpha} \cdot \det \operatorname{mul}_{\beta}$이고 $\det \operatorname{mul}_c = c^n$이다. $\det \operatorname{mul}_{\alpha} = 0$인 것은 정확히 $\alpha = 0$일 때이다.
   - (iii) $\operatorname{tr} \operatorname{mul}_{\alpha + \beta} = \operatorname{tr} \operatorname{mul}_{\alpha} + \operatorname{tr} \operatorname{mul}_{\beta}$, $\operatorname{tr} \operatorname{mul}_{c\alpha} = c \operatorname{tr} \operatorname{mul}_{\alpha}$이고 $\operatorname{tr} \operatorname{mul}_c = n \cdot c$이다.

**설정.** (2), (3)에서는 $L = F(\gamma)$이고 $\gamma$의 $F$ 위의 최소다항식이 $h$라 하자. 그러면 $n = \deg h$이고 $1, \gamma, \dots, \gamma^{n-1}$은 $L$의 $F$ 위의 기저이다. 이 기저를 $\mathcal{B}$라 하고 $M_{\alpha} = [\operatorname{mul}_{\alpha}]_{\mathcal{B}} \in M_{n \times n}(F)$로 둔다. $E$가 체이고 $\varphi : F \to E$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이며, $E$의 서로 다른 원소 $r_1, \dots, r_n$이 모두 $h^{\varphi}$의 근이라 하자. $i \in \{1, \dots, n\}$마다 모든 $c \in F$에서 $\sigma_i(c) = \varphi(c)$이고 $\sigma_i(\gamma) = r_i$인 환 준동형 $\sigma_i : L \to E$가 정확히 하나 있다([[isomorphism-extension-to-simple-extension|단순 확대로의 동형 연장]]의 (3)). $(i, k)$ 성분이 $r_i^{\,k-1}$인 $n \times n$ 행렬을 $W \in M_{n \times n}(E)$라 하자.

2. (대각행렬과의 관계) $W$는 가역이고, 모든 $\alpha \in L$에서
   $$
   \begin{aligned}
   &W\,\varphi(M_{\alpha}) \\
   &\quad = \operatorname{diag}\bigl(\sigma_1(\alpha), \dots, \sigma_n(\alpha)\bigr)\,W
   \end{aligned}
   $$
   이다.
3. (행렬식과 대각합) 모든 $\alpha \in L$에서
   $$
   \begin{aligned}
   \varphi(\det \operatorname{mul}_{\alpha}) &= \sigma_1(\alpha) \cdots \sigma_n(\alpha), \\
   \varphi(\operatorname{tr} \operatorname{mul}_{\alpha}) &= \sum_{i=1}^{n} \sigma_i(\alpha)
   \end{aligned}
   $$
   이다. 특히 $F$가 $E$의 부분체이고 $\varphi$가 포함 함수이면 왼쪽은 $\det \operatorname{mul}_{\alpha}$와 $\operatorname{tr} \operatorname{mul}_{\alpha}$ 자신이다.
:::

:::english
**Multiplication maps.** Let $L$ be a field, $F$ a subfield of $L$, and suppose $L$ is a finite extension of $F$ of degree $n = [L : F]$. For $\alpha \in L$, the map $L \to L$ whose value at $x$ is $\alpha x$ is called the **multiplication map** of $\alpha$ and is written $\operatorname{mul}_{\alpha}$.

1. (Properties) Let $\alpha, \beta \in L$ and $c \in F$.
   - (i) $\operatorname{mul}_{\alpha}$ is an $F$-linear map from the vector space $L$ over $F$ to itself. Moreover $\operatorname{mul}_{\alpha + \beta} = \operatorname{mul}_{\alpha} + \operatorname{mul}_{\beta}$, $\operatorname{mul}_{c\alpha} = c \operatorname{mul}_{\alpha}$, $\operatorname{mul}_{\alpha\beta} = \operatorname{mul}_{\alpha} \circ \operatorname{mul}_{\beta}$, and $\operatorname{mul}_1$ is the identity map.
   - (ii) $\det \operatorname{mul}_{\alpha\beta} = \det \operatorname{mul}_{\alpha} \cdot \det \operatorname{mul}_{\beta}$ and $\det \operatorname{mul}_c = c^n$. Also $\det \operatorname{mul}_{\alpha} = 0$ exactly when $\alpha = 0$.
   - (iii) $\operatorname{tr} \operatorname{mul}_{\alpha + \beta} = \operatorname{tr} \operatorname{mul}_{\alpha} + \operatorname{tr} \operatorname{mul}_{\beta}$, $\operatorname{tr} \operatorname{mul}_{c\alpha} = c \operatorname{tr} \operatorname{mul}_{\alpha}$, and $\operatorname{tr} \operatorname{mul}_c = n \cdot c$.

**Setting.** In (2) and (3), let $L = F(\gamma)$ and let $h$ be the minimal polynomial of $\gamma$ over $F$. Then $n = \deg h$ and $1, \gamma, \dots, \gamma^{n-1}$ is a basis of $L$ over $F$; call it $\mathcal{B}$ and put $M_{\alpha} = [\operatorname{mul}_{\alpha}]_{\mathcal{B}} \in M_{n \times n}(F)$. Let $E$ be a field, $\varphi : F \to E$ a ring homomorphism with $\varphi(1) = 1$, and $r_1, \dots, r_n$ distinct elements of $E$ that are all roots of $h^{\varphi}$. For each $i \in \{1, \dots, n\}$ there is exactly one ring homomorphism $\sigma_i : L \to E$ with $\sigma_i(c) = \varphi(c)$ for all $c \in F$ and $\sigma_i(\gamma) = r_i$. Let $W \in M_{n \times n}(E)$ be the matrix whose $(i, k)$ entry is $r_i^{\,k-1}$.

2. (Relation to a diagonal matrix) $W$ is invertible, and for every $\alpha \in L$
   $$
   \begin{aligned}
   &W\,\varphi(M_{\alpha}) \\
   &\quad = \operatorname{diag}\bigl(\sigma_1(\alpha), \dots, \sigma_n(\alpha)\bigr)\,W .
   \end{aligned}
   $$
3. (Determinant and trace) For every $\alpha \in L$
   $$
   \begin{aligned}
   \varphi(\det \operatorname{mul}_{\alpha}) &= \sigma_1(\alpha) \cdots \sigma_n(\alpha), \\
   \varphi(\operatorname{tr} \operatorname{mul}_{\alpha}) &= \sum_{i=1}^{n} \sigma_i(\alpha) .
   \end{aligned}
   $$
   In particular, if $F$ is a subfield of $E$ and $\varphi$ is the inclusion map, the left-hand sides are $\det \operatorname{mul}_{\alpha}$ and $\operatorname{tr} \operatorname{mul}_{\alpha}$ themselves.
:::

## 직관

확대체의 원소 $\alpha$를 곱하는 일은 벡터공간 $L$을 늘이고 돌리는 선형사상으로 볼 수 있습니다. 그러면 원소 하나에서 $F$의 원소 둘, 곧 이 사상의 행렬식과 대각합을 얻습니다. 행렬식은 곱을 곱으로, 대각합은 합을 합으로 보냅니다.

(2)는 이 사상을 근의 자리에서 보면 대각행렬이 된다고 말합니다. $L$의 원소를 $\gamma$의 다항식 $g(\gamma)$로 적고, $\gamma$ 자리에 근 $r_1, \dots, r_n$을 넣은 값을 나란히 적어 봅시다. $W$가 하는 일이 바로 이것입니다. $\alpha$를 곱하면 $i$번째 값은 그저 $\sigma_i(\alpha)$배가 됩니다. 그래서 행렬식은 $\sigma_i(\alpha)$의 곱이고 대각합은 합입니다.

근이 서로 다르다는 가정은 $W$를 되돌릴 수 있게 하는 데 쓰입니다. 서로 다른 $n$개의 점에서의 값을 알면 차수가 $n$보다 작은 다항식이 정해지기 때문입니다.

## 증명

:::idea
(2)의 양변의 $(i, k)$ 성분은 둘 다 $\sigma_i(\alpha\gamma^{k-1})$이다. (3)은 (2)에서 행렬식을 취하거나, $W$의 역행렬로 닮은 행렬로 바꾸어 대각합을 견주면 나온다.
:::

:::hint
$M_{\alpha}$의 $k$번째 열은 $\alpha\gamma^{k-1}$의 좌표이다. $\sigma_i$를 이 좌표로 쓴 식에 적용한다.
:::

:::proof
**(1)** (i) $x, y \in L$, $a \in F$이면 $\alpha(x + y) = \alpha x + \alpha y$이고 $\alpha(ax) = a(\alpha x)$이므로 $\operatorname{mul}_{\alpha}$는 $F$-선형사상이다. 나머지 등식은 $x$에서의 값을 견주면 $(\alpha + \beta)x = \alpha x + \beta x$, $(c\alpha)x = c(\alpha x)$, $(\alpha\beta)x = \alpha(\beta x)$, $1x = x$이다.

(ii) 확대체의 (2)의 (i)에 의해 $n \ge 1$이므로 행렬식이 정의된다. 곱의 등식은 (i)과 체 위의 행렬식의 유일성, 곱, 가역성의 (6)의 (i)이다. $c \in F$이면 아무 기저 $\mathcal{A}$에 대해서도 $[\operatorname{mul}_c]_{\mathcal{A}} = c[\operatorname{mul}_1]_{\mathcal{A}} = cI_n$이므로(체 위의 기저에 관한 행렬과 닮음의 (4)) [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)에 의해 $\det \operatorname{mul}_c = c^n$이다. 따라서 $n \ge 1$에 의해 $\det \operatorname{mul}_0 = 0$이고, $\alpha \ne 0$이면
$$
\det \operatorname{mul}_{\alpha} \cdot \det \operatorname{mul}_{\alpha^{-1}} = \det \operatorname{mul}_1 = 1
$$
이므로 $\det \operatorname{mul}_{\alpha} \ne 0$이다.

(iii) (i)과 체 위의 선형사상의 대각합의 (3)의 (i), (iii)이다. $\operatorname{mul}_c = c \operatorname{mul}_1$이 항등함수의 $c$배라는 것을 쓴다.

**(설정의 확인)** 단순 대수적 확대의 (3)의 (iii)에 의해 $n = \deg h$이고 $\mathcal{B}$는 기저이다. 확대체의 (3)의 (ii), (iii)에 의해 $\varphi$는 단사이고, $\varphi(F)$는 $E$의 부분체이며 $\varphi : F \to \varphi(F)$는 환 동형사상이다. 그래서 단순 확대로의 동형 연장의 (3)을 쓸 수 있다.

**(2)** $W$는 $r_1, \dots, r_n$의 방데르몽드 행렬의 전치행렬이므로 [[invertibility-of-vandermonde-matrix|방데르몽드 행렬의 가역성]]의 (2)의 (i)에 의해 가역이다. $M_{\alpha}$의 $(j, k)$ 성분을 $m_{j,k}$로 쓰자. 체 위의 기저에 관한 행렬과 닮음의 (2)에 의해
$$
\alpha\gamma^{k-1} = \sum_{j=1}^{n} m_{j,k}\,\gamma^{j-1}
$$
이다. $W\varphi(M_{\alpha})$의 $(i, k)$ 성분은
$$
\begin{aligned}
&\sum_{j=1}^{n} r_i^{\,j-1}\varphi(m_{j,k}) \\
&\quad = \sum_{j=1}^{n} \sigma_i(m_{j,k})\,\sigma_i(\gamma)^{j-1} \\
&\quad = \sigma_i(\alpha\gamma^{k-1}) \\
&\quad = \sigma_i(\alpha)\,r_i^{\,k-1}
\end{aligned}
$$
이고, 이것은 $\operatorname{diag}(\sigma_1(\alpha), \dots, \sigma_n(\alpha))\,W$의 $(i, k)$ 성분이다([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]).

**(3)** $D = \operatorname{diag}(\sigma_1(\alpha), \dots, \sigma_n(\alpha))$로 두면 (2)에 의해 $\varphi(M_{\alpha}) = W^{-1}DW$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4), 체 위의 행렬식의 유일성, 곱, 가역성의 (5), 가환환 위의 행렬식 함수의 (5)의 (ii)에 의해
$$
\begin{aligned}
\varphi(\det M_{\alpha}) &= \det \varphi(M_{\alpha}) = \det D \\
&= \sigma_1(\alpha) \cdots \sigma_n(\alpha)
\end{aligned}
$$
이다. [[trace-over-a-field|체 위의 대각합]]의 (5), (4), (2)에 의해 마찬가지로
$$
\begin{aligned}
\varphi(\operatorname{tr} M_{\alpha}) &= \operatorname{tr} \varphi(M_{\alpha}) = \operatorname{tr} D \\
&= \sum_{i=1}^{n} \sigma_i(\alpha)
\end{aligned}
$$
이다. $\det \operatorname{mul}_{\alpha} = \det M_{\alpha}$이고 $\operatorname{tr} \operatorname{mul}_{\alpha} = \operatorname{tr} M_{\alpha}$이므로 주장이 나온다. $\varphi$가 포함 함수이면 $\varphi(c) = c$이다.
:::

## 예시와 반례

:::example[ℝ 위의 복소수체]
복소수체 $\mathbb{C}$는 부분체 $F = \iota(\mathbb{R})$에 $i$를 붙인 체이고 $i$의 최소다항식은 $X^2 + 1$입니다. 실수 $x$, $y$에 대하여 $\alpha = \iota(x) + \iota(y)i$라 하면 $\alpha \cdot 1 = \iota(x) + \iota(y)i$이고 $\alpha \cdot i = -\iota(y) + \iota(x)i$이므로, 기저 $1, i$에 관하여
$$
M_{\alpha} = \begin{pmatrix} \iota(x) & -\iota(y) \\ \iota(y) & \iota(x) \end{pmatrix}
$$
입니다. $E = \mathbb{C}$에서 $X^2 + 1$의 근은 $i$와 $-i$이고, $\sigma_1$은 항등함수, $\sigma_2$는 켤레를 취하는 함수입니다. (3)은 $\det M_{\alpha} = \alpha\overline{\alpha} = \iota(x^2 + y^2)$과 $\operatorname{tr} M_{\alpha} = \alpha + \overline{\alpha} = \iota(2x)$를 줍니다.
:::

:::example[원소가 셋인 체 위에서]
$F = \mathbb{Z}_3$이고 $L = F(\gamma)$, $\gamma^2 = [2]$라 합시다. $[2]$는 $\mathbb{Z}_3$에서 제곱이 아니므로 $h = X^2 - [2]$는 기약이고, $E = L$에서 $h$의 근은 $\gamma$와 $-\gamma$로 서로 다릅니다. $\alpha = [1] + \gamma$이면 $\alpha\gamma = [2] + \gamma$이므로
$$
M_{\alpha} = \begin{pmatrix} [1] & [2] \\ [1] & [1] \end{pmatrix}
$$
이고 $\det M_{\alpha} = [1] - [2] = [2]$, $\operatorname{tr} M_{\alpha} = [2]$입니다. (3)의 오른쪽을 셈해도 $([1] + \gamma)([1] - \gamma) = [1] - [2] = [2]$, $([1] + \gamma) + ([1] - \gamma) = [2]$로 같습니다. 이처럼 이 항목은 수체뿐 아니라 유한체에도 쓸 수 있습니다.
:::

:::counterexample[근이 겹치면 W 를 되돌릴 수 없다]
$r_1, \dots, r_n$이 서로 다르다는 가정을 빼면 (2)의 첫 주장이 깨집니다. $n = 2$이고 $r_1 = r_2 = r$이면 $W$의 두 행이 모두 $(1, r)$이라 $\det W = 0$입니다. 이때도 (2)의 등식은 두 행이 같은 행렬끼리의 등식으로 성립하지만, $W$를 지울 수 없으므로 거기서 $\varphi(\det \operatorname{mul}_{\alpha})$를 읽어 낼 수 없습니다. 이 증명이 쓰는 것은 근이 서로 다르다는 것이지 $F$가 무한체라는 것이 아닙니다.
:::

## 확인 질문

:::check[(3)을 γ 에 쓰면 최소다항식의 상수항과 어떤 관계가 나올까요?]
설정대로 $h^{\varphi}$가 $E$에서 서로 다른 근 $r_1, \dots, r_n$을 갖는다고 합시다. $h^{\varphi}$와 $(X - r_1) \cdots (X - r_n)$은 둘 다 차수가 $n$인 모닉 다항식이므로 그 차는 $0$이거나 차수가 $n$보다 작고, 서로 다른 근 $r_1, \dots, r_n$을 갖습니다. [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 그 차는 $0$입니다. $h^{\varphi} = (X - r_1) \cdots (X - r_n)$에 $0$을 대입하면 $h$의 상수항 $c_0$에 대하여 $\varphi(c_0) = (-1)^n r_1 \cdots r_n$입니다. (3)에 의해 이것은 $\varphi\bigl((-1)^n \det \operatorname{mul}_{\gamma}\bigr)$이고 $\varphi$는 단사이므로 $\det \operatorname{mul}_{\gamma} = (-1)^n c_0$입니다. 예컨대 $F = \iota(\mathbb{R})$, $L = \mathbb{C}$, $\gamma = i$이면 $c_0 = 1$, $n = 2$이므로 행렬식은 $1$입니다.
:::

:::check[기저를 바꾸면 (2)의 등식은 그대로일까요?]
아닙니다. $M_{\alpha}$와 $W$는 기저 $1, \gamma, \dots, \gamma^{n-1}$에 맞추어 정한 것이므로 기저를 바꾸면 둘 다 바뀝니다. 기저 $b_1, \dots, b_n$을 쓰면 $W$ 자리에 $(i, k)$ 성분이 $\sigma_i(b_k)$인 행렬을 넣어야 같은 꼴의 등식이 됩니다. 그러나 (3)은 기저와 상관없습니다. 선형사상의 행렬식과 대각합이 기저를 어떻게 잡아도 같기 때문입니다.
:::
