---
title: 이차 수체의 정수환
title_en: Ring of Integers of a Quadratic Field
aliases: [ring of integers of a quadratic field, "𝒪_d", 이차 수체의 대수적 정수, 이차 정수환]
kind: definition
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: 이차 수체 ι(ℚ)(√d) 의 원소 가운데 대수적 정수인 것 전체를 정수환 𝒪_d 라 한다. 𝒪_d 는 1 을 포함하는 ℂ 의 부분환이라 정역이고, ι(ℚ) 와 만나는 부분은 정수를 옮긴 ι(ℤ) 이며, 켤레 σ_d 에 닫혀 있다. 그래서 정수환의 원소의 노름과 대각합은 정수이고, α 와 그 켤레의 곱은 노름을 옮긴 ι(Nm_d(α)) 이다.
requires: [rational-numbers-field, complex-field, ring-homomorphism, subring, integral-domain, field, subfield, polynomial-ring, evaluation-homomorphism, splitting-fields-in-complex-numbers, algebraic-integer, algebraic-integers-form-a-ring, rational-algebraic-integers, squarefree-integer-for-quadratic-fields, quadratic-field, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "2.3.2절 Number fields, rings of integers, and orders, Definition 2.3.13, p.30; Example 2.3.14, p.30; Lemma 2.3.19, p.32; 2.4절, Corollary 2.4.4 뒤 문단, p.34; Proposition 2.4.5 의 증명, p.35"
    checked: original
    note: "Definition 2.3.13 은 수체 K 의 정수환 O_K 를 정수 계수 모닉 다항식을 만족하는 K 의 원소 전체로 정의하고, Proposition 2.3.5 에 의해 환이라고 적는다. 이 항목의 정의는 그 정의를 이차 수체 ι(ℚ)(√d) 에서 쓴 것이고, (1)은 그 환 성질을 대수적 정수가 ℂ 의 부분환을 이룬다는 앞 강의의 정리로 얻은 것이다. Example 2.3.14 는 ℚ(i) 의 정수환이 ℤ[i] 라고 적는다. Lemma 2.3.19 는 O_K ∩ ℚ = ℤ 와 ℚO_K = K 를 진술하고, 앞의 것은 기약분수 a/b 에서 ℤ[a/b] 가 유한생성 가군이면 b = 1 이라는 논법으로 증명한다. 이 항목의 (2)는 그 앞의 것을 ι 로 옮겨 진술한 것이고, 증명은 앞 강의의 유리수인 대수적 정수의 항목으로 했다. Corollary 2.4.4 뒤 문단(p.34)은 대수적 정수의 합과 곱이 대수적 정수라는 것으로 원소의 노름과 대각합이 O_L 에 든다고 적고, Proposition 2.4.5 의 증명(p.35)은 'the norms of elements of O_K are integers' 를 쓴다. 이 항목의 (4)와 같은 내용이다."
  - ref: chen-napkin
    loc: "The ring of integers 장, The ring of integers 절, definition alg-NT/norm-trace.tex:252–257; Norms and traces 절, Proposition [Norms and traces are rational integers] alg-NT/norm-trace.tex:96–102; Algebraic integers 장, Algebraic numbers and algebraic integers 절, definition alg-NT/numfield.tex:108–116, remark :117–124, Proposition [Rational algebraic integers are rational integers] :143–157"
    checked: original
    note: "출처는 수체 K 의 정수환을 O_K = K ∩ ℤ̄ 로, 곧 K 의 대수적 정수 전체로 정의한다(norm-trace.tex 252–257행). 이 항목의 정의와 같은 꼴이다. 출처는 대수적 정수를 최소다항식의 계수가 정수인 수로 정의하고(numfield.tex 108–116행), 정수 계수 모닉 다항식의 근이기만 하면 된다는 것은 가우스 보조정리로 보일 수 있다고 덧붙인다(117–124행). 이 사이트의 대수적 정수는 정수 계수 모닉 다항식의 근으로 정의되어 있고, 이차 수체에서 두 정의가 같다는 것은 노름과 대각합에 의한 판정의 항목의 (3)이 보인다. numfield.tex 143–157행의 명제는 ℤ̄ ∩ ℚ = ℤ 를 유리근 정리로 증명한다. norm-trace.tex 96–102행의 명제는 정수환의 원소의 노름과 대각합이 정수라고 진술한다. 이 항목의 (4)와 같은 내용이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 출처 오기 주장을 원문과 대조했다"
updated: 2026-12-16
---

:::statement
복소수의 표기, $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다. 대수적 정수와 정수 $m$에서의 값이 $\iota(m)$인 함수 $\iota : \mathbb{Z} \to \mathbb{C}$, $f \in \mathbb{Z}[X]$의 $f^{\iota}$는 [[algebraic-integer|대수적 정수]]의 것이다. 부분환은 [[subring|부분환]], 정역은 [[integral-domain|정역]], 체는 [[field|가역원과 체]], 부분체는 [[subfield|부분체]], 환 준동형과 환 동형사상은 [[ring-homomorphism|환 준동형]]의 것이다. $\iota(\mathbb{Q})$와 환 동형사상 $\iota_{\mathbb{Q}} : \mathbb{Q} \to \iota(\mathbb{Q})$, $g \in \mathbb{Q}[X]$의 $g^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1), (2)의 것이다. $\sqrt{d}$, 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 유리수를 복소수 자리에 쓰는 약속은 [[quadratic-field|이차 수체]]의 것이고, 켤레 $\sigma_d$는 [[conjugation-on-quadratic-field|이차 수체의 켤레]], 노름 $\operatorname{Nm}_d$와 대각합 $\operatorname{Tr}_d$는 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 것이다. $\iota(\mathbb{Z}) = \{\iota(m) : m \in \mathbb{Z}\}$이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]).

