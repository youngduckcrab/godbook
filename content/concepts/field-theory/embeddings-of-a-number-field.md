---
title: 수체의 매장
title_en: Embeddings of a Number Field
aliases: [embedding of a number field, 매장, "Emb(K)", 수체의 켤레 매장, 매장의 개수]
kind: theorem
field: field-theory
msc: ["11R04", "12F05"]
level: undergrad
summary: "수체 K 에서 복소수체로 가고 1 을 1 로 보내는 환 준동형을 K 의 매장이라 한다. 차수가 n 인 수체의 매장은 정확히 n 개이고, 원시원을 그 최소다항식의 근 하나하나로 보내는 것으로 정해진다. 부분체의 매장은 저마다 정확히 [K : M] 개로 연장되고, 원소의 최소다항식의 근은 매장의 값으로 같은 횟수씩 나온다."
requires: [number-field, splitting-fields-in-complex-numbers, ring-homomorphism, subfield, extension-field, automorphism-group-of-extension, algebraic-element-and-minimal-polynomial, complex-conjugate, adding-or-removing-an-element, function-composition, quadratic-field, conjugation-on-quadratic-field, isomorphism-extension-to-simple-extension, primitive-element, simple-algebraic-extension, quadratic-fields-are-distinct]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "5장 Trace, Norm, and Discriminant, 매장의 정의와 Proposition 14 pp.21–22; 6장 Algebraic Integers and Number Rings, Proposition 26 의 증명의 Claim 1–3 pp.34–36; 13장 Ramification and Degree, 갈루아 군에 관한 문단·Proposition 83·Example p.77; 16장 Computing the Ideal-Class Group in Quadratic Fields, c 가 짝수라는 논증 p.90"
    checked: original
    note: "출처는 F 의 유한 확대 K 에 대하여, F 의 원소를 고정하는 단사인 환 준동형 K → ℂ 를 F 위의 매장이라 한다. 이 항목은 F = ι(ℚ) 인 경우이고, 1 을 1 로 보낸다는 것만 정의에 두고 나머지를 (1)에서 증명한다. Proposition 14 는 매장이 정확히 n 개이고 원시원을 그 최소다항식의 근으로 보내는 함수들이라는 것이다. (2)와 같은 내용이다. 출처는 원소를 원시원의 다항식으로 써서 직접 확인하고, 이 항목은 단순 확대로의 동형 연장의 정리를 쓴다. Claim 1 은 매장의 값의 목록이 최소다항식의 근을 n/m 번씩 되풀이한 것이라는 내용으로 (5)의 (i)에 해당한다. 출처는 대칭다항식으로 증명하고, 이 항목은 부분체의 매장의 연장 개수로 증명한다. p.77 의 예는 3 의 세제곱근을 붙인 체가 실수로만 이루어져 있어 켤레 하나가 그 체에 들지 않는다는 것이다. '세제곱근을 붙인 체의 세 매장'의 끝부분과 같은 발상이다. p.77 의 문단은 σ(F) 가 F 에 포함되면 유한차원이므로 σ(F) = F 라고 적는다. (6)의 (iii)의 앞부분과 같은 논법이다. p.90 은 실수가 아닌 켤레가 켤레복소수끼리 짝을 이룬다는 것으로, (7)과 이어진다."
  - ref: chen-napkin
    loc: "Things Galois 장, Embeddings into algebraic closures for number fields 절, Theorem [The n embeddings of a number field] alg-NT/galois.tex:162–167, remark :168–173, Theorem [Embeddings are evenly distributed over conjugates] :218–227; Minkowski bound and class groups 장, The signature of a number field 절, 예 alg-NT/classgrp.tex:299–316, 매장을 켤레끼리 짝짓는 문단 :281–288"
    checked: original
    note: "첫 정리는 차수가 n 인 수체에서 ℂ 로 가고 ℚ 를 고정하는 체의 준동형이 정확히 n 개라는 것이다. 출처는 원소를 하나씩 붙이며 연장의 개수를 곱해 센다. 이 항목의 (4)는 그 한 단계를 부분체 M 에 대하여 진술한 것이다. 뒤의 정리는 매장의 값이 켤레마다 n/m 번씩 나온다는 것으로 (5)의 (i)과 같다. classgrp.tex 의 예는 2 의 세제곱근을 붙인 체의 세 매장을 세제곱근의 상으로 적는다. '세제곱근을 붙인 체의 세 매장'과 같은 발상이다. 281–288행은 매장에 켤레를 취하면 다시 매장이 된다는 것으로 실매장이 아닌 매장을 둘씩 짝짓는다. (7)과 같은 내용이다."
  - ref: stein-algebraic-number-theory
    loc: "2.3.2절 Number fields, rings of integers, and orders, Definition 2.3.12 뒤 문단 p.30; 2.4절 Norms and Traces, Example 2.4.1 p.33, Proposition 2.4.3 의 증명과 Corollary 2.4.4 의 증명 p.34"
    checked: original
    note: "Definition 2.3.12 뒤 문단은 원시원의 최소다항식 f 의 근으로 매장 deg(f) 개를 얻는다고 적는다. Corollary 2.4.4 의 증명은 L 의 매장마다 M 으로의 연장이 정확히 [M : L] 개라는 것을 쓴다. (4)와 같은 내용이다. Example 2.4.1 은 2 의 세제곱근의 켤레 셋을 적는다. '세제곱근을 붙인 체의 세 매장'과 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 원소의 차수와 최소다항식과 원시원은 [[number-field|수체]]의 것이고, $\iota(\mathbb{Q})$, $\iota_{\mathbb{Q}}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 것이다. 환 준동형, 환 동형사상, 영 준동형은 [[ring-homomorphism|환 준동형]], 부분체는 [[subfield|부분체]], 차수 $[E : F]$는 [[extension-field|확대체]], 자기동형과 $\operatorname{Aut}(K)$는 [[automorphism-group-of-extension|확대의 자기동형군]]의 것이다. 대입한 값 $g(\alpha)$와 근은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이고, 켤레복소수 $\overline{z}$는 [[complex-conjugate|켤레복소수]]의 것이다. 함수의 제한 $\sigma|_M$은 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]], 합성은 [[function-composition|함수의 합성]]의 것이다.

