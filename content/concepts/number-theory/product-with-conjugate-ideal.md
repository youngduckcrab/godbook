---
title: 아이디얼과 그 켤레 아이디얼의 곱
title_en: Product of an Ideal and Its Conjugate
aliases: [아이디얼과 켤레 아이디얼의 곱, I σ(I) = ι(n)𝒪_d, product of an ideal and its conjugate ideal]
kind: theorem
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: "이차 수체의 정수환 𝒪_d 의 영이 아닌 아이디얼 I 와 그 켤레 아이디얼 σ_d(I) 의 곱은 I 의 노름 n = [𝒪_d : I] 를 옮긴 ι(n) 로 생성한 주 아이디얼이다. 그런 자연수는 n 하나뿐이고, ι(n) 은 I 와 σ_d(I) 에 든다. 증명은 I 를 표준 기저의 c 와 원시 부분 J 로 I = ι(c)J 라 쓰고, J 에 내용 보조정리를 쓴다."
requires: [divisibility, prime-number, ring, integral-domain, ideal, ideal-generated-by-finitely-many-elements, product-of-ideals, complex-field, algebraic-integer, squarefree-integer-for-quadratic-fields, quadratic-field, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, quadratic-integer-ring-as-lattice, content-lemma-for-quadratic-ideals, ideals-of-quadratic-integer-ring-are-lattices, norm-of-an-ideal-in-quadratic-ring, conjugate-ideal, ideal-generated-by-two-elements-in-quadratic-ring, ideal-norm-of-principal-ideal]
proof: full
sources:
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, Lemma [Ideals divide their norms] alg-NT/classgrp.tex:753–765, 그 뒤 문단 :767–770; Unique factorization (finally!) 장, The factoring algorithm 절, alg-NT/dedekind.tex:404–417, 계산 :438–449"
    checked: original
    note: "classgrp.tex 753–765행의 보조정리는 아이디얼 𝔟 의 노름 n 에 대하여 𝔟 가 (n) 을 나눈다는 것, 곧 (n) ⊆ 𝔟 를 진술하고, 𝒪_K/𝔟 에 라그랑주 정리를 써서 증명한다. 이 항목의 (2)의 ι(n) ∈ I 가 그 진술이다. 767–770행은 K/ℚ 가 갈루아 확대이면 갈루아 군의 원소 σ 에 대한 σ(𝔟) 들의 곱이 (n) 이라고 적고, 그 증명은 적지 않는다. 이차 수체에서 그 곱은 I σ_d(I) 이고, 이 항목의 (1)이 그 등식이다. dedekind.tex 404–417행의 예는 ℤ[√−5] 에서 𝔮_1 = (1 + √−5, 3), 𝔮_2 = (1 − √−5, 3) 을 두고 438–449행에서 𝔮_1𝔮_2 = (3) 을 생성원의 곱으로 계산한다. 𝔮_2 는 𝔮_1 의 켤레 아이디얼이고 𝔮_1 의 노름은 3 이므로, 이것은 (1)을 d = −5 와 𝔮_1 에 쓴 경우이다(예시 'd = −5 에서 아이디얼 (3, 1 + √−5)')."
  - ref: stein-algebraic-number-theory
    loc: "6.3절, Definition 6.3.2, Lemma 6.3.3, Proposition 6.3.4, p.75; 9.2절, Theorem 9.2.2 의 증명의 식 (9.2.1), p.101"
    checked: original
    note: "Definition 6.3.2 는 아이디얼의 노름을 Norm(I) = [O_K : I] 로 정의하고, 정수 아이디얼이면 #(O_K/I) 라고 적는다. 이 항목의 n 이 그것이다. Proposition 6.3.4 의 노름의 곱셈성은 중국인의 나머지 정리와 소 아이디얼의 거듭제곱의 몫으로 증명된다. 이 항목은 곱셈성을 쓰지 않고, 곱셈성은 이 항목의 (1)에서 나온다. 식 (9.2.1)은 갈루아 확대에서 Gal(K/ℚ) 의 원소 σ 에 대한 (σ(a))O_K 의 곱을 (Norm_{K/ℚ}(a))O_K 로 쓰고, 확인 질문 '$I$가 주 아이디얼 $\\alpha\\mathcal{O}_d$이면 (1)은 무엇을 말하는가?' 는 이차 수체에서 같은 등식이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 켤레 아이디얼과의 곱의 증명을 통독하고 출처 인용을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
