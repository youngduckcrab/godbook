---
title: 종결식은 곱하기 사상의 행렬식이다
title_en: The Resultant as the Determinant of Multiplication
aliases: [나머지로 만든 행렬, 곱하기 사상의 행렬식, 종결식과 나머지, determinant of multiplication map]
kind: theorem
field: ring-theory
msc: ["13P15", "12D05", "15A15"]
level: undergrad
proof: full
summary: f 가 차수 m 의 모닉 다항식이면, 실베스터 행렬의 행렬식은 g 의 배수들을 f 로 나눈 나머지를 행으로 적은 작은 행렬의 행렬식과 같다. 그래서 종결식은 g 의 형식적 차수에 상관없고, 체 위에서는 f 로 나눈 몫환에서 g 를 곱하는 선형사상의 행렬식이다. 이 작은 행렬의 행이 f 와 g 로 생성한 아이디얼을 알려 준다는 것도 증명한다.
requires: [function, mathematical-induction, ring, ring-homomorphism, field, ideal, ideal-generated-by-finitely-many-elements, quotient-ring, finite-sums-in-a-ring, polynomial-ring, degree-of-a-polynomial, division-algorithm-for-polynomials, evaluation-homomorphism, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-of-quotient-of-polynomial-ring, matrix-over-a-ring, matrix-product-over-a-ring, matrix-in-bases-over-a-field, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, determinant-over-a-field, minor-ideals-are-invariant, sylvester-matrix-and-resultant]
sources:
  - ref: mathlib4-polynomial-discriminant
    loc: "Mathlib/RingTheory/Polynomial/Resultant/Basic.lean:234 (resultant_add_mul_right), 340 (resultant_add_right_deg), 368–369 (resultant_one_right), 372 (resultant_X_sub_C_left), 681–683 (resultant_X_pow_right), 803–823 (sylvesterMap, toMatrix_sylvesterMap)"
    checked: original
    note: "출처는 f 에 p 를 곱해 g 에 더해도 종결식이 같다는 것(resultant_add_mul_right)과, g 의 형식적 차수를 k 만큼 크게 잡으면 종결식에 f 의 m차 계수의 k제곱이 곱해진다는 것(resultant_add_right_deg)을 증명한다. f 가 모닉이면 뒤의 것은 (1)에서 값이 n 에 상관없다는 것과 같은 말이다. X − r 과 g 의 종결식이 g(r) 이라는 정리(resultant_X_sub_C_left)는 g 를 X − r 로 나눈 나머지로 바꾸어 증명하며, (1)에서 m = 1 인 경우이다. 출처의 sylvesterMap 은 두 다항식 p, q 에 fq + gp 를 대응시키는 선형사상이고 실베스터 행렬이 그 행렬임을 보인다. 예시 'X 를 곱하는 사상'의 종결식은 resultant_X_pow_right 에서, 반례 'f 가 모닉이 아니면 형식적 차수가 값을 바꾸는 예'의 두 값은 1 과의 종결식이 f 의 m차 계수의 n제곱이라는 resultant_one_right 에서도 나온다. 이 항목은 실베스터 행렬의 크기 m + n 대신 크기 m 의 행렬을 쓰고, 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$R$가 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $m \ge 1$이며 $f \in R[X]$가 차수가 $m$인 모닉 다항식이라 하자. 다항식환과 계수, 차수와 모닉은 [[polynomial-ring|다항식환]]과 [[degree-of-a-polynomial|다항식의 차수]]의 것이고, 나눈 나머지는 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (1)의 것이며, 계수 행 $\mathsf{c}_m$, 형식적 차수, 종결식 $\mathfrak{R}_{m,n}$은 [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]의 것이다. 행렬과 그 곱, 행렬식은 [[matrix-over-a-ring|환 위의 행렬]], [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다.

**나머지로 만든 행렬.** $g \in R[X]$라 하자. $1 \le i \le m$마다 $X^{m-i}g$를 $f$로 나눈 나머지를 $r_i$라 하면 $r_i$는 $0$이거나 차수가 $m - 1$ 이하이다. $i$번째 행이 $\mathsf{c}_m(r_i)$인 $M_{m \times m}(R)$의 원소를 $\operatorname{Rem}_f(g)$로 쓴다. 곧 $(i, l)$ 성분은 $\operatorname{coef}_{m-l}(r_i)$이고, 위에서부터 $X^{m-1}g, \dots, Xg, g$의 나머지를 적은 행렬이다.

