---
title: 켤레로 옮긴 표현
title_en: Conjugate of a Representation of a Subgroup
aliases: [켤레 표현, 켤레로 옮긴 지표, conjugate representation, conjugate character]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "H 가 G 의 부분군이고 x ∈ G 이면 K_x = H ∩ xHx⁻¹ 는 H 의 부분군이고, H 의 표현 σ 에서 k ↦ σ(x⁻¹kx) 로 K_x 의 표현을 얻는다. 지표는 k ↦ θ(x⁻¹kx) 이다. x ∈ H 이면 원래 표현과 동형이고, x 를 같은 왼쪽 잉여류의 원소로 바꾸어도 동형인 표현이 나온다. H 가 정규부분군이면 K_x = H 이고 기약 지표는 기약 지표로 옮겨진다."
requires: [function, subset, group, group-basic-properties, subgroup, subgroup-examples, lagrange-theorem, normal-subgroup, group-action-examples, group-homomorphism, function-space-on-a-finite-set, representation-of-a-group, representation-examples, subrepresentation, irreducible-representation, intertwining-map, character-of-a-representation, class-function, irreducible-characters]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "20장 20.1절 Restriction of an Induced Representation, Theorem 20.6 앞 (p.92); 20.2절, Theorem 20.9 와 Corollary 20.10 의 진술 (p.93–94), 20.2.1 Summary (p.94–95)"
    checked: original
    note: "출처 20.1절(p.92)은 K, H ≤ G 와 H 의 표현 (φ, W) 에서 H_s := sHs⁻¹ ∩ K 위에 φ_s(x) = φ(s⁻¹xs) 로 표현 (φ_s, W_s) 를 두고, H 의 작용과 구별하려고 같은 공간 W 를 W_s 로 적는다고 말한다. Theorem 20.9(p.93)는 K = H 로 둔 H_s = sHs⁻¹ ∩ H 와 φ_s 를 다시 정의하고, Corollary 20.10(p.94)은 정규부분군 N 에서 s ∉ N 마다 N 위의 φ_s(x) = φ(s⁻¹xs) 를 둔다. 이 항목의 K_x 와 ^xσ 가 K = H 일 때의 이 정의이다. 출처는 아래첨자 H_s, φ_s 를 쓰고, 이 사이트는 K_x 와 왼쪽 위첨자 ^xσ 를 쓴다. 출처 20.2.1 의 요약(p.95)은 'Note if H is normal all Hs = H but φs could still be different. Also, for s = e the subgroup Hs = H and φs = φ.' 라고 적는다. 이 항목의 (4)의 (i)과 (2)의 x = e 경우가 이것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며 $H$는 $G$의 [[subgroup|부분군]]이다. $xHx^{-1} = \{xhx^{-1} : h \in H\}$는 [[group-action-examples|군의 작용의 예]]의 (4)의 것이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 준동형으로 끌어올린 표현은 [[representation-examples|표현의 예]]의 (5), 기약 표현은 [[irreducible-representation|기약 표현]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 지표 $\chi_W$와 $\chi_\sigma$는 [[character-of-a-representation|표현의 지표]], 류함수는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(H)$는 [[irreducible-characters|기약 지표 전체]]의 것이다(군 $H$와 그 부분군에서는 그 항목들을 그 군에 쓴 것). $\mathbb{C}^H$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]에서 $F = \mathbb{C}$로 둔 것이다.

$x \in G$에 대하여
$$
K_x = H \cap xHx^{-1}
$$
로 쓴다. 아래 (1)에 의해 $K_x$는 $H$의 부분군이고, 모든 $k \in K_x$에서 $x^{-1}kx \in H$이다.

**켤레로 옮긴 표현.** $(W, \sigma)$가 $H$의 표현이고 $x \in G$이면, $k \in K_x$에서의 값이
$$
{}^{x}\sigma(k) = \sigma(x^{-1}kx)
$$
인 함수 ${}^{x}\sigma : K_x \to GL(W)$를 둔다. 아래 (1)에 의해 $(W, {}^{x}\sigma)$는 $K_x$의 표현이고, 이것을 $(W, \sigma)$를 $x$로 **켤레로 옮긴 표현**이라 한다.

