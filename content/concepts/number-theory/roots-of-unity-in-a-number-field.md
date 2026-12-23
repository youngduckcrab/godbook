---
title: 수체 안의 1의 거듭제곱근
title_en: Roots of Unity in a Number Field
aliases: [수체의 1의 거듭제곱근의 군, 가역원군의 꼬임 부분, μ(K), roots of unity in a number field, torsion subgroup of the unit group, torsion units]
kind: theorem
field: number-theory
msc: ["11R27", "11R04", "11R18"]
level: undergrad
summary: "수체 K 에 속하는 1의 거듭제곱근 전체 μ(K) 는 정수환의 가역원군의 유한 순환 부분군이고 원소의 개수 w 는 짝수이다. μ(K) 는 1의 w제곱근 전체와 같다. 정수환의 원소가 μ(K) 에 드는 것은 정확히 매장의 값의 절댓값이 모두 1 일 때이다. 실매장이 있으면 1 과 −1 뿐이다."
requires: [number-field, embeddings-of-a-number-field, ring-of-integers-of-a-number-field, units-of-a-number-field, signature-of-a-number-field, algebraic-integers-with-bounded-conjugates, roots-of-unity, finite-multiplicative-subgroup-is-cyclic, number-of-elements-is-unique, euler-phi-function, subgroup, cyclic-subgroup, modulus-of-complex-number, complex-field, power-of-a-real-number, quadratic-field, units-of-quadratic-integer-ring]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "17장 Structure of the Group of Units in a Number Ring, Proposition 100 과 증명 pp.104–105, Lemma 101 과 증명, 그 뒤의 N.B. p.105, Theorem 102 뒤의 N.B. p.106, Proposition 99 뒤의 문단 p.104, Quadratic number fields 의 예와 Proposition 96 pp.101–102"
    checked: original
    note: "Proposition 100 이 (1)의 첫 문장이다. 출처는 켤레의 절댓값이 정한 수를 넘지 않는 원소가 유한 개라는 Lemma 101 로 유한성을 보이고, 체의 곱셈군의 유한 부분군이 순환군이라는 것은 'proof: exercise' 라며 남긴다. 105쪽의 N.B. 는 1 과 −1 이 늘 들어 있다는 것과 그 둘뿐일 수 있다는 것을 적는다. 106쪽의 N.B. 는 실이차체의 경우를, 1 과 −1 만이 실수인 1의 거듭제곱근이라는 것으로 설명한다. (5)의 증명과 같은 생각이다. 104쪽은 p 번째 원분체에 든 1의 거듭제곱근이 2p 개라는 것을 다른 책의 결과로 적는다. Proposition 96 은 허이차체의 가역원 전체를 적는데, 그 가역원이 모두 1의 거듭제곱근이고 (6)의 허이차체의 경우와 같은 집합이다. 101–102쪽은 m = −2 일 때 가역원이 1 과 −1 뿐임을 계산하며, '실매장이 없는데 μ(K) 가 1 과 −1 뿐인 수체'와 같은 체이다."
  - ref: stein-algebraic-number-theory
    loc: "8.1절 The Group of Units, Theorem 8.1.2 p.87, Lemma 8.1.7 과 Lemma 8.1.8 p.89; 8.2.2절 Examples with Various Signatures, pp.94, 96; 20장 Exercises, 32 p.206"
    checked: original
    note: "Lemma 8.1.8 은 로그 사상의 핵이 유한 순환군이라고 진술한다. 핵이 1의 거듭제곱근 전체라는 것은 Theorem 8.1.2 의 진술에서 'a finite cyclic group of roots of unity' 로 나타난다. 연습문제 32 는 수체를 바꾸어 갈 때 어떤 유한군이 나오는지 묻는다. (1), (2), (4)와 이어지는 물음이다. 94쪽과 96쪽은 Q(i) 와 Q(ζ₁₁) 의 가역원군을 Sage 로 계산하고, 1의 거듭제곱근의 부분은 원소가 4개, 22개인 순환군으로 나온다."
  - ref: chen-napkin
    loc: "Bonus: Let's solve Pell's equation! 장, Dirichlet's unit theorem 절, 정의 alg-NT/pell.tex:56–59, 예 [Examples of μ(O_K)] :60–76, 연습문제 :77–81; Units 절, 예 [Examples of units in a number field] :24–26; Algebraic integers 장, 문제 [Kronecker's theorem] alg-NT/numfield.tex:319–329 와 그 다음 문제 :331–335"
    checked: original
    note: "정의가 이 항목의 μ(K) 와 같은 집합이다. 예의 세 이차체는 (6)에 든다. 연습문제는 이 집합이 어떤 정수 n 에 대한 xⁿ − 1 의 근 전체라는 것을 보이라고 한다. (1)의 μ(K) = μ_w 이다. pell.tex 의 24–26줄은 정수환에 든 1의 거듭제곱근이 가역원이라는 것과 1, −1 이 그 특별한 경우라는 것을 적는다. 문제 [Kronecker's theorem] 은 켤레의 절댓값이 모두 1 인 대수적 정수가 1의 거듭제곱근임을 보이라는 것이고 (3)의 (i)과 같은 내용이다. 그 다음 문제는 절댓값이 1 이면서 1의 거듭제곱근이 아닌 대수적 정수가 있는지 묻는다. '자신의 절댓값은 1 이지만 1의 거듭제곱근이 아닌 가역원'이 그런 수이다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Units/Basic.lean:152–159, mem_torsion; :161–169, Finite 의 instance; :171–172, IsCyclic 의 instance; :205–214, rootsOfUnity_eq_torsion; :216–227, map_complexEmbedding_torsion; :229–234, even_torsionOrder; :240–271, torsion_eq_one_or_neg_one_of_nrRealPlaces_pos 부터 torsionOrder_eq_two_of_odd_finrank 까지"
    checked: original
    note: "차례로 (3)의 (i), (1)의 유한집합, (1)의 순환군, (1)의 μ(K) = μ_w, (7), (2)의 짝수, (5)에 해당한다. 출처는 매장 대신 무한 자리마다의 절댓값으로 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수는 [[number-field|수체]]의 것이고, 매장과 $\operatorname{Emb}(K)$는 [[embeddings-of-a-number-field|수체의 매장]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 가역원군 $\mathcal{O}_K^{\times}$는 [[units-of-a-number-field|수체의 정수환의 가역원]], 매장의 유형 $(r, s)$는 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]], $1$의 거듭제곱근은 [[algebraic-integers-with-bounded-conjugates|매장의 값이 유계인 대수적 정수]]의 것이다. $\mu_m$과 $\omega_m$은 [[roots-of-unity|1 의 n제곱근]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], $\iota$는 [[complex-field|복소수체]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다.