**정의.** 이차 수체의 원소 가운데 대수적 정수인 것 전체의 집합
$$
\begin{aligned}
\mathcal{O}_d = \{&\alpha \in \iota(\mathbb{Q})(\sqrt{d}) : \\
&\alpha \text{는 대수적 정수}\}
\end{aligned}
$$
을 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$의 **정수환**(ring of integers)이라 한다. $\mathcal{O}_d$는 늘 아래첨자 $d$와 함께 쓴다.

다음이 성립한다.

1. (부분환과 정역) $\mathcal{O}_d$는 $\mathbb{C}$의 부분환이고 $\iota(\mathbb{Q})(\sqrt{d})$의 부분환이며, $0$과 $1$을 포함한다. 이 부분환으로 본 $\mathcal{O}_d$는 단위원 $1$을 갖는 가환환이고 정역이다. 특히 $\alpha, \beta \in \mathcal{O}_d$이면 $\alpha + \beta$, $\alpha\beta$, $-\alpha$, $\alpha - \beta$가 $\mathcal{O}_d$에 속하고, $0$ 이상인 정수 $k$와 정수 $c$에 대하여 $\alpha^k$와 $\iota(c)\,\alpha$도 $\mathcal{O}_d$에 속한다.
2. (유리수인 원소) $\iota(\mathbb{Z}) \subseteq \mathcal{O}_d$이고
   $$
   \mathcal{O}_d \cap \iota(\mathbb{Q}) = \iota(\mathbb{Z})
   $$
   이다. 곧 유리수 $q$에 대하여 $\iota(q) \in \mathcal{O}_d$인 것은 정확히 $q$가 정수일 때이다.
3. (켤레) $\alpha \in \iota(\mathbb{Q})(\sqrt{d})$에 대하여 $\alpha \in \mathcal{O}_d$인 것은 정확히 $\sigma_d(\alpha) \in \mathcal{O}_d$일 때이다. 더 자세히, $f \in \mathbb{Z}[X]$이고 $f^{\iota}(\alpha) = 0$이면 $f^{\iota}(\sigma_d(\alpha)) = 0$이다. 따라서 $\sigma_d(\mathcal{O}_d) = \mathcal{O}_d$이고, $\beta \in \mathcal{O}_d$에서의 값이 $\sigma_d(\beta)$인 함수 $\mathcal{O}_d \to \mathcal{O}_d$는 전단사인 환 동형사상이다.
4. (노름과 대각합은 정수) $\alpha \in \mathcal{O}_d$이면 $\operatorname{Nm}_d(\alpha)$와 $\operatorname{Tr}_d(\alpha)$는 정수이다. 곧 $\alpha\,\sigma_d(\alpha)$와 $\alpha + \sigma_d(\alpha)$는 $\iota(\mathbb{Z})$의 원소이다.
5. (노름을 옮긴 원소) $\alpha \in \mathcal{O}_d$이면 $\sigma_d(\alpha) \in \mathcal{O}_d$이고
   $$
   \alpha\,\sigma_d(\alpha) = \iota\bigl(\operatorname{Nm}_d(\alpha)\bigr)
   $$
   이다. 곧 $\iota(\operatorname{Nm}_d(\alpha))$는 $\alpha$에 $\mathcal{O}_d$의 원소를 곱한 것이다.
