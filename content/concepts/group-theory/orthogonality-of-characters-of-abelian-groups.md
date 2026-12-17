---
title: 아벨군의 지표의 직교 관계
title_en: Orthogonality Relations for Characters of Finite Abelian Groups
aliases: [아벨군의 직교 관계, 지표의 합, 지표군의 직교 관계, orthogonality relations for abelian groups, sum of a character]
kind: theorem
field: group-theory
msc: ["20C15", "43A40"]
level: undergrad
summary: 유한 아벨군 G 의 1차원 지표 λ 를 G 의 모든 원소에서 더하면 λ 가 모든 값이 1 인 지표일 때 |G|, 아니면 0 이다. 거꾸로 한 원소 g 에서 지표군의 모든 원소의 값을 더하면 g 가 항등원일 때 |G|, 아니면 0 이다. 지표 하나의 값과 다른 지표의 값의 켤레를 곱해 더한 것, 두 원소에서의 값을 곱해 지표마다 더한 것도 같은 꼴로 0 이나 |G| 이다. 항등원이 아닌 원소마다 값이 1 이 아닌 지표가 있다.
requires: [group, group-homomorphism, complex-field, complex-conjugate, sum-over-a-finite-set-in-an-abelian-group, conjugacy-class, class-function, character-of-a-representation, irreducible-characters, column-orthogonality, linear-characters, characters-of-finite-abelian-groups, dual-group-of-finite-abelian-group, complex-finite-sum, linear-characters-and-commutator-subgroup, cycle-permutation, sign-of-a-permutation]
proof: full
sources:
  - ref: avigad-morris-dirichlet-character
    loc: "3.2절 Group characters, Theorem 3.4 와 그 증명 (main.tex:251–277, p.16), Corollary 3.5 와 그 증명 (main.tex:281–291, p.16); Changes in mathematical method 절, main.tex:1062–1064 (p.52)"
    checked: original
    note: "출처 Theorem 3.4(main.tex:253–271, p.16)는 유한 아벨군 G 와 χ ∈ Ĝ 에서 Σ_{g∈G} χ(g) 가 χ = χ₀ 이면 |G|, 아니면 0 이고, g ∈ G 에서 Σ_{χ∈Ĝ} χ(g) 가 g = 1_G 이면 |G|, 아니면 0 이라는 것이며, 출처는 이 둘을 'orthogonality relations' 라 부른다(main.tex:251). 이 항목의 (1), (2)가 이것이다. 출처의 증명(main.tex:273–277)은 첫째 식에서 χ(h) ≠ 1 인 h 를 잡아 χ(h)Σχ(g) = Σχ(hg) = Σχ(g) 로 보이고, 둘째 식은 'The second equation can be established in a similar way.' 라고만 한다. 둘째 식을 같은 방법으로 하려면 g ≠ 1_G 에서 χ(g) ≠ 1 인 χ ∈ Ĝ 가 있어야 하는데, 출처는 3.2절에서는 이것을 진술하지 않고, 뒤쪽(main.tex:1062–1064, p.52)에서 'the proof of the second orthogonality lemma requires the following fact' 라며 'If $n$ is relatively prime to $k$, there is a character $\\chi$ such that $\\chi(n) \\neq 1$.' 을 든다. 적힌 그대로는 n ≡ 1 (mod k) 이면 거짓이다(그때는 모든 지표에서 χ(n) = 1). 이 항목의 (5)의 둘째 문장이 아벨군에서 맞게 쓴 꼴이다. 이 항목은 두 식을 표현론 강의의 행 직교(기약 지표 전체의 (1))와 열 직교(열 직교 관계의 (1))에서 얻고, 그런 χ 가 있다는 것은 (5)로 따로 진술한다. Corollary 3.5(main.tex:281–287)는 Σ_{χ∈Ĝ} χ(g) conj χ(h) 가 g = h 이면 |G|, 아니면 0 이라는 것이고, 증명(main.tex:289–291)은 χ(g) conj χ(h) = χ(gh⁻¹) 로 둘째 식에 넘긴다. 이 항목의 (3)의 첫 합이 이것이다. 출처의 |G| 는 복소수로 읽은 것이고 이 항목은 ι(|G|) 로 적는다."
  - ref: mathlib4-dirichlet
    loc: "Mathlib/Analysis/Fourier/FiniteAbelian/Orthogonality.lean:36 (expect_eq_ite); Mathlib/Analysis/Fourier/FiniteAbelian/PontryaginDuality.lean:142 (exists_apply_ne_zero), 192 (sum_apply_eq_ite); Mathlib/NumberTheory/MulChar/Duality.lean:51–61 (exists_apply_ne_one_of_hasEnoughRootsOfUnity)"
    checked: original
    note: "출처 Orthogonality.lean:36 의 expect_eq_ite 는 유한 덧셈군 G(이 절에서는 교환법칙을 가정하지 않는다) 위의, 표수가 0 인 반체 R 값 덧셈 지표 ψ 의 평균이 ψ = 0 이면 1, 아니면 0 이라는 것이고, PontryaginDuality.lean:192 의 sum_apply_eq_ite 는 한 원소 a 에서 ℂ 값 덧셈 지표 전체의 값의 합이 a = 0 이면 원소의 개수, 아니면 0 이라는 것이다. 덧셈으로 쓴 군에서의 (1), (2)와 같은 내용이다. PontryaginDuality.lean:142 의 exists_apply_ne_zero 는 '(∃ ψ : AddChar α ℂ, ψ a ≠ 1) ↔ a ≠ 0' 이고, Duality.lean:54 의 exists_apply_ne_one_of_hasEnoughRootsOfUnity 는 곱셈 지표에서 a ≠ 1 이면 χ a ≠ 1 인 χ 가 있다는 것이다. 이 항목의 (5)의 둘째 문장이 이것이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "5장 Representation Theory of Finite Abelian Groups over C, Exercise 5.9 (p.26); 10장 Orthogonality Relations, Theorem 10.1 (p.45); 11.4절 Exercises on Character Table, Exercise 11.20 (p.52); 12.2절 Character Table of Some Groups, Example 12.6 (p.57)"
    checked: original
    note: "출처 Exercise 5.9(p.26)는 ℤ/nℤ 위의 함수에 ⟨f, f′⟩ = (1/n)Σ_{j=0}^{n−1} f(j) conj f′(j) 를 주고 지표 {χ_k} 가 정규직교 기저임을 증명하게 한다. 순환군에서 이 항목의 (4)와 같은 내용이다. 예시 '원소가 셋인 순환군에서 두 지표의 합'은 이 연습문제의 ℤ/nℤ 에서 n = 3 인 경우와 같은 대상이다. Theorem 10.1(p.45)은 일반 유한군의 기약 지표가 내적 ⟨ , ⟩ 에 대해 정규직교라는 것이고, 아벨군에서 기약 지표가 모두 1차원 지표이므로 이 항목의 (4)와 같은 내용이다. Exercise 11.20(p.52)은 s, t 가 켤레인 것이 모든 기약 지표에서 χ(s) = χ(t) 인 것과 같다는 것을 묻는다. 아벨군에서는 켤레가 같음이므로 (5)의 둘째 문장과 같은 내용이다. 반례 '아벨군이 아니면 1차원 지표만으로 더한 합은 원소를 가르지 못할 수 있다'는 Example 12.6(p.57)이 S₃ 의 1차원 표현을 자명 표현과 부호 표현이라 적는 것과 같은 대상이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 꼬리 어림 증명 통독, 예의 수치와 출처 인용 대조"