**정의.** 수체 $K$에 속하는 $1$의 거듭제곱근 전체의 집합을 $\mu(K)$로 쓴다. 괄호 안이 수체이면 이 뜻이고, 아래첨자가 자연수인 $\mu_m$과는 다른 기호이다.

다음이 성립한다. 아래에서 $K$는 차수가 $n$이고 매장의 유형이 $(r, s)$인 수체이다.

1. (유한 순환군) $\mu(K)$는 유한집합이고 $\mathcal{O}_K^{\times}$의 [[subgroup|부분군]]이며 [[cyclic-subgroup|순환군]]이다. $w = |\mu(K)|$라 하면 $\mu(K) = \mu_w$이다.
2. (개수의 성질) $w = |\mu(K)|$는 짝수이다. 자연수 $m$에 대하여 $\omega_m \in K$인 것은 정확히 $m \mid w$일 때이다.
3. (절댓값으로 판정)
   - (i) $\alpha \in \mathcal{O}_K$에 대하여, $\alpha \in \mu(K)$인 것은 정확히 모든 $\sigma \in \operatorname{Emb}(K)$에서 $|\sigma(\alpha)| = 1$일 때이다.
   - (ii) $u, v \in \mathcal{O}_K^{\times}$에 대하여, $u = \zeta v$인 $\zeta \in \mu(K)$가 있는 것은 정확히 모든 $\sigma \in \operatorname{Emb}(K)$에서 $|\sigma(u)| = |\sigma(v)|$일 때이다.

   (i)과 (ii)에서 "모든 $\sigma \in \operatorname{Emb}(K)$에서"를 유형에 맞춘 매장의 열 $\sigma_1, \dots, \sigma_{r+s}$의 모든 항에서로 바꾸어도 같은 조건이다.
