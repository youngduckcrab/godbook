---
title: 체의 자기동형의 독립성과 고정체 위의 차수
title_en: Independence of Field Automorphisms and the Degree over the Fixed Field
aliases: [체의 자기동형의 독립성, 지표의 일차독립, 데데킨트의 독립성 정리, 대각합의 전사성, independence of characters, Dedekind independence theorem, degree over the fixed field]
kind: theorem
field: field-theory
msc: ["12F10", "12G05"]
level: undergrad
summary: 군에서 체의 곱셈군으로 가는 서로 다른 준동형은 일차독립이다. 이것으로 자기동형의 유한군의 고정체 위에서 체의 차수가 군의 위수와 같음을 보이고, 대각합의 전사성과 체를 자신과 텐서곱한 대수의 꼴을 얻는다.
requires: [field, subfield, extension-field, automorphism-group-of-extension, fixed-field, g-module, invariants-and-norm-map, group, tensor-product-of-algebras, splitting-field, separable-polynomial, linear-maps-over-a-field, artin-lemma, tower-law, lagrange-theorem, order-of-galois-group, splitting-field-examples]
sources:
  - ref: mathlib4-group-cohomology
    loc: "FieldTheory/Fixed.lean:260 (rank_le_card), 304–311 (linearIndependent_toLinearMap), 341–348 (finrank_eq_card), 367–371 (toAlgAut_bijective)"
    checked: original
    note: "출처는 유한군 G 가 체 F 에 충실하게 작용할 때 [F : F^G] = |G| 이고 G 가 F^G 를 고정하는 자기동형 전체와 같음을 적는다. (2)의 (i)이다. 부등식 ≤ 과 대수 준동형의 일차독립을 견주는 줄거리가 같다. (1)은 출처가 308 줄에서 인용하는 linearIndependent_monoidHom 에 들어 있고, 이 항목은 귀납법으로 직접 증명한다."
  - ref: chen-brauer-group-of-rational-numbers
    loc: "Lemma 4.1.11 의 증명, p.23"
    checked: original
    note: "출처는 L ⊗ L 이 1차원인 L ⊗ L-가군 |G| 개의 직합으로 갈라진다는 것을 다른 책을 가리키며 쓴다. (4)는 이 분해를 환의 동형사상으로 적은 것이고, 이 항목은 (1)과 연립일차방정식으로 증명한다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "3.3절 p.29"
    checked: original
    note: "출처는 유한체의 확대 ℓ/k 에서 대각합 ℓ → k 가 전사라는 것을 정규 기저 정리와 주기성으로 보인다. (3)에서 L 이 유한집합인 경우이다. 이 항목은 유한체로 한정하지 않는다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
[[field|체]]와 $L^{\times}$은 [[field|가역원과 체]]의 것이고, 부분체, 확대체, 차수 $[L : k]$는 [[subfield|부분체]]와 [[extension-field|확대체]]의 것이다. $\operatorname{Aut}(L)$과 $\operatorname{Aut}(L/k)$는 [[automorphism-group-of-extension|확대의 자기동형군]]의 것이고, 고정체 $L^G$는 [[fixed-field|고정체]]의 것이다.

**설정.** $L$이 체이고 $G$가 군 $\operatorname{Aut}(L)$의 부분군이며 유한군이라 하자. $k = L^G$, $n = |G|$로 둔다. 앞으로 $(L, G, k)$가 이 항목의 설정이라는 말은 이것을 뜻한다. $L$의 덧셈군과 $L^{\times}$은 [[g-module|G-가군]]의 (8)의 (ii)의 $G$-가군이다. $x \in L$에 대하여
$$
\operatorname{Tr}_G(x) = \sum_{\sigma \in G} \sigma(x)
$$
로 둔다. 이것은 $G$-가군 $L$의 [[invariants-and-norm-map|노름 사상]]이고, $x$의 **$G$에 대한 대각합**(trace)이라 한다. 행렬의 대각합과는 다른 정의이다.

