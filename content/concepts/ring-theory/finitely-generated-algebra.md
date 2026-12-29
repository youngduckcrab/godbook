---
title: 가환환 위의 유한생성 대수
title_en: Finitely Generated Algebras over a Commutative Ring
aliases: [가환 R-대수, 유한생성 대수, 대수 준동형, 구조 사상, commutative R-algebra, algebra of finite type, finitely generated algebra, ring map of finite type]
kind: definition
field: ring-theory
msc: ["13E15", "13B25"]
level: undergrad
summary: 가환환 R 에서 오는 준동형을 갖춘 가환환을 가환 R-대수라 하고, 유한 개의 원소에 다항식을 대입해 모든 원소를 얻으면 유한생성이라 한다. 유한생성 가환 R-대수는 여러 변수의 다항식환의 몫환과 같은 것이고, R 이 극대 조건을 가지면 그것도 극대 조건을 갖는다.
requires: [ring, field, subring, ideal, ring-homomorphism, quotient-ring, homomorphism-through-a-quotient-ring, polynomial-ring, degree-of-a-polynomial, polynomial-ring-in-several-variables, substitution-in-several-variables, extension-field, dimension-over-a-field, module, generated-submodule, restriction-of-scalars, maximal-condition-on-submodules, hilbert-basis-theorem-for-the-maximal-condition, ring-of-fractions, integral-element-over-a-ring, integral-extension-basic-properties]
sources:
  - ref: stacks-project-algebra
    loc: "절 Ring maps of finite type and of finite presentation, Definition 00F3, algebra.tex:517–530; Lemma 00F4, algebra.tex:539–563; 절 Finite ring maps, Lemma 0D46, algebra.tex:671–695; 절 Noetherian rings, Lemma 00FN, algebra.tex:5997–6032"
    checked: original
    note: "출처는 환 준동형 R → S 가 유한형이라는 말을 R[x_1, …, x_n] 에서 S 로 가는 전사인 R-대수 준동형이 있는 것으로 정한다. 이 항목의 유한생성과 같은 조건이고, 이 항목은 생성하는 원소의 열을 먼저 정한 뒤 (2)에서 그 꼴로 옮긴다. (3)의 (iii)은 Lemma 00F4 의 (1)이고, 출처는 그 증명을 적지 않는다. 출처의 환에는 영환이 들어가지만 이 항목의 환은 1 ≠ 0 이므로 (2), (3)에서 진아이디얼과 멱영원이 아닌 원소만 다룬다. (4)는 Noetherian 환 위의 유한생성 환이 Noetherian 이라는 Lemma 00FN 을 이 강의의 극대 조건으로 적은 것이다. (5)의 앞 문장은 Lemma 0D46 의 (1)이다."
  - ref: stacks-project-fields
    loc: "절 Algebraic extensions, Lemma 0BID, fields.tex:785–804"
    checked: original
    note: "대수적 확대 E/F 에서 F 를 포함하는 E 의 부분환은 모두 체라는 보조정리이다. (6)의 (iv)는 E 가 F 위의 유한 확대체인 경우이고, 부분환도 유한 확대체라는 것을 함께 적었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고, 이 항목들에서 새로 쓴 증명과 끝의 경우(부정원 0 개·1 개, 체, 단위 아이디얼)를 다시 따졌다. 출처의 줄 번호를 원문에서 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1$을 갖는 [[ring|가환환]]이라 하자. 환 준동형은 [[ring-homomorphism|환 준동형]]의 것, 아이디얼과 진아이디얼은 [[ideal|아이디얼]]의 것, 부분환은 [[subring|부분환]]의 뜻이다. $R[X_1, \dots, X_n]$과 상수 다항식 $\kappa(c)$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 것이고, 계수를 옮긴 다항식 $f^{\eta}$와 대입은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다.

**가환 $R$-대수.** 단위원을 갖는 가환환 $A$와 $\eta(1) = 1$인 환 준동형 $\eta : R \to A$의 쌍을 **가환 $R$-대수**(commutative $R$-algebra)라 하고, $\eta$를 그 **구조 사상**(structure map)이라 한다. 구조 사상이 분명하면 $A$만 적는다. $r \in R$과 $a \in A$에 대하여 $\eta(r)a$를 $ra$로 쓴다. $A$는 이 스칼라배로, 곧 $\eta$를 따라 [[restriction-of-scalars|스칼라를 제한한]] $R$-[[module|가군]]이다.

