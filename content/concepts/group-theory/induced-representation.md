---
title: 유도 표현
title_en: Induced Representation
aliases: [유도된 표현, Ind, 부분군의 표현에서 유도한 표현, induced representation, induction of representations]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "유한군 G 의 부분군 H 의 표현 (W, σ) 에서, G 에서 W 로의 함수 가운데 모든 x ∈ G, h ∈ H 에서 f(xh) = σ(h)⁻¹f(x) 인 것 전체 Ind_H^G W 는 유한차원 복소 벡터공간이고, (σ̃(g)f)(x) = f(g⁻¹x) 로 G 가 그 위에 표현으로 작용한다. 이것을 W 에서 유도한 G 의 표현이라 한다. f 의 x 에서의 값은 σ̃(x⁻¹)f 의 항등원에서의 값이다."
requires: [function, cartesian-product, finite-set, group, group-basic-properties, subgroup, group-homomorphism, complex-field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, general-linear-group-of-a-vector-space, sum-over-a-finite-set-in-an-abelian-group, representation-of-a-group]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "18장 Character of the Induced Representation, 18.2 Induced Representations via Invariant-functions, Exercise 18.7, Warning (p.85–86); 17장 Induced Representation, Definition 17.1 (p.79), Example 17.4 (p.80–81)"
    checked: original
    note: "출처 18.2절(p.85)은 V = {f : G → W | f(xh⁻¹) = hf(x)} 에 (gf)(x) = f(g⁻¹x) 로 G 를 작용시킨다. 조건의 h 를 h⁻¹ 로 바꾸면 이 항목의 조건 f(xh) = σ(h)⁻¹f(x) 와 같다. Exercise 18.7 의 (1)은 gf ∈ V 를 한 줄 계산으로 보이고, (2)는 f 가 잉여류의 대표 s_1, …, s_r 에서의 값으로 정해진다고 적으며, (3)은 dim V = r·dim(W) 를, (4)는 이 V 가 Definition 17.1(p.79)의 유도 표현과 동형이라는 것을 보이게 한다. 이 항목의 (1), (2)가 (1)과 그 나머지 확인(선형성, 준동형)이고, 이 항목은 대표를 고르지 않는다. 같은 쪽의 Warning(p.86)은 왼쪽 H-불변 함수를 쓰면 G 를 오른쪽에서 작용시켜야 한다고 적는다. Definition 17.1 은 G 의 표현 V 안의 H-부분표현 W 에 대하여 V 가 잉여류의 대표 g 에 대한 gW 들의 직합일 때 V 를 W 에서 유도되었다고 부른다. 이 항목은 그 정의를 쓰지 않는다. 예시 'H = {e} 이고 W = ℂ¹ 일 때' 는 Example 17.4(p.80–81)가 자명한 부분군의 1차원 표현에서 유도한 표현이 정칙 표현이라고 적는 것과 같은 대상이고, 반례 '오른쪽에서 옮기면 공간을 벗어나는 예' 는 Warning(p.86)과 같은 발상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.8절 Induced Representations, Definition 4.28, Remark 4.29 (p.54–55)"
    checked: original
    note: "출처 Definition 4.28(p.54–55)은 Ind_H^G V = {f : G → V | f(hx) = ρ_V(h)f(x)} 에 g(f)(x) = f(xg) 로 작용시키는 오른쪽 잉여류 꼴이고, 바로 뒤(p.55)에서 이것이 표현이라는 것을 두 줄로 확인한다. 이 항목은 왼쪽 잉여류 꼴을 쓴다. 두 꼴은 함수 f 를 x 에서의 값이 f(x⁻¹) 인 함수로 바꾸어 서로 옮겨진다. Remark 4.29 는 Ind_H^G V 가 Hom_H(k[G], V) 와 자연스럽게 동형이라고 적는다. 이 사이트는 군환을 두지 않는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며 $H$는 $G$의 [[subgroup|부분군]]이다. 체 $\mathbb{C}$는 [[complex-field|복소수체]]의 (1)의 것이다. $\mathbb{C}$ 위의 벡터공간, 부분공간, 기저, 유한차원과 $\dim_{\mathbb{C}}$, 선형사상과 $L(V, V)$, $i_V$는 [[vector-space-over-a-field|체 위의 벡터공간]], [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], [[basis-over-a-field|체 위의 기저와 좌표]], [[dimension-over-a-field|체 위의 차원]], [[linear-maps-over-a-field|체 위의 선형사상과 핵]], [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]에서 $F = \mathbb{C}$로 둔 것이고, 일반선형군 $GL(V)$는 [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 것이다. 표현, 그 차원, 영표현은 [[representation-of-a-group|군의 표현]]의 것이다. $(W, \sigma)$는 군 $H$의 표현이다.