**정의.** $K$가 수체라 하자. $\sigma(1) = 1$인 환 준동형 $\sigma : K \to \mathbb{C}$를 수체 $K$의 **매장**(embedding)이라 하고, $K$의 매장 전체의 집합을 $\operatorname{Emb}(K)$로 쓴다. $\alpha \in K$에 대하여 $\sigma(\alpha)$($\sigma \in \operatorname{Emb}(K)$)를 $\alpha$의 **매장의 값**이라 한다. 모든 $\alpha \in K$에서 값이 $\alpha$인 함수 $K \to \mathbb{C}$를 $i_K$로 쓰면 $i_K \in \operatorname{Emb}(K)$이다.

다음이 성립한다. 아래에서 $K$는 차수가 $n$인 수체이다.

1. (매장의 기본 성질) $\sigma \in \operatorname{Emb}(K)$라 하자.
   - (i) $\sigma$는 단사이고, 모든 $c \in \iota(\mathbb{Q})$에서 $\sigma(c) = c$이다. $0$이 아닌 $\alpha \in K$에서 $\sigma(\alpha) \ne 0$이고 $\sigma(\alpha^{-1}) = \sigma(\alpha)^{-1}$이다. 환 준동형 $K \to \mathbb{C}$ 가운데 매장이 아닌 것은 영 준동형뿐이다.
   - (ii) $g \in \iota(\mathbb{Q})[X]$이고 $\alpha \in K$이면 $\sigma(g(\alpha)) = g(\sigma(\alpha))$이다. 따라서 $\alpha$가 $g$의 근이면 $\sigma(\alpha)$도 $g$의 근이다.
