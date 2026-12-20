---
title: 원분체의 자기동형과 대수적 정수
title_en: Automorphisms of a Cyclotomic Field and Algebraic Integers
aliases: [대수적 정수의 갈루아 켤레, 갈루아 켤레의 곱은 정수, 원분체에서의 노름이 정수, Galois conjugates of algebraic integers, the product of the Galois conjugates of an algebraic integer is an integer]
kind: theorem
field: number-theory
msc: ["11R18", "11R04"]
level: undergrad
summary: m번째 원분체 E 의 ι(ℚ) 위의 자기동형은 대수적 정수를 대수적 정수로 보낸다. E 의 원소 α 의 모든 자기동형에 의한 상의 곱은 모든 자기동형으로 고정되므로 ι(ℚ) 에 속하고, α 가 대수적 정수이면 정수를 옮긴 수이다. 이 곱이 0 인 것은 정확히 α = 0 일 때이다.
requires: [function, function-composition, inverse-function, injective-surjective-bijective, complex-conjugate, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, euler-phi-function, group, ring, ring-homomorphism, subring, field, integral-domain, subfield, extension-field, rational-and-irrational-numbers, rational-numbers-field, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, splitting-field, separable-polynomial, automorphism-group-of-extension, fixed-field, fundamental-theorem-of-galois-theory, complex-field, roots-of-unity, splitting-fields-in-complex-numbers, cyclotomic-field, automorphisms-of-cyclotomic-field-into-units, galois-group-of-cyclotomic-field, algebraic-integer, algebraic-integers-form-a-ring, rational-algebraic-integers]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "16장 Burnside’s pq Theorem, Lemma 16.2 의 증명, p.74"
    checked: original
    note: "출처는 원시 d제곱근 ζ 를 붙인 K = Q(ζ) 의 갈루아 군을 두고, α 가 대수적 정수이므로 σ(α) 도 대수적 정수이고 그 곱 N(α) = ∏_{σ∈Gal(K/Q)} σ(α) 가 대수적 정수이며, N(α) 가 모든 σ 로 고정되므로 유리수이고 따라서 정수라고 적는다. (2)와 (3)이 이 세 단계이다. 출처는 이 사실들의 근거로 'Section 14.5 [DF]' 를 가리키고 증명을 적지 않는다. 이 항목은 노름에 기호를 두지 않고 곱을 그대로 쓰며, 군은 Aut(E/ι(ℚ)) 로 쓴다. 고정되는 원소가 ι(ℚ) 의 원소라는 것은 갈루아 이론의 기본정리의 (1)로, 정수라는 것은 유리수인 대수적 정수 항목의 (1)로 인용한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.3 Algebraic numbers and algebraic integers, Proposition 4.13 의 증명 뒤의 문단, p.50–51"
    checked: original
    note: "출처는 p.51 첫머리에 'any algebraic conjugate of an algebraic integer is obviously also an algebraic integer' 라고 적는다. 출처의 켤레는 최소다항식의 근이고, 이 항목의 (2)는 그 가운데 자기동형의 상 σ(α) 를 같은 까닭(같은 모닉 정수 계수 다항식의 근)으로 다룬다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.5 Burnside’s Theorem, Lemma 4.22 의 증명, p.53"
    checked: original
    note: "출처는 'the product of all algebraic conjugates of a is an integer' 라고만 적고 증명을 적지 않으며, 곱이 0 이라는 데서 a = 0 으로 가는 단계는 'Therefore, a = 0.' 이라고만 적는다. (3)의 (ii)와 (4)가 이 두 단계이다. 출처의 곱은 a 의 서로 다른 켤레 전체에 대한 것이고, 이 항목의 곱은 자기동형 전체에 대한 것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.3 Algebraic numbers and algebraic integers, Problem 4.15 (b) 뒤의 Remark, p.51"
    checked: original
    note: "Remark 는 β 가 K = Q(ζ), ζ = e^{2πi/N} 의 원소이고 ζ ↦ ζ^j 로 주어지는 자기동형으로 바뀌지 않으므로 'Deduce that β is an integer' 라고 적는다. 모든 자기동형으로 고정되는 대수적 정수가 정수라는 (3)의 길과 같다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$m$번째 원분체는 [[cyclotomic-field|원분체]]의 것이고, $\mu_m$, $\omega_m$은 [[roots-of-unity|1 의 n제곱근]], $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 것이며, $\varphi$는 [[euler-phi-function|오일러 피 함수]]이다. $\operatorname{Aut}(E/F)$와 그 곱(합성), 항등원 $i_E$는 [[automorphism-group-of-extension|확대의 자기동형군]], 고정체 $E^H$는 [[fixed-field|고정체]], 차수 $[E : F]$는 [[extension-field|확대체]]의 것이다. 대수적 정수와 함수 $\iota$, 계수를 옮긴 다항식 $f^{\iota}$는 [[algebraic-integer|대수적 정수]]의 것이다. 곱 $\prod_{\sigma \in G}$는 체 $E$를 가환환으로 보고 쓴 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]이다.