updated: 2026-12-17
---

:::statement
$G$는 유한 아벨군이고 $e$가 그 항등원이다. 지표군 $\widehat{G}$와 $u_G$는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 것이고, 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다. 합 $\sum_{g \in G}$, $\sum_{\lambda \in \widehat{G}}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고 체 $\mathbb{C}$의 덧셈군에서 계산한다.

다음이 성립한다.

1. (원소에 대한 합) $\lambda \in \widehat{G}$이면
   $$
   \sum_{g \in G} \lambda(g) = \begin{cases} \iota(|G|) & (\lambda = u_G), \\ 0 & (\lambda \ne u_G) \end{cases}
   $$
   이다.
2. (지표에 대한 합) $g \in G$이면
   $$
   \sum_{\lambda \in \widehat{G}} \lambda(g) = \begin{cases} \iota(|G|) & (g = e), \\ 0 & (g \ne e) \end{cases}
   $$
   이다.
3. (두 원소) $g, h \in G$이면
   $$
   \sum_{\lambda \in \widehat{G}} \lambda(g)\,\overline{\lambda(h)} = \sum_{\lambda \in \widehat{G}} \overline{\lambda(g)}\,\lambda(h)
   $$
   이고, 이 값은 $g = h$이면 $\iota(|G|)$, $g \ne h$이면 $0$이다. 또 모든 $\lambda \in \widehat{G}$에서 $\lambda(g)\,\overline{\lambda(h)} = \lambda(gh^{-1})$이다.