다음이 성립한다. (1)의 $L$은 아무 체이고, (2)–(4)는 이 설정의 것이다.

1. (독립성) $\Gamma$가 [[group|군]]이고 $r$이 자연수이며 $\chi_1, \dots, \chi_r : \Gamma \to L^{\times}$이 서로 다른 군 준동형이라 하자. $c_1, \dots, c_r \in L$이고 모든 $\gamma \in \Gamma$에서 $\sum_{i=1}^{r} c_i\,\chi_i(\gamma) = 0$이면 $c_1 = \cdots = c_r = 0$이다.
2. (차수)
   - (i) $L$은 $k$의 유한 확대이고 $[L : k] = |G|$이며 $\operatorname{Aut}(L/k) = G$이다.
   - (ii) $K$가 $L$의 부분체이고 $k \subseteq K$라 하자. $G_K = \{\sigma \in G : \text{모든 } a \in K \text{에서 } \sigma(a) = a\}$는 $G$의 부분군이고, $[L : K] = |G_K|$이며 $L^{G_K} = K$이다.
   - (iii) $\alpha \in L$에 대하여 $L = k(\alpha)$인 것은 정확히 $\sigma \ne i_L$인 모든 $\sigma \in G$에서 $\sigma(\alpha) \ne \alpha$일 때이다.
3. (대각합) $\operatorname{Tr}_G$는 $k$-선형사상 $L \to k$이고 전사이다. 특히 $\operatorname{Tr}_G(c) = 1$인 $c \in L$이 있다.
4. (텐서곱) 함수 $G \to L$ 전체의 집합 $\operatorname{Map}(G, L)$에 값마다의 덧셈과 곱셈을 주고, $k$의 원소를 상수함수로 보아 $k$-대수로 여긴다. 모든 $a, b \in L$에서 $a \otimes b$를, $\sigma$에서의 값이 $a\,\sigma(b)$인 함수로 보내는 $k$-대수의 동형사상 $L \otimes_k L \to \operatorname{Map}(G, L)$이 정확히 하나 있다. $L \otimes_k L$은 [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]이다.
5. (분해체) $k_0$이 체 $E$의 부분체이고, $E$가 $k_0$ 위에서 차수가 $1$ 이상인 다항식 $f \in k_0[X]$의 [[splitting-field|분해체]]이며, $f$의 $k_0$ 위의 모닉 기약 인수마다 $E$에서 [[separable-polynomial|근이 서로 다르다]]고 하자. 그러면 $(E, \operatorname{Aut}(E/k_0), k_0)$은 이 항목의 설정이다.
:::

:::english
Fields and $L^{\times}$ are those of the entry on units and fields; subfields, extension fields and the degree $[L : k]$ are those of the entries on subfields and extension fields. $\operatorname{Aut}(L)$ and $\operatorname{Aut}(L/k)$ are those of the entry on automorphism groups of extensions, and the fixed field $L^G$ is that of the entry on fixed fields.

**Setting.** Let $L$ be a field and $G$ a finite subgroup of $\operatorname{Aut}(L)$. Put $k = L^G$ and $n = |G|$. From now on, saying that $(L, G, k)$ is the setting of this entry means this. The additive group of $L$ and $L^{\times}$ are the $G$-modules of (8)(ii) of the entry on $G$-modules. For $x \in L$ put
$$
\operatorname{Tr}_G(x) = \sum_{\sigma \in G} \sigma(x).
$$
This is the norm map of the $G$-module $L$, and is called the **trace** of $x$ with respect to $G$; this definition differs from that of the trace of a matrix.

The following hold. In (1), $L$ is any field; (2)–(4) are for this setting.