4. (차수의 제약) $m$이 자연수이고 $\omega_m \in K$이면 $\varphi(m) \mid n$이다. 특히 $\varphi(|\mu(K)|)$는 $n$을 나눈다.
5. (실매장이 있을 때) $r \ge 1$이면 $\mu(K) = \{1, -1\}$이다. 특히 $n$이 홀수이면 $\mu(K) = \{1, -1\}$이다.
6. (차수가 $1$이거나 $2$일 때) $K = \iota(\mathbb{Q})$이면 $\mu(K) = \{1, -1\}$이다. $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, $\mu(K)$는 $d = -1$일 때 $\mu_4$, $d = -3$일 때 $\mu_6$이고, 그 밖의 $d$에서는 $\{1, -1\}$이다. $d < 0$이면 $\mu(K) = \mathcal{O}_K^{\times}$이다.
7. (매장의 상) $\sigma \in \operatorname{Emb}(K)$이면 $\sigma(\mu(K)) = \mu(K)$이고, $\mu(\sigma(K)) = \mu(K)$이다.
:::

:::english
Number fields and their degrees, embeddings and $\operatorname{Emb}(K)$, the ring of integers $\mathcal{O}_K$, its unit group $\mathcal{O}_K^{\times}$, the signature $(r, s)$ and roots of unity are as in the corresponding entries. The sets $\mu_m$ and the numbers $\omega_m$ are as in the entry on the $n$th roots of unity, $\varphi$ is Euler's phi function, $|z|$ is the modulus of a complex number, and $\iota$ is as in the entry on the field of complex numbers. The number of elements of $A$ is written $|A|$.

**Definition.** The set of all roots of unity belonging to a number field $K$ is written $\mu(K)$. This is the meaning when a number field stands in the parentheses; it is a different symbol from $\mu_m$, whose subscript is a natural number.

The following hold. Here $K$ is a number field of degree $n$ and signature $(r, s)$.

1. (A finite cyclic group) $\mu(K)$ is finite, is a subgroup of $\mathcal{O}_K^{\times}$, and is cyclic. If $w = |\mu(K)|$, then $\mu(K) = \mu_w$.
2. (The number of elements) $w = |\mu(K)|$ is even. For a natural number $m$, we have $\omega_m \in K$ exactly when $m \mid w$.
3. (A criterion by absolute values)
   - (i) For $\alpha \in \mathcal{O}_K$, we have $\alpha \in \mu(K)$ exactly when $|\sigma(\alpha)| = 1$ for every $\sigma \in \operatorname{Emb}(K)$.
   - (ii) For $u, v \in \mathcal{O}_K^{\times}$, there is $\zeta \in \mu(K)$ with $u = \zeta v$ exactly when $|\sigma(u)| = |\sigma(v)|$ for every $\sigma \in \operatorname{Emb}(K)$.

   In (i) and (ii) the condition does not change if "for every $\sigma \in \operatorname{Emb}(K)$" is replaced by "for every term of a sequence $\sigma_1, \dots, \sigma_{r+s}$ of embeddings adapted to the signature".
4. (A restriction from the degree) If $m$ is a natural number and $\omega_m \in K$, then $\varphi(m) \mid n$. In particular $\varphi(|\mu(K)|)$ divides $n$.
5. (When there is a real embedding) If $r \ge 1$, then $\mu(K) = \{1, -1\}$. In particular $\mu(K) = \{1, -1\}$ if $n$ is odd.
6. (Degree $1$ or $2$) If $K = \iota(\mathbb{Q})$, then $\mu(K) = \{1, -1\}$. Let $d$ be a squarefree integer other than $1$ and let $K$ be the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$. Then $\mu(K)$ is $\mu_4$ if $d = -1$, $\mu_6$ if $d = -3$, and $\{1, -1\}$ for every other $d$. If $d < 0$, then $\mu(K) = \mathcal{O}_K^{\times}$.
7. (Images under embeddings) If $\sigma \in \operatorname{Emb}(K)$, then $\sigma(\mu(K)) = \mu(K)$ and $\mu(\sigma(K)) = \mu(K)$.
:::

## 직관

