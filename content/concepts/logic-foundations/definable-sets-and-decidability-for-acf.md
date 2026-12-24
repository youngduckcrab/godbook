---
title: 대수적으로 닫힌 체의 정의가능 집합
title_en: Definable sets and decidability for algebraically closed fields
aliases: [대수적으로 닫힌 체의 이론의 결정가능성, 슈발레의 정리의 집합 꼴, 복소수체의 이론의 결정가능성, constructible sets, decidability of ACF, decidability of the theory of the complex field]
kind: theorem
field: logic-foundations
msc: ["03C60", "03B25", "03C10"]
level: undergrad
summary: 대수적으로 닫힌 체에서 정의가능한 집합은 다항식의 값이 0 이라는 조건 유한 개를 연결사로 이은 것과 같다. 그래서 체 자신의 정의가능한 부분집합은 유한집합과 여집합이 유한한 집합뿐이고, 복소수체에서 실수 전체나 정수 전체는 정의가능하지 않다. 표수를 정하면 대수적으로 닫힌 체에서 참인 문장 전체는 결정가능하다.
requires: [quantifier-elimination-for-algebraically-closed-fields, completeness-of-acf-and-lefschetz-principle, algebraically-closed-field, fields-as-structures, quantifier-elimination-criterion, definable-set, minimal-and-order-minimal-structures, decidable-theory-in-a-sublanguage, true-arithmetic-is-not-axiomatizable, formula-with-parameters, theory-and-elementary-equivalence, theories-that-decide-every-sentence, satisfaction-in-a-structure, term-and-first-order-formula, first-order-language, structure-for-a-language, nonstandard-model-of-arithmetic, axiomatizable-theory, decidable-set-and-relation, godel-numbering-of-strings, numeral-and-substitution-are-primitive-recursive, code-of-finite-sequence, primitive-recursive-function, mathematical-induction, finite-set, subset-of-finite-set, set-operations, function, prime-number, field, integral-domain, characteristic-of-a-ring, polynomial-ring-in-several-variables, substitution-in-several-variables, algebraic-set, polynomials-vanishing-everywhere-in-several-variables, complex-field, complex-conjugate, modulus-of-complex-number, square-root-exists]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Some algebraic structures 장의 첫 문단, algebraic.tex:8–12; Strongly minimal theories 장, Strong minimality 절, geometry.tex:217–230"
    checked: original
    note: "한 변수의 정의가능한 부분집합이 모두 유한하거나 여집합이 유한한 구조를 'minimal structure' 라 부르는 대목(223행)이 (2)와 견줄 곳이다. 장의 첫 문단은 대수적으로 닫힌 체의 양화사 제거를 가환대수에서 'Chevalley's Theorem on constructible sets' 라 부른다고 적는다(9행). (4)는 그 정리를 다항식 사상의 상에 대해 말한 것이다."
  - ref: mathlib4-model-theory
    loc: "genericMonicPoly, genericMonicPolyHasRoot, Theory.ACF, Mathlib/ModelTheory/Algebra/Field/IsAlgClosed.lean:54–82; mvPolynomial_zeroLocus_definable, Mathlib/ModelTheory/Algebra/Ring/Definability.lean:27–42"
    checked: original
    note: "(5)의 증명에서 쓰는 공리꼴과 견줄 곳이다. 이 파일도 차수마다 문장 하나를 두며, 계수를 변수로 둔 모닉 다항식을 자유 가환환의 원소로 적는다. (5)의 증명은 괴델 수를 계산하려고 x₁ 을 부정원으로 두고 곱과 합을 되풀이한 항을 쓴다. mvPolynomial_zeroLocus_definable 은 체 위의 다항식 유한 개의 공통 영점의 집합이 그 계수들을 매개변수로 하여 정의가능하다는 것이고, (1)의 (iii)에서 부등식이 없는 경우이다."
  - ref: stacks-project-algebra
    loc: "Images of ring maps of finite presentation 절, Chevalley's Theorem(theorem-chevalley)의 진술과 증명, algebra.tex:5652–5716"
    checked: original
    note: "유한 표시를 갖는 환 준동형 R → S 가 주는 스펙트럼 사이의 사상에서 constructible 부분집합의 상이 다시 constructible 이라는 정리이다. (4)는 대수적으로 닫힌 체의 점에서, 다항식 사상의 상에 대해 말한 것이다. 출처는 변수가 하나인 경우로 줄여 증명하고, 이 항목은 양화사 제거에서 얻는다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
