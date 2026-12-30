---
title: 미분 상수
title_en: Constants of a Differential Ring
aliases: [미분환의 상수, 상수체, 상수환, constants, ring of constants, field of constants]
kind: definition
field: field-theory
msc: ["12H05"]
level: undergrad
summary: 미분환에서 미분하면 0 이 되는 원소를 미분 상수라 한다. 미분체의 미분 상수는 부분체를 이룬다. 표수가 0 이면 미분 상수 위에서 대수적인 원소는 다시 미분 상수이고, 로그 미분이 같은 두 원소는 미분 상수 배만 다르다.
requires: [derivation-of-a-ring, subring, subfield, field, extension-field, linear-maps-over-a-field, characteristic-of-a-ring, smallest-subfield-of-characteristic-zero, polynomial-ring-in-several-variables, formal-partial-derivatives, formal-derivative, algebraic-element-and-minimal-polynomial, algebraically-closed-field]
proof: full
sources:
  - ref: singer-differential-galois
    loc: "1.2절 What is a Linear Differential Equation?, Definition 1.2.1, p.3"
    checked: original
    note: "출처는 미분이 모두 0 인 원소 전체를 상수의 환이라 하고 체의 경우 상수의 체라 한다. (2)–(4)는 (1)과, 다항식에 대입한 값을 미분하는 식에서 증명한다."
  - ref: mathlib4-differential-fields
    loc: "Mathlib/FieldTheory/Differential/Basic.lean:58 (logDeriv_eq_zero); Mathlib/RingTheory/Derivation/DifferentialRing.lean:62–70 (ContainConstants)"
    checked: original
    note: "로그 미분이 0 인 것과 미분이 0 인 것이 같다는 사실이 logDeriv_eq_zero 이다. ContainConstants 는 큰 환의 상수가 모두 작은 환에서 온다는 조건이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 0 이 아니라는 가정이 빠진 설명 문장, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분환, 미분체, 미분 부분환, 미분 확대체, $a'$, 로그 미분, 계수를 미분한 다항식 $f^{\delta}$는 [[derivation-of-a-ring|환의 미분]]의 것이다. 부분환과 부분체는 [[subring|부분환]]과 [[subfield|부분체]]의 뜻이다. 대수적과 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이고, 표수는 [[characteristic-of-a-ring|환의 표수]]의 것이다. 체와 가역원은 [[field|가역원과 체]], 다항식환과 $\partial_j$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]과 [[formal-partial-derivatives|형식적 편도함수]]의 것이다.