:::

:::english
Complex numbers, $\iota$ and the convention for real numbers are as in the entry on the complex field. Algebraic integers, the function $\iota : \mathbb{Z} \to \mathbb{C}$ with value $\iota(m)$ at an integer $m$, and $f^{\iota}$ for $f \in \mathbb{Z}[X]$ are as in the entry on algebraic integers. Subrings, integral domains, fields, subfields, ring homomorphisms and ring isomorphisms are as in the respective entries. $\iota(\mathbb{Q})$, the ring isomorphism $\iota_{\mathbb{Q}} : \mathbb{Q} \to \iota(\mathbb{Q})$ and $g^{\iota}$ for $g \in \mathbb{Q}[X]$ are as in (1), (2) of the entry on splitting fields in $\mathbb{C}$. $\sqrt{d}$, the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$ with the convention for rational numbers, the conjugation $\sigma_d$, the norm $\operatorname{Nm}_d$ and the trace $\operatorname{Tr}_d$ are as in the entries of unit 1. We write $\iota(\mathbb{Z}) = \{\iota(m) : m \in \mathbb{Z}\}$.

**Setting.** $d$ is a squarefree integer other than $1$.

**Definition.** The set
$$
\begin{aligned}
\mathcal{O}_d = \{&\alpha \in \iota(\mathbb{Q})(\sqrt{d}) : \\
&\alpha \text{ is an algebraic integer}\}
\end{aligned}
$$
of the elements of the quadratic field that are algebraic integers is called the **ring of integers** of $\iota(\mathbb{Q})(\sqrt{d})$. We always write $\mathcal{O}_d$ with the subscript $d$.

The following hold.

1. (Subring and domain) $\mathcal{O}_d$ is a subring of $\mathbb{C}$ and of $\iota(\mathbb{Q})(\sqrt{d})$, and it contains $0$ and $1$. As this subring, $\mathcal{O}_d$ is a commutative ring with identity $1$ and an integral domain. In particular, if $\alpha, \beta \in \mathcal{O}_d$, then $\alpha + \beta$, $\alpha\beta$, $-\alpha$ and $\alpha - \beta$ lie in $\mathcal{O}_d$, and so do $\alpha^k$ and $\iota(c)\,\alpha$ for every integer $k \ge 0$ and every integer $c$.
2. (Rational elements) $\iota(\mathbb{Z}) \subseteq \mathcal{O}_d$ and
   $$
   \mathcal{O}_d \cap \iota(\mathbb{Q}) = \iota(\mathbb{Z}).
   $$
   That is, for a rational number $q$, $\iota(q) \in \mathcal{O}_d$ exactly when $q$ is an integer.
3. (Conjugation) For $\alpha \in \iota(\mathbb{Q})(\sqrt{d})$, $\alpha \in \mathcal{O}_d$ exactly when $\sigma_d(\alpha) \in \mathcal{O}_d$. More precisely, if $f \in \mathbb{Z}[X]$ and $f^{\iota}(\alpha) = 0$, then $f^{\iota}(\sigma_d(\alpha)) = 0$. Hence $\sigma_d(\mathcal{O}_d) = \mathcal{O}_d$, and the function $\mathcal{O}_d \to \mathcal{O}_d$ with value $\sigma_d(\beta)$ at $\beta \in \mathcal{O}_d$ is a bijective ring isomorphism.
4. (Norm and trace are integers) If $\alpha \in \mathcal{O}_d$, then $\operatorname{Nm}_d(\alpha)$ and $\operatorname{Tr}_d(\alpha)$ are integers. That is, $\alpha\,\sigma_d(\alpha)$ and $\alpha + \sigma_d(\alpha)$ are elements of $\iota(\mathbb{Z})$.
5. (The image of the norm) If $\alpha \in \mathcal{O}_d$, then $\sigma_d(\alpha) \in \mathcal{O}_d$ and
   $$
   \alpha\,\sigma_d(\alpha) = \iota\bigl(\operatorname{Nm}_d(\alpha)\bigr).
   $$
   That is, $\iota(\operatorname{Nm}_d(\alpha))$ is $\alpha$ times an element of $\mathcal{O}_d$.