$\iota$, $\iota(\mathbb{Z})$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 표준 정수 기저 $\mathcal{E}_d$와 좌표벡터 $[\beta]_{\mathcal{E}_d}$는 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 것이다. 아이디얼과 주 아이디얼 $\alpha\mathcal{O}_d$는 [[ideal|아이디얼]]의 것, 두 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것이다. 아이디얼의 표준 기저 $(a, b, c)$는 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 것, 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것, 켤레 아이디얼 $\sigma_d(I)$는 [[conjugate-ideal|켤레 아이디얼]]의 것이고, 아이디얼 $(\alpha, \beta)$와 $\gamma I = \{\gamma x : x \in I\}$는 [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고, $I$는 $\{0\}$이 아닌 $\mathcal{O}_d$의 아이디얼이며, $n = [\mathcal{O}_d : I]$이다.

1. (켤레와의 곱)
   $$
   I\,\sigma_d(I) = \iota(n)\,\mathcal{O}_d
   $$
   이다. 또 자연수 $m$에 대하여 $I\,\sigma_d(I) = \iota(m)\mathcal{O}_d$인 것은 정확히 $m = n$일 때이다.
2. (노름은 아이디얼에 든다) $\iota(n) \in I\,\sigma_d(I)$이고 $I\,\sigma_d(I) \subseteq I \cap \sigma_d(I)$이다. 따라서 $\iota(n) \in I$이고 $\iota(n) \in \sigma_d(I)$이며, $\iota(n)\mathcal{O}_d \subseteq I$이다.
3. (원시 부분) $I$의 표준 기저가 $(a, b, c)$이고 $a = ca'$, $b = cb'$인 정수 $a'$, $b'$을 두자. $[\beta']_{\mathcal{E}_d} = (b', 1)$인 $\beta' \in \mathcal{O}_d$에 대하여 $J$를 아이디얼 $(\iota(a'), \beta')$라 하면, $J$의 표준 기저는 $(a', b', 1)$이고 $I = \iota(c)J$이며
   $$
   \begin{aligned}
   J\,\sigma_d(J) &= \iota(a')\,\mathcal{O}_d, \\
   n &= ac = c^2 a'
   \end{aligned}
   $$
   이다.
:::

:::english
Notation is as in the entries on the ring of integers $\mathcal{O}_d$, the standard integral basis $\mathcal{E}_d$, ideals and their products, the standard basis $(a, b, c)$ of an ideal, the norm $[\mathcal{O}_d : I]$ of an ideal, conjugate ideals $\sigma_d(I)$, and the ideal $(\alpha, \beta) = \alpha\mathcal{O}_d + \beta\mathcal{O}_d$.

**Setting.** $d$ is a squarefree integer other than $1$, $I$ is a nonzero ideal of $\mathcal{O}_d$, and $n = [\mathcal{O}_d : I]$.

1. (Product with the conjugate) $I\sigma_d(I) = \iota(n)\mathcal{O}_d$. For a positive integer $m$, $I\sigma_d(I) = \iota(m)\mathcal{O}_d$ exactly when $m = n$.
2. (The norm lies in the ideal) $\iota(n) \in I\sigma_d(I) \subseteq I \cap \sigma_d(I)$. Hence $\iota(n) \in I$, $\iota(n) \in \sigma_d(I)$ and $\iota(n)\mathcal{O}_d \subseteq I$.
3. (Primitive part) Let $(a, b, c)$ be the standard basis of $I$, write $a = ca'$, $b = cb'$, and let $J$ be the ideal $(\iota(a'), \beta')$ with $[\beta']_{\mathcal{E}_d} = (b', 1)$. Then $J$ has standard basis $(a', b', 1)$, $I = \iota(c)J$, $J\sigma_d(J) = \iota(a')\mathcal{O}_d$, and $n = ac = c^2a'$.
:::

## 직관

원소 하나에서는 $\alpha\,\sigma_d(\alpha)$가 노름을 옮긴 정수입니다. 이 정리는 같은 일이 아이디얼에서도 일어난다는 것입니다. 아이디얼에 그 켤레 아이디얼을 곱하면 정수 하나로 생성한 주 아이디얼이 되고, 그 정수는 원소의 노름 대신 아이디얼의 노름입니다. $I$가 주 아이디얼 $\alpha\mathcal{O}_d$이면 아이디얼의 노름은 $|\operatorname{Nm}_d(\alpha)|$이므로 두 이야기가 겹칩니다.

증명의 무게는 [[content-lemma-for-quadratic-ideals|내용 보조정리]]에 있습니다. 아이디얼을 표준 기저로 보면 $I$는 자연수 $c$배와, 둘째 좌표가 $1$인 원소를 생성원으로 갖는 아이디얼 $J$로 나뉩니다. $J$의 두 생성원은 내용 보조정리의 (3)이 다루는 꼴 그대로이므로 $J\,\sigma_d(J)$가 바로 나오고, $c$는 양쪽에 한 번씩 붙어 $c^2$이 됩니다. 정수환 전체가 필요하다는 점은 내용 보조정리 안에 들어 있습니다.

## 증명

:::idea
표준 기저로 $I = \iota(c)J$라 쓰고, $J$의 생성원 $\iota(a')$, $\beta'$에 내용 보조정리의 (3)을 써서 $J\,\sigma_d(J) = \iota(a')\mathcal{O}_d$를 얻는다. $\sigma_d(I) = \iota(c)\sigma_d(J)$이므로 곱은 $\iota(c^2a')\mathcal{O}_d$이고, $c^2a' = ac$는 노름이다.
:::

:::hint
아이디얼의 ℤ-기저의 (2)의 (iii)을 $J$에 쓰면 $a' \mid \operatorname{Nm}_d(\beta')$이다.
:::

:::proof
**쓰는 사실.** "격자의 (n)"은 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (n), "노름의 (n)"은 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (n), "켤레 아이디얼의 (n)"은 [[conjugate-ideal|켤레 아이디얼]]의 (n), "두 원소의 (n)"은 [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 (n), "곱의 (n)"은 [[product-of-ideals|아이디얼의 곱]]의 (n)이다. [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (1)에 의해 $\mathcal{O}_d$는 단위원을 갖는 가환환이므로 아이디얼과 곱의 항목을 쓸 수 있다. $\iota$가 정수의 곱을 지킨다는 것은 [[complex-field|복소수체]]의 (2)이다.

**3의 증명.** 격자의 (3)에 의해 $I$의 표준 기저 $(a, b, c)$가 하나 있고 그 (i)에 의해 $c \mid a$, $c \mid b$이므로 $a'$, $b'$이 정해진다. $a > 0$, $c > 0$이므로 $a' > 0$이다. 격자의 (5)에 의해 표준 기저가 $(a', b', 1)$인 아이디얼이 있고, 그것을 $J_0$이라 하면 $I = \iota(c)J_0$이다. 표준 기저의 정의에 의해 열 $\iota(a')$, $\beta'$은 $J_0$의 $\mathbb{Z}$-기저이다($\beta'$은 좌표 $(b', 1)$로 하나로 정해진다). 두 원소의 (2)에 의해 $J_0$은 아이디얼 $(\iota(a'), \beta')$, 곧 $J$이다. 따라서 $J$의 표준 기저는 $(a', b', 1)$이고 $I = \iota(c)J$이다.

격자의 (3)에 의해 $J$의 표준 기저의 첫째 수 $a'$은 $J$에 대한 격자의 (2)의 (ii)의 $a$이고, $\beta' \in J$이므로 격자의 (2)의 (iii)에 의해 $a' \mid \operatorname{Nm}_d(\beta')$이다. $a'$은 자연수이고 $[\beta']_{\mathcal{E}_d} = (b', 1)$이므로 [[content-lemma-for-quadratic-ideals|내용 보조정리]]의 (3)을 $a = a'$, $\beta = \beta'$에 쓸 수 있고
$$
\begin{aligned}
&\bigl(\iota(a')\mathcal{O}_d + \beta'\mathcal{O}_d\bigr) \\
&\quad \cdot \bigl(\iota(a')\mathcal{O}_d + \sigma_d(\beta')\mathcal{O}_d\bigr) \\
&\quad = \iota(a')\,\mathcal{O}_d
\end{aligned}
$$
이다. 켤레 아이디얼의 (2)와 [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 (1)의 (iii)($\sigma_d(\iota(a')) = \iota(a')$)에 의해 둘째 인수는 $\sigma_d(J)$이다. 따라서 $J\,\sigma_d(J) = \iota(a')\mathcal{O}_d$이다. 노름의 (2)에 의해 $n = ac = c \cdot ca' = c^2a'$이다.

**1의 증명.** $C = \iota(c)\mathcal{O}_d$로 두자. 두 원소의 (3)에 의해 $I = \iota(c)J = CJ$이다. 켤레 아이디얼의 (3)의 (iii)과 (2)에 의해 $\sigma_d(I) = \sigma_d(C)\,\sigma_d(J) = C\,\sigma_d(J)$이다. 곱의 (4)의 (i)과 (iii)으로 인수의 순서와 괄호를 바꾸면
$$
\begin{aligned}
I\,\sigma_d(I) &= (CJ)\bigl(C\,\sigma_d(J)\bigr) \\
&= (CC)\bigl(J\,\sigma_d(J)\bigr)
\end{aligned}
$$
이다. 곱의 (3)에 의해 $CC = \iota(c)\iota(c)\mathcal{O}_d = \iota(c^2)\mathcal{O}_d$이고, (3)과 곱의 (3)에 의해
$$
\begin{aligned}
I\,\sigma_d(I) &= \bigl(\iota(c^2)\mathcal{O}_d\bigr)\bigl(\iota(a')\mathcal{O}_d\bigr) \\
&= \iota(c^2a')\,\mathcal{O}_d = \iota(n)\,\mathcal{O}_d
\end{aligned}
$$
이다.

$m$이 자연수이면, [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (3)에 의해 $\iota(m)\mathcal{O}_d = \iota(n)\mathcal{O}_d$인 것은 정확히 $m = n$일 때이다. 따라서 $I\,\sigma_d(I) = \iota(m)\mathcal{O}_d$인 것도 정확히 $m = n$일 때이다.

**2의 증명.** $\iota(n) = \iota(n) \cdot 1 \in \iota(n)\mathcal{O}_d = I\,\sigma_d(I)$이다. 켤레 아이디얼의 (1)에 의해 $\sigma_d(I)$는 아이디얼이므로 곱의 (1)에 의해 $I\,\sigma_d(I) \subseteq I \cap \sigma_d(I)$이다. 따라서 $\iota(n)$은 $I$와 $\sigma_d(I)$에 들고, [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $\iota(n)\mathcal{O}_d \subseteq I$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −5 에서 아이디얼 (3, 1 + √−5)]
$d = -5$이면 $\mathcal{E}_{-5}$는 $1, \sqrt{-5}$이고, $I$를 아이디얼 $(3, 1 + \sqrt{-5})$라 합시다. $\operatorname{Nm}_{-5}(1 + \sqrt{-5}) = 6$은 $3$의 배수이므로 아이디얼의 ℤ-기저의 (4)에 의해 $\iota(3)$, $1 + \sqrt{-5}$는 $I$의 표준 기저 $(3, 1, 1)$이고, 노름은 $n = 3 \cdot 1 = 3$입니다. 켤레 아이디얼 $\sigma_{-5}(I)$는 아이디얼 $(3, 1 - \sqrt{-5})$이고, (1)에 의해
$$
I\,\sigma_{-5}(I) = 3\,\mathcal{O}_{-5}
$$
입니다. 생성원의 곱 $9$, $3 - 3\sqrt{-5}$, $3 + 3\sqrt{-5}$, $(1 + \sqrt{-5})(1 - \sqrt{-5}) = 6$에서 $9 - 6 = 3$이 나오므로 직접 확인할 수도 있습니다.
:::

:::example[d = −7 에서 켤레와 다른 아이디얼]
$d = -7$이면 $\mathcal{E}_{-7}$의 둘째 항은 $\frac{1 + \sqrt{-7}}{2}$이고 그 노름은 $\frac{1}{4} + \frac{7}{4} = 2$입니다. $I$를 아이디얼 $\bigl(2, \frac{1 + \sqrt{-7}}{2}\bigr)$라 하면 표준 기저는 $(2, 0, 1)$이고 $n = 2$입니다. 켤레 아이디얼은 아이디얼 $\bigl(2, \frac{1 - \sqrt{-7}}{2}\bigr)$이고 $\frac{1 - \sqrt{-7}}{2} = 1 - \frac{1 + \sqrt{-7}}{2}$이므로 그 표준 기저는 $(2, 1, 1)$입니다. 표준 기저가 다르므로 $\sigma_{-7}(I) \ne I$이지만, (1)에 의해 둘의 곱은 $2\mathcal{O}_{-7}$입니다.
:::

:::counterexample[노름 대신 a 를 넣은 등식]
(1)의 $n$을 표준 기저의 첫째 수 $a$로 바꿀 수는 없습니다. $I = 3\mathcal{O}_{-5}$이면 표준 기저는 $(3, 0, 3)$이므로 $a = 3$이지만 노름은 $n = 9$이고, $I\,\sigma_{-5}(I) = 9\mathcal{O}_{-5}$입니다. $3\mathcal{O}_{-5} \ne 9\mathcal{O}_{-5}$는 주 아이디얼의 노름의 (3)에서 나옵니다. (3)의 꼴로는 $c = 3$, $a' = 1$, $J = \mathcal{O}_{-5}$이고 $n = c^2a' = 9$입니다.
:::

## 확인 질문

:::check[$I$가 주 아이디얼 $\alpha\mathcal{O}_d$이면 (1)은 무엇을 말하는가?]
켤레 아이디얼의 (2)에 의해 $\sigma_d(I) = \sigma_d(\alpha)\mathcal{O}_d$이고, 아이디얼의 곱의 (3)과 정수환의 (5)에 의해 왼쪽은 $\alpha\sigma_d(\alpha)\mathcal{O}_d = \iota(\operatorname{Nm}_d(\alpha))\mathcal{O}_d$입니다. 오른쪽은 주 아이디얼의 노름의 (1)에 의해 $\iota(|\operatorname{Nm}_d(\alpha)|)\mathcal{O}_d$입니다. 부호는 주 아이디얼을 바꾸지 않으므로 두 쪽은 같은 아이디얼입니다.
:::

:::check[$I = \mathcal{O}_d$이면 (3)의 $c$, $a'$, $J$는 무엇인가?]
$\mathcal{O}_d$의 표준 기저는 $(1, 0, 1)$이므로 $c = 1$, $a' = 1$, $b' = 0$이고, $\beta'$은 $\mathcal{E}_d$의 둘째 항, $J$는 아이디얼 $(1, \beta') = \mathcal{O}_d$입니다. (1)은 $\mathcal{O}_d\,\mathcal{O}_d = \mathcal{O}_d$라는 당연한 등식이 됩니다.
:::