**켤레로 옮긴 함수.** $f \in \mathbb{C}^H$이고 $x \in G$이면, $k \in K_x$에서의 값이 ${}^{x}f(k) = f(x^{-1}kx)$인 함수 ${}^{x}f \in \mathbb{C}^{K_x}$를 $f$를 $x$로 켤레로 옮긴 함수라 한다. 왼쪽 위첨자 $x$는 늘 이 뜻으로만 쓴다.

다음이 성립한다. $(W, \sigma)$는 $H$의 표현이고 $\theta = \chi_W$이며 $x \in G$이다.

1. (부분군과 표현) $xHx^{-1}$은 $G$의 부분군이고 $K_x$는 군 $H$의 부분군이다. $k \in K_x$이면 $x^{-1}kx \in H$이고, $k$를 $x^{-1}kx$로 보내는 함수 $c : K_x \to H$는 군 준동형이다. ${}^{x}\sigma = \sigma \circ c$이고, $(W, {}^{x}\sigma)$는 $K_x$의 표현이며 그 차원은 $\dim_{\mathbb{C}} W$이다. 그 지표는 ${}^{x}\theta$이다. 곧 $\chi_{{}^{x}\sigma} = {}^{x}\theta$이다.
2. ($x$가 $H$에 드는 경우) $x \in H$이면 $K_x = H$이고, $\sigma(x)^{-1} : W \to W$는 $(W, \sigma)$에서 $(W, {}^{x}\sigma)$로의 표현의 동형사상이다. 따라서 $(W, \sigma) \cong (W, {}^{x}\sigma)$이다. $f$가 $H$ 위의 류함수이면 ${}^{x}f = f$이고, 특히 ${}^{x}\theta = \theta$이다. ${}^{e}\sigma = \sigma$이고, 모든 $f \in \mathbb{C}^H$에서 ${}^{e}f = f$이다.
3. (왼쪽 잉여류에만 기댄다) $h \in H$이면 $K_{xh} = K_x$이고, $\sigma(h)^{-1} : W \to W$는 $(W, {}^{x}\sigma)$에서 $(W, {}^{xh}\sigma)$로의 표현의 동형사상이다. $f$가 $H$ 위의 류함수이면 ${}^{xh}f = {}^{x}f$이고, 특히 ${}^{xh}\theta = {}^{x}\theta$이다.
4. (정규부분군) $H$가 $G$의 [[normal-subgroup|정규부분군]]이라 하자.
   - (i) 모든 $x \in G$에서 $K_x = H$이다.
   - (ii) $(W, \sigma)$가 기약 표현인 것은 정확히 $(W, {}^{x}\sigma)$가 기약 표현일 때이다. 따라서 $\theta \in \operatorname{Irr}(H)$이면 ${}^{x}\theta \in \operatorname{Irr}(H)$이다.
   - (iii) $f \in \mathbb{C}^H$이고 $x, y \in G$이면 ${}^{x}({}^{y}f) = {}^{xy}f$이다.
:::

:::english
Let $G$ be a finite group with identity $e$ and $H$ a subgroup. $xHx^{-1}$, representations, the representation obtained through a homomorphism, irreducible representations, $\cong$, characters, class functions and $\operatorname{Irr}(H)$ are those of the corresponding entries, and $\mathbb{C}^H$ is the function space with $F = \mathbb{C}$. For $x \in G$ write
$$
K_x = H \cap xHx^{-1}.
$$
By (1), $K_x$ is a subgroup of $H$ and $x^{-1}kx \in H$ for all $k \in K_x$.

**Conjugate representation.** For a representation $(W, \sigma)$ of $H$ and $x \in G$, let ${}^{x}\sigma : K_x \to GL(W)$ be ${}^{x}\sigma(k) = \sigma(x^{-1}kx)$. By (1), $(W, {}^{x}\sigma)$ is a representation of $K_x$, called the **conjugate** of $(W, \sigma)$ by $x$.

**Conjugate function.** For $f \in \mathbb{C}^H$ and $x \in G$, ${}^{x}f \in \mathbb{C}^{K_x}$ is ${}^{x}f(k) = f(x^{-1}kx)$. The left superscript $x$ is used only in this sense.