2. (매장의 개수) $\gamma$가 $K$의 원시원이고 $f$가 그 최소다항식이며 $R$이 $f$의 $\mathbb{C}$ 안의 근 전체의 집합이라 하자. $|R| = n$이고, $\sigma$에 $\sigma(\gamma)$를 대응시키는 함수 $\operatorname{Emb}(K) \to R$은 전단사이다. 따라서 $\operatorname{Emb}(K)$는 유한집합이고 $|\operatorname{Emb}(K)| = n$이다.
3. (원시원의 값으로 구별) $\gamma$가 $K$의 원시원이고 $\sigma, \tau \in \operatorname{Emb}(K)$가 $\sigma(\gamma) = \tau(\gamma)$를 만족하면 $\sigma = \tau$이다.
4. (부분체의 매장의 연장) $M$이 $\mathbb{C}$의 부분체이고 $M \subseteq K$라 하자. $\sigma \in \operatorname{Emb}(K)$이면 $\sigma|_M \in \operatorname{Emb}(M)$이다. $\tau \in \operatorname{Emb}(M)$마다 $\sigma|_M = \tau$인 $\sigma \in \operatorname{Emb}(K)$는 정확히 $[K : M]$개이다.
5. (매장의 값) $\alpha \in K$의 차수가 $m$, 최소다항식이 $h$이고, $k$가 $n = km$인 자연수라 하자.
   - (i) $h$의 $\mathbb{C}$ 안의 근은 정확히 $m$개이고, 그 근 $\beta$마다 $\sigma(\alpha) = \beta$인 $\sigma \in \operatorname{Emb}(K)$는 정확히 $k$개이다. 특히 $\{\sigma(\alpha) : \sigma \in \operatorname{Emb}(K)\}$는 $h$의 근 전체의 집합이다.
   - (ii) 다음 세 조건은 서로 동치이다: $\alpha \in \iota(\mathbb{Q})$이다, 모든 $\sigma \in \operatorname{Emb}(K)$에서 $\sigma(\alpha) = \alpha$이다, $\alpha$의 매장의 값이 모두 같다.
   - (iii) $\alpha$가 $K$의 원시원인 것은 정확히 서로 다른 $\sigma, \tau \in \operatorname{Emb}(K)$마다 $\sigma(\alpha) \ne \tau(\alpha)$일 때이다.
6. (매장의 상) $\sigma \in \operatorname{Emb}(K)$라 하자.
   - (i) $\sigma(K)$는 차수가 $n$인 수체이고, 공역을 $\sigma(K)$로 둔 함수 $\sigma : K \to \sigma(K)$는 환 동형사상이다.
   - (ii) $\rho \in \operatorname{Emb}(\sigma(K))$이면 $\rho \circ \sigma \in \operatorname{Emb}(K)$이고, $\rho$에 $\rho \circ \sigma$를 대응시키는 함수 $\operatorname{Emb}(\sigma(K)) \to \operatorname{Emb}(K)$는 전단사이다.
   - (iii) $\sigma(K) \subseteq K$이면 $\sigma(K) = K$이고 $\sigma : K \to K$는 $K$의 자기동형이다. 거꾸로 $\tau \in \operatorname{Aut}(K)$이면 공역을 $\mathbb{C}$로 둔 $\tau : K \to \mathbb{C}$는 $K$의 매장이고, $\sigma$에 $\sigma \circ \tau$를 대응시키는 함수 $\operatorname{Emb}(K) \to \operatorname{Emb}(K)$는 전단사이다.
7. (켤레를 취한 매장) $\sigma \in \operatorname{Emb}(K)$이면, $\alpha$에서의 값이 $\overline{\sigma(\alpha)}$인 함수 $\overline{\sigma} : K \to \mathbb{C}$도 $K$의 매장이다. $\overline{\overline{\sigma}} = \sigma$이고, $\overline{\sigma} = \sigma$인 것은 정확히 $\sigma(K) \subseteq \iota(\mathbb{R})$일 때이다.
8. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면 $\operatorname{Emb}(K)$의 원소는 $i_K$와, 공역을 $\mathbb{C}$로 둔 [[conjugation-on-quadratic-field|이차 수체의 켤레]] $\sigma_d$의 둘이고, 이 둘은 서로 다르다.
:::

:::english
Number fields, their degrees, and primitive elements are as in the entry on number fields; $\operatorname{Aut}(K)$ is as in the entry on automorphism groups of extensions.

