---
title: 좌표를 기울여 모닉으로 만들기
title_en: Tilting Coordinates to Make a Polynomial Monic
aliases: [좌표 기울이기, 좌표를 기울여 모닉으로 만들기, 기울이기 보조정리, tilting of axes lemma, linear change of coordinates]
kind: lemma
field: ring-theory
msc: ["13", "14"]
level: undergrad
summary: 앞의 부정원마다 마지막 부정원의 상수배를 더하는 좌표 바꾸기가 다항식환의 자기동형이고 공통 영점을 전단사로 옮긴다는 것, 무한체 위에서는 상수를 알맞게 잡아 영이 아닌 다항식을 상수배만 빼고 마지막 부정원에 대하여 모닉으로 만들 수 있다는 것을 증명한다. 유한체에서는 이 방법이 통하지 않는 다항식이 있음을 보인다.
requires: [set, function, injective-surjective-bijective, inverse-function, function-composition, finite-set, prime-number, divisibility, integers-modulo-n, ring, ring-homomorphism, field, ideal, ideal-generated-by-finitely-many-elements, finite-products-in-a-commutative-ring, characteristic-of-a-ring, binomial-theorem, fermats-little-theorem, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, total-degree-and-homogeneous-polynomials, polynomials-vanishing-everywhere-in-several-variables, algebraic-set]
proof: full
sources:
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.9 Lemma (Tilting of Axes Lemma) 와 증명 (p.10)"
    checked: original
    note: "출처는 상수가 아닌 f 를 새 부정원 Y_i = X_i − a_iX_n 으로 고쳐 써서 X_n 의 가장 높은 거듭제곱의 계수가 f_d(a₁, …, a_{n−1}, 1) 이 되게 하고, 무한체에서 이 값이 0 이 아닌 a 를 잡는다. 이 항목은 f 에 X_i + λ_iX_n 을 대입한 다항식으로 적었고(출처의 a 가 이 항목의 λ), 공통 영점이 전단사로 옮겨진다는 (2)를 함께 진술한다. 출처는 아무 체에서 Y_i = X_i − X_n^{γ_i} 꼴의 좌표 바꾸기가 같은 일을 한다는 것도 보인다. 이 항목은 일차식을 더하는 꼴만 다루고, 그 꼴이 유한체에서 실패하는 예를 (5)에 둔다."
  - ref: stevens-early-proofs-nullstellensatz
    loc: "4 Kronecker's elimination theory, 둘째 문단 (p.14), Example 4.3 뒤의 문단 (p.16)"
    checked: original
    note: "14쪽은 차수가 l 인 다항식에 x₁^l 이 0 이 아닌 계수로 나타나는 것을 'regular in x₁' 이라 하고, 그렇지 않은 경우는 일반적인 일차 좌표 변환으로 피할 수 있다고 적는다. 이 항목의 (3)이 하는 일이다. 16쪽은 소거를 거듭하려면 변수가 'general'이어야 하고 뇌터는 미정 계수의 행렬로 변수를 바꾼다고 설명한다. 이 항목은 미정 계수 대신 체의 원소 λ 를 잡는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$F$가 [[field|체]]이고 $n$이 자연수이며 $P = F[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 대입한 값과 다항식에 다항식을 대입한 것은 [[substitution-in-several-variables|여러 변수의 대입 준동형]], 전체 차수 $\operatorname{tdeg}$와 동차 부분 $f_{(d)}$는 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]], $\deg_n$과 "$X_n$에 대하여 모닉"은 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6), 공통 영점 $\mathbf{Z}$는 [[algebraic-set|대수적 집합]]의 것이다.

$\lambda \in F^{n-1}$이라 하자. $f \in P$와 $b \in F^n$에 대하여
$$
\begin{aligned}
&\operatorname{tilt}_\lambda(f) \\
&\quad = f(X_1 + \lambda_1X_n, \dots, \\
&\qquad\quad X_{n-1} + \lambda_{n-1}X_n,\ X_n), \\
&\operatorname{shear}_\lambda(b) \\
&\quad = (b_1 + \lambda_1b_n, \dots, \\
&\qquad\quad b_{n-1} + \lambda_{n-1}b_n,\ b_n)
\end{aligned}
$$
으로 쓴다. 앞의 것은 $P$의 원소이고 뒤의 것은 $F^n$의 원소이다. $-\lambda$는 $i$번째 항이 $-\lambda_i$인 열이다. 다음이 성립한다. 아래에서 $f \in P$이고 $I$는 $P$의 [[ideal|아이디얼]]이다.