아래에서 $m$은 자연수이고, $E = \iota(\mathbb{Q})(\omega_m)$은 $m$번째 원분체이며, $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$이다.

1. (유한군과 고정체)
   - (i) $G$는 유한군이고 $|G| = [E : \iota(\mathbb{Q})] = \varphi(m)$이다.
   - (ii) $E^G = \iota(\mathbb{Q})$이다. 곧 $z \in E$가 모든 $\sigma \in G$에서 $\sigma(z) = z$를 만족하는 것은 정확히 $z \in \iota(\mathbb{Q})$일 때이다.
   - (iii) $\mu_m \subseteq E$이고, 모든 $\sigma \in G$에서 $\sigma(\mu_m) = \mu_m$이다.
2. (상도 대수적 정수) $\sigma \in G$이고 $\alpha \in E$라 하자. $f \in \mathbb{Z}[X]$가 모닉이고 $f^{\iota}(\alpha) = 0$이면 $f^{\iota}(\sigma(\alpha)) = 0$이다. 따라서 $\alpha$가 대수적 정수이면 $\sigma(\alpha)$도 대수적 정수이다.
3. (모든 상의 곱) $\alpha \in E$에 대하여
   $$
   P = \prod_{\sigma \in G} \sigma(\alpha)
   $$
   로 두자. 이 곱은 $\mathbb{C}$에서 계산한 같은 함수의 곱과 같다.
   - (i) 모든 $\tau \in G$에서 $\tau(P) = P$이다. 따라서 $P \in \iota(\mathbb{Q})$이다.
   - (ii) $\alpha$가 대수적 정수이면 $P$는 대수적 정수이고, $P = \iota(c)$인 정수 $c$가 있다.
4. (영) (3)의 $P$에 대하여 $P = \bigl(\prod_{\sigma \in G - \{i_E\}} \sigma(\alpha)\bigr)\,\alpha$이다. 또 $P = 0$인 것은 정확히 $\alpha = 0$일 때이다.
:::

:::english
Let $m$ be a positive integer, $E = \iota(\mathbb{Q})(\omega_m)$ the $m$th cyclotomic field and $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$.

1. (Finite group and fixed field) $G$ is a finite group with $|G| = [E : \iota(\mathbb{Q})] = \varphi(m)$; the elements of $E$ fixed by every $\sigma \in G$ are exactly those of $\iota(\mathbb{Q})$; and $\mu_m \subseteq E$ with $\sigma(\mu_m) = \mu_m$ for every $\sigma \in G$.
2. (Images are algebraic integers) If $\alpha \in E$ is a root of $f^{\iota}$ for a monic $f \in \mathbb{Z}[X]$, then so is $\sigma(\alpha)$ for every $\sigma \in G$. Hence $\sigma$ maps algebraic integers in $E$ to algebraic integers.
3. (Product of all images) For $\alpha \in E$ let $P = \prod_{\sigma \in G} \sigma(\alpha)$. Then $\tau(P) = P$ for every $\tau \in G$, so $P \in \iota(\mathbb{Q})$; if $\alpha$ is an algebraic integer, then $P = \iota(c)$ for some integer $c$.
4. (Zero) $P = \bigl(\prod_{\sigma \ne \mathrm{id}} \sigma(\alpha)\bigr)\alpha$, and $P = 0$ if and only if $\alpha = 0$.
:::

## 직관