$A$와 $A'$이 가환 $R$-대수이고 구조 사상이 $\eta$, $\eta'$일 때, $\theta(1) = 1$이고 $\theta \circ \eta = \eta'$인 환 준동형 $\theta : A \to A'$을 **$R$-대수 준동형**이라 한다. 전단사인 $R$-대수 준동형이 있으면 두 가환 $R$-대수가 **동형**이라 한다.

**생성.** $A$가 구조 사상이 $\eta$인 가환 $R$-대수이고 $n \ge 0$, $a = (a_1, \dots, a_n) \in A^n$이라 하자. $f \in R[X_1, \dots, X_n]$에 대하여 $f^{\eta}(a)$를 $f(a)$로 쓰고
$$
\begin{aligned}
&R[a_1, \dots, a_n] \\
&\quad = \{f(a) : f \in R[X_1, \dots, X_n]\}
\end{aligned}
$$
으로 쓴다. $R \subseteq A$가 [[integral-element-over-a-ring|가환환의 확대]]이고 $\eta$가 포함 함수이면 이것은 그 항목의 $R[a_1, \dots, a_n]$이다. $A = R[a_1, \dots, a_n]$이면 $a_1, \dots, a_n$이 가환 $R$-대수 $A$를 **생성한다**고 한다. 이런 유한 열이 있을 때 $A$를 **유한생성** 가환 $R$-대수(finitely generated algebra, algebra of finite type)라 한다.

다음이 성립한다. 아래에서 $A$는 구조 사상이 $\eta$인 가환 $R$-대수이고 $a_1, \dots, a_n \in A$이다.

1. (대입 준동형) $R[X_1, \dots, X_n]$은 구조 사상이 $\kappa$인 가환 $R$-대수이다. $f$를 $f(a)$로 보내는 함수 $R[X_1, \dots, X_n] \to A$는 모든 $k$에서 $X_k$를 $a_k$로 보내는 하나뿐인 $R$-대수 준동형이고, 그 상은 $R[a_1, \dots, a_n]$이다. $R[a_1, \dots, a_n]$은 $\eta(R)$을 포함하고 $a_1, \dots, a_n$을 원소로 갖는 $A$의 부분환이며, 그런 모든 부분환에 포함된다. $\theta : A \to A'$이 $R$-대수 준동형이면 모든 $f$에서 $\theta(f(a)) = f(\theta(a_1), \dots, \theta(a_n))$이다.
2. (다항식환의 몫환) $n \ge 0$이라 하자. $A$가 원소 $n$개의 열로 생성되는 것은 정확히, $R[X_1, \dots, X_n]$의 진아이디얼 $I$가 있어 $A$가 [[quotient-ring|몫환]] $R[X_1, \dots, X_n]/I$와 $R$-대수로 동형일 때이다. 이 몫환의 구조 사상은 $r$을 $r + I$로 보낸다.
3. (물려받기) $a_1, \dots, a_n$이 $A$를 생성한다고 하자.
   - (i) $J$가 $A$의 진아이디얼이면 $a_1 + J, \dots, a_n + J$가 $A/J$를 생성한다.
   - (ii) $g \in A$이고 $0$ 이상인 모든 정수 $m$에서 $g^m \ne 0$이면, [[ring-of-fractions|분수환]] $A_g$는 $\frac{a_1}{1}, \dots, \frac{a_n}{1}, \frac{1}{g}$로 생성된다.
   - (iii) $B$가 구조 사상이 $\psi : A \to B$인 유한생성 가환 $A$-대수이면, $B$는 $\psi \circ \eta$를 구조 사상으로 하는 유한생성 가환 $R$-대수이다.
