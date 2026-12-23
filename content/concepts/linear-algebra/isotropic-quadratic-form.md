---
title: 등방인 이차형식과 나타내는 값
title_en: Isotropic Quadratic Forms and Represented Values
aliases: [등방, 비등방, 이차형식이 나타내는 값, isotropic quadratic form, anisotropic quadratic form, represented value]
kind: definition
field: linear-algebra
msc: ["11E04", "15A63"]
level: undergrad
summary: 0 이 아닌 벡터에서 값 0 을 갖는 이차형식을 등방이라 하고, 값이 e 인 벡터가 있으면 0 이 아닌 원소 e 를 나타낸다고 한다. 두 성질은 동치인 이차형식끼리 같고, 퇴화하는 이차형식은 등방이다. 2차원의 비퇴화 이차형식이 등방인지는 행렬식이 정한다.
proof: full
requires: [field, characteristic-of-a-ring, dimension-over-a-field, span-and-independence-over-a-field, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, quadratic-form-over-a-field-examples, sqrt2-is-irrational, square-root-exists]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "1.1절 Quadratic Spaces and Modules, 1.1.1소절 Quadratic Spaces, Definition and Lemma 1.6, p.3; 1.3절 Hyperbolic Modules, Primitivity and Regular Embeddings, Definition 1.36, p.13; Corollary 1.40, p.14"
    checked: original
    note: "Definition 1.36 은 값이 0 인 0 이 아닌 벡터를 isotropic 이라 하고, 그런 벡터가 있는 공간을 isotropic, 없는 공간을 anisotropic 이라 한다. Corollary 1.40 의 b)와 c)는 (5)의 (iv)이다. 출처의 증명은 Q(x + cy) = 0 을 c 의 이차방정식으로 보고, 이 항목은 대각형으로 옮겨 계산한다. Definition and Lemma 1.6 은 radical 에서 Q 의 값이 모두 0 이라고 적고, (4)의 첫 문장이 여기서 나온다."
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms 절, Definition isotropic, Definition represents, Lemma represents_zero, Lemma represents_iff, blueprint/src/quadratic_forms.tex:18–54"
    checked: original
    note: "출처는 isotropic 을 같은 뜻으로 쓴다. 출처의 represents 는 0 이 아닌 벡터에서의 값이라는 뜻이고 r = 0 일 때도 쓰므로, 출처에서 0 을 represent 한다는 것은 isotropic 이라는 것과 같다. 이 항목은 0 이 아닌 원소에만 나타낸다는 말을 쓴다. Lemma represents_iff 는 (1)의 (i), (ii)이다."
  - ref: mathlib4-quadratic-forms
    loc: "Anisotropic, not_anisotropic_iff_exists, separatingLeft_of_anisotropic, LinearAlgebra/QuadraticForm/Basic.lean:1070–1076, 1088–1094"
    checked: original
    note: "출처의 Anisotropic 은 값이 0 인 벡터가 0 뿐이라는 뜻으로, 이 항목의 비등방이다. separatingLeft_of_anisotropic 은 비등방이면 비퇴화라는 것((4)의 둘째 문장)이다."
  - ref: clark-euclidean-adc-forms
    loc: "2.1절 Euclidean quadratic forms, 첫 문단, p.8"
    checked: original
    note: "출처는 정역 위의 이차형식에 isotropic, anisotropic 을 같은 뜻으로 쓰고, 분수체로 넓혀도 anisotropic 인 것이 바뀌지 않는다고 적는다. 출처가 다루는 것은 분수체에서 비퇴화인 이차형식뿐이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $F^{\times}$는 $F$의 $0$이 아닌 원소 전체이다. $V$는 $F$ 위의 유한차원 벡터공간이고 $q$는 $V$ 위의 이차형식이다. 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이고, 이차형식, $cq$, 제한 $q|_W$는 [[quadratic-form-over-a-field|체 위의 이차형식]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이다.