1. (Independence) Let $\Gamma$ be a group, $r$ a natural number and $\chi_1, \dots, \chi_r : \Gamma \to L^{\times}$ distinct group homomorphisms. If $c_1, \dots, c_r \in L$ and $\sum_{i=1}^{r} c_i\,\chi_i(\gamma) = 0$ for all $\gamma \in \Gamma$, then $c_1 = \cdots = c_r = 0$.
2. (Degree)
   - (i) $L$ is a finite extension of $k$, $[L : k] = |G|$ and $\operatorname{Aut}(L/k) = G$.
   - (ii) Let $K$ be a subfield of $L$ with $k \subseteq K$. Then $G_K = \{\sigma \in G : \sigma(a) = a \text{ for all } a \in K\}$ is a subgroup of $G$, $[L : K] = |G_K|$ and $L^{G_K} = K$.
   - (iii) For $\alpha \in L$ we have $L = k(\alpha)$ exactly when $\sigma(\alpha) \ne \alpha$ for every $\sigma \in G$ with $\sigma \ne i_L$.
3. (Trace) $\operatorname{Tr}_G$ is a surjective $k$-linear map $L \to k$. In particular there is $c \in L$ with $\operatorname{Tr}_G(c) = 1$.
4. (Tensor product) Give the set $\operatorname{Map}(G, L)$ of all functions $G \to L$ pointwise addition and multiplication, and regard it as a $k$-algebra by viewing elements of $k$ as constant functions. There is exactly one isomorphism of $k$-algebras $L \otimes_k L \to \operatorname{Map}(G, L)$ that sends $a \otimes b$ to the function with value $a\,\sigma(b)$ at $\sigma$ for all $a, b \in L$. Here $L \otimes_k L$ is the tensor product of algebras.
5. (Splitting fields) Let $k_0$ be a subfield of a field $E$, let $E$ be a splitting field over $k_0$ of a polynomial $f \in k_0[X]$ of degree at least $1$, and suppose that every monic irreducible factor of $f$ over $k_0$ has distinct roots in $E$. Then $(E, \operatorname{Aut}(E/k_0), k_0)$ is the setting of this entry.
:::

## 직관

서로 다른 자기동형들은 함수로서 서로를 대신할 수 없습니다. $\sigma$를 다른 자기동형들에 상수를 곱해 더한 것으로 적을 수 없다는 뜻입니다. 자기동형은 곱을 보존하는데, 곱을 보존하는 함수를 여럿 섞으면 곱이 어긋나기 때문입니다. 이것이 (1)입니다.

(2)는 이 독립성을 셈으로 바꾼 것입니다. $k$ 위의 기저가 $d$개이면 $k$-선형인 함수는 $d$개의 값으로 정해지므로, 독립인 함수가 $d$개보다 많을 수 없습니다. 그래서 $|G| \le [L : k]$이고, 반대쪽 부등식은 아르틴 보조정리입니다. 다항식을 말하지 않고 체와 유한군만으로 출발해도 갈루아 이론의 등식이 나옵니다. 분해체에서 출발한 경우도 (5)에 의해 이 설정에 들어옵니다.

(4)는 $L \otimes_k L$이 체가 아니라 $L$을 $|G|$개 늘어놓은 것임을 말합니다. $k$ 위에서 묶여 있던 $L$의 원소가, 계수를 $L$로 넓히면 자기동형마다 하나씩의 값으로 풀립니다.

## 증명

:::idea
(1)은 영이 아닌 계수가 가장 적은 관계를 잡고 한 항을 없애 더 짧은 관계를 만든다. (2)–(4)는 (1)에 동차 연립일차방정식의 영이 아닌 해를 견주는 것이다.
:::

:::hint
(1)에서는 $\chi_1(\beta) \ne \chi_2(\beta)$인 $\beta$를 잡고, $\gamma$에 $\beta\gamma$를 넣은 식에서 원래 식의 $\chi_1(\beta)$배를 뺀다.
:::