4. (극대 조건) $R$이 [[maximal-condition-on-submodules|극대 조건]]을 갖고 $A$가 유한생성 가환 $R$-대수이면, 환 $A$는 극대 조건을 갖는다. 특히 체 위의 유한생성 가환 대수는 모두 극대 조건을 갖는다.
5. (가군으로 유한생성인 것과의 차이) $A$가 $R$-가군으로 [[generated-submodule|유한생성]]이면 $A$는 유한생성 가환 $R$-대수이다. [[polynomial-ring|다항식환]] $R[X]$는 $X$ 하나로 생성되는 가환 $R$-대수이지만 $R$-가군으로는 유한생성이 아니다.
6. (체 위에서) $R = k$가 [[field|체]]라 하자. 구조 사상 $\eta$는 단사이다. 그래서 $c \in k$와 $\eta(c)$를 같은 것으로 보고 $k \subseteq A$를 가환환의 확대로 본다.
   - (i) $a_1, \dots, a_n$이 $A$를 생성하는 것은 정확히 환 위에서 정수적인 원소의 뜻으로 $A = k[a_1, \dots, a_n]$일 때이다. $k$-대수 준동형은 $1$을 $1$로 보내고 $k$의 원소를 움직이지 않는 환 준동형이다.
   - (ii) $A$가 $k$의 유한 확대인 것은 정확히 $k$ 위의 벡터공간 $A$가 [[dimension-over-a-field|유한차원]]일 때이다.
   - (iii) 체 $L$이 가환 $k$-대수이고 $\dim_k L$이 유한이면 $L$을 **$k$ 위의 유한 확대체**라 부른다. 이것은 $L$이 부분체 $\eta(k)$의 [[extension-field|유한 확대]]라는 뜻이다.
   - (iv) $L$이 $k$ 위의 유한 확대체이고 $C$가 $k \subseteq C$인 $L$의 부분환이면 $C$는 체이고 $k$ 위의 유한 확대체이다.
:::

:::english
Let $R$ be a commutative ring with unity $1$. Ring homomorphisms, ideals, proper ideals and subrings are as in the corresponding items. $R[X_1, \dots, X_n]$ and the constant polynomials $\kappa(c)$ are as in polynomial rings in several variables, and the polynomial $f^{\eta}$ with transported coefficients and substitution are as in the substitution homomorphism in several variables.

**Commutative $R$-algebras.** A pair of a commutative ring $A$ with unity and a ring homomorphism $\eta : R \to A$ with $\eta(1) = 1$ is called a **commutative $R$-algebra**, and $\eta$ is its **structure map**. When the structure map is clear we write only $A$. For $r \in R$ and $a \in A$ we write $ra$ for $\eta(r)a$. With this scalar multiplication, that is, by restriction of scalars along $\eta$, $A$ is an $R$-module.

If $A$ and $A'$ are commutative $R$-algebras with structure maps $\eta$, $\eta'$, a ring homomorphism $\theta : A \to A'$ with $\theta(1) = 1$ and $\theta \circ \eta = \eta'$ is called a **homomorphism of $R$-algebras**. If there is a bijective homomorphism of $R$-algebras, the two commutative $R$-algebras are called **isomorphic**.

**Generation.** Let $A$ be a commutative $R$-algebra with structure map $\eta$, let $n \ge 0$ and $a = (a_1, \dots, a_n) \in A^n$. For $f \in R[X_1, \dots, X_n]$ we write $f(a)$ for $f^{\eta}(a)$, and we write
$$
\begin{aligned}
&R[a_1, \dots, a_n] \\
&\quad = \{f(a) : f \in R[X_1, \dots, X_n]\}.
\end{aligned}
$$
If $R \subseteq A$ is an extension of commutative rings and $\eta$ is the inclusion, this is the $R[a_1, \dots, a_n]$ of the item on integral elements. If $A = R[a_1, \dots, a_n]$, we say that $a_1, \dots, a_n$ **generate** the commutative $R$-algebra $A$. If there is such a finite sequence, $A$ is called a **finitely generated** commutative $R$-algebra (an algebra of finite type).

The following hold. Below, $A$ is a commutative $R$-algebra with structure map $\eta$ and $a_1, \dots, a_n \in A$.

1. (Substitution) $R[X_1, \dots, X_n]$ is a commutative $R$-algebra with structure map $\kappa$. The function $R[X_1, \dots, X_n] \to A$ sending $f$ to $f(a)$ is the only homomorphism of $R$-algebras sending $X_k$ to $a_k$ for all $k$, and its image is $R[a_1, \dots, a_n]$. The set $R[a_1, \dots, a_n]$ is a subring of $A$ which contains $\eta(R)$ and has $a_1, \dots, a_n$ as elements, and it is contained in every such subring. If $\theta : A \to A'$ is a homomorphism of $R$-algebras, then $\theta(f(a)) = f(\theta(a_1), \dots, \theta(a_n))$ for all $f$.
2. (Quotients of polynomial rings) Let $n \ge 0$. Then $A$ is generated by a sequence of $n$ elements exactly when there is a proper ideal $I$ of $R[X_1, \dots, X_n]$ such that $A$ is isomorphic as an $R$-algebra to the quotient ring $R[X_1, \dots, X_n]/I$. The structure map of this quotient ring sends $r$ to $r + I$.
3. (Inheritance) Let $a_1, \dots, a_n$ generate $A$.
   - (i) If $J$ is a proper ideal of $A$, then $a_1 + J, \dots, a_n + J$ generate $A/J$.
   - (ii) If $g \in A$ and $g^m \ne 0$ for all integers $m \ge 0$, then the ring of fractions $A_g$ is generated by $\frac{a_1}{1}, \dots, \frac{a_n}{1}, \frac{1}{g}$.
   - (iii) If $B$ is a finitely generated commutative $A$-algebra with structure map $\psi : A \to B$, then $B$ is a finitely generated commutative $R$-algebra with structure map $\psi \circ \eta$.
