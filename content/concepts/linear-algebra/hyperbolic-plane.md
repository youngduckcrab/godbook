---
title: 이차형식의 쌍곡평면
title_en: Hyperbolic Planes of Quadratic Forms
aliases: [쌍곡평면 떼어 내기, 쌍곡평면 (이차형식), hyperbolic plane, splitting off a hyperbolic plane]
kind: theorem
field: linear-algebra
msc: ["11E04", "15A63"]
level: undergrad
summary: 계수가 1 과 −1 인 대각형과 동치인 2차원 이차형식을 쌍곡평면이라 한다. 2차원의 비퇴화 이차형식이 쌍곡평면인 것은 정확히 등방일 때이다. 비퇴화이고 등방인 이차형식에서는 쌍곡평면 하나를 떼어 낼 수 있고, 따라서 체의 모든 원소가 0 이 아닌 벡터에서의 값이다.
proof: full
requires: [field, characteristic-of-a-ring, dimension-over-a-field, span-and-independence-over-a-field, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, orthogonality-for-a-quadratic-form, diagonalization-of-quadratic-forms, quadratic-form-over-a-field-examples, isotropic-quadratic-form, sqrt2-is-irrational, square-root-exists]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "1.2절 Orthogonal splittings and orthogonal groups, Example 1.30, p.10; 1.3절 Hyperbolic Modules, Primitivity and Regular Embeddings, Theorem 1.38, Remark 1.39, p.13, Corollary 1.40, p.14; 2.2절 Finite Fields, Example 2.7, Corollary 2.8 의 증명, p.26"
    checked: original
    note: "출처는 x₁x₂ 를 준 2차원 공간을 hyperbolic plane 이라 한다(Example 1.30). 표수가 2 가 아니면 (1)에 의해 이 항목의 정의와 같은 것을 가리킨다. Corollary 1.40 이 (2)이다. Theorem 1.38 은 값이 모두 0 인 부분공간을 hyperbolic module 로 넓히는 일반적인 정리이고, (3)의 (i)은 그 부분공간이 1차원인 경우이다. Remark 1.39 는 v 와 짝이 되는 벡터를 기저로 직접 만드는 식을 적고, 이 항목의 w′ 도 그 식의 꼴이다(출처의 쌍선형 형식은 이 사이트의 것의 2배이다). Example 2.7 은 hyperbolic module 의 값이 환 전체라고 적는다. Corollary 2.8 의 증명은 2차원에서 등방이면 hyperbolic 이고 따라서 값이 체 전체라고 적는다((2)와 (3)의 (iii))."
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms 절, Translations 소절, Definition hyperbolic, Lemma represents_of_hyperbolic, Proposition sum_hyperbolic, blueprint/src/quadratic_forms.tex:173–204"
    checked: original
    note: "출처는 x₁x₂ 와 동치인 이차형식을 hyperbolic 이라 한다. Proposition sum_hyperbolic 이 (3)이고, 증명에서 z − ½(z·z)x 를 만드는 것도 같다. 출처는 그 뒤에 두 벡터가 생성하는 평면에서 바로 x₁x₂ 꼴을 읽고, 이 항목은 값이 1 과 −1 인 직교인 기저를 만든다."
  - ref: chebolu-et-al-witt-cancellation
    loc: "5절 What is the Witt ring of quadratic forms?, p.9"
    checked: original
    note: "출처는 쌍곡평면을 계수가 1, −1 인 대각형과 동치인 2차원 이차형식으로 정의한다. 이 항목의 정의와 같다. 비퇴화 이차형식이 등방인 것이 쌍곡평면을 조각으로 갖는 것과 같다고 적고((3)의 (i), (ii)), 증명은 비트의 논문을 가리킨다."
  - ref: clark-euclidean-adc-forms
    loc: "2.3절 ADC-forms, Example 2.6, Example 2.7, p.10"
    checked: original
    note: "출처는 등방인 이차형식을 변수를 바꾸어 x₁x₂ + q′(x₃, …, xₙ) 꼴로 쓰고, 여기서 모든 값이 나온다고 적는다((3)의 (ii), (iii)). Example 2.7 은 x² − y² 이 유리수에서는 모든 값을 갖고 정수에서는 그렇지 않다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $F^{\times}$는 $F$의 $0$이 아닌 원소 전체이다. $V$는 $F$ 위의 유한차원 벡터공간이고 $q$는 $V$ 위의 이차형식이다. 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 이차형식과 제한 $q|_W$는 [[quadratic-form-over-a-field|체 위의 이차형식]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 등방과 "나타낸다"는 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 것이다.

