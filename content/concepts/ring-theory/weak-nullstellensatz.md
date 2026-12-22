---
title: 힐베르트 영점정리의 약한 꼴
title_en: The Weak Form of Hilbert's Nullstellensatz
aliases: [힐베르트 영점정리의 약한 꼴, 약한 영점정리, weak Nullstellensatz, weak form of Hilbert's Nullstellensatz]
kind: theorem
field: ring-theory
msc: ["13", "14"]
level: undergrad
summary: 복소수 계수 여러 변수 다항식환의 진아이디얼은 공통 영점을 갖는다는 정리를 부정원의 개수에 대한 귀납으로 증명한다. 연립방정식에 해가 없다는 것이 다항식들의 결합으로 1 을 만들 수 있다는 것과 같음을 얻고, 극대 아이디얼이 한 점의 소멸 아이디얼임을 보이며, 실수 위에서는 성립하지 않는 예를 든다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, image-of-finite-set, subset-of-finite-set, natural-numbers-are-infinite, mathematical-induction, order-properties-of-reals, ring, field, integral-domain, ideal, maximal-and-prime-ideals, ideal-generated-by-finitely-many-elements, principal-ideal-domain, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, complex-field, fundamental-theorem-of-algebra, polynomials-and-polynomial-functions, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, properties-of-polynomial-rings-in-several-variables, algebraic-set, vanishing-ideal, extension-of-zeros-over-monic-polynomial, tilting-coordinates]
proof: full
sources:
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.1 Notation and Preliminaries 의 (5) (p.4), 2.8 Hilbert's Nullstellensatz (HNS 1′: Classical Version) 와 증명 (p.9), 2.10 Theorem 의 (1′), (3′) (p.10)과 (1) ⇒ (3), (3) ⇒ (3′)의 증명 (p.11)"
    checked: original
    note: "출처는 아무 대수적으로 닫힌 체에서 진술하고, 이 항목은 복소수체에서만 진술한다. 증명의 뼈대(n 에 대한 귀납, 마지막 부정원 떼기, 기울이기로 모닉인 원소 얻기, 앞 좌표를 넣은 한 변수 아이디얼의 근)는 출처의 것이다. 출처는 n = 0 은 보일 것이 없다 하고 n = 1 을 아이디얼의 생성원 하나로 따로 다루고 n ≥ 2 에서 귀납하며, 이 항목은 n = 0 을 바탕으로 두고 n ≥ 1 을 한꺼번에 다룬다. 출처는 앞 좌표의 영점을 잡은 뒤에 기울이기를 말하고, 이 항목은 기울인 아이디얼에서 앞 좌표의 영점을 잡는다. 한 변수 아이디얼이 전체가 아니라는 단계는 앞 항목의 (3)을 쓴다(출처는 종결식). (4)는 출처의 (3′)이고, 출처는 유한생성 체 확대에 관한 자리스키의 보조정리를 거쳐 얻는다. 이 항목은 (1)에서 바로 얻는다. 2.1 의 (5)는 ℝ[X] 의 극대 아이디얼 ⟨X² + 1⟩ 이 실수점에서 오지 않는다고 적는데, (5)의 n = 1 인 경우와 같은 아이디얼이다."
  - ref: stevens-early-proofs-nullstellensatz
    loc: "Introduction (p.1), 4 Kronecker's elimination theory, Proposition 4.2 (p.15), Remark 4.4 (p.16–17), 5 Hilbert's proof 의 첫 문단 (p.17)"
    checked: original
    note: "Proposition 4.2 는 연립방정식에 해가 없으면 1 이 아이디얼에 속한다는 것을 크로네커의 소거에서 얻는다. Remark 4.4 는 변수의 개수에 대한 귀납으로 약한 꼴을 증명하는 길을 요약한다(대우인, 공통 영점이 없으면 1 이 아이디얼에 속한다는 말을 귀납한다). '역사와 맥락'의 문장들은 1쪽과 17쪽을 근거로 한다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.1 Basic facts of algebraic geometry in affine space I, Theorem 2.6 과 그 뒤의 Remark (p.23), Example 2.7 (pp.23–24), Exercise 2.3 (p.49)"
    checked: original
    note: "출처는 증명 없이 진술하고, 체가 대수적으로 닫혀 있어야 하는 까닭으로 ℚ 위의 ⟨x² − 2⟩ 를 든다. (5)는 같은 종류의 예를 ℝ 에서 든 것이다. 연습문제 2.3 은 한 변수의 두 다항식으로 1 을 만드는 문제이다. Example 2.7 은 변수가 넷인 다항식 다섯에 공통 영점이 없다는 것에서 그 배수의 합으로 1 을 쓰는 식 (2.73)을 얻는다. (3)을 쓰는 예이다."
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.4 Polynomial System Solving, Remark 1.24 (p.18)"
    checked: original
    note: "연립방정식의 해가 (대수적 폐포에) 없는 것이 1 ∈ I 와 같다고 적은 곳이다."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/RingTheory/Nullstellensatz.lean:149–168 (eq_vanishingIdeal_singleton_of_isMaximal, isMaximal_iff_eq_vanishingIdeal_singleton)"
    checked: original
    note: "(4)를 아무 대수적으로 닫힌 체에서 형식화한 것이다. 형식 증명은 제이콥슨 환을 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$이 $0$ 이상인 정수이고 $P = \mathbb{C}[X_1, \dots, X_n]$이 [[complex-field|복소수체]] 위의 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 공통 영점의 집합 $\mathbf{Z}(I) \subseteq \mathbb{C}^n$은 [[algebraic-set|대수적 집합]], $\operatorname{Van}$은 [[vanishing-ideal|점집합의 소멸 아이디얼]], 진아이디얼은 [[ideal|아이디얼]]의 (3)의 것이다.

