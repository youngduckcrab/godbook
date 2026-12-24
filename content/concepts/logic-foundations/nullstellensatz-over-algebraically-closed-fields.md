---
title: 아무 대수적으로 닫힌 체 위의 영점정리
title_en: The Nullstellensatz over algebraically closed fields
aliases: [대수적으로 닫힌 체 위의 영점정리, 모형론으로 보는 힐베르트 영점정리, Hilbert's Nullstellensatz over an algebraically closed field, model-theoretic proof of the Nullstellensatz]
kind: theorem
field: logic-foundations
msc: ["03C60", "13A15", "14A10"]
level: undergrad
summary: 힐베르트 영점정리의 약한 꼴과 강한 꼴이 아무 대수적으로 닫힌 체 위에서 성립한다. 유한 개의 다항식의 계수만으로 가산인 대수적으로 닫힌 체를 하나 만들어 거기서 공통 영점을 얻고, 양화사 제거로 원래의 체에 옮겨 증명한다. 계수를 부분체에서 잡은 연립방정식에 해가 있으면 그 부분체 위에서 대수적인 해가 있다.
requires: [quantifier-elimination-for-algebraically-closed-fields, algebraically-closed-field, fields-as-structures, formula-with-parameters, quantifier-free-formulas-and-embeddings, elementary-substructure, formulas-of-countable-language-are-countable, countably-infinite-set, operations-on-countable-sets, recursion-theorem, ring, ring-homomorphism, subring, field, ideal, ideal-generated-by-finitely-many-elements, noetherian-ring, maximal-and-prime-ideals, quotient-ring, integral-domain, field-of-fractions, subfield, extension-field, algebraic-element-and-minimal-polynomial, polynomial-ring, degree-of-a-polynomial, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, algebraic-set, vanishing-ideal, radical-of-an-ideal, radical-membership, weak-nullstellensatz, strong-nullstellensatz, transcendence-of-e]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Some algebraic structures 장, Hilbert's Nullstellensatz 절, Proposition(prop_Nullstellensatz0), Hilbert's Nullstellensatz (model theoretic version)와 (standard version), algebraic.tex:687–937"
    checked: original
    note: "출처는 충분히 큰 대수적으로 닫힌 확대에서 해를 얻고, 원자 논리식의 집합을 유한 개로 줄이는 보조정리와 초등 확대로 원래의 체에 돌아온다. standard version 이 (2)의 앞의 등식이다. 이 항목도 다른 체에서 얻은 해를 초등성으로 옮긴다는 생각을 따르지만, 큰 확대를 쓰지 않고 유한 개의 계수로 만든 가산 환에서 소 아이디얼을 재귀로 정한다."
  - ref: mathlib4-model-theory
    loc: "Theory.ACF, modelField_of_modelACF, Mathlib/ModelTheory/Algebra/Field/IsAlgClosed.lean:77–125"
    checked: original
    note: "대수적으로 닫힌 체를 이론의 모형으로 다루는 부분이다. 이 항목의 증명에서 두 체를 같은 이론의 모형으로 보는 자리와 견줄 수 있다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.8 의 진술과 증명 p.9, 2.10 Theorem (Versions of HNS) p.10"
    checked: original
    note: "2.8 은 대수적으로 닫힌 체 위의 진아이디얼이 공통 영점을 갖는다는 것이고, (1)의 (i)이다. 2.10 은 영점정리의 여러 꼴이 서로 동치라는 것이다. 그 가운데 점마다 극대 아이디얼을 대응시키는 사상이 전단사라는 꼴이 (1)의 (iii)에, 소멸 아이디얼이 근기와 같다는 꼴에서 두 체가 같은 경우가 (2)의 앞의 등식에 해당한다. 출처는 계수의 체 K 와, 점을 잡는 대수적으로 닫힌 확대체 L 을 따로 둔다. 2.8 의 증명은 변수의 개수에 대한 귀납과 종결식으로 하고, 이 항목은 이론의 초등성으로 한다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n$이 $0$ 이상인 정수이며 $P = k[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 공통 영점의 집합 $\mathbf{Z}(I) \subseteq k^n$은 [[algebraic-set|대수적 집합]], $\operatorname{Van}$은 [[vanishing-ideal|점집합의 소멸 아이디얼]], 근기 $\operatorname{rad} I$는 [[radical-of-an-ideal|아이디얼의 근기]]의 것이다. 진아이디얼은 [[ideal|아이디얼]], 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것이다. "부분체 위에서 대수적"은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이다. 다음이 성립한다.

1. (약한 꼴)
   - (i) $I$가 $P$의 진아이디얼이면 $\mathbf{Z}(I) \ne \emptyset$이다.
   - (ii) $r \ge 0$이고 $f_1, \dots, f_r \in P$라 하자. $f_1, \dots, f_r$이 $k^n$ 안에 공통 영점을 갖지 않는 것은 정확히 $f_1h_1 + \cdots + f_rh_r = 1$인 $h_1, \dots, h_r \in P$가 있을 때이다.
   - (iii) $P$의 아이디얼 $M$이 극대 아이디얼인 것은 정확히 $M = \operatorname{Van}(\{a\})$인 $a \in k^n$이 있을 때이다.
2. (강한 꼴) $I$가 $P$의 아이디얼이면 $\operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I$이다. 곧 $f, f_1, \dots, f_r \in P$에 대하여, $f_1, \dots, f_r$의 $k^n$ 안의 모든 공통 영점에서 $f$의 값이 $0$인 것은 정확히
   $$
   f^m = f_1h_1 + \cdots + f_rh_r
   $$
   인 정수 $m \ge 1$과 $h_1, \dots, h_r \in P$가 있을 때이다.
3. (대수적으로 닫힌 체에서만) 체 $K$에 대하여 다음은 서로 동치이다.
   - (가) $K$는 대수적으로 닫혀 있다.
   - (나) 모든 $n \ge 0$에서, $K[X_1, \dots, X_n]$의 모든 진아이디얼이 $K^n$ 안에 공통 영점을 갖는다.
   - (다) $K[X_1]$의 모든 진아이디얼이 $K^1$ 안에 공통 영점을 갖는다.
4. (계수의 체 위에서 대수적인 해) $k_0$이 $k$의 [[subfield|부분체]]이고 $r \ge 0$, $f_1, \dots, f_r, g \in k_0[X_1, \dots, X_n]$이라 하자. 모든 $i$에서 $f_i(a) = 0$이고 $g(a) \ne 0$인 $a \in k^n$이 있으면, 그런 $a$ 가운데 모든 항이 $k_0$ 위에서 대수적인 것이 있다.
5. (복소수체의 경우) $k = \mathbb{C}$이면 (1)은 [[weak-nullstellensatz|힐베르트 영점정리의 약한 꼴]]의 (1)–(4)에서 $a$가 하나뿐이라는 말을 뺀 것이고, (2)는 [[strong-nullstellensatz|힐베르트 영점정리의 강한 꼴]]의 (1), (2)이다. 아래의 증명은 그 두 항목을 쓰지 않는다.
:::

:::english
Let $k$ be an algebraically closed field, $n \ge 0$ an integer and $P = k[X_1, \dots, X_n]$. The set of common zeros $\mathbf{Z}(I) \subseteq k^n$, the vanishing ideal $\operatorname{Van}$ and the radical $\operatorname{rad} I$ are those of the corresponding entries.

1. (Weak form)
   - (i) If $I$ is a proper ideal of $P$, then $\mathbf{Z}(I) \ne \emptyset$.
   - (ii) Let $r \ge 0$ and $f_1, \dots, f_r \in P$. Then $f_1, \dots, f_r$ have no common zero in $k^n$ if and only if $f_1h_1 + \cdots + f_rh_r = 1$ for some $h_1, \dots, h_r \in P$.
   - (iii) An ideal $M$ of $P$ is maximal if and only if $M = \operatorname{Van}(\{a\})$ for some $a \in k^n$.
2. (Strong form) If $I$ is an ideal of $P$, then $\operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I$. That is, for $f, f_1, \dots, f_r \in P$, the value of $f$ is $0$ at every common zero of $f_1, \dots, f_r$ in $k^n$ if and only if
   $$
   f^m = f_1h_1 + \cdots + f_rh_r
   $$
   for some integer $m \ge 1$ and some $h_1, \dots, h_r \in P$.
3. (Only for algebraically closed fields) For a field $K$ the following are equivalent.
   - (가) $K$ is algebraically closed.
   - (나) For every $n \ge 0$, every proper ideal of $K[X_1, \dots, X_n]$ has a common zero in $K^n$.
   - (다) Every proper ideal of $K[X_1]$ has a common zero in $K^1$.
4. (Solutions algebraic over the field of coefficients) Let $k_0$ be a subfield of $k$, $r \ge 0$ and $f_1, \dots, f_r, g \in k_0[X_1, \dots, X_n]$. If some $a \in k^n$ satisfies $f_i(a) = 0$ for all $i$ and $g(a) \ne 0$, then there is such an $a$ all of whose terms are algebraic over $k_0$.
5. (The case of the complex field) For $k = \mathbb{C}$, (1) is parts (1)–(4) of the entry on the weak form of Hilbert's Nullstellensatz without the uniqueness of $a$, and (2) is parts (1) and (2) of the entry on the strong form. The proof below does not use those two entries.
:::

## 직관

연립방정식 $f_1 = \cdots = f_r = 0$이 $1 = f_1h_1 + \cdots + f_rh_r$라는 뚜렷한 모순을 품고 있지 않다고 합시다. 그러면 어딘가에는 해가 있습니다. $f_1, \dots, f_r$을 모두 $0$으로 보는 환을 만들면, 그 환에서 $X_1, \dots, X_n$이 가리키는 원소가 곧 해입니다. 그 환을 더 큰 체에 넣으면 어떤 체 $E$ 안의 해가 됩니다.

문제는 이 해가 원래의 체 $k$에 있지 않다는 것입니다. 여기서 [[quantifier-elimination-for-algebraically-closed-fields|대수적으로 닫힌 체의 양화사 제거]]를 씁니다. "해가 있다"는 계수에 대한 $L_{\mathrm{ring}}$-논리식이고, 계수들이 두 체에서 같은 다항식 관계를 만족하면 이 논리식의 참도 같습니다. 그래서 $E$에서 해를 찾으면 $k$에도 해가 있습니다. $E$의 해를 $k$로 옮기는 것이 아니라, 해가 있다는 사실을 옮깁니다.

대수적으로 닫힌 $E$를 얻는 데에는 [[algebraically-closed-field|대수적으로 닫힌 체]]의 (6)을 쓰는데, 이것은 가산인 체에서 출발해야 합니다. $k$는 가산이 아닐 수 있으므로 $k$ 전체를 쓰지 않습니다. 다항식 $r$개에 나오는 계수는 유한 개이므로 그 계수와 $X_1, \dots, X_n$을 정수 계수로 묶은 가산 환만으로 충분합니다. 가산 환에서는 소 아이디얼도 원소를 차례로 살펴 정할 수 있습니다.

## 증명

:::idea
진아이디얼 $I$의 생성원의 계수를 부정원으로 바꾼 정수 계수 다항식환 $S$에서, $I$에 해당하는 아이디얼을 포함하는 소 아이디얼을 재귀로 정한다. 몫환의 분수체를 포함하는 가산인 대수적으로 닫힌 체 $E$에는 해가 있고, 양화사 제거로 $k$에도 해가 있다. 강한 꼴은 부정원을 하나 더한 약한 꼴에서 나온다.
:::

:::hint
$k$에서 $0$이 아닌, 계수들의 정수 계수 다항식은 $E$에서도 $0$이 아니어야 한다. 그러려면 소 아이디얼이 무엇을 피해야 하는가?
:::

:::hint
$x$가 $\mathfrak{p}$에 들지 않으면 $\mathfrak{p} + xS$는 피해야 할 집합 $U$와 만난다. $x$와 $y$가 모두 그러하면 $U$의 두 원소를 곱해 본다.
:::

:::proof
"구조의 (n)"은 [[fields-as-structures|체를 구조로 보기]]의 (n), "대입의 (n)"은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (n), "닫힌 체의 (n)"은 [[algebraically-closed-field|대수적으로 닫힌 체]]의 (n)이다. $v \in \mathbb{Z}[X_1, \dots, X_N]$과 단위원을 갖는 가환환 $R$의 원소의 길이 $N$인 열 $\vec{r}$에 대한 값 $v(\vec{r}) \in R$는 구조의 항목의 것이고, $R$이 다항식환일 때에도 쓴다. $\vec{r}$을 정해 두면 $v$에 $v(\vec{r})$을 대응시키는 함수는 $1$을 $1$로 보내는 환 준동형이며(대입의 (4)), $h : R \to R'$이 $1$을 $1$로 보내는 환 준동형이면 $h(v(\vec{r})) = v(h \circ \vec{r})$이다(구조의 (2)의 (ii)).

**1의 (i)의 증명.** $I$가 진아이디얼이라 하자.

*1단계: 계수를 부정원으로 바꾼다.* $P$는 뇌터 환이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)) $I = f_1P + \cdots + f_rP$인 $f_1, \dots, f_r$이 있다. 이 다항식들의 $0$이 아닌 계수를 모두 늘어놓은 열을 $\vec{c} = \langle c_1, \dots, c_l \rangle$이라 하자. $l = 0$일 수 있다. $S = \mathbb{Z}[X_1, \dots, X_{l+n}]$으로 두고, $v$에 $P$의 원소의 열 $c_1, \dots, c_l, X_1, \dots, X_n$에서의 값을 대응시키는 환 준동형을 $\varphi : S \to P$라 하자. $c_j$는 상수 다항식으로 읽는다. $f_i$의 항 $c_jX_1^{\alpha_1} \cdots X_n^{\alpha_n}$마다 $X_jX_{l+1}^{\alpha_1} \cdots X_{l+n}^{\alpha_n}$을 두고 모두 더한 것을 $F_i \in S$라 하면 $\varphi(F_i) = f_i$이다. $a \in k^n$에서의 대입 준동형 $P \to k$를 여기에 쓰면
$$
F_i(\vec{c} \frown a) = f_i(a)
$$
이다($1 \le i \le r$).