**쌍곡평면.** $q$가 **쌍곡평면**(hyperbolic plane)인 것은 정확히 $q$가 $\mathsf{q}[1, -1]$과 동치일 때이다. 그러면 $\dim_F V = 2$이다. 이 말은 이차형식의 이름이고, 쌍곡기하학의 평면을 뜻하지 않는다.

다음이 성립한다.

1. (예와 값)
   - (i) $x \in F^2$에서의 값이 $x_1x_2$인 이차형식과, $c \in F^{\times}$에 대한 $\mathsf{q}[c, -c]$는 쌍곡평면이다.
   - (ii) $q$가 쌍곡평면이면, $q$는 비퇴화이고 등방이며 $F$의 모든 원소($0$도 포함하여)는 $0_V$가 아닌 어떤 벡터에서의 $q$의 값이다. 또 $c \in F^{\times}$이면 $cq$도 쌍곡평면이다.
2. (2차원의 판정) $\dim_F V = 2$이고 $q$가 비퇴화이며 $V$의 한 기저에 관한 $q$의 대칭행렬의 행렬식이 $d$라 하자. 다음 세 조건은 서로 같다.
   - (가) $q$는 등방이다.
   - (나) $q$는 쌍곡평면이다.
   - (다) $-d = s^2$인 $s \in F$가 있다.
3. (떼어 내기) $q$가 비퇴화이고 등방이며 $n = \dim_F V$라 하자.
   - (i) $v \ne 0_V$이고 $q(v) = 0$인 $v \in V$마다, $v \in W$이고 $q|_W$가 쌍곡평면인 $V$의 $2$차원 [[span-and-independence-over-a-field|부분공간]] $W$가 있다. 따라서 $n \ge 2$이다.
   - (ii) $n = 2$이면 $q$는 $\mathsf{q}[1, -1]$과 동치이다. $n \ge 3$이면 $q$가 $\mathsf{q}[1, -1, c_3, \dots, c_n]$과 동치인 $c_3, \dots, c_n \in F^{\times}$가 있다.
   - (iii) $F$의 모든 원소($0$도 포함하여)는 $0_V$가 아닌 어떤 벡터에서의 $q$의 값이다. 특히 $q$는 모든 $e \in F^{\times}$를 나타낸다.
:::

:::english
Let $F$ be a field whose characteristic is not $2$, and let $F^{\times}$ be the set of nonzero elements of $F$. Let $V$ be a finite-dimensional vector space over $F$ and let $q$ be a quadratic form on $V$.

**Hyperbolic planes.** The form $q$ is a **hyperbolic plane** if and only if $q$ is equivalent to $\mathsf{q}[1, -1]$. In that case $\dim_F V = 2$. This is a name for a quadratic form, and it does not mean the plane of hyperbolic geometry.

The following hold.

1. (Examples and values)
   - (i) The quadratic form whose value at $x \in F^2$ is $x_1x_2$, and $\mathsf{q}[c, -c]$ for $c \in F^{\times}$, are hyperbolic planes.
   - (ii) If $q$ is a hyperbolic plane, then $q$ is nondegenerate and isotropic, and every element of $F$ (including $0$) is the value of $q$ at some vector other than $0_V$. Moreover, if $c \in F^{\times}$, then $cq$ is also a hyperbolic plane.
2. (Criterion in dimension $2$) Let $\dim_F V = 2$, let $q$ be nondegenerate, and let $d$ be the determinant of the symmetric matrix of $q$ with respect to a basis of $V$. The following three conditions are equivalent.
   - (a) $q$ is isotropic.
   - (b) $q$ is a hyperbolic plane.
   - (c) $-d = s^2$ for some $s \in F$.
3. (Splitting off) Let $q$ be nondegenerate and isotropic, and let $n = \dim_F V$.
   - (i) For every $v \in V$ with $v \ne 0_V$ and $q(v) = 0$ there is a two-dimensional subspace $W$ of $V$ such that $v \in W$ and $q|_W$ is a hyperbolic plane. Hence $n \ge 2$.
   - (ii) If $n = 2$, then $q$ is equivalent to $\mathsf{q}[1, -1]$. If $n \ge 3$, then there are $c_3, \dots, c_n \in F^{\times}$ such that $q$ is equivalent to $\mathsf{q}[1, -1, c_3, \dots, c_n]$.
   - (iii) Every element of $F$ (including $0$) is the value of $q$ at some vector other than $0_V$. In particular, $q$ represents every $e \in F^{\times}$.
:::

## 직관