1. (힐베르트 영점정리의 약한 꼴) $I$가 $P$의 진아이디얼이면 $\mathbf{Z}(I) \ne \emptyset$이다.
2. (해가 없을 조건) $P$의 아이디얼 $I$에 대하여 $\mathbf{Z}(I) = \emptyset$인 것은 정확히 $1 \in I$일 때, 곧 $I = P$일 때이다.
3. (연립방정식) $s$가 $0$ 이상인 정수이고 $f_1, \dots, f_s \in P$라 하자. $f_1, \dots, f_s$가 $\mathbb{C}^n$ 안에 공통 영점을 갖지 않는 것은 정확히
   $$
   f_1h_1 + \cdots + f_sh_s = 1
   $$
   인 $h_1, \dots, h_s \in P$가 있을 때이다.
4. (극대 아이디얼) $P$의 아이디얼 $M$이 [[maximal-and-prime-ideals|극대 아이디얼]]인 것은 정확히 $M = \operatorname{Van}(\{a\})$인 $a \in \mathbb{C}^n$이 있을 때이고, 이때 $a$는 하나뿐이다.
5. (실수에서는 성립하지 않는다) $n \ge 1$이고 $P' = \mathbb{R}[X_1, \dots, X_n]$이라 하자. $(X_1^2 + 1)P'$은 $P'$의 진아이디얼이고 $\mathbb{R}^n$ 안에 공통 영점을 갖지 않는다. 따라서 (1)–(3)에서 $\mathbb{C}$를 $\mathbb{R}$로 바꿀 수 없다.
:::

:::english
Let $n$ be an integer with $n \ge 0$, and let $P = \mathbb{C}[X_1, \dots, X_n]$ be the polynomial ring in several variables over the field of complex numbers. The sets of common zeros $\mathbf{Z}(I) \subseteq \mathbb{C}^n$ are those of the item on algebraic sets, $\operatorname{Van}$ is that of the item on vanishing ideals, and proper ideals are those of (3) of the item on ideals.