언어 $L_{\mathrm{ring}}$, 체를 구조로 보는 약속, $f \in \mathbb{Z}[X_1, \dots, X_n]$의 값 $f(\vec{a})$는 [[fields-as-structures|체를 구조로 보기]]의 것이고, 대수적으로 닫힌 체는 [[algebraically-closed-field|대수적으로 닫힌 체]]의 것이다. 정의가능한 집합과 "매개변수 없이 정의가능하다", 정의가능한 함수는 [[definable-set|정의가능한 집합]]의 것이다. 결정가능한 문장 집합은 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이다. $F$의 원소의 길이 $n$인 열 전체의 집합을 $F^n$으로 쓰고, $f \in F[X_1, \dots, X_n]$의 $\vec{a} \in F^n$에서의 값 $f(\vec{a})$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다. 함수 $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]]의 것이다. 아래에서 $F$는 대수적으로 닫힌 체이고 $n, m \ge 0$은 정수이다. 다음이 성립한다.

1. (정의가능한 집합의 꼴) $X \subseteq F^n$이라 하자.
   - (i) $X$가 정의가능한 것은 정확히, 정수 $l \ge 0$과 $f_1, \dots, f_l \in F[X_1, \dots, X_n]$과 집합 $\Delta \subseteq \{0, 1\}^{\{1, \dots, l\}}$이 있어, 모든 $\vec{a} \in F^n$에서 $\vec{a} \in X$인 것이 정확히 다음 함수 $\delta$가 $\Delta$의 원소일 때이다: $f_j(\vec{a}) = 0$이면 $\delta(j) = 1$, 아니면 $\delta(j) = 0$.
   - (ii) $X$가 매개변수 없이 정의가능한 것은 정확히 (i)의 $f_1, \dots, f_l$을 $\mathbb{Z}[X_1, \dots, X_n]$에서 잡을 수 있을 때이다.
   - (iii) $X$가 정의가능한 것은 정확히, $X$가 다음 꼴의 집합 유한 개의 합집합일 때이다: $r \ge 0$과 $p_1, \dots, p_r, q \in F[X_1, \dots, X_n]$에 대한
     $$
     \begin{aligned}
     \{\vec{a} \in F^n : {}&p_1(\vec{a}) = \cdots \\
     &\ = p_r(\vec{a}) = 0, \\
     &q(\vec{a}) \ne 0\}.
     \end{aligned}
     $$
2. ($F$의 부분집합) $Y \subseteq F$가 정의가능한 것은 정확히 $Y$나 $F - Y$가 유한집합일 때이다. 따라서 대수적으로 닫힌 체는 [[minimal-and-order-minimal-structures|최소인 구조와 순서최소인 구조]]의 뜻으로 최소인 구조이다.
3. (복소수체에서 정의가능하지 않은 집합) $\mathbb{C}$의 부분집합 $\iota(\mathbb{R})$, $\iota(\mathbb{Q})$, $\iota(\mathbb{Z})$, $\{z \in \mathbb{C} : |z| = 1\}$은 $L_{\mathrm{ring}}$-구조 $\mathbb{C}$에서 정의가능하지 않다. $z$에 켤레복소수 $\overline{z}$를 대응시키는 함수 $\mathbb{C} \to \mathbb{C}$도 정의가능하지 않다.
4. (다항식 사상의 상) $X \subseteq F^n$이 정의가능하고 $p_1, \dots, p_m \in F[X_1, \dots, X_n]$이면
   $$
   \{\langle p_1(\vec{a}), \dots, p_m(\vec{a}) \rangle : \vec{a} \in X\}
   $$
   는 $F^m$의 정의가능한 부분집합이다. 따라서 이 상은 (1)의 (iii)의 꼴이다.
5. (결정가능성) $p$가 소수이거나 $0$이면, 표수가 $p$인 대수적으로 닫힌 체에서 참인 $L_{\mathrm{ring}}$-문장 전체의 집합은 결정가능하다. 이 집합은 표수가 $p$인 대수적으로 닫힌 체를 어느 것으로 잡아도 같다. 특히 $\mathbb{C}$에서 참인 $L_{\mathrm{ring}}$-문장 전체의 집합은 결정가능하다.
:::