**함수의 공간.** $G$에서 $W$로의 함수 전체의 집합을 이 항목에서 $\mathcal{F}$로 쓴다. $f, f' \in \mathcal{F}$와 $\alpha \in \mathbb{C}$에 대하여 $f + f'$와 $\alpha f$는 모든 $x \in G$에서 $(f + f')(x) = f(x) + f'(x)$, $(\alpha f)(x) = \alpha f(x)$인 $\mathcal{F}$의 원소이다.

**유도 표현.** $\mathcal{F}$의 부분집합
$$
\begin{aligned}
&\operatorname{Ind}_H^G W = \{f \in \mathcal{F} :{} \\
&\quad \text{모든 } x \in G, h \in H \text{에서} \\
&\quad f(xh) = \sigma(h)^{-1} f(x)\}
\end{aligned}
$$
을 생각하고, $g \in G$와 $f \in \operatorname{Ind}_H^G W$에 대하여 모든 $x \in G$에서
$$
(\widetilde{\sigma}(g)f)(x) = f(g^{-1}x)
$$
인 함수 $\widetilde{\sigma}(g)f : G \to W$를 둔다. 아래 (2)에 의해 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$는 $G$의 표현이고, 이것을 $(W, \sigma)$에서 **유도한 표현**(induced representation)이라 한다. 표현의 사상을 나타내는 글자 위에 물결표를 얹어 유도 표현의 사상을 쓴다. 곧 $H$의 표현이 $(W', \tau)$이면 그 유도 표현은 $(\operatorname{Ind}_H^G W', \widetilde{\tau})$이다. $\sigma$가 문맥에서 분명하면 "유도 표현 $\operatorname{Ind}_H^G W$"라고도 부른다.

다음이 성립한다.

1. (함수의 공간) 위의 두 연산으로 $\mathcal{F}$는 $\mathbb{C}$ 위의 유한차원 벡터공간이고, 영벡터는 모든 값이 $0_W$인 함수이다. $\operatorname{Ind}_H^G W$는 $\mathcal{F}$의 부분공간이고, 따라서 유한차원이다. $y \in G$이면 $f \in \mathcal{F}$에서의 값이 $f(y)$인 함수 $\mathcal{F} \to W$는 선형이다.
2. (표현) $g \in G$이고 $f \in \operatorname{Ind}_H^G W$이면 $\widetilde{\sigma}(g)f \in \operatorname{Ind}_H^G W$이다. $f$를 $\widetilde{\sigma}(g)f$로 보내는 함수 $\widetilde{\sigma}(g) : \operatorname{Ind}_H^G W \to \operatorname{Ind}_H^G W$는 가역 선형사상이고, 모든 $g, g' \in G$에서
   $$
   \begin{gathered}
   \widetilde{\sigma}(gg') = \widetilde{\sigma}(g) \circ \widetilde{\sigma}(g'), \\
   \widetilde{\sigma}(e) = i_{\operatorname{Ind}_H^G W}
   \end{gathered}
   $$
   이다. 따라서 $\widetilde{\sigma} : G \to GL(\operatorname{Ind}_H^G W)$는 군 준동형이고 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$는 $G$의 표현이다.
3. (값을 항등원으로 옮기기) $f \in \operatorname{Ind}_H^G W$이고 $x \in G$이면 $f(x) = (\widetilde{\sigma}(x^{-1})f)(e) = (\widetilde{\sigma}(x)^{-1}f)(e)$이다. 또 $f(x) = 0_W$인 것은 정확히 $f(xh) = 0_W$인 $h \in H$가 있을 때이고, 그때 모든 $h \in H$에서 $f(xh) = 0_W$이다.
4. (영표현) $W = \{0_W\}$이면 $\operatorname{Ind}_H^G W$는 모든 값이 $0_W$인 함수 하나만을 원소로 갖고, $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$는 영표현이다.
:::

:::english
Let $G$ be a finite group with identity $e$ and $H$ a subgroup of $G$. Vector spaces over $\mathbb{C}$, subspaces, bases, finite dimension and $\dim_{\mathbb{C}}$, linear maps, $L(V, V)$, $i_V$, the general linear group $GL(V)$, representations, their dimension, and the zero representation are those of the corresponding entries. Let $(W, \sigma)$ be a representation of the group $H$.

**The function space.** In this entry $\mathcal{F}$ denotes the set of all functions $G \to W$. For $f, f' \in \mathcal{F}$ and $\alpha \in \mathbb{C}$, $f + f'$ and $\alpha f$ are the elements of $\mathcal{F}$ with $(f + f')(x) = f(x) + f'(x)$ and $(\alpha f)(x) = \alpha f(x)$ for all $x \in G$.

**Induced representation.** Consider the subset
$$
\begin{aligned}
&\operatorname{Ind}_H^G W = \{f \in \mathcal{F} :{} \\
&\quad f(xh) = \sigma(h)^{-1} f(x) \\
&\quad \text{for all } x \in G, h \in H\}
\end{aligned}
$$
of $\mathcal{F}$, and for $g \in G$ and $f \in \operatorname{Ind}_H^G W$ let $\widetilde{\sigma}(g)f : G \to W$ be the function with
$$
(\widetilde{\sigma}(g)f)(x) = f(g^{-1}x)
$$
for all $x \in G$. By (2) below, $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$ is a representation of $G$, called the representation **induced** from $(W, \sigma)$. The map of an induced representation is written by putting a tilde over the letter of the given representation: if the representation of $H$ is $(W', \tau)$, its induced representation is $(\operatorname{Ind}_H^G W', \widetilde{\tau})$. When $\sigma$ is clear from the context we also speak of "the induced representation $\operatorname{Ind}_H^G W$".

The following hold.

1. (The function space) With these two operations $\mathcal{F}$ is a finite-dimensional vector space over $\mathbb{C}$ whose zero vector is the function with all values $0_W$. $\operatorname{Ind}_H^G W$ is a subspace of $\mathcal{F}$, hence finite-dimensional. For $y \in G$, the function $\mathcal{F} \to W$ sending $f$ to $f(y)$ is linear.
2. (Representation) If $g \in G$ and $f \in \operatorname{Ind}_H^G W$, then $\widetilde{\sigma}(g)f \in \operatorname{Ind}_H^G W$. The function $\widetilde{\sigma}(g) : \operatorname{Ind}_H^G W \to \operatorname{Ind}_H^G W$ sending $f$ to $\widetilde{\sigma}(g)f$ is an invertible linear map, and for all $g, g' \in G$
   $$
   \begin{gathered}
   \widetilde{\sigma}(gg') = \widetilde{\sigma}(g) \circ \widetilde{\sigma}(g'), \\
   \widetilde{\sigma}(e) = i_{\operatorname{Ind}_H^G W}.
   \end{gathered}
   $$
   Hence $\widetilde{\sigma} : G \to GL(\operatorname{Ind}_H^G W)$ is a group homomorphism and $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$ is a representation of $G$.
3. (Moving values to the identity) If $f \in \operatorname{Ind}_H^G W$ and $x \in G$, then $f(x) = (\widetilde{\sigma}(x^{-1})f)(e) = (\widetilde{\sigma}(x)^{-1}f)(e)$. Moreover $f(x) = 0_W$ exactly when $f(xh) = 0_W$ for some $h \in H$, and then $f(xh) = 0_W$ for all $h \in H$.
4. (Zero representation) If $W = \{0_W\}$, then $\operatorname{Ind}_H^G W$ consists of the single function with all values $0_W$, and $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$ is the zero representation.
:::

## 직관

$H$의 표현 하나로 $G$ 전체의 표현을 만들려면 $W$보다 큰 공간이 필요합니다. 유도 표현은 $G$에서 $W$로의 함수 가운데, $x$를 같은 왼쪽 잉여류 $xH$ 안에서 움직일 때 값이 $\sigma$에 맞춰 바뀌는 것만 모읍니다. 조건 $f(xh) = \sigma(h)^{-1}f(x)$ 때문에 한 잉여류 위에서 $f$의 값은 그 잉여류의 한 점에서의 값으로 정해집니다. 그래서 대략 잉여류마다 $W$가 하나씩 있는 공간이 되고, 그 차원이 $[G : H] \cdot \dim_{\mathbb{C}} W$라는 것은 다음 항목 [[dimension-of-induced-representation|유도 표현의 차원]]이 보입니다.

$G$는 함수의 변수를 왼쪽에서 옮겨 작용합니다($x$를 $g^{-1}x$로). 조건은 오른쪽에서 $H$를 곱하는 것에 관한 것이므로 왼쪽에서 곱해도 깨지지 않고, $g^{-1}$을 쓰는 것은 두 번 옮긴 결과가 곱의 순서와 맞게 하려는 것입니다. 두 원소 $g$, $g'$으로 차례로 옮기면 $f(g'^{-1}g^{-1}x) = f((gg')^{-1}x)$가 되기 때문입니다.

(3)은 유도 표현의 원소가 항등원 한 점에서의 값과 작용으로 모두 읽힌다는 것입니다.

## 증명

:::idea
모든 것이 점마다의 계산입니다. 유한차원인 것은 한 점에서만 기저 벡터 하나의 값을 갖는 함수들이 $\mathcal{F}$를 생성한다는 것으로 보입니다. 조건이 오른쪽 곱에 관한 것이고 작용은 왼쪽 곱이라는 것이 (2)의 핵심입니다.
:::

:::proof
아래에서 그냥 "합의 ($m$)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($m$)을 가리킨다.

**1의 증명.** [[vector-space-over-a-field|체 위의 벡터공간]]의 각 공리는 $\mathcal{F}$의 두 원소가 같다는 등식이고, 두 함수가 같은 것은 모든 점에서 값이 같을 때이다. 각 점 $x$에서 그 등식은 $W$에서의 같은 공리이므로 성립한다. 영벡터는 모든 값이 $0_W$인 함수이고, $f$의 덧셈 역원은 $x$에서의 값이 $-f(x)$인 함수이다. $y \in G$이면 연산의 정의에 의해 $(f + f')(y) = f(y) + f'(y)$, $(\alpha f)(y) = \alpha f(y)$이므로 $f$를 $f(y)$로 보내는 함수는 선형이다.

유한차원임을 보인다. $m = \dim_{\mathbb{C}} W$이고 $w_1, \dots, w_m$이 $W$의 기저라 하자($m = 0$이면 빈 열이다). $(x, j) \in G \times \{1, \dots, m\}$마다, $x$에서 값이 $w_j$이고 $x$와 다른 모든 점에서 값이 $0_W$인 함수를 $\delta_{x,j} \in \mathcal{F}$로 쓴다. $f \in \mathcal{F}$이면 [[basis-over-a-field|체 위의 기저와 좌표]]에 의해 각 $f(x)$는 $f(x) = \sum_{j=1}^{m} a_j(x) w_j$로 한 가지로만 쓰이므로, 좌표 $a_j(x) \in \mathbb{C}$가 정해진다. $q = |G| \cdot m$이라 하면 합의 (9)에 의해 $G \times \{1, \dots, m\}$은 원소를 $q$개 갖는 유한집합이고, 그 나열 $p : \{1, \dots, q\} \to G \times \{1, \dots, m\}$을 하나 잡는다.
$$
\varphi = \sum_{(x, j) \in G \times \{1, \dots, m\}} a_j(x)\,\delta_{x,j}
$$
로 두고 $y \in G$에서의 값을 본다. $f$를 $f(y)$로 보내는 함수는 덧셈군의 준동형이므로 합의 (5)의 (i), (9)에 의해
$$
\varphi(y) = \sum_{x \in G} \sum_{j=1}^{m} a_j(x)\,\delta_{x,j}(y)
$$
이다. $x \ne y$이면 안쪽 합의 모든 항이 $0_W$이므로 합의 (4)의 (iii)에 의해 안쪽 합은 $0_W$이고, 합의 (4)의 (iv)에 의해 $\varphi(y) = \sum_{j=1}^{m} a_j(y) w_j = f(y)$이다. 따라서 $f = \varphi$이고, 합의 정의에 의해 $f$는 길이 $q$인 열 $\delta_{p(1)}, \dots, \delta_{p(q)}$의 일차결합이다(여기서 $\delta_{p(l)}$은 $p(l) = (x, j)$일 때의 $\delta_{x,j}$이다). 곧 이 열은 $\mathcal{F}$를 생성하고, [[dimension-over-a-field|체 위의 차원]]의 유한차원의 정의에 의해 $\mathcal{F}$는 유한차원이다.

$\operatorname{Ind}_H^G W$가 부분공간임을 보인다. $\sigma(h)^{-1}$은 선형이므로 $\sigma(h)^{-1}0_W = 0_W$이고, 모든 값이 $0_W$인 함수는 $\operatorname{Ind}_H^G W$에 속한다. $f, f' \in \operatorname{Ind}_H^G W$이고 $\alpha \in \mathbb{C}$이면 모든 $x \in G$, $h \in H$에서
$$
\begin{aligned}
&(f + \alpha f')(xh) \\
&\quad = f(xh) + \alpha f'(xh) \\
&\quad = \sigma(h)^{-1}f(x) + \alpha\,\sigma(h)^{-1}f'(x) \\
&\quad = \sigma(h)^{-1}\bigl((f + \alpha f')(x)\bigr)
\end{aligned}
$$
이므로 $f + \alpha f' \in \operatorname{Ind}_H^G W$이다. 따라서 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)에 의해 $\operatorname{Ind}_H^G W$는 부분공간이고, [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 유한차원이다.

**2의 증명.** $g \in G$, $f \in \operatorname{Ind}_H^G W$라 하자. 모든 $x \in G$, $h \in H$에서 [[group|군]]의 결합법칙에 의해
$$
\begin{aligned}
(\widetilde{\sigma}(g)f)(xh) &= f(g^{-1}(xh)) \\
&= f((g^{-1}x)h) \\
&= \sigma(h)^{-1}f(g^{-1}x) \\
&= \sigma(h)^{-1}(\widetilde{\sigma}(g)f)(x)
\end{aligned}
$$
이므로 $\widetilde{\sigma}(g)f \in \operatorname{Ind}_H^G W$이다. $f, f' \in \operatorname{Ind}_H^G W$, $\alpha \in \mathbb{C}$이면 모든 $x$에서 $(\widetilde{\sigma}(g)(f + \alpha f'))(x) = f(g^{-1}x) + \alpha f'(g^{-1}x) = (\widetilde{\sigma}(g)f + \alpha\,\widetilde{\sigma}(g)f')(x)$이므로 $\widetilde{\sigma}(g)$는 선형이다.

$g, g' \in G$이면 [[group-basic-properties|군의 기본 성질]]의 $(gg')^{-1} = g'^{-1}g^{-1}$에 의해 모든 $x$에서
$$
\begin{aligned}
&\bigl(\widetilde{\sigma}(g)(\widetilde{\sigma}(g')f)\bigr)(x) \\
&\quad = (\widetilde{\sigma}(g')f)(g^{-1}x) \\
&\quad = f(g'^{-1}g^{-1}x) = f((gg')^{-1}x) \\
&\quad = (\widetilde{\sigma}(gg')f)(x)
\end{aligned}
$$
이므로 $\widetilde{\sigma}(gg') = \widetilde{\sigma}(g) \circ \widetilde{\sigma}(g')$이다. $e^{-1}x = x$이므로 $\widetilde{\sigma}(e)$는 항등함수이다. 따라서 $\widetilde{\sigma}(g) \circ \widetilde{\sigma}(g^{-1}) = \widetilde{\sigma}(e) = \widetilde{\sigma}(g^{-1}) \circ \widetilde{\sigma}(g)$이고, [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (1)에 의해 $\widetilde{\sigma}(g) \in GL(\operatorname{Ind}_H^G W)$이고 $\widetilde{\sigma}(g)^{-1} = \widetilde{\sigma}(g^{-1})$이다. 첫 등식은 $\widetilde{\sigma}$가 [[group-homomorphism|군 준동형]]이라는 것이다. (1)에 의해 $\operatorname{Ind}_H^G W$는 $\mathbb{C}$ 위의 유한차원 벡터공간이므로, [[representation-of-a-group|군의 표현]]의 정의에 의해 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$는 $G$의 표현이다.

**3의 증명.** $(\widetilde{\sigma}(x^{-1})f)(e) = f((x^{-1})^{-1}e) = f(x)$이고, (2)의 증명에서 $\widetilde{\sigma}(x)^{-1} = \widetilde{\sigma}(x^{-1})$이다. $h \in H$이면 $f(xh) = \sigma(h)^{-1}f(x)$이고 $\sigma(h)^{-1}$은 단사인 선형사상이므로, $f(xh) = 0_W$인 것은 정확히 $f(x) = 0_W$일 때이다. 이것에서 둘째 문장의 두 주장이 나온다.

**4의 증명.** $W = \{0_W\}$이면 $G$에서 $W$로의 함수는 모든 값이 $0_W$인 것 하나뿐이고, (1)에 의해 그것은 $\operatorname{Ind}_H^G W$에 속한다. 그러면 $\dim_{\mathbb{C}} \operatorname{Ind}_H^G W = 0$이고, 군의 표현의 (5)에 의해 이것은 영표현이다. $\blacksquare$
:::

## 예시와 반례

:::example[H = G 일 때]
$H = G$이면 조건 $f(xh) = \sigma(h)^{-1}f(x)$에 $x = e$를 넣어 $f(h) = \sigma(h)^{-1}f(e)$를 얻습니다. 곧 $f$는 $f(e)$ 하나로 정해집니다. 거꾸로 $w \in W$에서 $f(x) = \sigma(x)^{-1}w$로 두면 $f(xh) = \sigma(xh)^{-1}w = \sigma(h)^{-1}\sigma(x)^{-1}w = \sigma(h)^{-1}f(x)$이므로 $f \in \operatorname{Ind}_G^G W$입니다. 그래서 유도 표현은 $W$를 다른 모습으로 적은 것이고, 이것이 $(W, \sigma)$와 표현으로서 동형이라는 것은 [[induced-representation-examples|유도 표현의 예]]의 (1)입니다.
:::

:::example[H = {e} 이고 W = ℂ¹ 일 때]
$H = \{e\}$이면 조건은 $h = e$일 때 $f(x) = f(x)$뿐이므로 $\operatorname{Ind}_{\{e\}}^G \mathbb{C}^1$은 $G$에서 $\mathbb{C}^1$로의 함수 전체 $\mathcal{F}$입니다. $G$는 $(\widetilde{\sigma}(g)f)(x) = f(g^{-1}x)$로 작용하므로, $\mathbb{C}^1$을 $\mathbb{C}$로 읽으면 이것은 정칙 표현의 식 $(\rho_{\mathrm{reg}}(g)f)(y) = f(g^{-1}y)$와 같은 모양입니다.
:::

:::counterexample[오른쪽에서 옮기면 공간을 벗어나는 예]
같은 공간에 $(g * f)(x) = f(xg)$로 작용시키려 하면 결과가 $\operatorname{Ind}_H^G W$를 벗어날 수 있습니다. $G = S_3$(곱은 합성이고 오른쪽 것을 먼저 적용한다), $H = \{i, (1\ 2)\}$이고 $(W, \sigma)$가 $\mathbb{C}^1$ 위의 자명한 표현이면 $\operatorname{Ind}_H^G W$의 원소는 각 왼쪽 잉여류 위에서 상수인 함수입니다. $f$를 $H$ 위에서 $e_1$, 다른 곳에서 $0$인 함수로 두면 $f \in \operatorname{Ind}_H^G W$입니다. $g = (1\ 3)$이라 하면
$$
\begin{aligned}
(g * f)((1\ 3)) &= f(i) = e_1, \\
(g * f)((1\ 2\ 3)) &= f((2\ 3)) = 0
\end{aligned}
$$
인데($(1\ 2\ 3)(1\ 3) = (2\ 3)$), $(1\ 2\ 3) = (1\ 3)(1\ 2)$는 $(1\ 3)$과 같은 왼쪽 잉여류 $(1\ 3)H$에 있습니다. 그래서 $g * f$는 $\operatorname{Ind}_H^G W$에 속하지 않습니다. 조건이 오른쪽 곱에 관한 것이므로 작용은 왼쪽에서 해야 합니다.
:::

## 확인 질문

:::check[$H$의 표현 $(W, \sigma)$가 자명한 표현이면 $\operatorname{Ind}_H^G W$의 원소는 어떤 함수인가?]
모든 $h$에서 $\sigma(h) = i_W$이므로 조건은 $f(xh) = f(x)$입니다. 곧 $f$는 각 왼쪽 잉여류 위에서 상수인 함수입니다. 잉여류 하나를 정하면 그 위의 값은 $W$의 아무 원소이고 다른 잉여류와는 따로 정해지므로, 이 공간의 차원은 $|G/H| \cdot \dim_{\mathbb{C}} W$입니다.
:::

:::check[$x \in H$이면 (3)의 둘째 문장은 무엇을 말하는가?]
$f(x) = 0_W$인 것은 정확히 $f(xh) = 0_W$인 $h$가 있을 때인데, $h = x^{-1}$로 두면 $f(xh) = f(e)$입니다. 그래서 $H$의 한 원소에서 $f$가 $0_W$이면 $f(e) = 0_W$이고, 그때 $H$의 모든 원소에서 $f$의 값이 $0_W$입니다.
:::