**등방.** $q$가 **등방**(isotropic)인 것은 정확히 $x \ne 0_V$이고 $q(x) = 0$인 $x \in V$가 있을 때이다. 등방이 아닌 이차형식을 **비등방**(anisotropic)이라 한다. 곧 $q$가 비등방인 것은 정확히 $x \ne 0_V$인 모든 $x \in V$에서 $q(x) \ne 0$일 때이다.

**나타내는 값.** $e \in F^{\times}$라 하자. $q$가 $e$를 **나타낸다**(represents $e$)는 것은 정확히 $q(x) = e$인 $x \in V$가 있을 때이다. $e = 0$일 때는 이 말을 쓰지 않는다.

다음이 성립한다. $e \in F^{\times}$이다.

1. (동치와 스칼라배) $q'$이 $q$와 동치인 이차형식이고 $c \in F^{\times}$라 하자.
   - (i) $q'$이 등방인 것은 정확히 $q$가 등방일 때이다.
   - (ii) $q'$이 $e$를 나타내는 것은 정확히 $q$가 $e$를 나타낼 때이다.
   - (iii) $cq$가 등방인 것은 정확히 $q$가 등방일 때이고, $cq$가 $ce$를 나타내는 것은 정확히 $q$가 $e$를 나타낼 때이다.
2. (제곱을 곱하기) $s \in F^{\times}$이면, $q$가 $es^2$을 나타내는 것은 정확히 $q$가 $e$를 나타낼 때이다.
3. (작은 조각)
   - (i) $W$가 $V$의 [[span-and-independence-over-a-field|부분공간]]이라 하자. $q|_W$가 등방이면 $q$도 등방이고, $q|_W$가 $e$를 나타내면 $q$도 $e$를 나타낸다.
   - (ii) $a_1, \dots, a_n \in F$이고 $1 \le k_1 < \cdots < k_m \le n$이며 $m \ge 1$이라 하자. $\mathsf{q}[a_{k_1}, \dots, a_{k_m}]$이 등방이면 $\mathsf{q}[a_1, \dots, a_n]$도 등방이고, $\mathsf{q}[a_{k_1}, \dots, a_{k_m}]$이 $e$를 나타내면 $\mathsf{q}[a_1, \dots, a_n]$도 $e$를 나타낸다.
4. (퇴화) $q$가 퇴화하면 $q$는 등방이다. 곧 $q$가 비등방이면 $q$는 비퇴화이다. $q$가 비퇴화이고 $V \ne \{0_V\}$이면 $q$가 나타내는 $F^{\times}$의 원소가 있다.
5. (작은 차원)
   - (i) $V = \{0_V\}$이면 $q$는 비등방이고 $F^{\times}$의 어떤 원소도 나타내지 않는다.
   - (ii) $\dim_F V = 1$이면, $q$가 등방인 것은 정확히 $q$가 영함수일 때이다. $a \in F^{\times}$이면, $\mathsf{q}[a]$가 $e$를 나타내는 것은 정확히 $e = as^2$인 $s \in F^{\times}$가 있을 때이고, 또 정확히 $\mathsf{q}[a]$와 $\mathsf{q}[e]$가 동치일 때이다.
   - (iii) $a, b \in F^{\times}$이면, $\mathsf{q}[a, b]$가 등방인 것은 정확히 $-ab = s^2$인 $s \in F$가 있을 때이다.
   - (iv) $\dim_F V = 2$이고 $q$가 비퇴화이며 $V$의 한 기저에 관한 $q$의 대칭행렬의 행렬식이 $d$라 하자. $q$가 등방인 것은 정확히 $-d = s^2$인 $s \in F$가 있을 때이다.
:::

:::english
Let $F$ be a field whose characteristic is not $2$, and let $F^{\times}$ be the set of nonzero elements of $F$. Let $V$ be a finite-dimensional vector space over $F$ and let $q$ be a quadratic form on $V$.

