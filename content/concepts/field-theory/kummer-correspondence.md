---
title: 쿠머 대응
title_en: The Kummer Correspondence
aliases: [쿠머 대응, 쿠머 이론, 지수가 n 인 아벨 확대, Kummer correspondence, Kummer theory, abelian extension of exponent n]
kind: theorem
field: field-theory
msc: ["12F10", "12G05"]
level: undergrad
summary: 위수가 n 인 1 의 거듭제곱근을 포함하는 체 k 위에서, 자기동형군이 n제곱하여 항등원이 되는 유한 아벨군인 확대는 k 의 곱셈군을 n제곱으로 나눈 군의 유한 부분군과 대응하고, 자기동형군은 그 부분군에서 1 의 n제곱근의 군으로 가는 준동형 전체의 군과 동형이다.
requires: [cyclic-kummer-extensions, field, independence-of-field-automorphisms, group-homomorphism, splitting-field, roots-of-unity, dual-group-of-finite-abelian-group, hilbert-theorem-90, low-degree-cocycles, separable-polynomial, automorphism-group-of-extension, galois-group-examples]
sources:
  - ref: mathlib4-group-cohomology
    loc: "FieldTheory/KummerExtension.lean:17–38 (파일 머리), 422–425 (autEquivRootsOfUnity), 439 (autEquivRootsOfUnity_smul)"
    checked: original
    note: "출처는 원소 a 하나의 n제곱근을 붙인 체의 자기동형군을 σ ↦ σ(α)/α 로 1 의 n제곱근의 군과 견준다. 이 항목의 κ 는 같은 식을 L 안에서 n제곱인 k 의 원소 모두에 쓴 것이다. 이 항목은 (1)을 힐베르트의 정리 90 으로, (2)와 (3)을 준동형의 개수를 세어 증명한다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "Proposition 2.12, pp.20–21"
    checked: original
    note: "출처의 힐베르트의 정리 90 이다. (1)에서 κ 가 전사라는 것에 쓴다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$, $n$, $\zeta$가 [[cyclic-kummer-extensions|순환 쿠머 확대]]의 것이라 하자. 곧 $k$는 [[field|체]]이고 $\zeta \in k^{\times}$의 위수는 자연수 $n$이다. $\mu_n(k) = \{x \in k^{\times} : x^n = 1\}$은 위수가 $n$인 순환군이다. "$(L, G, k)$가 설정"이라는 말은 [[independence-of-field-automorphisms|체의 자기동형의 독립성과 고정체 위의 차수]]의 것이다. 곧 $L$은 체, $G$는 $\operatorname{Aut}(L)$의 유한 부분군, $k = L^G$이다. 군 $A$에 대하여 $\operatorname{Hom}(A, \mu_n(k))$는 [[group-homomorphism|군 준동형]] $A \to \mu_n(k)$ 전체에 값마다의 곱을 준 아벨군이다. $(L^{\times})^n = \{\alpha^n : \alpha \in L^{\times}\}$이고, 설정 $(L, G, k)$에 대하여
$$
D(L) = \bigl(k^{\times} \cap (L^{\times})^n\bigr) / (k^{\times})^n
$$
은 $k^{\times}/(k^{\times})^n$의 부분군이다.

1. (쿠머 사상) $(L, G, k)$가 설정이라 하자. $\alpha \in L^{\times}$이고 $\alpha^n \in k^{\times}$일 때 $\alpha^n(k^{\times})^n$을, $\sigma$에서의 값이 $\sigma(\alpha)\alpha^{-1}$인 함수로 보내는 함수
   $$
   \kappa : D(L) \to \operatorname{Hom}(G, \mu_n(k))
   $$
   가 잘 정해지고 군의 동형사상이다. $G$는 $\mu_n(k)$에 자명하게 작용하고, 오른쪽은 $H^1(G, \mu_n(k))$와 동형이다.