Let $(W, \sigma)$ be a representation of $H$, $\theta = \chi_W$ and $x \in G$.

1. (Subgroup and representation) $xHx^{-1}$ is a subgroup of $G$ and $K_x$ is a subgroup of $H$. If $k \in K_x$ then $x^{-1}kx \in H$, and the map $c : K_x \to H$ sending $k$ to $x^{-1}kx$ is a homomorphism. ${}^{x}\sigma = \sigma \circ c$, and $(W, {}^{x}\sigma)$ is a representation of $K_x$ of dimension $\dim_{\mathbb{C}} W$ with character ${}^{x}\theta$.
2. ($x$ in $H$) If $x \in H$ then $K_x = H$ and $\sigma(x)^{-1}$ is an isomorphism of representations from $(W, \sigma)$ to $(W, {}^{x}\sigma)$. If $f$ is a class function on $H$ then ${}^{x}f = f$; in particular ${}^{x}\theta = \theta$. Also ${}^{e}\sigma = \sigma$ and ${}^{e}f = f$ for all $f \in \mathbb{C}^H$.
3. (Only the left coset matters) If $h \in H$ then $K_{xh} = K_x$, and $\sigma(h)^{-1}$ is an isomorphism of representations from $(W, {}^{x}\sigma)$ to $(W, {}^{xh}\sigma)$. If $f$ is a class function on $H$ then ${}^{xh}f = {}^{x}f$; in particular ${}^{xh}\theta = {}^{x}\theta$.
4. (Normal subgroups) Let $H$ be a normal subgroup of $G$.
   - (i) $K_x = H$ for all $x \in G$.
   - (ii) $(W, \sigma)$ is irreducible exactly when $(W, {}^{x}\sigma)$ is irreducible. Hence $\theta \in \operatorname{Irr}(H)$ implies ${}^{x}\theta \in \operatorname{Irr}(H)$.
   - (iii) For $f \in \mathbb{C}^H$ and $x, y \in G$, ${}^{x}({}^{y}f) = {}^{xy}f$.
:::

## 직관

$H$의 원소 $h$를 $x$로 켤레를 취한 $xhx^{-1}$은 $H$를 벗어날 수 있습니다. $H$의 표현은 $H$의 원소에서만 값을 가지므로, "$x$로 옮긴 표현"을 생각할 수 있는 곳은 켤레를 되돌려 $H$로 들어오는 원소, 곧 $k \in H$이면서 $x^{-1}kx \in H$인 것 전체입니다. 이것이 $K_x = H \cap xHx^{-1}$입니다. 그 위에서 $k$를 $x^{-1}kx$로 보낸 뒤 원래 표현을 쓰면 새 표현이 생깁니다.

$x$가 $H$ 안에 있으면 이것은 $H$ 안에서 좌표를 $\sigma(x)$로 바꾼 것일 뿐이라 원래 표현과 동형입니다((2)). 같은 이유로 $x$를 $xh$로 바꾸어도 동형인 표현이 나오므로, 켤레로 옮긴 표현은 동형을 무시하면 왼쪽 잉여류 $xH$에만 기댑니다((3)).

## 증명

:::idea
(1)은 부분군의 교집합과 켤레 부분군에 관한 사실, 그리고 준동형으로 표현을 끌어올리는 것입니다. (2)와 (3)은 $\sigma(x^{-1}kx) = \sigma(x)^{-1}\sigma(k)\sigma(x)$라는 계산이고, (4)는 $H$가 정규일 때 $k$를 $x^{-1}kx$로 보내는 함수가 $H$의 전단사라는 것에서 나옵니다.
:::

:::hint
(4)의 (ii)에서는 두 표현이 같은 연산자 집합 $\{\sigma(h) : h \in H\}$를 갖는다는 것을 보이면, $H$-불변 부분공간이 같아집니다.
:::