4. (두 지표) $\lambda, \lambda' \in \widehat{G}$이면
   $$
   \begin{aligned}
   &\sum_{g \in G} \lambda(g)\,\overline{\lambda'(g)} \\
   &\quad = \begin{cases} \iota(|G|) & (\lambda = \lambda'), \\ 0 & (\lambda \ne \lambda') \end{cases}
   \end{aligned}
   $$
   이다.
5. ($1$이 아닌 값) $\lambda \in \widehat{G}$이고 $\lambda \ne u_G$이면 $\lambda(g) \ne 1$인 $g \in G$가 있다. $g \in G$이고 $g \ne e$이면 $\lambda(g) \ne 1$인 $\lambda \in \widehat{G}$가 있다.
:::

:::english
Let $G$ be a finite abelian group with identity $e$. The character group $\widehat{G}$, $u_G$, complex conjugation, $\iota$ and the reading convention, and sums over finite sets (computed in the additive group of $\mathbb{C}$) are those of the corresponding entries.

The following hold.

1. (Sum over elements) For $\lambda \in \widehat{G}$,
   $$
   \sum_{g \in G} \lambda(g) = \begin{cases} \iota(|G|) & (\lambda = u_G), \\ 0 & (\lambda \ne u_G). \end{cases}
   $$
2. (Sum over characters) For $g \in G$,
   $$
   \sum_{\lambda \in \widehat{G}} \lambda(g) = \begin{cases} \iota(|G|) & (g = e), \\ 0 & (g \ne e). \end{cases}
   $$
3. (Two elements) For $g, h \in G$,
   $$
   \sum_{\lambda \in \widehat{G}} \lambda(g)\,\overline{\lambda(h)} = \sum_{\lambda \in \widehat{G}} \overline{\lambda(g)}\,\lambda(h),
   $$
   and this value is $\iota(|G|)$ if $g = h$ and $0$ if $g \ne h$. Moreover $\lambda(g)\,\overline{\lambda(h)} = \lambda(gh^{-1})$ for every $\lambda \in \widehat{G}$.
4. (Two characters) For $\lambda, \lambda' \in \widehat{G}$,
   $$
   \begin{aligned}
   &\sum_{g \in G} \lambda(g)\,\overline{\lambda'(g)} \\
   &\quad = \begin{cases} \iota(|G|) & (\lambda = \lambda'), \\ 0 & (\lambda \ne \lambda'). \end{cases}
   \end{aligned}
   $$
5. (Values other than $1$) If $\lambda \in \widehat{G}$ and $\lambda \ne u_G$, there is $g \in G$ with $\lambda(g) \ne 1$. If $g \in G$ and $g \ne e$, there is $\lambda \in \widehat{G}$ with $\lambda(g) \ne 1$.
:::

## 직관

$\lambda \ne u_G$이면 $\lambda(h) \ne 1$인 $h$가 있습니다. 합 $S = \sum_{g} \lambda(g)$에 $\lambda(h)$를 곱하면 $\sum_{g} \lambda(hg)$가 되는데, $g$가 $G$를 한 번씩 지나면 $hg$도 $G$를 한 번씩 지나므로 이것은 다시 $S$입니다. $\lambda(h)S = S$이고 $\lambda(h) \ne 1$이므로 $S = 0$입니다. 값들이 단위원 위에서 고르게 퍼져 있어 서로 지워진다고 생각할 수 있습니다. 같은 논법을 군 $\widehat{G}$에서 하면 (2)가 나오는데, 그러려면 $g \ne e$에서 $\lambda(g) \ne 1$인 $\lambda$가 있어야 합니다. 이 사실은 저절로 따라오지 않고, 아벨군에서 지표가 원소를 구별한다는 표현론의 정리가 필요합니다.

이 항목은 두 식을 표현론 강의의 두 직교 관계에서 얻습니다. 행 직교는 기약 지표가 내적 $\langle \cdot, \cdot \rangle_G$에 대해 정규직교라는 것이고, 아벨군에서 이것이 (4)입니다. 열 직교는 지표표의 열들이 직교한다는 것이고, 아벨군에서는 켤레류가 모두 원소 하나이므로 "열"이 곧 원소이며 이것이 (3)입니다. (1)과 (2)는 각각 $\lambda' = u_G$, $h = e$로 둔 특수한 경우입니다.

(3)은 원소 하나만 골라내는 꼴입니다. $h$를 하나 정해 두면 $\sum_{\lambda} \lambda(g)\overline{\lambda(h)}$는 $g = h$에서만 $0$이 아니므로, $g$에서의 값이 $\iota(|G|)^{-1}\sum_{\lambda}\overline{\lambda(h)}\lambda(g)$인 함수는 $h$에서 $1$, 다른 곳에서 $0$인 함수입니다. 다음 항목이 이것을 정리합니다.

## 증명

:::idea
아벨군에서는 $\widehat{G} = \operatorname{Irr}(G)$이므로 기약 지표 전체의 (1)(행 직교)과 열 직교 관계의 (1)을 그대로 읽습니다. 행 직교의 내적을 풀어 $\iota(|G|)$를 곱하면 (4)이고, 열 직교에서 $\operatorname{cl}(g) = \{g\}$, $|C_G(g)| = |G|$를 넣으면 (3)입니다. (5)는 (1), (2)의 합이 $0$이라는 것과 "모든 값이 $1$이면 합이 $\iota(|G|)$"라는 것을 견줍니다.
:::

:::hint
- 내적 $\langle f_1, f_2 \rangle_G$는 $\iota(|G|)^{-1}\sum_{g} f_1(g)\overline{f_2(g)}$입니다([[class-function|류함수와 그 내적]]).
- 열 직교 관계의 (1)은 $|C_G(g)| \cdot |\operatorname{cl}(g)| = |G|$도 함께 진술합니다.
- 아벨군의 켤레류는 모두 원소 하나입니다([[conjugacy-class|켤레류]]의 (3)).
:::

:::proof
[[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (2)에 의해 $\widehat{G} = \operatorname{Irr}(G)$이다. 따라서 아래의 $\sum_{\lambda \in \widehat{G}}$는 $\sum_{\chi \in \operatorname{Irr}(G)}$와 같은 합이다. $|G| \ge 1$이므로 $\iota(|G|) \ne 0$이다([[complex-field|복소수체]]의 (2)의 (i)).

**4의 증명.** $\lambda, \lambda' \in \operatorname{Irr}(G)$이므로 [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 $\langle \lambda, \lambda' \rangle_G$는 $\lambda = \lambda'$이면 $1$, 아니면 $0$이다. [[class-function|류함수와 그 내적]]의 정의에 의해 $\langle \lambda, \lambda' \rangle_G = \iota(|G|)^{-1} \sum_{g \in G} \lambda(g)\,\overline{\lambda'(g)}$이므로, 양변에 $\iota(|G|)$를 곱해 $\sum_{g \in G} \lambda(g)\,\overline{\lambda'(g)}$는 $\lambda = \lambda'$이면 $\iota(|G|) \cdot 1 = \iota(|G|)$, 아니면 $\iota(|G|) \cdot 0 = 0$이다.

**1의 증명.** (4)를 $\lambda' = u_G$에 쓴다. 모든 $g$에서 $u_G(g) = 1$이고 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{1} = 1$이므로 $\lambda(g)\,\overline{u_G(g)} = \lambda(g)$이고, (4)의 왼쪽은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 함수 $\lambda$의 합 $\sum_{g} \lambda(g)$이다. $\lambda = \lambda'$인 것은 $\lambda = u_G$인 것이다.

**3의 증명.** $g, h \in G$라 하자. [[column-orthogonality|열 직교 관계]]의 (1)에 의해 두 합 $\sum_{\chi \in \operatorname{Irr}(G)} \chi(g)\,\overline{\chi(h)}$와 $\sum_{\chi \in \operatorname{Irr}(G)} \overline{\chi(g)}\,\chi(h)$는 같고, 그 값은 $h \in \operatorname{cl}(g)$이면 $\iota(|C_G(g)|)$, 아니면 $0$이며, $|C_G(g)| \cdot |\operatorname{cl}(g)| = |G|$이다. $G$가 아벨군이므로 [[conjugacy-class|켤레류]]의 (3)에 의해 $\operatorname{cl}(g) = \{g\}$이다. 따라서 $|\operatorname{cl}(g)| = 1$이고 $|C_G(g)| = |G|$이며, $h \in \operatorname{cl}(g)$인 것은 정확히 $h = g$일 때이다. 이것이 (3)의 첫 문장이다.

$\lambda \in \widehat{G}$이면 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (3)의 (ii)에 의해 $\overline{\lambda(h)} = \lambda(h^{-1})$이고, $\lambda$가 준동형이므로 $\lambda(g)\,\lambda(h^{-1}) = \lambda(gh^{-1})$이다([[group-homomorphism|군 준동형]]의 정의).

**2의 증명.** (3)을 $h = e$에 쓴다. 지표군의 (3)의 (i)에 의해 모든 $\lambda$에서 $\lambda(e) = 1$이므로 $\lambda(g)\,\overline{\lambda(e)} = \lambda(g)$이고, 왼쪽은 $\sum_{\lambda} \lambda(g)$이다. $g = e$인 것과 $g = h$인 것이 같으므로 (2)가 나온다.

**5의 증명.** $\lambda \ne u_G$라 하고, 모든 $g \in G$에서 $\lambda(g) = 1$이라고 가정하자. 그러면 모든 $g$에서 $\lambda(g) = u_G(g)$이므로 함수로서 $\lambda = u_G$이고, 이것은 가정에 어긋난다. 따라서 $\lambda(g) \ne 1$인 $g$가 있다.

$g \ne e$라 하고, 모든 $\lambda \in \widehat{G}$에서 $\lambda(g) = 1$이라고 가정하자. 아벨군 값의 유한집합 위의 합의 (4)의 (iii)과 [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $\sum_{\lambda \in \widehat{G}} \lambda(g) = |\widehat{G}| \cdot 1 = \iota(|\widehat{G}|) = \iota(|G|)$이다(마지막 등호는 지표군의 (2)). 한편 (2)에 의해 이 합은 $0$이다. $\iota(|G|) \ne 0$이므로 모순이다. 따라서 $\lambda(g) \ne 1$인 $\lambda \in \widehat{G}$가 있다. $\blacksquare$
:::

## 예시와 반례

:::example[원소가 셋인 순환군에서 두 지표의 합]
$G = \mathbb{Z}_3$, $\omega = \omega_3$이라 하면 $\widehat{G} = \{\lambda_0, \lambda_1, \lambda_2\}$이고 $\lambda_k([j]) = \omega^{jk}$입니다([[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (iii)). (1)을 $\lambda_1$에 쓰면 $1 + \omega + \omega^2 = 0$이고, 이것은 유한 아벨군의 지표의 (4)의 $1$ 의 거듭제곱근의 합과 같습니다. (3)에서 $g = [1]$, $h = [2]$로 두면 $\lambda_k([1])\,\overline{\lambda_k([2])} = \lambda_k([1] - [2]) = \lambda_k([2])$이므로 합은 $\sum_{k} \lambda_k([2]) = 1 + \omega^2 + \omega^4 = 1 + \omega^2 + \omega$이고, $[1] \ne [2]$이므로 (3)의 말대로 $0$입니다. 군을 덧셈으로 쓰므로 $gh^{-1}$은 $g - h$입니다.
:::

:::counterexample[아벨군이 아니면 1차원 지표만으로 더한 합은 원소를 가르지 못할 수 있다]
(2)의 합을 아벨군이 아닌 군에서 1차원 지표 전체에 대해 하면 $g \ne e$에서도 $0$이 아닐 수 있습니다. 원소가 셋인 집합 $X$의 대칭군 $S_X$의 1차원 지표는 $u_{S_X}$와 $\iota \circ \operatorname{sgn}$ 둘뿐입니다([[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (4)). $X = \{1, 2, 3\}$이고 $\sigma = (1\ 2\ 3)$이 [[cycle-permutation|순환치환]]이면, [[sign-of-a-permutation|치환의 부호]]의 (4)에 의해 길이가 홀수 $3$이므로 $\operatorname{sgn} \sigma = 1$이고, 따라서 두 값의 합은 $1 + 1 = 2$이고, $\sigma \ne e$인데 $0$이 아닙니다. 아벨군에서는 (5)가 이런 일을 막습니다.
:::

## 확인 질문

:::check[(1)에서 $G = \{e\}$이면 무엇이 되는가?]
[[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (6)에 의해 $\widehat{G} = \{u_G\}$이므로 $\lambda = u_G$뿐이고, 합은 항 하나 $u_G(e) = 1 = \iota(1) = \iota(|G|)$입니다. (2)도 $g = e$뿐이고 합은 $1$입니다. "아니면 $0$"인 경우는 일어나지 않습니다.
:::

:::check[(4)에서 $\lambda = \lambda'$이면 합의 각 항은 무엇인가?]
$\lambda(g)\,\overline{\lambda(g)} = |\lambda(g)|^2$이고 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (3)의 (i)에 의해 $|\lambda(g)| = 1$이므로 각 항이 $1$입니다. 항이 $|G|$개이므로 합이 $\iota(|G|)$라는 것은 직교 관계 없이도 보입니다. 직교 관계가 새로 말하는 것은 $\lambda \ne \lambda'$일 때 $0$이라는 쪽입니다.
:::

:::check[(3)의 두 합 가운데 하나는 다른 하나의 켤레인가?]
그렇습니다. [[complex-conjugate|켤레복소수]]의 (1), (2)에 의해 $\overline{\lambda(g)\,\overline{\lambda(h)}} = \overline{\lambda(g)}\,\lambda(h)$이고, 켤레를 취하는 함수는 덧셈군 $\mathbb{C}$에서 자기 자신으로의 준동형이므로(켤레복소수의 (6)) [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)에 의해 유한 합과 바뀝니다. 그래서 두 합은 서로 켤레이고, 값이 $\iota(|G|)$나 $0$인 실수인 복소수이므로 같습니다. (3)의 첫 등식은 이렇게도 볼 수 있습니다.
:::
