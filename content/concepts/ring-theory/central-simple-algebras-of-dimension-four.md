---
title: 4차원 중심 단순 대수
title_en: Central Simple Algebras of Dimension Four
aliases: [4차원 중심 단순 대수는 사원수 대수이다, central simple algebras of degree two, four-dimensional central simple algebras]
kind: theorem
field: ring-theory
msc: ["16K20"]
level: undergrad
summary: 표수가 2가 아닌 체 위의 4차원 중심 단순 대수는 정확히 사원수 대수이다. 나눗셈대수이면 제곱이 바탕 체에 드는 원소 하나를 잡고, 그것과 부호를 바꾸며 교환하는 둘째 원소를 켤레로 옮긴 원소와의 차로 만든다. 그래서 이런 대수는 노름 형식으로 분류된다.
requires: [field, characteristic-of-a-ring, central-simple-algebra, quaternion-algebra, conjugation-and-reduced-norm, splitting-by-a-finite-extension, matrix-ring-over-a-ring, division-ring, center-and-opposite-ring, minimal-polynomial-in-a-finite-dimensional-algebra, modules-over-a-division-ring, dimension-over-a-field, equivalent-quadratic-forms, isomorphism-of-quaternion-algebras, isotropic-quadratic-form, splitting-criterion-for-quaternion-algebras]
proof: full
sources:
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "5절 Constructive rereading of a proof by Becher, Some results about quaternion algebras, Lemma 5.3 과 증명, p.12"
    checked: original
    note: "(1)의 나눗셈대수인 경우의 증명은 출처의 길이다. 출처는 x 로 켤레를 취하는 사상의 고윳값 −1 의 고유벡터로 y 를 얻는다. 출처의 진술은 \"A central F-algebra A of dimension 4\" 이고, 출처는 p.4 의 용어로 central 을 중심이 F 라는 뜻으로 쓴다. 이 항목은 단순하다는 가정을 적는다. 단순하지 않으면 진술이 거짓이라는 것은 반례 '중심이 바탕 체뿐이어도 단순하지 않으면 사원수 대수가 아니다' 에 있다. 출처의 증명은 x² = a 인 x 의 역원을 쓰는데 행렬대수에서는 a = 0 인 x 가 나올 수 있으므로, 이 항목은 행렬대수를 먼저 떼어 놓는다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Theorem 7.2 a), p.83–84"
    checked: original
    note: "같은 정리이다. 출처도 행렬대수를 먼저 떼어 놓는다. 나눗셈대수에서는 xy + yx 가 중심에 든다는 것을 써서 y 에서 x 의 배수를 빼는 다른 길로 둘째 원소를 만든다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]라 하자. 중심 단순 대수와 중심 나눗셈대수는 [[central-simple-algebra|중심 단순 대수]]의 것, 차수는 [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 것, $\operatorname{Quat}_k(a, b)$와 사원수 대수는 [[quaternion-algebra|체 위의 사원수 대수]]의 것이다. 사원수 대수의 노름 $\operatorname{nrd}$는 [[conjugation-and-reduced-norm|사원수 대수의 켤레와 노름 형식]]의 (3)의 (iii)의 것이고, 이차형식의 동치는 [[equivalent-quadratic-forms|이차형식의 동치]]의 것이다. 다음이 성립한다.

1. (사원수 대수이다) $k$-대수 $A$에 대하여 다음은 서로 동치이다.
   - (가) $A$는 $k$ 위의 $4$차원 중심 단순 대수이다.
   - (나) $A$는 $k$ 위의 중심 단순 대수이고 $\deg A = 2$이다.
   - (다) $A$는 $k$ 위의 사원수 대수이다. 곧 $A \cong \operatorname{Quat}_k(a, b)$인 $a, b \in k^{\times}$가 있다.