**Definition.** Let $K$ be a number field. A ring homomorphism $\sigma : K \to \mathbb{C}$ with $\sigma(1) = 1$ is called an **embedding** of the number field $K$, and the set of all embeddings of $K$ is written $\operatorname{Emb}(K)$. For $\alpha \in K$, the numbers $\sigma(\alpha)$ with $\sigma \in \operatorname{Emb}(K)$ are called the **values of the embeddings** at $\alpha$. The map $i_K : K \to \mathbb{C}$ whose value at each $\alpha \in K$ is $\alpha$ belongs to $\operatorname{Emb}(K)$.

Let $K$ be a number field of degree $n$.

1. (Basic properties) Let $\sigma \in \operatorname{Emb}(K)$.
   - (i) $\sigma$ is injective, and $\sigma(c) = c$ for every $c \in \iota(\mathbb{Q})$. If $\alpha \in K$ is nonzero, then $\sigma(\alpha) \ne 0$ and $\sigma(\alpha^{-1}) = \sigma(\alpha)^{-1}$. The only ring homomorphism $K \to \mathbb{C}$ that is not an embedding is the zero homomorphism.
   - (ii) If $g \in \iota(\mathbb{Q})[X]$ and $\alpha \in K$, then $\sigma(g(\alpha)) = g(\sigma(\alpha))$. Hence if $\alpha$ is a root of $g$, so is $\sigma(\alpha)$.
2. (Number of embeddings) Let $\gamma$ be a primitive element of $K$ with minimal polynomial $f$, and let $R$ be the set of all roots of $f$ in $\mathbb{C}$. Then $|R| = n$, and the map $\operatorname{Emb}(K) \to R$ sending $\sigma$ to $\sigma(\gamma)$ is a bijection. Hence $\operatorname{Emb}(K)$ is finite and $|\operatorname{Emb}(K)| = n$.
3. (Told apart by a primitive element) If $\gamma$ is a primitive element of $K$ and $\sigma, \tau \in \operatorname{Emb}(K)$ satisfy $\sigma(\gamma) = \tau(\gamma)$, then $\sigma = \tau$.
4. (Extending embeddings of a subfield) Let $M$ be a subfield of $\mathbb{C}$ with $M \subseteq K$. If $\sigma \in \operatorname{Emb}(K)$, then $\sigma|_M \in \operatorname{Emb}(M)$. For each $\tau \in \operatorname{Emb}(M)$ there are exactly $[K : M]$ embeddings $\sigma \in \operatorname{Emb}(K)$ with $\sigma|_M = \tau$.
5. (Values of the embeddings) Let $\alpha \in K$ have degree $m$ and minimal polynomial $h$, and let $k$ be the natural number with $n = km$.
   - (i) $h$ has exactly $m$ roots in $\mathbb{C}$, and for each root $\beta$ there are exactly $k$ embeddings $\sigma \in \operatorname{Emb}(K)$ with $\sigma(\alpha) = \beta$. In particular $\{\sigma(\alpha) : \sigma \in \operatorname{Emb}(K)\}$ is the set of all roots of $h$.
   - (ii) The following are equivalent: $\alpha \in \iota(\mathbb{Q})$; $\sigma(\alpha) = \alpha$ for every $\sigma \in \operatorname{Emb}(K)$; all the values $\sigma(\alpha)$ are equal.
   - (iii) $\alpha$ is a primitive element of $K$ exactly when $\sigma(\alpha) \ne \tau(\alpha)$ for any two different $\sigma, \tau \in \operatorname{Emb}(K)$.
6. (Images of embeddings) Let $\sigma \in \operatorname{Emb}(K)$.
   - (i) $\sigma(K)$ is a number field of degree $n$, and $\sigma : K \to \sigma(K)$ is a ring isomorphism.
   - (ii) If $\rho \in \operatorname{Emb}(\sigma(K))$, then $\rho \circ \sigma \in \operatorname{Emb}(K)$, and the map $\operatorname{Emb}(\sigma(K)) \to \operatorname{Emb}(K)$ sending $\rho$ to $\rho \circ \sigma$ is a bijection.
   - (iii) If $\sigma(K) \subseteq K$, then $\sigma(K) = K$ and $\sigma : K \to K$ is an automorphism of $K$. Conversely, if $\tau \in \operatorname{Aut}(K)$, then $\tau$ regarded as a map $K \to \mathbb{C}$ is an embedding of $K$, and the map $\operatorname{Emb}(K) \to \operatorname{Emb}(K)$ sending $\sigma$ to $\sigma \circ \tau$ is a bijection.
