---
title: 갈루아 수체
title_en: Galois Number Field
aliases: [갈루아인 수체, 수체의 갈루아 군, Galois field over Q, Galois group of a number field, normal number field]
kind: definition
field: number-theory
msc: ["11R32", "12F10"]
level: undergrad
summary: "모든 매장의 상이 자기 자신인 수체를 갈루아 수체라 한다. 갈루아 수체는 유리수 계수 다항식의 분해체인 수체와 같은 것이고, 이때 자기동형의 개수는 차수와 같다."
requires: [number-field, embeddings-of-a-number-field, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, signature-of-a-number-field, integral-basis-of-cubic-fields, quadratic-field, conjugation-on-quadratic-field, cyclotomic-field, galois-group-of-cyclotomic-field, splitting-field, splitting-fields-in-complex-numbers, automorphism-group-of-extension, order-of-galois-group, fundamental-theorem-of-galois-theory, algebraic-element-and-minimal-polynomial, normal-subgroup]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "13장 Ramification and Degree, 갈루아 체와 갈루아 군의 정의 p.77, Proposition 83 p.77, Corollary 84 p.77, 그 뒤의 Example p.77"
    checked: original
    note: "정의는 출처의 Galois field 의 것이다. 출처의 갈루아 군은 유리수를 고정하는 자기동형 전체로, 갈루아 체가 아닌 수체에도 쓰는 이름이다. Proposition 83 은 (2)의 (가), (라), (마)의 동치를 진술하고 증명은 연습문제로 남긴다. 출처의 넷째 조건은 켤레를 'over F' 로 적은 것인데, F 의 원소의 F 위의 켤레는 자기 자신뿐이므로 적힌 그대로는 아무 수체에서나 성립한다. (2)의 (나)에서 (가)를 얻는 논법과 |G| = n 은 정의 바로 뒤의 문단에 있다. Corollary 84 는 이차 수체와 원분체가 갈루아 체라는 것이고 (7)의 (i)의 앞부분에 해당한다. 그 뒤의 Example 은 세제곱근 3 을 붙인 체가 갈루아 체가 아니라는 것이고, (7)의 (ii)와 같은 논법이다."
  - ref: stein-algebraic-number-theory
    loc: "9.1절 Galois Extensions, Definition 9.1.1 p.99, 같은 절의 나머지 pp.99–100"
    checked: original
    note: "출처는 자기동형의 개수가 차수와 같다는 것((2)의 (다))을 정의로 삼고, ℂ 안의 수체에서는 'every field homomorphism K → C has image K' 이면 갈루아라고 적는다. (5)의 체는 그곳의 Galois closure 이다. 삼차식의 판별식이 제곱수인지로 갈루아인지 가리는 말도 pp.99–100 에 있고, 예시 '유형이 (3, 0) 이지만 갈루아 수체가 아닌 삼차체'가 그 한 경우이다. 이차 확대와 원분체가 갈루아라는 것((7)의 (i))도 이 절에 있다. 출처는 이 절의 사실을 증명 없이 모아 적는다고 밝힌다."
  - ref: chen-napkin
    loc: "Things Galois 장, Automorphism groups and Galois extensions 절, alg-NT/galois.tex:330–521; 같은 장의 Motivation 절 :64–81; 같은 장의 문제 절 :599–615"
    checked: original
    note: "그 절은 자기동형군과 분해체를 정의하고, 자기동형의 개수가 확대의 차수를 나누며 같을 때는 분리 다항식의 분해체일 때라는 정리(455–461행)를 진술한 뒤 두 수가 같은 확대를 갈루아 확대라 부른다(463–466행). (2)의 (다)와 (바)에 해당한다. 64–81행과 396–402행은 2의 세제곱근을 붙인 체에 자기동형과 켤레가 모자란다는 것을 적으며, (7)의 (ii)가 그 체이다. 492–521행은 X³ − 2 의 근을 모두 붙인 체의 갈루아 군과 갈루아 폐포를 다루고, (5)와 예시 '$X^3 - 2$의 근을 모두 붙인 체'에 해당한다. 문제 절은 p번째 원분체의 갈루아 군과, 유리수체 위에서 차수가 3 인 갈루아 확대의 예를 묻는다. 뒤의 것의 답이 예시 '근 하나로 나머지 근을 적을 수 있는 삼차체'이다."
  - ref: leinster-galois-theory
    loc: "7.1절 Normality, Definition 7.1.1 p.98, Examples 7.1.3 p.99, Theorem 7.1.5 p.99 와 증명 pp.100–101, Example 7.1.14 p.103, Theorem 7.1.15 p.103 과 증명 pp.104–105, Example 7.1.16 p.105"
    checked: original
    note: "Definition 7.1.1 의 normal 이 (2)의 (라)이고, Theorem 7.1.5 가 (라)와 (바)의 동치이다. Theorem 7.1.15 는 부분체가 정규인 것과 모든 자기동형이 그 부분체를 자신으로 옮기는 것이 같다는 것, 그때 제한이 정규부분군을 핵으로 하는 전사 준동형이라는 것으로 (4)에 해당한다. Examples 7.1.3 의 첫째는 2 의 세제곱근을 붙인 체이고 (7)의 (ii)와 같다. Example 7.1.14 와 7.1.16 은 X³ − 2 의 근을 모두 붙인 체를 다루며, 예시 '$X^3 - 2$의 근을 모두 붙인 체'와 같은 체이다."
  - ref: judson-abstract-algebra
    loc: "23.2절 The Fundamental Theorem, Proposition 23.17 p.298; 23장 Exercises 23.5, 연습문제 20 과 22 p.309"
    checked: original
    note: "Proposition 23.17 이 (3)의 (ii)의 첫 문장이다. 연습문제 20 은 소수 p 에서 p번째 원분체의 갈루아 군이 위수 p − 1 인 아벨군이고 고정체가 유리수체라는 것을 묻는다. 연습문제 22 는 근의 차의 곱의 제곱이 X³ + pX + q 에서 −4p³ − 27q² 임을 보이게 하고, 반례 '유형이 (3, 0) 이지만 갈루아 수체가 아닌 삼차체'가 이 식을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수 $n$, 원시원은 [[number-field|수체]]의 것이고, $\operatorname{Emb}(K)$와 매장 $i_K$는 [[embeddings-of-a-number-field|수체의 매장]], 자기동형과 $\operatorname{Aut}(K)$, $\operatorname{Aut}(K/F)$는 [[automorphism-group-of-extension|확대의 자기동형군]], 분해체는 [[splitting-field|분해체]], $\iota(\mathbb{Q})$와 근을 모두 붙인 체 $\iota(\mathbb{Q})(R)$은 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이고, 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이다. 매장 $\sigma : K \to \mathbb{C}$와 자기동형 $\tau : K \to K$는 공역이 다르다. 군 $\operatorname{Aut}(K)$의 항등원인 $K$의 항등함수도 $i_K$로 쓴다.

