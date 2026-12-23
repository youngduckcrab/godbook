---
title: 나타내는 값의 판정
title_en: Criteria for Represented Values
aliases: [나타내는 값과 등방, 첫 계수로 잡기, 두 이차형식의 공통값, represented values and isotropy, first representation theorem]
kind: theorem
field: linear-algebra
msc: ["11E04", "15A63"]
level: undergrad
summary: 비퇴화 이차형식이 0 이 아닌 원소 e 를 나타내는 것은 정확히 첫 계수가 e 인 대각형과 동치일 때이고, 또 계수 −e 를 덧붙인 대각형이 등방일 때이다. 두 대각형이 함께 나타내는 값이 있는지도 등방인지로 판정하고, 2차원의 두 이차형식이 동치인지를 행렬식과 함께 나타내는 값으로 가린다.
proof: full
requires: [field, characteristic-of-a-ring, dimension-over-a-field, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, quadratic-form-over-a-field-examples, isotropic-quadratic-form, hyperbolic-plane, sqrt2-is-irrational]
sources:
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms 절, Translations 소절, Corollary represents_iff_sub_sub, Corollary prod_isotropic_iff, blueprint/src/quadratic_forms.tex:206–231"
    checked: original
    note: "Corollary represents_iff_sub_sub 이 (2)이고 Corollary prod_isotropic_iff 의 a)와 b)가 (3)이다. 증명의 길도 같다. 앞의 따름정리의 진술에는 비퇴화라는 가정이 적혀 있지 않은데, 증명에서 마지막 좌표가 0 이면 이차형식이 0 과 r 을 나타낸다고 하는 단계는 비퇴화인 경우의 명제(Proposition sum_hyperbolic)를 쓴다. 이 항목의 반례 '퇴화한 이차형식에 계수를 덧붙일 때' 가 그 가정이 필요함을 보인다."
  - ref: schulze-pillot-quadratic-forms
    loc: "2.2절 Finite Fields, Corollary 2.8 의 증명, p.26; 6.1절 The local-global-principle of Minkowski and Hasse, Theorem 6.2 의 증명, p.75"
    checked: original
    note: "출처는 유한체에서 (2)와 같은 논법을 쓴다. 값이 −a 인 1차원 공간을 덧붙인 것의 등방 벡터에서 a 를 나타내는 벡터를 만든다. Theorem 6.2 의 증명은 수체에서 1차원 공간을 덧붙인 것이 등방이면 처음 공간이 a 를 나타낸다고 적는다((2)의 한 방향)."
  - ref: tau-ceti-quadratic-forms
    loc: "RegularFormClass.exists_eq_mk_rankOne_add_of_mem_unitValueSet, WittChain.lean:220–231"
    checked: original
    note: "길이가 2 이상인 대각형이 a 를 나타내면 첫 계수가 a 인 대각형으로 쪼개진다는 정리로, (1)의 (i)의 한 방향이다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.1절 Classification of quadratic forms over Q in dimension 2, Proposition 6, p.6–7"
    checked: original
    note: "예시 '유리수에서 5 를 나타내는 두 제곱의 합' 의 동치와 확인 질문 '$\\mathbb{Q}$에서 $\\mathsf{q}[1, 1]$과 $\\mathsf{q}[2, 2]$는 동치인가?' 는 Proposition 6 에서 소수가 5 와 2 인 경우이다. 예시 'x² + y² = 3z² 의 유리수해' 의 방정식은 그 증명에 나오는 A² + B² = pd² 에서 p = 3 인 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $F^{\times}$는 $F$의 $0$이 아닌 원소 전체이다. 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 이차형식은 [[quadratic-form-over-a-field|체 위의 이차형식]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 등방과 "나타낸다"는 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 것이다. $e \in F^{\times}$라 하자. 다음이 성립한다.

1. (첫 계수) $V$가 $F$ 위의 유한차원 벡터공간이고 $n = \dim_F V \ge 1$이며 $q$가 $V$ 위의 비퇴화 이차형식이라 하자.
   - (i) $q$가 $e$를 나타내는 것은 정확히 $q$가 $\mathsf{q}[e, c_2, \dots, c_n]$과 동치인 $c_2, \dots, c_n \in F^{\times}$가 있을 때이다. $n = 1$이면 이것은 $q$가 $\mathsf{q}[e]$와 동치라는 뜻이다.
   - (ii) $n = 2$이고 $V$의 한 기저에 관한 $q$의 대칭행렬의 행렬식이 $d$이면, $q$가 $e$를 나타내는 것은 정확히 $q$가 $\mathsf{q}[e, ed]$와 동치일 때이다.
   - (iii) $a, b, a', b' \in F^{\times}$라 하자. $\mathsf{q}[a, b]$와 $\mathsf{q}[a', b']$이 동치인 것은 정확히 $a'b' = s^2ab$인 $s \in F^{\times}$가 있고 두 이차형식이 함께 나타내는 $F^{\times}$의 원소가 있을 때이다.