비퇴화이면서 $0_V$가 아닌 벡터 $v$에서 값이 $0$이라는 것은 강한 조건입니다. $b_q(v, v) = 0$이지만, 비퇴화이므로 $b_q(v, w) \ne 0$인 벡터 $w$가 있습니다. $v$와 $w$가 생성하는 평면에서 $w$를 $v$ 방향으로 조금 옮기면 $w$에서의 값도 $0$으로 만들 수 있습니다. 그러면 이 평면에서 이차형식은 섞인 항만 남아 $2xy$ 꼴이 됩니다. 이 모양은 체가 무엇이든 늘 같습니다.

$2xy$ 꼴에서는 $y$를 고정하고 $x$만 움직여도 모든 값이 나옵니다. 그래서 (3)의 (iii)이 성립합니다. 비퇴화 이차형식에서는 $0_V$가 아닌 벡터에서 값 $0$이 한 번 나오면 모든 값이 나온다는 뜻이어서, 뒤에서 "$e$를 나타내는가"라는 물음을 "등방인가"라는 물음으로 바꿀 때 쓰입니다.

비퇴화라는 가정은 $b_q(v, w) \ne 0$인 $w$를 얻을 때 쓰이고, 평면을 떼어 낸 뒤 남는 계수가 $0$이 아니라는 것에도 쓰입니다. 퇴화하는 방향의 $v$에는 그런 $w$가 없습니다.

## 증명

:::idea
$q(v) = 0$인 $v$에 대하여 $b_q(v, w) = 1$인 $w$를 잡고, $v$의 배수를 더해 $q(w) = 0$이 되게 고친다. 두 벡터의 합과 차로 값이 $1$과 $-1$인 직교인 기저를 만들고, 그 평면으로 $V$를 쪼갠다.
:::

:::hint
$b_q(v, w) = 1$이고 $q(v) = 0$일 때 $q(w + tv)$를 $t$의 식으로 적어 보라. 이것이 $0$이 되는 $t$는 무엇인가?
:::

:::proof
"쪼개기의 ($n$)"과 "대각화의 ($n$)"은 [[orthogonality-for-a-quadratic-form|이차형식에 관한 직교와 쪼개기]]와 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 번호이다. 동치인 두 공간의 차원이 같다는 것은 [[equivalent-quadratic-forms|이차형식의 동치]]의 (3)의 (i)이다.

**(1)** (i)은 [[quadratic-form-over-a-field-examples|체 위의 이차형식의 예]]의 (1)의 (i)이다. (ii) $\mathsf{q}[1, -1]$은 같은 항목의 (1)의 (ii)에 의해 비퇴화이고 $F$의 모든 원소를 $0$이 아닌 벡터에서의 값으로 갖는다. 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 (2)에 의해, 값은 이차형식의 동치의 (3)의 (iii)에 의해 $q$로 옮겨진다. 값 $0$에서 등방을 얻는다. $cq$는 이차형식의 동치의 (3)의 (iv)와 대각화의 (1)의 (iii)에 의해 $\mathsf{q}[c, -c]$와 동치이므로 (i)과 이차형식의 동치의 (1)에 의해 쌍곡평면이다.