2. (둘째 원소 찾기) $D$가 $k$ 위의 $4$차원 중심 나눗셈대수이고 $x \in D$, $x \notin k$, $x^2 \in k$라 하자. $xv \ne vx$인 $v \in D$가 있고, 그런 $v$마다 $y = v - x^{-1}vx$는 $0$이 아니며 $xy = -yx$이고 $y^2 \in k^{\times}$이다. 따라서 $D \cong \operatorname{Quat}_k(x^2, y^2)$이다.
3. (분류) $A$와 $A'$이 $k$ 위의 $4$차원 중심 단순 대수라 하자.
   - (i) $k$-대수로서 $A \cong A'$인 것은 정확히 두 대수의 노름 $\operatorname{nrd}$가 이차형식으로 동치일 때이다.
   - (ii) $A$가 나눗셈환이 아닌 것은 정확히 $A \cong M_{2 \times 2}(k)$일 때이고, 정확히 $\operatorname{nrd}$가 [[isotropic-quadratic-form|등방]]일 때이다.
:::

:::english
Let $k$ be a field of characteristic different from $2$. Central simple algebras, central division algebras, the degree, $\operatorname{Quat}_k(a, b)$ and quaternion algebras are those of the corresponding entries. The norm $\operatorname{nrd}$ of a quaternion algebra is that of (3)(iii) of the entry on conjugation and the norm form, and equivalence is equivalence of quadratic forms. The following hold.

1. (They are quaternion algebras) For a $k$-algebra $A$ the following are equivalent.
   - (a) $A$ is a central simple algebra over $k$ of dimension $4$.
   - (b) $A$ is a central simple algebra over $k$ and $\deg A = 2$.
   - (c) $A$ is a quaternion algebra over $k$. That is, $A \cong \operatorname{Quat}_k(a, b)$ for some $a, b \in k^{\times}$.
2. (Finding the second element) Let $D$ be a central division algebra over $k$ of dimension $4$ and let $x \in D$, $x \notin k$, $x^2 \in k$. There is $v \in D$ with $xv \ne vx$, and for every such $v$ the element $y = v - x^{-1}vx$ is nonzero, $xy = -yx$ and $y^2 \in k^{\times}$. Hence $D \cong \operatorname{Quat}_k(x^2, y^2)$.
3. (Classification) Let $A$ and $A'$ be central simple algebras over $k$ of dimension $4$.
   - (i) $A \cong A'$ as $k$-algebras exactly when the norms $\operatorname{nrd}$ of the two algebras are equivalent as quadratic forms.
   - (ii) $A$ is not a division ring exactly when $A \cong M_{2 \times 2}(k)$, and exactly when $\operatorname{nrd}$ is isotropic.
:::

## 직관

사원수 대수는 곱셈표를 적어서 만든 특별한 대수였습니다. 이 정리는 그것이 사실은 특별하지 않다고 합니다. 중심이 바탕 체뿐이고 단순한 $4$차원 대수라면, 곱셈을 어떻게 만들었든 알맞은 기저에서 사원수 대수의 곱셈표가 나옵니다.

$4$는 $1$ 다음으로 작은 중심 단순 대수의 차원입니다. 차원은 언제나 제곱수이기 때문입니다. 그래서 이 정리는 가환이 아닌 가장 작은 중심 단순 대수를 모두 찾은 것입니다.

둘째 원소 $y$를 만드는 방법은 함수에서 홀수 부분을 뽑아내는 것과 비슷합니다. $v$를 $x^{-1}vx$로 보내는 사상은 두 번 하면 제자리로 돌아옵니다. $x^2$이 중심에 있기 때문입니다. 그러면 $v - x^{-1}vx$는 이 사상에서 부호가 바뀌고, 그것이 바로 $xy = -yx$입니다.

## 증명

:::idea
행렬대수는 $\operatorname{Quat}_k(1, 1)$이므로 나눗셈대수만 보면 된다. 완전제곱으로 $x^2 \in k$인 $x$를 얻고, $x$와 교환하지 않는 $v$에서 $y = v - x^{-1}vx$를 만든다. $y^2$이 기저의 원소 모두와 교환하므로 중심 $k$에 든다.
:::

:::hint
$D$에서 $k$에 들지 않는 원소 $z$를 잡으면 $k[z]$는 체이다. $D$를 $k[z]$ 위의 벡터공간으로 보면 그 차원은 얼마일 수 있는가?
:::

:::hint
$1, x$의 일차결합은 모두 $x$와 교환한다. $y$는 그런가?
:::

