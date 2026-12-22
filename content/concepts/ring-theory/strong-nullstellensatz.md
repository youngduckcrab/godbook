---
title: 힐베르트 영점정리의 강한 꼴
title_en: The Strong Form of Hilbert's Nullstellensatz
aliases: [힐베르트 영점정리의 강한 꼴, 강한 영점정리, strong Nullstellensatz, strong form of Hilbert's Nullstellensatz]
kind: theorem
field: ring-theory
msc: ["13", "14"]
level: undergrad
summary: 복소수 위에서 아이디얼의 모든 공통 영점에서 0 인 다항식은 어떤 거듭제곱이 그 아이디얼에 든다는 정리를 약한 꼴과 라비노비치의 논법으로 증명한다. 근기 아이디얼과 대수적 집합이 포함을 뒤집으며 하나씩 짝지어진다는 것을 얻고, 실수 위에서는 성립하지 않는 예를 든다.
requires: [set, subset, function, injective-surjective-bijective, field, integral-domain, ideal, ideal-generated-by-finitely-many-elements, maximal-and-prime-ideals, noetherian-ring, finite-products-in-a-commutative-ring, order-properties-of-reals, complex-field, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, properties-of-polynomial-rings-in-several-variables, algebraic-set, vanishing-ideal, radical-of-an-ideal, weak-nullstellensatz, radical-membership]
proof: full
sources:
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.5 The K-Ideals, K-coordinate rings and (Classical) Algebra-Geometry correspondences 의 (b)와 그 뒤의 대응 (p.8), 2.10 Theorem 의 (2)와 (1) ⇒ (2) 의 증명 (p.10–12)"
    checked: original
    note: "(1)은 출처의 (2) (HNS 2)이고, 증명의 길도 출처의 것이다. 출처는 대수적으로 닫힌 체에서 진술하고 이 항목은 복소수체에서만 진술한다. (4)의 대응은 출처의 8쪽에 있다."
  - ref: stevens-early-proofs-nullstellensatz
    loc: "Introduction (p.1), 2.1 Noether's fundamental theorem 의 둘째와 셋째 문단 (p.4–5), Figure 1 (p.13)"
    checked: original
    note: "출처는 이 정리를 'Hilbert’s theorem of zeros, or Nullstellensatz as it is usually called' 라 부르고, 공통 영점이 없는 아이디얼은 환 전체라는 특별한 경우를 'weak Nullstellensatz' 라 부른다. '역사와 맥락'의 근거이다. 4쪽은 두 점에서 접하는 두 원뿔곡선에서 두 점을 지나는 직선의 식은 아이디얼에 들지 않고 그 제곱은 든다는 예를 말로 적는다. 첫째 예시는 그런 원과 쌍곡선을 식으로 적은 것이다. 이어서 두 곡선의 모든 교점을 지나는 곡선에 관한 네토의 1885년 결과를 소개하는데, 이것은 (2)의 특별한 경우이다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.1 Basic facts of algebraic geometry in affine space I, Theorem 2.8과 그 뒤의 문단 (p.24), Definition 2.9 와 식 (2.78) (p.24–25), Proposition 2.11 뒤의 문단 (p.25)"
    checked: original
    note: "출처는 Theorem 2.8 의 증명을 다른 책으로 넘긴다. 공통 영점이 같은 두 아이디얼의 근기가 같다는 말((3))과 근기 아이디얼과 닫힌집합의 일대일대응((4))도 25쪽에 있다. Theorem 2.8 뒤의 문단은 한 변수의 (x − 1)² 과 x − 1 을 예로 든다. 확인 질문 '$n = 1$이고 $I = X_1^2(X_1 - 1)P$이면 $\\operatorname{Van}(\\mathbf{Z}(I))$는?'이 같은 발상이다."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/RingTheory/Nullstellensatz.lean:170–181 (vanishingIdeal_zeroLocus_eq_radical)"
    checked: original
    note: "(1)을 형식화한 것이다. 형식 증명은 라비노비치의 논법 대신 근기가 극대 아이디얼들의 교집합이라는 성질을 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$이 $0$ 이상인 정수이고 $P = \mathbb{C}[X_1, \dots, X_n]$이 [[complex-field|복소수체]] 위의 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 공통 영점 $\mathbf{Z}$와 대수적 집합은 [[algebraic-set|대수적 집합]], $\operatorname{Van}$은 [[vanishing-ideal|점집합의 소멸 아이디얼]], 근기 $\operatorname{rad} I$와 근기 아이디얼은 [[radical-of-an-ideal|아이디얼의 근기]]의 것이다. 다음이 성립한다. (1)–(4)에서 $I$, $J$는 $P$의 [[ideal|아이디얼]]이다.

1. (힐베르트 영점정리의 강한 꼴) $\operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I$이다.
2. (연립방정식) $s$가 $0$ 이상인 정수이고 $f, f_1, \dots, f_s \in P$라 하자. $f_1, \dots, f_s$의 $\mathbb{C}^n$ 안의 모든 공통 영점에서 $f$의 값이 $0$인 것은 정확히
   $$
   f^m = f_1h_1 + \cdots + f_sh_s
   $$
   인 정수 $m \ge 1$과 $h_1, \dots, h_s \in P$가 있을 때이다.
3. (공통 영점의 비교) $\mathbf{Z}(I) \subseteq \mathbf{Z}(J)$인 것은 정확히 $J \subseteq \operatorname{rad} I$일 때이고, 정확히 $\operatorname{rad} J \subseteq \operatorname{rad} I$일 때이다. 따라서 $\mathbf{Z}(I) = \mathbf{Z}(J)$인 것은 정확히 $\operatorname{rad} I = \operatorname{rad} J$일 때이다.
4. (두 대응) $P$의 근기 아이디얼 전체의 집합을 $\mathcal{R}$, $\mathbb{C}^n$의 대수적 집합 전체의 집합을 $\mathcal{A}$라 하자.
   - (i) $I$에 $\mathbf{Z}(I)$를 대응시키는 함수 $\mathcal{R} \to \mathcal{A}$와 $W$에 $\operatorname{Van}(W)$를 대응시키는 함수 $\mathcal{A} \to \mathcal{R}$은 전단사이고 서로 역함수이다.
   - (ii) $I, J \in \mathcal{R}$일 때 $I \subseteq J$인 것은 정확히 $\mathbf{Z}(J) \subseteq \mathbf{Z}(I)$일 때이다.
   - (iii) 이 대응에서 $\{0\}$은 $\mathbb{C}^n$과, $P$는 $\emptyset$과 짝지어지고, $P$의 [[maximal-and-prime-ideals|극대 아이디얼]]은 한 점 집합과 짝지어진다.
5. (실수에서는 성립하지 않는다) $n \ge 1$이고 $P' = \mathbb{R}[X_1, \dots, X_n]$이라 하자.
   - (i) $I' = (X_1^2 + 1)P'$이면 $\operatorname{Van}(\mathbf{Z}(I')) = P' \ne \operatorname{rad} I'$이다.
   - (ii) $n \ge 2$이고 $I' = (X_1^2 + X_2^2)P'$이면 $\mathbf{Z}(I') \ne \emptyset$이고, $X_1 \in \operatorname{Van}(\mathbf{Z}(I'))$이지만 $X_1 \notin \operatorname{rad} I'$이다.

   따라서 (1)–(4)에서 $\mathbb{C}$를 $\mathbb{R}$로 바꿀 수 없다.
:::

:::english
Let $n$ be an integer with $n \ge 0$, and let $P = \mathbb{C}[X_1, \dots, X_n]$ be the polynomial ring in several variables over the field of complex numbers. The sets of common zeros $\mathbf{Z}$ and algebraic sets are those of the item on algebraic sets, $\operatorname{Van}$ is that of the item on vanishing ideals, and the radical $\operatorname{rad} I$ and radical ideals are those of the item on the radical of an ideal. Then the following hold. In (1)–(4), $I$ and $J$ are ideals of $P$.

1. (The strong form of Hilbert's Nullstellensatz) $\operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I$.
2. (Systems of equations) Let $s$ be an integer with $s \ge 0$ and let $f, f_1, \dots, f_s \in P$. Then $f$ has the value $0$ at every common zero of $f_1, \dots, f_s$ in $\mathbb{C}^n$ if and only if there are an integer $m \ge 1$ and $h_1, \dots, h_s \in P$ with
   $$
   f^m = f_1h_1 + \cdots + f_sh_s.
   $$
3. (Comparing common zeros) $\mathbf{Z}(I) \subseteq \mathbf{Z}(J)$ if and only if $J \subseteq \operatorname{rad} I$, and if and only if $\operatorname{rad} J \subseteq \operatorname{rad} I$. Hence $\mathbf{Z}(I) = \mathbf{Z}(J)$ if and only if $\operatorname{rad} I = \operatorname{rad} J$.
4. (The two correspondences) Let $\mathcal{R}$ be the set of all radical ideals of $P$ and $\mathcal{A}$ the set of all algebraic sets in $\mathbb{C}^n$.
   - (i) The function $\mathcal{R} \to \mathcal{A}$ sending $I$ to $\mathbf{Z}(I)$ and the function $\mathcal{A} \to \mathcal{R}$ sending $W$ to $\operatorname{Van}(W)$ are bijections, inverse to each other.
   - (ii) For $I, J \in \mathcal{R}$, $I \subseteq J$ if and only if $\mathbf{Z}(J) \subseteq \mathbf{Z}(I)$.
   - (iii) Under this correspondence $\{0\}$ is paired with $\mathbb{C}^n$, $P$ with $\emptyset$, and the maximal ideals of $P$ with the one-point sets.
5. (It fails over the real numbers) Let $n \ge 1$ and $P' = \mathbb{R}[X_1, \dots, X_n]$.
   - (i) If $I' = (X_1^2 + 1)P'$, then $\operatorname{Van}(\mathbf{Z}(I')) = P' \ne \operatorname{rad} I'$.
   - (ii) If $n \ge 2$ and $I' = (X_1^2 + X_2^2)P'$, then $\mathbf{Z}(I') \ne \emptyset$, and $X_1 \in \operatorname{Van}(\mathbf{Z}(I'))$ but $X_1 \notin \operatorname{rad} I'$.

   Hence $\mathbb{C}$ cannot be replaced by $\mathbb{R}$ in (1)–(4).
:::

## 직관

식 몇 개의 해를 모두 알고 있다고 합시다. 그 해에서 언제나 성립하는 다른 등식 $f = 0$은 처음 식들과 어떤 관계일까요? 처음 식들을 곱하고 더해 $f$를 만들 수 있다면 $f = 0$은 물론 성립합니다. 그러나 $x^2 = 0$에서 $x = 0$이 나오는 것처럼, 만들 수 있는 것은 $f$가 아니라 $f$의 거듭제곱뿐일 수도 있습니다. 강한 꼴은 $\mathbb{C}$ 위에서 이 두 가지가 전부라고 말합니다. 모든 해에서 성립하는 등식은 거듭제곱까지 허락하면 처음 식들에서 만들어집니다.

사진과 필름에 견주어 볼 수 있습니다. 아이디얼은 필름이고 공통 영점은 인화한 사진입니다. 필름이 달라도 사진이 같을 수 있는데, (3)은 그 차이가 근기에서 사라진다고 말합니다. 근기 아이디얼만 놓고 보면 사진에서 필름을 되찾을 수 있습니다.

증명은 "모든 해에서 $f = 0$이다"를 "해이면서 $f \ne 0$인 점은 없다"로 바꾸어 읽는 데에서 시작합니다. $f \ne 0$이라는 조건은 부정원을 하나 더해 등식으로 적을 수 있습니다. 그러면 해가 없는 연립방정식이 되고, 약한 꼴이 $1$을 만들어 줍니다. 가정이 $\mathbb{C}$라는 것은 이 약한 꼴에서만 쓰입니다.

## 증명

:::idea
$f \in \operatorname{Van}(\mathbf{Z}(I))$이면 [[radical-membership|근기에 속하는지 판정하기]]의 아이디얼 $J$에는 공통 영점이 없다. 부정원이 $n + 1$개인 약한 꼴로 $1 \in J$를 얻고, 같은 항목의 판정으로 $f \in \operatorname{rad} I$를 얻는다. (2)–(4)는 (1)과 두 대응의 성질을 합친 것이다.
:::

:::hint
$f$가 $\mathbf{Z}(I)$의 모든 점에서 $0$일 때, $\mathbf{Z}(I)$의 점이면서 $f$의 역수가 있는 점은 몇 개일까요?
:::

:::proof
**1의 증명.** $\operatorname{rad} I \subseteq \operatorname{Van}(\mathbf{Z}(I))$는 [[radical-of-an-ideal|아이디얼의 근기]]의 (5)의 (ii)이다.

$f \in \operatorname{Van}(\mathbf{Z}(I))$라 하자. $P$는 뇌터 환이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)) $I = g_1P + \cdots + g_sP$인 열이 있다([[noetherian-ring|뇌터 환]]). 이 열과 $f$로 만든 근기에 속하는지 판정하기의 아이디얼을 $J_1 \subseteq Q = \mathbb{C}[X_1, \dots, X_{n+1}]$이라 하자. 그 항목의 (2)에 의해 $\mathbf{Z}(J_1) = \emptyset$이다. 부정원이 $n + 1$개인 경우의 [[weak-nullstellensatz|힐베르트 영점정리의 약한 꼴]]의 (2)에 의해 $1 \in J_1$이고, 판정하기의 (3)에 의해 $f \in \operatorname{rad} I$이다.

**2의 증명.** $I = f_1P + \cdots + f_sP$라 하자([[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]). 대수적 집합의 (2)에 의해 $\mathbf{Z}(f_1, \dots, f_s) = \mathbf{Z}(I)$이므로, 앞의 조건은 $f \in \operatorname{Van}(\mathbf{Z}(I))$이고 뒤의 조건은 $f \in \operatorname{rad} I$이다. (1)을 쓴다.

**3의 증명.** $J \subseteq \operatorname{rad} I$이면 $\mathbf{Z}(I) = \mathbf{Z}(\operatorname{rad} I) \subseteq \mathbf{Z}(J)$이다(아이디얼의 근기의 (5)의 (ii), [[algebraic-set|대수적 집합]]의 (1)). 거꾸로 $\mathbf{Z}(I) \subseteq \mathbf{Z}(J)$이면 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 (2)와 (1)에 의해
$$
\begin{aligned}
J &\subseteq \operatorname{Van}(\mathbf{Z}(J)) \\
&\subseteq \operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I
\end{aligned}
$$
이다. 마지막 등식은 이 항목의 (1)이다. $J \subseteq \operatorname{rad} I$이면 $\operatorname{rad} J \subseteq \operatorname{rad}(\operatorname{rad} I) = \operatorname{rad} I$이고, $\operatorname{rad} J \subseteq \operatorname{rad} I$이면 $J \subseteq \operatorname{rad} J \subseteq \operatorname{rad} I$이다(아이디얼의 근기의 (1), (2)). 마지막 문장은 두 방향의 포함을 합친 것이다.

**4의 증명.** (i) $\mathbf{Z}(I)$는 대수적 집합이고(대수적 집합의 (3)) $\operatorname{Van}(W)$는 근기 아이디얼이므로(아이디얼의 근기의 (5)의 (i)) 두 함수가 정해진다. $I \in \mathcal{R}$이면 (1)에 의해 $\operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I = I$이다. $W \in \mathcal{A}$이면 점집합의 소멸 아이디얼의 (3)에 의해 $\mathbf{Z}(\operatorname{Van}(W)) = W$이다. 따라서 두 함수는 서로 역함수이고 전단사이다.

(ii) (3)에 의해 $\mathbf{Z}(J) \subseteq \mathbf{Z}(I)$인 것은 정확히 $I \subseteq \operatorname{rad} J$일 때이고, $J \in \mathcal{R}$이므로 $\operatorname{rad} J = J$이다.

(iii) $P$는 [[integral-domain|정역]]이므로 $f^m = 0$이고 $m \ge 1$이면 $f = 0$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (7)). 곧 $\{0\} \in \mathcal{R}$이다. $P \in \mathcal{R}$은 근기의 정의에서 나온다. $\mathbf{Z}(\{0\}) = \mathbb{C}^n$이고 $\mathbf{Z}(P) = \emptyset$이다(대수적 집합의 (4)). 약한 꼴의 (4)에 의해 $P$의 극대 아이디얼은 정확히 $a \in \mathbb{C}^n$에 대한 $\operatorname{Van}(\{a\})$이다. 한 점 집합 $\{a\}$는 대수적 집합이므로 (i)의 대응에서 $\operatorname{Van}(\{a\})$는 $\{a\}$와 짝지어진다.

**5의 증명.** (i) $\mathbf{Z}(I') = \emptyset$이고 $I'$은 $P'$의 진아이디얼이다(약한 꼴의 (5)). $\operatorname{Van}(\emptyset) = P'$이고(점집합의 소멸 아이디얼의 (1)), $I' \ne P'$이므로 $\operatorname{rad} I' \ne P'$이다(아이디얼의 근기의 (2)).

(ii) 모든 성분이 $0$인 점은 $\mathbf{Z}(I')$에 속한다. $a \in \mathbf{Z}(I')$이면 $a_1^2 + a_2^2 = 0$이므로 $a_1 = 0$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iv)). 곧 $X_1 \in \operatorname{Van}(\mathbf{Z}(I'))$이다. $X_1^m = (X_1^2 + X_2^2)h$인 $m \ge 1$과 $h \in P'$이 있다고 하자. $X_1^m \ne 0$이므로 $h \ne 0$이고, [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)에 의해 오른쪽의 $X_2$에 대한 차수는 $\deg_2 h + 2 \ge 2$이다. 왼쪽의 $X_2$에 대한 차수는 $0$이므로 모순이다.

(i)의 $I'$에서 (1)이 거짓이다. $f = 1$, $s = 1$, $f_1 = X_1^2 + 1$이면 (2)의 앞의 조건은 참이고 뒤의 조건은 거짓이다. $\operatorname{rad} I'$과 $P'$은 서로 다른 근기 아이디얼이고 공통 영점은 둘 다 $\emptyset$이므로 (3)과 (4)도 거짓이다.
:::

## 예시와 반례

:::example[$X^2 + Y^2 - 2$와 $XY - 1$의 공통 영점에서 $0$인 $X - Y$]
$\mathbb{C}[X, Y]$에서 $f_1 = X^2 + Y^2 - 2$, $f_2 = XY - 1$이라 합시다. $f_1 - 2f_2 = (X - Y)^2$이므로 공통 영점에서는 $x = y$이고 $x^2 = 1$입니다. 공통 영점은 $(1, 1)$과 $(-1, -1)$이고, 실수 평면에서는 원과 쌍곡선이 이 두 점에서 접합니다. $f = X - Y$는 두 점에서 모두 $0$이지만 $f_1h_1 + f_2h_2$ 꼴이 아닙니다. $X$에 $1 + T$, $Y$에 $1 - T$를 넣으면 $f_1$은 $2T^2$, $f_2$는 $-T^2$이 되어 $f_1h_1 + f_2h_2$는 $T^2$으로 나누어떨어지는데, $f$는 $2T$가 되기 때문입니다. (2)의 $m$으로는 $2$를 쓸 수 있습니다.
:::

:::example[연립방정식 $x + y = xy = 0$과 $x^2 = y^2 = 0$]
$P = \mathbb{C}[X, Y]$에서 $I = (X + Y)P + XYP$와 $J = X^2P + Y^2P$의 공통 영점은 모두 원점 하나입니다. (3)에 의해 두 아이디얼의 근기는 같고, (1)에 의해 그것은 $\operatorname{Van}(\{(0, 0)\}) = XP + YP$입니다. 식으로도 확인됩니다. $X^2 = X(X + Y) - XY$이고 $Y^2 = Y(X + Y) - XY$이므로 $J \subseteq I$이고, $X$와 $Y$는 두 근기에 모두 속합니다. 두 아이디얼은 같지 않습니다. $J$의 원소에는 전체 차수가 $1$인 항이 없으므로 $X + Y \notin J$입니다.
:::

:::counterexample[$\mathbb{R}$ 위의 $X^2 + Y^2$과 원점]
$\mathbb{R}^2$에서 $X^2 + Y^2$의 영점은 원점 하나입니다. 원점에서 $0$인 $X$의 거듭제곱은 $(X^2 + Y^2)\mathbb{R}[X, Y]$에 들지 않습니다((5)의 (ii)). $\mathbb{C}^2$에서 보면 $X^2 + Y^2 = (X + iY)(X - iY)$의 영점은 두 직선이고, $X$는 이 직선 위의 점 $(i, 1)$에서 $0$이 아닙니다. 실수 점만 보면 다항식에 관한 정보가 모자랍니다.
:::

## 역사와 맥락

스티븐스(Jan Stevens)의 글은 이 강한 꼴을 그냥 힐베르트의 영점정리라 부르고, 공통 영점이 없는 아이디얼은 환 전체라는 약한 꼴을 그 특별한 경우로 설명합니다. 같은 글에 따르면 1929년의 라비노비치의 글은 약한 꼴이라는 말을 쓰지 않으며, 약한 꼴을 증명하는 데에는 그 앞에 나온 소거 이론의 문헌을 인용합니다.

## 확인 질문

:::check[(1)에서 약한 꼴의 (2)를 되찾을 수 있는가?]
있습니다. $\mathbf{Z}(I) = \emptyset$이면 $\operatorname{rad} I = \operatorname{Van}(\emptyset) = P$입니다. 그러면 $1 \in \operatorname{rad} I$이고 $1$의 거듭제곱은 $1$이므로 $1 \in I$입니다.
:::

:::check[$n = 1$이고 $I = X_1^2(X_1 - 1)P$이면 $\operatorname{Van}(\mathbf{Z}(I))$는?]
$\mathbf{Z}(I) = \{0, 1\}$이고(길이 $1$인 열을 수처럼 썼습니다) 여기서 $0$인 다항식은 $X_1(X_1 - 1)$의 배수입니다. $\bigl(X_1(X_1 - 1)\bigr)^2 = (X_1 - 1) \cdot X_1^2(X_1 - 1) \in I$이므로 (1)과 맞습니다.
:::

:::check[$I \subseteq J$이고 $\mathbf{Z}(I) = \mathbf{Z}(J)$이면 $I = J$인가?]
아닙니다. $n \ge 1$일 때 $I = X_1^2P$, $J = X_1P$이면 공통 영점이 같지만 $X_1 \notin I$입니다. 두 아이디얼이 모두 근기 아이디얼이면 (4)의 (i)에 의해 $I = J$입니다.
:::