**미분 상수.** $R$이 미분환일 때 $c' = 0$인 $c \in R$을 $R$의 **미분 상수**(constant)라 하고, 미분 상수 전체의 집합을
$$
\operatorname{Const}(R) = \{c \in R : c' = 0\}
$$
으로 쓴다. 상수 다항식과 뒤섞일 염려가 없으면 줄여서 **상수**라 한다.

다음이 성립한다.

1. (상수의 환과 체) $R$이 미분환이라 하자.
   - (i) $\operatorname{Const}(R)$은 $1$을 원소로 갖는 $R$의 부분환이고, 모든 정수 $m$에서 $m \cdot 1 \in \operatorname{Const}(R)$이다. $R$의 가역원인 상수의 역원은 상수이다. $R_0$이 $R$의 미분 부분환이면 $\operatorname{Const}(R_0) = R_0 \cap \operatorname{Const}(R)$이다.
   - (ii) $c \in \operatorname{Const}(R)$이고 $a \in R$이면 $(ca)' = ca'$이다.
   - (iii) $K$가 미분체이면 $C = \operatorname{Const}(K)$는 $K$의 부분체이다. $K$를 [[extension-field|확대체]]의 (1)의 (i)로 $C$ 위의 벡터공간으로 보면, $a$를 $a'$으로 보내는 함수는 핵이 $C$인 $C$-선형사상 $K \to K$이다. $\operatorname{char} K = 0$이면 $C$는 [[smallest-subfield-of-characteristic-zero|표수가 0 인 체의 가장 작은 부분체]]의 $\theta(\mathbb{Q})$를 포함한다.
2. (상수 위에서 대수적인 원소) $K$가 표수가 $0$인 미분체이고 $a \in K$가 $\operatorname{Const}(K)$ 위에서 대수적이면 $a \in \operatorname{Const}(K)$이다.
3. (확대체의 상수) $K$가 미분체이고 $L$이 $K$의 미분 확대체이며 $C = \operatorname{Const}(K)$라 하자.
   - (i) $a \in \operatorname{Const}(L)$이 $K$ 위에서 대수적이면, $a$의 $K$ 위의 최소다항식의 계수는 모두 $C$에 속한다. 따라서 $a$는 $C$ 위에서 대수적이고, $a$의 $C$ 위의 최소다항식은 $K$ 위의 최소다항식과 같다.
   - (ii) $C$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이면, $K$ 위에서 대수적인 $\operatorname{Const}(L)$의 원소는 모두 $C$에 속한다.
   - (iii) $\operatorname{char} K = 0$이고 $L$의 모든 원소가 $K$ 위에서 대수적이면, $\operatorname{Const}(L)$은 $C$ 위에서 대수적인 $L$의 원소 전체이다.
4. (미분이 같은 두 원소) $K$가 미분체이고 $a, b \in K$라 하자. $a' = b'$인 것은 정확히 $a - b \in \operatorname{Const}(K)$일 때이다. $a$와 $b$가 둘 다 $0$이 아니면, $\dfrac{a'}{a} = \dfrac{b'}{b}$인 것은 정확히 $ab^{-1} \in \operatorname{Const}(K)$일 때이다. 특히 $\dfrac{a'}{a} = 0$인 것은 정확히 $a \in \operatorname{Const}(K)$일 때이다.
5. (상수를 계수로 하는 다항식) $R$이 미분환이고 $n$이 자연수이며, $f$가 모든 계수가 $\operatorname{Const}(R)$에 속하는 $R[X_1, \dots, X_n]$의 원소라 하자. $a = (a_1, \dots, a_n) \in R^n$이면
   $$
   f(a)' = \sum_{j=1}^{n} \partial_j f(a)\,a_j'
   $$
   이다. 한 변수이면 $f(a)' = f'(a)\,a'$이다.
:::

:::english
Differential rings and fields, differential subrings, differential extension fields, $a'$, logarithmic derivatives and the polynomial $f^{\delta}$ with differentiated coefficients are those of derivations of a ring. Subrings and subfields have their usual meaning, as do algebraic elements, minimal polynomials and the characteristic.

**Constants.** Let $R$ be a differential ring. An element $c \in R$ with $c' = 0$ is a **constant** of $R$, and the set of all constants is written
$$
\operatorname{Const}(R) = \{c \in R : c' = 0\}.
$$

The following hold.

1. (The ring and the field of constants) Let $R$ be a differential ring.
   - (i) $\operatorname{Const}(R)$ is a subring of $R$ containing $1$, and $m \cdot 1 \in \operatorname{Const}(R)$ for every integer $m$. The inverse of a constant that is a unit of $R$ is a constant. If $R_0$ is a differential subring of $R$, then $\operatorname{Const}(R_0) = R_0 \cap \operatorname{Const}(R)$.
   - (ii) If $c \in \operatorname{Const}(R)$ and $a \in R$, then $(ca)' = ca'$.
   - (iii) If $K$ is a differential field, then $C = \operatorname{Const}(K)$ is a subfield of $K$. Viewing $K$ as a vector space over $C$, the function sending $a$ to $a'$ is a $C$-linear map $K \to K$ with kernel $C$. If $\operatorname{char} K = 0$, then $C$ contains the smallest subfield $\theta(\mathbb{Q})$ of $K$.
2. (Elements algebraic over the constants) If $K$ is a differential field of characteristic $0$ and $a \in K$ is algebraic over $\operatorname{Const}(K)$, then $a \in \operatorname{Const}(K)$.
3. (Constants of an extension) Let $K$ be a differential field, $L$ a differential extension field of $K$, and $C = \operatorname{Const}(K)$.
   - (i) If $a \in \operatorname{Const}(L)$ is algebraic over $K$, then all coefficients of the minimal polynomial of $a$ over $K$ lie in $C$. Hence $a$ is algebraic over $C$, and its minimal polynomial over $C$ equals the one over $K$.
   - (ii) If $C$ is algebraically closed, every element of $\operatorname{Const}(L)$ that is algebraic over $K$ belongs to $C$.
   - (iii) If $\operatorname{char} K = 0$ and every element of $L$ is algebraic over $K$, then $\operatorname{Const}(L)$ is the set of elements of $L$ algebraic over $C$.
4. (Two elements with the same derivative) Let $K$ be a differential field and $a, b \in K$. Then $a' = b'$ exactly when $a - b \in \operatorname{Const}(K)$. If $a$ and $b$ are both nonzero, then $\dfrac{a'}{a} = \dfrac{b'}{b}$ exactly when $ab^{-1} \in \operatorname{Const}(K)$. In particular $\dfrac{a'}{a} = 0$ exactly when $a \in \operatorname{Const}(K)$.
5. (Polynomials with constant coefficients) Let $R$ be a differential ring, $n$ a natural number, and $f$ an element of $R[X_1, \dots, X_n]$ all of whose coefficients lie in $\operatorname{Const}(R)$. For $a = (a_1, \dots, a_n) \in R^n$
   $$
   f(a)' = \sum_{j=1}^{n} \partial_j f(a)\,a_j'.
   $$
   In one variable, $f(a)' = f'(a)\,a'$.
:::

## 직관

구간 위의 미분가능한 함수라면 도함수가 $0$인 함수는 상수함수입니다. 미분환에는 "값"이 없으므로 순서를 바꾸어, 미분해서 $0$이 되는 원소를 상수라고 부릅니다. 온도계의 눈금이 움직이지 않는 것만 보고 "변하지 않는다"고 말하는 셈입니다.

적분 상수가 하는 일을 (4)가 대신합니다. 미분이 같은 두 원소는 상수를 더한 만큼만 다르고, 로그 미분이 같은 두 원소는 상수를 곱한 만큼만 다릅니다.

(2)는 표수가 $0$이면 상수를 계수로 하는 대수방정식의 근도 상수라는 말입니다. 근이 움직이려면 최소다항식 $m$에 대해 $m'(a)$가 $0$이어야 하는데, 표수가 $0$이면 최소다항식의 도함수는 차수가 하나 작고 $0$이 아니므로 $a$를 근으로 갖지 못합니다. (3)은 거꾸로, 미분체를 넓혔을 때 새 상수가 어디에서 생길 수 있는지 말합니다. $K$ 위에서 대수적인 새 상수는 이미 $C$ 위에서 대수적입니다.

## 증명

:::idea
(1), (4), (5)는 [[derivation-of-a-ring|환의 미분]]의 등식을 상수에 쓴 것이다. (2)와 (3)은 $m(a) = 0$을 미분한 식 $m^{\delta}(a) + m'(a)a' = 0$에서 나온다. (2)에서는 첫째 항이, (3)에서는 둘째 항이 $0$이다.
:::

:::hint
(3)의 (i)에서 $m^{\delta}(a) = 0$을 얻었으면 $m^{\delta}$의 차수를 $m$의 차수와 비교해 보세요.
:::

:::proof
**1.** (i) 값이 모두 $0$인 함수도 $R$의 미분이므로, [[derivation-of-a-ring|환의 미분]]의 (7)의 (i)을 그 함수와 $a$를 $a'$으로 보내는 함수에 쓰면 $\operatorname{Const}(R)$은 $1$을 원소로 갖는 부분환이고 가역원인 상수의 역원은 상수이다. (1)에 의해 $(m \cdot 1)' = m \cdot 1' = 0$이다. $R_0$의 미분은 $R$의 미분을 제한한 것이므로 마지막 등식이 성립한다.

(ii) 환의 미분의 (1)이다.

(iii) (i)과 [[subfield|부분체]]의 (1)에 의해 $C$는 부분체이다. (ii)에 의해 함수는 $C$-[[linear-maps-over-a-field|선형]]이고 핵은 정의에 의해 $C$이다. 표수가 $0$이면 $C$가 부분체이므로 표수가 0 인 체의 가장 작은 부분체의 (3)에 의해 $\theta(\mathbb{Q}) \subseteq C$이다.

**2.** $C = \operatorname{Const}(K)$라 하고 $m \in C[X]$가 $a$의 $C$ 위의 최소다항식이라 하자. 계수가 상수이므로 $m^{\delta} = 0$이고, 환의 미분의 (5)의 (i)에 의해 $0 = m(a)' = m'(a)\,a'$이다. $\operatorname{char} C = 0$이고 $\deg m \ge 1$이므로 [[formal-derivative|형식적 도함수]]의 (5)에 의해 $m' \ne 0$이고 $\deg m' < \deg m$이다. 대수적 원소와 최소다항식의 (3)의 (ii)에 의해 $m'(a) \ne 0$이다. 따라서 $a' = 0$이다.

**3.** (i) $m \in K[X]$가 $a$의 $K$ 위의 최소다항식이고 $d = \deg m$이라 하자. $a' = 0$이므로 $0 = m(a)' = m^{\delta}(a)$이다. 환의 미분의 (5)의 (iii)에 의해 $m^{\delta}$는 $0$이거나 차수가 $d$보다 작은데, $a$를 근으로 가지므로 대수적 원소와 최소다항식의 (3)의 (ii)에 의해 $m^{\delta} = 0$이다. 곧 $m$의 계수는 모두 $C$에 속한다.

따라서 $a$는 $C$ 위에서 대수적이다. $a$의 $C$ 위의 최소다항식을 $h$라 하자. $h \in K[X]$이고 $h(a) = 0$이므로 $d \le \deg h$이고, $m \in C[X]$이고 $m(a) = 0$이므로 $\deg h \le d$이다. $m$은 $a$를 근으로 갖는 $C$ 위의 모닉 다항식이고 차수가 $\deg h$이므로 같은 항목의 (3)의 (iii)에 의해 $m = h$이다.

(ii) (i)에 의해 $a$는 $C$ 위에서 대수적이고, $C$는 $L$의 부분체이다. 대수적으로 닫힌 체의 (2)의 (ii)에 의해 $a \in C$이다.

(iii) $a \in \operatorname{Const}(L)$은 $K$ 위에서 대수적이므로 (i)에 의해 $C$ 위에서 대수적이다. 거꾸로 $a \in L$이 $C$ 위에서 대수적이면 $C \subseteq \operatorname{Const}(L)$이므로 $\operatorname{Const}(L)$ 위에서도 대수적이고, $L$의 표수가 $0$이므로 (2)에 의해 $a \in \operatorname{Const}(L)$이다.

**4.** $(a - b)' = a' - b'$이므로 첫째가 성립한다. $a$, $b$가 $0$이 아니고 $u = ab^{-1}$이면 환의 미분의 (3)에 의해 $\frac{u'}{u} = \frac{a'}{a} - \frac{b'}{b}$이고, 이것이 $0$인 것은 정확히 $u' = 0$일 때이다. $b = 1$로 두면 마지막 주장이다.

**5.** $f^{\delta} = 0$이므로 환의 미분의 (5)의 (i)이다.
:::

## 예시와 반례

:::example[로그 미분만으로 거듭제곱을 알아보기]
$K$가 표수가 $0$인 미분체이고 $a, w \in K$가 $0$이 아니며 $\dfrac{w'}{w} = 3 \cdot \dfrac{a'}{a}$라 합시다. 환의 미분의 (3)에 의해 $a^3$의 로그 미분은 $3 \cdot \dfrac{a'}{a}$입니다. (4)에 의해 $w = ca^3$인 상수 $c \ne 0$이 있습니다. 미분방정식 하나를 풀지 않고 해의 꼴을 얻었습니다.
:::

:::example[상수만 있는 미분체]
$\mathbb{Q}$의 미분은 영함수뿐입니다. (1)의 (iii)에 의해 상수의 체가 $\theta(\mathbb{Q}) = \mathbb{Q}$를 포함하기 때문입니다. (3)의 (iii)에 의해, $\mathbb{Q}$ 위에서 대수적인 원소만으로 된 확대체에 어떤 미분을 주어도 모든 원소가 상수입니다. 예컨대 $\mathbb{Q}(\sqrt{2})$의 미분은 영함수뿐입니다.
:::

:::counterexample[정역이 아닌 환에서 대수방정식의 근이 상수가 아닌 경우]
$R = \mathbb{Q}[X]/X^2\,\mathbb{Q}[X]$에서 $X$의 잉여류를 $x$라 합시다. $R$의 원소는 $a, b \in \mathbb{Q}$로 $a + bx$로 하나로 쓰이고 $x^2 = 0$입니다. $\delta(a + bx) = bx$로 두면 $\delta$는 합을 보존하고, $(a + bx)(c + dx) = ac + (ad + bc)x$이므로 곱의 법칙의 양변은 모두 $(ad + bc)x$입니다.

이 미분환에서 $x$는 상수를 계수로 하는 다항식 $X^2$의 근이지만 $x' = x \ne 0$입니다. (2)의 증명은 $m'(a)$로 나누는데, 여기서는 $2x$가 가역원이 아닙니다.
:::

## 확인 질문

:::check[미분체 K 의 0 이 아닌 원소 a 가 a′ = a 를 만족하면 a² + a 는 상수일 수 있는가?]
표수가 $0$이면 아닙니다. $(a^2 + a)' = 2a^2 + a = a(2a + 1)$이 $0$이려면 $2a = -1$이어야 합니다. 그러면 $a = -\dfrac{1}{2}$은 상수이므로 $a' = 0$이고, $a' = a$에서 $a = 0$이 되어 가정에 어긋납니다.
:::

:::check[미분체 K 의 두 원소가 모두 y′ = y 를 만족하고 둘째가 0 이 아니면 두 원소는 어떤 관계인가?]
첫째는 둘째의 상수배입니다. 두 원소를 $a$, $b$라 하고 $b \ne 0$이라 합시다. $(ab^{-1})' = (a'b - ab')b^{-2} = (ab - ab)b^{-2} = 0$이므로 $ab^{-1}$은 상수입니다. $a = 0$이면 그 상수가 $0$입니다.
:::