1. (되돌릴 수 있다) 함수 $\operatorname{tilt}_\lambda : P \to P$는 $1$을 $1$로 보내는 [[ring-homomorphism|환 동형사상]]이고 그 역함수는 $\operatorname{tilt}_{-\lambda}$이다. 모든 상수 다항식과 $X_n$은 그대로 둔다. 함수 $\operatorname{shear}_\lambda : F^n \to F^n$은 전단사이고 그 역함수는 $\operatorname{shear}_{-\lambda}$이다.
2. (값과 영점) $b \in F^n$이면 $\operatorname{tilt}_\lambda(f)(b) = f(\operatorname{shear}_\lambda(b))$이다. 상 $\operatorname{tilt}_\lambda(I)$는 $P$의 아이디얼이고, 이것이 진아이디얼인 것은 정확히 $I$가 진아이디얼일 때이다. $b \in \mathbf{Z}(\operatorname{tilt}_\lambda(I))$인 것은 정확히 $\operatorname{shear}_\lambda(b) \in \mathbf{Z}(I)$일 때이다. 따라서 $\mathbf{Z}(I) \ne \emptyset$인 것은 정확히 $\mathbf{Z}(\operatorname{tilt}_\lambda(I)) \ne \emptyset$일 때이다.
3. (마지막 부정원의 가장 높은 거듭제곱) $f \ne 0$이고 $D = \operatorname{tdeg} f$라 하자.
   $$
   c = f_{(D)}(\lambda_1, \dots, \lambda_{n-1}, 1) \in F
   $$
   라 하면, $\operatorname{tilt}_\lambda(f)$에서 $X_n^D$의 계수는 $c$이고, 받침의 다른 모든 원소 $\alpha$에서 $\alpha_n < D$이다. 따라서 $c \ne 0$이면 $c^{-1}\operatorname{tilt}_\lambda(f)$는 $X_n$에 대하여 모닉이고 $X_n$에 대한 차수가 $D$이다.
4. (무한체) $F$가 [[finite-set|무한집합]]이고 $f \ne 0$이면, (3)의 $c$가 $0$이 아닌 $\lambda \in F^{n-1}$이 있다. $f$가 상수 다항식이 아니면 $D \ge 1$이다.
5. (유한체) $p$가 소수이고 $F = \mathbb{Z}_p$이고 $n \ge 2$이며 $f = X_1^p - X_1X_n^{p-1}$이라 하자. 그러면 모든 $\lambda \in F^{n-1}$에서 $\operatorname{tilt}_\lambda(f) = f$이고, $f$의 $0$이 아닌 상수배는 어느 것도 $X_n$에 대하여 모닉이 아니다. 따라서 (4)에서 $F$가 무한집합이라는 가정을 뺄 수 없다.
:::

:::english
Let $F$ be a field, let $n$ be a positive integer, and let $P = F[X_1, \dots, X_n]$ be the polynomial ring in several variables. Values and the substitution of polynomials into polynomials are those of the item on substitution in several variables; the total degree $\operatorname{tdeg}$ and the homogeneous components $f_{(d)}$ are those of the item on total degree and homogeneous polynomials; $\deg_n$ and "monic in $X_n$" are those of (6) of the item on separating one indeterminate; and the sets of common zeros $\mathbf{Z}$ are those of the item on algebraic sets.

Let $\lambda \in F^{n-1}$. For $f \in P$ and $b \in F^n$ we write
$$
\begin{aligned}
&\operatorname{tilt}_\lambda(f) \\
&\quad = f(X_1 + \lambda_1X_n, \dots, \\
&\qquad\quad X_{n-1} + \lambda_{n-1}X_n,\ X_n), \\
&\operatorname{shear}_\lambda(b) \\
&\quad = (b_1 + \lambda_1b_n, \dots, \\
&\qquad\quad b_{n-1} + \lambda_{n-1}b_n,\ b_n).
\end{aligned}
$$
The former is an element of $P$ and the latter is an element of $F^n$. The sequence whose $i$-th term is $-\lambda_i$ is written $-\lambda$. The following hold. Below, $f \in P$ and $I$ is an ideal of $P$.