2. (부분군에서 확대로) $\Delta$가 $k^{\times}/(k^{\times})^n$의 유한 부분군이고 $r = |\Delta|$라 하자. $a_1, \dots, a_r \in k^{\times}$의 류가 $\Delta$의 원소 전체이고, $L$이 $k$ 위에서 $f = \prod_{i=1}^{r} (X^n - a_i)$의 [[splitting-field|분해체]]라 하자.
   - (i) 대표를 바꾸어도 같다. $a_i' \in a_i(k^{\times})^n$이면 $L$은 $k$ 위에서 $\prod_{i=1}^{r} (X^n - a_i')$의 분해체이기도 하다. 이때 $L$을 **$\Delta$의 분해체**라 한다.
   - (ii) $G = \operatorname{Aut}(L/k)$라 하면 $(L, G, k)$는 설정이고, $G$는 아벨군이며 모든 $\sigma \in G$에서 $\sigma^n = i_L$이다.
   - (iii) $D(L) = \Delta$이고 $[L : k] = |G| = |\Delta|$이다. $\sigma$를, $\delta$에서의 값이 $\kappa(\delta)(\sigma)$인 함수로 보내는 함수는 군의 동형사상 $G \to \operatorname{Hom}(\Delta, \mu_n(k))$이다.
3. (확대에서 부분군으로) $(L, G, k)$가 설정이고 $G$가 아벨군이며 모든 $\sigma \in G$에서 $\sigma^n = i_L$이라 하자. 그러면 $D(L)$은 유한군이고 $L$은 $D(L)$의 분해체이다. $L$이 $\Delta$의 분해체인 $k^{\times}/(k^{\times})^n$의 유한 부분군 $\Delta$는 $D(L)$뿐이다.
:::

:::english
Let $k$, $n$, $\zeta$ be those of the entry on cyclic Kummer extensions: $k$ is a field and $\zeta \in k^{\times}$ has order the natural number $n$. The group $\mu_n(k) = \{x \in k^{\times} : x^n = 1\}$ is cyclic of order $n$. "$(L, G, k)$ is the setting" is in the sense of the entry on independence of field automorphisms: $L$ is a field, $G$ is a finite subgroup of $\operatorname{Aut}(L)$, and $k = L^G$. For a group $A$, $\operatorname{Hom}(A, \mu_n(k))$ is the abelian group of all group homomorphisms $A \to \mu_n(k)$ under pointwise multiplication. Put $(L^{\times})^n = \{\alpha^n : \alpha \in L^{\times}\}$; for a setting $(L, G, k)$,
$$
D(L) = \bigl(k^{\times} \cap (L^{\times})^n\bigr) / (k^{\times})^n
$$
is a subgroup of $k^{\times}/(k^{\times})^n$.

1. (The Kummer map) Let $(L, G, k)$ be the setting. For $\alpha \in L^{\times}$ with $\alpha^n \in k^{\times}$, sending $\alpha^n(k^{\times})^n$ to the function with value $\sigma(\alpha)\alpha^{-1}$ at $\sigma$ gives a well-defined function
   $$
   \kappa : D(L) \to \operatorname{Hom}(G, \mu_n(k)),
   $$
   which is an isomorphism of groups. $G$ acts trivially on $\mu_n(k)$, and the right side is isomorphic to $H^1(G, \mu_n(k))$.
2. (From subgroups to extensions) Let $\Delta$ be a finite subgroup of $k^{\times}/(k^{\times})^n$ and $r = |\Delta|$. Let the classes of $a_1, \dots, a_r \in k^{\times}$ be all the elements of $\Delta$, and let $L$ be a splitting field of $f = \prod_{i=1}^{r} (X^n - a_i)$ over $k$.
   - (i) The representatives do not matter: if $a_i' \in a_i(k^{\times})^n$, then $L$ is also a splitting field of $\prod_{i=1}^{r} (X^n - a_i')$ over $k$. We call $L$ a **splitting field of $\Delta$**.
   - (ii) With $G = \operatorname{Aut}(L/k)$, $(L, G, k)$ is the setting, $G$ is abelian, and $\sigma^n = i_L$ for all $\sigma \in G$.
   - (iii) $D(L) = \Delta$ and $[L : k] = |G| = |\Delta|$. Sending $\sigma$ to the function with value $\kappa(\delta)(\sigma)$ at $\delta$ is an isomorphism of groups $G \to \operatorname{Hom}(\Delta, \mu_n(k))$.