*2단계: 피해야 할 집합.* $v \in \mathbb{Z}[X_1, \dots, X_l]$에 $S$의 원소의 열 $X_1, \dots, X_l$에서의 값 $\hat{v} \in S$를 대응시킨다. 이것은 $v$를 $S$의 원소로 본 것이고, $\varphi(\hat{v})$는 상수 다항식 $v(\vec{c})$이다. 이제
$$
\begin{aligned}
U = \{\hat{v} : {}&v \in \mathbb{Z}[X_1, \dots, X_l], \\
&v(\vec{c}) \ne 0\}
\end{aligned}
$$
로 둔다. $1 \in U$이고, $k$가 정역이므로 $U$의 두 원소의 곱은 $U$에 속한다. $I_0 = \{w \in S : \varphi(w) \in I\}$는 $S$의 아이디얼이고 $F_1, \dots, F_r$을 원소로 갖는다. $I_0 \cap U = \emptyset$이다. $\hat{v}$가 두 집합에 모두 들면 $0$이 아닌 상수 $v(\vec{c})$가 $I$에 속하고, 그 역원을 곱하면 $1 \in I$가 되어 $I$가 진아이디얼이라는 것과 어긋나기 때문이다.

*3단계: 소 아이디얼.* $S$는 가산집합이다. $L_{\mathrm{ring}}$-항 전체의 집합은 가산이고([[formulas-of-countable-language-are-countable|1차 논리식과 문장 전체는 가산]]의 (1)), $S$의 원소는 모두 계수가 $0$ 이상인 두 다항식의 차이므로 구조의 (3)의 (ii)에 의해 두 항 $t$, $t'$에 대한 $P_t - P_{t'}$이다. 그래서 $S$는 항의 순서쌍 전체의 집합의 어떤 부분집합의 상이다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1), (2), (3)). 공집합이 아닌 가산집합에는 $\mathbb{N}$에서의 전사가 있으므로 전사 $e : \mathbb{N} \to S$를 하나 잡는다. $S$의 아이디얼의 열 $J_1, J_2, \dots$를 [[recursion-theorem|재귀 정리]]로 다음과 같이 정한다. $J_1 = I_0$이고,
$$
J_{m+1} = J_m + e(m)S
$$
가 $U$와 만나지 않으면 이것을 $J_{m+1}$로, 만나면 $J_{m+1} = J_m$으로 둔다. $e$를 정하고 나면 고르는 곳이 없다. 귀납으로 모든 $J_m$은 $U$와 만나지 않고 $J_m \subseteq J_{m+1}$이다. $\mathfrak{p} = \{w \in S : \text{어떤 } m \text{에서 } w \in J_m\}$으로 두면, 커지는 아이디얼의 열의 합집합이므로 $\mathfrak{p}$는 $I_0$을 포함하는 아이디얼이고 $\mathfrak{p} \cap U = \emptyset$이다.