1. (The weak form of Hilbert's Nullstellensatz) If $I$ is a proper ideal of $P$, then $\mathbf{Z}(I) \ne \emptyset$.
2. (When there is no solution) For an ideal $I$ of $P$, $\mathbf{Z}(I) = \emptyset$ if and only if $1 \in I$, that is, $I = P$.
3. (Systems of equations) Let $s$ be an integer with $s \ge 0$ and let $f_1, \dots, f_s \in P$. Then $f_1, \dots, f_s$ have no common zero in $\mathbb{C}^n$ if and only if there are $h_1, \dots, h_s \in P$ with
   $$
   f_1h_1 + \cdots + f_sh_s = 1.
   $$
4. (Maximal ideals) An ideal $M$ of $P$ is a maximal ideal if and only if $M = \operatorname{Van}(\{a\})$ for some $a \in \mathbb{C}^n$, and then $a$ is unique.
5. (It fails over the real numbers) Let $n \ge 1$ and $P' = \mathbb{R}[X_1, \dots, X_n]$. Then $(X_1^2 + 1)P'$ is a proper ideal of $P'$ and has no common zero in $\mathbb{R}^n$. Hence $\mathbb{C}$ cannot be replaced by $\mathbb{R}$ in (1)–(3).
:::

## 직관

연립방정식에 해가 없다는 것을 어떻게 남에게 납득시킬 수 있을까요? 해가 있다면 해를 하나 보여 주면 됩니다. 해가 없다면 모든 점을 다 넣어 보일 수는 없습니다. 하지만 식들을 알맞게 곱하고 더해 $1$을 만들면 됩니다. 해가 있다면 그 점에서 $0 = 1$이 되어야 하기 때문입니다. 알리바이를 하나하나 확인하는 대신 진술끼리 모순된다는 것을 보이는 것과 같습니다. (3)은 $\mathbb{C}$ 위에서는 해가 없는 연립방정식마다 이런 증거가 반드시 있다고 말합니다.

증명은 좌표를 하나씩 정합니다. 마지막 부정원을 없앤 식들의 해 $a$를 귀납 가정으로 얻고, $a$를 넣은 한 변수의 식에서 마지막 좌표를 찾습니다. 두 번째 단계에서 걸림돌이 둘 있습니다. $a$를 넣은 식들이 $1$을 만들어 버릴 수 있다는 것과, 한 변수의 식이 근을 갖지 않을 수 있다는 것입니다. 앞의 것은 좌표를 기울여 모닉인 식을 확보해 막고, 뒤의 것은 대수학의 기본정리로 막습니다. $\mathbb{R}$에서 깨지는 것은 뒤쪽입니다. 앞쪽은 $\mathbb{R}$에서도 그대로 됩니다.

## 증명

:::idea
$n$에 대한 귀납법으로 (1)을 보인다. $I \ne \{0\}$이면 상수가 아닌 원소를 하나 잡아 기울이고, $X_n$에 대하여 모닉인 원소가 있는 아이디얼로 바꾼다. 앞의 $n - 1$개 좌표는 귀납 가정이, 마지막 좌표는 영점의 연장과 대수학의 기본정리가 준다. (2)–(4)는 (1)을 고쳐 쓴 것이다.
:::

:::hint
$I$의 $0$이 아닌 원소는 왜 상수가 아닐까요? $X_n$이 나타나지 않는 원소들의 아이디얼은 왜 진아이디얼일까요?
:::

:::proof
**1의 증명.** $n$에 대한 [[mathematical-induction|귀납법]]을 쓴다.

$n = 0$이라 하자. $P$의 모든 원소는 상수 다항식이다([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (3)의 (ii)). 진아이디얼 $I$는 가역원을 품지 않으므로 $0$이 아닌 상수를 품지 않고, $I = \{0\}$이다. 따라서 $\mathbf{Z}(I) = \mathbb{C}^0$이고 이것은 빈 열을 원소로 갖는다.

$n \ge 1$이고 부정원이 $n - 1$개일 때 (1)이 성립한다고 하자. $I$가 $P$의 진아이디얼이라 하자. $I = \{0\}$이면 $\mathbf{Z}(I) = \mathbb{C}^n \ne \emptyset$이다. $I \ne \{0\}$이라 하고 $f \in I$, $f \ne 0$을 잡는다.

(가) *모닉인 원소가 있는 아이디얼로 바꾸기.* $0$이 아닌 상수 다항식은 $P$의 가역원이므로 $I$에 속하지 않고, 따라서 $f$는 상수 다항식이 아니다. $\mathbb{C}$는 무한집합이다. 실제로 자연수 $m$에 $\iota(m)$을 대응시키는 함수는 단사이다([[complex-field|복소수체]]의 (2)). $\mathbb{C}$가 유한집합이라면 그 상도 유한집합이고([[subset-of-finite-set|유한집합의 부분집합]]의 1), 상에서 $\mathbb{N}$으로 되돌리는 함수에 의해 $\mathbb{N}$도 유한집합이 되어([[image-of-finite-set|유한집합의 상]]의 1) [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 1과 어긋난다. 그러므로 [[tilting-coordinates|좌표를 기울여 모닉으로 만들기]]의 (4)와 (3)에 의해, $g = c^{-1}\operatorname{tilt}_\lambda(f)$가 $X_n$에 대하여 모닉인 $\lambda \in \mathbb{C}^{n-1}$과 $c \in \mathbb{C}$, $c \ne 0$이 있다. $J = \operatorname{tilt}_\lambda(I)$라 하자. 같은 항목의 (2)에 의해 $J$는 $P$의 진아이디얼이고, $\mathbf{Z}(J) \ne \emptyset$임을 보이면 $\mathbf{Z}(I) \ne \emptyset$이다. $\operatorname{tilt}_\lambda(f) \in J$이므로 $g \in J$이다.

(나) *앞의 좌표.* $B = \mathbb{C}[X_1, \dots, X_{n-1}]$이라 하고, $J_B$와 $J_a$를 [[extension-of-zeros-over-monic-polynomial|모닉 다항식이 있을 때 영점의 연장]]의 것이라 하자. 같은 항목의 (1)에 의해 $J_B$는 $B$의 진아이디얼이다. 귀납 가정에 의해 $a \in \mathbf{Z}(J_B) \subseteq \mathbb{C}^{n-1}$이 있다.

(다) *마지막 좌표.* 같은 항목의 (3)에 의해 $J_a$는 $\mathbb{C}[X]$의 진아이디얼이고 $J_a \ne \{0\}$이다. [[principal-ideal-domain|주 아이디얼 정역]]의 (4)의 (i)에 의해 $J_a = h\,\mathbb{C}[X]$인 모닉 다항식 $h$가 있고, $J_a \ne \mathbb{C}[X]$이므로 $h \ne 1$이다. 모닉인 상수 다항식은 $1$뿐이므로 $\deg h \ge 1$이다. [[fundamental-theorem-of-algebra|대수학의 기본정리]]를 다항식환 $\mathbb{C}[X]$로 옮긴 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (4)의 (ii)에 의해 $h(t) = 0$인 $t \in \mathbb{C}$가 있다. $J_a$의 모든 원소는 $h$의 배수이므로 $t$에서 값이 $0$이다. 영점의 연장의 (2)에 의해 $(a_1, \dots, a_{n-1}, t) \in \mathbf{Z}(J)$이다. 이로써 귀납이 끝난다.

**2의 증명.** $1 \in I$이면 $1$의 값은 어디서나 $1 \ne 0$이므로 $\mathbf{Z}(I) = \emptyset$이다. $1 \notin I$이면 $I$는 진아이디얼이고([[ideal|아이디얼]]의 (4)) (1)에 의해 $\mathbf{Z}(I) \ne \emptyset$이다.

**3의 증명.** $I = f_1P + \cdots + f_sP$라 하면 $\mathbf{Z}(f_1, \dots, f_s) = \mathbf{Z}(I)$이다([[algebraic-set|대수적 집합]]의 (2)). 진술의 등식을 만족하는 $h_1, \dots, h_s$가 있다는 것은 $1 \in I$라는 말이다. (2)를 쓴다. $s = 0$이면 공통 영점의 집합은 $\mathbb{C}^n \ne \emptyset$이고, 왼쪽은 빈 합 $0 \ne 1$이므로 두 조건 모두 거짓이다.

**4의 증명.** $\operatorname{Van}(\{a\})$는 극대 아이디얼이다([[vanishing-ideal|점집합의 소멸 아이디얼]]의 (4)). 거꾸로 $M$이 극대 아이디얼이면 진아이디얼이므로 (1)에 의해 $a \in \mathbf{Z}(M)$이 있고, $M \subseteq \operatorname{Van}(\{a\})$이다(같은 항목의 (2)). $\operatorname{Van}(\{a\}) \ne P$이고 $M$이 극대이므로 $M = \operatorname{Van}(\{a\})$이다. 한 점 집합은 대수적 집합이므로(대수적 집합의 (4)) 점집합의 소멸 아이디얼의 (3)에 의해 $\operatorname{Van}(\{a\}) = \operatorname{Van}(\{a'\})$이면 $a = a'$이다.

**5의 증명.** 실수 $x$에서 $x^2 + 1 \ge 1 > 0$이므로([[order-properties-of-reals|실수의 순서의 성질]]) $X_1^2 + 1$은 $\mathbb{R}^n$ 안에 영점이 없다. $h \in P'$, $h \ne 0$이면 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)에 의해 $(X_1^2 + 1)h$의 $X_1$에 대한 차수는 $2$ 이상이다. $1$의 $X_1$에 대한 차수는 $0$이므로 $1 \notin (X_1^2 + 1)P'$이고, 이 아이디얼은 진아이디얼이다. 이 아이디얼과 다항식 하나로 된 열 $X_1^2 + 1$이 (1)–(3)의 $\mathbb{R}$판에 대한 반례이다.
:::

## 예시와 반례

:::example[해가 없다는 증거를 식으로 쓰기]
$\mathbb{C}[X, Y]$에서 $f_1 = XY - 1$과 $f_2 = X^2$은 공통 영점을 갖지 않습니다. $x^2 = 0$이면 $x = 0$이고 $xy - 1 = -1$이기 때문입니다. (3)의 $h_1$, $h_2$로 $h_1 = -(XY + 1)$, $h_2 = Y^2$을 잡을 수 있습니다. 실제로 $-(XY + 1)(XY - 1) + X^2Y^2 = -(X^2Y^2 - 1) + X^2Y^2 = 1$입니다.
:::

:::example[증명의 단계를 $(XY - 1)P$에서 따라가기]
$I = (XY - 1)P \subseteq \mathbb{C}[X, Y]$라 합시다. $\lambda_1 = 1$로 기울이면 $J = (Y^2 + XY - 1)P$이고 생성원이 $Y$에 대하여 모닉입니다. $J$의 $0$이 아닌 원소는 $Y$에 대한 차수가 $2$ 이상이므로 $J_B = \{0\}$이고, $a$는 아무 복소수나 됩니다. $a = 0$이면 $J_a = (X^2 - 1)\mathbb{C}[X]$이고 $t = 1$이 근입니다. $(0, 1)$은 $J$의 공통 영점이고, $\operatorname{shear}_\lambda(0, 1) = (1, 1)$이 $XY - 1$의 영점입니다. 기울이지 않고 $a = 0$을 잡았다면 $xy - 1$이 $-1$이 되어 막혔을 것입니다.
:::

:::counterexample[실수 해가 없는데 $1$을 만들 수 없는 다항식]
$\mathbb{R}[X, Y]$에서 $f = X^2 + Y^2 + 1$은 $\mathbb{R}^2$ 안에 영점이 없습니다. 그러나 $fh = 1$인 $h$는 없습니다. $h \ne 0$이면 $fh$의 전체 차수가 $2$ 이상이기 때문입니다. 같은 식을 $\mathbb{C}[X, Y]$에서 보면 $(i, 0)$이 영점입니다. $\mathbb{R}$ 위에서는 해가 없다는 것만으로 $1$을 만들 수 있다고 말할 수 없습니다.
:::

## 역사와 맥락

이 정리에는 "영점의 정리"라는 뜻의 독일어 이름 Nullstellensatz 가 그대로 쓰입니다. 스티븐스(Jan Stevens)의 글에 따르면 영점이 없는 아이디얼은 환 전체라는 것이 약한 꼴이고, 모든 공통 영점에서 $0$인 다항식의 거듭제곱에 관한 꼴은 흔히 라비노비치의 논법으로 이 약한 꼴에서 얻습니다. 같은 글은 힐베르트의 원래 증명도 변수를 하나씩 없애 가는 소거에 바탕을 둔다고 설명합니다.

## 확인 질문

:::check[$X^2 + Y^2 - 1$과 $X^2 + Y^2 - 4$가 $\mathbb{C}^2$ 안에 공통 영점을 갖지 않는다는 것을 (3)의 꼴로 보이면?]
$\frac{1}{3}(X^2 + Y^2 - 1) - \frac{1}{3}(X^2 + Y^2 - 4) = \frac{1}{3} \cdot 3 = 1$입니다.
:::

:::check[$n \ge 1$이고 $f \in \mathbb{C}[X_1, \dots, X_n]$이 상수 다항식이 아니면 $f$는 반드시 영점을 갖는가?]
갖습니다. $fh = 1$이면 $f$는 가역원이고, $\mathbb{C}[X_1, \dots, X_n]$의 가역원은 $0$이 아닌 상수 다항식뿐입니다([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)). 그러므로 $1 \notin fP$이고 (2)에 의해 영점이 있습니다.
:::