3. (From extensions to subgroups) Let $(L, G, k)$ be the setting, with $G$ abelian and $\sigma^n = i_L$ for all $\sigma \in G$. Then $D(L)$ is finite and $L$ is a splitting field of $D(L)$. The only finite subgroup $\Delta$ of $k^{\times}/(k^{\times})^n$ such that $L$ is a splitting field of $\Delta$ is $D(L)$.
:::

## 직관

$k$에 $n$제곱근을 여러 개 붙인 체를 생각합시다. $\sqrt{2}$와 $\sqrt{3}$을 붙이면 $\sqrt{6}$도 따라 들어오고, $\sqrt{8}$은 $\sqrt{2}$를 붙인 것과 다르지 않습니다. 그래서 무엇을 붙였는지는 $k^{\times}$의 원소의 목록이 아니라, $n$제곱을 무시한 류들이 이루는 부분군으로 적는 것이 맞습니다. 쿠머 대응은 이 부분군이 확대를 완전히 기억한다고 말합니다.

자기동형 $\sigma$와 류 $\alpha^n(k^{\times})^n$을 함께 놓으면 $\mu_n(k)$의 원소 $\sigma(\alpha)\alpha^{-1}$이 하나 나옵니다. 한쪽에서 보면 류가 $G$의 준동형이 되고, 다른 쪽에서 보면 자기동형이 $\Delta$의 준동형이 됩니다. 두 군의 크기가 같은 까닭은 이렇게 서로를 준동형으로 보기 때문입니다. 류마다 준동형이 하나씩이라는 것은 쉽고, 모든 준동형이 이렇게 나온다는 데 힐베르트의 정리 90이 쓰입니다.

## 증명

:::idea
(1)의 전사는 $\mu_n(k)$에 값을 갖는 준동형을 $L^{\times}$에 값을 갖는 1-코사이클로 보고 힐베르트의 정리 90을 쓴다. (2)와 (3)은 $|\operatorname{Hom}(A, \mu_n(k))| = |A|$라는 셈으로 부등식을 등식으로 만든다.
:::

:::hint
(2)에서는 $|G| \le |\operatorname{Hom}(\Delta, \mu_n(k))|$와 $|\Delta| \le |\operatorname{Hom}(G, \mu_n(k))|$를 각각 보인다.
:::

:::hint
(3)에서는 $n$제곱근을 모두 붙인 부분체 $K$를 고정하는 $\sigma$를 잡는다. 모든 준동형 $G \to \mu_n(k)$가 $\sigma$에서 $1$이 된다.
:::

:::proof
먼저 셈 하나를 보인다.

(가) *$A$가 유한 아벨군이고 모든 $x \in A$에서 $x^n = e$이면 $|\operatorname{Hom}(A, \mu_n(k))| = |A|$이다.*