$\mathfrak{p}$는 소 아이디얼이다. $1 \in U$이므로 진아이디얼이다. $x, y \in S$이고 $x \notin \mathfrak{p}$, $y \notin \mathfrak{p}$라 하자. $x = e(m)$인 $m$을 잡으면 $x \notin J_{m+1}$이므로 $J_m + xS$는 $U$와 만난다. 그래서 $q + xs \in U$인 $q \in \mathfrak{p}$, $s \in S$가 있고, 마찬가지로 $q' + ys' \in U$인 $q' \in \mathfrak{p}$, $s' \in S$가 있다. 두 원소의 곱은 $U$에 속하고, 이것은 $\mathfrak{p}$의 원소와 $xyss'$의 합이다. $xy \in \mathfrak{p}$이면 이 곱이 $\mathfrak{p} \cap U$에 속하여 모순이다. 따라서 $xy \notin \mathfrak{p}$이다.

*4단계: 해를 갖는 가산 체.* $D = S/\mathfrak{p}$는 정역이다([[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (3)). 그 분수체 $K$의 원소는 모두 $\iota_D(a)\iota_D(b)^{-1}$ 꼴이므로([[field-of-fractions|분수체]]의 (6)) $K$는 $S \times S$의 부분집합의 상이고 가산이다. 전사 $\mathbb{N} \to K$가 있으므로 닫힌 체의 (6)에 의해 $K$를 부분체로 갖는 대수적으로 닫힌 체 $E$가 있다. 표준 준동형 $S \to D$와 $\iota_D$와 포함 함수의 합성을 $\theta : S \to E$라 하자. $\theta$는 $1$을 $1$로 보내는 환 준동형이고, $\theta(w) = 0$인 것은 정확히 $w \in \mathfrak{p}$일 때이다. $1 \le j \le l$에서 $d_j = \theta(X_j)$, $1 \le i \le n$에서 $b_i = \theta(X_{l+i})$로 두면, $F_i \in \mathfrak{p}$이므로
$$
F_i(\vec{d} \frown \vec{b}) = \theta(F_i) = 0
$$
이다($1 \le i \le r$).

*5단계: $k$로 돌아온다.* $R = \{v(\vec{c}) : v \in \mathbb{Z}[X_1, \dots, X_l]\}$은 환 준동형의 상이므로 $k$의 부분환이고 $1 \in R$이다. $\sigma : R \to k$를 포함 함수라 하고, $\sigma' : R \to E$를 $\sigma'(v(\vec{c})) = \theta(\hat{v}) = v(\vec{d})$로 정한다. $v(\vec{c}) = 0$이면 $\varphi(\hat{v}) = 0$이므로 $\hat{v} \in I_0 \subseteq \mathfrak{p}$이고 $\theta(\hat{v}) = 0$이다. $v(\vec{c}) \ne 0$이면 $\hat{v} \in U$이므로 $\hat{v} \notin \mathfrak{p}$이고 $\theta(\hat{v}) \ne 0$이다. 앞의 것을 두 다항식의 차에 쓰면 $\sigma'$이 잘 정해지고, 뒤의 것에서 $\sigma'$은 단사이다. $\sigma'$은 $1$을 $1$로 보내는 환 준동형이고 $\sigma'(c_j) = d_j$이다.

$l$-논리식
$$
\begin{aligned}
A = {}&\exists x_{l+1} \cdots \exists x_{l+n} \\
&\quad \textstyle\bigwedge_{i=1}^{r} [F_i = 0]
\end{aligned}
$$
를 생각하자. 4단계에서 $E \models A[\sigma' \circ \vec{c}]$이다. 대수적으로 닫힌 체의 양화사 제거의 (4)에 의해 $k \models A[\sigma \circ \vec{c}]$, 곧 $k \models A[\vec{c}]$이다. 그러므로 모든 $i$에서 $F_i(\vec{c} \frown a) = 0$인 $a \in k^n$이 있고, 1단계의 등식에서 $f_i(a) = 0$이다. $a$는 $f_1, \dots, f_r$의 공통 영점이므로 $a \in \mathbf{Z}(I)$이다([[algebraic-set|대수적 집합]]의 (2)).

**1의 (ii), (iii)의 증명.** (ii) $I = f_1P + \cdots + f_rP$로 두면 공통 영점이 없는 것은 $\mathbf{Z}(I) = \emptyset$이라는 것이다. (i)에 의해 이때 $I = P$이고 $1 \in I$이다. 거꾸로 $1 = f_1h_1 + \cdots + f_rh_r$이면 공통 영점 $a$에서 $1 = 0$이 되므로 공통 영점이 없다. (iii) $\operatorname{Van}(\{a\})$는 극대 아이디얼이다([[vanishing-ideal|점집합의 소멸 아이디얼]]의 (4)). 거꾸로 $M$이 극대 아이디얼이면 진아이디얼이므로 (i)에 의해 $a \in \mathbf{Z}(M)$이 있고 $M \subseteq \operatorname{Van}(\{a\}) \ne P$이다. $M$이 극대이므로 $M = \operatorname{Van}(\{a\})$이다.

**2의 증명.** $f \in P$라 하자. $n + 1$개의 부정원을 쓰는 $Q = k[X_1, \dots, X_{n+1}]$과, [[radical-membership|근기에 속하는지 판정하기]]에서 $I$와 $f$로 만든 $Q$의 아이디얼 $J$를 생각하자. 그 항목의 (2)에 의해 $f \in \operatorname{Van}(\mathbf{Z}(I))$인 것은 정확히 $\mathbf{Z}(J) = \emptyset$일 때이다. $Q$에 (1)의 (i)을 쓰면 이것은 정확히 $1 \in J$일 때이고, 그 항목의 (3)에 의해 정확히 $f \in \operatorname{rad} I$일 때이다. 뒤의 문장은 $I = f_1P + \cdots + f_rP$에 앞의 등식을 쓴 것이다.

**3의 증명.** (가)이면 (1)의 (i)에 의해 (나)이고, (나)이면 (다)이다. (다)를 가정하고 $f \in K[X_1]$이 상수 다항식이 아니라 하자. $fh = 1$이면 $f$가 다항식환의 가역원이 되는데 가역원은 상수 다항식뿐이므로(여러 변수의 다항식환이 물려받는 성질의 (1)) $fK[X_1]$은 진아이디얼이다. 그 공통 영점은 $f$의 근이다. 따라서 $K$는 대수적으로 닫혀 있다.

**4의 증명.** $k_0$ 위에서 대수적인 $k$의 원소 전체를 $k_1$이라 하자. 닫힌 체의 (2)의 (iii)에 의해 $k_1$은 $k_0$을 포함하는 $k$의 부분체이고 대수적으로 닫혀 있다. 대수적으로 닫힌 체의 양화사 제거의 (3)에 의해 $k_1$은 $k$의 초등 부분구조이다. $f_1, \dots, f_r, g$의 $0$이 아닌 계수를 늘어놓은 열을 $\vec{c}$라 하고, 1단계처럼 계수를 부정원으로 바꾼 $F_1, \dots, F_r, G$를 만들면
$$
\begin{aligned}
A = {}&\exists x_{l+1} \cdots \exists x_{l+n} \\
&\quad \bigl(\textstyle\bigwedge_{i=1}^{r} [F_i = 0] \\
&\qquad \land \neg\, [G = 0]\bigr)
\end{aligned}
$$
에서 $k \models A[\vec{c}]$이다. $\vec{c}$는 $k_1$의 원소의 열이므로 $k_1 \models A[\vec{c}]$이고, $k_1^n$에 조건을 만족하는 $a$가 있다.

**5의 증명.** $\mathbb{C}$는 대수적으로 닫힌 체이고(닫힌 체의 (3)의 (i)), 진술을 견주면 된다. 증명에서 쓴 항목 가운데 [[radical-membership|근기에 속하는지 판정하기]]의 (2)와 (3)은 아무 체 위의 진술이다.
:::

## 예시와 반례

:::example[표수에 따라 달라지는 근기]
$n = 2$이고 $I = (X_1^2 - X_2^2)P$라 합시다. $k$의 표수가 $2$이면 $X_1^2 - X_2^2 = (X_1 - X_2)^2$입니다. $\mathbf{Z}(I)$는 $a_1 = a_2$인 점 전체이고, 이 집합에서 $X_1 - X_2$의 값이 $0$입니다. (2)가 말하는 거듭제곱은 $(X_1 - X_2)^2 \in I$입니다. 표수가 $2$가 아니면 $\langle 1, -1 \rangle$도 공통 영점이고 거기서 $X_1 - X_2$의 값은 $2 \ne 0$입니다. 그래서 이때에는 $X_1 - X_2$의 어떤 거듭제곱도 $I$에 들지 않습니다.
:::

:::example[유리수 계수의 연립방정식]
$f_1, \dots, f_r$이 $\iota(\mathbb{Q})$에 계수를 둔 다항식이고 $\mathbb{C}^n$에 공통 영점을 가지면, (4)에 의해 모든 항이 대수적 수인 공통 영점이 있습니다. [[transcendence-of-e|e 는 초월수이다]]의 (2)에 의해, $X_1X_2 - 1$의 영점 $\langle e, e^{-1} \rangle$의 항은 대수적 수가 아닙니다. 그러나 $\langle 2, 2^{-1} \rangle$도 영점입니다. 공통 영점이 모두 대수적 수로 이루어진다는 말은 아닙니다.
:::

:::counterexample[계수를 넣은 부분체 안의 해]
(4)에서 "$k_0$ 위에서 대수적인"을 "$k_0$에 속하는"으로 바꿀 수 없습니다. $k = \mathbb{C}$, $k_0 = \iota(\mathbb{Q})$이고 $f_1 = X_1^2 - 2$이면 공통 영점 $\pm\sqrt{2}$는 $k_0$ 위에서 대수적이지만 $k_0$에 속하지 않습니다.
:::

:::counterexample[원소가 두 개인 체]
$K = \mathbb{Z}_2$이고 $f = X_1^2 + X_1 + 1$이라 합시다. $f(0) = f(1) = 1$이므로 $f$는 근이 없고, $fK[X_1]$은 상수 다항식이 아닌 다항식이 생성하므로 진아이디얼입니다. (1)의 (i)이 성립하지 않습니다. 강한 꼴도 성립하지 않습니다. $g = X_1^2 + X_1$은 $K$의 모든 점에서 값이 $0$이므로 $g \in \operatorname{Van}(\mathbf{Z}(\{0\}))$이지만, $K[X_1]$은 정역이므로 $g$의 거듭제곱은 $0$이 아닙니다.
:::

## 확인 질문

:::check[3단계에서 $\mathfrak{p}$가 $U$와 만나지 않게 한 것은 어디에 쓰이나요?]
5단계에서 $\sigma'$이 단사라는 데 쓰입니다. 양화사 제거는 두 체에서 계수들이 만족하는 다항식 관계가 꼭 같을 때 쓸 수 있습니다. $I_0$만 포함하면 $k$에서 $0$인 것이 $E$에서도 $0$이 되지만, $k$에서 $0$이 아닌 것이 $E$에서 $0$이 될 수 있습니다. 예를 들어 $k = \mathbb{C}$이고 $I = \{0\}$, $l = 0$이면 $U$는 $0$이 아닌 정수 전체이고, $U$를 피하지 않으면 $\mathfrak{p}$가 소수 $5$를 원소로 가져 $E$의 표수가 $5$가 될 수 있습니다.
:::

:::check[$n = 0$이거나 $r = 0$이면 (1)의 (ii)는 무엇을 말하나요?]
$n = 0$이면 $k^0$의 점은 빈 열 하나이고 $f_1, \dots, f_r$은 상수입니다. 공통 영점이 없다는 것은 $0$이 아닌 $f_i$가 있다는 것이고, 그때 $f_i \cdot f_i^{-1} = 1$입니다. $r = 0$이면 모든 점이 공통 영점이고 $k^n$은 공집합이 아니며, 빈 합은 $0$이라 $1$이 될 수 없습니다. 두 쪽이 모두 거짓이어서 맞습니다.
:::