:::hint
(2)의 (ii)에서는 $K$로 제한한 서로 다른 함수의 개수를 $G_K$의 잉여류로 센다.
:::

:::proof
**(1)** $r$에 대한 귀납법으로 보인다. $r = 1$이면 $c_1\chi_1(\gamma) = 0$이고 $\chi_1(\gamma) \ne 0$이므로 $c_1 = 0$이다. $r \ge 2$이고 $r - 1$개에서 성립한다고 하자. $\chi_1 \ne \chi_r$이므로 $\chi_1(\beta) \ne \chi_r(\beta)$인 $\beta \in \Gamma$가 있다. 가정의 식에 $\beta\gamma$를 넣은 것에서 가정의 식의 $\chi_r(\beta)$배를 빼면 모든 $\gamma$에서
$$
\sum_{i=1}^{r-1} c_i\bigl(\chi_i(\beta) - \chi_r(\beta)\bigr)\chi_i(\gamma) = 0
$$
이다. 귀납 가정에 의해 $c_1(\chi_1(\beta) - \chi_r(\beta)) = 0$이고 $c_1 = 0$이다. 그러면 가정의 식은 $\chi_2, \dots, \chi_r$에 대한 것이므로 다시 귀납 가정에 의해 나머지도 $0$이다.

**(2)** 먼저 다음을 보인다.

(가) *$K$가 $L$의 부분체이고 $k \subseteq K$이며 $K$가 $k$의 유한 확대라 하자. $\tau_1, \dots, \tau_r$이 $\operatorname{Aut}(L/k)$의 원소를 $K$로 제한한 함수이고 서로 다르면 $r \le [K : k]$이다.*

$d = [K : k]$이고 $b_1, \dots, b_d$가 $K$의 $k$ 위의 기저라 하자. $r > d$이면 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (8)에 의해 모두 $0$은 아닌 $c_1, \dots, c_r \in L$이 있어 모든 $j$에서 $\sum_{i=1}^{r} c_i\tau_i(b_j) = 0$이다. $\tau_i$는 덧셈을 보존하고 $k$의 원소를 고정하므로 모든 $a \in K$에서 $\sum_{i=1}^{r} c_i\tau_i(a) = 0$이다. $\tau_i$를 $K^{\times}$으로 제한한 것은 $K^{\times}$에서 $L^{\times}$으로의 준동형이고, $0$에서의 값이 모두 $0$이므로 이들도 서로 다르다. 이것은 (1)에 어긋난다.

*(i)* [[artin-lemma|아르틴 보조정리]]의 (2)에 의해 $L$은 $k$의 유한 확대이고 $[L : k] \le |G|$이다. $G \subseteq \operatorname{Aut}(L/k)$이므로 (가)를 $K = L$에 쓰면 $|G| \le [L : k]$이다. 따라서 $[L : k] = |G|$이다. $G$에 속하지 않는 $\operatorname{Aut}(L/k)$의 원소가 있으면 (가)에 의해 $|G| + 1 \le [L : k]$이므로 모순이다.

*(ii)* $G_K = G \cap \operatorname{Aut}(L/K)$는 $G$의 부분군이다. $\sigma, \tau \in G$를 $K$로 제한한 것이 같은 것은 정확히 $\sigma^{-1}\tau \in G_K$일 때, 곧 $\sigma G_K = \tau G_K$일 때이다. 따라서 $G$의 원소를 $K$로 제한한 함수는 정확히 $[G : G_K]$개이고 (가)에 의해 $[G : G_K] \le [K : k]$이다. [[tower-law|차수의 곱셈 공식]]의 (3)의 (i), (i), [[lagrange-theorem|라그랑주 정리]]에 의해
$$
\begin{aligned}
[L : K] &= \frac{|G|}{[K : k]} \\
&\le \frac{|G|}{[G : G_K]} = |G_K|
\end{aligned}
$$
이다. (i)을 $L$과 $G_K$에 쓰면 $[L : L^{G_K}] = |G_K|$이다. $K \subseteq L^{G_K}$이므로 곱셈 공식에 의해 $[L : K] = |G_K| \cdot [L^{G_K} : K]$이다. 두 식에서 $[L^{G_K} : K] \le 1$이므로 $L^{G_K} = K$이고 $[L : K] = |G_K|$이다.