:::proof
**2의 증명.** $x \notin k = Z(D)$이므로 $xv \ne vx$인 $v \in D$가 있다. 그런 $v$를 하나 잡고 $y = v - x^{-1}vx$라 하자. $x \ne 0$이므로 $x^{-1}$이 있다. $y = 0$이면 $xv = vx$이므로 $y \ne 0$이다. $x^2 \in k$는 중심에 속하므로
$$
\begin{aligned}
x^{-1}yx &= x^{-1}vx - x^{-2}vx^2 \\
&= x^{-1}vx - v = -y
\end{aligned}
$$
이고, 왼쪽에 $x$를 곱하면 $yx = -xy$이다.

$L = \{\alpha + \beta x : \alpha, \beta \in k\}$라 하자. $x^2 \in k$이므로 $L$은 $D$의 부분대수이고, [[division-ring|나눗셈환]]의 (4)에 의해 나눗셈환이다. $L$의 원소는 모두 $x$와 교환한다. $xy - yx = 2xy$이고 $D$는 나눗셈환이며 $2$, $x$, $y$가 모두 $0$이 아니므로 $xy \ne yx$이다. 따라서 $y \notin L$이다. $\lambda, \mu \in L$이고 $\lambda + \mu y = 0$이라 하자. $\mu \ne 0$이면 $y = -\mu^{-1}\lambda \in L$이 되어 모순이므로 $\mu = 0$이고 $\lambda = 0$이다. $x \notin k$이므로 $1, x$는 $k$ 위에서 일차독립이고, 따라서 $1, x, y, xy$도 일차독립이다. $\dim_k D = 4$이므로 [[dimension-over-a-field|체 위의 차원]]에 의해 이 넷은 $D$의 기저이다.

$y^2x = y(yx) = -y(xy) = -(yx)y = xy^2$이므로 $y^2$은 $x$와 교환하고, $y$와도 교환한다. 그러므로 $y^2$은 기저 $1, x, y, xy$의 원소 모두와 교환하고 $y^2 \in Z(D) = k$이다. $y \ne 0$이고 $D$는 나눗셈환이므로 $y^2 \ne 0$이다. 같은 까닭으로 $x^2 \ne 0$이다. $D$는 $4$차원이므로 체 위의 사원수 대수의 (2)의 (ii)에 의해 $D \cong \operatorname{Quat}_k(x^2, y^2)$이다.

**1의 증명.** $\dim_k A = (\deg A)^2$이므로 (가)와 (나)는 같다. (다)⇒(가)는 체 위의 사원수 대수의 (1), (3)과 중심 단순 대수의 (2)의 (i)이다.

(가)⇒(다). 중심 단순 대수의 (1)에 의해 자연수 $n$과 중심 나눗셈대수 $D$가 있어 $A \cong M_{n \times n}(D)$이고 $4 = n^2 \dim_k D$이다. 따라서 $n = 2$이고 $\dim_k D = 1$이거나, $n = 1$이고 $\dim_k D = 4$이다. 앞의 경우에는 $D = k$이고, 체 위의 사원수 대수의 (4)의 (iii)에 의해 $A \cong M_{2 \times 2}(k) \cong \operatorname{Quat}_k(1, 1)$이다.

