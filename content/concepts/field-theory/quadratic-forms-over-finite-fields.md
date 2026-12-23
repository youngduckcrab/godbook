---
title: 유한체 위의 이차형식
title_en: Quadratic Forms over Finite Fields
aliases: [유한체 위의 이차형식의 분류, quadratic forms over finite fields, classification of quadratic forms over a finite field]
kind: theorem
field: field-theory
msc: ["11E04", "11T30", "12E20"]
level: undergrad
summary: 표수가 2 가 아닌 유한체에서 두 변수의 비퇴화 이차형식은 0 이 아닌 모든 원소를 나타내고, 3차원 이상의 이차형식은 모두 등방이다. 비퇴화 이차형식은 차원과, 행렬식이 제곱인지로 분류되며 차원마다 동치류가 둘이다.
proof: full
requires: [field, characteristic-of-a-ring, order-of-a-finite-field, squares-in-a-finite-field, disjoint-union-count, subset-of-finite-set, number-of-elements-is-unique, injective-surjective-bijective, mathematical-induction, dimension-over-a-field, finite-integral-domain-is-a-field, integers-modulo-n, ternary-form-with-unit-coefficients, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, quadratic-form-over-a-field-examples, isotropic-quadratic-form, represented-values-and-isotropy]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "2.2절 Finite Fields, Theorem 2.4, p.25–26, Corollary 2.5, Corollary 2.8, Lemma 2.9, Theorem 2.10 의 증명, p.26–27"
    checked: original
    note: "Corollary 2.5 가 (2)의 (ii), Corollary 2.8 이 2차원에서의 (2)의 (i), Lemma 2.9 가 (3)과 (4)이다. Theorem 2.10 의 증명은 비등방인 공간의 차원이 1 이나 2 라고 적는다((5)). 출처는 셰발레–워닝 정리(Theorem 2.4)에서 3차원의 등방을 얻고 거기서 2차원의 값을 얻는다. 이 항목은 제곱인 원소를 세어 (1)을 먼저 얻고 나머지를 끌어낸다. 출처의 Lemma 2.9 는 2차원의 경우를 소거 정리로, 그 위의 차원을 쌍곡평면을 떼어 내는 귀납으로 증명하고, 이 항목은 값 1 을 첫 계수로 잡는 귀납을 쓴다. Theorem 2.4 의 진술은 차수의 조건을 d > n 으로 적지만, 증명은 f 의 차수가 n 보다 작다는 것을 쓴다."
  - ref: aitken-lemmermeyer-hasse
    loc: "3. Parametrizing Conics, Lemma 3, 뒤의 두 Remark, 각주 12, p.7"
    checked: original
    note: "Lemma 3 은 원소가 p 개인 체에서 a, b 가 0 이 아니면 ax₀² + by₀² = 1 인 x₀, y₀ 이 있다는 것이고, 각주 12 는 아무 유한체에서도 된다고 적는다. (1)에서 e = 1 인 경우이다. 출처의 증명은 오일러의 판정법과 다항식의 근의 개수를 쓰고, 이 항목은 두 집합의 원소를 센다."
  - ref: mathlib4-quadratic-forms
    loc: "char_dvd_card_solutions, FieldTheory/ChevalleyWarning.lean:171–182"
    checked: original
    note: "셰발레–워닝 정리로, 전체 차수가 변수의 개수보다 작은 다항식의 근의 개수가 표수로 나누어떨어진다는 것이다. 변수가 셋 이상인 이차형식에 쓰면 0 이 아닌 근이 있어 (2)의 (ii)를 얻는다. 이 항목은 이 정리를 쓰지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[order-of-a-finite-field|유한체]]이고 [[characteristic-of-a-ring|표수]]가 $2$가 아니라 하자. $F^{\times}$는 [[field|체]] $F$의 $0$이 아닌 원소 전체이다. 제곱인 원소와 제곱 판정값 $s_F(c)$는 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 것이고, 그 항목의 (1)에 의해 $|F| = 2m + 1$인 자연수 $m$이 있다. 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 이차형식은 [[quadratic-form-over-a-field|체 위의 이차형식]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 등방과 "나타낸다"는 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 것이다. 다음이 성립한다.