**정의.** $K$가 수체라 하자. 모든 $\sigma \in \operatorname{Emb}(K)$에서 $\sigma(K) = K$이면 $K$를 **갈루아 수체**(Galois number field)라 한다. $K$가 갈루아 수체이면 군 $\operatorname{Aut}(K/\iota(\mathbb{Q}))$를 $K$의 **갈루아 군**(Galois group)이라 한다.

다음이 성립한다. 아래에서 $K$는 차수가 $n$인 수체이다.

1. (자기동형과 매장) $\operatorname{Aut}(K) = \operatorname{Aut}(K/\iota(\mathbb{Q}))$이다. $\tau \in \operatorname{Aut}(K)$에, 공역을 $\mathbb{C}$로 둔 $\tau$를 대응시키는 함수는 $\operatorname{Aut}(K)$에서 $\{\sigma \in \operatorname{Emb}(K) : \sigma(K) = K\}$로 가는 전단사이다. 따라서 $\operatorname{Aut}(K)$는 유한군이고 $|\operatorname{Aut}(K)| \le n$이다.
2. (동치 조건) 다음 여섯 조건은 서로 동치이다.
   - (가) $K$는 갈루아 수체이다.
   - (나) 모든 $\sigma \in \operatorname{Emb}(K)$에서 $\sigma(K) \subseteq K$이다.
   - (다) $|\operatorname{Aut}(K)| = n$이다.
   - (라) 모든 $\alpha \in K$에 대하여 $\alpha$의 최소다항식의 $\mathbb{C}$ 안의 근이 모두 $K$에 속한다.
   - (마) $K$의 어떤 원시원 $\gamma$에 대하여 $\gamma$의 최소다항식의 $\mathbb{C}$ 안의 근이 모두 $K$에 속한다.
   - (바) $K$는 $\iota(\mathbb{Q})$ 위에서, 영다항식이 아니고 차수가 $1$ 이상인 어떤 다항식 $h \in \iota(\mathbb{Q})[X]$의 분해체이다.