$E$의 자기동형 $\sigma$는 $\iota(\mathbb{Q})$의 원소를 그대로 두고 덧셈과 곱셈을 지킵니다. 그래서 정수 계수 다항식 $f$에 대하여 $f^{\iota}(\alpha) = 0$이면, 이 등식 전체에 $\sigma$를 씌워도 계수는 바뀌지 않고 $\alpha$만 $\sigma(\alpha)$로 바뀝니다. $\sigma(\alpha)$가 같은 다항식의 근이 되는 것입니다. 이것이 (2)입니다.

모든 $\sigma$에 대한 $\sigma(\alpha)$의 곱 $P$에 $\tau$를 씌우면 곱의 각 인수 $\sigma(\alpha)$가 $(\tau\sigma)(\alpha)$로 바뀝니다. 그런데 $\sigma$가 $G$ 전체를 돌면 $\tau\sigma$도 $G$ 전체를 한 번씩 돕니다. 곱하는 순서만 바뀌므로 곱은 그대로입니다. 모든 자기동형으로 고정되는 원소는 [[fundamental-theorem-of-galois-theory|갈루아 이론의 기본정리]]에 의해 유리수를 옮긴 수이고, 대수적 정수인 유리수는 정수입니다. 이것이 (3)입니다.

이 곱은 정수론에서 노름이라고 부르는 수이지만, 이 항목은 그것에 새 기호를 두지 않습니다. 이 사이트에서 $N$은 이미 다른 노름에 쓰입니다.

## 증명

:::idea
(1)은 원분체가 갈루아 이론의 기본정리의 설정을 만족한다는 이미 증명한 사실을 옮긴 것입니다. (2)는 대입과 계수 사상의 맞물림이고, (3)은 곱을 자기동형으로 옮긴 뒤 인수의 순서를 바꾸는 것입니다. (4)는 체가 정역이라는 것입니다.
:::

:::hint
(3)의 (i)에서 $\tau$를 고정하고 각 $\sigma \in G$에 $\tau\sigma$를 대응시키는 함수 $G \to G$가 전단사임을 쓰십시오. 역함수는 $\sigma$에 $\tau^{-1}\sigma$를 대응시킵니다.
:::

:::proof
**(1).** (i) [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 (1)을 $n = m$에 쓰면 $G$는 위수 $\varphi(m) = [E : \iota(\mathbb{Q})]$인 군이다. 곧 $G$는 유한군이다.

(ii) 같은 항목의 (4)에 의해 $E$, $F = \iota(\mathbb{Q})$, $f = X^m - 1$은 [[fundamental-theorem-of-galois-theory|갈루아 이론의 기본정리]]의 설정을 만족한다. $\iota(\mathbb{Q})$는 $E$의 부분체이고 $\iota(\mathbb{Q}) \subseteq \iota(\mathbb{Q})$이므로 기본정리의 중간체 전체의 집합 $\mathcal{K}$의 원소이다. 기본정리의 (1)을 $K = \iota(\mathbb{Q})$에 쓰면 $E^{\operatorname{Aut}(E/\iota(\mathbb{Q}))} = \iota(\mathbb{Q})$, 곧 $E^G = \iota(\mathbb{Q})$이다. [[fixed-field|고정체]]의 정의에 의해 이것이 진술의 둘째 문장이다.

(iii) [[automorphisms-of-cyclotomic-field-into-units|1 의 n제곱근을 붙인 체의 자기동형과 단원군]]의 (1)의 (i)을 $F = \iota(\mathbb{Q})$, $n = m$에 쓴 것이다. 그 항목의 설정의 $E = F(\omega_m)$은 여기의 $E$이다.

**(2).** $d = \deg f$로 두고 $0 \le k \le d$에서 $c_k = \operatorname{coef}_k(f)$라 하자. [[algebraic-integer|대수적 정수]]의 '정수를 복소수로 옮기기' 문단에 의해 $f^{\iota}$의 계수는 $\iota(c_k)$이다. [[rational-numbers-field|유리수체]]의 (1)에 의해 $c_k \in \mathbb{Z} \subseteq \mathbb{Q}$이므로 $\iota(c_k) \in \iota(\mathbb{Q})$이고, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)에 의해 $\iota(\mathbb{Q}) \subseteq E$이다. 그래서 $f^{\iota}$는 [[subfield|부분체]]의 (3)의 (iv)에 의해 $E[X]$의 원소로 볼 수 있고, [[evaluation-homomorphism|대입 준동형]]의 (8)에 의해 $E$의 원소에 대입한 값은 $E[X]$에서 계산하나 $\mathbb{C}[X]$에서 계산하나 같다.