:::english
The language $L_{\mathrm{ring}}$, fields as structures and the values $f(\vec{a})$ of $f \in \mathbb{Z}[X_1, \dots, X_n]$ are those of the entry on fields as structures, and algebraically closed fields are those of the entry of that name. Definable sets, sets definable without parameters and definable functions are those of the entry on definable sets; decidable sets of sentences are those of the entry on decidable sets of axioms. $F^n$ is the set of sequences of length $n$ of elements of $F$, and $\iota : \mathbb{R} \to \mathbb{C}$ is the map of the entry on the complex field. Below $F$ is an algebraically closed field and $n, m \ge 0$ are integers.

1. (The form of definable sets) Let $X \subseteq F^n$.
   - (i) $X$ is definable if and only if there are an integer $l \ge 0$, polynomials $f_1, \dots, f_l \in F[X_1, \dots, X_n]$ and a set $\Delta \subseteq \{0, 1\}^{\{1, \dots, l\}}$ such that for every $\vec{a} \in F^n$ we have $\vec{a} \in X$ exactly when the following function $\delta$ belongs to $\Delta$: $\delta(j) = 1$ if $f_j(\vec{a}) = 0$ and $\delta(j) = 0$ otherwise.
   - (ii) $X$ is definable without parameters if and only if the $f_1, \dots, f_l$ of (i) can be taken in $\mathbb{Z}[X_1, \dots, X_n]$.
   - (iii) $X$ is definable if and only if $X$ is a union of finitely many sets of the following form, for some $r \ge 0$ and $p_1, \dots, p_r, q \in F[X_1, \dots, X_n]$:
     $$
     \begin{aligned}
     \{\vec{a} \in F^n : {}&p_1(\vec{a}) = \cdots \\
     &\ = p_r(\vec{a}) = 0, \\
     &q(\vec{a}) \ne 0\}.
     \end{aligned}
     $$
2. (Subsets of $F$) $Y \subseteq F$ is definable if and only if $Y$ or $F - Y$ is finite. Hence algebraically closed fields are minimal structures in the sense of the entry on minimal and o-minimal structures.
3. (Sets not definable in the complex field) The subsets $\iota(\mathbb{R})$, $\iota(\mathbb{Q})$, $\iota(\mathbb{Z})$ and $\{z \in \mathbb{C} : |z| = 1\}$ of $\mathbb{C}$ are not definable in the $L_{\mathrm{ring}}$-structure $\mathbb{C}$. The function $\mathbb{C} \to \mathbb{C}$ sending $z$ to its conjugate $\overline{z}$ is not definable either.
4. (Images of polynomial maps) If $X \subseteq F^n$ is definable and $p_1, \dots, p_m \in F[X_1, \dots, X_n]$, then
   $$
   \{\langle p_1(\vec{a}), \dots, p_m(\vec{a}) \rangle : \vec{a} \in X\}
   $$
   is a definable subset of $F^m$. Hence this image has the form in (iii) of (1).
5. (Decidability) If $p$ is a prime or $0$, the set of all $L_{\mathrm{ring}}$-sentences true in an algebraically closed field of characteristic $p$ is decidable. This set is the same for every algebraically closed field of characteristic $p$. In particular the set of all $L_{\mathrm{ring}}$-sentences true in $\mathbb{C}$ is decidable.
:::

## 직관

양화사 없는 논리식은 다항식 유한 개의 값이 $0$인지만 봅니다. 한 변수의 다항식은 영다항식이 아니면 근이 유한 개이므로, 유한 개의 다항식의 근을 모두 빼고 나면 남은 원소들은 어느 다항식의 근도 아니어서 서로 구별되지 않습니다. 그 원소들은 모두 집합에 들거나 모두 들지 않습니다. 그래서 정의가능한 부분집합은 유한집합이거나 여집합이 유한합니다.

복소수체에서 실수 전체는 무한하고 실수가 아닌 복소수도 무한히 많습니다. 더하기와 곱하기로 실수를 골라낼 수 없다는 뜻입니다. 실수체에서는 $\exists x_2 (x_2^2 = x_1)$이 "$0$ 이상"을 말하지만, 복소수체에서는 모든 원소가 제곱이어서 이 논리식이 아무것도 가르지 못합니다.

(4)는 양화사 제거를 기하의 말로 바꾼 것입니다. 상에 든다는 것은 "그런 $\vec{a}$가 있다"는 말이고, 양화사를 없애면 다항식 조건이 됩니다. 다만 등식만으로는 모자라고 "$0$이 아니다"가 함께 필요합니다.