3. (갈루아 군) $K$가 갈루아 수체이고 $G$가 그 갈루아 군이라 하자.
   - (i) $|G| = n$이고, 공역을 $\mathbb{C}$로 바꾸면 $G$의 원소는 $K$의 매장 전체와 하나씩 대응한다. 따라서 $\alpha \in K$이면
     $$
     \begin{aligned}
     \iota(\operatorname{Nm}_K(\alpha)) &= \prod_{\sigma \in G} \sigma(\alpha), \\
     \iota(\operatorname{Tr}_K(\alpha)) &= \sum_{\sigma \in G} \sigma(\alpha)
     \end{aligned}
     $$
     이다. $\operatorname{Nm}_K$와 $\operatorname{Tr}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 것이다.
   - (ii) $\alpha \in K$에 대하여, 모든 $\sigma \in G$에서 $\sigma(\alpha) = \alpha$인 것은 정확히 $\alpha \in \iota(\mathbb{Q})$일 때이다. $\alpha$가 [[ring-of-integers-of-a-number-field|수체의 정수환]] $\mathcal{O}_K$에 속하면, 이것은 $\alpha \in \iota(\mathbb{Z})$인 것과 같다.
   - (iii) (2)의 (바)의 $h$마다 $E = K$, $F = \iota(\mathbb{Q})$, $f = h$는 [[fundamental-theorem-of-galois-theory|갈루아 이론의 기본정리]]의 설정을 만족하고, $G$는 $K$를 분해체로 하는 $h$의 $\iota(\mathbb{Q})$ 위의 갈루아 군이다. $M$이 $K$의 부분체이면 $|\operatorname{Aut}(K/M)| = [K : M]$이다.