$1$의 거듭제곱근은 역수도 $1$의 거듭제곱근이므로 언제나 가역원입니다. 이것들은 가역원군 안에서 "크기가 없는" 부분입니다. 어느 매장으로 보내도 절댓값이 $1$이기 때문입니다. (3)은 거꾸로도 참이라고 말합니다. 정수환의 원소가 모든 매장에서 절댓값이 $1$이면 그것은 $1$의 거듭제곱근입니다. 그래서 가역원을 절댓값만으로 살펴보면 꼭 $\mu(K)$만큼의 정보를 잃습니다.

$\mu(K)$는 단위원 위에 고르게 놓인 점들입니다. 체의 곱셈군의 유한 부분군은 순환군이므로, 원소가 $w$개이면 $1$의 $w$제곱근 전체가 됩니다. $w \ge 3$이면 정$w$각형의 꼭짓점들이고, $w = 2$이면 $1$과 $-1$ 두 점입니다. $1$과 $-1$이 늘 들어 있으므로 $w$는 짝수입니다.

수체의 차수가 정해지면 들어올 수 있는 $1$의 거듭제곱근도 제한됩니다. $\omega_m$은 혼자서 차수가 $\varphi(m)$인 수체를 만들고, 그 차수가 $n$을 나누어야 하기 때문입니다. 실매장이 있으면 제한이 더 셉니다. 실수 가운데 $1$의 거듭제곱근은 $1$과 $-1$뿐입니다.

## 증명

:::idea
유한성과 (3)의 판정은 매장의 값이 유계인 대수적 정수에 관한 정리에서 나온다. 유한하다는 것을 알면 체의 곱셈군의 유한 부분군에 관한 정리로 순환군이고, 개수를 세어 $\mu_w$와 같음을 안다. 나머지는 이 등식과 매장의 성질에서 나온다.
:::

:::hint
$K$에 속하는 $1$의 거듭제곱근의 어느 매장의 값도 절댓값이 $1$이다. 이런 정수환의 원소는 몇 개일까?
:::

:::hint
(5)는 실매장 $\sigma$로 옮겨서 본다. 실수 $x$가 $x^m = 1$을 만족하면 $|x|$는 얼마인가?
:::

:::proof
매장의 값이 유계인 대수적 정수의 항목을 이 증명에서 "유계 항목"이라 한다.

**(1)** 유계 항목의 (3)에 의해 $\mu(K)$는 유한집합이다. $z \in \mu(K)$이면 수체의 정수환의 가역원의 (2)의 (i)에 의해 $z \in \mathcal{O}_K^{\times}$이다. $1 \in \mu(K)$이고, $z^k = 1$, $z'^l = 1$인 자연수 $k$, $l$이 있으면 $(zz')^{kl} = 1$, $(z^{-1})^k = 1$이므로 $zz'$, $z^{-1} \in \mu(K)$이다. 따라서 $\mu(K)$는 $\mathcal{O}_K^{\times}$의 부분군이고, $K^{\times}$의 유한 부분군이기도 하다. [[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군은 순환군이다]]의 (3)에 의해 $\mu(K)$는 순환군이고, 모든 원소 $z$가 $z^w = 1$을 만족한다. 곧 $\mu(K) \subseteq \mu_w$이다. 두 집합의 원소의 개수는 모두 $w$이므로(1 의 $n$제곱근의 (1)) $\mu(K) = \mu_w$이다.

**(2)** $(-1)^2 = 1$이므로 $-1 \in \mu(K) = \mu_w$이고 $(-1)^w = 1$이다. $w$가 홀수이면 $(-1)^w = -1 \ne 1$이므로 $w$는 짝수이다.

$\omega_m \in K$라 하자. $\omega_m^m = 1$이므로 $\omega_m \in \mu(K) = \mu_w$이고 $\omega_m^w = 1$이다. 1 의 $n$제곱근의 (1)과 (2)에 의해 $\omega_m^w = \omega_m^0$인 것은 정확히 $m \mid w$일 때이다. 거꾸로 $m \mid w$이면 $\omega_m^w = 1$이므로 $\omega_m \in \mu_w = \mu(K) \subseteq K$이다.

**(3)** (i)은 유계 항목의 (2)의 (가)와 (다)가 같은 조건이라는 것이다.