1. (It can be undone) The function $\operatorname{tilt}_\lambda : P \to P$ is a ring isomorphism sending $1$ to $1$, and its inverse is $\operatorname{tilt}_{-\lambda}$. It fixes all constant polynomials and $X_n$. The function $\operatorname{shear}_\lambda : F^n \to F^n$ is bijective, and its inverse is $\operatorname{shear}_{-\lambda}$.
2. (Values and zeros) If $b \in F^n$, then $\operatorname{tilt}_\lambda(f)(b) = f(\operatorname{shear}_\lambda(b))$. The image $\operatorname{tilt}_\lambda(I)$ is an ideal of $P$, and it is a proper ideal if and only if $I$ is a proper ideal. We have $b \in \mathbf{Z}(\operatorname{tilt}_\lambda(I))$ if and only if $\operatorname{shear}_\lambda(b) \in \mathbf{Z}(I)$. Hence $\mathbf{Z}(I) \ne \emptyset$ if and only if $\mathbf{Z}(\operatorname{tilt}_\lambda(I)) \ne \emptyset$.
3. (The highest power of the last indeterminate) Let $f \ne 0$ and $D = \operatorname{tdeg} f$. Put
   $$
   c = f_{(D)}(\lambda_1, \dots, \lambda_{n-1}, 1) \in F.
   $$
   Then the coefficient of $X_n^D$ in $\operatorname{tilt}_\lambda(f)$ is $c$, and $\alpha_n < D$ for every other element $\alpha$ of the support. Hence, if $c \ne 0$, then $c^{-1}\operatorname{tilt}_\lambda(f)$ is monic in $X_n$ and its degree in $X_n$ is $D$.
4. (Infinite fields) If $F$ is an infinite set and $f \ne 0$, there is $\lambda \in F^{n-1}$ for which the $c$ of (3) is not $0$. If $f$ is not a constant polynomial, then $D \ge 1$.
5. (Finite fields) Let $p$ be a prime, $F = \mathbb{Z}_p$, $n \ge 2$ and $f = X_1^p - X_1X_n^{p-1}$. Then $\operatorname{tilt}_\lambda(f) = f$ for all $\lambda \in F^{n-1}$, and no nonzero constant multiple of $f$ is monic in $X_n$. Hence the assumption in (4) that $F$ is infinite cannot be dropped.
:::

## 직관

$XY - 1$은 $Y$에 대하여 모닉이 아닙니다. $Y$에 $X$가 곱해져 있기 때문입니다. $X$ 자리에 $X + Y$를 넣으면 $(X + Y)Y - 1 = Y^2 + XY - 1$이 되어 $Y^2$의 계수가 $1$입니다. 평면에서 보면 쌍곡선 $xy = 1$을 비스듬히 민 것입니다. 원래 쌍곡선에서는 세로 직선 $x = 0$이 곡선을 만나지 않았지만, 민 뒤에는 어느 세로 직선 $x = a$를 잡아도 $Y$에 대한 이차방정식 $Y^2 + aY - 1 = 0$이 남습니다. 앞뒤로 겹쳐 하나로 보이던 두 기둥을 옆으로 한 걸음 비켜서서 다시 보는 것과 같습니다.

얼마나 기울일지는 가장 높은 동차 부분이 정합니다. $f_{(D)}$의 $X_n$ 자리에 $1$을 넣은 다항식이 $\lambda$에서 $0$만 아니면 됩니다. $F$가 무한집합이면 그런 $\lambda$가 있습니다. 유한체에서는 후보가 유한 개라 모든 후보에서 $0$이 되는 다항식이 있을 수 있습니다.

## 증명

:::idea
전체 차수가 $d$인 동차 부분은 기울인 뒤에도 $d$차 동차이다. 따라서 $X_n^D$이 나올 수 있는 곳은 $D$차 동차 부분뿐이고, 그 계수는 점 $(0, \dots, 0, 1)$에서의 값으로 읽을 수 있다.
:::

:::hint
$D$차 동차다항식 $H$에 $(0, \dots, 0, 1)$을 대입하면 어떤 항이 남나요? $H = \operatorname{tilt}_\lambda(f_{(D)})$일 때 이 값을 (2)로 계산해 보세요.
:::

:::proof
"대입의 (k)"는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (k), "전체 차수의 (k)"는 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (k)이다.