2. (계수 하나를 덧붙이기) $n \ge 1$이고 $a_1, \dots, a_n \in F^{\times}$라 하자. $\mathsf{q}[a_1, \dots, a_n]$이 $e$를 나타내는 것은 정확히 $\mathsf{q}[a_1, \dots, a_n, -e]$가 등방일 때이다.
3. (함께 나타내는 값) $m, n \ge 1$이고 $a_1, \dots, a_m$, $c_1, \dots, c_n \in F^{\times}$라 하자. $\mathsf{q}[a_1, \dots, a_m, -c_1, \dots, -c_n]$이 등방인 것은 정확히 $\mathsf{q}[a_1, \dots, a_m]$과 $\mathsf{q}[c_1, \dots, c_n]$이 함께 나타내는 $F^{\times}$의 원소가 있을 때이다.
4. (세 계수) $a, b, c \in F^{\times}$라 하자. 다음 세 조건은 서로 같다.
   - (가) $\mathsf{q}[a, b, c]$는 등방이다.
   - (나) $\mathsf{q}[-ac, -bc]$는 $1$을 나타낸다.
   - (다) $-acx^2 - bcy^2 = z^2$이고 $(x, y, z) \ne (0, 0, 0)$인 $x, y, z \in F$가 있다.
:::

:::english
Let $F$ be a field whose characteristic is not $2$, let $F^{\times}$ be the set of nonzero elements of $F$, and let $e \in F^{\times}$. The following hold.

1. (First coefficient) Let $V$ be a finite-dimensional vector space over $F$ with $n = \dim_F V \ge 1$, and let $q$ be a nondegenerate quadratic form on $V$.
   - (i) $q$ represents $e$ if and only if there are $c_2, \dots, c_n \in F^{\times}$ such that $q$ is equivalent to $\mathsf{q}[e, c_2, \dots, c_n]$. If $n = 1$, this means that $q$ is equivalent to $\mathsf{q}[e]$.
   - (ii) If $n = 2$ and $d$ is the determinant of the symmetric matrix of $q$ with respect to a basis of $V$, then $q$ represents $e$ if and only if $q$ is equivalent to $\mathsf{q}[e, ed]$.
   - (iii) Let $a, b, a', b' \in F^{\times}$. Then $\mathsf{q}[a, b]$ and $\mathsf{q}[a', b']$ are equivalent if and only if $a'b' = s^2ab$ for some $s \in F^{\times}$ and some element of $F^{\times}$ is represented by both forms.
2. (Adding one coefficient) Let $n \ge 1$ and $a_1, \dots, a_n \in F^{\times}$. Then $\mathsf{q}[a_1, \dots, a_n]$ represents $e$ if and only if $\mathsf{q}[a_1, \dots, a_n, -e]$ is isotropic.
3. (Common values) Let $m, n \ge 1$ and $a_1, \dots, a_m$, $c_1, \dots, c_n \in F^{\times}$. Then $\mathsf{q}[a_1, \dots, a_m, -c_1, \dots, -c_n]$ is isotropic if and only if some element of $F^{\times}$ is represented by both $\mathsf{q}[a_1, \dots, a_m]$ and $\mathsf{q}[c_1, \dots, c_n]$.
4. (Three coefficients) Let $a, b, c \in F^{\times}$. The following three conditions are equivalent.
   - (a) $\mathsf{q}[a, b, c]$ is isotropic.
   - (b) $\mathsf{q}[-ac, -bc]$ represents $1$.
   - (c) There are $x, y, z \in F$ with $-acx^2 - bcy^2 = z^2$ and $(x, y, z) \ne (0, 0, 0)$.
:::

## 직관

"$q$가 $e$를 나타내는가"와 "$q$가 등방인가"는 다른 물음처럼 보이지만 변수를 하나 늘리면 같은 물음이 됩니다. $q(x) = e$를 $q(x) - et^2 = 0$으로 적고 $t = 1$인 해를 찾는 것입니다. $t \ne 0$인 해가 있으면 $t$로 나누어 $t = 1$로 만들 수 있습니다.