(ii) $\alpha = uv^{-1}$로 두면 $\alpha \in \mathcal{O}_K^{\times}$이고, 매장 $\sigma$마다 $|\sigma(\alpha)| = |\sigma(u)|\,|\sigma(v)|^{-1}$이다(수체의 매장의 (1)의 (i), 복소수의 절댓값의 (3), (4)). $u = \zeta v$인 $\zeta \in \mu(K)$가 있다는 것은 $\alpha \in \mu(K)$라는 것이고, (i)에 의해 이것은 모든 $\sigma$에서 $|\sigma(u)| = |\sigma(v)|$라는 것과 같다.

마지막 문장은 유계 항목의 (4)를 $\alpha$에 쓴 것이다.

**(4)** $M = \iota(\mathbb{Q})(\omega_m)$은 차수가 $\varphi(m)$인 수체이고(수체의 (6)의 (i)) $M \subseteq K$이다. 수체의 (5)의 (i)에 의해 $n = [K : M]\,\varphi(m)$이다. (2)에서 $m = w$로 두면 $\omega_w \in K$이므로 둘째 문장이 나온다.

**(5)** $r \ge 1$이라 하고 $\sigma$를 실매장이라 하자. $z \in \mu(K)$이고 $z^m = 1$($m$은 자연수)이라 하자. $\sigma(z) = \iota(x)$인 실수 $x$가 있고 $\iota(x^m) = \sigma(z^m) = 1$이므로 $x^m = 1$이다. 따라서 $|x|^m = 1 = 1^m$이고, $|x| = 1$이다([[power-of-a-real-number|실수의 거듭제곱]]의 (4)와 (6)의 (iii)). 곧 $x$는 $1$이거나 $-1$이고 $\sigma(z)$는 $\sigma(1)$이거나 $\sigma(-1)$이다. $\sigma$는 단사이므로 $z$는 $1$이거나 $-1$이다. $1$과 $-1$은 $\mu(K)$에 속한다.

$n$이 홀수이면 $r \ge 1$이다(매장의 유형과 판별식의 부호의 (1)의 (i)).

**(6)** $K = \iota(\mathbb{Q})$이면 $n = 1$이므로 (5)이다. $K = \iota(\mathbb{Q})(\sqrt{d})$라 하자. $d > 0$이면 유형이 $(2, 0)$이므로(매장의 유형과 판별식의 부호의 (5)) (5)에 의해 $\mu(K) = \{1, -1\}$이다. $d < 0$이면 $\mathcal{O}_K^{\times}$는 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 $\mathcal{O}_d^{\times}$이고(수체의 정수환의 가역원의 (4)), 그 항목의 (4)에 의해 다음과 같다. $d = -1$이면 $\{1, -1, i, -i\} = \mu_4$이다. $d = -3$이면 서로 다른 여섯 원소이고, 그 여섯은 $u^6 = 1$인 한 원소 $u$의 거듭제곱이므로 모두 $\mu_6$에 속한다. $|\mu_6| = 6$이므로 $\mathcal{O}_K^{\times} = \mu_6$이다. 그 밖의 $d < 0$에서는 $\{1, -1\}$이다. 어느 경우에나 $\mathcal{O}_K^{\times}$의 원소가 모두 $1$의 거듭제곱근이므로 (1)과 함께 $\mu(K) = \mathcal{O}_K^{\times}$이다.

**(7)** $z \in \mu(K) = \mu_w$이면 $\sigma(z)^w = \sigma(z^w) = 1$이므로 $\sigma(\mu(K)) \subseteq \mu_w$이다. $\sigma$는 단사이므로 $\sigma(\mu(K))$의 원소는 $w$개이고, 따라서 $\sigma(\mu(K)) = \mu_w = \mu(K)$이다. 이 집합은 $\sigma(K)$에 포함되므로 $\mu(K) \subseteq \mu(\sigma(K))$이다. $z' \in \mu(\sigma(K))$이고 $z'^m = 1$이면 $z' = \sigma(z)$인 $z \in K$가 있고 $\sigma(z^m) = 1 = \sigma(1)$에서 $z^m = 1$이다. 따라서 $z' \in \sigma(\mu(K)) = \mu(K)$이다.
:::

## 예시와 반례