**1의 증명.** 대입의 (8)의 (i)에 의해 $\operatorname{tilt}_\lambda$는 $1$을 $1$로 보내는 환 준동형이고, 상수 다항식을 그대로 두며, $i \le n - 1$일 때 $X_i$를 $X_i + \lambda_iX_n$으로, $X_n$을 $X_n$으로 보낸다. $\operatorname{tilt}_{-\lambda} \circ \operatorname{tilt}_\lambda$는 상수 다항식과 $X_n$을 그대로 두고, $X_i$를 $(X_i - \lambda_iX_n) + \lambda_iX_n = X_i$로 보낸다. 항등함수도 그런 준동형이므로 대입의 (6)에 의해 둘은 같다. $\lambda$ 대신 $-\lambda$를 넣으면 반대 순서의 합성도 항등함수이다. 그러므로 $\operatorname{tilt}_\lambda$는 전단사이고 역함수가 $\operatorname{tilt}_{-\lambda}$이다([[inverse-function|역함수]]). $\operatorname{shear}_{-\lambda}(\operatorname{shear}_\lambda(b))$의 $i$번째 항은 $(b_i + \lambda_ib_n) - \lambda_ib_n = b_i$이고 $n$번째 항은 $b_n$이다. 반대 순서도 $-\lambda$를 넣으면 나온다.