다음이 성립한다. $g, g' \in R[X]$이고 $c \in R$이다.

1. (종결식) $n \ge 0$이고 $g$가 $0$이거나 차수가 $n$ 이하이면
   $$
   \mathfrak{R}_{m,n}(f, g) = \det \operatorname{Rem}_f(g)
   $$
   이다. 특히 이 값은 그런 $n$을 어떻게 잡아도 같다.
2. (행의 일차결합)
   - (i) $u \in R[X]$가 $0$이거나 차수가 $m - 1$ 이하이면 $ug$를 $f$로 나눈 나머지는 $\sum_{i=1}^{m} \operatorname{coef}_{m-i}(u)\, r_i$이다.
   - (ii) $h \in R[X]$가 $0$이거나 차수가 $m - 1$ 이하라 하자. $h \in fR[X] + gR[X]$인 것은 정확히 $\mathsf{c}_m(h) = \sum_{i=1}^{m} c_i\, \mathsf{c}_m(r_i)$인 $c_1, \dots, c_m \in R$가 있을 때이다. 곧 $\mathsf{c}_m(h)$가 $\operatorname{Rem}_f(g)$의 행들의 일차결합일 때이다. 여기서 $fR[X] + gR[X]$는 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 것이다.
3. (연산) $\operatorname{Rem}_f(g + g') = \operatorname{Rem}_f(g) + \operatorname{Rem}_f(g')$, $\operatorname{Rem}_f(cg) = c\operatorname{Rem}_f(g)$, $\operatorname{Rem}_f(1) = I_m$이고
   $$
   \operatorname{Rem}_f(gg') = \operatorname{Rem}_f(g)\operatorname{Rem}_f(g')
   $$
   이다. $\operatorname{Rem}_f(g) = \operatorname{Rem}_f(g')$인 것은 정확히 $f \mid g - g'$일 때이다.
4. (계수 옮기기) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $f^\varphi$는 차수가 $m$인 모닉 다항식이고 $\operatorname{Rem}_{f^\varphi}(g^\varphi) = \varphi(\operatorname{Rem}_f(g))$이다.
5. (곱하기 사상) $R$가 [[field|체]] $k$이고 $I = fk[X]$라 하자. $\mu_g : k[X]/I \to k[X]/I$가 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (4)의 곱하기 사상이면, $g$가 $0$이거나 차수가 $n$ 이하인 모든 $n \ge 0$에서
   $$
   \det \mu_g = \mathfrak{R}_{m,n}(f, g)
   $$
   이다. $\det \mu_g$는 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (6)의 선형사상의 행렬식이다.
:::

:::english
Let $R$ be a commutative ring with identity, $m \ge 1$, and let $f \in R[X]$ be a monic polynomial of degree $m$. Polynomials, coefficients, degrees, remainders, coefficient rows $\mathsf{c}_m$, formal degrees, the resultant $\mathfrak{R}_{m,n}$, matrices, their products and determinants are those of the corresponding entries.

**The matrix of remainders.** Let $g \in R[X]$. For $1 \le i \le m$ let $r_i$ be the remainder of $X^{m-i}g$ on division by $f$; it is zero or of degree at most $m - 1$. The element of $M_{m \times m}(R)$ whose $i$th row is $\mathsf{c}_m(r_i)$ is written $\operatorname{Rem}_f(g)$. Thus its $(i, l)$ entry is $\operatorname{coef}_{m-l}(r_i)$, and from top to bottom it lists the remainders of $X^{m-1}g, \dots, Xg, g$.

The following hold. Here $g, g' \in R[X]$ and $c \in R$.

1. (The resultant) If $n \ge 0$ and $g$ is zero or of degree at most $n$, then
   $$
   \mathfrak{R}_{m,n}(f, g) = \det \operatorname{Rem}_f(g).
   $$
   In particular the value is the same for all such $n$.
2. (Linear combinations of rows)
   - (i) If $u \in R[X]$ is zero or of degree at most $m - 1$, the remainder of $ug$ on division by $f$ is $\sum_{i=1}^{m} \operatorname{coef}_{m-i}(u)\, r_i$.
   - (ii) Let $h \in R[X]$ be zero or of degree at most $m - 1$. Then $h \in fR[X] + gR[X]$ if and only if there are $c_1, \dots, c_m \in R$ with $\mathsf{c}_m(h) = \sum_{i=1}^{m} c_i\, \mathsf{c}_m(r_i)$, that is, if and only if $\mathsf{c}_m(h)$ is a linear combination of the rows of $\operatorname{Rem}_f(g)$. Here $fR[X] + gR[X]$ is the ideal generated by $f$ and $g$.
3. (Operations) $\operatorname{Rem}_f(g + g') = \operatorname{Rem}_f(g) + \operatorname{Rem}_f(g')$, $\operatorname{Rem}_f(cg) = c\operatorname{Rem}_f(g)$, $\operatorname{Rem}_f(1) = I_m$, and
   $$
   \operatorname{Rem}_f(gg') = \operatorname{Rem}_f(g)\operatorname{Rem}_f(g').
   $$
   Moreover $\operatorname{Rem}_f(g) = \operatorname{Rem}_f(g')$ if and only if $f \mid g - g'$.
4. (Mapping coefficients) If $S$ is a commutative ring with identity and $\varphi : R \to S$ is a ring homomorphism with $\varphi(1) = 1$, then $f^\varphi$ is monic of degree $m$ and $\operatorname{Rem}_{f^\varphi}(g^\varphi) = \varphi(\operatorname{Rem}_f(g))$.
5. (The multiplication map) Let $R$ be a field $k$ and $I = fk[X]$. Let $\mu_g : k[X]/I \to k[X]/I$ be the map of multiplication by $g$. Then for every $n \ge 0$ such that $g$ is zero or of degree at most $n$,
   $$
   \det \mu_g = \mathfrak{R}_{m,n}(f, g),
   $$
   where $\det \mu_g$ is the determinant of a linear map.
:::

## 직관

$f$가 모닉이면 $f$로 나누는 계산을 어느 환에서나 할 수 있습니다. 실베스터 행렬의 아래쪽 행은 $X^{m-i}g$의 계수이고 위쪽 행은 $f$에 $X$의 거듭제곱을 곱한 것입니다. 아래쪽 행에서 위쪽 행의 배수를 빼는 것은 바로 $f$로 나누어 나머지만 남기는 일입니다. 다 빼고 나면 아래쪽에는 앞의 $n$칸이 비고 나머지의 계수 $m$개만 남습니다. 위쪽은 대각성분이 $1$인 계단 모양이라 행렬식에 영향을 주지 않으므로, 종결식은 나머지로 만든 $m \times m$ 행렬의 행렬식이 됩니다. $n$은 위쪽 계단의 크기일 뿐이라 답에서 사라집니다.

$f$로 나눈 나머지끼리 더하고 곱하는 세계가 몫환 $k[X]/fk[X]$입니다. 그 세계에서 $g$를 곱하는 일은 선형사상이고, (5)는 종결식이 그 선형사상의 행렬식이라고 말합니다. 곱하기를 거듭하면 행렬도 곱해진다는 (3)에서, $f$가 모닉일 때 $gg'$의 종결식이 $g$와 $g'$의 종결식의 곱이라는 것을 알 수 있습니다.

$X$의 거듭제곱을 높은 것부터 적고 나머지를 열이 아니라 행에 적었으므로, $\operatorname{Rem}_f(g)$는 $\mu_g$를 기저로 나타낸 행렬 그 자체가 아니라 그 전치입니다. 행렬식은 같습니다.

## 증명

:::idea
실베스터 행렬의 $g$의 행에서 $f$의 행들의 일차결합을 빼 나머지로 바꾼다. 그러면 첫째 열이 $e_1$인 행렬이 되고, 첫째 행과 첫째 열을 지우는 일을 $n$번 되풀이하면 $\operatorname{Rem}_f(g)$만 남는다.
:::

:::hint
$X^{m-i}g$를 $f$로 나눈 몫의 차수는 얼마 이하인가요? 그 몫의 계수로 $f$의 행들의 일차결합을 만들어 보세요.
:::

:::hint
(3)의 곱은 $X^{m-i}gg'$을 두 번에 나누어 줄여 보세요. 먼저 $X^{m-i}g$를 나머지 $r_i$로 바꾸면 $r_ig'$이 남습니다.
:::

:::proof
"행렬식 함수"는 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]를, "종결식 항목"은 [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]을 뜻한다. $1 \le i \le m$에 대하여 $X^{m-i}g = q_if + r_i$로 쓴다. $q_i$는 몫이다.

**1의 증명.** $N = m + n$이라 하자. $q_i \ne 0$이면 나눗셈 정리의 (4)에 의해 $\deg q_i = \deg(X^{m-i}g) - m \le (m - i + n) - m = n - i \le n - 1$이다. 따라서 $q_i = \sum_{j=1}^{n} \operatorname{coef}_{n-j}(q_i) X^{n-j}$이고($n = 0$이면 $q_i = 0$이고 오른쪽은 빈 합이다)
$$
\begin{aligned}
&r_i = X^{m-i}g \\
&\quad - \sum_{j=1}^{n} \operatorname{coef}_{n-j}(q_i)\, X^{n-j}f
\end{aligned}
$$
이다. 종결식 항목의 (1)의 (i)에 의해 $\mathsf{c}_N(r_i)$는 $\operatorname{Sylv}_{m,n}(f, g)$의 $(n + i)$번째 행에 처음 $n$개의 행의 일차결합을 더한 것이다. $i = 1, \dots, m$에 차례로 행렬식 함수의 (2)의 (ii)를 쓰면 $\mathfrak{R}_{m,n}(f, g) = \det A_n$이다. 여기서 $0$ 이상인 정수 $t$에 대하여 $A_t$는 $1 \le j \le t$에서 $j$번째 행이 $\mathsf{c}_{m+t}(X^{t-j}f)$, $1 \le i \le m$에서 $(t + i)$번째 행이 $\mathsf{c}_{m+t}(r_i)$인 $(m + t) \times (m + t)$ 행렬이다.

$t \ge 1$이면 $\det A_t = \det A_{t-1}$이다. $A_t$의 첫째 열은 $X^{m+t-1}$의 계수를 적은 것이다. $f$는 차수가 $m$인 모닉 다항식이므로 $X^{t-1}f$에서 그 계수는 $1$이고, $2 \le j \le t$이면 $X^{t-j}f$의 차수가 $m + t - 1$보다 작아 $0$이며, $r_i$에서도 $0$이다. 따라서 첫째 열은 $e_1$이고, 행렬식 함수의 (5)의 (i)에 의해 $\det A_t = \det A_t^{(1,1)}$이다. 첫째 행과 첫째 열을 지우면 $X^{t-2}f, \dots, f, r_1, \dots, r_m$의 계수를 $X^{m+t-2}$의 것부터 적은 행이 남으므로 $A_t^{(1,1)} = A_{t-1}$이다.

$n$번 되풀이하면 $\det A_n = \det A_0$이고 $A_0 = \operatorname{Rem}_f(g)$이다. $\operatorname{Rem}_f(g)$의 정의에는 $n$이 나오지 않으므로 값은 $n$에 상관없다.

**2의 증명.** (i) $u = \sum_{i=1}^{m} \operatorname{coef}_{m-i}(u) X^{m-i}$이므로
$$
\begin{aligned}
ug &= \sum_{i=1}^{m} \operatorname{coef}_{m-i}(u)\, X^{m-i}g \\
&= \Bigl(\sum_{i=1}^{m} \operatorname{coef}_{m-i}(u)\, q_i\Bigr) f \\
&\quad + \sum_{i=1}^{m} \operatorname{coef}_{m-i}(u)\, r_i
\end{aligned}
$$
이다. 마지막 합은 $0$이거나 차수가 $m - 1$ 이하이므로 나머지의 유일성에 의해 $ug$의 나머지이다.

(ii) $\mathsf{c}_m(h) = \sum c_i\, \mathsf{c}_m(r_i)$이면 종결식 항목의 (1)의 (i)에 의해 $h = \sum c_ir_i$이고, $r_i = X^{m-i}g - q_if$이므로 $h \in fR[X] + gR[X]$이다. 거꾸로 $h = pf + wg$라 하자. $w$를 $f$로 나눈 몫을 $w_1$, 나머지를 $u$라 하면 $h = (p + w_1g)f + ug$이다. $h$는 $0$이거나 차수가 $m - 1$ 이하이므로, 이 등식은 $ug$를 $f$로 나눈 나머지가 $h$라는 뜻이다. $u$는 $0$이거나 차수가 $m - 1$ 이하이므로 (i)에 의해 $h = \sum \operatorname{coef}_{m-i}(u)\, r_i$이고, $c_i = \operatorname{coef}_{m-i}(u)$로 두면 된다.

**3의 증명.** 나머지의 유일성에 의해 $X^{m-i}(g + g')$의 나머지는 두 나머지의 합이고 $X^{m-i}(cg)$의 나머지는 $cr_i$이다. $X^{m-i}$는 차수가 $m$보다 작아 그 나머지가 자신이고 $\mathsf{c}_m(X^{m-i}) = e_i$이므로 $\operatorname{Rem}_f(1) = I_m$이다.

$X^{m-l}g'$의 나머지를 $r'_l$이라 하자. $X^{m-i}gg' = q_ig'f + r_ig'$이므로 $X^{m-i}gg'$의 나머지는 $r_ig'$의 나머지와 같고, (2)의 (i)을 $u = r_i$와 $g'$에 쓰면 그것은 $\sum_{l=1}^{m} \operatorname{coef}_{m-l}(r_i)\, r'_l$이다. 그 $X^{m-s}$의 계수는
$$
\sum_{l=1}^{m} \operatorname{coef}_{m-l}(r_i) \operatorname{coef}_{m-s}(r'_l)
$$
이고, 이것은 $\operatorname{Rem}_f(g)\operatorname{Rem}_f(g')$의 $(i, s)$ 성분이다.

$f \mid g - g'$이면 모든 $i$에서 $f \mid X^{m-i}(g - g')$이므로 $\operatorname{Rem}_f(g - g') = O$이고, 앞의 등식에 의해 $\operatorname{Rem}_f(g) = \operatorname{Rem}_f(g')$이다. 거꾸로 두 행렬이 같으면 $\operatorname{Rem}_f(g - g') = O$이고, 그 $m$번째 행에 의해 $g - g'$의 나머지가 $0$이다. 나눗셈 정리의 (3)에 의해 $f \mid g - g'$이다.

**4의 증명.** [[evaluation-homomorphism|대입 준동형]]의 (3)에 의해 계수 사상은 환 준동형이고 $f^\varphi$는 차수가 $m$인 모닉 다항식이다. $X^{m-i}g = q_if + r_i$를 옮기면 $X^{m-i}g^\varphi = q_i^\varphi f^\varphi + r_i^\varphi$이고 $r_i^\varphi$는 $0$이거나 차수가 $m - 1$ 이하이다. 나머지의 유일성에 의해 $r_i^\varphi$가 $X^{m-i}g^\varphi$의 나머지이므로 결론을 얻는다.

**5의 증명.** $\deg f = m$이므로 몫환의 기저의 (3)에 의해 $1 + I, X + I, \dots, X^{m-1} + I$는 $k[X]/I$의 기저이다. 그 항을 거꾸로 적은, $l$번째 항이 $X^{m-l} + I$인 열 $\mathcal{B}$도 기저이다. 이 열로 나타내는 식은 앞의 열로 나타내는 식의 순서만 바꾼 것이어서, 모든 원소가 $\mathcal{B}$의 일차결합으로 정확히 한 가지로 쓰이기 때문이다([[basis-over-a-field|체 위의 기저와 좌표]]의 (1)). 몫환의 기저의 (2)와 (4)에 의해
$$
\begin{aligned}
&\mu_g(X^{m-i} + I) = r_i + I \\
&\quad = \sum_{l=1}^{m} \operatorname{coef}_{m-l}(r_i)\,(X^{m-l} + I)
\end{aligned}
$$
이다. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (2)에 의해 $[\mu_g]_{\mathcal{B}}$의 $(l, i)$ 성분이 $\operatorname{coef}_{m-l}(r_i)$이므로 $[\mu_g]_{\mathcal{B}} = \operatorname{Rem}_f(g)^T$이다. 체 위의 정사각행렬과 그 전치의 행렬식은 같으므로([[minor-ideals-are-invariant|동치인 행렬의 소행렬식 아이디얼]]의 (1)의 (ii)) $\det \mu_g = \det \operatorname{Rem}_f(g)$이고, (1)에 의해 이것은 $\mathfrak{R}_{m,n}(f, g)$이다.
:::

## 예시와 반례

:::example[이차식으로 나눈 나머지]
$f = X^2 - 2$이고 $g = aX + b$($a, b \in \mathbb{Q}$)라 합시다. $Xg = aX^2 + bX$의 나머지는 $bX + 2a$이고 $g$의 나머지는 $aX + b$ 자신입니다. 따라서
$$
\begin{aligned}
&\operatorname{Rem}_f(g) = \begin{pmatrix} b & 2a \\ a & b \end{pmatrix}, \\
&\mathfrak{R}_{2,1}(f, g) = b^2 - 2a^2
\end{aligned}
$$
입니다. 실수 $\sqrt{2}$와 $-\sqrt{2}$를 $g$에 넣은 값의 곱 $(b + a\sqrt{2})(b - a\sqrt{2})$와 같습니다. 크기 $3$인 실베스터 행렬 대신 크기 $2$인 행렬로 계산했습니다.
:::

:::example[X 를 곱하는 사상]
$f = X^3 - X - 1$이고 $g = X$이면 $X^3, X^2, X$의 나머지는 $X + 1, X^2, X$입니다.
$$
\operatorname{Rem}_f(X) = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}
$$
이고 행렬식은 $1$입니다. $n$을 $1$로 잡든 $5$로 잡든 $\mathfrak{R}_{3,n}(X^3 - X - 1, X) = 1$입니다. (3)에 의해 $\operatorname{Rem}_f(X^2)$는 이 행렬의 제곱입니다.
:::

:::counterexample[f 가 모닉이 아니면 형식적 차수가 값을 바꾸는 예]
$\mathbb{Z}[X]$에서 $f = 2X$, $g = 1$이라 합시다. $\mathfrak{R}_{1,0}(f, g) = 1$이지만 $\mathfrak{R}_{1,1}(f, g) = 2 \cdot 1 - 0 \cdot 0 = 2$입니다. (1)의 증명에서 계단의 대각성분이 $1$이라는 데 모닉이라는 가정이 쓰입니다. $f$의 최고차계수가 $2$이면 형식적 차수를 하나 늘릴 때마다 $2$가 곱해집니다.
:::

## 확인 질문

:::check[$g$가 $f$의 배수이면 $\operatorname{Rem}_f(g)$는 무엇인가?]
영행렬입니다. (3)에 의해 $\operatorname{Rem}_f(g) = \operatorname{Rem}_f(0) = O$입니다. 행렬식이 $0$이므로 종결식도 $0$입니다. 거꾸로 종결식이 $0$이라고 해서 $\operatorname{Rem}_f(g)$가 영행렬인 것은 아닙니다. $f = X^2$, $g = X$이면 나머지가 $0$, $X$이므로 행렬은 영행렬이 아니지만 행렬식은 $0$입니다.
:::

:::check[$R = k$가 체이고 $\mathfrak{R}_{m,n}(f, g) \ne 0$이면 $g + I$는 $k[X]/I$에서 어떤 원소인가?]
가역원입니다. $\det \mu_g \ne 0$이면 $\mu_g$는 동형사상이므로([[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (6)의 (ii)) $\mu_g(h + I) = 1 + I$인 $h$가 있고, 이것은 $(g + I)(h + I) = 1 + I$라는 뜻입니다.
:::