(5)는 표수를 정한 이론이 모든 문장을 가른다는 것에서 나옵니다. 문장과 그 부정 가운데 하나는 공리에서 증명되므로, 증명을 차례로 뒤지면 언젠가 답이 나옵니다. 공리가 무한히 많지만 어떤 문장이 공리인지는 판정할 수 있습니다. 산술의 표준 모형 $\mathfrak{N}$에서 참인 문장 전체는 결정가능하지 않으므로([[true-arithmetic-is-not-axiomatizable|𝔑 에서 참인 문장 전체는 결정가능한 공리 집합의 정리 전체가 아니다]]의 (3)), 이 점에서 복소수의 산술은 자연수의 산술보다 다루기 쉽습니다. (3)에서 정수 전체가 정의가능하지 않다는 것이 이것과 잘 맞습니다.

## 증명

:::idea
(1)은 양화사 제거로 얻은 논리식의 원자 논리식을 다항식으로 읽은 것이다. (2)와 (3)은 (1)과 근의 개수에서 나온다. (5)는 괴델 수를 계산하기 쉬운 공리를 골라 부분 언어의 이론의 결정가능성에 넣는다.
:::

:::hint
(2)에서 영다항식이 아닌 $f_j$들의 근을 모두 모은 집합은 유한하다. 그 밖의 두 원소에서 (1)의 $\delta$는 어떻게 다른가?
:::

:::hint
(5)에서 "차수가 $n$인 모닉 다항식에 근이 있다"를 적을 때, 부정원으로 $x_1$을 쓰고 $u_{k+1} = u_k \cdot x_1 + x_{k+2}$처럼 항을 되풀이해 만들면 괴델 수도 되풀이로 계산된다.
:::

:::proof
"구조의 (n)"은 [[fields-as-structures|체를 구조로 보기]]의 (n), "정의가능의 (n)"은 [[definable-set|정의가능한 집합]]의 (n), "대입의 (n)"은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (n)이다. $\lambda : \mathbb{Z} \to F$는 구조의 항목의 환 준동형 $\lambda_F$이다.

**1의 증명.** 먼저 다항식과 매개변수의 관계를 본다. 정수 $k \ge 0$과 $F$의 원소의 길이 $k$인 열 $\vec{c}$를 잡자.

(ㄱ) $g \in \mathbb{Z}[X_1, \dots, X_{n+k}]$이면, 모든 $\vec{a} \in F^n$에서 $f(\vec{a}) = g(\vec{a} \frown \vec{c})$인 $f \in F[X_1, \dots, X_n]$이 있다. 정수 $z$를 상수 다항식 $\lambda(z)$로 보내는 환 준동형 $\varphi : \mathbb{Z} \to F[X_1, \dots, X_n]$과 열 $X_1, \dots, X_n, c_1, \dots, c_k$에 대입의 (4)를 써서 $f = g^{\varphi}(X_1, \dots, X_n, c_1, \dots, c_k)$로 두면, $\vec{a}$에서의 대입 준동형에 대입의 (5)를 쓴 것이 이 등식이다. $k = 0$이어도 된다.

(ㄴ) 거꾸로 $f \in F[X_1, \dots, X_n]$이면, 어떤 $k$와 $\vec{c}$와 $g \in \mathbb{Z}[X_1, \dots, X_{n+k}]$에서 모든 $\vec{a}$에 대해 $f(\vec{a}) = g(\vec{a} \frown \vec{c})$이다. 받침 $\operatorname{supp} f$의 원소를 $\alpha_1, \dots, \alpha_k$로 늘어놓고 $c_j$를 $\alpha_j$에서의 계수로, $g = \sum_{j=1}^{k} X_{n+j} X_1^{\alpha_{j,1}} \cdots X_n^{\alpha_{j,n}}$으로 두면 된다. 여기서 $\alpha_{j,i}$는 $\alpha_j$의 $i$번째 성분이다.