$\sigma$는 환 동형사상이고 [[automorphism-group-of-extension|확대의 자기동형군]]의 (2)에 의해 $\sigma(1) = 1$이다. 대입 준동형의 (5)를 $\varphi = \sigma : E \to E$와 $r = \alpha$에 쓰면
$$
\sigma\bigl(f^{\iota}(\alpha)\bigr) = (f^{\iota})^{\sigma}\bigl(\sigma(\alpha)\bigr)
$$
이다. 대입 준동형의 (3)에 의해 $(f^{\iota})^{\sigma}$의 계수는 $\sigma(\iota(c_k))$이고, $\sigma \in \operatorname{Aut}(E/\iota(\mathbb{Q}))$는 $\iota(\mathbb{Q})$의 원소를 고정하므로 이것은 $\iota(c_k)$이다. 계수가 모두 같으므로 $(f^{\iota})^{\sigma} = f^{\iota}$이다. 따라서
$$
\begin{aligned}
f^{\iota}(\sigma(\alpha)) &= \sigma(f^{\iota}(\alpha)) \\
&= \sigma(0) = 0
\end{aligned}
$$
이다. $f$는 모닉이므로 대수적 정수의 정의에 의해 $\alpha$가 대수적 정수이면 $\sigma(\alpha)$도 대수적 정수이다. 여기서 $\alpha$가 대수적 정수라는 것은 $f^{\iota}(\alpha) = 0$인 모닉 $f \in \mathbb{Z}[X]$가 있다는 것이고, $\alpha \in E$이므로 위의 계산을 그 $f$에 쓴다.

**(3).** (1)의 (i)에 의해 $G$는 유한집합이므로 $P$가 정해진다. [[subfield|부분체]]의 정의에 의해 $E$는 $1 \in E$인 $\mathbb{C}$의 부분환이므로, [[product-over-a-finite-set-in-a-commutative-ring|유한집합 위의 곱]]의 (5)의 (ii)를 $R = \mathbb{C}$, $R_0 = E$에 쓰면 $P$는 $\mathbb{C}$에서 같은 함수로 만든 곱과 같다.

(i) $\tau \in G$라 하자. $\tau : E \to E$는 $\tau(1) = 1$인 환 준동형이므로 유한집합 위의 곱의 (5)의 (i)에 의해
$$
\tau(P) = \prod_{\sigma \in G} \tau(\sigma(\alpha))
$$
이다. [[automorphism-group-of-extension|확대의 자기동형군]]의 (1)의 (i)에 의해 $G$의 곱은 합성이므로 $\tau(\sigma(\alpha)) = (\tau\sigma)(\alpha)$이다. 각 $\sigma \in G$에 $\tau\sigma$를 대응시키는 함수 $\psi : G \to G$와 각 $\sigma \in G$에 $\tau^{-1}\sigma$를 대응시키는 함수 $\psi' : G \to G$는 군의 결합법칙과 $\tau\tau^{-1} = \tau^{-1}\tau = i_E$에 의해 서로의 역함수이므로, $\psi$는 전단사이다. 각 $\rho \in G$에 $\rho(\alpha)$를 대응시키는 함수를 $g : G \to E$로 두면 $\tau(\sigma(\alpha)) = g(\psi(\sigma))$이므로, 유한집합 위의 곱의 (3)을 $B = A = G$, $\varphi = \psi$에 써서
$$
\begin{aligned}
\tau(P) &= \prod_{\sigma \in G} g(\psi(\sigma)) \\
&= \prod_{\rho \in G} g(\rho) = P
\end{aligned}
$$
이다. 따라서 $P \in E^G$이고, (1)의 (ii)에 의해 $P \in \iota(\mathbb{Q})$이다.