:::

## 직관

정수 $\mathbb{Z}$가 유리수 $\mathbb{Q}$ 안에서 하는 일을 이차 수체 안에서 맡는 것이 $\mathcal{O}_d$입니다. 유리수 가운데 정수 계수 모닉 다항식의 근이 되는 것은 정확히 정수이므로((2)), "대수적 정수인 원소"라는 조건은 $\iota(\mathbb{Q})$에서는 옛 정수를 그대로 돌려줍니다. 그래서 새 정의가 옛 정의를 넓힌 것이 됩니다.

이 조건은 켤레를 바꿔 넣어도 그대로입니다((3)). 정수 계수 다항식은 계수가 유리수라 $\sigma_d$가 계수를 건드리지 않기 때문입니다. 그 결과 $\alpha$와 $\sigma_d(\alpha)$의 합과 곱도 정수환에 들고, 그것이 유리수이므로 정수가 됩니다((4)). 다만 이 비유는 "정수환의 원소는 $x + y\sqrt{d}$에서 $x$, $y$가 정수인 것"으로까지 이어지지 않습니다. $d = 5$의 $\frac{1}{2} + \frac{1}{2}\sqrt{5}$처럼 $x$, $y$가 정수가 아닌 원소도 정수환에 들 수 있고, 그 정확한 꼴은 정수환의 꼴의 항목에서 정합니다.

## 증명

:::idea
대수적 정수 전체는 $\mathbb{C}$의 부분환이고 이차 수체도 그렇다. 정수환은 둘의 교집합이다. 켤레는 정수 계수 다항식의 값을 지키므로 대수적 정수를 대수적 정수로 보낸다. 노름과 대각합은 정수환에 드는 유리수이므로 정수이다.
:::

:::hint
(3)은 이차 수체의 켤레의 (3)을 정수 계수 다항식에 쓴다. 대수적 정수의 항목의 $f^{\iota}$와 ℂ 안의 분해체의 $g^{\iota}$가 같은 다항식이라는 것을 먼저 확인한다.
:::

:::hint
(4)는 $\alpha\,\sigma_d(\alpha)$가 $\mathcal{O}_d$에도 $\iota(\mathbb{Q})$에도 속한다는 것과 (2)로 얻는다.
:::

:::proof
$E = \iota(\mathbb{Q})(\sqrt{d})$로, 대수적 정수 전체의 집합을 $A$로 쓰자(이 증명 안에서만 쓰는 이름). 그러면 $\mathcal{O}_d = E \cap A$이다.

**(1)** [[algebraic-integers-form-a-ring|대수적 정수는 환을 이룬다]]의 (2)에 의해 $A$는 $\mathbb{C}$의 부분환이고 $1 \in A$이다. [[quadratic-field|이차 수체]]의 정의에 의해 $E$는 $\mathbb{C}$의 부분체이므로 [[subfield|부분체]]의 정의에 의해 $\mathbb{C}$의 부분환이고 $1 \in E$이다. [[subring|부분환]]의 (3)의 (iv)에 의해 $\mathcal{O}_d = E \cap A$는 $\mathbb{C}$의 부분환이고, $1 \in \mathcal{O}_d$이며, 부분환의 (1)에 의해 $0 \in \mathcal{O}_d$이다. $\mathcal{O}_d \subseteq E$이므로 부분환의 (3)의 (iii)에 의해 $\mathcal{O}_d$는 $E$의 부분환이다. $\mathbb{C}$는 가환환이므로 부분환의 (3)의 (ii)에 의해 $\mathcal{O}_d$는 가환환이고, (5)의 (i)에 의해 단위원 $1$을 갖는 환이다. [[field|가역원과 체]]의 (3)에 의해 체 $\mathbb{C}$는 정역이므로, [[integral-domain|정역]]의 (4)에 의해 $1$을 포함하는 그 부분환 $\mathcal{O}_d$는 정역이다.