4. (부분체) $K$가 갈루아 수체이고 $G$가 그 갈루아 군이며 $M$이 $K$의 부분체라 하자. 다음 세 조건은 서로 동치이다: $M$이 갈루아 수체이다, 모든 $\sigma \in G$에서 $\sigma(M) = M$이다, $\operatorname{Aut}(K/M)$이 $G$의 [[normal-subgroup|정규부분군]]이다. 이때 $\sigma \in G$를 $M$으로 제한해 공역을 $M$으로 둔 $\sigma|_M$은 $M$의 갈루아 군의 원소이고, $\sigma$에 $\sigma|_M$을 대응시키는 함수 $G \to \operatorname{Aut}(M)$은 전사인 군 준동형이며 그 핵은 $\operatorname{Aut}(K/M)$이다.
5. (갈루아 수체에 넣기) $\gamma$가 $K$의 원시원이고 $R$이 $\gamma$의 최소다항식의 $\mathbb{C}$ 안의 근 전체의 집합이면, $\iota(\mathbb{Q})(R)$은 $K$를 포함하는 갈루아 수체이다.
6. (매장의 유형) $K$가 갈루아 수체이면, [[signature-of-a-number-field|매장의 유형과 판별식의 부호]]에서 정한 매장의 유형은 $K \subseteq \iota(\mathbb{R})$일 때 $(n, 0)$이고, 그렇지 않을 때 $n$은 짝수이고 $n = 2s$인 $s$로 $(0, s)$이다.
7. (예)
   - (i) $\iota(\mathbb{Q})$는 갈루아 수체이고 그 갈루아 군은 $\{i_K\}$이다. 제곱 인수가 없는 $1$이 아닌 정수 $d$에 대하여 [[quadratic-field|이차 수체]] $\iota(\mathbb{Q})(\sqrt{d})$는 갈루아 수체이고, 그 갈루아 군은 $i_K$와 [[conjugation-on-quadratic-field|이차 수체의 켤레]] $\sigma_d$의 두 원소로 이루어진다. 자연수 $m$에 대하여 $m$번째 [[cyclotomic-field|원분체]]는 갈루아 수체이고, 그 갈루아 군은 [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 $G$이다.
   - (ii) $\gamma$가 $X^3 - 2$의 복소수 근이고 $K = \iota(\mathbb{Q})(\gamma)$이면, $K$는 차수가 $3$인 수체이고 $\operatorname{Aut}(K) = \{i_K\}$이며 갈루아 수체가 아니다.
:::

:::english
Number fields and their degrees, primitive elements, $\operatorname{Emb}(K)$ and the embedding $i_K$, automorphisms, $\operatorname{Aut}(K)$, $\operatorname{Aut}(K/F)$, splitting fields, $\iota(\mathbb{Q})$, and the field $\iota(\mathbb{Q})(R)$ obtained by adjoining all roots are as in the corresponding entries. An embedding $\sigma : K \to \mathbb{C}$ and an automorphism $\tau : K \to K$ have different codomains. The identity function of $K$, which is the identity element of the group $\operatorname{Aut}(K)$, is also written $i_K$.

**Definition.** Let $K$ be a number field. If $\sigma(K) = K$ for every $\sigma \in \operatorname{Emb}(K)$, then $K$ is called a **Galois number field**. If $K$ is a Galois number field, the group $\operatorname{Aut}(K/\iota(\mathbb{Q}))$ is called the **Galois group** of $K$.

The following hold. Below, $K$ is a number field of degree $n$.

1. (Automorphisms and embeddings) $\operatorname{Aut}(K) = \operatorname{Aut}(K/\iota(\mathbb{Q}))$. Sending $\tau \in \operatorname{Aut}(K)$ to $\tau$ with codomain $\mathbb{C}$ is a bijection from $\operatorname{Aut}(K)$ onto $\{\sigma \in \operatorname{Emb}(K) : \sigma(K) = K\}$. Hence $\operatorname{Aut}(K)$ is a finite group and $|\operatorname{Aut}(K)| \le n$.
2. (Equivalent conditions) The following six conditions are equivalent.
   - (a) $K$ is a Galois number field.
   - (b) $\sigma(K) \subseteq K$ for every $\sigma \in \operatorname{Emb}(K)$.
   - (c) $|\operatorname{Aut}(K)| = n$.
   - (d) For every $\alpha \in K$, all roots in $\mathbb{C}$ of the minimal polynomial of $\alpha$ lie in $K$.
   - (e) For some primitive element $\gamma$ of $K$, all roots in $\mathbb{C}$ of the minimal polynomial of $\gamma$ lie in $K$.
   - (f) $K$ is a splitting field over $\iota(\mathbb{Q})$ of some nonzero polynomial $h \in \iota(\mathbb{Q})[X]$ of degree at least $1$.
3. (The Galois group) Let $K$ be a Galois number field with Galois group $G$.
   - (i) $|G| = n$, and changing the codomain to $\mathbb{C}$ matches the elements of $G$ one to one with all embeddings of $K$. Hence for $\alpha \in K$ we have $\iota(\operatorname{Nm}_K(\alpha)) = \prod_{\sigma \in G} \sigma(\alpha)$ and $\iota(\operatorname{Tr}_K(\alpha)) = \sum_{\sigma \in G} \sigma(\alpha)$. Here $\operatorname{Nm}_K$ and $\operatorname{Tr}_K$ are the norm and trace.
   - (ii) For $\alpha \in K$, we have $\sigma(\alpha) = \alpha$ for all $\sigma \in G$ exactly when $\alpha \in \iota(\mathbb{Q})$. If $\alpha$ lies in the ring of integers $\mathcal{O}_K$, this is the same as $\alpha \in \iota(\mathbb{Z})$.
   - (iii) For each $h$ as in (f) of (2), $E = K$, $F = \iota(\mathbb{Q})$, $f = h$ satisfy the setting of the fundamental theorem of Galois theory, and $G$ is the Galois group of $h$ over $\iota(\mathbb{Q})$ with splitting field $K$. If $M$ is a subfield of $K$, then $|\operatorname{Aut}(K/M)| = [K : M]$.
4. (Subfields) Let $K$ be a Galois number field with Galois group $G$ and let $M$ be a subfield of $K$. The following three conditions are equivalent: $M$ is a Galois number field; $\sigma(M) = M$ for every $\sigma \in G$; $\operatorname{Aut}(K/M)$ is a normal subgroup of $G$. In this case, for $\sigma \in G$ the restriction $\sigma|_M$ with codomain $M$ is an element of the Galois group of $M$, and the function $G \to \operatorname{Aut}(M)$ sending $\sigma$ to $\sigma|_M$ is a surjective group homomorphism with kernel $\operatorname{Aut}(K/M)$.
5. (Embedding into a Galois number field) If $\gamma$ is a primitive element of $K$ and $R$ is the set of all roots in $\mathbb{C}$ of the minimal polynomial of $\gamma$, then $\iota(\mathbb{Q})(R)$ is a Galois number field containing $K$.
6. (Signature) If $K$ is a Galois number field, its signature is $(n, 0)$ when $K \subseteq \iota(\mathbb{R})$; otherwise $n$ is even and the signature is $(0, s)$ with $n = 2s$.
7. (Examples)
   - (i) $\iota(\mathbb{Q})$ is a Galois number field with Galois group $\{i_K\}$. For a squarefree integer $d$ other than $1$, the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$ is a Galois number field, and its Galois group consists of the two elements $i_K$ and the conjugation $\sigma_d$. For a positive integer $m$, the $m$th cyclotomic field is a Galois number field, and its Galois group is the group $G$ of the entry on Galois groups of cyclotomic fields.
   - (ii) If $\gamma$ is a complex root of $X^3 - 2$ and $K = \iota(\mathbb{Q})(\gamma)$, then $K$ is a number field of degree $3$, $\operatorname{Aut}(K) = \{i_K\}$, and $K$ is not a Galois number field.
:::

## 직관

차수가 $n$인 수체 $K$를 $\mathbb{C}$에 넣는 방법은 언제나 $n$가지입니다. 넣은 결과가 $K$와 다른 부분체일 수도 있고 $K$ 자신일 수도 있습니다. 갈루아 수체는 어떻게 넣어도 $K$ 자신이 나오는 수체입니다. 그러면 $n$가지 매장이 모두 $K$를 자기 자신으로 옮기는 자기동형이 되어, $K$의 대칭이 차수가 허락하는 만큼 꽉 찹니다.

다항식의 말로 하면, 근 하나를 붙였더니 나머지 근까지 모두 들어온 체입니다. $\sqrt{d}$를 붙이면 $-\sqrt{d}$는 저절로 들어옵니다. $2$의 실수 세제곱근을 붙이면 실수인 복소수만 생기므로, 실수가 아닌 나머지 두 세제곱근은 들어오지 않습니다. 이런 체도 모자란 근을 마저 붙이면 갈루아 수체 안에 들어갑니다.

앞 단원까지는 매장이 $K$ 밖으로 나갈 수 있어서 소 아이디얼을 매장으로 옮기면 다른 체의 정수환으로 가 버렸습니다. 갈루아 수체에서는 소 아이디얼이 같은 정수환 안에서 움직이므로, 한 소수 위의 소 아이디얼들을 군으로 비교할 수 있습니다.

## 증명

:::idea
자기동형은 상이 $K$인 매장과 같은 것이라, 조건 (가), (나), (다)는 매장을 세는 말로 곧바로 이어집니다. 매장의 값이 최소다항식의 근 전체라는 사실이 (라)를 잇고, 원시원의 근을 모두 붙인 체가 $K$라는 것이 분해체로 넘어가는 다리입니다.
:::

:::hint
(7)의 (ii)에서는 두 근의 비 $w$를 봅니다. $w^3 = 1$이고 $w \ne 1$이면 $w$의 차수는 얼마일까요?
:::

:::proof
**(1)** $\tau \in \operatorname{Aut}(K)$이면 [[embeddings-of-a-number-field|수체의 매장]]의 (6)의 (iii)에 의해 공역을 $\mathbb{C}$로 둔 $\tau$는 $K$의 매장이고 상이 $K$이다. 같은 항목의 (1)의 (i)에 의해 $\tau$는 $\iota(\mathbb{Q})$의 원소를 고정하므로 $\tau \in \operatorname{Aut}(K/\iota(\mathbb{Q}))$이다. 공역만 바꾸는 것이므로 이 대응은 단사이고, $\sigma(K) = K$인 매장 $\sigma$는 (6)의 (iii)에 의해 $K$의 자기동형에서 온다. 매장은 모두 $n$개이므로 $|\operatorname{Aut}(K)| \le n$이다.

**(2)** (가)이면 (나)이고, (나)이면 수체의 매장의 (6)의 (iii)에 의해 (가)이다.

(1)에 의해 $|\operatorname{Aut}(K)|$는 $\sigma(K) = K$인 매장의 개수이다. 매장은 모두 $n$개이므로 이 개수가 $n$인 것은 (가)와 같다. 곧 (가)와 (다)는 동치이다.

수체의 매장의 (5)의 (i)에 의해 $\alpha \in K$의 최소다항식의 $\mathbb{C}$ 안의 근 전체는 $\{\sigma(\alpha) : \sigma \in \operatorname{Emb}(K)\}$이다. 따라서 (라)는 모든 $\alpha \in K$와 모든 $\sigma$에서 $\sigma(\alpha) \in K$라는 것이고, 이것은 (나)와 같다.

(라)이면 (마)이다. $K$에 원시원이 있기 때문이다([[number-field|수체]]의 (4)의 (i)).

(마)이면 (바)임을 보인다. (마)의 $\gamma$의 최소다항식을 $f$, 그 $\mathbb{C}$ 안의 근 전체의 집합을 $R$이라 하자. 수체의 (5)의 (iii)에 의해 $K \subseteq \iota(\mathbb{Q})(R)$이고 $\iota(\mathbb{Q})(R)$은 $\iota(\mathbb{Q})$ 위에서 $f$의 분해체이다. $K$는 $\iota(\mathbb{Q})$와 $R$을 포함하는 $\mathbb{C}$의 부분체이므로 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (3)의 (ii)에 의해 $\iota(\mathbb{Q})(R) \subseteq K$이다. 따라서 $K = \iota(\mathbb{Q})(R)$이고, $\deg f = n \ge 1$이다.

(바)이면 (나)임을 보인다. $h$의 $K$에서의 일차식 분해 $h = a(X - c_1) \cdots (X - c_d)$를 잡으면 [[splitting-field|분해체]]의 (6)의 (ii)에 의해 $K = \iota(\mathbb{Q})(c_1, \dots, c_d)$이다. 같은 등식은 $\mathbb{C}[X]$에서도 성립하므로 ℂ 안의 분해체의 (3)의 (i), (ii)에 의해 $h$의 $\mathbb{C}$ 안의 근 전체는 $R = \{c_1, \dots, c_d\}$이고 $K = \iota(\mathbb{Q})(R)$이다. $\sigma \in \operatorname{Emb}(K)$는 $\iota(\mathbb{Q})$의 원소를 고정하는 환 준동형 $K \to \mathbb{C}$이므로 같은 항목의 (3)의 (vi)에 의해 $\sigma(K) = K$이다.

**(3)** (i) (1)과 (2)의 (다)에서 $|G| = n$이고, (가)에 의해 (1)의 전단사의 공역은 $\operatorname{Emb}(K)$이다. 수체의 노름과 대각합의 (1)의 곱과 합의 첨자를 이 전단사로 옮기면 두 등식을 얻는다.

(ii) 앞 문장은 (i)의 대응과 수체의 매장의 (5)의 (ii)이다. 뒤 문장은 수체의 정수환의 (2)의 $\mathcal{O}_K \cap \iota(\mathbb{Q}) = \iota(\mathbb{Z})$이다.

(iii) (2)의 증명에서 $K = \iota(\mathbb{Q})(R)$이므로 ℂ 안의 분해체의 (3)의 (iv)에 의해 $h$의 $\iota(\mathbb{Q})$ 위의 모닉 기약 인수마다 $K$에서 근이 서로 다르다. 이것으로 기본정리의 설정이 모두 채워진다. $M$이 $K$의 부분체이면 ℂ 안의 분해체의 (1)의 (i)에 의해 $\iota(\mathbb{Q}) \subseteq M$이므로 [[order-of-galois-group|분해체의 갈루아 군의 위수]]의 (2)에 의해 $|\operatorname{Aut}(K/M)| = [K : M]$이다.

**(4)** $M$이 갈루아 수체이고 $\sigma \in G$라 하자. 공역을 $\mathbb{C}$로 둔 $\sigma$의 $M$으로의 제한은 수체의 매장의 (4)에 의해 $M$의 매장이므로 $\sigma(M) = M$이다. 거꾸로 모든 $\sigma \in G$에서 $\sigma(M) = M$이라 하고 $\tau \in \operatorname{Emb}(M)$이라 하자. 같은 (4)에 의해 $\tau = \sigma|_M$인 $\sigma \in \operatorname{Emb}(K)$가 있고, (3)의 (i)에 의해 $\sigma$는 $G$의 원소에서 온다. 따라서 $\tau(M) = \sigma(M) = M$이고 $M$은 갈루아 수체이다.

나머지는 (3)의 (iii)의 설정에서 갈루아 이론의 기본정리의 (4)이다. (1)에 의해 $\operatorname{Aut}(M) = \operatorname{Aut}(M/\iota(\mathbb{Q}))$이다.

**(5)** 수체의 (5)의 (iii)에 의해 $\iota(\mathbb{Q})(R)$은 $K$를 포함하는 수체이고 $\gamma$의 최소다항식의 분해체이다. (2)의 (바)에 의해 갈루아 수체이다.

**(6)** 유형을 $(r, s)$라 하면 $n = r + 2s$이고, 매장의 유형과 판별식의 부호의 (6)의 (ii)에 의해 $r = 0$이거나 $s = 0$이다. $K \subseteq \iota(\mathbb{R})$이면 $i_K$가 실매장이므로 $r \ge 1$이고, 따라서 $s = 0$, $r = n$이다. $K \not\subseteq \iota(\mathbb{R})$이면 $i_K$가 실매장이 아니므로 $s \ge 1$이고, 따라서 $r = 0$, $n = 2s$이다.

**(7)** (i) $\iota(\mathbb{Q})$는 차수가 $1$이므로 매장이 $i_K$ 하나이다. 이차 수체의 매장은 수체의 매장의 (8)에 의해 $i_K$와 $\sigma_d$이고 둘 다 상이 $K$이다. 원분체는 [[cyclotomic-field|원분체]]의 (1)의 (i)에 의해 $\iota(\mathbb{Q})$ 위에서 $X^m - 1$의 분해체이므로 (2)의 (바)를 만족한다.

(ii) [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (3)에 의해 $K$의 차수는 $3$이다. $X^3 - 2$의 근 $\delta \in K$가 $\delta \ne \gamma$라 하고 $w = \delta\gamma^{-1} \in K$라 하자. $w^3 = 1$이고 $w \ne 1$이다. $w^3 - 1 = (w - 1)(w^2 + w + 1)$이므로 $w^2 + w + 1 = 0$이다. 따라서 $w$의 차수는 $2$ 이하이다. 세제곱이 $1$인 유리수는 $1$뿐이므로 $w \notin \iota(\mathbb{Q})$이고 $w$의 차수는 $2$이다. 그런데 수체의 (1)에 의해 이 차수는 $3$을 나누어야 하므로 모순이다. 곧 $K$에 속하는 $X^3 - 2$의 근은 $\gamma$뿐이다.

$\gamma$의 차수가 $3$이므로 $X^3 - 2$는 $\gamma$의 최소다항식이고, 매장은 세 근 가운데 하나로 $\gamma$를 보낸다. $\tau \in \operatorname{Aut}(K)$이면 $\tau(\gamma)$는 $K$에 속하는 근이므로 $\tau(\gamma) = \gamma$이고, 수체의 매장의 (3)에 의해 $\tau = i_K$이다. $|\operatorname{Aut}(K)| = 1 < 3$이므로 (2)에 의해 $K$는 갈루아 수체가 아니다.
:::

## 예시와 반례

:::example[근 하나로 나머지 근을 적을 수 있는 삼차체]
$g = X^3 + X^2 - 2X - 1$의 근 $\gamma$를 붙인 체 $K = \iota(\mathbb{Q})(\gamma)$는 차수가 $3$인 수체입니다. $g(X^2 - 2)$를 전개하면 $g$로 나누어떨어지므로 $\gamma^2 - 2$도 $g$의 근이고 $K$에 속합니다. $1, \gamma, \gamma^2$이 $K$의 기저이므로 $\gamma^2 - 2 \ne \gamma$입니다. 세 근의 합이 $-1$이므로 나머지 근 $-1 - \gamma - (\gamma^2 - 2) = 1 - \gamma - \gamma^2$도 $K$에 속합니다. (2)의 (마)에 의해 $K$는 갈루아 수체이고 갈루아 군은 원소가 $3$개입니다.
:::

:::example[$X^3 - 2$의 근을 모두 붙인 체]
$R$이 $X^3 - 2$의 근 전체이면 (5)에 의해 $L = \iota(\mathbb{Q})(R)$은 갈루아 수체입니다. (7)의 (ii)의 $K$는 $L$의 부분체이고 갈루아 수체가 아니므로 $L \ne K$입니다. (4)에 의해 $\operatorname{Aut}(L/K)$는 $L$의 갈루아 군의 정규부분군이 아닙니다. 그래서 $L$의 갈루아 군은 아벨군이 아닙니다.
:::

:::counterexample[유형이 (3, 0) 이지만 갈루아 수체가 아닌 삼차체]
(6)의 역은 성립하지 않습니다. $g = X^3 - 4X - 1$은 $-2$, $-1$, $0$, $3$에서 값이 $-1$, $2$, $-1$, $14$이므로 실근이 셋입니다. $1$과 $-1$이 근이 아니므로 유리수 근이 없고 기약입니다. 근 $\gamma$를 붙인 체 $K$의 유형은 $(3, 0)$입니다. $K$가 갈루아 수체라고 해 봅시다. 갈루아 군은 원소가 $3$개이므로 항등원이 아닌 $\sigma$의 거듭제곱 전체이고, $\sigma$는 근을 $\gamma_1$, $\gamma_2$, $\gamma_3$, $\gamma_1$의 차례로 돌립니다. 그러면 $\delta = (\gamma_1 - \gamma_2)(\gamma_2 - \gamma_3)(\gamma_3 - \gamma_1)$은 $\sigma$로 바뀌지 않으므로 (3)의 (ii)에 의해 유리수입니다. 그런데 $\delta^2 = -4 \cdot (-4)^3 - 27 = 229$이고 $229$는 유리수의 제곱이 아닙니다($15^2 < 229 < 16^2$).
:::

## 확인 질문

:::check[갈루아 수체의 부분체는 언제나 갈루아 수체인가?]
아닙니다. 예시의 $L$은 갈루아 수체이지만 그 부분체 $\iota(\mathbb{Q})(\gamma)$($\gamma^3 = 2$)는 (7)의 (ii)에 의해 갈루아 수체가 아닙니다. (4)가 말하는 조건은 $L$의 갈루아 군의 원소가 그 부분체를 모두 자기 자신으로 옮기는 것입니다. 갈루아 군이 아벨군이면 모든 부분군이 정규부분군이므로 부분체가 모두 갈루아 수체입니다.
:::

:::check[차수가 홀수인 갈루아 수체에 실수가 아닌 원소가 있을 수 있는가?]
없습니다. (6)에 의해 $K \not\subseteq \iota(\mathbb{R})$이면 $n$이 짝수입니다. 따라서 $n$이 홀수이면 $K \subseteq \iota(\mathbb{R})$이고 유형은 $(n, 0)$입니다. $\iota(\mathbb{Q})$는 $n = 1$인 경우입니다.
:::