뒤의 경우에는 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (1)에 의해 $A \cong D$이다. $\dim_k D > 1$이므로 $z \in D$, $z \notin k$인 $z$가 있다. [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 (3)과 (5)에 의해 $k[z]$는 체이고 $\dim_k k[z] = \deg m_z$이다. $D$는 왼쪽 곱셈으로 $k[z]$ 위의 벡터공간이고 $k$ 위에서 유한차원이므로, [[modules-over-a-division-ring|나눗셈환 위의 가군]]의 (4)의 (ii)에 의해 $\deg m_z$는 $\dim_k D = 4$를 나눈다. $z \notin k$이므로 $\deg m_z \ne 1$이다. $\deg m_z = 4$이면 $D = k[z]$가 가환환이 되어 $Z(D) = D \ne k$이므로 모순이다. 따라서 $\deg m_z = 2$이고, $z^2 + \alpha z + \beta = 0$인 $\alpha, \beta \in k$가 있다. $2 \ne 0$이므로 $x = z + 2^{-1}\alpha$로 둘 수 있고
$$
x^2 = 2^{-2}\alpha^2 - \beta \in k
$$
이다. $z \notin k$이므로 $x \notin k$이다. (2)에 의해 $D$는 사원수 대수이다.

**3의 증명.** (1)에 의해 $A$와 $A'$은 사원수 대수이고, $A \cong \operatorname{Quat}_k(a, b)$, $A' \cong \operatorname{Quat}_k(a', b')$이라 하자. 사원수 대수의 켤레와 노름 형식의 (3)의 (iii)에 의해 $A$와 $A'$의 노름은 두 사원수 대수의 노름 형식과 동치이다. (i)은 [[isomorphism-of-quaternion-algebras|사원수 대수의 동형과 이차형식의 동치]]의 (1)이고, (ii)는 [[splitting-criterion-for-quaternion-algebras|사원수 대수가 행렬대수일 조건]]의 (1)이다.
:::

## 예시와 반례

:::example[둘째 원소를 만드는 계산]
$D = \operatorname{Quat}_{\mathbb{Q}}(-1, -1)$에서 $x = i + j$를 잡으면 $x^2 = -2$입니다. $v = i$는 $x$와 교환하지 않습니다. $x^{-1} = -\frac{1}{2}(i + j)$이고 $ix = -1 + l$이므로
$$
\begin{aligned}
x^{-1}ix &= -\tfrac{1}{2}(i + j)(-1 + l) \\
&= -\tfrac{1}{2}(-i - j - j + i) = j
\end{aligned}
$$
입니다. 따라서 $y = i - j$이고 $y^2 = -2$이며 $xy = -2l = -yx$입니다. (2)에 의해 $D \cong \operatorname{Quat}_{\mathbb{Q}}(-2, -2)$입니다.
:::

:::counterexample[중심이 바탕 체뿐이어도 단순하지 않으면 사원수 대수가 아니다]
$k$의 원소 $\alpha, \beta, \gamma, \delta$에 대하여
$$
\begin{pmatrix} \alpha & \gamma & \delta \\ 0 & \beta & 0 \\ 0 & 0 & \beta \end{pmatrix}
$$
꼴의 행렬 전체 $B$는 $M_{3 \times 3}(k)$의 $4$차원 부분대수입니다. $E_{1,1}$과 교환하는 원소는 $\gamma = \delta = 0$이고, 거기에 $E_{1,2}$와도 교환하면 $\alpha = \beta$입니다. 따라서 $Z(B) = k$입니다. 그런데 $\alpha = \beta = 0$인 행렬 전체는 $0$도 $B$도 아닌 양쪽 아이디얼이므로 $B$는 단순환이 아니고 사원수 대수도 아닙니다. (1)의 (가)에서 "단순"을 뺄 수 없습니다.
:::

:::counterexample[단순하지만 중심이 더 큰 4차원 대수]
$\mathbb{Q}(\sqrt{2}, \sqrt{3})$은 $\mathbb{Q}$ 위의 $4$차원 대수이고 체이므로 단순환입니다. 그러나 가환환이므로 중심이 자기 자신이고, 중심이 $\mathbb{Q}$인 사원수 대수와 동형이 아닙니다. (1)의 (가)에서 "중심"도 뺄 수 없습니다.
:::

## 확인 질문

:::check[$x \in D$, $x \notin k$, $x^2 \in k$인 $x$를 아무렇게나 골라도 되는가?]
됩니다. (2)는 그런 $x$마다 $D \cong \operatorname{Quat}_k(x^2, y^2)$인 $y$를 줍니다. 순사원수는 모두 이런 원소이므로, 노름 형식을 순사원수로 제한한 것이 나타내는 값 $e$마다 $-e$를 첫 계수로 쓸 수 있습니다.
:::

:::check[이 정리는 행렬대수에서 $x^2 = 0$인 $x$를 만나면 어떻게 되는가?]
$E_{1,2}$처럼 $k$에 들지 않고 제곱이 $0$인 원소에는 역원이 없으므로 $x^{-1}vx$를 쓸 수 없습니다. 그래서 증명은 행렬대수를 먼저 떼어 놓고 나눗셈대수에서만 $x$를 고릅니다.
:::