(ii) (2)에 의해 모든 $\sigma \in G$에서 $\sigma(\alpha)$는 대수적 정수이다. [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (2)에 의해 대수적 정수 전체의 집합은 $1$을 포함하는 $\mathbb{C}$의 부분환이므로, 유한집합 위의 곱의 (5)의 (ii)를 $R = \mathbb{C}$와 이 부분환에 쓰면 $\mathbb{C}$에서의 곱, 곧 $P$는 대수적 정수이다. (i)에 의해 $P = \iota(q)$인 유리수 $q$가 있고, [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)에 의해 $q$는 정수이다. $c = q$로 두면 된다.

**(4).** $i_E \in G$이므로 유한집합 위의 곱의 (6)의 (iii)을 $t = i_E$에 쓰면 첫 등식을 얻는다($i_E(\alpha) = \alpha$). [[field|체]]의 (3)에 의해 $E$는 [[integral-domain|정역]]이므로, 유한집합 위의 곱의 (8)에 의해 $P = 0$인 것은 정확히 $\sigma(\alpha) = 0$인 $\sigma \in G$가 있을 때이다. 그런 $\sigma$가 있으면 $\sigma(\alpha) = 0 = \sigma(0)$이고 $\sigma$는 단사이므로 $\alpha = 0$이다. 거꾸로 $\alpha = 0$이면 $\sigma = i_E$가 그런 원소이다.
:::

## 예시와 반례

:::example[넷째 원분체와 1 + 2i]
$m = 4$이면 $|G| = \varphi(4) = 2$이고, (1)의 (iii)에 의해 $\mu_4 = \{1, i, -1, -i\}$의 원소는 모두 $E$에 속합니다. [[cyclotomic-field|원분체]]의 (3)의 (i)과 (iii)에 의해 $E$로 제한한 켤레는 항등함수가 아닌 $G$의 원소이므로 $G = \{i_E, \kappa\}$이고, $\kappa$는 $E$로 제한한 켤레입니다.

$\alpha = 1 + 2i$는 대수적 정수입니다. $1$과 $i \in \mu_4$가 대수적 정수이고([[algebraic-integer|대수적 정수]]의 (5)), $1 + \iota(2)\,i$는 그 정수배와 합이기 때문입니다([[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (3)과 (1)). $1 + 2i$는 $E$의 원소이고, $\kappa(1 + 2i) = 1 - 2i$입니다. (3)의 곱은
$$
\begin{aligned}
P &= (1 + 2i)(1 - 2i) \\
&= 1 + 4 = 5
\end{aligned}
$$
로 $\iota(5)$입니다. (3)의 (ii)대로 정수를 옮긴 수이고, $\alpha \ne 0$이므로 (4)대로 $0$이 아닙니다.
:::

:::example[대수적 정수가 아닌 원소의 곱]
같은 $E$에서 $\alpha = \tfrac{1}{2}(1 + i)$이면 $P = \tfrac{1}{2}(1 + i) \cdot \tfrac{1}{2}(1 - i) = \tfrac{1}{4} \cdot 2 = \tfrac{1}{2}$입니다. (3)의 (i)대로 유리수 $\tfrac{1}{2}$를 옮긴 수이지만, 정수를 옮긴 수는 아닙니다($\iota$는 단사이고 $\tfrac{1}{2}$는 정수가 아닙니다). 그래서 (3)의 (ii)에 의해 이 $\alpha$는 대수적 정수가 아닙니다. (3)의 (i)은 $E$의 모든 원소에서 성립하지만, (ii)의 결론은 "$\alpha$가 대수적 정수"라는 가정이 있어야 나옵니다.
:::

## 확인 질문

:::check[m = 1 이면 G 와 P 는 무엇인가?]
$\mu_1 = \{1\}$이고 $\omega_1 = 1$이므로 $E = \iota(\mathbb{Q})$입니다. (1)의 (i)에 의해 $|G| = \varphi(1) = 1$이므로 $G = \{i_E\}$이고, $P = \alpha$입니다. 이때 (3)의 (ii)는 [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1) 그 자체입니다.
:::

:::check[α ≠ 0 이면 σ(α) = 0 일 수 있는가?]
없습니다. $\sigma$는 단사이고 $\sigma(0) = 0$이므로 $\sigma(\alpha) = 0$이면 $\alpha = 0$입니다. (4)의 증명이 바로 이것을 씁니다.
:::