1. (두 변수의 값) $a, b \in F^{\times}$이고 $e \in F$이면 $ax^2 + by^2 = e$인 $x, y \in F$가 있다. $e = 0$이면 $(x, y) = (0, 0)$이 그런 쌍이므로 이 문장은 $\mathsf{q}[a, b]$가 등방이라는 뜻이 아니다. 홀수인 소수 $p$에 대하여 $F$가 [[integers-modulo-n|법 p의 정수]]의 체 $\mathbb{Z}_p$([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3))이면 이것은 [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (1)과 같은 말이다.
2. (값과 등방) $V$가 $F$ 위의 유한차원 벡터공간이고 $q$가 $V$ 위의 이차형식이라 하자.
   - (i) $\dim_F V \ge 2$이고 $q$가 비퇴화이면 $q$는 모든 $e \in F^{\times}$를 나타낸다.
   - (ii) $\dim_F V \ge 3$이면 $q$는 등방이다. $q$가 퇴화해도 그렇다.
3. (분류) $n \ge 1$이고 $V$, $V'$이 $F$ 위의 $n$차원 벡터공간이며 $q$, $q'$은 차례로 $V$, $V'$ 위의 비퇴화 이차형식이라 하자. $d$, $d'$은 각각 한 기저에 관한 $q$, $q'$의 대칭행렬의 행렬식이다.
   - (i) $n = 1$이면 $q$는 $\mathsf{q}[d]$와 동치이고, $n \ge 2$이면 $q$는 앞의 $n - 1$개의 계수가 $1$인 $\mathsf{q}[1, \dots, 1, d]$와 동치이다.
   - (ii) $q$와 $q'$이 동치인 것은 정확히 $d' = t^2d$인 $t \in F^{\times}$가 있을 때이고, 또 정확히 $s_F(d) = s_F(d')$일 때이다.
4. (차원마다 두 종류) $F^{\times}$에는 제곱이 아닌 원소가 있다. 그 하나를 $u$라 하자. $n \ge 1$이면 $n$차원의 모든 비퇴화 이차형식은, 계수가 모두 $1$인 길이 $n$인 대각형과 그 마지막 계수를 $u$로 바꾼 대각형 가운데 정확히 하나와 동치이다.
5. (비등방인 것) (3)에서 $n = 2$이면, $q$가 비등방인 것은 정확히 $-d$가 $F$의 제곱인 원소가 아닐 때이다. (4)의 $u$에 대하여 $\mathsf{q}[1, -u]$는 비등방이다. 따라서 비등방인 이차형식의 차원은 $2$ 이하이고, $2$차원인 것이 있다.
:::

:::english
Let $F$ be a finite field whose characteristic is not $2$, and let $F^{\times}$ be the set of nonzero elements of $F$. There is a natural number $m$ with $|F| = 2m + 1$, and $s_F(c)$ is the quadratic character value of $c \in F$. The following hold.

1. (Values in two variables) If $a, b \in F^{\times}$ and $e \in F$, then there are $x, y \in F$ with $ax^2 + by^2 = e$. For $e = 0$ the pair $(x, y) = (0, 0)$ has this property, so this sentence does not mean that $\mathsf{q}[a, b]$ is isotropic. If $F = \mathbb{Z}_p$ for an odd prime $p$, this says the same as (1) of the entry on diagonal forms in three variables with unit coefficients.
2. (Values and isotropy) Let $V$ be a finite-dimensional vector space over $F$ and let $q$ be a quadratic form on $V$.
   - (i) If $\dim_F V \ge 2$ and $q$ is nondegenerate, then $q$ represents every $e \in F^{\times}$.
   - (ii) If $\dim_F V \ge 3$, then $q$ is isotropic. This holds even if $q$ is degenerate.
3. (Classification) Let $n \ge 1$, let $V$, $V'$ be $n$-dimensional vector spaces over $F$, and let $q$, $q'$ be nondegenerate quadratic forms on $V$, $V'$ respectively. Let $d$, $d'$ be the determinants of the symmetric matrices of $q$, $q'$ with respect to some bases.
   - (i) If $n = 1$, then $q$ is equivalent to $\mathsf{q}[d]$, and if $n \ge 2$, then $q$ is equivalent to $\mathsf{q}[1, \dots, 1, d]$, whose first $n - 1$ coefficients are $1$.
   - (ii) $q$ and $q'$ are equivalent if and only if $d' = t^2d$ for some $t \in F^{\times}$, and also if and only if $s_F(d) = s_F(d')$.
4. (Two classes in each dimension) There is an element of $F^{\times}$ that is not a square. Let $u$ be one. If $n \ge 1$, then every nondegenerate quadratic form of dimension $n$ is equivalent to exactly one of the following two forms: the diagonal form of length $n$ whose coefficients are all $1$, and the diagonal form obtained from it by replacing the last coefficient by $u$.
5. (Anisotropic forms) If $n = 2$ in (3), then $q$ is anisotropic if and only if $-d$ is not a square in $F$. For the element $u$ of (4), $\mathsf{q}[1, -u]$ is anisotropic. Hence the dimension of an anisotropic quadratic form is at most $2$, and there is one of dimension $2$.
:::

## 직관

원소의 개수가 홀수인 유한체에서는 $0$을 포함해 제곱인 원소가 절반을 조금 넘습니다. 정확히는 $2m + 1$개 가운데 $m + 1$개입니다. $ax^2$의 값도 $m + 1$개, $e - by^2$의 값도 $m + 1$개이므로 두 집합이 만나지 않고는 $2m + 1$개의 원소 안에 들어갈 수 없습니다. 만나는 원소가 $ax^2 + by^2 = e$의 해입니다. 이 세기 하나가 항목 전체를 떠받칩니다.

변수가 둘이면 $0$이 아닌 값이 모두 나오므로 첫 계수를 $1$로 잡을 수 있습니다. 되풀이하면 마지막 계수 하나만 남고, 그 계수는 행렬식이 정합니다. 그래서 유한체에서는 차원과 행렬식만으로 동치가 가려집니다. 유리수에서 행렬식의 비가 제곱인데도 동치가 아닌 $\mathsf{q}[1, 1]$과 $\mathsf{q}[3, 3]$이 있었던 것과 견주어 보세요.

변수가 셋이면 $ax^2 + by^2 = -c$의 해가 있으므로 셋째 변수를 $1$로 두어 값 $0$을 얻습니다. 셋째 변수가 $1$이므로 $0$이 아닌 벡터입니다.

## 증명

:::idea
제곱인 원소의 개수로 두 집합 $\{ax^2\}$과 $\{e - by^2\}$이 만남을 보인다. 분류는 값 $1$을 첫 계수로 잡는 일을 되풀이하는 귀납이다.
:::

:::hint
$\{ax^2 : x \in F\}$의 원소는 몇 개인가? 원소가 $m + 1$개인 두 부분집합이 원소 $2m + 1$개인 집합 안에서 서로소일 수 있는가?
:::

:::proof
"제곱의 ($n$)", "대각화의 ($n$)", "등방의 ($n$)"은 차례로 [[squares-in-a-finite-field|유한체의 제곱인 원소]], [[diagonalization-of-quadratic-forms|이차형식의 대각화]], [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 번호이다.

**(1)** $Q = \{x^2 : x \in F\}$라 하자. 제곱의 (1)에 의해 $0$이 아닌 제곱인 원소는 $m$개이고 $0 \in Q$이므로 $|Q| = m + 1$이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)). $c$에 $ac$를 대응시키는 함수와 $c$에 $e - bc$를 대응시키는 함수는 $a, b \ne 0$이므로 $F$에서 $F$로 가는 [[injective-surjective-bijective|전단사]]이다. 따라서 $Q$의 상 $A = \{ax^2 : x \in F\}$와 $B = \{e - by^2 : y \in F\}$의 원소도 $m + 1$개씩이다([[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 (2)). $A \cap B = \emptyset$이면 $|A \cup B| = 2m + 2$인데, $A \cup B \subseteq F$이므로 $|A \cup B| \le 2m + 1$이어서([[subset-of-finite-set|유한집합의 부분집합]]의 (1)) 어긋난다. 따라서 $ax^2 = e - by^2$인 $x$, $y$가 있다. $F = \mathbb{Z}_p$이면 인용한 진술과 가정과 결론이 같다.

**(2)** $n = \dim_F V$라 하자. 대각화의 (2)의 (ii)에 의해 $q$는 어떤 $g = \mathsf{q}[a_1, \dots, a_n]$과 동치이고, 등방의 (1)에 의해 $g$에 대해 보이면 된다. (i) 비퇴화이므로 $a_k$는 모두 $0$이 아니다([[nondegenerate-quadratic-form|비퇴화 이차형식]]의 (2)와 대각화의 (1)의 (ii)). (1)에 의해 $\mathsf{q}[a_1, a_2]$는 $e$를 나타내므로 등방의 (3)의 (ii)에 의해 $g$도 $e$를 나타낸다. (ii) $a_k = 0$인 $k$가 있으면 $g(e_k) = 0$이고 $e_k \ne 0$이다. $a_k$가 모두 $0$이 아니면 (1)에 의해 $a_1x^2 + a_2y^2 = -a_3$인 $x$, $y$가 있다. $(x, y, 1) \ne 0$에서 $\mathsf{q}[a_1, a_2, a_3]$의 값은 $0$이므로 등방의 (3)의 (ii)를 쓴다.

**(3)** (i) 먼저 어떤 $c \in F^{\times}$에 대하여 $q$가 앞의 계수가 모두 $1$이고 마지막 계수가 $c$인 길이 $n$의 대각형과 동치임을 $n$에 대한 [[mathematical-induction|귀납]]으로 보인다. $n = 1$이면 대각화의 (2)의 (ii)와 (1)의 (ii)이다. $n \ge 2$이고 $n - 1$차원에서 성립한다고 하자. (2)의 (i)에 의해 $q$는 $1$을 나타내므로 [[represented-values-and-isotropy|나타내는 값의 판정]]의 (1)의 (i)에 의해 $q$는 $c_2, \dots, c_n \in F^{\times}$인 어떤 $\mathsf{q}[1, c_2, \dots, c_n]$과 동치이다. $\mathsf{q}[c_2, \dots, c_n]$은 비퇴화이므로 귀납 가정을 쓰고, 대각화의 (4)의 (iv)로 앞에 $1$을 붙인다.

얻은 대각형의 행렬식은 $c$이므로 비퇴화 이차형식의 (3)의 (i)에 의해 $d = t^2c$인 $t \in F^{\times}$가 있다. 대각화의 (4)의 (ii)에 의해 마지막 계수 $c$를 $ct^2 = d$로 바꾸어도 동치이다.

(ii) $q$와 $q'$이 동치이면 비퇴화 이차형식의 (3)의 (i)에 의해 그런 $t$가 있다. 거꾸로 $d' = t^2d$이면 (i)의 두 대각형은 대각화의 (4)의 (ii)에 의해 동치이므로 $q$와 $q'$도 동치이다. $d$, $d'$은 $0$이 아니다. $d' = t^2d$이고 $t \ne 0$이면 제곱의 (3)에 의해 $s_F(d') = s_F(d)$이다. 거꾸로 $s_F(d) = s_F(d')$이면 이 값은 $1$이나 $-1$이므로 $s_F(dd') = s_F(d)s_F(d') = 1$이고 $dd' = r^2$인 $r \in F^{\times}$가 있다. $d' = (rd^{-1})^2d$이다.

**(4)** 제곱의 (1)에 의해 제곱이 아닌 원소는 $m \ge 1$개이고, $0 = 0^2$이므로 그런 원소는 $F^{\times}$에 속한다. 두 대각형의 행렬식은 $1$과 $u$이고 $s_F(1) = 1$, $s_F(u) = -1$이다. $d \ne 0$이므로 $s_F(d)$는 $1$과 $-1$ 가운데 정확히 하나이고, (3)의 (ii)를 쓴다.

**(5)** 첫 문장은 등방의 (5)의 (iv)이다. $\mathsf{q}[1, -u]$의 행렬식은 $-u$이고 $u$는 제곱이 아니므로 비등방이다. 차원이 $3$ 이상이면 (2)의 (ii)에 의해 등방이다.
:::

## 예시와 반례

:::example[원소가 셋인 체의 두 종류]
$F = \mathbb{Z}_3$에서 $0$이 아닌 제곱인 원소는 $1$뿐이므로 $u = 2$입니다. $2$차원의 두 종류는 $\mathsf{q}[1, 1]$과 $\mathsf{q}[1, 2]$입니다. $\mathsf{q}[2, 2]$는 행렬식이 $4 = 1$이므로 $\mathsf{q}[1, 1]$과 동치입니다. $-1 = 2$가 제곱이 아니므로 $\mathsf{q}[1, 1]$은 비등방이고, $-2 = 1$이 제곱이므로 $\mathsf{q}[1, 2]$는 등방입니다. [[quadratic-form-over-a-field-examples|체 위의 이차형식의 예]]의 (3)에서 직접 계산한 것과 맞습니다.
:::

:::example[원소가 일곱인 체의 세 제곱의 합]
$\mathbb{Z}_7$에서 $-1 = 6$은 제곱이 아니므로 $\mathsf{q}[1, 1]$은 비등방입니다. 변수를 하나 늘린 $\mathsf{q}[1, 1, 1]$은 (2)의 (ii)에 의해 등방입니다. 실제로 $1^2 + 2^2 + 3^2 = 14 = 0$입니다.
:::

:::counterexample[유리수체의 세 변수]
$\mathbb{Q}$의 $\mathsf{q}[1, 1, 1]$은 $0$이 아닌 벡터에서 값이 양수이므로 비등방입니다. (2)의 (ii)는 유한체라는 가정 없이는 성립하지 않을 수 있습니다.
:::

:::counterexample[변수가 하나일 때]
$\mathbb{Z}_3$에서 $\mathsf{q}[1]$의 값은 $0$과 $1$뿐이므로 $2$를 나타내지 않습니다. (2)의 (i)에서 차원이 $2$ 이상이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_5$에서 $\mathsf{q}[1, 2]$와 $\mathsf{q}[3, 4]$는 동치인가?]
행렬식은 $2$와 $12 = 2$로 같으므로 (3)의 (ii)에 의해 동치입니다. $\mathbb{Z}_5$에서 $0$이 아닌 제곱인 원소는 $1$과 $4$이므로 $\mathsf{q}[1, 1]$과는 동치가 아닙니다.
:::

:::check[(1)을 $e = 0$에 써서 $\mathsf{q}[a, b]$가 등방이라고 할 수 있는가?]
할 수 없습니다. (1)이 주는 쌍이 $(0, 0)$일 수 있습니다. $\mathbb{Z}_3$의 $\mathsf{q}[1, 1]$은 비등방이므로 $x^2 + y^2 = 0$의 해는 $(0, 0)$뿐입니다.
:::