$\alpha, \beta \in \mathcal{O}_d$이면 $\mathcal{O}_d$가 부분환이므로 $\alpha + \beta$, $\alpha\beta \in \mathcal{O}_d$이고, 부분환의 (1)에 의해 $-\alpha$, $\alpha - \beta \in \mathcal{O}_d$이다. 대수적 정수는 환을 이룬다의 (3)에 의해 $\alpha^k$와 $\iota(c)\,\alpha$는 $A$에 속한다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)을 $\mathbb{C}$의 부분체 $E$에 쓰면 $\iota(c) \in E$이고, $E$는 체이므로 둘은 $E$에도 속한다. 따라서 $\mathcal{O}_d$에 속한다.

**(2)** 정수 $m$에 대하여 [[algebraic-integer|대수적 정수]]의 (5)의 (i)에 의해 $\iota(m) \in A$이다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)을 $\mathbb{C}$의 부분체 $E$에 쓰면 $\iota(m) \in \iota(\mathbb{Q}) \subseteq E$이다. 따라서 $\iota(\mathbb{Z}) \subseteq \mathcal{O}_d$이다. $\iota(\mathbb{Q}) \subseteq E$이므로 $\mathcal{O}_d \cap \iota(\mathbb{Q}) = A \cap \iota(\mathbb{Q})$이고, [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)에 의해 이것은 $\iota(\mathbb{Z})$이다. 유리수 $q$에 대하여 $\iota(q) \in \mathcal{O}_d$이면 $\iota(q) = \iota(m)$인 정수 $m$이 있고, ℂ 안의 분해체의 (1)의 (ii)에 의해 $\iota_{\mathbb{Q}}$는 단사이므로 $q = m$은 정수이다. 거꾸로 $q$가 정수이면 위에서 $\iota(q) \in \mathcal{O}_d$이다.