4. (Maximal condition) If $R$ has the maximal condition and $A$ is a finitely generated commutative $R$-algebra, then the ring $A$ has the maximal condition. In particular every finitely generated commutative algebra over a field has the maximal condition.
5. (Difference from being finitely generated as a module) If $A$ is finitely generated as an $R$-module, then $A$ is a finitely generated commutative $R$-algebra. The polynomial ring $R[X]$ is a commutative $R$-algebra generated by the single element $X$, but it is not finitely generated as an $R$-module.
6. (Over a field) Let $R = k$ be a field. The structure map $\eta$ is injective. We therefore identify $c \in k$ with $\eta(c)$ and regard $k \subseteq A$ as an extension of commutative rings.
   - (i) The elements $a_1, \dots, a_n$ generate $A$ exactly when $A = k[a_1, \dots, a_n]$ in the sense of the item on integral elements. A homomorphism of $k$-algebras is a ring homomorphism which sends $1$ to $1$ and fixes the elements of $k$.
   - (ii) $A$ is a finite extension of $k$ exactly when the vector space $A$ over $k$ is finite-dimensional.
   - (iii) If a field $L$ is a commutative $k$-algebra and $\dim_k L$ is finite, we call $L$ a **finite extension field of $k$**. This means that $L$ is a finite extension of its subfield $\eta(k)$.
   - (iv) If $L$ is a finite extension field of $k$ and $C$ is a subring of $L$ with $k \subseteq C$, then $C$ is a field and a finite extension field of $k$.
:::

## 직관

다항식환 $R[X_1, \dots, X_n]$은 재료가 $n$개인 가장 자유로운 환입니다. 재료 사이에 아무 관계도 없습니다. 유한생성 가환 $R$-대수는 여기에 관계식을 몇 개 얹은 것입니다. 관계식을 얹는다는 말이 (2)의 몫환이고, 얹은 관계 전체가 아이디얼 $I$입니다. 예를 들어 $k[X, Y]/(XY - 1)$은 재료 $x$, $y$에 $xy = 1$이라는 관계 하나를 둔 환입니다.

구조 사상을 따로 적는 까닭은 $R$이 $A$ 안에 그대로 들어 있지 않을 수 있기 때문입니다. $\mathbb{Z}_6$은 $\mathbb{Z}$에서 오는 준동형으로 가환 $\mathbb{Z}$-대수이지만 $\mathbb{Z}$를 품지 않습니다. 체에서 출발하면 그런 일이 없습니다. (6)의 첫 문장이 그것이고, 그래서 체 위에서는 $k$를 $A$의 일부로 보아도 됩니다.

"유한생성"이라는 말이 두 번 나오므로 조심해야 합니다. 가군으로 유한생성이라는 것은 정해진 원소 몇 개의 일차결합으로 모두 쓴다는 뜻이고, 대수로 유한생성이라는 것은 그 원소들을 곱하는 것까지 허락한다는 뜻입니다. 곱을 허락하면 $X, X^2, X^3, \dots$처럼 끝없이 새 원소가 생기므로 뒤쪽이 훨씬 넓습니다.

σ-대수와 리 대수에도 "대수"라는 말이 들어가지만 이 항목의 뜻과 다릅니다.