*(iii)* $L$이 $k$의 유한 확대이므로 $\alpha$는 $k$ 위에서 대수적이다. $K = k(\alpha)$라 하면 확대의 자기동형군의 (4)의 (iv)에 의해 $G_K = \{\sigma \in G : \sigma(\alpha) = \alpha\}$이다. (ii)에 의해 $L = K$인 것은 정확히 $|G_K| = 1$일 때이다.

**(3)** [[invariants-and-norm-map|불변원과 노름 사상]]의 (3)의 (ii)에 의해 $\operatorname{Tr}_G$의 값은 $L^G = k$에 속한다. $G$의 원소는 $k$-선형이므로 $\operatorname{Tr}_G$도 그렇다. $G$의 원소를 $L^{\times}$으로 제한한 것은 $L^{\times}$에서 $L^{\times}$으로의 서로 다른 준동형이므로 (1)에 의해 $\operatorname{Tr}_G(x) \ne 0$인 $x \in L^{\times}$이 있다. $t = \operatorname{Tr}_G(x) \in k$, $c = t^{-1}x$라 하면 $\operatorname{Tr}_G(c) = 1$이고, $a \in k$이면 $\operatorname{Tr}_G(ac) = a$이다.

**(4)** $a \in L$을 값이 $a$인 상수함수로 보내는 $L \to \operatorname{Map}(G, L)$과, $b \in L$을 $\sigma$에서의 값이 $\sigma(b)$인 함수로 보내는 $L \to \operatorname{Map}(G, L)$은 $k$-대수 준동형이다. $\operatorname{Map}(G, L)$이 가환환이므로 체 위의 대수의 텐서곱의 (3)에 의해 진술의 등식을 만족하는 $k$-대수 준동형 $t : L \otimes_k L \to \operatorname{Map}(G, L)$이 정확히 하나 있다. 전단사임을 보이자.

$b_1, \dots, b_n$이 $L$의 $k$ 위의 기저라 하자. $L \otimes_k L$의 원소는 $a \otimes b$ 꼴의 유한 합이므로, $b$를 기저로 적으면 모두 $\sum_{j=1}^{n} a_j \otimes b_j$($a_j \in L$)의 꼴이다. 함수 $T : L^n \to \operatorname{Map}(G, L)$을
$$
\begin{aligned}
T(a_1, \dots, a_n)(\sigma) &= \sum_{j=1}^{n} a_j\,\sigma(b_j) \\
&= t\Bigl(\sum_{j=1}^{n} a_j \otimes b_j\Bigr)(\sigma)
\end{aligned}
$$
로 정하면 $T$는 $L$ 위에서 $n$차원인 두 벡터공간 사이의 $L$-선형사상이다. $T$가 전사가 아니라 하자. 그 상은 차원이 $n$보다 작은 부분공간이므로 기저 $w_1, \dots, w_m$($m < n$)이 있고, 체 위의 선형사상과 핵의 (8)에 의해 모두 $0$은 아닌 $c_{\sigma} \in L$($\sigma \in G$)이 있어 모든 $l$에서 $\sum_{\sigma \in G} c_{\sigma} w_l(\sigma) = 0$이다($m = 0$이면 $c_{\sigma}$를 모두 $1$로 둔다). 그러면 상의 모든 원소 $w$에서 $\sum_{\sigma \in G} c_{\sigma}w(\sigma) = 0$이다. $b \in L$이면 $t(1 \otimes b)$는 상에 속하므로 $\sum_{\sigma \in G} c_{\sigma}\sigma(b) = 0$이고, 이것은 (1)에 어긋난다. 따라서 $T$는 전사이고, 같은 항목의 (6)에 의해 단사이다. $T$가 전사이므로 $t$도 전사이고, $t(\sum_j a_j \otimes b_j) = 0$이면 $T$가 단사이므로 모든 $a_j$가 $0$이다. 곧 $t$는 단사이다.