**(3)** $f \in \mathbb{Z}[X]$이고 $f^{\iota}(\alpha) = 0$이라 하자. 대수적 정수의 항목의 정수를 옮기는 문단에 의해 $f^{\iota}$는 $f$를 $\mathbb{R}[X]$의 원소로 보고 $\iota : \mathbb{R} \to \mathbb{C}$로 옮긴 다항식이다. [[rational-numbers-field|유리수체]]의 (4)에 의해 $f \in \mathbb{Q}[X]$이고, ℂ 안의 분해체의 (2)의 $g^{\iota}$도 $g$를 $\mathbb{R}[X]$의 원소로 보고 $\iota$로 옮긴 다항식이므로, 두 쪽의 $f^{\iota}$는 같은 다항식이다. [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 (3)에 의해
$$
f^{\iota}\bigl(\sigma_d(\alpha)\bigr) = \sigma_d\bigl(f^{\iota}(\alpha)\bigr) = \sigma_d(0) = 0
$$
이다. 마지막 등호는 켤레의 (1)의 (iii)이다.

$\alpha \in \mathcal{O}_d$이면 $f^{\iota}(\alpha) = 0$인 모닉 $f \in \mathbb{Z}[X]$가 있고, 위에 의해 $f^{\iota}(\sigma_d(\alpha)) = 0$이므로 $\sigma_d(\alpha)$는 대수적 정수이며 $\sigma_d(\alpha) \in E$이다. 따라서 $\sigma_d(\alpha) \in \mathcal{O}_d$이다. 거꾸로 $\sigma_d(\alpha) \in \mathcal{O}_d$이면 방금의 것을 $\sigma_d(\alpha)$에 쓰고 켤레의 (1)의 (i)의 $\sigma_d(\sigma_d(\alpha)) = \alpha$를 쓰면 $\alpha \in \mathcal{O}_d$이다.

따라서 $\sigma_d(\mathcal{O}_d) \subseteq \mathcal{O}_d$이고, $\beta \in \mathcal{O}_d$이면 $\sigma_d(\beta) \in \mathcal{O}_d$이며 $\beta = \sigma_d(\sigma_d(\beta)) \in \sigma_d(\mathcal{O}_d)$이므로 $\sigma_d(\mathcal{O}_d) = \mathcal{O}_d$이다. $\mathcal{O}_d$로 제한한 함수는 켤레의 (1)의 (i)에 의해 합과 곱과 $1$을 지키고, 자기 자신과 합성하면 항등함수이므로 전단사이다.

**(4)** $\alpha \in \mathcal{O}_d$이면 (3)에 의해 $\sigma_d(\alpha) \in \mathcal{O}_d$이고, (1)에 의해 $\alpha\,\sigma_d(\alpha)$와 $\alpha + \sigma_d(\alpha)$는 $\mathcal{O}_d$에 속한다. [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 둘은 $\iota(\mathbb{Q})$에도 속하므로, (2)에 의해 $\iota(\mathbb{Z})$의 원소이다. 노름의 정의에 의해 $\iota(\operatorname{Nm}_d(\alpha)) = \alpha\,\sigma_d(\alpha)$이므로 (2)의 마지막 문장에 의해 $\operatorname{Nm}_d(\alpha)$는 정수이다. 대각합도 같다.

**(5)** $\sigma_d(\alpha) \in \mathcal{O}_d$는 (3)이고, 등식은 노름의 정의이다. $\blacksquare$
:::

## 예시와 반례

:::example[가우스 정수는 d = −1 의 정수환에 든다]
$d = -1$이면 [[quadratic-field|이차 수체]]의 (5)에 의해 $\sqrt{-1} = i$입니다. 정수 $a$, $b$에 대하여 $a + bi$는 $X^2 - 2aX + (a^2 + b^2)$의 근입니다. 실제로 $(a + bi)^2 = (a^2 - b^2) + 2abi$이므로
$$
\begin{aligned}
&(a + bi)^2 - 2a(a + bi) + (a^2 + b^2) \\
&\quad = (a^2 - b^2 - 2a^2 + a^2 + b^2) \\
&\qquad + (2ab - 2ab)i = 0
\end{aligned}
$$
입니다. 이 다항식은 정수 계수 모닉이므로 모든 가우스 정수는 $\mathcal{O}_{-1}$에 듭니다. 거꾸로 $\mathcal{O}_{-1}$의 원소가 모두 가우스 정수라는 것은 정수환의 꼴의 항목에서 봅니다.
:::

:::counterexample[이차 수체의 원소라고 모두 정수환에 들지는 않는다]
$\iota(\tfrac{1}{2})$는 모든 이차 수체에 들지만, $\tfrac{1}{2}$이 정수가 아니므로 (2)에 의해 $\mathcal{O}_d$에 들지 않습니다. 유리수가 아닌 원소로는 $d = 2$의 $\tfrac{1}{2}\sqrt{2}$가 있습니다. $\operatorname{Nm}_2(\tfrac{1}{2}\sqrt{2}) = 0 - 2 \cdot \tfrac{1}{4} = -\tfrac{1}{2}$이 정수가 아니므로 (4)에 의해 $\tfrac{1}{2}\sqrt{2} \notin \mathcal{O}_2$입니다.
:::

## 확인 질문

:::check[$\mathcal{O}_d$의 원소 $\alpha$에 대하여 $\operatorname{Tr}_d(\alpha^2)$는 정수인가?]
그렇습니다. (1)에 의해 $\alpha^2 \in \mathcal{O}_d$이므로 (4)에 의해 $\operatorname{Tr}_d(\alpha^2)$는 정수입니다. 노름과 대각합의 (4)의 $\alpha^2 = \operatorname{Tr}_d(\alpha)\alpha - \operatorname{Nm}_d(\alpha)$에서 $\operatorname{Tr}_d(\alpha^2) = \operatorname{Tr}_d(\alpha)^2 - 2\operatorname{Nm}_d(\alpha)$로 직접 확인할 수도 있습니다.
:::

:::check[$\alpha \in \mathcal{O}_d$가 $0$이 아니고 $\operatorname{Nm}_d(\alpha) = \pm 1$이면 $\alpha^{-1}$은 $\mathcal{O}_d$에 드는가?]
듭니다. 노름과 대각합의 (2)의 (iii)에 의해 $\alpha^{-1} = \operatorname{Nm}_d(\alpha)^{-1}\sigma_d(\alpha) = \pm\sigma_d(\alpha)$이고, (3)에 의해 $\sigma_d(\alpha) \in \mathcal{O}_d$이며 (1)에 의해 그 부호를 바꾼 것도 $\mathcal{O}_d$에 듭니다.
:::