:::remark[(1)–(6)의 증명]
**1.** $\kappa$는 $1$을 $1$로 보내는 환 준동형이다. [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (4)에 의해 $f$를 $f^{\eta}(a)$로 보내는 함수는 $1$을 $1$로 보내는 환 준동형이고 상수 다항식 $c$를 $\eta(c)$로, $X_k$를 $a_k$로 보내므로 $R$-대수 준동형이다. 같은 항목의 (6)에 의해 이런 것은 하나뿐이다. 상은 정의에 의해 $R[a_1, \dots, a_n]$이고, 환 준동형의 상이므로 부분환이다. $C$가 $\eta(R)$을 포함하고 모든 $a_k$를 원소로 갖는 부분환이면, $f(a)$는 $\eta(R)$의 원소와 $a_k$들의 곱의 유한 합이므로 $C$에 속한다. 마지막 식은 같은 항목의 (5)와 $\theta \circ \eta = \eta'$이다.

**2.** $a_1, \dots, a_n$이 $A$를 생성하면 (1)의 준동형은 전사이고, 그 핵 $I$는 $1$을 $1 \ne 0$으로 보내므로 진아이디얼이다. [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (2)에 의해 $f + I$를 $f(a)$로 보내는 함수는 환 동형사상이고, $r + I$를 $\eta(r)$로 보내므로 $R$-대수 준동형이다. 거꾸로 $\theta : R[X_1, \dots, X_n]/I \to A$가 전단사인 $R$-대수 준동형이라 하자. 표준 준동형은 전사이고 (1)에 의해 $f$를 $f(X_1 + I, \dots, X_n + I)$로 보내는 함수이다. 따라서 $A$의 모든 원소는 $\theta(f(X_1 + I, \dots)) = f(\theta(X_1 + I), \dots, \theta(X_n + I))$ 꼴이다.

**3.** (i) $A/J$의 원소는 $f(a) + J$ 꼴이고, 표준 준동형은 $R$-대수 준동형이므로 (1)에 의해 이것은 $f(a_1 + J, \dots, a_n + J)$이다.

(ii) $A_g$의 구조 사상은 $\eta$와, $b$를 $\frac{b}{1}$로 보내는 준동형의 합성이다. $A_g$의 원소는 $\frac{b}{g^m}$($b \in A$, $m \ge 0$) 꼴이고 $\frac{b}{g^m} = \frac{b}{1}\bigl(\frac{1}{g}\bigr)^m$이다. $b = f(a)$로 쓰면 $\frac{b}{1} = f\bigl(\frac{a_1}{1}, \dots, \frac{a_n}{1}\bigr)$이므로 이 원소는 진술의 열로 생성한 부분환에 속한다.

(iii) $a_1, \dots, a_n$이 $A$를, $b_1, \dots, b_m$이 가환 $A$-대수 $B$를 생성한다고 하자. $\psi(a_1), \dots, \psi(a_n), b_1, \dots, b_m$이 가환 $R$-대수 $B$에서 생성한 부분환을 $C$라 하자. (1)에 의해 $C$는 모든 $\psi(f(a)) = f(\psi(a_1), \dots, \psi(a_n))$을 품으므로 $\psi(A) \subseteq C$이고, 모든 $b_j$를 품는다. 다시 (1)을 가환 $A$-대수 $B$에 쓰면 $B = A[b_1, \dots, b_m] \subseteq C$이다.

**4.** (2)와 [[hilbert-basis-theorem-for-the-maximal-condition|극대 조건의 힐베르트 기저 정리]]의 (2), 그리고 [[maximal-condition-on-submodules|극대 조건]]의 (7)의 (ii)이다. 체는 같은 항목의 (3)의 (ii)에 의해 극대 조건을 갖는다.

**5.** $b_1, \dots, b_n$이 $R$-가군 $A$를 생성하면 $A$의 원소는 $\sum_{k=1}^{n} r_k b_k$이고, 이것은 다항식 $\sum_{k=1}^{n} r_k X_k$에 $b$를 대입한 값이다. $R[X]$의 원소 $\sum_j c_j X^j$는 $X$에 관한 식이므로 $R[X]$는 $X$로 생성된다. 유한 개의 $g_1, \dots, g_m \in R[X]$를 어떻게 잡아도, 모든 $g_i$가 $0$이거나 차수가 $N$ 이하인 정수 $N \ge 0$이 있다. [[degree-of-a-polynomial|다항식의 차수]]의 (3), (4)에 의해 그 $R$-일차결합도 $0$이거나 차수가 $N$ 이하이므로 $X^{N+1}$은 그 일차결합이 아니다.

**6.** $\eta(c) = 0$이고 $c \ne 0$이면 $1 = \eta(c^{-1})\eta(c) = 0$이 되어 모순이므로 $\eta$는 단사이다. (i) 같게 본 뒤에 두 뜻의 $f(a)$는 같은 값이고, $\theta \circ \eta = \eta'$은 $\theta$가 $k$의 원소를 움직이지 않는다는 말이다. (ii) 유한 확대는 $k$-가군으로 유한생성이라는 뜻이고, [[generated-submodule|생성한 부분가군]]의 (5)의 (ii)에 의해 유한차원과 같다. (iii) $\eta$는 체 사이의 단사 준동형이므로 [[extension-field|확대체]]의 (3)의 (iii)에 의해 $\eta(k)$는 $L$의 부분체이고, 두 뜻은 (ii)와 같이 하나이다. (iv) $L$은 $k$의 유한 확대이므로 [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (i)에 의해 $L$의 원소는 모두 $k$ 위에서, 따라서 $C$의 원소도 모두 $k$ 위에서 정수적이다. $C$는 체의 부분환이므로 정역이고, [[integral-extension-basic-properties|정수적 확대의 몫환과 분수환, 체]]의 (4)에 의해 체이다. 따라서 $C$는 $L$의 부분체이고, 확대체의 (2)의 (iii)에 의해 $C$는 $k$의 유한 확대이다.
:::

## 예시와 반례

:::example[원과 쌍곡선의 환]
$k$가 체일 때 $k[X, Y]/(X^2 + Y^2 - 1)$과 $k[X, Y]/(XY - 1)$은 $X$, $Y$의 잉여류 둘로 생성되는 가환 $k$-대수입니다. 두 식은 상수가 아니므로 가역원이 아니고, 그것이 생성하는 아이디얼은 진아이디얼입니다.

뒤의 환에서는 $y$가 $x$의 역원이므로 모든 원소가 $x$의 정수 거듭제곱(음의 지수도 허락합니다)의 일차결합입니다. 이것은 $k[X]$의 분수환 $k[X]_X$와 동형입니다.
:::

:::example[정수 위의 대수]
$\mathbb{Z}[X]/(X^2 + 5)$는 $\mathbb{Z}$-가군으로 $1$과 $X$의 잉여류로 생성되므로, 가군으로도 대수로도 유한생성입니다. 한편 분모를 $2$의 거듭제곱으로 쓸 수 있는 유리수 전체를 $C$라 하면, $C$는 $\frac{1}{2}$ 하나로 생성되는 가환 $\mathbb{Z}$-대수이지만 $\mathbb{Z}$-가군으로는 유한생성이 아닙니다. 유한 개의 분수를 잡으면 분모가 $2^N$을 넘지 않는 $N$이 있고, 그 정수 계수 일차결합으로는 $\frac{1}{2^{N+1}}$을 만들 수 없습니다.
:::

:::counterexample[대수로도 유한생성이 아닌 환]
$\mathbb{Q}$는 유한생성 가환 $\mathbb{Z}$-대수가 아닙니다. 유리수 $q_1, \dots, q_n$의 분모의 곱을 $m$이라 하면, 이들로 생성한 부분환의 원소는 모두 분모를 $m$의 거듭제곱으로 쓸 수 있습니다. $m$을 나누지 않는 소수 $p$를 잡으면 $\frac{1}{p}$은 그런 꼴이 아닙니다.
:::

:::counterexample[구조 사상이 단사가 아닌 대수]
체가 아닌 환 위에서는 구조 사상이 단사가 아닐 수 있습니다. $\mathbb{Z}_6$은 $\mathbb{Z}$에서 오는 표준 준동형으로 가환 $\mathbb{Z}$-대수이고, 구조 사상의 핵은 $6\mathbb{Z}$입니다. 그래서 (6)처럼 $\mathbb{Z}$를 $\mathbb{Z}_6$의 부분환으로 볼 수 없습니다.
:::

## 확인 질문

:::check[k 위의 가환 대수가 원소 0 개로 생성된다는 것은 무슨 뜻인가?]
$n = 0$이면 $k[X_1, \dots, X_n]$은 상수 다항식만으로 이루어지므로 그 상은 $k$ 자신입니다. 따라서 $A = k$, 곧 구조 사상이 전단사라는 뜻입니다.
:::

:::check[가환 k-대수 A 가 유한차원이면 A 는 체인가?]
아닐 수 있습니다. $k[X]/(X^2)$은 $1$과 $X$의 잉여류를 기저로 갖는 $2$차원이지만, $X$의 잉여류는 $0$이 아니면서 제곱이 $0$이므로 체가 아닙니다. $A$가 정역이면 [[integral-extension-basic-properties|정수적 확대의 몫환과 분수환, 체]]의 (4)에 의해 체입니다.
:::