문제는 $t = 0$인 해만 나왔을 때입니다. 그때는 $q$ 자신이 등방이고, 비퇴화이고 등방인 이차형식은 모든 값을 가지므로 $e$도 나옵니다. 앞 항목의 쌍곡평면이 여기서 빈틈을 메웁니다. (3)도 같은 생각입니다. 두 이차형식의 값이 함께 $0$인 해가 나와도 어느 한쪽이 등방이므로 그쪽이 다른 쪽의 값을 모두 따라잡습니다.

(1)은 나타내는 값이 대각형의 첫 계수가 될 수 있는 것과 같다고 말합니다. 2차원에서는 첫 계수를 정하면 둘째 계수가 행렬식에서 정해지므로, 값 하나와 행렬식만 맞추면 동치를 얻습니다. (4)는 세 변수의 등방을 $ux^2 + vy^2 = z^2$ 꼴의 방정식 하나로 바꿉니다.

## 증명

:::idea
(1)은 값 하나를 첫 계수로 잡는 대각화이다. (2)와 (3)에서는 등방 벡터를 앞부분과 뒷부분으로 나누고, 두 부분의 값이 $0$이 아니면 그대로 쓰고 $0$이면 어느 한쪽이 등방이라는 것을 쓴다.
:::

:::hint
$\mathsf{q}[a_1, \dots, a_n, -e]$의 등방 벡터의 마지막 성분이 $0$이면 나머지 성분은 무엇을 말해 주는가?
:::

:::proof
"대각화의 ($n$)"은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 번호, "등방의 ($n$)"은 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 번호이다. 계수가 모두 $F^{\times}$에 속하는 대각형은 비퇴화이다(대각화의 (1)의 (ii)). 표준기저의 첫 벡터 $e_1$은 $e$와 다른 글자로 읽는다. $\mathsf{q}[a_1, \dots, a_n]$은 $e_1$에서 값 $a_1$을 갖는다.

**(1)** (i) $q(v) = e$이면 대각화의 (3)의 (i)이 그런 $c_2, \dots, c_n$을 준다. 거꾸로 $\mathsf{q}[e, c_2, \dots, c_n]$은 $e$를 나타내므로 등방의 (1)의 (ii)에 의해 $q$도 $e$를 나타낸다. (ii) 한 방향은 대각화의 (3)의 (ii)이고, 거꾸로는 (i)과 같다($d \ne 0$이므로 $ed \ne 0$이다).