:::example[차수로 후보를 줄이기]
차수가 $4$인 수체 $K$에 원소 $\omega_7$이 들 수 있을까요? (4)에 의해 $\varphi(7) = 6$이 $4$를 나누어야 하므로 들 수 없습니다. $\omega_5$는 $\varphi(5) = 4$이므로 막히지 않습니다. 실제로 $K = \iota(\mathbb{Q})(\omega_5)$가 그런 수체입니다. 이때 (2)에 의해 $w$는 $2$와 $5$로 나누어떨어지므로 $\mu(K)$에는 $\omega_{10}$도 들어 있습니다. $-\omega_5$를 생각해 보면 바로 알 수 있습니다.
:::

:::example[ω₈ 을 붙인 수체]
$K = \iota(\mathbb{Q})(\omega_8)$은 차수가 $\varphi(8) = 4$입니다. (2)에 의해 $8 \mid w$입니다. $w$가 $3$으로 나누어떨어지면 $\omega_{24} \in K$여서 $\varphi(24) = 8$이 $4$를 나누어야 하므로 모순입니다. $5$ 이상의 소수 $p$로 나누어떨어지면 $\omega_{8p} \in K$이고 $\varphi(8p) = 4(p - 1) > 4$이므로 역시 모순입니다. $16$으로 나누어떨어지면 $\varphi(16) = 8$에서 모순입니다. 따라서 $w = 8$이고 $\mu(K) = \mu_8$입니다.
:::

:::counterexample[실매장이 없는데 μ(K) 가 1 과 −1 뿐인 수체]
(5)의 역은 성립하지 않습니다. $K = \iota(\mathbb{Q})(\sqrt{-2})$는 유형이 $(0, 1)$이어서 실매장이 없지만, (6)에 의해 $\mu(K) = \{1, -1\}$입니다.
:::

:::counterexample[자신의 절댓값은 1 이지만 1의 거듭제곱근이 아닌 가역원]
(3)의 (i)에서 "모든 $\sigma$에서"를 "$i_K$에서"로 바꾸면 거짓입니다. $t = 1 - \sqrt{2}$로 두고 $X^2 - tX + 1$의 근 $\alpha$를 봅시다. $|t| < 2$이므로 두 근은 켤레인 복소수이고 곱이 $1$이어서 $|\alpha| = 1$입니다. $(X^2 - X + 1)^2 = 2X^2$을 정리하면 $\alpha$는 $X^4 - 2X^3 + X^2 - 2X + 1$의 근이므로 대수적 정수이고, $\alpha^{-1} = t - \alpha$도 대수적 정수입니다. $K = \iota(\mathbb{Q})(\alpha)$에는 $\sqrt{2} = 1 - \alpha - \alpha^{-1}$이 들어 있고, $\sigma(\sqrt{2}) = -\sqrt{2}$인 매장 $\sigma$가 있습니다. $\sigma(\alpha) + \sigma(\alpha)^{-1} = 1 + \sqrt{2} > 2$인데, 절댓값이 $1$인 복소수 $z$에서는 $z + z^{-1} = 2\operatorname{Re} z \le 2$입니다. 그래서 $|\sigma(\alpha)| \ne 1$이고 $\alpha$는 $1$의 거듭제곱근이 아닙니다.
:::

## 확인 질문

:::check[μ(K) 의 원소의 개수가 홀수일 수 있을까요?]
없습니다. 어느 수체에나 $-1$이 있고, $z$와 $-z$를 짝지으면 남는 원소가 없습니다. (2)의 증명은 같은 사실을 $(-1)^w = 1$로 말한 것입니다.
:::

:::check[차수가 10 인 수체에 원소 ω₉ 가 들 수 있을까요?]
없습니다. $\varphi(9) = 6$은 $10$을 나누지 않습니다. 차수가 $12$라면 (4)만으로는 막히지 않습니다. 그렇다고 차수가 $12$인 수체에 언제나 $\omega_9$가 드는 것은 아닙니다. 실매장이 있는 수체에는 (5)에 의해 들지 않습니다.
:::

:::check[두 가역원의 절댓값이 같으면 1의 거듭제곱근 배만큼만 다를까요?]
모든 매장의 값의 절댓값이 같아야 합니다. (3)의 (ii)가 그 조건입니다. 절댓값 하나만 같아서는 모자랍니다. '자신의 절댓값은 1 이지만 1의 거듭제곱근이 아닌 가역원'의 $\alpha$와 $1$은 절댓값이 같은 가역원이지만 비가 $1$의 거듭제곱근이 아닙니다.
:::