7. (Conjugate embeddings) If $\sigma \in \operatorname{Emb}(K)$, the map $\overline{\sigma} : K \to \mathbb{C}$ whose value at $\alpha$ is $\overline{\sigma(\alpha)}$ is an embedding of $K$. Moreover $\overline{\overline{\sigma}} = \sigma$, and $\overline{\sigma} = \sigma$ exactly when $\sigma(K) \subseteq \iota(\mathbb{R})$.
8. (Quadratic fields) If $d \ne 1$ is a squarefree integer and $K$ is the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$, then $\operatorname{Emb}(K)$ consists of the two different maps $i_K$ and $\sigma_d$, where $\sigma_d$ is the conjugation of the quadratic field regarded as a map into $\mathbb{C}$.
:::

## 직관

$\sqrt[3]{2}$를 유리수에 붙여 만든 체에서 하는 계산은 "$x^3 = 2$인 수 $x$가 있다"는 것만 씁니다. 그런데 복소수 안에는 $x^3 = 2$인 수가 셋 있습니다. 그래서 같은 체를 복소수 안에 놓는 방법도 셋입니다. 이 방법 하나하나가 매장입니다. 매장은 유리수를 움직이지 않으므로, 원시원을 어느 근으로 보낼지만 정하면 나머지 값이 모두 정해집니다.

이차 수체에서는 켤레 하나로 충분했고 켤레의 값도 같은 체 안에 있었습니다. 차수가 커지면 매장의 값이 원래의 체 밖으로 나갈 수 있습니다. 그래서 켤레를 $K$ 안의 연산으로 보지 않고 $K$에서 $\mathbb{C}$로 가는 함수로 봅니다.

원소가 원시원이 아니면 같은 값을 주는 서로 다른 매장이 있습니다. (5)는 이때 각 근이 모두 같은 횟수로 나온다고 말합니다. 부분체 $\iota(\mathbb{Q})(\alpha)$의 매장 하나가 똑같이 $k$개씩 $K$로 연장되기 때문입니다.

## 증명

:::idea
중심은 (4)이다. $K$는 $M$에 원시원 $\gamma$를 붙인 체이므로, $\tau$의 연장은 $\gamma$의 $M$ 위의 최소다항식을 $\tau$로 옮긴 다항식의 근과 일대일로 대응한다. 그 다항식은 $\tau(M)$ 위에서 기약이므로 $\mathbb{C}$에서 근이 서로 다르고, 근의 개수가 차수 $[K : M]$이다. $M = \iota(\mathbb{Q})$로 두면 (2)가 되고, $M = \iota(\mathbb{Q})(\alpha)$로 두면 (5)가 된다.
:::

:::hint
(1)의 (i)은 $\sigma(a) = a$인 $a$ 전체가 부분체라는 것을 쓴다. (5)의 (ii)와 (iii)은 (i)에서 $m = 1$인 때와 $k = 1$인 때이다. (6)의 (iii)은 차수를 견준다.
:::

:::proof
**(1)** (i) 확대체의 (3)의 (ii), (iii)에 의해 $\sigma$는 단사이고 $0$이 아닌 $\alpha$에서 $\sigma(\alpha^{-1}) = \sigma(\alpha)^{-1}$이다. 단사이므로 $\sigma(\alpha) \ne \sigma(0) = 0$이다. 확대의 자기동형군의 (4)의 (i)을 $\sigma$와 $i_K$에 쓰면 $\{a \in K : \sigma(a) = a\}$는 $K$의 부분체이고, 부분체의 (5)의 (i)에 의해 $\mathbb{C}$의 부분체이다. ℂ 안의 분해체의 (1)의 (i)에 의해 이것은 $\iota(\mathbb{Q})$를 포함한다. 끝으로 환 준동형 $\sigma' : K \to \mathbb{C}$는 확대체의 (3)의 (i)에 의해 영 준동형이거나 단사이고, 단사이면 같은 (3)의 (ii)에 의해 $\sigma'(1) = 1$이므로 매장이다. 영 준동형은 $1$을 $0$으로 보내므로 매장이 아니다.