**Isotropic forms.** The form $q$ is **isotropic** if and only if there is $x \in V$ with $x \ne 0_V$ and $q(x) = 0$. A quadratic form that is not isotropic is **anisotropic**. That is, $q$ is anisotropic if and only if $q(x) \ne 0$ for every $x \in V$ with $x \ne 0_V$.

**Represented values.** Let $e \in F^{\times}$. The form $q$ **represents** $e$ if and only if $q(x) = e$ for some $x \in V$. We do not use this phrase for $e = 0$.

The following hold. Here $e \in F^{\times}$.

1. (Equivalence and scalar multiples) Let $q'$ be a quadratic form equivalent to $q$ and let $c \in F^{\times}$.
   - (i) $q'$ is isotropic if and only if $q$ is isotropic.
   - (ii) $q'$ represents $e$ if and only if $q$ represents $e$.
   - (iii) $cq$ is isotropic if and only if $q$ is isotropic, and $cq$ represents $ce$ if and only if $q$ represents $e$.
2. (Multiplying by a square) If $s \in F^{\times}$, then $q$ represents $es^2$ if and only if $q$ represents $e$.
3. (Smaller pieces)
   - (i) Let $W$ be a subspace of $V$. If $q|_W$ is isotropic, so is $q$, and if $q|_W$ represents $e$, so does $q$.
   - (ii) Let $a_1, \dots, a_n \in F$ and $1 \le k_1 < \cdots < k_m \le n$ with $m \ge 1$. If $\mathsf{q}[a_{k_1}, \dots, a_{k_m}]$ is isotropic, so is $\mathsf{q}[a_1, \dots, a_n]$, and if $\mathsf{q}[a_{k_1}, \dots, a_{k_m}]$ represents $e$, so does $\mathsf{q}[a_1, \dots, a_n]$.
4. (Degenerate forms) If $q$ is degenerate, then $q$ is isotropic. That is, if $q$ is anisotropic, then $q$ is nondegenerate. If $q$ is nondegenerate and $V \ne \{0_V\}$, then $q$ represents some element of $F^{\times}$.
5. (Small dimensions)
   - (i) If $V = \{0_V\}$, then $q$ is anisotropic and represents no element of $F^{\times}$.
   - (ii) If $\dim_F V = 1$, then $q$ is isotropic if and only if $q$ is the zero function. If $a \in F^{\times}$, then $\mathsf{q}[a]$ represents $e$ if and only if $e = as^2$ for some $s \in F^{\times}$, and also if and only if $\mathsf{q}[a]$ and $\mathsf{q}[e]$ are equivalent.
   - (iii) If $a, b \in F^{\times}$, then $\mathsf{q}[a, b]$ is isotropic if and only if $-ab = s^2$ for some $s \in F$.
   - (iv) Let $\dim_F V = 2$, let $q$ be nondegenerate, and let $d$ be the determinant of the symmetric matrix of $q$ with respect to a basis of $V$. Then $q$ is isotropic if and only if $-d = s^2$ for some $s \in F$.
:::

## 직관

이차형식에 $0_V$를 넣으면 값은 늘 $0$입니다. 그래서 "값이 $0$인 벡터가 있는가"는 물을 필요가 없고, "$0_V$가 아닌 벡터에서 값이 $0$이 되는가"가 뜻있는 물음입니다. 정수론의 방정식 $x^2 + y^2 = 3z^2$에서 모두 $0$인 해를 빼고 해를 찾는 것이 바로 이 물음입니다.

두 낱말을 나누어 둔 까닭도 여기에 있습니다. $0$이 아닌 $e$는 $0_V$에서의 값일 수 없으므로 "나타낸다"는 말에 단서가 필요 없습니다. 값 $0$은 단서가 필요하므로 "등방"이라는 다른 말로 부릅니다. 책에 따라서는 등방인 것을 "$0$을 나타낸다"고 말합니다.