(i) $X$가 정의가능하다고 하자. $F$는 양화사를 제거하는 이론 $T_{\mathrm{acf}}$의 모형이므로([[quantifier-elimination-for-algebraically-closed-fields|대수적으로 닫힌 체의 양화사 제거]]의 (2)) 정의가능의 (6)에 의해 어떤 $k$, $\vec{c}$와 양화사 없는 $(n+k)$-논리식 $A$가 $X$를 정의한다. [[quantifier-elimination-criterion|양화사 제거의 판정]]의 (1)의 (ii)에 의해, 원자 논리식인 $(n+k)$-논리식의 열 $C_1, \dots, C_l$과 $\Delta \subseteq \{0, 1\}^{\{1, \dots, l\}}$이 있어 $F \models A[\vec{a}, \vec{c}]$인 것은 정확히 $\vec{a} \frown \vec{c}$가 주는 진릿값 열이 $\Delta$에 들 때이다. 구조의 (4)의 (ii)에 의해 $C_j$마다 $g_j \in \mathbb{Z}[X_1, \dots, X_{n+k}]$가 있어 $F \models C_j[\vec{a}, \vec{c}]$인 것은 정확히 $g_j(\vec{a} \frown \vec{c}) = 0$일 때이다. (ㄱ)으로 $g_j$에서 $f_j$를 얻으면 된다.

거꾸로 $f_1, \dots, f_l$과 $\Delta$가 주어졌다고 하자. (ㄴ)과 구조의 (4)의 (i)에 의해 $\{\vec{a} : f_j(\vec{a}) = 0\}$은 논리식 $[g_j = 0]$과 $\vec{c}_j$로 정의된다. $X$는 이 집합 $l$개와 그 여집합으로 만든 교집합 유한 개의 합집합이므로 정의가능의 (1)의 (i)에 의해 정의가능하다.

(ii) (i)의 증명에서 $k = 0$이면 $f_j$ 대신 $g_j$를 쓰면 되고, 거꾸로 $f_j \in \mathbb{Z}[X_1, \dots, X_n]$이면 매개변수 없이 $[f_j = 0]$을 쓰면 된다.

(iii) (i)의 $X$는 $\delta \in \Delta$마다 "$\delta(j) = 1$인 모든 $j$에서 $f_j(\vec{a}) = 0$이고 $\delta(j) = 0$인 모든 $j$에서 $f_j(\vec{a}) \ne 0$"인 $\vec{a}$ 전체를 모은 것이다. $F$는 정역이므로 뒤의 조건은 그런 $f_j$의 곱 $q$(없으면 $1$)의 값이 $0$이 아니라는 것이다. $\Delta$는 유한집합이다. 거꾸로 그런 꼴의 집합은 (i)에 의해 정의가능하고, 유한 개의 합집합도 그러하다(정의가능의 (1)의 (i)).