**2의 증명.** 첫 등식은 대입의 (8)의 (ii)이다. $\operatorname{tilt}_\lambda : P \to P$는 전사인 환 준동형이므로 상 $\operatorname{tilt}_\lambda(I)$는 아이디얼이고([[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (6)의 (i)), 전단사이므로 $\operatorname{tilt}_\lambda(I) = P$인 것은 정확히 $I = P$일 때이다. 첫 등식에 의해 "모든 $f \in I$에서 $\operatorname{tilt}_\lambda(f)(b) = 0$"과 "모든 $f \in I$에서 $f(\operatorname{shear}_\lambda(b)) = 0$"은 같은 말이다. 마지막 문장은 $\operatorname{shear}_\lambda$가 전단사라는 것에서 나온다.

**3의 증명.** 먼저 $u$가 $d$차 동차다항식이면 $\operatorname{tilt}_\lambda(u)$도 $d$차 동차다항식임을 보인다. $X_i + \lambda_iX_n$과 $X_n$은 $1$차 동차다항식이므로, $\alpha \in \operatorname{supp} u$이면 $\operatorname{tilt}_\lambda(X^\alpha)$는 $1$차 동차다항식 $|\alpha| = d$개의 곱이고 $d$차 동차다항식이다(전체 차수의 (2)). $\operatorname{tilt}_\lambda(u)$는 이런 것의 상수배를 더한 것이므로 $d$차 동차다항식이다.

$f = \sum_{d=0}^{D} f_{(d)}$이므로(전체 차수의 (1)) $\operatorname{tilt}_\lambda(f) = \sum_{d=0}^{D} \operatorname{tilt}_\lambda(f_{(d)})$이고, 각 항은 $d$차 동차다항식이다. 그러므로 $\operatorname{tilt}_\lambda(f)$의 받침의 모든 원소 $\alpha$에서 $|\alpha| \le D$이고, 특히 $\alpha_n \le D$이다. $\alpha_n = D$이면 $|\alpha| \le D$에 의해 다른 성분은 모두 $0$이므로 $X^\alpha = X_n^D$이다.

$H = \operatorname{tilt}_\lambda(f_{(D)})$라 하자. 전체 차수의 (1)에 의해 $H$는 $\operatorname{tilt}_\lambda(f)$의 $D$차 동차 부분이고, $X_n^D$의 전체 차수가 $D$이므로 두 다항식에서 $X_n^D$의 계수는 같다. $b = (0, \dots, 0, 1) \in F^n$에서의 $X^\alpha$의 값은, $n$번째가 아닌 성분이 모두 $0$이면 $1$이고 아니면 $0$이다. $H$는 $D$차 동차이므로 $H(b)$는 $H$에서의 $X_n^D$의 계수이다. (2)에 의해 $H(b) = f_{(D)}(\operatorname{shear}_\lambda(b))$이고, $\operatorname{shear}_\lambda(b) = (\lambda_1, \dots, \lambda_{n-1}, 1)$이므로 이 계수는 $c$이다.

$c \ne 0$이면 $c^{-1}\operatorname{tilt}_\lambda(f)$는 받침이 $\operatorname{tilt}_\lambda(f)$와 같고([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (6)의 (ii)) $X_n^D$의 계수가 $1$이다. 모닉의 정의가 그대로 확인된다.

**4의 증명.** 전체 차수의 (1)에 의해 $f_{(D)} \ne 0$이다. $h = f_{(D)}(X_1, \dots, X_{n-1}, 1) \in F[X_1, \dots, X_{n-1}]$이라 하면 전체 차수의 (5)의 (ii)에 의해 $h \ne 0$이고, 모든 $\lambda \in F^{n-1}$에서 $h(\lambda) = f_{(D)}(\lambda_1, \dots, \lambda_{n-1}, 1)$이다. 체는 정역이고 $F$가 무한집합이므로 [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)에 의해 $h(\lambda) \ne 0$인 $\lambda$가 있다. 둘째 문장은 전체 차수의 (3)의 (i)이다.

**5의 증명.** $F = \mathbb{Z}_p$는 체이고 $P$의 [[characteristic-of-a-ring|표수]]는 $p$이다($P$에서 $1$의 정수배 $q \cdot 1$은 상수 다항식 $[q]$이므로 이것이 $0$인 것은 정확히 $p \mid q$일 때이다). $\mu = \lambda_1$이라 하면 [[binomial-theorem|이항정리]]의 (2)와 $\mu^p = \mu$([[fermats-little-theorem|페르마의 소정리]])에 의해
$$
\begin{aligned}
&\operatorname{tilt}_\lambda(f) \\
&\quad = (X_1 + \mu X_n)^p \\
&\qquad - (X_1 + \mu X_n)X_n^{p-1} \\
&\quad = X_1^p + \mu X_n^p \\
&\qquad - X_1X_n^{p-1} - \mu X_n^p \\
&\quad = f
\end{aligned}
$$
이다. $f$의 받침은 $X_1^p$과 $X_1X_n^{p-1}$의 지수 벡터 둘이다. $p - 1 \ge 1$이므로 $\deg_n f = p - 1$이고, $X_n^{p-1}$의 계수는 $0$이다. 상수배를 해도 $0$이므로 모닉이 아니다. (4)의 결론이 $f$에 대하여 성립한다면 (3)에 의해 $c^{-1}\operatorname{tilt}_\lambda(f) = c^{-1}f$가 $X_n$에 대하여 모닉이어야 하므로 모순이다.
:::

## 예시와 반례

:::example[쌍곡선의 방정식 기울이기]
$F = \mathbb{R}$, $f = XY - 1$이면 $D = 2$, $f_{(2)} = XY$이고 $c = \lambda_1 \cdot 1 = \lambda_1$입니다. $\lambda_1 = 1$이면 $\operatorname{tilt}_\lambda(f) = (X + Y)Y - 1 = Y^2 + XY - 1$은 $Y$에 대하여 모닉입니다. $(0, 1)$은 이 다항식의 영점이고 $\operatorname{shear}_\lambda(0, 1) = (0 + 1, 1) = (1, 1)$은 $XY - 1$의 영점입니다. $\lambda_1 = 0$이면 아무것도 바뀌지 않고 $c = 0$입니다.
:::

:::counterexample[무한체에서도 피해야 하는 $\lambda$]
$F = \mathbb{R}$, $f = X^2 - Y^2 + X$이면 $c = \lambda_1^2 - 1$입니다. $\lambda_1 = 1$로 기울이면 $(X + Y)^2 - Y^2 + X + Y = X^2 + 2XY + X + Y$이고, $Y$에 대한 차수가 $1$로 내려가며 $Y$에 $2X + 1$이 곱해져 있습니다. $\lambda_1 = 2$이면 $c = 3$이고 $\operatorname{tilt}_\lambda(f) = X^2 + 4XY + 3Y^2 + X + 2Y$입니다. $\frac{1}{3}$을 곱하면 $Y$에 대하여 모닉입니다.
:::

## 확인 질문

:::check[$n = 1$이면 $\operatorname{tilt}_\lambda$와 (3)은 무엇이 되는가?]
$\lambda$는 빈 열이고 $\operatorname{tilt}_\lambda$와 $\operatorname{shear}_\lambda$는 항등함수입니다. $f \ne 0$이면 $f_{(D)}$는 최고차항 $cX_1^D$이고 $f_{(D)}$에 $1$을 넣은 값은 최고차계수 $c$입니다. (3)은 $0$이 아닌 한 변수 다항식을 최고차계수로 나누면 모닉이 된다는 말입니다.
:::

:::check[$f = X^2Y + X - 3 \in \mathbb{Q}[X, Y]$를 $Y$에 대하여 모닉으로 만드는 $\lambda_1$을 하나 찾고 기울인 다항식을 쓰면?]
$f_{(3)} = X^2Y$이므로 $c = \lambda_1^2$이고 $\lambda_1 = 1$이면 됩니다. $\operatorname{tilt}_\lambda(f) = (X + Y)^2Y + X + Y - 3 = Y^3 + 2XY^2 + X^2Y + X + Y - 3$입니다.
:::