(iii) 동치이면 [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 (3)의 (i)과 대각화의 (1)의 (i)이 $s$를 주고, 등방의 (1)의 (ii)에 의해 $a$를 함께 나타낸다. 거꾸로 $a'b' = s^2ab$이고 두 이차형식이 $f \in F^{\times}$를 함께 나타낸다고 하자. (ii)에 의해 $\mathsf{q}[a, b]$는 $\mathsf{q}[f, fab]$와, $\mathsf{q}[a', b']$은 $\mathsf{q}[f, fab\,s^2]$과 동치이다. 대각화의 (4)의 (ii)에 의해 뒤의 두 대각형은 동치이다.

**(2)** $g = \mathsf{q}[a_1, \dots, a_n]$이라 하자. $F^{n+1}$의 원소를 $(x, t)$($x \in F^n$, $t \in F$)로 쓰면
$$
\begin{aligned}
&\mathsf{q}[a_1, \dots, a_n, -e](x, t) \\
&\quad = g(x) - et^2
\end{aligned}
$$
이다. $g(x) = e$이면 $(x, 1)$에서 이 값은 $0$이고 $(x, 1) \ne 0$이다. 거꾸로 $(x, t) \ne 0$이고 $g(x) = et^2$이라 하자. $t \ne 0$이면 $g(t^{-1}x) = e$이다. $t = 0$이면 $x \ne 0$이고 $g(x) = 0$이므로 $g$는 비퇴화이고 등방이다. [[hyperbolic-plane|이차형식의 쌍곡평면]]의 (3)의 (iii)에 의해 $g$는 $e$를 나타낸다.

**(3)** $g = \mathsf{q}[a_1, \dots, a_m]$, $h = \mathsf{q}[c_1, \dots, c_n]$이라 하자. $F^{m+n}$의 원소를 $(x, y)$($x \in F^m$, $y \in F^n$)로 쓰면 주어진 대각형의 $(x, y)$에서의 값은 $g(x) - h(y)$이다. $f \in F^{\times}$이고 $g(x) = h(y) = f$이면 이 값은 $0$이고, $f \ne 0$이므로 $x \ne 0$이다. 거꾸로 $(x, y) \ne 0$이고 $g(x) = h(y)$라 하자. 이 값이 $0$이 아니면 $g$와 $h$가 그 값을 함께 나타낸다. 이 값이 $0$이고 $x \ne 0$이면 $g$는 비퇴화이고 등방이므로 쌍곡평면의 (3)의 (iii)에 의해 $c_1$을 나타내고, $h$도 $c_1$을 나타낸다. 이 값이 $0$이고 $x = 0$이면 $y \ne 0$이므로 $h$가 등방이고, 같은 까닭으로 $g$와 $h$가 함께 $a_1$을 나타낸다.

**(4)** (2)에 의해 (가)는 $\mathsf{q}[a, b]$가 $-c$를 나타낸다는 것과 같다. 등방의 (1)의 (iii)을 스칼라 $-c$로 쓰면 이것은 $\mathsf{q}[-ac, -bc]$가 $c^2$을 나타낸다는 것과 같고, 등방의 (2)에 의해 (나)와 같다. (2)를 $e = 1$로 쓰면 (나)는 $\mathsf{q}[-ac, -bc, -1]$이 등방이라는 것, 곧 (다)와 같다.
:::

## 예시와 반례

:::example[유리수에서 5 를 나타내는 두 제곱의 합]
$\mathbb{Q}$에서 $\mathsf{q}[1, 1]$은 $1^2 + 2^2 = 5$를 나타내므로 (1)의 (ii)에 의해 $\mathsf{q}[5, 5]$와 동치입니다. (2)에 의해 $\mathsf{q}[1, 1, -5]$는 등방이고 $(1, 2, 1)$에서 값이 $0$입니다.
:::

:::example[x² + y² = 3z² 의 유리수해]
[[quadratic-form-over-a-field-examples|체 위의 이차형식의 예]]의 (4)의 (iii)에 의해 $\mathbb{Q}$에서 $\mathsf{q}[1, 1]$은 $3$을 나타내지 않습니다. (2)에 의해 $\mathsf{q}[1, 1, -3]$은 비등방입니다. 곧 $x^2 + y^2 = 3z^2$의 유리수해는 $(0, 0, 0)$뿐입니다.
:::

:::counterexample[퇴화한 이차형식에 계수를 덧붙일 때]
$\mathbb{Q}$에서 $\mathsf{q}[1, 0]$을 봅시다. $\mathsf{q}[1, 0, -2]$는 $(0, 1, 0)$에서 값이 $0$이므로 등방입니다. 그러나 $x^2 = 2$인 유리수는 없으므로([[sqrt2-is-irrational|√2는 무리수이다]]) $\mathsf{q}[1, 0]$은 $2$를 나타내지 않습니다. (2)에서 계수가 모두 $0$이 아니라는 가정을 뺄 수 없습니다.
:::

:::counterexample[행렬식만 맞는 두 이차형식]
$\mathbb{Q}$에서 $\mathsf{q}[1, 1]$과 $\mathsf{q}[-1, -1]$은 행렬식이 모두 $1$이지만, 앞의 것이 나타내는 값은 양수이고 뒤의 것이 나타내는 값은 음수이므로 함께 나타내는 값이 없습니다. (1)의 (iii)에 의해 동치가 아닙니다.
:::

## 확인 질문

:::check[$n = 1$일 때 (2)는 무엇을 말하는가?]
$\mathsf{q}[a]$가 $e$를 나타내는 것은 $\mathsf{q}[a, -e]$가 등방인 것과 같습니다. 등방인 이차형식과 나타내는 값의 (5)로 고치면 앞은 $e = as^2$인 $s \in F^{\times}$가 있다는 것이고 뒤는 $ae$가 제곱이라는 것입니다. $e = as^2$이면 $ae = (as)^2$이고, $ae = r^2$이면 $e = a(a^{-1}r)^2$이므로 두 조건은 같습니다.
:::

:::check[$\mathbb{Q}$에서 $\mathsf{q}[1, 1]$과 $\mathsf{q}[2, 2]$는 동치인가?]
동치입니다. 행렬식의 비가 $2^2$이고, $1^2 + 1^2 = 2$이므로 두 이차형식이 $2$를 함께 나타냅니다. (1)의 (iii)을 씁니다.
:::