(ii) (i)에 의해 $\sigma$는 $\iota(\mathbb{Q})$ 위에서 항등함수와 같다. [[isomorphism-extension-to-simple-extension|단순 확대로의 동형 연장]]의 (1)을 그 $K$, $K'$을 $\iota(\mathbb{Q})$, 그 $\sigma$를 $\iota(\mathbb{Q})$의 항등함수, 그 $L$, $\tau$를 여기의 $K$, $\sigma$로 두고 쓰면 된다.

**(4)** $\sigma|_M$은 환 준동형의 (3)의 (ii)에 의해 환 준동형이고 $\sigma|_M(1) = 1$이다. 수체의 (5)의 (i)에 의해 $M$은 수체이므로 $\sigma|_M \in \operatorname{Emb}(M)$이다.

$\tau \in \operatorname{Emb}(M)$이라 하자. $\gamma$를 $K$의 원시원이라 하면([[number-field|수체]]의 (4)) [[primitive-element|원시원]]의 (5)에 의해 $K = M(\gamma)$이다. $p$를 $\gamma$의 $M$ 위의 최소다항식이라 하면 [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (iii)에 의해 $\deg p = [K : M]$이다. 확대체의 (3)의 (iii)에 의해 $\tau(M)$은 $\mathbb{C}$의 부분체이고 $\tau : M \to \tau(M)$은 환 동형사상이다. 단순 확대로의 동형 연장의 (2)의 (i)에 의해 $p^{\tau}$는 $\tau(M)$ 위의 모닉 기약 다항식이고 차수가 $[K : M]$이므로, ℂ 안의 분해체의 (3)의 (iv)에 의해 그 $\mathbb{C}$ 안의 근은 정확히 $[K : M]$개이다. 단순 확대로의 동형 연장의 (4)에 의해 $M$ 위에서 $\tau$와 같은 환 준동형 $\sigma : K \to \mathbb{C}$도 정확히 $[K : M]$개이다. 이런 $\sigma$는 $\sigma(1) = \tau(1) = 1$이므로 매장이고, 거꾸로 $\sigma|_M = \tau$인 매장은 이런 $\sigma$이다.

**(2)** (4)의 증명에서 $M = \iota(\mathbb{Q})$로 두자. $\iota(\mathbb{Q})$의 매장은 (1)의 (i)에 의해 항등함수의 공역을 $\mathbb{C}$로 둔 $\tau$ 하나뿐이고, 모든 $\sigma \in \operatorname{Emb}(K)$에서 $\sigma|_M = \tau$이다. $p = f$이고 $p^{\tau} = f$이므로 $|R| = [K : \iota(\mathbb{Q})] = n$이고, 단순 확대로의 동형 연장의 (4)에 의해 $\sigma$에 $\sigma(\gamma)$를 대응시키는 함수 $\operatorname{Emb}(K) \to R$은 전단사이다.

**(3)** (2)의 함수가 단사라는 것이다.

**(5)** $M = \iota(\mathbb{Q})(\alpha)$로 두면 $M$은 차수가 $m$인 수체이고 $\alpha$는 그 원시원이며, 수체의 (5)의 (i)에 의해 $[K : M] = k$이다.

(i) (2)를 $M$과 $\alpha$에 쓰면 $h$의 근은 정확히 $m$개이고, 근 $\beta$마다 $\tau(\alpha) = \beta$인 $\tau \in \operatorname{Emb}(M)$이 정확히 하나 있다. 그것을 $\tau_{\beta}$라 하자. $\sigma \in \operatorname{Emb}(K)$가 $\sigma(\alpha) = \beta$를 만족하는 것은 정확히 $\sigma|_M(\alpha) = \beta$일 때, 곧 $\sigma|_M = \tau_{\beta}$일 때이다. (4)에 의해 이런 $\sigma$는 정확히 $k$개이다. $k \ge 1$이므로 모든 근이 매장의 값이고, (1)의 (ii)에 의해 매장의 값은 모두 $h$의 근이다.

(ii) $\alpha \in \iota(\mathbb{Q})$이면 (1)의 (i)에 의해 모든 $\sigma$에서 $\sigma(\alpha) = \alpha$이고, 그러면 매장의 값이 모두 같다. 매장의 값이 모두 같으면 (i)에 의해 $h$의 근은 하나이고 $m = 1$이므로, 대수적 원소와 최소다항식의 (6)에 의해 $\alpha \in \iota(\mathbb{Q})$이다.

(iii) (i)에 의해 매장의 값이 서로 다른 것은 정확히 $k = 1$일 때, 곧 $m = n$일 때이고, 원시원의 (3)에 의해 이것은 정확히 $\alpha$가 원시원일 때이다.

**(6)** (i) 확대체의 (3)의 (iii)에 의해 $\sigma(K)$는 $\mathbb{C}$의 부분체이고 $\sigma : K \to \sigma(K)$는 환 동형사상이다. (1)의 (i)에 의해 $\sigma(\iota(\mathbb{Q})) = \iota(\mathbb{Q})$이므로 확대체의 (5)의 (iii)에 의해 $\sigma(K)$는 $\iota(\mathbb{Q})$의 유한 확대이고 차수가 $n$이다.

(ii) 환 준동형의 (6)의 (i)에 의해 $\rho \circ \sigma$는 환 준동형이고 $1$을 $1$로 보낸다. 역함수 $\sigma^{-1} : \sigma(K) \to K$도 환 동형사상이고 $1$을 $1$로 보내므로, $\sigma' \in \operatorname{Emb}(K)$에 $\sigma' \circ \sigma^{-1}$을 대응시키는 함수 $\operatorname{Emb}(K) \to \operatorname{Emb}(\sigma(K))$가 있고, 이것은 주어진 함수의 역함수이다.

(iii) $\sigma(K) \subseteq K$이면 $\sigma(K)$는 (i)에 의해 차수가 $n$인 $K$의 부분체이므로 확대체의 (2)의 (iii)에 의해 $\sigma(K) = K$이고, (i)에 의해 $\sigma : K \to K$는 환 동형사상이다. $\tau \in \operatorname{Aut}(K)$이면 확대의 자기동형군의 (2)에 의해 $\tau(1) = 1$이므로 $\tau : K \to \mathbb{C}$는 매장이고 $\tau(K) = K$이다. 마지막 주장은 (ii)를 $\sigma$ 대신 $\tau$에 쓴 것이다.

**(7)** 켤레복소수의 (6)과 환 준동형의 (6)의 (i)에 의해 $\overline{\sigma}$는 환 준동형이고 $\overline{\sigma}(1) = \overline{1} = 1$이다. 켤레복소수의 (1)에 의해 $\overline{\overline{\sigma}} = \sigma$이다. $\overline{\sigma} = \sigma$인 것은 정확히 모든 $\alpha \in K$에서 $\overline{\sigma(\alpha)} = \sigma(\alpha)$일 때이고, 켤레복소수의 (4)에 의해 이것은 정확히 모든 $\sigma(\alpha)$가 실수인 복소수일 때이다.

**(8)** 이차 수체의 켤레의 (1)의 (i)에 의해 $\sigma_d$는 $K$의 자기동형이므로 (6)의 (iii)에 의해 매장이다. $\sigma \in \operatorname{Emb}(K)$이면 (1)의 (i)과 이차 수체의 켤레의 (2)의 (i)에 의해 $\sigma$는 모든 $\alpha$에서 $\alpha$를 주거나 모든 $\alpha$에서 $\sigma_d(\alpha)$를 준다. 같은 항목의 (2)의 (ii)에 의해 둘은 다르다.
:::

## 예시와 반례

:::example[세제곱근을 붙인 체의 세 매장]
$a$를 $a^3 = 5$인 양의 실수를 옮긴 복소수라 하고 $K = \iota(\mathbb{Q})(a)$라 합시다. $a$의 최소다항식은 $X^3 - \iota(5)$이고, 그 근은 $\omega = \omega_3$에 대하여 $a$, $\omega a$, $\omega^2 a$입니다. (2)에 의해 $K$의 매장은 셋이고, $a$를 각각 이 세 수로 보냅니다. 유리수 $x$, $y$, $z$에 대하여 $a$를 $\omega a$로 보내는 매장 $\sigma$는
$$
\begin{aligned}
&\sigma\bigl(\iota(x) + \iota(y)a + \iota(z)a^2\bigr) \\
&\quad = \iota(x) + \iota(y)\,\omega a + \iota(z)\,\omega^2 a^2
\end{aligned}
$$
입니다. $K$의 원소는 모두 실수인 복소수이고 $\omega a$는 그렇지 않으므로 $\sigma(K) \not\subseteq K$입니다. (6)의 (iii)에 의해 $K$의 자기동형은 항등함수뿐입니다. 또 $\overline{\omega} = \omega^2$이므로 $\overline{\sigma}$는 $a$를 $\omega^2 a$로 보내는 매장입니다. 이처럼 (7)은 실수가 아닌 값을 주는 두 매장을 짝지어 줍니다.
:::

:::example[같은 값이 두 번씩 나오는 원소]
$K = \iota(\mathbb{Q})(\sqrt{2}, \sqrt{5})$의 차수는 $4$입니다. [[quadratic-fields-are-distinct|서로 다른 d 의 이차 수체]]의 (1)의 (i)에 의해 $\sqrt{5} \notin \iota(\mathbb{Q})(\sqrt{2})$이므로 $K$는 $\iota(\mathbb{Q})(\sqrt{2})$ 위에서 차수가 $2$이기 때문입니다. $\alpha = \sqrt{2}$의 차수는 $2$이므로 (5)에서 $m = 2$, $k = 2$이고, 네 매장 가운데 둘은 $\sqrt{2}$를 $\sqrt{2}$로, 나머지 둘은 $-\sqrt{2}$로 보냅니다. 매장은 $\sqrt{2}$와 $\sqrt{5}$의 부호를 각각 어떻게 정하느냐로 구별됩니다. $\sqrt{2} + \sqrt{5}$에서는 네 값 $\pm\sqrt{2} \pm \sqrt{5}$가 서로 다르므로 (5)의 (iii)에 의해 이 수는 $K$의 원시원입니다.
:::

:::counterexample[유리수를 고정하지만 매장이 아닌 선형사상]
$K = \iota(\mathbb{Q})(\sqrt{2})$에서, 유리수 $x$, $y$에 대하여 $\iota(x) + \iota(y)\sqrt{2}$를 $\iota(x)$로 보내는 함수 $\lambda : K \to \mathbb{C}$를 봅시다. $\lambda$는 합을 지키고 $\iota(\mathbb{Q})$의 원소를 모두 고정하지만 매장이 아닙니다. $\lambda(\sqrt{2})\lambda(\sqrt{2}) = 0$인데 $\lambda(\sqrt{2} \cdot \sqrt{2}) = \lambda(\iota(2)) = \iota(2)$이기 때문입니다. 합만 지키면 되는 선형사상이라면 $\sqrt{2}$를 아무 복소수로나 보낼 수 있습니다. 매장이 둘뿐인 것은 곱도 지켜야 해서 $\sqrt{2}$의 상이 $X^2 - \iota(2)$의 근이어야 하기 때문입니다.
:::

## 확인 질문

:::check[차수가 홀수인 수체에는 σ(K) 가 실수인 복소수로만 이루어진 매장 σ 가 있을까요?]
있습니다. (7)에 의해 $\overline{\sigma} \ne \sigma$인 매장은 $\sigma$와 $\overline{\sigma}$로 둘씩 짝지어집니다. 그런 매장의 개수는 짝수인데 매장 전체의 개수 $n$은 홀수이므로, $\overline{\sigma} = \sigma$인 매장이 적어도 하나 남습니다. (7)에 의해 그 매장에서는 $\sigma(K) \subseteq \iota(\mathbb{R})$입니다.
:::

:::check[α 의 매장의 값이 모두 다르지는 않다면 α 는 유리수를 옮긴 수일까요?]
꼭 그렇지는 않습니다. 앞의 예의 $\sqrt{2} \in \iota(\mathbb{Q})(\sqrt{2}, \sqrt{5})$는 네 매장에서 두 값을 두 번씩 갖지만 $\iota(\mathbb{Q})$의 원소가 아닙니다. (5)의 (ii)가 말하는 것은 네 값이 모두 같을 때입니다. 값이 겹치기만 하면 (5)의 (iii)에 의해 원시원이 아니라는 것까지만 알 수 있습니다.
:::