**2의 증명.** $Y$가 정의가능하면 (1)의 (i)을 $n = 1$에 써서 $f_1, \dots, f_l \in F[X_1]$과 $\Delta$를 얻는다. $f_j \ne 0$인 $j$에서 $\{\langle a \rangle : f_j(a) = 0\}$은 유한집합이다. [[algebraic-set|대수적 집합]]의 (6)의 (ii)에 의해 이 집합은 유한집합이거나 $F^1$인데, $F$가 무한집합이므로(대수적으로 닫힌 체의 (4)) $F^1$이면 $f_j = 0$이기 때문이다([[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)). 이 유한집합들의 합집합 $Z$는 유한집합이다. $Z$ 밖의 $\langle a \rangle$에서 (1)의 $\delta$는 $f_j = 0$인 $j$에서 $1$, 다른 $j$에서 $0$인 함수로 모두 같다. 이 $\delta$가 $\Delta$의 원소가 아니면 $Y$의 원소는 모두 $Z$에서 나오므로 $Y$는 유한집합이고, $\Delta$의 원소이면 $F - Y$가 유한집합이다. 거꾸로 유한집합은 정의가능하고(정의가능의 (2)의 (ii)) 그 여집합도 정의가능하다. $F$는 무한집합이므로 최소인 구조의 정의를 만족한다.

**3의 증명.** $\mathbb{C}$는 대수적으로 닫힌 체이다. (2)에 의해, 무한집합이면서 여집합도 무한집합임을 보이면 된다. $\iota$는 단사이므로 $\iota(\mathbb{Z})$, $\iota(\mathbb{Q})$, $\iota(\mathbb{R})$은 무한집합이고, 서로 다른 복소수 $ki$($k$는 자연수)는 이 세 집합의 어느 것에도 들지 않는다. $0 \le x \le 1$인 실수 $x$마다 $x + \sqrt{1 - x^2}\, i$의 절댓값은 $1$이고 실수부가 $x$이므로 절댓값이 $1$인 복소수는 무한히 많으며, $\iota(k)$($k \ge 2$)는 모두 절댓값이 $1$이 아니다.

켤레를 취하는 함수가 정의가능하다고 하자. $z$에 $z$를 대응시키는 함수도 정의가능하고(정의가능의 (3)의 (ii)) $\{\langle z, w \rangle : z = w\}$도 정의가능하므로, 정의가능의 (3)의 (iii)에 의해 $\{z \in \mathbb{C} : z = \overline{z}\}$가 정의가능하다. $z = \overline{z}$인 것은 정확히 $\operatorname{Im} z = 0$일 때이므로([[complex-conjugate|켤레복소수]]의 (4)) 이 집합은 $\iota(\mathbb{R})$이고, 앞에서 보인 것과 어긋난다.

**4의 증명.** $F^{m+n}$의 원소를 $\vec{b} \frown \vec{a}$($\vec{b} \in F^m$, $\vec{a} \in F^n$)로 쓴다. $\vec{a} \in X$인 $\vec{b} \frown \vec{a}$ 전체의 집합은 정의가능하고(정의가능의 (1)의 (iii)), $1 \le j \le m$마다 $p_j(\vec{a}) - b_j = 0$인 $\vec{b} \frown \vec{a}$ 전체의 집합은 $\vec{b} \frown \vec{a}$의 다항식 하나의 값이 $0$이라는 조건으로 주어지므로 (1)의 (i)에 의해 정의가능하다. 이 집합 $m + 1$개의 교집합을 $W$라 하면, 진술의 집합은 $\vec{b} \frown \vec{a} \in W$인 $\vec{a}$가 있는 $\vec{b}$ 전체이다. 정의가능의 (1)의 (i), (iv)에 의해 정의가능하다.

**5의 증명.** 이 집합이 체를 어느 것으로 잡아도 같다는 것은 [[completeness-of-acf-and-lefschetz-principle|레프셰츠 원리]]의 (1)의 (ii)이다. [[decidable-theory-in-a-sublanguage|부분 언어의 이론의 결정가능성]]의 (4)를 $L = L_{\mathrm{ring}} \subseteq L_A$에 쓴다. 그러려면 결정가능하고, 모형이 정확히 표수가 $p$인 대수적으로 닫힌 체인 $L_{\mathrm{ring}}$-이론 $\Lambda_p$를 하나 만들면 된다. 그러면 레프셰츠 원리의 (1)의 (ii)에 의해 $\Lambda_p$는 모든 $L_{\mathrm{ring}}$-문장을 가른다. 두 이론의 모형이 같으면 귀결이 같기 때문이다.

*공리.* 항 $u_0, u_1, \dots$를 $u_0 = \dot{s}\dot{0}$, $u_{k+1} = (u_k \mathbin{\dot{\times}} x_1) \mathbin{\dot{+}} x_{k+2}$로 정하고, 문장
$$
\begin{aligned}
&D_n = \forall x_{n+1} \forall x_n \cdots \forall x_2 \\
&\qquad \exists x_1\, u_n \doteq \dot{0}
\end{aligned}
$$
을 정한다($n = 0$이면 $\forall$이 없다). $F$가 체이고 $s$가 $F$ 위의 할당이면 $k$에 대한 귀납으로
$$
u_k^F[s] = b_1^{\,k} + \sum_{i=1}^{k} b_{i+1} b_1^{\,k-i}
$$
이다. 여기서 $b_i = s(x_i)$이다. 만족의 정의([[satisfaction-in-a-structure|항의 값과 만족]])를 양화사마다 쓰면, $n \ge 1$에서 $F \models D_n$인 것은 정확히 $F$의 모든 $b_2, \dots, b_{n+1}$에 대하여 $n$차 모닉 다항식 $Y^n + \sum_{i=1}^{n} b_{i+1} Y^{n-i}$가 $F$ 안에 근을 가질 때, 곧 $F$ 위의 $n$차 모닉 다항식이 모두 근을 가질 때이다. 대수적으로 닫힌 체의 (1)의 (라)에 의해 모든 $n \ge 1$에서 $F \models D_n$인 것은 정확히 $F$가 대수적으로 닫혀 있을 때이다.

$p$가 소수이면 $\Xi_p = \{\underline{p} \doteq \dot{0}\}$, $p = 0$이면 $\Xi_0 = \{\neg\, \underline{n+1} \doteq \dot{0} : n \ge 0\}$으로 두고
$$
\Lambda_p = T_{\mathrm{field}} \cup \{D_{n+1} : n \ge 0\} \cup \Xi_p
$$
로 둔다. 구조의 (6)의 (i)과 환의 표수의 (1), (3)에 의해, 체 $F$가 $\Xi_p$의 모형인 것은 정확히 표수가 $p$일 때이다. 표수가 $0$이면 $n + 1 \ge 1$에서 $(n+1) \cdot 1 \ne 0$이고, 표수가 소수 $q$이면 $q \cdot 1 = 0$이기 때문이다. $\Xi_0$에서 $n + 1$이 소수일 필요는 없다. 따라서 $\Lambda_p$의 모형은 정확히 표수가 $p$인 대수적으로 닫힌 체이다.

*결정가능.* 부분 언어의 이론의 결정가능성의 (5)의 (i)에 의해 $\{D_{n+1} : n \ge 0\}$과 $\Xi_0$이 결정가능함을 보이면 된다. 나머지는 유한집합이다. 괴델 수의 계산은 [[godel-numbering-of-strings|기호열의 괴델 수]]의 (1), (2)와 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (1), (2)를 쓴다. $\operatorname{sc}(x_{k+2}) = 8k + 20$이므로 $\ulcorner \langle x_{k+2} \rangle \urcorner = 16k + 41$이고, $\ulcorner \langle x_1 \rangle \urcorner = 25$이다. $\varepsilon_0 = \operatorname{code}(144, 400)$은 기호열 $\langle \dot{+}, \dot{\times} \rangle$의 괴델 수이다. $1$자리 함수 $v$, $z$를
$$
\begin{aligned}
&v(0) = \operatorname{conc}(161, 97), \\
&v(k+1) \\
&\ = \operatorname{conc}\bigl(\varepsilon_0, \operatorname{conc}(\operatorname{conc}(v(k), 25), \\
&\qquad\qquad 16k + 41)\bigr), \\
&z(0) = 0, \\
&z(k+1) \\
&\ = \operatorname{conc}\bigl(\operatorname{app}(23, 8k + 20), z(k)\bigr)
\end{aligned}
$$
으로 정하면 둘 다 원시 재귀 함수이다. 항은 기호를 앞에 적는 기호열이므로 $u_{k+1}$은 $\langle \dot{+}, \dot{\times} \rangle$, $u_k$, $\langle x_1 \rangle$, $\langle x_{k+2} \rangle$을 차례로 이어 붙인 것이고, 귀납으로 $v(k) = \ulcorner u_k \urcorner$이다. $z(k)$는 $\forall x_{k+1} \forall x_k \cdots \forall x_2$에 해당하는 기호열의 괴델 수이다($k = 0$이면 빈 기호열). 그러므로
$$
\begin{aligned}
&\ulcorner D_n \urcorner = \operatorname{conc}\bigl(z(n), \\
&\quad \operatorname{conc}(\operatorname{app}(27, 12), \\
&\qquad \operatorname{conc}(\operatorname{conc}(31, v(n)), 97))\bigr)
\end{aligned}
$$
이고, $n$에서의 값이 $\ulcorner D_{n+1} \urcorner$인 함수는 원시 재귀 함수이다. $D_{n+1}$에는 $\forall$이 $n + 1$번 나오므로 그 길이는 $n$보다 크고, 길이는 괴델 수 이하이므로(기호열의 괴델 수의 (3)) $n \le \ulcorner D_{n+1} \urcorner$이다. 부분 언어의 이론의 결정가능성의 (5)의 (ii)에 의해 $\{D_{n+1} : n \ge 0\}$은 결정가능하다.

$\Xi_0$의 문장의 괴델 수는
$$
\begin{aligned}
&\ulcorner \neg\, \underline{n+1} \doteq \dot{0} \urcorner \\
&\ = \operatorname{conc}\bigl(7, \operatorname{conc}(\\
&\qquad \operatorname{conc}(31, \operatorname{num}(n+1)), 97)\bigr)
\end{aligned}
$$
이고, 이 문장에는 $\dot{s}$가 $n + 1$번 나오므로 여기서도 $n$은 괴델 수보다 작다. 그래서 $\Xi_0$도 결정가능하다.
:::

## 예시와 반례

:::example[상이 등식만으로 적히지 않는 다항식 사상]
$\langle x, y \rangle$에 $\langle x, xy \rangle$을 대응시키는 함수 $F^2 \to F^2$의 상을 $W$라 합시다. $u \ne 0$이면 $\langle u, v \rangle$은 $\langle u, vu^{-1} \rangle$의 상이고, $u = 0$이면 $v = 0$인 것만 나옵니다. 그래서
$$
\begin{aligned}
W = {}&\{\langle u, v \rangle : u \ne 0\} \\
&\cup \{\langle 0, 0 \rangle\}
\end{aligned}
$$
이고 (1)의 (iii)의 꼴입니다. $W$는 다항식들의 공통 영점의 집합이 아닙니다. $W$에서 값이 늘 $0$인 다항식 $f$에 대해 $X_1 f$는 $F^2$ 전체에서 값이 $0$이므로 $X_1 f = 0$이고 $f = 0$입니다. 그러면 공통 영점의 집합은 $F^2$ 전체인데 $\langle 0, 1 \rangle \notin W$입니다. 상을 적으려면 등식 말고 "$0$이 아니다"가 있어야 합니다.
:::

:::example[1 의 거듭제곱근]
자연수 $k$마다 $\{z \in \mathbb{C} : z^k = 1\}$은 유한집합이고 논리식 $[X_1^k - 1 = 0]$으로 정의됩니다. 그러나 $1$의 거듭제곱근 전체, 곧 어떤 자연수 $k$에서 $z^k = 1$인 $z$ 전체의 집합은 정의가능하지 않습니다. 무한집합이고, $2, 3, 4, \dots$이 모두 들지 않아 여집합도 무한집합이기 때문입니다. "어떤 $k$"는 정수를 훑는 말이고 $L_{\mathrm{ring}}$의 양화사는 체의 원소만 훑습니다.
:::

:::counterexample[실수체에서 0 이상인 수]
$L_{\mathrm{ring}}$-구조 $\mathbb{R}$에서 논리식 $\exists x_2 [X_2^2 - X_1 = 0]$은 $0$ 이상인 실수 전체를 정의합니다. 이 집합도 그 여집합도 무한집합이므로 $\mathbb{R}$은 최소인 구조가 아닙니다. (2)에서 $F$가 대수적으로 닫혀 있다는 가정을 뺄 수 없습니다.
:::

:::counterexample[산술의 표준 모형]
$\mathfrak{N}$에서 참인 $L_A$-문장 전체는 결정가능하지 않습니다([[true-arithmetic-is-not-axiomatizable|𝔑 에서 참인 문장 전체는 결정가능한 공리 집합의 정리 전체가 아니다]]의 (3)). $\mathfrak{N}$도 덧셈과 곱셈으로 이루어진 구조이므로, (5)는 덧셈과 곱셈이 있다는 것만으로 나오는 결과가 아닙니다. 대수적으로 닫힌 체에서는 표수를 정한 결정가능한 공리가 모든 문장을 가르고, $\mathfrak{N}$에서는 그런 공리가 없습니다.
:::

## 확인 질문

:::check[$\{i\}$는 $\mathbb{C}$에서 정의가능한가요? 매개변수 없이도 정의가능한가요?]
유한집합이므로 정의가능합니다. 매개변수 없이는 정의가능하지 않습니다. 켤레를 취하는 함수는 환 동형사상 $\mathbb{C} \to \mathbb{C}$이므로 $L_{\mathrm{ring}}$-구조 $\mathbb{C}$의 자기동형사상입니다. [[definable-set|정의가능한 집합]]의 (4)의 (ii)에 의해 매개변수 없이 정의가능한 집합은 이 함수로 자기 자신에 옮겨집니다. $i$는 $-i$로 옮겨지므로 $\{i\}$는 그런 집합이 아닙니다. $\{i, -i\}$는 $[X_1^2 + 1 = 0]$으로 정의됩니다.
:::

:::check[(5)의 증명에서 이론을 $T_{\mathrm{acf}} \cup \mathrm{Ch}_p$ 대신 $\Lambda_p$로 잡은 까닭은 무엇인가요?]
$T_{\mathrm{acf}}$의 문장에 들어 있는 $[q_n = 0]$은 원자 논리식을 늘어놓은 전사 하나를 정해 두고 고른 것입니다. 그 전사에 대해 아무것도 모르므로, 어떤 문장이 $T_{\mathrm{acf}}$의 원소인지 계산으로 판정할 수 있다는 것을 바로 말할 수 없습니다. $\Lambda_p$는 항을 직접 적은 문장으로 되어 있어 괴델 수를 계산할 수 있습니다. 두 이론은 모형이 같으므로 따라 나오는 문장도 같습니다.
:::