**(5)** [[order-of-galois-group|분해체의 갈루아 군의 위수]]의 (1)에 의해 $\operatorname{Aut}(E/k_0)$은 유한군이고, (3)에 의해 그 고정체는 $k_0$이다.
:::

## 예시와 반례

:::example[켤레복소수]
$L = \mathbb{C}$이고 $G$가 항등함수와 켤레복소수로 이루어진 군이면 $k$는 실수인 복소수 전체이고 $[L : k] = 2$입니다. $\operatorname{Tr}_G(z) = z + \overline{z}$이고 $c = \tfrac{1}{2}$에서 값이 $1$입니다. (4)의 동형사상은 $a \otimes b$를 두 값 $(ab, a\overline{b})$로 보냅니다. $u = i \otimes 1 - 1 \otimes i$는 $(0, 2i)$로, $v = i \otimes 1 + 1 \otimes i$는 $(2i, 0)$으로 가므로 $uv = 0$입니다. $\mathbb{C} \otimes_k \mathbb{C}$는 체가 아닙니다.
:::

:::example[표수가 2 인 체의 대각합]
[[splitting-field-examples|분해체의 예]]의 (2)의 원소가 $4$개인 체는 $\{0, 1, \omega, \omega + 1\}$이고 $\omega^2 = \omega + 1$입니다. 제곱하는 함수 $\sigma$는 $\omega$와 $\omega + 1$을 맞바꾸는 자기동형이고 $G = \{i_L, \sigma\}$의 고정체는 $\{0, 1\}$입니다. $\operatorname{Tr}_G(1) = 1 + 1 = 0$이므로 $1$을 $|G|$로 나누어 $c$를 만들 수 없습니다. 그래도 $\operatorname{Tr}_G(\omega) = \omega + (\omega + 1) = 1$입니다.
:::

:::counterexample[고정체가 아닌 밑체]
$k$가 $G$의 고정체라는 것이 (2)에 필요합니다. $r$이 $r^3 = 2$인 실수이고 $L = \mathbb{Q}(r)$이라 합시다. $L$의 자기동형은 $r$을 세제곱하여 $2$가 되는 실수로 보내야 하므로 항등함수뿐입니다. $\operatorname{Aut}(L)$은 원소가 하나이고 그 고정체는 $L$입니다. $[L : \mathbb{Q}] = 3$은 $|\operatorname{Aut}(L/\mathbb{Q})| = 1$과 다릅니다.
:::

:::counterexample[같은 준동형이 되풀이될 때]
(1)에서 준동형들이 서로 다르다는 가정을 뺄 수 없습니다. $\chi_1 = \chi_2$이면 $c_1 = 1$, $c_2 = -1$에서 합이 언제나 $0$입니다.
:::

## 확인 질문

:::check[$G = \{i_L\}$이면 (2), (3), (4)는 무엇을 말하는가?]
$k = L$이고 $[L : L] = 1$, $\operatorname{Tr}_G$는 항등함수입니다. (4)는 $a \otimes b$를 $ab$로 보내는 동형사상 $L \otimes_L L \to L$입니다.
:::

:::check[$|G|$가 소수이고 $\alpha \in L$이 $k$에 속하지 않으면 $L = k(\alpha)$인가?]
그렇습니다. $\alpha$를 고정하는 $G$의 원소 전체는 $G$의 부분군이고 $G$가 아니므로 $\{i_L\}$입니다. (2)의 (iii)을 쓰면 됩니다.
:::
