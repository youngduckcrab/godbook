---
title: 아이디얼의 소거와 나눔
title_en: Cancellation and Divisibility of Ideals
aliases: [아이디얼의 소거법칙, 아이디얼이 아이디얼을 나눈다, 품으면 나눈다, to contain is to divide, cancellation of ideals]
kind: theorem
field: number-theory
msc: ["11R11", "11R04", "13F05"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 에서 영이 아닌 아이디얼은 곱에서 소거할 수 있다. 아이디얼 I 가 J 를 나눈다는 것을 J = IL 인 아이디얼 L 이 있다는 것으로 정의하면, 영이 아닌 I 에 대하여 I 가 J 를 나누는 것은 정확히 J ⊆ I 일 때이고 그 L 은 하나뿐이다. 둘 다 켤레 아이디얼과의 곱이 주 아이디얼이라는 것에서 나온다.
requires: [ring, integral-domain, ideal, ideal-generated-by-finitely-many-elements, product-of-ideals, complex-field, algebraic-integer, squarefree-integer-for-quadratic-fields, ring-of-integers-of-quadratic-field, norm-of-an-ideal-in-quadratic-ring, conjugate-ideal, ideal-generated-by-two-elements-in-quadratic-ring, product-with-conjugate-ideal]
proof: full
sources:
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Ideal arithmetic 절, Remark alg-NT/dedekind.tex:122–128, Definition :143–145와 그 뒤 :146–150"
    checked: original
    note: "122–128행의 Remark 는 원소 c 와 아이디얼 𝔞 에 대하여 c𝔞 = (c) · 𝔞 라고 적는다. 143–145행의 Definition 은 𝔞 ⊇ 𝔟 일 때 𝔞 가 𝔟 를 나눈다고 하고 𝔞 | 𝔟 로 쓴다. 곧 출처는 나눔을 포함으로 정의한다. 이 항목은 나눔을 J = IL 꼴로 정의하고, 출처의 정의와 같은 뜻임을 (3)으로 증명한다. 146–150행은 (3) 이 (15) 를 나눈다는 것과, ℤ[√−5] 에서 (3, 1 − √−5) 가 (3) 과 (1 − √−5) 를 나눈다는 것을 예로 든다. (3, 1 − √−5) 는 이 항목의 예시 'd = −5 에서 3 을 품는 아이디얼'의 I 의 켤레 아이디얼이고, 그 예시는 I 가 3𝒪_{−5} 를 나눈다는 것을 다룬다."
  - ref: stein-algebraic-number-theory
    loc: "3.1절 Dedekind Domains, Definition 3.1.9 와 그 뒤 문단, p.44; Theorem 3.1.8, p.44; 7.3절, Example 7.3.2, p.84; 20장 Exercises, 연습문제 21, p.204"
    checked: original
    note: "Definition 3.1.9 는 O_K 의 아이디얼 I, J 에 대하여 I ⊃ J 일 때 I 가 J 를 나눈다고 정의하고, 그 뒤 문단은 K = ℚ 에서 이것이 정수의 나눔과 같다는 것을 보인다. 연습문제 21 도 'p | I means that I ⊂ p' 라고 적는다. Theorem 3.1.8 은 분수 아이디얼이 곱셈으로 군을 이룬다는 것이고, 출처는 소거를 그 역원으로 한다(p.46 Theorem 3.1.11 의 증명의 'by Theorem 3.1.8 we can cancel I from both sides'). 이 항목은 분수 아이디얼과 역원을 쓰지 않고 켤레 아이디얼과의 곱으로 소거한다. Example 7.3.2 는 ℚ(i) 에서 2O_K = (1 + i)² 이라고 적고, 확인 질문 '$d = -1$에서 아이디얼 $(1 + i)$는 $2\\mathcal{O}_{-1}$을 나누는가?' 가 같은 등식에 이른다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 켤레 아이디얼과의 곱의 증명을 통독하고 출처 인용을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
$\iota$, 유리수를 복소수 자리에 쓰는 약속, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 아이디얼, 진아이디얼, 주 아이디얼 $\alpha\mathcal{O}_d$는 [[ideal|아이디얼]]의 것, 두 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것이다. 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것, 켤레 아이디얼 $\sigma_d(I)$는 [[conjugate-ideal|켤레 아이디얼]]의 것이고, $\gamma \in \mathcal{O}_d$와 $X \subseteq \mathcal{O}_d$에 대한 $\gamma X = \{\gamma x : x \in X\}$는 [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고, 아이디얼은 모두 $\mathcal{O}_d$의 아이디얼이다.

**정의.** 아이디얼 $I$, $J$에 대하여 $J = IL$인 아이디얼 $L$이 있을 때, **아이디얼 $I$가 아이디얼 $J$를 나눈다**(divides)고 한다. 이 관계에는 기호를 두지 않고 늘 낱말로 쓴다.

다음이 성립한다. 아래에서 $I$, $J$, $L$은 아이디얼이다.

1. (소거)
   - (i) $\gamma \in \mathcal{O}_d$이고 $\gamma \ne 0$이며 $X, Y \subseteq \mathcal{O}_d$가 $\gamma X = \gamma Y$를 만족하면 $X = Y$이다. 특히 $\gamma J = \gamma L$이면 $J = L$이다.
   - (ii) $I \ne \{0\}$이고 $IJ = IL$이면 $J = L$이다.
2. (품으면 나눈다) $I \ne \{0\}$이라 하자. $I$가 $J$를 나누는 것은 정확히 $J \subseteq I$일 때이다. 이때 $J = IL$인 아이디얼 $L$은 정확히 하나 있고, $n = [\mathcal{O}_d : I]$에 대하여 $\iota(n)L = \sigma_d(I)\,J$이다. 또
   - (i) $J \ne \{0\}$이면 $L \ne \{0\}$이다.
   - (ii) $L = \mathcal{O}_d$인 것은 정확히 $J = I$일 때이다.
   - (iii) $J \subseteq L$이다.
3. (영 아이디얼) $\{0\}$이 $J$를 나누는 것은 정확히 $J = \{0\}$일 때이다. 모든 아이디얼 $I$는 $\{0\}$을 나누고($\{0\} = I\{0\}$), $\mathcal{O}_d$는 모든 아이디얼 $J$를 나눈다($J = \mathcal{O}_d J$).
4. (곱과 나눔) $I$가 $J$를 나누고 $J$가 $L$을 나누면 $I$가 $L$을 나눈다. 또 $I$는 $IJ$를 나눈다.
:::

:::english
Notation is as in the entries on the ring of integers $\mathcal{O}_d$, ideals, products of ideals, the norm $[\mathcal{O}_d : I]$, conjugate ideals and $\gamma X = \{\gamma x : x \in X\}$.

**Definition.** An ideal $I$ **divides** an ideal $J$ if $J = IL$ for some ideal $L$. No symbol is used for this relation.

1. (Cancellation) (i) If $\gamma \ne 0$ and $\gamma X = \gamma Y$ for subsets $X$, $Y$, then $X = Y$. (ii) If $I \ne \{0\}$ and $IJ = IL$, then $J = L$.
2. (To contain is to divide) Let $I \ne \{0\}$. Then $I$ divides $J$ exactly when $J \subseteq I$. In that case the ideal $L$ with $J = IL$ is unique and satisfies $\iota(n)L = \sigma_d(I)J$ with $n = [\mathcal{O}_d : I]$. Moreover (i) $L \ne \{0\}$ if $J \ne \{0\}$; (ii) $L = \mathcal{O}_d$ exactly when $J = I$; (iii) $J \subseteq L$.
3. (The zero ideal) $\{0\}$ divides $J$ exactly when $J = \{0\}$. Every ideal divides $\{0\}$, and $\mathcal{O}_d$ divides every ideal.
4. (Transitivity) If $I$ divides $J$ and $J$ divides $L$, then $I$ divides $L$. Also $I$ divides $IJ$.
:::

## 직관

정수에서는 $a \ne 0$이고 $ab = ac$이면 $b = c$이고, $a$가 $b$를 나누는 것은 $b$가 $a$의 배수라는 것, 곧 $b\mathbb{Z} \subseteq a\mathbb{Z}$라는 것입니다. 아이디얼에서도 같은 두 성질이 성립하는데, 둘 다 열쇠는 [[product-with-conjugate-ideal|아이디얼과 그 켤레 아이디얼의 곱]]입니다. $I$에 $\sigma_d(I)$를 곱하면 정수 $n$으로 생성한 주 아이디얼이 되므로, 아이디얼 $I$를 곱하는 일은 "$\sigma_d(I)$를 곱한 뒤 $n$으로 나누면" 되돌릴 수 있습니다. 분수를 쓰지 않으려고, $n$으로 나누는 대신 $\iota(n)L = \sigma_d(I)J$를 만족하는 $L$을 집합으로 정합니다.

"품으면 나눈다"에서 포함의 방향이 거꾸로라는 데 주의합니다. 아이디얼이 클수록 나누는 쪽입니다. $\mathcal{O}_d$는 가장 큰 아이디얼이고 모든 아이디얼을 나누며, $\{0\}$은 가장 작은 아이디얼이고 모든 아이디얼이 나눕니다.

## 증명

:::idea
(1)의 (ii)는 양쪽에 $\sigma_d(I)$를 곱해 $\iota(n)J = \iota(n)L$로 만들고 (i)로 $\iota(n)$을 지운다. (2)의 $J \subseteq I$이면 나눈다는 쪽은 $\sigma_d(I)J \subseteq \sigma_d(I)I = \iota(n)\mathcal{O}_d$이므로 $\sigma_d(I)J$의 원소가 모두 $\iota(n)$의 배수라는 것에서 $L$을 만든다.
:::

:::hint
$L = \{y \in \mathcal{O}_d : \iota(n)y \in \sigma_d(I)J\}$로 두면 $\iota(n)L = \sigma_d(I)J$이고, 양쪽에 $I$를 곱하면 $\iota(n)(IL) = \iota(n)J$이다.
:::

:::proof
**쓰는 사실.** "곱의 (n)"은 [[product-of-ideals|아이디얼의 곱]]의 (n), "켤레 아이디얼의 (n)"은 [[conjugate-ideal|켤레 아이디얼]]의 (n), "두 원소의 (n)"은 [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 (n), "켤레와의 곱의 (n)"은 [[product-with-conjugate-ideal|아이디얼과 그 켤레 아이디얼의 곱]]의 (n), "노름의 (n)"은 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (n)이다. [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (1)에 의해 $\mathcal{O}_d$는 단위원을 갖는 가환환이고 정역이다. 두 원소의 (3)에 의해 원소 $\gamma$와 아이디얼 $K$에 대하여 $(\gamma\mathcal{O}_d)K = \gamma K$이고 이것은 아이디얼이다. 자연수 $n$에 대하여 $\iota(n) \ne 0$이다([[complex-field|복소수체]]의 (2)의 (i)).

**1의 증명.** (i) $x \in X$이면 $\gamma x \in \gamma X = \gamma Y$이므로 $\gamma x = \gamma y$인 $y \in Y$가 있다. $\gamma \ne 0$이므로 [[integral-domain|영인자와 정역]]의 (1)의 소거법칙에 의해 $x = y \in Y$이다. 따라서 $X \subseteq Y$이고, $X$와 $Y$를 바꾸어 같은 논법을 쓰면 $Y \subseteq X$이다.

(ii) $n = [\mathcal{O}_d : I]$로 두면 켤레와의 곱의 (1)에 의해 $\sigma_d(I)\,I = I\,\sigma_d(I) = \iota(n)\mathcal{O}_d$이다(곱의 (4)의 (i)). $IJ = IL$의 양쪽에 $\sigma_d(I)$를 곱하고 곱의 (4)의 (iii)을 쓰면 $\bigl(\sigma_d(I)\,I\bigr)J = \bigl(\sigma_d(I)\,I\bigr)L$이고, 두 원소의 (3)에 의해 이것은 $\iota(n)J = \iota(n)L$이다. $\iota(n) \ne 0$이므로 (i)에 의해 $J = L$이다.

**2의 증명.** $n = [\mathcal{O}_d : I]$로 둔다.

*나누면 품는다.* $J = IL$이면, $L \subseteq \mathcal{O}_d$이므로 곱의 (4)의 (v), (i), (iv)에 의해 $J = IL \subseteq I\mathcal{O}_d = I$이다.

*품으면 나눈다.* $J \subseteq I$라 하자. 켤레 아이디얼의 (1)에 의해 $\sigma_d(I)$는 아이디얼이고, 곱의 (4)의 (v)와 (i)에 의해
$$
\sigma_d(I)\,J \subseteq \sigma_d(I)\,I = \iota(n)\mathcal{O}_d
$$
이다. $L = \{y \in \mathcal{O}_d : \iota(n)y \in \sigma_d(I)J\}$로 둔다. $\sigma_d(I)J$는 곱의 (1)에 의해 아이디얼이므로, $0 \in L$이고 $y, y' \in L$, $r \in \mathcal{O}_d$이면 $\iota(n)(y - y') = \iota(n)y - \iota(n)y'$과 $\iota(n)(ry) = r(\iota(n)y)$가 $\sigma_d(I)J$에 들어 $y - y', ry \in L$이다. 따라서 [[ideal|아이디얼]]의 (1)의 판정법에 의해 $L$은 아이디얼이다.

$\iota(n)L = \sigma_d(I)J$이다. $\subseteq$는 $L$의 정의이다. $z \in \sigma_d(I)J$이면 위의 포함에 의해 $z = \iota(n)y$인 $y \in \mathcal{O}_d$가 있고, 그 $y$는 $L$에 들므로 $z \in \iota(n)L$이다.

이제 두 원소의 (3)과 곱의 (4)의 (i), (iii)에 의해
$$
\begin{aligned}
\iota(n)(IL) &= I\bigl(\iota(n)L\bigr) = I\bigl(\sigma_d(I)J\bigr) \\
&= \bigl(I\,\sigma_d(I)\bigr)J = \iota(n)J
\end{aligned}
$$
이다(첫 등호는 $(\iota(n)\mathcal{O}_d)(IL) = I\bigl((\iota(n)\mathcal{O}_d)L\bigr)$, 마지막 등호는 켤레와의 곱의 (1)). (1)의 (i)에 의해 $IL = J$이다. 따라서 $I$는 $J$를 나눈다.

*$L$은 하나뿐이다.* $J = IL = IL'$이면 (1)의 (ii)에 의해 $L = L'$이다. 위에서 만든 $L$이 그 하나이므로 $\iota(n)L = \sigma_d(I)J$이다.

(i) $L = \{0\}$이면 곱의 (4)의 (iv)에 의해 $J = I\{0\} = \{0\}$이다.

(ii) $L = \mathcal{O}_d$이면 $J = I\mathcal{O}_d = I$이다. 거꾸로 $J = I$이면 $J = I\mathcal{O}_d$이므로 $L$이 하나뿐이라는 것에 의해 $L = \mathcal{O}_d$이다.

(iii) 곱의 (4)의 (i)과 곱의 (1)의 $LI \subseteq L \cap I$에 의해 $J = IL = LI \subseteq L$이다.

**3의 증명.** 곱의 (4)의 (iv)와 (i)에 의해 모든 아이디얼 $L$에서 $\{0\}L = \{0\}$이므로, $\{0\}$이 $J$를 나누면 $J = \{0\}$이고, $\{0\} = \{0\}\{0\}$이므로 $\{0\}$은 $\{0\}$을 나눈다. $\{0\} = I\{0\}$과 $J = \mathcal{O}_d J$는 곱의 (4)의 (iv)와 (i)이다.

**4의 증명.** $J = IK$, $L = JK'$이면 곱의 (4)의 (iii)에 의해 $L = (IK)K' = I(KK')$이고 $KK'$은 곱의 (1)에 의해 아이디얼이다. $IJ$는 정의 그대로 $I$와 아이디얼 $J$의 곱이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −5 에서 3 을 품는 아이디얼]
$d = -5$에서 $I$를 아이디얼 $(3, 1 + \sqrt{-5})$라 합시다. 노름은 $n = 3$이고 $3 \in I$이므로 $J = 3\mathcal{O}_{-5} \subseteq I$입니다. (2)에 의해 $I$는 $J$를 나누고, $L$은 $3L = \sigma_{-5}(I) \cdot 3\mathcal{O}_{-5} = 3\,\sigma_{-5}(I)$에서 (1)의 (i)로 $L = \sigma_{-5}(I)$, 곧 아이디얼 $(3, 1 - \sqrt{-5})$입니다. 실제로 [[product-with-conjugate-ideal|아이디얼과 그 켤레 아이디얼의 곱]]에 의해 $I\,\sigma_{-5}(I) = 3\mathcal{O}_{-5}$입니다.
:::

:::counterexample[영 아이디얼을 지우는 소거]
(1)의 (ii)에서 $I \ne \{0\}$이 필요합니다. 모든 아이디얼 $J$에서 $\{0\}J = \{0\}$이므로 $\{0\}\,\mathcal{O}_d = \{0\}\{0\}$이지만 $\mathcal{O}_d \ne \{0\}$입니다. 같은 까닭으로 (2)의 "$L$은 하나뿐"도 $I = \{0\}$이면 성립하지 않습니다. $\{0\}$이 $\{0\}$을 나누게 하는 $L$은 아무 아이디얼이나 됩니다.
:::

## 확인 질문

:::check[$d = -1$에서 아이디얼 $(1 + i)$는 $2\mathcal{O}_{-1}$을 나누는가?]
나눕니다. $\mathcal{E}_{-1}$은 $1, i$이고 $2 = (1 + i)(1 - i)$이므로 $2 \in (1 + i)\mathcal{O}_{-1}$, 곧 $2\mathcal{O}_{-1} \subseteq (1 + i)\mathcal{O}_{-1}$이고 (2)에 의해 나눕니다. $1 - i = -i(1 + i)$이므로 $L$은 $(1 + i)\mathcal{O}_{-1}$ 자신이고, $2\mathcal{O}_{-1}$은 $(1+i)\mathcal{O}_{-1}$의 제곱입니다.
:::

:::check[$I$가 $J$를 나누고 $J \ne \{0\}$이면 두 아이디얼의 노름은 어떤 관계인가?]
$I$의 노름이 $J$의 노름을 나눕니다. $J \ne \{0\}$이면 (3)에 의해 $I \ne \{0\}$이므로 (2)에 의해 $J \subseteq I$이고, [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (4)에 의해 $[\mathcal{O}_d : I] \mid [\mathcal{O}_d : J]$입니다. 예컨대 $d = -1$에서 아이디얼 $(1 + i)$와 $2\mathcal{O}_{-1}$의 노름은 $2$와 $4$입니다.
:::