실수의 $x_1^2 + x_2^2$은 비등방이고 $x_1^2 - x_2^2$은 등방입니다. 실수에서는 부호를 보면 알 수 있지만 일반적인 체에는 부호가 없습니다. 두 변수에서 부호를 대신하는 것이 (5)의 (iii)입니다. $ax^2 + by^2 = 0$을 $x/y$에 관한 식으로 고치면 $-ab$가 제곱인지를 묻는 식이 됩니다. (2)는 값을 볼 때 제곱을 곱하는 차이를 무시해도 된다고 말합니다.

## 증명

:::idea
(1)–(3)은 정의와 $q(cx) = c^2q(x)$에서 나온다. (4)에서는 퇴화하는 방향의 벡터가 값 $0$을 준다. (5)의 (iii)은 $ax^2 + by^2 = 0$의 해에서 $-ab$의 제곱근을 만들고, 거꾸로 제곱근에서 해를 만든다.
:::

:::hint
$q$가 퇴화한다는 것의 정의에 나오는 벡터 $x$에서 $q(x)$는 얼마인가?
:::

:::hint
$ax^2 + by^2 = 0$이고 $(x, y) \ne (0, 0)$이며 $a$, $b$가 $0$이 아니면 $y = 0$일 수 있는가?
:::

:::proof
"이차형식의 ($n$)", "동치의 ($n$)", "비퇴화의 ($n$)", "대각화의 ($n$)"은 차례로 [[quadratic-form-over-a-field|체 위의 이차형식]], [[equivalent-quadratic-forms|이차형식의 동치]], [[nondegenerate-quadratic-form|비퇴화 이차형식]], [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 번호이다.

**(1)** (i) $q$가 등방인 것은 $0$이 $0_V$가 아닌 벡터에서의 $q$의 값이라는 것이므로 동치의 (3)의 (iii)에서 나온다. (ii)는 동치의 (3)의 (ii)이다. (iii) $c \ne 0$이므로 $c\,q(x) = 0$인 것은 정확히 $q(x) = 0$일 때이고, $c\,q(x) = ce$인 것은 정확히 $q(x) = e$일 때이다.

**(2)** $es^2 \ne 0$이다. $q(x) = e$이면 이차형식의 (2)에 의해 $q(sx) = es^2$이다. 거꾸로 $q(x) = es^2$이면 $q(s^{-1}x) = e$이다.

**(3)** (i) $W$의 원소는 $V$의 원소이고 $0_W = 0_V$이며 $q|_W(x) = q(x)$이다. (ii) $y \in F^m$에 대하여, $j = 1, \dots, m$에서 $k_j$번째 성분이 $y_j$이고 나머지 성분이 $0$인 $F^n$의 원소를 $x$라 하자. 그러면
$$
\begin{aligned}
&\mathsf{q}[a_1, \dots, a_n](x) \\
&\quad = \mathsf{q}[a_{k_1}, \dots, a_{k_m}](y)
\end{aligned}
$$
이고, $y \ne 0$이면 $x \ne 0$이다.

**(4)** $q$가 퇴화하면 $x \ne 0_V$이고 모든 $y \in V$에서 $b_q(x, y) = 0$인 $x \in V$가 있다. $q(x) = b_q(x, x) = 0$이므로 $q$는 등방이다. $q$가 비퇴화이고 $V \ne \{0_V\}$이면 비퇴화의 (1)의 (ii)에 의해 $q$는 영함수가 아니므로 $q(x) \ne 0$인 $x$가 있고, $q$는 $q(x)$를 나타낸다.

**(5)** (i) $V$의 원소는 $0_V$뿐이고 $q(0_V) = 0$이다.

(ii) $v$가 $V$의 기저이면 $V$의 원소는 $cv$($c \in F$)이고 $q(cv) = c^2q(v)$이다. $c \ne 0$이고 $q(cv) = 0$이면 $q(v) = 0$이고 $q$는 영함수이다. 거꾸로 $q$가 영함수이면 $q(v) = 0$이고 $v \ne 0_V$이다. $a \in F^{\times}$일 때 $\mathsf{q}[a](s) = as^2$이고, 이 값이 $e \ne 0$이면 $s \ne 0$이다. 마지막 조건은 대각화의 (4)의 (iii)이다.

(iii) $ax^2 + by^2 = 0$이고 $(x, y) \ne (0, 0)$이라 하자. $y = 0$이면 $ax^2 = 0$에서 $x = 0$이므로 어긋난다. 따라서 $y \ne 0$이고 $b = -ax^2y^{-2}$이므로
$$
-ab = a^2x^2y^{-2} = (axy^{-1})^2
$$
이다. 거꾸로 $-ab = s^2$이면 $(s, a) \ne (0, 0)$이고
$$
\begin{aligned}
as^2 + ba^2 &= a(-ab) + a^2b \\
&= 0
\end{aligned}
$$
이다.

(iv) 대각화의 (2)의 (ii)에 의해 $q$는 어떤 $\mathsf{q}[a, b]$와 동치이고, 비퇴화의 (2)와 대각화의 (1)의 (ii)에 의해 $a, b \in F^{\times}$이다. 비퇴화의 (3)의 (i)과 대각화의 (1)의 (i)에 의해 $d = t^2ab$인 $t \in F^{\times}$가 있다. $-d = t^2(-ab)$이므로 $-d$가 $F$의 원소의 제곱인 것은 정확히 $-ab$가 그럴 때이다. (1)의 (i)과 (iii)을 쓴다.
:::

## 예시와 반례

:::example[체에 따라 달라지는 등방]
$\mathsf{q}[1, -2]$를 봅시다. (5)의 (iii)에서 $-ab = 2$입니다. $\mathbb{Q}$에서는 [[sqrt2-is-irrational|√2는 무리수이다]]에 의해 $2$가 제곱이 아니므로 비등방입니다. $\mathbb{R}$에서는 $2 = (\sqrt{2})^2$([[square-root-exists|제곱근의 존재]]의 (1))이므로 등방이고, 실제로 $(\sqrt{2}, 1)$에서 값이 $0$입니다.
:::

:::example[원소가 다섯인 체의 두 제곱의 합]
$F = \mathbb{Z}_5$에서 $-1 = 4 = 2^2$이므로 $\mathsf{q}[1, 1]$은 등방입니다. $1^2 + 2^2 = 5 = 0$입니다. $\mathbb{Z}_3$에서는 [[quadratic-form-over-a-field-examples|체 위의 이차형식의 예]]의 (3)의 (ii)에 의해 $\mathsf{q}[1, 1]$이 비등방입니다.
:::

:::counterexample[비퇴화인데 등방인 이차형식]
(4)의 첫 문장을 거꾸로 읽을 수는 없습니다. $\mathsf{q}[1, -1]$은 계수가 모두 $0$이 아니므로 비퇴화이지만 $(1, 1)$에서 값이 $0$이므로 등방입니다.
:::

:::counterexample[영벡터만으로는 등방이 되지 않는다]
$\mathbb{R}$의 $\mathsf{q}[1, 1]$은 $(0, 0)$에서 값이 $0$이지만, $(0, 0)$이 아닌 벡터에서는 값이 양수이므로 비등방입니다.
:::

## 확인 질문

:::check[$\mathsf{q}[1, 0]$은 등방인가?]
등방입니다. $(0, 1) \ne (0, 0)$에서 값이 $0$입니다. 계수 가운데 $0$이 있으면 그 자리의 표준기저 벡터에서 값이 $0$이므로 대각형은 늘 등방입니다.
:::

:::check[$\mathbb{Q}$ 위에서 $\mathsf{q}[2]$는 $8$과 $4$를 나타내는가?]
$8 = 2 \cdot 2^2$이므로 $8$은 나타냅니다. $4 = 2s^2$이면 $s^2 = 2$인데 그런 유리수 $s$는 없으므로 $4$는 나타내지 않습니다.
:::