**(3)** (i) $q$가 비퇴화이고 $v \ne 0_V$이므로 $b_q(v, y) \ne 0$인 $y \in V$가 있다. $w = b_q(v, y)^{-1}y$로 두면 $b_q(v, w) = 1$이다.
$$
w' = w - 2^{-1}q(w)v
$$
라 하자. $q(v) = 0$이므로 [[quadratic-form-over-a-field|체 위의 이차형식]]의 (2)에 의해
$$
\begin{aligned}
q(w') &= q(w) - 2 \cdot 2^{-1}q(w)\, b_q(w, v) \\
&= 0
\end{aligned}
$$
이고 $b_q(v, w') = 1 - 2^{-1}q(w)q(v) = 1$이다. 이제
$$
\begin{aligned}
v_1 &= v + 2^{-1}w', \\
v_2 &= v - 2^{-1}w'
\end{aligned}
$$
으로 두면 $q(v) = q(w') = 0$이므로
$$
\begin{aligned}
q(v_1) &= b_q(v, w') = 1, \\
q(v_2) &= -b_q(v, w') = -1
\end{aligned}
$$
이고
$$
\begin{aligned}
&b_q(v_1, v_2) \\
&= q(v) - 2^{-1}b_q(v, w') \\
&\quad + 2^{-1}b_q(w', v) - 2^{-2}q(w') \\
&= 0
\end{aligned}
$$
이다. $c_1v_1 + c_2v_2 = 0_V$이면 $v_1$, $v_2$와의 $b_q$의 값에서 $c_1 = 0$, $-c_2 = 0$을 얻으므로 $v_1, v_2$는 일차독립이다. $W = \operatorname{span}_F(v_1, v_2)$는 $2$차원이고 $v_1, v_2$는 $q|_W$에 관하여 직교인 $W$의 기저이므로, 대각화의 (2)의 (ii)에 의해 $q|_W$는 $\mathsf{q}[1, -1]$과 동치이다. $v = 2^{-1}(v_1 + v_2) \in W$이다. 일차독립인 열의 길이는 차원보다 크지 않으므로([[dimension-over-a-field|체 위의 차원]]의 (5)의 (i)) $n \ge 2$이다.

(ii) $q$가 등방이므로 (i)의 $v$와 $W$가 있다. (1)의 (ii)에 의해 $q|_W$는 비퇴화이므로, $U = \operatorname{Orth}_q(W)$라 하면 쪼개기의 (2)에 의해 $W \cap U = \{0_V\}$, $W + U = V$이고 $\dim_F U = n - 2$이다. $n = 2$이면 $U = \{0_V\}$이고 $W = V$이다. $n \ge 3$이면 쪼개기의 (4)에 의해 $q|_U$는 비퇴화이므로, 대각화의 (2)의 (ii)와 (1)의 (ii)에 의해 $q|_U$와 동치인 $\mathsf{q}[c_3, \dots, c_n]$($c_k \in F^{\times}$)이 있다. 대각화의 (5)의 (i)을 쓴다.

(iii) (i)의 $W$에 대하여 (1)의 (ii)를 $q|_W$에 쓴다. $W$의 $0_V$가 아닌 벡터는 $V$의 $0_V$가 아닌 벡터이다.

**(2)** (가)와 (다)가 같다는 것은 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (5)의 (iv)이다. (가)에서 (나)는 (3)의 (ii)이고, (나)에서 (가)는 (1)의 (ii)이다.
:::

## 예시와 반례

:::example[인수로 쪼개지는 두 변수의 식]
$\mathbb{Q}$에서 $\mathsf{q}[1, -4]$의 행렬식은 $-4$이고 $4 = 2^2$이므로 쌍곡평면입니다. $x_1^2 - 4x_2^2 = (x_1 - 2x_2)(x_1 + 2x_2)$로 쪼개지는 것이 그 까닭을 보여 줍니다. $\mathsf{q}[1, -2]$는 $\mathbb{Q}$에서 $2$가 제곱이 아니므로([[sqrt2-is-irrational|√2는 무리수이다]]) 쌍곡평면이 아니고, $\mathbb{R}$에서는 $2 = (\sqrt{2})^2$([[square-root-exists|제곱근의 존재]]의 (1))이므로 쌍곡평면입니다.
:::

:::example[세 변수에서 떼어 내기]
$\mathbb{Q}$에서 $q = \mathsf{q}[1, 1, -2]$는 $(1, 1, 1)$에서 값이 $0$입니다. (3)의 (ii)에 의해 $q$는 어떤 $\mathsf{q}[1, -1, c]$와 동치입니다. 행렬식을 견주면 $-c = -2s^2$, 곧 $c = 2s^2$인 유리수 $s \ne 0$이 있으므로 $q$는 $\mathsf{q}[1, -1, 2]$와 동치입니다. (3)의 (iii)에 의해 $q$는 모든 유리수를 값으로 갖습니다. 예컨대 $7 = 3^2 + 0^2 - 2 \cdot 1^2$입니다.
:::

:::counterexample[퇴화하면서 등방인 이차형식]
$\mathbb{Q}$에서 $\mathsf{q}[1, 0]$은 $(0, 1)$에서 값이 $0$이므로 등방이지만, 값은 모두 유리수의 제곱이므로 $-1$을 나타내지 않습니다. 비퇴화라는 가정이 없으면 (3)의 (iii)이 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_5$와 $\mathbb{Z}_7$에서 $\mathsf{q}[1, 1]$은 쌍곡평면인가?]
행렬식이 $1$이므로 $-1$이 제곱인지를 봅니다. $\mathbb{Z}_5$에서는 $-1 = 4 = 2^2$이므로 쌍곡평면입니다. $\mathbb{Z}_7$에서는 $-1 = 6$이고 제곱인 원소는 $0, 1, 2, 4$뿐이므로 쌍곡평면이 아니고 비등방입니다.
:::

:::check[$1$차원의 비퇴화 이차형식은 등방일 수 있는가?]
없습니다. (3)의 (i)에 의해 비퇴화이고 등방이면 차원이 $2$ 이상입니다. $\mathsf{q}[a]$에서 직접 보아도 $a \ne 0$이고 $s \ne 0$이면 $as^2 \ne 0$입니다.
:::