:::proof
**1의 증명.** [[group-action-examples|군의 작용의 예]]의 (6)의 (i)에 의해 $xHx^{-1}$은 $G$의 부분군이고, [[subgroup-examples|부분군의 예]]의 (4)에 의해 $K_x$는 $G$의 부분군이다. $K_x \subseteq H$이므로 [[lagrange-theorem|라그랑주 정리]]의 (3)에 의해 $K_x$는 군 $H$의 부분군이다. $k \in K_x$이면 $k \in xHx^{-1}$이므로 $k = xhx^{-1}$인 $h \in H$가 있고, $x^{-1}kx = h \in H$이다. $k, k' \in K_x$이면 $x^{-1}kk'x = (x^{-1}kx)(x^{-1}k'x)$이므로 $c$는 군 준동형이다. 정의에 의해 ${}^{x}\sigma = \sigma \circ c$이고, [[representation-examples|표현의 예]]의 (5)에 의해 $(W, {}^{x}\sigma)$는 $K_x$의 표현이며 그 차원은 $\dim_{\mathbb{C}} W$이다. $k \in K_x$이면 지표의 정의에 의해 $\chi_{{}^{x}\sigma}(k) = \operatorname{tr} \sigma(x^{-1}kx) = \theta(x^{-1}kx) = {}^{x}\theta(k)$이다.

**3의 증명.** $h \in H$라 하자. $hHh^{-1} = H$이므로($H$가 부분군이다) $(xh)H(xh)^{-1} = x(hHh^{-1})x^{-1} = xHx^{-1}$이고, 따라서 $K_{xh} = K_x$이다. $k \in K_x$이고 $y = x^{-1}kx \in H$라 하면 $(xh)^{-1}k(xh) = h^{-1}yh$이고 $\sigma$가 준동형이므로
$$
\begin{aligned}
{}^{xh}\sigma(k) &= \sigma(h)^{-1}\sigma(y)\sigma(h) \\
&= \sigma(h)^{-1}\, {}^{x}\sigma(k)\, \sigma(h)
\end{aligned}
$$
이다([[group-basic-properties|군의 기본 성질]]). 따라서 $\sigma(h)^{-1} \circ {}^{x}\sigma(k) = {}^{xh}\sigma(k) \circ \sigma(h)^{-1}$이고, $\sigma(h)^{-1}$은 가역 선형사상이므로 $(W, {}^{x}\sigma)$에서 $(W, {}^{xh}\sigma)$로의 표현의 동형사상이다. $f$가 $H$ 위의 류함수이면 ${}^{xh}f(k) = f(h^{-1}yh) = f(y) = {}^{x}f(k)$이다.

**2의 증명.** $x = e$이면 $eHe^{-1} = H$이므로 $K_e = H$이고, 모든 $k \in H$에서 ${}^{e}\sigma(k) = \sigma(k)$, ${}^{e}f(k) = f(k)$이다. $x \in H$이면 (3)을 $e$와 $h = x$에 쓰면 $K_x = K_e = H$이고, $\sigma(x)^{-1}$은 $(W, {}^{e}\sigma) = (W, \sigma)$에서 $(W, {}^{x}\sigma)$로의 표현의 동형사상이며, $f$가 류함수이면 ${}^{x}f = {}^{e}f = f$이다. 지표 $\theta$는 [[class-function|류함수와 그 내적]]의 (1)에 의해 류함수이다.

**4의 증명.** (i) [[normal-subgroup|정규부분군]]의 (1)에 의해 모든 $x \in G$에서 $xHx^{-1} = H$이므로 $K_x = H \cap H = H$이다.

(ii) 정규부분군의 (1)의 (iv)를 $x$와 $x^{-1}$에 쓰면, $k$를 $x^{-1}kx$로 보내는 함수 $c : H \to H$와 $k$를 $xkx^{-1}$로 보내는 함수 $H \to H$는 서로의 역함수이다. 따라서 $c$는 전단사이고, 연산자의 집합 $\{{}^{x}\sigma(k) : k \in H\} = \{\sigma(c(k)) : k \in H\}$는 $\{\sigma(h) : h \in H\}$와 같다. $W$의 부분공간 $Y$가 $(W, \sigma)$에 대해 $H$-불변인 것은 정확히 이 집합의 모든 원소가 $Y$를 $Y$ 안으로 보낼 때이므로([[subrepresentation|부분표현]]), $(W, \sigma)$와 $(W, {}^{x}\sigma)$의 $H$-불변 부분공간은 같다. 두 표현의 공간이 같으므로 [[irreducible-representation|기약 표현]]의 정의에 의해 하나가 기약인 것은 정확히 다른 하나가 기약일 때이다. $\theta \in \operatorname{Irr}(H)$이면 $\theta = \chi_{W'}$인 기약 표현 $(W', \sigma')$이 있고, $(W', {}^{x}\sigma')$은 기약이며 (1)에 의해 그 지표는 ${}^{x}\theta$이다. 따라서 ${}^{x}\theta \in \operatorname{Irr}(H)$이다.

(iii) (i)에 의해 ${}^{y}f$와 ${}^{x}({}^{y}f)$는 모두 $H$ 위의 함수이고, $k \in H$이면 ${}^{x}({}^{y}f)(k) = {}^{y}f(x^{-1}kx) = f(y^{-1}x^{-1}kxy) = f((xy)^{-1}k(xy)) = {}^{xy}f(k)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃ 의 원소 두 개인 부분군을 켤레로 옮기기]
$G = S_3$, $H = \{i, (1\ 2)\}$, $x = (1\ 3)$이라 합시다. $xHx^{-1} = \{i, (1\ 3)(1\ 2)(1\ 3)\} = \{i, (2\ 3)\}$이므로 $K_x = \{i\}$입니다. 그래서 $H$의 어떤 표현을 $x$로 켤레로 옮겨도 $K_x$ 위의 표현은 항등원에서의 값 $i_W$ 하나로 정해지고, 지표는 항등원에서 $\dim W$뿐입니다. $H$가 정규부분군이 아니면 $K_x$가 $H$보다 작아질 수 있다는 예입니다.
:::

:::example[S₃ 의 A₃ 의 1차원 지표를 켤레로 옮기기]
$H = A_3$은 $S_3$의 정규부분군이므로 $K_x = A_3$입니다. $\omega = \omega_3$이고 $\theta$가 $\theta((1\ 2\ 3)) = \omega$인 $A_3$의 1차원 지표라 하고 $x = (1\ 2)$라 합시다. $(1\ 2)^{-1}(1\ 2\ 3)(1\ 2) = (1\ 3\ 2)$이므로 ${}^{x}\theta((1\ 2\ 3)) = \theta((1\ 3\ 2)) = \omega^2$입니다. 따라서 ${}^{x}\theta \ne \theta$이고, ${}^{x}\theta$는 $A_3$의 다른 1차원 지표입니다. (4)의 (ii)에서 말하듯 기약 지표는 기약 지표로 옮겨지지만, 같은 것으로 옮겨진다는 보장은 없습니다.
:::

:::counterexample[$\sigma(xkx^{-1})$로 정의하면 (3)이 깨질 수 있다]
${}^{x}\sigma(k)$를 $\sigma(xkx^{-1})$로 정하면, $x$를 $xh$로 바꿀 때 (3)이 성립하지 않을 수 있습니다. $G = S_3$, $H = \{i, (1\ 2)\}$라 하면 $x = (1\ 3)$과 $xh = (1\ 3)(1\ 2) = (1\ 2\ 3)$은 같은 왼쪽 잉여류에 있지만, $x^{-1}Hx = \{i, (2\ 3)\}$이고 $(xh)^{-1}H(xh) = \{i, (1\ 3)\}$입니다. "켤레를 되돌려 $H$에 드는 원소"의 집합이 $x$의 잉여류만으로 정해지는 것은 정의를 $x^{-1}kx$로 했기 때문입니다.
:::

## 확인 질문

:::check[$H = \{e\}$이면 $K_x$와 ${}^{x}\sigma$는 무엇인가?]
$xHx^{-1} = \{e\}$이므로 $K_x = \{e\}$이고 ${}^{x}\sigma(e) = \sigma(e) = i_W$입니다. 모든 $x$에서 켤레로 옮긴 표현이 원래 표현과 같습니다.
:::

:::check[$G$가 아벨군이면 ${}^{x}\sigma$는 무엇인가?]
모든 $k$에서 $x^{-1}kx = k$이므로 $xHx^{-1} = H$, $K_x = H$이고 ${}^{x}\sigma = \sigma$입니다. 켤레로 옮겨도 아무것도 바뀌지 않습니다.
:::