$\mu_n(k)$와 복소수의 군 $\mu_n = \{z \in \mathbb{C} : z^n = 1\}$은 둘 다 위수가 $n$인 순환군이므로([[roots-of-unity|1 의 n제곱근]]의 (2)) 동형이고, $|\operatorname{Hom}(A, \mu_n(k))| = |\operatorname{Hom}(A, \mu_n)|$이다. $A$의 1차원 지표는 준동형 $A \to \mathbb{C}^{\times}$이고, $x^n = e$이므로 그 값은 모두 $\mu_n$에 속한다. 따라서 $\operatorname{Hom}(A, \mu_n)$의 원소는 $A$의 1차원 지표와 같은 것이고, [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (2)에 의해 $|A|$개이다.

**(1)** 순환 쿠머 확대의 (1)에 의해 $\mu_n(L) = \mu_n(k) \subseteq k$이다. $k = L^G$이므로 $G$는 $\mu_n(k)$의 원소를 모두 고정한다.

$\alpha \in L^{\times}$, $\alpha^n \in k^{\times}$이라 하고 $\chi_{\alpha}(\sigma) = \sigma(\alpha)\alpha^{-1}$이라 하자. $\chi_{\alpha}(\sigma)^n = \sigma(\alpha^n)\alpha^{-n} = 1$이므로 값은 $\mu_n(k)$에 속하고, $\sigma(\tau(\alpha)) = \sigma(\chi_{\alpha}(\tau)\alpha) = \chi_{\alpha}(\tau)\chi_{\alpha}(\sigma)\alpha$이므로 $\chi_{\alpha}$는 준동형이다. 정의에서 $\chi_{\alpha\beta} = \chi_{\alpha}\chi_{\beta}$이다. $\chi_{\alpha}$가 상수 $1$인 것은 정확히 $\alpha \in L^G = k$일 때이고, 이것은 $\alpha^n \in (k^{\times})^n$과 같다. 실제로 $\alpha^n = b^n$, $b \in k^{\times}$이면 $\alpha b^{-1} \in \mu_n(L) \subseteq k$이다. 따라서 $\alpha^n$과 $\beta^n$의 류가 같으면 $\chi_{\alpha\beta^{-1}}$이 상수 $1$이고 $\chi_{\alpha} = \chi_{\beta}$이다. 곧 $\kappa$는 잘 정해진 단사 준동형이다.

$\chi \in \operatorname{Hom}(G, \mu_n(k))$라 하자. $\sigma(\chi(\tau)) = \chi(\tau)$이므로 $\chi(\sigma\tau) = \chi(\sigma)\,\sigma(\chi(\tau))$이다. [[hilbert-theorem-90|힐베르트의 정리 90]]의 (1)에 의해 모든 $\sigma$에서 $\chi(\sigma) = \sigma(\alpha)\alpha^{-1}$인 $\alpha \in L^{\times}$이 있다. $\sigma(\alpha^n) = \chi(\sigma)^n\alpha^n = \alpha^n$이므로 $\alpha^n \in k^{\times}$이고 $\chi = \kappa(\alpha^n(k^{\times})^n)$이다. 따라서 $\kappa$는 전사이다. $G$가 $\mu_n(k)$에 자명하게 작용하므로 [[low-degree-cocycles|낮은 차수의 코사이클]]의 (4)에 의해 $\operatorname{Hom}(G, \mu_n(k)) \cong H^1(G, \mu_n(k))$이다.

**(2)** $f$는 $L$에서 분해되고 $X^n - a_i$는 $f$를 나누므로 분해체의 (3)의 (i)과 (1)의 (ii)에 의해 $\alpha_i^n = a_i$인 $\alpha_i \in L$이 있다. $X^n - a_i$의 근은 $\zeta^j\alpha_i$($0 \le j \le n - 1$)의 $n$개이고 $\zeta \in k$이므로, $k$와 $\alpha_1, \dots, \alpha_r$을 포함하는 $L$의 부분체는 $L$뿐이다.

*(i)* $a_i' = a_ib_i^n$($b_i \in k^{\times}$)이면 $X^n - a_i'$의 근은 $\zeta^j\alpha_ib_i$의 $n$개이다. 근이 차수만큼 있으므로 분해체의 (4)와 (3)의 (ii)에 의해 $\prod_{i} (X^n - a_i')$은 $L$에서 분해된다. $k$와 그 근을 모두 포함하는 부분체는 $\alpha_ib_i \cdot b_i^{-1} = \alpha_i$를 모두 포함하므로 $L$이다.

*(ii)* $h$가 $f$의 $k$ 위의 모닉 기약 인수라 하자. $h$는 $L$ 안에 근 $c$를 갖고, $c$는 어떤 $X^n - a_i$의 근이다. $h$는 $c$의 $k$ 위의 최소다항식이므로 $X^n - a_i$를 나눈다. $X^n - a_i$는 근이 $n$개이므로 [[separable-polynomial|근이 서로 다른 다항식]]의 (1)과 (4)에 의해 $h$는 $L$에서 근이 서로 다르다. 체의 자기동형의 독립성과 고정체 위의 차수의 (5)에 의해 $(L, G, k)$는 설정이다.

$\sigma, \tau \in G$이면 $\sigma(\alpha_i) = \chi_{\alpha_i}(\sigma)\alpha_i$이고 $\chi_{\alpha_i}(\sigma) \in k$이므로
$$
\begin{aligned}
(\sigma\tau)(\alpha_i) &= \chi_{\alpha_i}(\sigma)\chi_{\alpha_i}(\tau)\alpha_i \\
&= (\tau\sigma)(\alpha_i), \\
\sigma^n(\alpha_i) &= \chi_{\alpha_i}(\sigma)^n\alpha_i = \alpha_i
\end{aligned}
$$
이다. [[automorphism-group-of-extension|확대의 자기동형군]]의 (4)의 (ii)에 의해 $k$와 모든 $\alpha_i$에서 값이 같은 두 자기동형은 같으므로 $\sigma\tau = \tau\sigma$이고 $\sigma^n = i_L$이다.

*(iii)* $a_i = \alpha_i^n$이므로 $\Delta \subseteq D(L)$이다. $\lambda(\sigma)(\delta) = \kappa(\delta)(\sigma)$로 정하면 $\kappa$가 준동형이므로 $\lambda(\sigma) \in \operatorname{Hom}(\Delta, \mu_n(k))$이고, $\kappa(\delta)$가 준동형이므로 $\lambda$는 $G$에서의 준동형이다. $\lambda(\sigma)$가 상수 $1$이면 모든 $i$에서 $\sigma(\alpha_i) = \alpha_i$이므로 $\sigma = i_L$이다. 곧 $\lambda$는 단사이다. $\Delta$의 원소의 $n$제곱은 항등원이고 (ii)에 의해 $G$도 (가)의 가정을 만족하므로, (가)와 (1)에 의해
$$
\begin{aligned}
|G| &\le |\operatorname{Hom}(\Delta, \mu_n(k))| = |\Delta| \\
&\le |D(L)| \\
&= |\operatorname{Hom}(G, \mu_n(k))| = |G|
\end{aligned}
$$
이다. 모두 등호이므로 $\Delta = D(L)$이고 $\lambda$는 전단사이다. $[L : k] = |G|$는 체의 자기동형의 독립성과 고정체 위의 차수의 (2)의 (i)이다.

**(3)** (1)과 (가)에 의해 $|D(L)| = |\operatorname{Hom}(G, \mu_n(k))| = |G|$이므로 $D(L)$은 유한군이다. $r = |D(L)|$이고 $\alpha_1, \dots, \alpha_r \in L^{\times}$이 $\alpha_i^n \in k^{\times}$을 만족하며 $a_i = \alpha_i^n$의 류가 $D(L)$의 원소 전체라 하자. $K = k(\alpha_1, \dots, \alpha_r)$라 하고, $\sigma \in G$가 $K$의 원소를 모두 고정한다고 하자. $\sigma = i_L$을 보이자.

$\chi \in \operatorname{Hom}(G, \mu_n(k))$이면 (1)에 의해 $\chi = \kappa(a_i(k^{\times})^n)$인 $i$가 있고 $\chi(\sigma) = \sigma(\alpha_i)\alpha_i^{-1} = 1$이다. $G$가 아벨군이므로 $H = \langle \sigma \rangle$는 정규부분군이고, 모든 $\chi$는 $H$에서 값이 $1$이므로 $\chi(\tau) = \bar{\chi}(\tau H)$인 $\bar{\chi} \in \operatorname{Hom}(G/H, \mu_n(k))$를 정한다. 서로 다른 $\chi$는 서로 다른 $\bar{\chi}$를 정하고 $G/H$도 (가)의 가정을 만족하므로
$$
\begin{aligned}
|G| &= |\operatorname{Hom}(G, \mu_n(k))| \\
&\le |\operatorname{Hom}(G/H, \mu_n(k))| = \frac{|G|}{|H|}
\end{aligned}
$$
이다. 따라서 $|H| = 1$이고 $\sigma = i_L$이다.

체의 자기동형의 독립성과 고정체 위의 차수의 (2)의 (ii)에 의해 $[L : K] = 1$, 곧 $L = K$이다. $X^n - a_i$의 근 $\zeta^j\alpha_i$ $n$개가 모두 $L$에 있으므로 $\prod_{i} (X^n - a_i)$는 $L$에서 분해되고, $k$와 그 근을 모두 포함하는 부분체는 $K = L$이다. 따라서 $L$은 $D(L)$의 분해체이다.

$L$이 $\Delta$의 분해체이면, 체의 자기동형의 독립성과 고정체 위의 차수의 (2)의 (i)에 의해 $\operatorname{Aut}(L/k) = G$이므로 (2)의 (iii)에 의해 $\Delta = D(L)$이다.
:::

## 예시와 반례

:::example[자명한 부분군]
$\Delta$가 항등원만으로 이루어지면 $r = 1$이고 $a_1 = 1$로 잡을 수 있습니다. $X^n - 1$의 근은 모두 $k$에 있으므로 $L = k$이고 $G = \{i_L\}$입니다. $n = 1$이면 $k^{\times}/(k^{\times})^1$의 원소가 하나이므로 이 경우뿐입니다.
:::

:::example[제곱근 두 개]
$k = \mathbb{Q}$, $n = 2$, $\zeta = -1$이고 $L = \mathbb{Q}(\sqrt{2}, \sqrt{5})$라 합시다. [[galois-group-examples|갈루아 군의 예]]에 의해 $G = \operatorname{Aut}(L/\mathbb{Q})$는 원소가 넷인 아벨군이고 모든 원소의 제곱이 항등함수입니다. $D(L)$은 $1$, $2$, $5$, $10$의 류로 이루어집니다. $\sigma(\sqrt{2}) = -\sqrt{2}$, $\sigma(\sqrt{5}) = \sqrt{5}$인 $\sigma$에 대응하는 준동형은 네 류에서 차례로 $1$, $-1$, $1$, $-1$입니다. 유리수 $a \ne 0$이 $L$ 안에서 제곱인 것은 $a$가 $1$, $2$, $5$, $10$ 가운데 하나에 유리수의 제곱을 곱한 것일 때뿐이라는 것도 알 수 있습니다.
:::

:::counterexample[군의 지수가 $n$을 나누지 않을 때]
(3)에서 $\sigma^n = i_L$이라는 가정을 뺄 수 없습니다. $k = \{x + yi : x, y \in \mathbb{Q}\}$에 $\alpha^4 = 2$인 양수 $\alpha$를 붙인 체 $L$을 봅시다. 순환 쿠머 확대의 예에서 본 대로 $4 = 2^2$은 $k$ 안의 네제곱이 아닙니다. 따라서 $2$의 류는 $k^{\times}/(k^{\times})^4$에서 위수가 $4$이고 $G = \operatorname{Aut}(L/k)$는 위수가 $4$인 순환군입니다. $n = 2$, $\zeta = -1$로 두면 준동형 $G \to \{1, -1\}$은 둘뿐이고 $|D(L)| = 2$입니다. $D(L)$은 $1$과 $2$의 류로 이루어지고 그 분해체는 $k(\alpha^2)$이며, 이것은 $k$ 위의 차수가 $2$이므로 $L$이 아닙니다.
:::

:::counterexample[$1$의 거듭제곱근이 없을 때]
$k = \mathbb{Q}$, $n = 3$이면 $\mathbb{Q}^{\times}$에 위수가 $3$인 원소가 없습니다. $a = 2$의 류가 생성하는 부분군은 원소가 $3$개이지만, $X^3 - 2$의 분해체는 실수인 근과 실수가 아닌 근을 함께 가지므로 $\mathbb{Q}$ 위의 차수가 $3$보다 큽니다. (2)의 $[L : k] = |\Delta|$가 성립하지 않습니다.
:::

## 확인 질문

:::check[$\Delta$가 한 원소 $a(k^{\times})^n$으로 생성되면 (2)는 무엇을 말하는가?]
$|\Delta|$는 그 원소의 위수 $m$이고, $\Delta$의 분해체는 $X^n - a$의 분해체와 같습니다. $a^j$의 $n$제곱근은 $a$의 $n$제곱근의 $j$제곱에 $\mu_n(k)$의 원소를 곱한 것이기 때문입니다. $[L : k] = m$은 순환 쿠머 확대의 (3)과 같습니다.
:::

:::check[같은 체 $L$ 안에서 $\Delta_1 \subseteq \Delta_2$이면 두 분해체는 어떤 관계인가?]
$L$이 $\Delta_2$의 분해체이면 $\Delta_1$의 원소들의 $n$제곱근을 $k$에 붙인 $L$의 부분체가 $\Delta_1$의 분해체이고, 그 차수는 $|\Delta_1|$입니다.
:::
